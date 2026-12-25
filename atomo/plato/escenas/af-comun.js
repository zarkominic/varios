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
//       una herma con busto barbado (x 96–110), el BANCO DE PIEDRA bajo con patas de león (x 122–198; asiento en y 139, garras
//       en y 148: quien se pone detrás con el suelo en 144 queda sentado; ver atenasDelante),
//       la MESA BAJA con rollos, tablilla de cera, tintero y cálamo (x 206–240; tablero en y 141) y una cesta de rollos;
//       un camino de losas de mármol que baja del pórtico; matas, piedras, una tortuga que cruza despacio y gorriones que
//       picotean. o.tortuga false: sin tortuga.
//     Cámara 'cerca' (suelo 176): MÁS CERCA DE LA MESA: una mesa de mármol con patas de león ocupa el centro (x 44–276)
//       y encima el ROLLO DESPLEGADO grande (pergamino de papiro con sus dos cilindros), una lámpara de aceite con su
//       llama, un tintero con el cálamo y un gorrión que se posa en el canto; detrás, el pórtico y la Acrópolis lejos, y
//       una rama del olivo que cuelga desde la izquierda; manchas de sol de las hojas que se mueven sobre la mesa.
//       Lo que hay en el rollo lo dicen o.rollo y o.trazo (abajo).
//   o.encuadre 'egipto': EL TEMPLO DE NEIT EN SAIS, una sala hipóstila.
//     Cámara 'general' (suelo 156), todo A LA ESCALA DE LOS ACTORES: techo azul de estrellas; dos grandes COLUMNAS
//       PAPIRIFORMES pintadas delante (x 30–52 y x 236–258) y otras dos más atrás (x 90–102 y 196–208); la pared del fondo
//       con un friso de jequer y dos registros de RELIEVES DE FIGURAS DE PERFIL de 28 px (como un actor) que van en
//       procesión hacia el centro (ofrendas, sin jeroglíficos), con la diosa Neit sentada arriba en medio, bandas de ondas
//       y grecas y un zócalo bajo (y 124–140); la puerta del santuario de 33 px (1,3 actores: hueco x 153–175, y 111–140)
//       con su gola, el disco alado, el naos y la estatuilla dorada, y dos lamparitas que tiemblan en el umbral; la LUZ
//       que entra por la celosía alta y baja en diagonal con motas de polvo; dos braseros bajos con fuego y humo de
//       incienso (x 70 y 276); la MESA baja con el rollo extendido (x 136–186; tablero en y 143, patas hasta el suelo
//       156); la mesa de ofrendas (x 214–230, y 146); un ESTANQUE delante (x 96–224, y 163–178) con lotos, ondas y un
//       ibis que pesca; un sacerdote pequeño que pasa al fondo entre las columnas y un gato sentado.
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
// Academia general: el BANCO de piedra bajo (x 122–198, asiento en y 139, garras en y 148; o.banco false: no se
// repinta), que tapa las piernas de quien está de pie justo detrás con el suelo en 144 (x 132–188): así Platón queda
// sentado; dos matas de acanto que se mecen en las esquinas de abajo y un pithos de barro con una mata a la derecha
// (por debajo de y 158: no tapan los pies en el suelo 156). Academia cerca: la rama de olivo que cuelga por
// delante, arriba a la izquierda. Egipto general: el canto de piedra del estanque y dos macetas de papiros en las
// esquinas de abajo (por debajo de y 160). Egipto cerca: nada.
export function atenasDelante(R, t, o = {}) {
  const enc = o.encuadre === 'egipto' ? 'egipto' : 'academia', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  if (enc === 'academia' && cam === 'general') { if (o.banco !== false) r_bancoBajo(R, 124, 196, 139, 148); b_acanto(R, 14, 180, t, 1); b_acanto(R, 132, 182, t, 0.8); b_pithos(R, 300, 180, t); }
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
//   'mar' (por omisión): BIMINI, BAHAMAS, SEPTIEMBRE DE 1968, la superficie. Cielo tramado con cúmulos de tres tonos a
//     tres velocidades, gaviotas y, de vez en cuando, un hidroavión que baja hacia la isla. Cámara 'general': horizonte en
//     y 64; la isla a lo lejos (x 0–176: playa blanca, palmeras y casuarinas, casitas de colores, un depósito de agua y un
//     muelle con barquitas), un velero que cruza el horizonte a la derecha; el mar turquesa con los bajos claros junto a
//     la isla, LA SOMBRA OSCURA DE LA HILERA DE BLOQUES bajo el agua (en diagonal, de abajo a la izquierda hacia x 210,
//     y 84, pasando por debajo de la barca), destellos de olas que corren, la estela del sol (x ≈ 232), dos corros de
//     burbujas de buzos que revientan en la superficie (x 62, y 154 y x 252, y 116). LA BARCA de pesca, de madera pintada
//     de blanco con la franja azul (popa en x 96, proa en x 210, borda en y ≈ 142, línea de flotación y 160): el
//     fueraborda colgado de la popa, el toldo de lona a rayas sobre dos palos, las dos botellas de aire amarillas junto a
//     la proa, la caña en su soporte, el cabo del ancla y la bandera de buceo (roja con la banda blanca) que ondea en la
//     proa. Los buzos van DE PIE EN LA BARCA (suelo 150, x 104–196): el costado de la barca (biminiDelante) les tapa las
//     piernas. Cámara 'cerca': A BORDO, A POCA ALTURA, mirando por encima de la borda de allá: horizonte en y 92, la isla
//     a la izquierda, el mar con olas; la borda de allá (y 126, sube hacia la proa a la derecha), el forro de dentro con
//     sus cuadernas, el fondo de tablas mojadas (suelo 170), las botellas de aire, la nevera, el rollo de cabo, las
//     aletas y la máscara; la popa con el fueraborda a la izquierda y la bandera de buceo en su palo (x 24). Un buzo se
//     sienta en la borda de allá (asiento y 128) y se deja caer de espaldas al agua. o.chapuzon 0–1 (las dos cámaras):
//     la salpicadura de un buzo que entra al agua, en o.xChapuzon (por omisión 226 en 'cerca', por detrás de la borda,
//     y 72 en 'general', junto a la popa).
//   'fondo': BAJO EL AGUA: LA «CARRETERA» DE BLOQUES de roca de playa (bloques casi rectangulares de cantos redondeados,
//     con las juntas entre ellos, laminados, picados, con algas y erizos), en perspectiva. Agua turquesa con la superficie
//     que riela arriba, rayos de sol que se mecen, cáusticas que corren por la arena y por los bloques cercanos, arena
//     con ondas, motas que flotan. Vida: un banco de castañetas azules, un pez ángel, una barracuda quieta, una raya que
//     cruza sobre la arena cada ≈ 20 s, gorgonias moradas que se mecen, corales cerebro, una estrella de mar y una caracola.
//     o.grietas 0–1: el dibujo de la pausa: con 0 los bloques de delante son UNA LOSA entera; al subir, las grietas
//     avanzan por ella y con 1 queda partida en bloques (sin o.grietas: los bloques, ya partidos). Cámara 'general': la
//     hilera, de abajo a la izquierda (x 0–90) hacia el fondo (x ≈ 156, y 66), y otra más tenue a la derecha; agua libre
//     a la derecha y arriba para Atom y un buzo nadando (suelo 160). Cámara 'cerca': DOS BLOQUES de cerca, a lo ancho: la
//     cara de arriba (y 104–139) con la grieta entre los dos (x ≈ 205 delante, hacia x ≈ 184 al fondo), la cara de delante
//     (y 139–166) y la arena delante (suelo 172); más hileras pequeñas al fondo, en la bruma.
//   'cuarto': EL CUARTO DE CAYCE, hacia 1940, al atardecer: papel pintado verde salvia con rosetas (desde y 48; arriba,
//     la franja de yeso: la cornisa de escayola con dentellones, ovas y perlas, el friso estarcido verde con la
//     guirnalda y sus rositas, una grieta, una mancha de humedad, el cono de luz de la lámpara de pie, el reflejo del mar
//     que riela y sube despacio, la lámpara de techo de alabastro que se mece en su cadena con su sombra y una polilla en
//     la lámpara de pie; todo se funde con una rampa antes de la zona de Atom, que queda en yeso tranquilo), la ventana de guillotina con el atardecer sobre el mar
//     (nubes que pasan, pájaros, el sol que se pone) y las cortinas de terciopelo que se mecen, el radiador, la lámpara
//     de pie encendida con su halo y motas de polvo, el diván tapizado A LA MEDIDA DE UN CHIBI TUMBADO (brazo alto con la
//     almohada en la cabecera, brazo bajo en los pies), el velador con la taza de té que humea, un cuadro de un velero, un reloj
//     de péndulo que oscila, la mesita con la máquina de escribir y papeles, la librería, la alfombra trenzada, un gato
//     dormido junto al radiador que mueve la cola. o.sueno 0–1: sobre el diván, una NUBE DE SUEÑO (crece con o.sueno) con
//     un mapa del Caribe (Florida, Cuba, las Bahamas) en el que, desde 0,6, LA ISLA DE BIMINI SE ENCIENDE con anillos;
//     tres burbujitas suben desde la cabeza (o.cabeza [x, y], por omisión la almohada). Cámara 'general': el cuarto entero
//     (suelo 156); el diván en x 112–166 (almohada x 126–144), Cayce tumbado en él (asiento y 128, cabeza en la almohada
//     x ≈ 132, y 120), el velador (x 177), la butaca orejera granate con su cojín (x 188–214) y la taquígrafa de pie junto
//     a la mesita (x ≈ 266, entre la mesa y la librería). Cámara 'cerca': el diván en x 49–112 (asiento y 124, almohada
//     x 66–88, cabeza x ≈ 76, y 114), el velador con el té (x 127), otra ventana del atardecer con sus cortinas
//     (x 150–206, y 58–118) y el radiador, el gato, un retrato pequeño y la silla de enea con la rebeca (x 236–254); la nube
//     grande encima; suelo 166.
// Devuelve { encuadre, camara, suelo, libre, …geo } con la geometría de cada vista (F_GEO).
export function bimini(R, t, o = {}) {
  const enc = F_GEO[o.encuadre] ? o.encuadre : 'mar', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  if (enc === 'mar') f_mar(R, t, o, cam); else if (enc === 'fondo') f_fondo(R, t, o, cam); else f_cuarto(R, t, o, cam);
  return { encuadre: enc, camara: cam, ...F_GEO[enc][cam] };
}
const V_BIMINI = { mar: { general: { col: ['#8ad0f0', '#3ac8c8'], geo: { suelo: 150, libre: [20, 300] } }, cerca: { col: ['#9ad8f0', '#2ab8c0'], geo: { suelo: 170, libre: [20, 300] } } },
  fondo: { general: { col: ['#1a8a9a', '#b8aa8a'], geo: { suelo: 160, libre: [20, 300] } }, cerca: { col: ['#1a7a8a', '#c8b898'], geo: { suelo: 172, libre: [20, 300] } } },
  cuarto: { general: { col: ['#5a4a3a', '#8a6a4a'], geo: { suelo: 156, libre: [20, 300] } }, cerca: { col: ['#4a3a2a', '#9a7a5a'], geo: { suelo: 166, libre: [20, 300] } } } };
// biminiDelante(R, t, o): lo que va POR DELANTE de los personajes; la escena la llama después de los actores con las
// mismas o.encuadre y o.camara. 'mar' general: el costado de la barca (de la borda a la flotación, x 96–210), la escalerilla
// colgada y la espuma que lame el casco; 'mar' cerca: la borda de este lado (y 173–180). 'fondo': hierbas marinas que
// se mecen en las esquinas de abajo y una gorgonia a la derecha. 'cuarto': la manta de cuadros sobre las PIERNAS de Cayce
// tumbado (general x 148–163, cerca x 86–102; el pecho y la cabeza quedan fuera; o.manta false la quita).
export function biminiDelante(R, t, o = {}) {
  const enc = F_GEO[o.encuadre] ? o.encuadre : 'mar', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  if (enc === 'mar') { if (cam === 'general') f_casco(R, t); else f_bordaCerca(R, t); }
  else if (enc === 'fondo') f_fondoDelante(R, t, cam);
  else if (o.manta !== false) f_manta(R, t, cam);
}
// ── G · El Triángulo ─────────────────────────────────────────────────────────────────────────────────────────
// triangulo(R, t, o): devuelve { encuadre, camara, suelo, libre, … } (las coordenadas, en la cabecera de cada encuadre).
//   o.encuadre:
//   'noche' (por omisión): EL MAR DE NOCHE entre Florida, Bermudas y Puerto Rico (lo real, sin borde de sueño). Cielo
//     tramado de nueve tonos con la Vía Láctea tenue, estrellas que titilan, una estrella fugaz cada ~11 s, la luna llena
//     con su halo y su reguero de plata en el agua, nubes de cuatro tonos en tres capas a tres velocidades, un avión con
//     sus luces de posición (roja, verde y el destello blanco) que cruza despacio. TRES FAROS en tres puntos (sin líneas ni
//     letras): dos lejanos en el horizonte, sobre un cayo con palmeras (izquierda) y una isla con casitas encendidas
//     (derecha), y uno más cerca, sobre un islote de rocas: cada uno con su haz que gira y destella al mirar hacia
//     nosotros, y su reflejo en el agua. Un CARGUERO con sus contenedores, el puente con las ventanas encendidas, sus
//     luces y su estela pasa tranquilo; lucecitas de pesqueros en el horizonte; una boya que cabecea con su luz verde. El
//     mar, con oleaje tramado que se mueve, crestas que brillan y mar de fondo que avanza.
//     Cámara 'general': horizonte y 92; faros en (44, 85), (266, 82) y (112, 98) (la linterna). El carguero navega a
//       x ≈ 26 + 3·t (o.barcoX fija su popa), línea de flotación y 103, por detrás del islote. Boya en (58, 132). o.barca
//       (por omisión true): LA BARQUITA DE ATOM en primer plano (x 158–252, proa a la derecha, farol encendido en la popa,
//       x 163, y ≈ 131): los pies en r.suelo (167 ± 1, cabecea con t; la escena usa r.suelo de cada fotograma), sitio
//       para dos chibis en x 180–236 (r.libre); el costado cercano lo pinta trianguloDelante (la regala de delante va
//       en y ≈ 163 en el centro: tapa los pies y el arranque de las piernas; asoman cuerpo y cabeza). Sin barca (o.barca false), el agua libre.
//     Cámara 'cerca': DESDE DENTRO DE LA BARCA, mirando a proa (otra composición): horizonte y 100, la luna a la izquierda
//       (64, 38) con su reguero, el faro grande sobre su islote a la derecha (linterna en (236, 52)) con un haz largo que
//       barre cielo y mar, el carguero a lo lejos a la izquierda; delante, las bordas que convergen en la proa (160, 122),
//       el banco (y 146–151), el farol encendido sobre el banco (x 214), cabos, un cubo, una caja de aparejos, los remos
//       y un charquito en el fondo que refleja el farol. Atom de pie en el fondo de la barca: suelo 176, x 110–220.
//       La brújula del gag 6 la pinta la escena en su mano con g_brujula.
//   'abismo': EL FONDO DEL MAR DE LA LEYENDA (con borde de sueño: o.borde, por omisión true): agua tramada que se oscurece
//     hacia abajo, ruinas lejanas en la bruma (un templo con frontón, una columnata), la escalinata de un templo con sus
//     sillares, grietas, algas y percebes, columnas rotas, tambores de columna caídos en la arena, abanicos de mar,
//     corales, estrellas de mar, conchas, erizos; EL CRISTAL (c_cristal) brilla y lanza su rayo hacia arriba; un rayo de
//     sol baja hasta él (o.sol, por omisión true) con las cáusticas que bailan en la arena; vida: nieve marina, un banco de
//     peces, un mero, una medusa, burbujas que suben de las grietas, un cangrejo, anémonas y laminarias que se mecen.
//     o.brillo 0–1 (0,85): la fuerza del cristal. o.cristal (por omisión true): false lo quita (para que la escena lo pinte
//     ella, p. ej. con otra escala).
//     Cámara 'general': escalinata centrada en x 190 (peldaños: y 151–158, 144–151, 137–144, 130–137; plataforma y 124–130,
//       x 124–256); EL CRISTAL en (190, 127) (escala 2: punta y ≈ 67). Columnas rotas en x 146 y x 236 sobre la
//       plataforma. Arena: suelo 164 para los pies, libre x 22–112 y 262–300 (delante de la escalinata, x 112–268, también
//       se puede, tapándola). trianguloDelante pinta laminarias y una roca en las esquinas de abajo (x < 22 y x > 300).
//     Cámara 'cerca': EL CRISTAL GRANDE (escala 3,4) en (200, 150) sobre su altar de piedra con la greca de oricalco
//       (x 162–238, y 147–166; la greca, rombos y puntos), punta y ≈ 48; una columna rota a la izquierda (x 84–104), tambores caídos a la derecha
//       (x 252–320, y 146–166), la columnata lejana en la bruma. Suelo 172; libre x 20–76, 110–156 y 244–304.
//     El borde de sueño (viñeteado de bruma turquesa y oro con chispas) va encima de todo lo del decorado; los actores
//     de la escena quedan por dentro de él, en la zona clara.
export function triangulo(R, t, o = {}) {
  const enc = o.encuadre === 'abismo' ? 'abismo' : 'noche', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  if (enc === 'noche') return cam === 'cerca' ? g_nocheCerca(R, t, o) : g_nocheGeneral(R, t, o);
  return cam === 'cerca' ? g_abismoCerca(R, t, o) : g_abismoGeneral(R, t, o);
}
const V_TRI = { noche: { general: { col: ['#0a1a3a', '#1a3a6a'], geo: { suelo: 166, libre: [20, 300] } }, cerca: { col: ['#0a1a3a', '#2a4a7a'], geo: { suelo: 176, libre: [20, 300] } } },
  abismo: { general: { col: ['#0a2a4a', '#1a4a6a'], geo: { suelo: 160, libre: [20, 300] } }, cerca: { col: ['#0a2a4a', '#3a8aaa'], geo: { suelo: 172, libre: [20, 300] } } } };
// trianguloDelante(R, t, o): lo que va por delante de los personajes, con las mismas opciones que triangulo(); la escena
// lo llama DESPUÉS de los actores. 'noche' 'general' con barca: el costado cercano de la barquita (tablas de tingladillo,
// la regala con su brillo de luna, el escálamo y el remo que entra en el agua) y el agua que lame el casco, con la espuma;
// tapa las piernas de quien va en la barca. 'noche' 'cerca': nada (la barca entera va detrás de Atom). 'abismo': las
// laminarias que se mecen y una roca con percebes en las esquinas de abajo, y unas burbujas; no tapan la zona libre.
export function trianguloDelante(R, t, o = {}) {
  const enc = o.encuadre === 'abismo' ? 'abismo' : 'noche', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  if (enc === 'noche') { if (cam === 'general' && o.barca !== false) g_barcaDelante(R, t, o); return; }
  g_abismoDelante(R, t, cam);
}
// c_cristal(R, x, y, t, o): UN CRISTAL enorme de la leyenda, de pie sobre (x, y) (y la base): un prisma hexagonal con
// punta, como el cuarzo, translúcido (deja ver lo de detrás), cuatro caras con su luz (la de la derecha la más clara,
// más claras hacia la punta), estrías de crecimiento, las
// aristas brillantes, fracturas internas, un núcleo que late, UN BRILLO QUE GIRA (una banda clara que recorre las caras),
// destellos en estrella alrededor, el halo y, con o.rayo (true), EL RAYO que sube desde la punta con pulsos de luz.
// o.escala (1 = 30 px de alto, 13 de ancho); o.brillo 0–1 (0,8): la fuerza del halo, del núcleo y del rayo;
// o.rayoHasta: la y donde acaba el rayo (0; si el cristal está debajo de la barra del año, x 20–170, pásale 24);
// o.racimo (true): dos cristales pequeños al pie.
export function c_cristal(R, x, y, t, o = {}) {
  const s = o.escala ?? 1, br = o.brillo ?? 0.8, H = 30 * s, wb = 6.6 * s, cuerpo = 18 * s, X = Math.round(x), Y = Math.round(y);
  const apex = Y - H, topB = Y - cuerpo, pulso = 0.85 + Math.sin(t * 2.2) * 0.15;
  // el halo
  const rH = 18 * s * (0.6 + br * 0.8);
  for (let j = -Math.ceil(rH); j <= rH; j++) for (let i = -Math.ceil(rH); i <= rH; i++) { const d = Math.hypot(i, j * 0.85) / rH; if (d >= 1) continue; const xx = X + i, yy = Y - H * 0.5 + j;
    if ((xx >= 272 && yy <= 48)) continue; g_tinta(R, xx, yy, G.brillo, (1 - d) * (1 - d) * 0.5 * br * pulso * (0.7 + g_b4(xx, yy) * 0.6)); }
  // el rayo que sube
  if (o.rayo !== false) { const hasta = o.rayoHasta ?? 0;
    for (let yy = Math.floor(apex) - 1; yy >= hasta; yy--) { const u = (apex - yy) / Math.max(1, apex - hasta), w = (1.2 + u * 2.5) * s * 0.7, pul = Math.max(0, Math.sin((yy * 0.12 + t * 5))) ** 4;
      for (let i = -Math.ceil(w + 1); i <= w + 1; i++) { const f = 1 - Math.abs(i) / (w + 1); if (f <= 0) continue; const xx = X + i; if ((xx >= 272 && yy <= 48) || (xx >= 16 && xx <= 174 && yy <= 22)) continue;
        g_tinta(R, xx, yy, f > 0.6 ? G.cristalB : G.brillo, br * (1 - u * 0.7) * f * (0.45 + pul * 0.5)); } } }
  // los dos cristales pequeños del pie (por detrás y a los lados)
  if (o.racimo !== false && s >= 0.8) { c_cristal(R, X - 7 * s, Y + 1, t + 1.3, { escala: s * 0.42, brillo: br * 0.5, rayo: false, racimo: false }); c_cristal(R, X + 8 * s, Y + 1, t + 2.1, { escala: s * 0.32, brillo: br * 0.5, rayo: false, racimo: false }); }
  // el cuerpo: cada píxel según su cara
  const banda = ((t * 0.35) % 1) * 2.8 - 1.4, nucleo = 0.35 + br * 0.4 * pulso;
  for (let yy = Math.floor(apex); yy <= Y; yy++) {
    const enPunta = yy < topB, hw = enPunta ? wb * 0.92 * (yy - apex) / (topB - apex) : wb * (0.92 + (yy - topB) / cuerpo * 0.08);
    if (hw < 0.5) { R.pset(X, yy, G.cristalB); continue; }
    for (let xx = Math.floor(X - hw); xx <= Math.ceil(X + hw); xx++) {
      const u = (xx + 0.5 - X) / hw; if (Math.abs(u) > 1) continue;
      // cuatro caras: la de la izquierda en sombra, dos de frente y la de la derecha, la que coge la luz
      const cara = u < -0.55 ? 0 : u < 0.05 ? 1 : u < 0.6 ? 2 : 3;
      let c = cara === 0 ? G.cristalS : cara === 1 ? G.cristalM : cara === 2 ? u_mezcla(G.cristalM, G.cristal, 0.6) : G.cristal, a = 0.74;
      if (enPunta) c = u_mezcla(c, G.cristalB, cara === 0 ? 0.1 : 0.3);
      // más clara hacia arriba; dentro de cada cara, más oscura junto a la arista de su izquierda
      const lu = cara === 0 ? (u + 1) / 0.45 : cara === 1 ? (u + 0.55) / 0.6 : cara === 2 ? (u - 0.05) / 0.55 : (u - 0.6) / 0.4;
      c = u_mezcla(c, G.cristalB, (1 - (yy - apex) / H) * 0.22); if (lu < 0.25) c = u_mezcla(c, G.cristalK, 0.18);
      // las estrías de crecimiento del cuerpo
      if (!enPunta && ((Y - yy) % Math.max(3, Math.round(4 * s))) === 0 && h(xx >> 1, yy, 204) > 0.35) c = u_mezcla(c, G.cristalB, 0.18);
      // el núcleo que late, la banda de brillo que gira y las fracturas
      const dc = Math.abs(u) * 0.8 + Math.abs(yy - (Y - H * 0.45)) / H; if (dc < 0.55) c = u_mezcla(c, G.cristalB, (0.55 - dc) * nucleo * 1.3);
      if (Math.abs(u - banda) < 0.12) { c = u_mezcla(c, G.cristalB, 0.6); a = 0.9; }
      const fr = (xx - X) * 0.6 + (yy - Y) * 0.35; if (Math.abs(((fr / s) % 11 + 11) % 11 - 5) < 0.35 && h(xx >> 1, yy >> 2, 201) > 0.55) c = u_mezcla(c, G.cristalB, 0.4);
      // las aristas (claras) y el contorno (oscuro a la izquierda, luz a la derecha)
      const borde = Math.abs(u) > 1 - 1.2 / hw, arista = Math.abs(u + 0.55) < 0.6 / hw || Math.abs(u - 0.05) < 0.6 / hw || Math.abs(u - 0.6) < 0.6 / hw;
      if (arista) { c = u_mezcla(c, G.cristalB, cara >= 2 ? 0.65 : 0.4); a = 0.95; }
      if (borde) { c = u < 0 ? G.cristalK : u_mezcla(G.cristal, G.cristalB, 0.5); a = 0.95; }
      if (yy === Y) { c = G.cristalK; a = 0.9; }
      g_tinta(R, xx, yy, c, a);
    }
  }
  // la línea donde la punta se junta con el cuerpo
  for (let xx = Math.round(X - wb * 0.9); xx <= Math.round(X + wb * 0.9); xx++) g_tinta(R, xx, Math.round(topB), G.cristalB, 0.5);
  // los destellos en estrella que aparecen y se apagan alrededor y encima
  for (let k = 0; k < 5; k++) { const u = (t * 0.6 + k * 0.2) % 1, ex = X + (h(k, Math.floor(t * 0.6 + k * 0.2), 202) - 0.5) * wb * 2.4, ey = Y - H * (0.15 + h(k, Math.floor(t * 0.6 + k * 0.2), 203) * 0.85), l = Math.round(Math.sin(u * Math.PI) * (1 + s * 1.2));
    if (l < 1) continue; R.pset(Math.round(ex), Math.round(ey), G.cristalB);
    for (let i = 1; i <= l; i++) { const a = 0.9 - i / (l + 1); g_tinta(R, ex + i, ey, G.cristalB, a); g_tinta(R, ex - i, ey, G.cristalB, a); g_tinta(R, ex, ey + i, G.cristalB, a); g_tinta(R, ex, ey - i, G.cristalB, a); } }
}
// ── H · El Ojo del Sahara ────────────────────────────────────────────────────────────────────────────────────
export function sahara(R, t, o = {}) {
  const cupula = typeof o.cupula === 'number' || o.encuadre === 'cupula';
  if (cupula) return h_cupula(R, t, o);
  if (o.camara === 'cerca') return h_cerca(R, t, o);
  return h_espacio(R, t, o);
}
const V_SAHARA = { espacio: { general: { col: ['#0a0a1a', '#c08a50'], geo: { suelo: 180, libre: [20, 300] } }, cerca: { col: ['#e8c890', '#c08a50'], geo: { suelo: 160, libre: [20, 300] } } } };
// saharaDelante(R, t, o): lo que va POR DELANTE de los personajes; la escena lo llama DESPUÉS de los actores, con las
// mismas opciones que sahara. En 'espacio' 'cerca': dos bloques de cuarcita caídos abajo a la izquierda (x 0–34,
// y 152–180) con una mata, otra mata abajo a la derecha (x 300–320) y granos de arena que vuelan a ras de suelo. En la
// pausa de la cúpula: piedras y una mata en las esquinas de abajo y la arena que vuela. Desde la órbita no pinta nada.
export function saharaDelante(R, t, o = {}) {
  const cupula = typeof o.cupula === 'number' || o.encuadre === 'cupula';
  if (!cupula && o.camara !== 'cerca') return;
  const P = h_PS;
  if (!cupula) {
    // los dos bloques caídos: losas de cuarcita con su cara de luz (derecha, de cara al sol), la de sombra y su sombra
    h_bloque(R, 0, 160, 26, 20, 3); h_bloque(R, 18, 168, 20, 12, 7);
    h_mata(R, 30, 179, t, 1.2, 4); h_mata(R, 312, 179, t, 1.1, 9);
  } else {
    h_bloque(R, -4, 170, 22, 10, 11); h_bloque(R, 296, 172, 26, 8, 12);
    h_mata(R, 24, 179, t, 1, 13); h_mata(R, 300, 180, t, 1.1, 14);
  }
  // la arena que vuela a ras de suelo, por delante de todo
  for (let k = 0; k < 16; k++) {
    const x = Math.round(((h(k, 1, 690) * 360 + t * (70 + 40 * h(k, 2, 690))) % 360) - 20), y = Math.round(cupula ? 166 + h(k, 3, 690) * 14 : 158 + h(k, 3, 690) * 22);
    const l = 3 + Math.floor(h(k, 4, 690) * 5);
    for (let i = 0; i < l; i += 2) R.pset(x - i, y + (i > 3 ? 0 : 0), i === 0 ? P.arenaL : P.arenaM);
  }
}
// ── I · Santorini y Akrotiri ─────────────────────────────────────────────────────────────────────────────────
// santorini(R, t, o): devuelve la geometría del encuadre ({ encuadre, camara, suelo, libre, horizonte, … }). o.encuadre:
//   'isla' (por omisión): SANTORINI HACE UNOS TRES MIL SEISCIENTOS AÑOS, desde el mar. o.erupcion 0–1 (por omisión 0 en
//     la general y 0,75 en la cerca): 0, la isla en calma (un hilo de vapor en el islote); 0,05–0,45 la columna de ceniza
//     sube desde el islote del centro (con su base roja, bombas encendidas y rayos dentro); 0,3–0,85 se abre arriba en
//     un paraguas de ceniza que deriva al este y deja caer una cortina gris sobre el mar; el cielo se oscurece a pardo y
//     el sol se apaga a naranja; 0,6–0,95 el islote se hunde (el agua hierve, sale vapor) y con 1 en su sitio solo
//     quedan el agua revuelta y los anillos de espuma. Todo DE LEJOS: nadie en el agua ni bajo la ceniza.
//     Cámara 'general': la isla entera en anillo (los acantilados de la caldera con sus capas blanca, roja y negra, los
//     bancales de la ladera de fuera, cinco pueblos de casas claras y ocres, con Akrotiri en la costa de delante a la
//     izquierda y su espigón, el monte del sureste, dos canales al mar), Ios y Anafi azuladas en el horizonte (y 62),
//     cielo tramado con nubes de tres tonos a tres velocidades, gaviotas, el sol (238, 30) con su reguero en el mar, y
//     seis barcos minoicos de vela a rayas: con erupción < 0,12 se mecen (y hay dos en la caldera y tres varados en
//     Akrotiri); a partir de ahí huyen hacia fuera, hacia los lados, con su estela (más deprisa cuanto más fuerte).
//     o.orilla (por omisión true): una repisa de roca volcánica en primer plano abajo a la izquierda (x 0–126, techo
//     plano en y 170 de x 10 a 104), con matas al viento, una alcaparra en flor, la espuma que lame su pie y una gaviota
//     posada: ahí se plantan los personajes (suelo 170). o.orilla false: solo mar (suelo 180).
//     Cámara 'cerca': UN BARCO MINOICO QUE HUYE en primer plano, hacia la derecha, con la vela cuadrada a rayas hinchada
//     por el viento, la verga y la botavara, el mástil (x 168, y 38–158) con su gallardete, los estays, la cabina de
//     toldo a rayas en popa (x 54–94), la popa curva alta (x 28) y la roda con su remate de pez (x 300), el remo de
//     gobierno, los remos que bogan, la banda de rombos del casco, tinajas amarradas (x 240–266) y un rollo de cabo; el
//     mar que corre hacia atrás, la ola de proa y la estela, tres barcos lejanos que también huyen, gaviotas, y al fondo
//     a la izquierda la isla en el horizonte (y 100) con la columna y su paraguas (x 24–160). Cubierta y 151–167: los
//     pies en y 166, libre x 96–232.
//   'akrotiri': AKROTIRI EN 1967, bajo el techo de lona de la excavación (la lona translúcida, combada entre vigas, con
//     su dobladillo que ondea; dos rendijas por las que entra el sol en haces con polvo), y por debajo, el cielo y la
//     ladera con bancales y olivos; el borde de la zanja (y ≈ 41) con su vida: un burro con serones que mueve la cola y
//     las orejas, un obrero que acarrea un cesto, otro con el pico y otro que criba (cae el polvo), el trípode de la
//     polea con un cubo que sube y baja (x 113); la pared de ceniza con sus capas de pómez; y saliendo de la ceniza, la
//     ciudad de la Edad del Bronce: CALLES VACÍAS. Cámara 'general' (suelo 156): la casa de tres pisos de la izquierda
//     (x 2–98: sillares en la esquina, vigas de madera, ventanas con marco y la puerta, x 34–50, con su bombilla de obra),
//     el callejón con la polea (x 98–128), la casa del centro (x 128–208) con la fachada de arriba caída que deja ver EL
//     FRESCO (x 138–200, y 76–104: barcos, delfines y golondrinas sobre blanco) y abajo los vanos entre pilares con
//     tinajas dentro, la casa de la derecha (x 210–320) con su escalera de piedra (x 212–246) y la escalera de mano
//     (x 298–312), una hilera de tinajas en la calle (x 218–296, base y 150, una rota), cestos de goma, el montón de
//     ceniza con la pala, la carretilla (x 178–206), la mira a rayas; la calle de losas (y 140–156) y el suelo de la
//     excavación (y 156–180) con su cordel y sus estacas; golondrinas de verdad que cruzan bajo la lona. o.fresco 0–1
//     (por omisión 1): cuánto del fresco está limpio de ceniza.
//     Cámara 'cerca' (suelo 172): EL FRESCO DE CERCA (x 18–302, y 20–134): las cenefas de rombos y puntos, las rocas
//     de bandas rojas, azules y ocres con lirios rojos, seis golondrinas en parejas, el pueblo de la orilla, dos barcos
//     con remos, toldo y vela a rayas, cuatro delfines que saltan, el mar de ondas; las faltas de enlucido y las grietas;
//     el zócalo ocre veteado y el suelo de ceniza con las herramientas (la paleta, los pinceles, la bandeja con
//     fragmentos x 228–270, el cuaderno con trazos, el quinqué encendido x 296). o.limpio 0–1 (por omisión crece con t,
//     de 0,25 a 0,92): hasta dónde se ha quitado la ceniza (de izquierda a derecha, con el borde en diagonal). o.mano
//     (por omisión true): la mano canónica de un excavador (manga caqui, brazo desde abajo a la derecha) que barre la
//     ceniza con un pincel en el borde limpio, y el polvo que salta; con false no hay mano (para poner un chibi delante:
//     libre x 24–180 en y 172).
// santoriniDelante(R, t, o) (con las mismas o, DESPUÉS de los personajes): isla general, la ceniza que cae (erupción
//   > 0,5) y la espuma que salta en el borde de la repisa; isla cerca, la rociada de la ola de proa y la ceniza; akrotiri
//   general, el poste de la lona (x 0–6) y, abajo a la derecha, un cesto de goma con una piqueta (x 290–319, y 162–180),
//   y motas de polvo; akrotiri cerca, motas de polvo en la luz.
export function santorini(R, t, o = {}) {
  const enc = o.encuadre === 'akrotiri' ? 'akrotiri' : 'isla', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  const g = enc === 'isla' ? (cam === 'cerca' ? i_barcoHuye(R, t, o) : i_isla(R, t, o)) : (cam === 'cerca' ? i_fresco(R, t, o) : i_akrotiri(R, t, o));
  return { encuadre: enc, camara: cam, ...g };
}
const V_SANTO = { isla: { general: { col: ['#8ac0e8', '#2a6aa8'], geo: { suelo: 180, libre: [20, 300] } }, cerca: { col: ['#9a8a7a', '#2a6aa8'], geo: { suelo: 166, libre: [20, 300] } } },
  akrotiri: { general: { col: ['#d8c8a8', '#c8b090'], geo: { suelo: 156, libre: [20, 300] } }, cerca: { col: ['#f0e8d8', '#c8b090'], geo: { suelo: 172, libre: [20, 300] } } } };
export function santoriniDelante(R, t, o = {}) {
  const enc = o.encuadre === 'akrotiri' ? 'akrotiri' : 'isla', cam = o.camara === 'cerca' ? 'cerca' : 'general', P = I_C;
  if (enc === 'isla') {
    const e = i_cl(o.erupcion ?? (cam === 'cerca' ? 0.75 : 0));
    if (cam === 'general') {
      // la espuma que salta contra el borde de la repisa
      if (o.orilla !== false) for (let k = 0; k < 6; k++) { const u = (t * 0.8 + k * 0.173) % 1; if (u > 0.5) continue; const x = 118 + k * 2 + u * 6, y = 176 - Math.sin(u * Math.PI * 2) * (4 + k % 3); i_ps(R, x, y, P.espuma, 0.85); }
    } else {
      // la rociada de la ola de proa, que salta por encima de la regala
      for (let k = 0; k < 14; k++) { const ph = (t * 0.7 + h(k, 1, 300)) % 1.4; if (ph > 0.6) continue; const u = ph / 0.6, x = 300 - u * (10 + h(k, 2, 300) * 30), y = 168 - Math.sin(u * Math.PI) * (8 + h(k, 3, 300) * 14) + u * 4; i_ps(R, x, y, k % 3 ? P.espuma : P.blanco, 1 - u * 0.5); }
    }
    // la ceniza que cae, copos grises que bajan en diagonal
    if (e > 0.5) { const n = Math.round((e - 0.5) * 50); for (let k = 0; k < n; k++) { const x = ((h(k, 4, 301) * 340 + t * (6 + k % 4)) % 340) - 10, y = (h(k, 5, 301) * 190 + t * (10 + k % 5 * 3)) % 190 - 5; i_ps(R, x, y, k % 2 ? P.copo : P.copoS, 0.75); } }
    return;
  }
  if (cam === 'general') {
    // el poste de la lona, delante a la izquierda: madera con vetas, luz a la derecha
    for (let y = 0; y < 180; y++) for (let x = 0; x <= 6; x++) R.pset(x, y, x === 6 ? P.k : i_rampa(P.madera, 1 + x * 0.45 + (h(x, y >> 2, 302) - 0.5) * 0.8, x, y));
    for (const y of [36, 37, 92, 93]) for (let x = 0; x <= 8; x++) R.pset(x, y, x === 8 ? P.k : P.cuerda);   // las ligaduras de cuerda
    // un cesto de goma negro (zembil) con una piqueta apoyada, abajo a la derecha
    for (let y = 164; y < 180; y++) { const u = (y - 164) / 16, w = 14 - u * 3; for (let x = Math.round(306 - w); x <= 306 + w && x < 320; x++) { const lx = (x - 306) / w; R.pset(x, y, y === 164 || y === 165 ? P.gomaL : i_rampa(P.goma, 1.4 + lx * 0.9 + (h(x, y, 303) < 0.08 ? 1 : 0), x, y)); } }
    for (let i = 0; i < 16; i++) R.pset(Math.round(296 + i * 0.6), 162 - Math.round(Math.sin(i / 15 * Math.PI) * 5), P.goma[0]);
    R.linea(286, 180, 300, 150, P.madera[1]); R.linea(287, 180, 301, 150, P.madera[3]); R.linea(294, 150, 308, 154, P.hierro); R.linea(294, 151, 308, 155, P.hierroL);
  }
  // motas de polvo que flotan en la luz, por delante
  for (let k = 0; k < 18; k++) { const x = (h(k, 6, 304) * 320 + Math.sin(t * 0.4 + k) * 8 + t * 1.5) % 320, y = (h(k, 7, 304) * 150 + 20 + Math.sin(t * 0.3 + k * 2) * 6) % 170; if (h(k, 8, 304) < 0.5 || Math.sin(t * 1.3 + k) > 0.3) i_ps(R, x, y, P.mota, 0.55); }
}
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
    for (const [mx, my] of [[114, 150], [264, 150], [278, 150]]) { rect(mx - 3, my - 5, mx + 3, my, BA.barro); rect(mx + 1, my - 5, mx + 3, my, BA.barroS); rect(mx - 4, my - 6, mx + 4, my - 6, BA.barroL); R.disco(mx, my - 9, 3.5, (x2, y2) => (h(x2, y2, 513) < 0.3 ? BA.hierbaS : x2 > mx ? BA.hierbaL : BA.hierba)); }
    { const px = 132, py = 120; R.disco(px, py, 6, BA.muroS); rect(px - 7, py - 6, px + 7, py, BA.muro); rect(px - 7, py - 6, px + 7, py - 5, BA.muroL); rect(px + 4, py - 4, px + 7, py, BA.muroS); for (let x = px - 6; x < px + 7; x += 4) pset(x, py - 3, BA.muroJ);
      rect(px - 6, py - 17, px - 5, py - 6, BA.cedroS); rect(px + 5, py - 17, px + 6, py - 6, BA.cedroS); rect(px - 7, py - 18, px + 7, py - 17, BA.cedro); R.disco(px, py - 16, 1.5, BA.cedroL); R.linea(px, py - 15, px, py - 9, hex('#8a7a5a')); rect(px - 1, py - 9, px + 1, py - 7, BA.barro);
      rect(px - 9, py + 1, px + 2, py + 2, BA.sombraT); }
    b_herma(R, 103, suelo);
    r_bancoBajo(R, 124, 196, 139, 148);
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
  return { ...V_ATENAS.academia.general, horizonte: hor, sol: [226, 26], banco: [124, 196, 139], mesa: [206, 240, 141], herma: [96, 110], olivo: [22, 48], portico: [200, 320, 138], columnas: [212, 240, 268, 296], acropolis: [152, 36], camino: [192, 252] };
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
function b_brasero(R, x, suelo, t, k, alto = 18) {
  const { rect, pset } = R, yb = suelo - alto;   // yb: arriba del pie (alto: lo que mide el pie, 18 por omisión)
  rect(x - 1, yb, x + 1, suelo, hex('#8a5a2a')); rect(x + 1, yb, x + 1, suelo, hex('#5a3a1a')); rect(x - 5, suelo - 1, x + 5, suelo, hex('#6a4220')); rect(x - 6, suelo + 1, x + 2, suelo + 1, BA.areniscaK);
  if (alto < 14) { rect(x - 3, yb + 3, x + 3, yb + 3, hex('#a8702a')); pset(x - 3, yb + 4, hex('#7a4a1a')); pset(x + 3, yb + 4, hex('#7a4a1a')); }
  for (let j = 0; j < 4; j++) rect(x - 6 + j, yb - 4 + j, x + 6 - j, yb - 4 + j, j === 0 ? hex('#d09a4a') : j < 2 ? hex('#a8702a') : hex('#7a4a1a'));
  for (let i = -5; i <= 5; i++) { const f = Math.sin(t * 11 + i * 1.7 + k) * 1.5 + Math.sin(t * 7 + i) * 1, al = Math.max(0, Math.round(4 - Math.abs(i) * 0.6 + f)); for (let j = 0; j < al; j++) pset(x + i, yb - 5 - j, j > al - 2 ? BA.fuegoL : j > 0 ? BA.fuego : BA.brasa); }
  pset(x - 2, yb - 5, BA.fuegoL); pset(x + 2, yb - 5, BA.brasa);
  for (let i = 0; i < 9; i++) { const u = ((t * 0.12 + i / 9 + k * 0.3) % 1), xx = Math.round(x + Math.sin(u * 7 + k + t * 0.5) * (2 + u * 5)), yy = Math.round(yb - 10 - u * 60); if ((xx + yy + i) % 3 === 0 && u > 0.6) continue; R.disco(xx, yy, u < 0.25 ? 1 : 2, u > 0.55 ? b_mezcla(BA.humo, BA.arenisca, 0.6) : BA.humo); }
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
    // la pared del fondo, A LA ESCALA DE LOS ACTORES: sillares con juntas y grano, el friso de jequer, dos registros de
    // relieves de figuras de 28 px (como los actores) que van en procesión hacia la puerta, las bandas de ondas y grecas
    // y un zócalo bajo (y 126–140, a la cintura de quien pasa al fondo)
    b_paredEg(R, 0, 319, 26, 140, [], 0);
    r_registroEg(R, 0, 145, 68, 1, 0); r_registroEg(R, 183, 319, 68, -1, 3);
    r_registroEg(R, 0, 141, 112, 1, 5); r_registroEg(R, 187, 319, 112, -1, 8);
    b_ondas(R, 0, 319, 73, BA.azulEg); b_greca(R, 0, 319, 77, BA.rojoEg);
    for (let x = 0; x < 320; x++) { pset(x, 115, BA.azulEg); pset(x, 116, BA.oroEg); pset(x, 117, BA.rojoEg); }
    b_ondas(R, 0, 319, 119, b_mezcla(BA.azulEg, BA.arenisca, 0.35));
    for (let y = 124; y <= 140; y++) for (let x = 0; x < 320; x++) { const m = x % 20; pset(x, y, y === 124 ? BA.areniscaK : y === 125 ? BA.oroEg : m < 2 ? BA.areniscaS : y > 137 ? BA.areniscaSS : (m > 8 && m < 11) || (m === 5 && y > 128 && y < 135) || (m === 15 && y > 128 && y < 135) ? BA.rojoEg : h(x >> 1, y >> 1, 581) < 0.2 ? BA.areniscaS : BA.arenisca); }
    // en el centro del registro de arriba, la gran diosa sentada a la que van las procesiones (Neit con su arco y la
    // corona roja; una silueta pintada, sin letras), en su trono con el respaldo bajo
    { const gx = 157, gy = 68; rect(gx - 1, gy - 9, gx + 11, gy, BA.ocreEg); rect(gx - 1, gy - 9, gx + 11, gy - 9, BA.oroEgL); rect(gx - 1, gy - 15, gx + 1, gy - 9, BA.ocreEg); pset(gx + 1, gy - 15, BA.oroEgL); for (let x = gx; x < gx + 11; x += 3) rect(x, gy - 7, x + 1, gy - 2, BA.azulEg);
      rect(gx + 3, gy - 22, gx + 9, gy - 10, BA.verdeEg); rect(gx + 8, gy - 22, gx + 9, gy - 10, BA.verdeEgL); rect(gx + 3, gy - 10, gx + 13, gy - 8, BA.verdeEg); rect(gx + 3, gy - 10, gx + 13, gy - 10, BA.verdeEgL);
      rect(gx + 11, gy - 7, gx + 13, gy - 1, BA.pielEg); rect(gx + 11, gy, gx + 15, gy, BA.pielEg);
      rect(gx + 4, gy - 21, gx + 9, gy - 20, BA.azulEgL); rect(gx + 5, gy - 19, gx + 8, gy - 19, BA.oroEg);
      rect(gx + 8, gy - 17, gx + 16, gy - 16, BA.pielEg); R.disco(gx + 7, gy - 25, 3, BA.pielEg); rect(gx + 3, gy - 27, gx + 5, gy - 22, BA.negroEg); pset(gx + 9, gy - 26, BA.negroEg);
      rect(gx + 4, gy - 31, gx + 10, gy - 28, BA.rojoEg); rect(gx + 4, gy - 31, gx + 5, gy - 28, BA.rojoEgL); rect(gx + 4, gy - 34, gx + 5, gy - 31, BA.rojoEg); R.linea(gx + 5, gy - 32, gx + 8, gy - 35, BA.oroEg);
      R.linea(gx + 18, gy - 27, gx + 20, gy - 17, BA.negroEg); R.linea(gx + 20, gy - 17, gx + 18, gy - 7, BA.negroEg); R.linea(gx + 18, gy - 27, gx + 18, gy - 7, BA.ocreEg);
      rect(gx - 3, gy + 1, gx + 19, gy + 1, BA.areniscaK); }
    // la puerta del santuario, a la escala de los actores (33 px, 1,3 veces un actor): la gola con sus hojas pintadas,
    // el toro, el dintel con el disco alado, las jambas y el interior oscuro con el naos y la estatuilla dorada
    { const x0 = 152, x1 = 176, yH = 107;
      rect(x0 - 6, yH - 9, x1 + 6, yH - 2, BA.arenisca); for (let x = x0 - 6; x <= x1 + 6; x++) { const m = (x - x0) % 3; for (let y = yH - 8; y <= yH - 4; y++) pset(x, y, m === 0 ? BA.areniscaS : y < yH - 6 ? (m === 1 ? BA.verdeEg : BA.azulEg) : BA.rojoEg); }
      rect(x0 - 6, yH - 9, x1 + 6, yH - 9, BA.areniscaL); rect(x0 - 5, yH - 3, x1 + 5, yH - 2, BA.azulEg); rect(x0 - 5, yH - 2, x1 + 5, yH - 2, BA.azulEgL);
      rect(x0 - 3, yH - 1, x1 + 3, yH + 3, BA.areniscaL); rect(x0 - 3, yH + 3, x1 + 3, yH + 3, BA.areniscaS);
      R.disco(164, yH + 1, 1.6, BA.oroEg); pset(164, yH + 1, BA.rojoEg); for (let i = 3; i < 11; i++) { pset(164 - i, yH + 1 - (i < 6 ? 1 : 0), BA.azulEg); pset(164 + i, yH + 1 - (i < 6 ? 1 : 0), BA.azulEg); pset(164 - i, yH + 2, BA.oroEg); pset(164 + i, yH + 2, BA.oroEg); }
      rect(x0 - 3, yH + 4, x0, 140, BA.areniscaL); rect(x0 - 3, yH + 4, x0 - 3, 140, BA.areniscaS); rect(x1, yH + 4, x1 + 3, 140, BA.areniscaS); rect(x1 + 3, yH + 4, x1 + 3, 140, BA.areniscaSS);
      for (let y = yH + 7; y < 138; y += 6) { rect(x0 - 2, y, x0 - 1, y + 2, BA.azulEg); rect(x1 + 1, y, x1 + 2, y + 2, BA.azulEg); }
      rect(x0 + 1, yH + 4, x1 - 1, 140, hex('#2a1e16')); rect(x0 + 1, yH + 4, x1 - 1, yH + 5, hex('#1a120c')); rect(x0 + 1, yH + 4, x0 + 2, 140, hex('#1e150f'));
      // el naos de piedra oscura y la estatuilla dorada de la diosa (12 px) con su brillo
      rect(158, 121, 170, 140, hex('#3a2a1e')); rect(158, 121, 170, 121, hex('#5a4230')); rect(159, 122, 169, 139, hex('#22180f'));
      rect(162, 128, 166, 136, BA.oroEg); rect(165, 128, 166, 136, hex('#b88a20')); R.disco(164, 126, 2, BA.oroEg); pset(163, 125, BA.oroEgL); rect(162, 122, 166, 123, BA.rojoEg); rect(161, 136, 167, 138, hex('#b88a20')); pset(162, 130, BA.oroEgL);
      rect(x0 + 1, 139, x1 - 1, 140, hex('#3a2a1e')); }
    // el suelo de losas en perspectiva (fuga en x 160)
    for (let y = 141; y < 180; y++) for (let x = 0; x < 320; x++) { const z = (y - 120), fila = Math.floor(Math.log(z / 21) * 9), u = (x - 160) / z * 22, col = Math.floor(u / 8);
      const jun = Math.floor(Math.log((y - 119) / 21) * 9) !== fila || Math.floor(((x + 1) - 160) / z * 22 / 8) !== col, q = h(x >> 1, y >> 1, 582);
      pset(x, y, jun ? BA.areniscaS : (col + fila) % 2 ? (q < 0.2 ? BA.areniscaS : BA.arenisca) : (q > 0.85 ? BA.areniscaL : b_mezcla(BA.arenisca, BA.areniscaL, 0.4))); }
    rect(0, 141, 319, 141, BA.areniscaSS);
    // las columnas de atrás y las de delante
    b_columnaPapiro(R, 96, 26, 141, 11); b_columnaPapiro(R, 202, 26, 141, 11);
    // la mesa del rollo, con su sombra, y el rollo extendido encima
    // (a la escala de los actores: el tablero a media altura de un actor, y 143–147, con las patas de felino)
    rect(134, suelo, 186, suelo + 1, b_mezcla(BA.arenisca, C.k, 0.3)); rect(132, suelo - 1, 136, suelo, b_mezcla(BA.arenisca, C.k, 0.2));
    for (const px of [139, 181]) { rect(px, 148, px + 2, suelo - 2, BA.cedroS); rect(px + 2, 148, px + 2, suelo - 2, BA.cedroSS); pset(px, 150, BA.cedroL); rect(px - 1, suelo - 2, px + 3, suelo, BA.cedroS); pset(px - 1, suelo, BA.cedroSS); pset(px + 1, suelo - 2, BA.cedroL); }
    rect(141, 151, 181, 151, BA.cedroS);
    rect(136, 143, 186, 144, BA.cedroL); for (let x = 137; x < 186; x += 7) pset(x, 144, BA.cedro); rect(136, 145, 186, 147, BA.cedro); rect(136, 147, 186, 147, BA.cedroS); for (let x = 140; x < 184; x += 9) rect(x, 146, x + 4, 146, BA.cedroS);
    rect(142, 139, 180, 142, BA.papiro); rect(142, 139, 180, 139, BA.papiroL); rect(142, 142, 180, 142, BA.papiroS);
    for (let x = 146; x < 176; x += 1) if (h(x, 1, 583) > 0.35) pset(x, 140 + (x % 2), x < 158 ? BA.tinta : x < 162 ? BA.tintaR : BA.aguaTS);
    R.anillo(168, 141, 1.5, BA.tinta); rect(140, 138, 142, 143, BA.papiroS); rect(180, 138, 182, 143, BA.papiroS); pset(141, 137, BA.cedro); pset(181, 137, BA.cedro);
    // la mesa de ofrendas a la derecha: panes, un pato, lotos y jarras
    rect(214, 146, 230, 156, BA.arenisca); rect(214, 146, 230, 147, BA.areniscaL); rect(214, 148, 215, 156, BA.areniscaS); rect(228, 148, 230, 156, BA.areniscaL); rect(214, 151, 230, 151, BA.areniscaS); rect(212, 156, 230, 157, b_mezcla(BA.arenisca, C.k, 0.3));
    R.disco(218, 143, 2.5, BA.ocreEg); pset(217, 142, BA.areniscaL); R.disco(224, 143, 2, hex('#c08a3a')); rect(220, 138, 222, 145, BA.rojoEg); rect(220, 137, 222, 137, BA.rojoEgL); rect(226, 140, 228, 145, BA.loto); pset(227, 138, BA.lotoR); rect(225, 139, 229, 139, BA.loto);
    // el gran rayo de luz entra por la celosía alta (los barrotes)
    rect(118, 26, 144, 34, hex('#3a2a1e')); for (let x = 118; x <= 144; x += 4) rect(x, 26, x + 1, 34, BA.areniscaS); rect(116, 25, 146, 25, BA.areniscaL);
    // las columnas grandes de delante
    b_columnaPapiro(R, 41, 26, 158, 18); b_columnaPapiro(R, 247, 26, 158, 18);
  });
  R.copiar(fijo);
  // el rayo de luz y sus motas
  b_rayo(R, t, [[118, 35], [146, 35], [214, 156], [176, 156]], 0.34);
  // las dos lamparitas del umbral del santuario, que tiemblan, y el brillo que mueven en la estatuilla dorada
  for (const [lx, k] of [[155, 0], [173, 1]]) { const f = Math.sin(t * 13 + k * 2) + Math.sin(t * 7.3 + k); R.rect(lx - 1, 138, lx + 1, 139, BA.barroS); R.pset(lx, 137, BA.fuego); if (f > -0.8) R.pset(lx, 136, BA.fuegoL); if (f > 0.9) R.pset(lx + (k ? -1 : 1), 135, BA.fuegoL); }
  R.pset(Math.sin(t * 3.1) > 0.3 ? 163 : 165, Math.sin(t * 3.1) > 0.3 ? 132 : 129, BA.oroEgL);
  // el sacerdote que pasa al fondo (detrás de las columnas grandes; las de atrás se repintan encima de él)
  { const u = (t * 0.05) % 2, f = u < 1 ? u : 2 - u, x = 60 + f * 200; b_sacerdoteFondo(R, x, 140, t, u < 1 ? 1 : -1);
    if (Math.abs(x - 96) < 9) b_columnaPapiro(R, 96, 26, 141, 11); if (Math.abs(x - 202) < 9) b_columnaPapiro(R, 202, 26, 141, 11); if (Math.abs(x - 41) < 14) b_columnaPapiro(R, 41, 26, 158, 18); if (Math.abs(x - 247) < 14) b_columnaPapiro(R, 247, 26, 158, 18); }
  b_brasero(R, 70, 156, t, 0, 9); b_brasero(R, 276, 156, t, 1, 9);
  // el estanque con el ibis y el gato sentado junto a la columna
  b_estanque(R, t, 96, 224, 163, 178);
  { const ix = 202 + Math.round(Math.sin(t * 0.15) * 6); b_ibis(R, ix, 172, t, Math.cos(t * 0.15) > 0 ? -1 : 1); }
  gato(R, 286, 162, t, { dir: -1 });
  // el borde del estanque
  R.rect(92, 161, 228, 162, BA.areniscaL); R.rect(92, 163, 95, 179, BA.arenisca); R.rect(225, 163, 228, 179, BA.areniscaS);
  return { ...V_ATENAS.egipto.general, mesa: [136, 186, 143], rollo: [142, 138, 180, 142], columnas: [[32, 50], [238, 256], [90, 102], [196, 208]], puerta: [153, 175, 111, 140], estanque: [92, 228, 161, 179], braseros: [70, 276], luz: [[118, 35], [214, 156]] };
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

const F_GEO = {
  mar: { general: { suelo: 150, libre: [104, 196], horizonte: 64, barca: { popa: 96, proa: 210, borda: 142, flotacion: 160 }, sol: [232, 30], isla: [0, 176], burbujas: [[62, 154], [252, 116]], bandera: [204, 108] },
    cerca: { suelo: 170, libre: [60, 240], horizonte: 92, borda: 126, asientoBorda: 128, popa: 12, chapuzon: 226, bandera: [24, 62] } },
  fondo: { general: { suelo: 160, libre: [150, 300], horizonte: 66, nado: [150, 60, 300, 150], hilera: [[40, 172], [156, 66]] },
    cerca: { suelo: 172, libre: [20, 300], horizonte: 60, losa: { arriba: [104, 139], delante: [139, 166] }, grieta: [205, 184] } },
  cuarto: { general: { suelo: 156, libre: [20, 300], divan: [112, 166], velador: 177, butaca: [188, 214], asiento: 128, cabeza: [132, 120], ventana: [18, 52, 76, 118], lampara: [96, 76], mesa: [220, 128, 262], maquina: [237, 122], taquigrafa: 266, nube: [166, 66] },
    cerca: { suelo: 166, libre: [20, 300], divan: [49, 112], velador: 127, ventana: [150, 58, 206, 118], silla: 252, asiento: 124, cabeza: [76, 114], lampara: [24, 44], nube: [172, 58] } },
};
// los colores de Bimini
const FB = (() => {
  const P = pal({
    k: '#1c1222', blanco: '#ffffff', espuma: '#f4fffc', espumaS: '#bfeee6', brillo: '#e8fff8',
    nube0: '#ffffff', nube1: '#e6f0f8', nube2: '#b8cce0', nube3: '#98b0cc',
    isla0: '#1e4a2e', isla1: '#2e6a3a', isla2: '#4a8a44', isla3: '#7aaa52', playa: '#f8f2dc', playaS: '#d8ccaa',
    tronco: '#8a6a4a', troncoS: '#5a4430', hoja0: '#1e5a2e', hoja1: '#2e7a3a', hoja2: '#4a9a44', hoja3: '#7aba52',
    rosa: '#f0a8a0', amarillo: '#f4d888', menta: '#a8dcc0', celeste: '#a8c8e8', tejado: '#c8584a', tejadoA: '#5a7a98',
    casco: '#f2eee2', cascoM: '#d8d4c6', cascoS: '#a8a496', cascoSS: '#7a786e', franja: '#2a5a9a', franjaL: '#4a7ac0', flota: '#b8382a',
    mad0: '#4a2e1c', mad1: '#6a4428', mad2: '#8a5e38', mad3: '#b08050', mad4: '#d0a070',
    forro: '#7e9e9a', forroS: '#5e7e7c', forroL: '#a2c0b8', forroD: '#3e5a5c', motor: '#e8e8e0', motorS: '#a8aab0', motorA: '#2a5aa0', metal: '#4a5260', metalL: '#a8b0bc',
    botella: '#f0c830', botellaS: '#b88a18', botellaL: '#fff0a0', rojo: '#d83a34', rojoS: '#9a2420', lona: '#f2ece0', lonaA: '#3a6aa8', lonaS: '#c4bca8',
    // bajo el agua
    rayo: '#d8fff8', haze: '#2a8a9c', sil: '#0e3a44',
    roca0: '#3a4a40', roca1: '#5e6a58', roca2: '#8a8e76', roca3: '#b0ae92', roca4: '#d0ccae', alga: '#6a7a3a', algaS: '#4a5a2a', algaR: '#8a5a3a',
    gorg: '#8a3a8a', gorgL: '#c070c0', coral: '#c8b070', coralS: '#8a7848', estrella: '#e8782a', caracola: '#f0c0a0',
    pezA: '#3a7ad8', pezAL: '#7ab0f0', pezAS: '#1e4aa0', angel: '#2a5ab0', angelA: '#f0c830', barra: '#c8d4dc', barraS: '#7a8a98', raya: '#8a7a64', rayaS: '#5a4e40', rayaL: '#b8a888',
    // el cuarto
    yeso: '#e8dcc0', yesoS: '#cdbf9e', yesoL: '#f6ecd4', papel: '#9aa880', papelS: '#7e8c66', papelL: '#b6c098', roseta: '#efe2c4', rosetaR: '#c87a7a',
    suelo0: '#5a3a22', suelo1: '#7a5030', suelo2: '#9a6a40', suelo3: '#b88a56', suelo4: '#d4a870',
    cortina: '#8a2e34', cortinaS: '#5a1a22', cortinaL: '#b8505a', tapiz: '#3a6a6a', tapizS: '#244848', tapizL: '#5a8a88', boton: '#c8b070',
    almohada: '#f4efe2', almohadaS: '#c8c0ac', pantalla: '#f4dca0', pantallaL: '#fff4c8', pantallaS: '#c8a060', laton: '#c8a040', latonL: '#f0d070',
    hierro: '#8a8c90', hierroS: '#5a5c62', hierroL: '#c0c4c8', negro: '#1e1e24', negroL: '#4a4a56', papelB: '#f8f6ee',
    sueno0: '#fbf6ff', sueno1: '#e6dcf6', sueno2: '#bcaee0', sueno3: '#9a88c8', suenoOro: '#f4d890', mapaMar: '#7ab8dc', mapaMarS: '#5a98c4', mapaTierra: '#ecdca4', mapaTierraS: '#c4b07a',
    gato: '#5a5a62', gatoL: '#8a8a94', gatoS: '#34343c',
  });
  P.CIELO = ['#4a9ae0', '#62aae8', '#7abcf0', '#94ccf2', '#b0dcf4', '#cceaf6'].map(hex);
  P.MAR = ['#1e6aa0', '#2482b4', '#2c9cc4', '#36b6ca', '#46cacc', '#64dad0', '#8ae6d6'].map(hex);
  P.AGUA = ['#9ae6e4', '#7ad6dc', '#5ac4d2', '#44b0c4', '#3a9cb4', '#3088a6', '#287898'].map(hex);
  P.ARENA = ['#7aa4a0', '#9ab8aa', '#bacab2', '#d6d8bc', '#ece6c8'].map(hex);
  P.ROCA = [P.roca0, P.roca1, P.roca2, P.roca3, P.roca4];
  P.MAD = [P.mad0, P.mad1, P.mad2, P.mad3, P.mad4];
  P.SUELO = [P.suelo0, P.suelo1, P.suelo2, P.suelo3, P.suelo4];
  P.ATARDECER = ['#4a3a7a', '#7a4a8a', '#b85a7a', '#e07a6a', '#f4a060', '#fcd080'].map(hex);
  return P;
})();

// mezcla dos colores (a = 0 deja c, a = 1 da d), la trama ordenada 4 × 4, un tono tramado de una rampa y el ruido suave
// (copiados de ak-comun.js)
function f_mez(c, d, a) {
  const r = c & 255, g = (c >> 8) & 255, b = (c >> 16) & 255;
  return (0xff000000 | (Math.round(b + (((d >> 16) & 255) - b) * a) << 16) | (Math.round(g + (((d >> 8) & 255) - g) * a) << 8) | Math.round(r + ((d & 255) - r) * a)) >>> 0;
}

const F_BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

const f_bay = (x, y) => (F_BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16;

const f_tono = (cols, f, x, y) => cols[Math.max(0, Math.min(cols.length - 1, Math.floor(f + f_bay(x, y))))];

function f_ruido(x, y, k = 0) {
  const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
  const a = h(xi, yi, k), b = h(xi + 1, yi, k), c = h(xi, yi + 1, k), d = h(xi + 1, yi + 1, k);
  return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
}

// la zona de Atom (con un margen): lo que cae ahí se apaga o no se pinta
const f_atom = (x, y) => x > 272 && y < 48;

// una capa fija por lienzo y clave: se pinta una vez en un búfer de R.nuevo() y se copia en cada fotograma
const F_CACHE = new WeakMap();

function f_capa(R, clave, dibuja) {
  let m = F_CACHE.get(R); if (!m) F_CACHE.set(R, (m = {}));
  if (!m[clave]) { const b = R.nuevo(), prev = R.usar(b); m[clave] = { b, extra: dibuja(b) }; R.recorte(null); R.usar(prev); }
  return m[clave];
}

// un disco que en la zona de Atom solo deja un velo (para las nubes); yMax corta la base plana del cúmulo
function f_disco(R, cx, cy, r, c, yMax = 999) {
  for (let j = -Math.ceil(r); j <= Math.ceil(r); j++) { const y = Math.round(cy + j); if (y > yMax || y < 0 || y > 179) continue; const w = Math.sqrt(Math.max(0, r * r - j * j));
    for (let x = Math.round(cx - w); x <= Math.round(cx + w); x++) { const za = Math.min(1, Math.max(0, (x - 254) / 20)) * Math.min(1, Math.max(0, (54 - y) / 12)); R.pset(x, y, za > 0 ? f_mez(c, R.pget(x, y), za * 0.85) : c); } }
}

// una nube lejana, plana y alargada (un estrato junto al horizonte): luz arriba, sombra abajo
function f_nubeLejana(R, cx, cy, w, sem, cols) {
  for (let j = -2; j <= 1; j++) { const ww = w / 2 * (1 - (j / 3) ** 2) * (0.85 + h(sem, j, 44) * 0.3), off = (h(sem, j, 45) - 0.5) * w * 0.2;
    for (let x = Math.round(cx + off - ww); x <= Math.round(cx + off + ww); x++) { const y = Math.round(cy + j); if (y < 0 || x < 0 || x > 319) continue; const za = Math.min(1, Math.max(0, (x - 254) / 20)) * Math.min(1, Math.max(0, (54 - y) / 12));
      const c = j < 0 ? cols[0] : j === 0 ? cols[1] : cols[2]; R.pset(x, y, za > 0 ? f_mez(c, R.pget(x, y), za * 0.85) : c); } }
}

// un cúmulo de ancho w: la sombra abajo, el cuerpo y las cabezas iluminadas (luz de arriba a la izquierda), con la base plana
function f_nube(R, cx, cy, w, sem, cols) {
  const n = Math.max(3, Math.round(w / 6)), bl = [];
  for (let i = 0; i < n; i++) { const u = i / (n - 1), r = Math.max(1.5, w * 0.2 * Math.sin(Math.PI * (0.12 + u * 0.76)) * (0.75 + h(sem, i, 3) * 0.55)); bl.push([cx - w / 2 + u * w, cy - r * 0.45 + (h(sem, i, 4) - 0.5) * 2, r]); }
  const base = cy + 2;
  for (const [x, y, r] of bl) f_disco(R, x + 1, y + 1, r, cols[2], base + 1);
  for (const [x, y, r] of bl) f_disco(R, x, y, r - 0.3, cols[1], base);
  for (const [x, y, r] of bl) f_disco(R, x - r * 0.3, y - r * 0.35, r * 0.55, cols[0], base - 1);
}

// las nubes en tres capas (lejos, medio, cerca) a tres velocidades, por encima de hor
function f_nubes(R, t, hor, n = 1) {
  R.recorte([0, 0, 319, hor - 1]);
  const capas = [[0.6, 12, 20, hor - 8, [FB.nube1, FB.CIELO[3], FB.nube2]], [1.5, 7, 34, hor - 22, [FB.nube0, FB.nube1, FB.nube2]], [3.2, 4, 50, hor - 36, [FB.nube0, FB.nube1, FB.nube3]]];
  capas.forEach(([v, num, w, y, cols], c) => { for (let k = 0; k < Math.round(num * n); k++) {
    const ww = w * (0.6 + h(k, c, 41) * 0.8), x = ((h(k, c, 42) * 420 + t * v) % 420 + 420) % 420 - 50, yy = y + (h(k, c, 43) - 0.5) * (c === 0 ? 8 : 16);
    // la barra del año, tranquila: las nubes que pasarían por ella bajan
    const ym = x + ww / 2 > 14 && x - ww / 2 < 178 ? 22 + ww * 0.3 : 14 + ww * 0.25;
    if (c === 0) f_nubeLejana(R, x, Math.min(hor - 3, yy), ww * 1.4, k * 7, [FB.nube0, FB.nube1, FB.nube2]);
    else f_nube(R, x, Math.max(ym, Math.min(hor - 4, yy)), ww, k * 7 + c, cols);
  } });
  R.recorte(null);
}

// una gaviota que aletea (de 5 px), de color c
function f_gaviota(R, x, y, t, k, c) {
  x = Math.round(x); y = Math.round(y); if (f_atom(x, y)) return;
  const a = Math.sin(t * 8 + k * 1.9), up = a > 0.35 ? -1 : a < -0.35 ? 1 : 0;
  R.pset(x, y, c); R.pset(x + 1, y, c); R.pset(x - 1, y + up, c); R.pset(x + 2, y + up, c); R.pset(x - 2, y + up * 2, c); R.pset(x + 3, y + up * 2, c);
}

function f_gaviotas(R, t, n, y0, y1, c) {
  for (let k = 0; k < n; k++) { const v = 6 + h(k, 1, 51) * 8, x = ((h(k, 2, 51) * 380 + t * v * (k % 3 ? 1 : -1)) % 380 + 380) % 380 - 30, y = y0 + h(k, 3, 51) * (y1 - y0) + Math.sin(t * 0.7 + k) * 3;
    f_gaviota(R, x, y, t, k, c); }
}

// el hidroavión de los años sesenta, visto de tres cuartos (casco de barca, ALA ALTA más larga que el casco sobre su
// pilón y sus montantes, dos motores con las hélices que giran, flotadores en las puntas, luces de navegación y la
// baliza blanca de la cola), de proa a la izquierda y con el morro algo bajo: baja hacia la isla. Vuela de x0 a x1
// bajando de y0 a y1 y sigue a nivel hasta salir del cuadro por la izquierda (ciclo de 40 s; con s = 2 cruza el plano
// del chapuzón a la altura del sol, con s = 1 cruza el cielo del plano general). Nada se pinta en la zona de Atom.
function f_hidroavion(R, t, x0, y0, x1, y1, s = 1) {
  const xFin = -24 * s, uMax = (x0 - xFin) / (x0 - x1), u = ((t + (s > 1 ? 15.2 : 3.3)) % 40) / 15; if (u > uMax) return;
  const x = Math.round(x0 + (x1 - x0) * u), y = Math.round(y0 + (y1 - y0) * Math.min(1, u)), k = FB.k;
  // pinta en coordenadas del avión (i a lo largo, desde la proa; j hacia abajo) con el cabeceo: la cola, más alta
  const ps = (i, j, c) => { const xx = x + i, yy = y + j - Math.round(i * 0.07); if (xx < 0 || xx > 319 || yy < 0 || yy > 179 || f_atom(xx, yy)) return; R.pset(xx, yy, c); };
  const L = 16 * s, wj = -3 * s - 1, gr = Math.max(1, s);
  // la cola: la deriva (con la franja del timón) y el estabilizador
  for (let i = 12 * s; i <= L; i++) { const alto = Math.round(2 * s + (i - 12 * s) / (4 * s) * 4 * s);
    for (let j = -2 * s - alto; j < -2 * s + 1; j++) ps(i, j, i === L ? FB.cascoS : j < -2 * s - alto + gr + 1 ? FB.franja : j === -2 * s - alto ? FB.blanco : FB.casco); }
  for (let i = 11 * s; i <= L + s; i++) { ps(i, -2 * s - 1, FB.cascoM); if (s > 1) ps(i, -2 * s, FB.cascoS); }
  // el ala lejana asoma por detrás del pilón (más corta y en sombra): profundidad
  for (let i = 7 * s; i <= 17 * s; i++) ps(i, wj - s, i > 16 * s ? FB.cascoSS : FB.cascoS);
  // el casco de barca: lomo claro, franja azul en la flotación, fondo en sombra con la quilla, el redán y la cola que sube
  for (let i = 0; i <= L; i++) {
    const top = -2 * s + (i < s ? 1 : 0) + (i > 12 * s ? Math.round((i - 12 * s) * 0.3) : 0);
    const bot = 2 * s - (i < s ? 1 : 0) - (i > 8 * s ? Math.round((i - 8 * s) * 0.42) + 1 : 0);
    for (let j = top; j <= bot; j++) ps(i, j, j === top ? FB.blanco : j === bot ? FB.cascoSS : j > 0 && j >= bot - gr ? FB.cascoS : j === 0 ? FB.franja : FB.casco);
  }
  ps(8 * s, 2 * s - 1, k);
  // la cabina (el parabrisas con su brillo) y las ventanillas
  for (let i = Math.round(s * 0.8); i <= 3 * s; i++) ps(i, -2 * s + 1, i === 2 * s ? FB.celeste : FB.metal);
  if (s > 1) ps(2 * s, -2 * s + 2, FB.metal);
  for (let i = 5 * s; i <= 10 * s; i += s + 1) ps(i, -1, FB.metal);
  // el pilón y los montantes que sujetan el ala
  for (let j = wj + 1; j < -2 * s; j++) for (let i = 5 * s; i <= 7 * s; i++) ps(i, j, i === 7 * s ? FB.cascoS : FB.cascoM);
  for (let q = 0; q <= 2 * s; q++) { ps(2 * s + q, wj + 1 + Math.round(q * (2 * s - 1) / (2 * s)), FB.metalL); ps(10 * s - q, wj + 1 + Math.round(q * (2 * s - 1) / (2 * s)), FB.metalL); }
  // EL ALA ALTA, más larga que el casco: borde de ataque claro, extradós, intradós en sombra y las puntas redondeadas
  for (let i = -6 * s; i <= 18 * s; i++) { const punta = i < -5 * s || i > 17 * s;
    for (let r = 0; r <= gr; r++) { if (punta && r === 0) continue; ps(i, wj + r, r === 0 ? FB.blanco : r === gr ? FB.cascoS : FB.casco); } }
  for (let i = -6 * s; i <= 18 * s; i += 3 * s) ps(i, wj + 1, FB.cascoM);
  // los dos motores colgados del ala, con su capó negro, el escape que humea y las hélices que giran (disco y pala)
  for (const e of [s, 11 * s]) {
    for (let i = e - s; i <= e + 2 * s; i++) for (let j = wj + gr; j <= wj + gr + s + 1; j++) ps(i, j, i === e - s ? k : j === wj + gr + s + 1 ? FB.cascoS : i < e ? FB.metalL : FB.casco);
    const hc = wj + gr + Math.round(s / 2) + 1, rad = 2 * s + 1, a = t * 37 + e;
    for (let j = -rad; j <= rad; j++) if (f_bay(x + e - s - 1, y + hc + j) < 0.45) ps(e - s - 1, hc + j, FB.metalL);
    const lp = Math.round(Math.cos(a) * rad); for (let j = Math.min(0, lp); j <= Math.max(0, lp); j++) ps(e - s - 1, hc + j, FB.metal);
    ps(e - s - 2, hc, k);
    for (let q = 1; q <= 3; q++) if (Math.sin(t * 6 + q * 2 + e) > -0.2) ps(e + 2 * s + q * 2, hc - Math.round(q * 0.4), f_mez(FB.nube2, FB.nube1, q / 4));
  }
  // los flotadores de las puntas, colgados de su montante, con la quilla roja
  for (const f of [-4 * s, 16 * s]) {
    for (let j = wj + gr + 1; j <= wj + gr + 2 * s; j++) ps(f + s, j, FB.metal);
    const fy = wj + gr + 2 * s + 1; for (let i = f; i <= f + 3 * s; i++) { ps(i, fy, i === f ? FB.cascoS : FB.casco); if (s > 1) ps(i, fy + 1, i === f ? FB.flota : FB.cascoS); }
    ps(f - 1, fy + (s > 1 ? 1 : 0), FB.flota);
  }
  // las luces de navegación (roja a babor, verde a estribor) y la baliza blanca de la cola, que destella
  ps(-6 * s - 1, wj + 1, FB.rojo); ps(18 * s + 1, wj + 1, hex('#3ad86a'));
  if ((t * 1.3) % 1 < 0.14) { ps(L, -2 * s - Math.round(6 * s) - 1, FB.blanco); ps(L + 1, -2 * s - Math.round(6 * s), FB.blanco); ps(L - 1, -2 * s - Math.round(6 * s), FB.blanco); }
}

// una palmera: el tronco curvo y anillado y el penacho de hojas que ondean con el viento (de alto a)
function f_palmera(R, x, base, a, t, sem, lejos = 0) {
  const ln = (c) => lejos ? f_mez(c, FB.CIELO[4], lejos) : c, curva = (h(sem, 1, 61) - 0.3) * a * 0.35;
  let px = x, py = base;
  for (let i = 0; i <= a; i++) { const u = i / a, xx = Math.round(x + curva * u * u), yy = base - i; R.pset(xx, yy, ln(i % 3 === 0 ? FB.troncoS : FB.tronco)); if (a > 14) R.pset(xx + 1, yy, ln(FB.troncoS)); px = xx; py = yy; }
  const n = 7, v = Math.sin(t * 1.3 + sem) * 0.12;
  for (let k = 0; k < n; k++) { const ang = -Math.PI + (k + 0.5) / n * Math.PI + v + (h(sem, k, 62) - 0.5) * 0.25, L = a * (0.42 + h(sem, k, 63) * 0.18);
    for (let i = 1; i <= L; i++) { const u = i / L, xx = Math.round(px + Math.cos(ang) * i), yy = Math.round(py + Math.sin(ang) * i * 0.6 + u * u * L * 0.55);
      R.pset(xx, yy, ln(u < 0.3 ? FB.hoja1 : k % 2 ? FB.hoja2 : FB.hoja1)); if (a > 14 && i % 2 === 0) R.pset(xx, yy + 1, ln(FB.hoja0)); if (a > 14 && u > 0.2 && u < 0.85 && i % 3 === 0) R.pset(xx, yy - 1, ln(FB.hoja3)); } }
  R.pset(px, py, ln(FB.troncoS)); R.pset(px + 1, py + 1, ln(FB.mad1));
}

// el cielo de día tramado de y 0 a hor, con velos de cirros
function f_cieloFijo(R, hor) {
  for (let y = 0; y < hor; y++) for (let x = 0; x < 320; x++) {
    const f = y / hor * 5.2 + (f_ruido(x / 40, y / 8, 71) - 0.5) * 0.5;
    let c = f_tono(FB.CIELO, f, x, y);
    if (!f_atom(x, y) && y > 22 && f_ruido(x / 26, y / 2.5, 72) > 0.72 && (x + y * 3) % 3 === 0) c = f_mez(c, FB.blanco, 0.35);
    R.pset(x, y, c);
  }
}

// el sol: disco con su corona tramada (nunca en la zona de Atom)
function f_sol(R, sx, sy, r) {
  for (let j = -r * 3; j <= r * 3; j++) for (let i = -r * 3; i <= r * 3; i++) { const d = Math.hypot(i, j), x = sx + i, y = sy + j; if (f_atom(x, y)) continue;
    if (d <= r) R.pset(x, y, d < r - 2 ? hex('#fffbe8') : hex('#fff0b0')); else if (d < r * 3 && f_bay(x, y) < (1 - (d - r) / (r * 2)) * 0.55) R.pset(x, y, f_mez(R.pget(x, y), hex('#fff6d0'), 0.5)); }
}

// la sombra de los bloques bajo el agua, en el plano del mar: y = hor + K / z, x = cx + K · X / z; la hilera va de
// abajo a la izquierda hacia el fondo; cada bloque, un cuadrilátero algo girado
function f_sombraBloques(R, hor, K, cx, X0, dX, z0, z1, oscuro) {
  const P = (X, z) => [cx + K * X / z, hor + K / z];
  const len = Math.hypot(1, dX), ux = dX / len, uz = 1 / len, px = uz, pz = -ux;
  for (let z = z1; z > z0; z -= 0.3) {
    const k = Math.round(z * 10), Xc = X0 + dX * z + (h(k, 1, 81) - 0.5) * 0.06, L = 0.13 + h(k, 2, 81) * 0.02, W = 0.16 + h(k, 3, 81) * 0.03, rot = (h(k, 4, 81) - 0.5) * 0.15;
    const q = [[-L, -W], [L, -W], [L, W], [-L, W]].map(([a, b]) => { const aa = a + b * rot, bb = b - a * rot; return P(Xc + ux * aa + px * bb, z + uz * aa + pz * bb); });
    const fz = Math.min(1, (z - z0) / (z1 - z0));
    R.poligono(q, (x, y) => f_mez(R.pget(x, y), oscuro, (0.42 - fz * 0.22) * (h(x >> 1, y, 82) > 0.15 ? 1 : 0.6)));
  }
}

// el fondo fijo de la superficie (general): cielo, isla, mar, bajos y la sombra de la hilera
function f_marFijo(R) {
  const hor = 64;
  f_cieloFijo(R, hor);
  // la isla: monte bajo de casuarinas y palmeras, playa, casitas de colores, un depósito de agua y el muelle
  const top = (x) => 55 + 2.5 * Math.sin(x * 0.07) + 1.5 * Math.sin(x * 0.21 + 1) - (x > 30 && x < 110 ? 2 : 0) + Math.max(0, (x - 150) * 0.25);
  for (let x = 0; x < 178; x++) for (let y = Math.round(top(x)); y < hor; y++) {
    if (y >= 61) { R.pset(x, y, y === 61 && h(x, y, 83) > 0.6 ? FB.playaS : FB.playa); continue; }
    const n = f_ruido(x / 3, y / 2, 84); R.pset(x, y, f_mez(f_tono([FB.isla0, FB.isla1, FB.isla2, FB.isla3], 1.2 + n * 1.8 - (y - top(x)) * 0.15, x, y), FB.CIELO[4], 0.25));
  }
  for (const [x, w, c, rc] of [[34, 6, FB.rosa, FB.tejado], [44, 5, FB.amarillo, FB.tejadoA], [58, 7, FB.casco, FB.tejado], [72, 5, FB.menta, FB.tejado], [84, 6, FB.celeste, FB.tejado], [98, 5, FB.rosa, FB.tejadoA], [112, 7, FB.amarillo, FB.tejado], [128, 5, FB.casco, FB.tejadoA]]) {
    R.rect(x, 57, x + w, 60, f_mez(c, FB.CIELO[4], 0.15)); R.rect(x, 60, x + w, 60, f_mez(c, FB.k, 0.25)); R.linea(x - 1, 57, x + w + 1, 57, rc); R.linea(x, 56, x + w, 56, rc);
    R.pset(x + 2, 58, FB.mad1); if (w > 5) R.pset(x + w - 2, 58, FB.franja);
  }
  // el depósito de agua (patas y bombo) y el faro de la punta
  R.linea(150, 50, 150, 60, FB.cascoS); R.linea(155, 50, 155, 60, FB.cascoS); R.rect(149, 46, 156, 50, FB.cascoM); R.linea(149, 46, 156, 46, FB.blanco);
  R.rect(8, 50, 10, 61, FB.casco); R.rect(8, 53, 10, 54, FB.rojo); R.rect(8, 48, 10, 49, FB.metal); R.pset(9, 47, FB.rojo);
  for (const [x, a, s] of [[22, 12, 1], [52, 10, 2], [66, 13, 3], [92, 11, 4], [120, 12, 5], [140, 10, 6], [166, 9, 7]]) f_palmera(R, x, 61, a, 0, s, 0.2);
  // el muelle de madera con sus pilotes
  R.linea(160, 62, 186, 62, FB.mad3); R.linea(160, 63, 186, 63, FB.mad1); for (let x = 161; x < 187; x += 4) R.pset(x, 64, FB.mad0);
  // el mar: hondo en el horizonte, más turquesa y claro hacia delante, con bajos claros junto a la isla
  for (let y = hor; y < 180; y++) for (let x = 0; x < 320; x++) {
    const d = (y - hor) / 116, n = f_ruido(x / 34, y / 3, 85);
    let f = 0.4 + Math.pow(d, 0.7) * 4.6 + (n - 0.5) * 0.9;
    const bajo = y < 76 && x < 190 ? (1 - (y - hor) / 12) * (1 - Math.max(0, x - 150) / 40) : 0; f += bajo * 2.4;
    let c = f_tono(FB.MAR, f, x, y);
    if (f_ruido(x / 18, y / 4, 86) > 0.7 && y > 80) c = f_mez(c, hex('#1a5a6a'), 0.18);   // praderas de hierba bajo el agua
    R.pset(x, y, c);
  }
  f_sombraBloques(R, hor, 112, 160, -1.75, 0.72, 1.3, 7, hex('#0e4a5a'));
  // el cabo del ancla, de la proa hacia el fondo
  for (let i = 0; i < 26; i++) { const x = 210 + i * 0.8, y = 150 + i * 1.1; R.pset(Math.round(x), Math.round(y), f_mez(R.pget(Math.round(x), Math.round(y)), FB.mad0, 0.35 - i * 0.01)); }
  // la barca por dentro (lo que no se mueve)
  f_barcaFija(R);
}

// las olas: destellos claros con su seno oscuro que corren despacio (más largos cuanto más cerca)
function f_olas(R, t, y0, y1, n, sol, evita = () => false) {
  for (let k = 0; k < n; k++) {
    const u = Math.pow(h(k, 1, 91), 1.4), y = Math.round(y0 + u * (y1 - y0)), L = 1 + Math.round(u * 7), v = 1.5 + u * 5;
    const x = Math.round(((h(k, 2, 91) * 360 + t * v) % 360 + 360) % 360) - 20, fase = Math.sin(t * (1.1 + h(k, 3, 91)) + k * 2.1);
    if (fase < -0.25) continue;
    for (let i = 0; i < L; i++) { if (evita(x + i, y)) continue; R.pset(x + i, y, f_mez(R.pget(x + i, y), FB.brillo, 0.55 + fase * 0.3)); if (u > 0.3) R.pset(x + i + 1, y + 1, f_mez(R.pget(x + i + 1, y + 1), FB.MAR[0], 0.3)); }
  }
  if (sol) for (let k = 0; k < 46; k++) { const y = Math.round(y0 + 2 + Math.pow(h(k, 4, 92), 1.6) * (y1 - y0) * 0.6), w = 3 + (y - y0) * 0.35, x = Math.round(sol + (h(k, 5, 92) - 0.5) * w * 2);
    if (Math.sin(t * 5 + k * 2.7) > 0.55 && !evita(x, y)) { R.pset(x, y, FB.blanco); if (y > y0 + 12) R.pset(x + 1, y, FB.brillo); } }
}

// un corro de burbujas que revientan en la superficie (un buzo debajo): anillos de espuma que se abren
function f_borbotones(R, t, cx, cy, s = 1) {
  for (let k = 0; k < 5; k++) { const u = ((t * 0.9 + k * 0.37 + h(cx, k, 93)) % 1), x = cx + (h(k, Math.floor(t * 0.9 + k * 0.37), 94) - 0.5) * 10 * s, r = u * 4 * s;
    for (let a = 0; a < 6.28; a += 0.5) { const px = Math.round(x + Math.cos(a) * r), py = Math.round(cy + Math.sin(a) * r * 0.35); if (h(px, py, 95) > u * 0.8) R.pset(px, py, u < 0.5 ? FB.espuma : FB.espumaS); } }
  for (let k = 0; k < 6; k++) { const x = Math.round(cx + (h(k, 6, 96) - 0.5) * 12 * s), y = Math.round(cy + (h(k, 7, 96) - 0.5) * 3); if (Math.sin(t * 7 + k * 3) > 0) R.pset(x, y, FB.blanco); }
}

// la salpicadura de un buzo que entra al agua (u 0–1): una corona de gotas que sube y cae, y la espuma que se abre
function f_chapuzon(R, u, cx, cy, s = 1) {
  if (u <= 0 || u >= 1) return;
  const sube = Math.sin(Math.PI * Math.min(1, u * 1.4)), r = 3 + u * 10 * s;
  for (let k = 0; k < 18; k++) { const a = Math.PI * (0.1 + k / 17 * 0.8), d = (4 + h(k, 1, 97) * 8) * s, x = Math.round(cx - Math.cos(a) * d * (0.5 + u)), y = Math.round(cy - Math.sin(a) * d * sube * 1.6 + u * u * 6);
    R.pset(x, y, FB.blanco); if (k % 2) R.pset(x, y + 1, FB.espumaS); }
  for (let a = 0; a < 6.28; a += 0.25) { const x = Math.round(cx + Math.cos(a) * r), y = Math.round(cy + Math.sin(a) * r * 0.3); R.pset(x, y, FB.espuma); R.pset(x, y + 1, FB.espumaS); }
  for (let j = -2; j <= 1; j++) for (let i = -Math.round(5 * s * (1 - u)); i <= Math.round(5 * s * (1 - u)); i++) if (h(i, j, 98) > 0.3) R.pset(cx + i, cy + j, FB.espuma);
}

// la borda de la barca (general): la línea del regalón y la de la quilla, que sube hacia la proa
const f_sheer = (x) => x < 140 ? 144 - 2 * ((140 - x) / 44) ** 2 : 144 - 8 * ((x - 140) / 70) ** 2;

const f_quilla = (x) => x < 186 ? 160 : 160 - 24 * Math.pow((x - 186) / 24, 1.6);

// el fueraborda de 1968 (capó blanco con la banda azul, sin letras), colgado del espejo de popa en x, con la caña
function f_fueraborda(R, x, y, t, s = 1, bajoAgua = 999) {
  const S = (v) => Math.round(v * s), agua = (yy, c) => yy > bajoAgua ? f_mez(c, FB.MAR[3], 0.6) : c;
  // la pata: ancha arriba, con la placa anticavitación, la orza y la hélice que gira despacio
  const p0 = y + S(16), p1 = y + S(32);
  for (let yy = p0; yy <= p1; yy++) { const w = yy < p0 + S(4) ? 2 : 1; for (let i = -w; i <= w; i++) R.pset(x + S(5) + i, yy, agua(yy, i < 0 ? FB.metalL : i > 0 ? FB.metal : FB.motorS)); }
  R.linea(x + S(1), p1 - S(5), x + S(9), p1 - S(5), agua(p1 - S(5), FB.metalL)); R.linea(x + S(1), p1 - S(4), x + S(9), p1 - S(4), agua(p1 - S(4), FB.metal));
  R.linea(x + S(5), p1, x + S(6), p1 + S(3), agua(p1 + 2, FB.metal));
  const g = Math.floor(t * 4) % 2, hy = p1 - S(2); R.linea(x + S(5) - S(2), hy - (g ? S(3) : S(1)), x + S(5) - S(2), hy + (g ? S(3) : S(1)), agua(hy, FB.metalL)); R.pset(x + S(5) - S(1), hy, agua(hy, FB.metal));
  // el capó: redondeado, luz arriba a la izquierda, sombra a la derecha, la junta azul y la parte de abajo que se estrecha
  for (let j = 0; j < S(16); j++) { const u = j / S(16), w = j < S(8) ? S(11) : j < S(10) ? S(11) : Math.round(S(11) - (j - S(10)) * 0.9), x0 = x + Math.round((S(11) - w) / 2);
    for (let i = 0; i < w; i++) { if ((j === 0 && (i === 0 || i === w - 1)) || (j === 1 && i === 0)) continue;
      let c; if (j >= S(8) && j < S(10)) c = i < 2 ? FB.franjaL : FB.motorA; else if (j >= S(10)) c = i < 2 ? FB.metalL : i > w - 3 ? FB.metal : FB.motorS; else c = j === 0 || (i < S(3) && j < S(3)) ? FB.blanco : i > w - S(3) ? FB.motorS : FB.motor;
      R.pset(x0 + i, y + j, c); }
    R.pset(x0 - 1, y + j, FB.k); R.pset(x0 + w, y + j, FB.k); }
  R.linea(x + 1, y - 1, x + S(11) - 2, y - 1, FB.k);
  for (let i = S(3); i < S(9); i += 2) R.pset(x + i, y + S(5), FB.motorS);
  // la abrazadera sobre el espejo de popa y la caña que entra en la barca
  R.rect(x + S(11), y + S(12), x + S(13), y + S(16), FB.metal); R.pset(x + S(13), y + S(17), FB.metalL);
  R.linea(x + S(11), y + S(9), x + S(19), y + S(6), FB.negroL); R.linea(x + S(11), y + S(10), x + S(19), y + S(7), FB.negro); R.rect(x + S(18), y + S(5), x + S(20), y + S(7), FB.negro);
}

// la barca (general) entera: forro de dentro, toldo, botellas, caña, motor, bandera y casco (el casco se repite en
// biminiDelante, por delante de los buzos)
function f_barcaFija(R) {
  // el forro de allá (la borda de allá un poco más alta) y la regala, de madera
  for (let x = 98; x <= 208; x++) { const s = Math.round(f_sheer(x)), top = s - 5 + (x > 196 ? Math.round((x - 196) * 0.2) : 0);
    for (let y = top; y < s; y++) R.pset(x, y, y === top ? FB.mad3 : y === top + 1 ? FB.mad1 : (x % 11 === 0 ? FB.forroS : f_tono([FB.forroS, FB.forro, FB.forroL], 1.3 + (y - top) * 0.15, x, y))); }
  // las dos botellas de aire amarillas con su grifería y el arnés negro, junto a la proa
  for (const bx of [180, 188]) { for (let y = 124; y < 141; y++) for (let i = 0; i < 6; i++) { const top = y === 124 && (i === 0 || i === 5); if (top) continue; R.pset(bx + i, y, i === 0 ? FB.botellaS : i === 1 ? FB.botellaL : i === 5 ? FB.botellaS : FB.botella); }
    R.rect(bx + 2, 121, bx + 3, 123, FB.metalL); R.pset(bx + 4, 122, FB.metal); R.pset(bx + 1, 122, FB.metal); R.linea(bx, 131, bx + 5, 131, FB.negro); R.linea(bx, 136, bx + 5, 136, FB.negro); }
  // el toldo de lona a rayas («bimini») sobre dos palos de aluminio, con el fleco
  for (const px of [104, 146]) R.linea(px, 113, px, Math.round(f_sheer(px)) - 4, FB.metalL);
  for (let x = 100; x <= 150; x++) { const comba = Math.round(Math.sin((x - 100) / 50 * Math.PI) * 1.5); for (let y = 108 + comba; y <= 113 + comba; y++) R.pset(x, y, y === 108 + comba ? FB.blanco : Math.floor((x - 100) / 6) % 2 ? FB.lonaA : y > 111 + comba ? FB.lonaS : FB.lona); }
  // la caña de pescar en su soporte de popa
  R.linea(101, 140, 84, 106, FB.mad1); R.linea(102, 140, 85, 106, FB.mad3); R.disco(97, 133, 1, FB.metal);
  // el fueraborda
  f_fueraborda(R, 84, 130, 0, 1, 160);
}

function f_cascoGeneral(R) {
  for (let x = 96; x <= 210; x++) { const s = Math.round(f_sheer(x)), b = Math.round(Math.min(160, f_quilla(x)));
    for (let y = s; y <= b; y++) { const d = y - s; let c;
      if (d <= 1) c = d === 0 ? FB.mad4 : FB.mad2; else if (d <= 3) c = d === 2 ? FB.franjaL : FB.franja;
      else if (y >= 157) c = y === 157 ? f_mez(FB.flota, FB.blanco, 0.2) : FB.flota;
      else { const f = 2.6 - (d - 4) / 12 * 1.4 - (x < 100 ? 1 : 0) + (x > 196 ? 0.6 : 0); c = f_tono([FB.cascoSS, FB.cascoS, FB.cascoM, FB.casco], f, x, y); if ((d - 4) % 4 === 3) c = f_mez(c, FB.cascoSS, 0.45); if ((x * 3 + d) % 29 === 0 && d < 10) c = f_mez(c, FB.mad1, 0.25); }
      R.pset(x, y, c); }
  }
  // el espejo de popa (la tabla) y la roda de la proa
  R.linea(96, Math.round(f_sheer(96)), 96, 160, FB.cascoSS); R.linea(97, Math.round(f_sheer(97)) + 2, 97, 156, FB.cascoS);
  for (let x = 204; x <= 210; x++) R.pset(x, Math.round(Math.min(160, f_quilla(x))), FB.mad1);
  // los regueros de óxido bajo los imbornales
  for (const x of [118, 150, 176]) for (let j = 0; j < 6; j++) if (h(x, j, 99) > 0.3) R.pset(x + (j > 3 ? 1 : 0), Math.round(f_sheer(x)) + 5 + j, f_mez(FB.cascoM, FB.mad2, 0.5 - j * 0.07));
}

// la bandera de buceo (roja con la banda blanca en diagonal) que ondea en su asta: x, y la punta del asta
function f_banderaBuceo(R, x, y, t, w = 12, hh = 8, asta = 28) {
  R.linea(x, y, x, y + asta, FB.metalL); R.linea(x + 1, y + 1, x + 1, y + asta, FB.metal); R.pset(x, y - 1, FB.amarillo);
  for (let i = 0; i < w; i++) { const dy = Math.round(Math.sin(t * 5 - i * 0.5) * (i / w) * 1.6);
    for (let j = 0; j < hh; j++) { const diag = Math.abs((j / hh) - (i / w)) < 0.16; R.pset(x + 2 + i, y + 1 + j + dy, diag ? FB.blanco : (Math.sin(t * 5 - i * 0.5) > 0.4 ? FB.rojoS : FB.rojo)); } }
}

function f_mar(R, t, o, cam) {
  if (cam === 'cerca') return f_marCerca(R, t, o);
  R.copiar(f_capa(R, 'mar-general', () => f_marFijo(R)).b);
  f_sol(R, 232, 30, 5);
  f_nubes(R, t, 64);
  f_hidroavion(R, t, 330, 48, 120, 58, 1);
  f_gaviotas(R, t, 7, 30, 58, FB.k);
  // un velero que cruza el horizonte despacio y una lancha junto al muelle
  { const vx = Math.round(330 - ((t * 2.2) % 120)); if (vx > 190) { R.linea(vx, 63, vx + 8, 63, FB.casco); R.linea(vx + 1, 64, vx + 7, 64, FB.cascoS); R.linea(vx + 4, 52, vx + 4, 62, FB.mad1); R.poligono([[vx + 5, 53], [vx + 5, 62], [vx + 10, 62]], FB.blanco); R.poligono([[vx + 3, 55], [vx + 3, 62], [vx, 62]], FB.nube1); } }
  { const lx = Math.round(150 + ((t * 3) % 40)); R.linea(lx, 66, lx + 4, 66, FB.casco); R.pset(lx + 1, 65, FB.franja); R.linea(lx - 3, 66, lx - 1, 66, FB.espuma); }
  f_olas(R, t, 66, 179, 190, 232, (x, y) => x >= 80 && x <= 214 && y >= 104 && y <= 161);
  f_borbotones(R, t, 62, 154, 1.2); f_borbotones(R, t + 1.7, 252, 116, 0.8);
  // la sombra y el reflejo del casco en el agua, que tiemblan
  for (let x = 96; x <= 206; x++) for (let j = 0; j < 7; j++) { const y = 161 + j, xx = x + Math.round(Math.sin(t * 2.4 + j * 1.3 + x * 0.05)); if (h(xx, y, 101) > j / 9) R.pset(xx, y, f_mez(R.pget(xx, y), j < 2 ? FB.MAR[0] : FB.casco, j < 2 ? 0.45 : 0.18)); }
  f_banderaBuceo(R, 204, 108, t, 12, 8, 28);
  // el fleco del toldo, que se mueve con la brisa
  for (let x = 100; x <= 150; x += 2) R.pset(x, 115 + Math.round(Math.sin((x - 100) / 50 * Math.PI) * 1.5) + (Math.sin(t * 4 + x * 0.4) > 0.3 ? 1 : 0), FB.lonaA);
  f_cascoGeneral(R);
  if (o.chapuzon) f_chapuzon(R, o.chapuzon, o.xChapuzon ?? 72, 158, 1);
}

// lo de delante (general): el casco, la escalerilla y la espuma que lame la flotación
function f_casco(R, t) {
  f_cascoGeneral(R);
  // la escalerilla de baño, cromada, colgada de la borda
  for (const lx of [122, 127]) { R.linea(lx, Math.round(f_sheer(lx)) - 3, lx, 166, FB.metalL); R.linea(lx + 1, Math.round(f_sheer(lx)) - 2, lx + 1, 166, FB.metal); }
  for (let y = 148; y <= 164; y += 4) { R.linea(123, y, 126, y, FB.metalL); R.linea(123, y + 1, 126, y + 1, FB.metal); }
  R.linea(122, Math.round(f_sheer(122)) - 3, 128, Math.round(f_sheer(128)) - 3, FB.metalL);
  for (let y = 161; y <= 166; y++) for (const lx of [122, 123, 127, 128]) R.pset(lx, y, f_mez(R.pget(lx, y), FB.MAR[4], 0.5));
  // la espuma de la flotación, que sube y baja
  for (let x = 96; x <= 206; x++) { const y = 160 + Math.round(Math.sin(t * 2.2 + x * 0.18) * 0.8); if (h(x, Math.floor(t * 3), 102) > 0.35) R.pset(x, y, FB.espuma); if (x % 3 === 0) R.pset(x, y + 1, FB.espumaS); }
  // el cabo de amarre de la proa, que cuelga
  for (let i = 0; i < 8; i++) R.pset(208 + Math.round(i * 0.3), 138 + i, FB.lonaS);
}

// la superficie de cerca, a bordo: la borda de allá en y 126 (sube hacia la proa, a la derecha)
const f_bordaAlla = (x) => 126 - Math.max(0, x - 220) * 0.1;

function f_marCercaFijo(R) {
  const hor = 92;
  f_cieloFijo(R, hor);
  // la isla de cerca: monte, playa, casas, palmeras altas
  const top = (x) => 80 + 3 * Math.sin(x * 0.05) + 2 * Math.sin(x * 0.17 + 1) + Math.max(0, (x - 120) * 0.3);
  for (let x = 0; x < 150; x++) for (let y = Math.round(top(x)); y < hor; y++) {
    if (y >= 89) { R.pset(x, y, y === 89 && h(x, y, 103) > 0.5 ? FB.playaS : FB.playa); continue; }
    R.pset(x, y, f_mez(f_tono([FB.isla0, FB.isla1, FB.isla2, FB.isla3], 1.3 + f_ruido(x / 3, y / 2, 104) * 1.8 - (y - top(x)) * 0.12, x, y), FB.CIELO[4], 0.18));
  }
  for (const [x, w, c, rc] of [[30, 9, FB.rosa, FB.tejado], [46, 7, FB.amarillo, FB.tejadoA], [64, 10, FB.casco, FB.tejado], [84, 8, FB.menta, FB.tejado], [102, 9, FB.celeste, FB.tejadoA]]) {
    R.rect(x, 83, x + w, 88, f_mez(c, FB.CIELO[4], 0.1)); R.linea(x - 1, 82, x + w + 1, 82, rc); R.linea(x, 81, x + w, 81, rc); R.rect(x + 2, 85, x + 3, 88, FB.mad1); R.rect(x + w - 3, 84, x + w - 2, 85, FB.franja); R.linea(x, 88, x + w, 88, f_mez(c, FB.k, 0.3));
  }
  for (const [x, a, s] of [[18, 20, 11], [40, 17, 12], [58, 22, 13], [96, 18, 14], [124, 16, 15]]) f_palmera(R, x, 89, a, 0, s, 0.1);
  // el mar desde muy cerca del agua: filas de olas cada vez más anchas
  for (let y = hor; y < 180; y++) for (let x = 0; x < 320; x++) { const d = (y - hor) / 88, n = f_ruido(x / 30, y / 2.5, 105);
    let f = 0.5 + Math.pow(d, 0.6) * 4.8 + (n - 0.5) * 1.1 + (y < 98 && x < 150 ? 1.8 : 0); R.pset(x, y, f_tono(FB.MAR, f, x, y)); }
  // la barca por dentro: el forro de allá con sus cuadernas y la regala
  for (let x = 0; x < 320; x++) { const top = Math.round(f_bordaAlla(x));
    for (let y = top; y < 180; y++) { let c;
      if (y < top + 6) c = [FB.mad4, FB.mad3, FB.mad3, FB.mad2, FB.mad1, FB.k][y - top];
      else if (y < 156) { const v = (y - top - 6) / (150 - top), f = 2.5 - v * 2.2 + (f_ruido(x / 6, y / 3, 106) - 0.5) * 0.6 - (y > 150 ? 1 : 0); c = f_tono([FB.forroD, FB.forroS, FB.forro, FB.forroL], f, x, y);
        if ((y - top - 6) % 6 === 5) c = f_mez(c, FB.k, 0.35); else if ((y - top - 6) % 6 === 0) c = f_mez(c, FB.blanco, 0.12); if (h(x >> 2, y >> 1, 107) > 0.94) c = f_mez(c, FB.mad2, 0.45);
        if (y >= top + 13 && y <= top + 15) c = y === top + 13 ? FB.mad3 : y === top + 15 ? FB.mad0 : FB.mad2; }
      else { // el fondo de tablas mojadas: listones a lo largo, más anchos hacia delante, con agua en las juntas
        const d = (y - 156) / 24, lis = Math.floor(Math.pow(d, 0.8) * 5), fr = Math.pow(d, 0.8) * 5 - lis; c = f_tono(FB.MAD, 2.2 + d * 0.8 + (f_ruido(x / 14, y, 108) - 0.5) * 0.8, x, y);
        if (fr < 0.12) c = FB.mad0; else if (fr < 0.22) c = FB.mad1; if (h(x >> 3, lis, 109) > 0.86 && fr > 0.3) c = f_mez(c, FB.MAR[2], 0.35); }
      R.pset(x, y, c); }
  }
  // las cuadernas (costillas) de madera, curvas
  for (let cx = 70; cx < 320; cx += 38) { const top = Math.round(f_bordaAlla(cx)) + 6; for (let y = top; y < 158; y++) { const v = (y - top) / (158 - top), xx = cx + Math.round(v * v * 7); R.pset(xx - 1, y, FB.mad2); R.pset(xx, y, FB.mad1); R.pset(xx + 1, y, FB.mad0); if (h(cx, y, 108) > 0.9) R.pset(xx, y, FB.mad3); } }
  // la sombra curva del pantoque, donde el forro llega al fondo
  for (let x = 0; x < 320; x++) for (let j = 0; j < 4; j++) R.pset(x, 156 + j, f_mez(R.pget(x, 156 + j), FB.k, 0.35 - j * 0.08));
  // el espejo de popa a la izquierda, con el fueraborda colgado por fuera
  for (let x = 0; x < 12; x++) for (let y = 108; y < 180; y++) R.pset(x, y, x === 11 ? FB.mad0 : f_tono(FB.MAD, 2.4 - x * 0.08 + (h(x, y >> 2, 110) - 0.5) * 0.6, x, y));
  R.linea(0, 108, 11, 108, FB.mad4);
  // las botellas de aire, apoyadas en el forro, con el arnés
  for (const bx of [36, 47]) { for (let y = 116; y < 160; y++) for (let i = 0; i < 9; i++) { if (y < 118 && (i < 2 || i > 6)) continue; R.pset(bx + i, y, i === 0 || i === 8 ? FB.botellaS : i < 3 ? FB.botellaL : i > 6 ? FB.botellaS : FB.botella); }
    R.rect(bx + 3, 111, bx + 5, 115, FB.metalL); R.rect(bx + 1, 112, bx + 7, 113, FB.metal); R.linea(bx, 130, bx + 8, 130, FB.negro); R.linea(bx, 131, bx + 8, 131, FB.negroL); R.linea(bx, 146, bx + 8, 146, FB.negro); R.linea(bx + 1, 160, bx + 8, 160, FB.mad0); }
  // la nevera de los sesenta (blanca y azul, el asa de metal), el rollo de cabo y la máscara en la borda
  R.rect(252, 142, 282, 161, FB.casco); R.rect(252, 142, 282, 147, FB.franja); R.linea(252, 142, 282, 142, FB.franjaL); R.linea(282, 143, 282, 161, FB.cascoS); R.linea(252, 161, 282, 161, FB.cascoSS); R.linea(262, 140, 272, 140, FB.metalL); R.pset(261, 141, FB.metal); R.pset(273, 141, FB.metal); R.rect(255, 150, 258, 152, FB.metal);
  for (let k = 0; k < 4; k++) { const ry = 162 - k; for (let a = 0; a < 6.28; a += 0.12) { const x = Math.round(300 + Math.cos(a) * (12 - k * 2)), y = Math.round(ry + Math.sin(a) * (3 - k * 0.5)); R.pset(x, y, (Math.round(a * 8) + k) % 2 ? FB.lona : FB.lonaS); } }
  R.rect(230, 121, 240, 125, FB.negro); R.rect(231, 122, 234, 124, hex('#8ad0e8')); R.rect(236, 122, 239, 124, hex('#8ad0e8')); R.linea(241, 120, 241, 112, FB.amarillo); R.pset(241, 111, FB.negro);
  // las aletas amarillas y un cinturón de plomos en el fondo, delante
  R.poligono([[136, 172], [160, 169], [166, 172], [160, 175], [136, 175]], FB.botella); R.linea(136, 172, 160, 169, FB.botellaL); R.rect(156, 170, 162, 174, FB.negro);
  R.poligono([[144, 177], [168, 174], [174, 177], [168, 180], [144, 180]], FB.botellaS); R.rect(164, 175, 170, 179, FB.negro);
  for (let x = 196; x < 232; x++) { R.pset(x, 166 + Math.round(Math.sin(x * 0.2)), FB.negro); if (x % 6 === 0) R.rect(x, 165, x + 3, 168, FB.metal); }
}

function f_marCerca(R, t, o) {
  R.copiar(f_capa(R, 'mar-cerca', () => f_marCercaFijo(R)).b);
  f_sol(R, 224, 34, 6);
  R.recorte([0, 0, 319, 91]); f_nubes(R, t, 92, 1.1); f_hidroavion(R, t, 330, 50, 100, 66, 2); f_gaviotas(R, t, 6, 34, 80, FB.k);
  // un velero lejos, a la derecha
  { const vx = Math.round(320 - ((t * 3) % 150)); if (vx > 160) { R.linea(vx, 91, vx + 12, 91, FB.casco); R.linea(vx + 6, 76, vx + 6, 90, FB.mad1); R.poligono([[vx + 7, 77], [vx + 7, 90], [vx + 14, 90]], FB.blanco); R.poligono([[vx + 5, 79], [vx + 5, 90], [vx, 90]], FB.nube1); } }
  R.recorte(null);
  // el mar entre el horizonte y la borda: olas, la estela del sol y salpicones que asoman por encima de la borda
  R.recorte([12, 92, 319, 125]); f_olas(R, t, 93, 125, 110, 224, (x, y) => y >= f_bordaAlla(x)); f_borbotones(R, t, 120, 112, 1.4); R.recorte(null);
  for (let k = 0; k < 3; k++) { const u = (t * 0.5 + k * 0.33) % 1, x = Math.round(60 + k * 90 + h(k, Math.floor(t * 0.5 + k * 0.33), 111) * 40); if (u < 0.25) for (let i = 0; i < 6; i++) { const y = Math.round(f_bordaAlla(x) - 1 - Math.sin(u / 0.25 * Math.PI) * (2 + i % 3)); R.pset(x + i - 3, y, i % 2 ? FB.espuma : FB.espumaS); } }
  if (o.chapuzon) { const x = o.xChapuzon ?? 226; R.recorte([0, 0, 319, Math.round(f_bordaAlla(x)) - 1]); f_chapuzon(R, o.chapuzon, x, Math.round(f_bordaAlla(x)) - 4, 1.6); R.recorte(null); }
  // el fueraborda por fuera de la popa (la caña entra por encima), la bandera de buceo en su palo
  R.recorte([0, 0, 319, 107]); f_fueraborda(R, -6, 94, t, 1.4, 999); R.recorte(null);
  f_banderaBuceo(R, 24, 62, t, 16, 10, 62);
  // el agua que corre por las juntas del fondo
  for (let k = 0; k < 14; k++) { const x = Math.round(((h(k, 1, 112) * 320 + t * 6 * (k % 2 ? 1 : -1)) % 320 + 320) % 320), d = h(k, 2, 112), y = 156 + Math.round(Math.pow(Math.floor(d * 5) / 5, 1 / 0.8) * 24); if (Math.sin(t * 3 + k) > 0) R.pset(x, y, FB.brillo); }
}

// la borda de este lado (cerca), por delante de los personajes: una regala gruesa de madera con su brillo
function f_bordaCerca(R, t) {
  for (let x = 0; x < 320; x++) for (let y = 173; y < 180; y++) R.pset(x, y, y === 173 ? FB.mad0 : y === 174 ? FB.mad4 : y === 175 ? FB.mad3 : f_tono(FB.MAD, 2.4 - (y - 175) * 0.35 + (f_ruido(x / 9, y, 113) - 0.5) * 0.7, x, y));
  for (let x = 20; x < 320; x += 52) { R.rect(x, 175, x + 2, 177, FB.metal); R.pset(x, 175, FB.metalL); }
  for (let k = 0; k < 5; k++) { const x = Math.round(((h(k, 1, 114) * 320 + t * 9) % 330) - 5); if (Math.sin(t * 4 + k * 2) > 0.6) R.pset(x, 174, FB.blanco); }
}

// la proyección del fondo: x = cx + f · X / z, y = hy + f · (H − altura) / z
const F_CAM = { general: { cx: 150, hy: 62, f: 110, H: 1 }, cerca: { cx: 160, hy: 60, f: 160, H: 0.7 } };

const f_pr = (c, X, Y, z) => [c.cx + c.f * X / z, c.hy + c.f * (c.H - Y) / z];

const f_niebla = (z, k = 5) => Math.min(0.9, Math.max(0, 1 - Math.exp(-(z - 0.7) / k)));

// el agua y la arena del fondo (sin bloques): devuelve nada; la arena con ondas, cada vez más azul en la distancia
function f_aguaArena(R, c, mask) {
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    let col;
    if (y <= c.hy + 2) { const f = y / (c.hy + 2) * 5.6 + (f_ruido(x / 50, y / 10, 121) - 0.5) * 0.7; col = f_tono(FB.AGUA, f, x, y); }
    else {
      const z = c.f * c.H / (y - c.hy), X = (x - c.cx) * z / c.f, n = f_ruido(X * 3, z * 3, 122);
      const fa = z * 7 + Math.sin(X * 2.2 + z) * 0.8, fr = fa - Math.floor(fa);
      let f = 2.6 + (n - 0.5) * 1.2 + (fr < 0.2 ? -0.9 : fr < 0.38 ? 0.6 : 0);
      if (h(x, y, 123) > 0.985) f += 1.5;
      col = f_mez(f_tono(FB.ARENA, f, x, y), FB.haze, f_niebla(z, 4));
      if (mask && z < 4.5) mask[y * 320 + x] = 1;
    }
    R.pset(x, y, col);
  }
}

// un bloque de roca de playa: cuadrilátero de base (cuatro esquinas [X, z]) con su altura Y: la sombra en la arena, la
// cara de delante y la del lado que se ve (con la laminación), la de arriba (picada, con algas y conchas), el canto
// redondeado con luz; todo con la niebla de su distancia
function f_bloque(R, c, q, Y, sem, mask) {
  const zc = q.reduce((s, p) => s + p[1], 0) / 4, nb = f_niebla(zc, 5), F = (col) => f_mez(col, FB.haze, nb);
  const B = q.map(([X, z]) => f_pr(c, X, 0, z)), T = q.map(([X, z]) => f_pr(c, X, Y, z));
  // la sombra en la arena, hacia la derecha y adelante
  R.poligono(q.map(([X, z]) => f_pr(c, X + Y * 0.5, 0, z - Y * 0.2)), (x, y) => f_mez(R.pget(x, y), FB.sil, 0.4 * (1 - nb)));
  // las caras de los lados: la que mira a la cámara (z menor) y la del lado que da al centro
  const caras = [[0, 1], [1, 2], [2, 3], [3, 0]];
  for (const [i, j] of caras) {
    const [Xa, za] = q[i], [Xb, zb] = q[j], nx = zb - za, nz = -(Xb - Xa), mx = (Xa + Xb) / 2, mz = (za + zb) / 2;
    if (nx * (0 - mx) + nz * (0 - mz) <= 0) continue;   // de espaldas
    const lado = Math.abs(nz) < Math.abs(nx);
    R.poligono([T[i], T[j], B[j], B[i]], (x, y) => { const v = (y - Math.min(T[i][1], T[j][1])) / Math.max(1, Math.max(B[i][1], B[j][1]) - Math.min(T[i][1], T[j][1]));
      let f = (lado ? 1.4 : 1.9) - v * 1.1 + (f_ruido(x / 3, y / 1.5, sem) - 0.5) * 1.1; if (((y + Math.round(f_ruido(x / 8, 0, sem) * 3)) % 3) === 0) f -= 0.5;
      if (v > 0.85) f -= 0.8; if (mask) mask[y * 320 + x] = 0; return F(f_tono(FB.ROCA, f, x, y)); });
  }
  // la cara de arriba
  R.poligono(T, (x, y) => { const n = f_ruido(x / 4, y / 2.5, sem + 1), p = h(x, y, sem + 2);
    let col = f_tono(FB.ROCA, 2.7 + (n - 0.5) * 1.6 + (p > 0.9 ? -1.2 : p < 0.04 ? 1 : 0), x, y);
    if (f_ruido(x / 6, y / 3, sem + 3) > 0.64) col = f_mez(col, (x + y) % 5 ? FB.alga : FB.algaS, 0.55); else if (f_ruido(x / 5, y / 3, sem + 4) > 0.75) col = f_mez(col, FB.algaR, 0.35);
    if (mask && zc < 5) mask[y * 320 + x] = 2; return F(col); });
  // el canto de delante con luz y la junta oscura con la arena
  const fr = caras.map(([i, j]) => [i, j]).filter(([i, j]) => { const [Xa, za] = q[i], [Xb, zb] = q[j]; return (zb - za) * (0 - (Xa + Xb) / 2) + (-(Xb - Xa)) * (0 - (za + zb) / 2) > 0; });
  for (const [i, j] of fr) { R.linea(T[i][0], T[i][1], T[j][0], T[j][1], F(FB.roca4)); R.linea(B[i][0], B[i][1], B[j][0], B[j][1], F(FB.sil)); }
}

// la hilera de bloques de una vista: [{ q, Y, sem }] ordenada de lejos a cerca; losa: los de delante (z < zLosa) en una pieza
function f_hilera(c, X0, dX, z0, z1, W, L, gap, Y, semilla, zLosa = 0) {
  const out = []; let z = z0, k = 0, losa = null;
  while (z < z1) { const l = L * (0.85 + h(k, 1, semilla) * 0.3), Xc = X0 + dX * z + (h(k, 2, semilla) - 0.5) * 0.05, w = W * (0.9 + h(k, 3, semilla) * 0.2), r = (h(k, 4, semilla) - 0.5) * 0.08;
    const q = [[Xc - w / 2 - r, z], [Xc + w / 2 - r, z], [Xc + w / 2 + r, z + l], [Xc - w / 2 + r, z + l]];
    if (z + l < zLosa) { if (!losa) losa = { q: [q[0], q[1], null, null], Y, sem: semilla + k * 13, juntas: [] }; losa.q[2] = q[2]; losa.q[3] = q[3]; losa.juntas.push([q[3], q[2]]); }
    else out.push({ q, Y: Y * (0.9 + h(k, 5, semilla) * 0.2), sem: semilla + k * 13 });
    z += l + gap; k++; }
  if (losa) { losa.juntas.pop(); out.push(losa); }
  return out.sort((a, b) => (b.q[0][1] + b.q[2][1]) - (a.q[0][1] + a.q[2][1]));
}

// lo fijo del fondo (general o cerca; losa: la versión de la pausa con los de delante en una pieza)
function f_fondoFijo(R, cam, losa) {
  const c = F_CAM[cam], mask = new Uint8Array(320 * 180);
  f_aguaArena(R, c, mask);
  // el arrecife lejano en la bruma, junto al horizonte: dos crestas con cabezas de coral, apenas más oscuras que el agua
  for (const [dy, a, k] of [[-7, 0.12, 0], [-3, 0.2, 1]]) for (let x = 0; x < 320; x++) {
    const y0 = Math.round(c.hy + dy - 4 * f_ruido(x / 18, k, 124) - 3 * f_ruido(x / 5, k, 125) * (f_ruido(x / 30, k, 126) > 0.5 ? 1 : 0.3));
    for (let y = y0; y <= c.hy + 2; y++) { if (f_atom(x, y)) continue; R.pset(x, y, f_mez(R.pget(x, y), y === y0 ? FB.AGUA[3] : FB.sil, y === y0 ? a * 0.6 : a * (0.8 + f_ruido(x / 3, y / 2, 127) * 0.4))); }
  }
  let bloques;
  if (cam === 'general') bloques = [...f_hilera(c, 1.0, 0.05, 3, 16, 0.55, 0.5, 0.06, 0.12, 300), ...f_hilera(c, -1.12, 0.065, 0.72, 22, 0.78, 0.55, 0.07, 0.16, 200, losa ? 2.3 : 0)].sort((a, b) => (b.q[0][1] + b.q[2][1]) - (a.q[0][1] + a.q[2][1]));
  else bloques = [
    ...[[-2.2, 3.5], [-1.5, 3.6], [-0.75, 3.5], [0.05, 3.55], [0.8, 3.5], [1.6, 3.6]].map(([X, z], k) => ({ q: [[X, z], [X + 0.68, z + 0.02], [X + 0.7, z + 0.5], [X + 0.02, z + 0.48]], Y: 0.12, sem: 400 + k * 13 })),
    { q: [[-2.2, 1.057], [2.2, 1.057], [2.2, 1.9], [-2.2, 1.9]], Y: 0.18, sem: 500 }];
  // corales, gorgonias y conchas en la arena (los lejanos, antes que los bloques que tienen delante)
  for (const b of bloques) f_bloque(R, c, b.q, b.Y, b.sem, mask);
  if (cam === 'general') {
    for (const [x, y, r] of [[212, 124, 6], [262, 138, 8], [292, 112, 5], [236, 102, 4]]) f_coralCerebro(R, x, y, r);
    R.disco(198, 163, 1, FB.estrella); for (let a = 0; a < 5; a++) R.linea(198, 163, Math.round(198 + Math.cos(a * 1.257 - 1.57) * 4), Math.round(163 + Math.sin(a * 1.257 - 1.57) * 3), FB.estrella);
    f_caracola(R, 284, 168);
  } else {
    // la cara de delante: el socavón oscuro abajo (el mar se llevó la arena) y conchas incrustadas
    for (let x = 0; x < 320; x++) for (let y = 162; y < 167; y++) if (h(x, y, 131) > (y - 162) * 0.12) R.pset(x, y, f_mez(R.pget(x, y), FB.sil, 0.35 + (y - 162) * 0.08));
    for (let k = 0; k < 40; k++) { const x = Math.round(h(k, 1, 132) * 320), y = Math.round(106 + h(k, 2, 132) * 56); R.pset(x, y, FB.roca4); R.pset(x + 1, y, FB.caracola); }
    // la cara de delante, de cerca: picaduras, esponjas naranjas, algas que cuelgan del canto y manchas claras
    for (let y = 140; y < 162; y++) for (let x = 0; x < 320; x++) { const p = h(x, y, 133);
      if (p > 0.965) { R.pset(x, y, FB.roca0); R.pset(x + 1, y + 1, FB.roca3); } else if (f_ruido(x / 9, y / 4, 134) > 0.7 && (x + y) % 2) R.pset(x, y, f_mez(R.pget(x, y), FB.roca4, 0.25)); }
    for (let x = 0; x < 320; x += 1) if (f_ruido(x / 7, 0, 135) > 0.55) { const L = 1 + Math.round(h(x, 1, 136) * 4); for (let j = 0; j < L; j++) R.pset(x, 140 + j, j === L - 1 ? FB.algaS : FB.alga); }
    for (const [x, y, r] of [[22, 150, 2], [88, 156, 3], [140, 147, 2], [236, 153, 3], [262, 145, 2], [300, 157, 2]]) { R.disco(x, y + 1, r, f_mez(FB.estrella, FB.k, 0.45)); R.disco(x, y, r, FB.estrella); R.pset(x - 1, y - 1, FB.amarillo); R.pset(x, y - r + 1, FB.k); }
    for (const [x, y, r] of [[34, 94, 4], [282, 96, 3]]) f_coralCerebro(R, x, y, r);
    f_caracola(R, 268, 174); R.disco(70, 175, 1, FB.estrella); for (let a = 0; a < 5; a++) R.linea(70, 175, Math.round(70 + Math.cos(a * 1.257 - 1.57) * 5), Math.round(175 + Math.sin(a * 1.257 - 1.57) * 3), FB.estrella);
  }
  return { mask, bloques };
}

// un coral cerebro: cúpula con los surcos en meandro
function f_coralCerebro(R, cx, cy, r) {
  for (let j = -r; j <= 0; j++) for (let i = -r; i <= r; i++) { if (i * i + j * j * 2.2 > r * r) continue; const x = cx + i, y = cy + j, v = Math.sin(i * 1.3 + Math.sin(j * 1.1) * 2) * Math.cos(j * 1.6 + i * 0.3);
    R.pset(x, y, v > 0.45 ? FB.coralS : (i < 0 && j < -r / 3) ? f_mez(FB.coral, FB.blanco, 0.3) : FB.coral); }
  R.linea(cx - r, cy + 1, cx + r, cy + 1, FB.sil);
}

// una caracola rosada en la arena
function f_caracola(R, x, y) { R.poligono([[x - 4, y], [x + 1, y - 4], [x + 5, y - 1], [x + 2, y + 1]], FB.caracola); R.linea(x - 4, y, x + 2, y + 1, FB.coralS); R.pset(x + 1, y - 3, FB.blanco); R.pset(x, y - 1, FB.rosa); }

// las cáusticas: una red de luz que corre por la arena y por las caras de arriba de los bloques (máscara)
function f_causticas(R, t, mask, y0, y1, fuerza) {
  for (let y = y0; y < y1; y++) for (let x = 0; x < 320; x++) { const m = mask[y * 320 + x]; if (!m) continue;
    const v = Math.sin(x * 0.17 + t * 1.2 + Math.sin(y * 0.33 + t * 0.9) * 1.6) + Math.sin(y * 0.4 - t * 1.0 + Math.sin(x * 0.11 - t * 0.7) * 1.8);
    if (v > 1.4) R.pset(x, y, f_mez(R.pget(x, y), FB.rayo, (v > 1.72 ? 0.42 : 0.22) * fuerza * (m === 2 ? 0.8 : 1))); }
}

// un rayo de luz que baja de la superficie (de xa arriba a xb abajo), ancho w, intensidad a (de ak-comun.js)
function f_rayo(R, xa, xb, ya, yb, w, a) {
  for (let y = Math.max(22, ya); y < yb; y++) { const u = (y - ya) / (yb - ya), cx = xa + (xb - xa) * u, ww = w * (0.7 + u * 0.6), fa = a * Math.min(1, (y - 22) / 26) * (u > 0.8 ? (1 - u) / 0.2 : 1);
    for (let x = Math.max(0, Math.floor(cx - ww)); x <= Math.min(319, Math.ceil(cx + ww)); x++) { if (f_atom(x, y)) continue; const d = 1 - Math.abs(x - cx) / ww; if (d <= 0) continue; const k = fa * d * (d > 0.5 ? 1 : 0.6); if (k > f_bay(x, y) * 0.08) R.pset(x, y, f_mez(R.pget(x, y), FB.rayo, k)); } }
}

// un pez de largo L mirando a dir; cols [lomo, cuerpo, vientre] (de ak-comun.js); o.aleta: la aleta dorsal alta (pez ángel)
function f_pez(R, x, y, dir, L, t, cols, o = {}) {
  x = Math.round(x); y = Math.round(y); if (f_atom(x, y)) return;
  const [S, M, Lz] = cols, bate = Math.sin(t * 9 + x * 0.3) > 0 ? 1 : 0;
  if (L <= 5) { for (let i = 0; i < L; i++) { const px = Math.round(x + dir * (L / 2 - i)); R.pset(px, y, i === 1 ? Lz : M); if (i > 0 && i < L - 1) R.pset(px, y - 1, S); } R.pset(Math.round(x - dir * (L / 2 + 1)), y - bate, M); return; }
  const hgt = Math.max(1, Math.round(L * (o.alto ?? 0.32)));
  for (let i = 0; i < L; i++) { const u = i / (L - 1), half = Math.max(0, Math.round(hgt * Math.sin(Math.PI * Math.min(1, u * 1.15)) * 0.9)), px = Math.round(x + dir * (L / 2 - i));
    for (let j = -half; j <= half; j++) R.pset(px, y + j, j < 0 ? S : j > 0 && half > 1 ? Lz : (o.bandas && i % 3 === 1 ? S : M)); }
  const tx = Math.round(x - dir * (L / 2 + 1)); R.pset(tx, y - 1 - bate, M); R.pset(tx, y + 1 - bate, M); R.pset(tx - dir, y - 2 - bate, S); R.pset(tx - dir, y + 2 - bate, S);
  if (o.aleta) { R.pset(Math.round(x), y - hgt - 1, S); R.pset(Math.round(x - dir), y - hgt - 2, S); R.pset(Math.round(x), y + hgt + 1, Lz); R.pset(Math.round(x - dir), y + hgt + 2, Lz); }
  if (L >= 6) R.pset(Math.round(x + dir * (L / 2 - 2)), y - 1 + (hgt > 2 ? 0 : 1), FB.k);
}

// la raya que cruza sobre la arena: un rombo pardo con los bordes de las alas que ondulan y la cola larga; su sombra
function f_raya(R, x, y, t, dir, s = 1) {
  x = Math.round(x); y = Math.round(y); const W = 12 * s, Hh = 7 * s;
  for (let i = -Math.round(W * 0.9); i <= Math.round(W * 0.9); i++) { const yy = y + 6 * s; if (h(i, 0, 141) > 0.3) R.pset(x + i + 4, yy, f_mez(R.pget(x + i + 4, yy), FB.sil, 0.35)); }
  for (let i = -W; i <= W; i++) { const u = Math.abs(i) / W, half = Math.round(Hh * (1 - u) * 0.5 + 0.5), ond = Math.round(Math.sin(t * 4 + i * 0.35 * dir) * u * 2 * s);
    for (let j = -half; j <= half; j++) { const xx = x + Math.round(j * 0.9 * dir) + i, yy = y + j * 0 + ond + Math.round((j) * 0.45); R.pset(xx, yy, j < 0 ? FB.rayaL : u > 0.75 ? FB.rayaS : FB.raya); } }
  for (let i = 1; i < 16 * s; i++) R.pset(x - dir * (Math.round(W * 0.2) + i), y + Math.round(Math.sin(t * 3 + i * 0.3) * 0.6), FB.rayaS);
  R.pset(x + dir * 2, y - 1, FB.k); R.pset(x + dir * 2, y + 1, FB.k);
}

// una gorgonia (abanico morado de ramas finas) que se mece, con la base en x, y y de tamaño s
function f_gorgonia(R, x, y, t, s, F = (c) => c) {
  for (let k = 0; k < 7; k++) { const a0 = -1.2 + k * 0.4, L = s * (0.7 + h(k, 1, 151) * 0.4); let px = x, py = y;
    for (let i = 1; i <= L; i++) { const u = i / L, a = a0 * (0.4 + u * 0.6) + Math.sin(t * 1.1 + u * 2) * 0.15 * u, nx = x + Math.sin(a) * i, ny = y - Math.cos(a) * i;
      R.linea(Math.round(px), Math.round(py), Math.round(nx), Math.round(ny), F(u > 0.85 ? FB.gorgL : FB.gorg)); if (i % 3 === 0 && u > 0.3) R.pset(Math.round(nx + Math.cos(a) * 2), Math.round(ny + Math.sin(a) * 2), F(FB.gorg)); px = nx; py = ny; } }
}

// una cinta de hierba marina (de y0 hacia arriba, largo L) que ondea
function f_hoja(R, x0, y0, L, t, k, ancho = 1) {
  const lean = (h(k, 3, 161) - 0.5) * 0.5, fase = h(k, 4, 161) * 6; let px = x0, py = y0;
  for (let i = 1; i <= L; i++) { const u = i / L, x = x0 + lean * i + Math.sin(t * 1.25 + fase + u * 2.2) * 2.4 * u * u * (L / 14), y = y0 - i * (1 - 0.18 * u * u);
    const c = [FB.hoja0, FB.hoja1, FB.hoja2, FB.hoja3][Math.min(3, Math.floor(u * 3.2 + (k & 1) * 0.5))];
    for (let w = 0; w < ancho; w++) R.linea(Math.round(px) + w, Math.round(py), Math.round(x) + w, Math.round(y), w === ancho - 1 && ancho > 1 ? FB.hoja0 : c); px = x; py = y; }
}

// las motas que flotan, en tres profundidades
function f_motas(R, t, n) {
  for (let k = 0; k < n * 3; k++) { const z = k % 3, x = Math.round(((h(k, 1, 171) * 340 + t * (1.5 + z * 2) * (h(k, 5, 171) - 0.3)) % 340 + 340) % 340 - 10), y = Math.round(((h(k, 2, 171) * 190 - t * (0.8 + z * 0.6) + Math.sin(t * 0.7 + k) * 3) % 190 + 190) % 190 - 5);
    if (f_atom(x, y)) continue; const c = f_mez(FB.rayo, FB.AGUA[4], 0.55 - z * 0.2); R.pset(x, y, c); if (z === 2) R.pset(x + 1, y, c); }
}

// las grietas que avanzan por una losa (g 0–1): líneas quebradas por la cara de arriba entre dos puntos [X, z], con su
// luz en un canto; con g alto, la junta se abre
function f_grieta(R, c, A, Bp, Y, g, sem, ancho = 1) {
  const n = 18, pts = [];
  for (let i = 0; i <= n; i++) { const u = i / n, X = A[0] + (Bp[0] - A[0]) * u + (i && i < n ? (h(i, sem, 181) - 0.5) * 0.035 : 0), z = A[1] + (Bp[1] - A[1]) * u + (i && i < n ? (h(i, sem, 182) - 0.5) * 0.03 : 0); pts.push(f_pr(c, X, Y, z)); }
  const hasta = Math.min(n, Math.round(n * Math.min(1, g * 1.25)));
  const [ax, ay] = pts[0], [bx, by] = pts[n], horiz = Math.abs(bx - ax) > Math.abs(by - ay), an = Math.max(1, Math.round(ancho * Math.min(1, g * 1.5)));
  const off = (w) => horiz ? [0, w] : [w, 0];
  for (let i = 0; i < hasta; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
    const [lx, ly] = off(an); R.linea(x0 + lx, y0 + ly, x1 + lx, y1 + ly, FB.roca4);
    for (let w = 0; w < an; w++) { const [dx, dy] = off(w); R.linea(x0 + dx, y0 + dy, x1 + dx, y1 + dy, w === 0 ? FB.sil : FB.roca0); }
    if (i === hasta - 1 && hasta < n) R.pset(x1, y1, FB.sil); }
}

function f_fondo(R, t, o, cam) {
  const c = F_CAM[cam], g = o.grietas == null ? 1 : Math.max(0, Math.min(1, o.grietas)), losa = g < 1;
  const capa = f_capa(R, 'fondo-' + cam + (losa && cam === 'general' ? '-losa' : ''), () => f_fondoFijo(R, cam, losa && cam === 'general'));
  R.copiar(capa.b);
  // la superficie que riela arriba (suave bajo la barra del año)
  for (let y = 0; y < 10; y++) for (let x = 0; x < 320; x++) { const v = Math.sin(x * 0.09 + t * 1.3 + Math.sin(y * 0.8 + x * 0.03 - t) * 2) + Math.sin(x * 0.05 - t * 0.8); if (v > 1.3) R.pset(x, y, f_mez(R.pget(x, y), FB.rayo, (x > 18 && x < 172) || f_atom(x, y) ? 0.12 : 0.35 * (1 - y / 10))); }
  // los rayos de sol que se mecen
  for (const [xa, k] of cam === 'general' ? [[40, 0], [96, 1], [150, 2], [214, 3], [258, 4]] : [[30, 0], [110, 1], [176, 2], [244, 3]]) {
    const s = Math.sin(t * 0.5 + k * 1.7); f_rayo(R, xa + s * 6, xa + 40 + s * 14, 0, cam === 'general' ? 150 : 120, 5 + (k % 2) * 3, 0.16 + (k % 3) * 0.04 + s * 0.04); }
  f_causticas(R, t, capa.extra.mask, cam === 'general' ? 92 : 100, 180, 1);
  if (cam === 'general') {
    // la losa de la pausa: las juntas de los bloques de delante se agrietan
    if (losa) for (const b of capa.extra.bloques) if (b.juntas) b.juntas.forEach(([A, Bp], i) => f_grieta(R, c, A, Bp, b.Y, Math.max(0, Math.min(1, g * 1.6 - i * 0.25)), 600 + i, 2));
    // las gorgonias y la hierba de la arena de la derecha
    for (const [x, y, s, k] of [[244, 124, 12, 0], [278, 112, 9, 1], [226, 146, 14, 2], [300, 150, 16, 3], [60, 92, 7, 4]]) f_gorgonia(R, x, y, t + k, s);
    for (let k = 0; k < 16; k++) { const x = 180 + Math.round(h(k, 1, 191) * 130), y = 150 + Math.round(h(k, 2, 191) * 28); f_hoja(R, x, y, 5 + Math.round(h(k, 3, 191) * 7), t, k, 1); }
    // los erizos en las juntas de los bloques de delante
    for (const [x, y] of [[64, 150], [88, 132], [102, 118]]) { for (let k = 0; k < 10; k++) { const a = k / 10 * 6.28 + Math.sin(t * 0.8 + k) * 0.1; R.linea(x, y, Math.round(x + Math.cos(a) * 4), Math.round(y + Math.sin(a) * 3), hex('#2a2238')); } R.disco(x, y, 2, hex('#140f1e')); R.pset(x - 1, y - 1, hex('#4a3a5a')); }
    // la barracuda quieta que se deja llevar, el pez ángel junto a los bloques y la raya que cruza
    f_pez(R, 236 + Math.sin(t * 0.3) * 4, 74 + Math.sin(t * 0.5) * 1.5, -1, 18, t * 0.3, [FB.barraS, FB.barra, FB.blanco], { alto: 0.14 });
    { const ax = 126 + Math.sin(t * 0.6) * 14, d = Math.cos(t * 0.6) > 0 ? 1 : -1; f_pez(R, ax, 112 + Math.sin(t * 1.1) * 3, d, 9, t, [FB.angel, FB.angelA, FB.angelA], { alto: 0.5, aleta: true }); }
    { const u = (t % 20) / 20; f_raya(R, 340 - u * 400, 140 + Math.sin(u * 6) * 4, t, -1, 1); }
    // el banco de castañetas azules
    { const cx = 230 + Math.sin(t * 0.22) * 36, cy = 98 + Math.sin(t * 0.37) * 10, d = Math.cos(t * 0.22) > 0 ? 1 : -1;
      for (let k = 0; k < 22; k++) f_pez(R, cx + (h(k, 1, 192) - 0.5) * 50 + Math.sin(t * 1.3 + k) * 3, cy + (h(k, 2, 192) - 0.5) * 22 + Math.cos(t * 1.1 + k * 2) * 2, d, 4 + (k % 3), t + k, [FB.pezAS, FB.pezA, FB.pezAL]); }
    // unas castañetas sobre los bloques de cerca
    for (let k = 0; k < 6; k++) f_pez(R, 40 + k * 9 + Math.sin(t * 0.9 + k) * 6, 132 - k * 3 + Math.sin(t * 1.4 + k) * 2, Math.sin(t * 0.9 + k) > 0 ? 1 : -1, 5, t + k, [FB.k, FB.amarillo, FB.blanco], { bandas: true });
  } else {
    // la grieta entre los dos bloques: avanza desde el fondo y, al final, la junta se abre
    const A = [0.28, 1.9], Bp = [0.3, 1.057];
    f_grietaAbierta(R, c, A, Bp, 0.18, g, t);
    // grietas finas que cruzan los bloques
    if (g > 0.3) { f_grieta(R, c, [-1.3, 1.9], [-1.2, 1.4], 0.18, (g - 0.3) / 0.7, 701, 1); f_grieta(R, c, [1.2, 1.057], [1.5, 1.6], 0.18, (g - 0.3) / 0.7, 702, 1); f_grieta(R, c, [-0.6, 1.057], [-0.4, 1.35], 0.18, (g - 0.5) / 0.5, 703, 1); }
    // las algas que ondean en el canto, una gorgonia, el erizo en la grieta, y los peces
    for (let k = 0; k < 22; k++) { const X = -2 + k * 0.19, [x, y] = f_pr(c, X, 0.18, 1.9); f_hoja(R, Math.round(x), Math.round(y) + 1, 3 + Math.round(h(k, 1, 193) * 5), t, k, 1); }
    f_gorgonia(R, 34, 108, t, 16); f_gorgonia(R, 292, 110, t + 2, 13);
    if (g >= 0.9) { const [x, y] = f_pr(c, 0.3, 0.18, 1.6); for (let k = 0; k < 10; k++) { const a = k / 10 * 6.28 + Math.sin(t * 0.8 + k) * 0.1; R.linea(Math.round(x), Math.round(y), Math.round(x + Math.cos(a) * 5), Math.round(y + Math.sin(a) * 4), hex('#2a2238')); } R.disco(Math.round(x), Math.round(y), 2, hex('#140f1e')); }
    { const u = (t % 22) / 22; f_raya(R, -40 + u * 420, 84 + Math.sin(u * 5) * 3, t, 1, 0.7); }
    { const cx = 210 + Math.sin(t * 0.25) * 40, cy = 70 + Math.sin(t * 0.4) * 8, d = Math.cos(t * 0.25) > 0 ? 1 : -1; for (let k = 0; k < 14; k++) f_pez(R, cx + (h(k, 1, 194) - 0.5) * 44, cy + (h(k, 2, 194) - 0.5) * 18, d, 4 + (k % 2), t + k, [FB.pezAS, FB.pezA, FB.pezAL]); }
    for (let k = 0; k < 4; k++) f_pez(R, 60 + k * 14 + Math.sin(t * 0.8 + k) * 8, 98 + Math.sin(t * 1.3 + k) * 3, Math.sin(t * 0.8 + k) > 0 ? 1 : -1, 6, t + k, [FB.k, FB.amarillo, FB.blanco], { bandas: true });
  }
  // a lo lejos, en la bruma: una tortuga que nada despacio y un banco de peces en sombra
  { const u = ((t + 4) % 30) / 30, x = -20 + u * 360, y = (cam === 'general' ? 44 : 40) + Math.sin(u * 9) * 3; f_tortuga(R, x, y, t, 0.6); }
  { const cx = 80 + Math.sin(t * 0.15) * 40, cy = cam === 'general' ? 30 : 26; for (let k = 0; k < 16; k++) { const x = Math.round(cx + (h(k, 1, 196) - 0.5) * 40 + Math.sin(t * 1.2 + k) * 2), y = Math.round(cy + (h(k, 2, 196) - 0.5) * 10 + Math.cos(t + k) * 1.5); if (y < 21 && x > 18 && x < 172) continue; R.pset(x, y, f_mez(R.pget(x, y), FB.sil, 0.35)); R.pset(x + 1, y, f_mez(R.pget(x + 1, y), FB.sil, 0.25)); } }
  f_motas(R, t, cam === 'general' ? 18 : 14);
}

// una tortuga marina lejos (a = cuánto se ve sobre la bruma): caparazón, aletas que reman, cabeza
function f_tortuga(R, x, y, t, a) {
  x = Math.round(x); y = Math.round(y); if (f_atom(x, y) || f_atom(x + 6, y)) return;
  const rem = Math.sin(t * 2.2);
  const P = (i, j, c) => R.pset(x + i, y + j, f_mez(c, FB.AGUA[3], 1 - a));
  for (let j = -2; j <= 2; j++) for (let i = -4; i <= 4; i++) if ((i / 4.5) ** 2 + (j / 2.6) ** 2 <= 1) P(i, j, j < 0 ? hex('#7a6a3a') : (i + j) % 3 === 0 ? hex('#4a3e22') : hex('#6a5a30'));
  P(5, 0, hex('#8a8a5a')); P(6, 0, hex('#8a8a5a')); P(6, -1, hex('#8a8a5a'));
  const ay = rem > 0 ? 1 : 0; P(2, 3 + ay, hex('#5a5a3a')); P(3, 4 + ay, hex('#5a5a3a')); P(1, -3 - ay, hex('#5a5a3a')); P(2, -4 - ay, hex('#5a5a3a')); P(-4, 2, hex('#5a5a3a')); P(-5, 2 + ay, hex('#5a5a3a'));
}

// la grieta grande de la vista de cerca: con g bajo, una raya fina que avanza; desde 0,7 la junta se abre (hueco oscuro
// por arriba, por delante y la arena que asoma abajo)
function f_grietaAbierta(R, c, A, Bp, Y, g, t) {
  if (g < 0.7) { f_grieta(R, c, A, Bp, Y, g / 0.7, 704, 2); return; }
  const w = (g - 0.7) / 0.3 * 0.07, jag = (z, k) => (h(Math.round(z * 40), k, 183) - 0.5) * 0.02;
  const pasos = 16, izq = [], der = [];
  for (let i = 0; i <= pasos; i++) { const u = i / pasos, X = A[0] + (Bp[0] - A[0]) * u, z = A[1] + (Bp[1] - A[1]) * u; izq.push(f_pr(c, X - 0.012 - w / 2 + jag(z, 1), Y, z)); der.push(f_pr(c, X + 0.012 + w / 2 + jag(z, 2), Y, z)); }
  R.poligono([...izq, ...der.slice().reverse()], (x, y) => f_mez(FB.sil, FB.roca0, ((x + y) & 1) * 0.3));
  for (let i = 0; i < pasos; i++) { R.linea(der[i][0], der[i][1], der[i + 1][0], der[i + 1][1], FB.roca4); R.linea(izq[i][0] - 1, izq[i][1], izq[i + 1][0] - 1, izq[i + 1][1], FB.roca1); }
  // por delante: el hueco baja por la cara de delante hasta la arena
  const [xl, yt] = izq[pasos], [xr] = der[pasos], [, yb] = f_pr(c, Bp[0], 0, Bp[1]);
  for (let y = Math.round(yt); y <= Math.round(yb); y++) for (let x = Math.round(xl); x <= Math.round(xr); x++) { const u = (x - xl) / Math.max(1, xr - xl);
    R.pset(x, y, y > yb - 3 ? FB.ARENA[2] : u < 0.4 ? f_tono(FB.ROCA, 1.4 - (y - yt) / (yb - yt) * 1.2 + (h(x, y, 184) - 0.5) * 0.8, x, y) : FB.sil); }
  // la pared de dentro del bloque de la izquierda, que se ve por la junta
  for (let i = 0; i < pasos; i++) { R.linea(izq[i][0] + 1, izq[i][1] + 1, izq[i + 1][0] + 1, izq[i + 1][1] + 1, FB.roca1); R.linea(izq[i][0] + 2, izq[i][1] + 2, izq[i + 1][0] + 2, izq[i + 1][1] + 2, FB.roca0); }

  R.linea(Math.round(xr) + 1, Math.round(yt), Math.round(xr) + 1, Math.round(yb), FB.roca3);
}

// lo de delante bajo el agua: hierbas que se mecen en las dos esquinas y una gorgonia a la derecha
function f_fondoDelante(R, t, cam) {
  for (let k = 0; k < 9; k++) f_hoja(R, 2 + k * 3, 182, 14 + Math.round(h(k, 1, 195) * 16), t, k, 2);
  for (let k = 0; k < 7; k++) f_hoja(R, 296 + k * 3, 182, 12 + Math.round(h(k, 2, 195) * 14), t + 1, k + 20, 2);
  f_gorgonia(R, cam === 'general' ? 312 : 306, 182, t + 0.7, cam === 'general' ? 22 : 18);
}

// la pared (yeso arriba, moldura, papel pintado con rosetas), el rodapié y el suelo de tablas; rail: y de la moldura,
// zocalo: y del rodapié; luz: [x, y] de la lámpara (la pared se aclara cerca)
function f_paredSuelo(R, rail, zocalo, luz) {
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const dl = Math.hypot((x - luz[0]) / 1.3, y - luz[1]), l = Math.max(0, 1 - dl / 120);
    let c;
    if (y < 7) c = [FB.yesoL, FB.yeso, FB.yesoS, FB.yesoL, FB.yeso, FB.yesoS, FB.mad1][y];   // la moldura del techo
    else if (y < rail) { const f = 1.6 + l * 1.8 + (f_ruido(x / 7, y / 5, 201) - 0.5) * 0.4 - (y < 11 ? (11 - y) * 0.25 : 0) + (h(x >> 1, y >> 1, 209) > 0.96 ? 0.4 : 0); c = f_tono([FB.yesoS, FB.yeso, FB.yesoL], f, x, y); }
    else if (y < rail + 3) c = y === rail ? FB.mad3 : y === rail + 1 ? FB.mad2 : FB.mad0;
    else if (y < zocalo) {
      // el papel: franjas verticales y, entre ellas, rosetas en celosía de rombos
      const cx = ((x % 16) + 16) % 16, ry = (y - rail - 3) % 14, fila = Math.floor((y - rail - 3) / 14), ox = (fila % 2) * 8;
      let f = 1.3 + l * 1.4 + (f_ruido(x / 9, y / 9, 202) - 0.5) * 0.35;
      if (cx === 0 || cx === 1) f -= 0.7;
      c = f_tono([FB.papelS, FB.papel, FB.papelL], f, x, y);
      const rx = ((x - ox) % 16 + 16) % 16 - 8, rr = Math.abs(rx) + Math.abs(ry - 7);
      if (rr <= 1) c = rr === 0 ? FB.rosetaR : f_mez(FB.roseta, FB.papel, 0.3 - l * 0.2); else if (rr === 3 && (rx === 0 || ry === 7)) c = f_mez(FB.papelL, FB.roseta, 0.4);
      if (y > zocalo - 10) c = f_mez(c, FB.papelS, (y - zocalo + 10) / 20);
    }
    else if (y < zocalo + 8) c = y === zocalo ? FB.mad4 : y === zocalo + 1 ? FB.mad3 : y === zocalo + 7 ? FB.mad0 : f_tono(FB.MAD, 1.8 - (y - zocalo) * 0.1, x, y);
    else { // el suelo de roble: tablas de largo variable, juntas, vetas y el brillo de la lámpara
      const d = (y - zocalo - 8) / (180 - zocalo - 8), fila = Math.floor(d * 7 + d * d * 2), off = Math.round(h(fila, 1, 203) * 60), tabla = Math.floor((x + off) / (50 + fila * 8)), jx = (x + off) % (50 + fila * 8);
      let f = 1.6 + d * 1.2 + (h(fila, tabla, 204) - 0.5) * 0.8 + Math.sin(x * 0.4 + fila * 3 + Math.sin(x * 0.07) * 4) * 0.25;
      if (Math.abs(x - luz[0]) < 30 && h(x, y, 205) > 0.7) f += 0.6;
      c = f_tono(FB.SUELO, f, x, y);
      const yr = d * 7 + d * d * 2 - fila; if (yr < 0.1 || jx === 0) c = FB.suelo0;
    }
    R.pset(x, y, c);
  }
}

// la ventana de guillotina con el atardecer sobre el mar: el hueco [x0, y0, x1, y1]; lo de fuera se recorta al cristal
function f_ventana(R, t, x0, y0, x1, y1) {
  const hor = y0 + Math.round((y1 - y0) * 0.7);
  R.recorte([x0 + 3, y0 + 3, x1 - 3, y1 - 3]);
  for (let y = y0 + 3; y <= y1 - 3; y++) for (let x = x0 + 3; x <= x1 - 3; x++) {
    let c; if (y < hor) c = f_tono(FB.ATARDECER, (y - y0) / (hor - y0) * 5.6, x, y);
    else { const d = (y - hor) / Math.max(1, y1 - hor); c = f_tono([hex('#2a2a5a'), hex('#3a3a72'), hex('#5a4a82')], 2 - d * 2 + (f_ruido(x / 6, y, 206) - 0.5), x, y); if (Math.abs(x - (x0 + 24)) < 3 + d * 6 && (Math.sin(y * 2 + t * 3 + x) > 0.2)) c = FB.ATARDECER[5]; }
    R.pset(x, y, c);
  }
  // el sol que se pone, nubes rosadas que pasan, un pino y la hierba de la duna, pájaros
  R.disco(x0 + 24, hor, 5, hex('#ffe0a0')); R.disco(x0 + 24, hor, 3, hex('#fff4d0'));
  for (let y = hor + 1; y <= hor + 6; y++) for (let x = x0; x <= x1; x++) if (y <= y1 - 3 && R.pget(x, y) === hex('#fff4d0')) R.pset(x, y, FB.ATARDECER[5]);
  for (let k = 0; k < 4; k++) { const x = x0 + ((h(k, 1, 207) * 80 + t * (1 + k * 0.6)) % 80) - 14, y = y0 + 10 + k * 7; R.linea(x, y, x + 10 + k * 3, y, k % 2 ? hex('#f8b8a8') : hex('#e88a8a')); R.linea(x + 3, y - 1, x + 8 + k * 2, y - 1, hex('#fcd0c0')); }
  for (let k = 0; k < 3; k++) { const x = x0 + ((h(k, 3, 207) * 70 + t * 5) % 70), y = y0 + 16 + k * 5 + Math.sin(t + k) * 2; const up = Math.sin(t * 7 + k) > 0 ? -1 : 0; R.pset(x, y, FB.k); R.pset(x - 1, y + up, FB.k); R.pset(x + 1, y + up, FB.k); }
  // un faro lejano en el horizonte, con su luz que gira
  { const fx = x1 - 14, fy = hor; R.rect(fx, fy - 9, fx + 1, fy - 1, hex('#3a2a4a')); R.pset(fx, fy - 10, hex('#3a2a4a')); R.pset(fx + 1, fy - 10, hex('#3a2a4a')); if (Math.sin(t * 2.4) > 0.3) { R.pset(fx, fy - 11, hex('#fff4d0')); R.pset(fx + 1, fy - 11, hex('#fff4d0')); R.linea(fx - 5, fy - 11, fx - 1, fy - 11, f_mez(hex('#fff4d0'), FB.ATARDECER[3], 0.5)); } }
  for (let x = x0 + 3; x < x1 - 3; x++) { const a = 2 + Math.round(h(x, 1, 208) * 3 + Math.sin(t * 2 + x * 0.5)); R.linea(x, y1 - 3, x + (x % 2), y1 - 3 - a, hex('#2a2238')); }
  R.recorte(null);
  // el marco blanco, el travesaño de la guillotina y los junquillos (seis cristales arriba y seis abajo), el alféizar
  const mid = Math.round((y0 + y1) / 2);
  for (let i = 0; i < 3; i++) { R.rect(x0 + i, y0 + i, x1 - i, y0 + i, i ? FB.blanco : FB.cascoS); R.rect(x0 + i, y1 - i, x1 - i, y1 - i, FB.cascoM); R.rect(x0 + i, y0, x0 + i, y1, i === 2 ? FB.cascoS : FB.blanco); R.rect(x1 - i, y0, x1 - i, y1, i === 0 ? FB.cascoS : FB.cascoM); }
  R.rect(x0, mid - 1, x1, mid + 1, FB.blanco); R.linea(x0, mid + 2, x1, mid + 2, FB.cascoS);
  for (const fx of [1 / 3, 2 / 3]) { const x = Math.round(x0 + (x1 - x0) * fx); R.linea(x, y0, x, y1, FB.blanco); R.linea(x + 1, y0, x + 1, y1, FB.cascoS); }
  R.linea(x0 + 3, Math.round((y0 + mid) / 2), x1 - 3, Math.round((y0 + mid) / 2), FB.blanco); R.linea(x0 + 3, Math.round((mid + y1) / 2), x1 - 3, Math.round((mid + y1) / 2), FB.blanco);
  for (let k = 0; k < 6; k++) R.pset(x0 + 6 + k, y0 + 6 + k, f_mez(R.pget(x0 + 6 + k, y0 + 6 + k), FB.blanco, 0.4));
  R.rect(x0 - 4, y1 + 1, x1 + 4, y1 + 3, FB.blanco); R.linea(x0 - 4, y1 + 4, x1 + 4, y1 + 4, FB.cascoS);
}

// una cortina de terciopelo con pliegues que se mecen: de x0 a x1, de y0 a y1, recogida en yRec por el lado de dentro
function f_cortina(R, t, x0, x1, y0, y1, yRec, dentro) {
  for (let y = y0; y <= y1; y++) { const rec = y > yRec - 6 && y < yRec + 6 ? 0.6 : 1, sway = y > yRec ? Math.sin(t * 0.9 + y * 0.05) * 1.2 * (y - yRec) / (y1 - yRec) : 0;
    const w = (x1 - x0) * (y < yRec ? 1 - (y - y0) / (yRec - y0) * 0.35 : 0.65 + (y - yRec) / (y1 - yRec) * 0.35) * rec, xa = dentro > 0 ? x0 : x1 - w, xb = dentro > 0 ? x0 + w : x1;
    for (let x = Math.round(xa + sway); x <= Math.round(xb + sway); x++) { const v = Math.sin((x - xa) / Math.max(2, w) * Math.PI * 3.5); R.pset(x, y, v > 0.55 ? FB.cortinaL : v < -0.5 ? FB.cortinaS : FB.cortina); }
    R.pset(Math.round((dentro > 0 ? xb : xa) + sway), y, FB.cortinaS); }
  R.rect(dentro > 0 ? x0 : x1 - 10, yRec - 1, dentro > 0 ? x0 + 10 : x1, yRec + 1, FB.laton); R.pset(dentro > 0 ? x0 + 10 : x1 - 10, yRec + 2, FB.latonL);
}

// la lámpara de pie: el pie, el palo de latón y la pantalla encendida; x el palo, base el suelo, top la pantalla
function f_lampara(R, x, base, top, s = 1) {
  R.poligono([[x - 6 * s, base], [x + 6 * s, base], [x + 4 * s, base - 2], [x - 4 * s, base - 2]], FB.laton); R.linea(x - 6 * s, base, x + 6 * s, base, FB.mad0);
  R.linea(x, base - 2, x, top + 14 * s, FB.laton); R.linea(x + 1, base - 2, x + 1, top + 14 * s, FB.mad1); for (const y of [base - 30, top + 30 * s]) R.rect(x - 1, y, x + 2, y + 1, FB.latonL);
  R.poligono([[x - 7 * s, top], [x + 8 * s, top], [x + 12 * s, top + 14 * s], [x - 11 * s, top + 14 * s]], (xx, yy) => f_tono([FB.pantallaS, FB.pantalla, FB.pantallaL], 1.4 + (yy - top) / (14 * s) * 1.2 - Math.abs(xx - x) / (12 * s) * 0.8 + (xx % 3 === 0 ? -0.3 : 0), xx, yy));
  R.linea(x - 7 * s, top, x + 8 * s, top, FB.pantallaS); R.linea(x - 11 * s, top + 14 * s, x + 12 * s, top + 14 * s, FB.laton);
  for (let i = -10 * s; i <= 11 * s; i += 2) R.pset(x + i, top + 14 * s + 1, FB.laton);
}

// el halo de la lámpara en la pared, tramado (fijo), centrado en x, y
function f_halo(R, x, y, r) {
  for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i * 0.8, j) / r; if (d >= 1) continue; const xx = x + i, yy = y + j; if (f_atom(xx, yy)) continue; if (f_bay(xx, yy) < (1 - d) * 0.6) R.pset(xx, yy, f_mez(R.pget(xx, yy), FB.pantallaL, 0.22 * (1 - d))); }
}

// el diván tapizado, a la medida de un chibi tumbado: x0–x1, el asiento en ya (arriba del cojín), el respaldo capitoné
// desde yr, el suelo de las patas; el brazo enrollado alto a la izquierda (la cabecera) con la almohada (de x0 + 14·s a
// x0 + 32·s), el brazo bajo de los pies a la derecha, el cordón dorado, el faldón tallado con flecos y la sombra
function f_divan(R, x0, x1, yr, ya, suelo, s = 1) {
  const S = (v) => Math.round(v * s), yc = ya + S(10), yb = yc + S(8), fw = S(11), xf = x1 - fw;
  const TZ = [FB.tapizS, FB.tapiz, FB.tapizL];
  // la sombra en el suelo, difusa, bajo todo el diván
  for (let x = x0 + S(2); x <= x1 + S(5); x++) for (let j = 0; j < 3; j++) { const y = suelo - 1 + j; if (f_bay(x, y) < 0.6 - j * 0.18) R.pset(x, y, f_mez(R.pget(x, y), FB.k, 0.3 - j * 0.08)); }
  // el respaldo acolchado con sus botones (capitoné), más alto junto a la cabecera, que baja hacia los pies
  const bx0 = x0 + S(10), bx1 = xf + S(3);
  for (let x = bx0; x <= bx1; x++) { const u = (x - bx0) / Math.max(1, bx1 - bx0), top = yr + S(2) + Math.round(u * u * S(5) - Math.sin(u * Math.PI) * S(2));
    for (let y = top; y < ya; y++) { const rx = (x - bx0) % S(12), ry = (y - top) % S(8), hueco = Math.abs(rx - S(6)) + Math.abs(ry - S(4)) < S(2.2), plieg = Math.abs(rx - S(6)) === Math.abs(ry - S(4)) && h(x, y, 212) > 0.4;
      const f = 1.5 + (y <= top + 1 ? 1.2 : 0) - (y - top) / Math.max(1, ya - top) * 0.7 + (hueco ? -0.6 : 0) + (plieg ? -0.4 : 0) + (x === bx1 ? -0.8 : 0); R.pset(x, y, f_tono(TZ, f, x, y)); }
    R.pset(x, top, FB.tapizS); if (x % 3 === 0) R.pset(x, top + 1, FB.tapizL); }
  for (let x = bx0 + S(6); x < bx1 - 2; x += S(12)) for (let y = yr + S(6); y < ya - 2; y += S(8)) { R.pset(x, y, FB.boton); R.pset(x + 1, y + 1, FB.tapizS); }
  // el cojín del asiento con el cordón dorado en el canto y una arruga donde se apoya el cuerpo
  for (let x = x0 + S(8); x <= x1 - 2; x++) for (let y = ya; y < yc; y++) { let f = y === ya ? 2.6 : 1.8 - (y - ya) / (yc - ya) * 1.2; if (Math.abs(x - (x0 + x1) / 2) < S(3) && y < ya + 3) f -= 0.5; R.pset(x, y, f_tono(TZ, f, x, y)); }
  for (let x = x0 + S(8); x <= x1 - 2; x++) R.pset(x, yc - 1, (x % 3) ? FB.laton : FB.latonL);
  // el faldón de madera con su moldura, la talla del centro y los flecos
  for (let x = x0 + S(4); x <= x1 + 1; x++) for (let y = yc; y < yb; y++) R.pset(x, y, y === yc ? FB.mad4 : y === yb - 1 ? FB.mad0 : y === yc + 2 ? FB.mad1 : f_tono(FB.MAD, 2.3 + (h(x >> 2, y, 211) - 0.5) * 0.7 + Math.sin(x * 0.5 + y) * 0.15, x, y));
  { const mx = Math.round((x0 + x1) / 2), my = yc + Math.round((yb - yc) / 2); R.pset(mx, my, FB.mad4); R.pset(mx - 1, my, FB.mad1); R.pset(mx + 1, my, FB.mad1); R.pset(mx - 2, my + 1, FB.mad3); R.pset(mx + 2, my + 1, FB.mad3); }
  for (let x = x0 + S(5); x <= x1; x += 2) R.pset(x, yb, f_mez(FB.boton, FB.mad0, (x % 4) ? 0 : 0.35));
  // las patas torneadas (bola, cuello y cuenco) con su brillo
  for (const lx of [x0 + S(7), x1 - S(2)]) { for (let y = yb + 1; y < suelo; y++) { const q = (y - yb) % 5, w = q < 2 ? 2 : q === 4 ? 1 : 1; for (let i = -w; i <= w; i++) R.pset(lx + i, y, i < 0 ? FB.mad3 : i === 0 ? FB.mad2 : FB.mad1); }
    R.pset(lx - 1, yb + 1, FB.mad4); R.rect(lx - 2, suelo - 1, lx + 2, suelo - 1, FB.mad0); R.pset(lx - 1, suelo - 1, FB.laton); }
  // el brazo de los pies, más bajo y enrollado
  for (let y = ya - S(7); y < yb; y++) for (let x = xf; x <= x1 + 1; x++) { const top = y < ya + S(1); const d = Math.hypot(x - xf - fw / 2, (y - ya + S(2)) * 1.1);
    if (top && d > fw / 2 + 1) continue; R.pset(x, y, f_tono(TZ, 1.7 - (x - xf) / fw * 0.9 + (top ? (1 - d / fw) * 1.2 : 0) - (y > yc ? 0.7 : 0), x, y)); }
  R.disco(xf + Math.round(fw / 2), ya - S(2), Math.max(1, S(1.6)), FB.tapizS); R.pset(xf + Math.round(fw / 2), ya - S(2), FB.boton);
  R.linea(xf, ya - S(2), xf, yc, FB.tapizS);
  // el brazo enrollado de la cabecera
  const ax = x0, aw = S(14);
  for (let y = yr + S(6); y < yb; y++) for (let x = ax; x < ax + aw; x++) { const top = y < yr + S(14); const d = Math.hypot(x - ax - aw / 2, (y - yr - 12 * s) * 1.1);
    if (top && d > aw / 2 + 1) continue; R.pset(x, y, f_tono(TZ, 1.8 - (x - ax) / aw * 0.8 + (top ? (1 - d / aw) * 1.2 : 0) - (y > yc ? 0.7 : 0), x, y)); }
  R.disco(ax + Math.round(aw / 2), yr + S(12), S(2), FB.tapizS); R.pset(ax + Math.round(aw / 2), yr + S(12), FB.boton);
  for (let y = yr + S(14); y < yc; y += 2) R.pset(ax + aw - 1, y, FB.tapizS);
  // la almohada blanca con su funda de puntilla y el hundido de la cabeza
  const px = x0 + aw, pw = S(18), ph = S(8);
  for (let y = ya - ph; y < ya + 1; y++) for (let x = px; x < px + pw; x++) { const e = ((x - px - pw / 2) / (pw / 2)) ** 2 + ((y - ya + ph / 2) / (ph / 2 + 1)) ** 2; if (e > 1) continue;
    const hund = Math.hypot((x - px - pw * 0.55) / (pw * 0.3), (y - ya + ph * 0.6) / (ph * 0.35)) < 1;
    R.pset(x, y, e > 0.72 ? ((x + y) % 2 ? FB.almohadaS : FB.almohada) : hund ? FB.almohadaS : (x - px) < pw * 0.4 && y < ya - ph / 2 ? FB.blanco : FB.almohada); }
}
// el reloj de pared con su péndulo (esfera con rayitas, sin números): x, y la esquina de arriba
function f_reloj(R, t, x, y, s = 1) {
  const w = 16 * s, hh = 40 * s;
  R.rect(x, y, x + w, y + hh, FB.mad2); R.linea(x, y, x + w, y, FB.mad4); R.linea(x + w, y, x + w, y + hh, FB.mad0); R.linea(x, y + hh, x + w, y + hh, FB.mad0); R.poligono([[x - 1, y], [x + w / 2, y - 5 * s], [x + w + 1, y]], FB.mad3);
  const cx = x + w / 2, cy = y + 9 * s; R.disco(cx, cy, 6 * s, FB.laton); R.disco(cx, cy, 5 * s, FB.papelB);
  for (let k = 0; k < 12; k++) R.pset(Math.round(cx + Math.cos(k * 0.5236) * 4 * s), Math.round(cy + Math.sin(k * 0.5236) * 4 * s), FB.negro);
  R.linea(cx, cy, cx + 2 * s, cy - 2 * s, FB.negro); R.linea(cx, cy, cx - 1, cy + 3 * s, FB.negro);
  R.rect(x + 3, y + 17 * s, x + w - 3, y + hh - 3, hex('#2a1e18'));
  const a = Math.sin(t * 3.14) * 0.3, px = cx + Math.sin(a) * 14 * s, py = y + 18 * s + Math.cos(a) * 14 * s;
  R.recorte([x + 3, y + 17 * s, x + w - 3, y + hh - 3]); R.linea(cx, y + 18 * s, Math.round(px), Math.round(py), FB.laton); R.disco(Math.round(px), Math.round(py), 2 * s, FB.latonL); R.pset(Math.round(px) - 1, Math.round(py) - 1, FB.blanco); R.recorte(null);
  R.pset(x + 4, y + 18 * s, f_mez(FB.blanco, hex('#2a1e18'), 0.5));
}

// la mesita con la máquina de escribir de los cuarenta (negra, con las teclas en gradas y el carro), un taco de papeles y
// el bote de lápices; x0–x1, tablero en y, suelo
function f_mesaMaquina(R, t, x0, x1, y, suelo) {
  R.rect(x0, y, x1, y + 3, FB.mad3); R.linea(x0, y, x1, y, FB.mad4); R.linea(x0, y + 3, x1, y + 3, FB.mad0);
  R.rect(x0 + 1, y + 4, x1 - 1, y + 9, FB.mad2); R.linea(x0 + 1, y + 9, x1 - 1, y + 9, FB.mad0); R.rect(Math.round((x0 + x1) / 2) - 3, y + 6, Math.round((x0 + x1) / 2) + 3, y + 6, FB.laton);
  for (const lx of [x0 + 2, x1 - 3]) { R.rect(lx, y + 10, lx + 1, suelo, FB.mad2); R.pset(lx, y + 10, FB.mad4); R.linea(lx - 1, suelo, lx + 3, suelo, FB.suelo0); }
  const mx = x0 + 6;
  R.poligono([[mx, y], [mx + 22, y], [mx + 20, y - 6], [mx + 2, y - 6]], FB.negro); R.linea(mx + 2, y - 6, mx + 20, y - 6, FB.negroL);
  for (let r = 0; r < 3; r++) for (let k = 0; k < 7 - r; k++) { const kx = mx + 4 + r + k * 2.5, ky = y - 1 - r * 2; R.pset(Math.round(kx), ky, FB.papelB); R.pset(Math.round(kx), ky + 1, FB.negroL); }
  const car = Math.round((t * 2) % 6);
  R.rect(mx + 1 + car, y - 9, mx + 21 + car, y - 7, FB.negro); R.linea(mx + 1 + car, y - 9, mx + 21 + car, y - 9, FB.negroL); R.rect(mx - 1 + car, y - 9, mx + car, y - 8, FB.metalL); R.linea(mx + 22 + car, y - 9, mx + 24 + car, y - 11, FB.metalL);
  R.rect(mx + 5 + car, y - 17, mx + 17 + car, y - 9, FB.papelB); for (let l = 0; l < 3; l++) R.linea(mx + 7 + car, y - 15 + l * 2, mx + 9 + car + ((l * 5) % 6), y - 15 + l * 2, FB.hierro);
  R.rect(x1 - 12, y - 3, x1 - 3, y - 1, FB.papelB); R.linea(x1 - 12, y - 1, x1 - 3, y - 1, FB.almohadaS); R.linea(x1 - 11, y - 4, x1 - 4, y - 4, FB.papelB);
  R.rect(x1 - 2, y - 6, x1, y - 1, FB.cortina); R.linea(x1 - 2, y - 8, x1 - 2, y - 6, FB.amarillo); R.pset(x1, y - 9, FB.mad3);
}

// la librería con los libros de lomos de colores (sin letras), un jarrón arriba; x0–x1, de y0 al suelo
function f_libreria(R, x0, x1, y0, suelo) {
  R.rect(x0, y0, x1, suelo, FB.mad1); R.linea(x0, y0, x1, y0, FB.mad4); R.rect(x0 - 1, y0 - 2, x1 + 1, y0 - 1, FB.mad3);
  const baldas = 4, hh = (suelo - y0 - 6) / baldas;
  for (let b = 0; b < baldas; b++) { const yb = Math.round(y0 + 3 + (b + 1) * hh), yt = Math.round(y0 + 3 + b * hh) + 2;
    R.rect(x0 + 2, yt - 1, x1 - 2, yb - 1, FB.mad0);
    for (let x = x0 + 3, k = 0; x < x1 - 3; k++) { const w = 2 + Math.round(h(k, b, 221) * 2), alto = Math.round((yb - yt) * (0.7 + h(k, b, 222) * 0.28)), cc = [FB.cortina, FB.franja, FB.tapiz, FB.mad3, FB.laton, FB.cortinaS, FB.papelS][Math.floor(h(k, b, 223) * 7)];
      if (h(k, b, 224) > 0.88) { R.poligono([[x, yb - 1], [x + 2, yb - 1], [x + 5, yb - alto + 2], [x + 3, yb - alto + 1]], cc); x += 5; continue; }
      R.rect(x, yb - alto, x + w - 1, yb - 1, cc); R.linea(x, yb - alto, x, yb - 1, f_mez(cc, FB.blanco, 0.25)); R.pset(x + 1, yb - alto + 2, f_mez(cc, FB.oroL ?? FB.amarillo, 0.6)); x += w + (h(k, b, 225) > 0.9 ? 1 : 0); }
    R.rect(x0 + 1, yb, x1 - 1, yb + 1, FB.mad3); R.linea(x0 + 1, yb + 1, x1 - 1, yb + 1, FB.mad0); }
  R.linea(x1, y0, x1, suelo, FB.mad0);
}

// el gato gris dormido, enroscado, que respira y mueve la punta de la cola
function f_gato(R, x, y, t) {
  const r = Math.sin(t * 1.6) > 0 ? 1 : 0;
  for (let j = -4 - r; j <= 0; j++) for (let i = -7; i <= 7; i++) if ((i / 7) ** 2 + ((j + 2) / (4 + r)) ** 2 <= 1.05) R.pset(x + i, y + j, j < -3 ? FB.gatoL : i > 4 ? FB.gatoS : (i + j) % 4 === 0 ? FB.gatoS : FB.gato);
  R.disco(x - 6, y - 3, 3, FB.gato); R.pset(x - 8, y - 6, FB.gato); R.pset(x - 5, y - 6, FB.gato); R.pset(x - 8, y - 5, FB.gatoL); R.linea(x - 8, y - 3, x - 7, y - 3, FB.k); R.pset(x - 9, y - 2, FB.rosa);
  const c = Math.sin(t * 1.1) * 2; R.linea(x + 7, y, x + 10, y - 1, FB.gato); R.pset(x + 11, y - 2 + Math.round(c), FB.gatoS); R.pset(x + 10, y - 1 + Math.round(c / 2), FB.gato);
  R.linea(x - 7, y + 1, x + 7, y + 1, f_mez(FB.suelo1, FB.k, 0.3));
}

// la alfombra trenzada ovalada (anillos de colores con la trama del trenzado)
function f_alfombra(R, cx, cy, rx, ry) {
  const cols = [hex('#8a3a2a'), hex('#d8c8a0'), hex('#2a4a6a'), hex('#6a7a3a'), hex('#b86a3a'), hex('#d8c8a0')];
  for (let j = -ry; j <= ry; j++) for (let i = -rx; i <= rx; i++) { const d = Math.hypot(i / rx, j / ry); if (d > 1) continue; const anillo = Math.floor(d * 9), tr = (Math.round(Math.atan2(j, i) * 30 + anillo * 2)) % 2;
    let c = cols[anillo % cols.length]; if (tr) c = f_mez(c, FB.k, 0.18); if (d > 0.93) c = f_mez(c, FB.k, 0.3); R.pset(cx + i, cy + j, c); }
}

// la maceta con un geranio rojo
function f_maceta(R, x, y, t) {
  R.poligono([[x - 4, y - 6], [x + 4, y - 6], [x + 3, y], [x - 3, y]], FB.tejado); R.linea(x - 4, y - 6, x + 4, y - 6, FB.rosa);
  for (let k = 0; k < 7; k++) { const a = -2.6 + k * 0.4 + Math.sin(t + k) * 0.05; R.linea(x, y - 6, Math.round(x + Math.cos(a) * 6), Math.round(y - 6 + Math.sin(a) * 6), FB.hoja1); }
  for (const [i, j] of [[-3, -12], [2, -13], [4, -9], [-5, -9]]) { R.disco(x + i, y + j, 1, FB.rojo); R.pset(x + i, y + j - 1, FB.rosa); }
}

// el radiador de hierro bajo la ventana (aletas con luz y sombra)
function f_radiador(R, x0, x1, y0, y1) {
  for (let x = x0; x <= x1; x++) { const k = (x - x0) % 4; for (let y = y0 + (k === 0 ? 2 : 0); y <= y1; y++) R.pset(x, y, k === 0 ? FB.hierroS : k === 1 ? FB.hierroL : FB.hierro); }
  R.linea(x0, y0 + 3, x1, y0 + 3, FB.hierroS); R.linea(x0, y1 - 3, x1, y1 - 3, FB.hierroS); R.rect(x0 + 1, y1 + 1, x0 + 2, y1 + 3, FB.hierroS); R.rect(x1 - 2, y1 + 1, x1 - 1, y1 + 3, FB.hierroS);
}

// el cuadro del velero en el mar con su marco dorado
function f_cuadro(R, x0, y0, x1, y1) {
  R.rect(x0, y0, x1, y1, FB.laton); R.linea(x0, y0, x1, y0, FB.latonL); R.linea(x0, y0, x0, y1, FB.latonL); R.linea(x1, y0, x1, y1, FB.mad1); R.linea(x0, y1, x1, y1, FB.mad1);
  const hor = Math.round(y0 + (y1 - y0) * 0.6);
  for (let y = y0 + 2; y <= y1 - 2; y++) for (let x = x0 + 2; x <= x1 - 2; x++) R.pset(x, y, y < hor ? f_tono([hex('#9ac0d8'), hex('#c0d8e0'), hex('#e8e0c8')], (y - y0) / (hor - y0) * 2.6, x, y) : f_tono([hex('#2a5a7a'), hex('#3a7090'), hex('#5a90a8')], 2.2 - (y - hor) / 6 + (h(x, y, 231) > 0.8 ? 0.8 : 0), x, y));
  const vx = Math.round((x0 + x1) / 2); R.linea(vx - 5, hor + 1, vx + 5, hor + 1, FB.mad1); R.linea(vx, hor - 9, vx, hor, FB.mad1); R.poligono([[vx + 1, hor - 8], [vx + 1, hor], [vx + 6, hor]], FB.blanco); R.poligono([[vx - 1, hor - 6], [vx - 1, hor], [vx - 5, hor]], FB.almohada);
  R.linea(x0 + 1, y1 + 1, x1 + 1, y1 + 1, FB.papelS);
}

// lo fijo del cuarto (general o cerca)
function f_cuartoFijo(R, cam) {
  if (cam === 'general') {
    f_paredSuelo(R, 44, 142, [96, 80]);
    f_halo(R, 96, 82, 46);
    f_alfombra(R, 166, 167, 62, 10);
    f_radiador(R, 24, 70, 124, 146);
    f_cuadro(R, 146, 62, 188, 88);
    // los alambres de los cuadros y del reloj, colgados de la moldura
    R.linea(167, 47, 148, 62, FB.yesoS); R.linea(167, 47, 186, 62, FB.yesoS); R.rect(166, 46, 168, 47, FB.laton); R.linea(240, 47, 240, 49, FB.yesoS); R.rect(239, 46, 241, 47, FB.laton);
    // el enchufe de baquelita junto al zócalo
    R.rect(276, 134, 280, 139, FB.almohada); R.pset(277, 136, FB.negro); R.pset(279, 136, FB.negro); R.linea(276, 139, 280, 139, FB.almohadaS);
    f_libreria(R, 284, 318, 60, 156);
    // el diván a la medida de Cayce tumbado (almohada x 126–144, asiento y 128), el velador con el té y la butaca
    f_divan(R, 112, 166, 110, 128, 156, 1);
    q_velador(R, 177, 126, 156);
    q_butaca(R, 188, 214, 132, 156);
  } else {
    f_paredSuelo(R, 44, 150, [24, 48]);
    f_halo(R, 26, 50, 56);
    f_alfombra(R, 160, 174, 110, 8);
    // un retrato pequeño sobre la silla, el radiador bajo la ventana, el diván (almohada x 66–88, asiento y 124), el
    // velador con el té y la silla con la rebeca
    f_cuadro(R, 234, 70, 256, 88); R.linea(245, 47, 236, 70, FB.yesoS); R.linea(245, 47, 254, 70, FB.yesoS); R.rect(244, 46, 246, 47, FB.laton);
    f_radiador(R, 158, 198, 126, 146);
    f_divan(R, 49, 112, 98, 124, 164, 1.2);
    q_velador(R, 127, 124, 164, 1.2);
    q_silla(R, 252, 164);
  }
  // ── la franja de yeso de arriba (y 0–43), en las dos cámaras: la cornisa de escayola con dentellones y ovas, el friso
  // estarcido de una guirnalda, el rosetón del plafón, una grieta y una mancha de humedad, y el cono de luz que la
  // lámpara de pie echa hacia arriba. La zona de Atom (f_atom) se queda en yeso liso con su luz.
  const G = cam === 'general', lamp = G ? [96, 68, 8] : [25, 34, 10], pend = G ? 222 : 238;
  for (let y = 0; y < 17; y++) for (let x = 0; x < 320; x++) {
    const calma = f_atom(x, y), l = Math.max(0, 1 - Math.abs(x - lamp[0]) / 90) * 0.5;
    let c;
    if (y < 2) c = f_tono([FB.mad1, FB.yesoS, FB.yeso], 0.9 + l + (y ? 0.6 : 0), x, y);                       // el techo que asoma
    else if (y === 2) c = FB.yesoL;
    else if (y === 3) c = FB.yesoS;
    else if (y < 8) { const g = x % 6; c = calma ? FB.yeso : g < 4 ? (g === 3 || y === 7 ? FB.yeso : FB.yesoL) : (y === 4 ? FB.yeso : f_mez(FB.yesoS, FB.mad1, 0.25)); }   // dentellones
    else if (y === 8) c = FB.yesoL;
    else if (y < 13) { const g = (x + 3) % 7, oy = y - 10.5, d = Math.hypot((g - 3) / 2.6, oy / 2.2);                  // ovas y dardos
      c = calma ? f_tono([FB.yesoS, FB.yeso, FB.yesoL], 1.2 + (12 - y) * 0.2, x, y) : g === 6 ? (y === 9 ? FB.yeso : f_mez(FB.yesoS, FB.mad1, 0.3)) : d < 1 ? (oy < -0.5 && g < 4 ? FB.yesoL : oy > 0.8 ? FB.yesoS : FB.yeso) : FB.yesoS; }
    else if (y === 13) c = calma ? FB.yeso : x % 3 === 0 ? FB.yesoS : FB.yesoL;                                         // el junquillo de perlas
    else if (y === 14) c = FB.yesoS;
    else c = f_mez(R.pget(x, y), FB.yesoS, y === 15 ? 0.55 : 0.25);                                                     // su sombra en la pared
    if (y >= 2 && y < 15 && l > 0) c = f_mez(c, FB.pantallaL, l * 0.25 * (f_bay(x, y) < 0.6 ? 1 : 0.5));
    R.pset(x, y, c);
  }
  // el rosetón de escayola del plafón, en el techo
  for (let i = -6; i <= 6; i++) for (let j = 0; j < 4; j++) if (Math.abs(i) <= 6 - j) R.pset(pend + i, j, j === 3 ? FB.yesoS : Math.abs(i) % 3 === 0 ? FB.yeso : FB.yesoL);
  // el friso estarcido (y 29–42): dos filetes y una guirnalda de tallos, hojas y rositas, desvaído por los años
  // (todo se desvanece con una rampa al llegar a la zona de Atom: sin cortes rectos)
  const rampa = (x) => Math.max(0, Math.min(1, (270 - x) / 22));
  for (let y = 16; y < 29; y++) for (let x = 0; x < 300; x++) { const w = rampa(x); if (w <= 0) continue; const n = f_ruido(x / 16, y / 1.6, 255) + (h(x, y, 256) - 0.5) * 0.12;
    if (n > 0.66 && f_bay(x, y) < w) R.pset(x, y, f_mez(R.pget(x, y), FB.yesoL, 0.6)); else if (n < 0.32 && f_bay(x, y) < w * 0.8) R.pset(x, y, f_mez(R.pget(x, y), FB.yesoS, 0.35)); }
  const pm = (x, y, c, a) => { const w = rampa(x); if (w > 0) R.pset(x, y, f_mez(R.pget(x, y), c, a * w)); };
  for (let x = 0; x < 300; x++) { if (rampa(x) <= 0) continue;
    // la banda pintada en verde salvia oscuro, con filetes dorados, y la guirnalda en crema con hojas y rositas
    pm(x, 29, FB.pantallaS, 0.75); pm(x, 30, FB.yesoL, 0.5); pm(x, 42, FB.pantallaS, 0.75); pm(x, 43, FB.yesoS, 0.4);
    for (let y = 31; y < 42; y++) pm(x, y, f_tono([FB.papelS, FB.papel, FB.papelL], 0.9 + (y < 33 ? 0.6 : 0) + (f_ruido(x / 6, y / 4, 257) - 0.5) * 0.8, x, y), 0.85);
    const ty = Math.round(36 + 2.5 * Math.sin(x * Math.PI / 12)); if (h(x, 3, 251) > 0.1) pm(x, ty, FB.roseta, 0.85);
    if (x % 12 === 6) { const up = (x / 12 | 0) % 2 ? -1 : 1; for (let q = 1; q <= 3; q++) { pm(x + q - 1, ty + up * q, FB.papelL, 0.9); if (q < 3) pm(x + q, ty + up * q, FB.yesoL, 0.7); } }
    if (x % 24 === 0) for (const [i, j] of [[0, 0], [-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, 1]]) pm(x + i, ty + j, i || j ? FB.rosetaR : FB.roseta, 1);
  }
  // una grieta fina en el yeso, con su labio claro, y una mancha de humedad con su cerco
  { let gx = G ? 198 : 118, gy = 17; while (gy < 28) { const nx = gx + (h(gx, gy, 252) > 0.55 ? 1 : 0) - (h(gy, gx, 253) > 0.8 ? 1 : 0); R.pset(nx, gy, f_mez(FB.yesoS, FB.mad1, 0.45)); R.pset(nx + 1, gy, FB.yesoL); if (gy === 22) { R.pset(nx - 1, gy + 1, FB.yesoS); R.pset(nx - 2, gy + 2, FB.yesoS); } gx = nx; gy++; } }
  { const [mx, my] = G ? [44, 23] : [206, 22]; for (let j = -5; j <= 5; j++) for (let i = -9; i <= 9; i++) { const d = Math.hypot(i / 9, j / 5) + (f_ruido(i / 3, j / 3, 254) - 0.5) * 0.35; if (d < 1 && f_bay(mx + i, my + j) < (d > 0.8 ? 0.7 : 0.3)) R.pset(mx + i, my + j, f_mez(R.pget(mx + i, my + j), hex('#b89a6a'), d > 0.8 ? 0.45 : 0.2)); } }
  // el cono de luz de la lámpara de pie hacia arriba (por la boca de la pantalla), tramado
  for (let y = 17; y < lamp[1]; y++) { const u = (lamp[1] - y) / (lamp[1] - 17), w = lamp[2] + u * (G ? 20 : 12);
    for (let x = Math.round(lamp[0] - w); x <= Math.round(lamp[0] + w); x++) { const e = 1 - Math.abs(x - lamp[0]) / w; if (x >= 0 && f_bay(x, y) < e * (1 - u * 0.5) * 0.7) R.pset(x, y, f_mez(R.pget(x, y), FB.pantallaL, 0.3)); } }
}
function f_cuarto(R, t, o, cam) {
  R.copiar(f_capa(R, 'cuarto-' + cam, () => f_cuartoFijo(R, cam)).b);
  const sueno = Math.max(0, Math.min(1, o.sueno ?? 0));
  // arriba, en el yeso: el reflejo del mar al atardecer que entra por la ventana y riela (los seis cristales, torcidos,
  // que suben despacio con el sol que se pone), la lámpara de techo de alabastro que se mece en su cadena con su sombra,
  // y una polilla que da vueltas a la lámpara de pie
  { const G = cam === 'general', [X0, X1, Y0, Y1] = G ? [108, 186, 23, 43] : [54, 128, 23, 43], sube = Math.round(Math.min(3, t * 0.05) + Math.sin(t * 0.3)), cal = FB.ATARDECER[4];
    for (let y = Y0; y <= Y1; y++) { const yy = y - sube, sk = Math.round((y - Y0) * 0.6);
      for (let x = X0 + sk; x <= X1 + sk; x++) { const px = x - X0 - sk, py = y - Y0; if (px % 26 === 0 || py === 10 || py === 11) continue;
        const ondas = 0.55 + 0.45 * Math.sin(x * 0.33 + t * 2.1 + Math.sin(y * 0.55 + t * 1.4) * 1.6), bor = Math.min(1, px / 6, (X1 - X0 - px) / 6, py / 3, (Y1 - Y0 - py) / 3);
        if (yy >= 21 && yy < 44 && !f_atom(x, yy) && f_bay(x, yy) < ondas * bor) R.pset(x, yy, f_mez(R.pget(x, yy), ondas > 0.8 ? hex('#fff0c8') : cal, ondas > 0.8 ? 0.6 : 0.42)); } } }
  { const G = cam === 'general', cx = G ? 222 : 238, yb = G ? 25 : 26, sw = Math.sin(t * 0.7) * 1.4, bx = Math.round(cx + sw);
    // su sombra en la pared, echada por la lámpara de pie (de abajo a la izquierda): sube a la derecha y se mece al revés
    for (let j = -3; j <= 3; j++) for (let i = -10; i <= 10; i++) { const sx = Math.round(cx + 12 - sw * 2) + i, sy = yb - 4 + j; if (Math.hypot(i / 10, j / 3.5) < 1 && !f_atom(sx, sy) && f_bay(sx, sy) < 0.6) R.pset(sx, sy, f_mez(R.pget(sx, sy), FB.yesoS, 0.5)); }
    for (let y = 4; y < yb - 3; y++) { const xx = Math.round(cx + sw * (y - 4) / (yb - 7)); R.pset(xx, y, y % 2 ? FB.laton : FB.mad1); if (y % 2) R.pset(xx + 1, y, FB.latonL); }
    R.rect(bx - 1, yb - 4, bx + 1, yb - 3, FB.latonL); for (const d of [-9, 0, 9]) R.linea(bx, yb - 3, bx + d, yb, FB.laton);
    const W = [9, 10, 10, 10, 9, 8, 6, 3];
    for (let j = 0; j < W.length; j++) for (let i = -W[j]; i <= W[j]; i++) R.pset(bx + i, yb + j, j === 0 ? FB.laton : f_tono([FB.pantallaS, FB.yesoL, FB.pantallaL], 1.6 - i / W[j] * 0.9 - j * 0.15, bx + i, yb + j));
    for (let i = -9; i <= 9; i += 3) R.pset(bx + i, yb + 2, f_mez(FB.pantallaS, FB.laton, 0.5));
    R.pset(bx, yb + 8, FB.laton); R.pset(bx, yb + 9, FB.latonL); R.linea(bx - 5, yb + 2, bx - 6, yb + 4, hex('#fff8e8')); R.pset(bx - 4, yb + 2, hex('#fff8e8')); }
  { const G = cam === 'general', [lx, ly] = G ? [97, 62] : [26, 27], a = t * 3.1, mx = Math.round(lx + Math.cos(a) * 9 + Math.sin(t * 7) * 1.2), my = Math.round(ly + Math.sin(a * 1.3) * 3.5), ab = Math.floor(t * 18) % 2;
    R.pset(mx, my, hex('#8a7a5a')); R.pset(mx - 1, my - ab, hex('#d8ccb0')); R.pset(mx + 1, my - ab, hex('#d8ccb0')); }
  if (cam === 'general') {
    f_ventana(R, t, 18, 52, 76, 118);
    f_cortina(R, t, 6, 22, 48, 134, 98, 1); f_cortina(R, t, 72, 88, 48, 134, 98, -1);
    for (let x = 4; x <= 90; x++) { const v = 48 + (Math.sin((x - 4) / 86 * Math.PI * 5) > 0 ? 6 : 4); for (let y = 46; y <= v; y++) R.pset(x, y, y === 46 ? FB.cortinaL : y === v ? FB.cortinaS : FB.cortina); }
    R.linea(2, 45, 92, 45, FB.laton);
    f_maceta(R, 48, 121, t);
    f_lampara(R, 96, 155, 68, 1);
    f_reloj(R, t, 232, 54, 1);
    f_mesaMaquina(R, t, 218, 262, 128, 156);
    f_gato(R, 54, 154, t);
    q_vapor(R, t, 180, 121);
    // la luz de la lámpara que tiembla un poco y las motas de polvo en su luz
    if (Math.sin(t * 13) > 0.92) for (let x = 86; x <= 108; x++) R.pset(x, 84, FB.pantallaL);
    for (let k = 0; k < 10; k++) { const x = Math.round(96 + (h(k, 1, 241) - 0.5) * 40 + Math.sin(t * 0.4 + k) * 4), y = Math.round(90 + ((h(k, 2, 241) * 50 + t * 2) % 50)); if (Math.sin(t + k * 2) > -0.3) R.pset(x, y, FB.pantallaL); }
    if (sueno > 0) f_nubeSueno(R, t, 166, 64, 108, 52, sueno, o.cabeza ?? [134, 118]);
  } else {
    // la ventana del atardecer con sus cortinas y la galería, el gato junto al radiador y el vapor del té
    f_ventana(R, t, 150, 58, 206, 118);
    f_cortina(R, t, 138, 154, 54, 140, 104, 1); f_cortina(R, t, 202, 218, 54, 140, 104, -1);
    for (let x = 136; x <= 220; x++) { const v = 54 + (Math.sin((x - 136) / 84 * Math.PI * 5) > 0 ? 6 : 4); for (let y = 52; y <= v; y++) R.pset(x, y, y === 52 ? FB.cortinaL : y === v ? FB.cortinaS : FB.cortina); }
    R.linea(134, 51, 222, 51, FB.laton);
    f_maceta(R, 192, 121, t);
    f_gato(R, 212, 164, t);
    q_vapor(R, t, 130, 118);
    f_lampara(R, 24, 166, 34, 1.3);
    f_mesaMaquina(R, t, 284, 330, 130, 166);
    for (let k = 0; k < 10; k++) { const x = Math.round(26 + (h(k, 1, 242) - 0.5) * 44 + Math.sin(t * 0.4 + k) * 4), y = Math.round(58 + ((h(k, 2, 242) * 60 + t * 2) % 60)); if (Math.sin(t + k * 2) > -0.3) R.pset(x, y, FB.pantallaL); }
    if (Math.sin(t * 13) > 0.92) for (let x = 14; x <= 40; x++) R.pset(x, 52, FB.pantallaL);
    if (sueno > 0) f_nubeSueno(R, t, 172, 58, 150, 70, sueno, o.cabeza ?? [82, 110]);
  }
}
// LA NUBE DE SUEÑO: una nube lila con el borde dorado que crece con u (0–1), con el mapa del Caribe dentro (Florida,
// Cuba, las Bahamas) y Bimini que se enciende desde u 0,6; las burbujitas suben desde la cabeza
const F_FLORIDA = [[0, 0.06], [0.3, 0.05], [0.36, 0.1], [0.41, 0.16], [0.45, 0.3], [0.47, 0.46], [0.44, 0.58], [0.39, 0.62], [0.34, 0.52], [0.31, 0.38], [0.25, 0.25], [0.16, 0.18], [0, 0.2]];

const F_CUBA = [[0.16, 0.8], [0.34, 0.75], [0.52, 0.79], [0.7, 0.85], [0.9, 0.91], [0.88, 0.97], [0.62, 0.94], [0.4, 0.88], [0.2, 0.86]];

const F_BAHAMAS = [[0.56, 0.3, 0.06, 0.02], [0.72, 0.3, 0.025, 0.07], [0.6, 0.62, 0.03, 0.07], [0.8, 0.53, 0.015, 0.07], [0.71, 0.6, 0.012, 0.05], [0.86, 0.72, 0.015, 0.05], [0.66, 0.44, 0.02, 0.015]];

const F_BIMINI = [0.52, 0.45];

function f_nubeSueno(R, t, cx, cy, w, hh, u, cabeza) {
  const e = 1 - (1 - Math.min(1, u * 1.6)) ** 3, W = w * e / 2, H = hh * e / 2; if (W < 2) return;
  const bord = (x, y) => { const a = Math.atan2((y - cy) / H, (x - cx) / W); return 1 + 0.09 * Math.sin(a * 9 + t * 0.6) + 0.04 * Math.sin(a * 17 - t); };
  // las burbujitas desde la cabeza
  const [hx, hy] = cabeza;
  for (let k = 0; k < 3; k++) { const v = (k + 1) / 4, bx = Math.round(hx + (cx - W * 0.7 - hx) * v), by = Math.round(hy + (cy + H * 0.6 - hy) * v + Math.sin(t * 2 + k) * 1.5), r = 1 + k; if (e > v * 0.8) { R.disco(bx, by, r + 1, FB.sueno2); R.disco(bx, by, r, FB.sueno0); R.pset(bx - 1, by - 1, FB.blanco); } }
  // el cuerpo de la nube: borde morado y dorado, interior claro
  for (let y = Math.round(cy - H * 1.2); y <= Math.round(cy + H * 1.2); y++) for (let x = Math.round(cx - W * 1.2); x <= Math.round(cx + W * 1.2); x++) {
    if (f_atom(x, y) || y < 21) continue;
    const d = Math.hypot((x - cx) / W, (y - cy) / H) / bord(x, y); if (d > 1) continue;
    let c = d > 0.95 ? FB.sueno3 : d > 0.9 ? (Math.sin(Math.atan2(y - cy, x - cx) * 24 + t * 3) > 0.3 ? FB.suenoOro : FB.sueno2) : d > 0.82 ? FB.sueno1 : FB.sueno0;
    if (d < 0.82 && y < cy - H * 0.5 && f_bay(x, y) < 0.3) c = FB.blanco;
    R.pset(x, y, c);
  }
  if (u < 0.3) return;
  // el mapa del Caribe dentro, con un borde de pergamino, que aparece de u 0,3 a 0,5
  const a = Math.min(1, (u - 0.3) / 0.2), mx0 = cx - W * 0.66, my0 = cy - H * 0.62, mw = W * 1.32, mh = H * 1.24;
  const M = (p) => [mx0 + p[0] * mw, my0 + p[1] * mh];
  for (let y = Math.round(my0); y <= Math.round(my0 + mh); y++) for (let x = Math.round(mx0); x <= Math.round(mx0 + mw); x++) {
    const ex = (x - mx0) / mw, ey = (y - my0) / mh; const borde = Math.min(ex, ey, 1 - ex, 1 - ey); if (borde < 0) continue;
    let c = borde < 0.03 ? FB.mapaTierraS : (Math.sin(x * 0.6 + y * 0.3 + t * 2) > 0.85 ? FB.mapaMarS : FB.mapaMar);
    R.pset(x, y, f_mez(R.pget(x, y), c, a * (borde < 0.08 ? 0.7 : 0.9)));
  }
  for (const pol of [F_FLORIDA, F_CUBA]) R.poligono(pol.map(M), (x, y) => f_mez(R.pget(x, y), h(x, y, 251) > 0.8 ? FB.mapaTierraS : FB.mapaTierra, a));
  for (let k = 0; k < 6; k++) { const [x, y] = M([0.37 - k * 0.022, 0.64 + k * 0.012]); R.pset(Math.round(x), Math.round(y), f_mez(R.pget(Math.round(x), Math.round(y)), FB.mapaTierra, a)); }
  for (const [bx, by, rx, ry] of F_BAHAMAS) { const [x, y] = M([bx, by]); for (let j = -Math.ceil(ry * mh); j <= Math.ceil(ry * mh); j++) for (let i = -Math.ceil(rx * mw); i <= Math.ceil(rx * mw); i++) if ((i / Math.max(1, rx * mw)) ** 2 + (j / Math.max(1, ry * mh)) ** 2 <= 1) R.pset(Math.round(x + i), Math.round(y + j), f_mez(R.pget(Math.round(x + i), Math.round(y + j)), FB.mapaTierra, a)); }
  // la isla de Bimini se enciende: punto dorado que late y anillos que se abren
  const [bx, by] = M(F_BIMINI).map(Math.round);
  if (u >= 0.6) { const b = Math.min(1, (u - 0.6) / 0.15), lat = Math.sin(t * 5) > 0 ? 1 : 0;
    for (let k = 0; k < 2; k++) { const r = ((t * 0.8 + k * 0.5) % 1) * 8 * b + 2; for (let an = 0; an < 6.28; an += 0.3) R.pset(Math.round(bx + Math.cos(an) * r), Math.round(by + Math.sin(an) * r * 0.8), f_mez(R.pget(Math.round(bx + Math.cos(an) * r), Math.round(by + Math.sin(an) * r * 0.8)), FB.suenoOro, 0.8 * (1 - r / 11))); }
    R.disco(bx, by, 1 + lat, FB.suenoOro); R.pset(bx, by, FB.blanco); R.pset(bx - 3, by, FB.oroL ?? FB.blanco); R.pset(bx + 3, by, FB.oroL ?? FB.blanco); R.pset(bx, by - 3, FB.oroL ?? FB.blanco); R.pset(bx, by + 3, FB.oroL ?? FB.blanco); }
  else R.pset(bx, by, f_mez(R.pget(bx, by), FB.mapaTierra, a));
}

// la manta de cuadros escoceses sobre LAS PIERNAS de Cayce tumbado (por delante de él): de las caderas a los pies, cae
// por el canto del asiento con sus pliegues y los flecos que se mecen; sube y baja con la respiración; el pecho y la
// cabeza quedan fuera. 'general': x 148–163 (arriba en y ≈ 118, abajo en y 139); 'cerca': x 86–102 (y 114–134)
function f_manta(R, t, cam) {
  const g = cam === 'general', x0 = g ? 148 : 86, x1 = g ? 163 : 102, y0 = g ? 118 : 114, ya = g ? 128 : 124, bot0 = g ? 139 : 134, pies = g ? 156 : 94;
  const up = Math.sin(t * 1.6) > 0.3 ? 1 : 0, ROJO = [hex('#6a1a1e'), hex('#9a2a2a'), hex('#b8403a')], VERDE = [hex('#1e2a24'), hex('#2a4a3a'), hex('#3a6a4a')];
  for (let x = x0; x <= x1; x++) { const u = (x - x0) / (x1 - x0);
    // el borde de arriba: sobre las piernas (con la rodilla) y, pasados los pies, cae hacia el brazo del diván
    const top = Math.round(y0 - (x < pies ? up : 0) + Math.sin(u * Math.PI * 1.6) * -1.2 + (x > pies ? (x - pies) * 0.9 : 0)), bot = bot0 + Math.round(Math.sin(u * 6 + 1) * 1.2);
    for (let y = top; y <= bot; y++) {
      // los cuadros: rojo con bandas verdes, cruces más oscuras y el hilo amarillo; los pliegues de la caída, en sombra
      const cx = ((x - x0) + (y > ya ? 0 : 1) + 24) % 8, cy = (y - top + 24) % 8, pl = y > ya ? Math.sin((x - x0) * 0.9) : 0;
      let k = 1 + (y === top ? 1 : 0) - (y > ya + 1 ? 0.6 : 0) + pl * 0.5 - (x === x0 || x === x1 ? 0.7 : 0) + (y > top && y < ya && x < pies && (x - x0) % 6 === 3 ? -0.5 : 0);
      let c = f_tono(ROJO, k, x, y); if (cx < 2 || cy < 2) c = f_tono(VERDE, k, x, y); if (cx < 2 && cy < 2) c = VERDE[0]; if (cx === 4 || cy === 4) c = (cx === 4 && cy === 4) ? hex('#f4e090') : hex('#d8b850');
      R.pset(x, y, c); }
    // el canto de arriba con la luz de la lámpara y la sombra que deja en el diván
    R.pset(x, top, f_mez(R.pget(x, top), FB.blanco, 0.3)); R.pset(x, bot + 1, f_mez(R.pget(x, bot + 1), FB.k, 0.3));
    // los flecos que cuelgan y se mecen un poco
    if ((x - x0) % 2 === 0) { const a = Math.sin(t * 0.8 + x) > 0.6 ? 1 : 0; R.linea(x, bot + 1, x + a, bot + 3, hex('#c8b070')); R.pset(x + a, bot + 3, hex('#a89050')); } }
}
// las piezas comunes del Triángulo: tramado de Bayer 4×4, capas fijas en búfer, mezcla de un píxel hacia un color
const G_BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

const g_b4 = (x, y) => (G_BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16;

const g_capas = new Map();

// un fondo fijo: se pinta una vez en su búfer (R.nuevo) y se copia en cada fotograma
function g_capa(R, clave, dibuja) {
  let b = g_capas.get(clave);
  if (!b) { b = R.nuevo(); const prev = R.usar(b); dibuja(); R.usar(prev); g_capas.set(clave, b); }
  return b;
}

// lleva el píxel (x, y) hacia el color c con fuerza a (0–1), respetando el recorte
function g_tinta(R, x, y, c, a) { x |= 0; y |= 0; if (x < 0 || x > 319 || y < 0 || y > 179 || a <= 0) return; R.pset(x, y, u_mezcla(R.pget(x, y), c, Math.min(1, a))); }

// un color de la rampa P según v (0 … P.length − 1), tramado
const g_rampa = (P, v, x, y) => P[Math.max(0, Math.min(P.length - 1, Math.floor(v + g_b4(x, y))))];

const G = pal({
  // la noche: el cielo, el mar, las islas, la luna, los faros
  luna: '#f4f2e2', lunaS: '#d6d2bc', lunaC: '#bcb8a2', halo: '#3a5088', plata: '#e4ecff', plataS: '#9ab4e4', isla: '#08101f', islaL: '#1c2c50',
  faro: '#d8dce6', faroS: '#7a8098', faroR: '#9a3232', faroRS: '#5a1e24', lampara: '#fff6c8', haz: '#fff0b0', calido: '#ffb24a', calidoL: '#ffe08a',
  rojo: '#ff4a3a', verde: '#4af08a', casco: '#141a2c', cascoL: '#3e4c6c', cascoR: '#4a1c26', puente: '#6a7088', puenteL: '#a0a6be', ventana: '#ffd27a',
  madera: '#5a3c24', maderaL: '#8a6440', maderaS: '#2e1e14', regala: '#a8885a', pintura: '#1e3a46', pinturaL: '#4a6c78', pinturaS: '#10222c', espuma: '#c8dcf4',
  // el abismo: piedra sumergida, arena, algas, coral y el cristal
  piedra: '#86a6b0', piedraM: '#628494', piedraS: '#40607a', piedraK: '#283e56', alga: '#3e8a62', algaS: '#24584a', algaL: '#7ac07a',
  arena: '#7a9aa2', arenaL: '#a4c2c4', arenaS: '#56788a', coral: '#c8606a', abanico: '#9a5a92', estrella: '#d8784a', cristal: '#a8f4fc', cristalM: '#5ad0e8',
  cristalS: '#2a8ab8', cristalK: '#123c62', cristalB: '#ffffff', brillo: '#7af0ff', oroS: '#e8c870', oroSL: '#fff0b8', brumaS: '#5ab8c8',
});

const G_CIELO = ['#04071a', '#060a1f', '#080e25', '#0b132d', '#0f1936', '#131f40', '#18264b', '#1e2f57', '#263a63'].map(hex);

const G_MAR = ['#040b1c', '#061128', '#091733', '#0c1e3e', '#102649', '#152e55', '#1b3761', '#24436e'].map(hex);

const G_AGUA = ['#2a7aa2', '#226e98', '#1a608a', '#14527c', '#0f446c', '#0b375c', '#082b4c', '#06213e', '#051a33'].map(hex);

const G_ARENA = ['#3e5e74', '#4c6c80', '#5a7a8c', '#6a8a98', '#7e9ca6', '#94b2b8'].map(hex);

const G_PIEDRA = ['#1e3048', '#2a4058', '#38526a', '#4a667c', '#5e7a8e', '#7894a2', '#94aeb8'].map(hex);

// lun = [x, y, r] la luna; hor el horizonte
function g_cieloNoche(R, hor, lun) {
  const [lx, ly, lr] = lun;
  for (let y = 0; y < hor; y++) for (let x = 0; x < 320; x++) {
    let v = Math.pow(y / hor, 1.25) * (G_CIELO.length - 1.2) + (h(x >> 3, y >> 2, 5) - 0.5) * 0.5;
    // la Vía Láctea: una banda tenue en diagonal (lejos de la barra del año y de la zona de Atom)
    const dv = Math.abs(y - (34 + x * 0.16)) / 13; if (dv < 1 && x < 268) v += (1 - dv) * (0.55 + h(x >> 1, y >> 1, 6) * 0.6);
    // el halo de la luna
    const dl = Math.hypot(x - lx, y - ly) / (lr * 3.2); if (dl < 1) v += (1 - dl) * (1 - dl) * 2.4;
    R.pset(x, y, g_rampa(G_CIELO, v, x, y));
  }
  // el polvo de la Vía Láctea y las estrellas fijas (apagadas junto a la barra del año y en la zona de Atom)
  for (let k = 0; k < 420; k++) {
    const x = Math.floor(h(k, 1, 21) * 320), y = Math.floor(h(k, 2, 21) * (hor - 4)), b = h(k, 3, 21);
    const calma = (x >= 18 && x <= 172 && y <= 21) || (x >= 274 && y <= 48), enVia = Math.abs(y - (34 + x * 0.16)) < 12 && x < 268;
    if (!enVia && k > 200) continue;
    if (Math.hypot(x - lx, y - ly) < lr * 2.2) continue;
    const c = calma ? hex('#2a3a64') : b > 0.93 ? hex('#ffffff') : b > 0.7 ? hex('#c8d4f0') : b > 0.4 ? hex('#7a8ab8') : hex('#3e4e80');
    R.pset(x, y, c);
    if (!calma && b > 0.975) { R.pset(x - 1, y, hex('#5a6aa0')); R.pset(x + 1, y, hex('#5a6aa0')); R.pset(x, y - 1, hex('#5a6aa0')); R.pset(x, y + 1, hex('#5a6aa0')); }
  }
  g_luna(R, lun);
}

// la luna llena: el disco, el lado en sombra abajo a la izquierda, los mares y los cráteres (se repinta en cada
// fotograma por encima de las nubes altas, que pasan por detrás)
function g_luna(R, lun) {
  const [lx, ly, lr] = lun;
  R.disco(lx, ly, lr, (x, y) => { const s = (x - lx) * 0.5 + (y - ly) * 0.6; return s < -lr * 0.55 ? G.lunaS : G.luna; });
  for (const [dx, dy, r] of [[-2, -2, 3.4], [3, 2, 1.4], [-3, 4, 1.1], [1, -5, 0.9]]) R.disco(lx + dx * lr / 9, ly + dy * lr / 9, r * lr / 9, G.lunaC);
  for (let a = 0; a < 6.28; a += 0.05) { const x = Math.round(lx + Math.cos(a) * lr), y = Math.round(ly + Math.sin(a) * lr); if (Math.cos(a - 2.4) > 0.3) R.pset(x, y, G.lunaC); }
  R.pset(lx + 2, ly - lr + 2, hex('#ffffff')); R.pset(lx + 3, ly - lr + 2, hex('#ffffff'));
}

// las estrellas que titilan y la estrella fugaz (cada ~11 s), por fotograma
function g_titilar(R, t, hor) {
  for (let k = 0; k < 40; k++) {
    const x = Math.floor(h(k, 1, 21) * 320), y = Math.floor(h(k, 2, 21) * (hor - 4));
    if ((x >= 18 && x <= 172 && y <= 21) || (x >= 274 && y <= 48) || h(k, 3, 21) < 0.55) continue;
    const u = Math.sin(t * (1.3 + h(k, 4, 21) * 2.2) + k * 2.1);
    if (u > 0.75) { R.pset(x, y, hex('#ffffff')); if (u > 0.93) { R.pset(x - 1, y, hex('#8a9ad0')); R.pset(x + 1, y, hex('#8a9ad0')); R.pset(x, y - 1, hex('#8a9ad0')); R.pset(x, y + 1, hex('#8a9ad0')); } }
    else if (u < -0.6) R.pset(x, y, hex('#3e4e80'));
  }
  const ff = (t + 4) % 11; if (ff < 0.9) { const u = ff / 0.9, x0 = 60 + Math.floor(h(Math.floor((t + 4) / 11), 1, 22) * 140), y0 = 28;
    for (let i = 0; i < 16; i++) { const x = x0 + u * 70 - i * 2, y = y0 + (u * 70 - i * 2) * 0.35; if (x > x0 - 1) g_tinta(R, x, y, hex('#ffffff'), (1 - i / 16) * (1 - u * 0.6)); } }
}

// una nube de noche (centro x, y de la base, ancho w, semilla k): bultos elípticos y cuatro tonos, la luz de la luna
// por arriba (c[3] el borde de arriba, c[0] el de abajo); a = 1 opaca, < 1 se mezcla con el cielo
function g_nube(R, cx, cy, w, k, c, a = 1) {
  const n = 3 + Math.min(4, Math.floor(w / 14)), B = [];
  for (let i = 0; i < n; i++) { const u = i / (n - 1), m = 1 - Math.abs(u - 0.5) * 2; B.push([cx + (u - 0.5) * w * 0.8 + (h(k, i, 81) - 0.5) * 5, cy - 1 - m * (2 + h(k, i, 82) * 3), w * (0.12 + h(k, i, 83) * 0.08), 1.6 + m * 2.6 + h(k, i, 84) * 1.4]); }
  const den = (x, y) => { if (y > cy + 1) return false; for (const [bx, by, rx, ry] of B) { const p = (x - bx) / rx, q = (y - by) / ry; if (p * p + q * q < 1) return true; } return false; };
  const x0 = Math.floor(cx - w * 0.6), x1 = Math.ceil(cx + w * 0.6);
  for (let y = Math.floor(cy - 11); y <= cy + 1; y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) if (den(x, y)) {
    const col = !den(x, y - 1) ? c[3] : !den(x, y - 2) ? c[2] : !den(x, y + 1) ? c[0] : c[1];
    if (a >= 1) R.pset(x, y, col); else g_tinta(R, x, y, col, a * (0.7 + g_b4(x, y) * 0.6));
  }
}

const G_NUBE_LEJOS = ['#121a38', '#182244', '#1e2a50', '#2a3862'].map(hex), G_NUBE_MEDIA = ['#141c3a', '#1e2a4e', '#34466e', '#6a7eaa'].map(hex), G_NUBE_CERCA = ['#0c1430', '#18223e', '#2e3c62', '#8a9cc8'].map(hex);

// las tres capas de nubes a tres velocidades (las altas, tenues y lentas; las medias; las bajas sobre el horizonte)
function g_nubesNoche(R, t, hor, lun) {
  for (let k = 0; k < 4; k++) { const x = ((h(k, 1, 31) * 400 + t * 0.7) % 400) - 40; g_nube(R, x, 22 + k * 5, 50 + k * 8, k, G_NUBE_LEJOS, 0.55); }
  if (lun) g_luna(R, lun);
  for (let k = 0; k < 3; k++) { const x = ((h(k, 2, 31) * 420 + t * 1.9) % 420) - 50; g_nube(R, x, 50 + k * 7, 38 + k * 10, k + 10, G_NUBE_MEDIA); }
  for (let k = 0; k < 3; k++) { const x = ((h(k, 3, 31) * 440 + t * 3.4) % 440) - 60; g_nube(R, x, hor - 10 + k * 2, 30 + k * 9, k + 20, G_NUBE_CERCA); }
}

// un avión de línea con sus luces de posición (roja, verde), el destello blanco doble y el faro rojo de la panza
function g_avion(R, t, y0, vel = 8) {
  const x = 340 - ((t * vel + 70) % 420), y = Math.round(y0 + Math.sin(t * 0.3) * 1);
  if (x < -12 || x > 330) return;
  const X = Math.round(x), sil = hex('#1a2038');
  R.rect(X - 5, y, X + 5, y, sil); R.rect(X - 6, y, X - 6, y, sil); R.rect(X + 4, y - 2, X + 5, y - 1, sil); R.rect(X - 1, y - 1, X + 1, y + 2, sil);
  R.pset(X - 3, y - 1, hex('#2e3656'));
  R.pset(X - 1, y + 2, G.rojo); R.pset(X + 1, y - 1, G.verde);
  const f = (t * 1.1) % 1; if (f < 0.06 || (f > 0.12 && f < 0.17)) { R.pset(X + 5, y - 2, hex('#ffffff')); g_tinta(R, X + 6, y - 2, hex('#ffffff'), 0.5); g_tinta(R, X + 5, y - 3, hex('#ffffff'), 0.5); }
  if ((t * 0.8) % 1 < 0.5) R.pset(X, y + 1, G.rojo);
}

// un faro (x, yb la base, escala s; k la semilla del giro): la torre blanca con la franja roja, la luz de luna por la
// derecha, la galería con su barandilla, la linterna encendida y la cúpula; devuelve la linterna [x, y]
function g_faro(R, x, yb, s, t, k) {
  const alto = Math.round(22 * s), wb = 3.2 * s, wt = 2.1 * s, top = yb - alto;
  for (let y = top; y <= yb; y++) {
    const u = (y - top) / alto, w = wt + (wb - wt) * u, banda = Math.floor(u * 4) % 2 === 1;
    for (let x2 = Math.round(x - w); x2 <= Math.round(x + w); x2++) {
      const l = (x2 - x) / w; let c = banda ? (l > 0.2 ? G.faroR : G.faroRS) : (l > 0.2 ? G.faro : G.faroS);
      if (l < -0.6) c = banda ? hex('#3a141a') : hex('#4a5068');
      R.pset(x2, y, c);
    }
  }
  // la puerta y dos ventanucos
  if (s > 0.9) { R.rect(Math.round(x - s), yb - Math.round(3 * s), Math.round(x + s * 0.4), yb, hex('#2a2030')); R.pset(Math.round(x + s * 0.5), Math.round(top + alto * 0.45), G.ventana); }
  // la galería, la linterna, la cúpula y el pararrayos
  const g = Math.round(wt + 1.5 * s), lh = Math.max(2, Math.round(3 * s));
  R.rect(Math.round(x - g), top - 1, Math.round(x + g), top, hex('#2a2e40')); R.rect(Math.round(x - g), top - 1, Math.round(x + g), top - 1, G.faroS);
  const lw = Math.max(1, Math.round(wt * 0.8)), ly = top - 1 - lh;
  R.rect(Math.round(x - lw), ly, Math.round(x + lw), top - 2, G.lampara);
  R.rect(Math.round(x - lw), ly - Math.max(1, Math.round(s)), Math.round(x + lw), ly - 1, hex('#2a2e40')); R.pset(Math.round(x), ly - Math.max(1, Math.round(s)) - 1, hex('#2a2e40'));
  if (s > 1.4) { for (let xx = Math.round(x - lw); xx <= Math.round(x + lw); xx += 2) R.linea(xx, ly, xx, top - 2, hex('#c8b070')); R.rect(Math.round(x - g), top - 3, Math.round(x - g), top - 1, hex('#2a2e40')); R.rect(Math.round(x + g), top - 3, Math.round(x + g), top - 1, hex('#2a2e40')); R.linea(Math.round(x - g), top - 3, Math.round(x + g), top - 3, hex('#4a4e60')); }
  return [Math.round(x), ly + Math.round(lh / 2)];
}

// el haz del faro (desde la linterna [lx, ly], largo L, semilla k, velocidad del giro w): una cuña de luz tramada que
// barre el cielo a un lado y otro y, al apuntar hacia nosotros, el destello; y el reflejo en el agua (hasta y suelo)
function g_haz(R, lx, ly, t, k, L, w = 0.8, agua = 0) {
  const ph = t * w + k * 2.1, cx = Math.cos(ph), sx = Math.sin(ph), dir = Math.sign(cx) || 1, largo = Math.abs(cx) * L;
  for (let i = 2; i < largo; i++) {
    const u = i / L, hw = 0.6 + u * 7 * (0.4 + Math.abs(sx) * 0.6), a = 0.34 * (1 - i / largo) * (0.5 + 0.5 * Math.abs(cx));
    const yc = ly + sx * u * 3;
    for (let j = -Math.ceil(hw); j <= Math.ceil(hw); j++) { const f = 1 - Math.abs(j) / (hw + 0.5); if (f <= 0) continue; const xx = lx + dir * i, yy = Math.round(yc + j);
      if ((xx >= 274 && yy <= 48) || (xx >= 18 && xx <= 172 && yy <= 21)) continue;
      g_tinta(R, xx, yy, G.haz, a * f * (0.6 + g_b4(xx, yy) * 0.8)); }
  }
  // el destello: cuando el haz mira hacia la cámara
  const fl = Math.max(0, sx) ** 6, r = 2 + fl * 9 + 1;
  for (let j = -Math.ceil(r); j <= Math.ceil(r); j++) for (let i = -Math.ceil(r); i <= Math.ceil(r); i++) { const d = Math.hypot(i, j) / r; if (d < 1) g_tinta(R, lx + i, ly + j, G.haz, (1 - d) * (1 - d) * (0.5 + fl * 0.5)); }
  if (fl > 0.4) { const n = Math.round(4 + fl * 10); for (let i = -n; i <= n; i++) { g_tinta(R, lx + i, ly, hex('#ffffff'), (1 - Math.abs(i) / n) * 0.8); } for (let j = -3; j <= 3; j++) g_tinta(R, lx, ly + j, hex('#ffffff'), (1 - Math.abs(j) / 4) * 0.7); }
  // el reflejo: una estela vertical de rayitas cálidas que tiemblan
  if (agua) for (let y = agua; y < agua + 10 + fl * 16; y++) { if (h(y, Math.floor(t * 6), k) < 0.45) continue; const ww = 1 + Math.floor((y - agua) / 6); for (let i = -ww; i <= ww; i++) g_tinta(R, lx + i + Math.round(Math.sin(y * 1.3 + t * 3) * 1), y, G.calidoL, (0.25 + fl * 0.5) * (1 - (y - agua) / (12 + fl * 16))); }
}

// el mar de noche (de y hor a y 179; lunaX el reguero de luna): oleaje tramado con mar de fondo que avanza, crestas en
// rayitas que se encienden y se apagan, más largas y más espaciadas cerca, y el reguero de plata bajo la luna
function g_marNoche(R, t, hor, lunaX, yIni = hor) {
  const B = R.buf;
  for (let y = yIni; y < 180; y++) {
    const z = (y - hor + 1) / (180 - hor), len = 2 + z * 13, vel = 1.5 + z * 6, fase = h(y, 3, 7) * 200;
    const thr = 0.7 + z * 0.08, gw = 3 + z * 44 + Math.sin(t * 0.8 + y * 0.3) * z * 4, mar = Math.sin(Math.pow(y - hor + 1, 0.72) * 2.4 - t * 1.6);
    const base = 5.2 - z * 4.2 + mar * 0.45 * (0.3 + z), de = Math.sin(t * 1.1 + y * 0.5) * z * 3;
    for (let x = 0; x < 320; x++) {
      const sx = x + fase + t * vel * ((y & 1) ? 0.35 : -0.25) + de, cell = Math.floor(sx / len), fr = sx / len - cell;
      const n = h(cell, y, 11) + Math.sin(t * 2.2 + h(cell, y, 13) * 6.28) * 0.12;
      const cresta = n > thr && fr > 0.12 && fr < 0.88;
      let v = base + (h(x >> 2, y, 12) - 0.5) * 0.4;
      if (cresta) v += 1.4 + z * 0.8; else if (h(Math.floor((x + fase + de) / len), y - 1, 11) > thr + 0.05) v -= 0.6;
      const dl = Math.abs(x - lunaX - Math.sin(y * 0.7 + t * 1.3) * z * 3) / gw;
      let c;
      if (dl < 1) { const g = 1 - dl; if (cresta && g > 0.15) c = g > 0.55 && n > thr + 0.1 ? G.plata : G.plataS; else v += g * g * 1.6; }
      B[y * 320 + x] = c ?? g_rampa(G_MAR, v, x, y);
    }
  }
}

// un carguero que pasa (x la popa, yb la línea de flotación, proa a la derecha): el casco con la franja roja, los
// contenedores apilados de colores apagados con la luz de luna por arriba, el puente con las ventanas encendidas, la
// chimenea con su humo, el mástil de proa, las luces de navegación (verde a estribor, que es el lado que vemos), la
// estela y los reflejos de las ventanas
function g_carguero(R, x, yb, t, s = 1) {
  const X = Math.round(x), L = Math.round(58 * s), hc = Math.round(5 * s);
  // la estela y la ola de proa
  for (let i = 0; i < 26 * s; i++) { if (h(i, Math.floor(t * 4), 41) < 0.5) continue; g_tinta(R, X - i, yb + (i & 1), G.espuma, 0.5 * (1 - i / (26 * s))); }
  for (let i = 0; i < 4; i++) g_tinta(R, X + L + 1 + i, yb - (i < 2 ? 1 : 0) + (i > 2 ? 1 : 0), G.espuma, 0.7 - i * 0.12);
  for (let i = 0; i <= L; i++) {
    const proa = i > L - 8 * s ? (i - (L - 8 * s)) / (8 * s) : 0, topY = yb - hc - Math.round(proa * 2 * s), botY = yb - Math.round(proa * proa * 3 * s);
    for (let y = topY; y <= botY; y++) R.pset(X + i, y, y === topY ? G.cascoL : y >= yb - 1 ? G.cascoR : G.casco);
  }
  // los contenedores: tres alturas, cada uno con su color y el canto de arriba con la luz de la luna
  const CONT = ['#5a2a26', '#24405a', '#2e4a32', '#6a4a24', '#4a2a4a', '#3a3a46'].map(hex);
  const cw = Math.max(3, Math.round(5 * s)), ch = Math.max(2, Math.round(2.5 * s));
  for (let i = Math.round(16 * s); i + cw <= L - 9 * s; i += cw + 1) {
    const pila = 1 + Math.floor(h(i, 1, 43) * 3);
    for (let p = 0; p < pila; p++) { const y1 = yb - hc - 1 - p * (ch + 1), y0 = y1 - ch + 1, c = CONT[Math.floor(h(i, p, 44) * CONT.length)];
      R.rect(X + i, y0, X + i + cw - 1, y1, c); R.rect(X + i, y0, X + i + cw - 1, y0, u_mezcla(c, hex('#a8b8d8'), 0.45)); R.pset(X + i + cw - 1, y1, u_mezcla(c, hex('#000000'), 0.4)); }
  }
  // el puente a popa, la chimenea y su humo
  const px0 = X + Math.round(4 * s), px1 = X + Math.round(13 * s), py0 = yb - hc - Math.round(11 * s);
  R.rect(px0, py0, px1, yb - hc - 1, G.puente); R.rect(px0, py0, px1, py0, G.puenteL); R.rect(px1, py0, px1, yb - hc - 1, G.puenteL);
  for (let f = 0; f < 3; f++) for (let i = px0 + 1; i < px1; i += 2) { const on = h(i, f, 45) > 0.3 && !(f === 1 && i === px0 + 3 && (t % 7) < 3); R.pset(i, py0 + 2 + f * Math.round(3 * s), on ? G.ventana : hex('#2a3048')); }
  R.rect(px0 - 1, py0 + 1, px0 - 1, py0 + 1, hex('#2a3048'));
  const ch0 = X + Math.round(6 * s); R.rect(ch0, py0 - Math.round(5 * s), ch0 + Math.round(3 * s), py0 - 1, hex('#262a38')); R.rect(ch0, py0 - Math.round(4 * s), ch0 + Math.round(3 * s), py0 - Math.round(3 * s), G.faroRS);
  for (let k = 0; k < 4; k++) { const u = ((t * 0.25 + k / 4) % 1), r = 1 + u * 3 * s; const cx = ch0 + 1 - u * 16 * s, cy = py0 - 6 * s - u * 6 * s;
    for (let j = -Math.ceil(r); j <= r; j++) for (let i = -Math.ceil(r); i <= r; i++) if (i * i + j * j <= r * r) g_tinta(R, cx + i, cy + j, hex('#4a5476'), 0.5 * (1 - u)); }
  // el mástil de proa con su luz blanca, la verde de estribor, la blanca del puente y la de popa
  const mx = X + L - Math.round(6 * s); R.linea(mx, yb - hc - Math.round(9 * s), mx, yb - hc - 1, hex('#3a4058'));
  R.pset(mx, yb - hc - Math.round(9 * s) - 1, hex('#ffffff')); g_tinta(R, mx - 1, yb - hc - Math.round(9 * s) - 1, hex('#ffffff'), 0.4); g_tinta(R, mx + 1, yb - hc - Math.round(9 * s) - 1, hex('#ffffff'), 0.4);
  R.pset(px1 + 1, py0 + 3, G.verde); R.pset(px0 + 2, py0 - 2, hex('#ffffff')); R.pset(X, yb - hc, hex('#ffffff'));
  // los reflejos de las ventanas y de las luces en el agua
  for (let y = yb + 1; y < yb + 9; y++) if (h(y, Math.floor(t * 5), 46) > 0.4) { g_tinta(R, px0 + 2 + Math.round(Math.sin(y + t * 3)), y, G.ventana, 0.45 - (y - yb) * 0.04); g_tinta(R, mx, y + 1, hex('#ffffff'), 0.3 - (y - yb) * 0.03); }
}

// una boya de señalización que cabecea, con su luz verde que destella y su reflejo
function g_boya(R, x, y, t) {
  const dy = Math.round(Math.sin(t * 1.6) * 1.2), a = Math.sin(t * 1.6 + 1) * 0.15, Y = y + dy;
  R.poligono([[x - 4, Y], [x + 4, Y], [x + 2 + a * 4, Y - 8], [x - 2 + a * 4, Y - 8]], (xx) => xx > x + 1 ? hex('#2a6a4a') : hex('#163a2c'));
  R.rect(x - 4, Y - 3, x + 4, Y - 2, hex('#c8ccd8')); R.rect(x - 4, Y - 2, x - 2, Y - 2, hex('#6a7088'));
  R.linea(Math.round(x + a * 4), Y - 9, Math.round(x + a * 5), Y - 12, hex('#2a2e40'));
  const on = (t % 2.5) < 0.35, lx = Math.round(x + a * 5), ly = Y - 13;
  R.pset(lx, ly, on ? hex('#c8ffd8') : hex('#2a5a3a'));
  if (on) { for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) { const d = Math.hypot(i, j) / 5; if (d < 1 && d > 0) g_tinta(R, lx + i, ly + j, G.verde, (1 - d) ** 2 * 0.6); } for (let yy = Y + 2; yy < Y + 9; yy += 2) g_tinta(R, lx + ((yy >> 1) & 1), yy, G.verde, 0.4); }
  for (let i = -6; i <= 6; i++) if (h(i, Math.floor(t * 4), 47) > 0.5) g_tinta(R, x + i, Y + 1, G.espuma, 0.5);
}

// el cayo de Florida (izquierda) y la isla de Bermudas (derecha), lejanos, en el horizonte: perfiles bajos con palmeras
// y casitas; las ventanas, en g_islasLuces
function g_islas(R, hor) {
  // el cayo: una franja baja con dos palmeras inclinadas
  for (let x = 0; x <= 82; x++) { const a = Math.round(2 + Math.sin(x * 0.13) * 1.2 + (x < 60 ? 1.5 : (82 - x) / 15)); R.linea(x, hor - a, x, hor, x < 1 || h(x, 1, 51) > 0.85 ? G.islaL : G.isla); R.pset(x, hor - a, G.islaL); }
  for (const [px, alto, inc] of [[14, 9, 0.25], [24, 7, -0.2], [68, 8, 0.3]]) {
    for (let i = 0; i < alto; i++) R.pset(Math.round(px + inc * i), hor - 3 - i, G.isla);
    const cx = Math.round(px + inc * alto), cy = hor - 3 - alto;
    for (const [dx, dy] of [[-3, 1], [-2, 0], [-1, -1], [1, -1], [2, 0], [3, 1], [-4, 2], [4, 2], [0, -1]]) R.pset(cx + dx, cy + dy, G.isla);
  }
  // Bermudas: lomas bajas con casitas blancas (en sombra)
  for (let x = 226; x < 320; x++) { const a = Math.round(3 + Math.sin((x - 226) * 0.07) * 4 + Math.sin(x * 0.31) * 0.8); R.linea(x, hor - a, x, hor, G.isla); if (h(x, 2, 51) > 0.6) R.pset(x, hor - a, G.islaL); }
  for (let k = 0; k < 7; k++) { const x = 236 + Math.floor(h(k, 3, 51) * 76), y = hor - 2 - Math.floor(h(k, 4, 51) * 3); R.rect(x, y - 1, x + 2, y, hex('#2a3658')); }
}

// las luces de las casitas de Bermudas y de los pesqueros del horizonte, que parpadean
function g_islasLuces(R, t, hor) {
  for (let k = 0; k < 7; k++) { const x = 236 + Math.floor(h(k, 3, 51) * 76), y = hor - 2 - Math.floor(h(k, 4, 51) * 3); if (Math.sin(t * 0.7 + k * 3.1) > -0.6) R.pset(x + 1, y, G.ventana); }
  for (let k = 0; k < 4; k++) { const x = 96 + k * 31 + Math.round(Math.sin(t * 0.1 + k) * 3), on = Math.sin(t * (1.2 + k * 0.3) + k) > -0.3; if (x > 140 && x < 160) continue; R.pset(x, hor, on ? hex('#ffe8b0') : hex('#5a5048')); }
}

function g_nocheGeneral(R, t, o) {
  const HOR = 92, LUNA = [226, 30, 8];
  R.copiar(g_capa(R, 'tri-noche-g', () => { g_cieloNoche(R, HOR, LUNA); g_islas(R, HOR); }));
  g_titilar(R, t, HOR);
  g_nubesNoche(R, t, HOR, LUNA);
  g_avion(R, t, 50, 7);
  g_islasLuces(R, t, HOR);
  g_marNoche(R, t, HOR, LUNA[0], HOR + 1);
  // los dos faros lejanos, sobre el cayo y sobre Bermudas
  const f1 = g_faro(R, 44, HOR - 3, 0.55, t, 1), f2 = g_faro(R, 266, HOR - 6, 0.6, t, 2);
  g_haz(R, f1[0], f1[1], t, 1, 70, 0.7, HOR + 1); g_haz(R, f2[0], f2[1], t, 2, 70, 0.85, HOR + 1);
  // el carguero, por detrás del islote
  const bx = o.barcoX ?? (((96 + t * 3) % 440 + 440) % 440 - 70);
  g_carguero(R, bx, 103, t, 0.8);
  // el islote del tercer faro, más cerca: rocas con la luz de la luna por la derecha y la espuma que rompe
  const IX = 112, IY = 117;
  R.poligono([[IX - 26, IY], [IX - 20, IY - 6], [IX - 12, IY - 9], [IX - 4, IY - 13], [IX + 6, IY - 12], [IX + 14, IY - 8], [IX + 22, IY - 4], [IX + 28, IY]], (x, y) => {
    const r = h(x >> 1, y >> 1, 61); return x > IX + 4 + (y - IY) * 0.3 ? (r > 0.5 ? hex('#3a4462') : hex('#2c3450')) : (r > 0.7 ? hex('#1e2440') : hex('#141a30')); });
  for (let k = 0; k < 9; k++) { const x = IX - 22 + k * 6, y = IY - 3 - Math.round(Math.sin(k * 1.2) * 2); R.pset(x, y, hex('#4e5a7c')); }
  for (let i = -28; i <= 28; i++) { const u = Math.sin(t * 2 + i * 0.6); if (u > 0.2) g_tinta(R, IX + i, IY + (u > 0.7 ? 0 : 1), G.espuma, 0.55 * u); }
  const f3 = g_faro(R, IX + 2, IY - 11, 1.0, t, 3);
  g_haz(R, f3[0], f3[1], t, 3, 110, 0.6, IY + 2);
  g_boya(R, 58, 134, t);
  let suelo = 167;
  if (o.barca !== false) { const b = g_barcaFondo(R, t, o); suelo = b.suelo; }
  return { encuadre: 'noche', camara: 'general', suelo, libre: o.barca !== false ? [180, 236] : [20, 300], horizonte: HOR, luna: LUNA, faros: [f1, f2, f3], barco: [Math.round(bx), 103], boya: [58, 134], barca: o.barca !== false ? [158, 252] : null };
}

// la barquita de Atom (general): geometría común del fondo y del costado de delante; dy el cabeceo
const G_BARCA = { x0: 158, x1: 252 };

const g_dyBarca = (t) => Math.round(Math.sin(t * 1.3) * 1.2);

const g_regalaLejos = (u) => 153 - 7 * u * u * u, g_regalaCerca = (u) => 164 - 10 * u * u * u, g_quilla = (u) => 177 - 10 * u ** 4;

// el interior de la barquita (lo que se ve por encima del costado de delante): el costado de enfrente por dentro, con
// sus tablas y cuadernas, la regala con la luz de luna, el banco, la popa (espejo) con el farol encendido en su palo y
// el resplandor cálido que da en la madera
function g_barcaFondo(R, t, o) {
  const dy = g_dyBarca(t), { x0, x1 } = G_BARCA, L = x1 - x0;
  for (let x = x0; x <= x1; x++) {
    const u = (x - x0) / L, yt = Math.round(g_regalaLejos(u)) + dy, yb = Math.round(g_regalaCerca(u)) + dy + 2;
    for (let y = yt; y <= yb; y++) {
      const tabla = (y - yt) % 3 === 0, cuaderna = (x - x0) % 12 === 0 && y > yt + 1;
      R.pset(x, y, y === yt ? G.regala : y === yt + 1 ? G.maderaS : cuaderna ? G.maderaS : tabla ? hex('#3e2a1a') : (h(x >> 1, y, 71) > 0.8 ? G.madera : hex('#4a3220')));
    }
  }
  // la proa: la roda que sube
  const ub = 1, yrb = Math.round(g_regalaLejos(ub)) + dy;
  R.linea(x1, yrb - 3, x1, Math.round(g_quilla(1)) + dy, G.maderaS); R.linea(x1 + 1, yrb - 3, x1 + 1, yrb + 4, G.regala);
  // el banco del centro, que asoma
  const bx = x0 + 52; R.rect(bx, 159 + dy, bx + 14, 160 + dy, G.maderaL); R.rect(bx, 161 + dy, bx + 14, 161 + dy, G.maderaS);
  // el espejo de popa y el palo del farol
  R.rect(x0 - 1, 152 + dy, x0 + 1, 173 + dy, G.maderaS); R.rect(x0 - 1, 152 + dy, x0 + 1, 152 + dy, G.regala);
  const px = x0 + 5; R.linea(px, 131 + dy, px, 155 + dy, hex('#3a2a1c')); R.linea(px + 1, 131 + dy, px + 1, 155 + dy, G.madera);
  // el farol: la tapa, el cristal con la llama que tiembla y el asa
  const fy = 131 + dy, fl = 0.85 + Math.sin(t * 9) * 0.08 + Math.sin(t * 23) * 0.05;
  for (let j = -26; j <= 26; j++) for (let i = -26; i <= 26; i++) { const d = Math.hypot(i, j * 1.1) / 26; if (d < 1) g_tinta(R, px + 2 + i, fy + 4 + j, G.calido, (1 - d) * (1 - d) * 0.3 * fl); }
  R.rect(px - 1, fy, px + 5, fy + 1, hex('#2a2a30')); R.pset(px + 2, fy - 1, hex('#2a2a30')); R.rect(px, fy + 2, px + 4, fy + 7, G.calidoL); R.rect(px, fy + 2, px, fy + 7, hex('#2a2a30')); R.rect(px + 4, fy + 2, px + 4, fy + 7, hex('#2a2a30'));
  R.pset(px + 2, fy + 4 + (Math.sin(t * 11) > 0 ? 0 : 1), hex('#ffffff')); R.rect(px - 1, fy + 8, px + 5, fy + 8, hex('#2a2a30'));
  return { suelo: 167 + dy };
}

// el costado de delante de la barquita (va por delante de los personajes): tablas de tingladillo pintadas de verde
// azulado, la regala de madera con el brillo de la luna, la cinta, el escálamo con el remo que entra en el agua, el
// reflejo oscuro del casco y la espuma que lo lame
function g_barcaDelante(R, t, o) {
  const dy = g_dyBarca(t), { x0, x1 } = G_BARCA, L = x1 - x0, wl = 172 + dy;
  // el remo de popa (por detrás del casco): de su escálamo al agua
  R.linea(x0 + 18, 163 + dy, x0 - 8, wl + 4, G.maderaS); R.linea(x0 + 18, 162 + dy, x0 - 8, wl + 3, G.maderaL);
  R.poligono([[x0 - 6, wl + 2], [x0 - 14, wl + 3], [x0 - 15, wl + 6], [x0 - 7, wl + 6]], G.madera);
  for (let i = -4; i <= 4; i++) if (Math.sin(t * 4 + i) > 0) g_tinta(R, x0 - 10 + i * 2, wl + 4 + (i & 1), G.espuma, 0.6);
  for (let x = x0; x <= x1; x++) {
    const u = (x - x0) / L, yt = Math.round(g_regalaCerca(u)) + dy, yk = Math.min(wl, Math.round(g_quilla(u)) + dy);
    for (let y = yt; y <= yk; y++) {
      const k = y - yt, tingle = (k - 2) % 4 === 0;
      let c = k === 0 ? G.regala : k === 1 ? G.maderaL : k === 2 ? G.maderaS : tingle ? G.pinturaS : (k - 2) % 4 === 1 ? G.pinturaL : G.pintura;
      if (k > 2 && h(x >> 2, y, 72) > 0.93) c = G.pinturaS;
      if (x === x1 || x === x0) c = G.maderaS;
      R.pset(x, y, c);
    }
    // el reflejo del casco en el agua, que se ondula
    for (let y = yk + 1; y < yk + 6; y++) if (((x + y + Math.floor(t * 3)) % 3) !== 0) g_tinta(R, x + Math.round(Math.sin(y * 1.7 + t * 2) * 1), y, hex('#04091a'), 0.5 - (y - yk) * 0.08);
  }
  // el escálamo y los clavos de la cinta
  R.rect(x0 + 17, 160 + dy, x0 + 19, 162 + dy, hex('#8a8a90')); R.pset(x0 + 18, 161 + dy, hex('#2a2a30'));
  for (let x = x0 + 6; x < x1 - 4; x += 9) { const yt = Math.round(g_regalaCerca((x - x0) / L)) + dy; R.pset(x, yt + 1, hex('#c8b890')); }
  // la espuma que lame la línea de flotación y el resplandor del farol en la regala
  for (let x = x0 - 3; x <= x1 + 4; x++) { const v = Math.sin(t * 3 + x * 0.5) + Math.sin(t * 1.7 - x * 0.23); if (v > 0.6) g_tinta(R, x, wl + 1 + (v > 1.3 ? 0 : 1), G.espuma, 0.5 + (v - 0.6) * 0.3); }
  for (let x = x0; x < x0 + 30; x++) { const yt = Math.round(g_regalaCerca((x - x0) / L)) + dy; g_tinta(R, x, yt, G.calidoL, 0.5 * (1 - (x - x0) / 30)); }
}

function g_nocheCerca(R, t, o) {
  const HOR = 100, LUNA = [64, 38, 9];
  R.copiar(g_capa(R, 'tri-noche-c', () => {
    g_cieloNoche(R, HOR, LUNA);
    // Bermudas lejos, a la derecha del faro
    for (let x = 276; x < 320; x++) { const a = Math.round(2 + Math.sin((x - 276) * 0.1) * 2.5); R.linea(x, HOR - a, x, HOR, G.isla); }
  }));
  g_titilar(R, t, HOR);
  g_nubesNoche(R, t * 1.2, HOR, LUNA);
  g_avion(R, t + 20, 58, 6);
  g_marNoche(R, t, HOR, LUNA[0], HOR + 1);
  for (let k = 0; k < 3; k++) { const x = 120 + k * 26, on = Math.sin(t * (1.1 + k * 0.4) + k) > -0.3; R.pset(x, HOR, on ? hex('#ffe8b0') : hex('#5a5048')); }
  g_carguero(R, o.barcoX ?? (((4 + t * 2.4) % 400) - 60), HOR + 3, t, 0.6);
  // el islote del faro grande: rocas por capas, la cara iluminada por la luna (a la izquierda) y la espuma que rompe
  const IX = 236, IY = 110;
  R.poligono([[IX - 44, IY], [IX - 36, IY - 5], [IX - 24, IY - 8], [IX - 12, IY - 14], [IX + 2, IY - 15], [IX + 14, IY - 12], [IX + 30, IY - 7], [IX + 44, IY - 3], [IX + 52, IY]], (x, y) => {
    const r = h(x >> 1, y >> 1, 62), lit = x < IX - 6 + (IY - y) * 0.6; return lit ? (r > 0.55 ? hex('#4a5676') : hex('#36405e')) : (r > 0.7 ? hex('#1e2440') : hex('#121830')); });
  for (let k = 0; k < 16; k++) { const x = IX - 40 + k * 6, y = IY - 2 - Math.round(Math.abs(Math.sin(k * 0.9)) * 6 + (k > 4 && k < 11 ? 5 : 0)); R.pset(x, y, hex('#5a6888')); R.pset(x + 1, y, hex('#2a3250')); }
  for (let i = -46; i <= 54; i++) { const u = Math.sin(t * 2.2 + i * 0.45) + Math.sin(t * 1.3 - i * 0.2) * 0.5; if (u > 0.3) g_tinta(R, IX + i, IY + (u > 1 ? -1 : 0) + (i & 1), G.espuma, Math.min(0.85, 0.5 * u)); }
  // la casita del farero junto a la torre, con su ventana encendida
  R.rect(IX + 10, IY - 20, IX + 24, IY - 13, hex('#8a90a8')); R.rect(IX + 10, IY - 20, IX + 12, IY - 13, hex('#c8ccd8'));
  R.poligono([[IX + 8, IY - 20], [IX + 17, IY - 25], [IX + 26, IY - 20]], hex('#5a2a2a')); R.rect(IX + 18, IY - 18, IX + 20, IY - 16, (t % 9) < 7 ? G.ventana : hex('#2a3048'));
  const f = g_faro(R, IX, IY - 12, 2.0, t, 5);
  g_haz(R, f[0], f[1], t, 5, 170, 0.55, IY + 1);
  // la barca por dentro
  const dy = g_dyBarca(t);
  g_barcaDentro(R, t, dy);
  return { encuadre: 'noche', camara: 'cerca', suelo: 176 + dy, libre: [110, 220], horizonte: HOR, luna: LUNA, faro: f, farol: [214, 140 + dy], banco: [146 + dy, 151 + dy] };
}

// la barca vista desde dentro, mirando a proa: las regalas que convergen en la roda (160, 122), los costados por dentro
// con sus tablas, el fondo de tablas que se juntan hacia proa, el banco, el farol (con su resplandor cálido que lo tiñe
// todo), un rollo de cabo, la caja de aparejos, el cubo, los remos a lo largo de la borda y un charquito que refleja
function g_barcaDentro(R, t, dy) {
  const BX = 160, BY = 122 + dy;
  // x de una recta que va de (ax, ay) a la roda, a la altura y
  const xr = (ax, ay, y) => ax + (BX - ax) * (ay - y) / (ay - BY);
  const fl = 0.85 + Math.sin(t * 9) * 0.08 + Math.sin(t * 23) * 0.05, FX = 214, FY = 137 + dy;
  for (let y = BY; y < 180; y++) {
    const gL = xr(-30, 176 + dy, y), giL = xr(-6, 184 + dy, y), fL = y >= 136 + dy ? xr(56, 186 + dy, y) : BX, gR = 2 * BX - gL, giR = 2 * BX - giL, fR = 2 * BX - fL;
    for (let x = Math.max(0, Math.floor(gL)); x <= Math.min(319, Math.ceil(gR)); x++) {
      let c;
      const izq = x < BX, dg = izq ? x - gL : gR - x, dgi = izq ? x - giL : giR - x;
      if (dgi < 0) { c = dg < 1.2 ? G.regala : dg < 2.4 ? G.maderaL : G.madera; if (dgi > -1.2) c = G.maderaS; }
      else if ((izq && x < fL) || (!izq && x > fR)) {   // el costado por dentro: tablas paralelas a la regala
        const k = Math.floor((dgi) / 3.2 + (y - BY) * 0.02), lin = (dgi % 3.2) < 0.8;
        c = lin ? G.maderaS : (h(k, x >> 3, 73) > 0.6 ? hex('#4a3220') : hex('#3e2a1a'));
        if (!izq) c = lin ? hex('#1e140c') : (h(k, x >> 3, 73) > 0.6 ? hex('#3a2818') : hex('#302014'));
      } else {   // el fondo: tablas que convergen hacia proa
        const u = (x - BX) / Math.max(1, (fR - fL) / 2), tb = Math.round(u * 5), lin = Math.abs(u * 5 - tb) < 0.12 * (1 + (y - BY) / 60);
        c = lin ? G.maderaS : (h(tb, y >> 3, 74) > 0.5 ? G.madera : hex('#4e3622'));
        const prof = (y - BY) / (180 - BY); if (h(tb, y >> 1, 75) > 0.92) c = hex('#6a4a2c');
        if (prof < 0.35) c = u_mezcla(c, hex('#140c08'), (0.35 - prof) * 1.3);
      }
      R.pset(x, y, c);
    }
  }
  // las cuadernas: costillas que cruzan el fondo y suben por los costados, con su canto de luz y sus clavos
  for (const yc of [134, 141, 152, 166]) { const y = yc + dy, a = xr(-6, 184 + dy, y), b = 2 * BX - a;
    for (let x = Math.ceil(a); x <= Math.floor(b); x++) { const c = Math.abs(x - BX) / Math.max(1, (b - a) / 2), yy = y - Math.round(c * c * 3); R.pset(x, yy, G.maderaS); R.pset(x, yy - 1, (x & 7) === 0 ? hex('#c8b890') : G.maderaL); if (yc > 150) R.pset(x, yy + 1, G.maderaS); } }
  // la roda de proa
  R.linea(BX, BY - 4, BX, BY + 6, G.maderaS); R.linea(BX + 1, BY - 4, BX + 1, BY + 5, G.regala); R.pset(BX, BY - 5, G.regala);
  // los remos a lo largo de la borda izquierda
  R.linea(Math.round(xr(-6, 184 + dy, 172)) + 6, 172, Math.round(xr(-6, 184 + dy, 132)) + 3, 132, G.maderaL); R.linea(Math.round(xr(-6, 184 + dy, 172)) + 7, 173, Math.round(xr(-6, 184 + dy, 132)) + 4, 133, G.maderaS);
  R.poligono([[18, 172 + dy], [40, 164 + dy], [42, 167 + dy], [21, 176 + dy]], G.maderaL);
  // el banco (y 146–151): la tabla con su canto iluminado, la cara de delante y las curvas que lo sujetan
  const by = 146 + dy, bxL = Math.ceil(xr(-6, 184 + dy, by)) + 1, bxR = 2 * BX - bxL;
  R.rect(bxL, by, bxR, by + 2, G.maderaL); R.rect(bxL, by, bxR, by, G.regala); R.rect(bxL, by + 3, bxR, by + 5, G.maderaS);
  for (let x = bxL + 3; x < bxR; x += 11) R.pset(x, by + 1, G.madera);
  R.rect(bxL, by + 3, bxL + 3, by + 9, G.maderaS); R.rect(bxR - 3, by + 3, bxR, by + 9, G.maderaS);
  // el rollo de cabo y la caja de aparejos (izquierda), el cubo de lata (derecha)
  const rx = 98, ry = 165 + dy;
  for (let j = -4; j <= 4; j++) for (let i = -9; i <= 9; i++) { const e = (i / 9) ** 2 + (j / 4.2) ** 2; if (e > 1) continue; const vuelta = Math.floor(Math.sqrt(e) * 4.5), luz = j < -1 ? 1 : j > 2 ? -1 : 0;
    R.pset(rx + i, ry + j, ((i + j * 2 + 40) & 3) === 0 ? hex('#5a4830') : vuelta % 2 ? (luz > 0 ? hex('#d8c090') : hex('#a88a5a')) : (luz < 0 ? hex('#5a4830') : hex('#7a6440'))); }
  R.linea(rx + 8, ry + 2, rx + 16, ry + 6, hex('#a88a5a')); R.linea(rx + 16, ry + 6, rx + 22, ry + 6, hex('#8a7450'));
  for (let i = -8; i <= 8; i++) g_tinta(R, rx + i, ry + 5, hex('#1a1008'), 0.4);
  R.rect(70, 170 + dy, 86, 177 + dy, hex('#5a6a4a')); R.rect(70, 170 + dy, 86, 171 + dy, hex('#7a8a62')); R.rect(77, 168 + dy, 79, 169 + dy, hex('#8a8a90')); R.rect(70, 177 + dy, 86, 177 + dy, hex('#2a3220'));
  R.rect(236, 162 + dy, 247, 173 + dy, hex('#7a8494')); R.rect(236, 162 + dy, 247, 163 + dy, hex('#b8c0cc')); R.rect(244, 164 + dy, 246, 172 + dy, hex('#a0a8b8')); R.rect(236, 168 + dy, 247, 168 + dy, hex('#5a6270'));
  R.linea(236, 162 + dy, 241, 157 + dy, hex('#5a6270')); R.linea(241, 157 + dy, 247, 162 + dy, hex('#5a6270'));
  // el charquito del fondo, que se mece y refleja el farol y la luna
  for (let y = 172; y < 180; y++) for (let x = 132; x < 196; x++) {
    const e = ((x - 164) / 32) ** 2 + ((y - 176 - Math.sin(t * 1.3 + x * 0.1) * 0.7) / 4) ** 2; if (e > 1) continue;
    const ond = Math.sin(x * 0.5 - t * 3 + y) > 0.6;
    R.pset(x, y + dy, ond ? hex('#3a4a6a') : hex('#1a2440'));
    if (Math.abs(x - 182 - Math.sin(t * 2 + y) * 1) < 1.5 && (y + Math.floor(t * 4)) % 2) R.pset(x, y + dy, G.calidoL);
  }
  // el farol encendido sobre el banco, con el resplandor que tiñe la madera
  for (let j = -44; j <= 44; j++) for (let i = -50; i <= 50; i++) { const d = Math.hypot(i, j * 1.15) / 50; if (d < 1) { const y = FY + 3 + j, x = FX + i; if (y >= BY && x >= 0 && x < 320) { const p = R.pget(x, y); if (((p >> 16) & 255) < 90) g_tinta(R, x, y, G.calido, (1 - d) ** 2 * 0.42 * fl); } } }
  R.rect(FX - 3, FY, FX + 3, FY + 1, hex('#2a2a30')); R.linea(FX - 2, FY - 1, FX, FY - 3, hex('#2a2a30')); R.linea(FX, FY - 3, FX + 2, FY - 1, hex('#2a2a30'));
  R.rect(FX - 2, FY + 2, FX + 2, FY + 7, G.calidoL); R.linea(FX - 3, FY + 2, FX - 3, FY + 7, hex('#2a2a30')); R.linea(FX + 3, FY + 2, FX + 3, FY + 7, hex('#2a2a30')); R.rect(FX - 3, FY + 8, FX + 3, FY + 8, hex('#2a2a30'));
  R.rect(FX - 1, FY + 4 + (Math.sin(t * 11) > 0 ? 0 : 1), FX, FY + 5, hex('#ffffff'));
  for (let j = -6; j <= 6; j++) for (let i = -6; i <= 6; i++) { const d = Math.hypot(i, j) / 6; if (d < 1 && d > 0.45) g_tinta(R, FX + i, FY + 4 + j, G.calidoL, (1 - d) * 0.6 * fl); }
}

// LA BRÚJULA del gag 6 (exportada: la escena la pinta en la mano de Atom, después del actor). (x, y) el centro; o.escala
// (1 = 11 px de ancho, la que cabe en la mano de un chibi; 2–3 para un inserto); o.angulo fija la aguja (radianes, 0 =
// norte arriba); si no, o.giro (rad/s, por omisión 9) la hace girar sin parar con un temblor; o.tapa (true) la tapa
// abierta detrás. Caja de latón con su brillo, la esfera crema con las marcas de los rumbos (sin letras), la aguja roja
// y azul y el cristal con su reflejo.
export function g_brujula(R, x, y, t, o = {}) {
  const s = o.escala ?? 1, r = 5 * s, X = Math.round(x), Y = Math.round(y);
  if (o.tapa !== false) { R.disco(X + 0.5 + s, Y + 0.5 - r * 0.9, r * 0.9, hex('#8a6a2a')); R.disco(X + 0.5 + s, Y + 0.5 - r * 0.9, r * 0.9 - Math.max(1, s), hex('#c8a040')); R.disco(X + 0.5 + s * 1.5, Y + 0.5 - r * 0.95, r * 0.5, hex('#e8c870')); }
  R.disco(X + 0.5, Y + 0.5, r + 1, hex('#5a3a12'));
  R.disco(X + 0.5, Y + 0.5, r, (xx, yy) => ((xx - X) - (yy - Y) > 0 ? hex('#e8c060') : hex('#b08030')));
  R.disco(X + 0.5, Y + 0.5, r - Math.max(1, s * 0.9), hex('#f2ead2'));
  for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, rr = r - Math.max(1, s * 0.9) - 0.6; R.pset(Math.round(X + 0.5 + Math.sin(a) * rr - 0.5), Math.round(Y + 0.5 - Math.cos(a) * rr - 0.5), k % 2 ? hex('#a89a7a') : hex('#4a3a2a')); }
  R.pset(X + Math.round(r) + 1, Y, hex('#8a6a2a')); R.pset(X + Math.round(r) + 2, Y, hex('#e8c060'));
  const a = o.angulo ?? (t * (o.giro ?? 9) + Math.sin(t * 17) * 0.4), L = r - Math.max(1.5, s * 1.4);
  const nx = Math.sin(a), ny = -Math.cos(a);
  R.linea(X, Y, X + Math.round(nx * L), Y + Math.round(ny * L), hex('#d8302a'));
  R.linea(X, Y, X - Math.round(nx * L), Y - Math.round(ny * L), hex('#2a4a8a'));
  if (s >= 2) { R.linea(X + 1, Y, X + 1 + Math.round(nx * (L - 1)), Y + Math.round(ny * (L - 1)), hex('#ff5a4a')); }
  R.pset(X, Y, hex('#c8a040'));
  // el reflejo del cristal
  R.pset(X - Math.round(r * 0.45), Y - Math.round(r * 0.45), hex('#ffffff')); if (s >= 2) R.pset(X - Math.round(r * 0.45) + 1, Y - Math.round(r * 0.45) - 1, hex('#ffffff'));
}

// el agua tramada (degradado de claro arriba a oscuro abajo, con ondas suaves)
function g_aguaFondo(R) {
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const v = Math.pow(y / 180, 0.9) * (G_AGUA.length - 1.3) + (h(x >> 3, y >> 2, 81) - 0.5) * 0.5 + Math.sin(x * 0.05 + y * 0.11) * 0.25;
    R.pset(x, y, g_rampa(G_AGUA, v, x, y));
  }
}

// una silueta en la bruma (polígono): el agua se oscurece un poco y el canto de arriba se aclara
function g_bruma(R, pts, a = 0.42, borde = true) {
  R.poligono(pts, (x, y) => u_mezcla(R.pget(x, y), hex('#06223c'), a * (0.85 + g_b4(x, y) * 0.3)));
  if (borde) for (let i = 0; i < pts.length - 1; i++) { const [ax, ay] = pts[i], [bx, by] = pts[i + 1]; if (ay === by && by < 179) R.linea(ax, ay, bx - 1, by, (x, y) => u_mezcla(R.pget(x, y), hex('#5aa0c0'), 0.25)); }
}

// una columna en la bruma lejana (x centro, y0 arriba, y1 abajo, w medio ancho; rota si roto)
function g_columnaBruma(R, x, y0, y1, w, a, roto) {
  const top = roto ? [[x - w, y0 + 3], [x - 1, y0], [x + 2, y0 + 4], [x + w, y0 + 2]] : [[x - w - 2, y0 - 3], [x + w + 2, y0 - 3], [x + w + 2, y0], [x - w, y0]];
  g_bruma(R, [...top, [x + w, y1], [x - w, y1]], a, false);
  for (let y = y0 + 4; y < y1; y++) if ((y & 1) === 0) g_tinta(R, x - w + 2, y, hex('#06223c'), a * 0.5);
}

// una columna dórica de piedra sumergida (x centro, yb base, alto, w medio ancho; o.roto: el canto de arriba quebrado;
// o.capitel): estrías con sombreado cilíndrico (la luz por la derecha, de donde baja el sol), juntas de los tambores,
// algas y percebes, la basa
function g_columna(R, x, yb, alto, w, o = {}) {
  const top = yb - alto;
  for (let y = top; y <= yb - 3; y++) for (let i = -w; i <= w; i++) {
    const u = i / w, roto = o.roto ? top + Math.round((Math.sin(i * 1.7) + 1) * 2 + (i < 0 ? 3 : 0) + h(i, 1, 91) * 2) : top;
    if (y < roto) continue;
    let v = 3.2 + u * 1.6 - u * u * 1.2 + (((i + w) % 3 === 0) ? -1.1 : 0) + (h(i, y >> 1, 92) - 0.5) * 0.5;
    if ((yb - y) % 14 === 0) v -= 1.2;
    if (y < roto + 1) v += 1.2;
    let c = g_rampa(G_PIEDRA, v, x + i, y);
    if (h(i >> 1, y >> 2, 93) > 0.86) c = h(i, y, 94) > 0.5 ? G.alga : G.algaS;
    if (h(i, y, 95) > 0.985) c = hex('#c8d0c8');
    R.pset(x + i, y, c);
  }
  if (o.capitel) { R.rect(x - w - 2, top - 2, x + w + 2, top, G_PIEDRA[4]); R.rect(x - w - 3, top - 5, x + w + 3, top - 3, G_PIEDRA[5]); R.rect(x - w - 3, top - 5, x + w + 3, top - 5, G_PIEDRA[6]); R.rect(x - w - 3, top - 3, x + w + 3, top - 3, G_PIEDRA[2]); }
  R.rect(x - w - 2, yb - 2, x + w + 2, yb, G_PIEDRA[3]); R.rect(x - w - 2, yb - 2, x + w + 2, yb - 2, G_PIEDRA[5]); R.rect(x - w - 2, yb, x + w + 2, yb, G_PIEDRA[1]);
  // algas que cuelgan del canto roto
  for (let k = 0; k < w; k += 3) { const xx = x - w + k + 1, l = 2 + Math.floor(h(k, x, 96) * 5); for (let j = 0; j < l; j++) R.pset(xx, top + 4 + j, j < 2 ? G.algaL : G.alga); }
}

// un tambor de columna caído, tumbado (x0..x1, yb el suelo, r el radio): estrías horizontales, la cara del corte (con
// sus estrías en festón) a la derecha si cara
function g_tambor(R, x0, x1, yb, r, cara = true) {
  for (let y = yb - 2 * r; y <= yb; y++) for (let x = x0; x <= x1; x++) {
    const u = (y - (yb - r)) / r; let v = 4.6 - (u + 1) * 1.8 + (((y - yb) % 3 === 0) ? -0.9 : 0) + (h(x >> 1, y, 97) - 0.5) * 0.6;
    let c = g_rampa(G_PIEDRA, v, x, y); if (h(x >> 2, y >> 1, 98) > 0.88) c = G.alga; R.pset(x, y, c);
  }
  if (cara) { R.disco(x1 + 0.5, yb - r + 0.5, r, (x, y) => { const a = Math.atan2(y - (yb - r), x - x1), d = Math.hypot(x - x1, y - (yb - r)) / r; return d > 0.86 && Math.cos(a * 10) > 0.3 ? G_PIEDRA[2] : g_rampa(G_PIEDRA, 4.2 - (y - yb + r) / r * 0.8 + (h(x, y, 99) - 0.5), x, y); }); }
  for (let x = x0 - 2; x <= x1 + r; x++) g_tinta(R, x, yb + 1, hex('#0a1a2a'), 0.45);
}

// la arena del fondo (de y0 a 179): rizos de la corriente, granos, conchas y guijarros
function g_arena(R, y0) {
  for (let y = y0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const z = (y - y0) / (180 - y0), riz = Math.sin(x * (0.32 - z * 0.12) + Math.sin(y * 0.5 + x * 0.02) * 1.8 + y * 0.6);
    const v = 2.2 + z * 1.2 + riz * 0.55 + (h(x, y, 101) - 0.5) * 0.8;
    R.pset(x, y, g_rampa(G_ARENA, v, x, y));
  }
  for (let k = 0; k < 40; k++) { const x = Math.floor(h(k, 1, 102) * 316), y = y0 + 2 + Math.floor(h(k, 2, 102) * (176 - y0)), c = h(k, 3, 102);
    if (c > 0.7) { R.pset(x, y, hex('#d8d0c0')); R.pset(x + 1, y, hex('#b8b0a0')); R.pset(x, y - 1, hex('#e8e0d0')); }
    else if (c > 0.4) { R.rect(x, y, x + 1, y, G_PIEDRA[1]); R.pset(x, y - 1, G_PIEDRA[3]); }
    else R.pset(x, y, hex('#a8c4c8')); }
}

// una estrella de mar (x, y; c el color)
function g_estrella(R, x, y, c = G.estrella) { R.pset(x, y, c); for (const [dx, dy] of [[0, -1], [0, -2], [-1, 0], [-2, 0], [1, 0], [2, 1], [-1, 1], [-2, 2], [1, 1], [2, 2]]) R.pset(x + dx, y + dy, dx === 0 && dy === -2 ? u_mezcla(c, hex('#ffffff'), 0.3) : c); R.pset(x, y, u_mezcla(c, hex('#000000'), 0.3)); }

// un erizo (x, y)
function g_erizo(R, x, y) { R.disco(x + 0.5, y + 0.5, 2, hex('#1a1028')); for (let a = 0; a < 6.28; a += 0.8) R.pset(Math.round(x + Math.cos(a) * 3.5), Math.round(y + Math.sin(a) * 3 - 0.5), hex('#3a2448')); R.pset(x, y - 1, hex('#5a4a6a')); }

// un abanico de mar (gorgonia) en la base x, y; alto a; ramitas en red
function g_abanico(R, x, y, a, c = G.abanico) {
  for (let k = 0; k < 9; k++) { const an = -1.25 + k * 0.31, l = a * (0.7 + h(k, x, 103) * 0.3); R.linea(x, y, Math.round(x + Math.sin(an) * l), Math.round(y - Math.cos(an) * l * 0.95), c); }
  for (let r = 4; r < a; r += 3) for (let an = -1.2; an <= 1.2; an += 0.12) R.pset(Math.round(x + Math.sin(an) * r), Math.round(y - Math.cos(an) * r * 0.95), u_mezcla(c, hex('#000000'), 0.25));
  R.linea(x, y, x, y - 3, u_mezcla(c, hex('#000000'), 0.4));
}

// una laminaria que se mece (base x, yb; alto; k la semilla): el tallo y las hojas a los lados, que ondean con t
function g_laminaria(R, x, yb, alto, t, k, cols = [G.algaS, G.alga, G.algaL]) {
  let px = x, py = yb;
  for (let i = 0; i <= alto; i++) {
    const u = i / alto, xx = x + Math.sin(i * 0.12 + t * 1.1 + k) * u * 6 + Math.sin(t * 0.6 + k * 2) * u * 3, yy = yb - i;
    R.pset(Math.round(xx), yy, cols[0]); R.pset(Math.round(xx) + 1, yy, cols[1]);
    if (i % 6 === 3 && i < alto - 2) { const lado = (i / 6) & 1 ? 1 : -1, lh = 4 + Math.round(Math.sin(t * 1.5 + i + k) * 1.5);
      for (let j = 1; j <= lh; j++) { const lx = Math.round(xx + lado * j), ly = yy + Math.round(j * 0.5 + Math.sin(t * 2 + j + i) * 0.6); R.pset(lx, ly, j === lh ? cols[2] : cols[1]); R.pset(lx, ly + 1, cols[0]); } }
    px = xx; py = yy;
  }
  R.pset(Math.round(px), py - 1, cols[2]);
}

// la nieve marina: motas que bajan despacio y se mecen (n motas; más claras en el rayo de sol)
function g_nieve(R, t, n = 70) {
  for (let k = 0; k < n; k++) { const x = Math.round(((h(k, 1, 111) * 340 + Math.sin(t * 0.5 + k) * 4 + t * 1.5) % 340 + 340) % 340 - 10), y = Math.round(((h(k, 2, 111) * 200 + t * (1.5 + h(k, 3, 111) * 2.5)) % 200) - 10);
    if ((x >= 274 && y <= 48) || (x >= 18 && x <= 172 && y <= 21)) continue;
    g_tinta(R, x, y, hex('#c8eef8'), 0.25 + h(k, 4, 111) * 0.35); }
}

// un pez pequeño (x, y; dir 1 a la derecha; c cuerpo, c2 lomo)
function g_pez(R, x, y, dir, c, c2) { x = Math.round(x); y = Math.round(y); R.rect(x - 2, y, x + 2, y, c); R.rect(x - 1, y - 1, x + 1, y - 1, c2); R.pset(x - 3 * dir, y - 1, c); R.pset(x - 3 * dir, y + 1, c); R.pset(x + 2 * dir, y, hex('#0a1a2a')); R.pset(x, y + 1, u_mezcla(c, hex('#ffffff'), 0.3)); }

// un banco de peces (cx, cy el centro, n peces) que cruza de derecha a izquierda, con su ondulación
function g_banco(R, t, cy, n, k, vel = 9, c = hex('#a8d8e8'), c2 = hex('#4a8aa8')) {
  const cx = 360 - ((t * vel + h(k, 1, 121) * 400) % 460);
  for (let i = 0; i < n; i++) { const x = cx + (h(i, 2, 121 + k) - 0.5) * 34 + Math.sin(t * 2 + i) * 1.5, y = cy + (h(i, 3, 121 + k) - 0.5) * 14 + Math.sin(t * 1.5 + i * 0.7 + x * 0.05) * 2;
    if ((x >= 272 && y <= 48)) continue; g_pez(R, x, y, -1, c, c2); }
}

// un mero que pasa despacio (x, y; dir)
function g_mero(R, x, y, dir, t) {
  x = Math.round(x); y = Math.round(y + Math.sin(t * 0.8) * 1);
  for (let j = -4; j <= 4; j++) for (let i = -9; i <= 9; i++) { const e = (i / 9) ** 2 + (j / 4.2) ** 2; if (e > 1) continue; R.pset(x + i * dir, y + j, j < -1 ? hex('#3a5a62') : j > 2 ? hex('#7a9a92') : (h(i, j, 131) > 0.8 ? hex('#2a4048') : hex('#56787a'))); }
  const cola = Math.round(Math.sin(t * 3) * 1.5); R.poligono([[x - 9 * dir, y], [x - 14 * dir, y - 4 + cola], [x - 14 * dir, y + 4 + cola]], hex('#3a5a62'));
  R.pset(x + 6 * dir, y - 1, hex('#0a1418')); R.pset(x + 6 * dir, y - 2, hex('#c8d8d0')); R.linea(x + 9 * dir, y + 1, x + 7 * dir, y + 1, hex('#2a3a40'));
  R.linea(x - 2 * dir, y - 4, x + 3 * dir, y - 6, hex('#3a5a62'));
}

// una medusa que late y sube (x, y): la campana translúcida y los tentáculos que ondean
function g_medusa(R, x, y, t) {
  const p = Math.sin(t * 2.4), w = 5 + p * 0.8, Y = Math.round(y - ((t * 1.2) % 1) * 0 - p * 1);
  for (let j = -4; j <= 1; j++) for (let i = -Math.ceil(w); i <= w; i++) { const e = (i / w) ** 2 + ((j + 1) / 4.5) ** 2; if (e > 1 || j > 1) continue; g_tinta(R, x + i, Y + j, e > 0.6 ? hex('#e8b8f0') : hex('#c890e0'), 0.55); }
  for (let k = -2; k <= 2; k++) for (let j = 2; j < 11; j++) g_tinta(R, x + k * 2 + Math.round(Math.sin(t * 3 + j * 0.6 + k) * 1), Y + j, hex('#e0b0f0'), 0.45 * (1 - j / 12));
  R.pset(x - 1, Y - 2, hex('#ffffff'));
}

// burbujas que suben de una grieta (x, y la grieta, k la semilla)
function g_burbujas(R, t, x, y, k, alto = 120) {
  for (let i = 0; i < 4; i++) { const u = ((t * 0.35 + i / 4 + h(k, i, 141)) % 1), yy = y - u * alto, xx = x + Math.sin(u * 14 + i + k) * 2;
    if ((xx >= 272 && yy <= 48) || (xx >= 18 && xx <= 172 && yy <= 22)) continue;
    const X = Math.round(xx), Y = Math.round(yy);
    if (u < 0.45) g_tinta(R, X, Y, hex('#d8f4ff'), 0.75);
    else { for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) g_tinta(R, X + dx, Y + dy, hex('#a8e0f0'), 0.7); g_tinta(R, X, Y, hex('#4a9ab8'), 0.3); g_tinta(R, X - 1, Y - 1, hex('#ffffff'), 0.6); } }
}

// un cangrejo que camina de lado (vaivén entre x0 y x1, y)
function g_cangrejo(R, t, x0, x1, y) {
  const u = (Math.sin(t * 0.45) + 1) / 2, x = Math.round(x0 + (x1 - x0) * u), paso = Math.floor(t * 8) & 1;
  R.rect(x - 2, y - 2, x + 2, y - 1, hex('#c8583a')); R.rect(x - 1, y - 3, x + 1, y - 3, hex('#e8784a'));
  R.pset(x - 1, y - 4, hex('#1a1010')); R.pset(x + 1, y - 4, hex('#1a1010'));
  R.pset(x - 3, y - 3, hex('#e8784a')); R.pset(x + 3, y - 3, hex('#e8784a')); R.pset(x - 4, y - 4 + paso, hex('#c8583a')); R.pset(x + 4, y - 4 + (1 - paso), hex('#c8583a'));
  for (const s of [-1, 1]) for (let l = 0; l < 2; l++) R.pset(x + s * (3 + l), y - (l + paso) % 2, hex('#a8482a'));
  g_tinta(R, x, y + 1, hex('#0a1a2a'), 0.4); g_tinta(R, x - 1, y + 1, hex('#0a1a2a'), 0.3); g_tinta(R, x + 1, y + 1, hex('#0a1a2a'), 0.3);
}

// una anémona (base x, y) con los tentáculos que ondean
function g_anemona(R, t, x, y, k = 0) {
  R.rect(x - 2, y - 2, x + 2, y, hex('#8a4a5a')); R.rect(x - 2, y - 2, x + 2, y - 2, hex('#b86a78'));
  for (let i = -3; i <= 3; i++) { const l = 3 + ((i + 3) % 2); for (let j = 0; j < l; j++) R.pset(Math.round(x + i * (1 + j * 0.25) + Math.sin(t * 2 + i + k + j * 0.5) * j * 0.4), y - 3 - j, j === l - 1 ? hex('#ffb0c0') : hex('#e87a98')); }
}

// el rayo de sol que baja en diagonal (de (xa, ya) a (xb, yb), ancho wa → wb): una cuña de luz tramada que respira,
// con vetas más claras que se desplazan
function g_rayoSol(R, t, xa, ya, xb, yb, wa, wb, a = 0.28) {
  const resp = 0.8 + Math.sin(t * 0.7) * 0.2;
  for (let y = Math.max(0, ya); y <= Math.min(179, yb); y++) {
    const u = (y - ya) / (yb - ya), xc = xa + (xb - xa) * u, w = wa + (wb - wa) * u;
    for (let x = Math.floor(xc - w); x <= Math.ceil(xc + w); x++) {
      if ((x >= 272 && y <= 48) || (x >= 16 && x <= 174 && y <= 22)) continue;
      const f = 1 - Math.abs(x - xc) / (w + 0.5); if (f <= 0) continue;
      const veta = Math.sin((x - xc) * 0.9 + t * 0.8 + y * 0.05) * 0.3;
      g_tinta(R, x, y, hex('#d8f8ff'), a * resp * (f * f + veta * f) * (0.6 + g_b4(x, y) * 0.8) * (0.4 + u * 0.6));
    }
  }
}

// las cáusticas: la red de luz que baila en la arena y en la piedra (región y0–y1, x0–x1; centro de la luz cx, radio rr)
function g_causticas(R, t, x0, y0, x1, y1, cx, rr, a = 0.32) {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const d = Math.abs(x - cx - (y - y0) * 0.2) / rr; if (d > 1) continue;
    const v = Math.sin(x * 0.42 + t * 1.6 + Math.sin(y * 0.55 + t * 0.9) * 2.2) * Math.sin(y * 0.6 - t * 1.3 + Math.sin(x * 0.3 - t) * 2);
    if (v > 0.45) g_tinta(R, x, y, hex('#c8f4ff'), a * (1 - d) * (v - 0.3) * 1.6);
  }
}

// EL BORDE DE SUEÑO (la leyenda se pinta como leyenda): un viñeteado de bruma turquesa por dentro y oro por fuera, que
// respira, y chispitas doradas que aparecen y se apagan a lo largo del borde (f la fuerza: 1 normal, 1,4 en el cristal
// grande). Una sola pasada sobre los píxeles del borde (el mapa de pesos va en caché).
const g_mapasBorde = new Map();

function g_bordeSueno(R, t, f = 1) {
  let M = g_mapasBorde.get(f);
  if (!M) { M = new Float32Array(320 * 180); for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const dx = (x - 159.5) / 166, dy = (y - 89.5) / 96, d = Math.pow(Math.pow(Math.abs(dx), 3) + Math.pow(Math.abs(dy), 3), 1 / 3); M[y * 320 + x] = Math.max(0, Math.min(1, (d - (0.9 - f * 0.05)) / 0.16)); } g_mapasBorde.set(f, M); }
  const B = R.buf, resp = 0.9 + Math.sin(t * 0.9) * 0.1;
  for (let i = 0; i < 57600; i++) { const w = M[i]; if (w <= 0) continue; const x = i % 320, y = (i / 320) | 0, ww = w * resp + (g_b4(x, y) - 0.5) * 0.12;
    if (ww <= 0.02) continue; B[i] = ww < 0.6 ? u_mezcla(B[i], G.brumaS, ww * 0.6) : u_mezcla(u_mezcla(B[i], G.brumaS, 0.36), G.oroS, Math.min(0.7, (ww - 0.6) * 1.6)); }
  // las chispas del borde (no en la zona de Atom ni sobre la barra del año)
  for (let k = 0; k < 26; k++) { const ang = h(k, 1, 151) * 6.283 + t * 0.03, ex = 159.5 + Math.cos(ang) * 152, ey = 89.5 + Math.sin(ang) * 86, x = Math.round(Math.max(3, Math.min(316, ex))), y = Math.round(Math.max(3, Math.min(176, ey)));
    if ((x >= 272 && y <= 50) || (x >= 14 && x <= 176 && y <= 24)) continue;
    const u = Math.sin(t * (1.5 + h(k, 2, 151)) + k * 1.7); if (u < 0.3) continue;
    R.pset(x, y, G.oroSL); if (u > 0.75) { g_tinta(R, x - 1, y, G.oroSL, 0.6); g_tinta(R, x + 1, y, G.oroSL, 0.6); g_tinta(R, x, y - 1, G.oroSL, 0.6); g_tinta(R, x, y + 1, G.oroSL, 0.6); } }
}

// la escalinata del templo (centro xc, base yb, n peldaños de alto ph; medio ancho del primero w0, cada uno menos dw):
// huellas claras con arena, tabicas más oscuras con los sillares, grietas, algas que cuelgan y percebes
function g_escalinata(R, xc, yb, n, ph, w0, dw) {
  for (let k = 0; k <= n; k++) {
    const yB = yb - k * ph, w = w0 - k * dw, huella = k === n ? 6 : 2, ri = yB - (ph - huella);
    // la tabica (cara de delante del peldaño)
    if (k < n) for (let y = ri; y <= yB; y++) for (let x = xc - w; x <= xc + w; x++) {
      const fila = Math.floor((y - ri) / 3), off = (fila + k) % 2 ? 7 : 0, junta = (x - xc + w + off) % 15 === 0 || y === yB;
      let v = 2.4 - (y - ri) * 0.12 + (h(x >> 1, y, 161 + k) - 0.5) * 0.7 + (x > xc ? 0.3 : 0);
      if (junta) v -= 1.4; let c = g_rampa(G_PIEDRA, v, x, y);
      if (y <= ri + 1 && h(x >> 1, k, 162) > 0.6) c = h(x, k, 163) > 0.5 ? G.alga : G.algaS;
      R.pset(x, y, c);
    }
    // la huella (la cara de arriba), con su arena
    const y0h = ri - huella, wHu = w;
    for (let y = y0h; y < ri; y++) for (let x = xc - wHu; x <= xc + wHu; x++) {
      let v = 4.6 + (h(x, y, 164) - 0.5) * 0.8 - (y - y0h) * 0.15 + (x > xc ? 0.3 : 0);
      let c = g_rampa(G_PIEDRA, v, x, y); if (h(x >> 2, y, 165 + k) > 0.7) c = g_rampa(G_ARENA, 4 + (h(x, y, 166) - 0.5), x, y);
      R.pset(x, y, c);
    }
    R.linea(xc - wHu, y0h, xc + wHu, y0h, (x) => (h(x, k, 167) > 0.2 ? G_PIEDRA[6] : G_PIEDRA[4]));
    // los cantos laterales (en sombra el de la izquierda) y las algas que cuelgan
    if (k < n) { R.linea(xc - w, ri, xc - w, yB, G_PIEDRA[0]); R.linea(xc + w, ri, xc + w, yB, G_PIEDRA[5]); }
    for (let x = xc - w + 3; x < xc + w - 2; x += 7) { const l = Math.floor(h(x, k, 168) * 4); for (let j = 0; j < l; j++) R.pset(x + (j > 1 ? 1 : 0), ri + 1 + j, j === 0 ? G.algaL : G.alga); }
  }
  // grietas y percebes
  for (const [gx, gy, l] of [[xc - 30, yb - 2, 6], [xc + 22, yb - ph - 3, 5], [xc - 8, yb - 2 * ph - 2, 4], [xc + 40, yb - 1, 5]]) { let x = gx; for (let j = 0; j < l; j++) { R.pset(x, gy - j, G_PIEDRA[0]); if (j % 2) x += h(gx, j, 169) > 0.5 ? 1 : -1; } }
  for (let k = 0; k < 18; k++) { const x = xc - w0 + Math.floor(h(k, 1, 170) * w0 * 2), y = yb - Math.floor(h(k, 2, 170) * n) * ph - 1 - Math.floor(h(k, 3, 170) * 3); R.pset(x, y, hex('#c8d0c0')); R.pset(x + 1, y, hex('#8a9890')); }
}

function g_abismoGeneral(R, t, o) {
  const XC = 190, YB = 158;
  R.copiar(g_capa(R, 'tri-abismo-g', () => {
    g_aguaFondo(R);
    // la bruma lejana: un arrecife, un templo con su frontón roto (izquierda) y una columnata (derecha)
    g_bruma(R, [[0, 124], [20, 116], [46, 119], [70, 112], [96, 118], [130, 110], [170, 116], [210, 108], [250, 114], [290, 110], [320, 116], [320, 140], [0, 140]], 0.32);
    g_bruma(R, [[28, 86], [70, 70], [96, 80], [100, 86]], 0.42); g_bruma(R, [[26, 86], [104, 86], [104, 91], [26, 91]], 0.42, true);
    for (let k = 0; k < 6; k++) g_columnaBruma(R, 32 + k * 14, 91, 128, 3, 0.4, k === 5);
    for (const [cx, y0, roto] of [[246, 92, false], [262, 98, true], [278, 92, false], [294, 106, true]]) g_columnaBruma(R, cx, y0, 130, 3, 0.36, roto);
    g_bruma(R, [[240, 86], [284, 86], [284, 90], [240, 90]], 0.36);
    // la arena
    g_arena(R, 134);
    // los tambores caídos, al fondo a la izquierda, y un capitel volcado
    g_tambor(R, 26, 52, 146, 6, true); g_tambor(R, 62, 84, 150, 6, true); g_tambor(R, 92, 104, 144, 5, false);
    R.rect(6, 141, 20, 147, G_PIEDRA[4]); R.rect(4, 138, 22, 140, G_PIEDRA[5]); R.rect(4, 138, 22, 138, G_PIEDRA[6]); R.rect(6, 147, 20, 147, G_PIEDRA[1]);
    // la escalinata y las columnas rotas sobre la plataforma
    g_escalinata(R, XC, YB, 4, 7, 78, 10);
    g_columna(R, XC - 44, 124, 36, 5, { roto: true }); g_columna(R, XC + 46, 124, 46, 5, { roto: true });
    // un dintel caído apoyado en el último peldaño
    R.poligono([[XC + 50, 151], [XC + 74, 143], [XC + 76, 147], [XC + 52, 155]], (x, y) => g_rampa(G_PIEDRA, 3.4 + (h(x, y, 171) - 0.5) - (y - 143) * 0.1, x, y));
    // abanicos, corales, estrellas, erizos y conchas
    g_abanico(R, 116, 156, 14); g_abanico(R, 276, 158, 11, G.coral); g_abanico(R, 300, 152, 9);
    for (const [x, y] of [[136, 158], [228, 172], [40, 170]]) g_estrella(R, x, y);
    g_estrella(R, XC + 20, 142, hex('#c85a6a'));
    for (const [x, y] of [[110, 166], [258, 164], [20, 160]]) g_erizo(R, x, y);
  }));
  const sol = o.sol !== false;
  // los rayos de sol: dos tenues lejanos y el principal, que baja hasta el cristal
  g_rayoSol(R, t, 70, -10, 40, 130, 4, 12, 0.14); g_rayoSol(R, t + 2, 300, -10, 266, 130, 3, 10, 0.12);
  if (sol) g_rayoSol(R, t, 236, -10, XC, 124, 6, 22, 0.3);
  g_causticas(R, t, 100, 124, 300, 179, sol ? XC + 4 : 200, sol ? 96 : 60, sol ? 0.3 : 0.15);
  // la vida: las laminarias del fondo, el banco de peces, el mero, la medusa, las burbujas, el cangrejo, las anémonas
  g_laminaria(R, 8, 150, 70, t, 1); g_laminaria(R, 18, 152, 52, t, 2); g_laminaria(R, 306, 150, 58, t, 3); g_laminaria(R, 294, 152, 40, t, 4);
  g_banco(R, t, 62, 11, 1, 8); g_banco(R, t + 30, 104, 6, 2, 5, hex('#e8c86a'), hex('#a87a3a'));
  g_mero(R, 340 - ((t * 4 + 120) % 420), 112, -1, t);
  g_medusa(R, 258, 66 + Math.sin(t * 0.4) * 4, t);
  g_burbujas(R, t, XC - 30, YB - 6, 1, 130); g_burbujas(R, t, XC + 22, YB - 10, 2, 110); g_burbujas(R, t, 60, 140, 3, 100);
  g_cangrejo(R, t, XC - 60, XC - 36, YB - 6);
  g_anemona(R, t, XC - 74, YB - 1, 0); g_anemona(R, t, XC + 70, YB - 8, 2); g_anemona(R, t, XC - 58, YB - 15, 4);
  g_nieve(R, t, 70);
  if (o.cristal !== false) c_cristal(R, XC, 127, t, { escala: 2, brillo: o.brillo ?? 0.85 });
  if (o.borde !== false) g_bordeSueno(R, t, 1);
  return { encuadre: 'abismo', camara: 'general', suelo: 164, libre: [22, 112], libre2: [262, 300], cristal: [XC, 127], punta: [XC, 67], escalinata: { xc: XC, peldanos: [158, 151, 144, 137], plataforma: 130, ancho: [112, 268] }, columnas: [XC - 44, XC + 46] };
}

function g_abismoCerca(R, t, o) {
  const XC = 200, YB = 150;
  R.copiar(g_capa(R, 'tri-abismo-c', () => {
    g_aguaFondo(R);
    // la columnata lejana en la bruma, con trozos de dintel
    for (let k = 0; k < 8; k++) { const cx = 14 + k * 42, roto = h(k, 1, 181) > 0.5; g_columnaBruma(R, cx, 66 + Math.floor(h(k, 2, 181) * 20) + (cx > 270 ? 10 : 0), 132, 4, 0.36, roto); }
    g_bruma(R, [[48, 62], [146, 62], [146, 67], [48, 67]], 0.36); g_bruma(R, [[176, 70], [232, 70], [232, 75], [176, 75]], 0.36);
    g_bruma(R, [[0, 130], [40, 122], [90, 128], [140, 120], [200, 126], [260, 118], [320, 124], [320, 146], [0, 146]], 0.3);
    g_arena(R, 140);
    // la columna rota de la izquierda, grande, con la basa en la arena
    g_columna(R, 94, 168, 100, 10, { roto: true });
    // los tambores caídos de la derecha
    g_tambor(R, 252, 290, 166, 9, true); g_tambor(R, 286, 320, 146, 7, false);
    // el altar: la losa de arriba, el cuerpo con la greca de oricalco y la base
    const ax0 = XC - 38, ax1 = XC + 38;
    for (let y = 152; y <= 162; y++) for (let x = ax0 + 2; x <= ax1 - 2; x++) { let v = 3 + (x - XC) / 38 * 0.8 + (h(x >> 1, y, 182) - 0.5) * 0.7; R.pset(x, y, g_rampa(G_PIEDRA, v, x, y)); }
    // la greca (meandro de cuadros, simétrica): oricalco oscurecido por el agua
    R.rect(ax0 + 3, 154, ax1 - 3, 154, hex('#9a5040')); R.rect(ax0 + 3, 160, ax1 - 3, 160, hex('#9a5040'));
    for (let x = ax0 + 4; x <= ax1 - 4; x++) { const p = (x - ax0 - 4) % 8, d = Math.abs(p - 3.5); for (let y = 155; y <= 159; y++) { const q = Math.abs(y - 157); const on = Math.abs(d + q - 2.5) < 0.6, punto = p === 7 && q === 0; if (on || punto) R.pset(x, y, x > XC ? hex('#d8784a') : hex('#a85840')); } }
    R.rect(ax0, 147, ax1, 151, G_PIEDRA[5]); R.rect(ax0, 147, ax1, 147, G_PIEDRA[6]); R.rect(ax0, 151, ax1, 151, G_PIEDRA[2]);
    R.rect(ax0 - 2, 163, ax1 + 2, 166, G_PIEDRA[3]); R.rect(ax0 - 2, 163, ax1 + 2, 163, G_PIEDRA[5]); R.rect(ax0 - 2, 166, ax1 + 2, 166, G_PIEDRA[1]);
    for (let x = ax0 - 4; x <= ax1 + 6; x++) g_tinta(R, x, 167, hex('#0a1a2a'), 0.45);
    for (let k = 0; k < 10; k++) { const x = ax0 + Math.floor(h(k, 1, 183) * 76), y = 148 + Math.floor(h(k, 2, 183) * 16); R.pset(x, y, h(k, 3, 183) > 0.5 ? G.alga : hex('#c8d0c0')); }
    R.linea(XC - 20, 152, XC - 18, 157, G_PIEDRA[0]); R.linea(XC - 18, 157, XC - 19, 162, G_PIEDRA[0]);
    g_abanico(R, 140, 168, 16); g_abanico(R, 246, 170, 12, G.coral);
    for (const [x, y] of [[124, 176], [292, 174]]) g_estrella(R, x, y);
    g_erizo(R, 60, 174); g_erizo(R, 236, 176);
  }));
  const sol = o.sol !== false;
  g_rayoSol(R, t, 40, -10, 20, 150, 4, 10, 0.12);
  if (sol) g_rayoSol(R, t, 250, -10, XC, 110, 8, 30, 0.3);
  g_causticas(R, t, 110, 140, 310, 179, XC, 100, sol ? 0.3 : 0.15);
  g_laminaria(R, 14, 168, 96, t, 5); g_laminaria(R, 30, 170, 70, t, 6); g_laminaria(R, 312, 146, 66, t, 7);
  g_banco(R, t, 84, 13, 3, 10);
  g_medusa(R, 136, 52 + Math.sin(t * 0.4) * 4, t + 1);
  g_burbujas(R, t, XC - 19, 152, 4, 140); g_burbujas(R, t, 270, 160, 5, 120);
  g_anemona(R, t, 120, 168, 1); g_cangrejo(R, t, 256, 282, 175);
  g_nieve(R, t, 80);
  if (o.cristal !== false) c_cristal(R, XC, YB - 3, t, { escala: 3.4, brillo: o.brillo ?? 0.95 });
  if (o.borde !== false) g_bordeSueno(R, t, 1.4);
  return { encuadre: 'abismo', camara: 'cerca', suelo: 172, libre: [20, 76], libre2: [110, 156], libre3: [244, 304], cristal: [XC, YB - 3], punta: [XC, YB - 3 - 102], altar: [XC - 38, 147, XC + 38, 166], columna: [84, 104] };
}

// lo que va por delante en el abismo: laminarias y una roca con percebes en las esquinas de abajo, y burbujas
function g_abismoDelante(R, t, cam) {
  const C2 = [hex('#123a30'), hex('#1e5a44'), hex('#3a8a5a')];
  g_laminaria(R, 6, 182, cam === 'cerca' ? 40 : 34, t, 11, C2); g_laminaria(R, 314, 182, 30, t, 12, C2);
  R.poligono([[0, 180], [0, 168], [6, 164], [14, 166], [20, 172], [22, 180]], (x, y) => g_rampa(G_PIEDRA, 1.6 + (h(x >> 1, y >> 1, 191) - 0.5) * 1.2 - (y - 164) * 0.08, x, y));
  R.poligono([[320, 180], [320, 170], [312, 168], [304, 172], [300, 180]], (x, y) => g_rampa(G_PIEDRA, 1.4 + (h(x >> 1, y >> 1, 192) - 0.5) * 1.2, x, y));
  R.pset(8, 165, hex('#c8d0c0')); R.pset(12, 167, hex('#c8d0c0')); R.pset(310, 170, hex('#c8d0c0'));
  g_burbujas(R, t, 12, 166, 9, 60);
}

// sahara(R, t, o): LA ESTRUCTURA DE RICHAT (el Ojo del Sahara), MAURITANIA, hoy (2026). Lo real, sin borde de sueño.
// Devuelve la geometría: { encuadre, camara, suelo, libre, horizonte, … } (lo propio de cada vista, abajo). o.encuadre:
//   'espacio' (por omisión):
//     Cámara 'general': DESDE LA ÓRBITA, en perspectiva suave: el desierto llena el cuadro y arriba se curva el borde de
//       la Tierra (y ≈ 24 en el centro, 38 en los lados) con la franja azul de la atmósfera, el negro del espacio y
//       estrellas que titilan (ninguna en la barra del año ni en la zona de Atom). En el centro, LOS ANILLOS (centro
//       [160, 98]; de x 50 a 272 y de y 52 a 170): tres crestas grandes de cuarcita oscura y cinco finas, con su luz (del
//       noroeste) y su sombra, NO perfectos (algo alargados, el centro corrido, ondulados), valles de roca blanda rosada
//       con bandas finas, el núcleo gris moteado, tres uadis secos con puntos de acacia que los cruzan, la meseta parda
//       con manchas de hamada y el mar de dunas lineales (cara de sotavento en sombra) abajo a la derecha y arriba a la
//       izquierda; la bruma azul hacia el borde. Vida: nubecillas de tres tonos a tres velocidades con su sombra en el
//       suelo, un avión con su estela (y la sombra de la estela), una nube de polvo que avanza abajo a la izquierda y EL
//       SATÉLITE que cruza de izquierda a derecha (y 64 → 51, nunca en la zona de Atom): paneles azules con rejilla que
//       brilla, cuerpo de lámina dorada, antena y destello.
//       o.satelite: false lo quita; un número 0–1 fija su sitio en el cruce (por omisión cruza cada 14 s).
//       o.resalta 0–1: un brillo dorado recorre las tres crestas grandes (para «rings»).
//       Devuelve también centro, anillos {x0, x1, y0, y1} y sat ([x, y] o null). Sin suelo para personajes (suelo 180).
//     Cámara 'cerca': A RAS DE SUELO, DENTRO DEL OJO. Por la izquierda (x 0–106) la cresta de cuarcita oscura en primer
//       plano, de y ≈ 50 a 160: losas en capas inclinadas de grosor desigual, juntas, cantos gastados, barniz del desierto
//       con chorretones y brillos, el filo de luz arriba. Al fondo, la siguiente cresta (y ≈ 70–110, se acaba hacia
//       x 200–290) con estratos, cárcavas y el pedregal de cantos al pie (y 110–121), y más lejos el anillo exterior,
//       azulado (y 84–97), que tiembla con el calor. El valle de arena (y 118–180) con ondas de viento en perspectiva,
//       manchas de grava, piedras, matas de drinn y una acacia (pie en [300, 134]). El cielo tramado con el sol (x 232,
//       y 28), cirros y cúmulos de tres tonos a tres velocidades y dos milanos que planean. Vida: LA CARAVANA (un
//       camellero de índigo y tres camellos, dos con fardo, unidos por el ronzal; pies en y 140) que va despacio hacia la
//       izquierda; EL TODOTERRENO lejos (pies en y 120, hacia la derecha) con su polvareda; un remolino de polvo; arena
//       que corre a ras de suelo; las matas y la acacia que se mecen; lo que pasa por detrás de la cresta de delante
//       queda tapado.
//       o.caravana / o.coche: false los quitan. Devuelve suelo 160 (pies de 150 a 172), libre [104, 300], roca [96, 146]
//       (la cresta, para tocarla de pie en x ≈ 108), sol, acacia, caravana [x, y] y coche [x, y] (o null), horizonte 97.
//   'cupula' (o cualquier encuadre con o.cupula numérico): LA PAUSA «FÍJATE»: el desierto en vista oblicua, el
//     horizonte en y 52 con mesetas lejanas (y 44–56), el cielo tramado con el sol (x 238, y 24) y nubes de tres tonos;
//     el llano con dunas lineales, manchas oscuras y bruma lejos. o.cupula 0–1: de 0 a 0,3 una CÚPULA de roca sube del
//     llano (centro del pie en [160, 112], 160 px de ancho; la cima llega a y ≈ 37), de arenisca rojiza con sus capas
//     insinuadas, grietas que se abren, su sombra en el llano a la derecha y polvo al pie; de 0,3 a 1 la lluvia (una
//     nube gris que descarga) y el viento (ráfagas de arena) la gastan: la cima se aplana y salen las capas, duras
//     (oscuras, de cuarcita, que quedan en cresta) y blandas (claras, que se hunden), hasta dejar LOS ANILLOS en 1
//     (x 80–240, y 92–146). Mientras pasa, las nubes corren (lapso de tiempo). Por delante, una loma de arena con
//     piedras y matas (cresta y ≈ 163–168). Devuelve suelo 172, libre [20, 300], centro, sol, horizonte 52 y fase
//     ('sube', 'erosion' o 'anillos').
const H_ESP = { centro: [160, 98], horizonte: 24 };

// las paletas del Ojo: el espacio y la atmósfera, la cuarcita, la roca blanda del valle, el núcleo, la meseta, las dunas,
// el cielo del desierto, las nubes, la bruma, y sueltos (arena clara, uadi, acacia, camellos, el satélite)
const h_pl = (a) => a.map((c) => hex(c));

const h_PE = {
  espacio: h_pl(['#04050c', '#080a18', '#0e1428', '#16224a', '#22407a', '#3a68aa', '#6a9ad0', '#a8d0f0', '#e0f0ff']),
  cuarcita: h_pl(['#24161a', '#3a2420', '#52342a', '#6c4836', '#8a6248', '#a67c5c']),
  valle: h_pl(['#6e5a52', '#8c766a', '#a89080', '#c2aa98', '#d8c4b0', '#eadac6']),
  nucleo: h_pl(['#5a5464', '#787080', '#988e98', '#b6aab0', '#d0c4c4']),
  meseta: h_pl(['#5a3a28', '#7a5234', '#9a6c42', '#b88852', '#cea266', '#e0bc80']),
  duna: h_pl(['#8a4a22', '#b0662e', '#cc8040', '#e09c54', '#eeb46a', '#f8d090']),
  cielo: h_pl(['#3e78c0', '#5088c8', '#6298d2', '#76a8da', '#8ab6e0', '#a0c4e4', '#b8d2e8', '#d0dce4', '#e4e0d4', '#f0e4cc']),
  nube: h_pl(['#a8b4c8', '#dce4ee', '#ffffff']),
  nubeG: h_pl(['#5a6070', '#7a8090', '#9aa0ac']),
};

const h_PS = {
  bruma: hex('#8aaed0'), brumaC: hex('#d8c8bc'), negro: hex('#000000'), uadi: hex('#ecdcc0'), acacia: hex('#4a4a26'), acaciaL: hex('#7a7a3a'), acaciaS: hex('#33331c'),
  arenaL: hex('#fae0a8'), arenaM: hex('#e8c080'), polvo: hex('#d8a868'), estela: hex('#f4f8ff'), sol: hex('#fff8e0'), solH: hex('#fff0c0'),
  oro: hex('#ffd870'), oroL: hex('#fff4c0'), estrA: hex('#ffffff'), estrB: hex('#9ab0d8'),
  satCuerpo: hex('#d8a838'), satCuerpoS: hex('#9a7020'), satCuerpoL: hex('#ffe890'), satPanel: hex('#1a3a8a'), satPanelL: hex('#4a7ad0'), satMarco: hex('#c8d0d8'),
  camello: hex('#a87448'), camelloS: hex('#7a5030'), camelloL: hex('#cc9a62'), camelloD: hex('#4a2c1a'), indigo: hex('#2a3a8a'), indigoL: hex('#4a5ab0'), piel: hex('#7a4a30'),
  fardoR: hex('#a83a2a'), fardoA: hex('#d8c090'), coche: hex('#e8e0cc'), cocheS: hex('#a8a090'), cristal: hex('#4a6a8a'), rueda: hex('#2a2626'),
  pajaro: hex('#2a2228'), drinn: hex('#8a8a4a'), drinnS: hex('#5a5a2e'), drinnL: hex('#c0b870'), sombra: hex('#6a4028'),
};

// el anillo de fuera, lejos y azulado, y las mesetas del horizonte de la pausa
const h_LEJOS = h_pl(['#7a6e8a', '#8c7e98', '#9e90a6', '#b0a2b2', '#c0b2bc']), h_MESAS = h_pl(['#8a7a8e', '#9c8c9c', '#b0a0aa', '#c4b4b6']);

// la capa de arriba de la cúpula: arenisca rojiza
const h_TAPA = h_pl(['#6a3a2e', '#8a5040', '#a86a52', '#c48466', '#d8a07e', '#e8bc98']);

const h_BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

const h_bay = (x, y) => h_BAYER[((y & 3) << 2) | (x & 3)];

// un tono de la paleta P según v (0 … P.length − 1), con trama ordenada en los pasos intermedios
const h_tono = (P, v, x, y) => { let l = Math.floor(v); if (v - l > h_bay(x, y)) l++; return P[l < 0 ? 0 : l >= P.length ? P.length - 1 : l]; };

// mezcla de dos colores (u 0–1)
const h_mezcla = (a, b, u) => { const r = (a & 255) + ((b & 255) - (a & 255)) * u, g = ((a >> 8) & 255) + (((b >> 8) & 255) - ((a >> 8) & 255)) * u, bl = ((a >> 16) & 255) + (((b >> 16) & 255) - ((a >> 16) & 255)) * u; return (0xff000000 | (Math.round(bl) << 16) | (Math.round(g) << 8) | Math.round(r)) >>> 0; };

// mezcla con trama: el paso de la mezcla se redondea a cuartos según la trama (para brumas y velos sin franjas)
const h_vela = (a, b, u, x, y) => { const q = Math.floor(u * 4 + h_bay(x, y)) / 4; return q <= 0 ? a : h_mezcla(a, b, Math.min(1, q)); };

const h_suave = (a, b, x) => { const u = Math.max(0, Math.min(1, (x - a) / (b - a))); return u * u * (3 - 2 * u); };

// ruido de valor suave (0–1) y su suma de tres octavas
function h_vr(x, y, k = 0) {
  const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
  const a = h(xi, yi, k), b = h(xi + 1, yi, k), c = h(xi, yi + 1, k), d = h(xi + 1, yi + 1, k);
  return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
}

const h_fbm = (x, y, k = 0) => h_vr(x, y, k) * 0.55 + h_vr(x * 2.1, y * 2.1, k + 1) * 0.3 + h_vr(x * 4.3, y * 4.3, k + 2) * 0.15;

// un fondo fijo: se pinta una vez por lienzo en un búfer de R.nuevo() y luego se copia entero en cada fotograma
const h_CACHE = new WeakMap();

function h_fijo(R, clave, dibuja) {
  let m = h_CACHE.get(R); if (!m) h_CACHE.set(R, (m = {}));
  if (!m[clave]) { const b = R.nuevo(), prev = R.usar(b); m[clave + '~'] = dibuja(R.buf); R.usar(prev); m[clave] = b; }
  R.copiar(m[clave]);
  return m[clave + '~'];
}

// oscurece (o aclara hacia c) un píxel ya pintado
const h_tinta = (R, x, y, c, u) => { if (x < 0 || x > 319 || y < 0 || y > 179) return; R.pset(x, y, h_mezcla(R.pget(x, y), c, u)); };

// una nube de lóbulos: modo 0 la pinta en tres tonos P = [sombra, cuerpo, luz] (luz arriba a la derecha, base plana);
// modo 1 pinta solo su sombra sobre lo que haya (oscurece). s es la escala; ymax recorta por abajo (el horizonte) y
// cielo(x, y), si se da, dice dónde hay cielo (la nube queda detrás de lo que no lo es)
function h_nube(R, cx, cy, s, sem, P, modo = 0, ymax = 179, cielo = null) {
  const n = 3 + Math.floor(h(sem, 1, 560) * 3), L = [];
  for (let k = 0; k < n; k++) { const u = n === 1 ? 0 : k / (n - 1) - 0.5; L.push([cx + u * 20 * s + (h(sem, k, 561) - 0.5) * 4 * s, cy - (1 - Math.abs(u) * 1.5) * 3 * s + (h(sem, k, 562) - 0.5) * 2 * s, (3.5 + h(sem, k, 563) * 3) * s * (1 - Math.abs(u) * 0.6)]); }
  const x0 = Math.floor(cx - 18 * s), x1 = Math.ceil(cx + 18 * s), y0 = Math.floor(cy - 11 * s), y1 = Math.min(ymax, Math.ceil(cy + 3 * s));
  for (let y = Math.max(0, y0); y <= y1; y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) {
    let best = 0, lu = 9; for (const [lx, ly, lr] of L) { const d = Math.hypot(x - lx, y - ly) / lr; if (1 - d > best) best = 1 - d; const dl = Math.hypot(x - lx - lr * 0.3, y - ly + lr * 0.45) / lr; if (dl < lu) lu = dl; }
    if (best <= h_bay(x, y) * 0.18 || y > cy + 2 * s || (cielo && !cielo(x, y))) continue;
    if (modo === 1) { h_tinta(R, x, y, h_PS.negro, 0.26); continue; }
    R.pset(x, y, lu < 0.5 ? P[2] : y > cy + 0.2 * s - h_bay(x, y) * s * 0.8 ? P[0] : P[1]);
  }
}

// un pájaro que planea (una «v» que bate a ratos)
function h_pajaro(R, x, y, t, sem) {
  const up = Math.sin(t * 6 + sem * 2) > 0.3, c = h_PS.pajaro; x = Math.round(x); y = Math.round(y);
  R.pset(x, y, c); R.pset(x - 1, y - (up ? 1 : 0), c); R.pset(x + 1, y - (up ? 1 : 0), c); R.pset(x - 2, y - (up ? 2 : 0), c); R.pset(x + 2, y - (up ? 2 : 0), c); R.pset(x - 3, y - (up ? 2 : -1), c); R.pset(x + 3, y - (up ? 2 : -1), c);
}

// una mata de drinn (hierba del desierto) que se mece: pie en (x, y), escala s
function h_mata(R, x, y, t, s, sem) {
  const n = 7, P = h_PS;
  for (let k = 0; k < n; k++) {
    const a = (k / (n - 1) - 0.5) * 1.6 + Math.sin(t * 2.2 + sem + k * 0.4) * 0.18, l = (5 + h(sem, k, 600) * 5) * s;
    const ex = x + Math.sin(a) * l, ey = y - Math.cos(a) * l;
    R.linea(Math.round(x + (k - 3) * 0.6), y, Math.round(ex), Math.round(ey), k % 3 === 0 ? P.drinnS : k % 3 === 1 ? P.drinn : P.drinnL);
  }
  R.linea(Math.round(x - 4 * s), y, Math.round(x + 4 * s), y, P.sombra);
}

// un bloque de cuarcita (la esquina de arriba a la izquierda en x, y; ancho w, alto hh): cara de arriba clara, cara de
// delante con capas, juntas y barniz con brillos, cara de sombra a la izquierda y su sombra en la arena
function h_bloque(R, x, y, w, hh, sem) {
  const Q = h_PE.cuarcita;
  for (let j = 0; j <= hh; j++) for (let i = 0; i <= w; i++) {
    const X = x + i, Y = y + j; if (X < 0 || X > 319 || Y > 179) continue;
    const borde = (i === 0 && j > 2) || (j === hh) || (i === w && j > 2);
    if (j <= 2 && (i < j || i > w - j + 1)) continue;   // las esquinas de arriba, gastadas
    let v = j <= 1 ? 4.4 : j === 2 ? 3.6 : 2.4 + (i / w) * 1.2 - (j / hh) * 0.8;
    if ((j + Math.floor(h(sem, Math.floor(i / 6), 601) * 3)) % 5 === 0 && j > 2) v -= 1.2;   // las capas
    if (h(X, Y, 602 + sem) < 0.05) v += 1.6;   // el barniz que brilla
    v += (h(X >> 1, Y >> 1, 603) - 0.5) * 0.8;
    R.pset(X, Y, borde ? Q[0] : h_tono(Q, v, X, Y));
  }
  R.linea(x - 2, y + hh + 1, x + w + 3, y + hh + 1, h_PS.sombra);
}

// el borde de la Tierra (y) en la columna x
const h_limbo = (x) => 24 + ((x - 160) / 160) ** 2 * 14;

// las crestas de los anillos: [radio, ancho, alto]
const h_ANILLOS = [[1.0, 0.05, 1.0], [0.9, 0.022, 0.55], [0.82, 0.016, 0.35], [0.72, 0.042, 0.95], [0.6, 0.02, 0.5], [0.46, 0.036, 0.9], [0.33, 0.02, 0.45], [0.21, 0.026, 0.6]];

function h_espacioFijo(B) {
  const P = h_PE, S = h_PS, alto = new Float32Array(320 * 180), mat = new Uint8Array(320 * 180), val = new Float32Array(320 * 180), aro = [];
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const i = y * 320 + x, yl = h_limbo(x);
    if (y < yl) {
      // el espacio y la atmósfera: la franja azul sobre el borde, más fina arriba; estrellas donde ya es negro
      const dy = yl - y; let v = 8.2 - dy * 0.95 - (dy > 3 ? 1.2 : 0);
      v = Math.max(v, 0.6 + (h_fbm(x * 0.05, y * 0.05, 520) - 0.5) * 0.8);
      B[i] = h_tono(P.espacio, v, x, y);
      const calma = (x > 268 && y < 50) || (x < 176 && y < 18);
      if (v < 1.6 && !calma && h(x, y, 521) < 0.012) B[i] = h(x, y, 522) < 0.6 ? S.estrB : S.estrA;
      mat[i] = 0; continue;
    }
    // el suelo, en perspectiva: gx a lo ancho y gy hacia el fondo (1 = el radio del anillo de fuera, unos 20 km)
    const d = y - yl, k = 274 / (d + 200), gx = ((x - 160) * k) / 95, gy = (k - 1) * 4.8 + 0.0;
    const r1 = Math.hypot(gx, gy), ox = 0.08 * Math.max(0, 1 - r1), oy = -0.05 * Math.max(0, 1 - r1);
    let r = Math.hypot((gx - ox) * 0.95, (gy - oy) * 1.06);
    r += (h_vr(gx * 3 + 7, gy * 3, 501) - 0.5) * 0.08 + (h_vr(gx * 9, gy * 9, 502) - 0.5) * 0.024;
    let cr = 0, main = false;
    for (const [R0, w, a] of h_ANILLOS) { let q = (r - R0) / w; q = q < 0 ? q / 0.65 : q / 1.25; if (q > -3 && q < 3) { const v = a * Math.exp(-q * q); if (v > cr) { cr = v; main = a > 0.85; } } }
    const fino = Math.sin(r * 95 + h_vr(gx * 4, gy * 4, 503) * 4) * 0.5 + 0.5;
    // las dunas: un mar de dunas lineales que entra por abajo a la derecha y otro poco por arriba a la izquierda
    let dm = h_suave(0, 0.35, gx * 0.55 - gy * 0.75 - 0.95 + (h_fbm(gx * 1.4, gy * 1.4, 510) - 0.5) * 0.9);
    dm = Math.max(dm, h_suave(0, 0.3, -gx * 0.5 + gy * 0.6 - 1.25 + (h_fbm(gx * 1.4 + 9, gy * 1.4, 512) - 0.5) * 0.9));
    if (r < 0.92) dm = 0; else if (r < 1.1) dm *= (r - 0.92) / 0.18;
    const ph = (gx * 0.72 + gy * 0.69) * 15 + h_fbm(gx * 2, gy * 2, 511) * 5, fr = ph - Math.floor(ph), duna = fr < 0.78 ? fr / 0.78 : (1 - fr) / 0.22;
    // los uadis: cauces secos que cruzan los anillos hacia fuera
    let uadi = false; const an = Math.atan2(gy, gx);
    if (r > 0.25 && r < 1.5) for (const [a0, sem] of [[0.55, 1], [2.6, 2], [-1.0, 4]]) { const da = Math.sin(an - a0 - 0.22 * Math.sin(r * 6 + sem) - 0.08 * Math.sin(r * 17 + sem)); if (r * Math.cos(an - a0) > 0 && Math.abs(r * da) < 0.005 + 0.004 * r) uadi = true; }
    const ruido = h_fbm(gx * 6, gy * 6, 504);
    alto[i] = cr * 1.1 + fino * 0.07 + duna * 0.45 * dm + ruido * 0.25;
    let m, v;
    if (uadi && dm < 0.5) { m = 6; v = 0; }
    else if (r < 0.16) { m = 1; v = 1.7 + (h_fbm(gx * 14, gy * 14, 505) - 0.5) * 3.4 + (h(x >> 1, y >> 1, 509) < 0.1 ? -1.2 : 0); }
    else if (cr > 0.42) { m = 2; v = 2 + cr * 1.2; if (main && cr > 0.7) aro.push(i); }
    else if (dm > 0.5) { m = 4; v = 1.3 + duna * 3.2 + (ruido - 0.5) * 0.8; }
    else if (r < 1.08) { m = 3; v = 2.4 + fino * 0.9 + (ruido - 0.5) * 1.2 - cr * 1.6; }
    else { m = 5; const hm = h_fbm(gx * 2.2, gy * 2.2, 508); v = 2.6 + (ruido - 0.5) * 2 + (h_vr(gx * 25, gy * 25, 506) - 0.5) * 0.8 + (hm > 0.56 ? -1.3 : hm < 0.4 ? 0.8 : 0); }
    mat[i] = m; val[i] = v;
  }
  // segunda pasada: la luz (del noroeste, arriba a la izquierda) según la pendiente, la bruma hacia el borde y el color
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const i = y * 320 + x, m = mat[i]; if (!m) continue;
    const ul = y > 0 && x > 0 && mat[i - 321] ? alto[i - 321] : alto[i], sh = (alto[i] - ul) * (m === 4 ? 9 : 7);
    let c;
    if (m === 6) c = h(x, y, 507) < 0.25 ? S.acacia : h_mezcla(S.uadi, h_tono(P.valle, 3, x, y), 0.35);
    else { const Pm = m === 1 ? P.nucleo : m === 2 ? P.cuarcita : m === 3 ? P.valle : m === 4 ? P.duna : P.meseta; c = h_tono(Pm, val[i] + sh + (h(x, y, 513) - 0.5) * 0.7, x, y); }
    const d = y - h_limbo(x), hz = h_suave(46, 0, d) * 0.85 + 0.08;
    B[i] = h_vela(c, S.bruma, hz, x, y);
  }
  return { aro };
}

function h_satelite(R, x, y, t) {
  const S = h_PS; x = Math.round(x); y = Math.round(y);
  // los dos paneles, con su rejilla que brilla al girar, y los brazos
  for (const s of [-1, 1]) {
    const a = x + s * 5, b = x + s * 15;
    R.linea(x + s * 3, y, a, y, S.satMarco);
    for (let i = Math.min(a, b); i <= Math.max(a, b); i++) for (let j = -2; j <= 2; j++) {
      const borde = j === -2 || j === 2 || i === a || i === b, rej = (i - x) % 3 === 0 || j === 0;
      R.pset(i, y + j, borde ? S.satMarco : rej ? S.satPanelL : (Math.sin(t * 3 + i * 0.5) > 0.7 ? S.satPanelL : S.satPanel));
    }
  }
  // el cuerpo de lámina dorada, con su luz y su sombra, la antena y el destello
  R.rect(x - 2, y - 2, x + 2, y + 2, S.satCuerpo); R.rect(x - 2, y + 1, x + 2, y + 2, S.satCuerpoS); R.pset(x - 1, y - 1, S.satCuerpoL); R.pset(x + 1, y, S.satCuerpoL);
  R.linea(x, y - 3, x, y - 5, S.satMarco); R.pset(x - 1, y - 6, S.estrA); R.pset(x, y - 6, S.estrA); R.pset(x + 1, y - 6, S.satMarco);
  if (Math.sin(t * 2.3) > 0.93) { R.pset(x + 13, y - 3, S.estrA); R.pset(x + 12, y - 3, S.estrA); R.pset(x + 14, y - 3, S.estrA); R.pset(x + 13, y - 4, S.estrA); R.pset(x + 13, y - 2, S.estrA); }
}

function h_espacio(R, t, o) {
  const S = h_PS, F = h_fijo(R, 'sahara-espacio', h_espacioFijo);
  // estrellas que titilan
  for (let k = 0; k < 18; k++) { const x = Math.floor(h(k, 1, 530) * 320), y = Math.floor(h(k, 2, 530) * 22); if (y > h_limbo(x) - 6 || (x > 268 && y < 50) || (x < 176 && y < 18)) continue; if (Math.sin(t * (2 + h(k, 3, 530) * 3) + k) > 0.6) R.pset(x, y, S.estrA); }
  // la nube de polvo que avanza por abajo a la izquierda
  const px = -40 + ((t * 5) % 200);
  for (let y = 140; y < 180; y++) for (let x = Math.max(0, Math.floor(px - 50)); x < Math.min(320, px + 60); x++) {
    const n = h_fbm((x - t * 5) * 0.05, y * 0.08, 531) * Math.exp(-(((x - px) / 50) ** 2) - (((y - 165) / 18) ** 2));
    if (n > 0.12) R.pset(x, y, h_vela(R.pget(x, y), S.polvo, Math.min(0.7, n * 1.4), x, y));
  }
  // nubecillas a tres alturas (tres velocidades), con su sombra en el suelo (más abajo y a la derecha)
  for (let k = 0; k < 6; k++) {
    const y = 60 + h(k, 1, 532) * 105, s = 0.45 + ((y - 50) / 130) * 0.5, v = 1.5 + (k % 3) * 1.6, x = ((h(k, 2, 532) * 420 + t * v) % 420) - 50;
    h_nube(R, x + 6 * s, y + 9 * s, s, k + 40, h_PE.nube, 1); h_nube(R, x, y, s, k + 40, h_PE.nube, 0);
  }
  // el avión con su estela (y la sombra de la estela en el suelo)
  const u = ((t * 0.045) % 1), ax = 330 - u * 380, ay = 150 - u * 90;
  for (let i = 4; i < 70; i++) { const ex = Math.round(ax + i * 0.97), ey = Math.round(ay + i * 0.23 + i * 0.0); if (i > 40 && (i + ex) % 3 === 0) continue; R.pset(ex + 4, ey + 6, h_mezcla(R.pget(ex + 4, ey + 6), S.negro, 0.2)); R.pset(ex, ey, h_mezcla(R.pget(ex, ey), S.estela, i < 30 ? 0.9 : 0.55)); }
  R.pset(Math.round(ax), Math.round(ay), S.estrA); R.pset(Math.round(ax) + 1, Math.round(ay), S.satMarco);
  // el brillo dorado que recorre las crestas grandes
  const re = o.resalta ?? 0;
  if (re > 0 && F) for (const i of F.aro) { const x = i % 320, y = (i / 320) | 0; const w = 0.5 + 0.5 * Math.sin(Math.atan2(y - 98, (x - 160) * 0.6) * 2 - t * 4); if (w * re > 0.35 + h_bay(x, y) * 0.4) R.pset(x, y, w > 0.8 ? S.oroL : S.oro); }
  // el satélite que cruza
  let sat = null;
  if (o.satelite !== false) {
    const us = typeof o.satelite === 'number' ? o.satelite : ((t + 2) / 14) % 1;
    sat = [Math.round(-30 + us * 380), Math.round(64 - us * 13)];
    if (sat[0] > -20 && sat[0] < 340) h_satelite(R, sat[0], sat[1], t);
  }
  return { encuadre: 'espacio', camara: 'general', suelo: 180, libre: [20, 300], centro: H_ESP.centro, horizonte: H_ESP.horizonte, anillos: { x0: 50, x1: 272, y0: 52, y1: 170 }, sat };
}

// el perfil de arriba de la cresta de delante (izquierda) y de la del fondo
const h_crestaP = (x) => { if (x > 106) return 999; const c = Math.floor((x + 3) / 11), u = ((x + 3) % 11) / 11, esq = u < 0.12 ? 2 : u > 0.9 ? 1 : 0; return Math.round(56 + (x / 104) ** 1.7 * 98 - h(c, 0, 566) * 7 + esq + (h(x >> 1, 1, 567) < 0.2 ? 1 : 0)); };

const h_crestaF = (x) => 74 + 6 * Math.sin(x * 0.011 + 0.4) + (h_fbm(x * 0.03, 1, 540) - 0.5) * 10 + (h(Math.floor(x / 5), 0, 541) - 0.5) * 2 + h_suave(196, 290, x) * 34;

const h_pieF = (x) => 109 + h_fbm(x * 0.04, 2, 542) * 4;

const h_lejos = (x) => 86 + 2.5 * Math.sin(x * 0.013 + 1) + (h_fbm(x * 0.03, 0, 543) - 0.5) * 5;

function h_cercaFijo(B) {
  const P = h_PE, S = h_PS, Q = P.cuarcita, mascara = new Uint8Array(320 * 180);
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const i = y * 320 + x;
    // el cielo tramado: más hondo arriba, la calima cálida abajo y el halo del sol
    const ds = Math.hypot(x - 232, y - 28);
    let v = 9 - (y / 96) * 9 + (h_fbm(x * 0.02, y * 0.05, 544) - 0.5) * 0.8;
    v = 9 - v; v += Math.max(0, 2.2 - ds / 16);
    if (x > 268 && y < 50) v = v * 0.6 + 2.4 * 0.4;
    let c = h_tono(P.cielo, v, x, y);
    if (ds < 6.5) c = S.sol; else if (ds < 8) c = S.solH;
    // el anillo exterior, lejos, azulado por la bruma, con sus estratos tenues
    const yl = h_lejos(x);
    if (y >= yl && y < 98) { const e = (y - yl + x * 0.03) % 4 < 1 ? -0.6 : 0; c = h_tono(h_LEJOS, 2.4 + e + (h_fbm(x * 0.09, 4, 545) - 0.5) * 1.6 - (y - yl) * 0.05, x, y); }
    // la siguiente cresta: estratos que se inclinan, cárcavas, juntas y el filo de luz arriba
    const yt = h_crestaF(x), yb = h_pieF(x);
    if (y >= yt && y < yb) {
      const z = y - yt, cap = Math.floor((y + x * 0.05) / 3.2), dura = cap % 3 !== 1, carc = h_fbm(x * 0.09, cap * 0.3, 546);
      let w = (dura ? 2.4 : 3.6) + (carc - 0.5) * 2.4 + (z < 2 ? 1.6 : 0) - z * 0.02;
      if (h(Math.floor(x / 6 + h(cap, 1, 547) * 3), cap, 548) < 0.2 && (x % 6) === 0) w -= 1.4;
      c = h_vela(h_tono(Q, w, x, y), S.bruma, 0.22, x, y);
    }
    // el pedregal al pie
    if (y >= yb && y < yb + 11) { const g = h_fbm(x * 0.09, y * 0.25, 549), u = (y - yb) / 11; c = g > 0.55 - u * 0.2 ? h_tono(Q, 2.4 + (g - 0.5) * 2, x, y) : h_tono(P.duna, 3 + (g - 0.4) * 2 - (1 - u) * 0.8, x, y); c = h_vela(c, S.bruma, 0.12, x, y); }
    // el valle: arena con ondas de viento en perspectiva, manchas de grava y la calima a lo lejos
    if (y >= yb + 11 || (y >= 97 && (yt >= yb || y < yt))) {
      const vz = 700 / (y - 96), ph = vz * 0.55 + Math.sin(x * 0.015 + vz * 0.05) * 1.2 + h_fbm(x * 0.02, vz * 0.1, 551) * 2, fr = ph - Math.floor(ph);
      const gr = h_fbm(x * 0.012 * (y - 90) / 40, vz * 0.12, 558);
      let w = 3.2 + (h_fbm(x * 0.03, y * 0.08, 552) - 0.5) * 1.2 + (y - 120) * 0.012 + (gr > 0.58 ? -1.1 : gr < 0.38 ? 0.7 : 0);
      if (gr > 0.58 && h(x, y, 559) < 0.25) w -= 1.2;
      if (fr < 0.1) w += 1.1; else if (fr < 0.2) w -= 1;
      c = h_vela(h_tono(P.duna, w, x, y), S.brumaC, h_suave(150, 100, y) * 0.5, x, y);
    }
    // la cresta de delante: losas en capas inclinadas con juntas, barniz con brillos, y el filo de luz
    const yp = h_crestaP(x);
    if (y >= yp) {
      // capas de grosor desigual que se ondulan, juntas oblicuas que no siempre cortan, bordes gastados
      const yc = y - x * 0.32 + Math.sin(x * 0.045) * 4 + (h_fbm(x * 0.04, y * 0.04, 568) - 0.5) * 9;
      let capa = 0, b0 = 0; while (b0 + 10 + h(capa, 3, 553) * 14 < yc + 60) { b0 += 10 + h(capa, 3, 553) * 14; capa++; }
      const grosor = 10 + h(capa, 3, 553) * 14, ly = yc + 60 - b0, sep = 22 + h(capa, 2, 553) * 26, jx = (x + y * 0.5 + (h_vr(y * 0.15, capa, 572) - 0.5) * 6 + h(capa, 1, 553) * 30) / sep, jc = Math.floor(jx), jf = jx - jc, junta = h(jc, capa, 569) < 0.6;
      // la forma: cada bloque abombado (más luz arriba a la derecha, de cara al sol) y los cantos redondeados
      const bx = junta ? Math.min(jf, 1 - jf) * sep : 99, by = Math.min(ly, grosor - ly), canto = Math.min(bx, by);
      let w = 2.1 + (h_fbm(x * 0.12, y * 0.12, 554) - 0.5) * 1.4 + (h_fbm(x * 0.035, y * 0.035, 570) - 0.5) * 2.2 + (x / 104) * 0.5 - (ly / grosor) * 1.2 + (junta ? (jf - 0.5) * 0.8 : 0);
      if (ly < 1) w += 2.2; else if (ly < 2.5) w += 1.1; else if (ly > grosor - 1.5) w = 0.4;
      if (junta && jf < 0.05) w = 0.3; else if (junta && jf < 0.1) w += 1;
      if (canto < 2.5 && bx < 5 && by < 5) w -= 1;   // el hueco que deja el canto gastado
      if (h_vr(x * 0.5, y * 0.09, 571) > 0.8 && ly > 3) w -= 0.9;   // los chorretones del barniz del desierto
      if (y - yp < 1) w = 5; else if (y - yp < 2) w = 4;
      c = h_tono(Q, w, x, y); if (h(x, y, 555) < 0.03 && w > 1) c = Q[5];
      mascara[i] = 1;
    }
    B[i] = c;
  }
  // los bloques del pedregal al pie de la cresta del fondo: cantos redondeados con su luz arriba a la derecha y su sombra
  for (let k = 0; k < 90; k++) {
    const x = Math.floor(h(k, 1, 593) * 320), yb = h_pieF(x); if (h_crestaF(x) >= yb) continue;
    const y = Math.round(yb + 1 + h(k, 2, 593) * 9), r = 1 + Math.floor(h(k, 3, 593) * 2.2);
    for (let j = -r; j <= 0; j++) for (let i = -r - 1; i <= r + 1; i++) { if ((i * i) / ((r + 1.2) ** 2) + (j * j) / ((r + 0.4) ** 2) > 1) continue; const X = x + i, Y = y + j; if (X < 0 || X > 319) continue; B[Y * 320 + X] = h_vela(i >= 0 && j <= -r + 1 ? Q[4] : j === 0 || i < -r ? Q[1] : Q[2], S.bruma, 0.12, X, Y); }
    for (let i = -r - 2; i <= r; i++) if (x + i >= 0 && x + i < 320) B[(y + 1) * 320 + x + i] = h_mezcla(B[(y + 1) * 320 + x + i], S.negro, 0.3);
  }
  // piedras del pedregal del valle (más grandes cuanto más cerca), con su luz arriba a la derecha y su sombra
  for (let k = 0; k < 190; k++) {
    const x = Math.floor(h(k, 1, 556) * 320), y = Math.floor(122 + h(k, 2, 556) ** 0.8 * 56);
    if (mascara[y * 320 + x] || h_fbm(x * 0.03, y * 0.06, 557) < 0.45) continue;
    const s = y > 160 ? 2 : y > 140 ? 1 : 0;
    for (let j = -s; j <= 0; j++) for (let i = -s; i <= s; i++) { const X = x + i, Y = y + j; if (X < 0 || X > 319) continue; B[Y * 320 + X] = i > 0 && j < 0 ? Q[4] : j === -s ? Q[3] : Q[2]; }
    if (x - s - 1 >= 0) B[y * 320 + x - s - 1] = S.sombra;
  }
  return { mascara };
}

// pinta solo donde no tapa la cresta de delante
const h_detras = (R, m, x, y, c) => { x = Math.round(x); y = Math.round(y); if (x < 0 || x > 319 || y < 0 || y > 179 || m[y * 320 + x]) return; R.pset(x, y, c); };

// un camello de perfil (mirando a dir), patas en y (unos 17 px de alto y 20 de largo), con su contorno oscuro para que
// se lea sobre la arena: cabeza, cuello en curva, joroba con la luz arriba, la tripa en sombra, la cola y las patas
// largas y finas que se alternan al andar (la cabeza cabecea); con fardo (una manta de color con su carga) o sin él
const h_CAMELLO = ['..DDD...............', '.DMMLD..............', 'DMMMMD..............', 'DDDSMD..............', '...DMMD.......DDD....', '....DMMD....DDLLLD...', '.....DMMDDDDLLLLLMD..', '.....DMMLLLLLMMMMMMD.', '.....DMMMMMMMMMMMMMMD', '......DMMMMMMMMMMMMSD', '......DSSSSSSSSSSSSDD', '.......DD........DD..'];

function h_camello(R, m, x, y, t, dir, sem, fardo) {
  const S = h_PS, P = (dx, dy, c) => h_detras(R, m, x - dir * (dx - 10), y + dy, c), f = t * 3 + sem, a = Math.sin(f), cb = Math.sin(f * 2) > 0.3 ? 1 : 0;
  for (let i = 4; i <= 20; i++) P(i, 0, S.sombra);
  // las patas: dos delanteras y dos traseras que se alternan (la de atrás de cada par, más oscura)
  for (const [px, ph, c] of [[7, a, S.camelloD], [9, -a, S.camelloS], [16, -a, S.camelloD], [18, a, S.camelloS]]) { const d = Math.round(ph * 1.4); for (let j = 1; j <= 5; j++) P(px + Math.round((d * (5 - j)) / 5), -j, c); P(px + d, -1, S.camelloD); }
  for (let j = 0; j < h_CAMELLO.length; j++) for (let i = 0; i < 20; i++) {
    const ch = h_CAMELLO[j][i]; if (ch === '.') continue;
    let c = ch === 'L' ? S.camelloL : ch === 'S' ? S.camelloS : ch === 'D' ? S.camelloD : S.camello;
    if (fardo && ch !== 'D' && j >= 5 && j <= 7 && i >= 11 && i <= 17) c = (i + j) % 3 ? fardo : S.fardoA;
    P(i, -17 + j + (i < 6 && j < 5 ? cb : 0), c);
  }
  if (fardo) { for (let i = 13; i <= 15; i++) P(i, -13, S.fardoA); P(14, -14, S.camelloD); }
}

// el camellero, de azul índigo con turbante y su contorno oscuro (unos 13 px), que tira del ronzal y anda
function h_camellero(R, m, x, y, t, dir) {
  const S = h_PS, P = (dx, dy, c) => h_detras(R, m, x - dir * dx, y + dy, c), pa = Math.sin(t * 4) > 0 ? 1 : 0;
  for (let i = -2; i <= 4; i++) P(i, 0, S.sombra);
  // las piernas que se alternan, la túnica que se abre abajo, el brazo atrás con el ronzal y la cabeza con turbante y velo
  P(0 + pa, -1, S.camelloD); P(2 - pa, -1, S.camelloD); P(0 + pa, -2, S.piel); P(2 - pa, -2, S.piel);
  const ancho = [[-1, 3], [-1, 3], [0, 3], [0, 2], [0, 2], [0, 2]];
  for (let j = 3; j <= 8; j++) { const [a, b] = ancho[j - 3]; for (let i = a - 1; i <= b + 1; i++) P(i, -j, i < a || i > b ? S.camelloD : i === a ? S.indigoL : S.indigo); }
  P(3, -7, S.indigo); P(4, -6, S.indigo); P(5, -5, S.piel); P(4, -7, S.camelloD); P(5, -6, S.camelloD);
  P(0, -9, S.camelloD); P(1, -9, S.piel); P(2, -9, S.camelloD);
  for (let i = -1; i <= 3; i++) { P(i, -10, i === -1 || i === 3 ? S.camelloD : i === 0 ? S.piel : S.indigoL); P(i, -11, i === -1 || i === 3 ? S.camelloD : S.indigo); P(i, -12, i === -1 || i === 3 ? S.camelloD : S.indigoL); P(i, -13, S.camelloD); }
  P(-1, -10, S.camelloD); P(-1, -10, S.piel);
}

// el todoterreno lejano (mirando a la derecha, unos 13 × 8 px): carrocería clara con su sombra, cristales, baca con
// bidones, rueda de repuesto atrás, faro y ruedas; da botes
function h_coche(R, m, x, y, t) {
  const S = h_PS, P = (dx, dy, c) => h_detras(R, m, x + dx, y + dy, c), b = Math.sin(t * 9) > 0.6 ? 1 : 0;
  for (let i = -1; i <= 13; i++) P(i, 0, S.sombra);
  for (let i = 0; i <= 12; i++) for (let j = 2; j <= 4; j++) P(i, -j - b, j === 4 ? S.coche : j === 2 ? S.cocheS : i % 4 === 0 ? S.cocheS : S.coche);
  for (let i = 1; i <= 8; i++) { P(i, -5 - b, S.coche); P(i, -6 - b, i === 1 || i === 5 || i === 8 ? S.coche : S.cristal); P(i, -7 - b, S.coche); }
  for (let i = 2; i <= 7; i++) P(i, -8 - b, i % 2 ? S.fardoR : S.cocheS);
  P(-1, -3 - b, S.rueda); P(-1, -4 - b, S.rueda); P(12, -3 - b, S.oroL);
  for (const wx of [2, 9]) { P(wx, -1, S.rueda); P(wx + 1, -1, S.rueda); P(wx, -2, S.rueda); P(wx + 1, -2, S.rueda); }
}

function h_cerca(R, t, o) {
  const P = h_PE, S = h_PS, { mascara: m } = h_fijo(R, 'sahara-cerca', h_cercaFijo);
  // el calor: las filas del horizonte tiemblan
  const fila = new Uint32Array(320);
  for (let y = 84; y < 108; y++) { const s = Math.round(Math.sin(y * 1.3 + t * 7) * 0.7 * (h(y, Math.floor(t * 4), 560) > 0.5 ? 1 : 0)); if (!s) continue; for (let x = 0; x < 320; x++) fila[x] = R.pget(Math.min(319, Math.max(0, x + s)), y); for (let x = 108; x < 320; x++) R.pset(x, y, fila[x]); }
  // cirros altos y cúmulos a tres velocidades, solo en el cielo
  for (let k = 0; k < 3; k++) { const x = ((h(k, 1, 561) * 500 + t * 1.2) % 500) - 90, y = 18 + k * 9; for (let i = 0; i < 70; i++) { const X = Math.round(x + i), Y = Math.round(y + Math.sin(i * 0.08 + k) * 2); if ((i + Y) % 2 && i % 9 > 1 && X > 0 && X < 320 && Y < h_crestaF(X) - 1) R.pset(X, Y, i % 7 < 3 ? P.nube[1] : P.nube[0]); } }
  for (let k = 0; k < 5; k++) {
    const sp = [2, 3.5, 5.5][k % 3], s = [1.1, 1.4, 1.75][k % 3], x = ((h(k, 2, 562) * 460 + t * sp) % 460) - 70, y = 40 + (k % 3) * 7 + h(k, 3, 562) * 5;
    h_nube(R, x, y, s, k + 70, P.nube, 0, 66);
  }
  // un banco de cúmulos grandes bajo, que asoma por detrás de las crestas
  const esCielo = (x, y) => y < h_lejos(x) - 1 && y < h_crestaF(x) - 1;
  for (let k = 0; k < 3; k++) { const x = ((h(k, 4, 562) * 520 + t * 1.4) % 520) - 100; h_nube(R, x, 74 + k * 3, 2.3 - k * 0.3, k + 80, P.nube, 0, 96, esCielo); }
  // dos milanos que planean en círculos
  for (let k = 0; k < 2; k++) { const a = t * 0.5 + k * 2.6; h_pajaro(R, 150 + Math.cos(a) * (34 - k * 8) + k * 30, 46 + Math.sin(a) * 9 + k * 6, t, k); }
  // el todoterreno lejos, con su polvareda
  let coche = null;
  if (o.coche !== false) {
    const cx = 100 + ((t * 10 + 90) % 260), cy = 120; coche = [Math.round(cx), cy];
    for (let k = 0; k < 14; k++) { const a = k * 0.35 + ((t * 10) % 3.5) / 10, dx = -3 - a * 16, dy = -1 - a * 5 - Math.sin(k) * 1.5; if (h(k, Math.floor(t * 6), 563) < 0.25 + a * 0.15) continue; for (let i = 0; i < 2 + a * 2; i++) { const X = Math.round(cx + dx - i), Y = Math.round(cy + dy + (i % 2)); if (X >= 0 && X < 320 && !m[Y * 320 + X]) R.pset(X, Y, h_mezcla(R.pget(X, Y), S.polvo, Math.max(0.15, 0.75 - a * 0.25))); } }
    h_coche(R, m, Math.round(cx), cy, t);
  }
  // el remolino de polvo, lejos a la derecha
  const rx = 228 + Math.sin(t * 0.35) * 22;
  for (let j = 0; j < 26; j++) { const w = 1 + j * 0.22, yy = 132 - j; for (let k = 0; k < 2; k++) { const X = Math.round(rx + Math.sin(t * 9 + j * 0.7 + k * 3) * w + j * 0.15); h_detras(R, m, X, yy, h_mezcla(R.pget(X, yy), S.polvo, 0.55 - j * 0.015)); } }
  // la acacia, que se mece un poco
  const ax = 300, ay = 134, sw = Math.round(Math.sin(t * 1.1) * 0.7);
  for (let i = -10; i <= 12; i++) if (h(i, 0, 565) < 0.8) R.pset(ax + i, ay, S.sombra);
  R.linea(ax, ay, ax + 1, ay - 10, S.camelloS); R.linea(ax + 1, ay - 9, ax + 1, ay - 3, S.camello); R.linea(ax + 1, ay - 10, ax - 5, ay - 16, S.camelloS); R.linea(ax + 1, ay - 10, ax + 7, ay - 16, S.camelloS); R.linea(ax, ay - 12, ax + 1, ay - 17, S.camelloS);
  for (let i = -14; i <= 14; i++) for (let j = 0; j < 6; j++) { if (Math.abs(i) > 14 - j * 0.6 - (j === 0 ? 3 : 0) || (j === 5 && h(i, 5, 564) < 0.5)) continue; const X = ax + i + (j < 3 ? sw : 0), Y = ay - 22 + j; R.pset(X, Y, j === 0 || (j === 1 && h(X, Y, 564) < 0.5) ? S.acaciaL : j > 3 ? S.acaciaS : h(X, Y, 564) < 0.25 ? S.acaciaL : S.acacia); }
  // la caravana: un camellero y tres camellos con fardos, que van despacio hacia la izquierda
  let caravana = null;
  if (o.caravana !== false) {
    const x0 = 236 - ((t * 3.5) % 420) + (t * 3.5 % 420 > 150 ? 420 : 0); caravana = [Math.round(x0), 140];
    h_camellero(R, m, Math.round(x0), 140, t, -1);
    for (let k = 0; k < 3; k++) {
      const x = Math.round(x0 + 18 + k * 24);
      // el ronzal: del camellero (o de la cola del camello de delante) a la cabeza de este camello
      const [rx, ry] = k === 0 ? [Math.round(x0) + 5, 134] : [x - 24 + 10, 131];
      if (rx > 108) for (let i = 0; i <= 6; i++) h_detras(R, m, lerp(rx, x - 10, i / 6), lerp(ry, 125, i / 6) + (i > 1 && i < 5 ? 1 : 0), S.camelloD);
      h_camello(R, m, x, 140, t, -1, k * 1.7, [S.fardoR, S.indigoL, null][k]);
    }
  }
  // matas de drinn que se mecen y la arena que corre a ras de suelo
  for (const [x, y, s, sem] of [[142, 152, 0.7, 1], [214, 146, 0.6, 2], [286, 158, 0.9, 3], [180, 176, 1.1, 4], [124, 132, 0.45, 5]]) h_mata(R, x, y, t, s, sem);
  for (let k = 0; k < 12; k++) { const x = ((h(k, 1, 565) * 340 + t * 45) % 340) - 10, y = 136 + h(k, 2, 565) * 42; for (let i = 0; i < 6; i += 2) h_detras(R, m, x - i, y, S.arenaL); }
  return { encuadre: 'espacio', camara: 'cerca', suelo: 160, libre: [104, 300], roca: [96, 146], sol: [232, 28], acacia: [300, 134], caravana, coche, horizonte: 97 };
}

const H_CUP = { y0: 52, f: 200, camH: 120, Zc: 400, Rd: 160, Hd: 150, th: 15 };

function h_cupulaFijo(B) {
  const P = h_PE, S = h_PS;
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const i = y * 320 + x, ds = Math.hypot(x - 238, y - 24);
    let v = (y / 54) * 8.5 + (h_fbm(x * 0.02, y * 0.05, 570) - 0.5) * 0.8 + Math.max(0, 2.2 - ds / 15);
    if (x > 268 && y < 50) v = v * 0.7 + 1.5;
    let c = h_tono(P.cielo, v, x, y);
    if (ds < 6.5) c = S.sol; else if (ds < 8) c = S.solH;
    // las mesetas lejanas en el horizonte, con su cantil en sombra
    const ym = 44 + Math.round((h_fbm(x * 0.02, 5, 571) > 0.5 ? -4 : 2) + h_fbm(x * 0.06, 6, 572) * 3);
    if (y >= ym && y <= 56) c = h_tono(h_MESAS, y - ym < 2 ? 3 : 1.6 + (h_fbm(x * 0.15, y * 0.2, 573) - 0.5) * 1.5, x, y);
    B[i] = c;
  }
}

// la altura del terreno en (X, Z) para la cúpula: sube (rise), se gasta (ero); devuelve [altura, material, capa]
function h_cupulaAlto(X, Z, rise, ero, out) {
  const C = H_CUP, dz = Z - C.Zc;
  let r = Math.hypot(X * 0.97, dz * 1.04) / C.Rd;
  const ph = X * 0.04 + Z * 0.022 + h_vr(X * 0.004, Z * 0.004, 588) * 4, fd = ph - Math.floor(ph), llano = h_vr(X * 0.03, Z * 0.03, 574) * 3 + (Z < 1500 ? h_vr(X * 0.18, Z * 0.18, 575) * 0.8 : 0.4) + (fd < 0.8 ? fd / 0.8 : (1 - fd) / 0.2) * 2.2 * h_suave(0.4, 0.7, h_vr(X * 0.006, Z * 0.006, 589));
  out[1] = 0; out[2] = 0;
  if (r >= 1 || rise <= 0) { out[0] = llano; return; }
  r += (h_vr(X * 0.03 + 3, Z * 0.03, 576) - 0.5) * 0.07;
  const D = C.Hd * rise * Math.max(0, 1 - r * r) ** 1.6, L = C.Hd * rise * (1 - 0.93 * ero);
  let S = Math.min(D, L);
  const q = D - S, k = Math.floor(q / C.th), fr = q / C.th - k;
  if (q > 0.5) { if (k % 2 === 1) S += C.th * 0.3 * ero * Math.sin(Math.PI * fr); else S -= C.th * 0.12 * ero * Math.sin(Math.PI * fr); }
  out[0] = llano * (1 - Math.min(1, D / 6)) + S + h_vr(X * 0.3, Z * 0.3, 577) * 0.8;
  out[1] = q > 0.5 ? (k % 2 === 1 ? 2 : 3) : 1; out[2] = k; out[3] = r;
}

function h_cupula(R, t, o) {
  const P = h_PE, S = h_PS, C = H_CUP, cu = Math.max(0, Math.min(1, o.cupula ?? 1));
  const rise = h_suave(0, 0.3, cu), ero = h_suave(0.3, 1, cu), lapso = cu * 500;
  h_fijo(R, 'sahara-cupula', h_cupulaFijo);
  // nubes de tres tonos a tres velocidades, que corren con el lapso de tiempo
  for (let k = 0; k < 6; k++) { const sp = [2, 3.5, 5][k % 3], x = ((h(k, 1, 578) * 480 + t * sp + lapso * (0.6 + (k % 3) * 0.3)) % 480) - 80, y = 18 + (k % 3) * 8 + h(k, 2, 578) * 5; h_nube(R, x, y, [0.7, 0.9, 1.1][k % 3], k + 90, P.nube, 0, 44); }
  // el terreno, de delante atrás, columna a columna (cada muestra tapa lo de detrás)
  const out = [0, 0, 0, 0], N = 340, prevA = new Float32Array(N), curA = new Float32Array(N);
  const Ps = [null, h_TAPA, P.cuarcita, P.valle];
  for (let x = 0; x < 320; x++) {
    let ymax = 180, z = 200, n = 0;
    while (z < 6000 && n < N) {
      const X = ((x - 160) * z) / C.f; h_cupulaAlto(X, z, rise, ero, out);
      const a = out[0], mt = out[1], ys = Math.round(C.y0 + ((C.camH - a) * C.f) / z);
      curA[n] = a;
      if (ys < ymax) {
        const lado = x > 0 ? a - prevA[n] : 0, frente = n > 0 ? a - curA[n - 1] : 0;
        let cv;
        if (mt === 0) {
          // el llano: arena con ondas, piedras, y la sombra de la cúpula a la derecha
          const hc = C.Hd * rise * (1 - 0.93 * ero), sombra = X > 0 && Math.hypot(X - hc * 0.7, (z - C.Zc) * 1.04) < C.Rd * 0.95;
          let v = 2.7 + lado * 1.2 + frente * 0.2 + (h_vr(X * 0.4, z * 0.1, 579) - 0.5) * 0.8 - (sombra ? 1.4 : 0) - (h_vr(X * 0.02, z * 0.02, 590) > 0.62 ? 0.9 : 0);
          cv = v;
        } else {
          const base = mt === 1 ? 2.8 : mt === 2 ? 1.9 + (out[2] % 4 === 1 ? 0.5 : 0) : 3.4;
          let v = base + lado * (mt === 1 ? 0.9 : 0.45) + frente * 0.1;
          if (mt === 1) { const an = Math.atan2(z - C.Zc, X), gr = Math.abs(Math.sin(an * 7 + h_vr(X * 0.03, z * 0.03, 581) * 3)); if (rise > 0.5 && out[3] > 0.15 && gr < 0.06 * rise) v -= 2; else v += (h_vr(X * 0.15, z * 0.15, 591) - 0.5) * 1.2 + (Math.sin(out[3] * 46 + h_vr(X * 0.05, z * 0.05, 592) * 2.5) > 0.82 ? -0.8 : 0); }   // las grietas que abre al subir
          cv = v;
        }
        const hz = h_suave(600, 4500, z) * 0.85;
        for (let y = Math.max(0, ys); y < ymax; y++) R.pset(x, y, h_vela(h_tono(Ps[mt] ?? P.duna, cv + (y - ys) * 0.02, x, y), S.brumaC, hz, x, y));
        ymax = ys;
      }
      z += 0.6 + z * 0.017; n++;
    }
    prevA.set(curA);
  }
  // mientras sube: el polvo al pie; mientras se gasta: la nube que descarga, las ráfagas de arena y lo que se lleva
  if (rise > 0 && rise < 1) for (let k = 0; k < 40; k++) { const a = h(k, 1, 582) * Math.PI * 2, X = Math.cos(a) * C.Rd * (1 + h(k, 2, 582) * 0.15), Z = C.Zc + Math.sin(a) * C.Rd, ys = C.y0 + (C.camH * C.f) / Z - ((t * 6 + k) % 6); const xs = 160 + (X * C.f) / Z; h_tinta(R, Math.round(xs), Math.round(ys), S.polvo, 0.6); h_tinta(R, Math.round(xs) + 1, Math.round(ys), S.polvo, 0.4); }
  if (ero > 0 && ero < 1) {
    const lluvia = Math.max(0, Math.sin(ero * Math.PI * 3)), nx = 120 + Math.sin(ero * 6) * 40;
    if (lluvia > 0.1) {
      h_nube(R, nx, 26, 1.5, 7, P.nubeG, 0, 50); h_nube(R, nx + 26, 30, 1.2, 8, P.nubeG, 0, 50);
      for (let k = 0; k < 50 * lluvia; k++) { const x = Math.round(nx - 20 + h(k, 1, 583) * 64), y0 = 32 + ((t * 120 + h(k, 2, 583) * 90) % 90); R.linea(x, Math.round(y0), x - 1, Math.round(y0 + 4), h_mezcla(R.pget(x, Math.round(y0)), hex('#cfe0f0'), 0.7)); }
    }
    for (let k = 0; k < 18; k++) { const x = ((h(k, 3, 584) * 360 + t * 140) % 360) - 20, y = 70 + h(k, 4, 584) * 85; for (let i = 0; i < 10; i += 1) if ((i + k) % 3) h_tinta(R, Math.round(x - i), Math.round(y + Math.sin((x - i) * 0.05) * 2), S.arenaL, 0.5); }
  }
  // la loma de delante: arena con ondas, piedras y matas (donde se plantan los personajes)
  for (let x = 0; x < 320; x++) {
    const yc = Math.round(165 + 2 * Math.sin(x * 0.025 + 1) + (h_fbm(x * 0.05, 7, 585) - 0.5) * 3);
    for (let y = Math.max(0, yc); y < 180; y++) {
      const ph = (x * 0.09 + Math.sin(y * 0.4) * 0.8 + y * 0.3), fr = ph - Math.floor(ph);
      let v = (y - yc < 1 ? 5 : 3.4 - (y - yc) * 0.05) + (fr < 0.15 ? 0.9 : fr < 0.3 ? -0.8 : 0) + (h_fbm(x * 0.1, y * 0.1, 586) - 0.5) * 0.8;
      R.pset(x, y, h_tono(P.duna, v, x, y));
    }
  }
  for (let k = 0; k < 14; k++) { const x = Math.floor(h(k, 1, 587) * 320), y = 170 + Math.floor(h(k, 2, 587) * 9), s = 1 + (k % 2); R.rect(x - s, y - s, x + s, y, P.cuarcita[2]); R.pset(x + s, y - s, P.cuarcita[4]); R.linea(x - s - 1, y + 1, x + s, y + 1, S.sombra); }
  for (const [x, s, sem] of [[64, 0.8, 21], [150, 0.6, 22], [238, 0.75, 23]]) h_mata(R, x, 170, t, s, sem);
  return { encuadre: 'cupula', camara: o.camara ?? 'general', suelo: 172, libre: [20, 300], centro: [160, 112], sol: [238, 24], horizonte: C.y0, fase: cu < 0.3 ? 'sube' : cu < 1 ? 'erosion' : 'anillos' };
}

// tramado ordenado 4×4, mezclas, rampas con tramado, ruido de valor suave
const I_BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

const i_bay = (x, y) => I_BAY[((y & 3) << 2) | (x & 3)];

const i_cl = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);

const i_ss = (a, b, v) => { const u = i_cl((v - a) / (b - a)); return u * u * (3 - 2 * u); };

function i_mix(a, b, u) {
  if (u <= 0) return a; if (u >= 1) return b;
  const r = (a & 255) + ((b & 255) - (a & 255)) * u, g = ((a >> 8) & 255) + (((b >> 8) & 255) - ((a >> 8) & 255)) * u, bl = ((a >> 16) & 255) + (((b >> 16) & 255) - ((a >> 16) & 255)) * u;
  return (0xff000000 | (Math.round(bl) << 16) | (Math.round(g) << 8) | Math.round(r)) >>> 0;
}

const i_pal = (...l) => l.map((c) => hex(c));

// el color de la paleta P (ordenada de oscuro a claro, salvo que se diga) en la posición continua f, con tramado
const i_rampa = (P, f, x, y) => P[Math.max(0, Math.min(P.length - 1, Math.floor(f + i_bay(x, y))))];

function i_vn(x, y, k = 0) {
  const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
  const a = h(xi, yi, k), b = h(xi + 1, yi, k), c = h(xi, yi + 1, k), d = h(xi + 1, yi + 1, k);
  return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
}

// las zonas tranquilas (Atom y la barra del año): lo que cae ahí se pinta a un tercio de contraste
const i_calma = (x, y) => (x >= 274 && y <= 47) || (x >= 18 && x <= 172 && y <= 21);

function i_ps(R, x, y, c, a = 1) {
  x = Math.round(x); y = Math.round(y); if (x < 0 || x > 319 || y < 0 || y > 179) return;
  const k = i_calma(x, y) ? a * 0.35 : a; R.pset(x, y, k >= 1 ? c : i_mix(R.pget(x, y), c, k));
}

function i_disco(R, cx, cy, r, c, a = 1, ry = r, deja = null) {
  for (let j = Math.floor(-ry); j <= Math.ceil(ry); j++) for (let i = Math.floor(-r); i <= Math.ceil(r); i++) {
    if ((i * i) / (r * r) + (j * j) / (ry * ry) > 1) continue; const x = Math.round(cx + i), y = Math.round(cy + j); if (deja && !deja(x, y)) continue; i_ps(R, x, y, c, a);
  }
}

// un fondo fijo que se pinta una vez por lienzo en un búfer de R.nuevo() y se copia entero en cada fotograma
const I_CACHE = new WeakMap();

function i_fijo(R, clave, dibuja) {
  let m = I_CACHE.get(R); if (!m) I_CACHE.set(R, (m = {}));
  let e = m[clave]; if (!e) { const b = R.nuevo(), prev = R.usar(b); const extra = dibuja(); R.usar(prev); e = m[clave] = { b, extra }; }
  R.copiar(e.b); return e.extra;
}

// una nube de tres tonos (sombra abajo, cuerpo, luz arriba a la derecha), achatada (ap) y con la base plana
function i_nube3(R, cx, cy, w, [c0, c1, c2], ap = 0.7, deja = null) {
  const r = w * 0.34, L = [[-w * 0.36, 1.2, 0.8], [0, -1.5, 1], [w * 0.34, 0.4, 0.85], [w * 0.14, -0.4, 0.9]], base = cy + r * ap * 0.55;
  const ok = (x, y) => y <= base && (!deja || deja(x, y));
  for (const [dx, dy, s] of L) i_disco(R, cx + dx, cy + dy * ap + 1, r * s, c0, 1, r * s * ap, ok);
  for (const [dx, dy, s] of L) i_disco(R, cx + dx, cy + dy * ap - 0.5, r * s * 0.94, c1, 1, r * s * ap * 0.86, ok);
  for (const [dx, dy, s] of L) i_disco(R, cx + dx + r * 0.22, cy + dy * ap - r * ap * 0.32, r * s * 0.55, c2, 1, r * s * ap * 0.42, ok);
}

// una gaviota en vuelo (una «m» que bate las alas)
function i_gaviota(R, x, y, t, k, c, a = 1) {
  const up = Math.sin(t * 7 + k * 1.7) > 0, P = up ? [[-3, -1], [-2, -2], [-1, -1], [0, 0], [1, -1], [2, -2], [3, -1]] : [[-3, 1], [-2, 0], [-1, -1], [0, 0], [1, -1], [2, 0], [3, 1]];
  for (const [i, j] of P) i_ps(R, x + i, y + j, c, a);
}

// la paleta de Santorini (las rampas, de oscuro a claro salvo el cielo y el mar, que van de arriba/lejos a cerca)
const I_C = {
  k: hex('#141018'), blanco: hex('#fffaf0'),
  cielo: i_pal('#2a62b0', '#3672bc', '#4886c8', '#5e9cd4', '#7ab2de', '#9ac8e8', '#bedcf0', '#d8eaf2'),
  ceniza: i_pal('#2e2628', '#3a302f', '#4c3e3a', '#5e4c44', '#74594a', '#8c6a52', '#a47c5c', '#b88e66'),
  mar: i_pal('#a8c6d8', '#86b0cc', '#6298c0', '#4682b4', '#3270a6', '#265e94', '#1e4e80', '#18406c'),
  caldera: i_pal('#8ab8c8', '#62a0b8', '#4a8aa8', '#38789a', '#2c688c', '#245a7e', '#1e4e70', '#184262'),
  marCeniza: hex('#5a5652'), tinte: hex('#3e342e'), espuma: hex('#e4f0f4'), destello: hex('#fff4cc'), pumita: hex('#d8d0c0'),
  nube: i_pal('#a8bcd4', '#dfe9f3', '#ffffff'), nubeL: i_pal('#b8cadc', '#d8e4ee', '#eef4f8'), nubeC: i_pal('#5a4a46', '#7a6a60', '#9a887a'),
  sol: hex('#fff2b0'), solH: hex('#fff8dc'), solC: hex('#e8703a'),
  lejos: i_pal('#7e96ae', '#8ea6bc', '#9cb2c6', '#aec0d0'),
  playa: i_pal('#3a3234', '#544a46', '#6e625a', '#8a7c6e'),
  verde: i_pal('#34502a', '#46642e', '#5e7a36', '#7a9444', '#98ac5a'),
  ocre: i_pal('#6a4c2c', '#86643a', '#a68048', '#c49c5e', '#dab878'),
  matorral: i_pal('#504830', '#6a5e3c', '#86784a', '#a2945e', '#bcae78'),
  olivo: hex('#2a3e22'),
  estratos: [i_pal('#b8ac98', '#d8ccb6', '#eee6d4'), i_pal('#8a6248', '#a87858', '#c49270'), i_pal('#6e3426', '#8e4630', '#ac5a3c'), i_pal('#2e2a2c', '#433c3c', '#5a5050'), i_pal('#7a6a5a', '#968470', '#b09c86')],
  cal: hex('#f4f0e6'), ocreCasa: hex('#d8b47c'), rosaCasa: hex('#e2b49c'), techoCasa: hex('#fffdf6'), sombraCasa: hex('#6a5a54'), hueco: hex('#2a2224'),
  lava: i_pal('#221c1e', '#342a2a', '#4a3c36', '#625046', '#7e6656'),
  humo: i_pal('#3a3234', '#5a504c', '#7e7470', '#a49a92', '#c8beb4', '#e4dcd2'),
  fuego: hex('#ff7a2a'), fuegoL: hex('#ffd070'), rayo: hex('#fffbe0'), cortina: hex('#6e6460'),
  casco: hex('#5a3a22'), cascoL: hex('#8a5e36'), cascoS: hex('#2e1e14'), franja: hex('#c8823a'), mastil: hex('#4a3020'), vela: hex('#f0e6cc'), velaR: hex('#b84a32'),
  roca: i_pal('#221c1c', '#342a28', '#4a3c36', '#625044', '#7e6a58', '#9a8670'), mata: i_pal('#4a5a2a', '#6a7a34', '#8a9a48'), flor: hex('#e88aa8'),
  copo: hex('#9a928a'), copoS: hex('#6e6862'), mota: hex('#fff0c8'),
  madera: i_pal('#2e1c12', '#4a2e1a', '#6a4426', '#8a5c34', '#ac7a48', '#c89a62'), cuerda: hex('#b89a6a'), cuerdaS: hex('#6a5438'),
  lonaR: i_pal('#d8b88a', '#e8b0a0', '#b84a32', '#8e3424'),
  goma: i_pal('#141214', '#222024', '#34323a', '#4a4852'), gomaL: hex('#5a5862'), hierro: hex('#4a4c54'), hierroL: hex('#9aa0a8'),
};

const I_IS = { cx: 158, cyO: 114, rxO: 138, ryO: 36, cyI: 107, rxI: 90, ryI: 18, hor: 62, vx: 160, vy: 107 };

// la altura del terreno en el punto (gx, gy) del plano del mar: −1 mar abierto, −2 el mar de dentro de la caldera; la
// tierra sube a pico desde la caldera (el acantilado) y baja suave hacia fuera; el monte del sureste; dos canales
function i_alt(gx, gy) {
  const G = I_IS, u = (gx - G.cx) / G.rxO, v = (gy - G.cyO) / G.ryO, th = Math.atan2(v, u);
  const rN = Math.sqrt(u * u + v * v) * (1 + (i_vn(th * 5 + 9, 0.5, 48) - 0.5) * 0.14);
  if (rN >= 1) return -1;
  const ui = (gx - G.cx) / G.rxI, vi = (gy - G.cyI) / G.ryI, rI = Math.sqrt(ui * ui + vi * vi) * (1 + (i_vn(th * 4 + 3, 1.5, 49) - 0.5) * 0.08);
  if (rI <= 1) return -2;
  const dg = (a) => Math.abs(Math.atan2(Math.sin(th - a), Math.cos(th - a)));
  if (dg(2.66) < 0.07 || dg(-0.47) < 0.045) return -1;
  const a = i_cl((rI - 1) / 0.1), b = i_cl((1 - rN) / 0.5), sb = b * b * (3 - 2 * b);
  let H = 17 * Math.sqrt(a) * sb * (0.72 + 0.56 * i_vn(gx / 13, gy / 5, 41)) + 1.4 * (i_vn(gx / 3.5, gy / 2, 42) - 0.5) * sb;
  H += 10 * Math.exp(-((gx - 236) ** 2) / 260 - ((gy - 132) ** 2) / 46) * sb;
  return Math.max(0.4, H);
}

// el color de la superficie: playa negra abajo, bancales (verde de viña y olivo, ocre de cereal, matorral) y olivos
function i_superficie(x, gy, H, lado, cara) {
  const P = I_C, lum = 1.6 + cara * 0.55 + lado * 0.5 + (i_vn(x / 3, gy / 2, 43) - 0.5) * 0.9;
  if (H < 1.7) return i_rampa(P.playa, lum + 0.6, x, gy);
  if (h(x, gy, 46) < 0.07) return P.olivo;
  const veg = i_vn(x / 10, gy / 4, 44), banda = Math.floor(H * 1.2 + i_vn(x / 20, gy, 45) * 1.5) & 1;
  return i_rampa(veg > 0.6 ? P.verde : banda ? P.ocre : P.matorral, lum, x, gy);
}

// el color de la pared del acantilado: la pómez blanca arriba y debajo las capas roja, negra y parda, con cárcavas
function i_acantilado(x, lvl, H, lado) {
  const P = I_C; if (H - lvl < 1.6) return i_rampa(P.estratos[0], 1.4 + lado * 0.4, x, lvl);
  const band = 1 + (Math.floor(lvl * 0.75 + i_vn(x / 9, lvl / 2, 47) * 2.2) % 4), carc = h(x, 7, 48) < 0.2 || (h(x >> 1, 9, 48) < 0.15);
  return i_rampa(P.estratos[band], 1.2 + lado * 0.6 - (carc ? 1 : 0) - (lvl < 2 ? 0.8 : 0), x, lvl);
}

// el fondo fijo de la isla: las islas lejanas y la isla pintada por columnas como un campo de alturas (de delante a
// atrás, cada punto tapa lo que queda detrás), las casas de los pueblos y el espigón de Akrotiri. Devuelve la máscara
// (0 cielo o mar, 1 tierra, 2 el agua de la caldera)
function i_islaFija(R) {
  const G = I_IS, P = I_C, M = new Uint8Array(57600), GY = new Int16Array(57600);
  for (const [x0, x1, alt, k] of [[0, 58, 6, 1], [222, 262, 4, 2]]) for (let x = x0; x <= x1; x++) {
    const u = (x - x0) / (x1 - x0), hh = Math.round(alt * Math.pow(Math.sin(Math.PI * u), 0.6) * (0.75 + 0.5 * i_vn(x / 5, 0, 50 + k)));
    for (let y = G.hor - hh; y <= G.hor; y++) { R.pset(x, y, i_rampa(P.lejos, 1.5 + (y === G.hor - hh ? 1.5 : 0) + (i_vn(x / 3, y, 51) - 0.5), x, y)); M[y * 320 + x] = 1; }
  }
  const alt = (x, y) => { const v = i_alt(x, y); return v < 0 ? 0 : v; };
  for (let x = 0; x < 320; x++) {
    let ymin = 153;
    for (let gy = 152; gy >= 70; gy--) {
      const H = i_alt(x, gy);
      if (H === -1) { if (gy < ymin) ymin = gy; continue; }
      if (H === -2) { if (gy < ymin) { for (let y = gy; y < ymin; y++) { M[y * 320 + x] = 2; GY[y * 320 + x] = gy; } ymin = gy; } continue; }
      const sy = Math.round(gy - H); if (sy >= ymin) continue;
      const lado = alt(x - 1, gy) - alt(x + 1, gy), cara = alt(x, gy - 1) - alt(x, gy + 1), alto = ymin - sy;
      for (let y = sy; y < ymin; y++) { const i = y * 320 + x; M[i] = 1; GY[i] = gy; R.pset(x, y, alto <= 2 || y === sy ? i_superficie(x, gy, H, lado, cara) : i_acantilado(x, gy - y, H, lado)); }
      ymin = sy;
    }
  }
  // las casas: cubos de cal, ocre y rosa con la azotea clara, su lado en sombra (el sol, a la derecha) y puerta o ventana
  const casa = (gx, gy, k) => {
    const H = i_alt(gx, gy); if (H <= 0.6) return false; const sy = Math.round(gy - H);
    for (let i = 0; i < 4; i++) { const j = sy * 320 + gx + i; if (gx + i > 319 || M[j] !== 1 || Math.abs(GY[j] - gy) > 2) return false; }
    const w = 3 + (k % 2), al = 2 + (k % 3 === 0 ? 1 : 0), col = [P.cal, P.cal, P.ocreCasa, P.rosaCasa, P.cal][k % 5];
    for (let j = 0; j <= al; j++) for (let i = 0; i < w; i++) { const c = j === al ? P.techoCasa : i === 0 ? i_mix(col, P.sombraCasa, 0.4) : col; R.pset(gx + i, sy - j, c); M[(sy - j) * 320 + gx + i] = 1; }
    R.pset(gx + 1 + (k & 1), sy - (k % 3 === 1 ? 0 : 1), P.hueco); return true;
  };
  let kk = 0;
  for (const [cx, cy, sx, sy, n] of [[96, 145, 15, 3, 16], [158, 87, 44, 1.5, 14], [262, 104, 9, 5, 8], [44, 112, 8, 6, 7], [202, 140, 12, 4, 8], [128, 136, 9, 4, 6], [232, 122, 8, 3, 4]]) {
    let n2 = 0; for (let tr = 0; tr < n * 6 && n2 < n; tr++) { const gx = Math.round(cx + (h(tr, cx, 52) * 2 - 1) * sx), gy = Math.round(cy + (h(tr, cy, 53) * 2 - 1) * sy); if (casa(gx, gy, kk)) { n2++; kk++; } }
  }
  // el espigón del puerto de Akrotiri
  for (let x = 84; x <= 100; x++) { const y = 150 + Math.round((x - 84) * 0.12); R.pset(x, y, P.playa[3]); R.pset(x, y + 1, P.playa[1]); M[y * 320 + x] = 1; M[(y + 1) * 320 + x] = 1; }
  return { M };
}

// el cielo y el mar, pixel a pixel (un recorrido): el cielo tramado que se vuelve pardo de ceniza, el mar con su
// degradado, el oleaje que corre, el reguero del sol, la espuma en la orilla y, en la caldera, la pómez que flota.
// q: { hor, M (máscara o null), k (ceniza 0–1), kx(x, y) (cuánta ceniza en ese punto), sol [x, y], vel(f) (px/s del
// oleaje según la cercanía f) }
function i_cieloMar(R, t, q) {
  const B = R.buf, P = I_C, { hor, M, k } = q, [sx] = q.sol, tic = Math.floor(t * 5), nc = P.cielo.length - 1, nm = P.mar.length - 1;
  for (let y = 0; y < 180; y++) {
    const fila = y * 320;
    if (y < hor) {
      const f = (y / hor) * nc;
      for (let x = 0; x < 320; x++) { const i = fila + x; if (M && M[i]) { if (k > 0) B[i] = i_mix(B[i], P.tinte, k * 0.45); continue; }
        const kk = k * q.kx(x, y); let c = i_rampa(P.cielo, f, x, y); if (kk > 0.02) c = i_mix(c, i_rampa(P.ceniza, f, x, y), kk); B[i] = c; }
    } else {
      const f = (y - hor) / (180 - hor), L = 3 + f * 16, v = q.vel(f), off = h(y, 1, 49) * 97, gl = 3 + (y - hor) * 0.32;
      for (let x = 0; x < 320; x++) {
        const i = fila + x, m = M ? M[i] : 0;
        if (m === 1) { if (k > 0) B[i] = i_mix(B[i], P.tinte, k * 0.45); continue; }
        let g = f * nm + Math.sin(x * 0.05 / (0.25 + f) + y * 0.7 + t * 0.9) * 0.45;
        const r = h(Math.floor((x + t * v + off) / L), y, 50);
        if (r < 0.13) g -= 1.7; else if (r > 0.9) g += 1;
        let c = i_rampa(m === 2 ? P.caldera : P.mar, g, x, y);
        if (m === 2 && h(Math.floor(x + t * 0.6), y, 51) < 0.05 * k) c = P.pumita;
        if (M && M[i - 320] === 1 && (x * 7 + tic) % 5 !== 0) c = P.espuma;
        else if (M && i >= 640 && M[i - 640] === 1 && h(x, tic, 52) < 0.3) c = P.espuma;
        if (Math.abs(x - sx) < gl && h(x >> 1, y, tic) < 0.09 * (1 - k) && (y & 1)) c = P.destello;
        if (k > 0.02) c = i_mix(c, P.marCeniza, k * 0.5 * q.kx(x, hor));
        B[i] = c;
      }
    }
  }
}

// una bocanada de ceniza de tres tonos (s: 0 la base, oscura y con brillo rojo abajo; 1 arriba, clara)
function i_bocanada(R, x, y, r, s, a = 1, tono = null) {
  const P = I_C.humo, b = tono ?? (s < 0.25 ? 0 : 1);
  i_disco(R, x - r * 0.2, y + r * 0.18, r, P[b], a);
  i_disco(R, x, y, r * 0.9, P[b + 1], a);
  i_disco(R, x + r * 0.26, y - r * 0.3, r * 0.56, P[b + 2], a);
  if (r > 3) i_disco(R, x + r * 0.38, y - r * 0.45, r * 0.24, P[b + 3], a);
  if (s < 0.2) i_disco(R, x - r * 0.1, y + r * 0.55, r * 0.5, I_C.fuego, 0.35 * a, r * 0.25);
}

// la columna eruptiva: el núcleo que se ensancha al subir, las bocanadas que suben en bucle, el paraguas que se abre y
// deriva, la cortina de ceniza que cae al mar, las bombas encendidas y los rayos dentro de la nube. q: { vx, vy (la
// boca), top (y de la cima con erupción completa), e, s (escala), ancho, deriva, xmin, xmax, hor }
function i_columna(R, t, q) {
  const { vx, vy, e, s } = q, P = I_C, ue = i_ss(0.02, 0.45, e), uu = i_ss(0.3, 0.85, e);
  if (ue <= 0) return null;
  const ytop = vy - (vy - q.top) * ue, alto = vy - ytop, deriva = (u) => u * u * 9 * s + Math.sin(u * 6 + t * 0.8) * s;
  let um = null;
  if (uu > 0) {
    const ux = vx + 8 * s + uu * q.deriva * s, uy = ytop + 3 * s, W = Math.min((10 + uu * q.ancho) * s, q.xmax - ux - 8 * s, ux - q.xmin - 6 * s);
    um = [ux - W, ux + W, uy];
    // la cortina de ceniza que cae al mar, del lado del viento
    if (uu > 0.15) for (let y = Math.round(uy + 4 * s); y <= q.hor + 2; y++) { const sh = (y - uy) * 0.3, fade = 0.42 * uu * (1 - 0.5 * (y - uy) / Math.max(1, q.hor - uy));
      for (let x = Math.round(ux - W * 0.1 + sh); x <= ux + W * 0.95 + sh; x++) { if (x < 0 || x > 319) continue; const n = i_vn((x - sh) / 3, (y - t * 9) / 7, 59); if (n > 0.38) i_ps(R, x, y, P.cortina, fade * (n > 0.6 ? 1 : 0.5)); } }
  }
  // el núcleo
  for (let y = Math.floor(ytop); y <= vy; y++) { const u = (vy - y) / Math.max(1, alto), w = (2 + u * 8) * s, cx = vx + deriva(u);
    for (let x = Math.floor(cx - w); x <= cx + w; x++) { const lx = (x - cx) / w, n = i_vn(x / 3, (y + t * 7) / 3, 56); i_ps(R, x, y, i_rampa(P.humo, 1.4 + lx * 1.1 + (n - 0.5) * 1.6 + u * 0.8, x, y)); } }
  // las bocanadas que suben, de abajo arriba
  const L = [], N = 38; for (let k = 0; k < N; k++) L.push([((k / N) + t * 0.04) % 1, k]);
  L.sort((a, b) => a[0] - b[0]);
  for (const [u, k] of L) { const y = vy - u * alto, w = (2 + u * 8) * s, r = (2 + u * 5.5) * s * (0.8 + 0.4 * h(k, 1, 57)); i_bocanada(R, vx + deriva(u) + (h(k, 2, 57) - 0.5) * 1.3 * w, y, r, u, 1, u < 0.18 ? 0 : u < 0.6 ? 1 : 2); }
  // el paraguas
  if (um) { const [x0, x1, uy] = um, ux = (x0 + x1) / 2, W = (x1 - x0) / 2, g = 0.55 + 0.45 * uu;
    // el cuerpo del paraguas (une las bocanadas) y su panza en sombra
    i_disco(R, ux, uy + 3 * s * g, W * 0.92, I_C.humo[1], 1, 5 * s * g); i_disco(R, ux, uy + 1 * s * g, W * 0.85, I_C.humo[2], 1, 4 * s * g);
    // tres filas de bocanadas solapadas: la de abajo, en sombra; la del medio; la de arriba, más corta y al sol
    for (const [fila, dy, n, ext, tono] of [[0, 5, 15, 1, 0], [1, 0, 13, 0.9, 1], [2, -5, 9, 0.6, 2]]) for (let j = 0; j < n; j++) {
      const a = ((j + 0.5 * (fila & 1)) / (n - 1)) * 2 - 1; if (Math.abs(a) > 1) continue;
      const px = ux + a * W * ext + Math.sin(t * 0.45 + j * 1.3 + fila) * 1.5 * s, py = uy + dy * s * g + Math.pow(Math.abs(a), 1.6) * 6 * s + Math.sin(j * 2.1 + t * 0.3 + fila) * 1.2 * s, r = (5 + h(j, 4 + fila, 58) * 3.5) * s * g * (1 - Math.abs(a) * 0.15);
      i_bocanada(R, px, py, r, 0.9, 1, tono); }
    i_bocanada(R, vx + deriva(1), ytop + 2 * s, 8 * s * g, 0.9, 1, 1); }
  // las bombas encendidas que salen de la boca
  if (e > 0.06) for (let k = 0; k < 7; k++) { const u = (t * 0.9 + k * 0.29) % 1, x = vx + (h(k, 5, 60) - 0.5) * 18 * s * u, y = vy - (26 * u - 22 * u * u) * s; i_ps(R, x, y, u < 0.5 ? I_C.fuegoL : I_C.fuego); }
  i_disco(R, vx, vy - 1, 2.5 * s, I_C.fuego, 0.75, 1.5 * s); i_disco(R, vx, vy - 1, 1.2 * s, I_C.fuegoL, 0.9, 0.8 * s);
  // los rayos dentro de la nube
  if (e > 0.4) { const ph = (t * 1.7) % 4.3; if (ph < 0.14) { let x = vx + deriva(0.8), y = ytop + 6 * s; for (let k = 0; k < 6; k++) { const nx = x + (h(k, Math.floor(t * 1.7 / 4.3), 61) - 0.5) * 6 * s, ny = y + alto * 0.1; R.linea(Math.round(x), Math.round(y), Math.round(nx), Math.round(ny), P.rayo); x = nx; y = ny; } } }
  return { x: vx, top: Math.round(ytop), paraguas: um ? um.map(Math.round) : null };
}

// el islote volcánico del centro: un cono de lava con su cráter; con la erupción se hunde y el agua hierve
function i_islote(R, t, e, vx, vy) {
  const P = I_C, col = i_ss(0.6, 0.95, e), hI = 11 * (1 - col);
  if (hI > 0.5) { const top = vy - hI;
    for (let y = Math.floor(top); y <= vy; y++) { const u = (y - top + 1.5) / (hI + 1.5), w = 17 * Math.pow(u, 0.75) * (1 - col * 0.3);
      for (let x = Math.ceil(vx - w); x <= vx + w; x++) { const lx = (x - vx) / Math.max(1, w); let pal = P.lava; if (e < 0.15 && y > vy - 3 && h(x, y, 62) < 0.45) pal = P.verde;
        i_ps(R, x, y, i_rampa(pal, 1.8 + lx * 1.2 + (i_vn(x / 2, y / 2, 63) - 0.5) * 1.2, x, y)); } }
    for (let i = -2; i <= 2; i++) i_ps(R, vx + i, Math.round(top), P.lava[0]);
  }
  // la espuma al pie y, al hundirse, el agua que hierve y el vapor
  const rx = 18 + col * 12, ry = 2 + col * 3, tic = Math.floor(t * 4);
  for (let a = 0; a < 6.283; a += 0.035) { const x = vx + Math.cos(a) * rx, y = vy + 0.5 + Math.sin(a) * ry; if (h(Math.round(x), Math.round(y), tic) < 0.6) i_ps(R, x, y, P.espuma, 0.8); }
  if (col > 0) {
    for (let k = 0; k < 60 * col; k++) { const a = h(k, tic, 64) * 6.283, d = Math.sqrt(h(k, tic, 65)); i_ps(R, vx + Math.cos(a) * d * (rx - 1), vy + Math.sin(a) * d * ry, k % 3 ? P.espuma : P.pumita, 0.8); }
    for (let k = 0; k < 3; k++) { const u = (t * 0.25 + k / 3) % 1, rr = (2 + u * 5) * (0.5 + col); for (const dx of [-rx * 0.5, rx * 0.3]) i_bocanada(R, vx + dx + u * 6, vy - 2 - u * 16, rr * 0.7, 0.95, 0.6 * (1 - u)); }
    // los anillos que se abren en el agua
    for (let k = 0; k < 2; k++) { const u = (t * 0.3 + k * 0.5) % 1, r2 = rx + u * 18; for (let a = 0; a < 6.283; a += 0.05) if (h(Math.round(a * 20), k, 66) < 0.7) i_ps(R, vx + Math.cos(a) * r2, vy + 0.5 + Math.sin(a) * r2 * 0.16, P.espuma, 0.5 * (1 - u) * col); }
  } else if (e < 0.06) {
    // antes de todo, un hilo de vapor del cráter
    for (let k = 0; k < 4; k++) { const u = (t * 0.2 + k / 4) % 1; i_disco(R, vx + u * 8 + Math.sin(t + k) * 1, vy - hI - 2 - u * 12, 1 + u * 2.5, P.humo[5], 0.5 * (1 - u)); }
  }
  return Math.round(vy - hI);
}

// un barco minoico pequeño de lejos: casco con la popa alzada, la franja, los remos que bogan, el mástil y la vela a
// rayas (hinchada si navega rápido) y la estela
function i_barquito(R, x, y, dir, t, s, mov, k) {
  const P = I_C; x = Math.round(x); y = Math.round(y + Math.sin(t * 1.8 + k * 1.3) * 0.6); const L = Math.round(7 * s);
  if (mov > 0.15) for (let i = 1; i < 4 + mov * 12; i++) if (h(i, Math.floor(t * 6) + k, 67) < 0.55) i_ps(R, x - dir * (L + i * 1.6), y + 1 + (i & 1) * (i > 4 ? 1 : 0), P.espuma, 0.75 - i * 0.04);
  for (let i = -L; i <= L; i++) { const u = i / L, top = y - (u < -0.65 ? Math.round((-u - 0.65) * 8 * s) : 0) - (u > 0.85 ? 1 : 0), xx = x + i * dir;
    for (let yy = top; yy <= y + 1; yy++) i_ps(R, xx, yy, yy === y + 1 ? P.cascoS : yy === top ? P.cascoL : P.casco); }
  for (let i = -L + 2; i <= L - 2; i += 2) i_ps(R, x + i * dir, y, P.franja);
  const rp = Math.sin(t * 5 + k) > 0 ? 1 : 0; for (let i = -L + 3; i <= L - 3; i += 3) { i_ps(R, x + i * dir, y + 2, P.cascoS); i_ps(R, x + i * dir - rp * dir, y + 3, P.cascoS, 0.7); }
  const mh = Math.round(9 * s); for (let j = 1; j <= mh; j++) i_ps(R, x, y - j, P.mastil);
  const vw = Math.max(2, Math.round(4 * s)), vt = y - mh + 1, vb = y - Math.round(3 * s);
  for (let yy = vt; yy <= vb; yy++) { const b = mov > 0.15 ? Math.round(Math.sin(Math.PI * (yy - vt) / Math.max(1, vb - vt)) * (1 + s * 0.5)) * dir : 0;
    for (let i = -vw; i <= vw; i++) i_ps(R, x + i + b, yy, (((i + vw) >> 1) & 1) ? P.velaR : (i * dir > 0 ? P.vela : i_mix(P.vela, P.k, 0.15))); }
  i_ps(R, x, vt - 1, P.velaR);
}

// la repisa de roca volcánica del primer plano (x 0–126, techo plano en y 170), con matas, alcaparra, espuma y gaviota
function i_orilla(R, t) {
  const P = I_C, techo = (x) => Math.round(x < 10 ? 158 + x * 1.2 + i_vn(x / 2, 0, 68) * 2 : x <= 104 ? 170 + (i_vn(x / 6, 1, 64) - 0.5) * 1.4 : 170 + (x - 104) * 0.45);
  for (let x = 0; x <= 128; x++) { const tp = techo(x); for (let y = tp; y < 180; y++) { const d = y - tp; let g = d === 0 ? 4.6 : d === 1 ? 3.7 : 2.6 - d * 0.1 + (i_vn(x / 3, y / 2, 65) - 0.5) * 1.6; if (x > 100) g -= (x - 100) * 0.05; if (h(x, y, 66) < 0.05) g += 1.6; if (h(x >> 1, y, 67) < 0.04) g -= 1.4; R.pset(x, y, i_rampa(P.roca, g, x, y)); } }
  // las grietas y las vetas de pómez
  for (const [x0, y0, n] of [[24, 172, 8], [58, 171, 10], [86, 172, 7]]) { let x = x0, y = y0; for (let i = 0; i < n; i++) { R.pset(x, y, P.roca[0]); R.pset(x + 1, y, P.roca[4]); y++; x += h(i, x0, 69) < 0.5 ? 1 : -1; } }
  // la espuma que lame el pie de la repisa
  const tic = Math.floor(t * 4);
  for (let y = 170; y < 180; y++) { const xe = Math.round(104 + (y - 170) / 0.45); for (let i = 1; i <= 3; i++) if (h(y, i, tic) < 0.6 - i * 0.15) i_ps(R, xe + i + Math.round(Math.sin(t * 2 + y) * 1), y, P.espuma, 0.85); }
  // las matas de hierba seca que se mecen y la alcaparra en flor
  for (const [x, n] of [[14, 5], [32, 4], [76, 4], [98, 5], [4, 3]]) { const tp = techo(x); for (let i = 0; i < n; i++) { const al = 3 + (i * 7 % 4), sw = Math.sin(t * 2.2 + x * 0.3 + i) * 1.2; for (let j = 1; j <= al; j++) i_ps(R, x + i - (n >> 1) + Math.round(sw * j / al + (i - n / 2) * j * 0.25), tp - j, P.mata[(i + j) % 3]); } }
  { const x = 6, tp = techo(x); i_disco(R, x, tp - 3, 4, P.mata[0], 1, 2.5); i_disco(R, x + 1, tp - 4, 3, P.mata[1], 1, 1.8); for (const [dx, dy] of [[-2, -4], [2, -5], [3, -2]]) { i_ps(R, x + dx, tp + dy, P.flor); i_ps(R, x + dx, tp + dy - 1, P.blanco); } }
  // la gaviota posada que gira la cabeza
  { const x = 114, y = techo(114) - 1, mira = Math.floor(t / 2.4) % 2 ? 1 : -1; for (let i = -2; i <= 2; i++) i_ps(R, x + i, y - 2, P.blanco); for (let i = -2; i <= 1; i++) i_ps(R, x + i, y - 1, i < 0 ? hex('#c8ccd0') : P.blanco); i_ps(R, x - 2, y - 2, hex('#8a8e96')); i_ps(R, x - 3, y - 2, hex('#8a8e96'));
    i_ps(R, x + mira * 2, y - 3, P.blanco); i_ps(R, x + mira * 2, y - 4, P.blanco); i_ps(R, x + mira * 3, y - 3, hex('#e8b040')); i_ps(R, x + mira * 2, y - 4 + 0, P.blanco); i_ps(R, x - 1, y, hex('#e8a040')); i_ps(R, x + 1, y, hex('#e8a040')); }
  return 170;
}

function i_isla(R, t, o) {
  const G = I_IS, P = I_C, e = i_cl(o.erupcion ?? 0), k = i_ss(0.12, 0.85, e) * 0.85, hor = G.hor;
  const { M } = i_fijo(R, 'af-isla', () => i_islaFija(R));
  i_cieloMar(R, t, { hor, M, k, kx: (x) => 0.7 + 0.3 * (x / 320), sol: [238, 30], vel: (f) => 1 + f * 6 });
  // el sol (que se apaga a naranja tras la ceniza) y su halo
  i_disco(R, 238, 30, 11, k > 0.3 ? P.solC : P.solH, 0.22 * (1 - k * 0.6)); i_disco(R, 238, 30, 7, i_mix(P.sol, P.solC, k), 1 - k * 0.55); i_disco(R, 236, 28, 3, P.blanco, 0.6 * (1 - k));
  // las nubes, en tres capas a tres velocidades (las lejanas, achatadas)
  const tn = (pal) => pal.map((c, j) => i_mix(c, P.nubeC[j], k * 0.85));
  for (const [n, v, y0, dy, w0, w1, pal, ap, cap] of [[6, 0.8, 50, 6, 14, 26, P.nubeL, 0.35, 0], [5, 2.2, 34, 8, 16, 24, P.nube, 0.65, 1], [3, 4.2, 38, 6, 26, 34, P.nube, 0.7, 2]])
    for (let j = 0; j < n; j++) { const w = w0 + h(j, cap, 53) * (w1 - w0), x = ((h(j, cap, 54) * 400 + t * v) % 400) - 40, y = y0 + h(j, cap, 55) * dy; i_nube3(R, x, y, w, tn(pal), ap, (xx, yy) => yy < hor && !M[yy * 320 + xx]); }
  // las gaviotas que cruzan
  for (let j = 0; j < 4; j++) { const x = ((h(j, 1, 56) * 360 + t * (7 + j * 2)) % 360) - 20, y = 44 + j * 4 + Math.sin(t * 0.8 + j) * 2; if (!M[Math.round(y) * 320 + Math.round(x)]) i_gaviota(R, x, y, t, j, k > 0.4 ? P.humo[5] : P.blanco, 0.9); }
  // el islote, la columna y el paraguas
  const cima = i_islote(R, t, e, G.vx, G.vy);
  const col = i_columna(R, t, { vx: G.vx, vy: cima + 1, top: 34, e, s: 1, ancho: 64, deriva: 16, xmin: 98, xmax: 272, hor });
  // los barcos: varados en Akrotiri y en la caldera mientras hay calma; luego huyen hacia fuera
  if (e < 0.12) { for (const [x, y, d] of [[90, 152, -1], [104, 153, 1], [114, 151, -1]]) i_barquito(R, x, y, d, 0, 0.6, 0, x); for (const [x0, y, d, kk] of [[120, 104, 1, 0], [196, 110, -1, 1]]) i_barquito(R, x0 + Math.sin(t * 0.15 + kk) * 6, y, d, t, 0.55, 0, kk + 7); }
  const huida = i_ss(0.12, 1, e);
  for (const [x0, y, d, s, kk] of [[150, 159, -1, 1, 0], [212, 166, 1, 1.15, 1], [270, 156, 1, 0.9, 2], [66, 156, -1, 0.95, 3], [302, 140, 1, 0.8, 4], [18, 138, -1, 0.75, 5]]) {
    const v = 0.4 + 2.5 * huida, x = (((x0 + 40 + d * (t * v + huida * 120)) % 420) + 420) % 420 - 40; i_barquito(R, x, y, d, t, s, huida, kk);
  }
  const orilla = o.orilla !== false;
  const suelo = orilla ? i_orilla(R, t) : 180;
  return { suelo, libre: orilla ? [12, 100] : [20, 300], horizonte: hor, sol: [238, 30], volcan: [G.vx, cima], columna: col, isla: { x0: 20, x1: 296, y0: 72, y1: 151 }, akrotiri: [96, 145], caldera: [68, 89, 248, 126] };
}

function i_barcoHuye(R, t, o) {
  const P = I_C, e = i_cl(o.erupcion ?? 0.75), k = i_ss(0.1, 0.9, e) * 0.8, hor = 100;
  i_cieloMar(R, t, { hor, M: null, k, kx: (x) => i_cl(1.05 - x / 380), sol: [238, 42], vel: (f) => 5 + f * 44 });
  i_disco(R, 238, 42, 10, P.solH, 0.2 * (1 - k * 0.5)); i_disco(R, 238, 42, 6, i_mix(P.sol, P.solC, k * 0.6), 1 - k * 0.3);
  const tn = (pal, a) => pal.map((c, j) => i_mix(c, P.nubeC[j], a));
  for (const [n, v, y0, dy, w0, w1, ap, cap] of [[5, 1.6, 74, 8, 16, 26, 0.35, 0], [4, 3.6, 50, 14, 20, 30, 0.65, 1]])
    for (let j = 0; j < n; j++) { const w = w0 + h(j, cap, 70) * (w1 - w0), x = ((h(j, cap, 71) * 400 + t * v) % 400) - 40, y = y0 + h(j, cap, 72) * dy; i_nube3(R, x, y, w, tn(cap ? P.nube : P.nubeL, k * i_cl(1.1 - x / 300)), ap, (xx, yy) => yy < hor); }
  // la isla en el horizonte, con el anillo de acantilados y un canal
  // la isla en el horizonte: el anillo de acantilados (la pómez clara arriba, capas oscuras debajo), con un canal
  for (let x = 4; x <= 156; x++) { if (x > 112 && x < 116) continue; const u = (x - 4) / 152, hh = Math.round(9 * Math.pow(Math.sin(Math.PI * u), 0.7) * (0.65 + 0.55 * i_vn(x / 7, 0, 73)) + 1);
    for (let y = hor - hh; y <= hor; y++) { const d = y - (hor - hh); const c = d < 1 ? P.lejos[3] : d < 2 ? P.estratos[0][1] : i_rampa(d > 4 ? P.lejos : [P.estratos[2][0], P.estratos[3][2], P.lejos[1]], 1 + (i_vn(x / 2, y / 2, 74) - 0.5) * 1.5, x, y); R.pset(x, y, i_mix(c, P.tinte, 0.25 + k * 0.4)); } }
  const col = i_columna(R, t, { vx: 78, vy: hor - 6, top: 36, e, s: 1.25, ancho: 42, deriva: 10, xmin: 24, xmax: 160, hor });
  // los barcos lejanos que también huyen
  for (const [x0, y, s, v, kk] of [[190, 104, 0.55, 2.2, 0], [262, 102, 0.45, 1.6, 1], [120, 113, 0.85, 3.4, 2]]) i_barquito(R, ((x0 + 40 + t * v) % 420) - 40, y, 1, t, s, 0.8, kk);
  // las gaviotas que siguen al barco
  for (let j = 0; j < 3; j++) i_gaviota(R, 246 + j * 18 + Math.sin(t * 0.5 + j * 2) * 10, 66 + j * 7 + Math.sin(t * 0.9 + j) * 4, t, j, P.blanco);
  i_nave(R, t);
  return { suelo: 166, libre: [96, 232], horizonte: hor, mastil: [168, 38], vela: [114, 44, 232, 118], cabina: [54, 94], proa: [300, 150], popa: [28, 128], tinajas: [240, 266], columna: col };
}

// la nave minoica de cerca, hacia la derecha (cubierta y 151–167, regala y 168–170, casco hasta el agua)
function i_nave(R, t) {
  const P = I_C, W = P.madera, { linea } = R;
  const L = (x0, y0, x1, y1, c) => linea(Math.round(x0), Math.round(y0), Math.round(x1), Math.round(y1), c);
  // la jarcia de detrás: estays, amantillos y escotas
  L(168, 38, 298, 142, P.cuerdaS); L(168, 38, 32, 128, P.cuerdaS); L(167, 40, 114, 45, P.cuerdaS); L(169, 40, 224, 45, P.cuerdaS);
  // la regala del lado de allá, con sus candeleros
  for (let x = 58; x <= 274; x++) { R.pset(x, 147, W[4]); R.pset(x, 148, W[2]); R.pset(x, 149, W[1]); R.pset(x, 150, W[0]); if ((x - 58) % 12 === 0) for (let y = 141; y < 147; y++) R.pset(x, y, W[2]); }
  for (let x = 58; x <= 274; x++) if ((x - 58) % 12 < 12) R.pset(x, 141 + ((x - 58) % 12 === 6 ? 1 : 0), P.cuerdaS);
  // la cubierta de tablas (más estrecha hacia los extremos), con juntas y testas
  for (let y = 151; y <= 167; y++) { const u = (y - 151) / 16, xa = Math.round(58 - u * 8), xb = Math.round(272 + u * 8);
    for (let x = xa; x <= xb; x++) { const fila = Math.floor((y - 151) / 3), junta = (y - 151) % 3 === 2, testa = (x + fila * 17) % 42 === 0;
      R.pset(x, y, junta || testa ? W[2] : i_rampa(W, 3.2 + u * 0.8 - (y < 153 ? 1 : 0) + (h(x >> 2, fila, 75) - 0.5) * 0.7, x, y)); } }
  // la cabina de popa (ikria) con su toldo a rayas, los postes y la cortina
  for (let y = 128; y <= 150; y++) for (let x = 58; x <= 92; x++) R.pset(x, y, (x - 58) % 6 === 0 ? W[1] : i_rampa(P.lonaR, (((x - 58) / 6) & 1) ? 2.4 : 0.6, x, y));
  for (let x = 54; x <= 96; x++) for (let y = 121; y <= 127; y++) R.pset(x, y, y === 121 ? P.k : y === 127 ? (x % 4 < 2 ? P.lonaR[3] : P.lonaR[0]) : (((x - 54) >> 2) & 1) ? P.lonaR[2] : P.lonaR[0]);
  for (let x = 54; x <= 96; x += 2) R.pset(x, 128, P.lonaR[3]);
  for (const px of [55, 95]) for (let y = 122; y <= 166; y++) { R.pset(px, y, W[3]); R.pset(px + 1, y, W[1]); }
  // un rollo de cabo y las tinajas amarradas en el lado de allá
  for (let a = 0; a < 6.283; a += 0.12) for (const r of [5, 3.5, 2]) R.pset(Math.round(108 + Math.cos(a) * r), Math.round(156 + Math.sin(a) * r * 0.4), r === 5 ? P.cuerdaS : P.cuerda);
  for (const [x, al] of [[242, 14], [253, 15], [264, 13]]) { for (let y = 152 - al; y <= 152; y++) { const u = (152 - y) / al, w = u > 0.86 ? 1.5 : 4.5 * Math.sin(Math.PI * Math.min(1, u * 1.1 + 0.1)); for (let i = Math.round(-w); i <= w; i++) R.pset(x + i, y, i_rampa(P.estratos[2], 1.2 + (i / Math.max(1, w)) * 1.2, x + i, y)); }
    R.pset(x - 1, 152 - al - 1, P.estratos[2][0]); R.pset(x, 152 - al - 1, P.estratos[2][0]); R.pset(x + 1, 152 - al - 1, P.estratos[2][0]); for (let i = -4; i <= 4; i++) R.pset(x + i, 152 - Math.round(al * 0.45), P.cuerda); }
  // el mástil con su carlinga
  for (let y = 36; y <= 158; y++) { R.pset(167, y, W[4]); R.pset(168, y, W[3]); R.pset(169, y, W[1]); }
  for (let y = 154; y <= 159; y++) for (let x = 163; x <= 173; x++) R.pset(x, y, y === 154 ? W[4] : x === 173 ? W[0] : W[2]);
  // la vela cuadrada a rayas, hinchada hacia proa, con los cargaderos; la verga y la botavara
  const ond = Math.sin(t * 2.6);
  for (let y = 45; y <= 117; y++) { const u = (y - 44) / 74, b = 10 * Math.sin(Math.PI * u) * (1 + 0.06 * Math.sin(t * 2.6 + y * 0.09)), xl = 114 + b * 0.6, xr = 224 + b * 1.1;
    for (let x = Math.round(xl); x <= xr; x++) { const v = (x - xl) / (xr - xl), raya = Math.floor(v * 9) & 1, borde = x === Math.round(xl) || x >= Math.round(xr);
      let g = 1.2 + v * 1.5 + Math.sin(Math.PI * u) * 0.6 - (Math.abs((y - 44) % 12 - 6) < 1 ? 0.6 : 0) + ond * 0.15;
      const carg = Math.abs((v * 9) % 1.5 - 0.75) < 0.06; const pal = raya ? [hex('#7a2a1e'), hex('#9a3a28'), P.velaR, hex('#d86a48')] : [hex('#b4a888'), hex('#d4c8a8'), P.vela, hex('#fffaea')];
      R.pset(x, y, borde ? P.cuerdaS : carg ? pal[0] : i_rampa(pal, g, x, y)); } }
  for (let x = 110; x <= 230; x++) { const yy = 44 - Math.round(Math.pow((x - 170) / 60, 2) * 2); R.pset(x, yy, W[4]); R.pset(x, yy + 1, W[1]); }
  for (let x = 112; x <= 238; x++) { const yy = 118; R.pset(x, yy, W[3]); R.pset(x, yy + 1, W[0]); }
  L(114, 119, 100, 151, P.cuerdaS); L(236, 119, 246, 151, P.cuerdaS);
  // el gallardete que ondea hacia proa
  for (let i = 0; i < 14; i++) { const y = 37 + Math.round(Math.sin(t * 6 - i * 0.6) * (i / 6)); R.pset(170 + i, y, P.velaR); if (i < 9) R.pset(170 + i, y + 1, P.velaR); }
  // la regala de este lado
  for (let x = 48; x <= 284; x++) { R.pset(x, 168, W[5]); R.pset(x, 169, W[3]); R.pset(x, 170, W[1]); }
  // el casco: tablas, la banda de rombos y puntos, las portas de los remos
  for (let y = 171; y < 180; y++) { const xa = 50 - (y - 171) * 0.3, xb = 288 + (y - 171) * 1.2;
    for (let x = Math.round(xa); x <= xb; x++) { let c; if (y >= 172 && y <= 175) { const m = (x - 52) % 10, d = Math.abs(m - 5) + Math.abs(y - 173.5); c = d < 2 ? P.velaR : (m === 0 && y === 173) ? hex('#2a5a8a') : P.vela; }
      else c = i_rampa(W, (y - 171) % 3 === 2 ? 0.6 : 2.2 - (y - 171) * 0.1 + (h(x >> 3, y, 76) - 0.5) * 0.6, x, y); R.pset(x, y, c); } }
  // la popa curva alta y el remo de gobierno
  for (let s = 0; s <= 1; s += 0.01) { const x = 50 - 24 * s + 6 * s * s * s, y = 170 - 44 * Math.sin(s * Math.PI / 2); for (let d = -2; d <= 2; d++) R.pset(Math.round(x + d), Math.round(y), d === -2 ? P.k : d === 2 ? W[1] : d === -1 ? W[4] : W[3]); }
  i_disco(R, 33, 125, 2.5, W[4]); R.pset(32, 124, W[5]);
  L(48, 152, 26, 186, W[1]); L(49, 152, 27, 186, W[4]); L(50, 152, 28, 186, W[2]); for (let i = 0; i < 5; i++) L(24 + i * 0.4, 178 + i, 31 + i * 0.4, 178 + i, W[3]);
  // la roda con su remate de pez y el espolón bajo
  for (let s = 0; s <= 1; s += 0.01) { const x = 282 + 18 * s, y = 170 - 28 * s * s; for (let d = -2; d <= 2; d++) R.pset(Math.round(x + d), Math.round(y), d === 2 ? P.k : d === -2 ? W[1] : d === 1 ? W[4] : W[3]); }
  for (const [dx, dy, c] of [[0, -1, W[3]], [1, -2, W[3]], [2, -3, W[4]], [3, -3, W[4]], [4, -2, W[3]], [-1, -3, W[3]], [-2, -4, W[2]], [-2, -2, W[2]], [3, -4, P.k]]) R.pset(301 + dx, 142 + dy, c);
  for (let y = 172; y <= 178; y++) for (let x = 288 + (y - 171) * 1.2; x <= 314 - Math.abs(y - 175) * 2; x++) R.pset(Math.round(x), y, y === 172 ? W[4] : W[2]);
  // el agua que lame el casco, la ola de proa y la estela de popa
  const tic = Math.floor(t * 8);
  for (let x = 20; x < 320; x++) { const yw = 177 + Math.round(Math.sin(x * 0.2 + t * 6) * 1.2); for (let y = yw; y < 180; y++) R.pset(x, y, y === yw ? (h(x, tic, 77) < 0.7 ? P.espuma : P.mar[3]) : i_rampa(P.mar, 4 + (y - yw) * 0.6, x, y)); }
  // los remos que bogan (salen de las portas y entran en el agua, con su salpicadura)
  for (let j = 0; j < 9; j++) { const x0 = 70 + j * 22, ph = Math.sin(t * 3.2 - j * 0.35), x1 = x0 - 9 + ph * 6, y1 = 183 - Math.max(0, ph) * 4; R.pset(x0, 175, P.k); R.pset(x0 + 1, 175, P.k); L(x0, 176, x1, y1, W[4]); L(x0 + 1, 176, x1 + 1, y1, W[1]); if (ph < -0.6) i_ps(R, x1 + 2, 177, P.espuma); }
  for (let k = 0; k < 26; k++) { const u = h(k, tic, 78), x = 296 + u * 22, y = 178 - Math.sin(u * Math.PI) * 9 * h(k, 2, 78); i_ps(R, x, y, P.espuma, 0.9); }
  for (let k = 0; k < 30; k++) { const x = 26 - ((t * 40 + k * 13) % 60), y = 176 + (k % 4); if (x > -2) i_ps(R, x, y, P.espuma, 0.8); }
}

// la pared de ceniza de la zanja: capas de pómez blanca, gris, rosada y parda, onduladas, con clastos claros y oscuros
function i_tefra(x, y, k = 0) {
  const b = y * 0.2 + Math.sin(x * 0.025 + k) * 1.2 + i_vn(x / 18, y / 6, 80 + k) * 1.3, capa = ((Math.floor(b) % 5) + 5) % 5;
  const pal = I_TEFRA[capa];
  let g = 1.3 + (i_vn(x / 4, y / 3, 81) - 0.5) * 0.9 + (b % 1 < 0.1 ? -0.7 : 0);
  if (h(x, y, 82) < 0.03) g += 1.2; if (h(x, y, 83) < 0.006) g -= 1.6;
  return i_rampa(pal, g, x, y);
}

// mampostería de piedras irregulares con argamasa de barro, la luz a la derecha (piedras de toba, basalto y caliza)
function i_mamposteria(R, x0, y0, x1, y1, k, techo = null) {
  // piedras irregulares: celdas de un mosaico de Voronoi achatado (8 × 5 px de media); cada piedra con su tono, la luz
  // en su canto de arriba a la derecha y la sombra abajo a la izquierda; la argamasa de barro entre ellas
  const MURO = [i_pal('#6e604e', '#8a7a64', '#a4927a', '#bcaa90'), i_pal('#5e5854', '#78706a', '#928a82', '#aaa298'), i_pal('#7a5e4a', '#94765e', '#ac8e74', '#c2a68a'), i_pal('#827a66', '#9e967e', '#b8ae96', '#ccc4ac')], ARG = hex('#5a4c3c'), ARGL = hex('#7a6a56');
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { if (techo && y < techo(x)) continue;
    const gx = x / 8.5, gy = y / 5.2; let d1 = 9, d2 = 9, id = 0, px1 = 0, py1 = 0;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const cx = Math.floor(gx) + i, cy = Math.floor(gy) + j, px = cx + 0.15 + h(cx, cy, k) * 0.7, py = cy + 0.2 + h(cx, cy, k + 1) * 0.6, d = Math.hypot(gx - px, (gy - py) * 1.1);
      if (d < d1) { d2 = d1; d1 = d; id = cx * 31 + cy; px1 = px; py1 = py; } else if (d < d2) d2 = d; }
    let c; const e = d2 - d1;
    if (e < 0.1) c = h(x, y, k + 2) < 0.3 ? ARGL : ARG;
    else { const pal = MURO[(h(id, 3, k) * 4) | 0], lx = gx - px1, ly = gy - py1; let g = 1.7 + (lx - ly) * 1.4 + (e < 0.2 ? (ly < 0 ? 0.5 : -0.6) : 0) + (h(x, y, k + 3) - 0.5) * 0.6; c = i_rampa(pal, g, x, y); }
    R.pset(x, y, c); }
}

// sillares (bloques grandes bien tallados) en una esquina o un marco
function i_sillares(R, x0, y0, x1, y1, k) {
  const P = I_C, S = i_pal('#8a7a62', '#b0a084', '#cebe9e', '#e4d6b8');
  for (let y = y0; y <= y1; y++) { const fila = Math.floor((y - y0) / 7), yy = (y - y0) % 7, off = fila & 1 ? 6 : 0;
    for (let x = x0; x <= x1; x++) { const xx = (x - x0 + off) % 12; R.pset(x, y, yy === 6 || xx === 0 ? S[0] : yy === 0 || xx === 11 ? S[3] : i_rampa(S, 1.7 + (h(x, y, k) - 0.5) * 0.7, x, y)); } }
}

// una viga de madera en el muro (con vetas y la testa)
function i_viga(R, x0, x1, y) { const W = I_C.madera; for (let x = x0; x <= x1; x++) { R.pset(x, y, W[4]); R.pset(x, y + 1, h(x >> 2, y, 84) < 0.3 ? W[2] : W[3]); R.pset(x, y + 2, W[1]); } R.pset(x0, y + 1, W[5]); }

// un vano (ventana o puerta) con marco de madera, el interior en penumbra y la ceniza que lo llena por abajo
function i_vano(R, x0, y0, x1, y1, o = {}) {
  const P = I_C, W = P.madera, cen = o.ceniza ?? 0.3, ya = y1 - Math.round((y1 - y0) * cen);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const u = (x - x0) / Math.max(1, x1 - x0), ash = y > ya + Math.round(Math.sin(u * Math.PI) * -2 + (1 - u) * 2);
    R.pset(x, y, ash ? i_tefra(x, y + 7, 3) : i_rampa(i_pal('#140e10', '#22181a', '#30242a', '#3e3034'), 0.6 + (y - y0) / (y1 - y0) * 0.9 + (x - x0 < 2 ? -0.5 : 0), x, y)); }
  for (let x = x0 - 2; x <= x1 + 2; x++) { R.pset(x, y0 - 2, W[4]); R.pset(x, y0 - 1, W[1]); if (!o.puerta) { R.pset(x, y1 + 1, W[4]); R.pset(x, y1 + 2, W[1]); } }
  for (let y = y0 - 1; y <= y1; y++) { R.pset(x0 - 1, y, W[2]); R.pset(x1 + 1, y, W[4]); }
  if (o.parteluz) { const xm = Math.round((x0 + x1) / 2); for (let y = y0; y <= ya; y++) { R.pset(xm, y, W[3]); R.pset(xm + 1, y, W[1]); } for (let x = x0; x <= x1; x++) R.pset(x, Math.round((y0 + ya) / 2), W[2]); }
}

// una tinaja (pithos) con sus cordones en relieve y las asas; roto: le falta la boca
function i_tinaja(R, x, base, al, roto, k) {
  const T = i_pal('#5a2c1c', '#7e4028', '#a05a36', '#c07a4a', '#d89a64'), top = roto ? Math.round(base - al * 0.72) : base - al;
  for (let y = top; y <= base; y++) { const u = (base - y) / al, w = u > 0.9 ? 3.5 : al * 0.28 * (0.42 + 0.58 * Math.sin(Math.PI * Math.min(1, u * 1.05 + 0.04)));
    for (let i = Math.round(-w); i <= Math.round(w); i++) { const lx = i / Math.max(1, w); let g = 2 + lx * 1.6 - (y === base ? 1.2 : 0) + (h(x + i, y, 85 + k) - 0.5) * 0.6;
      const cordon = [0.28, 0.5, 0.72].some((c) => Math.abs(u - c) < 0.03); if (cordon) g += ((x + i) & 1) ? 1.2 : -0.8;
      if (roto && y <= top + 1 + Math.round(h(i, k, 86) * 2)) g = y === top ? 0 : 0.2; R.pset(x + i, y, i_rampa(T, g, x + i, y)); } }
  if (!roto) { for (let i = -4; i <= 4; i++) R.pset(x + i, base - al, T[4]); for (const s of [-1, 1]) { const yy = Math.round(base - al * 0.76), xx = Math.round(x + s * al * 0.28); R.pset(xx + s, yy, T[1]); R.pset(xx + s * 2, yy + 1, T[1]); R.pset(xx + s, yy + 2, T[1]); } }
  for (let i = -6; i <= 6; i++) { const c = R.pget(x + i, base + 1); if (c) R.pset(x + i, base + 1, i_mix(c, I_C.k, 0.4)); }
}

// las losas de la calle (de y0 a y1): un mosaico irregular con juntas de ceniza clara
function i_losas(R, y0, y1) {
  const L = i_pal('#6e6256', '#8a7c6c', '#a49482', '#bcab96'), J = hex('#d4c8b4');
  for (let y = y0; y <= y1; y++) for (let x = 0; x < 320; x++) {
    const gx = x / 20, gy = (y - y0) / 7; let d1 = 9, d2 = 9, id = 0;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const cx = Math.floor(gx) + i, cy = Math.floor(gy) + j, px = cx + h(cx, cy, 87), py = cy + h(cx, cy, 88), d = Math.hypot((gx - px) * 1.4, gy - py); if (d < d1) { d2 = d1; d1 = d; id = cx * 7 + cy; } else if (d < d2) d2 = d; }
    R.pset(x, y, d2 - d1 < 0.12 ? J : i_rampa(L, 1.6 + (h(id, 1, 89) - 0.5) * 1.4 + (y - y0) / (y1 - y0) * 0.5 + (h(x, y, 90) < 0.06 ? 1 : 0), x, y));
  }
}

// el fresco de los barcos, delfines y golondrinas (en un rectángulo x0..x1, y0..y1, escala s): el fondo de cal, las
// rocas de bandas con lirios arriba, las golondrinas, el pueblo de la orilla, el mar de ondas, los barcos y los delfines
function i_pintaFresco(R, x0, y0, x1, y1, s) {
  const F = I_FR, w = x1 - x0, hh = y1 - y0, X = (u) => Math.round(x0 + u * w), Y = (v) => Math.round(y0 + v * hh), ps = (x, y, c) => { if (x >= x0 && x <= x1 && y >= y0 && y <= y1) R.pset(x, y, c); };
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) R.pset(x, y, i_rampa(F.cal, 1.6 + (i_vn(x / 4, y / 4, 91) - 0.5) * 0.9, x, y));
  // el mar de ondas (la mitad de abajo)
  const ym = Y(0.52);
  for (let y = ym; y <= y1; y++) for (let x = x0; x <= x1; x++) { const borde = y < ym + 2 + Math.round(Math.sin(x * 0.2 / s) * 1.5 * s); if (borde) continue; const onda = (y - ym + Math.round(Math.sin(x * 0.16 / s + y * 0.4) * 2 * s)) % Math.max(3, Math.round(5 * s)) === 0; R.pset(x, y, onda ? F.azulO : F.azul); }
  // las rocas de bandas con lirios, arriba a los lados
  for (const [a, b, kk] of [[0, 0.36, 0], [0.62, 1, 1]]) for (let x = X(a); x <= X(b); x++) { const u = (x - X(a)) / (X(b) - X(a)), top = Y(0.24 + 0.12 * Math.sin(u * 5 + kk * 2) + 0.06 * Math.sin(u * 13 + kk)), bot = Y(0.5);
    for (let y = top; y <= bot; y++) { const band = Math.floor((y - top) / (3.5 * s) + Math.sin(x * 0.07 / s) * 1.2), m = ((band % 3) + 3) % 3, ln = ((y - top) % Math.round(3.5 * s)) === 0; ps(x, y, y === top ? F.negro : ln ? F.negro : [F.rojo, F.azulR, F.ocre][m]); }
    if (Math.round(u * 1000) % Math.round(140 * s) === 0 && u > 0.05 && u < 0.95) { let lx = x; for (let j = 1; j <= 9 * s; j++) { lx += j % 3 === 0 ? 1 : 0; ps(lx, top - j, F.rojoO); } const fy = Math.round(top - 9 * s); for (const [dx, dy] of [[0, 0], [-1, -1], [1, -1], [-2, -2], [2, -2], [0, -2], [-1, 1], [1, 1], [3, -1], [-3, -1]]) ps(lx + dx, fy + dy, F.rojo); } }
  // el pueblo de la orilla, a la izquierda
  for (let j = 0; j < 7; j++) { const bx = X(0.02 + (j % 4) * 0.035), by = Y(0.52 - Math.floor(j / 4) * 0.1 - (j % 2) * 0.03), bw = Math.round(8 * s), bh = Math.round(7 * s);
    for (let y = by - bh; y <= by; y++) for (let x = bx; x <= bx + bw; x++) ps(x, y, y === by - bh || x === bx || x === bx + bw ? F.negro : [F.ocre, F.cal[3], F.rojo, F.cal[3]][j % 4]);
    for (let y = by - bh + 2; y <= by - 2; y += 3) for (let x = bx + 2; x <= bx + bw - 2; x += 3) ps(x, y, F.negro); }
  // las golondrinas del fresco, en vuelo y de perfil como en Akrotiri: el cuerpo, la cabeza con la garganta roja, las
  // alas en «V» abierta (alzadas) o barridas hacia atrás, la cola en horquilla; de distintos tamaños, una pareja que se
  // encuentra pico con pico y las demás cruzando en varias direcciones (nunca en «X»)
  // (en el fresco pequeño de la vista general van solo tres, más grandes que la escala, para que se lean)
  const kg = Math.max(s * 0.6, 0.44), GL = s >= 1 ? [[0.2, 0.15, 0.95, -1, 0, 0.12], [0.41, 0.2, 0.82, 1, 1, -0.12], [0.49, 0.18, 0.74, -1, 0, 0.1], [0.545, 0.06, 0.6, -1, 0, 0.28], [0.63, 0.17, 0.86, 1, 1, 0.16], [0.735, 0.1, 0.66, -1, 1, -0.22]]
    : [[0.2, 0.12, 1, -1, 0, 0.12], [0.47, 0.3, 0.85, 1, 1, -0.12], [0.66, 0.08, 0.9, -1, 0, 0.2]];
  for (const [u, v, m, d, pose, ang] of GL)
    p_golondrina(ps, X(u), Y(v), kg * m, d, pose, ang, { k: F.negro, ala: F.azulD, luz: F.azulR, pecho: F.cal[3], rojo: F.rojo });
  // los barcos: el casco en media luna con la popa en voluta, la banda, el toldo, los remos y la vela
  const barco = (u0, u1, v, d, vela) => { const xa = X(u0), xb = X(u1), yb = Y(v), L = xb - xa;
    for (let x = xa; x <= xb; x++) { const u = (x - xa) / L, uu = d > 0 ? u : 1 - u, cur = Math.pow(Math.abs(uu - 0.5) * 2, 3) * 7 * s; const top = Math.round(yb - 3 * s - cur * (uu < 0.5 ? 1.4 : 0.6)), bot = Math.round(yb + 2 * s - cur * 0.2);
      for (let y = top; y <= bot; y++) ps(x, y, y === top || y === bot ? F.negro : (y - top) < 2 * s ? F.ocre : (Math.floor(x / (3 * s)) & 1) && (y - top) < 4 * s ? F.rojo : F.negroS);
      if (x % Math.round(3 * s) === 0 && uu > 0.15 && uu < 0.85) for (let j = 0; j < 6 * s; j++) ps(x - Math.round(j * 0.5) * d, bot + j, F.negro); }
    const tx = X(d > 0 ? u0 + (u1 - u0) * 0.2 : u1 - (u1 - u0) * 0.32); for (let y = yb - 9 * s; y <= yb - 3 * s; y++) for (let x = tx; x <= tx + 10 * s; x++) ps(x, y, y === Math.round(yb - 9 * s) ? F.negro : (Math.floor((x - tx) / (2 * s)) & 1) ? F.rojo : F.cal[3]);
    const mx = X((u0 + u1) / 2); for (let y = yb - (vela ? 26 : 16) * s; y <= yb - 3 * s; y++) ps(mx, y, F.negro);
    if (vela) for (let y = yb - 25 * s; y <= yb - 12 * s; y++) for (let x = mx - 9 * s; x <= mx + 9 * s; x++) ps(Math.round(x), Math.round(y), (Math.floor((x - mx) / (3 * s)) & 1) ? F.rojo : F.cal[3]);
    for (let j = 0; j < 4 * s; j++) ps(xb * (d > 0 ? 1 : 0) + xa * (d > 0 ? 0 : 1) + j * d, yb - 3 * s - j, F.negro); };
  barco(0.14, 0.46, 0.78, 1, false); barco(0.56, 0.9, 0.9, -1, true);
  // los delfines que saltan
  const delfin = (cx, cy, d, a) => { for (let i = -7; i <= 7; i++) { const u = i / 7, yy = cy - Math.round((1 - u * u) * 3 * a), th = Math.round((1 - Math.abs(u)) * 2 + 0.5); for (let j = -th; j <= th; j++) for (let p = 0; p < s; p++) ps(Math.round(cx + i * d * s) + p, Math.round(yy + j * s), j < 0 ? F.azulD : j === th ? F.cal[3] : F.azulR); }
    for (const [dx, dy] of [[-8, -1], [-9, -2], [-9, 1], [-10, 2], [0, -5], [1, -5], [1, -6]]) ps(Math.round(cx + dx * d * s), Math.round(cy + dy * s), F.negro); ps(Math.round(cx + 5 * d * s), Math.round(cy - 2 * s), F.negro); };
  for (const [u, v, d] of [[0.5, 0.66, 1], [0.55, 0.74, 1], [0.08, 0.84, -1], [0.95, 0.72, -1]]) delfin(X(u), Y(v), d, 1);
}
const I_FR = { cal: i_pal('#c8bca4', '#dcd2bc', '#ece4d0', '#f6f0e2'), azul: hex('#5a92c4'), azulO: hex('#3a6ea4'), azulR: hex('#4a6a8a'), azulD: hex('#2a3e5a'), rojo: hex('#c0442c'), rojoO: hex('#8a2a1c'), ocre: hex('#d89a40'), negro: hex('#2a2224'), negroS: hex('#4a3a34') };

// la ceniza que todavía tapa parte del fresco: de x > el borde (en diagonal) hacia la derecha
function i_polvoFresco(R, x0, y0, x1, y1, borde, t) {
  const P = I_C, C0 = i_pal('#a09484', '#b8ac9a', '#cec2ae', '#ddd2bf');
  for (let y = y0; y <= y1; y++) { const bx = borde(y);
    for (let x = Math.max(x0, Math.floor(bx - 3)); x <= x1; x++) { const d = (x - bx + (i_vn(x / 3, y / 3, 92) - 0.5) * 7) / 9; if (d < 0) continue;
      const a = i_cl(0.45 + d * 0.5); if (a < 0.9 && i_bay(x, y) > a) continue; R.pset(x, y, i_rampa(C0, 1.4 + (i_vn(x / 2, y / 2, 93) - 0.5) * 1.8, x, y)); } }
}

// el fondo fijo de Akrotiri general
function i_akrotiriFijo(R) {
  const P = I_C, W = P.madera, S = new Uint8Array(57600), Y = I_AK;
  // el cielo y la ladera del fondo (con bancales, olivos y una ermita)
  for (let y = 0; y <= 44; y++) for (let x = 0; x < 320; x++) { R.pset(x, y, i_rampa(P.cielo, 2.5 + y * 0.1, x, y)); S[y * 320 + x] = 1; }
  for (let x = 0; x < 320; x++) { const top = Math.round(29 + 5 * Math.sin(x * 0.012 + 1) + 3 * i_vn(x / 18, 0, 94)); for (let y = top; y <= 44; y++) { S[y * 320 + x] = 0; const ban = (y - top + Math.round(x * 0.04)) % 4 === 0; R.pset(x, y, h(x, y, 95) < 0.08 ? P.olivo : i_rampa(ban ? P.matorral : P.ocre, 2.6 - (y - top) * 0.05 + (h(x, y, 96) - 0.5), x, y)); } }
  for (let y = 31; y <= 34; y++) for (let x = 226; x <= 232; x++) R.pset(x, y, x === 226 ? P.sombraCasa : P.cal); for (let i = -2; i <= 2; i++) R.pset(229 + i, 30 - (Math.abs(i) < 2 ? 1 : 0), hex('#3a6aa8')); R.pset(229, 28, hex('#3a6aa8'));
  // los postes de la lona sobre el borde de la zanja
  for (const px of Y.postes) for (let y = 10; y <= 44; y++) { R.pset(px, y, W[3]); R.pset(px + 1, y, W[1]); S[y * 320 + px] = 0; S[y * 320 + px + 1] = 0; }
  // la lona: paños combados entre vigas, translúcidos (más claros en el centro), con costuras y manchas; las rendijas
  for (let x = 0; x < 320; x++) { const m = x % 64, yb = Y.lona(x), rend = Y.rendijas.some(([a, b]) => x >= a && x <= b);
    for (let y = 0; y <= yb; y++) { if (rend && y > 3) continue; const u = Math.sin(Math.PI * m / 64), tranq = i_calma(x, y) ? 0.4 : 1;
      let g = 2 + u * 1.2 - (y / Math.max(1, yb)) * 0.6 + (i_vn(x / 9, y / 5, 97) - 0.5) * 0.9 * tranq - ((x % 11 === 0) ? 0.7 * tranq : 0); if (m < 3) g = 0.6;
      R.pset(x, y, i_rampa(I_LONA, g, x, y)); S[y * 320 + x] = 0; } }
  // el borde de la zanja y la pared de ceniza (de y 40 a la calle)
  for (let x = 0; x < 320; x++) { const yr = Y.borde(x); for (let y = yr; y <= 140; y++) { R.pset(x, y, y <= yr + 1 ? (y === yr ? P.estratos[0][2] : P.estratos[4][1]) : i_tefra(x, y)); S[y * 320 + x] = 0; } }
  // la casa de la izquierda: tres pisos, el de arriba roto, sillares en la esquina, vigas, ventanas y puerta
  const techoI = (x) => Math.round(58 + 5 * i_vn(x / 6, 0, 98) + (x > 70 ? (x - 70) * 0.2 : 0));
  i_mamposteria(R, 2, 54, 98, 140, 100, techoI); i_sillares(R, 86, 60, 98, 140, 101);
  i_viga(R, 2, 98, 76); i_viga(R, 2, 98, 108);
  i_vano(R, 22, 64, 34, 72, { ceniza: 0.5 }); i_vano(R, 14, 84, 30, 101, { parteluz: true, ceniza: 0.25 }); i_vano(R, 52, 84, 72, 101, { parteluz: true, ceniza: 0.3 });
  i_vano(R, 34, 114, 50, 140, { puerta: true, ceniza: 0.18 }); i_vano(R, 64, 116, 76, 128, { ceniza: 0.2 });
  // el callejón: ceniza caída al pie
  for (let x = 99; x <= 127; x++) { const yt = 132 - Math.round(Math.sin((x - 99) / 28 * Math.PI) * 6); for (let y = yt; y <= 140; y++) R.pset(x, y, i_tefra(x, y + 40, 4)); }
  // la casa del centro: dos pisos, la fachada de arriba caída deja ver el fresco
  const techoC = (x) => Math.round(68 + 4 * i_vn(x / 5, 1, 102));
  i_mamposteria(R, 128, 66, 208, 140, 104, techoC);
  i_pintaFresco(R, Y.fresco[0], Y.fresco[1], Y.fresco[2], Y.fresco[3], 0.55);
  for (let y = Y.fresco[1] - 2; y <= Y.fresco[3] + 2; y++) for (const [xa, dir] of [[Y.fresco[0] - 1, -1], [Y.fresco[2] + 1, 1]]) { const n = Math.round(h(y >> 1, xa, 103) * 3); for (let i = 0; i <= n; i++) R.pset(xa + i * dir * -1 + (dir > 0 ? -n : n) * 0, y, P.estratos[3][1]); }
  for (let x = Y.fresco[0] - 2; x <= Y.fresco[2] + 2; x++) { R.pset(x, Y.fresco[3] + 1, P.estratos[3][0]); const n = Math.round(h(x >> 1, 7, 105) * 3); for (let j = 0; j < n; j++) R.pset(x, Y.fresco[1] - 1 - j, i_tefra(x, Y.fresco[1] - j)); }
  i_viga(R, 128, 208, 106); i_viga(R, 128, 208, 72);
  for (let j = 0; j < 4; j++) { const xa = 134 + j * 18; i_vano(R, xa, 114, xa + 12, 140, { puerta: true, ceniza: 0.12 }); for (const [dx, al] of [[3, 10], [9, 12]]) i_tinaja(R, xa + dx, 139, al, false, j * 3 + dx); }
  // la casa de la derecha: dos pisos y la ceniza que aún la tapa por arriba; la escalera de piedra
  const techoD = (x) => Math.round(64 + 6 * i_vn(x / 7, 2, 106) + (x > 270 ? -((x - 270) * 0.1) : 0));
  i_mamposteria(R, 210, 60, 319, 140, 107, techoD); i_sillares(R, 210, 66, 220, 140, 108);
  i_viga(R, 210, 319, 106); i_viga(R, 210, 319, 74);
  i_vano(R, 248, 84, 262, 105, { puerta: true, ceniza: 0.08 }); i_vano(R, 276, 84, 296, 100, { parteluz: true, ceniza: 0.3 }); i_vano(R, 270, 116, 284, 140, { puerta: true, ceniza: 0.15 });
  for (let x = 222; x < 320; x++) { const yt = techoD(x) - 2 - Math.round(Math.max(0, x - 286) * 0.35); for (let y = yt; y < techoD(x) + 2; y++) R.pset(x, y, i_tefra(x, y + 20, 5)); }
  // la escalera de piedra adosada: ocho peldaños (huella clara, tabica en sombra) sobre su muro de mampostería, y el
  // rellano ante la puerta de arriba
  { const ST = i_pal('#5a4e40', '#7a6c5a', '#968670', '#b0a08a', '#d8cab0', '#ece0c8');
    for (let x = 212; x <= 264; x++) { const j = Math.min(8, Math.floor((x - 212) / 4) + 1), top = 140 - j * 4, fr = (x - 212) % 4 === 0 && x < 244;
      for (let y = top; y <= 140; y++) { const d = y - top; let c; if (d === 0) c = ST[5]; else if (d === 1) c = ST[4]; else if (fr && d < 5) c = ST[1]; else if (d < 4 && x < 244) c = ST[2];
        else { const fila = Math.floor((y - top) / 4), id = Math.floor((x + fila * 5) / 7); c = (y - top) % 4 === 0 || (x + fila * 5) % 7 === 0 ? ST[0] : i_rampa(ST, 1.6 + (h(id, fila, 109) - 0.5) * 1.2 - (x < 216 ? 0.6 : 0), x, y); }
        R.pset(x, y, c); } }
    for (let y = 108; y <= 140; y++) R.pset(264, y, ST[0]); }
  // la calle de losas y el suelo de la excavación
  i_losas(R, 141, 156);
  for (let y = 157; y < 180; y++) for (let x = 0; x < 320; x++) { let g = 2.4 - (y - 157) * 0.04 + (i_vn(x / 4, y / 3, 110) - 0.5) * 1.3; if (h(x, y, 111) < 0.05) g += 1.3; if (h(x, y, 112) < 0.02) g -= 1.5;
    R.pset(x, y, h(x >> 1, y, 113) < 0.008 ? hex('#a85a36') : i_rampa(i_pal('#6a5c50', '#84766a', '#9e9082', '#b8aa9a', '#cec2b2'), g, x, y)); }
  for (let x = 0; x < 320; x++) R.pset(x, 156, hex('#5a4e44'));
  i_sueloDetalle(R, 158, 179, 0);
  // el cordel de la cuadrícula con sus estacas
  for (const px of [30, 140, 250]) { for (let y = 168; y <= 177; y++) { R.pset(px, y, W[4]); R.pset(px + 1, y, W[1]); } }
  for (let x = 30; x <= 251; x++) R.pset(x, 170 + Math.round(Math.sin((x - 30) % 110 / 110 * Math.PI) * 1.2), hex('#f0e8d0'));
  // la hilera de tinajas de la calle (una rota, con cascos), cestos de goma, el montón de ceniza con la pala, la
  // carretilla y la mira a rayas
  for (const [x, al, roto] of [[222, 21, false], [238, 23, false], [254, 20, true], [278, 22, false], [294, 19, false]]) i_tinaja(R, x, 150, al, roto, x);
  for (const [x, y] of [[258, 152], [262, 151], [250, 153]]) { R.pset(x, y, hex('#a05a36')); R.pset(x + 1, y, hex('#c07a4a')); }
  for (const [x, y] of [[104, 150], [116, 150], [110, 142]]) for (let j = 0; j <= 7; j++) { const w = 6 - j * 0.3; for (let i = Math.round(-w); i <= w; i++) R.pset(x + i, y - j, j === 7 ? P.gomaL : i_rampa(P.goma, 1.3 + i / w, x + i, y - j)); }
  for (let y = 136; y <= 151; y++) { const w = (y - 136) * 1.3; for (let x = Math.round(150 - w); x <= 150 + w; x++) R.pset(x, y, i_tefra(x, y + 15, 6)); }
  R.linea(147, 151 - 22, 151, 140, W[3]); R.linea(148, 151 - 22, 152, 140, W[1]); for (let y = 140; y <= 146; y++) for (let x = 150; x <= 154; x++) R.pset(x, y, x === 154 ? P.hierro : P.hierroL);
  { const bx = 192; for (let y = 140; y <= 148; y++) { const w = 12 - (y - 140) * 0.8; for (let x = Math.round(bx - w); x <= bx + w; x++) R.pset(x, y, y === 140 ? hex('#a8b4a0') : i_rampa(i_pal('#3a4a3a', '#4e624e', '#6a7e66'), 1.4 + (x - bx) / w, x, y)); }
    i_disco(R, bx + 10, 150, 3, P.k); i_disco(R, bx + 10, 150, 1.5, P.hierroL); R.linea(bx - 10, 141, bx - 20, 147, W[3]); R.linea(bx - 10, 142, bx - 20, 148, W[1]); R.linea(bx - 6, 148, bx - 7, 152, P.hierro); }
  for (let y = 96; y <= 148; y++) { R.pset(92, y, Math.floor(y / 6) & 1 ? hex('#c83a2a') : P.blanco); R.pset(93, y, Math.floor(y / 6) & 1 ? hex('#8a2a1e') : hex('#c8c4bc')); }
  // la escalera de mano, apoyada en la casa de la derecha
  for (let y = 80; y <= 150; y++) { const u = (150 - y) / 70, xl = Math.round(298 + u * 4), xr = xl + 10; R.pset(xl, y, W[4]); R.pset(xl + 1, y, W[1]); R.pset(xr, y, W[4]); R.pset(xr + 1, y, W[1]); if ((150 - y) % 8 === 4) for (let x = xl + 2; x < xr; x++) { R.pset(x, y, W[4]); R.pset(x, y + 1, W[1]); } }
  return { S };
}

// el suelo de una excavación (de y0 a y1): la sombra junto al muro, manchas de tierra húmeda, huellas de botas, marcas
// de paleta, guijarros con su luz y su sombra, y cascos de cerámica
function i_sueloDetalle(R, y0, y1, k) {
  const P = I_C, os = (x, y, a) => { const c = R.pget(x, y); if (c) R.pset(x, y, i_mix(c, P.k, a)); }, cl = (x, y, a) => { const c = R.pget(x, y); if (c) R.pset(x, y, i_mix(c, P.blanco, a)); };
  for (let x = 0; x < 320; x++) for (let j = 0; j < 3; j++) os(x, y0 + j, 0.22 - j * 0.07);
  for (let y = y0; y <= y1; y++) for (let x = 0; x < 320; x++) { const n = i_vn(x / 22, y / 6, 150 + k); if (n > 0.66 && i_bay(x, y) < (n - 0.66) * 3) os(x, y, 0.16); }
  for (let q = 0; q < 22; q++) { const x = Math.round(10 + h(q, 1, 151 + k) * 296), y = Math.round(y0 + 3 + h(q, 2, 151 + k) * (y1 - y0 - 6)); for (const [dx, dy] of [[0, 0], [5, 2]]) for (let j = 0; j < 3; j++) for (let i = 0; i < 2; i++) os(x + dx + i, y + dy + j, j === 1 ? 0.1 : 0.2); }
  for (let q = 0; q < 18; q++) { const x = Math.round(h(q, 3, 152 + k) * 316), y = Math.round(y0 + 2 + h(q, 4, 152 + k) * (y1 - y0 - 3)); for (let i = 0; i < 5; i++) cl(x + i, y - (i >> 1), 0.18); }
  for (let q = 0; q < 46; q++) { const x = Math.round(h(q, 5, 153 + k) * 318), y = Math.round(y0 + 2 + h(q, 6, 153 + k) * (y1 - y0 - 2)), big = q % 4 === 0;
    const c = q % 7 === 0 ? hex('#a85a36') : [hex('#8a7e70'), hex('#6e665e'), hex('#b0a492')][q % 3]; R.pset(x, y, c); if (big) { R.pset(x + 1, y, c); R.pset(x, y - 1, i_mix(c, P.blanco, 0.35)); os(x + 1, y + 1, 0.4); os(x + 2, y + 1, 0.3); } else { cl(x, y - 1, 0.2); os(x + 1, y + 1, 0.3); } }
}

const I_TEFRA = [i_pal('#b4a894', '#cfc4ae', '#e2d8c4', '#eee6d6'), i_pal('#9e9282', '#b6aa98', '#cabfac', '#dcd2c0'), i_pal('#a8948a', '#c0ac9e', '#d4c0b0', '#e2d0c0'), i_pal('#b4a894', '#cfc4ae', '#e2d8c4', '#eee6d6'), i_pal('#857a6c', '#9c907e', '#b2a692', '#c6baa6')];

const I_LONA = i_pal('#8a7c5c', '#a89a76', '#c4b690', '#d8cca6', '#e8dfbc', '#f4ecd0');

const I_AK = { postes: [64, 128, 192, 256], rendijas: [[176, 183], [248, 254]], lona: (x) => Math.round(12 + 6 * Math.sin(Math.PI * (x % 64) / 64)), borde: (x) => Math.round(40 + 2 * i_vn(x / 20, 0, 70)), fresco: [138, 76, 200, 104] };

// un obrero diminuto del borde de la zanja (≈ 10 px): 'cesto' (acarrea un cesto al hombro), 'pico' o 'criba'
function i_obrero(R, x, suelo, t, tipo, dir, k) {
  const P = I_C, piel = hex('#c88a5a'), cam = [hex('#e8e4d8'), hex('#5a7aa0'), hex('#b8a274')][k % 3], pan = hex('#4a4038'), anda = tipo === 'cesto', paso = anda ? Math.floor(t * 6) % 2 : 0;
  for (let j = 0; j < 3; j++) { i_ps(R, x - 1 + (j === 0 ? paso : 0), suelo - j, pan); i_ps(R, x + 1 - (j === 0 ? paso : 0), suelo - j, pan); }
  for (let j = 3; j < 7; j++) for (let i = -1; i <= 1; i++) i_ps(R, x + i, suelo - j, cam);
  i_ps(R, x, suelo - 7, piel); i_ps(R, x + dir, suelo - 7, piel); for (let i = -1; i <= 1; i++) i_ps(R, x + i, suelo - 8, hex('#3a2a1e'));
  if (tipo === 'cesto') { for (let i = -2; i <= 1; i++) { i_ps(R, x - dir + i, suelo - 9, P.goma[2]); i_ps(R, x - dir + i, suelo - 10, P.goma[1]); } i_ps(R, x - dir, suelo - 11, P.estratos[0][2]); }
  if (tipo === 'pico') { const a = Math.sin(t * 3 + k) > 0 ? -1.2 : 0.3, hx = x + dir * 2, hy = suelo - 6; for (let i = 0; i < 6; i++) i_ps(R, hx + Math.round(Math.cos(a) * i * dir), hy + Math.round(Math.sin(a) * i), hex('#8a5c34')); const ex = hx + Math.round(Math.cos(a) * 6 * dir), ey = hy + Math.round(Math.sin(a) * 6); for (let i = -2; i <= 2; i++) i_ps(R, ex + Math.round(-Math.sin(a) * i * dir), ey + Math.round(Math.cos(a) * i), P.hierro); }
  if (tipo === 'criba') { const sx = x + dir * 4 + Math.round(Math.sin(t * 14) * 1); for (let i = -3; i <= 3; i++) { i_ps(R, sx + i, suelo - 5, hex('#8a6a44')); i_ps(R, sx + i, suelo - 4, (i & 1) ? hex('#5a5048') : hex('#8a8078')); }
    for (let k2 = 0; k2 < 6; k2++) { const u = (t * 1.5 + k2 / 6) % 1; i_ps(R, sx - 2 + (k2 % 5), suelo - 3 + u * 9, P.estratos[0][1], 0.8 - u * 0.5); } }
}

// el burro con sus serones (≈ 14 × 11 px), que mueve la cola, las orejas y la cabeza
function i_burro(R, x, suelo, t) {
  const P = I_C, G = [hex('#5a524c'), hex('#7a706a'), hex('#9a908a')], cola = Math.sin(t * 2.2) > 0.4 ? 1 : 0, oreja = Math.floor(t * 0.7) % 3 === 0 ? 1 : 0, cab = Math.round(Math.sin(t * 0.8) * 1);
  for (const lx of [-5, -3, 3, 5]) for (let j = 0; j < 4; j++) i_ps(R, x + lx, suelo - j, j === 0 ? P.k : G[0]);
  for (let j = 4; j < 8; j++) for (let i = -6; i <= 6; i++) i_ps(R, x + i, suelo - j, j === 7 ? G[2] : j === 4 ? G[0] : G[1]);
  for (let i = -1; i <= 1; i++) for (let j = 0; j < 4; j++) i_ps(R, x + 7 + i + Math.round(j * 0.5), suelo - 7 - j + cab, G[1]); i_ps(R, x + 10, suelo - 9 + cab, G[2]); i_ps(R, x + 10, suelo - 8 + cab, G[0]);
  i_ps(R, x + 8, suelo - 11 - oreja + cab, G[0]); i_ps(R, x + 9, suelo - 12 + cab, G[0]); i_ps(R, x + 9, suelo - 10 + cab, P.k);
  i_ps(R, x - 7, suelo - 6, G[0]); i_ps(R, x - 8 - cola, suelo - 5, G[0]); i_ps(R, x - 8 - cola, suelo - 4, P.k);
  for (const sx of [-4, 1]) for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) i_ps(R, x + sx + i, suelo - 4 - j - 1, j === 3 ? hex('#c8a060') : (i + j) & 1 ? hex('#a07a40') : hex('#8a6430'));
}

function i_akrotiri(R, t, o) {
  const P = I_C, Y = I_AK, { S } = i_fijo(R, 'af-akrotiri', () => i_akrotiriFijo(R));
  // las nubes que pasan por la franja de cielo
  for (let j = 0; j < 4; j++) { const w = 14 + h(j, 1, 120) * 10, x = ((h(j, 2, 120) * 400 + t * 2.4) % 400) - 40, y = 24 + h(j, 3, 120) * 5; i_nube3(R, x, y, w, P.nube, 0.5, (xx, yy) => S[yy * 320 + xx] === 1); }
  // el dobladillo de la lona que ondea
  for (let x = 0; x < 320; x++) { if (Y.rendijas.some(([a, b]) => x >= a && x <= b)) continue; const yb = Y.lona(x), d = Math.round(1 + Math.sin(x * 0.22 - t * 3.4) * 1.2 + Math.sin(x * 0.07 + t * 1.3) * 0.8);
    for (let y = yb + 1; y <= yb + d; y++) i_ps(R, x, y, I_LONA[2]); i_ps(R, x, yb + Math.max(1, d), I_LONA[0]); }
  // el sol que entra por las rendijas: los haces tramados y el polvo que flota en ellos
  const luz = 0.2 + 0.05 * Math.sin(t * 0.5), B = R.buf, col = hex('#fff0c8');
  for (const [a, b] of Y.rendijas) for (let y = 16; y < 180; y++) { const d = (y - 14) * 0.28, xa = Math.round(a - d - (y - 14) * 0.04), xb = Math.round(b - d + (y - 14) * 0.04);
    for (let x = Math.max(0, xa); x <= Math.min(319, xb); x++) { if (((x + y) & 1) && x !== xa && x !== xb) continue; const i = y * 320 + x; B[i] = i_mix(B[i], col, luz * (x === xa || x === xb ? 0.5 : 1)); } }
  for (const [a, b] of Y.rendijas) for (let k = 0; k < 14; k++) { const u = (h(k, a, 121) + t * 0.02 * (1 + k % 3)) % 1, y = 20 + u * 150, x = (a + b) / 2 - (y - 14) * 0.28 + (h(k, 5, 121) - 0.5) * (6 + u * 10) + Math.sin(t + k) * 2; if (Math.sin(t * 2 + k * 1.7) > -0.3) i_ps(R, x, y, P.mota, 0.9); }
  // la vida del borde de la zanja: el burro, el que acarrea, el del pico, el que criba
  const ys = (x) => Y.borde(Math.round(x));
  i_burro(R, 44, ys(44) + 1, t);
  { const x = ((t * 5) % 160) + 70; i_obrero(R, x, ys(x) + 1, t, 'cesto', 1, 0); }
  i_obrero(R, 214, ys(214) + 1, t, 'pico', -1, 1);
  i_obrero(R, 168, ys(168) + 1, t, 'criba', 1, 2);
  // la polea: el trípode, la cuerda y el cubo que sube y baja
  { const px = 113, py = 24; R.linea(px, py, px - 6, ys(px) + 1, P.madera[2]); R.linea(px, py, px + 6, ys(px) + 1, P.madera[3]); R.linea(px, py, px + 1, ys(px) + 1, P.madera[1]); i_disco(R, px, py + 1, 1.5, P.hierro);
    const yb = Math.round(76 + 44 * (0.5 - 0.5 * Math.cos(t * 0.55))), sw = Math.round(Math.sin(t * 1.3) * 1); R.linea(px + 1, py + 2, px + 1 + sw, yb - 3, P.cuerda);
    for (let y = yb - 2; y <= yb + 3; y++) for (let x = px - 2 + sw; x <= px + 4 + sw; x++) R.pset(x, y, y === yb - 2 ? P.hierroL : x === px + 4 + sw ? P.hierro : hex('#7a7e86'));
    R.pset(px + 1 + sw, yb - 3, P.hierro); }
  // la bombilla de obra en la puerta de la casa de la izquierda, que parpadea
  { const on = Math.sin(t * 13) > -0.85 ? 1 : 0.5; R.linea(42, 114, 42, 121, P.k); i_disco(R, 42, 123, 4, hex('#ffd890'), 0.22 * on); i_disco(R, 42, 123, 1.5, hex('#fff4c0'), on); }
  // las golondrinas de verdad, que cruzan bajo la lona
  for (let k = 0; k < 3; k++) { const a = t * (0.55 + k * 0.12) + k * 2.1, x = 160 + Math.sin(a) * 150, y = 62 + Math.sin(a * 2.3 + k) * 14 + k * 8, d = Math.cos(a) > 0 ? 1 : -1, up = Math.sin(t * 12 + k) > 0;
    for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [-2, up ? -2 : 1], [-1, up ? -1 : 1], [2, up ? -2 : 1], [1, up ? -1 : 1], [-3, -1], [-4, 0]]) i_ps(R, x + (dx < -2 ? dx * d : dx * d), y + dy, hex('#1e2638')); i_ps(R, x + d, y + 1, hex('#c03a2a')); }
  // el fresco: la ceniza que aún lo tapa
  const fr = i_cl(o.fresco ?? 1); if (fr < 1) { const [x0, y0, x1, y1] = Y.fresco; i_polvoFresco(R, x0, y0, x1, y1, (y) => x0 + (x1 - x0 + 10) * fr + (y1 - y) * 0.5, t); }
  return { suelo: 156, libre: [24, 206], fresco: Y.fresco, puertas: { izquierda: [34, 50], centro: [134, 206], derecha: [270, 284], arriba: [248, 262, 105] }, escalera: [212, 246], escaleraMano: [298, 312], tinajas: [216, 300, 150], carretilla: [178, 206], cestos: [98, 124], polea: [113, 24], borde: 41 };
}

function i_frescoFijo(R) {
  const P = I_C, W = P.madera, F = I_FR;
  // la pared enlucida, la ceniza de arriba y la viga
  for (let y = 0; y < 150; y++) for (let x = 0; x < 320; x++) { const top = 12 + Math.round(3 * i_vn(x / 10, 0, 130)); R.pset(x, y, y < top ? i_tefra(x, y * 2 + 30, 7) : i_rampa(i_pal('#8e7e66', '#a8987e', '#c0b096', '#d2c4aa'), 2 + (i_vn(x / 5, y / 5, 131) - 0.5) * 1.4 + (h(x, y, 132) < 0.04 ? -1 : 0), x, y)); }
  for (let x = 0; x < 96; x++) { R.pset(x, 14, W[4]); R.pset(x, 15, W[3]); R.pset(x, 16, W[2]); R.pset(x, 17, W[1]); }
  // el fresco con su marco de cenefas
  i_pintaFresco(R, 18, 28, 302, 125, 1.6);
  for (const [ya, inv] of [[20, false], [126, true]]) for (let y = ya; y < ya + 8; y++) for (let x = 18; x <= 302; x++) { const r = inv ? ya + 7 - y : y - ya; let c;
    if (r < 2) c = F.rojo; else if (r === 2 || r === 6) c = F.cal[2]; else if (r === 7) c = F.ocre; else { const m = (x - 18) % 10, d = Math.abs(m - 5) + Math.abs(r - 4); c = d <= 1 ? hex('#3a6aa0') : (m === 0 && r === 4) ? F.rojo : F.cal[2]; } R.pset(x, y, c); }
  // las faltas de enlucido y las grietas
  for (const [cx, cy, r, k] of [[250, 46, 13, 0], [118, 116, 8, 1], [292, 84, 11, 2], [30, 34, 7, 3]]) for (let y = cy - r - 3; y <= cy + r + 3; y++) for (let x = cx - r - 4; x <= cx + r + 4; x++) { const d = Math.hypot((x - cx) / 1.2, y - cy) / (r * (0.75 + 0.5 * i_vn(Math.atan2(y - cy, x - cx) * 2 + k * 5, k, 133))); if (d > 1.12 || x > 304 || x < 16) continue; R.pset(x, y, d > 1 ? i_mix(R.pget(x, y), P.k, 0.35) : d > 0.9 ? hex('#8a7a62') : i_rampa(i_pal('#9a8a70', '#b4a486', '#c8b898'), 1.4 + (h(x, y, 134) - 0.5) * 1.6, x, y)); }
  for (const [x0, y0, n] of [[70, 28, 40], [182, 125, 30], [236, 60, 50], [150, 40, 26]]) { let x = x0, y = y0; for (let i = 0; i < n; i++) { R.pset(x, y, hex('#4a3a30')); if (i % 3 === 0) R.pset(x + 1, y, hex('#e8dcc8')); y += h(i, x0, 135) < 0.7 ? 1 : -1; x += h(i, y0, 136) < 0.5 ? 1 : -1; } }
  // la pátina: el blanco de cal que ha perdido tono a trozos
  for (let y = 28; y <= 125; y++) for (let x = 18; x <= 302; x++) if (i_vn(x / 16, y / 10, 137) > 0.62 && i_bay(x, y) < 0.35) R.pset(x, y, i_mix(R.pget(x, y), hex('#b8a888'), 0.3));
  // el zócalo ocre veteado
  for (let y = 134; y < 150; y++) for (let x = 0; x < 320; x++) { const v = Math.sin(x * 0.08 + Math.sin(y * 0.5 + x * 0.02) * 2); R.pset(x, y, y === 134 ? F.rojo : Math.abs(v) < 0.08 ? hex('#8a5a2a') : i_rampa(i_pal('#a06a30', '#be8640', '#d4a058'), 1.4 + v * 0.5 + (h(x, y, 138) - 0.5) * 0.6, x, y)); }
  // el suelo de ceniza
  for (let y = 150; y < 180; y++) for (let x = 0; x < 320; x++) { let g = 2.4 - (y - 150) * 0.04 + (i_vn(x / 4, y / 3, 139) - 0.5) * 1.3; if (h(x, y, 140) < 0.05) g += 1.2; R.pset(x, y, i_rampa(i_pal('#5e5248', '#7a6c60', '#968878', '#b0a290', '#c8bca8'), g, x, y)); }
  for (let x = 0; x < 320; x++) { R.pset(x, 150, hex('#3e342c')); R.pset(x, 151, hex('#5e5248')); }
  i_sueloDetalle(R, 153, 179, 1);
  // la bandeja de madera con fragmentos de fresco
  for (let y = 164; y <= 172; y++) for (let x = 228; x <= 270; x++) { const borde = y === 164 || y === 172 || x === 228 || x === 270; R.pset(x, y, borde ? (y === 164 ? W[5] : W[1]) : i_rampa(W, 3.4 + (h(x >> 2, y, 141) - 0.5), x, y)); }
  for (let k = 0; k < 9; k++) { const x = 232 + (k % 5) * 7 + (k > 4 ? 3 : 0), y = 166 + (k > 4 ? 3 : 0); for (let j = 0; j < 2; j++) for (let i = 0; i < 4; i++) R.pset(x + i, y + j, [F.azul, F.rojo, F.cal[3], F.ocre][k % 4]); R.pset(x + 3, y + 1, P.k); }
  // el cuaderno abierto (trazos, sin letras) y el lápiz
  for (let y = 162; y <= 172; y++) for (let x = 190; x <= 218; x++) R.pset(x, y, x === 204 ? hex('#a8a090') : y === 172 ? hex('#8a8478') : P.blanco);
  for (let y = 164; y <= 170; y += 2) { R.linea(192, y, 202, y, hex('#8a9ab0')); R.linea(206, y, 214 - (y % 4), y, hex('#8a9ab0')); }
  R.linea(212, 176, 224, 170, hex('#e8b030')); R.pset(224, 170, P.k);
  // la paleta de albañil y dos pinceles
  for (let i = 0; i < 9; i++) for (let j = 0; j <= Math.round(i * 0.5); j++) R.pset(160 + i, 174 + j - Math.round(i * 0.25), P.hierroL); R.linea(150, 172, 159, 174, W[3]);
  R.linea(176, 177, 186, 175, W[4]); for (let j = 0; j < 3; j++) R.pset(187, 174 + j, hex('#3a2a1e')); R.linea(178, 179, 186, 178, W[3]);
  // el quinqué (la llama la anima i_fresco)
  for (let y = 162; y <= 172; y++) { const w = y > 166 ? 5 : 3; for (let x = 296 - w; x <= 296 + w; x++) R.pset(x, y, y > 166 ? (x > 296 ? hex('#8a6a2a') : hex('#d8b050')) : i_mix(hex('#c8d8e0'), P.blanco, 0.3)); }
}

function i_fresco(R, t, o) {
  const P = I_C;
  i_fijo(R, 'af-fresco', () => i_frescoFijo(R));
  const limpio = i_cl(o.limpio ?? Math.min(0.92, 0.25 + t * 0.04)), F0 = 18, F1 = 302, borde = (y) => F0 + (F1 - F0 + 40) * limpio + (140 - y) * 0.9 - 40;
  // la ceniza que aún tapa el fresco, más gruesa abajo (también tapa la cenefa de abajo y el filo del zócalo)
  i_polvoFresco(R, F0, 20, F1, 146, borde, t);
  // la luz cálida de la lámpara de obra que entra desde la izquierda, que respira
  const B = R.buf, lz = hex('#fff0c8'), a0 = 0.1 + 0.03 * Math.sin(t * 0.6);
  for (let y = 18; y < 150; y += 1) for (let x = 0; x < 200; x++) { if (((x + y) & 1) === 0) continue; const d = Math.hypot((x - 40) / 160, (y - 60) / 90); if (d < 1) { const i = y * 320 + x; B[i] = i_mix(B[i], lz, a0 * (1 - d)); } }
  // la sombra de la lona que ondea fuera y pasa despacio por la pared
  { const cx = 160 + Math.sin(t * 0.35) * 150; for (let y = 18; y < 150; y++) { const xc = cx + (y - 18) * 0.4; for (let x = Math.max(0, Math.round(xc - 26)); x <= Math.min(319, Math.round(xc + 26)); x++) { const d = Math.abs(x - xc) / 26; if (i_bay(x, y) < 0.45 * (1 - d * d)) { const i = y * 320 + x; B[i] = i_mix(B[i], P.k, 0.12); } } } }
  // una salamanquesa que corre por el zócalo, se para y sigue
  { const fase = t * 0.9, x = Math.round(((Math.floor(fase) * 9 + i_ss(0, 0.6, fase % 1) * 9) % 380) - 30), y = 141, pata = Math.floor(fase * 6) % 2, G = [hex('#5a5a3a'), hex('#7a7a4e'), hex('#9a9a66')];
    for (let i = 0; i < 6; i++) i_ps(R, x + i, y, G[1]); for (let i = 1; i < 5; i++) i_ps(R, x + i, y - 1, G[2]); i_ps(R, x + 6, y, G[2]); i_ps(R, x + 7, y, G[1]); i_ps(R, x + 6, y - 1, P.k);
    for (let i = 1; i <= 6; i++) i_ps(R, x - i, y + (i > 3 ? (i & 1) : 0), G[0]);
    for (const [dx, s2] of [[1, 1], [4, -1]]) { i_ps(R, x + dx, y + 1, G[0]); i_ps(R, x + dx + (pata ? s2 : -s2), y + 2, G[0]); i_ps(R, x + dx, y - 2, G[0]); i_ps(R, x + dx + (pata ? -s2 : s2), y - 3, G[0]); } }
  // la llama del quinqué
  { const f = Math.sin(t * 11) * 0.5 + Math.sin(t * 17) * 0.5; i_disco(R, 296, 160, 9, hex('#ffd890'), 0.16); i_ps(R, 296, 163, hex('#ffb040')); i_ps(R, 296, 162, hex('#fff0a0')); i_ps(R, 296 + (f > 0.4 ? 1 : 0), 161, hex('#fff8d0')); }
  // la mano del excavador con el pincel, en el borde de la ceniza, y el polvo que salta
  let pincel = null;
  if (o.mano !== false) {
    const yb = Math.round(141 + Math.sin(t * 5) * 3), xb = Math.round(borde(yb)) - 1; pincel = [xb, yb];
    for (let k = 0; k < 16; k++) { const u = (t * 1.3 + k / 16) % 1, x = xb - 2 - u * (6 + (k % 4) * 4), y = yb + (k % 5 - 2) + u * u * 18; i_ps(R, x, y, k % 2 ? hex('#cec2ae') : hex('#a09484'), 0.85 - u * 0.6); }
    const hx = xb + 22, hy = yb + 1;
    R.linea(xb + 6, yb, hx - 6, hy, P.madera[4]); R.linea(xb + 6, yb + 1, hx - 6, hy + 1, P.madera[2]);
    for (let j = -2; j <= 2; j++) { R.linea(xb, yb + j, xb + 5, yb + Math.round(j * 0.6), j === -2 ? hex('#c8a870') : hex('#8a6a40')); }
    R.pset(xb + 5, yb - 1, P.hierroL); R.pset(xb + 5, yb, P.hierroL); R.pset(xb + 5, yb + 1, P.hierro);
    brazo(R, hx + 40, 214, hx, hy, '#b8a274', -1, { codo: [hx + 20, 192] });
  }
  return { suelo: 172, libre: o.mano !== false ? [24, 150] : [24, 180], zocalo: [134, 150], fresco: [18, 20, 302, 134], limpio, pincel, bandeja: [228, 270, 172], quinque: [296, 172] };
}

// p_golondrina(ps, x, y, k, d, pose, ang, C): una golondrina del fresco en vuelo, vista de perfil, con el cuerpo en (x, y),
// la escala k (1 ≈ 25 px de punta de la cola al pico), d = 1 mira a la derecha y -1 a la izquierda, pose 0 con las alas
// alzadas en «V» abierta y pose 1 con las alas barridas hacia atrás (una arriba y otra abajo), ang la inclinación del
// vuelo en radianes; C los colores { k, ala, luz, pecho, rojo }. Pinta con ps (que ya recorta a su hueco). De cerca lleva
// contorno oscuro, ala con el filo claro, pecho blanco y garganta roja; muy pequeña, solo la silueta y un punto rojo.
function p_golondrina(ps, x, y, k, d, pose, ang, C) {
  // piezas en coordenadas propias (el pico hacia +x, abajo +y): trazos [x0, y0, cx, cy, x1, y1, r0, r1, parte]
  const alas = pose === 0 ? [[0.4, -1.4, -1.8, -7.4, -9.4, -11.6, 3, 0.4, 'ala'], [1.8, -1.4, 5.6, -7, 11.6, -9.8, 2.9, 0.4, 'ala']]
    : [[0.4, -1.4, -1.4, -6.8, -9, -10.4, 3, 0.4, 'ala'], [0.6, 1, -2.2, 5, -9.6, 7.8, 2.6, 0.4, 'ala']];
  const P = [...alas, [-4.2, -0.3, -9, -1.8, -14, -4.6, 1, 0.3, 'cola'], [-4.2, 0.6, -9, 1.9, -13.6, 4.4, 1, 0.3, 'cola'],
    [-5, 0.3, 0, 0.3, 4.2, 0, 1.2, 2, 'cuerpo'], [4.4, -0.2, 5.4, -0.2, 6.2, -0.2, 2.1, 2.1, 'cabeza'], [7.6, -0.2, 8.2, 0, 9, 0.2, 0.7, 0.25, 'pico']];
  // cada trazo, en una polilínea de 8 tramos con su radio
  const T = P.map(([x0, y0, cx, cy, x1, y1, r0, r1, parte]) => { const q = []; for (let i = 0; i <= 8; i++) { const u = i / 8, a = (1 - u) * (1 - u), b = 2 * u * (1 - u), c = u * u; q.push([a * x0 + b * cx + c * x1, a * y0 + b * cy + c * y1, r1 + (r0 - r1) * Math.pow(1 - u, 0.75)]); } return { q, parte }; });
  const co = Math.cos(d * ang), si = Math.sin(d * ang), rmin = 0.55 / k, borde = k > 0.5 ? 0.9 / k : 0, R2 = Math.ceil(15 * k + 2);
  for (let py = -R2; py <= R2; py++) for (let px = -R2; px <= R2; px++) {
    // del píxel a las coordenadas propias: se deshace la inclinación, la escala y el sentido
    const lx = d * (px * co + py * si) / k, ly = (-px * si + py * co) / k;
    let mejor = 1e9, parte = null, du = 0;
    for (const { q, parte: pt } of T) for (let i = 0; i < 8; i++) { const [ax, ay, ar] = q[i], [bx, by, br] = q[i + 1], vx = bx - ax, vy = by - ay, l2 = vx * vx + vy * vy;
      const w = Math.max(0, Math.min(1, ((lx - ax) * vx + (ly - ay) * vy) / l2)), dx = lx - ax - vx * w, dy = ly - ay - vy * w, r = Math.max(rmin, ar + (br - ar) * w), dd = Math.hypot(dx, dy) - r;
      if (dd < mejor) { mejor = dd; parte = pt; du = (i + w) / 8; } }
    if (mejor > borde) continue;
    let c = C.k;
    if (mejor <= 0 && borde > 0) {
      if (parte === 'ala') c = du < 0.55 && (pose === 0 ? lx > 1.1 + (ly + 1) * -0.1 : ly < 0) && mejor > -0.9 ? C.luz : C.ala;
      else if (parte === 'cuerpo') c = ly > 0.5 ? C.pecho : C.k;
      else if (parte === 'cabeza') c = ly > 0.2 && lx > 4.6 ? C.rojo : C.k;
      else c = C.k;
    } else if (borde === 0) c = parte === 'cabeza' && ly > 0.3 && lx > 5 ? C.rojo : parte === 'ala' && du < 0.4 ? C.ala : C.k;
    ps(Math.round(x + px), Math.round(y + py), c);
  }
}

// el velador redondo de caoba junto al diván: el tablero (elipse) en y, el fuste torneado y las tres patas; encima, la
// taza de té con su plato, un libro cerrado con la cinta y el vaso de agua (el vapor lo pinta q_vapor); x el centro
function q_velador(R, x, y, suelo, s = 1) {
  const S = (v) => Math.round(v * s), w = S(9);
  // la sombra en el suelo y las tres patas curvas
  for (let i = -S(8); i <= S(8); i++) if (f_bay(x + i, suelo) < 0.6) R.pset(x + i, suelo, f_mez(R.pget(x + i, suelo), FB.k, 0.3));
  R.linea(x, suelo - S(5), x - S(6), suelo - 1, FB.mad1); R.linea(x, suelo - S(5), x + S(6), suelo - 1, FB.mad0); R.linea(x, suelo - S(5), x + 1, suelo - 1, FB.mad2);
  R.pset(x - S(6), suelo - 1, FB.mad3); R.pset(x + S(6), suelo - 1, FB.mad1);
  // el fuste torneado
  for (let yy = y + 3; yy < suelo - S(4); yy++) { const q = (yy - y) % 6, ww = q < 2 ? 2 : 1; for (let i = -ww; i <= ww; i++) R.pset(x + i, yy, i < 0 ? FB.mad3 : i === 0 ? FB.mad2 : FB.mad0); }
  // el tablero, con su canto y el brillo de la lámpara
  for (let j = -1; j <= 3; j++) for (let i = -w; i <= w; i++) { const e = (i / w) ** 2 + ((j - 0.5) / 2.2) ** 2; if (e > 1 && j < 2) continue; if (j >= 2 && Math.abs(i) > w - 1) continue;
    R.pset(x + i, y + j, j >= 2 ? (j === 3 ? FB.mad0 : FB.mad1) : f_tono(FB.MAD, 2.6 - e * 0.8 + (i < -w / 2 && j < 1 ? 0.9 : 0), x + i, y + j)); }
  // el libro cerrado (tapas granate, cantos de papel y la cinta), el plato y la taza, el vaso de agua
  R.rect(x - S(8), y - 2, x - S(2), y - 1, FB.cortina); R.linea(x - S(8), y - 2, x - S(2), y - 2, FB.cortinaL); R.linea(x - S(7), y - 1, x - S(3), y - 1, FB.papelB); R.pset(x - S(4), y, FB.amarillo);
  R.linea(x, y - 1, x + S(5), y - 1, FB.papelB); R.linea(x + 1, y, x + S(4), y, FB.almohadaS);
  R.rect(x + 1, y - 4, x + S(4), y - 2, FB.papelB); R.linea(x + 1, y - 4, x + S(4), y - 4, FB.almohadaS); R.pset(x + 2, y - 3, FB.franja); R.pset(x + S(4) + 1, y - 3, FB.papelB);
  R.rect(x + S(6), y - 5, x + S(7), y - 1, f_mez(FB.celeste, FB.blanco, 0.4)); R.pset(x + S(6), y - 5, FB.blanco); R.pset(x + S(7), y - 2, FB.mapaMarS);
}

// el vapor de la taza de té (sobre el velador en x, y): dos hilos que suben, se ondulan y se deshacen
function q_vapor(R, t, x, y) {
  for (let k = 0; k < 2; k++) for (let i = 0; i < 9; i++) { const u = ((t * 0.9 + k * 0.5 + i / 9) % 1), yy = Math.round(y - u * 11), xx = Math.round(x + k + Math.sin(u * 7 + t * 2 + k * 2) * (1 + u * 1.5));
    if (u < 0.85 && f_bay(xx, yy) < 0.75 - u * 0.5) R.pset(xx, yy, f_mez(R.pget(xx, yy), FB.blanco, 0.55 - u * 0.4)); }
}

// la butaca orejera de terciopelo granate (de frente, un poco girada): x0–x1, el asiento en ya, el suelo; el pañito de
// ganchillo en el respaldo, el cordón, un cojín mostaza con su borla en el asiento y las patas de bola
function q_butaca(R, x0, x1, ya, suelo) {
  const w = x1 - x0, CZ = [FB.cortinaS, FB.cortina, FB.cortinaL], top = ya - 26;
  for (let i = -1; i <= w + 2; i++) if (f_bay(x0 + i, suelo) < 0.6) R.pset(x0 + i, suelo, f_mez(R.pget(x0 + i, suelo), FB.k, 0.3));
  // el respaldo con las orejas, abombado arriba, con la costura de capitoné
  for (let x = x0 + 3; x <= x1 - 3; x++) { const u = (x - x0 - 3) / (w - 6), tp = top + Math.round((1 - Math.sin(u * Math.PI)) * 3);
    for (let y = tp; y < ya; y++) { const f = 1.6 + (y < tp + 2 ? 0.9 : 0) - Math.abs(u - 0.4) * 1.2 + (f_ruido(x / 2, y / 2, 213) - 0.5) * 0.5 - (y - tp) / (ya - tp) * 0.5; R.pset(x, y, f_tono(CZ, f, x, y)); }
    R.pset(x, tp, FB.cortinaS); }
  for (const [ox, oy] of [[0.35, 9], [0.65, 9], [0.5, 15]]) R.pset(Math.round(x0 + w * ox), top + oy, FB.boton);
  // el pañito de ganchillo blanco, con su puntilla
  for (let x = x0 + 9; x <= x1 - 9; x++) for (let y = top + 2; y < top + 8; y++) { const pico = y === top + 7 && x % 2; if (y === top + 7 && !pico) continue; R.pset(x, y, (x + y) % 3 === 0 ? FB.almohadaS : FB.papelB); }
  // las orejas (los lados del respaldo) y los brazos enrollados
  for (const [xa, xb, sh] of [[x0, x0 + 5, 0.6], [x1 - 5, x1, -0.3]]) for (let x = xa; x <= xb; x++) for (let y = top + 4; y < ya + 9; y++) {
    const enBrazo = y >= ya - 4; if (!enBrazo && y < top + 4 + Math.abs(x - (xa + xb) / 2)) continue; R.pset(x, y, f_tono(CZ, 1.3 + sh + (enBrazo && y < ya - 1 ? 0.8 : 0) - (x === xa || x === xb ? 0.6 : 0), x, y)); }
  for (const xa of [x0, x1 - 5]) { R.disco(xa + 2, ya - 2, 2, FB.cortinaL); R.pset(xa + 2, ya - 2, FB.cortinaS); }
  // el cojín del asiento, el faldón y el cordón
  for (let x = x0 + 6; x <= x1 - 6; x++) for (let y = ya - 2; y < ya + 9; y++) R.pset(x, y, f_tono(CZ, y < ya ? 2.4 : 1.7 - (y - ya) * 0.12, x, y));
  for (let x = x0; x <= x1; x++) { R.pset(x, ya + 3, (x % 3) ? FB.laton : FB.latonL); R.pset(x, ya + 9, FB.cortinaS); }
  // el cojín mostaza con su borla, apoyado de pico contra el respaldo
  for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) { if (Math.abs(i) + Math.abs(j) > 5) continue; const xx = x0 + 13 + i, yy = ya - 6 + j; R.pset(xx, yy, f_tono([FB.botellaS, FB.botella, FB.botellaL], 1.5 - (i + j) * 0.12 + (i === 0 || j === 0 ? -0.5 : 0), xx, yy)); }
  R.pset(x0 + 13, ya - 6, FB.botellaS); R.linea(x0 + 18, ya - 6, x0 + 19, ya - 4, FB.laton); R.pset(x0 + 19, ya - 3, FB.latonL);
  // las patas de bola
  for (const lx of [x0 + 2, x1 - 2]) { R.rect(lx - 1, ya + 10, lx + 1, suelo - 2, FB.mad1); R.pset(lx - 1, ya + 10, FB.mad3); R.disco(lx, suelo - 1, 1, FB.mad2); R.pset(lx - 1, suelo - 2, FB.mad4); }
}

// la silla de madera de respaldo de barrotes y asiento de enea (de lado, mirando a la izquierda): x el respaldo, suelo;
// con una rebeca de punto azul doblada sobre el respaldo
function q_silla(R, x, suelo) {
  const ya = suelo - 17;
  for (let i = -16; i <= 2; i++) if (f_bay(x + i, suelo) < 0.6) R.pset(x + i, suelo, f_mez(R.pget(x + i, suelo), FB.k, 0.3));
  // las patas y el travesaño
  for (const lx of [x - 15, x - 1]) { R.rect(lx, ya + 2, lx + 1, suelo - 1, FB.mad1); R.pset(lx, ya + 2, FB.mad3); }
  R.linea(x - 14, suelo - 6, x - 1, suelo - 6, FB.mad1);
  // el asiento de enea trenzada
  for (let xx = x - 16; xx <= x + 1; xx++) for (let y = ya - 1; y <= ya + 1; y++) R.pset(xx, y, y === ya + 1 ? FB.mad0 : ((xx + y * 2) % 4 < 2 ? FB.amarillo : FB.botellaS));
  // el respaldo: los dos largueros y los barrotes torneados
  R.rect(x - 1, ya - 22, x + 1, ya, FB.mad2); R.linea(x - 1, ya - 22, x - 1, ya, FB.mad3); R.linea(x + 1, ya - 22, x + 1, ya, FB.mad0);
  for (let k = 0; k < 4; k++) { const yy = ya - 19 + k * 5; R.rect(x - 2, yy, x + 2, yy + 1, FB.mad2); R.pset(x - 2, yy, FB.mad4); }
  R.rect(x - 2, ya - 24, x + 2, ya - 22, FB.mad3); R.pset(x - 2, ya - 24, FB.mad4);
  // la rebeca de punto azul marino doblada sobre el respaldo: cae por detrás y por delante, con una manga suelta
  const RB = [hex('#1e2a4a'), hex('#2a3a64'), hex('#4a5a8a')];
  for (let y = ya - 25; y < ya - 9; y++) for (let xx = x - 3; xx <= x + 3; xx++) { if (y < ya - 23 && Math.abs(xx - x) > 1) continue; R.pset(xx, y, f_tono(RB, 1.4 + (xx < x ? 0.5 : -0.4) + ((y + xx) % 3 === 0 ? -0.4 : 0), xx, y)); }
  for (let xx = x - 3; xx <= x + 3; xx++) R.pset(xx, ya - 9, RB[0]);
  R.linea(x - 4, ya - 14, x - 5, ya - 5, RB[1]); R.linea(x - 3, ya - 13, x - 4, ya - 5, RB[2]); R.pset(x - 5, ya - 4, RB[0]);
  for (let y = ya - 21; y < ya - 10; y += 3) R.pset(x + 2, y, FB.laton);
}

// el banco de piedra BAJO de la Academia, visto de frente (luz de la derecha): el asiento en yA (cara de arriba con
// vetas y canto con moldura), un frente macizo con su panel rehundido y una greca tallada, dos patas de león con la
// voluta y la garra en el suelo (suelo) y su sombra. Quien está de pie justo detrás (pies en yA + 5) parece sentado:
// el frente le tapa las piernas (por eso atenasDelante() lo vuelve a pintar por delante de los actores).
function r_bancoBajo(R, x0, x1, yA, suelo) {
  const { rect, pset } = R;
  rect(x0 - 7, suelo, x1 - 4, suelo + 1, BA.sombraT); rect(x0 - 5, suelo + 2, x1 - 9, suelo + 2, BA.sombraTS);
  // el frente macizo entre las patas: el panel rehundido en sombra, con su filo de luz a la derecha y un friso de
  // ovas tallado
  rect(x0 + 8, yA + 4, x1 - 8, suelo - 1, BA.marmolS); rect(x0 + 8, suelo - 1, x1 - 8, suelo - 1, BA.marmolSS);
  rect(x0 + 11, yA + 5, x1 - 11, suelo - 2, BA.marmolSS); rect(x0 + 11, yA + 5, x1 - 11, yA + 5, BA.marmolK); rect(x1 - 11, yA + 5, x1 - 11, suelo - 2, BA.marmol); rect(x0 + 11, suelo - 2, x1 - 11, suelo - 2, BA.marmolS);
  for (let x = x0 + 13; x < x1 - 12; x += 4) { pset(x, yA + 7, BA.marmolS); pset(x + 1, yA + 7, BA.marmolS); pset(x, yA + 6, BA.marmolK); }
  // las patas de león: el muslo con su voluta y la garra de cuatro dedos en el suelo
  for (const px of [x0, x1 - 9]) {
    rect(px, yA + 4, px + 9, suelo - 3, BA.marmol); rect(px, yA + 4, px + 1, suelo - 3, BA.marmolS); rect(px + 8, yA + 4, px + 9, suelo - 3, BA.marmolL);
    R.disco(px + 4, yA + 6, 1.6, BA.marmolS); pset(px + 4, yA + 6, BA.marmolL); pset(px + 5, yA + 5, BA.marmolK);
    rect(px - 1, suelo - 3, px + 10, suelo, BA.marmol); rect(px - 1, suelo - 3, px + 10, suelo - 3, BA.marmolL); rect(px - 1, suelo, px + 10, suelo, BA.marmolSS); rect(px - 1, suelo - 2, px - 1, suelo, BA.marmolS);
    for (let i = 0; i < 4; i++) pset(px + 1 + i * 3, suelo - 1, BA.marmolSS); }
  // el asiento: la cara de arriba con vetas, el canto con su moldura y la sombra que echa sobre el frente
  rect(x0 - 2, yA, x1 + 2, yA + 1, BA.marmol); rect(x0 - 2, yA, x1 + 2, yA, BA.marmolL);
  for (let x = x0; x < x1; x++) { const v = Math.sin(x * 0.31) + Math.sin(x * 0.07 + 1.3); if (v > 1.4) pset(x, yA + 1, BA.marmolS); }
  rect(x0 - 2, yA + 2, x1 + 2, yA + 3, BA.marmolS); rect(x0 - 2, yA + 2, x1 + 2, yA + 2, BA.marmol); pset(x1 + 2, yA + 2, BA.marmolL);
  rect(x0 + 8, yA + 4, x1 - 8, yA + 4, BA.marmolSS);
}

// un registro de relieves de la pared de Sais: la banda azul de arriba y la de abajo (con su sombra) y una procesión
// de figuras de perfil de 28 px (b_figuraEg con s 2) que miran hacia dir; las de dir -1 empiezan por la derecha (x1)
function r_registroEg(R, x0, x1, ry, dir, sem) {
  R.rect(x0, ry - 30, x1, ry - 30, BA.azulEg); R.rect(x0, ry + 1, x1, ry + 1, BA.azulEg); R.rect(x0, ry + 2, x1, ry + 2, BA.areniscaS);
  if (dir > 0) for (let x = x0 + 4, k = sem; x + 14 <= x1; x += 28 + (k % 3) * 2, k++) b_figuraEg(R, x, ry, 1, k, 2);
  else for (let x = x1 - 4, k = sem; x - 14 >= x0; x -= 28 + (k % 3) * 2, k++) b_figuraEg(R, x, ry, -1, k, 2);
}
