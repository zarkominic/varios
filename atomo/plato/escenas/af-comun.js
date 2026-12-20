// Fontanería y decorados del episodio 57 (La Atlántida: los misterios de la isla que se hundió en una noche), con el canon
// del 43 (relato hablado, ATOM EN ESCENA con atom-personaje.js y PAUSAS «fíjate» en el estudio del 43), al nivel de
// episodios/ESTANDAR.md: el detalle de siempre. Reutiliza, tal cual y con su cabecera, el estudio de las pausas del 43
// (hm-comun.js: estudio, estudioDelante, c_relojArena, c_lupa) y añade los decorados de la tabla del guion:
//   A la ciudad de los anillos, el primer plano (ciudad); B la Atenas de Platón y el templo egipcio (atenas); C el fondo
//   del mar de Gela (gela); D el gabinete de Kircher (kircher); E Uppsala (uppsala); F Bimini (bimini: el mar, el fondo con
//   la «carretera» y el cuarto de Cayce); G el Triángulo (triangulo); H el Ojo del Sahara (sahara); I Santorini y Akrotiri
//   (santorini); los objetos (c_pecera con la maqueta de la ciudad, el hilo visual; c_lingote, c_mapaKircher, c_cristal)
//   y los de los gags (c_gagAF); J las pausas (el estudio del 43).
// LA LEYENDA SE PINTA COMO LEYENDA: la ciudad de los anillos y los cristales llevan un borde de sueño (un viñeteado
// dorado o una bruma) que los separa de lo real (Gela, Bimini, el Sahara, Akrotiri). NADA MORBOSO: el hundimiento y la
// erupción, siempre DE LEJOS (la ola, la columna de ceniza), sin nadie en el agua ni bajo la ceniza; en Akrotiri, calles
// vacías. SIN LETRAS Y SIN NÚMEROS EN PANTALLA salvo el año de la barra (regla del usuario, 17/12/2026): los papiros, los
// rollos, los libros y el mapa de Kircher van con trazos, ondas y dibujos, nunca texto; NINGÚN TRAZO QUE SE LEA COMO
// LETRA (en el 55 hubo 11 fallos así): los adornos, en grecas simétricas, rombos y puntos. El mapa de Kircher, con el sur
// arriba, sin nombres.
// FALLO 9 (apoyo, profundidad y escala): todo lo que está en el suelo apoya en él con su sombra; lo que está más cerca va
// más abajo y es más grande. ESCALA: una puerta, 1,3 chibis; una columna griega, unos dos chibis; un barco antiguo,
// cuatro o cinco chibis de largo.
// Personajes: ELENCO_AF (atomo/plato/kits/pixel-chibi.js) por su clave en ELENCO_CHIBI (o T.AF).
// CADA ENCUADRE TRAE DOS CÁMARAS, 'general' y 'cerca' (algunos, otra que dice su cabecera), y LA 'cerca' ES OTRA
// COMPOSICIÓN DESDE EL PRINCIPIO, no un zoom de la general. Lo que va delante de los personajes, en <x>Delante, que la
// escena llama DESPUÉS de los actores. La barra del año (x 20–170, y 0–14; las cifras bajan hasta y ≈ 20 bajo x 20–45) y
// la zona de Atom (x 278–318, y 4–44) quedan tranquilas: ni columnas con capitel, ni mástiles, ni el sol, ni el volcán
// ahí.
// Esqueletos del 20/12/2026: la primera versión de verdad la hace hacer-video-borrador.
//
//   import * as T from '/atomo/plato/escenas/af-comun.js';
//   const { E, R, M } = await T.preparar('af-gancho');
//   T.rodar(E, R, [[0, (t) => T.ciudad(R, t, { encuadre: 'anillos' })]], { año: -360 });
import { escena } from '/atomo/plato/escena.js';
import { crearRoma } from '/atomo/plato/kits/pixel-roma.js';
import * as CHIBI from '/atomo/plato/kits/pixel-chibi.js';
import { hex } from '/atomo/plato/kits/pixel-retro.js';
import { C as COV, rodar as rodarOv, primerT, cielo, arbol, bandada, viento, gato, mano, brazo, silla, visto, tinte, motas, fugaz, halcon } from '/atomo/plato/escenas/ov-comun.js';
import * as AT from '/atomo/plato/escenas/atom-personaje.js';

const { conChibi, ELENCO_CHIBI, tela } = CHIBI;
// el reparto por su nombre (ELENCO_CHIBI lo pisan las uniones posteriores: lo aprendido en el 43); por el espacio de
// nombres, para que este archivo cargue también mientras ELENCO_AF no está escrito en pixel-chibi.js
export const AF = CHIBI.ELENCO_AF ?? {};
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
    // la Atlántida de la leyenda: el mármol, el bronce, el estaño, el oricalco rojizo, la plata y el oro del templo, el
    // agua de los canales, la tierra de los anillos
    marmol: '#ece6d8', marmolS: '#b8ae9a', bronce: '#b07a3a', bronceL: '#e0a85a', estano: '#a8acb4', oricalco: '#d8603a',
    oricalcoL: '#ffb070', plata: '#d8dce4', oro: '#e8b830', oroL: '#fff0a0', canal: '#2a6aa8', canalS: '#1a4a7a', canalL: '#7ab8e8',
    // la Grecia y el Egipto antiguos: el olivo, la piedra caliza, la terracota, el papiro, el lino, el azul egipcio
    olivo: '#6a7a3a', olivoS: '#3e4a22', caliza: '#d8c8a0', terracota: '#b8603a', papiro: '#e8d8a8', lino: '#f0ece0', azulEg: '#2a6a9a',
    // el siglo XVII: el nogal, el pergamino, el latón, el ladrillo sueco, la hierba nórdica
    nogal: '#5a3a22', pergamino: '#e8d8b0', laton: '#c8a040', ladrilloS: '#9a4a32', hierbaN: '#5a8a4a',
    // el Caribe y el mar: el turquesa, la arena blanca, la roca de playa, el agua profunda
    turquesa: '#3ac8c8', turquesaS: '#1a8a9a', arenaB: '#f0e8c8', rocaPlaya: '#b8aa8a', rocaPlayaS: '#8a7e64', abismo: '#0a2a4a',
    // el Sahara: la arena, la roca de los anillos (cuarcita oscura y capas claras); Santorini: la ceniza, la toba, el cal
    arenaS: '#e8b878', arenaSS: '#c08a50', cuarcita: '#5a3a2a', ceniza: '#c8c0b0', cenizaS: '#8a8478', toba: '#d8b890', cal: '#f4f0e8',
    // el fuego y la ola
    fuego: '#ff7a2a', fuegoL: '#ffd070', ola: '#1a5a8a', olaL: '#c8e8f8',
  }),
};

export async function preparar(id) {
  const E = await escena(id, 'ep57');
  const R = conChibi(await crearRoma(document.getElementById('lienzo')));
  // la barra del año: la Antigüedad (de −1700 a 0, el templo), los sabios de los siglos XVII y XVIII (1600–1800, el
  // compás), los misterios del siglo XX (1900–2000, la ola) y hoy (2000–2027, el satélite)
  Object.assign(R.ICONOS, {
    templo: ['...#...', '..###..', '#######', '.#.#.#.', '.#.#.#.', '.#.#.#.', '#######'],
    compas: ['...#...', '..#.#..', '..#.#..', '.#...#.', '.#...#.', '#.....#', '#.....#'],
    ola: ['.......', '..###..', '.#...#.', '#..##.#', '..#..#.', '.#....#', '#######'],
    satelite: ['#.....#', '##...##', '.#.#.#.', '..###..', '.#.#.#.', '##...##', '#.....#'],
  });
  R.tramosTiempo([[-1700, 0, R.PALA.ORO ?? R.PALA.ROJO, 'templo'], [1600, 1800, R.PALA.ROJO, 'compas'], [1900, 2000, R.PALA.AZUL ?? R.PALA.ROJO, 'ola'], [2000, 2027, R.PALA.TURQUESA ?? R.PALA.AZUL ?? R.PALA.ROJO, 'satelite']]);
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

// ── A · La ciudad de los anillos (el primer plano) ────────────────────────────────────────────────────────────
// ciudad(R, t, o): LA ATLÁNTIDA DE PLATÓN, la leyenda. o.hora 'atardecer' (por omisión: el cielo naranja y violeta, el
// sol bajo a la izquierda) o 'noche' (luna, estrellas, antorchas y el brillo del templo). o.ola 0–1: en el horizonte se
// levanta UNA OLA ENORME que avanza hacia la ciudad (con 1, la cubre: DE LEJOS, sin gente). o.borde (por omisión true): el
// viñeteado dorado de leyenda. o.encuadre:
//   'anillos' (por omisión): Cámara 'general': LA CIUDAD DESDE LO ALTO, en perspectiva: tres anillos de agua azul y dos
//     de tierra verde con casas blancas, puentes de piedra que los cruzan y un canal recto hasta el mar, barcos con velas
//     en los canales, las tres murallas (bronce, estaño y la última, la de la colina central, de oricalco con su brillo
//     rojo que destella) y en el centro el TEMPLO DE POSEIDÓN, de plata y oro, con su resplandor; el mar abierto alrededor
//     y montañas al fondo. El centro del templo en x 160 (fuera de la zona de Atom). Cámara 'cerca': A RAS DEL CANAL, desde
//     un barco: un puente con su túnel delante, las murallas de bronce y de oricalco que destellan, y el templo arriba, al
//     fondo; suelo y 166 (la cubierta del barco) para chibis.
//   'templo': EL INTERIOR DEL TEMPLO de Poseidón: columnas, muros de oricalco rojizo con luz de antorchas, la estatua de
//     Poseidón en un carro (una silueta grande de bronce dorado, sin cara detallada), un altar y el recinto de los toros.
//     Cámara 'general': el recinto con sitio para los diez reyes y un toro (suelo 156). Cámara 'cerca': el altar y la
//     columna con la inscripción (trazos, nunca letras), con la luz de la antorcha; suelo 168.
export function ciudad(R, t, o = {}) { const r = esqueleto(R, t, V_CIUDAD, o, 'anillos'); if (r.encuadre === 'anillos') r.templo = r.camara === 'cerca' ? [200, 60] : [160, 96]; return r; }
const V_CIUDAD = { anillos: { general: { col: ['#e8885a', '#2a6aa8'], geo: { suelo: 180, libre: [20, 300] } }, cerca: { col: ['#e8a06a', '#1a4a7a'], geo: { suelo: 166, libre: [20, 300] } } },
  templo: { general: { col: ['#5a2a1a', '#d8603a'], geo: { suelo: 156, libre: [20, 300] } }, cerca: { col: ['#3a1a12', '#d8603a'], geo: { suelo: 168, libre: [20, 300] } } } };
export function ciudadDelante(R, t, o = {}) {}

// ── B · La Atenas de Platón y el templo egipcio ──────────────────────────────────────────────────────────────
// atenas(R, t, o): o.encuadre:
//   'academia' (por omisión): UN PATIO DE LA ACADEMIA, hacia el 360 a. C., a media tarde: olivos con su sombra
//     moteada, un pórtico de columnas dóricas, un banco de piedra, una mesa baja con rollos de papiro, tinteros y cálamos,
//     un busto, cigarras en las ramas; al fondo, la Acrópolis con el Partenón sobre su roca, lejos. Cámara 'general': el
//     patio, el banco en x 120–200 (suelo 156) para Platón sentado. Cámara 'cerca': POR ENCIMA DEL HOMBRO de Platón: el
//     rollo que escribe en primer plano (con trazos y un dibujo de anillos, sin letras), la pluma y el tintero; suelo 176.
//   'egipto': UN TEMPLO EGIPCIO de Sais: columnas papiriformes pintadas, relieves de figuras de perfil (sin jeroglíficos
//     legibles: figuras y formas), la luz que entra por arriba, un estanque, un rollo extendido en una mesa. Cámara
//     'general': la sala con dos sacerdotes y Solón (suelo 156). Cámara 'cerca': el rollo con el mapa de anillos y las
//     manos (T.mano) que lo señalan; suelo 170.
export function atenas(R, t, o = {}) { return esqueleto(R, t, V_ATENAS, o, 'academia'); }
const V_ATENAS = { academia: { general: { col: ['#9ac8e8', '#d8c8a0'], geo: { suelo: 156, libre: [20, 300] } }, cerca: { col: ['#c8b890', '#e8d8a8'], geo: { suelo: 176, libre: [20, 300] } } },
  egipto: { general: { col: ['#c89a5a', '#e8d0a0'], geo: { suelo: 156, libre: [20, 300] } }, cerca: { col: ['#a8783a', '#e8d8a8'], geo: { suelo: 170, libre: [20, 300] } } } };
export function atenasDelante(R, t, o = {}) {}

// ── C · El fondo del mar de Gela ─────────────────────────────────────────────────────────────────────────────
// gela(R, t, o): FRENTE A GELA, SICILIA, 2015, BAJO EL AGUA, A POCA PROFUNDIDAD (unos 6 m: agua turquesa y clara, mucha
// luz). Lo real, sin borde de sueño. o.lingotes 0–1 (por omisión 1): cuánto se han destapado los lingotes (0: casi
// enterrados, solo asoma un filo; 1: limpios en la arena). o.luz 0–1 (por omisión 1): la fuerza de los rayos y las
// cáusticas. o.encuadre 'fondo' (el único). Cámaras:
//   'general' (por omisión): EL PECIO EN EL FONDO. Arriba, la cara de abajo de la superficie que riela (suave, sin
//     contraste bajo la barra del año); el agua tramada en turquesas y azules, con un banco lejano de bogas en la bruma.
//     Al fondo, la llanura de arena con las «mattes» de posidonia (bancos oscuros) en la bruma. A la izquierda (x 0–80),
//     un BANCO DE POSIDONIA de cerca: el talud de rizomas pardos y fibrosos y encima las cintas verdes que se mecen. A la
//     derecha (x 262–320, y 116–154), ROCAS con esponjas naranjas, amarillas y moradas, erizos, una ESTRELLA DE MAR roja,
//     gusanos de abanico y castañuelas (pececitos negros) que revolotean. En el centro, EL PECIO de hace 2.600 años: la
//     QUILLA (x 106–232, y 144–152), la tablazón medio enterrada con sus juntas de espiga y las clavijas, los muñones de
//     las CUADERNAS, una ÁNFORA de pie con la boca rota y otras dos rotas en cascos, y a la izquierda el ANCLA DE PIEDRA
//     (x 80–96, y 140–158) con su agujero. Delante del pecio, LOS LINGOTES (c_lingote, x 138–210, y 156–168) que brillan
//     cuando les pasa un rayo de sol. Vida: rayos que bajan y se mueven, cáusticas en la arena, posidonia que ondea, un
//     banco de bogas, un dentón grande en la bruma, una medusa que late, tres sargos que cruzan, castañuelas en la roca, salpas que pastan la posidonia, un cangrejo que
//     cruza la arena de delante, burbujas que suben del pecio y partículas a tres profundidades. Suelo 160 (los buzos
//     flotan un poco por encima, con su sombra en la arena); libre [20, 300].
//   'cerca': LOS LINGOTES DE CERCA (inserto para la mano canónica con guante, T.mano): la arena con ondas grandes, cinco
//     lingotes (escala 1,6: unos 22 px) cruzados en el centro (x 120–226, y 140–172); a la izquierda un ánfora
//     tumbada y medio enterrada, con la boca desportillada (x 20–112, y 118–158) y cascos; a la derecha una tabla vieja del casco con agujeros de clavija y
//     de broma (x 236–316, y 122–150) y una estrella de mar; al fondo, en la bruma, las cuadernas y la posidonia. Vida:
//     cáusticas grandes, rayos, un banco de bogas, una medusa, una castañuela y un sargo curioso, posidonia y partículas. Con 0 < o.lingotes < 1 se
//     levanta una nubecilla de arena junto a la mano (o.mano [x, y] la mueve; por omisión, la de la geometría).
//   'subida': EL CORTE DE LA SUPERFICIE (media altura bajo el agua, media sobre ella), para «un buzo sube un lingote
//     hacia la superficie y el sol lo hace brillar; arriba, en la barca, la gente se asoma». Arriba, el cielo de Sicilia
//     tramado con nubes de tres tonos a tres velocidades y gaviotas, el SOL (x 214, y 22) con su halo, la costa de Gela en
//     la bruma (colinas, el pueblo blanco y el espigón) y el mar que centellea. LA BARCA de buceo (x 166–246; borda y 54,
//     línea de flotación y 65) se mece, con su cabina, el mástil con la bandera de buceo (azul y blanca, sin letras) que
//     ondea, la escalerilla de popa que entra en el agua y, si o.gente no es false, tres personas pequeñas (10 px) que se
//     asoman por la borda y una que señala abajo. Bajo el agua: la cara de abajo de la superficie que riela, el casco
//     sumergido que tiembla, el cabo de fondeo que baja al fondo, los rayos que bajan desde el sol, un banco de peces,
//     una medusa, burbujas, y al fondo (y 150–180) la arena con la posidonia, el pecio en la bruma y un buzo lejano y
//     pequeño (8 px) que trabaja con su linterna. o.gente false: sin la gente de la barca (la pone la escena).
// Devuelve { encuadre, camara, suelo, libre, … } con la geometría de cada cámara (ver la geometría en cada función).
export function gela(R, t, o = {}) {
  const cam = o.camara === 'cerca' ? 'cerca' : o.camara === 'subida' ? 'subida' : 'general';
  return cam === 'cerca' ? c_gCerca(R, t, o) : cam === 'subida' ? c_gSubida(R, t, o) : c_gGeneral(R, t, o);
}
const V_GELA = { fondo: { general: { col: ['#1a6a8a', '#c8b888'], geo: { suelo: 160, libre: [20, 300] } }, cerca: { col: ['#1a5a7a', '#d8c898'], geo: { suelo: 172, libre: [20, 300] } } } };
// gelaDelante(R, t, o): lo que va POR DELANTE de los actores en Gela (la escena lo llama después de ellos, con la misma
// o.camara). 'general': abajo a la izquierda una roca con un erizo y una mata alta de posidonia (x 0–30, y 146–180) y
// abajo a la derecha otra mata (x 294–320); 'cerca': cintas de posidonia de cerca en los dos bordes (x 0–18 y 302–320);
// 'subida': nada sólido. En las tres, partículas grandes desenfocadas que flotan (nunca en la zona de Atom).
export function gelaDelante(R, t, o = {}) {
  const cam = o.camara === 'cerca' ? 'cerca' : o.camara === 'subida' ? 'subida' : 'general';
  if (cam === 'general') {
    R.poligono([[0, 160], [8, 154], [18, 155], [27, 162], [30, 172], [26, 180], [0, 180]], (x, y) => c_gTono(GG.ROCA, 2.6 - (y - 154) / 12 + (c_gRuido(x / 4, y / 3, 301) - 0.5) * 1.4 - (x > 22 ? 0.6 : 0), x, y));
    R.linea(8, 154, 18, 155, GG.rocaLL); R.linea(1, 160, 8, 154, GG.rocaL);
    c_gEsponja(R, 22, 165, 2, GG.esN, 2);
    c_gErizo(R, 12, 160, t);
    for (let j = 0; j < 6; j++) c_gHoja(R, 2 + j * 3, 181, 22 + Math.round(h(j, 1, 302) * 14), t, 900 + j, 2);
    for (let j = 0; j < 5; j++) c_gHoja(R, 296 + j * 4, 181, 18 + Math.round(h(j, 2, 302) * 14), t, 940 + j, 2);
  } else if (cam === 'cerca') {
    for (let j = 0; j < 4; j++) c_gHoja(R, 1 + j * 4, 181, 40 + Math.round(h(j, 3, 302) * 24), t * 0.9, 960 + j, 3);
    for (let j = 0; j < 4; j++) c_gHoja(R, 304 + j * 4, 181, 34 + Math.round(h(j, 4, 302) * 24), t * 0.9, 980 + j, 3);
  }
  c_gMotas(R, t, 6, true);
}
// c_lingote(R, x, y, t, o): UN LINGOTE de la aleación rojiza y dorada (el «oricalco» de Gela: cobre y cinc), alargado,
// visto un poco desde arriba: la cara de arriba clara, la de delante en sombra, los cantos redondeados, la superficie
// algo picada con concreciones oscuras, una veta de luz y UN DESTELLO que le recorre el lomo con t. x, y: el centro de la
// base. o.escala (1 = 14 px de largo, 4 de alto); o.ang (inclinación en radianes); o.arena 0–1 (medio enterrado: una
// duna de arena lo tapa desde abajo); o.brillo 0–1 (le da el sol: el lomo casi blanco, un halo dorado y una estrella de
// cuatro puntas que crece; para el plano de la subida); o.fase (desfasa el destello); o.sinSombra (sin la sombra de
// debajo, cuando va en la mano); o.dk (filtro de color, para la bruma).
export function c_lingote(R, x, y, t, o = {}) {
  const s = o.escala ?? 1, ang = o.ang ?? 0, arena = Math.max(0, Math.min(1, o.arena ?? 0)), br = Math.max(0, Math.min(1, o.brillo ?? 0)), dk = o.dk || ((c) => c);
  const L = 14 * s, a = Math.max(1.6, 2.2 * s), b = Math.max(1.4, 1.9 * s), H = a + b, r = Math.max(1, 1.5 * s), O = GG.ORI, ca = Math.cos(ang), sa = Math.sin(ang);
  const fase = o.fase ?? x * 0.031 + y * 0.017, gu = ((t * 0.32 + fase) % 1.5) - 0.25;   // el destello: dónde va por el lomo (0–1)
  if (!o.sinSombra) for (let i = Math.round(-L / 2); i <= Math.round(L / 2) + 1; i++) for (let j = 0; j <= Math.max(1, Math.round(s * 0.8)); j++) { const px = Math.round(x + i * ca), py = Math.round(y + i * sa) + 1 + j; R.pset(px, py, dk(c_gMez(R.pget(px, py), GG.noche, j ? 0.18 : 0.36))); }
  c_gForma(R, x, y, ang, [-L / 2 - 1, -H - 1, L / 2 + 1, 1], (lx, ly, X, Y) => {
    if (ly > 0 || ly < -H) return null;
    // los cantos redondeados y el bisel de arriba (la cara de arriba es un poco más corta)
    const e = L / 2 - Math.abs(lx) - (ly < -b ? (ly + H < a * 0.5 ? 0.8 : 0.3) * s : 0); if (e < 0) return null;
    const dy = ly < -H + r ? -H + r - ly : ly > -r ? ly + r : 0, dx = e < r ? r - e : 0; if (dx * dx + dy * dy > r * r) return null;
    const u = (lx + L / 2) / L, hh = h(X, Y, 311 + (o.fase ? 1 : 0));
    let f;
    if (ly < -b) { // la cara de arriba, iluminada; la veta de luz y el destello
      const v = (ly + H) / a; f = 4.4 - v * 0.9 - u * 0.5 + (Math.abs(v - 0.45) < 0.22 ? 0.7 : 0);
      if (Math.abs(u - gu) < 0.07) f += 1.6; else if (Math.abs(u - gu) < 0.14) f += 0.7;
      f += br * 2.2;
    } else { // la cara de delante, en sombra, con el reflejo de la arena abajo
      const v = (ly + b) / b; f = 2.5 - v * 1.1 - u * 0.4 + (v > 0.8 ? 0.5 : 0) + br * 1.4;
      if (v < 0.25) f -= 0.6;   // el canto entre las dos caras
    }
    f += (c_gRuido(X / 2.2, Y / 1.6, 312) - 0.5) * 0.9;
    if (hh > 0.955 && br < 0.6) return dk(O[1]); if (hh > 0.93 && br < 0.6) f -= 1;   // concreciones y picaduras
    return dk(c_gTono(O, f, X, Y));
  }, dk(O[0]));
  // medio enterrado: una duna de arena que lo tapa desde abajo, más ancha que él, con el filo claro
  if (arena > 0) {
    const ARE = o.arenaCol || GG.ARENA, W = L / 2 + 3 * s;
    for (let i = Math.round(-W); i <= Math.round(W); i++) {
      const q = i / W, hm = arena * (H + 1.2) * (1 - q * q * q * q) * (0.85 + 0.3 * h(i, Math.round(x), 313));
      const px = Math.round(x + i * ca), py = Math.round(y + i * sa);
      for (let j = 0; j <= Math.round(hm); j++) R.pset(px, py - j, dk(j === Math.round(hm) ? ARE[4] : c_gTono(ARE, 2.6 - j * 0.15 + (h(px, py - j, 314) - 0.5) * 0.9, px, py - j)));
    }
  }
  // el destello: una chispa sobre el lomo y, si le da el sol, el halo y la estrella de cuatro puntas
  if (arena < 0.6) {
    const gx = Math.round(x + (gu - 0.5) * L * ca - (H - 1) * -sa), gy = Math.round(y + (gu - 0.5) * L * sa - (H - 0.5) * ca);
    if (gu > 0 && gu < 1 && Math.abs(gu - 0.5) < 0.42) { R.pset(gx, gy, dk(GG.ORI[6])); if (s >= 1.4) { R.pset(gx - 1, gy, dk(GG.ORI[5])); R.pset(gx + 1, gy, dk(GG.ORI[5])); } }
  }
  if (br > 0) {
    const cx = Math.round(x - (H * 0.6) * -sa), cy = Math.round(y - H * 0.6 * ca);
    for (let j = Math.round(-H - 4 * s); j <= Math.round(3 * s); j++) for (let i = Math.round(-L / 2 - 4 * s); i <= Math.round(L / 2 + 4 * s); i++) {
      const px = cx + i, py = cy + j, d = Math.hypot(i / (L / 2 + 4 * s), j / (H + 4 * s)); if (d > 1 || d < 0.5) continue;
      if (c_gBay(px, py) < br * (1 - d) * 0.9) R.pset(px, py, c_gMez(R.pget(px, py), GG.oroL, 0.45 * br));
    }
    const sx = Math.round(x - L * 0.18 * ca + H * sa), sy = Math.round(y - L * 0.18 * sa - H * ca), ln = Math.round((3 + 5 * br + Math.sin(t * 7) * 1.2) * Math.max(1, s * 0.8));
    for (let k = 1; k <= ln; k++) { const c = k < ln * 0.5 ? GG.blanco : GG.oroL; R.pset(sx + k, sy, c); R.pset(sx - k, sy, c); if (k <= ln * 0.7) { R.pset(sx, sy + k, c); R.pset(sx, sy - k, c); } }
    R.pset(sx, sy, GG.blanco); R.pset(sx + 1, sy + 1, GG.oroL); R.pset(sx - 1, sy - 1, GG.oroL); R.pset(sx + 1, sy - 1, GG.oroL); R.pset(sx - 1, sy + 1, GG.oroL);
  }
}
// ── D · El gabinete de Kircher ───────────────────────────────────────────────────────────────────────────────
// kircher(R, t, o): EL MUSEO DE KIRCHER EN ROMA, 1665. Devuelve la geometría ({ encuadre, camara, suelo, libre, … }).
//   Cámara 'general' (por omisión): la galería del Colegio Romano vista de frente, a media luz. Arriba, la bóveda de
//     casetones con EL COCODRILO DISECADO colgado de dos cuerdas (se mece); la cornisa con dentículos y tres pilastras de
//     piedra. A la izquierda, el gran armario de curiosidades (x 4–66): libros, amonites, una caracola, coral rojo, una
//     geoda, un pez en un tarro, el colmillo de narval, la linterna mágica (su lente parpadea), un caparazón de tortuga,
//     minerales; encima, un gato que mueve la cola. El tubo parlante de latón y un candil de pared (llama viva). En el
//     centro, LA VENTANA ARQUEADA con Roma (x 112–168, y 32–92): cielo tramado, nubes de tres tonos a tres velocidades,
//     golondrinas, la cúpula de San Pedro, tejados, un campanario, un pino piñonero y un ciprés (todo recortado al
//     cristal); su luz cae en el suelo con motas de polvo. A la derecha, el astrolabio colgado (la red gira), el reloj de
//     péndulo, la vitrina con imanes (la piedra imán sostiene una cadena de clavos que oscila), conchas y monedas, y un
//     brillo que recorre el cristal; LA MÁQUINA DE ENGRANAJES (x 270–316: tres ruedas que giran, la manivela y la pesa que
//     sube y baja). Dos globos en sus pies que giran: el celeste (x 38) y el terráqueo (x 242). El suelo de mármol en
//     damero con perspectiva. EN EL CENTRO, LA MESA GRANDE (x 104–224, tablero y 138–146, patas hasta y 157) con el ATRIL
//     INCLINADO donde está clavado EL MAPA (c_mapaKircher, x 122–206, y 114–141), libros, el tintero con la pluma, el
//     compás y una vela con su halo; debajo, una alfombra turca (y 146–172) con cenefa de rombos y un medallón.
//   Cámara 'cerca': EL MAPA EN LA MESA visto desde arriba, grande (x 44–276, y 32–148), sobre el tablero de nogal con
//     vetas; alrededor, libros, la lupa, papeles con garabatos ondulados, el reloj de arena, la vela (llama, halo, humo y
//     una polilla que la ronda); abajo, el canto de la mesa (y 162–168) y una franja de suelo (y 168–180). Suelo 170.
//   o.gira 0–1 (las dos cámaras): gira el mapa media vuelta (con 1, el norte arriba); en la 'cerca' el mapa se levanta
//     mientras gira (se encoge y su sombra se separa). Los objetos que caen están en kircherDelante.
//   o.vela (por omisión true): la vela encendida.
export function kircher(R, t, o = {}) {
  if (o.camara === 'cerca') return d_kircherCerca(R, t, o);
  const { rect, pset, linea, disco, poligono } = R, K = C.k, P = d_P();
  // el fondo fijo (bóveda, paredes, armario, vitrina, suelo, mesa y atril): se pinta una vez
  d_fijo(R, 'kircherGeneral', () => d_galeriaFija(R));
  // Roma por la ventana: cielo, nubes a tres velocidades, golondrinas y la ciudad, recortados al cristal
  d_ventanaRoma(R, t);
  // las motas de polvo que flotan en la luz de la ventana
  for (let k = 0; k < 16; k++) { const f = (h(k, 3, 571) * 60 + t * (2 + h(k, 4, 571) * 3)) % 60, x = Math.round(118 + f * 0.9 + h(k, 5, 571) * 46 + Math.sin(t * 0.7 + k) * 2), y = Math.round(98 + f * 0.95); if (Math.sin(t * 1.3 + k * 2.1) > -0.3) pset(x, y, P.mota); }
  // el cocodrilo colgado de la bóveda, que se mece
  d_cocodrilo(R, 220 + Math.sin(t * 0.7) * 1.6, 16 + Math.sin(t * 1.4) * 0.6, t);
  // el gato del armario, que mueve la cola
  d_gato(R, 50, 27, t);
  // el candil de la pared y el halo cálido que hace en el yeso
  d_llama(R, 86, 41, t, 1); d_halo(R, 86, 41, 13, 0.16 + Math.sin(t * 9) * 0.02);
  // la lente de la linterna mágica, que parpadea
  { const v = 0.5 + 0.5 * Math.sin(t * 5.3) * Math.sin(t * 2.1); disco(60, 80, 2, v > 0.3 ? P.latonL : P.laton); if (v > 0.6) pset(59, 79, C.blanco); }
  // el astrolabio: la red con sus puntas de estrella gira despacio y la alidada va y viene
  d_astrolabio(R, 204, 52, t);
  // el reloj de péndulo: las agujas y el péndulo
  d_relojPendulo(R, 244, t);
  // la vitrina: la piedra imán con su cadena de clavos que oscila y el brillo que recorre el cristal
  { const a = Math.sin(t * 2.2) * 0.25; let x = 232, y = 88; for (let k = 0; k < 4; k++) { const nx = x + Math.round(Math.sin(a) * 3 * (k + 1) / 2), ny = y + 2 + k * 2; linea(nx - 1, ny, nx + 1, ny, P.hierro); pset(nx, ny + 1, P.hierroL); } }
  { const g = ((t * 22) % 150) - 30; for (let k = 0; k < 4; k++) { const gx = Math.round(188 + g + k), yy0 = 77, yy1 = 99; if (gx > 187 && gx < 257) for (let y = yy0; y <= yy1; y++) d_aclara(R, gx + Math.round((y - yy0) * 0.3), y, k === 1 || k === 2 ? 0.2 : 0.1, [230, 240, 255]); } }
  // los dos globos, que giran
  d_globo(R, 38, 120, 10, t * 0.25, 'celeste'); d_globo(R, 242, 118, 11, t * 0.35, 'tierra');
  // la máquina de engranajes: tres ruedas que engranan, la manivela y la pesa
  d_maquina(R, t);
  // la vela de la mesa
  if (o.vela !== false) { d_llama(R, 219, 125, t, 0.8); d_halo(R, 219, 124, 18, 0.14 + Math.sin(t * 7) * 0.02); }
  // EL MAPA en el atril inclinado, y las chinchetas de latón en sus esquinas
  const m = c_mapaKircher(R, 164, 127, t, { ancho: 84, alto: 42, aplasta: 0.64, gira: o.gira ?? 0, pequeno: true });
  if (!(o.gira > 0 && o.gira < 1)) for (const [px, py] of [[124, 115], [204, 115], [124, 139], [204, 139]]) { pset(px, py, P.latonL); pset(px + 1, py + 1, P.latonS); }
  // la pluma en el tintero, que tiembla un poco
  { const s = Math.round(Math.sin(t * 1.7) * 0.6); linea(210, 140, 205 + s, 128, P.pluma); linea(206 + s, 128, 203 + s, 124, P.plumaL); pset(204 + s, 127, P.plumaS); }
  return { encuadre: 'galeria', camara: 'general', suelo: 156, libre: [56, 270], mesa: [104, 224, 138], atril: [118, 210, 110, 144], mapa: m, ventana: [112, 32, 168, 92], kircher: [96, 156], tintero: [210, 142], vela: [219, 125] };
}
const V_KIRCHER = { galeria: { general: { col: ['#3a2a1a', '#8a6a4a'], geo: { suelo: 156, libre: [20, 300] } }, cerca: { col: ['#5a3a22', '#e8d8b0'], geo: { suelo: 170, libre: [20, 300] } } } };
// kircherDelante(R, t, o): lo que va POR DELANTE de los personajes (la escena lo llama después de los actores).
//   'general' (por omisión): el primer término: abajo a la izquierda, la pila de infolios con una caracola y un cofrecito
//     de latón encima (x 0–40, y 151–180); abajo a la derecha, la esfera armilar en su pie torneado (x 286–318,
//     y 132–180), cuyos aros giran despacio. No tapan la zona de juego (x 56–270).
//   'cerca': EL GAG 3: el tintero, el compás y la amonita que estaban sobre el mapa. Con o.gira 0 están quietos encima
//     del mapa; al girar, primero giran con él y luego, uno tras otro, resbalan, saltan del borde y caen al suelo (y ≈
//     176), donde rebotan y se quedan: el tintero volcado con su charquito de tinta, el compás abierto y la amonita
//     rodando. o.caida 0–1 manda el reloj de la caída si la escena lo quiere aparte (por omisión sale de o.gira).
//     o.objetos false: sin objetos.
export function kircherDelante(R, t, o = {}) {
  const P = d_P();
  if (o.camara === 'cerca') { if (o.objetos !== false) d_objetosMapa(R, t, o); return; }
  const { rect, pset, linea, disco, poligono } = R, K = C.k;
  // la pila de infolios en el suelo, con un cofrecito de latón y una caracola encima
  const libros = [[0, 40, 170, P.libro[0]], [2, 36, 165, P.libro[1]], [-2, 34, 160, P.libro[3]]];
  for (const [x0, x1, y, c] of libros) { rect(x0, y, x1, y + 5, K); rect(x0 + 1, y + 1, x1 - 1, y + 4, c); rect(x0 + 1, y + 1, x1 - 1, y + 1, d_mezcla(c, C.blanco, 0.3)); rect(x1 - 4, y + 1, x1 - 1, y + 4, P.papel); for (let x = x1 - 4; x < x1; x++) pset(x, y + 2 + (x & 1), P.papelS); pset(x0 + 6, y + 3, P.oro); pset(x0 + 12, y + 3, P.oro); }
  rect(0, 176, 44, 179, P.sueloSombra);
  rect(8, 151, 24, 159, K); rect(9, 152, 23, 159, P.nogal); rect(9, 152, 23, 153, P.nogalL); rect(15, 154, 17, 156, P.laton); pset(16, 155, K); rect(9, 157, 23, 157, P.latonS);
  poligono([[26, 159], [34, 151], [37, 154], [33, 159]], P.concha); linea(27, 158, 34, 152, P.conchaS); pset(35, 153, P.conchaL);
  // la esfera armilar en su pie torneado, en primer término a la derecha
  const cx = 302, cy = 144;
  rect(294, 176, 310, 179, K); rect(295, 177, 309, 179, P.nogal); rect(295, 177, 309, 177, P.nogalL);
  rect(300, 160, 304, 176, K); rect(301, 160, 303, 176, P.nogal); rect(301, 160, 301, 176, P.nogalL); disco(302, 166, 3, P.nogalS); disco(302, 165, 2, P.nogal);
  for (let k = 0; k < 3; k++) { const a = t * 0.3 + k * 1.05, rx = Math.abs(Math.cos(a)) * 13 + 1; d_elipse(R, cx, cy, rx, 13, k === 1 ? P.latonL : P.laton); }
  d_elipse(R, cx, cy, 13, 4, P.latonS); d_elipse(R, cx, cy - 1, 13, 13, P.laton);
  disco(cx, cy, 3, K); disco(cx, cy, 2, P.azulMapa); pset(cx - 1, cy - 1, C.blanco);
  linea(cx - 9, cy + 11, cx + 9, cy - 11, P.latonS);
  rect(298, 157, 306, 159, K); rect(299, 157, 305, 158, P.laton);
}
// c_mapaKircher(R, x, y, t, o): EL MAPA DE KIRCHER (Mundus Subterraneus, 1665), centrado en (x, y): papel viejo con
// manchas, el marco de grecas (rombos y puntos), el océano lavado de verde agua con olas grabadas que se mecen y las
// líneas de rumbo que salen de la rosa de los vientos, la ATLÁNTIDA como una isla enorme en el centro (lomas sombreadas,
// ríos azules, el filo verde de la costa), y CON EL SUR ARRIBA: a la izquierda (el este), África arriba y la península
// ibérica abajo con el estrecho entre las dos; a la derecha, América con las islas del Caribe. La rosa de los vientos
// marca el norte HACIA ABAJO (la punta con la flor). Un galeón cruza despacio y una serpiente marina asoma sus jorobas
// (solo si el mapa es grande). Sin nombres ni letras. o.ancho y o.alto (por omisión 120 × 80 por o.escala); o.gira 0–1:
// gira media vuelta alrededor del centro (con 1, el norte arriba); o.levanta 0–1: lo encoge como si se alzara de la mesa
// y separa su sombra (la 'cerca' de kircher lo hace sola al girar); o.aplasta (por omisión 1): achata en vertical (un
// atril inclinado). Devuelve { cx, cy, ang, esc, izq, der, arriba, abajo }: los puntos medios de los bordes, para las
// manos.
export function c_mapaKircher(R, x, y, t, o = {}) {
  const s = o.escala ?? 1, w = Math.round(o.ancho ?? 120 * s), hh = Math.round(o.alto ?? 80 * s);
  const base = d_mapaBase(w, hh), g = Math.max(0, Math.min(1, o.gira ?? 0)), ang = Math.PI * (g < 0.5 ? 2 * g * g : 1 - 2 * (1 - g) * (1 - g));
  const lev = o.levanta ?? 0, esc = (o.esc ?? 1) * (1 - 0.36 * lev), ap = o.aplasta ?? 1;
  // la capa viva: olas que se mecen, el galeón y la serpiente, pintados sobre una copia del papel
  const arr = d_mapaVivo(base, w, hh, t);
  const ca = Math.cos(ang), sa = Math.sin(ang), rad = Math.hypot(w, hh) / 2 * esc + 2;
  const x0 = Math.max(0, Math.floor(x - rad)), x1 = Math.min(319, Math.ceil(x + rad)), y0 = Math.max(0, Math.floor(y - rad * ap)), y1 = Math.min(179, Math.ceil(y + rad * ap));
  const dentro = (px, py) => { const dx = (px - x) / esc, dy = (py - y) / (esc * ap), u = ca * dx + sa * dy + w / 2, v = -sa * dx + ca * dy + hh / 2; return u >= 0 && v >= 0 && u < w && v < hh ? (Math.floor(v) * w + Math.floor(u)) : -1; };
  // la sombra que deja en la mesa (más lejos cuanto más se levanta)
  const sx = Math.round(2 + lev * 10), sy = Math.round(2 + lev * 12);
  for (let py = y0; py <= Math.min(179, y1 + sy); py++) for (let px = x0; px <= Math.min(319, x1 + sx); px++) if (dentro(px - sx, py - sy) >= 0 && dentro(px, py) < 0) { const c = R.pget(px, py); if (c && ((px + py) & 1 || lev < 0.5)) R.pset(px, py, d_mezcla(c, C.k, 0.35 + 0.15 * (1 - lev))); }
  for (let py = y0; py <= y1; py++) for (let px = x0; px <= x1; px++) { const i = dentro(px, py); if (i >= 0) R.pset(px, py, arr[i]); }
  const pt = (u, v) => [Math.round(x + (ca * u - sa * v) * esc), Math.round(y + (sa * u + ca * v) * esc * ap)];
  return { cx: x, cy: y, ang, esc, izq: pt(-w / 2, 0), der: pt(w / 2, 0), arriba: pt(0, -hh / 2), abajo: pt(0, hh / 2) };
}
// ── E · Uppsala ──────────────────────────────────────────────────────────────────────────────────────────────
export function uppsala(R, t, o = {}) {
  const cam = o.camara === 'cerca' ? 'cerca' : 'general', cerca = cam === 'cerca', inc = Math.max(0, Math.min(1, o.incendio ?? 0)), B = R.buf;
  const capa = e_capaUP(R, cam), hor = cerca ? 106 : 88;
  B.set(capa.cielo);
  e_nubesUP(R, t, hor, cerca);
  bandada(R, t, { tipo: 'golondrina', n: 4, y: cerca ? 62 : 56, cada: 10, v: 34 });
  bandada(R, t, { tipo: 'golondrina', n: 3, y: cerca ? 48 : 46, cada: 13, v: 26, semilla: 3, d: -1 });
  if (inc > 0) e_resplandorUP(R, t, cerca, inc);
  // la tierra fija encima (lo que no es VACIO): una sola pasada desde la aguja más alta
  { const L = capa.tierra; for (let i = capa.y0 * 320; i < 57600; i++) { const c = L[i]; if (c !== E_VACIO) B[i] = c; } }
  e_vientoUP(R, t, capa.perfil, cerca ? 168 : 150, cerca ? 2 : 1);
  if (inc > 0) e_fuegoUP(R, t, cerca, inc);
  return cerca ? e_vidaCercaUP(R, t, o, inc) : e_vidaGeneralUP(R, t, o, inc);
}
const V_UPPSALA = { tumulos: { general: { col: ['#a8d0f0', '#5a8a4a'], geo: { suelo: 154, libre: [20, 300] } }, cerca: { col: ['#b8d8f0', '#4a7a3a'], geo: { suelo: 172, libre: [20, 300] } } } };
// lo que va por delante de los personajes (la escena lo llama DESPUÉS de los actores): en 'general', matas altas de hierba
// con flores en las dos esquinas de abajo y unas espigas sueltas en el borde inferior (y ≥ 170, nunca sobre los pies de
// suelo 154); en 'cerca', hierba alta que se mece en las esquinas (x < 34 y x > 286) y en el borde de abajo (y ≥ 175).
export function uppsalaDelante(R, t, o = {}) {
  const cerca = o.camara === 'cerca', s = cerca ? 1.5 : 1;
  const matas = cerca ? [[4, 180, 9], [16, 180, 7], [28, 181, 6], [292, 181, 6], [304, 180, 8], [316, 180, 9]] : [[3, 180, 7], [13, 181, 6], [24, 181, 5], [296, 181, 5], [306, 180, 6], [316, 180, 7]];
  for (const [x, y, n] of matas) e_mataUP(R, x, y, n, t, s);
  for (let x = 40; x < 280; x += 9) { const a = Math.round(Math.sin(t * 2.1 + x * 0.13) * 1.2), y0 = cerca ? 175 : 176 + (x % 3);
    R.linea(x, 180, x + a, y0, U.hierbaS); R.pset(x + a, y0, U.hierbaL); if ((x / 9 | 0) % 4 === 0) R.pset(x + a, y0 - 1, (x / 9 | 0) % 8 ? U.boton : U.flor); }
}
// ── F · Bimini ───────────────────────────────────────────────────────────────────────────────────────────────
// bimini(R, t, o): o.encuadre:
//   'mar' (por omisión): BIMINI, BAHAMAS, SEPTIEMBRE DE 1968, la superficie: el mar turquesa con la sombra oscura de la
//     hilera de bloques bajo el agua, una barca de pesca de madera con un motor fueraborda, la playa blanca con palmeras y
//     casitas, nubes de verano. Cámara 'general': la barca en x 100–200 con buzos (suelo 150 en la barca). Cámara 'cerca':
//     A RAS DEL AGUA, la borda de la barca y un buzo que se deja caer de espaldas; suelo 170.
//   'fondo': BAJO EL AGUA: la «CARRETERA» DE BLOQUES (piedras grandes, casi rectangulares, alineadas, con las grietas
//     entre ellas, algas y erizos), que se pierde a lo lejos en el azul; arena, peces tropicales, rayos de sol, una raya
//     que pasa. o.grietas 0–1: el dibujo de la pausa (una losa que se agrieta en bloques). Cámara 'general': la hilera en
//     perspectiva hacia el fondo, sitio para Atom y un buzo nadando (suelo 160). Cámara 'cerca': dos bloques de cerca con
//     la grieta y la arena; suelo 172.
//   'cuarto': EL CUARTO DE CAYCE, hacia 1940: un diván con una manta, una lámpara de pie, cortinas, una mesita con la
//     máquina de escribir de la taquígrafa, cuadros, una ventana con el atardecer; o.sueno 0–1: sobre el diván, como en
//     una nube de sueño, un mapa del Caribe con una isla que se enciende. Cámara 'general': el cuarto (suelo 156). Cámara
//     'cerca': Cayce tumbado en el diván y la nube de sueño (suelo 166).
export function bimini(R, t, o = {}) { return esqueleto(R, t, V_BIMINI, o, 'mar'); }
const V_BIMINI = { mar: { general: { col: ['#8ad0f0', '#3ac8c8'], geo: { suelo: 150, libre: [20, 300] } }, cerca: { col: ['#9ad8f0', '#2ab8c0'], geo: { suelo: 170, libre: [20, 300] } } },
  fondo: { general: { col: ['#1a8a9a', '#b8aa8a'], geo: { suelo: 160, libre: [20, 300] } }, cerca: { col: ['#1a7a8a', '#c8b898'], geo: { suelo: 172, libre: [20, 300] } } },
  cuarto: { general: { col: ['#5a4a3a', '#8a6a4a'], geo: { suelo: 156, libre: [20, 300] } }, cerca: { col: ['#4a3a2a', '#9a7a5a'], geo: { suelo: 166, libre: [20, 300] } } } };
export function biminiDelante(R, t, o = {}) {}

// ── G · El Triángulo ─────────────────────────────────────────────────────────────────────────────────────────
// triangulo(R, t, o): o.encuadre:
//   'noche' (por omisión): EL MAR DE NOCHE entre Florida, Bermudas y Puerto Rico: olas con la luz de la luna, tres faros
//     lejanos en tres puntos del horizonte (el triángulo, sin dibujarlo con líneas ni letras), un barco de carga con sus
//     luces que pasa tranquilo, un avión con sus luces de posición en el cielo, nubes. Cámara 'general': el mar abierto
//     con el barco (Atom puede ir en una barquita en primer plano: suelo 166). Cámara 'cerca': LA BRÚJULA en la mano de
//     Atom en primer plano (el gag 6) con el mar detrás; suelo 176.
//   'abismo': EL FONDO DEL MAR, la leyenda: columnas caídas, escalones de templo y UN CRISTAL enorme y facetado (c_cristal)
//     que brilla y lanza un rayo hacia arriba, con un borde de sueño. Cámara 'general' y 'cerca' (el cristal grande).
export function triangulo(R, t, o = {}) { return esqueleto(R, t, V_TRI, o, 'noche'); }
const V_TRI = { noche: { general: { col: ['#0a1a3a', '#1a3a6a'], geo: { suelo: 166, libre: [20, 300] } }, cerca: { col: ['#0a1a3a', '#2a4a7a'], geo: { suelo: 176, libre: [20, 300] } } },
  abismo: { general: { col: ['#0a2a4a', '#1a4a6a'], geo: { suelo: 160, libre: [20, 300] } }, cerca: { col: ['#0a2a4a', '#3a8aaa'], geo: { suelo: 172, libre: [20, 300] } } } };
export function trianguloDelante(R, t, o = {}) {}
// c_cristal(R, x, y, t, o): UN CRISTAL enorme de la leyenda, facetado, translúcido, con brillos que giran y un rayo que
// sube; o.escala (1 = 30 px de alto); o.brillo 0–1.
export function c_cristal(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.poligono([[x, y - 30 * s], [x + 8 * s, y], [x - 8 * s, y]], hex('#9ae8f0')); }

// ── H · El Ojo del Sahara ────────────────────────────────────────────────────────────────────────────────────
// sahara(R, t, o): LA ESTRUCTURA DE RICHAT, MAURITANIA. o.encuadre:
//   'espacio' (por omisión): DESDE EL ESPACIO: el desierto ocre y rosado con los ANILLOS concéntricos de roca oscura y
//     clara (no perfectos, con sus irregularidades, un poco alargados), dunas alrededor, el borde curvo de la Tierra
//     arriba con la atmósfera azul y un satélite que pasa (fuera de la zona de Atom). o.cupula 0–1: la animación de la
//     pausa: una cúpula de capas de roca sube del suelo y el viento y el agua la van gastando hasta dejar los anillos.
//     Cámara 'general': los anillos enteros en el centro (unos 200 px de ancho). Cámara 'cerca': A RAS DE SUELO, dentro del
//     Ojo: una cresta de cuarcita oscura en primer plano, el valle de arena y la siguiente cresta al fondo, con una
//     caravana pequeña o un todoterreno lejos; suelo 160.
export function sahara(R, t, o = {}) { return esqueleto(R, t, V_SAHARA, o, 'espacio'); }
const V_SAHARA = { espacio: { general: { col: ['#0a0a1a', '#c08a50'], geo: { suelo: 180, libre: [20, 300] } }, cerca: { col: ['#e8c890', '#c08a50'], geo: { suelo: 160, libre: [20, 300] } } } };
export function saharaDelante(R, t, o = {}) {}

// ── I · Santorini y Akrotiri ─────────────────────────────────────────────────────────────────────────────────
// santorini(R, t, o): o.encuadre:
//   'isla' (por omisión): SANTORINI HACE UNOS TRES MIL SEISCIENTOS AÑOS, desde el mar: la isla en anillo alrededor de su
//     mar interior con un islote en el centro, pueblos de casas claras en la ladera, barcos con vela; o.erupcion 0–1: el
//     volcán del centro estalla con una columna enorme de ceniza que sube y se abre (de lejos), el cielo oscurece, y con 1
//     el centro se ha hundido en el mar; barcos que se alejan a tiempo. La columna, fuera de la zona de Atom. Cámara
//     'general': la isla entera. Cámara 'cerca': un barco que huye en primer plano con la vela hinchada (suelo 166 en la
//     cubierta) y la columna al fondo.
//   'akrotiri': AKROTIRI EN 1967: la excavación con su techo de lona, calles de la ciudad de la Edad del Bronce que salen
//     de la ceniza, casas de dos y tres pisos con sus ventanas y escaleras, tinajas en hilera, cestas, carretillas, una
//     escalera de mano, y en una pared el FRESCO (barcos, delfines y golondrinas sobre fondo blanco); las calles VACÍAS.
//     Cámara 'general': la calle excavada con Marinatos y los excavadores (suelo 156). Cámara 'cerca': EL FRESCO de cerca,
//     con la mano de un excavador que le quita el polvo con un pincel; suelo 172.
export function santorini(R, t, o = {}) { return esqueleto(R, t, V_SANTO, o, 'isla'); }
const V_SANTO = { isla: { general: { col: ['#8ac0e8', '#2a6aa8'], geo: { suelo: 180, libre: [20, 300] } }, cerca: { col: ['#9a8a7a', '#2a6aa8'], geo: { suelo: 166, libre: [20, 300] } } },
  akrotiri: { general: { col: ['#d8c8a8', '#c8b090'], geo: { suelo: 156, libre: [20, 300] } }, cerca: { col: ['#f0e8d8', '#c8b090'], geo: { suelo: 172, libre: [20, 300] } } } };
export function santoriniDelante(R, t, o = {}) {}

// ── El hilo visual y los gags ────────────────────────────────────────────────────────────────────────────────
// c_pecera(R, x, y, t, o): UNA PECERA rectangular de cristal sobre la mesa del estudio, con agua, arena, una planta y
// burbujas, y dentro LA MAQUETA DE LA CIUDAD DE LOS ANILLOS (anillos de agua y tierra, el templo en el centro, casitas);
// o.hunde 0–1: cuánto se ha hundido la maqueta (0: asoma entera sobre el agua; 1: entera bajo el agua); o.pez true: un
// pececito naranja que nada por el templo (el gag 7, en el cierre). o.escala (1 = 40×28 px). x el centro, y el tablero.
export function c_pecera(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 20 * s, y - 28 * s, x + 20 * s, y, hex('#7ac8e8')); }
// c_gagAF(R, x, y, t, o): o.tipo:
//   'pluma': UN CÁLAMO de caña con su tintero; o.rota 0–1: se le rompe la punta (el gag 1).
//   'iman': UN IMÁN de herradura rojo con las puntas plateadas; o.pega 0–1 (el gag 2).
//   'cinta': UNA CINTA DE MEDIR de tela del siglo XVII, enrollada en su carrete, que se desenrolla; o.largo (px).
//   'despertador': UN DESPERTADOR de campanas que salta al sonar; o.suena 0–1 (el gag 5).
//   'brujula': UNA BRÚJULA de latón; o.gira (velocidad) y o.sale 0–1: sale volando (el gag 6).
//   'cebolla': MEDIA CEBOLLA con sus anillos (la pausa del Sahara).
//   o.escala en todos.
export function c_gagAF(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 3 * s, y - 3 * s, x + 3 * s, y, C.laton); }

// LOS LINGOTES de la escena general: [x, y (la base), ángulo, k]; y los de cerca, con su escala
const G_LING = [[146, 160, -0.08, 0], [163, 158, 0.06, 1], [180, 161, -0.12, 2], [197, 159, 0.1, 3], [154, 166, 0.04, 4], [173, 167, -0.05, 5], [192, 167, 0.14, 6], [208, 165, -0.2, 7], [140, 168, 0.3, 8]];

const G_LINGC = [[150, 150, -0.1, 0], [182, 152, 0.07, 1], [136, 162, 0.14, 2], [170, 165, -0.04, 3], [204, 168, 0.1, 4]];

// la paleta de Gela: el agua somera de arriba abajo, la arena dorada verdosa, la roca, la posidonia, los rizomas, la
// madera vieja del pecio, el barro de las ánforas, el oricalco, las esponjas, los peces, el cielo y la barca
const GG = (() => {
  const P = pal({
    noche: '#0a2234', blanco: '#f6fcff', rayo: '#d4f4ff', oroL: '#fff0a0',
    arenaSS: '#5e6e62', arenaS: '#82907a', arena: '#a8ac8a', arenaL: '#c8c69e', arenaLL: '#e2dcb6',
    rocaSS: '#1e2e36', rocaS: '#34484e', roca: '#4c6266', rocaL: '#6c8484', rocaLL: '#92aaa6',
    pos0: '#103628', pos1: '#1c4e34', pos2: '#2c6a3e', pos3: '#488846', posP: '#9a944e',
    riz0: '#2a1e16', riz1: '#4a3626', riz2: '#6a523a', riz3: '#8a6e4e',
    madS: '#1a1612', madN: '#2e261e', mad: '#46382a', madL: '#66543e', madLL: '#84704e',
    anfSS: '#40261e', anfS: '#643c2e', anf: '#8c5c44', anfL: '#b47e60', conc: '#c8c4b0', concV: '#7a8a5e',
    esN: '#d8743a', esA: '#ccae3c', esM: '#8a4a8e', estrella: '#c8442a', estrellaL: '#ee7a4a', gusano: '#e8e0c8',
    pezS: '#3e566a', pez: '#9ab4c4', pezL: '#dde8ee', castS: '#141c2c', cast: '#22304a', castL: '#34466a',
    salpa: '#8e9c86', salpaL: '#d8c262', cangrejo: '#a8542e', cangrejoL: '#d88a50',
    cielo0: '#4a96d8', cielo1: '#68aee2', cielo2: '#8cc4ec', cielo3: '#b4daf2', cielo4: '#d6ecf6',
    nube0: '#f6fbff', nube1: '#dbe8f2', nube2: '#b4c8da', sol: '#fffbe0', solH: '#fff2b0',
    mar0: '#1c5e9a', mar1: '#2a74b0', mar2: '#4290c4', mar3: '#7ab8e0', espuma: '#eaf6fc',
    costa0: '#9aa49a', costa1: '#b4b4a0', costa2: '#c8c4ae', casa: '#e8eae4', casaS: '#b4bcc0',
    casco: '#eef0ec', cascoS: '#b8c0c4', franja: '#2a5a9a', antifouling: '#9a3a2e', cabina: '#dfe4e2', vidrio: '#2e4a5e',
    piel: '#e8b48a', pielS: '#b8805a', camisa1: '#d84a3a', camisa2: '#3a7ac8', camisa3: '#e8c040', pelo: '#3a2a1e', neopreno: '#1e2428',
  });
  P.AGUA = ['#86d6e2', '#6ac6dc', '#52b2d2', '#3e9ec6', '#3088b6', '#2474a4', '#1c6290', '#16507a'].map(hex);
  P.ARENA = [P.arenaSS, P.arenaS, P.arena, P.arenaL, P.arenaLL];
  P.ROCA = [P.rocaSS, P.rocaS, P.roca, P.rocaL, P.rocaLL];
  P.POS = [P.pos0, P.pos1, P.pos2, P.pos3, P.posP];
  P.RIZ = [P.riz0, P.riz1, P.riz2, P.riz3];
  P.MAD = [P.madS, P.madN, P.mad, P.madL, P.madLL];
  P.ANF = [P.anfSS, P.anfS, P.anf, P.anfL];
  P.ORI = ['#3a140c', '#6a2614', '#9a401e', '#c6602c', '#e6884a', '#ffbe7a', '#fff2cc'].map(hex);
  P.CIELO = [P.cielo0, P.cielo1, P.cielo2, P.cielo3, P.cielo4];
  P.MAR = [P.mar0, P.mar1, P.mar2, P.mar3];
  return P;
})();

// mezcla dos colores: a = 0 deja c, a = 1 da d
function c_gMez(c, d, a) {
  const r = c & 255, g = (c >> 8) & 255, b = (c >> 16) & 255;
  return (0xff000000 | (Math.round(b + (((d >> 16) & 255) - b) * a) << 16) | (Math.round(g + (((d >> 8) & 255) - g) * a) << 8) | Math.round(r + ((d & 255) - r) * a)) >>> 0;
}

// la trama ordenada 4 × 4 (umbral 0–1 por píxel) y un tono de una rampa tramado (f continuo de 0 a n − 1)
const c_gBAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

const c_gBay = (x, y) => (c_gBAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16;

const c_gTono = (cols, f, x, y) => cols[Math.max(0, Math.min(cols.length - 1, Math.floor(f + c_gBay(x, y))))];

// ruido suave (interpolado) sobre la función h
function c_gRuido(x, y, k = 0) {
  const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
  const a = h(xi, yi, k), b = h(xi + 1, yi, k), c = h(xi, yi + 1, k), d = h(xi + 1, yi + 1, k);
  return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
}

// una capa fija por lienzo y clave: se pinta una vez en un búfer de R.nuevo() y luego se copia cada fotograma
const c_gCACHE = new WeakMap();

function c_gCapa(R, clave, dibuja) {
  let m = c_gCACHE.get(R); if (!m) c_gCACHE.set(R, (m = {}));
  if (!m[clave]) { const b = R.nuevo(), prev = R.usar(b); m[clave] = { b, extra: dibuja(b) }; R.usar(prev); }
  return m[clave];
}

// una figura girada: recorre su caja, pasa cada píxel a coordenadas locales (girado ang alrededor de x0, y0) y pinta lo
// que devuelve fn(lx, ly, x, y) (un color o null); borde: el contorno de un píxel alrededor
function c_gForma(R, x0, y0, ang, [lx0, ly0, lx1, ly1], fn, borde) {
  const c = Math.cos(ang), s = Math.sin(ang), W = [];
  for (const [a, b] of [[lx0, ly0], [lx1, ly0], [lx0, ly1], [lx1, ly1]]) W.push([x0 + a * c - b * s, y0 + a * s + b * c]);
  const X0 = Math.floor(Math.min(...W.map((p) => p[0]))) - 1, X1 = Math.ceil(Math.max(...W.map((p) => p[0]))) + 1, Y0 = Math.floor(Math.min(...W.map((p) => p[1]))) - 1, Y1 = Math.ceil(Math.max(...W.map((p) => p[1]))) + 1;
  const loc = (x, y) => { const dx = x - x0, dy = y - y0; return [dx * c + dy * s, -dx * s + dy * c]; };
  for (let y = Math.max(0, Y0); y <= Math.min(179, Y1); y++) for (let x = Math.max(0, X0); x <= Math.min(319, X1); x++) {
    const [lx, ly] = loc(x, y), col = fn(lx, ly, x, y);
    if (col != null) { R.pset(x, y, col); continue; }
    if (borde != null) for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const [ax, ay] = loc(x + i, y + j); if (fn(ax, ay, x + i, y + j) != null) { R.pset(x, y, borde); break; } }
  }
}

// un ánfora (cuello con dos asas, panza y pie en punta) de largo L, girada ang, con el barro sombreado y concreciones;
// o.rota 0–1: le falta la boca hasta ahí (el hueco oscuro); o.corte 0–1: está rota por la panza desde ahí (queda el
// cuello con las asas y el hombro, con el canto roto y el hueco oscuro por dentro); o.dk: la bruma
function c_gAnfora(R, cx, cy, ang, L, o = {}) {
  const dk = o.dk || ((c) => c), rota = o.rota ?? 0, corte = o.corte ?? 2, cs = Math.cos(ang);
  const prof = (q) => (q < 0.05 ? 0.12 : q < 0.24 ? 0.075 : q < 0.34 ? 0.075 + (q - 0.24) / 0.1 * 0.15 : q < 0.7 ? 0.225 - (q - 0.34) * 0.12 : q < 0.95 ? 0.18 * (1 - (q - 0.7) / 0.25) + 0.035 : 0.035);
  const asa = (q, a) => q > 0.07 && q < 0.3 && ((a > 0.13 * L && a < 0.165 * L) || (q < 0.11 && a > 0.07 * L && a < 0.165 * L));
  c_gForma(R, cx, cy, ang, [-L / 2, -0.24 * L, L / 2, 0.24 * L], (u, v, x, y) => {
    const q = u / L + 0.5, w = prof(q) * L, a = Math.abs(v);
    if (q < 0 || q > 1 || (a > w && !asa(q, a))) return null;
    if (q < rota + 0.03 * Math.sin(v * 1.7)) return null;
    if (rota > 0 && q < rota + 0.06 && a < w - 1.2) return dk(GG.noche);
    const qc = corte + 0.035 * Math.sin(v * 0.9) + 0.02 * Math.sin(v * 2.3); if (q > qc) return null;
    if (corte < 1 && q > qc - 0.12 && a < w - 1.5 && v > -w * 0.55) return dk(q > qc - 0.02 ? GG.anfL : c_gMez(GG.anfSS, GG.noche, 0.5 - (qc - q) * 2));
    if (corte < 1 && q > qc - 0.02) return dk(GG.anfL);
    const hh = h(x, y, 321);
    if (hh > 0.93) return dk(GG.conc); if (hh > 0.89) return dk(GG.concV);
    return dk(c_gTono(GG.ANF, 1.8 - (v / Math.max(1, w)) * cs * 1.3 - (asa(q, a) && a > w ? 0.4 : 0) + (c_gRuido(x / 3, y / 3, 322) - 0.5) * 0.8, x, y));
  }, dk(GG.anfSS));
}

// un casco de ánfora (un trozo curvo de barro con su canto claro), de tamaño r
function c_gCascote(R, x, y, r, k, dk = (c) => c) {
  const a0 = h(k, 1, 323) * 3;
  for (let j = -r; j <= 1; j++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i, j * 1.6); if (d > r || (i * Math.cos(a0) + j * Math.sin(a0)) > r * 0.4) continue; R.pset(x + i, y + j, dk(j === -Math.floor(Math.sqrt(Math.max(0, r * r - i * i)) / 1.6) ? GG.anfL : c_gTono(GG.ANF, 1.6 - j * 0.25 + (h(x + i, y + j, 324) - 0.5), x + i, y + j))); }
  R.linea(x - r + 1, y + 1, x + r - 1, y + 1, dk(c_gMez(GG.arenaS, GG.noche, 0.3)));
}

// una mata de esponja (bulto con luz arriba, sombra abajo y el ósculo); tipo 1 de tubos, 2 costra plana
function c_gEsponja(R, x, y, r, col, tipo = 0, dk = (c) => c) {
  if (tipo === 1) { for (let k = 0; k < 3; k++) { const tx = x - r + k * r, alto = r + 2 + ((k * 5 + x) % 3); R.rect(tx, y - alto, tx + 1, y, dk(col)); R.pset(tx, y - alto, dk(GG.noche)); R.rect(tx + 1, y - alto + 1, tx + 1, y, dk(c_gMez(col, GG.noche, 0.45))); R.pset(tx, y - alto + 1, dk(c_gMez(col, GG.blanco, 0.35))); } return; }
  if (tipo === 2) { for (let j = -r; j <= r; j++) for (let i = -r * 2; i <= r * 2; i++) if ((i / (r * 2)) ** 2 + (j / r) ** 2 + (h(x + i, y + j, 325) - 0.5) * 0.6 < 0.8) R.pset(x + i, y + j, dk(h(x + i, y + j, 326) > 0.75 ? c_gMez(col, GG.blanco, 0.3) : j > 0 ? c_gMez(col, GG.noche, 0.3) : col)); return; }
  R.disco(x, y + 1, r, dk(c_gMez(col, GG.noche, 0.55))); R.disco(x, y, r, dk(col)); R.disco(x - 1, y - 1, Math.max(1, r - 2), dk(c_gMez(col, GG.blanco, 0.3)));
  R.pset(x, y - r + 1, dk(GG.noche)); if (r > 2) R.pset(x + 1, y, dk(c_gMez(col, GG.noche, 0.6)));
}

// un erizo: bola negra violácea con púas que se mueven un poco
function c_gErizo(R, x, y, t, dk = (c) => c) {
  for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2 + Math.sin(t * 0.8 + k) * 0.08, l = 3.5 + (k & 1); R.linea(x, y, Math.round(x + Math.cos(a) * l), Math.round(y + Math.sin(a) * l * 0.8), dk(hex('#2a2238'))); }
  R.disco(x, y, 2, dk(hex('#140f1e'))); R.pset(x - 1, y - 1, dk(hex('#5a4a6a')));
}

// una estrella de mar roja de cinco brazos (radio r), con los puntitos claros
function c_gEstrella(R, x, y, r, a0, dk = (c) => c) {
  for (let k = 0; k < 5; k++) { const a = a0 + k * Math.PI * 2 / 5, ex = x + Math.cos(a) * r, ey = y + Math.sin(a) * r * 0.7;
    R.linea(x, y, Math.round(ex), Math.round(ey), dk(GG.estrella)); R.linea(x + (Math.abs(Math.sin(a)) > 0.5 ? 1 : 0), y + (Math.abs(Math.sin(a)) > 0.5 ? 0 : 1), Math.round(ex), Math.round(ey), dk(GG.estrella));
    R.pset(Math.round(x + Math.cos(a) * r * 0.5), Math.round(y + Math.sin(a) * r * 0.35), dk(GG.estrellaL)); }
  R.disco(x, y, Math.max(1, Math.round(r * 0.3)), dk(GG.estrella)); R.pset(x, y, dk(GG.estrellaL));
}

// un gusano de abanico (espirógrafo): un tubo con la corona blanca que se abre y se cierra
function c_gGusano(R, x, y, t, k) {
  const ab = 0.5 + 0.5 * Math.sin(t * 0.9 + k * 2.1); R.linea(x, y, x, y - 4, GG.rocaS);
  if (ab > 0.15) for (let i = -2; i <= 2; i++) R.linea(x, y - 4, x + Math.round(i * ab * 1.3), y - 6 - Math.round((2 - Math.abs(i)) * ab * 0.6), i & 1 ? GG.gusano : GG.esN);
}

// una cinta de posidonia del suelo y0 hacia arriba, de largo L, que ondea con t; ancho 1–3
function c_gHoja(R, x0, y0, L, t, k, ancho = 1, dk = (c) => c) {
  const lean = (h(k, 3, 331) - 0.5) * 0.5, fase = h(k, 4, 332) * 6;
  let px = x0, py = y0;
  for (let i = 1; i <= L; i++) {
    const u = i / L, x = x0 + lean * i + Math.sin(t * 1.25 + fase + u * 2.2) * 2.4 * u * u * (L / 14), y = y0 - i * (1 - 0.18 * u * u);
    const c = dk(GG.POS[Math.min(4, Math.floor(u * 3.2 + (k & 1) * 0.6 + (u > 0.88 && k % 3 === 0 ? 2 : 0)))]);
    for (let w = 0; w < ancho; w++) R.linea(Math.round(px) + w, Math.round(py), Math.round(x) + w, Math.round(y), w === ancho - 1 && ancho > 1 ? dk(GG.pos0) : c);
    px = x; py = y;
  }
}

// las partículas que flotan en el agua, a tres profundidades (o grandes y desenfocadas, si van por delante); nunca en
// la zona de Atom ni sobre la barra del año; y0: no suben de ahí (en la subida, la superficie)
function c_gMotas(R, t, n, grande = false, y0 = 22) {
  for (let k = 0; k < n * 3; k++) {
    const z = k % 3, v = 1.5 + z * 2.2, x = Math.round(((h(k, 1, 341) * 340 + t * v * (h(k, 5, 341) - 0.3)) % 340 + 340) % 340 - 10), y = Math.round(((h(k, 2, 341) * 190 + t * (0.8 + z * 0.6) + Math.sin(t * 0.7 + k) * 3) % 190 + 190) % 190 - 5);
    if ((x > 272 && y < 50) || y < y0) continue;
    const c = c_gMez(GG.rayo, GG.AGUA[4], 0.5 - z * 0.18);
    if (grande) { if (k % 2) continue; R.pset(x, y, c); R.pset(x + 1, y, c); R.pset(x, y + 1, c); R.pset(x + 1, y + 1, GG.blanco); }
    else { R.pset(x, y, c); if (z === 2 && h(k, 7) > 0.6) R.pset(x + 1, y, c); }
  }
}

// un pez de largo L (cuerpo de huso, cola que bate), mirando a dir; cols [lomo, cuerpo, vientre]; o.bandas (sargo),
// o.raya (la salpa: rayas doradas a lo largo)
function c_gPez(R, x, y, dir, L, t, cols, o = {}) {
  const [S, M, Lz] = cols;
  if (L <= 5) { const bate = Math.sin(t * 9 + x * 0.3) > 0 ? 1 : 0; for (let i = 0; i < L; i++) { const px = Math.round(x + dir * (L / 2 - i)); R.pset(px, y, i === 1 ? Lz : M); if (i > 0 && i < L - 1) R.pset(px, y - 1, S); } R.pset(Math.round(x - dir * (L / 2 + 1)), y - bate, M); R.pset(Math.round(x - dir * (L / 2 + 1)), y + 1 - bate, S); return; }
  const hgt = Math.max(1, Math.round(L * 0.32)), bate = Math.sin(t * 9 + x * 0.3) > 0 ? 1 : 0;
  for (let i = 0; i < L; i++) {
    const u = i / (L - 1), half = Math.max(0, Math.round(hgt * Math.sin(Math.PI * Math.min(1, u * 1.15)) * 0.9)), px = Math.round(x + dir * (L / 2 - i));
    for (let j = -half; j <= half; j++) R.pset(px, y + j, j < 0 ? (o.raya && j === -1 && i % 2 ? o.raya : S) : j > 0 && half > 1 ? (o.raya && j === 1 ? o.raya : Lz) : (o.bandas && i % 3 === 1 && i > 1 ? S : M));
  }
  const tx = Math.round(x - dir * (L / 2 + 1)); R.pset(tx, y - 1 - bate, M); R.pset(tx, y + 1 - bate, M); R.pset(tx - dir, y - 2 - bate, S); R.pset(tx - dir, y + 2 - bate, S);
  if (L >= 6) R.pset(Math.round(x + dir * (L / 2 - 2)), y - 1 + (hgt > 2 ? 0 : 1), GG.castS);
}

// las cáusticas: una red de luz que corre por la arena (e: tamaño de la red, 1 normal, menos = más grande)
function c_gCaust(R, t, mask, y0, y1, fuerza, e = 1) {
  for (let y = y0; y < y1; y++) for (let x = 0; x < 320; x++) {
    if (!mask[y * 320 + x]) continue;
    const v = Math.sin(x * 0.17 * e + t * 1.3 + Math.sin(y * 0.38 * e + t * 0.9) * 1.6) + Math.sin(y * 0.44 * e - t * 1.05 + Math.sin(x * 0.11 * e - t * 0.7) * 1.8);
    if (v > 1.4) R.pset(x, y, c_gMez(R.pget(x, y), GG.rayo, (v > 1.72 ? 0.4 : 0.22) * fuerza));
  }
}

// un rayo de luz: una banda que baja (xa arriba, xb abajo), ancho w, que aclara lo que toca; empieza bajo ytop (la barra
// del año) y se apaga hacia yb; nunca en la zona de Atom
function c_gRayo(R, xa, xb, ya, yb, w, a, ytop = 22) {
  for (let y = Math.max(ytop, ya); y < yb; y++) {
    const u = (y - ya) / (yb - ya), cx = xa + (xb - xa) * u, ww = w * (0.7 + u * 0.6), fa = a * Math.min(1, (y - ytop) / 22) * (u > 0.8 ? (1 - u) / 0.2 : 1);
    for (let x = Math.max(0, Math.floor(cx - ww)); x <= Math.min(319, Math.ceil(cx + ww)); x++) {
      if (x > 272 && y < 50) continue;
      const d = 1 - Math.abs(x - cx) / ww; if (d <= 0) continue;
      const k = fa * d * (d > 0.5 ? 1 : 0.6); if (k > c_gBay(x, y) * 0.08) R.pset(x, y, c_gMez(R.pget(x, y), GG.rayo, k));
    }
  }
}

// cuánta luz de los rayos cae en x (a la altura de la arena): para que los lingotes brillen al pasarles un rayo
function c_gLuzEn(x, t, xs, dx) {
  let m = 0; for (let k = 0; k < xs.length; k++) { const xr = xs[k] + Math.sin(t * 0.23 + k * 1.7) * 9 + dx + Math.sin(t * 0.31 + k) * 6, d = 1 - Math.abs(x - xr) / 9; if (d > m) m = d; }
  return Math.max(0, m);
}

// las burbujas que suben de la arena o del pecio (una columnita que va y viene)
function c_gBurbujas(R, x0, y0, t, k, ytop = 24) {
  for (let i = 0; i < 4; i++) { const ph = (t * 0.45 + i * 0.25 + h(k, i, 351)) % 1, y = Math.round(y0 - ph * (y0 - ytop)), x = Math.round(x0 + Math.sin(t * 3 + i * 2 + k) * (1 + ph * 2)); if (x > 272 && y < 50) continue; const r = ph > 0.6 ? 1 : 0;
    if (r) { R.pset(x, y - 1, GG.rayo); R.pset(x - 1, y, GG.rayo); R.pset(x + 1, y, GG.AGUA[3]); R.pset(x, y + 1, GG.AGUA[3]); R.pset(x, y, c_gMez(GG.rayo, GG.AGUA[2], 0.5)); } else R.pset(x, y, GG.rayo); }
}

// la cara de abajo de la superficie que riela, de y0 a y1 (bandas claras que ondulan); a: el contraste (muy bajo bajo la
// barra del año y en la zona de Atom)
function c_gRiela(R, t, y0, y1, a) {
  for (let y = y0; y < y1; y++) { const u = (y - y0) / (y1 - y0); for (let x = 0; x < 320; x++) {
    const v = Math.sin(x * 0.09 + t * 1.4 + Math.sin(y * 0.6 + x * 0.02 - t) * 2) + Math.sin(x * 0.05 - t * 0.9 + y * 0.3);
    if (v < 1.1) continue; let k = a * (1 - u) * (v > 1.5 ? 1 : 0.55); if ((x > 272 && y < 46) || (x >= 18 && x <= 172 && y < 22)) k *= 0.35;
    R.pset(x, y, c_gMez(R.pget(x, y), GG.rayo, k)); } }
}

// una medusa (pelágica) que late: la campana malva translúcida que se abre y se cierra y los tentáculos que ondean
function c_gMedusa(R, x, y, t) {
  const lat = Math.sin(t * 2.6), w = 4 + Math.round(lat), hh = 4 - Math.round(lat * 0.5), col = hex('#c890c8'), colL = hex('#f0d0f0');
  for (let j = -hh; j <= 0; j++) for (let i = -w; i <= w; i++) if ((i / w) ** 2 + (j / hh) ** 2 <= 1) R.pset(x + i, y + j, c_gMez(R.pget(x + i, y + j), j === -hh || (i * i + j * j < 4 && j < -1) ? colL : col, 0.6));
  for (let k = -2; k <= 2; k++) for (let j = 1; j < 9; j++) R.pset(x + k * 2 + Math.round(Math.sin(t * 2 + j * 0.6 + k) * (j / 6)), y + j, c_gMez(R.pget(x + k * 2, y + j), col, 0.45));
}

// el cangrejo que cruza la arena (cuerpo, patas que se mueven y pinzas)
function c_gCangrejo(R, x, y, t) {
  const p = Math.sin(t * 12) > 0 ? 1 : 0; R.linea(x - 4, y + 1, x + 4, y + 1, c_gMez(GG.arenaS, GG.noche, 0.4));
  for (let i = -1; i <= 1; i++) { R.pset(x - 3 + (i + p) % 2, y + 1, GG.cangrejo); R.pset(x + 3 - (i + p) % 2, y + 1, GG.cangrejo); }
  R.rect(x - 2, y - 2, x + 2, y, GG.cangrejo); R.linea(x - 1, y - 2, x + 1, y - 2, GG.cangrejoL); R.pset(x - 1, y - 3, GG.castS); R.pset(x + 1, y - 3, GG.castS);
  R.pset(x - 4, y - 2 - p, GG.cangrejoL); R.pset(x + 4, y - 2 - p, GG.cangrejoL); R.pset(x - 3, y - 1, GG.cangrejo); R.pset(x + 3, y - 1, GG.cangrejo);
}

// la línea lejana de la arena (el horizonte del fondo) y la del banco de posidonia de la izquierda
const c_gSb = (x) => 112 + 3 * Math.sin(x * 0.03 + 0.8) + 2 * Math.sin(x * 0.11 + 0.3);

const c_gMatte = (x) => 124 + 4 * Math.sin(x * 0.09 + 1) + 2 * Math.sin(x * 0.23) + (x > 58 ? (x - 58) * 0.9 : 0);

const c_gROCA = [[262, 154], [264, 140], [270, 128], [280, 120], [292, 117], [304, 119], [312, 124], [320, 122], [320, 154]];

// la capa fija de la general: agua, llanura con mattes lejanas, banco de posidonia, rocas, pecio, ancla y ánforas;
// devuelve la máscara de la arena (para las cáusticas)
function c_gFijoGeneral(R, buf) {
  const { pset, linea, poligono, disco } = R;
  // el agua: la rampa de turquesas con bandas suaves de luz difusa
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) pset(x, y, c_gTono(GG.AGUA, y / 150 * 6 + (c_gRuido(x / 40, y / 10, 361) - 0.5) * 0.9, x, y));
  // la arena: más azul al fondo y más clara delante, con ondas que se abren con la cercanía, conchas y piedrecitas
  const arena = new Uint32Array(320 * 180);
  for (let x = 0; x < 320; x++) for (let y = Math.round(c_gSb(x)); y < 180; y++) {
    const d = (y - 110) / 70, n = c_gRuido(x / 9, y / 4, 362), p = 2.4 + d * 5, fa = (y + 2.4 * Math.sin(x * 0.055 + y * 0.18)) / p, fr = fa - Math.floor(fa);
    let f = 1.5 + d * 1.8 + (n - 0.5) * 0.9; if (fr < 0.2) f -= 0.9; else if (fr < 0.36) f += 0.6;
    let c = c_gTono(GG.ARENA, f, x, y); const hh = h(x, y, 363);
    if (hh > 0.988) c = GG.arenaLL; else if (hh > 0.978) c = GG.arenaSS;
    if (d < 0.4) c = c_gMez(c, GG.AGUA[4], 0.45 * (1 - d / 0.4));
    pset(x, y, c); arena[y * 320 + x] = c;
  }
  // las mattes lejanas: bancos bajos y oscuros de posidonia en la bruma, sobre el horizonte de arena
  for (let x = 0; x < 320; x++) { const n = c_gRuido(x / 14, 0, 364); if (n < 0.45) continue; const y0 = Math.round(c_gSb(x)) + 2, alto = Math.round((n - 0.45) * 16);
    for (let i = 0; i < alto; i++) pset(x, y0 - i, c_gMez(i === alto - 1 && x % 2 ? GG.pos3 : i < 2 ? GG.riz1 : GG.pos1, GG.AGUA[4], 0.55)); }
  // los arrecifes lejanos en la bruma, sobre el horizonte
  for (const [x0, x1, alto] of [[150, 236, 14], [96, 140, 8], [236, 270, 10]]) for (let x = x0; x <= x1; x++) { const u = (x - x0) / (x1 - x0), yt = Math.round(c_gSb(x) + 1 - alto * Math.sin(Math.PI * u) * (0.7 + 0.3 * c_gRuido(x / 6, 0, 379))); for (let y = yt; y <= Math.round(c_gSb(x)) + 1; y++) pset(x, y, c_gMez(c_gTono(GG.ROCA, 2.8 - (y - yt) / 4 + (h(x, y, 380) - 0.5), x, y), GG.AGUA[4], 0.62)); }
  // el banco de posidonia de la izquierda: el talud de rizomas pardos (fibras verticales y huecos) y la base verde
  for (let x = 0; x < 92; x++) { const yt = Math.round(c_gMatte(x)), yb = 150 + Math.round(2 * Math.sin(x * 0.2)); if (yt >= yb) continue;
    for (let y = yt; y < yb; y++) { const u = (y - yt) / Math.max(1, yb - yt), n = c_gRuido(x / 1.6, y / 7, 365); let c = c_gTono(GG.RIZ, 2.6 - u * 1.6 + (n - 0.5) * 1.6, x, y); if (n < 0.24) c = GG.riz0; if (h(x, y, 366) > 0.96) c = GG.riz3; if (u < 0.12) c = c_gTono(GG.POS, 1.5 - u * 6, x, y); pset(x, y, c); }
    for (let i = 0; i < 4; i++) pset(x, yt - i, c_gTono(GG.POS, 1 + i * 0.5 + (x % 3) * 0.3, x, yt - i));
    pset(x, yb, c_gMez(GG.arenaS, GG.noche, 0.3)); }
  // las rocas de la derecha: bloques redondeados con la luz arriba a la izquierda, grietas y el contorno
  poligono(c_gROCA, (x, y) => { const n = c_gRuido(x / 6, y / 5, 367), bl = Math.sin(x * 0.11 + y * 0.05) ; let f = 2.4 + (n - 0.5) * 1.8 - (y - 118) / 40 + (bl > 0.85 ? -1.2 : 0); if (h(x, y, 368) > 0.95) f += 1; return c_gTono(GG.ROCA, f, x, y); });
  for (let i = 1; i + 1 < c_gROCA.length - 1; i++) { linea(c_gROCA[i][0], c_gROCA[i][1], c_gROCA[i + 1][0], c_gROCA[i + 1][1], GG.rocaLL); linea(c_gROCA[i][0] + 1, c_gROCA[i][1] + 1, c_gROCA[i + 1][0] + 1, c_gROCA[i + 1][1] + 1, GG.rocaL); }
  linea(262, 154, 320, 154, c_gMez(GG.arenaS, GG.noche, 0.4)); linea(286, 130, 290, 152, GG.rocaSS); linea(300, 122, 304, 140, GG.rocaS);
  for (const [x, y, r, c, q] of [[270, 136, 3, 'esN', 0], [282, 128, 2, 'esA', 2], [296, 134, 3, 'esM', 1], [310, 130, 2, 'esN', 2], [276, 148, 2, 'esA', 0], [306, 146, 3, 'esN', 1], [292, 124, 2, 'esM', 0]]) c_gEsponja(R, x, y, r, GG[c], q);
  c_gEstrella(R, 284, 142, 5, 0.4);
  // la llanura de delante: conchas, piedrecitas y una mata baja
  for (let k = 0; k < 22; k++) { const x = 10 + Math.round(h(k, 1, 369) * 300), y = 152 + Math.round(h(k, 2, 369) * 27); if (h(k, 3, 369) > 0.5) { disco(x, y, 1, GG.rocaS); pset(x - 1, y - 1, GG.rocaL); } else { pset(x, y, GG.arenaLL); pset(x + 1, y, GG.conc); pset(x, y + 1, GG.arenaS); } }
  // EL PECIO: el hoyo de sombra donde estuvo el casco, la tablazón medio enterrada, la quilla y las cuadernas
  const cx = 168, cy = 147, rx = 72, ry = 9;
  for (let x = cx - rx; x <= cx + rx; x++) { const u = (x - cx) / rx, e = ry * Math.sqrt(Math.max(0, 1 - u * u)); for (let y = Math.round(cy - e); y < cy + e; y++) pset(x, y, c_gMez(buf[y * 320 + x], GG.noche, 0.22)); }
  for (let i = 0; i < 9; i++) { const yy = cy - 6 + i * 1.5, x0 = cx - rx + 10 + Math.abs(i - 4) * 6 + Math.round(h(i, 1, 371) * 6), x1 = cx + rx - 8 - Math.abs(i - 4) * 5 - Math.round(h(i, 2, 371) * 8);
    for (let x = x0; x <= x1; x++) { const y = Math.round(yy + (x - cx) * -0.03); if (c_gRuido(x / 6, i, 372) < 0.3) { pset(x, y, GG.arenaL); continue; }
      const junta = (x + i * 7) % 23 === 0, clav = (x + i * 5) % 11 === 0; pset(x, y, junta ? GG.madS : clav ? GG.madN : c_gTono(GG.MAD, 2.2 - (i % 2) * 0.6 + (h(x, y, 373) - 0.5) * 0.9, x, y)); if (i === 0) pset(x, y - 1, GG.madLL); } }
  // la quilla: un madero largo y grueso, con luz arriba y la sombra abajo
  for (let x = 106; x <= 232; x++) { const y = Math.round(151 - (x - 106) * 0.05); if (c_gRuido(x / 5, 3, 374) < 0.22) { pset(x, y - 1, GG.arenaL); pset(x, y, GG.arena); continue; } pset(x, y - 2, GG.madLL); pset(x, y - 1, GG.madL); pset(x, y, GG.mad); pset(x, y + 1, GG.madS); if (h(x, 0, 375) > 0.85) pset(x, y - 1, GG.madN); }
  // los muñones de las cuadernas: maderos curvos que asoman, comidos por arriba
  for (const [x, alto, lado, ancho] of [[114, 10, -1, 3], [127, 4, -1, 2], [141, 13, -1, 3], [160, 6, -1, 2], [178, 9, 1, 3], [190, 3, 1, 2], [204, 12, 1, 3], [221, 7, 1, 2]]) {
    const yb = Math.round(150 - (x - 106) * 0.05), top = yb - alto;
    for (let y = top; y <= yb; y++) { const u = (yb - y) / Math.max(1, alto), xx = x + Math.round(u * u * alto * 0.55 * lado); for (let w = 0; w < ancho; w++) pset(xx + w - 1, y, w === 0 ? (y === top ? GG.madN : GG.madL) : w === ancho - 1 ? GG.madS : GG.mad); if (h(xx, y, 377) > 0.82) pset(xx, y, GG.madS); }
    pset(x + Math.round(alto * 0.55 * lado), top - 1, GG.madN); }
  // una cuaderna rota caída en la arena y una tabla suelta
  linea(150, 156, 166, 153, GG.madL); linea(150, 157, 166, 154, GG.mad); linea(151, 158, 166, 155, GG.madS);
  linea(236, 149, 252, 151, GG.madL); linea(236, 150, 252, 152, GG.madS);
  // la carga rota: un ánfora de pie con la boca rota, otra tumbada, cascos y el ANCLA DE PIEDRA
  c_gAnfora(R, 124, 140, -1.5, 18, { rota: 0.18 });
  c_gAnfora(R, 224, 146, 0.25, 18, { rota: 0.3 });
  for (const [x, y, r, k] of [[236, 154, 3, 1], [214, 152, 2, 2], [132, 153, 2, 3], [246, 157, 3, 4], [100, 156, 2, 5]]) c_gCascote(R, x, y, r, k);
  poligono([[80, 158], [83, 141], [93, 140], [97, 158]], (x, y) => c_gTono(GG.ROCA, 3 - (y - 140) / 9 - (x - 80) / 14 + (c_gRuido(x / 2, y / 2, 378) - 0.5) * 1.3, x, y));
  linea(83, 141, 93, 140, GG.rocaLL); linea(80, 158, 97, 158, GG.rocaSS); linea(97, 158, 93, 140, GG.rocaS);
  disco(88, 145, 2, GG.noche); pset(87, 144, GG.rocaSS); c_gEsponja(R, 91, 152, 1, GG.esA, 2);
  // la máscara de la arena: donde sigue viéndose la arena (ahí corren las cáusticas)
  const m = new Uint8Array(320 * 180); for (let i = 0; i < m.length; i++) m[i] = arena[i] !== 0 && buf[i] === arena[i] ? 1 : 0;
  return m;
}

function c_gGeneral(R, t, o) {
  const luz = o.luz ?? 1, dest = Math.max(0, Math.min(1, o.lingotes ?? 1));
  const fijo = c_gCapa(R, 'af-gela-gen', (b) => c_gFijoGeneral(R, b));
  R.copiar(fijo.b);
  c_gRiela(R, t, 0, 18, 0.32 * luz);
  c_gCaust(R, t, fijo.extra, 112, 180, luz);
  // lejos, en la bruma: el banco de bogas que va y viene
  { const cx = 150 + 90 * Math.sin(t * 0.11), cy = 52 + 6 * Math.sin(t * 0.17), dir = Math.cos(t * 0.11) >= 0 ? 1 : -1;
    for (let k = 0; k < 22; k++) { const x = Math.round(cx + (h(k, 1, 381) - 0.5) * 70 + Math.sin(t * 1.6 + k) * 2), y = Math.round(cy + (h(k, 2, 381) - 0.5) * 18 + Math.sin(t * 2 + k * 1.3) * 1.5); if ((x > 268 && y < 50) || y < 24) continue; c_gPez(R, x, y, dir, 4, t + k, [c_gMez(GG.pezS, GG.AGUA[2], 0.5), c_gMez(GG.pez, GG.AGUA[2], 0.45), c_gMez(GG.pezL, GG.AGUA[2], 0.4)]); } }
  // un dentón grande que cruza en la bruma y una medusa que sube y baja
  { const x = ((t * 5 + 300) % 420) - 50; c_gPez(R, Math.round(320 - x), 96 + Math.round(Math.sin(t * 0.5) * 3), -1, 20, t * 0.5, [c_gMez(GG.pezS, GG.AGUA[4], 0.55), c_gMez(GG.pez, GG.AGUA[4], 0.6), c_gMez(GG.pezL, GG.AGUA[4], 0.6)]); }
  c_gMedusa(R, Math.round(58 + Math.sin(t * 0.3) * 6), Math.round(70 + Math.sin(t * 0.6) * 5), t);
  // las cintas de las mattes lejanas y del banco de la izquierda, que ondean
  for (let x = 4; x < 320; x += 6) { if (c_gRuido(x / 14, 0, 364) < 0.52) continue; const yb = Math.round(c_gSb(x)) + 2 - Math.round((c_gRuido(x / 14, 0, 364) - 0.45) * 14); for (let j = 0; j < 2; j++) c_gHoja(R, x + j * 3, yb, 4 + Math.round(h(x, j, 382) * 4), t, x * 3 + j, 1, (c) => c_gMez(c, GG.AGUA[4], 0.45)); }
  for (let x = 1; x < 90; x += 3) { const yb = Math.round(c_gMatte(x)) - 2; if (yb > 146) continue; c_gHoja(R, x, yb, 10 + Math.round(h(x, 1, 383) * 12), t, 300 + x, x % 2 ? 1 : 2); }
  // los rayos de sol que bajan y se mueven, y lo que iluminan en la arena
  const RX = [30, 92, 150, 204, 250];
  for (let k = 0; k < 5; k++) { const xa = RX[k] + Math.sin(t * 0.23 + k * 1.7) * 9, ab = 0.2 + 0.08 * Math.sin(t * 0.6 + k * 2.3); c_gRayo(R, xa, xa + 32 + Math.sin(t * 0.31 + k) * 6, 0, 158 + k * 3, 6 + (k % 3) * 2 + Math.sin(t * 0.5 + k) * 1.5, ab * luz); }
  // las salpas que pastan sobre el banco, las castañuelas de la roca y tres sargos que cruzan
  for (let k = 0; k < 4; k++) { const x = 30 + Math.round(h(k, 1, 384) * 40 + Math.sin(t * 0.4 + k * 2) * 10), y = 112 + Math.round(h(k, 2, 384) * 8 + Math.sin(t * 0.7 + k) * 2), d = Math.cos(t * 0.4 + k * 2) > 0 ? 1 : -1; c_gPez(R, x, y, d, 8, t + k, [GG.pezS, GG.salpa, GG.pezL], { raya: GG.salpaL }); }
  for (let k = 0; k < 11; k++) { const x = 270 + Math.round(h(k, 1, 385) * 44 + Math.sin(t * 0.9 + k * 2) * 6), y = 92 + Math.round(h(k, 2, 385) * 22 + Math.sin(t * 1.3 + k) * 3), d = Math.cos(t * 0.9 + k * 2) > 0 ? 1 : -1; if (y < 52) continue; c_gPez(R, Math.min(316, x), y, d, 4, t + k, [GG.castS, GG.cast, GG.castL]); }
  for (let k = 0; k < 3; k++) { const v = 10 + k * 3, x = ((t * v + k * 150) % 420) - 50, d = k === 1 ? -1 : 1; c_gPez(R, Math.round(d > 0 ? x : 320 - x), 84 + k * 10 + Math.round(Math.sin(t + k) * 2), d, 11, t + k, [GG.pezS, hex('#b8c8d0'), GG.pezL], { bandas: true }); }
  // los gusanos de abanico y los erizos de la roca
  for (const [x, y, k] of [[268, 128, 1], [300, 128, 2], [314, 140, 3]]) c_gGusano(R, x, y, t, k);
  c_gErizo(R, 278, 140, t); c_gErizo(R, 300, 150, t);
  // LOS LINGOTES, que brillan cuando les pasa un rayo
  for (const [x, y, a, k] of G_LING) { const ar = Math.max(0, Math.min(1, (1 - dest) * 1.15 - (k % 3) * 0.08 + 0.02)); c_lingote(R, x, y, t, { ang: a, arena: ar, fase: k * 0.37, brillo: c_gLuzEn(x - 18, t, RX, 32) * 0.35 * luz * (1 - ar) }); }
  // las burbujas que suben del pecio y el cangrejo que cruza la arena de delante
  c_gBurbujas(R, 176, 146, t, 1); c_gBurbujas(R, 122, 136, t + 1.3, 2);
  { const x = ((t * 6) % 380) - 30; c_gCangrejo(R, Math.round(x), 174, t); }
  c_gMotas(R, t, 14);
  return { encuadre: 'fondo', camara: 'general', suelo: 160, libre: [20, 300], buzos: [[106, 160], [232, 160]], lingotes: G_LING.map(([x, y]) => [x, y]), lingotesCaja: [136, 152, 214, 170],
    pecio: [96, 132, 240, 158], quilla: [106, 151, 232, 145], ancla: [88, 150], anfora: [124, 140], banco: [0, 120, 90, 150], rocas: [262, 116, 320, 154], superficie: 0, rayos: RX };
}

const c_gSbC = (x) => 86 + 3 * Math.sin(x * 0.025 + 0.4) + 1.5 * Math.sin(x * 0.09);

function c_gFijoCerca(R, buf) {
  const { pset, linea, poligono } = R;
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) pset(x, y, c_gTono(GG.AGUA, y / 110 * 5 + (c_gRuido(x / 38, y / 9, 391) - 0.5) * 0.9, x, y));
  // al fondo, en la bruma: las cuadernas del pecio y las mattes de posidonia
  for (let i = 0; i < 6; i++) { if (i === 2) continue; const x = 70 + i * 34 + Math.round(h(i, 1, 392) * 8), L = 10 + Math.round(h(i, 2, 392) * 12), lado = i < 3 ? -1 : 1;
    for (let j = 0; j <= L; j++) { const u = j / L, xx = x + Math.round(lado * u * u * 9), y = 88 - j; for (let w = 0; w < 3; w++) pset(xx + w, y, c_gMez(GG.MAD[w === 0 ? 3 : w === 1 ? 2 : 0], GG.AGUA[3], 0.6)); } }
  for (let x = 66; x < 250; x++) { const y = Math.round(88 + (x - 66) * -0.01); pset(x, y, c_gMez(GG.madL, GG.AGUA[3], 0.58)); pset(x, y + 1, c_gMez(GG.madS, GG.AGUA[3], 0.6)); }
  for (const [x, y] of [[40, 70], [268, 76]]) for (let j = -7; j <= 7; j++) for (let i = -16; i <= 16; i++) if ((i / 16) ** 2 + (j / 7) ** 2 + (c_gRuido((x + i) / 4, (y + j) / 3, 399) - 0.5) * 0.5 < 1 && y + j < 89) pset(x + i, y + j + 4, c_gMez(c_gTono(GG.ROCA, 2.4 - j / 5, x + i, y + j), GG.AGUA[3], 0.62));
  for (let x = 0; x < 320; x++) { const n = c_gRuido(x / 12, 0, 393); if (n < 0.4) continue; const y0 = Math.round(c_gSbC(x)) + 1, alto = Math.round((n - 0.4) * 22); for (let i = 0; i < alto; i++) pset(x, y0 - i, c_gMez(i < 2 ? GG.riz1 : i === alto - 1 && x % 2 ? GG.pos3 : GG.pos1, GG.AGUA[3], 0.55)); }
  // la arena de cerca: ondas grandes en perspectiva (se abren hacia delante), granos, conchas
  const arena = new Uint32Array(320 * 180);
  for (let x = 0; x < 320; x++) for (let y = Math.round(c_gSbC(x)); y < 180; y++) {
    const d = (y - 84) / 96, n = c_gRuido(x / 10, y / 5, 394), p = 3 + d * 14, fa = (y + 4 * Math.sin(x * 0.035 + y * 0.06) + (n - 0.5) * 3) / p, fr = fa - Math.floor(fa);
    let f = 1.6 + d * 1.7 + (n - 0.5) * 0.8; if (fr < 0.18) f -= 1; else if (fr < 0.34) f += 0.7;
    let c = c_gTono(GG.ARENA, f, x, y); const hh = h(x, y, 395);
    if (hh > 0.985) c = GG.arenaLL; else if (hh > 0.972) c = GG.arenaSS; else if (hh > 0.966 && d > 0.4) c = GG.conc;
    if (d < 0.3) c = c_gMez(c, GG.AGUA[3], 0.42 * (1 - d / 0.3));
    pset(x, y, c); arena[y * 320 + x] = c;
  }
  // el cuello roto de un ánfora con su asa, tumbado a la izquierda, y cascos
  c_gAnfora(R, 66, 140, -0.18, 92, { rota: 0.04 });
  for (const [x, y, r, k] of [[96, 152, 4, 11], [36, 160, 3, 12], [108, 166, 3, 13], [60, 170, 5, 14]]) c_gCascote(R, x, y, r, k);
  // la tabla vieja del casco, en diagonal a la derecha: vetas, agujeros de clavija y de broma, los cantos comidos
  poligono([[238, 132], [314, 120], [318, 128], [316, 140], [242, 152], [236, 146]], (x, y) => { const v = (y - 120 + (x - 238) * 0.16), n = c_gRuido(x / 9, v / 1.5, 396); let f = 2.6 + (n - 0.5) * 1.6 - (v > 18 ? 1 : 0) + (v < 3 ? 1 : 0); if (h(x, y, 397) > 0.965) return GG.madS; return c_gTono(GG.MAD, f, x, y); });
  linea(238, 132, 314, 120, GG.madLL); linea(236, 147, 242, 152, GG.madS); linea(242, 152, 316, 140, GG.madS);
  for (const [x, y] of [[256, 138], [284, 133], [306, 129]]) { R.disco(x, y, 2, GG.madN); pset(x, y, GG.noche); pset(x - 1, y - 1, GG.madS); }
  for (let k = 0; k < 9; k++) { const x = 246 + Math.round(h(k, 1, 398) * 64), y = 134 + Math.round(h(k, 2, 398) * 8) - Math.round((x - 246) * 0.16); pset(x, y, GG.noche); pset(x + 1, y, GG.madS); }
  c_gEsponja(R, 300, 136, 2, GG.esN, 2);
  c_gEstrella(R, 280, 164, 7, 0.9);
  const m = new Uint8Array(320 * 180); for (let i = 0; i < m.length; i++) m[i] = arena[i] !== 0 && buf[i] === arena[i] ? 1 : 0;
  return m;
}

function c_gCerca(R, t, o) {
  const luz = o.luz ?? 1, dest = Math.max(0, Math.min(1, o.lingotes ?? 1)), mano = o.mano || [214, 150];
  const fijo = c_gCapa(R, 'af-gela-cerca', (b) => c_gFijoCerca(R, b));
  R.copiar(fijo.b);
  c_gRiela(R, t, 0, 16, 0.28 * luz);
  c_gCaust(R, t, fijo.extra, 86, 180, luz * 1.1, 0.6);
  // la posidonia del fondo que ondea
  for (let x = 4; x < 320; x += 5) { const n = c_gRuido(x / 12, 0, 393); if (n < 0.5) continue; c_gHoja(R, x, Math.round(c_gSbC(x)) + 1 - Math.round((n - 0.4) * 20), 5 + Math.round(h(x, 1, 401) * 5), t, x * 7, 1, (c) => c_gMez(c, GG.AGUA[3], 0.45)); }
  const RX = [40, 120, 196, 250];
  for (let k = 0; k < 4; k++) { const xa = RX[k] + Math.sin(t * 0.23 + k * 1.7) * 9, ab = 0.18 + 0.08 * Math.sin(t * 0.6 + k * 2.3); c_gRayo(R, xa, xa + 30 + Math.sin(t * 0.31 + k) * 6, 0, 170, 9 + (k % 2) * 3 + Math.sin(t * 0.5 + k) * 2, ab * luz); }
  // la castañuela y el sargo curioso que se acercan a mirar
  { const x = 110 + Math.sin(t * 0.5) * 60, y = 64 + Math.sin(t * 0.9) * 6; c_gPez(R, Math.round(x), Math.round(y), Math.cos(t * 0.5) > 0 ? 1 : -1, 7, t, [GG.castS, GG.cast, GG.castL]); }
  { const x = 236 + Math.sin(t * 0.37 + 1) * 36, y = 104 + Math.sin(t * 0.8) * 4; c_gPez(R, Math.round(x), Math.round(y), Math.cos(t * 0.37 + 1) > 0 ? 1 : -1, 18, t, [GG.pezS, hex('#b8c8d0'), GG.pezL], { bandas: true }); }
  // un banco de bogas que pasa a media agua y una medusa
  { const cx = 160 + 120 * Math.sin(t * 0.12), cy = 44 + 6 * Math.sin(t * 0.2), dir = Math.cos(t * 0.12) >= 0 ? 1 : -1;
    for (let k = 0; k < 18; k++) { const x = Math.round(cx + (h(k, 1, 403) - 0.5) * 80 + Math.sin(t * 1.6 + k) * 2), y = Math.round(cy + (h(k, 2, 403) - 0.5) * 16 + Math.sin(t * 2 + k) * 1.5); if ((x > 268 && y < 50) || y < 24) continue; c_gPez(R, x, y, dir, 5, t + k, [c_gMez(GG.pezS, GG.AGUA[2], 0.35), c_gMez(GG.pez, GG.AGUA[2], 0.3), GG.pezL]); } }
  c_gMedusa(R, Math.round(258 + Math.sin(t * 0.3) * 5), Math.round(62 + Math.sin(t * 0.6) * 4), t);
  // LOS LINGOTES de cerca, unos encima de otros
  for (const [x, y, a, k] of G_LINGC) { const ar = Math.max(0, Math.min(1, (1 - dest) * 1.2 - (k % 3) * 0.1 + 0.05)); c_lingote(R, x, y, t, { escala: 1.6, ang: a, arena: ar, fase: k * 0.41, brillo: c_gLuzEn(x - 30, t, RX, 30) * 0.3 * luz * (1 - ar) }); }
  // la nubecilla de arena que levanta la mano al apartarla
  if (dest > 0 && dest < 1) for (let k = 0; k < 40; k++) { const ph = (t * 0.6 + h(k, 1, 402)) % 1, x = Math.round(mano[0] + (h(k, 2, 402) - 0.6) * 30 * ph + Math.sin(t * 2 + k) * 2), y = Math.round(mano[1] + 6 - ph * 22 - h(k, 3, 402) * 6); R.pset(x, y, c_gMez(GG.arenaL, R.pget(x, y), ph * 0.8)); if (k % 3 === 0) R.pset(x + 1, y, c_gMez(GG.arena, R.pget(x + 1, y), ph)); }
  c_gBurbujas(R, 60, 128, t, 3, 20);
  c_gMotas(R, t, 12);
  return { encuadre: 'fondo', camara: 'cerca', suelo: 172, libre: [0, 0], lingotes: G_LINGC.map(([x, y]) => [x, y]), lingotesCaja: [118, 138, 228, 174], lingote: [150, 150], mano, manoDir: -1, anfora: [20, 118, 112, 158], tabla: [236, 120, 318, 152], estrella: [280, 164] };
}

const G_SUP = 65;   // la línea de flotación

function c_gFijoSubida(R, buf) {
  const { pset, linea, poligono } = R;
  // el cielo: la rampa tramada de azules, más clara hacia el horizonte (y 46)
  for (let y = 0; y < 47; y++) for (let x = 0; x < 320; x++) pset(x, y, c_gTono(GG.CIELO, y / 46 * 4 + (c_gRuido(x / 30, y / 8, 411) - 0.5) * 0.7, x, y));
  // la costa de Gela en la bruma: colinas ocres, el pueblo blanco en la ladera y el espigón
  for (let x = 0; x < 320; x++) { const y0 = Math.round(41 - 4 * c_gRuido(x / 26, 0, 412) - (x < 120 ? 3 * Math.sin(x * 0.03) : 0)); for (let y = y0; y < 48; y++) pset(x, y, c_gTono([GG.costa0, GG.costa1, GG.costa2], 1.8 - (y - y0) * 0.35 + (h(x, y, 413) - 0.5) * 0.8, x, y)); }
  for (let k = 0; k < 26; k++) { const x = 20 + Math.round(h(k, 1, 414) * 170), y = 42 + Math.round(h(k, 2, 414) * 4) - (x < 100 ? 2 : 0), w = 2 + Math.round(h(k, 3, 414) * 3); for (let i = 0; i < w; i++) { pset(x + i, y, GG.casa); pset(x + i, y + 1, GG.casaS); } if (k % 4 === 0) pset(x, y - 1, GG.antifouling); }
  linea(196, 47, 232, 46, GG.casaS); linea(196, 46, 232, 45, GG.casa);
  // el mar abierto hasta la línea de flotación: azul más oscuro cerca, con las crestas tramadas
  for (let y = 47; y < G_SUP; y++) for (let x = 0; x < 320; x++) { const u = (y - 47) / (G_SUP - 47), n = c_gRuido(x / (6 + u * 10), y / 1.5, 415); pset(x, y, c_gTono(GG.MAR, 2.6 - u * 2 + (n - 0.5) * 1.4, x, y)); }
  // bajo el agua: la rampa de turquesas, que se oscurece hacia el fondo
  for (let y = G_SUP; y < 180; y++) for (let x = 0; x < 320; x++) pset(x, y, c_gTono(GG.AGUA, 1 + (y - G_SUP) / 115 * 5.5 + (c_gRuido(x / 40, y / 10, 416) - 0.5) * 0.9, x, y));
  // el fondo, lejos y en la bruma: la arena, las mattes y las cuadernas del pecio
  for (let x = 0; x < 320; x++) { const y0 = Math.round(160 + 3 * Math.sin(x * 0.03) + 2 * c_gRuido(x / 9, 0, 417)); for (let y = y0; y < 180; y++) pset(x, y, c_gMez(c_gTono(GG.ARENA, 1.4 + (y - y0) * 0.1 + (h(x, y, 418) - 0.5), x, y), GG.AGUA[5], 0.5 - (y - y0) * 0.012)); }
  for (let x = 0; x < 320; x++) { const n = c_gRuido(x / 11, 0, 419); if (n < 0.5) continue; const y0 = Math.round(160 + 3 * Math.sin(x * 0.03)), alto = Math.round((n - 0.5) * 20); for (let i = 0; i < alto; i++) pset(x, y0 - i, c_gMez(i < 2 ? GG.riz1 : GG.pos1, GG.AGUA[5], 0.55)); }
  for (const [x, alto, lado] of [[74, 8, -1], [90, 12, -1], [108, 5, -1], [126, 10, 1], [142, 7, 1]]) for (let j = 0; j <= alto; j++) { const u = j / alto, xx = x + Math.round(lado * u * u * 5); pset(xx, 163 - j, c_gMez(GG.madL, GG.AGUA[5], 0.6)); pset(xx + 1, 163 - j, c_gMez(GG.madN, GG.AGUA[5], 0.62)); }
  linea(64, 164, 156, 162, c_gMez(GG.madL, GG.AGUA[5], 0.55)); linea(64, 165, 156, 163, c_gMez(GG.madN, GG.AGUA[5], 0.6));
  // el cabo de fondeo de la barca, que baja hasta el fondo con su muerto
  for (let y = G_SUP + 10; y < 166; y++) { const x = Math.round(178 - (y - G_SUP) * 0.42 + Math.sin(y * 0.08) * 1.5); pset(x, y, c_gMez(hex('#d8c890'), GG.AGUA[Math.min(7, 1 + ((y - G_SUP) / 22) | 0)], 0.35 + (y - G_SUP) / 300)); }
  R.rect(132, 163, 138, 167, c_gMez(GG.roca, GG.AGUA[5], 0.5));
}

// la barca de buceo, vista de lado, que se mece (dy): casco blanco con la franja azul, la cabina con sus ventanas, el
// mástil con la bandera de buceo, la escalerilla de popa; gente: la gente pequeña que se asoma por la borda
function c_gBarca(R, t, dy, gente) {
  const { pset, linea, poligono } = R, y = (v) => Math.round(v + dy);
  // la cabina y el techo
  poligono([[190, y(41)], [216, y(41)], [218, y(54)], [188, y(54)]], (x, yy) => c_gTono([GG.cascoS, GG.cabina, GG.casco], 2 - (x - 188) / 40 + (h(x, yy, 421) > 0.97 ? -1 : 0), x, yy));
  linea(186, y(40), 220, y(40), GG.cascoS); linea(186, y(39), 220, y(39), GG.casco);
  for (const vx of [192, 200, 208]) { R.rect(vx, y(43), vx + 5, y(47), GG.vidrio); pset(vx + 1, y(43), c_gMez(GG.vidrio, GG.blanco, 0.5)); }
  // el mástil con la bandera de buceo (azul y blanca, con la cola de golondrina) que ondea
  linea(228, y(54), 228, y(26), GG.cascoS); pset(228, y(25), GG.casco);
  for (let i = 0; i < 12; i++) { const w = Math.round(Math.sin(t * 5 - i * 0.6) * (i / 12) * 1.6); for (let j = 0; j < 7; j++) { if (i > 8 && Math.abs(j - 3) < i - 8) continue; pset(229 + i, y(27 + j + w), i < 5 ? GG.blanco : GG.franja); } }
  // el casco: blanco con la franja azul y la sombra abajo; la popa recta a la derecha y la proa afilada a la izquierda
  poligono([[166, y(52)], [246, y(52)], [244, y(G_SUP)], [178, y(G_SUP)]], (x, yy) => { const v = yy - y(52); if (v >= 6 && v <= 7) return GG.franja; return c_gTono([GG.cascoS, GG.casco, GG.blanco], 1.8 - v / 10 + (x < 178 ? 0.3 : 0) + (h(x, yy, 422) - 0.5) * 0.4, x, yy); });
  linea(166, y(52), 246, y(52), GG.blanco); linea(166, y(51), 246, y(51), GG.cascoS);
  for (let x = 170; x < 246; x += 6) linea(x, y(48), x, y(51), GG.cascoS);
  linea(168, y(48), 246, y(48), GG.cascoS);
  // la escalerilla de popa, que entra en el agua
  for (let j = 0; j < 22; j++) { pset(244, y(50 + j), GG.cascoS); pset(248, y(50 + j), GG.cascoS); if (j % 4 === 2) linea(245, y(50 + j), 247, y(50 + j), GG.casco); }
  // la gente que se asoma por la borda (10 px): cabeza, camiseta, los brazos en la borda; una señala hacia abajo
  if (gente) for (const [gx, cam, k] of [[176, GG.camisa1, 0], [184, GG.camisa3, 1], [236, GG.neopreno, 2]]) {
    const inc = Math.round(1 + Math.sin(t * 1.3 + k * 2) * 0.6), bx = gx, by = y(47);
    R.rect(bx - 1, by - 3, bx + 2, by, cam); pset(bx - 1, by - 3, c_gMez(cam, GG.blanco, 0.3));
    R.rect(bx - 1 - inc, by - 7, bx + 1 - inc, by - 5, GG.piel); pset(bx + 1 - inc, by - 5, GG.pielS); linea(bx - 1 - inc, by - 8, bx + 1 - inc, by - 8, k === 2 ? GG.neopreno : GG.pelo); pset(bx - 2 - inc, by - 7, k === 2 ? GG.neopreno : GG.pelo);
    if (k === 1) { const p = Math.round(Math.sin(t * 4) * 1); linea(bx - 1, by - 2, bx - 5, by + 2 + p, GG.piel); pset(bx - 5, by + 3 + p, GG.pielS); } else linea(bx - 1, by - 1, bx - 3, by + 1, GG.piel);
  }
}

function c_gSubida(R, t, o) {
  const luz = o.luz ?? 1, gente = o.gente !== false, sol = [214, 22], dy = Math.sin(t * 1.1) * 1.2;
  const fijo = c_gCapa(R, 'af-gela-sub', (b) => c_gFijoSubida(R, b));
  R.copiar(fijo.b);
  // el sol con su halo tramado
  for (let j = -14; j <= 14; j++) for (let i = -14; i <= 14; i++) { const d = Math.hypot(i, j), x = sol[0] + i, y = sol[1] + j; if (d > 14 || y < 0) continue; if (d <= 5) R.pset(x, y, d < 4 ? GG.sol : GG.solH); else if (c_gBay(x, y) < (1 - d / 14) * 0.7) R.pset(x, y, c_gMez(R.pget(x, y), GG.solH, 0.5)); }
  // las nubes de tres tonos a tres velocidades (finas y calmas bajo la barra del año) y las gaviotas
  for (let k = 0; k < 6; k++) { const z = k % 3, v = 1.2 + z * 1.6, cx = ((h(k, 1, 431) * 360 + t * v) % 380) - 40, cy = 20 + z * 6 + Math.round(h(k, 2, 431) * 6), w = 14 + z * 6 + Math.round(h(k, 3, 431) * 8);
    for (let j = -5; j <= 3; j++) for (let i = -w; i <= w; i++) { const x = Math.round(cx + i), y = cy + j; if (x < 0 || x > 319 || y < 0) continue; const e = (i / w) ** 2 + ((j + 1) / 4.2) ** 2 + (c_gRuido((x + t * v) / 5, y / 3, 432 + k) - 0.5) * 0.7; if (e > 1) continue;
      let c = j < -2 ? GG.nube0 : j < 1 ? GG.nube1 : GG.nube2; if (x > 272 && y < 46) c = c_gMez(c, R.pget(x, y), 0.5); if (x >= 18 && x <= 172 && y < 22) c = c_gMez(c, R.pget(x, y), 0.5); if (e > 0.82 && c_gBay(x, y) > 0.5) continue; R.pset(x, y, c); } }
  for (let k = 0; k < 3; k++) { const x = Math.round(((t * (8 + k * 3) + k * 110) % 300)), y = 28 + k * 5 + Math.round(Math.sin(t * 0.8 + k) * 3), al = Math.sin(t * 6 + k * 2) > 0 ? -1 : 1; if (x > 268) continue; R.pset(x, y, GG.blanco); R.pset(x - 1, y + al, GG.cascoS); R.pset(x + 1, y + al, GG.cascoS); R.pset(x - 2, y + al * 2 - (al > 0 ? 1 : 0), GG.cascoS); R.pset(x + 2, y + al * 2 - (al > 0 ? 1 : 0), GG.cascoS); }
  // el mar que centellea bajo el sol (el camino de luz hacia el sol)
  for (let y = 47; y < G_SUP; y++) for (let x = 150; x < 300; x++) { const d = Math.abs(x - sol[0] - (y - 47) * 0.4) / (8 + (y - 47) * 1.6), v = Math.sin(x * 0.7 + t * 3 + y * 1.3) + Math.sin(x * 0.23 - t * 2.1); if (d < 1 && v > 1.2 - (1 - d) * 0.8) R.pset(x, y, v > 1.6 ? GG.blanco : GG.espuma); }
  for (let k = 0; k < 14; k++) { const x = Math.round(h(k, 1, 433) * 300 + Math.sin(t * 0.7 + k) * 4), y = 49 + Math.round(h(k, 2, 433) * 14); if (Math.sin(t * 2 + k * 1.7) > 0.6) { R.pset(x, y, GG.espuma); R.pset(x + 1, y, GG.mar3); } }
  // LA BARCA (por encima del agua) y su casco sumergido, que tiembla
  c_gBarca(R, t, dy, gente);
  for (let y = G_SUP; y < G_SUP + 11; y++) { const sx = Math.round(Math.sin(t * 2.4 + y * 0.8) * 1.2), u = (y - G_SUP) / 11, x0 = 178 + Math.round(u * 14) + sx, x1 = 244 - Math.round(u * 6) + sx; for (let x = x0; x <= x1; x++) R.pset(x, y, c_gMez(y < G_SUP + 3 ? GG.cascoS : GG.antifouling, GG.AGUA[1], 0.25 + u * 0.35)); }
  for (let j = 0; j < 9; j++) { const sx = Math.round(Math.sin(t * 2.4 + j) * 1); R.pset(244 + sx, G_SUP + j, c_gMez(GG.cascoS, GG.AGUA[1], 0.4)); R.pset(248 + sx, G_SUP + j, c_gMez(GG.cascoS, GG.AGUA[1], 0.4)); }
  // la línea de flotación vista desde abajo (el espejo de la superficie) y su cara de abajo que riela
  for (let x = 0; x < 320; x++) { const yy = G_SUP + Math.round(Math.sin(x * 0.12 + t * 2) * 0.8 + Math.sin(x * 0.05 - t * 1.3) * 0.6); if (x >= 177 && x <= 245) continue; R.pset(x, yy, GG.espuma); R.pset(x, yy + 1, c_gMez(GG.rayo, GG.AGUA[0], 0.4)); if (Math.sin(x * 0.3 + t * 3) > 0.7) R.pset(x, yy - 1, GG.blanco); }
  c_gRiela(R, t, G_SUP + 2, G_SUP + 18, 0.55 * luz);
  // los rayos que bajan desde el sol, en abanico
  for (let k = 0; k < 6; k++) { const xa = 120 + k * 26 + Math.sin(t * 0.3 + k * 1.3) * 6, xb = xa - 30 + k * 6 + Math.sin(t * 0.4 + k) * 5, ab = 0.2 + 0.08 * Math.sin(t * 0.7 + k * 2); c_gRayo(R, xa, xb, G_SUP + 2, 172, 5 + (k % 3) * 2, ab * luz, G_SUP + 2); }
  // un banco de peces que gira a media agua y burbujas que suben
  { const cx = 70 + 40 * Math.sin(t * 0.16), cy = 120 + 8 * Math.sin(t * 0.23), dir = Math.cos(t * 0.16) >= 0 ? 1 : -1;
    for (let k = 0; k < 16; k++) { const x = Math.round(cx + (h(k, 1, 434) - 0.5) * 56 + Math.sin(t * 1.7 + k) * 2), y = Math.round(cy + (h(k, 2, 434) - 0.5) * 18 + Math.sin(t * 2 + k) * 1.5); c_gPez(R, x, y, dir, 5, t + k, [GG.pezS, GG.pez, GG.pezL]); if (Math.sin(t * 3 + k) > 0.93) R.pset(x, y, GG.blanco); } }
  // lejos, en el fondo: un buzo pequeño en la bruma que trabaja junto al pecio, con su linterna y sus burbujas
  { const x = 112 + Math.round(Math.sin(t * 0.4) * 3), y = 154 + Math.round(Math.sin(t * 1.2)), cz = (c) => c_gMez(c, GG.AGUA[5], 0.5);
    R.rect(x - 4, y - 1, x + 3, y + 1, cz(GG.neopreno)); R.rect(x - 2, y - 2, x + 1, y - 2, cz(hex('#e8c040'))); R.rect(x + 3, y - 2, x + 5, y, cz(GG.piel)); R.pset(x - 5, y + 1, cz(GG.neopreno)); R.pset(x - 6, y + 2, cz(hex('#2a6ad8')));
    if (Math.sin(t * 3) > -0.6) { R.pset(x + 6, y + 1, GG.oroL); R.pset(x + 7, y + 2, c_gMez(GG.oroL, GG.AGUA[5], 0.5)); }
    c_gBurbujas(R, x + 4, y - 3, t, 6, G_SUP + 2); }
  c_gMedusa(R, Math.round(40 + Math.sin(t * 0.3) * 5), Math.round(96 + Math.sin(t * 0.6) * 4), t);
  c_gBurbujas(R, 262, 170, t, 4, G_SUP + 2);
  c_gMotas(R, t, 12, false, G_SUP + 3);
  return { encuadre: 'fondo', camara: 'subida', suelo: 172, superficie: G_SUP, libre: [20, 160], sol, barca: [166, 39, 246, 76], borda: [170, 52, 244], cubierta: 52, escalera: [246, 52, 246, 72], asoma: [[176, 40], [184, 40], [236, 40]], emerge: [210, 72], subida: [[130, 170], [200, 80]], fondo: 160, dy: Math.round(dy) };
}

// la paleta del gabinete: yeso y piedra templados, nogal, latón, el damero de mármol, el papel y el cielo de Roma
let d_PAL = null;

function d_P() {
  if (d_PAL) return d_PAL;
  const X = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, Array.isArray(v) ? v.map(hex) : hex(v)]));
  return (d_PAL = X({
    boveda: '#4e3a2a', bovedaL: '#5e4834', bovedaS: '#3e2c1e', bovedaD: '#33241a',
    pared: '#a8845a', paredL: '#bc9868', paredS: '#8e6c48', paredD: '#6e5236',
    piedra: '#c8b088', piedraL: '#e0caa0', piedraS: '#9a8262', piedraD: '#6e5c44',
    nogal: '#5a3a22', nogalL: '#7a5232', nogalS: '#3e2616', nogalD: '#24160c', nogalV: '#4a2e1a', fondoArm: '#2a1a10',
    laton: '#c8a040', latonL: '#f0d478', latonS: '#8a6a24', oro: '#e8c050', hierro: '#4a4a52', hierroL: '#8a8a96',
    marmolA: '#d8c8a4', marmolAS: '#c0ae8a', marmolB: '#8a5238', marmolBS: '#70402c', junta: '#4a3426', sueloSombra: '#3a2a1e',
    papel: '#ece0c0', papelS: '#c8b48a', pluma: '#f4f0e6', plumaL: '#ffffff', plumaS: '#b8b0a0',
    libro: ['#7a2a2a', '#2a4a6a', '#3a5a2a', '#6a4a2a', '#8a6a2a', '#4a2a4a', '#2a2a2a'],
    concha: '#f0d8c0', conchaS: '#c89a7a', conchaL: '#fff4e8', coral: '#d84a3a', coralS: '#9a2a22', amonita: '#b89a70', amonitaS: '#7a6244', amonitaL: '#dcc49a',
    geoda: '#7a4a9a', geodaL: '#c8a0e8', vidrio: '#6a9a9a', vidrioL: '#c8e8e0', agua: '#5a8a8a',
    cielo: ['#5a9ad8', '#6aa8e0', '#80b8e8', '#98c8ee', '#b4d6f0', '#d0e2ee', '#ecdcc0'], nube: '#ffffff', nubeM: '#e4ecf4', nubeS: '#b8c4d8',
    teja: '#b85a3a', tejaS: '#8a3e28', tejaL: '#d8805a', casa: '#e8c898', casaS: '#c09a6a', cupula: '#8a9aa8', cupulaL: '#b8c8d0', cupulaS: '#5a6a7a', pino: '#3a5a32', pinoL: '#5a7a42', pinoS: '#24401e', colina: '#8aa078', colinaS: '#6a8460',
    croco: '#5a6a3a', crocoL: '#76884a', crocoS: '#3e4a28', crocoV: '#c8c08a', gato: '#3a3440', gatoL: '#5a5260',
    azulMapa: '#2a5a8a', mota: '#fff0c8', fuego: '#ffb040', fuegoL: '#fff4b0', fuegoS: '#e0602a', cera: '#f4ecd8', ceraS: '#cfc4a8',
    tinta: '#141a2a', tintaL: '#3a4a6a', arenaR: '#e0c080',
  }));
}

// mezcla dos colores (f = 0, el primero; f = 1, el segundo)
function d_mezcla(a, b, f) { let r = 0xff000000; for (const s of [0, 8, 16]) { const p = (a >>> s) & 255, q = (b >>> s) & 255; r |= Math.round(p + (q - p) * f) << s; } return r >>> 0; }

// aclara un píxel hacia un color de luz (m = cuánto)
function d_aclara(R, x, y, m, [cr, cg, cb] = [255, 236, 190]) {
  if (x < 0 || x > 319 || y < 0 || y > 179) return; const c = R.pget(x, y), r = c & 255, g = (c >> 8) & 255, b = (c >> 16) & 255;
  R.pset(x, y, (0xff000000 | (Math.round(b + (cb - b) * m) << 16) | (Math.round(g + (cg - g) * m) << 8) | Math.round(r + (cr - r) * m)) >>> 0);
}

// el umbral de la trama ordenada 4 × 4 (0–1)
const d_B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

const d_b4 = (x, y) => (d_B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16;

// un fondo fijo: se pinta una vez en un búfer propio y se copia en cada fotograma
const d_CACHE = new WeakMap();

function d_fijo(R, clave, dibuja) {
  let m = d_CACHE.get(R); if (!m) d_CACHE.set(R, (m = {}));
  if (!m[clave]) { const b = R.nuevo(), prev = R.usar(b); dibuja(); R.usar(prev); m[clave] = b; }
  R.copiar(m[clave]);
}

// un cuarterón de madera en relieve: bisel con luz arriba a la izquierda y sombra abajo a la derecha, campo y vetas
function d_cuarteron(R, x0, y0, x1, y1, base, luz, sombra, veta, k = 0) {
  R.rect(x0, y0, x1, y1, sombra); R.rect(x0, y0, x1 - 1, y1 - 1, luz); R.rect(x0 + 1, y0 + 1, x1 - 1, y1 - 1, base);
  if (x1 - x0 < 6 || y1 - y0 < 6) return;
  for (let i = 0; i < 2; i++) { const vx = x0 + 3 + Math.floor(h(k, i, 520) * (x1 - x0 - 6)), ya = i ? Math.round(y0 + (y1 - y0) * 0.35) : y0 + 2;
    for (let y = ya; y < y1 - 1; y++) if (h(vx, y, 521 + i) > 0.07) R.pset(Math.min(x1 - 2, Math.max(x0 + 2, vx + Math.round(Math.sin(y * 0.08 + k * 1.7 + i * 2) * 1.4))), y, veta); }
}

// el contorno de una elipse (para aros y esferas), con los píxeles en su sitio
function d_elipse(R, cx, cy, rx, ry, c, desde = 0, hasta = Math.PI * 2) {
  const n = Math.max(12, Math.ceil((rx + ry) * 3)); for (let i = 0; i <= n; i++) { const a = desde + (hasta - desde) * i / n; R.pset(Math.round(cx + Math.cos(a) * rx), Math.round(cy + Math.sin(a) * ry), c); }
}

// una llama de vela viva (x, y: la base de la llama), con su pabilo; f escala la altura
function d_llama(R, x, y, t, f = 1) {
  const P = d_P(), al = Math.round((4 + Math.sin(t * 11) * 0.8 + Math.sin(t * 17.3) * 0.5) * f + 1), lado = Math.round(Math.sin(t * 6.1) * 0.7);
  R.pset(x, y, C.k);
  for (let j = 1; j <= al; j++) { const w = j < al * 0.5 ? 1 : 0, xx = x + (j > al * 0.6 ? lado : 0); R.rect(xx - w, y - j, xx + w, y - j, j < 2 ? P.fuegoS : j < al * 0.7 ? P.fuego : P.fuegoL); }
  R.pset(x, y - 1, P.fuegoL);
}

// el halo cálido de una llama: aclara a trama un disco de radio r
function d_halo(R, x, y, r, m) {
  for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i, j * 1.1) / r; if (d < 1 && d_b4(x + i, y + j) < 0.75 - d * 0.5) d_aclara(R, x + i, y + j, m * (1 - d * 0.7)); }
}

// EL FONDO FIJO DE LA GALERÍA: bóveda, cornisa, pilastras, paredes, armario con su contenido, tubo parlante, candil,
// marco de la ventana, astrolabio y reloj (sin lo que se mueve), vitrina, zócalo, suelo en damero, luz de la ventana,
// pies de los globos, máquina (marco), la mesa con el atril y los objetos quietos
function d_galeriaFija(R) {
  const { rect, pset, linea, disco, poligono } = R, K = C.k, P = d_P();
  // la bóveda: casetones de bajo contraste (zona del año y de Atom tranquilas), más oscura arriba
  for (let y = 0; y < 25; y++) for (let x = 0; x < 320; x++) { const v = y / 25 + (h(x >> 1, y >> 1, 500) - 0.5) * 0.12; pset(x, y, v < 0.3 ? P.bovedaD : v < 0.62 ? (d_b4(x, y) < (v - 0.3) * 3 ? P.boveda : P.bovedaD) : P.boveda); }
  for (let cx = -4; cx < 320; cx += 22) for (const [y0, y1] of [[3, 10], [13, 21]]) { if (cx > 268) continue; rect(cx + 2, y0, cx + 18, y0, P.bovedaS); rect(cx + 2, y0, cx + 2, y1, P.bovedaS); rect(cx + 3, y1, cx + 18, y1, P.bovedaL); rect(cx + 18, y0 + 1, cx + 18, y1, P.bovedaL); if (y0 > 10) pset(cx + 10, (y0 + y1) >> 1, P.bovedaL); }
  // la cornisa: moldura clara, dentículos y la sombra que deja en la pared
  rect(0, 23, 319, 24, P.piedraS); rect(0, 25, 319, 25, P.piedraL); rect(0, 26, 319, 27, P.piedra); for (let x = 0; x < 320; x += 4) rect(x, 28, x + 1, 29, P.piedra); rect(0, 30, 319, 30, P.piedraD);
  for (let x = 2; x < 320; x += 4) pset(x, 28, P.piedraS);
  for (let y = 23; y < 31; y++) for (let x = 270; x < 320; x++) pset(x, y, d_mezcla(R.pget(x, y), P.pared, Math.min(0.7, (x - 270) / 30)));
  // la pared de yeso: mancha suave, juntas de sillería apenas marcadas y sombra bajo la cornisa
  for (let y = 31; y < 108; y++) for (let x = 0; x < 320; x++) { const n = h(x >> 2, y >> 2, 501) * 0.5 + h(x >> 1, y, 502) * 0.25, f = y < 35 ? 0.5 : 0;
    const junta = (y - 31) % 12 === 0 || ((x + (Math.floor((y - 31) / 12) & 1) * 14) % 28 === 0 && h(x, y >> 2, 503) < 0.85);
    pset(x, y, junta && h(x >> 1, y, 504) < 0.7 ? P.paredS : f > 0 && d_b4(x, y) < 0.5 ? P.paredS : n > 0.6 ? P.paredL : n < 0.2 ? P.paredS : P.pared); }
  for (let k = 0; k < 60; k++) { const x = Math.round(h(k, 1, 505) * 319), y = 34 + Math.round(h(k, 2, 505) * 56); pset(x, y, P.paredD); }
  // las pilastras de piedra con su capitel, sus estrías y su basa
  for (const px of [98, 174, 262]) { rect(px, 31, px + 8, 107, P.piedra); rect(px, 31, px, 107, P.piedraL); rect(px + 8, 31, px + 8, 107, P.piedraD); for (const fx of [px + 2, px + 4, px + 6]) for (let y = 38; y < 100; y++) if ((y & 7) !== 0) pset(fx, y, P.piedraS);
    rect(px - 2, 31, px + 10, 35, P.piedraL); rect(px - 2, 34, px + 10, 35, P.piedraS); rect(px - 1, 36, px + 9, 36, P.piedraD); rect(px - 2, 100, px + 10, 107, P.piedra); rect(px - 2, 100, px + 10, 100, P.piedraL); rect(px - 2, 104, px + 10, 104, P.piedraS); }
  // el zócalo de nogal con cuarterones
  rect(0, 94, 319, 107, P.nogal); rect(0, 93, 319, 93, P.nogalL); rect(0, 94, 319, 94, P.nogalS); for (let c = 0; c < 15; c++) d_cuarteron(R, c * 22 + 3, 96, c * 22 + 19, 105, P.nogal, P.nogalL, P.nogalS, P.nogalV, c);
  rect(0, 106, 319, 107, P.nogalD);
  // el suelo de mármol en damero, con perspectiva (punto de fuga en 160, 12), más oscuro junto a la pared
  for (let y = 108; y < 180; y++) { const d = y - 12, fila = 1500 / d;
    for (let x = 0; x < 320; x++) { const X = (x - 160) / d * 7, fx = fila - Math.floor(fila), cX = X - Math.floor(X), cel = (Math.floor(fila) + Math.floor(X)) & 1;
      const junta = Math.floor(fila) !== Math.floor(1500 / (d + 1)) || cX < 0.045;
      let c = junta ? P.junta : cel ? (h(Math.floor(X), Math.floor(fila), 506) < 0.3 ? P.marmolBS : P.marmolB) : (h(Math.floor(X), Math.floor(fila), 507) < 0.3 ? P.marmolAS : P.marmolA);
      if (!junta && !cel && h(x >> 1, y, 508) > 0.93) c = P.marmolAS;
      if (!junta && Math.abs(Math.sin(X * 2.3 + fila * 3.1 + Math.sin(fila * 5 + X) * 1.5)) < 0.05) c = cel ? P.marmolBS : P.marmolAS;
      if (y < 113 && d_b4(x, y) < (113 - y) / 6) c = d_mezcla(c, C.k, 0.45);
      pset(x, y, c); } }
  // la alfombra turca bajo la mesa: un trapecio en perspectiva con su cenefa de rombos y puntos, el campo rojo con un
  // medallón y los flecos
  d_alfombra(R);
  // la luz de la ventana en el suelo, inclinada hacia la derecha
  for (let y = 108; y < 172; y++) { const d = (y - 108) * 0.7, xa = Math.round(116 + d), xb = Math.round(168 + d * 1.5), xm = Math.round((xa + xb) / 2);
    for (let x = xa; x <= xb; x++) { if (Math.abs(x - xm) < 1) continue; if (d_b4(x, y) < 0.7 - (y - 108) / 140) d_aclara(R, x, y, 0.3, [255, 240, 200]); } }
  // EL ARMARIO DE CURIOSIDADES (x 4–66)
  d_armario(R);
  // el tubo parlante de latón que baja de la bóveda y abre su bocina hacia la sala
  rect(74, 31, 77, 64, K); rect(75, 31, 76, 64, P.laton); rect(75, 31, 75, 64, P.latonL); for (const y of [40, 54]) { rect(73, y, 78, y + 1, P.latonS); }
  for (let k = 0; k < 10; k++) { const x = 76 + k, y = 64 + Math.round(k * 0.8); rect(x - 1, y - 1, x + 1, y + 1 + Math.floor(k / 3), K); }
  for (let k = 0; k < 10; k++) { const x = 76 + k, y = 64 + Math.round(k * 0.8); rect(x, y, x, y + Math.floor(k / 3), k < 5 ? P.laton : P.latonL); }
  poligono([[86, 68], [92, 66], [93, 78], [86, 76]], K); poligono([[87, 69], [91, 68], [92, 76], [87, 75]], P.latonS); rect(88, 70, 90, 74, P.nogalD);
  // el candil de pared: la placa de latón, el brazo y la vela (la llama es viva)
  disco(86, 50, 4, K); disco(86, 50, 3, P.latonS); disco(85, 49, 2, P.laton); linea(86, 50, 86, 46, P.laton); rect(83, 45, 89, 46, K); rect(84, 45, 88, 45, P.laton);
  rect(85, 41, 87, 44, P.cera); pset(87, 41, P.ceraS); rect(87, 42, 87, 44, P.ceraS);
  // LA VENTANA: el marco de piedra arqueado y el alféizar (el cristal lo pinta d_ventanaRoma en cada fotograma)
  disco(140, 60, 33, P.piedraS); disco(140, 60, 32, P.piedra); rect(107, 60, 173, 95, P.piedra); rect(107, 60, 107, 95, P.piedraL); rect(173, 60, 173, 95, P.piedraD);
  for (let k = -4; k <= 4; k++) { const a = -Math.PI / 2 + k * 0.33; linea(Math.round(140 + Math.cos(a) * 29), Math.round(60 + Math.sin(a) * 29), Math.round(140 + Math.cos(a) * 33), Math.round(60 + Math.sin(a) * 33), P.piedraS); }
  rect(136, 25, 144, 30, P.piedraL); rect(137, 26, 143, 30, P.piedra); rect(137, 30, 143, 30, P.piedraS);
  rect(104, 92, 176, 95, P.piedraL); rect(104, 94, 176, 95, P.piedraS); rect(105, 96, 175, 96, P.paredD);
  // el astrolabio colgado: la anilla, el trono y la madre con sus marcas (la red la pinta d_astrolabio)
  rect(203, 34, 205, 36, P.latonS); pset(204, 35, K); rect(201, 37, 207, 39, P.laton); rect(201, 37, 207, 37, P.latonL);
  disco(204, 53, 15, K); disco(204, 53, 14, (x, y) => (x + y < 204 + 53 - 8 ? P.latonL : x + y > 204 + 53 + 10 ? P.latonS : P.laton)); disco(204, 53, 11, P.latonS); disco(204, 53, 10, P.laton);
  for (let k = 0; k < 24; k++) { const a = k / 24 * Math.PI * 2; pset(Math.round(204 + Math.cos(a) * 12.5), Math.round(53 + Math.sin(a) * 12.5), k % 6 ? P.latonS : K); }
  d_elipse(R, 204, 57, 7, 4, P.latonS); d_elipse(R, 204, 55, 9, 6, P.latonS);
  // la caja del reloj de péndulo (x 234–254, y 30–80): copete, esfera, puerta acristalada
  rect(233, 34, 255, 82, K); rect(234, 35, 254, 81, P.nogal); rect(234, 35, 254, 36, P.nogalL); rect(253, 37, 254, 81, P.nogalS); poligono([[232, 35], [244, 27], [256, 35]], K); poligono([[234, 34], [244, 29], [254, 34]], P.nogalL); pset(244, 28, P.laton);
  disco(244, 45, 8, K); disco(244, 45, 7, P.papel); disco(243, 44, 5, d_mezcla(P.papel, C.blanco, 0.4)); for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; pset(Math.round(244 + Math.cos(a) * 6), Math.round(45 + Math.sin(a) * 6), k % 3 ? P.papelS : K); }
  rect(237, 56, 251, 78, K); rect(238, 57, 250, 77, P.fondoArm); rect(238, 57, 239, 77, d_mezcla(P.fondoArm, P.vidrioL, 0.2));
  rect(232, 82, 256, 84, K); rect(233, 82, 255, 83, P.nogalL);
  // la vitrina de los imanes (x 186–258): marco de nogal, fondo oscuro, piedras, monedas, conchas y cristal
  rect(185, 74, 259, 101, K); rect(186, 75, 258, 100, P.nogal); rect(186, 75, 258, 76, P.nogalL); rect(189, 78, 255, 98, P.fondoArm);
  rect(189, 88, 255, 88, P.nogalS); rect(189, 89, 255, 89, P.nogalL);
  for (let k = 0; k < 5; k++) { const x = 193 + k * 7; disco(x, 85, 2.5, K); disco(x, 85, 2, k % 2 ? P.hierro : P.piedraS); pset(x - 1, 84, P.hierroL); }
  for (let k = 0; k < 4; k++) { const x = 196 + k * 6; disco(x, 96, 2, K); disco(x, 96, 1.5, P.oro); pset(x - 1, 95, P.latonL); }
  poligono([[222, 98], [230, 92], [234, 98]], P.concha); linea(223, 97, 230, 93, P.conchaS); pset(231, 94, P.conchaL);
  rect(229, 82, 235, 87, K); rect(230, 83, 234, 86, P.hierro); rect(230, 83, 234, 83, P.hierroL); rect(231, 81, 233, 82, P.coral);
  for (let k = 0; k < 3; k++) { const x = 241 + k * 5; poligono([[x, 87], [x + 2, 80], [x + 4, 87]], k === 1 ? P.geodaL : P.geoda); pset(x + 2, 82, P.geodaL); }
  for (let k = 0; k < 3; k++) { const x = 238 + k * 6; disco(x, 96, 2.5, K); disco(x, 96, 2, P.amonita); pset(x, 96, P.amonitaS); }
  for (const lx of [188, 254]) { rect(lx, 100, lx + 2, 113, K); rect(lx + 1, 100, lx + 1, 112, P.nogalL); }
  rect(186, 113, 258, 114, P.sueloSombra);
  // los pies de los globos (el aro del horizonte, el pie de tres patas) y su sombra
  for (const [gx, gy, r] of [[38, 120, 10], [242, 118, 11]]) {
    rect(gx - r - 2, 150, gx + r + 2, 151, P.sueloSombra);
    for (const dx of [-r + 2, 0, r - 2]) { linea(gx, gy + r + 3, gx + dx, 150, K); linea(gx + 1, gy + r + 3, gx + dx + 1, 150, P.nogal); }
    rect(gx - 2, gy + r + 1, gx + 2, gy + r + 4, K); rect(gx - 1, gy + r + 2, gx + 1, gy + r + 3, P.nogalL);
  }
  // el marco de la máquina de engranajes (x 270–316): dos postes, el travesaño y la base, con su sombra
  rect(270, 150, 318, 152, P.sueloSombra);
  for (const px of [271, 313]) { rect(px, 92, px + 4, 150, K); rect(px + 1, 93, px + 3, 149, P.nogal); rect(px + 1, 93, px + 1, 149, P.nogalL); }
  rect(269, 90, 319, 94, K); rect(270, 91, 318, 93, P.nogalL); rect(269, 140, 319, 145, K); rect(270, 141, 318, 144, P.nogal); rect(270, 141, 318, 141, P.nogalL);
  // LA MESA GRANDE: patas torneadas, travesaño, faldón con cuarterones y el tablero visto un poco desde arriba
  rect(100, 156, 228, 158, P.sueloSombra); for (let x = 100; x < 228; x++) if (x & 1) pset(x, 155, P.sueloSombra);
  for (const lx of [107, 217]) { rect(lx, 150, lx + 5, 157, K); rect(lx + 1, 150, lx + 4, 156, P.nogal); rect(lx + 1, 150, lx + 1, 156, P.nogalL); rect(lx - 1, 153, lx + 6, 154, K); rect(lx, 153, lx + 5, 153, P.nogalL); }
  rect(112, 154, 216, 155, K); rect(112, 154, 216, 154, P.nogalS);
  poligono([[110, 137], [218, 137], [224, 145], [104, 145]], K); poligono([[111, 138], [217, 138], [222, 144], [106, 144]], (x, y) => (h(x >> 2, y, 509) > 0.8 ? P.nogalV : y < 140 ? P.nogalL : P.nogal));
  for (let k = 0; k < 6; k++) { const yy = 139 + (k % 5); let x = 108 + Math.round(h(k, 1, 510) * 40); while (x < 218) { const L = 6 + Math.round(h(x, k, 511) * 16); rect(x, yy, Math.min(220, x + L), yy, P.nogalS); x += L + 8; } }
  rect(103, 145, 225, 150, K); rect(104, 146, 224, 149, P.nogal); rect(104, 146, 224, 146, P.nogalL);
  for (let k = 0; k < 5; k++) d_cuarteron(R, 112 + k * 21, 147, 128 + k * 21, 149, P.nogal, P.nogalL, P.nogalS, P.nogalV, 30 + k);
  // EL ATRIL inclinado sobre la mesa (el mapa lo pinta c_mapaKircher en cada fotograma), con el puntal de atrás
  rect(160, 104, 168, 112, K); rect(161, 105, 167, 112, P.nogalS);
  poligono([[119, 110], [209, 110], [213, 144], [115, 144]], K); poligono([[120, 111], [208, 111], [211, 143], [117, 143]], P.nogal);
  rect(117, 142, 211, 143, P.nogalL); rect(115, 144, 213, 145, K); rect(116, 144, 212, 144, P.nogalL);
  // sobre la mesa: los libros apilados a la izquierda, el tintero, el compás y el candelero de la derecha
  rect(104, 132, 118, 139, K); rect(105, 133, 117, 135, P.libro[0]); rect(105, 136, 117, 138, P.libro[1]); rect(115, 133, 117, 138, P.papel); pset(108, 134, P.oro); pset(108, 137, P.oro);
  rect(106, 129, 116, 132, K); rect(107, 130, 115, 131, P.libro[2]); rect(113, 130, 115, 131, P.papel);
  rect(207, 138, 213, 143, K); rect(208, 139, 212, 142, P.tinta); pset(208, 139, P.tintaL); rect(207, 137, 213, 137, P.latonS);
  linea(186, 145, 196, 140, K); linea(186, 146, 197, 141, P.hierroL); disco(197, 140, 1, P.laton);
  rect(215, 140, 223, 143, K); rect(216, 141, 222, 142, P.laton); rect(216, 141, 222, 141, P.latonL); rect(218, 126, 220, 140, P.cera); rect(220, 127, 220, 140, P.ceraS); pset(218, 130, P.ceraS);
}

// la alfombra bajo la mesa (y 146–172): trapecio de x 88–240 arriba a x 70–258 abajo, cenefa azul con rombos, campo
// rojo con un medallón de rombos, flecos y la sombra que deja la mesa
function d_alfombra(R) {
  const P = d_P(), y0 = 146, y1 = 172, rojo = hex('#8a2a24'), rojoS = hex('#6e2020'), azul = hex('#2a3a5a'), crema = hex('#d8c49a'), ocre = hex('#c8903a');
  for (let y = y0; y <= y1; y++) { const u = (y - y0) / (y1 - y0), xa = Math.round(88 - 18 * u), xb = Math.round(240 + 18 * u), wy = Math.round(3 + 2 * u);
    for (let x = xa; x <= xb; x++) { const bx = Math.min(x - xa, xb - x), by = Math.min(y - y0, y1 - y), bd = Math.min(bx, by * 2);
      let c = rojo;
      if (bd < 1) c = crema; else if (bd < wy * 2 + 2) { c = azul; const ph = (bx < by * 2 ? y : x) % 8, q = Math.abs(ph - 4) + Math.abs(bd - wy - 1); if (q === 2) c = ocre; if (q === 0) c = crema; }
      else { const cx = 164, cy = (y0 + y1) / 2, q = Math.abs(x - cx) / 3 + Math.abs(y - cy); if (q < 7 && q > 5.5) c = ocre; else if (q < 3) c = azul; else if (((x >> 1) + y) % 6 === 0 && h(x >> 2, y >> 1, 515) > 0.4) c = rojoS; }
      R.pset(x, y, c); } }
  for (let y = y0; y <= y1; y++) { const u = (y - y0) / (y1 - y0); R.pset(Math.round(88 - 18 * u) - 1, y, crema); R.pset(Math.round(240 + 18 * u) + 1, y, crema); }
  for (let x = 70; x <= 258; x += 2) R.pset(x, y1 + 1, crema);
}

// el armario de curiosidades (x 4–66, y 28–108): cuerpo de nogal, cuatro baldas y lo que hay en cada una
function d_armario(R) {
  const { rect, pset, linea, disco, poligono } = R, K = C.k, P = d_P();
  rect(3, 31, 67, 108, K); rect(4, 32, 66, 107, P.nogal); rect(7, 34, 63, 104, P.fondoArm);
  for (let y = 34; y < 105; y++) for (let x = 7; x <= 63; x++) if (h(x >> 1, y >> 2, 512) > 0.85) pset(x, y, P.nogalD);
  rect(1, 28, 69, 32, K); rect(2, 29, 68, 31, P.nogalL); rect(2, 31, 68, 31, P.nogalS); rect(4, 32, 4, 107, P.nogalL); rect(65, 32, 66, 107, P.nogalS);
  for (const y of [51, 70, 89]) { rect(7, y, 63, y + 2, P.nogal); rect(7, y, 63, y, P.nogalL); rect(7, y + 3, 63, y + 3, P.nogalD); }
  rect(4, 104, 66, 107, P.nogal); rect(4, 104, 66, 104, P.nogalL);
  // balda 1: libros de pie (lomos de colores con nervios dorados, sin letras), una amonita y un tarro con un pez
  let x = 8; for (let k = 0; k < 10; k++) { const w = 2 + Math.round(h(k, 1, 513) * 2), al = 10 + Math.round(h(k, 2, 513) * 5), c = P.libro[k % 7];
    rect(x, 51 - al, x + w, 50, K); rect(x + 1, 52 - al, x + w - 1, 50, c); pset(x + 1, 54 - al, P.oro); pset(x + 1, 47, P.oro); if (w > 2) rect(x + 1, 52 - al, x + 1, 50, d_mezcla(c, C.blanco, 0.25)); x += w + 1; }
  disco(44, 45, 5.5, K); disco(44, 45, 5, P.amonita); for (let a = 0; a < 12; a += 0.3) { const r = a * 0.4; pset(Math.round(44 + Math.cos(a) * r), Math.round(45 + Math.sin(a) * r), P.amonitaS); } pset(42, 42, P.amonitaL);
  rect(52, 39, 61, 50, K); rect(53, 41, 60, 49, P.agua); rect(53, 38, 60, 40, P.ceraS); rect(53, 41, 53, 49, P.vidrioL); poligono([[55, 45], [58, 43], [59, 45], [58, 47]], P.oro); pset(54, 44, P.oro); pset(54, 46, P.oro);
  // balda 2: la caracola, el coral rojo, la geoda morada y libros tumbados
  poligono([[8, 68], [12, 58], [20, 66], [18, 68]], K); poligono([[9, 67], [12, 60], [18, 66], [17, 67]], P.concha); linea(10, 66, 13, 60, P.conchaS); linea(13, 67, 15, 62, P.conchaS); pset(16, 64, P.conchaL);
  rect(25, 67, 33, 68, P.nogalS); linea(29, 67, 29, 57, P.coral); linea(29, 62, 25, 57, P.coral); linea(29, 63, 33, 58, P.coral); linea(26, 59, 24, 56, P.coral); pset(32, 58, P.coralS); pset(30, 65, P.coralS);
  disco(41, 64, 5, K); disco(41, 64, 4.5, P.piedraS); disco(41, 64, 3, P.geoda); pset(40, 63, P.geodaL); pset(42, 65, P.geodaL); pset(41, 62, C.blanco);
  for (let k = 0; k < 4; k++) { const y = 67 - k * 3, c = P.libro[(k + 3) % 7]; rect(48 + (k & 1), y - 2, 62 - (k & 1), y, K); rect(49 + (k & 1), y - 1, 61 - (k & 1), y - 1, c); rect(58, y - 1, 61 - (k & 1), y - 1, P.papel); }
  // balda 3: el colmillo de narval tumbado (espiral) y la linterna mágica de latón con su chimenea
  for (let k = 0; k < 34; k++) { const xx = 9 + k, y0 = 86 - Math.round(k * 0.12), gr = k < 30 ? 2 : 1; rect(xx, y0 - gr, xx, y0, P.concha); if ((k % 4) === 0) pset(xx, y0 - gr, P.conchaS); if ((k % 4) === 2) pset(xx, y0, P.conchaS); }
  rect(48, 76, 62, 87, K); rect(49, 77, 61, 86, P.laton); rect(49, 77, 61, 77, P.latonL); rect(60, 78, 61, 86, P.latonS); rect(53, 72, 56, 76, K); rect(54, 72, 55, 75, P.latonS); rect(52, 70, 57, 71, P.latonS);
  disco(60, 80, 3, K); disco(60, 80, 2, P.laton);
  // balda 4: los infolios, el caparazón de tortuga, minerales y tarros
  rect(8, 99, 28, 103, K); rect(9, 100, 27, 102, P.libro[3]); rect(9, 100, 27, 100, d_mezcla(P.libro[3], C.blanco, 0.25)); rect(24, 100, 27, 102, P.papel);
  disco(18, 97, 6, K); disco(18, 97, 5, (xx, yy) => (yy > 97 ? K : ((xx >> 1) + (yy >> 1)) & 1 ? P.crocoL : P.croco)); rect(12, 98, 24, 103, K); rect(13, 98, 23, 98, P.crocoS);
  for (let k = 0; k < 3; k++) { const xx = 32 + k * 4; poligono([[xx, 103], [xx + 1, 98 - k], [xx + 3, 103]], [P.geodaL, P.piedraL, P.coral][k]); }
  for (let k = 0; k < 2; k++) { const xx = 46 + k * 9; rect(xx, 94, xx + 6, 103, K); rect(xx + 1, 96, xx + 5, 102, k ? P.coralS : P.vidrio); rect(xx + 1, 93, xx + 5, 95, P.ceraS); pset(xx + 1, 97, P.vidrioL); }
}

// ROMA POR LA VENTANA (x 112–168, y 32–92, arco con centro 140, 60 y radio 28): cielo tramado, tres capas de nubes,
// golondrinas, la ciudad (cúpula de San Pedro, tejados, campanario, pino piñonero, ciprés) y el parteluz con el plomo
function d_ventanaRoma(R, t) {
  const { rect, pset, linea, disco } = R, K = C.k, P = d_P();
  const den = (x, y) => (y >= 60 ? x >= 112 && x <= 168 && y <= 91 : (x - 140) ** 2 + (y - 60) ** 2 <= 28 * 28);
  R.recorte([112, 32, 168, 91]);
  const n = P.cielo.length - 1;
  for (let y = 32; y < 92; y++) for (let x = 112; x <= 168; x++) if (den(x, y)) { let v = (y - 32) / 60 * n + Math.max(0, 1 - Math.hypot(x - 158, y - 70) / 26) * 1.2; v = Math.min(n, v); let l = Math.floor(v); if (v - l > d_b4(x, y)) l = Math.min(n, l + 1); pset(x, y, P.cielo[l]); }
  // las nubes, de tres tonos, a tres velocidades (las de atrás más despacio)
  for (const [k, vel, y, w] of [[0, 0.8, 44, 16], [1, 1.5, 54, 12], [2, 2.6, 38, 10], [3, 1.1, 62, 14]]) { const cx = 104 + ((h(k, 1, 530) * 80 + t * vel) % 80); d_nubeRecortada(R, cx, y, w, den); }
  // golondrinas que cruzan
  for (let k = 0; k < 3; k++) { const u = ((t * (7 + k * 3) + h(k, 2, 531) * 90) % 90), x = Math.round(106 + u), y = Math.round(44 + k * 7 + Math.sin(t * 2 + k) * 3), al = Math.floor(t * 8 + k) % 2;
    if (den(x, y)) { pset(x, y, K); pset(x - 1, y - al, K); pset(x + 1, y - al, K); pset(x - 2, y - 1 + al, K); pset(x + 2, y - 1 + al, K); } }
  R.recorte(null);
  // la ciudad (fija, de un búfer)
  const c = d_ciudadRoma(R); for (let y = 0; y < c.h; y++) for (let x = 0; x < c.w; x++) { const v = c.px[y * c.w + x]; if (v && den(112 + x, 32 + y)) pset(112 + x, 32 + y, v); }
  // el pino piñonero se mece
  { const s = Math.round(Math.sin(t * 0.9) * 0.7); for (let k = 0; k < 9; k++) { const xx = 120 + k * 2 + s, yy = 66 + Math.round(Math.abs(k - 4) * 0.6); rect(xx - 1, yy - 2, xx + 1, yy, k % 3 ? P.pino : P.pinoL); } }
  // el parteluz, el travesaño y el plomo de los vidrios, con un brillo en el cristal
  rect(139, 32, 141, 91, K); rect(140, 32, 140, 91, P.piedra); rect(112, 61, 168, 63, K); rect(112, 62, 168, 62, P.piedra);
  for (let x = 120; x < 168; x += 9) if (x < 136 || x > 143) for (let y = 34; y < 92; y++) if (den(x, y) && (y & 1)) pset(x, y, d_mezcla(R.pget(x, y), K, 0.35));
  for (let y = 46; y < 92; y += 10) for (let x = 112; x <= 168; x++) if (den(x, y) && (x & 1) && y !== 62) pset(x, y, d_mezcla(R.pget(x, y), K, 0.35));
  for (let k = 0; k < 10; k++) { const x = 114 + k, y = 88 - k * 2; if (den(x, y)) { d_aclara(R, x, y, 0.35, [255, 255, 255]); d_aclara(R, x, y - 1, 0.35, [255, 255, 255]); } }
}

// una nube pequeña de tres tonos (sombra, cuerpo, luz), solo dentro de den(x, y)
function d_nubeRecortada(R, cx, cy, w, den) {
  const P = d_P(), bolas = [[0, 0, w * 0.32], [w * 0.28, 1, w * 0.26], [-w * 0.3, 1, w * 0.24], [w * 0.1, -w * 0.18, w * 0.24]];
  for (const [dx, dy, r] of bolas) R.disco(cx + dx, cy + dy, r, (x, y, d) => (den(x, y) ? (y > cy + 1 ? P.nubeS : d < 0.6 && y < cy - 1 ? P.nube : P.nubeM) : R.pget(x, y)));
}

// la ciudad de Roma para la ventana, en un búfer de 57 × 60 con transparencia (0): colinas, tejados, casas, el
// campanario, la cúpula de San Pedro con su linterna y su tambor, el ciprés y el tronco del pino
let d_CIUDAD = null;

function d_ciudadRoma(R) {
  if (d_CIUDAD) return d_CIUDAD;
  const w = 57, hh = 60, px = new Uint32Array(w * hh), P = d_P(), K = C.k;
  const S = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < w && y < hh) px[y * w + x] = c; };
  const Rc = (x0, y0, x1, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) S(x, y, c); };
  // las colinas del Janículo, lejos
  for (let x = 0; x < w; x++) { const top = 34 + Math.round(Math.sin(x * 0.12) * 2 + Math.sin(x * 0.31) * 1); for (let y = top; y < hh; y++) S(x, y, y < top + 1 ? P.colina : ((x + y) & 3) ? P.colinaS : P.colina); }
  // la cúpula de San Pedro: tambor con columnas, casquete con nervios, linterna y cruz pequeña
  const cx = 40, base = 34;
  Rc(cx - 9, base - 6, cx + 9, base, P.casaS); for (let x = cx - 8; x <= cx + 8; x += 2) Rc(x, base - 5, x, base - 1, P.casa);
  for (let y = 0; y < 10; y++) { const r = Math.round(Math.sqrt(Math.max(0, 81 - (y * 0.95) ** 2))); for (let x = cx - r; x <= cx + r; x++) S(x, base - 6 - y, x < cx - 2 ? P.cupulaL : x > cx + 3 ? P.cupulaS : P.cupula); }
  for (const dx of [-5, 0, 5]) for (let y = 0; y < 9; y++) S(cx + dx * (1 - y / 12), base - 7 - y, P.cupulaS);
  Rc(cx - 1, base - 19, cx + 1, base - 16, P.casa); S(cx, base - 20, P.casaS); S(cx, base - 21, P.casaS);
  // el campanario
  Rc(10, 22, 15, 40, P.casa); Rc(14, 22, 15, 40, P.casaS); for (let y = 25; y < 38; y += 5) { S(12, y, K); S(12, y + 1, K); } for (let y = 0; y < 5; y++) Rc(12 - (4 - y) / 2, 17 + y, 13 + (4 - y) / 2, 17 + y, P.teja);
  // los tejados y las fachadas de la ciudad, en dos filas
  for (let k = 0; k < 9; k++) { const x0 = k * 7 - 3 + Math.round(h(k, 1, 532) * 3), al = 6 + Math.round(h(k, 2, 532) * 5), y0 = 46 - al;
    Rc(x0, y0, x0 + 6, 52, k % 2 ? P.casa : d_mezcla(P.casa, P.teja, 0.25)); Rc(x0 + 5, y0, x0 + 6, 52, P.casaS); for (let j = 0; j < 3; j++) Rc(x0 - 1 + j, y0 - 3 + j, x0 + 7 - j, y0 - 3 + j, j ? P.teja : P.tejaL);
    for (let y = y0 + 2; y < 50; y += 4) S(x0 + 2, y, P.casaS); }
  for (let k = 0; k < 7; k++) { const x0 = k * 9 - 2, y0 = 50 + Math.round(h(k, 3, 533) * 3); Rc(x0, y0, x0 + 8, hh - 1, k % 2 ? P.casa : P.casaS); for (let j = 0; j < 3; j++) Rc(x0 - 1 + j, y0 - 3 + j, x0 + 9 - j, y0 - 3 + j, j === 2 ? P.tejaS : P.teja); for (let xx = x0 + 2; xx < x0 + 8; xx += 3) Rc(xx, y0 + 3, xx, y0 + 5, P.tejaS); }
  // el ciprés y el tronco del pino (la copa se pinta aparte y se mece)
  for (let y = 0; y < 22; y++) { const r = Math.round(Math.sin(y / 22 * Math.PI) * 2.2); Rc(30 - r, 26 + y, 30 + r, 26 + y, (y + r) & 1 ? P.pinoS : P.pino); }
  Rc(14, 36, 14, 50, P.tejaS); Rc(13, 36, 13, 38, P.tejaS); Rc(15, 36, 15, 39, P.tejaS);
  return (d_CIUDAD = { w, h: hh, px });
}

// el cocodrilo disecado que cuelga de la bóveda por dos cuerdas (cx, cy: el centro del lomo)
function d_cocodrilo(R, cx, cy, t) {
  const { rect, pset, linea, poligono } = R, K = C.k, P = d_P(); cx = Math.round(cx); cy = Math.round(cy);
  linea(cx - 22, 0, cx - 20, cy - 2, P.bovedaL); linea(cx + 20, 0, cx + 18, cy - 2, P.bovedaL);
  // el cuerpo: del hocico (izquierda) a la cola (derecha), con las placas del lomo
  const perfil = (x) => { const u = (x - (cx - 34)) / 68; return u < 0.2 ? 1 + u * 12 : u < 0.6 ? 3.6 : Math.max(1, 3.6 - (u - 0.6) * 7); };
  for (let x = cx - 34; x <= cx + 34; x++) { const r = Math.round(perfil(x)), yy = cy + Math.round(Math.sin((x - cx) * 0.08 + t * 0.6) * (x > cx + 10 ? 1 : 0));
    rect(x, yy - r - 1, x, yy + r + 1, K); rect(x, yy - r, x, yy + r, P.croco); pset(x, yy - r, P.crocoL); pset(x, yy + r, P.crocoV); if ((x & 3) === 0 && r > 1) pset(x, yy - r + 1, P.crocoS); }
  // las patas abiertas, el ojo y los dientes
  for (const [px, d] of [[cx - 18, -1], [cx + 4, 1]]) { linea(px, cy + 3, px + d * 3, cy + 7, K); linea(px + 3, cy + 3, px + 3 + d * 3, cy + 7, K); pset(px + d * 3, cy + 6, P.croco); pset(px + 3 + d * 3, cy + 6, P.croco); }
  pset(cx - 27, cy - 2, P.latonL); pset(cx - 27, cy - 3, K);
  for (let x = cx - 33; x < cx - 26; x += 2) pset(x, cy + 1, C.blanco);
}

// el gato del armario, sentado de perfil (x, y: sus patas), que mueve la cola y a veces gira la cabeza
function d_gato(R, x, y, t) {
  const { rect, pset } = R, K = C.k, P = d_P();
  rect(x - 3, y - 6, x + 3, y, K); rect(x - 2, y - 5, x + 2, y, P.gato); rect(x - 2, y - 5, x - 2, y - 1, P.gatoL);
  const mira = (t % 6) > 4.5 ? 1 : 0; rect(x - 3 + mira, y - 10, x + 1 + mira, y - 6, K); rect(x - 2 + mira, y - 9, x + mira, y - 7, P.gato); pset(x - 3 + mira, y - 11, K); pset(x + 1 + mira, y - 11, K);
  pset(x - 1 + mira, y - 8, mira ? P.latonL : P.oro);
  for (let k = 0; k < 5; k++) { const a = Math.sin(t * 2.4) * 0.8, xx = Math.round(x + 3 + k * Math.cos(a * k / 4)), yy = Math.round(y - 1 - k * Math.sin(Math.abs(a) * k / 4 + 0.2)); pset(xx, yy, P.gatoL); pset(xx, yy + 1, K); }
}

// la red del astrolabio: un anillo excéntrico y las puntas de estrella que giran, y la alidada que oscila
function d_astrolabio(R, cx, cy, t) {
  const { pset, linea } = R, P = d_P(), a = t * 0.25;
  d_elipse(R, cx + Math.round(Math.cos(a) * 3), cy + Math.round(Math.sin(a) * 3), 6, 6, P.latonL);
  for (let k = 0; k < 6; k++) { const b = a + k * Math.PI / 3, r = 5 + (k % 3) * 2; linea(cx, cy, Math.round(cx + Math.cos(b) * r), Math.round(cy + Math.sin(b) * r), P.latonL); pset(Math.round(cx + Math.cos(b) * (r + 1)), Math.round(cy + Math.sin(b) * (r + 1)), P.oro); }
  const b = Math.sin(t * 0.5) * 0.6 + 0.4; linea(Math.round(cx - Math.cos(b) * 13), Math.round(cy - Math.sin(b) * 13), Math.round(cx + Math.cos(b) * 13), Math.round(cy + Math.sin(b) * 13), C.k);
  pset(cx, cy, C.k);
}

// las agujas del reloj de péndulo y el péndulo que oscila tras su cristal
function d_relojPendulo(R, cx, t) {
  const { linea, disco, pset } = R, K = C.k, P = d_P(), m = t / 60 * Math.PI * 2 - Math.PI / 2;
  linea(cx, 45, cx + 2, 42, K); linea(cx, 45, Math.round(cx + Math.cos(m) * 5), Math.round(45 + Math.sin(m) * 5), K); pset(cx, 45, P.latonS);
  const a = Math.sin(t * Math.PI) * 0.32, bx = Math.round(cx + Math.sin(a) * 15), by = Math.round(57 + Math.cos(a) * 15);
  R.recorte([238, 57, 250, 77]); linea(cx, 57, bx, by, P.latonS); disco(bx, by, 3, K); disco(bx, by, 2.4, P.laton); pset(bx - 1, by - 1, P.latonL); R.recorte(null);
}

// un globo que gira (cx, cy, r; rot: el giro): el celeste, azul con estrellas y una figura de puntos; el terráqueo, mar
// azul con continentes que pasan; el meridiano de latón, la luz arriba a la izquierda y la sombra abajo a la derecha
function d_globo(R, cx, cy, r, rot, tipo) {
  const P = d_P(), K = C.k;
  R.disco(cx, cy, r + 1, K);
  R.disco(cx, cy, r, (x, y, d) => {
    const nx = (x + 0.5 - cx) / r, ny = (y + 0.5 - cy) / r, nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny)), lon = Math.atan2(nx, nz) + rot, lat = Math.asin(ny);
    const luz = -nx * 0.5 - ny * 0.6 + nz * 0.6; let c;
    if (tipo === 'celeste') { const st = h(Math.floor(lon * 5), Math.floor(lat * 6), 540) > 0.86; c = st ? P.latonL : d > 0.85 ? hex('#1a2a4a') : hex('#24386a'); }
    else { const tierra = Math.sin(lon * 2) + Math.sin(lon * 3 + lat * 2) * 0.6 + Math.cos(lat * 3) * 0.3 > 0.7; c = tierra ? (luz > 0.3 ? hex('#d8c08a') : hex('#b89a62')) : (luz > 0.3 ? hex('#6a9ac8') : hex('#4a78a8')); }
    if (luz < 0 && d_b4(x, y) < -luz) c = d_mezcla(c, K, 0.35); if (luz > 0.75 && d_b4(x, y) < 0.3) c = d_mezcla(c, C.blanco, 0.4); return c; });
  d_elipse(R, cx, cy, r + 2, r + 2, P.laton, -Math.PI * 0.95, Math.PI * 0.45); d_elipse(R, cx, cy + 1, r + 3, 3, P.latonS, 0, Math.PI); d_elipse(R, cx, cy + 1, r + 3, 3, P.laton, Math.PI, Math.PI * 2);
  R.pset(cx, cy - r - 2, P.latonL);
}

// la máquina de engranajes: la rueda grande, la mediana y la pequeña engranadas (giran en sentidos contrarios), la
// manivela que da vueltas y la pesa que sube y baja colgada de su cuerda
function d_maquina(R, t) {
  const P = d_P(), K = C.k;
  d_engranaje(R, 290, 112, 11, t * 0.6, P.laton, 14); d_engranaje(R, 305, 128, 6, -t * 0.6 * 11 / 6 + 0.2, P.latonL, 8); d_engranaje(R, 300, 101, 5, -t * 0.6 * 11 / 5, P.laton, 7);
  const a = t * 0.6; R.linea(290, 112, Math.round(290 + Math.cos(a) * 7), Math.round(112 + Math.sin(a) * 7), P.hierro);
  const py = Math.round(132 + Math.sin(t * 0.6) * 5); R.linea(282, 112, 282, py, P.papelS); R.rect(279, py, 285, py + 6, K); R.rect(280, py + 1, 284, py + 5, P.hierro); R.rect(280, py + 1, 284, py + 1, P.hierroL);
}

// una rueda dentada de latón (cx, cy, r; rot: el giro; n dientes)
function d_engranaje(R, cx, cy, r, rot, col, n = 12) {
  const { rect, pset, disco, linea } = R, P = d_P();
  for (let i = 0; i < n; i++) { const a = rot + i / n * Math.PI * 2, x = Math.round(cx + Math.cos(a) * (r + 1)), y = Math.round(cy + Math.sin(a) * (r + 1)); rect(x - 1, y - 1, x + 1, y + 1, C.k); pset(x, y, col); }
  disco(cx, cy, r, C.k); disco(cx, cy, r - 1, col); disco(cx, cy, r - 3, P.latonS);
  for (let i = 0; i < 4; i++) { const a = rot + i * Math.PI / 2; linea(cx, cy, Math.round(cx + Math.cos(a) * (r - 2)), Math.round(cy + Math.sin(a) * (r - 2)), col); }
  disco(cx, cy, 2, C.k); pset(cx, cy, P.latonL);
}

// LA CÁMARA 'CERCA' DE KIRCHER: la mesa vista desde arriba con el mapa grande y lo que lo rodea
function d_kircherCerca(R, t, o) {
  const { rect, pset, linea, disco } = R, K = C.k, P = d_P();
  d_fijo(R, 'kircherCerca', () => d_mesaCercaFija(R));
  // la vela de la derecha: llama, halo cálido en la mesa, el hilo de humo y la polilla que la ronda
  if (o.vela !== false) {
    d_halo(R, 300, 100, 30, 0.12 + Math.sin(t * 7) * 0.02 + Math.sin(t * 13) * 0.01); d_llama(R, 300, 96, t, 1.2);
    for (let k = 0; k < 7; k++) { const y = 88 - k * 3 - ((t * 6) % 3), x = Math.round(300 + Math.sin(t * 1.6 + k * 0.7) * (k * 0.5)); if (y > 50) pset(x, Math.round(y), d_mezcla(R.pget(x, Math.round(y)), C.blanco, 0.3)); }
    const pa = t * 3.1, mx = Math.round(300 + Math.cos(pa) * 9 + Math.sin(pa * 2.3) * 2), my = Math.round(92 + Math.sin(pa) * 5); pset(mx, my, P.papelS); pset(mx - 1, my - (Math.floor(t * 14) & 1), P.papel); pset(mx + 1, my - (Math.floor(t * 14) & 1), P.papel);
  }
  // el reloj de arena: la arena cae
  { const u = (t % 20) / 20; for (let y = 0; y < 4; y++) rect(18 - y + Math.round(u * 2), 132 + y, 22 + y - Math.round(u * 2), 132 + y, y < 4 - u * 4 ? P.arenaR : P.vidrioL); for (let y = 0; y < Math.round(u * 4); y++) rect(16 + y, 143 - y, 24 - y, 143 - y, P.arenaR); if (Math.floor(t * 8) & 1) pset(20, 138, P.arenaR); pset(20, 137, P.arenaR); }
  // EL MAPA: al girar, se levanta (se encoge un poco y su sombra se separa)
  const g = Math.max(0, Math.min(1, o.gira ?? 0)), lev = Math.sin(Math.PI * g) * (o.levanta ?? 1);
  const m = c_mapaKircher(R, 160, 90, t, { ancho: 232, alto: 116, gira: g, levanta: lev });
  // la pluma de ave que descansa en el borde de abajo del mapa y se mueve con la corriente de la vela
  if (g === 0) { const s = Math.sin(t * 1.3) * 0.08; for (let k = 0; k < 22; k++) { const x = Math.round(236 + k * Math.cos(-0.5 + s)), y = Math.round(160 + k * Math.sin(-0.5 + s)); pset(x, y, P.plumaS); if (k > 6) { pset(x, y - 1, P.pluma); pset(x + 1, y - 2, P.pluma); if (k < 20) pset(x - 1, y + 1, P.plumaL); } } }
  return { encuadre: 'galeria', camara: 'cerca', suelo: 170, libre: [20, 300], mapa: m, mesa: [0, 319, 162], vela: [300, 96] };
}

// la mesa vista desde arriba (fija): tablas de nogal con vetas y nudos, el canto, el suelo, los libros, la lupa,
// papeles con garabatos ondulados, el candelero, el cuenco de arena, el reloj de arena (su arena la pinta el fotograma)
function d_mesaCercaFija(R) {
  const { rect, pset, linea, disco, poligono } = R, K = C.k, P = d_P();
  // el tablero: tablas horizontales de 18 px con juntas, vetas largas y algún nudo; más oscuro arriba (lejos de la vela)
  for (let y = 0; y < 162; y++) for (let x = 0; x < 320; x++) { const tabla = Math.floor(y / 18), yy = y % 18, junta = yy === 17;
    const veta = Math.sin(x * 0.05 + tabla * 3.1 + Math.sin(x * 0.013 + tabla) * 3) * 0.5 + 0.5 + Math.sin(yy * 0.9 + x * 0.002) * 0.2, n = h(x >> 3, y, 550 + tabla);
    let c = junta ? P.nogalD : veta > 0.85 ? P.nogalV : n > 0.9 ? P.nogalS : yy === 0 ? P.nogalL : P.nogal;
    if (y < 24 && d_b4(x, y) < (24 - y) / 40) c = d_mezcla(c, K, 0.25); pset(x, y, c); }
  for (let k = 0; k < 5; k++) { const nx = 10 + Math.round(h(k, 1, 551) * 300), ny = 8 + Math.floor(h(k, 2, 551) * 8) * 18 + 8; if (nx > 270 && ny < 46) continue; d_elipse(R, nx, ny, 4, 2, P.nogalS); d_elipse(R, nx, ny, 2, 1, P.nogalD); }
  // el canto de la mesa y el suelo de mármol de abajo
  rect(0, 162, 319, 167, P.nogalS); rect(0, 162, 319, 162, P.nogalL); rect(0, 167, 319, 167, P.nogalD); for (let x = 6; x < 320; x += 26) rect(x, 164, x + 12, 164, P.nogal);
  for (let y = 168; y < 180; y++) for (let x = 0; x < 320; x++) { const cel = (Math.floor(x / 20) + Math.floor((y - 168) / 8 + 0.3)) & 1, junta = x % 20 === 0 || (y - 168) % 8 === 7; let c = junta ? P.junta : cel ? P.marmolB : P.marmolA; if (y < 171) c = d_mezcla(c, K, 0.4); pset(x, y, c); }
  // los libros cerrados a la izquierda: cubiertas con su filete y el canto de las hojas
  for (const [x0, y0, x1, y1, c] of [[4, 40, 36, 74, P.libro[0]], [8, 44, 34, 72, P.libro[1]], [6, 80, 38, 112, P.libro[2]]]) {
    rect(x0, y0, x1, y1, K); rect(x0 + 1, y0 + 1, x1 - 1, y1 - 1, c); rect(x0 + 1, y0 + 1, x1 - 1, y0 + 1, d_mezcla(c, C.blanco, 0.25)); rect(x1 - 3, y0 + 1, x1 - 1, y1 - 1, P.papel); for (let y = y0 + 2; y < y1; y += 2) pset(x1 - 2, y, P.papelS);
    const mx = (x0 + x1 - 3) >> 1, my = (y0 + y1) >> 1; for (let k = -6; k <= 6; k++) { pset(mx + k, my - 6 + Math.abs(k), P.oro); pset(mx + k, my + 6 - Math.abs(k), P.oro); } pset(mx, my, P.oro); pset(mx - 2, my, P.oro); pset(mx + 2, my, P.oro); }
  // la lupa de latón
  disco(22, 152, 7, K); disco(22, 152, 6, P.laton); disco(22, 152, 5, P.vidrioL); disco(21, 151, 3, d_mezcla(P.vidrioL, C.blanco, 0.5)); linea(27, 157, 36, 161, K); linea(27, 156, 36, 160, P.nogalL);
  // el reloj de arena (x 14–26, y 128–147)
  rect(14, 128, 26, 130, K); rect(15, 129, 25, 129, P.nogalL); rect(14, 145, 26, 147, K); rect(15, 146, 25, 146, P.nogalL);
  for (let y = 131; y < 145; y++) { const w = Math.round(Math.abs(y - 138) * 0.6) + 1; rect(20 - w - 1, y, 20 + w + 1, y, K); rect(20 - w, y, 20 + w, y, P.vidrioL); }
  // papeles sueltos con garabatos ondulados (nunca letras) y una regla
  poligono([[280, 120], [314, 116], [318, 152], [284, 156]], K); poligono([[281, 121], [313, 117], [317, 151], [285, 155]], P.papel);
  for (let k = 0; k < 6; k++) for (let x = 0; x < 24; x++) pset(287 + x, 125 + k * 5 + Math.round(Math.sin(x * 0.9 + k) * 1) - Math.round(x * 0.12), P.papelS);
  // el candelero de latón (la vela en 300, 96)
  disco(300, 104, 9, K); disco(300, 104, 8, P.latonS); disco(299, 103, 7, P.laton); d_elipse(R, 300, 104, 5, 5, P.latonL, Math.PI, Math.PI * 1.6); disco(300, 100, 3, P.cera); rect(299, 97, 301, 100, P.cera); pset(301, 99, P.ceraS);
  rect(309, 103, 316, 105, K); rect(310, 104, 315, 104, P.latonL);
  // el cuenco del polvo secante y un sello de lacre
  disco(296, 140, 6, K); disco(296, 140, 5, P.nogalL); disco(296, 140, 3, P.arenaR); pset(295, 139, P.mota);
  rect(30, 120, 38, 124, K); rect(31, 121, 37, 123, P.coral); pset(32, 121, d_mezcla(P.coral, C.blanco, 0.4));
}

// LOS OBJETOS DEL GAG 3 (cámara 'cerca'): el tintero, el compás y la amonita, encima del mapa y, al girarlo, cayendo
// al suelo uno tras otro. o.gira (o o.caida) es el reloj: cada objeto se suelta en su momento, resbala hacia el borde,
// salta y cae con un giro, rebota en el suelo (y ≈ 176) y se queda; el tintero volcado deja un charquito de tinta
function d_objetosMapa(R, t, o) {
  const P = d_P(), K = C.k, g = Math.max(0, Math.min(1, o.caida ?? o.gira ?? 0));
  const ang = Math.PI * (g < 0.5 ? 2 * g * g : 1 - 2 * (1 - g) * (1 - g)), lev = Math.sin(Math.PI * g), esc = 1 - 0.36 * lev;
  const sobre = (u, v) => [160 + (Math.cos(ang) * u - Math.sin(ang) * v) * esc, 90 + (Math.sin(ang) * u + Math.cos(ang) * v) * esc];
  // [tipo, posición en el mapa (u, v), cuándo se suelta, dónde cae (x), giro mientras vuela]
  const objs = [['tintero', -70, 30, 0.12, 96, 3], ['compas', -78, -28, 0.22, 226, -5], ['amonita', 20, 38, 0.32, 186, 7]];
  for (const [tipo, u, v, g0, xl, giro] of objs) {
    const p = Math.max(0, Math.min(1, (g - g0) / 0.42)); let x, y, a = 0, enSuelo = false;
    if (p <= 0) { [x, y] = sobre(u, v); a = ang; }
    else { const [sx, sy] = sobre(u, v), yl = 176, mx = (sx + xl) / 2, my = Math.min(sy, yl) - 30;
      if (p < 0.85) { const q = p / 0.85; x = (1 - q) ** 2 * sx + 2 * q * (1 - q) * mx + q * q * xl; y = (1 - q) ** 2 * sy + 2 * q * (1 - q) * my + q * q * yl; a = ang + giro * q; }
      else { const q = (p - 0.85) / 0.15; x = xl + q * (tipo === 'amonita' ? 10 : 3); y = yl - Math.sin(q * Math.PI) * 4; a = ang + giro; enSuelo = q >= 1; } }
    x = Math.round(x); y = Math.round(y);
    // su sombra: en la mesa mientras está encima; en el suelo cuando cae
    if (p <= 0) d_sombraPeq(R, x + 2, y + 3, 6); else if (y > 150) d_sombraPeq(R, x, 177, 5);
    if (tipo === 'tintero') {
      if (enSuelo || (p >= 1)) { for (let k = 0; k < 18; k++) { const r = Math.min(9, 3 + (t - 0) * 0 + 6); R.pset(x - 8 + Math.round(h(k, 1, 560) * r), 176 + Math.round(h(k, 2, 560) * 2), P.tinta); } R.rect(x - 10, 176, x + 2, 177, P.tinta); R.pset(x - 4, 176, P.tintaL); }
      d_tintero(R, x, y, p >= 1 ? Math.PI / 2 : a);
    } else if (tipo === 'compas') d_compas(R, x, y, a, p > 0 ? 0.5 + p * 0.4 : 0.35);
    else d_amonitaRueda(R, x, y, p >= 1 ? a + (Math.min(1, (p - 0.85) / 0.15)) * 3 : a);
  }
}

// una sombra pequeña y tramada (elipse) bajo un objeto
function d_sombraPeq(R, cx, cy, r) { for (let j = -2; j <= 2; j++) for (let i = -r; i <= r; i++) if ((i / r) ** 2 + (j / 2.5) ** 2 < 1 && ((i + j) & 1)) { const c = R.pget(cx + i, cy + j); if (c) R.pset(cx + i, cy + j, d_mezcla(c, C.k, 0.45)); } }

// el tintero de vidrio oscuro con su boca de latón, girado a (a): un cuadrado redondeado de 10 px
function d_tintero(R, x, y, a) {
  const P = d_P(), K = C.k, ca = Math.cos(a), sa = Math.sin(a), q = (u, v) => [x + ca * u - sa * v, y + sa * u + ca * v];
  R.poligono([q(-6, -6), q(6, -6), q(6, 6), q(-6, 6)], K); R.poligono([q(-5, -5), q(5, -5), q(5, 5), q(-5, 5)], P.tinta);
  R.poligono([q(-5, -5), q(-2, -5), q(-2, 5), q(-5, 5)], P.tintaL); R.disco(...q(0, 0), 3, P.latonS); R.disco(...q(0, 0), 2, P.laton); const [bx, by] = q(-1, -1); R.pset(Math.round(bx), Math.round(by), P.latonL);
}

// el compás de puntas de hierro con su charnela de latón (a: hacia dónde apunta; ab: lo abierto)
function d_compas(R, x, y, a, ab) {
  const P = d_P(), K = C.k;
  for (const s of [-1, 1]) { const b = a + s * ab * 0.5, ex = Math.round(x + Math.cos(b) * 15), ey = Math.round(y + Math.sin(b) * 15), mx = Math.round(x + Math.cos(b) * 11), my = Math.round(y + Math.sin(b) * 11);
    for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) R.linea(x + dx, y + dy, mx + dx, my + dy, K); R.linea(mx, my, ex, ey, K); R.linea(x, y, mx, my, hex('#d8dce4')); R.pset(Math.round((x + mx) / 2), Math.round((y + my) / 2), C.blanco); }
  R.disco(x, y, 2.5, K); R.disco(x, y, 2, P.laton); R.pset(x - 1, y - 1, P.latonL);
}

// la amonita fósil (una rueda con su espiral), girada a (a)
function d_amonitaRueda(R, x, y, a) {
  const P = d_P(), K = C.k; R.disco(x, y, 7, K); R.disco(x, y, 6.4, (xx, yy) => ((xx - x) + (yy - y) < -3 ? P.amonitaL : P.amonita));
  for (let s = 0; s < 14; s += 0.25) { const r = s * 0.43; R.pset(Math.round(x + Math.cos(s + a) * r), Math.round(y + Math.sin(s + a) * r), P.amonitaS); }
  for (let k = 0; k < 10; k++) { const b = a + k * 0.63; R.pset(Math.round(x + Math.cos(b) * 5.6), Math.round(y + Math.sin(b) * 5.6), P.amonitaS); }
}

// EL PAPEL DEL MAPA (w × hh): se pinta una vez por tamaño. col: los colores; cls: 0 papel y marco, 1 mar, 2 tierra.
// Coordenadas: X = u · 2 (0–2, de izquierda a derecha), Y = v (0–1, de arriba abajo), con el SUR ARRIBA: a la izquierda
// África (arriba) y la península ibérica (abajo) con el estrecho; a la derecha, América y el Caribe; en el centro, la
// Atlántida. La rosa de los vientos, con la flor del norte hacia abajo, y sus líneas de rumbo sobre el mar.
const d_MAPAS = new Map();

function d_mapaBase(w, hh) {
  const clave = w + 'x' + hh; if (d_MAPAS.has(clave)) return d_MAPAS.get(clave);
  const P = d_P(), K = C.k, col = new Uint32Array(w * hh), cls = new Uint8Array(w * hh), f = new Float32Array(w * hh), quien = new Uint8Array(w * hh);
  const b = Math.max(2, Math.round(Math.min(w, hh) * 0.07)), grande = w >= 120;
  const tintas = [0, hex('#9ab878'), hex('#d8a088'), hex('#e0c878'), hex('#c8a0b8'), hex('#9ab878')];
  // el campo de tierra: max de las formas; quien: 1 Atlántida, 2 África, 3 Iberia, 4 América, 5 islas
  const campo = (X, Y) => {
    const dx = (X - 1.0) / 0.42, dy = (Y - 0.52) / 0.33, th = Math.atan2(dy, dx), rr = 1 + 0.1 * Math.sin(3 * th + 0.7) + 0.07 * Math.sin(5 * th + 2) + 0.04 * Math.sin(9 * th + 1);
    const at = 1 - Math.hypot(dx, dy) / rr + (h(Math.floor(X * 30), Math.floor(Y * 30), 570) - 0.5) * 0.04;
    const af = (0.2 + 0.04 * Math.sin(Y * 9) + 0.03 * Math.sin(Y * 23) + 0.12 * Math.exp(-(((Y - 0.26) / 0.12) ** 2))) - X - Math.max(0, Y - 0.44) * 5;
    const ib = (0.17 + 0.04 * Math.sin(Y * 11 + 1) + 0.07 * Math.exp(-(((Y - 0.82) / 0.1) ** 2))) - X - Math.max(0, 0.6 - Y) * 5;
    const am = X - (1.8 + 0.05 * Math.sin(Y * 8) + 0.03 * Math.sin(Y * 19 + 2) - 0.12 * Math.exp(-(((Y - 0.16) / 0.12) ** 2)) + 0.09 * Math.exp(-(((Y - 0.62) / 0.08) ** 2)));
    let is = -99; for (const [ix, iy, r] of [[1.64, 0.44, 0.03], [1.6, 0.5, 0.025], [1.67, 0.53, 0.02], [1.55, 0.47, 0.018], [0.35, 0.86, 0.02], [0.33, 0.2, 0.018]]) is = Math.max(is, (1 - Math.hypot(X - ix, Y - iy) / r) * 0.03);
    const vals = [at * 0.3, af, ib, am, is]; let m = -9, q = 0; vals.forEach((v, i) => { if (v > m) { m = v; q = i + 1; } }); return [m, q];
  };
  for (let j = 0; j < hh; j++) for (let i = 0; i < w; i++) { const [m, q] = campo((i + 0.5) / w * 2, (j + 0.5) / hh); f[j * w + i] = m; quien[j * w + i] = q; }
  for (let j = 0; j < hh; j++) for (let i = 0; i < w; i++) {
    const k = j * w + i, borde = Math.min(i, j, w - 1 - i, hh - 1 - j);
    // el papel: mancha, viejo en los bordes, alguna mancha de humedad
    const n = h(i >> 2, j >> 2, 571) * 0.6 + h(i, j, 572) * 0.4, enve = borde < b + 3 ? 0.12 : 0;
    let c = n + enve > 0.8 ? P.papelS : P.papel; if (h(i >> 3, j >> 3, 573) > 0.93 && n > 0.5) c = d_mezcla(P.papel, P.papelS, 0.6);
    if (borde < b) { // el marco: filete exterior, la cinta de rombos y puntos, filete interior
      const ext = borde === 0 || borde === b - 1, along = (j === borde || hh - 1 - j === borde) ? i : j, per = Math.max(4, (b - 1) * 2), mid = (b - 1) / 2, pa = along % per;
      if (ext) c = K; else if (b >= 4 && Math.abs(pa - per / 2) + Math.abs(borde - mid) <= mid - 0.4 && Math.abs(pa - per / 2) + Math.abs(borde - mid) > mid - 1.6) c = hex('#8a3a2a'); else if (b >= 4 && pa === 0 && Math.abs(borde - mid) < 0.6) c = hex('#8a3a2a'); else c = d_mezcla(c, P.papelS, 0.3);
      if (b < 4 && !ext) c = (along & 1) ? hex('#8a3a2a') : P.papel;
      col[k] = c; cls[k] = 0; continue; }
    const v = f[k];
    if (v >= 0) { // la tierra: lavado de color junto a la costa, papel tostado dentro, rayado suave
      cls[k] = 2; const tint = tintas[quien[k]] || tintas[1]; c = v < (grande ? 0.05 : 0.08) ? tint : d_mezcla(P.papel, P.papelS, 0.35 + (((i + j) % 4) === 0 ? 0.2 : 0));
      if (quien[k] === 1 && v > 0.12 && (i * 3 + j * 5) % 11 === 0) c = d_mezcla(c, tint, 0.6);
    } else { // el mar: lavado verde agua, más oscuro junto a la costa, con las líneas de agua paralelas a la orilla
      cls[k] = 1; c = d_mezcla(P.papel, hex('#8ab8b0'), 0.55 + (n - 0.5) * 0.1);
      if (grande && (Math.abs(v + 0.012) < 0.004 || Math.abs(v + 0.03) < 0.004) && ((i + j) & 1)) c = hex('#5a8a88'); else if (!grande && v > -0.02 && ((i + j) & 1)) c = hex('#6a9a98'); }
    col[k] = c;
  }
  // la costa: tinta oscura donde la tierra toca el mar
  for (let j = 1; j < hh - 1; j++) for (let i = 1; i < w - 1; i++) { const k = j * w + i; if (cls[k] === 2 && (cls[k - 1] === 1 || cls[k + 1] === 1 || cls[k - w] === 1 || cls[k + w] === 1)) col[k] = hex('#3a2a1a'); }
  const S = (i, j, c, solo) => { i = Math.round(i); j = Math.round(j); if (i < b || j < b || i >= w - b || j >= hh - b) return; const k = j * w + i; if (solo && cls[k] !== solo) return; col[k] = c; };
  // la rosa de los vientos, en el mar de arriba entre la Atlántida y América, con la flor del norte HACIA ABAJO
  const rx = w * 0.76, ry = hh * 0.2, rr = Math.max(3, Math.round(hh * 0.1));
  if (grande) for (let r = 0; r < 16; r++) { const a = r / 16 * Math.PI * 2; for (let d = rr + 2; d < w; d += 2) S(rx + Math.cos(a) * d, ry + Math.sin(a) * d, hex('#6a8a80'), 1); }
  for (let r = 0; r < 8; r++) { const a = r / 8 * Math.PI * 2 + Math.PI / 2, L = r % 2 ? rr * 0.55 : rr; for (let d = 0; d <= L; d += 0.5) { const wd = (1 - d / L) * (r % 2 ? 1 : 1.6); for (let s = -wd; s <= wd; s += 0.5) S(rx + Math.cos(a) * d - Math.sin(a) * s, ry + Math.sin(a) * d + Math.cos(a) * s, s < 0 ? K : (r % 2 ? hex('#8a3a2a') : P.papel)); } }
  for (let a = 0; a < Math.PI * 2; a += 0.15) S(rx + Math.cos(a) * (rr * 0.35), ry + Math.sin(a) * (rr * 0.35), hex('#8a3a2a'));
  if (grande) { const ny = ry + rr + 2; S(rx, ny, hex('#8a3a2a')); S(rx - 1, ny - 1, hex('#8a3a2a')); S(rx + 1, ny - 1, hex('#8a3a2a')); S(rx - 2, ny, hex('#8a3a2a')); S(rx + 2, ny, hex('#8a3a2a')); S(rx, ny + 1, hex('#8a3a2a')); S(rx - 1, ny + 2, hex('#8a3a2a')); S(rx + 1, ny + 2, hex('#8a3a2a')); }
  // las lomas de la Atlántida (montecillos sombreados, luz a la izquierda) y los ríos azules que bajan a la costa
  const cx = w / 2, cy = hh * 0.52, ax = w * 0.21, ay = hh * 0.33;
  const nl = grande ? 13 : 5; for (let k = 0; k < nl; k++) { const a = k / nl * Math.PI * 2 + 0.3, d = 0.25 + h(k, 1, 574) * 0.35, mx = cx + Math.cos(a) * ax * d, my = cy + Math.sin(a) * ay * d, r = grande ? 3 : 1;
    for (let s = -r; s <= r; s++) { const al = Math.round(Math.sqrt(r * r - s * s) * 0.8); for (let z = 0; z <= al; z++) S(mx + s, my - z, s < 0 ? d_mezcla(P.papelS, K, 0.15) : hex('#8a6a44'), 2); } S(mx - r - 1, my + 1, hex('#8a6a44'), 2); S(mx + r + 1, my + 1, hex('#8a6a44'), 2); }
  if (grande) { S(cx, cy - 1, hex('#8a3a2a'), 2); S(cx - 1, cy, hex('#8a3a2a'), 2); S(cx + 1, cy, hex('#8a3a2a'), 2); S(cx, cy + 1, hex('#8a3a2a'), 2); }
  const nr = grande ? 7 : 3; for (let k = 0; k < nr; k++) { let a = k / nr * Math.PI * 2 + 0.9, x = cx + Math.cos(a) * ax * 0.15, y = cy + Math.sin(a) * ay * 0.15;
    for (let s = 0; s < 200; s++) { a += (h(k, s >> 2, 575) - 0.5) * 0.25; x += Math.cos(a) * 0.7; y += Math.sin(a) * 0.7 * (hh / w) * 1.6; const ii = Math.round(x), jj = Math.round(y); if (ii < b || jj < b || ii >= w - b || jj >= hh - b) break; if (cls[jj * w + ii] !== 2) break; S(ii, jj, hex('#3a6aa8'), 2); } }
  const res = { col, cls, w, h: hh, b, grande };
  // los sitios de las olas grabadas (en mar abierto, en filas al tresbolillo)
  res.olas = []; const pasoX = grande ? 9 : 7, pasoY = grande ? 6 : 5;
  for (let j = b + 3, fila = 0; j < hh - b - 2; j += pasoY, fila++) for (let i = b + 2 + (fila & 1) * (pasoX >> 1); i < w - b - 5; i += pasoX) { let ok = true; for (let d = -1; d <= 4; d++) for (const e of [-1, 0, 1]) { const k = (j + e) * w + i + d; if (cls[k] !== 1 || f[k] > -0.035) ok = false; } if (ok && Math.hypot(i - rx, j - ry) > rr + 3) res.olas.push([i, j, fila]); }
  d_MAPAS.set(clave, res); return res;
}

// la capa viva del mapa en este fotograma: una copia del papel con las olas grabadas que se mecen, el galeón que cruza
// entre la Atlántida y África y la serpiente marina que asoma sus jorobas (estas dos, solo en el mapa grande)
function d_mapaVivo(base, w, hh, t) {
  const arr = d_MAPA_TMP.length === base.col.length ? d_MAPA_TMP : (d_MAPA_TMP = new Uint32Array(base.col.length)); arr.set(base.col);
  const P = d_P(), K = C.k, tinta = hex('#4a7a78');
  const S = (i, j, c, mar) => { i = Math.round(i); j = Math.round(j); if (i < base.b || j < base.b || i >= w - base.b || j >= hh - base.b) return; const k = j * w + i; if (mar && base.cls[k] !== 1) return; arr[k] = c; };
  for (const [i, j, fila] of base.olas) { const d = Math.round(Math.sin(t * 1.1 + fila * 0.9 + i * 0.05) * 1); S(i + d, j + 1, tinta, 1); S(i + d + 1, j, tinta, 1); S(i + d + 2, j, tinta, 1); S(i + d + 3, j + 1, tinta, 1); }
  if (base.grande) {
    // el galeón: casco, tres velas con la cruz roja, el gallardete; avanza despacio y cabecea
    const u = (t * 0.018) % 1, gx = w * (0.18 + 0.1 * Math.sin(u * Math.PI * 2)) + w * 0.06, gy = hh * (0.28 + 0.4 * u), bob = Math.round(Math.sin(t * 2.2) * 0.6);
    for (let i = -5; i <= 5; i++) { S(gx + i, gy + 3 + bob, i > -4 && i < 4 ? P.nogal : K, 1); S(gx + i, gy + 4 + bob, Math.abs(i) < 4 ? P.nogalS : K, 1); }
    for (const [mx, al] of [[-3, 5], [0, 7], [3, 5]]) { for (let z = 0; z < al; z++) S(gx + mx, gy + 2 - z + bob, K); for (let z = 1; z < al - 1; z++) { S(gx + mx - 1, gy + 2 - z + bob, P.papel); S(gx + mx + 1, gy + 2 - z + bob, z === 3 ? hex('#c83a2a') : P.papel); } }
    S(gx + 1, gy - 5 + bob, hex('#c83a2a')); S(gx + 2, gy - 5 + bob + (Math.floor(t * 4) & 1), hex('#c83a2a'));
    // la serpiente marina: tres jorobas verdes que suben y bajan y la cabeza con su ojo
    const sx = w * 0.62, sy = hh * 0.86;
    for (let k = 0; k < 3; k++) { const fx = sx + k * 7, up = 1.5 + Math.sin(t * 2 + k * 1.2) * 1.2; for (let a = 0; a <= Math.PI; a += 0.2) { S(fx + Math.cos(a) * 3, sy - Math.sin(a) * (2 + up), hex('#3a7a4a')); S(fx + Math.cos(a) * 2, sy - Math.sin(a) * (1 + up), hex('#6aaa6a')); } }
    const hx = sx - 6, hy = sy - 3 + Math.round(Math.sin(t * 2) * 1); S(hx, hy, hex('#3a7a4a')); S(hx - 1, hy, hex('#3a7a4a')); S(hx - 2, hy + 1, hex('#3a7a4a')); S(hx, hy + 1, hex('#3a7a4a')); S(hx - 1, hy - 1, K);
    for (let i = -8; i < 24; i += 3) S(sx + i, sy + 1, tinta, 1);
  }
  return arr;
}

let d_MAPA_TMP = new Uint32Array(0);

// uppsala(R, t, o): UPPSALA, SUECIA, 1679, un día claro de verano nórdico, con la luz de la izquierda (el sol alto y algo
// a la izquierda). o.encuadre 'tumulos' (el único). o.camara:
//   'general' (por omisión): LOS TÚMULOS DE GAMLA UPPSALA. Al fondo, en el horizonte (y 88), la ciudad: el castillo rosado
//     con sus dos torres redondas de cúpula verde en su colina (x 114–168, con su banderín azul y amarillo que ondea), las
//     casas de madera roja, ocre y blanca con tejados de hierba y humo en las chimeneas, y la CATEDRAL DE LADRILLO con sus
//     dos agujas de cobre (x 192–264, agujas hasta y 22, en x 198 y 209) y la flecha del crucero; el bosque de abetos
//     azulado detrás; el río Fyris que brilla entre los campos; los campos de centeno, cebada y barbecho con sus surcos y
//     setos, un camino con un carro de caballo que pasa, segadores, el molino de poste que gira (x 98); en medio, TRES
//     TÚMULOS DE HIERBA en fila (el grande a la izquierda, cima en (62, 94), con su jalón de banderín rojo; el mediano,
//     cima (172, 112); el pequeño, cima (248, 119)), con la ladera al sol y la otra en sombra, matas, florecillas y ovejas
//     que pastan; la iglesia vieja de piedra (x 284–318, sin zona de Atom), la cerca sueca de palos en diagonal, abedules,
//     y el prado del primer término con su camino de tierra y la hierba que mueve el viento. Golondrinas y nubes de tres
//     tonos a tres velocidades. Suelo 154 (sitio para Rudbeck y sus ayudantes de x 30 a 290).
//   'cerca': A RAS DE HIERBA, AL PIE DEL TÚMULO GRANDE (otra composición): la cúpula del túmulo llena el centro y la derecha
//     (cima en (214, 58), con el jalón y su banderín), con matas, flores, una vereda de ovejas y dos ovejas que pastan en la
//     ladera; a la izquierda, lejos, la ciudad pequeña en el horizonte (y 106: el castillo y la catedral con sus agujas,
//     x 22–100), el abedul grande en el borde izquierdo; el prado del primer término con hierba alta, botones de oro,
//     campanillas y piedras, mariposas. LA CINTA DE MEDIR (el gag 4): sale del carrete de madera, cruza el prado y sube por
//     la ladera hasta el jalón de la cima. Suelo 172.
// Opciones: o.cinta 0–2 (por omisión 1 en 'cerca', 0 en 'general'): cuánta cinta hay desenrollada; con 1 llega a la cima, y
//   lo que pasa de 1 son lazadas de cinta amontonadas junto al carrete («no se acaba nunca»: con 2, siete lazadas).
//   o.tira (px, por omisión 0): cuánto ha corrido la cinta (las marcas avanzan por ella: la escena le da un valor que crece
//   con t mientras tiran). o.carrete [x, y] (por omisión [40, 171] en 'cerca'; null: sin carrete, porque lo lleva un
//   personaje con e_carrete): el carrete en la hierba, de donde sale la cinta. o.incendio 0–1: EL INCENDIO DE 1702, DE
//   LEJOS: el cielo de la ciudad se enciende de naranja, se ven llamitas en los tejados del horizonte y suben columnas de
//   humo que el viento lleva a la izquierda (nunca a la zona de Atom); nadie cerca. o.jalon (por omisión true): el jalón
//   con banderín en la cima del túmulo grande.
// Devuelve { encuadre, camara, suelo, libre, cima: [x, y] del túmulo grande, catedral: [x, y] de sus agujas, cinta: [x, y]
//   del extremo de la cinta (si hay) }. Lo que va por delante de los personajes: uppsalaDelante.
const E_VACIO = 0x01020304;

const E_BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

// el carrete de madera de la cinta (exportado, para que un personaje lo lleve): dos discos de madera con su eje y la
// manivela que gira con o.gira (radianes), la cinta enrollada de lino entre los discos; (x, y) = el centro del carrete.
// o.s escala (1 = 12 px de alto).
export function e_carrete(R, x, y, t, o = {}) {
  const s = o.s ?? 1, r = Math.round(6 * s), g = o.gira ?? 0;
  R.disco(x, y, r + 1, C.k); R.disco(x, y, r, U.madera); R.disco(x - 1, y - 1, Math.round(r * 0.75), U.maderaL); R.disco(x, y, Math.round(r * 0.55), U.cinta); R.disco(x, y, Math.round(r * 0.55) - 1, U.cintaL);
  for (let k = 0; k < 3; k++) { const a = g + k * 2.094, xx = Math.round(x + Math.cos(a) * r * 0.82), yy = Math.round(y + Math.sin(a) * r * 0.82); R.pset(xx, yy, U.maderaS); }
  R.disco(x, y, Math.max(1, Math.round(1.4 * s)), U.laton); R.pset(x, y, C.k);
  const mx = Math.round(x + Math.cos(g) * (r - 1)), my = Math.round(y + Math.sin(g) * (r - 1)); R.linea(x, y, mx, my, U.maderaS); R.rect(mx - 1, my - 1, mx + 1, my + 1, C.k); R.pset(mx, my, U.maderaL);
}

const e_umbralUP = (x, y) => E_BAYER[((y & 3) << 2) | (x & 3)];

// mezcla dos colores del lienzo (0xAABBGGRR) en la proporción a
function e_mezclaUP(c1, c2, a) {
  const r1 = c1 & 255, g1 = (c1 >>> 8) & 255, b1 = (c1 >>> 16) & 255;
  return (0xff000000 | (Math.round(b1 + (((c2 >>> 16) & 255) - b1) * a) << 16) | (Math.round(g1 + (((c2 >>> 8) & 255) - g1) * a) << 8) | Math.round(r1 + ((c2 & 255) - r1) * a)) >>> 0;
}

// la paleta de Uppsala: el cielo nórdico alto, la hierba de los túmulos en cuatro tonos, el ladrillo de la catedral, el
// cobre de las agujas, el rojo Falun de las casas, el rosa del castillo, el lino de la cinta
const U = pal({
  n0: '#a8cce8', n1: '#d8ecfa', n2: '#ffffff', halo: '#fff8dc',
  bosque: '#6a8aa2', bosqueS: '#557590', bosqueL: '#88a6b8', bruma: '#b4cad4',
  tD: '#2e5a2a', tS: '#3e7234', t: '#579040', tL: '#76ac50', filo: '#a6d474', hierba: '#5e9a44', hierbaS: '#3e7232', hierbaL: '#94c862', hierbaD: '#2c5226',
  prado0: '#7aa852', prado1: '#62983f', prado2: '#4f8636',
  camino: '#b49c6c', caminoS: '#93805a', caminoL: '#cdb888',
  lad: '#b25a40', ladL: '#cc7656', ladS: '#86402e', junta: '#74382a', cobre: '#5a907c', cobreL: '#8cc0a8', cobreS: '#3c6a5a', pizarra: '#56626e', pizarraL: '#76848e',
  vidrio: '#2a2a3a', vidrioL: '#8aa8c8',
  falu: '#a8382a', faluS: '#76241a', faluL: '#c8503a', ocre: '#d0a050', ocreS: '#a87a38', blanco: '#ece6d6', blancoS: '#bcb4a4', cesped: '#6a9a3e', cespedS: '#4a7230',
  rosa: '#dca094', rosaL: '#f0bcae', rosaS: '#b47a70',
  piedraI: '#aaa69e', piedraIS: '#7e7a74', piedraIL: '#c8c4ba', tejaI: '#4a3e3a',
  agua: '#5a92c8', aguaL: '#b0d4f0', aguaS: '#3e72a6', orilla: '#4a6e3a',
  madera: '#9a6a3a', maderaL: '#c08a50', maderaS: '#6a4424', palo: '#8a7458', paloS: '#5e4c38',
  cinta: '#d8c890', cintaL: '#f4ead0', cintaS: '#a8986a', marca: '#3a2e24',
  lana: '#eee8d8', lanaS: '#c4bca8', cabeza: '#3a3430',
  abedul: '#eeeae2', abedulS: '#b8b2a8', hoja: '#5e9a3a', hojaS: '#3e6e2a', hojaL: '#a0cc5a',
  boton: '#f4d030', flor: '#f6f2f8', campanilla: '#7a8ae0', trebol: '#d87aa0',
  centeno: '#d4c068', centenoS: '#b8a450', cebada: '#c8cc78', cebadaS: '#aab060', verde: '#8cb85a', verdeS: '#78a44c', pasto: '#6e9e48', pastoS: '#5c8a3c', barbecho: '#b09a6a', barbechoS: '#94805a', seto: '#4e7a3a',
  fuego: '#ff8a30', fuegoL: '#ffd070', resplandor: '#ff9a50', humo: '#6a6058', humoL: '#8e847a', humoS: '#4e4640',
  rojo: '#c83a30', azulS: '#2a5aa8', amarillo: '#f0c838',
});

// las dos capas fijas de cada cámara, pintadas una sola vez: el cielo (degradado tramado y el halo del sol) y la tierra
// (todo lo quieto; VACIO donde se ve el cielo)
const e_capasUP = new Map();

function e_capaUP(R, cam) {
  let c = e_capasUP.get(cam); if (c) return c;
  const cielo = R.nuevo(), tierra = R.nuevo(), cerca = cam === 'cerca', hor = cerca ? 106 : 88;
  let prev = R.usar(cielo); e_cieloFijoUP(R, hor + 4, cerca ? [128, 36, 7] : [118, 34, 7]); R.usar(prev);
  tierra.fill(E_VACIO); prev = R.usar(tierra); const perfil = cerca ? e_tierraCercaUP(R) : e_tierraGeneralUP(R); R.usar(prev);
  let y0 = 0; while (y0 < 179 && tierra.subarray(y0 * 320, y0 * 320 + 320).every((v) => v === E_VACIO)) y0++;
  c = { cielo, tierra, y0, perfil }; e_capasUP.set(cam, c); return c;
}

// el cielo nórdico: alto y limpio, de azul hondo arriba a casi blanco en el horizonte, en bandas con transición tramada, y
// el halo del sol tramado ([sx, sy, r])
function e_cieloFijoUP(R, hor, [sx, sy, sr]) {
  const B = R.buf, P = [[0, '#3c82d2'], [0.2, '#5096dc'], [0.4, '#6eacea'], [0.6, '#90c4f0'], [0.78, '#b2d8f2'], [0.92, '#d6e8f0']].map(([f, c]) => [Math.round(f * hor), hex(c)]), tr = 3;
  for (let y = 0; y < 180; y++) {
    let i = 0; while (i + 1 < P.length && y >= P[i + 1][0]) i++;
    let a = P[i][1], b = -1, p = 0;
    if (i + 1 < P.length && y >= P[i + 1][0] - tr) { b = P[i + 1][1]; p = (y - P[i + 1][0] + tr + 0.5) / (2 * tr); }
    else if (i > 0 && y < P[i][0] + tr) { b = a; a = P[i - 1][1]; p = (y - P[i][0] + tr + 0.5) / (2 * tr); }
    for (let x = 0; x < 320; x++) B[y * 320 + x] = b >= 0 && e_umbralUP(x, y) < p ? b : a;
  }
  const R2 = sr + 12;
  for (let y = sy - R2; y <= sy + R2; y++) for (let x = sx - R2; x <= sx + R2; x++) { const d = Math.hypot(x - sx, y - sy); if (d <= sr || d > R2) continue; const q = 1 - (d - sr) / (R2 - sr); if (e_umbralUP(x, y) < q * q) B[y * 320 + x] = e_mezclaUP(B[y * 320 + x], U.halo, 0.45); }
  R.disco(sx, sy, sr + 1, C.solL); R.disco(sx, sy, sr, C.sol); R.disco(sx - 2, sy - 2, 2, hex('#fffcec'));
}

// un cúmulo de tres tonos con la base plana (sombra abajo, cuerpo, luz arriba)
function e_nubeUP(R, cx, cy, w, sem) {
  const n = 4 + Math.round(w / 14), bolas = [];
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n - 0.5, r = w * (0.14 + 0.16 * Math.cos(u * Math.PI) + 0.07 * h(i, sem, 311)); bolas.push([cx + u * w * 0.86, cy - r * 0.45 + (h(i, sem, 312) - 0.5) * w * 0.06, r]); }
  for (const [x, y, r] of bolas) R.disco(Math.round(x), Math.round(y + 1), Math.round(r), U.n0);
  for (const [x, y, r] of bolas) R.disco(Math.round(x), Math.round(y), Math.round(r), U.n1);
  for (const [x, y, r] of bolas) R.disco(Math.round(x - 1), Math.round(y - 2), Math.round(r * 0.7), U.n2);
  const y0 = Math.round(cy + w * 0.08); R.rect(Math.round(cx - w * 0.47), y0, Math.round(cx + w * 0.47), y0 + 1, U.n0);
}

// las nubes: cirros altos casi quietos (fuera de la barra del año y de la zona de Atom) y cúmulos lejanos pequeños y lentos
// y cercanos grandes y más rápidos, todos por debajo de y 40 en la derecha
function e_nubesUP(R, t, hor, cerca) {
  const atom = (x, y) => (x > 272 && y < 48) || (x < 176 && y < 22);
  for (let k = 0; k < 4; k++) { const w = 30 + Math.round(h(k, 5, 302) * 40), x0 = ((h(k, 6, 302) * 440 + t * (0.6 + k * 0.25)) % 470) - 80, y = 24 + k * 7;
    for (let i = 0; i < w; i++) { const x = Math.round(x0 + i); if (x < 0 || x > 319 || atom(x, y) || h(i >> 2, k, 303) < 0.22) continue; const e = Math.sin(i / w * Math.PI);
      R.pset(x, y, e > 0.35 ? U.n1 : U.n0); if (e > 0.6 && i % 4) R.pset(x + 3, y - 1, U.n2); if (e > 0.5 && i % 5 === 0) R.pset(x - 4, y + 1, U.n0); } }
  for (let k = 4; k >= 0; k--) { const lejos = k >= 2, w = lejos ? 14 + ((k * 7) % 9) : 30 + k * 12, v = lejos ? 1.2 + k * 0.3 : 3.4 + k * 1.3,
    y = lejos ? hor - 12 - (k - 2) * 6 : (cerca ? 70 : 58) + k * 6, x = ((h(k, 7, 302) * 470 + t * v) % 500) - 90;
    e_nubeUP(R, Math.round(x), y, w, k); }
}

// el resplandor del incendio sobre el cielo de la ciudad: naranja tramado que late, más fuerte cerca de los tejados
function e_resplandorUP(R, t, cerca, inc) {
  const B = R.buf, [cx, cy, rx, ry] = cerca ? [62, 108, 80, 56] : [214, 90, 120, 62], lat = 0.85 + 0.15 * Math.sin(t * 5.3) * Math.sin(t * 2.1);
  for (let y = Math.max(0, cy - ry); y < cy + 4; y++) for (let x = Math.max(0, cx - rx); x <= Math.min(319, cx + rx); x++) {
    if (x > 272 && y < 48) continue; const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2; if (d >= 1) continue;
    const a = Math.min(1, inc * (1 - d) * lat * 1.3); B[y * 320 + x] = e_mezclaUP(B[y * 320 + x], U.resplandor, e_umbralUP(x, y) < a ? 0.25 + a * 0.45 : a * 0.3); }
}

// el viento que peina la hierba del túmulo grande: rachas de briznas claras que cruzan la ladera en bandas inclinadas
// (puntos fijos de la ladera; solo se aclaran los que caen dentro de la racha)
function e_vientoUP(R, t, perfil, base, sc) {
  for (let k = 0; k < 700; k++) { const x = Math.floor(h(k, 1, 438) * 320), p = perfil[x]; if (p === 999 || p >= base - 2) continue; const y = Math.round(p + 2 + h(k, 2, 438) * (base - p - 4)), f = ((x * 0.7 + y * 0.5 - t * 34) % 110 + 110) % 110;
    if (f > 16) continue; const c = f < 5 ? U.filo : U.tL; R.pset(x, y, c); R.pset(x + 1, y - 1, c); if (sc > 1) { R.pset(x + 2, y - 2, U.tL); R.pset(x - 1, y, U.t); } }
}

// el fuego de lejos: llamitas que titilan en los tejados del horizonte y columnas de humo que suben y se van a la izquierda
function e_fuegoUP(R, t, cerca, inc) {
  const [x0, x1, yt] = cerca ? [20, 100, 104] : [150, 270, 87];
  const n = Math.round(4 + inc * 10);
  for (let k = 0; k < n; k++) { const x = Math.round(x0 + h(k, 1, 401) * (x1 - x0)), y = yt - Math.round(h(k, 2, 401) * 3), f = Math.sin(t * (7 + k) + k);
    R.pset(x, y, f > 0 ? U.fuegoL : U.fuego); if (f > 0.3) R.pset(x, y - 1, U.fuego); if (f > 0.7 && inc > 0.5) R.pset(x + (k & 1 ? 1 : -1), y - 2, U.fuegoL); }
  const cols = Math.round(2 + inc * 3);
  for (let c = 0; c < cols; c++) { const bx = x0 + 10 + Math.round(h(c, 3, 402) * (x1 - x0 - 20));
    for (let j = 0; j < 30; j++) { const u = ((t * 0.22 + j / 30 + h(c, j, 403) * 0.15) % 1), alto = (cerca ? 70 : 62) * inc * u, y = Math.round(yt - 2 - alto), x = Math.round(bx - alto * alto * 0.012 - u * 10 + Math.sin(t + j) * 1.5);
      if (y < 26 || x < 0) continue; const r = Math.round((1.5 + u * 6) * (cerca ? 1.2 : 1)), col = u < 0.25 ? U.humoS : u < 0.6 ? U.humo : U.humoL, colL = u < 0.25 ? U.humo : U.humoL;
      for (let jj = -r; jj <= r; jj++) for (let ii = -r; ii <= r; ii++) { const xx = x + ii, yy = y + jj, d = Math.hypot(ii, jj) / (r + 0.5); if (d > 1 || xx < 0 || xx > 319 || yy < 26 || (xx > 272 && yy < 48)) continue;
        if (d < 0.7 - u * 0.25) R.pset(xx, yy, ii + jj < -r * 0.5 ? colL : col); else if (e_umbralUP(xx, yy) < (1 - d) * 2.2 - u * 0.5) R.pset(xx, yy, colL); } } }
}

// el bosque lejano de abetos, azulado por la distancia, con su cresta dentada y la bruma de abajo
function e_bosqueUP(R, y0, y1, sem) {
  const B = R.buf;
  for (let x = 0; x < 320; x++) { const pico = (x + sem) % 5 === 0 ? 3 : (x + sem) % 5 === 1 || (x + sem) % 5 === 4 ? 1 : 2, yc = Math.round(y0 - 2 * Math.sin(x * 0.045 + sem) - 1.2 * Math.sin(x * 0.13 + sem * 2) - pico * (h(x >> 2, sem, 404) < 0.7 ? 1 : 0.3));
    for (let y = yc; y <= y1; y++) { const p = (y - y1 + 4) / 5; B[y * 320 + x] = y === yc ? U.bosqueL : p > 0 && e_umbralUP(x, y) < p ? U.bruma : (x + (y >> 1)) % 7 === 0 ? U.bosqueS : U.bosque; } }
}

// los campos en franjas de perspectiva entre y0 e y1: centeno, cebada, prado, pasto y barbecho, con sus surcos que
// apuntan hacia el fondo, los setos que los separan y matas sueltas
function e_camposUP(R, y0, y1, fuga) {
  const B = R.buf, filas = [];
  for (let y = y0, k = 0; y < y1; k++) { filas.push(y); y += 3 + k * 1.6 | 0; } filas.push(y1);
  const TIP = [[U.centeno, U.centenoS, 1], [U.verde, U.verdeS, 0], [U.cebada, U.cebadaS, 1], [U.pasto, U.pastoS, 0], [U.barbecho, U.barbechoS, 1], [U.verde, U.verdeS, 0]];
  for (let r = 0; r < filas.length - 1; r++) for (let y = filas[r]; y < filas[r + 1]; y++) {
    let ant = -99;
    for (let x = 0; x < 320; x++) {
      const s = (x - fuga) / (y - y0 + 14), i = Math.floor(s * 2.2 + h(r, 0, 405) * 9), [c, cS, surco] = TIP[Math.floor(h(i, r, 406) * TIP.length)];
      let col = surco ? ((Math.floor(s * 26) & 1) ? cS : c) : (h(x, y, 407) < 0.2 ? cS : c);
      if (y === filas[r] || (ant !== -99 && i !== ant)) col = U.seto;
      if (y === filas[r] && h(x >> 1, r, 408) < 0.25) { B[(y - 1) * 320 + x] = U.seto; }
      ant = i; B[y * 320 + x] = col;
    } }
}

// una casa de madera (rojo Falun, ocre o blanca) con su tejado de hierba o de tablas, el remate blanco, la ventana y la
// chimenea; (x, base) = la esquina de abajo a la izquierda; s escala
function e_casaUP(R, x, base, w, alto, tipo, s = 1) {
  const [c, cS] = tipo === 0 ? [U.falu, U.faluS] : tipo === 1 ? [U.ocre, U.ocreS] : [U.blanco, U.blancoS];
  R.rect(x, base - alto, x + w, base, c); R.rect(x + w - Math.max(1, Math.round(w / 4)), base - alto, x + w, base, cS);
  const rt = Math.max(2, Math.round(alto * 0.6)); for (let j = 0; j < rt; j++) R.rect(x - 1 + j, base - alto - 1 - j, x + w + 1 - j, base - alto - 1 - j, j === 0 ? U.cespedS : (x + j) % 3 ? U.cesped : U.cespedS);
  if (w >= 4) { R.pset(x + 1, base - Math.round(alto / 2), U.vidrio); if (w >= 6) R.pset(x + w - 3, base - Math.round(alto / 2), U.vidrio); }
  if (s > 1.2) { R.rect(x, base - alto, x, base, U.blanco); R.rect(x + w, base - alto, x + w, base, U.blanco); }
}

// la catedral de ladrillo de Uppsala, de lado: las dos torres de la fachada con sus agujas de cobre, la nave con sus
// contrafuertes y ventanales apuntados, el crucero con el rosetón y su flecha, el ábside; (x, base) = la esquina de abajo a
// la izquierda; s escala (1 = 72 px de ancho y agujas de 66 px)
function e_catedralUP(R, x, base, s = 1) {
  const S = (v) => Math.round(v * s), B = R.buf;
  const ladrillo = (x0, y0, x1, y1) => { for (let y = y0; y <= y1; y++) for (let xx = x0; xx <= x1; xx++) { if (xx < 0 || xx > 319 || y < 0 || y > 179) continue;
    const fila = Math.floor((y - y0) / 2), junta = s >= 0.8 && ((y - y0) % 2 === 1 ? (xx + fila * 2) % 5 === 0 : false);
    let c = xx - x0 < Math.max(1, S(2)) ? U.ladL : x1 - xx < Math.max(1, S(2)) ? U.ladS : U.lad; if (junta || (s >= 0.8 && (y - y0) % 4 === 3 && h(xx, y, 410) < 0.5)) c = U.junta; if (h(xx, y, 411) < 0.04) c = U.ladS; B[y * 320 + xx] = c; } };
  // la nave y su tejado
  const nx0 = x + S(22), nx1 = x + S(68), nt = base - S(24);
  ladrillo(nx0, nt, nx1, base);
  for (let j = 0; j <= S(9); j++) R.rect(nx0 - 1 + Math.round(j * 0.4), nt - j, nx1 + 1 - Math.round(j * 0.4), nt - j, j === S(9) ? U.pizarraL : (j % 2 ? U.pizarra : U.pizarraL));
  for (let xx = nx0 + S(3); xx < nx1; xx += Math.max(2, S(7))) { R.rect(xx, nt, xx, base, U.ladL); R.pset(xx, nt - 1, U.pizarraL);   // contrafuertes
    const wx = xx + Math.max(1, S(3)); if (wx < nx1 - 1) { R.rect(wx, nt + S(5), wx + Math.max(0, S(1)), base - S(5), U.vidrio); R.pset(wx, nt + S(4), U.vidrio); R.pset(wx, nt + S(6), U.vidrioL); } }
  // el crucero: el hastial con el rosetón y la flecha
  const cx = x + S(46), cw = S(6);
  ladrillo(cx - cw, nt - S(4), cx + cw, base);
  R.poligono([[cx - cw - 1, nt - S(4)], [cx, nt - S(16)], [cx + cw + 1, nt - S(4)]], U.ladS); R.poligono([[cx - cw, nt - S(4)], [cx, nt - S(15)], [cx, nt - S(4)]], U.lad);
  R.disco(cx, nt + S(2), Math.max(1, S(3)), U.junta); R.disco(cx, nt + S(2), Math.max(1, S(2)), U.vidrio); if (s >= 0.8) R.pset(cx - 1, nt + S(1), U.vidrioL);
  R.poligono([[cx - Math.max(1, S(2)), nt - S(15)], [cx, nt - S(32)], [cx + Math.max(1, S(2)), nt - S(15)]], U.cobre); R.linea(cx + 1, nt - S(15), cx, nt - S(31), U.cobreS); R.pset(cx, nt - S(33), U.laton);
  // el ábside
  for (let j = 0; j <= S(20); j++) { const w = Math.round(Math.sqrt(1 - (j / (S(20) + 1)) ** 2) * S(5)); R.rect(nx1 + 1, base - j, nx1 + w, base - j, j % 3 ? U.ladS : U.junta); }
  // las dos torres con sus agujas
  for (const [tx0, tx1] of [[x, x + S(10)], [x + S(11), x + S(21)]]) {
    const tt = base - S(42); ladrillo(tx0, tt, tx1, base);
    for (let yy = tt + S(4); yy < base - S(4); yy += Math.max(3, S(8))) { const mx = (tx0 + tx1) >> 1; R.rect(mx, yy, mx, yy + Math.max(1, S(3)), U.vidrio); }
    R.rect(tx0, tt, tx1, tt, U.ladL); R.rect(tx0 - 1, tt + 1, tx1 + 1, tt + 1, U.junta);
    const tm = (tx0 + tx1) / 2, top = base - S(66);
    for (let y = top; y <= tt; y++) { const u = (y - top) / (tt - top), w = u * (tx1 - tx0 + 2) / 2; for (let xx = Math.round(tm - w); xx <= Math.round(tm + w); xx++) { if (xx < 0 || xx > 319) continue; B[y * 320 + xx] = xx < tm - w * 0.3 ? U.cobreL : xx > tm + w * 0.4 ? U.cobreS : U.cobre; } if ((y - top) % 4 === 3 && s >= 0.8) R.rect(Math.round(tm - w), y, Math.round(tm + w), y, U.cobreS); }
    R.pset(Math.round(tm), top - 1, U.laton); R.pset(Math.round(tm), top - 2, U.laton);
  }
}

// el castillo rosado en su colina: el cuerpo largo con dos filas de ventanas y tejado de pizarra, las dos torres redondas
// con su cúpula de cobre y su pináculo; (x, base) = abajo a la izquierda; s escala (1 = 54 px de ancho)
function e_castilloUP(R, x, base, s = 1) {
  const S = (v) => Math.round(v * s), B = R.buf;
  const bx0 = x + S(8), bx1 = x + S(46), bt = base - S(14);
  for (let y = bt; y <= base; y++) for (let xx = bx0; xx <= bx1; xx++) B[y * 320 + xx] = xx - bx0 < S(3) ? U.rosaL : bx1 - xx < S(4) ? U.rosaS : U.rosa;
  for (let j = 0; j <= S(5); j++) R.rect(bx0 + Math.round(j * 0.5), bt - j, bx1 - Math.round(j * 0.5), bt - j, j % 2 ? U.pizarra : U.pizarraL);
  for (const fy of [bt + S(4), bt + S(9)]) for (let xx = bx0 + 2; xx < bx1 - 1; xx += Math.max(2, S(4))) { R.pset(xx, fy, U.vidrio); if (s >= 0.8) R.pset(xx, fy + 1, U.vidrio); }
  for (const tcx of [x + S(4), x + S(50)]) { const r = Math.max(2, S(4)), tt = bt - S(6);
    for (let y = tt; y <= base; y++) for (let i = -r; i <= r; i++) B[y * 320 + tcx + i] = i < -r / 3 ? U.rosaL : i > r / 3 ? U.rosaS : U.rosa;
    for (let y = tt + S(4); y < base - 2; y += Math.max(3, S(5))) R.pset(tcx, y, U.vidrio);
    for (let j = 0; j <= r + 1; j++) { const w = Math.round(Math.sqrt(Math.max(0, 1 - (j / (r + 2)) ** 2)) * (r + 1)); R.rect(tcx - w, tt - j, tcx + w, tt - j, U.cobre); R.pset(tcx - w + 1, tt - j, U.cobreL); R.pset(tcx + w, tt - j, U.cobreS); }
    R.rect(tcx, tt - r - S(5), tcx, tt - r - 1, U.cobreS); R.pset(tcx, tt - r - S(5) - 1, U.laton); }
}

// un túmulo de hierba (una cúpula baja) en el búfer actual: la ladera de la izquierda al sol y la de la derecha en sombra,
// en cuatro tonos con transición tramada, matas en hileras curvas, florecillas, el filo con luz y la base en sombra.
// Devuelve el perfil (y de la cima de cada columna)
function e_tumuloUP(R, cx, cima, base, hw, sem, sc = 1) {
  const B = R.buf, H = base - cima, perfil = new Int16Array(320).fill(999), T4 = [U.tD, U.tS, U.t, U.tL];
  for (let x = Math.max(0, Math.ceil(cx - hw)); x <= Math.min(319, Math.floor(cx + hw)); x++) {
    const u = (x - cx) / hw, q = 1 - u * u; if (q <= 0) continue;
    const p = Math.round(base - H * Math.pow(q, 0.75)); perfil[x] = p;
    for (let y = Math.max(0, p); y <= Math.min(179, base); y++) {
      const v = (y - p) / Math.max(1, base - p), l = -u * 1.15 + 0.15 - v * 0.55 + (1 - q) * 0.2;
      let f = Math.max(0, Math.min(2.99, (l + 0.85) * 1.6)), i = Math.floor(f); if (e_umbralUP(x, y) < f - i) i++; i = Math.min(3, i);
      const g = h(Math.floor(x / (2 * sc)), Math.floor((y - p * 0.6) / (2 * sc)), sem); if (g < 0.08) i = Math.max(0, i - 1); else if (g > 0.94) i = Math.min(3, i + 1);
      let c = T4[i];
      if (y <= p + Math.max(0, Math.round(sc) - 1)) c = u < 0.25 ? U.filo : U.tL; else if (y >= base - 1) c = U.tD;
      const fl = h(x, y, sem + 9); if (fl < 0.006 * sc) c = fl < 0.003 * sc ? U.boton : U.flor;
      B[y * 320 + x] = c;
    } }
  // matas: tres briznas con la punta clara, más a la luz
  for (let k = 0; k < hw * 1.2 * sc; k++) { const x = Math.round(cx - hw * 0.95 + h(k, sem, 412) * hw * 1.9); if (x < 1 || x > 318 || perfil[x] === 999) continue; const y = perfil[x] + 2 + Math.round(h(k, sem, 413) * (base - perfil[x] - 3)); if (y >= base) continue;
    const sh = x > cx + hw * 0.2; R.pset(x, y, sh ? U.tD : U.tS); R.pset(x - 1, y - 1, sh ? U.tS : U.t); R.pset(x + 1, y - 1, sh ? U.tS : U.t); R.pset(x, y - Math.round(sc), sh ? U.t : U.filo); }
  return perfil;
}

// el prado del primer término: verde que se oscurece hacia delante, con hierba en hileras, matas, tréboles y florecillas
function e_pradoUP(R, y0, sem, sc = 1) {
  const B = R.buf;
  for (let y = y0; y < 180; y++) { const d = (y - y0) / (180 - y0);
    for (let x = 0; x < 320; x++) { let c = e_umbralUP(x, y) < d * 1.6 - 0.3 ? U.prado1 : U.prado0; if (d > 0.6 && e_umbralUP(x + 2, y) < (d - 0.6) * 2) c = U.prado2;
      const g = h(x >> (sc > 1 ? 1 : 0), y >> 1, sem); if (g < 0.1) c = U.prado2; else if (g > 0.93) c = U.hierbaL;
      if (h(x, y, sem + 3) < 0.004 * sc) c = [U.boton, U.flor, U.trebol, U.campanilla][Math.floor(h(x, y, sem + 4) * 4)];
      B[y * 320 + x] = c; } }
}

// la cerca sueca de palos en diagonal (gärdesgård) entre x0 y x1 sobre la línea y (de alto a)
function e_cercaUP(R, x0, x1, y, a) {
  for (let x = x0; x <= x1; x += 3) { R.linea(x, y, x + a, y - a, U.paloS); R.linea(x + 1, y, x + a + 1, y - a, U.palo); }
  for (let x = x0; x <= x1; x += 9) { R.linea(x, y + 1, x, y - a - 2, U.paloS); R.linea(x + 2, y + 1, x + 2, y - a - 2, U.paloS); R.pset(x + 1, y - a + 1, U.palo); }
}

// la iglesia vieja de Gamla Uppsala: la nave de piedra gris con sus sillares, el tejado de tablas oscuro y la torre con su
// tejado de pirámide; (x, base) abajo a la izquierda
function e_iglesiaUP(R, x, base) {
  const B = R.buf, piedra = (x0, y0, x1, y1) => { for (let y = y0; y <= y1; y++) for (let xx = x0; xx <= x1; xx++) { if (xx < 0 || xx > 319) continue; const fila = (y - y0) >> 1, j = (y - y0) % 2 === 1 || (xx + fila * 3) % 6 === 0;
    B[y * 320 + xx] = j ? U.piedraIS : xx - x0 < 2 ? U.piedraIL : h(xx >> 1, fila, 414) < 0.25 ? U.piedraIL : U.piedraI; } };
  piedra(x + 9, base - 12, x + 34, base); for (let j = 0; j < 6; j++) R.rect(x + 8 + j, base - 13 - j, x + 35, base - 13 - j, j % 2 ? U.tejaI : U.pizarra);
  for (let wx = x + 14; wx < x + 33; wx += 6) { R.rect(wx, base - 9, wx + 1, base - 5, U.vidrio); R.pset(wx, base - 10, U.vidrio); }
  piedra(x, base - 28, x + 9, base); R.rect(x + 3, base - 24, x + 5, base - 20, U.vidrio); R.rect(x + 3, base - 6, x + 6, base, U.maderaS);
  R.poligono([[x - 1, base - 28], [x + 4.5, base - 38], [x + 10, base - 28]], U.tejaI); R.linea(x + 5, base - 37, x + 10, base - 28, U.pizarra); R.pset(x + 4, base - 39, U.laton);
}

// el abedul: tronco blanco con sus marcas negras y su lado en sombra, ramillas que cuelgan y la copa de hojas menudas en
// tres tonos que se mece con el viento (se pinta en cada fotograma); s escala
function e_abedulUP(R, x, base, alto, t, s = 1, sem = 0) {
  const top = base - alto, w = Math.max(1, Math.round(1.6 * s));
  for (let y = top + Math.round(alto * 0.25); y <= base; y++) { const xx = x + Math.round(Math.sin((base - y) / alto * 2 + sem) * s);
    for (let i = -w; i <= w; i++) R.pset(xx + i, y, h(xx >> 1, y >> 1, 415 + sem) < 0.16 && i > -w ? U.cabeza : i === w ? U.abedulS : U.abedul); }
  R.rect(x - w - 1, base, x + w + 1, base, U.hierbaD);
  const m = Math.sin(t * 1.3 + sem) * s;
  for (let k = 0; k < 26; k++) { const a = h(k, sem, 416) * Math.PI * 2, d = h(k, sem, 417) * alto * 0.26, bx = Math.round(x + 4 * s + Math.cos(a) * d * 0.9 + m * (1 - k / 26)), by = Math.round(top + alto * 0.3 + Math.sin(a) * d * 0.9), r = Math.round((4 + h(k, sem, 418) * 4) * s);
    for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { if (i * i + j * j > r * r || h(bx + i, by + j, 419 + sem) < 0.3) continue; const l = -i - j; R.pset(bx + i, by + j, l > r * 0.6 ? U.hojaL : l < -r * 0.4 ? U.hojaS : U.hoja); } }
  for (let k = 0; k < 6; k++) { const xx = Math.round(x + (k - 2.5) * 3 * s + m), yy = Math.round(top + alto * 0.5 + h(k, sem, 420) * 6 * s); for (let j = 0; j < 4 * s; j++) R.pset(xx + Math.round(Math.sin(t * 2 + k + j * 0.3) * 0.6), yy + j, U.hojaS); }
  for (let k = 0; k < 8; k++) if (Math.sin(t * 3 + k * 2.1 + sem) > 0.6) R.pset(Math.round(x + (h(k, sem, 421) - 0.5) * alto * 0.5 + m), Math.round(top + alto * 0.2 + h(k, sem, 422) * alto * 0.25), U.hojaL);
}

// una oveja que pasta: el cuerpo de lana con su sombra, la cabeza oscura que baja a comer y sube, las patas; (x, y) = el
// suelo bajo el centro; d dirección; s escala
function e_ovejaUP(R, x, y, t, d, k, s = 1) {
  const S = (v) => Math.round(v * s), come = Math.sin(t * 0.9 + k * 2) > -0.2, pasa = Math.floor(t * 4 + k) % 2;
  R.rect(x - S(3), y, x + S(3), y, U.tD);
  for (const px of [-2, 2]) R.rect(x + S(px), y - S(2), x + S(px) + Math.max(0, S(1) - 1) + (pasa && px > 0 ? 0 : 0), y - 1, U.cabeza);
  R.disco(x, y - S(4), S(3), U.lanaS); R.disco(x - Math.max(1, S(1)), y - S(5), Math.max(1, S(2)), U.lana); R.pset(x - S(2), y - S(6), C.blanco);
  const hx = x + d * S(4), hy = y - S(come ? 2 : 5); R.rect(Math.min(hx, hx + d * S(1)), hy - S(1), Math.max(hx, hx + d * S(1)), hy, U.cabeza); if (s >= 1.5) R.pset(hx - d, hy - S(2), U.cabeza);
}

// una figurita lejana de 7–9 px (un segador, un paseante): piernas, ropa, cabeza, sombrero; o.guadana: la guadaña que va y
// viene; o.anda: las piernas que pasan
function e_figuraUP(R, x, y, t, ropa, o = {}) {
  const pasa = o.anda ? Math.floor(t * 5) % 2 : 0;
  R.pset(x - 1 + pasa, y, U.cabeza); R.pset(x + 1 - pasa, y, U.cabeza); R.pset(x - 1 + pasa, y - 1, U.cabeza); R.pset(x + 1 - pasa, y - 1, U.cabeza);
  R.rect(x - 1, y - 5, x + 1, y - 2, ropa); R.pset(x, y - 6, hex('#e8b890')); R.rect(x - 1, y - 7, x + 1, y - 7, o.sombrero ?? U.maderaS);
  if (o.guadana) { const a = Math.sin(t * 2.2 + x) * 0.9, ex = Math.round(x + o.guadana * (2 + Math.cos(a) * 3)), ey = Math.round(y - 3 + Math.sin(a) * 2); R.linea(x, y - 4, ex, ey, U.paloS); R.linea(ex, ey, ex + o.guadana * 3, ey + 1, U.piedraIL); }
}

// una mata de hierba alta de n briznas que se mecen, con alguna flor (para lo de delante)
function e_mataUP(R, x, y, n, t, s = 1) {
  for (let k = 0; k < n; k++) { const ang = (k / (n - 1) - 0.5) * 1.3, l = (7 + h(k, x, 423) * 8) * s, m = Math.sin(t * 1.9 + x * 0.2 + k * 0.5) * 1.5 * s, ex = Math.round(x + Math.sin(ang) * l * 0.6 + m), ey = Math.round(y - l);
    R.linea(x + Math.round(ang * 2), y, ex, ey, k % 3 ? U.hierbaS : U.hierbaD); R.linea(x + Math.round(ang * 2) + 1, y, ex + (k % 2), ey + 1, U.hierba); R.pset(ex, ey, U.hierbaL);
    if (k % 4 === 1) { R.pset(ex, ey - 1, k % 8 === 1 ? U.boton : U.campanilla); R.pset(ex + 1, ey - 1, k % 8 === 1 ? U.amarillo : U.campanilla); } }
}

// la tierra fija del plano general
function e_tierraGeneralUP(R) {
  e_bosqueUP(R, 83, 92, 3);
  e_camposUP(R, 88, 132, 200);
  // el camino de los carros entre los campos (y ≈ 100) y el río Fyris que serpentea hacia la ciudad
  for (let x = 100; x < 320; x++) { const y = Math.round(101 - (x - 100) * 0.012); R.pset(x, y, U.camino); R.pset(x, y + 1, h(x, 1, 424) < 0.3 ? U.caminoS : U.camino); }
  for (let x = 0; x < 290; x++) { const yc = 96 + 5 * Math.sin(x * 0.028 + 0.6) + (290 - x) * 0.03, w = 1 + (yc - 90) / 7;
    for (let y = Math.round(yc - w / 2) - 1; y <= Math.round(yc + w / 2) + 1; y++) { const e = y < yc - w / 2 || y > yc + w / 2; R.pset(x, y, e ? U.orilla : y < yc - w / 4 ? U.aguaL : (x + y) % 5 ? U.agua : U.aguaS); } }
  // la colina del castillo y las casas
  for (let x = 92; x < 190; x++) { const u = (x - 141) / 49, top = Math.round(88 - 9 * Math.max(0, 1 - u * u)); for (let y = top; y < 93; y++) R.pset(x, y, y === top ? U.tL : u < -0.1 ? (e_umbralUP(x, y) < 0.3 ? U.tS : U.t) : (e_umbralUP(x, y) < 0.5 ? U.tS : U.t)); }
  for (let k = 0; k < 34; k++) { const x = Math.round(84 + k * 5.6 + (h(k, 1, 425) - 0.5) * 3); if (x > 272) break; if (x > 112 && x < 172) continue; const tipo = h(k, 2, 425) < 0.55 ? 0 : h(k, 2, 425) < 0.8 ? 1 : 2;
    e_casaUP(R, x, 90 + (k % 3 === 0 ? 1 : 0), 3 + Math.round(h(k, 3, 425) * 3), 3 + Math.round(h(k, 4, 425) * 2), tipo); }
  e_castilloUP(R, 114, 84, 1);
  for (let k = 0; k < 6; k++) { const x = 116 + k * 10, y = 86 + (k % 2); R.disco(x, y, 2, U.hojaS); R.pset(x - 1, y - 1, U.hoja); }   // árboles del parque del castillo
  e_catedralUP(R, 196, 88, 0.86);
  for (let k = 0; k < 6; k++) { const x = 172 + k * 4 + (k > 2 ? 72 : 0); e_casaUP(R, x, 91, 4, 3, k % 2 ? 0 : 1); }   // las casas de delante de la catedral
  // el molino de poste (las aspas se mueven en vida) y los segadores (en vida)
  { const x = 98, y = 96; R.linea(x - 3, y + 2, x, y - 2, U.paloS); R.linea(x + 3, y + 2, x, y - 2, U.paloS); R.rect(x - 3, y - 9, x + 3, y - 2, U.maderaS); R.rect(x - 3, y - 9, x + 1, y - 2, U.madera); R.rect(x - 4, y - 10, x + 4, y - 10, U.pizarra); R.pset(x - 1, y - 5, U.vidrio); }
  // la iglesia vieja, el prado y los tres túmulos (el pequeño, el mediano y el grande, de atrás adelante)
  e_iglesiaUP(R, 283, 128);
  e_pradoUP(R, 126, 430);
  e_tumuloUP(R, 248, 119, 130, 36, 431);
  e_tumuloUP(R, 172, 112, 136, 48, 432);
  for (let k = 0; k < 3; k++) { const x = 212 + k * 7, b = 128 + k; R.rect(x, b - 12, x, b, U.abedul); R.pset(x, b - 9, U.cabeza); R.disco(x, b - 13, 3, U.hoja); R.pset(x - 1, b - 15, U.hojaL); R.pset(x + 2, b - 12, U.hojaS); }   // abedules entre los túmulos
  e_cercaUP(R, 150, 262, 141, 3);
  const perfil = e_tumuloUP(R, 62, 94, 150, 92, 433);
  // la vereda de las ovejas que sube al túmulo grande, en zigzag
  for (let k = 0; k < 40; k++) { const u = k / 40, x = Math.round(100 - u * 34 + Math.sin(u * 9) * 8), y = Math.round(148 - u * 50); R.pset(x, y, U.caminoS); if (k % 2) R.pset(x + 1, y, U.camino); }
  // el camino de tierra del primer término, que va hacia la iglesia, con sus rodadas y piedras
  for (let y = 128; y < 180; y++) { const xc = 300 - (y - 128) * 2.3, w = 1 + (y - 128) * 0.24;
    for (let x = Math.round(xc - w); x <= Math.round(xc + w); x++) { if (x < 0 || x > 319) continue; const r = Math.abs(Math.abs(x - xc) - w * 0.5) < 0.7; R.pset(x, y, x <= xc - w + 0.5 ? U.caminoL : r ? U.caminoS : h(x, y, 434) < 0.06 ? U.caminoL : U.camino); } }
  for (let k = 0; k < 12; k++) { const x = Math.round(20 + h(k, 1, 435) * 280), y = Math.round(150 + h(k, 2, 435) * 28); R.rect(x, y, x + 2, y + 1, U.piedraIS); R.rect(x, y, x + 1, y, U.piedraIL); }   // piedras en la hierba
  return perfil;
}

// la tierra fija del plano cercano
function e_tierraCercaUP(R) {
  e_bosqueUP(R, 101, 110, 7);
  e_camposUP(R, 106, 150, 60);
  for (let x = 0; x < 130; x++) { const yc = 114 + 3 * Math.sin(x * 0.05) + x * 0.02, w = 1.5 + (yc - 106) / 8; for (let y = Math.round(yc - w / 2) - 1; y <= Math.round(yc + w / 2) + 1; y++) { const e = y < yc - w / 2 || y > yc + w / 2; R.pset(x, y, e ? U.orilla : y < yc - w / 4 ? U.aguaL : (x + y) % 5 ? U.agua : U.aguaS); } }
  for (let x = 14; x < 64; x++) { const u = (x - 38) / 26, top = Math.round(106 - 5 * Math.max(0, 1 - u * u)); for (let y = top; y < 108; y++) R.pset(x, y, y === top ? U.tL : U.t); }
  for (let k = 0; k < 14; k++) { const x = 8 + k * 7; if (x > 22 && x < 52) continue; e_casaUP(R, x, 107, 3 + (k % 2), 3, k % 3 === 0 ? 1 : 0); }
  e_castilloUP(R, 22, 103, 0.55);
  e_catedralUP(R, 64, 107, 0.6);
  e_pradoUP(R, 146, 440, 2);
  const perfil = e_tumuloUP(R, 214, 58, 168, 150, 441, 2);
  // la vereda de las ovejas que cruza la ladera en diagonal
  for (let k = 0; k < 90; k++) { const u = k / 90, x = Math.round(300 - u * 90), y = Math.round(150 - u * 64 + Math.sin(u * 7) * 4); R.pset(x, y, U.caminoS); R.pset(x + 1, y, U.camino); if (k % 3 === 0) R.pset(x, y + 1, U.caminoS); }
  // piedras y una topera al pie del túmulo
  for (const [x, y, w] of [[118, 170, 5], [262, 173, 6], [300, 166, 4], [176, 176, 3]]) { R.rect(x, y - 2, x + w, y, U.piedraIS); R.rect(x, y - 2, x + w - 2, y - 2, U.piedraIL); R.rect(x - 1, y + 1, x + w + 1, y + 1, U.prado2); }
  { const x = 238, y = 160; R.disco(x, y, 3, U.caminoS); R.rect(x - 4, y, x + 4, y + 1, U.caminoS); R.pset(x - 1, y - 2, U.camino); R.pset(x + 1, y - 1, U.camino); }
  return perfil;
}

// la cinta de medir: sigue el camino de puntos P (con el grosor que va de g0 a g1), corre o.tira, y deja sus marcas cada
// tanto (una más gruesa y roja cada cinco); devuelve el extremo
function e_cintaUP(R, P, frac, tira, g0, g1) {
  const seg = []; let L = 0; for (let i = 1; i < P.length; i++) { const l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); seg.push(l); L += l; }
  const fin = Math.max(0, Math.min(1, frac)) * L; let acc = 0, ultimo = P[0];
  for (let i = 1; i < P.length && acc < fin; i++) { const [ax, ay] = P[i - 1], [bx, by] = P[i], l = seg[i - 1];
    for (let d = 0; d <= l && acc + d <= fin; d += 0.5) { const u = d / l, x = ax + (bx - ax) * u, y = ay + (by - ay) * u, s = (acc + d) / L, g = Math.max(1, Math.round(g0 + (g1 - g0) * s)), xi = Math.round(x), yi = Math.round(y);
      R.pset(xi, yi + g, U.tD); R.pset(xi, yi - 1, U.cintaS); for (let j = 0; j < g; j++) R.pset(xi, yi + j, j === 0 ? U.cintaL : U.cinta); if (g > 2) R.pset(xi, yi + g - 1, U.cintaS);
      const paso = 6 * (g0 + (g1 - g0) * s) / g0, pos = acc + d + tira, k = Math.floor(pos / paso);
      if (pos - k * paso < 0.6) { const roja = k % 5 === 0; for (let j = 0; j < g; j++) R.pset(xi, yi + j, roja ? U.rojo : U.marca); }
      ultimo = [xi, yi]; }
    acc += l; }
  return ultimo;
}

// lo que se mueve en el plano general: el molino, el banderín del castillo, humo de chimeneas, el río que brilla, el carro,
// los segadores, las ovejas en los túmulos, el jalón de la cima, el abedul del borde y la hierba
function e_vidaGeneralUP(R, t, o, inc) {
  { const a = t * 1.4, x = 98, y = 90; for (let k = 0; k < 4; k++) { const b = a + k * Math.PI / 2, ex = Math.round(x + Math.cos(b) * 8), ey = Math.round(y + Math.sin(b) * 8); R.linea(x, y, ex, ey, U.maderaS); R.linea(Math.round(x + Math.cos(b + 0.25) * 3), Math.round(y + Math.sin(b + 0.25) * 3), Math.round(x + Math.cos(b + 0.12) * 8), Math.round(y + Math.sin(b + 0.12) * 8), U.blanco); } R.pset(x, y, U.laton); }
  { const ond = Math.floor(t * 4) % 2; R.rect(141, 60, 141, 70, U.paloS); for (let i = 0; i < 5; i++) { const yy = 60 + ((i + ond) % 2 ? 1 : 0); R.rect(142 + i, yy, 142 + i, yy + 2, i === 1 ? U.amarillo : U.azulS); R.pset(142 + i, yy + 1, U.amarillo); } }
  for (const [cx, cy, k] of [[160, 84, 0], [186, 86, 1], [268, 86, 2], [96, 86, 3]]) for (let j = 0; j < 5; j++) { const u = ((t * 0.35 + j / 5 + k * 0.3) % 1), x = Math.round(cx - u * 6 + Math.sin(t * 2 + j) * 0.6), y = Math.round(cy - 1 - u * 10); if (inc > 0 && k < 3) continue; R.pset(x, y, u < 0.5 ? U.blanco : U.n0); if (u > 0.4) R.pset(x - 1, y, U.n1); }
  for (let k = 0; k < 14; k++) { const x = Math.round((h(k, 1, 436) * 290 + t * 6) % 290), yc = 96 + 5 * Math.sin(x * 0.028 + 0.6) + (290 - x) * 0.03; if (Math.sin(t * 4 + k * 1.3) > 0.3) R.pset(x, Math.round(yc), C.blanco); }
  { const u = (t * 0.03 + 0.2) % 1, x = Math.round(330 - u * 230), y = Math.round(100 - (x - 100) * 0.012), pasa = Math.floor(t * 4) % 2;   // el carro de heno con su caballo, hacia la ciudad
    R.rect(x - 4, y - 4, x - 1, y - 2, U.maderaS); R.rect(x - 2, y - 5, x - 1, y - 5, U.maderaS); R.pset(x - 4 + pasa, y - 1, U.maderaS); R.pset(x - 2 - pasa, y - 1, U.maderaS);
    R.rect(x + 1, y - 6, x + 8, y - 3, U.centeno); R.rect(x + 2, y - 7, x + 7, y - 7, U.centenoS); R.rect(x + 1, y - 2, x + 8, y - 2, U.maderaS); R.pset(x + 2, y - 1, C.k); R.pset(x + 7, y - 1, C.k); e_figuraUP(R, x + 4, y - 7, t, hex('#4a5a7a')); }
  e_figuraUP(R, 118, 99, t, hex('#f0ece0'), { guadana: 1 }); e_figuraUP(R, 128, 98, t + 1, hex('#6a7aa0'), { guadana: 1, sombrero: U.centenoS });
  for (let k = 0; k < 3; k++) { const x = 140 + k * 3; R.pset(x, 99, U.centenoS); R.pset(x, 98, U.centeno); }   // las gavillas
  { const ov = [[34, 1, 0], [82, -1, 1], [158, 1, 2], [190, -1, 3], [250, 1, 4]], per = [[62, 94, 150, 92], [62, 94, 150, 92], [172, 112, 136, 48], [172, 112, 136, 48], [248, 119, 130, 36]];
    ov.forEach(([x0, d, k]) => { const [cx, cima, base, hw] = per[k], x = Math.round(x0 + Math.sin(t * 0.12 + k) * 5), u = (x - cx) / hw, p = base - (base - cima) * Math.pow(Math.max(0, 1 - u * u), 0.75), y = Math.round(p + 6 + k % 2 * 4);
      e_ovejaUP(R, x, y, t, Math.cos(t * 0.12 + k) > 0 ? d : -d, k, 1); }); }
  if (o.jalon !== false) { const x = 62, y = 94; R.rect(x, y - 13, x, y, U.paloS); for (let j = 0; j < 12; j += 4) R.rect(x, y - 13 + j, x, y - 11 + j, U.rojo); const ond = Math.sin(t * 5); for (let i = 1; i <= 5; i++) { const yy = y - 13 + Math.round(Math.sin(t * 5 - i * 0.8) * 0.8); R.rect(x + i, yy, x + i, yy + (i < 4 ? 2 : 1), i < 3 || ond > 0 ? U.rojo : U.faluS); } }
  e_abedulUP(R, 8, 172, 128, t, 1.3, 1);
  for (let k = 0; k < 3; k++) { const x = Math.round(150 + Math.sin(t * 0.7 + k * 2) * 50 + k * 40), y = Math.round(140 + Math.sin(t * 2.3 + k) * 4 + k * 6), ala = Math.floor(t * 8 + k) % 2; R.pset(x, y, U.cabeza); R.pset(x - 1, y - ala, k % 2 ? U.boton : U.flor); R.pset(x + 1, y - ala, k % 2 ? U.boton : U.flor); }   // mariposas
  for (let x = 2; x < 320; x += 5) { const y = 162 + (x * 7) % 16; if (Math.abs(x - (300 - (y - 128) * 2.3)) < 3 + (y - 128) * 0.24) continue; const a = Math.round(Math.sin(t * 2 + x * 0.09) * 1.2); R.linea(x, y, x + a, y - 4, U.hierbaS); R.pset(x + a, y - 4, U.hierbaL); }
  const g = { encuadre: 'tumulos', camara: 'general', suelo: 154, libre: [30, 290], cima: [62, 94], catedral: [204, 24], cinta: null };
  if ((o.cinta ?? 0) > 0) g.cinta = e_cintaUP(R, [[40, 156], [90, 152], [104, 140], [92, 122], [74, 104], [64, 96]], o.cinta, o.tira ?? 0, 2, 1);
  return g;
}

// lo que se mueve en el plano cercano: el abedul, las ovejas de la ladera, el jalón de la cima, la cinta de medir con su
// carrete y sus lazadas, mariposas, abejas y la hierba del prado
function e_vidaCercaUP(R, t, o, inc) {
  for (const [cx, cy, k] of [[16, 104, 0], [40, 104, 1], [96, 104, 2]]) for (let j = 0; j < 4; j++) { if (inc > 0) break; const u = ((t * 0.35 + j / 4 + k * 0.3) % 1), x = Math.round(cx - u * 4), y = Math.round(cy - 1 - u * 7); R.pset(x, y, u < 0.5 ? U.blanco : U.n0); }
  for (let k = 0; k < 10; k++) { const x = Math.round((h(k, 1, 437) * 128 + t * 5) % 128), yc = 114 + 3 * Math.sin(x * 0.05) + x * 0.02; if (Math.sin(t * 4 + k * 1.3) > 0.3) R.pset(x, Math.round(yc), C.blanco); }
  const per = (x) => { const u = (x - 214) / 150; return 168 - 110 * Math.pow(Math.max(0, 1 - u * u), 0.75); };
  for (const [x0, d, k] of [[268, -1, 0], [292, 1, 1], [150, 1, 2]]) { const x = Math.round(x0 + Math.sin(t * 0.1 + k * 2) * 6); e_ovejaUP(R, x, Math.round(per(x) + 14 + k * 9), t, Math.cos(t * 0.1 + k * 2) > 0 ? d : -d, k, 2); }
  if (o.jalon !== false) { const x = 214, y = 60; R.rect(x, y - 18, x + 1, y + 2, U.paloS); R.rect(x, y - 18, x, y + 2, U.palo); for (let j = 0; j < 18; j += 6) R.rect(x, y - 18 + j, x + 1, y - 15 + j, U.rojo);
    for (let i = 2; i <= 8; i++) { const yy = y - 18 + Math.round(Math.sin(t * 5 - i * 0.7) * 1); R.rect(x + i, yy, x + i, yy + (i < 6 ? 4 : 3) - (i > 6 ? 1 : 0), i % 3 === 0 ? U.faluS : U.rojo); } R.rect(x - 2, y + 2, x + 3, y + 2, U.tD); }
  e_abedulUP(R, 6, 176, 150, t, 1.8, 2);
  // la hierba del prado que se mece (detrás de la cinta y del carrete)
  for (let x = 1; x < 320; x += 4) { const y = 158 + (x * 11) % 20, a = Math.round(Math.sin(t * 2 + x * 0.08) * 1.5), l = 5 + (x % 3) * 2; R.linea(x, y, x + a, y - l, x % 3 ? U.hierbaS : U.hierbaD); R.pset(x + a, y - l, U.hierbaL); if (x % 24 === 1) { R.pset(x + a, y - l - 1, U.boton); R.pset(x + a + 1, y - l - 1, U.boton); R.pset(x + a, y - l - 2, U.amarillo); } else if (x % 24 === 13) { R.pset(x + a, y - l - 1, U.campanilla); R.pset(x + a, y - l, U.campanilla); } }
  // la cinta: del carrete, por el prado, sube por la ladera hasta el jalón
  const car = o.carrete === undefined ? [40, 171] : o.carrete, frac = o.cinta ?? 1;
  const ini = car ? [car[0] + 8, car[1] + 2] : [48, 172];
  const P = [ini, [80, 172], [118, 170], [146, 165], [164, 150], [178, 128], [192, 104], [204, 82], [212, 64]];
  const fin = e_cintaUP(R, P, frac, o.tira ?? 0, 4, 2);
  // lo que sobra de 1: lazadas de cinta amontonadas junto al carrete («no se acaba nunca»)
  const n = Math.max(0, Math.min(7, Math.floor((frac - 1) * 7 + 0.001)));
  for (let k = 0; k < n; k++) { const cx = ini[0] + 6 + (k % 4) * 9 - Math.floor(k / 4) * 4, cy = ini[1] - 2 - Math.floor(k / 4) * 6 - (k % 2) * 2, rx = 8 - (k % 3), ry = 4 + (k % 2);
    for (let a = 0; a < Math.PI * 2; a += 0.08) { const x = Math.round(cx + Math.cos(a) * rx), y = Math.round(cy + Math.sin(a) * ry); R.pset(x, y + 2, U.cintaS); R.pset(x, y + 1, U.cinta); R.pset(x, y, Math.sin(a) < 0 ? U.cintaL : U.cinta); if (Math.floor(a / 0.08) % 10 === 0) { R.pset(x, y, U.marca); R.pset(x, y + 1, U.marca); } } }
  if (car) { R.rect(car[0] - 9, car[1] + 9, car[0] + 10, car[1] + 10, U.prado2); e_carrete(R, car[0], car[1], t, { gira: (o.tira ?? 0) * 0.15, s: 1.5 }); }
  for (let k = 0; k < 3; k++) { const x = Math.round(160 + Math.sin(t * 0.6 + k * 2.4) * 120), y = Math.round(150 + Math.sin(t * 2.1 + k) * 6 - k * 10), ala = Math.floor(t * 8 + k) % 2, c = [U.boton, U.flor, U.campanilla][k];   // mariposas
    R.pset(x, y, U.cabeza); R.pset(x, y + 1, U.cabeza); R.rect(x - 2, y - ala, x - 1, y + 1 - ala, c); R.rect(x + 1, y - ala, x + 2, y + 1 - ala, c); }
  for (let k = 0; k < 2; k++) { const x = Math.round(250 + Math.cos(t * 3 + k * 3) * 14), y = Math.round(160 + Math.sin(t * 4.3 + k) * 5); R.pset(x, y, U.amarillo); R.pset(x + 1, y, U.cabeza); R.pset(x, y - 1, U.n1); }   // abejas
  return { encuadre: 'tumulos', camara: 'cerca', suelo: 172, libre: [24, 300], cima: [214, 58], catedral: [76, 68], cinta: fin, carrete: car };
}
