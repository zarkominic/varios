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
// ciudad(R, t, o): LA ATLÁNTIDA DE PLATÓN, la leyenda. Pinta los 320 × 180 en cada fotograma (lo fijo, en un búfer por
// vista que se pinta una vez). o.borde (por omisión true): el VIÑETEADO DORADO de leyenda (las esquinas se doran y se
// oscurecen en una trama fina, con motas de oro que flotan por el borde; la zona de Atom y la barra quedan en ese oro
// oscuro y tranquilo). o.encuadre:
//   'anillos' (por omisión). o.hora 'atardecer' (por omisión: cielo tramado de violeta a oro, el sol bajo en x 96, y 40,
//     nubes de tres tonos a tres velocidades, gaviotas; el 20 % de las ventanas ya encendidas) o 'noche' (cielo azul
//     con estrellas que titilan, la luna en x 70, y 26, casi todas las ventanas y las antorchas de las murallas
//     encendidas, el templo brillando más). o.ola 0–1 (por omisión 0): UNA OLA ENORME; de 0 a 0,3 se levanta en el
//     horizonte (x ≈ 130–300, con su cresta de espuma y la luz del sol atravesándola); de 0,3 a 1 avanza hacia la ciudad
//     y la cubre, y detrás deja mar revuelto (con 1, todo es mar; DE LEJOS, sin gente: la escena no pone a nadie abajo).
//     Cámara 'general': LA CIUDAD DESDE LO ALTO, en perspectiva (centro x 160, y 108): la isla central con el TEMPLO DE
//     POSEIDÓN de plata y oro (centro x 160, y 92; resplandor que late, destellos que recorren el tejado de oro, la
//     puerta roja de oricalco, el humo del altar), su muralla de oricalco que parpadea rojo como el fuego; tres anillos
//     de agua (con barcos que navegan y se meten bajo los puentes) y dos de tierra con casas blancas, rojas y oscuras,
//     jardines y el hipódromo con jinetes que corren; las murallas de estaño (anillo interior) y de bronce (exterior) con
//     torres y un destello que las recorre; los puentes del eje con gente que cruza; la ciudad de fuera con muelles y
//     barcos atracados, los campos y la playa con su espuma; el canal recto hasta el mar (x 160, de y 146 al borde) con
//     barcos que entran y salen; el mar abierto con el camino del sol y veleros; montañas al fondo a la izquierda (x <
//     170). o.mirador (por omisión true): UN MIRADOR en primer plano abajo a la izquierda, una terraza de losas de
//     mármol con su balaustrada y un ciprés que se mece, para poner ahí a los personajes (suelo 172, x 24–92); con
//     false, la ciudad sola (la miniatura limpia, el cierre con la ola).
//     Cámara 'cerca': A RAS DEL CANAL, desde la cubierta de un barco: delante, el muro de bronce de un anillo de tierra
//     (y 106–132; placas con bisel, juntas y remaches y un destello que las cruza) con el TÚNEL en el centro (arco de x
//     132 a 188, clave en y 106; dentro, la penumbra y la boca del otro lado encendida) por el que se mete una barca a
//     remo cada 14 s; encima, el camino del puente con su pretil (y 98–105) por el que pasa gente y un carro con su asno;
//     detrás, casas blancas, rojas y oscuras con banderines al viento (y 84–98) y la muralla de estaño con torres (y
//     70–92); más arriba, la colina central con su arboleda, la muralla de oricalco que brilla rojo a golpes y el TEMPLO
//     (centro x 205, y 44; frontón de oro, puerta roja); el mar y el sol (x 52, y 50) a la izquierda, gaviotas. El agua
//     del canal (y 132–) refleja el muro con ondas que lo mecen; la cubierta del barco es un trapecio de tablas que van
//     hacia la proa (borde en y 158, de x 60 a 260, con el codaste tallado en x 160): suelo y 166 para chibis, x 40–280.
//     o.hora 'noche' y o.ola (la ola se levanta detrás de la ciudad, en el cielo y el mar) valen también aquí. La borda,
//     el mástil y la vela recogida los pinta ciudadDelante.
//   'templo': EL INTERIOR DEL TEMPLO de Poseidón (o.hora no cambia nada: dentro, siempre antorchas).
//     Cámara 'general': el recinto: techo de marfil con casetones (tranquilo arriba), arquitrabe de oro con delfines,
//     muros forrados de oricalco en placas, cuatro columnas (x 24, 92, 228, 296; sus capiteles quedan bajo el
//     arquitrabe, y 54), antorchas que parpadean y tiñen el muro (x 58, 126, 194, 262; y 70–84), la ESTATUA DE POSEIDÓN en
//     su carro con caballos alados (silueta grande de bronce dorado sin cara, x 112–208, y 50–112, sobre un pedestal hasta
//     y 124), el altar con fuego y humo (x 248–282, y 108–128), la valla baja de bronce del recinto de los toros (y
//     126–134, abierta en x 132–188) y el suelo de oricalco pulido con reflejos (y 134–180). Suelo 156 para los diez
//     reyes y el toro, x 20–300.
//     Cámara 'cerca': el altar (x 64–150, tapa en y 150, con fuego en su cuenco de bronce, una copa de oro y ramas de
//     laurel) y LA COLUMNA DE ORICALCO con las leyes grabadas (x 196–232, de y 22 al suelo, filas de grecas, rombos y
//     puntos, nunca letras), antorchas a los lados (x 30 y 272, y 92–104) que iluminan el muro de placas; suelo 168.
// Devuelve { encuadre, camara, suelo, libre, … } con la geometría (templo, sol, horizonte, canal, tunel, mirador…).
export function ciudad(R, t, o = {}) {
  const enc = o.encuadre === 'templo' ? 'templo' : 'anillos', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  const g = enc === 'anillos' ? (cam === 'cerca' ? a_canal(R, t, o) : a_anillos(R, t, o)) : (cam === 'cerca' ? a_altar(R, t, o) : a_recinto(R, t, o));
  if (o.borde ?? true) a_vineta(R, t);
  return { encuadre: enc, camara: cam, ...g };
}
const V_CIUDAD = { anillos: { general: { col: ['#e8885a', '#2a6aa8'], geo: { suelo: 180, libre: [20, 300] } }, cerca: { col: ['#e8a06a', '#1a4a7a'], geo: { suelo: 166, libre: [20, 300] } } },
  templo: { general: { col: ['#5a2a1a', '#d8603a'], geo: { suelo: 156, libre: [20, 300] } }, cerca: { col: ['#3a1a12', '#d8603a'], geo: { suelo: 168, libre: [20, 300] } } } };
// ciudadDelante(R, t, o): lo que va DELANTE de los personajes (la escena lo llama después de los actores, con las mismas
// o.encuadre y o.camara). 'anillos'/'general' con mirador: un ánfora en la esquina de abajo a la izquierda (x 0–12, y
// 160–180) y una rama de olivo que se mece abajo a la derecha del mirador (x 100–125, y 168–180). 'anillos'/'cerca': la
// BORDA de popa (y 172–180, toda la anchura: la regala de madera con su luz, los toletes y un rollo de cabo en x
// 239–259), el MÁSTIL (x 17–20, de y 22 a 172) con la verga y la vela recogida (y 24–31, a la izquierda, fuera de la
// barra del año), un gallardete y dos cabos; los pies (y 166) quedan a la vista. 'templo'/'general': dos pebeteros de bronce en las esquinas de abajo
// (x 0–18 y 302–320, y 150–180) con su humo. 'templo'/'cerca': nada (el altar ya es del decorado).
export function ciudadDelante(R, t, o = {}) {
  const enc = o.encuadre === 'templo' ? 'templo' : 'anillos', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  if (enc === 'anillos' && cam === 'general' && (o.mirador ?? true)) a_delanteMirador(R, t);
  else if (enc === 'anillos' && cam === 'cerca') a_borda(R, t);
  else if (enc === 'templo' && cam === 'general') { a_pebetero(R, t, 9, 1); a_pebetero(R, t, 311, -1); }
}
// ── B · La Atenas de Platón y el templo egipcio ──────────────────────────────────────────────────────────────
// atenas(R, t, o): dos lugares de la Antigüedad, a media tarde, con la luz que viene de la derecha. Pinta los 320 × 180
// y devuelve la geometría { encuadre, camara, suelo, libre, … } (lo que hay en cada encuadre, abajo).
//   o.encuadre 'academia' (por omisión): EL PATIO DE LA ACADEMIA, hacia el 360 a. C.
//     Cámara 'general' (suelo 156): cielo tramado con cirros y cúmulos de tres tonos a tres velocidades, el sol con su
//       halo (226, 26) y golondrinas; al fondo el Himeto y la Acrópolis sobre su roca con el Partenón, los Propileos y
//       el Erecteion (Partenón en x 124–168, y 38–58); la ciudad de casas blancas y tejados de terracota con cipreses y dos
//       humos de hogar; la arboleda de la Academia y su tapia de sillares (y 98–106). A la derecha, el PÓRTICO dórico
//       (x 200–320): tejado de tejas con antefijas, triglifos y metopas con figuritas, columnas estriadas en x 212, 240,
//       268 y 296, y dentro, en la sombra, una pared roja y ocre con un banco y dos alumnos pequeños (uno pasea, otro lee)
//       que quedan detrás de las columnas. En el patio: un OLIVO grande a la izquierda (tronco retorcido en x 22–48, copa
//       plateada que se mece, aceitunas, dos cigarras en el tronco y su sombra moteada con manchas de sol que se mueven),
//       una herma con busto barbado (x 96–110), el BANCO DE PIEDRA con patas de león (x 120–200; asiento arriba en y 143),
//       la MESA BAJA con rollos, tablilla de cera, tintero y cálamo (x 206–240; tablero en y 141) y una cesta de rollos;
//       un camino de losas de mármol que baja del pórtico; matas, piedras, una tortuga que cruza despacio y gorriones que
//       picotean. o.tortuga false: sin tortuga.
//     Cámara 'cerca' (suelo 176): MÁS CERCA DE LA MESA: una mesa de mármol con patas de león ocupa el centro (x 44–276)
//       y encima el ROLLO DESPLEGADO grande (pergamino de papiro con sus dos cilindros), una lámpara de aceite con su
//       llama, un tintero con el cálamo y un gorrión que se posa en el canto; detrás, el pórtico y la Acrópolis lejos, y
//       una rama del olivo que cuelga desde la izquierda; manchas de sol de las hojas que se mueven sobre la mesa.
//       Lo que hay en el rollo lo dicen o.rollo y o.trazo (abajo).
//   o.encuadre 'egipto': EL TEMPLO DE NEIT EN SAIS, una sala hipóstila.
//     Cámara 'general' (suelo 156): techo azul de estrellas; dos grandes COLUMNAS PAPIRIFORMES pintadas delante (x 30–52 y
//       x 236–258) y otras dos más atrás (x 90–102 y 196–208); la pared del fondo con dos registros de RELIEVES DE FIGURAS
//       DE PERFIL pintadas (ofrendas, sin jeroglíficos: figuras, ondas de agua y grecas), un friso de jequer, la puerta del
//       santuario con su gola y una estatuilla dorada dentro; la LUZ que entra por la celosía alta y baja en diagonal con
//       motas de polvo; dos braseros con fuego y humo de incienso (x 70 y 276); la MESA con el rollo extendido (x 140–184;
//       tablero en y 140); un ESTANQUE delante (x 96–224, y 163–178) con lotos, ondas y un ibis que pesca; un sacerdote
//       pequeño que pasa al fondo entre las columnas y un gato sentado.
//     Cámara 'cerca' (suelo 170): LA MESA DEL ROLLO: una mesa de madera de cedro (x 40–280) con el rollo grande abierto,
//       la paleta de escriba con sus dos pocillos y el cálamo, una lámpara y una copa de loto; detrás, la pared con
//       relieves grandes de figuras y una columna papiriforme a la izquierda. Para las manos (T.mano) que señalan el rollo.
//   o.rollo (en las dos cámaras 'cerca'; por omisión 'anillos' en la Academia y 'mapa' en Egipto): lo que hay dibujado:
//     'anillos': columnas de trazos ondulados (nunca letras) y el dibujo de la ciudad de anillos con su canal;
//     'atenas': una Atenas pequeña (un templo en su colina y tres hoplitas con escudo) frente a un imperio enorme (la
//       ciudad de anillos grande con barcos); o.ola 0–1: líneas de olas que suben y se tragan a las dos;
//     'isla': una isla en anillo (con su hueco y el islote del centro) que con o.morf 0→1 se vuelve la ciudad de anillos;
//     'mapa': (tinta roja y negra) el estrecho con dos columnas a los lados, las olas y, más allá, la isla de los anillos;
//     'vacio': el papiro sin nada.
//   o.trazo 0–1 (1): cuánto está escrito y dibujado (los trazos salen por columnas y luego el dibujo, por ángulos).
// Devuelve además: banco, mesa, herma, portico, columnas, sol, horizonte (general); rollo [x0, y0, x1, y1] (la zona de
// tinta, para que la escena dibuje o señale encima), tintero [x, y] (cerca). atenasDelante() va por delante de los actores.
export function atenas(R, t, o = {}) {
  const enc = o.encuadre === 'egipto' ? 'egipto' : 'academia', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  const g = enc === 'academia' ? (cam === 'cerca' ? b_academiaCerca(R, t, o) : b_academia(R, t, o)) : (cam === 'cerca' ? b_egiptoCerca(R, t, o) : b_egipto(R, t, o));
  return { encuadre: enc, camara: cam, ...g };
}
const V_ATENAS = { academia: { general: { suelo: 156, libre: [56, 280] }, cerca: { suelo: 176, libre: [4, 40] } }, egipto: { general: { suelo: 156, libre: [60, 230] }, cerca: { suelo: 170, libre: [4, 36] } } };
// Lo que va por delante de los actores en atenas() (se pinta después de ellos), con las mismas o.encuadre y o.camara:
// Academia general: dos matas de acanto que se mecen en las esquinas de abajo y un pithos de barro con una mata a la
// derecha (todo por debajo de y 158: no tapa los pies en el suelo 156). Academia cerca: la rama de olivo que cuelga por
// delante, arriba a la izquierda. Egipto general: el canto de piedra del estanque y dos macetas de papiros en las
// esquinas de abajo (por debajo de y 160). Egipto cerca: nada.
export function atenasDelante(R, t, o = {}) {
  const enc = o.encuadre === 'egipto' ? 'egipto' : 'academia', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  if (enc === 'academia' && cam === 'general') { b_acanto(R, 14, 180, t, 1); b_acanto(R, 132, 182, t, 0.8); b_pithos(R, 300, 180, t); }
  else if (enc === 'academia') b_ramaOlivo(R, t, true);
  else if (cam === 'general') { b_papiros(R, 10, 180, t); b_papiros(R, 306, 180, t); }
}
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
// c_pecera(R, x, y, t, o): UNA PECERA rectangular de cristal sobre la mesa del estudio (x el centro, y el tablero donde
// apoya; o.escala 1 = 40×28 px, 2 en la cámara 'mesa'), con su sombra en la mesa (la luz viene de la izquierda), el marco
// de laca negra con cantoneras de latón, el cristal con sus filos claros y dos reflejos en diagonal; por encima del agua
// se ve, tintado, lo que hay detrás (el cristal deja pasar el decorado); el agua, tramada de clara a honda, con rocas
// lejanas en el fondo, haces de luz que se mueven, cáusticas bajo la superficie y la línea del agua que ondula; la grava
// moteada con guijarros, una piedra difusora en la esquina con su chorro de burbujas que suben, se mecen y revientan
// arriba, un alga alta detrás (que se mece) y otra corta delante. Dentro, sobre una columna de roca, LA MAQUETA DE LA
// CIUDAD DE LOS ANILLOS (vista de tres cuartos): el anillo de tierra de fuera con casitas blancas de tejado rojo, el
// canal de agua, el anillo de tierra con su muralla de bronce y de oricalco, el canal de dentro y la isla del centro
// enlosada de mármol con el templo (columnas, frontón de oro y el brillo del tejado); el canal recto que la abre al mar
// por delante; el canto de la maqueta con estratos de roca. Lo que queda bajo el agua toma el tinte del agua.
//   o.hunde 0–1: cuánto se ha hundido (0: entera por encima del agua, el templo asoma a ras del borde; 1: entera abajo,
//     casi sobre la grava; la columna se hunde en la grava). Donde la maqueta corta la superficie, una orla de espuma.
//   o.glu 0–1 (opcional): un rosario de burbujas que sale de la maqueta mientras baja (la escena lo sube durante el gag).
//   o.pez (true o 0–1): el pececito naranja (el gag 7, en el cierre) que da vueltas alrededor del templo, pasando por
//     detrás y por delante, mueve la cola y sube y baja; con un número, entra nadando desde la izquierda (0 fuera, 1 en
//     su órbita). Solo nada bajo el agua (con o.hunde ≥ 0,6 el templo queda hondo y le da sitio).
//   o.burbujas (por omisión true): false apaga la piedra difusora (y quita la bomba). o.bomba false quita solo la bomba de
//     aire que zumba en la mesa a la derecha de la pecera (x1 + 2·escala … x1 + 10·escala) con su tubo.
// Devuelve { x0, y0, x1, y1 (la caja de cristal, marco incluido), agua (y de la superficie), templo [x, y] (la punta del
// frontón), maqueta [x, y] (el centro de la cara de arriba), pez [x, y] o null, grava (y de la grava) }.
export function c_pecera(R, x, y, t, o = {}) {
  const s = o.escala ?? 1, hu = Math.max(0, Math.min(1, o.hunde ?? 0)), B = R.buf;
  const hw = Math.round(20 * s), H = Math.round(28 * s), x0 = Math.round(x) - hw, x1 = Math.round(x) + hw, yb = Math.round(y), yt = yb - H;
  const th = Math.max(2, Math.round(1.6 * s)), bh = Math.max(2, Math.round(2.6 * s));
  const ix0 = x0 + 1, ix1 = x1 - 1, iy0 = yt + th, iy1 = yb - bh, yw = iy0 + Math.round(8 * s);
  const K = hex('#16121c'), mz = k_mezcla, S = (v) => Math.max(1, Math.round(v * s));
  const set = (px, py, c) => { if (px >= 0 && px < 320 && py >= 0 && py < 180) B[py * 320 + px] = c; };
  const mix = (px, py, c, u) => { if (px >= 0 && px < 320 && py >= 0 && py < 180) { const i = py * 320 + px; B[i] = mz(B[i], c, u); } };
  // ── la sombra en la mesa (hacia la derecha) y el apoyo
  for (let j = 1; j <= S(2.2); j++) for (let px = x0 + S(1) - j; px <= x1 + S(4) - j; px++) mix(px, yb + j, K, 0.42 - j * 0.06 / s);
  // ── el agua: los cinco tonos de la superficie al fondo, las rocas lejanas y los haces de luz
  const AG = k_AGUA, gy = (px) => iy1 - Math.round((3.4 + 1.1 * Math.cos((px - x0) / (40 * s) * Math.PI * 2) + h(px >> 1, 7, 371) * 0.6) * s);
  const roca = (px) => { const u = (px - ix0) / (ix1 - ix0); return Math.round((u < 0.3 ? 9 - u * 18 : u > 0.72 ? (u - 0.72) * 24 : 0) * s + Math.sin(px * 0.9 / s) * 0.9 * s); };
  for (let py = iy0; py <= iy1; py++) for (let px = ix0; px <= ix1; px++) {
    if (py < yw) { mix(px, py, hex('#cfeaf2'), 0.22 + ((px + py) % 5 === 0 ? 0.06 : 0)); continue; }
    const d = (py - yw) / (iy1 - yw), f = d * 3.6 + ((px + py) & 1 ? 0.35 : 0) + (h(px >> 2, py >> 2, 372) - 0.5) * 0.35;
    let c = AG[Math.max(0, Math.min(4, Math.floor(f)))];
    const gr = gy(px), rk = roca(px);
    if (rk > 0 && py > gr - rk) c = mz(c, (h(px >> 1, py >> 1, 373) > 0.5) ? hex('#2a4a52') : hex('#335a5e'), 0.55);
    const haz = ((px - (py - yw) * 0.55 + t * 2.2 * s) % (13 * s) + 13 * s) % (13 * s);
    if (haz < 2.6 * s) c = mz(c, hex('#bff0f0'), 0.16 * (1 - d));
    if (py - yw < 3 * s) { const q = Math.sin(px * 0.55 / s + t * 2.1) + Math.sin(px * 0.31 / s - t * 1.3 + py * 0.7 / s); if (q > 1.25) c = mz(c, hex('#d8fbff'), 0.55 - (py - yw) / (3 * s) * 0.35); }
    B[py * 320 + px] = c;
  }
  // ── el alga alta del fondo, a la izquierda (detrás de la maqueta)
  k_alga(R, ix0 + S(4), gy(ix0 + S(4)), Math.round(17 * s), t, s, 0.3, yw);
  k_alga(R, ix0 + S(7), gy(ix0 + S(7)), Math.round(12 * s), t + 1.3, s, 0.3, yw);
  // ── la maqueta: el centro de la cara de arriba baja con o.hunde
  const rx = 14 * s, ry = 4.6 * s, grosor = Math.max(2, Math.round(1.8 * s)), mx = Math.round(x) - S(1);
  const myAlto = yw - Math.round(2.6 * s), myBajo = iy1 - Math.round(6.2 * s), my = Math.round(myAlto + (myBajo - myAlto) * hu);
  const tinte = (py) => py >= yw ? Math.min(0.42, 0.16 + (py - yw) / (iy1 - yw) * 0.3) : 0;
  const P = (px, py, c) => { if (px < ix0 || px > ix1 || py < iy0 || py > iy1) return; const u = tinte(py); B[py * 320 + px] = u ? mz(c, AG[Math.min(4, 1 + Math.floor((py - yw) / (iy1 - yw) * 3))], u) : c; };
  // la columna de roca (la grava se pinta después y la tapa abajo)
  const cw = Math.round(4.5 * s);
  for (let py = my + Math.round(ry); py <= iy1; py++) for (let px = mx - cw; px <= mx + cw; px++) {
    const e = Math.abs(px - mx) / cw + Math.sin(py * 1.3 / s) * 0.08; if (e > 1) continue;
    P(px, py, e > 0.86 ? hex('#3a2e2a') : px < mx - cw * 0.3 ? (h(px >> 1, py >> 1, 374) > 0.6 ? hex('#a08a6e') : hex('#8a7458')) : px > mx + cw * 0.4 ? hex('#5e4c3c') : (h(px >> 1, py, 375) > 0.7 ? hex('#6e5a46') : hex('#7a6650')));
  }
  // el pez: su sitio en la órbita (para pintarlo antes o después del templo)
  let pez = null;
  if (o.pez) {
    const ent = o.pez === true ? 1 : Math.max(0, Math.min(1, o.pez)), a = t * 1.25, z = Math.sin(a);
    let fx = mx + Math.cos(a) * 10 * s, fy = my - 3.2 * s + Math.sin(a * 2.2) * 1.1 * s + z * 1.6 * s;
    if (ent < 1) { const e2 = 1 - (1 - ent) * (1 - ent); fx = (ix0 - 6 * s) + (fx - (ix0 - 6 * s)) * e2; }
    fy = Math.max(yw + 2.5 * s, Math.min(iy1 - 5 * s, fy));
    pez = { x: Math.round(fx), y: Math.round(fy), dir: ent < 1 ? 1 : (-Math.sin(a) >= 0 ? 1 : -1), z: ent < 1 ? 1 : z };
  }
  // el canto de la maqueta (estratos de roca) y la cara de arriba con los anillos
  for (let py = Math.round(my - ry - 1); py <= Math.round(my + ry + grosor + 1); py++) for (let px = Math.round(mx - rx - 1); px <= Math.round(mx + rx + 1); px++) {
    const dx = (px - mx) / rx, dyT = (py - my) / ry, rT = Math.hypot(dx, dyT), rB = Math.hypot(dx, (py - my - grosor) / ry);
    if (rT <= 1) {
      // la cara de arriba: anillos, el canal recto hacia el frente, casitas, murallas
      const canal = dyT > 0.15 && Math.abs(px - mx) <= Math.max(0, Math.round(0.9 * s) - 0) && rT > 0.36;
      const nu = h(px >> (s > 1.5 ? 1 : 0), py >> (s > 1.5 ? 1 : 0), 376), luz = dx * 0.7 + dyT * 0.3 < -0.15;
      let c;
      if (rT > 0.93) c = luz ? hex('#a8b860') : hex('#7e9446');
      else if (canal || (rT > 0.70 && rT <= 0.84) || (rT > 0.38 && rT <= 0.52)) {
        c = (Math.sin(px * 0.9 / s + t * 2.6 + py) > 0.82) ? hex('#a8dcf4') : (rT > 0.6 ? hex('#2a78b8') : hex('#3486c4'));
        if (Math.abs(rT - 0.84) < 0.035 || Math.abs(rT - 0.70) < 0.03) c = hex('#1a4a7a');
      } else if (rT > 0.84) { c = nu > 0.78 ? hex('#f4efe2') : nu > 0.66 ? hex('#c8503a') : luz ? hex('#8cac52') : hex('#6e8c40'); }
      else if (rT > 0.52) {
        if (rT > 0.665) c = hex('#c08a40'); else if (rT < 0.545) c = hex('#e0704a');   // las murallas: bronce fuera, oricalco dentro
        else c = nu > 0.72 ? hex('#f4efe2') : nu > 0.6 ? hex('#c8503a') : luz ? hex('#98b45a') : hex('#789a48');
      } else c = ((px + py) & 1) ? hex('#e8e2d2') : hex('#d6cdb8');
      if (dyT < -0.2 && rT > 0.95) c = mz(c, hex('#ffffff'), 0.25);
      P(px, py, c);
    } else if (rB <= 1 && py > my) {
      // el canto: roca con estratos, clara a la izquierda
      const st = Math.floor((py - my) / Math.max(1, s * 0.9));
      P(px, py, rB > 0.95 || py === Math.round(my + ry + grosor) ? hex('#3a2e2a') : dx < -0.4 ? (st & 1 ? hex('#b09a78') : hex('#c4ae88')) : dx > 0.45 ? (st & 1 ? hex('#6a5640') : hex('#7a644a')) : (st & 1 ? hex('#8e785a') : hex('#a08a68')));
    }
  }
  // el pez por detrás del templo
  if (pez && pez.z < 0) k_pez(P, pez.x, pez.y, pez.dir, t, s);
  // el templo: escalinata, columnas, frontón de oro
  const tw = Math.max(3, Math.round(3.2 * s)), tb = my - Math.round(0.4 * s), tH = Math.max(3, Math.round(3.6 * s)), tx = mx;
  for (let px = tx - tw - 1; px <= tx + tw + 1; px++) { P(px, tb, hex('#b8ae9a')); P(px, tb - 1, hex('#ece6d8')); }
  for (let py = tb - 1 - tH; py < tb - 1; py++) for (let px = tx - tw; px <= tx + tw; px++) {
    const col = s >= 1.5 ? ((px - tx + tw) % 2 === 0) : ((px - tx + tw) % 2 === 0);
    P(px, py, col ? (px < tx ? hex('#fffaf0') : hex('#e6dcc6')) : hex('#7a6e60'));
  }
  const fr = Math.max(2, Math.round(2.2 * s)), ty = tb - 1 - tH;
  for (let j = 0; j <= fr; j++) { const w = Math.round((tw + 1) * (1 - j / (fr + 0.5))); for (let px = tx - w - 1; px <= tx + w + 1; px++) P(px, ty - j, j === 0 ? hex('#a87a20') : px < tx ? hex('#ffe070') : hex('#e8b830')); }
  if (ty - fr - 1 < yw && Math.sin(t * 2.4) > 0.2) P(tx - 1, ty - fr, hex('#fffbe0'));
  // la espuma donde la maqueta corta la superficie
  if (hu > 0.02 && hu < 0.98) for (let px = Math.round(mx - rx); px <= Math.round(mx + rx); px++) {
    const dx = (px - mx) / rx; if (Math.abs(dx) > 1) continue; const yy = yw; if (Math.sin(px * 1.1 / s + t * 4) > -0.2) P(px, yy, hex('#f4fbff'));
  }
  if (pez && pez.z >= 0) k_pez(P, pez.x, pez.y, pez.dir, t, s);
  // ── la grava (tapa el pie de la columna), los guijarros y la piedra difusora
  for (let px = ix0; px <= ix1; px++) { const g = gy(px); for (let py = g; py <= iy1; py++) {
    const n = h(px >> (s > 1.5 ? 1 : 0), py >> (s > 1.5 ? 1 : 0), 377), lado = (px - ix0) / (ix1 - ix0);
    let c = n > 0.82 ? hex('#f0e0b8') : n > 0.55 ? hex('#d8c094') : n > 0.25 ? hex('#b89c70') : hex('#8a7252');
    if (py === g) c = hex('#e8d8b0'); if (lado > 0.8) c = mz(c, K, 0.18);
    B[py * 320 + px] = mz(c, AG[3], 0.18);
  } }
  for (const [u, k, cc] of [[0.2, 1.3, '#6a7a8a'], [0.62, 1.1, '#9a6a4a'], [0.33, 0.9, '#c8c0b0'], [0.78, 1.2, '#5a6a5a']]) {
    const gx = Math.round(ix0 + u * (ix1 - ix0)), g0 = gy(gx), r = Math.max(1, k * s);
    for (let j = -r; j <= 0; j++) for (let i = -r * 1.5; i <= r * 1.5; i++) if ((i / (r * 1.5)) ** 2 + (j / r) ** 2 <= 1) set(gx + Math.round(i), g0 + 1 + Math.round(j), mz(hex(cc), j < -r * 0.5 && i < 0 ? hex('#ffffff') : K, j < -r * 0.5 && i < 0 ? 0.3 : (i > r * 0.6 ? 0.3 : 0)));
  }
  // la piedra difusora y las burbujas
  const bx = ix1 - S(4), byS = gy(bx);
  if (o.burbujas !== false) {
    for (let i = -S(1.5); i <= S(1.5); i++) for (let j = -S(1); j <= 0; j++) set(bx + i, byS + j, (i + j) & 1 ? hex('#8a8a96') : hex('#6a6a78'));
    for (let k = 0; k < 7; k++) { const ph = ((t * 0.55 + k / 7) % 1 + 1) % 1, by = byS - 2 - ph * (byS - 2 - yw), bxx = bx + Math.sin(t * 5 + k * 2.1) * 0.9 * s * ph;
      k_burbuja(set, B, Math.round(bxx), Math.round(by), ph > 0.96 ? 0 : (0.6 + ph * 0.7) * s, mz); }
  }
  if (o.glu) { const g = Math.max(0, Math.min(1, o.glu));
    for (let k = 0; k < 9; k++) { const ph = ((t * 0.8 + k / 9) % 1 + 1) % 1; if (h(k, 3, 378) > g) continue; const sx = mx + (h(k, 1, 379) - 0.5) * 2 * rx * 0.9, top = Math.min(my, yw + 4 * s);
      const by = my + ry * 0.5 - ph * Math.max(2, my + ry * 0.5 - yw); if (by < yw + 1) continue; k_burbuja(set, B, Math.round(sx + Math.sin(t * 6 + k) * s * 0.8), Math.round(by), (0.5 + h(k, 2, 380) * 0.8) * s, mz); } }
  // el alga corta de delante, a la derecha
  k_alga(R, ix1 - S(9), gy(ix1 - S(9)), Math.round(8 * s), t + 2.2, s, 0, yw);
  k_alga(R, ix1 - S(11), gy(ix1 - S(11)), Math.round(6 * s), t + 0.7, s, 0, yw);
  // ── la línea del agua en el cristal de delante (ondula) y el menisco
  for (let px = ix0; px <= ix1; px++) { const dy = Math.sin(px * 0.7 / s + t * 3.1) > 0.55 ? -1 : 0; mix(px, yw + dy, hex('#f4fbff'), 0.75); mix(px, yw + 1 + dy, hex('#9ad8ee'), 0.35); }
  mix(ix0, yw - 1, hex('#f4fbff'), 0.7); mix(ix1, yw - 1, hex('#f4fbff'), 0.7);
  // ── el cristal: los filos, dos reflejos en diagonal, la esquina de atrás
  for (let py = iy0; py <= iy1; py++) { mix(ix0, py, hex('#e8fbff'), 0.55); mix(ix1, py, hex('#bfe4f0'), 0.35); mix(ix0 + 1, py, hex('#ffffff'), 0.12); }
  for (const [a0, w, u] of [[0.14, 2.2, 0.22], [0.24, 0.9, 0.16]]) for (let py = iy0; py <= iy1; py++) {
    const cx = ix0 + a0 * (ix1 - ix0) + (iy1 - py) * 0.45; for (let i = 0; i < Math.max(1, w * s); i++) mix(Math.round(cx + i), py, hex('#ffffff'), u * (0.5 + 0.5 * (iy1 - py) / (iy1 - iy0)));
  }
  // ── el marco de laca negra: tapa y base, con su brillo, y las cantoneras de latón
  for (let py = yt; py < iy0; py++) for (let px = x0; px <= x1; px++) set(px, py, py === yt ? hex('#5a5866') : py === iy0 - 1 ? K : hex('#2c2a34'));
  for (let py = iy1 + 1; py <= yb; py++) for (let px = x0; px <= x1; px++) set(px, py, py === iy1 + 1 ? hex('#5a5866') : py === yb ? K : ((px + py) % 7 === 0 ? hex('#3a3844') : hex('#26242e')));
  for (let py = yt; py <= yb; py++) { set(x0, py, K); set(x1, py, K); }
  for (const cxx of [x0, x1 - S(2) + 1]) for (const cyy of [yt, yb - bh + 1]) for (let j = 0; j < Math.min(S(2), cyy === yt ? th : bh); j++) for (let i = 0; i < S(2); i++) set(cxx + i, cyy + j, i === 0 && j === 0 ? hex('#fff0a0') : j === 0 ? hex('#e0b84a') : hex('#a8802a'));
  // la bomba de aire en la mesa, a la derecha (zumba: tiembla un píxel), y su tubo que pasa por encima de la tapa y baja
  // por dentro hasta la piedra difusora
  if (o.burbujas !== false && o.bomba !== false) {
    const zx = (s >= 1.5 && Math.sin(t * 60) > 0) ? 1 : 0, p0 = x1 + S(2) + zx, p1 = x1 + S(8) + zx, p2 = yb - S(4);
    for (let j = 1; j <= S(1); j++) for (let px = p0 - 1; px <= p1 + S(2); px++) mix(px, yb + j, K, 0.35);
    for (let py = p2; py <= yb; py++) for (let px = p0; px <= p1; px++) set(px, py, px === p0 || px === p1 || py === p2 || py === yb ? K : py === p2 + 1 ? hex('#fffaf0') : (py - p2) % 2 === 0 && px > p0 + 1 && px < p1 - S(1) && py < yb - 1 ? hex('#a8a090') : px < p0 + S(2) ? hex('#f0ead8') : hex('#d8d0bc'));
    if (Math.sin(t * 2.3) > -0.6) set(p1 - S(1), yb - S(1), hex('#7aff8a'));
    const tx0 = p0 + S(3), tc = hex('#8aa8a2');
    for (let py = yt - S(1); py < p2; py++) set(tx0, py, tc);
    for (let px = ix1 - S(4); px <= tx0; px++) set(px, yt - S(1), tc);
    set(tx0 - 1, yt - S(1), hex('#d8ece8'));
    for (let py = yt - S(1); py < byS - S(1); py++) mix(ix1 - S(4), py, tc, py < iy0 ? 1 : 0.6);
  }
  // un brillo que corre por la tapa
  const bri = Math.round(x0 + ((t * 9 * s) % ((x1 - x0) * 3)));
  if (bri < x1 - 2) for (let i = 0; i < S(3); i++) set(bri + i, yt, hex('#a8a6b8'));
  return { x0, y0: yt, x1, y1: yb, agua: yw, templo: [tx, ty - fr], maqueta: [mx, my], pez: pez ? [pez.x, pez.y] : null, grava: gy(Math.round(x)) };
}
// c_gagAF(R, x, y, t, o): los objetos de los gags, dibujados con su luz (de la izquierda), su filo oscuro y su sombra;
// o.escala (1 = el tamaño de la mano de un chibi; 2–3 sobre la mesa de cerca del estudio); o.dir (1 a la derecha, −1 a
// la izquierda) hacia dónde mira. Salvo donde se dice, (x, y) es el centro de la base, donde apoya. o.tipo:
//   'pluma': EL TINTERO de barro vidriado con la tinta que brilla y el CÁLAMO de caña (nudos y punta tallada) metido en
//     él; o.suelta true: solo el cálamo, cogido por (x, y) (la mano), con la punta hacia abajo y hacia o.dir. o.rota 0–1:
//     se le rompe la punta: el trocito sale girando por el aire, salta una gota de tinta y queda la caña astillada (el
//     gag 1). o.moja 0–1: la punta brilla de tinta fresca.
//   'iman': UN IMÁN de herradura rojo con las puntas de plata; (x, y) es el centro de la curva (donde se coge) y las
//     puntas miran a o.dir. o.pega 0–1: tiembla, salen chispitas y arcos de campo que laten entre las puntas (el gag 2).
//   'cinta': UNA CINTA DE MEDIR de tela del siglo XVII: el carrete de cuero con aro de latón y la manivela que gira
//     (o.gira, vueltas por segundo; por omisión 0,6), y la cinta crema con rayas de medida (sin cifras) tendida por el
//     suelo hacia o.dir hasta o.largo px (por omisión 30), con su remate de latón; con o.ondea la cinta se riza.
//   'despertador': UN DESPERTADOR de dos campanas (caja roja, esfera blanca con las horas en puntos, agujas, patas,
//     asa); o.suena 0–1: el martillo bate entre las campanas, salta, tiembla y echa ondas a los lados (el gag 5).
//   'brujula': UNA BRÚJULA de latón (caja con anilla, esfera crema con la rosa de los vientos en rombos, aguja roja y
//     blanca); o.gira (vueltas por segundo de la aguja; 0 quieta, mirando al norte con un leve temblor); o.sale 0–1: sale
//     volando en arco hacia o.hacia [dx, dy] (por omisión [o.dir·90, −110]) dando vueltas, con rayas de movimiento (el
//     gag 6). Con o.enMano, (x, y) es el centro de la caja (para ponerla en la mano de un chibi).
//   'cebolla': MEDIA CEBOLLA con el corte arriba, de tres cuartos: los anillos concéntricos blancos y lilas (como el Ojo
//     del Sahara), la piel morada con sus vetas, las raíces y la punta seca; sobre una tablita de madera (o.tabla false
//     la quita) con dos aros sueltos al lado.
// Devuelve { x, y } del punto que importa (la punta de la pluma, las puntas del imán, el extremo de la cinta, el
// martillo, el centro de la brújula, el centro de los anillos).
export function c_gagAF(R, x, y, t, o = {}) {
  const s = o.escala ?? 1, d = o.dir ?? 1, X = Math.round(x), Y = Math.round(y);
  switch (o.tipo) {
    case 'pluma': return k_gagPluma(R, X, Y, t, o, s, d);
    case 'iman': return k_gagIman(R, X, Y, t, o, s, d);
    case 'cinta': return k_gagCinta(R, X, Y, t, o, s, d);
    case 'despertador': return k_gagDespertador(R, X, Y, t, o, s, d);
    case 'brujula': return k_gagBrujula(R, X, Y, t, o, s, d);
    case 'cebolla': return k_gagCebolla(R, X, Y, t, o, s, d);
    default: return k_gagDespertador(R, X, Y, t, o, s, d);
  }
}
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

// la trama ordenada 4 × 4 (umbral 0–1) y una rampa de colores tramada: u 0–1 elige entre los colores de cols
const A_B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

const a_b4 = (x, y) => (A_B4[(y & 3) * 4 + (x & 3)] + 0.5) / 16;

const a_rampa = (cols, u, x, y) => { const f = Math.max(0, Math.min(0.9999, u)) * (cols.length - 1), i = Math.floor(f); return (f - i) > a_b4(x, y) ? cols[Math.min(cols.length - 1, i + 1)] : cols[i]; };

const a_mez = u_mezcla;

const a_cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

const a_hx = (l) => l.map(hex);

// un fondo fijo por lienzo y clave: se pinta una vez (dibuja(B, meta)) y luego se copia entero en cada fotograma;
// devuelve su meta (máscaras, ventanas, estrellas) para lo que se anima encima
const A_CACHE = new WeakMap();

function a_fijo(R, clave, dibuja) {
  let m = A_CACHE.get(R); if (!m) A_CACHE.set(R, (m = {}));
  if (!m[clave]) { const b = R.nuevo(), prev = R.usar(b), meta = {}; dibuja(R.buf, meta); R.usar(prev); m[clave] = { b, meta }; }
  R.copiar(m[clave].b); return m[clave].meta;
}

// el viñeteado dorado de leyenda: una lista fija de píxeles del borde con su nivel (tramado) y, en cada fotograma, la
// mezcla hacia un oro que se oscurece en las esquinas, más unas motas de oro que flotan por el borde
let A_VIN = null;

function a_vineta(R, t) {
  if (!A_VIN) {
    const idx = [], lv = [];
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
      const e = ((x - 160) / 166) ** 2 + ((y - 92) / 98) ** 2, s = a_cl((e - 0.6) / 0.75), l = Math.floor(s * 8 + a_b4(x, y) - 0.5);
      if (l > 0) { idx.push(y * 320 + x); lv.push(Math.min(7, l)); }
    }
    const oro = hex('#e8b450'), osc = hex('#2a1806');
    A_VIN = { idx: Uint32Array.from(idx), lv: Uint8Array.from(lv), col: [...Array(8)].map((_, l) => a_mez(oro, osc, a_cl((l - 2) / 6) * 0.85)), amt: [...Array(8)].map((_, l) => 0.1 + l * 0.075) };
  }
  const B = R.buf, { idx, lv, col, amt } = A_VIN;
  for (let k = 0; k < idx.length; k++) { const i = idx[k], l = lv[k]; B[i] = a_mez(B[i], col[l], amt[l]); }
  // las motas de oro: suben despacio por los lados y abajo, titilan; nunca en la zona de Atom ni en la barra
  for (let k = 0; k < 14; k++) {
    const lado = k % 3, f = ((h(k, 1, 77) + t * (0.03 + h(k, 2, 77) * 0.03)) % 1);
    let x, y; if (lado === 0) { x = 4 + h(k, 3, 77) * 22; y = 176 - f * 150; } else if (lado === 1) { x = 316 - h(k, 3, 77) * 22; y = 176 - f * 120; } else { x = 30 + f * 260; y = 176 - h(k, 3, 77) * 10 - Math.sin(t + k) * 2; }
    x = Math.round(x + Math.sin(t * 0.8 + k) * 2); y = Math.round(y);
    if ((x >= 270 && y <= 48) || (y <= 22 && x >= 16 && x <= 174)) continue;
    const tw = Math.sin(t * 3 + k * 1.7);
    if (tw > -0.3) { R.pset(x, y, tw > 0.6 ? hex('#fff4c0') : hex('#f0c860')); if (tw > 0.85) { R.pset(x - 1, y, hex('#c89a40')); R.pset(x + 1, y, hex('#c89a40')); R.pset(x, y - 1, hex('#c89a40')); R.pset(x, y + 1, hex('#c89a40')); } }
  }
}

// la geometría: los anillos son elipses de centro (160, 108) aplastadas por A_K; radios en «unidades de anillo»
const A_CX = 160, A_CY = 108, A_K = 0.42, A_HOR = 46, A_SOL = [92, 36];

const A_ANI = [24, 32, 48, 58, 78, 90];   // isla | agua 1 | tierra 1 | agua 2 | tierra 2 | agua 3 | ciudad de fuera

const a_rr = (x, y) => Math.hypot(x - A_CX, (y - A_CY) / A_K);

const a_zona = (rr) => { let i = 0; while (i < 6 && rr >= A_ANI[i]) i++; return i; };

const a_ax = (rr, a) => A_CX + rr * Math.cos(a), a_ay = (rr, a) => A_CY + rr * A_K * Math.sin(a);

// la costa de la isla grande (q < 1, tierra) y el canal recto de la bocana (media anchura por fila)
const a_costa = (x, y) => { const dx = (x - 160) / 172, dy = (y - 113) / 58, a = Math.atan2(dy, dx); return Math.hypot(dx, dy) / (1 + 0.035 * Math.sin(a * 5 + 1) + 0.02 * Math.sin(a * 13 + 2)); };

const a_canalW = (y) => 3.5 + (y - 146) * 0.2;

// las montañas del norte, a la izquierda (k 0 la cadena cercana, k 1 la lejana): la y de la cresta
const a_monte = (x, k) => k === 0 ? 57 - a_cl((168 - x) / 70) * (13 + 8 * Math.sin(x * 0.055 + 0.4) + 4 * Math.sin(x * 0.15 + 1.3) + 2 * h(x >> 1, 0, 11))
  : 56 - a_cl((205 - x) / 70) * (17 + 7 * Math.sin(x * 0.04 + 2.2) + 3 * Math.sin(x * 0.11));

// el mirador de primer plano: la línea del pretil (los pies, por debajo)
const a_mirY = (x) => x <= 96 ? 150 + x * 0.13 : 162.5 + (x - 96) * 0.75;

const AP = {
  cielo: a_hx(['#2e2458', '#47306c', '#68387a', '#904680', '#b8507a', '#d8606a', '#ec7a5e', '#f89a5e', '#ffbe6e', '#ffd88a']),
  cieloN: a_hx(['#070a1e', '#0b1028', '#101834', '#162042', '#1e2a52', '#28365e']),
  mar: a_hx(['#ffc880', '#f09a70', '#c87078', '#8a5a80', '#5a4a7a', '#3e3e70', '#2e3462']),
  agua: a_hx(['#f0b088', '#b890a0', '#7a80a8', '#56689a', '#405890']),
  monteL: a_hx(['#a8708e', '#8a5a86', '#76507c']), monteC: a_hx(['#7a4a72', '#5a3a66', '#463058', '#382848']),
  pasto: a_hx(['#8a9a42', '#6e8a3a', '#587432', '#465e2a']), calle: a_hx(['#e8cca8', '#d4b494', '#b89a86']),
  campo: a_hx(['#d8b060', '#b89448', '#7a9a40', '#5e7e34', '#8aa24a']), arena: a_hx(['#f8d8a0', '#e8c088', '#c8a078']),
  muroB: a_hx(['#ffd08a', '#e0a85a', '#a8743a', '#6a4422']), muroE: a_hx(['#f4f6fa', '#d0d4dc', '#9a9eaa', '#5e6270']),
  muroO: a_hx(['#ffd0a0', '#ff8a4a', '#d8603a', '#9a3a22', '#5a2016']),
  casa: a_hx(['#fff0dc', '#ecd2b8', '#c8a8a0', '#9a7a84']), casaR: a_hx(['#e08a68', '#c8664a', '#94463a']), casaN: a_hx(['#8a7a80', '#6a5a66', '#4a3e4a']),
  teja: a_hx(['#f09070', '#c8604a', '#8e3e34']), arbol: a_hx(['#a8b048', '#6e8a36', '#4a6a2e', '#2e4626']),
  nube: a_hx(['#ffd8a0', '#f8a878', '#d87a80', '#9a5482', '#6a3a6e']), nubeN: a_hx(['#8a94b8', '#56607e', '#3a4468', '#262e4c', '#1a2040']),
  piedra: a_hx(['#f8e8d0', '#e0c8a8', '#b8a090', '#8a7478']), madera: a_hx(['#d8a060', '#a87040', '#7a4a2a', '#4a2a1a']),
  vela: a_hx(['#fff0d0', '#f0d8b0', '#c8a890']), espuma: a_hx(['#ffffff', '#e8f0f8', '#b8d0e0']),
  ola: a_hx(['#0c2440', '#123656', '#184a6c', '#226080', '#3a8a90', '#62aca0']), noche: hex('#0a1230'), luz: a_hx(['#fff4b0', '#ffd070', '#ff9a3a']),
};

function a_anillos(R, t, o) {
  const noche = o.hora === 'noche', mir = o.mirador ?? true, ola = a_cl(o.ola ?? 0);
  const meta = a_fijo(R, 'anillos:' + (noche ? 'n' : 'a') + (mir ? 'm' : ''), (B, m) => a_anillosFijo(R, B, m, noche, mir));
  const { pset } = R, tipo = meta.tipo;
  // ── el cielo: nubes de tres tonos a tres velocidades (o estrellas que titilan) y las gaviotas
  if (noche) for (const [x, y, f] of meta.estrellas) { const s = Math.sin(t * (1.5 + f) + f * 9); if (s > 0.2) pset(x, y, s > 0.8 ? hex('#ffffff') : hex('#9aa8d8')); }
  a_nubes(R, t, tipo, noche ? AP.nubeN : AP.nube, [[20, 36, 1.2, 0.7], [170, 33, 1.0, 0.6], [250, 39, 1.4, 0.55], [60, 26, 2.6, 0.9], [210, 24, 2.2, 1.0], [120, 18, 4.2, 1.2], [300, 20, 3.8, 1.1]]);
  for (let k = 0; k < 4; k++) { const x = Math.round(150 + 70 * Math.cos(t * 0.22 + k * 1.6)), y = Math.round(58 + 6 * Math.sin(t * 0.31 + k * 2.1) + k * 3), b = Math.floor(t * 5 + k) % 3 === 0 ? 1 : 0, c = noche ? hex('#c8d0e0') : hex('#3a2a40');
    for (let i = -2; i <= 2; i++) pset(x + i, y - (Math.abs(i) === 2 ? 1 - b : Math.abs(i) === 1 ? b : 0), c); }
  // ── el mar: el camino del sol (o de la luna) que centellea; brillos en los anillos y el canal
  const [sx] = noche ? [70] : A_SOL;
  for (let y = A_HOR; y < 180; y++) { const an = 2 + (y - A_HOR) * 0.5; for (let x = Math.round(sx - an); x <= sx + an; x++) { const i = y * 320 + x; if (x < 0 || x > 319 || tipo[i] !== 1) continue; if (h(x >> 1, y, Math.floor(t * 4 + h(x, y, 3) * 4)) < 0.18) pset(x, y, noche ? hex('#c8d8f0') : (y < 70 ? hex('#fff4c0') : hex('#ffd890'))); } }
  for (let k = 0; k < 70; k++) { const x = Math.floor(h(k, 5, 31) * 320), y = Math.floor(A_HOR + h(k, 6, 31) * 134), i = y * 320 + x; if (tipo[i] === 2 && Math.sin(t * 3 + k * 2.3) > 0.55) { pset(x, y, noche ? hex('#a8b8e0') : hex('#ffe8c0')); if (tipo[i + 1] === 2) pset(x + 1, y, noche ? hex('#5a6890') : hex('#e0b090')); } }
  // ── las ventanas encendidas (al atardecer, una de cada cinco; de noche, casi todas, y las antorchas de las murallas)
  for (const [x, y, f] of meta.ventanas) { if (f > (noche ? 0.92 : 0.22)) continue; const fl = Math.sin(t * (2 + f * 3) + f * 40) > -0.85; if (fl) pset(x, y, f < 0.1 ? AP.luz[0] : AP.luz[1]); }
  if (noche) for (const [x, y, f] of meta.antorchas) { const fl = Math.sin(t * 9 + f * 30) * 0.5 + Math.sin(t * 13 + f * 11) * 0.5; pset(x, y, fl > 0 ? AP.luz[0] : AP.luz[2]); pset(x, y - 1, fl > 0.3 ? AP.luz[1] : AP.luz[2]); }
  // ── el humo de algunos hogares de la ciudad, que sube y se dobla con el viento
  for (const [x0, y0, f] of meta.humos) for (let j = 0; j < 7; j++) { const yy = y0 - j, xx = Math.round(x0 + Math.sin(t * 1.3 + f * 7 + j * 0.5) * 0.6 + j * 0.45); if (((j + Math.floor(t * 4 + f * 10)) % 4) !== 0) pset(xx, yy, a_mez(R.pget(xx, yy), noche ? hex('#5a6080') : hex('#e8c8c8'), 0.55 - j * 0.06)); }
  // ── el hipódromo del anillo grande: jinetes que dan la vuelta
  for (let k = 0; k < 5; k++) { const a = t * 0.16 * (1 + k * 0.08) + k * 1.25, x = Math.round(a_ax(68, a)), y = Math.round(a_ay(68, a)); if (Math.abs(x - A_CX) < 5) continue; const pa = Math.floor(t * 8 + k) % 2;
    pset(x, y, hex('#5a3420')); pset(x + 1, y, hex('#7a4a2a')); pset(x - 1, y + pa - 1 + 1, hex('#3a2016')); pset(x, y - 1, [hex('#c03a2a'), hex('#2a5aa8'), hex('#f0e0c0'), hex('#e8b830'), hex('#3a8a4a')][k]); }
  // ── el destello que recorre las murallas de bronce y de estaño, y chispas sueltas
  for (const [R0, off, v] of [[78, 0.4, 0.55], [48, 2.8, -0.7]]) { const ag = off + t * v; for (let d = -3; d <= 3; d++) { const a = ag + d * 0.012, x = Math.round(a_ax(R0 - 0.8, a)), y = Math.round(a_ay(R0 - 0.8, a)); pset(x, y, Math.abs(d) < 2 ? hex('#ffffff') : R0 === 78 ? AP.muroB[0] : AP.muroE[0]); }
    for (let k = 0; k < 16; k++) if (h(k, Math.floor(t * 5 + k), R0) < 0.2) { const a = k / 16 * Math.PI * 2 + 0.1, x = Math.round(a_ax(R0 - 0.8, a)), y = Math.round(a_ay(R0 - 0.8, a)); pset(x, y, hex('#fffbe8')); } }
  // ── los barcos de los anillos (los de la mitad de atrás, antes de la isla), los puentes de atrás y la isla con el templo
  const barcos = [[84, 0.3, 0.05], [84, 2.2, 0.04], [84, 3.9, -0.045], [84, 5.2, -0.035], [84, 1.2, -0.03], [53, 1.0, 0.06], [53, 4.0, -0.05], [28, 2.5, 0.07]];
  const pinta = (atras) => { for (const [rr, a0, w] of barcos) { const a = a0 + t * w, x = Math.round(a_ax(rr, a)), y = Math.round(a_ay(rr, a)); if ((y < A_CY) !== atras || Math.abs(x - A_CX) < 9) continue; a_barco(R, x, y, -Math.sin(a) * w > 0 ? 1 : -1, rr < 40 || y < 90 ? 0 : 1, t, noche); } };
  pinta(true);
  for (const [r0, r1] of [[24, 32], [48, 58], [78, 90]]) a_puente(R, t, a_ay(r1, -Math.PI / 2), a_ay(r0, -Math.PI / 2), noche);
  a_isla(R, t, noche);
  pinta(false);
  for (const [r0, r1] of [[24, 32], [48, 58], [78, 90]]) a_puente(R, t, a_ay(r0, Math.PI / 2), a_ay(r1, Math.PI / 2), noche);
  // ── los barcos del canal (uno entra y otro sale) y los veleros del mar
  for (let k = 0; k < 2; k++) { const f = ((t * 2.2 + k * 17) % 34) / 34, y = Math.round(k ? 147 + f * 33 : 180 - f * 33), x = A_CX + (k ? 1 : -1); a_barcoF(R, x, y, y < 158 ? 0 : 1, t, noche, k ? 1 : -1); }
  for (const [x0, y, v, s] of [[30, 50, 2.0, 0], [260, 52, -1.6, 0], [210, 176, -1.2, 1], [290, 168, 0.8, 1]]) { const x = Math.round(((x0 + t * v) % 340 + 340) % 340 - 10), i = y * 320 + x; if (x < 2 || x > 317 || tipo[i] !== 1 || tipo[i + 4] !== 1 || tipo[i - 4] !== 1) continue; a_barco(R, x, y, v > 0 ? 1 : -1, s, t, noche); }
  // ── la ola, y el ciprés del mirador (delante de todo lo de abajo)
  let frente = null; if (ola > 0) frente = a_ola(R, t, ola, tipo, noche);
  if (mir) a_cipres(R, t, 7, 161, 50, noche);
  return { suelo: mir ? 172 : 180, libre: mir ? [24, 92] : [20, 300], templo: [160, 88], centro: [A_CX, A_CY], sol: noche ? null : A_SOL, luna: noche ? [70, 26] : null, horizonte: A_HOR, canal: A_CX, mirador: mir ? { suelo: 172, x: [24, 92], pretil: [0, 98] } : null, ola: frente };
}

// lo fijo de la vista general: cielo, montañas, mar, isla con sus anillos, murallas, casas, muelles, campos y mirador
function a_anillosFijo(R, B, meta, noche, mir) {
  const tipo = new Uint8Array(320 * 180); meta.tipo = tipo; meta.ventanas = []; meta.antorchas = []; meta.humos = []; meta.estrellas = [];
  const [sx, sy] = A_SOL;
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const i = y * 320 + x, mN = a_monte(x, 0), mF = a_monte(x, 1), q = a_costa(x, y), rr = a_rr(x, y), z = a_zona(rr);
    let c, tp = 3;
    if (y < A_HOR && y < mN && y < mF) {   // el cielo tramado, más claro hacia el sol
      tp = 0; const u = noche ? y / A_HOR : y / A_HOR + 0.3 * a_cl(1 - Math.hypot(x - sx, (y - sy) * 1.8) / 110);
      c = a_rampa(noche ? AP.cieloN : AP.cielo, u, x, y);
    } else if (y < A_HOR && (y >= mN || y >= mF) && x < 210) {   // las montañas
      tp = 4;
      if (y >= mN) { const d = y - mN, lado = a_monte(x + 1, 0) - a_monte(x - 1, 0); c = d < 1 ? AP.monteL[0] : a_rampa(AP.monteC, a_cl(0.15 + d / 26 + (lado > 0 ? 0.25 : -0.1) + (h(x, y >> 1, 12) - 0.5) * 0.25), x, y);
        if (d > 6 && h(x >> 1, y, 13) < 0.25) c = AP.monteC[3]; if (d > 1 && d < 4 && lado < 0 && h(x, y, 14) < 0.4) c = hex('#c87a7a'); }
      else { const d = y - mF; c = d < 1 ? hex('#e89a80') : a_rampa(AP.monteL, a_cl(d / 20 + (h(x, y >> 1, 15) - 0.5) * 0.2), x, y); }
    } else if (q >= 1) {   // el mar abierto: tramado del horizonte encendido al azul, con ondas
      tp = 1; const u = Math.pow((y - A_HOR) / 134, 0.55); c = a_rampa(AP.mar, u, x, y);
      if (h(x >> 2, y, 5) < 0.1) c = AP.mar[Math.max(0, Math.round(u * 6) - 1)]; else if (h(x >> 2, y, 6) < 0.07) c = AP.mar[Math.min(6, Math.round(u * 6) + 1)];
      if (q < 1.025 && h(x >> 1, y, 16) < 0.6) c = q < 1.012 ? AP.espuma[0] : AP.espuma[2];   // la espuma de la orilla
      if (Math.abs(x - sx) < 1 + (y - A_HOR) * 0.4 && h(x >> 1, y, 17) < 0.3 && !noche) c = hex('#ffd890');
    } else if (q >= 0.968 && !(y > 140 && Math.abs(x - A_CX) <= a_canalW(y))) {   // la playa
      c = a_rampa(AP.arena, (q - 0.968) / 0.032 + (h(x, y, 18) - 0.5) * 0.3, x, y);
    } else if (y > 140 && z >= 5 && Math.abs(x - A_CX) <= a_canalW(y) + 1.2) {   // el canal de la bocana y sus muelles
      if (Math.abs(x - A_CX) > a_canalW(y)) c = x < A_CX ? AP.piedra[1] : AP.piedra[2]; else { tp = 2; c = a_rampa(AP.agua, 0.3 + (y - 140) / 70, x, y); if (h(x, y >> 1, 19) < 0.12) c = AP.agua[1]; }
    } else if (z === 1 || z === 3 || z === 5) {   // el agua de los anillos: más oscura junto a la orilla de fuera (la sombra del muro)
      tp = 2; const r0 = A_ANI[z - 1], r1 = A_ANI[z], rel = (rr - r0) / (r1 - r0), u = 0.25 + (y - 60) / 120 + (y < A_CY ? (1 - rel) : rel) * 0.35;
      c = a_rampa(AP.agua, u, x, y); if (h(x >> 1, y, 21) < 0.09) c = AP.agua[Math.max(0, Math.round(u * 4) - 2)];
    } else if (z === 6) {   // la ciudad de fuera: calles junto al agua, campos y olivares hacia la costa
      if (rr < 116 && q < 0.95) { c = a_rampa(AP.calle, 0.35 + (h(x, y, 22) - 0.5) * 0.4 + (rr % 11 < 1.6 ? -0.3 : 0), x, y); }
      else { const cx = Math.floor((x + y * 0.9) / 15), cy = Math.floor(y / 6), k = h(cx, cy, 23), borde = (x + y * 0.9) % 15 < 1 || y % 6 === 0;
        c = borde ? AP.pasto[3] : k < 0.25 ? ((x + y) % 4 === 0 ? AP.arbol[2] : AP.pasto[1]) : k < 0.5 ? (((x + Math.floor(y * 0.9)) % 3 === 0) ? AP.campo[1] : AP.campo[0]) : k < 0.78 ? ((x % 3 === 0) ? AP.campo[3] : AP.campo[2]) : a_rampa(AP.pasto, 0.3 + h(x, y, 24) * 0.4, x, y); }
    } else {   // los anillos de tierra (y la isla, que se pinta encima en cada fotograma): jardines y paseos
      c = a_rampa(AP.pasto, 0.25 + (h(x >> 1, y, 25) - 0.5) * 0.5 + (y - 80) / 200, x, y);
      if (z === 4 && rr >= 64.5 && rr < 71.5) c = rr < 65.3 || rr >= 70.7 ? AP.piedra[2] : a_rampa(AP.arena, 0.4 + h(x, y, 26) * 0.4, x, y);   // el hipódromo
      if ((z === 2 || z === 4) && Math.abs(rr - (z === 2 ? 40 : 61.5)) < 0.9) c = AP.calle[1];   // el paseo de cada anillo
    }
    if ((z === 2 || z === 4 || (z === 6 && y < A_CY && q < 0.968)) && Math.abs(x - A_CX) <= 2.4 && tp === 3 && y > A_HOR) c = Math.abs(x - A_CX) > 1.8 ? AP.calle[2] : AP.calle[0];   // el camino del eje
    B[i] = c; tipo[i] = tp;
  }
  // el sol con su halo (detrás de las montañas) o la luna, y las estrellas
  if (!noche) { const prev = R.usar(B); R.halo(sx, sy, 30, a_hx(['#ffb070', '#ffc880', '#ffe0a0', '#fff0c8']), 1.0); R.usar(prev); }
  for (let y = sy - 9; y <= sy + 9; y++) for (let x = sx - 9; x <= sx + 9; x++) { const i = y * 320 + x, d = Math.hypot(x - sx, y - sy); if (noche || tipo[i] !== 0) continue; if (d < 7.5) B[i] = d < 6.5 ? hex('#fffbe0') : hex('#ffe8a0'); else if (d < 9 && h(x, y, 27) < 0.5) B[i] = hex('#ffd890'); }
  if (noche) { for (let y = 18; y <= 34; y++) for (let x = 62; x <= 78; x++) { const d = Math.hypot(x - 70, y - 26); if (d < 7.5) B[y * 320 + x] = d > 6.5 ? hex('#c8d0e0') : (h(x >> 1, y >> 1, 28) < 0.2 ? hex('#c8ccd8') : hex('#eef0f6')); else if (d < 12 && tipo[y * 320 + x] === 0 && a_b4(x, y) < (12 - d) / 10) B[y * 320 + x] = hex('#2a3a62'); }
    for (let k = 0; k < 90; k++) { const x = Math.floor(h(k, 1, 29) * 320), y = Math.floor(h(k, 2, 29) * 44); if (tipo[y * 320 + x] === 0 && Math.hypot(x - 70, y - 26) > 13 && !(x >= 274 && y <= 46)) meta.estrellas.push([x, y, h(k, 3, 29)]); } }
  const P = (x, y, c, tp) => { x = Math.round(x); y = Math.round(y); if (x < 0 || x > 319 || y < 0 || y > 179) return; B[y * 320 + x] = c; if (tp != null) tipo[y * 320 + x] = tp; };
  const G = (x, y) => B[Math.round(y) * 320 + Math.round(x)];
  // las murallas de estaño (anillo de tierra interior) y de bronce (exterior): el adarve que brilla y la cara que da a
  // la vista, con las juntas de las planchas
  for (const [R0, col] of [[48, AP.muroE], [78, AP.muroB]]) {
    for (let y = A_HOR; y < 180; y++) for (let x = 0; x < 320; x++) {
      const rr = a_rr(x, y), top = rr >= R0 - 1.7 && rr < R0;
      if (top) { P(x, y, x < A_CX - 20 ? col[0] : col[1]); continue; }
      const t1 = a_rr(x, y - 1), t2 = a_rr(x, y - 2);
      if ((t1 >= R0 - 1.7 && t1 < R0) || (t2 >= R0 - 1.7 && t2 < R0)) P(x, y, (x % 4 === 0) ? col[3] : (x < A_CX - 30 ? col[1] : col[2]), 3);
    }
    // las torres (con su sombra) y las puertas del eje
    for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2 + 0.11; if (Math.abs(Math.cos(a)) < 0.12) continue; const x = Math.round(a_ax(R0, a)), y = Math.round(a_ay(R0, a)), w = y > A_CY ? 2 : 1;
      for (let j = 0; j <= 3; j++) for (let i = -w; i <= w; i++) P(x + i, y - j, j === 3 ? col[0] : i === w ? col[3] : i < 0 ? col[1] : col[2]); P(x + w + 1, y, a_mez(G(x + w + 1, y), hex('#1a1030'), 0.4)); meta.antorchas.push([x, y - 4, h(k, R0, 30)]); }
    for (const s of [-1, 1]) { const y = Math.round(a_ay(R0, s * Math.PI / 2)); for (const dx of [-4, 3]) for (let j = 0; j <= 4; j++) for (let i = 0; i <= 1; i++) P(A_CX + dx + i, y - j, j === 4 ? col[0] : i ? col[2] : col[1]); }
  }
  // el muelle de piedra de la ciudad de fuera, a la orilla del tercer anillo de agua
  for (let y = A_HOR; y < 180; y++) for (let x = 0; x < 320; x++) { const rr = a_rr(x, y); if (rr >= 90 && rr < 91.6 && tipo[y * 320 + x] === 3 && Math.abs(x - A_CX) > 4) P(x, y, y > A_CY ? AP.piedra[1] : AP.piedra[0]); }
  // las casas y los árboles: por filas, de lejos a cerca, con su sombra a la derecha
  for (let y = 56; y < 178; y += 3) for (let x = 2 + ((y / 3) % 2) * 2; x < 318; x += 4) {
    const jx = Math.round(x + (h(x, y, 40) - 0.5) * 2), q = a_costa(jx, y), rr = a_rr(jx, y), z = a_zona(rr), i = y * 320 + jx;
    if (tipo[i] !== 3 || Math.abs(jx - A_CX) < 5 || q > 0.955) continue;
    if (mir && y >= a_mirY(jx) - 8) continue;
    let zonaCasas = false, p = 0.85;
    if (z === 6) { if (rr < 116 && rr % 11 > 2.2) zonaCasas = true; else if (rr >= 116) { p = 0.07; zonaCasas = true; } }
    else if (z === 2 && rr > 34 && rr < 45.5 && Math.abs(rr - 40) > 1.6) { zonaCasas = true; p = 0.6; }
    else if (z === 4 && rr > 59.5 && rr < 75.5 && (rr < 63.5 || rr > 72.5)) { zonaCasas = true; p = 0.7; }
    if (!zonaCasas) continue;
    const r = h(jx, y, 41); if (r > p) continue;
    const s = y < 80 ? 0 : y < 132 ? 1 : 2;
    if (r < p * (z === 6 ? 0.16 : 0.32)) {   // un árbol (pino, olivo o ciprés)
      const k = h(jx, y, 42) < 0.3; if (k) { for (let j = 0; j < 4 + s; j++) { P(jx, y - j, j === 0 ? AP.arbol[3] : AP.arbol[j > 2 ? 2 : 3]); P(jx - 1, y - j - 1, AP.arbol[2]); } P(jx + 1, y, a_mez(G(jx + 1, y), hex('#1a1030'), 0.4)); continue; }
      const rd = 1 + (s > 0 ? 1 : 0); for (let j = -rd; j <= rd; j++) for (let ii = -rd; ii <= rd; ii++) if (ii * ii + j * j <= rd * rd + 1) P(jx + ii, y - rd + j, j < 0 && ii <= 0 ? AP.arbol[1] : j > 0 || ii > 0 ? AP.arbol[3] : AP.arbol[2]);
      P(jx - 1, y - rd - 1, AP.arbol[0]); P(jx + rd + 1, y, a_mez(G(jx + rd + 1, y), hex('#1a1030'), 0.45)); continue;
    }
    const w = s === 0 ? 3 : s === 1 ? 4 : 5, hw = s === 0 ? 1 : 2, kind = h(jx, y, 43), pared = kind < 0.62 ? AP.casa : kind < 0.82 ? AP.casaR : AP.casaN, plana = h(jx, y, 44) < 0.35;
    const x0 = jx - (w >> 1);
    for (let j = 0; j < hw; j++) for (let ii = 0; ii < w; ii++) P(x0 + ii, y - j, ii === w - 1 ? pared[3] : ii === 0 ? pared[0] : pared[1]);
    for (let ii = 1; ii <= w; ii++) P(x0 + ii, y + 1, a_mez(G(x0 + ii, y + 1), hex('#1a1030'), 0.35)); for (let j = 0; j < hw; j++) P(x0 + w, y - j, a_mez(G(x0 + w, y - j), hex('#1a1030'), 0.4));
    const yt = y - hw;
    if (plana) { for (let ii = 0; ii < w; ii++) { P(x0 + ii, yt, ii === w - 1 ? AP.casa[2] : AP.casa[0]); if (s > 0) P(x0 + ii, yt - 1, ii === w - 1 ? AP.casa[2] : AP.casa[1]); } }
    else { for (let ii = 0; ii < w; ii++) { P(x0 + ii, yt, ii === w - 1 ? AP.teja[2] : AP.teja[1]); if (s > 0) P(x0 + ii, yt - 1, ii < 2 ? AP.teja[0] : AP.teja[1]); } }
    if (s > 0) { meta.ventanas.push([x0 + 1 + (h(jx, y, 45) < 0.5 ? 1 : 0), y - 1, h(jx, y, 46)]); if (w > 4) meta.ventanas.push([x0 + 3, y - 1, h(jx, y, 47)]); P(x0 + 1 + (h(jx, y, 45) < 0.5 ? 1 : 0), y - 1, pared === AP.casaN ? hex('#2a2030') : hex('#7a5a5a')); }
    if (h(jx, y, 48) < 0.025 && meta.humos.length < 7) meta.humos.push([jx, yt - 2, h(jx, y, 49)]);
  }
  // los barcos atracados en los muelles del tercer anillo y fondeados ante la bocana
  for (let k = 0; k < 18; k++) { const a = k / 18 * Math.PI * 2 + 0.17; if (Math.abs(Math.cos(a)) < 0.14) continue; const x = Math.round(a_ax(87.6, a)), y = Math.round(a_ay(87.6, a)), prev = R.usar(B); a_barco(R, x, y, Math.sin(a) > 0 ? (Math.cos(a) > 0 ? -1 : 1) : 1, y < 90 ? 0 : 1, 0, false, true); R.usar(prev); }
  // los dos espigones de la bocana
  for (const s of [-1, 1]) for (let j = 0; j < 9; j++) { const y = 171 + j, x0 = A_CX + s * (a_canalW(y) + 1); for (let ii = 0; ii < 3; ii++) P(x0 + s * ii, y, ii === 0 ? AP.piedra[0] : AP.piedra[2], 3); }
  // la noche: todo lo de abajo se apaga hacia el azul (las luces se encienden en cada fotograma)
  if (noche) for (let i = A_HOR * 320; i < 320 * 180; i++) if (tipo[i] !== 0) B[i] = a_mez(B[i], AP.noche, 0.64);
  // el mirador del primer plano: la terraza de losas, el pretil con balaustres y la ladera de roca de la derecha
  if (mir) a_miradorFijo(R, B, tipo, noche);
}

// las nubes del atardecer (o de la noche): cada una, cuatro elipses; tres tonos por altura (la panza encendida por el
// sol bajo, el centro rosa, la cima violeta) y un borde tramado; L = [[x0, y, velocidad, escala]]. Solo donde hay cielo.
function a_nubes(R, t, tipo, pal, L) {
  const B = R.buf;
  for (let k = 0; k < L.length; k++) {
    const [x0, cy, v, s] = L[k], W = 360 + 60 * s, cx = ((x0 + t * v) % W + W) % W - 30 * s, el = [];
    for (let e = 0; e < 4; e++) el.push([cx + (h(k, e, 50) - 0.5) * 26 * s, cy + (h(k, e, 51) - 0.6) * 4 * s, (7 + h(k, e, 52) * 8) * s, (2 + h(k, e, 53) * 1.6) * s]);
    const x0b = Math.floor(cx - 26 * s), x1b = Math.ceil(cx + 26 * s), y0b = Math.floor(cy - 6 * s), y1b = Math.ceil(cy + 4 * s);
    for (let y = Math.max(0, y0b); y <= Math.min(A_HOR - 1, y1b); y++) for (let x = Math.max(0, x0b); x <= Math.min(319, x1b); x++) {
      const i = y * 320 + x; if (tipo && tipo[i] !== 0) continue;
      let f = 0, dy = 0; for (const [ex, ey, rx, ry] of el) { const d = 1 - Math.hypot((x - ex) / rx, (y - ey) / ry); if (d > f) { f = d; dy = (y - ey) / ry; } }
      if (f <= 0 || f < a_b4(x, y) * 0.45) continue;
      const u = a_cl(0.5 - dy * 0.55 + (h(x >> 1, y, 54 + k) - 0.5) * 0.25);   // 1 arriba (violeta), 0 abajo (oro)
      const c = a_rampa(pal, 1 - u, x, y), fuerza = (x >= 270 && y <= 46) || (y <= 20 && x <= 176) ? 0.45 : 0.85;
      B[i] = a_mez(B[i], c, f > 0.25 ? fuerza : fuerza * 0.6);
    }
  }
}

// un barco antiguo de perfil, con la línea de flotación en (x, y): casco curvo con las dos puntas alzadas, mástil, verga
// y vela con su franja roja; dir 1 mira a la derecha; s 0 pequeño (lejos) o 1; deja una estela que centellea (salvo
// quieto, atracado); de noche, un farol en la popa
function a_barco(R, x, y, dir, s, t, noche, quieto) {
  const { pset } = R, M = AP.madera, V = AP.vela, L = s ? 4 : 3, bob = quieto ? 0 : Math.round(Math.sin(t * 2 + x) * 0.4);
  y += bob;
  if (!quieto) for (let k = 0; k < 4 + s * 2; k++) if (((k + Math.floor(t * 6)) % 3) !== 0) pset(x - dir * (L + 2 + k), y + (k & 1), noche ? hex('#6a7ab0') : AP.espuma[k < 2 ? 1 : 2]);
  for (let i = -L; i <= L; i++) { pset(x + i, y, M[3]); pset(x + i, y - 1, Math.abs(i) === L ? M[3] : M[2]); if (s && Math.abs(i) < L) pset(x + i, y - 2, i * dir < 0 ? M[0] : M[1]); }
  pset(x + dir * (L + 1), y - 1 - s, M[3]); pset(x + dir * (L + 1), y - 2 - s, M[2]); pset(x - dir * (L + 1), y - 2 - s, M[3]); pset(x - dir * (L + 2), y - 3 - s, M[2]);   // proa y popa alzadas
  const yb = y - 2 - s, hv = s ? 5 : 3;
  for (let j = 1; j <= hv + 2; j++) pset(x, yb - j, M[3]);
  for (let j = 0; j < hv; j++) for (let i = -L + 1; i <= L - 2 + s; i++) { const c = j === (hv >> 1) && s ? hex('#c04a3a') : i * dir > 1 ? V[2] : i * dir < -1 ? V[0] : V[1]; pset(x + i * 1, yb - 1 - j, noche ? a_mez(c, AP.noche, 0.5) : c); }
  for (let i = -L; i <= L - 1 + s; i++) pset(x + i, yb - 1 - hv, M[2]);
  if (noche) pset(x - dir * L, y - 3, AP.luz[1]);
}

// un barco visto de proa o de popa en el canal (que entra o sale): casco ancho, vela de frente con su franja y la estela
// en uve; dir 1 se aleja (de popa) y -1 viene (de proa)
function a_barcoF(R, x, y, s, t, noche, dir) {
  const { pset } = R, M = AP.madera, V = AP.vela, w = s ? 3 : 2, hv = s ? 5 : 3;
  for (let k = 1; k <= 5; k++) if (((k + Math.floor(t * 6)) % 3) !== 0) { pset(x - w - k + 1, y + k * (dir > 0 ? 1 : -1) * 0 + k, noche ? hex('#6a7ab0') : AP.espuma[1]); pset(x + w + k - 1, y + k, noche ? hex('#6a7ab0') : AP.espuma[1]); }
  for (let i = -w + 1; i <= w - 1; i++) pset(x + i, y, M[3]); for (let i = -w; i <= w; i++) { pset(x + i, y - 1, i < 0 ? M[1] : M[2]); pset(x + i, y - 2, i < 0 ? M[0] : M[1]); }
  pset(x - w, y - 3, M[2]); pset(x + w, y - 3, M[3]);
  for (let j = 3; j <= hv + 5; j++) pset(x, y - j, M[3]);
  for (let j = 0; j < hv; j++) for (let i = -w - 1; i <= w + 1; i++) { const c = j === (hv >> 1) && s ? hex('#c04a3a') : i < -1 ? V[0] : i > 1 ? V[2] : V[1]; pset(x + i, y - 4 - j, noche ? a_mez(c, AP.noche, 0.5) : c); }
  for (let i = -w - 2; i <= w + 2; i++) pset(x + i, y - 4 - hv, M[2]);
  if (noche) pset(x, y - 3, AP.luz[1]);
}

// un puente de piedra sobre un anillo de agua, en el eje (x 160), de y0 a y1: el tablero con su luz, el pretil, la boca
// del túnel en sombra abajo y dos paseantes que lo cruzan
function a_puente(R, t, y0, y1, noche) {
  const { pset } = R, P = AP.piedra, cerca = y0 > A_CY, w = cerca ? 4 : 3, k = noche ? 0.55 : 0;
  y0 = Math.round(y0) - 1; y1 = Math.round(y1);
  for (let y = y0; y <= y1; y++) for (let x = A_CX - w; x <= A_CX + w; x++) { const c = x === A_CX - w ? P[0] : x === A_CX + w ? P[3] : (Math.abs(x - A_CX) === w - 1) ? P[2] : (y % 3 === 0 ? P[2] : P[1]); pset(x, y, k ? a_mez(c, AP.noche, k) : c); }
  for (let y = y0; y <= y1; y++) pset(A_CX + w + 1, y, a_mez(R.pget(A_CX + w + 1, y), hex('#101030'), 0.45));
  if (cerca) { for (let x = A_CX - w; x <= A_CX + w; x++) pset(x, y1 + 1, Math.abs(x - A_CX) < w - 1 ? hex('#1a1426') : P[3]); }
  for (let j = 0; j < 2; j++) { const f = ((t * (0.05 + j * 0.03) + j * 0.5) % 1), yy = Math.round(j ? y1 - f * (y1 - y0) : y0 + f * (y1 - y0)), xx = A_CX + (j ? 1 : -1);
    pset(xx, yy, [hex('#c03a2a'), hex('#2a5aa8')][j]); pset(xx, yy - 1, hex('#f0c8a0')); }
}

// la isla central: la colina con su arboleda sagrada, la muralla de oricalco que brilla rojo como el fuego, el altar
// con su humo y el TEMPLO DE POSEIDÓN de plata y oro (puerta roja de oricalco, tejado de oro con acróteras) con su
// resplandor que late y un destello que lo recorre
function a_isla(R, t, noche) {
  const { pset, poligono } = R;
  const pul = Math.sin(t * 1.6) * 0.5 + 0.5;
  R.halo(160, 86, (noche ? 46 : 36) + pul * 4, noche ? a_hx(['#4a2a3a', '#8a3a2a', '#d8603a', '#ffb070']) : a_hx(['#d87a5a', '#f0a060', '#ffc880', '#ffe8b0']), noche ? 1.25 : 0.95);
  for (let y = 97; y <= 119; y++) for (let x = 134; x <= 186; x++) {
    const rr = a_rr(x, y); if (rr >= 24) continue;
    const nx = (x - A_CX) / 24, ny = (y - A_CY) / 10;
    let c = a_rampa(noche ? a_hx(['#3a4a3a', '#2a3a30', '#1e2a26']) : AP.pasto, a_cl(0.35 + nx * 0.45 + ny * 0.2 + (h(x, y, 60) - 0.5) * 0.3), x, y);
    if (rr >= 22.2) { const fl = h(x, y, Math.floor(t * 7)) < 0.25 || Math.sin(t * 2.4 - x * 0.15) > 0.92; c = fl ? AP.muroO[0] : y < A_CY ? AP.muroO[1] : AP.muroO[2]; }
    pset(x, y, c);
  }
  // la cara de la muralla de oricalco (la que da a la vista), con sus juntas
  for (let x = 134; x <= 186; x++) for (let y = A_CY; y <= 122; y++) { const rr = a_rr(x, y), r1 = a_rr(x, y - 1), r2 = a_rr(x, y - 2); if (rr >= 24 && (r1 < 24 || r2 < 24)) pset(x, y, x % 3 === 0 ? AP.muroO[4] : (Math.sin(t * 3 + x * 0.4) > 0.7 ? AP.muroO[1] : AP.muroO[3])); }
  // la arboleda: cipreses y olivos alrededor del templo
  for (const [x, y, k] of [[138, 106, 1], [182, 106, 1], [141, 112, 0], [179, 113, 0], [150, 115, 0], [170, 115, 0], [136, 110, 0]]) {
    if (k) { for (let j = 0; j < 7; j++) { pset(x, y - j, j > 4 ? AP.arbol[2] : AP.arbol[3]); if (j > 0 && j < 6) pset(x - 1, y - j, j < 4 ? AP.arbol[2] : AP.arbol[1]); } }
    else { pset(x - 1, y - 1, AP.arbol[1]); pset(x, y - 1, AP.arbol[2]); pset(x + 1, y - 1, AP.arbol[3]); pset(x, y - 2, AP.arbol[0]); pset(x - 1, y, AP.arbol[2]); pset(x + 1, y, AP.arbol[3]); pset(x + 2, y, hex('#24301e')); }
  }
  // el altar del patio, con su fuego y el humo que sube y se dobla
  pset(147, 109, AP.piedra[0]); pset(148, 109, AP.piedra[1]); pset(149, 109, AP.piedra[2]); pset(148, 108, Math.sin(t * 12) > 0 ? AP.luz[1] : AP.luz[2]);
  for (let j = 1; j < 16; j++) { const xx = Math.round(148 + Math.sin(t * 1.1 + j * 0.45) * (j * 0.12) - j * 0.35), yy = 107 - j; if (((j + Math.floor(t * 5)) % 3) !== 0) pset(xx, yy, a_mez(R.pget(xx, yy), hex('#f0e0e0'), 0.55 - j * 0.03)); }
  // el templo: la escalinata de mármol
  for (let y = 99; y <= 104; y++) for (let x = 141 + (104 - y) * 0 ; x <= 179; x++) pset(x, y, x > 176 ? AP.piedra[2] : (y % 2 ? AP.piedra[0] : AP.piedra[2]));
  const brillo = (x, y) => { const sw = ((t * 22) % 90) - 20; return Math.abs((x - 140) + (y - 70) * 0.6 - sw) < 1.6; };
  // la cella de plata con su columnata
  for (let y = 88; y <= 98; y++) for (let x = 144; x <= 176; x++) { let c = x >= 173 ? hex('#9aa0b8') : ((x - 144) % 3 === 2 ? hex('#8a90a8') : (x - 144) % 3 === 0 ? hex('#f8faff') : hex('#d8dcea')); if (y === 98) c = hex('#7a8098'); if (brillo(x, y) && x < 173) c = hex('#ffffff'); pset(x, y, noche ? a_mez(c, hex('#4a3050'), 0.25) : c); }
  // la puerta, que deja ver el oricalco de dentro, rojo y vivo
  for (let y = 91; y <= 98; y++) for (let x = 157; x <= 163; x++) { const fl = h(x, y, Math.floor(t * 6)) < 0.3; pset(x, y, x === 157 || x === 163 || y === 91 ? hex('#5a2a1a') : fl ? AP.muroO[0] : (y < 94 ? AP.muroO[1] : AP.muroO[2])); }
  // el entablamento y el frontón de oro, con el tejado que se va hacia atrás
  for (let x = 142; x <= 178; x++) { pset(x, 86, brillo(x, 86) ? hex('#ffffff') : x > 174 ? hex('#b88a20') : hex('#fff0a0')); pset(x, 87, x > 174 ? hex('#8a6a18') : hex('#e8b830')); }
  poligono([[142, 79], [160, 70], [160, 78], [142, 86]], (x, y) => brillo(x, y) ? hex('#ffffff') : ((x + y) % 3 === 0 ? hex('#c89020') : hex('#f0c040')));
  poligono([[178, 79], [160, 70], [160, 78], [178, 86]], (x, y) => brillo(x, y) ? hex('#fff8d8') : ((x - y) % 3 === 0 ? hex('#8a6a18') : hex('#b88a20')));
  poligono([[142, 86.5], [160, 78], [178, 86.5]], (x, y) => y > 85 ? hex('#e8b830') : brillo(x, y) ? hex('#ffffff') : hex('#dce0ea'));
  R.linea(142, 86, 160, 78, hex('#fff0a0')); R.linea(160, 78, 178, 86, hex('#c89020')); R.linea(160, 70, 160, 78, hex('#fff8c0'));
  // el tridente y los delfines del frontón, en trazos de oro
  pset(160, 81, hex('#c89020')); pset(160, 82, hex('#c89020')); pset(160, 83, hex('#c89020')); pset(159, 81, hex('#c89020')); pset(161, 81, hex('#c89020')); pset(153, 84, hex('#c89020')); pset(154, 83, hex('#c89020')); pset(167, 84, hex('#c89020')); pset(166, 83, hex('#c89020'));
  // las acróteras de oro, que centellean por turnos
  for (const [x, y, k] of [[142, 78, 0], [160, 69, 1], [178, 78, 2], [142, 85, 3], [178, 85, 4]]) { pset(x, y, hex('#fff0a0')); pset(x, y - 1, hex('#e8b830')); const tw = Math.sin(t * 2.2 + k * 1.9);
    if (tw > 0.82) { const c = hex('#fffbe8'); pset(x, y - 2, c); pset(x, y - 3, c); pset(x - 1, y - 2, c); pset(x + 1, y - 2, c); pset(x - 2, y - 2, hex('#ffe8a0')); pset(x + 2, y - 2, hex('#ffe8a0')); pset(x, y - 4, hex('#ffe8a0')); } }
}

// LA OLA: u 0–0,3 se levanta en el horizonte (centrada en x 214); u 0,3–1 avanza, se ensancha y cubre la ciudad, y deja
// detrás mar revuelto con espuma. No pinta el mirador (tipo 9). Devuelve la y del frente en x 160.
function a_ola(R, t, u, tipo, noche) {
  const B = R.buf, xw = 196; let yf0, hw, H;
  if (u <= 0.3) { const v = u / 0.3; yf0 = A_HOR + 1; hw = 40 + v * 34; H = 3 + v * 19; }
  else { const v = (u - 0.3) / 0.7; yf0 = A_HOR + 1 + v * 150; hw = 92 + v * 330; H = 22 + v * 26; }
  const Pa = noche ? a_hx(['#060e1e', '#0a1a30', '#10263e', '#18344e', '#22485a', '#2e5c66']) : AP.ola, Esp = AP.espuma;
  for (let x = 0; x < 320; x++) {
    const d = (x - xw) / hw; if (Math.abs(d) >= 1) continue;
    const env = 1 - Math.pow(Math.abs(d), 4), yf = Math.round(yf0 - (yf0 - A_HOR - 1) * d * d * 0.55), Hx = Math.max(2, H * env * (0.86 + 0.1 * Math.sin(x * 0.13 + t * 0.7) + 0.05 * Math.sin(x * 0.41 - t * 1.3))), yc = Math.round(yf - Hx);
    // detrás de la ola, el mar revuelto que ya lo ha cubierto todo: oscuro, con vetas de espuma que corren
    for (let y = A_HOR; y < yc; y++) { const i = y * 320 + x; if (y < 0 || tipo[i] === 0 || tipo[i] === 4 || tipo[i] === 9) continue; const f = h((x + Math.floor(t * 9)) >> 3, y >> 1, 61);
      B[i] = f < 0.1 && ((x + y) & 1) ? (noche ? hex('#3a5070') : Esp[2]) : a_rampa(Pa, 0.15 + (y - A_HOR) / 260 + (h(x >> 2, y, 67) - 0.5) * 0.25, x, y); }
    // la pared de agua: la base de espuma que revienta, la cara (oscura abajo, verde translúcida arriba, con el sol a
    // través y vetas verticales que bajan), la sombra bajo el labio, el labio de espuma que se curva y el rocío
    for (let y = Math.max(0, yc - 4); y <= Math.min(179, yf + 2); y++) { const i = y * 320 + x; if (tipo[i] === 9) continue; const s = (yf - y) / Hx;
      let c;
      if (y >= yf - 1) { if (h(x, y, Math.floor(t * 8)) < (y > yf ? 0.45 : 0.85)) c = h(x >> 1, y, Math.floor(t * 5) + 68) < 0.5 ? Esp[0] : Esp[1]; else if (y > yf) continue; else c = Esp[2]; }
      else if (y < yc) { if (h(x, y, Math.floor(t * 7) + 62) < 0.4 * (y - yc + 5) / 5) c = h(x, y, 69) < 0.5 ? Esp[0] : Esp[1]; else continue; }
      else if (y <= yc + 1) c = (h(x, y, Math.floor(t * 6) + 63) < 0.8) ? Esp[0] : Esp[1];
      else if (y <= yc + 3) c = Pa[0];
      else if (s > 0.62) c = a_rampa([Pa[3], Pa[4], Pa[5], noche ? hex('#3a6a70') : hex('#f0b888')], (s - 0.62) / 0.3 + (x < xw ? 0.15 : -0.1), x, y);
      else c = a_rampa(Pa, 0.05 + s * 0.75 + (x < xw ? 0.08 : 0), x, y);
      if (y > yc + 3 && y < yf - 1 && h(x >> 1, Math.floor((y - t * 6) / 4), 65) < 0.08) c = s > 0.5 ? Pa[5] : Pa[3];   // las vetas que bajan
      B[i] = c; }
  }
  return yf0;
}

// el ciprés del mirador: llama de hojas oscuras con la luz del oeste a la izquierda, que el viento mece por la punta
function a_cipres(R, t, x0, y0, H, noche) {
  const { pset } = R, C3 = noche ? a_hx(['#3a4a50', '#22302e', '#16201e', '#0e1614']) : a_hx(['#a8a048', '#5a7a36', '#3a5a2e', '#22361e']);
  for (let j = 0; j < 4; j++) { pset(x0, y0 - j, hex('#4a3428')); pset(x0 + 1, y0 - j, hex('#2e2018')); }
  for (let i = 1; i < 10; i++) pset(x0 + i, y0 + 1, a_mez(R.pget(x0 + i, y0 + 1), hex('#2a1a24'), 0.35));
  for (let j = 3; j < H; j++) { const u = j / H, w = 4.2 * Math.sin(Math.PI * Math.pow(1 - u, 0.75)) * (u < 0.1 ? u / 0.1 : 1), sw = Math.sin(t * 1.3) * 1.6 * u * u + Math.sin(t * 3.1) * 0.4 * u, cx = x0 + 0.5 + sw;
    for (let x = Math.floor(cx - w); x <= Math.ceil(cx + w); x++) { const d = (x - cx) / Math.max(1, w); if (Math.abs(d) > 1.05) continue; const k = h(x, y0 - j, 66);
      pset(x, y0 - j, d < -0.55 ? (k < 0.5 ? C3[0] : C3[1]) : d < 0.1 ? (k < 0.3 ? C3[2] : C3[1]) : (k < 0.25 ? C3[2] : C3[3])); } }
}

// el mirador fijo: losas de mármol (con juntas y la luz del ocaso), la sombra del pretil, el pretil de balaustres y,
// a la derecha, la ladera de roca con matas que cae hacia la ciudad
function a_miradorFijo(R, B, tipo, noche) {
  const P = AP.piedra, osc = noche ? 0.6 : 0, S = (c) => osc ? a_mez(c, AP.noche, osc) : c;
  for (let y = 140; y < 180; y++) for (let x = 0; x < 132; x++) {
    const ye = a_mirY(x), i = y * 320 + x; if (y < ye + 1) continue;
    let c;
    if (x > 98) { const k = h(x >> 1, y >> 1, 70); c = k < 0.3 ? hex('#6a7a34') : k < 0.45 ? hex('#4a5a2a') : (y + x) % 5 === 0 ? hex('#5a4048') : h(x, y, 71) < 0.5 ? hex('#8a6458') : hex('#a87a64'); if (y < ye + 2) c = hex('#c8a080'); }
    else { const fila = Math.floor((y - ye) / 5), jx = (x + fila * 7) % 13, junta = (Math.floor(y - ye) % 5 === 0) || jx === 0;
      c = junta ? P[2] : h(Math.floor((x + fila * 7) / 13), fila, 72) < 0.3 ? hex('#f0d8b8') : (h(x, y, 73) < 0.1 ? P[2] : hex('#e8c8a8'));
      if (y < ye + 4) c = a_mez(c, hex('#6a4a5a'), 0.35); }
    B[i] = S(c); tipo[i] = 9;
  }
  // el pretil: pasamanos de dos filas, balaustres que dejan ver la ciudad entre ellos y el zócalo
  for (let x = 0; x <= 99; x++) { const ye = Math.round(a_mirY(x));
    const set = (y, c) => { if (y >= 0 && y < 180) { B[y * 320 + x] = S(c); tipo[y * 320 + x] = 9; } };
    set(ye - 7, P[0]); set(ye - 6, x % 7 === 0 ? P[2] : P[1]); set(ye - 5, P[3]);
    if (x % 4 < 2) for (let j = 4; j >= 1; j--) set(ye - j, x % 4 === 0 ? (j === 2 ? P[0] : P[1]) : P[2]);
    set(ye, P[2]); }
}

// lo de delante del mirador: un ánfora de figuras negras en la esquina y una rama de olivo que se mece
function a_delanteMirador(R, t) {
  const { pset } = R;
  for (let y = 162; y < 180; y++) { const u = (y - 162) / 18, w = y < 165 ? 2 : Math.round(6.5 * Math.sin(Math.PI * Math.min(1, (y - 163) / 20 + 0.1))); for (let x = 7 - w; x <= 7 + w; x++) { const d = (x - 7) / Math.max(1, w);
    pset(x, y, Math.abs(d) >= 0.95 ? hex('#3a1a10') : (y === 171 || y === 172) ? (x % 3 === 0 ? hex('#b8603a') : hex('#1e120c')) : d < -0.35 ? hex('#f0a070') : d < 0.35 ? hex('#c86a3a') : hex('#8a3e24')); } }
  for (const s of [-1, 1]) { pset(7 + s * 4, 164, hex('#3a1a10')); pset(7 + s * 5, 165, hex('#3a1a10')); pset(7 + s * 5, 166, hex('#3a1a10')); }
  pset(5, 162, hex('#f0a070')); pset(6, 161, hex('#c86a3a')); pset(7, 161, hex('#c86a3a')); pset(8, 161, hex('#8a3e24'));
  const sw = Math.sin(t * 1.5) * 1.2;
  for (let k = 0; k < 7; k++) { const x = Math.round(122 - k * 3 + sw * (k / 6)), y = Math.round(178 - k * 1.4 + (k % 2 ? -1 : 1)); R.linea(x, y, x + 3, y + 1, hex('#5a4030'));
    pset(x, y - 1, hex('#8a9a6a')); pset(x + 1, y - 2, hex('#b8c08a')); pset(x - 1, y + 1, hex('#6a7a4a')); if (k % 2) { pset(x + 1, y + 2, hex('#5a6a3a')); pset(x + 2, y + 3, hex('#8a9a6a')); } }
}

const AT_OR = a_hx(['#ffb070', '#e8804a', '#d0603a', '#a8482c', '#7a3220', '#4a1e16']);   // el oricalco, de la luz a la sombra

const AT_ORO = a_hx(['#fff4c0', '#f0c850', '#d09a28', '#9a6a18', '#5a3a10']);

const AT_MARFIL = a_hx(['#f8eedc', '#ecdcc0', '#d8c4a0', '#b8a07c']);

// una llama de antorcha (o de altar) en (x, y) = la base, de alto H, que baila
function a_llama(R, t, x, y, H, k) {
  for (let j = 0; j < H; j++) { const u = j / H, w = (1 - u) * (H / 3.2) * (0.8 + 0.3 * Math.sin(t * 11 + k + j)), cx = x + Math.sin(t * 7 + k * 3 + j * 0.7) * u * 1.6;
    for (let i = Math.floor(cx - w); i <= Math.ceil(cx + w); i++) { const d = Math.abs(i - cx) / Math.max(0.6, w); if (d > 1) continue; R.pset(i, y - j, d < 0.4 && u < 0.6 ? AP.luz[0] : d < 0.75 ? AP.luz[1] : AP.luz[2]); } }
}

// un caballo alado de bronce dorado, encabritado, mirando hacia dir (1 derecha), con el ala alzada; (x, y) = los cascos
function a_caballo(R, x, y, dir, s = 1) {
  const X = (dx) => x + dx * dir * s, Y = (dy) => y + dy * s;
  const col = (px, py) => a_rampa(AT_ORO, a_cl(0.25 + (dir > 0 ? -1 : 1) * (px - x) * 0.01 + (py - y + 30 * s) * 0.008 + (h(px, py, 100) - 0.5) * 0.15), px, py);
  const L = (x0, y0, x1, y1, c) => { R.linea(X(x0), Y(y0), X(x1), Y(y1), c); if (s > 1.2) R.linea(X(x0) + 1, Y(y0), X(x1) + 1, Y(y1), c); };
  for (let f = 0; f < 7; f++) { const a = -0.1 + f * 0.13, l = 15 - Math.abs(f - 2) * 0.8; L(-2, -21, -2 - Math.sin(a) * l, -21 - Math.cos(a) * l, f % 2 ? AT_ORO[2] : AT_ORO[3]); }   // el ala de atrás, en sombra
  R.poligono([[X(-12), Y(-14)], [X(-2), Y(-22)], [X(6), Y(-24)], [X(8), Y(-18)], [X(-2), Y(-12)], [X(-10), Y(-9)]], col);   // el cuerpo, alzado
  R.poligono([[X(3), Y(-23)], [X(8), Y(-32)], [X(12), Y(-33)], [X(10), Y(-27)], [X(8), Y(-20)]], col);   // el cuello
  R.poligono([[X(9), Y(-34)], [X(15), Y(-31)], [X(14), Y(-28.5)], [X(10), Y(-29)]], col);   // la cabeza
  L(9, -34, 10, -37, AT_ORO[1]);   // las orejas
  for (let k = 0; k < 4; k++) L(4 - k, -32 + k * 2, 3 - k, -30 + k * 2, AT_ORO[3]);   // la crin
  L(6, -20, 12, -22, AT_ORO[2]); L(12, -22, 13, -17, AT_ORO[2]); L(4, -18, 9, -15, AT_ORO[3]); L(9, -15, 9, -11, AT_ORO[3]);   // las patas de delante, al aire
  L(-10, -10, -12, 0, AT_ORO[2]); L(-6, -11, -5, 0, AT_ORO[3]);   // las de atrás, en el pedestal
  L(-12, -13, -17, -6, AT_ORO[2]); L(-17, -6, -16, -2, AT_ORO[3]);   // la cola
  for (let f = 0; f < 6; f++) { const a = -0.25 + f * 0.12, l = 13 - Math.abs(f - 2) * 0.9; L(0, -21, Math.sin(-a) * l, -21 - Math.cos(a) * l, f % 2 ? AT_ORO[0] : AT_ORO[1]); }   // el ala de delante, más clara
  R.pset(X(12), Y(-32), AT_ORO[4]);   // el ojo, una sombra
}

function a_recinto(R, t, o) {
  const meta = a_fijo(R, 'recinto', (B, m) => a_recintoFijo(R, B, m));
  const { pset } = R;
  // la luz de las antorchas que late sobre los muros y sus llamas; el reflejo en el suelo pulido
  for (const [x, k] of [[58, 0], [126, 1], [194, 2], [262, 3]]) { const fl = Math.sin(t * 7 + k * 2) * 0.5 + Math.sin(t * 11 + k) * 0.5; R.halo(x, 74, 26 + fl * 2, a_hx(['#b8502e', '#d86a3a', '#f08a4a', '#ffb070']), 0.9); a_llama(R, t, x, 76, 9, k);
    for (let y = 136; y < 172; y += 1) if (((y + Math.floor(t * 10)) % 3) !== 0) { const w = Math.round(Math.sin(y * 0.8 + t * 4)); pset(x + w, y, y < 150 ? AP.luz[1] : AP.luz[2]); } }
  // los destellos que recorren la estatua de oro
  { const sw = ((t * 26) % 160) - 30; for (let y = 44; y < 126; y++) for (let x = 104; x <= 216; x++) if (meta.estatua[y * 320 + x] && Math.abs((x - 104) * 0.8 + (y - 44) * 0.5 - sw) < 1.2) pset(x, y, hex('#fffbe8')); }
  // el fuego del altar y su humo que sube hasta el techo
  a_llama(R, t, 265, 110, 14, 7); a_llama(R, t, 259, 110, 9, 8); a_llama(R, t, 271, 110, 10, 9);
  for (let j = 0; j < 46; j++) { const xx = Math.round(265 + Math.sin(t * 0.9 + j * 0.25) * (j * 0.18) - j * 0.2), yy = 96 - j; if (((j + Math.floor(t * 6)) % 3) !== 0) for (let w = -1; w <= 1; w++) pset(xx + w, yy, a_mez(R.pget(xx + w, yy), hex('#e8d0c0'), 0.4 - j * 0.007)); }
  // motas de polvo dorado que flotan en la luz
  for (let k = 0; k < 18; k++) { const x = Math.round((h(k, 1, 101) * 300 + 10 + Math.sin(t * 0.4 + k) * 8)), y = Math.round(60 + ((h(k, 2, 101) * 70 - t * (2 + k % 3)) % 70 + 70) % 70); if (Math.sin(t * 2 + k) > 0) pset(x, y, hex('#ffe8a0')); }
  return { suelo: 156, libre: [20, 300], estatua: [160, 80], altar: [265, 110], valla: [126, 134], hueco: [132, 188], columnas: [24, 92, 228, 296], antorchas: [[58, 74], [126, 74], [194, 74], [262, 74]] };
}

function a_recintoFijo(R, B, meta) {
  meta.estatua = new Uint8Array(320 * 180);
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x; let c;
    if (y < 44) {   // el techo de marfil con casetones (con su rosetón de oro), tranquilo: poco contraste
      const px = (x + 4) % 20, py = y % 11, borde = px < 2 || py < 2, hondo = px > 4 && px < 18 && py > 3 && py < 10;
      c = borde ? AT_MARFIL[2] : hondo ? AT_MARFIL[1] : AT_MARFIL[0]; if (hondo && px === 11 && py === 6 && !(x >= 270 && y <= 46) && !(y < 20 && x < 176)) c = AT_ORO[2]; if (px === 2 || py === 2) c = AT_MARFIL[3];
      c = a_mez(c, hex('#d89a70'), 0.15 + y / 44 * 0.15);
    } else if (y < 54) {   // el arquitrabe de oro con la ola corrida (una greca de espirales) y los dentículos
      const j = y - 44; c = j === 0 ? AT_ORO[0] : j === 9 ? AT_ORO[3] : j === 8 ? ((x % 4 < 2) ? AT_ORO[1] : AT_ORO[3]) : AT_ORO[1];
      if (j >= 2 && j <= 6) { const u = (x % 12) / 12, ond = Math.round(4 + 2 * Math.sin(u * Math.PI * 2)); if (Math.abs(j - ond) < 0.6 || (x % 12 === 0 && j > 2)) c = AT_ORO[3]; }
    } else if (y < 126) {   // los muros forrados de oricalco: placas de 20 × 12 con juntas, remaches y su bisel
      const px = (x + 7) % 20, py = (y - 54) % 12, f = a_cl(0.35 + (h((x + 7) / 20 | 0, (y - 54) / 12 | 0, 102) - 0.5) * 0.35 + (y - 54) / 200);
      c = px === 0 || py === 0 ? AT_OR[5] : px === 1 || py === 1 ? AT_OR[1] : px === 19 || py === 11 ? AT_OR[4] : (px === 3 || px === 16) && (py === 3 || py === 8) ? AT_OR[0] : a_rampa(AT_OR.slice(1, 5), f, x, y);
      if (y > 118) c = a_mez(c, hex('#2a0e08'), (y - 118) / 14);
    } else {   // el suelo de oricalco pulido: losas en perspectiva hacia x 160 y el reflejo de lo de arriba
      const u = (x - 160) / (y - 104) * 6, k = u - Math.floor(u), fila = [130, 135, 141, 148, 156, 165, 175].findIndex((v) => y < v);
      c = k < 0.06 || [130, 135, 141, 148, 156, 165, 175].includes(y) ? AT_OR[5] : a_rampa(AT_OR.slice(1, 5), a_cl(0.35 + (h(Math.floor(u), fila, 103) - 0.5) * 0.4 + (y - 126) / 120), x, y);
    }
    B[i] = c; }
  const P = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && x < 320 && y >= 0 && y < 180) B[y * 320 + x] = c; };
  // las cuatro columnas de oricalco con estrías, capitel y basa de oro (el capitel, bajo el arquitrabe)
  for (const cx of [24, 92, 228, 296]) { for (let y = 54; y < 128; y++) for (let x = cx - 6; x <= cx + 6; x++) { const d = (x - cx) / 6, k = (x - cx + 6) % 3;
      let c = y < 59 ? (y === 54 ? AT_ORO[0] : y === 58 ? AT_ORO[3] : AT_ORO[1]) : y > 121 ? (y === 122 ? AT_ORO[0] : AT_ORO[2]) : a_rampa(AT_OR, a_cl(0.15 + (d + 1) * 0.35 + (k === 0 ? 0.2 : 0)), x, y);
      if (y < 59 && Math.abs(d) >= 0.9) c = AT_ORO[3]; P(x, y, c); }
    for (let x = cx - 8; x <= cx + 8; x++) { P(x, 56, AT_ORO[1]); P(x, 125, AT_ORO[2]); P(x, 126, AT_ORO[3]); } }
  // los soportes de las antorchas
  for (const x of [58, 126, 194, 262]) { for (let y = 77; y < 86; y++) { P(x, y, AT_ORO[2]); P(x + 1, y, AT_ORO[3]); } for (let i = -2; i <= 3; i++) { P(x + i - 1, 76, AT_ORO[1]); P(x + i - 1, 77, AT_ORO[3]); } P(x - 2, 86, AT_ORO[3]); P(x + 2, 86, AT_ORO[3]); }
  // el pedestal de mármol con su banda de oro y las olas en relieve
  for (let y = 108; y < 127; y++) for (let x = 112; x <= 208; x++) { const j = y - 108; let c = x > 204 ? AP.piedra[2] : (j === 0 || j === 18) ? AP.piedra[0] : AP.piedra[1];
    if (j >= 4 && j <= 7) c = j === 4 ? AT_ORO[0] : j === 7 ? AT_ORO[3] : AT_ORO[1]; if (j >= 10 && j <= 15 && Math.abs(j - 12.5 - 2 * Math.sin((x - 112) * 0.35)) < 0.7) c = AP.piedra[2]; P(x, y, c); }
  // LA ESTATUA: Poseidón de pie en su carro, con el tridente que llega al techo, entre dos caballos alados; sin cara
  const prev = R.usar(B), M = (x, y) => { meta.estatua[y * 320 + x] = 1; };
  const oro = (px, py) => { M(px, py); return a_rampa(AT_ORO, a_cl(0.2 + (px - 140) * 0.012 + (h(px, py, 104) - 0.5) * 0.15), px, py); };
  const antes = B.slice(); a_caballo(R, 134, 107, -1, 1.6); a_caballo(R, 186, 107, 1, 1.6);
  for (let y = 44; y < 127; y++) for (let x = 100; x <= 220; x++) if (B[y * 320 + x] !== antes[y * 320 + x]) M(x, y);
  R.poligono([[138, 90], [182, 90], [184, 107], [136, 107]], (x, y) => { M(x, y); return y === 90 ? AT_ORO[0] : (Math.abs(Math.sin((x - 138) * 0.5) * 4 + 96 - y) < 0.7) ? AT_ORO[3] : oro(x, y); });   // el carro, con su espiral
  for (const wx of [136, 184]) for (let j = -8; j <= 8; j++) for (let i = -2; i <= 2; i++) if (i * i / 5 + j * j / 64 < 1) { M(wx + i, 99 + j); P(wx + i, 99 + j, Math.abs(i) > 1 || Math.abs(j) > 6 ? AT_ORO[3] : j === 0 || i === 0 ? AT_ORO[2] : AT_ORO[4]); }
  R.poligono([[151, 90], [169, 90], [166, 66], [154, 66]], oro);   // el manto
  R.poligono([[153, 66], [167, 66], [168, 60], [152, 60]], oro);   // el pecho y los hombros
  R.disco(160, 55, 5, oro); for (let j = 0; j < 4; j++) for (let i = -3; i <= 3; i++) if (Math.abs(i) < 4 - j * 0.6) P(160 + i, 58 + j, AT_ORO[2]);   // la cabeza y la barba
  for (const dx of [-4, -2, 0, 2, 4]) { P(160 + dx, 49, AT_ORO[0]); P(160 + dx, 48, AT_ORO[1]); M(160 + dx, 48); M(160 + dx, 49); }   // la corona
  R.linea(167, 62, 174, 54, AT_ORO[1]); R.linea(167, 63, 175, 55, AT_ORO[2]);   // el brazo alzado
  for (let y = 44; y < 106; y++) { P(176, y, AT_ORO[1]); P(177, y, AT_ORO[3]); M(176, y); M(177, y); }   // el tridente
  for (const dx of [-3, 0, 3]) for (let y = 44; y < 50; y++) { P(176 + dx, y, AT_ORO[0]); M(176 + dx, y); } for (let x = 173; x <= 180; x++) { P(x, 50, AT_ORO[2]); M(x, 50); }
  R.linea(153, 63, 146, 74, AT_ORO[2]); R.linea(146, 74, 138, 84, AT_ORO[3]); R.linea(146, 74, 182, 86, AT_ORO[3]);   // el brazo de las riendas
  for (let k = 0; k < 6; k++) P(154 + k * 2, 70 + k * 3, AT_ORO[3]);   // los pliegues del manto
  // dos delfines de oro en las esquinas del pedestal
  for (const [dx, s] of [[118, 1], [202, -1]]) for (let k = 0; k < 9; k++) { const x = dx + k * s, y = 106 - Math.round(Math.sin(k / 8 * Math.PI) * 6); P(x, y, AT_ORO[1]); P(x, y + 1, AT_ORO[2]); if (k === 4) { P(x, y - 1, AT_ORO[1]); P(x, y - 2, AT_ORO[2]); } }
  R.usar(prev);
  // el perfil oscuro de la estatua, para que se lea contra el muro rojizo
  { const E = meta.estatua; for (let y = 40; y < 108; y++) for (let x = 96; x <= 224; x++) { const i = y * 320 + x; if (E[i]) continue; if (E[i - 1] || E[i + 1] || E[i - 320] || E[i + 320]) B[i] = a_mez(B[i], hex('#3a1608'), 0.7); } }
  // el altar de la derecha: bloque de mármol con cornisa de oro y su cuenco de bronce
  for (let y = 110; y < 129; y++) for (let x = 248; x <= 282; x++) { const j = y - 110; P(x, y, j < 3 ? (j === 0 ? AT_ORO[0] : AT_ORO[2]) : x > 278 ? AP.piedra[2] : j === 18 ? AP.piedra[3] : (j > 8 && j < 12 && (x % 6 < 3)) ? AP.piedra[2] : AP.piedra[1]); }
  for (let x = 254; x <= 276; x++) { P(x, 109, AP.madera[2]); P(x, 108, AT_ORO[2]); }
  // la valla baja de bronce del recinto de los toros (abierta delante del pedestal)
  for (let x = 0; x < 320; x++) { if (x > 132 && x < 188) continue; P(x, 127, AT_ORO[1]); P(x, 128, AT_ORO[3]); P(x, 132, AT_ORO[2]); if (x % 10 === 0 || x === 132 || x === 188) for (let y = 126; y < 136; y++) { P(x, y, AT_ORO[2]); P(x + 1, y, AT_ORO[4]); } if (x % 10 === 0) P(x, 125, AT_ORO[0]); }
  // el reflejo de todo en el suelo pulido (atenuado y rojizo)
  for (let y = 136; y < 180; y++) { const ys = 2 * 135 - y; if (ys < 44) break; for (let x = 0; x < 320; x++) { const s = B[ys * 320 + x]; B[y * 320 + x] = a_mez(B[y * 320 + x], s, 0.32 - (y - 136) * 0.006); } }
}

// el pebetero de bronce sobre su trípode (en las esquinas de abajo), con las brasas y el humo de incienso
function a_pebetero(R, t, x, d) {
  const { pset } = R;
  for (let y = 160; y < 180; y++) { pset(x - 5 + Math.round((y - 160) * -0.15), y, AT_ORO[3]); pset(x + 5 + Math.round((y - 160) * 0.15), y, AT_ORO[3]); pset(x, y, AT_ORO[2]); }
  for (let j = 0; j < 7; j++) for (let i = -8 + j; i <= 8 - j; i++) pset(x + i, 159 - 6 + j, j === 0 ? AT_ORO[0] : i * d < -2 ? AT_ORO[1] : i * d > 3 ? AT_ORO[4] : AT_ORO[2]);
  for (let i = -6; i <= 6; i++) pset(x + i, 152, h(i, Math.floor(t * 5), 105) < 0.5 ? AP.luz[1] : AP.luz[2]);
  for (let j = 1; j < 34; j++) { const xx = Math.round(x + Math.sin(t * 0.8 + j * 0.3) * (j * 0.15) - d * j * 0.2), yy = 151 - j; if (((j + Math.floor(t * 5)) % 3) !== 0) pset(xx, yy, a_mez(R.pget(xx, yy), hex('#e8d8d0'), 0.5 - j * 0.012)); }
}

function a_altar(R, t, o) {
  a_fijo(R, 'altar', (B, m) => a_altarFijo(R, B, m));
  const { pset } = R;
  for (const [x, k] of [[30, 0], [272, 1]]) { const fl = Math.sin(t * 7 + k * 2) * 0.5 + Math.sin(t * 11 + k) * 0.5; R.halo(x, 90, 34 + fl * 3, a_hx(['#b8502e', '#d86a3a', '#f08a4a', '#ffb070']), 0.9); a_llama(R, t, x, 92, 12, k); }
  // el fuego del cuenco del altar, sus chispas y el humo
  R.halo(107, 128, 30, a_hx(['#c8603a', '#f0904a', '#ffc070']), 0.7);
  a_llama(R, t, 107, 139, 18, 3); a_llama(R, t, 100, 139, 11, 4); a_llama(R, t, 114, 139, 12, 5);
  for (let k = 0; k < 6; k++) { const f = ((t * 0.7 + k / 6) % 1), x = Math.round(107 + Math.sin(k * 2.3 + t) * 6 * f), y = Math.round(126 - f * 40); if (f < 0.85) pset(x, y, f < 0.5 ? AP.luz[0] : AP.luz[2]); }
  for (let j = 0; j < 60; j++) { const xx = Math.round(107 + Math.sin(t * 0.9 + j * 0.22) * (j * 0.15) + j * 0.15), yy = 118 - j; if (((j + Math.floor(t * 6)) % 3) !== 0) for (let w = -1; w <= 1; w++) pset(xx + w, yy, a_mez(R.pget(xx + w, yy), hex('#e8d0c0'), 0.35 - j * 0.005)); }
  // los grabados de la columna destellan con la luz que tiembla
  { const sw = ((t * 18) % 200) - 20; for (let y = 36; y < 166; y++) for (let x = 198; x <= 230; x++) if (Math.abs(y - sw) < 1 && (x + y) % 2) pset(x, y, a_mez(R.pget(x, y), hex('#fff0c0'), 0.6)); }
  return { suelo: 168, libre: [20, 300], zonas: [[20, 56], [156, 190], [238, 300]], altar: [64, 150, 150], cuenco: [107, 140], columna: [196, 232], antorchas: [[30, 90], [272, 90]] };
}

function a_altarFijo(R, B, meta) {
  const P = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && x < 320 && y >= 0 && y < 180) B[y * 320 + x] = c; };
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { let c;
    if (y < 14) c = a_rampa(AT_OR.slice(3, 6), 0.6 + (h(x >> 3, y >> 2, 110) - 0.5) * 0.2, x, y);   // lo alto, en penumbra tranquila
    else if (y < 26) { const j = y - 14; c = j === 0 ? AT_ORO[0] : j === 11 ? AT_ORO[3] : AT_ORO[2]; const px = x % 10;   // el friso: una greca de meandros
      if (j >= 3 && j <= 8 && ((j === 3 && px < 8) || (j === 8 && px > 1) || (px === 7 && j < 7) || (px === 2 && j > 4) || (j === 5 && px >= 2 && px <= 5))) c = AT_ORO[4]; if (x >= 270 && y <= 44) c = a_mez(c, AT_OR[3], 0.5); }
    else if (y < 168) { const px = (x + 5) % 26, py = (y - 26) % 16, f = a_cl(0.35 + (h((x + 5) / 26 | 0, (y - 26) / 16 | 0, 111) - 0.5) * 0.35 + (y - 26) / 300);   // las placas grandes de oricalco
      c = px === 0 || py === 0 ? AT_OR[5] : px === 1 || py === 1 ? AT_OR[1] : px === 25 || py === 15 ? AT_OR[4] : (px === 4 || px === 21) && (py === 4 || py === 11) ? AT_OR[0] : a_rampa(AT_OR.slice(1, 5), f, x, y);
      if (x >= 270 && y <= 46) c = a_mez(c, AT_OR[3], 0.55); if (y > 160) c = a_mez(c, hex('#2a0e08'), (y - 160) / 12); }
    else { const u = (x - 160) / (y - 120) * 4, k = u - Math.floor(u); c = k < 0.06 || y === 172 || y === 177 ? AT_OR[5] : a_rampa(AT_OR.slice(1, 5), 0.3 + (h(Math.floor(u), y > 172 ? 1 : 0, 112) - 0.5) * 0.4, x, y); }
    B[y * 320 + x] = c; }
  // un gran disco de bronce colgado con el tridente en relieve (sin letras)
  for (let y = 46; y < 86; y++) for (let x = 100; x < 140; x++) { const d = Math.hypot(x - 120, y - 66); if (d > 17) continue; P(x, y, d > 15.5 ? AT_ORO[3] : d > 14.5 ? AT_ORO[0] : a_rampa(AT_ORO.slice(1, 4), a_cl(0.3 + (x - 120 + y - 66) / 40), x, y)); }
  for (let y = 56; y < 78; y++) P(120, y, AT_ORO[4]); for (const dx of [-4, 4]) for (let y = 56; y < 62; y++) P(120 + dx, y, AT_ORO[4]); for (let x = 116; x <= 124; x++) P(x, 62, AT_ORO[4]); P(120, 55, AT_ORO[4]); P(116, 55, AT_ORO[4]); P(124, 55, AT_ORO[4]);
  for (let x = 119; x <= 121; x++) P(x, 46, AT_ORO[3]); for (let y = 30; y < 47; y++) P(120, y, AT_ORO[3]);
  // los soportes de las antorchas
  for (const x of [30, 272]) { for (let y = 93; y < 106; y++) { P(x, y, AT_ORO[2]); P(x + 1, y, AT_ORO[3]); } for (let i = -3; i <= 4; i++) { P(x + i - 1, 92, AT_ORO[1]); P(x + i - 1, 93, AT_ORO[3]); } }
  // LA COLUMNA DE ORICALCO con las leyes grabadas: grecas, rombos y puntos en filas, nunca letras
  for (let y = 22; y < 168; y++) for (let x = 190; x <= 238; x++) { const cap = y < 34, base = y > 160, w = cap ? 24 : base ? 22 : 17, d = (x - 214) / w; if (Math.abs(d) > 1) continue;
    let c;
    if (cap) c = y === 22 ? AT_ORO[0] : y === 33 ? AT_ORO[3] : (y > 25 && y < 31 && Math.abs(Math.abs(d) - 0.7) < 0.08) ? AT_ORO[3] : a_rampa(AT_ORO.slice(0, 4), a_cl(0.2 + (d + 1) * 0.4), x, y);
    else if (base) c = y === 161 ? AT_ORO[0] : a_rampa(AT_ORO.slice(1, 5), a_cl(0.2 + (d + 1) * 0.4), x, y);
    else { c = a_rampa(AT_OR, a_cl(0.1 + (d + 1) * 0.42), x, y); const fila = Math.floor((y - 36) / 7), fy = (y - 36) % 7, px = x - 199;
      if (y >= 36 && y < 158 && px >= 0 && px <= 30 && Math.abs(d) < 0.88) { const tipoF = fila % 3; let g = false;
        if (tipoF === 0) g = (fy === 1 && px % 6 < 5) || (fy === 4 && px % 6 > 1) || (fy > 1 && fy < 4 && (px % 6 === 4 || px % 6 === 2)) || (fy === 3 && px % 6 === 3);   // la greca
        else if (tipoF === 1) g = fy > 0 && fy < 6 && Math.abs((px % 6) - 3) + Math.abs(fy - 3) === 2;   // los rombos
        else g = (fy === 3 && px % 3 === 1) || (fy === 1 && px % 9 === 4) || (fy === 5 && px % 9 === 0);   // los puntos
        if (g) { c = AT_OR[5]; P(x, y + 1, AT_OR[0]); }
        if (fy === 6) c = a_mez(c, AT_OR[5], 0.4); } }
    P(x, y, c); }
  // EL ALTAR: zócalo, bloque de mármol con cuernos en las esquinas, banda de oro con rombos, tapa; encima el cuenco
  // de bronce sobre su trípode, una copa de oro y ramas de laurel
  for (let y = 150; y < 168; y++) for (let x = 64; x <= 150; x++) { const j = y - 150; let c = x > 145 ? AP.piedra[2] : x < 67 ? AP.piedra[0] : AP.piedra[1];
    if (j >= 5 && j <= 9) { c = j === 5 ? AT_ORO[0] : j === 9 ? AT_ORO[3] : AT_ORO[1]; if (j > 5 && j < 9 && Math.abs(((x - 64) % 8) - 4) + Math.abs(j - 7) === 2) c = AT_ORO[3]; }
    if (j === 17) c = AP.piedra[3]; if (h(x, y, 113) < 0.05 && !(j >= 5 && j <= 9)) c = AP.piedra[2]; P(x, y, c); }
  for (let x = 60; x <= 154; x++) { P(x, 148, AP.piedra[0]); P(x, 149, x > 150 ? AP.piedra[3] : AP.piedra[2]); }
  for (const cx of [62, 152]) for (let j = 0; j < 4; j++) { P(cx, 147 - j, AP.piedra[j === 3 ? 2 : 0]); P(cx + (cx < 100 ? 1 : -1), 147 - j, AP.piedra[1]); }
  for (let j = 0; j < 8; j++) { P(101 - j * 0.4, 147 - j, AT_ORO[3]); P(113 + j * 0.4, 147 - j, AT_ORO[3]); P(107, 147 - j, AT_ORO[2]); }
  for (let j = 0; j < 5; j++) for (let i = -10 + j; i <= 10 - j; i++) P(107 + i, 139 + j, j === 0 ? AT_ORO[0] : i < -3 ? AT_ORO[1] : i > 4 ? AT_ORO[4] : AT_ORO[2]);
  for (let i = -6; i <= 6; i++) P(107 + i, 138, h(i, 1, 114) < 0.5 ? AP.luz[1] : AP.luz[2]);
  for (let i = -3; i <= 3; i++) { P(141 + i, 147, i < 0 ? AT_ORO[1] : AT_ORO[2]); if (Math.abs(i) < 3) P(141 + i, 146, AT_ORO[0]); } P(141, 145, AT_ORO[3]);
  for (let k = 0; k < 7; k++) { const x = 70 + k * 3, y = 147 - (k % 2); P(x, y, hex('#3a5a2a')); P(x + 1, y - 1, hex('#6a8a3a')); P(x + 1, y, hex('#4a6a2e')); }
  // el reflejo en el suelo pulido
  for (let y = 169; y < 180; y++) { const ys = 2 * 168 - y; for (let x = 0; x < 320; x++) B[y * 320 + x] = a_mez(B[y * 320 + x], B[ys * 320 + x], 0.3); }
}

// alturas: cielo y mar a la izquierda (horizonte y 66), colina con el templo (cima y 60), muralla de oricalco (y_o(x)
// .. +8), muralla de estaño (y 78–90), casas (y 84–98), camino del puente con su pretil (y 98–104), muro de bronce con
// el túnel (y 104–132), agua del canal (y 132–), cubierta (trapecio: proa en y 158 de x 60 a 260)
const AC_AGUA = 132, AC_HOR = 66;

const ac_colina = (x) => 60 + ((x - 205) / 80) ** 2 * 18;

const ac_oric = (x) => 70 + ((x - 205) / 120) ** 2 * 6;

const ac_arco = (x, y) => { const d = Math.abs(x - 160); if (y >= 120) return d <= 28; if (y < 106) return false; return d <= 28 * Math.sqrt(1 - ((120 - y) / 14) ** 2); };

const ac_cubierta = (x, y) => y >= 158 && x >= 60 - (y - 158) * 4.3 && x <= 260 + (y - 158) * 4.3;

function a_canal(R, t, o) {
  const noche = o.hora === 'noche', ola = a_cl(o.ola ?? 0);
  const meta = a_fijo(R, 'canal:' + (noche ? 'n' : 'a'), (B, m) => a_canalFijo(R, B, m, noche));
  const { pset } = R, tipo = meta.tipo, B = R.buf, F = meta.fijo;
  if (noche) for (const [x, y, f] of meta.estrellas) { const s = Math.sin(t * (1.5 + f) + f * 9); if (s > 0.2) pset(x, y, s > 0.8 ? hex('#ffffff') : hex('#9aa8d8')); }
  a_nubes(R, t, tipo, noche ? AP.nubeN : AP.nube, [[40, 30, 1.3, 0.8], [200, 36, 1.1, 0.7], [130, 22, 2.8, 1.0], [260, 26, 2.4, 0.9], [10, 16, 4.4, 1.2]]);
  // la ola, si la hay: una pared de agua que se levanta detrás de la ciudad (solo en el cielo y el mar)
  if (ola > 0) for (let x = 0; x < 320; x++) { const yc = Math.round(Math.max(x > 250 ? 46 + (x - 250) * 0.3 : 0, AC_HOR - ola * 62 + Math.sin(x * 0.12 + t) * 2 + Math.sin(x * 0.37 - t * 1.4)));
    for (let y = Math.max(0, yc - 3); y < 90; y++) { const i = y * 320 + x; if (tipo[i] !== 0 && tipo[i] !== 1) continue; const s = (y - yc) / Math.max(4, AC_HOR - yc);
      B[i] = y < yc ? (h(x, y, Math.floor(t * 7)) < 0.4 * (y - yc + 4) / 4 ? AP.espuma[0] : B[i]) : y < yc + 2 ? AP.espuma[h(x, y, Math.floor(t * 6)) < 0.7 ? 0 : 1] : y < yc + 4 ? AP.ola[0] : a_rampa(noche ? AP.ola.slice(0, 4) : [AP.ola[5], AP.ola[4], AP.ola[3], AP.ola[2], AP.ola[1]], s + (h(x >> 1, (y + Math.floor(t * 8)) >> 2, 80) - 0.5) * 0.2, x, y); } }
  // gaviotas sobre el canal
  for (let k = 0; k < 3; k++) { const x = Math.round(((40 + k * 90 + t * (6 + k * 2)) % 360) - 20), y = Math.round(40 + k * 9 + Math.sin(t * 0.7 + k) * 4), b = Math.floor(t * 5 + k) % 3 === 0 ? 1 : 0, c = noche ? hex('#c8d0e0') : hex('#3a2a40'); if (x > 262 && y < 48) continue;
    for (let i = -3; i <= 3; i++) pset(x + i, y - (Math.abs(i) === 3 ? 1 - b : Math.abs(i) >= 1 ? b : 0), c); pset(x, y + 1, c); }
  // el camino del sol en el mar de la izquierda
  for (let y = AC_HOR + 1; y < 92; y++) for (let x = 30; x <= 76; x++) { const i = y * 320 + x; if (tipo[i] === 1 && Math.abs(x - 52) < 2 + (y - AC_HOR) * 0.8 && h(x >> 1, y, Math.floor(t * 4 + h(x, y, 3) * 4)) < 0.22) pset(x, y, noche ? hex('#c8d8f0') : hex('#fff0c0')); }
  // el templo arriba: resplandor que late y destellos
  const pul = Math.sin(t * 1.6) * 0.5 + 0.5;
  for (let k = 0; k < 5; k++) { const [x, y] = [[184, 40], [205, 28], [226, 40], [190, 52], [220, 52]][k], tw = Math.sin(t * 2.2 + k * 1.9); if (tw > 0.8) { const c = hex('#fffbe8'); pset(x, y - 1, c); pset(x, y - 2, c); pset(x - 1, y - 1, c); pset(x + 1, y - 1, c); pset(x, y - 3, hex('#ffe8a0')); pset(x - 2, y - 1, hex('#ffe8a0')); pset(x + 2, y - 1, hex('#ffe8a0')); } }
  { const sw = ((t * 20) % 80) - 10; for (let y = 30; y < 60; y++) for (let x = 182; x <= 228; x++) if (Math.abs((x - 182) + (y - 30) * 0.6 - sw) < 1 && meta.metal[y * 320 + x]) pset(x, y, hex('#ffffff')); }
  for (let y = 46; y < 60; y++) for (let x = 201; x <= 209; x++) if (meta.puerta[y * 320 + x]) pset(x, y, h(x, y, Math.floor(t * 6)) < 0.3 + pul * 0.2 ? AP.muroO[0] : AP.muroO[1]);
  // la muralla de oricalco: brilla rojo como el fuego, a golpes
  for (let x = 108; x < 320; x++) { const y0 = Math.round(ac_oric(x)); for (let y = y0; y < y0 + 3; y++) if (tipo[y * 320 + x] === 5 && (h(x >> 1, y, Math.floor(t * 7)) < 0.18 || Math.sin(t * 2.6 - x * 0.09) > 0.9)) pset(x, y, AP.muroO[0]); }
  // el destello que cruza la muralla de estaño y las placas de bronce
  { const g = ((t * 40) % 480) - 80; for (let y = 78; y < 132; y++) for (let x = Math.max(0, Math.round(g - (y - 78) * 0.5) - 2); x <= Math.min(319, Math.round(g - (y - 78) * 0.5) + 1); x++) { const i = y * 320 + x; if (tipo[i] === 6 || tipo[i] === 7) pset(x, y, tipo[i] === 6 ? hex('#ffffff') : hex('#ffe8b0')); } }
  // las luces de las ventanas y las antorchas
  for (const [x, y, f] of meta.ventanas) { if (f > (noche ? 0.9 : 0.25)) continue; if (Math.sin(t * (2 + f * 3) + f * 40) > -0.85) { pset(x, y, AP.luz[1]); pset(x, y + 1, AP.luz[2]); } }
  if (noche) for (const [x, y, f] of meta.antorchas) { const fl = Math.sin(t * 9 + f * 30) * 0.5 + Math.sin(t * 13 + f * 11) * 0.5; R.halo(x, y, 7, a_hx(['#5a3020', '#a85a2a', '#ffb050']), 1.0); pset(x, y, fl > 0 ? AP.luz[0] : AP.luz[1]); pset(x, y - 1, fl > 0.3 ? AP.luz[1] : AP.luz[2]); pset(x + (fl > 0 ? 1 : -1), y - 2, AP.luz[2]); }
  // los banderines de las casas al viento
  for (const [x, y] of [[30, 84], [118, 83], [236, 84], [298, 83]]) { for (let j = 0; j < 9; j++) pset(x, y + j, hex('#5a3a22')); for (let i = 1; i <= 6; i++) { const yy = y + Math.round(Math.sin(t * 6 - i * 0.9) * (i / 5)); pset(x + i, yy, i < 3 ? hex('#e04a3a') : hex('#c03a2a')); pset(x + i, yy + 1, i % 2 ? hex('#2a5aa8') : hex('#c03a2a')); } }
  // la gente que cruza el camino del puente (asoma de cintura para arriba sobre el pretil) y un carro con su asno
  for (let k = 0; k < 5; k++) { const d = k % 2 ? -1 : 1, v = 5 + k * 1.3, x = Math.round(d > 0 ? ((t * v + k * 83) % 360) - 20 : 340 - ((t * v + k * 71) % 360)), y = 101, col = [hex('#e8e0d0'), hex('#c04a3a'), hex('#2a5aa8'), hex('#e8b830'), hex('#6a8a4a')][k], pa = Math.floor(t * 5 + k) % 2;
    for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) pset(x + i, y - j, i === (d > 0 ? 2 : 0) ? a_mez(col, hex('#2a1a24'), 0.3) : col); pset(x + 1, y - 4, hex('#e8b088')); pset(x + (d > 0 ? 2 : 0), y - 4, hex('#e8b088')); pset(x + 1, y - 5, k % 2 ? hex('#2a1a14') : hex('#4a3a2a')); pset(x, y - 5, k % 2 ? hex('#2a1a14') : hex('#4a3a2a')); if (k === 3) { pset(x + 1, y - 6, hex('#d8c8a0')); pset(x, y - 6, hex('#d8c8a0')); pset(x + 2, y - 6, hex('#d8c8a0')); }
    pset(x + (pa ? 3 : -1) * (d > 0 ? 1 : 1), y - 2, hex('#e8b088')); }
  { const x = Math.round(((t * 4) % 380) - 30), y = 101, pa = Math.floor(t * 4) % 2;
    for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) pset(x + i, y - j, j === 0 ? hex('#5a4a44') : hex('#8a7a70')); pset(x + 6, y - 3, hex('#8a7a70')); pset(x + 7, y - 3, hex('#8a7a70')); pset(x + 7, y - 4, hex('#5a4a44')); pset(x + 6, y - 5, hex('#5a4a44')); pset(x + 1, y - 3, hex('#3a2a24'));
    for (let i = -11; i <= -2; i++) for (let j = 0; j < 4; j++) pset(x + i, y - j, j === 3 ? hex('#c8a060') : (i + j) % 3 === 0 ? hex('#7a4a2a') : hex('#a8703e')); pset(x - 9 + pa, y - 4, hex('#d8b060')); pset(x - 5, y - 4, hex('#c04a3a')); }
  // el agua del canal: refleja el muro (con ondas que lo mecen), se oscurece hacia nosotros, brillos y la estela
  for (let y = AC_AGUA; y < 180; y++) { const off = Math.sin(y * 0.9 + t * 3) * (1 + (y - AC_AGUA) * 0.06), yr = 2 * AC_AGUA - y - 1, u = (y - AC_AGUA) / 48;
    for (let x = 0; x < 320; x++) { const i = y * 320 + x; if (tipo[i] !== 2) continue; const xs = Math.max(0, Math.min(319, Math.round(x + off))), src = yr >= 0 ? F[yr * 320 + xs] : F[xs];
      let c = a_mez(src, a_rampa(noche ? a_hx(['#1a2848', '#121e3a', '#0c162e']) : a_hx(['#5a6a98', '#3e5488', '#2e4274']), u, x, y), 0.45 + u * 0.3);
      if (h(x >> 2, y, Math.floor(t * 3 + h(x, y, 81) * 3)) < 0.06) c = noche ? hex('#8a9ac8') : hex('#ffd8a8'); else if (((x + Math.floor(t * 8)) >> 2) % 9 === 0 && (y & 3) === 0) c = a_mez(c, hex('#ffffff'), 0.25);
      B[i] = c; } }
  // la barca que se mete en el túnel (de popa, a remo, con la vela recogida), recortada a la boca del arco
  { const f = ((t / 14) % 1), y = Math.round(156 - f * 26), x = 160 + Math.round(Math.sin(f * 3) * 3), s = 1 - f * 0.45;
    const P = (xx, yy, c) => { if (yy < AC_AGUA || ac_arco(xx, yy)) pset(xx, yy, c); };
    const w = Math.round(9 * s), rem = Math.floor(t * 2.5) % 2;
    for (let i = -w; i <= w; i++) { P(x + i, y, AP.madera[3]); P(x + i, y - 1, i < 0 ? AP.madera[1] : AP.madera[2]); P(x + i, y - 2, i < 0 ? AP.madera[0] : AP.madera[1]); }
    for (let k = 1; k < 6; k++) { P(x - w - k, y + Math.round(k * 0.4), AP.espuma[1]); P(x + w + k, y + Math.round(k * 0.4), AP.espuma[1]); }
    for (const r of [-Math.round(4 * s), Math.round(4 * s)]) { P(x + r, y - 3, hex('#e8e0d0')); P(x + r, y - 4, hex('#e8e0d0')); P(x + r, y - 5, hex('#e8b088')); P(x + r, y - 6, hex('#3a2a1a'));
      const sg = r < 0 ? -1 : 1; for (let k = 1; k <= Math.round(6 * s); k++) P(x + r + sg * k, y - 3 + (rem ? k >> 1 : -(k >> 2)), AP.madera[2]); }
    for (let j = 3; j < 3 + Math.round(9 * s); j++) P(x, y - j, AP.madera[3]); for (let i = -2; i <= 2; i++) P(x + i, y - 3 - Math.round(9 * s), AP.vela[1]); }
  return { suelo: 166, libre: [40, 280], templo: [205, 44], sol: noche ? null : [52, 50], luna: noche ? [48, 30] : null, horizonte: AC_HOR, tunel: [132, 188, 106, 132], puente: 101, agua: AC_AGUA, cubierta: [158, 180] };
}

function a_canalFijo(R, B, meta, noche) {
  const tipo = new Uint8Array(320 * 180); meta.tipo = tipo; meta.ventanas = []; meta.antorchas = []; meta.estrellas = []; meta.metal = new Uint8Array(320 * 180); meta.puerta = new Uint8Array(320 * 180);
  const P = (x, y, c, tp = 3) => { x = Math.round(x); y = Math.round(y); if (c == null || x < 0 || x > 319 || y < 0 || y > 179) return; B[y * 320 + x] = c; tipo[y * 320 + x] = tp; };
  const sx = 52, sy = 50;
  // el cielo, el mar de la izquierda y la colina de la isla central con su arboleda
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x; let c, tp = 3;
    if (y < AC_HOR && (x < 108 || y < ac_colina(x))) { tp = 0; c = a_rampa(noche ? AP.cieloN : AP.cielo, noche ? y / AC_HOR : y / AC_HOR * 0.95 + 0.3 * a_cl(1 - Math.hypot(x - sx, (y - sy) * 1.6) / 120), x, y); }
    else if (x < 108 || y < ac_colina(x)) { tp = 1; const u = (y - AC_HOR) / 30; c = a_rampa(noche ? a_hx(['#2a3460', '#1e2850', '#162040']) : AP.mar, Math.pow(u, 0.7) * 0.75, x, y); if (h(x >> 2, y, 82) < 0.12) c = AP.mar[Math.max(0, Math.round(u * 4) - 1)]; }
    else { const d = y - ac_colina(x), k = h(x >> 1, y >> 1, 83); c = a_rampa(AP.pasto, a_cl(0.15 + d / 20 + (x - 205) / 160 + (k - 0.5) * 0.4), x, y); if (d < 1) c = AP.pasto[0]; }
    B[i] = c; tipo[i] = tp; }
  if (!noche) { const prev = R.usar(B); R.halo(sx, sy, 34, a_hx(['#ffb070', '#ffc880', '#ffe0a0', '#fff0c8']), 1.0); R.usar(prev); for (let y = sy - 10; y <= sy + 10; y++) for (let x = sx - 10; x <= sx + 10; x++) { const d = Math.hypot(x - sx, y - sy); if (tipo[y * 320 + x] !== 0) continue; if (d < 8.5) B[y * 320 + x] = d < 7.5 ? hex('#fffbe0') : hex('#ffe8a0'); } }
  else { for (let y = 20; y <= 40; y++) for (let x = 38; x <= 58; x++) { const d = Math.hypot(x - 48, y - 30); if (d < 7.5) B[y * 320 + x] = d > 6.5 ? hex('#c8d0e0') : (h(x >> 1, y >> 1, 28) < 0.2 ? hex('#c8ccd8') : hex('#eef0f6')); }
    for (let k = 0; k < 70; k++) { const x = Math.floor(h(k, 1, 84) * 320), y = Math.floor(h(k, 2, 84) * 60); if (tipo[y * 320 + x] === 0 && Math.hypot(x - 48, y - 30) > 11 && !(x >= 274 && y <= 46)) meta.estrellas.push([x, y, h(k, 3, 84)]); } }
  // la arboleda sagrada de la colina: cipreses y olivos
  for (const [x, k] of [[128, 1], [140, 0], [152, 1], [166, 0], [176, 1], [236, 1], [246, 0], [258, 1], [270, 0], [284, 1], [300, 0], [312, 1]]) { const y = Math.round(Math.min(ac_oric(x) - 1, ac_colina(x) + 7));
    if (k) for (let j = 0; j < 10; j++) { const w = j < 2 ? 0 : j < 7 ? 1 : 0; for (let i = -w; i <= w + 1; i++) P(x + i, y - j, i <= -w + 0 && j > 1 ? AP.arbol[1] : i > w ? AP.arbol[3] : AP.arbol[2]); }
    else { for (let j = -3; j <= 3; j++) for (let i = -4; i <= 4; i++) if (i * i / 16 + j * j / 9 < 1) P(x + i, y - 4 + j, i + j < -2 ? AP.arbol[1] : i + j > 2 ? AP.arbol[3] : AP.arbol[2]); P(x, y, hex('#4a3428')); P(x, y - 1, hex('#4a3428')); } }
  // EL TEMPLO de plata y oro en lo alto (centro x 205): escalinata, columnata, puerta de oricalco, frontón y tejado
  { const cx = 205, M = (x, y, c, pu) => { P(x, y, noche ? a_mez(c, hex('#4a3050'), 0.25) : c); meta.metal[y * 320 + x] = 1; if (pu) meta.puerta[y * 320 + x] = 1; };
    for (let y = 56; y <= 60; y++) for (let x = cx - 24; x <= cx + 24; x++) P(x, y, x > cx + 20 ? AP.piedra[2] : y % 2 ? AP.piedra[0] : AP.piedra[2]);
    for (let y = 42; y <= 55; y++) for (let x = cx - 20; x <= cx + 20; x++) { const k = (x - cx + 20) % 4; M(x, y, x > cx + 16 ? hex('#9aa0b8') : k === 3 ? hex('#8a90a8') : k === 0 ? hex('#f8faff') : hex('#d8dcea')); }
    for (let x = cx - 20; x <= cx + 20; x++) { M(x, 41, hex('#fff0a0')); M(x, 40, hex('#e8b830')); M(x, 55, hex('#b8bcd0')); }
    for (let y = 45; y <= 55; y++) for (let x = cx - 4; x <= cx + 4; x++) M(x, y, Math.abs(x - cx) === 4 || y === 45 ? hex('#5a2a1a') : y < 49 ? AP.muroO[1] : AP.muroO[2], Math.abs(x - cx) < 4 && y > 45);
    for (let y = 26; y <= 39; y++) for (let x = cx - 23; x <= cx + 23; x++) { const w = (y - 26) / 13 * 23; if (Math.abs(x - cx) > w + 0.5) continue; const borde = Math.abs(x - cx) > w - 1.5 || y === 39;
      M(x, y, borde ? (x < cx ? hex('#fff0a0') : hex('#c89020')) : hex('#dce0ea')); }
    for (const [x, y] of [[cx, 30], [cx, 31], [cx, 32], [cx, 33], [cx - 2, 31], [cx + 2, 31], [cx - 2, 30], [cx + 2, 30], [cx, 29], [cx - 9, 36], [cx - 8, 35], [cx - 7, 36], [cx + 9, 36], [cx + 8, 35], [cx + 7, 36]]) M(x, y, hex('#c89020'));
    for (const [x, y] of [[cx - 23, 39], [cx + 23, 39], [cx, 26]]) { M(x, y - 1, hex('#fff0a0')); M(x, y - 2, hex('#e8b830')); M(x, y - 3, hex('#fff0a0')); }
    meta.antorchas.push([cx - 26, 54, 0.1], [cx + 26, 54, 0.6]); }
  // la muralla de oricalco al pie de la colina (y su cara en sombra, almenas y torres)
  for (let x = 108; x < 320; x++) { const y0 = Math.round(ac_oric(x)); for (let y = y0 - 1; y < y0 + 9; y++) { const j = y - y0, alm = j === -1 && (x % 5 < 3);
      if (j === -1 && !alm) continue; P(x, y, j <= 0 ? AP.muroO[0] : j < 3 ? AP.muroO[2] : (x % 7 === 0 || j === 5) ? AP.muroO[4] : (x < 200 ? AP.muroO[2] : AP.muroO[3]), 5); } }
  for (const x of [118, 170, 240, 300]) { const y0 = Math.round(ac_oric(x)); for (let y = y0 - 6; y < y0 + 8; y++) for (let i = -3; i <= 3; i++) P(x + i, y, y < y0 - 4 && (x + i) % 2 ? null : i === 3 ? AP.muroO[4] : i < -1 ? AP.muroO[1] : AP.muroO[2], 5); }
  // la muralla de estaño: almenas, cara de planchas con juntas, torres con sus troneras
  for (let x = 0; x < 320; x++) for (let y = 78; y < 92; y++) { const j = y - 78; if (j < 2 && x % 6 >= 3) continue;
    P(x, y, j < 2 ? AP.muroE[0] : j === 2 ? AP.muroE[0] : (x % 12 === 0 || j === 8) ? AP.muroE[3] : (h(x >> 2, j >> 2, 85) < 0.3 ? AP.muroE[2] : AP.muroE[1]), 6); }
  for (const x of [22, 96, 214, 290]) { for (let y = 70; y < 92; y++) for (let i = -6; i <= 6; i++) { if (y < 72 && (x + i) % 3 === 0) continue; P(x + i, y, y < 72 ? AP.muroE[0] : i > 4 ? AP.muroE[3] : i < -3 ? AP.muroE[0] : AP.muroE[1], 6); }
    for (let y = 76; y < 81; y++) P(x, y, hex('#2a2e3a')); meta.antorchas.push([x - 4, 74, h(x, 1, 86)]); }
  // las casas del anillo de tierra, entre la muralla de estaño y el camino: blancas, rojas, con tejado o azotea, ventanas
  for (let x = 2; x < 318;) { const w = 9 + Math.floor(h(x, 2, 87) * 7), hh = 8 + Math.floor(h(x, 3, 87) * 6), yb = 98, kind = h(x, 4, 87), pared = kind < 0.6 ? AP.casa : kind < 0.85 ? AP.casaR : AP.casaN, plana = h(x, 5, 87) < 0.4;
    if (h(x, 6, 87) < 0.18) { for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) if (i * i + j * j < 17) P(x + 4 + i, yb - 7 + j, i + j < -2 ? AP.arbol[1] : i + j > 2 ? AP.arbol[3] : AP.arbol[2]); x += 10; continue; }
    for (let j = 0; j < hh; j++) for (let i = 0; i < w; i++) P(x + i, yb - j, i === w - 1 ? pared[3] : i === 0 ? pared[0] : (h(x + i, j, 88) < 0.08 ? pared[2] : pared[1]));
    const yt = yb - hh; if (plana) { for (let i = -1; i <= w; i++) { P(x + i, yt, AP.casa[0]); P(x + i, yt - 1, i === w ? AP.casa[2] : AP.casa[1]); } if (h(x, 7, 87) < 0.5) for (let i = 1; i < w - 1; i++) P(x + i, yt - 2, i % 3 ? hex('#4a8a3a') : hex('#d84a3a')); }
    else for (let j = 0; j < 4; j++) for (let i = -1 + j; i <= w - j; i++) P(x + i, yt - j, j === 0 ? AP.teja[2] : (i + j) % 2 ? AP.teja[1] : AP.teja[0]);
    for (let i = 2; i < w - 2; i += 4) { P(x + i, yb - hh + 3, hex('#3a2a30')); P(x + i + 1, yb - hh + 3, hex('#3a2a30')); P(x + i, yb - hh + 4, hex('#5a3a3a')); P(x + i + 1, yb - hh + 4, hex('#5a3a3a')); meta.ventanas.push([x + i, yb - hh + 3, h(x, i, 89)]); }
    x += w + 1 + Math.floor(h(x, 8, 87) * 3); }
  // el camino del puente con su pretil de piedra (y 98–104)
  for (let x = 0; x < 320; x++) { for (let y = 99; y < 102; y++) P(x, y, AP.calle[y === 99 ? 2 : 1]); P(x, 102, AP.piedra[0]); P(x, 103, x % 9 === 0 ? AP.piedra[3] : AP.piedra[1]); P(x, 104, AP.piedra[2]); P(x, 105, AP.piedra[3]); }
  // el muro de bronce del anillo, con el túnel: placas de 12 × 8 con juntas y remaches, la luz del ocaso de la izquierda
  for (let y = 106; y < AC_AGUA; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x;
    if (ac_arco(x, y)) {   // dentro del túnel: penumbra que converge hacia la boca del otro lado, iluminada
      const dx = Math.abs(x - 160), lejos = dx <= 7 && y >= 116, mur = (y - 106) / 26;
      let c;
      if (lejos) c = y < 125 ? a_rampa(noche ? AP.cieloN : a_hx(['#f8a060', '#ffc070', '#ffd890']), (y - 116) / 9, x, y) : (h(x, y, 90) < 0.3 ? hex('#ffe0a0') : hex('#e89060'));
      else { const prof = 1 - dx / 28; c = a_rampa(a_hx(['#5a3a2a', '#3a2620', '#24181a', '#140e14']), a_cl(prof * 1.1 + mur * 0.2), x, y); if (Math.abs(dx - (7 + (y - 106) * 0.8)) < 0.6 && y < 120) c = hex('#4a3026'); if (y > 128 && dx < 26 && h(x, y, 91) < 0.15) c = hex('#6a4a3a'); }
      B[i] = noche ? a_mez(c, AP.noche, 0.5) : c; tipo[i] = 8; continue; }
    const d = Math.hypot((x - 160) / 31, (y - 120) / 17);
    if (d < 1.22 && y < 128 && !(Math.abs(x - 160) > 31)) { const a = Math.atan2(y - 120, x - 160), dov = Math.floor((a + Math.PI) / 0.22) % 2; B[i] = (Math.abs((a + Math.PI) % 0.22) < 0.04) ? AP.piedra[3] : dov ? AP.piedra[0] : AP.piedra[1]; tipo[i] = 3; continue; }   // las dovelas del arco
    const px = x % 12, py = (y - 106) % 8, junta = px === 0 || py === 0, remache = (px === 2 || px === 10) && (py === 2 || py === 6), luz = a_cl(0.15 + x / 420 + (h(x / 12 | 0, (y - 106) / 8 | 0, 92) - 0.5) * 0.3 + (py > 5 ? 0.15 : 0));
    let c = junta ? AP.muroB[3] : remache ? AP.muroB[0] : (px === 1 || py === 1) ? AP.muroB[0] : (px === 11 || py === 7) ? AP.muroB[2] : a_rampa(AP.muroB, luz, x, y); if (y === 106) c = AP.muroB[3]; if (y > 128) c = a_mez(c, hex('#3a2a20'), 0.35);   // la humedad del agua
    B[i] = c; tipo[i] = 7; }
  // el agua (se pinta en cada fotograma con el reflejo del muro) y la cubierta del barco: tablas que van hacia la proa
  for (let y = AC_AGUA; y < 180; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x;
    if (ac_cubierta(x, y)) { const u = (x - 160) / Math.max(1, y - 100), pl = u * 13, k = pl - Math.floor(pl), borde = !ac_cubierta(x, y - 2) || !ac_cubierta(x - 3, y) || !ac_cubierta(x + 3, y);
      let c = borde ? (x < 160 ? AP.madera[0] : AP.madera[1]) : k < 0.1 ? AP.madera[3] : a_rampa([AP.madera[0], AP.madera[1], AP.madera[2]], a_cl(0.3 + (h(Math.floor(pl), (y >> 2), 93) - 0.5) * 0.6 + (x - 160) / 600 + (h(x, y, 94) < 0.08 ? 0.4 : 0)), x, y);
      if (!borde && (y - 158) % 9 === 4 && k > 0.4 && k < 0.5) c = hex('#3a2418');   // los clavos
      B[i] = c; tipo[i] = 3; }
    else { tipo[i] = 2; B[i] = AP.agua[3]; } }
  // el codaste de proa con su espiral tallada y su ojo pintado
  for (let j = 0; j < 14; j++) { const x = 160 + Math.round(Math.sin(j / 13 * 1.4) * 3); P(x, 158 - j, AP.madera[3]); P(x + 1, 158 - j, AP.madera[1]); P(x + 2, 158 - j, AP.madera[2]); }
  for (let a = 0; a < 7; a += 0.3) { const r = 3 - a * 0.35; P(165 + Math.round(Math.cos(a) * r), 146 + Math.round(Math.sin(a) * r), AP.madera[0]); }
  P(162, 152, hex('#f0f0f0')); P(163, 152, hex('#2a4a8a'));
  meta.fijo = B.slice();
  if (noche) for (let i = 0; i < 320 * 180; i++) if (tipo[i] !== 0 && tipo[i] !== 8) B[i] = a_mez(B[i], AP.noche, 0.6);
  if (noche) meta.fijo = B.slice();
}

// la borda de popa (delante de los personajes) y el mástil con la vela recogida, sus cabos y un rollo de cuerda
function a_borda(R, t) {
  const { pset } = R, M = AP.madera;
  for (let y = 172; y < 180; y++) for (let x = 0; x < 320; x++) { const j = y - 172; pset(x, y, j === 0 ? M[0] : j === 1 ? M[1] : j === 7 ? M[3] : (h(x >> 3, j, 95) < 0.2 || (x + j * 3) % 23 === 0) ? M[3] : j < 4 ? M[1] : M[2]); }
  for (let k = 0; k < 9; k++) { const x = 30 + k * 34; pset(x, 171, M[3]); pset(x, 170, M[2]); pset(x + 1, 171, M[2]); pset(x, 169, M[1]); }
  // el rollo de cabo
  for (let r = 1; r <= 6; r++) R.anillo(249, 172, r * 1.6, r % 2 ? hex('#c8a870') : hex('#8a6a40'));
  // el mástil (x 18), la verga con la vela recogida (y 24–30, fuera de la barra del año) y los cabos
  for (let y = 22; y < 172; y++) { pset(17, y, M[0]); pset(18, y, M[1]); pset(19, y, M[2]); pset(20, y, M[3]); if (y % 11 === 0) pset(18, y, M[3]); }
  for (let x = 0; x <= 62; x++) { pset(x, 24, M[3]); pset(x, 25, M[1]); }
  for (let x = 0; x <= 60; x++) { const yy = 26 + Math.round(Math.sin(x * 0.35 + t * 0.8) * 0.6 + 1); pset(x, yy, AP.vela[0]); pset(x, yy + 1, x % 6 === 0 ? AP.vela[2] : AP.vela[1]); pset(x, yy + 2, AP.vela[2]); }
  for (const xx of [12, 30, 48]) for (let j = 26; j < 31; j++) pset(xx, j, hex('#8a6a40'));
  R.linea(62, 26, 36, 171, hex('#6a5030')); R.linea(19, 22, 0, 120, hex('#6a5030'));
  for (let j = 0; j < 4; j++) { const y = 18 + j; pset(18 + Math.round(Math.sin(t * 5 + j) * 0.5) + j, y, j % 2 ? hex('#c04a3a') : hex('#e85a40')); }
}

const BA = pal({
  tierra: '#d8c49a', tierraL: '#e8d6ae', tierraS: '#bca27a', tierraSS: '#9a805e', sombraT: '#a8916c', sombraTS: '#8e7858',
  losa: '#e8e0cc', losaL: '#f6f0e0', losaS: '#c8bca0', losaJ: '#a89a80',
  marmol: '#f2eadb', marmolL: '#fffaf0', marmolS: '#cfc2a8', marmolSS: '#a89a82', marmolK: '#7a6e5e',
  roca: '#c8a882', rocaL: '#e2c8a0', rocaS: '#a08262', rocaSS: '#806650',
  monte: '#98a0c0', monteL: '#b4bcd6', monteB: '#cad4e6', monte2: '#8a9a9a', monte2L: '#a8b4aa',
  casa: '#f0e8d6', casaS: '#c8bca6', casaO: '#e4cc9e', teja: '#c4683e', tejaS: '#8e4428', tejaL: '#e08a5a', puerta: '#5a4636',
  cipres: '#2e4a30', cipresL: '#4a6a40', arboleda: '#5e7044', arboledaS: '#43522e', arboledaL: '#7e8e5a', arboledaP: '#9aa47a',
  muro: '#c8b48e', muroS: '#a08c6a', muroL: '#e2d0ac', muroJ: '#8e7a5a',
  hoja: '#76875a', hojaS: '#55663e', hojaSS: '#3a4a2c', hojaL: '#a0ae84', hojaP: '#cad2b6', aceituna: '#2e2a22',
  corteza: '#6e5e4a', cortezaS: '#4a3e30', cortezaSS: '#33291f', cortezaL: '#94826a',
  interior: '#8a6a4c', interiorS: '#6a4e38', interiorSS: '#4e382a', rojoP: '#a03e2c', rojoPS: '#7a2c20', ocreP: '#c89a5a', ocrePL: '#dcb070',
  hierba: '#7c8c3c', hierbaL: '#a2b050', hierbaS: '#56662a', flor: '#e8d050', florR: '#d86a5a',
  tinta: '#2a2018', tintaS: '#6a5640', papiro: '#e8d8a8', papiroL: '#f6eac4', papiroS: '#ccb682', papiroSS: '#a08a5a', aguaT: '#7aa2c0', aguaTS: '#5a86aa', tintaR: '#b0402a',
  arenisca: '#d8b880', areniscaL: '#ecd29c', areniscaS: '#b48e5c', areniscaSS: '#8a6a44', areniscaK: '#6a5034',
  techo: '#1e2a5a', techoS: '#161e46', techoE: '#b8a058',
  azulEg: '#2a6aa0', azulEgL: '#4a9ac8', verdeEg: '#3a8a66', verdeEgL: '#5ab088', rojoEg: '#b0402a', rojoEgL: '#d0603a', pielEg: '#a85a34', ocreEg: '#d09a3a', blancoEg: '#f0ead8', negroEg: '#2a2420', oroEg: '#e8b838', oroEgL: '#fff0a0',
  agua: '#2a7a9a', aguaS: '#1c5c7c', aguaL: '#7ac2d8', aguaB: '#c8ecf4', loto: '#f4f4fa', lotoR: '#e8a0b4', lotoH: '#3a7a42', lotoHL: '#5aa05a',
  fuego: '#ff9a3a', fuegoL: '#ffe08a', brasa: '#c03a1a', humo: '#d8d0c8', humoS: '#b0a8a0',
  cedro: '#8a5a32', cedroL: '#b27a48', cedroS: '#5e3c22', cedroSS: '#40281a', luz: '#fff2c8',
  barro: '#b8683e', barroL: '#d88a58', barroS: '#8a4a2a', barroK: '#3a2418',
});

// tramado ordenado 4 × 4 (umbral entre 0 y 1) y mezcla de dos colores del lienzo (0xAABBGGRR) en la proporción a
const b_BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

const b_umbral = (x, y) => b_BAYER[((y & 3) << 2) | (x & 3)];

function b_mezcla(c1, c2, a) {
  const r1 = c1 & 255, g1 = (c1 >>> 8) & 255, b1 = (c1 >>> 16) & 255;
  return (0xff000000 | (Math.round(b1 + (((c2 >>> 16) & 255) - b1) * a) << 16) | (Math.round(g1 + (((c2 >>> 8) & 255) - g1) * a) << 8) | Math.round(r1 + ((c2 & 255) - r1) * a)) >>> 0;
}

// un búfer de R.nuevo() pintado una sola vez por clave (lo fijo del decorado); se guarda en el propio R
function b_fijo(R, clave, pinta) {
  const M = R.__bFijos ?? (R.__bFijos = new Map()); let b = M.get(clave);
  if (!b) { b = R.nuevo(); const prev = R.usar(b); pinta(); R.usar(prev); M.set(clave, b); }
  return b;
}

// pega un búfer fijo encima de lo que hay: los píxeles que no se pintaron (0) dejan ver lo de debajo (el cielo animado)
function b_pegar(R, b) { const B = R.buf; for (let i = 0; i < 57600; i++) { const v = b[i]; if (v) B[i] = v; } }

// oscurece o aclara (a < 0: hacia el negro; a > 0: hacia c) el píxel (x, y) del lienzo, respetando el recorte
const b_tono = (R, x, y, c, a) => R.pset(x, y, b_mezcla(R.pget(x, y), c, a));

// cielo rico (la misma receta que el cielo de Stanford del 11, sin aviones: estamos en la Antigüedad): bandas con
// transición tramada, el sol con su halo tramado, cirros lejanos casi quietos y cúmulos de tres tonos a varias
// velocidades. o.hor, o.sol [x, y, r], o.cumulos
const b_CIELO = [[0, '#3a86d8'], [0.2, '#4aa2e6'], [0.42, '#72baf0'], [0.64, '#90c8f0'], [0.82, '#b0daf0'], [0.94, '#dce8e8']].map(([f, c]) => [f, hex(c)]);

const b_NUBES = ['#a8cee8', '#d6ecfa', '#ffffff'].map(hex);

function b_cielo(R, t, o = {}) {
  const hor = o.hor ?? 90, B = R.buf, P = b_CIELO, tr = 3, lim = P.map(([f]) => Math.round(f * hor));
  for (let y = 0; y < hor; y++) {
    let i = 0; while (i + 1 < P.length && y >= lim[i + 1]) i++;
    let a = P[i][1], b = -1, p = 0;
    if (i + 1 < P.length && y >= lim[i + 1] - tr) { b = P[i + 1][1]; p = (y - lim[i + 1] + tr + 0.5) / (2 * tr); }
    else if (i > 0 && y < lim[i] + tr) { b = a; a = P[i - 1][1]; p = (y - lim[i] + tr + 0.5) / (2 * tr); }
    const f = y * 320; if (b < 0) B.fill(a, f, f + 320); else for (let x = 0; x < 320; x++) B[f + x] = b_umbral(x, y) < p ? b : a;
  }
  const atom = (x, y) => x > 272 && y < 48, cn = b_NUBES;
  const sol = o.sol === undefined ? [226, 24, 8] : o.sol;
  if (sol) { const [sx, sy, sr] = sol, R2 = sr + 11;
    for (let y = Math.max(0, sy - R2); y <= Math.min(hor - 1, sy + R2); y++) for (let x = Math.max(0, sx - R2); x <= Math.min(319, sx + R2); x++) {
      const d = Math.hypot(x - sx, y - sy); if (d <= sr || d > R2) continue; const q = 1 - (d - sr) / (R2 - sr); if (b_umbral(x, y) < q * q) B[y * 320 + x] = b_mezcla(B[y * 320 + x], hex('#fff8dc'), 0.45); } }
  // cirros: velos finos y lejanos que apenas se mueven
  for (let k = 0; k < 4; k++) { const w = 34 + Math.round(h(k, 5, 402) * 46), x0 = ((h(k, 6, 402) * 440 + t * (0.7 + k * 0.25)) % 470) - 80, y = Math.max(20, Math.round(hor * (0.18 + k * 0.1)));
    for (let i = 0; i < w; i++) { const x = Math.round(x0 + i); if (x < 0 || x > 319 || atom(x, y) || h(i >> 2, k, 403) < 0.22) continue; const e = Math.sin(i / w * Math.PI);
      R.pset(x, y, e > 0.35 ? cn[1] : cn[0]); if (e > 0.6 && i % 4) R.pset(x + 3, y - 1, cn[2]); if (e > 0.5 && i % 5 === 0) R.pset(x - 4, y + 1, cn[0]); } }
  // cúmulos: los lejanos, pequeños y lentos; los cercanos, grandes y más rápidos
  const n = o.cumulos ?? 5;
  for (let k = n - 1; k >= 0; k--) { const cerca = k < 2, w = cerca ? 30 + k * 10 : 14 + ((k * 7) % 9), v = cerca ? 2.6 + k * 1.1 : 1.1 + k * 0.3, y = Math.round(cerca ? Math.max(32, hor * 0.32) + k * hor * 0.12 : Math.max(28, hor * (0.46 + (k - 2) * 0.1))), x = ((h(k, 7, 402) * 470 + t * v) % 500) - 90;
    b_nube(R, Math.round(x), y, w, k, cn); }
  if (sol) { const [sx, sy, sr] = sol; R.disco(sx, sy, sr + 1, C.solL); R.disco(sx, sy, sr, C.sol); R.disco(sx - Math.round(sr / 3), sy - Math.round(sr / 3), Math.max(1, Math.round(sr / 3)), hex('#fffcec')); }
}

// cúmulo de tres tonos (sombra abajo, cuerpo, luz arriba) con la base plana; sem cambia la forma; c = [sombra, cuerpo, luz]
function b_nube(R, cx, cy, w, sem, c) {
  const n = 4 + Math.round(w / 14), bolas = [];
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n - 0.5, r = w * (0.14 + 0.16 * Math.cos(u * Math.PI) + 0.07 * h(i, sem, 411)); bolas.push([cx + u * w * 0.86, cy - r * 0.45 + (h(i, sem, 412) - 0.5) * w * 0.06, r]); }
  for (const [x, y, r] of bolas) R.disco(Math.round(x), Math.round(y + 1), Math.round(r), c[0]);
  for (const [x, y, r] of bolas) R.disco(Math.round(x), Math.round(y), Math.round(r * 0.92), c[1]);
  for (const [x, y, r] of bolas) R.disco(Math.round(x - 1), Math.round(y - 2), Math.round(r * 0.6), c[2]);
  const y0 = Math.round(cy + w * 0.08); R.rect(Math.round(cx - w * 0.47), y0, Math.round(cx + w * 0.47), y0 + 1, c[0]);
}

// una cordillera lejana (cresta de senos entre y0 − amp e y0, rellena hasta yb, fundida abajo con la bruma, con un filo
// claro y matas sueltas en la ladera); devuelve la cresta
function b_colinas(R, y0, amp, yb, c, bruma, sem, o = {}) {
  const B = R.buf, cresta = new Int16Array(320);
  for (let x = 0; x < 320; x++) {
    const yc = Math.round(y0 - amp * (0.55 + 0.3 * Math.sin(x * 0.019 + sem) + 0.14 * Math.sin(x * 0.051 + sem * 2.3) + 0.06 * Math.sin(x * 0.13 + sem * 4.1))); cresta[x] = yc;
    for (let y = Math.max(0, yc); y <= yb; y++) { const p = (y - yb + 7) / 8; B[y * 320 + x] = p > 0 && b_umbral(x, y) < p ? bruma : (o.sombra != null && h(x >> 2, y >> 1, sem * 9) < 0.18 ? o.sombra : c); }
    if (o.filo != null && yc >= 0 && (x * 7 + sem * 3) % 5) B[yc * 320 + x] = o.filo;
  }
  if (o.matas != null) for (let k = 0; k < (o.n ?? 30); k++) { const x = Math.round(h(k, sem, 404) * 319), y = cresta[x] + 2 + Math.round(h(k, sem, 405) ** 1.5 * Math.max(1, yb - cresta[x] - 6)); if (y > yb - 2) continue; R.rect(x - 1, y, x + 1, y, o.matas); R.pset(x, y - 1, o.matas); }
  return cresta;
}

// la Acrópolis de lejos: la roca con sus estratos (luz a la derecha), la muralla, los Propileos, el Partenón con su
// frontón y sus columnas, y el Erecteion; cx el centro, base la y del pie, s la escala (1: el Partenón mide 44 px)
function b_acropolis(R, cx, base, s = 1) {
  const { rect, pset, poligono } = R, X = (u) => Math.round(cx + u * s), Y = (v) => Math.round(base - v * s);
  const roca = [[X(-58), Y(0)], [X(-48), Y(10)], [X(-42), Y(20)], [X(-34), Y(23)], [X(30), Y(24)], [X(40), Y(21)], [X(46), Y(12)], [X(58), Y(0)]];
  poligono(roca, (x, y) => { const v = (y - Y(24)) / (24 * s), q = h(x >> 1, y, 421), est = ((y + Math.round(x * 0.15)) % 4 === 0);
    const lado = x > cx + 20 * s ? 1 : x < cx - 30 * s ? -1 : 0; let c = q < 0.25 ? BA.rocaS : BA.roca; if (lado > 0 && q > 0.4) c = BA.rocaL; if (lado < 0 && q < 0.6) c = BA.rocaS; if (est) c = b_mezcla(c, BA.rocaSS, 0.45);
    if (v > 0.7 && q < 0.5) c = b_mezcla(c, hex('#d4dce6'), 0.35); return c; });
  for (let k = 0; k < 14 * s; k++) { const x = X(-50 + h(k, 1, 422) * 100), y = Y(1 + h(k, 2, 422) * 9); if (h(k, 3, 422) < 0.5) { rect(x - 1, y, x + 1, y, BA.arboledaS); pset(x, y - 1, BA.arboleda); } }
  rect(X(-36), Y(26), X(32), Y(23), BA.muroS); for (let x = X(-36); x <= X(32); x += 3) pset(x, Y(26), BA.muroL);   // la muralla
  // los Propileos (a la izquierda) y el Erecteion (a la derecha)
  rect(X(-32), Y(31), X(-22), Y(26), BA.marmolS); for (let i = 0; i < 4; i++) rect(X(-31) + i * Math.round(3 * s), Y(30), X(-31) + i * Math.round(3 * s), Y(27), BA.marmolK);
  rect(X(-33), Y(32), X(-21), Y(31), BA.marmol);
  rect(X(22), Y(32), X(31), Y(26), BA.marmol); rect(X(28), Y(32), X(31), Y(26), BA.marmolS); for (let i = 0; i < 3; i++) pset(X(23) + i * Math.round(2 * s), Y(28), BA.marmolK); rect(X(21), Y(33), X(32), Y(33), BA.marmolS);
  // el Partenón: tres gradas, las columnas con su sombra, el arquitrabe, el friso y el frontón
  const x0 = X(-22), x1 = X(22);
  rect(x0 - 1, Y(28), x1 + 1, Y(26), BA.marmolS); rect(x0, Y(29), x1, Y(29), BA.marmol);
  rect(x0 + 1, Y(39), x1 - 1, Y(30), BA.marmolK);
  const nc = 8, paso = (x1 - x0 - 2) / (nc - 1);
  for (let i = 0; i < nc; i++) { const x = Math.round(x0 + 1 + i * paso); rect(x, Y(39), x + Math.max(1, Math.round(s * 1.6)), Y(30), BA.marmol); pset(x + Math.max(1, Math.round(s * 1.6)), Y(34), BA.marmolS); if (s > 1.2) rect(x + Math.round(s * 1.6), Y(39), x + Math.round(s * 1.6), Y(30), BA.marmolS); }
  rect(x0, Y(42), x1, Y(40), BA.marmol); rect(x0, Y(41), x1, Y(41), BA.marmolS);
  for (let x = x0 + 1; x < x1; x += Math.max(2, Math.round(2 * s))) pset(x, Y(42), BA.marmolS);
  poligono([[x0 - 1, Y(42) + 1], [cx, Y(48)], [x1 + 2, Y(42) + 1]], BA.marmol); R.linea(cx, Y(48), x1 + 1, Y(42), BA.marmolS);
  if (s >= 1) { pset(cx - 3, Y(44), BA.marmolS); pset(cx + 2, Y(44), BA.marmolS); pset(cx, Y(45), BA.marmolS); }   // las figuras del frontón, insinuadas
  rect(x0 + Math.round((x1 - x0) * 0.7), Y(39), x1, Y(30), b_mezcla(BA.marmol, BA.marmolS, 0.5));   // el lado en sombra
  return [cx, Y(48)];
}

// una casa de la ciudad lejana: pared encalada con su lado en sombra, tejado de terracota a dos aguas, puerta y ventanuco
function b_casa(R, x, y, w, ht, k) {
  const pared = [BA.casa, BA.casaO, BA.casa][k % 3];
  R.rect(x, y - ht, x + w, y, pared); R.rect(x + w - 1, y - ht, x + w, y, BA.casaS);
  R.poligono([[x - 1, y - ht + 1], [x + w / 2, y - ht - 3], [x + w + 2, y - ht + 1]], BA.teja); R.linea(x + w / 2, y - ht - 3, x + w + 1, y - ht, BA.tejaS); R.rect(x - 1, y - ht, x + w + 1, y - ht, BA.tejaS);
  if (k % 2) R.pset(x + 2, y - 1, BA.puerta), R.pset(x + 2, y, BA.puerta); if (w > 7 && k % 3) R.pset(x + w - 3, y - ht + 2, BA.puerta);
}

// un ciprés: huso oscuro con su lado de luz
function b_cipres(R, x, y, alto) {
  for (let j = 0; j < alto; j++) { const u = j / alto, w = Math.round(Math.sin(Math.min(1, u * 1.15) * Math.PI) * 2.2 + (u < 0.85 ? 0.4 : 0)); R.rect(x - w, y - j, x + w, y - j, BA.cipres); if (w > 0 && j % 2) R.pset(x + w, y - j, BA.cipresL); }
}

// la arboleda de la Academia detrás de la tapia: copas redondas de olivos y plátanos en tres tonos
function b_arboleda(R, x0, x1, y, sem) {
  for (let k = 0; k < (x1 - x0) / 5; k++) { const x = x0 + h(k, sem, 431) * (x1 - x0), r = 4 + h(k, sem, 432) * 4, yy = y - r * 0.6 - h(k, sem, 433) * 5;
    R.disco(Math.round(x), Math.round(yy), Math.round(r), (x2, y2) => { const q = h(x2, y2, 434), d = (x2 - x) * 0.6 - (y2 - yy); return d > r * 0.3 && q > 0.3 ? BA.arboledaL : d < -r * 0.4 || q < 0.15 ? BA.arboledaS : q > 0.92 ? BA.arboledaP : BA.arboleda; }); }
}

// una tapia de sillares: hiladas con sus juntas, el canto de arriba con luz y la base en sombra
function b_tapia(R, x0, x1, y0, y1) {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const fila = Math.floor((y - y0) / 3), jx = (x + fila * 5) % 10; let c = (y - y0) % 3 === 2 || jx === 0 ? BA.muroJ : h(x >> 1, y, 441) < 0.3 ? BA.muroS : BA.muro;
    if (y === y0) c = BA.muroL; if (y === y1) c = BA.muroS; R.pset(x, y, c); }
}

// tierra batida del patio: grano, gravilla y alguna piedra, más fina a lo lejos
function b_tierra(R, x0, x1, y0, y1) {
  const B = R.buf;
  for (let y = y0; y <= y1; y++) { const lej = (y - y0) / (y1 - y0 + 1); for (let x = x0; x <= x1; x++) {
    const q = h(x >> (lej < 0.4 ? 0 : 1), y >> (lej < 0.4 ? 0 : 1), 451), gx = x / 11, gy = y / 5, ix = Math.floor(gx), iy = Math.floor(gy), fx = gx - ix, fy = gy - iy;
    const n = (h(ix, iy, 452) * (1 - fx) + h(ix + 1, iy, 452) * fx) * (1 - fy) + (h(ix, iy + 1, 452) * (1 - fx) + h(ix + 1, iy + 1, 452) * fx) * fy + (b_umbral(x, y) - 0.5) * 0.22;
    let c = n < 0.32 ? BA.tierraS : n > 0.72 ? BA.tierraL : BA.tierra; if (q < 0.06) c = BA.tierraSS; else if (q > 0.95) c = BA.tierraL; if (q > 0.985 && lej > 0.3) c = BA.losaS;
    B[y * 320 + x] = c; } }
  for (let k = 0; k < 40; k++) { const x = Math.round(x0 + h(k, 1, 453) * (x1 - x0)), y = Math.round(y0 + 4 + h(k, 2, 453) ** 0.7 * (y1 - y0 - 4)), r = (y - y0) > 30 ? 1 : 0;   // piedrecitas con su sombra
    R.rect(x, y, x + r + 1, y, BA.losaS); R.pset(x, y - 1, BA.losaL); R.rect(x + 1, y + 1, x + r + 2, y + 1, BA.tierraSS); }
}

// una mata de hierba seca con alguna flor amarilla o roja (estática)
function b_mata(R, x, y, k) {
  for (let i = -3; i <= 3; i++) { const al = 2 + Math.round(h(i, k, 461) * 4); R.linea(x + i, y, x + i + Math.round((h(i, k, 462) - 0.5) * 2), y - al, i % 2 ? BA.hierbaS : BA.hierba); if (h(i, k, 463) > 0.7) R.pset(x + i, y - al, BA.hierbaL); }
  if (k % 3 === 0) R.pset(x - 1, y - 5, BA.flor); if (k % 4 === 1) R.pset(x + 2, y - 6, BA.florR);
}

// tronco de olivo viejo: varias hebras retorcidas que suben del pie (luz a la derecha), con nudos, grietas y un hueco;
// devuelve las puntas de las ramas
function b_troncoOlivo(R, x, base, alto, ancho = 1) {
  const puntas = [];
  const hebra = (x0, y0, x1, y1, r0, r1, amp, sem) => { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.4);
    for (let i = 0; i <= n; i++) { const u = i / n, cx = x0 + (x1 - x0) * u + Math.sin(u * 5 + sem) * amp * (1 - u * 0.5), cy = y0 + (y1 - y0) * u, r = r0 + (r1 - r0) * u;
      R.disco(cx, cy, r, (px, py) => { const d = (px + 0.5 - cx) / r, q = h(px, py >> 1, 471 + sem);
        if (d > 0.45) return q > 0.5 ? BA.cortezaL : BA.corteza; if (d < -0.55) return BA.cortezaSS; return q < 0.2 ? BA.cortezaSS : q < 0.55 ? BA.cortezaS : BA.corteza; }); } };
  const s = ancho;
  hebra(x - 7 * s, base + 1, x - 10 * s, base - alto * 0.62, 5.5 * s, 2.5 * s, 4.5, 1); puntas.push([x - 10 * s, base - alto * 0.62]);
  hebra(x + 5 * s, base + 1, x + 9 * s, base - alto * 0.7, 5 * s, 2.2 * s, 4, 2); puntas.push([x + 9 * s, base - alto * 0.7]);
  hebra(x - 1, base, x + 2, base - alto * 0.5, 4.5 * s, 2 * s, 5, 3);
  hebra(x + 2 * s, base - alto * 0.18, x - 6 * s, base - alto * 0.45, 3 * s, 1.6 * s, 2, 7);
  hebra(x - 10 * s, base - alto * 0.62, x - 26 * s, base - alto * 0.86, 2.4 * s, 1.2 * s, 1.5, 4); puntas.push([x - 26 * s, base - alto * 0.86]);
  hebra(x + 9 * s, base - alto * 0.7, x + 30 * s, base - alto * 0.92, 2.2 * s, 1.1 * s, 1.5, 5); puntas.push([x + 30 * s, base - alto * 0.92]);
  hebra(x + 1, base - alto * 0.5, x + 4, base - alto, 2.2 * s, 1 * s, 2, 6); puntas.push([x + 4, base - alto]);
  R.disco(x - 1, base - alto * 0.3, 1.6 * s, BA.cortezaSS); R.pset(x - 2, base - alto * 0.3 - 1, BA.cortezaS);   // el hueco del tronco viejo
  R.rect(x - 13 * s, base, x + 10 * s, base + 1, BA.cortezaS); R.rect(x - 15 * s, base + 2, x + 12 * s, base + 2, BA.tierraSS);   // las raíces
  return puntas;
}

// la copa de un olivo: racimos de hojas plateadas en cuatro tonos (los de atrás más oscuros) que se mecen con el viento;
// algunas hojas se dan la vuelta y destellan (el envés plateado); aceitunas negras. cx, cy, rx, ry: la elipse de la copa
function b_copaOlivo(R, t, cx, cy, rx, ry, sem, n = 40) {
  for (let pase = 0; pase < 2; pase++) for (let k = 0; k < n; k++) {
    const a = h(k, sem, 481) * Math.PI * 2, d = Math.sqrt(h(k, sem, 482)), x = cx + Math.cos(a) * rx * d, y = cy + Math.sin(a) * ry * d * 0.9, r = 4 + h(k, sem, 483) * 5;
    const atras = (k % 3 === 0); if ((pase === 0) !== atras) continue;
    const m = Math.sin(t * 1.3 + k * 0.7 + sem) * (1.2 - (y - cy + ry) / (2 * ry) * 0.6), xx = x + m, yy = y + Math.sin(t * 0.9 + k) * 0.4;
    R.disco(xx, yy, r, (px, py) => { const dx = px + 0.5 - xx, dy = py + 0.5 - yy, l = (dx * 0.7 - dy) / r, q = h(px, py, 484 + sem);
      if (atras) return q < 0.35 ? BA.hojaSS : BA.hojaS;
      if (q < 0.12) return BA.hojaSS; if (l > 0.35) return q > 0.55 ? BA.hojaP : BA.hojaL; if (l < -0.45) return q > 0.5 ? BA.hojaS : BA.hojaSS; return q > 0.8 ? BA.hojaL : BA.hoja; });
    if (!atras && k % 4 === 1) { R.pset(Math.round(xx - r * 0.3), Math.round(yy + r * 0.5), BA.aceituna); R.pset(Math.round(xx + r * 0.4), Math.round(yy + r * 0.2), BA.aceituna); }
    if (!atras) for (let j = 0; j < 3; j++) { const ph = Math.sin(t * 3 + k * 1.7 + j * 2.1); if (ph > 0.8) R.pset(Math.round(xx + (h(k, j, 485) - 0.5) * r * 1.4), Math.round(yy + (h(k, j, 486) - 0.5) * r * 1.2), BA.hojaP); }
  }
}

// una cigarra en el tronco: cuerpo oscuro y las alas, que vibran cuando canta
function b_cigarra(R, x, y, t, k) {
  const canta = Math.sin(t * 0.7 + k * 2) > -0.2, v = canta && Math.floor(t * 20 + k) % 2;
  R.rect(x, y, x + 1, y + 3, hex('#3a3428')); R.pset(x, y - 1, hex('#5a5040'));
  R.pset(x - 1 - v, y + 1, hex('#c8d4d0')); R.pset(x + 2 + v, y + 1, hex('#c8d4d0')); R.pset(x - 1, y + 2, hex('#9aa8a4')); R.pset(x + 2, y + 2, hex('#9aa8a4'));
}

// un gorrión que picotea y salta (de perfil): o.dir
function b_gorrion(R, x, y, t, k, dir = 1) {
  const fase = (t * 0.8 + k * 1.3) % 3, salto = fase > 2.6 ? Math.round(Math.sin((fase - 2.6) / 0.4 * Math.PI) * 3) : 0, pica = fase < 2.6 && Math.sin(t * 7 + k) > 0.6;
  const X = (i) => Math.round(x + i * dir), yy = y - salto;
  R.rect(Math.min(X(-2), X(1)), yy - 3, Math.max(X(-2), X(1)), yy - 1, hex('#8a6a46')); R.pset(X(-1), yy - 2, hex('#5a4630')); R.pset(X(0), yy - 1, hex('#d8c8a8'));
  R.pset(X(-3), yy - 3, hex('#5a4630')); R.pset(X(-4), yy - 4, hex('#5a4630'));
  if (pica) { R.pset(X(2), yy - 1, hex('#6a5038')); R.pset(X(3), yy, hex('#2a2018')); } else { R.rect(Math.min(X(1), X(2)), yy - 5, Math.max(X(1), X(2)), yy - 4, hex('#6a5038')); R.pset(X(3), yy - 4, hex('#2a2018')); R.pset(X(2), yy - 5, C.k); }
  if (!salto) { R.pset(X(-1), yy, hex('#5a4630')); R.pset(X(0), yy, hex('#5a4630')); }
}

// una tortuga mediterránea que cruza el patio muy despacio (concha de placas abombada, cabeza que asoma y patas)
function b_tortuga(R, x, y, t, dir = 1) {
  const X = (i) => Math.round(x + i * dir), p = Math.floor(t * 2) % 2;
  R.rect(Math.min(X(-6), X(5)), y + 1, Math.max(X(-6), X(5)), y + 1, BA.sombraTS);
  R.pset(X(-4 + p), y, hex('#6a5a3a')); R.pset(X(3 - p), y, hex('#6a5a3a'));
  for (let j = 0; j < 5; j++) { const w = [3, 5, 6, 6, 6][j]; for (let i = -w; i <= w - 1; i++) { const pl = ((i + 8) >> 2) + j; R.pset(X(i), y - 5 + j, j === 0 ? hex('#a8884a') : (pl % 2 ? hex('#8a6a34') : hex('#6a4e26'))); } }
  R.pset(X(-1), y - 4, hex('#d8b868')); R.pset(X(2), y - 3, hex('#c8a858'));
  const cab = Math.sin(t * 0.6) > -0.5 ? 1 : 0; R.rect(Math.min(X(6), X(6 + cab)), y - 2, Math.max(X(6), X(7 + cab)), y - 1, hex('#7a6a44')); R.pset(X(7 + cab), y - 2, C.k);
}

// una herma: pilar de mármol con el busto barbado de un sabio encima (luz a la derecha) y su sombra
function b_herma(R, x, base) {
  const { rect, pset } = R;
  rect(x - 10, base, x + 2, base + 1, BA.sombraT);
  rect(x - 4, base - 30, x + 4, base, BA.marmol); rect(x + 2, base - 30, x + 4, base, BA.marmolS); rect(x - 4, base - 30, x - 4, base, BA.marmolL);
  for (let y = base - 26; y < base - 2; y += 7) pset(x - 1, y, BA.marmolSS);
  rect(x - 6, base - 2, x + 6, base, BA.marmolS); rect(x - 6, base - 2, x + 6, base - 2, BA.marmol); rect(x - 5, base - 32, x + 5, base - 30, BA.marmolS);
  // el busto: los hombros, la cabeza, el pelo, la barba rizada y los ojos sin pupila
  R.poligono([[x - 7, base - 32], [x - 5, base - 37], [x + 5, base - 37], [x + 7, base - 32]], BA.marmol); rect(x + 3, base - 36, x + 6, base - 32, BA.marmolS);
  R.disco(x, base - 43, 5.5, BA.marmolSS); R.disco(x, base - 43, 4.5, (px, py) => (px > x + 1 ? BA.marmolS : BA.marmol)); rect(x - 4, base - 47, x + 4, base - 46, BA.marmolS); pset(x - 3, base - 48, BA.marmolS); pset(x + 2, base - 48, BA.marmolS);
  for (let i = -3; i <= 3; i++) { pset(x + i, base - 38 + (i & 1), BA.marmolS); pset(x + i, base - 39, (i & 1) ? BA.marmolS : BA.marmol); }
  pset(x + 2, base - 44, BA.marmolK); pset(x - 1, base - 44, BA.marmolSS); pset(x + 3, base - 42, BA.marmolSS);
}

// el banco de piedra con patas de león (x0–x1; el asiento, arriba en y yA)
function b_banco(R, x0, x1, yA, suelo) {
  const { rect, pset } = R;
  rect(x0 - 8, suelo - 1, x1 - 6, suelo + 2, BA.sombraT); rect(x0 - 6, suelo + 1, x1 - 8, suelo + 2, BA.sombraTS);
  for (const px of [x0 + 4, x1 - 14]) { rect(px, yA + 6, px + 10, suelo, BA.marmol); rect(px + 7, yA + 6, px + 10, suelo, BA.marmolS); rect(px, yA + 6, px, suelo, BA.marmolL);
    // la pata de león: el muslo con su voluta y la garra en el suelo
    R.disco(px + 4, yA + 9, 2.5, BA.marmolS); pset(px + 4, yA + 9, BA.marmol); rect(px + 1, suelo - 2, px + 9, suelo, BA.marmolS); for (let i = 0; i < 4; i++) pset(px + 1 + i * 2, suelo - 2, BA.marmolSS); rect(px + 2, suelo - 6, px + 3, suelo - 3, BA.marmolSS); }
  rect(x0, yA, x1, yA + 2, BA.marmol); rect(x0, yA, x1, yA, BA.marmolL); rect(x0, yA + 3, x1, yA + 5, BA.marmolS); rect(x0, yA + 5, x1, yA + 5, BA.marmolSS);
  for (let x = x0 + 3; x < x1; x += 9) pset(x, yA + 1, BA.losaS); pset(x1, yA + 3, BA.marmol);
}

// la mesa baja con rollos, la tablilla de cera, el tintero y el cálamo; y la cesta de rollos a su lado
function b_mesaBaja(R, x0, x1, yT, suelo) {
  const { rect, pset, linea } = R;
  rect(x0 - 6, suelo - 1, x1 - 4, suelo + 1, BA.sombraT);
  for (const px of [x0 + 2, x1 - 3]) { rect(px, yT + 3, px + 1, suelo, BA.cedroS); pset(px, yT + 6, BA.cedroL); pset(px, suelo - 4, BA.cedroL); rect(px - 1, suelo, px + 2, suelo, BA.cedroSS); }
  rect(x0 + 3, yT + 8, x1 - 3, yT + 8, BA.cedroS);
  rect(x0, yT, x1, yT + 1, BA.cedroL); rect(x0, yT + 2, x1, yT + 3, BA.cedro); rect(x0, yT + 3, x1, yT + 3, BA.cedroS);
  // dos rollos cerrados con sus pomos, la tablilla de cera abierta con el estilo, el tintero con el cálamo
  for (const [rx, ry, w] of [[x0 + 2, yT - 2, 11], [x0 + 5, yT - 4, 9]]) { rect(rx, ry - 1, rx + w, ry + 1, BA.papiro); rect(rx, ry + 1, rx + w, ry + 1, BA.papiroS); rect(rx, ry - 1, rx + w, ry - 1, BA.papiroL); pset(rx - 1, ry, BA.cedroS); pset(rx + w + 1, ry, BA.cedroS); pset(rx + w, ry, BA.papiroSS); }
  rect(x0 + 17, yT - 1, x0 + 25, yT - 1, BA.cedroS); rect(x0 + 18, yT - 2, x0 + 21, yT - 2, hex('#4a3a2a')); rect(x0 + 22, yT - 2, x0 + 25, yT - 2, hex('#3a2e22')); linea(x0 + 19, yT - 3, x0 + 24, yT - 3, BA.marmolSS);
  rect(x1 - 7, yT - 5, x1 - 3, yT - 1, BA.barroK); rect(x1 - 6, yT - 5, x1 - 4, yT - 5, BA.barroS); pset(x1 - 4, yT - 3, BA.barro);
  linea(x1 - 5, yT - 5, x1 - 1, yT - 12, BA.papiroS); pset(x1 - 1, yT - 12, BA.papiroSS);
  // la cesta (capsa) de mimbre con los rollos que asoman
  const cx = x1 + 10, cy = suelo; rect(cx - 6, cy - 8, cx + 6, cy, BA.cedroL); for (let y = cy - 8; y <= cy; y++) for (let x = cx - 6; x <= cx + 6; x++) if ((x + y * 2) % 4 === 0) pset(x, y, BA.cedro); rect(cx + 4, cy - 8, cx + 6, cy, BA.cedroS);
  rect(cx - 6, cy - 9, cx + 6, cy - 9, BA.cedroS); rect(cx - 7, cy + 1, cx + 4, cy + 1, BA.sombraT);
  for (const [dx, al] of [[-4, 4], [-1, 6], [2, 3], [4, 5]]) { rect(cx + dx, cy - 9 - al, cx + dx + 1, cy - 9, BA.papiro); pset(cx + dx + 1, cy - 9 - al, BA.papiroS); pset(cx + dx, cy - 10 - al, BA.papiroL); }
}

// una columna dórica (fuste estriado, equino y ábaco; luz a la derecha); cx el centro
function b_dorica(R, cx, yA, ySuelo, w = 12) {
  const { rect, pset } = R;
  for (let y = yA + 5; y <= ySuelo; y++) { const u = (y - yA) / (ySuelo - yA), hw = w / 2 - (1 - u) * 1.2;
    for (let x = Math.round(cx - hw); x <= Math.round(cx + hw); x++) { const d = (x - cx) / hw, fl = (x - Math.round(cx - hw)) % 3 === 0;
      R.pset(x, y, d > 0.25 ? (fl ? BA.marmol : BA.marmolL) : d < -0.55 ? (fl ? BA.marmolSS : BA.marmolS) : fl ? BA.marmolS : BA.marmol); } }
  rect(cx - w / 2 - 1, yA + 3, cx + w / 2 + 1, yA + 4, BA.marmolS); rect(cx - w / 2, yA + 2, cx + w / 2, yA + 2, BA.marmol);   // el equino
  rect(cx - w / 2 - 2, yA, cx + w / 2 + 2, yA + 1, BA.marmol); rect(cx + w / 2, yA, cx + w / 2 + 2, yA + 1, BA.marmolL); pset(cx - w / 2 - 2, yA + 1, BA.marmolS);   // el ábaco
  rect(cx - w / 2 - 1, ySuelo - 1, cx - w / 2 + 1, ySuelo, BA.marmolS);
}

// una figurita de fondo (8–10 px) con himation: o.lee (sentada leyendo un rollo), o.anda; dir; col: el color del manto
function b_figurita(R, x, suelo, t, o = {}) {
  const dir = o.dir ?? 1, col = o.col ?? hex('#d8d0c0'), colS = b_mezcla(col, C.k, 0.3), piel = hex('#c88a5a'), pelo = o.pelo ?? hex('#4a3a2a'), X = (i) => Math.round(x + i * dir);
  if (o.lee) { R.rect(X(-2), suelo - 5, X(2), suelo - 3, col); R.rect(X(-2), suelo - 7, X(1), suelo - 6, col); R.pset(X(0), suelo - 9, piel); R.rect(X(-1), suelo - 10, X(0), suelo - 10, pelo); R.pset(X(-1), suelo - 9, pelo);
    R.rect(Math.min(X(2), X(4)), suelo - 6, Math.max(X(2), X(4)), suelo - 6, BA.papiro); R.pset(X(2), suelo - 5, piel); R.rect(X(-2), suelo - 2, X(2), suelo, colS); return; }
  const p = o.anda ? Math.floor(t * 4 + x) % 2 : 0;
  R.rect(X(-1), suelo - 7, X(1), suelo - 2, col); R.pset(X(-1), suelo - 6, colS); R.pset(X(1), suelo - 3, colS); R.pset(X(-2), suelo - 5, col);
  R.rect(X(0), suelo - 9, X(0), suelo - 8, piel); R.pset(X(1), suelo - 9, piel); R.rect(X(-1), suelo - 10, X(0), suelo - 10, pelo); R.pset(X(-1), suelo - 9, pelo);
  R.pset(X(-1 + p), suelo - 1, piel); R.pset(X(1 - p), suelo - 1, piel); R.pset(X(-1 + p), suelo, BA.cedroS); R.pset(X(1 - p), suelo, BA.cedroS);
}

// humo de un hogar que sube y se deshace (bolitas tramadas)
function b_humo(R, x, y, t, k, c = BA.humo) {
  for (let i = 0; i < 6; i++) { const u = ((t * 0.18 + i / 6 + k * 0.37) % 1), xx = Math.round(x + Math.sin(u * 6 + k) * 2 + u * 7), yy = Math.round(y - u * 20), r = u < 0.3 ? 1 : 2;
    if (u > 0.85 && (xx + yy) % 2) continue; R.disco(xx, yy, r, u > 0.6 ? b_mezcla(c, hex('#b8d0e0'), 0.5) : c); }
}

// las hojas de olivo que caen despacio, girando
function b_hojasCaen(R, t, x0, x1, y0, y1, n) {
  for (let k = 0; k < n; k++) { const v = 7 + (k % 3) * 2, per = (y1 - y0) / v + 3, u = ((t + h(k, 1, 491) * per) % per) / per * (y1 - y0 + 3 * v), y = y0 + u, x = x0 + h(k, 2, 491) * (x1 - x0) + Math.sin(t * 1.6 + k) * 4 + u * 0.2;
    if (y > y1) continue; const g = Math.floor(t * 3 + k) % 3, c = g === 0 ? BA.hojaP : BA.hoja; R.pset(Math.round(x), Math.round(y), c); if (g) R.pset(Math.round(x) + (g === 1 ? 1 : -1), Math.round(y) + (g === 1 ? 0 : 1), BA.hojaS); }
}

function b_academia(R, t, o) {
  const hor = 84, suelo = 156;
  b_cielo(R, t, { hor, sol: [226, 26, 8] });
  bandada(R, t, { tipo: 'golondrina', n: 3, y: 36, cada: 12, v: 38 });
  bandada(R, t, { tipo: 'golondrina', n: 2, y: 58, cada: 17, v: 52, d: -1, semilla: 3 });
  const fijo = b_fijo(R, 'academia-general', () => {
    const { rect, pset, poligono, linea } = R;
    // el Himeto y la colina de delante
    b_colinas(R, 70, 16, 84, BA.monte, BA.monteB, 1.7, { filo: BA.monteL });
    b_acropolis(R, 152, 84, 1);
    b_colinas(R, 80, 6, 90, BA.monte2, BA.monteB, 4.1, { filo: BA.monte2L, matas: BA.arboledaS, n: 24 });
    // la ciudad: casas apiñadas, de atrás hacia delante, con cipreses entre ellas, y la muralla con sus torres
    const casas = []; for (let k = 0; k < 120; k++) casas.push([Math.round(h(k, 1, 501) * 330) - 8, 84 + Math.round(h(k, 2, 501) * 12), 5 + Math.round(h(k, 3, 501) * 6), 3 + Math.round(h(k, 4, 501) * 4), k]);
    casas.sort((a, b) => a[1] - b[1]); for (const [x, y, w, ht, k] of casas) { b_casa(R, x, y, w, ht, k); if (k % 9 === 0) b_cipres(R, x - 2, y, 9 + (k % 5)); }
    for (let x = 0; x < 200; x++) { const y = 96 + Math.round(Math.sin(x * 0.03) * 1); rect(x, y - 2, x, y, x % 24 < 4 ? BA.muroL : BA.muroS); if (x % 24 < 4) rect(x, y - 5, x, y - 3, BA.muro); }
    // la arboleda de la Academia y su tapia
    b_arboleda(R, -6, 210, 100, 1); for (let k = 0; k < 7; k++) b_cipres(R, 14 + k * 27 + Math.round(h(k, 1, 502) * 8), 99, 14 + (k % 3) * 3);
    b_tapia(R, 0, 210, 98, 106);
    // el patio: tierra batida, el camino de losas que baja del pórtico y la sombra del olivo (con su borde tramado)
    b_tierra(R, 0, 319, 107, 179);
    poligono([[192, 146], [252, 146], [246, 180], [150, 180]], (x, y) => { const fila = y < 154 ? Math.floor((y - 146) / 4) : y < 166 ? 2 + Math.floor((y - 154) / 6) : 4 + Math.floor((y - 166) / 7);
      const yf = y < 154 ? (y - 146) % 4 : y < 166 ? (y - 154) % 6 : (y - 166) % 7, ancho = 10 + fila * 3, jx = (x + fila * 7) % ancho;
      if (yf === 0 || jx === 0) return BA.losaJ; const q = h(x >> 1, y, 503); return yf === 1 ? BA.losaL : q < 0.2 ? BA.losaS : BA.losa; });
    for (let y = 107; y < 180; y++) for (let x = 0; x < 140; x++) { const e = Math.hypot((x - 44) / 66, (y - 160) / 13); if (e > 1.15) continue; const p = e < 0.85 ? 1 : (1.15 - e) / 0.3;
      if (b_umbral(x, y) < p) pset(x, y, b_mezcla(R.pget(x, y), BA.sombraTS, 0.42)); }
    for (const [x, y, k] of [[8, 132, 1], [66, 118, 2], [112, 126, 3], [176, 112, 4], [270, 170, 5], [92, 170, 6], [186, 166, 7], [262, 152, 8], [128, 112, 9], [6, 176, 10]]) b_mata(R, x, y, k);
    // el pórtico: el interior en sombra (la pared roja y ocre, la puerta, el banco), el techo, el entablamento y el tejado
    for (let y = 63; y <= 138; y++) for (let x = 200; x < 320; x++) { const q = h(x >> 1, y >> 1, 504); let c = y < 108 ? (q < 0.3 ? BA.interiorS : BA.interior) : y < 110 ? BA.ocreP : y < 136 ? (q < 0.25 ? BA.rojoPS : BA.rojoP) : BA.interiorSS;
      if (y >= 110 && y < 136 && (x % 30 === 0 || y === 122)) c = BA.ocreP; if (y < 70) c = b_mezcla(c, BA.interiorSS, 0.5); pset(x, y, c); }
    for (let x = 202; x < 320; x += 6) rect(x, 63, x + 2, 66, BA.interiorSS);
    rect(250, 84, 266, 136, BA.interiorSS); rect(251, 85, 265, 135, hex('#3a2a20')); rect(250, 82, 266, 83, BA.ocreP); for (let y = 88; y < 134; y += 5) rect(252, y, 264, y, hex('#46342a'));   // la puerta
    rect(214, 124, 244, 126, BA.marmolS); rect(214, 124, 244, 124, BA.marmol); rect(216, 127, 218, 136, BA.marmolSS); rect(240, 127, 242, 136, BA.marmolSS);   // el banco de dentro
    rect(284, 116, 300, 124, BA.ocrePL); rect(285, 117, 299, 123, BA.rojoPS); R.disco(292, 120, 2, BA.ocreP);   // una tablilla pintada (un disco: sin letras)
    rect(198, 138, 320, 140, BA.marmol); rect(198, 138, 320, 138, BA.marmolL); rect(196, 141, 320, 143, BA.marmolS); rect(196, 141, 320, 141, BA.marmol); rect(194, 144, 320, 146, BA.marmolSS); rect(194, 144, 320, 144, BA.marmolS);
    rect(198, 58, 320, 62, BA.marmol); rect(198, 62, 320, 62, BA.marmolS); rect(198, 58, 320, 58, BA.marmolL);   // el arquitrabe
    for (let x = 198; x < 320; x++) { const m = (x - 198) % 14; let c = m < 4 ? (m === 1 ? BA.marmolS : hex('#3a4a6a')) : BA.rojoP; for (let y = 52; y <= 57; y++) pset(x, y, c); }   // triglifos y metopas
    for (let x = 198; x < 320; x += 14) { const mx = x + 8; pset(mx, 53, BA.ocrePL); rect(mx - 1, 54, mx + 1, 55, BA.ocrePL); pset(mx - 1, 56, BA.ocrePL); pset(mx + 1, 56, BA.ocrePL); }   // figuritas en las metopas
    rect(196, 50, 320, 51, BA.marmolL); rect(196, 51, 320, 51, BA.marmolS);
    for (let x = 196; x < 320; x++) for (let y = 45; y <= 49; y++) pset(x, y, y === 49 ? BA.tejaS : (x + (y & 1) * 2) % 4 === 0 ? BA.tejaS : y === 45 ? BA.tejaL : BA.teja);
    for (let x = 198; x < 320; x += 8) { rect(x, 44, x + 2, 45, BA.marmol); pset(x + 1, 43, BA.marmol); }   // las antefijas
    // el olivo: el tronco retorcido y las ramas (la copa se mece cada fotograma)
    b_troncoOlivo(R, 34, 158, 96, 1.45);
    // la hojarasca y las aceitunas caídas bajo el olivo
    for (let k = 0; k < 60; k++) { const x = Math.round(4 + h(k, 1, 512) * 120), y = Math.round(146 + h(k, 2, 512) * 30); pset(x, y, k % 5 === 0 ? BA.aceituna : k % 2 ? BA.hojaS : BA.hoja); if (k % 3 === 0) pset(x + 1, y, BA.hojaSS); }
    // en el patio, entre el olivo y el pórtico: el altar de las Musas (con su guirnalda y una cinta roja), una fila de
    // macetas junto a la escalinata y un pozo con su brocal y su polea
    { const ax = 166, ay = 128; rect(ax - 9, ay - 12, ax + 9, ay, BA.marmol); rect(ax + 5, ay - 12, ax + 9, ay, BA.marmolS); rect(ax - 11, ay - 14, ax + 11, ay - 12, BA.marmolL); rect(ax - 11, ay - 12, ax + 11, ay - 12, BA.marmolS); rect(ax - 11, ay, ax + 11, ay + 1, BA.marmolS);
      for (let i = -8; i <= 8; i++) pset(ax + i, ay - 9 + Math.round(Math.abs(Math.sin(i * 0.4)) * 3), (i & 1) ? BA.hoja : BA.hojaS); pset(ax - 4, ay - 6, BA.florR); pset(ax + 4, ay - 6, BA.florR);
      rect(ax - 12, ay + 2, ax - 2, ay + 2, BA.sombraT); R.disco(ax - 4, ay - 16, 2, BA.barroK); pset(ax + 3, ay - 15, BA.flor); pset(ax + 5, ay - 15, BA.florR); }
    for (const [mx, my] of [[184, 146], [262, 150], [276, 150]]) { rect(mx - 3, my - 5, mx + 3, my, BA.barro); rect(mx + 1, my - 5, mx + 3, my, BA.barroS); rect(mx - 4, my - 6, mx + 4, my - 6, BA.barroL); R.disco(mx, my - 9, 3.5, (x2, y2) => (h(x2, y2, 513) < 0.3 ? BA.hierbaS : x2 > mx ? BA.hierbaL : BA.hierba)); }
    { const px = 132, py = 120; R.disco(px, py, 6, BA.muroS); rect(px - 7, py - 6, px + 7, py, BA.muro); rect(px - 7, py - 6, px + 7, py - 5, BA.muroL); rect(px + 4, py - 4, px + 7, py, BA.muroS); for (let x = px - 6; x < px + 7; x += 4) pset(x, py - 3, BA.muroJ);
      rect(px - 6, py - 17, px - 5, py - 6, BA.cedroS); rect(px + 5, py - 17, px + 6, py - 6, BA.cedroS); rect(px - 7, py - 18, px + 7, py - 17, BA.cedro); R.disco(px, py - 16, 1.5, BA.cedroL); R.linea(px, py - 15, px, py - 9, hex('#8a7a5a')); rect(px - 1, py - 9, px + 1, py - 7, BA.barro);
      rect(px - 9, py + 1, px + 2, py + 2, BA.sombraT); }
    b_herma(R, 103, suelo);
    b_banco(R, 120, 200, 143, suelo);
    b_mesaBaja(R, 206, 240, 141, suelo);
  });
  b_pegar(R, fijo);
  b_humo(R, 70, 86, t, 1); b_humo(R, 176, 88, t, 2);
  // los alumnos del pórtico (detrás de las columnas): uno pasea con un rollo bajo el brazo, otro lee en el banco
  { const u = (t * 0.06) % 2, f = u < 1 ? u : 2 - u, x = 206 + f * 104; b_figurita(R, x, 137, t, { anda: true, dir: u < 1 ? 1 : -1, col: hex('#e8e0d0') }); }
  b_figurita(R, 230, 124, t, { lee: true, col: hex('#a8b8c8') });
  // dos filósofos que conversan junto a la tapia (uno gesticula) y un tercero que se acerca y se va
  b_figurita(R, 112, 112, t, { dir: 1, col: hex('#e4dccc') }); b_figurita(R, 120, 112, t, { dir: -1, col: hex('#b8a888'), pelo: hex('#d8d8d0') });
  if (Math.sin(t * 2.2) > 0) { R.pset(124, 104, hex('#c88a5a')); R.pset(125, 103, hex('#c88a5a')); } else R.pset(124, 106, hex('#c88a5a'));
  { const u = (t * 0.035) % 2, f = u < 1 ? u : 2 - u; b_figurita(R, 60 + f * 130, 109, t, { anda: true, dir: u < 1 ? 1 : -1, col: hex('#c8b8d0') }); }
  for (const cx of [212, 240, 268, 296]) b_dorica(R, cx, 63, 137, 11);
  // el olivo: la copa que se mece, las cigarras, y las manchas de sol que se mueven en su sombra
  b_copaOlivo(R, t, 40, 52, 50, 28, 1, 64);
  b_copaOlivo(R, t, 86, 70, 24, 14, 2, 18);
  b_cigarra(R, 36, 120, t, 0); b_cigarra(R, 44, 98, t, 1);
  for (let k = 0; k < 16; k++) { const x = Math.round(8 + h(k, 1, 511) * 110 + Math.sin(t * 1.3 + k) * 2), y = Math.round(150 + h(k, 2, 511) * 20), r = 1 + (k % 3);
    if (Math.sin(t * 0.8 + k * 1.9) < -0.4) continue; for (let j = 0; j <= r; j++) for (let i = -r - 1; i <= r + 1; i++) if (i * i / ((r + 1) * (r + 1)) + j * j / (r * r + 0.5) < 1) b_tono(R, x + i, y + j - (r >> 1), BA.tierraL, 0.55); }
  b_hojasCaen(R, t, 0, 100, 50, 168, 5);
  // los gorriones que picotean junto al camino y la tortuga que cruza
  b_gorrion(R, 256, 164, t, 1, -1); b_gorrion(R, 270, 168, t, 2, 1); b_gorrion(R, 72, 168, t, 3, 1);
  if (o.tortuga !== false) { const u = (t * 2.2) % 420; b_tortuga(R, -16 + u, 172, t, 1); }
  return { ...V_ATENAS.academia.general, horizonte: hor, sol: [226, 26], banco: [120, 200, 143], mesa: [206, 240, 141], herma: [96, 110], olivo: [22, 48], portico: [200, 320, 138], columnas: [212, 240, 268, 296], acropolis: [152, 36], camino: [192, 252] };
}

function b_academiaCerca(R, t, o) {
  const hor = 76;
  b_cielo(R, t, { hor, sol: [212, 30, 9], cumulos: 4 });
  bandada(R, t, { tipo: 'golondrina', n: 3, y: 40, cada: 13, v: 40 });
  const fijo = b_fijo(R, 'academia-cerca', () => {
    const { rect, pset, poligono } = R;
    b_colinas(R, 62, 16, 76, BA.monte, BA.monteB, 2.3, { filo: BA.monteL });
    b_acropolis(R, 140, 78, 1.3);
    const casas = []; for (let k = 0; k < 70; k++) casas.push([Math.round(h(k, 1, 521) * 330) - 8, 78 + Math.round(h(k, 2, 521) * 8), 6 + Math.round(h(k, 3, 521) * 7), 4 + Math.round(h(k, 4, 521) * 4), k]);
    casas.sort((a, b) => a[1] - b[1]); for (const [x, y, w, ht, k] of casas) { b_casa(R, x, y, w, ht, k); if (k % 7 === 0) b_cipres(R, x - 2, y, 11 + (k % 5)); }
    b_arboleda(R, -6, 330, 92, 3); b_tapia(R, 0, 319, 90, 99);
    b_tierra(R, 0, 319, 100, 179);
    // el pórtico al fondo, a la derecha
    for (let y = 58; y <= 112; y++) for (let x = 196; x < 320; x++) { const q = h(x >> 1, y >> 1, 522); pset(x, y, y < 90 ? (q < 0.3 ? BA.interiorS : BA.interior) : y < 92 ? BA.ocreP : y < 111 ? (q < 0.25 ? BA.rojoPS : BA.rojoP) : BA.interiorSS); }
    rect(194, 112, 320, 114, BA.marmol); rect(194, 112, 320, 112, BA.marmolL); rect(192, 115, 320, 117, BA.marmolS);
    rect(194, 52, 320, 57, BA.marmol); rect(194, 57, 320, 57, BA.marmolS);
    for (let x = 194; x < 320; x++) { const m = (x - 194) % 14; for (let y = 47; y <= 51; y++) pset(x, y, m < 4 ? (m === 1 ? BA.marmolS : hex('#3a4a6a')) : BA.rojoP); }
    rect(192, 45, 320, 46, BA.marmolL);
    for (const cx of [206, 236, 266, 296]) b_dorica(R, cx, 58, 111, 10);
    // la sombra de la mesa en el suelo
    for (let y = 150; y < 180; y++) for (let x = 30; x < 300; x++) { if (b_umbral(x, y) < (y < 156 ? 0.5 : 1)) pset(x, y, b_mezcla(R.pget(x, y), BA.sombraTS, 0.45)); }
    // la mesa de mármol: el tablero en perspectiva, el canto con su moldura y las patas de león
    poligono([[66, 110], [254, 110], [278, 150], [42, 150]], (x, y) => { const q = h(x >> 1, y, 523), v = (Math.sin(x * 0.09 + y * 0.31) + Math.sin(x * 0.023 - y * 0.12) * 1.5); return Math.abs(v) < 0.08 ? BA.marmolS : q < 0.12 ? BA.marmolS : y < 114 ? BA.marmolL : BA.marmol; });
    rect(42, 150, 278, 153, BA.marmolS); rect(42, 150, 278, 150, BA.marmolL); rect(44, 154, 276, 158, BA.marmolSS); for (let x = 46; x < 276; x += 6) rect(x, 155, x + 2, 156, BA.marmolS);
    for (const px of [50, 252]) {   // los pies: un pilar con moldura, una voluta en relieve y una garra de león en el suelo
      rect(px, 159, px + 16, 162, BA.marmolS); rect(px, 159, px + 16, 159, BA.marmol);
      for (let y = 163; y < 176; y++) { const w = y < 166 ? 6 : 5; rect(px + 8 - w, y, px + 8 + w, y, BA.marmol); rect(px + 8 + w - 2, y, px + 8 + w, y, BA.marmolS); pset(px + 8 - w, y, BA.marmolL); }
      R.anillo(px + 8, 168, 2.6, BA.marmolSS); pset(px + 8, 168, BA.marmolSS); R.linea(px + 6, 171, px + 4, 175, BA.marmolSS);
      rect(px + 1, 176, px + 15, 179, BA.marmolS); for (let i = 0; i < 4; i++) { rect(px + 2 + i * 4, 176, px + 3 + i * 4, 177, BA.marmol); pset(px + 2 + i * 4, 179, BA.marmolSS); } }
    // los rollos cerrados a la izquierda y la lámpara de aceite (la llama se pinta aparte)
    for (const [rx, ry, w] of [[60, 132, 22], [64, 127, 18], [70, 138, 20]]) { rect(rx, ry - 2, rx + w, ry + 2, BA.papiro); rect(rx, ry + 1, rx + w, ry + 2, BA.papiroS); rect(rx, ry - 2, rx + w, ry - 2, BA.papiroL); R.disco(rx, ry, 2, BA.papiroSS); pset(rx, ry, BA.cedroS); pset(rx + w + 1, ry, BA.cedroS); }
    R.disco(86, 122, 5, (x, y) => (x > 87 ? BA.barroS : BA.barro)); rect(90, 120, 95, 122, BA.barro); rect(81, 118, 85, 120, BA.barroS); pset(86, 119, BA.barroK); rect(83, 127, 89, 128, BA.barroS); pset(84, 120, BA.barroL);
    // el tintero y el cálamo de repuesto
    R.disco(250, 132, 5, (x, y) => (x > 251 ? hex('#2a2a2e') : hex('#4a4a52'))); R.disco(250, 128, 3, hex('#1a1a1e')); rect(247, 126, 253, 126, hex('#6a6a72')); rect(240, 140, 262, 140, BA.papiroS); rect(240, 139, 241, 139, BA.tinta);
  });
  b_pegar(R, fijo);
  // el rollo desplegado (tinta animada)
  const ro = b_rollo(R, t, 100, 114, 228, 146, { rollo: o.rollo ?? 'anillos', trazo: o.trazo ?? 1, ola: o.ola, morf: o.morf, papiro: 'griego' });
  // el cálamo en el tintero, la llama de la lámpara y su halo
  R.linea(251, 127, 262, 106, BA.papiroS); R.linea(252, 127, 263, 106, BA.papiroSS); R.pset(262, 105, BA.papiroL);
  { const f = Math.sin(t * 9) * 0.6 + Math.sin(t * 13.7) * 0.4, ly = 115; R.disco(96, ly, 2.2, BA.fuego); R.rect(96, ly - 4 - Math.round(f), 96, ly - 1, BA.fuegoL); R.pset(97, ly - 2, BA.fuegoL); R.pset(95 + (f > 0 ? 1 : 0), ly - 5 - Math.round(f), BA.fuego); }
  // las manchas de sol que se cuelan entre las hojas y se mueven sobre la mesa
  for (let k = 0; k < 12; k++) { const x = Math.round(70 + h(k, 1, 531) * 190 + Math.sin(t * 1.1 + k * 0.9) * 3), y = Math.round(114 + h(k, 2, 531) * 32), r = 1 + (k % 3);
    if (Math.sin(t * 0.7 + k * 2.3) < -0.3) continue; for (let j = -r; j <= r; j++) for (let i = -r - 1; i <= r + 1; i++) if (i * i / ((r + 1.2) ** 2) + j * j / (r * r + 0.5) < 1 && b_umbral(x + i, y + j) < 0.75) b_tono(R, x + i, y + j, BA.luz, 0.3); }
  // un gorrión en el canto de la mesa, a la derecha, que picotea migas
  b_gorrion(R, 270, 150, t, 4, -1);
  // la copa del olivo arriba a la izquierda (detrás de la rama de delante)
  b_copaOlivo(R, t, 18, 46, 30, 18, 5, 22);
  return { ...V_ATENAS.academia.cerca, libre: [4, 40], libre2: [282, 316], horizonte: hor, sol: [212, 30], mesa: [42, 278, 110, 150], rollo: ro, tintero: [250, 128], lampara: [86, 118], acropolis: [140, 16] };
}

// la rama de olivo que cuelga por delante, arriba a la izquierda (atenasDelante en la Academia de cerca)
function b_ramaOlivo(R, t, delante) {
  const m = Math.sin(t * 1.1) * 1.5;
  const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40; pts.push([-2 + u * 74 + m * u, 30 + u * 22 + Math.sin(u * 4) * 3 + m * u * 0.5]); }
  for (let i = 0; i < pts.length - 1; i++) { const [x, y] = pts[i]; R.rect(Math.round(x), Math.round(y), Math.round(x) + 1, Math.round(y) + 1 + (i < 12 ? 1 : 0), i % 3 ? BA.cortezaS : BA.corteza); }
  for (let i = 2; i < pts.length; i += 2) { const [x, y] = pts[i], s = i % 4 ? 1 : -1, l = 6 + (i % 3), a = Math.sin(t * 2 + i) * 0.15;
    for (let j = 0; j < l; j++) { const xx = Math.round(x + j * 0.7 * Math.cos(0.9 + a) + (s < 0 ? -j * 0.3 : 0)), yy = Math.round(y + s * j * 0.6 + j * 0.4); R.pset(xx, yy, j < 1 ? BA.hojaS : (j + i) % 4 === 0 ? BA.hojaP : s > 0 ? BA.hojaS : BA.hojaL); R.pset(xx, yy + 1, s > 0 ? BA.hojaSS : BA.hoja); }
    if (i % 6 === 0) { R.disco(x + 2, y + 3, 1.2, BA.aceituna); R.pset(Math.round(x + 1), Math.round(y + 2), hex('#6a6a5a')); } }
}

// el rollo de papiro desplegado: la hoja con sus fibras (horizontales y verticales), los dos cilindros enrollados a los
// lados con sus pomos, y lo que hay escrito y dibujado (o.rollo, o.trazo, o.ola, o.morf; ver atenas()). Devuelve la
// zona de tinta [x0, y0, x1, y1]
function b_rollo(R, t, x0, y0, x1, y1, o = {}) {
  const { rect, pset, linea } = R, eg = o.papiro === 'egipcio';
  rect(x0 + 2, y1 + 1, x1 + 2, y1 + 2, b_mezcla(BA.marmolS, C.k, 0.15));
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const fh = h(0, y, 541) < 0.3, fv = h(x, 0, 542) < 0.15, q = h(x >> 1, y >> 1, 543);
    pset(x, y, y === y0 ? BA.papiroL : (fh && fv) ? BA.papiroS : fh || fv ? b_mezcla(BA.papiro, BA.papiroS, 0.35) : q < 0.08 ? BA.papiroS : q > 0.93 ? BA.papiroL : BA.papiro); }
  for (const [cx, lado] of [[x0 - 4, -1], [x1 + 4, 1]]) { for (let x = cx - 4; x <= cx + 4; x++) { const d = (x - cx) / 4.5; rect(x, y0 - 2, x, y1 + 2, d > 0.4 ? BA.papiroS : d < -0.5 ? BA.papiroSS : Math.abs(d) < 0.15 ? BA.papiroL : BA.papiro); }
    for (let y = y0 - 2; y <= y1 + 2; y += 5) linea(cx - 3, y, cx + 3, y + 1, BA.papiroS); R.disco(cx, y0 - 4, 2, BA.cedro); R.disco(cx, y1 + 4, 2, BA.cedroS); pset(cx - 1, y0 - 5, BA.cedroL); }
  const ix0 = x0 + 4, iy0 = y0 + 3, ix1 = x1 - 4, iy1 = y1 - 3, tr = o.trazo ?? 1, tipo = o.rollo ?? 'anillos';
  if (tipo === 'vacio') return [ix0, iy0, ix1, iy1];
  R.recorte([ix0, iy0, ix1, iy1]);
  const tinta = BA.tinta, rojo = BA.tintaR;
  // los trazos: columnas de renglones ondulados (como letra corrida vista de lejos, sin letras), que salen por orden
  const trazos = (xa, xb, ya, yb, p) => { const anchoCol = 26, cols = Math.max(1, Math.floor((xb - xa + 4) / (anchoCol + 4))), filas = Math.floor((yb - ya) / 4), total = cols * filas;
    for (let c = 0; c < cols; c++) for (let f = 0; f < filas; f++) { const n = c * filas + f, hecho = Math.max(0, Math.min(1, p * total - n)); if (hecho <= 0) continue;
      const xs = xa + c * (anchoCol + 4), y = ya + f * 4 + 1, largo = Math.round((anchoCol - (f === filas - 1 ? 9 : h(f, c, 544) * 4)) * hecho);
      for (let i = 0; i < largo; i++) { const hu = h(i >> 1, f * 7 + c, 545); if (hu < 0.12) continue; pset(xs + i, y + Math.round(Math.sin(i * 1.3 + f) * 0.7), i % 5 === 0 && hu > 0.6 ? BA.tintaS : (eg && f === 0 && i < 5 ? rojo : tinta)); if (hu > 0.85) pset(xs + i, y - 1, tinta); } } };
  // un círculo de tinta trazado hasta la fracción p (empieza arriba)
  const circulo = (cx, cy, r, p, c, ry = r) => { const n = Math.ceil(r * 7 * p); for (let k = 0; k <= n; k++) { const a = -Math.PI / 2 + k / (r * 7) * Math.PI * 2; pset(Math.round(cx + Math.cos(a) * r), Math.round(cy + Math.sin(a) * ry), c); } };
  const lavado = (cx, cy, r0, r1, c, p, ry = 1) => { for (let y = Math.floor(cy - r1 * ry); y <= cy + r1 * ry; y++) for (let x = Math.floor(cx - r1); x <= cx + r1; x++) { const d = Math.hypot(x - cx, (y - cy) / ry); if (d >= r0 && d < r1 && b_umbral(x, y) < p) pset(x, y, c); } };
  const anillos = (cx, cy, s, p) => { const rs = [15, 12, 9, 6, 3].map((r) => r * s), ry = 0.8;
    lavado(cx, cy, rs[1], rs[0], BA.aguaT, 0.55 * Math.min(1, p * 1.5), ry); lavado(cx, cy, rs[3], rs[2], BA.aguaT, 0.55 * Math.min(1, p * 1.5), ry);
    lavado(cx, cy, rs[2], rs[1], hex('#b8c088'), 0.4 * Math.min(1, p * 1.5), ry); lavado(cx, cy, rs[4], rs[3], hex('#b8c088'), 0.4 * Math.min(1, p * 1.5), ry);
    rs.forEach((r, i) => circulo(cx, cy, r, Math.max(0, Math.min(1, p * 1.4 - i * 0.1)), i === 4 && eg ? rojo : tinta, r * ry));
    if (p > 0.7) { const q = (p - 0.7) / 0.3; linea(cx + rs[0], cy, cx + rs[0] + Math.round(10 * s * q), cy, tinta); linea(cx + rs[0], cy + 1, cx + rs[0] + Math.round(10 * s * q), cy + 1, BA.aguaTS); }   // el canal hasta el mar
    if (p > 0.9) { R.disco(cx, cy, Math.max(1, s), eg ? rojo : tinta); for (const a of [0.6, 2.2, 3.9, 5.3]) pset(Math.round(cx + Math.cos(a) * rs[1] * 1.08), Math.round(cy + Math.sin(a) * rs[1] * ry * 1.08), tinta); } };
  const ola = (x, y, w, c) => { for (let i = 0; i < w; i++) pset(x + i, y + Math.round(Math.sin(i * 0.8) * 1.2), c); };
  const W = ix1 - ix0, Hh = iy1 - iy0;
  if (tipo === 'anillos') { trazos(ix0 + 1, ix0 + Math.round(W * 0.48), iy0 + 1, iy1, Math.min(1, tr / 0.55)); anillos(ix0 + Math.round(W * 0.74), iy0 + Math.round(Hh / 2), Hh / 32, Math.max(0, (tr - 0.4) / 0.6)); }
  else if (tipo === 'atenas') {
    trazos(ix0 + 1, ix0 + 30, iy0 + 1, iy1, Math.min(1, tr / 0.4));
    const p = Math.max(0, (tr - 0.3) / 0.7), ax = ix0 + 44, ay = iy1 - 5;
    if (p > 0) { linea(ax - 8, ay, ax + 10, ay, tinta); linea(ax - 6, ay, ax - 2, ay - 4, tinta); linea(ax + 8, ay, ax + 4, ay - 4, tinta); rect(ax - 2, ay - 9, ax + 4, ay - 9, tinta); linea(ax - 2, ay - 9, ax + 1, ay - 12, tinta); linea(ax + 4, ay - 9, ax + 1, ay - 12, tinta);
      for (let i = 0; i < 4; i++) linea(ax - 1 + i * 2, ay - 8, ax - 1 + i * 2, ay - 5, tinta); }   // la pequeña Atenas: el templo en su colina
    if (p > 0.3) for (let k = 0; k < 3; k++) { const hx = ax + 14 + k * 6, hy = ay - 1; R.anillo(hx, hy - 3, 2, tinta); linea(hx, hy - 9, hx, hy - 6, tinta); pset(hx, hy - 10, tinta); linea(hx + 2, hy - 10, hx + 3, hy - 3, tinta); }   // tres hoplitas con escudo y lanza
    if (p > 0.5) { anillos(ix1 - 26, iy0 + Math.round(Hh / 2) - 1, Hh / 28, (p - 0.5) / 0.5); for (let k = 0; k < 4; k++) { const bx = ix1 - 56 + k * 7, by = iy1 - 4 - (k % 2) * 4; linea(bx - 2, by, bx + 2, by, tinta); linea(bx, by, bx, by - 4, tinta); linea(bx, by - 4, bx + 2, by - 2, tinta); } }   // el imperio enorme y sus barcos
    const ov = o.ola ?? 0; if (ov > 0) { const top = Math.round(iy1 - ov * (Hh + 4)); for (let y = iy1; y >= top; y -= 3) ola(ix0 + 30, y, W - 30, (y - top) % 6 ? BA.aguaTS : tinta); }
  } else if (tipo === 'isla') {
    trazos(ix0 + 1, ix0 + Math.round(W * 0.4), iy0 + 1, iy1, Math.min(1, tr / 0.5));
    const cx = ix0 + Math.round(W * 0.72), cy = iy0 + Math.round(Hh / 2), s = Hh / 32, m = o.morf ?? 0;
    if (m < 1) { const q = 1 - m; for (let k = 0; k < 160; k++) { const a = k / 160 * Math.PI * 2; if (a > 0.2 && a < 0.65) continue; const r = 13 * s + Math.sin(a * 5) * s; for (let d = -2; d <= 2; d++) if (b_umbral(Math.round(cx + Math.cos(a) * (r + d)), Math.round(cy + Math.sin(a) * (r + d) * 0.8)) < q) pset(Math.round(cx + Math.cos(a) * (r + d)), Math.round(cy + Math.sin(a) * (r + d) * 0.8), Math.abs(d) === 2 ? tinta : hex('#b8a070')); }
      if (b_umbral(cx, cy) < q) { R.disco(cx + 1, cy, 2.5 * s, hex('#b8a070')); R.anillo(cx + 1, cy, 2.5 * s, tinta); } }
    if (m > 0) anillos(cx, cy, s, m);
    for (let k = 0; k < 3; k++) ola(ix0 + Math.round(W * 0.48), iy0 + 3 + k * 9, 12, BA.aguaTS);
  } else if (tipo === 'mapa') {
    // el mapa: la costa de este lado con el estrecho, las dos columnas, las olas del océano y la isla de los anillos más allá
    const p = tr, cx0 = ix0 + 18;
    for (let y = iy0; y <= iy1; y++) { const xc = cx0 + Math.round(Math.sin(y * 0.3) * 2 + (Math.abs(y - (iy0 + Hh / 2)) < 4 ? -6 : 0)); for (let x = ix0; x <= xc; x++) if (b_umbral(x, y) < 0.45 * Math.min(1, p * 3)) pset(x, y, hex('#c8a870')); if (p > 0.05) pset(xc, y, tinta); }
    if (p > 0.2) for (const dy of [-6, 6]) { const px = cx0 - 4, py = iy0 + Math.round(Hh / 2) + dy; rect(px - 1, py - 4, px + 1, py + 1, rojo); rect(px - 2, py - 5, px + 2, py - 5, tinta); rect(px - 2, py + 2, px + 2, py + 2, tinta); }
    if (p > 0.35) for (let k = 0; k < 6; k++) ola(ix0 + 30 + (k % 2) * 10, iy0 + 3 + k * 5, 14, (k % 2) ? BA.aguaTS : tinta);
    if (p > 0.45) { const cx = ix1 - Math.round(W * 0.28), cy = iy0 + Math.round(Hh / 2), s = Hh / 30; for (let k = 0; k < 220; k++) { const a = k / 220 * Math.PI * 2, r = 22 * s + Math.sin(a * 3 + 1) * 3 * s + Math.sin(a * 7) * s; pset(Math.round(cx + Math.cos(a) * r * 1.3), Math.round(cy + Math.sin(a) * r * 0.85), tinta); }
      anillos(cx, cy, s * 0.95, (p - 0.45) / 0.55); }
  }
  R.recorte(null);
  return [ix0, iy0, ix1, iy1];
}

// una columna papiriforme: el fuste de tallos atados (estrías anchas con luz a la derecha), las bandas pintadas bajo el
// capitel y el capitel de capullo cerrado con sus sépalos de colores; cx el centro, w el ancho del fuste
function b_columnaPapiro(R, cx, yA, ySuelo, w) {
  const { rect, pset } = R, hw = w / 2;
  for (let y = yA + 22; y <= ySuelo; y++) { const u = (y - yA) / (ySuelo - yA), e = y > ySuelo - 8 ? 1 + (y - ySuelo + 8) * 0.06 : 1, a = hw * e;
    for (let x = Math.round(cx - a); x <= Math.round(cx + a); x++) { const d = (x - cx) / a, tallo = Math.abs(Math.sin((x - cx) / a * Math.PI * 2.5)) < 0.25, q = h(x, y >> 2, 551);
      let c = d > 0.35 ? BA.areniscaL : d < -0.5 ? BA.areniscaS : BA.arenisca; if (tallo) c = d < -0.3 ? BA.areniscaSS : BA.areniscaS; if (d < -0.85) c = BA.areniscaK; if (q < 0.04) c = BA.areniscaS; pset(x, y, c); } }
  // las figuras pintadas en el fuste: un rey de perfil que ofrece, con colores apagados (sin letras)
  { const fy = yA + Math.round((ySuelo - yA) * 0.48); b_figuraEg(R, Math.round(cx - 2), fy, 1, 2, 0.8); }
  for (const [y, c] of [[yA + 18, BA.azulEg], [yA + 19, BA.oroEg], [yA + 20, BA.rojoEg], [yA + 21, BA.azulEg]]) rect(Math.round(cx - hw), y, Math.round(cx + hw), y, c);
  for (let y = yA + 4; y < yA + 18; y++) { const u = (y - yA - 4) / 14, a = hw * (1.05 + Math.sin(u * Math.PI * 0.85) * 0.5);
    for (let x = Math.round(cx - a); x <= Math.round(cx + a); x++) { const d = (x - cx) / a, sep = Math.floor((x - cx + a) / (a / 2.2)), tri = Math.abs(((x - cx + a) % (a / 2.2)) / (a / 2.2) - 0.5) * 2 < (1 - u) * 1.1;
      let c = tri ? (sep % 2 ? BA.verdeEg : BA.azulEg) : BA.arenisca; if (d > 0.45) c = b_mezcla(c, BA.areniscaL, 0.35); if (d < -0.5) c = b_mezcla(c, BA.areniscaK, 0.35); pset(x, y, c); } }
  rect(Math.round(cx - hw - 2), yA, Math.round(cx + hw + 2), yA + 3, BA.arenisca); rect(Math.round(cx - hw - 2), yA + 3, Math.round(cx + hw + 2), yA + 3, BA.areniscaS); rect(Math.round(cx + hw), yA, Math.round(cx + hw + 2), yA + 2, BA.areniscaL);
  rect(Math.round(cx - hw - 3), ySuelo - 1, Math.round(cx + hw + 3), ySuelo, BA.areniscaS); rect(Math.round(cx - hw - 3), ySuelo - 2, Math.round(cx + hw + 3), ySuelo - 2, BA.arenisca);
}

// una figura de relieve egipcia de perfil (el estilo de las paredes): peluca azul, piel ocre rojiza, faldellín blanco,
// los brazos que ofrecen algo (un loto, un vaso o una hogaza, según k); s: 1 (14 px) o 2 (28 px); a: fuerza del color
function b_figuraEg(R, x, yPies, dir, k, s = 1, a = 1) {
  const X = (i) => Math.round(x + i * s * dir), Y = (j) => Math.round(yPies - j * s), P = (i, j, c) => R.rect(Math.min(X(i), X(i + 1) - dir), Y(j + 1) + 1, Math.max(X(i), X(i + 1) - dir), Y(j), a < 1 ? b_mezcla(c, BA.arenisca, 1 - a) : c);
  const piel = k % 3 === 1 ? hex('#d8a060') : BA.pielEg, peluca = k % 2 ? BA.negroEg : BA.azulEg;
  for (let j = 0; j < 4; j++) { P(0, j, piel); P(2, j, piel); }   // las piernas (una adelantada)
  P(-1, 0, piel); P(3, 0, piel);
  for (let j = 4; j < 8; j++) for (let i = -1; i <= 2; i++) P(i, j, BA.blancoEg); P(2, 6, hex('#c8c0a8'));   // el faldellín
  for (let j = 8; j < 11; j++) { P(0, j, piel); P(1, j, piel); } P(0, 10, BA.azulEgL); P(1, 10, BA.oroEg);   // el torso con el collar
  P(1, 11, piel); P(0, 12, peluca); P(1, 12, piel); P(2, 12, piel); P(0, 13, peluca); P(1, 13, peluca); P(-1, 12, peluca); P(-1, 11, peluca);   // la cabeza
  for (let i = 2; i < 5; i++) P(i, 9, piel);   // los brazos, extendidos
  if (k % 3 === 0) { P(5, 9, BA.verdeEg); P(5, 10, BA.loto); P(6, 11, BA.loto); P(4, 11, BA.lotoR); }   // un loto
  else if (k % 3 === 1) { P(5, 9, BA.rojoEg); P(5, 10, BA.rojoEg); P(5, 8, BA.rojoEg); }   // un vaso
  else { P(4, 10, BA.ocreEg); P(5, 10, BA.ocreEg); P(5, 11, BA.ocreEg); }   // una hogaza
  if (s > 1) { R.pset(X(1) + dir, Y(12) - 1, BA.negroEg); R.rect(Math.min(X(-1), X(0)), Y(1), Math.max(X(-1), X(0)), Y(1), BA.areniscaK); }
}

// la pared del templo: sillares de arenisca con juntas y grano; los registros de relieves (procesión de figuras de
// perfil), las bandas de ondas de agua y de grecas, el friso de jequer y el zócalo de paneles
function b_paredEg(R, x0, x1, y0, y1, regs, sem) {
  const { rect, pset } = R;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const fila = Math.floor((y - y0) / 8), jx = (x + fila * 13) % 22, q = h(x >> 1, y >> 1, 561 + sem);
    pset(x, y, (y - y0) % 8 === 7 || jx === 0 ? BA.areniscaS : q < 0.2 ? b_mezcla(BA.arenisca, BA.areniscaS, 0.5) : q > 0.9 ? BA.areniscaL : BA.arenisca); }
  for (let x = x0; x <= x1; x++) { const m = x % 6; for (let y = y0 + 2; y <= y0 + 7; y++) pset(x, y, m === 0 ? BA.areniscaK : y < y0 + 4 ? (m < 3 ? BA.azulEg : BA.verdeEg) : m === 3 ? BA.rojoEg : BA.areniscaL); }   // el jequer
  for (const [ry, alto, s, dir] of regs) {
    rect(x0, ry - alto - 2, x1, ry - alto - 2, BA.azulEg); rect(x0, ry + 1, x1, ry + 1, BA.azulEg); rect(x0, ry + 2, x1, ry + 2, BA.areniscaS);
    for (let x = x0 + 4, k = sem; x < x1 - 12 * s; x += Math.round(13 * s) + (k % 3) * s, k++) b_figuraEg(R, x, ry, dir, k, s);
  }
}

// una banda de ondas (agua) y otra de grecas, pintadas en la pared
function b_ondas(R, x0, x1, y, c) { for (let x = x0; x <= x1; x++) { const m = x % 8; R.pset(x, y + (m < 4 ? 0 : 2), c); if (m === 0 || m === 4) { R.pset(x, y + 1, c); } } }

function b_greca(R, x0, x1, y, c) { for (let x = x0; x <= x1; x++) { const m = x % 8; R.pset(x, y + 4, c); if (m === 0) R.rect(x, y, x, y + 4, c); if (m < 5) R.pset(x, y, c); if (m === 4) R.rect(x, y, x, y + 2, c); if (m >= 2 && m <= 4) R.pset(x, y + 2, c); } }

// un brasero de bronce en su pie con el fuego vivo y el humo del incienso
function b_brasero(R, x, suelo, t, k) {
  const { rect, pset } = R;
  rect(x - 1, suelo - 18, x + 1, suelo, hex('#8a5a2a')); rect(x + 1, suelo - 18, x + 1, suelo, hex('#5a3a1a')); rect(x - 5, suelo - 1, x + 5, suelo, hex('#6a4220')); rect(x - 6, suelo + 1, x + 2, suelo + 1, BA.areniscaK);
  for (let j = 0; j < 4; j++) rect(x - 6 + j, suelo - 22 + j, x + 6 - j, suelo - 22 + j, j === 0 ? hex('#d09a4a') : j < 2 ? hex('#a8702a') : hex('#7a4a1a'));
  for (let i = -5; i <= 5; i++) { const f = Math.sin(t * 11 + i * 1.7 + k) * 1.5 + Math.sin(t * 7 + i) * 1, al = Math.max(0, Math.round(4 - Math.abs(i) * 0.6 + f)); for (let j = 0; j < al; j++) pset(x + i, suelo - 23 - j, j > al - 2 ? BA.fuegoL : j > 0 ? BA.fuego : BA.brasa); }
  pset(x - 2, suelo - 23, BA.fuegoL); pset(x + 2, suelo - 23, BA.brasa);
  for (let i = 0; i < 9; i++) { const u = ((t * 0.12 + i / 9 + k * 0.3) % 1), xx = Math.round(x + Math.sin(u * 7 + k + t * 0.5) * (2 + u * 5)), yy = Math.round(suelo - 28 - u * 60); if ((xx + yy + i) % 3 === 0 && u > 0.6) continue; R.disco(xx, yy, u < 0.25 ? 1 : 2, u > 0.55 ? b_mezcla(BA.humo, BA.arenisca, 0.6) : BA.humo); }
}

// el estanque: agua con reflejos que se mueven y ondas, el borde de piedra, lotos y hojas que flotan
function b_estanque(R, t, x0, x1, y0, y1) {
  const { rect, pset } = R;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const w = Math.sin(x * 0.25 + t * 2 + y * 0.9) + Math.sin(x * 0.07 - t * 1.3 + y * 0.4); let c = y < y0 + 2 ? BA.aguaS : w > 1.3 ? BA.aguaL : w < -1 ? BA.aguaS : BA.agua;
    if (w > 1.75 && (x + y) % 2 === 0) c = BA.aguaB; pset(x, y, c); }
  // el reflejo de la luz de arriba, que tiembla
  for (let y = y0 + 3; y <= y1; y += 2) { const xx = Math.round(x0 + (x1 - x0) * 0.58 + Math.sin(t * 3 + y) * 2); rect(xx - 4 + (y % 3), y, xx + 3, y, BA.aguaB); }
  for (const [lx, ly, k] of [[x0 + 14, y0 + 6, 0], [x0 + 40, y0 + 10, 1], [x1 - 30, y0 + 5, 2], [x1 - 12, y0 + 11, 3], [x0 + 70, y0 + 4, 4]]) { const dx = Math.round(Math.sin(t * 0.6 + k) * 1.5);
    R.disco(lx + dx, ly, 3.2, BA.lotoH); pset(lx + dx + 1, ly - 1, BA.lotoHL); pset(lx + dx + 2, ly + 1, BA.agua); if (k % 2 === 0) { rect(lx + dx - 1, ly - 4, lx + dx + 1, ly - 2, BA.loto); pset(lx + dx, ly - 5, BA.lotoR); pset(lx + dx - 2, ly - 3, BA.loto); pset(lx + dx + 2, ly - 3, BA.loto); pset(lx + dx, ly - 3, BA.oroEg); } }
  for (let k = 0; k < 3; k++) { const u = ((t * 0.5 + k / 3) % 1), r = 1 + u * 7, cx = x0 + 24 + k * 38, cy = y0 + 7; if (u > 0.8) continue; for (let a = 0; a < 6.28; a += 0.4) pset(Math.round(cx + Math.cos(a) * r), Math.round(cy + Math.sin(a) * r * 0.35), BA.aguaL); }
}

// un ibis que pesca en el agua: cuerpo blanco, cabeza y cuello negros, pico curvo que baja y sube
function b_ibis(R, x, y, t, dir = 1) {
  const X = (i) => Math.round(x + i * dir), pesca = Math.sin(t * 0.9) > 0.4;
  R.linea(X(0), y, X(0), y - 5, hex('#3a3a3a')); R.linea(X(2), y, X(2), y - 5, hex('#3a3a3a'));
  R.rect(Math.min(X(-3), X(4)), y - 9, Math.max(X(-3), X(4)), y - 6, BA.loto); R.rect(Math.min(X(-4), X(-2)), y - 8, Math.max(X(-4), X(-2)), y - 6, BA.negroEg); R.pset(X(1), y - 9, hex('#d8d8e0'));
  if (pesca) { R.linea(X(4), y - 8, X(7), y - 4, BA.negroEg); R.linea(X(7), y - 4, X(8), y, BA.negroEg); }
  else { R.linea(X(4), y - 8, X(5), y - 13, BA.negroEg); R.pset(X(6), y - 14, BA.negroEg); R.linea(X(7), y - 13, X(9), y - 10, BA.negroEg); }
  R.rect(Math.min(X(-3), X(4)), y + 1, Math.max(X(-3), X(4)), y + 1, BA.aguaS);
}

// el sacerdote pequeño de fondo (10 px), con la cabeza rapada y el faldellín largo, que pasa con un vaso
function b_sacerdoteFondo(R, x, suelo, t, dir) {
  const X = (i) => Math.round(x + i * dir), p = Math.floor(t * 4) % 2, piel = hex('#b0683c');
  R.rect(Math.min(X(-1), X(1)), suelo - 6, Math.max(X(-1), X(1)), suelo - 1, BA.blancoEg); R.pset(X(1), suelo - 3, hex('#c8c0a8'));
  R.rect(Math.min(X(-1), X(0)), suelo - 9, Math.max(X(-1), X(0)), suelo - 7, piel); R.rect(Math.min(X(0), X(1)), suelo - 11, Math.max(X(0), X(1)), suelo - 10, piel); R.pset(X(1), suelo - 8, piel); R.pset(X(2), suelo - 8, BA.oroEg); R.pset(X(2), suelo - 9, BA.oroEg);
  R.pset(X(-1 + p), suelo, piel); R.pset(X(1 - p), suelo, piel);
}

// la luz que entra por la celosía alta y baja en diagonal (una franja tramada que aclara) con motas que flotan
function b_rayo(R, t, pts, k = 0.22) {
  let yA = 999, yB = -1; for (const [, y] of pts) { yA = Math.min(yA, y); yB = Math.max(yB, y); }
  R.poligono(pts, (x, y) => { const v = 0.75 + Math.sin(x * 0.2 - y * 0.1 + t * 0.6) * 0.15, borde = (y - yA) / (yB - yA); return b_umbral(x, y) < v ? b_mezcla(R.pget(x, y), BA.luz, k * (1 - borde * 0.4)) : R.pget(x, y); });
  for (let i = 0; i < 18; i++) { const u = (h(i, 1, 571) + t * (0.015 + h(i, 2, 571) * 0.02)) % 1, v = h(i, 3, 571), x = Math.round(pts[0][0] + (pts[3][0] - pts[0][0]) * u + (pts[1][0] - pts[0][0]) * v + Math.sin(t + i) * 2), y = Math.round(pts[0][1] + (pts[3][1] - pts[0][1]) * u + Math.sin(t * 0.7 + i) * 2);
    if (Math.sin(t * 2 + i * 1.3) > -0.2) R.pset(x, y, BA.luz); }
}

function b_egipto(R, t, o) {
  const suelo = 156;
  const fijo = b_fijo(R, 'egipto-general', () => {
    const { rect, pset, poligono } = R;
    // el techo de estrellas y el arquitrabe
    for (let y = 0; y <= 18; y++) for (let x = 0; x < 320; x++) pset(x, y, (x % 40 === 0 || y === 18) ? BA.techoS : BA.techo);
    for (let k = 0; k < 40; k++) { const x = 4 + (k * 37) % 312, y = 3 + (k * 13) % 12; if ((x > 270 && y < 44) || (x > 16 && x < 174)) { if (k % 3) continue; } const c = (x > 270 || (x > 16 && x < 174)) ? b_mezcla(BA.techoE, BA.techo, 0.55) : BA.techoE; pset(x, y, c); pset(x - 1, y, c); pset(x + 1, y, c); pset(x, y - 1, c); pset(x, y + 1, c); }
    rect(0, 19, 319, 25, BA.areniscaS); rect(0, 19, 319, 19, BA.arenisca); rect(0, 25, 319, 25, BA.areniscaSS); for (let x = 0; x < 320; x += 24) rect(x, 20, x, 24, BA.areniscaSS);
    // la pared del fondo con sus registros de relieves, las bandas de ondas y grecas y el zócalo
    b_paredEg(R, 0, 319, 26, 140, [[62, 14, 1, 1], [98, 14, 1, -1]], 0);
    for (let y = 26; y <= 44; y++) for (let x = 270; x < 320; x++) pset(x, y, b_mezcla(R.pget(x, y), BA.arenisca, 0.65));   // la esquina de Atom, tranquila
    b_ondas(R, 0, 319, 104, BA.azulEg); b_greca(R, 0, 319, 108, BA.rojoEg);
    for (let y = 116; y <= 140; y++) for (let x = 0; x < 320; x++) { const m = x % 20; pset(x, y, y === 116 ? BA.areniscaK : m < 2 ? BA.areniscaS : y > 136 ? BA.areniscaSS : (m > 9 && m < 12) ? BA.rojoEg : h(x >> 1, y >> 1, 581) < 0.2 ? BA.areniscaS : BA.arenisca); }
    // la gran diosa sentada en el relieve de la izquierda (Neit, una silueta con su arco, sin letras)
    { const gx = 70, gy = 98; rect(gx, gy - 6, gx + 10, gy, BA.ocreEg); rect(gx + 2, gy - 22, gx + 8, gy - 7, BA.verdeEg); rect(gx + 7, gy - 16, gx + 13, gy - 14, BA.pielEg); R.disco(gx + 5, gy - 26, 3, BA.pielEg); rect(gx + 2, gy - 32, gx + 8, gy - 28, BA.rojoEg); rect(gx + 4, gy - 34, gx + 6, gy - 33, BA.rojoEg);
      R.linea(gx + 14, gy - 22, gx + 16, gy - 10, BA.negroEg); R.linea(gx + 14, gy - 22, gx + 14, gy - 10, BA.ocreEg); }
    // la puerta del santuario: la gola, las jambas, el interior oscuro y la estatuilla dorada con su lámpara
    rect(146, 58, 182, 140, BA.areniscaSS); rect(150, 66, 178, 140, hex('#2a1e16')); rect(144, 56, 184, 58, BA.azulEg); rect(143, 52, 185, 55, BA.arenisca); rect(143, 52, 185, 52, BA.areniscaL);
    for (let x = 144; x < 185; x += 3) { pset(x, 53, BA.verdeEg); pset(x + 1, 54, BA.rojoEg); }
    R.disco(164, 62, 3, BA.oroEg); rect(158, 62, 170, 62, BA.oroEg);   // el disco alado, sin letras
    rect(160, 112, 168, 132, hex('#3a2a1a')); rect(161, 100, 167, 112, BA.oroEg); R.disco(164, 97, 3, BA.oroEg); rect(162, 92, 166, 94, BA.rojoEg); rect(166, 101, 167, 112, hex('#b88a20')); pset(163, 97, BA.oroEgL);
    rect(150, 132, 178, 140, hex('#3a2a1e'));
    // el suelo de losas en perspectiva (fuga en x 160)
    for (let y = 141; y < 180; y++) for (let x = 0; x < 320; x++) { const z = (y - 120), fila = Math.floor(Math.log(z / 21) * 9), u = (x - 160) / z * 22, col = Math.floor(u / 8);
      const jun = Math.floor(Math.log((y - 119) / 21) * 9) !== fila || Math.floor(((x + 1) - 160) / z * 22 / 8) !== col, q = h(x >> 1, y >> 1, 582);
      pset(x, y, jun ? BA.areniscaS : (col + fila) % 2 ? (q < 0.2 ? BA.areniscaS : BA.arenisca) : (q > 0.85 ? BA.areniscaL : b_mezcla(BA.arenisca, BA.areniscaL, 0.4))); }
    rect(0, 141, 319, 141, BA.areniscaSS);
    // las columnas de atrás y las de delante
    b_columnaPapiro(R, 96, 26, 141, 11); b_columnaPapiro(R, 202, 26, 141, 11);
    // la mesa del rollo, con su sombra, y el rollo extendido encima
    rect(136, suelo, 186, suelo + 2, b_mezcla(BA.arenisca, C.k, 0.3));
    for (const px of [140, 180]) { rect(px, 143, px + 2, suelo, BA.cedroS); rect(px + 2, 143, px + 2, suelo, BA.cedroSS); pset(px, 146, BA.cedroL); }
    rect(136, 138, 186, 140, BA.cedroL); rect(136, 141, 186, 142, BA.cedro); rect(136, 142, 186, 142, BA.cedroS);
    rect(142, 134, 180, 137, BA.papiro); rect(142, 134, 180, 134, BA.papiroL); rect(142, 137, 180, 137, BA.papiroS);
    for (let x = 146; x < 176; x += 1) if (h(x, 1, 583) > 0.35) pset(x, 135 + (x % 2), x < 158 ? BA.tinta : x < 162 ? BA.tintaR : BA.aguaTS);
    R.anillo(168, 136, 1.5, BA.tinta); rect(140, 133, 142, 138, BA.papiroS); rect(180, 133, 182, 138, BA.papiroS); pset(141, 132, BA.cedro); pset(181, 132, BA.cedro);
    // la mesa de ofrendas a la derecha: panes, un pato, lotos y jarras
    rect(214, 142, 230, 156, BA.arenisca); rect(214, 142, 230, 143, BA.areniscaL); rect(228, 144, 230, 156, BA.areniscaS);
    R.disco(218, 139, 2.5, BA.ocreEg); R.disco(224, 139, 2, hex('#c08a3a')); rect(220, 134, 222, 141, BA.rojoEg); rect(220, 133, 222, 133, BA.rojoEgL); rect(226, 136, 228, 141, BA.loto); pset(227, 134, BA.lotoR); rect(225, 135, 229, 135, BA.loto);
    // el gran rayo de luz entra por la celosía alta (los barrotes)
    rect(118, 26, 144, 34, hex('#3a2a1e')); for (let x = 118; x <= 144; x += 4) rect(x, 26, x + 1, 34, BA.areniscaS); rect(116, 25, 146, 25, BA.areniscaL);
    // las columnas grandes de delante
    b_columnaPapiro(R, 41, 26, 158, 18); b_columnaPapiro(R, 247, 26, 158, 18);
  });
  R.copiar(fijo);
  // el rayo de luz y sus motas
  b_rayo(R, t, [[118, 35], [146, 35], [214, 156], [176, 156]], 0.34);
  // el sacerdote que pasa al fondo (detrás de las columnas grandes; las de atrás se repintan encima de él)
  { const u = (t * 0.05) % 2, f = u < 1 ? u : 2 - u, x = 60 + f * 200; b_sacerdoteFondo(R, x, 140, t, u < 1 ? 1 : -1);
    if (Math.abs(x - 96) < 9) b_columnaPapiro(R, 96, 26, 141, 11); if (Math.abs(x - 202) < 9) b_columnaPapiro(R, 202, 26, 141, 11); if (Math.abs(x - 41) < 14) b_columnaPapiro(R, 41, 26, 158, 18); if (Math.abs(x - 247) < 14) b_columnaPapiro(R, 247, 26, 158, 18); }
  b_brasero(R, 70, 156, t, 0); b_brasero(R, 276, 156, t, 1);
  // el estanque con el ibis y el gato sentado junto a la columna
  b_estanque(R, t, 96, 224, 163, 178);
  { const ix = 202 + Math.round(Math.sin(t * 0.15) * 6); b_ibis(R, ix, 172, t, Math.cos(t * 0.15) > 0 ? -1 : 1); }
  gato(R, 286, 162, t, { dir: -1 });
  // el borde del estanque
  R.rect(92, 161, 228, 162, BA.areniscaL); R.rect(92, 163, 95, 179, BA.arenisca); R.rect(225, 163, 228, 179, BA.areniscaS);
  return { ...V_ATENAS.egipto.general, mesa: [136, 186, 138], rollo: [142, 133, 180, 137], columnas: [[32, 50], [238, 256], [90, 102], [196, 208]], puerta: [150, 182, 66, 140], estanque: [92, 228, 161, 179], braseros: [70, 276], luz: [[118, 35], [214, 156]] };
}

function b_egiptoCerca(R, t, o) {
  const fijo = b_fijo(R, 'egipto-cerca', () => {
    const { rect, pset, poligono } = R;
    b_paredEg(R, 0, 319, -10, 112, [[56, 28, 2, 1], [104, 28, 2, -1]], 3);
    b_ondas(R, 0, 319, 60, BA.azulEg); b_greca(R, 0, 319, 64, BA.rojoEg);
    // la esquina de Atom, tranquila: la pared lisa de arenisca con su grano, sin figuras
    // la jamba de una puerta a la derecha (la esquina de Atom queda tranquila): sillares lisos con su grano, el canto
    // con luz, una banda de ondas en el borde y la sombra que echa sobre la pared
    for (let y = 0; y <= 112; y++) for (let x = 268; x < 320; x++) { const q = h(x >> 1, y >> 1, 591), fila = Math.floor(y / 14), jx = (x + fila * 9) % 26;
      pset(x, y, x === 268 ? BA.areniscaL : x < 272 ? BA.arenisca : y % 14 === 13 || jx === 0 ? b_mezcla(BA.arenisca, BA.areniscaS, 0.45) : q < 0.18 ? b_mezcla(BA.arenisca, BA.areniscaS, 0.25) : q > 0.92 ? BA.areniscaL : BA.arenisca); }
    for (let y = 50; y <= 112; y++) { pset(273 + ((y >> 2) % 2), y, BA.azulEg); pset(276, y, BA.areniscaS); }
    for (let y = 0; y <= 112; y++) for (let x = 262; x < 268; x++) if (b_umbral(x, y) < (x - 261) / 7) pset(x, y, b_mezcla(R.pget(x, y), BA.areniscaK, 0.35));
    for (let y = 113; y < 180; y++) for (let x = 0; x < 320; x++) { const z = y - 96, fila = Math.floor(Math.log(z / 17) * 7), u = (x - 160) / z * 18, col = Math.floor(u / 8);   // las losas del suelo
      const jun = Math.floor(Math.log((y - 95) / 17) * 7) !== fila || Math.floor(((x + 1) - 160) / z * 18 / 8) !== col, q = h(x >> 1, y >> 1, 592);
      pset(x, y, jun ? BA.areniscaSS : (col + fila) % 2 ? (q < 0.2 ? BA.areniscaSS : BA.areniscaS) : (q > 0.85 ? BA.arenisca : b_mezcla(BA.areniscaS, BA.arenisca, 0.4))); }
    rect(0, 112, 319, 112, BA.areniscaK);
    b_columnaPapiro(R, 14, -14, 116, 26);
    // la mesa de cedro: el tablero en perspectiva, con vetas, el canto y las patas
    poligono([[58, 108], [262, 108], [288, 150], [32, 150]], (x, y) => { const v = Math.sin(y * 0.9 + Math.sin(x * 0.05) * 3), q = h(x >> 2, y, 593); return v > 0.85 ? BA.cedroS : q < 0.08 ? BA.cedroS : y < 111 ? BA.cedroL : v < -0.8 ? BA.cedroL : BA.cedro; });
    rect(32, 150, 288, 154, BA.cedroS); rect(32, 150, 288, 150, BA.cedroL); rect(34, 155, 286, 157, BA.cedroSS);
    for (const px of [40, 272]) { rect(px, 158, px + 7, 179, BA.cedroS); rect(px + 5, 158, px + 7, 179, BA.cedroSS); rect(px, 158, px, 179, BA.cedroL); rect(px - 1, 175, px + 8, 179, BA.cedroSS); }
    // la paleta de escriba con sus dos pocillos (rojo y negro) y el cálamo; la copa de loto; la lámpara
    rect(232, 128, 262, 134, BA.cedroL); rect(232, 134, 262, 135, BA.cedroSS); R.disco(238, 131, 2, BA.rojoEg); R.disco(245, 131, 2, BA.negroEg); rect(250, 130, 260, 132, BA.cedroS); R.linea(250, 131, 266, 126, BA.papiroS);
    for (let j = 0; j < 9; j++) { const w = 2 + Math.round(Math.sin(j / 9 * Math.PI) * 3); rect(70 - w, 120 - j, 70 + w, 120 - j, j > 5 ? BA.azulEgL : BA.azulEg); pset(70 + w, 120 - j, hex('#1a4a7a')); }
    for (let i = -6; i <= 6; i += 3) R.linea(70, 116, 70 + i, 110, BA.verdeEg); rect(66, 121, 74, 122, BA.azulEg);
    R.disco(50, 132, 4, (x) => (x > 51 ? BA.barroS : BA.barro)); rect(54, 130, 58, 132, BA.barro); pset(50, 129, BA.barroK);
  });
  R.copiar(fijo);
  const ro = b_rollo(R, t, 92, 112, 222, 146, { rollo: o.rollo ?? 'mapa', trazo: o.trazo ?? 1, ola: o.ola, morf: o.morf, papiro: 'egipcio' });
  { const f = Math.sin(t * 9) * 0.6 + Math.sin(t * 13.7) * 0.4, ly = 128; R.disco(58, ly, 1.8, BA.fuego); R.rect(58, ly - 4 - Math.round(f), 58, ly - 1, BA.fuegoL); R.pset(57 + (f > 0 ? 1 : 0), ly - 5 - Math.round(f), BA.fuego);
    for (let y = ly - 14; y <= ly + 6; y++) for (let x = 44; x <= 74; x++) { const d = Math.hypot(x - 58, (y - ly) * 1.3); if (d < 14 && b_umbral(x, y) < (1 - d / 14) * 0.5) b_tono(R, x, y, BA.fuegoL, 0.25); } }
  // el humo del incienso que sube por detrás y la luz cálida que tiembla en la pared
  b_humo(R, 296, 106, t, 3, b_mezcla(BA.humo, BA.arenisca, 0.3)); b_humo(R, 300, 106, t + 2.3, 4, b_mezcla(BA.humo, BA.arenisca, 0.3));
  R.rect(291, 108, 305, 113, hex('#7a4a1a')); R.rect(292, 106, 304, 107, hex('#a8702a')); R.rect(289, 114, 307, 115, BA.areniscaK);   // el pebetero, en el suelo
  return { ...V_ATENAS.egipto.cerca, libre: [4, 30], libre2: [290, 316], mesa: [32, 288, 108, 150], rollo: ro, paleta: [232, 262, 128], lampara: [58, 128] };
}

// las matas de acanto de delante (Academia general): hojas anchas recortadas que se mecen
function b_acanto(R, x, base, t, s) {
  for (let k = 0; k < 9; k++) { const a = -Math.PI / 2 + (k - 4) * 0.32 + Math.sin(t * 1.2 + k) * 0.06, l = (14 + (k % 3) * 5) * s;
    for (let i = 0; i < l; i++) { const u = i / l, xx = Math.round(x + Math.cos(a) * i + Math.cos(a) * u * u * 6), yy = Math.round(base + Math.sin(a) * i + u * u * 6), w = Math.round(Math.sin(u * Math.PI) * 3 * s);
      for (let j = -w; j <= w; j++) R.pset(xx + j, yy, j === w || (i % 4 === 0 && Math.abs(j) === w) ? BA.hierbaL : j < 0 ? BA.hojaSS : (i + j) % 5 === 0 ? BA.hojaS : BA.hoja); } }
}

// un pithos de barro (tinaja) con su mata de albahaca, en la esquina de abajo a la derecha
function b_pithos(R, x, base, t) {
  for (let j = 0; j < 22; j++) { const u = j / 22, w = Math.round(8 + Math.sin(u * Math.PI) * 5); R.rect(x - w, base - j, x + w, base - j, BA.barro); R.rect(x + w - 3, base - j, x + w, base - j, BA.barroS); R.pset(x - w, base - j, BA.barroL); if (j === 8 || j === 9) R.rect(x - w, base - j, x + w, base - j, j === 8 ? BA.barroK : BA.barroS); }
  for (let i = -10; i <= 10; i += 4) R.pset(x + i, base - 14, BA.barroK);
  R.rect(x - 9, base - 23, x + 9, base - 22, BA.barroL);
  for (let k = 0; k < 8; k++) { const dx = Math.round((k - 3.5) * 2.4 + Math.sin(t * 1.4 + k) * 1), dy = 24 + (k % 3) * 2; R.disco(x + dx, base - dy, 2.2, k % 2 ? BA.hierba : BA.hierbaL); R.pset(x + dx, base - dy - 2, BA.hierbaS); }
}

// una maceta de papiros (Egipto general, delante): los tallos con sus penachos que se mecen
function b_papiros(R, x, base, t) {
  R.rect(x - 8, base - 10, x + 8, base, BA.barro); R.rect(x + 5, base - 10, x + 8, base, BA.barroS); R.rect(x - 9, base - 11, x + 9, base - 11, BA.barroL); R.rect(x - 8, base - 6, x + 8, base - 6, BA.azulEg);
  for (let k = 0; k < 6; k++) { const a = (k - 2.5) * 0.18 + Math.sin(t * 1.1 + k) * 0.05, l = 18 + (k % 3) * 4, tx = Math.round(x + Math.sin(a) * l), ty = Math.round(base - 11 - Math.cos(a) * l);
    R.linea(x + (k - 2.5), base - 11, tx, ty, BA.lotoH); for (let i = -3; i <= 3; i++) R.linea(tx, ty, tx + i, ty - 3 + Math.abs(i) * 0.5, i % 2 ? BA.lotoHL : BA.verdeEgL); }
}

// los cinco tonos del agua de la pecera, de la superficie al fondo
const k_AGUA = ['#6cc4d8', '#4aa8c4', '#3890b0', '#2a7898', '#1f5f80'].map((c) => hex(c));

// mezcla dos colores del búfer (ABGR) en la proporción u
function k_mezcla(a, b, u) { const r = (a & 255) + ((b & 255) - (a & 255)) * u, g = ((a >> 8) & 255) + (((b >> 8) & 255) - ((a >> 8) & 255)) * u, bl = ((a >> 16) & 255) + (((b >> 16) & 255) - ((a >> 16) & 255)) * u; return (0xff000000 | (Math.round(bl) << 16) | (Math.round(g) << 8) | Math.round(r)) >>> 0; }

// un alga de la pecera: tallo que se mece (más arriba, más) con hojas alternas claras y oscuras; no sube del agua (yw)
function k_alga(R, bx, by, L, t, s, tinte, yw) {
  const g = [hex('#2e6a3a'), hex('#3e8a44'), hex('#62b05a'), hex('#8ad070')], w = s >= 1.5 ? 1 : 0;
  for (let k = 0; k <= L; k++) { const u = k / L, py = by - k; if (py <= yw + 1) break; const px = Math.round(bx + Math.sin(t * 1.4 + u * 2.6) * u * u * 2.2 * s);
    R.pset(px, py, g[1]); if (w) R.pset(px + 1, py, g[0]);
    if (k % Math.max(2, Math.round(2.5 * s)) === 0 && k > 1) { const d = (Math.floor(k / Math.max(2, Math.round(2.5 * s))) & 1) ? 1 : -1;
      R.pset(px + d * (1 + w), py, g[2]); R.pset(px + d * (2 + w), py - 1, d < 0 ? g[3] : g[2]); if (s >= 1.5) R.pset(px + d * (3 + w), py - 2, g[2]); } }
}

// una burbuja: aro claro con el brillo arriba a la izquierda (r ≤ 0,8: un punto)
function k_burbuja(set, B, x, y, r, mz) {
  if (r <= 0) { set(x - 1, y, 0xffffffff); set(x + 1, y, 0xffffffff); return; }
  if (r < 0.9) { set(x, y, hex('#e8fbff')); return; }
  const rr = Math.round(r);
  for (let j = -rr; j <= rr; j++) for (let i = -rr; i <= rr; i++) { const d = Math.hypot(i, j); if (d > rr + 0.3) continue;
    if (x + i < 0 || x + i > 319 || y + j < 0 || y + j > 179) continue; const k = (y + j) * 320 + x + i;
    B[k] = d > rr - 0.7 ? mz(B[k], hex('#e8fbff'), 0.8) : mz(B[k], hex('#bff0ff'), 0.2); }
  set(x - Math.max(0, rr - 1), y - Math.max(0, rr - 1), 0xffffffff);
}

// el pececito naranja (P: el pset con el tinte del agua): cuerpo con la panza clara, aleta de arriba, cola que se mueve
function k_pez(P, x, y, dir, t, s) {
  const L = Math.max(3, Math.round(3 * s)), A = Math.max(1, Math.round(1.6 * s)), cola = Math.sin(t * 12) > 0 ? 1 : 0;
  for (let j = -A; j <= A; j++) for (let i = -L; i <= L; i++) { if ((i / L) ** 2 + (j / A) ** 2 > 1) continue;
    P(x + i * dir, y + j, j > A * 0.3 ? hex('#ffd0a0') : j < -A * 0.4 ? hex('#e05a1a') : hex('#ff8a2a')); }
  for (let k = 1; k <= Math.max(2, Math.round(2 * s)); k++) for (let j = -k; j <= k; j++) P(x - (L + k) * dir, y + j + (cola ? (k > 1 ? 1 : 0) : 0), k === 1 ? hex('#ff8a2a') : hex('#ffb060'));
  P(x + Math.round(L * 0.5) * dir, y - Math.max(1, Math.round(A * 0.3)), hex('#1a1420'));
  if (s >= 1.5) { P(x + Math.round(L * 0.5) * dir - dir, y - Math.max(1, Math.round(A * 0.3)) - 1, hex('#ffffff')); for (let i = -1; i <= 1; i++) P(x + i * dir, y - A - 1, hex('#e05a1a')); }
}

const k_K = hex('#1a1420');

// píxel seguro dentro del lienzo (respeta R.recorte porque va por pset)
const k_p = (R, x, y, c) => R.pset(Math.round(x), Math.round(y), c);

// una elipse rellena con color por píxel: f(u, v, r) con u, v en −1..1 y r la distancia normalizada
function k_elipse(R, cx, cy, rx, ry, f) {
  for (let j = Math.floor(-ry - 1); j <= Math.ceil(ry + 1); j++) for (let i = Math.floor(-rx - 1); i <= Math.ceil(rx + 1); i++) {
    const u = i / Math.max(0.5, rx), v = j / Math.max(0.5, ry), r = Math.hypot(u, v); if (r > 1) continue; const c = f(u, v, r, i, j); if (c != null) k_p(R, cx + i, cy + j, c); }
}

// la sombra pegada debajo de un objeto: una elipse plana que oscurece lo que hay
function k_sombra(R, cx, y, rx, u = 0.35) {
  const B = R.buf; for (let j = 0; j <= Math.max(1, Math.round(rx / 5)); j++) for (let i = -rx; i <= rx + 2; i++) { const px = Math.round(cx + i + 1), py = y + j;
    if (px < 0 || px > 319 || py < 0 || py > 179 || (i / (rx + 1)) ** 2 + (j / Math.max(1, rx / 4)) ** 2 > 1) continue; const k = py * 320 + px; B[k] = k_mezcla(B[k], k_K, u); }
}

// el cálamo: de la cola (ax, ay) a la punta (bx, by); rota 0–1 rompe la punta, moja 0–1 la entinta
function k_calamo(R, ax, ay, bx, by, s, rota, moja, t, d) {
  const L = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / L, uy = (by - ay) / L, roto = rota > 0, Lc = roto ? L - 2 * s : L;
  // el filo oscuro primero (un píxel a cada lado), luego la caña: clara arriba, en sombra abajo, con sus nudos
  const g = Math.max(1, Math.round(s * 0.75)), nx = -uy, ny = ux;
  for (let k = 0; k <= Lc; k += 0.5) { const px = ax + ux * k, py = ay + uy * k; for (let q = -g; q <= g; q++) k_p(R, px + nx * q, py + ny * q, k_K); }
  for (let k = 0.5; k <= Lc - 0.5; k += 0.5) { const px = ax + ux * k, py = ay + uy * k, nudo = Math.abs(((k / (3.2 * s)) % 1) - 0.5) < 0.1;
    for (let q = -g + 1; q <= g - 1; q++) k_p(R, px + nx * q, py + ny * q, nudo ? hex('#8a6a2a') : q < 0 ? hex('#f0d890') : q > 0 ? hex('#a8883a') : hex('#d8b86a'));
    if (g === 1) k_p(R, px, py, nudo ? hex('#8a6a2a') : hex('#e8c878')); }
  if (roto) { // la caña astillada y el trocito que vuela girando
    k_p(R, ax + ux * Lc + uy, ay + uy * Lc - ux, hex('#f0e0a0')); k_p(R, ax + ux * (Lc + 1), ay + uy * (Lc + 1), hex('#f0e0a0'));
    const u = Math.min(1, rota), fx = bx + d * u * 9 * s, fy = by - Math.sin(u * Math.PI) * 7 * s + u * u * 4 * s, an = u * 9;
    if (u < 1) for (let k = -1.2; k <= 1.2; k += 0.4) for (let q = 0; q < Math.max(1, Math.round(s * 0.7)); q++) k_p(R, fx + Math.cos(an) * k * s - Math.sin(an) * q, fy + Math.sin(an) * k * s + Math.cos(an) * q, k > 0.6 ? hex('#1a1420') : q ? hex('#a8883a') : hex('#f0d890'));
    if (u > 0.05 && u < 0.7) { const gx = bx + d * u * 5 * s, gy = by - Math.sin(u * Math.PI) * 4 * s; k_p(R, gx, gy, hex('#2a2a5a')); if (s >= 1.5) k_p(R, gx + 1, gy, hex('#3a3a7a')); }
    if (u > 0.4) for (const [dx, dy] of [[-1, 0], [1, 1], [0, 2], [2, 0]]) k_p(R, bx + dx * s * 0.8, by + 1 + dy * 0.5, hex('#22224a'));
  } else { k_p(R, bx, by, moja > 0 ? hex('#2a2a6a') : hex('#3a2a10')); k_p(R, bx - ux, by - uy, moja > 0.5 ? hex('#5a5ab0') : hex('#c8a050')); if (moja > 0 && Math.sin(t * 7) > 0.3) k_p(R, bx - ux - 1, by - uy, hex('#b0b8ff')); }
  return { x: Math.round(bx), y: Math.round(by) };
}

function k_gagPluma(R, x, y, t, o, s, d) {
  const rota = Math.max(0, Math.min(1.2, o.rota ?? 0)), moja = o.moja ?? 0;
  if (o.suelta) return k_calamo(R, x - d * 3 * s, y - 5 * s, x + d * 4 * s, y + 6 * s, s, rota, moja, t, d);
  // el tintero: barro vidriado verde oscuro, boca negra con la tinta que brilla
  k_sombra(R, x, y, Math.round(4 * s));
  const rx = 3.6 * s, ry = 3.2 * s, cy = y - ry;
  k_elipse(R, x, cy, rx, ry, (u, v, r) => r > 0.86 ? k_K : (u < -0.35 && v < -0.1) ? hex('#6aa07a') : u > 0.4 || v > 0.55 ? hex('#1e4a32') : hex('#2e6a48'));
  k_p(R, x - rx * 0.45, cy - ry * 0.35, hex('#d0f0d8'));
  const by = Math.round(cy - ry + 0.5), nw = Math.max(1, Math.round(1.6 * s));
  for (let i = -nw - 1; i <= nw + 1; i++) { k_p(R, x + i, by, i === -nw - 1 || i === nw + 1 ? k_K : hex('#3e7a58')); k_p(R, x + i, by - 1, Math.abs(i) > nw ? k_K : hex('#0e0a1a')); }
  if (Math.sin(t * 1.7) > 0) k_p(R, x - nw + 1, by - 1, hex('#5a5ab0'));
  // el cálamo, inclinado, metido en la tinta
  return k_calamo(R, x - d * 5 * s, by - 10 * s, x + d * 0.5, by - 1, s, rota, 1, t, d);
}

function k_gagIman(R, x, y, t, o, s, d) {
  const pega = Math.max(0, Math.min(1, o.pega ?? 0)), jx = Math.round(Math.sin(t * 47) * pega * 0.7 * s), cx = x + jx, cy = y;
  const ro = 3.6 * s, ri = 1.6 * s, Lp = 4.2 * s, pl = 1.6 * s;
  for (let j = Math.floor(-ro - 1); j <= Math.ceil(ro + 1); j++) for (let i = Math.floor(-ro - 1); i <= Math.ceil(Lp + 1); i++) {
    const u = i, v = j, r = u <= 0 ? Math.hypot(u, v) : Math.abs(v), dentro = r >= ri && r <= ro && u <= Lp, borde = r >= ri - 0.8 && r <= ro + 0.8 && u <= Lp + 0.8;
    if (!borde) continue; const px = cx + i * d, py = cy + j;
    if (!dentro) { k_p(R, px, py, k_K); continue; }
    const punta = u > Lp - pl, arriba = v < 0 ? (r > (ri + ro) / 2) : false;
    k_p(R, px, py, punta ? (v < 0 && r > ro - 0.9 ? hex('#ffffff') : v < 0 ? hex('#d8dce4') : hex('#8a92a0')) : arriba ? hex('#ff7a6a') : v > 0 && r > (ri + ro) / 2 ? hex('#8a1a1a') : hex('#d8302a'));
  }
  const tx = cx + Math.round(Lp * d);
  if (pega > 0) { // el campo entre las puntas y las chispitas
    for (let k = 0; k < 3; k++) { const ph = (t * 3 + k / 3) % 1, rr = (1 + ph * 3) * s; if (ph > 0.9) continue;
      for (let a = -1.2; a <= 1.2; a += 0.25) k_p(R, tx + d * (1 + Math.cos(a) * rr), cy + Math.sin(a) * rr * 1.3, ph < 0.5 ? hex('#fff0a0') : hex('#c8b860')); }
    for (let k = 0; k < 4; k++) if (h(k, Math.floor(t * 10), 501) < pega * 0.6) k_p(R, tx + d * (2 + h(k, 2, 502) * 5) * s, cy + (h(k, 3, 503) - 0.5) * 8 * s, hex('#ffffff'));
  }
  return { x: tx, y: cy };
}

function k_gagCinta(R, x, y, t, o, s, d) {
  const largo = Math.max(0, o.largo ?? 30), rr = 3.6 * s, cy = Math.round(y - rr), gira = o.gira ?? 0.6, an = t * gira * Math.PI * 2;
  // la cinta por el suelo, de delante del carrete hasta su remate
  const ty = y - Math.max(1, Math.round(0.6 * s)), x0 = x + d * Math.round(rr * 0.6), x1 = x0 + d * Math.round(largo), w = Math.max(1, Math.round(1.1 * s));
  for (let k = 0; k <= Math.abs(x1 - x0); k++) { const px = x0 + d * k, ond = o.ondea ? Math.round(Math.sin(k * 0.35 - t * 6) * 0.6 * s) : 0;
    for (let j = 0; j < w; j++) k_p(R, px, ty - j + ond, j === w - 1 && w > 1 ? hex('#fff8e0') : hex('#e8dcb0'));
    k_p(R, px, ty + 1 + ond, hex('#9a8a60'));
    const m = Math.round(k / s); if (k % Math.max(2, Math.round(2 * s)) === 0) k_p(R, px, ty - w + 1 + ond, m % 10 === 0 ? hex('#b02a1a') : hex('#4a3a2a'));
    if (s >= 1.5 && k % Math.round(10 * s) === 0) k_p(R, px, ty + ond, hex('#b02a1a')); }
  for (let j = -w; j <= 1; j++) { k_p(R, x1, ty + j, hex('#c8a040')); k_p(R, x1 + d, ty + j, hex('#8a6a20')); }
  // el carrete de cuero con aro de latón, su sombra y la manivela que gira
  k_sombra(R, x, y, Math.round(rr + 1));
  k_elipse(R, x, cy, rr, rr, (u, v, r) => r > 0.9 ? k_K : r > 0.72 ? (u + v < -0.4 ? hex('#fff0a0') : u + v > 0.5 ? hex('#8a6a20') : hex('#c8a040')) : (h(Math.round(u * 6), Math.round(v * 6), 504) > 0.75 ? hex('#5a3418') : u + v < -0.3 ? hex('#9a5a2a') : hex('#7a4420')));
  k_p(R, x, cy, hex('#e0c060'));
  const mx = x + Math.cos(an) * rr * 0.55, my = cy + Math.sin(an) * rr * 0.55;
  R.linea(x, cy, Math.round(mx), Math.round(my), hex('#c8a040')); k_p(R, mx, my, hex('#5a3418')); if (s >= 1.5) k_p(R, mx + 1, my, hex('#5a3418'));
  return { x: x1, y: ty };
}

function k_gagDespertador(R, x, y, t, o, s, d) {
  const su = Math.max(0, Math.min(1, o.suena ?? 0)), jx = Math.round(Math.sin(t * 53) * su * 0.9 * s), jy = -Math.round(Math.abs(Math.sin(t * 17)) * su * 2 * s);
  k_sombra(R, x, y, Math.round(5 * s), 0.35 - (jy ? 0.15 : 0));
  const cx = x + jx, by = y + jy, rc = 4.6 * s, cy = Math.round(by - 1.5 * s - rc);
  // las patas
  for (const sx of [-1, 1]) { R.linea(Math.round(cx + sx * rc * 0.5), Math.round(cy + rc * 0.8), Math.round(cx + sx * rc * 0.85), by, k_K); k_p(R, cx + sx * rc * 0.85, by - 1, hex('#c8a040')); }
  // las campanas y el martillo
  const rb = 2.3 * s, byy = Math.round(cy - rc - rb * 0.3), mart = su > 0 ? Math.sin(t * 40) * rb * 0.9 : 0;
  for (const sx of [-1, 1]) k_elipse(R, Math.round(cx + sx * rc * 0.72), byy, rb, rb, (u, v, r) => v > 0.35 ? null : r > 0.85 ? k_K : (u < -0.2 && v < -0.2) ? hex('#fff0a0') : u > 0.3 ? hex('#a8802a') : hex('#e0b84a'));
  R.linea(cx, Math.round(cy - rc), Math.round(cx + mart), Math.round(byy - rb * 0.2), k_K); k_p(R, cx + mart, byy - rb * 0.2, hex('#c8a040'));
  // el asa
  for (let a = Math.PI * 1.15; a <= Math.PI * 1.85; a += 0.1) k_p(R, cx + Math.cos(a) * rc * 0.55, cy - rc + Math.sin(a) * rc * 0.5, hex('#8a92a0'));
  // la caja roja y la esfera
  k_elipse(R, cx, cy, rc, rc, (u, v, r) => r > 0.9 ? k_K : r > 0.7 ? (u + v < -0.5 ? hex('#ff7a6a') : u + v > 0.6 ? hex('#8a1a1a') : hex('#d8302a')) : (r > 0.64 ? hex('#a8a0a0') : (u > 0.25 && v > 0.15 ? hex('#e0dcd0') : hex('#fbf8ee'))));
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; if (s >= 1.5 || k % 3 === 0) k_p(R, cx + Math.cos(a) * rc * 0.52, cy + Math.sin(a) * rc * 0.52, k % 3 === 0 ? k_K : hex('#8a8478')); }
  const hora = -Math.PI / 2 + ((o.hora ?? 7) + t / 3600) / 12 * Math.PI * 2, min = -Math.PI / 2 + (t / 60) * Math.PI * 2 * 0.2;
  R.linea(cx, cy, Math.round(cx + Math.cos(hora) * rc * 0.32), Math.round(cy + Math.sin(hora) * rc * 0.32), k_K);
  R.linea(cx, cy, Math.round(cx + Math.cos(min) * rc * 0.5), Math.round(cy + Math.sin(min) * rc * 0.5), k_K);
  k_p(R, cx, cy, hex('#c8302a'));
  k_p(R, cx - rc * 0.55, cy - rc * 0.55, hex('#ffffff'));
  // las ondas del timbre a los lados
  if (su > 0) for (const sx of [-1, 1]) for (let k = 0; k < 2; k++) { const ph = (t * 4 + k * 0.5) % 1, r = rc + (1.5 + ph * 4) * s; if (ph > 0.85) continue;
    for (let a = -0.6; a <= 0.6; a += 0.15) k_p(R, cx + sx * Math.cos(a) * r, byy + 1 * s + Math.sin(a) * r, ph < 0.4 ? hex('#fff8d0') : hex('#e0c890')); }
  return { x: Math.round(cx + mart), y: byy };
}

function k_gagBrujula(R, x, y, t, o, s, d) {
  const sale = Math.max(0, Math.min(1, o.sale ?? 0)), hacia = o.hacia ?? [d * 200, -50], gira = o.gira ?? 0;
  const rx = 4.8 * s, ry = 3.2 * s, gro = Math.max(1, Math.round(1.4 * s));
  let cx = x, cy = o.enMano ? y : Math.round(y - gro - ry);
  if (sale > 0) { if (sale >= 1) return { x: cx + hacia[0], y: cy + hacia[1] };
    const e = sale; cx = Math.round(x + hacia[0] * e); cy = Math.round(cy + hacia[1] * e - Math.sin(e * Math.PI) * 25 * s);
    for (let k = 1; k <= 4; k++) { const e2 = Math.max(0, e - k * 0.04); R.linea(Math.round(x + hacia[0] * e2) - d * 2, Math.round((o.enMano ? y : y - gro - ry) + hacia[1] * e2 - Math.sin(e2 * Math.PI) * 25 * s) + k, Math.round(x + hacia[0] * e2) - d * 2 - d * Math.round(2 * s), Math.round((o.enMano ? y : y - gro - ry) + hacia[1] * e2 - Math.sin(e2 * Math.PI) * 25 * s) + k, hex('#fff8d0')); }
  } else if (!o.enMano) k_sombra(R, x, y, Math.round(rx + 1));
  // el canto de latón y la anilla
  k_elipse(R, cx, cy + gro, rx, ry, (u, v, r) => r > 0.9 ? k_K : u < -0.4 ? hex('#e0b84a') : u > 0.4 ? hex('#8a6a20') : hex('#b8902e'));
  k_elipse(R, cx, Math.round(cy - ry - 0.5 * s), 1.2 * s, 1.2 * s, (u, v, r) => r > 0.55 || s < 1.5 ? hex('#c8a040') : null);
  // la cara: aro de latón, esfera crema con la rosa en rombos, la aguja
  k_elipse(R, cx, cy, rx, ry, (u, v, r) => r > 0.9 ? k_K : r > 0.76 ? (u + v < -0.4 ? hex('#fff0a0') : hex('#c8a040')) : (u < -0.2 && v < -0.2 ? hex('#fffaf0') : hex('#f0e6cc')));
  if (s >= 1.5) for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2; for (let q = 0.15; q < 0.65; q += 0.08) k_p(R, cx + Math.cos(a) * rx * q, cy + Math.sin(a) * ry * q, hex('#b8aa88')); }
  const an = gira ? t * gira * Math.PI * 2 + sale * 30 : -Math.PI / 2 + Math.sin(t * 3) * 0.12;
  for (let q = -0.62; q <= 0.62; q += 0.05) { const px = cx + Math.cos(an) * rx * q, py = cy + Math.sin(an) * ry * q; k_p(R, px, py, q > 0 ? hex('#d8302a') : hex('#3a4a6a')); if (s >= 2 && Math.abs(q) < 0.35) k_p(R, px, py + 1, q > 0 ? hex('#8a1a1a') : hex('#24304a')); }
  k_p(R, cx, cy, hex('#c8a040'));
  k_p(R, cx - rx * 0.5, cy - ry * 0.45, hex('#ffffff'));
  return { x: cx, y: cy };
}

function k_gagCebolla(R, x, y, t, o, s, d) {
  if (o.tabla !== false) { // la tablita de madera con su veta y su canto
    const tw = Math.round(11 * s), th = Math.max(2, Math.round(2.4 * s));
    k_sombra(R, x, y, tw);
    for (let j = 0; j < th; j++) for (let i = -tw; i <= tw; i++) k_p(R, x + i, y - j, j === th - 1 ? (i < 0 ? hex('#e0b878') : hex('#c89a5a')) : (h(i >> 1, j, 505) > 0.7 ? hex('#8a5a30') : hex('#a8743e')));
    for (let i = -tw; i <= tw; i++) if (Math.sin(i * 0.4 / s) > 0.6) k_p(R, x + i, y - th + 1, hex('#b88848'));
    k_p(R, x - tw, y - th + 1, k_K); k_p(R, x + tw, y - th + 1, k_K);
    y = y - th;
    // dos aros sueltos al lado
    for (const [ax, rr] of [[x + d * 8 * s, 1.8 * s], [x + d * 6 * s, 1.3 * s]]) k_elipse(R, Math.round(ax), Math.round(y - rr * 0.4), rr, rr * 0.45, (u, v, r) => r > 0.62 ? (v < 0 ? hex('#f4eef8') : hex('#b898c8')) : null);
  } else k_sombra(R, x, y, Math.round(6 * s));
  // la cúpula de la piel, morada con vetas, raíces y la punta seca a un lado
  const rx = 5.6 * s, ry = 2.8 * s, cy = Math.round(y - 3.6 * s), hd = Math.round(3.6 * s);
  for (let j = 0; j <= hd; j++) { const w = rx * Math.sqrt(Math.max(0, 1 - (j / (hd + 1)) ** 2)) ; for (let i = Math.round(-w); i <= Math.round(w); i++) {
    const vet = Math.abs(Math.sin(i / Math.max(1, w) * 3.2)) < 0.18; k_p(R, x + i, cy + j, Math.abs(i) >= Math.round(w) || j === hd ? k_K : vet ? hex('#5a2a4a') : i < -w * 0.3 ? hex('#b05a8a') : i > w * 0.4 ? hex('#6a2a5a') : hex('#8a3a6e')); } }
  for (let k = -2; k <= 2; k++) k_p(R, x + k * s * 0.6, cy + hd + 1, hex('#d8c8a0'));
  for (let k = 0; k < Math.max(2, Math.round(2 * s)); k++) k_p(R, x - d * (rx + k), cy + 1 - k * 0.5, hex('#c8a870'));
  // el corte: anillos concéntricos que alternan blanco y lila, con brillo de jugo
  k_elipse(R, x, cy, rx, ry, (u, v, r) => { if (r > 0.92) return k_K; const an = Math.floor(r * 6.5); return an === 0 ? hex('#fffaf8') : an & 1 ? (u + v < -0.3 ? hex('#e8d0f0') : hex('#c8a8d8')) : (u + v < -0.3 ? hex('#ffffff') : hex('#f4ecf4')); });
  if (Math.sin(t * 2) > 0.4) k_p(R, x - rx * 0.4, cy - ry * 0.4, hex('#ffffff'));
  return { x, y: cy };
}
