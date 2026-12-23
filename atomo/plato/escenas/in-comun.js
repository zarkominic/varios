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
//     roca con estalactitas, dos columnas, niebla y murciélagos lejanos, y vetas de cinabrio rojo; el río de plata serpentea
//     desde el fondo (y 88) entre las dos orillas (x 110–210 a y 142) y llena TODO el ancho por delante (y 142–180): refleja
//     de verdad lo pintado encima, con ondas lentas, filo blanco, destellos y gotas que caen y abren ondas. LA IZQUIERDA:
//     losas, talud y tablero con discos de jade, la Serpiente Emplumada y un brasero encendido; LA DERECHA: estrado de
//     ladrillo, dos pilares de laca roja, puerta con clavos, alero, farol colgado y un vaso ding que humea.
//     o.antorcha [x, y] y o.farol [x, y] (o null): solo LA LUZ de lo que llevan los personajes (naranja y dorada): modela la
//     roca, calienta la orilla y deja su estela en el río; la antorcha y el farol se pintan con a_antorchaMano y
//     a_farolMano. o.reflejos: función (R2, dir) que dibuja a los dos en su sitio, o lista [{ clave, x, dir, op, reflejo }]
//     (op: opciones del actor; reflejo: las de reflejar): solo pinta los reflejos, los actores van después; con algo en la
//     mano, mejor llamar a reflejar(). o.oscuro 0–1: la gruta a oscuras, en la que solo se adivina el filo del río (brasero
//     y farol apagados); o.luz 0–1 (con o.oscuro: 1): el río se enciende de golpe del fondo hacia nosotros y la plata
//     alumbra la roca. o.sueno 0–1: borde de sueño (vale en todos los encuadres).
//     Cámara 'general': los dos de pie en sus orillas (suelo 138, x 70 y x 250; metal desde y 142). Cámara 'cerca' (el
//     cierre): a ras del metal, dos cornisas talladas (grecas y meandros) que casi se tocan (suelo 104, x 114 y x 191; hueco
//     x 137–182) y la plata que llena la mitad de abajo (y 112–180): los reflejos, con estira 1,45–1,6 e inclina ±0,56, se
//     tocan en x 160.
//   'taller': UN TALLER ANTIGUO CHINO DE CINABRIO, de noche: horno de barro con chimenea y brasas que laten, el cuenco tapado
//     encima con vapor, estantes con cuencos de piedra roja y tinajas, un banco con la balanza de bronce que oscila, un
//     mortero y sacos, leña, manojos de hierbas que se mecen, farol con polillas y una ventana de celosía con luna, nubes y
//     bambú. o.calor 0–1 (0,75). Cámara 'general': suelo 160 (la artesana junto al horno, x 130; Atom, x 200).
//     Cámara 'cerca': EL CUENCO DE CERCA sobre el brasero: la piedra roja dentro, LA TAPA colgada de su cadena, inclinada, y
//     en su cara de dentro gotas de plata que se forman, crecen, ruedan, caen a un platillo de bronce y se juntan en una gota
//     que crece (o.gotas 0–1, 0,6); o.espejo 0–1: la gota grande devuelve deformada la cara de Atom (amarilla, con sus órbitas
//     azules, como el personaje; hace falta o.gotas ≥ 0,6). Suelo 176.
//   'manantial': EL AGUA QUE SALE DE LA TIERRA: ladera verde al amanecer con un manantial que brota de una peña con musgo,
//     helechos, el arroyo que baja a una poza, flores, pinos, sierra nevada y niebla que corre; suelo 160. Cámara 'cerca': la
//     peña llena el cuadro y el chorro cae de la grieta a una poza con ondas (suelo 174, a la izquierda de la poza).
//   'semilla': LA SEMILLA QUE VUELVE: un campo antiguo con surcos en perspectiva, choza de adobe y paja, milpa, brotes, cesta
//     de maíz, pajarillos, sierra y sol de mediodía; suelo 160. Cámara 'cerca': LA TIERRA EN CORTE: arriba el campo (suelo
//     84) y abajo las capas, con piedras, lombrices que avanzan, raíces y agua que baja, y un grano de maíz en el centro
//     (x 160, y 126): o.brote 0–1: echa raíz (0,05), sube el tallo (0,22), sale a la luz (≈ 0,55) y abre las hojas (0,6–1).
//   'ocaso': EL SOL QUE SE HUNDE Y VUELVE: lago entre colinas con juncos, aves y un árbol grande; o.dia 0–1 (0,2): el sol baja
//     por la izquierda (0–0,4), noche con estrellas que giran y luciérnagas (0,4–0,6) y sale por la derecha (0,6–1), sin
//     entrar en la zona de Atom; el cielo, el paisaje y el reflejo cambian con la hora. Suelo 162.
//     Cámara 'cerca': EL MUNDO EN CORTE: arriba (suelo 56) una pirámide mexicana y un pabellón chino, y debajo el sol que
//     viaja por su túnel de luz de oeste (x 34) a este (x 286) según o.dia, alumbrando la roca y los cristales; lleva borde
//     de sueño por omisión (o.sueno: 0 lo quita).
export function gruta(R, t, o = {}) {
  const enc = A_VISTAS[o.encuadre] ? o.encuadre : 'rio', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  return { encuadre: enc, camara: cam, libre: [40, 260], ...A_VISTAS[enc](R, t, o, cam === 'cerca') };
}
const V_GRUTA = { rio: { general: { col: ['#2a2638', '#9aa8b8'], geo: { suelo: 138 } }, cerca: { col: ['#2a2638', '#c8d4de'], geo: { suelo: 150 } } },
  taller: { general: { col: ['#3a2a22', '#ff9a3a'], geo: { suelo: 160 } }, cerca: { col: ['#4a3428', '#c83020'], geo: { suelo: 176 } } },
  manantial: { general: { col: ['#8ac0e8', '#7a9a4a'], geo: { suelo: 160 } }, cerca: { col: ['#7a7088', '#6ab0d0'], geo: { suelo: 174 } } },
  semilla: { general: { col: ['#e8c890', '#7a5232'], geo: { suelo: 160 } }, cerca: { col: ['#8ac0e8', '#5a3a24'], geo: { suelo: 84 } } },
  ocaso: { general: { col: ['#f0a060', '#4a3a5a'], geo: { suelo: 162 } }, cerca: { col: ['#1a2040', '#f0a060'], geo: { suelo: 170 } } } };
// grutaDelante(R, t, o): lo que va por DELANTE de los personajes; se llama después de los actores (y de sus reflejos) con las
// mismas opciones que gruta(). Solo ocupa las esquinas de abajo (x < 45 y x > 270): rocas con gotas de plata ('rio'), tinaja,
// cuencos y un saco de cinabrio ('taller' general), helechos ('manantial'), plantas de maíz ('semilla' general) y hierba alta
// ('ocaso' general). En las cámaras 'cerca' de taller, semilla y ocaso no pinta nada.
export function grutaDelante(R, t, o = {}) {
  const enc = A_VISTAS[o.encuadre] ? o.encuadre : 'rio', cerca = o.camara === 'cerca';
  if (enc === 'rio') {
    const f = 0.42 + 0.58 * Math.max(1 - a_cl(o.oscuro ?? 0), o.oscuro === undefined ? 1 : a_cl(o.luz ?? 0) * 0.6), ra = a_r('#1c1a2e', '#2c2844', '#3c3658', '#524a70', '#7a7096').map((c) => a_x(c, f));
    for (const [x, y, w, hh, k] of cerca ? [[4, 182, 26, 22, 61], [30, 182, 14, 11, 62], [318, 182, 24, 26, 63], [294, 182, 13, 10, 64]] : [[2, 182, 20, 17, 61], [22, 182, 11, 8, 62], [319, 182, 18, 15, 63], [302, 182, 9, 7, 64]]) a_piedra(R, x, y, w, hh, k, 0, ra);
    a_cuentas(R, cerca ? [[18, 163, 2], [40, 173, 1], [304, 171, 2]] : [[12, 168, 1], [24, 174, 1], [308, 171, 1]], t);
  } else if (enc === 'taller' && !cerca) {
    const S = (ra) => ra.map((c) => a_x(c, 0.62)); a_cuenco(R, 35, 172, 10, 8, S(A_CUENCO), S(A_CINA)); a_tinaja(R, 11, 181, 13, 34, S(A_BARRO), a_x(hex('#c83020'), 0.8)); a_cuenco(R, 283, 173, 9, 7, S(A_BARRO), S(A_CINA)); a_saco(R, 306, 181, 15, 25, S(A_CINA), 0.5);
  } else if (enc === 'manantial') { for (const [x, y, L, k] of cerca ? [[4, 184, 34, 11], [312, 184, 36, 12], [284, 186, 24, 13]] : [[2, 182, 26, 11], [24, 186, 20, 12], [314, 184, 26, 13]]) a_helecho(R, x, y, L, t, k); }
  else if (enc === 'semilla' && !cerca) { a_milpaPlanta(R, 298, 180, 52, t, 2); a_milpaPlanta(R, 313, 181, 62, t, 3); a_milpaPlanta(R, 6, 181, 50, t, 1); a_milpaPlanta(R, 18, 182, 34, t, 4); }
  else if (enc === 'ocaso' && !cerca) { const d = a_cl(o.dia ?? 0.2), no = a_tr(d, 0.34, 0.45) * (1 - a_tr(d, 0.57, 0.68)), ra = A_VERDE.map((c) => a_x(c, 0.62 - no * 0.34)); for (let k = 0; k < 9; k++) { const x = k < 5 ? k * 9 - 2 : 284 + (k - 5) * 11; a_mata(R, x, 181, 17 + (k * 7) % 11, t, ra, 9); } }
}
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
// malta(R, t, o): pinta los 320 × 180 y devuelve { encuadre, camara, suelo, libre, …geometría }. LA PIEDRA ES UN RELIEVE QUE
// SE ILUMINA EN CADA FOTOGRAMA (e_luz): las lámparas encienden los cantos que las miran y todo respira. En todas las salas,
// o.farol [x, y] añade la luz de quien entra ('hueco', 'sala' general, 'dormida' general y 'obra' de cerca), y o.gente 0 quita
// a la gente pequeña del fondo ('sala' y 'templo' general). o.encuadre:
//   'obra' (por omisión): UNA OBRA EN PAOLA, MALTA, 1902, a pleno sol: a la izquierda, la casa terminada (balcones de madera
//     verde y rojo, hornacina con farolillo, puertas, macetas, la ropa y el gato en la azotea); a la derecha, la casa a medio
//     levantar con su andamio, canteros que pican y un sillar que sube con la polea; en medio, el muro del huerto con higueras
//     chumbas, el pueblo, las cúpulas y el mar; el burro con su carro; EL HUECO DEL DEPÓSITO en el suelo (x 118–192, y
//     150–166) con su cabria y el cubo que sube y baja. Cámara 'general': suelo 162; quien esté DENTRO del hueco va con el
//     suelo en 174–178 y maltaDelante le tapa las piernas. Cámara 'cerca': EN CORTE: arriba el fondo del depósito (suelo 88)
//     con su escalera, la chaqueta en el clavo, el botijo y las herramientas; una capa fina de roca (y 88–104) y, debajo, la
//     sala oculta a oscuras; o.rotura 0–1: grietas (0–0,2), se abre el agujero (0,12–0,5; centro x 154, 26 px de ancho),
//     caen los cascotes (0,14–0,8) y entra el haz de sol (0,25–0,75).
//   'hueco': LAS HABITACIONES DE DEBAJO, recién encontradas: sala con tres puertas de trilito que dan a otras salas, el haz de
//     sol que cae por el agujero del techo (x 153, y 27), raíces, polvo, cascotes en el centro. o.sol 0–1 (1 por omisión).
//     Cámara 'general': suelo 164. Cámara 'cerca': seis puertas talladas en hilera, una dentro de otra, cada vez más oscuras,
//     con un punto de luz que respira al fondo; o.farol [x, y] ([160, 140] por omisión; null: casi a oscuras); suelo 170.
//   'sala': LA SALA PRINCIPAL DEL HIPOGEO, hacia el 3000 a. C., viva: la pared curva TALLADA COMO LA FACHADA DE UN TEMPLO
//     (trilito dentro de trilito, pilares, ventanas ciegas, dos puertas menores, la cornisa y el techo en anillos que se
//     cierran, uno pintado de ocre), con lámparas de piedra, un andamio, gente que pica con astas y lleva cestas, y alguien
//     que pasa con una luz por la sala de detrás. o.talla 0–1 (1 por omisión): la talla sale de la roca viva, de la puerta
//     hacia fuera. o.luz 0–1. Cámara 'general': suelo 162. Cámara 'cerca': el gran dintel y dos pilares con los golpes de
//     las herramientas, una espiral de ocre terminada y otra empezada, la fila de agujeros por rebajar, polvo que cae,
//     cuencos de ocre, astas, cesta, escalera y nicho con luz; suelo 172.
//   'dormida': EL NICHO DE LA MUJER DORMIDA: Cámara 'general': un rincón del Hipogeo con el nicho iluminado (x 150–190, y
//     80–110) y la figurita en su lecho (c_dormida, escala 1,3, en 171, 107), espirales de ocre, vasijas, una salamanquesa;
//     suelo 164. Cámara 'cerca': LA FIGURITA DE CERCA (c_dormida, escala 5, en 160, 137) en su nicho, sobre la losa con puntos
//     incisos y la esterilla, con una lámpara que respira y su sombra en el fondo; suelo 180. o.figura false: sin ella (la
//     pinta la escena). o.luz 0–1. NADA de restos.
//   'espirales': LA SALA DE LAS ESPIRALES (del oráculo): techo bajo con ESPIRALES Y DISCOS ROJOS PINTADOS como ramas de una
//     enredadera, paredes pulidas, el nicho del oráculo, puerta de trilito y puerta en arco. o.onda 0–1 y o.origen [x, y]: los
//     anillos de una voz grave salen de ahí, rebotan en las paredes y el techo, se suman y encienden las espirales. o.oscuro
//     0–1: se apagan las lámparas (queda su hilo de humo) y las espirales siguen encendidas por la voz. Cámara 'general':
//     suelo 162, origen [96, 142]. Cámara 'cerca': el techo llena dos tercios del cuadro, con quien canta abajo; suelo 172,
//     origen [160, 152].
//   'templo': LOS TEMPLOS DE ARRIBA, hacia el 3000 a. C.: un templo megalítico maltés de losas doradas con su puerta de
//     trilito, sobre un acantilado con el mar y el islote, ovejas, gente que lleva cestas, el altar encendido; al atardecer
//     (sol en 288, 88). Cámara 'general': suelo 164. Cámara 'cerca': EL TEMPLO Y SU GEMELO EN CORTE: arriba el templo (suelo
//     80) y debajo, en la roca, las salas del Hipogeo que lo repiten (o.gemelo 0–1, 1 por omisión, enciende los tres pisos
//     de arriba abajo; el segundo es la misma fachada).
export function malta(R, t, o = {}) {
  const enc = E_VISTAS[o.encuadre] ? o.encuadre : 'obra', cam = E_VISTAS[enc][o.camara] ? o.camara : 'general';
  return { encuadre: enc, camara: cam, ...E_VISTAS[enc][cam](R, t, o) };
}
const V_MALTA = { obra: { general: { col: ['#6ab8e8', '#e8c47a'], geo: { suelo: 162 } }, cerca: { col: ['#e8c47a', '#b08a4a'], geo: { suelo: 88 } } },
  hueco: { general: { col: ['#3a3028', '#e8c47a'], geo: { suelo: 164 } }, cerca: { col: ['#2a221c', '#b08a4a'], geo: { suelo: 170 } } },
  sala: { general: { col: ['#6a4a30', '#e8c47a'], geo: { suelo: 162 } }, cerca: { col: ['#b08a4a', '#b04a2a'], geo: { suelo: 172 } } },
  dormida: { general: { col: ['#5a4030', '#e8c47a'], geo: { suelo: 164 } }, cerca: { col: ['#4a3428', '#e8b888'], geo: { suelo: 180 } } },
  espirales: { general: { col: ['#b08a4a', '#b04a2a'], geo: { suelo: 162 } }, cerca: { col: ['#e8c47a', '#b04a2a'], geo: { suelo: 172 } } },
  templo: { general: { col: ['#f0b878', '#e8c47a'], geo: { suelo: 164 } }, cerca: { col: ['#3a8ab0', '#e8c47a'], geo: { suelo: 168 } } } };
// maltaDelante(R, t, o): lo que va POR DELANTE de los personajes; la escena la llama DESPUÉS de los actores, con las mismas
// o.encuadre, o.camara (y o.oscuro en 'espirales'). 'obra' general: el brocal del hueco (tapa de y 167 hacia abajo, x 118–192, a
// quien esté dentro; o.labio cambia esa altura), un sillar con su maza (x 0–33, y 154–179) y una chumbera (x 297–319). 'hueco': cascotes en las esquinas; de
// cerca, las jambas de quien mira (x 0–18 y 302–319). 'sala': piedras, cesta (x 29–51) y asta. 'dormida' general: una tinaja
// (x 288–319, y 148–179). 'espirales': una olla a la derecha (x 294–318) y piedras. 'templo' general: piedras y matas que mueve
// el viento. Las demás vistas de cerca no llevan nada delante.
export function maltaDelante(R, t, o = {}) {
  const enc = E_VISTAS[o.encuadre] ? o.encuadre : 'obra', cam = E_VISTAS[enc][o.camara] ? o.camara : 'general', k = enc + '_' + cam;
  if (k === 'obra_general') { const F = e_obraFijo(R), B = R.buf; for (let y = 163; y < 180; y++) for (let x = 108; x <= 202; x++) { const j = Math.min(y, 166), dentro = x >= 124 - (j - 150) * 0.4 && x <= 186 + (j - 150) * 0.4; if (dentro && y >= (o.labio ?? 167)) B[y * 320 + x] = F[y * 320 + x]; } }
  if (!E_CON_FRENTE.has(k)) return;
  const f = e_frente(R, k), osc = e_cl(o.oscuro ?? 0); if (osc > 0) { const B = R.buf, c = hex('#1a1018'); for (let i = 130 * 320; i < 57600; i++) if (f[i]) B[i] = e_mez(f[i], c, osc * 0.72); } else e_pega(R, f);
  if (k === 'obra_general') e_chumbera(R, 311, 183, 5, 6, t, 1.5);
  if (k === 'templo_general') for (const [x, q, a] of [[294, 1, 13], [312, 2, 15], [22, 3, 12], [4, 4, 14], [272, 5, 10]]) e_mata(R, x, 180, t, q, a, ['#2a2438', '#6a5a48', '#f0b068']);
}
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
// reflejar(R, x0, x1, yAgua, t, pinta, o): pinta(R) dibuja (en un búfer aparte) lo que hay ENCIMA del metal —el personaje
// con su antorcha, a la misma x y al mismo suelo que en la orilla— y aquí se copia AL REVÉS desde yAgua hacia abajo entre
// las columnas x0 y x1, con las ondas lentas y el tinte de la plata. Se llama DESPUÉS del decorado y antes o después de los
// actores (no pinta por encima de yAgua). o (todo opcional): op 0–1 (0,95: cuánto se ve), estira (1: el alto del
// reflejo), inclina (0: px que se tuerce hacia la derecha por cada px que baja; negativo, a la izquierda), onda (1: la
// fuerza de las ondas), agua (true: el reflejo se tiñe de azul de agua y no de plata, para charcos y pozas), hasta (180:
// la última fila), vale(x, y) (dónde se puede pintar; por omisión, donde el decorado de la gruta tiene mercurio).
export function reflejar(R, x0, x1, yAgua, t, pinta, o = {}) {
  const B = R.buf, NADA = hex('#2a2639'), tmp = R.nuevo().fill(NADA), prev = R.usar(tmp); try { pinta(R); } finally { R.usar(prev); }
  const op = o.op ?? 0.95, es = o.estira ?? 1, inc = o.inclina ?? 0, fu = o.onda ?? 1, hasta = Math.min(180, o.hasta ?? 180), vale = o.vale;
  for (let y = Math.max(0, Math.ceil(yAgua)); y < hasta; y++) {
    const pr = y - yAgua, sy = Math.round(yAgua - 1 - pr / es); if (sy < 0) break;
    for (let x = 0; x < 320; x++) {
      const w = a_onda(x, y, t), sx = Math.round(x - inc * pr + w * fu * Math.min(1.35, 0.5 + pr * 0.02)); if (sx < x0 || sx > x1 || sx < 0 || sx > 319) continue;
      const j = sy * 320 + sx, c = tmp[j]; if (c === NADA) continue; if (vale && !vale(x, y)) continue;
      const i = y * 320 + x; if (w > 0.975 && fu > 0) { B[i] = a_mz(B[i], o.agua ? hex('#d8f0ff') : A_HG[8], 0.6); continue; }   // la cresta de la onda corta la imagen
      if (a_b(x, y) > op * 1.06) continue;
      const lu = ((c & 255) * 0.32 + ((c >> 8) & 255) * 0.55 + ((c >> 16) & 255) * 0.13) / 255;
      B[i] = a_mz(a_x(c, 1.06), o.agua ? a_mz(hex('#1a3a5a'), hex('#a8dcf4'), lu) : a_hg(0.16 + lu * 0.8, x, y), o.agua ? 0.45 : 0.3);
    }
  }
}
// ── H · El hilo visual, los objetos y los gags ───────────────────────────────────────────────────────────────────
export function c_tierra(R, x, y, t, o = {}) {
  const s = o.escala ?? 1, F = h_tierraFijo(R, s), T4 = h_T; x = Math.round(x); y = Math.round(y);
  const pisos = h_cl(o.pisos ?? 0, 0, 4), q = h_pin(R, x, y, s), dx = x - F.OX, dy = y - F.OY, P = R.pset;
  // cuánto se ha abierto y cuánto se ha encendido cada piso, con el temblor de sus luces
  const ab = [0], lz = [0]; for (let k = 1; k <= 4; k++) { const u = h_cl(pisos - k + 1); ab[k] = h_su(u / 0.6); lz[k] = h_tr(u, 0.5, 1) * (0.95 + 0.05 * Math.sin(t * 7 + k * 2) * Math.sin(t * 3.1 + k)); }
  if (o.sombra !== false) { h_som(R, x + 3 * s, y, 50 * s, 2.2 * s, 0.4); }
  const osc = hex('#1a1428');
  for (let j = F.y0; j <= F.y1; j++) for (let i = F.x0; i <= F.x1; i++) {
    const w = j * 320 + i; let c = F.fuera[w];
    if (!c) { c = F.base[w]; const k = F.id[w];
      if (k && ab[k] > F.ap[w]) c = u_mezcla(osc, F.luz[w], 0.3 + 0.7 * lz[k]);
      else if (c) for (const n of [w - 1, w + 1, w - 320, w + 320]) { const m = F.id[n]; if (m && ab[m] > F.ap[n]) { c = h_TB; break; } }
    }
    if (c) P(i + dx, j + dy, c);
    else if (F.fuera[w - 1] || F.fuera[w + 1] || F.fuera[w - 320] || F.fuera[w + 320]) P(i + dx, j + dy, h_TINTA);
  }
  const on = (k) => lz[k] > 0.35, viva = (u, v) => { const X = q.X(u), Y = q.Y(v), w = (Y - dy) * 320 + X - dx; return F.id[w]; };
  // las migas de tierra que caen mientras se abre un piso
  for (let k = 1; k <= 4; k++) { const u = h_cl(pisos - k + 1); if (u > 0.02 && u < 0.7) for (let m = 0; m < 14; m++) { const f = (t * 1.6 + h(m, k, 933)) % 1, [a, b, v0, v1] = [[-19, 7, -48, -43], [-38, 20, -38, -32], [-29, 32, -28, -22.5], [-24, 36, -19, -9]][k - 1], uu = lerp(a, b, h(m, k, 934)), X = q.X(uu), Y = q.Y(lerp(v0, v1, f * f)); if (viva(uu, lerp(v0, v1, f * f)) === k) P(X, Y, m & 1 ? hex('#c89a60') : hex('#8a5c38')); } }
  // PISO 1 vivo: las estrellas que titilan y el palacio con sus luces
  if (on(1)) { for (let m = 0; m < 15; m++) { const u = -18.5 + h(m, 1, 935) * 25, v = -53 + h(m, 2, 935) * 4.4; if (viva(u, v) !== 1 || (u > -11.5 && u < -0.6 && v > -53.4)) continue; const b = Math.sin(t * (1.6 + h(m, 3, 935) * 2) + m * 2); P(q.X(u), q.Y(v), b > 0.4 ? 0xffffffff : b > -0.5 ? hex('#ffe8a0') : hex('#7a88c8')); if (b > 0.85 && s > 1.2) for (const [a, e] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) h_mz(R, q.X(u) + a, q.Y(v) + e, 0xffffffff, 0.45); }
    for (const u of [-16.8, 4.8]) h_halo(R, q.X(u), q.Y(-46), 5.5 * s, hex('#ffc060'), (0.5 + 0.12 * Math.sin(t * 9 + u)) * lz[1]); }
  // PISO 2 vivo: la plata, con el reflejo de las antorchas que ondula, el filo blanco y los destellos que la recorren
  if (on(2)) {
    for (let Y = q.Y(-35.4); Y < q.Y(-30.8); Y++) for (let X = q.X(-39); X < q.X(20); X++) { const u = (X + 0.5 - x) / s, v = (Y + 0.5 - y) / s, d = v + 35.4; if (u < -33.5 - Math.sqrt(d + 0.3) * 1.9 || u > 14 + Math.sqrt(d + 0.3) * 1.7 || viva(u, v) !== 2) continue;
      const on2 = Math.sin(u * 0.34 + t * 1.5 + d * 2.6) + Math.sin(u * 0.19 - t * 0.9 + d * 3.4); let c = h_ton(T4.hg, 0.6 + on2 * 0.17 - d * 0.025, X, Y, 0.5); if (d < 0.8) c = T4.hg[5]; const an = Math.max(0, 1 - Math.abs(u + 33 + Math.sin(t * 2 + v * 3) * 0.7) / 2.4, 1 - Math.abs(u - 13 + Math.sin(t * 2.3 + v * 3) * 0.7) / 2.4); if (an > 0) c = u_mezcla(c, hex('#ffb050'), an * 0.75); P(X, Y, u_mezcla(osc, c, 0.35 + 0.65 * lz[2])); }
    for (const [u, k] of [[-37, 0], [18, 1]]) { h_halo(R, q.X(u), q.Y(-37.4), 6 * s, hex('#ffa040'), (0.55 + 0.12 * Math.sin(t * 8 + k * 2)) * lz[2]); const fl = Math.floor(t * 9 + k * 3) % 3; q.e(u, -37.6, 0.9, 1.3, hex('#ff8a30')); q.e(u + (fl - 1) * 0.3, -37.8, 0.5, 0.9, hex('#fff0a0')); }
    const u = -30 + ((t * 11) % 44), a = Math.sin(Math.PI * (((t * 11) % 44) / 44)); h_chispa(R, q.X(u), q.Y(-33.6), 3 * s, a);
  }
  // PISO 3 vivo: las candelas de cada sala y las ondas de una voz que recorren la de las espirales
  if (on(3)) for (const [u, k] of [[-24, 0], [-1.9, 1], [23.4, 2], [-17.2, 3], [4.1, 4]]) { h_halo(R, q.X(u), q.Y(-23.5), 5.5 * s, hex('#fff0a8'), (0.4 + 0.12 * Math.sin(t * 7 + k * 1.9)) * lz[3]); q.r(u - 0.5, -23.5, u + 0.5, -22.5, hex('#a85a30')); q.r(u - 0.4, -24.7 - (Math.floor(t * 8 + k) & 1) * 0.5, u + 0.4, -23.4, hex('#fffbd8')); }
  // PISO 4 vivo: las lamparitas, el humo del hogar, la gente que va y viene, la cabra y el cubo del pozo
  if (on(4)) {
    for (const [a, b, v, k] of h_CELDAS) { const cu = (a + b) / 2; h_halo(R, q.X(cu), q.Y(v + 1.4), 4.6 * s, hex('#ffe08a'), (0.42 + 0.1 * Math.sin(t * 6 + k * 1.7)) * lz[4]); q.r(cu - 0.4, v, cu + 0.4, v + 1, hex('#5a3a24')); q.r(cu - 0.5, v + 1, cu + 0.5, v + 1.9, hex('#fffbd8')); }
    const gente = (u, v, c, k, d) => { const p = Math.floor(t * 5 + k) & 1; q.r(u - 0.9, v - 2.6, u + 0.9, v - 0.8, hex(c)); q.r(u - 0.7, v - 4.2, u + 0.7, v - 2.6, hex('#e8b088')); q.r(u - 0.8, v - 4.4, u + 0.8, v - 3.7, hex('#3a2418')); q.r(u - 0.8, v - 0.8, u - 0.1, v - (p ? 0.4 : 0), hex('#3a2a28')); q.r(u + 0.1, v - 0.8, u + 0.8, v - (p ? 0 : 0.4), hex('#3a2a28')); };
    const vv = (k, a, b, w) => { const f = ((t * w + k) % 2 + 2) % 2, m = f < 1 ? f : 2 - f; return lerp(a, b, m); };
    gente(vv(0.3, 22.5, 36.5, 0.16), -14.9, '#c84a3a', 0); gente(vv(1.1, 29.5, 37, 0.2), -8.2, '#3a7a9a', 1); gente(vv(0.6, -18, -10.5, 0.12), -8.2, '#6a9a4a', 2); if (s > 0.8) gente(18, -14.9, '#8a5a9a', Math.floor(t * 0.3));
    for (let m = 0; m < 4; m++) { const f = (t * 0.45 + m / 4) % 1; h_mz(R, q.X(-21.5 + Math.sin(f * 7 + m) * 0.8), q.Y(-10.8 - f * 2.2), hex('#fff0e0'), (1 - f) * 0.7); }
    q.r(-22 + (Math.floor(t * 9) % 3) * 0.4, -9.4, -21 + (Math.floor(t * 9) % 3) * 0.4, -8.2, hex('#fff0a0'));
    if (!(o.pluma > 0)) { const f = 0.5 - 0.5 * Math.cos(t * 0.5), v = lerp(-47, -11, f); q.l(40.9, -50, 40.9, v, hex('#e0c078')); q.r(40, v, 41.9, v + 2, T4.nog[3]); q.r(40, v, 41.9, v + 0.6, T4.laton[3]); }
    q.r(39.8 + (Math.floor(t * 2) % 3) * 0.7, -9, 40.8 + (Math.floor(t * 2) % 3) * 0.7, -8.6, hex('#d8f4ff'));
  }
  // el paisaje vivo: la nube de algodón que cuelga de sus hilos, el arbolito que se mece, dos pájaros y la hierba
  const nb = Math.sin(t * 0.5) * 2.4; for (const a of [-2.6, 2.4]) q.l(3 + a * 0.8, -68, 3 + nb + a, -65.4, hex('#d8e4e8')); for (const [a, b, r] of [[0, 0, 2.2], [-3, 0.4, 1.6], [3, 0.4, 1.7]]) { q.e(3 + nb + a, -64.6 + b, r * 1.3, r * 0.85, hex('#ffffff')); q.e(3 + nb + a + 0.4, -64 + b, r, r * 0.4, hex('#cfe0ea')); }
  { const w = Math.sin(t * 1.4) * 0.5; q.r(9.6, -54, 10.6, -49.6, T4.nog[2]); q.e(10 + w, -56.8, 3.1, 2.9, T4.hier[0]); q.e(9.7 + w, -57.2, 2.7, 2.5, T4.hier[2]); q.e(9 + w, -58, 1.5, 1.3, T4.hier[4]); }
  for (let k = 0; k < 2; k++) { const u = ((t * 3.4 + k * 37) % 96) - 46, v = -60.5 - k * 3 + Math.sin(t * 2 + k) * 0.6, al = Math.floor(t * 6 + k) & 1; if (Math.abs(u) < 43) { P(q.X(u), q.Y(v), hex('#2a3448')); P(q.X(u) - 1, q.Y(v) - al, hex('#2a3448')); P(q.X(u) + 1, q.Y(v) - al, hex('#2a3448')); } }
  for (let u = -43; u < 43; u += 2.3) { const g = h_perfil(u); P(q.X(u + Math.sin(t * 1.8 + u * 0.4) * 0.5), q.Y(g - 0.9), T4.hier[Math.floor(u) & 1 ? 4 : 3]); }
  // LOS CUATRO AGUJEROS en la hierba, con su cerco de tierra, y el pozo con su brocal de piedra
  if (o.agujeros !== false) h_HOYOS.forEach(([u, v], k) => {
    if (k === 3) { q.e(u, v - 0.4, 2.9, 1.5, T4.piedra[1]); q.r(u - 2.9, v - 0.4, u + 2.9, v + 1.4, (X, Y, a, b) => Math.floor(a * 0.9 + (b > v + 0.5 ? 0.5 : 0)) & 1 ? T4.piedra[3] : T4.piedra[2]); q.e(u, v - 0.7, 3, 1.6, T4.piedra[4]); q.e(u, v - 0.6, 2.2, 1.1, h_TB); return; }
    q.e(u, v, 4, 2.1, hex('#8a5c34')); q.e(u, v - 0.35, 3.9, 1.9, hex('#e0b478')); q.e(u, v + 0.05, 3.1, 1.45, h_TB);
    const l = lz[[2, 1, 3][k]]; if (l > 0.3) q.e(u, v + 0.75, 1.9, 0.6, u_mezcla(h_TB, hex('#ffc868'), 0.45 + 0.15 * Math.sin(t * 5 + k)));
  });
  // LAS VARITAS: se clavan una a una y, desde 0,5, las de encima de la sala se tiñen de plata (las de los lados, no)
  const va = o.varitas ?? 0, varas = [];
  h_VARAS.forEach((u, k) => { const g = h_perfil(u) - 0.8, a = h_tr(va, k * 0.06, k * 0.06 + 0.1); varas.push([q.X(u), q.Y(g - 5.6)]); if (a <= 0) return; const b = g - (1 - h_su(a)) * 6, sobre = Math.abs(u + 6) < 13.5, pl = sobre ? h_tr(va, 0.52 + Math.abs(u + 6) * 0.012, 0.8 + Math.abs(u + 6) * 0.012) : 0;
    const X = q.X(u), gr = Math.max(0, Math.round(s * 0.9) - 1); for (let Y = q.Y(b - 5.4); Y <= q.Y(b); Y++) { const f = (q.Y(b) - Y) / (5.4 * s), c = f < pl * 1.05 ? (f > pl - 0.12 && pl < 1 ? 0xffffffff : T4.hg[3]) : hex('#c4924e'); P(X - 1, Y, h_TINTA); for (let m = 0; m <= gr; m++) P(X + m, Y, m === gr && gr ? u_mezcla(c, h_TINTA, 0.35) : c); P(X + gr + 1, Y, h_TINTA); }
    const cab = pl > 0.85; q.e(u + 0.2, b - 6, 2.1, 1.9, h_TINTA); q.e(u + 0.2, b - 6, 1.5, 1.4, cab ? T4.hg[3] : hex('#d84a3a')); q.pon(q.X(u - 0.3), q.Y(b - 6.7), cab ? 0xffffffff : hex('#ffa890')); if (cab) h_chispa(R, q.X(u), q.Y(b - 6.4), 3.4 * s, Math.max(0, Math.sin(t * 2.6 + k * 1.3))); });
  // el vaho de plata que sube de la sala por la tierra mientras se tiñen
  if (va > 0.45) for (let m = 0; m < 16; m++) { const f = (t * 0.4 + h(m, 5, 936)) % 1, u = -17 + h(m, 6, 936) * 22 + Math.sin(f * 6 + m) * 0.8, v = lerp(-50, h_perfil(u), f); h_mz(R, q.X(u), q.Y(v), T4.hg[4], Math.sin(Math.PI * f) * 0.9); }
  // LA PLUMA: entra por el pozo, baja meciéndose, el aire la mete en el nivel de arriba, cae por la escalera y sigue
  let pluma = null; const pu = o.pluma ?? 0;
  if (pu > 0) {
    const a = h_tr(pu, 0, 0.5), b = h_tr(pu, 0.5, 0.74), c = h_tr(pu, 0.74, 0.82), d = h_tr(pu, 0.82, 1); let u = 40.9 + Math.sin(a * 26) * 0.9, v = lerp(-55, -17.8, a); if (b > 0) { u = lerp(40.9, 4, h_su(b)); v = -17.8 + Math.sin(b * 14) * 0.8; } if (c > 0) { u = 4 + Math.sin(c * 6) * 0.8; v = lerp(-17.8, -11, c); } if (d > 0) { u = lerp(4, -14, h_su(d)); v = -11 + Math.sin(d * 9) * 0.6; }
    // el aire: rayitas que bajan por el pozo y corren por los niveles
    for (let m = 0; m < 9; m++) { const f = (t * 0.7 + m / 9) % 1, w = lerp(-48, -11, f); h_mz(R, q.X(39.9 + (m % 3) * 0.9), q.Y(w), 0xffffffff, 0.7); h_mz(R, q.X(39.9 + (m % 3) * 0.9), q.Y(w) + 1, 0xffffffff, 0.4); }
    if (b > 0) for (let m = 0; m < 6; m++) { const f = (t * 0.6 + m / 6) % 1, U = lerp(38, 6, f); for (let e = 0; e < 3 * s; e++) h_mz(R, q.X(U) + e, q.Y(-18.6 + (m % 3) * 1.2), 0xffffffff, 0.5); }
    h_pluma(R, q.X(u), q.Y(v), Math.max(1, s) * 0.62, Math.sin(t * 2.4) * 0.6 + (b > 0 ? 1.2 : 0.3)); pluma = [q.X(u), q.Y(v)];
  }
  // LA PUERTECITA: un arco de toba con su puerta de tablas y luz por debajo, en la tierra que queda sin abrir (abajo, izda.)
  const pt = o.puertecita ?? 0;
  if (pt > 0) {
    const a = h_su(pt / 0.6), l = h_tr(pt, 0.5, 1) * (0.88 + 0.12 * Math.sin(t * 3)), h0 = 10.5 * a;
    q.e(-36, -7 - h0 + 3.4, 4.8 * a, 4.4 * a, T4.toba[1]); q.r(-40.8 * 1 + 4.8 * (1 - a), -7 - h0 + 3.4, -31.2 - 4.8 * (1 - a), -7, T4.toba[2]); q.e(-36.2, -7 - h0 + 3.2, 4.3 * a, 3.9 * a, T4.toba[3]);
    if (a > 0.9) { q.e(-36, -13.8, 3.2, 3.2, T4.nog[1]); q.r(-39.2, -13.8, -32.8, -7, (X, Y, u, v) => { const m = ((u + 39.2) / 1.6) % 1; return m < 0.2 ? T4.nog[1] : m < 0.45 ? T4.nog[4] : T4.nog[3]; }); q.e(-36, -13.8, 2.8, 2.7, (X, Y, u, v) => { const m = ((u + 39.2) / 1.6) % 1; return v > -13.6 ? 0 : m < 0.2 ? T4.nog[1] : T4.nog[3]; });
      for (const v of [-13, -9.8]) { q.r(-39.2, v, -34.4, v + 0.7, h_TINTA); } q.e(-33.8, -10.8, 0.7, 0.7, T4.laton[4]);
      // la luz de detrás: por las rendijas, por debajo y derramada por la peana
      if (l > 0) { q.r(-39.2, -7.7, -32.8, -7, u_mezcla(T4.nog[1], hex('#ffe898'), l)); for (let j = 0; j < 6 * s; j++) for (let i = -Math.round((3.4 + j * 0.55 / s) * s); i <= (3.4 + j * 0.55 / s) * s; i++) h_mz(R, q.X(-36) + i, q.Y(-7) + j, hex('#ffd878'), l * 0.72 * (1 - j / (6 * s))); h_halo(R, q.X(-36), q.Y(-8), 9 * s, hex('#ffc860'), l * 0.4); } }
  }
  // EL CRISTAL: los brillos en diagonal, que se deslizan muy despacio
  const gl = Math.sin(t * 0.35) * 3; for (let Y = q.Y(-67.6); Y < q.Y(-7.4); Y++) for (const [c, w, f] of [[-30, 3.2, 0.13], [-24.6, 1.1, 0.17], [27, 2.2, 0.1]]) { const v = (Y - y) / s, u0 = c + gl - (v + 37) * 0.42; for (let X = q.X(Math.max(-43.4, u0)); X < q.X(Math.min(43.6, u0 + w)); X++) h_mz(R, X, Y, 0xffffffff, f); }
  return { caja: [q.X(-47), q.Y(-70.4), q.X(47), y], agujeros: h_HOYOS.map(([u, v]) => [q.X(u), q.Y(v)]), varitas: varas, pozo: [q.X(40.9), q.Y(-51)], puertecita: [q.X(-36), q.Y(-7)], pluma, pisos: [[q.X(-6), q.Y(-46)], [q.X(-9), q.Y(-36)], [q.X(1), q.Y(-26.5)], [q.X(6), q.Y(-14.5)]] };
}
export function c_dormida(R, x, y, t, o = {}) {
  const s = o.escala ?? 1, a = o.giro ?? 0, A = h_ARC, K = h_CAMA;
  // la luz de la candela, que se mece: el brillo recorre las curvas (o.luz [x, y, z] la fija)
  const luz = o.luz ?? [-0.5 + Math.sin(t * 0.8) * 0.22, -0.66, 0.56 + Math.sin(t * 2.1) * 0.03];
  if (o.sombra !== false) h_som(R, x + 1.5 * s, y, 13 * s, 1.5 * s, 0.4);
  const pz = [
    // el lecho: las patas, el larguero y la cama hundida en el centro
    { k: 'e', u: -8.6, v: -1, z: -1, ru: 1.7, rv: 1.3, rw: 2, n: 4, p: K, m: 'cama' }, { k: 'e', u: 8.6, v: -1, z: -1, ru: 1.7, rv: 1.3, rw: 2, n: 4, p: K, m: 'cama' },
    { k: 'e', u: 0, v: -2.3, z: 0, ru: 11.9, rv: 1.15, rw: 3.4, n: 4, p: K, m: 'larguero' },
    { k: 'e', u: 0, v: -3.5, z: -2, ru: 11.6, rv: 1.1, rw: 2, n: 2, p: K, m: 'cama' },
    // la almohada, los pies, las piernas y la falda larga de pliegues con sus flecos en el borde
    { k: 'e', u: -8.4, v: -4.4, z: 0, ru: 3, rv: 1, rw: 2, n: 4, p: K, m: 'cama' },
    { k: 'c', u0: 8.4, v0: -4.8, u1: 10.4, v1: -4.3, z: -0.4, r0: 1.1, r1: 0.9, p: A, m: 'piel' }, { k: 'e', u: 11, v: -4.9, z: 0.4, ru: 0.8, rv: 1.25, rw: 1, p: A, m: 'piel' }, { k: 'e', u: 10.2, v: -5.6, z: -0.6, ru: 0.75, rv: 1.1, rw: 1, p: A, m: 'piel' },
    { k: 'e', u: 6.2, v: -5.3, z: -0.3, ru: 3.7, rv: 2.3, rw: 3.2, a: 0.1, n: 4, p: h_FALDA, m: 'fleco' },
    { k: 'e', u: 2.6, v: -5.9, z: 0, ru: 4.3, rv: 3.1, rw: 3.6, a: 0.06, p: h_FALDA, m: 'falda' },
    // la cintura, el torso, el brazo de abajo (que sostiene la cabeza), el moño y la cabeza
    { k: 'e', u: -1.6, v: -4.9, z: -0.4, ru: 2.6, rv: 1.8, rw: 2.6, p: A, m: 'piel', liso: true },
    { k: 'e', u: -4.2, v: -5.6, z: -0.4, ru: 2.9, rv: 2.5, rw: 2.9, p: A, m: 'piel' },
    { k: 'c', u0: -5, v0: -4.2, u1: -7.8, v1: -4.5, z: 2.8, r0: 0.9, r1: 0.8, p: A, m: 'piel' },
    { k: 'e', u: -10.2, v: -8.4, z: -0.6, ru: 1.45, rv: 1.3, rw: 1.4, p: A, m: 'pelo' },
    { k: 'e', u: -8.4, v: -6.9, z: 0.6, ru: 2.15, rv: 2.05, rw: 2, a: -0.5, p: A, m: 'cara' },
    // el brazo de arriba, redondo, que cruza el pecho y descansa junto al codo
    { k: 'c', u0: -4.5, v0: -7.3, u1: -1.9, v1: -5.2, z: 3.4, r0: 1.6, r1: 1.25, p: A, m: 'piel' }, { k: 'c', u0: -1.9, v0: -5, u1: -4.9, v1: -4.3, z: 4.2, r0: 1.05, r1: 0.7, p: A, m: 'piel', liso: true },
  ];
  h_vol(R, x, y, s, a, pz, (p, f, a0, b0, X, Y, u, v) => {
    // el grano del barro, los poros y las manchas de almagre que quedan en la falda y el lecho
    const man = h_vn(u * 0.7 + 9, v * 0.9, 941), gr = (h_vn(u * 2.4, v * 2.4, 942) - 0.5) * 0.14 + (s > 1.6 ? (h(X, Y, 943) - 0.5) * 0.07 : 0); let P = p.p, g = f + gr;
    if (s > 2 && h(Math.floor(u * 2.2), Math.floor(v * 2.2), 944) < 0.035) g -= 0.24;
    if (p.m === 'falda' || p.m === 'fleco') {
      // los pliegues a lo largo de la falda, la cintura cosida y los flecos del borde
      const pl = (b0 + 1) * (s > 2.4 ? 3.6 : 2.2), w = Math.min(0.4, 0.42 / s); if (p.m === 'falda' && a0 < -0.62 && a0 > -0.62 - 0.36 / s) g -= 0.3; else if (p.m === 'fleco' && a0 > 0.5 && a0 < 0.5 + 0.36 / s) g -= 0.36; else if (p.m === 'fleco' && a0 > 0.5) { if (Math.floor((b0 + 1) * (s > 2 ? 7 : 3)) & 1) g -= 0.24; } else if (s > 1.4 && pl % 1 < w * 1.6 && a0 > -0.55) g -= 0.15;
      if (man > 0.62) g -= 0.05;
    }
    if (p.m === 'larguero') { if (Math.abs(b0) < 0.16) g -= 0.26; else if (s > 1.6 && Math.floor((u + 20) / 1.15) % 2 === 0 && b0 > 0.2) g -= 0.14; }
    if (p.m === 'cama' && man > 0.6) P = h_OCRE;
    if (p.m === 'pelo') { g -= 0.16; if (s > 1.6 && Math.abs(Math.sin((a0 * 1.2 + b0) * 5)) < 0.35) g -= 0.18; }
    if (p.m === 'cara') {
      // dormida: los párpados cerrados (dos curvas), la nariz y la boca tranquila; se pintan desde escala 1
      const cu = a0 * 2.15, cv = b0 * 2.05, px = 0.52 / s, q = (U, V, w, hh) => Math.abs(cu - U) < Math.max(w, px) && Math.abs(cv - V) < Math.max(hh, px);
      if (cv < -0.95 + 0.1 * cu * cu || cu < -1.62) { g -= 0.32; if (s > 1.6 && Math.abs(Math.sin(cu * 4.2 + cv)) < 0.32) g -= 0.18; }   // el pelo recogido
      else if (s < 1.6) { if (q(0.55, 0.15, 0.3, 0.3)) return P[0]; }
      else { g = g * 0.8 + 0.24; const cur = (U) => 0.12 - 0.22 * ((cu - U) / 0.42) ** 2; for (const U of [-0.55, 0.85]) if (Math.abs(cu - U) < 0.46 && Math.abs(cv - 0.02 - cur(U)) < Math.max(0.1, px)) return P[0]; if (Math.abs(cu - 0.15) < 0.17 && cv > 0 && cv < 0.62) g += 0.14; if (q(0.15, 0.68, 0.24, 0.08)) g -= 0.2; if (Math.abs(cu - 0.15) < 0.44 && Math.abs(cv - 1.12 + 0.12 * ((cu - 0.15) / 0.44) ** 2) < Math.max(0.09, px)) return h_OCRE[1]; if (Math.hypot(cu + 0.8, cv - 0.75) < 0.36 || Math.hypot(cu - 1.15, cv - 0.75) < 0.36) P = h_FALDA; }
    }
    return h_ton(P, h_cl(g), X, Y, 0.55);
  }, { luz });
  if (o.brillo) h_chispa(R, x - 4 * s, y - 9 * s, 3 * s, o.brillo * Math.max(0, Math.sin(t * 1.7)));
  return { caja: [x - 12 * s, y - 10.6 * s, x + 12 * s, y], cara: [x - 8.4 * s, y - 6.9 * s] };
}
export function c_guerrero(R, x, y, t, o = {}) {
  const s = o.escala ?? 1, dir = o.dir ?? 1, col = h_cl(o.color ?? 0), tr = h_cl(o.trozos ?? 0), mal = o.monta === 'mal', ci = ((o.cara ?? 0) % 6 + 6) % 6, [mono, big, per, cej, tu] = h_CARAS[ci], B = h_GB, G = h_GC, sem = 950 + ci;
  const guarda = s < 1.6 && (tr === 0 || tr === 1) && !mal && !o.luz, luz = o.luz ?? [-0.5 + (guarda ? 0 : Math.sin(t * 0.7) * 0.08), -0.62, 0.6]; x = Math.round(x); y = Math.round(y);
  // los grupos: cada uno con su origen (el punto por el que se une) y sus volúmenes en coordenadas de ese origen
  const E = (u, v, z, ru, rv, rw, m, n = 2, a = 0) => ({ k: 'e', u, v, z, ru, rv, rw, n, a, m, p: B }), Cc = (u0, v0, u1, v1, z, r0, r1, m) => ({ k: 'c', u0, v0, u1, v1, z, r0, r1, m, p: B });
  const brazo = (d) => [Cc(0, 0.2, -d * 0.6, 4.4, 0, 1.5, 1.45, 'tunica'), Cc(-d * 0.6, 4.6, d * 0.7, 7.2, 0.6, 1.45, 1.4, 'tunica'), E(d * 1.2, 7.9, 1.2, 1.1, 1.1, 1.1, 'piel'), E(-d * 0.1, -0.1, 0.8, 1.95, 2.4, 1.8, 'hombro')];
  const moño = mono === 'gorro' ? [E(0, -7.3, 0.2, 2.6, 1.2, 2.4, 'gorro', 4), E(0.5, -8.7, 0, 1.7, 1, 1.5, 'gorro', 4)] : [E(mono === 'd' ? 1.7 : mono === 'i' ? -1.7 : 0, -7.9, -0.2, 1.5, 1.35, 1.4, 'mono')];
  const GR = {
    piernas: { o: [0, 0], z: 0, pz: [E(0, -0.8, 0, 6, 0.8, 3, 'losa', 4), Cc(-2.3, -8.4, -2.5, -4.6, 0, 1.8, 1.7, 'pantalon'), Cc(2.3, -8.4, 2.5, -4.6, 0, 1.8, 1.7, 'pantalon'), Cc(-2.5, -4, -2.6, -2.6, 0.1, 1.5, 1.4, 'bota'), Cc(2.5, -4, 2.6, -2.6, 0.1, 1.5, 1.4, 'bota'), E(-3, -2.2, 0.8, 1.9, 0.95, 1.5, 'bota'), E(3, -2.2, 0.8, 1.9, 0.95, 1.5, 'bota')] },
    torso: { o: [0, -8.4], z: 1, pz: [E(0, -1.6, 0, 5, 5.2, 3, 'tunica', 4), E(0, -5.6, 0.6, 4.3, 4.6, 3.2, 'coraza', 4), E(0, -10, 1.2, 2.7, 1, 2, 'panuelo')] },
    brazoI: { o: [-4.7, -16.4], z: 2, pz: brazo(1) }, brazoD: { o: [4.7, -16.4], z: 2, pz: brazo(-1) },
    cabeza: { o: [0, -18.6], z: 3, pz: [E(0, 0.2, -0.6, 1.5, 1.3, 1.4, 'piel'), E(-3.1, -3, -0.4, 0.75, 1.1, 0.7, 'piel'), E(3.1, -3, -0.4, 0.75, 1.1, 0.7, 'piel'), E(0, -3.3, 0.2, 3.15, 3.5, 2.8, 'cara', 4), ...moño] },
  };
  // dónde está cada grupo: montado (o mal montado: el brazo donde va la cabeza y la cabeza donde va el brazo) o por el suelo
  const pie = { piernas: [0, 0, 0], torso: [0, -8.4, 0], brazoI: [-4.7, -16.4, 0], brazoD: [4.7, -16.4, 0], cabeza: [0, -18.6, 0] };
  if (mal) { pie.brazoD = [0.4, -18.2, Math.PI + 0.18 + Math.sin(t * 2.2) * 0.13]; pie.cabeza = [7.4, -14.6, 1.25 + Math.sin(t * 1.3) * 0.05]; }
  const suelo = { piernas: [-15.5, 0, 0], torso: [1.5, -4.6, 1.42], cabeza: [14.6, -2.6, 0.5], brazoI: [-6.6, -1.9, 1.35], brazoD: [19, -1.8, -1.45] };
  if (o.sombra !== false) { h_som(R, x + 1.5 * s + (tr > 0 ? dir * suelo.piernas[0] * h_su(tr) * s : 0), y, 7.4 * s, 1.3 * s, 0.4); if (tr > 0.5) for (const [k, w] of [['torso', 8], ['cabeza', 4], ['brazoI', 5], ['brazoD', 5]]) h_som(R, x + dir * suelo[k][0] * s, y, w * s, 1.1 * s, 0.35 * h_tr(tr, 0.5, 1)); }
  const pinta = (p, f, a0, b0, X, Y, u, v) => {
    const parche = h_vn(u * 0.55 + sem, v * 0.55 + 3, 945) * 0.7 + h_vn(u * 1.7, v * 1.7 + sem, 946) * 0.3, um = 1.12 - col * 1.24, pint = parche > um, canto = !pint && col > 0.02 && parche > um - 0.028;
    let g = f + (h_vn(u * 2.1, v * 2.1, 947) - 0.5) * 0.12, P = B; const m = p.m;
    if (pint) P = m === 'coraza' || m === 'hombro' ? G.coraza : m === 'tunica' ? G.tunica[tu] : m === 'piel' || m === 'cara' ? G.piel : m === 'pantalon' ? G.pantalon : m === 'bota' || m === 'gorro' ? G.bota : m === 'mono' ? G.pelo : m === 'panuelo' ? G.panuelo : B;
    if (canto && m !== 'losa') return s > 1.4 ? hex('#f4e4c8') : P[4];   // la laca que se levanta: un filo claro
    if (m === 'coraza') { const fu = ((u + 40) / 1.85) % 1, fv = ((-v + 40) / 1.95) % 1, w = Math.min(0.5, 0.6 / s); if (fv < w * 0.62) g -= 0.34; else if (fu < w * 0.5) g -= 0.2; else if (s > 1.3 && Math.abs(fu - 0.55) < 0.17 && Math.abs(fv - 0.62) < 0.17) return pint ? G.cinta : P[5]; else if (s <= 1.3 && fu > 0.45 && fv > 0.6 && ((Math.floor((u + 40) / 1.85) + Math.floor((-v + 40) / 1.95)) & 1)) return pint ? G.cinta : P[4]; }
    if (m === 'hombro') { const fv = ((-v + 40) / 1.5) % 1; if (fv < 0.34) g -= 0.26; else if (s > 1.6 && Math.abs(((u + 40) / 1.4) % 1 - 0.5) < 0.18 && fv > 0.55) return pint ? G.cinta : P[5]; }
    if (m === 'tunica') { g -= Math.abs(Math.sin(u * 1.15)) < 0.24 ? 0.16 : 0; if (p.n === 4) { if (b0 > 0.78) return pint ? G.panuelo[b0 > 0.9 ? 1 : 3] : B[b0 > 0.9 ? 1 : 4]; g += 0.1; } }
    if (m === 'losa') g -= 0.1;
    if (m === 'mono') { if (b0 > 0.42) return pint ? G.cinta : P[0]; if (s > 1.6 && Math.abs(Math.sin(a0 * 5 + b0 * 2)) < 0.3) g -= 0.2; if (!pint) g -= 0.26; }
    if (m === 'cara') {
      const cu = a0 * 3.15, cv = b0 * 3.5, px = 0.55 / s, q = (U, V, w, hh) => Math.abs(cu - U) < Math.max(w, px) && Math.abs(cv - V) < Math.max(hh, px), osc = pint ? G.pelo[1] : P[0];
      // el pelo peinado hacia arriba (con rayas) y las patillas; nunca sobre la cara
      if (cv < -1.75 || (Math.abs(cu) > 2.75 && cv < 0.4)) { const H = pint ? G.pelo : P; return s > 1.6 && Math.abs(Math.sin(cu * 3.4)) < 0.3 ? H[1] : h_ton(H, h_cl(f - (pint ? 0.05 : 0.4)), X, Y, 0.5); }
      if (cej ? q(-1.35, -0.85, 0.75, 0.16) || q(1.35, -0.85, 0.75, 0.16) : s > 1.5 && (q(-1.35, -0.95, 0.7, 0.13) || q(1.35, -0.95, 0.7, 0.13))) return osc;
      if (q(-1.3, 0, 0.42, s > 1.6 ? 0.24 : 0.5) || q(1.3, 0, 0.42, s > 1.6 ? 0.24 : 0.5)) return osc;
      if (s > 1.5 && (q(-1.3, 0, 0.75, 0.36) || q(1.3, 0, 0.75, 0.36))) return P[5];
      if (s > 1.3 && q(0, 0.55, 0.36, 0.7)) g += cu < 0 ? 0.2 : -0.16;
      const bv = 1.5; if (big === 'fino' ? q(0, bv, 1.35, 0.13) : big === 'corto' ? q(0, bv, 0.75, 0.2) : big === 'ancho' ? q(0, bv + Math.abs(cu) * 0.12, 1.75, 0.24) : big === 'rizado' ? q(0, bv, 1.1, 0.14) || q(-1.55, bv - 0.4, 0.3, 0.3) || q(1.55, bv - 0.4, 0.3, 0.3) : false) return osc;
      if (q(0, 2.25, 0.6, 0.14) && s > 1.2) return pint ? hex('#b04438') : P[1];
      if (per && q(0, 3, per > 1 ? 1.1 : 0.4, 0.42)) return osc;
      if (per > 1 && Math.abs(cu) > 1.9 && cv > 1.2) return osc;
    }
    // el polvo del loess en los hombros y las grietas finas
    if (!pint && s > 1.6 && Math.abs(h_vn(u * 0.5 + 5, v * 0.5 + sem, 948) - 0.5) < 0.012) g -= 0.2;
    return h_ton(P, h_cl(g), X, Y, 0.5);
  };
  const kf = guarda ? [ci, dir, Math.round(col * 40), tr, Math.round(s * 100)].join('|') : null, ya = kf && h_FILA.get(kf), px = new Map(), LZ = R;
  if (kf && !ya) R = { pset: (a, b, c) => px.set((a - x) + ',' + (b - y), [a - x, b - y, c]) };
  const res = {}, orden = Object.keys(GR).sort((a, b) => GR[a].z - GR[b].z); if (mal && tr < 0.5) orden.sort((a, b) => (a === 'brazoD' ? 0 : a === 'cabeza' ? 9 : GR[a].z) - (b === 'brazoD' ? 0 : b === 'cabeza' ? 9 : GR[b].z));
  if (ya) { for (const k in ya.res) res[k] = [x + ya.res[k][0], y + ya.res[k][1]]; } else for (const k of orden) {
    const i = ['piernas', 'brazoI', 'brazoD', 'cabeza', 'torso'].indexOf(k), u = h_su(h_tr(tr, i * 0.06, 0.76 + i * 0.06)), A = pie[k], D = suelo[k], salto = Math.sin(Math.PI * u) * (k === 'piernas' ? 0 : 7), U = lerp(A[0], D[0], u), V = lerp(A[1], D[1], u) - salto, an = lerp(A[2], D[2], u) + (u > 0 && u < 1 ? Math.sin(u * Math.PI) * (i - 2) * 0.5 : 0);
    h_vol(R, x + dir * U * s, y + V * s, s, an * dir, dir < 0 ? GR[k].pz.map((p) => p.k === 'c' ? { ...p, u0: -p.u0, u1: -p.u1 } : { ...p, u: -p.u }) : GR[k].pz, (p, f, a, b, X, Y, uu, vv) => pinta(p, f, a, b, X, Y, uu * dir + GR[k].o[0], vv + GR[k].o[1]), { luz });
    // el hueco del cuello, a la vista cuando la cabeza no está
    if (k === 'torso' && (u > 0.12 || mal)) { const n = h_pin(R, x + dir * U * s, y + V * s, s), c = Math.cos(an * dir), e = Math.sin(an * dir), r = -10.6; n.e(-r * e * 1, r * c, u > 0.5 ? 0.9 : 1.7, u > 0.5 ? 1.7 : 0.7, hex('#241210')); }
    res[k] = [x + dir * U * s, y + V * s];
  }
  R = LZ; if (kf && !ya) h_FILA.set(kf, { px: [...px.values()], res: Object.fromEntries(Object.entries(res).map(([k, v]) => [k, [v[0] - x, v[1] - y]])) }); if (kf) for (const [a, b, c] of h_FILA.get(kf).px) R.pset(x + a, y + b, c);
  // copos de pintura que se desprenden y caen, rizándose (o.copos 0–1: cuántos)
  const nc = Math.round((o.copos ?? 0) * 12); for (let k = 0; k < nc; k++) { const f = (t * 0.33 + h(k, ci, 949)) % 1, u = (h(k, 2, 949) - 0.5) * 11 + Math.sin(f * 9 + k) * 1.6, v = lerp(-9 - h(k, 3, 949) * 13, -0.5, f * f), c = [G.tunica[tu][3], G.pantalon[3], G.piel[3], G.panuelo[3]][k % 4], X = Math.round(x + u * s), Y = Math.round(y + v * s), an = Math.floor(t * 6 + k) & 1; R.pset(X, Y, c); R.pset(X + 1, Y - an, c); if (s > 1.4) R.pset(X + an, Y + 1, hex('#f4e4c8')); }
  return { cabeza: [res.cabeza[0], res.cabeza[1] - 3.3 * s], torso: res.torso, brazos: [res.brazoI, res.brazoD], piernas: res.piernas, alto: 28 * s };
}
export function c_mercurio(R, x, y, t, o = {}) {
  const s = o.escala ?? 1, n = Math.max(1, Math.round(o.n ?? 6)), ju = h_su(o.junta ?? 0), to = h_cl(o.torre ?? 0), an = o.ancho ?? 26, G = [];
  if (to > 0) {
    // LA TORRE: gotas como ladrillos, 3 + 2 + 1, que se apilan (0–0,6), tiemblan y se escurren hasta hacerse charco (0,6–1)
    const F = [[-5, 0], [0, 0], [5, 0], [-2.5, 1], [2.5, 1], [0, 2]], cae = h_tr(to, 0.62, 1);
    F.forEach(([u, k], i) => { const a = h_tr(to, i * 0.09, i * 0.09 + 0.09); if (a <= 0) return; const b = h_su(h_tr(cae, (2 - k) * 0.12, 0.75 + (2 - k) * 0.1)), tb = Math.sin(t * 9 + i * 2) * 0.25 * (to > 0.3 ? 1 : 0), v0 = -1.75 - k * 3.3 - (1 - h_su(a)) * 9, U = u + tb * k + b * (u * 1.5 + (i % 2 ? 6 : -5) * (k * 0.6 + 0.2)), V = lerp(v0, -1.1, b * b); G.push({ u: U, v: V, ru: lerp(2.35, 3.4, b), rv: lerp(1.5, 1, b) + Math.sin(t * 7 + i) * 0.06 }); });
    // las gotitas que saltan al escurrirse
    if (cae > 0.05 && cae < 1) for (let k = 0; k < 6; k++) { const f = h_tr(cae, 0.05 + k * 0.05, 0.6 + k * 0.05); if (f > 0 && f < 1) G.push({ u: (k % 2 ? 1 : -1) * (4 + f * (7 + k * 2)), v: -2 - Math.sin(Math.PI * f) * (6 + k), ru: 0.75, rv: 0.75 }); }
  } else for (let k = 0; k < n; k++) {
    // sueltas: cada una rueda a su ritmo, choca y vuelve; al juntarse van todas al centro y se hacen una sola
    const r = (1.5 + h(k, 1, 951) * 1.5) * Math.sqrt(6 / Math.max(6, n)) * 1, u0 = ((k + 0.5) / n - 0.5) * an, w = 0.6 + h(k, 2, 951) * 0.8, pr = (h(k, 3, 951) - 0.5) * 3;
    const u = lerp(u0 + Math.sin(t * w + k * 2.4) * 2.6 * (o.quietas ? 0.1 : 1), Math.sin(t * 1.2) * 0.4, ju), R1 = r * lerp(1, 1 + 0.32 * Math.sqrt(n), ju);
    G.push({ u, v: -R1 * 0.72 + pr * (1 - ju), ru: R1 * 1.12, rv: R1 * 0.82 + Math.sin(t * 3 + k) * 0.05, pr });
  }
  // la sombra y el reflejo de cada una en la mesa
  if (o.sombra !== false) for (const g of G) h_som(R, x + (g.u + 0.8) * s, y + ((g.pr ?? 0) * (1 - ju) + 0.2) * s, g.ru * 1.25 * s, Math.max(0.8, g.ru * 0.32 * s), 0.38);
  // las de atrás primero; las de profundidad parecida, juntas, para que se fundan
  if (to > 0 || ju > 0.35) h_plata(R, x, y, s, G, t, o); else for (const g of [...G].sort((a, b) => a.v + a.rv - b.v - b.rv)) h_plata(R, x, y, s, G.filter((q) => q === g || Math.abs(q.pr - g.pr) < 0.8 && Math.abs(q.u - g.u) < q.ru + g.ru), t, o);
  // el destello que salta de gota en gota
  const i = Math.floor(t * 1.4) % G.length, g = G[i], a = Math.sin(Math.PI * ((t * 1.4) % 1)); if (g) h_chispa(R, x + (g.u - g.ru * 0.38) * s, y + (g.v - g.rv * 0.45) * s, 3.2 * Math.max(1, s * 0.8), a);
  return { gotas: G.map((q) => [x + q.u * s, y + q.v * s, q.ru * s]), grande: ju > 0.5 && !to ? [x + G[0].u * s, y + G[0].v * s] : null };
}
export function c_atomos(R, x, y, t, o = {}) {
  const s = o.escala ?? 1, tipo = o.tipo === 'mercurio' ? 'mercurio' : 'hierro', ap = h_cl(o.aparece ?? 1), cy = y - 20 * s, out = [];
  if (tipo === 'hierro') {
    // LA REJA: 4 × 3 átomos en su sitio exacto; se dan la mano a los lados y arriba y abajo, y los electrones corren por ella
    const N = 4, M = 3, dx = 19 * s, dy = 15 * s, r = 5 * s, P = (i, j) => [x + (i - (N - 1) / 2) * dx, cy + (j - (M - 1) / 2) * dy], q = o.golpe ? Math.sin(t * 40) * 0.7 * h_cl(o.golpe) : 0;
    for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { const [X, Y] = P(i, j), a = h_tr(ap, 0, 0.5) * 12 - (j * N + i), m = h_tr(ap, 0.5, 0.8) * 5 - (i + j); out.push([X, Y]); if (a <= 0) continue; h_tzA(R, X + q, Y, r, -1.5, -1.5 + Math.PI * 2, h_TZ.b, Math.min(1, a)); if (a >= 1) h_tzCara(R, X + q, Y, s, 'hierro', t, j * N + i);
      // las manos: un brazo de cada uno que se encuentran en medio, con el nudo de los dedos
      if (m > 0) { const u = Math.min(1, m); if (i < N - 1) { h_tzL(R, X + r + 1, Y + 1 * s, X + r + 1 + (dx / 2 - r - 1) * u, Y + 1 * s, h_TZ.az); h_tzL(R, X + dx - r - 1, Y + 1 * s, X + dx - r - 1 - (dx / 2 - r - 1) * u, Y + 1 * s, h_TZ.az); if (u >= 1) { const w = Math.max(1, Math.round(1.4 * s)); for (let b = -w; b <= w; b++) for (let e = -w; e <= w; e++) if (Math.abs(b) + Math.abs(e) <= w + 0.5) h_mz(R, X + dx / 2 + b, Y + s + e, h_TZ.az, 0.95); } }
        if (j < M - 1) { h_tzL(R, X, Y + r + 1, X, Y + r + 1 + (dy - 2 * r - 2) * u, h_TZ.az); if (u >= 1 && dy - 2 * r > 3) { h_mz(R, X - 1, Y + dy / 2, h_TZ.az, 0.95); h_mz(R, X + 1, Y + dy / 2, h_TZ.az, 0.95); } } } }
    // los electrones compartidos: van de átomo en átomo por toda la reja, sin quedarse con ninguno
    const e = h_tr(ap, 0.8, 1); if (e > 0) for (let k = 0; k < 8; k++) { const fila = k % 3, ida = k & 1 ? 1 : -1, L = (N - 1) * dx + 2 * r + 6 * s, u = ((t * (0.16 + (k % 4) * 0.03) + h(k, 1, 963)) % 1), X = x + ida * (u - 0.5) * L, Y = cy + (fila - 1) * dy - (r + 2 * s) + Math.sin(u * Math.PI * 7 + k) * 1.6 * s; h_tzE(R, X, Y, s, e * Math.min(1, Math.sin(Math.PI * u) * 5)); }
    // el marco de la reja: cuatro esquinas, para que se lea dura
    if (ap >= 1) for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const X = x + a * (1.5 * dx + r + 3 * s), Y = cy + b * (dy + r + 2.4 * s); h_tzL(R, X, Y, X - a * 4 * s, Y, h_TZ.b); h_tzL(R, X, Y, X, Y - b * 4 * s, h_TZ.b); }
  } else {
    // EL LÍQUIDO: ocho átomos que abrazan sus electrones contra la tripa; las filas resbalan unas sobre otras y cambian de vecino
    const r = 4.4 * s, F = [[3, -14], [2, -1], [3, 12]]; let i = 0;
    F.forEach(([n, v], j) => { for (let k = 0; k < n; k++, i++) {
      const d = Math.sin(t * 0.8 + j * 2.1) * 5.5 * (j === 1 ? -1.5 : 1), X = x + ((k - (n - 1) / 2) * 20 + d) * s, Y = cy + (v + Math.sin(t * 1.5 + i * 1.7) * 0.9) * s, a = h_tr(ap, 0, 0.55) * 9 - i; out.push([X, Y]); if (a <= 0) continue;
      h_tzA(R, X, Y, r, -1.5, -1.5 + Math.PI * 2, h_TZ.b, Math.min(1, a)); if (a < 1) continue; h_tzCara(R, X, Y - 0.4 * s, s, 'mercurio', t, i);
      // el abrazo: los dos brazos salen de los lados, rodean por debajo y se cierran con los dos electrones apretados dentro
      const b = h_tr(ap, 0.5 + i * 0.03, 0.66 + i * 0.03), ap2 = Math.sin(t * 2.4 + i) * 0.25 * s; if (b > 0) {
        for (const z of [-1, 1]) for (let m = 0; m <= 26 * b; m++) { const q = m / 26, A = q * Math.PI / 2 * 1.02, U = Math.cos(A) * (r + 1.9 * s - ap2), V = Math.sin(A) * (r + 3.6 * s + ap2) - 0.4 * s; h_tiza(R, X + z * U, Y + V, h_TZ.az, 1.1); if (s > 0.9 && q > 0.86) h_tiza(R, X + z * U, Y + V - 1, h_TZ.az); }
        for (const z of [-1, 1]) h_tzE(R, X + z * 1.8 * s + Math.sin(t * 5 + i + z) * 0.5 * s, Y + r + 1.2 * s, s * 0.8, b); }
    } });
    // el contorno del charco, que se mueve, y las rayitas de resbalar entre filas
    const g = h_tr(ap, 0.8, 1); if (g > 0) { const n = Math.round(150 * s); for (let k = 0; k < n * g; k++) { const a = k / n * Math.PI * 2 + 2.4, w = 1 + 0.035 * Math.sin(a * 5 + t * 1.7) + 0.025 * Math.sin(a * 3 - t * 1.1), X = x + Math.cos(a) * 38 * s * w, Y = cy + (1.6 + Math.sin(a) * 22 * w) * s; if ((k >> 2) % 3 !== 2) h_tiza(R, X, Y, h_TZ.b, 0.75); }
      for (const [j, v] of [[1, 0]]) { const d = (Math.cos(t * 0.8 + 2.1) > 0 ? -1 : 1); for (const u of [-31, 24]) { const X = x + (u + Math.sin(t * 0.8 + j * 4.2) * 1.5) * s; h_tzL(R, X, cy + v * s, X + 7 * s, cy + v * s, h_TZ.ro); const p = d > 0 ? X + 7 * s : X; h_tzL(R, p, cy + v * s, p - d * 2.4 * s, cy + (v - 2.4) * s, h_TZ.ro); h_tzL(R, p, cy + v * s, p - d * 2.4 * s, cy + (v + 2.4) * s, h_TZ.ro); } } }
  }
  // el polvo de tiza que cae mientras se dibuja
  if (ap > 0 && ap < 1) for (let k = 0; k < 10; k++) { const f = (t * 0.9 + h(k, 4, 964)) % 1, [a, b] = out[Math.min(out.length - 1, Math.floor(ap * out.length))]; h_mz(R, a + (h(k, 5, 964) - 0.5) * 12 * s, b + f * 14 * s, h_TZ.b, (1 - f) * 0.7); }
  return { atomos: out, caja: [x - 38 * s, cy - 22 * s, x + 38 * s, cy + 22 * s] };
}
// c_gagIN: ver la cabecera del grupo H
export function c_gagIN(R, x, y, t, o = {}) { return (h_GAG[o.tipo] ?? h_GAG.farol)(R, x, y, t, o.escala ?? 1, o); }
const A_VISTAS = { rio: a_rio, taller: a_taller, manantial: a_manantial, semilla: a_semilla, ocaso: a_ocaso };

// a_B: la trama de Bayer de 4 × 4 en 0–1; a_h: ruido entero rápido 0–1; a_vn: ruido suave (0–1) para nieblas y bordes
const A_B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

const a_b = (x, y) => A_B4[((y & 3) << 2) | (x & 3)];

const a_h = (x, y, k = 0) => { let n = (Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(k | 0, 1442695041)) | 0; n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };

const a_vn = (x, y, k = 0) => { const x0 = Math.floor(x), y0 = Math.floor(y), fx = x - x0, fy = y - y0, sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy), a = a_h(x0, y0, k), b = a_h(x0 + 1, y0, k), c = a_h(x0, y0 + 1, k), d = a_h(x0 + 1, y0 + 1, k); return a + (b - a) * sx + (c + (d - c) * sx - a - (b - a) * sx) * sy; };

const a_cl = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);

const a_tr = (t, a, b) => { const u = a_cl((t - a) / (b - a)); return u * u * (3 - 2 * u); };

// a_mz: mezcla dos colores; a_x: un color por un factor (0–2); a_r: rampa de textos a colores
const a_mz = (a, b, u) => ((255 << 24) | (Math.round(((a >> 16) & 255) + (((b >> 16) & 255) - ((a >> 16) & 255)) * u) << 16) | (Math.round(((a >> 8) & 255) + (((b >> 8) & 255) - ((a >> 8) & 255)) * u) << 8) | Math.round((a & 255) + ((b & 255) - (a & 255)) * u)) >>> 0;

const a_x = (a, f) => ((255 << 24) | (Math.min(255, ((a >> 16) & 255) * f) << 16) | (Math.min(255, ((a >> 8) & 255) * f) << 8) | Math.min(255, (a & 255) * f)) >>> 0;

const a_r = (...s) => s.map((c) => hex(c));

// a_tono: el color de una rampa para v en 0–1, con trama entre escalones
const a_tono = (ra, v, x, y) => ra[a_cl(Math.floor(a_cl(v) * (ra.length - 1) + a_b(x, y)), 0, ra.length - 1)];

// a_lamina(R, clave, f): un decorado fijo que se pinta UNA vez: a (el color de cada píxel sin luz), nx, ny (hacia dónde
// mira la superficie, para que la luz de las antorchas la modele), lej (0–1, cuánto le llega la luz de cerca) y cap (qué
// es: 0 lejos, 1 pared, 2 suelo o mueble de la orilla, 9 mercurio). Se guarda por clave.
const A_LAM = new Map();

function a_lamina(R, clave, f) {
  let g = A_LAM.get(clave); if (g) return g;
  const n = 320 * 180; g = { a: R.nuevo(), nx: new Float32Array(n), ny: new Float32Array(n), lej: new Float32Array(n).fill(1), cap: new Uint8Array(n) };
  A_LAM.set(clave, g);
  g.a.fill(hex('#2a2638'));
  const prev = R.usar(g.a); try { f(g); } finally { R.usar(prev); }
  return g;
}

// a_ilumina: pinta la lámina en el lienzo con la luz de ambiente (amb: [r, g, b]) y las luces [{ x, y, z, r, f, c }]
// (x, y: dónde; z: a qué distancia de la pared; r: alcance; f: fuerza; c: color [r, g, b]), en escalones con trama
function a_ilumina(R, g, amb, luces, y0 = 0, y1 = 180) {
  const B = R.buf, A = g.a, NX = g.nx, NY = g.ny, LE = g.lej;
  const L = luces.filter((l) => l && l.f > 0.01).map((l) => ({ ...l, r2: 1 / (l.r * l.r), z2: (l.z ?? 26) ** 2, z: l.z ?? 26 }));
  for (let y = y0; y < y1; y++) for (let x = 0, i = y * 320; x < 320; x++, i++) {
    const c = A[i], nx = NX[i], ny = NY[i], le = LE[i], b = A_B4[((y & 3) << 2) | (x & 3)];
    const am = 1 - ny * 0.35 - nx * 0.12; let r = amb[0] * am, gg = amb[1] * am, bl = amb[2] * am;
    for (let k = 0; k < L.length; k++) {
      const l = L[k], dx = l.x - x, dy = l.y - y, d2 = dx * dx + dy * dy, ca = 1 / (1 + d2 * l.r2);
      let f = l.f * (l.todo ? 1 : le) * (ca * ca * 1.15 - 0.03); if (f <= 0.02) continue;
      const nl = (nx * dx + ny * dy + l.z) / Math.sqrt(d2 + l.z2); if (nl <= 0) continue;
      f = Math.floor(f * nl * 7 + 0.22 + b * 0.56) / 7; if (f <= 0) continue;
      r += l.c[0] * f; gg += l.c[1] * f; bl += l.c[2] * f;
    }
    r *= c & 255; gg *= (c >> 8) & 255; bl *= (c >> 16) & 255;
    B[i] = (0xff000000 | ((bl > 255 ? 255 : bl) << 16) | ((gg > 255 ? 255 : gg) << 8) | (r > 255 ? 255 : r)) >>> 0;
  }
}

// a_roca: un píxel de roca tallada en bloques con grieta y canto claro. o: ex, ey (tamaño del bloque), k (semilla), ra
// (rampa de 5 tonos), lej, cap, rel (relieve 0–1), dny (inclinación de más: < 0 mira arriba)
function a_roca(g, x, y, o) {
  const i = y * 320 + x, k = o.k ?? 1, wx = x + (a_vn(x * 0.09, y * 0.09, k + 7) - 0.5) * o.ex * 0.9, wy = y + (a_vn(x * 0.09, y * 0.09, k + 8) - 0.5) * o.ey * 0.9;
  const u = wx / o.ex, v = wy / o.ey, gx = Math.floor(u), gy = Math.floor(v);
  let d1 = 9, d2 = 9, cx = 0, cy = 0, id = 0;
  for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const px = gx + a + 0.15 + a_h(gx + a, gy + b, k) * 0.7, py = gy + b + 0.15 + a_h(gx + a, gy + b, k + 1) * 0.7, d = Math.hypot(px - u, py - v); if (d < d1) { d2 = d1; d1 = d; cx = px; cy = py; id = (gx + a) * 131 + (gy + b) * 17; } else if (d < d2) d2 = d; }
  const rel = o.rel ?? 1, h1 = a_h(id, 3, k), h2 = a_h(id, 5, k), h3 = a_h(id, 7, k), gr = d2 - d1;
  g.nx[i] = ((h1 - 0.5) * 1.3 + (u - cx) * 0.9) * rel; g.ny[i] = ((h2 - 0.5) * 1.1 + (v - cy) * 0.9) * rel + (o.dny ?? 0);
  let q = 2 + (h3 > 0.62 ? 1 : h3 < 0.25 ? -1 : 0);
  const m = a_h(x, y, k + 3); if (m > 0.93) q++; else if (m < 0.07) q--;
  if (gr < 0.075) q = 0; else if (gr < 0.17 && v < cy && u < cx + 0.2) q = 4; else if (gr < 0.17 && v > cy) q = 1;
  if (o.calma) { q = gr < 0.05 ? 1 : 2; g.nx[i] *= 0.4; g.ny[i] *= 0.4; }
  g.a[i] = o.ra[a_cl(q, 0, 4)]; g.lej[i] = o.lej ?? 1; g.cap[i] = o.cap ?? 1;
}

// a_caliza: una estalactita (o.sube: estalagmita) redonda, con anillos, cantos y la gota de la punta
function a_caliza(g, x0, y0, largo, w, o) {
  const s = o.sube ? -1 : 1, k = o.k ?? 1, ra = o.ra;
  for (let j = 0; j < largo; j++) {
    const u = j / largo, hw = Math.max(0.6, w * (Math.pow(1 - u, 0.75) + 0.13 * Math.sin(j * 0.55 + k) * (1 - u) + (u < 0.12 ? (0.12 - u) * 3.5 : 0))), y = Math.round(y0 + s * j), cx = x0 + Math.sin(j * 0.12 + k) * 0.9;
    if (y < 0 || y > 179) continue;
    for (let x = Math.floor(cx - hw - 0.5); x <= Math.ceil(cx + hw - 0.5); x++) {
      if (x < 0 || x > 319) continue; const e = (x + 0.5 - cx) / (hw + 0.35), i = y * 320 + x; if (Math.abs(e) > 1.08) continue;
      const an = (j + Math.round(e * e * 2.2) * s + k) % 5, m = a_h(x, y, k);
      let q = an === 0 ? 1 : an === 1 ? 3 : 2; if (e < -0.35 && e > -0.7) q++; if (e > 0.62) q--; if (Math.abs(e) > 0.94 && w > 1.6) q = 0; if (m > 0.94) q++;
      if (o.calma) q = Math.abs(e) > 0.94 ? 1 : 2;
      g.a[i] = ra[a_cl(q, 0, 4)]; g.nx[i] = e * 0.95; g.ny[i] = (o.sube ? -0.3 : 0.25) + (an === 1 ? -0.3 : 0); g.lej[i] = o.lej ?? 1; g.cap[i] = o.cap ?? 1;
    }
  }
}

// a_pega: marca como mueble u orilla (cap, lej, plano) lo que acaba de pintarse en la lámina dentro del recuadro
function a_pega(R, g, x0, y0, x1, y1, pinta, o = {}) {
  const antes = g.a.slice(); pinta();
  for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) { const i = y * 320 + x; if (g.a[i] !== antes[i]) { g.cap[i] = o.cap ?? 2; g.lej[i] = o.lej ?? 1; g.nx[i] = o.nx ?? 0; g.ny[i] = o.ny ?? -0.1; } }
}

// a_sprite: filas de caracteres a escala s (para los objetos dibujados a mano)
const a_sprite = (R, filas, x, y, dic, s = 1, espejo = false) => { const w = filas[0].length; filas.forEach((f, j) => { for (let i = 0; i < w; i++) { const c = dic[f[espejo ? w - 1 - i : i]]; if (c != null) R.rect(Math.round(x + i * s), Math.round(y + j * s), Math.round(x + i * s + s - 1), Math.round(y + j * s + s - 1), c); } }); };

// a_halo: un resplandor que SUMA luz (color c = [r, g, b], fuerza f) en escalones con trama, sin tapar lo de debajo
function a_halo(R, cx, cy, r, c, f, vale = null) {
  const B = R.buf; cx = Math.round(cx); cy = Math.round(cy);
  for (let y = Math.max(0, Math.floor(cy - r)); y <= Math.min(179, cy + r); y++) for (let x = Math.max(0, Math.floor(cx - r)); x <= Math.min(319, cx + r); x++) {
    const g = 1 - Math.hypot(x - cx, y - cy) / r; if (g <= 0) continue; const i = y * 320 + x; if (vale && !vale(i)) continue;
    const q = Math.floor(g * g * f * 6 + 0.15 + a_b(x, y) * 0.6) / 6; if (q <= 0) continue; const p = B[i];
    B[i] = (0xff000000 | (Math.min(255, ((p >> 16) & 255) + c[2] * q) << 16) | (Math.min(255, ((p >> 8) & 255) + c[1] * q) << 8) | Math.min(255, (p & 255) + c[0] * q)) >>> 0;
  }
}

// a_llama(R, x, y, t, s): una llama viva con la base en (x, y); s: escala (1 = 9 px de alto). Con chispas que suben
const A_FUEGO = a_r('#b8301a', '#f0622a', '#ff9a3a', '#ffd070', '#fff6d0');

export function a_llama(R, x, y, t, s = 1, o = {}) {
  const H = 9 * s * (1 + 0.12 * Math.sin(t * 11 + x)), W = 2.9 * s;
  for (let j = 0; j < H + 2; j++) {
    const u = j / H, hw = W * (u < 0.28 ? 0.72 + u : Math.pow(Math.max(0, 1.13 - u), 0.85) * 1.1), dx = Math.sin(t * 9 - j * 0.55 / s + x) * u * 1.5 * s;
    for (let i = -Math.ceil(hw); i <= Math.ceil(hw); i++) { const e = Math.abs(i) / (hw + 0.4); if (e > 1 || u > 1.08) continue; const q = a_cl(4.6 - e * 2.6 - u * 2.7 + 0.5 * a_h(i, j, Math.floor(t * 8)), 0, 4) | 0; R.pset(Math.round(x + i + dx), Math.round(y - j), A_FUEGO[q]); }
  }
  if (o.chispas !== false) for (let k = 0; k < 3; k++) { const u = (t * 0.7 + k / 3 + x * 0.01) % 1; R.pset(Math.round(x + Math.sin(u * 7 + k * 2) * 4 * s), Math.round(y - H - u * 16 * s), A_FUEGO[u > 0.6 ? 0 : u > 0.3 ? 1 : 3]); }
}

// a_antorchaMano(R, x, y, t): la antorcha que lleva en la mano el sacerdote; (x, y): el puño. La llama queda 14 px encima
export function a_antorchaMano(R, x, y, t, o = {}) {
  const K = hex('#1a1424'), M = hex('#8a5a30'), L = hex('#b8804a');
  R.rect(x - 1, y - 9, x + 2, y + 5, K); R.rect(x, y - 9, x + 1, y + 4, M); R.rect(x, y - 9, x, y + 4, L);
  R.rect(x - 2, y - 13, x + 3, y - 8, K); R.rect(x - 1, y - 12, x + 2, y - 9, hex('#d8c088')); R.rect(x - 1, y - 11, x + 2, y - 11, hex('#a8844a')); R.pset(x + 2, y - 9, hex('#a8844a'));
  a_llama(R, x + 0.5, y - 12, t, o.s ?? 1.25);
  return [x, y - 18];
}

// a_farolMano(R, x, y, t): el farol de seda dorada con armazón de laca que lleva el emperador; (x, y): el puño, el farol cuelga
export function a_farolMano(R, x, y, t) {
  const K = hex('#1a1424'), dx = Math.round(Math.sin(t * 1.7) * 0.8), X = x + dx, late = Math.sin(t * 7) > 0.2;
  R.pset(x, y, K); R.pset(x, y + 1, K); R.pset(X, y + 2, K);
  R.rect(X - 3, y + 3, X + 3, y + 3, K); R.rect(X - 2, y + 4, X + 2, y + 4, C.lacaR);
  R.rect(X - 5, y + 5, X + 5, y + 12, K); R.rect(X - 4, y + 5, X + 4, y + 12, hex('#ffc050')); R.rect(X - 3, y + 6, X + 3, y + 11, hex('#ffe08a')); R.rect(X - 1, y + 7, X + 1, y + 10, late ? hex('#fffbe0') : hex('#fff0b0'));
  R.rect(X - 4, y + 5, X - 4, y + 12, hex('#e89038')); R.rect(X + 4, y + 5, X + 4, y + 12, hex('#e89038')); R.rect(X - 2, y + 5, X - 2, y + 12, hex('#d87828')); R.rect(X + 2, y + 5, X + 2, y + 12, hex('#d87828'));
  R.rect(X - 2, y + 13, X + 2, y + 13, C.lacaR); R.rect(X - 3, y + 14, X + 3, y + 14, K); R.pset(X, y + 15, C.lacaR); R.pset(X + (late ? 0 : 1), y + 16, C.lacaR); R.pset(X, y + 17, hex('#d03a30'));
  return [X, y + 9];
}

// a_espejo: prepara la lista de píxeles de mercurio de una lámina (cap 9). orilla: la línea de agua de las orillas
// (los muebles de cap 2 se reflejan desde ahí); fondo: la del fondo de la gruta (lo lejano se refleja desde ahí)
function a_espejo(g, orilla, fondo) {
  const n = []; const m = g.cap;
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x; if (m[i] === 9) n.push(i); }
  const d = new Uint8Array(320 * 180);   // a cuántos píxeles queda la orilla (1 el que la toca … 5)
  for (const i of n) { const x = i % 320, y = (i / 320) | 0; let v = 5; for (let r = 1; r <= 4 && v === 5; r++) for (const [a, b] of [[r, 0], [-r, 0], [0, r], [0, -r]]) { const X = x + a, Y = y + b; if (X >= 0 && X < 320 && Y >= 0 && Y < 180 && m[Y * 320 + X] !== 9) { v = r; break; } } d[i] = v; }
  return { n: Int32Array.from(n), d, orilla, fondo };
}

const A_HG = a_r('#232838', '#3a4252', '#525d70', '#6a7688', '#8794a6', '#a8b6c4', '#c8d4de', '#e6eef4', '#ffffff');

// el color del metal para una claridad v (0–1), con trama
const a_hg = (v, x, y) => A_HG[a_cl(Math.floor(v * 8 + 0.24 + a_b(x, y) * 0.5), 0, 8)];

// la onda lenta del metal en (x, y): −1 a 1
const a_onda = (x, y, t) => Math.sin(y * 0.46 - t * 1.15 + 2.3 * Math.sin(x * 0.017 + t * 0.31 + y * 0.02) + 0.7 * Math.sin(x * 0.05 - t * 0.5));

// a_mercurio(R, g, E, t, o): el río de plata: refleja de verdad lo que hay pintado encima (al revés, con ondas), lo pasa
// a la rampa del metal con el color de las luces, y le pone el borde redondo (sombra de contacto y filo blanco que corre).
// o.brillo(x, y) 0–1 (cuánto está encendido cada sitio), o.focos [[x, color, fuerza]]: la estela vertical de cada luz
function a_mercurio(R, g, E, t, o = {}) {
  const B = R.buf, m = g.cap, { n, d, orilla, fondo } = E, br = o.brillo;
  for (let q = 0; q < n.length; q++) {
    const i = n[q], y = (i / 320) | 0, x = i - y * 320, w = a_onda(x, y, t);
    let s = 0, cerca = false, su = 0, ex = 0, ey = 0;
    if (y > orilla) { const pr = y - orilla, sx = a_cl(x + Math.round(w * Math.min(1.5, 0.5 + pr * 0.03)), 0, 319), sy = 2 * orilla - y + (w > 0.6 ? 1 : 0); const q2 = sy >= 0 ? m[sy * 320 + sx] : 0; if (q2 === 2 || q2 === 3) { su = q2 === 3 ? 2 : 0; ex = sx; ey = sy; s = B[sy * 320 + sx]; cerca = true; } }
    if (!cerca) { const pr = y - fondo, sx = a_cl(x + Math.round(w * Math.min(2.6, 0.5 + pr * 0.04)), 0, 319), sy = a_cl(Math.round(fondo - 1 - pr * (o.comprime ?? 0.88) + w), 0, fondo - 1); s = B[sy * 320 + sx]; su = 3; ex = sx; ey = sy; }
    let r = s & 255, gg = (s >> 8) & 255, b = (s >> 16) & 255;
    if (su) { for (const k of [-3 * su, 3 * su, -su, su]) { const p = B[ey * 320 + a_cl(ex + k, 0, 319)]; r += p & 255; gg += (p >> 8) & 255; b += (p >> 16) & 255; } r /= 5; gg /= 5; b /= 5; s = ((255 << 24) | (b << 16) | (gg << 8) | r) >>> 0; }   // la roca se refleja lisa, sin sus grietas: el metal solo devuelve las manchas grandes
    const lu = (r * 0.32 + gg * 0.55 + b * 0.13) / 255, sat = (Math.max(r, gg, b) - Math.min(r, gg, b)) / 255;
    const e = br ? br(x, y) : 1;
    // la plata: la claridad de lo reflejado, estirada, más las bandas anchas del metal que se mueven despacio
    const ban = Math.sin(y * 0.4 + 2.2 * Math.sin(x * 0.021 + t * 0.16) * a_vn(3.1, y * 0.06 - t * 0.05, 5) + 0.9 * Math.sin(x * 0.043 - t * 0.21) - t * 0.35);
    const cen = a_cl(1 - Math.abs(x - 160) / 62) * (cerca ? 0 : 0.26); let v = (o.base ?? 0.2) + cen + (o.gana ?? 1.5) * lu / (1 + 0.62 * lu) + (ban > 0.72 ? 0.2 : ban > 0.25 ? 0.07 : ban < -0.7 ? -0.16 : ban < -0.2 ? -0.05 : 0) * (cerca ? 0.5 : 1) + (w > 0.88 ? 0.14 : w < -0.92 ? -0.1 : 0);
    v = v * (0.3 + 0.7 * e) * (e < 0.3 ? 0.36 : 1); const dd = d[i];
    if (dd === 1) v *= 0.42; else if (dd === 2) { const co = Math.sin(x * 0.11 + y * 0.17 - t * 1.6); v = (co > -0.55 ? 1.05 : 0.8) * e + (1 - Math.min(1, e)) * (co > 0.45 ? 0.95 : 0.4); } else if (dd === 3) v += 0.12 * e;
    let c = a_hg(v, x, y);
    if (sat > 0.16 && dd > 2) c = a_mz(c, a_x(s, 1.35), Math.min(0.62, sat * 1.15) * e);
    B[i] = c;
  }
  // la estela de cada luz: trazos horizontales que tiemblan bajo ella
  for (const [fx, col, f, y0 = orilla] of o.focos ?? []) for (let y = y0; y < 180; y++) {
    const pr = (y - y0) / (180 - y0), w = a_onda(fx, y, t), an = (1.2 + pr * 5) * (0.55 + 0.45 * Math.sin(y * 1.9 + t * 3.1)), cx = fx + w * (1 + pr * 3);
    for (let x = Math.round(cx - an); x <= cx + an; x++) { const i = y * 320 + x; if (x < 0 || x > 319 || m[i] !== 9) continue; const e = br ? br(x, y) : 1; if (a_b(x, y) < f * e * (1 - Math.abs(x - cx) / (an + 1) * 0.6)) B[i] = Math.abs(x - cx) < an * 0.45 && w > -0.2 ? a_mz(col, 0xffffffff, 0.55) : a_mz(B[i], col, 0.7); }
  }
}

// a_destellos: brillos en forma de lente que corren despacio por el metal, se encienden y se apagan
function a_destellos(R, g, t, y0, f, br = null) {
  for (let k = 0; k < 26; k++) { const cic = 2.6 + a_h(k, 1, 310) * 2.4, n = Math.floor(t / cic + a_h(k, 2, 310)), u = t / cic + a_h(k, 2, 310) - n, b = Math.sin(u * Math.PI), y = Math.round(y0 + 3 + Math.pow(a_h(k, n, 311), 0.8) * (176 - y0)), cx = 8 + a_h(k, n, 312) * 304 + (u - 0.5) * 9, L = Math.round((3 + (y - y0) * 0.1 + a_h(k, n, 313) * 4) * b); if (b * f < 0.25 || (br && br(cx, y) < 0.6)) continue;
    for (let x = Math.round(cx - L); x <= cx + L; x++) { if (x < 0 || x > 319 || g.cap[y * 320 + x] !== 9) continue; R.pset(x, y, A_HG[8]); if (Math.abs(x - cx) < L * 0.5 && y < 179) { if (g.cap[(y + 1) * 320 + x] === 9) R.pset(x, y + 1, A_HG[2]); if (g.cap[(y - 1) * 320 + x] === 9) R.pset(x, y - 1, A_HG[7]); } } }
}

// a_anilloHg: una gota cae en el metal en (x, y) cada `cada` segundos: baja desde yTecho, salta una corona y se abren dos
// ondas ovaladas que brillan por arriba y oscurecen por abajo
function a_anilloHg(R, g, x, y, yTecho, t, cada, fase, e = 1) {
  const u = ((t + fase) % cada + cada) % cada, B = R.buf, cae = 0.55;
  if (u < cae) { const yy = Math.round(yTecho + (y - yTecho) * (u / cae) ** 2); for (let j = 0; j < 3; j++) R.pset(x, yy - j, A_HG[j === 0 ? 8 : 6]); return; }
  const v = u - cae; if (v > 2.4) return;
  if (v < 0.25) { const s = Math.round(4 * Math.sin(v / 0.25 * Math.PI)); R.rect(x, y - s, x, y, A_HG[8]); R.pset(x - 2, y - Math.max(0, s - 1), A_HG[7]); R.pset(x + 2, y - Math.max(0, s - 1), A_HG[7]); }
  for (const de of [0, 0.35]) { const z = v - de; if (z < 0) continue; const r = 2 + z * 13, f = 1 - z / 2.2; if (f <= 0) continue;
    const pasos = Math.ceil(r * 7); for (let k = 0; k < pasos; k++) { const a = k / pasos * Math.PI * 2, X = Math.round(x + Math.cos(a) * r), Y = Math.round(y + Math.sin(a) * r * 0.3), i = Y * 320 + X; if (X < 0 || X > 319 || Y < 0 || Y > 179 || g.cap[i] !== 9) continue; if (a_b(X, Y) > f * e * 1.3) continue; B[i] = Math.sin(a) < 0 ? a_mz(B[i], A_HG[8], 0.85) : a_mz(B[i], A_HG[1], 0.7); } }
}

// a_cuentas: gotas sueltas de mercurio sobre la roca (redondas, con sombra y destello): [[x, y, r], …]
function a_cuentas(R, lista, t) {
  for (const [x, y, r] of lista) {
    R.rect(x - r, y + 1, x + r + 1, y + 1, hex('#1c1a2c'));
    for (let j = -r; j <= 0; j++) for (let i = -r; i <= r; i++) { const e = Math.hypot(i / (r + 0.3), (j + r * 0.35) / (r * 0.8 + 0.4)); if (e > 1.05) continue; R.pset(x + i, y + j, A_HG[a_cl(Math.round(6 - e * 3 + (j < -r * 0.5 ? 1 : 0) - (i > r * 0.4 ? 2 : 0)), 1, 8)]); }
    R.pset(x - Math.round(r * 0.4), y - r + (r > 1 ? 1 : 0), Math.sin(t * 2.3 + x) > -0.4 ? A_HG[8] : A_HG[6]);
  }
}

// a_sueno(R, t, u): el borde de sueño (lo que nadie ha visto): viñeta azul plata en volutas y motas que flotan; u 0–1
export function a_sueno(R, t, u = 1) {
  if (u <= 0) return; const B = R.buf, P = [hex('#8ab0d8'), hex('#b8d4ee'), hex('#e6f2fc')];
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const bx = Math.min(x, 319 - x), by = Math.min(y, 179 - y); if (bx > 40 && by > 26) continue;
    const e = Math.max(1 - bx / 30, 1 - by / 18) + (a_vn(x * 0.06 + t * 0.12, y * 0.08 - t * 0.09, 21) - 0.5) * 0.55 - (bx < 30 && by < 18 ? 0 : 0.04);
    if (e <= 0) continue; const q = a_cl(e * 0.95, 0, 0.9) * u; if (q < a_b(x, y) * 0.5) continue; const i = y * 320 + x; B[i] = a_mz(B[i], P[e > 1.15 ? 2 : e > 0.6 ? 1 : 0], Math.min(0.6, q * 0.62));
  }
  for (let k = 0; k < 26; k++) { const vy = 3 + (k % 4) * 1.6, x = Math.round((a_h(k, 1, 9) * 340 + Math.sin(t * 0.6 + k) * 9 + t * (k % 2 ? 2 : -2) + 680) % 340 - 10), y = Math.round(((a_h(k, 2, 9) * 190 - t * vy) % 190 + 190) % 190 - 5), g = Math.sin(t * 2.2 + k * 1.7); if (a_h(k, 3, 9) > u) continue; R.pset(x, y, g > 0 ? P[2] : P[1]); if (g > 0.55) { R.pset(x - 1, y, P[0]); R.pset(x + 1, y, P[0]); R.pset(x, y - 1, P[0]); R.pset(x, y + 1, P[0]); } }
}

// rampas de la gruta: la roca cercana, la de en medio, la del fondo (azulada por la distancia) y el cinabrio
const A_ROCA = a_r('#3a3450', '#6a6086', '#857a9e', '#9c90b2', '#bdb2cc'), A_MEDIA = a_r('#30304e', '#4c4c74', '#5c5d88', '#6d6f9a', '#8486b0'), A_LEJOS = a_r('#3c4672', '#4e5a8a', '#5c699a', '#6c7aac', '#8292c0');

const A_CINA = a_r('#5a1420', '#8a1e22', '#c83020', '#f0603a'), A_K = hex('#1a1424');

// a_vetas: vetas de cinabrio (quebradas rojas con canto claro) sobre la pared de la lámina
function a_vetas(R, g, lista) {
  for (const [x0, y0, x1, y1, k] of lista) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0)); for (let j = 0; j <= n; j++) { const u = j / n, x = Math.round(x0 + (x1 - x0) * u + (a_vn(j * 0.16, k, 3) - 0.5) * 12), y = Math.round(y0 + (y1 - y0) * u + (a_vn(j * 0.16, k, 4) - 0.5) * 9), w = 1 + Math.round(a_vn(j * 0.2, k, 5) * 1.6 * Math.sin(u * Math.PI)); for (let a = -w; a <= w; a++) { const X = x + a, Y = y + (Math.abs(a) > 1 ? 1 : 0), i = Y * 320 + X; if (X < 0 || X > 319 || Y < 0 || Y > 179 || g.cap[i] !== 1) continue; g.a[i] = A_CINA[a === -w ? 0 : a === w ? 1 : a_h(X, Y, 6) > 0.72 ? 3 : 2]; g.nx[i] *= 0.5; g.ny[i] = -0.25; } if (j % 9 === 4 && k % 2) { R.pset(x + w + 1, y + 1, A_CINA[1]); R.pset(x + w + 2, y + 2, A_CINA[0]); } } }
}

// a_serpiente: la cabeza de la Serpiente Emplumada en piedra (con restos de rojo y verde), mirando a dir; (x, y): el centro
// del collar de plumas; s: escala
function a_serpiente(R, x, y, s, dir) {
  const X = (v) => x + v * s * dir, Y = (v) => y + v * s, P = (pts, c) => R.poligono(pts.map(([a, b]) => [X(a), Y(b)]), c), D = (a, b, r, c) => R.disco(X(a), Y(b), r * s, c);
  const p = hex('#a89c90'), pl = hex('#cfc4b4'), ps = hex('#7a6e68'), v = hex('#6f9a72'), vl = hex('#94bc8c'), ro = hex('#b04a36'), roS = hex('#7a2e28');
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2 + 0.26; D(Math.cos(a) * 10.5, Math.sin(a) * 10.5, 4.1, A_K); }
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2 + 0.26, c = k % 2; D(Math.cos(a) * 10.5, Math.sin(a) * 10.5, 3.3, c ? v : p); D(Math.cos(a) * 11 - 0.6, Math.sin(a) * 11 - 0.7, 1.9, c ? vl : pl); D(Math.cos(a) * 9, Math.sin(a) * 9, 0.9, c ? hex('#4a7052') : ps); }
  D(0, 0, 9.2, A_K); D(0, 0, 8.4, roS); D(-0.6, -0.8, 7.2, ro);
  P([[-3, -8], [6, -10], [15, -7], [21, -3], [21.5, 2], [18, 3], [2, 3.6], [-3, 3]], A_K); P([[-2, -7], [6, -9], [14.6, -6], [20, -2.4], [20.4, 1], [17, 2], [2, 2.6], [-2, 2]], p);
  P([[-2, -7], [6, -9], [14.6, -6], [20, -2.4], [14, -4.6], [6, -7], [-2, -5]], pl); P([[-2, 0.4], [17, 0], [20.4, 0], [17, 2], [2, 2.6], [-2, 2]], ps);
  P([[0, 3], [17, 2], [16, 5], [0, 7]], roS); P([[-2, 5], [6, 7], [17, 4.4], [18.4, 7], [14, 9.6], [2, 10.6], [-3, 8]], A_K); P([[-1, 6], [6, 8], [16.6, 5.4], [17.2, 6.6], [13.4, 8.8], [2, 9.6], [-2, 8]], p); P([[-1, 6], [6, 8], [16.6, 5.4], [6, 8.8], [-1, 7]], pl);
  for (const q of [5, 9.5, 14]) { P([[q, 2], [q + 3, 2], [q + 1.4, 5.8]], hex('#f4ecd8')); }
  D(6.4, -4.2, 3, A_K); D(6.4, -4.2, 2.3, hex('#f4ecd8')); D(7, -4, 1.4, hex('#241a30')); D(6.5, -4.7, 0.6, hex('#ffffff')); D(17.6, -2.2, 0.9, A_K);
  for (let k = 0; k < 4; k++) D(-1 + k * 3.4, -8.6 - (k === 1 || k === 2 ? 1 : 0), 1.1, k % 2 ? v : ro);
}

// a_talud: un cuerpo de talud y tablero de Teotihuacán (x0…x1, y0…y1): el tablero enmarcado con discos de jade y el talud
function a_talud(R, x0, x1, y0, y1) {
  const p = hex('#a4988c'), pl = hex('#c8bcac'), ps = hex('#766a66'), ro = hex('#a84434'), roL = hex('#c86048'), roS = hex('#7c3028'), H = y1 - y0, yt = Math.round(y0 + H * 0.62);
  R.rect(x0, y0 - 1, x1 + 1, yt, A_K); R.rect(x0, y0, x1, yt - 1, p); R.rect(x0, y0, x1, y0, pl); R.rect(x0, y0 + 3, x1 - 3, yt - 3, roS); R.rect(x0, y0 + 4, x1 - 4, yt - 4, ro);
  for (let x = x0; x <= x1; x++) for (let y = y0 + 1; y < yt; y++) { const f = y < y0 + 3 || y > yt - 3 || x > x1 - 3, r = a_h(x, y, 31); if (f) { if ((x + (y < y0 + 3 ? 0 : 4)) % 9 === 0) R.pset(x, y, ps); else if (r > 0.9) R.pset(x, y, pl); } else if (r > 0.88) R.pset(x, y, roL); else if (r < 0.1) R.pset(x, y, p); }
  R.rect(x0, yt - 1, x1, yt - 1, ps);
  const cy = Math.round((y0 + yt) / 2); for (let x = x1 - 9; x > x0; x -= 11) { R.disco(x + 0.5, cy + 0.5, 3.2, A_K); R.disco(x + 0.5, cy + 0.5, 2.5, hex('#6f9a72')); R.pset(x, cy, roS); R.pset(x - 1, cy - 1, hex('#a4cc9c')); }
  for (let y = yt; y <= y1; y++) { const e = Math.round((y - yt) * 0.55); for (let x = x0; x <= x1 - 5 + e; x++) { const f = (y - yt) % 5 === 4, r = a_h(x, y, 33); R.pset(x, y, x === x1 - 5 + e ? A_K : f || (x + Math.floor((y - yt) / 5) * 5) % 11 === 0 ? ps : r > 0.9 ? pl : r < 0.08 ? ps : (y - yt) % 5 === 0 ? pl : p); } }
}

// a_columnaQin: un pilar de laca roja con anillos de bronce; a_alero: el perfil de tejado chino con la punta levantada
function a_columnaQin(R, x, y0, y1, w) {
  for (let i = 0; i < w; i++) { const e = i / (w - 1); R.rect(x + i, y0, x + i, y1, i === 0 || i === w - 1 ? A_K : e < 0.25 ? hex('#c84038') : e < 0.42 ? hex('#ee7a5c') : e < 0.7 ? hex('#b82e2c') : hex('#7e1c26')); }
  for (let y = y0 + 3; y < y1; y++) if (a_h(x, y, 41) > 0.86) R.pset(x + 1 + Math.floor(a_h(y, 2, 41) * (w - 2)), y, hex('#8e2428'));
  for (const y of [y0 + 5, y1 - 8]) { R.rect(x, y - 1, x + w - 1, y + 3, A_K); R.rect(x + 1, y, x + w - 2, y + 2, hex('#5a8a72')); R.rect(x + 1, y, x + w - 2, y, hex('#94c4a4')); R.pset(x + 2, y + 1, hex('#e8c860')); }
  R.rect(x - 2, y1 - 3, x + w + 1, y1, A_K); R.rect(x - 1, y1 - 2, x + w, y1, hex('#9a90a0')); R.rect(x - 1, y1 - 2, x + w, y1 - 2, hex('#c4bac8'));
}

function a_alero(R, x0, x1, y, h, s = 1) {
  const T = a_r('#2a3448', '#3e4c64', '#566884', '#7488a4');
  for (let x = x0; x <= x1; x++) { const u = (x - x0) / 26 / s, sube = u < 1 ? Math.round((1 - u) ** 2 * 7 * s) : 0, arr = Math.round(y - sube + Math.max(0, (1 - (x - x0) / (h * 1.5)) * h * 0.72)), ab = y + h - sube;
    for (let j = arr; j <= ab; j++) { const col = (x - x0) % Math.round(4 * s), q = col === 0 ? 0 : col === Math.round(s) ? 3 : 2; R.pset(x, j, j === arr || j === ab ? A_K : (j - arr) % Math.round(4 * s) === Math.round(3 * s) ? T[1] : T[q]); }
    R.pset(x, ab + 1, hex('#8a3028')); R.pset(x, ab + 2, (x >> 1) % 3 === 0 ? hex('#e8c060') : hex('#5a1c22')); R.pset(x, ab + 3, A_K); }
  R.rect(x0 - 1, y - 8 * s, x0 + 1, y - 5 * s, A_K); R.pset(x0, y - 7 * s, hex('#e8c060'));
}

// a_ding: el vaso de bronce de tres patas, con asas y su franja de grecas; (x, y): el centro de su base
function a_ding(R, x, y, s = 1) {
  const b = hex('#5a8a72'), bl = hex('#8cc0a0'), bs = hex('#35584e'), bo = hex('#c89a48'), r = (a, c, d, e, k) => R.rect(Math.round(x + a * s), Math.round(y + c * s), Math.round(x + (d + 1) * s - 1), Math.round(y + (e + 1) * s - 1), k);
  for (const p of [-6, -1, 5]) { r(p - 1, -5, p + 2, 0, A_K); r(p, -5, p + 1, -1, p === -1 ? bs : b); r(p, -5, p, -2, bl); }
  for (const p of [-8, 7]) { r(p - 1, -18, p + 2, -13, A_K); r(p, -17, p + 1, -13, b); r(p, -17, p + 1, -17, bl); }
  r(-9, -14, 9, -5, A_K); r(-8, -13, 8, -6, b); r(-8, -13, 8, -12, bl); r(-8, -7, 8, -6, bs); r(5, -12, 8, -6, bs); r(-7, -4 - 1, 7, -5, A_K);
  for (let k = -7; k <= 6; k += 3) { r(k, -10, k + 1, -10, bo); r(k + 1, -9, k + 1, -9, bo); r(k, -8, k + 1, -8, bs); } r(-6, -12, -4, -12, hex('#d4f0dc'));
}

// a_farolColgado: el farol de seda que cuelga del alero, encendido, y se mece; (x, y): de dónde cuelga
function a_farolColgado(R, x, y, t, s = 1) {
  const dx = Math.sin(t * 1.3 + x) * 0.9 * s, X = Math.round(x + dx), la = Math.sin(t * 6.1) + Math.sin(t * 9.7) > 0.7, r = (a, c, d, e, k) => R.rect(Math.round(X + a * s), Math.round(y + c * s), Math.round(X + (d + 1) * s - 1), Math.round(y + (e + 1) * s - 1), k);
  R.linea(x, y, X, y + 3 * s, A_K); r(-3, 3, 3, 3, A_K); r(-5, 4, 5, 11, A_K); r(-4, 4, 4, 11, hex('#ffb848')); r(-3, 5, 3, 10, hex('#ffdc80')); r(-1, 6, 1, 9, la ? hex('#fffbe0') : hex('#ffeeb0')); r(-3, 4, -3, 11, hex('#e08030')); r(3, 4, 3, 11, hex('#d87028')); r(-3, 12, 3, 12, A_K); r(0, 13, 0, 15, hex('#d03a30'));
}

// las líneas del río en la cámara general: el centro y la media anchura del cauce a la altura y (88 el fondo, 142 el labio)
const a_cauce = (y) => { const u = (y - 88) / 54; return [160 + Math.sin(u * 5.2 + 0.6) * 13 * (1 - u) ** 0.7, 45 - 24 * Math.sin(Math.min(1, u * 1.15) * Math.PI) ** 1.2 + 6 * u + (a_vn(y * 0.34, 3, 17) - 0.5) * 5]; };

function a_laminaRio(R, g) {
  const C0 = (x) => { const u = Math.abs(x - 160) / 152; return 13 + 92 * u ** 4 + (a_vn(x * 0.09, 1, 2) - 0.5) * 11; }, C1 = (x) => { const u = Math.abs(x - 158) / 96; return 31 + 58 * u ** 3.4 + (a_vn(x * 0.12, 2, 2) - 0.5) * 12; }, C2 = (x) => { const u = Math.abs(x - 161) / 50; return 45 + 40 * u ** 2.6 + (a_vn(x * 0.17, 3, 2) - 0.5) * 9; };
  const F = a_r('#33406e', '#42548a', '#566ca4', '#7288bc', '#94aad2', '#bccde6');
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const i = y * 320 + x, calma = (x > 268 && y < 50) || (y < 21 && x < 176);
    if (y < C0(x)) a_roca(g, x, y, { ex: 26, ey: 15, k: 11, ra: A_ROCA, calma });
    else if (y < 97 && y < C1(x)) a_roca(g, x, y, { ex: 17, ey: 13, k: 12, ra: A_MEDIA, lej: 0.75, rel: 0.85 });
    else if (y < 92 && y < C2(x)) a_roca(g, x, y, { ex: 11, ey: 10, k: 13, ra: A_LEJOS, lej: 0.35, rel: 0.6 });
    else if (y < 90) { const d = Math.hypot((x - 160) / 46, (y - 80) / 36); g.a[i] = a_tono(F, 1.02 - d + (a_vn(x * 0.14, y * 0.05, 6) - 0.5) * 0.3, x, y); g.cap[i] = 0; g.lej[i] = 0.1; }
    else { const [cx, hw] = a_cauce(y); if (y > 142 || Math.abs(x - cx) < hw) { g.cap[i] = 9; g.a[i] = A_HG[5]; } else { const e = a_cl((y - 90) / 50); a_roca(g, x, y, { ex: 7 + e * 17, ey: 2.6 + e * 6.5, k: 14, ra: e < 0.22 ? A_MEDIA : A_ROCA, lej: 0.5 + a_cl(e * 1.6) * 0.5, cap: 3, rel: 0.55, dny: -0.55 }); } }
  }
  // las columnas y estalactitas: primero las lejanas
  for (const [x, l, w] of [[132, 20, 2.2], [141, 13, 1.7], [149, 24, 2.4], [158, 11, 1.4], [170, 18, 2], [178, 12, 1.6], [187, 23, 2.4]]) a_caliza(g, x, Math.round(C2(x)) - 3, l, w, { ra: A_LEJOS, lej: 0.35, cap: 0, k: x });
  for (const [x, l, w] of [[136, 13, 3], [143, 8, 2], [184, 15, 3], [177, 7, 2]]) a_caliza(g, x, 90, l, w, { ra: A_LEJOS, lej: 0.35, cap: 0, k: x, sube: true });
  // las dos columnas enteras de en medio, que sostienen la bóveda
  for (const [x, w] of [[92, 8.5], [226, 7.5]]) { for (let y = 34; y < 98; y++) { const u = (y - 34) / 64, hw = w * (0.62 + 1.5 * (u - 0.5) ** 2 + (u > 0.93 ? (u - 0.93) * 5 : 0)) + Math.sin(y * 0.5 + x) * 0.6, cx = x + Math.sin(y * 0.06) * 1.6; for (let X = Math.floor(cx - hw); X <= cx + hw; X++) { const e = (X + 0.5 - cx) / hw, i = y * 320 + X, su = (Math.round(X - cx) + 40) % 4 === 0, an = (y + Math.round(e * e * 3)) % 9 === 0; g.a[i] = A_MEDIA[Math.abs(e) > 0.93 ? 0 : an ? 1 : su ? 1 : e < -0.3 && e > -0.7 ? 4 : e > 0.5 ? 2 : 3]; g.nx[i] = e; g.ny[i] = an ? -0.4 : 0.05; g.lej[i] = 0.75; g.cap[i] = 1; } } }
  for (const [x, l, w] of [[106, 24, 4], [116, 15, 3], [123, 29, 3.8], [199, 27, 4], [208, 17, 3], [215, 12, 2.4], [72, 20, 4]]) a_caliza(g, x, Math.round(C1(x)) - 4, l, w, { ra: A_MEDIA, lej: 0.75, k: x });
  for (const [x, l, w] of [[113, 12, 4], [106, 7, 3], [206, 14, 4], [214, 8, 3]]) a_caliza(g, x, 99, l, w, { ra: A_MEDIA, lej: 0.7, cap: 2, k: x, sube: true });
  // las cercanas, grandes, colgando de la bóveda (ninguna en la zona del año ni en la de Atom)
  for (const [x, l, w] of [[181, 28, 6], [192, 18, 4.5], [203, 38, 7], [214, 22, 5], [226, 31, 6], [238, 17, 4.5], [248, 24, 5], [259, 13, 3.6], [62, 27, 6], [73, 17, 4], [84, 34, 6.5], [97, 20, 5], [109, 26, 5], [50, 16, 4], [137, 15, 4], [148, 22, 4.6], [159, 12, 3.4], [128, 11, 3]]) a_caliza(g, x, Math.max(x < 176 ? 13 : 0, Math.round(C0(x)) - 5), l, w, { ra: A_ROCA, k: x });
  a_vetas(R, g, [[30, 30, 86, 58, 1], [232, 44, 270, 86, 3], [196, 8, 262, 30, 4], [40, 58, 74, 92, 5], [118, 30, 104, 52, 7]]);
  // el labio de las orillas: canto claro, cara oscura con vetas y piedras que asoman
  for (let y = 92; y <= 142; y++) { const [cx, hw] = a_cauce(y); for (const s of [-1, 1]) for (let q = 0; q < 3; q++) { const X = Math.round(cx + s * (hw + q)), i = y * 320 + X; g.a[i] = A_ROCA[q === 2 ? 4 : q === 1 ? 2 : 0]; g.nx[i] = -s * 0.9; g.ny[i] = 0; g.cap[i] = 2; } }
  for (let x = 0; x < 320; x++) { const [cx, hw] = a_cauce(138); if (Math.abs(x - cx) < hw + 1) continue; const on = Math.round((a_vn(x * 0.16, 4, 9) - 0.5) * 2); for (let y = 138 + on; y <= 142; y++) { const i = y * 320 + x, j = y - 138 - on; g.a[i] = A_ROCA[j === 0 ? 4 : j === 1 ? 3 : a_h(x >> 1, y >> 1, 8) > 0.7 ? 2 : j >= 3 + (on < 0 ? 1 : 0) ? 0 : 1]; g.nx[i] = 0; g.ny[i] = j < 1 ? -0.7 : 0.35; g.cap[i] = 2; } }
  // LA ORILLA IZQUIERDA: losas con greca, el talud y tablero en dos cuerpos, la serpiente y el brasero de arriba
  a_pega(R, g, 0, 56, 128, 141, () => {
    const lo = hex('#b0a494'), ll = hex('#d2c6b2'), ls = hex('#7c7068');
    for (let y = 128; y < 138; y++) { const f = y < 132 ? 0 : 1; for (let x = 0; x < 104 - (138 - y) * -0.4; x++) { const w = 17 + f * 4, X = x + (f ? 9 : 0) + (y - 128) * 0.5, m = Math.floor(X) % w; R.pset(x, y, m === 0 || y === 131 ? ls : y === 128 || y === 132 ? ll : a_h(x, y, 51) > 0.9 ? ls : a_h(x, y, 52) > 0.9 ? ll : lo); } }
    a_talud(R, 0, 36, 74, 100); a_talud(R, 0, 54, 100, 131); a_serpiente(R, 47, 109, 0.92, 1);
    // el brasero de piedra encima y las vasijas de ofrenda en las losas
    R.rect(12, 71, 28, 74, A_K); R.rect(13, 72, 27, 73, hex('#a4988c')); R.rect(10, 65, 30, 71, A_K); R.rect(11, 66, 29, 70, hex('#b8ac9c')); R.rect(11, 66, 29, 66, hex('#dcd0bc')); for (let x = 13; x < 29; x += 4) { R.rect(x, 68, x + 1, 69, hex('#a84434')); }
    R.disco(94.5, 131.5, 4.4, A_K); R.disco(94.5, 131.5, 3.6, hex('#b86a40')); R.rect(92, 126, 97, 128, A_K); R.rect(93, 126, 96, 127, hex('#d88a58')); R.rect(91, 131, 97, 131, hex('#f0dcb0')); R.pset(92, 130, hex('#e8a878')); R.pset(94, 131, hex('#a84434')); R.pset(97, 131, hex('#a84434'));
    R.disco(103, 133.5, 3, A_K); R.disco(103, 133.5, 2.2, hex('#6f9a72')); R.pset(102, 132, hex('#b4dcaa'));
  }, { ny: -0.15 });
  // LA ORILLA DERECHA: el estrado de ladrillo, los dos pilares de laca, la puerta de bronce, el alero y el vaso ding
  a_pega(R, g, 200, 46, 319, 141, () => {
    const br = a_r('#4c4c5c', '#6e6e80', '#84849a', '#a0a0b4');
    for (let y = 124; y < 138; y++) for (let x = 262 + (y < 131 ? 6 : 0); x < 320; x++) { const f = Math.floor((y - 124) / 3.5), m = (x + (f % 2) * 6) % 12; R.pset(x, y, y === 124 || y === 131 ? hex('#c4c4d4') : y === 130 || y === 137 || m === 0 ? br[0] : a_h(x, y, 61) > 0.88 ? br[3] : a_h(x >> 2, f, 62) > 0.6 ? br[1] : br[2]); } R.rect(262, 131, 262, 137, A_K); R.rect(268, 124, 268, 130, A_K);
    R.rect(284, 66, 306, 124, A_K); for (let y = 68; y < 124; y++) for (let x = 285; x < 306; x++) R.pset(x, y, x === 295 ? A_K : (x + y * 3) % 11 === 0 ? hex('#4a2632') : hex('#5e2a34'));
    for (let y = 74; y < 122; y += 9) for (const x of [288, 292, 298, 302]) { R.pset(x, y, hex('#e8c060')); R.pset(x + 1, y, hex('#a87830')); R.pset(x, y + 1, hex('#a87830')); } for (const x of [291, 299]) { R.disco(x + 0.5, 100.5, 2.6, A_K); R.disco(x + 0.5, 100.5, 1.8, hex('#8cc0a0')); R.pset(x, 100, A_K); }
    R.rect(270, 60, 319, 67, A_K); R.rect(270, 61, 319, 65, hex('#7e2028')); for (let x = 271; x < 320; x += 8) { R.rect(x, 62, x + 4, 64, hex('#4a7a6a')); R.pset(x + 2, 63, hex('#e8c060')); }
    a_columnaQin(R, 276, 66, 125, 8); a_columnaQin(R, 307, 66, 125, 8); a_alero(R, 257, 319, 51, 8); a_ding(R, 292, 131, 0.95);
    R.rect(226, 133, 240, 137, A_K); for (let k = 0; k < 7; k++) { R.rect(227 + k * 2, 133, 227 + k * 2, 137, k % 2 ? hex('#d8c088') : hex('#b89a5c')); } R.rect(227, 135, 239, 135, hex('#8a2a28'));   // el rollo de bambú
  }, { ny: -0.15 });
  // piedras sueltas al borde
  for (const [x, l, w] of [[118, 7, 4], [6, 6, 5], [214, 6, 4], [221, 4, 3]]) a_caliza(g, x, x < 10 ? 138 : 137, l, w, { ra: A_ROCA, cap: 2, k: x, sube: true });
}

// a_nieblaRio: hilos de niebla lejana que cruzan despacio por detrás de las columnas, solo sobre lo lejano (cap 0)
function a_niebla(R, g, t, x0, x1, y0, y1, c, f) { const B = R.buf; for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const i = y * 320 + x; if (g.cap[i] !== 0) continue; const v = a_vn(x * 0.05 - t * 0.22, y * 0.16 + t * 0.03, 33) * Math.sin((y - y0) / (y1 - y0) * Math.PI) * Math.min(1, (x - x0) / 26, (x1 - x) / 26) * f; const q = Math.floor(v * 4 + a_b(x, y) * 0.8) / 4; if (q > 0) B[i] = a_mz(B[i], c, Math.min(0.6, q)); } }

// a_chispas: las vetas de cinabrio y el cuarzo que destellan aquí y allá al moverse la luz
function a_chispas(R, g, t, lista) { for (let k = 0; k < lista.length; k++) { const [x, y] = lista[k], s = Math.sin(t * 1.7 + k * 2.4); if (s < 0.72) continue; R.pset(x, y, hex('#fff0e0')); if (s > 0.93) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) R.pset(x + a, y + b, hex('#ffb890')); } }

// a_murcielago: un murciélago pequeño y lejano que cruza el fondo aleteando
function a_murcielago(R, x, y, t, c) { const a = Math.sin(t * 16) > 0 ? -1 : 1; x = Math.round(x); y = Math.round(y); R.pset(x, y, c); R.pset(x, y + 1, c); for (const s of [-1, 1]) { R.pset(x + s, y, c); R.pset(x + 2 * s, y + a, c); R.pset(x + 3 * s, y + a, c); } }

// las luces de la gruta que comparten las dos cámaras: la antorcha y el farol de los personajes, el brasero y el farol
// colgado del decorado, y la plata, que devuelve luz fría desde abajo. ap: 1 − lo oscuro
function a_lucesRio(t, o, ap, bra, fco, hg) {
  const tem = 1 + 0.07 * Math.sin(t * 9.3) + 0.05 * Math.sin(t * 14.1), te2 = 1 + 0.04 * Math.sin(t * 6.1), N = [1.5, 0.78, 0.3], D = [1.35, 0.95, 0.42];
  return [o.antorcha && { x: o.antorcha[0], y: o.antorcha[1], z: 24, r: 62, f: 1.2 * tem * ap, c: N }, o.farol && { x: o.farol[0], y: o.farol[1], z: 24, r: 58, f: 1.12 * te2 * ap, c: D },
    { x: bra[0], y: bra[1], z: 20, r: 50, f: 1.05 * tem * ap, c: N }, { x: fco[0], y: fco[1], z: 20, r: 46, f: 0.95 * te2 * ap, c: D }, { x: hg[0], y: hg[1], z: 30, r: hg[2], f: hg[3], c: [0.45, 0.6, 0.95], todo: true }];
}

function a_rio(R, t, o, cerca) {
  const g = a_lamina(R, cerca ? 'rioC' : 'rio', (q) => (cerca ? a_laminaRioC(R, q) : a_laminaRio(R, q))); if (!g.E) g.E = cerca ? a_espejo(g, 112, 86) : a_espejo(g, 142, 88);
  const os = a_cl(o.oscuro ?? 0), lz = o.oscuro === undefined && o.luz === undefined ? 1 : a_cl(o.luz ?? 1 - os), ap = 1 - os, y00 = g.E.fondo;
  // el río se enciende de golpe del fondo hacia nosotros: el frente es una línea blanca que corre
  const frente = lz * 1.3 - 0.1, enc = lz >= 1 && os === 0 ? null : (x, y) => { const u = Math.pow((y - y00) / (180 - y00), 0.62) + (x - 160) * 0.0006, e = a_cl((frente - u) / 0.1); return Math.max(ap, e) + (e > 0.02 && e < 0.9 ? 0.55 : 0); };
  const med = Math.max(ap, a_cl(lz * 1.15)), base = 0.24 + 0.76 * med, amb = [0.40 * base, 0.42 * base, 0.62 * base];
  const G = cerca ? { bra: [20, 34], far: [262, 62], hg: [160, 128, 90, 0.5 * med] } : { bra: [20, 58], far: [265, 78], hg: [160, 112, 84, 0.55 * med] };
  a_ilumina(R, g, amb, a_lucesRio(t, o, ap, G.bra, G.far, G.hg));
  a_niebla(R, g, t, 104, 216, cerca ? 52 : 58, y00, hex('#c4d6f0'), 0.75 * med);
  if (ap > 0.05) { a_halo(R, G.bra[0], G.bra[1], 30, [110, 52, 14], 0.9 * ap); a_halo(R, G.far[0], G.far[1], 24, [96, 66, 20], 0.8 * ap); if (o.antorcha) a_halo(R, o.antorcha[0], o.antorcha[1], 26, [96, 46, 12], 0.75 * ap); if (o.farol) a_halo(R, o.farol[0], o.farol[1], 24, [90, 62, 18], 0.75 * ap); }
  if (!cerca) {
  if (med > 0.3) { a_murcielago(R, 124 + ((t * 11) % 80), 62 + Math.sin(t * 1.4) * 6, t, hex('#26305a')); a_murcielago(R, 206 - ((t * 8 + 30) % 90), 56 + Math.sin(t * 1.1 + 2) * 5, t + 0.2, hex('#2e3a68')); }
  }
  if (med > 0.3) a_chispas(R, g, t, cerca ? [[70, 40], [94, 24], [222, 34], [240, 20], [64, 66], [250, 82], [110, 14]] : [[44, 38], [62, 50], [78, 56], [242, 56], [258, 74], [214, 16], [240, 24], [58, 76], [66, 86], [112, 40]]);
  if (ap > 0.05) { if (cerca) { a_llama(R, 20, 40, t, 1.9); a_farolColgado(R, 262, 52, t, 1.6); } else { a_llama(R, 17, 65, t, 0.95, { chispas: false }); a_llama(R, 23, 65, t + 3, 0.8, { chispas: false }); a_llama(R, 20, 65, t + 1, 1.35); a_farolColgado(R, 265, 66, t); for (let k = 0; k < 7; k++) { const u = (t * 0.22 + k / 7) % 1; a_halo(R, 292 + Math.sin(u * 6 + k) * 2.5, 112 - u * 40, 2 + u * 2.5, [50, 50, 60], 1.4 * (1 - u) * ap); } } }
  else { /* apagados */ }
  const fo = []; if (ap > 0.05) { fo.push([G.bra[0], hex('#ff9a3a'), 0.5 * ap], [G.far[0], hex('#ffd070'), 0.55 * ap]); if (o.antorcha) fo.push([o.antorcha[0], hex('#ffa040'), 0.7 * ap]); if (o.farol) fo.push([o.farol[0], hex('#ffd880'), 0.7 * ap]); }
  a_mercurio(R, g, g.E, t, { brillo: enc, focos: fo, comprime: cerca ? 0.8 : 0.9 });
  a_destellos(R, g, t, cerca ? 116 : 90, med, enc);
  for (const [x, y, yt, c, f] of cerca ? [[146, 142, 20, 5.3, 0], [236, 160, 8, 7.1, 3], [72, 156, 8, 6.3, 1.6]] : [[148, 122, 38, 4.7, 0], [181, 158, 30, 6.1, 2.2], [128, 168, 28, 5.6, 3.9], [173, 104, 40, 7.3, 5]]) a_anilloHg(R, g, x, y, yt, t, c, f, med);
  if (!cerca) a_cuentas(R, [[112, 137, 1], [106, 139, 2], [116, 130, 1], [213, 138, 2], [219, 137, 1], [206, 131, 1]], t);
  const refl = o.reflejos, ref = (pinta, x0 = 0, x1 = 319, k = {}) => reflejar(R, x0, x1, g.E.orilla, t, pinta, { vale: (x, y) => g.cap[y * 320 + x] === 9, op: 0.95 * Math.max(ap, med), ...k });
  if (typeof refl === 'function') ref((R2) => refl(R2, -1)); else if (Array.isArray(refl)) for (const p of refl) { const d = ELENCO_CHIBI[p.clave]; if (d) ref((R2) => R2.actor(d, p.x, cerca ? 104 : 138, t, { dir: p.dir ?? 1, ...(p.op ?? {}) }), p.x - 24, p.x + 40, p.reflejo ?? {}); }
  // el aire: motas doradas cerca de las luces y frías en el centro
  if (med > 0.2) for (let k = 0; k < 22; k++) { const x = Math.round(((a_h(k, 1, 5) * 330 + t * (2 + k % 3) + Math.sin(t * 0.7 + k) * 7) % 330) - 5), y = Math.round(34 + a_h(k, 2, 5) * 96 + Math.sin(t * 0.5 + k * 2) * 6); if (Math.sin(t * 1.9 + k) < 0 || g.cap[a_cl(y, 0, 179) * 320 + a_cl(x, 0, 319)] === 9) continue; R.pset(x, y, x < 116 ? hex('#ffc880') : x > 204 ? hex('#ffe0a0') : hex('#d8e6fa')); }
  a_sueno(R, t, o.sueno ?? 0);
  return cerca ? { suelo: 104, agua: 112, orillaI: [0, 136], orillaD: [183, 319], libre: [70, 240] } : { suelo: 138, agua: 142, orillaI: [0, 109], orillaD: [211, 319], cauce: [110, 210], fondo: 88, brasero: [20, 65], farolFijo: [265, 74], libre: [60, 262] };
}

// la cámara de cerca, a ras del metal: dos cornisas de roca talladas que casi se tocan y la plata que llena medio cuadro
function a_laminaRioC(R, g) {
  const C0 = (x) => { const u = Math.abs(x - 160) / 156; return 6 + 84 * u ** 3.2 + (a_vn(x * 0.07, 11, 2) - 0.5) * 12; }, C1 = (x) => { const u = Math.abs(x - 164) / 84; return 24 + 60 * u ** 2.8 + (a_vn(x * 0.11, 12, 2) - 0.5) * 12; };
  const F = a_r('#33406e', '#42548a', '#566ca4', '#7288bc', '#94aad2', '#bccde6');
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const i = y * 320 + x, calma = (x > 268 && y < 50) || (y < 21 && x < 176);
    const ca = 46 + (y - 86) * 2.2 + (a_vn(y * 0.4, x < 160 ? 1 : 2, 15) - 0.5) * 6; if (y >= 104 || (y >= 86 && Math.abs(x - 160) < ca)) { g.cap[i] = 9; g.a[i] = A_HG[5]; } else if (y >= 84 + a_vn(x * 0.1, 3, 16) * 2) a_roca(g, x, y, { ex: 16, ey: 4, k: 23, ra: A_MEDIA, cap: 2, lej: 0.8, rel: 0.5, dny: -0.5 }); else if (y < C0(x)) a_roca(g, x, y, { ex: 32, ey: 20, k: 21, ra: A_ROCA, calma });
    else if (y < C1(x)) a_roca(g, x, y, { ex: 20, ey: 16, k: 22, ra: A_MEDIA, lej: 0.75, rel: 0.85 });
    else { const d = Math.hypot((x - 164) / 74, (y - 78) / 52); g.a[i] = a_tono(F, 1.05 - d + (a_vn(x * 0.1, y * 0.05, 6) - 0.5) * 0.3, x, y); g.cap[i] = 0; g.lej[i] = 0.1; }
  }
  for (const [x, l, w] of [[118, 30, 3.4], [130, 18, 2.4], [142, 26, 3], [152, 14, 2], [176, 22, 2.8], [188, 34, 3.6], [200, 20, 2.6]]) a_caliza(g, x, Math.round(C1(x)) - 4, l, w, { ra: A_LEJOS, lej: 0.35, cap: 0, k: x });
  for (const [x, l, w] of [[124, 22, 5], [134, 12, 3.4], [150, 7, 2.6], [184, 18, 4.4], [194, 26, 5.4], [172, 8, 2.8]]) a_caliza(g, x, 87, l, w, { ra: A_LEJOS, lej: 0.35, cap: 0, k: x, sube: true });
  for (const [x, w] of [[74, 11], [246, 10]]) for (let y = 20; y < 100; y++) { const u = (y - 20) / 70, hw = w * (0.62 + 1.5 * (u - 0.5) ** 2) + Math.sin(y * 0.45 + x) * 0.8, cx = x + Math.sin(y * 0.05) * 2; for (let X = Math.floor(cx - hw); X <= cx + hw; X++) { const e = (X + 0.5 - cx) / hw, i = y * 320 + X, su = (Math.round(X - cx) + 40) % 5 === 0, an = (y + Math.round(e * e * 3)) % 11 === 0; g.a[i] = A_MEDIA[Math.abs(e) > 0.95 ? 0 : an || su ? 1 : e < -0.3 && e > -0.7 ? 4 : e > 0.5 ? 2 : 3]; g.nx[i] = e; g.ny[i] = an ? -0.4 : 0.05; g.lej[i] = 0.8; g.cap[i] = 1; } }
  for (const [x, l, w] of [[190, 30, 7], [206, 20, 5], [221, 40, 8], [236, 24, 5.5], [252, 30, 6], [58, 28, 7], [92, 34, 7], [106, 18, 5], [122, 24, 5.5], [148, 14, 4], [178, 14, 4]]) a_caliza(g, x, Math.max(x < 176 ? 13 : 0, Math.round(C0(x)) - 5), l, w, { ra: A_ROCA, k: x });
  a_vetas(R, g, [[46, 22, 108, 50, 1], [210, 12, 262, 38, 4], [40, 56, 66, 88, 5], [234, 56, 262, 90, 3]]);
  // las cornisas: la cara de arriba, estrecha; la de delante, tallada: grecas escalonadas a la izquierda y meandros a la derecha
  for (const s of [-1, 1]) for (let y = 98; y < 112; y++) { const pun = 138 - (y < 104 ? (104 - y) * 1.2 : (y - 104) * 0.9) + (a_vn(y * 0.5, s, 14) - 0.5) * 3; for (let q = 0; q < pun; q++) { const x = s < 0 ? q : 319 - q, i = y * 320 + x; if (y < 104) a_roca(g, x, y, { ex: 24, ey: 4, k: 24, ra: A_ROCA, cap: 3, rel: 0.4, dny: -0.6 }); else a_roca(g, x, y, { ex: 15, ey: 9, k: 25, ra: A_ROCA, cap: 3, rel: 0.9 }); if (y === 104) { g.a[i] = A_ROCA[4]; g.ny[i] = -0.7; } if (y === 111 || q > pun - 1.6) g.a[i] = A_ROCA[0]; } }
  a_pega(R, g, 0, 30, 150, 111, () => {
    for (let x = 0; x < 112; x++) { R.pset(x, 105, hex('#d2c6b2')); for (let y = 106; y < 111; y++) { const m = x % 14, j = y - 106, on = (m < 9 && j === 4) || (m >= 2 && m < 7 && j === 3) || (m >= 4 && m < 6 && j === 2) || (m >= 9 && m < 13 && j === 1) || (m === 12 && j < 4) || (m === 9 && j === 2); R.pset(x, y, on ? hex('#c05840') : a_h(x, y, 71) > 0.9 ? hex('#8a7c74') : hex('#aa9e90')); } }
    a_talud(R, 0, 38, 50, 98); a_serpiente(R, 40, 80, 1.7, 1);
    R.rect(5, 47, 36, 50, A_K); R.rect(6, 48, 35, 49, hex('#a4988c')); R.rect(3, 40, 38, 47, A_K); R.rect(4, 41, 37, 46, hex('#b8ac9c')); R.rect(4, 41, 37, 41, hex('#dcd0bc')); for (let x = 7; x < 36; x += 6) R.rect(x, 43, x + 2, 45, hex('#a84434'));
  }, { ny: -0.1 });
  a_pega(R, g, 180, 40, 319, 111, () => {
    for (let x = 208; x < 320; x++) { R.pset(x, 105, hex('#a4d0b4')); for (let y = 106; y < 111; y++) { const m = (x - 208) % 12, j = y - 106, on = j === 0 && m < 9 || m === 0 || (j === 4 && m < 9) || (m === 8 && j > 1) || (j === 2 && m > 2 && m < 9) || (m === 3 && j === 3); R.pset(x, y, on ? hex('#d8a850') : a_h(x, y, 72) > 0.88 ? hex('#6a9a82') : hex('#40685c')); } }
    a_ding(R, 301, 100, 1.7); a_columnaQin(R, 272, 56, 102, 13); a_alero(R, 246, 319, 47, 11, 1.5);
  }, { ny: -0.1 });
}

const A_MAD = a_r('#3a241c', '#6a4430', '#8a5c3e', '#a87650', '#c89468'), A_BARRO = a_r('#54342a', '#94604a', '#b47a5a', '#cc9470', '#e6b490'), A_CUENCO = a_r('#4a3a40', '#7c6a70', '#a09094', '#c4b6b4', '#e4d8d0');

// a_tabla: un tablón con vetas, nudos y cantos (horizontal o, con v, vertical)
function a_tabla(R, x0, y0, x1, y1, k = 1, v = false, ra = A_MAD) {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const a = v ? y : x, b = v ? x - x0 : y - y0, w = v ? x1 - x0 : y1 - y0, ve = a_vn(a * 0.07, b * 0.9, k); let q = ve > 0.64 ? 1 : ve < 0.3 ? 3 : 2; if (b === 0) q = 4; else if (b === w) q = 0; else if (b === w - 1 && w > 3) q = 1; if (a_h(a, b, k + 1) > 0.97) q--; R.pset(x, y, ra[q]); }
}

// a_cuenco: un cuenco de barro o piedra visto un poco desde arriba, con o.lleno (rampa de lo que lleva dentro)
function a_cuenco(R, x, y, w, hh, ra, lleno) {
  for (let j = 0; j <= hh; j++) { const hw = Math.round(w * Math.sqrt(1 - (j / (hh + 1)) ** 2 * 0.82)); for (let i = -hw; i <= hw; i++) { const e = i / hw; R.pset(x + i, y + j, Math.abs(i) === hw || j === hh ? A_K : ra[e < -0.45 ? 3 : e < 0.3 ? 2 : 1]); } if (j === 1) R.rect(x - hw + 2, y + 1, x - 1, y + 1, ra[4]); }
  R.rect(x - w, y - 1, x + w, y - 1, A_K); R.rect(x - w + 1, y, x + w - 1, y, ra[0]);
  if (lleno) for (let i = -w + 1; i < w; i++) { const al = Math.round((1 - (i / w) ** 2) * w * 0.55 * (0.7 + a_h(i, x, 81) * 0.5)); for (let j = 0; j <= al; j++) R.pset(x + i, y - j, j === al ? lleno[3] : a_h(i, j + x, 82) > 0.7 ? lleno[1] : lleno[2]); R.pset(x + i, y - al - 1, A_K); }
}

// a_tinaja: una vasija alta con cuello
function a_tinaja(R, x, y, w, hh, ra, tapa) {
  for (let j = 0; j < hh; j++) { const u = j / (hh - 1), hw = Math.max(1, Math.round(u < 0.2 ? w * 0.55 : w * Math.sin(0.62 + (u - 0.2) * 2.35))); for (let i = -hw; i <= hw; i++) { const e = i / hw; R.pset(x + i, y - hh + 1 + j, Math.abs(i) === hw || j === 0 || j === hh - 1 ? A_K : ra[e < -0.6 ? 2 : e < -0.25 ? 4 : e < 0.35 ? 2 : 1]); } if (Math.abs(u - 0.42) < 0.5 / hh * 1.2) R.rect(x - hw + 1, y - hh + 1 + j, x + hw - 1, y - hh + 1 + j, ra[0]); }
  if (tapa) { R.rect(x - Math.round(w * 0.6), y - hh - 1, x + Math.round(w * 0.6), y - hh + 1, A_K); R.rect(x - Math.round(w * 0.6) + 1, y - hh, x + Math.round(w * 0.6) - 1, y - hh, tapa); }
}

// a_saco: un saco de tela lleno, con cuello atado y pliegues
function a_saco(R, x, y, w, hh, boca, osc = 1) {
  const s = a_r('#5c4a38', '#94805e', '#b8a47c', '#d4c29a', '#ece0bc').map((c) => a_x(c, osc));
  for (let j = 0; j <= hh; j++) { const u = j / hh, hw = Math.round(w * (u < 0.15 ? 0.62 : 0.74 + 0.26 * Math.sin(u * 2.7))); for (let i = -hw; i <= hw; i++) { const e = i / hw, pl = Math.sin(i * 0.9 + j * 0.25 + x) > 0.8, te = ((i + j) & 1) === 0 && a_h(i, j, x) > 0.6; R.pset(x + i, y - hh + j, Math.abs(i) >= hw || j === hh ? A_K : s[a_cl((e < -0.5 ? 3 : e < 0.25 ? 2 : 1) + (pl ? -1 : 0) + (te ? 1 : 0), 0, 4)]); } }
  if (boca) { for (let i = -Math.round(w * 0.55); i <= Math.round(w * 0.55); i++) { const al = 1 + Math.round(2.6 * (1 - (i / (w * 0.6)) ** 2) + a_h(i, x, 84)); for (let j = 0; j < al; j++) R.pset(x + i, y - hh - j, j === al - 1 ? boca[3] : a_h(i, j, 85) > 0.65 ? boca[1] : boca[2]); R.pset(x + i, y - hh - al, A_K); } R.rect(x - Math.round(w * 0.62), y - hh + 1, x + Math.round(w * 0.62), y - hh + 2, s[4]); R.rect(x - Math.round(w * 0.62), y - hh + 3, x + Math.round(w * 0.62), y - hh + 3, s[0]); }
  else { R.rect(x - 2, y - hh - 4, x + 2, y - hh, A_K); R.rect(x - 1, y - hh - 3, x + 1, y - hh - 1, s[3]); R.rect(x - 2, y - hh, x + 2, y - hh, hex('#a84434')); }
}

// el marco de ventana con celosía: hueco 226–268 × 46–88
const A_VENT = [228, 46, 266, 88];

function a_laminaTaller(R, g) {
  const MU = a_r('#7a6454', '#94796a', '#a88c7a', '#b89c88', '#ccb29c');
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const i = y * 320 + x;
    if (y < 16) { const f = Math.floor(x / 26), v = a_vn(x * 0.4, y * 0.05 + f * 9, 91); g.a[i] = x % 26 === 0 ? A_MAD[0] : v > 0.7 ? A_MAD[1] : hex('#5a3a2a'); g.lej[i] = 0.5; }
    else if (y < 134) { // la pared de tierra apisonada: tongadas, paja, grietas y manchas de humo sobre el horno
      const to = Math.floor((y + Math.sin(x * 0.03) * 1.5) / 13), ca = x > 270 && y < 48, hu = Math.max(0, 1 - Math.hypot((x - 104) / 40, (y - 40) / 70)), r = a_h(x, y, 92), v = a_vn(x * 0.06, y * 0.12, 93); let q = v > 0.62 ? 3 : v < 0.34 ? 1 : 2; if (!ca) { if (Math.floor(y + Math.sin(x * 0.03) * 1.5) % 13 === 0) q--; if (r > 0.965) q = 4; else if (r < 0.03) q = 0; } else q = 2; if (hu > a_b(x, y) * 0.9 + 0.1) q--; g.a[i] = MU[a_cl(q, 0, 4)]; g.ny[i] = (v - 0.5) * 0.3; g.nx[i] = (a_vn(x * 0.09, to, 94) - 0.5) * 0.4;
    } else { // el suelo de losas de barro en perspectiva, con juntas, cantos gastados y ceniza
      const p = (y - 134) / 46, fil = Math.floor(Math.pow(p, 0.72) * 6), fr = Math.pow(p, 0.72) * 6 - fil, xx = (x - 160) / (0.55 + p * 0.75) + (fil % 2 ? 14 : 0) + 700, co = Math.floor(xx / 28), fx = xx / 28 - co, h1 = a_h(co, fil, 95), r = a_h(x, y, 96); let q = h1 > 0.66 ? 3 : h1 < 0.3 ? 1 : 2; if (fr < 0.13 || fx < 0.045) q = 0; else if (fr < 0.27) q++; if (r > 0.95) q++; else if (r < 0.05) q--; const ce = Math.hypot((x - 104) / 46, (y - 160) / 12) < 1 && a_h(x, y, 97) > 0.84; g.a[i] = ce ? hex('#a08c80') : a_r('#4c342c', '#805844', '#96694f', '#a87a5c', '#c0946e')[a_cl(q, 0, 4)]; g.ny[i] = -0.55; g.cap[i] = 2;
    }
  }
  a_pega(R, g, 0, 0, 319, 179, () => {
    // la noche de la ventana se pinta en vivo; aquí, el marco y el alféizar
    R.rect(222, 40, 272, 93, A_K); a_tabla(R, 223, 41, 271, 45, 3); a_tabla(R, 223, 89, 271, 92, 4); a_tabla(R, 223, 46, 227, 88, 5, true); a_tabla(R, 267, 46, 271, 88, 6, true); R.rect(228, 46, 266, 88, hex('#101830')); R.rect(219, 93, 275, 96, A_K); a_tabla(R, 220, 93, 274, 95, 7);
    // postes, viga y ménsulas
    for (const x of [0, 70, 210, 313]) { a_tabla(R, x, 16, x + 6, 134, 11 + x, true); R.rect(x - 1, 16, x - 1, 134, A_K); R.rect(x + 7, 16, x + 7, 134, A_K); R.rect(x - 2, 130, x + 8, 134, A_K); R.rect(x - 1, 131, x + 7, 133, hex('#9a90a0')); }
    a_tabla(R, 0, 15, 319, 23, 9); R.rect(0, 24, 319, 24, A_K); R.rect(0, 14, 319, 14, A_K); for (const x of [70, 210]) for (let k = 0; k < 6; k++) { R.rect(x - 6 + k, 25 + k, x - 1, 25 + k, A_MAD[2]); R.rect(x + 7, 25 + k, x + 12 - k, 25 + k, A_MAD[1]); }
    a_tabla(R, 0, 129, 69, 133, 21); a_tabla(R, 77, 129, 209, 133, 22); a_tabla(R, 217, 129, 312, 133, 23);
    // la estantería: tres baldas con cuencos de cinabrio, tinajas, un mortero y rollos
    R.rect(9, 40, 66, 126, hex('#5a4036')); for (let y = 40; y < 127; y++) for (let x = 9; x < 67; x += 1) if (a_h(x, y, 98) > 0.9 || (x - 9) % 14 === 0) R.pset(x, y, hex('#48302a')); a_tabla(R, 7, 37, 68, 41, 31); for (const y of [66, 94, 122]) { a_tabla(R, 7, y, 68, y + 3, 32 + y); R.rect(9, y + 4, 66, y + 5, hex('#3a2620')); } a_tabla(R, 7, 41, 10, 126, 35, true); a_tabla(R, 65, 41, 68, 126, 36, true);
    a_cuenco(R, 20, 59, 7, 6, A_CUENCO, A_CINA); a_cuenco(R, 38, 60, 6, 5, A_BARRO, A_CINA); a_tinaja(R, 55, 65, 6, 16, A_BARRO, hex('#c83020'));
    a_tinaja(R, 18, 93, 6, 18, A_CUENCO, hex('#5a8a72')); for (let k = 0; k < 5; k++) { const y = 91 - Math.floor(k / 3) * 4, x = 30 + (k % 3) * 5 + (k > 2 ? 2 : 0); R.disco(x + 0.5, y - 0.5, 2.6, A_K); R.disco(x + 0.5, y - 0.5, 1.8, hex('#d8c088')); R.pset(x, y - 1, hex('#8a2a28')); } a_cuenco(R, 54, 87, 8, 6, A_BARRO, A_CINA);
    a_cuenco(R, 22, 114, 8, 7, A_CUENCO); R.linea(24, 113, 33, 103, A_K); R.linea(25, 113, 34, 103, A_CUENCO[3]); R.linea(26, 113, 35, 103, A_K); a_tinaja(R, 42, 121, 5, 13, A_BARRO, hex('#d8c088')); a_tinaja(R, 56, 121, 6, 17, A_CUENCO, hex('#c83020'));
    // la chimenea y el horno bajo de barro
    for (let y = 25; y < 120; y++) { const hw = Math.round(9 + Math.max(0, (y - 86) / 34) ** 1.6 * 9); for (let i = -hw; i <= hw; i++) { const e = i / hw, f = (y + (i > 0 ? 3 : 0)) % 12 === 0; R.pset(104 + i, y, Math.abs(i) === hw ? A_K : A_BARRO[f ? 1 : a_h(i, y, 99) > 0.92 ? 1 : e < -0.55 ? 3 : e < 0.35 ? 2 : 1]); } } R.rect(92, 84, 116, 87, A_K); R.rect(93, 85, 115, 86, A_BARRO[4]);
    for (let y = 119; y <= 160; y++) { const u = (y - 119) / 41, hw = Math.round(21 + Math.sqrt(u) * 5); for (let i = -hw; i <= hw; i++) { const e = i / hw, v = a_vn(i * 0.13 + 9, y * 0.16, 100); R.pset(104 + i, y, Math.abs(i) === hw || y === 160 ? A_K : A_BARRO[a_cl((e < -0.5 ? 3 : e < 0.4 ? 2 : 1) + (v > 0.68 ? 1 : v < 0.26 ? -1 : 0), 0, 4)]); } } R.rect(81, 117, 127, 121, A_K); R.rect(82, 118, 126, 120, A_BARRO[3]); R.rect(82, 118, 126, 118, A_BARRO[4]);
    for (let y = 134; y <= 156; y++) { const hw = Math.round(13 * Math.sqrt(Math.max(0, 1 - Math.max(0, (143 - y) / 10) ** 2))); R.rect(104 - hw - 2, y - 1, 104 + hw + 2, y, A_K); } for (let y = 136; y <= 155; y++) { const hw = Math.round(12 * Math.sqrt(Math.max(0, 1 - Math.max(0, (144 - y) / 9) ** 2))); R.rect(104 - hw, y, 104 + hw, y, hex('#2a1214')); }
    // la leña y el fuelle de caja
    for (let k = 0; k < 9; k++) { const f = k < 4 ? 0 : k < 7 ? 1 : 2, x = 50 + [0, 7, 14, 21, 3.5, 10.5, 17.5, 7, 14][k], y = 155 - f * 6; R.disco(x + 0.5, y + 0.5, 3.8, A_K); R.disco(x + 0.5, y + 0.5, 3, A_MAD[3]); R.disco(x + 0.5, y + 0.5, 1.8, A_MAD[4]); R.pset(x, y, A_MAD[1]); R.pset(x - 2, y - 2, A_MAD[4]); }
    // el banco de trabajo: tablero, patas, travesaño
    R.rect(224, 127, 312, 133, A_K); a_tabla(R, 225, 128, 311, 132, 41); for (const x of [230, 302]) { R.rect(x - 1, 134, x + 5, 159, A_K); a_tabla(R, x, 134, x + 4, 158, 42 + x, true); } R.rect(235, 147, 301, 150, A_K); a_tabla(R, 235, 148, 301, 149, 44);
    a_cuenco(R, 236, 121, 8, 6, A_CUENCO, A_CINA); a_cuenco(R, 296, 119, 9, 8, A_CUENCO); R.linea(298, 118, 308, 106, A_K); R.linea(299, 118, 309, 106, A_CUENCO[4]); R.linea(300, 118, 310, 106, A_K); for (const [x, y] of [[250, 126], [254, 126], [252, 124], [281, 126], [284, 126]]) { R.rect(x - 1, y - 1, x + 2, y + 1, A_K); R.rect(x, y - 1, x + 1, y, A_CINA[3]); R.pset(x + 1, y, A_CINA[2]); }
    a_saco(R, 252, 159, 11, 19, A_CINA); a_saco(R, 274, 160, 10, 16);
    // una estera de paja junto al horno
    for (let y = 160; y < 167; y++) for (let x = 122 + (166 - y); x < 176 + (y - 160) * 1.4; x++) R.pset(x, y, y === 166 || (x + y * 2) % 7 === 0 ? hex('#9a7c48') : y % 2 ? hex('#d0b476') : hex('#bca064'));
  }, { ny: -0.12, cap: 2 });
}

// a_brasas: el lecho de ascuas que late dentro de [x0, x1] × [y0, y1], a escala s; ca: calor 0–1
function a_brasas(R, x0, x1, y0, y1, t, s, ca, dentro = () => true) {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { if (!dentro(x, y)) continue; const cx = Math.floor((x + (Math.floor((y - y0) / s) % 2) * s * 0.5) / s), cy = Math.floor((y - y0) / s), k = a_h(cx, cy, 110), fx = (((x + (cy % 2) * s * 0.5) % s) + s) % s, fy = (y - y0) % s, l = 0.5 + 0.5 * Math.sin(t * (1.3 + k * 1.6) + k * 20), v = ca * (0.35 + 0.75 * l) * (0.65 + k * 0.6), gr = fx < 1 || fy < 1; R.pset(x, y, gr ? (v > 0.45 ? A_FUEGO[3] : v > 0.25 ? A_FUEGO[1] : hex('#4a1a18')) : A_FUEGO[0] && v > 0.85 ? A_FUEGO[3] : v > 0.6 ? A_FUEGO[2] : v > 0.38 ? A_FUEGO[1] : v > 0.2 ? A_FUEGO[0] : fy < s * 0.45 ? hex('#8a7a78') : hex('#4a2c2c')); }
}

// a_vapor: volutas claras que suben y se deshacen desde (x, y)
function a_vapor(R, x, y, t, n, alto, f = 1, c = [70, 66, 70]) { for (let k = 0; k < n; k++) { const u = (t * 0.26 + k / n) % 1; a_halo(R, x + Math.sin(u * 7 + k * 1.9 + t * 0.4) * (2 + u * 5), y - u * alto, 2.5 + u * 5, c, 1.5 * Math.sin(Math.min(1, u * 4) * Math.PI / 2) * (1 - u) * f); } }

// a_ventana: la noche tras la celosía: cielo con luna y nubes que pasan, un bambú que se mece y la rejilla por delante
function a_ventanaNoche(R, t) {
  const [x0, y0, x1, y1] = A_VENT; R.recorte(A_VENT); const N = a_r('#141c3c', '#1c284e', '#283862', '#384a78');
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) R.pset(x, y, a_tono(N, (y - y0) / 50, x, y)); for (let k = 0; k < 14; k++) R.pset(x0 + a_h(k, 1, 120) * 38, y0 + a_h(k, 2, 120) * 30, Math.sin(t * 2 + k * 2) > 0 ? hex('#fff6dc') : hex('#8aa0d0'));
  R.disco(253, 59, 8.4, hex('#5a6c98')); R.disco(253, 59, 7, hex('#f4ecd0')); R.disco(251.5, 57.5, 5, hex('#fffbea')); R.disco(256, 61, 1.6, hex('#d8ccac')); R.disco(251, 62, 1, hex('#d8ccac'));
  for (let k = 0; k < 2; k++) { const nx = x0 + ((t * (1.4 + k) + k * 33) % 66) - 14, ny = 56 + k * 10; for (const [a, b, r] of [[0, 0, 3], [4, -1, 3.6], [9, 0, 3], [13, 1, 2]]) R.disco(nx + a, ny + b, r, hex('#4a5c8c')); R.linea(nx - 1, ny - 2, nx + 10, ny - 3, hex('#7c90bc')); }
  for (const [x, h, k] of [[231, 36, 0], [237, 28, 1], [262, 24, 2]]) { for (let j = 0; j < h; j++) { const dx = Math.sin(t * 0.9 + k) * (j / h) ** 2 * 3; R.pset(x + dx, y1 - j, j % 7 === 0 ? hex('#5a8a78') : hex('#1e4048')); if (j % 7 === 3 && j > 8) for (let q = 1; q < 6; q++) { R.pset(x + dx + q * (j % 2 ? 1 : -1), y1 - j + q * 0.5 + Math.sin(t * 1.6 + j) * 0.6, hex('#2a5a5a')); } } }
  for (let x = x0 + 6; x < x1; x += 7) R.linea(x, y0, x, y1, A_MAD[1]); for (let y = y0 + 6; y < y1; y += 7) R.linea(x0, y, x1, y, A_MAD[1]); for (let y = y0 + 6; y < y1; y += 14) for (let x = x0 + 6; x < x1; x += 14) { R.pset(x, y, A_MAD[4]); R.pset(x + 1, y + 1, A_MAD[0]); }
  R.recorte(null);
}

// a_balanza: la balanza de bronce del banco, que oscila despacio; (x, y): el pie
function a_balanza(R, x, y, t) {
  const b = hex('#5a8a72'), bl = hex('#a4d4b4'), a = Math.sin(t * 1.4) * 2.2; R.rect(x - 5, y - 1, x + 5, y, A_K); R.rect(x - 4, y - 1, x + 4, y - 1, bl); R.rect(x - 1, y - 21, x + 1, y - 1, A_K); R.rect(x, y - 20, x, y - 2, bl); R.disco(x + 0.5, y - 21.5, 1.8, hex('#e8c060'));
  R.linea(x - 11, y - 19 + a, x + 11, y - 19 - a, A_K); R.linea(x - 11, y - 20 + a, x + 11, y - 20 - a, bl);
  for (const s of [-1, 1]) { const px = x + s * 11, py = Math.round(y - 19 - s * a); for (const q of [-3, 3]) R.linea(px, py, px + q, py + 8, hex('#c8b070')); R.rect(px - 4, py + 8, px + 4, py + 8, A_K); R.rect(px - 3, py + 9, px + 3, py + 10, b); R.rect(px - 3, py + 9, px - 1, py + 9, bl); R.rect(px - 2, py + 11, px + 2, py + 11, A_K); if (s < 0) { R.rect(px - 2, py + 5, px + 1, py + 7, A_CINA[2]); R.pset(px - 1, py + 5, A_CINA[3]); } else { R.rect(px - 1, py + 6, px + 1, py + 7, A_HG[6]); R.pset(px - 1, py + 6, A_HG[8]); } }
}

// a_manojo: un manojo de hierbas que cuelga de la viga y se mece
function a_manojo(R, x, y, t, k, s = 1.5) {
  const v = [a_r('#2e4a30', '#4a7044', '#6e9856', '#a0c870'), a_r('#3e4a3a', '#5e7a56', '#9a6ab0', '#d0a0e0'), a_r('#5a4424', '#8a6c34', '#b8963c', '#f0d070')][k % 3], d = Math.sin(t * 0.9 + k * 1.3) * 0.07, L = 13 * s, ty = y + 6 * s;
  R.linea(x, y, x, ty, hex('#c8b070')); for (let q = -2; q <= 2; q++) R.linea(x, ty, x + q * 1.4, ty - 3 * s, v[1]);
  for (const pas of [0, 1]) for (let q = -5; q <= 5; q++) { if ((q + 5) % 2 === pas) continue; const a = q * 0.115 + d, l = L * (1 - Math.abs(q) * 0.05 + 0.12 * a_h(q, k, 301)); for (let j = 0; j < l; j++) { const X = x + Math.sin(a) * j, Y = ty + Math.cos(a) * j, u = j / l; R.pset(X, Y, v[pas]); if (j > 3 && j % 3 === 0) for (const z of [-1, 1]) { R.pset(X + z, Y, v[1 + pas]); R.pset(X + z * 2, Y - 1, v[u > 0.55 ? 3 : 2]); if (u > 0.5) R.pset(X + z, Y + 1, v[u > 0.8 ? 3 : 2]); } } }
  R.rect(x - s, ty, x + s, ty + 1, hex('#c84a38')); R.pset(x - s, ty, hex('#f0806a'));
}

function a_taller(R, t, o, cerca) {
  if (cerca) return a_tallerC(R, t, o);
  const g = a_lamina(R, 'taller', (q) => a_laminaTaller(R, q)), ca = a_cl(o.calor ?? 0.75), tem = 1 + 0.08 * Math.sin(t * 8.7) + 0.05 * Math.sin(t * 13.3);
  a_ilumina(R, g, [0.4, 0.38, 0.52], [{ x: 104, y: 146, z: 30, r: 78, f: (0.35 + 1.15 * ca) * tem, c: [1.5, 0.72, 0.28] }, { x: 184, y: 62, z: 26, r: 66, f: 0.95 * (1 + 0.04 * Math.sin(t * 6.3)), c: [1.3, 0.9, 0.44] }, { x: 247, y: 66, z: 30, r: 40, f: 0.35, c: [0.5, 0.7, 1.2] }]);
  a_ventanaNoche(R, t);
  // la luz de la luna, cortada por la celosía, sobre el suelo
  for (let y = 138; y < 172; y++) for (let x = 178; x < 232; x++) { const u = (y - 138) / 34, X = x - (206 - u * 22), Y = u * 34; if (Math.abs(X) > 14 + u * 3 || Math.round(X + 40) % 7 === 0 || Math.floor(Y) % 8 === 0) continue; if (a_b(x, y) < 0.6) { const c = R.pget(x, y); R.pset(x, y, a_mz(c, hex('#a8c4f0'), 0.3)); } }
  // las ascuas de la boca, la llama que asoma y el resplandor
  a_brasas(R, 93, 115, 148, 155, t, 4, 0.25 + ca * 0.75, (x, y) => Math.abs(x - 104) < 12); if (ca > 0.15) for (const [x, s] of [[98, 0.9], [104, 1.2], [110, 0.85]]) a_llama(R, x, 149, t + x, s * (0.4 + ca * 0.6), { chispas: false });
  a_halo(R, 104, 146, 32, [110, 48, 12], (0.3 + 0.75 * ca) * tem);
  // el cuenco tapado de cinabrio sobre el horno, con las gotas en la tapa y el vapor
  a_cuenco(R, 104, 111, 13, 7, A_CUENCO); R.rect(92, 107, 116, 110, A_K); for (let i = -11; i <= 11; i++) for (let j = 0; j < 4; j++) if (Math.abs(i) < 8 + j) R.pset(104 + i, 106 + j, A_BARRO[j === 0 ? 4 : i < -4 ? 3 : i < 5 ? 2 : 1]); R.rect(102, 103, 106, 105, A_K); R.rect(103, 103, 105, 104, A_BARRO[3]); R.rect(91, 111, 95, 112, A_CINA[2]); R.rect(113, 111, 117, 112, A_CINA[2]);
  a_vapor(R, 118, 106, t, 5, 26, 0.3 + ca * 0.7);
  for (const [x, k, e] of [[134, 0, 1.7], [149, 1, 1.4], [163, 2, 1.8], [200, 4, 1.3]]) a_manojo(R, x, 25, t, k, e);
  // el farol de aceite que cuelga de la viga
  R.linea(184, 25, 184, 52, A_K); a_farolColgado(R, 184, 50, t, 1); a_halo(R, 184, 58, 20, [84, 58, 18], 0.8);
  a_balanza(R, 268, 127, t);
  // polillas junto al farol y pavesas que suben del horno
  for (let k = 0; k < 2; k++) { const a = t * (2.1 + k) + k * 2; R.pset(184 + Math.cos(a) * (9 + k * 4), 58 + Math.sin(a * 1.4) * 7, hex('#f4e6c8')); R.pset(184 + Math.cos(a) * (9 + k * 4) + (Math.sin(t * 18) > 0 ? 1 : -1), 57 + Math.sin(a * 1.4) * 7, hex('#c8b490')); }
  for (let k = 0; k < 7; k++) { const u = (t * 0.4 + k / 7) % 1; if (u > ca + 0.2) continue; R.pset(104 + (k - 3) * 3 + Math.sin(u * 8 + k) * 4, 134 - u * 44, A_FUEGO[u < 0.4 ? 3 : u < 0.7 ? 2 : 0]); }
  a_sueno(R, t, o.sueno ?? 0);
  return { suelo: 160, horno: [104, 119], boca: [104, 150], cuenco: [104, 106], banco: [225, 311, 128], balanza: [268, 127], ventana: A_VENT, farolFijo: [184, 58], libre: [128, 222] };
}

// a_gotaHg: la gota grande de mercurio, una cúpula de plata con su horizonte oscuro, el fuego a la izquierda y el brillo;
// (cx, base): el centro de su apoyo. espejo 0–1: la cara redonda de Atom, deformada, dentro
function a_gotaHg(R, cx, base, rx, ry, t, espejo = 0, ca = 0.7) {
  const la = 1 + Math.sin(t * 1.9) * 0.018; rx *= la; ry /= la; const cy = base - ry * 0.5, hy = ry * 0.56, NE = hex('#141826');
  const ay = cy + hy * 0.02, r = hy * 0.62 * (0.5 + 0.5 * espejo), rw = Math.min(rx * 0.5, r * 1.5), o1 = hex('#4a6ab8'), o2 = hex('#9cc0f8'), pa = t % 3.1 < 0.12;
  for (let y = Math.floor(cy - hy - 1); y <= base; y++) for (let x = Math.floor(-rx - 1); x <= rx + 1; x++) {
    const ex = x / rx, ey = (y - cy) / hy, d = Math.hypot(ex, ey); if (d > 1.02) continue;
    // las bandas del metal, curvas: cielo claro, el horizonte oscuro y el suelo que devuelve la luz
    const k = ey + ex * ex * 0.5 * (ey < 0 ? -0.6 : 1) + Math.sin(x * 0.1 - t * 1.1) * 0.03; let v = k < -0.72 ? 0.72 : k < -0.2 ? 0.98 - (k + 0.72) * 0.55 : k < -0.08 ? 0.6 : k < 0.14 ? 0.2 : k < 0.24 ? 0.44 : 0.56 + (k - 0.24) * 0.5; v -= Math.max(0, ex - 0.45) * 0.5; if (d > 0.9) v = ey > 0.2 ? (ex < 0.2 ? 0.9 : 0.62) : 0.5 - ex * 0.25;
    let c = a_hg(v, x, y); const fu = 1 - Math.abs(ex + 0.66) / 0.24; if (fu > 0 && Math.abs(ey) < 0.55 && d < 0.93) c = a_mz(c, A_FUEGO[Math.sin(t * 7 + y * 0.8) > 0 ? 3 : 2], a_cl(fu * 1.2) * 0.7 * ca);
    if (espejo > 0 && d < 0.93) { // la cara redonda de Atom, ensanchada y curvada como en una bola de plata
      const X = x / (1 - 0.32 * ex * ex) * (1 - 0.1 * ey), Y = (y - ay) + x * x / rx * 0.16, dd = Math.hypot(X / rw, Y / r); let a = null;
      if (dd <= 1) { a = dd > 0.87 ? NE : X * 0.7 + Y * 1.4 > r * 0.95 ? hex('#f08a4c') : X + Y < -r * 0.95 ? hex('#fff3d0') : hex('#ffcf5a'); const ux = Math.abs(X) - rw * 0.36, oj = Math.abs(ux) < rw * 0.13 && (pa ? Math.abs(Y + r * 0.1) < 0.8 : Y > -r * 0.42 && Y < r * 0.16); if (oj) a = !pa && ux < 0 && Y < -r * 0.22 ? 0xffffffff : NE; if (Math.abs(X) < rw * 0.42 && Math.abs(Y - r * (0.58 - (X / rw) ** 2 * 1.5)) < 0.9) a = NE; }
      else for (const an of [0.55, -0.55]) { const q = X * Math.cos(an) + Y * 1.25 * Math.sin(an), p = -X * Math.sin(an) + Y * 1.25 * Math.cos(an), e = Math.hypot(q / (rw * 1.5), p / (r * 0.55)); if (Math.abs(e - 1) < 0.09) a = o1; const w = t * 2.4 * (an > 0 ? 1 : -1); if (Math.hypot(q - Math.cos(w) * rw * 1.5, p - Math.sin(w) * r * 0.55) < 2.1) a = o2; }
      if (a !== null && a_b(x, y) < espejo * 1.1) c = a_mz(c, a, 0.84);
    }
    if (d > 0.97) c = NE; R.pset(cx + x, y, c);
  }
  // los brillos, por encima de todo: es metal
  R.linea(cx - rx * 0.62, cy - hy * 0.55, cx - rx * 0.36, cy - hy * 0.79, 0xffffffff); R.linea(cx - rx * 0.62, cy - hy * 0.47, cx - rx * 0.36, cy - hy * 0.71, 0xffffffff); if (rx > 14) { R.pset(cx - rx * 0.7, cy - hy * 0.36, 0xffffffff); R.linea(cx + rx * 0.5, cy + hy * 0.72, cx + rx * 0.68, cy + hy * 0.52, 0xffffffff); }
}

function a_laminaTallerC(R, g) {
  const MU = a_r('#4c3830', '#64493c', '#745646', '#846450', '#987660');
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x, v = a_vn(x * 0.05, y * 0.09, 131), r = a_h(x, y, 132); let q = v > 0.6 ? 3 : v < 0.38 ? 1 : 2; if (v > 0.6 && a_vn(x * 0.05, y * 0.09 + 0.12, 131) <= 0.6) q = 4; if (y % 24 === 0) q--; if (r > 0.97) q = 4; if (x > 266 && y < 50 || y < 21 && x < 176) q = 2; g.a[i] = MU[a_cl(q, 0, 4)]; g.lej[i] = 0.7; g.nx[i] = (v - 0.5) * 0.4; }
  a_pega(R, g, 0, 0, 319, 179, () => {
    // la balda del fondo, en penumbra: cuencos, tinajas y rollos grandes
    a_tabla(R, 0, 96, 319, 101, 141); R.rect(0, 102, 319, 103, A_K); a_tinaja(R, 20, 95, 14, 42, A_BARRO, hex('#c83020')); a_cuenco(R, 214, 82, 16, 13, A_CUENCO, A_CINA); a_tinaja(R, 252, 95, 13, 38, A_CUENCO, hex('#5a8a72')); a_cuenco(R, 292, 83, 15, 12, A_BARRO, A_CINA);
for (const [x, l, c] of [[204, 13, 0], [226, 16, 1], [272, 14, 2]]) { R.rect(x - 1, 34, x + 2, 36, A_K); R.rect(x, 35, x + 1, 35, hex('#c4b6b4')); R.rect(x - 1, 37, x + 2, 37 + l, A_K); R.rect(x, 37, x + 1, 36 + l, [A_MAD[3], hex('#7ab494'), A_MAD[3]][c]); if (c === 0) { R.disco(x + 1, 38 + l, 7, A_K); R.disco(x + 1, 38 + l, 6, A_CUENCO[2]); R.disco(x - 0.5, 36.5 + l, 3.5, A_CUENCO[4]); } else if (c === 1) { R.rect(x + 4, 37, x + 7, 37 + l, A_K); R.rect(x + 5, 37, x + 6, 36 + l, hex('#5a8a72')); R.rect(x, 35, x + 6, 37, A_K); R.rect(x + 1, 36, x + 5, 36, hex('#a4d4b4')); } else { R.rect(x - 5, 36 + l, x + 6, 50 + l, A_K); for (let q = -4; q <= 5; q++) R.rect(x + q, 37 + l, x + q, 49 + l, q % 2 ? hex('#d8bc80') : hex('#a88850')); R.rect(x - 4, 38 + l, x + 5, 39 + l, hex('#a84434')); } }
  }, { lej: 0.55, cap: 1 });
  a_pega(R, g, 0, 100, 319, 179, () => {
    // la mesa de barro cocido con el platillo y, a la izquierda, el gran brasero
    for (let y = 128; y < 180; y++) for (let x = 0; x < 320; x++) { const p = (y - 128) / 52, v = a_vn(x * 0.03 + p * 2, y * 0.5, 142), n = Math.hypot((x - 206) / 9, (y - 170) / 3); let q = v > 0.64 ? 1 : v < 0.3 ? 3 : 2; if (y === 128) q = 4; if ((y === 141 || y === 159)) q = 0; if (y === 142 || y === 160) q = 3; if (n < 1) q = n < 0.5 ? 0 : 1; if (a_h(x, y, 143) > 0.975) q--; R.pset(x, y, A_MAD[a_cl(q, 0, 4)]); }
    for (let y = 124; y < 180; y++) { const u = (y - 124) / 56, hw = Math.round(82 - u * u * 26); for (let i = -hw; i <= hw; i++) { const e = i / hw, v = a_vn(i * 0.08 + 30, y * 0.12, 144), X = 100 + i; const gre = y > 146 && y < 158, m = ((i + 200) % 16), j = y - 147, on = gre && (j === 0 || j === 10 || (m < 10 && j === 3) || (m === 9 && j > 3 && j < 8) || (m > 3 && m < 10 && j === 7) || (m === 4 && j === 5)); R.pset(X, y, Math.abs(i) >= hw - 1 ? A_K : on ? A_BARRO[0] : A_BARRO[a_cl((e < -0.6 ? 2 : e < -0.1 ? 3 : e < 0.55 ? 2 : 1) + (v > 0.7 ? 1 : v < 0.24 ? -1 : 0), 0, 4)]); } }
    for (let i = -84; i <= 84; i++) { const h = Math.round(9 * Math.sqrt(1 - (i / 85) ** 2)); for (let j = -h; j <= h; j++) R.pset(100 + i, 124 + j, Math.abs(j) === h || Math.abs(i) > 82 ? A_K : A_BARRO[j > 0 ? 3 : 4]); } for (let i = -76; i <= 76; i++) { const h = Math.round(6.5 * Math.sqrt(1 - (i / 77) ** 2)); R.rect(100 + i, 124 - h, 100 + i, 124 + h, hex('#2a1214')); }
    // el platillo de bronce
    for (let i = -48; i <= 48; i++) { const h = Math.round(9 * Math.sqrt(1 - (i / 48.5) ** 2)), b = Math.round(17 * Math.sqrt(1 - (i / 48.5) ** 2)); R.rect(240 + i, 158 - h - 1, 240 + i, 158 + b, A_K); for (let y = 158 - h; y < 158 + b; y++) R.pset(240 + i, y, y > 158 + h ? (i < -20 ? hex('#7ab494') : i < 18 ? hex('#5a8a72') : hex('#35584e')) : y > 158 + h - 2 ? hex('#a4d4b4') : hex('#46705f')); } for (let i = -40; i <= 40; i += 8) R.rect(240 + i, 168 + Math.round(4 * Math.sqrt(1 - (i / 48) ** 2)), 243 + i, 169 + Math.round(4 * Math.sqrt(1 - (i / 48) ** 2)), hex('#d8a850'));
  }, { cap: 2 });
}

// la tapa inclinada: el centro, los dos semiejes y la pendiente; un punto (u, v) de su cara de dentro → [x, y]
const A_TAPA = { x: 112, y: 62, a: 72, b: 19, m: 0.3 };

const a_enTapa = (u, v) => [A_TAPA.x + u * A_TAPA.a - v * 3, A_TAPA.y + u * A_TAPA.a * A_TAPA.m + v * A_TAPA.b];

function a_tallerC(R, t, o) {
  const g = a_lamina(R, 'tallerC', (q) => a_laminaTallerC(R, q)), ca = a_cl(o.calor ?? 0.8), go = a_cl(o.gotas ?? 0.6), tem = 1 + 0.07 * Math.sin(t * 8.7) + 0.05 * Math.sin(t * 13.3);
  a_ilumina(R, g, [0.42, 0.38, 0.5], [{ x: 100, y: 118, z: 34, r: 96, f: (0.35 + 1.0 * ca) * tem, c: [1.5, 0.74, 0.3] }, { x: 276, y: 96, z: 40, r: 70, f: 0.5, c: [0.9, 0.95, 1.15] }]);
  // las ascuas del brasero (elipse) y las llamas bajas que lamen el cuenco
  a_brasas(R, 24, 176, 117, 131, t, 7, 0.25 + 0.75 * ca, (x, y) => Math.hypot((x - 100) / 76, (y - 124) / 7) < 1); for (const [x, s] of [[40, 1.1], [54, 1.5], [146, 1.5], [160, 1.1], [68, 1.2], [133, 1.2]]) a_llama(R, x, 124, t + x, s * (0.3 + 0.7 * ca), { chispas: x % 3 === 0 });
  a_halo(R, 100, 118, 64, [100, 42, 10], (0.25 + 0.6 * ca) * tem);
  // el cuenco de piedra con el cinabrio dentro
  const cx = 100, cy = 98; for (let y = cy; y <= 126; y++) { const u = (y - cy) / 28, hw = Math.round(50 * Math.sqrt(1 - u * u * 0.8)); for (let i = -hw; i <= hw; i++) { const e = i / hw, v = a_vn(i * 0.11 + 50, y * 0.14, 151); let q = (e < -0.6 ? 1 : e < 0.1 ? 3 : e < 0.55 ? 2 : 1) + (v > 0.7 ? 1 : v < 0.25 ? -1 : 0), c = Math.abs(i) >= hw - 1 || y === 126 ? A_K : A_CUENCO[a_cl(q, 0, 4)]; if (c !== A_K) c = a_mz(c, A_FUEGO[2], a_cl(u * 0.75 * ca * tem, 0, 0.7)); R.pset(cx + i, y, c); } }
  for (let i = -50; i <= 50; i++) { const h = Math.round(12 * Math.sqrt(1 - (i / 51) ** 2)); for (let j = -h; j <= h; j++) R.pset(cx + i, cy + j, Math.abs(j) === h || Math.abs(i) >= 49 ? A_K : Math.abs(j) >= h - 2 ? A_CUENCO[j < 0 ? 2 : 4] : hex('#3a1418')); }
  const P = [[-34, 0, 8], [-20, -4, 9], [-22, 4, 9], [-5, -5, 10], [8, -4, 9], [-6, 4, 11], [22, -3, 9], [12, 5, 10], [33, 1, 7], [27, 5, 7]];   // los trozos de piedra roja, con caras y cristales que brillan
  for (const [a, b, r] of P) { const X = cx + a, Y = cy + b, v = [[-r, 1], [-r * 0.6, -r * 0.62], [r * 0.25, -r * 0.8], [r * 0.9, -r * 0.2], [r * 0.75, r * 0.45], [-r * 0.3, r * 0.6]].map(([p, q]) => [X + p, Y + q]); R.poligono(v.map(([p, q]) => [X + (p - X) * 1.16, Y + (q - Y) * 1.2]), A_K); R.poligono(v, A_CINA[2]); R.poligono([v[0], v[1], v[2], [X - r * 0.1, Y - r * 0.1]], A_CINA[3]); R.poligono([[X - r * 0.1, Y - r * 0.1], v[3], v[4], v[5]], A_CINA[1]); R.linea(v[1][0], v[1][1], v[2][0], v[2][1], hex('#ffa080')); if (Math.sin(t * 2.1 + a) > 0.75) R.pset(X - r * 0.3, Y - r * 0.4, 0xffffffff); }
  if (ca > 0.1) for (let k = 0; k < 6; k++) { const u = (t * 0.3 + k / 6) % 1; a_halo(R, cx - 26 + k * 11 + Math.sin(u * 6 + k) * 4, 92 - u * 20, 3 + u * 5, [66, 70, 86], 1.5 * Math.sin(u * Math.PI) * ca); }
  // la tapa, colgada de su cadena: el canto, la cara de dentro (cóncava, empañada) y el pomo por arriba
  const T = A_TAPA, bal = Math.sin(t * 0.8) * 0.6; for (let y = 24; y < 45; y += 4) { const X = 106 + (y / 4) % 2; R.rect(X - 1, y - 26, X + 1, y - 23, A_K); } for (let y = 0; y < 40; y += 5) { const q = (y / 5) % 2; R.rect(q ? 107 : 106, y, q ? 109 : 110, y + 5, A_K); R.rect(q ? 108 : 107, y + 1, q ? 108 : 109, y + 4, hex('#8cc0a0')); if (!q) R.rect(108, y + 2, 108, y + 3, A_K); } R.disco(109, 42, 5, A_K); R.disco(109, 42, 4, A_BARRO[3]); R.disco(108, 41, 2, A_BARRO[4]);
  for (let y = 20; y < 116; y++) for (let x = 34; x < 192; x++) { const dx = x - T.x, u = dx / T.a, dy = y - (T.y + dx * T.m + bal), v = dy / T.b, d = Math.hypot(u, v), arr = dy / (T.b * 1.35 + 4); // la cúpula de arriba y la cara de dentro
    if (d <= 1) { const n = a_vn(x * 0.09, y * 0.13, 152), l = 0.5 + v * 0.35 - u * 0.12 + (n - 0.5) * 0.35 - (d > 0.86 ? 0.25 : 0); let c = d > 0.955 ? A_K : d > 0.87 ? A_BARRO[4] : a_tono(a_r('#5a3a34', '#7a5044', '#946454', '#b07c64', '#cc987c'), l, x, y); if (d < 0.88 && v > 0.15) c = a_mz(c, A_FUEGO[2], 0.28 * ca * v * tem); R.pset(x, y, c); } else if (v < 0 && Math.hypot(u, arr) <= 1) { const l = 0.62 - (u + 0.2) * 0.35 + (a_vn(x * 0.1, y * 0.12, 153) - 0.5) * 0.4; R.pset(x, y, Math.hypot(u, arr) > 0.955 ? A_K : a_tono(A_BARRO, l, x, y)); } }
  // las gotas: nacen como un vaho de puntitos, crecen, ruedan cuesta abajo por la tapa, caen del borde y se juntan en el platillo
  const pone = (x, y, r) => { x = Math.round(x); y = Math.round(y); if (r < 1) { R.pset(x, y, A_HG[7]); R.pset(x, y + 1, A_HG[1]); return; } for (let j = -Math.ceil(r); j <= r; j++) for (let i = -Math.ceil(r); i <= r; i++) { const d = Math.hypot(i, j) / (r + 0.35); if (d > 1) continue; const l = (i + j) / r; R.pset(x + i, y + j, d > 0.8 ? A_HG[l > 0 ? 0 : 3] : l < -0.5 ? 0xffffffff : l < 0.3 ? A_HG[6] : A_HG[4]); } };
  for (let k = 0; k < 90 * go; k++) { const a = a_h(k, 1, 160) * 6.28, r = Math.sqrt(a_h(k, 2, 160)) * 0.82, [x, y] = a_enTapa(Math.cos(a) * r, Math.sin(a) * r); R.pset(x, y + bal, Math.sin(t * 2 + k) > -0.3 ? A_HG[6] : A_HG[4]); if (k % 3 === 0) R.pset(x + 1, y + bal + 1, A_HG[1]); }
  const N = 13; const fx = a_enTapa(0.97, 0.12), caen = [];
  for (let k = 0; k < N; k++) { if (k / N > go * 1.15 - 0.05) continue; const pe = 3 + a_h(k, 3, 160) * 1.8, u = ((t / pe + a_h(k, 4, 160)) % 1), a = a_h(k, 5, 160) * 6.28, r = 0.2 + a_h(k, 6, 160) * 0.55, p = a_enTapa(Math.cos(a) * r - 0.12, Math.sin(a) * r), rm = 2.2 + a_h(k, 7, 160) * 1.6;
    if (u < 0.55) pone(p[0], p[1] + bal, rm * Math.min(1, u / 0.4)); else if (u < 0.86) { const w = ((u - 0.55) / 0.31) ** 1.8, X = p[0] + (fx[0] - p[0]) * w, Y = p[1] + (fx[1] - p[1]) * w + Math.sin(w * 9 + k) * (1 - w) * 1.2; for (let q = 1; q < 4; q++) { const z = Math.max(0, w - q * 0.05); R.pset(p[0] + (fx[0] - p[0]) * z, p[1] + (fx[1] - p[1]) * z + bal, A_HG[5]); } pone(X, Y + bal, rm + w * 0.8); } else { const w = (u - 0.86) / 0.14; caen.push([k, w, rm]); } }
  // el platillo: la gota grande crece con lo que cae
  const rx = 4 + 33 * a_tr(go, 0.05, 1), ry = 5 + 33 * a_tr(go, 0.05, 1), px = 240, py = 163; for (let i = -Math.round(rx); i <= rx; i++) R.rect(px + i, py + 1, px + i, py + 1 + Math.round(2.5 * Math.sqrt(Math.max(0, 1 - (i / rx) ** 2))), hex('#1e3a34'));
  if (go > 0.02) a_gotaHg(R, px, py, rx, ry, t, a_cl(o.espejo ?? 0) * a_tr(go, 0.3, 0.6), ca);
  for (const [sx, r, k] of [[-38, 2, 1], [36, 2.4, 2], [-30, 1.4, 3], [41, 1.4, 4]]) if (go > 0.2 * k) { const w = ((t * 0.2 + k * 0.27) % 1); pone(px + sx * (rx > 20 ? 1 : 0.8), py + 1 + (k % 2) * 2 + Math.sin(w * 6.28) * 0.6, r); }
  for (const [k, w, rm] of caen) { const top = py - ry + 2, X = fx[0] + 3 + (px - 14 - fx[0]) * w, Y = fx[1] + 4 + (top - fx[1]) * w * w; pone(X, Math.min(Y, top), rm); if (w > 0.86) for (const s of [-1, 1]) { R.pset(px - 14 + s * 4, top - 3, A_HG[8]); R.pset(px - 14 + s * 6, top - 1, A_HG[7]); } }
  for (let k = 0; k < 10; k++) { const u = (t * 0.45 + k / 10) % 1; R.pset(40 + k * 13 + Math.sin(u * 8 + k) * 5, 118 - u * 100, A_FUEGO[u < 0.35 ? 3 : u < 0.7 ? 2 : 0]); }
  a_sueno(R, t, o.sueno ?? 0);
  return { suelo: 176, cuenco: [100, 98], tapa: [112, 62], bordeTapa: [Math.round(fx[0]), Math.round(fx[1])], platillo: [240, 160], gota: [240, Math.round(163 - ry * 0.5)], libre: [290, 306] };
}

// a_cieloTr: un cielo tramado de y0 a y1 con la rampa ra (de arriba abajo) y, si hay, el resplandor de un sol [x, y, radio, color]
function a_cieloTr(R, ra, y0, y1, sol) { const B = R.buf; for (let y = y0; y < y1; y++) { const v = (y - y0) / (y1 - y0) * (ra.length - 1); for (let x = 0; x < 320; x++) { let c = ra[a_cl(Math.floor(v + a_b(x, y) * 0.9), 0, ra.length - 1)]; if (sol) { const g = 1 - Math.hypot(x - sol[0], (y - sol[1]) * 1.25) / sol[2]; if (g > 0) { const q = Math.floor(g * g * 6 + a_b(x, y) * 0.9) / 6; if (q > 0) c = a_mz(c, sol[3], Math.min(0.85, q)); } } B[y * 320 + x] = c; } } }

// a_nube3: una nube de tres tonos con la base plana; s: escala; cs: [sombra, cuerpo, luz]
function a_nube3(R, x, y, s, cs, k = 0) { const P = [[0, 0, 7], [9, -4, 8], [20, -6, 9.5], [31, -3, 8], [40, 0, 6.5], [-8, 2, 4.5], [48, 2, 4]].map(([a, b, r], i) => [a + (a_h(i, k, 170) - 0.5) * 4, b + (a_h(i, k, 171) - 0.5) * 3, r]); const pinta = (dx, dy, f, c) => { for (const [a, b, r] of P) R.disco(x + (a + dx) * s, y + (b + dy) * s, r * f * s, (X, Y) => (Y > y + 4.5 * s ? R.pget(X, Y) : c)); }; pinta(0, 1.6, 1, cs[0]); pinta(-0.6, -0.6, 0.93, cs[1]); pinta(-1.6, -2.4, 0.66, cs[2]); }

// a_nubes: tres filas de nubes a tres velocidades (lejos y despacio, cerca y deprisa), lejos de la zona de Atom
function a_nubes(R, t, cs, L) { for (const [x0, y, s, v, k] of L) a_nube3(R, ((x0 + t * v) % 400 + 400) % 400 - 56, y, s, cs, k); }

// a_cordillera: una sierra de crestas con luz y sombra en sus caras; f(x) da la altura de la cresta
function a_cordillera(R, f, y1, ra, k, nieve) { for (let x = 0; x < 320; x++) { const c = Math.round(f(x)); for (let y = c; y < y1; y++) { const d = y - c, xs = x + (a_vn(x * 0.09, y * 0.07, k + 1) - 0.5) * d * 1.05, pe = f(xs + 4) - f(xs - 4) + (a_vn(xs * 0.2, y * 0.15, k + 2) - 0.5) * 1.5, n = a_vn(x * 0.16 + d * 0.22 * (pe > 0 ? 1 : -1), y * 0.09, k); let q = pe > 0 ? 1 : 2; if (n > 0.6) q++; else if (n < 0.33) q--; if (d === 0) q = 3; if (d > (y1 - c) * 0.72) q = a_b(x, y) < 0.5 ? 2 : q; R.pset(x, y, nieve && d < nieve * (0.6 + n) ? (pe > 0 ? hex('#b8c8e0') : hex('#f4f8ff')) : ra[a_cl(q, 0, 3)]); } } }

// a_hierba: un píxel de pradera: matas de tres tonos con su sombra, más grandes cuanto más cerca (e 0–1)
const A_VERDE = a_r('#2e5a34', '#437a3c', '#5e9a46', '#7eb854', '#a4d468');

function a_hierba(R, x, y, e, ra = A_VERDE, k = 180) { e = Math.round(e * 4) / 4; const w = 3 + e * 5, hh = 2 + e * 3, f = Math.floor(y / hh), xx = x + (f % 2) * w * 0.5 + a_h(f, 3, k) * 9, c = Math.floor(xx / w), u = xx / w - c, v = y / hh - f, al = a_h(c, f, k), g = a_vn(x * 0.03, y * 0.07, k + 1); let q = g > 0.6 ? 3 : g < 0.34 ? 1 : 2; if (al > 0.5 && Math.abs(u - 0.5) < v * 0.5) q += v < 0.45 ? 1 : 0; else if (al > 0.5 && v > 0.75) q -= 1; if (a_h(x, y, k + 2) > 0.965) q++; R.pset(x, y, ra[a_cl(q, 0, 4)]); }

// a_mata: una mata de hojas que se mece con el viento; (x, y): la base
function a_mata(R, x, y, h2, t, ra = A_VERDE, n = 7) { for (let k = 0; k < n; k++) { const a = (k / (n - 1) - 0.5) * 2, L = h2 * (1 - Math.abs(a) * 0.35), vi = Math.sin(t * 1.7 + x * 0.05 + k * 0.4) * 0.9; for (let j = 0; j < L; j++) { const u = j / L; R.pset(x + a * u * h2 * 0.75 + vi * u * u * 2, y - j * (1 - u * u * Math.abs(a) * 0.35), ra[u > 0.75 ? 4 : k % 2 ? 2 : u < 0.3 ? 1 : 3]); } } }

// a_helecho: un helecho de frondas arqueadas con sus folíolos, que se mece
function a_helecho(R, x, y, L, t, k = 0) { const ra = a_r('#1e4a30', '#2f6e3e', '#4c944a', '#7cbc5c'); for (let f = 0; f < 7; f++) { const a = -Math.PI / 2 + (f - 3) * 0.42, l = L * (1 - Math.abs(f - 3) * 0.07), vi = Math.sin(t * 1.3 + k + f * 0.5) * 0.05; for (let j = 0; j < l; j++) { const u = j / l, X = x + Math.cos(a + vi) * j, Y = y + Math.sin(a + vi) * j + u * u * l * 0.45, w = Math.sin(Math.min(1, u * 1.15 + 0.08) * Math.PI) * L * 0.17; R.pset(X, Y, ra[3]); if (j % 2) for (let q = 1; q <= w; q++) { R.pset(X + q * Math.sin(a) * -1, Y + q * Math.cos(a) + q * 0.3, ra[f % 2 ? 2 : 1]); R.pset(X - q * Math.sin(a) * -1, Y - q * Math.cos(a) + q * 0.3, ra[f % 2 ? 1 : 2]); } } } }

// a_piedra: un canto redondeado con luz arriba a la izquierda, musgo si se pide y sombra debajo; (x, y): su base
function a_piedra(R, x, y, w, hh, k = 1, musgo = 0, ra = a_r('#4a4652', '#6c6874', '#8e8a94', '#b0acb2', '#d4d0d0')) { for (let i = -w - 1; i <= w + 1; i++) R.pset(x + i, y + 1, hex('#2a3a30')); for (let j = 0; j <= hh; j++) for (let i = -w; i <= w; i++) { const e = i / w, f = j / hh, d = Math.hypot(e, f) + (a_h(Math.floor(i / 3), Math.floor(j / 3), k) - 0.5) * 0.12; if (d > 1) continue; const l = f * 0.55 - e * 0.42 + (a_vn(i * 0.3 + k * 7, j * 0.3, 190) - 0.5) * 0.7; let c = ra[d > 0.9 ? 0 : a_cl(Math.floor(2.2 + l * 2.4), 1, 4)]; if (musgo && f > 0.62 - musgo * 0.5 + a_vn(i * 0.4, k, 191) * 0.4 && d < 0.93) c = A_VERDE[a_h(i, j, k) > 0.6 ? 3 : 2]; R.pset(x + i, y - j, c); } }

// a_pino: un pino de capas con luz a un lado, que se mece en la punta
function a_pino(R, x, y, H, t, ra) { R.rect(x - 1, y - H * 0.2, x + 1, y, ra[0]); const n = 4; for (let j = 0; j < H * 0.88; j++) { const u = j / (H * 0.88), c = (u * n) % 1, w = (0.16 + u * 0.3) * H * (0.45 + c * 0.55), Y = y - H + j, dx = Math.sin(t * 0.9 + x) * (1 - u) ** 2 * 1.4; for (let i = -Math.round(w); i <= w; i++) R.pset(x + i + dx, Y, ra[c > 0.86 ? 0 : i < -w * 0.3 ? 3 : i < w * 0.35 ? 2 : 1]); } }

// a_pajaros: una bandada que cruza lejos
function a_pajaros(R, t, y, v, n, c) { for (let k = 0; k < n; k++) { const x = ((t * v + k * 9 + (k % 2) * 4) % 380) - 30, Y = y + (k % 3) * 3 + Math.sin(t * 1.3 + k) * 1.5, a = Math.sin(t * 9 + k * 1.3) > 0 ? -1 : 1; R.pset(x, Y, c); for (const s of [-1, 1]) { R.pset(x + s, Y, c); R.pset(x + 2 * s, Y + a, c); } } }

// a_mariposa: una mariposa que revolotea alrededor de (x, y)
function a_mariposa(R, x, y, t, c, k) { const X = x + Math.sin(t * 0.8 + k) * 14 + Math.sin(t * 2.3 + k) * 4, Y = y + Math.sin(t * 1.1 + k * 2) * 8, a = Math.sin(t * 14 + k) > 0 ? 2 : 1; R.pset(X, Y, A_K); for (let q = 1; q <= a; q++) { R.pset(X - q, Y - q, c); R.pset(X + q, Y - q, c); R.pset(X - q, Y, c); R.pset(X + q, Y, c); } }

const A_AGUA = a_r('#1e4a72', '#2e6a98', '#4a92bc', '#74b8d6', '#a8dcec', '#e4f8ff', '#ffffff');

// lo fijo de cada vista de día va en un búfer propio (con su transparencia: NADA) que se copia encima del cielo vivo
const A_FIJO = new Map(), A_NADA = 0x00000001;

function a_fijo(R, clave, pinta) { let b = A_FIJO.get(clave); if (!b) { b = R.nuevo().fill(A_NADA); A_FIJO.set(clave, b); const p = R.usar(b); try { pinta(); } finally { R.usar(p); } } const B = R.buf; for (let i = 0; i < 57600; i++) if (b[i] !== A_NADA) B[i] = b[i]; return b; }

const a_lomaM = (x) => (x < 100 ? 118 + Math.sin(x * 0.05) * 3 : x < 212 ? 118 - a_tr(x, 100, 206) * 44 + Math.sin(x * 0.16) * 1.5 : 74 - (x - 212) * 0.14 + Math.sin(x * 0.12) * 2);

// el curso del agua ladera abajo: [x, y, media anchura]
const A_CURSO = [[214, 98, 2.5], [208, 108, 4], [198, 117, 5], [193, 124, 6.5], [182, 131, 8], [168, 137, 14], [150, 143, 26], [147, 150, 29], [158, 157, 22], [190, 167, 20], [216, 180, 28]];

const a_enCurso = (y) => { for (let k = 0; k + 1 < A_CURSO.length; k++) { const a = A_CURSO[k], b = A_CURSO[k + 1]; if (y >= a[1] && y <= b[1]) { const u = (y - a[1]) / (b[1] - a[1]), s = u * u * (3 - 2 * u); return [a[0] + (b[0] - a[0]) * s, a[2] + (b[2] - a[2]) * s + (a_vn(y * 0.4, 3, 201) - 0.5) * 4]; } } return null; };

function a_manantial(R, t, o, cerca) {
  if (cerca) return a_manantialC(R, t, o);
  const AL = a_r('#5a78b8', '#7c94cc', '#a8aedc', '#d8bcd4', '#f8ccb8', '#ffe0b0', '#fff0cc');
  a_cieloTr(R, AL, 0, 100, [60, 84, 74, hex('#fff4d0')]); R.disco(60, 82, 11, hex('#ffe9a8')); R.disco(60, 82, 9, hex('#fff8dc'));
  a_nubes(R, t, a_r('#b89cc0', '#f4c8c0', '#fff0dc'), [[20, 26, 0.55, 1.1, 1], [170, 34, 0.7, 1.6, 2], [300, 22, 0.5, 1.2, 3], [90, 50, 0.95, 2.6, 4], [250, 56, 0.8, 2.2, 5]]);
  a_pajaros(R, t, 40, 9, 6, hex('#5a5a86'));
  a_fijo(R, 'manM1', () => { a_cordillera(R, (x) => 74 - 26 * Math.exp(-(((x - 128) / 38) ** 2)) - 20 * Math.exp(-(((x - 224) / 46) ** 2)) - 12 * Math.exp(-(((x - 20) / 34) ** 2)) + (a_vn(x * 0.13, 1, 210) - 0.5) * 9, 112, a_r('#6a78a8', '#7e8cba', '#a0a6cc', '#e8c4c8'), 211, 6); });
  // la niebla del valle, que corre entre las dos sierras
  for (let y = 78; y < 108; y++) for (let x = 0; x < 250; x++) { const v = a_vn(x * 0.03 - t * 0.12, y * 0.14, 212) * 1.25 * Math.sin((y - 78) / 30 * Math.PI); if (v > 0.32 + a_b(x, y) * 0.35) R.pset(x, y, a_mz(R.pget(x, y), hex('#fff0e4'), v > 0.7 ? 0.8 : 0.5)); }
  a_fijo(R, 'manM2', () => { a_cordillera(R, (x) => 100 - 12 * Math.exp(-(((x - 60) / 30) ** 2)) - 9 * Math.exp(-(((x - 150) / 26) ** 2)) + (a_vn(x * 0.16, 2, 213) - 0.5) * 5, 124, a_r('#38607a', '#48788a', '#5c9096', '#8cb8a4'), 214); for (let k = 0; k < 40; k++) { const x = a_h(k, 1, 215) * 200, y = 104 + a_h(k, 2, 215) * 14, hh = 4 + a_h(k, 3, 215) * 5; for (let j = 0; j < hh; j++) R.rect(x - j * 0.32, y - hh + j, x + j * 0.32, y - hh + j, j % 3 === 2 ? hex('#2e5468') : hex('#3e6c76')); } });
  // los árboles del fondo de la loma (vivos), la loma y la peña de la grieta
  const PI = a_r('#1c3c34', '#2a5a40', '#3e7a4c', '#6aa85c'); for (const [x, hh] of [[236, 36], [252, 28], [268, 40], [284, 26], [300, 34], [315, 40]]) a_pino(R, x, Math.round(a_lomaM(x)) + 4, hh * 0.8, t, PI);
  a_fijo(R, 'manF', () => {
    for (let x = 0; x < 320; x++) { const c = Math.round(a_lomaM(x)); for (let y = c; y < 180; y++) { if (y < c + 2) R.pset(x, y, A_VERDE[4]); else a_hierba(R, x, y, a_cl((y - 80) / 90)); } }
    // la peña: bloques con caras, musgo, y la grieta negra de donde brota el agua
    const PE = [[232, 104, 24, 38, 2], [205, 106, 13, 26, 3], [255, 108, 15, 25, 5], [226, 112, 9, 10, 6], [200, 110, 7, 8, 7], [244, 116, 11, 9, 8], [262, 118, 7, 6, 9]]; for (const [x, y, w, hh, k] of PE) a_piedra(R, x, y, w, hh, k, 0.42);
    R.poligono([[214, 80], [219, 86], [218, 100], [210, 100], [211, 90]], hex('#1a2430')); R.linea(214, 78, 222, 70, hex('#2a3040')); R.linea(211, 88, 204, 84, hex('#2a3040')); R.linea(219, 88, 226, 90, hex('#2a3040'));
    // el lecho del arroyo: orilla de tierra y piedrecitas
    for (let y = 98; y < 180; y++) { const [cx, hw] = a_enCurso(y); for (let x = Math.floor(cx - hw - 3); x <= cx + hw + 3; x++) { const e = Math.abs(x - cx) - hw; R.pset(x, y, e > 1.6 ? (a_h(x, y, 216) > 0.4 ? hex('#6a5a3c') : A_VERDE[1]) : e > 0 ? hex('#4a4234') : A_AGUA[2]); } }
    for (const [x, y, w, hh, k] of [[184, 122, 5, 5, 11], [206, 126, 4, 4, 12], [160, 135, 6, 5, 13], [184, 145, 8, 6, 14], [112, 154, 6, 5, 15], [150, 168, 8, 6, 16], [186, 156, 5, 4, 17], [222, 164, 9, 8, 18], [158, 179, 7, 5, 19], [252, 178, 8, 7, 20], [36, 152, 9, 7, 21]]) a_piedra(R, x, y, w, hh, k, 0.35);
    for (let k = 0; k < 90; k++) { const x = a_h(k, 1, 217) * 320, y = 122 + a_h(k, 2, 217) * 56, q = a_enCurso(y); if (q && Math.abs(x - q[0]) < q[1] + 5 || y < a_lomaM(x) + 4) continue; const c = [hex('#fff4f0'), hex('#ffd84a'), hex('#f08ab0'), hex('#b48ce8')][k % 4]; R.pset(x, y, c); R.pset(x + 1, y, c); R.pset(x, y - 1, c); R.pset(x + 1, y - 1, k % 4 === 1 ? c : hex('#ffe070')); R.pset(x, y + 1, A_VERDE[0]); }
  });
  // el agua que corre: vetas claras que bajan, espuma en los saltos y destellos del amanecer en la poza
  for (let y = 88; y < 180; y++) { const q = y < 98 ? [214.5, 2.2] : a_enCurso(y); if (!q) continue; const [cx, hw] = q, sal = y < 131; for (let x = Math.ceil(cx - hw); x <= cx + hw; x++) { const e = (x - cx) / hw, v = sal ? ((y - t * 24 + a_h(Math.round(e * 6), 1, 218) * 17) % 7 + 7) % 7 < 2.6 : Math.sin(y * 1.3 + x * 0.16 + Math.sin(x * 0.07 + t) * 2 - t * 2.4) > 0.78; let c = Math.abs(e) > 0.84 ? 1 : v ? (sal ? 5 : 4) : sal ? 3 : 2 + (a_vn(x * 0.09 - t * 0.5, y * 0.24, 219) > 0.6 ? 1 : 0); let col = A_AGUA[c]; if (!sal && y > 138 && y < 158) { const s = Math.sin(y * 1.1 - t * 1.4 + x * 0.05); if (Math.abs(x - 136 - s * 5) < 8 && s > -0.2) col = a_mz(col, hex('#ffe9b8'), 0.65); } R.pset(x, y, col); } }
  for (const [x, y, w] of [[213, 99, 4], [198, 118, 6], [181, 132, 8]]) for (let k = 0; k < 7; k++) { const u = (t * 1.4 + k / 7) % 1; R.pset(x + (k - 3) * w * 0.32 + Math.sin(k * 3) * u * 2, y - Math.sin(u * Math.PI) * 4, u < 0.5 ? A_AGUA[6] : A_AGUA[4]); }
  for (let k = 0; k < 2; k++) { const u = (t * 0.45 + k * 0.5) % 1, r = 4 + u * 13; for (let a = 0; a < 6.28; a += 0.12) if (a_b(Math.round(a * 9), k) > u * 0.8) R.pset(150 + Math.cos(a) * r, 144 + Math.sin(a) * r * 0.24, A_AGUA[4]); }
  for (const [x, y, L, k] of [[192, 112, 13, 1], [246, 122, 15, 2], [270, 126, 13, 3], [224, 118, 10, 4], [112, 146, 10, 5]]) a_helecho(R, x, y, L, t, k);
  for (let k = 0; k < 26; k++) { const x = Math.round(a_h(k, 4, 217) * 320), y = Math.round(128 + a_h(k, 5, 217) * 50), q = a_enCurso(y); if (Math.abs(x - q[0]) < q[1] + 6 || (x > 84 && x < 122 && y > 140 && y < 170)) continue; a_mata(R, x, y, 4 + (y - 120) * 0.08, t); }
  a_mariposa(R, 70, 130, t, hex('#ff9a4a'), 1); a_mariposa(R, 256, 136, t, hex('#8ac8ff'), 4);
  // los haces de luz del amanecer
  for (let y = 60; y < 150; y++) for (let x = 0; x < 200; x++) { const a = Math.atan2(y - 82, x - 60), s = Math.sin(a * 13 + t * 0.12) + Math.sin(a * 7 - t * 0.09); if (a > 0.1 && a < 1.6 && s > 1.0 && a_b(x, y) < 0.8 - (y - 60) / 80) R.pset(x, y, a_mz(R.pget(x, y), hex('#fff0c0'), 0.2)); }
  a_sueno(R, t, o.sueno ?? 0);
  return { suelo: 160, grieta: [214, 92], poza: [150, 144], libre: [56, 118], sol: [60, 82] };
}

// de cerca: la peña llena el cuadro, el chorro sale de la grieta y cae a la poza
function a_manantialC(R, t, o) {
  const g = a_lamina(R, 'manC', (g) => {
    const RA = a_r('#3c4048', '#5e626c', '#7c8088', '#9ca0a4', '#c4c6c4');
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const calma = x > 270 && y < 48 || y < 21 && x < 176; a_roca(g, x, y, { ex: 34, ey: 21, k: 41, ra: RA, calma, cap: 1 }); const i = y * 320 + x, n = a_vn(x * 0.05, y * 0.08, 221) + (g.ny[i] < -0.2 ? 0.16 : 0); if (n > 0.66) { g.a[i] = A_VERDE[a_cl((a_h(x, y, 222) > 0.72 ? 3 : 2) - (a_vn(x * 0.05, y * 0.08 + 0.1, 221) + 0.02 > n ? 0 : 1), 0, 4)]; g.ny[i] *= 0.6; } }
    a_pega(R, g, 0, 40, 319, 179, () => {
      // la grieta por dentro, en sombra, con cantos claros
      const G = [[150, 40], [160, 46], [173, 44], [186, 52], [183, 64], [188, 72], [160, 74], [152, 66], [155, 54]]; R.poligono(G.map(([x, y]) => [x + (x - 169) * 0.12, y + (y - 59) * 0.12]), RA[4]); R.poligono(G, hex('#161c26')); for (let y = 44; y < 72; y++) for (let x = 152; x < 188; x++) if (R.pget(x, y) === hex('#161c26') && a_vn(x * 0.2, y * 0.2, 224) > 0.6) R.pset(x, y, hex('#263040')); R.linea(150, 42, 128, 20, hex('#2a2e38')); R.linea(151, 42, 129, 20, RA[4]); R.linea(186, 54, 214, 40, hex('#2a2e38')); R.linea(186, 55, 214, 41, RA[4]); R.linea(184, 72, 198, 92, hex('#2a2e38'));
      // el suelo de la orilla: hierba y losas, con la poza a la derecha
      for (let x = 0; x < 320; x++) { const c = 146 + Math.round(Math.sin(x * 0.05) * 2 + (a_vn(x * 0.2, 1, 225) - 0.5) * 3); for (let y = c; y < 180; y++) if (y < c + 2) R.pset(x, y, A_VERDE[4]); else a_hierba(R, x, y, 0.8); }
      for (let y = 132; y < 180; y++) for (let x = 112; x < 272; x++) { const d = Math.hypot((x - 192) / 76, (y - 158) / 21) + (a_vn(x * 0.12, y * 0.12, 226) - 0.5) * 0.12; if (d < 1.07) R.pset(x, y, d > 1 ? hex('#2a3428') : A_AGUA[1]); }
      for (const [x, y, w, hh, k] of [[124, 150, 13, 11, 31], [146, 142, 11, 9, 32], [262, 150, 17, 15, 33], [236, 141, 12, 10, 34], [276, 168, 15, 12, 35], [246, 179, 13, 8, 36], [130, 178, 10, 6, 37], [34, 156, 17, 13, 38], [6, 166, 14, 12, 39]]) a_piedra(R, x, y, w, hh, k, 0.45, RA);
    }, { ny: -0.35, cap: 2 });
  });
  a_ilumina(R, g, [0.62, 0.7, 0.76], [{ x: 40, y: 6, z: 110, r: 230, f: 0.5, c: [1.2, 0.98, 0.66], todo: true }]);
  // el chorro: hebras que caen deprisa, abiertas abajo
  for (let y = 58; y < 152; y++) { const u = (y - 58) / 94, hw = 6 + u * 5.5 + Math.sin(y * 0.3 - t * 6) * 0.6, cx = 169 + u * 10 * (1 - u * 0.4); for (let x = Math.ceil(cx - hw); x <= cx + hw; x++) { const e = (x - cx) / hw, k = Math.round(e * 9), z = ((y - t * (62 + (k & 3) * 9) + a_h(k, 1, 230) * 40) % 21 + 21) % 21; if (Math.abs(e) > 0.9 && z > 11) continue; R.pset(x, y, A_AGUA[Math.abs(e) > 0.85 ? 3 : z < 5 ? 6 : z < 9 ? 5 : k % 3 === 0 ? 3 : 4]); } }
  // la poza: fondo de cantos que se adivina, ondas que salen del chorro y espuma
  for (let y = 134; y < 180; y++) for (let x = 112; x < 272; x++) { const i = y * 320 + x, d = Math.hypot((x - 192) / 76, (y - 158) / 21) + (a_vn(x * 0.12, y * 0.12, 226) - 0.5) * 0.12; if (d >= 1 || g.a[i] !== A_AGUA[1]) continue; const r = Math.hypot(x - 177, (y - 151) * 3), w = Math.sin(r * 0.42 - t * 6) * Math.exp(-r * 0.018), f = a_h(Math.floor(x / 7 + (Math.floor(y / 3) % 2) * 0.5 + w), Math.floor(y / 3), 231); let c = d > 0.9 ? 1 : f > 0.72 ? 3 : f < 0.3 ? 1 : 2; if (w > 0.34) c = 5; else if (w > 0.16) c = 4; else if (w < -0.3) c = 1; const s = Math.sin(x * 0.11 + y * 0.9 - t * 1.6); if (s > 0.94 && x < 190) c = 5; R.pset(x, y, A_AGUA[c]); }
  for (let k = 0; k < 26; k++) { const u = (t * (1.1 + a_h(k, 1, 232) * 0.7) + a_h(k, 2, 232)) % 1, a = (a_h(k, 3, 232) - 0.5) * 2; R.pset(178 + a * (8 + u * 22), 151 - Math.sin(u * Math.PI) * (5 + a_h(k, 4, 232) * 11) + u * 3, u < 0.6 ? A_AGUA[6] : A_AGUA[4]); } for (let k = 0; k < 16; k++) { const a = k / 16 * 6.28, p = 1 + Math.sin(t * 7 + k * 2) * 0.12; R.disco(178 + Math.cos(a) * 13 * p, 152 + Math.sin(a) * 3 * p, 1.6, A_AGUA[k % 3 ? 6 : 5]); }
  // musgo que gotea, helechos que se mecen y rayos entre las hojas
  for (const [x, y, k] of [[138, 62, 0], [203, 70, 1], [214, 96, 2], [120, 88, 3]]) { const u = ((t * 0.8 + k * 0.27) % 1); R.pset(x, y + u * u * 56, A_AGUA[5]); R.pset(x, y - 1 + u * u * 56, A_AGUA[3]); }
  for (const [x, y, L, k] of [[132, 60, 22, 1], [208, 62, 20, 2], [222, 104, 24, 3], [110, 110, 22, 4], [256, 88, 20, 5], [60, 96, 18, 6], [302, 146, 26, 7], [18, 140, 26, 8]]) a_helecho(R, x, y, L, t, k);
  for (let k = 0; k < 14; k++) { const x = Math.round(a_h(k, 1, 233) * 320), y = 160 + Math.round(a_h(k, 2, 233) * 19); if (x > 78 && x < 285) continue; a_mata(R, x, y, 9, t); }
  for (let y = 0; y < 150; y++) for (let x = 0; x < 230; x++) { const p = x * 0.8 - y * 0.62, s = Math.sin(p * 0.075 + 0.6) + 0.35 * Math.sin(p * 0.19 + t * 0.2); if (s > 0.82 && a_b(x, y) < 0.55 - y * 0.0015 && ((R.pget(x, y) >> 8) & 255) > 80) R.pset(x, y, a_mz(R.pget(x, y), hex('#fff4c8'), 0.2)); }
  for (let k = 0; k < 14; k++) { const x = (a_h(k, 1, 234) * 230 + Math.sin(t * 0.7 + k) * 8), y = 20 + (a_h(k, 2, 234) * 120 + t * 3) % 120; if (Math.sin(t * 1.8 + k * 2) > 0) R.pset(x, y, hex('#fff8d8')); } a_mariposa(R, 74, 118, t, hex('#ffb04a'), 2);
  a_sueno(R, t, o.sueno ?? 0);
  return { suelo: 174, grieta: [170, 58], chorro: [176, 58, 150], poza: [192, 158], libre: [48, 112] };
}

const A_TIERRA = a_r('#4a2e20', '#6a4430', '#875a3c', '#a4724a', '#c4925e');

function a_milpaPlanta(R, x, y, H, t, k = 0) { const v = a_r('#2c5a2c', '#4a8638', '#74b048', '#a8d460'), d = (j) => Math.sin(t * 1.2 + x * 0.07 + k) * (j / H) ** 2 * 2.2; for (let j = 0; j < H; j++) { const X = x + d(j); R.pset(X, y - j, v[1]); R.pset(X + 1, y - j, v[2]); } for (let q = 0; q < Math.floor(H / 5); q++) { const j0 = 3 + q * 5, s = q % 2 ? 1 : -1, L = H * 0.36; for (let p = 0; p < L; p++) { const u = p / L, X = x + d(j0) + s * p, Y = y - j0 - Math.sin(u * 2.3) * L * 0.42; R.pset(X, Y, v[u < 0.6 ? 3 : 2]); R.pset(X, Y + 1, v[1]); } } if (H > 16) { const X = x + d(H); for (let q = -2; q <= 2; q++) R.linea(X, y - H, X + q * 1.6, y - H - 5 + Math.abs(q), hex('#e8c878')); const m = Math.round(H * 0.5), mx = x + 3 + d(m); R.rect(mx - 1, y - m - 5, mx + 2, y - m, v[0]); R.rect(mx, y - m - 4, mx + 1, y - m - 1, hex('#f8d048')); R.pset(mx, y - m - 6, hex('#c86a38')); } }

function a_semilla(R, t, o, cerca) {
  if (cerca) return a_semillaC(R, t, o);
  a_cieloTr(R, a_r('#3a86d0', '#58a0e0', '#7cbaec', '#a4d2f2', '#cce6f4', '#f4ecd0'), 0, 100, [216, 30, 46, hex('#fff8d8')]); R.disco(216, 30, 11, hex('#fff0a0')); R.disco(216, 30, 9, hex('#fffbe0'));
  a_nubes(R, t, a_r('#9ab8dc', '#e4f0fa', '#ffffff'), [[30, 40, 0.6, 1.2, 11], [160, 52, 0.55, 1, 12], [330, 46, 0.7, 1.5, 13], [70, 62, 1, 2.6, 14], [250, 66, 0.85, 2.2, 15]]); a_pajaros(R, t, 34, 11, 5, hex('#3a4a6a'));
  a_fijo(R, 'semM', () => {
    a_cordillera(R, (x) => 86 - 30 * Math.exp(-(((x - 84) / 40) ** 2)) - 14 * Math.exp(-(((x - 176) / 40) ** 2)) - 20 * Math.exp(-(((x - 292) / 44) ** 2)) + (a_vn(x * 0.12, 1, 240) - 0.5) * 8, 108, a_r('#5a7aa8', '#6e90ba', '#92acca', '#c8d8e4'), 241, 5); a_cordillera(R, (x) => 98 - 7 * Math.sin(x * 0.028 + 1) + (a_vn(x * 0.17, 2, 242) - 0.5) * 4, 112, a_r('#4a7a50', '#5c9058', '#78a862', '#a0c87a'), 243);
    // el campo: surcos que van al punto de fuga (250, 92), con lomo claro, sombra y terrones
    for (let y = 106; y < 180; y++) for (let x = 0; x < 320; x++) { const p = (y - 92), u = (x - 250) / p * 10, f = u / 4.4, k = Math.floor(f), w = f - k, r = a_h(x, y, 244), te = a_vn(x * 0.3, y * 0.4, 245), l = Math.sin(w * Math.PI * 2 + 0.6); let q = l > 0.45 ? 3 : l > -0.35 ? 2 : 1; if (l > 0.86) q = 4; if (te > 0.72) q++; else if (te < 0.2) q--; if (r > 0.97) q++; if (l < -0.85) q = 0; R.pset(x, y, A_TIERRA[a_cl(q, 0, 4)]); }
    for (let x = 0; x < 320; x++) { const c = 105 + Math.round(Math.sin(x * 0.3)); for (let y = c - 1; y < 109; y++) R.pset(x, y, A_VERDE[(x + y) % 3 + 1]); }
    // la choza de adobe y paja, el granero y la cerca
    R.rect(28, 92, 62, 118, A_K); for (let y = 93; y < 118; y++) for (let x = 29; x < 62; x++) R.pset(x, y, (y - 93) % 5 === 0 || (x + (Math.floor((y - 93) / 5) % 2) * 5) % 10 === 0 ? hex('#a87850') : x < 34 ? hex('#e8c49a') : a_h(x, y, 246) > 0.88 ? hex('#b88a60') : hex('#d0a478')); R.rect(41, 101, 50, 118, A_K); R.rect(42, 102, 49, 118, hex('#4a2e24')); for (let y = 0; y < 19; y++) { const hw = 4 + y * 1.12; for (let x = Math.round(45 - hw); x <= 45 + hw; x++) R.pset(x, 76 + y, y === 18 || Math.abs(x - 45) > hw - 1 ? hex('#5a4024') : (x * 3 + y * 5) % 7 === 0 ? hex('#8a6a34') : x < 42 ? hex('#e4c070') : hex('#c8a052')); }
    for (let x = 68; x < 122; x += 8) { R.rect(x, 104, x + 1, 115, A_MAD[1]); R.pset(x, 104, A_MAD[4]); } R.rect(66, 107, 122, 107, A_MAD[3]); R.rect(66, 111, 122, 111, A_MAD[2]);
    R.disco(20, 114, 5, A_K); R.disco(20, 114, 4, hex('#c07a4c')); R.rect(17, 107, 23, 109, A_K); R.rect(18, 108, 22, 108, hex('#e0a070'));
  });
  for (const [x, y, H] of [[186, 112, 12], [194, 112, 13], [202, 113, 12], [210, 112, 14], [218, 113, 13], [226, 112, 12], [260, 113, 13], [268, 112, 14], [276, 113, 13], [284, 113, 15], [292, 112, 13], [300, 113, 14], [308, 113, 15], [316, 112, 14]]) a_milpaPlanta(R, x, y, H, t);
  // los brotes que ya asoman en los surcos de la derecha y las plantas grandes de primer término
  for (let f = 0; f < 5; f++) for (let k = 0; k < 6; k++) { const y = 122 + f * 13, x = 236 + (k - 1) * (9 + f * 5) - f * 7 + 14; if (x < 214 + f * 4 || x > 316) continue; const v = Math.sin(t * 2 + x) * 0.6, s = 2 + f; for (let j = 0; j < s; j++) { R.pset(x + v * j / s, y - j, A_VERDE[1]); R.pset(x - j - 1 + v, y - s - j * 0.5, A_VERDE[3]); R.pset(x + j + 1 + v, y - s - j * 0.5, A_VERDE[4]); } }
  // la cesta de semillas y un par de pajarillos que picotean
  for (let y = 0; y < 9; y++) for (let x = -8 + (y >> 2); x <= 8 - (y >> 2); x++) R.pset(74 + x, 153 + y, y === 8 || Math.abs(x) === 8 - (y >> 2) ? A_K : (x + y) % 3 === 0 ? hex('#8a6030') : y === 0 ? hex('#e8c888') : hex('#c49450')); for (let x = -6; x <= 6; x++) { const al = Math.round(2 + Math.sqrt(36 - x * x) * 0.4); for (let j = 0; j < al; j++) R.pset(74 + x, 152 - j, (x + j) % 2 ? hex('#f8d048') : hex('#e0a830')); }
  for (const [x, y, k] of [[178, 150, 0], [192, 168, 1.6]]) { const pi = Math.sin(t * 5 + k) > 0.3 ? 2 : 0, s = Math.sin(t * 0.7 + k) > 0 ? 1 : -1; R.rect(x - 2, y - 4, x + 2, y - 2, hex('#5a4a5a')); R.rect(x - 2, y - 2, x + 1, y - 2, hex('#d8a888')); R.rect(x + s * 2 - 1, y - 6 + pi, x + s * 2 + 1, y - 4 + pi, hex('#4a3a4a')); R.pset(x + s * 4, y - 5 + pi, hex('#f0b040')); R.pset(x - s * 3, y - 4, hex('#4a3a4a')); R.pset(x - 1, y - 1, A_K); R.pset(x + 1, y - 1, A_K); R.rect(x - 3, y, x + 3, y, A_TIERRA[0]); }
  for (let k = 0; k < 4; k++) { const u = (t * 0.16 + k / 4) % 1; a_halo(R, 45 + Math.sin(u * 5 + k) * 3 + u * 9, 74 - u * 34, 2.5 + u * 5, [90, 90, 96], 1.1 * (1 - u)); }
  a_mariposa(R, 236, 140, t, hex('#ffffff'), 2); a_sueno(R, t, o.sueno ?? 0);
  return { suelo: 160, cesta: [74, 152], libre: [88, 172], sol: [216, 30], surcos: true };
}

// la tierra en corte: arriba el campo, abajo las capas, y la semilla que echa raíz y sale a la luz
function a_semillaC(R, t, o) {
  const br = a_cl(o.brote ?? 0); a_cieloTr(R, a_r('#4a94d8', '#6cb0e6', '#94caee', '#c0e0f2', '#eaf0dc'), 0, 74, [232, 34, 44, hex('#fff8d8')]); R.disco(232, 34, 9, hex('#fff0a0')); R.disco(232, 34, 7, hex('#fffbe0')); a_nubes(R, t, a_r('#9ab8dc', '#e4f0fa', '#ffffff'), [[20, 34, 0.55, 1.2, 21], [190, 48, 0.6, 1.5, 22], [330, 42, 0.8, 2.2, 23]]); a_pajaros(R, t, 28, 10, 4, hex('#3a4a6a'));
  const S0 = (x) => 84 + Math.round(Math.sin(x * 0.11) * 1.4 + (a_vn(x * 0.3, 1, 250) - 0.5) * 2);
  a_fijo(R, 'semC', () => {
    a_cordillera(R, (x) => 60 - 14 * Math.exp(-(((x - 66) / 36) ** 2)) - 18 * Math.exp(-(((x - 150) / 40) ** 2)) + (a_vn(x * 0.13, 1, 251) - 0.5) * 6, 84, a_r('#5a7aa8', '#6e90ba', '#92acca', '#c8d8e4'), 252, 4); a_cordillera(R, (x) => 70 + 3 * Math.sin(x * 0.04) + (a_vn(x * 0.2, 2, 253) - 0.5) * 3, 88, a_r('#4a7a50', '#5c9058', '#78a862', '#a0c87a'), 254);
    const CA = [a_r('#2e1e18', '#46301f', '#5a3e28', '#70502f', '#8a663c'), a_r('#4a2a1c', '#6a4028', '#855434', '#a06a42', '#bc8452'), a_r('#4e3426', '#765038', '#94684a', '#b0825e', '#cca078'), a_r('#443c40', '#645a5c', '#847876', '#a49690', '#c6b8ac')];
    for (let x = 0; x < 320; x++) { const s = S0(x), l1 = s + 15 + a_vn(x * 0.05, 1, 255) * 5, l2 = 132 + a_vn(x * 0.04, 2, 255) * 12, l3 = 164 + a_vn(x * 0.05, 3, 255) * 9; for (let y = s; y < 180; y++) { const c = y < l1 ? 0 : y < l2 ? 1 : y < l3 ? 2 : 3, ra = CA[c], n = a_vn(x * 0.17, y * 0.24, 256 + c), r = a_h(x, y, 257), bo = Math.min(Math.abs(y - l1), Math.abs(y - l2), Math.abs(y - l3)); let q = n > 0.64 ? 3 : n < 0.32 ? 1 : 2; if (r > 0.94) q++; else if (r < 0.06) q--; if (bo < 0.7) q = 0; else if (bo < 1.7) q = 4; R.pset(x, y, ra[a_cl(q, 0, 4)]); if (y < s + 2) R.pset(x, y, A_TIERRA[3]); } }
    // piedras enterradas, bolsas de grava y raíces viejas de la hierba
    for (const [x, y, w, hh, k] of [[36, 122, 13, 11, 1], [88, 150, 10, 8, 2], [232, 116, 9, 7, 3], [276, 146, 16, 13, 4], [214, 170, 14, 9, 5], [118, 176, 11, 7, 6], [20, 172, 15, 10, 7], [306, 112, 9, 8, 8], [66, 104, 5, 4, 9], [250, 176, 8, 6, 10]]) { R.poligono([[x - w - 1, y - hh * 0.4], [x - w * 0.5, y - hh - 1], [x + w * 0.6, y - hh], [x + w + 1, y - hh * 0.4], [x + w * 0.7, y + 1], [x - w * 0.7, y + 2]], A_K); R.poligono([[x - w, y - hh * 0.4], [x - w * 0.5, y - hh], [x + w * 0.6, y - hh + 1], [x + w, y - hh * 0.4], [x + w * 0.6, y], [x - w * 0.6, y + 1]], (X, Y) => a_r('#6c6468', '#8a8284', '#aaa2a0', '#ccc4bc')[a_cl(Math.floor(2.4 - (Y - y + hh * 0.6) / hh * 1.6 - (X - x) / w * 0.8 + a_h(X >> 1, Y >> 1, k) * 0.9), 0, 3)]); }
    for (let k = 0; k < 40; k++) { const x0 = Math.round(a_h(k, 1, 258) * 320); if (Math.abs(x0 - 160) < 16) continue; let x = x0, y = S0(x0) + 2; for (let j = 0; j < 5 + a_h(k, 2, 258) * 10; j++) { R.pset(x, y, j % 3 ? hex('#c8a878') : hex('#a48458')); y++; x += a_h(k, j, 259) > 0.66 ? 1 : a_h(k, j, 259) < 0.33 ? -1 : 0; } }
    // la madriguera con su despensa
    R.disco(292, 100, 0.1, A_K); for (let y = 158; y < 172; y++) for (let x = 146; x < 178; x++) if (Math.hypot((x - 162) / 15, (y - 165) / 6) < 1 && false) R.pset(x, y, A_K);
  });
  for (let x = 2; x < 320; x += 7) { if (Math.abs(x - 160) < 9 || (x > 82 && x < 116 && x % 2)) continue; a_mata(R, x, S0(x) + 1, 4 + a_h(x, 1, 260) * 3, t, A_VERDE, 5); } for (const x of [22, 40, 204, 222, 252, 270, 304]) a_milpaPlanta(R, x, S0(x), 22 + a_h(x, 2, 260) * 8, t);
  // las lombrices, que avanzan ondulando dentro de su túnel
  for (const [x0, y0, L, k, v] of [[62, 140, 17, 0, 1], [238, 134, 15, 2, -1], [100, 112, 11, 4, 1]]) { for (let j = -5; j < L + 6; j++) { const y = y0 + Math.sin(j * 0.45 + k) * 2.4; R.rect(x0 + j, y - 2, x0 + j, y + 2, hex('#35201a')); } const u = Math.sin(t * 0.7 + k) * 4; for (let j = 0; j < L; j++) { const X = x0 + j + u, y = y0 + Math.sin((X - x0) * 0.45 + k) * 2.4, a = Math.sin(j * 1.1 - t * 5 * v) > 0.4; R.rect(X, y - 1, X, y + 1, a ? hex('#f0a8a0') : hex('#d87c78')); R.pset(X, y - 1, hex('#ffccc0')); if (j === Math.round(L * 0.6)) R.rect(X, y - 1, X + 1, y + 1, hex('#b85c60')); } }
  // el agua de lluvia que baja entre los granos, hacia la semilla
  for (let k = 0; k < 16; k++) { const u = (t * 0.18 + a_h(k, 1, 261)) % 1, x = 116 + a_h(k, 2, 261) * 88 + Math.sin(u * 9 + k) * 3, y = 90 + u * 62; R.pset(x, y, hex('#8cd0f0')); R.pset(x, y - 1, hex('#4a90c0')); }
  // LA SEMILLA y su planta
  const sx = 160, sy = 126, ra = a_tr(br, 0.05, 0.55), ta = a_tr(br, 0.22, 0.62), ho = a_tr(br, 0.6, 1), v = a_r('#2c5a2c', '#4a8638', '#74b048', '#a8d460', '#d8f090'), late = 0.5 + 0.5 * Math.sin(t * 2.6);
  for (let j = -15; j <= 13; j++) for (let i = -17; i <= 17; i++) { const d = Math.hypot(i / 16, j / 12.5); if (d < 1 && d > 0.55) { const c = R.pget(sx + i, sy + j); if (a_b(sx + i, sy + j) < (1 - d) * 2 * (0.7 + late * 0.4)) R.pset(sx + i, sy + j, a_mz(c, hex('#ffd890'), 0.45)); } else if (d <= 0.55) R.pset(sx + i, sy + j, a_mz(R.pget(sx + i, sy + j), hex('#ffe0a0'), 0.4)); }
  const raiz = (x, y, a, L, w, k) => { for (let j = 0; j < L; j++) { x += Math.cos(a) * 0.9 + Math.sin(j * 0.35 + k) * 0.35; y += Math.sin(a) * 0.9; const f = 1 - j / L, q = Math.max(0, Math.round(w * f)); R.rect(x - q - 1, y, x + q + 1, y, hex('#4a3020')); R.rect(x - q, y, x + q, y, hex('#f4e4c0')); R.pset(x + q, y, hex('#d0b488')); if (j % 6 === 5 && L > 14) { const s = (j / 6) % 2 < 1 ? 1 : -1; for (let z = 1; z < 5 * f + 1; z++) R.pset(x + s * (q + z), y + z * 0.6, hex('#e4cc9c')); } } };
  if (ra > 0) { raiz(sx, sy + 5, Math.PI / 2, 46 * ra, 1.6, 0); if (ra > 0.3) { raiz(sx - 3, sy + 4, 2.4, 34 * (ra - 0.3) / 0.7, 1, 1); raiz(sx + 3, sy + 4, 0.72, 34 * (ra - 0.3) / 0.7, 1, 2.4); } if (ra > 0.55) { raiz(sx - 4, sy + 2, 2.9, 24 * (ra - 0.55) / 0.45, 0.6, 3); raiz(sx + 4, sy + 2, 0.25, 24 * (ra - 0.55) / 0.45, 0.6, 5); } }
  const alt = ta * 48 + ho * 26, sup = S0(sx) - (sy - 6), vi = (j) => (j > 42 ? Math.sin(t * 1.4) * ((j - 42) / 30) ** 2 * 1.8 : 0);
  if (ta > 0) { for (let j = 0; j < alt; j++) { const X = sx + Math.sin(j * 0.09) * 1.2 + vi(j), Y = sy - 6 - j, w = j < alt - 3 ? 1 : 0, cla = j < 38 ? hex('#e8f0b0') : null; R.rect(X - w - 1, Y, X + w + 2, Y, j < 38 ? hex('#4a3020') : v[0]); R.rect(X - w, Y, X + w + 1, Y, cla ?? v[2]); R.pset(X - w, Y, v[4]); R.pset(X + w + 1, Y, v[1]); }
    if (ta > 0.8 && ho <= 0.02) R.disco(sx + 1, sy - 6 - alt, 2.4, v[3]); if (ta > 0.9) for (let k = 0; k < 9; k++) R.disco(sx + (k - 4) * 2.6 + (k > 4 ? 2 : -1), 84 - (k % 3 === 0 ? 1 : 0), 1.7, A_TIERRA[1 + (k % 3)]); }
  if (ho > 0) for (const [j0, s, L, ca] of [[46, -1, 25, 0.95], [50, 1, 28, 1], [58, -1, 24, 1.15], [64, 1, 22, 1.25], [71, -1, 14, 1.7], [73, 1, 13, 1.8]]) { if (j0 > alt) continue; const l = L * a_cl(ho * 1.25 - (j0 - 46) * 0.008), bx = sx + vi(j0) + s, by = sy - 6 - j0; for (let p = 0; p < l; p++) { const u = p / L, X = bx + s * p, Y = by - Math.sin(Math.min(1, u * 1.05) * 2.45) * L * 0.42 * ca + Math.sin(t * 1.6 + j0) * u * 1.3, w = 2.7 * Math.sin(Math.min(1, u + 0.18) * Math.PI) + 0.5; for (let z = -Math.round(w) - 1; z <= Math.round(w) + 1; z++) R.pset(X, Y + z, Math.abs(z) > w ? v[0] : z === 0 ? v[4] : z < 0 ? v[3] : v[2]); } }
  if (ho > 0.92) for (let q = -2; q <= 2; q++) R.linea(sx + vi(74), sy - 6 - alt, sx + vi(74) + q * 2.4, sy - 13 - alt + Math.abs(q) * 2, hex('#f0d080'));
  // el grano de maíz, dorado, con su punta clara
  R.poligono([[sx - 7, sy - 2], [sx - 5, sy - 7], [sx + 5, sy - 7], [sx + 7, sy - 2], [sx + 4, sy + 5], [sx, sy + 8], [sx - 4, sy + 5]], A_K); R.poligono([[sx - 6, sy - 2], [sx - 4, sy - 6], [sx + 4, sy - 6], [sx + 6, sy - 2], [sx + 3, sy + 4], [sx, sy + 7], [sx - 3, sy + 4]], hex('#f8c838')); R.poligono([[sx - 3, sy + 1], [sx + 3, sy + 1], [sx, sy + 7]], hex('#fff0c4')); R.rect(sx - 4, sy - 5, sx - 1, sy - 4, hex('#fff2a0')); R.linea(sx + 5, sy - 2, sx + 3, sy + 3, hex('#d08a24')); if (br > 0.05) R.linea(sx, sy - 6, sx + 1, sy - 2, hex('#9a6018'));
  a_sueno(R, t, o.sueno ?? 0);
  return { suelo: 84, semilla: [160, 126], puntaPlanta: [160, Math.round(sy - 6 - alt)], sale: 0.6, libre: [70, 126], sol: [232, 34] };
}

// las cinco horas del cielo (tarde, ocaso, noche, alba, mañana): se mezclan según dia
const A_HORAS = [[0, a_r('#4a78c0', '#7898cc', '#b0b0d0', '#f0c8a8', '#ffdc98')], [0.32, a_r('#3a3a78', '#7a4a8a', '#c85a78', '#f4884c', '#ffc860')], [0.45, a_r('#0e1230', '#151c44', '#1e2858', '#2a3568', '#3a4478')], [0.57, a_r('#0e1230', '#151c44', '#1e2858', '#2a3568', '#3a4478')], [0.7, a_r('#3c4a90', '#7a6aac', '#d88aa4', '#ffb27c', '#ffe09c')], [1, a_r('#3a86d0', '#64a8e2', '#94c8ee', '#c8e2f0', '#fff0cc')]];

const a_hora = (d) => { let k = 0; while (k < A_HORAS.length - 2 && d > A_HORAS[k + 1][0]) k++; const [a, ra] = A_HORAS[k], [b, rb] = A_HORAS[k + 1], u = a_cl((d - a) / (b - a)); return ra.map((c, i) => a_mz(c, rb[i], u)); };

function a_ocaso(R, t, o, cerca) {
  const d = a_cl(o.dia ?? 0.2); if (cerca) return a_ocasoC(R, t, o, d);
  // el sol baja por la izquierda del centro (0–0,4) y vuelve a salir por la derecha (0,6–1), sin entrar en la zona de Atom
  const hor = 104, sol = d < 0.42 ? [126 - d * 90, 46 + (d / 0.4) ** 1.1 * 70] : d > 0.58 ? [212 + (d - 0.6) * 70, 116 - ((d - 0.6) / 0.4) ** 0.85 * 62] : null, no = a_tr(d, 0.34, 0.45) * (1 - a_tr(d, 0.57, 0.68)), H = a_hora(d);
  a_cieloTr(R, H, 0, hor, sol && [sol[0], Math.min(sol[1], hor + 4), 86, d < 0.5 ? hex('#ffb050') : hex('#ffdc90')]);
  // la noche: las estrellas giran en torno a un punto fijo, con su estela
  if (no > 0.02) { const gi = (d - 0.4) * 2.6 + t * 0.02; for (let k = 0; k < 130; k++) { const r = 14 + a_h(k, 1, 270) * 190, a = a_h(k, 2, 270) * 6.28 + gi, br = a_h(k, 3, 270); for (let q = 0; q < (br > 0.8 ? 5 : 2); q++) { const x = 166 + Math.cos(a - q * 0.012) * r, y = 34 + Math.sin(a - q * 0.012) * r * 0.8; if (y > hor - 4 || y < 0 || a_h(k, 4, 270) > no) continue; R.pset(x, y, q ? hex('#4a5890') : Math.sin(t * 2.4 + k) > 0.2 || br > 0.8 ? hex('#fff6dc') : hex('#9cb0e4')); if (!q && br > 0.93) { R.pset(x + 1, y, hex('#b8c8f0')); R.pset(x - 1, y, hex('#b8c8f0')); R.pset(x, y - 1, hex('#b8c8f0')); R.pset(x, y + 1, hex('#b8c8f0')); } } } }
  if (sol && sol[1] < hor + 14) { R.disco(sol[0], sol[1], 14, a_mz(hex('#ff8a3a'), hex('#ffe08a'), d < 0.5 ? 0.3 : 0.9)); R.disco(sol[0], sol[1], 12.4, d < 0.5 ? hex('#ffd070') : hex('#fff2b0')); R.disco(sol[0] - 1.5, sol[1] - 2, 9, d < 0.5 ? hex('#ffe69c') : hex('#fffbe0')); }
  const luz = Math.max(0.32, 1 - no * 0.68), cs = [a_mz(H[1], H[2], 0.35), a_mz(H[3], H[2], 0.45), a_mz(H[4], H[3], 0.25)]; a_nubes(R, t + d * 9, cs, [[10, 32, 0.55, 1.2, 31], [150, 26, 0.5, 1, 32], [290, 58, 0.6, 1.5, 33], [60, 66, 1.05, 2.4, 34], [230, 76, 0.9, 2.1, 35]]); if (no < 0.5) a_pajaros(R, t, 52, 10, 7, a_mz(H[0], A_K, 0.6));
  // el paisaje, con la luz de cada hora
  const col = d < 0.5 ? [1.12, 0.86, 0.78] : [1.05, 0.98, 0.9], T = [col[0] + (0.42 - col[0]) * no, col[1] + (0.5 - col[1]) * no, col[2] + (0.86 - col[2]) * no], va = (c) => ((255 << 24) | (Math.min(255, ((c >> 16) & 255) * T[2]) << 16) | (Math.min(255, ((c >> 8) & 255) * T[1]) << 8) | Math.min(255, (c & 255) * T[0])) >>> 0;
  let b = A_FIJO.get('ocaF'); if (!b) { b = R.nuevo().fill(A_NADA); A_FIJO.set('ocaF', b); const p = R.usar(b); try {
    a_cordillera(R, (x) => 98 - 20 * Math.exp(-(((x - 36) / 40) ** 2)) - 13 * Math.exp(-(((x - 282) / 46) ** 2)) - 5 * Math.exp(-(((x - 160) / 50) ** 2)) + (a_vn(x * 0.13, 1, 271) - 0.5) * 5, 108, a_r('#5c5a86', '#726e9a', '#8e88b0', '#c0b0c8'), 287);
    a_cordillera(R, (x) => 105 - 13 * Math.exp(-(((x - 4) / 44) ** 2)) - 15 * Math.exp(-(((x - 316) / 52) ** 2)) + (a_vn(x * 0.2, 2, 273) - 0.5) * 2, 114, a_r('#3e5a5a', '#507266', '#6a8c70', '#94ac80'), 274);
    for (let y = 106; y < 146; y++) for (let x = 0; x < 320; x++) { const bo = 18 + (146 - y) * 0.9 * (y < 126 ? 0.3 : 1) + (a_vn(y * 0.3, 1, 275) - 0.5) * 9; if (x > bo && x < 319 - bo * 0.8) R.pset(x, y, 0x00000002); else a_hierba(R, x, y, 0.3, A_VERDE, 276); }
    for (let x = 0; x < 320; x++) { const c = 142 + Math.round(Math.sin(x * 0.03 + 1) * 4 + (a_vn(x * 0.1, 1, 277) - 0.5) * 3); for (let y = c; y < 180; y++) if (y < c + 1) R.pset(x, y, A_VERDE[4]); else a_hierba(R, x, y, 0.75, A_VERDE, 278); }
    for (let y = 150; y < 180; y++) { const u = (y - 150) / 30, cx = 176 + Math.sin(u * 2.4) * 22, hw = 5 + u * 13; for (let x = Math.round(cx - hw); x <= cx + hw; x++) R.pset(x, y, Math.abs(x - cx) > hw - 1.4 ? A_TIERRA[1] : a_h(x, y, 279) > 0.85 ? A_TIERRA[4] : a_vn(x * 0.2, y * 0.4, 280) > 0.6 ? A_TIERRA[2] : A_TIERRA[3]); }
    for (const [x, y, w, hh, k] of [[52, 158, 10, 8, 1], [66, 160, 6, 5, 2], [246, 168, 12, 10, 3], [210, 156, 5, 4, 4], [138, 176, 7, 5, 5]]) a_piedra(R, x, y, w, hh, k, 0.35);
    for (let k = 0; k < 60; k++) { const x = a_h(k, 1, 281) * 320, y = 152 + a_h(k, 2, 281) * 27; if (Math.abs(x - 180) < 26) continue; const c = [hex('#ffe8f0'), hex('#ffd04a'), hex('#e87aa0')][k % 3]; R.rect(x, y - 1, x + 1, y, c); R.pset(x, y + 1, A_VERDE[0]); }
  } finally { R.usar(p); } }
  const B = R.buf; for (let y = 76; y < 180; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x, c = b[i]; if (c === A_NADA) continue; if (c === 0x00000002) { // el lago: devuelve el cielo al revés, con ondas y la senda del sol
      const w = Math.sin(y * 1.1 - t * 1.5 + Math.sin(x * 0.05 + t * 0.4) * 2), sy = a_cl(Math.round(hor - 2 - (y - 106) * 2.1 + w), 0, hor - 2); let q = B[sy * 320 + a_cl(x + Math.round(w * 2), 0, 319)]; q = a_mz(q, hex('#1e3a5c'), 0.24); if (w > 0.8 && a_h(x >> 3, y, 282) > 0.35) q = a_mz(q, H[4], 0.4); if (sol && sol[1] < hor + 16) { const an = 5 + (y - 106) * 0.42; if (Math.abs(x - sol[0] - w * 4) < an * (0.6 + 0.4 * Math.sin(y * 2.3 + t * 3))) q = a_mz(q, hex('#fff0b0'), 0.72 * a_cl((hor + 16 - sol[1]) / 16, 0.12, 1)); } B[i] = q; } else B[i] = va(c); }
  // los juncos y las aves del lago, el árbol grande de la derecha y las matas, todo a la luz de la hora
  const J = A_VERDE.map(va); for (let k = 0; k < 16; k++) { const x = k < 9 ? 24 + k * 4 : 268 + (k - 9) * 5, y = 146 + (k % 3), L = 12 + (k * 5) % 9, vi = Math.sin(t * 1.4 + k * 0.6) * 1.8; R.linea(x, y, x + vi, y - L, J[1]); if (k % 3 === 0) { R.rect(x + vi - 0.5, y - L - 4, x + vi + 0.5, y - L, va(hex('#8a5a38'))); } } for (const [x0, y, k] of [[132, 122, 0], [146, 125, 1]]) { const x = Math.round(x0 + Math.sin(t * 0.25 + k) * 9), c = va(hex('#f4ecd8')), n = va(hex('#4a4458')); R.rect(x - 3, y - 1, x + 3, y, c); R.pset(x - 4, y - 2, c); R.rect(x + 3, y - 4, x + 3, y - 1, c); R.rect(x + 3, y - 5, x + 4, y - 4, n); R.pset(x + 5, y - 4, va(hex('#f0a040'))); R.rect(x - 5, y + 1, x + 6, y + 1, H[4]); }
  const tr = va(hex('#5a3c2c')), trL = va(hex('#8a6244')), dx = Math.sin(t * 0.8) * 0.9; for (let y = 98; y < 164; y++) { const w = 3 + Math.max(0, (y - 150) / 4) + (y < 116 ? (116 - y) * 0.06 : 0); R.rect(284 - w, y, 284 + w, y, tr); R.rect(284 - w, y, 285 - w, y, trL); } R.linea(284, 112, 268, 98, tr); R.linea(284, 113, 268, 99, tr); R.linea(285, 108, 302, 92, tr); R.linea(285, 109, 302, 93, tr); const HO = [[266, 94, 12], [284, 84, 16], [304, 88, 13], [276, 76, 11], [296, 74, 12], [256, 100, 8], [312, 98, 9]]; for (const [f, c] of [[1.1, J[0]], [1, J[1]]]) for (const [x, y, r] of HO) R.disco(x + dx, y + (f > 1 ? 1 : 0), r * f, c); for (const [x, y, r] of HO) { R.disco(x - 2 + dx, y - 3, r * 0.72, (X, Y) => (a_h(X >> 1, Y >> 1, 283) > 0.4 ? J[2] : J[1])); R.disco(x - 4 + dx, y - 5, r * 0.4, (X, Y) => (a_h(X >> 1, Y >> 1, 284) > 0.5 ? J[3] : J[2])); }
  for (let k = 0; k < 22; k++) { const x = Math.round(a_h(k, 5, 281) * 320), y = Math.round(152 + a_h(k, 6, 281) * 27); if (Math.abs(x - 178) < 24 || (x > 84 && x < 118 && y > 150 && y < 168)) continue; a_mata(R, x, y, 5 + (y - 150) * 0.12, t, J); }
  if (no > 0.4) for (let k = 0; k < 12; k++) { const x = a_h(k, 1, 285) * 300 + Math.sin(t * 0.7 + k) * 9, y = 134 + a_h(k, 2, 285) * 38 + Math.sin(t * 0.9 + k * 2) * 5; if (Math.sin(t * 2.6 + k * 1.9) > 0.1) { a_halo(R, x, y, 4, [90, 100, 20], 1.2); R.pset(x, y, hex('#f4ff9a')); } }
  a_sueno(R, t, o.sueno ?? 0);
  return { suelo: 162, horizonte: hor, sol, noche: no, libre: [70, 232] };
}

// el mundo en corte: arriba el horizonte de oeste a este; debajo, el sol que viaja por su túnel de luz
function a_ocasoC(R, t, o, d) {
  const hor = 56, H = a_hora(d), no = a_tr(d, 0.1, 0.24) * (1 - a_tr(d, 0.78, 0.92)), u = a_cl(d); a_cieloTr(R, a_hora(0.45).map((c, i) => a_mz(H[i], c, no)), 0, hor + 4, null);
  for (let k = 0; k < 60 * no; k++) { const x = (a_h(k, 1, 290) * 330 + t * 1.2) % 330, y = a_h(k, 2, 290) * 46; R.pset(x, y, Math.sin(t * 2 + k) > 0 ? hex('#fff6dc') : hex('#8a9cd4')); } a_nubes(R, t, no > 0.5 ? a_r('#1a2248', '#26305c', '#3a4678') : [H[1], H[3], H[4]], [[60, 40, 0.5, 1.4, 41], [220, 34, 0.45, 1.1, 42], [330, 44, 0.6, 1.9, 43]]);
  // el camino del sol: un arco de luz de oeste (x 34) a este (x 286) por debajo de la tierra
  const cam = (q) => [34 + q * 252, hor + 12 + Math.sin(q * Math.PI) * 68], [sx, sy] = cam(u);
  const g = a_lamina(R, 'ocaC', (g) => { const CA = [A_TIERRA, a_r('#4a2c30', '#6c4244', '#8a5854', '#a87068', '#c48c7c'), a_r('#38304a', '#564a6a', '#6e6086', '#8a7aa0', '#aa9abc'), a_r('#2c2a4a', '#444070', '#58548a', '#706aa4', '#928cc4')];
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const on = Math.sin(x * 0.02) * 4 + (a_vn(x * 0.06, 1, 291) - 0.5) * 8, z = y - hor, k = z < 18 + on ? 0 : z < 52 + on * 1.3 ? 1 : z < 88 + on ? 2 : 3; if (z < 0) { g.cap[y * 320 + x] = 0; continue; } a_roca(g, x, y, { ex: 17 + k * 5, ey: 7 + k * 3, k: 50 + k, ra: CA[k], cap: 1, rel: 0.9 }); const i = y * 320 + x; let m = 9; for (const l of [18 + on, 52 + on * 1.3, 88 + on]) m = Math.min(m, Math.abs(z - l)); if (m < 0.8) g.a[i] = CA[k][0]; else if (m < 1.8) g.a[i] = CA[k][4]; }
    for (let q = 0; q <= 1; q += 0.0008) { const [x, y] = cam(q); for (let j = -11; j <= 11; j++) { const Y = Math.round(y + j + (a_vn(x * 0.2, j > 0 ? 1 : 2, 292) - 0.5) * 4), i = Y * 320 + Math.round(x); if (Y > hor + 2 && Y < 180) { g.a[i] = Math.abs(j) > 9 ? hex('#d0a890') : a_r('#5a4878', '#6e5a90', '#8470a8')[a_cl(Math.floor(a_vn(x * 0.12, j * 0.3, 293) * 3), 0, 2)]; g.cap[i] = 3; g.nx[i] = 0; g.ny[i] = j / 16; } } } });
  const B = R.buf, cielo2 = B.slice(0, (hor + 6) * 320); a_ilumina(R, g, [0.36, 0.36, 0.56], [{ x: sx, y: sy, z: 26, r: 74, f: 1.5 + 0.08 * Math.sin(t * 7), c: [1.5, 0.95, 0.4], todo: true }]); 
  for (let i = 0; i < hor * 320; i++) B[i] = cielo2[i];
  // la estela de luz que deja el sol y las chispas que van delante
  for (let q = 0; q <= 1; q += 0.003) { const [x, y] = cam(q), ha = q < u; for (let j = -6; j <= 6; j++) { const f = (ha ? Math.max(0.12, 1 - (u - q) * 2.2) : 0) * (1 - Math.abs(j) / 7); if (f > a_b(x, y + j) && y + j > hor + 2) R.pset(x, y + j, a_mz(R.pget(x, y + j), Math.abs(j) < 2 ? hex('#fff0b0') : hex('#ffb050'), 0.6)); } } for (let k = 0; k < 24; k++) { const q = (a_h(k, 1, 294) + t * 0.05) % 1, [x, y] = cam(q); R.pset(x, y + (a_h(k, 2, 294) - 0.5) * 14, Math.sin(t * 3 + k) > 0 ? hex('#ffe8a8') : hex('#c8a0e0')); }
  // cristales y raíces en la tierra, que brillan cuando pasa el sol
  for (const [x, y, k] of [[70, 150, 1], [112, 170, 2], [160, 100, 3], [206, 166, 4], [252, 140, 5], [130, 84, 6], [194, 88, 7], [30, 128, 8], [300, 160, 9], [296, 112, 10]]) { const l = a_cl(1.3 - Math.hypot(x - sx, y - sy) / 90), c = [a_r('#5a6ad0', '#8aa4f0', '#d8e8ff'), a_r('#8a4a9a', '#c088d0', '#f4d8ff'), a_r('#3a8a7a', '#74c8b0', '#d8fff0')][k % 3].map((q) => a_x(q, 0.5 + l * 0.7)); for (const [a, L] of [[-3, 6], [0, 10], [3, 7]]) { R.poligono([[x + a - 2, y], [x + a * 1.5 - 1, y - L + 2], [x + a * 1.6, y - L], [x + a * 1.5 + 2, y - L + 2], [x + a + 2, y]], A_K); R.rect(x + a * 1.3 - 1, y - L + 3, x + a * 1.3 - 1, y - 1, c[2]); R.rect(x + a * 1.3, y - L + 2, x + a * 1.3, y - 1, c[1]); R.rect(x + a * 1.3 + 1, y - L + 3, x + a * 1.3 + 1, y - 1, c[0]); } if (l > 0.6 && Math.sin(t * 3 + k) > 0.3) R.pset(x - 1, y - 7, 0xffffffff); }
  // la superficie: hierba, árboles, una casita y un templo pequeños, con la luz de la hora
  const f = 1 - no * 0.62, V = A_VERDE.map((c) => a_x(c, f)), PI = a_r('#1c3c34', '#2a5a40', '#3e7a4c', '#6aa85c').map((c) => a_x(c, f)); const S = (x) => hor + Math.round(Math.sin(x * 0.05) * 2); for (const [x, hh] of [[62, 15], [70, 20], [80, 13], [146, 16], [154, 21], [236, 14], [246, 19], [256, 15]]) a_pino(R, x, S(x) + 1, hh, t, PI);
  { const x = 108, y = S(108), p = a_x(hex('#b8a894'), f), q = a_x(hex('#8a7a6c'), f), l = a_x(hex('#dccbb4'), f); for (let k = 0; k < 4; k++) { R.rect(x - 18 + k * 4, y - 4 - k * 4, x + 18 - k * 4, y - k * 4, q); R.rect(x - 17 + k * 4, y - 4 - k * 4, x + 17 - k * 4, y - 2 - k * 4, p); R.rect(x - 17 + k * 4, y - 4 - k * 4, x + 17 - k * 4, y - 4 - k * 4, l); } R.rect(x - 3, y - 16, x + 3, y, q); for (let j = 0; j < 16; j += 2) R.rect(x - 2, y - j, x + 2, y - j, l); R.rect(x - 5, y - 23, x + 5, y - 17, a_x(hex('#a84434'), f)); R.rect(x - 1, y - 21, x + 1, y - 17, A_K); }
  { const x = 200, y = S(200); R.rect(x - 13, y - 11, x + 13, y, A_K); R.rect(x - 12, y - 10, x + 12, y, a_x(hex('#b82e2c'), f)); for (const q of [-11, -4, 3, 10]) R.rect(x + q, y - 10, x + q + 1, y, a_x(hex('#e87a5c'), f)); R.rect(x - 2, y - 7, x + 2, y, no > 0.4 ? hex('#ffd070') : hex('#4a2632')); for (const [w, yy] of [[17, -11], [11, -18]]) { for (let j = 0; j < 5; j++) R.rect(x - w + j * 1.5, y + yy - j, x + w - j * 1.5, y + yy - j, a_x(j === 4 ? hex('#7488a4') : hex('#3e4c64'), f)); R.pset(x - w - 1, y + yy - 1, A_K); R.pset(x + w + 1, y + yy - 1, A_K); } R.rect(x - 8, y - 17, x + 8, y - 16, a_x(hex('#a82a2a'), f)); }
  for (let x = 0; x < 320; x++) { const s = S(x); R.pset(x, s, V[4]); R.pset(x, s + 1, V[3]); R.pset(x, s + 2, V[(x * 7) % 3 + 1]); if (x % 3 === 0) R.pset(x, s + 3, V[1]); if (x % 5 === 0) R.pset(x + Math.sin(t * 2 + x) * 0.8, s - 1, V[3]); }
  // las dos puertas del túnel, a oeste y a este, y EL SOL
  for (const x of [34, 286]) { const cer = a_cl(1 - Math.abs(sx - x) / 60); a_halo(R, x, hor + 4, 22, [120, 70, 20], 0.5 + cer); }
  a_halo(R, sx, sy, 34, [130, 80, 24], 1.1); for (let k = 0; k < 12; k++) { const a = k / 12 * 6.28 + t * 0.5, L = 14 + 2.5 * Math.sin(t * 3 + k * 2); R.linea(sx + Math.cos(a) * 11.5, sy + Math.sin(a) * 11.5, sx + Math.cos(a) * L, sy + Math.sin(a) * L, k % 2 ? hex('#ffb050') : hex('#ffe08a')); } R.disco(sx, sy, 10, hex('#e8782a')); R.disco(sx, sy, 9, hex('#ffc850')); R.disco(sx - 1.2, sy - 1.6, 6.6, hex('#ffe690')); R.disco(sx - 2, sy - 2.6, 3.6, hex('#fffbe0'));
  a_sueno(R, t, o.sueno ?? 1);
  return { suelo: 56, horizonte: hor, sol: [Math.round(sx), Math.round(sy)], puertas: [[34, 60], [286, 60]], libre: [120, 190] };
}

// Un «lienzo» e_lienzo() no guarda colores, sino piedra: v (lo clara que es, 0–1), nx y ny (hacia dónde mira su cara),
// m (el material: una rampa de E_JUEGOS) y g (la sala a la que pertenece, para que cada luz alumbre solo la suya). Se
// talla UNA vez; en cada fotograma e_luz() lo ilumina con las lámparas, el haz de sol o la onda, y sale la penumbra
// cálida con los cantos encendidos hacia cada llama. A pleno sol, la misma piedra se hornea una vez (e_horneaSol).
const E_BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16 - 0.5);

const e_by = (x, y) => E_BY[((y & 3) << 2) | (x & 3)];

const e_mez = (a, b, u) => u_mezcla(a, b, Math.max(0, Math.min(1, u)));

const e_cl = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);

const e_paso = (a, b, v) => { const u = e_cl((v - a) / (b - a)); return u * u * (3 - 2 * u); };

// once tonos a partir de unos pocos colores clave, de la sombra a la luz
const e_rampa = (...cs) => { const k = cs.map((c) => hex(c)), n = k.length - 1; return Uint32Array.from({ length: 11 }, (_, i) => { const p = i / 10 * n, j = Math.min(n - 1, Math.floor(p)); return e_mez(k[j], k[j + 1], p - j); }); };

// materiales: 0 caliza, 1 ocre rojo, 2 suelo, 3 madera, 4 barro, 5 asta y hueso labrado, 6 mimbre, 7 mata verde, 8 tierra en corte
const E_JUEGOS = {
  lampara: [e_rampa('#1a1018', '#34202a', '#5a3a30', '#8a5e38', '#ba8a4a', '#e0b464', '#f6d888', '#fff0c0'), e_rampa('#1a0c14', '#36161c', '#64241e', '#983424', '#c44a2c', '#e87040', '#ffa868'), e_rampa('#181018', '#30202a', '#523830', '#7c583a', '#a87e4a', '#d0a660', '#ecca84'),
    e_rampa('#160e14', '#302018', '#583620', '#84542c', '#b07c44', '#d8a868'), e_rampa('#1a0e14', '#3c1e1c', '#6e3826', '#a05a36', '#c8804c', '#eab078'), e_rampa('#201820', '#4c3c3a', '#887258', '#c0a880', '#ecdcb0', '#fff8e0'), e_rampa('#180f14', '#3a2618', '#6c4a26', '#a07838', '#d0a854', '#f0d488'), e_rampa('#10141a', '#1e2c22', '#3a4e2a', '#647a3a', '#98a84e', '#ccd078'), e_rampa('#1a1218', '#3a2826', '#64482f', '#94703e', '#c09a58', '#e4c480')],
  fria: [e_rampa('#14131f', '#262538', '#403c50', '#665a5e', '#94805e', '#c6a86a', '#ecd290', '#fff4d0'), e_rampa('#160e1a', '#2e1a2a', '#542630', '#88342c', '#ba4c30', '#e47a48', '#ffb478'), e_rampa('#13121d', '#242234', '#3c384a', '#5e5456', '#8a765c', '#bc9e68', '#e8ca8c', '#fff0c8'),
    e_rampa('#120f1a', '#2a2230', '#4c3834', '#7a5638', '#aa7e4a', '#d8b074'), e_rampa('#160f1a', '#33202c', '#603834', '#965a40', '#c4845a', '#ecb888'), e_rampa('#1a1826', '#444250', '#807a74', '#bcb08e', '#ecdfb8', '#fff8e0'), e_rampa('#14111c', '#322a30', '#605034', '#987a40', '#ccaa5c', '#f0d890'), e_rampa('#0f141e', '#1e2c2c', '#384e36', '#647c44', '#98aa58', '#ccd480'), e_rampa('#161420', '#322c36', '#5a4a42', '#8c7048', '#bc9a5c', '#e4c480')],
  sol: [e_rampa('#4a3a50', '#6e5660', '#96745e', '#ba9460', '#d8b46e', '#ecd088', '#f8e4a8', '#fff4cc'), e_rampa('#4a2434', '#7c3432', '#ac4a30', '#d06a40', '#eC9860'), e_rampa('#5a4650', '#86685a', '#b08c5e', '#d0ac6e', '#e6c886', '#f4dea4', '#fcecc0'),
    e_rampa('#3c2430', '#62402e', '#8e6238', '#b88a50', '#dcb478', '#f2d8a0'), e_rampa('#4c2632', '#7e4434', '#b06a44', '#d89460', '#f4c490'), e_rampa('#6a5a60', '#a8967e', '#dccfa4', '#fff6d8'), e_rampa('#50382c', '#8a6430', '#c09848', '#ecca78'), e_rampa('#22382e', '#365a34', '#568240', '#82aa4e', '#b4cc6c'), e_rampa('#58403e', '#7e5c44', '#a27c4e', '#c49c60', '#deba7c')],
  ocaso: [e_rampa('#38264a', '#583a58', '#825258', '#ac6e54', '#d49258', '#f0b868', '#fcd88c', '#fff0ba'), e_rampa('#3a1a38', '#6c2a38', '#a03e34', '#cc5e3c', '#f09058'), e_rampa('#3c2a4a', '#5e4252', '#885c52', '#b07c54', '#d8a262', '#f2c67e', '#fde2a4'),
    e_rampa('#2c1a30', '#523038', '#80503a', '#b07a4a', '#dcaa70'), e_rampa('#3a1e34', '#6e3a3a', '#a45e44', '#d08a5a', '#f2bc84'), e_rampa('#544258', '#98787a', '#d8b48e', '#fff0c4'), e_rampa('#3e2834', '#785034', '#b48444', '#e8be70'), e_rampa('#1e2838', '#33443a', '#566440', '#889050', '#c4bc6c'), e_rampa('#3a2838', '#5e4040', '#865c46', '#ac7e52', '#d0a468')],
};

const e_F = new Float32Array(57600);   // la luz del último e_luz(), píxel a píxel: con ella se tiñen las figuras

const e_CAJON = {};

const e_una = (k, f) => (e_CAJON[k] ??= f());   // lo que se hace una sola vez

const e_lienzo = (v = -1) => ({ v: new Float32Array(57600).fill(v), nx: new Float32Array(57600), ny: new Float32Array(57600), m: new Uint8Array(57600), g: new Uint8Array(57600) });

const e_pon = (L, x, y, v, m = 0, nx = 0, ny = 0, g = -1) => { x |= 0; y |= 0; if (x < 0 || x > 319 || y < 0 || y > 179) return; const i = y * 320 + x; L.v[i] = v; L.m[i] = m; L.nx[i] = nx; L.ny[i] = ny; if (g >= 0) L.g[i] = g; };

const e_osc = (L, x, y, f) => { x |= 0; y |= 0; if (x < 0 || x > 319 || y < 0 || y > 179) return; const i = y * 320 + x; if (L.v[i] > 0) L.v[i] *= f; };

// ruido suave (0–1) para bultos y manchas
const e_vn = (x, y, k) => { const a = Math.floor(x), b = Math.floor(y), u = x - a, w = y - b, s = u * u * (3 - 2 * u), r = w * w * (3 - 2 * w); return (h(a, b, k) * (1 - s) + h(a + 1, b, k) * s) * (1 - r) + (h(a, b + 1, k) * (1 - s) + h(a + 1, b + 1, k) * s) * r; };

// la piel de la piedra tallada: manchas, poros y los golpes cortos de asta en diagonal
const e_tx = (x, y, k = 0) => { let q = 1 + (h(x >> 1, y >> 1, k) - 0.5) * 0.09 + (e_vn(x / 11, y / 8, k + 1) - 0.5) * 0.26; if (h(x >> 1, y >> 1, k + 2) < 0.012) q *= 0.66; const a = (x + (y >> 1)) >> 2, b = y >> 2; if (h(a, b, k + 3) < 0.15) { const d = (x + y) & 3; if (d === 0) q *= 0.84; else if (d === 1) q *= 1.1; } return q; };

// ilumina el lienzo L en R.buf. o: { juego, amb, ambG: { grupo: luz }, luces: [{ x, y, r, f, g }], haz: { x0, x1, y0, X0, X1, y1, f }, mas: (x, y, i) => luz de más, y0, y1 }
function e_luz(R, L, o) {
  const B = R.buf, J = E_JUEGOS[o.juego ?? 'lampara'], F = e_F, amb = o.amb ?? 0.2, y0 = o.y0 ?? 0, y1 = o.y1 ?? 179, G = o.ambG;
  for (let i = y0 * 320, n = (y1 + 1) * 320; i < n; i++) F[i] = G && G[L.g[i]] !== undefined ? G[L.g[i]] : amb;
  for (const l of o.luces ?? []) { if (!(l.f > 0)) continue; const r = l.r, r2 = r * r;
    for (let y = Math.max(y0, Math.ceil(l.y - r / 1.1)); y <= Math.min(y1, l.y + r / 1.1); y++) for (let x = Math.max(0, Math.ceil(l.x - r)), i = y * 320 + x; x <= Math.min(319, l.x + r); x++, i++) {
      const dx = l.x - x, dy = l.y - y, q = dx * dx + dy * dy * 1.21; if (q >= r2 || (l.g !== undefined && l.g !== L.g[i])) continue;
      const d = Math.sqrt(q) + 0.01, f = 1 - d / r, n = (L.nx[i] * dx + L.ny[i] * dy) / (d + 3); F[i] += l.f * f * Math.sqrt(f) * (0.8 + 0.75 * n); } }
  if (o.haz) { const z = o.haz; for (let y = Math.max(y0, z.y0 | 0); y <= Math.min(y1, z.y1); y++) { const u = (y - z.y0) / (z.y1 - z.y0), a = z.x0 + (z.X0 - z.x0) * u, b = z.x1 + (z.X1 - z.x1) * u; for (let x = Math.max(0, Math.ceil(a)); x <= Math.min(319, b); x++) { const e = Math.min(x - a, b - x) / 5; F[y * 320 + x] += z.f * Math.min(1, e + 0.25) * (z.fondo ? 1 : 0.3); } } }
  const mas = o.mas;
  for (let y = y0; y <= y1; y++) for (let x = 0, i = y * 320; x < 320; x++, i++) { const v = L.v[i]; if (v < 0) continue; let f = F[i]; if (mas) f = F[i] = f + mas(x, y, i); const q = v * f * 10.4 + E_BY[((y & 3) << 2) | (x & 3)] * 0.5 + 0.5; B[i] = J[L.m[i]][q < 0 ? 0 : q > 10 ? 10 : q | 0]; }
}

// la misma piedra a la luz del sol (dirección sx, sy hacia el sol), horneada en el búfer activo: solo donde hay piedra
function e_horneaSol(R, L, juego, sx, sy, amb = 0.42, f = 0.5) { const B = R.buf, J = E_JUEGOS[juego]; for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x, v = L.v[i]; if (v < 0) continue; const q = v * (amb + f * (0.72 + 0.8 * (L.nx[i] * sx + L.ny[i] * sy))) * 10.4 + e_by(x, y) * 0.7 + 0.5; B[i] = J[L.m[i]][q < 0 ? 0 : q > 10 ? 10 : q | 0]; } }

// una capa transparente (0 = hueco) que se pinta una vez y se copia encima en cada fotograma
const e_capa = (R, k, pinta) => e_una(k, () => { const b = R.nuevo(), p = R.usar(b); pinta(); R.usar(p); return b; });

const e_pega = (R, b, y0 = 0, y1 = 179) => { const B = R.buf; for (let i = y0 * 320; i < (y1 + 1) * 320; i++) if (b[i]) B[i] = b[i]; };

// la llama tiembla a saltos, como en un dibujo, y poco: la sala respira
const e_tiembla = (t, k = 0) => { const q = Math.floor(t * 8) / 8; return 1 + Math.sin(q * 5.1 + k * 2.3) * 0.035 + Math.sin(q * 11.7 + k) * 0.025; };

// roca viva sin tallar en lo que diga dentro(x, y): bultos con facetas, grietas y vetas
function e_roca(L, dentro, o = {}) {
  const k = o.k ?? 40, v0 = o.v ?? 0.62, m = o.m ?? 0, g = o.g ?? 0, e = o.e ?? 1, H = (x, y) => { const q = 7 * e_vn(x / (24 * e), y / (17 * e), k) + 3.4 * e_vn(x / (9 * e), y / (7 * e), k + 1) + 1 * e_vn(x / 3.5, y / 3, k + 2); return Math.floor(q * 1.5) / 1.5 * 0.7 + q * 0.3; };
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { if (!dentro(x, y)) continue; const a = H(x, y), nx = e_cl((a - H(x + 1, y)) * 0.9, -1, 1), ny = e_cl((a - H(x, y + 1)) * 0.9, -1, 1), gr = (Math.abs(e_vn(x / 19, y / 26, k + 5) - 0.5) < 0.012 || Math.abs(e_vn(x / 30, y / 12, k + 6) - 0.5) < 0.01) && e_vn(x / 15, y / 15, k + 9) > 0.56;
    e_pon(L, x, y, v0 * (0.74 + a * 0.045) * e_tx(x, y, k + 7) * (gr ? 0.55 : 1), m, nx, ny, g); }
}

// la pared curva tallada. cajas en orden de pintado: [u0, u1, w0, w1, tipo, opciones], en coordenadas de la pared (u: a lo
// ancho desde el centro; w: alto sobre los ojos), que se curva hacia los lados como el fondo de una sala redonda. Tipos:
// 'b' bloque o dintel que sobresale (cantos vivos), 'p' pilar redondeado, 'r' rehundido, 'h' hueco que da a otra sala.
// opciones: v (claro), m (material), g (sala), so (píxeles de sombra que echa debajo), arco (el hueco acaba en medio punto)
function e_muro(L, cajas, P = {}) {
  const { cx = 160, hor = 112, k = 0.3, kh = 0, x0 = 0, x1 = 319, y0 = 0, y1 = 179, sem = 60, tos = 0.5, si = null } = P, id = new Int16Array(57600).fill(-1);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    if (si && !si(x, y)) continue;
    const d = (x - cx) / 160, s = 1 + (k + kh * Math.max(0, (hor - y) / hor)) * d * d, w0 = (hor - y) / s, u0 = x - cx, u = u0 + Math.sin(w0 * 0.07 + u0 * 0.05) * tos * 0.6 + (e_vn(x / 5, y / 7, sem + 9) - 0.5) * tos * 1.1, w = w0 + Math.sin(u0 * 0.09) * tos * 0.5 + (e_vn(x / 7, y / 4, sem + 8) - 0.5) * tos * 1.1;
    let q = -1; for (let i = cajas.length - 1; i >= 0; i--) { const c = cajas[i]; if (u < c[0] || u > c[1] || w < c[2] || w >= c[3]) continue; if (c[5]?.arco) { const rr = (c[1] - c[0]) / 2, cw = c[3] - rr; if (w > cw && Math.hypot(u - (c[0] + c[1]) / 2, w - cw) > rr) continue; } q = i; break; }
    if (q < 0) continue;
    const [a, b, c, e, tipo, op = {}] = cajas[q], dl = u - a, dr = b - u, dt = (e - w) * s, db = (w - c) * s, tx = e_tx(x, y, sem + (q % 7) * 5); let v = op.v ?? 0.74, nx = 0, ny = 0;
    if (tipo === 'h') { v = (op.v ?? 0.3) * (dt < 4 ? 0.6 : 1); if (dl < 2) v *= 0.7; }
    else if (tipo === 'r') { v = op.v ?? 0.56; if (dt < 5) v *= 0.55 + dt * 0.08; if (dl < 3) { v *= 0.72; nx = 0.6; } else if (dr < 3) { v *= 0.8; nx = -0.6; } if (db < 1.5) { ny = -0.8; v += 0.12; } }
    else { const bo = op.canto ?? 2; if (tipo === 'p') { nx = e_cl((dl - dr) / (b - a), -1, 1) * 0.95; v *= 1 - Math.abs(nx) * 0.18; }
      if (dt < bo) { ny = -0.9; v += 0.14; } else if (db < bo) { ny = 0.9; v -= 0.02; } if (tipo === 'b') { if (dl < bo) nx = -0.9; else if (dr < bo) nx = 0.9; }
      if (Math.min(dl, dr, db) < 0.8) { v *= 0.42; nx *= 0.3; ny *= 0.3; } if (h(x >> 2, y >> 2, sem + 31) < 0.03 && Math.min(dt, db, dl, dr) < 3) v *= 0.7; }
    e_pon(L, x, y, v * tx, op.m ?? 0, nx, ny, op.g ?? 0); id[y * 320 + x] = q; }
  for (let x = x0; x <= x1; x++) for (let y = y0 + 1; y <= y1; y++) { const q = id[y * 320 + x]; for (let j = 1; j <= 7; j++) { const p = y - j < 0 ? -1 : id[(y - j) * 320 + x]; if (p > q && p >= 0 && q >= 0) { const so = cajas[p][5]?.so ?? 0; if (j <= so) L.v[y * 320 + x] *= 0.5 + 0.42 * (j - 1) / so; break; } } }
  return id;
}

// el suelo de roca alisada desde borde(x) hasta abajo: pulido por los pies, con vetas que se ensanchan, lajas gastadas y polvo
function e_suelo(L, borde, o = {}) {
  const k = o.k ?? 120, g = o.g ?? 0, m = o.m ?? 2;
  for (let x = 0; x < 320; x++) { const b = Math.round(borde(x)); for (let y = Math.max(0, b); y < 180; y++) { const p = (y - b) / 34 + 0.12, X = (x - 160) / (0.55 + p * 0.6), Z = Math.log(p + 0.2) * 34;
    const n = e_vn(X / 26, Z / 7, k), j = Math.abs(e_vn(X / 34, Z / 15, k + 1) - 0.5) < 0.012 + p * 0.004 || Math.abs(e_vn(X / 20 + 9, Z / 22, k + 2) - 0.5) < 0.01; let v = (o.v ?? 0.66) * (0.8 + n * 0.42) * (1 + (h(x >> 1, y, k + 3) - 0.5) * 0.09); let ny = -0.45;
    if (j) { v *= 0.62; ny = 0.2; } if (h(x >> 1, y, k + 4) < 0.012) { v *= 1.3; } else if (h((x + 1) >> 1, y - 1, k + 4) < 0.012) v *= 0.7; const hu = e_vn(X / 9, Z / 4, k + 5); if (hu > 0.78) { v *= 0.88; ny = -0.7; }
    if (y - b < 5) v *= 0.55 + (y - b) * 0.09; e_pon(L, x, y, v, m, 0, ny, g); } }
}

// una sombra blanda tallada en el lienzo (el apoyo de los objetos)
const e_apoyo = (L, cx, cy, rx, ry = 2, a = 0.5) => { for (let j = -Math.ceil(ry); j <= ry; j++) for (let i = -Math.ceil(rx); i <= rx; i++) { const d = (i / rx) ** 2 + (j / ry) ** 2; if (d < 1 && d < 0.75 + e_by(cx + i, cy + j) * 0.5) e_osc(L, Math.round(cx + i), Math.round(cy + j), a); } };

// una vasija de barro maltés (perfil = lista de medias anchuras de la boca a la base), con su contorno, su redondez y una
// banda incisa; o.v, o.m, o.ocre (cuántos píxeles de ocre asoman por la boca), o.puntos (los puntitos de la época)
function e_vasija(L, x, s, perfil, o = {}) {
  const n = perfil.length, m = o.m ?? 4, g = o.g ?? 0, y0 = s - n + 1; e_apoyo(L, x + 1, s + 1, Math.max(...perfil) + 3, 1.6);
  perfil.forEach((w, j) => { for (let i = -w - 1; i <= w + 1; i++) { const u = i / (w + 0.5), bor = Math.abs(i) > w; let v = bor ? 0.14 : 0.72 - Math.abs(u) * 0.1 + (h(x + i, y0 + j, 201) - 0.5) * 0.1; if (!bor && o.banda && (j === o.banda || j === o.banda + 3)) v *= 0.6; if (!bor && o.puntos && j > o.banda && j < o.banda + 3 && (i + j) % 2 === 0) v *= 0.6; if (j === n - 1) v *= 0.55;
    if (j === 0 && !bor) v = Math.abs(i) < w ? 0.2 : 0.8; e_pon(L, x + i, y0 + j, v, m, bor ? 0 : u, j < 3 ? -0.5 : j > n - 4 ? 0.4 : 0, g); } });
  if (o.ocre) for (let i = -perfil[0] + 1; i < perfil[0]; i++) for (let j = 0; j <= o.ocre * (1 - (i / perfil[0]) ** 2); j++) e_pon(L, x + i, y0 - j, 0.8 - (j ? 0 : 0.2), 1, 0, -0.7, g);
  for (let i = -perfil[0]; i <= perfil[0]; i++) if (!o.ocre) e_pon(L, x + i, y0 - 1, 0.16, m, 0, 0, g);
  if (o.asa) for (const d of [-1, 1]) { const w = perfil[o.asa]; e_pon(L, x + d * (w + 2), y0 + o.asa, 0.6, m, d, 0, g); e_pon(L, x + d * (w + 2), y0 + o.asa + 2, 0.5, m, d, 0, g); e_pon(L, x + d * (w + 3), y0 + o.asa + 1, 0.55, m, d, 0, g); }
}

const E_OLLA = [3, 3, 2, 3, 5, 6, 7, 7, 7, 7, 6, 5, 4], E_CUENCO = [6, 7, 7, 6, 5, 3], E_JARRA = [2, 3, 2, 2, 3, 4, 5, 5, 5, 5, 4, 4, 3, 3], E_TINAJA = [5, 6, 5, 5, 7, 9, 10, 11, 11, 11, 11, 10, 10, 9, 8, 7, 6, 5];

// una cesta de mimbre, con cascajo de piedra si o.llena
function e_cesta(L, x, s, w, a, o = {}) {
  e_apoyo(L, x + 1, s + 1, w + 3, 1.6); const g = o.g ?? 0;
  for (let j = 0; j < a; j++) { const ww = Math.round(w - j * 0.22); for (let i = -ww - 1; i <= ww + 1; i++) { const bor = Math.abs(i) > ww, y = s - a + 1 + j; e_pon(L, x + i, y, bor ? 0.13 : j === 0 ? 0.9 : ((i + (j >> 1)) & 3) < 2 === (j & 2) < 2 ? 0.72 : 0.5, 6, bor ? 0 : i / ww * 0.8, 0, g); } }
  for (let i = -w; i <= w; i++) e_pon(L, x + i, s + 1, 0.12, 6, 0, 0, g);
  if (o.llena) for (let i = -w + 1; i < w; i++) { const al = Math.round(2 + 2.2 * Math.sqrt(1 - (i / w) ** 2) + h(i >> 1, x, 210) * 2); for (let j = 1; j <= al; j++) e_pon(L, x + i, s - a + 1 - j, j === al ? 0.86 : 0.5 + h((x + i) >> 1, j >> 1, 211) * 0.3, 0, (h((x + i) >> 1, j >> 1, 212) - 0.5) * 1.4, -0.4, g); }
  else for (let i = -w + 1; i < w; i++) e_pon(L, x + i, s - a + 1, 0.2, 6, 0, 0, g);
}

// una piedra suelta (cascote): poligonal, con su cara de arriba clara, su canto y su sombra
function e_piedra(L, x, s, w, a, k = 0, o = {}) {
  e_apoyo(L, x + 1, s + 1, w + 2, Math.max(1.2, w * 0.18), 0.55); const g = o.g ?? 0;
  for (let i = -w; i <= w; i++) { const q = Math.pow(Math.max(0, 1 - Math.abs(i / (w + 0.4)) ** 2.6), 0.5), al = Math.round(a * q * (0.82 + h((i + 40) >> 1, k, 214) * 0.3)); for (let j = 0; j <= al; j++) { const top = al - j, bor = j === 0 || Math.abs(i) === w || top === 0; const cor = i < (h(k, 3, 215) - 0.5) * w; e_pon(L, x + i, s - j, bor && top > 0 ? 0.22 : top <= Math.max(1, a * 0.28) ? 0.88 : (cor ? 0.7 : 0.54) * (0.92 + h((x + i) >> 1, j >> 1, 216) * 0.16), o.m ?? 0, cor ? -0.6 : 0.6, top <= a * 0.28 ? -0.9 : 0.1, g); } }
}

// un trazo grueso (madera, asta) de un punto a otro, con su canto de luz y su contorno
function e_palo(L, x0, y0, x1, y1, w = 1, m = 3, o = {}) {
  const n = Math.max(1, Math.hypot(x1 - x0, y1 - y0)), dx = (x1 - x0) / n, dy = (y1 - y0) / n, px = -dy, py = dx, g = o.g ?? 0;
  for (let c = -w - 1; c <= w + 1; c += 0.5) for (let i = 0; i <= n; i += 0.5) { const X = Math.round(x0 + dx * i + px * c * 1), Y = Math.round(y0 + dy * i + py * c * 1), bor = Math.abs(c) > w; if (bor && !o.sinBorde) { const q = Y * 320 + X; if (X >= 0 && X < 320 && Y >= 0 && Y < 180 && L._p?.[q] !== o.id) e_pon(L, X, Y, 0.14, m, 0, 0, g); } }
  for (let c = -w; c <= w; c += 0.5) for (let i = 0; i <= n; i += 0.5) { const X = Math.round(x0 + dx * i + px * c), Y = Math.round(y0 + dy * i + py * c); e_pon(L, X, Y, 0.72 + (c * py < 0 ? 0.12 : -0.08) - (h(X, Y >> 1, 217) < 0.15 ? 0.14 : 0), m, px * c / (w + 0.01) * 0.8, py * c / (w + 0.01) * 0.8 - 0.2, g); }
}

// un pico de asta de ciervo: el mango curvo y la punta; dir hacia dónde apunta
function e_asta(L, x, y, dir = 1, s = 1) { e_palo(L, x, y, x + dir * 9 * s, y - 4 * s, 0.8 * s, 5); e_palo(L, x + dir * 9 * s, y - 4 * s, x + dir * 14 * s, y - 1 * s, 0.6 * s, 5); e_palo(L, x + dir * 5 * s, y - 2 * s, x + dir * 6 * s, y - 7 * s, 0.5 * s, 5); }

// una lámpara de piedra: el cuenco (en el lienzo) y la llama viva (en cada fotograma, con su halo tramado)
function e_cuencoLuz(L, x, y, s = 1, g = 0) { const w = Math.round(4 * s), a = Math.round(3 * s); e_apoyo(L, x, y + 1, w + 2, 1.2); for (let j = 0; j <= a; j++) { const ww = Math.round(w * (1 - (j / a) ** 2 * 0.5)); for (let i = -ww - 1; i <= ww + 1; i++) e_pon(L, x + i, y - a + j, Math.abs(i) > ww ? 0.14 : j === 0 ? 0.95 : 0.62, 0, i / ww * 0.8, j ? 0.3 : -0.8, g); } }

function e_llama(R, x, y, t, s = 1, k = 0) {
  const B = R.buf, q = Math.floor(t * 9 + k * 3), f = h(q, k, 220), al = Math.round((5 + f * 2.4) * s), lad = (h(q, k, 221) - 0.5) * 1.6 * s, rr = Math.round((9 + f * 1.5) * s);
  for (let j = -rr; j <= rr; j++) for (let i = -rr; i <= rr; i++) { const d = Math.hypot(i, j) / rr; if (d >= 1) continue; const X = Math.round(x + i), Y = Math.round(y - al / 2 + j); if (X < 0 || X > 319 || Y < 0 || Y > 179) continue; if ((1 - d) * 0.75 > e_by(X, Y) + 0.5) B[Y * 320 + X] = e_mez(B[Y * 320 + X], hex('#ffc060'), 0.26); }
  for (let j = 0; j <= al; j++) { const u = j / al, w = Math.max(0, (u < 0.3 ? 1.1 + u * 2.6 : 1.95 * (1 - u) / 0.7) * s * 1.05), cx = x + lad * u * u; for (let i = Math.round(cx - w); i <= Math.round(cx + w); i++) R.pset(i, y - j, Math.abs(i - cx) > w * 0.62 || u > 0.8 ? hex('#ff8a30') : u < 0.45 && Math.abs(i - cx) < w * 0.45 ? hex('#fffbe0') : hex('#ffd860')); }
}

// el polvo que flota en la luz: motas que suben y bajan dentro de un recuadro, solo donde hay claridad
function e_polvo(R, t, x0, y0, x1, y1, n, c = '#ffe8b0', k = 0) { const col = hex(c); for (let i = 0; i < n; i++) { const x = x0 + ((h(i, 1, 230 + k) * (x1 - x0) + t * (2 + h(i, 2, 230) * 4)) % (x1 - x0)), y = y0 + ((h(i, 3, 230 + k) * (y1 - y0) + t * (1.5 + h(i, 4, 230) * 3) + Math.sin(t * 0.9 + i) * 2) % (y1 - y0)), a = Math.sin(t * 1.4 + i * 2.1); if (a < -0.3) continue; const X = Math.round(x), Y = Math.round(y); R.pset(X, Y, e_mez(R.pget(X, Y), col, 0.3 + a * 0.4)); } }

// GENTE PEQUEÑA DEL FONDO (unos 15 px, con contorno y a la luz que le toca): o.acc 'pie', 'pica' (golpea la pared con su
// asta), 'cesta' (la lleva a la cabeza), 'anda', 'cava', 'agacha'; o.dir, o.ropa, o.pelo, o.piel, o.l (luz fija, 0–1)
const E_ROPAS = ['#b87848', '#8a5a3c', '#ecd8a8', '#a84e34', '#76684e'], E_PELOS = ['#2a1a18', '#4a2c1c', '#1e1418', '#6a4426'];

function e_fig(R, x, s, t, o = {}) {
  x = Math.round(x); s = Math.round(s); const d = o.dir ?? 1, acc = o.acc ?? 'pie', k = o.k ?? 0, anda = acc === 'anda' || (acc === 'cesta' && o.anda !== false), F = Math.floor(t * 6 + k) & 1, P = [], p = (i, j, c) => P.push([x + i * d, s - j, c]);
  const ropa = hex(o.ropa ?? E_ROPAS[k % 5]), pelo = hex(o.pelo ?? E_PELOS[k % 4]), piel = hex(o.piel ?? '#eeb27e'), rs = e_mez(ropa, hex('#2a1420'), 0.35), ps = e_mez(piel, hex('#5a2a20'), 0.3), b = anda && F ? 1 : 0, ag = acc === 'agacha' ? 3 : 0;
  if (!ag) { p(-1 - (anda && F ? 1 : 0), 0, ps); p(-1, 1, ps); p(1 + (anda && !F ? 1 : 0), 0, piel); p(1, 1, piel); }
  for (let j = 2 - Math.min(2, ag); j <= 7 - ag; j++) for (let i = -2; i <= 2; i++) p(i, j + b, i === -2 || (j < 3 && !ag && (i & 1)) ? rs : ropa);
  p(0, 4 + b - Math.min(ag, 2), rs); p(1, 4 + b - Math.min(ag, 2), rs);
  const y = 8 - ag + b; const go = o.gorra ? hex(o.gorra) : 0; for (let j = 0; j < 5; j++) for (let i = -2; i <= 2; i++) p(i, y + j, go && (j === 4 || j === 3) ? (j === 4 ? go : e_mez(go, hex('#1a1020'), 0.35)) : j === 4 || (i === -2 && j > 0) || (j === 3 && i < 0) ? pelo : i === 1 && j === 2 ? hex('#1c1222') : j === 0 && i < 1 ? ps : piel); if (go) p(3, y + 3, e_mez(go, hex('#1a1020'), 0.35)); if (o.larga ?? (k % 3 === 2 && !go)) for (let j = -2; j <= 0; j++) p(-2, y + j, pelo);
  if (acc === 'pica' || acc === 'cava') { const u = ((t * 1.5 + k * 0.37) % 1), g = u < 0.55 ? u / 0.55 : 1 - (u - 0.55) / 0.12, a = Math.max(0, g), ay = acc === 'cava' ? 2 + a * 9 : 6 + a * 6; p(3, 6 + (a > 0.5 ? 1 : 0), piel); p(4, Math.round(6 + (ay - 6) * 0.5), piel); const c = hex('#ecdcb0'); for (let i = 0; i < 4; i++) p(5 + (a > 0.6 ? 1 - (i >> 1) : i >> 1), Math.round(ay) + (a > 0.6 ? i : 0) - (a > 0.6 ? 0 : i >> 1), c);
  } else if (acc === 'cesta') { for (let i = -3; i <= 3; i++) { p(i, y + 5, hex('#8a6430')); p(i, y + 6, (i & 1) ? hex('#c09848') : hex('#a07838')); p(i, y + 7, hex('#ecca78')); } p(3, y + 3, piel); p(3, y + 1, piel); p(3, y - 1, piel); }
  else { p(3, 5 + b - Math.min(2, ag), piel); p(3, 6 + b - Math.min(2, ag), rs); if (o.lampara) { p(4, 5 + b, hex('#fff0b0')); p(4, 6 + b, hex('#ffc050')); p(4, 7 + b, hex('#ff8a30')); } }
  const L = o.l ?? e_cl(e_F[e_cl(s - 6, 0, 179) * 320 + e_cl(x, 0, 319)] * 1.2 + 0.2, 0.5, 1), osc = hex(o.sombra ?? '#2a1a28'), kk = hex(o.borde ?? '#1a1018');
  if (!o.sinSombra) for (let i = -5; i <= 5; i++) R.pset(x + i, s + 1, e_mez(R.pget(x + i, s + 1), hex('#1a1018'), Math.abs(i) > 3 ? 0.25 : 0.5));
  for (const [X, Y] of P) for (const [a, c] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) R.pset(X + a, Y + c, kk);
  for (const [X, Y, c] of P) R.pset(X, Y, e_mez(osc, c, L));
}

// las esquirlas y el polvo que saltan donde pica alguien (al ritmo de e_fig 'pica' con la misma k)
function e_esquirlas(R, x, y, t, k, dir = 1) { const u = ((t * 1.5 + k * 0.37) % 1) - 0.67; if (u < 0) return; const v = u * 3; for (let i = 0; i < 5; i++) { const X = x - dir * (h(i, k, 236) * 9 + 1) * v, Y = y - (h(i, k, 237) * 7) * v + 16 * v * v; R.pset(Math.round(X), Math.round(Y), hex(i & 1 ? '#fff0c0' : '#e8c47a')); } }

const e_luzDe = (p, r, f) => (p ? [{ x: p[0], y: p[1], r, f }] : []);

// el haz de sol que se ve en el aire: tramado, con el polvo que baja por dentro
function e_haz(R, t, z, a = 1) {
  const B = R.buf, c = hex('#fff0c0');
  for (let y = Math.max(0, z.y0 | 0); y <= Math.min(179, z.y1); y++) { const u = (y - z.y0) / (z.y1 - z.y0), xa = z.x0 + (z.X0 - z.x0) * u, xb = z.x1 + (z.X1 - z.x1) * u;
    for (let x = Math.max(0, Math.ceil(xa)); x <= Math.min(319, xb); x++) { const e = Math.min(1, Math.min(x - xa, xb - x) / 7 + 0.12), hu = e_vn(x / 9 - u * 3, y / 13 - t * 0.35, 240), q = a * e * (0.5 + hu * 0.5) * (1 - u * 0.4); const n = Math.floor(q * 5 + (e_by(x, y) + 0.5) * 0.6); if (n > 0) B[y * 320 + x] = e_mez(B[y * 320 + x], c, 0.075 * n); } }
  for (let i = 0; i < 26 * a; i++) { const u = (h(i, 1, 241) + t * (0.03 + h(i, 2, 241) * 0.05)) % 1, xa = z.x0 + (z.X0 - z.x0) * u, xb = z.x1 + (z.X1 - z.x1) * u, x = Math.round(xa + 2 + ((h(i, 3, 241) + Math.sin(t * 0.6 + i) * 0.08 + 1) % 1) * (xb - xa - 4)), y = Math.round(z.y0 + u * (z.y1 - z.y0)); if (Math.sin(t * 2 + i * 1.7) > -0.2) R.pset(x, y, e_mez(R.pget(x, y), hex('#fffbe8'), 0.75)); }
}

// el ocre de hace cinco mil años: espirales [x, y, radio, sentido] y filas de puntos [x, y, ancho, paso], a medio borrar
function e_ocreViejo(L, esp, filas) { const tinta = (x, y) => { x = Math.round(x); y = Math.round(y); const i = y * 320 + x; if (L.m[i] === 0 && h(x, y, 252) > 0.16 && e_vn(x / 5, y / 5, 253) > 0.24) { L.m[i] = 1; L.v[i] = Math.max(0.56, L.v[i]); } };
  for (const [x, y, r, s] of esp) { e_espiral((a, b) => { tinta(a, b); tinta(a + 1, b); if (r > 6) tinta(a, b + 1); }, x, y, r, r > 7 ? 2 : 1.6, s, s > 0 ? 1.57 : 1.57); for (let j = 0; j < r * 2; j++) { tinta(x + Math.sin(j * 0.35) * 1.5, y + r + j); tinta(x + 1 + Math.sin(j * 0.35) * 1.5, y + r + j); } } for (const [x, y, w, p] of filas) for (let i = 0; i <= w; i += p) for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1], [2, 0], [2, 1], [1, 2], [1, -1]]) tinta(x + i + a, y + b); }

// ·· hueco: las habitaciones de debajo, recién encontradas ··
const E_HUECO_C = [[-190, 190, -40, 70, 'r', { v: 0.6 }],
  // la puerta de la izquierda, la del centro (trilito dentro de trilito) y la de la derecha, con sus salas detrás
  [-140, -80, -34, 28, 'r', { v: 0.5 }], [-134, -122, -34, 14, 'b'], [-98, -86, -34, 14, 'b'], [-140, -80, 14, 26, 'b', { so: 5, v: 0.8 }], [-122, -98, -34, 14, 'h', { g: 1, v: 0.5 }], [-119, -114, -34, 6, 'p', { g: 1, v: 0.6 }], [-104, -101, -34, 6, 'p', { g: 1, v: 0.6 }], [-119, -101, 2, 8, 'b', { g: 1, v: 0.6 }], [-114, -104, -34, 2, 'h', { g: 1, v: 0.2 }],
  [-44, 44, -34, 38, 'r', { v: 0.5 }], [-38, -22, -34, 22, 'b', { v: 0.78 }], [22, 38, -34, 22, 'b', { v: 0.78 }], [-44, 44, 22, 36, 'b', { so: 7, v: 0.84 }], [-22, 22, -34, 22, 'r', { v: 0.42 }], [-18, -13, -34, 14, 'b', { v: 0.66 }], [13, 18, -34, 14, 'b', { v: 0.66 }], [-18, 18, 13, 20, 'b', { so: 3, v: 0.68 }],
  [-13, 13, -34, 13, 'h', { g: 2, v: 0.55 }], [-9, -6, -32, 4, 'b', { g: 2, v: 0.7, canto: 1 }], [6, 9, -32, 4, 'b', { g: 2, v: 0.7, canto: 1 }], [-10, 10, 4, 9, 'b', { g: 2, v: 0.7, canto: 1 }], [-6, 6, -32, 4, 'h', { g: 2, v: 0.3 }], [-4, 4, -31, 0, 'r', { g: 2, v: 0.25 }],
  [78, 142, -34, 28, 'r', { v: 0.5 }], [84, 96, -34, 16, 'b'], [120, 134, -34, 16, 'b'], [78, 140, 16, 27, 'b', { so: 5, v: 0.8 }], [96, 120, -34, 16, 'h', { g: 3, v: 0.5 }], [99, 104, -14, 8, 'r', { g: 3, v: 0.5 }], [109, 116, -20, 2, 'h', { g: 3, v: 0.16 }],
  [-70, -58, -34, 40, 'p', { v: 0.7 }], [58, 70, -34, 40, 'p', { v: 0.7 }], [-190, 190, 40, 52, 'b', { so: 6, v: 0.72 }]];

const e_huecoL = () => e_una('hueco', () => {
  const L = e_lienzo(0.4), pie = (x) => { const d = (x - 160) / 160; return 112 + 34 * (1 + 0.3 * d * d); };
  e_roca(L, () => true, { k: 41, v: 0.62 }); e_muro(L, E_HUECO_C, { sem: 62, kh: 0.5, tos: 1 });
  e_roca(L, (x, y) => { const d = (x - 160) / 160; return y < 50 - 20 * d * d + (e_vn(x / 13, 3, 44) - 0.5) * 12; }, { k: 47, v: 0.5, e: 1.3 });
  for (let x = 0; x < 320; x++) { const d = (x - 160) / 160, b = Math.round(50 - 20 * d * d + (e_vn(x / 13, 3, 44) - 0.5) * 12); for (let j = 0; j < 5; j++) e_osc(L, x, b + j, 0.45 + j * 0.1); }
  e_suelo(L, pie, { k: 121 });
  // los cascotes que cayeron del techo, el polvo fino a su alrededor, y piedras sueltas por la sala
  for (let y = 150; y < 176; y++) for (let x = 110; x < 210; x++) { const d = ((x - 158) / 44) ** 2 + ((y - 163) / 10) ** 2; if (d < 1 && h(x >> 1, y, 250) > d * 0.8) { const i = y * 320 + x; L.v[i] = Math.min(0.9, L.v[i] * 1.25); } }
  for (const [x, s, w, a, k] of [[139, 154, 5, 5, 1], [176, 153, 6, 6, 2], [158, 156, 9, 8, 3], [147, 160, 6, 5, 4], [170, 161, 7, 6, 5], [186, 162, 4, 3, 6], [128, 161, 3, 3, 7], [158, 164, 4, 3, 8], [60, 156, 4, 3, 9], [262, 159, 5, 4, 10], [100, 171, 5, 4, 11], [226, 173, 6, 4, 12], [22, 166, 6, 5, 13]]) e_piedra(L, x, s, w, a, k);
  e_vasija(L, 47, 152, E_CUENCO, { banda: 2 }); e_vasija(L, 246, 153, [3, 4, 3, 4, 6, 6, 5, 4], { banda: 4 });
  // el ocre viejo, muy gastado: espirales y filas de puntos en pilares y dinteles
  e_ocreViejo(L, [[134, 120, 6, 1], [183, 120, 6, -1], [68, 112, 5, 1]], [[118, 82, 66, 9], [26, 86, 44, 8]]);
  return L; });

function e_huecoG(R, t, o) {
  const L = e_huecoL(), q = e_tiembla(t, 1), sol = o.sol ?? 1, z = { x0: 143, x1: 163, y0: 28, X0: 132, X1: 186, y1: 164, f: 0.55 * sol };
  const pol = 0.94 + Math.sin(t * 0.7) * 0.04;
  e_luz(R, L, { juego: 'fria', amb: 0.3, ambG: { 1: 0.17, 2: 0.24, 3: 0.17 }, haz: z, luces: [{ x: 158, y: 150, r: 210, f: 0.78 * sol * pol, g: 0 }, { x: 160, y: 162, r: 46, f: 0.5 * sol, g: 0 }, { x: 153, y: 34, r: 90, f: 0.62 * sol, g: 0 }, { x: 160, y: 140, r: 60, f: 0.42 * sol, g: 2 }, { x: 88, y: 150, r: 60, f: 0.5 * sol, g: 1 }, { x: 240, y: 150, r: 60, f: 0.5 * sol, g: 3 },
    ...(o.farol ? [{ x: o.farol[0], y: o.farol[1], r: 110, f: 0.85 * q }] : [])] });
  // el agujero del techo: el cielo de 1902, con su borde roto encendido por el sol
  for (let y = 18; y <= 35; y++) for (let x = 134; x <= 172; x++) { const d = ((x - 153) / 15) ** 2 + ((y - 27) / 6) ** 2 + (e_vn(x / 4, y / 3, 255) - 0.5) * 0.7; if (d < 0.8) R.pset(x, y, y < 25 - (x - 153) * 0.12 ? hex('#e8c888') : d > 0.55 ? hex('#a8d8f0') : hex(((x + Math.floor(t * 1.5)) % 23) < 7 && y > 26 ? '#ffffff' : '#8accf0')); else if (d < 1.15) R.pset(x, y, y > 27 ? hex('#fff0c0') : hex('#5a4a50')); }
  // las raíces finas que cuelgan del borde y se mueven con el aire
  for (const [x, n, k] of [[139, 9, 0], [168, 7, 2], [146, 5, 4]]) for (let j = 0; j < n; j++) R.pset(Math.round(x + Math.sin(t * 1.3 + k + j * 0.25) * j * 0.2), 32 + j, hex(j > n - 3 ? '#8a6a48' : '#5a4038'));
  e_haz(R, t, z, 0.72 * sol);
  // la piedrecita que se suelta de vez en cuando
  { const u = (t % 2.3) / 0.75; if (u < 1) R.pset(148 + Math.round(u * 3), Math.round(34 + u * u * 122), hex('#ffe8b0')); else if (u < 1.25) for (const d of [-2, 1, 3]) R.pset(151 + Math.round(d * (u - 1) * 14), Math.round(155 - Math.sin((u - 1) * 12) * 3), hex('#f0d090')); }
  return { suelo: 164, libre: [24, 296], haz: [153, 30, 159, 164], agujero: [153, 27], puertas: [[38, 62, 144], [147, 173, 146], [256, 280, 146]], cascotes: [128, 190, 164] };
}

// la hilera de puertas: una tras otra hacia el fondo
const E_PUERTAS = Array.from({ length: 6 }, (_, k) => { const f = 0.66 ** k; return { k, f, cx: 160 + (k ? 4 * k : 0), a: 60 * f, top: 92 - 58 * f, pie: 96 + 66 * f }; });

const e_filaL = () => e_una('fila', () => {
  const L = e_lienzo(0.4); e_roca(L, () => true, { k: 71, v: 0.6 }); e_suelo(L, () => 160, { k: 125 });
  E_PUERTAS.forEach((p, k) => { const n = Math.round, c = p.cx, j = 24 * p.f, li = 20 * p.f, sig = E_PUERTAS[k + 1], hor = 92;
    if (k === 0) e_muro(L, [[-170, 170, hor - 162, 92, 'r', { v: 0.6 }], [-150, -128, hor - 162, 70, 'p', { v: 0.7 }], [128, 150, hor - 162, 70, 'p', { v: 0.7 }], [-124, -92, hor - 128, 42, 'r', { v: 0.48 }], [92, 124, hor - 128, 42, 'r', { v: 0.48 }], [-116, -100, hor - 108, 22, 'h', { v: 0.2 }], [-170, 170, 72, 88, 'b', { so: 7, v: 0.7 }]], { hor, k: 0.12, tos: 1.2, sem: 74 });
    e_muro(L, [[-p.a - j, -p.a, hor - p.pie, hor - p.top, 'b', { g: k, v: 0.78, canto: Math.max(1, 4 * p.f) }], [p.a, p.a + j, hor - p.pie, hor - p.top, 'b', { g: k, v: 0.78, canto: Math.max(1, 4 * p.f) }], [-p.a - j * 1.15, p.a + j * 1.15, hor - p.top, hor - p.top + li, 'b', { g: k, so: n(8 * p.f), v: 0.86, canto: Math.max(1, 4 * p.f) }]], { cx: c, hor, k: 0.06, tos: 1.1 * p.f + 0.15, sem: 76 + k * 3 });
    // detrás: la pared y el suelo de la sala siguiente, con el canto interior de la puerta
    for (let y = Math.ceil(p.top); y <= p.pie; y++) for (let x = Math.ceil(c - p.a); x <= c + p.a; x++) { const pf = sig ? sig.pie : p.pie - 2, g = Math.min(k + 1, 6), dl = x - (c - p.a), dr = c + p.a - x, gr = 9 * p.f;
      if (dl < gr || dr < gr) { const m = dl < gr; e_pon(L, x, y, (0.6 - (m ? dl : dr) / gr * 0.2) * e_tx(x, y, 90 + k), 0, m ? 0.9 : -0.9, 0, k); if (Math.min(dl, dr) < 0.8 || Math.abs(Math.min(dl, dr) - gr) < 0.8) e_osc(L, x, y, 0.4); }
      else if (y > pf) { const u = (y - pf) / Math.max(1, p.pie - pf); e_pon(L, x, y, (0.55 + u * 0.12) * (0.85 + e_vn((x - c) / (9 * p.f), y / (3 * p.f), 92 + k) * 0.35) * (y < pf + 3 * p.f ? 0.6 : 1), 2, 0, -0.5, g); }
      else e_pon(L, x, y, 0.56 * e_tx(x, y, 94 + k) * (y < p.top + 8 * p.f ? 0.5 + 0.06 * (y - p.top) / p.f : 1), 0, 0, 0, g); } });
  // la última: el fondo, casi a oscuras; y la tercera es una losa con ventanuco, como las de los templos
  for (const [x, s, w, a, k] of [[40, 172, 8, 6, 1], [58, 176, 5, 4, 2], [280, 174, 9, 7, 3], [118, 161, 4, 3, 4], [206, 163, 5, 4, 5]]) e_piedra(L, x, s, w, a, k);
  e_vasija(L, 262, 166, E_OLLA, { banda: 6, puntos: true }); e_vasija(L, 72, 163, E_CUENCO, { banda: 2 }); e_cuencoLuz(L, 184, 141, 0.7, 1);
  e_ocreViejo(L, [[88, 96, 9, 1], [232, 96, 9, -1], [88, 126, 5, -1], [232, 126, 5, 1]], [[92, 24, 136, 12]]);
  return L; });

function e_huecoC(R, t, o) {
  const L = e_filaL(), q = e_tiembla(t, 2), fa = o.farol === undefined ? [160, 140] : o.farol, l = fa ? 1 : 0.35, X = fa ? fa[0] : 160;
  const luces = [{ x: X, y: fa ? fa[1] : 120, r: 250, f: 0.95 * q * l, g: 0 }]; for (let k = 1; k <= 6; k++) { const p = E_PUERTAS[k - 1]; luces.push({ x: p.cx + (X - 160) * 0.2, y: p.pie - 14 * p.f, r: 100 * p.f + 16, f: 0.86 * 0.66 ** (k - 1) * q * l, g: k }); }
  e_luz(R, L, { juego: 'lampara', amb: 0.27, ambG: { 1: 0.24, 2: 0.2, 3: 0.17, 4: 0.14, 5: 0.12, 6: 0.1 }, luces });
  // dentro, muy lejos, un punto de luz que respira y una polilla que va y viene
  { const b = 0.5 + 0.5 * Math.sin(t * 1.7), x = 180, y = 97; R.pset(x, y, e_mez(hex('#7a4a2a'), hex('#ffd080'), b)); if (b > 0.6) for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) R.pset(x + i, y + j, hex('#6a4430')); }
  if (fa) { const a = t * 1.9, x = Math.round(X + 18 + Math.cos(a) * 14 + Math.sin(a * 2.3) * 4), y = Math.round(fa[1] - 34 + Math.sin(a * 1.4) * 9), v = Math.sin(t * 24) > 0 ? 1 : 0; R.pset(x, y, hex('#e8d0a0')); R.pset(x - 1, y - v, hex('#b89a70')); R.pset(x + 1, y - v, hex('#b89a70')); }
  e_polvo(R, t, 30, 40, 290, 160, 34, '#ffe0a0', 3);
  return { suelo: 170, libre: [30, 290], puertas: E_PUERTAS.map((p) => [Math.round(p.cx - p.a), Math.round(p.cx + p.a), Math.round(p.pie), Math.round(p.top)]), fondo: [180, 97] };
}

// ·· sala: la sala principal, tallada como la fachada de un templo ··
const E_ANILLOS = [[-190, 190, 48, 60, 'b', { so: 6, v: 0.72, canto: 3 }], [-190, 190, 62, 75, 'b', { so: 6, v: 0.66, canto: 3, m: 1 }], [-190, 190, 77, 92, 'b', { so: 6, v: 0.6, canto: 3 }], [-190, 190, 94, 130, 'b', { so: 6, v: 0.5, canto: 3 }]];

const E_FACHADA = [[-190, 190, -40, 130, 'r', { v: 0.5 }], [-190, 190, -40, 48, 'r', { v: 0.58 }], [-190, 190, -40, -27, 'b', { v: 0.7 }],
  // la puerta grande: trilito, y dentro otro trilito, y dentro la puerta que da a la sala siguiente
  [-46, 46, -34, 40, 'r', { v: 0.46 }], [-40, -25, -34, 24, 'b', { v: 0.8, canto: 3 }], [25, 40, -34, 24, 'b', { v: 0.8, canto: 3 }], [-46, 46, 24, 37, 'b', { v: 0.86, so: 7, canto: 3 }], [-25, 25, -34, 24, 'r', { v: 0.5 }], [-22, -14, -34, 13, 'b', { v: 0.76 }], [14, 22, -34, 13, 'b', { v: 0.76 }], [-23, 23, 13, 21, 'b', { v: 0.8, so: 4 }],
  [-14, 14, -34, 13, 'h', { g: 1, v: 0.7 }], [-10, -6, -31, 4, 'b', { g: 1, v: 0.8, canto: 1 }], [6, 10, -31, 4, 'b', { g: 1, v: 0.8, canto: 1 }], [-11, 11, 4, 9, 'b', { g: 1, v: 0.84, canto: 1, so: 2 }], [-6, 6, -31, 4, 'h', { g: 2, v: 0.5 }],
  // los paños a los lados: pilares, ventanas ciegas con su marco, y dos puertas menores
  ...[-1, 1].flatMap((s) => { const c = (a, b, ...r) => (s > 0 ? [a, b, ...r] : [-b, -a, ...r]); return [c(49, 61, -27, 40, 'p', { v: 0.76 }), c(62, 90, -27, 40, 'r', { v: 0.5 }), c(65, 87, -14, 26, 'b', { v: 0.72, so: 3 }), c(70, 82, -8, 18, 'r', { v: 0.42 }), c(72, 80, -4, 13, 'h', { v: s > 0 ? 0.4 : 0.24, g: s > 0 ? 3 : 0 }), c(91, 102, -27, 40, 'p', { v: 0.76 }),
    c(103, 144, -34, 40, 'r', { v: 0.48 }), c(106, 115, -34, 18, 'b', { v: 0.78 }), c(132, 141, -34, 18, 'b', { v: 0.78 }), c(103, 144, 18, 29, 'b', { v: 0.84, so: 6 }), c(115, 132, -34, 18, 'h', { v: 0.55, g: s > 0 ? 3 : 4 }), c(119, 128, -30, 8, 'r', { v: 0.36, g: s > 0 ? 3 : 4 }), c(145, 156, -27, 40, 'p', { v: 0.74 }), c(158, 190, -14, 26, 'b', { v: 0.68, so: 3 })]; }),
  [-190, 190, 40, 48, 'b', { v: 0.84, so: 6, canto: 2 }], ...E_ANILLOS];

const e_pieSala = (x) => { const d = (x - 160) / 160; return 112 + 34 * (1 + 0.3 * d * d); };

const e_salaL = () => e_una('sala', () => {
  const L = e_lienzo(0.4); e_muro(L, E_FACHADA, { sem: 130, kh: 0.55, tos: 0.55 }); e_suelo(L, e_pieSala, { k: 135 });
  for (let y = 0; y < 60; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x; if (L.m[i] === 1 && (e_vn(x / 12, y / 6, 136) < 0.42 || h(x >> 1, y >> 1, 137) < 0.12)) L.m[i] = 0; }   // el ocre del anillo, gastado
  for (const x of [20, 297]) e_osc(L, x, 0, 1);
  // el suelo de la obra: cascajo al pie de la pared, picos de asta, mazas de piedra, cestas y lámparas
  for (const [x, s, w, a, k] of [[92, 151, 3, 2, 1], [99, 153, 4, 3, 2], [107, 152, 2, 2, 3], [222, 152, 4, 3, 4], [230, 154, 3, 2, 5], [214, 153, 2, 2, 6], [56, 160, 3, 2, 7], [270, 163, 4, 3, 8], [286, 158, 5, 4, 9]]) e_piedra(L, x, s, w, a, k);
  e_cesta(L, 81, 154, 6, 7, { llena: true }); e_cesta(L, 243, 155, 6, 7, { llena: true }); e_asta(L, 252, 170, 1); e_asta(L, 40, 172, -1); e_vasija(L, 18, 162, E_TINAJA, { banda: 6, puntos: true }); e_vasija(L, 34, 164, E_CUENCO, { m: 4, ocre: 2 });
  e_cuencoLuz(L, 116, 153); e_cuencoLuz(L, 204, 153); e_cuencoLuz(L, 306, 160, 1.2);
  return L; });

const e_salaBrutaL = () => e_una('salaBruta', () => { const L = e_lienzo(0.4), S = e_salaL(), pie = e_pieSala; e_roca(L, () => true, { k: 141, v: 0.66, e: 1.2 }); for (let i = 0; i < 57600; i++) { const x = i % 320, y = (i - x) / 320; if (y >= pie(x) - 1) { L.v[i] = S.v[i]; L.nx[i] = S.nx[i]; L.ny[i] = S.ny[i]; L.m[i] = S.m[i]; L.g[i] = S.g[i]; } else if (S.g[i] === 0 && y > pie(x) - 14 && S.m[i] > 2) { L.v[i] = S.v[i]; L.m[i] = S.m[i]; L.nx[i] = S.nx[i]; L.ny[i] = S.ny[i]; } } return L; });

// a qué altura de o.talla aparece cada trozo: de la puerta hacia fuera, a golpes
const e_saleL = () => e_una('sale', () => { const S = new Float32Array(57600); for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) S[y * 320 + x] = 0.02 + e_cl(Math.hypot((x - 160) / 205, (y - 108) / 150) * 0.8 + (h(x >> 3, y >> 2, 143) - 0.5) * 0.12 + (e_vn(x / 20, y / 14, 144) - 0.5) * 0.24) * 0.94; return S; });

const e_tallada = (talla) => { if (talla >= 1) return e_salaL(); const A = e_salaBrutaL(), C2 = e_salaL(), S = e_saleL(), M = e_una('mezclaTalla', () => ({ ...e_lienzo(), u: -1 })); if (M.u === talla) return M; M.u = talla; for (let i = 0; i < 57600; i++) { const d = talla - S[i], L = d > 0 ? C2 : A; M.v[i] = d > 0 && d < 0.018 ? 0.95 : d <= 0 && d > -0.012 ? 0.3 : L.v[i]; M.m[i] = L.m[i]; M.nx[i] = L.nx[i]; M.ny[i] = L.ny[i]; M.g[i] = L.g[i]; } return M; };

function e_salaG(R, t, o) {
  const talla = e_cl(o.talla ?? 1), L = e_tallada(Math.round(talla * 120) / 120), a = e_tiembla(t, 1), b = e_tiembla(t, 4), c = e_tiembla(t, 7), l = o.luz ?? 1;
  e_luz(R, L, { amb: 0.29, ambG: { 1: 0.24, 2: 0.26, 3: 0.2, 4: 0.18 }, luces: [{ x: 116, y: 144, r: 176, f: 0.74 * a * l, g: 0 }, { x: 204, y: 144, r: 176, f: 0.74 * b * l, g: 0 }, { x: 306, y: 150, r: 120, f: 0.6 * c * l, g: 0 }, { x: 8, y: 146, r: 120, f: 0.56 * a * l, g: 0 }, { x: 160, y: 176, r: 130, f: 0.28 * l, g: 0 }, { x: 160, y: 130, r: 44, f: 1 * b, g: 1 }, { x: 160, y: 122, r: 30, f: 0.9 * a, g: 2 }, { x: 280, y: 128, r: 60, f: 0.7 * c, g: 3 }, { x: 40, y: 134, r: 50, f: 0.35 * a, g: 4 }, ...(o.farol ? [{ x: o.farol[0], y: o.farol[1], r: 90, f: 0.6 * a }] : [])] });
  // en la sala de detrás, alguien pasa con una lámpara (recortado a la puerta)
  { const u = (t * 0.11) % 1, x = 142 + u * 36; if (u > 0.12 && u < 0.88) { const B = R.buf, copia = B.slice(); e_fig(R, x, 143, t, { acc: 'anda', lampara: true, l: 0.85, k: 2, sinSombra: true }); for (let y = 118; y < 150; y++) for (let X = 136; X < 184; X++) { const i = y * 320 + X; if (L.g[i] !== 1 && L.g[i] !== 2) B[i] = copia[i]; } } }
  // el andamio de troncos de la derecha, con quien repasa el dintel
  if (o.gente !== 0) {
    for (const x of [226, 262]) for (let y = 100; y <= 152; y++) { const f = e_F[y * 320 + x]; R.pset(x - 1, y, hex('#1a1018')); R.pset(x, y, e_mez(hex('#3a2018'), hex('#c89858'), f)); R.pset(x + 1, y, e_mez(hex('#2a1814'), hex('#9a6a3c'), f)); R.pset(x + 2, y, hex('#1a1018')); }
    for (let x = 221; x <= 268; x++) { const f = e_F[112 * 320 + x]; R.pset(x, 109, hex('#1a1018')); R.pset(x, 110, e_mez(hex('#3a2018'), hex('#e8b870'), f)); R.pset(x, 111, e_mez(hex('#2a1814'), hex((x & 7) ? '#a87440' : '#6a4426'), f)); R.pset(x, 112, hex('#1a1018')); if (x % 13 < 2) R.pset(x, 113, hex('#8a6a40')); }
    R.linea(227, 150, 261, 114, hex('#4a3020'));
    e_fig(R, 246, 108, t, { acc: 'pica', dir: 1, k: 1 }); e_esquirlas(R, 251, 98, t, 1, 1); e_fig(R, 230, 108, t, { acc: 'agacha', dir: 1, k: 3, sinSombra: true });
    e_fig(R, 76 + Math.sin(t * 0.0) * 2, 148, t, { acc: 'pica', dir: 1, k: 4 }); e_esquirlas(R, 82, 138, t, 4, 1); e_fig(R, 100, 149, t, { acc: 'cava', dir: -1, k: 7 });
    // la cadena de cestas: del pie de la pared a la puerta de la izquierda
    const u = (t * 0.09 + 0.35) % 1, x = 214 - u * 178; e_fig(R, x, 154 + Math.abs(x - 160) * 0.012, t, { acc: 'cesta', dir: -1, k: 0 });
  }
  if (talla < 1 && talla > 0) for (let i = 0; i < 14; i++) { const an = h(i, Math.floor(t * 3), 260) * 6.28, x = Math.round(160 + Math.cos(an) * talla * 205), y = Math.round(108 + Math.sin(an) * talla * 150), u = (t * 3) % 1; if (y < 146) R.pset(x, Math.min(150, Math.round(y + u * u * 18)), hex('#fff0c0')); }
  e_llama(R, 116, 150, t, 1, 1); e_llama(R, 204, 150, t, 1, 4); e_llama(R, 306, 156, t, 1.2, 7);
  e_polvo(R, t, 40, 60, 280, 156, 26, '#ffe0a0', 5);
  return { suelo: 162, libre: [44, 280], puerta: [146, 174, 146], puertaIzq: [28, 45, 150], puertaDer: [275, 292, 150], dintel: [114, 206, 75, 88], lamparas: [[116, 150], [204, 150], [306, 156]], andamio: [221, 268, 110] };
}

// el dintel y los pilares de cerca, a medio tallar y a medio pintar
const e_dintelL = () => e_una('dintel', () => {
  const L = e_lienzo(0.4), hor = 110;
  e_muro(L, [[-190, 190, -70, 130, 'r', { v: 0.52 }], [-190, 190, 86, 130, 'b', { v: 0.58, canto: 4 }], [-190, 190, 70, 86, 'b', { v: 0.68, so: 8, canto: 4, m: 1 }],
    [-122, -36, -50, 34, 'r', { v: 0.5 }], [38, 124, -50, 34, 'r', { v: 0.46 }], [-36, 38, -50, 34, 'h', { g: 1, v: 0.7 }], [-26, -16, -44, 14, 'b', { g: 1, v: 0.8 }], [18, 28, -44, 14, 'b', { g: 1, v: 0.8 }], [-28, 30, 14, 24, 'b', { g: 1, v: 0.84, so: 4 }], [-16, 18, -44, 14, 'h', { g: 2, v: 0.55 }],
    [-94, -36, -50, 34, 'p', { v: 0.8 }], [38, 98, -50, 34, 'p', { v: 0.8 }], [-160, 164, 34, 66, 'b', { v: 0.86, so: 11, canto: 5 }], [-190, -118, -56, 30, 'b', { v: 0.66, canto: 4 }], [120, 190, -56, 30, 'b', { v: 0.66, canto: 4 }]], { hor, k: 0.16, kh: 0.2, tos: 1, sem: 150 });
  e_suelo(L, (x) => 160 + ((x - 160) / 160) ** 2 * 5, { k: 155 });
  // las marcas de las herramientas: surcos cortos en abanico, y agujeros de perforar en fila en lo que falta por rebajar
  for (let n = 0; n < 260; n++) { const x = Math.round(h(n, 1, 156) * 319), y = Math.round(46 + h(n, 2, 156) * 108), i = y * 320 + x; if (L.g[i] || L.m[i] === 2) continue; const an = 0.9 + e_vn(x / 40, y / 30, 157) * 1.5, l = 3 + h(n, 3, 156) * 5; for (let j = 0; j < l; j++) { const X = Math.round(x + Math.cos(an) * j), Y = Math.round(y + Math.sin(an) * j); e_osc(L, X, Y, 0.72); const q = Y * 320 + X + 1; if (q < 57600 && L.v[q] > 0) L.v[q] = Math.min(0.98, L.v[q] * 1.16); } }
  for (let k = 0; k < 9; k++) { const x = 196 + k * 7, y = 60 + Math.round(((x - 160) / 160) ** 2 * -4); for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (i * i + j * j < 5) e_pon(L, x + i, y + j, j < 0 ? 0.16 : 0.3, 0, 0, j > 0 ? -0.9 : 0.9, 0); e_pon(L, x + 1, y + 3, 0.96, 0, 0, -0.8, 0); }
  // el ocre: la espiral y el friso del pilar izquierdo, pintados; en el derecho, solo empezados
  const tinta = (x, y, q = 0.12) => { x = Math.round(x); y = Math.round(y); if (x < 0 || x > 319 || y < 0 || y > 179) return; const i = y * 320 + x; if (h(x, y, 158) > q) { L.m[i] = 1; L.v[i] = Math.max(L.v[i], 0.66); } };
  e_espiral((x, y) => { for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1], [-1, 0]]) tinta(x + a, y + b); }, 95, 112, 17, 2.4, 1, 1.6); for (let y = 128; y < 156; y++) { const x = 95 + Math.sin(y * 0.22) * 4; for (let i = -1; i <= 1; i++) tinta(x + i, y); }
  for (const [x, y, r] of [[78, 90, 3], [113, 92, 3], [80, 138, 3], [111, 140, 3]]) for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j <= r * r + 1) tinta(x + i, y + j);
  e_espiral((x, y) => { for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) tinta(x + a, y + b, 0.3); }, 228, 112, 17, 1.1, -1, 0.4);
  e_nicho(L, 26, 98, 46, 122, { marco: 3, vuelo: 2, repisa: 4, g: 3 }); e_cuencoLuz(L, 36, 121, 0.9, 3);
  { const t0 = 58; for (const dx of [0, 13]) e_palo(L, 276 + dx, 166, 268 + dx, t0, 1, 3); for (let y = t0 + 8; y < 162; y += 11) { const x = 268 + (y - t0) * 0.074; e_palo(L, x + 2, y, x + 12, y, 0.6, 3); } }
  // los cacharros: cuencos de ocre, picos de asta, mazas y lascas, y la cesta de los cascajos
  e_vasija(L, 132, 172, [7, 8, 8, 7, 6, 4], { ocre: 2 }); e_vasija(L, 146, 175, [4, 5, 5, 4, 3], { ocre: 1 }); e_cesta(L, 184, 173, 10, 11, { llena: true }); e_asta(L, 26, 176, 1, 1.5); e_asta(L, 292, 175, -1, 1.4);
  for (const [x, s, w, a, k] of [[62, 170, 5, 4, 1], [72, 172, 3, 2, 2], [206, 176, 5, 4, 3], [262, 170, 6, 5, 4], [274, 173, 3, 2, 5], [54, 174, 3, 2, 6], [248, 174, 3, 2, 7], [16, 169, 6, 5, 8]]) e_piedra(L, x, s, w, a, k);
  e_cuencoLuz(L, 160, 166, 1.4);
  return L; });

// los puntos de una espiral que se enrolla hacia dentro
function e_espiral(f, cx, cy, r, vueltas, sen = 1, a0 = 0) { const n = Math.ceil(vueltas * 6.283 * r * 1.1); for (let i = 0; i <= n; i++) { const u = i / n, q = r * (1 - u * 0.86), a = a0 + sen * u * vueltas * 6.283; f(cx + Math.cos(a) * q, cy + Math.sin(a) * q); } }

function e_salaC(R, t, o) {
  const L = e_dintelL(), a = e_tiembla(t, 1), b = e_tiembla(t, 5);
  e_luz(R, L, { amb: 0.27, ambG: { 1: 0.24, 2: 0.24, 3: 0.3 }, luces: [{ x: 36, y: 112, r: 34, f: 0.8 * b, g: 3 }, { x: 36, y: 112, r: 70, f: 0.4 * b, g: 0 }, { x: 160, y: 156, r: 230, f: 0.92 * a, g: 0 }, { x: 30, y: 120, r: 100, f: 0.34 * b, g: 0 }, { x: 286, y: 150, r: 90, f: 0.3 * b, g: 0 }, { x: 161, y: 136, r: 74, f: 0.9 * b, g: 1 }, { x: 161, y: 128, r: 60, f: 0.85 * a, g: 2 }] });
  { const B = R.buf, copia = B.slice(); if (o.gente !== 0) { e_fig(R, 152, 152, t, { acc: 'pica', dir: 1, k: 2, l: 0.8 }); const u = (t * 0.13 + 0.2) % 1; e_fig(R, 122 + u * 80, 155, t, { acc: 'cesta', dir: 1, k: 5, l: 0.9 }); }
    for (let y = 110; y < 160; y++) for (let x = 100; x < 222; x++) { const i = y * 320 + x; if (!L.g[i] && y < 159) B[i] = copia[i]; } }
  // el polvo de piedra que cae en hilos del dintel y se posa
  for (const [x, k] of [[88, 0], [222, 1], [236, 2]]) for (let j = 0; j < 7; j++) { const u = (t * 0.55 + j * 0.15 + k * 0.33) % 1, X = Math.round(x + Math.sin(j * 3 + k) * 2 + u * 2), Y = Math.round(80 + u * u * 86); R.pset(X, Y, e_mez(R.pget(X, Y), hex('#fff0c8'), 0.7 * (1 - u))); }
  e_llama(R, 160, 162, t, 1.4, 1); e_llama(R, 36, 119, t, 0.8, 5); e_polvo(R, t, 30, 50, 290, 165, 40, '#ffe4a8', 6);
  return { suelo: 172, libre: [30, 290], pilarIzq: [66, 124, 76, 160], pilarDer: [198, 258, 76, 160], dintel: [0, 319, 44, 76], espiral: [95, 112, 17], espiralEmpezada: [228, 112, 17], puerta: [124, 198, 158], ocre: [132, 166], lampara: [160, 162] };
}

// ·· dormida: el nicho de la figurita ··
// un nicho tallado con su marco, su fondo en arco y su repisa; g = la sala (para que lo alumbre su lámpara)
function e_nicho(L, x0, y0, x1, y1, o = {}) {
  const g = o.g ?? 5, ma = o.marco ?? 5, cx = (x0 + x1) / 2, a = (x1 - x0) / 2, ar = o.arco ?? a * 0.62, D = (x, y) => (y > y0 + ar ? a - Math.abs(x - cx) : (1 - Math.hypot((x - cx) / a, (y - y0 - ar) / ar)) * Math.min(a, ar));
  for (let y = y0 - ma - 1; y <= y1 + ma; y++) for (let x = x0 - ma - 1; x <= x1 + ma + 1; x++) { const d = Math.min(D(x, y), y > y1 ? -1 : 99), tx = e_tx(x, y, 170);
    if (d >= 0) { const ho = Math.min(1, d / (a * 0.34)); e_pon(L, x, y, (0.5 + ho * 0.24) * tx * (y > y1 - 2 ? 0.7 : 1) * (d < 1.2 ? 0.5 : 1), 0, (x - cx) / a * -0.7 * (1 - ho), y < y0 + ar * 0.6 ? 0.6 * (1 - ho) : 0, g); }
    else if (d > -ma && y <= y1) { const bo = -d < 1.6; e_pon(L, x, y, (bo ? 0.96 : -d > ma - 1 ? 0.36 : 0.8) * tx, 0, (x - cx) / a * (bo ? -0.8 : 0.6), y < y0 + 4 ? (bo ? 0.7 : -0.8) : 0, 0); } }
  const s0 = x0 - ma - (o.vuelo ?? 4), s1 = x1 + ma + (o.vuelo ?? 4), sa = o.repisa ?? 6; for (let y = y1; y <= y1 + sa + 4; y++) for (let x = s0; x <= s1; x++) { const j = y - y1; if (j > sa) { e_osc(L, x, y, 0.6 + (j - sa) * 0.08); continue; } e_pon(L, x, y, (j < 2 ? 0.98 : j === sa || x === s0 || x === s1 ? 0.3 : 0.76) * e_tx(x, y, 172), 0, 0, j < 2 ? -0.9 : 0.3, 0); }
}

const e_nichoGL = () => e_una('nichoG', () => {
  const L = e_lienzo(0.4), pie = (x) => 140 + ((x - 120) / 160) ** 2 * 11;
  e_muro(L, [[-190, 260, -50, 130, 'r', { v: 0.56 }], [-190, 260, 74, 130, 'b', { v: 0.5, canto: 4 }], [-190, 260, 58, 74, 'b', { v: 0.6, so: 6, canto: 3, m: 1 }], [-190, 260, 44, 58, 'b', { v: 0.72, so: 7, canto: 3 }], [-190, 260, -30, -20, 'b', { v: 0.68 }],
    [-112, -98, -30, 36, 'b', { v: 0.76 }], [-62, -48, -30, 36, 'b', { v: 0.76 }], [-118, -42, 36, 44, 'b', { v: 0.84, so: 6 }], [-98, -62, -30, 36, 'h', { v: 0.6, g: 1 }], [-88, -72, -26, 14, 'r', { v: 0.4, g: 1 }], [-94, -66, 14, 22, 'b', { v: 0.7, g: 1, so: 3 }],
    [-26, -12, -20, 44, 'p', { v: 0.74 }], [94, 108, -20, 44, 'p', { v: 0.74 }], [118, 150, -8, 30, 'r', { v: 0.46 }], [124, 144, -2, 22, 'b', { v: 0.66 }], [130, 138, 4, 15, 'h', { v: 0.2 }]], { cx: 120, hor: 110, k: 0.32, kh: 0.4, sem: 160, tos: 0.8 });
  e_suelo(L, pie, { k: 165 }); e_nicho(L, 150, 80, 190, 110, { repisa: 7, vuelo: 5 });
  // el lecho: una losa baja con su esterilla
  for (let y = 107; y <= 110; y++) for (let x = 155; x <= 186; x++) e_pon(L, x, y, y === 107 ? 0.95 : y === 110 || x === 155 || x === 186 ? 0.3 : ((x + y) & 1) ? 0.72 : 0.56, y < 109 ? 6 : 0, 0, y === 107 ? -0.8 : 0.2, 5);
  // las ondas de ocre alrededor del nicho y los puntitos, y la lámpara y las ofrendas de la repisa y del banco
  const tinta = (x, y) => { x = Math.round(x); y = Math.round(y); const i = y * 320 + x; if (L.g[i] === 0 && h(x, y, 166) > 0.14) { L.m[i] = 1; L.v[i] = Math.max(0.6, L.v[i]); } };
  for (const s of [-1, 1]) { e_espiral((x, y) => { tinta(x, y); tinta(x + 1, y); tinta(x, y + 1); }, 170 + s * 38, 88, 8, 1.8, s, s > 0 ? 3.1 : 0); for (let j = 0; j < 22; j++) { tinta(170 + s * (30 + Math.sin(j * 0.3) * 2), 90 + j); tinta(171 + s * (30 + Math.sin(j * 0.3) * 2), 90 + j); } }
  for (let k = 0; k < 9; k++) for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) tinta(146 + k * 6 + i, 73 - Math.round(Math.sin(k / 8 * 3.14) * 5) + j);
  e_vasija(L, 128, 141, E_OLLA, { banda: 6, puntos: true }); e_vasija(L, 113, 140, E_JARRA, { banda: 7 }); e_vasija(L, 222, 146, E_TINAJA, { banda: 7, puntos: true, asa: 6 }); e_vasija(L, 243, 149, E_OLLA, { banda: 6, ocre: 2 }); e_vasija(L, 204, 142, E_CUENCO, { ocre: 2 }); e_vasija(L, 96, 145, E_CUENCO, { banda: 2 }); e_cesta(L, 266, 154, 8, 8);
  e_cuencoLuz(L, 146, 109, 0.8, 0); e_cuencoLuz(L, 24, 158, 1.2); for (const [x, s, w, a, k] of [[290, 160, 6, 4, 1], [303, 164, 4, 3, 2], [48, 153, 3, 2, 3]]) e_piedra(L, x, s, w, a, k);
  return L; });

function e_dormidaG(R, t, o) {
  const L = e_nichoGL(), l = o.luz ?? 1, r = (1 + Math.sin(t * 1.1) * 0.06) * e_tiembla(t, 2), b = e_tiembla(t, 6);
  e_luz(R, L, { amb: 0.28, ambG: { 1: 0.2, 5: 0.32 }, luces: [{ x: 156, y: 98, r: 60, f: 0.8 * r * l, g: 5 }, { x: 178, y: 90, r: 40, f: 0.4 * r * l, g: 5 }, { x: 168, y: 104, r: 190, f: 0.72 * r * l, g: 0 }, { x: 146, y: 102, r: 46, f: 0.4 * r * l, g: 0 }, { x: 24, y: 148, r: 120, f: 0.66 * b, g: 0 }, { x: 300, y: 130, r: 110, f: 0.3 * b, g: 0 }, { x: 40, y: 128, r: 44, f: 0.4 * b, g: 1 }, { x: 170, y: 176, r: 110, f: 0.26 * l, g: 0 }, ...(o.farol ? [{ x: o.farol[0], y: o.farol[1], r: 100, f: 0.6 * b, g: 0 }] : [])] });
  if (o.figura !== false) c_dormida(R, 171, 107, t, { escala: 1.3 });
  e_llama(R, 146, 107, t, 0.7, 2); e_llama(R, 24, 154, t, 1.2, 6);
  // la salamanquesa que descansa en la pared y mueve la cola
  { const x = 246, y = 78, m = Math.sin(t * 1.6) > 0.5 ? 1 : 0, c = e_mez(hex('#2a1a20'), hex('#c8a070'), e_F[y * 320 + x] + 0.2), k = hex('#241620'); for (let j = 0; j < 7; j++) { R.pset(x, y + j, c); R.pset(x + 1, y + j, k); } R.pset(x + (m ? 1 : -1), y + 7, c); R.pset(x + (m ? 2 : -2), y + 8, c); for (const [i, j] of [[-1, 1], [-2, 0], [2, 1], [3, 2], [-1, 5], [-2, 6], [2, 5], [3, 4]]) R.pset(x + i, y + j, c); R.pset(x, y - 1, c); R.pset(x + 1, y - 1, c); }
  e_polvo(R, t, 110, 60, 240, 150, 22, '#ffe0a0', 7);
  return { suelo: 164, libre: [40, 290], nicho: [150, 80, 190, 110], figura: [171, 107, 1.3], repisa: 110, lampara: [146, 107], puerta: [32, 62, 142] };
}

const e_nichoCL = () => e_una('nichoC', () => {
  const L = e_lienzo(0.4); e_roca(L, () => true, { k: 175, v: 0.6 }); e_muro(L, [[-190, 190, -80, 130, 'r', { v: 0.62 }]], { sem: 176, hor: 100, k: 0.1 }); e_nicho(L, 34, 20, 286, 134, { marco: 12, vuelo: 40, repisa: 45, arco: 70 });
  // el fondo del nicho: golpes de asta bien visibles, y una rama de ocre a cada lado
  for (let n = 0; n < 190; n++) { const x = 40 + h(n, 1, 177) * 240, y = 28 + h(n, 2, 177) * 100, an = 1.1 + e_vn(x / 50, y / 40, 178) * 1.3, l = 4 + h(n, 3, 177) * 6; for (let j = 0; j < l; j++) { const X = Math.round(x + Math.cos(an) * j), Y = Math.round(y + Math.sin(an) * j), i = Y * 320 + X; if (L.g[i] !== 5) continue; L.v[i] *= 0.8; if (L.g[i + 1] === 5) L.v[i + 1] = Math.min(0.95, L.v[i + 1] * 1.13); } }
  const tinta = (x, y, q = 0.16) => { x = Math.round(x); y = Math.round(y); const i = y * 320 + x; if (x > 0 && x < 319 && h(x, y, 179) > q) { L.m[i] = 1; L.v[i] = Math.max(0.6, L.v[i]); } }, gr = (x, y) => { for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1], [2, 1], [1, 2]]) tinta(x + a, y + b); };
  for (const s of [-1, 1]) { e_espiral(gr, 160 + s * 78, 66, 17, 2.2, s, s > 0 ? 2.6 : 0.5); for (let j = 0; j < 50; j++) gr(160 + s * (62 + Math.sin(j * 0.09) * 9 + j * 0.3), 74 + j); e_espiral(gr, 160 + s * 46, 48, 9, 1.6, -s, s > 0 ? 0.4 : 2.7); }
  // la losa: el canto con su banda de puntos incisos y grietas; la esterilla donde duerme
  for (let y = 134; y < 180; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x, j = y - 134; if (j < 12) { L.v[i] = 0.84 * e_tx(x, y, 180) * (j < 1 ? 0.7 : 1); L.ny[i] = -0.7; L.nx[i] = 0; } else { L.ny[i] = 0.1; L.v[i] = (j < 14 ? 0.98 : j < 16 ? 0.4 : 0.64) * e_tx(x, y, 182); if (j > 21 && j < 33) { const c = ((x + 400) % 9) - 4, d = j - 27; if (c * c + d * d < 5) L.v[i] = d < 0 ? 0.2 : 0.34; else if (c * c + d * d < 9 && d > 0) L.v[i] = 0.92; } if (j === 20 || j === 34) L.v[i] *= 0.5; if (j === 21 || j === 35) L.v[i] = Math.min(0.95, L.v[i] * 1.25); } L.g[i] = 0; L.m[i] = 0; }
  for (let y = 131; y <= 142; y++) for (let x = 78; x <= 242; x++) { const j = y - 131, i = Math.min(x - 78, 242 - x), fl = i < 5; if (fl && (y & 1)) continue; e_pon(L, x, y, (j === 0 ? 0.92 : j >= 11 ? 0.4 : (((x >> 2) + (y >> 1)) & 1) ? 0.76 : 0.58) * (fl ? 0.8 : 1), 6, 0, -0.6, 0); } for (let x = 80; x <= 240; x++) for (let j = 0; j < 3; j++) e_osc(L, x, 143 + j, 0.55 + j * 0.14);
  for (const [x0, k] of [[92, 1], [250, 2], [200, 3]]) { let x = x0; for (let y = 146; y < 180; y++) { x += Math.round((h(y, k, 183) - 0.5) * 2); e_osc(L, x, y, 0.4); } }
  e_cuencoLuz(L, 52, 137, 2.4); e_vasija(L, 266, 141, E_OLLA.flatMap((w) => [Math.round(w * 1.7), Math.round(w * 1.7)]), { banda: 12, puntos: true }); e_vasija(L, 246, 144, [6, 7, 7, 6, 5, 4], { ocre: 2 });
  // un collar de conchas sobre la losa
  for (let k = 0; k <= 12; k++) { const u = k / 12 * Math.PI, x = Math.round(24 + Math.cos(u) * 12), y = Math.round(139 + Math.sin(u) * 4); e_pon(L, x, y, 1, 5, 0, -0.6, 0); e_pon(L, x + 1, y, 0.8, 5, 0, -0.4, 0); e_pon(L, x, y + 1, 0.3, 5, 0, 0, 0); }
  return L; });

function e_dormidaC(R, t, o) {
  const L = e_nichoCL(), l = o.luz ?? 1, r = (1 + Math.sin(t * 1.1) * 0.08) * e_tiembla(t, 2);
  e_luz(R, L, { amb: 0.27, ambG: { 5: 0.26 }, luces: [{ x: 60, y: 118, r: 230, f: 0.92 * r * l, g: 5 }, { x: 52, y: 112, r: 210, f: 0.82 * r * l, g: 0 }, { x: 160, y: 96, r: 130, f: 0.24 * r * l }, { x: 270, y: 170, r: 110, f: 0.2, g: 0 }] });
  // la sombra grande de la figurita, blanda, en el fondo del nicho: se mueve con la llama
  { const dx = Math.sin(t * 1.1) * 2, B = R.buf; for (let y = 78; y < 131; y++) for (let x = 110; x < 262; x++) { const u = (x - 186 - dx) / 70, top = 128 - 34 * Math.sqrt(Math.max(0, 1 - u * u)) * (0.75 + 0.25 * Math.cos(u * 5.5)); if (y > top && L.g[y * 320 + x] === 5 && (y - top) / 7 > e_by(x, y) + 0.5) B[y * 320 + x] = e_mez(B[y * 320 + x], hex('#2a1420'), 0.4); } }
  if (o.figura !== false) c_dormida(R, 160, 137, t, { escala: 5 });
  e_llama(R, 52, 129, t, 2.2, 2); e_polvo(R, t, 40, 30, 280, 130, 30, '#ffe4b0', 8);
  return { suelo: 180, libre: [40, 280], figura: [160, 137, 5], losa: 134, lampara: [52, 129], nicho: [34, 20, 286, 134] };
}

// ·· espirales: la sala pintada, donde la voz llena la roca ··
// el dibujo del techo en una lámina aparte: una enredadera de ocre cuyas ramas acaban en espirales, con discos entre ellas
const E_TW = 960, E_TH = 260;

const e_ramas = (k) => e_una('ramas' + k, () => {
  const T = new Uint8Array(E_TW * E_TH), ez = k === 'g' ? 2.7 : 1.25, pinta = (x, y, r) => { const ry = r * ez; for (let j = -Math.ceil(ry); j <= ry; j++) for (let i = -Math.ceil(r); i <= r; i++) if ((i / r) ** 2 + (j / ry) ** 2 <= 1.1) { const X = Math.round(x + i), Y = Math.round(y + j); if (X >= 0 && X < E_TW && Y >= 0 && Y < E_TH) T[Y * E_TW + X] = 1; } };
  const rama = (x0, y0, dir, lado, r, g, lejos) => { const cx = x0 + dir * r * 1.6, cy = y0 + lado * lejos * ez; for (let u = 0; u <= 1; u += 0.01) { const a = 1 - u; pinta(a * a * x0 + 2 * a * u * (x0 + dir * r * 0.1) + u * u * (cx - dir * r), a * a * y0 + 2 * a * u * (cy - lado * r * 0.2 * ez) + u * u * cy, g); } e_espiral((x, y) => pinta(x, cy + (y - cy) * ez, g), cx, cy, r, k === 'g' ? 2 : 1.7, dir * lado > 0 ? 1 : -1, dir > 0 ? Math.PI : 0); };
  // k 'g': un solo tallo a lo ancho con ramas arriba y abajo; 'c': dos tallos
  const TA = k === 'g' ? [[104, 0, 8, 24, 27, 70]] : [[48, 0, 4, 15, 19, 66, 0], [120, 0.3, 4, 15, 19, 66, 66]];
  for (const [yb, f, am, r0, le, paso, co = 0] of TA) { const Y = (x) => yb + Math.sin(x * 0.017 + f) * am; for (let x = 6; x < E_TW - 6; x += 0.5) pinta(x, Y(x), k === 'g' ? 2 : 1.5);
    for (let i = 0; i * paso < E_TW - 40; i++) { const x = 24 + co * 0.5 + i * paso + (h(i, f, 270) - 0.5) * 8, la = i & 1 ? 1 : -1, r = r0 * (0.72 + h(i, f + 1, 270) * 0.28); rama(x, Y(x), 1, la, r, k === 'g' ? 1.9 : 1.25, le); for (let n = 0; n < 3; n++) pinta(x + paso * 0.36 + n * (k === 'g' ? 13 : 9), Y(x) - la * (le * 0.5 + n * 5) * ez, (k === 'g' ? 3.6 : 2.8) - n * 0.6); } }
  return T; });

const e_enRamas = (k, X, Z) => { X = Math.round(X); Z = Math.round(Z); return X >= 0 && X < E_TW && Z >= 0 && Z < E_TH && e_ramas(k)[Z * E_TW + X]; };

const e_oraculoL = () => e_una('oraculo', () => {
  const L = e_lienzo(0.4), hor = 104, junta = (x) => 62 - ((x - 160) / 160) ** 2 * 20, pie = (x) => 144 + ((x - 160) / 160) ** 2 * 9;
  e_muro(L, [[-190, 190, -60, 70, 'r', { v: 0.7 }], [-190, 190, 36, 44, 'b', { v: 0.8, so: 5 }],
    [-112, -76, -12, 22, 'b', { v: 0.8, so: 4, canto: 3 }], [-104, -84, -5, 15, 'h', { v: 0.42, g: 5 }], [-100, -88, -2, 11, 'h', { v: 0.24, g: 5 }],
    [-34, 34, -44, 30, 'r', { v: 0.56 }], [-30, -17, -44, 18, 'b', { v: 0.82, canto: 3 }], [17, 30, -44, 18, 'b', { v: 0.82, canto: 3 }], [-35, 35, 18, 30, 'b', { v: 0.88, so: 6, canto: 3 }], [-17, 17, -44, 18, 'h', { v: 0.6, g: 1 }], [-11, 11, -38, 6, 'r', { v: 0.36, g: 1 }],
    [70, 82, -44, 36, 'p', { v: 0.78 }], [92, 124, -44, 24, 'h', { v: 0.5, g: 3, arco: true }], [97, 119, -40, 12, 'h', { v: 0.28, g: 3, arco: true }], [134, 146, -44, 36, 'p', { v: 0.78 }], [-62, -50, -44, 36, 'p', { v: 0.78 }], [-146, -132, -44, 36, 'p', { v: 0.76 }]], { hor, k: 0.26, sem: 190, tos: 0.6 });
  // el techo bajo, liso y pintado, en perspectiva
  for (let x = 0; x < 320; x++) { const jx = junta(x); for (let y = 0; y < jx + 3; y++) { if (y > jx) { e_osc(L, x, y, 0.5 + (y - jx) * 0.12); continue; } const D = 100 / (112 - y - (62 - jx) * 0.6), X = (x - 160) * D * 0.92 + 480, Z = (D - 0.88) * 212, a = x > 262 && y < 52 ? e_cl(((x - 262) / 16) * ((52 - y) / 10)) : 0, ro = e_enRamas('g', X, Z) && h(x, y, 191) > 0.07 + a;
    e_pon(L, x, y, (ro ? 0.74 : 0.66) * (1 + (e_tx(x, y, 192) - 1) * 0.7) * (y > jx - 3 ? 0.7 : 1), ro ? 1 : 0, 0, 0.55, 0); } }
  e_suelo(L, pie, { k: 195 });
  // el ocre: espirales en la pared y una fila de discos en la cornisa
  e_ocreViejo(L, [[104, 92, 8, 1], [214, 92, 8, -1], [106, 118, 5, -1]], []);
  for (let k = -9; k <= 9; k++) { const d = k * 17 / 160, s = 1 + 0.26 * d * d, x = 160 + k * 17, y = hor - 40 * s; if (Math.abs(k) < 1) continue; for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (i * i + j * j < 5) { const q = Math.round(y + j) * 320 + x + i; L.m[q] = 1; L.v[q] = 0.7; } }
  e_vasija(L, 232, 150, E_OLLA, { banda: 6, puntos: true }); e_vasija(L, 114, 148, E_CUENCO, { ocre: 2 }); e_vasija(L, 24, 158, E_TINAJA, { banda: 7, puntos: true }); e_cuencoLuz(L, 130, 150, 1); e_cuencoLuz(L, 212, 150, 1); e_cuencoLuz(L, 300, 160, 1.2);
  return L; });

const e_bovedaL = () => e_una('boveda', () => {
  const L = e_lienzo(0.4), junta = (x) => 122 - ((x - 160) / 160) ** 2 * 30, pie = (x) => 158 + ((x - 160) / 160) ** 2 * 5;
  e_muro(L, [[-190, 190, -80, 70, 'r', { v: 0.64 }], [-60, -46, -44, 0, 'p', { v: 0.8 }], [46, 60, -44, 0, 'p', { v: 0.8 }], [-104, -72, -44, -8, 'r', { v: 0.5 }], [72, 104, -44, -8, 'h', { v: 0.45, g: 3 }], [-96, -80, -38, -14, 'h', { v: 0.24 }], [-138, -120, -44, 4, 'p', { v: 0.78 }], [120, 138, -44, 4, 'p', { v: 0.78 }]], { hor: 118, k: 0.2, sem: 198, tos: 0.7 });
  for (let x = 0; x < 320; x++) { const jx = junta(x); for (let y = 0; y <= jx + 9; y++) { if (y > jx + 6) { e_osc(L, x, y, 0.45 + (y - jx - 6) * 0.14); continue; } if (y > jx) { const j = y - jx; e_pon(L, x, y, (j < 1.5 ? 0.34 : j > 5 ? 0.98 : 0.82) * e_tx(x, y, 200), 0, 0, j > 4 ? 0.9 : 0.4, 0); continue; }
    const p = (y + (122 - jx) * 0.55) / 122, X = (x - 160) * (0.62 + p * 0.5) + 470, Z = 4 + p * (124 + p * 34), a = x > 262 && y < 52 ? e_cl(((x - 262) / 16) * ((52 - y) / 10)) : 0, ro = e_enRamas('c', X, Z) && h(x, y, 201) > 0.06 + a, bor = !ro && e_enRamas('c', X, Z - 1.6);
    e_pon(L, x, y, (ro ? 0.76 : bor ? 0.54 : 0.68) * (1 + (e_tx(x, y, 202) - 1) * 0.75), ro ? 1 : 0, (x - 160) / 320 * -0.5, 0.6, 0); } }
  // grietas finas del techo
  for (const [x0, y0, k] of [[40, 4, 1], [250, 60, 2], [120, 96, 3]]) { let x = x0, y = y0; for (let n = 0; n < 60; n++) { x += 1; y += Math.round((h(n >> 1, k, 203) - 0.42) * 1.4); if (y > 0 && y < junta(x)) e_osc(L, x, y, 0.55); } }
  e_suelo(L, pie, { k: 205 }); e_cuencoLuz(L, 112, 167, 1.2); e_cuencoLuz(L, 214, 167, 1.2); e_vasija(L, 258, 168, E_OLLA, { banda: 6, puntos: true }); e_vasija(L, 52, 167, E_CUENCO, { ocre: 2 }); e_vasija(L, 278, 173, E_CUENCO, { banda: 2 }); e_piedra(L, 26, 173, 8, 6, 4);
  return L; });

// la voz: las ondas que salen de o.origen, llegan a las paredes, vuelven y se suman. Devuelve la luz de más de cada píxel
const e_W = new Float32Array(160 * 90);

function e_voz(t, onda, ox, oy, paredes) {
  const [xi, xd, yt, ys] = paredes, F = [[ox, oy, 1], [2 * xi - ox, oy, 0.5], [2 * xd - ox, oy, 0.5], [ox, 2 * yt - oy, 0.45]], fr = onda * 620, n = e_cl(onda * 6);
  for (let j = 0; j < 90; j++) for (let i = 0; i < 160; i++) { const x = i * 2 + 1, y = j * 2 + 1; let s = 0, am = 0; for (const [a, b, q] of F) { const d = Math.hypot(x - a, (y - b) * 1.15); if (d > fr) continue; const e = q * Math.min(1, (fr - d) / 40) * (1 - d / 760); const c = Math.cos(d * 0.21 - t * 5.5); if (c > 0.5) s += e * (c - 0.5) * 2; am += e; } e_W[j * 160 + i] = n * (s * 0.8 + Math.min(1, am) * 0.12); }
  return (x, y) => e_W[(y >> 1) * 160 + (x >> 1)];
}

function e_espiralesPinta(R, t, o, L, V) {
  const onda = e_cl(o.onda ?? 0), osc = e_cl(o.oscuro ?? 0), l = (1 - osc * 0.93), a = e_tiembla(t, 1), or = o.origen ?? V.origen, W = onda > 0 ? e_voz(t, onda, or[0], or[1], V.paredes) : null;
  const bri = (0.34 + 0.12 * Math.sin(t * 5.5)) * e_paso(0.15, 0.9, onda);
  const mas = W ? (x, y, i) => { const w = W(x, y); return L.g[i] ? w * 0.04 : L.m[i] === 1 && y < V.techo ? w * 0.4 + bri : w * (0.2 + osc * 0.04); } : null;
  e_luz(R, L, { amb: 0.29 - osc * 0.11, ambG: { 1: 0.24 - osc * 0.1, 3: 0.19 - osc * 0.07, 5: 0.2 - osc * 0.07 }, mas, luces: V.luces.map(([x, y, r, f, g], k) => ({ x, y, r, f: f * l * (k & 1 ? a : 2 - a), g })) });
  // el frente de la onda: un filo claro, solo donde las crestas se suman
  if (W) { const B = R.buf, c = hex('#ffe8a8'); for (let y = 0; y < V.pie; y++) for (let x = 0; x < 320; x++) { if (x > 268 && y < 50) continue; if (L.g[y * 320 + x]) continue; const w = W(x, y); if (w > 0.62 && w - 0.62 > (e_by(x, y) + 0.5) * 0.9) B[y * 320 + x] = e_mez(B[y * 320 + x], c, 0.3); } }
  for (const [x, y, s, k] of V.llamas) if (osc < 0.85) e_llama(R, x, y, t, s * (1 - osc * 0.5), k); else e_humo(R, x, y, t, k);
}

// el hilo de humo de una lámpara recién apagada
function e_humo(R, x, y, t, k = 0, n = 16, c = '#a89a98') { const q = hex(c); for (let j = 0; j < n; j++) { const X = Math.round(x + Math.sin(j * 0.45 - t * 2.4 + k) * (0.6 + j * 0.13)), Y = y - j; R.pset(X, Y, e_mez(R.pget(X, Y), q, 0.55 * (1 - j / n))); } R.pset(x, y, hex('#e0602a')); }

function e_espiralesG(R, t, o) {
  e_espiralesPinta(R, t, o, e_oraculoL(), { origen: [96, 142], paredes: [-6, 326, -4, 176], pie: 146, techo: 64, luces: [[130, 140, 170, 0.68, 0], [212, 140, 170, 0.68, 0], [300, 150, 120, 0.5, 0], [10, 140, 120, 0.44, 0], [160, 70, 170, 0.34, 0], [160, 136, 50, 0.7, 1], [272, 132, 60, 0.5, 3], [66, 104, 26, 0.6, 5]], llamas: [[130, 147, 1, 1], [212, 147, 1, 4], [300, 156, 1.2, 7]] });
  e_polvo(R, t, 40, 60, 280, 150, 18, '#ffd8a0', 9);
  return { suelo: 162, libre: [44, 288], nichoOraculo: [52, 88, 78, 110], puerta: [143, 177, 148], techo: [0, 62], cantor: [92, 162], origen: [96, 142] };
}

function e_espiralesC(R, t, o) {
  e_espiralesPinta(R, t, o, e_bovedaL(), { origen: [160, 152], paredes: [-10, 330, -14, 182], pie: 160, techo: 122, luces: [[112, 156, 170, 0.8, 0], [214, 156, 170, 0.8, 0], [160, 60, 170, 0.34, 0], [248, 150, 50, 0.5, 3]], llamas: [[112, 163, 1.2, 1], [214, 163, 1.2, 4]] });
  e_polvo(R, t, 30, 20, 290, 150, 22, '#ffd8a0', 10);
  return { suelo: 172, libre: [60, 260], techo: [0, 122], cantor: [152, 172], origen: [160, 152] };
}

// el cielo: degradado tramado entre los colores dados (de arriba al horizonte)
function e_cieloFijo(R, cs, hor) { const B = R.buf, k = cs.map((c) => hex(c)), n = k.length - 1; for (let y = 0; y <= hor; y++) for (let x = 0; x < 320; x++) { const p = Math.pow(y / hor, 0.9) * n * 3 + E_BY[((y & 3) << 2) | (x & 3)] * 0.95 + (e_vn(x / 60, y / 9, 300) - 0.5) * 0.7, q = e_cl(Math.round(p) / (n * 3)) * n, j = Math.min(n - 1, Math.floor(q)); B[y * 320 + x] = e_mez(k[j], k[j + 1], q - j); } }

// una nube de tres tonos (luz, cuerpo, sombra) con la panza plana; se dibuja una vez en una rejilla y luego solo se mueve
const e_nubeSp = (k, w, a) => e_una('nube' + k + '_' + w, () => { const G = new Uint8Array(w * a), bs = []; const n = Math.max(4, Math.round(w / 9)); for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, al = Math.sin(u * Math.PI) ** 0.7 * (0.6 + h(i, k, 301) * 0.5); bs.push([u * w, a - a * 0.42 * al, Math.max(2, a * 0.5 * al)]); }
  for (let y = 0; y < a; y++) for (let x = 0; x < w; x++) { let d = 9; for (const [bx, by, r] of bs) { const q = Math.hypot(x - bx, (y - by) * 1.05) / r; if (q < d) d = q; } const base = y > a * 0.72 && x > w * 0.06 && x < w * 0.94 - (y - a * 0.72) * 2 && y < a - 1; if (d > 1 && !base) continue; let l = 9; for (const [bx, by, r] of bs) { const q = Math.hypot(x - bx + r * 0.3, (y - by) + r * 0.36) / r; if (q < l) l = q; } G[y * w + x] = l < 0.74 ? 3 : y > a * 0.7 + (h(x >> 1, k, 302) - 0.5) * 3 ? 1 : 2; }
  return { G, w, a }; });

function e_nube(R, k, w, a, x, y, cs) { const S = e_nubeSp(k, w, a); x = Math.round(x); for (let j = 0; j < a; j++) for (let i = 0; i < w; i++) { const g = S.G[j * w + i]; if (g) R.pset(x + i, y + j, cs[g - 1]); } }

const e_nubes = (R, t, lista, cs) => { for (const [k, w, a, x, y, v, tono] of lista) e_nube(R, k, w, a, ((x + t * v + w) % (330 + w) + 330 + w) % (330 + w) - w, y, cs[tono ?? 0]); };

// gaviotas que planean y aletean
function e_gaviotas(R, t, lista, c = '#ffffff', s = '#b8c4d4') { for (const [x0, y0, v, k] of lista) { const x = Math.round(((x0 + t * v) % 350 + 350) % 350 - 15), y = Math.round(y0 + Math.sin(t * 0.8 + k) * 3), a = Math.sin(t * (k % 2 ? 7 : 3) + k); R.pset(x, y, hex(s)); for (let i = 1; i <= 3; i++) for (const d of [-1, 1]) R.pset(x + d * i, y - (a > 0.3 ? i - (i > 2 ? 1 : 0) : a < -0.4 ? 0 : (i > 1 ? 1 : 0)), hex(c)); } }

// el mar entre x0 y x1, con franjas, brillos que corren y borreguillos
function e_mar(R, t, x0, x1, y0, y1, cs, brillo, si = null, solX = null) { const B = R.buf, k = cs.map((c) => hex(c)), br = hex(brillo); for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { if (si && !si(x, y)) continue; const p = (y - y0) / (y1 - y0 + 1), o = Math.sin(x * (0.32 - p * 0.18) + y * 2.1 - t * (1 + p)) + Math.sin(x * 0.11 - y * 1.3 + t * 0.7), q = p * (k.length - 1) + E_BY[((y & 3) << 2) | (x & 3)] * 0.8 + o * 0.22; let c = k[e_cl(Math.round(q), 0, k.length - 1)]; if (o > 1.62 - p * 0.1) c = br; if (solX !== null) { const d = Math.abs(x - solX) / (4 + p * 26); if (d < 1 && Math.sin(x * 0.9 + y * 3.7 + t * 3) > d * 1.6 - 0.55) c = d < 0.4 ? hex('#fff4c8') : br; } B[y * 320 + x] = c; } }

// una pared de sillares de globigerina en el lienzo L: hiladas con sus juntas, cada piedra de su tono, desconchones y manchas
function e_sillares(L, x0, y0, x1, y1, o = {}) {
  const a = o.a ?? 7, w = o.w ?? 15, k = o.k ?? 310, v0 = o.v ?? 0.82, nx = o.nx ?? 0;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const f = Math.floor((y - y0) / a), j = (y - y0) % a, d = (f & 1) * (w >> 1) + Math.floor(h(f, k, 311) * 4), c = Math.floor((x - x0 + d) / w), i = (x - x0 + d) % w; let v = v0 * (0.92 + h(c, f, k) * 0.16) * (1 + (e_tx(x, y, k + 1) - 1) * 0.6); if (j === 0) v *= 0.76; else if (i === 0) v *= 0.8; else if (j === 1) v *= 1.07; if (h(c, f, k + 2) < 0.07) v *= 0.86; const man = e_vn(x / 7, y / 26, k + 3); if (man > 0.72) v *= 0.9; e_pon(L, x, y, v, 0, nx, j === 1 ? -0.3 : 0, 0); }
}

const e_rec = (L, x0, y0, x1, y1, v, m = 0, nx = 0, ny = 0) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) e_pon(L, x, y, v * (0.96 + h(x >> 1, y >> 1, 312) * 0.08), m, nx, ny, 0); };

const e_sombraR = (L, x0, y0, x1, y1, f) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) e_osc(L, x, y, f); };

// el balcón maltés de madera, cerrado, pintado de color, con sus cristales, sus ménsulas y su tejadillo (en color)
function e_balcon(R, x0, y0, w, a, c) {
  const q = hex(c), s = e_mez(q, hex('#1a1430'), 0.42), l = e_mez(q, hex('#fff8d8'), 0.35), k = hex('#2a1c2c'), v = hex('#3a5a78'), x1 = x0 + w, y1 = y0 + a;
  R.rect(x0 - 2, y0 - 3, x1 + 2, y0 - 1, s); R.rect(x0 - 2, y0 - 3, x1 + 2, y0 - 3, l); R.rect(x0 - 1, y0, x1 + 1, y1, k); R.rect(x0, y0, x1, y1 - 1, q);
  const n = Math.round(w / 8), p = w / n; for (let i = 0; i < n; i++) { const a0 = Math.round(x0 + i * p) + 1, a1 = Math.round(x0 + (i + 1) * p) - 1, m = y0 + Math.round(a * 0.56); R.rect(a0, y0 + 2, a1, m, k); R.rect(a0 + 1, y0 + 3, a1, m, v); R.linea(a0 + 1, m - 2, a1, y0 + 4, hex('#a8d0e0')); R.rect(a0, Math.round((y0 + m) / 2) + 1, a1, Math.round((y0 + m) / 2) + 1, q); R.rect(a0, m + 3, a1, y1 - 2, s); R.rect(a0 + 1, m + 4, a1, y1 - 2, q); R.rect(a0, m + 3, a1, m + 3, s); R.pset(a1, y1 - 2, l); }
  R.rect(x0, y0 + Math.round(a * 0.56) + 1, x1, y0 + Math.round(a * 0.56) + 1, l); for (const x of [x0 + 2, Math.round((x0 + x1) / 2), x1 - 4]) { R.rect(x, y1 + 1, x + 2, y1 + 3, hex('#d8b46e')); R.rect(x, y1 + 4, x + 1, y1 + 5, hex('#96745e')); }
}

// puerta de madera con montante, y ventana con persianas
function e_puertaR(R, x0, y0, x1, y1, c) { const q = hex(c), s = e_mez(q, hex('#1a1430'), 0.45), l = e_mez(q, hex('#fff8d8'), 0.3), m = (x0 + x1) >> 1; R.rect(x0 - 3, y0 - 4, x1 + 3, y0 - 1, hex('#f0d898')); R.rect(x0 - 3, y0 - 1, x1 + 3, y0 - 1, hex('#ba9460')); R.rect(x0 - 3, y0, x0 - 1, y1, hex('#ecd088')); R.rect(x1 + 1, y0, x1 + 3, y1, hex('#ba9460')); R.rect(x0, y0, x1, y1, s); R.rect(x0 + 1, y0 + 1, x1 - 1, y0 + 5, hex('#4a6a88')); R.linea(x0 + 2, y0 + 4, x0 + 5, y0 + 1, hex('#a8d0e0')); for (const [a, b] of [[x0 + 1, m - 1], [m + 1, x1 - 1]]) { R.rect(a, y0 + 7, b, y1, q); for (const [c0, c1] of [[y0 + 9, y0 + 16], [y0 + 19, y1 - 3]]) { R.rect(a + 1, c0, b - 1, c1, s); R.rect(a + 2, c0 + 1, b - 1, c1, q); R.rect(a + 2, c1, b - 1, c1, l); } } R.rect(m + 2, y0 + 17, m + 3, y0 + 18, hex('#f0c850')); R.rect(x0 - 4, y1 + 1, x1 + 4, y1 + 2, hex('#f4dea4')); }

function e_ventanaR(R, x0, y0, w, a, c) { const q = hex(c), s = e_mez(q, hex('#1a1430'), 0.4); R.rect(x0 - 2, y0 - 2, x0 + w + 2, y0 - 1, hex('#f4dea4')); R.rect(x0 - 1, y0, x0 + w + 1, y0 + a, hex('#3a2838')); for (const [i0, i1] of [[x0, x0 + (w >> 1) - 1], [x0 + (w >> 1) + 1, x0 + w]]) for (let y = y0; y <= y0 + a; y++) R.rect(i0, y, i1, y, y & 1 ? s : q); R.rect(x0 - 3, y0 + a + 1, x0 + w + 3, y0 + a + 2, hex('#f0d898')); R.rect(x0 - 3, y0 + a + 3, x0 + w + 3, y0 + a + 3, hex('#96745e')); }

// una higuera chumba: palas ovaladas unas sobre otras, con espinas, flores amarillas e higos rojos
function e_chumbera(R, x, s, n, k = 0, t = 0, esc = 1) { const c0 = hex('#2c4a38'), c1 = hex('#4a7a48'), c2 = hex('#6e9e58'), c3 = hex('#a0c470'), pala = (cx, cy, rx, ry, inc) => { for (let j = -ry - 1; j <= ry + 1; j++) for (let i = -rx - 1; i <= rx + 1; i++) { const u = i - j * inc, d = (u / (rx + 0.3)) ** 2 + (j / (ry + 0.3)) ** 2; if (d > 1.0 && d < 1.0 + 1.7 / rx) R.pset(cx + i, cy + j, hex('#1e2c2c')); else if (d <= 1) { const l = -u / rx * 0.6 - j / ry * 0.6; R.pset(cx + i, cy + j, l > 0.45 ? c3 : l < -0.42 ? c1 : ((i * 2 + j * 3 + 60) % 7 === 0 ? c3 : c2)); if (l < -0.75) R.pset(cx + i, cy + j, c0); } } };
  const P = [[0, 0, 0]]; for (let q = 1; q < n; q++) { const [px, py] = P[Math.floor((q - 1) / 2)], la = q & 1 ? -1 : 1; P.push([px + la * (3.6 + h(q, k, 320) * 2) * esc, py + (6.4 + h(q, k, 321) * 2.4) * esc, la]); }
  P.forEach(([i, j, la], q) => { const v = Math.round(Math.sin(t * 1.2 + q + k) * (j > 14 * esc ? 0.6 : 0)); pala(Math.round(x + i) + v, Math.round(s - 5 * esc - j), Math.round(3.4 * esc), Math.round(4.6 * esc), la * 0.25); });
  P.slice(Math.floor(n / 2)).forEach(([i, j], q) => { const X = Math.round(x + i + (q % 3 - 1) * 2 * esc), Y = Math.round(s - 10.6 * esc - j); R.pset(X, Y, hex(q % 3 ? '#e04a3a' : '#ffd84a')); R.pset(X, Y - 1, hex(q % 3 ? '#ff8a5a' : '#fff0a0')); if (esc > 1) { R.pset(X + 1, Y, hex(q % 3 ? '#b03030' : '#e0a830')); R.pset(X + 1, Y - 1, hex(q % 3 ? '#e04a3a' : '#ffd84a')); } }); }

// el burro (26 px con las orejas), que mastica, espanta moscas con la cola y mueve las orejas; mira hacia dir
function e_burro(R, x, s, t, dir = 1) {
  const A = { a: hex('#8c8494'), s: hex('#5e5866'), l: hex('#b4acb8'), m: hex('#ece4e4'), h: hex('#241c2a'), n: hex('#3a3440') }, X = (i) => Math.round(x + i * dir), P = [], px = (i, j, c) => P.push([X(i), s - j, A[c]]), fila = (a, b, j, c) => { for (let i = a; i <= b; i++) px(i, j, c); };
  const ma = Math.floor(t * 5) % 2 && Math.sin(t * 0.8) > -0.2 ? 1 : 0, or = Math.sin(t * 1.7) > 0.8 ? 1 : 0, co = Math.round(Math.sin(t * 2.6) * 1.6), pa = Math.sin(t * 0.9) > 0.93 ? 1 : 0;
  for (let j = 9; j <= 16; j++) fila(-10, 5, j, j === 16 ? 'l' : j < 11 ? 's' : 'a'); fila(-9, 3, 9, 'm'); for (const [i, f] of [[-9, 0], [-6, 1], [1, 1], [4, 0]]) for (let j = f && pa ? 1 : 0; j <= 9; j++) { px(i, j, j < 1 ? 'h' : j < 4 ? 's' : 'a'); px(i + 1, j, j < 1 ? 'h' : 's'); }
  for (let j = 8; j <= 14; j++) px(-11 + (j < 11 ? co : 0), j, 'n'); px(-11 + co, 7, 'h'); px(-12 + co, 7, 'h');
  for (let j = 13; j <= 20; j++) fila(3, 7, j, 'a'); for (let j = 15; j <= 22; j++) px(3, j, 'n'); for (let j = 17; j <= 22; j++) fila(6, 11, j, j === 22 ? 'l' : 'a'); fila(10, 13, 16 - ma, 'm'); fila(10, 13, 17, 'm'); fila(11, 13, 18, 'l'); px(13, 18, 'h'); px(12, 15 - ma, 's'); px(8, 20, 'h'); px(8, 21, 'l');
  for (let j = 23; j <= 28; j++) { px(6 - (j > 25 ? or : 0), j, j === 28 ? 'h' : 'a'); px(7 - (j > 25 ? or : 0), j, 'm'); px(9, j, j === 28 ? 'h' : 's'); }
  for (let j = 18; j <= 22; j++) px(10, j, j === 20 ? 'm' : 'n'); fila(-3, 1, 17, 'n'); for (let j = 10; j <= 16; j++) px(-1, j, 'n');
  for (const [a, b] of P) for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (b + j <= s) R.pset(a + i, b + j, A.h); for (const [a, b, c] of P) R.pset(a, b, c); return [X(5), s - 12]; }

// el paisaje de fondo de Paola: el puerto, los pueblos de piedra dorada y las cúpulas, con bruma
function e_pueblo(R, base, x0, x1, k, bruma, alto = 1) {
  const aire = hex('#cfe0e8'), T = ['#f4dea4', '#e6c886', '#d4b070', '#f8e8b8'].map((c) => e_mez(hex(c), aire, bruma)), S = e_mez(hex('#96745e'), aire, bruma), O = e_mez(hex('#5a4458'), aire, bruma);
  for (let i = 0, x = x0; x < x1; i++) { const w = 9 + Math.floor(h(i, k, 330) * 13), a = Math.round((8 + h(i, k, 331) * 13) * alto); R.rect(x, base - a, Math.min(x1, x + w), base, T[i & 3]); R.rect(x + w - 2, base - a, Math.min(x1, x + w), base, S); R.rect(x, base - a, Math.min(x1, x + w), base - a, T[3]); if (h(i, k, 332) < 0.4) R.rect(x + 2, base - a - 3, x + 5, base - a - 1, T[(i + 1) & 3]);
    for (let y = base - a + 3; y < base - 2; y += 5) for (let u = x + 2; u < x + w - 3; u += 4) if (h(u, y, 333 + k) < 0.75 && u < x1) { R.rect(u, y, u + 1, y + 2, O); } x += w + 1; }
}

function e_cupula(R, cx, base, r, bruma, s = 1) { const aire = hex('#cfe0e8'), c = ['#fbe8b4', '#ecd088', '#c89c60', '#8a6a5a'].map((q) => e_mez(hex(q), aire, bruma)); for (let j = 0; j <= r; j++) { const w = Math.round(Math.sqrt(r * r - j * j) * 0.96); for (let i = -w; i <= w; i++) { const u = i / r, g = Math.abs(Math.sin(Math.asin(e_cl(i / (w + 0.5), -1, 1)) * 4)) < 0.22; R.pset(cx + i, base - j, g ? c[2] : u < -0.35 ? c[0] : u > 0.42 ? c[3] : u > 0.12 ? c[2] : c[1]); } }
  R.rect(cx - r - 1, base + 1, cx + r + 1, base + 2, c[0]); R.rect(cx - r, base + 3, cx + r, base + 10, c[1]); R.rect(cx + Math.round(r * 0.4), base + 3, cx + r, base + 10, c[2]); for (let i = -r + 2; i < r - 1; i += 5) R.rect(cx + i, base + 5, cx + i + 1, base + 9, c[3]); R.rect(cx - 2, base - r - 6, cx + 2, base - r, c[1]); R.rect(cx + 1, base - r - 6, cx + 2, base - r, c[3]); R.rect(cx - 1, base - r - 8, cx + 1, base - r - 7, c[0]); R.rect(cx, base - r - 12, cx, base - r - 9, c[3]);
  for (const d of [-1, 1]) { const x = cx + d * (r + 8); R.rect(x - 3, base - 8, x + 3, base + 12, c[1]); R.rect(x + 1, base - 8, x + 3, base + 12, c[2]); R.rect(x - 1, base - 5, x + 1, base - 1, c[3]); R.rect(x - 4, base - 9, x + 4, base - 9, c[0]); R.rect(x - 2, base - 12, x + 2, base - 10, c[1]); R.rect(x, base - 15, x, base - 13, c[3]); } }

const E_NUBES_DIA = [['#b8d8ee', '#e4f0f8', '#ffffff'], ['#a8d0ee', '#cce4f6', '#e8f4fc']].map((a) => a.map((c) => hex(c)));

// ·· obra: Paola, 1902, a pleno sol ··
const e_obraCielo = (R) => e_capa(R, 'obraCielo', () => { e_cieloFijo(R, ['#3f97dc', '#62b2ea', '#8eccf2', '#c4e4f4', '#ecefdc'], 100); });

const E_CASA_DER = (x) => (x < 232 ? 84 : x < 254 ? 70 : x < 262 ? 77 : x < 288 ? 63 : 56);   // el muro a medio levantar, en escalones

const e_obraFijo = (R) => e_capa(R, 'obra', () => {
  // el pueblo y las cúpulas, detrás de las casas
  e_pueblo(R, 96, 92, 226, 3, 0.45, 0.8); e_cupula(R, 176, 70, 11, 0.32); e_cupula(R, 116, 81, 6, 0.55); e_pueblo(R, 108, 92, 226, 7, 0.22, 0.9);
  for (let y = 102; y < 136; y++) for (let x = 90; x < 228; x++) { const q = e_vn(x / 6, y / 4, 339); if (y > 103 + q * 5) R.pset(x, y, hex(q > 0.62 ? '#82aa4e' : q > 0.4 ? '#568240' : '#365a34')); }
  e_chumbera(R, 104, 113, 9, 1); e_chumbera(R, 134, 113, 6, 2); e_chumbera(R, 204, 114, 9, 4);
  // el muro de piedra seca del huerto y sus chumberas
  const L = e_lienzo(); for (let y = 108; y <= 133; y++) for (let x = 92; x <= 226; x++) { const f = Math.floor((y - 108 + Math.sin(x * 0.09) * 1.5) / 5), c = Math.floor((x + f * 5 + h(f, 1, 340) * 7) / 8), i = (x + f * 5 + h(f, 1, 340) * 7) % 8, j = (y - 108 + Math.sin(x * 0.09) * 1.5) % 5; if (y < 111 && h(c, 2, 341) < 0.4) continue; e_pon(L, x, y, (i < 1 || j < 1 ? 0.34 : 0.62 + h(c, f, 342) * 0.28) * (0.94 + h(x, y, 343) * 0.12), 0, i < 3 ? -0.3 : 0.3, j < 2 ? -0.4 : 0.1); }
  // la casa de la izquierda, terminada; la de la derecha, a medio levantar
  e_sillares(L, 0, 38, 90, 134, { k: 344, v: 0.84 }); e_sillares(L, 91, 42, 95, 134, { k: 345, v: 0.5, w: 5, nx: 0.8 }); e_rec(L, 0, 34, 93, 37, 0.95, 0, 0, -0.6); e_sombraR(L, 0, 38, 90, 40, 0.68); e_rec(L, 0, 92, 91, 94, 0.96, 0, 0, -0.5); e_sombraR(L, 0, 95, 90, 97, 0.72); e_rec(L, 0, 128, 91, 134, 0.7);
  for (let x = 214; x < 320; x++) { const y0 = E_CASA_DER(x); e_sillares(L, x, y0 - ((y0 - 56) % 7), x, 136, { k: 346, v: 0.86, w: 15 }); } e_sillares(L, 212, 56, 319, 136, { k: 347, v: 0.86 }); for (let y = 0; y < 137; y++) for (let x = 209; x < 320; x++) if (y < E_CASA_DER(x) || x < 212) L.v[y * 320 + x] = -1; for (let x = 212; x < 320; x++) { const y = E_CASA_DER(x); e_pon(L, x, y, 1, 0, 0, -0.8); e_pon(L, x, y + 1, 0.94, 0, 0, -0.5); } e_sillares(L, 208, 86, 211, 136, { k: 348, v: 0.62, w: 5, nx: -0.4 });
  // el suelo de tierra y polvo de cantera, con rodadas, piedras y la sombra larga de la casa
  for (let y = 134; y < 180; y++) for (let x = 0; x < 320; x++) { const p = (y - 134) / 46, X = (x - 160) / (0.5 + p * 0.7), Z = Math.log(p + 0.25) * 30; let v = 0.78 + (e_vn(X / 22, Z / 5, 350) - 0.5) * 0.24 + (h(x >> 1, y, 351) - 0.5) * 0.06; const ro = Math.min(Math.abs(X + 40 + Z * 1.6), Math.abs(X + 14 + Z * 1.6), Math.abs(X - 150 + Z)); if (ro < 2.4) v *= ro < 1.1 ? 0.78 : 1.1; if (h(x >> 1, y, 352) < 0.014) v *= 1.24; else if (h(x >> 1, y - 1, 352) < 0.014) v *= 0.66; if (x < 104 - (y - 134) * 0.35 + Math.sin(y) * 0.8) v *= 0.68; if (y < 137) v *= 0.8; e_pon(L, x, y, v, 2, 0, -0.4); }
  // el hueco del depósito: brocal de piedra, pared cortada a pico y fondo en sombra
  const hu = (x, y) => y >= 150 && y <= 166 && x >= 124 - (y - 150) * 0.4 && x <= 186 + (y - 150) * 0.4; for (let y = 145; y <= 171; y++) for (let x = 108; x <= 202; x++) { if (hu(x, y)) { const j = y - 150; e_pon(L, x, y, (0.72 - j * 0.032) * (j % 5 === 0 ? 0.7 : 1) * e_tx(x, y, 354) * (x < 140 - j ? 0.62 : 1) * ((x + (j / 5 | 0) * 7) % 17 === 0 ? 0.7 : 1), 8, 0, 0); } else if (hu(x, y + 4) || hu(x, y - 5) || hu(x + 5, y) || hu(x - 5, y)) { const bl = (x + (y > 160 ? 6 : 0)) % 19; e_pon(L, x, y, (bl === 0 ? 0.45 : 0.96) * (0.95 + h(x >> 1, y >> 1, 355) * 0.08), 0, 0, -0.5); } } for (let x = 108; x < 206; x++) { e_osc(L, x, 172, 0.7); e_osc(L, x, 173, 0.84); }
  // el montón de tierra y cascajo que han sacado
  for (let x = 206; x <= 262; x++) { const u = (x - 234) / 28, al = Math.round(13 * (1 - Math.abs(u) ** 1.7) + e_vn(x / 5, 2, 356) * 3); for (let j = 0; j <= al; j++) { const y = 148 - j; e_pon(L, x, y, (0.66 + h(x >> 1, y >> 1, 357) * 0.26 - (u > 0.2 ? 0.16 : 0)) * (h(x, y, 358) < 0.08 ? 0.6 : 1), h(x >> 2, y >> 2, 359) < 0.35 ? 0 : 8, u < 0 ? -0.6 : 0.6, -0.4); } }
  for (const [x, s, w, a, k] of [[214, 151, 5, 4, 1], [252, 152, 6, 4, 2], [98, 146, 4, 3, 3], [84, 172, 5, 4, 4], [222, 172, 6, 4, 5], [106, 176, 3, 2, 6], [262, 176, 4, 3, 7]]) e_piedra(L, x, s, w, a, k);
  // sillares recién cortados, apilados
  for (const [x, y] of [[278, 150], [292, 151], [306, 152], [285, 143], [299, 144], [292, 136]]) { e_rec(L, x, y - 6, x + 12, y, 0.9); e_rec(L, x, y - 6, x + 12, y - 5, 1, 0, 0, -0.7); e_rec(L, x + 11, y - 5, x + 12, y, 0.6, 0, 0.8); for (let i = 0; i <= 12; i++) e_osc(L, x + i, y, 0.55); for (let i = 1; i < 11; i += 2) e_osc(L, x + i, y - 3 + (i & 2 ? 1 : 0), 0.86); }
  e_horneaSol(R, L, 'sol', -0.55, -0.75);
  // carpintería y color de la casa de la izquierda
  for (let x = 0; x < 92; x += 4) R.rect(x, 32, x + 2, 33, hex((x >> 2) & 1 ? '#f8e4a8' : '#ecd088')); e_balcon(R, 8, 58, 30, 25, '#3a8a5a'); e_balcon(R, 54, 58, 28, 25, '#b83a34'); e_puertaR(R, 16, 100, 30, 133, '#2e6a8a'); e_ventanaR(R, 50, 104, 12, 16, '#3a8a5a'); e_puertaR(R, 70, 100, 83, 133, '#8a3a30');
  for (const [x, c] of [[46, '#e05a6a'], [66, '#ffb040']]) { R.rect(x, 124, x + 5, 129, hex('#b06a44')); R.rect(x, 124, x + 5, 124, hex('#e0a070')); for (let i = 0; i < 9; i++) R.pset(x - 1 + Math.floor(h(i, x, 360) * 8), 119 + Math.floor(h(i, x, 361) * 5), hex(i % 3 ? '#568240' : c)); }
  // la hornacina con su farolillo entre los balcones, el bajante y los hierros de atar
  R.disco(47, 64, 5, hex('#96745e')); R.rect(42, 64, 52, 76, hex('#96745e')); R.disco(47, 64, 4, hex('#5e4a78')); R.rect(43, 64, 51, 75, hex('#5e4a78')); R.rect(41, 77, 53, 78, hex('#fff4cc')); R.rect(42, 79, 52, 79, hex('#96745e')); for (let j = 0; j < 9; j++) { const w = j < 2 ? 0 : j < 4 ? 1 : 2; R.rect(47 - w, 67 + j, 47 + w, 67 + j, hex(j < 2 ? '#f0c8a0' : '#f8f0dc')); if (w) R.pset(47 + w, 67 + j, hex('#b8a8b0')); } R.rect(46, 82, 48, 86, hex('#3a2838')); R.pset(47, 83, hex('#ffe08a')); R.pset(47, 84, hex('#ffb040'));
  R.rect(89, 40, 90, 131, hex('#7a8a7a')); R.rect(89, 40, 89, 131, hex('#a8b8a0')); for (const y of [52, 76, 104]) R.rect(88, y, 91, y, hex('#4a4a58')); R.anillo(42, 118, 2, hex('#4a3a48'));
  // las ventanas sin carpintería de la casa nueva, con la sombra dentro
  for (const [x0, y0, x1, y1] of [[226, 100, 240, 134], [262, 104, 276, 124], [296, 104, 310, 124], [264, 72, 276, 88]]) { R.rect(x0 - 2, y0 - 4, x1 + 2, y0 - 1, hex('#fcecc0')); R.rect(x0, y0, x1, y1, hex('#5a4058')); R.rect(x0, y0, x0 + 3, y1, hex('#8a6458')); R.rect(x0 + 4, y0, x1, y0 + 3, hex('#3e2c44')); for (let y = y0 + 3; y <= y1; y++) for (let x = x0 + 4; x <= x1; x++) if ((x + y) % 5 === 0) R.pset(x, y, hex('#6e5060')); if (y1 < 130) R.rect(x0 - 2, y1 + 1, x1 + 2, y1 + 2, hex('#f8e4a8')); }
  for (const x of [262, 276, 296, 310]) R.rect(x, 104, x, 124, hex('#b88a50'));
  // el andamio de palos y tablones
  for (const x of [218, 250, 284, 314]) { R.rect(x - 1, 52 + (x > 300 ? 6 : 0), x + 1, 140, hex('#4a3030')); R.rect(x - 1, 52 + (x > 300 ? 6 : 0), x, 140, hex('#b08048')); for (let y = 60; y < 138; y += 9) R.pset(x, y, hex('#7a5034')); } R.linea(219, 136, 249, 98, hex('#8e6238')); R.linea(251, 98, 283, 136, hex('#8e6238'));
  for (const [x0, x1, y] of [[212, 288, 97], [244, 319, 91]]) { R.rect(x0, y - 1, x1, y, hex('#dcb478')); R.rect(x0, y + 1, x1, y + 1, hex('#62402e')); for (let x = x0 + 5; x < x1; x += 14) R.pset(x, y, hex('#8e6238')); }
  for (const [x, y] of [[218, 97], [250, 97], [284, 97], [250, 91], [284, 91], [314, 91]]) { R.rect(x - 2, y - 1, x + 2, y + 2, hex('#e8d8a8')); R.pset(x - 1, y, hex('#a88a5c')); R.pset(x + 1, y + 1, hex('#a88a5c')); }
  // las patas de la cabria sobre el hueco
  for (const [x0, y0, x1, y1] of [[118, 158, 156, 104], [194, 158, 156, 104], [150, 148, 156, 104]]) { R.linea(x0 + 1, y0, x1 + 1, y1, hex('#4a3030')); R.linea(x0, y0, x1, y1, hex('#c89858')); } R.rect(153, 102, 159, 107, hex('#8e6238')); R.rect(153, 102, 159, 102, hex('#dcb478')); R.linea(152, 105, 160, 103, hex('#e8d8a8'));
});

function e_obraG(R, t, o) {
  R.copiar(e_obraCielo(R)); e_nubes(R, t, [[2, 60, 13, 30, 40, 1.1, 1], [3, 44, 9, 210, 58, 1.1, 1], [5, 74, 18, 110, 24, 2.4, 0], [6, 52, 13, 250, 46, 2.4, 0], [7, 38, 9, 20, 66, 0.6, 1], [8, 64, 15, 200, 22, 2.4, 0], [9, 46, 10, 300, 34, 1.6, 1], [10, 34, 7, 150, 44, 0.6, 1]], E_NUBES_DIA); e_gaviotas(R, t, [[40, 48, 9, 0], [160, 34, 7, 3], [230, 56, 11, 5]]);
  e_mar(R, t, 92, 226, 88, 98, ['#8cc4d8', '#4a9cc0', '#2e7eac'], '#e8f8ff');
  e_pega(R, e_obraFijo(R));
  // la ropa tendida en la azotea y la cortina del balcón, al viento
  { const y0 = 26; R.linea(6, y0, 88, y0 - 1, hex('#7a6a68')); for (const x of [6, 88]) R.rect(x, y0 - 2, x, 32, hex('#8e6238')); [['#f8f4ec', 9], ['#7aa8d0', 7], ['#f0d8a0', 10], ['#d86a5a', 6], ['#f8f4ec', 8]].forEach(([c, w], k) => { const x0 = 48 + k * 9; if (x0 + 8 > 88) return; for (let i = 0; i < Math.min(w, 8); i++) for (let j = 0; j < 6; j++) R.pset(x0 + i + Math.round(Math.sin(t * 3 + k + j * 0.6) * j * 0.22), y0 + 1 + j, j === 5 || i === 7 ? e_mez(hex(c), hex('#4a4a78'), 0.3) : hex(c)); }); }
  // los canteros del andamio, el sillar que sube con la polea y quien lleva tablas
  const u = (t * 0.16) % 1, sy = u < 0.6 ? 132 - u / 0.6 * 48 : u < 0.8 ? 84 : 84 + (u - 0.8) / 0.2 * 48; R.linea(236, 60, 236, Math.round(sy) - 5, hex('#6a5a50')); R.linea(228, 60, 250, 58, hex('#8e6238')); R.linea(228, 61, 250, 59, hex('#4a3030')); R.disco(236, 61, 2, hex('#4a3030')); R.pset(236, 61, hex('#e8d8a8')); if (u < 0.8) { R.rect(231, Math.round(sy) - 4, 241, Math.round(sy) + 1, hex('#5a4458')); R.rect(232, Math.round(sy) - 3, 240, Math.round(sy), hex('#f0d898')); R.rect(232, Math.round(sy) - 3, 240, Math.round(sy) - 3, hex('#fff4cc')); R.linea(236, Math.round(sy) - 7, 231, Math.round(sy) - 4, hex('#6a5a50')); R.linea(236, Math.round(sy) - 7, 241, Math.round(sy) - 4, hex('#6a5a50')); }
  const dia = { l: 1, borde: '#2a1c2c' }; e_fig(R, 262, 89, t, { ...dia, acc: 'pica', dir: 1, k: 2, ropa: '#e8e0d0', gorra: '#8a7050' }); e_fig(R, 300, 89, t, { ...dia, acc: 'pica', dir: -1, k: 5, ropa: '#6a86a8', gorra: '#5a4a58' }); e_fig(R, 225, 95, t, { ...dia, acc: 'pie', dir: 1, k: 3, ropa: '#a84e34', gorra: '#6a5a4a', sinSombra: true });
  // el gato del pretil: se lame, mira y mueve la cola
  { const x = 20, y = 31, c = hex('#e88a3a'), k = hex('#3a2430'), m = Math.sin(t * 1.3) > 0.4 ? 1 : 0, q = Math.round(Math.sin(t * 2.2) * 1.5); for (let j = 0; j < 5; j++) R.rect(x - 1, y - j, x + 4 - (j >> 1), y - j, j === 2 ? hex('#c8682a') : c); R.rect(x - 3, y - 7 + m, x + 1, y - 4 + m, c); R.pset(x - 3, y - 8 + m, c); R.pset(x + 1, y - 8 + m, c); R.pset(x - 2, y - 6 + m, k); R.pset(x, y - 6 + m, k); R.pset(x - 1, y - 5 + m, hex('#fff0e0')); for (let j = 0; j < 5; j++) R.pset(x + 5 + (j > 2 ? q : 0), y - j, c); }
  // en el camino del huerto: una vecina con su cántaro y un hombre con una carretilla que pasa
  { const p = (t * 7 + 30) % 190, x = 98 + p * 0.62; if (p < 180) e_fig(R, x, 137, t, { ...dia, acc: 'anda', dir: 1, k: 1, ropa: '#3a4a78', pelo: '#241c2a' }); }
  // el burro con su carro de piedra
  { const s = 146, x = 250; R.linea(x - 6, s - 11, x + 26, s - 10, hex('#4a3030')); R.linea(x - 6, s - 12, x + 26, s - 11, hex('#b88a50')); R.rect(x + 6, s - 14, x + 32, s - 9, hex('#4a3030')); R.rect(x + 7, s - 13, x + 31, s - 10, hex('#a8583a')); R.rect(x + 7, s - 13, x + 31, s - 13, hex('#e08a50')); for (const i of [8, 17]) { R.rect(x + i, s - 20, x + i + 8, s - 15, hex('#96745e')); R.rect(x + i, s - 20, x + i + 7, s - 16, hex('#f0d898')); } R.rect(x + 13, s - 26, x + 21, s - 21, hex('#96745e')); R.rect(x + 13, s - 26, x + 20, s - 22, hex('#f8e4a8'));
    for (let i = -10; i <= 40; i++) R.pset(x + i, s + 1, hex('#8a6a5c')); R.anillo(x + 19, s - 7, 7, hex('#3a2430')); R.anillo(x + 19, s - 7, 6, hex('#b88a50')); for (const a of [0.3, 1.35, 2.4, 3.44, 4.5, 5.55]) R.linea(x + 19, s - 7, Math.round(x + 19 + Math.cos(a) * 5), Math.round(s - 7 + Math.sin(a) * 5), hex('#8e6238')); R.disco(x + 19, s - 7, 1, hex('#e0a050')); e_burro(R, x - 5, s, t, -1); }
  // el cubo que sube y baja por el hueco con su cuerda (recortado al hueco)
  { const y = 146 + Math.sin(t * 0.7) * 14; R.recorte([110, 100, 200, 158]); R.linea(156, 106, 156, Math.round(y) - 6, hex('#e8d8a8')); for (let j = 0; j < 6; j++) for (let i = -4 + (j > 3 ? 1 : 0); i <= 4 - (j > 3 ? 1 : 0); i++) R.pset(156 + i, Math.round(y) - 5 + j, Math.abs(i) === 4 || j === 5 ? hex('#3a2430') : j === 1 ? hex('#a8a8b8') : i < 0 ? hex('#b88a50') : hex('#8e6238')); R.recorte(null); }
  // el polvo dorado que levanta la brisa y las lagartijas del muro
  for (let i = 0; i < 16; i++) { const x = (h(i, 1, 365) * 340 + t * (9 + h(i, 2, 365) * 12)) % 340 - 10, y = 140 + h(i, 3, 365) * 36 + Math.sin(t * 1.3 + i) * 2; for (let k = 0; k < 3; k++) R.pset(Math.round(x + k), Math.round(y), e_mez(R.pget(Math.round(x + k), Math.round(y)), hex('#fff4d0'), 0.35)); }
  return { suelo: 162, libre: [40, 276], hueco: [118, 150, 192, 166], fondoHueco: 174, puertas: [[16, 30, 133], [70, 83, 133]], burro: [245, 146], cabria: [156, 104], cubo: [156, Math.round(146 + Math.sin(t * 0.7) * 14)], horizonte: 88 };
}

// ·· obra de cerca: el corte del depósito y la sala que nadie sabe que está debajo ··
const e_corteCielo = (R) => e_capa(R, 'corteCielo', () => e_cieloFijo(R, ['#4fa2e2', '#74bcec', '#a4d6f2', '#dcecec'], 44));

const e_corteArriba = (R) => e_capa(R, 'corteArriba', () => {
  const L = e_lienzo(), su = (x) => 34 + Math.round(Math.sin(x * 0.07) * 1.2), pozo = (x) => x >= 62 && x <= 258;
  e_pueblo(R, 34, 0, 62, 11, 0.1, 0.7); e_pueblo(R, 34, 258, 320, 12, 0.34, 0.45); e_cupula(R, 40, 18, 5, 0.3);
  // la tierra en corte: humus con raíces, tierra roja, cascajo y la caliza en estratos
  for (let y = 30; y <= 103; y++) for (let x = 0; x < 320; x++) { if (y < su(x) || (pozo(x) && y < 88)) continue; const j = y - su(x), o = e_vn(x / 24, 1, 370) * 5; let v, m = 0; if (j < 5) { v = 0.36 + h(x >> 1, y >> 1, 371) * 0.2; m = 8; } else if (j < 13 + o) { v = 0.5 + h(x >> 1, y >> 1, 372) * 0.16; m = 1; if (h(x >> 1, y >> 1, 373) < 0.1) { m = 0; v = 0.8; } } else { const e = y + Math.sin(x * 0.03) * 3 + e_vn(x / 30, 2, 374) * 4, b = Math.floor(e / 8); v = 0.7 + h(b, 3, 375) * 0.16 + (e % 8 < 1 ? -0.2 : 0) + (h(x >> 1, y >> 1, 376) - 0.5) * 0.1; if (h(x >> 2, y >> 1, 377) < 0.05) v -= 0.16; if (Math.abs(e_vn(x / 14, y / 20, 378) - 0.5) < 0.012) v *= 0.6; } e_pon(L, x, y, v, m, 0, 0); }
  // la pared del fondo del depósito, cortada a pico, con el sol que entra en diagonal
  for (let y = 24; y < 88; y++) for (let x = 62; x <= 258; x++) { if (y < 36) continue; const f = Math.floor((y - 36) / 9), j = (y - 36) % 9, sombra = (x - 62) * 0.62 + 36 < y ? 0.62 : 1; let v = (0.86 - (y - 36) * 0.0012) * e_tx(x, y, 380) * (j === 0 ? 0.74 : j === 1 ? 1.08 : 1); if ((x + f * 11 + y) % 6 === 0 && h((x + y) >> 3, f, 381) < 0.5) v *= 0.84; if (x < 70) v *= 0.62; else if (x > 252) v *= 0.8; e_pon(L, x, y, v * sombra, 0, x < 70 ? 0.8 : x > 252 ? -0.6 : 0, j === 1 ? -0.4 : 0); }
  for (let x = 62; x <= 258; x++) { for (let j = 0; j < 4; j++) e_pon(L, x, 88 + j, j === 0 ? 0.98 : j === 1 ? 0.8 : 0.52, 0, 0, j < 2 ? -0.7 : 0); e_osc(L, x, 87, 0.6); e_osc(L, x, 86, 0.8); }
  for (const x of [61, 62, 258, 259]) for (let y = 36; y < 88; y++) e_osc(L, x, y, 0.5);
  for (let x = 54; x < 62; x++) for (let y = 30; y < 36; y++) e_pon(L, x, y, y < 32 ? 0.98 : 0.82, 0, 0, y < 32 ? -0.8 : 0); for (let x = 259; x < 268; x++) for (let y = 30; y < 36; y++) e_pon(L, x, y, y < 32 ? 0.98 : 0.76, 0, 0, y < 32 ? -0.8 : 0);
  // el cascajo arrancado, una espuerta y una pila de sillares
  for (const [x, s, w, a, k] of [[84, 88, 6, 5, 1], [94, 88, 4, 3, 2], [76, 88, 4, 4, 3], [236, 88, 5, 4, 4], [226, 88, 3, 2, 5]]) e_piedra(L, x, s, w, a, k); e_cesta(L, 246, 88, 7, 8, { llena: true });
  e_horneaSol(R, L, 'sol', 0.4, -0.8, 0.44, 0.5);
  // en la pared: la chaqueta y la gorra en su clavo, la línea de replanteo, el botijo y las herramientas apoyadas
  R.rect(104, 47, 105, 47, hex('#3a2430')); for (let j = 0; j < 15; j++) { const w = 3 + (j >> 2); for (let i = -w; i <= w; i++) R.pset(105 + i, 48 + j, Math.abs(i) === w || j === 14 ? hex('#2a2234') : i === 0 ? hex('#33304a') : i < 0 ? hex('#5a6284') : hex('#464c6c')); } for (let i = -4; i <= 4; i++) { R.pset(105 + i, 46, hex('#6a4a3a')); if (Math.abs(i) < 4) R.pset(105 + i, 45, hex('#8e6a4a')); }
  for (let x = 118; x < 250; x += 2) if (x % 10 < 6) R.pset(x, 44, hex('#b84a3a')); for (const x of [140, 184, 236]) { R.rect(x, 42, x, 46, hex('#b84a3a')); }
  for (let j = 0; j < 9; j++) { const w = [1, 1, 2, 4, 4, 4, 4, 3, 3][j]; for (let i = -w - 1; i <= w + 1; i++) R.pset(212 + i, 79 + j, Math.abs(i) > w ? hex('#4c2632') : i < -w / 3 ? hex('#f4c490') : i > w / 3 ? hex('#b06a44') : hex('#d89460')); } R.pset(216, 80, hex('#d89460')); R.pset(217, 79, hex('#d89460'));
  R.linea(200, 87, 206, 58, hex('#4a3030')); R.linea(199, 87, 205, 58, hex('#b88a50')); for (let i = -6; i <= 6; i++) R.pset(205 + i, 58 + Math.round(i * i * 0.07), hex(i < 0 ? '#8a8a98' : '#5a5a6a')); R.linea(192, 87, 194, 64, hex('#4a3030')); R.linea(191, 87, 193, 64, hex('#dcb478')); for (let j = 0; j < 7; j++) R.rect(190 - (j < 5 ? 1 : 0), 81 + j, 193 + (j < 5 ? 1 : 0), 81 + j, hex(j ? '#7a7a8c' : '#a8a8b8'));
  // la hierba seca del borde, las raíces y la escalera de mano
  for (let x = 0; x < 320; x++) if (!(x > 52 && x < 269)) { const y = su(x); R.pset(x, y, hex('#82aa4e')); R.pset(x, y + 1, hex('#568240')); if (h(x, 1, 382) < 0.5) R.pset(x, y - 1, hex(h(x, 2, 382) < 0.4 ? '#d8c060' : '#82aa4e')); }
  for (const [x0, k] of [[14, 1], [38, 2], [284, 3], [306, 4]]) { let x = x0; for (let y = 38; y < 38 + 16 + h(k, 1, 383) * 10; y++) { x += (h(y, k, 384) - 0.5) * 2.2; R.pset(Math.round(x), y, hex('#58403e')); if (h(y, k, 385) < 0.2) R.pset(Math.round(x) + 1, y, hex('#7e5c44')); } }
  for (const x of [72, 82]) { R.rect(x, 26, x + 2, 87, hex('#4a3030')); R.rect(x, 26, x + 1, 87, hex('#dcb478')); } for (let y = 31; y < 86; y += 7) { R.rect(74, y, 82, y + 1, hex('#b88a50')); R.rect(74, y + 1, 82, y + 1, hex('#62402e')); }
});

const E_BAJO_C = [[-190, 190, -40, 60, 'r', { v: 0.62 }], [-190, 190, 26, 32, 'b', { v: 0.8, so: 4 }], [-30, 30, -34, 24, 'r', { v: 0.5 }], [-26, -15, -34, 13, 'b', { v: 0.82 }], [15, 26, -34, 13, 'b', { v: 0.82 }], [-30, 30, 13, 22, 'b', { v: 0.88, so: 5 }], [-15, 15, -34, 13, 'h', { v: 0.4, g: 1 }], [-10, 10, -34, 6, 'r', { v: 0.3, g: 1 }],
  ...[-1, 1].flatMap((s) => { const c = (a, b, ...r) => (s > 0 ? [a, b, ...r] : [-b, -a, ...r]); return [c(38, 50, -34, 26, 'p', { v: 0.78 }), c(54, 80, -34, 18, 'r', { v: 0.48 }), c(58, 76, -24, 10, 'b', { v: 0.72 }), c(63, 71, -18, 4, 'h', { v: 0.24 }), c(84, 96, -34, 26, 'p', { v: 0.78 }), c(102, 134, -34, 20, 'r', { v: 0.46 }), c(105, 113, -34, 8, 'b', { v: 0.8 }), c(123, 131, -34, 8, 'b', { v: 0.8 }), c(102, 134, 8, 17, 'b', { v: 0.86, so: 4 }), c(113, 123, -34, 8, 'h', { v: 0.3, g: 1 }), c(138, 150, -34, 26, 'p', { v: 0.76 })]; })];

const e_bajoL = () => e_una('bajo', () => { const L = e_lienzo(0.4); e_muro(L, E_BAJO_C, { hor: 134, k: 0.12, sem: 390, tos: 0.7, y0: 100 }); e_suelo(L, () => 168, { k: 391, v: 0.74 });
  e_roca(L, (x, y) => y >= 98 && y < 104 + e_vn(x / 9, 3, 392) * 5, { k: 393, v: 0.5 }); e_vasija(L, 60, 172, E_OLLA, { banda: 6, puntos: true }); e_vasija(L, 74, 174, E_CUENCO, { banda: 2 }); e_vasija(L, 262, 173, E_JARRA, { banda: 7 }); e_piedra(L, 226, 175, 6, 5, 3); e_piedra(L, 100, 176, 5, 4, 5); return L; });

function e_obraC(R, t, o) {
  const ro = e_cl(o.rotura ?? 0), ab = e_paso(0.12, 0.5, ro), sol = e_paso(0.25, 0.75, ro), CX = 154, an = 13 * ab, sala = 172;
  R.copiar(e_corteCielo(R)); e_nubes(R, t, [[5, 70, 16, 60, 14, 2.2, 0], [6, 50, 12, 210, 22, 2.2, 0], [2, 44, 9, 150, 28, 1, 1]], E_NUBES_DIA); e_gaviotas(R, t, [[90, 18, 8, 1], [200, 26, 6, 4]]);
  const L = e_bajoL(), z = { x0: CX - an * 0.8, x1: CX + an * 0.8, y0: 98, X0: CX - 4 - an * 1.9, X1: CX + 10 + an * 2.2, y1: 174, f: 0.5 * sol };
  e_luz(R, L, { juego: 'fria', y0: 98, amb: 0.19 + sol * 0.03, ambG: { 1: 0.12 }, haz: sol > 0 ? z : null, luces: [{ x: CX, y: 172, r: 130, f: 0.62 * sol, g: 0 }, { x: CX, y: 108, r: 70, f: 0.35 * sol, g: 0 }, { x: CX, y: 160, r: 40, f: 0.5 * sol, g: 1 }, ...(o.farol ? [{ x: o.farol[0], y: o.farol[1], r: 80, f: 0.8 }] : [])] });
  // una gota que cae en la oscuridad, cada poco: ahí abajo hay sitio
  { const u = (t % 1.9) / 0.7, x = 206; if (u < 1) R.pset(x, Math.round(107 + u * u * 66), hex('#a8c8d8')); else { const r = (u - 1) * 7; if (r < 9) for (const d of [-1, 1]) for (let i = 0; i < 2; i++) R.pset(Math.round(x + d * r) + i, 174, hex('#7a90a4')); } }
  if (sol > 0) e_haz(R, t, z, 0.8 * sol);
  e_pega(R, e_corteArriba(R), 0, 107);
  // la capa fina: su cara de abajo, irregular; y al romperse, el agujero con el filo encendido, las grietas y los cascotes
  const bo = (y, s) => an * (0.72 + 0.5 * h((y + 200) >> 1, s, 394)) * (1 - (y - 88) * 0.012); if (ro > 0.02) { const gr = e_paso(0, 0.2, ro); for (const [d, k] of [[-1, 1], [1, 2], [-0.5, 3], [0.6, 4]]) { let x = CX, y = 88; const n = Math.round(26 * gr); for (let i = 0; i < n; i++) { x += d; y += h(i, k, 395) < 0.62 ? 1 : 0; if (y < 104) { R.pset(Math.round(x), y, hex('#4a3040')); if (h(i, k, 396) < 0.4) R.pset(Math.round(x), y + 1, hex('#fff4cc')); } } }
    if (an > 1) for (let y = 86; y <= 106; y++) { const a = Math.round(CX - bo(y, 1)), b = Math.round(CX + bo(y, 2)); for (let x = a; x <= b; x++) { const i = y * 320 + x; if (y < 88) { continue; } const bri = e_mez(hex('#5a4a50'), hex('#fff2c4'), 0.4 + 0.55 * sol - (y - 88) * 0.016 + e_by(x, y) * 0.2); R.buf[i] = bri; } if (y >= 88) { R.pset(a - 1, y, hex('#fff4cc')); R.pset(a - 2, y, hex('#6e5660')); R.pset(b + 1, y, hex('#d8b46e')); R.pset(b + 2, y, hex('#6e5660')); } }
    // los cascotes que caen (dependen de o.rotura, para que la escena los lleve al ritmo del golpe), con su polvo
    for (let i = 0; i < 20; i++) { const u = (ro - 0.14 - h(i, 1, 397) * 0.3) / 0.36; if (u < 0) continue; const s = Math.min(1, u), lej = (h(i, 2, 397) + h(i, 3, 397) - 1) * 46, x = Math.round(CX + lej * (0.3 + 0.7 * s)), y = Math.round(94 + s * s * (sala - 92 + h(i, 5, 397) * 6 - Math.max(0, 9 - Math.abs(lej) * 0.6))), w = 1 + Math.round(h(i, 4, 397) * 3.4), al = Math.max(2, Math.round(w * 1.3)), c = sol > 0.5 ? ['#b48c5c', '#e0bc78', '#fff4d0'] : ['#665a5e', '#94805e', '#c6a86a'];
      for (let j = 0; j <= al; j++) { const ww = Math.round(w * (j === al ? 0.5 : j === 0 ? 0.8 : 1)), d = Math.round((h(i, 6, 397) - 0.5) * j); for (let q = -ww - 1; q <= ww + 1; q++) R.pset(x + q + d, y - j, Math.abs(q) > ww ? hex('#2a2030') : hex(c[j >= al - 1 ? 2 : q > ww * 0.3 ? 0 : 1])); } for (let q = -w; q <= w; q++) R.pset(x + q, y + 1, hex('#2a2030')); }
    if (ro > 0.45) for (let i = 0; i < 46; i++) { const e = e_paso(0.45, 1, ro), x = Math.round(CX + (h(i, 6, 398) - 0.5) * 100 * (0.4 + e) + Math.sin(t + i) * 3), y = Math.round(170 - h(i, 7, 398) * 30 * e - ((t * 3 + i) % 6)); if (e_by(x, y) + 0.5 < 0.6 && y < 179) { R.pset(x, y, e_mez(R.pget(x, y), hex('#f0dca8'), 0.4)); R.pset(x + 1, y, e_mez(R.pget(x + 1, y), hex('#f0dca8'), 0.25)); } } }
  // arriba: el cubo que cuelga y se mece, un vecino que se asoma al borde y la hierba al viento
  { const s = Math.sin(t * 1.2) * 3, y = 58, x = Math.round(214 + s); R.linea(214, 22, x, y, hex('#e8d8a8')); R.linea(212, 22, 262, 28, hex('#62402e')); R.linea(212, 21, 262, 27, hex('#dcb478')); R.disco(214, 22, 2, hex('#4a3030')); for (let j = 0; j < 8; j++) { const w = j < 5 ? 5 : 4; R.rect(x - w, y + j, x + w, y + j, hex('#3a2430')); R.rect(x - w + 1, y + j, x + w - 1, y + j, hex(j === 0 ? '#3a2838' : j === 2 || j === 6 ? '#a8a8b8' : '#b88a50')); if (j && j !== 2 && j !== 6) R.rect(x + 1, y + j, x + w - 1, y + j, hex('#8e6238')); } R.linea(x - 5, y, x, y - 5, hex('#8a8a98')); R.linea(x + 5, y, x, y - 5, hex('#8a8a98')); }
  e_fig(R, 264, 29, t, { acc: 'pie', dir: -1, k: 2, l: 1, ropa: '#c86a4a', gorra: '#5a4a58', borde: '#2a1c2c', sinSombra: true }); e_fig(R, 46, 33, t, { acc: 'cava', dir: -1, k: 4, l: 1, ropa: '#6a86a8', gorra: '#8a7050', borde: '#2a1c2c', sinSombra: true });
  for (let i = 0; i < 9; i++) { const x = i < 5 ? 3 + i * 9 : 276 + (i - 5) * 11, d = Math.round(Math.sin(t * 2 + i) * 1.2); R.pset(x, 32, hex('#82aa4e')); R.pset(x, 31, hex('#a8b858')); R.pset(x + d, 30, hex('#e8d078')); }
  return { suelo: 88, libre: [90, 232], roca: [88, 104], rotura: [CX, 88, Math.round(an)], salaSuelo: sala, sala: [0, 106, 319, 179], pozo: [62, 258], escalera: [72, 84], puertaSala: [145, 169, 168] };
}

// ·· templo: los templos de arriba, hacia el 3000 a. C. ··
const E_NUBES_OCASO = [['#b0608a', '#ec9a78', '#ffdc9c'], ['#c0707c', '#e08c74', '#f8b880'], ['#8a5088', '#b8687c', '#e08a74']].map((a) => a.map((c) => hex(c)));

const e_ocasoCielo = (R, k, hor, sx, sy) => e_capa(R, k, () => { e_cieloFijo(R, ['#5a4a94', '#8c5c9c', '#c87288', '#f09a6c', '#fcc870', '#ffe49a'], hor); const B = R.buf; for (let y = Math.max(0, sy - 60); y <= hor; y++) for (let x = Math.max(0, sx - 74); x <= Math.min(319, sx + 74); x++) { const d = Math.hypot(x - sx, (y - sy) * 1.3); if (d < 74) { const q = (1 - d / 74); if (q > (e_by(x, y) + 0.5) * 0.9) B[y * 320 + x] = e_mez(B[y * 320 + x], hex('#fff0b0'), 0.32); } } R.disco(sx, sy, 11, hex('#ffd878')); R.disco(sx, sy, 9, hex('#fff2b0')); R.disco(sx - 1, sy - 2, 6, hex('#fffbe0')); });

// el acantilado: por dónde va el borde de la tierra a la derecha
const e_filo = (y) => 262 + (y - 116) * 0.62 + Math.sin(y * 0.42) * 2.4 + (h(y >> 1, 1, 400) - 0.5) * 3;

const E_TEMPLO_C = [
  // hiladas altas, cada una un poco más adentro
  [-104, 104, 56, 64, 'b', { v: 0.8, so: 2, canto: 1 }], [-108, 108, 47, 57, 'b', { v: 0.84, so: 3, canto: 1 }], [-112, 112, 36, 48, 'b', { v: 0.9, so: 5 }],
  [-112, 112, -34, 36, 'r', { v: 0.5 }],
  ...[-1, 1].flatMap((s) => { const c = (a, b, ...r) => (s > 0 ? [a, b, ...r] : [-b, -a, ...r]); return [c(34, 53, -34, 37, 'b', { v: 0.88, canto: 3 }), c(54, 72, -34, 33, 'b', { v: 0.8, canto: 3 }), c(73, 92, -34, 38, 'b', { v: 0.88, canto: 3 }), c(93, 112, -34, 31, 'b', { v: 0.8, canto: 3 }), c(26, 112, -34, -26, 'b', { v: 0.94, so: 2 })]; }),
  [-32, 32, -34, 36, 'r', { v: 0.5 }], [-28, -15, -34, 14, 'b', { v: 0.94, canto: 3 }], [15, 28, -34, 14, 'b', { v: 0.94, canto: 3 }], [-33, 33, 14, 27, 'b', { v: 1, so: 6, canto: 3 }],
  [-15, 15, -34, 14, 'h', { v: 0.36 }], [-12, -7, -30, 6, 'b', { v: 0.44, canto: 1 }], [7, 12, -30, 6, 'b', { v: 0.44, canto: 1 }], [-13, 13, 6, 12, 'b', { v: 0.5, so: 3, canto: 1 }], [-7, 7, -30, 6, 'h', { v: 0.2 }]];

const e_temploFijo = (R) => e_capa(R, 'templo', () => {
  for (let y = 84; y < 124; y++) for (let x = 0; x < 262; x++) { const c1 = 92 - Math.sin(x * 0.03) * 5 + Math.max(0, x - 226) ** 2 * 0.02, c2 = 101 + Math.sin(x * 0.05 + 2) * 4; if (y > c2) R.pset(x, y, hex(y < c2 + 2 ? '#c89a60' : e_vn(x / 6, y / 3, 416) > 0.55 ? '#8a7a50' : '#6a6a4c')); else if (y > c1) R.pset(x, y, hex(y < c1 + 1.5 ? '#e0a078' : (x + y) % 3 ? '#a87078' : '#9a6878')); }
  const L = e_lienzo(), sub = (x) => 118 + Math.sin(x * 0.03 + 1) * 2 + (x < 30 ? 0 : 0);
  // la tierra: prado seco con matas, la roca que aflora y el camino de losas; el acantilado cae al mar
  for (let y = 112; y < 180; y++) for (let x = 0; x < 320; x++) { const f = e_filo(y); if (y < sub(x) - 2 || (x > f && y < 172 + (x - 262) * 0.1)) continue; const p = (y - 112) / 68, X = (x - 130) / (0.5 + p * 0.8), Z = Math.log(p + 0.2) * 30, r = e_vn(X / 24, Z / 9, 401), q = h(x >> 1, y, 402), roc = r > 0.6; let v = roc ? 0.78 + (r - 0.6) * 0.6 : 0.62 + r * 0.3 + (q - 0.5) * 0.16, m = roc ? 2 : r < 0.44 ? 7 : e_by(x, y) * 0.12 + r < 0.52 ? 7 : 2; if (Math.abs(r - 0.6) < 0.012) v *= 0.7; if (m === 7) v += 0.12;
    const cam = Math.abs(X - 2 + Math.sin(Z * 0.12) * 5) < 19; if (cam) { m = 2; const jx = (X + 40 + Math.floor(Z / 6) * 5.3) % 11, jz = ((Z % 6) + 6) % 6; v = (jx < 0.9 || jz < 0.8 ? 0.56 : 0.86 + h(Math.floor((X + 40 + Math.floor(Z / 6) * 5.3) / 11), Math.floor(Z / 6), 403) * 0.14); } e_pon(L, x, y, v * (0.95 + h(x, y, 404) * 0.1), m, 0, -0.3); if (x > f - 3 && y < 171) e_pon(L, x, y, 0.98, 0, 0.8, -0.3); }
  for (let y = 116; y < 178; y++) for (let x = Math.floor(e_filo(y)); x < 320; x++) { const pared = x < e_filo(y) + 5 + (y - 116) * 0.34 + e_vn(x / 5, y / 6, 405) * 6; if (pared && x > e_filo(y)) { const e = (y + Math.floor(x * 0.2)) % 7; e_pon(L, x, y, (0.72 - (x - e_filo(y)) * 0.01) * (e === 0 ? 0.6 : e === 1 ? 1.12 : 1) * e_tx(x, y, 406) * (Math.floor((x + y * 0.3) / 6) & 1 ? 0.86 : 1), 0, 0.7, 0); } }
  // el templo: la fachada curva de losas y, detrás, el lomo de tierra que lo cubre
  for (let y = 40; y < 122; y++) for (let x = 0; x < 268; x++) { const u = (x - 130) / (x < 130 ? 176 : 128), top = 50 + 62 * u * u * u * u + 8 * u * u + Math.sin(x * 0.11) * 1.4; if (Math.abs(u) < 1 && y > top) { const r = e_vn(x / 12, y / 7, 407); e_pon(L, x, y, 0.56 + r * 0.24 + (y - top < 2 ? 0.2 : 0), r > 0.56 ? 0 : 7, u, -0.5); } }
  e_muro(L, E_TEMPLO_C, { cx: 130, hor: 108, k: 0.13, sem: 410, tos: 0.9, x1: 250, si: (x, y) => { const u = Math.abs(x - 130), hu = 108 - y; return hu < 64 - Math.max(0, u - 60) * 0.34 + (e_vn(x / 6, 1, 411) - 0.5) * 6 || hu < 32; } });
  // líquenes, grietas y agujeros de cuerda en las losas grandes
  for (let y = 60; y < 142; y++) for (let x = 14; x < 250; x++) { const i = y * 320 + x; if (L.v[i] < 0.6 || L.m[i]) continue; if (e_vn(x / 9, y / 9, 417) > 0.74 && h(x >> 1, y >> 1, 418) < 0.6) { L.m[i] = h(x >> 2, y >> 2, 419) < 0.5 ? 7 : 8; } }
  for (const [x0, y0, n, k] of [[48, 84, 22, 1], [206, 92, 26, 2], [84, 70, 14, 3], [232, 80, 18, 4], [30, 100, 20, 5]]) { let x = x0; for (let j = 0; j < n; j++) { x += Math.round((h(j, k, 436) - 0.5) * 2); e_osc(L, x, y0 + j, 0.5); } }
  // los agujeros redondos y los puntitos de adorno de las jambas; el altar y dos vasijas
  for (const s of [-1, 1]) for (let y = 98; y < 138; y += 3) for (let i = 0; i < 3; i++) e_osc(L, 130 + s * (18 + i * 3) + (y % 2), y, 0.62);
  for (let x = 14; x < 246; x++) for (let j = 0; j < 5; j++) e_osc(L, x, 143 + j, 0.62 + j * 0.07);
  e_rec(L, 84, 136, 97, 138, 1, 0, 0, -0.8); e_rec(L, 87, 139, 94, 146, 0.8); e_rec(L, 93, 139, 94, 146, 0.5, 0, 0.8); for (let i = 84; i < 98; i++) e_osc(L, i, 147, 0.6);
  e_vasija(L, 170, 148, E_OLLA, { banda: 6, puntos: true }); e_vasija(L, 184, 149, E_CUENCO, { banda: 2 }); for (const [x, s, w, a, k] of [[30, 152, 9, 7, 1], [44, 155, 5, 4, 2], [232, 150, 8, 6, 3], [246, 160, 6, 5, 4], [12, 172, 10, 7, 5], [214, 172, 7, 5, 6], [226, 147, 5, 9, 7]]) e_piedra(L, x, s, w, a, k);
  e_horneaSol(R, L, 'ocaso', 0.72, -0.35, 0.4, 0.52);
  // el filo encendido de los cantos que miran al sol
});

function e_mata(R, x, s, t, k = 0, a = 7, cs = ['#33443a', '#889050', '#e8c060']) { for (let i = -3; i <= 3; i++) { const al = a * (0.6 + h(i, k, 415) * 0.5), v = Math.sin(t * 1.8 + x * 0.05 + i * 0.4) * 1.6; for (let j = 0; j < al; j++) { const u = j / al; R.pset(Math.round(x + i * (0.6 + u * 0.7) + v * u * u), Math.round(s - j), hex(cs[u < 0.35 ? 0 : u < 0.8 ? 1 : 2])); } } }

function e_oveja(R, x, s, t, dir = 1, k = 0, c = 1) { const pa = Math.sin(t * 0.7 + k * 2) > -0.3, y = Math.round(s), X = (i) => Math.round(x + i * dir), l = hex('#fff0cc'), m = hex('#e8c4a0'), o = hex('#a87880'), n = hex('#3a2438'), ma = Math.floor(t * 4 + k) & 1; for (const i of [-4, -2, 2, 4]) { R.pset(X(i), y, n); R.pset(X(i), y - 1, n); R.pset(X(i), y - 2, n); } for (let j = 3; j <= 8; j++) { const w = j === 3 || j === 8 ? 4 : 5; for (let i = -w; i <= w; i++) R.pset(X(i), y - j, i === -w || i === w ? n : j < 5 ? o : (i + j * 2 + 20) % 4 === 0 ? m : l); } for (let i = -4; i <= 4; i++) R.pset(X(i), y - 9, n);
  const cy = pa ? 1 : 7; for (let j = 0; j < 4; j++) for (let i = 5; i <= 8; i++) R.pset(X(i), y - cy - j + (pa && i > 6 && ma ? 1 : 0), i === 8 && j === 3 ? hex('#7a5a60') : n); R.pset(X(7), y - cy - 2, hex('#fff0cc')); R.pset(X(4), y - cy - 3, hex('#7a5a60')); if (c) for (let i = -6; i <= 6; i++) R.pset(X(i), y + 1, e_mez(R.pget(X(i), y + 1), hex('#38264a'), 0.45)); }

function e_temploG(R, t, o) {
  const sx = 288, sy = 88; R.copiar(e_ocasoCielo(R, 'ocasoG', 100, sx, sy));
  e_nubes(R, t, [[21, 90, 10, 20, 58, 0.7, 2], [22, 70, 9, 200, 66, 0.7, 2], [23, 96, 18, 60, 26, 1.8, 0], [24, 60, 13, 230, 50, 1.8, 0], [25, 50, 9, 150, 40, 1.2, 1], [26, 40, 7, 290, 72, 1.2, 1]], E_NUBES_OCASO);
  e_mar(R, t, 236, 319, 97, 178, ['#f0a878', '#c87a84', '#8a5a90', '#5a4a88', '#443a78'], '#ffd890', null, sx);
  // el islote, con su espuma
  for (let i = -11; i <= 11; i++) { const a = Math.round(7 * Math.sqrt(1 - (i / 11.5) ** 2) - Math.abs(i % 3) * 0.6); for (let j = 0; j <= a; j++) R.pset(264 + i, 100 - j, hex(j === a ? '#f0b080' : i > 3 ? '#a8606c' : '#6a4470')); R.pset(264 + i, 101, hex(Math.sin(t * 2 + i) > 0 ? '#fff0c8' : '#e0a090')); }
  // una barca que vuelve con las redes
  { const x = Math.round(306 - ((t * 1.6 + 10) % 60)), y = 124 + (Math.sin(t * 1.5) > 0 ? 1 : 0); if (x > 272) { R.rect(x - 6, y, x + 6, y + 1, hex('#38264a')); R.rect(x - 5, y + 2, x + 5, y + 2, hex('#38264a')); R.rect(x - 7, y - 1, x - 7, y - 1, hex('#38264a')); R.rect(x + 7, y - 1, x + 7, y - 1, hex('#38264a')); R.rect(x - 1, y - 5, x + 1, y - 1, hex('#6a3a48')); R.rect(x - 1, y - 7, x + 1, y - 6, hex('#d8a078')); R.linea(x + 2, y - 4, x + 6 + Math.round(Math.sin(t * 2)), y + 3, hex('#c88a60')); } }
  e_gaviotas(R, t, [[250, 76, -5, 0], [300, 62, -7, 3], [180, 34, -6, 4]], '#ffe8c0', '#8a5a80');
  e_pega(R, e_temploFijo(R));
  // la espuma al pie del acantilado
  for (let y = 120; y < 176; y += 3) { const x = Math.floor(e_filo(y) + 7 + (y - 116) * 0.34 + 5), w = Math.round(2 + Math.sin(t * 1.7 + y * 0.8) * 2); for (let i = 0; i < w; i++) if (x + i < 320) R.pset(x + i, y, hex('#ffe8c8')); }
  // el fuego del altar con su humo, y el resplandor de dentro del templo
  { const b = 0.5 + 0.5 * Math.sin(t * 2.2) * 0.4; for (let y = 104; y < 141; y++) for (let x = 124; x <= 136; x++) if ((1 - Math.hypot((x - 130) / 8, (y - 130) / 24)) * b > (e_by(x, y) + 0.5) * 0.7) R.pset(x, y, e_mez(R.pget(x, y), hex('#ffa040'), 0.28)); } e_llama(R, 90, 136, t, 1.3, 1); e_humo(R, 90, 126, t, 0, 60, '#f0c0a8'); R.pset(90, 126, e_mez(R.pget(91, 126), hex('#f0c0a8'), 0.4));
  // gente que lleva cestas al templo, quien charla junto a la puerta y el pastor con sus ovejas
  const lz = { l: 1, borde: '#38203c' }; if (o.gente !== 0) { for (const [f, k, a] of [[0, 0, 'cesta'], [0.36, 3, 'cesta'], [0.68, 1, 'anda']]) { const u = (t * 0.045 + f) % 1, x = 236 - u * 100, y = 153 - u * 5; e_fig(R, x, y, t, { ...lz, acc: a, dir: -1, k }); } e_fig(R, 104, 149, t, { ...lz, acc: 'pie', dir: -1, k: 2 }); e_fig(R, 66, 150, t, { ...lz, acc: 'pie', dir: 1, k: 6 }); { const x = 30, y = 146; e_fig(R, x, y, t, { ...lz, acc: 'pie', dir: -1, k: 4 }); R.linea(x - 5, y, x - 4, y - 15, hex('#6a4030')); } }
  e_oveja(R, 10, 158, t, 1, 0); e_oveja(R, 212, 160, t, -1, 2); e_oveja(R, 236 + Math.sin(t * 0.3) * 4, 168, t, 1, 4); e_oveja(R, 34, 166, t, -1, 5);
  for (const [x, s, k, a] of [[50, 152, 1, 7], [60, 170, 2, 9], [200, 154, 3, 7], [252, 166, 4, 8], [226, 176, 5, 9], [20, 150, 6, 7], [172, 172, 7, 6]]) e_mata(R, x, s, t, k, a);
  return { suelo: 164, libre: [50, 230], puerta: [115, 145, 142], altar: [90, 136], camino: [110, 160], horizonte: 97, sol: [sx, sy], acantilado: 262 };
}

// ·· el templo y su gemelo en corte ··
const E_MINI = (g, v, P) => [[-74, 74, -20, 26, 'r', { g, v: 0.5 * v }], ...[-1, 1].flatMap((s) => { const c = (a, b, ...r) => (s > 0 ? [a, b, ...r] : [-b, -a, ...r]); return [c(22, 34, -20, 18, 'b', { g, v: 0.88 * v }), c(35, 47, -20, 16, 'b', { g, v: 0.8 * v }), c(48, 60, -20, 18, 'b', { g, v: 0.88 * v }), c(61, 74, -20, 15, 'b', { g, v: 0.8 * v }), c(20, 74, -20, -15, 'b', { g, v: 0.94 * v })]; }),
  [-20, 20, -20, 18, 'r', { g, v: 0.5 * v }], [-18, -10, -20, 12, 'b', { g, v: 0.95 * v }], [10, 18, -20, 12, 'b', { g, v: 0.95 * v }], [-21, 21, 12, 19, 'b', { g, v: 1 * v, so: 4 }], [-10, 10, -20, 12, 'h', { g, v: 0.34 * P }], [-7, -4, -18, 6, 'b', { g, v: 0.5 * v, canto: 1 }], [4, 7, -18, 6, 'b', { g, v: 0.5 * v, canto: 1 }], [-7, 7, 5, 9, 'b', { g, v: 0.55 * v, canto: 1 }], [-4, 4, -18, 5, 'h', { g, v: 0.18 * P }], [-76, 76, 18, 24, 'b', { g, v: 0.94 * v, so: 4 }], [-73, 73, 24, 29, 'b', { g, v: 0.84 * v, so: 2, canto: 1 }], [-69, 69, 29, 34, 'b', { g, v: 0.8 * v, canto: 1 }]];

const e_gemeloArriba = (R) => e_capa(R, 'gemeloArriba', () => { const L = e_lienzo(), su = (x) => 79 + Math.round(Math.sin(x * 0.05) * 1);
  for (let y = 20; y < 82; y++) for (let x = 60; x < 260; x++) { const u = (x - 160) / 96, top = 27 + 50 * u ** 4; if (Math.abs(u) < 1 && y > top && y < su(x) + 1) { const r = e_vn(x / 10, y / 6, 420); e_pon(L, x, y, 0.56 + r * 0.24 + (y - top < 2 ? 0.2 : 0), r > 0.56 ? 0 : 7, u, -0.5); } }
  e_muro(L, E_MINI(0, 1, 1.4), { cx: 160, hor: 60, k: 0, sem: 422, tos: 0.7, y1: 80 });
  for (let x = 0; x < 320; x++) for (let y = su(x); y < 87; y++) { const j = y - su(x), r = e_vn(x / 9, 1, 423); e_pon(L, x, y, j === 0 ? 0.95 : j < 3 ? 0.76 : 0.5 + h(x >> 1, y >> 1, 424) * 0.2, j < 3 ? (r > 0.55 ? 2 : 7) : 8, 0, j ? 0 : -0.6); } for (let x = 78; x < 242; x++) e_osc(L, x, su(x), 0.7);
  for (const [x, s, w, a, k] of [[62, 79, 7, 8, 1], [48, 79, 4, 4, 2], [258, 79, 6, 9, 3], [270, 79, 4, 3, 4]]) e_piedra(L, x, s, w, a, k); e_horneaSol(R, L, 'ocaso', -0.72, -0.35, 0.42, 0.52); });

const E_PISOS = [[92, 110], [116, 154], [159, 177]];

const e_gemeloL = () => e_una('gemelo', () => { const L = e_lienzo(0.6);
  // la roca en corte: estratos claros con grietas y fósiles, como en un dibujo de geólogo
  for (let y = 80; y < 180; y++) for (let x = 0; x < 320; x++) { const e = y + Math.sin(x * 0.024) * 4 + e_vn(x / 34, 2, 425) * 6, b = Math.floor(e / 11), f = e % 11; let v = 0.66 + h(b, 1, 426) * 0.2 + (f < 1 ? -0.24 : f < 2 ? 0.1 : 0) + (h(x >> 1, y >> 1, 427) - 0.5) * 0.12; if (Math.abs(e_vn(x / 26, y / 17, 428) - 0.5) < 0.01) v -= 0.22; if (h((x + b * 7) >> 3, b, 437) < 0.09 && f > 3 && f < 8) { const u = ((x + b * 7) & 7) - 3.5, w = f - 5.5, q = Math.hypot(u, w * 1.3); if (q < 3.2 && q > 1.9) v += 0.16; else if (q < 1) v -= 0.18; } if (h(x >> 2, y >> 1, 429) < 0.03) v -= 0.2; e_pon(L, x, y, v, b % 3 === 1 ? 8 : 0, 0, 0, 9); }
  const sala = (dentro, g, y0, y1) => { for (let y = y0 - 3; y <= y1 + 1; y++) for (let x = 20; x < 300; x++) { if (dentro(x, y)) { const p = y > y1 - 4; e_pon(L, x, y, (p ? 0.74 : 0.62) * e_tx(x, y, 430 + g) * (dentro(x, y - 3) ? 1 : 0.6), p ? 2 : 0, 0, p ? -0.6 : 0.2, g); } else if (dentro(x + 2, y) || dentro(x - 2, y) || dentro(x, y + 2) || dentro(x, y - 1)) e_pon(L, x, y, 0.34, 0, 0, 0, 9); } };
  // primer piso: cuevas ensanchadas, de techo irregular; segundo: la sala tallada como el templo; tercero: celdas hondas y peldaños
  const D1 = (x, y) => { const c = [[104, 26], [160, 24], [216, 26]]; for (const [cx, a] of c) { const u = (x - cx) / a; if (Math.abs(u) < 1 && y > 92 + 9 * u * u * u * u + e_vn(x / 5, 1, 431) * 3 && y <= 110) return true; } return x > 90 && x < 230 && y > 102 && y <= 110; };
  const D2 = (x, y) => Math.abs(x - 160) < 82 - Math.max(0, 124 - y) * 0.8 && y > 115 + ((x - 160) / 82) ** 2 * 3 && y <= 154, D3 = (x, y) => { for (const cx of [100, 130, 160, 190, 220]) { const u = (x - cx) / 13; if (Math.abs(u) < 1 && y > 160 + 7 * u * u && y <= 177) return true; } return x > 88 && x < 232 && y > 170 && y <= 177; };
  sala(D1, 1, 92, 110); sala(D2, 2, 116, 154); sala(D3, 3, 159, 177);
  e_muro(L, E_MINI(2, 1, 1.6), { cx: 160, hor: 132, k: 0, sem: 422, tos: 0.7, y0: 116, y1: 152, si: D2 }); for (const s of [-1, 1]) e_espiral((x, y) => { const i = Math.round(y) * 320 + Math.round(x); if (L.g[i] === 2) L.m[i] = 1; }, 160 + s * 41, 134, 5, 1.6, s, 0);
  // la entrada y las escaleras que unen los pisos
  const paso = (x0, y0, x1, y1, w, g) => { const n = Math.abs(y1 - y0); for (let j = 0; j <= n; j++) { const e = Math.floor(j / 4) * 4, x = x0 + (x1 - x0) * e / n; for (let i = 0; i < w; i++) { e_pon(L, x + i, y0 + j, (j % 4 === 3 ? 0.95 : j % 4 === 0 ? 0.4 : 0.6), 2, 0, j % 4 === 3 ? -0.8 : 0, g); } } };
  paso(62, 84, 84, 108, 11, 1); paso(228, 102, 250, 124, 10, 1); paso(236, 126, 226, 150, 10, 2); paso(74, 148, 88, 174, 10, 3);
  e_vasija(L, 92, 152, [2, 3, 2, 3, 4, 4, 3], { g: 2 }); e_vasija(L, 224, 109, [2, 3, 2, 3, 4, 4, 3], { g: 1 }); for (const cx of [100, 160, 220]) e_vasija(L, cx + 5, 176, [2, 3, 3, 2], { g: 3 });
  return L; });

function e_temploC(R, t, o) {
  const g = e_cl(o.gemelo ?? 1) * 3, e = [0, 1, 2].map((k) => e_paso(0, 1, g - k)), sx = 44, sy = 58, q = [e_tiembla(t, 1), e_tiembla(t, 4), e_tiembla(t, 7)];
  R.copiar(e_ocasoCielo(R, 'ocasoC', 82, sx, sy)); e_nubes(R, t, [[21, 80, 9, 30, 44, 0.7, 2], [24, 60, 13, 230, 40, 1.6, 0], [23, 88, 16, 90, 18, 1.6, 0], [26, 40, 7, 280, 60, 1, 1]], E_NUBES_OCASO); e_mar(R, t, 0, 319, 66, 81, ['#f4b880', '#c87a84', '#8a5a90'], '#ffe098', null, sx); e_gaviotas(R, t, [[60, 36, 6, 2], [250, 50, 5, 5]], '#ffe8c0', '#8a5a80');
  const L = e_gemeloL(), LZ = []; const lamp = [[[104, 104], [160, 103], [216, 104]], [[108, 146], [212, 146], [160, 146]], [[100, 172], [130, 172], [160, 172], [190, 172], [220, 172]]]; lamp.forEach((ls, k) => ls.forEach(([x, y], i) => { const d = k === 1 && i === 2; LZ.push({ x, y, r: k === 1 ? 74 : k ? 24 : 38, f: (d ? 0.5 : k === 1 ? 0.8 : 0.95) * e[k] * q[(i + k) % 3], g: k + 1 }); LZ.push({ x, y, r: k === 1 ? 60 : 32, f: 0.16 * e[k], g: 9 }); }));
  e_luz(R, L, { y0: 80, amb: 0.2, ambG: { 9: 0.56, 1: 0.17 + e[0] * 0.05, 2: 0.17 + e[1] * 0.06, 3: 0.17 + e[2] * 0.05 }, luces: LZ });
  e_pega(R, e_gemeloArriba(R), 0, 92);
  lamp.forEach((ls, k) => ls.forEach(([x, y], i) => { if (e[k] > 0.3 && !(k === 1 && i === 2)) { R.rect(x - 1, y + 3, x + 1, y + 3, hex('#e0b464')); e_llama(R, x, y + 2, t, 0.55 * e[k], i + k * 3); } }));
  // la gente diminuta de cada piso, cuando se enciende
  const mini = (x, s, k, a = 'anda', dir = 1, l = 1) => e_fig(R, x, s, t, { acc: a, dir, k, l, sinSombra: true }); if (e[0] > 0.6) { const u = Math.sin(t * 0.35) * 26; mini(134 + u, 109, 2, 'cesta', Math.cos(t * 0.35) > 0 ? 1 : -1, 0.9); } if (e[1] > 0.6) { const u = Math.sin(t * 0.28 + 1) * 34; mini(184 + u * 0.7, 153, 0, 'anda', Math.cos(t * 0.28 + 1) > 0 ? 1 : -1, 0.95); mini(130, 153, 4, 'pica', 1, 0.95); e_esquirlas(R, 136, 143, t, 4, 1); } if (e[2] > 0.6) mini(145 + Math.sin(t * 0.3) * 30, 177, 5, 'anda', Math.cos(t * 0.3) > 0 ? 1 : -1, 0.9);
  // arriba: el humo de la puerta, ovejas y matas al viento
  e_oveja(R, 288, 78, t, -1, 1, 0); e_oveja(R, 30, 78, t, 1, 3, 0); for (const [x, k] of [[14, 1], [52, 2], [246, 3], [276, 4], [308, 5]]) e_mata(R, x, 79, t, k, 6);
  return { suelo: 80, libre: [30, 290], templo: [84, 236, 26, 80], puerta: [150, 170, 80], pisos: E_PISOS.map(([a, b], k) => [a, b, k === 1 ? 78 : 88, k === 1 ? 242 : 232]), sol: [sx, sy], entrada: [62, 84] };
}

// las vistas de malta(), por encuadre y cámara
const E_VISTAS = { obra: { general: e_obraG, cerca: e_obraC }, hueco: { general: e_huecoG, cerca: e_huecoC }, sala: { general: e_salaG, cerca: e_salaC }, dormida: { general: e_dormidaG, cerca: e_dormidaC }, espirales: { general: e_espiralesG, cerca: e_espiralesC }, templo: { general: e_temploG, cerca: e_temploC } };

// lo de delante de cada vista, tallado e iluminado una vez y copiado encima de los personajes
const e_frente = (R, k) => e_capa(R, 'frente_' + k, () => {
  const L = e_lienzo();
  if (k === 'obra_general') {   // un sillar a medio labrar con su maza y su regla, y la chumbera del primer término (la pinta el fotograma)
    e_rec(L, 0, 163, 33, 179, 0.86); e_rec(L, 0, 163, 33, 165, 1, 0, 0, -0.8); e_rec(L, 31, 165, 33, 179, 0.56, 0, 0.8); for (let i = 0; i < 40; i++) { const x = Math.floor(h(i, 1, 440) * 28), y = 168 + Math.floor(h(i, 2, 440) * 10); e_osc(L, x, y, 0.8); e_osc(L, x + 1, y - 1, 0.8); } for (let x = 0; x < 34; x++) e_osc(L, x, 166, 0.62); e_palo(L, 6, 161, 17, 158, 0.6, 3); e_rec(L, 17, 154, 23, 161, 0.7, 3); e_rec(L, 17, 154, 23, 155, 0.95, 3, 0, -0.7); e_horneaSol(R, L, 'sol', -0.55, -0.75); return; }
  if (k === 'templo_general') { e_piedra(L, 304, 181, 18, 12, 3); e_piedra(L, 8, 182, 15, 10, 4); e_piedra(L, 280, 182, 8, 6, 6); e_horneaSol(R, L, 'ocaso', 0.72, -0.35, 0.36, 0.5); return; }
  if (k === 'hueco_general') { e_piedra(L, 8, 182, 20, 15, 1); e_piedra(L, 34, 182, 9, 7, 2); e_piedra(L, 312, 182, 20, 17, 3); e_piedra(L, 288, 182, 9, 6, 4); }
  if (k === 'hueco_cerca') { e_roca(L, (x, y) => x < 16 - Math.sin(y * 0.05) * 5 + e_vn(1, y / 9, 441) * 6 || x > 304 + Math.sin(y * 0.045 + 1) * 5 - e_vn(2, y / 9, 442) * 6, { k: 443, v: 0.5 }); for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) if (L.v[y * 320 + x] > 0 && y < 50) L.v[y * 320 + x] *= 0.55 + y * 0.009; }
  if (k === 'sala_general') { e_piedra(L, 12, 182, 20, 14, 1); e_cesta(L, 40, 179, 10, 11, { llena: true }); e_piedra(L, 310, 182, 16, 11, 3); e_asta(L, 270, 179, 1, 1.6); }
  if (k === 'sala_cerca') { e_piedra(L, 6, 182, 13, 9, 1); e_piedra(L, 314, 182, 12, 10, 3); }
  if (k === 'dormida_general') { e_vasija(L, 304, 181, E_TINAJA.flatMap((w) => [Math.round(w * 1.3), Math.round(w * 1.3)]).slice(0, 34), { banda: 12, puntos: true }); e_piedra(L, 6, 182, 16, 12, 2); }
  if (k === 'espirales_general') { e_piedra(L, 6, 182, 18, 13, 1); e_vasija(L, 306, 181, E_OLLA.flatMap((w) => [Math.round(w * 1.5), Math.round(w * 1.5)]), { banda: 12, puntos: true }); }
  if (k === 'espirales_cerca') { e_piedra(L, 4, 182, 15, 11, 2); e_piedra(L, 316, 182, 15, 12, 4); }
  e_luz(R, L, { juego: k.startsWith('hueco_g') ? 'fria' : 'lampara', amb: 0.24, luces: [{ x: 160, y: 120, r: 240, f: 0.72 }] });
});

const E_CON_FRENTE = new Set(['obra_general', 'templo_general', 'hueco_general', 'hueco_cerca', 'sala_general', 'sala_cerca', 'dormida_general', 'espirales_general', 'espirales_cerca']);

const h_rp = (...l) => l.map((c) => hex(c));

const h_TINTA = hex('#1c1424');

const h_cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

const h_tr = (v, a, b) => h_cl((v - a) / (b - a));

const h_su = (u) => { const v = h_cl(u); return v * v * (3 - 2 * v); };

const h_BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16 - 0.5);

// el tono de una rampa p para la luz f (0–1), tramado con Bayer en (X, Y)
const h_ton = (p, f, X, Y, k = 0.75) => p[Math.max(0, Math.min(p.length - 1, Math.floor(f * (p.length - 1) + 0.5 + h_BAY[(Y & 3) * 4 + (X & 3)] * k)))];

// ruido suave (interpolado) en coordenadas del objeto, para manchas que no cambian con la escala
const h_vn = (x, y, k = 0) => { const i = Math.floor(x), j = Math.floor(y), a = h_su(x - i), b = h_su(y - j); return lerp(lerp(h(i, j, k), h(i + 1, j, k), a), lerp(h(i, j + 1, k), h(i + 1, j + 1, k), a), b); };

// mezcla el píxel (X, Y) con c en la proporción f (luces, vapor, cristales)
const h_mz = (R, X, Y, c, f) => { X = Math.round(X); Y = Math.round(Y); if (f > 0.02 && X >= 0 && X < 320 && Y >= 0 && Y < 180) R.pset(X, Y, u_mezcla(R.pget(X, Y), c, Math.min(1, f))); };

// una sombra blanda en el suelo: dos óvalos tramados
function h_som(R, cx, cy, rx, ry, f = 0.32) {
  for (let j = Math.floor(-ry - 1); j <= ry + 1; j++) for (let i = Math.floor(-rx - 1); i <= rx + 1; i++) {
    const d = Math.hypot(i / rx, j / Math.max(0.6, ry)); if (d > 1) continue; const X = Math.round(cx + i), Y = Math.round(cy + j);
    if (d > 0.7 && ((X + Y) & 1)) continue; h_mz(R, X, Y, 0xff000000, d > 0.7 ? f * 0.6 : f);
  }
}

// un halo de luz que se suma a lo que hay, tramado hacia el borde
function h_halo(R, cx, cy, r, c, f) {
  for (let j = Math.floor(-r); j <= r; j++) for (let i = Math.floor(-r); i <= r; i++) { const d = Math.hypot(i, j) / r; if (d >= 1) continue; const X = Math.round(cx + i), Y = Math.round(cy + j), g = (1 - d) * (1 - d); if (g + h_BAY[(Y & 3) * 4 + (X & 3)] * 0.25 > 0.08) h_mz(R, X, Y, c, g * f); }
}

// un destello en cruz (el brillo que salta), a = 0–1
function h_chispa(R, x, y, r, a, c = 0xffffffff) {
  if (a <= 0.05) return; const L = Math.round(r * a); h_mz(R, x, y, c, 1);
  for (let i = 1; i <= L; i++) for (const [p, q] of [[i, 0], [-i, 0], [0, i], [0, -i]]) h_mz(R, x + p, y + q, c, (1 - i / (L + 1)) * 0.95);
}

// h_pin: un pincel en unidades del objeto (origen en ox, oy; escala s) sin huecos entre piezas a cualquier escala.
// El color puede ser una función (X, Y, u, v) → color, o 0 para no pintar.
function h_pin(R, ox, oy, s) {
  const X = (u) => Math.round(ox + u * s), Y = (v) => Math.round(oy + v * s);
  const pon = (x, y, c) => { const k = typeof c === 'function' ? c(x, y, (x + 0.5 - ox) / s, (y + 0.5 - oy) / s) : c; if (k) R.pset(x, y, k); };
  const q = {
    s, X, Y, pon,
    r(u0, v0, u1, v1, c) { const a = X(u0), b = Math.max(a, X(u1) - 1), e = Y(v0), f = Math.max(e, Y(v1) - 1); for (let y = e; y <= f; y++) for (let x = a; x <= b; x++) pon(x, y, c); },
    e(u, v, ru, rv, c) { const a = Math.floor(ox + (u - ru) * s), b = Math.ceil(ox + (u + ru) * s), e = Math.floor(oy + (v - rv) * s), f = Math.ceil(oy + (v + rv) * s); let n = 0; for (let y = e; y <= f; y++) for (let x = a; x <= b; x++) { const du = ((x + 0.5 - ox) / s - u) / ru, dv = ((y + 0.5 - oy) / s - v) / rv; if (du * du + dv * dv <= 1) { pon(x, y, c); n++; } } if (!n) pon(X(u), Y(v), c); },
    pol(pts, c) { R.poligono(pts.map(([u, v]) => [ox + u * s, oy + v * s]), typeof c === 'function' ? (x, y) => c(x, y, (x + 0.5 - ox) / s, (y + 0.5 - oy) / s) || R.pget(x, y) : c); },
    l(u0, v0, u1, v1, c, w = 0) { const n = Math.max(1, Math.round(w * s)); for (let k = 0; k < n; k++) { const d = k - (n >> 1), ho = Math.abs(u1 - u0) > Math.abs(v1 - v0); R.linea(X(u0) + (ho ? 0 : d), Y(v0) + (ho ? d : 0), X(u1) + (ho ? 0 : d), Y(v1) + (ho ? d : 0), c); } },
  };
  return q;
}

// h_vol: un objeto hecho de volúmenes (elipsoides 'e' y cápsulas 'c') con la luz de verdad: por cada píxel, el volumen que
// queda más cerca, su normal y su tono. pz: { k: 'e', u, v, z, ru, rv, rw, a, n (2 redondo, 4 casi caja) } o { k: 'c', u0,
// v0, u1, v1, z, r0, r1 }, con p (la rampa). color(pieza, f, a, b, X, Y, u, v) → color (a, b: coordenadas −1…1 en la
// pieza); por omisión, la rampa. Lleva el contorno de tinta y una línea oscura donde una pieza tapa a otra.
const h_LUZ = [-0.5, -0.62, 0.6];

function h_vol(R, ox, oy, s, ang, pz, color = null, o = {}) {
  const ca = Math.cos(ang), sa = Math.sin(ang), Lz = o.luz ?? h_LUZ, ln = Math.hypot(...Lz), L = [Lz[0] / ln, Lz[1] / ln, Lz[2] / ln];
  // la luz se gira con el objeto para que siempre venga de arriba a la izquierda de la pantalla
  const lx = L[0] * ca + L[1] * sa, ly = -L[0] * sa + L[1] * ca;
  let u0 = 1e9, v0 = 1e9, u1 = -1e9, v1 = -1e9;
  for (const p of pz) { const r = p.k === 'c' ? Math.max(p.r0, p.r1) : Math.max(p.ru, p.rv); const us = p.k === 'c' ? [p.u0, p.u1] : [p.u], vs = p.k === 'c' ? [p.v0, p.v1] : [p.v]; u0 = Math.min(u0, ...us.map((q) => q - r)); u1 = Math.max(u1, ...us.map((q) => q + r)); v0 = Math.min(v0, ...vs.map((q) => q - r)); v1 = Math.max(v1, ...vs.map((q) => q + r)); if (p.k !== 'c') { p.ca = Math.cos(p.a ?? 0); p.sa = Math.sin(p.a ?? 0); p.mx = p.n === 4 ? Math.hypot(p.ru, p.rv) : Math.max(p.ru, p.rv); } }
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const [u, v] of [[u0, v0], [u1, v0], [u0, v1], [u1, v1]]) { const X = ox + (u * ca - v * sa) * s, Y = oy + (u * sa + v * ca) * s; x0 = Math.min(x0, X); x1 = Math.max(x1, X); y0 = Math.min(y0, Y); y1 = Math.max(y1, Y); }
  x0 = Math.floor(x0) - 2; y0 = Math.floor(y0) - 2; x1 = Math.ceil(x1) + 2; y1 = Math.ceil(y1) + 2;
  const W = x1 - x0 + 1, H = y1 - y0 + 1, B = new Uint32Array(W * H), I = new Int16Array(W * H).fill(-1), Z = new Float32Array(W * H);
  for (let j = 1; j < H - 1; j++) for (let i = 1; i < W - 1; i++) {
    const X = x0 + i, Y = y0 + j, dx = (X + 0.5 - ox) / s, dy = (Y + 0.5 - oy) / s, u = dx * ca + dy * sa, v = -dx * sa + dy * ca;
    let bz = -1e9, bi = -1, nx = 0, ny = 0, nz = 1, A = 0, Bb = 0;
    for (let k = 0; k < pz.length; k++) { const p = pz[k];
      if (p.k === 'c') {
        const ex = p.u1 - p.u0, ey = p.v1 - p.v0, m = h_cl(((u - p.u0) * ex + (v - p.v0) * ey) / (ex * ex + ey * ey || 1)), r = p.r0 + (p.r1 - p.r0) * m, a = u - p.u0 - ex * m, b = v - p.v0 - ey * m, g = r * r - a * a - b * b;
        if (g < 0) continue; const w = Math.sqrt(g), z = (p.z ?? 0) + w; if (z > bz) { bz = z; bi = k; nx = a / r; ny = b / r; nz = w / r; A = m * 2 - 1; Bb = (a * -ey + b * ex) / ((Math.hypot(ex, ey) || 1) * r); }
      } else {
        const a0 = u - p.u, b0 = v - p.v; if (Math.abs(a0) > p.mx || Math.abs(b0) > p.mx) continue; const a = (a0 * p.ca + b0 * p.sa) / p.ru, b = (-a0 * p.sa + b0 * p.ca) / p.rv, n4 = p.n === 4, g = n4 ? 1 - a * a * a * a - b * b * b * b : 1 - a * a - b * b;
        if (g < 0) continue; const w = Math.sqrt(g), z = (p.z ?? 0) + w * p.rw; if (z > bz) { bz = z; bi = k; let gx = (n4 ? 2 * a * a * a : a) / p.ru, gy = (n4 ? 2 * b * b * b : b) / p.rv, gz = w / p.rw; const gl = Math.hypot(gx, gy, gz) || 1; gx /= gl; gy /= gl; nz = gz / gl; nx = gx * p.ca - gy * p.sa; ny = gx * p.sa + gy * p.ca; A = a; Bb = b; }
      }
    }
    if (bi < 0) continue;
    const f = h_cl(0.14 + 0.86 * Math.max(0, nx * lx + ny * ly + nz * L[2]) + 0.1 * Math.max(0, ny) * (1 - nz)), p = pz[bi];
    const c = color ? color(p, f, A, Bb, X, Y, u, v) : h_ton(p.p, f, X, Y);
    if (c) { B[j * W + i] = c; I[j * W + i] = bi; Z[j * W + i] = bz; }
  }
  const dz = o.junta ?? 0.7;
  for (let j = 1; j < H - 1; j++) for (let i = 1; i < W - 1; i++) { const q = j * W + i;
    if (I[q] < 0) { if (o.borde !== false && (I[q - 1] >= 0 || I[q + 1] >= 0 || I[q - W] >= 0 || I[q + W] >= 0)) R.pset(x0 + i, y0 + j, o.tinta ?? h_TINTA); continue; }
    let c = B[q]; const pp = pz[I[q]];
    if (!pp.liso) for (const w of [q - 1, q + 1, q - W, q + W]) if (I[w] >= 0 && I[w] !== I[q] && Z[w] - Z[q] > dz) { c = pp.p ? pp.p[0] : c; break; }
    R.pset(x0 + i, y0 + j, c);
  }
}

const h_T = {
  cieloM: h_rp('#4a86b8', '#6aa6cc', '#8ec4dc', '#b8dce4', '#e4ecd8', '#f8e4b8'),
  nog: h_rp('#2a1610', '#4a2a18', '#6e4224', '#8e5a30', '#b47c44', '#d8a868'),
  laton: h_rp('#5a3a14', '#8a6224', '#c8962e', '#e8c060', '#fff0b0'),
  hier: h_rp('#24401e', '#3a6428', '#548a34', '#78ac44', '#a4cc60'),
  capas: [h_rp('#2c1a14', '#40261a', '#543424', '#684430'), h_rp('#6e4c2c', '#825c34', '#966c3e', '#ac804c'), h_rp('#582e22', '#6c3c2a', '#804a32', '#965c3e'), h_rp('#5a4630', '#6e583a', '#826a46', '#988056'), h_rp('#46404a', '#565058', '#686068', '#7c747a'), h_rp('#2c2638', '#3a3248', '#4a4058', '#5c506a')],
  piedra: h_rp('#4e463e', '#7a6e60', '#a09280', '#c4b8a0', '#e4dac0'),
  laca: h_rp('#4a1014', '#7e1c20', '#b42c28', '#e05038', '#f89060'),
  noche: h_rp('#141a3e', '#1e2858', '#2c3a78', '#40529a'),
  gruta: h_rp('#2c2842', '#3e3858', '#544c72', '#6e668e', '#8e88aa'),
  miel: h_rp('#6a4020', '#96622e', '#c08a44', '#e2b264', '#f8d890', '#fff2c4'),
  toba: h_rp('#7c6450', '#a08468', '#c0a484', '#d8c0a0', '#ecdcc0'),
  celda: h_rp('#4a3020', '#74482a', '#a86a34', '#d89448', '#f8c470', '#ffe8a8'),
  barro: h_rp('#5e3420', '#8a5234', '#b87850', '#dca478'),
  hg: h_rp('#3a4252', '#6a7688', '#9aa8b8', '#c8d4de', '#f0f6fa', '#ffffff'),
};

const h_TB = hex('#201318');

// el perfil del corte: llano con la colina (centro u −6, 18 de medio ancho, 9 de alto)
const h_perfil = (u) => -50 - (Math.abs(u + 6) < 18 ? 9 * (0.5 + 0.5 * Math.cos(Math.PI * (u + 6) / 18)) : 0) - 0.35 * Math.sin(u * 0.55) - 0.25 * Math.sin(u * 1.27 + 1);

// a qué piso pertenece (u, v) y cuándo se abre (0–1); [0] = tierra. Cada piso baja por SU agujero: 1 la colina (u −6),
// 2 el pie de la pirámide (u −25), 3 el templo (u 27.5), 4 el pozo de la casa (u 41)
function h_pisoEn(u, v) {
  const g = h_perfil(u);
  if (v < g + 0.2 || v > -7) return [0, 0];
  // el pozo y la ciudad (4)
  if (u >= 38.8 && u <= 43 && v < -7.5) return [4, 0.35 * (v + 50) / 43];
  if (u >= -27 && u < 38.8 && v >= -20.6 && v < -7.5) { const e = Math.min(u + 27, v + 20.6, -7.5 - v); if (u + 27 < 2 && e < 1 && (u + 27) + e < 1.4) return [0, 0]; return [4, 0.35 + 0.65 * (38.8 - u) / 66]; }
  // las salas talladas (3)
  if (Math.abs(u - 27.5) < 1.7 && v < -28.6) return [3, 0.3 * (v + 50) / 20];
  if (u >= -31 && u <= 34 && v >= -29.6 && v < -21.8) { const e = Math.min(u + 31, 34 - u); if (e < 1.6 && v < -28.4) return [0, 0]; return [3, 0.3 + 0.7 * Math.abs(u - 27.5) / 59]; }
  // el agua de plata (2)
  if (Math.abs(u + 25) < 1.7 && v < -38) return [2, 0.3 * (v + 50) / 12];
  if (u >= -41.5 && u <= 23 && v < -30.9) { const e = Math.min(u + 41.5, 23 - u), top = -40.7 + (e < 5 ? (5 - e) * (5 - e) * 0.16 : 0) + h_vn(u * 0.55, 3, 911) * 1.6 + (h(Math.floor(u / 2.2), 7, 912) < 0.4 ? Math.max(0, 1.9 - Math.abs((u / 2.2 - Math.floor(u / 2.2)) - 0.5) * 4.6) : 0); if (v > top) return [2, 0.3 + 0.7 * Math.abs(u + 25) / 50]; }
  // la sala bajo la colina (1)
  if (Math.abs(u + 6) < 1.7 && v < -51) return [1, 0.25 * (v + 59) / 8];
  if (Math.abs(u + 6) <= 14 && v < -42) { const x = (u + 6) / 14.2, top = -47.4 - 6.2 * Math.sqrt(1 - x * x); if (v > top) return [1, 0.25 + 0.75 * Math.abs(u + 6) / 14]; }
  return [0, 0];
}

// la tierra maciza: seis capas onduladas con vetas, guijarros con su luz, raíces cerca de la hierba y conchas
function h_estrato(X, Y, u, v, s) {
  const C6 = h_T.capas, w = (i) => 1.1 * Math.sin(u * 0.13 + i * 2.1) + 0.5 * Math.sin(u * 0.34 + i);
  const g = h_perfil(u), prof = v - g; let i = 5;
  if (prof < 2.6 + h_vn(u * 0.6, 1, 914) * 1.4) i = 0; else if (v < -41 + w(1)) i = 1; else if (v < -32 + w(2)) i = 2; else if (v < -23 + w(3)) i = 3; else if (v < -14 + w(4)) i = 4;
  const p = C6[i], gu = Math.floor(u / 5.2 + (Math.floor(v / 3.6) & 1) * 0.5), gv = Math.floor(v / 3.6);
  // guijarros: uno por celda, a veces
  if (h(gu, gv, 915) < 0.4 && i > 0) { const cu = (gu + 0.5 - (gv & 1) * 0.5) * 5.2 + (h(gu, gv, 916) - 0.5) * 2.4, cv = (gv + 0.5) * 3.6 + (h(gu, gv, 917) - 0.5) * 1.2, r = 0.8 + h(gu, gv, 918) * 0.9, a = (u - cu) / (r * 1.35), b = (v - cv) / r, d = a * a + b * b; if (d < 1) return h_ton(h_T.capas[(i + 1) % 6 || 4].concat(hex('#c0b098')), 0.55 - a * 0.28 - b * 0.42, X, Y, 0.4); if (d < 1.7 && b > 0) return p[0]; }
  const veta = Math.sin(v * 2.3 + 1.4 * Math.sin(u * 0.16 + i) + h_vn(u * 0.25, v * 0.5, 919) * 5);
  let f = 0.42 + veta * 0.2 + (h(X, Y, 920) - 0.5) * 0.35 - Math.max(0, Math.abs(u) - 34) * 0.018 - (v + 50) * -0.002;
  return h_ton(p, f, X, Y, 0.6);
}

// PISO 1 · la sala bajo la colina: techo de noche con estrellas, columnas de laca, un palacio en miniatura y soldaditos
function h_piso1(q) {
  const T4 = h_T;
  q.r(-21, -62, 9, -41, (X, Y, u, v) => v < -48.2 ? h_ton(T4.noche, 0.25 + (v + 54) * 0.09 + (h(X, Y, 921) - 0.5) * 0.3, X, Y) : h_ton(T4.laca, 0.02 + (Math.floor(u / 2.4) & 1) * 0.1, X, Y, 0.5));
  q.r(-21, -48.2, 9, -47.3, T4.laton[2]); q.r(-21, -48.2, 9, -47.9, T4.laton[4]);
  q.r(-21, -43.6, 9, -41, (X, Y, u, v) => v < -43.1 ? hex('#e8c88a') : (Math.floor(u / 2) & 1) ? hex('#a87848') : hex('#8a5c38'));
  for (const u of [-12.5, 0.5]) { q.r(u - 0.9, -47.4, u + 0.9, -43.4, T4.laca[2]); q.r(u - 0.9, -47.4, u - 0.2, -43.4, T4.laca[3]); q.r(u - 1.4, -47.6, u + 1.4, -46.8, T4.laton[3]); q.r(u - 1.2, -44, u + 1.2, -43.4, T4.laton[2]); }
  // el palacio: podio, cuerpo y dos tejados de aleros curvos dorados
  q.r(-10.4, -44.6, -1.6, -43.4, hex('#d8d0b8')); q.r(-10.4, -44.6, -1.6, -44.2, hex('#fff6e0'));
  q.r(-9, -46.8, -3, -44.6, T4.laca[2]); for (const u of [-8.4, -6.8, -4.6]) q.r(u, -46.4, u + 1, -44.6, T4.celda[4]);
  q.pol([[-11.2, -47.4], [-9.4, -47.2], [-7.4, -49], [-4.6, -49], [-2.6, -47.2], [-0.8, -47.4], [-2, -46.4], [-10, -46.4]], T4.laton[2]); q.l(-9.4, -47.6, -7.4, -49.2, T4.laton[4]); q.l(-7.4, -49.2, -4.6, -49.2, T4.laton[4]);
  q.r(-7.6, -50.4, -4.4, -49, T4.laca[1]); q.pol([[-9, -51], [-7, -51.2], [-6, -52.6], [-5, -51.2], [-3, -51], [-4, -50.2], [-8, -50.2]], T4.laton[3]); q.r(-6.4, -53.2, -5.6, -52, T4.laton[4]);
  // los soldaditos de barro, en fila a los dos lados
  for (const u of [-19, -16.8, -14.6, 2.6, 4.8, 7]) { q.r(u - 0.8, -45.6, u + 0.8, -43.2, T4.barro[1]); q.r(u - 0.8, -45.6, u + 0.2, -43.2, T4.barro[2]); q.r(u - 0.7, -47, u + 0.7, -45.6, T4.barro[3]); q.r(u - 0.3, -47.6, u + 0.5, -47, T4.barro[0]); }
  // la cuerda y su sombra en el agujero
  q.r(-7.7, -60, -4.3, -52, hex('#3a2a20')); q.r(-6.3, -60, -5.7, -53.4, hex('#e0c078'));
}

// PISO 2 · el agua de plata: gruta violeta con vetas de cinabrio, dos antorchas y el río
function h_piso2(q) {
  const T4 = h_T;
  q.r(-43, -51, 24, -30, (X, Y, u, v) => { const lu = Math.max(0, 1 - Math.hypot(u + 37, (v + 37) * 1.5) / 13, 1 - Math.hypot(u - 18, (v + 37) * 1.5) / 13), f = 0.3 + h_vn(u * 0.5, v * 0.7, 922) * 0.45 + Math.sin(v * 2 + Math.sin(u * 0.3) * 2) * 0.1; const c = h_ton(T4.gruta, f, X, Y); return lu > 0 ? u_mezcla(c, hex('#ffa850'), lu * 0.55) : c; });
  for (const [u, v, a, b] of [[-29, -39, -22, -37], [-22, -37, -18, -38], [-3, -39.4, 3, -36.8], [3, -36.8, 7, -37.6], [-13, -38.6, -9, -37]]) q.l(u, v, a, b, hex('#d03a2a'));
  // las orillas y el río
  q.r(-43, -35.4, 24, -30, (X, Y, u, v) => h_ton(T4.gruta, 0.7 - (v + 35.4) * 0.14 + (h(X, Y, 938) - 0.5) * 0.3, X, Y));
  for (const u of [-37, 18]) { q.r(u - 0.4, -36.8, u + 0.4, -34, T4.nog[2]); }
  q.r(-26.7, -51, -23.3, -39.6, hex('#352a34')); q.r(-25.3, -51, -24.7, -37, hex('#e0c078'));
}

// PISO 3 · las salas talladas: caliza de miel, puertas de tres piedras, espirales de ocre, la figurita en su nicho
// el mismo pincel, bajado dv unidades
function h_sube(q, dv) { return { ...q, Y: (v) => q.Y(v + dv), r: (a, b, c, d, k) => q.r(a, b + dv, c, d + dv, typeof k === 'function' ? (X, Y, u, v) => k(X, Y, u, v - dv) : k), e: (a, b, c, d, k) => q.e(a, b + dv, c, d, typeof k === 'function' ? (X, Y, u, v) => k(X, Y, u, v - dv) : k), pol: (p, k) => q.pol(p.map(([u, v]) => [u, v + dv]), k), l: (a, b, c, d, k, w) => q.l(a, b + dv, c, d + dv, k, w) }; }

function h_piso3(q0) {
  const T4 = h_T, M = T4.miel, q = h_sube(q0, 1.1);
  q.r(-32, -31, 35, -22.6, (X, Y, u, v) => { const lu = Math.max(...[-20.5, 1, 20].map((c) => 1 - Math.hypot(u - c, (v + 27) * 1.3) / 12)); return h_ton(M, 0.3 + lu * 0.42 + (h_vn(u * 0.8, v, 923) - 0.5) * 0.16, X, Y); });
  // el techo en voladizo (tres anillos) y el suelo
  q.r(-32, -31, 35, -30, M[1]); q.r(-32, -30, 35, -29.7, M[4]); q.r(-32, -29.7, 35, -29.2, M[1]);
  q.r(-32, -23.7, 35, -22.6, M[4]); q.r(-32, -23.1, 35, -22.6, M[1]);
  // los muros entre salas, con su puerta de tres piedras
  for (const u of [-10.5, 12]) { q.r(u - 1.6, -30, u + 1.6, -23.6, M[2]); q.r(u - 1.6, -30, u - 0.9, -23.6, M[4]); q.r(u + 0.9, -30, u + 1.6, -23.6, M[1]); }
  const puerta = (u, w, a) => { q.r(u - w - 1.3, -23.6 - a, u + w + 1.3, -23.6, M[4]); q.r(u - w - 2, -24.9 - a, u + w + 2, -23.6 - a, M[5]); q.r(u - w - 2, -23.9 - a, u + w + 2, -23.6 - a, M[2]); q.r(u - w, -23.6 - a, u + w, -23.6, hex('#4a2a18')); q.r(u + w, -23.6 - a, u + w + 0.5, -23.6, M[2]); };
  puerta(-20.5, 2, 3.9); puerta(-26.6, 1, 2.7); puerta(-14.6, 1, 2.7);
  // las espirales de ocre rojo
  const esp = (cu, cv, r, g) => { for (let k = 0; k < 70; k++) { const a = k / 70 * Math.PI * 3.1 - 1, d = r * (1 - k / 82); q.pon(q.X(cu + Math.cos(a) * d * g), q.Y(cv + Math.sin(a) * d), hex('#b4341e')); } };
  esp(-5.2, -26.6, 2.6, 1); esp(1, -26.6, 2.6, -1); esp(7.2, -26.6, 2.6, 1);
  // la mujer dormida en su nicho, tinajas y un banco
  q.e(20, -26.2, 4.2, 2.7, hex('#6a3e20')); q.r(15.6, -25.2, 24.4, -23.6, M[4]); q.r(15.6, -25.2, 24.4, -24.8, M[5]);
  q.e(18.4, -25.9, 0.8, 0.7, T4.barro[3]); q.e(20, -26, 1.3, 1, T4.barro[3]); q.e(21.9, -25.9, 1.4, 1, T4.barro[2]);
  for (const u of [31.4, 14.6]) { q.e(u, -24.7, 1.2, 1.2, T4.barro[2]); q.r(u - 0.6, -26.2, u + 0.6, -25.6, T4.barro[3]); }
  q.r(25.8, -53, 29.2, -29.2, (X, Y, u, v) => u_mezcla(hex('#3a2a1c'), M[1], h_tr(v, -38, -29))); q.r(27.2, -51, 27.8, -25, hex('#e0c078'));
}

// PISO 4 · la ciudad con su pozo: la toba clara con dos niveles de celdas encendidas, la escalera y el pozo con su agua
const h_CELDAS = [[-25.5, -13.5, -20, 0], [-11.5, 0.5, -20, 1], [5.5, 19, -20, 2], [21, 38.9, -20, 3], [-25.5, -9, -13.2, 4], [-7, 11.5, -13.2, 5], [13.5, 26, -13.2, 6], [28, 38.9, -13.2, 7]];

function h_piso4(q) {
  const T4 = h_T, P = T4.toba, D = T4.celda;
  q.r(-28, -22, 39, -7, (X, Y, u, v) => h_ton(P, 0.62 + (h_vn(u * 0.9, v * 0.9, 924) - 0.5) * 0.5 - (h(X, Y, 925) < 0.06 ? 0.3 : 0), X, Y));
  for (const [a, b, v, k] of h_CELDAS) {
    const cu = (a + b) / 2, hh = 5.6;
    q.r(a, v, b, v + hh, (X, Y, u, w) => { const e = Math.min(u - a, k === 3 || k === 7 ? 9 : b - u); if (e < 1.3 && w - v < 1.5 && e + (w - v) < 1.5) return 0; const l = 1 - Math.hypot((u - cu) / 9, (w - v - 2.2) / 5); return w > v + hh - 0.9 ? D[4] : h_ton(D, 0.24 + l * 0.42, X, Y); });
    q.r(a + 1, v - 0.4, b - (k === 3 || k === 7 ? 0 : 1), v, D[0]);
  }
  const S1 = -14.9, S2 = -8.2;   // los suelos de los dos niveles
  // establo: pesebre y cabra · bodega: tinajas · iglesia: ábside y cruz · galería · cocina · dormitorio · despensa
  q.r(-25, S1 - 1.4, -21.6, S1, T4.nog[3]); q.r(-25, S1 - 1.8, -21.6, S1 - 1.2, hex('#e8c860')); q.r(-19.6, S1 - 2.4, -16.4, S1 - 1, hex('#f4ece0')); q.r(-16.8, S1 - 3.4, -15.2, S1 - 1.9, hex('#f4ece0')); q.r(-19.4, S1 - 1, -18.8, S1, hex('#c8b8a0')); q.r(-17.4, S1 - 1, -16.8, S1, hex('#c8b8a0'));
  for (const u of [-9.6, -6.8, -4, -1.4]) { q.e(u, S1 - 1.5, 1.15, 1.6, T4.barro[2]); q.e(u - 0.4, S1 - 1.9, 0.5, 0.9, T4.barro[3]); q.r(u - 0.6, S1 - 3.5, u + 0.6, S1 - 2.9, T4.barro[1]); }
  q.e(12.2, S1 - 1.6, 3, 3.6, D[1]); q.r(9, S1, 15.6, S1 + 1.1, P[2]); q.r(11.9, S1 - 3.8, 12.7, S1 - 0.6, hex('#fff2c0')); q.r(11, S1 - 3, 13.6, S1 - 2.3, hex('#fff2c0')); q.r(7.2, S1 - 3, 7.8, S1, P[4]); q.r(16.6, S1 - 3, 17.2, S1, P[4]);
  q.r(-23.4, S2 - 1.8, -19.6, S2, P[1]); q.r(-22.4, S2 - 1.4, -20.6, S2, hex('#ff8a30')); q.e(-21.5, S2 - 2.5, 1.4, 0.9, hex('#3a2a24')); q.r(-16, S2 - 1.6, -11, S2 - 1, T4.nog[4]); q.r(-15.4, S2 - 1, -14.8, S2, T4.nog[2]); q.r(-12.2, S2 - 1, -11.6, S2, T4.nog[2]);
  for (const [u, c] of [[-4.5, '#4a7ac0'], [1.5, '#c84a4a'], [7.5, '#5a9a5a']]) { q.r(u - 2.2, S2 - 1.1, u + 2.2, S2, hex(c)); q.r(u - 2.2, S2 - 1.5, u - 1, S2 - 0.8, hex('#f4ece0')); }
  for (const u of [15.4, 17.6, 19.8]) { q.e(u, S2 - 1.1, 1, 1.1, hex('#d8c088')); } q.e(18.7, S2 - 2.8, 1, 0.9, hex('#c8a870'));
  // la piedra redonda junto al paso, y la escalera entre niveles
  q.e(24, S2 - 2.1, 2, 2.1, P[1]); q.e(23.8, S2 - 2.2, 1.6, 1.7, P[3]); q.e(24, S2 - 2.1, 0.5, 0.5, D[0]);
  for (let k = 0; k < 6; k++) { q.r(1.2 + k * 0.8, S1 + k * 1.1 - 0.4, 2.4 + k * 0.8 + 0.8, S1 + k * 1.1 + 0.7, D[4]); q.r(1.2 + k * 0.8, S1 + k * 1.1 + 0.3, 2.4 + k * 0.8 + 0.8, S1 + k * 1.1 + 0.7, D[1]); }
  // el pozo: sillares, la luz que baja y el agua en el fondo
  q.r(38.8, -51, 43, -7.4, (X, Y, u, v) => { const l = h_cl(1 - (v + 50) / 46); const e = Math.min(u - 38.8, 43 - u); return e < 0.7 && !(u < 40 && ((v > -20 && v < S1) || (v > -13.2 && v < S2))) ? (Math.floor(v / 1.8) & 1 ? P[1] : P[2]) : u_mezcla(hex('#2c3448'), hex('#a8d0e0'), l * 0.75 + (u < 41 ? 0.06 : 0)); });
  q.r(39.4, -9.8, 42.4, -7.4, hex('#2e78b8')); q.r(39.4, -9.8, 42.4, -9.4, hex('#a0e0f4'));
}

// la vitrina, el paisaje de arriba y la tierra maciza (fijo) más los cuatro pisos encendidos, con su mapa; se pinta una vez
// por escala
const h_TIERRA = new Map();

function h_tierraFijo(R, s) {
  const key = Math.round(s * 100); if (h_TIERRA.has(key)) return h_TIERRA.get(key);
  const T4 = h_T, OX = 160, OY = 176, fuera = R.nuevo(), base = R.nuevo(), id = new Uint8Array(320 * 180), ap = new Float32Array(320 * 180), luz = R.nuevo();
  const prev = R.usar(base), q = h_pin(R, OX, OY, s);
  // el fondo pintado de la vitrina: cielo tramado, sol, nubes y montes lejanos
  q.r(-44, -68, 44, -46, (X, Y, u, v) => h_ton(T4.cieloM, h_tr(v, -68, -50) + (h_vn(u * 0.12, v * 0.5, 926) - 0.5) * 0.2, X, Y, 0.9));
  q.e(35, -63.5, 2.4, 2.4, hex('#fff4c0')); q.e(35, -63.5, 1.7, 1.7, hex('#ffe07a'));
  for (const [u, v, r] of [[-26, -64, 4], [-22.5, -64.6, 3], [22, -61.4, 3.2], [19, -61, 2.4]]) q.e(u, v, r * 1.5, r * 0.42, (X, Y, a, b) => b < v ? hex('#ffffff') : hex('#dcecec'));
  q.r(-44, -58, 44, -46, (X, Y, u, v) => { const m = -52.6 - 2.6 * Math.sin(u * 0.11 + 1) - 1.2 * Math.sin(u * 0.27), n = -51 - 1.4 * Math.sin(u * 0.19 + 4); return v > n ? h_ton(T4.hier, 0.62 + (h(X, Y, 927) - 0.5) * 0.3, X, Y) : v > m ? hex((X + Y) & 1 ? '#88acb0' : '#7ca0a8') : 0; });
  // LA PIRÁMIDE: cuatro cuerpos de talud y tablero, su escalinata
  for (let k = 0; k < 4; k++) { const w = 9 - k * 2.1, b = -49.4 - k * 2.6; q.pol([[-35 - w, b], [-35 - w + 0.9, b - 1.5], [-35 + w - 0.9, b - 1.5], [-35 + w, b]], (X, Y, u, v) => h_ton(T4.piedra, u < -35 ? 0.72 : 0.42, X, Y, 0.9)); q.r(-35 - w + 0.5, b - 2.6, -35 + w - 0.5, b - 1.4, hex('#c8604a')); q.r(-35 - w + 0.5, b - 2.6, -35 + w - 0.5, b - 2.2, T4.piedra[4]); q.r(-35 + w * 0.35, b - 2.2, -35 + w - 0.5, b - 1.4, hex('#983e30')); }
  q.pol([[-37.2, -49.2], [-36.2, -59.6], [-33.8, -59.6], [-32.8, -49.2]], (X, Y, u, v) => (Math.floor(v * 1.25) & 1) ? T4.piedra[3] : T4.piedra[1]);
  // EL TEMPLO de Malta: fachada de bloques dorados y la puerta de tres piedras
  q.pol([[11.6, -49.6], [12.4, -56.4], [25.6, -56.4], [26.4, -49.6]], (X, Y, u, v) => h_ton(T4.miel, 0.62 - (u - 19) * 0.018 + (h_vn(u, v, 928) - 0.5) * 0.2, X, Y)); for (let k = 0; k < 3; k++) { q.r(11.8, -55 + k * 1.9, 26.2, -54.7 + k * 1.9, T4.miel[1]); for (let m = 0; m < 5; m++) q.r(13.4 + m * 2.9 + (k & 1) * 1.4, -55 + k * 1.9, 13.7 + m * 2.9 + (k & 1) * 1.4, -53.1 + k * 1.9, T4.miel[1]); }
  q.r(11.4, -57.8, 26.6, -56.4, T4.miel[4]); q.r(11.4, -57.8, 26.6, -57.4, T4.miel[5]); q.r(11.4, -56.7, 26.6, -56.4, T4.miel[1]);
  q.r(16, -54.6, 22, -49.4, T4.miel[5]); q.r(15.2, -55.8, 22.8, -54.4, T4.miel[5]); q.r(15.2, -54.7, 22.8, -54.4, T4.miel[2]); q.r(17.3, -54.4, 20.7, -49.4, hex('#3a2014'));
  // LA CASITA de adobe, con su puerta azul, la ventana encendida y la azotea con ropa
  q.r(29.6, -56.4, 38, -49.4, (X, Y, u, v) => h_ton(T4.toba, u < 36.6 ? 0.92 : 0.45, X, Y, 0.7)); q.r(29.2, -57.4, 38.4, -56.2, T4.toba[2]); q.r(29.2, -57.4, 38.4, -57, T4.toba[4]); q.r(29.6, -56.2, 38, -55.8, T4.toba[1]);
  q.r(31, -53.6, 33.2, -49.4, hex('#2e6a98')); q.r(31, -53.6, 31.6, -49.4, hex('#58a0c8')); q.r(34.6, -54.2, 36.6, -52, hex('#5a3a24')); q.r(34.9, -53.9, 36.3, -52.3, hex('#ffd878')); q.r(36.2, -59.4, 37.4, -57.2, T4.toba[1]);
  // la hierba: la franja de arriba (el suelo que se aleja) y la colina con sus arbolitos
  q.r(-44, -62, 44, -46, (X, Y, u, v) => { const g = h_perfil(u); if (v < g - 1.9 * (1 - 0.4 * h_su((-g - 50) / 9)) || v > g + 1) return 0; const br = h(X, 3, 929), f = 0.35 + (g - v) * 0.16 + (h(X >> 1, Y, 930) - 0.5) * 0.5 + (u < -6 && g < -51 ? 0.14 : 0) - (u > -4 && g < -51.5 ? 0.12 : 0); if (v > g + 0.25 && br < 0.5) return 0; return h_ton(T4.hier, f, X, Y); });
  for (const [u, r] of [[-15.5, 1.5], [-11, 1.7], [0.5, 1.6], [5, 1.4], [-19.4, 1.2]]) { const g = h_perfil(u) - 1.2; q.r(u - 0.3, g - 1, u + 0.3, g + 0.6, T4.nog[1]); q.e(u, g - 1.9, r, r * 1.05, T4.hier[1]); q.e(u - 0.35, g - 2.3, r * 0.65, r * 0.65, T4.hier[3]); }
  // la tierra en capas, con raicillas
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const u = (x + 0.5 - OX) / s, v = (y + 0.5 - OY) / s; if (Math.abs(u) > 44 || v > -6 || v < h_perfil(u) + 0.6) continue; R.pset(x, y, h_estrato(x, y, u, v, s)); const [k, a] = h_pisoEn(u, v); if (k) { id[y * 320 + x] = k; ap[y * 320 + x] = a; } }
  for (const [u, l] of [[-42, 4], [-30, 5], [12, 5], [15, 3.4], [35, 5], [23, 4]]) { let a = u, b = h_perfil(u) + 1; for (let k = 0; k < l; k++) { const c = a + (h(u, k, 931) - 0.5) * 2, d = b + 1; q.l(a, b, c, d, hex('#a88458')); a = c; b = d; } }
  // conchas y cristales incrustados
  for (const [u, v] of [[-38, -28], [31.5, -36], [-36, -12]]) { q.e(u, v, 1.5, 1.2, hex('#d8c8a8')); q.e(u + 0.4, v + 0.2, 0.7, 0.6, hex('#8a745c')); }
  // la peana de nogal con su moldura, sus vetas, la plaquita y las patas de latón
  R.usar(fuera);
  const f2 = q;
  f2.r(-46, -6.4, 46, -1, (X, Y, u, v) => h_ton(T4.nog, 0.62 - (v + 6.4) * 0.07 + Math.sin(u * 0.4 + Math.sin(u * 0.09) * 3 + v * 2.6) * 0.1 + (h(X >> 2, Y, 932) - 0.5) * 0.14, X, Y, 0.5));
  f2.r(-47, -7.2, 47, -5.8, T4.nog[4]); f2.r(-47, -7.2, 47, -6.8, T4.nog[5]); f2.r(-47, -6, 47, -5.6, T4.nog[1]); f2.r(-46, -1.4, 46, -0.9, T4.nog[1]);
  for (const u of [-44, 40]) { f2.r(u, -1, u + 4, 0, T4.laton[1]); f2.r(u, -1, u + 4, -0.6, T4.laton[3]); }
  f2.r(-6, -4.8, 6, -2.2, T4.laton[2]); f2.r(-6, -4.8, 6, -4.3, T4.laton[4]); f2.r(-6, -2.6, 6, -2.2, T4.laton[1]); f2.e(0, -3.5, 0.9, 0.8, T4.laton[1]); f2.r(-4.4, -3.8, -1.8, -3.3, T4.laton[1]); f2.r(1.8, -3.8, 4.4, -3.3, T4.laton[1]);
  // los montantes y el marco de arriba (sin tapa)
  for (const [u, m] of [[-45.4, 1], [43.8, 0]]) { f2.r(u, -69.4, u + 1.6, -7, T4.nog[3]); f2.r(u, -69.4, u + 0.6, -7, T4.nog[5]); f2.r(u + 1.1, -69.4, u + 1.6, -7, T4.nog[1]); f2.r(u - 0.5, -70.4, u + 2.1, -68, T4.laton[2]); f2.r(u - 0.5, -70.4, u + 2.1, -69.8, T4.laton[4]); f2.r(u - 0.3, -10, u + 1.9, -7.2, T4.laton[2]); f2.r(u - 0.3, -10, u + 1.9, -9.5, T4.laton[4]); }
  f2.r(-44, -69.6, 44, -68, T4.nog[3]); f2.r(-44, -69.6, 44, -69.1, T4.nog[5]); f2.r(-44, -68.4, 44, -68, T4.nog[1]);
  // los pisos encendidos, cada uno recortado a su hueco al componer
  const B2 = [];
  for (const f of [h_piso1, h_piso2, h_piso3, h_piso4]) { const b = R.nuevo(); R.usar(b); f(q); B2.push(b); }
  for (let i = 0; i < id.length; i++) if (id[i]) luz[i] = B2[id[i] - 1][i] || h_TB;
  R.usar(prev);
  // las filas y columnas ocupadas, y el contorno de tinta por fuera
  const F = { base, fuera, id, ap, luz, x0: Math.max(1, Math.floor(OX - 48 * s)), x1: Math.min(318, Math.ceil(OX + 48 * s)), y0: Math.max(1, Math.floor(OY - 71 * s)), y1: Math.min(178, Math.ceil(OY + 1)), OX, OY };
  h_TIERRA.set(key, F); return F;
}

// c_tierra: ver la cabecera del grupo H
const h_HOYOS = [[-25, -51], [-6, -59.8], [27.6, -50.8], [40.9, -50.8]];

const h_VARAS = [-21, -16, -11, -3, 2, 7, 11.5];

// una pluma blanca de x, y (su centro), girada a rad: el raquis curvo y las barbas en dos tonos
function h_pluma(R, x, y, s, a) {
  const ca = Math.cos(a), sa = Math.sin(a), L = 8 * s, B = new Map();
  for (let j = -Math.ceil(L + 2); j <= L + 2; j++) for (let i = -Math.ceil(L + 2); i <= L + 2; i++) { const u = (i * ca + j * sa) / s, v = (-i * sa + j * ca) / s - 0.045 * u * u + 0.8; const w = u < -4 ? 0.35 : 2.3 * Math.sin(Math.PI * h_cl((u + 4.4) / 11.6)) * (v < 0 ? 1 : 0.8); if (u < -7.4 || u > 7 || Math.abs(v) > Math.max(w, 0.5 / s)) continue; const c = Math.abs(v) < Math.max(0.3, 0.45 / s) ? hex('#c8b890') : (u > -2.6 && Math.floor((u + Math.abs(v)) * 1.1) % 4 === 0 && s > 0.8) ? hex('#b8c8dc') : v < 0 ? hex('#ffffff') : hex('#dce6f2'); B.set(i + ',' + j, [i, j, c]); }
  for (const [i, j] of B.values()) for (const [p, q] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!B.has((i + p) + ',' + (j + q))) R.pset(Math.round(x) + i + p, Math.round(y) + j + q, hex('#3a4258'));
  for (const [i, j, c] of B.values()) R.pset(Math.round(x) + i, Math.round(y) + j, c);
}

const h_ARC = h_rp('#3e2016', '#6a3c28', '#946044', '#bc8862', '#dcb088', '#f4d8b4');

const h_OCRE = h_rp('#3a1410', '#6a261a', '#96402a', '#b85c40', '#d08060', '#eab894');

const h_FALDA = h_rp('#46221a', '#784232', '#a0604a', '#bc8064', '#d4a284', '#eeccac');

const h_CAMA = h_rp('#38221a', '#5c3e2c', '#806044', '#a4825e', '#c4a47c', '#e2c8a0');

const h_GB = h_rp('#3a2018', '#5e3a2a', '#825844', '#a87860', '#c89c80', '#e8c8a8');

const h_GC = {
  piel: h_rp('#6a3428', '#a05c44', '#d08a68', '#ecb090', '#f8ccb0', '#ffe4d0'), pelo: h_rp('#0c0a14', '#1a1622', '#2a2434', '#3e364a', '#5a5068', '#80748c'),
  tunica: [h_rp('#5a1014', '#8a1c1e', '#b82a28', '#dc4436', '#f07050', '#ffa884'), h_rp('#123a28', '#1e5a3c', '#2e8054', '#4aa870', '#78cc94', '#b0ecc0'), h_rp('#241c60', '#3a308a', '#5448b4', '#7468d4', '#9c94ec', '#c8c4ff')],
  coraza: h_rp('#1c1218', '#34222a', '#4e3438', '#6c4a48', '#90685c', '#b89078'), cinta: hex('#f04a34'), pantalon: h_rp('#1a2460', '#2c3c8c', '#4456b4', '#6478d4', '#90a4ec', '#c0d0ff'), bota: h_rp('#141018', '#241c28', '#382e3c', '#504454', '#6c6070', '#908494'), panuelo: h_rp('#0e4a44', '#1c6e64', '#309488', '#54b8a8', '#88d8c8', '#c0f4e8'),
};

// las seis caras: [dónde va el moño, bigote, perilla, cejas] y el color de la túnica cuando se pinta
const h_CARAS = [['d', 'fino', 0, 0, 0], ['i', 'rizado', 1, 1, 1], ['c', 'no', 0, 0, 2], ['gorro', 'ancho', 1, 1, 0], ['d', 'corto', 0, 1, 2], ['i', 'ancho', 2, 0, 1]];

// los pequeños y enteros (o ya desmontados) se guardan ya dibujados: una fila de treinta no cuesta nada
const h_FILA = new Map();

const h_HG = h_rp('#20283a', '#3a4252', '#6a7688', '#9aa8b8', '#c8d4de', '#eef4f8', '#ffffff');

// el cromo líquido: el tono de la plata según la normal (nx, ny: −1…1), como un espejo curvo que ve el techo claro arriba,
// el horizonte oscuro en medio y la mesa abajo; c, la luz cálida que recoge por debajo
function h_cromo(nx, ny, X, Y, t, c) {
  const w = ny + Math.sin(nx * 3 + t * 1.6) * 0.07, b = h_BAY[(Y & 3) * 4 + (X & 3)] * 0.1, k = w + b, e = Math.hypot(nx, ny);
  if (e > 0.93) return ny > 0.1 ? u_mezcla(h_HG[3], c, 0.35) : h_HG[1];
  if (Math.hypot(nx + 0.42, ny + 0.5) < 0.2) return h_HG[6];
  if (k < -0.62) return h_HG[4]; if (k < -0.3) return h_HG[5]; if (k < -0.02) return h_HG[4]; if (k < 0.1) return h_HG[3];
  if (k < 0.3) return h_HG[1]; if (k < 0.46) return h_HG[2]; if (k < 0.7) return u_mezcla(h_HG[3], c, 0.22); return u_mezcla(h_HG[4], c, 0.4);
}

// las gotas como metabolas: G = [{ u, v, ru, rv }] en unidades; donde se tocan se funden de verdad
function h_plata(R, x, y, s, G, t, o = {}) {
  if (!G.length) return; const c = o.calor ?? hex('#c88a50'); let a = 1e9, b = -1e9, e = 1e9, f = -1e9;
  for (const g of G) { a = Math.min(a, g.u - g.ru * 2); b = Math.max(b, g.u + g.ru * 2); e = Math.min(e, g.v - g.rv * 2); f = Math.max(f, g.v + g.rv * 2); }
  const x0 = Math.floor(x + a * s) - 1, x1 = Math.ceil(x + b * s) + 1, y0 = Math.floor(y + e * s) - 1, y1 = Math.min(o.fondo ?? 999, Math.ceil(y + f * s) + 1), W = x1 - x0 + 1, D = new Uint8Array(W * (y1 - y0 + 1));
  for (let Y = y0; Y <= y1; Y++) for (let X = x0; X <= x1; X++) {
    const u = (X + 0.5 - x) / s, v = (Y + 0.5 - y) / s; let F = 0, gx = 0, gy = 0;
    for (const g of G) { const p = (u - g.u) / g.ru, q = (v - g.v) / g.rv, d = p * p + q * q + 0.02, k = 1 / (d * d); F += k; gx += k * k * d * p; gy += k * k * d * q; }
    if (F < 1) continue; const l = Math.hypot(gx, gy) || 1, m = Math.pow(F, -0.25); D[(Y - y0) * W + X - x0] = 1; R.pset(X, Y, h_cromo(gx / l * m, gy / l * m, X, Y, t, c));
  }
  if (o.borde !== false) for (let Y = y0; Y <= y1; Y++) for (let X = x0; X <= x1; X++) { const i = (Y - y0) * W + X - x0; if (!D[i] && ((X > x0 && D[i - 1]) || (X < x1 && D[i + 1]) || (Y > y0 && D[i - W]) || (Y < y1 && D[i + W]))) R.pset(X, Y, h_TINTA); }
}

const h_TZ = { b: hex('#eef2e8'), am: hex('#ffe070'), az: hex('#9cd4f4'), ro: hex('#f4a08c') };

// un punto de tiza: la pizarra asoma por el grano; y su polvo alrededor
const h_tiza = (R, X, Y, c, f = 1) => { X = Math.round(X); Y = Math.round(Y); if (h(X, Y, 961) < 0.1) return; h_mz(R, X, Y, c, (0.78 + h(X, Y, 962) * 0.22) * f); };

function h_tzL(R, x0, y0, x1, y1, c, u = 1, w = 1) { const n = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)))); for (let k = 0; k <= n * u; k++) for (let j = 0; j < w; j++) h_tiza(R, lerp(x0, x1, k / n), lerp(y0, y1, k / n) + j, c); }

function h_tzA(R, cx, cy, r, a0, a1, c, u = 1, w = 1) { const n = Math.ceil(Math.abs(a1 - a0) * r * 1.2) + 1, v = new Set(); for (let k = 0; k <= n * u; k++) { const a = lerp(a0, a1, k / n); for (let j = 0; j < w; j++) { const X = Math.round(cx + Math.cos(a) * (r - j)), Y = Math.round(cy + Math.sin(a) * (r - j)), q = X + ',' + Y; if (!v.has(q)) { v.add(q); h_tiza(R, X, Y, c); } } } }

// un electrón: un punto de tiza amarilla con su halo
function h_tzE(R, x, y, s, f = 1) { const r = Math.max(1, 1.15 * s); for (let j = -Math.ceil(r + 1); j <= r + 1; j++) for (let i = -Math.ceil(r + 1); i <= r + 1; i++) { const d = Math.hypot(i, j); if (d <= r) h_mz(R, x + i, y + j, h_TZ.am, f); else if (d <= r + 1.2) h_mz(R, x + i, y + j, h_TZ.am, 0.28 * f); } }

// la cara de un átomo de tiza: contento (hierro) o abrazado a lo suyo con los ojos cerrados (mercurio)
function h_tzCara(R, x, y, s, k, t, i) { const e = Math.max(1, Math.round(1.6 * s)); if (k === 'hierro') { const g = ((t * 0.4 + i * 0.37) % 1) < 0.06; for (const d of [-1, 1]) { h_tiza(R, x + d * e, y - s * 0.8, h_TZ.b); if (!g && s >= 1) h_tiza(R, x + d * e, y - s * 0.8 - 1, h_TZ.b); } h_tzA(R, x, y + 0.4 * s, 1.8 * s, 0.35, Math.PI - 0.35, h_TZ.b); } else { for (const d of [-1, 1]) h_tzL(R, x + d * e - (d < 0 ? 1 : 0), y - s * 0.7, x + d * e + (d > 0 ? 1 : 0), y - s * 0.7, h_TZ.b); h_tzL(R, x - s * 0.7, y + 1.4 * s, x + s * 0.7, y + 1.4 * s, h_TZ.b); } }

// h_torno: un objeto de revolución (frasco, vaso, tarro, farol) con su perfil [[v, medio ancho]…] de arriba abajo; col(X, Y,
// u, v, n) da el color (n: −1…1 a lo ancho; 0 no pinta) y lleva el contorno de tinta
function h_torno(R, ox, oy, s, pf, col, borde = true) {
  const v0 = pf[0][0], v1 = pf[pf.length - 1][0], wm = Math.max(...pf.map((p) => p[1])), an = (v) => { for (let k = 1; k < pf.length; k++) if (v <= pf[k][0]) { const [a, w] = pf[k - 1], [b, z] = pf[k]; return b === a ? z : lerp(w, z, (v - a) / (b - a)); } return pf[pf.length - 1][1]; };
  const x0 = Math.floor(ox - wm * s) - 2, x1 = Math.ceil(ox + wm * s) + 2, y0 = Math.floor(oy + v0 * s) - 1, y1 = Math.ceil(oy + v1 * s) + 1, W = x1 - x0 + 1, D = new Uint8Array(W * (y1 - y0 + 1));
  for (let Y = y0; Y <= y1; Y++) for (let X = x0; X <= x1; X++) { const u = (X + 0.5 - ox) / s, v = (Y + 0.5 - oy) / s; if (v < v0 || v > v1) continue; const w = an(v); if (Math.abs(u) > w) continue; D[(Y - y0) * W + X - x0] = 1; const c = col(X, Y, u, v, u / w); if (c) R.pset(X, Y, c); }
  if (borde) for (let Y = y0; Y <= y1; Y++) for (let X = x0; X <= x1; X++) { const i = (Y - y0) * W + X - x0; if (!D[i] && (D[i - 1] && X > x0 || D[i + 1] && X < x1 || D[i - W] || D[i + W])) R.pset(X, Y, h_TINTA); }
}

const h_VID = h_rp('#6a8a98', '#a8c8d0', '#d4ecec', '#ffffff'), h_LAT = h_rp('#4a2c12', '#8a6224', '#c8962e', '#e8c060', '#fff0b0');

// un frasco de vidrio con su líquido (rampa L de 4), burbujas y brillo; el nivel nv se mece
function h_frasco(R, x, y, s, pf, L, nv, t, k) {
  h_torno(R, x, y, s, pf, (X, Y, u, v, n) => {
    const niv = nv + Math.sin(t * 2.2 + k + u * 0.5) * 0.35;
    if (Math.abs(n + 0.55) < 0.16 && v > pf[0][0] + 1.4) return h_VID[3];
    if (v < niv) return Math.abs(n) > 0.72 ? h_VID[1] : u_mezcla(R.pget(X, Y), h_VID[2], 0.55);
    if (v < niv + 0.9) return L[3]; return h_ton(L, 0.62 - n * 0.32 - (v - niv) * 0.02, X, Y, 0.6);
  });
  const b = pf[pf.length - 1][0]; for (let m = 0; m < 3; m++) { const f = (t * 0.7 + m / 3 + k * 0.21) % 1; R.pset(Math.round(x + Math.sin(m * 2 + k + f * 5) * 1.4 * s), Math.round(y + lerp(b - 1, nv + 0.6, f) * s), L[3]); }
}

// humo de color que sube, se ensancha y se deshace
function h_humo(R, x, y, s, c, t, k, f0 = 0.8, al = 15) { for (let m = 0; m < 9; m++) { const f = (t * 0.28 + m / 9 + k * 0.13) % 1, X = x + Math.sin(f * 6 + t * 0.8 + k + m) * (1 + f * 3) * s, Y = y - f * al * s, r = (0.7 + f * 2.1) * s; for (let j = -Math.ceil(r); j <= r; j++) for (let i = -Math.ceil(r); i <= r; i++) { const d = Math.hypot(i, j) / r; if (d > 1) continue; const A = Math.round(X + i), B = Math.round(Y + j); if ((1 - f) * (1.1 - d * 0.5) + h_BAY[(B & 3) * 4 + (A & 3)] * 0.6 > 0.34) h_mz(R, A, B, d < 0.5 && i + j < 0 ? u_mezcla(c, 0xffffffff, 0.4) : c, (1 - f) * f0); } } }

const h_GAG = {
  // la cuerda trenzada que baja de o.desde ([x, −4]) y el arnés; x, y: el CENTRO de Atom (el .centro que devuelve T.AT.atom).
  // Las cinchas pasan por detrás de su cuerpo y el cinturón va por debajo de la cara: nunca la tapan
  cuerda(R, x, y, t, s, o) {
    const g = o.giro ?? 0, [ax, ay] = o.desde ?? [x, -4], co = Math.cos(g), v = Math.min(1, Math.abs(o.vel ?? 0)), q = h_pin(R, x, y, s), yr = y - 13 * s, L = Math.hypot(x - ax, yr - ay), P = h_rp('#6a4422', '#a87840', '#dcb470', '#f8e0a8'), ps = o.parte ?? 'todo', cin = h_rp('#5a1a1a', '#a83428', '#e0563c', '#f89070'), r = 6 * (0.66 + 0.34 * Math.abs(co));
    if (ps !== 'delante') {
      const w = Math.max(1, Math.round(1.1 * s)); for (let k = 0; k <= L; k++) { const f = k / Math.max(1, L), X = Math.round(lerp(ax, x, f) + Math.sin(f * Math.PI) * Math.sin(t * 1.7 + f * 3) * 1.2 + (v ? Math.sin(f * 14 + g) * 0.7 * v : 0)), Y = Math.round(lerp(ay, yr, f)); R.pset(X - w - 1, Y, h_TINTA); R.pset(X + w + 1, Y, h_TINTA); for (let i = -w; i <= w; i++) { const m = (((Y + i * 1.2 - g * 2.2 * s) / (1.25 * s)) % 4 + 4) % 4; R.pset(X + i, Y, m < 0.9 ? P[0] : m < 1.9 ? P[1] : m < 3.2 ? P[2] : P[3]); } }
      // las dos cinchas, por fuera del cuerpo, hasta el cinturón
      for (const d of [-1, 1]) for (const [w2, c] of [[3, h_TINTA], [1.5, cin[2]]]) { q.l(0, -8.6, d * r * 1.12, -3.4, c, w2); q.l(d * r * 1.12, -3.4, d * r, 5.4, c, w2); }
      // el nudo y el mosquetón
      q.e(0, -13.4, 2.4, 1.8, h_TINTA); q.e(0, -13.4, 1.7, 1.2, P[2]); q.e(-0.4, -13.8, 0.7, 0.5, P[3]); q.e(0, -10, 2.1, 2.6, h_TINTA); q.e(0, -10, 1.5, 2, h_LAT[3]); q.e(-0.5, -10.6, 0.6, 0.9, h_LAT[4]); q.e(0.1, -9.8, 0.6, 1, h_TINTA);
    }
    if (ps !== 'detras') {
      const pa = 0.5 / s; for (let a = -r; a <= r; a += pa) { const b = 5.4 + 0.9 * Math.sqrt(Math.max(0, 1 - (a / r) ** 2)); q.r(a, b - 0.4, a + pa, b + 2.6, h_TINTA); } for (let a = -r + 0.8; a <= r - 0.8; a += pa) { const b = 5.4 + 0.9 * Math.sqrt(Math.max(0, 1 - (a / r) ** 2)), n = Math.floor((a + g * r + 400) / 2.4) & 1; q.r(a, b + 0.4, a + pa, b + 1.9, n ? cin[3] : cin[1]); }
      const hb = Math.sin(g) * r * 0.8; if (co > 0) { q.r(hb - 1.6, 5.7, hb + 1.6, 9, h_TINTA); q.r(hb - 1, 6.4, hb + 1, 8.4, h_LAT[3]); }
      if (v > 0.05) for (let m = 0; m < 4; m++) { const a0 = g * 1.3 + m * 1.57; for (let k = 0; k < 9 * s; k++) { const a = a0 - k * 0.11 / s; if (Math.sin(a) < -0.2) continue; h_mz(R, x + Math.cos(a) * 14 * s, y + ((m & 1) * 9 - 5 + Math.sin(a) * 2.6) * s, 0xffffffff, (1 - k / (9 * s)) * 0.85 * v); } }
    }
    return { dir: co >= 0 ? 1 : -1, canto: Math.abs(co), gancho: [x, y - 10 * s] };
  },
  // la bandeja lacada con cinco frascos de formas distintas, cada uno con su humo
  frascos(R, x, y, t, s, o) {
    const q = h_pin(R, x, y, s), LQ = [h_rp('#5a0e1a', '#a82030', '#e04848', '#ff9a90'), h_rp('#0e4a2a', '#209050', '#4cc878', '#b0f4c0'), h_rp('#6a3a08', '#c87a14', '#f4b030', '#ffe690'), h_rp('#3a1660', '#7038b0', '#a868e0', '#dcb8ff'), h_rp('#103a6a', '#2470b8', '#48a8e8', '#b0e4ff')];
    const F = [[-13, [[-9, 1.3], [-6, 1.3], [-4.4, 3.2], [-2, 3.5], [0, 2.4]], -4.2], [-6.4, [[-12, 1.5], [-8.4, 1.4], [-7, 2.4], [0, 2.5]], -6.6], [0.2, [[-10.5, 1.1], [-8.6, 1.9], [-7, 1.9], [-5.8, 1.1], [-4.4, 2.8], [-1.6, 3.1], [0, 2.1]], -4.8], [6.8, [[-13.4, 1.5], [-9.6, 1.3], [-1.4, 3.3], [0, 3.3]], -5], [13.4, [[-8.6, 2.2], [-7.4, 1.8], [-6, 3], [-0.8, 3], [0, 2.4]], -4.8]];
    h_som(R, x + 1.5 * s, y, 19 * s, 1.4 * s, 0.38);
    F.forEach(([u, p], k) => h_humo(R, x + u * s, y - 2.4 * s + (p[0][0] - 1) * s, s, LQ[k][2], t, k));
    q.pol([[-18.6, -3.4], [18.6, -3.4], [17, 0], [-17, 0]], h_TINTA); q.pol([[-17.4, -2.6], [17.4, -2.6], [16.2, -0.6], [-16.2, -0.6]], (X, Y, u, v) => v < -2 ? hex('#e05038') : h_ton(h_T.laca, 0.42 - Math.abs(u) * 0.008, X, Y)); q.r(-15, -1.7, 15, -1.2, h_LAT[3]); for (const d of [-1, 1]) { q.e(d * 18.6, -3, 1.9, 1.5, h_TINTA); q.e(d * 18.6, -3, 1.2, 0.9, h_LAT[3]); }
    F.forEach(([u, p, nv], k) => h_frasco(R, x + u * s, y - 2.6 * s, s, p, LQ[k], nv, t, k));
    return { frascos: F.map(([u, p]) => [x + u * s, y + (p[0][0] - 2.6) * s]), asas: [[x - 18.6 * s, y - 3 * s], [x + 18.6 * s, y - 3 * s]] };
  },
  // un vaso de agua normal y corriente: la raya del agua, el culo grueso, la luz que lo atraviesa y un brillo que titila
  vaso(R, x, y, t, s, o) {
    const nv = -9 + 8 * (1 - h_cl(o.lleno ?? 1)), A = h_rp('#3a86b8', '#6ab8dc', '#a4dcf0', '#e4f8ff');
    h_som(R, x + 1 * s, y, 4.6 * s, 1 * s, 0.34); for (let k = 0; k < 6 * s; k++) h_mz(R, x + (2.6 + k * 0.5 / s) * s + k * 0.4, y + 1 + (k % 2), hex('#c8f0ff'), 0.5 * (1 - k / (6 * s)));
    h_torno(R, x, y, s, [[-12, 4.1], [-0.4, 3.1], [0, 2.8]], (X, Y, u, v, n) => { const niv = nv + Math.sin(t * 2 + u * 0.8) * 0.3; if (v < -11.4) return h_VID[3]; if (Math.abs(n + 0.6) < 0.14) return h_VID[3]; if (n > 0.8) return h_VID[1]; if (v > -1.3) return v > -0.7 ? h_VID[1] : h_VID[2]; if (v < niv) return u_mezcla(R.pget(X, Y), h_VID[2], 0.42); if (v < niv + 1) return A[3]; return h_ton(A, 0.55 + 0.16 * Math.sin(u * 1.1 + v * 0.7 + t * 1.8) - n * 0.2, X, Y, 0.6); });
    for (let m = 0; m < 2; m++) { const f = (t * 0.35 + m / 2) % 1; if (nv < -4) R.pset(Math.round(x + (m ? 1.2 : -0.8) * s), Math.round(y + lerp(-1.8, nv + 1, f) * s), A[3]); }
    h_chispa(R, x - 2.4 * s, y - 9.6 * s, 3 * s, Math.max(0, Math.sin(t * 1.9)) ** 3); return { boca: [x, y - 12 * s] };
  },
  // el copo de pintura roja que cae dando vueltas (x, y: su centro): una lámina quebrada que se riza por un lado y enseña la
  // laca clara de debajo; o.pegado [x, y]: pegado ahí, tiembla con la respiración; o.angulo lo fija
  copo(R, x, y, t, s, o) {
    const pg = o.pegado; if (pg) [x, y] = pg; const an = pg ? -0.35 + Math.sin(t * 5) * 0.09 : o.angulo ?? Math.sin(t * 1.9) * 0.8 - 0.2, vu = pg ? 1 : 0.8 + 0.2 * Math.cos(t * 3.1), rz = 1 + 0.16 * Math.sin(t * 2.3), ca = Math.cos(an), sa = Math.sin(an), ro = h_rp('#5a0e12', '#94161a', '#c82a24', '#ee4e3c', '#ff9a7c'), dn = h_rp('#7a5230', '#c09866', '#ecd2a6', '#fff4d8'), D = new Map();
    for (let p = -5.4; p <= 7.5; p += 0.24 / s) {
      // plano en el centro; a la derecha se enrolla hacia nosotros (r 1.35) y a la izquierda se levanta un poco
      let U = p, Z = 0, b = 0; if (p > 2.2) { b = (p - 2.2) / 1.35 * rz; U = 2.2 + 1.35 * Math.sin(b); Z = 1.35 * (1 - Math.cos(b)); } else if (p < -2.6) { b = -(p + 2.6) / 3; U = -2.6 - 3 * Math.sin(b); Z = 3 * (1 - Math.cos(b)); }
      const dentro = p > 0 && b > Math.PI / 2, m = 3.7 + (h(Math.floor(p * 0.9 + 9), 1, 973) - 0.5) * 1.7 - Math.max(0, -p - 3) * 0.7, n = -3.5 + (h(Math.floor(p * 0.8 + 9), 2, 973) - 0.5) * 1.7 + Math.max(0, -p - 3) * 0.9;
      for (let w = n; w <= m; w += 0.24 / s) { const v = (w - Z * 0.35) * vu, X = Math.round(x + (U * ca - v * sa) * s), Y = Math.round(y + (U * sa + v * ca) * s), q = X + ',' + Y, e = D.get(q); if (e && e[2] >= Z) continue;
        const canto = m - w < 0.5 / s || w - n < 0.5 / s, l = dentro ? 0.85 - Math.abs(b - 2.6) * 0.42 : p > 2.2 ? 0.55 - b * 0.4 : p > 0 ? 0.3 : 0.66 + (p < -2.6 ? b * 0.3 : 0) - w * 0.035 + (h_vn(p * 0.9, w * 0.9, 974) - 0.5) * 0.24, gr = !dentro && s > 1.3 && Math.abs(h_vn(p * 0.55 + 4, w * 0.55, 975) - 0.5) < 0.035; D.set(q, [X, Y, Z, gr ? ro[1] : dentro ? h_ton(dn, l, X, Y, 0.5) : canto && w < 0 ? ro[4] : h_ton(ro, l, X, Y, 0.5)]); }
    }
    for (const [X, Y] of [...D.values()]) for (const [p, q] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!D.has((X + p) + ',' + (Y + q))) R.pset(X + p, Y + q, h_TINTA); for (const [X, Y, , c] of D.values()) R.pset(X, Y, c);
    if (!pg) for (let m = 0; m < 5; m++) { const f = (t * 0.8 + m / 5) % 1; h_mz(R, x + Math.sin(m * 2.1 + t) * 5 * s, y - (5 + f * 9) * s, ro[2 + (m & 1)], (1 - f)); }
    return { centro: [x, y] };
  },
  // el tarro de cristal cerrado, con su tapa de cierre metálico, el mercurio que se mece dentro y los guantes gruesos al lado
  tarro(R, x, y, t, s, o) {
    const q = h_pin(R, x, y, s), inc = Math.sin(t * 1.7) * 0.13 * (o.mece ?? 1); h_som(R, x + 1.5 * s, y, 8 * s, 1.3 * s, 0.38);
    h_torno(R, x, y, s, [[-15, 5], [-14, 6.4], [-1, 6.4], [0, 5.4]], (X, Y, u, v, n) => { const niv = -8.4 + u * inc + Math.sin(u * 0.9 + t * 3) * 0.18; if (Math.abs(n + 0.68) < 0.1) return h_VID[3]; if (Math.abs(n) > 0.9 || v > -0.9) return h_VID[1]; if (v < niv) return Math.abs(n - 0.6) < 0.06 ? h_VID[2] : u_mezcla(R.pget(X, Y), h_VID[2], 0.4); if (v < niv + 0.9) return h_HG[6]; const w = (v - niv) / 8; return h_ton(h_HG, 0.92 - Math.abs(Math.sin(w * 3.4 + n * 1.2 + t * 0.6)) * 0.55 + (n < -0.2 ? 0.08 : -0.06), X, Y, 0.5); });
    q.r(-6.2, -18.2, 6.2, -14.6, h_TINTA); q.r(-5.6, -17.6, 5.6, -15, (X, Y, u, v) => h_ton(h_LAT, 0.72 - Math.abs(u + 2.4) * 0.09, X, Y)); q.r(-5.6, -16.1, 5.6, -15.6, h_LAT[1]); q.r(-2.4, -19.6, 2.4, -18, h_TINTA); q.r(-1.8, -19, 1.8, -17.8, h_LAT[4]); q.r(5.2, -16.8, 7.2, -11.6, h_TINTA); q.r(5.6, -16.2, 6.6, -12.2, h_LAT[3]);
    // la etiqueta de cuidado: un triángulo amarillo con una gota
    q.pol([[-1.2, -9], [5.2, -9], [2, -14.2]], h_TINTA); q.pol([[-0.2, -9.6], [4.2, -9.6], [2, -13.2]], hex('#ffd24a')); q.r(1.6, -12, 2.4, -10.8, h_TINTA); q.r(1.6, -10.5, 2.4, -9.9, h_TINTA);
    if (o.guantes !== false) { const U = 15, N = h_rp('#7a3a10', '#c86a1c', '#f09a34', '#ffcc7a'), gu = (du, dv, a) => h_vol(R, x + (U + du) * s, y + dv * s, s, a, [{ k: 'c', u0: -6.4, v0: 0, u1: -2.4, v1: 0, z: 0, r0: 2.5, r1: 2, p: N, m: 'p' }, { k: 'e', u: 0, v: 0, z: 0.4, ru: 3, rv: 2.5, rw: 2.4, p: N }, { k: 'c', u0: 1.6, v0: -1.5, u1: 5.4, v1: -1.3, z: 0.4, r0: 1, r1: 0.95, p: N }, { k: 'c', u0: 1.8, v0: 0, u1: 6, v1: 0.2, z: 0.8, r0: 1, r1: 0.95, p: N }, { k: 'c', u0: 1.6, v0: 1.4, u1: 5.3, v1: 1.6, z: 0.4, r0: 1, r1: 0.95, p: N }, { k: 'c', u0: -0.6, v0: -1.6, u1: 1.6, v1: -3.6, z: 0.8, r0: 1.1, r1: 0.95, p: N }], (p, f, A, B, X, Y) => p.m && A > 0.1 && A < 0.55 ? hex('#f4ecd8') : h_ton(p.p, f, X, Y, 0.6)); h_som(R, x + (U + 1) * s, y, 9 * s, 1.2 * s, 0.34); gu(1.5, -5.6, 0.12); gu(-0.4, -2.4, -0.06); }
    h_chispa(R, x - 4 * s, y - 12 * s, 3.4 * s, Math.max(0, Math.sin(t * 1.6)) ** 3); return { tapa: [x, y - 18 * s], guantes: [x + 15 * s, y - 4 * s] };
  },
  // la ducha: detrás, los azulejos, la alcachofa y las ondas; delante, el agua, el vaho y la cortina a medias
  ducha(R, x, y, t, s, o) {
    const q = h_pin(R, x, y, s), ps = o.parte ?? 'todo', on = h_cl(o.ondas ?? 0), Zu = h_rp('#2a6a78', '#3e8e98', '#62b4b8', '#92d4d0', '#ccf0e8'), Cr = h_rp('#4a5468', '#8a98ac', '#c0ccd8', '#f4fafc'), [bu, bv] = o.boca ? [(o.boca[0] - x) / s, (o.boca[1] - y) / s] : [2, -16];
    if (ps !== 'delante') {
      h_som(R, x + 2 * s, y, 26 * s, 1.8 * s, 0.4); q.r(-23, -65, 23, 0, h_TINTA);
      const oro = hex('#ffe27a');
      q.r(-21.6, -63.6, 21.6, -3.6, (X, Y, u, v) => {
        const fu = ((u + 60) / 5.4) % 1, fv = ((v + 81) / 5.4) % 1, iu = Math.floor((u + 60) / 5.4), iv = Math.floor((v + 81) / 5.4); let c = fu < 0.62 / 5.4 / Math.min(1, s) || fv < 0.62 / 5.4 / Math.min(1, s) ? Zu[0] : h_ton(Zu, 0.5 + (h(iu, iv, 971) - 0.5) * 0.2 - u * 0.006 + (fu < 0.34 && fv < 0.34 ? 0.3 : 0) - (fv > 0.86 ? 0.14 : 0), X, Y, 0.5); if (iv % 5 === 2 && c !== Zu[0]) c = (iu & 1) ? hex('#f4ecd0') : hex('#e88a5a');
        // las ondas de la voz: la que sale de la boca y las que devuelven las dos paredes; donde coinciden, se suman
        if (on > 0) { const k = Math.PI * 2 / 10.8, w = t * 5, d0 = Math.hypot(u - bu, v - bv), d1 = Math.hypot(u - (-43.2 - bu), v - bv), d2 = Math.hypot(u - (43.2 - bu), v - bv), r0 = h_cl(on / 0.35) * 48, r1 = h_tr(on, 0.3, 0.7), a0 = d0 < r0 ? 1 : 0; const f = a0 * Math.cos(k * d0 - w) + r1 * (Math.cos(k * d1 - w) + Math.cos(k * d2 - w)) * 0.75, solo = a0 * Math.cos(k * d0 - w); if (d0 > 7 && solo > 0.72 && d0 < r0) c = u_mezcla(c, oro, 0.75 * (1 - 0.45 * d0 / 50)); if (r1 > 0 && f > 1.5) c = u_mezcla(c, 0xffffffff, Math.min(0.95, r1 * (0.3 + (f - 1.5) * 0.9))); else if (r1 > 0 && d0 > 7 && Math.max(Math.cos(k * d1 - w), Math.cos(k * d2 - w)) > 0.86) c = u_mezcla(c, hex('#ffb45a'), 0.5 * r1); }
        return c;
      });
      // la tubería, los grifos, la repisa con el jabón y la esponja, y la alcachofa
      q.l(14, -30, 14, -56, h_TINTA, 2.6); q.l(14, -30, 14, -56, Cr[2], 1.2); q.l(14, -56, 8, -56, h_TINTA, 2.6); q.l(14, -56, 8, -56, Cr[3], 1.2); q.pol([[3.4, -52], [12.6, -52], [9.6, -56.6], [6.4, -56.6]], h_TINTA); q.pol([[4.6, -52.8], [11.4, -52.8], [9.2, -55.8], [6.8, -55.8]], (X, Y, u) => u < 7.4 ? Cr[3] : u < 9.6 ? Cr[2] : Cr[1]); q.r(3.6, -52.8, 12.4, -51.8, Cr[1]);
      for (const [u, c] of [[11.4, '#e04848'], [16.6, '#4888e0']]) { q.e(u, -30, 1.9, 1.9, h_TINTA); q.e(u, -30, 1.3, 1.3, Cr[2]); q.e(u, -30, 0.6, 0.6, hex(c)); }
      q.r(12, -40, 21.4, -38.8, Cr[2]); q.r(12, -38.8, 21.4, -38.2, Zu[0]); q.r(17.6, -42.2, 20.6, -40, hex('#f8a8c0')); q.r(17.6, -42.2, 20.6, -41.6, hex('#ffd8e4'));
      q.r(-21.6, -4.2, 21.6, 0, (X, Y, u, v) => v < -3.4 ? hex('#ffffff') : v < -1 ? hex('#dce8ec') : hex('#a0b4c0'));
    }
    if (ps !== 'detras') {
      // el agua en hilos, las salpicaduras y el vaho
      for (let m = 0; m < 13; m++) { const u0 = 4.4 + m * 0.6, u1 = 8 + (m - 6) * 1.25, f0 = (t * 2.3 + h(m, 1, 972)) % 1; for (let k = 0; k < 40 * s; k++) { const f = k / (40 * s), z = ((f - f0 + h(m, 2, 972)) * 3 % 1 + 1) % 1; if (z < 0.55) h_mz(R, x + lerp(u0, u1, f) * s, y + lerp(-51.6, -4, f) * s, z < 0.14 ? 0xffffffff : hex('#c8f0ff'), 0.5); } }
      for (let m = 0; m < 12; m++) { const f = (t * 2.6 + h(m, 3, 972)) % 1, d = h(m, 4, 972) * 2 - 1; h_mz(R, x + (8 + d * (6 + f * 5)) * s, y + (-4 - Math.sin(Math.PI * f) * 4) * s, 0xffffffff, 0.85); }
      for (let m = 0; m < 4; m++) h_humo(R, x + (-3 + m * 6.4) * s, y - (3 + (m % 2) * 12) * s, s * 1.5, hex('#eefafa'), t * 0.8, m * 1.7, 0.3, 30);
      // el marco cromado, la barra con sus anillas y la cortina de rayas, recogida a la izquierda, que se mece
      for (const u of [-23, 21.2]) { q.r(u, -65, u + 1.8, 0, Cr[1]); q.r(u, -65, u + 0.7, 0, Cr[3]); } q.r(-23, -63.2, 23, -61.4, Cr[2]); q.r(-23, -63.2, 23, -62.7, Cr[3]); q.r(-23, -61.7, 23, -61.4, Cr[0]);
      const anc = o.cortina ?? 15; q.r(-22, -61, -20 + anc + 3, -2, (X, Y, u, v) => { const bo = -22 + anc + Math.sin(t * 1.3 + v * 0.11) * 1.4 * (v + 61) / 59; if (u > bo + 0.9) return 0; if (u > bo || v > -2.6) return h_TINTA; const pl = Math.sin((u + 22) * 1.35 + Math.sin(t * 1.3 + v * 0.08) * 0.5), ra = Math.floor((u + 40) / 3.7) & 1; return h_ton(ra ? h_rp('#a83a48', '#e0606a', '#f4949a', '#ffd0d0') : h_rp('#a8a0b0', '#dcd8e0', '#f8f4f4', '#ffffff'), 0.52 + pl * 0.36 - (v > -8 ? 0.1 : 0), X, Y, 0.5); });
      for (let u = -21; u < -21 + anc; u += 3) q.r(u, -62.6, u + 1.2, -60.4, h_LAT[3]);
      // las notas de la canción
      if (on > 0) for (let m = 0; m < 3; m++) { const f = (t * 0.4 + m / 3) % 1, X = x + (bu + 5 + m * 3 + Math.sin(f * 7 + m) * 2) * s, Y = y + (bv - 6 - f * 26) * s; if (f < 0.9) { const p = h_pin(R, X, Y, s); p.e(0, 0, 1.9, 1.6, h_TINTA); p.r(0.7, -6.2, 2.1, 0, h_TINTA); p.e(0, 0, 1.2, 1, hex('#ffe27a')); p.r(1, -5.4, 1.7, 0, hex('#ffe27a')); p.l(1.6, -5.4, 3.4, -3.8, hex('#ffe27a'), 1); } }
    }
    return { suelo: y - 3.4 * s, atom: [x + 3 * s, y - 3.4 * s], alcachofa: [x + 8 * s, y - 52 * s], dentro: [x - 21 * s, y - 63 * s, x + 21 * s, y - 4 * s] };
  },
  // el farol de Atom: latón y cristal, la llama que tiembla y su luz; x, y: la base (con o.cuelga, el asa, y se balancea)
  farol(R, x, y, t, s, o) {
    const en = h_cl(o.encendido ?? 1), te = 0.88 + 0.12 * Math.sin(t * 11) * Math.sin(t * 4.7), a = o.cuelga ? Math.sin(t * 2.1) * 0.1 : 0; if (o.cuelga) { x += Math.sin(a) * 17 * s; y += 17 * s; } const q = h_pin(R, x, y, s);
    if (en > 0 && o.halo !== false) h_halo(R, x, y - 6.5 * s, (o.radio ?? 24) * s, hex('#ffb850'), 0.5 * en * te); if (!o.cuelga) h_som(R, x + 0.8 * s, y, 5.6 * s, 1 * s, 0.34);
    // el asa, la chimenea, el cristal con su jaula y la base
    for (let k = 0; k <= 26; k++) { const b = k / 26 * Math.PI, X = x - Math.cos(b) * 4 * s, Y = y - (12 + Math.sin(b) * 5) * s; R.pset(Math.round(X), Math.round(Y) - 1, h_TINTA); R.pset(Math.round(X), Math.round(Y), h_LAT[3]); }
    h_torno(R, x, y, s, [[-15, 1.2], [-13.8, 1.6], [-13.4, 3], [-11.4, 4.2], [-10.6, 4.2]], (X, Y, u, v, n) => h_ton(h_LAT, 0.68 - n * 0.42 - (v > -11.2 ? 0.25 : 0), X, Y));
    h_torno(R, x, y, s, [[-10.6, 3.2], [-7, 3.9], [-3, 3.4]], (X, Y, u, v, n) => { if (Math.abs(n + 0.6) < 0.13) return h_VID[3]; const d = 1 - Math.hypot(u / 3.6, (v + 6.4) / 4.6); return en > 0.05 ? u_mezcla(hex('#5a4a40'), h_ton(h_rp('#c86a1c', '#f49a30', '#ffcc60', '#fff0b0'), d * 1.1, X, Y), 0.25 + 0.75 * en * te) : n > 0.7 ? h_rp('#3a4450')[0] : hex('#5c6a74'); });
    if (en > 0.05) { const hh = 4.2 * en * te, m = Math.sin(t * 8) * 0.4; q.e(m * 0.4, -5 - hh * 0.1, 1.3, hh * 0.5, hex('#ffb030')); q.e(m * 0.6, -4.7, 0.85, hh * 0.38, hex('#fff6c8')); q.r(m - 0.35, -5 - hh * 0.78, m + 0.35, -5, hex('#ffe080')); } else q.r(-0.3, -5, 0.3, -3.4, h_TINTA);
    for (const u of [-3.9, 3.3]) q.r(u, -10.6, u + 0.7, -3, h_LAT[2]);
    h_torno(R, x, y, s, [[-3.2, 4.4], [-2.4, 4.6], [-1.8, 3.6], [-0.6, 4.6], [0, 4.6]], (X, Y, u, v, n) => h_ton(h_LAT, 0.7 - n * 0.42 - (v > -2 && v < -1.2 ? 0.2 : 0), X, Y)); q.r(4.2, -2.9, 6, -2.1, h_LAT[3]);
    return { luz: [x, y - 6 * s], asa: [x, y - 17 * s] };
  },
  // la pluma blanca que flota y se mece
  pluma(R, x, y, t, s, o) { const an = o.angulo ?? Math.sin(t * 1.8) * 0.55 + 0.3, f = o.quieta ? 0 : 1, X = x + Math.sin(t * 1.8) * 2.4 * s * f, Y = y + Math.cos(t * 3.6) * 0.9 * s * f; for (let m = 0; m < 3 && f; m++) for (let k = 0; k < 4 * s; k++) h_mz(R, X + (m * 4 - 4) * s + Math.sin(k * 0.6 + t * 3) * 1, Y - (5 + m % 2 * 2) * s - k, 0xffffffff, 0.3 * (1 - k / (4 * s))); h_pluma(R, X, Y, s, an); return { centro: [X, Y] }; },
  // la libreta del estudioso, abierta: tapas de cuero, un arco dibujado, renglones de trazos que el lápiz va escribiendo
  cuaderno(R, x, y, t, s, o) {
    const q = h_pin(R, x, y, s), P = h_rp('#b8a078', '#dcc8a0', '#f4e8cc', '#fffaf0'), T1 = hex('#4a3a4a'), es = o.escribe ?? (t * 0.16) % 1; h_som(R, x + 1 * s, y + 0.4 * s, 12 * s, 1.2 * s, 0.34);
    q.pol([[-11.4, -10.6], [11.4, -10.6], [12.4, 0.4], [-12.4, 0.4]], h_TINTA); q.pol([[-10.7, -10], [10.7, -10], [11.6, -0.2], [-11.6, -0.2]], hex('#8a4a28')); q.pol([[-9.8, -10.4], [0, -9.4], [0, -1.2], [-10.6, -1.8]], (X, Y, u) => h_ton(P, 0.78 + u * 0.03 + (u > -1.4 ? -0.3 : 0), X, Y, 0.6)); q.pol([[0, -9.4], [9.8, -10.4], [10.6, -1.8], [0, -1.2]], (X, Y, u) => h_ton(P, 0.86 - (u < 1.2 ? 0.34 : 0), X, Y, 0.6)); q.l(0, -9.4, 0, -1.2, hex('#8a7050'));
    // el dibujo: una puerta tallada en la roca, a plumilla
    for (let k = 0; k <= 12; k++) { const a = Math.PI + k / 12 * Math.PI; q.pon(q.X(-5 + Math.cos(a) * 2.2), q.Y(-5.4 + Math.sin(a) * 2.4), T1); } q.l(-7.2, -5.4, -7.2, -2.8, T1); q.l(-2.8, -5.4, -2.8, -2.8, T1); q.e(-5, -4.2, 1.2, 1.5, T1); q.l(-8.8, -2.8, -1.4, -2.6, T1);
    const R4 = [-8.4, -6.8, -5.2, -3.6]; R4.forEach((v, i) => { const f = h_cl(es * 4 - i); for (let u = 1.8; u < 1.8 + 7 * f; u += 0.5 / s) if (((u * 1.7 + i) % 2.2) > 0.35) q.pon(q.X(u), q.Y(v + Math.sin(u * 5 + i) * 0.28), T1); });
    const i = Math.min(3, Math.floor(es * 4)), px = 1.8 + 7 * h_cl(es * 4 - i), py = R4[i]; if (o.lapiz !== false) { q.l(px, py, px + 5, py - 6, h_TINTA, 2.2); q.l(px + 0.8, py - 1, px + 4.6, py - 5.5, hex('#f0b030'), 1); q.pon(q.X(px), q.Y(py), T1); }
    q.r(-0.6, -1, 0.5, 2.6 + Math.sin(t * 2) * 0.3, hex('#c83a3a')); return { punta: [q.X(px), q.Y(py)] };
  },
};
