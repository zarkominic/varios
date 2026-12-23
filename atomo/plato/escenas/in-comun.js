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
// qin(R, t, o): pinta los 320 × 180 y devuelve { encuadre, camara, suelo, libre, …geometría }. Las x de esta cabecera son el
// CENTRO de los pies (R.actor recibe la x menos 7). o.encuadre:
//   'palacio' (por omisión): EL PALACIO DE QIN, hacia el 210 a. C., al anochecer: vigas, columnas de laca roja con anillos de
//     bronce, pared de laca negra con rombos, zócalo de ladrillo hueco, tarima pulida que refleja y la estera de los médicos.
//     Cámara 'general' (suelo 160): a la izquierda, el ESTRADO con dosel de seda, discos de jade, biombo de dragones en
//     espejo, asiento bajo, dos aves de bronce con llama y un pebetero (el emperador, en estrado [70, 146]); en el centro, el
//     juego de campanas; a la derecha, el VENTANAL SIN MARCO (x 196–264, y 40–112) con la colina en obras y cientos de luces que
//     suben, los tejados y la baranda; al fondo a la derecha, una mampara encendida por la que pasan sombras con bandejas.
//     Cámara 'cerca' (suelo 172 a los lados de la mesa, x 30 y 286): EL ESTRADO DE FRENTE y, delante, la MESA BAJA con la
//     bandeja de seis frascos que humean de colores, polvos y rollos de seda; o.bandeja false: la mesa sin la bandeja.
//   'obras': LA COLINA EN OBRAS; o.hora 'noche' (por omisión) o 'dia'; o.crece 0–1 (por omisión 0,85): la colina sube capa a
//     capa sin mover lo ya hecho (se puede animar). Cámara 'general' (suelo 166): la pirámide de tierra apisonada con sus rampas en zigzag llenas de
//     luces (de noche) o de gente (de día), los que apisonan la cima, el andamio con su garrucha, chozas, porteadores con
//     cestas, la cuadrilla del pisón, el carro de bueyes, estandartes y hogueras. Cámara 'cerca' (suelo 170; aquí, por omisión,
//     de día): EL TALLER DE LOS GUERREROS DE BARRO: cobertizo, estante de moldes, figuras a medio hacer en dos filas, dos que
//     se están pintando (o.pinta 0–1: hasta dónde le ha subido el color a la primera; por omisión sube sola), los artesanos, la
//     mesa de los colores, los hornos encendidos con su humo y, al fondo, la colina.
//   'escritorio': EL ESTUDIO DE SIMA QIAN, un siglo después, de noche. o.escribe 0–1 (por omisión 0,5): los trazos (puntos y
//     rayitas sueltas, nunca caracteres) avanzan por las tiras. Cámara 'general' (suelo 158): estantería con rollos de TIRAS DE
//     BAMBÚ, mapa de seda, cítara, celosía con el jardín de bambú, la luna y luciérnagas, tinajas y la mesa baja (él, detrás, en
//     autor [72, 149]). o.sueno 0–1: de las tiras sube la NUBE DE LUZ con la sala de la tumba dentro (techo de estrellas, rueda,
//     río de plata, palacios y barquito), centrada en [184, 66]; o.escalaVision (por omisión 1: x 94–274, y 17–115). Cámara
//     'cerca' (suelo 170, sobre la tabla: Atom cabe de pie): LAS TIRAS, el pincel, los rollos, el cuchillo de bronce, la lámpara,
//     el tintero y el agua; o.pincel false: sin pincel; o.sueno 0–1: las tiras se encienden y suben motas de luz.
//   'sala': LA SALA DE LA TUMBA COMO LA CUENTA LA CRÓNICA, siempre con borde de sueño (o.sueno, por omisión 1): ARRIBA, la
//     bóveda de bronce con LAS ESTRELLAS de perla unidas en constelaciones, que giran despacio, el sol de oro y la luna de
//     perla; ABAJO, EL MAPA DE CHINA EN PEQUEÑO: montañas, palacetes, lámparas que no se apagan y LOS RÍOS DE MERCURIO que
//     corren hasta un mar de plata, movidos por ruedas de bronce, con barquitos; en el centro, una terraza VACÍA con un biombo
//     (sin ataúd). o.oscuro 0–1: a oscuras, solo un filo de plata. Cámara 'general' (suelo 150, en la pasarela de laca, x 14–90).
//     Cámara 'cerca' (suelo 164, en la orilla de losas, x 20–280): la rueda grande que carga plata, el canalón y su caída, dos
//     barquitos, un palacio en maqueta y el río como un espejo que devuelve las estrellas.
export function qin(R, t, o = {}) {
  const enc = V_QIN[o.encuadre] ? o.encuadre : 'palacio', cam = V_QIN[enc][o.camara] ? o.camara : 'general', extra = c_qPINTA[enc][cam](R, t, o) ?? {};
  return { encuadre: enc, camara: cam, libre: [40, 260], ...V_QIN[enc][cam], ...extra };
}
const V_QIN = {
  palacio: { general: { suelo: 160, estrado: [70, 146], fila: [[262, 164], [242, 164], [222, 164], [202, 164], [182, 164], [162, 164]], fondo: 142, ventana: [196, 40, 264, 112], libre: [120, 280] }, cerca: { suelo: 172, lados: [[30, 172], [286, 172]], trono: [160, 113], detras: 149, bandeja: [162, 152], frascos: [118, 134, 152, 171, 189, 205], mesa: { x0: 58, x1: 262, y: 144 }, libre: [16, 304] } },
  obras: { general: { suelo: 166, libre: [44, 288] }, cerca: { suelo: 170, libre: [46, 280] } },
  escritorio: { general: { suelo: 158 }, cerca: { suelo: 170 } },
  sala: { general: { suelo: 150 }, cerca: { suelo: 164 } },
};
// qinDelante(R, t, o): lo que va DELANTE de los personajes; se llama después de los actores, con las mismas opciones que qin.
export function qinDelante(R, t, o = {}) {
  const enc = V_QIN[o.encuadre] ? o.encuadre : 'palacio', cerca = o.camara === 'cerca';
  if (enc === 'palacio') cerca ? c_qMesaRemedios(R, t, o) : c_qPalacioDelante(R, t);
  else if (enc === 'obras') cerca ? c_qTallerDelante(R, t) : c_qObrasDelante(R, t, o);
  else if (enc === 'escritorio') { if (!cerca) c_qMesaCronista(R, t, o); }
  else c_qSalaDelante(R, t, o, cerca);
}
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
// derinkuyu(R, t, o): pinta los 320 × 180 y devuelve { encuadre, camara, suelo, libre, …geometría } (F_GEO). o.encuadre:
//   'casa' (por omisión): UNA CASA DE DERINKUYU, 1963, de día. Cámara 'general' (suelo 160): habitación encalada con zócalo
//     turquesa, alacena con colchas (x 8–48), ventana (x 62–111, y 47–99) con el pueblo, el minarete, nubes y pájaros,
//     diván con cojines y un gato dormido (x 56–124), reloj de péndulo, cobres, tetera que humea, radio, escalera de mano,
//     sacos y pico a la derecha. LA PARED DEL FONDO (x 170–240, y 60–152) es de sillares desnudos: o.rotura 0–1 la abre
//     piedra a piedra (grietas, sillares que caen, escombros hasta y 162) y detrás aparece la habitación tallada, con un
//     arco y escalones; o.golpe 1→0: un mazazo en (200, 116), con esquirlas y polvo; o.polvo (false o 0–1; por omisión hay
//     polvo mientras 0 < rotura < 1). Cámara 'cerca' (suelo 168): DESDE DENTRO: la habitación escondida en penumbra, con
//     bóveda de nervios, tinajas, hornacinas, banco, la rueda de piedra y, a la izquierda, el pasillo que baja (x 52–88);
//     por el hueco (x 126–196, y 84–152) entra el sol y se ve la casa; el vecino se asoma con los pies en y 155
//     (sueloHueco: derinkuyuDelante le pone los cascotes delante). o.farol [x, y]: un farol que ilumina a su alrededor;
//     o.polvo 0–1.
//   'escalera': LA ESCALERA QUE SIGUE BAJANDO. Cámara 'general': EN CORTE DIAGONAL, de (30, 60) a (290, 170), con el hueco
//     de la casa arriba a la izquierda, hornacinas, tres pasillos (x 95, 173, 251) y salas en la roca (tinajas, pesebres,
//     arcos). Devuelve rampa, paso [13, 5,5] y piso(x): la y del suelo en x (pásale el centro del personaje). o.farol [x, y]
//     alumbra a su alrededor (o.alcance: su radio, 84) y apaga los candiles; o.lamparas 0–1 (por omisión 1 sin farol, 0 con
//     él). Cámara 'cerca' (suelo 174): HACIA ABAJO POR EL HUECO, en fuga al punto (160, 88), con una cuerda de pasamanos:
//     o.alcance (en escalones, 5): hasta dónde llega la luz: súbelo de 1 a 10 y se ilumina escalón tras escalón; o.farol
//     [x, y] (por omisión [160, 156]; null: a oscuras, en penumbra); o.lamparas 0–1: los candiles se encienden de cerca a
//     lejos.
//   'ciudad': LA CIUDAD EN CORTE, EL PLANO GRANDE DEL ACTO: arriba la llanura (y 0–30) y debajo SEIS PISOS (suelos 54, 78,
//     102, 126, 150 y 174) unidos por escaleras y por el pozo del aire (x 185–195, con su cubo): 1 establo, entrada, pajar,
//     telar; 2 bodega, lagar, dormitorio; 3 sacos, cocina con su tiro, comedor; 4 pasillo de la piedra redonda, escuela,
//     dormitorio; 5 granero y taller; 6 quesería, cisterna y LA IGLESIA de dos pisos de alto (x 202–304). Gente y animales
//     diminutos que trabajan, y familias que bajan de la llanura a la iglesia. o.pisos 0–1: se encienden de arriba abajo y
//     de izquierda a derecha; o.vida 0–1: cuánta gente; o.bajan (14): cuántos bajan. Cámara 'cerca': DOS PISOS con chibis a
//     escala (suelo 84 y sueloB 168): arriba establo y bodega, abajo cocina e iglesia, y el pozo a la derecha; o.vida 0 u
//     o.animales false: sin animales.
//   'llanura': LA LLANURA DE CAPADOCIA, hacia el año 900. Cámara 'general' (suelo 160): el pueblo de toba (x 31–121),
//     chimeneas de hadas habitadas, el volcán nevado, campos, rebaño, gente en el camino, amapolas y hierba al viento;
//     o.ejercito 0–1: a lo lejos, una polvareda con jinetes, lanzas y estandartes cruza el horizonte de derecha a izquierda
//     (de x 330 a x 146, y 104; sin batalla). Cámara 'cerca' (suelo 166): LA ENTRADA: el patio de una casa de piedra con parra
//     y ropa tendida, el portón a la llanura (o.ejercito pasa a lo lejos, tras la tapia) y la TRAMPILLA de piedra (x 136–204, y
//     150–167): baja(x) da la y de los pies del centro x mientras se entra; derinkuyuDelante tapa lo que ya ha bajado.
// derinkuyuDelante(R, t, o): con las mismas opciones, DESPUÉS de los actores: el banco de trabajo (casa), los cascotes del
// hueco (casa, cerca), el marco de roca (escalera, cerca), una cabra y el cesto de uvas (ciudad, cerca), la hierba (llanura)
// y el brocal de la trampilla (llanura, cerca). En 'escalera' y 'ciudad' generales no pinta nada.
export function derinkuyu(R, t, o = {}) {
  const enc = ['casa', 'escalera', 'ciudad', 'llanura'].includes(o.encuadre) ? o.encuadre : 'casa', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  F_VISTAS[enc + '-' + cam](R, t, o);
  return { encuadre: enc, camara: cam, ...F_GEO[enc + '-' + cam] };
}
const V_DERINKUYU = { casa: { general: { col: ['#d8c0a0', '#a08468'], geo: { suelo: 160 } }, cerca: { col: ['#a08468', '#5a4638'], geo: { suelo: 168 } } },
  escalera: { general: { col: ['#5a4638', '#a08468'], geo: { suelo: 170 } }, cerca: { col: ['#3a2c24', '#d8c0a0'], geo: { suelo: 174 } } },
  ciudad: { general: { col: ['#8ac0e8', '#d8c0a0'], geo: { suelo: 30 } }, cerca: { col: ['#a08468', '#d8c0a0'], geo: { suelo: 84 } } },
  llanura: { general: { col: ['#f0c890', '#c8a868'], geo: { suelo: 160 } }, cerca: { col: ['#c8a868', '#8a6a48'], geo: { suelo: 166 } } } };
// lo que va delante de los personajes (la escena lo llama DESPUÉS de los actores, con las mismas opciones)
export function derinkuyuDelante(R, t, o = {}) {
  const enc = ['casa', 'escalera', 'ciudad', 'llanura'].includes(o.encuadre) ? o.encuadre : 'casa', cerca = o.camara === 'cerca';
  if (enc === 'casa' && cerca) { // el labio roto del hueco: tapa los pies de quien está en él; y los cascotes de este lado
    const b = f_fijo(R, 'casa-labio', () => { for (let k = 0; k < 24; k++) { const x = 122 + Math.round(h(k, 1, 310) * 72), w = 5 + Math.floor(h(k, 2, 310) * 8), a = 3 + Math.floor(h(k, 3, 310) * 4), y = 153 + Math.round(h(k, 4, 310) * 5); for (let j = 0; j < a; j++) for (let i = 0; i < w; i++) if (!((i === 0 || i === w - 1) && (j === 0 || j === a - 1))) R.pset(x + i, y - a + 1 + j, i === w - 1 || j === a - 1 ? F_TOBA[1] : j === 0 ? F_TOBA[8] : f_t(F_TOBA, 5 + (h(x + i, y + j, 311) - 0.5) * 2, x + i, y + j)); } }); f_capa(R, b, 140, 170);
  } else if (enc === 'casa') { // en la esquina de la derecha, el banco de trabajo del vecino con sus herramientas; bajo, no tapa a nadie
    const b = f_fijo(R, 'casa-banco', () => { f_madera(R, 262, 167, 319, 171, 4.2); f_madera(R, 267, 171, 272, 179, 2.6, { vert: true }); f_madera(R, 310, 171, 315, 179, 2.6, { vert: true }); R.rect(272, 160, 287, 166, F_K); R.rect(273, 161, 286, 165, hex('#b8483a')); R.rect(273, 161, 286, 161, hex('#e08070')); R.rect(277, 158, 282, 159, F_K); R.linea(292, 166, 303, 166, F_MAD[5]); R.rect(301, 162, 306, 166, hex('#6a7480')); R.rect(301, 162, 306, 162, hex('#b8c4d0')); }); f_capa(R, b, 150);
  } else if (enc === 'escalera' && cerca) { const b = f_fijo(R, 'escalera-marco', () => { for (let y = 0; y < 180; y++) for (const s of [0, 1]) { const w = 9 + f_vn(y / 11, s, 312) * 9 + Math.pow(Math.abs(y - 90) / 90, 3) * 14; for (let i = 0; i < w; i++) { const x = s ? 319 - i : i; R.pset(x, y, i > w - 2 ? F_TOBA[2] : f_t(F_TOBA, 0.7 + i / w * 0.8 + f_toba(x, y, 313) * 0.35, x, y)); } } }); f_capa(R, b);
  } else if (enc === 'ciudad' && cerca) { // una cabra que asoma en primer término y el cesto de uvas de la bodega
    if (o.animales !== false && (o.vida ?? 1) > 0) f_cabra(R, 12, 87, t, { k: 3, dir: 1, sombra: F_TOBA[3] }); for (const [x, y] of [[268, 86]]) { R.rect(x - 7, y - 6, x + 7, y, F_K); for (let j = 0; j < 5; j++) for (let i = -6; i <= 6; i++) R.pset(x + i, y - 5 + j, (i + j) & 1 ? F_PAJA[1] : F_PAJA[3]); for (let i = -6; i <= 6; i++) { R.pset(x + i, y - 7, i & 1 ? hex('#7a3a86') : hex('#a868b0')); if (Math.abs(i) < 5) R.pset(x + i, y - 8, i & 1 ? hex('#a868b0') : hex('#5a2a66')); } }
  } else if (enc === 'llanura' && cerca) { // el brocal delantero y las losas de delante: tapan a quien baja por la trampilla
    const S = f_fijo(R, 'patio', () => f_patioFijo(R)).buf, B = R.buf, T0 = F_TRAMPA; for (let y = T0.y1; y < 180; y++) for (let x = T0.x0 - 5; x <= T0.x1 + 5; x++) B[y * 320 + x] = S[y * 320 + x]; for (let y = 156; y < T0.y1; y++) for (let x = T0.x1; x <= T0.x1 + 5; x++) B[y * 320 + x] = S[y * 320 + x];
  } else if (enc === 'llanura') { for (let k = 0; k < 24; k++) { const x = (k * 29 + 5) % 320, y = 181 + (k * 7) % 4; f_mata(R, x, y, 10 + (k % 4) * 2, t, k + 60, k % 3 ? F_PAJA : F_VERDE); } }
}
// ── G · Derinkuyu por dentro y el pueblo de 1909 ────────────────────────────────────────────────────────────
// refugio(R, t, o): pinta los 320 × 180 y devuelve { encuadre, camara, suelo, libre, …geometría }. Es el acto de la
// ternura: luz cálida de lámparas que tiembla y no atraviesa la roca. o.encuadre (y o.camara 'general' o 'cerca'):
//   'pasillo' (por omisión): EL PASILLO DE LA PIEDRA REDONDA. Cámara 'general': EN CORTE LATERAL: a la izquierda, la
//     escalera y el pasillo de los de fuera con sus antorchas; a la derecha, la sala abovedada de los de dentro (lámpara,
//     hornacinas, kilim, estante, tinajas, dos que hablan en el arco del fondo); arriba, la despensa con un gato dormido, el
//     respiradero y una galería por la que cruza un ratón. LA PIEDRA (44 px, con su agujero) sale de su hueco de la pared
//     (x 224): o.cierre 0–1: RUEDA de verdad por la ranura (gira lo que avanza, tiembla y suelta polvo) y encaja en la
//     garganta (x 160); al encajar, el pasillo de fuera se queda sin la luz de dentro. o.tope: segundos desde que encajó
//     (la nube de polvo del golpe; null, sin ella). o.dentro y o.fuera 0–1: las luces de cada lado. Suelo 160.
//     Cámara 'cerca': DESDE FUERA, DE FRENTE: la puerta labrada (arco de tres molduras y roseta) tapada por la piedra, con
//     la luz de dentro que se escapa por el agujero y las rendijas; antorchas, hornacinas, escalera, tinajas. o.golpe 0–1
//     (un toque de nudillos: rayitas en o.toque, [131, 152] por omisión, y polvillo que cae del arco); o.cierre (1 por
//     omisión; con menos, la piedra asoma por la derecha y se ve el pasillo encendido); o.dentro 0–1. Suelo 168.
//   'pozo': EL POZO DEL AIRE. Cámara 'general': LA CIUDAD EN CORTE ALREDEDOR DEL POZO (x 150–170, de y 26 a 160), con el
//     torno en la calle, la llanura de día y CUATRO SALAS GRANDES: cocina, telar, establo (burro y cabras) y dormitorio con
//     cuna; o.aire 0–1 (0,7): hilos de motas y rizos claros que bajan y entran en cada sala, donde se inclinan las llamas y
//     vuela la tela; o.cubo 0–1: el cubo sube del agua (0) al brocal (1) y gira el torno. Suelo 26 (la calle) y salas[k].
//     Cámara 'cerca': mirando HACIA ARRIBA desde una sala: la boca del pozo en la pared, el tubo de hiladas que se junta en
//     un redondel de cielo con nubes, el haz azul, el cubo que se aleja (o.cubo 0 cerca, 1 arriba), las telas y las llamas
//     que mueve el aire (o.aire), jarras, charco que gotea. Suelo 170.
//   'puerta': UN PUEBLO DE CAPADOCIA EN 1909, al anochecer: cielo con tres capas de nubes, la primera estrella, vencejos,
//     chimeneas de hadas, casas de sillares con luz y humo, una cigüeña en su nido, la fuente, gatos, vecinos lejanos con
//     faroles; LA PUERTA TALLADA en la peña (vano x 190–210, y 119–158) con la escalera encendida que baja. o.luz 0–1: la de
//     la puerta. Cámara 'general': suelo 162. Quien entra se pinta con R.recorte([190, 119, 210, 157]) y el suelo que baja.
//     Cámara 'cerca': EL BANCO DE PIEDRA (asiento y 155) bajo la parra con racimos y un farol (o.farol 0–1), la puerta
//     encendida a la izquierda y el valle a la derecha, tras el murete. Suelo 168; sentados en el banco, suelo 160.
//   'sala': LA SALA BAJO TIERRA, DE NOCHE: bóveda, dos pilares, un arco por el que se ve otra sala con cinco vecinos que
//     hablan bajito alrededor de un candil (sus sombras se mecen en la pared), una litera con dos que duermen, la piedra
//     redonda encajada, kilims, cojines, tetera con vapor, un gato dormido. o.lampara 0–1. Cámara 'general': suelo 162.
//     Cámara 'cerca': LA ALCOBA DE LOS NIÑOS: la cama tallada con dos almohadones, el friso pintado en almagre, un pajarito
//     de madera que gira y da su sombra, un caballito, el gato a los pies, el arcón; la lámpara de aceite sobre la peana
//     (o.lampara 0–1: la llama baja y entra el azul del respiradero). Los niños van en ninos (suelo 158) y LA MANTA la
//     pinta refugioDelante por delante de ellos. La madre, suelo 172, después de refugioDelante.
export function refugio(R, t, o = {}) {
  const V = G_REFUGIO[o.encuadre] ? o.encuadre : 'pasillo', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  return { encuadre: V, camara: cam, ...G_REFUGIO[V][cam](R, t, o) };
}
const V_REFUGIO = { pasillo: { general: { col: ['#5a4638', '#d8c0a0'], geo: { suelo: 160 } }, cerca: { col: ['#a08468', '#d8c0a0'], geo: { suelo: 168 } } },
  pozo: { general: { col: ['#8ac0e8', '#a08468'], geo: { suelo: 26 } }, cerca: { col: ['#5a4638', '#8ac0e8'], geo: { suelo: 170 } } },
  puerta: { general: { col: ['#3a2a4a', '#d8c0a0'], geo: { suelo: 162 } }, cerca: { col: ['#4a3a4a', '#ffd070'], geo: { suelo: 168 } } },
  sala: { general: { col: ['#4a3a30', '#ffd070'], geo: { suelo: 162 } }, cerca: { col: ['#5a4638', '#ffd070'], geo: { suelo: 172 } } } };
// refugioDelante(R, t, o): lo que va POR DELANTE de los personajes, con las mismas opciones. Solo pinta en 'sala' / 'cerca': la
// manta de retales que tapa a los niños hasta el pecho y respira con ellos (o.manta 0–1, 1 por omisión: la madre la sube)
// y el gato a los pies. En los demás encuadres nada tapa a los personajes.
export function refugioDelante(R, t, o = {}) {
  if (o.encuadre === 'sala' && o.camara === 'cerca') g_mantaDelante(R, t, o);
}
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

const c_qRampa = (...l) => l.map((v) => hex(v));

// las gamas, de la sombra a la luz: laca negra, laca roja, bronce con pátina, bronce dorado, madera, teja gris, piedra, bambú, seda, plata y tierra
const c_Q = {
  laca: c_qRampa('#130d15', '#1d151d', '#2b1f28', '#403038', '#64505a'), roja: c_qRampa('#38101a', '#5c161e', '#842024', '#a82e2c', '#cc5038', '#ec8a5c'),
  bronce: c_qRampa('#1a2a2a', '#2e4a44', '#4a7462', '#74a084', '#aad0a8', '#e2f2cc'), oro: c_qRampa('#38220f', '#67421c', '#9a6a2a', '#cc9840', '#f2d07a', '#fff2c0'),
  madera: c_qRampa('#22120f', '#38201a', '#523024', '#704432', '#946046', '#bc8862'), teja: c_qRampa('#181a24', '#282c38', '#3c424e', '#565e6a', '#7c8690', '#a8b2b8'),
  piedra: c_qRampa('#24222e', '#3a3844', '#54525c', '#747078', '#9a9698', '#c4beb8'), bambu: c_qRampa('#4a3420', '#7c5c34', '#ac8850', '#d0b074', '#e8d29c', '#fbeec8'),
  seda: c_qRampa('#6a5648', '#94806a', '#bca88a', '#dccaa6', '#f2e6c8', '#fffaea'), hg: c_qRampa('#3a4252', '#6a7688', '#9aa8b8', '#c8d4de', '#eef4f8', '#ffffff'),
  noche: c_qRampa('#0d1030', '#141a42', '#212656', '#363066', '#563c74', '#80507a', '#b06c74', '#dc946c'), boveda: c_qRampa('#0c1026', '#121936', '#1a2648', '#26385c', '#385270', '#56748a'),
  barro: c_qRampa('#4a3028', '#74503e', '#94664e', '#b48468', '#d0a486', '#ecc8a8'),
};

const c_qB4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

const c_qLim = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);

// el tono f (con decimales) de una gama, tramado con la matriz de 4 × 4
const c_qT = (g, f, x, y) => { let l = Math.floor(f); if (f - l > c_qB4[(y & 3) * 4 + (x & 3)]) l++; return g[l < 0 ? 0 : l >= g.length ? g.length - 1 : l]; };

// lo fijo de una vista: se pinta una vez por lienzo y clave, y se devuelve su búfer
const c_qCapas = new WeakMap();

function c_qFijo(R, clave, dibuja) {
  let m = c_qCapas.get(R); if (!m) c_qCapas.set(R, (m = new Map()));
  let b = m.get(clave);
  if (!b) { b = R.nuevo(); const prev = R.usar(b); dibuja(); R.usar(prev); if (m.size > 44) m.delete(m.keys().next().value); m.set(clave, b); }
  return b;
}

// rellena un rectángulo con una función (x, y) → color, y respeta el recorte
const c_qLlena = (R, x0, y0, x1, y1, f) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const c = f(x, y); if (c != null) R.pset(x, y, c); } };

// una luz tramada sobre lo que ya hay (conserva la textura): centro, radios, color [r, g, b] y fuerza
function c_qLuz(R, cx, cy, rx, ry, [cr, cg, cb], a, clip) {
  const B = R.buf, x0 = Math.max(clip ? clip[0] : 0, Math.floor(cx - rx)), x1 = Math.min(clip ? clip[2] : 319, Math.ceil(cx + rx)), y0 = Math.max(clip ? clip[1] : 0, Math.floor(cy - ry)), y1 = Math.min(clip ? clip[3] : 179, Math.ceil(cy + ry));
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const dx = (x - cx) / rx, dy = (y - cy) / ry, d = dx * dx + dy * dy; if (d >= 1) continue;
    const w = (1 - Math.sqrt(d)) * a * 9, q = Math.floor(w + c_qB4[(y & 3) * 4 + (x & 3)]) / 9; if (q <= 0) continue;
    const i = y * 320 + x, c = B[i], r = c & 255, g = (c >> 8) & 255, b = (c >> 16) & 255;
    const nr = Math.min(255, r + (r * 1.5 + 26) * q * cr / 255), ng = Math.min(255, g + (g * 1.5 + 26) * q * cg / 255), nb = Math.min(255, b + (b * 1.5 + 26) * q * cb / 255);
    B[i] = (0xff000000 | (nb << 16) | (ng << 8) | nr) >>> 0;
  }
}

// una sombra tramada (elipse), para apoyar los objetos en el suelo o apagar una esquina; en una capa con huecos deja una
// marca (opacidad menor que 255) que c_qPega convierte en sombra sobre lo que haya debajo
function c_qSombra(R, cx, cy, rx, ry, a = 0.5) {
  const B = R.buf, N = hex('#0c0812');
  for (let y = Math.max(0, Math.floor(cy - ry)); y <= Math.min(179, Math.ceil(cy + ry)); y++) for (let x = Math.max(0, Math.floor(cx - rx)); x <= Math.min(319, Math.ceil(cx + rx)); x++) {
    const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2; if (d >= 1) continue;
    const q = Math.floor((1 - d) * a * 8 + c_qB4[(y & 3) * 4 + (x & 3)]) / 8; if (q <= 0) continue; const i = y * 320 + x, v = B[i]; if ((v >>> 24) < 255) B[i] = ((Math.max(v >>> 24, Math.round(Math.min(0.9, q) * 200)) << 24) | 1) >>> 0; else B[i] = u_mezcla(v, N, Math.min(0.9, q));
  }
}

// una llama viva (x, y: la mecha); s 1 = 3 × 5 px, 2 = 5 × 9
function c_qLlama(R, x, y, t, k = 0, s = 1) {
  const f = Math.floor(t * 9 + k * 3.7) % 4, v = [0, 1, 0, -1][f], A = C.antorcha, L = C.antorchaL, H = hex('#fff8dc');
  if (s < 2) { R.pset(x, y, A); R.pset(x - 1, y - 1, A); R.pset(x + 1, y - 1, A); R.pset(x, y - 1, H); R.pset(x, y - 2, L); R.pset(x + (v > 0 ? 1 : 0), y - 2, L); R.pset(x + v, y - 3, A); if (f % 2) R.pset(x + v, y - 4, hex('#d8582a')); return; }
  for (let j = 0; j < 9 + (f & 1); j++) { const w = j < 2 ? 1 : j < 5 ? 2 : j < 7 ? 1 : 0, d = Math.round(v * j / 6); for (let i = -w; i <= w; i++) R.pset(x + i + d, y - j, Math.abs(i) === w && w ? A : j < 5 ? H : L); }
}

// humo que sube, se riza y se deshace; o.alto, o.c [claro, oscuro], o.deriva, o.n volutas
function c_qHumo(R, x, y, t, o = {}) {
  const alto = o.alto ?? 34, n = o.n ?? 15, [cl, os] = o.c ?? [hex('#a89cb0'), hex('#6a6078')];
  for (let k = 0; k < n; k++) {
    const u = ((k / n) + t * (o.vel ?? 0.16)) % 1, w = 0.8 + Math.sqrt(u) * (o.ancho ?? 3.4), px = x + Math.sin(u * 7 + t * 1.1 + (o.k ?? 0)) * (1 + u * 4) + u * (o.deriva ?? 5), py = y - u * alto;
    for (let j = -Math.ceil(w); j <= Math.ceil(w); j++) for (let i = -Math.ceil(w); i <= Math.ceil(w); i++) { if (i * i + j * j > w * w) continue; const X = Math.round(px + i), Y = Math.round(py + j); if (c_qB4[(Y & 3) * 4 + (X & 3)] < Math.min(1, (1 - u) * 1.5) * (o.fuerza ?? 0.62)) R.pset(X, Y, i + j < 0 ? cl : os); }
  }
}

// una nube tramada de tres tonos hecha de lóbulos; cols [luz, medio, sombra]
function c_qNube(R, cx, cy, w, hh, k, cols) {
  const L = []; for (let i = 0; i < 6; i++) L.push([cx + (i / 5 - 0.5) * w * 1.5, cy + (h(i, k, 3) - 0.5) * hh * 0.5, w * (0.2 + h(i, k, 4) * 0.16), hh * (0.5 + h(i, k, 5) * 0.5) * (1 - Math.abs(i / 5 - 0.5) * 0.9)]);
  for (let y = Math.floor(cy - hh * 1.3); y <= cy + hh; y++) for (let x = Math.floor(cx - w * 1.1); x <= cx + w * 1.1; x++) {
    let m = 0, top = 0; for (const [a, b, rx, ry] of L) { const v = 1 - ((x - a) / rx) ** 2 - ((y - b) / ry) ** 2; if (v > m) { m = v; top = (b - y) / ry; } }
    if (y > cy + hh * 0.42) m -= 0.35; if (m <= 0) continue; const b = c_qB4[(y & 3) * 4 + (x & 3)]; if (m < 0.22 && m / 0.22 < b) continue;
    R.pset(x, y, top + (b - 0.5) * 0.5 > 0.32 ? cols[0] : top + (b - 0.5) * 0.5 > -0.22 ? cols[1] : cols[2]);
  }
}

// una nubecilla de adorno, maciza y simétrica (nunca un gancho suelto, que se lee como una letra); s = el tamaño del punto
function c_qVoluta(R, cx, cy, s, c) { ['...###...', '.#######.', '#########', '.##.#.##.'].forEach((f, j) => { for (let i = 0; i < 9; i++) if (f[i] === '#') for (let b = 0; b < s; b++) for (let a = 0; a < s; a++) R.pset(cx + (i - 4) * s + a - (s >> 1), cy + (j - 2) * s + b, c); }); }

// un dragón de perfil, de cuerpo grueso y enroscado en S, con cresta y escamas, que mira al centro; dir −1 o 1 y su espejo
// hacen la pareja simétrica
const c_qDRG = [[13, -1], [17, -7], [23, -7.5], [26, -1], [28, 5.5], [33, 7], [37, 1.5], [36, -5], [39, -9.5], [42, -7]];

function c_qDragon(R, cx, cy, dir, s, g) {
  const P = (x, y, c) => R.pset(Math.round(cx + dir * x * s), Math.round(cy + y * s), c), S = [], D = c_qDRG;
  for (let k = 0; k < D.length - 1; k++) { const a = D[Math.max(0, k - 1)], b = D[k], c = D[k + 1], d = D[Math.min(D.length - 1, k + 2)]; for (let i = 0; i < 14; i++) { const u = i / 14, f = (q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * u + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u * u + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * u * u * u); S.push([f(0), f(1)]); } }
  const n = S.length, e = 0.5 / s, gr = (k) => 0.6 + 2.5 * Math.pow(1 - k / n, 0.6), bola = (x, y, r, f) => { for (let j = -r; j <= r; j += e) for (let i = -r; i <= r; i += e) if (i * i + j * j <= r * r) P(x + i, y + j, f(i / r, j / r)); };
  // las patas con sus garras y la sombra del contorno, por detrás
  for (const [k, dx] of [[8, -2], [40, 1], [62, 2], [78, 3]]) { const [x, y] = S[k]; for (let i = 0; i < 7; i += e) { P(x + dx * i * 0.3, y + 1.5 + i, g[1]); P(x + dx * i * 0.3 + 0.7, y + 1.5 + i, g[3]); } for (const q of [-1.8, 0, 1.8]) { P(x + dx * 2.1 + q, y + 9, g[4]); P(x + dx * 2.1 + q * 1.2, y + 9.7, g[3]); } }
  for (let k = n - 1; k >= 0; k--) bola(S[k][0], S[k][1], gr(k) + 0.7, () => c_Q.laca[0]);
  for (let k = n - 1; k >= 0; k--) { const [x, y] = S[k]; if (k % 5 === 0) { P(x, y - gr(k) - 0.7, g[4]); P(x, y - gr(k) - 1.4, g[3]); } bola(x, y, gr(k), (i, j) => (j < -0.35 ? g[4] : j > 0.5 ? g[1] : k % 4 < 2 ? g[2] : g[3])); }
  // la cabeza: nuca, morro largo, boca abierta con colmillo, ojo, cuerno hacia atrás y bigote
  bola(12, -2, 3.5, (i, j) => (j < -0.3 ? g[4] : g[3])); for (let i = 5.5; i <= 11; i += e) for (let j = -4; j <= 3; j += e) { const q = (i - 5.5) / 5.5; if (j > -2.6 - q * 1.6 && j < -0.6) P(i, j, j < -2 ? g[5] : g[3]); if (j > 0.6 && j < 1.6 + q * 0.6 && i > 6.4) P(i, j, g[2]); }
  P(6.6, -0.2, g[5]); P(10.6, -2.6, c_Q.laca[0]); P(11.1, -2.6, c_Q.laca[0]); for (let i = 0; i < 7; i += e) { P(12.5 + i * 0.8, -5 - Math.sin(i * 0.45) * 2.4, g[4]); P(6 - i * 0.35, -1 + Math.sin(i * 0.9) * 1.6 + i * 0.35, g[4]); }
}

// la tarima de tablas en perspectiva desde y0 (el fondo): juntas que fugan, vetas, cabezas de tabla y desgaste; reflejo del fondo
function c_qTarima(R, y0, g, o = {}) {
  const fx = o.fx ?? 160, B = R.buf, y1 = o.y1 ?? 179, H0 = o.H ?? 34, tono = o.tono ?? 1.4;
  for (let y = y0; y <= y1; y++) { const p = (y - y0) + H0, z = 4200 / p; for (let x = 0; x < 320; x++) {
    const u = (x - fx) / p * 3.4 + 40, tb = Math.floor(u), f = u - tb, corte = Math.floor(z / 26 + h(tb, 7) * 5), dz = z / 26 + h(tb, 7) * 5 - corte;
    let v = tono + (h(tb, corte, 11) - 0.5) * 0.9 + (h(Math.floor(u * 9), Math.floor(z * 0.7), 12) - 0.5) * 0.7 + (y - y0) / 90;
    if (f < 0.055 + 0.6 / p * 3.4 * 0.5) v -= 1.5; else if (f < 0.14) v += 0.45; if (dz < 0.045) v -= 1.1;
    let c = c_qT(g, v, x, y);
    // el pulido: lo de encima se refleja, cada vez menos
    const ry = 2 * y0 - y - 1; if (o.refleja !== 0 && ry >= 0) { const q = (o.refleja ?? 0.42) * (1 - (y - y0) / (o.largo ?? 44)); if (q > 0) c = u_mezcla(c, B[ry * 320 + x], q * (0.7 + 0.3 * ((y ^ x) & 1))); }
    B[y * 320 + x] = c; } }
}

// una columna redonda de laca con su anillo de bronce, su banda de rombos y la basa de piedra
function c_qColumna(R, x0, x1, y0, y1, g = c_Q.roja) {
  const w = x1 - x0;
  c_qLlena(R, x0, y0, x1, y1, (x, y) => { const u = (x - x0) / w, luz = 3.6 - Math.abs(u - 0.3) * 6.2 + (h(x, y >> 3, 21) - 0.5) * 0.5; return c_qT(g, c_qLim(luz + (y - y0 < 10 ? -0.9 : 0), 0, 4.2), x, y); });
  R.linea(x0, y0, x0, y1, C.k); R.linea(x1, y0, x1, y1, C.k);
  for (const by of [y0 + 5, y1 - 16]) { c_qLlena(R, x0, by, x1, by + 6, (x, y) => { const u = (x - x0) / w; return y === by ? c_Q.oro[4] : y === by + 6 ? c_Q.oro[1] : ((x - x0) + Math.abs(y - by - 3) * 2) % 6 < 2 ? c_Q.oro[u < 0.5 ? 4 : 2] : c_Q.laca[u < 0.4 ? 2 : 1]; }); }
  c_qLlena(R, x0 - 2, y1 - 3, x1 + 2, y1 + 1, (x, y) => c_qT(c_Q.piedra, 3.6 - (x - x0) / w * 2.6 - (y - y1 + 3) * 0.25, x, y)); R.linea(x0 - 2, y1 + 2, x1 + 2, y1 + 2, C.k);
}

// el ave de bronce (una lámpara): patas, cuerpo con plumas, cuello en curva y, sobre la cabeza, el plato de la mecha. Devuelve la mecha
function c_qAve(R, x, y, dir = 1, s = 1) {
  const g = c_Q.bronce, P = (i, j, c) => { const X = Math.round(x + dir * i * s), Y = Math.round(y + j * s); for (let b = 0; b < Math.ceil(s); b++) for (let a = 0; a < Math.ceil(s); a++) R.pset(X + a, Y + b, c); };
  c_qSombra(R, x, y + 1, 10 * s, 3 * s, 0.7);
  for (let i = -5; i <= 5; i++) { P(i, 0, g[1]); P(i, -1, i < 0 ? g[4] : g[2]); }
  for (let j = 2; j < 8; j++) { P(-2, -j, g[3]); P(2, -j, g[2]); } P(-3, -2, g[3]); P(1, -2, g[2]);
  for (let j = -5; j <= 4; j++) for (let i = -8; i <= 6; i++) { const d = (i / 7.5) ** 2 + (j / 4.4) ** 2; if (d > 1) continue; P(i, -12 + j, d > 0.8 ? g[0] : (i + j * 2 + 40) % 5 === 0 ? g[1] : j < -1 ? g[4] : j < 2 ? g[3] : g[2]); }
  for (let i = 0; i < 6; i++) { P(-7 - i * 0.7, -14 - i * 0.6, g[3]); P(-7 - i * 0.7, -13 - i * 0.6, g[1]); }   // la cola
  for (let k = 0; k <= 22; k++) { const u = k / 22, i = 5 + Math.sin(u * 3.0) * 4.2 - u * 1.5, j = -15 - u * 11; P(i, j, g[4]); P(i + 1, j, g[3]); P(i + 2, j, g[1]); }
  for (let i = 3; i <= 8; i++) { P(i, -27, g[4]); P(i, -26, g[3]); } P(9, -26, c_Q.oro[4]); P(10, -26, c_Q.oro[3]); P(6, -27, g[0]);
  for (let i = 0; i <= 11; i++) { P(i, -29, i < 3 ? c_Q.oro[4] : c_Q.oro[3]); P(i, -28, c_Q.oro[1]); } P(0, -30, c_Q.oro[4]); P(11, -30, c_Q.oro[2]);
  return [Math.round(x + dir * 5.5 * s), Math.round(y - 30.5 * s)];
}

// el árbol de lámparas de bronce: tronco, tres pisos de brazos y sus platillos. Devuelve las mechas
function c_qArbolLuz(R, x, y, alto = 46) {
  const g = c_Q.bronce, M = [];
  c_qSombra(R, x, y + 1, 13, 4, 0.7); for (let i = -8; i <= 8; i++) { R.pset(x + i, y, g[0]); R.pset(x + i, y - 1, i < 0 ? g[4] : g[2]); if (Math.abs(i) < 6) R.pset(x + i, y - 2, i < 0 ? g[3] : g[1]); if (Math.abs(i) < 4) R.pset(x + i, y - 3, i < 0 ? g[4] : g[2]); }
  R.linea(x - 1, y - 3, x - 1, y - alto, g[4]); R.linea(x, y - 3, x, y - alto, g[3]); R.linea(x + 1, y - 3, x + 1, y - alto, g[1]);
  for (let n = 0; n < 3; n++) { const by = Math.round(y - alto * (0.36 + n * 0.25)), L = 15 - n * 4; R.disco(x + 0.5, by + 0.5, 2, g[4]); R.pset(x + 1, by + 1, g[1]);
    for (const d of [-1, 1]) { for (let i = 1; i <= L; i++) { const j = Math.round(Math.sin(i / L * 3.1) * 3); R.pset(x + d * i, by + j, g[d < 0 ? 4 : 3]); R.pset(x + d * i, by + j + 1, g[1]); }
      const px = x + d * L; for (let i = -3; i <= 3; i++) { R.pset(px + i, by - 1, c_Q.oro[4]); if (Math.abs(i) < 3) R.pset(px + i, by, c_Q.oro[2]); } M.push([px, by - 2]); } }
  for (let i = -3; i <= 3; i++) { R.pset(x + i, y - alto - 1, c_Q.oro[4]); R.pset(x + i, y - alto, c_Q.oro[2]); } M.push([x, y - alto - 2]);
  return M;
}

// el pebetero: pie, cuenco y la tapa en forma de montaña calada. Devuelve la boca del humo
function c_qPebetero(R, x, y, s = 1) {
  const g = c_Q.oro, w = (i, j, c) => { for (let b = 0; b < s; b++) for (let a = 0; a < s; a++) R.pset(x + i * s + a, y + j * s + b, c); };
  c_qSombra(R, x, y + 1, 8 * s, 2.5 * s, 0.7);
  for (let i = -4; i <= 4; i++) { w(i, 0, g[1]); if (Math.abs(i) < 4) w(i, -1, i < 0 ? g[4] : g[2]); } for (let j = 2; j < 5; j++) { w(0, -j, g[3]); w(1, -j, g[1]); }
  for (let j = 0; j < 4; j++) for (let i = -5 + Math.max(0, 3 - j * 2 + 0); i <= 5 - Math.max(0, 3 - j * 2 + 0); i++) w(i, -5 - j, i < -2 ? g[4] : i < 2 ? g[3] : g[1]); for (let i = -6; i <= 6; i++) w(i, -9, i < 0 ? g[5] : g[3]);
  for (let j = 0; j < 8; j++) { const a = Math.round(5 - j * 0.7); for (let i = -a; i <= a; i++) w(i, -10 - j, (i + j * 2 + 20) % 4 === 0 && j < 6 ? g[0] : i < 0 ? g[4] : g[2]); }
  return [x, y - 18 * s];
}

// gente pequeña de fondo (9–11 px): y = los pies; o.ropa, o.dir, o.anda, o.carga 'cestas' | 'saco' | 'antorcha' | 'pico'
function c_qGente(R, x, y, t, o = {}) {
  x = Math.round(x); y = Math.round(y); const d = o.dir ?? 1, r = o.ropa ?? hex('#7a6a5a'), rS = o.ropaS ?? u_mezcla(r, C.k, 0.35), P = o.piel ?? hex('#c89068'), K = o.pelo ?? hex('#1c1420'), f = o.anda ? Math.floor(t * 6 + (o.k ?? 0)) % 2 : 0, q = (i, j, c) => R.pset(x + i * d, y + j - (f && o.anda ? 1 : 0), c);
  R.pset(x - 2, y + 1, hex('#1c1420')); R.pset(x - 1, y + 1, hex('#1c1420')); R.pset(x, y + 1, hex('#1c1420')); R.pset(x + 1, y + 1, hex('#1c1420'));
  if (f) { q(-2, 0, rS); q(1, 0, K); q(-1, -1, rS); q(1, -1, r); } else { q(-1, 0, K); q(1, 0, K); q(-1, -1, rS); q(1, -1, r); }
  for (let j = 2; j <= 5; j++) { q(-1, -j, rS); q(0, -j, r); q(1, -j, r); } q(-1, -3, K); q(0, -3, K); q(1, -3, K); q(2, -4, P);
  for (let j = 6; j <= 8; j++) { q(-1, -j, j === 6 ? P : K); q(0, -j, j === 8 ? K : P); q(1, -j, j === 8 ? K : P); } q(1, -7, K); q(-1, -9, K); q(0, -9, K); q(0, -10, K);
  if (o.carga === 'cestas') { const b = f ? 1 : 0; for (let i = -7; i <= 7; i++) q(i, -6 + (Math.abs(i) > 5 ? 1 : 0), C.bambu); for (const i of [-7, 7]) { q(i, -4 + b, C.loessS); for (let a = -2; a <= 2; a++) { q(i + a, -3 + b, C.loess); q(i + a, -2 + b, C.loessS); if (Math.abs(a) < 2) q(i + a, -1 + b, C.loessS); } } }
  if (o.carga === 'saco') { for (let j = 0; j < 4; j++) for (let i = -4; i < 0; i++) if (!((i === -4) && (j === 0 || j === 3))) q(i, -9 + j, j < 2 ? C.loess : C.loessS); }
  if (o.carga === 'antorcha') { q(3, -5, C.madera ?? K); q(3, -6, C.madera ?? K); q(3, -7, C.madera ?? K); c_qLlama(R, x + 3 * d, y - 8, t, x); }
  if (o.carga === 'pico') { const g = Math.sin(t * 5 + (o.k ?? 0)) > 0; for (let i = 0; i < 6; i++) q(2 + i * (g ? 0.4 : 0.9), -5 - i * (g ? 1 : 0.2) * (g ? 1 : -1) * (g ? 1 : 1), hex('#8a6238')); q(g ? 3 : 7, g ? -10 : -3, C.hg2); q(g ? 5 : 7, g ? -10 : -2, C.hg2); }
}

// el BORDE DE SUEÑO: un viñeteado azul plata que respira y motas que flotan. a 0–1
const c_qPeso = (() => { let P = null; return () => { if (P) return P; P = new Float32Array(57600); for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const d = Math.min(x, 319 - x, y * 1.5 + 5, (179 - y) * 1.35) + Math.sin(x * 0.07 + y * 0.04) * 4 + Math.sin(x * 0.031 - y * 0.09) * 4; P[y * 320 + x] = c_qLim(1 - d / 26); } return P; }; })();

export function c_qSueno(R, t, a = 1) {
  if (a <= 0) return; const P = c_qPeso(), B = R.buf, S = hex('#8ea6d2'), L = hex('#c8dcf4'), res = 0.9 + Math.sin(t * 1.3) * 0.1;
  for (let i = 0; i < 57600; i++) { const p = P[i]; if (p <= 0) continue; const x = i % 320, y = (i / 320) | 0, q = Math.floor(p * a * res * 6 + c_qB4[(y & 3) * 4 + (x & 3)]) / 6; if (q > 0) B[i] = u_mezcla(B[i], q > 0.8 ? L : S, Math.min(0.66, q * 0.56)); }
  for (let k = 0; k < 34; k++) { const lado = k % 4, v = (h(k, 5) + t * (0.012 + h(k, 6) * 0.02)) % 1, z = h(k, 7) * 26 + Math.sin(t * 0.9 + k) * 4; const [x, y] = lado === 0 ? [z, 176 - v * 172] : lado === 1 ? [319 - z, 176 - v * 172] : lado === 2 ? [v * 320, 178 - z * 0.7] : [40 + v * 230, 22 + z * 0.5];
    if (h(k, 8) > a || (x > 274 && y < 48) || (x < 172 && y < 21)) continue; const b = Math.sin(t * 2.4 + k * 1.7), X = Math.round(x), Y = Math.round(y); R.pset(X, Y, b > -0.3 ? hex('#f4faff') : L); if (b > 0.55) { R.pset(X - 1, Y, L); R.pset(X + 1, Y, L); R.pset(X, Y - 1, L); R.pset(X, Y + 1, L); } }
}

// un palacete en maqueta (o un tejado de verdad a lo lejos): terraza de tierra, columnas rojas, vanos encendidos y
// tejado gris de faldones rectos (nunca curvos ni amarillos). (x, y) = el centro de la base; w = el ancho de la terraza
function c_qPalacete(R, x, y, w, o = {}) {
  const T = c_Q.teja, G = c_Q.piedra, n = o.pisos ?? 1, r = (a, b, c, d, f) => c_qLlena(R, Math.round(a), Math.round(b), Math.round(c), Math.round(d), f), os = o.oscuro ?? 0;
  const e = Math.max(1, Math.round(w / 16)); let yb = y;
  r(x - w / 2 - 1, y - e, x + w / 2 + 1, y, (i, j) => c_qT(G, (j === Math.round(y - e) ? 4.6 : 2.6) - (i - x) / w * 1.8 - os - ((i + j * 3) % 5 === 0 ? 0.7 : 0), i, j)); yb -= e + 1;
  r(x - w * 0.43, yb - e, x + w * 0.43, yb, (i, j) => c_qT(G, (j === Math.round(yb - e) ? 4.2 : 2.2) - (i - x) / w * 1.8 - os, i, j)); yb -= e + 1;
  for (let k = 0; k < n; k++) {
    const a = w * (0.36 - k * 0.09), hp = Math.max(3, Math.round(w * (0.17 - k * 0.02))), ht = Math.max(3, Math.round(w * 0.17)), v = Math.max(2, Math.round(w * 0.07));
    r(x - a, yb - hp, x + a, yb, (i, j) => { const q = Math.round(i - (x - a)), paso = Math.max(3, Math.round(w / 9)); if (q % paso === 0) return c_Q.roja[i < x ? 4 : 3]; if (j === Math.round(yb - hp)) return c_Q.roja[1]; const luz = o.luz !== 0 && (Math.floor(q / paso) + k) % 2 === 0; return luz ? c_qT(c_Q.oro, 3.4 - (yb - j) / hp * 1.2, i, j) : c_Q.laca[(i + j) % 3 ? 1 : 2]; });
    yb -= hp + 1; const sube = k < n - 1 ? 0.42 : 0.5;
    for (let j = 0; j < ht; j++) { const m = a + v - (a * sube + v) * (j / ht); r(x - m, yb - j, x + m, yb - j, (i) => (j === 0 ? T[0] : j === 1 ? T[4] : c_qT(T, 2.9 - (i - x) / w * 2.2 + ((i & 1) ? -0.8 : 0.3) - os - (j === ht - 1 ? -1.4 : 0), i, yb - j))); }
    const m = a * (1 - sube); r(x - m, yb - ht, x + m, yb - ht, () => T[1]); for (const d of [-1, 1]) { R.pset(Math.round(x + d * m), yb - ht - 1, T[4]); if (w > 30) { R.pset(Math.round(x + d * m), yb - ht - 2, T[3]); R.pset(Math.round(x + d * (m - 1)), yb - ht - 1, T[2]); } }
    yb -= ht; 
  }
  return yb;
}

// una montaña en miniatura: aristas, cara de luz y cara de sombra, vetas y pie de niebla; g la gama
function c_qMonte(R, x, y, w, alto, g, k = 0) {
  for (let i = -w; i <= w; i++) { const u = Math.abs(i) / w, perfil = alto * Math.max(Math.pow(1 - u, 1.25), Math.max(0, 0.62 - Math.abs(i / w - 0.4) * 1.75), Math.max(0, 0.52 - Math.abs(i / w + 0.5) * 1.6)) * 1.12 + (h(i >> 1, k, 41) - 0.5) * 2 * (1 - u); const top = Math.round(perfil);
    for (let j = 0; j <= top; j++) { const cre = Math.sin((alto - j) * 0.5 + k) * 1.6 + (alto - j) * 0.14, cara = i < cre ? 1 : 0, s2 = ((i + Math.floor((alto - j) * 0.7) + 90) % 7) < 2;
      let v = (cara ? 3.3 : 1.5) + (j / alto) * 1.1; if (s2) v += cara ? -1 : 0.5; if (j >= top - 1) v += 1.1; v += (h(i, j, k + 5) - 0.5) * 0.7 - (1 - j / alto) * 0.8; R.pset(x + i, y - j, c_qT(g, v, x + i, y - j)); } }
}

// un cauce: de una lista de puntos [x, y, semiancho] a sus píxeles con la distancia al filo y el recorrido (se calcula una vez)
function c_qCauce(P, ap = 0.42) {
  const M = new Map(), S = []; let s = 0;
  for (let k = 0; k < P.length - 1; k++) { const p0 = P[Math.max(0, k - 1)], p1 = P[k], p2 = P[k + 1], p3 = P[Math.min(P.length - 1, k + 2)], n = Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) * 1.4);
    for (let i = 0; i < n; i++) { const u = i / n, c = (a) => 0.5 * (2 * p1[a] + (p2[a] - p0[a]) * u + (2 * p0[a] - 5 * p1[a] + 4 * p2[a] - p3[a]) * u * u + (3 * p1[a] - p0[a] - 3 * p2[a] + p3[a]) * u * u * u), x = c(0), y = c(1), w = Math.max(1, c(2)); if (S.length) s += Math.hypot(x - S[S.length - 1][0], y - S[S.length - 1][1]); S.push([x, y, w, s]);
      const hh = Math.max(0.8, w * ap); for (let j = -Math.ceil(hh); j <= Math.ceil(hh); j++) for (let q = -Math.ceil(w); q <= Math.ceil(w); q++) { const d = (q / w) ** 2 + (j / hh) ** 2; if (d > 1.02) continue; const X = Math.round(x + q), Y = Math.round(y + j); if (X < 0 || X > 319 || Y < 0 || Y > 179) continue; const key = Y * 320 + X, m = M.get(key); if (!m || d < m[0]) M.set(key, [d, s, j / hh, w]); } } }
  const px = [...M].map(([i, [d, s2, v, w]]) => { const x = i % 320, y = (i / 320) | 0; return [x, y, s2, v, w, M.has(i - 320) ? (M.has(i + 320) ? 0 : 2) : 1]; });
  const en = (u) => { const q = c_qLim(u) * s; let a = 0, b = S.length - 1; while (a < b) { const m = (a + b) >> 1; if (S[m][3] < q) a = m + 1; else b = m; } return S[a]; };
  return { px, en, largo: s };
}

// pinta un cauce de mercurio que corre: bandas de plata que bajan, el filo blanco de arriba y la sombra de la orilla
function c_qMercurio(R, cauce, t, o = {}) {
  const g = c_Q.hg, vel = o.vel ?? 14, luz = o.luz ?? 1;
  for (const [x, y, s, v, w, filo] of cauce.px) {
    if (filo === 1) { R.pset(x, y, luz < 0.5 ? g[2] : (Math.floor(s - t * vel * 0.6) % 9) < 2 ? g[2] : g[5]); continue; }
    if (luz < 0.1) { R.pset(x, y, hex('#141826')); continue; }
    if (filo === 2) { R.pset(x, y, g[w > 4 ? 0 : 1]); continue; }
    // un cordón redondo de metal: brillo arriba, vientre oscuro y un rebote de luz en el borde de abajo; las ondas lo cruzan
    const f = s - t * vel - Math.abs(v) * w * 0.7, m = Math.sin(f * 0.3) * 0.75 + Math.sin(f * 0.13 + v * 1.6) * 0.75, q = (v < -0.72 ? 1.5 : v < -0.12 ? 3.9 : v < 0.3 ? 2.7 : v < 0.72 ? 1.2 : 2.4) + m + (c_qB4[(y & 3) * 4 + (x & 3)] - 0.5) * 0.4;
    R.pset(x, y, g[c_qLim(Math.round(q * luz), 0, 5)]);
  }
}

// un barquito de maqueta que se mece: casco de laca, vela de seda y su farolito. s 1 = 9 px de eslora
function c_qBarquito(R, x, y, t, s = 1, dir = 1) {
  x = Math.round(x); y = Math.round(y + Math.sin(t * 2.2 + x * 0.05) * 0.8 * s); const P = (i, j, c) => { for (let b = 0; b < s; b++) for (let a = 0; a < s; a++) R.pset(x + dir * i * s + (dir > 0 ? a : -a), y + j * s + b, c); }, O = c_Q.laca, V = c_Q.roja;
  for (let i = -5; i <= 5; i++) P(i, 1, C.hg0); for (let i = -4; i <= 4; i++) { P(i, 0, O[1]); P(i, -1, i < 0 ? V[3] : V[2]); } P(-5, -1, V[4]); P(5, -1, V[2]); P(-5, -2, V[4]); P(5, -2, V[4]); P(-6, -3, c_Q.oro[4]); P(6, -3, c_Q.oro[4]);
  for (let j = 2; j <= 10; j++) P(0, -j, O[3]); const hin = Math.sin(t * 1.6 + x * 0.1) > 0 ? 1 : 0; for (let j = 3; j <= 9; j++) for (let i = 1; i <= 4 + (j > 4 && j < 9 ? hin : 0); i++) P(i, -j, j % 2 ? c_Q.seda[4] : c_Q.seda[3]); P(-3, -2, C.antorchaL); P(-3, -3, C.antorcha);
}

// una rueda de bronce que gira: aro con rayos, remaches y cangilones que cargan plata y la vierten. dir 1 = agujas del reloj
function c_qRueda(R, cx, cy, r, t, o = {}) {
  const g = c_Q.bronce, O = c_Q.oro, a0 = (o.dir ?? 1) * t * (o.vel ?? 0.7), gr = Math.max(1, Math.round(r / 9)), n = o.rayos ?? 8, TAU = Math.PI * 2;
  for (let k = 0; k < n; k++) { const a = a0 + k / n * TAU, ca = Math.cos(a), sa = Math.sin(a); for (let j = 0; j < Math.max(1, gr - 1); j++) { const q = j - (gr - 1) / 2; R.linea(cx - sa * q, cy + ca * q, cx + ca * (r - 1) - sa * q, cy + sa * (r - 1) + ca * q, sa < 0.2 ? g[3] : g[2]); } R.linea(cx + sa * gr * 0.5, cy - ca * gr * 0.5, cx + ca * r + sa * gr * 0.5, cy + sa * r - ca * gr * 0.5, g[4]); }
  const aro = (rr, gg, ad) => { for (let y = Math.floor(cy - rr); y <= cy + rr; y++) for (let x = Math.floor(cx - rr); x <= cx + rr; x++) { const d = Math.hypot(x - cx, y - cy); if (d > rr || d < rr - gg) continue; const l = (-(x - cx) * 0.5 - (y - cy)) / rr, b = (rr - d) / gg; let v = 2.4 + l * 1.6 + (b < 0.25 ? 0.8 : b > 0.8 ? -1 : 0); if (ad) { const q = ((Math.atan2(y - cy, x - cx) - a0) / TAU * ad % 1 + 1) % 1; if (q < 0.16) v -= 1.6; } R.pset(x, y, c_qT(g, v, x, y)); } };
  aro(r, gr + 1, r > 20 ? 24 : 12); if (r > 20) aro(r * 0.62, 3, 12);
  R.disco(cx, cy, Math.max(2, r * 0.17), (x, y, d) => (d > 0.8 ? O[1] : x + y < cx + cy ? O[4] : O[2])); R.pset(cx, cy, O[0]);
  const m = o.cangilones ?? (r > 20 ? 12 : 8), cs = Math.max(1, r / 11);
  for (let k = 0; k < m; k++) { const a = a0 + (k + 0.5) / m * TAU, x = cx + Math.cos(a) * (r + cs), y = cy + Math.sin(a) * (r + cs), lleno = (o.dir ?? 1) > 0 ? Math.cos(a) < 0.25 : Math.cos(a) > -0.25; for (let j = -Math.round(cs); j <= Math.round(cs); j++) for (let i = -Math.round(cs); i <= Math.round(cs); i++) R.pset(Math.round(x + i), Math.round(y + j), j === -Math.round(cs) && lleno ? c_Q.hg[5] : i < 0 ? O[4] : j > 0 ? O[1] : O[3]); }
}

// el cielo tramado de una hora, de y0 a y1, con estrellas si es de noche
const c_qCielo = (R, x0, y0, x1, y1, g, est = 0) => c_qLlena(R, x0, y0, x1, y1, (x, y) => (est && h(x, y, 61) > 1 - est && y < y0 + (y1 - y0) * 0.62 ? hex('#cfd4f4') : c_qT(g, (y - y0) / (y1 - y0) * (g.length - 1) + (h(x >> 3, y >> 1, 62) - 0.5) * 0.5, x, y)));

// el camino en zigzag de las rampas de la colina: u 0–1 → [x, y] (de la base a la cima)
const c_qZigzag = (cx, base, hw, topw, alto, n) => (u, d = 1) => { const q = c_qLim(u) * n, i = Math.min(n - 1, Math.floor(q)), f = q - i, m = (v) => (hw + (topw - hw) * v) * 0.86, v0 = i / n, v1 = (i + 1) / n, s = (i % 2 ? 1 : -1) * d; return [cx + s * m(v0) + (-s * m(v1) - s * m(v0)) * f, base - alto * (v0 + (v1 - v0) * (0.12 + f * 0.88))]; };

// la pirámide de tierra apisonada: escalones altos con la huella iluminada, tongadas finas, surcos de agua, la cara de luz y
// la de sombra, y las rampas; g = la gama de la hora; o.hasta 0–1: solo lo construido hasta esa altura
function c_qPiramide(R, cx, base, hw, topw, alto, g, o = {}) {
  const pasos = o.pasos ?? 7, eh = alto / pasos, hasta = o.hasta ?? 1, zig = c_qZigzag(cx, base, hw, topw, alto, o.n ?? 6), hue = Math.max(1, Math.round(eh * 0.2));
  for (let y = Math.round(base - alto * hasta); y <= base; y++) { const d = base - y, e = Math.min(pasos - 1, Math.floor(d / eh)), fd = d - e * eh, m0 = hw + (topw - hw) * (e / pasos), m1 = hw + (topw - hw) * ((e + 1) / pasos), huella = fd > eh - hue, m = huella ? m0 - (m0 - m1) * 0.25 : m0 - (m0 - m1) * 0.3 * (fd / eh), ar = cx + m * 0.36;
    for (let x = Math.round(cx - m); x <= cx + m; x++) { const luz = x < ar + (h(e, y >> 1, 3) - 0.5) * 3, borde = (x - cx + m) < 3, su = h(x >> 1, e, 74) > 0.86 && !huella; let q = huella ? (luz ? 4.5 : 2.9) : (luz ? 3 - (x - cx + m) / (2 * m) * 0.5 : 1.3) - (1 - fd / eh) * 0.45; if (!huella) q += (Math.round(d) % 4 === 0 ? -0.26 : 0.06) + (h(x >> 2, d >> 1, 72) - 0.5) * 0.7 + (h(x >> 5, e, 73) - 0.5) * 0.7 - (su ? 0.6 : 0); if (fd < 1) q -= 1.1; if (borde) q += 0.8; if (d > alto * hasta - eh * 0.6) q += (h(x >> 2, y >> 1, 71) - 0.5) * 1.1; R.pset(x, y, c_qT(g, q, x, y)); } }
  for (let k = 0; k < 900 * hasta; k++) { const [x, y] = zig(k / 900); R.pset(Math.round(x), Math.round(y), g[5] ?? g[4]); R.pset(Math.round(x), Math.round(y) + 1, g[3]); if (alto > 45) R.pset(Math.round(x), Math.round(y) + 2, g[2]); R.pset(Math.round(x), Math.round(y) + (alto > 45 ? 3 : 2), g[0]); }
  return (u, d) => zig(u * hasta, d);
}

// las luces que suben y bajan por las rampas y las que tiemblan en los escalones; n = cuántas suben
function c_qLuces(R, zig, t, n, o = {}) {
  for (let k = 0; k < n; k++) { const s = k % 2 ? 1 : -1, u = ((k + h(k, 81) * 0.7) / n + s * t * (o.vel ?? 0.012) + 10) % 1, [x, y] = zig(u), f = h(k, Math.floor(t * 5 + h(k, 2) * 9), 82), X = Math.round(x), Y = Math.round(y) - 1; R.pset(X, Y, f > 0.2 ? C.antorchaL : C.antorcha); if (o.grande) { R.pset(X, Y - 1, hex('#fff4cc')); if (k % 2) R.pset(X, Y - 2, C.antorcha); for (const [a, b, q] of [[-1, 0, 0.7], [1, 0, 0.7], [-2, 0, 0.35], [2, 0, 0.35], [-1, 1, 0.45], [0, 1, 0.6], [1, 1, 0.45], [-1, -1, 0.35], [1, -1, 0.35], [0, 2, 0.3]]) R.pset(X + a, Y + b, u_mezcla(R.pget(X + a, Y + b), C.antorcha, q * (0.6 + f * 0.4))); } }
}

// el ventanal del palacio: la colina en obras de noche, con cientos de luces, tras la terraza y los tejados
const c_qVENT = [196, 40, 264, 112];

function c_qVistaObras(R, t) {
  const [x0, y0, x1, y1] = c_qVENT, g = c_qRampa('#1c1430', '#2e2040', '#4a3048', '#6c4a50', '#98705a');
  R.recorte([x0, y0, x1, y1]);
  const f = c_qFijo(R, 'q-vista', () => {
    c_qCielo(R, x0, y0, x1, y1 - 14, c_Q.noche, 0.012);
    for (let x = x0; x <= x1; x++) { const a = 84 - Math.sin((x - 190) * 0.06) * 5 - Math.sin(x * 0.19) * 2 - h(x >> 1, 4) * 1.5; for (let y = Math.round(a); y <= y1; y++) R.pset(x, y, y === Math.round(a) ? hex('#5a4a78') : c_qT(c_qRampa('#2a2450', '#342a58', '#43346a'), 2 - (y - a) * 0.09, x, y)); }
    c_qPiramide(R, 230, 101, 33, 9, 38, g, { pasos: 6, n: 5 });
    c_qLlena(R, x0, 100, x1, y1, (x, y) => c_qT(g, 1.6 - (y - 100) * 0.08 + (h(x, y, 65) - 0.5), x, y));
  });
  for (let y = y0; y <= y1; y++) R.buf.set(f.subarray(y * 320 + x0, y * 320 + x1 + 1), y * 320 + x0);
  for (let k = 0; k < 3; k++) { const x = x0 - 30 + ((k * 47 + t * (1.2 + k * 0.9)) % 130), cols = k === 2 ? [hex('#e8a878'), hex('#a8687a'), hex('#5e4276')] : [hex('#a87a90'), hex('#6e4c80'), hex('#3c3068')]; c_qNube(R, x, 50 + k * 9, 20 + k * 3, 4.5, k + 3, cols); }
  const zig = c_qZigzag(230, 101, 33, 9, 38, 5); c_qLuces(R, zig, t, 74, { vel: 0.022 });
  for (let k = 0; k < 46; k++) { const x = x0 + h(k, 83) * 68, y = 98 + h(k, 84) * 6; R.pset(Math.round(x + Math.sin(t * 0.7 + k) * 2), Math.round(y), h(k, Math.floor(t * 4 + k), 85) > 0.3 ? C.antorchaL : C.antorcha); }
  c_qHumo(R, 212, 98, t, { alto: 24, n: 8, ancho: 1.6, deriva: 9, c: [hex('#8a7088'), hex('#54466a')] }); c_qHumo(R, 252, 99, t, { alto: 20, n: 7, ancho: 1.4, deriva: 7, k: 2, c: [hex('#8a7088'), hex('#54466a')] });
  // los tejados del palacio, abajo, y la baranda de la terraza
  c_qPalacete(R, 208, 113, 30, { oscuro: 0.9 }); c_qPalacete(R, 249, 114, 26, { oscuro: 0.9 });
  R.recorte(null);
  for (let x = x0; x <= x1; x++) { R.pset(x, 105, c_Q.roja[4]); R.pset(x, 106, c_Q.roja[2]); R.pset(x, 107, c_Q.laca[0]); for (let y = 108; y <= y1; y++) { const q = (x - x0) % 8; if (q === 0 || y === y1 || q === 4 || y === 110) R.pset(x, y, q === 0 ? c_Q.roja[3] : c_Q.roja[1]); } }
}

// una lámina de seda que cuelga y ondea entre x0 y x1, con pliegues y su cenefa
function c_qSeda(R, x0, x1, y0, y1, t, g, k = 0) {
  for (let x = x0; x <= x1; x++) { const o = Math.sin(x * 0.5 + k + Math.sin(t * 0.8 + k) * 0.8), fin = Math.round(y1 + Math.sin(x * 0.28 + t * 1.1 + k) * 1.3); for (let y = y0; y <= fin; y++) { const p = Math.sin(x * 0.62 + (y - y0) * 0.05 * Math.sin(t * 0.7 + k) + k); let c = c_qT(g, 2.3 + p * 1.4 - (y - y0) / (y1 - y0) * 0.5, x, y); if (y > fin - 5 && y < fin - 2) c = (x + y) % 4 < 2 ? c_Q.oro[4] : c_Q.oro[2]; if (y === fin) c = c_Q.laca[0]; R.pset(x, y, c); } void o; }
}

// el biombo de laca con la pareja de dragones, el disco y las volutas; dentro de [x0, y0, x1, y1]
function c_qBiombo(R, x0, y0, x1, y1, s) {
  const cx = (x0 + x1) >> 1, cy = (y0 + y1) >> 1, O = c_Q.oro;
  R.rect(x0 - 1, y0 - 1, x1 + 1, y1, C.k); c_qLlena(R, x0, y0, x1, y1, (x, y) => c_qT(c_Q.roja, 3.3 - (x - x0) / (x1 - x0) * 1.6 + (y === y0 ? 1.4 : 0) - (y - y0) / 140, x, y));
  const b = Math.round(3 + s); c_qLlena(R, x0 + b, y0 + b, x1 - b, y1 - 2, (x, y) => c_qT(c_Q.laca, 1.5 + (1 - Math.hypot((x - cx) / (x1 - x0), (y - cy) / (y1 - y0)) * 1.8) * 1.3 + (h(x >> 2, y, 91) - 0.5) * 0.5, x, y));
  for (let x = x0 + b; x <= x1 - b; x++) { R.pset(x, y0 + b, O[3]); if ((x - cx) % 6 === 0) { R.pset(x, y0 + 1, O[4]); R.pset(x, y0 + 2, O[2]); } } for (let y = y0 + b; y < y1 - 1; y++) { R.pset(x0 + b, y, O[3]); R.pset(x1 - b, y, O[1]); }
  for (const q of [1 / 3, 2 / 3]) { const X = Math.round(x0 + (x1 - x0) * q); R.linea(X, y0 + b + 1, X, y1 - 2, c_Q.laca[0]); R.linea(X + 1, y0 + b + 1, X + 1, y1 - 2, c_Q.laca[3]); }
  for (const d of [-1, 1]) c_qDragon(R, cx, cy + s * 1.5, d, s * 0.9, O);
  R.disco(cx + 0.5, cy - 4 * s, 5.5 * s, (x, y, d) => (d > 0.8 ? O[2] : d > 0.55 ? O[5] : c_qT(O, 3 + (cx - x) * 0.2, x, y)));
  for (const d of [-1, 1]) { c_qVoluta(R, cx + d * Math.round((x1 - x0) * 0.3), Math.round(y0 + b + 5 * s), s > 1.2 ? 2 : 1, O[3]); c_qVoluta(R, cx + d * Math.round((x1 - x0) * 0.4), Math.round(y1 - 6), 1, O[2]); } c_qVoluta(R, cx, y1 - 6, s > 1.2 ? 2 : 1, O[2]);
}

// el juego de campanas de bronce colgadas de su bastidor de laca (fijo); las campanas se mueven aparte
const c_qCAMP = []; for (let i = 0; i < 6; i++) c_qCAMP.push([144 + i * 7, 79, 4 + (i % 2 ? 0 : 0), i]); for (let i = 0; i < 4; i++) c_qCAMP.push([146 + i * 11, 101, 7, i + 6]);

function c_qCampanas(R, t) {
  const g = c_Q.bronce; for (const [x, y, s, k] of c_qCAMP) { const q = ((t * 0.9 + k * 0.37) % 4) < 0.5 ? Math.round(Math.sin(t * 20 + k)) : 0; for (let j = 0; j < s * 1.7; j++) { const w = s * 0.42 + j * 0.16; for (let i = -Math.round(w); i <= Math.round(w); i++) { if (j > s * 1.45 && Math.abs(i) < w * 0.45) continue; R.pset(x + i + (j > 2 ? q : 0), y + j, j % 3 === 1 && s > 5 ? g[1] : c_qT(g, 3.8 - (i + w) / w * 1.3, x + i, y + j)); } } R.pset(x, y - 1, c_Q.oro[4]); R.pset(x, y - 2, c_Q.oro[2]); }
}

function c_qPalacio(R, t) {
  R.copiar(c_qFijo(R, 'q-palacio', () => {
    const L = c_Q.laca, V = c_Q.roja, M = c_Q.madera, O = c_Q.oro;
    // el techo: vigas en fuga, oscuras y tranquilas (arriba va la barra del año), y el arquitrabe con sus herrajes
    c_qLlena(R, 0, 0, 319, 18, (x, y) => { const p = y + 26, u = (x - 160) / p * 2.4 + 60, f = u - Math.floor(u); return c_qT(M, 0.7 + (f < 0.3 ? 0.8 : f < 0.36 ? -0.6 : 0) + (y % 9 === 8 ? 0.5 : 0) + (h(x >> 2, y, 95) - 0.5) * 0.4, x, y); });
    c_qLlena(R, 0, 19, 319, 27, (x, y) => (y === 19 || y === 27 ? L[0] : y === 20 ? V[3] : y === 26 ? V[0] : c_qT(V, 1.9 - (y - 20) * 0.15 + (h(x >> 3, y, 96) - 0.5) * 0.5, x, y)));
    for (let x = 14; x < 276; x += 20) c_qLlena(R, x, 21, x + 7, 25, (i, j) => ((i - x) + Math.abs(j - 23) * 2) % 8 < 2 ? O[4] : j === 25 ? O[1] : O[2]);
    // la pared: paneles de laca entre bastidores rojos, con su celosía de rombos grabada, y el zócalo de ladrillo hueco
    c_qLlena(R, 0, 28, 319, 130, (x, y) => { const q = (x + 6) % 34, z = (y - 28) % 40; if (q < 2 || z === 39) return q === 0 || z === 39 ? V[1] : V[2]; const rom = (Math.abs(q - 18) + Math.abs(z - 19)) % 12; return c_qT(L, 1.55 + (rom === 0 ? 0.75 : 0) + (h(x, y >> 2, 97) - 0.5) * 0.35 - (28 + 30 - y > 0 ? (58 - y) * 0.022 : 0) + (x > 270 ? -0.25 : 0), x, y); });
    c_qLlena(R, 0, 112, 319, 130, (x, y) => { const q = x % 22, z = y - 112; if (z === 0) return c_Q.piedra[3]; if (z === 1 || q === 0 || z === 18) return c_Q.piedra[0]; const r = (Math.abs(q - 11) + Math.abs(z - 10)); return c_qT(c_Q.piedra, r === 7 || r === 3 ? 2.6 : 1.4 + (h(x, y, 98) - 0.5) * 0.6, x, y); });
    // el hueco del ventanal: el grueso del muro, sin marco
    R.rect(193, 38, 267, 114, L[0]); c_qLlena(R, 194, 39, 266, 113, (x, y) => c_qT(c_Q.piedra, x < 196 ? 1 : y > 111 ? 3 : 1.8, x, y));
    // el bastidor de las campanas
    for (const y of [73, 95]) { c_qLlena(R, 138, y, 185, y + 3, (x, yy) => (yy === y ? V[4] : yy === y + 3 ? V[0] : V[2])); for (const x of [138, 183]) R.rect(x, y - 1, x + 2, y + 4, O[3]); } for (const x of [139, 183]) { R.rect(x, 74, x + 1, 127, V[2]); R.linea(x, 74, x, 127, V[4]); R.rect(x - 3, 126, x + 4, 129, L[0]); R.rect(x - 2, 126, x + 3, 126, O[3]); }
    for (const [x, y, s] of c_qCAMP) c_qSombra(R, x + 2, y + s, s * 0.7, s, 0.6);
    // las columnas y la viga con sus zapatas
    for (const [a, b] of [[-3, 9], [122, 133], [185, 193], [268, 276]]) { c_qColumna(R, a, b, 28, 130); for (let j = 0; j < 5; j++) c_qLlena(R, a - 5 + j, 28 + j, b + 5 - j, 28 + j, (x) => (j === 0 ? O[3] : V[x < (a + b) / 2 ? 3 : 1])); }
    // la mampara de seda de la derecha (por detrás pasa gente): su bastidor
    R.rect(278, 56, 319, 130, L[0]);
    c_qTarima(R, 131, M, { tono: 1.9, refleja: 0.5 });
    // la estera de los médicos: trenza de junco con cenefa negra y roja
    R.poligono([[136, 150], [268, 150], [276, 172], [128, 172]], (x, y) => 0); c_qLlena(R, 122, 150, 280, 172, (x, y) => { const m = (y - 150) / 22, a = 136 - 8 * m, b = 268 + 8 * m; if (x < a || x > b) return null; const bo = Math.min(x - a, b - x, (y - 150) * 1.6, (172 - y) * 1.6); return bo < 1 ? L[0] : bo < 4 ? ((x + y) % 5 < 2 ? O[3] : V[2]) : bo < 5 ? L[1] : c_qT(c_Q.bambu, 1.5 + ((x + (y >> 1) * 2) % 4 < 2 ? 0.5 : -0.4) + (h(x >> 3, y, 99) - 0.5) * 0.7, x, y); });
    // el estrado: dos peldaños de laca con cenefa de bronce, el biombo y el asiento bajo con su cojín
    c_qSombra(R, 70, 156, 66, 8, 0.7);
    c_qBiombo(R, 26, 66, 114, 132, 1);
    c_qLlena(R, 14, 132, 126, 146, (x, y) => { const m = (146 - y) * 0.6; return x < 14 + m || x > 126 - m ? null : c_qT(V, 2.2 + (y === 146 ? 1.6 : 0) + ((x + 200 - (y - 132) * 0) % 16 === 0 ? -0.8 : 0) + (h(x, y, 100) - 0.5) * 0.35 - Math.abs(x - 70) / 90, x, y); });
    c_qLlena(R, 14, 147, 126, 151, (x, y) => (y === 151 ? L[0] : (x + 3) % 14 < 2 ? O[3] : c_qT(L, 2.6 - (y - 147) * 0.35, x, y))); c_qLlena(R, 8, 152, 132, 157, (x, y) => (y === 152 ? V[4] : y === 157 ? L[0] : ((x + Math.abs(y - 154) * 2) % 8) < 2 ? O[2] : c_qT(V, 2 - (y - 152) * 0.2, x, y)));
    c_qSombra(R, 70, 141, 27, 3, 0.8); c_qLlena(R, 46, 128, 94, 139, (x, y) => { if (y > 134 && x > 51 && x < 89) return y === 135 ? O[2] : L[0]; return y === 128 ? O[4] : y < 131 ? c_qT(L, 3 - (x - 46) / 40, x, y) : y === 131 ? O[2] : x < 48 || x > 92 ? O[3] : L[1]; });
    c_qLlena(R, 52, 124, 88, 128, (x, y) => (y === 124 && (x < 54 || x > 86) ? null : c_qT(c_Q.seda, 3.4 - (y - 124) * 0.5 - (x - 52) / 40 + (x % 9 === 0 ? -0.8 : 0), x, y)));
    c_qAve(R, 25, 145, 1, 1); c_qAve(R, 116, 145, -1, 1); c_qPebetero(R, 105, 162, 1);
    c_qSombra(R, 300, 128, 26, 60, 0.35);
  }));
  c_qVistaObras(R, t);
  // el dosel de seda sobre el estrado y los paños de los lados
  c_qSeda(R, 12, 120, 28, 41, t, c_Q.roja, 0.4); c_qSeda(R, 11, 19, 28, 118, t, c_Q.roja, 2); c_qSeda(R, 196, 201, 40, 100, t, c_Q.seda, 1);
  c_qCampanas(R, t);
  // tres discos de jade colgados de sus cordones sobre el biombo, con la borla que se mece
  for (const [x, k] of [[45, 0], [70, 1], [95, 2]]) { const d = Math.sin(t * 1.2 + k * 1.4) * 1.2; R.linea(x, 42, x + d * 0.4, 47, c_Q.roja[4]); R.disco(Math.round(x + d * 0.5) + 0.5, 51.5, 5, (a, b, q) => (q < 0.36 ? null : q > 0.88 ? c_qJADE[1] : (a + b) % 3 === 0 ? c_qJADE[3] : c_qJADE[a + b < x + 51 ? 5 : 4]) ?? c_Q.laca[1]); for (let j = 0; j < 7; j++) R.pset(Math.round(x + d * (0.6 + j * 0.12)) + (j > 4 && j % 2 ? 1 : 0), 57 + j, j < 2 ? c_Q.oro[4] : c_Q.roja[4]); }
  // la mampara: la luz de detrás y las sombras de la gente que pasa con bandejas
  c_qLlena(R, 279, 57, 319, 129, (x, y) => { const q = (x - 279) % 20, z = (y - 57) % 36; if (q < 2 || z < 2) return q === 0 || z === 0 ? c_Q.roja[2] : c_Q.laca[0]; const l = 2.5 - Math.hypot((x - 302) / 22, (y - 104) / 34) * 1.5 + Math.sin(t * 6 + 1) * 0.06; return c_qT(c_qRampa.g ?? (c_qRampa.g = c_qRampa('#5e2c22', '#8e4a2a', '#c07a3c', '#e2a858', '#f6d48a')), l + ((x + y) % 2 ? 0.12 : 0), x, y); });
  R.recorte([281, 59, 319, 129]); for (let k = 0; k < 2; k++) { const x = Math.round(330 - ((t * 9 + k * 46) % 92)), y = 129 + (Math.floor(t * 4 + k) & 1), s = hex('#5a2a22'), pinta = (a, b, c, d) => c_qLlena(R, x + a, y + b, x + c, y + d, (i, j) => ((i - 279) % 20 < 2 || (j - 57) % 36 < 2 ? null : s)); pinta(-4, -14, 4, 0); pinta(-3, -24, 3, -15); pinta(-1, -27, 1, -25); if (k) { pinta(-12, -14, -4, -13); pinta(-11, -18, -9, -15); pinta(-7, -17, -6, -15); } } R.recorte(null);
  // las mechas de las aves, el humo, la luz que laten en el estrado y su reflejo en la tarima
  const la = 0.42 + Math.sin(t * 7) * 0.03; for (const [x, k] of [[31, 0], [110, 3]]) { c_qLuz(R, x, 112, 44, 36, [255, 176, 90], la, [0, 28, 193, 158]); c_qLlama(R, x, 114, t, k, 2); }
  c_qHumo(R, 105, 143, t, { alto: 46, deriva: -6, ancho: 2.6, n: 14 });
  c_qLuz(R, 230, 158, 52, 16, [120, 110, 210], 0.22); c_qLuz(R, 294, 142, 36, 18, [255, 180, 100], 0.34 + Math.sin(t * 5) * 0.03);
  for (const x of [31, 110]) for (let j = 0; j < 9; j++) { const q = Math.round(Math.sin(t * 3 + j * 0.9 + x) * 1.5); if (j % 2) for (let i = -2; i <= 2; i++) R.pset(x + i + q, 160 + j * 2, j < 5 ? c_Q.oro[3] : c_Q.oro[1]); }
  for (let k = 0; k < 14; k++) { const x = 200 + h(k, 1) * 66 - ((t * (1 + h(k, 2) * 2)) % 30), y = 60 + ((h(k, 3) * 90 + t * 2.4) % 90); if (Math.sin(t + k) > 0) R.pset(Math.round(x), Math.round(y), hex('#c89a7a')); }
}

// delante del palacio: el gran caldero de bronce de tres patas (humea) y, a la izquierda, la mesilla con sus vasos
function c_qPalacioDelante(R, t) {
  const g = c_Q.bronce, x = 303, y = 177;
  c_qSombra(R, x, y, 22, 4, 0.8);
  for (const i of [-10, 0, 10]) { c_qLlena(R, x + i - 2, y - 13, x + i + 2, y, (a, b) => c_qT(g, 3 - (a - x - i + 2) * 0.55 - (i > 0 ? 0.6 : 0), a, b)); R.linea(x + i - 3, y, x + i + 3, y, g[0]); }
  c_qLlena(R, x - 16, y - 29, x + 16, y - 9, (a, b) => { const u = (a - x) / 15.5, v = (b - (y - 25)) / 16; if (v > 0 && u * u + v * v > 1) return null; const lat = (b - y + 40) % 10; if (b < y - 26) return c_qT(g, b === y - 29 ? 5 : 3.4 - u, a, b); if (b === y - 17 || b === y - 25) return g[0]; if (b > y - 25 && b < y - 17) { const q = Math.abs(((a - x + 88) % 11) - 5), z = Math.abs(b - y + 21); return (q + z) % 4 === 0 ? g[4] : g[1]; } void lat; return c_qT(g, 3.3 - (u + 1) * 1.1 - v * 0.6, a, b); });
  for (const d of [-1, 1]) { R.linea(x + d * 12, y - 30, x + d * 12, y - 36, g[3]); R.linea(x + d * 8, y - 36, x + d * 12, y - 36, g[4]); R.linea(x + d * 8, y - 30, x + d * 8, y - 36, g[1]); }
  c_qHumo(R, x - 2, y - 31, t, { alto: 40, deriva: -14, ancho: 3.4, n: 16, k: 1 });
  c_qLlena(R, 0, 166, 20, 170, (a, b) => (b === 166 ? c_Q.roja[4] : b === 170 ? c_Q.laca[0] : c_qT(c_Q.roja, 2.4 - a / 20, a, b))); c_qLlena(R, 0, 171, 17, 179, (a, b) => (a === 17 || a === 16 ? c_Q.oro[2] : c_qT(c_Q.laca, 1.6, a, b)));
  for (const [a, w, al, c] of [[4, 3, 9, c_Q.bronce], [12, 2, 6, c_Q.oro]]) c_qLlena(R, a - w, 166 - al, a + w, 165, (i, j) => (j > 166 - al + 1 && j < 166 - al + 4 && Math.abs(i - a) === w ? null : c_qT(c, 3.8 - (i - a + w) * 0.5, i, j)));
}

const c_qFRASCOS = [[118, 'jade', '#5ac08a'], [134, 'bronce', '#e87a3a'], [152, 'laca', '#c86ae0'], [171, 'barro', '#f0d050'], [189, 'plata', '#5ab8e0'], [205, 'jade', '#e85a6a']];

// un frasco de la bandeja (de 16 a 24 px): jade, bronce, laca, barro o plata; con tapón, dibujo y brillo
function c_qFrasco(R, x, y, tipo, k = 0) {
  const G = { jade: c_qRampa('#1c4a3a', '#2e7256', '#4aa078', '#7cc89c', '#bcecc8', '#f0fff0'), bronce: c_Q.bronce, laca: c_Q.roja, barro: c_Q.barro, plata: c_Q.hg }[tipo], F = { jade: [2, 2, 3, 2, 2, 4, 6, 7, 7, 7, 7, 6, 5, 4], bronce: [4, 3, 2, 2, 2, 2, 3, 4, 5, 6, 7, 7, 7, 7, 6, 5, 3, 5], laca: [3, 3, 2, 2, 5, 6, 6, 6, 6, 6, 6, 6, 5, 5], barro: [3, 2, 2, 3, 5, 6, 7, 7, 7, 6, 5, 4], plata: [2, 2, 2, 2, 2, 2, 3, 5, 6, 7, 7, 6, 5, 4, 3, 4] }[tipo], n = F.length;
  c_qSombra(R, x + 1, y, 8, 2, 0.7);
  F.forEach((w, i) => { const j = y - n + 1 + i; R.pset(x - w - 1, j, C.k); R.pset(x + w + 1, j, C.k); for (let q = -w; q <= w; q++) { let v = 3.7 - (q + w) / (2 * w) * 2.9 + (i === 0 ? 0.6 : 0); if (q === -w + 1 && i > 4 && i < n - 3) v = 5; if (i === n - 6 || i === n - 4) v -= 1; if (i === n - 5 && (q + 20) % 3 === 0) v += 1.3; R.pset(x + q, j, c_qT(G, v, x + q, j)); } });
  R.linea(x - F[0], y - n, x + F[0], y - n, C.k); R.rect(x - 2, y - n - 3, x + 2, y - n - 1, C.k); R.rect(x - 1, y - n - 2, x + 1, y - n, c_Q.oro[k % 2 ? 3 : 4]); R.linea(x - F[n - 1], y + 1, x + F[n - 1], y + 1, C.k);
  return y - n - 3;
}

// la mesa de la bandeja (se repite en qinDelante para tapar las piernas de quien está detrás). o.bandeja false: sin bandeja
export function c_qMesaRemedios(R, t, o = {}) {
  const V = c_Q.roja, L = c_Q.laca, O = c_Q.oro, mesa = c_qFijo(R, 'q-mesa' + (o.bandeja === false ? 0 : 1), () => {
    R.llenar(0);
    c_qLlena(R, 58, 144, 262, 158, (x, y) => { const m = (158 - y) * 0.7; if (x < 58 + m || x > 262 - m) return null; return y === 144 ? L[4] : c_qT(L, 2.5 + (h((x + y * 3) >> 4, y >> 1, 111) - 0.5) * 0.9 - Math.abs(x - 140) / 120 + (((x - y) % 90) < 5 ? 0.9 : 0), x, y); });
    c_qLlena(R, 57, 159, 263, 166, (x, y) => (y === 159 ? V[5] : y === 166 ? L[0] : y === 160 || y === 165 ? V[1] : (Math.abs(((x - 57) % 12) - 6) + Math.abs(y - 162.5)) < 2.6 ? O[4] : c_qT(V, 2.8 - (x - 57) / 150, x, y)));
    for (const x of [62, 160, 252]) { c_qLlena(R, x - 1, 167, x + 7, 174, (a, b) => (a < x + (b - 167) * 0.5 - 1 ? null : c_qT(L, 2.8 - (a - x) * 0.3, a, b))); R.rect(x + 1, 172, x + 8, 174, O[2]); R.rect(x + 1, 172, x + 7, 172, O[4]); }
    for (let x = 70; x < 252; x++) R.pset(x, 167, L[0]);
    // los platillos de polvos de colores, a la izquierda, y los rollos de seda, a la derecha
    [['#e84a32', 74, 153], ['#f0b83a', 90, 155], ['#3aa07a', 84, 148], ['#4a78d0', 100, 149]].forEach(([c, x, y], i) => { const a = hex(c), l = u_mezcla(a, C.blanco ?? 0xffffffff, 0.4), s = u_mezcla(a, C.k, 0.35); for (let q = -7; q <= 7; q++) { R.pset(x + q, y + 1, O[Math.abs(q) > 5 ? 2 : 3]); if (Math.abs(q) < 6) R.pset(x + q, y + 2, O[1]); } for (let j = 0; j < 5; j++) for (let q = -5 + j; q <= 5 - j; q++) R.pset(x + q, y - j, q < -1 + j * 0.3 ? l : q < 2 ? a : s); void i; });
    for (const [x, y, c] of [[226, 156, '#c8463a'], [240, 152, '#e8dcc0'], [231, 149, '#3a6a8a']]) { const a = hex(c); for (let j = 0; j < 6; j++) for (let q = -12; q <= 12; q++) R.pset(x + q, y - j, j === 0 ? C.k : j === 5 ? u_mezcla(a, 0xffffffff, 0.35) : u_mezcla(a, C.k, j < 2 ? 0.4 : (q + 30) % 7 === 0 ? 0.25 : 0)); for (let j = 1; j < 5; j++) { R.pset(x - 13, y - j, c_Q.oro[4]); R.pset(x + 13, y - j, c_Q.oro[2]); } R.linea(x - 3, y - 5, x - 3, y - 1, O[4]); R.linea(x - 2, y - 5, x - 2, y - 1, O[2]); }
    if (o.bandeja !== false) { c_qSombra(R, 162, 156, 58, 4, 0.7); c_qLlena(R, 106, 148, 217, 155, (x, y) => { const m = (155 - y) * 0.5; if (x < 106 + m || x > 217 - m) return null; return y === 155 || x < 107 + m || x > 216 - m ? O[1] : y >= 153 ? O[x < 160 ? 4 : 3] : y === 148 ? O[2] : c_qT(V, 2.6 - (x - 106) / 80, x, y); }); c_qFRASCOS.forEach(([x, tipo], i) => c_qFrasco(R, x, 152, tipo, i)); }
  }), B = R.buf;
  for (let i = 120 * 320; i < 57600; i++) if (mesa[i]) B[i] = mesa[i];
  if (o.bandeja === false) return;
  // de cada frasco sale su hilo de color, y el brillo del bronce recorre la bandeja
  c_qFRASCOS.forEach(([x, tipo, c], i) => { const y = 152 - { jade: 17, bronce: 21, laca: 17, barro: 15, plata: 19 }[tipo], a = hex(c); c_qHumo(R, x, y, t, { alto: 17 + (i % 3) * 5, ancho: 1.9, n: 9, deriva: Math.sin(i * 2) * 4, k: i * 1.7, vel: 0.22, c: [u_mezcla(a, 0xffffffff, 0.45), a], fuerza: 0.85 }); });
  const q = Math.floor((t * 46) % 220); for (let i = 0; i < 4; i++) if (q + i < 108) R.pset(108 + q + i, 153, c_Q.oro[5]);
}

function c_qPalacioCerca(R, t) {
  R.copiar(c_qFijo(R, 'q-palaciocerca', () => {
    const L = c_Q.laca, V = c_Q.roja, O = c_Q.oro;
    // el muro de laca con sus rombos, el arquitrabe y las dos columnas
    c_qLlena(R, 0, 0, 319, 126, (x, y) => { const q = (x + 4) % 26, z = y % 26, r = Math.abs(q - 13) + Math.abs(z - 13); return c_qT(L, 1.35 + (r === 13 && x < 272 && y > 18 ? 0.9 : r === 5 && x < 272 && y > 18 ? 0.5 : 0) + (h(x >> 1, y >> 1, 121) - 0.5) * 0.4, x, y); });
    c_qLlena(R, 0, 0, 319, 15, (x, y) => (y === 15 ? L[0] : y === 14 ? V[3] : c_qT(V, 0.9 + (h(x >> 3, y, 122) - 0.5) * 0.5 + (y < 3 ? -0.4 : 0), x, y)));
    c_qBiombo(R, 76, 20, 244, 108, 1.75);
    for (const [a, b] of [[34, 50], [270, 286]]) c_qColumna(R, a, b, 14, 122);
    c_qTarima(R, 124, c_Q.madera, { tono: 2, refleja: 0.36, H: 26 });
    // el estrado de frente, con sus tres peldaños, la alfombra y el asiento de brazos bajos
    c_qLlena(R, 56, 106, 264, 116, (x, y) => { const m = (116 - y) * 0.9; return x < 56 + m || x > 264 - m ? null : c_qT(V, 2.5 - Math.abs(x - 160) / 80 + (h(x, y, 123) - 0.5) * 0.4 + ((x - 160 + 400) % 18 === 0 ? -0.8 : 0), x, y); });
    [[56, 117], [50, 123], [44, 129]].forEach(([a, y0], i) => c_qLlena(R, a, y0, 320 - a, y0 + 5, (x, y) => (y === y0 ? V[5] : y === y0 + 5 ? L[0] : i === 1 && (x + Math.abs(y - y0 - 2) * 2) % 10 < 2 ? O[3] : c_qT(i === 1 ? L : V, 2.7 - Math.abs(x - 160) / 90 - (y - y0) * 0.12, x, y))));
    c_qLlena(R, 132, 106, 188, 142, (x, y) => { const m = (y - 106) * 0.28, a = 138 - m, b = 182 + m; if (x < a || x > b) return null; const q = Math.min(x - a, b - x); return q < 1 ? L[0] : q < 4 ? ((x + y) % 4 < 2 ? O[4] : V[1]) : c_qT(c_qRampa('#141a2c', '#1e2a44', '#2c3e60', '#44587a'), 1.8 + ((Math.abs(x - 160) + y * 2) % 10 < 2 ? 1 : 0) + ((y - 117 + 60) % 6 === 0 ? 1 : 0), x, y); });
    c_qSombra(R, 160, 108, 42, 4, 0.8); c_qLlena(R, 126, 88, 194, 107, (x, y) => { const lado = x < 133 || x > 187; if (!lado && y < 96) return null; if (y === 88 || (!lado && y === 96)) return O[5]; if (y > 102 && x > 134 && x < 186) return L[0]; if (y === 101) return O[2]; return lado ? c_qT(V, x < 133 ? 3.4 : 1.9, x, y) : c_qT(L, 3 - (x - 126) / 40, x, y); });
    c_qLlena(R, 136, 91, 184, 96, (x, y) => ((x < 138 || x > 182) && y === 91 ? null : c_qT(c_Q.seda, 3.8 - (y - 91) * 0.4 - (x - 136) / 34 + ((x - 160) % 12 === 0 ? -1 : 0), x, y)));
    c_qArbolLuz(R, 64, 114, 58); c_qArbolLuz(R, 256, 114, 58); c_qPebetero(R, 104, 118, 1); c_qPebetero(R, 216, 118, 1);
    // las tinajas de los lados
    for (const [x, y] of [[12, 140], [306, 138]]) { c_qSombra(R, x, y, 14, 4, 0.8); const F = [6, 6, 5, 5, 7, 9, 11, 12, 13, 13, 13, 13, 12, 12, 11, 10, 10, 9, 8, 7, 7, 6]; F.forEach((w, i) => { for (let q = -w; q <= w; q++) R.pset(x + q, y - 22 + i, Math.abs(q) === w ? C.k : c_qT(c_Q.barro, 3.6 - (q + w) / w * 1.5 - (i === 8 || i === 13 ? 1.2 : 0) + (i > 8 && i < 13 && (Math.abs(q % 6) + Math.abs(i - 10.5)) < 2.5 ? 1 : 0) + (i < 1 ? 1 : 0), x + q, y - 22 + i)); }); }
  }));
  c_qSeda(R, 0, 30, 16, 112, t, c_Q.roja, 1.2); c_qSeda(R, 289, 319, 60, 112, t, c_Q.roja, 3.3);
  for (const x of [64, 256]) { c_qLuz(R, x, 78, 62, 56, [255, 176, 90], 0.5 + Math.sin(t * 6.3 + x) * 0.03, [0, 16, 272, 142]); [[-15, 35], [15, 35], [-11, 21], [11, 21], [-7, 6], [7, 6], [0, -4]].forEach(([a, b], i) => c_qLlama(R, x + a, Math.round(114 - 58 * [0.36, 0.36, 0.61, 0.61, 0.86, 0.86, 1][i] - 2 - (i === 6 ? 1 : 0) + b * 0), t, i + x, i === 6 ? 2 : 1)); }
  c_qHumo(R, 104, 99, t, { alto: 60, deriva: 8, ancho: 3, n: 16 }); c_qHumo(R, 216, 99, t, { alto: 60, deriva: -8, ancho: 3, n: 16, k: 2 });
  for (let k = 0; k < 12; k++) { const x = 60 + h(k, 5) * 200, y = 20 + ((h(k, 6) * 100 - t * 3 + 300) % 100); if (Math.sin(t * 1.4 + k * 2) > 0.1) R.pset(Math.round(x + Math.sin(t + k) * 3), Math.round(y), c_Q.oro[4]); }
  c_qMesaRemedios(R, t);
}

const c_qTIERRA = { noche: c_qRampa('#171126', '#281c36', '#423044', '#66484c', '#926a54', '#c89a66'), dia: c_qRampa('#5a3e2c', '#7c583a', '#a2784a', '#c69a62', '#e2bc82', '#f6dcaa') };

const c_qAZUL = c_qRampa('#3a86c8', '#4e9ad6', '#68aee0', '#88c2e8', '#aed6ec', '#d2e6e4', '#ecead0');

// pega un búfer con huecos (0 = transparente) sobre la pantalla
const c_qPega = (R, f, y0 = 0, y1 = 179) => { const B = R.buf, N = hex('#0c0812'); for (let i = y0 * 320; i < (y1 + 1) * 320; i++) { const v = f[i], a = v >>> 24; if (a === 255) B[i] = v; else if (a) B[i] = u_mezcla(B[i], N, a / 200); } };

// un estandarte alto que ondea: paño negro o rojo con su voluta simétrica (sin letras)
function c_qEstandarte(R, x, y, alto, t, k = 0, g = c_Q.laca, w = 9) {
  R.linea(x, y, x, y - alto, c_Q.madera[4]); R.linea(x + 1, y, x + 1, y - alto, c_Q.madera[1]); R.rect(x - 1, y - alto - 2, x + 2, y - alto - 1, c_Q.oro[4]); R.linea(x - 1, y - alto + 2, x + w + 2, y - alto + 2, c_Q.madera[4]);
  const L = Math.round(alto * 0.62); for (let j = 0; j < L; j++) for (let i = 0; i < w; i++) { const d = Math.round(Math.sin(t * 3 + j * 0.28 + k) * (j / L) * 2.4), p = Math.sin(i * 0.9 + t * 2 + j * 0.2 + k), bo = i === 0 || i === w - 1 || j > L - 3; R.pset(x + 2 + i + d, y - alto + 3 + j, bo ? c_Q.oro[p > 0 ? 3 : 2] : c_qT(g, 2 + p * 0.8, i, j)); if (!bo && j % 9 > 2 && j % 9 < 7 && Math.abs(i - (w - 1) / 2) + Math.abs(j % 9 - 4.5) < 2.2) R.pset(x + 2 + i + d, y - alto + 3 + j, c_Q.oro[3]); }
}

// un carro de dos ruedas tirado por un buey, con tierra; anda hacia dir
function c_qCarro(R, x, y, t, dir = 1, noche = true) {
  x = Math.round(x); const P = (i, j, c) => R.pset(x + dir * i, y + j, c), M = c_Q.madera, N = noche ? c_qRampa('#2a1c22', '#4a3230', '#6e4a3c', '#94684e') : c_qRampa('#26181a', '#422a24', '#5e3e30', '#7e5844'), f = Math.floor(t * 5) % 2;
  for (let i = -17; i <= 24; i++) if (Math.abs(i) < 40) P(i, 1, u_mezcla(R.pget(x + dir * i, y + 1), C.k, 0.45));
  for (let j = 0; j < 7; j++) for (let i = -15; i <= 3; i++) P(i, -8 - j + (j > 3 ? Math.round(Math.abs(i + 6) * 0.3) : 0), j < 3 ? (i % 4 === 0 ? M[1] : M[j === 2 ? 5 : 3]) : c_qT(c_qTIERRA[noche ? 'noche' : 'dia'], 3.5 - (i + 15) / 10 + (h(i, j) - 0.5), i + 20, j));
  R.disco(x + dir * -6 + 0.5, y - 5 + 0.5, 6, (a, b, d) => (d > 0.72 ? M[1] : d > 0.55 ? M[4] : null) ?? R.pget(a, b)); for (let k = 0; k < 6; k++) { const a = dir * t * 1.6 + k * Math.PI / 3; R.linea(x - dir * 6, y - 5, x - dir * 6 + Math.cos(a) * 4.4, y - 5 + Math.sin(a) * 4.4, M[4]); } R.pset(x - dir * 6, y - 5, c_Q.oro[4]);
  R.linea(x + dir * 3, y - 8, x + dir * 12, y - 9, M[4]);
  // el buey: cuerpo, joroba, cabeza baja, cuernos, rabo y patas
  for (let j = 0; j < 7; j++) for (let i = 9; i <= 21; i++) { if ((j === 0 && (i < 11 || i > 19)) || (j === 6 && (i < 10 || i > 20))) continue; P(i, -11 + j, c_qT(N, 2.9 - j * 0.36 + (h(i, j, 7) - 0.5) * 0.4, x + i, y + j)); }
  for (const [i, k] of [[10, 0], [12, 1], [18, 1], [20, 0]]) { const s = f === k ? 1 : 0; for (let j = -4; j <= 0; j++) P(i + (j > -2 ? s : 0), j, j === 0 ? C.k : N[k ? 1 : 2]); }
  for (let j = 0; j < 5; j++) for (let i = 21; i <= 25 - (j > 3 ? 0 : 1); i++) P(i, -11 + j + f * 0, c_qT(N, 2.7 - j * 0.3, i, j)); P(24, -10, C.k); P(25, -8, N[0]); P(22, -12, c_Q.seda[4]); P(23, -13, c_Q.seda[4]); P(20, -12, c_Q.seda[3]); P(8, -10 + (Math.floor(t * 2) % 2), N[1]); P(8, -9, N[1]); P(8, -8, N[0]);
}

function c_qObras(R, t, o) {
  const noche = (o.hora ?? 'noche') !== 'dia', H = noche ? 'noche' : 'dia', G = c_qTIERRA[H], cr = c_qLim(o.crece ?? 0.85), kc = Math.round(cr * 48), alto = 30 + kc / 48 * 54, hasta = alto / 84, topw = 124 - 92 * hasta, CX = 148, BA = 132, HW = 124;
  // el cielo de la hora: la luna (o el sol) y las nubes de tres tonos a tres velocidades
  R.copiar(c_qFijo(R, 'q-obcielo' + H, () => {
    c_qCielo(R, 0, 0, 319, 130, noche ? c_Q.noche : c_qAZUL, noche ? 0.008 : 0);
    if (noche) { c_qLuz(R, 246, 32, 34, 30, [170, 180, 255], 0.5); R.disco(246, 32, 9, (x, y, d) => (d > 0.86 ? hex('#c8c0d8') : h(x >> 1, y >> 1, 131) > 0.78 ? hex('#d8d0dc') : hex('#f6f0e4'))); } else { c_qLlena(R, 200, 0, 292, 80, (x, y) => { const d = Math.hypot(x - 246, (y - 32) * 1.1) / 44, q = Math.floor((1 - d) * 5 + c_qB4[(y & 3) * 4 + (x & 3)]) / 5; return q <= 0 ? null : u_mezcla(R.pget(x, y), hex('#fff6d0'), Math.min(0.7, q * 0.62)); }); R.disco(246, 32, 9, (x, y, d) => (d > 0.85 ? hex('#ffe490') : hex('#fff8d0'))); }
  }));
  const NB = noche ? [[hex('#8c6a92'), hex('#5c4880'), hex('#352e62')], [hex('#c88484'), hex('#8a5a7c'), hex('#54406e')], [hex('#eeb088'), hex('#ba7478'), hex('#74507a')]] : [[hex('#ffffff'), hex('#dceaf2'), hex('#aecce2')], [hex('#fffdf2'), hex('#e6eef0'), hex('#bcd2e0')], [hex('#fff8e2'), hex('#eee8dc'), hex('#cccfd2')]];
  for (let k = 0; k < 8; k++) { const f = k % 3, x = ((h(k, 141) * 440 + t * (1.4 + f * 1.7)) % 440) - 60, y = 34 + f * 19 + h(k, 142) * 12; c_qNube(R, x, y, 26 + h(k, 143) * 22, 5 + f * 1.6 + h(k, 144) * 2, k + 20, NB[f]); }
  if (!noche) for (let k = 0; k < 6; k++) { const x = (40 + k * 9 + t * 11) % 360 - 20, y = 50 + Math.sin(k * 2.2 + t * 0.6) * 5 + (k % 2) * 5, a = Math.floor(t * 6 + k) % 2; R.pset(x | 0, y | 0, C.k); for (const d of [-1, 1]) { R.pset((x | 0) + d, (y | 0) - a, C.k); R.pset((x | 0) + 2 * d, (y | 0) - (a ? 2 : 0), C.k); } }
  c_qPega(R, c_qFijo(R, 'q-obras' + H + kc, () => {
    R.llenar(0);
    // las montañas de detrás (dos filas, con sus barrancos) y la llanura
    const M1 = noche ? c_qRampa('#2c2656', '#3a3064', '#4c3c72', '#66507e') : c_qRampa('#6a92a8', '#7ea4b2', '#96b6ba', '#b2cac4'), M2 = noche ? c_qRampa('#1e1a40', '#2a2250', '#382c5a', '#4c3a62') : c_qRampa('#5a7c70', '#6e9076', '#88a680', '#a6bc90');
    for (const [g, b, a, k, f] of [[M1, 92, 20, 1, 0.024], [M2, 108, 17, 6, 0.037]]) for (let x = 0; x < 320; x++) { const al = (yy) => b - (Math.abs(Math.sin(yy * f + k)) * a + Math.abs(Math.sin(yy * f * 2.7 + k * 2)) * a * 0.4 + h(yy >> 1, k, 145) * 1.6), y0 = al(x), sube = al(x + 3) < y0; for (let y = Math.round(y0); y < 134; y++) R.pset(x, y, c_qT(g, (y - y0 < 1 ? 3 : sube ? 2.2 : 1) + (((x + ((y - y0) >> 1) * (sube ? -1 : 1) + 400) % 9) < 2 ? 0.7 : 0) - (y - y0) * 0.02 + (y > b ? 0.5 : 0), x, y)); }
    c_qLlena(R, 0, 122, 319, 179, (x, y) => { const p = (y - 118) / 61, s = Math.sin(x * 0.03 + y * 0.14) + Math.sin(x * 0.011 - y * 0.2); return c_qT(G, 2.1 + s * 0.42 + (h(x >> 2, y >> 1, 146) - 0.5) * 0.9 + (h(x, y, 147) - 0.5) * 0.6 - (noche ? p * 0.55 : -p * 0.35), x, y); });
    c_qSombra(R, CX, BA + 2, HW + 6, 7, 0.55); c_qPiramide(R, CX, BA, HW, 32, 84, G, { pasos: 7, n: 6, hasta });
    // la carretera de primer término: rodadas, piedras, matas, tablones y charcos de luz
    c_qLlena(R, 0, 150, 319, 172, (x, y) => { const m = Math.abs(((y + Math.sin(x * 0.02) * 2) % 9) - 4); return m < 1 ? c_qT(G, 1.2 + (h(x >> 2, y, 148) - 0.5), x, y) : m < 2 && h(x >> 1, y, 149) > 0.4 ? c_qT(G, 3.4, x, y) : null; });
    for (let k = 0; k < 60; k++) { const x = Math.round(h(k, 151) * 319), y = Math.round(140 + h(k, 152) * 39), s = y > 160 ? 2 : 1; for (let i = -s; i <= s; i++) { R.pset(x + i, y, G[1]); R.pset(x + i, y - 1, G[i < 0 ? 5 : 3]); } if (s > 1) { R.pset(x - 1, y - 2, G[5]); R.pset(x, y - 2, G[4]); } R.pset(x + s + 1, y + 1, G[0]); }
    // chozas de paja y barro, a la izquierda y a la derecha
    for (const [x, y, w] of [[18, 139, 15], [52, 134, 11], [292, 137, 14]]) { c_qSombra(R, x + 3, y, w + 4, 3, 0.7); c_qLlena(R, x - w + 3, y - 9, x + w - 3, y, (a, b) => (Math.abs(a - x) < 3 && b > y - 8 ? (noche ? C.antorcha : G[0]) : c_qT(G, a < x ? 3.8 : 2.4, a, b) )); for (let j = 0; j < 10; j++) { const m = w + 1 - j * (w / 11); for (let i = -m; i <= m; i++) R.pset(x + i, y - 8 - j, c_qT(c_Q.bambu, (noche ? 1.2 : 3) + ((Math.round(i) + j * 3 + 60) % 4 < 2 ? 0.6 : -0.5) - i / w * 0.8 - (j === 0 ? 1 : 0), x + i, y - j)); } }
    // el andamio de bambú con sus plataformas
    const B = noche ? c_qRampa('#38261e', '#5c402a', '#8a643c', '#b88c54') : c_Q.bambu;
    for (const x of [224, 240, 256, 270]) { R.linea(x, 140, x - 3, 80, B[3]); R.linea(x + 1, 140, x - 2, 80, B[0]); } for (let j = 0; j < 4; j++) { const y = 88 + j * 14; R.linea(218, y, 274, y, B[3]); R.linea(218, y + 1, 274, y + 1, B[1]); R.linea(218, y + 2, 274, y + 2, B[0]); if (j < 3) { R.linea(224 + (j % 2) * 16, y + 3, 240 + (j % 2) * 16, y + 14, B[1]); R.linea(256, y + 14, 270, y + 3, B[1]); } } R.linea(222, 80, 208, 72, B[3]); R.linea(222, 81, 208, 73, B[1]); R.linea(222, 80, 238, 86, B[1]); R.disco(209, 73.5, 2, B[3]);
    // los montones de tierra con sus tablones
    for (const [x, y, w, a] of [[96, 146, 20, 11], [190, 145, 15, 8], [306, 152, 20, 12]]) { c_qSombra(R, x, y, w + 3, 3, 0.6); for (let i = -w; i <= w; i++) { const tp = a * (1 - (i / w) ** 2) + (h(i, x) - 0.5) * 1.5; for (let j = 0; j < tp; j++) R.pset(x + i, y - j, c_qT(G, (i < -w * 0.1 ? 3.7 : 2) + (h(x + i, j, 153) - 0.5) * 1.3 + (j > tp - 2 ? 0.8 : 0), x + i, y - j)); } }
  }));
  const zz = c_qZigzag(CX, BA, HW, 32, 84, 6), zig = (u) => zz(u * hasta);
  // la gente diminuta que sube y baja por las rampas (de día) o sus luces (de noche, cientos)
  if (noche) { c_qLuces(R, zig, t, 200, { vel: 0.011, grande: true }); for (let k = 0; k < 90; k++) { const x = h(k, 161) * 320, y = 124 + h(k, 162) * 9; R.pset(x | 0, y | 0, h(k, Math.floor(t * 4 + h(k, 1) * 5), 163) > 0.35 ? C.antorchaL : C.antorcha); } }
  for (let k = 0; k < (noche ? 60 : 130); k++) { const s = k % 2 ? 1 : -1, u = ((k + h(k, 164) * 0.6) / (noche ? 60 : 130) + s * t * 0.011 + 10) % 1, [x, y] = zig(u), X = Math.round(x), Y = Math.round(y), c = [hex('#8a4a3a'), hex('#5a6a7a'), hex('#e0d0b0'), hex('#4a4238')][k % 4], b = Math.floor(t * 6 + k) % 2; R.pset(X, Y - 1 - b * 0, noche ? c_Q.laca[1] : C.k); R.pset(X, Y - 2, noche ? u_mezcla(c, C.k, 0.4) : c); R.pset(X, Y - 3, noche ? hex('#6a4a44') : hex('#d8a078')); if (s > 0) { R.pset(X - 1, Y - 3, C.bambu); R.pset(X - 1, Y - 2, C.loessS); } }
  // la cima: los que apisonan, con polvo; la garrucha que sube un cesto
  const yc = Math.round(BA - alto); for (let k = 0; k < 6; k++) { const x = CX - topw * 0.7 + k * topw * 0.28, g = Math.floor(t * 2.4 + k * 0.5) % 2; for (let j = 1; j < 4; j++) R.pset(Math.round(x), yc - j - g, j === 3 ? hex('#d8a078') : noche ? hex('#5a3a3a') : hex('#8a4a3a')); R.linea(Math.round(x) + 2, yc - 1 - g * 2, Math.round(x) + 2, yc - 4 - g * 2, C.bambu); }
  { const u = (t * 0.16) % 1, y = 122 - 44 * Math.min(1, u * 1.5), B = noche ? hex('#a87c50') : hex('#6a4a2c'); R.linea(208, 74, 208, y, B); R.rect(205, y, 211, y + 4, C.k); R.rect(206, y, 210, y + 3, C.loessS); R.rect(206, y - 1, 210, y - 1, C.loess); }
  for (let j = 0; j < 3; j++) { const x = 226 + ((t * 5 + j * 19) % 40), y = 101 + j * 14 - 15; c_qGente(R, x, y, t, { anda: true, k: j, ropa: noche ? hex('#6a4440') : hex('#a0503c'), piel: noche ? hex('#a87458') : undefined, carga: j % 2 ? 'saco' : null }); }
  // el explanado: filas de cestas en los dos sentidos, la cuadrilla del pisón y el carro de bueyes
  const piel = noche ? hex('#a87458') : hex('#d8a078'), R4 = noche ? ['#6a4440', '#48506a', '#7a6450', '#54404a'] : ['#a0503c', '#5a7088', '#c8b088', '#6a5848'];
  for (let k = 0; k < 9; k++) { const x = ((k * 41 + t * 8) % 369) - 24; c_qGente(R, x, 143 - (k % 3), t, { anda: true, carga: k % 3 === 2 && noche ? 'antorcha' : 'cestas', k, piel, ropa: hex(R4[k % 4]) }); }
  { const g = (t % 1.7) / 1.7, y = g < 0.62 ? Math.sin(g / 0.62 * Math.PI / 2) * 11 : g < 0.72 ? 11 * (1 - (g - 0.62) / 0.1) : 0, X = 152, Y = 149; for (const [i, j] of [[-15, -2], [15, -2], [-11, 3], [11, 3]]) { if (j < 0) { R.linea(X + i, Y + j - 5, X, Y - 6 - y, C.bambu); c_qGente(R, X + i, Y + j, t, { dir: i < 0 ? 1 : -1, piel, ropa: hex(R4[(i + 16) % 4]) }); } } c_qLlena(R, X - 5, Math.round(Y - 6 - y), X + 5, Math.round(Y - y), (a, b) => (b === Math.round(Y - 6 - y) ? c_Q.piedra[noche ? 4 : 5] : c_qT(c_Q.piedra, (noche ? 2.6 : 3.6) - (a - X + 5) * 0.2, a, b))); for (const i of [-11, 11]) { R.linea(X + i, Y - 2, X, Y - 5 - y, C.bambu); c_qGente(R, X + i, Y + 3, t, { dir: i < 0 ? 1 : -1, piel, ropa: hex(R4[(i + 13) % 4]) }); } if (g > 0.7) for (let k = 0; k < 14; k++) { const u = (g - 0.7) / 0.3, a = k / 14 * Math.PI; if (c_qB4[k] > u) R.pset(Math.round(X + Math.cos(a) * (6 + u * 12)), Math.round(Y + 1 - Math.sin(a) * u * 6), c_qTIERRA[H][4]); } }
  c_qCarro(R, 350 - ((t * 9 + 120) % 400), 156, t, -1, noche);
  c_qEstandarte(R, 38, 144, 46, t, 0, c_Q.laca, 9); c_qEstandarte(R, 72, 141, 36, t, 2, c_Q.roja, 7); c_qEstandarte(R, 282, 146, 44, t, 4, c_Q.laca, 9);
  // las hogueras de la noche, con su luz sobre la tierra
  if (noche) for (const [x, y, k] of [[34, 149, 1], [214, 148, 2], [118, 150, 3]]) { c_qLuz(R, x, y - 2, 34, 17, [255, 160, 80], 0.62 + Math.sin(t * 8 + k) * 0.05); for (let i = -4; i <= 4; i++) R.pset(x + i, y, i % 2 ? c_Q.madera[1] : c_Q.madera[3]); c_qLlama(R, x, y - 1, t, k, 2); c_qHumo(R, x, y - 10, t, { alto: 26, n: 7, ancho: 1.8, k, c: [hex('#8a7088'), hex('#54466a')] }); }
  else for (const [x, y, k] of [[20, 120, 1], [292, 118, 2]]) c_qHumo(R, x, y, t, { alto: 34, n: 10, ancho: 2.6, k, fuerza: 0.9, c: [hex('#f2ebe0'), hex('#a49a94')] });
  return { cima: [CX, yc], pison: [152, 149], colina: { x0: CX - HW, x1: CX + HW, base: BA }, andamio: [246, 88] };
}

// delante de las obras: un montón de cestas y herramientas a la izquierda, y un poste con su farol de bronce a la derecha
function c_qObrasDelante(R, t, o) {
  const noche = (o.hora ?? 'noche') !== 'dia', B = noche ? c_qRampa('#38261e', '#5c402a', '#8a643c', '#b88c54', '#d8b070') : c_Q.bambu, G = c_qTIERRA[noche ? 'noche' : 'dia'];
  c_qSombra(R, 14, 177, 26, 4, 0.7);
  for (const [x, y, w] of [[8, 177, 10], [25, 178, 8], [13, 166, 8]]) { for (let j = 0; j < 10; j++) { const m = w - 2 + j * 0.22; for (let i = -m; i <= m; i++) R.pset(x + i, y - j, Math.abs(i) > m - 1 ? C.k : c_qT(B, 2.6 - i / w + ((Math.round(i + 40) + (j >> 1)) % 3 === 0 ? -1.3 : (j % 2 ? 0.4 : 0)), x + i, y - j)); } for (let j = 0; j < 4; j++) for (let i = -w + 1 + j * 2; i <= w - 1 - j * 2; i++) R.pset(x + i, y - 10 - j, c_qT(G, 3.8 - (i + w) / w + (h(i, j, 5) - 0.5), x + i, j)); }
  R.linea(33, 178, 40, 152, B[3]); R.linea(34, 178, 41, 152, B[0]); for (let j = 0; j < 7; j++) for (let i = -3 + (j > 4 ? j - 4 : 0); i <= 3 - (j > 4 ? j - 4 : 0); i++) R.pset(40 + i, 151 - j + 0, c_qT(c_Q.piedra, 3.8 - i * 0.4, i, j));
  c_qSombra(R, 306, 178, 10, 3, 0.7); R.rect(304, 138, 307, 178, C.k); R.rect(305, 138, 305, 178, B[4]); R.rect(306, 138, 306, 178, B[1]); R.rect(297, 138, 312, 139, B[3]); R.rect(297, 140, 312, 140, C.k);
  c_qLuz(R, 298, 150, 26, 24, [255, 180, 90], (noche ? 0.55 : 0.12) + Math.sin(t * 6) * 0.03); R.linea(298, 141, 298, 144, c_Q.oro[3]); c_qLlena(R, 293, 145, 303, 155, (x, y) => (y === 145 || y === 155 ? c_Q.oro[4] : (x - 293) % 5 === 0 ? c_Q.oro[2] : c_qT(c_qRampa.f ?? (c_qRampa.f = c_qRampa('#c0601c', '#f09a3a', '#ffd070', '#fff4c8')), 2.8 - Math.abs(x - 298) * 0.35 + Math.sin(t * 9) * 0.3, x, y)));
}

const c_qTRAJE = [['#c03a34', '#4a9a6a', '#5a6ad0'], ['#4a9a6a', '#8a4ab0', '#d0503a'], ['#5a6ad0', '#d0a03a', '#4a9a6a'], ['#8a4ab0', '#c03a34', '#e0d0b0']];

// un guerrero en obras (x, y: los pies; unos 30 px). o.etapa: 0 piernas y faldón; 1 y el tronco hueco; 2 y los brazos, sin
// cabeza; 3 entero, de barro; o.color 0–1: hasta dónde le ha subido la pintura (de abajo arriba); o.k: moño, bigote y traje
export function c_qBarro(R, x, y, o = {}) {
  const e = o.etapa ?? 3, k = o.k ?? 0, q = o.color ?? 0, TR = c_qTRAJE[k % 4].map((c) => { const a = hex(c); return [u_mezcla(a, C.k, 0.6), u_mezcla(a, C.k, 0.38), u_mezcla(a, C.k, 0.14), a, u_mezcla(a, 0xffffffff, 0.28), u_mezcla(a, 0xffffffff, 0.5)]; }), PIEL = c_qRampa('#7a4a38', '#a86a4e', '#d09470', '#ecb890', '#fcd4ae', '#ffe8cc'), NEG = c_qRampa('#120c14', '#1c141c', '#2a2028', '#3c3038', '#54464e', '#6c5c64'), top = 31;
  const S = new Map(), pon = (i, j, v, m) => S.set(i + ',' + j, [v, m]), bl = (x0, y0, x1, y1, m, v = 0) => { for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++) pon(i, j, 3.5 - (i - x0) / Math.max(1, x1 - x0) * 1.9 + v, m); };
  // el plinto y las botas, las piernas y el faldón, que se abre hacia abajo
  bl(-7, 0, 7, 1, 'p', 0.2); bl(-4, 2, -1, 3, 'n'); bl(1, 2, 4, 3, 'n', -0.4); bl(-4, 4, -2, 7, 'a'); bl(2, 4, 4, 7, 'a', -0.7); bl(-6, 7, 6, 8, 'r', -0.7); bl(-5, 9, 5, 10, 'r'); bl(-4, 11, 4, 13, 'r'); for (const i of [-4, 0, 4]) for (let j = 7; j <= 10; j++) pon(i, j, 1.6, 'r');
  if (e >= 1) { // la coraza de placas con sus remaches, que se estrecha en la cintura, y el pañuelo del cuello
    bl(-4, 13, 4, 21, 'c'); for (let j = 13; j <= 21; j++) for (let i = -4; i <= 4; i++) { if ((j - 13) % 3 === 0) pon(i, j, 1.5, 'c'); else if ((i + 4) % 4 === 1 && (j - 13) % 3 === 2) pon(i, j, 4.6, 'b'); } bl(-4, 13, 4, 13, 'r', -1.6); if (e === 1) { for (let i = -3; i <= 3; i++) pon(i, 21, 0.2, 'p'); bl(-4, 22, 4, 22, 'c', 1.2); } }
  if (e >= 2) { // los brazos caídos, con el hombro redondo, el pliegue del codo y el puño
    bl(-5, 21, -5, 21, 'r', 0.8); bl(5, 21, 5, 21, 'r', -0.6); bl(-7, 15, -5, 20, 'r', 0.4); bl(5, 15, 7, 20, 'r', -0.9); bl(-7, 13, -5, 14, 'm'); bl(5, 13, 7, 14, 'm', -0.6); for (const a of [-7, 5]) for (let i = a; i < a + 3; i++) pon(i, 17, 1.2, 'r'); if (e === 2) { bl(-1, 22, 1, 22, 'p', -3); bl(-3, 21, 3, 21, 'a', 0.6); } }
  if (e >= 3) { // el cuello con su pañuelo, la cara serena, el pelo peinado a surcos y el moño ladeado con su cinta
    bl(-3, 21, 3, 21, 'a'); bl(-1, 22, 1, 22, 'm', -1); bl(-3, 23, 3, 27, 'm', 0.4); pon(-3, 23, 1.6, 'm'); pon(3, 23, 1.2, 'm'); bl(-4, 27, 4, 29, 'n', -0.9); bl(-3, 30, 3, 30, 'n', -0.6); for (const i of [-2, 0, 2]) { pon(i, 29, 0.6, 'n'); pon(i, 30, 0.6, 'n'); } bl(-4, 24, -4, 27, 'n', -1.6); bl(4, 25, 4, 27, 'n', -1.2); const mo = [1, -2, 0, 2][k % 4]; bl(mo - 1, 31, mo + 1, 32, 'n', 0.1); pon(mo, 33, 2, 'n'); pon(mo - 1, 31, 4.6, 't'); pon(mo, 31, 4, 't'); pon(mo + 1, 31, 3, 't');
    for (const i of [-2, 1]) pon(i, 26, 0, 'o'); pon(0, 25, 2, 'm'); if (k % 2) { pon(-1, 24, 0.6, 'n'); pon(0, 24, 0.9, 'n'); pon(1, 24, 0.6, 'n'); } else pon(0, 23, 1.2, 'm'); }
  c_qSombra(R, x + 2, y, 11, 3, 0.7);
  for (const key of S.keys()) { const [i, j] = key.split(',').map(Number); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!S.has((i + a) + ',' + (j + b))) R.pset(x + i + a, y - j - b, C.k); }
  for (const [key, [v, m]] of S) { const [i, j] = key.split(',').map(Number), pint = q > 0 && j < q * (top + 3) + Math.sin(i * 1.7) * 1.2 && m !== 'p', g = m === 'o' ? NEG : !pint ? c_Q.barro : m === 'm' ? PIEL : m === 'n' ? NEG : m === 'c' ? TR[0] : m === 'r' ? TR[1] : m === 'a' ? TR[2] : m === 't' ? TR[0] : m === 'b' ? c_Q.seda : c_Q.barro; R.pset(x + i, y - j, m === 'o' ? (pint ? C.k : c_Q.barro[0]) : c_qT(g, v + (pint || m === 'p' ? 0 : (h(i + x, j, 171) - 0.5) * 0.8), x + i, y - j)); }
}

// un artesano del taller (19 px, con contorno): o.hace 'pinta' | 'alisa' | 'amasa'; o.dir; o.ropa
function c_qArtesano(R, x, y, t, o = {}) {
  const d = o.dir ?? 1, r = hex(o.ropa ?? '#6a7a8a'), rS = u_mezcla(r, C.k, 0.3), rL = u_mezcla(r, 0xffffffff, 0.22), P = hex('#e0a87c'), PS = hex('#b87c58'), K = C.k, H2 = hex('#2a2028'), b = Math.sin(t * (o.vel ?? 3) + x) * 2, resp = Math.sin(t * 2 + x) > 0.6 ? 1 : 0, q = (i, j, c) => R.pset(x + d * i, y - j, c), bl = (x0, y0, x1, y1, c) => { for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++) q(i, j, c); };
  c_qSombra(R, x, y, 8, 2, 0.6); bl(-4, 0, 4, 9, K); bl(-3, 1, -1, 3, hex('#5a4a40')); bl(1, 1, 3, 3, hex('#5a4a40')); q(0, 1, K); q(0, 2, K); bl(-3, 0, -1, 0, K); bl(-3, 3, 3, 9, r); bl(-3, 3, -2, 9, rS); bl(2, 4, 2, 8, rL); bl(-3, 5, 3, 5, hex('#c8a060'));
  const c = 10 + resp; bl(-4, c, 5, c + 7, K); bl(-3, c, 4, c + 5, P); bl(-3, c + 2, -3, c + 5, H2); bl(-3, c + 6, 4, c + 7, H2); bl(-3, c + 5, 0, c + 5, H2); q(-1, c + 2, PS); q(3, c + 3, K); q(1, c + 3, K); q(2, c + 1, PS); bl(-2, c + 8, 0, c + 10, K); q(-1, c + 8, H2); q(-1, c + 9, hex('#c84a3a'));
  const mx = 7 + Math.round(o.hace === 'amasa' ? 0 : b * 0.5), my = 8 + Math.round(b) + (o.alto ?? 0); R.linea(x + d * 2, y - 8, x + d * mx, y - my, K); R.linea(x + d * 2, y - 7, x + d * mx, y - my + 1, rS); R.linea(x + d * 2, y - 9, x + d * mx, y - my - 1, r); q(mx, my, P); q(mx + 1, my, P); if (o.hace !== 'amasa') { q(mx + 2, my + 1, C.bambu); q(mx + 3, my + 1, C.bambu); q(mx + 4, my + 1, o.hace === 'pinta' ? hex(o.tinta ?? '#d0503a') : c_Q.madera[4]); }
}

const c_qHORNOS = [[250, 134, 24], [302, 128, 19]];

function c_qTaller(R, t, o) {
  const noche = o.hora === 'noche', G = c_qTIERRA[noche ? 'noche' : 'dia'];
  R.copiar(c_qFijo(R, 'q-tcielo' + noche, () => { c_qCielo(R, 0, 0, 319, 110, noche ? c_Q.noche : c_qAZUL, noche ? 0.008 : 0); }));
  const NB = noche ? [hex('#c88484'), hex('#8a5a7c'), hex('#54406e')] : [hex('#fffdf2'), hex('#e2ecf0'), hex('#b8d0e0')];
  for (let k = 0; k < 6; k++) c_qNube(R, ((h(k, 181) * 400 + t * (1.5 + k % 3 * 1.6)) % 400) - 50, 36 + (k % 3) * 13, 24 + h(k, 182) * 18, 5 + (k % 3), k + 40, NB);
  c_qPega(R, c_qFijo(R, 'q-taller' + noche, () => {
    R.llenar(0);
    const M1 = noche ? c_qRampa('#2c2656', '#3a3064', '#4c3c72', '#66507e') : c_qRampa('#6a92a8', '#7ea4b2', '#96b6ba', '#b2cac4');
    for (let x = 0; x < 320; x++) { const a = (q) => 84 - Math.abs(Math.sin(q * 0.03 + 2)) * 15 - Math.abs(Math.sin(q * 0.08)) * 5, y0 = a(x), s = a(x + 3) < y0; for (let y = Math.round(y0); y < 100; y++) R.pset(x, y, c_qT(M1, (s ? 2.3 : 1.1) + ((x + y) % 7 < 2 ? 0.5 : 0) + (y - y0) * 0.03, x, y)); }
    c_qLlena(R, 0, 92, 319, 179, (x, y) => c_qT(G, 2.7 - (y > 150 ? (y - 150) * 0.012 : 0) + Math.sin(x * 0.04 + y * 0.17) * 0.35 + (h(x >> 2, y >> 1, 183) - 0.5) * 0.9 + (h(x, y, 184) - 0.5) * 0.6, x, y));
    c_qPiramide(R, 196, 96, 62, 16, 40, noche ? G : c_qRampa('#8a705e', '#a0846a', '#b89a78', '#ceb48e', '#e2cca6', '#f2e2c4'), { pasos: 7, n: 5 });
    // el cobertizo: postes, viga y alero de paja por el que entra la luz a rayas
    c_qLlena(R, 0, 0, 218, 27, (x, y) => { const fin = 22 + Math.round(h(x, 1, 185) * 4) + (x > 208 ? -(x - 208) * 2 : 0); return y > fin ? null : c_qT(c_Q.madera, 1.4 + ((x + y * 2) % 7 < 2 ? 0.7 : 0) + (h(x >> 1, y >> 2, 186) - 0.5) * 0.6 + (y > fin - 4 ? 1.6 : 0), x, y); });
    c_qLlena(R, 0, 28, 212, 33, (x, y) => c_qT(c_Q.madera, y === 28 ? 0.6 : 3.6 - (y - 29) * 0.6 + (h(x >> 3, y, 187) - 0.5) * 0.7, x, y)); for (const x of [6, 106, 206]) { c_qLlena(R, x - 3, 30, x + 3, 126, (a, b) => (Math.abs(a - x) === 3 ? C.k : c_qT(c_Q.madera, 3.7 - (a - x + 3) * 0.45 + (h(a, b >> 3, 188) - 0.5) * 0.6, a, b))); for (let k = 0; k < 14; k++) for (const d of [-1, 1]) { R.pset(x + d * (3 + k), 47 - k, c_Q.madera[4]); R.pset(x + d * (3 + k), 48 - k, c_Q.madera[1]); } R.rect(x - 5, 124, x + 5, 127, c_Q.piedra[2]); R.rect(x - 5, 124, x + 5, 124, c_Q.piedra[4]); }
    // el bastidor de los moldes: cabezas a medio cocer, manos y tiras de placas
    c_qLlena(R, 14, 62, 98, 118, (x, y) => ((y - 62) % 19 < 2 ? c_Q.madera[(y - 62) % 19 ? 1 : 5] : x < 16 || x > 96 ? c_Q.madera[3] : null)); for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) { const x = 23 + i * 13, y = 80 + j * 19, q = (i + j * 2) % 4; c_qSombra(R, x, y, 5, 1.5, 0.6); if (q < 3) { for (let b = 0; b < 8; b++) for (let a = -3; a <= 3; a++) if (!((b === 0 || b === 7) && Math.abs(a) === 3)) R.pset(x + a, y - b, c_qT(c_Q.barro, 3.6 - (a + 3) * 0.33 - (b > 5 ? 1.1 : 0), a + 9, b)); R.pset(x - 1, y - 4, c_Q.barro[0]); R.pset(x + 2, y - 4, c_Q.barro[0]); R.pset(x, y - 2, c_Q.barro[1]); R.rect(x + q - 2, y - 11, x + q, y - 8, c_Q.barro[1]); R.pset(x + q - 2, y - 11, c_Q.barro[4]); R.pset(x + q - 1, y - 11, c_Q.barro[3]); } else { R.rect(x - 4, y - 6, x + 4, y, c_Q.barro[1]); for (let a = -3; a <= 3; a += 3) for (let b = 1; b < 6; b += 2) R.pset(x + a, y - b, c_Q.barro[4]); R.linea(x - 4, y - 6, x + 4, y - 6, c_Q.barro[4]); } }
    // los hornos: cúpulas de barro con su boca, la chimenea y la leña apilada
    for (const [x, y, w] of c_qHORNOS) { c_qSombra(R, x, y, w + 6, 5, 0.7); for (let j = 0; j < w * 1.55; j++) { const m = j < w * 0.55 ? w : w * Math.sqrt(Math.max(0, 1 - ((j - w * 0.55) / w) ** 2)); for (let i = -Math.floor(m); i <= m; i++) { const lad = (j % 5 === 0) || ((i + (Math.floor(j / 5) % 2) * 5 + 60) % 10 === 0); R.pset(x + i, y - j, Math.abs(i) > m - 1 ? C.k : c_qT(noche ? G : c_Q.barro, 3.5 - (i + m) / m * 1.1 - (lad ? 0.9 : 0) + (h(x + i, j, 189) - 0.5) * 0.6, x + i, y - j)); } } const ty = y - Math.round(w * 1.55); c_qLlena(R, x - 5, ty - 5, x + 5, ty + 3, (a, b) => (Math.abs(a - x) === 5 ? C.k : c_qT(c_Q.barro, 3 - (a - x + 5) * 0.2 - (b < ty - 3 ? 1.6 : 0), a, b))); }
    for (let j = 0; j < 4; j++) for (let i = 0; i < 7 - j; i++) { const x = 266 + i * 6 + j * 3, y = 143 - j * 5; R.disco(x + 0.5, y + 0.5, 3, (a, b, d) => (d > 0.8 ? c_Q.madera[0] : d > 0.4 ? c_Q.madera[4] : c_Q.madera[5])); }
    // la fila del fondo y la de delante, cada figura en su punto de la obra
    [[118, 3, 1], [134, 2, 2], [150, 3, 3], [166, 1, 0], [182, 3, 2]].forEach(([x, e, k]) => c_qBarro(R, x, 126, { etapa: e, k })); 
    c_qSombra(R, 104, 128, 132, 26, 0.5);
    [[36, 0, 0], [84, 2, 1]].forEach(([x, e, k]) => c_qBarro(R, x, 150, { etapa: e, k }));
    for (let k = 0; k < 46; k++) { const x = Math.round(20 + h(k, 193) * 280), y = Math.round(156 + h(k, 194) * 20), q = k % 3; if (q === 0) { R.linea(x, y, x + 5, y + (k % 2 ? 1 : -1), c_Q.bambu[noche ? 1 : 4]); R.pset(x + 2, y + 2, G[1]); } else if (q === 1) { R.rect(x, y, x + 3, y + 1, c_Q.barro[3]); R.rect(x, y - 1, x + 2, y - 1, c_Q.barro[5]); R.rect(x, y + 2, x + 4, y + 2, G[0]); } else { R.rect(x, y, x + 1, y + 1, G[1]); R.rect(x + 6, y + 2, x + 7, y + 3, G[1]); } }
    for (let k = 0; k < 40; k++) { const x = Math.round(h(k, 191) * 319), y = Math.round(150 + h(k, 192) * 28); R.pset(x, y, G[1]); R.pset(x, y - 1, G[5]); R.pset(x + 1, y, G[1]); R.pset(x + 1, y - 1, G[4]); }
    // las pellas de barro, la tinaja de agua y la mesa de los colores
    for (const [x, y, w, a] of [[12, 152, 13, 13], [60, 151, 8, 7]]) { c_qSombra(R, x, y, w + 2, 3, 0.7); for (let i = -w; i <= w; i++) for (let j = 0; j < a * Math.sqrt(1 - (i / w) ** 2); j++) R.pset(x + i, y - j, c_qT(c_Q.barro, 3.5 - (i + w) / w * 1.2 + (h(i >> 1, j >> 1, x) - 0.5), x + i, y - j)); }
    c_qSombra(R, 212, 152, 20, 3, 0.7); c_qLlena(R, 194, 140, 231, 152, (x, y) => (y === 140 ? c_Q.madera[5] : y === 141 ? c_Q.madera[4] : y < 144 ? c_Q.madera[2] : (x > 196 && x < 200) || (x > 225 && x < 229) ? c_Q.madera[x % 4 < 2 ? 3 : 1] : null)); [['#d03a30', 199], ['#4a9a6a', 207], ['#5a6ad0', 215], ['#f0e4cc', 223]].forEach(([c, x]) => { const a = hex(c); R.rect(x - 3, 135, x + 3, 139, C.k); R.rect(x - 2, 136, x + 2, 139, c_Q.barro[3]); R.rect(x - 2, 136, x - 2, 139, c_Q.barro[5]); R.rect(x - 2, 135, x + 2, 135, a); });
  }));
  c_qLuces(R, c_qZigzag(196, 96, 62, 16, 40, 5), t, noche ? 90 : 0, { vel: 0.014 }); if (!noche) for (let k = 0; k < 60; k++) { const [x, y] = c_qZigzag(196, 96, 62, 16, 40, 5)(((k + h(k, 3) * 0.6) / 60 + (k % 2 ? 1 : -1) * t * 0.012 + 10) % 1); R.pset(Math.round(x), Math.round(y) - 1, C.k); R.pset(Math.round(x), Math.round(y) - 2, hex(['#a0503c', '#5a7088', '#f0e0c0'][k % 3])); }
  // los dos guerreros que se están pintando: el color les sube despacio
  const co = o.pinta ?? c_qLim(0.42 + (t % 14) / 28); c_qBarro(R, 132, 150, { k: 0, etapa: 3, color: co }); c_qBarro(R, 178, 150, { k: 2, etapa: 3, color: 1 });
  c_qArtesano(R, 114, 151, t, { hace: 'pinta', dir: 1, ropa: '#8a5a4a', tinta: '#d03a30', alto: Math.round(co * 8) }); c_qArtesano(R, 196, 151, t, { hace: 'pinta', dir: -1, ropa: '#5a7088', tinta: '#f0e4cc', vel: 2.2, alto: 7 }); c_qArtesano(R, 56, 152, t, { hace: 'alisa', dir: -1, ropa: '#c8b088', vel: 4 });
  // la boca de los hornos arde, y el humo se va hacia la izquierda, por debajo del rincón de Atom
  c_qHORNOS.forEach(([x, y, w], k) => { const b = Math.round(w * 0.42); c_qLlena(R, x - b - 1, y - Math.round(b * 1.5) - 1, x + b + 1, y, (a, j) => { const u = (a - x) / (b + 1), v = (y - j) / (b * 1.5 + 1); return u * u + Math.max(0, v - 0.35) ** 2 * 2.3 > 1 ? null : c_qT(c_qRampa.h ?? (c_qRampa.h = c_qRampa('#3a1016', '#a83418', '#f0742a', '#ffc050', '#fff2b0')), 3.6 - v * 3.1 + Math.sin(a * 0.9 + t * 8 + k) * 0.7 + Math.sin(t * 13 + a * 2.1) * 0.4 - Math.abs(u) * 1.4, a, j); }); c_qLuz(R, x, y + 5, 34, 13, [255, 150, 60], 0.5 + Math.sin(t * 9 + k) * 0.06); c_qHumo(R, x, y - Math.round(w * 1.55) - 6, t, { alto: k ? 38 : 52, deriva: k ? -30 : -40, ancho: 5.5, n: 22, k: k * 2, vel: 0.12, fuerza: 0.9, c: noche ? [hex('#a08498'), hex('#5e4e70')] : [hex('#efe6da'), hex('#9a9090')] }); });
  c_qArtesano(R, 238, 146, t, { hace: 'alisa', dir: 1, ropa: '#a0503c', vel: 2, alto: -3 });
  // el polvo que brilla en los rayos de luz del cobertizo
  for (let k = 0; k < 5; k++) for (let j = 0; j < 90; j++) { const x = 24 + k * 40 + j * 0.45, y = 34 + j; if (((Math.round(x) + y) % 4) === 0 && !noche) { const X = Math.round(x), c = R.pget(X, y); R.pset(X, y, u_mezcla(c, hex('#fff0c0'), 0.24 * (1 - j / 95))); R.pset(X + 1, y, u_mezcla(R.pget(X + 1, y), hex('#fff0c0'), 0.16)); } }
  return { guerreros: [[36, 150], [84, 150], [132, 150], [178, 150]], mesa: { x0: 194, x1: 231, y: 140 }, hornos: c_qHORNOS.map(([x, y]) => [x, y]), color: co };
}

// delante del taller: la mesa baja con cuencos de pintura y pinceles (izquierda) y un brazo de barro que se seca (derecha)
function c_qTallerDelante(R, t) {
  const M = c_Q.madera; c_qSombra(R, 18, 179, 26, 4, 0.7); c_qLlena(R, 0, 166, 40, 179, (x, y) => (y < 169 ? c_qT(M, y === 166 ? 5 : 4 - (y - 166) * 0.6 + (h(x >> 3, y, 5) - 0.5), x, y) : y === 169 ? C.k : (x > 33 && x < 38) || x < 3 ? M[x % 4 < 2 ? 3 : 1] : null));
  [['#d03a30', 7], ['#4a9a6a', 19], ['#5a6ad0', 31]].forEach(([c, x], i) => { const a = hex(c); R.rect(x - 5, 158, x + 5, 165, C.k); c_qLlena(R, x - 4, 160, x + 4, 165, (p, q) => c_qT(c_Q.barro, 4 - (p - x + 4) * 0.33, p, q)); R.rect(x - 4, 158, x + 4, 159, a); R.rect(x - 3, 158, x - 1, 158, u_mezcla(a, 0xffffffff, 0.5)); if (i !== 1) { R.linea(x + 1, 158, x + 6, 147, C.bambu); R.linea(x + 2, 158, x + 7, 147, c_Q.bambu[1]); } }); if ((t * 1.3) % 2 < 0.2) R.pset(10, 158, 0xffffffff);
  c_qSombra(R, 300, 178, 20, 3, 0.7); c_qLlena(R, 284, 170, 319, 178, (x, y) => (y < 173 ? c_qT(M, y === 170 ? 5 : 3.4, x, y) : (x > 288 && x < 293) || (x > 311 && x < 316) ? M[x % 4 < 2 ? 3 : 1] : null)); for (let i = 0; i < 26; i++) { const w = 3 + (i < 9 ? 1 : 0); for (let j = -w; j <= w; j++) R.pset(288 + i, 165 + j, Math.abs(j) === w ? C.k : c_qT(c_Q.barro, 3.4 - j * 0.45 - (i === 9 || i === 20 ? 1.3 : 0), i, j + 9)); } for (let j = 0; j < 4; j++) R.rect(314, 162 + j * 2, 317, 162 + j * 2, c_Q.barro[j % 2 ? 2 : 4]);
}

const c_qMemo = new Map();

const c_qUna = (k, f) => { let v = c_qMemo.get(k); if (!v) c_qMemo.set(k, (v = f())); return v; };

// las figuras del cielo: once constelaciones (cadenas de perlas unidas con hilo de oro) y las estrellas sueltas, en polares
const c_qASTROS = (() => { const F = [], S = []; for (let c = 0; c < 15; c++) { let a = c / 15 * Math.PI * 2 + h(c, 201) * 0.2, r = 0.3 + ((c * 0.37) % 1) * 0.5, g = h(c, 202) * 6; const P = []; for (let k = 0; k < 5 + (c % 3); k++) { P.push([r, a, k % 3 === 0 ? 2 : 1]); g += (h(c, k, 203) - 0.42) * 1.9; a += Math.cos(g) * 0.062 / Math.max(0.35, r); r = c_qLim(r + Math.sin(g) * 0.1, 0.2, 0.98); } F.push(P); } for (let k = 0; k < 210; k++) S.push([Math.sqrt(h(k, 204)) * 1.02, h(k, 205) * Math.PI * 2, h(k, 206)]); return [F, S]; })();

// el techo de bronce visto desde abajo: la bóveda con sus nervios y aros, hasta y1 (fijo)
const c_qBoveda = (R, cx, cy, rx, ry, y1) => c_qLlena(R, 0, 0, 319, y1, (x, y) => {
  const dx = (x - cx) / rx, dy = (y - cy) / ry, r = Math.hypot(dx, dy), a = Math.atan2(dy, dx) / Math.PI * 9, fa = Math.abs(a - Math.round(a)) * r * rx / 9 * 1.1, calma = (x > 268 && y < 50) || y < 20 ? 0.55 : 1;
  let v = 0.7 + r * 1.5 + (h(x >> 1, y >> 1, 207) - 0.5) * 0.45; const aro = [0.3, 0.58, 0.86].some((q) => Math.abs(r - q) * ry < 0.75);
  if (aro) return c_qT(c_Q.bronce, (1.1 + r * 0.9) * calma, x, y); if (fa < 0.8 && r > 0.12) return c_qT(c_Q.bronce, (0.8 + r * 1.1) * calma, x, y); if (fa < 1.7 && r > 0.3) v -= 0.6; return c_qT(c_Q.boveda, v, x, y); });

// las estrellas de perlas, que giran despacio alrededor del eje con todo el cielo; s = el tamaño (1 lejos, 2 cerca)
function c_qFirmamento(R, t, cx, cy, rx, ry, y1, s = 1, o = {}) {
  const [F, S] = c_qASTROS, g = t * (o.vel ?? 0.022), pos = ([r, a]) => [cx + r * rx * Math.cos(a + g), cy + r * ry * Math.sin(a + g)], ve = (x, y) => (y > y1 || y < 0 ? 0 : (x > 274 && y < 47) || (x < 172 && y < 21) ? 0.4 : 1) * (o.dentro ? (o.dentro(x, y) ? 1 : 0) : 1), P1 = hex('#f6f2e4'), P2 = hex('#aebcd8'), P3 = hex('#5c7094'), HILO = hex('#b08a48'), HD = hex('#4a4a4c');
  for (const e of S) { const [x, y] = pos(e), q = ve(x, y); if (!q) continue; const b = Math.sin(t * (1.5 + e[2] * 3) + e[2] * 40); R.pset(Math.round(x), Math.round(y), q < 1 ? P3 : b > 0.2 ? P2 : P3); }
  for (const c of F) { const Q = c.map(pos); for (let k = 0; k < Q.length - 1; k++) { const [a, b] = [Q[k], Q[k + 1]]; if (Math.hypot(a[0] - b[0], a[1] - b[1]) > 60 * s) continue; R.linea(a[0], a[1], b[0], b[1], (x, y) => { const q = ve(x, y); return q ? (q < 1 ? HD : HILO) : null; }); }
    Q.forEach(([x, y], k) => { const q = ve(x, y); if (!q) return; const X = Math.round(x), Y = Math.round(y); if (q < 1) { R.pset(X, Y, P2); return; } const gr = c[k][2] + s - 1, b = Math.sin(t * 2.6 + k * 1.9 + x * 0.02) > 0.45; if (gr < 2) { R.pset(X, Y, P1); R.pset(X + 1, Y, P2); R.pset(X, Y + 1, P2); } else { R.disco(X + 0.5, Y + 0.5, gr * 0.85, (i, j) => (i + j <= X + Y ? P1 : P2)); } if (b) for (const d of [-1, 1]) { R.pset(X + d * (gr + 1), Y, P2); R.pset(X, Y + d * (gr + 1), P2); } }); }
}

// el sol de oro (con rayos que laten) y la luna de perla, clavados en la bóveda; r el radio
function c_qSolLuna(R, sx, sy, lx, ly, r, t) {
  c_qLuz(R, sx, sy, r * 4, r * 3, [255, 210, 110], 0.55 + Math.sin(t * 2) * 0.05); for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2 + t * 0.12, l = r + 2 + (k % 2 ? 1 : 2.6) + Math.sin(t * 2.4 + k) * 0.6; R.linea(sx + Math.cos(a) * (r + 1.5), sy + Math.sin(a) * (r + 1.5), sx + Math.cos(a) * l, sy + Math.sin(a) * l, c_Q.oro[4]); }
  R.disco(sx + 0.5, sy + 0.5, r, (x, y, d) => (d > 0.86 ? c_Q.oro[2] : c_qT(c_Q.oro, 4.6 - (x - sx + y - sy) / r * 0.8, x, y))); R.disco(sx + 0.5, sy + 0.5, r * 0.42, (x, y, d) => (d > 0.7 ? c_Q.oro[2] : c_Q.oro[5]));
  c_qLuz(R, lx, ly, r * 4, r * 3, [170, 200, 255], 0.55); R.disco(lx + 0.5, ly + 0.5, r, (x, y, d) => (d > 0.86 ? hex('#8c9cc0') : c_qT(c_qRampa.p ?? (c_qRampa.p = c_qRampa('#8c9cc0', '#b4c0dc', '#d8def0', '#f2f4fa', '#ffffff')), 3.6 - (x - lx + y - ly) / r * 1.1 + (h(x >> 1, y >> 1, 208) > 0.76 ? -1 : 0), x, y)));
}

// un pie de lámpara de los que no se apagan (la llama se pinta aparte)
const c_qPie = (R, x, y, alto) => { c_qSombra(R, x, y + 1, 5, 2, 0.6); R.linea(x - 2, y, x + 2, y, c_Q.oro[2]); R.linea(x, y, x, y - alto, c_Q.oro[3]); R.linea(x + 1, y - 1, x + 1, y - alto, c_Q.oro[1]); R.linea(x - 2, y - alto, x + 3, y - alto, c_Q.oro[4]); R.linea(x - 1, y - alto + 1, x + 2, y - alto + 1, c_Q.oro[2]); };

const c_qJADE = c_qRampa('#1a2638', '#2a4050', '#406468', '#6a9084', '#a8c4a4', '#e4ecd0'), c_qSUELO = c_qRampa('#141a2a', '#1e2936', '#2e3c42', '#44524c', '#626c58', '#8a8c6c');

const c_qRIOS = { a: [[62, 107, 2], [84, 101, 2.6], [108, 107, 3.2], [132, 99, 3.4], [168, 96, 3.6], [204, 101, 4.6], [222, 112, 6.5], [252, 119, 9], [292, 126, 15]], b: [[118, 139, 3.5], [138, 145, 5], [158, 137, 6], [184, 133, 7], [206, 142, 9], [226, 154, 12], [256, 160, 18]] };

const c_qCosta = (y) => (y < 128 ? 300 - (y - 114) * 2.9 : y < 152 ? 259 - (y - 128) * 0.5 : 247 - (y - 152) * 1.95) + Math.sin(y * 0.55) * 3 + Math.sin(y * 0.21 + 1) * 4;

const c_qLAMP = [[72, 116, 11], [133, 114, 12], [187, 114, 12], [236, 104, 9], [128, 166, 14], [190, 158, 13], [14, 108, 10], [262, 108, 9]];

// el mar de plata, con olas lentas, el filo de la costa y los reflejos de las luces
function c_qMar(R, t, luz = 1) {
  const g = c_Q.hg, AZ = hex('#1c2a4e'); for (let y = 114; y < 180; y++) { const x0 = Math.round(c_qCosta(y)); for (let x = Math.max(0, x0); x < 320; x++) { const d = x - x0; if (d < 1) { R.pset(x, y, g[5]); continue; } if (d < 2 && y > 130) { R.pset(x, y, g[1]); continue; } const p = (y - 110) / 40, on = Math.sin(y * 1.5 / p + Math.sin(x * 0.05 + t * 0.9) * 1.3 - t * 1.7) * 0.95 + Math.sin(x * 0.09 / p + y * 0.3 - t * 1.1) * 0.55, orilla = Math.max(0, 1 - Math.abs(d - 5 - Math.sin(t * 1.3 + y * 0.2) * 3) / 2) * 1.5; const v = 1.55 + on + orilla + (c_qB4[(y & 3) * 4 + (x & 3)] - 0.5) * 0.35, c = g[c_qLim(Math.round(v * luz), 0, 5)]; R.pset(x, y, v < 1.5 ? u_mezcla(c, AZ, 0.45) : c); } }
  // la luna y las estrellas del techo, rotas por las olas
  for (let j = 0; j < 26; j++) { const y = 134 + j * 1.6, w = 2 + Math.abs(Math.sin(j * 1.7 + t * 2)) * 4, x = 268 + Math.sin(j * 0.9 + t * 1.6) * 3; if (j % 2) R.linea(x - w, y, x + w, y, (a, b) => (a > c_qCosta(Math.round(b)) + 2 ? g[5] : null)); }
  for (let k = 0; k < 24; k++) { const y = Math.round(124 + h(k, 217) * 50), x = Math.round(h(k, 218) * 90 + 232 + Math.sin(t * 1.4 + k) * 1.5); if (x > c_qCosta(y) + 3 && Math.sin(t * 2 + k * 2.1) > -0.2) { R.pset(x, y, g[5]); R.pset(x + 1, y, g[4]); R.pset(x - 1, y, g[3]); } }
}

function c_qSala(R, t, o) {
  const os = c_qLim(o.oscuro ?? 0), A = c_qUna('rioA', () => c_qCauce(c_qRIOS.a)), B = c_qUna('rioB', () => c_qCauce(c_qRIOS.b));
  R.copiar(c_qFijo(R, 'q-sala', () => {
    c_qBoveda(R, 160, 12, 215, 72, 84);
    // el muro del fondo: bruma de luz con las lamparitas que se pierden a lo lejos
    c_qLlena(R, 0, 70, 319, 92, (x, y) => (c_qB4[(y & 3) * 4 + (x & 3)] < (y - 70) / 20 ? c_qT(c_Q.boveda, 3.2 + Math.sin(x * 0.05) * 0.5 + (y - 70) * 0.06, x, y) : null));
    // la tierra del mapa: valles, curvas de nivel y campos en damero
    c_qLlena(R, 0, 88, 319, 179, (x, y) => { const p = (y - 78) / 40, r = Math.sin(x * 0.045 / p + y * 0.11) + Math.sin(x * 0.02 - y * 0.16 + 2) * 0.9, cur = Math.abs((r * 2.2) % 1) < 0.13; return c_qT(c_qSUELO, 2.3 + r * 0.62 + (cur ? 0.8 : 0) + (h(x >> 1, y, 211) - 0.5) * 0.8 - Math.max(0, (y - 150) * 0.018), x, y); });
    for (const [x0, y0, w] of [[196, 116, 26], [140, 120, 22], [100, 160, 24], [160, 158, 22]]) for (let j = 0; j < 9; j++) for (let i = 0; i < w; i++) if (i % 6 === 0 || j % 4 === 0) R.pset(x0 + i + j, y0 + j, c_qSUELO[4]); else if (((i / 6 | 0) + (j / 4 | 0)) % 2) R.pset(x0 + i + j, y0 + j, c_qJADE[2]);
    for (const [x, y, al] of c_qLAMP) c_qLuz(R, x, y - 2, 34, 17, [255, 184, 96], 0.62);
  }));
  c_qFirmamento(R, t, 160, 12, 215, 72, 72, 1); c_qSolLuna(R, 92, 43, 236, 38, 6, t);
  for (let k = 0; k < 44; k++) { const x = (k * 7.4 + h(k, 212) * 5) % 320, y = 76 + h(k, 213) * 5; R.pset(x | 0, y | 0, h(k, Math.floor(t * 3 + h(k, 1) * 4), 214) > 0.25 ? C.antorchaL : C.antorcha); }
  c_qMar(R, t); c_qMercurio(R, A, t, { vel: 9 }); c_qMercurio(R, B, t, { vel: 13 });
  // los reflejos tibios de las lámparas en la plata
  for (const [x0, y0, n] of [[192, 137, 5], [230, 114, 4], [136, 145, 4], [288, 150, 10], [270, 138, 6]]) for (let j = 0; j < n; j++) { const d = Math.round(Math.sin(t * 2.4 + j * 1.1 + x0) * 1.6); for (let i = -1; i <= 1; i++) if ((j + i) % 2) R.pset(x0 + i + d, y0 + j, C.antorchaL); }
  // las ruedas que mueven los ríos
  c_qRueda(R, 58, 100, 8, t, { vel: 1.1, rayos: 6 }); 
  c_qPega(R, c_qFijo(R, 'q-salaB', () => {
    R.llenar(0); const J = c_qJADE, piezas = [];
    const m = (x, y, w, a, k) => piezas.push([y, () => c_qMonte(R, x, y, w, a, J, k)]), p = (x, y, w, n) => piezas.push([y, () => { c_qPalacete(R, x, y, w, { pisos: n }); }]);
    [[18, 95, 22, 25], [46, 92, 18, 18], [84, 93, 21, 24], [124, 91, 18, 19], [156, 91, 20, 22], [188, 90, 18, 20], [216, 93, 20, 23], [254, 97, 22, 25], [288, 104, 20, 21], [313, 110, 16, 18], [204, 128, 14, 17], [236, 135, 12, 14], [174, 177, 23, 27], [146, 179, 16, 17], [298, 142, 10, 11], [8, 122, 16, 20]].forEach(([x, y, w, a], k) => m(x, y, w, a, k + 1));
    p(108, 98, 22, 1); p(216, 99, 26, 2); p(40, 118, 28, 2); p(214, 177, 40, 2); p(268, 111, 20, 1); p(146, 160, 26, 1);
    // la terraza vacía del centro, con su escalinata y el biombo (nada más)
    piezas.push([113, () => { c_qSombra(R, 160, 115, 34, 4, 0.7); [[31, 114], [27, 111], [23, 108]].forEach(([w, y], i) => c_qLlena(R, 160 - w, y - 3, 160 + w, y, (x, yy) => (Math.abs(x - 160) < 5 ? c_qT(c_Q.piedra, yy % 2 ? 4.4 : 2.6, x, yy) : yy === y - 3 ? c_Q.piedra[5] : c_qT(c_Q.piedra, 3 - (x - 160) / w - (yy - y + 3) * 0.3, x, yy)))); c_qLlena(R, 141, 87, 179, 104, (x, y) => { const q = (x - 141) % 13; if (x === 141 || x === 179 || y === 87 || y === 104) return c_Q.oro[y === 87 ? 4 : 2]; if (q === 0) return c_Q.laca[0]; return y < 90 || y > 101 ? c_Q.roja[3] : c_qT(c_Q.laca, 2.2 - (x - 141) / 40, x, y); }); for (const x of [147, 160, 173]) c_qVoluta(R, x, 97, 1, c_Q.oro[4]); c_qLlena(R, 134, 104, 186, 107, () => null); }]);
    c_qLAMP.forEach(([x, y, a]) => piezas.push([y, () => c_qPie(R, x, y, a)])); piezas.sort((a, b) => a[0] - b[0]).forEach(([, f]) => f());
  }));
  c_qLAMP.forEach(([x, y, a], k) => c_qLlama(R, x, y - a - 1, t, k)); c_qHumo(R, 160, 106, t, { alto: 26, n: 8, ancho: 1.4, deriva: 3, c: [hex('#b8c4dc'), hex('#6a7c9c')] });
  // los barquitos, uno por río y dos en el mar
  { const [x, y] = B.en((t * 0.045 + 0.35) % 1); c_qBarquito(R, x, y, t, 1); const [x2, y2] = A.en((t * 0.04 + 0.6) % 1); if (Math.abs(x2 - 160) > 34) c_qBarquito(R, x2, y2, t, 1); c_qBarquito(R, 262 + ((t * 2.6) % 60), 134, t, 1); c_qBarquito(R, 306 - ((t * 2.2 + 20) % 62), 166, t + 2, 1, -1); }
  // la rueda grande, en su caballete, junto a la pasarela: carga plata y la vierte en el río
  R.linea(103, 146, 114, 122, c_Q.madera[4]); R.linea(104, 146, 115, 122, c_Q.madera[1]); R.linea(130, 146, 119, 122, c_Q.madera[4]); R.linea(131, 146, 120, 122, c_Q.madera[1]); c_qRueda(R, 116, 122, 18, t, { vel: 0.75, dir: 1 });
  for (let j = 0; j < 17; j++) { const x = 137 + Math.round(Math.sin(j * 0.2) * 1), y = 124 + j; for (let i = 0; i < 3; i++) R.pset(x + i, y, c_qT(c_Q.hg, 3.4 + Math.sin(j * 1.1 - t * 14 + i) * 1.4, x, y)); } for (let k = 0; k < 6; k++) { const u = (t * 1.8 + k / 6) % 1; R.pset(Math.round(138 + (k - 2.5) * u * 3), Math.round(142 - Math.sin(u * 3.1) * 4), c_Q.hg[4]); }
  // la pasarela de laca de la izquierda (aquí se está de pie): baranda detrás, tablas y pilotes
  c_qPega(R, c_qFijo(R, 'q-pasarela', () => { R.llenar(0); const V = c_Q.roja; for (let x = 0; x < 100; x++) { R.pset(x, 131, V[5]); R.pset(x, 132, V[3]); R.pset(x, 133, V[0]); R.pset(x, 138, V[2]); R.pset(x, 139, V[0]); if (x % 5 === 2) for (let y = 134; y < 138; y++) R.pset(x, y, V[2]); } for (const x of [6, 29, 52, 75, 97]) { R.rect(x - 1, 128, x + 2, 144, C.k); R.rect(x, 129, x + 1, 144, V[3]); R.linea(x, 129, x, 144, V[5]); R.rect(x - 1, 126, x + 2, 128, c_Q.oro[4]); R.pset(x + 2, 128, c_Q.oro[1]); }
    c_qLlena(R, 0, 142, 104, 157, (x, y) => { const m = (157 - y) * 0.35; if (x > 104 - m) return null; const u = (x - 160) / (y - 60) * 9, f = u - Math.floor(u); return c_qT(c_Q.madera, 2.7 + (f < 0.1 ? -1.6 : f < 0.22 ? 0.6 : 0) + (h(Math.floor(u), 3, 215) - 0.5) + (h(x >> 2, y, 216) - 0.5) * 0.5 + (y === 142 ? -1.5 : 0), x, y); }); c_qLlena(R, 0, 158, 105, 164, (x, y) => (y === 158 ? V[5] : y === 164 ? C.k : x === 105 ? V[0] : y > 159 && y < 163 && (x + Math.abs(y - 161) * 2) % 9 < 2 ? c_Q.oro[3] : c_qT(V, 2.4 - x / 90, x, y))); for (const x of [10, 52, 94]) c_qLlena(R, x - 3, 165, x + 3, 179, (a, b) => (Math.abs(a - x) === 3 ? C.k : c_qT(c_Q.laca, 3 - (a - x + 3) * 0.35 - (b - 165) * 0.04, a, b))); c_qLlena(R, 0, 165, 104, 170, (x, y) => (c_qB4[(y & 3) * 4 + (x & 3)] < 0.75 - (y - 165) * 0.12 && (x - 10 + 45) % 42 > 6 ? hex('#0e121e') : null)); }));
  if (os > 0) { const Bf = R.buf, N = hex('#0a0e1c'); for (let i = 0; i < 57600; i++) Bf[i] = u_mezcla(Bf[i], N, os * 0.93); for (const c of [A, B]) for (const [x, y, s, , , f] of c.px) if (f === 1 && ((x < 104 ? y < 128 : true)) && !(Math.abs(x - 160) < 24 && y < 110) && ((s - t * 8) % 26 + 26) % 26 < 19) R.pset(x, y, u_mezcla(R.pget(x, y), c_Q.hg[4], os)); for (let y = 114; y < 180; y++) { const x = Math.round(c_qCosta(y)); if (x < 320 && (y + Math.floor(t * 5)) % 11 < 8) R.pset(x, y, u_mezcla(R.pget(x, y), c_Q.hg[4], os)); } }
  c_qSueno(R, t, o.sueno ?? 1);
  return { terraza: [160, 105], rueda: [116, 122, 18], mar: [280, 150], sol: [92, 43], luna: [236, 38], libre: [20, 90] };
}

const c_qRUEDA2 = [62, 96, 44];

function c_qSalaCerca(R, t, o) {
  const os = c_qLim(o.oscuro ?? 0), [wx, wy, wr] = c_qRUEDA2;
  R.copiar(c_qFijo(R, 'q-salacerca', () => {
    c_qBoveda(R, 190, 2, 300, 92, 100);
    c_qLlena(R, 0, 74, 319, 104, (x, y) => (c_qB4[(y & 3) * 4 + (x & 3)] < (y - 74) / 26 ? c_qT(c_Q.boveda, 3.6 + Math.sin(x * 0.04) * 0.5, x, y) : null));
    [[136, 104, 34, 34], [176, 106, 30, 25], [300, 108, 38, 36], [20, 106, 40, 40], [96, 108, 26, 24]].forEach(([x, y, w, a], k) => c_qMonte(R, x, y, w, a, k % 2 ? c_qJADE : c_qRampa('#18283a', '#24404e', '#3a6066', '#5a8478', '#86ac90', '#bcd8b0'), k + 30));
    c_qLlena(R, 0, 102, 319, 124, (x, y) => c_qT(c_qSUELO, 3 - (y - 102) * 0.03 + Math.sin(x * 0.07 + y * 0.4) * 0.5 + (h(x >> 1, y, 221) - 0.5) * 0.9 + (y === 102 ? 0.8 : 0), x, y));
    for (let k = 0; k < 26; k++) { const x = Math.round(h(k, 222) * 319), y = Math.round(106 + h(k, 223) * 13); if (Math.abs(x - 236) < 52) continue; for (let j = 0; j < 7; j++) { const w = Math.max(0, 3 - (j >> 1)); for (let i = -w; i <= w; i++) R.pset(x + i, y - 2 - j, c_qJADE[i < 0 ? 4 : 2]); } R.pset(x, y, c_Q.madera[3]); R.pset(x, y - 1, c_Q.madera[3]); }
    c_qSombra(R, 238, 119, 56, 4, 0.7); c_qPalacete(R, 236, 118, 92, { pisos: 2 }); c_qPalacete(R, 154, 114, 36, { pisos: 1 });
    for (const [x, y] of [[182, 119], [290, 119]]) { c_qPie(R, x, y, 17); c_qLuz(R, x, y - 16, 34, 28, [255, 184, 96], 0.6); }
    // el caballete de la rueda y el canalón por donde se va la plata
    for (const d of [0, 1]) { for (let j = 0; j < 5; j++) { R.linea(24 + j, 126, 58 + j, wy, c_Q.madera[5 - j]); R.linea(100 - j, 126, 66 - j, wy, c_Q.madera[j ? 4 - (j >> 1) : 1]); } void d; }
    c_qLlena(R, 104, 76, 140, 83, (x, y) => (y === 76 || x === 104 ? c_Q.oro[4] : y === 83 ? c_Q.oro[0] : c_qT(c_Q.bronce, 3.6 - (y - 76) * 0.35 + ((x - 104) % 9 === 0 ? -1.2 : 0), x, y))); for (const x of [112, 132]) { R.rect(x, 84, x + 3, 122, c_Q.madera[2]); R.linea(x, 84, x, 122, c_Q.madera[5]); }
  }));
  c_qFirmamento(R, t, 190, 2, 300, 92, 82, 2, { dentro: (x, y) => { const c = R.pget(Math.round(x), Math.round(y)); return y < 66 && !(x > 186 && x < 288 && y > 38); } }); c_qSolLuna(R, 148, 40, 190, 26, 8, t);
  c_qLlama(R, 182, 101, t, 1, 2); c_qLlama(R, 290, 101, t, 2, 2);
  c_qRueda(R, wx, wy, wr, t, { vel: 0.42, dir: 1, rayos: 10 });
  // la plata del canalón y su caída al río
  for (let x = 105; x < 141; x++) R.pset(x, 76, c_qT(c_Q.hg, 4 + Math.sin(x * 0.8 - t * 10), x, 76)); for (let j = 0; j < 48; j++) { const w = 3 + j * 0.05, x0 = 141 + Math.sqrt(j) * 1.1; for (let i = 0; i < w; i++) R.pset(Math.round(x0 + i), 77 + j, c_qT(c_Q.hg, 3.3 + Math.sin(j * 0.55 - t * 13 + i * 0.9) * 1.6 - (i > w - 1.5 ? 1.4 : 0), Math.round(x0 + i), j)); }
  // el río, de lado a lado: un espejo de plata que corre y devuelve la rueda, el palacio y las estrellas
  const B = R.buf, g = c_Q.hg;
  for (let y = 121; y < 160; y++) { const p = (y - 121) / 38, ry = Math.round(120 - (y - 121) * 2.1); for (let x = 0; x < 320; x++) { const f = x - t * 22 / (1.4 - p * 0.7), o1 = Math.sin(y * 0.9 + Math.sin(x * 0.045 + t * 0.8) * 1.4 + t * 1.6), dx = Math.round(o1 * (0.8 + p * 2.6)), sx = c_qLim(x + dx, 0, 319), rf = B[Math.max(0, ry) * 320 + sx], on = Math.sin(f * 0.07 + y * 0.8) + Math.sin(f * 0.021 - y * 0.45) * 0.9; const base = g[c_qLim(Math.round(2.1 + on * 0.85 + p * 0.3 + (on > 1.35 ? 1.3 : 0) + (c_qB4[(y & 3) * 4 + (x & 3)] - 0.5) * 0.3), 0, 5)]; B[y * 320 + x] = y === 121 + Math.round(Math.sin(x * 0.05) * 0.6 + 0.4) ? g[5] : u_mezcla(base, rf, on > 1.35 ? 0.06 : 0.56 - p * 0.1); } }
  for (let k = 0; k < 10; k++) { const u = (t * 1.4 + k / 10) % 1; R.pset(Math.round(150 + (k - 4.5) * 2.4 * u), Math.round(125 - Math.sin(u * 3.1) * 7), g[5]); } for (let k = 0; k < 3; k++) { const r = ((t * 9 + k * 9) % 27) + 3; for (let a = 0; a < 6.28; a += 0.09) { const X = Math.round(150 + Math.cos(a) * r), Y = Math.round(127 + Math.sin(a) * r * 0.24); if (Y > 122 && (X + k) % 2) R.pset(X, Y, r < 14 ? g[5] : g[3]); } }
  c_qBarquito(R, 300 - ((t * 4 + 40) % 330), 129, t + 1, 2, -1); c_qBarquito(R, ((t * 11 + 130) % 390) - 30, 147, t, 3);
  // la orilla de piedra de este lado: losas, cenefa de rombos y el filo que brilla con la plata
  c_qPega(R, c_qFijo(R, 'q-orilla', () => { R.llenar(0); const P = c_Q.piedra; c_qLlena(R, 0, 155, 319, 179, (x, y) => { const bo = 157 + Math.round(Math.sin(x * 0.028) * 1.4); if (y < bo) return null; if (y === bo) return P[5]; if (y === bo + 1) return P[4]; if (y > 172) { if (y === 173) return P[5]; const q = Math.abs((x % 14) - 7) + Math.abs(y - 177); return q === 6 || q === 2 ? P[4] : c_qT(P, 1.6 + (h(x, y, 224) - 0.5) * 0.6, x, y); } const u = (x - 160) / (y - 120) * 1.15 + 30, f = u - Math.floor(u), fy = y === 165; return c_qT(P, 2.9 + (h(Math.floor(u), fy || y > 165 ? 1 : 0, 225) - 0.5) * 0.9 + (h(x >> 1, y, 226) - 0.5) * 0.7 - (f < 0.06 || fy ? 1.7 : 0) + (f > 0.06 && f < 0.12 ? 0.6 : 0), x, y); }); }));
  c_qLuz(R, 262, 168, 60, 13, [255, 184, 96], 0.3 + Math.sin(t * 6) * 0.03, [0, 158, 319, 179]); c_qLuz(R, 110, 160, 110, 8, [190, 215, 255], 0.35 + Math.sin(t * 1.7) * 0.05, [0, 158, 319, 172]);
  if (os > 0) { const N = hex('#0a0e1c'); for (let i = 0; i < 57600; i++) B[i] = u_mezcla(B[i], N, os * 0.92); for (let x = 0; x < 320; x++) for (const [y, v] of [[121 + Math.round(Math.sin(x * 0.05) * 0.6 + 0.4), 7], [156 + Math.round(Math.sin(x * 0.028) * 1.4), 13]]) if (((x - t * v) % 40 + 40) % 40 < 30) R.pset(x, y, u_mezcla(R.pget(x, y), g[4], os)); }
  c_qSueno(R, t, o.sueno ?? 1);
  return { rueda: c_qRUEDA2, caida: [150, 124], rio: [121, 156], palacio: [236, 118], libre: [96, 280] };
}

// delante de la sala: el árbol de lámparas de la orilla (general) o el ave de bronce (de cerca)
function c_qSalaDelante(R, t, o, cerca) {
  const os = c_qLim(o.oscuro ?? 0); if (os > 0.6) return;
  if (cerca) { c_qLuz(R, 296, 134, 40, 36, [255, 176, 90], 0.4 + Math.sin(t * 7) * 0.03); const [x, y] = c_qAve(R, 300, 177, -1, 1.5); c_qLlama(R, x, y, t, 1, 2); return; }
  for (let j = 0; j < 9; j++) for (let i = -16 + (8 - j) * 0; i <= 16; i++) if (Math.abs(i) < 9 + j) R.pset(300 + i, 171 + j, c_qT(c_Q.piedra, (i < 0 ? 3.4 : 2) + (h(i, j, 9) - 0.5) - (j ? 0.3 : -1), i + 20, j)); c_qLuz(R, 300, 146, 36, 30, [255, 176, 90], 0.4 + Math.sin(t * 7) * 0.03); c_qArbolLuz(R, 300, 172, 38).forEach(([x, y], i) => c_qLlama(R, x, y, t, i));
}

// las marcas de tinta: puntos y rayitas sueltas y separadas (nunca se juntan, para que no se lean como letra ni carácter)
const c_qMarca = (R, x, y, k, c, w) => { const q = Math.floor(h(k, 231) * 4); if (q === 0) R.rect(x - 1, y, x, y + 1, c); else if (q === 1) R.rect(x - w, y, x + w - 1, y, c); else if (q === 2) { R.rect(x - w, y, x - w + 1, y + (w > 2 ? 1 : 0), c); R.rect(x + w - 2, y, x + w - 1, y + (w > 2 ? 1 : 0), c); } else R.rect(x - 2, y, x + 1, y + (w > 2 ? 1 : 0), c); };

// un rollo de tiras de bambú, de lado (atado) o de punta (la espiral)
function c_qRollo(R, x, y, k, punta) {
  const g = c_Q.bambu; if (punta) { R.disco(x + 0.5, y - 3.5, 4.4, (a, b, d) => (d > 0.84 ? C.k : (Math.floor(d * 6 + Math.atan2(b - y + 4, a - x) / 6.28) % 2 ? g[1] : g[a < x ? 4 : 3]))); return; }
  for (let j = 0; j < 8; j++) for (let i = -8; i <= 8; i++) R.pset(x + i, y - j, j === 0 || j === 7 ? C.k : c_qT(g, 1.6 + j * 0.4 + ((j % 2) ? 0.3 : -0.5) - (Math.abs(i) === 8 ? 1.2 : 0), x + i, y - j)); for (const i of [-4, 3]) for (let j = 1; j < 7; j++) R.pset(x + i, y - j, k % 3 ? hex('#a8322c') : hex('#3a5a7a'));
}

const c_qVIS = { b: [[-62, 14, 4], [-34, 21, 6], [-8, 14, 7], [18, 22, 9], [48, 28, 13], [86, 33, 18]] };

// LA NUBE DE LUZ que sube de las tiras con la sala de la tumba dentro, en pequeño pero con todo grande: el techo de estrellas,
// la rueda, el río de plata, un palacio y el barquito. (cx, cy) el centro; e la escala (1 = 176 × 96); u 0–1 lo que ha crecido
export function c_qVision(R, cx, cy, e, u, t, desde) {
  if (u <= 0) return; const hw = 90 * e, hh = 49 * e, S = (i) => Math.round(cx + i * e), Y = (j) => Math.round(cy + j * e), b = c_qUna('visbuf', () => R.nuevo()), prev = R.usar(b), hor = Y(2);
  c_qLlena(R, Math.max(0, S(-94)), Math.max(0, Y(-54)), Math.min(319, S(94)), Math.min(179, Y(54)), (x, y) => (y < hor ? c_qT(c_Q.boveda, 0.9 + Math.hypot((x - cx) / hw, (y - cy + hh) / hh) * 1.7, x, y) : c_qT(c_qSUELO, 2.9 + Math.sin(x * 0.1 + y * 0.3) * 0.5 + (h(x >> 1, y, 233) - 0.5) * 0.8, x, y)));
  c_qFirmamento(R, t, cx, Y(-52), 150 * e, 62 * e, hor - 3, 2, { vel: 0.05, dentro: () => true }); c_qSolLuna(R, S(-46), Y(-26), S(42), Y(-29), Math.round(6 * e), t);
  [[-74, 8, 18, 17], [-20, 7, 20, 18], [16, 7, 17, 14], [72, 9, 18, 16]].forEach(([x, y, w, a], k) => c_qMonte(R, S(x), Y(y), Math.round(w * e), Math.round(a * e), c_qJADE, k + 50));
  const cau = c_qUna('visrio' + Math.round(cx) + '|' + Math.round(cy) + '|' + e, () => c_qCauce(c_qVIS.b.map(([x, y, w]) => [cx + x * e, cy + y * e, w * e]))); c_qMercurio(R, cau, t, { vel: 15 });
  c_qPalacete(R, S(36), Y(17), Math.round(44 * e), { pisos: 2 }); c_qPalacete(R, S(-14), Y(41), Math.round(30 * e), { pisos: 1 }); c_qRueda(R, S(-58), Y(2), Math.round(17 * e), t, { vel: 0.9 });
  { const [x, y] = cau.en((t * 0.09 + 0.3) % 1); c_qBarquito(R, x, y + 1, t, e > 1.3 ? 2 : 1); }
  R.usar(prev); const B = R.buf, L = hex('#e4f0ff'), M = hex('#9ab4e0'), cr = 0.25 + u * 0.75, yb = desde ? desde[1] : cy + hh, xb = desde ? desde[0] : cx, ox = Math.round(lerp(xb, cx, u) - cx), oy = Math.round(lerp(yb, cy, u) - cy);
  for (let y = Math.max(0, Math.floor(cy + oy - hh * 1.1)); y <= Math.min(179, cy + oy + hh * 1.1); y++) for (let x = Math.max(0, Math.floor(cx + ox - hw * 1.08)); x <= Math.min(319, cx + ox + hw * 1.08); x++) {
    const dx = (x - cx - ox) / (hw * cr), dy = (y - cy - oy) / (hh * cr), a = Math.atan2(dy, dx), lob = 0.93 + Math.sin(a * 7 + t * 0.7) * 0.035 + Math.sin(a * 11 - t * 0.9) * 0.025, d = Math.pow(Math.abs(dx) ** 2.8 + Math.abs(dy) ** 2.8, 1 / 2.8) / lob, bb = c_qB4[(y & 3) * 4 + (x & 3)], i = y * 320 + x;
    if (d > 1.1) continue; if (d > 1) { if (bb < (1.1 - d) * 7) B[i] = u_mezcla(B[i], M, 0.55); continue; } if (d > 0.955) { B[i] = L; continue; } if (d > 0.9) { B[i] = bb < (d - 0.9) * 14 ? L : M; continue; }
    const sy = Math.round(cy + (y - cy - oy) / cr), sx = Math.round(cx + (x - cx - ox) / cr); let c = sx < 0 || sx > 319 || sy < 0 || sy > 179 ? M : b[sy * 320 + sx]; if (d > 0.76 && bb < (d - 0.76) * 4.5) c = u_mezcla(c, M, 0.6); B[i] = u < 0.35 ? u_mezcla(B[i], c, u / 0.35) : c;
  }
  if (desde) for (let k = 0; k < 40; k++) { const v = (k / 40 + t * 0.35) % 1, X = lerp(desde[0], cx + ox - hw * 0.35 * cr, v) + Math.sin(v * 6 + k + t * 2) * (3 + v * 13), Yy = lerp(desde[1], cy + oy + hh * cr * 0.92, v); R.pset(Math.round(X), Math.round(Yy), k % 3 ? M : L); if (k % 5 === 0) { R.pset(Math.round(X) + 1, Math.round(Yy), L); R.pset(Math.round(X), Math.round(Yy) - 1, L); } }
  for (let k = 0; k < 22; k++) { const a = k / 22 * 6.28 + t * 0.12, r = 1.04 + Math.sin(t * 1.2 + k * 2) * 0.05, X = Math.round(cx + ox + Math.cos(a) * hw * cr * r), Yy = Math.round(cy + oy + Math.sin(a) * hh * cr * r); if ((X > 274 && Yy < 48) || (X < 172 && Yy < 20)) continue; R.pset(X, Yy, L); if (Math.sin(t * 3 + k) > 0.5) { R.pset(X + 1, Yy, M); R.pset(X - 1, Yy, M); R.pset(X, Yy - 1, M); R.pset(X, Yy + 1, M); } }
}

// la mesa baja del cronista (se repite en qinDelante: tapa las piernas de quien se sienta detrás): tiras, tintero, pinceles y lámpara
export function c_qMesaCronista(R, t, o = {}) {
  const f = c_qFijo(R, 'q-mesacron', () => { R.llenar(0); const L = c_Q.laca, V = c_Q.roja, M = c_Q.madera;
    c_qLlena(R, 30, 138, 146, 146, (x, y) => { const m = (146 - y) * 0.7; return x < 30 + m || x > 146 - m ? null : y === 138 ? M[5] : c_qT(M, 3.5 + (h((x + y * 2) >> 3, y, 235) - 0.5) * 1.1 - Math.abs(x - 56) / 70, x, y); }); c_qLlena(R, 29, 147, 147, 151, (x, y) => (y === 147 ? V[5] : y === 151 ? C.k : (x + Math.abs(y - 149) * 2) % 10 < 2 ? c_Q.oro[3] : V[2])); for (const x of [33, 137]) { c_qLlena(R, x, 152, x + 6, 162, (a, b) => (a === x || a === x + 6 ? C.k : c_qT(M, 3.4 - (a - x) * 0.5, a, b))); R.rect(x, 162, x + 6, 163, c_Q.oro[2]); } for (let x = 40; x < 137; x++) R.pset(x, 152, L[0]);
    // las tiras desenrolladas, que cuelgan por delante, y el rollo que falta por abrir
    for (let i = 0; i < 17; i++) { const x = 88 + i * 2, y1 = 158 + Math.round(Math.sin(i * 0.5) * 0.8); for (let y = 139; y <= y1; y++) { R.pset(x, y, y < 147 ? c_Q.bambu[4] : c_Q.bambu[y > y1 - 1 ? 1 : 3]); R.pset(x + 1, y, y < 147 ? c_Q.bambu[2] : c_Q.bambu[1]); } for (const y of [142, 152]) { R.pset(x, y, hex('#a8322c')); R.pset(x + 1, y, hex('#7a201e')); } } c_qRollo(R, 129, 144, 1, true);
    R.rect(74, 141, 84, 144, C.k); R.rect(75, 141, 83, 143, c_Q.piedra[2]); R.rect(75, 141, 83, 141, c_Q.piedra[4]); R.rect(77, 142, 81, 142, hex('#0c0a14')); R.rect(138, 132, 143, 142, C.k); c_qLlena(R, 139, 133, 142, 141, (x, y) => c_qT(c_Q.bronce, 4 - (x - 139) * 0.8, x, y)); [[139, 124], [141, 122], [143, 125]].forEach(([x, y]) => { R.linea(x, y, x > 141 ? 142 : 140, 132, C.bambu); R.pset(x, y - 1, hex('#1c1420')); R.pset(x, y - 2, hex('#1c1420')); });
    c_qPebetero; R.rect(40, 140, 50, 141, c_Q.oro[1]); R.rect(41, 139, 49, 139, c_Q.oro[4]); R.rect(44, 130, 46, 138, c_Q.oro[2]); R.linea(44, 130, 44, 138, c_Q.oro[4]); R.rect(39, 128, 51, 129, c_Q.oro[4]); R.rect(40, 130, 50, 130, c_Q.oro[1]); }), B = R.buf;
  for (let i = 118 * 320; i < 57600; i++) if (f[i]) B[i] = f[i];
  const n = Math.floor(c_qLim(o.escribe ?? 0.5) * 34); for (let k = 0; k < n; k++) { const col = Math.floor(k / 5), x = 119 - col * 4; R.pset(x, 141 + (k % 5) * 3 + (k % 5 > 0 ? 2 : 0), hex('#2a1a18')); if (h(k, 5) > 0.5) R.pset(x + 1, 141 + (k % 5) * 3 + (k % 5 > 0 ? 2 : 0), hex('#2a1a18')); }
  c_qLlama(R, 45, 127, t, 1, 2);
}

function c_qEscritorio(R, t, o) {
  R.copiar(c_qFijo(R, 'q-escr', () => {
    const M = c_Q.madera, P = c_qRampa('#2a1e20', '#3e2c2a', '#584036', '#745644', '#947256', '#b8946e');
    // la pared de barro entre postes de madera, con su veta de paja; el techo de vigas, oscuro
    c_qLlena(R, 0, 0, 319, 124, (x, y) => c_qT(P, 2.1 + (h(x >> 2, y >> 1, 241) - 0.5) * 0.7 + ((x * 3 + y * 7) % 31 === 0 ? 0.9 : 0) + ((x * 5 - y * 3 + 900) % 43 === 0 ? -0.8 : 0) - Math.max(0, (46 - y) * 0.028) - Math.max(0, (x - 262) * 0.012), x, y));
    c_qLlena(R, 0, 0, 319, 17, (x, y) => c_qT(M, 0.9 + (x % 27 < 9 ? 0.8 : x % 27 === 9 ? -0.7 : 0) + (h(x >> 3, y, 242) - 0.5) * 0.4, x, y)); c_qLlena(R, 0, 18, 319, 24, (x, y) => (y === 18 || y === 24 ? C.k : c_qT(M, 2.9 - (y - 19) * 0.3 + (h(x >> 4, y, 243) - 0.5) * 0.7, x, y)));
    for (const x of [96, 198, 274]) c_qLlena(R, x - 4, 25, x + 4, 124, (a, b) => (Math.abs(a - x) === 4 ? C.k : c_qT(M, 3.4 - (a - x + 4) * 0.35 + (h(a, b >> 3, 244) - 0.5) * 0.7, a, b))); c_qLlena(R, 0, 114, 319, 124, (x, y) => (y === 114 ? M[5] : y === 124 ? C.k : c_qT(M, 2 + (x % 38 < 2 ? -1.2 : 0) + (h(x >> 3, y, 245) - 0.5) * 0.7, x, y)));
    // la estantería con los rollos de tiras de bambú, las bolsas de seda y las cajas de laca
    R.rect(5, 32, 90, 116, C.k); c_qLlena(R, 6, 33, 89, 115, (x, y) => c_qT(c_Q.laca, 0.8 + (h(x >> 1, y >> 2, 246) - 0.5) * 0.5, x, y)); for (let j = 0; j < 5; j++) { const y = 33 + j * 17; c_qLlena(R, 5, y + 14, 90, y + 16, (x, yy) => (yy === y + 14 ? M[5] : yy === y + 15 ? M[3] : C.k)); if (j > 4) continue; let x = 14; for (let k = 0; x < 84; k++) { const q = Math.floor(h(j, k, 247) * 5); if (q < 2) { c_qRollo(R, x, y + 13, k + j, true); if (h(j, k, 248) > 0.35) c_qRollo(R, x + 4, y + 6, k, true); x += 10; } else if (q < 4) { if (x > 76) break; c_qRollo(R, x + 4, y + 13, k + j, false); if (q === 3) c_qRollo(R, x + 5, y + 6, k + 1, false); x += 20; } else { const c = c_Q[k % 2 ? 'roja' : 'bronce']; c_qLlena(R, x - 4, y + 4, x + 4, y + 13, (a, b) => (Math.abs(a - x) === 4 || b === y + 4 ? C.k : c_qT(c, 3.4 - (a - x + 4) * 0.3 - (b === y + 8 ? 1.4 : 0), a, b))); x += 11; } } } for (const x of [5, 89]) R.linea(x, 32, x, 116, M[4]);
    // el paño de seda con montes y ríos pintados (un mapa sin letras) y la cítara colgada
    R.rect(110, 38, 184, 94, C.k); c_qLlena(R, 111, 39, 183, 93, (x, y) => (y < 42 || y > 90 ? M[y === 39 || y === 91 ? 5 : 3] : x < 114 || x > 180 ? c_Q.roja[2] : c_qT(c_Q.seda, 3.1 - Math.hypot(x - 128, y - 80) / 60 + (h(x, y >> 1, 249) - 0.5) * 0.5, x, y))); for (const [x, y, w] of [[126, 58, 8], [138, 55, 10], [160, 60, 9], [170, 74, 7], [124, 80, 7]]) for (let i = -w; i <= w; i++) { const j = Math.round((w - Math.abs(i)) * 0.8); R.pset(x + i, y - j, hex('#4a5a5a')); if (i > 0 && i % 2) for (let q = 0; q < j; q += 2) R.pset(x + i, y - q, hex('#8a9488')); } for (const [f, y] of [[0.13, 68], [0.1, 82]]) for (let x = 115; x < 180; x++) { const yy = Math.round(y + Math.sin(x * f) * 4); R.pset(x, yy, hex('#4a6a8a')); R.pset(x, yy + 1, hex('#8aa0a8')); }
    c_qSeda; R.rect(112, 100, 182, 109, C.k); c_qLlena(R, 113, 101, 181, 108, (x, y) => c_qT(c_Q.roja, 3.2 - (y - 101) * 0.3 - (x - 113) / 60, x, y)); for (let j = 0; j < 4; j++) R.linea(116, 102 + j * 2, 178, 102 + j * 2, j % 2 ? c_Q.oro[2] : c_Q.oro[4]); for (const x of [120, 166]) R.linea(x, 101, x, 108, c_Q.seda[4]);
    // el sombrero de bambú y la capa de viaje, colgados de su percha (el cronista recorrió el país), por debajo del rincón de Atom
    R.rect(284, 55, 316, 57, C.k); R.rect(285, 55, 315, 56, M[4]); for (const x of [291, 309]) R.rect(x, 58, x + 1, 60, M[3]); c_qSombra(R, 296, 82, 13, 24, 0.5);
    for (let j = 0; j < 42; j++) { const w = j < 3 ? 2 + j : Math.min(9, 5 + j * 0.13); for (let i = -Math.round(w); i <= w; i++) R.pset(292 + i, 60 + j, Math.abs(i) >= w - 0.6 || j === 41 ? C.k : c_qT(c_qRampa.z ?? (c_qRampa.z = c_qRampa('#141c34', '#20304e', '#30486c', '#466488', '#6484a4')), 2.1 + Math.sin(i * 1.1 + j * 0.05) * 1.1 - i * 0.05 + (j > 37 ? 1.4 : 0), 292 + i, 60 + j)); }
    for (let j = 0; j < 9; j++) { const w = 1 + j * 1.1; for (let i = -Math.round(w); i <= w; i++) R.pset(310 + i, 60 + j, j === 8 ? C.k : c_qT(c_Q.bambu, 2.6 - i * 0.16 + ((i + j * 2 + 40) % 4 < 2 ? 0.5 : -0.6), 310 + i, 60 + j)); } R.linea(303, 69, 310, 82, c_Q.roja[3]); R.linea(317, 69, 310, 82, c_Q.roja[2]);
    // el hueco de la celosía (el jardín se pinta vivo) y el rincón de la derecha: la tinaja con rollos y un taburete
    R.rect(203, 38, 269, 110, C.k); c_qTarima(R, 125, M, { tono: 2, refleja: 0.22, fx: 150 });
    c_qLlena(R, 14, 146, 186, 170, (x, y) => { const m = (170 - y) * 0.5, a = 14 + m, b = 186 - m; if (x < a || x > b) return null; const q = Math.min(x - a, b - x, (y - 146) * 1.5, (170 - y) * 1.5); return q < 1 ? C.k : q < 4 ? hex((x + y) % 4 < 2 ? '#3a4a6a' : '#2a3450') : c_qT(c_Q.bambu, 1.7 + ((x + (y >> 1) * 2) % 4 < 2 ? 0.5 : -0.4) + (h(x >> 3, y, 250) - 0.5) * 0.6, x, y); });
    for (const [x, y, s] of [[298, 146, 1.25], [277, 138, 0.8]]) { c_qSombra(R, x, y, 15 * s, 4, 0.8); [[-5, 10], [0, 14], [5, 9]].forEach(([i, a], k) => { c_qLlena(R, x + i - 3, y - Math.round(24 * s) - a, x + i + 3, y - Math.round(20 * s), (p, q) => (Math.abs(p - x - i) === 3 ? C.k : c_qT(c_Q.bambu, 3.4 - (p - x - i + 3) * 0.4 + (q % 6 === 0 ? -1.4 : 0), p, q))); void k; }); const F = [6, 6, 5, 6, 8, 10, 11, 12, 12, 12, 12, 11, 11, 10, 9, 8, 8, 7, 7, 6]; for (let j = 0; j < 22 * s; j++) { const w = Math.round(F[Math.min(19, Math.floor(j / s * 0.92))] * s); for (let i = -w; i <= w; i++) R.pset(x + i, y - Math.round(22 * s) + j + 1, Math.abs(i) === w ? C.k : c_qT(c_Q.piedra, 3.3 - (i + w) / w * 1.3 + (j < 2 ? 1 : 0) - (Math.abs(j - 9 * s) < 1 || Math.abs(j - 13 * s) < 1 ? 1 : 0), x + i, y + j)); } }
  }));
  // el jardín de bambú con la luna, detrás de la celosía
  const J = c_qFijo(R, 'q-jardin', () => { c_qCielo(R, 204, 39, 268, 109, c_qRampa('#10163a', '#1a2450', '#283a6a', '#3c5484', '#56729a'), 0.02); c_qLuz(R, 246, 58, 26, 24, [200, 215, 255], 0.7); R.disco(246, 58, 9, (x, y, d) => (d > 0.86 ? hex('#c0c8dc') : h(x >> 1, y >> 1, 251) > 0.78 ? hex('#d4d8e2') : hex('#f4f2ea'))); }); for (let y = 39; y < 110; y++) R.buf.set(J.subarray(y * 320 + 204, y * 320 + 269), y * 320 + 204);
  R.recorte([204, 39, 268, 109]); for (let k = 0; k < 2; k++) c_qNube(R, 196 + ((t * 2.2 + k * 48) % 96), 52 + k * 14, 17, 4, k + 60, [hex('#8a9cc4'), hex('#5a6c9c'), hex('#344670')]);
  for (let k = 0; k < 7; k++) { const x = 207 + k * 9.6 + h(k, 252) * 3, lej = k % 2 === 1, g = lej ? c_qRampa('#1c3044', '#2a4658', '#3c5e6a') : c_qRampa('#14302a', '#2c5a40', '#5a9060'), am = Math.sin(t * 0.9 + k * 1.3) * 3; for (let j = 0; j < 76; j++) { const u = j / 76, X = Math.round(x + am * u * u), y = 110 - j; R.pset(X, y, j % 13 === 0 ? g[0] : g[2]); R.pset(X + 1, y, g[1]); if (j % 13 === 1 && j > 14) for (const d of [-1, 1]) for (let q = 1; q < 9; q++) { const yy = y - 2 + Math.round(q * 0.7 + Math.sin(t * 2 + k + j + q * 0.3)); R.pset(X + d * q, yy, q < 5 ? g[2] : g[1]); if (q > 1 && q < 5) R.pset(X + d * q, yy + 1, g[1]); } } }
  for (let k = 0; k < 4; k++) { const x = 212 + k * 15 + Math.sin(t * 0.9 + k * 2) * 7, y = 92 + Math.sin(t * 1.3 + k) * 8; if (Math.sin(t * 2.2 + k * 1.9) > 0) { R.pset(Math.round(x), Math.round(y), hex('#e8f8a0')); R.pset(Math.round(x) + 1, Math.round(y), hex('#a0c060')); } }
  // la celosía: listones en cuadrícula con el cuadro doble del centro
  for (let x = 204; x <= 268; x++) for (let y = 39; y <= 109; y++) { const a = x - 204, b = y - 39, m = a % 16 === 0 || b % 14 === 0, cen = a > 16 && a < 48 && b > 14 && b < 56, bo = (a === 16 || a === 48) && b >= 14 && b <= 56 || (b === 14 || b === 56) && a >= 16 && a <= 48; if (bo || (m && !cen) || (cen && (a === 32 && (b < 22 || b > 48)))) R.pset(x, y, bo ? c_Q.madera[5] : c_Q.madera[a % 16 === 0 ? 2 : 3]); }
  R.recorte(null); for (let y = 37; y < 112; y++) { R.pset(202, y, c_Q.madera[5]); R.pset(270, y, c_Q.madera[2]); } for (let x = 201; x < 272; x++) { R.pset(x, 37, c_Q.madera[5]); R.pset(x, 111, c_Q.madera[5]); R.pset(x, 112, c_Q.madera[2]); }
  // la luna en la tarima, a cuadros, y el calor de la lámpara en la pared
  for (let y = 134; y < 166; y++) for (let x = 190; x < 280; x++) { const a = x - 200 - (y - 134) * 0.35, b = y - 134; if (a < 0 || a > 58 || a % 15 < 2 || b % 9 < 1 || ((x + y) & 1)) continue; R.pset(x, y, u_mezcla(R.pget(x, y), hex('#a8c0f0'), 0.34)); }
  c_qLuz(R, 48, 122, 104, 76, [255, 180, 96], 0.62 + Math.sin(t * 7.3) * 0.03 + Math.sin(t * 3.1) * 0.02);
  c_qMesaCronista(R, t, o); { const a = t * 2.6, x = 45 + Math.cos(a) * (9 + Math.sin(t * 1.7) * 4), y = 116 + Math.sin(a * 1.3) * 7, f = Math.floor(t * 12) % 2; R.pset(Math.round(x), Math.round(y), c_Q.seda[4]); R.pset(Math.round(x) - 1, Math.round(y) - f, c_Q.seda[2]); R.pset(Math.round(x) + 1, Math.round(y) - f, c_Q.seda[2]); }
  const e = o.escalaVision ?? 1; c_qVision(R, 184, 66, e, c_qLim(o.sueno ?? 0), t, [104, 138]);
  return { autor: [72, 149], mesa: { x0: 30, x1: 146, y: 138 }, tiras: [104, 142], vision: { x: 184, y: 66, w: Math.round(180 * e), h: Math.round(98 * e) }, libre: [180, 268] };
}

// el pincel de cronista: el mango de bambú con su cordón y el pelo mojado en tinta; (x, y) = la punta. Devuelve dónde va la mano
export function c_qPincel(R, x, y) {
  x = Math.round(x); y = Math.round(y); const g = c_Q.bambu; for (let j = 0; j < 9; j++) { const w = j < 2 ? 0 : j < 5 ? 1 : 2; for (let i = -w - 1; i <= w + 1; i++) R.pset(x + i + Math.round(j * 0.3), y - j, Math.abs(i) > w ? C.k : hex(j < 6 ? (i < 0 ? '#3a3448' : '#17121e') : (i < 0 ? '#8a6a4a' : '#5a4230'))); }
  for (let j = 9; j < 58; j++) { const X = x + Math.round(j * 0.3); R.pset(X - 3, y - j, C.k); R.pset(X + 3, y - j, C.k); for (let i = -2; i <= 2; i++) R.pset(X + i, y - j, j < 12 ? c_Q.roja[i < 0 ? 4 : 2] : j % 17 === 0 ? g[1] : c_qT(g, 3.9 - (i + 2) * 0.6, X + i, y - j)); } const X = x + 17; for (let i = -2; i <= 3; i++) R.pset(X + i, y - 58, C.k); return [x + 7, y - 21];
}

const c_qTIRA = { x0: 62, w: 13, n: 15, y0: 50, y1: 156, filas: 11 };

function c_qEscritorioCerca(R, t, o) {
  const Tt = c_qTIRA;
  R.copiar(c_qFijo(R, 'q-tiras', () => {
    const M = c_Q.madera;
    // el fondo en penumbra: la estantería con rollos, borrosa, y la pared
    c_qLlena(R, 0, 0, 319, 41, (x, y) => c_qT(c_qRampa('#1a1218', '#281c20', '#3a2a28', '#523c32', '#6e5240'), 1.1 + (h(x >> 3, y >> 2, 261) - 0.5) * 0.6 + (y > 34 ? -0.6 : 0) - (x > 270 ? 0.2 : 0), x, y)); for (let k = 0; k < 18; k++) { const r = 6 + h(k, 5) * 3, x = 8 + k * 16 - h(k, 6) * 3, y = 37.5 - r; if (x > 256) break; if (k % 5 === 3) { c_qLlena(R, Math.round(x - 7), 23, Math.round(x + 7), 37, (a, b) => c_qT(c_qRampa.v ?? (c_qRampa.v = c_qRampa('#1a1218', '#3a1a1c', '#582624', '#74382c')), 2.6 - (a - x + 7) * 0.13 - (b === 28 ? 1 : 0), a, b)); continue; } R.disco(x, y, r, (a, b, d) => (d > 0.88 ? hex('#1a1218') : c_qT(c_qRampa.w ?? (c_qRampa.w = c_qRampa('#2a1e1c', '#44332a', '#5e4834', '#7a6042')), 2.4 - (a - x + b - y) / r * 0.7 - (Math.floor(d * 4.4) % 2 ? 0.9 : 0), a, b))); if (k % 3 === 0) R.disco(x + 8, y - r - 2, 4.6, (a, b, d) => (d > 0.86 || b > 37 ? null : c_qT(c_qRampa.w ?? c_Q.madera, 2 - (a - x - 8) * 0.2 - (Math.floor(d * 3) % 2 ? 0.8 : 0), a, b)) ?? R.pget(a, b)); } c_qLlena(R, 0, 38, 262, 40, (x, y) => (y === 38 ? hex('#7a5a3e') : hex('#2a1c1a')));
    // la tabla de la mesa: vetas largas, nudos, arañazos y manchas de tinta vieja
    c_qLlena(R, 0, 42, 319, 171, (x, y) => { const v = Math.sin(y * 0.42 + Math.sin(x * 0.021 + (y >> 4)) * 2.2) * 0.8 + Math.sin(y * 1.31 + x * 0.013) * 0.4; let nu = 0; for (const [a, b] of [[34, 146], [284, 142], [22, 62]]) { const d = Math.hypot((x - a) / 2.2, y - b); if (d < 9) nu += Math.sin(d * 1.9) * 0.8; } return c_qT(M, 2.9 + v * 0.5 + nu + (h(x >> 2, y, 262) - 0.5) * 0.5 - (y < 46 ? 1 : 0) - (y % 43 === 0 ? 1.6 : 0), x, y); });
    for (let k = 0; k < 16; k++) R.pset(Math.round(262 + h(k, 263) * 50), Math.round(130 + h(k, 264) * 20), hex('#241616'));
    c_qLlena(R, 0, 172, 319, 179, (x, y) => (y === 172 ? c_Q.roja[5] : y === 179 ? C.k : (x + Math.abs(y - 176) * 2) % 12 < 2 ? c_Q.oro[3] : c_qT(c_Q.roja, 2.6 - (y - 173) * 0.2, x, y)));
    // las tiras: caña a caña, con sus nudos, el lomo de luz y los dos cordones que las atan
    c_qSombra(R, 160, 156, 112, 9, 0.6); for (let i = 0; i < Tt.n; i++) { const x = Tt.x0 + i * Tt.w, dy = Math.round((h(i, 265) - 0.5) * 3); for (let y = Tt.y0 + dy; y <= Tt.y1 + dy; y++) for (let q = 0; q < Tt.w; q++) { const nd = Math.abs((y - 60 - Math.floor(h(i, 266) * 40)) % 52) < 1; let c = q === Tt.w - 1 ? hex('#2e1c16') : c_qT(c_Q.bambu, (q === 0 ? 4.6 : q === 1 ? 4.3 : q > 9 ? 2.5 : 3.6) + (h(i, 267) - 0.5) * 0.7 + (h(x + q, y >> 3, 268) - 0.5) * 0.7 - (nd ? 1.4 : 0) - (y > Tt.y1 + dy - 2 ? 1.4 : 0), x + q, y); if (y === Tt.y0 + dy) c = c_Q.bambu[5]; R.pset(x + q, y, c); } for (const yy of [66, 140]) { for (let q = 0; q < Tt.w; q++) { const o1 = Math.round(Math.sin((q / Tt.w) * Math.PI) * 1.4) * (i % 2 ? 1 : -1); R.pset(x + q, yy + o1 - 1, c_Q.roja[4]); R.pset(x + q, yy + o1, c_Q.roja[q % 3 ? 3 : 1]); R.pset(x + q, yy + o1 + 1, c_Q.roja[0]); } } }
    // a la izquierda: los rollos atados y el cuchillo de bronce con su anilla (para raspar los errores)
    for (const [x, y] of [[28, 74], [30, 92], [26, 110]]) { c_qSombra(R, x, y + 9, 30, 4, 0.6); for (let j = -8; j <= 8; j++) for (let i = -28; i <= 26; i++) { if (x + i < 0) continue; const v = 3.8 - (j + 8) * 0.17; R.pset(x + i, y + j, Math.abs(j) === 8 || i === 26 ? C.k : c_qT(c_Q.bambu, v + (((j + 40) % 4) === 0 ? -1.4 : 0) - (i > 22 ? 1.1 : 0), x + i, y + j)); } for (const i of [-10, 12]) for (let j = -7; j < 8; j++) { R.pset(x + i, y + j, c_Q.roja[4]); R.pset(x + i + 1, y + j, c_Q.roja[2]); } }
    for (let i = 0; i < 40; i++) for (let j = -2; j <= 2; j++) if (i < 36 || Math.abs(j) < 2) R.pset(10 + i, 134 + j, Math.abs(j) === 2 ? C.k : i < 14 ? c_Q.madera[3 - j] : c_Q.bronce[j < 0 ? 5 : 3]); R.disco(8, 134.5, 5, (x, y, d) => (d > 0.8 ? C.k : d > 0.45 ? c_Q.oro[x + y < 142 ? 4 : 2] : null) ?? R.pget(x, y));
    // a la derecha: el tintero de piedra, el cuenco de agua y la lámpara
    c_qSombra(R, 288, 112, 26, 7, 0.7); c_qLlena(R, 266, 88, 312, 114, (x, y) => (x === 266 || x === 312 || y === 88 || y === 114 ? C.k : x < 268 || y < 90 ? c_Q.piedra[4] : x > 309 || y > 110 ? c_Q.piedra[1] : ((x - 289) / 17) ** 2 + ((y - 100) / 8) ** 2 < 1 ? (((x - 289) / 17) ** 2 + ((y - 100) / 8) ** 2 > 0.8 ? c_Q.piedra[0] : hex('#0f0c1a')) : c_qT(c_Q.piedra, 2.6 + (h(x, y, 269) - 0.5) * 0.6, x, y)));
    c_qSombra(R, 288, 78, 18, 4, 0.7); R.rect(277, 74, 299, 78, c_Q.oro[1]); R.rect(277, 74, 299, 75, c_Q.oro[4]); R.rect(285, 64, 291, 74, c_Q.oro[2]); R.rect(285, 64, 286, 74, c_Q.oro[4]); c_qLlena(R, 272, 58, 304, 64, (x, y) => { const m = (y - 58) * 1.3; return x < 272 + m || x > 304 - m ? null : y === 58 ? c_Q.oro[5] : c_qT(c_Q.oro, 3.8 - (x - 272) / 14, x, y); });
    c_qSombra(R, 284, 152, 14, 4, 0.6); R.disco(284, 142, 12, (x, y, d) => (d > 0.9 ? C.k : d > 0.72 ? c_qT(c_Q.barro, 4.4 - (x - 272 + y - 130) * 0.09, x, y) : hex('#4a7a94')));
  }));
  // la tinta que avanza: columna a columna, de derecha a izquierda, y de arriba abajo
  const total = Tt.n * Tt.filas, av = c_qLim(o.escribe ?? 0.5) * total, n = Math.floor(av), K1 = hex('#20141a'), K2 = hex('#4a3428'), sitio = (k) => { const col = Math.floor(k / Tt.filas), f = k % Tt.filas; return [Tt.x0 + (Tt.n - 1 - col) * Tt.w + 6, 56 + f * 9 + (56 + f * 9 > 61 ? 1 : 0) * 0 + (f > 0 ? 6 : 0) * 0 + (h(col, 270) - 0.5) * 1.5]; };
  for (let k = 0; k < Math.min(total, n); k++) { const [x, y] = sitio(k), Y = Math.round(y); if (Math.abs(Y - 66) < 4 || Math.abs(Y - 140) < 4) continue; c_qMarca(R, x, Y, k, n - k < 5 ? K1 : K2, 3); if (n - k < 4 && Math.sin(t * 6 + k) > 0) R.pset(x, Y, hex('#8a7a9a')); }
  // la lámpara, su luz, el brillo de la tinta y del agua
  c_qLlama(R, 288, 57, t, 1, 2); c_qLuz(R, 288, 66, 150, 100, [255, 184, 96], 0.42 + Math.sin(t * 7) * 0.025, [0, 48, 319, 171]); for (let i = 0; i < 9; i++) R.pset(282 + i + Math.round(Math.sin(t * 1.5) * 2), 97 + (i >> 2), i % 3 ? hex('#5a5878') : hex('#c8b8c0')); for (let k = 0; k < 2; k++) { const r = 3 + ((t * 2 + k * 2.5) % 5); for (let a = 0; a < 6.28; a += 0.1) R.pset(Math.round(284 + Math.cos(a) * r), Math.round(142 + Math.sin(a) * r * 0.9), hex('#9ac4d4')); }
  const [px, py] = sitio(Math.min(total - 1, n)), osc = o.escribe == null || o.pincel === false ? 0 : Math.sin(t * 9) * 1.4, punta = [Math.round(px + osc), Math.round(c_qLim(py, 54, 154))]; let mano = [punta[0] + 7, punta[1] - 21];
  const s = c_qLim(o.sueno ?? 0); if (s > 0) { c_qLuz(R, 160, 100, 120, 70, [180, 205, 255], s * 0.34); for (let k = 0; k < 60 * s; k++) { const v = (h(k, 271) + t * (0.1 + h(k, 272) * 0.14)) % 1, x = 66 + h(k, 273) * 188 + Math.sin(t * 1.6 + k) * 5, y = 150 - v * 126; if (y < 22 && x < 172) continue; R.pset(Math.round(x), Math.round(y), k % 3 ? hex('#b4ccf4') : hex('#ffffff')); if (k % 6 === 0) for (const d of [-1, 1]) { R.pset(Math.round(x) + d, Math.round(y), hex('#9ab4e0')); R.pset(Math.round(x), Math.round(y) + d, hex('#9ab4e0')); } } }
  if (o.pincel !== false) { c_qSombra(R, punta[0] + 4, punta[1] + 2, 7, 2, 0.5); mano = c_qPincel(R, punta[0], punta[1]); }
  return { punta, mano, tiras: { x0: Tt.x0, x1: Tt.x0 + Tt.n * Tt.w, y0: Tt.y0, y1: Tt.y1 }, tintero: [289, 100] };
}

const c_qPINTA = { palacio: { general: c_qPalacio, cerca: c_qPalacioCerca }, obras: { general: c_qObras, cerca: c_qTaller }, escritorio: { general: c_qEscritorio, cerca: c_qEscritorioCerca }, sala: { general: c_qSala, cerca: c_qSalaCerca } };

const f_pal = (a) => a.map(hex);

const F_B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

const F_TOBA = f_pal(['#2c2026', '#46342f', '#63493b', '#84664e', '#a58566', '#c2a27e', '#d8be98', '#ead6b2', '#f8ebcc']);

const F_CAL = f_pal(['#6a5c54', '#8f7f70', '#b3a28a', '#d0bfa2', '#e4d6ba', '#f2e8d0', '#fcf6e6']);

const F_MAD = f_pal(['#2a1812', '#482a1c', '#683e28', '#8a5836', '#ac7a4c', '#cea06c']);

const F_BARRO = f_pal(['#3e1e18', '#6a3424', '#96502f', '#bc7042', '#da9660', '#f2c090']);

const F_COBRE = f_pal(['#431c10', '#7c3c1c', '#b4642c', '#dc9444', '#f8c878', '#fff0c0']);

const F_PIEDRA = f_pal(['#3a3230', '#5a4e48', '#7e7064', '#a29282', '#c2b29c', '#dccdb4', '#f0e4cc']);

const F_PAJA = f_pal(['#6a4a1c', '#96702a', '#c49a3e', '#e4c25e', '#f8e08c']);

const F_K = hex('#241620'), F_BLANCO = hex('#fffaf0');

const f_bay = (x, y) => F_B4[(y & 3) * 4 + (x & 3)];

// un tono de una rampa con decimales, tramado
const f_t = (ramp, v, x, y) => { let i = Math.floor(v); if (v - i > f_bay(x, y)) i++; return ramp[i < 0 ? 0 : i >= ramp.length ? ramp.length - 1 : i]; };

const f_cl = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);

const f_mez = (a, b, u) => { const r = (a & 255) + ((b & 255) - (a & 255)) * u, g = ((a >> 8) & 255) + (((b >> 8) & 255) - ((a >> 8) & 255)) * u, bl = ((a >> 16) & 255) + (((b >> 16) & 255) - ((a >> 16) & 255)) * u; return (0xff000000 | (Math.round(bl) << 16) | (Math.round(g) << 8) | Math.round(r)) >>> 0; };

// ruido suave (celdas de 1 unidad), entre 0 y 1
const f_vn = (x, y, k = 0) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return lerp(lerp(h(i, j, k), h(i + 1, j, k), a), lerp(h(i, j + 1, k), h(i + 1, j + 1, k), a), b); };

// una marca de pico: trazos cortos en diagonal, con su lado hundido y su lado con luz (devuelve lo que sube o baja el tono)
const f_pico = (x, y, k = 0) => {
  const fila = Math.floor(y / 6), X = x + Math.floor(h(fila, k, 1) * 9), cx = Math.floor(X / 8), u = X - cx * 8, v = y - fila * 6;
  if (h(cx, fila, k + 2) < 0.3) return 0;
  const i = u - 1 - Math.floor(h(cx, fila, k + 4) * 3), L = 2 + Math.floor(h(cx, fila, k + 5) * 3), j = h(cx, fila, k + 3) > 0.2 ? v - 1 : 5 - v;
  return i === j && i >= 0 && i < L ? -0.85 : i === j + 1 && i >= 1 && i <= L ? 0.6 : 0;
};

// la toba: manchas anchas, marcas de pico, poros y granos claros
const f_toba = (x, y, k = 0) => (f_vn(x / 23, y / 17, k) - 0.5) * 1.3 + (f_vn(x / 7, y / 6, k + 9) - 0.5) * 0.6 + f_pico(x, y, k + 20) + (h(x, y, k + 31) < 0.012 ? -1.3 : h(x, y, k + 32) < 0.014 ? 0.9 : 0);

// un fondo fijo que se pinta una vez; f_capa lo copia dejando ver lo de detrás donde no se pintó nada
const F_FIJOS = new Map();

const f_fijo = (R, clave, pinta) => { let b = F_FIJOS.get(clave); if (!b) { b = { buf: R.nuevo(), ex: {} }; const prev = R.usar(b.buf); R.recorte(null); pinta(b.ex); R.recorte(null); R.usar(prev); F_FIJOS.set(clave, b); } return b; };

const f_capa = (R, b, y0 = 0, y1 = 179) => { const B = R.buf, S = b.buf; for (let i = y0 * 320, n = (y1 + 1) * 320; i < n; i++) if (S[i]) B[i] = S[i]; };

// la luz de una sala: base (número o mapa de 57.600) más luces [x, y, radio, fuerza]; la penumbra tira a violeta cálido (nunca
// a negro) y lo muy cercano a la llama se calienta. Tramada en ocho pasos
function f_luz(R, base, luces, o = {}) {
  const B = R.buf, [or, og, ob] = o.osc ?? [46, 26, 34], esMapa = typeof base !== 'number', n = luces.length;
  for (let y = 0, i = 0; y < 180; y++) for (let x = 0; x < 320; x++, i++) {
    let L = esMapa ? base[i] : base;
    for (let k = 0; k < n; k++) { const l = luces[k], dx = x - l[0], dy = y - l[1], r = l[2], d2 = dx * dx + dy * dy; if (d2 < r * r) { const g = 1 - Math.sqrt(d2) / r; L += l[3] * g * (0.45 + 0.55 * g); } }
    const b = F_B4[(y & 3) * 4 + (x & 3)], q = Math.min(1.5, Math.floor(L * 8 + b) / 8); if (q === 1) continue;
    const c = B[i]; let r = c & 255, g = (c >> 8) & 255, bl = (c >> 16) & 255;
    if (q < 1) { const p = q < 0 ? 0 : q, m = 0.2 + 0.8 * p, w = (1 - p) * 0.6; r = r * m + or * w; g = g * m * 0.97 + og * w; bl = bl * m * (0.86 + 0.14 * p) + ob * w; }
    else { const w = (q - 1) * 0.62; r += (255 - r) * w; g += (226 - g) * w; bl += (150 - bl) * w * 0.7; }
    B[i] = (0xff000000 | (Math.min(255, bl) << 16) | (Math.min(255, g) << 8) | Math.min(255, r)) >>> 0;
  }
}

// un resplandor tramado alrededor de una llama, que tiembla con t
function f_brillo(R, x, y, r, a, t, col = hex('#ffd890'), k = 0) {
  const rr = r * (1 + 0.05 * Math.sin(t * 7 + k * 2.1) + 0.04 * Math.sin(t * 11.3 + k));
  for (let j = -Math.ceil(rr); j <= rr; j++) for (let i = -Math.ceil(rr); i <= rr; i++) { const g = 1 - Math.hypot(i, j) / rr; if (g > 0 && g * a > f_bay(x + i, y + j)) { const c = R.pget(x + i, y + j); if (c) R.pset(x + i, y + j, f_mez(c, col, 0.16 + g * 0.3)); } }
}

// una llama: y es el pabilo; s 1 (candil), 2 (antorcha o brasero), 3 (hogar)
function f_llama(R, x, y, t, s = 1, k = 0) {
  const f = Math.floor(t * 8 + k * 1.7), a = [0, 1, 0, -1][f & 3], N = hex('#ff8a2a'), A = hex('#ffc84a'), W = hex('#fff6c8');
  if (s === 1) { R.pset(x, y, A); R.pset(x, y - 1, W); R.pset(x + (f % 3 === 0 ? a : 0), y - 2, f % 2 ? N : A); return; }
  const H = s * 3 + (f % 3);
  for (let j = 0; j <= H; j++) { const u = j / H, w = s * 0.95 * (1 - u) * (1 + 0.6 * u) + 0.2, c = Math.round(a * u * 1.4 + Math.sin(t * 9 + j * 0.8 + k) * u); for (let i = Math.ceil(-w); i <= w; i++) R.pset(x + i + c, y - j, u > 0.7 ? N : Math.abs(i) > w - 1 ? N : u > 0.35 ? A : W); }
}

// humo o vapor: volutas tramadas que suben desde (x, y); alto en px; col; dens 0–1
function f_humo(R, x, y, alto, t, o = {}) {
  const n = o.n ?? 7, c = o.col ?? hex('#d8ccc0'), v = o.v ?? 0.16, a = o.abre ?? 5, d = o.dens ?? 0.7;
  for (let k = 0; k < n; k++) { const u = ((t * v + k / n) % 1), px = x + Math.sin(u * 5 + k * 1.9 + t * 0.6) * (1 + u * a * 0.5) + u * (o.dx ?? 0), py = y - u * alto, r = (o.r ?? 1) + u * a * 0.6;
    for (let j = -Math.ceil(r); j <= r; j++) for (let i = -Math.ceil(r); i <= r; i++) if (Math.hypot(i, j) <= r && (1 - u) * d > f_bay(Math.round(px) + i, Math.round(py) + j)) { const X = Math.round(px) + i, Y = Math.round(py) + j; R.pset(X, Y, f_mez(R.pget(X, Y) || c, c, 0.55)); } }
}

// motas de polvo que flotan en una luz: caja [x0, y0, x1, y1]; si pasa(x, y) es falso, no se ven
function f_motas(R, [x0, y0, x1, y1], n, t, pasa, c = hex('#fff0c8')) {
  for (let k = 0; k < n; k++) { const x = Math.round(x0 + ((h(k, 1, 77) * (x1 - x0) + t * (1.5 + h(k, 2, 77) * 3) + Math.sin(t * 0.7 + k) * 3) % (x1 - x0))), y = Math.round(y0 + (((h(k, 3, 77) * (y1 - y0) - t * (1 + h(k, 4, 77) * 2)) % (y1 - y0)) + (y1 - y0)) % (y1 - y0)); if ((!pasa || pasa(x, y)) && Math.sin(t * 2 + k * 2.3) > -0.5) R.pset(x, y, f_mez(R.pget(x, y), c, 0.75)); }
}

// una vasija de barro (o de cobre): cx, suelo, alto, ancho máximo; con cuello, hombro, luz de la izquierda, filo y sombra
function f_vasija(R, cx, suelo, alto, ancho, ramp = F_BARRO, o = {}) {
  const hw = (u) => { const cu = o.cuello ?? 0.45; if (u < 0.13) return ancho / 2 * (cu + (u < 0.06 ? 0.12 : 0)); const v = (u - 0.13) / 0.87; return ancho / 2 * (cu + (1 - cu) * Math.sin(Math.min(1, v * 1.15 + 0.08) * Math.PI * 0.5 + (v > 0.45 ? (v - 0.45) * 1.7 : 0))); };
  if (!o.sinSombra) for (let i = -ancho / 2 - 1; i <= ancho / 2 + 3; i++) R.pset(cx + i, suelo + 1, o.sombra ?? hex('#4a362c'));
  for (let j = 0; j <= alto; j++) { const u = j / alto, w = hw(u), y = suelo - alto + j; for (let i = Math.floor(-w) - 1; i <= Math.ceil(w) + 1; i++) { const d = Math.abs(i); if (d > w + 0.9) continue; if (d > w || j === alto || j === 0) { R.pset(cx + i, y, F_K); continue; }
    const n = i / Math.max(1, w); let v = ramp.length * 0.62 - n * 1.6 - (u - 0.4) * 1.3; if (n > -0.62 && n < -0.3 && u > 0.2 && u < 0.6) v += 1.2; if (o.banda && Math.abs(u - o.banda) < 1.1 / alto) v -= 1.3; R.pset(cx + i, y, f_t(ramp, v, cx + i, y)); } }
  if (o.asas) for (const s of [-1, 1]) for (let j = 0; j < alto * 0.22; j++) { const x = cx + s * Math.round(hw(0.1) + 2 + Math.sin(j / (alto * 0.22) * Math.PI) * 1.4); R.pset(x, Math.round(suelo - alto * 0.92) + j, F_K); R.pset(x - s, Math.round(suelo - alto * 0.92) + j, ramp[2]); }
  if (o.tapa) { const w = Math.round(hw(0) + 1); for (let i = -w; i <= w; i++) { R.pset(cx + i, suelo - alto - 1, F_MAD[3]); R.pset(cx + i, suelo - alto - 2, Math.abs(i) < w ? F_MAD[4] : F_K); } R.pset(cx, suelo - alto - 3, F_K); }
}

// un saco lleno, con su cuello atado, arrugas y trama de arpillera
function f_saco(R, cx, suelo, alto, ancho, o = {}) {
  const ramp = o.ramp ?? f_pal(['#4e3a26', '#7a5e3c', '#a48456', '#c8a874', '#e2c896']);
  for (let i = -ancho / 2; i <= ancho / 2 + 3; i++) R.pset(cx + i, suelo + 1, hex('#4a362c'));
  for (let j = 0; j <= alto; j++) { const u = j / alto, y = suelo - alto + j, w = u < 0.14 ? ancho * 0.26 : u < 0.22 ? ancho * 0.15 : ancho / 2 * Math.min(1, 0.55 + (u - 0.22) * 1.5) * (u > 0.93 ? 0.94 : 1); for (let i = Math.floor(-w - 1); i <= w + 1; i++) { const d = Math.abs(i); if (d > w + 0.9) continue; if (d > w || j === alto || j === 0) { R.pset(cx + i, y, F_K); continue; } let v = 2.9 - i / w * 1.4 - (u - 0.5) * 1.1 + ((cx + i + y) % 3 === 0 ? -0.3 : 0) + (Math.sin(i * 1.1 + j * 0.5) > 0.86 ? -0.7 : 0); if (u >= 0.14 && u < 0.22) v = 0.8; R.pset(cx + i, y, f_t(ramp, v, cx + i, y)); } }
}

// una caja de madera con filo, vetas y luz arriba y a la izquierda
function f_madera(R, x0, y0, x1, y1, niv = 3, o = {}) {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { if (!o.sinFilo && (x === x0 || x === x1 || y === y0 || y === y1)) { R.pset(x, y, F_K); continue; } const a = o.vert ? x : y, b = o.vert ? y : x; let v = niv + (f_vn(b / 13, a / 1.6, 5 + (o.k ?? 0)) - 0.5) * 1.6; if (y === y0 + 1) v += 1; if (x === x0 + 1) v += 0.6; if (y === y1 - 1 || x === x1 - 1) v -= 0.9; if (o.tabla && a % o.tabla === 0) v -= 1.2; R.pset(x, y, f_t(o.ramp ?? F_MAD, v, x, y)); }
}

// una alfombra o tela tejida: el color de cada punto (u, v de 0 a 1) con franjas, rombos y dientes
const F_KILIM = [f_pal(['#7a1e24', '#b23230', '#e0a040', '#f0e0bc', '#28486a', '#2c1a22']), f_pal(['#1e3c5e', '#34628a', '#e8c878', '#f4ead0', '#b04030', '#1c1c30']), f_pal(['#5a4a1e', '#a07a2e', '#c84a34', '#f4e4c0', '#3a6a5a', '#2c2418'])];

const f_tejido = (u, v, p, n = 5) => { const P = F_KILIM[p % 3]; if (u < 0.03 || u > 0.97 || v < 0.05 || v > 0.95) return P[5]; if (u < 0.09 || u > 0.91) return (Math.floor(v * 14) & 1) ? P[3] : P[4]; const w = (u - 0.09) / 0.82 * n, a = Math.abs((w % 1) - 0.5) * 2, b = Math.abs(v - 0.5) * 2, d = a + b; return d < 0.28 ? P[3] : d < 0.55 ? P[4] : d < 0.8 ? P[2] : d < 0.95 ? P[5] : b > 0.82 ? P[2] : (Math.floor(w * 6) + Math.floor(v * 10)) % 5 === 0 ? P[0] : P[1]; };

// un tapiz o alfombra en el suelo, en perspectiva (más ancho abajo) o colgado (abre 0); con flecos
function f_alfombra(R, x0, y0, x1, y1, p, o = {}) {
  const ab = o.abre ?? 8; for (let y = y0; y <= y1; y++) { const v = (y - y0) / (y1 - y0), a = x0 - ab * v, b = x1 + ab * v; for (let x = Math.round(a); x <= b; x++) { let c = f_tejido((x - a) / (b - a), v, p, o.n ?? 5); if (h(x, y, 61) < 0.13) c = f_mez(c, F_K, 0.2); R.pset(x, y, c); }
    if (!o.colgado && (y & 1)) { R.pset(Math.round(a) - 1, y, F_CAL[4]); R.pset(Math.round(a) - 2, y, F_CAL[3]); R.pset(Math.round(b) + 1, y, F_CAL[4]); R.pset(Math.round(b) + 2, y, F_CAL[2]); } }
  if (o.colgado) for (let x = x0; x <= x1; x += 2) { R.pset(x, y1 + 1, F_CAL[4]); R.pset(x, y1 + 2, F_CAL[3]); }
}

// un sprite de texto con su filo oscuro alrededor (se guarda la forma ya con filo); dir -1 lo voltea; (x, suelo) = esquina
// de abajo a la izquierda. o.filo null: sin filo
const F_FORMAS = new Map();

function f_spr(R, filas, x, suelo, dic, o = {}) {
  let F = F_FORMAS.get(filas); if (!F) { const H = filas.length, W = Math.max(...filas.map((f) => f.length)), g = (i, j) => filas[j]?.[i] ?? '.'; F = []; for (let j = -1; j <= H; j++) for (let i = -1; i <= W; i++) { const c = g(i, j); if (c !== '.') F.push([i, j, c]); else if (g(i - 1, j) !== '.' || g(i + 1, j) !== '.' || g(i, j - 1) !== '.' || (j < H - 1 && g(i, j + 1) !== '.')) F.push([i, j, 0]); } F = { px: F, W, H }; F_FORMAS.set(filas, F); }
  const filo = o.filo === undefined ? F_K : o.filo, iz = o.dir === -1, y0 = Math.round(suelo) - F.H + 1; x = Math.round(x);
  for (const [i, j, c] of F.px) { const col = c === 0 ? filo : dic[c]; if (col == null) continue; if (c === 0 && j >= F.H) continue; R.pset(x + (iz ? F.W - 1 - i : i), y0 + j, col); }
}

const F_GENTE = {
  pie: ['..hhh..', '..hss..', '..sss..', '..ttt..', '.ttttt.', '.sttts.', '..ttt..', '..tut..', '..p.p..'],
  paso: ['..hhh..', '..hss..', '..sss..', '..ttt..', '.ttttt.', '.sttts.', '..ttt..', '.tt.t..', '.p...p.'],
  pieM: ['..vvv..', '.vvss..', '.vvss..', '..vtt..', '.ttttt.', '.sttts.', '..ttt..', '.ttutt.', '..p.p..'],
  pasoM: ['..vvv..', '.vvss..', '.vvss..', '..vtt..', '.ttttt.', '.sttts.', '..ttt..', '.tuttt.', '.p..p..'],
  obra: ['..hhh..', '..hss..', '..sss..', '..tttss', '.tttt..', '.stt...', '..ttt..', '..tut..', '..p.p..'],
  obra2: ['..hhh..', '..hss..', '..sss..', '..ttt..', '.ttttt.', '.stt.ss', '..ttt..', '..tut..', '..p.p..'],
  obraM: ['..vvv..', '.vvss..', '.vvss..', '..vttss', '.tttt..', '.stt...', '..ttt..', '.ttutt.', '..p.p..'],
  obra2M: ['..vvv..', '.vvss..', '.vvss..', '..vtt..', '.ttttt.', '.stt.ss', '..ttt..', '.ttutt.', '..p.p..'],
  carga: ['..cccc.', '.ccccc.', '..hhh..', '.shss..', '.ssss..', '..ttt..', '.ttttt.', '..ttt..', '..ttt..', '..tut..', '..p.p..'],
  carga2: ['..cccc.', '.ccccc.', '..hhh..', '.shss..', '.ssss..', '..ttt..', '.ttttt.', '..ttt..', '..ttt..', '.tt.t..', '.p...p.'],
  sienta: ['.hhh...', '.hss...', '.sss...', '.ttt...', 'ttttt..', '.ttsss.', '.uttttt', '.....p.'],
  sientaM: ['.vvv...', 'vvss...', 'vvss...', '.vtt...', 'ttttt..', '.ttsss.', '.uttttt', '.....p.'],
  nino: ['.hhh.', '.hss.', '.sss.', '.ttt.', 'sttts', '.ttt.', '.p.p.'],
  nino2: ['.hhh.', '.hss.', '.sss.', 'sttts', '.ttt.', '.tut.', 'p...p'],
};

const F_ROPA = f_pal(['#b03a30', '#3a6a9a', '#d8a038', '#5a7a46', '#8a4a7a', '#e8dcc0', '#c86a34', '#2e6a6a', '#7a5638', '#9ab0c0']), F_PIELES = f_pal(['#e8b088', '#d89c70', '#c0845a', '#f0c09c']), F_PELOS = f_pal(['#2a1a16', '#4a2c1c', '#6a4426', '#8a8078']), F_VELOS = f_pal(['#f4ead4', '#a8c0d0', '#d8a888', '#c04a3c', '#f0d088']);

// f_gente(R, x, suelo, t, { k, pose: 'pie'|'anda'|'obra'|'carga'|'sienta'|'nino', dir, ritmo }): x es el centro
function f_gente(R, x, suelo, t, o = {}) {
  const k = o.k ?? 0, M = h(k, 3, 91) > 0.52, dir = o.dir ?? 1, f = Math.floor(t * (o.ritmo ?? 5) + k * 0.7) & 1, p = o.pose ?? 'pie';
  const N = p === 'anda' ? (f ? 'paso' : 'pie') + (M ? 'M' : '') : p === 'obra' ? (Math.floor(t * (o.ritmo ?? 2.4) + k * 0.7) & 1 ? 'obra2' : 'obra') + (M ? 'M' : '') : p === 'carga' ? (o.quieto ? 'carga' : f ? 'carga2' : 'carga') : p === 'sienta' ? (M ? 'sientaM' : 'sienta') : p === 'nino' ? (o.quieto ? 'nino' : f ? 'nino2' : 'nino') : M ? 'pieM' : 'pie';
  const T1 = F_ROPA[Math.floor(h(k, 4, 91) * 10)], dic = { h: F_PELOS[Math.floor(h(k, 5, 91) * 4)], s: F_PIELES[Math.floor(h(k, 6, 91) * 4)], t: T1, u: f_mez(T1, F_K, 0.35), v: F_VELOS[Math.floor(h(k, 7, 91) * 5)], p: hex('#4a3026'), c: o.bulto ?? F_VELOS[Math.floor(h(k, 8, 91) * 5)] };
  const bota = p === 'pie' || p === 'sienta' ? (Math.sin(t * 2.2 + k * 1.7) > 0.93 ? 1 : 0) : 0, F = F_GENTE[N], ancho = F[0].length;
  f_spr(R, F, x - (ancho >> 1), suelo - (p === 'sienta' ? 0 : bota), dic, { dir, filo: o.filo });
}

// quien duerme bajo una manta: 13 × 5 px, con la cabeza a la izquierda (dir 1); la manta sube y baja al respirar
function f_duerme(R, x, suelo, t, k = 0, dir = 1) {
  const r = Math.sin(t * 1.6 + k) > 0.2 ? 1 : 0, c = F_ROPA[Math.floor(h(k, 4, 92) * 10)], c2 = f_mez(c, F_K, 0.35), cl = f_mez(c, F_BLANCO, 0.35), X = (i) => (dir > 0 ? x + i : x + 13 - i);
  for (let i = 0; i <= 13; i++) { R.pset(X(i), suelo, F_K); R.pset(X(i), suelo - 1, i < 4 ? F_CAL[5] : c2); }
  for (let i = 4; i <= 13; i++) { const a = i > 5 && i < 11 ? 3 + r : 3; for (let j = 2; j <= a; j++) R.pset(X(i), suelo - j, (i + j) % 4 === 0 ? cl : c); R.pset(X(i), suelo - a - 1, F_K); }
  for (let i = 1; i <= 3; i++) { R.pset(X(i), suelo - 2, F_PIELES[k % 4]); R.pset(X(i), suelo - 3, i === 1 ? F_PELOS[k % 3] : F_PIELES[k % 4]); R.pset(X(i), suelo - 4, F_PELOS[k % 3]); } R.pset(X(0), suelo - 2, F_CAL[4]); R.pset(X(0), suelo - 3, F_PELOS[k % 3]);
}

const F_BICHOS = {
  cabra: ['.....H..', '.....BBB', 'T.BBBBB.', '.BBBBB..', '.BBBBB..', '.B...B..'], cabra2: ['........', '.....HB.', 'T.BBBBBB', '.BBBBBB.', '.BBBBB..', '.B...B..'],
  burro: ['.........G.G', '.........GGG', '........GGGW', '.GGGGGGGGG..', 'TGGGGGGGG...', 'TGGGGGGGG...', '.GWWWWGG....', '.G.G..G.G...', '.G.G..G.G...'],
  burroP: ['.........G.G', '.........GGG', '..CCCC..GGGW', '.CCCCCCGGG..', 'TGCCCCGGG...', 'TGGGGGGGG...', '.GWWWWGG....', '.G.G..G.G...', '..GG...GG...'],
  gallina: ['....R.', 'W..WWO', 'WWWWW.', '.WWW..', '..O...'], gallina2: ['......', 'W.....', 'WWWWR.', '.WWWWO', '..O...'],
};

const F_CABRAS = [['#e8dcc4', '#8a7458'], ['#7a5236', '#d8c0a0'], ['#3e3236', '#c8b89c'], ['#c89c6a', '#5a4030']].map(f_pal);

function f_bicho(R, tipo, x, suelo, t, o = {}) {
  const k = o.k ?? 0; if (tipo === 'cabra') { const [b, c] = F_CABRAS[k % 4]; f_spr(R, Math.sin(t * (1.3 + (k % 3) * 0.4) + k * 2) > 0 ? F_BICHOS.cabra : F_BICHOS.cabra2, x, suelo, { B: b, H: c, T: b }, o); }
  else if (tipo === 'gallina') f_spr(R, Math.sin(t * 5 + k * 2) > 0.2 ? F_BICHOS.gallina2 : F_BICHOS.gallina, x, suelo, { W: k % 2 ? hex('#c8743a') : F_BLANCO, R: hex('#d83a30'), O: hex('#f0a830') }, o);
  else f_spr(R, o.anda && Math.floor(t * 5 + k) & 1 || o.carga ? F_BICHOS.burroP : F_BICHOS.burro, x, suelo, { G: k % 2 ? hex('#7a665a') : hex('#94867c'), W: hex('#e4d8c8'), T: hex('#3a2c2a'), C: o.carga ? [hex('#b84a34'), hex('#d8b060'), hex('#4a6a8a')][k % 3] : k % 2 ? hex('#7a665a') : hex('#94867c') }, o);
}

const F_CABRA20 = ['.............h.h....', '............h.h.....', '............LBBB....', 'T..........LBBeBB...', 'TT.........LBBBBBB..', '.B.LLLLLLLLLBBBBB...', '.BLBBBBBBBBBBB.W....', '.BBBBBBBBBBBBB.W....', '.BBBBBBBBBBBB.......', '.DBBBBBBBBBBB.......', '.DBBDDDDDBBBB.......', '..DB.....DBB........', '..D.B....D.B........', '..D.B....D.B........', '..N.N....N.N........'];

const F_CABRA20B = ['....................', '....................', 'T...................', 'TT..........h.h.....', '.B.LLLLLLL.h.h......', '.BLBBBBBBBLLBBB.....', '.BBBBBBBBBBBBeBB....', '.BBBBBBBBBBBBBBBB...', '.BBBBBBBBBBBBBBB....', '.DBBBBBBBBBB.W......', '.DBBDDDDDBBB........', '..DB.....DBB........', '..D.B....D.B........', '..D.B....D.B........', '..N.N....N.N........'];

const F_BURRO30 = ['......................G.G.....', '......................GgG.....', '......................GgGG....', '.....................MGGGGG...', '....................MMGGeGGG..', '...................MMGGGGGGGW.', '..................MMGGGGGGGWW.', '..LLLLLLLLLLLLLLLMMGGGGG..WW..', '.LGGGGGGGGGGGGGGGMGGGGG.......', 'TGGGGGGGGGGGGGGGGGGGGG........', 'T.GGGGGGGGGGGGGGGGGGG.........', 'T.GGGGGGGGGGGGGGGGGGG.........', 'T.GGGGGGGGGGGGGGGGGG..........', 'K.DGGGWWWWWWWWGGGGGG..........', '..DGG.........DGGGG...........', '..DGG..........DGG............', '..D.GG.........D.G............', '..D.GG.........D.G............', '..D..G.........D.G............', '..D..G.........D.G............', '..N..N.........N.N............'];

function f_cabra(R, x, suelo, t, o = {}) { const k = o.k ?? 0, [b, c] = F_CABRAS[k % 4]; for (let i = 2; i < 16; i++) R.pset(x + (o.dir === -1 ? 3 : 0) + i, suelo + 1, o.sombra ?? F_TOBA[2]); f_spr(R, Math.sin(t * 1.1 + k * 2.2) > 0.1 ? F_CABRA20B : F_CABRA20, x, suelo, { B: b, L: f_mez(b, F_BLANCO, 0.3), D: f_mez(b, F_K, 0.35), h: c, T: b, W: f_mez(b, F_BLANCO, 0.5), e: F_K, N: hex('#2e2224') }, o); }

function f_burro(R, x, suelo, t, o = {}) { const g = o.k ? hex('#7a665a') : hex('#94867c'); for (let i = 2; i < 22; i++) R.pset(x + (o.dir === -1 ? 8 : 0) + i, suelo + 1, o.sombra ?? F_TOBA[2]); f_spr(R, F_BURRO30, x, suelo, { G: g, L: f_mez(g, F_BLANCO, 0.28), D: f_mez(g, F_K, 0.35), M: hex('#3a2c2a'), g: hex('#d8a898'), W: hex('#ece0d0'), T: hex('#3a2c2a'), K: hex('#2a1c1c'), e: F_K, N: hex('#2a1c1c') }, o);
  const X = (i) => (o.dir === -1 ? x + 29 - i : x + i); if (Math.sin(t * 1.7 + (o.k ?? 0)) > 0.86) { R.pset(X(24), suelo - 20, F_K); R.pset(X(25), suelo - 18, g); } if (Math.sin(t * 3) > 0.4) { R.pset(X(-1), suelo - 9, hex('#3a2c2a')); R.pset(X(-1), suelo - 8, hex('#3a2c2a')); } }

// nubes de tres tonos: grupos de bolas con la base plana, que cruzan a su velocidad; pasa(x, y): dónde hay cielo
const F_NUBES = new Map();

function f_nube(R, x, y, ancho, k, tonos, pasa) {
  const cl = ancho + '/' + k; let N = F_NUBES.get(cl);
  if (!N) { N = []; const al = Math.round(ancho * 0.34), B = []; for (let i = 0; i < 9; i++) { const u = (i + 0.7 + (h(k, i, 82) - 0.5) * 0.8) / 9.4, r = Math.max(2.4, al * (0.2 + 0.42 * Math.pow(Math.sin(u * Math.PI), 1.2) * (0.35 + h(k, i, 81) * 0.95))); B.push([u * ancho, al - r * (0.35 + 0.65 * h(k, i, 83) * Math.sin(u * Math.PI)), r]); }
    for (let j = 0; j <= al; j++) for (let i = 0; i < ancho; i++) { let m = -9; for (const [a, b, r] of B) { const d = Math.hypot((i - a) * 0.8, j - b); if (d < r) m = Math.max(m, (r - d) / r * 0.7 - (j - b) / r * 0.75 - (i - a) / r * 0.2); } if (m > -9) { const v = 1.1 + m * 1.5 - (j / al) * 0.9, q = Math.floor(v + f_bay(i, j)); N.push([i, j, f_cl(q, 0, 2)]); } } F_NUBES.set(cl, N); }
  x = Math.round(x); for (const [i, j, c] of N) if (!pasa || pasa(x + i, y + j)) R.pset(x + i, y + j, tonos[c]);
}

// un pájaro lejano que aletea
const f_ave = (R, x, y, t, k, c) => { x = Math.round(x); y = Math.round(y); const a = Math.floor(t * 6 + k) % 2; R.pset(x, y, c); R.pset(x - 1, y - (a ? 1 : 0), c); R.pset(x + 1, y - (a ? 1 : 0), c); R.pset(x - 2, y - (a ? 1 : -1), c); R.pset(x + 2, y - (a ? 1 : -1), c); };

// una nube de polvo tramada: centro, radio, densidad 0–1
function f_polvo(R, cx, cy, r, d, t, c = hex('#f4e6c8'), k = 0) { for (let j = -Math.ceil(r * 0.8); j <= r * 0.8; j++) for (let i = -Math.ceil(r); i <= r; i++) { const q = 1 - Math.hypot(i, j * 1.25) / r + Math.sin(i * 0.5 + t * 2 + k) * 0.12 + Math.sin(j * 0.6 - t * 1.6 + k) * 0.12; if (q > 0 && q * d * 1.5 > f_bay(cx + i, cy + j)) { const X = Math.round(cx + i), Y = Math.round(cy + j), p = R.pget(X, Y); if (p) R.pset(X, Y, f_mez(p, c, 0.35 + q * 0.4)); } } }

// un hueco con arco: ¿está (x, y) dentro del vano de x0 a x1 con la clave en y0 y el suelo en y1? r: alto del arco
const f_arco = (x, y, x0, y0, x1, y1, r = (x1 - x0) / 2) => { if (x < x0 || x > x1 || y > y1 || y < y0) return false; if (y >= y0 + r) return true; const u = (x - (x0 + x1) / 2) / ((x1 - x0) / 2 + 0.5), v = (y0 + r - y) / (r + 0.5); return u * u + v * v <= 1; };

// el pueblo que se ve por la ventana: cielo, tejados planos, chimeneas de roca, minarete y álamos
function f_pueblo(R, ex) {
  const cielo = f_pal(['#5aa0d8', '#7cb8e4', '#a4d0ec', '#d0e6ee', '#f0eedc']); ex.cielo = new Set(cielo);
  for (let y = 40; y < 104; y++) for (let x = 58; x < 116; x++) R.pset(x, y, f_t(cielo, (y - 42) / 9.5, x, y));
  for (let x = 58; x < 116; x++) { const m = 83 - Math.round(9 * Math.exp(-(((x - 74) / 11) ** 2)) + 3 * f_vn(x / 6, 1, 3)); for (let y = m; y < 104; y++) R.pset(x, y, f_t(f_pal(['#8a94b4', '#a4aac4', '#c4c4d4']), 0.6 + (y - m) / 9 + (x < 74 ? 0.8 : 0), x, y)); if (Math.abs(x - 74) < 6) for (let y = m; y < m + 3 + (x & 1); y++) R.pset(x, y, F_BLANCO); }
  for (const [x, b, a, w] of [[64, 92, 14, 5], [110, 93, 17, 6], [104, 92, 11, 4]]) for (let j = 0; j < a; j++) { const u = j / a, hw = w * (0.25 + 0.75 * u); for (let i = Math.round(-hw); i <= hw; i++) R.pset(x + i, b - a + j, f_t(F_TOBA, j < 3 ? 2 : 6.4 - i / hw * 1.4, x + i, b - a + j)); }
  for (const [x, y, w, a, k] of [[58, 82, 13, 22, 1], [70, 77, 12, 27, 2], [81, 83, 13, 21, 3], [101, 80, 15, 24, 4], [64, 88, 15, 16, 5], [80, 90, 14, 14, 6], [95, 88, 17, 16, 7], [70, 96, 26, 8, 8]]) { for (let j = 0; j < a; j++) for (let i = 0; i < w; i++) R.pset(x + i, y + j, j === 0 ? F_TOBA[8] : f_t(F_TOBA, (i > w - 4 ? 4.6 : 6.4) + (h(x + i, y + j, k) - 0.5) * 0.8 - (j % 4 === 0 ? 0.5 : 0), x + i, y + j)); for (let q = 2; q < w - 4; q += 5) { R.rect(x + q, y + 3, x + q + 1, y + 5, F_TOBA[1]); } }
  R.rect(92, 56, 95, 92, F_CAL[4]); R.rect(95, 56, 95, 92, F_CAL[2]); R.rect(92, 56, 92, 92, F_CAL[6]); R.rect(91, 66, 96, 67, F_CAL[3]); R.rect(91, 68, 96, 68, F_CAL[1]); R.rect(93, 61, 94, 65, F_TOBA[2]);
  for (let j = 0; j < 7; j++) for (let i = -Math.floor(j / 3); i <= Math.floor(j / 3); i++) R.pset(93 + i, 49 + j, i > 0 ? hex('#5a6a80') : hex('#8898ac')); R.pset(93, 48, hex('#f0c850'));
  for (let i = -5; i <= 5; i++) for (let j = 0; j < 5; j++) if (Math.hypot(i / 5.5, (4 - j) / 5) <= 1) R.pset(101 + i, 84 + j, f_t(f_pal(['#5a6a80', '#8898ac', '#b8c4d0']), 1.6 - i / 4, 101 + i, 84 + j));
  for (const x of [79, 89]) for (let j = 0; j < 16; j++) { const w = j < 3 ? 0 : j < 12 ? 1 : 0; for (let i = -w; i <= w; i++) R.pset(x + i, 80 + j, j > 13 ? F_MAD[2] : (i + j) % 3 ? hex('#5a8a48') : hex('#7aaa58')); }
}

// el paramento: hiladas de sillares de toba; devuelve la piedra (bx, by, id) y la junta de cada punto
const f_sillar = (x, y) => { const f = Math.floor((y - 52) / 12), v = y - 52 - f * 12, X = x + Math.floor(h(f, 2, 41) * 17); let c = Math.floor(X / 17), u = X - c * 17; const corte = 5 + Math.floor(h(c, f, 42) * 8), parte = h(c, f, 43) > 0.6; let id = c * 2, a = 0, b = 16; if (parte) { if (u >= corte) { id++; a = corte; } else b = corte - 1; } return { id: id * 31 + f * 7, junta: v === 0 || u === a, luz: v === 1 || u === a + 1, bajo: v === 11 || u === b, cx: x - u + (a + b) / 2, cy: 52 + f * 12 + 6, fila: f }; };

const F_HUECO = { x0: 170, y0: 60, x1: 240, y1: 158, cx: 205, cy: 116 };

// cuándo cae cada punto de la pared (0 = el primero, > 1 = nunca): por sillares enteros, desde el centro, con el borde roto
const f_umbral = (x, y) => { const s = f_sillar(x, y), d = Math.hypot((s.cx - F_HUECO.cx) / 33, (s.cy - F_HUECO.cy) / 52); return d * 0.92 + (h(s.id, 1, 44) - 0.5) * 0.3 + (f_vn(x / 3.4, y / 3.4, 45) - 0.5) * 0.3 + (x < 172 || x > 238 || y < 61 ? 2 : 0) + (y > 146 ? -0.05 : 0); };

function f_casaGeneral(R, t, o) {
  const rot = f_cl(o.rotura ?? 0), vent = f_fijo(R, 'casa-ventana', (ex) => f_pueblo(R, ex));
  // lo de fuera: nubes de tres tonos, pájaros y ropa tendida en una azotea
  { const B = R.buf, S = vent.buf; for (let y = 40; y < 104; y++) for (let x = 58; x < 116; x++) B[y * 320 + x] = S[y * 320 + x]; const cie = vent.ex.cielo, pasa = (x, y) => x > 57 && x < 116 && y < 84 && cie.has(S[y * 320 + x]), W = [hex('#c8d8e8'), hex('#ecf2f4'), F_BLANCO];
    f_nube(R, 40 + ((t * 1.6 + 26) % 90), 48, 26, 1, W, pasa); f_nube(R, 34 + ((t * 0.9 + 60) % 96), 62, 20, 2, W, pasa); f_nube(R, 40 + ((t * 2.4 + 5) % 90), 43, 14, 3, W, pasa);
    for (let k = 0; k < 4; k++) { const x = 54 + ((t * 7 + k * 5 + 12) % 70), y = 58 + k * 2 + Math.sin(t * 1.5 + k) * 2; if (pasa(Math.round(x), Math.round(y)) && x > 60 && x < 113) f_ave(R, x, y, t, k, hex('#4a5068')); }
    for (let k = 0; k < 4; k++) { const s = Math.round(Math.sin(t * 2.6 + k * 0.8)); for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) R.pset(83 + k * 4 + i + (j > 2 ? s : 0), 84 + j, [hex('#d84a3a'), F_BLANCO, hex('#4a86b8'), hex('#f0c050')][k]); } }
  const sala = f_fijo(R, 'casa-sala', () => f_salaCasa(R)); f_capa(R, sala);
  // ── la pared que se abre ──
  if (rot > 0) f_rotura(R, t, rot);
  // ── lo que se mueve en la habitación ──
  // las cortinas de encaje, que respiran
  for (const [x0, s] of [[60, 1], [113, -1]]) for (let y = 47; y < 100; y++) { const w = 5 + Math.round(Math.sin(y * 0.09 + 0.4) * 2 + Math.sin(t * 1.1 + y * 0.07) * (y - 47) * 0.045); for (let i = 0; i <= w; i++) { const x = x0 + s * i; if (x > 113 || x < 60) continue; const v = (i + Math.floor(y * 0.12)) % 3; if (i === w) R.pset(x, y, F_CAL[3]); else if (v || (x + y) % 4) R.pset(x, y, v === 0 ? F_CAL[4] : (x * 3 + y * 5) % 11 === 0 ? F_CAL[3] : F_BLANCO); } }
  // el péndulo del reloj, el vapor de la tetera y el rabo del gato que duerme en el diván
  { const a = Math.sin(t * 3.1) * 0.5; R.linea(147, 54, Math.round(147 + Math.sin(a) * 8), Math.round(54 + Math.cos(a) * 8), F_COBRE[2]); R.disco(148 + Math.sin(a) * 8, 63 + Math.cos(a) * 1, 1.6, F_COBRE[4]); }
  f_humo(R, 137, 104, 22, t, { col: F_BLANCO, n: 6, abre: 3, dens: 0.6 });
  { const y = 124 + (Math.sin(t * 1.8) > 0.3 ? 0 : 1), G = [hex('#d8843a'), hex('#f0b060'), hex('#a85a24')]; for (let i = -7; i <= 7; i++) for (let j = 0; j < 7; j++) if (Math.hypot(i / 7.5, (j - 6) / 6.5) <= 1) R.pset(108 + i, y + j, Math.hypot(i / 7.5, (j - 6) / 6.5) > 0.86 ? F_K : i % 4 === 0 ? G[2] : j < 3 ? G[1] : G[0]); R.pset(102, y, F_K); R.pset(105, y - 1, F_K); R.rect(102, y + 1, 105, y + 4, G[1]); R.pset(103, y + 3, F_K); const c = Math.round(Math.sin(t * 2.2) * 2); for (let i = 0; i < 6; i++) R.pset(115 + i, 129 + Math.round(Math.sin(i * 0.6) * c * 0.6), i > 4 ? F_BLANCO : G[0]); }
  // la bombilla que cuelga y las ristras de pimientos: se mecen
  { const a = Math.sin(t * 1.2) * 1.6 + (o.golpe ? Math.sin(t * 22) * o.golpe * 2 : 0); for (let y = 20; y < 38; y++) R.pset(Math.round(206 + a * (y - 20) / 18), y, F_K); const x = Math.round(206 + a); R.rect(x - 1, 38, x + 1, 39, F_COBRE[2]); R.disco(x + 0.5, 42.5, 2.6, hex('#fff4c0')); R.pset(x, 42, F_COBRE[3]); R.pset(x - 1, 41, F_BLANCO);
    for (let j = 0; j < 4; j++) for (let i = -4 - j; i <= 4 + j; i++) if (j === 3 || Math.abs(i) > 2) R.pset(x + i, 37 + j - 1, j === 3 ? hex('#2e6a5a') : hex('#4a9a80')); }
  for (const [x, n, k, c] of [[122, 11, 1, '#c82c28'], [128, 8, 2, '#e87830'], [134, 10, 3, '#c82c28'], [163, 7, 4, '#6a3a6a']]) for (let j = 0; j < n; j++) { const X = Math.round(x + Math.sin(t * 1.1 + k) * j * 0.12), y = 21 + j * 2; R.pset(X, y, hex(c)); R.pset(X + (j & 1 ? 1 : -1), y, hex(c)); R.pset(X + (j & 1 ? 1 : -1), y + 1, f_mez(hex(c), F_K, 0.4)); }
  // el rayo de sol de la ventana, con su polvo, hasta el suelo
  const enRayo = (x, y) => { const u = (y - 60) / 110, a = 70 + u * 66, b = 106 + u * 78; return y > 60 && x > a && x < b; };
  for (let y = 62; y < 176; y++) { const u = (y - 60) / 110, a = Math.round(70 + u * 66), b = Math.round(106 + u * 78); for (let x = a; x <= b; x++) { if (x < 116 && y < 104) continue; const e = Math.min(x - a, b - x) / 8; if (Math.min(1, e) * 0.34 > f_bay(x, y) && ((x - a) % 18 > 2)) R.pset(x, y, f_mez(R.pget(x, y), hex('#fff2c0'), y > 152 ? 0.4 : 0.2)); } }
  f_motas(R, [80, 64, 190, 172], 34, t, enRayo);
  if (o.polvo ?? (rot > 0 && rot < 1)) { const d = typeof o.polvo === 'number' ? o.polvo : 0.75; for (let k = 0; k < 5; k++) f_polvo(R, 205 + Math.sin(k * 2.4 + t * 0.4) * 26, 150 - k * 11 + Math.sin(t * 0.9 + k) * 3, 13 + (k % 3) * 4, d * (0.8 - k * 0.1), t, undefined, k); }
  if (o.golpe > 0) { const g = o.golpe; for (let k = 0; k < 12; k++) { const a = k / 12 * 6.28, r = 4 + (1 - g) * 18 * (0.6 + h(k, 2, 5) * 0.6); R.rect(Math.round(200 + Math.cos(a) * r), Math.round(116 + Math.sin(a) * r * 0.8 + (1 - g) * 8), Math.round(201 + Math.cos(a) * r), Math.round(117 + Math.sin(a) * r * 0.8 + (1 - g) * 8), k % 2 ? F_TOBA[7] : F_TOBA[4]); } f_polvo(R, 200, 116, 12 * (1.3 - g * 0.5), g, t); }
}

// el hueco que abre el mazo: sillar a sillar, con el canto roto de la pared, lo que cae y los escombros
function f_rotura(R, t, rot) {
  const { x0, y0, x1, y1 } = F_HUECO, det = f_fijo(R, 'casa-detras', () => f_detras(R)), U = f_fijo(R, 'casa-umbral', (ex) => { ex.u = new Float32Array(57600).fill(9); for (let y = y0 - 4; y < 152; y++) for (let x = x0 - 5; x <= x1 + 5; x++) ex.u[y * 320 + x] = f_umbral(x, y); }).ex.u;
  const B = R.buf, D = det.buf, r = rot * 0.98 - 0.02, hay = (x, y) => y < 152 && U[y * 320 + x] < r;
  for (let y = y0; y < 152; y++) for (let x = x0; x <= x1; x++) { const i = y * 320 + x;
    if (U[i] < r) { if (!hay(x, y - 1)) B[i] = F_K; else if (!hay(x, y - 3) || !hay(x, y - 2)) B[i] = F_TOBA[1]; else if (!hay(x - 1, y) || !hay(x - 3, y)) B[i] = f_t(F_TOBA, 2.4, x, y); else if (!hay(x + 1, y)) B[i] = F_TOBA[8]; else if (!hay(x + 3, y) || !hay(x + 2, y)) B[i] = f_t(F_TOBA, 6.4 + (h(x >> 1, y >> 1, 7) - 0.5) * 2, x, y); else B[i] = D[i]; }
    else if (U[i] < r + 0.045) B[i] = f_mez(B[i], F_K, h(x, y, 8) > 0.5 ? 0.4 : 0.15); }
  // las primeras grietas, antes de que caiga nada, y las que rodean el hueco después
  for (let k = 0; k < 9; k++) { let a = k / 9 * 6.28 + h(k, 1, 46), x = F_HUECO.cx, y = F_HUECO.cy; const L = Math.min(1, rot * 5) * (14 + h(k, 2, 46) * 24) + rot * 16; for (let q = 0; q < L; q++) { if (q % 5 === 0) a += (h(k, q, 47) - 0.5) * 1.3; x += Math.cos(a); y += Math.sin(a); if (x > x0 + 1 && x < x1 && y > y0 && y < 150 && !hay(Math.round(x), Math.round(y))) { R.pset(x, y, F_K); if (q % 3 === 0) R.pset(x + 1, y, F_TOBA[7]); } } }
  // los sillares que se desprenden: caen con el avance de la rotura y quedan en el montón
  for (let k = 0; k < 30; k++) { const th = 0.05 + k / 30 * 0.9, u = (rot - th) / 0.07; if (u <= 0) continue; const w = 5 + Math.floor(h(k, 1, 48) * 7), a = 4 + Math.floor(h(k, 2, 48) * 5), xf = 176 + Math.round(h(k, 3, 48) * 52), yf = 152 + Math.floor(k / 30 * 9) - (k % 5 === 3 ? 3 : 0), v = Math.min(1, u), y = Math.round(lerp(F_HUECO.cy - 26 + h(k, 5, 48) * 50, yf, v * v)), x = Math.round(lerp(F_HUECO.cx, xf, v));
    if (v >= 1) for (let i = -1; i <= w + 1; i++) R.pset(x + i, y + 1, hex('#5a4438')); for (let j = 0; j < a; j++) for (let i = 0; i < w; i++) { if ((i === 0 || i === w - 1) && (j === 0 || j === a - 1)) continue; R.pset(x + i, y - a + 1 + j, i === w - 1 || j === a - 1 ? F_TOBA[2] : j === 0 ? F_TOBA[8] : f_t(F_TOBA, 5.6 + (h(x + i, y + j, 3) - 0.5) * 2, x + i, y + j)); } }
  for (let k = 0; k < 60 * rot; k++) R.pset(172 + Math.round(h(k, 6, 48) * 68), 154 + Math.round(h(k, 7, 48) * 9), k % 3 ? F_TOBA[7] : F_TOBA[3]);
}

// lo que hay detrás: una habitación tallada en la roca, oscura, con un arco, dos tinajas y los primeros escalones
function f_detras(R) {
  for (let y = 56; y < 152; y++) for (let x = 164; x < 246; x++) { const d = Math.hypot((x - 205) / 44, (y - 128) / 60); let v = 3.3 - d * 1.9 + f_toba(x, y, 70) * 0.8; if (y < 74) v -= (74 - y) * 0.08;
    if (y > 141) v = 3.9 - Math.abs(x - 205) / 26 + (h(x >> 1, y, 71) - 0.5) - ((x + y * 3) % 13 === 0 ? 0.8 : 0); else if (y === 141 || y === 140) v -= 1.2;
    if (f_arco(x, y, 208, 98, 230, 141)) { v = 1.1 - (x - 208) / 24 + f_toba(x, y, 72) * 0.4; const e = 128 + Math.floor((x - 208) / 4) * 3; if (y >= e) v = y === e ? 3.4 - (x - 208) / 10 : 1.7 - (x - 208) / 16; } else if (f_arco(x, y, 205, 95, 233, 141)) v += x < 208 ? -0.9 : y < 100 ? 0.8 : 1;
    if (f_arco(x, y, 182, 92, 192, 104)) { v = y === 104 ? 4.4 : 1.2; }
    R.pset(x, y, f_t(F_TOBA, Math.max(0.35, v), x, y)); }
  R.disco(187, 102, 2, F_BARRO[2]); f_vasija(R, 180, 146, 22, 16, F_BARRO.slice(0, 5), { banda: 0.4 }); f_vasija(R, 197, 145, 14, 11, F_BARRO.slice(0, 5));
}

// la habitación: techo de vigas, pared encalada, alacena con colchas, diván, estante, radio, herramientas, losas y alfombras
function f_salaCasa(R) {
  // la pared, con la luz que cae de la ventana, el zócalo turquesa gastado y desconchones que enseñan la piedra
  const Z = f_pal(['#2e5e60', '#48868a', '#6aa8a4', '#9ccabc', '#cfe4d0']);
  for (let y = 18; y < 152; y++) for (let x = 0; x < 320; x++) {
    if (x > 61 && x < 112 && y > 46 && y < 100) continue;
    const dv = Math.hypot((x - 87) / 120, (y - 80) / 90); let v = 5.3 - dv * 1.5 + (f_vn(x / 19, y / 13, 50) - 0.5) * 0.9 + (f_vn(x / 4, y / 9, 51) - 0.5) * 0.35 + (h(x, y, 52) < 0.01 ? -1 : 0); if (y < 26) v -= (26 - y) * 0.16; if (x > 270) v += 0.15;
    const zoc = 116 + Math.round((f_vn(x / 5, 0, 53) - 0.5) * 2); let c = f_t(F_CAL, v, x, y);
    if (y >= zoc) { const zv = v - 2.6 + (f_vn(x / 3, y / 5, 54) - 0.5) * 0.9 - (y > 147 ? (y - 147) * 0.3 : 0); c = f_t(Z, zv, x, y); if (y === zoc) c = Z[0]; else if (y === zoc + 4 || y === zoc + 6) c = f_t(f_pal(['#a8443a', '#cc6a50']), v - 4.2, x, y); }
    const des = f_vn(x / 9, y / 7, 55) + f_vn(x / 3, y / 3, 56) * 0.24, tr = x >= 164 && x <= 246 && y >= 50, borde = tr ? Math.min(x - 164, 246 - x, y - 50) / 7 : -1;
    const pie = (tr && borde + f_vn(x / 4, y / 4, 57) > 0.6) || (des > 1.0 && x < 270 && y > 100) || (des > 1.03 && x < 270 && y > 24);
    if (pie) { const s = f_sillar(x, y); let w = 5.2 + (h(s.id, 9, 58) - 0.5) * 1.6 + f_toba(x, y, 59) * 0.55 - dv * 0.7; if (s.junta) w = 2.6; else if (s.luz) w += 0.9; else if (s.bajo) w -= 0.8; c = f_t(F_TOBA, w, x, y); }
    R.pset(x, y, c);
  }
  // el canto del enlucido alrededor de la piedra desnuda (se nota su grueso) y las marcas de tiza para picar
  for (let y = 51; y < 151; y++) for (let x = 165; x < 246; x++) { const c = R.pget(x, y); if (F_TOBA.includes(c) && F_CAL.includes(R.pget(x - 1, y)) && x < 186) R.pset(x, y, F_TOBA[3]); }
  for (let k = 0; k < 46; k++) { const a = k / 46 * 6.28; if (k % 4) R.pset(Math.round(205 + Math.cos(a) * 25), Math.round(112 + Math.sin(a) * 34), F_BLANCO); }
  // el techo: tablas y una viga maestra con sus ménsulas (tranquilo: encima va la barra del año)
  for (let y = 0; y < 20; y++) for (let x = 0; x < 320; x++) { let v = 1.5 + (f_vn(x / 26, y / 2, 60) - 0.5) * 0.7 - (y % 5 === 4 ? 0.6 : 0); if (y >= 14) v = 2.7 - (y - 14) * 0.42 + (f_vn(x / 15, y / 1.4, 61) - 0.5) * 1.1; if (y === 13) v = 0.6; if (y === 19) v = 0; R.pset(x, y, f_t(F_MAD, v, x, y)); }
  for (const x of [52, 118, 170, 246, 300]) { f_madera(R, x, 18, x + 7, 25, 2.6); }
  // la ventana: hueco profundo, marco de madera azul, travesaños, alféizar con geranios y la reja de forja
  const AZ = f_pal(['#1e3a4e', '#2e5a74', '#4a86a0', '#78b0c0']);
  for (let y = 42; y < 106; y++) for (let x = 56; x < 118; x++) { if (x > 61 && x < 112 && y > 46 && y < 100) continue; const e = x < 58 || x > 115 || y < 44 || y > 103; R.pset(x, y, e ? (y > 103 ? F_CAL[6] : x < 58 ? F_CAL[3] : F_CAL[5]) : x < 62 ? F_CAL[2] : x > 111 ? F_CAL[6] : y < 47 ? F_CAL[1] : F_CAL[6]); }
  R.linea(56, 106, 117, 106, F_CAL[1]); R.linea(56, 41, 117, 41, F_CAL[2]);
  for (const [a, b, c, d] of [[62, 47, 111, 48], [62, 98, 111, 99], [62, 47, 63, 99], [110, 47, 111, 99], [86, 47, 87, 99], [62, 70, 111, 71]]) { R.rect(a, b, c, d, AZ[2]); if (c - a > d - b) R.rect(a, d, c, d, AZ[1]); else R.rect(c, b, c, d, AZ[1]); }
  for (const x of [68, 98]) { R.rect(x, 94, x + 8, 101, F_BARRO[2]); R.rect(x, 94, x + 1, 101, F_BARRO[4]); R.rect(x - 1, 93, x + 9, 94, F_BARRO[3]); R.rect(x, 102, x + 9, 102, F_CAL[2]); for (let k = 0; k < 26; k++) { const a = h(k, x, 62) * 6.28, r = h(k, x, 63) * 6; R.pset(Math.round(x + 4 + Math.cos(a) * r), Math.round(89 + Math.sin(a) * r * 0.7), k % 4 === 0 ? hex('#e8403a') : k % 3 ? hex('#4a8a3e') : hex('#74b250')); } for (const [i, j] of [[1, 85], [5, 84], [7, 88]]) { R.pset(x + i, j, hex('#f0584a')); R.pset(x + i + 1, j, hex('#ff8a78')); } }
  // la alacena con sus colchas apiladas (el «yüklük»), dentro de un arco
  for (let y = 48; y < 152; y++) for (let x = 6; x < 50; x++) { if (f_arco(x, y, 8, 50, 47, 151, 12)) R.pset(x, y, f_t(F_TOBA, 2 + (y - 50) / 34 + (x < 12 ? -0.8 : 0) + f_toba(x, y, 64) * 0.5, x, y)); else if (f_arco(x, y, 6, 48, 49, 151, 13)) R.pset(x, y, x > 44 ? F_CAL[5] : F_CAL[2]); }
  const CO = f_pal(['#b8383a', '#3a6a98', '#e0a83c', '#4e8a5e', '#d8708a', '#efe2c4', '#7a4a86']);
  for (let k = 0; k < 7; k++) { const y0 = 101 - k * 6, d = k % 2, w = 34 - (k % 3); for (let j = 0; j < 6; j++) for (let i = 0; i < w; i++) { if (j === 5) { R.pset(11 + d + i, y0 + j, F_K); continue; } if ((i === 0 || i === w - 1) && (j === 0)) continue; const c = CO[k], f = (i + k * 3) % 9; R.pset(11 + d + i, y0 + j, j === 0 ? f_mez(c, F_BLANCO, 0.4) : f < 2 ? CO[(k + 3) % 7] : f === 4 ? f_mez(c, F_BLANCO, 0.25) : j === 4 || i > w - 5 ? f_mez(c, F_K, 0.35) : c); } }
  f_madera(R, 9, 107, 47, 151, 3.2, { vert: true, tabla: 9 }); for (const x of [12, 30]) { for (let y = 111; y < 147; y++) for (let i = 0; i < 14; i++) { const b = y === 111 || y === 146 || i === 0 || i === 13; R.pset(x + i, y, b ? F_MAD[0] : f_t(f_pal(['#24504e', '#3c7c76', '#5aa49a']), 1.5 - i / 12 + (f_vn(i / 4, y / 9, 65) - 0.5), x + i, y)); } const cx = x + 6; for (let j = -7; j <= 7; j++) for (let i = -4; i <= 4; i++) { const d = Math.abs(i) / 4.5 + Math.abs(j) / 7.5; if (d < 0.35) R.pset(cx + i, 128 + j, hex('#c8463a')); else if (d < 0.7) R.pset(cx + i, 128 + j, hex('#f0dca0')); else if (d < 1) R.pset(cx + i, 128 + j, hex('#d8963a')); } R.rect(x === 12 ? 24 : 31, 130, x === 12 ? 24 : 31, 133, F_COBRE[4]); }
  // el diván bajo la ventana: colchoneta de lana, cojines tejidos y faldón con flecos
  f_madera(R, 56, 134, 124, 151, 2.6, { tabla: 6 }); for (let y = 130; y < 146; y++) for (let x = 55; x <= 125; x++) { const v = (y - 130) / 15; R.pset(x, y, y === 130 || x === 55 || x === 125 ? F_K : y < 135 ? f_mez(f_tejido((x - 55) / 70, 0.5 + v * 0.3, 0, 9), F_BLANCO, y === 131 ? 0.3 : 0.1) : f_tejido((x - 55) / 70, v, 0, 9)); } for (let x = 56; x <= 124; x++) R.pset(x, 146 + (x & 1), x % 4 ? F_CAL[4] : hex('#d8963a'));
  for (const [x, p] of [[58, 1], [73, 2], [88, 1]]) { for (let j = 0; j < 13; j++) for (let i = 0; i < 14; i++) { if ((i === 0 || i === 13) && (j === 0 || j === 12)) continue; const b = i === 0 || i === 13 || j === 0 || j === 12; R.pset(x + i, 118 + j, b ? F_K : f_mez(f_tejido(0.12 + i / 13 * 0.76, 0.08 + j / 12 * 0.84, p, 1), i > 10 ? F_K : F_BLANCO, i > 10 ? 0.25 : j < 3 ? 0.2 : 0)); } }
  // el estante de los cobres, el ojo azul, el reloj de péndulo y la mesita con la tetera doble y los vasos de té
  f_madera(R, 121, 82, 162, 85, 3.4); for (const x of [125, 157]) R.linea(x, 86, x, 90, F_MAD[1]); for (const [x, r] of [[128, 5.5], [141, 6.5], [154, 5]]) R.disco(x + 0.5, 82 - r, r, (X, Y, d) => (d > 0.86 ? F_COBRE[1] : d > 0.6 && d < 0.7 ? F_COBRE[2] : f_t(F_COBRE, 3.6 - (X - x) / r * 1.2 - (Y - 82 + r) / r * 0.9, X, Y)));
  R.disco(127.5, 98.5, 4, hex('#1e4aa0')); R.disco(127.5, 98.5, 2.7, F_BLANCO); R.disco(127.5, 98.5, 1.8, hex('#5ab0e0')); R.pset(127, 98, F_K); R.linea(127, 91, 127, 94, F_MAD[1]);
  f_madera(R, 141, 30, 153, 74 - 6, 2.4, { vert: true }); R.disco(147.5, 39.5, 4.8, F_MAD[0]); R.disco(147.5, 39.5, 4, F_CAL[5]); R.linea(147, 39, 147, 36, F_K); R.linea(147, 39, 149, 40, F_K); for (let y = 47; y < 66; y++) for (let x = 143; x < 152; x++) R.pset(x, y, f_t(F_MAD, 0.6 + (x - 143) * 0.06, x, y));
  f_madera(R, 126, 123, 160, 127, 4); for (const x of [128, 156]) f_madera(R, x, 127, x + 3, 151, 2.4, { vert: true }); R.linea(131, 143, 156, 143, F_MAD[1]); f_vasija(R, 137, 122, 11, 11, F_COBRE, { sinSombra: true }); f_vasija(R, 137, 112, 7, 7, f_pal(['#2a4a6a', '#4a7aa0', '#a8c8dc', '#e8f0f4', '#ffffff']), { sinSombra: true }); R.linea(143, 116, 146, 113, F_COBRE[1]); R.linea(142, 109, 144, 107, F_COBRE[1]);
  for (const x of [147, 152]) { R.rect(x, 118, x + 2, 121, hex('#c8581e')); R.pset(x, 118, hex('#ffe0b0')); R.rect(x, 117, x + 2, 117, hex('#f0e8dc')); R.rect(x - 1, 122, x + 3, 122, F_BLANCO); }
  // la obra: la escalera de mano, el cubo de cal, los sacos, el pico y la pala apoyados
  for (let y = 84; y < 156; y++) { const u = (y - 84) / 72; for (const s of [0, 1]) { const x = Math.round((s ? 262 : 252) + (s ? u * 4 : -u * 3)); R.pset(x, y, F_K); R.pset(x + 1, y, F_MAD[4]); R.pset(x + 2, y, F_MAD[2]); } if ((y - 84) % 11 === 6) R.rect(Math.round(254 - u * 3), y, Math.round(261 + u * 4), y + 1, F_MAD[3]); }
  f_saco(R, 283, 153, 22, 20); f_saco(R, 300, 155, 19, 20, { ramp: f_pal(['#5a5650', '#8a847a', '#b4aea2', '#d8d2c6', '#f2eee4']) }); f_saco(R, 291, 136, 13, 18);
  R.linea(311, 96, 316, 154, F_MAD[4]); R.linea(312, 96, 317, 154, F_MAD[1]); for (let i = -9; i <= 9; i++) { const y = 96 + Math.round(i * i * 0.07); R.pset(311 + i, y, hex('#8a94a0')); R.pset(311 + i, y + 1, hex('#4a5058')); }
  // la hornacina con la radio de válvulas y su tapete
  for (let y = 64; y < 100; y++) for (let x = 272; x < 306; x++) { if (f_arco(x, y, 274, 66, 303, 98, 8)) R.pset(x, y, f_t(F_CAL, 1.2 + (x - 274) / 18 + (y - 66) / 40, x, y)); else if (f_arco(x, y, 272, 64, 305, 99, 9)) R.pset(x, y, y === 99 || x > 303 ? F_CAL[6] : F_CAL[2]); }
  R.rect(275, 96, 302, 98, F_BLANCO); for (let x = 275; x < 303; x += 3) R.pset(x + 1, 99, F_BLANCO); f_madera(R, 277, 79, 300, 95, 3); for (let y = 82; y < 93; y++) for (let x = 279; x < 290; x++) R.pset(x, y, (x + y) & 1 ? hex('#c8a870') : hex('#8a6a3c')); R.rect(292, 82, 298, 87, hex('#ffe0a0')); R.linea(295, 82, 295, 87, hex('#c83a2a')); R.disco(293.5, 91.5, 1.4, F_CAL[6]); R.disco(297.5, 91.5, 1.4, F_CAL[6]);
  // el suelo de losas, en perspectiva, con la sombra al pie de la pared; las alfombras
  for (let y = 152; y < 180; y++) for (let x = 0; x < 320; x++) { const z = (y - 146) / 34, X = (x - 160) / z, f = y < 156 ? 0 : y < 163 ? 1 : y < 172 ? 2 : 3, c = Math.floor((X + f * 37) / 62), jx = Math.abs((X + f * 37) - c * 62) * z < 1; let v = 5 + (h(c, f, 66) - 0.5) * 1.3 + (f_vn(x / 9, y / 3, 67) - 0.5) * 1.1 - (y < 155 ? (155 - y) * 0.8 : 0) - Math.abs(x - 150) / 190; if (jx || y === 156 || y === 163 || y === 172) v = 2.7; else if (y === 157 || y === 164 || y === 173) v += 0.7; if (h(x, y, 68) < 0.012) v -= 1.4; R.pset(x, y, f_t(F_TOBA, v, x, y)); }
  f_alfombra(R, 50, 160, 158, 176, 0, { n: 7, abre: 10 }); f_alfombra(R, 258, 163, 304, 174, 1, { n: 3, abre: 5 });
  // el cubo de cal con su brocha, al pie de la escalera de mano
  R.rect(244, 147, 254, 157, hex('#5a6470')); R.rect(245, 147, 247, 156, hex('#a8b4c0')); R.rect(252, 148, 253, 156, hex('#3a4250')); R.rect(243, 145, 255, 147, F_BLANCO); R.rect(243, 148, 255, 148, F_K); R.rect(244, 158, 257, 158, hex('#4a362c')); R.linea(250, 144, 257, 136, F_MAD[4]);
}

const F_BOCA = { x0: 126, y0: 84, x1: 196, y1: 152 };

// el borde del agujero visto desde dentro: ¿(x, y) está en el hueco? con el contorno a trozos de sillar
const f_enBoca = (x, y) => { if (y > F_BOCA.y1) return false; const u = (x - 161) / 35, v = (y - 121) / 38, q = Math.pow(Math.abs(u), 2.6) + Math.pow(Math.abs(Math.min(0, v)), 2.4); return q + (f_vn(Math.floor(x / 5), Math.floor(y / 6), 101) - 0.5) * 0.34 + (f_vn(x / 2, y / 2, 102) - 0.5) * 0.14 < 0.94; };

function f_casaCerca(R, t, o) {
  const b = f_fijo(R, 'casa-dentro', (ex) => {
    ex.mapa = new Float32Array(57600); ex.boca = new Uint8Array(57600);
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) if (f_enBoca(x, y)) ex.boca[y * 320 + x] = 1;
    const nerv = (x, y, te) => { const d = te - y; for (const q of [15, 44]) if (d >= q && d < q + 8) return d === q ? -2.2 : d === q + 7 ? 1.7 : d === q + 1 ? 0.2 : 1; return 0; };
    const boca = (x, y) => x >= 0 && x < 320 && y >= 0 && y < 180 && ex.boca[y * 320 + x];
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
      // la sala: pared del fondo, bóveda rebajada, muros laterales en fuga y suelo picado
      const techo = 30 + Math.round(((x - 160) / 118) ** 2 * 26), izq = 40 - Math.round((y - 96) * 0.12), der = 280 + Math.round((y - 96) * 0.12); let v, L;
      const dB = Math.hypot(Math.max(0, Math.abs(x - 161) - 34) / 1.3, Math.max(0, 86 - y, y - 152));
      if (y >= 153) { const z = (y - 140) / 30; v = 5.4 + (f_vn((x - 160) / z / 9, y / 3, 103) - 0.5) * 1.8 + (h(Math.floor((x - 160) / z / 5), y >> 1, 104) - 0.5) * 0.7 + (h(x, y, 105) < 0.02 ? 1.3 : h(x, y, 106) < 0.02 ? -1.6 : 0); const a = 126 - (y - 152) * 1.7, c = 196 + (y - 152) * 1.7, e = Math.min(x - a, c - x) / 9; L = e > 0 ? 0.45 + Math.min(1, e) * 0.72 : 0.34; }
      else if (y < techo) { v = 4.9 + f_toba(x, y, 107) * 1.6 - (techo - y) * 0.012 + nerv(x, y, techo) * (x > 268 && y < 50 ? 0.4 : 1); L = 0.42 + Math.max(0, 0.16 - (techo - y) * 0.004); }
      else if (x < izq || x > der) { const lej = x < izq ? izq - x : x - der; v = 5.1 + f_toba(x * 1.4, y, 108) * 1.6 - lej * 0.012; L = 0.42 + (lej < 34 ? 0.18 : 0.08); }
      else { v = 5.5 + f_toba(x, y, 109) * 1.6; L = 0.4 + 0.36 * Math.exp(-dB / 20); if (y > 149) v -= 0.8; const ce = y - (68 + Math.round(((x - 160) / 118) ** 2 * 12)); if (ce >= 0 && ce < 10) v = ce === 0 ? 7.8 : ce === 9 ? 2 : ce === 1 || ce === 8 ? 6.4 : (Math.abs(((x + 400) % 12) - 6) < ce - 1.5 ? 3.4 : 6.6); for (const px of [98, 268]) if (x >= px && x < px + 9 && ce > 9) { v = x === px ? 8 : x === px + 8 ? 2 : 6.6 - (x - px) * 0.18 + f_toba(x, y, 118) * 0.7; if (ce < 14 || y > 146) v += 0.7; if (ce === 14 || (y === 146 && px > 200)) v = 2.4; } }
      if (y === techo || ((x === izq || x === der) && y > techo && y < 153)) v = 2; if (y === techo + 1) v += 0.7;
      R.pset(x, y, f_t(F_TOBA, v, x, y)); ex.mapa[y * 320 + x] = L;
    }
    // a la izquierda, el pasillo que sigue: un arco bajo con escalones que se hunden; a la derecha, hornacinas y un banco
    for (let y = 88; y < 153; y++) for (let x = 40; x < 96; x++) { if (f_arco(x, y, 52, 94, 88, 152, 15)) { const e = 130 + Math.floor((88 - x) / 6) * 4, pro = f_arco(x, y, 57, 100, 80, 152, 11); let v = pro ? 3.2 + f_toba(x, y, 110) * 0.8 : 4.6 + f_toba(x, y, 111) * 0.7; if (y >= e) v = y === e ? 7 : y === e + 1 ? 5.8 : 3.9; R.pset(x, y, f_t(F_TOBA, v, x, y)); ex.mapa[y * 320 + x] = pro ? 0.1 + (x - 57) * 0.008 : 0.3 + (y >= e ? 0.08 : 0); } else if (f_arco(x, y, 48, 90, 92, 152, 17)) { R.pset(x, y, f_t(F_TOBA, x > 86 ? 7.2 : y < 98 ? 6.4 : 3.4, x, y)); ex.mapa[y * 320 + x] += x > 86 ? 0.2 : 0.02; } }
    for (const [x0, y0, x1, y1] of [[222, 88, 236, 104], [248, 86, 264, 104]]) for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (f_arco(x, y, x0, y0, x1, y1)) { R.pset(x, y, y >= y1 - 1 ? F_TOBA[7] : f_t(F_TOBA, 2.6 + (x - x0) / 7, x, y)); }
    for (let y = 134; y < 156; y++) for (let x = 212; x < 268; x++) { let v = y < 138 ? 7 + (f_vn(x / 6, y, 112) - 0.5) : 4.6 + f_toba(x, y, 113); if (y === 134 || x === 212 || x === 267 || y === 155) v = 1.4; if (y === 139) v = 3; R.pset(x, y, f_t(F_TOBA, v, x, y)); ex.mapa[y * 320 + x] = (y < 138 ? 0.62 : 0.42) - (x - 212) * 0.002; }
    f_vasija(R, 229, 103, 9, 8, F_BARRO, { sinSombra: true }); R.rect(253, 101, 259, 103, F_BARRO[2]); R.pset(260, 101, F_BARRO[3]); R.rect(254, 100, 258, 100, F_BARRO[4]);
    f_vasija(R, 226, 133, 17, 14, F_BARRO, { sinSombra: true, banda: 0.4 }); f_vasija(R, 258, 133, 11, 12, F_BARRO, { sinSombra: true });
    for (let j = -12; j <= 12; j++) for (let i = -10; i <= 10; i++) { const d = Math.hypot(i / 9.5, j / 11.5); if (d > 1.06) continue; R.pset(112 + i, 145 + j, d > 0.95 ? F_K : d < 0.2 ? F_K : d < 0.3 ? F_TOBA[3] : f_t(F_TOBA, 6.6 - i * 0.12 - j * 0.07 + f_toba(i + 50, j + 50, 119) - (d > 0.8 ? 0.9 : 0), i, j)); if (d < 1.06) ex.mapa[(145 + j) * 320 + 112 + i] = 0.62; }
    // en los muros de los lados: una hornacina alta y un vano cegado, en fuga
    for (const [x0, x1, y0, y1, s] of [[8, 30, 62, 108, 1], [290, 312, 58, 104, -1]]) for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const yy = y - (s > 0 ? x - x0 : x1 - x) * 0.3; if (f_arco(x, Math.round(yy), x0, y0, x1, y1 - 8, 11)) R.pset(x, y, f_t(F_TOBA, 2.7 + (s > 0 ? x - x0 : x1 - x) * 0.07 + f_toba(x, y, 129) * 0.7, x, y)); else if (f_arco(x, Math.round(yy), x0 - 2, y0 - 2, x1 + 2, y1 - 6, 13)) R.pset(x, y, yy > y1 - 9 ? F_TOBA[8] : (s > 0 ? x > 20 : x < 300) ? F_TOBA[7] : F_TOBA[4]); }
    // las tinajas medio enterradas y el polvo de siglos
    f_vasija(R, 20, 162, 40, 32, F_BARRO, { banda: 0.36, cuello: 0.5 }); f_vasija(R, 44, 166, 26, 22, F_BARRO, { banda: 0.4 }); f_vasija(R, 297, 164, 44, 34, F_BARRO, { banda: 0.34, cuello: 0.5 }); for (const [cx, y, w] of [[20, 122, 8], [44, 140, 6], [297, 120, 9], [226, 117, 4]]) for (let i = -w; i <= w; i++) if (h(i, cx, 114) > 0.25) R.pset(cx + i, y, F_CAL[4]);
    for (let i = 0; i < 14; i++) { const x = 244 + i * 2; R.linea(x, 153, x + (i % 3) * 2 - 2, 155, F_PAJA[1 + (i % 3)]); }
    // el canto del muro roto: sillares partidos alrededor del hueco, con luz en el canto
    for (let y = 70; y < 153; y++) for (let x = 112; x < 210; x++) { if (boca(x, y)) continue; let d = 9; for (let r = 1; r <= 6 && d === 9; r++) if (boca(x - r, y) || boca(x + r, y) || boca(x, y + r)) d = r; if (d < 9) { const s = Math.floor(y / 11), c = Math.floor((x + (s & 1) * 8) / 15), j = y % 11 === 0 || (x + (s & 1) * 8) % 15 === 0; R.pset(x, y, d === 1 ? F_TOBA[8] : j ? F_TOBA[2] : f_t(F_TOBA, 7.2 - d * 0.35 + (h(c, s, 115) - 0.5), x, y)); ex.mapa[y * 320 + x] = d < 2 ? 1.1 : 0.9 - d * 0.07; } }
    // por el hueco: la habitación de 1963, a pleno sol (la ventana, las colchas, el estante, la bombilla)
    for (let y = 78; y <= 152; y++) for (let x = 120; x < 202; x++) if (boca(x, y)) { ex.mapa[y * 320 + x] = 1.04; let c = f_t(F_CAL, 5.6 - Math.hypot(x - 178, y - 104) / 60 + (f_vn(x / 9, y / 7, 116) - 0.5) * 0.7, x, y); if (y > 134) c = f_t(f_pal(['#48868a', '#6aa8a4', '#9ccabc', '#cfe4d0']), 2 + (f_vn(x / 5, y / 4, 117) - 0.5), x, y); if (y === 134) c = hex('#a8443a');
      if (x > 166 && x < 190 && y > 94 && y < 122) { const m = x < 169 || x > 187 || y < 97 || y > 119 || x === 178 || y === 107; c = m ? hex('#4a86a0') : y > 114 ? f_t(F_TOBA, 6, x, y) : f_t(f_pal(['#7cb8e4', '#b8dcf0', '#fffaf0']), (y - 96) / 8 + 0.4, x, y); } if (x > 130 && x < 152 && y > 106 && y < 134) { const k = Math.floor((y - 107) / 5); c = (y - 107) % 5 === 4 ? F_K : [hex('#e0a83c'), hex('#b8383a'), hex('#3a6a98'), hex('#efe2c4'), hex('#4e8a5e')][k % 5]; if ((x + k) % 7 === 0) c = F_BLANCO; } if (x > 128 && x < 154 && y >= 134 && y < 150) c = x === 129 || x === 153 || x === 141 ? F_MAD[1] : f_t(F_MAD, 3.5, x, y); if (y >= 148) c = f_t(F_TOBA, 6.8 - ((x + y * 2) % 16 === 0 ? 2 : 0), x, y); R.pset(x, y, c); }
  });
  R.copiar(b.buf);
  const boca = b.ex.boca, enB = (x, y) => x > 0 && y > 0 && boca[y * 320 + x];
  // la luz: la del hueco (fija, con el polvo que la hace temblar) y, si la hay, la del farol
  const luces = [[161, 120, 112, 0.2 + Math.sin(t * 0.9) * 0.02, 1]]; if (o.farol) luces.push([o.farol[0], o.farol[1], 92, 0.95 + Math.sin(t * 9) * 0.03]);
  f_luz(R, b.ex.mapa, luces);
  // los rayos que entran por el hueco hacia nosotros y el polvo que flota en ellos
  const rayo = (x, y) => { const d = y - 104; if (d < 0 || enB(x, y)) return 0; const a = 126 - d * 0.75, c = 196 + d * 0.75; if (x < a || x > c) return 0; const u = (x - 161) / (35 + d * 0.75); return (0.5 + 0.5 * Math.sin(u * 13 + 1.2 + Math.sin(t * 0.25) * 0.5)) * (1 - Math.abs(u)) * 0.62; };
  for (let y = 104; y < 180; y++) for (let x = 66; x < 256; x++) { const g = rayo(x, y); if (g > 0 && g > f_bay(x, y) + 0.06) R.pset(x, y, f_mez(R.pget(x, y), hex('#ffeebc'), 0.24)); }
  f_motas(R, [80, 84, 246, 178], 60, t, (x, y) => rayo(x, y) > 0.1 || enB(x, y));
  for (let k = 0; k < 3; k++) f_polvo(R, 146 + k * 15, 150 - k * 3 + Math.sin(t * 0.8 + k) * 2, 9 + k * 2, (o.polvo ?? 0.45), t, undefined, k);
  // la bombilla de la casa que se mece al otro lado, arena que cae del canto, una telaraña con su araña y un ratón
  { const x = Math.round(158 + Math.sin(t * 1.3) * 1.5); for (let y = 86; y < 95; y++) if (enB(x, y)) R.pset(x, y, F_K); R.disco(x + 0.5, 96.5, 2.4, hex('#fff4b0')); }
  for (let k = 0; k < 7; k++) { const u = (t * 0.9 + k * 0.37) % 1, x = 136 + k * 8, y0 = 90 + Math.abs(k - 3) * 3; R.pset(x, Math.round(y0 + u * u * 60), F_TOBA[7]); }
  for (let k = 0; k < 5; k++) R.linea(281, 62, 281 + k * 9, 62 + (4 - k) * 9, F_TOBA[3]); for (let r = 1; r < 4; r++) for (let k = 0; k < 4; k++) R.linea(281 + k * 3 * r, 62 + (4 - k) * 3 * r, 281 + (k + 1) * 3 * r, 62 + (3 - k) * 3 * r, F_TOBA[3]); { const y = Math.round(84 + Math.sin(t * 0.8) * 7); R.linea(300, 72, 300, y, F_TOBA[4]); R.rect(299, y, 301, y + 1, F_K); R.pset(298, y - 1, F_K); R.pset(302, y - 1, F_K); }
  { const u = (t % 9) / 2.2; if (u < 1) { const x = Math.round(lerp(214, 92, u)), y = 158; R.rect(x, y - 2, x + 4, y, hex('#6a5a58')); R.pset(x - 1, y - 1, hex('#6a5a58')); R.pset(x - 2, y, hex('#e0a0a0')); R.pset(x + 1, y - 3, hex('#e0a0a0')); for (let i = 0; i < 5; i++) R.pset(x + 5 + i, y - (Math.floor(t * 9 + i) & 1), hex('#c08888')); } }
}

// el corte: escalones de 13 × 5,5 px de (30, 60) a (290, 170). f_pisoEsc: la y del escalón en x; f_techoEsc: la bóveda
const f_pisoEsc = (x) => (x < 30 ? 60 : x >= 290 ? 170 : Math.round(60 + 5.5 * (Math.floor((x - 30) / 13) + 1)));

const f_techoEsc = (x) => { const y = 60 + (Math.max(16, Math.min(300, x)) - 30) * 0.423; return Math.round(y - 45 + (f_vn(x / 7, 3, 120) - 0.5) * 5); };

const F_ARCOS_ESC = [95, 173, 251];   // los pasillos que salen a cada tramo (centro del vano)

const F_CANDIL_ESC = [58, 134, 212, 281];   // las hornacinas de las lámparas

// las salas que se adivinan en la roca: [x0, y0, x1, y1]
const F_SALAS_ESC = [[16, 112, 98, 160], [116, 146, 186, 174], [186, 36, 262, 70]];

function f_escaleraGeneral(R, t, o) {
  const lamp = o.lamparas ?? (o.farol ? 0 : 1), b = f_fijo(R, 'escalera-corte', (ex) => f_corteEscalera(R, ex));
  R.copiar(b.buf);
  const luces = [[-6, 44, 64, 0.95]];
  if (lamp > 0) { for (const [k, x] of F_CANDIL_ESC.entries()) luces.push([x, f_pisoEsc(x) - 24, 44, lamp * (0.62 + Math.sin(t * 7 + k * 2) * 0.03)]); for (const x of F_ARCOS_ESC) luces.push([x + 3, f_pisoEsc(x) - 14, 20, lamp * 0.4]); luces.push([58, 138, 46, lamp * 0.5], [150, 162, 36, lamp * 0.4], [224, 56, 42, lamp * 0.45]); }
  if (o.farol) luces.push([o.farol[0], o.farol[1], o.alcance ?? 84, 1.15 + Math.sin(t * 9) * 0.03]);
  f_luz(R, b.ex.mapa, luces);
  // las llamas de las hornacinas y su temblor
  if (lamp > 0.3) { for (const [k, x] of F_CANDIL_ESC.entries()) { const y = f_pisoEsc(x) - 21; f_brillo(R, x, y - 2, 11, 0.8 * lamp, t, undefined, k); f_llama(R, x, y, t, 1, k); } f_brillo(R, 58, 130, 9, 0.7, t, undefined, 5); f_llama(R, 58, 131, t, 1, 5); f_brillo(R, 224, 52, 9, 0.7, t, undefined, 6); f_llama(R, 224, 54, t, 1, 6); for (const [k, x] of F_ARCOS_ESC.entries()) f_llama(R, x + 4, f_pisoEsc(x) - 14, t, 1, k + 7); }
  // el polvo de luz que entra de la casa, el agua que gotea de la bóveda, arena que cae y un ratón en la despensa
  f_motas(R, [0, 18, 70, 66], 16, t, (x, y) => y < f_pisoEsc(x) && y > f_techoEsc(x) && y < 66);
  for (const [x, k] of [[122, 0], [199, 1.3], [268, 2.1]]) { const u = (t * 0.55 + k) % 1.6, y0 = f_techoEsc(x) + 2, y1 = f_pisoEsc(x) - 1; if (u < 1) { const y = Math.round(y0 + u * u * (y1 - y0)); R.pset(x, y, hex('#b8d8e8')); R.pset(x, y - 1, hex('#88a8c0')); } else if (u < 1.25) { R.pset(x - 2, y1 - 1, hex('#b8d8e8')); R.pset(x + 2, y1 - 1, hex('#b8d8e8')); } }
  for (let k = 0; k < 5; k++) { const u = (t * 0.7 + k * 0.23) % 1; R.pset(154 + (k & 1), Math.round(f_techoEsc(154) + u * u * 40), F_TOBA[6]); }
  { const u = (t * 0.32) % 2, x = Math.round(u < 1 ? lerp(30, 84, u) : lerp(84, 30, u - 1)), d = u < 1 ? 1 : -1; R.rect(x - 2, 157, x + 2, 158, hex('#5a4a4c')); R.pset(x + 3 * d, 158, hex('#d89898')); R.pset(x + d, 156, hex('#d89898')); for (let i = 3; i < 7; i++) R.pset(x - i * d, 158 - (Math.floor(t * 8 + i) & 1), hex('#a87878')); }
  if (o.farol) f_motas(R, [o.farol[0] - 34, o.farol[1] - 30, o.farol[0] + 34, o.farol[1] + 24], 18, t, (x, y) => y < f_pisoEsc(x) && y > f_techoEsc(x));
}

function f_corteEscalera(R, ex) {
  const M = ex.mapa = new Float32Array(57600);
  const enSala = (x, y) => F_SALAS_ESC.findIndex(([a, b, c, d]) => f_arco(x, y, a, b, c, d, 12) && !(y < b + 3 && f_vn(x / 5, 1, 121) > 0.6));
  const hueco = (x, y) => (y >= f_techoEsc(x) && y < f_pisoEsc(x) ? 9 : enSala(x, y) >= 0 ? enSala(x, y) + 1 : 0);
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const q = hueco(x, y); let v, L;
    if (!q) { // la roca cortada: capas inclinadas, guijarros de ceniza, grietas y un canto claro alrededor de cada hueco
      const e = y + x * 0.12 + f_vn(x / 40, y / 30, 122) * 12, ca = Math.floor(e / 13), fe = e - ca * 13; v = 4.2 + (h(ca, 1, 123) - 0.5) * 1.3 + (f_vn(x / 15, y / 6, 124) - 0.5) * 1.3 + (fe < 1 ? -0.9 : fe < 2 ? 0.5 : 0) + (h(x, y, 125) < 0.03 ? 0.9 : h(x, y, 126) < 0.03 ? -0.9 : 0); L = 0.42;
      const g = Math.floor(x / 11), hh = Math.floor(y / 9), px = g * 11 + 3 + h(g, hh, 127) * 5, py = hh * 9 + 3 + h(g, hh, 128) * 3; if (h(g, hh, 129) > 0.7) { const d = Math.hypot((x - px) / 1.5, y - py), r = 1.2 + h(g, hh, 130) * 1.2; if (d < r) v += (y < py ? 1.5 : 0.2); else if (d < r + 0.8 && y > py) v -= 1.2; }
      const gr = Math.abs(f_vn(x / 26, y / 20, 131) - 0.5); if (gr < 0.012) v -= 1.7;
      if (hueco(x, y - 1) || hueco(x - 1, y) || hueco(x + 1, y) || hueco(x, y + 1)) v = hueco(x, y - 1) ? 8 : 1.2; else if (hueco(x, y - 2) || hueco(x, y - 3)) v = 6.4; else if (hueco(x, y + 2) || hueco(x, y + 3)) v -= 0.9;
      if (y < 14) v = 3.3 + (v - 3.6) * 0.35; if (x > 276 && y < 46) v = 3.5 + (v - 3.7) * 0.4; if (y > 176) L = 0.36;
    } else if (q === 9) { v = 6 + f_toba(x, y, 132) * 1.25; const te = y - f_techoEsc(x); if (te < 5) v -= (5 - te) * 0.6; const su = f_pisoEsc(x) - y; if (su < 4) v -= 0.6; L = 0.3; }
    else { const [a, , c, d] = F_SALAS_ESC[q - 1]; v = 5.4 + f_toba(x, y, 133 + q) * 1.1 - (x - a < 4 ? 1.2 : 0) + (c - x < 3 ? 0.8 : 0) - (d - y < 3 ? 0.8 : 0); L = 0.24; }
    R.pset(x, y, f_t(F_TOBA, v, x, y)); M[y * 320 + x] = L;
  }
  // los escalones: huella clara y gastada en el centro, tabica con marcas de pico y su sombra
  for (let k = 0; k < 20; k++) { const x = 30 + k * 13, y = Math.round(60 + 5.5 * (k + 1)); for (let i = 0; i < 13; i++) { R.pset(x + i, y, F_TOBA[8]); R.pset(x + i, y + 1, i > 3 && i < 10 ? F_TOBA[8] : F_TOBA[7]); R.pset(x + i, y + 2, F_TOBA[5]); R.pset(x + i, y + 3, f_t(F_TOBA, 3.6 + f_pico(x + i, y, 3), x + i, y)); M[y * 320 + x + i] += 0.12; } const yA = Math.round(60 + 5.5 * k); R.linea(x, yA + 1, x, y, F_TOBA[2]); R.pset(x + 1, y - 1, F_TOBA[3]); R.pset(x + 2, y - 1, F_TOBA[4]); }
  // los pasillos que salen a cada tramo: arco tallado, otro arco más hondo dentro, y su umbral
  for (const cx of F_ARCOS_ESC) { const y1 = f_pisoEsc(cx), y0 = y1 - 31; for (let y = y0 - 3; y < y1 + 8; y++) for (let x = cx - 15; x <= cx + 15; x++) { if (y >= f_pisoEsc(x)) continue; if (f_arco(x, y, cx - 11, y0, cx + 11, y1 + 6)) { const f1 = f_arco(x, y, cx - 5, y0 + 8, cx + 9, y1 - 3, 7), f2 = f_arco(x, y, cx, y0 + 13, cx + 7, y1 - 6, 4); let v = f2 ? 1.2 : f1 ? 3.4 + f_toba(x, y, 140) * 0.7 : 4.8 + f_toba(x, y, 141) * 0.8 - (x < cx - 8 ? 1.2 : 0); if (y >= y1 - 2) v = 6.6; if (f1 && !f_arco(x - 1, y, cx - 5, y0 + 8, cx + 9, y1 - 3, 7)) v = 1.6; R.pset(x, y, f_t(F_TOBA, v, x, y)); M[y * 320 + x] = f2 ? 0.05 : f1 ? 0.14 : 0.24; } else if (f_arco(x, y, cx - 14, y0 - 3, cx + 14, y1 + 6)) R.pset(x, y, x > cx + 11 ? F_TOBA[8] : y < y0 + 4 ? F_TOBA[7] : F_TOBA[4]); } }
  // las hornacinas con su candil
  for (const x0 of F_CANDIL_ESC) { const y1 = f_pisoEsc(x0) - 19; for (let y = y1 - 10; y <= y1; y++) for (let x = x0 - 5; x <= x0 + 5; x++) { if (f_arco(x, y, x0 - 4, y1 - 9, x0 + 4, y1 - 1)) R.pset(x, y, f_t(F_TOBA, 3 + (x - x0) * 0.2, x, y)); else if (f_arco(x, y, x0 - 5, y1 - 10, x0 + 5, y1)) R.pset(x, y, y === y1 ? F_TOBA[8] : x > x0 ? F_TOBA[7] : F_TOBA[4]); } R.rect(x0 - 2, y1 - 2, x0 + 2, y1 - 1, F_BARRO[3]); R.pset(x0 - 1, y1 - 2, F_BARRO[5]); for (let j = 0; j < 6; j++) if (h(x0, j, 142) > 0.3) R.pset(x0 + (j & 1), y1 - 10 - j, F_TOBA[2]); }
  // arriba a la izquierda: el hueco de la casa, con el sol, sillares y cascotes
  for (let y = 18; y < 60; y++) for (let x = 0; x < 11; x++) { const w = 7 + (f_vn(1, y / 4, 143) - 0.5) * 6; if (x < w) { R.pset(x, y, x > w - 2 ? F_TOBA[8] : y > 48 ? f_t(f_pal(['#6aa8a4', '#9ccabc']), 1, x, y) : F_CAL[6]); M[y * 320 + x] = 1; } }
  for (const [x, w, a] of [[8, 7, 5], [15, 5, 4], [21, 6, 3], [10, 4, 9]]) for (let j = 0; j < a; j++) for (let i = 0; i < w; i++) R.pset(x + i, 59 - j, j === a - 1 ? F_TOBA[8] : i === w - 1 || j === 0 ? F_TOBA[3] : F_TOBA[6]);
  // la despensa de las tinajas, el establo vacío con su pesebre y la sala de los arcos: lo que espera a cada tramo
  f_vasija(R, 32, 158, 30, 24, F_BARRO, { banda: 0.36 }); f_vasija(R, 78, 158, 27, 22, F_BARRO, { banda: 0.4 }); f_vasija(R, 54, 158, 14, 12, F_BARRO); f_madera(R, 48, 133, 68, 136, 3.4); R.rect(55, 131, 61, 132, F_BARRO[3]);
  for (const [a, b] of [[120, 142], [158, 182]]) { for (let y = 163; y < 174; y++) for (let x = a; x <= b; x++) R.pset(x, y, y === 163 ? F_TOBA[8] : f_t(F_TOBA, x === a || x === b ? 2 : 5 - (y - 163) * 0.15, x, y)); for (let i = a + 2; i < b - 1; i++) R.linea(i, 162, i + (i % 3) - 1, 158 + (i * 7 % 4), F_PAJA[1 + (i % 4)]); } R.disco(150, 157, 2, F_BARRO[2]);
  for (const x of [202, 224, 246]) { R.rect(x - 2, 47, x + 2, 69, F_TOBA[6]); R.rect(x - 2, 47, x - 2, 69, F_TOBA[8]); R.rect(x + 2, 47, x + 2, 69, F_TOBA[3]); R.rect(x - 4, 45, x + 4, 47, F_TOBA[7]); R.rect(x - 4, 48, x + 4, 48, F_TOBA[3]); R.rect(x - 4, 68, x + 4, 69, F_TOBA[7]); } for (const a of [202, 224]) for (let i = 0; i <= 22; i++) { const y = 45 - Math.round(Math.sqrt(1 - ((i - 11) / 11.5) ** 2) * 6); R.pset(a + i, y, hex('#a8442e')); R.pset(a + i, y + 1, F_TOBA[2]); } R.rect(222, 55, 226, 55, F_BARRO[4]);
  // las raíces que asoman del campo de arriba
  for (const [x, l, k] of [[196, 16, 1], [214, 22, 2], [252, 13, 3], [178, 10, 4]]) { let X = x; for (let y = 0; y < l; y++) { X += (h(k, y, 144) - 0.5) * 1.6; R.pset(X, y, F_MAD[1]); if (y < l * 0.6) R.pset(X + 1, y, F_MAD[3]); } }
}

const F_FUGA = { x: 160, y: 88, hw: 50, abajo: 86, arriba: 52, paso: 0.2 };

function f_tunel(R, ex) {
  const F = F_FUGA; ex.z = new Float32Array(57600); ex.pl = new Uint8Array(57600);
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const dx = Math.abs(x - F.x), sP = dx / F.hw, sB = (y - F.y) / F.abajo; let s, pl, u;
    if (y >= F.y && sB >= sP) { s = sB; pl = 1; u = (x - F.x) / F.hw / s; } else { const sT = y < F.y ? Math.pow(Math.pow(sP, 3) + Math.pow((F.y - y) / F.arriba, 3), 1 / 3) : sP; s = sT; pl = y < F.y && (F.y - y) / F.arriba > sP * 0.9 ? 3 : 2; u = pl === 2 ? (y - F.y) / s : (x - F.x) / s; }
    s = Math.max(0.035, s); const z = (1 / s - 1) / F.paso, i = y * 320 + x; ex.z[i] = z; ex.pl[i] = pl; const zi = Math.floor(z), fz = z - zi; let v;
    if (pl === 1) { // la huella (se ve entera) y, donde acaba, el canto que tapa el siguiente escalón
      const g = Math.abs(u) < 0.45 ? 0.7 * (1 - Math.abs(u) / 0.45) : 0; v = 6 + g + (f_vn(u * 9, zi * 3 + fz * 1.6, 150) - 0.5) * 1.5 + (h(Math.floor(u * 22), zi, 151) < 0.12 ? -0.9 : 0); if (fz > 0.8) v = 8; else if (fz < 0.16 && z > 0) v = 2.6; else if (fz < 0.34 && z > 0) v -= 1.1;
      if (Math.abs(u) > 0.95) v -= 1.6;
    } else { const a = pl === 2 ? u * 0.9 : u * 0.8, b = z * 9 + (z < 0 ? z * 14 : 0); v = 5.3 + f_toba(Math.round(b + 400), Math.round(a + 200), 152) * 1.7 + (pl === 3 ? -0.2 : 0); if (pl === 2 && Math.abs(a - 24) < 1.1) v += a < 24 ? 0.9 : -1.3; const aro = ((z + 41.4) % 3); if (aro < 0.2) v += 1.5; else if (aro > 2.84) v -= 2; else if (aro < 0.5) v += 0.5; if (pl === 2 && y > F.y && s > 0.1 && sP - sB < 0.05 * s + 0.02) v -= 1.6; }
    if (z > 22) v = 2.5; R.pset(x, y, f_t(F_TOBA, v, x, y));
  }
  // en los muros, a la altura de la mano: hornacinas a la izquierda y bocas de pasillo a la derecha, en fuga
  const P = (z, lado, alto) => { const s = 1 / (1 + F.paso * z); return [F.x + lado * F.hw * s, F.y + alto * s, s]; };
  ex.nichos = []; for (const z of [-2.35, 0.6, 3.6, 7.6, 12.6]) { const [xa, ya, sa] = P(z - 0.55, -1, 8), [xb, yb] = P(z + 0.65, -1, 8); for (let x = Math.round(xa); x <= Math.round(xb); x++) { const u = (x - xa) / Math.max(1, xb - xa), s = (F.x - x) / F.hw, al = 26 * s * Math.sqrt(Math.max(0, 1 - ((u - 0.5) * 2) ** 2) * 0.75 + 0.25), yy = F.y + 8 * s; for (let y = Math.round(yy - al); y <= Math.round(yy); y++) { R.pset(x, y, y === Math.round(yy) ? F_TOBA[8] : u > 0.72 ? F_TOBA[5] : f_t(F_TOBA, 2.4, x, y)); } } const xm = Math.round((xa + xb) / 2), ym = Math.round(F.y + 8 * (F.x - xm) / F.hw) - 1; ex.nichos.push([xm, ym - Math.round(3 * sa), z, sa]); const w = Math.max(1, Math.round(5 * sa)); if (sa > 1.3) { f_vasija(R, xm - 8, ym + 1, 20, 17, F_BARRO, { sinSombra: true, banda: 0.42 }); R.rect(xm + 3, ym - 1, xm + 9, ym, F_BARRO[3]); R.rect(xm + 3, ym - 2, xm + 6, ym - 2, F_BARRO[5]); ex.nichos[ex.nichos.length - 1][0] = xm + 8; ex.nichos[ex.nichos.length - 1][1] = ym - 2; continue; } R.rect(xm - w, ym - Math.round(3 * sa) + 1, xm + w, ym, F_BARRO[3]); R.rect(xm - w, ym - Math.round(3 * sa) + 1, xm, ym - Math.round(3 * sa) + 1, F_BARRO[5]); }
  for (const z of [-1.55, 1.7, 5.6, 10]) { const [xa] = P(z - 0.8, 1, 0), [xb] = P(z + 0.9, 1, 0); for (let x = Math.round(xb); x <= Math.round(xa); x++) { const u = (x - xb) / Math.max(1, xa - xb), s = (x - F.x) / F.hw, arc = Math.sqrt(Math.max(0, 1 - ((u - 0.5) * 2) ** 2)), y0 = F.y - (6 + 30 * arc) * s, y1 = F.y + F.abajo * s - 1; for (let y = Math.round(y0); y <= y1; y++) { const e = u < 0.07 || y < y0 + 1.5; R.pset(x, y, e ? F_TOBA[8] : u < 0.26 ? f_t(F_TOBA, 5.2, x, y) : f_t(F_TOBA, 2.2 + (y - y0) / (y1 - y0) * 1.1 + f_toba(x, y, 153) * 0.5, x, y)); if (!e && u >= 0.26) ex.z[y * 320 + x] = z + 5; } } }
  for (let y = 164; y < 180; y++) for (let x = 227; x < 268; x++) { const s = (x - F.x) / F.hw, zz = (1 / s - 1) / F.paso; if (zz < -2.45 || zz > -0.8 || (x < 233 && y > 178)) continue; R.pset(x, y, y < 166 ? F_TOBA[8] : y === 166 ? F_TOBA[6] : f_t(F_TOBA, 4.6 + f_toba(x, y, 154), x, y)); ex.z[y * 320 + x] = -0.4; ex.pl[y * 320 + x] = 2; }
  f_vasija(R, 251, 166, 34, 25, F_BARRO, { sinSombra: true, banda: 0.38 }); f_vasija(R, 237, 167, 19, 13, F_BARRO, { sinSombra: true, asas: true });
  // una cuerda a modo de pasamanos, con sus argollas, en el muro izquierdo
  for (let q = 0; q < 700; q++) { const z = -3.3 + q / 700 * 19, on = Math.abs(((z + 20) % 2.4) / 2.4 - 0.5) * 2, [x, y, s] = P(z, -0.985, 30 + (1 - on * on) * 5); if (x < 0) continue; R.pset(x, y, F_PAJA[3]); R.pset(x, y + 1, F_PAJA[1]); if (s > 0.6) R.pset(x, y - 1, F_PAJA[4]); if (on > 0.97) R.disco(x + 0.5, y, f_cl(2.4 * s, 1, 2.4), F_K); }
}

function f_escaleraCerca(R, t, o) {
  const b = f_fijo(R, 'escalera-fuga', (ex) => f_tunel(R, ex)), Z = b.ex.z, PL = b.ex.pl, F = F_FUGA;
  R.copiar(b.buf);
  // la luz: el farol alumbra escalón a escalón hasta o.alcance; más allá, penumbra con el dibujo de la piedra
  const alc = o.alcance ?? 5, far = o.farol === null ? null : o.farol ?? [160, 156], tmb = Math.sin(t * 9) * 0.05 + Math.sin(t * 5.3) * 0.04, B = b.ex.mapa ?? (b.ex.mapa = new Float32Array(57600));
  for (let i = 0; i < 57600; i++) { const z = Z[i], zq = PL[i] === 1 ? Math.floor(z) : z, y = (i / 320) | 0, x = i - y * 320; let L = 0.32 - Math.min(0.24, Math.max(0, z) * 0.012); if (far) L += Math.max(0, Math.min(1, (alc - zq) / 3.2 + tmb)) * (z < 0 ? Math.max(0.16, 0.6 + z * 0.13) : 0.84) * (PL[i] === 1 ? 1 : 1 - 0.42 * f_cl((112 - y) / 100)); { const c = Math.hypot((x - 302) / 1.1, y - 20); if (c < 66) L = lerp(0.24, L, f_cl((c - 26) / 40)); } B[i] = L; }
  f_luz(R, B, far ? [[far[0], far[1], 58, 0.35]] : []);
  // los candiles de las hornacinas, apagados salvo o.lamparas (0–1: se encienden de arriba abajo)
  const lm = (o.lamparas ?? 0) * 5; for (const [k, [x, y, , s]] of b.ex.nichos.entries()) if (lm > k + 0.3) { f_brillo(R, x, y, Math.min(17, Math.round(26 * s)), 0.8, t, undefined, k); f_llama(R, x, y, t, s > 0.7 ? 2 : 1, k); }
  // lo que respira en el hueco: el polvo en la luz, una gota que cae escalón abajo, el frío que sube del fondo y una polilla
  if (far) f_motas(R, [F.x - 60, 60, F.x + 60, 172], 34, t, (x, y) => Z[y * 320 + x] < alc && Z[y * 320 + x] > -1.5);
  for (let k = 0; k < 6; k++) { const u = (t * 0.13 + k / 6) % 1, s = 0.12 + u * 0.75, x = F.x + Math.sin(k * 2.2 + u * 3) * F.hw * s * 0.7, y = F.y + F.abajo * s * 0.72; f_polvo(R, Math.round(x), Math.round(y), 5 + u * 15, 0.28 * (1 - u), t, hex('#a8a0b8'), k); }
  { const u = (t * 0.8) % 1, z = Math.floor(t * 0.8) % 7, s = 1 / (1 + F.paso * (z + 0.5)), x = Math.round(F.x + 14 * s), y1 = Math.round(F.y + F.abajo * s), y = Math.round(y1 - Math.abs(Math.sin(u * Math.PI)) * 14 * s); R.pset(x, y, hex('#c8e4f0')); if (u > 0.9) { R.pset(x - 2, y1, hex('#c8e4f0')); R.pset(x + 2, y1, hex('#c8e4f0')); } }
  if (far) { const a = t * 2.4, x = Math.round(far[0] + Math.cos(a) * 15 + Math.sin(a * 2.7) * 4), y = Math.round(far[1] - 12 + Math.sin(a * 1.4) * 9), w = Math.floor(t * 12) & 1; R.pset(x, y, F_CAL[5]); R.pset(x - 1, y - w, F_CAL[4]); R.pset(x + 1, y - w, F_CAL[4]); }
}

// las salas: [piso 1–6, x0, x1, tipo] (el suelo del piso p está en y 30 + 24·p; la clave, 17 px más arriba)
const f_sueloP = (p) => 30 + 24 * p;

const F_SALAS = [[1, 14, 100, 'establo'], [1, 106, 148, 'entrada'], [1, 154, 180, 'pajar'], [1, 202, 266, 'telar'], [2, 14, 118, 'bodega'], [2, 126, 180, 'lagar'], [2, 202, 296, 'dormir'], [3, 14, 78, 'sacos'], [3, 86, 180, 'cocina'], [3, 202, 304, 'comedor'], [4, 14, 112, 'pasillo'], [4, 120, 180, 'escuela'], [4, 202, 304, 'dormir2'], [5, 14, 74, 'granero'], [5, 82, 180, 'taller'], [6, 14, 112, 'queseria'], [6, 120, 180, 'cisterna']];

const F_IGLESIA = [202, 132, 304, 174];

// los tramos de escalera: [x arriba, y arriba, x abajo, y abajo] (baja 24 px en 24)
const F_TRAMOS = [[112, 30, 136, 54], [156, 54, 180, 78], [44, 78, 20, 102], [274, 102, 298, 126], [110, 126, 86, 150], [140, 150, 164, 174]];

const F_POZO = [185, 195];

// el recorrido de los que bajan: de la llanura a la iglesia, pasando por los seis pisos
const F_CAMINO = [[2, 30], [112, 30], [136, 54], [156, 54], [180, 78], [44, 78], [20, 102], [274, 102], [298, 126], [110, 126], [86, 150], [140, 150], [164, 174], [214, 174]];

const F_LARGO = F_CAMINO.slice(1).map(([x, y], i) => Math.hypot(x - F_CAMINO[i][0], y - F_CAMINO[i][1])), F_TOTAL = F_LARGO.reduce((a, b) => a + b, 0);

const f_enCamino = (d) => { d = f_cl(d, 0, F_TOTAL - 0.01); let k = 0; while (d > F_LARGO[k]) { d -= F_LARGO[k]; k++; } const [a, b] = F_CAMINO[k], [c, e] = F_CAMINO[k + 1], u = d / F_LARGO[k], esc = b !== e; return { x: lerp(a, c, u), y: esc ? b + Math.min(24, Math.ceil(u * 8) * 3) : b, dir: c > a ? 1 : -1, piso: Math.round((lerp(b, e, u) - 30) / 24) }; };

// dónde hay luz en cada sala: [piso, x, y, tipo de fuego (1 candil, 2 brasero, 3 hogar)]
const F_FUEGOS = [[1, 30, 43, 1], [1, 84, 43, 1], [1, 119, 47, 1], [1, 234, 43, 1], [2, 36, 67, 1], [2, 92, 67, 1], [2, 140, 67, 1], [2, 226, 67, 1], [2, 272, 67, 1], [3, 52, 91, 1], [3, 122, 100, 3], [3, 164, 91, 1], [3, 228, 90, 1], [3, 266, 90, 1], [4, 34, 115, 1], [4, 92, 115, 1], [4, 150, 114, 1], [4, 224, 115, 1], [4, 264, 115, 1], [5, 44, 139, 1], [5, 104, 149, 2], [5, 158, 139, 1], [6, 40, 163, 1], [6, 90, 163, 1], [6, 150, 162, 1], [6, 224, 170, 1], [6, 282, 170, 1], [6, 246, 160, 1], [6, 260, 160, 1]];

const f_sala = (R, ex, p, x0, x1, y0, y1, k) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { if (!f_arco(x, y, x0, y0, x1, y1, 5) || (y < y0 + 2 && f_vn(x / 4, y0, 160) > 0.62)) continue; ex.piso[y * 320 + x] = p; ex.sala[y * 320 + x] = 1; let L = 0; for (const [q, a, b, s] of F_FUEGOS) if (q === p || (p === 6 && q === 6)) { const d = Math.hypot(x - a, (y - b) * 1.2); L = Math.max(L, 1 - d / (s === 1 ? 26 : 34)); } let v = 5 + L * 3 + f_toba(x, y, k) * 0.62; const te = y - y0; if (te < 3) v -= (3 - te) * 0.9; if (x - x0 < 3) v -= 1.2; if (x1 - x < 2) v += 0.5; if (y >= y1 - 1) v = y === y1 - 1 ? 7.4 : 6.2; R.pset(x, y, f_t(F_TOBA, v, x, y)); } };

function f_ciudadFija(R, ex) {
  ex.piso = new Uint8Array(57600); ex.sala = new Uint8Array(57600); const S = ex.sala, P = ex.piso;
  // la roca cortada: capas de ceniza y toba, guijarros, grietas (más oscura que las salas, para que se lean)
  for (let y = 30; y < 180; y++) for (let x = 0; x < 320; x++) { const e = y + Math.sin(x / 34) * 2.6 + f_vn(x / 30, y / 40, 161) * 7, ca = Math.floor(e / 11), fe = e - ca * 11; let v = 3.3 + (h(ca, 3, 162) - 0.5) * 1.2 + (f_vn(x / 12, y / 5, 163) - 0.5) * 1.2 + (fe < 1 ? -0.7 : 0) + (h(x, y, 164) < 0.03 ? 0.9 : h(x, y, 165) < 0.03 ? -0.8 : 0); if (Math.abs(f_vn(x / 22, y / 17, 166) - 0.5) < 0.01) v -= 1.4; if (y < 36) { v = y < 32 ? 2 + (y - 30) : 2.6 + (f_vn(x / 3, y, 167) - 0.5) * 2; R.pset(x, y, y < 33 ? f_t(f_pal(['#5a4a2a', '#8a7038', '#b89a50', '#d8be70']), 2.8 - (y - 30) * 0.8 + (h(x, y, 168) - 0.5), x, y) : f_t(F_TOBA, v, x, y)); P[y * 320 + x] = 0; continue; } R.pset(x, y, f_t(F_TOBA, v, x, y)); }
  for (const [p, a, b] of F_SALAS) f_sala(R, ex, p, a, b, f_sueloP(p) - 17, f_sueloP(p), 170 + p * 3 + a);
  f_sala(R, ex, 6, F_IGLESIA[0], F_IGLESIA[2], F_IGLESIA[1], F_IGLESIA[3], 190);
  // los pasos entre salas (bajos, hay que agacharse) y los que cruzan el pozo por un tablón
  const carva = (p, x, y, v) => { if (x < 0 || x > 319 || y < 0 || y > 179) return; const i = y * 320 + x; P[i] = p; S[i] = 1; R.pset(x, y, f_t(F_TOBA, v + f_toba(x, y, 175) * 0.5, x, y)); };
  for (const [p, a, b] of [[1, 100, 106], [1, 148, 154], [1, 180, 202], [2, 118, 126], [2, 180, 202], [3, 78, 86], [3, 180, 202], [4, 112, 120], [4, 180, 202], [5, 74, 82], [6, 112, 120], [6, 180, 202]]) { const y1 = f_sueloP(p); for (let x = a; x <= b; x++) for (let y = y1 - 12; y <= y1; y++) carva(p, x, y, y >= y1 - 1 ? 7 : 4 - (y === y1 - 12 ? 1.4 : 0)); }
  // el pozo del aire: de la llanura al agua, con sus huecos para los pies
  for (let y = 30; y < 180; y++) for (let x = F_POZO[0]; x <= F_POZO[1]; x++) { const d = (x - 190) / 6; P[y * 320 + x] = 7; S[y * 320 + x] = 1; R.pset(x, y, f_fondoPozo(x, y, F_POZO[0], F_POZO[1], 30, 168)); }
  for (const p of [1, 2, 3, 4, 6]) { const y = f_sueloP(p); if (p < 6) { R.rect(183, y - 1, 197, y - 1, F_MAD[4]); R.rect(183, y, 197, y, F_MAD[1]); } }
  // las escaleras: se abre el hueco en la roca y se tallan los peldaños (macizos, con su zanca)
  for (const [k, [xa, ya, xb, yb]] of F_TRAMOS.entries()) { const d = Math.sign(xb - xa); for (let q = 0; q <= 26; q++) { const x = xa + d * q, ye = ya + Math.min(24, (Math.floor(q / 3) + 1) * 3); for (let y = Math.max(ya - 11, ye - 13); y < ye; y++) if (y > 29 && !S[y * 320 + x]) carva(k + 1, x, y, 4.4); if (q < 24) for (let y = ye; y <= Math.min(yb, ye + 5); y++) { S[y * 320 + x] = 1; P[y * 320 + x] = Math.min(6, k + 1); R.pset(x, y, y === ye ? F_TOBA[8] : y === ye + 5 ? F_TOBA[1] : q % 3 === 0 ? F_TOBA[3] : F_TOBA[5]); } } }
  // el tiro de la cocina: sube por la roca, tuerce y sale a la llanura
  for (const [a, b, c, d] of [[120, 57, 123, 86], [120, 56, 152, 59], [150, 30, 153, 59]]) for (let y = b; y <= d; y++) for (let x = a; x <= c; x++) { const i = y * 320 + x; if (P[i] && y < 84) continue; S[i] = 1; P[i] = 8; R.pset(x, y, f_t(F_TOBA, 0.7 + (h(x, y, 177) - 0.5), x, y)); }
  // el filo oscuro de cada hueco y el canto claro del suelo cortado
  const D = R.nuevo(); D.set(R.buf); for (let y = 31; y < 179; y++) for (let x = 1; x < 319; x++) { const i = y * 320 + x; if (S[i]) continue; if (S[i - 1] || S[i + 1] || S[i + 320]) D[i] = F_TOBA[0]; else if (S[i - 320]) D[i] = F_TOBA[6]; else if (S[i + 640] || S[i - 640]) D[i] = F_TOBA[2]; } R.copiar(D);
  for (const [p, a, b, tipo] of F_SALAS) F_MUEBLES[tipo]?.(R, a, b, f_sueloP(p)); f_iglesiaMini(R);
  for (const [, x, y, s] of F_FUEGOS) if (s === 1 && y !== 170 && y !== 160) { R.rect(x - 2, y + 1, x + 2, y + 1, F_TOBA[2]); R.rect(x - 1, y + 1, x + 1, y + 1, F_BARRO[3]); }
}

// el fondo del pozo del aire: roca tallada en redondo, con la luz azul del cielo que se apaga hacia abajo, los huecos para
// los pies a los dos lados y el agua desde yAgua
const f_fondoPozo = (x, y, x0, x1, ya, yAgua) => { const an = x1 - x0, u = (x - x0) / an, p = f_cl((y - ya) / (yAgua - ya)); if (y >= yAgua) return y === yAgua ? hex('#9ad4e4') : hex('#2e6a8a'); let v = 7.2 - p * 4 - Math.abs(u - 0.42) * 3.4 + f_toba(x, y, 176) * 0.7; const n = y % 9; if (n < 2 && (u < 0.22 ? (y / 9 | 0) & 1 : u > 0.8 && !((y / 9 | 0) & 1))) v = 1; else if (n === 2 && (u < 0.22 || u > 0.8)) v += 0.6; return f_mez(f_t(F_TOBA, v, x, y), hex('#9ccce4'), 0.4 - p * 0.3); };

// un jirón de aire que baja serpenteando
const f_jiron = (R, x, y, n, t, k, c = hex('#eef8fa')) => { for (let j = 0; j < n; j++) { const X = Math.round(x + Math.sin((y + j) * 0.28 + t * 2 + k) * 1.3), Y = Math.round(y + j); R.pset(X, Y, f_mez(R.pget(X, Y), c, 0.25 + 0.45 * Math.sin((j + 0.5) / n * Math.PI))); } };

// los muebles de cada sala (a, b: los lados; s: el suelo)
const f_barrita = (R, x0, y0, x1, y1, c, cl) => { R.rect(x0 - 1, y0 - 1, x1 + 1, y1 + 1, F_K); R.rect(x0, y0, x1, y1, c); R.rect(x0, y0, x1, y0, cl); };

const f_bola = (R, x, y, r, c) => { R.disco(x + 0.5, y + 0.5, r + 1, F_K); R.disco(x + 0.5, y + 0.5, r, (X, Y) => (X - x + Y - y < -r * 0.6 ? f_mez(c, F_BLANCO, 0.45) : X - x + Y - y > r * 0.7 ? f_mez(c, F_K, 0.35) : c)); };

const F_MUEBLES = {
  establo: (R, a, b, s) => { for (let x = a + 3; x < b - 2; x++) if (h(x, 1, 180) > 0.35) { R.pset(x, s - 1, F_PAJA[2 + (x % 3)]); if (x % 4 === 0) R.pset(x, s - 2, F_PAJA[3]); } for (const x of [a + 32, a + 60]) { R.rect(x, s - 14, x + 2, s, F_TOBA[7]); R.rect(x, s - 14, x, s, F_TOBA[8]); R.rect(x + 2, s - 14, x + 2, s, F_TOBA[3]); } for (const x of [a + 3, a + 38, a + 66]) { f_barrita(R, x, s - 6, x + 9, s - 3, F_TOBA[5], F_TOBA[7]); for (let i = 0; i < 10; i++) R.pset(x + i, s - 7 - (i * 5 % 3), F_PAJA[2 + (i % 3)]); } },
  entrada: (R, a, b, s) => { f_vasija(R, b - 5, s - 1, 9, 7); f_bola(R, a + 5, s - 5, 4, F_TOBA[5]); R.pset(a + 5, s - 5, F_K); },
  pajar: (R, a, b, s) => { for (let j = 0; j < 11; j++) for (let i = -12 + j; i <= 12 - j * 0.6; i++) R.pset(a + 13 + i, s - 1 - j, f_t(F_PAJA, 3 - i / 9 - (h(i, j, 181) - 0.5) * 2, i & 3, j)); R.linea(b - 3, s - 14, b - 6, s - 1, F_MAD[1]); R.rect(b - 5, s - 15, b - 1, s - 14, F_MAD[1]); },
  telar: (R, a, b, s) => { f_barrita(R, a + 8, s - 14, a + 9, s - 1, F_MAD[4], F_MAD[4]); f_barrita(R, a + 26, s - 14, a + 27, s - 1, F_MAD[4], F_MAD[4]); f_barrita(R, a + 7, s - 14, a + 28, s - 13, F_MAD[3], F_MAD[4]); for (let y = s - 12; y < s - 1; y++) for (let x = a + 11; x < a + 25; x++) R.pset(x, y, y < s - 8 ? (x & 1 ? F_CAL[5] : F_TOBA[4]) : f_tejido((x - a - 11) / 14, 0.1 + (y - s + 8) / 9, 0, 2)); for (const [i, c] of [[44, '#b03a30'], [50, '#3a6a9a'], [56, '#d8a038']]) f_bola(R, a + i, s - 3, 2, hex(c)); for (let k = 0; k < 4; k++) { R.rect(a + 40 + k * 6, s - 14, a + 43 + k * 6, s - 9, hex(['#d8a038', '#b03a30', '#e8dcc0', '#3a6a9a'][k])); } },
  bodega: (R, a, b, s) => { for (const [x, al, w] of [[50, 13, 11], [62, 12, 10], [74, 13, 11], [86, 11, 9]]) f_vasija(R, a + x, s - 1, al, w, F_BARRO, { tapa: true }); for (const [x, c] of [[95, '#6a3a78'], [100, '#8a4a90']]) { f_barrita(R, a + x - 2, s - 4, a + x + 2, s - 2, F_PAJA[2], F_PAJA[4]); for (let i = -2; i <= 2; i++) R.pset(a + x + i, s - 5 - (i & 1), hex(c)); } },
  lagar: (R, a, b, s) => { f_barrita(R, a + 4, s - 6, a + 26, s - 1, F_TOBA[5], F_TOBA[7]); for (let x = a + 5; x < a + 26; x++) { R.pset(x, s - 6, hex('#7a3a80')); R.pset(x, s - 7, x % 2 ? hex('#a05aa0') : hex('#5a2a60')); } R.rect(a + 27, s - 4, a + 29, s - 3, F_TOBA[4]); f_vasija(R, a + 33, s - 1, 5, 6); },
  dormir: (R, a, b, s) => { for (let x = a + 6; x < b - 4; x += 21) f_barrita(R, x, s - 3, x + 15, s - 1, F_TOBA[5], F_TOBA[7]); for (const x of [a + 46]) { for (let j = 0; j < 8; j++) for (let i = 0; i < 12; i++) R.pset(x + i, s - 14 + j, f_tejido(i / 11, j / 7, 1, 2)); } },
  sacos: (R, a, b, s) => { for (const [x, al] of [[34, 9], [43, 10], [52, 9]]) f_saco(R, a + x, s - 1, al, 9); f_saco(R, a + 47, s - 9, 7, 8); f_vasija(R, a + 60, s - 1, 9, 7); },
  cocina: (R, a, b, s) => { f_barrita(R, a + 28, s - 5, a + 43, s - 1, F_TOBA[4], F_TOBA[7]); R.rect(a + 32, s - 4, a + 39, s - 1, F_K); f_vasija(R, a + 36, s - 6, 5, 8, f_pal(['#201820', '#3a3038', '#5a4e54', '#8a7c80']), { sinSombra: true }); f_barrita(R, a + 54, s - 7, a + 76, s - 6, F_MAD[4], F_MAD[5]); R.rect(a + 56, s - 5, a + 57, s - 1, F_MAD[1]); R.rect(a + 73, s - 5, a + 74, s - 1, F_MAD[1]); for (const x of [58, 63, 68]) { R.disco(a + x + 0.5, s - 8, 2, hex('#d8984a')); R.pset(a + x, s - 9, hex('#f8d090')); } R.rect(a + 72, s - 9, a + 75, s - 8, hex('#6a9a4a')); for (const [x, c] of [[8, 3], [13, 4], [18, 3]]) { R.linea(a + x, s - 16, a + x, s - 13, F_K); R.disco(a + x + 0.5, s - 11, c / 1.6, F_COBRE[3]); } for (const x of [82, 88]) f_vasija(R, a + x, s - 1, 7, 6); },
  comedor: (R, a, b, s) => { f_barrita(R, a + 10, s - 6, a + 60, s - 5, F_TOBA[7], F_TOBA[8]); for (const x of [14, 34, 54]) f_barrita(R, a + x, s - 4, a + x + 3, s - 1, F_TOBA[4], F_TOBA[5]); for (let x = 14; x < 60; x += 7) { R.rect(a + x, s - 8, a + x + 2, s - 7, x % 2 ? F_BARRO[3] : F_BARRO[4]); } f_vasija(R, a + 37, s - 7, 5, 5, F_BARRO, { sinSombra: true }); },
  pasillo: (R, a, b, s) => { R.rect(a + 40, s - 16, a + 43, s, F_TOBA[6]); R.rect(a + 40, s - 16, a + 40, s, F_TOBA[8]); R.rect(a + 57, s - 16, a + 60, s, F_TOBA[6]); R.rect(a + 60, s - 16, a + 60, s, F_TOBA[3]); f_barrita(R, a + 4, s - 5, a + 24, s - 1, F_TOBA[5], F_TOBA[7]); },
  escuela: (R, a, b, s) => { for (const x of [10, 25, 40]) R.linea(a + x, s - 16, a + x, s - 14, hex('#a8442e')); for (let x = a + 4; x < b - 3; x++) R.pset(x, s - 13, x % 5 < 3 ? hex('#a8442e') : F_TOBA[7]); f_barrita(R, a + 6, s - 3, a + 36, s - 1, F_TOBA[5], F_TOBA[7]); f_barrita(R, a + 45, s - 7, a + 51, s - 1, F_MAD[3], F_MAD[4]); R.rect(a + 45, s - 9, a + 51, s - 8, F_BLANCO); R.pset(a + 48, s - 8, F_K); },
  dormir2: (R, a, b, s) => { for (let x = a + 4; x < a + 70; x += 21) f_barrita(R, x, s - 3, x + 15, s - 1, F_TOBA[5], F_TOBA[7]); f_barrita(R, a + 26, s - 14, a + 36, s - 9, hex('#3a6a9a'), hex('#7aa8c8')); },
  granero: (R, a, b, s) => { for (const x of [10, 24, 38]) { f_vasija(R, a + x, s - 1, 13, 12, F_BARRO, { tapa: true }); } f_barrita(R, a + 48, s - 5, a + 57, s - 1, F_PAJA[2], F_PAJA[4]); },
  taller: (R, a, b, s) => { f_barrita(R, a + 18, s - 4, a + 26, s - 1, F_TOBA[4], F_TOBA[6]); f_barrita(R, a + 68, s - 6, a + 86, s - 5, F_MAD[4], F_MAD[5]); R.rect(a + 70, s - 4, a + 71, s - 1, F_MAD[1]); R.rect(a + 84, s - 4, a + 85, s - 1, F_MAD[1]); for (let k = 0; k < 5; k++) { R.linea(a + 66 + k * 5, s - 15, a + 66 + k * 5, s - 12, F_K); R.rect(a + 65 + k * 5, s - 12, a + 67 + k * 5, s - 11, [hex('#8a94a0'), F_MAD[4]][k & 1]); } f_barrita(R, a + 34, s - 5, a + 40, s - 1, hex('#5a6470'), hex('#a8b4c0')); },
  queseria: (R, a, b, s) => { f_barrita(R, a + 6, s - 9, a + 26, s - 8, F_MAD[3], F_MAD[4]); for (const x of [8, 14, 20]) { R.rect(a + x, s - 12, a + x + 4, s - 10, hex('#f4dc8a')); R.rect(a + x, s - 12, a + x + 4, s - 12, F_BLANCO); R.rect(a + x, s - 6, a + x + 4, s - 4, hex('#ecc86a')); } f_barrita(R, a + 6, s - 3, a + 26, s - 2, F_MAD[3], F_MAD[4]); for (let x = a + 60; x < b - 4; x++) if (h(x, 2, 180) > 0.3) R.pset(x, s - 1, F_PAJA[2 + (x % 3)]); f_barrita(R, a + 84, s - 6, a + 94, s - 3, F_TOBA[5], F_TOBA[7]); for (let i = 0; i < 10; i++) R.pset(a + 84 + i, s - 7 - (i % 2), F_PAJA[3]); },
  cisterna: (R, a, b, s) => { f_barrita(R, a + 4, s - 5, a + 18, s - 1, F_TOBA[4], F_TOBA[7]); R.rect(a + 5, s - 5, a + 17, s - 4, hex('#4a9ac0')); for (const x of [48, 55]) f_vasija(R, a + x, s - 1, 9, 7, F_BARRO, { asas: true }); },
};

// la iglesia, de dos pisos de alto: tres arcos sobre columnas, el ábside con su cruz tallada, el altar y la cenefa roja
function f_iglesiaMini(R) {
  const [a, y0, b, s] = F_IGLESIA, ROJ = hex('#a8442e'), cx = 253;
  for (let x = a + 6; x < b - 5; x++) { if (R.pget(x, y0 + 4)) R.pset(x, y0 + 5, x % 6 < 3 ? ROJ : F_TOBA[8]); if (x % 6 === 1) { R.pset(x, y0 + 7, ROJ); R.pset(x + 1, y0 + 8, ROJ); R.pset(x - 1, y0 + 8, ROJ); } }
  for (let y = y0 + 9; y < s - 1; y++) for (let x = cx - 14; x <= cx + 14; x++) if (f_arco(x, y, cx - 12, y0 + 10, cx + 12, s, 12)) R.pset(x, y, f_t(F_TOBA, 6.6 + (cx - x) / 14 - (y > s - 12 ? 0.8 : 0) + f_toba(x, y, 191) * 0.4, x, y)); else if (f_arco(x, y, cx - 14, y0 + 8, cx + 14, s, 14)) R.pset(x, y, (x + y) % 5 < 3 ? ROJ : F_TOBA[8]);
  // la cruz, dentro de un círculo, tallada y pintada
  R.disco(cx + 0.5, y0 + 21.5, 8.6, F_TOBA[3]); R.disco(cx + 0.5, y0 + 21.5, 7.6, F_TOBA[8]); for (let j = -6; j <= 6; j++) for (let i = -6; i <= 6; i++) if ((Math.abs(i) <= 1 + (Math.abs(j) > 4 ? 1 : 0) && Math.abs(j) <= 6) || (Math.abs(j) <= 1 + (Math.abs(i) > 4 ? 1 : 0) && Math.abs(i) <= 6)) R.pset(cx + i, y0 + 21 + j, i === 1 || j === 1 ? hex('#7a2c20') : ROJ);
  f_barrita(R, cx - 7, s - 7, cx + 7, s - 2, F_TOBA[6], F_BLANCO); R.rect(cx - 7, s - 6, cx + 7, s - 5, hex('#c83a34')); R.rect(cx - 7, s - 4, cx + 7, s - 4, F_COBRE[4]);
  for (const x of [a + 16, a + 33, b - 33, b - 16]) { R.rect(x - 3, y0 + 14, x + 3, s - 1, F_K); R.rect(x - 2, y0 + 14, x + 2, s - 1, F_TOBA[6]); R.rect(x - 2, y0 + 14, x - 1, s - 1, F_TOBA[8]); R.rect(x + 2, y0 + 14, x + 2, s - 1, F_TOBA[4]); R.rect(x - 4, y0 + 12, x + 4, y0 + 14, F_TOBA[7]); R.rect(x - 4, y0 + 15, x + 4, y0 + 15, F_TOBA[2]); R.rect(x - 4, s - 3, x + 4, s - 1, F_TOBA[7]); R.rect(x - 2, y0 + 20, x + 2, y0 + 20, ROJ); }
}

// la llanura de arriba, en 30 px: el cielo de la mañana, el volcán, las casas, los álamos y los corrales
function f_arribaCiudad(R, ex) {
  const cie = f_pal(['#6ab0e0', '#8cc4e8', '#b4daee', '#dcecec', '#f8ecd0']); ex.cielo = new Set(cie); for (let y = 0; y < 30; y++) for (let x = 0; x < 320; x++) R.pset(x, y, f_t(cie, y / 6.6, x, y));
  for (let x = 196; x < 280; x++) { const m = 26 - Math.round(12 * Math.exp(-(((x - 238) / 15) ** 2)) + f_vn(x / 5, 2, 200) * 3); for (let y = m; y < 30; y++) R.pset(x, y, y < m + 5 - Math.abs(x - 238) / 5 ? (x < 238 ? F_BLANCO : hex('#c8d8ec')) : f_t(f_pal(['#8494b8', '#a4b0cc', '#c8d0dc']), 1.4 + (x < 238 ? 0.6 : -0.4) + (y - m) / 14, x, y)); }
  for (let x = 0; x < 320; x++) { const m = 28 - Math.round(f_vn(x / 17, 5, 201) * 3); for (let y = m; y < 30; y++) R.pset(x, y, f_t(f_pal(['#a89058', '#c8ae70', '#e4cc90']), 1 + (h(x >> 1, y, 202) - 0.5) * 1.6, x, y)); }
  for (const [x, a, w] of [[6, 13, 5], [286, 9, 4], [306, 12, 5], [176, 9, 4]]) for (let j = 0; j < a; j++) { const u = j / a, q = w * (0.3 + 0.7 * u); for (let i = Math.round(-q); i <= q; i++) R.pset(x + i, 30 - a + j, j < 3 ? F_TOBA[2 + (i < 0 ? 1 : 0)] : f_t(F_TOBA, 6.8 - i / q * 1.5, x + i, 30 - a + j)); if (a > 10) R.pset(x, 30 - a + 6, F_TOBA[1]); }
  for (const [x, w, a, k] of [[22, 15, 10, 1], [38, 12, 13, 2], [52, 17, 9, 3], [72, 13, 12, 4], [88, 16, 10, 5], [206, 14, 10, 6], [222, 12, 8, 7]]) { for (let j = 0; j < a; j++) for (let i = 0; i < w; i++) R.pset(x + i, 30 - a + j, i === 0 || i === w - 1 ? F_TOBA[1] : j === 0 ? F_TOBA[8] : f_t(F_TOBA, (i > w - 5 ? 4.4 : 6.6) + (h(i, j, 203 + k) - 0.5) - (j % 3 === 0 ? 0.6 : 0), x + i, j)); R.rect(x + 3, 26, x + 5, 29, F_MAD[1]); if (w > 13) { R.rect(x + 9, 32 - a, x + 10, 34 - a, F_K); } }
  for (const x of [67, 106, 218, 236]) for (let j = 0; j < 13; j++) { const w = j < 3 ? 0 : j < 10 ? 1 : 0; for (let i = -w; i <= w; i++) R.pset(x + i, 17 + j, j > 10 ? F_MAD[2] : (i + j) % 3 ? hex('#4a7a3e') : hex('#78a850')); }
}

function f_ciudadGeneral(R, t, o) {
  const vida = f_cl(o.vida ?? 1), pis = o.pisos ?? 1, arr = f_fijo(R, 'ciudad-arriba', (ex) => f_arribaCiudad(R, ex)), b = f_fijo(R, 'ciudad-corte', (ex) => f_ciudadFija(R, ex));
  // arriba: el cielo con nubes a tres velocidades y pájaros; humo de las casas
  { const B = R.buf; B.set(arr.buf.subarray(0, 30 * 320)); const pasa = (x, y) => x >= 0 && x < 320 && y >= 0 && y < 30 && arr.ex.cielo.has(arr.buf[y * 320 + x]), W = [hex('#c4d8ea'), hex('#e8f0f2'), F_BLANCO]; f_nube(R, ((t * 1.5 + 130) % 400) - 40, 13, 34, 5, W, pasa); f_nube(R, ((t * 0.8 + 250) % 400) - 40, 17, 24, 6, W, pasa); f_nube(R, ((t * 2.3 + 20) % 400) - 40, 15, 20, 7, W, pasa); for (let k = 0; k < 5; k++) f_ave(R, ((t * 9 + k * 6 + 120) % 340) - 8, 19 + (k % 3) * 2 + Math.sin(t + k), t, k, hex('#4a5468')); }
  { const B = R.buf, S = b.buf, P = b.ex.piso, L = []; for (let p = 0; p <= 8; p++) L[p] = p === 0 ? 1 : p === 7 ? Math.min(1, 0.45 + pis) : p === 8 ? 1 : f_cl(pis * 7 - p + 0.2); const TX = pis < 1;
    if (!TX) B.set(S.subarray(9600), 9600); else for (let i = 9600; i < 57600; i++) { const p = P[i], c = S[i]; let l = L[p]; if (p && p < 7 && l > 0 && l < 1) l = f_cl(l * 2 - (i % 320) / 320); if (l >= 1) { B[i] = c; continue; } const y = (i / 320) | 0, q = Math.floor(l * 5 + F_B4[(y & 3) * 4 + ((i % 320) & 3)]) / 5, m = 0.3 + 0.7 * q, w = 1 - q; B[i] = (0xff000000 | (((((c >> 16) & 255) * m + 26 * w) | 0) << 16) | (((((c >> 8) & 255) * m + 14 * w) | 0) << 8) | (((c & 255) * m + 18 * w) | 0)) >>> 0; }
    b.ex.L = L; }
  const L = b.ex.L, luz = (p, x) => (pis >= 1 ? 1 : f_cl((L[p] ?? 1) * 2 - x / 320)), ve = (p, x) => luz(p, x) > 0.55;
  // las casas de arriba humean; en la llanura esperan burros, ovejas y vecinos
  f_humo(R, 28, 19, 14, t, { n: 6, dx: 7, dens: 0.6 }); f_humo(R, 78, 17, 12, t, { n: 5, dx: 7, dens: 0.5 }); f_humo(R, 152, 30, 20, t, { n: 7, dx: 9, dens: 0.75, r: 1.4 });
  for (let k = 0; k < 5; k++) { const x = 246 + k * 7 + Math.round(Math.sin(t * 0.3 + k * 2) * 2); f_bicho(R, 'cabra', x, 30, t, { k: k % 2 ? 0 : 3, dir: k % 2 ? 1 : -1 }); }
  // los fuegos, con su temblor
  for (const [k, [p, x, y, s]] of F_FUEGOS.entries()) { if (!ve(p, x)) continue; f_brillo(R, x, y - 1, s === 1 ? 7 : 11, 0.55, t, undefined, k); f_llama(R, x, y, t, s, k); }
  // el humo de la cocina, que sube por su tiro
  if (ve(3, 122)) { const H = f_pal(['#34241e', '#5a4236', '#86705e', '#b8a48e']); for (let d = 0; d < 84; d++) for (let q = -1; q <= 1; q++) { const x = d < 28 ? 121 + q : d < 58 ? 121 + d - 28 : 151 + q, y = d < 28 ? 86 - d : d < 58 ? 57 + q : 57 - (d - 58); if (y > 31) R.pset(x, y, f_t(H, 1.5 + Math.sin(d * 0.42 - t * 3.4 + q * 0.9) * 1.1 + Math.sin(d * 0.17 - t * 1.9) * 0.6, x, y)); } f_humo(R, 122, 95, 9, t, { n: 4, abre: 2, dens: 0.6 }); }
  // el pozo: el aire que baja, el cubo que sube y el agua que tiembla
  for (let k = 0; k < 12; k++) { const u = (t * 0.16 + k / 12) % 1; f_jiron(R, 187 + (k * 5 % 7), 31 + u * 128, 7, t, k); } { const u = 0.5 - 0.5 * Math.cos(t * 0.5), y = Math.round(lerp(150, 44, u)); R.linea(190, 26, 190, y, F_PAJA[3]); f_barrita(R, 188, y, 192, y + 4, F_MAD[3], F_MAD[5]); R.pset(189, y, hex('#9adcf0')); R.pset(191, y, hex('#9adcf0')); } f_madera(R, 182, 24, 183, 30, 3, { sinFilo: true }); f_madera(R, 197, 24, 198, 30, 3, { sinFilo: true }); f_madera(R, 181, 23, 199, 25, 3); for (let x = 185; x <= 195; x++) { R.pset(x, 168, Math.sin(x * 1.1 + t * 3) > 0 ? hex('#bfe8f4') : hex('#6ab8d4')); if (Math.sin(x * 0.9 - t * 2) > 0.5) R.pset(x, 172, hex('#5aa4c4')); }
  // ── la vida ── cada cual en lo suyo: [piso, x, pose, dir, k, dy]
  const G = [[1, 52, 'obra', 1, 3], [1, 140, 'pie', -1, 40], [1, 166, 'obra', -1, 8], [1, 222, 'obra', 1, 12], [1, 252, 'sienta', -1, 5], [2, 54, 'obra', 1, 21], [2, 106, 'carga', 1, 22], [2, 212, 'nino', 1, 30], [2, 258, 'pie', 1, 33], [2, 265, 'pie', -1, 34], [3, 40, 'obra', 1, 14], [3, 112, 'obra', 1, 15], [3, 134, 'obra', -1, 17], [3, 152, 'obra', -1, 18], [3, 283, 'pie', -1, 41], [4, 50, 'pie', 1, 42], [4, 173, 'obra', -1, 43], [4, 292, 'nino', -1, 44], [5, 54, 'carga', 1, 45], [5, 96, 'obra', 1, 46], [5, 124, 'obra', -1, 47], [5, 160, 'obra', 1, 48], [6, 48, 'obra', -1, 49], [6, 74, 'pie', 1, 50], [6, 142, 'obra', -1, 51]];
  const nG = Math.round(G.length * vida); for (const [i, [p, x, pose, dir, k]] of G.entries()) if (i * 7 % G.length < nG && ve(p, x)) f_gente(R, x, f_sueloP(p) - 1, t, { k, pose, dir, quieto: pose === 'carga' });
  if (vida > 0.2) {
    if (ve(1, 60)) { f_bicho(R, 'cabra', 18, 53, t, { k: 0, dir: -1 }); f_bicho(R, 'cabra', 34, 53, t, { k: 1 }); f_bicho(R, 'burro', 58, 53, t, { k: 0, dir: -1 }); f_bicho(R, 'burro', 82, 53, t, { k: 1, dir: 1 }); f_bicho(R, 'cabra', 72, 53, t, { k: 3 }); f_bicho(R, 'gallina', 44 + Math.round(Math.sin(t * 0.8) * 3), 53, t, { k: 1 }); }
    // el lagar: dos que pisan la uva, arriba y abajo; el dormitorio; la mesa larga; la escuela; el telar
    if (ve(2, 140)) for (const [x, k] of [[136, 24], [146, 27]]) f_gente(R, x, 71 - (Math.floor(t * 3 + k) & 1), t, { k, pose: 'pie', dir: x < 140 ? 1 : -1 });
    for (const [p, x0, n] of [[2, 208, 4], [4, 206, 3]]) for (let k = 0; k < n; k++) if (ve(p, x0 + k * 21) && !(p === 2 && k === 2)) f_duerme(R, x0 + k * 21, f_sueloP(p) - 4, t, k + p * 5, 1);
    if (ve(3, 230)) for (let k = 0; k < 6; k++) f_gente(R, 218 + k * 8.4 | 0, 96, t, { k: k + 60, pose: Math.sin(t * 1.3 + k * 2) > 0 ? 'obra' : 'pie', dir: k % 2 ? -1 : 1, ritmo: 1.6 }); if (ve(3, 230)) { const S = b.buf, B = R.buf; for (let y = 95; y <= 101; y++) for (let x = 211; x <= 263; x++) B[y * 320 + x] = S[y * 320 + x]; }
    if (ve(4, 140)) for (let k = 0; k < 4; k++) f_gente(R, 130 + k * 8, 121, t, { k: k + 70, pose: 'sienta', dir: 1 });
    // la piedra redonda, que dos vecinos hacen rodar un poco y vuelven a su sitio
    if (ve(4, 60)) { const g = Math.sin(t * 0.7) * 3, x = 64 + g; R.disco(x + 0.5, 118, 7.5, F_K); R.disco(x + 0.5, 118, 6.6, (X, Y, d) => f_t(F_TOBA, 6.4 - (X - x) / 6 - (Y - 118) / 7 - (d > 0.8 ? 1 : 0), X, Y)); R.disco(x + 0.5, 118, 1.7, F_K); for (let q = 0; q < 3; q++) { const a = g / 6.6 + q * 2.09; R.pset(Math.round(x + Math.cos(a) * 4.4), Math.round(118 + Math.sin(a) * 4.4), F_TOBA[3]); } f_gente(R, Math.round(x + 13), 125, t, { k: 52, pose: 'obra', dir: -1, ritmo: 1.4 }); }
    // la iglesia: el que oficia, los que escuchan y las velas
    if (ve(6, 250)) { for (const [x, k, d] of [[212, 80, 1], [222, 81, 1], [231, 82, 1], [276, 83, -1], [288, 84, -1], [297, 85, -1]]) f_gente(R, x, 173, t, { k, pose: k % 3 ? 'pie' : 'nino', dir: d, quieto: true }); f_gente(R, 253, 166, t, { k: 86, pose: 'obra', dir: 1, ritmo: 0.8 }); const S = b.buf, B = R.buf; for (let y = 166; y <= 173; y++) for (let x = 245; x <= 261; x++) B[y * 320 + x] = S[y * 320 + x]; }
    // la quesería: cabras que esperan al ordeño; una gallina en la cocina
    if (ve(6, 90)) { f_bicho(R, 'cabra', 84, 173, t, { k: 2, dir: 1 }); f_bicho(R, 'cabra', 72 + 4, 173, t, { k: 0, dir: -1 }); } if (ve(3, 100)) f_bicho(R, 'gallina', 98 + Math.round(Math.sin(t * 0.6) * 4), 101, t, { k: 0 });
    // las familias que bajan, con bultos y animales: recorren la ciudad entera
    const n = Math.round((o.bajan ?? 14) * vida); for (let k = 0; k < n; k++) { const d = ((t * 11 + k * F_TOTAL / Math.max(1, n) + (k % 3) * 9) % F_TOTAL), q = f_enCamino(d); if (q.piso > 0 && !ve(Math.max(1, q.piso), q.x)) continue; if (q.x > 183 && q.x < 197 && q.y > 170) continue; const tipo = k % 7; if (tipo === 3) f_bicho(R, 'burro', q.x - 6, q.y - 1, t, { k, dir: q.dir, anda: true, carga: true }); else if (tipo === 5) f_bicho(R, 'cabra', q.x - 4, q.y - 1, t, { k, dir: q.dir }); else f_gente(R, q.x, q.y - 1, t, { k: k + 100, pose: tipo === 1 ? 'nino' : tipo % 2 ? 'anda' : 'carga', dir: q.dir }); }
  }
}

const F_CERCA = [[8, 26, 146, 84, 1], [164, 26, 276, 84, 2], [8, 106, 146, 168, 3], [164, 106, 276, 168, 4]];

const F_LUCES_C = [[30, 48, 1], [128, 48, 1], [196, 40, 1], [268, 54, 1], [24, 132, 1], [72, 156, 3], [130, 132, 1], [186, 146, 1], [254, 146, 1], [220, 118, 1]];

function f_ciudadCercaFija(R, ex) {
  const S = ex.sala = new Uint8Array(57600), sala = (x, y) => { for (const [a, b, c, d, q] of F_CERCA) if (f_arco(x, y, a, b, c, d, 14) && !(y < b + 4 && f_vn(x / 6, q, 210) > 0.62)) return q; if (f_arco(x, y, 146, 50, 164, 84, 9) || f_arco(x, y, 146, 134, 164, 168, 9)) return 5; if (x >= 288 && x <= 308) return 6; if (x > 275 && x < 289 && (f_arco(x, y - 0, 270, 58, 292, 80, 6) || f_arco(x, y, 270, 140, 292, 162, 6))) return 7; return 0; };
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) S[y * 320 + x] = sala(x, y);
  const en = (x, y) => (x < 0 || x > 319 || y < 0 || y > 179 ? 0 : S[y * 320 + x]);
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const q = en(x, y); let v, ramp = F_TOBA;
    if (!q) { const e = y + Math.sin(x / 40) * 3 + f_vn(x / 30, y / 40, 211) * 8, ca = Math.floor(e / 9), fe = e - ca * 9; v = 3.4 + (h(ca, 3, 212) - 0.5) * 1.1 + (f_vn(x / 13, y / 5, 213) - 0.5) * 1.3 + (fe < 1 ? -0.8 : fe < 2 ? 0.4 : 0) + (h(x, y, 214) < 0.03 ? 0.9 : h(x, y, 215) < 0.03 ? -0.8 : 0); const g = Math.floor(x / 13), hh = Math.floor(y / 10); if (h(g, hh, 216) > 0.66) { const d = Math.hypot((x - g * 13 - 6) / 1.7, y - hh * 10 - 5); if (d < 2) v += y < hh * 10 + 5 ? 1.5 : 0.1; else if (d < 2.9 && y > hh * 10 + 5) v -= 1.2; }
      if (en(x - 1, y) || en(x + 1, y) || en(x, y + 1)) v = 0.4; else if (en(x, y - 1)) v = 8; else if (en(x, y - 2) || en(x, y - 3)) v = 6.6; else if (en(x, y - 4)) v = 2; else if (en(x, y + 2) || en(x - 2, y) || en(x + 2, y)) v -= 1; if (y < 16) v = 3.1 + (v - 3.4) * 0.4; if (x > 276 && y < 46 && !en(x + 2, y) && !en(x - 2, y)) v = 3.2 + (v - 3.4) * 0.5; }
    else if (q === 6) { R.pset(x, y, f_fondoPozo(x, y, 288, 308, -10, 171)); continue; }
    else { let L = 0; for (const [a, b, s] of F_LUCES_C) if ((b < 90) === (y < 95)) L = Math.max(L, 1 - Math.hypot(x - a, (y - b) * 1.15) / (s === 3 ? 74 : 56)); const r = F_CERCA[q - 1]; v = 4.5 + L * 3 + f_toba(x, y, 218 + q) * 0.95; const s = y < 95 ? 84 : 168; if (r) { const te = y - r[1]; if (te < 7) v -= (7 - te) * 0.3; if (x - r[0] < 5) v -= 1.1; if (r[2] - x < 4) v += 0.5; } else v -= 1.7; if (y > s - 9) v = 6 + (f_vn(x / 8, y / 2, 223) - 0.5) * 1.6 + L + (h(x, y, 224) < 0.03 ? -1.2 : 0) - (y === s - 8 ? 1.6 : 0); }
    R.pset(x, y, f_t(ramp, v, x, y));
  }
  // ── el establo: pilares, pesebres tallados con heno, argollas, arreos, el abrevadero y la paca
  for (const x of [52, 100]) { for (let y = 34; y < 78; y++) for (let i = -4; i <= 4; i++) R.pset(x + i, y, Math.abs(i) === 4 ? F_K : f_t(F_TOBA, 6.6 - i * 0.5 + f_toba(x + i, y, 225) * 0.7, x + i, y)); for (const y of [34, 75]) f_barrita(R, x - 5, y, x + 5, y + 2, F_TOBA[7], F_TOBA[8]); }
  for (const x of [14, 60, 108]) { for (let y = 58; y < 74; y++) for (let i = 0; i < 32; i++) R.pset(x + i, y, i === 0 || i === 31 || y === 73 ? F_K : y < 60 ? F_TOBA[8] : f_t(F_TOBA, 5.4 - (y - 60) * 0.14 + f_toba(x + i, y, 226) * 0.7, x + i, y)); for (let i = 1; i < 31; i++) { const a = 3 + Math.floor(h(i, x, 227) * 4); R.linea(x + i, 58, x + i + (i % 3) - 1, 58 - a, F_PAJA[1 + ((i * 3) % 4)]); } R.anillo(x + 8, 65, 2.4, F_K); R.anillo(x + 24, 65, 2.4, F_K); }
  R.linea(70, 38, 86, 38, F_MAD[1]); for (const [x, c] of [[72, '#7a3e24'], [79, '#b04a30'], [85, '#5a3a28']]) { R.anillo(x, 44, 3.6, hex(c)); R.anillo(x, 44, 2.8, F_K); R.linea(x, 38, x, 41, hex(c)); }
  for (let j = 0; j < 15; j++) for (let i = 0; i < 19 - Math.floor(j / 4); i++) R.pset(9 + i, 83 - j, j === 14 || i === 18 - Math.floor(j / 4) ? F_PAJA[0] : f_t(F_PAJA, 2.6 - i / 12 + (h(i, j, 228) - 0.5) * 2 - (j === 7 ? 1.4 : 0), i, j)); for (let x = 30; x < 144; x++) if (h(x, 3, 229) > 0.6) R.linea(x, 80 + (x % 4), x + 3, 80 + ((x * 3) % 4), F_PAJA[1 + (x % 4)]);
  // ── la bodega: tinajas enormes medio enterradas, el lagar con su caño, la prensa de viga y los cestos de uva
  f_vasija(R, 182, 80, 34, 26, F_BARRO, { banda: 0.36, tapa: true, sombra: F_TOBA[3] }); f_vasija(R, 209, 79, 31, 24, F_BARRO, { banda: 0.4, tapa: true, sombra: F_TOBA[3] }); 
  f_madera(R, 226, 36, 230, 78, 3.4, { vert: true }); f_madera(R, 256, 36, 260, 78, 3.4, { vert: true }); f_madera(R, 222, 39, 264, 44, 3.8); for (let y = 44; y < 58; y++) R.rect(241, y, 245, y, (y & 3) < 2 ? F_MAD[5] : F_MAD[1]); f_madera(R, 233, 57, 253, 60, 4.2); for (let i = 0; i < 20; i++) { R.pset(233 + i, 61, i & 1 ? hex('#8a4a90') : hex('#5a2a60')); R.pset(233 + i, 62, i & 1 ? hex('#5a2a60') : hex('#a86ab0')); } for (let y = 63; y < 74; y++) for (let x = 231; x < 256; x++) R.pset(x, y, x === 231 || x === 255 || y === 73 ? F_K : x % 4 === 3 ? F_MAD[1] : f_t(F_MAD, 3.8 - (x - 231) / 14, x, y)); R.rect(254, 70, 258, 71, F_TOBA[4]);
  f_vasija(R, 262, 81, 9, 11, F_BARRO, { sombra: F_TOBA[3] });
  // ── la cocina: el hogar con su campana tallada, las perolas, la alacena, la mesa con pan y el molino de mano
  for (let y = 108; y < 160; y++) for (let x = 46; x < 98; x++) { const w = y < 134 ? 10 + (y - 108) * 0.55 : 25; if (Math.abs(x - 72) > w) continue; if (y < 136) R.pset(x, y, Math.abs(x - 72) > w - 1 ? F_K : y > 132 ? F_TOBA[8 - (y - 133) * 2] : f_t(F_TOBA, 6.4 - (x - 72) * 0.05 + f_toba(x, y, 230) * 0.8, x, y)); else if (f_arco(x, y, 54, 134, 90, 160, 8)) R.pset(x, y, f_t(f_pal(['#241418', '#3e2220', '#6a3424', '#a4502a']), 2.6 - Math.hypot(x - 72, y - 158) / 14 + (h(x >> 1, y >> 1, 231) - 0.5), x, y)); else R.pset(x, y, Math.abs(x - 72) > w - 1 ? F_K : ((y % 6 === 0) || ((x + (Math.floor(y / 6) & 1) * 5) % 10 === 0)) ? F_TOBA[3] : f_t(F_TOBA, 6, x, y)); }
  R.linea(72, 134, 72, 140, F_K); R.linea(66, 142, 72, 139, F_K); R.linea(78, 142, 72, 139, F_K); f_vasija(R, 72, 151, 9, 15, f_pal(['#201820', '#3a3038', '#5a4e54', '#8a7c80']), { sinSombra: true, cuello: 0.8 }); f_barrita(R, 52, 159, 92, 161, F_TOBA[6], F_TOBA[8]);
  f_madera(R, 12, 122, 44, 124, 3.6); f_madera(R, 12, 138, 44, 140, 3.6); for (const [x, y, c] of [[16, 121, '#c87c50'], [23, 121, '#6a9ab0'], [30, 121, '#e0b060'], [38, 121, '#c87c50'], [32, 137, '#6a9ab0'], [39, 137, '#e0b060']]) { R.rect(x - 2, y - 3, x + 2, y, F_K); R.rect(x - 2, y - 4, x + 2, y - 3, hex(c)); R.rect(x - 1, y - 2, x + 1, y - 1, hex(c)); } f_saco(R, 20, 163, 17, 15); f_vasija(R, 37, 163, 15, 13, F_BARRO, { asas: true, sombra: F_TOBA[3] });
  R.linea(100, 112, 144, 112, F_MAD[1]); for (const [x, r, l] of [[104, 4, 7], [113, 5, 9], [123, 3.5, 6]]) { R.linea(x, 112, x, 112 + l, F_K); R.disco(x + 0.5, 113 + l + r, r + 0.8, F_K); R.disco(x + 0.5, 113 + l + r, r, (X, Y, d) => (d > 0.75 ? F_COBRE[1] : f_t(F_COBRE, 3.4 - (X - x) / r - (Y - 113 - l - r) / r, X, Y))); }
  f_madera(R, 102, 145, 142, 149, 4); for (const x of [105, 136]) f_madera(R, x, 149, x + 3, 163, 2.6, { vert: true }); for (const x of [106, 114]) { R.disco(x + 3.5, 142.5, 3.6, F_K); R.disco(x + 3.5, 142.5, 2.8, hex('#d8984a')); R.rect(x + 1, 140, x + 4, 140, hex('#f8d898')); R.pset(x + 3, 142, hex('#a8662c')); } for (const [x, c] of [[124, '#c83a34'], [128, '#e8a83a'], [126, '#6a9a4a']]) R.disco(x + 0.5, x === 126 ? 139.5 : 142.5, 2, hex(c)); f_vasija(R, 136, 144, 9, 7, F_BARRO, { sinSombra: true });
  R.rect(109, 158, 123, 163, F_K); R.rect(110, 159, 122, 162, hex('#8a7e76')); R.rect(110, 159, 122, 159, hex('#c8bcb0')); R.rect(111, 156, 121, 158, hex('#a89c92')); R.linea(120, 155, 120, 152, F_MAD[4]);
  // ── la iglesia: bóveda con cenefa roja, arcos sobre columnas, el ábside con la cruz tallada, el altar y los bancos de piedra
  const ROJ = hex('#a8442e'), RL = hex('#cc6a4c'), cx = 220;
  for (let x = 170; x < 271; x++) { if (en(x, 110)) { R.pset(x, 112, ROJ); R.pset(x, 117, ROJ); const u = (x - 170) % 8; for (let j = 0; j < 4; j++) R.pset(x, 113 + j, Math.abs(u - 4) + Math.abs(j - 1.5) < 2.6 ? RL : F_TOBA[8]); } }
  for (let y = 119; y < 161; y++) for (let x = cx - 26; x <= cx + 26; x++) if (f_arco(x, y, cx - 22, 122, cx + 22, 160, 20)) R.pset(x, y, f_t(F_TOBA, 7 - Math.hypot(x - cx, y - 138) / 17 + (cx - x) / 40 + f_toba(x, y, 232) * 0.6, x, y)); else if (f_arco(x, y, cx - 26, 119, cx + 26, 160, 23)) { const an = Math.atan2(y - 142, x - cx) * 10; R.pset(x, y, y < 142 ? (Math.floor(an + 100) & 1 ? ROJ : F_TOBA[8]) : (Math.floor(y / 4) & 1 ? ROJ : F_TOBA[8])); }
  R.disco(cx + 0.5, 137.5, 13.6, F_TOBA[3]); R.disco(cx + 0.5, 137.5, 12.6, F_TOBA[8]); R.anillo(cx, 137, 11, ROJ); for (let j = -9; j <= 9; j++) for (let i = -9; i <= 9; i++) { const a = 1.4 + Math.max(0, Math.abs(j) - 4) * 0.42, b = 1.4 + Math.max(0, Math.abs(i) - 4) * 0.42; if (Math.abs(i) <= a || Math.abs(j) <= b) { const f = (Math.abs(i) <= a && Math.abs(i + 1) > a && Math.abs(j) > b) || (Math.abs(j) <= b && Math.abs(j + 1) > b && Math.abs(i) > a); R.pset(cx + i, 137 + j, f ? hex('#6e2418') : i + j < -6 ? RL : ROJ); } } for (const [i, j] of [[-6, -6], [6, -6], [-6, 6], [6, 6]]) R.rect(cx + i, 137 + j, cx + i + (i < 0 ? 0 : 0), 137 + j, ROJ);
  f_barrita(R, cx - 13, 153, cx + 13, 160, F_TOBA[7], F_BLANCO); R.rect(cx - 13, 154, cx + 13, 156, hex('#b8302e')); for (let i = -13; i <= 13; i++) { R.pset(cx + i, 157, i & 1 ? F_COBRE[4] : hex('#b8302e')); R.pset(cx + i, 154, i % 4 === 0 ? F_COBRE[4] : hex('#d84a40')); }
  for (const x of [186, 254]) { for (let y = 124; y < 161; y++) for (let i = -5; i <= 5; i++) R.pset(x + i, y, Math.abs(i) === 5 ? F_K : i === -2 || i === 2 ? F_TOBA[4] : f_t(F_TOBA, 7 - i * 0.55 + (h(x + i, y, 233) - 0.5) * 0.6, x + i, y)); f_barrita(R, x - 7, 120, x + 7, 124, F_TOBA[7], F_TOBA[8]); R.rect(x - 6, 122, x + 6, 122, ROJ); f_barrita(R, x - 7, 158, x + 7, 161, F_TOBA[6], F_TOBA[8]); R.rect(x - 3, 147, x + 3, 148, F_COBRE[3]); R.rect(x - 1, 146, x + 1, 146, F_CAL[6]); }
  // las hornacinas de los candiles y las aberturas del pozo, con su pretil
  for (const [x, y, s] of F_LUCES_C) if (s === 1 && y !== 146 && y !== 118) { for (let j = -9; j <= 3; j++) for (let i = -6; i <= 6; i++) if (f_arco(x + i, y + j, x - 5, y - 8, x + 5, y + 2)) R.pset(x + i, y + j, f_t(F_TOBA, 5.4 + i * 0.25, x + i, y + j)); else if (f_arco(x + i, y + j, x - 6, y - 9, x + 6, y + 3)) R.pset(x + i, y + j, j === 3 ? F_TOBA[8] : i > 3 ? F_TOBA[8] : F_TOBA[3]); R.rect(x - 3, y + 1, x + 3, y + 2, F_BARRO[3]); R.rect(x - 2, y + 1, x, y + 1, F_BARRO[5]); }
  for (const [y] of [[80], [162]]) { for (let j = -4; j <= 4; j++) for (let x = 275; x <= 289; x++) R.pset(x, y + j, j === -4 || x === 289 || j === 4 ? F_TOBA[1] : j === -3 ? F_TOBA[7] : f_t(F_TOBA, ((x + (j > 0 ? 3 : 0)) % 7 === 0 || j === 0) ? 2.6 : 4.6, x, y + j)); }
  // los pasos del centro, con peldaños que siguen (abajo y arriba)
  for (let k = 0; k < 5; k++) { R.rect(150, 72 + k * 2, 160 - k, 72 + k * 2, F_TOBA[6 - (4 - k)]); R.rect(150 + k, 161 - k * 3, 160, 161 - k * 3, F_TOBA[7 - k]); R.rect(150 + k, 162 - k * 3, 160, 162 - k * 3, F_TOBA[3]); }
  // en la iglesia: ramas pintadas en rojo a los lados del ábside, el banco corrido de piedra y un atril
  for (const [x, d] of [[172, 1], [268, -1]]) { R.linea(x, 128, x, 150, ROJ); for (let k = 0; k < 6; k++) { const y = 130 + k * 3.6, s = k & 1 ? 1 : -1; R.linea(x, y + 2, x + s * 3, y, ROJ); R.rect(x + s * 3, Math.round(y) - 1, x + s * 3, Math.round(y), RL); } R.disco(x + 0.5, 126.5, 2, RL); f_barrita(R, x - 5, 154, x + 5, 160, F_TOBA[6], F_TOBA[8]); R.rect(x - 5, 157, x + 5, 157, F_TOBA[4]); }
}

function f_ciudadCerca(R, t, o) {
  const b = f_fijo(R, 'ciudad-cerca', (ex) => f_ciudadCercaFija(R, ex)); R.copiar(b.buf);
  const vida = o.vida ?? 1;
  // los animales comen y miran; el cabrito da saltos; la gallina picotea (o.animales false: sin ellos)
  if (o.animales !== false && vida > 0) { f_burro(R, 62, 79, t, { k: 0, dir: -1, sombra: F_TOBA[4] }); f_cabra(R, 109, 80, t, { k: 0, dir: 1, sombra: F_TOBA[4] }); f_cabra(R, 30, 79, t, { k: 1, dir: -1, sombra: F_TOBA[4] }); { const s = Math.max(0, Math.sin(t * 2.4)) * 4; R.rect(131, 82, 138, 82, F_TOBA[3]); f_bicho(R, 'cabra', 130, 82 - s, t, { k: 2, dir: -1 }); } f_bicho(R, 'gallina', 49 + Math.round(Math.sin(t * 0.7) * 3), 82, t, { k: 1 }); }
  // el mosto que cae del lagar a la vasija y la viga de la prensa que cruje
  for (let k = 0; k < 4; k++) { const u = (t * 1.3 + k / 4) % 1; R.pset(259, Math.round(71 + u * u * 5), hex('#9a4aa0')); R.pset(260, Math.round(71 + u * u * 5), hex('#c080c4')); }
  // los fuegos: candiles, el hogar con su perola que hierve, las velas de la iglesia y la corona de luces que se mece
  for (const [k, [x, y, s]] of F_LUCES_C.entries()) { if (y === 118) continue; f_brillo(R, x, y - 1, s === 3 ? 20 : 12, 0.6, t, undefined, k); if (s === 3) { for (const i of [-9, -4, 3, 8]) f_llama(R, x + i, 158, t, 2, i); for (let i = -11; i <= 11; i++) R.pset(x + i, 158, (i + Math.floor(t * 4)) % 4 ? hex('#a8401c') : hex('#ffb040')); R.linea(x - 12, 157, x + 10, 157, F_MAD[1]); } else f_llama(R, x, y - (y === 146 ? 1 : 0), t, 1, k); }
  f_humo(R, 72, 141, 22, t, { n: 9, abre: 5, dens: 0.75, col: hex('#ece2d4') });
  { const a = Math.sin(t * 1.1) * 2, x = Math.round(220 + a); f_brillo(R, x, 122, 17, 0.6, t, undefined, 3); R.linea(220, 107, x - 9, 122, F_K); R.linea(220, 107, x + 9, 122, F_K); R.rect(x - 11, 122, x + 11, 126, F_K); R.rect(x - 10, 123, x + 10, 125, F_COBRE[2]); R.rect(x - 10, 123, x + 10, 123, F_COBRE[4]); for (let i = -9; i <= 9; i += 3) R.pset(x + i, 124, F_COBRE[0]); for (let i = -9; i <= 9; i += 6) { R.rect(x + i, 120, x + i, 121, F_BLANCO); f_llama(R, x + i, 119, t, 1, i + 9); } }
  // el pozo: el aire claro que baja y entra en cada piso, el cubo y el agua
  for (let k = 0; k < 14; k++) { const u = (t * 0.2 + k / 14) % 1, x = 291 + (k * 5 % 15), y = Math.round(u * 172); f_jiron(R, x, y, 11, t, k); } for (const yb of [72, 153]) for (let k = 0; k < 5; k++) { const u = (t * 0.4 + k / 5) % 1, x = Math.round(290 - u * 34), y = Math.round(yb + Math.sin(u * 6 + k) * 3); if ((1 - u) > 0.2) { R.pset(x, y, hex('#dcf0f4')); R.pset(x + 1, y, hex('#dcf0f4')); R.pset(x + 2, y - 1, hex('#c0dce4')); } }
  { const u = 0.5 - 0.5 * Math.cos(t * 0.45), y = Math.round(lerp(150, 60, u)), s = Math.round(Math.sin(t * 1.6)); R.linea(298, 0, 298 + s, y - 6, F_PAJA[3]); R.linea(294 + s, y, 298 + s, y - 6, F_K); R.linea(302 + s, y, 298 + s, y - 6, F_K); f_madera(R, 293 + s, y, 303 + s, y + 9, 3.4, { vert: true, tabla: 3 }); R.rect(294 + s, y + 1, 302 + s, y + 1, hex('#8ad0e8')); R.rect(293 + s, y + 5, 303 + s, y + 5, hex('#8a94a0')); if (Math.sin(t * 5) > 0) R.pset(297 + s, y + 12 + (Math.floor(t * 9) % 6), hex('#8ad0e8')); } for (let x = 289; x < 308; x++) if (Math.sin(x * 0.9 + t * 3) > 0.2) R.pset(x, 172, hex('#bfe8f4')); else if (Math.sin(x * 0.7 - t * 2) > 0.4) R.pset(x, 175, hex('#6ab8d4'));
  f_motas(R, [14, 30, 140, 80], 14, t); f_motas(R, [168, 112, 272, 164], 14, t);
  for (let k = 0; k < 4; k++) { const x = 104 + k * 8; R.pset(Math.round(x + Math.sin(t * 1.2 + k) * 0.7), 111, F_MAD[3]); }
}

// una chimenea de hadas: cono de toba acanalado con su sombrero de basalto; ventanas y palomares si o.casa
function f_chimenea(R, cx, base, alto, ancho, k = 0, o = {}) {
  const lej = o.lejos ?? 0, col = (v, x, y) => { const c = f_t(F_TOBA, v, x, y); return lej ? f_mez(c, hex('#e4c8b8'), lej) : c; }, hs = Math.max(2, Math.round(alto * 0.13));
  for (let j = 0; j <= alto; j++) { const u = j / alto, y = base - alto + j, gorro = j < hs, w = gorro ? ancho * (0.2 + 0.1 * Math.sin(j / hs * 3)) : ancho * (0.13 + 0.37 * Math.pow(u, 1.25)) * (1 + (f_vn(j / 5, k, 240) - 0.5) * 0.16), dx = Math.round(Math.sin(j / alto * 2 + k) * alto * 0.02); for (let i = Math.round(-w); i <= w; i++) { const n = i / w, x = cx + i + dx; let v = gorro ? 2.8 - n * 1.3 + (h(x, y, 241) - 0.5) : 6.6 - n * 1.9 - (n > 0.35 ? 0.7 : 0) + (f_vn(i / 2.6 + k * 9, j / 26, 242) - 0.5) * 2.2 + (h(x, y, 243) - 0.5) * 0.5 - (j < hs + 3 ? 1.6 : 0); R.pset(x, y, Math.abs(i) >= Math.floor(w) && !lej ? F_TOBA[gorro ? 0 : i < 0 ? 4 : 2] : col(v, x, y)); } }
  if (o.casa) for (const [i, u, w, a] of o.casa) { const y = base - Math.round(alto * u), x = cx + i; for (let j = -a - 1; j <= 1; j++) for (let q = -w - 1; q <= w + 1; q++) if (f_arco(x + q, y + j, x - w, y - a, x + w, y)) R.pset(x + q, y + j, F_TOBA[q < 0 ? 0 : 1]); else if (f_arco(x + q, y + j, x - w - 1, y - a - 1, x + w + 1, y + 1)) R.pset(x + q, y + j, q > 0 ? F_TOBA[8] : F_TOBA[3]); }
}

// una casa de piedra de toba, de frente con su costado: sillares, azotea, puerta con arco y ventanas
function f_casaToba(R, x0, y0, x1, y1, k = 0, o = {}) {
  const lad = Math.round((x1 - x0) * 0.26); for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const la = x > x1 - lad, f = Math.floor((y - y0) / 4), j = (y - y0) % 4 === 0 || (x - x0 + (f & 1) * 3) % 7 === 0; let v = (la ? 4.2 : 6.7) + (h(Math.floor((x - x0 + (f & 1) * 3) / 7), f, 250 + k) - 0.5) * 1.1 - (j ? 0.7 : 0) + (h(x, y, 251) - 0.5) * 0.4; if (y < y0 + 2) v = la ? 5.4 : 8; else if (y === y0 + 2) v -= 1.7; if (x === x0 || x === x1 || y === y0) v = 1.6; R.pset(x, y, f_t(F_TOBA, v, x, y)); }
  const w = x1 - x0 - lad; if (w > 13) { const p = x0 + Math.round(w * (o.puerta ?? 0.3)), a = Math.min(12, Math.round((y1 - y0) * 0.55)); for (let y = y1 - a; y <= y1; y++) for (let x = p - 3; x <= p + 3; x++) if (f_arco(x, y, p - 2, y1 - a + 1, p + 2, y1)) R.pset(x, y, f_t(F_MAD, 1.6 + (x & 1), x, y)); else if (f_arco(x, y, p - 3, y1 - a, p + 3, y1)) R.pset(x, y, F_TOBA[8]); const v = x0 + Math.round(w * 0.72); R.rect(v - 2, y0 + 5, v + 2, y0 + 9, F_TOBA[8]); R.rect(v - 1, y0 + 6, v + 1, y0 + 9, F_TOBA[0]); } R.rect(x1 - Math.round(lad / 2) - 1, y0 + 6, x1 - Math.round(lad / 2), y0 + 9, F_TOBA[0]);
}

const F_CIELO_L = f_pal(['#7ab0d8', '#98c2de', '#bcd4dc', '#e0dcc8', '#f6dcac', '#fad092']);

const F_TIERRA = f_pal(['#6a4e34', '#8a6a44', '#a88454', '#c8a468', '#dfc084', '#f0d8a4']);

// las dos chimeneas grandes de la derecha (también tapan a la hueste que cruza por detrás)
const f_chimeneasDer = (R) => { f_chimenea(R, 300, 142, 84, 44, 7, { casa: [[-6, 0.2, 3, 8], [2, 0.42, 2, 5], [-3, 0.56, 1, 3], [6, 0.3, 1, 3]] }); f_chimenea(R, 272, 136, 58, 30, 8, { casa: [[-3, 0.3, 2, 5]] }); };

function f_llanuraFija(R, ex) {
  const HZ = 98;
  // el volcán nevado, con sus aristas: la cara del sol (izquierda) y la de sombra
  for (let x = 128; x < 306; x++) { const d = (x - 214) / 82, p = Math.pow(Math.max(0, 1 - Math.abs(d)), 1.75), al = 56 * p + 5 * Math.exp(-(((x - 246) / 13) ** 2)) + (f_vn(x / 5, 1, 260) - 0.5) * 3 * p, m = Math.round(HZ - al), ar = Math.abs(((x - 214) / Math.max(4, 1)) % 1); for (let y = m; y <= HZ; y++) { const u = (HZ - y) / 56, rug = Math.sin((x - 214) * (0.42 + u * 0.35) + Math.sin(y * 0.24) * 1.6), sol = (x < 214 ? 0.7 : -0.5) + rug * 0.8, nev = u > 0.44 + rug * 0.09 + (f_vn(x / 4, y / 4, 261) - 0.5) * 0.12; R.pset(x, y, nev ? f_t(f_pal(['#a8b8d8', '#ccd8ea', '#eef4f8', '#ffffff']), 1.8 + sol + ar * 0, x, y) : f_t(f_pal(['#8490b4', '#98a4c2', '#b0b6cc', '#ccc8d0', '#e0d4cc']), 1.4 + sol * 0.8 + (0.44 - u) * 3.4, x, y)); } }
  // las mesetas del horizonte y una fila de chimeneas lejanas
  for (let x = 0; x < 320; x++) { const m = Math.round(HZ - 5 - 9 * f_cl((f_vn(x / 34, 2, 262) - 0.42) * 4) + f_vn(x / 6, 3, 263) * 2); for (let y = m; y <= HZ + 2; y++) R.pset(x, y, f_t(f_pal(['#b08a80', '#c8a48c', '#dcbc9c', '#ecd2b0']), 2.4 - (y - m) * 0.22 + (Math.floor(x / 3) % 3 === 0 ? -0.6 : 0.2) + (y === m ? 1 : 0), x, y)); }
  for (const [x, a, w] of [[142, 15, 6], [151, 11, 5], [159, 17, 7], [168, 9, 5], [252, 12, 6], [262, 16, 7]]) f_chimenea(R, x, HZ + 3, a, w, x, { lejos: 0.45 });
  // la llanura: bancales de rastrojo y barbecho, linderos, el camino que baja del pueblo y la tierra de primer término
  for (let y = HZ; y < 180; y++) for (let x = 0; x < 320; x++) { const z = (y - 88) / 60, X = (x - 160) / z, par = Math.floor(X / 60 + Math.floor(Math.log(z * 6) * 2.4) * 0.5), fr = Math.floor(Math.log(z * 6) * 2.4), tp = h(par, fr, 264); let v, ramp = F_TIERRA; if (y < 132) { v = 3.4 + (tp - 0.5) * 1.7 + (Math.floor(X / 2.6 + y * 0.5) % 3 === 0 ? -0.6 : 0.15) + (h(x, y, 265) - 0.5) * 0.8 - (y < HZ + 3 ? -0.4 : 0); if (tp > 0.72) ramp = f_pal(['#5a6a34', '#74843e', '#94a04c', '#b4b864', '#d0cc84', '#e8dca4']); if (Math.abs(X / 60 - Math.round(X / 60)) * 60 * z < 0.8) v -= 1.6; } else v = 3.6 + (f_vn(x / 26, y / 9, 266) - 0.5) * 1.8 + (f_vn(x / 6, y / 3, 267) - 0.5) * 1.1 + (h(x, y, 268) < 0.03 ? 1.2 : h(x, y, 269) < 0.03 ? -1.2 : 0) - (y > 168 ? (y - 168) * 0.09 : 0);
    const cc = 96 + Math.pow((y - 116) / 64, 1.5) * 64 + Math.sin(y / 9) * 3, cw = 3 + (y - 112) * 0.42; if (y > 114 && Math.abs(x - cc) < cw) { ramp = F_TIERRA; v = 4.4 + (f_vn(x / 7, y / 2.4, 270) - 0.5) * 1.4 - (Math.abs(Math.abs(x - cc) - cw * 0.45) < cw * 0.1 ? 1 : 0) + (h(x, y, 271) < 0.03 ? -1.5 : 0); if (Math.abs(x - cc) > cw - 1.2) v = 2.6; } R.pset(x, y, f_t(ramp, v, x, y)); }
  // el pueblo: casas de toba escalonadas en la loma, las chimeneas habitadas, álamos y la era
  for (let x = 20; x < 138; x++) { const m = Math.round(112 - 15 * Math.exp(-(((x - 74) / 30) ** 2)) + f_vn(x / 6, 4, 272) * 2); for (let y = m; y < 119; y++) R.pset(x, y, f_t(F_TOBA, 5.4 - (y - m) * 0.1 + (f_vn(x / 4, y / 3, 273) - 0.5) * 1.6 - (x > 92 ? 0.7 : 0), x, y)); }
  f_chimenea(R, 53, 106, 46, 24, 2, { casa: [[-3, 0.3, 1, 3], [3, 0.42, 1, 3], [0, 0.12, 2, 5]] }); f_chimenea(R, 100, 108, 38, 21, 3, { casa: [[-2, 0.32, 1, 3], [2, 0.14, 2, 4]] });
  f_casaToba(R, 62, 80, 84, 98, 1); f_casaToba(R, 40, 92, 60, 108, 2); f_casaToba(R, 80, 88, 103, 106, 3, { puerta: 0.34 }); f_casaToba(R, 58, 98, 82, 116, 4); f_casaToba(R, 100, 98, 121, 115, 5); f_casaToba(R, 84, 105, 100, 119, 6); f_casaToba(R, 31, 104, 52, 119, 7);
  // la iglesia del pueblo, con su cúpula y su cruz
  { for (let j = 0; j < 7; j++) for (let i = -6; i <= 6; i++) if (Math.hypot(i / 6.5, (7 - j) / 7) <= 1) R.pset(72 + i, 73 + j, f_t(f_pal(['#7a3224', '#a84a34', '#cc6e4e', '#e8987a']), 2.4 - i / 4, 72 + i, 73 + j)); R.rect(66, 79, 78, 80, F_TOBA[7]); R.linea(72, 67, 72, 72, F_COBRE[4]); R.linea(70, 69, 74, 69, F_COBRE[4]); }
  // las chimeneas grandes de los lados, de primer término
  f_chimenea(R, 6, 146, 88, 42, 5, { casa: [[4, 0.24, 2, 6], [-2, 0.5, 1, 4], [7, 0.4, 1, 3]] }); f_chimeneasDer(R);
  // corral de piedra seca, trillo, montón de paja y sillares sueltos
  for (let x = 196; x < 256; x++) { const y0 = 128 + Math.round(f_vn(x / 5, 5, 274) * 2); for (let y = y0; y < 135; y++) R.pset(x, y, y === y0 ? F_TOBA[8] : y === 134 ? F_TOBA[1] : f_t(F_TOBA, 4.8 + (h(Math.floor((x + (y & 2) * 2) / 4), y >> 1, 275) - 0.5) * 2.4, x, y)); }
  for (let j = 0; j < 13; j++) for (let i = -15 + j; i <= 15 - j; i++) R.pset(146 + i, 126 - j, Math.abs(i) >= 15 - j ? F_PAJA[1] : f_t(F_PAJA, 3.2 - i / 9 + (h(i, j, 276) - 0.5) * 1.8, i & 3, j));
  for (const [x, y, w, a] of [[34, 150, 13, 7], [47, 154, 8, 5], [262, 148, 11, 6], [24, 166, 10, 5], [286, 164, 15, 8]]) { for (let j = 0; j < a; j++) for (let i = 0; i < w; i++) if (!((i < 2 || i > w - 3) && j < 2)) R.pset(x + i, y - a + 1 + j, i === 0 || i === w - 1 || j === a - 1 ? F_TOBA[1] : f_t(F_TOBA, 6.4 - j / a * 2.4 - i / w * 1.2, x + i, y + j)); for (let i = 1; i < w + 4; i++) R.pset(x + i, y + 1, F_TIERRA[0]); }
}

const f_alamos = (R, t, L) => { for (const [x, b, a] of L) for (let j = 0; j < a; j++) { const u = j / a, w = u < 0.1 ? 0.6 : u > 0.85 ? 0.4 : 1.2 + Math.sin(u * 3.1) * a * 0.075, d = Math.round(Math.sin(t * 1.3 + x) * (1 - u) * 1.4); for (let i = Math.round(-w); i <= w; i++) R.pset(x + i + (u < 0.85 ? d : 0), b - a + j, u >= 0.85 ? F_MAD[2] : f_t(f_pal(['#2e5030', '#46743a', '#689a48', '#94bc60']), 1.7 - i / w + (h(i, (j + Math.floor(t * 3)) >> 1, 280) - 0.5) * 1.1, x + i, j)); } };

// la hueste a lo lejos: una nube de polvo que cruza el horizonte, con estandartes, lanzas y jinetes diminutos
function f_hueste(R, t, e, xa, xb, y, s = 1) {
  if (e <= 0) return; const x0 = lerp(xa, xb, e), P = f_pal(['#84583e', '#a87650', '#c89a6a', '#e6c290', '#fbe8c0']);
  // la polvareda: bolas de tres tonos que hierven y crecen hacia atrás, con el borde deshecho; asoma por encima de las lanzas
  const N = 19, bola = (k, c) => { const u = k / N, r = (6 + Math.sqrt(u) * 13 + Math.sin(t * 1.5 + k * 1.7 + c) * 1.5) * s, x = x0 + (2 + k * 7.4) * s + Math.sin(t * 0.9 + k * 2.1) * 2, yy = y - r * (0.3 + c * 0.75) - h(k, c, 285) * 4 * s; return [x, yy, r * (c ? 0.8 : 1)]; };
  for (const c of [1, 0]) for (let k = N - 1; k >= 0; k--) { const [x, yy, r] = bola(k, c); for (let j = -Math.ceil(r); j <= r; j++) for (let i = -Math.ceil(r); i <= r; i++) { const X = Math.round(x) + i, Y = Math.round(yy) + j, d = Math.hypot(i, j) / r; if (d > 1 || Y > y + 1 || (1 - d) * 3.2 < f_bay(X, Y)) continue; R.pset(X, Y, f_t(P, 1.7 - (i + j * 1.7) / r * 1.25 + c * 0.3 + Math.sin(i * 0.9 + j * 0.7 + t * 2 + k) * 0.25, X, Y)); } }
  const rr = (x0, y0, x1, y1, c) => { for (let q = y0; q <= y1; q++) for (let p = x0; p <= x1; p++) R.pset(p, q, c); };   // R.rect no respeta el recorte del portón
  // los jinetes: dos filas al galope, con lanzas y estandartes
  for (const fila of [0, 1]) for (let k = 0; k < 7; k++) { const x = Math.round(x0 - 6 + (k * 14 + fila * 7 + h(k, fila, 286) * 4) * s), Y = y + (fila ? 3 : 0), g = Math.floor(t * 7 + k * 1.3 + fila) & 1, c = [hex('#4a2c26'), hex('#6e4430'), hex('#2e2830'), hex('#8a7466')][(k + fila) % 4], y1 = Y - 2 - g;
    rr(x, y1 - 2, x + 5, y1, c); R.pset(x - 1, y1 - 3, c); R.pset(x - 2, y1 - 3, c); R.pset(x, y1 - 3, c); R.pset(x - 1, y1 - 4, c); R.pset(x + 6, y1 - 2, F_K); R.pset(x + 7, y1 - 1, F_K); R.pset(x + (g ? 0 : -1), y1 + 1, c); R.pset(x + (g ? 1 : 0), y1 + 2, c); R.pset(x + (g ? 4 : 5), y1 + 1, c); R.pset(x + (g ? 3 : 6), y1 + 2, c);
    rr(x + 2, y1 - 5, x + 3, y1 - 3, [hex('#b03a30'), hex('#3a5a8a'), hex('#a0a4ae')][(k + fila) % 3]); R.pset(x + 2, y1 - 6, hex('#d89c70')); R.pset(x + 2, y1 - 7, hex('#8a94a0')); R.pset(x + 3, y1 - 6, hex('#5a6270'));
    if ((k + fila * 2) % 4 === 1) { R.linea(x + 4, y1 - 3, x + 4, y1 - 16, F_K); for (let i = 0; i < 7; i++) for (let j = 0; j < 4 - (i >> 1); j++) R.pset(x + 5 + i, y1 - 16 + j + Math.round(Math.sin(t * 7 + i * 0.9 + k) * 0.8), fila ? hex('#e8b840') : hex('#d83c34')); } else { R.linea(x + 1, y1 - 3, x + 3, y1 - 11, hex('#5a3a2c')); R.pset(x + 3, y1 - 12, F_BLANCO); } }
  for (let k = 0; k < 11; k++) f_polvo(R, Math.round(x0 + 4 + k * 9 * s), Math.round(y + 4), 4 * s, 0.7, t, P[3], k + 30);
}

function f_cieloLlanura(R, t, pasa) {
  const b = f_fijo(R, 'llanura-cielo', () => { for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, f_t(F_CIELO_L, y / 19 + (f_vn(x / 60, y / 14, 281) - 0.5) * 0.5, x, y)); }); R.copiar(b.buf);
  // el sol bajo de la mañana y nubes de tres tonos a tres velocidades (la esquina de Atom, sin nubes grandes)
  R.halo(150, 42, 19, [hex('#f6e4b8'), hex('#fcf0cc')], 0.9); R.disco(150.5, 42.5, 8, hex('#fff6d8')); R.disco(150.5, 42.5, 6.4, F_BLANCO);
  const W = [hex('#dcb8a4'), hex('#f4dcc0'), hex('#fff8ea')], W2 = [hex('#c8c4cc'), hex('#e4dcd4'), hex('#f8f0e4')], calma = (x, y) => (x < 274 || y > 46) && (!pasa || pasa(x, y));
  for (const [v, y, an, k, w] of [[1.1, 50, 46, 11, W2], [0.9, 62, 34, 12, W2], [2, 26, 62, 13, W], [1.8, 36, 44, 14, W], [3, 20, 28, 15, W]]) for (const d of [0, 190]) f_nube(R, ((t * v + k * 57 + d) % 380) - 60, y, an, k + (d ? 20 : 0), w, calma);
  for (let k = 0; k < 7; k++) f_ave(R, ((t * 8 + k * 7 + 60) % 350) - 14, 52 + Math.abs(k - 3) * 3 + Math.sin(t * 1.2 + k) * 1.5, t, k, hex('#5a4a54'));
}

const f_mata = (R, x, y, a, t, k, P = F_PAJA) => { for (let q = -3; q <= 3; q++) { const al = a * (1 - Math.abs(q) * 0.13) * (0.8 + h(k, q + 5, 282) * 0.4), m = Math.sin(t * 1.9 + x * 0.06 + q * 0.2) * 1.8 + q * 0.7; for (let j = 0; j < al; j++) R.pset(Math.round(x + q * 0.6 + m * (j / a) ** 1.5), y - j, P[Math.min(P.length - 1, Math.floor(j / al * 3) + ((q + 3) & 1))]); } };

const F_VERDE = f_pal(['#4a5a2a', '#6a7a38', '#92984c', '#bcb464', '#dcd08a']);

function f_llanuraGeneral(R, t, o) {
  f_cieloLlanura(R, t); f_capa(R, f_fijo(R, 'llanura-tierra', (ex) => f_llanuraFija(R, ex)), 20);
  // la sombra de las nubes que corre por los campos
  for (let y = 100; y < 132; y++) for (let x = 0; x < 320; x++) if (Math.sin((x - t * 6) / 34 + y / 13) + Math.sin((x - t * 4) / 21) > 1.1 && f_bay(x, y) < 0.5 && y > 102) R.pset(x, y, f_mez(R.pget(x, y), hex('#6a4a4a'), 0.22));
  f_hueste(R, t, o.ejercito ?? 0, 330, 146, 104);
  // un pedazo de lo cercano que tapa a la hueste: la chimenea de la derecha
  if ((o.ejercito ?? 0) > 0) f_capa(R, f_fijo(R, 'llanura-cerca', () => f_chimeneasDer(R)), 50, 142);
  f_alamos(R, t, [[28, 118, 24], [35, 117, 19], [126, 117, 22], [133, 119, 17], [190, 124, 15], [184, 125, 12]]);
  for (const [x, y, k] of [[70, 79, 0], [49, 91, 1], [110, 97, 2], [92, 87, 3]]) f_humo(R, x, y, 20, t + k * 0.7, { n: 6, dx: 9, abre: 5, dens: 0.6, col: hex('#f0e0d0') });
  // vida: el rebaño con su pastor, gente en el camino, palomas del palomar, y los que trillan
  for (let k = 0; k < 9; k++) f_bicho(R, 'cabra', 200 + (k % 5) * 10 + Math.round(Math.sin(t * 0.4 + k * 1.8) * 3), 126 + (k % 3) * 3 - 6, t, { k: k % 3 ? 0 : 3, dir: k % 2 ? 1 : -1 }); f_gente(R, 192, 127, t, { k: 7, dir: 1 }); { const S = f_fijo(R, 'llanura-tierra').buf, B = R.buf; for (let y = 129; y < 135; y++) for (let x = 197; x < 255; x++) if (y > 129 || S[y * 320 + x] === F_TOBA[8]) B[y * 320 + x] = S[y * 320 + x]; }
  for (let k = 0; k < 5; k++) { const u = ((t * 0.03 + k / 5) % 1), y = 118 + u * 24, x = 96 + Math.pow((y - 116) / 64, 1.5) * 64 + Math.sin(y / 9) * 3; if (k === 2) f_bicho(R, 'burro', x - 5, y, t, { k, dir: -1, anda: true, carga: true }); else f_gente(R, x, y, t, { k: k + 20, pose: k % 2 ? 'carga' : 'anda', dir: 1 }); }
  for (let k = 0; k < 6; k++) { const a = t * 0.9 + k * 1.05; f_ave(R, 296 + Math.cos(a) * 26, 76 + Math.sin(a * 1.3) * 11, t * 1.4, k, F_BLANCO); } f_gente(R, 167, 126, t, { k: 31, pose: 'obra', dir: -1 }); for (let k = 0; k < 6; k++) { const u = (t * 1.1 + k / 6) % 1; R.pset(160 - u * 8, 118 - Math.round(Math.sin(u * 3.1) * 9), F_PAJA[4]); }
  // la hierba del primer término, que se dobla con el viento, y vilanos que vuelan
  for (let k = 0; k < 26; k++) { const x = (k * 47 + 9) % 320, y = 138 + (k * 29) % 18; f_mata(R, x, y, 4 + (k % 3), t, k, k % 3 ? F_PAJA : F_VERDE); }
  for (let g = 0; g < 7; g++) for (let k = 0; k < 7; k++) { const x0 = [12, 58, 84, 196, 226, 252, 308][g] + (h(g, k, 283) - 0.5) * 26, y0 = [172, 166, 150, 150, 170, 160, 168][g] + (h(g, k, 284) - 0.5) * 9, m = Math.sin(t * 1.9 + x0 * 0.06) * 1.4, a = 4 + (k % 3), c = g % 3 === 1 ? '#f4e4a0' : '#e0402e'; for (let j = 0; j < a; j++) R.pset(x0 + m * j / a, y0 - j, F_VERDE[1]); R.rect(Math.round(x0 + m) - 1, Math.round(y0 - a) - 1, Math.round(x0 + m) + 1, Math.round(y0 - a), hex(c)); R.pset(x0 + m, y0 - a, g % 3 === 1 ? hex('#c88a2a') : F_K); }
  for (let k = 0; k < 9; k++) { const x = ((t * 14 + k * 43) % 340) - 10, y = 120 + ((k * 31) % 50) + Math.sin(t * 1.6 + k) * 5; R.pset(x, y, F_BLANCO); R.pset(x - 1, y + 1, F_CAL[4]); }
}

const F_TRAMPA = { x0: 136, x1: 204, y0: 150, y1: 167 };

function f_patioFijo(R) {
  const T0 = F_TRAMPA;
  // al fondo, por encima de la tapia y por el portón: más chimeneas y la llanura
  for (let x = 0; x < 320; x++) for (let y = 92; y < 139; y++) R.pset(x, y, f_t(F_TIERRA, 3.8 + (f_vn(x / 9, y / 3, 290) - 0.5) * 1.6 - (y < 95 ? 0.8 : 0) + (y % 5 === 0 ? -0.5 : 0), x, y));
  f_chimenea(R, 226, 100, 40, 22, 2, { lejos: 0.3, casa: [[-2, 0.3, 1, 3]] }); f_chimenea(R, 262, 98, 28, 16, 4, { lejos: 0.4 }); f_chimenea(R, 206, 99, 24, 14, 5, { lejos: 0.4 }); f_chimenea(R, 243, 99, 18, 12, 6, { lejos: 0.45 });
  // el suelo del patio: losas gastadas con hierba en las juntas
  for (let y = 138; y < 180; y++) for (let x = 0; x < 320; x++) { const z = (y - 122) / 44, X = (x - 170) / z, f = y < 143 ? 0 : y < 150 ? 1 : y < 160 ? 2 : y < 171 ? 3 : 4, c = Math.floor((X + f * 23) / 34), jx = Math.abs(X + f * 23 - c * 34) * z < 0.9, jy = y === 143 || y === 150 || y === 160 || y === 171; let v = 5.6 + (h(c, f, 291) - 0.5) * 1.6 + (f_vn(x / 8, y / 3, 292) - 0.5) * 1.2 + (h(x, y, 293) < 0.014 ? -1.5 : 0) - (y < 141 ? 1 : 0); if (jy || jx) v = 2.8; else if (y === 144 || y === 151 || y === 161 || y === 172) v += 0.8; R.pset(x, y, (jy || jx) && h(x >> 1, y, 294) > 0.74 ? F_VERDE[1 + (x & 1)] : f_t(F_TOBA, v, x, y)); }
  // la casa del patio: dos plantas de sillares, arcos con cenefa tallada, puerta, ventanas y escalera por fuera
  for (let y = 26; y < 139; y++) for (let x = 0; x < 178; x++) { const f = Math.floor((y - 26) / 8), c = Math.floor((x + (f & 1) * 7) / 15), j = (y - 26) % 8 === 0 || (x + (f & 1) * 7) % 15 === 0; let v = 6.4 + (h(c, f, 295) - 0.5) * 1.2 + f_toba(x, y, 296) * 0.45 - (j ? 1.5 : (y - 26) % 8 === 1 ? -0.6 : 0) - (x > 150 ? (x - 150) * 0.012 : 0); if (y < 30) v = y === 26 ? 2 : 7.8; else if (y === 30) v = 3; else if (y < 36) v = (Math.floor(x / 4) & 1) ? 7.4 : 4.6; else if (y === 36) v = 3; if (x === 177) v = 1.6; else if (x > 174) v -= 1.6; if (y > 134) v -= (y - 134) * 0.4; R.pset(x, y, f_t(F_TOBA, v, x, y)); }
  const vano = (x0, y0, x1, y1, r, pinta) => { for (let y = y0 - 4; y <= y1; y++) for (let x = x0 - 4; x <= x1 + 4; x++) if (f_arco(x, y, x0, y0, x1, y1, r)) R.pset(x, y, pinta(x, y)); else if (f_arco(x, y, x0 - 1, y0 - 1, x1 + 1, y1, r + 1)) R.pset(x, y, F_TOBA[1]); else if (f_arco(x, y, x0 - 4, y0 - 4, x1 + 4, y1, r + 3)) R.pset(x, y, (Math.floor((x + y * 2) / 4) & 1) ? hex('#b8583c') : F_TOBA[8]); };
  vano(66, 98, 88, 138, 11, (x, y) => ((x - 66) % 6 === 5 ? F_MAD[0] : y === 112 || y === 128 ? hex('#4a4e58') : f_t(F_MAD, 3.4 + (f_vn(x / 1.3, y / 12, 297) - 0.5) * 1.8, x, y))); R.anillo(84, 120, 2, F_COBRE[4]);
  vano(106, 104, 124, 124, 8, (x, y) => (x === 115 || y === 114 ? F_MAD[3] : f_t(F_TOBA, 0.6 + (x - 106) / 14, x, y))); for (const x0 of [60, 92, 124, 152]) vano(x0, 46, x0 + 15, 68, 7, (x, y) => (x === x0 + 7 ? F_MAD[2] : y === 57 ? F_MAD[2] : f_t(F_TOBA, 0.7 + (y - 46) / 20, x, y)));
  // la escalera de fuera, con macetas y un gato al sol; tinajas y la leña
  for (let k = 0; k < 9; k++) { const x0 = 0, x1 = 50 - k * 5, y0 = 131 - k * 7; for (let y = y0; y < 139; y++) for (let x = x0; x <= x1; x++) if (y < y0 + 7 || k === 8) R.pset(x, y, y === y0 ? F_TOBA[8] : y === y0 + 1 ? F_TOBA[7] : x === x1 ? F_TOBA[2] : f_t(F_TOBA, 4.9 + f_toba(x, y, 298) * 0.8, x, y)); }
  for (const [x, y] of [[43, 123], [33, 109], [23, 95]]) { R.rect(x - 3, y - 5, x + 3, y + 1, F_K); R.rect(x - 2, y - 5, x + 2, y + 1, F_BARRO[3]); R.rect(x - 2, y - 5, x - 1, y + 1, F_BARRO[5]); for (let q = 0; q < 24; q++) { const a = h(q, x, 299) * 6.28, r = h(q, x, 300) * 5; R.pset(Math.round(x + Math.cos(a) * r), Math.round(y - 9 + Math.sin(a) * r * 0.7), q % 5 === 0 ? hex('#e84a3e') : q % 3 ? hex('#4e8a3e') : hex('#7ab452')); } }
  f_vasija(R, 100, 141, 21, 17, F_BARRO, { banda: 0.4, asas: true }); f_vasija(R, 116, 142, 15, 13, F_BARRO, { banda: 0.4 });
  // la tapia con el portón abierto a la llanura y su dintel
  for (let y = 98; y < 139; y++) for (let x = 178; x < 320; x++) { if (x > 214 && x < 252) continue; const top = 100 + Math.round(f_vn(x / 7, 6, 301) * 3); if (y < top) continue; const f = Math.floor((y - 98) / 6), j = (y - 98) % 6 === 0 || (x + (f & 1) * 5) % 12 === 0; let v = 5.4 + (h(Math.floor((x + (f & 1) * 5) / 12), f, 302) - 0.5) * 1.7 + (h(x, y, 303) - 0.5) * 0.5 - (j ? 1.7 : 0); if (y <= top + 1) v = 8; if (y === top + 2) v = 3; if (x === 214 || x === 252) v = 1.4; if (y > 135) v -= 1.4; R.pset(x, y, f_t(F_TOBA, v, x, y)); } for (const x of [209, 252]) { for (let y = 90; y < 140; y++) for (let i = 0; i < 6; i++) R.pset(x + i, y, i === 0 || i === 5 ? F_K : y % 9 === 0 ? F_TOBA[3] : f_t(F_TOBA, 7.4 - i * 0.6, x + i, y)); f_barrita(R, x - 1, 88, x + 6, 90, F_TOBA[7], F_TOBA[8]); }
  // el carro con fardos, el horno de barro y un montón de leña contra la tapia
  for (let j = 0; j < 20; j++) for (let i = -17; i <= 17; i++) if (Math.hypot(i / 17, (20 - j) / 20) <= 1) R.pset(299 + i, 120 + j, Math.hypot(i / 17, (20 - j) / 20) > 0.94 ? F_K : f_arco(299 + i, 120 + j, 293, 128, 305, 139) ? f_t(f_pal(['#2a1418', '#5a2418', '#b8481c', '#ffa83a']), 0.5 + (j - 8) / 5, i, j) : f_t(F_BARRO, 4 - i / 11 - j / 16 + (h(i, j, 304) - 0.5) * 0.8, 299 + i, 120 + j)); for (let k = 0; k < 9; k++) { const x = 262 + (k % 3) * 7 + (k > 5 ? 3 : 0), y = 137 - Math.floor(k / 3) * 5; R.disco(x + 0.5, y - 1.5, 3.2, F_K); R.disco(x + 0.5, y - 1.5, 2.5, F_MAD[4]); R.pset(x, y - 2, F_MAD[2]); }
  f_madera(R, 96, 76, 172, 78, 3.2, { sinFilo: true }); f_madera(R, 170, 76, 172, 139, 2.8, { vert: true });
  // fardos, cestas de pan y un cántaro que esperan para bajar
  f_saco(R, 236, 160, 14, 16); f_saco(R, 250, 162, 12, 15, { ramp: f_pal(['#4e2a26', '#8a3c34', '#b85a48', '#d88a6c', '#f0b898']) }); f_vasija(R, 263, 163, 15, 12, F_BARRO, { asas: true, banda: 0.4 }); { R.rect(272, 157, 288, 164, F_K); for (let j = 0; j < 7; j++) for (let i = 0; i < 15; i++) R.pset(273 + i, 157 + j, (Math.floor(i / 2) + (j >> 1)) & 1 ? F_PAJA[1] : F_PAJA[3]); for (const i of [2, 7, 12]) { R.disco(273.5 + i, 155.5, 3.2, F_K); R.disco(273.5 + i, 155.5, 2.4, hex('#d8984a')); R.pset(273 + i, 154, hex('#f8d898')); } }
  // la trampilla: el hueco con su brocal, los peldaños que bajan hacia la derecha y la losa apoyada detrás
  for (let y = 126; y < 151; y++) { const u = (y - 126) / 24, a = Math.round(lerp(186, 176, u)), b = Math.round(lerp(212, 206, u)); for (let x = a; x <= b; x++) R.pset(x, y, x === a || x === b || y === 126 || y === 150 ? F_K : x === a + 1 || y === 127 ? F_TOBA[8] : f_t(F_TOBA, 6.6 - (x - a) / 22 + f_toba(x, y, 305), x, y)); } R.anillo(196, 137, 3, hex('#4a4e58')); R.anillo(196, 137, 2.3, hex('#8a94a0')); R.linea(172, 150, 184, 130, F_MAD[4]); R.linea(173, 150, 185, 130, F_MAD[1]);
  for (let y = T0.y0 - 3; y <= T0.y1 + 2; y++) for (let x = T0.x0 - 5; x <= T0.x1 + 5; x++) { const den = x >= T0.x0 && x <= T0.x1 && y >= T0.y0 && y <= T0.y1; if (!den) { const e = x === T0.x0 - 5 || x === T0.x1 + 5 || y === T0.y0 - 3 || y === T0.y1 + 2; R.pset(x, y, e ? F_TOBA[1] : y < T0.y0 ? F_TOBA[7] : y > T0.y1 ? F_TOBA[8] : f_t(F_TOBA, x < T0.x0 ? 7.4 : 5.6, x, y)); continue; } const k = Math.floor((x - T0.x0) / 8), ye = T0.y0 + 3 + k * 4; let v = 3.6 - (x - T0.x0) / 22 - (y - T0.y0) / 12 + f_toba(x, y, 306) * 0.5; if (y >= ye) v = y < ye + 2 ? 7.6 - k * 0.5 : y < ye + 4 ? 4.4 - k * 0.4 : 3 - k * 0.3; if (y === T0.y0) v = 0.6; if (x === T0.x0) v = 2; R.pset(x, y, f_t(F_TOBA, Math.max(0.3, v), x, y)); }
}

const F_GATO = ['......B.B..', '......BBB..', '......BeBe.', '......BBWW.', '..BBBBBBB..', '.BBDBDBBB..', '.BBDBDBBB..', '.BBBBBBWB..', '.BB.WB.WB..'], F_GATO2 = ['......B.B..', '......BBB..', '......BBBB.', '......BBWW.', '..BBBBBBB..', '.BBDBDBBB..', '.BBDBDBBB..', '.BBBBBBWB..', '.BB.WB.WB..'];

function f_llanuraCerca(R, t, o) {
  f_cieloLlanura(R, t); f_capa(R, f_fijo(R, 'patio', () => f_patioFijo(R)), 20);
  // la hueste lejana, por encima de la tapia y por el portón (los pilares y la tapia, delante); y los que llegan
  if ((o.ejercito ?? 0) > 0) { const S = f_fijo(R, 'patio', () => f_patioFijo(R)).buf, B = R.buf; R.recorte([178, 50, 319, 104]); f_hueste(R, t, o.ejercito, 330, 186, 97, 0.7); for (let y = 86; y < 106; y++) for (let x = 178; x < 320; x++) { const pil = (x > 207 && x < 216) || (x > 250 && x < 260); if (pil ? y >= 87 : (x < 215 || x > 251) && y >= 100 + Math.round(f_vn(x / 7, 6, 301) * 3)) B[y * 320 + x] = S[y * 320 + x]; } }
  R.recorte([215, 60, 251, 137]); for (let k = 0; k < 4; k++) { const u = (t * 0.09 + k / 4) % 1; f_gente(R, 254 - u * 42, 116 + (k % 2) * 6 + u * 8, t, { k: k + 40, pose: k % 2 ? 'carga' : 'anda', dir: -1 }); } f_alamos(R, t, [[240, 112, 18], [246, 113, 14]]); R.recorte(null);
  // la parra que da sombra, con sus racimos, y la ropa tendida: se mueven con el aire
  for (let k = 0; k < 46; k++) { const x = 95 + (k * 17 % 46) * 1.8, m = Math.sin(t * 1.5 + k * 0.5) * 1.2, y = 73 + h(k, 1, 307) * 11, P = [hex('#3e6e32'), hex('#5e9440'), hex('#8abc58')]; R.disco(x + m, y, 2.6, P[0]); R.disco(x + m - 0.5, y - 0.6, 1.8, P[1]); R.pset(x + m - 1, y - 1, P[2]); if (k % 7 === 3) for (let j = 0; j < 6; j++) for (let i = -Math.ceil((6 - j) / 3); i <= (6 - j) / 3; i++) R.pset(Math.round(x + m * 0.6 + i), y + 3 + j, (i + j) & 1 ? hex('#7a3a86') : hex('#a868b0')); }
  R.linea(2, 44, 58, 50, F_CAL[2]); for (const [k, c] of ['#d84a3a', '#f4ead4', '#4a86b8', '#e8b040'].entries()) for (let j = 0; j < 13; j++) { const s = Math.round(Math.sin(t * 2.2 + k + j * 0.2) * j * 0.16); for (let i = 0; i < 9; i++) R.pset(6 + k * 12 + i + s, 45 + k + j, i === 0 || j === 12 ? f_mez(hex(c), F_K, 0.4) : j % 5 === 2 ? f_mez(hex(c), F_BLANCO, 0.4) : hex(c)); }
  // el horno encendido, las gallinas, el gato de la escalera y el polvo dorado
  f_brillo(R, 299, 136, 13, 0.7, t, undefined, 1); for (const i of [-3, 1]) f_llama(R, 299 + i, 138, t, 2, i + 4); f_humo(R, 299, 119, 26, t, { n: 7, dx: -8, dens: 0.6, col: hex('#ece0d4') });
  for (const [x, y, k] of [[230, 173, 0], [44, 152, 1], [58, 158, 0], [304, 149, 1]]) f_bicho(R, 'gallina', x + Math.round(Math.sin(t * 0.7 + k * 3 + x) * 5), y, t, { k, dir: Math.cos(t * 0.7 + k * 3 + x) > 0 ? 1 : -1 });
  { const G = { B: hex('#8a7e86'), D: hex('#5a5058'), W: F_CAL[5], e: hex('#e8c040') }; f_spr(R, Math.sin(t * 1.7) > 0.5 ? F_GATO2 : F_GATO, 4, 74, G); const m = Math.round(Math.sin(t * 2.4) * 2); for (let i = 0; i < 6; i++) R.pset(3 - (i >> 1) + (i > 3 ? m : 0), 73 - i, hex('#5a5058')); }
  // el aire fresco que sale del hueco, y la luz del candil de abajo
  for (let y = 158; y <= 167; y++) for (let x = 180; x <= 204; x++) if ((1 - Math.hypot((x - 200) / 22, (y - 167) / 10)) * (0.8 + Math.sin(t * 8) * 0.08) > f_bay(x, y)) R.pset(x, y, f_mez(R.pget(x, y), hex('#ffb050'), 0.4)); f_motas(R, [100, 90, 230, 170], 18, t); for (let k = 0; k < 6; k++) f_mata(R, [8, 30, 100, 214, 300, 314][k], [150, 160, 176, 146, 172, 158][k], 5, t, k, F_VERDE);
}

const F_VISTAS = { 'casa-general': f_casaGeneral, 'casa-cerca': f_casaCerca, 'escalera-general': f_escaleraGeneral, 'escalera-cerca': f_escaleraCerca, 'ciudad-general': f_ciudadGeneral, 'ciudad-cerca': f_ciudadCerca, 'llanura-general': f_llanuraGeneral, 'llanura-cerca': f_llanuraCerca };

const F_GEO = {
  'casa-general': { suelo: 160, libre: [60, 250], hueco: [170, 60, 240, 158], golpe: [200, 116], ventana: [62, 47, 111, 99] },
  'casa-cerca': { suelo: 168, libre: [70, 250], hueco: [126, 84, 196, 152], sueloHueco: 155, pasillo: [52, 94, 88, 152] },
  'escalera-general': { suelo: 170, libre: [30, 300], rampa: [30, 60, 290, 170], paso: [13, 5.5], piso: f_pisoEsc, arcos: F_ARCOS_ESC },
  'escalera-cerca': { suelo: 174, libre: [116, 204], fuga: [160, 88] },
  'ciudad-general': { suelo: 30, libre: [20, 300], pisos: [54, 78, 102, 126, 150, 174], pozo: [185, 30, 195, 174], iglesia: F_IGLESIA, salas: F_SALAS.map(([p, a, b, n]) => ({ n, x0: a, x1: b, suelo: f_sueloP(p) - 1 })) },
  'ciudad-cerca': { suelo: 84, sueloB: 168, libre: [14, 270], establo: [8, 26, 146, 84], bodega: [164, 26, 276, 84], cocina: [8, 106, 146, 168], iglesia: [164, 106, 276, 168], pozo: [288, 0, 308, 179] },
  'llanura-general': { suelo: 160, libre: [30, 290], horizonte: 98, pueblo: [31, 60, 121, 119], volcan: [214, 42], sol: [150, 42] },
  'llanura-cerca': { suelo: 166, libre: [50, 290], trampilla: [136, 150, 204, 167], porton: [215, 90, 251, 137], baja: (x) => (x < 138 ? 160 : Math.round(160 + Math.min(66, x - 138) * 0.5)) },
};

const G_REFUGIO = { pasillo: { general: g_pasillo, cerca: g_pasilloCerca }, pozo: { general: g_pozo, cerca: g_pozoCerca }, puerta: { general: g_puerta, cerca: g_puertaCerca }, sala: { general: g_sala, cerca: g_salaCerca } };

// g_vista: cada encuadre se pinta UNA vez a plena luz en un búfer y se guarda ya multiplicado por varios niveles de luz
// cálida (lámparas) y fría (el cielo por el pozo); en cada fotograma solo se elige el nivel de cada píxel, tramado, según
// las lámparas encendidas y su temblor. Así la luz es de verdad (calienta lo cercano, no atraviesa la roca) y barata.
const g_cache = new Map();

const g_una = (clave, f) => { let v = g_cache.get(clave); if (v === undefined) { v = f(); g_cache.set(clave, v); } return v; };

const G_B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

const g_b = (x, y) => G_B4[(y & 3) * 4 + (x & 3)];

const g_lim = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);

const g_suave = (u) => { u = g_lim(u); return u * u * (3 - 2 * u); };

// ruido de valor suave (0–1) en (x, y) ya escalados
const g_n = (x, y, k = 0) => { const i = Math.floor(x), j = Math.floor(y), u = g_suave(x - i), v = g_suave(y - j); return lerp(lerp(h(i, j, k), h(i + 1, j, k), u), lerp(h(i, j + 1, k), h(i + 1, j + 1, k), u), v); };

const g_pal = (s) => s.split(' ').map((c) => hex('#' + c));

const G_TOBA = g_pal('33262a 4e3b36 6c5446 8a6f58 a88b6d c2a583 d8bf9b ead7b4 f8ecd0');

const G_CORTE = g_pal('2c2026 40302f 563f38 6d5143 86664f 9e7c5e b8956f d0b088');

// la piedra dura de la puerta redonda: basalto claro, más gris que la toba, para que se lea sobre la pared
const G_RUEDA = g_pal('2c2830 48424a 645e64 827a7c a09694 bcb2aa d6ccc0 ece4d6 fcf6e8');

const G_MADERA = g_pal('2a1a16 43291e 5e3b28 7a5034 986844 b48556 cfa572');

const G_BARRO = g_pal('3a1e1a 5a2e24 7c4230 9e5a3e bc7650 d49468 e8b890');

const G_SILLAR = g_pal('3a2c34 564348 745c58 92786a b0957e c8ae92 dec7a8 efddc0');

const G_LANA = [g_pal('3a1420 6a1e2a 9a2e34 c04a40 dc7858'), g_pal('142038 1e3a5a 2e5a7e 4a80a4 80b0c8'), g_pal('4a2c14 7a4a1c a8702a d09a40 ecc878'), g_pal('16302a 24503e 3a7454 5e9a70 98c494'), g_pal('5a4a44 8a786a b4a28c d8cab0 f4ead4'), g_pal('2e1a38 4e2e56 744a78 9c7098 c8a0bc')];

const G_K = hex('#20151a'), G_K2 = hex('#120c12'), G_BL = hex('#fff4d8');

const g_t = (r, f, x, y, d = 0.5) => r[Math.max(0, Math.min(r.length - 1, Math.floor(f + (g_b(x, y) - 0.5) * d + 0.5)))];

// golpes de pico en la toba tallada: trazos cortos inclinados, sombra arriba y filo claro debajo
const g_pico = (x, y, k = 0) => { const r = Math.floor(y / 6), xx = x + (r & 1) * 5 + Math.floor(h(r, 3, k) * 4), c = Math.floor(xx / 9), p = h(c, r, k + 7); if (p > 0.62) return 0; const u = xx - c * 9 - Math.floor(p * 4), v = y - r * 6 - (p > 0.4 ? 3 - u * 0.5 : 0.5 + u * 0.5); if (u < 0 || u > 5) return 0; return v > -0.6 && v <= 0.5 ? -0.95 : v > 0.5 && v <= 1.5 ? 0.6 : 0; };

// pared de toba tallada: manchas grandes, grano, golpes de pico y algún poro
const g_toba = (x, y, k = 0) => 4.6 + (g_n(x / 26, y / 17, k) - 0.5) * 2.4 + (g_n(x / 7, y / 5, k + 1) - 0.5) * 1.1 + g_pico(x, y, k) + (h(x >> 1, y, k + 2) > 0.975 ? -1.6 : 0);

// roca en corte: estratos ondulados de distinto tono, juntas, lapilli (piedrecitas con luz y sombra) y poros
const g_estrato = (x, y, k = 0) => {
  const yy = y + (g_n(x / 46, 3.7, k) - 0.5) * 22 + (g_n(x / 13, 9.1, k) - 0.5) * 4, b = Math.floor(yy / 12), v = yy - b * 12;
  let f = 2.7 + (h(b, 5, k) - 0.5) * 1.7 + (g_n(x / 18, y / 8, k + 1) - 0.5) * 1.5 + (g_n(x / 4, yy / 1.7, k + 4) - 0.5) * 0.9 + (v < 1 ? -1.3 : v < 2 ? 0.7 : 0);
  const cx = Math.floor(x / 15), cy = Math.floor(y / 11), p = h(cx, cy, k + 8);
  if (p < 0.4) { const r = 1.2 + p * 5, dx = x - (cx * 15 + 4 + h(cx, cy, 9) * 7), dy = (y - (cy * 11 + 3 + h(cx, cy, 10) * 5)) * 1.35, d = Math.hypot(dx, dy); if (d < r) f = 3.3 - (dx + dy) / r * 1.5 + (p < 0.2 ? -1.2 : 0.5); else if (d < r + 1.1 && dy > 0) f -= 1.1; }
  if (h(x, y, k + 12) > 0.985) f -= 1.4;
  return f;
};

// sillares de piedra labrada con sus juntas
const g_sillar = (x, y, k = 0, w = 11, a = 6) => { const r = Math.floor(y / a), xx = x + (r & 1) * (w >> 1) + Math.floor(h(r, 1, k) * 3), c = Math.floor(xx / w), u = xx - c * w, v = y - r * a; return 4.4 + (h(c, r, k) - 0.5) * 1.5 + (g_n(x / 5, y / 3, k + 1) - 0.5) * 1.2 + (u === 0 || v === 0 ? -1.7 : v === 1 ? 0.7 : u === w - 1 ? -0.5 : 0) + (h(x, y, k + 3) > 0.97 ? -1 : 0); };

// dentro de un arco de medio punto (ry: alto del arco) apoyado en base, de medio ancho hw y alto total a
const g_enArco = (x, y, cx, base, hw, a, ry = hw) => { if (y > base || Math.abs(x - cx) > hw) return false; const yc = base - a + ry; return y >= yc || ((x - cx) / hw) ** 2 + ((y - yc) / ry) ** 2 <= 1; };

const g_campo = (R, x0, y0, x1, y1, f) => { for (let y = Math.max(0, y0 | 0); y <= Math.min(179, y1 | 0); y++) for (let x = Math.max(0, x0 | 0); x <= Math.min(319, x1 | 0); x++) { const c = f(x, y); if (c != null) R.pset(x, y, c); } };

const g_mul = (c, r, g, b) => (0xff000000 | (Math.min(255, ((c >> 16) & 255) * b) << 16) | (Math.min(255, ((c >> 8) & 255) * g) << 8) | Math.min(255, (c & 255) * r)) >>> 0;

const G_NW = 10, G_NC = 5;

// def: { pinta(S, FIJO): pinta el búfer y marca S (1 = roca que para la luz) y FIJO (1 = no se oscurece: cielo, luz);
//   amb, calida, fria: colores de la luz; base(x, y) y frio(x, y): luz fija; luces: [{ x, y, r, S2 }] }
function g_vista(R, clave, def) { return g_una(clave, () => {
  const b = R.nuevo(), prev = R.usar(b), S = new Uint8Array(57600), FIJO = new Uint8Array(57600);
  const extra = def.pinta(S, FIJO) ?? {}; R.usar(prev);
  const amb = def.amb ?? [0.36, 0.30, 0.42], cal = def.calida ?? [0.76, 0.66, 0.44], fri = def.fria ?? [0.18, 0.36, 0.52], nc = def.frio || def.frias ? G_NC : 1;
  const niveles = [];
  for (let w = 0; w < G_NW; w++) for (let c = 0; c < nc; c++) { const m = new Uint32Array(57600), a = w / (G_NW - 1), d = nc > 1 ? c / (nc - 1) : 0, r = amb[0] + cal[0] * a + fri[0] * d, g = amb[1] + cal[1] * a + fri[1] * d, z = amb[2] + cal[2] * a + fri[2] * d; for (let i = 0; i < 57600; i++) m[i] = FIJO[i] ? b[i] : g_mul(b[i], r, g, z); niveles.push(m); }
  // la luz de una lámpara: cae con la distancia y se apaga al entrar en la roca
  const campo = (l) => { const F = new Float32Array(57600), M = l.S ?? S; for (let y = Math.max(0, Math.floor(l.y - l.r)); y < Math.min(180, l.y + l.r); y++) for (let x = Math.max(0, Math.floor(l.x - l.r)); x < Math.min(320, l.x + l.r); x++) {
    const d = Math.hypot(x - l.x, (y - l.y) * (l.ey ?? 1)); if (d >= l.r) continue; let f = (1 - d / l.r) ** (l.p ?? 1.15), s = 0; const n = Math.ceil(d / 1.5);
    if (!l.libre) for (let k = 1; k < n; k++) { const X = Math.round(l.x + (x - l.x) * k / n), Y = Math.round(l.y + (y - l.y) * k / n); if (Y >= 0 && Y < 180 && X >= 0 && X < 320 && M[Y * 320 + X] === 1) { if (++s > 14) break; } }
    F[y * 320 + x] = f * Math.exp(-s * 0.26) * (l.f ?? 1); } return F; };
  const base = new Float32Array(57600), frio = new Float32Array(57600);
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { base[y * 320 + x] = def.base ? def.base(x, y, S[y * 320 + x]) : 0.12; frio[y * 320 + x] = def.frio ? def.frio(x, y, S[y * 320 + x]) : 0; }
  for (const l of def.frias ?? []) { const F = campo(l); for (let i = 0; i < 57600; i++) frio[i] += F[i]; }
  return { b, S, FIJO, nc, niveles, base, frio, F: (typeof def.luces === 'function' ? def.luces(S) : def.luces).map(campo), W: new Float32Array(57600), amb, cal, fri, tmp: R.nuevo(), ...extra };
}); }

// pinta la vista con el peso de cada lámpara (y el de la luz fría)
function g_alumbra(R, V, pesos, pf = 1) {
  const out = R.buf, n = V.F.length, W = V.W; let i = 0;
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++, i++) {
    let w = V.base[i]; for (let j = 0; j < n; j++) w += V.F[j][i] * pesos[j]; if (w > 1) w = 1; W[i] = w; const b = 0.2 + g_b(x, y) * 0.6;
    const lw = Math.min(G_NW - 1, (w * (G_NW - 1) + b) | 0), lc = V.nc > 1 ? Math.min(G_NC - 1, (Math.min(1, V.frio[i] * pf) * (G_NC - 1) + b) | 0) : 0;
    out[i] = V.niveles[lw * V.nc + lc][i];
  }
}

// lo que se mueve, pintado con los colores a plena luz y alumbrado por la misma luz que el sitio donde está
function g_conLuz(R, V, [x0, y0, x1, y1], f, min = 0.25) {
  x0 = Math.max(0, x0 | 0); y0 = Math.max(0, y0 | 0); x1 = Math.min(319, x1 | 0); y1 = Math.min(179, y1 | 0); const T = V.tmp;
  for (let y = y0; y <= y1; y++) T.fill(0, y * 320 + x0, y * 320 + x1 + 1);
  const prev = R.usar(T); f(); R.usar(prev); const D = R.buf;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const i = y * 320 + x, c = T[i]; if (!c) continue; const a = Math.floor((Math.max(min, V.W[i]) + (g_b(x, y) - 0.5) * 0.12) * 9 + 0.5) / 9, d = V.nc > 1 ? Math.min(1, V.frio[i]) : 0; D[i] = g_mul(c, V.amb[0] + V.cal[0] * a + V.fri[0] * d, V.amb[1] + V.cal[1] * a + V.fri[1] * d, V.amb[2] + V.cal[2] * a + V.fri[2] * d); }
}

const g_osc = (R, x, y, m) => { const c = R.pget(x, y); R.pset(x, y, g_mul(c, m, m, m * 1.04)); };

const g_temblor = (t, k = 0) => 0.94 + 0.05 * Math.sin(t * 7.3 + k * 2.1) * Math.sin(t * 3.1 + k) + 0.03 * Math.sin(t * 13.7 + k * 5);

// la roca en corte con sus salas: S = 1 roca, 0 hueco, 2 no se toca. Filo gastado y claro en el borde; dentro, pared
// tallada con sombra bajo el techo y en los rincones, y una franja de suelo pisado de o.piso px
function g_corte(R, S, o = {}) {
  const en = (x, y) => (x < 0 || x > 319 || y < 0 || y > 179 ? 1 : S[y * 320 + x]), piso = o.piso ?? 8;
  g_campo(R, 0, 0, 319, 179, (x, y) => {
    const s = S[y * 320 + x]; if (s === 2) return null;
    if (s === 1) { let d = 9; for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) if (en(x + i, y + j) === 0) d = Math.min(d, Math.hypot(i, j));
      if (d <= 1.1) return G_K; const f = g_estrato(x, y, o.k ?? 0); return g_t(G_CORTE, d <= 2.3 ? f + 2.6 : d <= 3.7 ? f + 1.2 : f, x, y); }
    let ar = 14, ab = 12, la = 9; for (let k = 1; k < 14; k++) if (en(x, y - k) === 1) { ar = k; break; } for (let k = 1; k < 12; k++) if (en(x, y + k) === 1) { ab = k; break; } for (let k = 1; k < 9; k++) if (en(x - k, y) === 1 || en(x + k, y) === 1) { la = k; break; }
    if (ab <= piso) return ab === piso ? G_TOBA[1] : g_t(G_TOBA, 5.4 + (g_n(x / 9, y / 1.6, 61) - 0.5) * 2.2 + (h(x, y, 62) > 0.96 ? -1.5 : 0) - (ab > piso - 2 ? 1 : 0) - (la < 4 ? 1 : 0), x, y);
    return g_t(G_TOBA, g_toba(x, y, o.k ?? 0) - Math.max(0, 9 - ar) * 0.24 - Math.max(0, 6 - la) * 0.22 - (ab <= piso + 2 ? 0.8 : 0), x, y);
  });
}

// llama de aceite o de antorcha: a = alto, inc = lo que la inclina el aire
function g_llama(R, x, y, t, a = 5, inc = 0, k = 0) {
  const al = a * (0.86 + 0.16 * Math.sin(t * 9 + k * 3) + 0.08 * Math.sin(t * 17 + k));
  for (let j = 0; j < al; j++) { const u = j / al, w = a * 0.3 * Math.sin(Math.min(1, u * 1.5 + 0.35) * Math.PI) + 0.35, cx = x + inc * u * u * a + Math.sin(t * 8 + j * 0.7 + k) * u * a * 0.09; for (let i = Math.ceil(-w - 0.5); i <= w + 0.5; i++) if (Math.abs(i) <= w + 0.4) { const r = Math.abs(i) / (w + 0.5) + u * 0.75; R.pset(Math.round(cx + i), Math.round(y - j), r < 0.5 ? hex('#fff8d8') : r < 0.85 ? hex('#ffe07a') : r < 1.2 ? hex('#ffac3e') : hex('#e8702a')); } }
}

// resplandor tramado alrededor de una llama (suma luz a lo que hay debajo)
function g_halo(R, x, y, r, f = 0.5) { for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const g = 1 - Math.hypot(i, j) / r; if (g <= 0) continue; const a = Math.floor((g * g * f + (g_b(x + i & 319, y + j & 255) - 0.5) * 0.1) * 8 + 0.5) / 8; if (a > 0) { const c = R.pget(x + i, y + j); if (c) R.pset(x + i, y + j, u_mezcla(c, hex('#ffd890'), Math.min(0.8, a))); } } }

// lámpara de aceite de barro (x: centro, y: apoyo); la llama sale del pico
function g_lamparita(R, x, y, t, inc = 0, k = 0, f = 1) {
  R.rect(x - 4, y - 3, x + 3, y, G_K); R.rect(x - 3, y - 3, x + 2, y - 1, G_BARRO[3]); R.rect(x - 3, y - 3, x + 1, y - 3, G_BARRO[5]); R.rect(x + 3, y - 4, x + 5, y - 3, G_BARRO[4]); R.pset(x - 5, y - 3, G_BARRO[2]); R.pset(x - 5, y - 2, G_BARRO[2]);
  if (f > 0.03) { g_halo(R, x + 5, y - 7, Math.round(8 + f * 5), 0.55 * f); g_llama(R, x + 5, y - 5, t, 2.5 + 3 * f, inc, k); }
}

// farol de latón y cristal colgado de (x, y) que se balancea; devuelve el centro de la luz
function g_farolito(R, x, y, t, k = 0, largo = 8, f = 1) {
  const s = Math.sin(t * 1.3 + k) * 1.4, X = Math.round(x + s), Y = y + largo; R.linea(x, y, X, Y, G_MADERA[1]);
  g_halo(R, X, Y + 7, 17, 0.6 * f); R.rect(X - 1, Y, X + 1, Y, G_K); R.rect(X - 3, Y + 1, X + 3, Y + 2, hex('#a8762e')); R.rect(X - 2, Y + 1, X, Y + 1, hex('#f0cc78')); R.rect(X - 4, Y + 3, X + 4, Y + 11, G_K); R.rect(X - 3, Y + 3, X + 3, Y + 10, hex('#ffcf70')); R.rect(X - 2, Y + 4, X + 1, Y + 9, hex('#ffe9ac')); g_llama(R, X, Y + 9, t, 4.5, 0, k); R.pset(X - 3, Y + 4, G_BL); R.pset(X - 3, Y + 5, G_BL); R.rect(X - 4, Y + 11, X + 4, Y + 12, hex('#8a5c24')); R.rect(X - 4, Y + 11, X + 1, Y + 11, hex('#e0b45c'));
  return [X, Y + 7];
}

// humo o vapor que sube en volutas desde (x, y)
function g_humo(R, x, y, t, o = {}) { const n = o.n ?? 9, a = o.alto ?? 26, c = o.c ?? hex('#e8dcd0'), inc = o.inc ?? 0; for (let k = 0; k < n; k++) { const u = (t * (o.v ?? 0.28) + k / n) % 1, X = x + Math.sin(u * 6 + t * 0.9 + k) * (1 + u * 3.5) + inc * u * a, Y = y - u * a, r = (o.r ?? 1) + u * (o.r2 ?? 2.6), al = (1 - u) * (o.f ?? 0.5); for (let j = -Math.ceil(r); j <= r; j++) for (let i = -Math.ceil(r); i <= r; i++) if (i * i + j * j <= r * r && al > g_b(Math.round(X + i) & 3, Math.round(Y + j) & 3) * 0.8) { const p = R.pget(Math.round(X + i), Math.round(Y + j)); if (p) R.pset(Math.round(X + i), Math.round(Y + j), u_mezcla(p, c, 0.45)); } } }

// tinaja de barro: x centro, y apoyo, hw medio ancho, a alto; lado de la luz l (−1 izquierda)
function g_tinaja(R, x, y, hw, a, o = {}) {
  const r = o.r ?? G_BARRO, l = o.l ?? -1, perfil = (v) => (v < 0.1 ? 0.62 : v < 0.2 ? 0.46 : v < 0.55 ? 0.46 + 0.54 * Math.sin((v - 0.2) / 0.35 * Math.PI / 2) : 1 - ((v - 0.55) / 0.45) ** 2 * 0.52);
  for (let j = 0; j <= a; j++) { const v = j / a, w = hw * perfil(v), Y = Math.round(y - a + j); for (let i = Math.floor(-w - 1); i <= Math.ceil(w + 1); i++) { const d = Math.abs(i) - w; if (d > 0.6) continue; const u = i / (w + 0.1); R.pset(x + i, Y, d > -0.4 || j === a || j === 0 ? G_K : g_t(r, 3.3 + u * l * 1.7 - u * u * 0.9 + (Math.abs(v - 0.42) < 0.05 && (i + 40) % 4 < 2 ? 1.2 : Math.abs(v - 0.35) < 0.02 || Math.abs(v - 0.5) < 0.02 ? -1.1 : 0) + (g_n((x + i) / 3, Y / 3, 77) - 0.5) - (v > 0.85 ? 0.8 : 0), x + i, Y)); } }
  if (o.tapa) { R.rect(x - Math.round(hw * 0.6), y - a - 1, x + Math.round(hw * 0.6), y - a, G_MADERA[4]); R.rect(x - 1, y - a - 3, x + 1, y - a - 2, G_MADERA[3]); }
}

// saco de arpillera; cesto de mimbre con lo que lleve
function g_saco(R, x, y, hw, a, k = 0) { for (let j = 0; j <= a; j++) { const v = j / a, w = hw * (v < 0.18 ? 0.35 + v * 1.2 : 0.75 + 0.25 * Math.sin(v * Math.PI)); for (let i = -Math.ceil(w); i <= w; i++) R.pset(x + i, y - a + j, Math.abs(i) > w - 1 || j === a ? G_K : g_t(G_LANA[4], 1.7 - i / w * 0.9 + ((i + j) & 1 ? 0.35 : 0) - Math.abs(v - 0.2) * (v < 0.25 ? 0 : 0.7) + (h(i, j, k) - 0.5) * 0.7, x + i, y + j)); } R.rect(x - 2, y - a + Math.round(a * 0.17), x + 2, y - a + Math.round(a * 0.17), G_MADERA[2]); }

function g_cesto(R, x, y, hw, a, lleno = '#c86a3a') { const c = hex(lleno); for (let i = -hw + 1; i < hw; i++) { const e = Math.round(Math.sqrt(1 - (i / hw) ** 2) * 3); R.rect(x + i, y - a - e, x + i, y - a, h(i >> 1, 4, hw) > 0.5 ? c : g_mul(c, 1.25, 1.2, 1.1)); } for (let j = 0; j <= a; j++) { const w = hw - Math.round(j / a * 2); R.rect(x - w, y - a + j, x + w, y - a + j, G_K); for (let i = -w + 1; i < w; i++) R.pset(x + i, y - a + j, j === a ? G_K : g_t(G_MADERA, j === 0 ? 5.4 : 4 - i / w * 0.9 + ((((i + 60) >> 1) + j) & 1 ? 0.9 : -0.6), x + i, y + j, 0.2)); } }

// alfombra kilim: rombos escalonados, cenefa y flecos; (u, v) en px dentro de w × a. Devuelve el color (sin sombra)
const g_kilim = (u, v, w, a, k = 0) => { const A = G_LANA[[0, 1, 3, 0, 5][k % 5]], B = G_LANA[[2, 4, 2, 1, 2][k % 5]], cl = G_LANA[4], hil = ((u + v) & 1) * 0.35; const d = Math.min(u, v, w - u, a - v); if (d < 1) return A[0]; if (d < 2) return cl[3]; if (d < 4) return ((u + v) >> 1) % 2 ? A[3] : B[3]; if (d < 5) return A[0]; const p = Math.abs(((u - w / 2 + 700) % 14) - 7) + Math.abs(((v - a / 2 + 500) % 12) - 6) * 1.15; return p < 1.6 ? cl[4] : p < 3.4 ? B[3] : p < 4.6 ? A[0] : p < 6.4 ? A[hil ? 3 : 2] : p < 7.6 ? B[2] : A[hil ? 2 : 1]; };

// kilim en el suelo, en perspectiva: de (xa, ya) arriba con ancho wa a (xb, yb) abajo con ancho wb (centros)
function g_kilimSuelo(R, xa, ya, wa, xb, yb, wb, k = 0) { for (let y = ya; y <= yb; y++) { const v = (y - ya) / (yb - ya), w = lerp(wa, wb, v), cx = lerp(xa, xb, v); for (let x = Math.round(cx - w / 2); x <= cx + w / 2; x++) { const u = (x - cx + w / 2) / w; R.pset(x, y, y === yb ? G_K : g_kilim(Math.round(u * 70), Math.round(v * 28), 70, 28, k)); } } for (const s of [-1, 1]) for (let y = ya + 1; y < yb; y += 2) { const v = (y - ya) / (yb - ya), X = Math.round(lerp(xa, xb, v) + s * lerp(wa, wb, v) / 2); R.pset(X + s, y, G_LANA[4][3]); R.pset(X + 2 * s, y, G_LANA[4][2]); } }

// cojín con borlas
function g_cojin(R, x, y, w, a, k = 0) { const r = G_LANA[k % 6]; for (let j = 0; j <= a; j++) for (let i = 0; i <= w; i++) { const e = Math.min(i, w - i, 2) + Math.min(j, a - j, 2); if (e < 1) continue; R.pset(x + i, y - a + j, j === a || i === 0 || i === w || e < 2 ? G_K : g_t(r, 2.6 - j / a * 1.6 + (i % 5 === 2 && j % 4 === 2 ? 1.4 : 0) + (i / w < 0.5 ? 0.4 : -0.2), x + i, y + j)); } R.pset(x - 1, y - a, G_LANA[2][3]); R.pset(x + w + 1, y - a, G_LANA[2][3]); }

// tela colgada de una cuerda o un palo, que se mueve con el aire (viento 0–1)
function g_tela(R, x, y, w, a, t, viento, cols, k = 0, dir = 1) { for (let i = 0; i <= w; i++) for (let j = 0; j <= a; j++) { const f = Math.sin(i * 0.55 + k + Math.sin(t * 1.1 + k) * 0.6 * viento), on = Math.sin(t * 2.4 - j * 0.14 + i * 0.12 + k) * viento * (j / a) ** 1.5; const X = Math.round(x + i + dir * (0.8 + on) * viento * (j / a) ** 1.4 * a * 0.16), Y = y + j - Math.round(Math.abs(on) * j / a * 1.5); R.pset(X, Y, j === a || i === 0 || i === w ? cols[0] : g_t(cols, 2.2 + f * 1.1 + on * 0.6 + (j > a - 5 && j < a - 2 ? 1.2 : 0) + (j < 2 ? -0.8 : 0), X, Y)); } }

// gente pequeña del fondo (11 px de pie, 8 sentada): pañuelo o gorro, y gestos lentos al hablar
const G_ROPA = [['#8a3a34', '#5e2426', '#e8dcc0'], ['#3a5a7a', '#28405a', '#c84a3a'], ['#6a7a4a', '#4a5834', '#3a2a24'], ['#a87838', '#7a5426', '#f0e4cc'], ['#6a4a70', '#4a3250', '#d8a850'], ['#7a6a5a', '#54483e', '#2e2220']].map((l) => l.map((c) => hex(c)));

function g_figurita(R, x, y, t, k = 0, o = {}) { const [a, b, p] = G_ROPA[k % 6], d = o.dir ?? 1, hab = Math.sin(t * 2.2 + k * 1.9) > 0.3 ? 1 : 0, al = o.sentada ? 5 : 8, piel = hex('#d8a078'); x = Math.round(x);
  R.rect(x - 2, y - al, x + 2, y, b); R.rect(x - 1 - (d > 0 ? 1 : 0), y - al, x + (d > 0 ? 0 : 1), y - 1, a); if (o.sentada) { R.rect(Math.min(x, x + 4 * d), y - 2, Math.max(x, x + 4 * d), y, b); R.pset(x + 4 * d, y - 1, a); } else if (o.anda) { const s = Math.floor(t * 4 + k) % 2; R.pset(x - 2 + s * 3, y, G_K); }
  R.rect(x - 1, y - al - 4, x + 2, y - al - 1, p); R.rect(d > 0 ? x + 1 : x - 1, y - al - 3 , d > 0 ? x + 2 : x, y - al - 1, piel); R.pset(d > 0 ? x + 2 : x - 1, y - al - 2, G_K); R.pset(x + 3 * d, y - al + 2 - hab, piel); if (hab) R.pset(x + 2 * d, y - al + 2, a); }

// gato atigrado dormido hecho un ovillo, con la cabeza sobre las patas: el lomo respira, mueve una oreja y la cola
const G_GATO = ['.............k.....k..', '....kkkkkk..kak...kak.', '..kkaslaslkkkaakkkaak.', '.kaaslaslaakaaaaaaaaak', 'kaaslaslaslkasaaaaasak', 'kaslaslaslakakkaaakkak', 'kaaslaslaslkallaaallak', 'kassaaaaaaakalwwpwwlak', 'kasssssssssskalwwwlak.', '.kllslslslsllkkkkkkk..', '..kkkkkkkkkkkk........'];

function g_gatoDuerme(R, x, y, t, c = ['#a09aa6', '#6a6472', '#cac4ce'], d = 1) { const D = { k: G_K, a: hex(c[0]), s: hex(c[1]), l: hex(c[2]), w: hex('#f6f0ea'), p: hex('#e8908c') }, r = Math.sin(t * 1.5) > 0 ? 1 : 0, or = t % 4.6 < 0.18 ? 1 : 0; for (let j = 0; j < 11; j++) for (let i = 0; i < 22; i++) { const q = G_GATO[j][i], X = x + (d > 0 ? i - 11 : 10 - i); if (q === '.') continue; const dy = i < 11 && j < 5 ? -r : i > 16 && j < 2 ? or : 0; R.pset(X, y - 10 + j + dy, D[q]); if (dy < 0 && j === 4) R.pset(X, y - 10 + j, D[q]); } const q = Math.sin(t * 1.1) > 0.6 ? 1 : 0; R.pset(x + d * 2, y - 1 - q, D.l); R.pset(x + d * 3, y - 1 - q, G_K); }

// LA PIEDRA REDONDA vista de cara: r su radio, ang lo que ha girado. La textura (golpes de cantero, manchas, una muesca y
// una veta clara) gira con ella; la luz se queda quieta (l = [x, y] hacia donde brilla). El agujero del centro la atraviesa
function g_piedra(R, V, cx, cy, r, ang, o = {}) {
  const co = Math.cos(-ang), si = Math.sin(-ang), l = o.l ?? [0.5, -0.8], ah = o.agujero ?? r * 0.17, rec = o.dentro, lu = o.luz ?? 0;
  for (let y = Math.floor(cy - r - 1); y <= cy + r + 1; y++) for (let x = Math.floor(cx - r - 1); x <= cx + r + 1; x++) {
    if (rec && !rec(x, y)) continue; const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy); if (d > r + 0.4) continue;
    const u = dx * co - dy * si, v = dx * si + dy * co, an = Math.atan2(v, u); let f;
    if (d < ah - 0.8) { if (o.hueco) { const c = o.hueco(x, y, d / ah); if (c != null) R.pset(x, y, c); } continue; }
    if (d < ah + 0.6 || d > r - 0.7) f = -1;
    else { f = 4.7 + (g_n(u / (r * 0.3) + 20, v / (r * 0.3) + 20, 33) - 0.5) * 2.6 + (g_n(u / 2.4 + 50, v / 2.4 + 50, 34) - 0.5) * 1.5 + (dx * l[0] + dy * l[1]) / r * 1.1;
      const s = ((an / (Math.PI * 2) * 22 + 44) % 1), anillo = Math.floor(d / r * 4); if (d > r * 0.34 && d < r * 0.86 && s < 0.16 + 0.1 * h(anillo, Math.floor(an * 3.5), 3) && h(Math.floor(an / (Math.PI * 2) * 22 + 44), anillo, 5) < 0.75) f -= 1.25;   // surcos de cantero
      if (d > r * 0.86) f += (dx * l[0] + dy * l[1]) / r > 0 ? 1.3 : -1.5; else if (d > r * 0.82) f -= 1.3;   // el canto biselado
      if (d < ah * 1.7) f += (dx * l[0] + dy * l[1]) > 0 ? -1.2 : 0.9;
      if (Math.abs(u * 0.75 - v * 0.6 + Math.sin(v * 0.35) * 1.4 - r * 0.18) < 0.75 && u > -r * 0.2) f -= 2.2;   // la grieta
      if (Math.hypot(u + r * 0.52, v + r * 0.42) < r * 0.2) f += 1.3;   // la mancha clara (liquen)
      if (Math.hypot(u - r * 0.94, v - r * 0.22) < r * 0.14) f = 0.4; }   // la muesca del borde: se ve girar
    const i = (y < 0 || y > 179 || x < 0 || x > 319) ? -1 : y * 320 + x; if (i < 0) continue; const w = Math.floor((Math.max(0.2, V.W[i] + lu) + (g_b(x, y) - 0.5) * 0.1) * 9 + 0.5) / 9, c = f < 0 ? G_K : g_t(G_RUEDA, f, x, y);
    R.pset(x, y, g_mul(c, V.amb[0] + V.cal[0] * w, V.amb[1] + V.cal[1] * w, V.amb[2] + V.cal[2] * w));
  }
}

// cava en la máscara S los huecos f(x, y) de la caja [x0, y0, x1, y1]
const g_cava = (S, x0, y0, x1, y1, f, v = 0) => { for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) if (!f || f(x, y)) S[y * 320 + x] = v; };

// hornacina tallada en la pared: hueco en sombra con el filo claro abajo y la repisa
function g_nicho(R, cx, base, hw, a, k = 0) { g_campo(R, cx - hw - 2, base - a - 2, cx + hw + 2, base + 2, (x, y) => (g_enArco(x, y, cx, base, hw, a) ? g_t(G_TOBA, 1.7 + (x - cx) / hw * 0.8 + (y - base + a) / a * 0.9 + (g_n(x / 4, y / 4, k) - 0.5), x, y) : g_enArco(x, y, cx, base + 1, hw + 1, a + 2) ? G_K : g_enArco(x, y, cx, base + 2, hw + 2, a + 4) && y > base ? G_TOBA[7] : null)); }

// arco tallado que da a otra galería más honda (oscura, con su suelo y un segundo arco al fondo)
function g_fondoArco(R, cx, base, hw, a, k = 0) { g_campo(R, cx - hw - 3, base - a - 3, cx + hw + 3, base, (x, y) => { if (g_enArco(x, y, cx, base, hw, a)) { const f2 = g_enArco(x, y, cx + 2, base - 4, hw * 0.55, a * 0.66); if (f2) return g_t(G_TOBA, 0.6 + (g_n(x / 5, y / 4, k) - 0.5), x, y); return y > base - 4 ? g_t(G_TOBA, 3.4 + (g_n(x / 6, y, k) - 0.5) * 2, x, y) : g_t(G_TOBA, 2.2 + (x - cx) / hw * 0.8 + g_pico(x, y, k) * 0.6 + (g_n(x / 6, y / 5, k + 2) - 0.5) * 1.4, x, y); } return g_enArco(x, y, cx, base, hw + 1, a + 1) ? G_K : g_enArco(x, y, cx, base, hw + 3, a + 3) ? g_t(G_TOBA, 6.4 + ((Math.floor(Math.atan2(y - base + a - hw, x - cx) * 5) & 1) ? 0.6 : -0.7), x, y) : null; }); }

// estante de madera sobre dos ménsulas con vasijas
function g_estante(R, x0, x1, y, k = 0) { R.rect(x0, y, x1, y + 1, G_MADERA[4]); R.rect(x0, y, x1, y, G_MADERA[5]); R.rect(x0, y + 2, x1, y + 2, G_K); for (const x of [x0 + 3, x1 - 4]) { R.rect(x, y + 3, x + 1, y + 5, G_MADERA[2]); } let x = x0 + 4, i = 0; while (x < x1 - 3) { const p = h(i, 7, k); if (p < 0.35) { g_tinaja(R, x, y - 1, 3, 7 + Math.floor(p * 9)); x += 9; } else if (p < 0.7) { const c = G_LANA[Math.floor(p * 40) % 4]; R.rect(x - 3, y - 4, x + 3, y - 4, c[3]); R.rect(x - 3, y - 3, x + 3, y - 2, c[2]); R.rect(x - 2, y - 1, x + 2, y - 1, G_K); x += 9; } else { R.rect(x - 2, y - 6, x + 2, y - 1, G_K); R.rect(x - 1, y - 5, x + 1, y - 2, G_BARRO[4]); R.rect(x - 1, y - 7, x + 1, y - 7, G_BARRO[5]); x += 7; } i++; } }

// mantas dobladas en una pila
function g_mantas(R, x, y, w, n, k = 0) { for (let i = 0; i < n; i++) { const r = G_LANA[(k + i) % 6], Y = y - i * 4, d = Math.floor(h(i, k) * 3); R.rect(x + d, Y - 3, x + w - d, Y, G_K); for (let q = x + d + 1; q < x + w - d; q++) for (let j = 0; j < 3; j++) R.pset(q, Y - 3 + j, j === 0 ? r[4] : (q - x) % 6 < 2 ? r[1] : r[3 - j + 0]); } }

// polvo que salta de (x, y) hacia los lados: u 0–1
function g_polvo(R, x, y, u, n = 14, an = 26, k = 0) { if (u <= 0 || u >= 1) return; for (let i = 0; i < n; i++) { const d = (h(i, 1, k) - 0.5) * 2, X = x + d * an * Math.sqrt(u), Y = y - h(i, 2, k) * 12 * Math.sin(u * Math.PI * 0.8), r = 1 + h(i, 3, k) * 2.6 * u; if (1 - u < g_b(i, k)) continue; for (let b = -r; b <= r; b++) for (let a = -r; a <= r; a++) if (a * a + b * b <= r * r && g_b(Math.round(X + a) & 3, Math.round(Y + b) & 3) < 0.85 - u * 0.6) { const c = R.pget(X + a, Y + b); R.pset(X + a, Y + b, u_mezcla(c, hex('#f0dcb8'), 0.6)); } } }

const G_PIEDRA = { x: 160, y: 142, r: 22, abierta: 224 };

function g_vPasillo(R) { return g_vista(R, 'pasillo', {
  amb: [0.40, 0.34, 0.44], calida: [0.72, 0.62, 0.42], fria: [0.12, 0.30, 0.46],
  base: (x, y, s) => (s === 1 ? 0.42 - (x > 262 && y < 50 ? 0.08 : 0) - Math.max(0, 16 - y) * 0.008 : 0.10), frio: (x, y) => (x > 94 && x < 104 && y < 74 ? 0.9 - y / 110 : 0), frias: [{ x: 99, y: 76, r: 34, f: 0.7 }],
  luces: (S) => { const C2 = S.slice(); g_cava(C2, 136, 118, 184, 166, (x, y) => Math.hypot(x - G_PIEDRA.x, y - G_PIEDRA.y) < 22.5, 1); return [
    { x: 216, y: 92, r: 150, f: 1.15 }, { x: 216, y: 92, r: 150, f: 1.15, S: C2 },      // la lámpara de dentro, con el paso abierto y cerrado
    { x: 92, y: 140, r: 78, f: 0.85 }, { x: 28, y: 92, r: 56, f: 0.75 },               // las antorchas de fuera
    { x: 118, y: 88, r: 40, f: 0.8 }, { x: 292, y: 132, r: 44, f: 0.6 }, { x: 236, y: 34, r: 40, f: 0.7 }]; },   // la despensa, el arco del fondo y la gatera
  pinta(S) { S.fill(1);
    g_cava(S, 178, 40, 309, 163, (x, y) => y > 62 + ((x - 243) / 66) ** 2 * 30 + (g_n(x / 9, 1, 5) - 0.5) * 3);           // la sala de los de dentro
    g_cava(S, 134, 116, 186, 165, (x, y) => (x >= 160 ? y >= 118 + (g_n(x / 8, 2, 4) - 0.5) * 2 : Math.hypot(x - 160, y - 142) < 24.5) && y <= 163);  // la garganta donde encaja la piedra
    g_cava(S, 56, 122, 150, 163, (x, y) => y > 124 + (g_n(x / 11, 4, 2) - 0.5) * 5);                                     // el pasillo de los de fuera
    for (let i = 0; i < 7; i++) g_cava(S, 62 - (i + 1) * 9, 0, 62 - i * 9 + 3, 163 - i * 8, (x, y) => y > 163 - i * 8 - 44 + (g_n(x / 7, 5, 6) - 0.5) * 4 - (62 - i * 9 - x) * 0.8); // la escalera por la que bajan
    g_cava(S, 74, 74, 134, 106, (x, y) => y > 78 + ((x - 104) / 30) ** 4 * 8 + (g_n(x / 6, 8, 2) - 0.5) * 3);                // la despensa
    g_cava(S, 132, 88, 186, 106, (x, y) => y > 90 + (g_n(x / 8, 6, 1) - 0.5) * 3 && y <= 106);                             // la gatera que la une con la sala
    g_cava(S, 95, 0, 103, 80);                                                                                             // el respiradero
    g_cava(S, 176, 24, 270, 46, (x, y) => y > 27 + (g_n(x / 7, 3, 3) - 0.5) * 5);                                          // la galería de arriba
    g_cava(S, 250, 44, 262, 72);                                                                                           // el hueco de la escala
    g_corte(R, S, { k: 1, piso: 9 });
    // la gatera cae en la sala: escalones de mano tallados
    for (let i = 0; i < 6; i++) { R.rect(182, 109 + i * 8, 187, 111 + i * 8, G_TOBA[1]); R.rect(182, 112 + i * 8, 187, 112 + i * 8, G_TOBA[7]); }
    // el respiradero: huellas de mano a los lados
    for (let y = 6; y < 72; y += 8) { R.rect(96, y, 97, y + 1, G_TOBA[1]); R.rect(101, y + 4, 102, y + 5, G_TOBA[1]); }
    // el corredor de fuera: huellas en el suelo, un arco labrado y el canalón de la argolla
    g_nicho(R, 74, 146, 5, 13, 3); for (let y = 126; y < 155; y++) for (const x of [112, 113, 114]) R.pset(x, y, g_t(G_TOBA, x === 112 ? 6.5 : x === 114 ? 1.8 : 4.8, x, y));
    // el hueco (la ranura) de la piedra en la pared de la sala: medio punto hondo con el filo gastado por el roce
    g_campo(R, 194, 114, 254, 162, (x, y) => { const d = Math.hypot(x - 224, y - 142); return d < 25 ? g_t(G_TOBA, 1.3 + (x - 224) / 25 * 0.9 + (y - 142) / 25 * 0.8 + (g_n(x / 5, y / 5, 9) - 0.5) * 1.2 + (Math.abs((d + 60) % 7) < 1 ? -0.7 : 0), x, y) : d < 26 ? G_K : d < 28 && y < 150 ? g_t(G_TOBA, 6.8, x, y) : null; });
    // la ranura del suelo por donde rueda
    for (let x = 140; x <= 250; x++) { R.pset(x, 159, g_t(G_TOBA, 2.6, x, 159)); R.pset(x, 160, G_TOBA[1]); R.pset(x, 161, G_K); R.pset(x, 162, g_t(G_TOBA, 7, x, 162)); }
    // dentro: el kilim en la pared, hornacinas, el arco del fondo, estante, tinajas, cestos y el banco con mantas
    R.rect(258, 87, 280, 88, G_MADERA[3]); g_campo(R, 260, 89, 278, 116, (x, y) => g_kilim(x - 260, y - 89, 18, 27, 0)); for (let x = 260; x < 279; x += 2) R.rect(x, 117, x, 118, G_LANA[4][3]);
    g_nicho(R, 205, 101, 5, 13, 1); g_nicho(R, 240, 101, 5, 13, 2); g_fondoArco(R, 292, 154, 10, 34, 2);
    g_estante(R, 222, 256, 78, 4); g_tinaja(R, 276, 158, 9, 27, { l: -1, tapa: true }); g_tinaja(R, 262, 160, 6, 17, { l: -1 }); g_cesto(R, 250, 161, 6, 7, '#d08a3a');
    R.rect(187, 100, 189, 158, G_MADERA[3]); R.rect(187, 100, 187, 158, G_MADERA[5]); R.rect(186, 97, 190, 100, G_MADERA[4]);   // la palanca apoyada en la pared
    // la despensa: tinajas hundidas en la roca, sacos, ristras colgadas
    R.rect(80, 84, 128, 84, G_MADERA[2]); for (let i = 0; i < 6; i++) { const x = 83 + i * 8; if (x > 94 && x < 104) continue; for (let j = 0; j < 7; j++) R.rect(x - (j % 2), 85 + j, x + 1, 85 + j, i % 2 ? G_LANA[0][3 - (j % 2)] : G_LANA[4][3 - (j % 2)]); }
    g_tinaja(R, 84, 104, 6, 15, { l: 1 }); g_saco(R, 97, 105, 5, 11, 2); g_tinaja(R, 126, 104, 5, 12, { l: -1 }); g_saco(R, 108, 105, 5, 9, 5);
    // la galería de arriba: sacos, un cedazo, tinajitas y sus pilares
    for (const x of [198, 222, 246]) g_campo(R, x - 3, 26, x + 3, 43, (X, y) => (S[y * 320 + X] ? null : Math.abs(X - x) === 3 ? G_K : g_t(G_TOBA, 5.4 - (X - x) * 0.6 + g_pico(X, y, 3), X, y))); g_saco(R, 186, 44, 5, 10, 7); g_tinaja(R, 209, 44, 4, 11); g_tinaja(R, 232, 44, 4, 9); g_saco(R, 212, 44, 3, 6, 9);
    for (const x of [252, 260]) R.rect(x, 40, x, 82, G_MADERA[3]); for (let y = 43; y < 82; y += 5) R.rect(252, y, 260, y, G_MADERA[5]);   // la escala de mano
    // hollín sobre las lámparas
    for (const [cx, cy, r] of [[216, 70, 12], [92, 126, 7], [28, 66, 7]]) g_campo(R, cx - r, cy - r, cx + r, cy + r, (x, y) => (!S[y * 320 + x] && Math.hypot(x - cx, y - cy) / r + g_b(x, y) * 0.6 < 1 ? g_mul(R.pget(x, y), 0.62, 0.58, 0.6) : null));
  } }); }

function g_antorchaPared(R, x, y, t, k = 0, f = 1, s = 1) { R.rect(x - 1, y, x + 1, y + 9 * s, G_K); R.rect(x - 1, y, x, y + 8 * s, G_MADERA[4]); R.rect(x - 2, y + 3, x + 2, y + 4, hex('#6a6470')); R.rect(x - 2, y - 2, x + 2, y, G_K); R.rect(x - 1, y - 2, x + 1, y - 1, hex('#c86a30')); if (f > 0.05) { g_halo(R, x, y - 6, Math.round(13 * s + 2), 0.6 * f); g_llama(R, x, y - 2, t, 9 * s * f, 0.05, k); for (let i = 0; i < 3; i++) { const u = (t * 0.7 + i / 3 + k * 0.2) % 1; R.pset(Math.round(x + Math.sin(u * 7 + i * 2 + k) * 4), Math.round(y - 8 * s - u * 16), u < 0.6 ? hex('#ffb84a') : hex('#c8602a')); } } }

function g_pasillo(R, t, o) {
  const V = g_vPasillo(R), c = g_lim(o.cierre ?? 0), dentro = o.dentro ?? 1, fuera = o.fuera ?? 1, P = G_PIEDRA, px = lerp(P.abierta, P.x, c), ang = -(P.abierta - px) / P.r;
  const g = (k) => g_temblor(t, k), tapa = g_suave((c - 0.72) / 0.28);
  g_alumbra(R, V, [dentro * g(1) * (1 - tapa), dentro * g(1) * tapa, fuera * g(2), fuera * g(3), g(4), dentro * g(5), g(6) * 0.9]);
  // lo de dentro: la lámpara colgada, las de las hornacinas, los del fondo que hablan y el humo hacia el techo
  g_conLuz(R, V, [276, 118, 306, 156], () => { R.recorte([283, 122, 301, 154]); g_figurita(R, 289, 151, t, 2, { dir: 1 }); g_figurita(R, 297, 152, t + 1.7, 0, { dir: -1, sentada: true }); R.recorte(null); }, 0.55);
  if (dentro > 0.05) { g_farolito(R, 216, 63, t, 1, 22, dentro); g_lamparita(R, 204, 100, t, 0, 3, dentro); g_lamparita(R, 239, 100, t, 0, 5, dentro); g_humo(R, 216, 84, t, { n: 5, alto: 18, f: 0.25, c: hex('#5a4a44') }); }
  // las antorchas de fuera, en la escalera y en el pasillo; el candil de la despensa y el gato
  g_antorchaPared(R, 28, 92, t, 1, fuera, 0.8); g_antorchaPared(R, 92, 138, t, 2, fuera, 0.8);
  g_lamparita(R, 115, 103, t, 0.2, 6); g_conLuz(R, V, [140, 94, 160, 107], () => g_gatoDuerme(R, 150, 104, t), 0.5);
  // un ratoncito cruza la galería de arriba, con su candil
  g_lamparita(R, 236, 43, t, 0.15, 8); { const u = (t % 7) / 3.2; if (u < 1) { const x = Math.round(lerp(268, 178, u)); g_conLuz(R, V, [x - 6, 38, x + 8, 45], () => { R.rect(x, 42, x + 4, 43, hex('#b0a4a8')); R.pset(x - 1, 43, hex('#e8a8a0')); R.pset(x + 1, 41, hex('#d8c8c8')); R.linea(x + 5, 43, x + 8, 42 + (Math.floor(t * 8) % 2), hex('#c89088')); R.rect(x + (Math.floor(t * 10) % 2), 44, x + 3, 44, G_K); }, 0.5); } }
  // el aire del respiradero
  for (let k = 0; k < 9; k++) { const u = (t * 0.22 + k / 9) % 1, y = Math.round(u * 96), x = Math.round(99 + Math.sin(u * 9 + k) * (y > 78 ? 3 + (y - 78) : 2.4)); R.pset(x, y, hex('#a8c8e0')); if (k % 2) R.pset(x, y - 1, hex('#7898b8')); }
  // LA PIEDRA: rueda por su ranura; el borde de delante de la ranura le tapa el pie
  const tiembla = c > 0.02 && c < 0.985 ? Math.round(Math.sin(t * 31) * 0.5) : 0;
  for (let i = 0; i < 40; i++) { const X = Math.round(px - 20 + i); g_osc(R, X, 160, 0.7); }
  g_campo(R, px - 26, 122, px + 27, 160, (x, y) => { const d = Math.hypot(x - px - 3, y - P.y - 2); if (d < P.r + 1.5 && d > P.r - 5 && V.S[y * 320 + x] === 0) g_osc(R, x, y, 0.62); return null; });
  g_piedra(R, V, px, P.y + tiembla, P.r, ang, { l: [0.55, -0.75], dentro: (x, y) => y <= 161, luz: 0.12, hueco: (x, y, d) => (c > 0.9 ? u_mezcla(hex('#3a2620'), hex('#ffc060'), 0.75 * dentro * (1 - d * 0.6)) : null) });
  if (tiembla || (c > 0.02 && c < 0.985)) { for (let k = 0; k < 8; k++) { const u = (t * 1.6 + k / 8) % 1; g_polvo(R, px + 12, 160, u, 3, 13, k); } for (let k = 0; k < 7; k++) { const u = (t * 0.9 + h(k, 3)) % 1; R.pset(Math.round(150 + k * 9), Math.round(119 + u * u * 40), G_TOBA[6]); } }
  if (o.tope != null) { g_polvo(R, 148, 160, o.tope / 1.4, 22, 30, 5); g_polvo(R, 170, 124, o.tope / 1.1, 10, 16, 7); }   // el golpe al encajar
  if (tapa > 0.9 && dentro > 0.05) for (let k = 0; k < 3; k++) R.pset(Math.round(159 - k * 0.2 + Math.sin(t * 2 + k) * 1.5), Math.round(140 + k * 1.5), hex('#ffe0a0'));
  return { suelo: 160, libre: [66, 134], libreDentro: [178, 268], paso: [138, 118, 182, 160], piedra: { x: px, y: P.y, r: P.r, angulo: ang, empuje: [px + P.r - 2, P.y - 3] }, cerrada: P.x, abierta: P.abierta, escalera: [6, 107, 62, 160], lampara: [216, 92], antorchas: [[28, 92], [92, 138]], arcoFondo: [282, 120, 302, 154], despensa: [76, 80, 132, 104] };
}

const g_boca = (x, y, m = 0) => g_enArco(x, y, 160, 158, 34 + m, 74 + m, 24 + m);

function g_vPasilloC(R) { return g_vista(R, 'pasilloC', {
  amb: [0.40, 0.33, 0.44], calida: [0.74, 0.62, 0.42], base: (x, y) => 0.10 + (y > 158 ? 0.06 : 0),
  luces: [{ x: 84, y: 82, r: 118, f: 1.05, libre: true }, { x: 236, y: 82, r: 118, f: 1.05, libre: true }, { x: 160, y: 118, r: 66, f: 0.9, libre: true }, { x: 30, y: 44, r: 60, f: 0.5, libre: true }],
  pinta(S) {
    // las paredes del túnel en fuga: la del fondo (x 44–276, y 26–158), las de los lados, el techo y el suelo
    g_campo(R, 0, 0, 319, 179, (x, y) => {
      const izq = x < 44 && y > 26 * x / 44 && y < 158 + (44 - x) * 0.5, der = x > 276 && y > 26 * (319 - x) / 43 && y < 158 + (x - 276) * 0.5;
      if (y >= 158 && !izq && !der) { const p = (y - 156) / 24, u = (x - 160) / (0.72 + p * 0.55); let f = 4.6 + (g_n(u / 14, y / 2.2, 5) - 0.5) * 2.6 + (g_n(u / 4, y / 1.4, 6) - 0.5) * 1.3; if (h(Math.floor(u / 7), y >> 1, 4) > 0.93) f -= 1.6; if (y < 160) f -= 1.6; const q0 = Math.floor((y - 158) / 7), u0 = u + (q0 & 1) * 17 + 400, lu = u0 % 34; if ((y - 158) % 7 === 6 && h(Math.floor(u0 / 11), q0, 18) > 0.25) f -= 1.5; else if ((y - 158) % 7 === 0) f += 0.6; if (lu < 1.1) f -= 1.5; f += (h(Math.floor(u0 / 34), q0, 19) - 0.5) * 1.3; const d = Math.abs(u); if (d < 26) f += 0.9 * (1 - d / 26); return g_t(G_TOBA, f, x, y); }   // el suelo, gastado en el centro
      if (izq || der) { const q = izq ? x : 319 - x, z = 1 + (44 - q) / 60; let f = 3.6 + (g_n(q / 9, y / 16, izq ? 7 : 8) - 0.5) * 2 + g_pico(q * 1.6, y / z, 9) - (q > 40 ? 1.8 : 0) + (q < 12 ? -0.8 : 0); return g_t(G_TOBA, f, x, y); }
      if (y <= 26 && (y < 26 * x / 44 || x >= 44) && (x <= 276 || y < 26 * (319 - x) / 43)) { const f = 2.7 + (g_n(x / 24, y / 5, 11) - 0.5) * 1.8 + g_pico(x * 0.9, y * 1.7, 12) * 0.8 - (y > 23 ? 1.3 : 0); return g_t(G_TOBA, f, x, y); }
      return g_t(G_TOBA, g_toba(x, y, 13) - (y < 34 ? (34 - y) * 0.16 : 0) - (y > 150 ? 0.7 : 0) - (x < 50 ? 0.8 : x > 270 ? 0.8 : 0), x, y); });
    // dos hiladas talladas a pico: la moldura de arriba y el zócalo
    for (let x = 45; x < 276; x++) { const z = ((x + 400) % 10 < 5 ? (x + 400) % 5 : 4 - (x + 400) % 5); R.pset(x, 44, G_TOBA[2]); R.pset(x, 45 + z, G_TOBA[7]); R.pset(x, 46 + z, G_TOBA[1]); R.pset(x, 52, g_t(G_TOBA, 6.5, x, 52)); R.pset(x, 53, G_TOBA[2]); if (Math.abs(x - 160) > 44) { R.pset(x, 146, g_t(G_TOBA, 6.8, x, 146)); R.pset(x, 147, G_TOBA[2]); } }
    // el arco: tres molduras escalonadas, clave con una roseta de seis pétalos y las jambas con muescas
    g_campo(R, 110, 60, 210, 158, (x, y) => { if (g_boca(x, y, 1)) return null; for (const [m, f] of [[4, 7.2], [5, 1.2], [8, 5.6], [9, 0.8], [13, 6.4], [14, 1]]) if (g_boca(x, y, m)) { const s = m === 13 ? ((Math.floor((Math.abs(y < 108 ? Math.atan2(y - 108, x - 160) * 30 : y)) / 5) & 1) ? 0.9 : -0.6) : 0; return g_t(G_TOBA, f + s + (g_n(x / 4, y / 4, 14) - 0.5) * 0.9 + (m < 9 && x > 160 ? -0.4 : 0.2), x, y); } return null; });
    g_campo(R, 150, 58, 170, 79, (x, y) => { const d = Math.hypot(x - 160, y - 68), a = Math.atan2(y - 68, x - 160); return d > 10 ? null : d > 9 ? G_K : d > 8 ? G_TOBA[7] : d < 7.4 * Math.abs(Math.cos(a * 3)) + 0.6 ? g_t(G_TOBA, 7 - (y - 62) * 0.12, x, y) : G_TOBA[2]; });
    // hornacinas, la escalera de la izquierda (de donde viene Atom), grietas, trastos en el suelo
    g_nicho(R, 66, 126, 8, 22, 4); g_nicho(R, 254, 126, 8, 22, 5); g_tinaja(R, 254, 125, 5, 13, { l: -1 }); g_tinaja(R, 63, 125, 3, 9, { l: 1 }); R.rect(68, 122, 72, 125, G_K); R.rect(69, 123, 71, 124, G_BARRO[5]);
    g_campo(R, 3, 48, 32, 172, (x, y) => { const dy = (32 - x) * 0.45, y1 = 158 + dy * 0.8; if (y > y1) return null; const top = 62 - dy * 0.9 + ((x - 18) / 14) ** 2 * 7; if (y < top) return null; if (y < top + 2 || x < 5 || x > 30) return G_K; const q = (170 - y) / 100, e = Math.floor(q * 9), v = q * 9 - e, m = 3 + e * 0.9; if (x < 5 + m || x > 30 - m * 0.7 || e > 6) return g_t(G_TOBA, 2.9 - e * 0.2 + (g_n(x / 4, y / 6, 17) - 0.5) * 1.4, x, y); return g_t(G_TOBA, 5.8 - e * 0.5 + (v > 0.72 ? 1.5 : v < 0.12 ? -2 : -1) + (g_n(x / 5, y / 3, 17) - 0.5), x, y); });
    for (const [x0, y0, n, s] of [[214, 56, 34, 1], [98, 54, 22, 2], [262, 60, 40, 3]]) { let x = x0; for (let i = 0; i < n; i++) { x += h(i, s) > 0.6 ? (h(i, s, 2) > 0.5 ? 1 : -1) : 0; R.pset(x, y0 + i, G_TOBA[1]); R.pset(x + 1, y0 + i, G_TOBA[7]); } }
    g_tinaja(R, 288, 170, 12, 32, { l: -1, tapa: true }); g_tinaja(R, 268, 164, 7, 18, { l: -1 }); g_cesto(R, 306, 176, 10, 10, '#c8a050');
    for (const [x, y, r] of [[212, 164, 3], [220, 167, 2], [206, 169, 1.6], [100, 163, 2.4], [226, 162, 2], [52, 172, 3.2], [58, 175, 2]]) { R.disco(x, y, r + 0.8, G_K); R.disco(x, y - 0.4, r, (X, Y) => g_t(G_TOBA, 5.6 - (X - x + Y - y) / r * 1.3, X, Y)); }
    R.disco(228, 171, 7, G_K); for (let k = 0; k < 90; k++) { const a = k / 90 * Math.PI * 2 * 3, r = 2.5 + k / 90 * 4; R.pset(228 + Math.cos(a) * r, 171 + Math.sin(a) * r * 0.5 - (1 - k / 90) * 1.4, k % 4 < 2 ? G_MADERA[6] : G_MADERA[4]); }   // un rollo de cuerda
    for (const cx of [84, 236]) g_campo(R, cx - 14, 26, cx + 14, 76, (x, y) => (Math.hypot((x - cx) / (7 + (g_n(x / 4, y / 5, 88) - 0.5) * 6), (y - 66) / 26) < 0.55 + g_b(x, y) * 0.45 ? g_mul(R.pget(x, y), 0.76, 0.72, 0.74) : null));   // hollín
  } }); }

function g_pasilloCerca(R, t, o) {
  const V = g_vPasilloC(R), c = g_lim(o.cierre ?? 1), dentro = o.dentro ?? 1, golpe = g_lim(o.golpe ?? 0), px = 160 + (1 - c) * 92, r = 50, ang = -(1 - c) * 92 / r * -1, g = (k) => g_temblor(t, k);
  g_alumbra(R, V, [g(1), g(2), dentro * (1 - c) * 0.9 * g(3), 0.6 * g(4)]);
  // lo que se ve por la boca: el pasillo iluminado de dentro, con una hornacina, y la piedra que lo tapa
  const sala = (x, y) => { const p = (y - 146) / 12; let f = y > 146 ? 5.4 - p + (g_n(x / 8, y / 1.5, 21) - 0.5) * 2 : g_toba(x, y, 22) - (y < 96 ? (96 - y) * 0.12 : 0) + (y > 143 ? -1 : 0); if (g_enArco(x, y, 146, 146, 13, 40)) f = 1.6 + (x - 146) * 0.05 + (y - 106) * 0.03; else if (g_enArco(x, y, 146, 146, 15, 42)) f = 7; return g_mul(g_t(G_TOBA, f, x, y), 0.5 + 0.56 * dentro, 0.42 + 0.52 * dentro, 0.44 + 0.4 * dentro); };
  if (c < 0.995) { g_campo(R, 125, 84, 195, 158, (x, y) => (g_boca(x, y) ? sala(x, y) : null)); R.recorte([127, 86, 193, 157]); if (dentro > 0.05) { g_farolito(R, 176, 88, t, 2, 7, dentro); } g_conLuz(R, V, [130, 112, 160, 147], () => { g_figurita(R, 142, 143, t, 3, { dir: 1 }); g_figurita(R, 151, 144, t + 2, 1, { dir: -1 }); }, 0.6); R.recorte(null); }
  g_piedra(R, V, px, 122, r, ang, { l: [-0.15, -0.95], agujero: 7, dentro: g_boca, luz: 0.1, hueco: (x, y, d) => { const pasa = 0.75 + 0.25 * Math.sin(t * 0.9) * Math.sin(t * 2.3), rr = Math.hypot(x - px - 1.5, y - 123) / 7; return u_mezcla(rr > 0.72 ? hex('#7a4a2c') : hex('#ffd07a'), hex('#fff2c4'), rr > 0.72 ? 0.15 : g_lim((0.6 - rr) * 1.3) * pasa); } });
  // la sombra del arco sobre la piedra, y el resplandor de dentro que se cuela por las rendijas y por el agujero
  g_campo(R, 125, 84, 195, 158, (x, y) => { if (!g_boca(x, y)) return null; if (!g_boca(x - 4, y - 5)) g_osc(R, x, y, 0.55); else if (!g_boca(x - 7, y - 8) && g_b(x, y) < 0.5) g_osc(R, x, y, 0.72); if (!g_boca(x + 1, y) || !g_boca(x - 1, y)) { const q = h(x > 160 ? 1 : 0, y >> 2, 3); if (c > 0.97 && q > 0.45 && y > 92) R.pset(x, y, u_mezcla(R.pget(x, y), hex('#ffb850'), 0.55 * dentro * g(3))); } if (y >= 157) R.pset(x, y, G_K); return null; });
  g_campo(R, 125, 84, 195, 158, (x, y) => (!g_boca(x, y) && g_boca(x, y, 1) ? G_K : null));
  if (dentro > 0.05) { g_halo(R, Math.round(px), 122, 17, 0.55 * dentro * g(3)); for (let k = 0; k < 12; k++) { const u = (t * 0.16 + k / 12) % 1; if (c > 0.9) R.pset(Math.round(px - 3 - u * 30 + Math.sin(t + k * 2) * 2), Math.round(122 + u * 22 + Math.sin(k * 4) * (3 + u * 8)), k % 3 ? hex('#ffd890') : hex('#d8a868')); } }
  g_antorchaPared(R, 84, 84, t, 1, 1, 1.9); g_antorchaPared(R, 236, 84, t, 4, 1, 1.9); g_lamparita(R, 70, 121, t, 0, 7);
  // polvo que flota y, con los nudillos, el que cae del arco y unas rayitas en el punto que toca
  for (let k = 0; k < 14; k++) { const u = (t * 0.05 + h(k, 1, 40)) % 1; if (Math.sin(t * 1.1 + k * 2) > -0.2) R.pset(Math.round(48 + h(k, 2, 40) * 224 + Math.sin(t * 0.5 + k) * 6), Math.round(150 - u * 110), G_TOBA[6]); }
  const toque = o.toque ?? [131, 152];
  if (golpe > 0 && golpe < 1) { const q = golpe; for (let k = 0; k < 26; k++) { const v = q * (0.7 + h(k, 5) * 0.9) - h(k, 6) * 0.15; if (v < 0 || v > 1) continue; const X = Math.round(126 + h(k, 7) * 68 + Math.sin(k + v * 3)), Y = Math.round(88 + v * v * 70); R.pset(X, Y, G_TOBA[7]); if (k % 3 === 0) R.pset(X + 1, Y, G_TOBA[5]); }
    const s = Math.max(0, 1 - q * 2.4); if (s > 0) for (const a of [-2.5, -2.0, -1.45, -0.9]) { const r0 = 5 + q * 14; R.linea(toque[0] + 3 + Math.cos(a) * r0, toque[1] + Math.sin(a) * r0, toque[0] + 3 + Math.cos(a) * (r0 + 5), toque[1] + Math.sin(a) * (r0 + 5), G_BL); }
    g_polvo(R, toque[0] + 3, toque[1] + 2, g_lim(q * 1.3), 9, 8, 3); }
  return { suelo: 168, libre: [44, 130], libreDcha: [196, 262], boca: [126, 84, 194, 158], piedra: { x: px, y: 122, r, angulo: ang, agujero: [px, 122, 7] }, toque, antorchas: [[84, 80], [236, 80]], escalera: [4, 60, 31, 168] };
}

// cielo tramado con nubes de tres tonos a varias velocidades: cols de arriba abajo, y0–y1; o.nubes = [[y, alto, v, tono…]]
const g_tiraNubes = (R, clave, a, pal3, dens, k) => g_una(clave, () => { const W = 640, B = new Uint32Array(W * a); for (let y = 0; y < a; y++) for (let x = 0; x < W; x++) { const wr = (sx, sy, q) => { const u = x / sx, n = W / sx, m = Math.min(1, (n - u) / 3); return lerp(g_n(u - n + 40, y / sy, q), g_n(u + 40, y / sy, q), u > n - 3 ? m : 1); }; const v = y / (a - 1), s = wr(40, 7, k) * 0.62 + wr(13, 3.2, k + 1) * 0.3 + wr(5, 2, k + 2) * 0.12 - Math.abs(v - 0.62) * 0.5; if (s > dens) { const e = (s - dens) * 7 + (0.55 - v) * 2.1 + (g_b(x, y) - 0.5) * 0.7; B[y * W + x] = pal3[e > 0.9 ? 2 : e > 0.1 ? 1 : 0]; } } return { B, W, a }; });

const g_ponNubes = (R, N, y0, dx, deja) => { dx = ((Math.floor(dx) % N.W) + N.W) % N.W; for (let y = 0; y < N.a; y++) for (let x = 0; x < 320; x++) { const c = N.B[y * N.W + (x + dx) % N.W]; if (c && (!deja || deja(x, y0 + y))) R.pset(x, y0 + y, c); } };

// un pájaro pequeño que aletea
const g_ave = (R, x, y, t, c, k = 0) => { const a = Math.floor(t * 6 + k) % 3; R.pset(x, y, c); R.pset(x - 1, y - (a === 0 ? 1 : 0), c); R.pset(x + 1, y - (a === 0 ? 1 : 0), c); R.pset(x - 2, y - (a === 0 ? 1 : a === 1 ? 0 : -1), c); R.pset(x + 2, y - (a === 0 ? 1 : a === 1 ? 0 : -1), c); };

// chimenea de hadas (cono de toba con su sombrero de basalto) en la lejanía
function g_hada(R, x, base, hw, a, r, k = 0, luz = 1) { for (let j = 0; j <= a; j++) { const v = j / a, w = v < 0.2 ? hw * (0.55 - Math.abs(v - 0.12) * 1.5) : hw * (0.28 + (v - 0.2) * 0.85); for (let i = -Math.ceil(w); i <= w; i++) R.pset(x + i, base - a + j, g_t(r, (v < 0.2 ? 0.6 : 2.4) - i / (w + 0.5) * 1.1 * luz + (g_n((x + i) / 2, j / 4, k) - 0.5), x + i, base - a + j)); } }

// burro y cabra del establo, con la luz de la sala
function g_burro(R, x, y, t) { const a = hex('#9a8c90'), s = hex('#6c6066'), l = hex('#cabcb8'), b = Math.sin(t * 0.8) > 0.4 ? 2 : 0; for (const [i, d] of [[1, 0], [4, 1], [15, 0], [18, 1]]) { R.rect(x + i, y - 9, x + i + 1, y, d ? s : a); R.pset(x + i, y, G_K); R.pset(x + i + 1, y, G_K); } R.rect(x, y - 17, x + 20, y - 8, a); R.rect(x + 1, y - 18, x + 18, y - 18, l); R.rect(x + 2, y - 9, x + 18, y - 8, l); R.rect(x + 3, y - 18, x + 14, y - 13, hex('#a8443a')); for (let i = 3; i < 15; i += 3) R.rect(x + i, y - 18, x + i, y - 13, hex('#e0b050')); for (let j = 0; j < 7; j++) R.rect(x + 18 + (j >> 1), y - 17 - j + b, x + 23 + (j >> 1), y - 16 - j + b, a); R.rect(x + 20, y - 25 + b, x + 27, y - 20 + b, a); R.rect(x + 26, y - 23 + b, x + 30, y - 19 + b, l); R.rect(x + 21, y - 30 + b, x + 22, y - 25 + b, s); const o = Math.sin(t * 2.7) > 0.8 ? 1 : 0; R.rect(x + 24 + o, y - 30 + b, x + 25 + o, y - 25 + b, a); R.pset(x + 25, y - 23 + b, G_K); R.pset(x + 29, y - 21 + b, s); for (let j = 0; j < 8; j++) R.rect(x + 17 + (j >> 1), y - 19 - j + b, x + 18 + (j >> 1), y - 19 - j + b, s); for (let j = 0; j < 8; j++) R.pset(x - 1 - Math.round(Math.sin(t * 2 + j * 0.3) * j * 0.25), y - 15 + j, j > 5 ? G_K : s); }

function g_cabra(R, x, y, t, d = 1, c = '#e8dcc8') { const a = hex(c), s = g_mul(a, 0.72, 0.68, 0.66), X = (i) => x + i * d, q = (i0, y0, i1, y1, col) => R.rect(Math.min(X(i0), X(i1)), y0, Math.max(X(i0), X(i1)), y1, col), m = Math.sin(t * 1.1 + x) > 0.2 ? 3 : 0; for (const i of [0, 3, 8, 11]) { q(i, y - 5, i, y, i % 3 ? s : a); R.pset(X(i), y, G_K); } q(-1, y - 11, 12, y - 5, a); q(0, y - 5, 11, y - 5, s); q(2, y - 11, 6, y - 9, s); q(-2, y - 13 + (Math.floor(t * 5) % 3 === 0 ? 1 : 0), -1, y - 11, a); q(11, y - 14 + m, 13, y - 8 + m, a); q(12, y - 16 + m, 17, y - 12 + m, a); q(16, y - 13 + m, 18, y - 11 + m, s); q(12, y - 19 + m, 13, y - 16 + m, hex('#6a5a50')); q(11, y - 20 + m, 11, y - 18 + m, hex('#6a5a50')); R.pset(X(15), y - 14 + m, G_K); q(15, y - 11 + m, 16, y - 9 + m, a); }

// cubo de madera con aros, a escala s
function g_cubo(R, x, y, s, lleno = 1) { const w = Math.max(1, Math.round(6 * s)), a = Math.max(2, Math.round(10 * s)); if (s > 0.35) for (let i = -w; i <= w; i++) R.pset(x + i, y - Math.round(Math.sqrt(1 - (i / (w + 0.3)) ** 2) * 7 * s), hex('#8a8490')); for (let j = 0; j <= a; j++) { const e = w - Math.round(j / a * w * 0.28); for (let i = -e; i <= e; i++) R.pset(x + i, y + j, s > 0.3 && (Math.abs(i) === e || j === a) ? G_K : j === Math.round(a * 0.25) || j === Math.round(a * 0.78) ? hex('#a8a2ac') : g_t(G_MADERA, 4.6 - i / (e + 0.1) * 1.3 - (s > 0.4 && (i + 30) % 4 === 0 ? 1.3 : 0), x + i, y + j, 0.3)); } if (lleno && s > 0.3) { R.rect(x - w + 1, y, x + w - 1, y + Math.round(s), hex('#5a9ac8')); R.rect(x - w + 2, y, x, y, hex('#c8ecff')); } }

const G_SALAS = [{ x0: 20, x1: 138, y0: 40, suelo: 88, boca: 66, lado: -1 }, { x0: 172 + 12, x1: 300, y0: 54, suelo: 104, boca: 80, lado: 1 }, { x0: 38, x1: 138, y0: 104, suelo: 154, boca: 130, lado: -1 }, { x0: 184, x1: 278, y0: 118, suelo: 162, boca: 140, lado: 1 }];

function g_vPozo(R) { return g_vista(R, 'pozo', {
  amb: [0.42, 0.36, 0.48], calida: [0.70, 0.60, 0.38], fria: [0.10, 0.34, 0.56], base: (x, y, s) => (s === 1 ? 0.40 + Math.max(0, 40 - y) * 0.012 : 0.12 + (y < 40 ? (40 - y) / 40 * 0.5 : 0)),
  frio: (x, y, s) => (x >= 149 && x <= 171 && s !== 1 ? 1 - Math.max(0, y - 30) / 190 : 0),
  frias: G_SALAS.map((s) => ({ x: s.lado < 0 ? 146 : 174, y: s.suelo - 11, r: 40, f: 0.55 })),
  luces: [{ x: 46, y: 80, r: 72, f: 1 }, { x: 100, y: 64, r: 62, f: 0.8 }, { x: 236, y: 74, r: 84, f: 1.05 }, { x: 88, y: 122, r: 74, f: 1 }, { x: 236, y: 134, r: 70, f: 1 }],
  pinta(S, FIJO) { S.fill(1); g_cava(S, 0, 0, 319, 25, null, 2); for (let x = 0; x < 320; x++) for (let y = 0; y < 26; y++) FIJO[y * 320 + x] = y < 25 ? 1 : 0;
    g_cava(S, 150, 20, 170, 171, (x, y) => x > 150 + (g_n(1, y / 6, 3) - 0.5) * 2.4 && x < 170 + (g_n(2, y / 6, 4) - 0.5) * 2.4 && y >= 26);
    for (const [k, s] of G_SALAS.entries()) { const cx = (s.x0 + s.x1) / 2, hw = (s.x1 - s.x0) / 2; g_cava(S, s.x0, s.y0 - 2, s.x1, s.suelo + 2, (x, y) => y > s.y0 + Math.abs((x - cx) / hw) ** 3.2 * 20 + (g_n(x / 8, k, 6) - 0.5) * 3); g_cava(S, Math.min(s.lado < 0 ? s.x1 : 168, 180), s.boca, s.lado < 0 ? 152 : s.x0, s.suelo + 2, (x, y) => y > s.boca + (g_n(x / 5, k, 7) - 0.5) * 3); }
    for (let i = 0; i < 7; i++) { g_cava(S, 6 + i * 4, 0, 10 + i * 4 + 3, 90 + i * 9.4, (x, y) => y > 58 + i * 9.4 + (i === 0 ? 0 : 0) && y <= 90 + i * 9.4 && x < 40); g_cava(S, 300 - i * 4, 0, 306 - i * 4, 106 + i * 9, (x, y) => y > 74 + i * 9 && y <= 106 + i * 9 && x > 276); }   // las escaleras de los lados
    g_cava(S, 8, 24, 17, 90);                                                    // la bajada desde la calle
    g_cava(S, 296, 72, 308, 106); g_cava(S, 46, 26, 51, 56);                     // rellano y chimenea de la cocina
    g_corte(R, S, { k: 5, piso: 7 });
    for (let y = 28; y < 88; y += 5) { R.rect(9, y, 16, y, G_MADERA[5]); R.rect(9, y + 1, 16, y + 1, G_K); } for (const x of [9, 16]) R.rect(x, 24, x, 87, G_MADERA[3]);
    // la hierba y la calle: terrones, matas y el brocal del pozo con su torno
    for (let x = 0; x < 320; x++) { if (S[27 * 320 + x] !== 1) continue; const e = h(x, 1, 7); R.pset(x, 26, e > 0.6 ? hex('#a8b858') : hex('#7e9a48')); R.pset(x, 27, e > 0.5 ? hex('#5a7a3a') : hex('#8a6a44')); R.pset(x, 28, hex('#5a4030')); }
    // las paredes del pozo: piedra tallada con huecos para trepar y musgo abajo
    g_campo(R, 148, 26, 172, 170, (x, y) => { if (S[y * 320 + x] !== 0 || x < 150 || x > 170) return null; const u = (x - 160) / 10; let f = 4.2 - u * u * 2.4 + (g_n(x / 3, y / 5, 8) - 0.5) * 1.8 + ((y + Math.round(u * u * 3)) % 9 === 0 ? -1.3 : (y + Math.round(u * u * 3)) % 9 === 1 ? 0.7 : 0); if (Math.abs(x - 160) < 2 && y % 12 < 3) f = 0.8; if (y > 136 && g_n(x / 3, y / 4, 9) > 0.62) return g_t(g_pal('243a30 3a5a40 5a7e4e 86a868'), f * 0.55, x, y); return g_t(G_TOBA, f, x, y); });
    const s0 = G_SALAS[0], s1 = G_SALAS[1], s2 = G_SALAS[2], s3 = G_SALAS[3];
    // sala 1 · la cocina: hogar con campana, estante, mesa baja con pan, ristras, tinajas y el arco del fondo
    g_campo(R, 34, 50, 62, 82, (x, y) => { const d = Math.abs(x - 48); if (y < 66) return d < 5 + (y - 50) * 0.55 ? (d > 3.6 + (y - 50) * 0.55 ? G_K : g_t(G_TOBA, 6 - (x - 48) * 0.1 - (y > 63 ? 2 : 0), x, y)) : null; return d < 13 ? (d > 11.5 ? G_K : d > 8 ? g_t(G_TOBA, 5.6 - (y % 6 === 0 ? 1.6 : 0), x, y) : g_t(G_TOBA, 0.4 + (y - 66) * 0.05, x, y)) : null; });
    g_estante(R, 68, 98, 62, 9); g_fondoArco(R, 114, 81, 9, 24, 3); R.rect(76, 77, 98, 78, G_MADERA[5]); R.rect(76, 79, 98, 79, G_K); R.rect(78, 80, 79, 85, G_MADERA[2]); R.rect(95, 80, 96, 85, G_MADERA[2]); for (const x of [80, 86]) { R.rect(x, 74, x + 4, 76, hex('#d89a50')); R.rect(x, 74, x + 3, 74, hex('#f4cc88')); } g_tinaja(R, 93, 76, 2, 6); g_tinaja(R, 28, 87, 6, 16, { l: 1 }); g_cesto(R, 66, 87, 5, 6, '#8aa848');
    for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) R.rect(72 + i * 7 - (j % 2), 46 + j + Math.abs(i - 1.5), 73 + i * 7, 46 + j + Math.abs(i - 1.5), i % 2 ? G_LANA[4][3 - (j % 2)] : G_LANA[0][3 - (j % 2)]);
    // sala 2 · el telar: alfombras en la pared, telar de madera, lanas, arco
    R.rect(200, 65, 224, 66, G_MADERA[3]); g_campo(R, 202, 67, 222, 92, (x, y) => g_kilim(x - 202, y - 67, 20, 25, 3)); g_fondoArco(R, 281, 97, 10, 27, 4);
    for (const x of [234, 262]) { R.rect(x, 68, x + 2, 101, G_K); R.rect(x, 68, x + 1, 101, G_MADERA[5]); } for (const y of [69, 96]) { R.rect(232, y, 266, y + 2, G_K); R.rect(232, y, 266, y + 1, G_MADERA[4]); } g_campo(R, 238, 72, 260, 95, (x, y) => (y > 82 ? g_kilim(x - 238, y - 70, 22, 25, 1) : (x & 1) ? G_LANA[4][3] : G_LANA[4][0]));
    for (const [x, k] of [[212, 0], [218, 2], [225, 3]]) { R.disco(x, 100, 3.4, G_K); R.disco(x, 100, 2.6, (X, Y) => G_LANA[k][(X + Y) % 3 ? 3 : 1]); } g_tinaja(R, 192, 103, 5, 14, { l: 1 });
    // sala 3 · el establo: pesebres tallados, paja, yugo, abrevadero
    for (let i = 0; i < 3; i++) { const x = 52 + i * 24; g_nicho(R, x, 140, 8, 14, 20 + i); R.rect(x - 9, 140, x + 9, 144, G_K); for (let q = x - 8; q <= x + 8; q++) for (let j = 0; j < 3; j++) R.pset(q, 141 + j, g_t(G_TOBA, 6 - j * 1.2, q, 141 + j)); for (let q = -6; q <= 6; q++) R.linea(x + q, 139, x + q + (h(q, i) - 0.5) * 4, 137 - h(q, i, 2) * 3, h(q, i, 3) > 0.5 ? hex('#e8c868') : hex('#b88e3c')); }
    g_campo(R, 40, 140, 58, 153, (x, y) => (y > 153 - 12 * Math.sqrt(Math.max(0, 1 - ((x - 46) / 12) ** 2)) ? (h(x, y, 31) > 0.65 ? hex('#f0d888') : h(x, y >> 1, 32) > 0.4 ? hex('#cca048') : hex('#94702c')) : null));
    // sala 4 · el dormitorio: dos literas talladas con mantas y la cuna
    for (const [cx, b, k] of [[212, 156, 0], [252, 156, 1]]) { g_nicho(R, cx, b, 17, 26, 40 + k); g_campo(R, cx - 16, b - 7, cx + 16, b, (x, y) => (y < b - 5 && x < cx - 8 ? g_t(G_LANA[4], 3.6 - (y - b + 7) * 0.5, x, y) : y < b - 7 + Math.abs(x - cx) * 0.06 ? null : g_kilim(x - cx + 16, y - b + 12, 33, 20, k ? 3 : 1))); }
    R.rect(272, 124, 273, 161, G_MADERA[3]);
  } }); }

// el camino del aire: baja por el pozo y entra en la sala k; u 0–1 → [x, y]
const g_caminoAire = (k, u, s) => { const S = G_SALAS[k], ym = S.suelo - 12 + s * 7, y0 = 22, L1 = ym - y0, L2 = 16, L3 = 82, d = u * (L1 + L2 + L3), sx = s * 6; if (d < L1) return [160 + sx + Math.sin(d * 0.09 + s * 5) * 2, y0 + d]; if (d < L1 + L2) { const q = (d - L1) / L2; return [160 + sx + S.lado * q * 14, ym + Math.sin(q * 3) * 2]; } const q = (d - L1 - L2) / L3; return [160 + S.lado * (14 + q * L3), ym - Math.sin(q * 5 + s) * 7 - q * 12]; };

function g_pozo(R, t, o) {
  const V = g_vPozo(R), aire = g_lim(o.aire ?? 0.7), cubo = g_lim(o.cubo ?? 0.35), g = (k) => g_temblor(t, k), inc = (d, k) => d * aire * (0.5 + 0.35 * Math.sin(t * 2.2 + k));
  g_alumbra(R, V, [g(1), g(2), g(3), g(4), g(5)]);
  // arriba: la llanura de día, con nubes, chimeneas de hadas, el pueblo lejos y el humo de la cocina
  g_campo(R, 0, 0, 319, 25, (x, y) => g_t(g_pal('5a9ed0 78b4dc 9ac8e4 bcdcea dceaea'), y / 25 * 4.6 - 0.2, x, y)); const fuera = (x, y) => y < 25;
  g_ponNubes(R, g_tiraNubes(R, 'nPozo1', 13, [hex('#a8cce0'), hex('#d0e4ee'), hex('#f4f8f6')], 0.42, 3), 1, t * 2.2 + 90, fuera); g_ponNubes(R, g_tiraNubes(R, 'nPozo2', 9, [hex('#b8d4e2'), hex('#dcecf0'), hex('#ffffff')], 0.45, 8), 10, t * 4.4, fuera);
  g_campo(R, 0, 15, 319, 25, (x, y) => (y > 20 - g_n(x / 34, 2, 4) * 5 ? g_t(g_pal('8a8c6a a8a474 c0b484 d4c494'), (y - 15) * 0.32 + (g_n(x / 7, y / 2, 5) - 0.5) * 1.4, x, y) : null));
  for (const [x, w, a, k] of [[34, 4, 11, 1], [43, 3, 8, 2], [206, 4, 12, 3], [215, 3, 9, 4], [224, 3, 7, 5], [262, 3, 8, 6]]) g_hada(R, x, 25, w, a, g_pal('5a4a44 9a7c64 c8a684 e4c8a0 f6e4c4'), k);
  for (const [x, w, a] of [[62, 12, 7], [76, 10, 9], [88, 13, 6], [104, 9, 8], [238, 11, 7], [184, 10, 7]]) { g_campo(R, x, 25 - a, x + w, 25, (X, y) => (y === 25 - a || X === x + w ? G_SILLAR[2] : g_t(G_SILLAR, 5.6 - (X - x) / w * 1.6, X, y))); R.rect(x + 3, 25 - a + 3, x + 4, 25 - a + 4, G_K); R.rect(x + w - 4, 22, x + w - 3, 25, G_SILLAR[1]); }
  g_humo(R, 48, 25, t, { n: 7, alto: 17, inc: 0.5, r2: 2, c: hex('#f0ece4') }); for (let k = 0; k < 4; k++) g_ave(R, Math.round((t * 9 + k * 9) % 380 - 30), Math.round(16 + Math.sin(t + k) * 1.5 + k % 2 * 3), t, hex('#4a5a70'), k);
  // el brocal y el torno, que gira con el cubo
  for (const x of [148, 172]) { R.rect(x - 1, 18, x + 1, 26, G_K); R.rect(x - 1, 19, x, 25, G_MADERA[5]); } R.rect(147, 20, 173, 23, G_K); R.rect(148, 21, 172, 22, G_MADERA[4]); R.rect(154, 20, 166, 24, G_K); for (let i = 0; i < 11; i++) R.rect(155 + i, 21, 155 + i, 23, (i + Math.floor(cubo * 40)) % 3 ? G_MADERA[6] : G_MADERA[3]); { const a = cubo * 40; R.linea(175, 21, 175 + Math.cos(a) * 4, 21 + Math.sin(a) * 4, hex('#4a4450')); R.rect(174 + Math.cos(a) * 4, 20 + Math.sin(a) * 4, 175 + Math.cos(a) * 4, 21 + Math.sin(a) * 4, G_MADERA[6]); }
  for (const [a, b] of [[142, 151], [169, 178]]) g_campo(R, a, 23, b, 28, (x, y) => (x === a || x === b || y === 28 ? G_K : g_t(G_SILLAR, y === 23 ? 7 : 5 - (y === 24 ? 1.8 : 0) - ((x + (y > 24 ? 2 : 0)) % 4 === 0 ? 1.6 : 0), x, y)));
  // el agua del fondo, con sus ondas y el reflejo del cielo
  g_campo(R, 150, 160, 170, 171, (x, y) => { if (V.S[y * 320 + x] !== 0) return null; const w = Math.sin((x - 160) * 0.8 + t * 2.4 + y) + Math.sin((y - 160) * 1.5 - t * 1.7); return g_t(g_pal('16405e 226a90 3a94b8 74c4dc d4f4fc'), 1.5 + w * 0.7 + (Math.abs(x - 160) < 4 && y < 166 ? 1.2 : 0) - (y - 160) * 0.08, x, y); });
  { const cy = Math.round(lerp(156, 36, cubo)), cx = Math.round(160 + Math.sin(t * 1.5) * (1.6 - cubo)); R.linea(160, 24, cx, cy - 4, G_MADERA[6]); g_cubo(R, cx, cy, 0.58, 1); if (cubo > 0.03) for (let k = 0; k < 3; k++) { const u = (t * 0.9 + k / 3) % 1, Y = cy + 8 + u * u * 60; if (Y < 160) R.rect(cx - 1 + k, Y, cx - 1 + k, Y + 1, hex('#a0dcf4')); } if (cubo < 0.06) for (const r of [6 + (t * 4) % 5]) for (let a = 0; a < 6.28; a += 0.3) R.pset(cx + Math.cos(a) * r, 164 + Math.sin(a) * r * 0.3, hex('#c8f0fc')); }
  // la cocina: fuego, olla que cuece, gente del fondo
  g_llama(R, 45, 82, t, 7, inc(-1, 1), 1); g_llama(R, 51, 82, t, 6, inc(-1, 2), 2); g_llama(R, 48, 83, t, 9, inc(-1, 3), 3); R.rect(40, 83, 56, 84, G_MADERA[1]); R.linea(48, 67, 48, 70, G_K); R.rect(43, 70, 53, 71, hex('#4a444e')); R.disco(48, 73, 5, G_K); R.disco(48, 73, 4, (x, y) => (x < 47 && y < 73 ? hex('#8a8490') : hex('#565060'))); g_humo(R, 48, 70, t, { n: 4, alto: 12, r2: 1.2, inc: -0.2 * aire });
  g_conLuz(R, V, [104, 56, 124, 82], () => { R.recorte([106, 58, 122, 80]); g_figurita(R, 112, 78, t, 3, { dir: 1 }); g_figurita(R, 119, 79, t + 1, 0, { dir: -1 }); R.recorte(null); }, 0.55);
  g_lamparita(R, 98, 61, t, inc(-1, 5), 4);
  // el telar: la tela tendida junto a la boca del pozo, que se mueve; la lanzadera; el candil
  R.rect(186, 72, 199, 73, G_MADERA[3]); g_conLuz(R, V, [184, 70, 216, 100], () => g_tela(R, 187, 73, 11, 22, t, 0.25 + aire, G_LANA[1], 1), 0.5); { const x = Math.round(249 + Math.sin(t * 2.4) * 10); R.rect(x - 2, 81, x + 2, 82, G_MADERA[6]); R.rect(238, 83 - (Math.sin(t * 2.4) > 0.9 ? 1 : 0), 260, 83, G_MADERA[5]); }
  g_farolito(R, 236, 56, t, 3, 6); g_conLuz(R, V, [270, 74, 294, 98], () => { R.recorte([273, 74, 289, 96]); g_figurita(R, 281, 95, t, 4, { dir: Math.sin(t * 0.4) > 0 ? 1 : -1, sentada: true }); R.recorte(null); }, 0.55);
  // el establo: el burro come, las cabras menean la cola, el candil
  g_conLuz(R, V, [38, 118, 140, 156], () => { g_burro(R, 78, 153, t); g_cabra(R, 58, 153, t + 1, -1); g_cabra(R, 122, 153, t, 1, '#a87a50'); }, 0.45); g_farolito(R, 88, 105, t, 5, 6);
  // el dormitorio: dos que duermen (la manta sube y baja), la cuna que se mece, el candil
  for (const [cx, k] of [[212, 0], [252, 1]]) { const r = Math.sin(t * 1.3 + k * 2) > 0 ? 1 : 0; g_conLuz(R, V, [cx - 17, 138, cx + 17, 157], () => { R.rect(cx - 13, 146, cx - 8, 149, hex(k ? '#6a4a34' : '#3a2a28')); R.rect(cx - 12, 147, cx - 8, 150, hex('#d8a078')); R.rect(cx - 10, 148, cx - 9, 148, G_K); for (let x = cx - 7; x <= cx + 14; x++) { const e = Math.round(Math.sin((x - cx + 7) / 21 * Math.PI) ** 0.6 * (4 + r)); for (let y = 151 - e; y <= 156; y++) R.pset(x, y, y === 151 - e ? G_LANA[k ? 3 : 1][4] : g_kilim(x - cx + 16, y - 140, 33, 20, k ? 2 : 1)); } }, 0.5); }
  g_farolito(R, 232, 120, t, 7, 4); { const s = Math.sin(t * 1.2) * 3; R.linea(268, 124, 262 + s, 140, G_MADERA[5]); R.linea(276, 124, 272 + s, 140, G_MADERA[5]); g_conLuz(R, V, [256, 136, 282, 150], () => { g_campo(R, 258 + s, 140, 276 + s, 147, (x, y) => (y - 140 > 7 * Math.sqrt(Math.max(0, 1 - ((x - 267 - s) / 9.5) ** 2)) ? null : y < 142 ? G_LANA[4][4] : g_t(G_MADERA, 5 - (y - 142) * 0.4 + ((x - Math.round(s)) % 3 === 0 ? -1 : 0), x, y))); }, 0.5); }
  // EL AIRE: hilos de motas que bajan por el pozo, doblan en cada boca y se rizan dentro de la sala
  const n = Math.round(aire * 44); for (let k = 0; k < n; k++) { const s = h(k, 2, 60) * 2 - 1, u = (t * (0.13 + h(k, 3, 60) * 0.05) + h(k, 4, 60)) % 1; for (let q = 0; q < 12; q++) { const uu = u - q * 0.0062; if (uu < 0) break; const [x, y] = g_caminoAire(k % 4, uu, s), i = Math.round(y) * 320 + Math.round(x); if (V.S[i] !== 0) continue; const c = R.pget(x, y); R.pset(Math.round(x), Math.round(y), u_mezcla(c, hex('#e8f8ff'), (q === 0 ? 1 : 0.85 - q * 0.066) * (u > 0.85 ? (1 - u) / 0.15 : 1))); } }
  if (aire > 0.05) for (let k = 0; k < 4; k++) { const S = G_SALAS[k], u = (t * 0.45 + k * 0.27) % 1, cx = 160 + S.lado * (20 + u * 34), cy = S.suelo - 17 - u * 6, f = Math.sin(u * Math.PI) * aire; for (let a = 0; a < 6; a += 0.13) { const r = 7 - a * 0.95, X = Math.round(cx - S.lado * Math.cos(a + 0.4) * r), Y = Math.round(cy + Math.sin(a + 0.4) * r); if (V.S[Y * 320 + X] === 0) { R.pset(X, Y, u_mezcla(R.pget(X, Y), hex('#f8feff'), 0.95 * f)); if (a < 3.4) R.pset(X, Y + 1, u_mezcla(R.pget(X, Y + 1), hex('#a8d8f0'), 0.7 * f)); } } }
  const salas = G_SALAS.map((s) => ({ x0: s.x0, x1: s.x1, techo: s.y0, suelo: s.suelo, boca: [s.lado < 0 ? 138 : 170, s.boca, s.lado < 0 ? 150 : 184, s.suelo] }));
  return { suelo: 26, sueloB: 88, sueloC: 104, sueloD: 154, sueloE: 162, libre: [180, 270], pozo: [150, 26, 170, 160], agua: 160, salas, cubo: [160, lerp(156, 36, cubo)], caminoAire: g_caminoAire };
}

const G_BOCA = { cx: 160, base: 148, hw: 42, a: 104, vx: 163, vy: 68 };

const g_enBoca = (x, y, m = 0) => g_enArco(x, y, G_BOCA.cx, G_BOCA.base, G_BOCA.hw + m, G_BOCA.a + m, 34 + m);

function g_vPozoC(R) { return g_vista(R, 'pozoC', {
  amb: [0.40, 0.35, 0.47], calida: [0.74, 0.62, 0.40], fria: [0.12, 0.40, 0.62], base: (x, y) => 0.10 + (y > 150 ? 0.05 : 0),
  frio: (x, y) => { if (g_enBoca(x, y)) { const d = Math.hypot(x - G_BOCA.vx, y - G_BOCA.vy); return g_lim(1.15 - d / 78, 0, 1); } if (y > 150) return 0.75 * Math.max(0, 1 - Math.hypot((x - 160) / 74, (y - 158) / 20)); const d = Math.max(0, Math.hypot((x - 160) / 1, (y - 104) / 1.2) - 42); return Math.max(0, 0.4 - d / 46); },
  luces: [{ x: 60, y: 92, r: 124, f: 1.1, libre: true }, { x: 262, y: 104, r: 110, f: 1, libre: true }],
  pinta(S, FIJO) {
    g_campo(R, 0, 0, 319, 179, (x, y) => {
      if (y > 150) { const p = (y - 146) / 34, u = (x - 160) / (0.55 + p * 0.7); let f = 5 + (g_n(u / 16, y / 2.4, 71) - 0.5) * 2.4 + (g_n(u / 5, y / 1.3, 72) - 0.5) * 1.4 - (y < 153 ? 1.7 : 0); if (((Math.floor(u / 26) * 26 - Math.round(u)) === 0 && h(y, Math.floor(u / 26), 4) > 0.3) || (y === 160 || y === 172) && h(x >> 2, y, 5) > 0.25) f -= 1.4; return g_t(G_TOBA, f, x, y); }
      const techo = 20 + Math.abs((x - 160) / 160) ** 2.4 * 13; if (y < techo) return y > techo - 1.4 ? G_K : g_t(G_TOBA, 2.2 + (g_n(x / 22, y / 7, 73) - 0.5) * 1.6 + g_pico(x, y * 1.4, 74) * 0.7 - (x > 262 ? 0.2 : 0), x, y);
      const calma = x > 262 && y < 56 ? 0.45 : 1; return g_t(G_TOBA, 4.4 + (g_toba(x, y, 75) - 4.6) * calma - Math.max(0, 12 - (y - techo)) * 0.16 - (y > 143 ? 0.8 : 0), x, y); });
    // el tubo del pozo hacia arriba: hiladas y huellas de manos que se juntan en el redondel de cielo
    g_campo(R, 116, 42, 204, 148, (x, y) => { if (!g_enBoca(x, y)) return null; const dx = x - G_BOCA.vx, dy = (y - G_BOCA.vy) * 0.92, d = Math.hypot(dx, dy); if (d < 11) { FIJO[y * 320 + x] = 1; return hex('#bfe6f8'); } const z = 620 / d, r = Math.floor(z / 5), v = z / 5 - r, a = Math.atan2(dy, dx) / (Math.PI * 2) * 12 + (r & 1) * 0.5, ca = Math.floor(a + 24), va = a + 24 - ca; let f = 4.8 + (h(ca % 12, r, 76) - 0.5) * 1.7 + (g_n(a * 3 + 40, z / 1.6, 77) - 0.5) * 1.8 - (v < 0.14 ? 1.6 : v < 0.26 ? -0.8 : 0) - (va < 0.05 * Math.max(1, 26 / d) ? 1.3 : 0) + (dx < 0 ? 0.4 : -0.5); if (d < 14) f = 7.4; const hu = Math.abs(Math.atan2(dy, dx) - 1.2) * d; if ((hu < d * 0.10 || Math.abs(Math.atan2(dy, dx) - 1.95) * d < d * 0.10) && v > 0.42 && v < 0.75) f = 0.7; return g_t(G_TOBA, f, x, y); });
    // el marco del arco, el pretil gastado por las cuerdas y su sombra
    g_campo(R, 104, 32, 216, 148, (x, y) => { if (g_enBoca(x, y)) return null; for (const [m, f] of [[1, -1], [3, 7.4], [4, 1.4], [8, 5.6], [9, 1.2]]) if (g_enBoca(x, y, m)) return f < 0 ? G_K : g_t(G_TOBA, f + (m === 8 && ((Math.floor((y < 78 ? Math.atan2(y - 78, x - 160) * 40 : y) / 7)) & 1) ? 0.7 : -0.2) + (g_n(x / 4, y / 4, 78) - 0.5), x, y); return null; });
    g_campo(R, 106, 137, 214, 158, (x, y) => { if (y < 144) { const c = [140, 163, 184].some((c0) => Math.abs(x - c0) < 3 && y < 141 + (Math.abs(x - c0) < 2 ? 1 : 0)); if (y < 138 + (h(x >> 3, 2, 79) > 0.6 ? 1 : 0)) return null; return c ? G_TOBA[2] : g_t(G_TOBA, 7 - (y - 138) * 0.25 + (g_n(x / 6, y / 2, 80) - 0.5) * 1.3, x, y); } return y === 144 ? G_TOBA[1] : y === 158 || x === 106 || x === 214 ? G_K : g_t(G_TOBA, 4.4 + (g_n(x / 9, y / 4, 81) - 0.5) * 1.8 + g_pico(x, y, 82) - (y > 154 ? 1.2 : 0) + (Math.abs(((x - 106) % 18) - 9) + Math.abs(y - 151) * 1.5 < 5.5 ? 1.5 : Math.abs(((x - 106) % 18) - 9) + Math.abs(y - 151) * 1.5 < 7 ? -1.4 : 0), x, y); });
    // a la izquierda: hornacina con la lámpara, estante, banco tallado con la jarra y los cuencos
    // en la pared de la izquierda: ristras de pimientos y ajos, un cedazo y una hoz colgados de una vara
    R.rect(12, 44, 74, 45, G_MADERA[3]); R.rect(12, 44, 74, 44, G_MADERA[5]); for (const [x, n, k] of [[18, 9, 0], [25, 7, 4], [32, 10, 2], [66, 8, 4], [72, 6, 0]]) for (let j = 0; j < n; j++) { R.rect(x - (j % 2), 47 + j * 2, x + 1 - (j % 2) + 1, 48 + j * 2, G_LANA[k][3 - (j % 2)]); R.pset(x - (j % 2), 47 + j * 2, G_LANA[k][4]); } R.disco(49, 55, 8, G_K); R.disco(49, 55, 7, G_MADERA[5]); R.disco(49, 55, 5.4, (x, y) => (x % 2 || y % 2 ? G_LANA[4][2] : G_MADERA[1]));
    g_nicho(R, 58, 100, 9, 26, 5); g_estante(R, 16, 44, 78, 12); g_estante(R, 72, 100, 66, 15);
    g_campo(R, 8, 134, 94, 160, (x, y) => (y === 160 || x === 94 || x === 8 ? G_K : y < 138 ? g_t(G_TOBA, 7.2 - (y - 134) * 0.3 + (g_n(x / 5, y / 2, 83) - 0.5), x, y) : y === 138 ? G_TOBA[1] : g_t(G_TOBA, g_toba(x, y, 84) - 0.5 - (y > 156 ? 1 : 0), x, y)));
    g_tinaja(R, 28, 134, 10, 26, { l: 1, tapa: true }); g_tinaja(R, 48, 134, 7, 17, { l: 1 }); for (const [x, k] of [[63, 1], [72, 3]]) { R.rect(x - 4, 130, x + 4, 130, G_LANA[k][4]); R.rect(x - 4, 131, x + 4, 132, G_LANA[k][2]); R.rect(x - 2, 133, x + 2, 134, G_K); } R.rect(82, 129, 88, 134, G_K); R.rect(83, 130, 87, 133, G_MADERA[5]); R.linea(87, 129, 91, 122, G_MADERA[6]);
    // a la derecha: hornacina, tinajas hundidas en el poyo, el rollo de cuerda y el arco que da a la escalera
    g_nicho(R, 260, 112, 9, 25, 6); g_fondoArco(R, 300, 150, 13, 52, 8); g_campo(R, 226, 140, 282, 162, (x, y) => (y === 162 || x === 226 || x === 282 ? G_K : y < 144 ? g_t(G_TOBA, 7 - (y - 140) * 0.3 + (g_n(x / 5, y / 2, 85) - 0.5), x, y) : y === 144 ? G_TOBA[1] : g_t(G_TOBA, g_toba(x, y, 86) - 0.6 - (y > 158 ? 1 : 0), x, y)));
    g_tinaja(R, 240, 142, 9, 23, { l: 1 }); g_tinaja(R, 274, 142, 6, 14, { l: 1 }); R.disco(258, 139, 7, G_K); for (let k = 0; k < 120; k++) { const a = k / 120 * 25, r = 2.2 + k / 120 * 4; R.pset(258 + Math.cos(a) * r, 137 + Math.sin(a) * r * 0.55 - (1 - k / 120) * 2, k % 4 < 2 ? G_MADERA[6] : G_MADERA[4]); }
    for (let j = 0; j < 9; j++) R.rect(232 - (j % 2) + 0, 72 + j, 234, 72 + j, G_LANA[2][3 - (j % 2)]); for (let j = 0; j < 12; j++) R.rect(240 - (j % 2), 72 + j, 242, 72 + j, G_LANA[0][3 - (j % 2)]); R.rect(228, 71, 246, 71, G_MADERA[3]);
  } }); }

function g_pozoCerca(R, t, o) {
  const V = g_vPozoC(R), aire = g_lim(o.aire ?? 0.7), cubo = g_lim(o.cubo ?? 0.3), g = (k) => g_temblor(t, k), { vx, vy } = G_BOCA;
  g_alumbra(R, V, [g(1), g(2)], 0.94 + 0.06 * Math.sin(t * 0.8));
  // el redondel de cielo: azul, con nubes que pasan y un pájaro
  R.disco(vx, vy, 11.5, (x, y, d) => { const n = g_n((x + t * 3.2) / 6, y / 3.2, 91) + g_n((x + t * 5) / 3, y / 2, 92) * 0.35; return n > 0.86 ? hex('#ffffff') : n > 0.74 ? hex('#e4f6ff') : g_t(g_pal('58acdc 78c0e8 9cd6f2 c4ecfc'), 3 - d * 1.6, x, y); }); { const u = (t % 6) / 2.4; if (u < 1) { R.recorte([vx - 9, vy - 8, vx + 9, vy + 8]); g_ave(R, Math.round(vx - 12 + u * 24), Math.round(vy + 3 - u * 6), t, hex('#2a4a6a')); R.recorte(null); } }
  g_halo(R, vx, vy, 20, 0.3);
  // el haz de luz que baja, con el aire que se ve en él
  g_campo(R, 118, 72, 202, 138, (x, y) => { const v = (y - vy) / 70, w = 9 + v * 26, cx = vx - v * 5; if (y < vy + 8 || Math.abs(x - cx) > w || !g_enBoca(x, y)) return null; const f = 0.34 * (1 - Math.abs(x - cx) / w) + 0.10 + 0.05 * Math.sin(x * 0.4 - t * 0.7); return u_mezcla(R.pget(x, y), hex('#c8f0ff'), Math.floor(f * 6 + g_b(x, y)) / 6 * 0.75); });
  // el cubo: cerca (0) grande, junto al pretil; arriba (1) chiquito, contra el cielo
  { const z = 1 / lerp(1, 0.14, g_suave(cubo) ** 0.6), s = 1.65 / z, by = vy + 48 / z, bx = vx + (Math.sin(t * 1.4) * 3 - 3) / z; for (const d of s > 0.7 ? [0, 1] : [0]) R.linea(vx + (d ? 0.4 : 0), vy, bx + d, by - 6 * s, d ? G_MADERA[3] : G_MADERA[6]); g_cubo(R, Math.round(bx), Math.round(by), s, 1); if (cubo > 0.02) for (let k = 0; k < 4; k++) { const u = (t * 1.1 + k / 4) % 1, Y = by + 10 * s + u * u * 60, X = bx + (h(k, 2) - 0.5) * 9 * s - u * 3; if (Y < 137) R.rect(X, Y, X, Y + 1 + u * 2, hex('#a8e4fa')); }
    g_campo(R, 106, 137, 214, 146, (x, y) => { if (y < 138 + (h(x >> 3, 2, 79) > 0.6 ? 1 : 0)) return null; const i = y * 320 + x, b = g_b(x, y); return V.niveles[Math.min(9, (V.W[i] * 9 + b) | 0) * V.nc + Math.min(4, (V.frio[i] * 4 + b) | 0)][i]; }); }
  // el agua que rezuma: un charquito con el reflejo azul
  g_campo(R, 134, 160, 178, 166, (x, y) => { const d = ((x - 156) / 21) ** 2 + ((y - 163) / 2.9) ** 2; if (d > 1) return null; const w = Math.sin(x * 0.5 + t * 2) + Math.sin(y * 2 - t * 3 + x * 0.2); return d > 0.78 ? hex('#3a3a4a') : g_t(g_pal('24506e 3a80a8 6cb8dc c0ecfc'), 1.4 + w * 0.6 + (Math.abs(x - 158) < 6 ? 0.8 : 0), x, y); }); { const u = (t % 1.6) / 0.35; if (u < 1) R.rect(152, 158 + u * 5, 152, 159 + u * 5, hex('#c0ecfc')); else { const q = ((t % 1.6) - 0.35) / 0.7; if (q < 1) for (let a = 0; a < 6.28; a += 0.4) R.pset(152 + Math.cos(a) * q * 9, 163 + Math.sin(a) * q * 1.6, hex('#d8f6ff')); } }
  // telas y ristras que mueve el aire, las lámparas inclinadas y las motas que salen del pozo a la sala
  R.rect(84, 84, 104, 85, G_MADERA[3]); g_conLuz(R, V, [76, 84, 118, 130], () => g_tela(R, 88, 85, 14, 32, t, 0.25 + aire * 0.9, G_LANA[0], 2, -1), 0.4);
  R.rect(218, 80, 236, 81, G_MADERA[3]); g_conLuz(R, V, [214, 80, 256, 132], () => g_tela(R, 221, 81, 12, 34, t, 0.25 + aire * 0.9, G_LANA[3], 4), 0.4);
  g_lamparita(R, 56, 99, t, -aire * (0.6 + 0.3 * Math.sin(t * 2.3)), 2); g_lamparita(R, 258, 111, t, aire * (0.6 + 0.3 * Math.sin(t * 2.1)), 3);
  g_conLuz(R, V, [288, 100, 314, 150], () => { R.recorte([289, 104, 312, 148]); g_figurita(R, 300 + Math.sin(t * 0.5) * 5, 147, t, 1, { dir: Math.cos(t * 0.5) > 0 ? 1 : -1, anda: true }); R.recorte(null); }, 0.5);
  const n = Math.round(aire * 40); for (let k = 0; k < n; k++) { const s = h(k, 1, 95) * 2 - 1, u = (t * (0.12 + h(k, 2, 95) * 0.06) + h(k, 3, 95)) % 1; for (let q = 0; q < 5; q++) { const v = u - q * 0.012; if (v < 0) break; const p = v < 0.45 ? v / 0.45 : 1, w = Math.max(0, (v - 0.45) / 0.55), x = vx + s * (3 + p * 30) + s * w * 110 + Math.sin(v * 12 + k) * 2, y = vy + 6 + p * (44 + 14 * h(k, 5)) + Math.sin(w * 6 + k) * 8 * w - w * 16, c = R.pget(x, y); R.pset(Math.round(x), Math.round(y), u_mezcla(c, hex('#ecfaff'), (q ? 0.62 - q * 0.1 : 0.9) * (u > 0.8 ? (1 - u) * 5 : 1))); } }
  return { suelo: 170, libre: [20, 128], libreDcha: [186, 290], boca: [118, 44, 202, 138], pretil: [106, 138, 214, 158], cielo: [vx, vy, 11], jarra: [48, 117], banco: [8, 134, 94, 160] };
}

const G_OCASO = g_pal('241e48 342858 4a3468 6a4274 90527a b8667a d88474 eca878 f6c88c');

const G_ROCAN = g_pal('2a2034 40304a 5c465a 7c5f68 a07e78 c4a088 e4c4a0 f6e0bc');

// casa de sillares: fachada [x0, y0, x1, y1] con cornisa, y sus vanos [tipo, cx, base, hw, alto, encendida]
function g_casa(R, FIJO, x0, y0, x1, y1, k, vanos = []) {
  g_campo(R, x0, y0, x1, y1, (x, y) => g_t(G_SILLAR, g_sillar(x, y, k) + (x < x0 + 2 ? 1 : 0) - (x > x1 - 3 ? 1.4 : 0) - (y < y0 + 6 ? 0.9 : 0) - (y > y1 - 4 ? 0.7 : 0), x, y)); R.rect(x0 - 2, y0 - 3, x1 + 2, y0, G_K); g_campo(R, x0 - 1, y0 - 2, x1 + 1, y0 - 1, (x, y) => g_t(G_SILLAR, y === y0 - 2 ? 7 : (x % 4 < 2 ? 5 : 2.4), x, y)); R.rect(x1 + 1, y0, x1 + 1, y1, G_K);
  for (const [q, cx, base, hw, a, luz] of vanos) { const ry = q === 'v' ? hw : hw; g_campo(R, cx - hw - 3, base - a - 3, cx + hw + 3, base + 2, (x, y) => { if (g_enArco(x, y, cx, base, hw, a, ry)) { if (q === 'p') { if (luz) { FIJO[y * 320 + x] = 1; return g_t(g_pal('8a4a24 c87a34 f0ac50 ffd88c'), 3.2 - (base - y) / a * 1.4 + (x - cx) / hw * 0.4, x, y); } return (x - cx + 60) % 4 === 0 ? G_MADERA[1] : g_t(G_MADERA, 3.6 + (g_n(x, y / 6, k) - 0.5) * 1.6 + (y % 11 === 0 ? -1.4 : 0), x, y); } if (x === cx || y === base - Math.round(a * 0.45)) return G_MADERA[2]; if (luz) { FIJO[y * 320 + x] = 1; return g_t(g_pal('d08a3c f0b254 ffd888 fff0bc'), 1.6 + (base - y) / a * 1.1 + (g_n(x / 3, y / 3, k) - 0.5), x, y); } return g_t(g_pal('1e1a34 2e2a4c 4a4470'), 0.8 + (x - cx + y - base) * 0.1, x, y); }
    if (g_enArco(x, y, cx, base, hw + 1, a + 1, ry + 1)) return G_K; if (g_enArco(x, y, cx, base, hw + 3, a + 3, ry + 3)) return g_t(G_SILLAR, 6.3 + ((Math.floor(y < base - a + ry ? Math.atan2(y - base + a - ry, x - cx) * 4 : y / 5)) & 1 ? 0.7 : -0.6), x, y); return y > base && y <= base + 1 && q === 'v' ? G_SILLAR[7 - (y - base) * 4] : null; }); } }

function g_vPuerta(R) { return g_vista(R, 'puerta', {
  amb: [0.62, 0.54, 0.74], calida: [0.52, 0.42, 0.10], base: () => 0.06,
  luces: [{ x: 200, y: 146, r: 92, f: 1.15, libre: true, ey: 1.25 }, { x: 60, y: 112, r: 46, f: 0.8, libre: true }, { x: 288, y: 116, r: 44, f: 0.8, libre: true }],
  pinta(S, FIJO) {
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) if (y < 112) { S[y * 320 + x] = 2; FIJO[y * 320 + x] = 1; }
    const tierra = (x, y) => { S[y * 320 + x] = 1; FIJO[y * 320 + x] = 0; };
    // el suelo: calle de tierra y cantos, con rodadas en fuga hacia la puerta
    g_campo(R, 0, 112, 319, 179, (x, y) => { const p = (y - 108) / 72, u = (x - 190) / (0.3 + p), cx = Math.floor(u / 9), cy = Math.floor(Math.log(p + 0.25) * 11), v = Math.log(p + 0.25) * 11 - cy, w = u / 9 - cx; let f = 3.6 + (h(cx, cy, 101) - 0.5) * 1.8 + (g_n(x / 12, y / 4, 102) - 0.5) * 1.6; if (h(cx, cy, 103) > 0.45) f += w < 0.14 || v < 0.16 ? -1.5 : v < 0.42 ? 0.9 : 0; else f += (g_n(x / 3, y / 1.6, 104) - 0.5) * 1.8; if (y > 172) f -= (y - 172) * 0.12; return g_t(G_ROCAN, f, x, y); });
    // la peña: cono grande de toba con vetas, palomares, ventanas encendidas y huecos
    const cima = (x) => 50 + Math.abs((x - 204) / 58) ** 1.7 * 60 + (g_n(x / 7, 1, 105) - 0.5) * 7;
    g_campo(R, 138, 34, 272, 154, (x, y) => { if (y < cima(x) || y > 152 + (g_n(x / 6, 4, 2) - 0.5) * 3) return null; tierra(x, y); const d = y - cima(x), l = (x - 204) / 60; if (d < 1.2) return G_K; let f = 4.7 - l * 1.7 + (g_n(x / 9 + y / 30, y / 26, 106) - 0.5) * 2.8 + (g_n(x / 3, y / 13, 107) - 0.5) * 1.6 + (d < 3 ? 1.2 : 0); const e = y + (g_n(x / 24, 2, 108) - 0.5) * 9; if (e % 23 < 1.4) f -= 1.5; else if (e % 23 < 3) f += 0.8; return g_t(G_ROCAN, f, x, y); });
    for (const [cx, b, hw, a, luz] of [[186, 90, 3, 8, 1], [222, 86, 3, 8, 0], [204, 72, 2, 6, 1], [240, 108, 3, 9, 1], [166, 112, 3, 9, 0]]) g_campo(R, cx - hw - 1, b - a - 1, cx + hw + 1, b + 1, (x, y) => { if (g_enArco(x, y, cx, b, hw, a)) { FIJO[y * 320 + x] = luz; return luz ? hex(y > b - 3 ? '#e8a048' : '#ffd488') : G_ROCAN[0]; } return y > b ? G_ROCAN[6] : g_enArco(x, y, cx, b, hw + 1, a + 1) ? G_K : null; });
    for (const [x, y] of [[207, 92], [214, 93], [230, 95], [211, 86], [196, 95], [194, 80], [177, 101], [172, 96]]) { R.disco(x, y, 1.6, G_ROCAN[0]); R.rect(x - 1, y + 2, x + 1, y + 2, G_ROCAN[6]); }   // el palomar
    // LA PUERTA TALLADA: frontón, dos columnas con capitel, roseta y arco de tres molduras (x 178–222, y 100–158)
    g_campo(R, 174, 96, 226, 158, (x, y) => { const d = Math.abs(x - 200); if (y < 112) { const w = (y - 96) * 1.75; if (d > w) return null; tierra(x, y); if (d > w - 1.6 || y === 111) return G_K; if (d > w - 4 || y > 108) return g_t(G_ROCAN, 6.8, x, y); const r = Math.hypot(x - 200, y - 104.5); return r < 3.4 ? (r < 1.2 || (Math.floor(Math.atan2(y - 104.5, x - 200) * 6 / Math.PI + 12) & 1) ? G_ROCAN[7] : G_ROCAN[2]) : g_t(G_ROCAN, 4, x, y); }
      tierra(x, y); if (d >= 15 && d <= 22) { const u = d - 18.5; if (y < 116) return y === 115 ? G_K : G_ROCAN[7 - (y & 1)]; if (y > 154) return g_t(G_ROCAN, 6, x, y); return Math.abs(u) > 2.8 ? G_K : g_t(G_ROCAN, 6 - (x - (x < 200 ? 181.5 : 218.5)) * 0.8 + ((y + Math.round(u)) % 7 === 0 ? -1.3 : 0), x, y); } if (d > 22) return null;
      if (g_enArco(x, y, 200, 158, 10, 39)) return null; if (g_enArco(x, y, 200, 158, 11, 40)) return G_K; if (g_enArco(x, y, 200, 158, 13, 42)) return g_t(G_ROCAN, 7, x, y); return g_t(G_ROCAN, 4.6 + (g_n(x / 4, y / 4, 109) - 0.5) * 1.5, x, y); });
    // dentro: el pasillo encendido que baja, con sus escalones, el nicho y la piedra redonda guardada a un lado
    g_campo(R, 190, 119, 210, 158, (x, y) => { if (!g_enArco(x, y, 200, 158, 10, 39)) return null; FIJO[y * 320 + x] = 1; const W = g_pal('5a3020 8a4e2c b87438 dca050 f6c878 ffe8ac'); if (g_enArco(x, y, 200, 146, 5, 22)) return g_t(W, 4.6 - (146 - y) * 0.08, x, y); if (y > 145) { const e = Math.floor((y - 145) / 3.4), v = (y - 145) - e * 3.4; return g_t(W, 4.8 - e * 0.55 + (v < 1 ? 1 : -0.4), x, y); } return g_t(W, 2.7 - (x - 200) * 0.08 + (y - 120) * 0.02 + (g_n(x / 3, y / 4, 110) - 0.5) * 1.6, x, y); });
    // las casas de sillares: a la izquierda en terrazas, a la derecha una baja, con sus arcos y ventanas encendidas
    const casa = (...a) => { g_campo(R, a[0] - 2, a[1] - 3, a[2] + 2, a[3], (x, y) => { tierra(x, y); return null; }); g_casa(R, FIJO, ...a); };
    casa(-4, 62, 40, 122, 1, [['v', 12, 84, 5, 14, 1], ['v', 28, 84, 5, 14, 0], ['v', 20, 108, 4, 11, 1]]); casa(34, 78, 88, 132, 2, [['v', 46, 98, 5, 13, 1], ['v', 74, 98, 5, 13, 1], ['p', 60, 132, 7, 22, 0]]);
    casa(-4, 104, 30, 146, 3, [['p', 14, 146, 8, 27, 0]]); casa(262, 82, 324, 136, 4, [['v', 276, 104, 5, 14, 1], ['v', 300, 104, 5, 14, 0], ['p', 288, 136, 8, 25, 0]]);
    for (const [x, y, a] of [[8, 59, 12], [70, 75, 11], [308, 79, 9]]) { g_campo(R, x - 3, y - a, x + 3, y, (X, Y) => { tierra(X, Y); return Math.abs(X - x) === 3 ? G_K : Y < y - a + 2 ? G_SILLAR[6] : Y < y - a + 4 && (X & 1) ? G_K : g_t(G_SILLAR, 5 - (X - x) * 0.7 + (Y % 4 === 0 ? -1.2 : 0), X, Y); }); }
    // el nido de la cigüeña sobre la chimenea de la izquierda; escalera de mano, leña, tinajas, un carro
    for (let q = -7; q <= 7; q++) { R.linea(8 + q, 48, 8 + q + (h(q, 1) - 0.5) * 5, 45 - h(q, 2) * 2, h(q, 3) > 0.5 ? G_MADERA[4] : G_MADERA[2]); } g_campo(R, 0, 43, 16, 49, (x, y) => { if (R.pget(x, y) !== 0) tierra(x, y); return null; });
    for (const x of [92, 99]) R.linea(x, 140, x - 6, 84, G_MADERA[4]); for (let j = 0; j < 9; j++) R.rect(87 + Math.round(j * 0.62), 88 + j * 6, 93 + Math.round(j * 0.62), 88 + j * 6, G_MADERA[5]); g_campo(R, 84, 82, 101, 112, (x, y) => { if (R.pget(x, y) !== 0) tierra(x, y); return null; });
    g_tinaja(R, 38, 144, 6, 16); g_tinaja(R, 49, 146, 5, 12); for (let j = 0; j < 4; j++) for (let i = 0; i < 7 - j; i++) { const x = 266 + i * 5 + j * 2.5, y = 146 - j * 4; R.disco(x, y, 2.6, G_K); R.disco(x, y, 1.9, (X, Y) => (Math.hypot(X - x + 0.5, Y - y + 0.5) < 0.9 ? G_MADERA[5] : G_MADERA[4])); }
    // la fuente: pila de piedra labrada y su caño
    g_campo(R, 108, 112, 140, 152, (x, y) => { if (y < 138) return g_enArco(x, y, 124, 138, 12, 26, 12) ? (g_enArco(x, y, 124, 138, 8, 20, 8) ? g_t(G_SILLAR, 2.6 + (g_n(x / 3, y / 3, 111) - 0.5), x, y) : g_t(G_SILLAR, 6 - (x - 124) * 0.06 + ((x + y) % 5 === 0 ? -1.3 : 0), x, y)) : g_enArco(x, y, 124, 138, 13, 27, 13) ? G_K : null; if (y === 138 || y === 152 || x === 108 || x === 140) return G_K; if (y < 141) return x > 111 && x < 137 && y > 138 ? hex('#3a5a86') : G_SILLAR[7]; return g_t(G_SILLAR, 5 - (y - 141) * 0.12 + (Math.abs(((x - 108) % 11) - 5.5) + Math.abs(y - 146) < 4 ? 1.3 : 0) - (x > 134 ? 1 : 0), x, y); }); R.rect(122, 124, 126, 126, G_K); R.rect(123, 124, 125, 125, hex('#c89a48'));
    // un poyo a la derecha de la puerta y matas al pie de la peña
    for (const x0 of [150, 158, 166, 230, 238, 246, 256]) for (let q = -4; q <= 4; q++) R.linea(x0 + q, 153, x0 + q * 1.7, 150 - h(q, x0) * 6, h(q, x0, 2) > 0.5 ? hex('#6a7a4a') : hex('#46563c'));
    for (let i = 0; i < 57600; i++) if (R.buf[i] === 0) { S[i] = 2; FIJO[i] = 1; }   // lo que nadie ha pintado es cielo
  } }); }

function g_ciguena(R, x, y, t) { const b = hex('#f4ecea'), s = hex('#c0b0c4'), k = hex('#2a2234'), r = hex('#e0683c'), m = (t % 8) < 1.6, c = m && Math.floor(t * 9) % 2; R.linea(x - 1, y, x - 1, y - 5, r); R.linea(x + 2, y, x + 2, y - 5, r); R.rect(x - 5, y - 10, x + 3, y - 6, b); R.rect(x - 6, y - 9, x - 3, y - 6, k); R.rect(x - 4, y - 6, x + 2, y - 6, s); R.rect(x + 3, y - 14, x + 4, y - 9, b); if (m) { R.rect(x + 1, y - 16, x + 4, y - 14, b); R.linea(x + 1, y - 17, x - 3, y - 21, r); R.linea(x + 2, y - 17, x - 2 + c, y - 22, r); } else { R.rect(x + 3, y - 16, x + 6, y - 14, b); R.linea(x + 7, y - 14, x + 11, y - 13, r); R.pset(x + 5, y - 15, k); } }

const G_ESTRELLAS = Array.from({ length: 26 }, (_, i) => [h(i, 1, 120) * 320, 6 + h(i, 2, 120) * 48, h(i, 3, 120)]);

function g_cieloOcaso(R, t, V, hor, o = {}) { const libre = V ? (x, y) => V.S[y * 320 + x] === 2 : null; g_campo(R, 0, 0, 319, hor, (x, y) => (libre && !libre(x, y) ? null : g_t(G_OCASO, (y / hor) ** 1.15 * 8.4 - 0.2, x, y, 1)));
  for (const [x, y, k] of G_ESTRELLAS) if ((!libre || libre(x | 0, y | 0)) && k > 0.35 && Math.sin(t * (1 + k * 2) + k * 20) > -0.55) R.pset(x, y, k > 0.8 ? hex('#e8dcf4') : hex('#9a88b8'));
  g_ponNubes(R, g_tiraNubes(R, 'nOcaso1', 20, [hex('#5a3c70'), hex('#8a5078'), hex('#c8747c')], 0.46, 23), o.y1 ?? 30, t * 1.6 + 200, libre); g_ponNubes(R, g_tiraNubes(R, 'nOcaso2', 16, [hex('#8a4c74'), hex('#c86c74'), hex('#f0a87c')], 0.45, 31), o.y2 ?? 52, t * 3 + 60, libre); g_ponNubes(R, g_tiraNubes(R, 'nOcaso3', 9, [hex('#c06a74'), hex('#e89478'), hex('#ffd498')], 0.44, 37), o.y3 ?? 74, t * 5, libre);
  const [ex, ey] = o.estrella ?? [246, 24], b = 0.7 + 0.3 * Math.sin(t * 3.1); if (!libre || libre(ex, ey)) { for (let i = -4; i <= 4; i++) { const f = (1 - Math.abs(i) / 5) * b; R.pset(ex + i, ey, u_mezcla(R.pget(ex + i, ey), hex('#fff4d8'), f)); R.pset(ex, ey + i, u_mezcla(R.pget(ex, ey + i), hex('#fff4d8'), f)); } R.rect(ex - 1, ey - 1, ex + 1, ey + 1, hex('#fff8e4')); } }

function g_lejos(R, t, V, hor) { const libre = (x, y) => !V || V.S[y * 320 + x] === 2; const en = (x, y, c) => { if (libre(x, y)) R.pset(x, y, c); };
  g_campo(R, 0, hor - 32, 319, hor, (x, y) => (libre(x, y) && y > hor - 8 - g_n(x / 40, 1, 131) * 20 ? g_t(g_pal('6a4272 84507a 9c5e7c'), 1 + (y - hor + 20) * 0.05 + (g_n(x / 8, y / 4, 132) - 0.5), x, y) : null)); g_campo(R, 0, hor - 18, 319, hor + 12, (x, y) => (libre(x, y) && y > hor - 1 - g_n(x / 22, 5, 133) * 12 ? g_t(g_pal('3e2a50 543660 6e4670 8a5a78'), 1.3 + (g_n(x / 6, y / 3, 134) - 0.5) * 1.8 + (y - hor) * 0.04, x, y) : null));
  const P = { pset: en }; for (const [x, w, a, k] of [[98, 4, 20, 1], [107, 5, 26, 2], [118, 4, 18, 3], [132, 5, 22, 4], [146, 4, 15, 5], [252, 4, 18, 6], [262, 5, 24, 7], [274, 4, 16, 8]]) g_hada(P, x, hor + 6, w, a, g_pal('38264a 5a3c5e 80566c a87478 d09a80'), k); for (const [x, y] of [[107, hor - 4], [132, hor - 1], [262, hor - 3]]) if (Math.sin(t * 0.9 + x) > -0.8) { en(x, y, hex('#ffd080')); en(x, y + 1, hex('#e8a050')); } }

function g_puerta(R, t, o) {
  const V = g_vPuerta(R), g = (k) => g_temblor(t, k), luz = o.luz ?? 1; g_alumbra(R, V, [luz * g(1), 0.8 * g(2), 0.8 * g(3)]);
  g_cieloOcaso(R, t, V, 104); g_lejos(R, t, V, 100);
  for (let k = 0; k < 6; k++) { const a = t * 0.5 + k * 1.05, x = Math.round(128 + Math.cos(a) * 34), y = Math.round(58 + Math.sin(a * 2) * 9 + k); if (V.S[y * 320 + x] === 2) g_ave(R, x, y, t, hex('#2e2244'), k); }   // vencejos
  g_humo(R, 70, 63, t, { n: 14, alto: 38, inc: 0.45, r: 1.4, r2: 4.2, f: 0.95, c: hex('#c8a4b4') }); g_humo(R, 308, 69, t, { n: 9, alto: 22, inc: -0.5, r2: 2.4, c: hex('#b494ac'), f: 0.6 });
  g_ciguena(R, 8, 46, t);
  // ropa tendida entre las casas, el agua de la fuente, los gatos
  R.linea(90, 98, 112, 113, G_MADERA[3]); g_tela(R, 93, 101, 7, 9, t, 0.7, G_LANA[4], 1); g_tela(R, 103, 108, 6, 8, t + 1, 0.7, G_LANA[1], 2);
  for (let k = 0; k < 13; k++) { const u = k / 13; R.pset(124 + (Math.sin(t * 9 + k) > 0.6 ? 1 : 0), 126 + k, (k + Math.floor(t * 14)) % 3 ? hex('#a8d4f0') : hex('#ffffff')); } for (let x = 112; x < 137; x++) { const w = Math.sin(x * 0.8 - t * 5) + Math.sin(x * 0.33 + t * 3); R.pset(x, 139, w > 0.9 ? hex('#d8f0ff') : w > -0.4 ? hex('#6a9ac8') : hex('#3a5a86')); R.pset(x, 140, Math.sin(x * 0.6 + t * 4) > 0.5 ? hex('#8ab8dc') : hex('#34507c')); }
  gato(R, 114, 111 + 27, t); gato(R, 243, 152, t + 3, { dir: -1 });
  // gente pequeña a lo lejos que viene por la calle, con farolitos
  for (let k = 0; k < 3; k++) { const u = (t * 0.045 + k * 0.33) % 1, x = lerp(100, 160, u), y = Math.round(lerp(134, 151, u)); if (x > 106 && x < 142) continue; g_figurita(R, x, y, t + k, k + 1, { anda: true }); g_halo(R, Math.round(x + 5), y - 4, 5, 0.6); R.rect(x + 4, y - 5, x + 5, y - 3, hex('#ffdc88')); }
  // la luz de la puerta: late, y se tiende en el suelo
  g_halo(R, 200, 138, 26, 0.35 * luz * g(1)); R.recorte([190, 120, 210, 157]); { const u = (t % 9) / 3; if (u < 1) g_figurita(R, 197 + u * 5, 144 + u * 2, t, 5, { anda: true }); } R.recorte(null); g_llama(R, 194, 134, t, 4, 0, 2);
  g_farolito(R, 176, 118, t, 1, 4); g_farolito(R, 224, 118, t, 4, 4); g_farolito(R, 62, 104, t, 6, 2, 0.8); g_farolito(R, 288, 106, t, 8, 2, 0.8);
  for (let k = 0; k < 9; k++) { const x = 206 + Math.sin(t * (0.5 + k * 0.05) + k * 3) * 46, y = 128 + Math.sin(t * 0.8 + k * 1.7) * 20; if (Math.sin(t * 2.2 + k) > 0.1) R.pset(x, y, hex('#ffe8a8')); }   // polillas y motas en la luz
  return { suelo: 162, libre: [44, 268], puerta: [190, 119, 210, 158], fachada: [178, 96, 222, 158], umbral: [200, 158], fuente: [108, 112, 140, 152], horizonte: 100, estrella: [246, 24], faroles: [[176, 129], [224, 129]] };
}

const g_hoja = (R, x, y, r, c, k) => { const s = [[0, 1, 1, 0, 1, 1, 0], [1, 2, 2, 1, 2, 2, 1], [1, 2, 3, 2, 3, 2, 1], [0, 1, 2, 3, 2, 1, 0], [0, 0, 1, 2, 1, 0, 0], [0, 0, 0, 1, 0, 0, 0]]; for (let j = 0; j < 6; j++) for (let i = 0; i < 7; i++) if (s[j][i]) R.pset(Math.round(x) - 3 + (k & 1 ? 6 - i : i), Math.round(y) - 2 + j, c[s[j][i]]); };

function g_vPuertaC(R) { return g_vista(R, 'puertaC', {
  amb: [0.52, 0.45, 0.66], calida: [0.62, 0.52, 0.18], base: () => 0.05,
  luces: [{ x: 172, y: 100, r: 128, f: 1.15, libre: true }, { x: 38, y: 128, r: 74, f: 1, libre: true, ey: 0.8 }],
  pinta(S, FIJO) {
    const hueco = (x, y) => x > 254 && y < 128;   // a la derecha, la calle que cae hacia el valle
    g_campo(R, 0, 0, 319, 179, (x, y) => {
      if (hueco(x, y)) { S[y * 320 + x] = 2; FIJO[y * 320 + x] = 1; return G_OCASO[4]; }
      if (y >= 152) { const p = (y - 146) / 34, u = (x - 150) / (0.6 + p * 0.5), r = Math.floor((y - 152) / (y < 162 ? 5 : 8)), v = (y - 152) - (y < 162 ? r * 5 : Math.floor((y - 152) / 8) * 8), w = u + (r & 1) * 11, c = Math.floor(w / 22); return g_t(G_ROCAN, 4.3 + (h(c, r, 141) - 0.5) * 1.6 + (g_n(x / 6, y / 2, 142) - 0.5) * 1.8 + (w - c * 22 < 1 || v < 1 ? -1.8 : v < 2 ? 0.6 : 0) - (y < 154 ? 1.3 : 0), x, y); }
      if (x > 254) return g_t(G_ROCAN, 3.8 + (g_sillar(x, y, 7, 12, 7) - 4.4) + (y < 131 ? 2 : 0), x, y);   // el murete
      const f = g_sillar(x, y, 9, 16, 9); return g_t(G_SILLAR, 4.4 + (f - 4.4) * (y < 24 ? 0.5 : 1) - (y > 146 ? 0.8 : 0) - (x > 250 ? 1.6 : 0) - (y < 40 ? (40 - y) * 0.03 : 0), x, y); });
    R.rect(253, 0, 254, 152, G_K); R.rect(255, 127, 319, 128, G_SILLAR[7]); R.rect(255, 129, 319, 129, G_K);
    // la puerta de la izquierda, tallada y encendida (x 14–62): jambas, arco con dientes de sierra y la escalera que baja
    g_campo(R, 4, 62, 72, 154, (x, y) => { if (g_enArco(x, y, 38, 154, 20, 76)) { FIJO[y * 320 + x] = 1; const W = g_pal('4a261c 7a4228 aa6832 d4964a f2c472 ffe6a8'); if (g_enArco(x, y, 40, 132, 11, 44)) return y > 110 ? g_t(W, 4.6 - Math.floor((y - 110) / 4.5) * 0.35 + ((y - 110) % 4.5 < 1 ? 0.9 : -0.3), x, y) : g_t(W, 4.4 - (110 - y) * 0.05, x, y); if (y > 132) { const e = Math.floor((y - 132) / 5.5), v = y - 132 - e * 5.5; return g_t(W, 4.7 - e * 0.45 + (v < 1.3 ? 0.9 : -0.5) + (g_n(x / 4, y, 143) - 0.5), x, y); } return g_t(W, 2.8 - (x - 38) * 0.05 + (g_n(x / 4, y / 5, 144) - 0.5) * 1.6 + g_pico(x, y, 145) * 0.5, x, y); }
      for (const [m, f] of [[1, -1], [4, 7], [5, 1], [10, 5.4], [11, 0.8], [13, 6.8]]) if (g_enArco(x, y, 38, 154, 20 + m, 76 + m)) { if (f < 0) return G_K; const q = y < 98 ? Math.atan2(y - 98, x - 38) * 28 : y, z = Math.abs((q + 700) % 8 - 4); return g_t(G_SILLAR, f + (m === 10 ? (z < 2 ? 1.4 : -1.3) : 0) + (g_n(x / 4, y / 4, 146) - 0.5), x, y); } return null; });
    // la ventana con contraventanas y reja, con luz detrás; el nicho con la jarra; una alacena de palomas
    g_campo(R, 196, 74, 236, 112, (x, y) => { if (x >= 206 && x <= 226) { if (y < 78 || y > 108) return y === 109 || y === 77 ? G_K : G_SILLAR[7]; if (x === 206 || x === 226) return G_K; if ((x - 206) % 5 === 0 || (y - 78) % 10 === 0) return hex('#3a2a34'); FIJO[y * 320 + x] = 1; return g_t(g_pal('c87a38 ecac54 ffd888'), 1.3 + (108 - y) * 0.03 + (x > 216 && y < 100 ? -0.6 : 0), x, y); } if (y < 78 || y > 108) return null; const v = (x < 206 ? x - 197 : x - 227); if (v < 0 || v > 8) return null; return v === 0 || v === 8 || y === 78 || y === 108 ? G_K : g_t(g_pal('1e3a48 2e5a68 4a8088 78a8a4'), 1.8 + ((y - 78) % 4 < 2 ? 0.7 : -0.5) + (v < 3 ? 0.5 : 0) + (h(v, y, 3) > 0.92 ? -1 : 0), x, y); });
    g_nicho(R, 92, 120, 8, 22, 7); g_tinaja(R, 92, 119, 4, 13, { l: 1 });
    // EL BANCO: losa gastada sobre dos patas talladas, con un kilim y cojines (asiento y 156)
    g_campo(R, 104, 126, 238, 153, (x, y) => { if (y < 128) return y === 126 ? G_SILLAR[7] : null; return null; });
    g_campo(R, 104, 155, 240, 167, (x, y) => { if (y < 159) return x === 104 || x === 240 || y === 158 ? G_K : g_t(G_SILLAR, 7.2 - (y - 155) * 0.9 + (g_n(x / 5, y, 147) - 0.5) * 1.4, x, y); const pata = [112, 168, 226].find((c) => Math.abs(x - c) < 7); if (pata != null) return Math.abs(x - pata) === 6 || y === 167 ? G_K : g_t(G_SILLAR, 4.8 - (x - pata) * 0.15 + (Math.abs(x - pata) + Math.abs(y - 163) < 3 ? 1.6 : 0), x, y); return g_t(G_ROCAN, 0.8 + (g_n(x / 5, y / 2, 148) - 0.5), x, y); });
    g_campo(R, 128, 154, 176, 161, (x, y) => (y > 160 && (x & 1) ? null : y < 156 ? G_LANA[0][y === 154 ? 4 : 2] : g_kilim(x - 128, y - 150, 48, 16, 0))); g_cojin(R, 218, 154, 13, 8, 1);
    // en el suelo: tiestos, un cesto de uvas, el cántaro; y las matas entre las losas
    g_tinaja(R, 86, 160, 9, 20, { l: 1 }); g_cesto(R, 246, 172, 9, 9, '#5a3a78'); for (let k = 0; k < 11; k++) { R.disco(240 + (k % 6) * 2.4, 161 - (k > 5 ? 2 : 0), 1.7, hex('#3a2452')); R.pset(240 + (k % 6) * 2.4 - 1, 160 - (k > 5 ? 2 : 0), hex('#a884cc')); }
    for (const x0 of [74, 100, 184, 206]) for (let q = -3; q <= 3; q++) R.linea(x0 + q, 154, x0 + q * 1.6, 150 - h(q, x0) * 3, h(q, x0, 2) > 0.5 ? hex('#7a8c50') : hex('#50643e'));
    // el tronco de la parra que sube retorcido y los palos del emparrado
    for (let y = 172; y > 44; y--) { const cx = 249 + Math.sin(y * 0.09) * 3 - (172 - y) * 0.03, w = 3 + (y > 160 ? (y - 160) * 0.2 : 0) + Math.sin(y * 0.3) * 0.5; for (let i = -Math.ceil(w); i <= w; i++) R.pset(cx + i, y, Math.abs(i) > w - 0.8 ? G_K : g_t(G_MADERA, 3.4 - i * 0.6 + ((y + i * 2) % 6 < 2 ? -1.2 : 0.4), Math.round(cx + i), y)); }
    for (const [y, x0, x1] of [[43, 66, 262], [50, 70, 258]]) { R.rect(x0, y, x1, y + 2, G_K); for (let x = x0; x <= x1; x++) { R.pset(x, y, G_MADERA[5]); R.pset(x, y + 1, g_t(G_MADERA, 3.6 + (g_n(x / 5, 1, 149) - 0.5) * 2, x, y)); } } for (let x = 78; x < 258; x += 22) { R.rect(x, 38, x + 2, 53, G_K); R.rect(x, 38, x + 1, 52, G_MADERA[4]); }
  } }); }

const G_PARRA = Array.from({ length: 92 }, (_, i) => { const x = 74 + h(i, 1, 151) * 186; return [x, 38 + h(i, 2, 151) * 22 + (h(i, 4, 151) > 0.8 ? 8 : 0), h(i, 3, 151)]; }).filter(([x, y]) => x < 168 ? y > 36 : true).sort((a, b) => a[1] - b[1]);

function g_puertaCerca(R, t, o) {
  const V = g_vPuertaC(R), g = (k) => g_temblor(t, k), farol = g_lim(o.farol ?? 1); g_alumbra(R, V, [farol * g(1), g(2)]);
  // la calle y el valle, por el hueco de la derecha
  R.recorte([255, 0, 319, 126]); const v = (x, y) => x > 254 && y < 127; g_campo(R, 255, 0, 319, 126, (x, y) => g_t(G_OCASO, (y / 104) ** 1.15 * 8.4 - 0.2, x, y, 1)); for (const [x, y, k] of G_ESTRELLAS) if (Math.sin(t * (1 + k * 2) + k * 20) > -0.5) R.pset(258 + (x * 0.2), y * 1.1, hex('#b8a4cc'));
  g_ponNubes(R, g_tiraNubes(R, 'nOcasoC1', 16, [hex('#8a4c74'), hex('#c86c74'), hex('#f0a87c')], 0.44, 31), 56, t * 3 + 130, v); g_ponNubes(R, g_tiraNubes(R, 'nOcasoC2', 9, [hex('#c06a74'), hex('#e89478'), hex('#ffd498')], 0.42, 37), 78, t * 5, v);
  g_campo(R, 255, 84, 319, 126, (x, y) => (y > 98 - g_n(x / 24, 1, 161) * 12 ? g_t(g_pal('5a3a68 744a74 90607c'), 1 + (g_n(x / 6, y / 3, 162) - 0.5) * 1.5, x, y) : null)); for (const [x, w, a, k] of [[266, 6, 30, 1], [280, 7, 38, 2], [296, 6, 28, 3], [310, 7, 34, 4]]) g_hada(R, x, 122, w, a, g_pal('38264a 5a3c5e 80566c a87478 d09a80'), k); g_campo(R, 255, 108, 319, 126, (x, y) => (y > 119 - g_n(x / 10, 3, 163) * 8 ? g_t(g_pal('2e2040 42304e 5c4460'), 1.2 + (g_n(x / 4, y / 2, 164) - 0.5) * 2, x, y) : null)); for (const [x, y] of [[280, 106], [297, 110], [266, 112], [309, 104], [288, 121], [303, 122]]) if (Math.sin(t * 0.8 + x) > -0.85) { R.rect(x, y, x + 1, y + 2, hex('#ffcc78')); }
  { const [ex, ey] = [270, 62], b = 0.7 + 0.3 * Math.sin(t * 3); for (let i = -3; i <= 3; i++) { R.pset(ex + i, ey, u_mezcla(R.pget(ex + i, ey), hex('#fff4d8'), (1 - Math.abs(i) / 4) * b)); R.pset(ex, ey + i, u_mezcla(R.pget(ex, ey + i), hex('#fff4d8'), (1 - Math.abs(i) / 4) * b)); } } g_ave(R, Math.round(255 + (t * 8) % 90), 88, t, hex('#2e2244')); R.recorte(null);
  gato(R, 298, 126, t, { dir: -1 });   // sobre el murete
  // por la puerta: la sombra de alguien que baja con un candil
  g_llama(R, 28, 104, t, 6, 0, 2); R.rect(26, 105, 30, 106, G_BARRO[3]); { const u = (t % 8) / 3.6; if (u < 1) { R.recorte([24, 84, 54, 131]); g_figurita(R, 40 + u * 6, 122 + u * 12, t, 3, { anda: true }); R.recorte(null); } }
  // el farol del banco y las polillas; las hojas y los racimos de la parra, mecidos
  const L = g_farolito(R, 172, 52, t, 2, 34, farol); if (farol > 0.1) for (let k = 0; k < 4; k++) { const a = t * (2.2 + k * 0.5) + k * 2; const x = Math.round(L[0] + Math.cos(a) * (8 + k * 3)), y = Math.round(L[1] + Math.sin(a * 1.4) * (6 + k * 2)); R.pset(x, y, hex('#fff0c8')); R.pset(x + (Math.floor(t * 12 + k) % 2 ? 1 : -1), y - 1, hex('#d8c098')); }
  g_conLuz(R, V, [66, 26, 268, 84], () => { for (const [x, l, k] of [[104, 8, 0], [136, 11, 1], [204, 10, 2], [232, 8, 3], [152, 7, 5]]) { const s = Math.sin(t * 1.3 + k) * 1.2; for (let j = 0; j < l; j++) { const w = Math.round(4 * (1 - j / l)); for (let i = -w; i <= w; i += 2) { const X = Math.round(x + i + s * j / l + (j & 1)), Y = 56 + j * 2; R.rect(X, Y, X + 1, Y + 1, hex('#4a2c62')); R.pset(X, Y, (i + j) % 3 ? hex('#7c54a0') : hex('#b894d8')); } } } const A = g_pal('1e3424 3a5a34 5e8440 94b258'), B2 = g_pal('2a3a20 56682e 8a9438 c4bc58'); for (const [x, y, k] of G_PARRA) g_hoja(R, x + Math.sin(t * 1.6 + x * 0.08) * 1.3, y + Math.sin(t * 2.1 + x * 0.13 + k * 6) * 0.8, 3, k > 0.72 ? B2 : A, Math.floor(k * 10)); }, 0.3);
  { const u = (t * 0.13) % 1, x = 190 - u * 40 + Math.sin(u * 18) * 7, y = 62 + u * 106; g_hoja(R, x, y, 3, g_pal('2a3a20 7a7430 b89a3c e0c860'), Math.floor(t * 3)); }   // una hoja que cae
  return { suelo: 168, libre: [100, 240], banco: [104, 155, 240, 167], asiento: 155, puerta: [18, 78, 58, 154], farol: L, ventana: [206, 78, 226, 108], murete: 127, sentado: 164 };
}

// sombra blanda de alguien en la pared: óvalos de cabeza y hombros que oscurecen, tramados, y se mecen despacio
function g_sombraGente(R, x, y, s, t, k, f, deja) { const m = Math.sin(t * 0.7 + k) * 1.6 * s, r = Math.sin(t * 1.4 + k * 2) * 0.5; g_campo(R, x - 13 * s, y - 28 * s, x + 13 * s, y, (X, Y) => { if (deja && !deja(X, Y)) return null; const dx = (X - x - m * (y - Y) / (28 * s)) / s, dy = (y - Y) / s, d = Math.min(Math.hypot(dx / 1.05, dy - 20 - r) - 5.2, dy < 15 ? Math.abs(dx) - (10.5 - Math.max(0, dy - 7) ** 1.55 * 0.28) : 9); return d < 1.4 && (d < 0 || g_b(X, Y) < 0.5) ? g_mul(R.pget(X, Y), 1 - f, 1 - f, 1 - f * 0.8) : null; }); }

// un bulto que duerme bajo su manta, visto de lado: la cabeza en la almohada y el lomo que sube y baja
function g_duerme(R, x, y, w, t, k, d = 1) { const r = Math.sin(t * 1.25 + k * 2) > 0.1 ? 1 : 0, X = (i) => Math.round(x + (d > 0 ? i : w - i)); R.rect(Math.min(X(0), X(10)), y - 5, Math.max(X(0), X(10)), y - 1, G_K); R.rect(Math.min(X(1), X(9)), y - 4, Math.max(X(1), X(9)), y - 2, G_LANA[4][3]); for (let j = -3; j <= 2; j++) for (let i = -3; i <= 3; i++) if (i * i + j * j < 11) R.pset(X(7 + i), y - 6 + j, j < -1 || i < -1 ? hex(k % 2 ? '#6a4430' : '#2e2028') : hex('#d8a078')); R.pset(X(9), y - 5, G_K); for (let i = 11; i <= w; i++) { const e = Math.round(Math.sin(((i - 11) / (w - 11)) * 2.6 + 0.4) ** 0.8 * (6 + r)) + 2; for (let j = 0; j <= e; j++) R.pset(X(i), y - j, j === e || i === w ? G_LANA[(k + 1) % 4][j === e ? 4 : 0] : i < 14 ? G_LANA[4][3] : g_kilim(i + 4, 10 + j, 60, 40, k)); } R.rect(Math.min(X(0), X(w)), y + 1, Math.max(X(0), X(w)), y + 1, G_K); }

// tetera de cobre sobre su brasero, con vapor
function g_tetera(R, x, y, t) { R.rect(x - 7, y - 5, x + 7, y, G_K); R.rect(x - 6, y - 4, x + 6, y - 1, hex('#6a5450')); R.rect(x - 6, y - 4, x + 6, y - 4, hex('#8a706a')); for (let i = -4; i <= 4; i += 2) R.pset(x + i, y - 2, Math.sin(t * 4 + i * 2) > 0 ? hex('#ffb850') : hex('#e0602c')); R.disco(x, y - 9, 5.4, G_K); R.disco(x, y - 9, 4.4, (X, Y) => g_t(g_pal('6a2e1c a8522c d8854a f4bc80'), 2.1 - (X - x) * 0.28 - (Y - y + 9) * 0.22, X, Y)); R.rect(x - 2, y - 15, x + 2, y - 14, hex('#d8854a')); R.pset(x, y - 16, hex('#f4bc80')); R.linea(x + 5, y - 9, x + 9, y - 13, hex('#c87040')); R.linea(x + 5, y - 8, x + 9, y - 12, G_K); R.linea(x - 5, y - 13, x - 8, y - 10, G_K); R.linea(x - 8, y - 10, x - 5, y - 6, G_K); g_humo(R, x + 9, y - 14, t, { n: 6, alto: 22, r: 0.6, r2: 2, f: 0.42, inc: 0.2 }); }

// caballito de madera con ruedas
function g_caballito(R, x, y) { const m = G_MADERA; for (const i of [1, 9]) { R.disco(x + i, y - 1, 2, G_K); R.pset(x + i, y - 1, m[5]); } R.rect(x, y - 4, x + 10, y - 3, m[3]); R.rect(x + 1, y - 7, x + 2, y - 4, m[4]); R.rect(x + 8, y - 7, x + 9, y - 4, m[4]); R.rect(x + 1, y - 10, x + 9, y - 7, m[5]); R.rect(x + 7, y - 13, x + 9, y - 9, m[5]); R.rect(x + 9, y - 13, x + 12, y - 11, m[5]); R.pset(x + 10, y - 13, G_K); R.rect(x + 6, y - 14, x + 7, y - 9, hex('#a83a34')); R.rect(x + 3, y - 10, x + 5, y - 8, hex('#a83a34')); R.linea(x, y - 10, x - 1, y - 6, hex('#a83a34')); }

// cortina recogida con un cordón a media altura: pliegues que se mecen un poco
function g_cortina(R, x, y, w, a, t, c) { for (let j = 0; j <= a; j++) { const v = j / a, n = Math.abs(v - 0.58), e = n < 0.03 ? 0.42 : 0.45 + Math.min(0.55, n * 1.5), W = w * e, s = Math.sin(t * 0.9 + v * 3) * (v > 0.6 ? (v - 0.6) * 3 : 0.3); for (let i = 0; i <= W; i++) { const q = i / W; R.pset(Math.round(x + i + s), y + j, i === 0 || i >= W - 0.6 || j === a ? G_K : n < 0.03 ? G_LANA[2][3] : g_t(c, 2.1 + Math.sin(q * 15 + v * 1.6 + Math.sin(t * 0.8) * 0.3) * 1.5 - q * 0.5 + (j > a - 5 && j < a - 2 ? 1 : 0), Math.round(x + i), y + j)); } } }

const g_arcoSala = (x, y, m = 0) => g_enArco(x, y, 152, 142, 36 + m, 78 + m, 34 + m);

function g_vSala(R) { return g_vista(R, 'sala', {
  amb: [0.42, 0.33, 0.42], calida: [0.74, 0.62, 0.40], base: (x, y) => 0.10 + (y > 142 ? 0.05 : 0),
  luces: [{ x: 152, y: 58, r: 150, f: 0.95, libre: true, p: 1.3 }, { x: 40, y: 112, r: 74, f: 0.85, libre: true }, { x: 104, y: 100, r: 50, f: 0.65, libre: true }, { x: 201, y: 100, r: 50, f: 0.65, libre: true }, { x: 152, y: 118, r: 46, f: 0.6, libre: true }, { x: 284, y: 150, r: 66, f: 0.75, libre: true }],
  pinta(S) {
    g_campo(R, 0, 0, 319, 179, (x, y) => {
      const boveda = 14 + Math.abs((x - 152) / 165) ** 2.2 * 40; if (y >= 142) { const p = (y - 138) / 42, u = (x - 152) / (0.6 + p * 0.65); let f = 4.7 + (g_n(u / 15, y / 2.3, 171) - 0.5) * 2.4 + (g_n(u / 5, y / 1.3, 172) - 0.5) * 1.4 - (y < 145 ? 1.6 : 0); const c = Math.floor(u / 30 + ((y > 156) ? 0.5 : 0)); if (Math.abs(u / 30 + (y > 156 ? 0.5 : 0) - c) < 0.03 || y === 156 || y === 170) f -= 1.1; return g_t(G_TOBA, f, x, y); }
      if (y < boveda) { const a = Math.atan2(y + 60, x - 152), n = (a * 14 + 100) % 1; return g_t(G_TOBA, 2.8 + (g_n(x / 20, y / 6, 173) - 0.5) * 1.5 + (x > 262 ? 0.3 : 1) * (g_pico(x, y * 1.3, 174) * 0.7 - (n < 0.08 ? 1 : n < 0.15 ? -0.5 : 0)), x, y); }
      if (y < boveda + 4) return y < boveda + 1 ? G_K : g_t(G_TOBA, 6.4 - (y - boveda) * 0.9 + ((x + 400) % 8 < 4 ? 0.7 : -0.5), x, y);
      const calma = x > 264 && y < 58 ? 0.5 : 1; return g_t(G_TOBA, 4.5 + (g_toba(x, y, 175) - 4.6) * calma - Math.max(0, 12 - (y - boveda - 4)) * 0.13 - (y > 134 ? 0.9 : 0) + (y === 126 ? -1.2 : y === 127 ? 1 : 0), x, y); });
    // LA SALA DE AL LADO, por el arco del centro: su pared, su suelo, otro arco y una alfombra
    g_campo(R, 108, 56, 196, 142, (x, y) => { if (g_arcoSala(x, y)) { if (y > 128) return y < 130 ? G_TOBA[1] : g_t(G_TOBA, 4.6 + (g_n(x / 8, y / 1.7, 176) - 0.5) * 2.2, x, y); if (g_enArco(x, y, 166, 128, 10, 32)) return g_t(G_TOBA, 0.9 + (128 - y) * 0.02 + (g_n(x / 4, y / 4, 177) - 0.5), x, y); if (g_enArco(x, y, 166, 128, 12, 34)) return g_t(G_TOBA, 6.2, x, y); return g_t(G_TOBA, g_toba(x * 1.3, y * 1.3, 178) - 1.1 - Math.max(0, 84 - y) * 0.04 + (x < 124 ? -0.8 : 0), x, y); } if (g_arcoSala(x, y, 1)) return G_K; for (const [m, f] of [[4, 7], [5, 1.4], [9, 5.6], [10, 1]]) if (g_arcoSala(x, y, m)) return g_t(G_TOBA, f + (m === 9 && (Math.floor((y < 98 ? Math.atan2(y - 98, x - 152) * 36 : y) / 6) & 1) ? 0.9 : 0) + (g_n(x / 4, y / 4, 179) - 0.5), x, y); return null; });
    g_estante(R, 122, 146, 92, 21); g_campo(R, 126, 133, 180, 140, (x, y) => (Math.abs(x - 153) < 20 + (y - 133) ? g_kilim(x - 126, (y - 133) * 3, 54, 21, 1) : null));
    // la litera de la izquierda, tallada en la pared, con su cortina
    g_campo(R, 6, 76, 86, 142, (x, y) => { if (g_enArco(x, y, 46, 140, 34, 60, 26)) return y > 132 ? (y === 133 ? G_TOBA[7] : g_t(G_TOBA, 5, x, y)) : g_t(G_TOBA, 2.7 + (x - 46) * 0.02 + (y - 80) * 0.015 + g_pico(x, y, 180) * 0.7 + (g_n(x / 8, y / 6, 181) - 0.5) * 1.4, x, y); if (g_enArco(x, y, 46, 140, 35, 61, 27)) return G_K; return g_enArco(x, y, 46, 140, 38, 64, 30) ? g_t(G_TOBA, 6.6 + ((Math.floor(Math.atan2(y - 106, x - 46) * 9) & 1) ? 0.6 : -0.5), x, y) : null; }); R.rect(8, 140, 84, 142, G_K);
    // dos pilares con capitel, hornacina con lámpara y argolla
    for (const cx of [100, 205]) { g_campo(R, cx - 10, 30, cx + 10, 146, (x, y) => { const d = Math.abs(x - cx), cap = y < 52 ? 6 + (52 - y) * 0.2 : y > 138 ? 8 : 6; if (d > cap + 1) return null; if (d > cap) return G_K; const u = (x - cx) / cap; return g_t(G_TOBA, 5.6 - u * 1.5 - u * u * 0.6 + g_pico(x, y, cx) * 0.7 + (g_n(x / 5, y / 9, cx) - 0.5) * 1.2 + (y === 52 || y === 53 || y === 138 ? -2 : y === 54 ? 1 : 0) + (y > 56 && y < 64 ? (Math.abs(((x - cx + 60) % 6) - 3) + Math.abs(y - 60) < 3 ? 1.2 : -0.9) : 0), x, y); }); g_nicho(R, cx, 106, 4, 15, cx); }
    // el arco de la derecha, que tapa la piedra redonda; tinajas y el tapiz
    g_campo(R, 216, 88, 268, 142, (x, y) => (g_enArco(x, y, 242, 142, 19, 44) ? G_TOBA[0] : g_enArco(x, y, 242, 142, 20, 45) ? G_K : g_enArco(x, y, 242, 142, 23, 48) ? g_t(G_TOBA, 6.6, x, y) : g_enArco(x, y, 242, 142, 24, 49) ? G_TOBA[1] : null)); R.rect(216, 141, 270, 142, G_K); R.rect(216, 143, 270, 143, G_TOBA[7]);
    R.rect(276, 70, 312, 71, G_MADERA[3]); for (const x of [280, 308]) R.rect(x, 66, x, 70, G_MADERA[2]); g_campo(R, 278, 72, 310, 114, (x, y) => g_kilim(x - 278, y - 72, 32, 42, 0)); for (let x = 278; x <= 310; x += 2) R.rect(x, 115, x, 117, G_LANA[4][3]);
    g_tinaja(R, 306, 150, 10, 28, { l: -1, tapa: true }); g_tinaja(R, 287, 146, 7, 18, { l: -1 });
    // en el suelo: el kilim grande, colchones con cojines, mantas dobladas, hatillos y zapatos en fila
    g_kilimSuelo(R, 152, 147, 96, 152, 173, 136, 0); R.rect(4, 150, 62, 157, G_K); g_campo(R, 5, 149, 61, 156, (x, y) => (y < 151 ? G_LANA[1][4] : y < 154 ? G_LANA[1][(x % 7) < 2 ? 1 : 3] : G_LANA[1][1])); g_cojin(R, 6, 149, 15, 10, 0); g_cojin(R, 23, 149, 14, 9, 2); g_cojin(R, 44, 150, 13, 8, 3); g_mantas(R, 226, 150, 22, 3, 2);
    g_saco(R, 252, 151, 7, 13, 11); R.disco(20, 172, 8, G_K); R.disco(20, 172, 7, (x, y) => g_t(G_LANA[3], 2.8 - (x - 20) * 0.14 - (y - 172) * 0.16 + ((x * 2 + y) % 7 === 0 ? 1.2 : 0), x, y)); R.rect(18, 162, 22, 165, G_LANA[3][3]); R.linea(17, 162, 14, 160, G_LANA[3][2]); R.linea(23, 162, 26, 160, G_LANA[3][2]);
    for (let i = 0; i < 4; i++) { const x = 232 + i * 8 + (i > 1 ? 4 : 0), y = 174; R.rect(x, y - 2, x + 5, y, G_K); R.rect(x, y - 2, x + 3, y - 1, i < 2 ? hex('#8a5a34') : hex('#a84a3a')); }
  } }); }

function g_sala(R, t, o) {
  const V = g_vSala(R), l = g_lim(o.lampara ?? 1), g = (k) => g_temblor(t, k); g_alumbra(R, V, [lerp(0.35, 1, l) * g(1), l * g(2), g(3), g(4), g(5), g(6)]);
  // sombras tranquilas de los que hablan, en la pared de al lado; ellos, alrededor de su candil
  const enArco = (x, y) => g_arcoSala(x, y) && y < 129; g_sombraGente(R, 130, 129, 1.35, t, 1, 0.3, enArco); g_sombraGente(R, 182, 129, 1.2, t, 3, 0.28, enArco);
  g_conLuz(R, V, [114, 112, 190, 142], () => { g_figurita(R, 131, 136, t, 0, { sentada: true, dir: 1 }); g_figurita(R, 141, 134, t + 2, 2, { sentada: true, dir: 1 }); g_figurita(R, 167, 134, t + 1, 3, { sentada: true, dir: -1 }); g_figurita(R, 177, 136, t + 3, 5, { sentada: true, dir: -1 }); g_figurita(R, 160, 132 , t + 4, 1, { dir: -1 }); }, 0.6); g_lamparita(R, 153, 139, t, 0, 9);
  // la piedra redonda, encajada: aquí no entra nadie
  g_piedra(R, V, 242, 121, 22, 0.7, { l: [-0.5, -0.8], luz: 0.12, dentro: (x, y) => g_enArco(x, y, 242, 142, 19, 44), hueco: () => hex('#1c1418') });
  g_campo(R, 222, 98, 262, 142, (x, y) => { if (g_enArco(x, y, 242, 142, 19, 44) && !g_enArco(x - 3, y - 4, 242, 142, 19, 44)) g_osc(R, x, y, 0.6); return null; });
  // los que duermen en la litera, la cortina que apenas se mueve, y las sombras de la sala
  g_conLuz(R, V, [10, 112, 84, 134], () => { g_duerme(R, 14, 131, 32, t, 1); g_duerme(R, 48, 131, 30, t + 1.4, 2, -1); }, 0.5); g_conLuz(R, V, [6, 78, 28, 134], () => g_cortina(R, 11, 82, 12, 50, t, G_LANA[0]), 0.35);
  g_sombraGente(R, 272, 138, 1.5, t, 5, 0.2, (x, y) => y > 62 && x > 266 && x < 300); g_nichoLuz(R, 30, 104, t, l);
  g_lamparita(R, 99, 105, t, 0, 3); g_lamparita(R, 204, 105, t, 0, 4); g_farolito(R, 152, 26, t * 0.6, 1, 20, lerp(0.45, 1, l));
  g_tetera(R, 274, 160, t); g_gatoDuerme(R, 214, 158, t); g_farolito(R, 292, 150, 0, 0, 2, 0.9);
  // motas que flotan en la luz
  for (let k = 0; k < 16; k++) { const u = (t * 0.035 + h(k, 1, 190)) % 1; if (Math.sin(t * 0.9 + k * 2) > 0) { const x = Math.round(90 + h(k, 2, 190) * 130 + Math.sin(t * 0.4 + k) * 7), y = Math.round(140 - u * 100); R.pset(x, y, u_mezcla(R.pget(x, y), hex('#ffe8b0'), 0.7)); } }
  return { suelo: 162, libre: [66, 214], litera: [12, 80, 80, 132], salaFondo: [118, 66, 186, 141], piedra: [242, 121, 22], kilim: [84, 147, 220, 173], tetera: [274, 160], gato: [214, 158], lampara: [152, 53], colchon: [4, 140, 62, 157] };
}

const g_nichoLuz = (R, x, y, t, f) => g_farolito(R, x + 18, y - 20, t * 0.5, 7, 3, 0.4 + 0.6 * f);

const g_alcoba = (x, y, m = 0) => g_enArco(x, y, 164, 156, 76 + m, 104 + m, 56 + m);

function g_vSalaC(R) { return g_vista(R, 'salaC', {
  amb: [0.40, 0.33, 0.45], calida: [0.78, 0.65, 0.40], fria: [0.10, 0.20, 0.34], base: (x, y) => 0.09 + (y > 156 ? 0.05 : 0),
  frio: (x, y) => 0.6 * Math.max(0, 1 - Math.hypot(x - 210, y - 92) / 74) + 0.18,
  luces: [{ x: 66, y: 112, r: 196, f: 1.12, libre: true, p: 1.25 }, { x: 300, y: 122, r: 52, f: 0.6, libre: true }],
  pinta(S) {
    g_campo(R, 0, 0, 319, 179, (x, y) => {
      if (y >= 156) { const p = (y - 150) / 30, u = (x - 150) / (0.6 + p * 0.5); let f = 4.6 + (g_n(u / 16, y / 2.3, 201) - 0.5) * 2.4 + (g_n(u / 5, y / 1.3, 202) - 0.5) * 1.4 - (y < 159 ? 1.4 : 0) - (y === 168 ? 1.1 : 0); return g_t(G_TOBA, f, x, y); }
      if (g_alcoba(x, y)) { // el fondo de la alcoba, con surcos de pico en abanico
        const a = Math.atan2(y - 170, x - 164), r = Math.hypot(x - 164, y - 170); return g_t(G_TOBA, 4 + (g_n(x / 24, y / 16, 203) - 0.5) * 2 + (g_n(x / 6, y / 5, 204) - 0.5) * 1.1 + g_pico(a * 60 + 300, r, 205) * 0.9 - Math.max(0, 66 - y) * 0.035 - (x > 210 ? (x - 210) * 0.03 : 0) - (x < 100 ? (100 - x) * 0.09 : 0), x, y); }
      if (g_alcoba(x, y, 1)) return G_K; for (const [m, f] of [[4, 7.2], [5, 1.2], [11, 5.6], [12, 1]]) if (g_alcoba(x, y, m)) { const q = y < 108 ? Math.atan2(y - 108, x - 164) * 66 : y, z = Math.abs((q + 700) % 12 - 6); return g_t(G_TOBA, f + (m === 11 ? (z < 1.6 ? 1.7 : z < 3.2 ? -1.4 : 0.2) : 0) + (g_n(x / 4, y / 4, 206) - 0.5), x, y); }
      const calma = x > 262 && y < 56 ? 0.5 : 1; return g_t(G_TOBA, 4.5 + (g_toba(x, y, 207) - 4.6) * calma - Math.max(0, 22 - y) * 0.07 - (y > 150 ? 0.8 : 0), x, y); });
    // el friso pintado en almagre dentro de la alcoba, como los de las capillas rupestres: dientes de sierra, puntos y
    // rosetas de seis pétalos que siguen el arco, y una cenefa de rombos a la altura de las almohadas
    { const oc = g_pal('6e2e22 98402c b85a3c'), pinta = (x, y, k) => { if (h(x, y, 215) > 0.16) R.pset(x, y, u_mezcla(R.pget(x, y), oc[k], 0.78)); };
      g_campo(R, 88, 50, 240, 140, (x, y) => { if (!g_alcoba(x, y, -5) || (g_alcoba(x, y, -17) && y < 112) || y > 112) return null; const m = g_alcoba(x, y, -7) ? (g_alcoba(x, y, -13) ? (g_alcoba(x, y, -15) ? 9 : 3) : 2) : 1; if (y > 108) return null; const q = Math.atan2(y - 108, x - 164) * 60, z = Math.abs((q + 700) % 10 - 5); if (m === 1) pinta(x, y, 1); else if (m === 3) pinta(x, y, 0); else if (m === 2) { let p = 0; for (const n of [8, 9, 10, 11, 12]) if (!g_alcoba(x, y, -n)) p = p || 13 - n; if (z < (p || 0) * 0.95) pinta(x, y, z < 1.4 ? 2 : 1); } return null; });
      for (let x = 91; x < 238; x++) { if (!g_alcoba(x, 114, -2)) continue; pinta(x, 111, 1); pinta(x, 119, 1); const z = (x + 2) % 12; for (let j = 0; j < 5; j++) { const d = Math.abs(z - 6) + Math.abs(j - 2) * 1.6; if (d < 1.5 || (d > 3.2 && d < 4.8)) pinta(x, 113 + j, d < 2 ? 0 : 2); } }
      for (const [cx, cy, r] of [[164, 78, 9], [104, 98, 0], [226, 98, 0]]) if (r) g_campo(R, cx - r, cy - r, cx + r, cy + r, (x, y) => { const d = Math.hypot(x - cx, y - cy), a = Math.atan2(y - cy, x - cx); if (d < r + 0.3 && d > r - 1) pinta(x, y, 0); else if (d < (r - 2) * Math.abs(Math.cos(a * 3)) + 0.7) pinta(x, y, 1); return null; }); }
    // el respiradero alto, por donde entra el frescor azul; hornacina de los juguetes
    g_campo(R, 200, 84, 220, 106, (x, y) => (g_enArco(x, y, 210, 103, 6, 16) ? ((x - 210) % 4 === 0 ? G_K : g_t(g_pal('3a4a68 6484a8 9cc0dc d0e8f4'), 3.4 - (y - 87) * 0.16 - (x - 204) * 0.05, x, y)) : g_enArco(x, y, 210, 104, 7, 18) ? G_K : g_enArco(x, y, 210, 105, 9, 21) ? g_t(G_TOBA, 6.8, x, y) : null));
    g_nicho(R, 118, 106, 11, 22, 8); g_caballito(R, 112, 105); R.rect(26, 82, 48, 83, G_MADERA[3]); g_campo(R, 28, 84, 46, 124, (x, y) => g_kilim(x - 28, y - 84, 18, 40, 3)); for (let x = 28; x <= 46; x += 2) R.rect(x, 125, x, 127, G_LANA[4][3]); g_nicho(R, 24, 74, 9, 24, 9); g_tinaja(R, 22, 73, 5, 15, { l: 1 }); R.rect(28, 69, 32, 73, G_K); R.rect(29, 70, 31, 72, G_BARRO[5]); g_estante(R, 40, 70, 60, 31);
    // la cama: poyo tallado con rombos, colchón y dos almohadones grandes contra la pared
    g_campo(R, 92, 146, 236, 170, (x, y) => (y === 170 || x === 92 || x === 236 ? G_K : y < 150 ? g_t(G_TOBA, 7, x, y) : g_t(G_TOBA, 4.4 + (g_n(x / 8, y / 4, 208) - 0.5) * 1.6 + (Math.abs(((x - 92) % 16) - 8) + Math.abs(y - 160) * 1.1 < 6 ? 1.5 : Math.abs(((x - 92) % 16) - 8) + Math.abs(y - 160) * 1.1 < 7.6 ? -1.5 : 0) - (y > 166 ? 1 : 0), x, y)));
    g_campo(R, 98, 140, 230, 148, (x, y) => (y === 140 ? G_LANA[4][4] : y === 148 || x === 98 || x === 230 ? G_K : g_t(G_LANA[4], 2.6 - (y - 140) * 0.2 + ((x + (y >> 1)) % 9 === 0 ? -0.8 : 0), x, y)));
    for (const [x0, k] of [[124, 0], [162, 1]]) g_campo(R, x0, 122, x0 + 32, 146, (x, y) => { const i = x - x0, j = y - 122, e = Math.min(i, 32 - i) + Math.min(j, 24 - j); if (e < 3) return null; if (i === 0 || i === 32 || j === 0 || e < 4) return G_K; const r = k ? G_LANA[3] : G_LANA[0]; return e < 6.5 ? r[4] : g_t(r, 2.7 - (i - 16) * 0.05 - j * 0.03 + (Math.abs((i % 10) - 5) + Math.abs((j % 10) - 5) < 2.6 ? 1.3 : 0) + (h(x, y, 5) - 0.5) * 0.4, x, y); });
    // la peana de piedra de la lámpara, el arcón con mantas, el taburete, el arco al pasillo y la alfombra del suelo
    g_campo(R, 50, 118, 82, 164, (x, y) => { const d = Math.abs(x - 66), w = y < 123 ? 15 : y > 158 ? 13 : 8 + Math.abs(y - 141) * 0.12; return d > w ? null : d > w - 1 || y === 164 || y === 123 ? G_K : g_t(G_TOBA, (y < 121 ? 7.4 : 5.4) - (x - 66) * 0.09 + g_pico(x, y, 209) * 0.8 + (g_n(x / 5, y / 5, 210) - 0.5), x, y); });
    g_fondoArco(R, 298, 156, 15, 66, 6); R.rect(244, 140, 280, 164, G_K); g_campo(R, 245, 141, 279, 163, (x, y) => (y < 146 ? g_t(G_MADERA, 5.6 - (y - 141) * 0.3 + (g_n(x / 6, y, 211) - 0.5) * 1.4, x, y) : y === 146 ? G_K : (x - 245) % 17 < 1 ? G_MADERA[1] : Math.abs(((x - 245) % 17) - 8.5) + Math.abs(y - 154) < 5 ? G_MADERA[6] : g_t(G_MADERA, 3.8 + (g_n(x / 7, y / 1.5, 212) - 0.5) * 1.8, x, y))); g_mantas(R, 249, 139, 26, 3, 0);
    g_kilimSuelo(R, 158, 171, 168, 158, 179, 190, 2); g_cesto(R, 30, 168, 11, 12, '#d8cab0'); g_tinaja(R, 8, 166, 9, 26, { l: 1 });
    g_campo(R, 48, 82, 84, 106, (x, y) => (Math.abs(x - 66) < 5 + (106 - y) * 0.3 && g_b(x, y) < 0.7 - (106 - y) * 0.02 ? g_mul(R.pget(x, y), 0.72, 0.68, 0.7) : null));
  } }); }

function g_salaCerca(R, t, o) {
  const V = g_vSalaC(R), l = g_lim(o.lampara ?? 1), g = (k) => g_temblor(t, k), f = lerp(0.30, 1, l); g_alumbra(R, V, [f * g(1), 0.5 + 0.5 * g(2)], lerp(1.5, 0.7, l));
  // el pajarito de madera que cuelga del arco, y su sombra grande y tranquila en la pared
  const s = Math.sin(t * 0.8) * 5, gi = Math.cos(t * 0.55), ala = Math.sin(t * 1.6) * 1.5, pajaro = (x, y, k, c, c2) => { const w = Math.max(1.5, Math.abs(gi) * 6) * k, d = gi > 0 ? 1 : -1; for (let i = -Math.ceil(w); i <= w; i++) { const a = Math.sqrt(Math.max(0, 1 - (i / w) ** 2)) * 2.6 * k; for (let j = Math.round(-a); j <= a; j++) c(x + i, y + j, c2); } for (let j = 0; j < 4 * k; j++) for (let i = 0; i < 3 * k; i++) c(x - 1 * k + i - j * 0.4 * d, y - 1 * k - j * (1 + ala * 0.2), c2); for (let i = 0; i < 3.4 * k; i++) for (let j = 0; j < 2.4 * k; j++) { c(x + d * (w * 0.75 + i * 0.7), y - 2.6 * k + j, c2); c(x - d * (w + i), y - 0.6 * k + j * 0.6, c2); } };
  const vista = new Set(); pajaro(186 + s * 1.7, 94, 2.3, (x, y) => { x = Math.round(x); y = Math.round(y); const i = y * 320 + x; if (vista.has(i) || !g_alcoba(x, y) || y > 121) return; vista.add(i); if (g_enArco(x, y, 210, 105, 9, 21)) return; g_osc(R, x, y, 1 - 0.34 * f); }, 0);
  R.linea(150, 53, 150 + s, 90, G_MADERA[1]); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) pajaro(150 + s + a, 93 + b, 1.35, (x, y, c) => R.pset(Math.round(x), Math.round(y), c), G_K); pajaro(150 + s, 93, 1.35, (x, y, c) => R.pset(Math.round(x), Math.round(y), Math.round(y) < 93 && Math.abs(x - 150 - s) < 4 ? hex('#d8503c') : c), hex('#ecc078')); R.rect(147 + s, 93, 153 + s, 93, hex('#3a7aa0'));
  // el pasillo: alguien vela, sentado junto a su candil
  R.recorte([284, 94, 312, 154]); g_lamparita(R, 292, 152, t, 0, 6); g_conLuz(R, V, [284, 130, 312, 154], () => g_figurita(R, 303, 152, t * 0.5, 2, { sentada: true, dir: -1 }), 0.55); R.recorte(null);
  // la cortina de la alcoba y el gato a los pies de la cama
  g_conLuz(R, V, [224, 74, 250, 148], () => g_cortina(R, 226, 74, 13, 74, t, G_LANA[1]), 0.35);
  // LA LÁMPARA de aceite, grande, de barro, sobre la peana: la llama baja con o.lampara
  const x = 64, y = 118, perfil = [4, 8, 10, 11, 11, 11, 10, 8, 6, 7]; for (let j = 0; j < 10; j++) for (let i = -perfil[j]; i <= perfil[j]; i++) { const b = Math.abs(i) === perfil[j] || j === 0 || j === 9; R.pset(x + i, y - 9 + j, b ? G_K : j === 1 ? G_BARRO[6] : j === 4 ? (((i + 40) >> 1) % 2 ? G_BARRO[6] : G_BARRO[2]) : g_t(G_BARRO, 5 - j * 0.42 + i * 0.07, x + i, y - 9 + j)); }
  g_campo(R, x + 8, y - 11, x + 17, y - 4, (X, Y) => { const q = Y - y + 11 - Math.round((x + 17 - X) * 0.35); return q < 0 || q > 5 ? null : q === 0 || q === 5 || X === x + 17 ? G_K : G_BARRO[q < 2 ? 6 : 5]; }); R.disco(x - 13, y - 5, 4, G_K); R.disco(x - 13, y - 5, 2.8, G_BARRO[4]); R.disco(x - 13, y - 5, 1.4, G_K);
  g_halo(R, x + 14, y - 17, Math.round(lerp(9, 26, l)), lerp(0.3, 0.75, l) * g(1)); if (l > 0.02) g_llama(R, x + 14, y - 11, t, lerp(3.5, 14, l), 0, 1); else R.pset(x + 14, y - 11, hex('#e8702a')); if (l < 0.35) g_humo(R, x + 14, y - 14, t, { n: 5, alto: 26, r: 0.5, r2: 1.4, f: 0.5 * (1 - l) });
  for (let k = 0; k < 16; k++) { const u = (t * 0.03 + h(k, 1, 220)) % 1; if (Math.sin(t * 0.8 + k * 2.3) > 0) { const X = Math.round(70 + h(k, 2, 220) * 150 + Math.sin(t * 0.35 + k) * 8), Y = Math.round(140 - u * 88); R.pset(X, Y, u_mezcla(R.pget(X, Y), hex('#ffe4a8'), 0.3 + 0.45 * l)); } }
  return { suelo: 172, libre: [186, 244], cama: [92, 140, 236, 170], almohadas: [[138, 134], [176, 134]], ninos: [[133, 158], [171, 158]], manta: [112, 149, 206, 169], respiradero: [210, 95], pajaro: [150, 93], lampara: [78, 103], madre: [200, 172] };
}

// la manta de los niños, por delante de ellos: o.manta 0–1 la sube de las rodillas (0) al pecho (1); respira
function g_mantaDelante(R, t, o) { const V = g_vSalaC(R), m = g_suave(o.manta ?? 1), top = lerp(160, 152, m), x0 = 113, x1 = 205; g_conLuz(R, V, [x0 - 3, 140, x1 + 3, 172], () => { for (let x = x0; x <= x1; x++) { const u = (x - x0) / (x1 - x0), b1 = Math.exp(-(((x - 140) / 11) ** 2)), b2 = Math.exp(-(((x - 178) / 11) ** 2)), yt = Math.round(top - (b1 * (2 + 0.9 * Math.sin(t * 1.3)) + b2 * (2 + 0.9 * Math.sin(t * 1.3 + 1.6))) + 1.5 + (u < 0.05 || u > 0.95 ? 2 : 0)), yb = Math.round(168 + Math.sin(x * 0.33) * 1.2), pl = Math.sin(x * 0.42 + Math.sin(x * 0.07) * 2); for (let y = yt; y <= yb; y++) { const v = y - yt; if (v === 0 || y === yb || x === x0 || x === x1) { R.pset(x, y, G_K); continue; } if (v < 4) { R.pset(x, y, v === 1 ? G_LANA[4][4] : G_LANA[4][v === 2 ? 3 : 2]); continue; } const cx = Math.floor((x - x0) / 12), cy = Math.floor((y - top + 40) / 8), r = G_LANA[[0, 2, 1, 3, 5][(cx * 2 + cy * 3) % 5]], i = (x - x0) % 12, j = Math.floor(y - top + 40) % 8; R.pset(x, y, i === 0 || j === 0 ? r[0] : Math.abs(i - 6) + Math.abs(j - 4) < 2.5 ? r[4] : g_t(r, 2.5 + pl * 0.9 - (y - 158) * 0.06, x, y)); } } }, 0.35);
  g_conLuz(R, V, [200, 132, 232, 146], () => g_gatoDuerme(R, 216, 141, t, ['#d89a50', '#a86a30', '#f0c484']), 0.4); }
