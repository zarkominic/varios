// Fontanería y decorados del episodio 58 (Antiguos astronautas: el libro que convirtió a los dioses en extraterrestres),
// con el canon del 43 (relato hablado, ATOM EN ESCENA con atom-personaje.js y PAUSAS «fíjate» en el estudio del 43), al
// nivel de episodios/ESTANDAR.md: el detalle de siempre. Reutiliza el estudio de las pausas del 43 (hm-comun.js: estudio,
// estudioDelante, c_relojArena, c_lupa) y añade los decorados de la tabla del guion:
//   A el hotel de Davos, el primer plano (hotel: el exterior nevado, el comedor, la oficina, el vestíbulo, el cuarto de
//   la ventana enrejada, el escaparate de la librería y el parque de las cúpulas del cierre); B el río Quebar y el
//   despacho de la NASA (quebar); C Palenque (palenque: el templo en la selva, la escalera, la cripta y el taller del
//   escultor); D Nazca (nazca: desde el aire y a ras de suelo); E Núremberg 1561 y Basilea 1566 (nuremberg: los tejados
//   al alba, el taller de Glaser, Basilea); F Aurora 1897 (aurora: la pradera de noche, el pueblo con su molino, la
//   cocina y la redacción); G el cielo de la guerra (guerra: la cabina del caza nocturno sobre el Rin y el lago sueco);
//   los objetos (c_maqueta, el hilo visual; c_losa, c_hoja1561, c_libro, c_periodico) y los de los gags (c_gagAA);
//   H las pausas (el estudio del 43).
// EL CIELO DE VON DÄNIKEN SE PINTA COMO SUEÑO: lo que es su idea (la nave sobre los Alpes, la losa leída como cohete, los
// astronautas que bajan) lleva un BORDE DE SUEÑO (o.sueno: un viñeteado azul eléctrico con motas que flotan) que lo
// separa de lo real. NADA MORBOSO: el piloto de Aurora no se ve; en la cripta, solo la losa. SIN LETRAS Y SIN NÚMEROS EN
// PANTALLA salvo el año de la barra (regla del usuario, 17/12/2026): libros, hojas, periódicos, planos y glifos con
// trazos, ondas y dibujos, nunca texto; NINGÚN TRAZO QUE SE LEA COMO LETRA (en el 55 hubo 11 fallos así; en el 57, las
// golondrinas en «X»): los glifos mayas, como cartuchos redondeados con puntos y volutas; los adornos, simétricos.
// FALLO 9 (apoyo, profundidad y escala): todo lo que está en el suelo apoya en él con su sombra; lo que está más cerca va
// más abajo y es más grande. ESCALA: una puerta, 1,3 chibis; una mesa, a la cintura de un chibi; un molino de Texas, unos
// cinco chibis de alto.
// Personajes: ELENCO_AA (atomo/plato/kits/pixel-chibi.js) por su clave en ELENCO_CHIBI (o T.AA).
// CADA ENCUADRE TRAE DOS CÁMARAS, 'general' y 'cerca', y LA 'cerca' ES OTRA COMPOSICIÓN DESDE EL PRINCIPIO, no un zoom
// de la general. Lo que va delante de los personajes, en <x>Delante, que la escena llama DESPUÉS de los actores. La
// barra del año (x 20–170, y 0–14; las cifras bajan hasta y ≈ 20 bajo x 20–45) y la zona de Atom (x 278–318, y 4–44)
// quedan tranquilas: ni torres, ni el sol, ni la luna, ni las esferas, ni el foco del dirigible ahí.
// Esqueletos del 21/12/2026: la primera versión de verdad la hace hacer-video-borrador.
//
//   import * as T from '/atomo/plato/escenas/aa-comun.js';
//   const { E, R, M } = await T.preparar('aa-gancho');
//   T.rodar(E, R, [[0, (t) => T.hotel(R, t, { encuadre: 'exterior', sueno: 1 })]], { año: 1968 });
import { escena } from '/atomo/plato/escena.js';
import { crearRoma } from '/atomo/plato/kits/pixel-roma.js';
import * as CHIBI from '/atomo/plato/kits/pixel-chibi.js';
import { hex } from '/atomo/plato/kits/pixel-retro.js';
import { C as COV, rodar as rodarOv, primerT, cielo, arbol, bandada, viento, gato, mano, brazo, silla, visto, tinte, motas, fugaz, halcon } from '/atomo/plato/escenas/ov-comun.js';
import * as AT from '/atomo/plato/escenas/atom-personaje.js';

const { conChibi, ELENCO_CHIBI, tela } = CHIBI;
// el reparto por su nombre (ELENCO_CHIBI lo pisan las uniones posteriores: lo aprendido en el 43); por el espacio de
// nombres, para que este archivo cargue también mientras ELENCO_AA no está escrito en pixel-chibi.js
export const AA = CHIBI.ELENCO_AA ?? {};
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
    // Davos en los sesenta: la nieve, el pino, la madera del chalé, el papel pintado, la lámpara cálida
    nieve: '#eef2f8', nieveS: '#a8b4cc', pino: '#2a4a3a', pinoS: '#16302a', chale: '#7a4a2a', chaleS: '#4e2e1a', lampara: '#ffd890', papelP: '#c8b48a',
    // Babilonia: el adobe, el junco, la palmera, el río; la visión: el fuego, el ámbar, el zafiro
    adobe: '#c8a070', adobeS: '#9a7448', junco: '#8a9a4a', palmera: '#4a6a2a', rio: '#4a7a8a', fuego: '#ff7a2a', fuegoL: '#ffd070', ambar: '#e8a83a', zafiro: '#2a4ac8', zafiroL: '#7a9aff',
    // Palenque: la caliza gris, el estuco rojo, la selva, la penumbra de la cripta, el jade
    calizaM: '#b8b4a4', calizaMS: '#7a786c', estucoR: '#a84a3a', selva: '#2a6a3a', selvaS: '#14402a', cripta: '#1a1612', jade: '#3aa87a',
    // Nazca: las piedras oscuras y la tierra clara de debajo
    piedraN: '#7a4a3a', piedraNS: '#5a3428', tierraN: '#e8c8a0', tierraNS: '#c8a47a',
    // Núremberg 1561: la arenisca roja, el entramado, la teja, el cielo del alba, las esferas
    arenisca: '#b86a4a', entramado: '#4a2e1e', teja: '#9a3a2a', alba: '#f0b088', esferaR: '#c83a3a', esferaA: '#3a5ac8', esferaN: '#1a1620',
    // Texas 1897: la madera de tablas, la pradera, el foco del dirigible, el papel de periódico
    tabla: '#a8845a', tablaS: '#6e5236', pradera: '#8a9a4a', foco: '#fff6c8', papelD: '#e8e0c8',
    // 1944–46: la cabina verde oliva, el cielo nocturno, la luz naranja; el lago sueco
    oliva: '#4a5232', noche: '#0e1428', naranja: '#ff9a3a', naranjaL: '#ffe0a0', lago: '#1a2a44',
  }),
};

export async function preparar(id) {
  const E = await escena(id, 'ep58');
  const R = conChibi(await crearRoma(document.getElementById('lienzo')));
  // la barra del año: la Antigüedad (de −700 a 0, el templo), los mayas (600–800, la pirámide), la imprenta (1500–1600,
  // la prensa), la era de las máquinas voladoras (1890–1950, el dirigible) y la del espacio (1950–2027, el cohete)
  Object.assign(R.ICONOS, {
    templo: ['...#...', '..###..', '#######', '.#.#.#.', '.#.#.#.', '.#.#.#.', '#######'],
    piramide: ['...#...', '..###..', '..#.#..', '.#####.', '.#...#.', '#######', '#######'],
    prensa: ['#######', '...#...', '...#...', '.#####.', '.#...#.', '.#####.', '#.....#'],
    dirigible: ['.......', '.#####.', '#######', '#######', '.#####.', '..#.#..', '...#...'],
    cohete: ['...#...', '..###..', '..###..', '..###..', '.#####.', '#.###.#', '..#.#..'],
  });
  R.tramosTiempo([[-700, 0, R.PALA.ORO ?? R.PALA.ROJO, 'templo'], [600, 800, R.PALA.VERDE ?? R.PALA.ROJO, 'piramide'], [1500, 1600, R.PALA.ROJO, 'prensa'], [1890, 1950, R.PALA.AZUL ?? R.PALA.ROJO, 'dirigible'], [1950, 2027, R.PALA.TURQUESA ?? R.PALA.AZUL ?? R.PALA.ROJO, 'cohete']]);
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

// ── A · El hotel de Davos (el primer plano) ──────────────────────────────────────────────────────────────────────
// hotel(R, t, o): EL HOTEL ROSENHÜGEL DE DAVOS, a mediados de los sesenta. Pinta los 320 × 180 en cada fotograma (lo fijo,
// en búferes R.nuevo que se pintan una vez) y devuelve { encuadre, camara, suelo, libre: [x0, x1], …geometría }.
// Lo que va por delante de los personajes lo pinta hotelDelante con las mismas o.encuadre y o.camara.
//   'exterior' (por omisión), o.hora 'noche' (por omisión) | 'dia':
//     general: EL HOTEL DE NOCHE BAJO LOS ALPES: cielo tramado con estrellas que titilan, Vía Láctea y nubes de tres tonos
//       a tres velocidades (pasan por detrás de montes y tejado); la luna (250, 24), fuera de la zona de Atom; dos
//       cordilleras nevadas con canchales, couloirs y bosque; el telesférico con su cabina encendida que sube y baja; el
//       pueblo de chalés con su iglesia y humo; el hotel de cuatro pisos (x 146–298) con tejado a dos aguas cargado de
//       nieve, carámbanos, buhardillas, dos chimeneas que humean, la bandera lisa que ondea, balcones de madera nevados,
//       postigos, ventanas cálidas que se encienden y se apagan, siluetas tras las cortinas del comedor, la puerta con su
//       marquesina y su tabla tallada (montes y estrella, sin letras), el portaesquís, el muñeco de nieve, huellas, dos
//       farolas con halo, la acera y la calzada con rodadas; la nieve cae en tres capas (la de cerca, en hotelDelante) y se
//       enciende junto a las farolas y la ventana. LA VENTANA DE LA OFICINA (x 196–236, y 112–138) encendida, con el corcho,
//       el estante y la lámpara verde dentro. De día: cielo azul, sol (246, 26), esquiadores pequeños con su estela, brillos
//       en la nieve y las ventanas con el reflejo del cielo.
//       o.sueno 0–1: EL CIELO DE SU LIBRO, una bolsa de sueño sobre las montañas de la izquierda (x ≈ 4–156, y ≈ 22–74;
//       nunca sobre la barra del año ni sobre el hotel) con el borde de luz azul eléctrica que ondula, motas que flotan y,
//       dentro, tres dibujos de luz azul que se trazan uno tras otro: la rueda de fuego (30, 46), la losa con forma de cohete
//       (78, 46) y el colibrí de Nazca con dos pistas (124, 48); un pulso de luz los recorre al llegar a 1.
//       Devuelve suelo 168, libre [140, 300], ventana (el hueco de la oficina, para R.recorte), piesVentana 143 (los pies
//       del gerente tras el cristal: asoman cabeza y hombros), xEscribe 210, puerta, horizonte, luna / sol.
//     cerca: LA VENTANA DE LA OFICINA DESDE FUERA: pared de tablas con la luz de luna, el ventanal de tres hojas (hueco x
//       92–228, y 48–140) con el dintel tallado y nevado, carámbanos, postigos verdes con corazón calado, jardinera con
//       geranios helados y un camachuelo que salta y picotea, el farol de pared, la leña apilada y el trineo; dentro, papel
//       pintado cálido, estantería, cuadro, archivador, globo y la luz de la lámpara. hotelDelante pone por delante del
//       gerente el escritorio, los cuadernos, la máquina (o.tecleo: el carro corre; o.tapada: enfundada) y la lámpara, los
//       parteluces (x 137–139 y 181–183; el gerente va entre ellos), el vaho, los reflejos y la nieve del alféizar.
//       Devuelve suelo 138 (dentro), libre [140, 180], ventana, mesa [100, 128, 220], maquina.
//   'comedor' (de día): general: papel pintado, techo de vigas, friso de paneles, tres ventanales con las montañas nevadas
//       (nubes y nieve que cae; o.nieva false la para), cortinas de terciopelo, apliques, la araña (226) con velas que
//       tiemblan y lágrimas que destellan, un cuadro, el aparador con la sopera y la cafetera que humea, una palmera, la
//       tarima y la alfombra; AL FONDO, LA PUERTA ENTREABIERTA DE LA OFICINA (hueco x 254–271, y 80–118, suelo dentro 116)
//       con el escritorio, la máquina y la lámpara. hotelDelante: las dos mesas puestas (centros x 74 y 196, tablero y 140)
//       con mantel, platos, copas, flores y vela, y sus sillas. Devuelve suelo 166, mesas, detrasMesa 150, puerta,
//       sueloOficina. cerca: la mesa de primer plano (x 0–210, tablero y 128–152) con mantel, camino de mesa, vajilla,
//       panera, copa, taza que humea, flores y vela; al fondo, la puerta de la oficina (x 146–166, y 64–104), la ventana
//       nevada, un retrato, la araña y otra mesa puesta. Devuelve suelo 170, libre [214, 300].
//   'oficina' (de noche): general: papel pintado verde, friso, la ventana nevada con cortinas y radiador, el reloj de
//       péndulo, EL CORCHO (x 88–176, y 84–132) con tres dibujos (rueda, losa, colibrí), notas, la foto de una pirámide y un
//       recorte de mapa; o.hilo 0–1: el hilo rojo que los une; el archivador de las cuentas con el cajón entreabierto y el
//       globo encima; la estantería, el escritorio (x 204–302, tablero y 116) con la máquina (o.tecleo), cuadernos, libro
//       abierto, cenicero que humea y la lámpara verde que baña la pared; la alfombra y la luz fría de la ventana en el
//       suelo. o.tapada: la oficina vacía (máquina enfundada, lámpara apagada, dibujos desvaídos, polvo en la luz).
//       Devuelve suelo 158, libre [16, 200], corcho, dibujos, chinchetas, mesa, maquina, ventana.
//       cerca: EL ESCRITORIO A LA ALTURA DE LOS OJOS (tablero x 0–262, y 112–166): la máquina de escribir grande con el
//       teclado, la cesta de varillas, el carro y la hoja con renglones de trazos (o.lineas, cuántos); o.carro 0–1 (dónde
//       va el carro; sin él, corre solo si no se pasa o.tecleo: false) y MÁS DE 1, EL CARRO SALE DISPARADO (el gag);
//       o.campanilla 0–1 (el destello de la campanilla); cuadernos con dibujos, el libro abierto, la taza, el cenicero, la
//       lámpara grande; detrás, el corcho (o.hilo) y la ventana nevada. o.tapada, como arriba. Devuelve suelo 176, libre
//       [268, 312], maquina, teclado (para T.mano), corcho, ventana, mesa.
//   'vestibulo' (de noche): general: pared con pilastras, la ventana del rellano nevada, un cuadro de glaciar, apliques,
//       la escalera de madera con alfombra roja que baja de la izquierda (o.escalera.peldaño(x): la y de los pies; de [34,
//       88] a [124, 160]), el reloj de pie con su péndulo, el casillero de llaves y el reloj, EL MOSTRADOR (x 184–276,
//       tablero y 126) con la campanilla (o.campanilla 0–1), el libro de registro, el teléfono y la lámpara, la puerta
//       giratoria que gira con la nieve detrás, la araña, las maletas con el gato dormido, el damero y la alfombra.
//       hotelDelante: la baranda del lado de acá de la escalera. Devuelve suelo 160, libre [126, 280], escalera, mostrador,
//       campanilla, casillero, puerta. cerca: el mostrador (x 186–319, tablero y 124) con la campanilla grande, el
//       registro, el tintero y el gato; el casillero con las llaves que se mecen; el pie de la escalera con su poste y el
//       farol que tiembla; un cuadro, un aplique y el paragüero. Devuelve suelo 168, libre [110, 168].
//   'celda' (de día): general: cal con desconchones y ladrillo, la tubería, el zócalo, LA VENTANA ENREJADA (x 200–250, y
//       30–70) con la paloma, el haz de sol con su polvo y la mancha con la sombra de los barrotes, el catre, el estante,
//       la percha, la puerta de tablones, la bombilla que se mece y una araña que sube y baja. hotelDelante: la mesa (x
//       120–180, tablero y 136) con el cuaderno a medias. Devuelve suelo 160, detrasMesa 150, mesa, ventana, puerta, catre.
//       cerca: la mesa vista desde arriba con el cuaderno a medias (x 60–176, y 122–152), el lápiz, el fajo atado, la taza,
//       el haz con los barrotes sobre la hoja y la esquina que se levanta. Devuelve suelo 172, libre [240, 312].
//   'libreria' (al atardecer, nevando): general: la calle con la librería de tres pisos, el rótulo sin letras (un libro
//       abierto y estrellas), el toldo nevado, EL ESCAPARATE (x 66–196, y 98–146) con la pirámide del libro (portadas azul
//       noche con la nave dorada), pilas, tarjetas con estrella, la maqueta de la nave que gira y lamparitas; la puerta
//       (x 206–232), el café y la relojería vecinos, la farola, nubes, cornejas, humo. hotelDelante: el escarabajo que
//       pasa por la calzada con los faros (o.coche false lo quita) y los copos de cerca. Devuelve suelo 166, cola [70, 250].
//       cerca: el cristal del escaparate con la pirámide grande, la guirnalda que titila, la nave de cartón que cuelga y
//       gira, los reflejos de la calle que pasan, el vaho y la nieve. Devuelve suelo 176, libro.
//   'parque' (de día, verano): general: el parque temático entre montañas verdes con los Alpes nevados detrás, el lago,
//       la cúpula geodésica, la pirámide de cristal, la torre y el pabellón, banderas lisas, la fuente, árboles, visitantes
//       pequeños y la plaza con bancos. Devuelve suelo 166. cerca: la estantería llena (x 10–266) con EL LIBRO DE LOMO
//       DORADO (x 150–158, y 74–101) y su destello, un globo, un cohete de juguete, una planta y un reloj. Devuelve suelo
//       176, libre [272, 312], libro.
export function hotel(R, t, o = {}) {
  const enc = A_VISTAS[o.encuadre] ? o.encuadre : 'exterior', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  R.recorte(null);
  return { encuadre: enc, camara: cam, ...A_VISTAS[enc][cam](R, t, o) };
}
const V_HOTEL = { exterior: { general: { col: ['#14203a', '#eef2f8'], geo: { suelo: 168, libre: [20, 300] } }, cerca: { col: ['#1a2a4a', '#ffd890'], geo: { suelo: 140, libre: [90, 230] } } },
  comedor: { general: { col: ['#c8b48a', '#f6f2e8'], geo: { suelo: 160 } }, cerca: { col: ['#c8b48a', '#f6f2e8'], geo: { suelo: 170 } } },
  oficina: { general: { col: ['#7a4a2a', '#c8b48a'], geo: { suelo: 158 } }, cerca: { col: ['#4e2e1a', '#ffd890'], geo: { suelo: 176 } } },
  vestibulo: { general: { col: ['#5a3a2a', '#c8a070'], geo: { suelo: 160 } }, cerca: { col: ['#5a3a2a', '#c8a070'], geo: { suelo: 168 } } },
  celda: { general: { col: ['#a8a49a', '#d8d4c8'], geo: { suelo: 160 } }, cerca: { col: ['#a8a49a', '#e8e4d8'], geo: { suelo: 172 } } },
  libreria: { general: { col: ['#2a3450', '#ffd890'], geo: { suelo: 166 } }, cerca: { col: ['#ffd890', '#2a3450'], geo: { suelo: 176 } } },
  parque: { general: { col: ['#8ac0e8', '#4a8a3a'], geo: { suelo: 166 } }, cerca: { col: ['#7a4a2a', '#e8b830'], geo: { suelo: 176 } } } };
// hotelDelante(R, t, o): LO QUE VA POR DELANTE DE LOS PERSONAJES en la vista (mismas o.encuadre, o.camara, o.hora, o.tecleo,
// o.tapada, o.coche); la escena lo llama DESPUÉS de los actores: exterior general (la mesa y la máquina tras el cristal de
// la oficina, el parteluz, el coche aparcado, los copos de cerca), exterior cerca (escritorio, máquina, lámpara, parteluces,
// vaho, reflejos, nieve del alféizar y copos), comedor general (las dos mesas y sus sillas), vestíbulo general (la baranda
// de la escalera), celda general (la mesa) y librería general (el coche que pasa y los copos); en las demás, nada.
export function hotelDelante(R, t, o = {}) {
  const enc = A_VISTAS[o.encuadre] ? o.encuadre : 'exterior', cam = o.camara === 'cerca' ? 'cerca' : 'general', f = A_DELANTE[enc + '_' + cam];
  R.recorte(null); if (f) f(R, t, o); R.recorte(null);
}
// ── B · El río Quebar y el despacho de la NASA ──────────────────────────────────────────────────────────────────
// quebar(R, t, o): o.encuadre:
//   'orilla' (por omisión): BABILONIA HACIA EL 593 A. C., a media mañana, con el sol a la derecha (x 252, y 52). Cielo
//     tramado de cinco tonos con tres capas de nubes de tres tonos a 1,5 / 3 / 5 px/s, garcetas y golondrinas; al
//     fondo, el zigurat brumoso, la muralla y palmerales lejanos. En la otra orilla (y 96–120), casas de adobe de los
//     desterrados (revoque con desconchones y ladrillo, vigas que asoman, puertas, escaleras de mano, esteras y tinajas
//     en las azoteas), humo de un horno en un tejado, una mujer que sacude un paño, un burro con su arriero, un huerto
//     con surcos y palmeras datileras con dátiles que se mecen. EL RÍO (un canal ancho, y 121–140) con el reflejo de la
//     orilla y del cielo, ondas que corren, destellos del sol, una barca de juncos con un pescador que pértiga y patos.
//     En esta orilla (y 140–180): barro húmedo, juncos con eneas en el borde del agua, la senda de tierra con grietas,
//     guijarros y matas, dos cabras que pastan (x 30–64), una tinaja (x 14) y, a la derecha, un huerto con su cigoñal
//     (shaduf) que un hortelano sube y baja (x 236–312). o.vision 0–1: DEL NORTE (arriba a la izquierda) LLEGA LA NUBE
//     DE FUEGO (0–0,4: se acerca y crece; tramada en siete tonos, con el ámbar en el centro y relámpagos), dentro los
//     cuatro seres con alas (0,3–0,65: siluetas de luz, cabeza de luz sin cara, dos alas arriba y dos que cubren el
//     cuerpo, que aletean) y LAS RUEDAS (0,55–0,9): una rueda dentro de otra (un aro y otro de canto), del color del
//     berilo, con ojos que destellan en los aros, que se desplazan en todas direcciones sin girar. La luz tiñe el cielo,
//     el agua y la tierra de ámbar; el viento dobla juncos y palmeras. o.trono 0–1: encima, la bóveda de cristal
//     (0–0,35), el trono azul de zafiro (0,25–0,6), la figura de luz sentada (0,45–0,8) y el arco iris que se abre de
//     izquierda a derecha (0,6–1). Todo fuera de la zona de Atom y de la barra del año. o.viento (opcional) suma viento.
//     Cámara 'general': la visión en x 126–244, y 10–104 (centro 184, 74); suelo 160. Cámara 'cerca': contrapicado
//     desde detrás de Ezequiel: el horizonte bajo (y 148), la orilla lejana pequeña, el cielo enorme y la visión grande
//     (centro 196, 100; x 115–277, y 20–140); suelo 172 en la orilla de este lado; quebarDelante pone los juncos grandes.
//   'nasa': UN DESPACHO DE INGENIERÍA DE LOS SETENTA en el Marshall de la NASA (Huntsville): pared de bloques pintados
//     con zócalo de madera, techo de placas con un fluorescente que parpadea, un ventanal de aluminio (x 14–104,
//     y 24–96) con la persiana recogida y fuera el cielo con nubes, pinos, un cohete blanco y negro de exposición,
//     coches que pasan y visitantes diminutos; dos planos colgados (uno azul de cohete, otro de una tobera, sin letras),
//     el reloj de pared con su segundero, la foto de un lanzamiento, la puerta abierta (x 206–230) por la que pasa un
//     compañero, archivadores con un ventilador que oscila y una maqueta de cohete encima, la estantería de carpetas,
//     una mesa de acero con la máquina de escribir de bola, el teléfono y una taza humeante, el suelo de losetas
//     vinílicas con el sol de la ventana. EL TABLERO DE DIBUJO (en el centro, x 120–194, y 110–142) con su flexo y su
//     paralelógrafo, y un taburete. o.plano 0–1: en el tablero se va dibujando LA NAVE DE BLUMRICH (el cuerpo como una
//     peonza ancha con la cápsula arriba, cuatro unidades de hélices sobre brazos y patas con ruedas), primero las líneas
//     de construcción en azul y luego el grafito, con las cotas (sin números). Cámara 'general': suelo 158. Cámara
//     'cerca': EL TABLERO DE FRENTE (papel x 46–238, y 28–140) con el plano grande, la cinta en las esquinas, la
//     cuadrícula, el cajetín sin letras, el paralelógrafo que sigue al lápiz y la luz del flexo; detrás, la persiana con
//     el sol y una planta (x 250–320); delante (quebarDelante) la canaleta de lápices y la taza. Suelo 176.
//   'aldea': LA CALLE DE TIERRA DE LOS DESTERRADOS JUDÍOS EN BABILONIA, h. 593 a. C., a media mañana (sol en 236, 36).
//     Cámara 'general': cielo tramado con nubes de tres tonos a 1,5 / 3 / 5 px/s, garcetas y golondrinas; en bruma, el
//     zigurat (x ≈ 58) y la muralla con torres y palmerales; casitas lejanas; LA FILA DE CASAS DE ADOBE del fondo (base y
//     121, x 92–318) con revoque, grietas, desconchones con ladrillo, vigas de palmera, pretil, gárgola, ventanucos,
//     escalera de mano, esteras con dátiles, tinaja y leña en las azoteas, y PUERTAS CON CORTINAS DE LANA A RAYAS que
//     ondean (recogidas con su cordón); un telar pequeño con su tejedora junto a la segunda casa (x 176–188); palmeras que
//     se mecen; una aguadora con el cántaro y un vecino que pasan al fondo (y 125–127); palomas en los pretiles. LA CASA
//     GRANDE DE LA IZQUIERDA (x 0–80, base y 154) con su PUERTA (hueco x ≈ 29–47, y 118–152; umbral y 154), cortina,
//     hornacina, ristra de cebollas, escoba, poyo y dos tinajas (x 10 y 86, base 156). La calle (y 121–180) con
//     rodadas en perspectiva, paja, guijarros y la sombra corta de las casas; DOS NIÑOS QUE CORREN DETRÁS DE UN ARO (van
//     y vuelven entre x 112 y 224, y 138), dos cabras (x 104 y 122, y 143–146), tres gallinas que picotean (x 204–226,
//     y 150–154). A la derecha, EL HORNO DE PAN (tannur, centro x 286, base y 160, boca y 136) con las brasas que laten,
//     el humo y las tortas en su estera (x ≈ 257), la leña y un cesto de granadas (x 238–252). Suelo 162 (pies y
//     154–172), libre [92, 252]. o.vision no se usa aquí.
//     Cámara 'cerca': EL PATIO DE UNA CASA: el muro de adobe (pretil y ≈ 53) y la habitación alta de la izquierda (x
//     0–62) con LA PUERTA con cortina (hueco x 22–44, y 104–138); por encima, el cielo con nubes, dos palmeras y
//     palomas en el pretil; la ristra de cebollas, ajos y hierbas (x 92–170, y 64–76), la hornacina con el candil que
//     tiembla (x 138–150, y 80–96), la escalera de mano a la azotea (x 70–88, y 52–152), el estante de cuencos (x 256–308,
//     y 84); EL TELAR GRANDE (x 196–252, y 94–154): enjullo, tela con rayas y rombos, urdimbre, vara de lizos que va y
//     viene, pesas que se mecen y la lanzadera colgando (o.tejido 0–1, cuánto lleva tejido; 0,5 por omisión); LA TINAJA
//     GRANDE (centro x 106, base y 164, boca y ≈ 126) con su paño atado, el cazo y una jarrita; la estera (x 126–196, y
//     156–174) con el molino de mano, la harina y el cuenco de dátiles con moscas; gallinas (x 286–300 y x 22). Suelo 168,
//     libre [126, 306] (la tejedora va a la izquierda del telar, x ≈ 184; a la derecha queda x 258–306).
//     o.vision 0–1 (y o.trono): LA VISIÓN ASOMA AL FONDO, por encima del muro (centro x 226, y 34, escala 0,5), y su
//     luz tiñe de ámbar el cielo y el patio; o.viento suma viento.
//   'rio': EL RÍO QUEBAR VISTO DESDE EL AGUA. Cámara 'general': cielo tramado, sol (150, 38) con su reguero en el agua,
//     nubes de tres tonos a tres velocidades, garcetas y una garza real que cruza volando; en bruma, el zigurat (x 210) y
//     el palmeral de la otra orilla (y 97–103); el agua que refleja todo con ondas y crestas y una barca lejana con su
//     pescador (y 114); EL CAÑAVERAL (x 0–110) con eneas que se mecen y UNA GARZA QUE PESCA entre las cañas (x 92, y 146);
//     LA RIBERA DE ESTA PARTE (x 108–320, arriba y 124, talud mojado hasta y 146) con hierba, dos casitas de adobe (x
//     196–254), palmeras, el álamo con UN ARPA COLGADA que se mece (x 268, y 88–96), las redes tendidas en sus palos (x
//     150–194), la nasa de mimbre, el poste de amarre (x 128–132) y una aguadora que pasa; en primer plano, LA BARCA GRANDE
//     DE JUNCOS amarrada (centro x 176, borde y ≈ 158; dentro, red, pértiga y cántaro), con su reflejo, que cabecea;
//     nenúfares con un loto, anillos de agua y una libélula. Suelo 144 en la ribera (pies y 132–146), libre [140, 310];
//     en la barca, los pies en barca: [x, y] (x 152–200). quebarDelante: cañas grandes abajo a la izquierda.
//     Cámara 'cerca': A RAS DEL AGUA: la otra orilla baja y lejana (y 56–67, zigurat x 40), el cielo con nubes y el sol
//     (250, 46); EL AGUA (y 68–180) que refleja estirado el cielo y las nubes, con ondas, crestas, el reguero del sol,
//     dos matas de juncos con su reflejo (x 200 y 300), cinco nenúfares (uno con loto blanco y otro con UNA RANA que hincha
//     el buche, x 112, y 148), anillos que se abren, sombras de peces y uno que salta (x 170, y 132), dos libélulas; LA
//     RIBERA de abajo a la derecha (filo de x ≈ 196 en y 150 a x ≈ 154 en y 180) con guijarros, conchas, huellas y matas.
//     Suelo 172, libre [214, 304]. o.vision 0–1 (y o.trono): la visión pequeña en el cielo (centro 124, 44, escala 0,42),
//     SU REFLEJO EN EL AGUA y todo el río teñido de ámbar. quebarDelante: la mata grande de juncos y eneas de la
//     izquierda (x 0–86, hasta y ≈ 90) y una baja a la derecha.
//   'salon': EL SALÓN DE UNA CASA DE ALABAMA EN LOS SETENTA, DE NOCHE (donde Blumrich lee a von Däniken). Cámara 'general':
//     techo de gotelé con moldura, papel pintado de aros mostaza y óxido (tranquilo arriba a la derecha), friso de nogal
//     (y 107–149), zócalo y MOQUETA de pelo largo (y 154–180); EL SOFÁ DE PANA óxido (x 36–154, asiento y ≈ 131, pies 154)
//     con la manta de ganchillo, el cojín y UN GATO que duerme en el brazo (147, 115) y mueve la cola; encima, el cuadro de
//     un lanzamiento (x 64–126, y 48–86); el reloj de sol (166, 50) con el segundero que corre; LA LÁMPARA DE PIE (x 168,
//     pantalla y 84–100) encendida, con su cono de luz y una polilla; LA VENTANA (hueco x 198–258, y 38–98) con cortinas
//     verde aguacate y galería: fuera, el jardín de noche (estrellas que titilan, luna, nubes, pinos, la casa del vecino
//     con la ventana y el porche encendidos, el buzón, luciérnagas y UN COCHE QUE PASA cada 9 s, cuyos faros barren el
//     techo y la pared); LA TELE de mueble APAGADA (x 4–48, y 108–154) con el reflejo de la lámpara y la antena de cuernos;
//     LA ESTANTERÍA (x 278–318, y 56–153) con libros, la maqueta del cohete, un globo, una foto y el potos. Suelo 166,
//     libre [150, 272]. quebarDelante: LA MESA BAJA (x 56–128, tablero y 144–150, patas a 162) con EL LIBRO de tapa azul
//     y nave dorada (x 84–104, y 140–145), la revista, la taza y el platillo de caramelos (tapa las piernas de quien está
//     detrás).
//     Cámara 'cerca': EL SILLÓN DE LEER: EL SILLÓN de tweed verde oliva (x 114–218, respaldo con botones y 72–128, cojín y
//     122–136, pies 150) con EL LIBRO ABIERTO sobre el cojín (x 150–182, y 120–128; una página que se levanta a ratos; con
//     o.libro false no se pinta, si lo tiene la escena en la mano); LA MESITA de nogal (x 220–264, tablero y 116, patas a
//     152) con LA TAZA que humea (234, 110), el cuaderno, el lápiz, las gafas y revistas en la balda; la lámpara de pie
//     detrás (pantalla x 249–268, y 48–66) con su polilla; la ventana de la izquierda (hueco x 10–60, y 30–88) con el
//     jardín de noche y luciérnagas; el plano azul enmarcado de un cohete (x 96–154, y 26–68); el termostato; el canto de
//     la estantería (x 296–319); las zapatillas (x 96–112, y 162–167), un gato que duerme en la moqueta (76, 164) y la
//     papelera con bocetos arrugados (x 276–294). Suelo 168, libre [84, 112] (junto al sillón) y [268, 312]; asiento [166,
//     124]. quebarDelante: la pila de libros del suelo y una revista abierta (abajo a la izquierda, x 4–70, y 158–180).
// Devuelve { encuadre, camara, suelo, libre, … }: en 'orilla', vision: [cx, cy, s] (el centro de la visión y su escala),
//   trono: [x, y] (el trono, en pantalla), ruedas: [[x, y], …] (las cuatro ruedas, si se ven), agua: [y0, y1];
//   en 'nasa', tablero: [x0, y0, x1, y1] (el papel), lapiz: [x, y] (dónde va el trazo que se está dibujando: ahí la mano
//   de la escena), puesto: [x, suelo] (dónde se planta Blumrich en la general), pared: x (la pared del gag de la rueda);
//   en 'nasa' cerca, además mano: [x, y] (dónde va la mano canónica, T.mano(R, x, y, −1, manga)); o.lapiz: false quita el
//   lápiz amarillo que se pinta en el trazo mientras 0 < o.plano < 1.
//   en 'aldea' general: puerta [x0, y0, x1, y1] (el hueco de la casa grande), umbral 154, horno [x, base], calle [y0, y1],
//   tinajas, sol; en 'aldea' cerca: telar [x0, y0, x1, y1], tinaja [x, base], puerta, estera, escalera, vision, trono,
//   ruedas; en 'rio' general: orilla [x0, y0, x1, y1], barca [x, yPies] (cabecea: léela cada fotograma), barcaLibre
//   [x0, x1], poste, cañaveral, garza, agua; en 'rio' cerca: orilla, agua, vision, trono, ruedas, reflejoVision [x, y];
//   en 'salon' general: sofa, asiento [x, y], lampara, ventana, tele, estanteria, mesita, reloj; en 'salon' cerca: sillon,
//   asiento, libro, mesita, taza, lampara, ventana, libre2.
export function quebar(R, t, o = {}) {
  const enc = ['nasa', 'aldea', 'rio', 'salon'].includes(o.encuadre) ? o.encuadre : 'orilla', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  return enc === 'nasa' ? b_nasa(R, t, o, cam) : enc === 'aldea' ? b_aldea(R, t, o, cam) : enc === 'rio' ? b_rio(R, t, o, cam) : enc === 'salon' ? b_salon(R, t, o, cam) : b_orilla(R, t, o, cam);
}
const V_QUEBAR = { orilla: { general: { col: ['#e8c890', '#4a7a8a'], geo: { suelo: 160 } }, cerca: { col: ['#ffb050', '#8a9a4a'], geo: { suelo: 172 } } },
  nasa: { general: { col: ['#c8c4b4', '#7a8a9a'], geo: { suelo: 158 } }, cerca: { col: ['#e8ecf0', '#7a8a9a'], geo: { suelo: 176 } } } };
// quebarDelante(R, t, o): lo que va por delante de los personajes (la escena lo llama DESPUÉS de los actores, con las
// mismas opciones que quebar). 'orilla' general: dos matas altas de juncos y eneas en las esquinas de abajo (x 0–34 y
// x 286–320, hasta y ≈ 120) que se mecen y se doblan con la visión. 'orilla' cerca: juncos grandes en primer plano a
// los lados (x 0–92 y 240–320) y unas matas bajas abajo, con el centro (x 96–236) libre para Ezequiel de espaldas.
// 'nasa' general: un ficus en su maceta (x 0–28) y la papelera con bolas de papel arrugado (x 292–314). 'nasa' cerca:
// la canaleta del tablero con lápices, goma y escuadra (y 150–160) y la taza de café humeante (x 214–234).
// 'aldea' general: el borde de un poyo con un cesto de granadas (x 0–30, y 152–180) y un haz de forraje con una gallina
// (x 292–312, y 164–180); 'aldea' cerca: el cesto de lana con ovillos y el huso (x 2–46, y 142–180) y una jarra (x
// 296–312, y 164–180). 'rio' general: cañas grandes abajo a la izquierda (x 0–40); 'rio' cerca: la mata grande de
// juncos de la izquierda (x 0–86) y una baja a la derecha (x 306–320). 'salon' general: la mesa baja con el libro, la
// revista, la taza y los caramelos (x 56–128, y 138–163); 'salon' cerca: la pila de libros y la revista abierta (x 4–70,
// y 158–180). Todo se mece con o.vision y o.viento donde hay viento.
export function quebarDelante(R, t, o = {}) {
  if (o.encuadre === 'aldea') return b_aldeaDelante(R, t, o, o.camara === 'cerca');
  if (o.encuadre === 'rio') return b_rioDelante(R, t, o, o.camara === 'cerca');
  if (o.encuadre === 'salon') return b_salonDelante(R, t, o, o.camara === 'cerca');
  const enc = o.encuadre === 'nasa' ? 'nasa' : 'orilla', cerca = o.camara === 'cerca', { rect, pset, linea, disco } = R;
  if (enc === 'orilla') {
    const w = Math.min(1.2, Math.max(0, Math.min(1, o.vision ?? 0)) * 0.9 + (o.viento ?? 0));
    if (!cerca) { b_juncos(R, 12, 182, 9, 52, t, w, 601, 1.3); b_juncos(R, 304, 182, 8, 48, t, w, 602, 1.3); for (let k = 0; k < 10; k++) linea(k * 3, 180, k * 3 + 1, 172 - (k % 3) * 2, k % 2 ? hex('#5a6a2a') : hex('#7a8a3a')); }
    else { b_juncos(R, 30, 184, 12, 80, t, w, 611, 1.8); b_juncos(R, 72, 184, 5, 48, t, w, 612, 1.5); b_juncos(R, 286, 184, 12, 86, t, w, 613, 1.8); b_juncos(R, 250, 184, 5, 44, t, w, 614, 1.5); }
    return;
  }
  if (!cerca) {
    // el ficus en su maceta, con las hojas que se mueven con el aire del ventilador
    b_sombra(R, 14, 179, 12, 2, 0.7);
    for (let y = 160; y <= 179; y++) { const w = 9 - (y - 160) * 0.15; for (let x = Math.round(14 - w); x <= Math.round(14 + w); x++) pset(x, y, x > 14 + w - 3 ? hex('#5a3a22') : y === 160 ? hex('#c8a070') : (x + y) % 5 === 0 ? hex('#7a5232') : hex('#946a42')); }
    linea(14, 160, 14, 130, hex('#5a4228')); linea(14, 140, 6, 132, hex('#5a4228')); linea(14, 136, 22, 126, hex('#5a4228'));
    for (let k = 0; k < 16; k++) { const a = h(k, 1, 140) * Math.PI * 2, r = 4 + h(k, 2, 140) * 10, x = Math.round(14 + Math.cos(a) * r + Math.sin(t * 1.4 + k) * 0.7), y = Math.round(132 + Math.sin(a) * r * 0.8);
      disco(x, y, 2.2, k % 3 ? hex('#2a5a2a') : hex('#3a7a32')); pset(x - 1, y - 1, hex('#6aa84a')); }
    // la papelera con bolas de papel arrugado
    b_sombra(R, 303, 179, 10, 1.6, 0.7);
    for (let y = 164; y <= 179; y++) for (let x = 294; x <= 312; x++) pset(x, y, (x - 294) % 3 === 0 ? hex('#4a5048') : x > 308 ? hex('#5a6258') : hex('#7a8478'));
    rect(293, 163, 313, 164, hex('#a8b2a6'));
    for (const [x, y] of [[299, 161], [305, 160], [309, 162]]) { disco(x, y, 2.6, hex('#f0eee4')); pset(x - 1, y - 1, hex('#ffffff')); pset(x + 1, y, hex('#c8c6bc')); }
    return;
  }
  // la canaleta del tablero con los lápices, la goma y la escuadra
  rect(28, 150, 254, 160, hex('#3a2616')); rect(30, 150, 252, 152, hex('#8a6038')); rect(30, 153, 252, 158, hex('#6a4626'));
  for (const [x, l, c] of [[60, 34, '#e8c030'], [104, 28, '#2a6a3a'], [150, 30, '#c83a2a']]) { rect(x, 151, x + l, 153, hex(c)); rect(x, 151, x + l, 151, b_mez(hex(c), hex('#ffffff'), 0.4)); pset(x + l + 1, 152, hex('#e8c8a0')); pset(x + l + 2, 152, hex('#2a2a2a')); }
  rect(190, 150, 198, 154, hex('#e87a8a')); rect(190, 150, 198, 150, hex('#f8a8b0'));
  b_poli(R, [[30, 150], [58, 150], [30, 132]], (x, y) => (x + y) % 9 === 0 ? hex('#a8d8c0') : hex('#c8f0dc'), 1); b_poli(R, [[34, 147], [48, 147], [34, 138]], hex('#3a6e48'));
  // la taza de café humeante
  rect(214, 140, 230, 160, hex('#f0ece0')); rect(226, 140, 230, 160, hex('#c8c4b8')); rect(214, 140, 230, 141, hex('#ffffff')); rect(216, 142, 228, 143, hex('#4a2a12'));
  for (let y = 145; y <= 154; y++) { pset(231, y, hex('#c8c4b8')); pset(234, y, hex('#a8a498')); } rect(231, 144, 234, 145, hex('#c8c4b8')); rect(231, 154, 234, 155, hex('#c8c4b8'));
  rect(217, 148, 225, 152, hex('#2a5a9a'));
  for (let k = 0; k < 8; k++) { const uu = ((t * 0.5 + k / 8) % 1), x = Math.round(222 + Math.sin(uu * 6 + t * 1.8 + k) * 2.5), y = Math.round(138 - uu * 26); if ((1 - uu) * 0.7 > b_bay(x, y)) pset(x, y, b_mez(R.pget(x, y), hex('#ffffff'), 0.55 - uu * 0.3)); }
}
// ══ B (ampliación) · la aldea de los desterrados, el río Quebar desde el agua y el salón de Blumrich ══════════════════
// (sus piezas, con el prefijo b_, van aquí debajo; las de la orilla y la NASA siguen más abajo, junto a b_orilla)
// ── C · Palenque ────────────────────────────────────────────────────────────────────────────────────────────────
// palenque(R, t, o): o.encuadre:
//   'templo' (por omisión): EL TEMPLO DE LAS INSCRIPCIONES EN LA SELVA, 1952, de día. Cámara 'general': el cielo tramado
//     de la selva húmeda con nubes de tres tonos a tres velocidades y el sol (x 236, y 26); dos sierras lejanas con
//     bruma; la selva de copas redondas; dos ceibas (la de la izquierda con dos monos aulladores, uno aúlla de vez en
//     cuando; la de la derecha, más baja, fuera de la zona de Atom) con lianas que se mecen; LA PIRÁMIDE de nueve cuerpos
//     de caliza gris (x 92–228, del suelo y 160 a la plataforma y 61) con sus sillares, musgo y matas en las cornisas, la
//     escalinata central con sus alfardas (x 145–175) y EL TEMPLO arriba (x 124–196, y 28–61) con cinco puertas, pilares
//     con restos de estuco rojo, el tejado en talud y la crestería calada (x 146–174, y 16–28); peones pequeños de la
//     excavación que suben y bajan con cestos; el claro de hierba con el camino de tierra; EL CAMPAMENTO a la derecha
//     (x 236–316, base y 162): la lona sobre dos palos, cajas, la mesa de tiestos, una carretilla, pala y cubo, el perro
//     que duerme a la sombra, y una fogata con su cazo y su humo; guacamayos que cruzan, mariposas azules, la niebla
//     baja que se arrastra entre los árboles. Suelo 166 (x 20–236 libre; la puerta del templo en x 160, y 50–61).
//     Cámara 'cerca': LA ESCALERA ESCONDIDA POR DENTRO, en sección: la escalera de caliza que baja de izquierda a derecha
//     (la rampa de x 40, y 150 a x 280, y 176, en escalones de 2 px; devuelve pisada(x), la y exacta del peldaño), el muro
//     de sillares húmedos con eflorescencias blancas, musgo y regueros, la bóveda en saledizo (tres hiladas que vuelan y
//     la losa de cierre) que baja por tramos, la masa de piedra de la pirámide arriba y abajo, el respiradero con su haz
//     de luz y su polvo, goteras que caen y salpican, escombro, cestos de cascote, un pico, una cuerda y una lámpara de
//     queroseno en un peldaño (x 230); al fondo, LA PUERTA TRIANGULAR DE LA CRIPTA (x 284–316, y 118–176) entreabierta,
//     con el canto tallado de la losa apenas visible en la penumbra. o.luz [x, y]: la lámpara que llevan los personajes
//     alumbra el muro a su alrededor (luz cálida). Suelo: la rampa.
//   'cripta': LA CRIPTA DE PAKAL. Cámara 'general': la cámara abovedada en perspectiva (punto de fuga x 160, y 56): el
//     suelo de losas, los muros de sillares con LOS NUEVE SEÑORES de estuco en relieve (cuatro en cada muro y uno al fondo,
//     con restos de rojo), la bóveda en saledizo con sus hiladas y la losa de cierre, dos vigas de piedra que la cruzan,
//     estalactitas que gotean; en el centro, EL SARCÓFAGO (el bloque, x 104–216, y 139–158) con LA GRAN LOSA (c_losa,
//     vista desde arriba en perspectiva, centro x 160, y 112); vasijas de ofrenda en el suelo; ningún cuerpo ni resto. Todo
//     en penumbra azulada; o.linterna [x, y] (o null): el haz de una linterna que barre la piedra (y o.linternaDe [x, y],
//     de dónde sale el haz: un cono tenue); o.real, o.sueno pasan a la losa. Suelo 162 (libre x 16–100 y 220–304).
//     Cámara 'cerca': LA LOSA DE CERCA llenando el cuadro (c_losa a escala grande, derecha: ancho 92, centro x 160, y 100, bajo el año;
//     con o.lado: girada 90°, ancho 140, centro x 156, y 94), sobre el canto oscuro del sarcófago y el suelo; o.lado,
//     o.sueno y o.real pasan a la losa; o.linterna [x, y] (por omisión, el haz pasea despacio por la piedra; null: luz
//     plena tenue). Suelo 180.
//   'taller': EL TALLER DE UN ESCULTOR MAYA, siglo VII, de noche. Cámara 'general': el cielo de noche con estrellas que
//     titilan y la luna (x 64, y 30); la selva oscura; a lo lejos, la pirámide en obras con su andamio y dos antorchas; la
//     palapa: el techo de palma por dentro (y 40–62), tres postes, dos antorchas que tiemblan y alumbran (x 40 y 256, y
//     92); el suelo de tierra apisonada con lascas; LA LOSA A MEDIO TALLAR sobre dos troncos (c_losa con o.tallado,
//     centro x 160, y 128); el banco de los pigmentos (cuencos rojo, azul y verde) a la izquierda, cinceles, mazos, un
//     cesto, un cántaro, tableros tallados apoyados al fondo; un aprendiz pequeño que barre al fondo; luciérnagas.
//     o.tallado 0–1 (por omisión 0,55). Suelo 160 (libre x 16–100 y 218–300). Cámara 'cerca': LA LOSA Y EL CINCEL DE CERCA:
//     la losa vista desde arriba (centro x 160, y 104, ancho 150) sobre los troncos, con el cincel y el mazo sobre la
//     piedra (o.cincel false: sin ellos, si la escena pone la mano), lascas y polvo, el cuenco de almagre y el pincel, la
//     antorcha a la izquierda (x 24, y 58) y su luz que tiembla. Suelo 176.
//   'selva': EL SENDERO DE LA SELVA QUE LLEVA A LAS RUINAS, 1952, de día. Cámara 'general': el cielo tramado con el
//     resplandor del sol escondido tras las copas, nubes de tres tonos a tres velocidades y una bandada lejana; la sierra
//     con bruma y, en su loma, LAS RUINAS pálidas (x 186, y ≈ 56–76) adonde va el camino; la selva en dos hileras; la
//     CEIBA de la izquierda (tronco x 0–20, raíces de tabla hasta x 46, copa en parasol y 22–70 con epífitas rojas y
//     lianas que se mecen) y la de la derecha (x 300–310, copa y ≥ 50, fuera de la zona de Atom); EL CAMINO DE LAS MULAS
//     por el medio (y = 144 − x·0,04, x 0–168) con LA RECUA (dos mulas cargadas con cajas, c_mula a escala 0,62, y el
//     arriero) que va hacia las ruinas y se pierde entre los helechos (x ≈ 150–176); EL ARROYO que baja de la selva
//     (x 228–246, y 98–110) por TRES TERRAZAS DE TRAVERTINO con sus pozas turquesa y cascadas (labios en y 118, 136 y
//     153; x 170–319) hasta LA POZA GRANDE (abajo a la derecha, orilla x = 176 − (y − 161)·0,6 con piedras y juncos);
//     la garza en el labio de la segunda terraza (x 290, y 135) que pesca; EL SENDERO de delante (x 0–170, y 158–180):
//     tierra con roderas, raíces, piedras, huellas, hojas y un charco con el cielo (x 88–110, y 170–174); vida: el agua
//     que corre y hierve en espuma, hojas que bajan por la poza, dos haces de luz entre las copas, la niebla baja, un
//     tucán que cruza cada 11 s, mariposas azules, hojas que caen. o.mulas (true; false: sin recua). Suelo 168 (libre x
//     20–160; los pies en y 168).
//     Cámara 'cerca': EL ARROYO Y SUS POZAS: la pared de selva (copas en tres capas, grumos de sol, epífitas), la ceiba de
//     la izquierda (x 0–46) con lianas, LA GRAN CASCADA de travertino (labio y ≈ 58 que ondula, cortinas x 116–319 hasta
//     y 95 entre columnas de toba con musgo), la poza del medio (y 96–106), la segunda cascada (labio y ≈ 107, hasta
//     y 128) y LA POZA GRANDE (x ≥ 90 + (y − 128)·0,9, y 129–180); la orilla de la izquierda: la loma de raíces, piedras
//     y helechos (y 112–150) y el suelo de barro con hierba (y 150–180); LA MULA QUE BEBE (c_mula con bebe, x 104, pies
//     y 168, el hocico en el agua en x ≈ 124, y 166, con sus ondas); vida: cortinas que corren, espuma, la rociada, hojas
//     que se lleva la corriente, un pez que salta cada 9 s, una libélula, lianas, una mariposa. o.mula (true; false: sin
//     ella), o.mulaX (x de la mula; si se da, sin ondas de beber). Suelo 170 (libre x 16–84; la mula ocupa x 88–126).
//   'palacio': EL PALACIO DE PALENQUE de día. Cámara 'general': el cielo tramado con el sol (x 250, y 62) y nubes de tres
//     tonos a tres velocidades; dos zopilotes que planean sobre la torre; la sierra de selva; LA TORRE DE CUATRO PISOS
//     (x 195–227, de y 30 a 96), cada piso más estrecho con su tejado en talud, cornisa y vanos; LA GALERÍA DEL FONDO DEL
//     PATIO (x 52–192 y 230–292, y 70–92) que asoma por encima de LA GALERÍA DE DELANTE (x 34–286: tejado en talud y
//     92–104 con friso y estuco rojo gastado; pilares con relieves de figuras de pie y vanos oscuros, y 106–127); matas en
//     los tejados; EL BASAMENTO de tres cuerpos en talud (y 129–155) con LA ESCALINATA central (x 134–186) y sus
//     alfardas; el claro de hierba con el sendero de lajas, sillares caídos y un trozo de estela (x 300–310, y 140–166).
//     Vida: las sombras de las nubes que cruzan el Palacio, golondrinas, dos peones que desbrozan la plataforma con el
//     machete (x 64 y 254, y 129) y uno que sube la escalinata con su cesto, la hierba que se mece, mariposas.
//     Suelo 168 (libre x 16–304; el pie de la escalinata en x 160).
//     Cámara 'cerca': DENTRO DE UNA GALERÍA: la bóveda en saledizo en penumbra (y 0–37) con el nido de golondrinas (x 124,
//     y 27); el dintel con su banda de estuco; EL VANO al patio (x 64–236, y 38–149), y por él, el cielo con nubes, la
//     galería del otro lado del patio con sus relieves y la escalinata con las losas de relieve a los lados, la torre
//     detrás (x 176–200) y el patio de hierba con un sendero de lajas, todo con su vida recortada al vano (nubes,
//     golondrinas, la hierba, un peón que barre en x ≈ 190–222, y 124); a la izquierda, el pilar con EL RELIEVE DE ESTUCO
//     (x 8–52, y 58–146: un señor de pie con penacho y bastón, sobre rojo, sin rasgos) y una lagartija que sube y baja
//     (x 56); a la derecha, el muro con EL MASCARÓN (x 246–308, y 84–140: frente con cuentas, ojos con pupila en voluta,
//     nariz ancha, boca con colmillos, orejeras azules), un cubo y una escoba de palma (x 292–314); el suelo de losas en
//     perspectiva (y 150–180) con LA LUZ DEL SOL que entra por el vano y la sombra de las hojas que tiembla. Suelo 170
//     (libre x 70–232, delante del vano).
// Devuelve { encuadre, camara, suelo, libre, … } con la geometría de cada vista (ver cada una).
export function palenque(R, t, o = {}) {
  const enc = ['templo', 'cripta', 'taller', 'selva', 'palacio'].includes(o.encuadre) ? o.encuadre : 'templo', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  const g = { templo: { general: c_pqTemplo, cerca: c_pqEscalera }, cripta: { general: c_pqCripta, cerca: c_pqLosaCerca }, taller: { general: c_pqTaller, cerca: c_pqTallerCerca }, selva: { general: c_pqSelva, cerca: c_pqSelvaCerca }, palacio: { general: c_pqPalacio, cerca: c_pqPalacioCerca } }[enc][cam](R, t, o);
  return { encuadre: enc, camara: cam, ...g };
}
const V_PALENQUE = { templo: { general: { col: ['#7ab8a8', '#2a6a3a'], geo: { suelo: 166 } }, cerca: { col: ['#1a1612', '#b8b4a4'], geo: { suelo: 176, rampa: [40, 150, 280, 176] } } },
  cripta: { general: { col: ['#1a1612', '#7a786c'], geo: { suelo: 162 } }, cerca: { col: ['#1a1612', '#b8b4a4'], geo: { suelo: 180 } } },
  taller: { general: { col: ['#1a1410', '#ffb050'], geo: { suelo: 160 } }, cerca: { col: ['#2a1a10', '#b8b4a4'], geo: { suelo: 176 } } },
  selva: { general: { col: ['#7ab8a8', '#2a6a3a'], geo: { suelo: 168 } }, cerca: { col: ['#1e5030', '#5cc4b8'], geo: { suelo: 170 } } },
  palacio: { general: { col: ['#7cb8de', '#8c887a'], geo: { suelo: 168 } }, cerca: { col: ['#2a2622', '#c4c0ac'], geo: { suelo: 170 } } } };
// palenqueDelante(R, t, o): lo que va POR DELANTE de los personajes en cada vista (con las mismas o.encuadre y
// o.camara): en el templo, las hojas grandes de la selva en las dos esquinas de abajo, que se mecen (x < 24 y x > 296);
// en la escalera, el polvo que brilla en el haz del respiradero y las gotas que caen; en la cripta, las motas del haz de
// la linterna (si hay linterna); en el taller, el poste de delante con su antorcha (x 300–312) y las chispas, y en el
// de cerca, el polvo de la talla que sube (o.polvo [x, y], si la escena lo pide) y el humo de la antorcha; en la selva,
// las frondas grandes de helecho en las esquinas de abajo (x < 40 y x > 290, y > 150), que se mecen, y de cerca además
// la rociada que flota sobre la poza (x 200–310); en el Palacio, matas de hierba alta en las esquinas de abajo (x < 20
// y x > 300); en la galería, las motas de polvo que brillan en la luz del sol (x 80–270, y 110–176).
export function palenqueDelante(R, t, o = {}) {
  const enc = o.encuadre ?? 'templo', cam = o.camara ?? 'general', P = c_pqP;
  if (enc === 'selva' || enc === 'palacio') { c_pqDelanteNuevo(R, t, enc, cam, o); return; }
  if (enc === 'templo' && cam !== 'cerca') {
    // las hojas grandes de la selva en primer plano (abajo a la izquierda y a la derecha), que se mecen
    for (const [bx, by, dir, k] of [[-4, 182, 1, 0], [6, 186, 1, 1], [324, 182, -1, 2], [312, 188, -1, 3]]) {
      const m = Math.sin(t * 1.3 + k * 1.7) * 2, L = 30 + (k % 2) * 8, a = -1.05 - (k % 2) * 0.35;
      c_pqHoja(R, bx, by, bx + dir * Math.cos(a) * L * 0.5 + m, by + Math.sin(a) * L, k);
    }
  } else if (enc === 'templo') {
    for (let k = 0; k < 9; k++) { const u = ((t * 0.11 + h(k, 1, 701)) % 1), x = Math.round(118 + u * 46 + Math.sin(t * 0.8 + k) * 3), y = Math.round(100 + u * 44 + Math.cos(t * 0.6 + k * 2) * 2); if (Math.sin(t * 2 + k) > -0.2) R.pset(x, y, k % 3 ? P.mota : P.motaL); }
    for (const [gx, fase] of [[96, 0], [204, 1.3], [252, 0.6]]) { const u = ((t + fase * 2.1) % 2.6) / 2.6, yc = c_pqTecho(gx) + 2; if (u > 0.5) { const yy = Math.round(lerp(yc, c_pqPisada(gx) - 1, ((u - 0.5) / 0.5) ** 2)); R.pset(gx, yy, P.gota); R.pset(gx, yy - 1, P.gotaS); } }
  } else if (enc === 'cripta') {
    if (o.linterna !== null) { const [lx, ly] = cam === 'cerca' ? (o.linterna ?? c_pqHazCerca(t, o)) : (o.linterna ?? [0, 0]); if (cam === 'cerca' || o.linterna) for (let k = 0; k < 12; k++) { const a = h(k, 1, 702) * 6.28 + t * 0.2 * (k % 2 ? 1 : -1), r = h(k, 2, 702) * 26, x = Math.round(lx + Math.cos(a) * r), y = Math.round(ly + Math.sin(a) * r * 0.8 - ((t * 3 + k * 5) % 10)); if (Math.sin(t * 2.5 + k * 1.9) > 0) R.pset(x, y, P.motaL); } }
  } else if (enc === 'taller' && cam !== 'cerca') {
    // el poste de delante, con su antorcha y las chispas que suben
    const x0 = 302; R.rect(x0, 40, x0 + 9, 179, P.palo); R.rect(x0 + 6, 40, x0 + 9, 179, P.paloS); R.rect(x0, 40, x0 + 1, 179, P.paloL);
    for (let y = 44; y < 180; y += 3) R.pset(x0 + 3 + ((y * 7) % 3), y, P.paloS);
    for (const yy of [70, 71, 120, 121]) R.rect(x0 - 1, yy, x0 + 10, yy, P.cuerda);
    c_pqAntorcha(R, 298, 104, t, 2);
    for (let k = 0; k < 6; k++) { const u = ((t * 0.7 + h(k, 1, 703)) % 1), x = Math.round(296 + Math.sin(t * 3 + k) * 3 - u * 8), y = Math.round(94 - u * 40); if (y > 50) R.pset(x, y, u < 0.5 ? P.fuegoL : P.fuego); }
  } else if (enc === 'taller') {
    for (let k = 0; k < 5; k++) { const u = ((t * 0.18 + k / 5) % 1), x = Math.round(26 + Math.sin(t * 0.9 + k * 2) * 4 + u * 14), y = Math.round(44 - u * 36); if (y > 4 && !(x > 18 && x < 172 && y < 22)) R.disco(x, y, 2 + u * 3, (X, Y) => (((X + Y + k) & 3) === 0 ? c_pqMez(R.pget(X, Y), P.humoS, 0.35) : R.pget(X, Y))); }
    if (o.polvo) { const [px, py] = o.polvo; for (let k = 0; k < 10; k++) { const u = ((t * 0.9 + h(k, 1, 704)) % 1), x = Math.round(px + (h(k, 2, 704) - 0.5) * 16 * u), y = Math.round(py - u * 14); R.pset(x, y, u < 0.5 ? P.motaL : P.mota); } }
  }
}
// ── D · Nazca ───────────────────────────────────────────────────────────────────────────────────────────────────
// nazca(R, t, o): LA PAMPA DE NAZCA. El suelo es la técnica: piedras oscuras de barniz del desierto (rojo pardo, con su
// cara de luz y su sombra) sobre una tierra clara; donde se apartaron las piedras queda una raya pálida, con un caballón
// de piedras amontonadas a cada lado. Las figuras (colibrí, mono, araña) son trazos únicos fieles a los reales,
// simplificados: el colibrí con su pico largo, las alas de plumas en peine y la cola en abanico; el mono con la mano de
// cuatro dedos, la de cinco y la cola en espiral; la araña con sus ocho patas y la tercera de la derecha alargada.
// o.encuadre:
//   'aire' (por omisión): DESDE EL AIRE, de día. Cámara 'general': la pampa en perspectiva desde lo alto (horizonte
//     y ≈ 40, tapado por dos cordilleras pardas y violetas con bruma), cruzada por líneas rectas pálidas que se pierden
//     hasta el horizonte, un trapecio, quebradas secas de arena, la carretera al fondo con un camión y su polvo, y la
//     figura enorme en el centro (o.figura 'colibri' por omisión | 'mono' | 'arana'); vida: nubes de tres tonos a tres
//     velocidades, un cóndor que planea, la sombra de una nube que cruza la pampa (y la figura), una avioneta que pasa
//     cada 14 s (y 58–72) con su sombra en el suelo, un remolino de polvo lejano. o.trazado 0–1: cuánto de la figura
//     está trazado (1 por omisión). o.loma (false): una loma rocosa en primer plano (y ≥ 160) para poner chibis encima
//     (suelo 172); sin ella, suelo 180 y sin chibis. o.avioneta (true): false la quita.
//     Cámara 'cerca': CENITAL, desde lo alto, el mono entero por omisión (o.figura cambia la figura) con dos líneas
//     rectas y el borde de un trapecio; la gente nazca pequeña (figuras de 4–9 px vistas desde arriba, con sombra) en la
//     punta del trazo, con una estaca, la cuerda tensa hasta la estaca anterior, uno que barre y otro que se lleva
//     piedras (si o.trazado < 1; o.gente: true para verlos también con la figura acabada). o.altura 0–1 (1 por
//     omisión): la cámara sube; con 0, de cerca sobre o.foco ([u, v] de la figura, por omisión la mano de cuatro dedos
//     del mono o el centro de las otras) y las piedras se ven una a una; con 1, la figura entera. Vida: la sombra de una
//     nube, la sombra de un cóndor que cruza, granos de arena que corren con el viento. Suelo 180 (sin chibis).
//   'suelo': A RAS DE SUELO, AL ATARDECER. Cámara 'general': el cielo naranja y violeta tramado con nubes de tres tonos
//     a tres velocidades, el sol bajo (x 236, y 88) entre colinas rosadas con su filo de luz, la casita de adobe con su
//     ventana encendida al fondo a la izquierda, huarangos, la carretera con un coche de faros que pasa y su polvo, un
//     remolino lejano, pájaros; la llanura de piedras con su luz rasante y sus sombras largas, y LA LÍNEA pálida con sus
//     caballones que va derecha al horizonte (punto de fuga x 132, y 100); a la derecha, la escalera de mano de Reiche
//     (x 212–234, y 112–157) con la escoba apoyada (o.escoba false la quita) y la cantimplora; la cinta métrica tendida
//     junto a la línea con sus estacas; granos de arena que corren. o.raya 0–1 (1 por omisión): el trozo cercano de la
//     línea (y 142–180) está despejado hasta ahí: con 0 sigue lleno de piedras, y el frente avanza hacia la cámara.
//     o.espiral [x, y, u]: una raya pálida en espiral (el gag de Atom) que acaba en (x, y) y se ha trazado hasta u.
//     Suelo 158. Cámara 'cerca': LAS PIEDRAS DE CERCA, al atardecer: horizonte y 66 con el cielo, las colinas y el sol
//     (x 250, y 56); las piedras una a una (de 4 a 8 px cerca), con su cara de luz, su sombra larga y alguna volcada
//     que enseña la cara clara de abajo; la franja despejada en diagonal (de abajo a la izquierda hacia x 210 en el
//     horizonte) con la tierra clara y los caballones. o.raya 0–1 (1): hasta dónde está despejada la franja, desde el
//     fondo hacia la cámara; en el frente, piedras que se deslizan al caballón. Vida: una lagartija que cruza, granos
//     de arena, nubes, pájaros. Suelo 172.
// Devuelve { encuadre, camara, suelo, libre, horizonte, … } con la geometría de cada vista (ver cada rama).
export function nazca(R, t, o = {}) {
  const enc = o.encuadre === 'suelo' ? 'suelo' : 'aire', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  if (enc === 'aire') return cam === 'cerca' ? d_nzCenital(R, t, o) : d_nzAire(R, t, o);
  return cam === 'cerca' ? d_nzPiedras(R, t, o) : d_nzRaso(R, t, o);
}
const V_NAZCA = { aire: { general: { col: ['#9ac8e8', '#7a4a3a'], geo: { suelo: 180 } }, cerca: { col: ['#7a4a3a', '#e8c8a0'], geo: { suelo: 180 } } },
  suelo: { general: { col: ['#f0a070', '#7a4a3a'], geo: { suelo: 158 } }, cerca: { col: ['#e8c8a0', '#5a3428'], geo: { suelo: 172 } } } };
// nazcaDelante(R, t, o): lo que va por delante de los personajes, con el mismo o que nazca(). 'aire' 'general' con
// o.loma: las piedras del filo de la loma (y 174–180) y una mata seca a la izquierda. 'suelo' 'general': el carrete de
// la cinta métrica (x 138–150, y 165–176), piedras grandes en el borde de abajo (y ≥ 172) y una mata seca en la esquina
// derecha. 'suelo' 'cerca': unas piedras grandes en el borde de abajo (y ≥ 175). Nunca sube de y 162: no tapa caras.
export function nazcaDelante(R, t, o = {}) {
  const enc = o.encuadre === 'suelo' ? 'suelo' : 'aire', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  if (enc === 'aire') { if (cam === 'general' && o.loma) { d_nzPiedrasDelante(R, 175, 7, 911, false); d_nzMata(R, 14, 179, t, 1.3); } return; }
  if (cam === 'general') { d_nzCarrete(R, 144, 171); d_nzPiedrasDelante(R, 176, 9, 912, true); d_nzMata(R, 304, 181, t, 1.5); return; }
  d_nzPiedrasDelante(R, 178, 11, 913, true);
}
// ── E · Núremberg 1561 y Basilea 1566 ──────────────────────────────────────────────────────────────────────────
// nuremberg(R, t, o): o.encuadre:
//   'tejados' (por omisión): NÚREMBERG AL AMANECER DEL 14 DE ABRIL DE 1561. Cámara 'general': LA PLAZA DEL MERCADO:
//     al fondo, el castillo en su peña con la torre redonda y su banderola (con bruma); la fila de casas de entramado
//     (planta baja de arenisca, pisos de yeso con vigas, hastiales con su polea, faldones de teja con buhardillas y
//     chimeneas que echan humo, ventanas con vela que titila); a la derecha, la iglesia de Nuestra Señora (hastial
//     escalonado con pináculos, ventanal gótico, pórtico y el reloj de un solo brazo con sus figurillas); a la izquierda,
//     la fuente gótica con su reja dorada y sus caños; puestos del mercado que se montan con dos vendedores pequeños,
//     palomas que picotean, un charco que refleja el cielo, la luz del sol que entra rasante por encima de la casa baja.
//     El cielo del alba: degradado tramado de violeta a naranja, el lucero, nubes de tres tonos encendidas POR DEBAJO a
//     tres velocidades, grajillas alrededor de la torre del castillo. EL SOL BAJO en (60, 70), r 5.
//     o.batalla 0–1: EN EL CIELO, LA HOJA DE GLASER: tres corros de ESFERAS ROJAS, AZULES Y NEGRAS que giran y se
//     acercan, CUATRO CRUCES, DOS TUBOS LARGOS de los que salen esferas y chispas donde chocan; aparecen poco a poco con
//     el valor; por encima de 0,8 la mitad de las esferas caen con su estela y SUBEN TRES COLUMNAS DE HUMO DETRÁS DE LOS
//     TEJADOS (a 1, el humo entero y media batalla aún en el aire). Va por detrás de las casas.
//     o.halo 0–1: LA EXPLICACIÓN, FÍSICA: un velo de cirroestratos (los cristalitos de hielo), el HALO DE 22° (anillo de
//     radio 38 alrededor del sol, rojizo por dentro, blanco y luego azulado y difuso por fuera, con el cielo de dentro algo
//     más oscuro), LOS DOS PARHELIOS (soles falsos) a la altura del sol justo fuera del anillo (x 20 y x 100), rojos por
//     el lado del sol y con su cola blanca hacia fuera, LA COLUMNA DE LUZ sobre el sol, el arco tangente superior en alas
//     y un trozo del círculo parhélico. La batalla en x 112–270, y 30–94. Suelo 162 (x 36–290 libres; la fuente en x 36–72).
//     Cámara 'cerca': DESDE UNA AZOTEA DE MADERA: delante, el suelo de tablas (suelo 172) con su barandilla por detrás,
//     macetas y una tina; en medio, el mar de tejados con buhardillas y chimeneas; a la derecha, LA TORRE GÓTICA de San
//     Sebaldo de cerca (sillares, reloj de un brazo, campanario octogonal con la campana que se mueve y la aguja de
//     pizarra con su veleta, x 192–262, punta en y 6); grajillas alrededor del campanario; el sol a la izquierda en
//     (62, 70) con el mismo halo (radio 40) y la batalla en x 84–270, y 18–112.
//   'taller': EL TALLER DE GLASER. Cámara 'general': techo de vigas, pared de yeso con entramado, suelo de tablas; LA
//     PRENSA DE HUSILLO de roble a la izquierda (x 14–110, cabezal en y 96, apuntalada al techo; el husillo, la
//     platina, la barra de hierro con su mango, el carro con su tímpano, la manivela), la estantería con planchas,
//     botes y papel, la caja de tipos inclinada (bloques, sin letras), estampas viejas clavadas (un cometa, una ballena, un árbol), la balda con resmas y reloj de arena, dos cuerdas con
//     hojas recién impresas que se mecen, la ventana abierta (x 196–252, y 46–102) con la calle de enfrente
//     y la gente que pasa recortada en el hueco, el haz de luz con motas, la mesa de entintar con las balas de cuero, la
//     puerta trasera entornada (x 270–296) con el delantal y el gorro colgados, el farol del techo que titila, un gato
//     en la estantería que mueve la cola y parpadea, el cubo de mojar el papel, manchas de tinta y virutas.
//     o.hoja 0–1: SALE LA HOJA: el carro sale de debajo de la platina (0–0,4), se levanta el tímpano con el pliego
//     (0,4–0,7) y aparece el grabado de la batalla (0,7–1). o.tira 0–1: la barra gira y la platina baja (el golpe de
//     prensa). Suelo 160 (Glaser junto a la barra, x prensa[0] + 22…30).
//     Cámara 'cerca': LA MESA DE TALLAR: la plancha de madera de peral DE PIE contra la pared sobre la mesa (x 18–92,
//     y 102–148) con la batalla en relieve (al revés, como se talla), gubias, mazo, virutas, las balas de tinta, la vela
//     que titila, la ventana de vidrios redondos con su haz y motas, el estante de gubias, el de botes, la sierra, el
//     delantal y el ovillo colgados, la cuerda con hojas; LA HOJA NUEVA en un atril sobre la mesa (x 124–196, y 84–148;
//     c_hoja1561 a escala 3).
//     o.tallado 0–1 (cuánto relieve hay tallado, de izquierda a derecha, con virutas), o.tinta 0–1 (la plancha se
//     entinta de negro), o.hoja 0–1 (el grabado aparece en la hoja de arriba abajo, como al levantarla de la plancha;
//     0: la hoja en blanco). Suelo 174 a la derecha de la mesa (x 232–300).
//   'basilea': BASILEA EN 1566, de mañana. Cámara 'general': EL RIN desde el muelle: al otro lado, la catedral de
//     arenisca roja en su terraza con el tejado de tejas vidriadas en rombos y sus dos torres con aguja (x 40–152), las
//     casas que bajan al río, el puente de madera sobre pilas de piedra que viene hacia aquí con su capillita y gente
//     pequeña que cruza; el río con los reflejos, el brillo del sol que tiembla, una barca de pesca que deriva y dos
//     cisnes; castaños y hiedra en la terraza; el muelle de piedra con argollas, una barca amarrada, redes tendidas y
//     toneles al borde. El sol en (204, 50). o.bolas 0–1: BOLAS NEGRAS (y algunas rojizas) que
//     cruzan el cielo delante del sol. Suelo 166 (x 20–296).
//     Cámara 'cerca': UNA VENTANA DE BASILEA desde dentro: pared encalada con friso de madera, la ventana abierta en su
//     derrame (x 124–256, y 20–112), con los tejados, las torres de la catedral pequeñas y el cielo con el sol en
//     (214, 50) y las bolas (todo recortado al hueco); una cuerda cruza la ventana con LA HOJA DE BASILEA colgada a
//     secar (c_hoja1561 'basilea') y otra más, que se mecen; el alféizar con una maceta de romero, el haz de luz en el
//     suelo con motas, el humo de una chimenea de fuera, un arcón, el estante de libros cerrados, el platero con tres
//     platos de peltre, un ramo de hierbas, el candil que titila, jarras y el armario alto. Suelo 174 (x 30–124 y 250–300).
// Devuelve { encuadre, camara, suelo, libre, sol, … } (lo que hay en cada vista: ver la geometría de la entrega).
export function nuremberg(R, t, o = {}) {
  const enc = o.encuadre === 'taller' || o.encuadre === 'basilea' ? o.encuadre : 'tejados', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  const f = { tejados: [e_plaza, e_azotea], taller: [e_taller, e_mesaGlaser], basilea: [e_basilea, e_ventanaBasilea] }[enc][cam === 'cerca' ? 1 : 0];
  return { encuadre: enc, camara: cam, ...f(R, t, o) };
}
const V_NUREM = { tejados: { general: { col: ['#f0b088', '#9a3a2a'], geo: { suelo: 162 } }, cerca: { col: ['#f0b088', '#4a2e1e'], geo: { suelo: 180 } } },
  taller: { general: { col: ['#4a2e1e', '#e8d8b0'], geo: { suelo: 160 } }, cerca: { col: ['#7a5232', '#e8d8b0'], geo: { suelo: 176 } } },
  basilea: { general: { col: ['#c8d8e8', '#b86a4a'], geo: { suelo: 166 } }, cerca: { col: ['#c8d8e8', '#4a2e1e'], geo: { suelo: 176 } } } };
// nurembergDelante(R, t, o): lo que va POR DELANTE de los personajes (se llama después de los actores), con el mismo
// o.encuadre y o.camara: 'tejados' general: la esquina de un puesto con su toldo de rayas que ondea y cestas de
// manzanas y coles (x 0–34) y un tonel con su escoba (x 294–320); 'tejados' cerca: la chimenea de ladrillo con su humo
// y una paloma (x 0–26); 'taller' general: balas de papel (x 0–28) y el banco con el cubo (x 292–320); 'taller' cerca:
// un montón de pliegos en la esquina (x 294–320, y 150–180); 'basilea' general: un noray con su cabo y una cesta de
// pescado (x 0–28) y cajas (x 296–320); 'basilea' cerca: el respaldo de una silla (x 0–22, y 128–180). Nunca entre
// x 36 y 288 por encima de y 150.
export function nurembergDelante(R, t, o = {}) {
  const enc = o.encuadre === 'taller' || o.encuadre === 'basilea' ? o.encuadre : 'tejados', cerca = o.camara === 'cerca';
  if (enc === 'tejados') { if (cerca) e_chimeneaDelante(R, t); else e_puestoDelante(R, t); }
  else if (enc === 'taller') { if (cerca) e_pliegosDelante(R, t); else e_tallerDelante(R, t); }
  else { if (cerca) e_sillaDelante(R, t); else e_muelleDelante(R, t); }
}
// ── F · Aurora 1897 ─────────────────────────────────────────────────────────────────────────────────────────────
// aurora(R, t, o): TEXAS Y LAS PRADERAS EN 1897, con el detalle del 11 final (cielos tramados con nubes de tres tonos a
// varias velocidades, tablas con vetas y sombra, tres términos y vida animada). Lo fijo va en búferes (f_fijo) y lo que
// se mueve se pinta encima en cada fotograma. o.encuadre:
//   'pradera' (por omisión): UNA PRADERA DE ESTADOS UNIDOS DE NOCHE, 1897. Cámara 'general': la granja de tablas
//     blancas con su porche (x 18–102; el farol del porche, x 60, y 124, y las ventanas encendidas que tiran su luz al
//     patio), el álamo, el pajar, el granero rojo de tejado holandés (x 198–264), el molinillo de la granja (x 292), la
//     cerca (x 146–320, y 148–156), el trigo que se mece delante y detrás de la cerca, las lomas con un TREN LEJANO
//     (ventanas encendidas y su humo) que cruza el horizonte (y 114), luciérnagas, un búho en el poste de la cerca y un
//     perro sentado junto al porche que levanta el hocico cuando pasa el dirigible; la luna (x 58, y 36) y estrellas.
//     Suelo 164: el patio de tierra x 20–150 (el granjero, x ≈ 120–140); el trigo x 150–320 (y 158–180). Cámara 'cerca':
//     EL PORCHE DE LA GRANJA de cerca: la pared de tablas con la tina colgada, la ventana encendida (x 24–60, y 80–110)
//     y la puerta de mosquitera (x 70–92, y 116–150) con su herradura, el farol colgado junto a la puerta (x 102, y 104)
//     con polillas, una mecedora con un gato que respira, la escoba, la lechera, el cubo, las botas, la baranda (x 96–240,
//     y 134–149) y el poste de la esquina (x 236–243); por encima de la baranda, el campo con su cerca, luciérnagas y el
//     cielo con la luna (x 178, y 34) y el dirigible. Suelo 168 en el suelo del porche (x 100–300 libres). o.dirigible 0–1 (en las dos cámaras): UN
//     DIRIGIBLE de 1897 (un puro de lona con costillas, la barquilla colgada con sus ventanitas, una hélice que gira y
//     dos aletas) cruza de izquierda a derecha, por debajo de la zona de Atom, y su FOCO barre los campos con un haz
//     tramado que aclara lo que toca y deja un charco de luz en el suelo. o.foco [x, y]: a dónde apunta (por omisión
//     barre solo). Sin o.dirigible, no hay dirigible.
//   'pueblo': AURORA, TEXAS. Cámara 'general': la calle de tierra con roderas, huellas y un charco; al fondo, de
//     izquierda a derecha, el almacén de fachada falsa (x 4–60) con barriles y su porche, la oficina del telégrafo
//     (x 64–108) con el poste alto (x 113, arriba y 58) y los cables que cruzan, la herrería abierta (x 118–176) con la
//     fragua que brilla (x 157, y 115), el yunque y el humo, una casa con una ventana tapiada (x 182–222) y EL MOLINO DEL
//     JUEZ (torre de madera de x 227 a 273 al pie, y 140, con su tanque; el eje de las aspas en x 250, y 52, radio 16;
//     las aspas giran) en el patio de estacas de la casa del juez (x 270–320); el carro con su caballo a la puerta del
//     almacén (x 6–80, y 148), gallinas que picotean (x 180–215), un perro que duerme en la acera, vecinos pequeños por la
//     acera de tablas (y 135), ropa tendida que ondea, pájaros en los cables, un remolino de polvo, roderas, huellas y un
//     charco (x 140–178, y 168–174). Suelo 164 (x 40–220 libres, y x 230–300 delante del molino). o.hora 'dia' (por omisión) o 'noche' (cielo de noche, ventanas encendidas, sin
//     gente). o.choque 0–1 (pone la noche): CON BORDE DE LEYENDA (un viñeteado sepia tramado con un marco doble y adornos
//     simétricos en las esquinas, fuera de la barra del año y de la zona de Atom) el dirigible baja desde la izquierda
//     con su foco, choca contra el molino a 0,55 y hay un destello de lejos (un fogonazo blanco que se abre, chispas y
//     piezas que caen), luego el resplandor y la columna de humo; el molino queda con las aspas rotas. Nadie a la vista.
//     Cámara 'cerca': EL MOLINO DE CERCA: la torre de madera con sus tirantes y la escalerilla (patas de x 172 y 228 al
//     pie, y 170; eje en x 200, y 62, rueda de radio 40; la cola hacia la derecha hasta x 276), la varilla de la
//     bomba que sube y baja y el caño que llena el abrevadero (x 214–300, y 146–172) con el agua que se ondula; detrás, la cerca de troncos, el pueblo
//     lejos y el cielo con nubes. o.viento 0–1 (0,5): lo que giran las aspas, el polvo y lo que se mece la hierba. Suelo
//     170 (x 30–170 libres: ahí va el gag del periódico).
//   'cocina': UNA COCINA DE 1897 POR LA MAÑANA. Cámara 'general': la cocina de hierro con niquelados (x 14–74), la
//     fragua de la estufa que brilla, la cafetera humeante, el tubo de la estufa hasta la pared, la leñera, la repisa
//     con tarros y platos, el reloj de péndulo, la ventana de seis cristales con cortinas de cuadros (x 176–246, y 52–108;
//     por ella, el pueblo medio vacío, una planta rodadora y LAS VÍAS DEL TREN LEJOS, y 88, por donde pasa un tren sin
//     parar), el haz de sol que entra al suelo con motas de polvo, el reloj de péndulo (x 262–282, y 50–84), la puerta
//     (x 263–289, y 111–146), la alfombra de trapo, la mesa con mantel de cuadros (x 96–176, tablero y 140, patas hasta
//     y 152; encima el periódico, el pan y dos tazas que humean), dos sillas y un gato que duerme junto a la estufa.
//     Suelo 160 (x 90–250 libres: se está delante de la mesa).
//     Cámara 'cerca': LA MESA de cerca (tablero x 64–320, del borde de atrás y 122 al de delante y 160, el mantel cuelga hasta y 180): la hogaza
//     sobre su tabla con el cuchillo, la mantequera, el azucarero, la taza que humea, la cafetera de porcelana, una mosca
//     que revolotea y EL PERIÓDICO ABIERTO (c_periodico, x 178, y 158, escala 2,8, plano 0,35; o.periodico false para que la escena
//     lo pinte ella, por ejemplo cayendo); detrás, la ventana con el sol de la mañana y la estufa. Suelo 176 en el suelo
//     de la izquierda (x 14–56, junto a la mesa).
//   'redaccion': LA REDACCIÓN DE UN PERIÓDICO DE 1897. Cámara 'general': la pared de ladrillo con la ventana de arco
//     (x 150–190, y 22–96) a la calle, el casillero de cartas (x 6–46), la mesa del redactor (x 50–112, tablero y 140,
//     patas hasta y 152) con montones de cartas, un quinqué y una carta que cae cada poco, el telégrafo que tecletea en
//     su mesita (x 124–150, y 142) con su tira de papel, el quinqué de pared, pliegos tendidos a secar en un cordel, el
//     reloj, la estufa de barriga, la papelera, manchas de tinta y, al fondo a la derecha, LA PRENSA (x 196–296) con su
//     volante que gira, los pliegos que salen y un cajista pequeño que la alimenta. Suelo 160 (x 116–196 libres).
//     Cámara 'cerca': EL ESCRITORIO de cerca (tablero x 60–320, y 124–180): el secante, el tintero con su pluma, el abrecartas, el pincho de notas, el quinqué
//     que parpadea, el manipulador del telégrafo que golpea y EL MONTÓN DE CARTAS QUE CRECE (o.cartas 0–1, por omisión
//     crece con t; cada carta nueva cae y se posa; el montón, en x 160, y 160); detrás, el casillero (x 12–122), la puerta
//     del taller (x 132–184, y 38–124) con la prensa que gira dentro y el cordel con pliegos. Suelo 176 (x 14–54).
// Devuelve { encuadre, camara, suelo, libre, … } con las piezas que la escena necesita: pradera → farol, perro,
// dirigible: [x, y] o null; pueblo → molino: [x, y, r], herreria, telegrafo, carro, abrevadero; cocina → mesa, ventana,
// periodico: [x, y, escala], estufa, taza; redaccion → mesa, telegrafo, prensa, cartas: [x, y].
export function aurora(R, t, o = {}) {
  const enc = F_VISTAS[o.encuadre] ? o.encuadre : 'pradera', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  return { encuadre: enc, camara: cam, ...F_VISTAS[enc](R, t, o, cam) };
}
const V_AURORA = { pradera: { general: { col: ['#0e1428', '#8a9a4a'], geo: { suelo: 164 } }, cerca: { col: ['#0e1428', '#a8845a'], geo: { suelo: 168 } } },
  pueblo: { general: { col: ['#9ac8e8', '#c8a070'], geo: { suelo: 164 } }, cerca: { col: ['#9ac8e8', '#a8845a'], geo: { suelo: 170 } } },
  cocina: { general: { col: ['#a8845a', '#e8e0c8'], geo: { suelo: 160 } }, cerca: { col: ['#e8e0c8', '#a8845a'], geo: { suelo: 176 } } },
  redaccion: { general: { col: ['#6e5236', '#e8e0c8'], geo: { suelo: 160 } }, cerca: { col: ['#e8e0c8', '#6e5236'], geo: { suelo: 176 } } } };
// auroraDelante(R, t, o): lo que va DELANTE de los personajes en Aurora (la escena lo llama después de los actores, con
// las mismas o.encuadre y o.camara): pradera general, las espigas más cercanas del trigo (x 150–320, y 170–180), que se
// mecen; pradera cerca, el cubo de agua y el rollo de cuerda en la esquina del porche (x 288–318, y 160–180); pueblo
// general, un barril y matas en la esquina de abajo a la izquierda (x 0–20, y 158–180) y, de día, matas sueltas al pie
// de la calle; pueblo cerca, la hierba alta del borde de abajo que se mece con o.viento; redacción general, un fardo de
// periódicos atado con cuerda (x 2–34, y 160–180). La cocina no lleva nada delante.
export function auroraDelante(R, t, o = {}) {
  const enc = o.encuadre ?? 'pradera', cam = o.camara === 'cerca' ? 'cerca' : 'general', { rect, pset, linea, disco } = R;
  if (enc === 'pradera' && cam === 'general') {
    for (let k = 0; k < 70; k++) { const x0 = 150 + Math.round(h(k, 1, 640) * 172), y = 176 + Math.round(h(k, 2, 640) * 5), al = 9 + Math.round(h(k, 3, 640) * 5), m = Math.sin(t * 1.8 - x0 * 0.04) * (1.4 + Math.sin(t * 0.5) * 0.6), xt = Math.round(x0 + m * 1.6);
      if (x0 < 158) continue; linea(x0, y, xt, y - al, hex('#2e2c22')); for (let j = 0; j < 3; j++) { pset(xt + (j % 2), y - al - j, hex('#6a6040')); pset(xt - 1 + (j % 2), y - al - j + 1, hex('#4a4432')); } }
  } else if (enc === 'pradera') {
    { const bx = 292; rect(bx, 166, bx + 12, 179, hex('#3a3a44')); rect(bx + 1, 166, bx + 3, 179, hex('#5a5a68')); rect(bx - 1, 166, bx + 13, 167, hex('#6a6a78')); linea(bx, 165, bx + 6, 158, hex('#4a4a58')); linea(bx + 12, 165, bx + 6, 158, hex('#4a4a58')); for (let i = 0; i < 9; i++) pset(bx + 2 + i, 168 + (i % 2), hex('#5a7a9a')); }
    for (let a = 0; a < 40; a++) { const an = a / 40 * Math.PI * 2; for (const r of [4, 6, 8]) pset(Math.round(310 + Math.cos(an) * r), Math.round(176 + Math.sin(an) * r * 0.45), r === 8 ? hex('#5a4a30') : hex('#7a6a48')); }
  } else if (enc === 'pueblo' && cam === 'general') {
    const noche = o.choque != null || o.hora === 'noche', os = (c) => (noche ? f_mezcla(c, F.fondoN, 0.64) : c);
    rect(2, 160, 16, 179, os(hex('#8a5a34'))); rect(3, 160, 6, 179, os(hex('#a8784a'))); for (const y of [164, 172]) rect(1, y, 17, y + 1, os(F.hierro)); rect(2, 160, 16, 160, os(hex('#5e3a22')));
    for (let k = 0; k < 8; k++) { const x = 18 + k * 3, m = Math.round(Math.sin(t * 2 + k) * 0.8); linea(x, 179, x + m - 1, 171 + (k % 3), os(F.hierbaS)); }
  } else if (enc === 'pueblo') {
    const vi = o.viento ?? 0.5;
    for (let k = 0; k < 60; k++) { const x0 = Math.round(h(k, 4, 641) * 324) - 2, al = 7 + Math.round(h(k, 5, 641) * 8), m = Math.sin(t * (1.5 + vi * 2) - x0 * 0.05) * (1 + vi * 2.5), xt = Math.round(x0 + m * al / 6);
      if (x0 > 200 && x0 < 304) continue; linea(x0, 180, xt, 180 - al, k % 2 ? F.hierbaD : F.hierbaS); pset(xt, 180 - al, F.hierbaL); }
  } else if (enc === 'redaccion' && cam === 'general') {
    for (let k = 0; k < 4; k++) { const y = 176 - k * 5; rect(2, y - 4, 34, y, k % 2 ? F.papel : F.papelS); rect(2, y, 34, y, F.tintaS); for (let i = 4; i < 32; i += 5) pset(2 + i, y - 2, F.tintaS); }
    linea(18, 156, 18, 179, hex('#8a6a3a')); linea(2, 166, 34, 166, hex('#8a6a3a')); pset(17, 155, hex('#8a6a3a')); pset(19, 155, hex('#8a6a3a'));
  }
}
// ── G · El cielo de la guerra ───────────────────────────────────────────────────────────────────────────────────
// guerra(R, t, o): EL CIELO DE LA GUERRA (1944–1946). Devuelve { encuadre, camara, suelo, libre, … } (ver abajo).
// o.encuadre:
//   'cabina' (por omisión): EL CAZA NOCTURNO SOBRE EL RIN, finales de 1944, de noche.
//     Cámara 'general': LA CABINA POR DENTRO, en corte de perfil (el avión vuela hacia la derecha): el techo y el
//     mamparo de atrás verde oliva con remaches, la radio de esferas y la botella de oxígeno a la izquierda; la gran
//     cristalera con su armazón (montantes en x 50–53, 118–120, 186–188, 262–265 y el travesaño de y 76) y, por ella, el
//     cielo tramado con estrellas, la Vía Láctea, la luna (x 236, y 44) y nubes de tres tonos a tres velocidades, el ala
//     con el motor (escape que chisporrotea y hélice borrosa) abajo a la izquierda y el valle del Rin que pasa debajo
//     (campos, el río con el reflejo de la luna, jirones de niebla); la consola del radar del operador con su barrido
//     verde (x 128–158, la pantalla en x 143, y 136); el panel del piloto (x 222–300, y 100–156) con ocho relojes de
//     esfera verde (agujas que tiemblan, sin números), pilotos que parpadean y el colimador; los respaldos blindados de
//     los dos asientos. LOS DOS TRIPULANTES SE PONEN DE PIE EN SUELO 170 MIRANDO A LA DERECHA: el operador de radar en
//     x 110 y el piloto en x 190; guerraDelante pinta la pared de delante (y 160–180) y el volante, y así se ven
//     sentados (asoman cabeza, hombros y pecho). o.luces 0–1: TRES BOLAS DE LUZ NARANJA que aparecen una tras otra por
//     la cristalera de la izquierda (x 70–180, y 40–100) y siguen al avión en fila, cabeceando; tiñen de naranja los
//     montantes. Devuelve también luces: [[x, y, r], …] (dónde va cada bola en ese instante), asientos, panel, radar.
//     Cámara 'cerca': DESDE FUERA, EL AVIÓN DE PERFIL (un bimotor negro de doble viga, x 58–268, y 62–112, que cabecea):
//     la góndola con las dos cúpulas encendidas en verde y dos cabecitas, la torreta, el morro del radar, el motor con
//     la hélice que gira y el escape, la viga y la deriva; detrás, la luna (x 64, y 46), nubes rápidas y jirones que
//     pasan por delante; abajo, el Rin y la niebla. o.luces: las tres bolas detrás de la cola (x 12–56, y ≈ 86), que lo
//     siguen y le tiñen la deriva. Sin chibis (suelo 180).
//   'lago': UN LAGO SUECO DE NOCHE, verano de 1946.
//     Cámara 'general': el cielo claro del norte (añil arriba, rosado en el horizonte de y 118), estrellas, la luna
//     menguante (x 70, y 38), cirros de tres tonos a tres velocidades y un murciélago; la otra orilla con colinas y
//     pinos; a la derecha, sobre una punta de granito, LA CASITA ROJA de esquinas blancas (x 214–250, y 84–116) con la
//     ventana encendida (x 220–230, y 102–110), la chimenea que humea, un abedul y un banderín que ondea; el agua (y
//     118–180) con el reflejo ondulante de todo, un colimbo que nada con su estela y anillos de peces; EL MUELLE de
//     tablas (x 0–206, tablero y 150–162, los pies en 162) con un farol en su poste (x 196–205, y 120–132) rodeado de
//     polillas, y una barca amarrada que cabecea (x 212–248). o.cohete 0–1: UNA ESTELA DE LUZ que cruza el cielo de x 20,
//     y 50 a x 196, y 82 (hasta 0,8) y luego se deshace en chispas como un meteoro, con su reflejo en el agua.
//     Devuelve cohete: [x, y] (la cabeza) cuando la hay.
//     Cámara 'cerca': EL MUELLE DE CERCA: las tablas en perspectiva con clavos y vetas, LA BARANDA (barandal y = 134–137,
//     postes en x 14, 84, 154, 224, 294) con LA LIBRETA abierta (x 140–160, y 129–134, con el dibujo de la estela) y
//     LOS PRISMÁTICOS (x 186–204, y 128–134) encima; un farol colgado del poste de x 224, un teléfono de campaña en el
//     suelo (x 266–290) y un cubo; detrás, el lago con una isla de pinos, la casita lejana y la otra orilla. Suelo 172
//     (x 40–250). o.cohete: la estela de x 24, y 34 a x 236, y 72, y su reflejo.
export function guerra(R, t, o = {}) {
  const enc = o.encuadre === 'lago' ? 'lago' : 'cabina', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  if (enc === 'cabina') return cam === 'general' ? g_cabina(R, t, o) : g_cazaFuera(R, t, o);
  return cam === 'general' ? g_lago(R, t, o) : g_muelle(R, t, o);
}
const V_GUERRA = { cabina: { general: { col: ['#0e1428', '#4a5232'], geo: { suelo: 170, libre: [90, 230] } }, cerca: { col: ['#0e1428', '#1a2a44'], geo: { suelo: 180 } } },
  lago: { general: { col: ['#2a3a5a', '#1a2a44'], geo: { suelo: 162 } }, cerca: { col: ['#2a3a5a', '#7a5232'], geo: { suelo: 172 } } } };
// guerraDelante(R, t, o): lo que va por delante de los personajes, con las mismas opciones que guerra. Cabina 'general':
// la pared de la cabina de este lado (y 160–180, con su borde, remaches, el bolsillo del mapa y la linterna) y el
// volante del piloto (x 207–220, y 148–180): con ella los dos tripulantes quedan sentados. Lago 'general': los juncos
// de la esquina derecha (x 262–320, y 140–180) y una roca con líquenes abajo a la izquierda (x 0–34). Lago 'cerca': el
// noray con su cabo abajo a la izquierda (x 0–30, y 156–180). Cabina 'cerca': nada.
export function guerraDelante(R, t, o = {}) {
  const enc = o.encuadre === 'lago' ? 'lago' : 'cabina', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  if (enc === 'cabina' && cam === 'general') g_paredCabina(R, t);
  else if (enc === 'lago' && cam === 'general') g_juncos(R, t);
  else if (enc === 'lago') g_noray(R, t);
}
// ── El hilo visual, los objetos y los gags ──────────────────────────────────────────────────────────────────────
// c_maqueta(R, x, y, t, o): LA MAQUETA QUE CUELGA de un hilo sobre la mesa del estudio, el hilo visual del episodio.
// x, y: el punto del techo del que cuelga (una armella de latón); el hilo baja o.largo px (por omisión 14·escala) y la
// maqueta se balancea despacio como un péndulo (o.balanceo, por omisión 1; 0 la deja quieta), girando con el hilo.
// o.forma (cinco formas que se leen a 16 px, de madera y latón pintados, con luz desde arriba a la izquierda y su
// contorno oscuro):
//   'esfera' (por omisión): la esfera roja de 1561, con su franja de latón y un aro inclinado que gira alrededor;
//   'dirigible': el zepelín plateado con las costuras, la franja roja, los timones de cola, la barquilla con ventanitas
//     encendidas y la hélice que gira (o.dir 1 la proa a la derecha, −1 a la izquierda);
//   'cohete': el cohete blanco de punta roja, con su ojo de buey, la franja, las aletas y una llama de celofán que
//     tiembla;
//   'platillo': el platillo de metal con la cúpula de cristal, las lucecitas del borde que corren en ronda y el resplandor
//     de debajo que late;
//   'arbol': el arbolito maya del cierre: el árbol del mundo de jade en cruz, con las cabezas de serpiente en los brazos,
//     cuentas colgando, hojas que se mecen, el pájaro (quetzal verde de pecho rojo, la cola larga al viento) en la copa
//     y su peana de madera.
// o.cambio 0–1: el cambio de o.forma a o.forma2: la maqueta gira de canto (se estrecha hasta la mitad y se abre ya con la
// otra forma), se blanquea y salta un DESTELLO (una estrella de cuatro rayos, chispas en corona y un fogonazo) que
// culmina en 0,5; el hilo da un tirón. o.escala (1 = unos 18 px de alto con la armella; 2 en la cámara 'mesa').
// o.sombra (y de la superficie de debajo, p. ej. el tablero 134 del estudio): la sombra blanda de la maqueta en la mesa.
// Devuelve { x, y } (donde el hilo coge la maqueta), centro [x, y] y bajo (la y de su parte de abajo).
export function c_maqueta(R, x, y, t, o = {}) {
  const s = o.escala ?? 1, L = o.largo ?? 14 * s, cb = Math.max(0, Math.min(1, o.cambio ?? 0));
  const forma = cb < 0.5 || !o.forma2 ? (o.forma ?? 'esfera') : o.forma2;
  // el péndulo: dos senos lentos y el tirón del cambio
  const a = ((Math.sin(t * 1.1) * 0.07 + Math.sin(t * 0.37 + 1) * 0.03) * (o.balanceo ?? 1)) + Math.sin(Math.PI * cb) * 0.1 * Math.sin(t * 9);
  const ax = x + L * Math.sin(a), ay = y + L * Math.cos(a);
  // la armella del techo y el hilo (claro, con un pixel de sombra cada tres para que no se pierda en la pared)
  R.disco(x, y, Math.max(1, s), H_LATON[1]); R.pset(x - 1, y - 1, H_LATON[3]);
  for (let i = 0; i <= L; i++) { const px = Math.round(x + (ax - x) * i / L), py = Math.round(y + (ay - y) * i / L); R.pset(px, py, i % 3 === 0 ? hex('#a89c88') : hex('#ece4d2')); }
  // la sombra en la mesa
  if (o.sombra != null) h_sombra(R, ax + 3 * s, o.sombra, 8 * s, 1.6 * s, 0.3);
  // el giro de canto del cambio, y el blanqueo
  const k = o.forma2 ? Math.max(0.08, Math.abs(Math.cos(Math.PI * cb))) : 1, luz = o.forma2 ? Math.pow(Math.sin(Math.PI * cb), 2) * 0.75 : 0;
  const fn = H_FORMAS[forma] ?? H_FORMAS.esfera;
  h_spr(R, ax, ay, s, -a, [-12, -0.5, 12, 21], (u, v, X, Y) => fn(u, v, X, Y, t, o), { k, blanco: luz });
  if (o.forma2 && cb > 0.05 && cb < 0.95) h_destello(R, ax, ay + 8 * s, 16 * s, cb, t);
  return { x: ax, y: ay, centro: [ax, ay + 8 * s], bajo: ay + 17 * s };
}
// c_losa(R, x, y, t, o): LA LOSA DE PAKAL, dibujada de verdad (fiel a la iconografía, simplificada al pixel) como un
// relieve de caliza con luz y sombra (cada figura en resalte, con su canto de luz arriba a la izquierda, su sombra abajo
// a la derecha y sus incisiones): abajo, LAS FAUCES abiertas del inframundo (una U con dientes, ojos y los dos hocicos
// que se enroscan hacia arriba); sobre ellas, PAKAL reclinado, vestido de joven dios del maíz (el tocado de hojas hacia
// atrás, una mano alzada, la rodilla levantada); detrás de él sube EL ÁRBOL DEL MUNDO en cruz, con anillos y un espejo en
// el tronco, la serpiente bicéfala sobre los brazos (con sus dos cabezas de fauces abiertas en las puntas) y cuentas de
// jade colgando; en la copa, EL AVE SAGRADA con su cresta, su pico y la cola larga; volutas y cuentas en los huecos; y
// el marco, con cartuchos de glifos redondeados rellenos de puntos, aros, barras y volutas (nunca una forma de letra).
// Grano de la piedra, poros, el bisel del canto y la ranura del marco. x, y: el centro. Opciones:
//   o.ancho (px a lo ancho de la losa derecha; por omisión 60; el alto es 1,7 veces el ancho).
//   o.lado (true: girada 90° en el sentido del reloj, como la miró von Däniken: el ave queda a la derecha, la punta del
//     «cohete»; las fauces a la izquierda, sus «llamas»; Pakal, sentado e inclinado hacia delante con la mano en los
//     «mandos»).
//   o.sueno 0–1: LA LECTURA DE COHETE con borde de sueño: las fauces arden (llamas animadas) y por detrás salen lenguas
//     de fuego más allá del canto; el árbol y el ave se vuelven fuselaje y morro de metal azulado con remaches, el tocado
//     un casco; un halo azul tramado que ondula alrededor de la losa y destellos de sueño.
//   o.real 0–1: LA LECTURA VERDADERA se ilumina: el árbol y la serpiente en jade, el ave en verde quetzal con el pecho
//     rojo, las fauces en el estuco rojo original; late despacio.
//   o.persp (1 = de frente; menos: aplastada en vertical, vista desde arriba en perspectiva), o.fuga (0–0,5: cuánto se
//     estrecha el canto de arriba, el lejano), o.grosor (px del canto delantero visto; por omisión 0).
//   o.tallado 0–1 (por omisión 1): la parte de abajo está tallada hasta esa fracción; la de arriba es piedra en bruto con
//     marcas de cincel y el dibujo esbozado con almagre rojo (para el taller del escultor). Devuelve la V del frente.
//   o.ambiente 0–1 (por omisión 1: luz plena) y o.foco [x, y, r] (el haz de una linterna sobre la piedra): con poca luz
//     la losa queda en penumbra y solo se lee bajo el haz. o.oscuro 0–1: la apaga más (lejos, de noche).
// Devuelve { caja: [x0, y0, x1, y1], frente: V del tallado, M } (M(U, V) → [x, y]: el punto de la losa en pantalla, con
// U 0–100 a lo ancho y V 0–170 de arriba abajo de la losa derecha; las escenas lo usan para poner la mano o el cincel).
export function c_losa(R, x, y, t, o = {}) {
  const w = o.ancho ?? 60, s = w / 100, lado = !!o.lado, pz = o.persp ?? 1, fu = o.fuga ?? 0;
  const sue = Math.max(0, Math.min(1, o.sueno ?? 0)), rea = Math.max(0, Math.min(1, o.real ?? 0)), tal = Math.max(0, Math.min(1, o.tallado ?? 1));
  const amb = o.ambiente ?? 1, foco = o.foco ?? null, osc = o.oscuro ?? 0, corte = 170 * (1 - tal);
  const k85 = 85 * s * pz;
  const M = (U, V) => { let du = (U - 50) * s; const dv = (V - 85) * s * pz; du *= 1 + fu * (dv / k85); return lado ? [x - dv, y + du] : [x + du, y + dv]; };
  const Mi = (X, Y) => { let du, dv; if (lado) { dv = x - X; du = Y - y; } else { du = X - x; dv = Y - y; } return [du / (1 + fu * (dv / k85)) / s + 50, dv / (s * pz) + 85]; };
  // la luz: el ambiente y el haz de la linterna (con su borde suave)
  const lum = (X, Y) => { let l = amb; if (foco) { const d = Math.hypot(X - foco[0], (Y - foco[1]) * 1.15) / foco[2]; if (d < 1) l += (1 - d) ** 1.4 * 1.05; } return Math.min(1.3, l) * (1 - osc * 0.7); };
  const LZ = c_losaLZ, pulso = 0.86 + 0.14 * Math.sin(t * 3), gr = Math.min(1, 0.35 + s * 0.6);   // gr: el grano, más fino cuanto más pequeña
  // el color de un punto de piedra con su nivel (0–9), el grano y los tintes del sueño y de la lectura verdadera
  const piedra = (X, Y, niv, l) => {
    const g = ((h(X, Y, 581) - 0.5) * 0.7 + (h(X >> 2, Y >> 2, 582) - 0.5) * 0.7) * gr - (h(X, Y, 583) < 0.03 * gr ? 1.4 : 0);
    return c_pqTono(LZ, (niv + g) * lum(X, Y), X, Y);
  };
  const tinte = (c, X, Y, l, niv) => {
    if (sue > 0) {
      if (l === 'fauces') { const f = Math.sin(t * 9 + X * 0.45 + Y * 0.3) + (h(X >> 1, (Y >> 1) + Math.floor(t * 10), 584) - 0.5) * 1.6 + niv * 0.25 - 1; c = c_pqMez(c, c_pqTono(c_losaFL, 1.6 + f, X, Y), sue * 0.85); }
      else if (l === 'arbol' || l === 'ave' || l === 'casco') { const m = c_pqTono(c_losaMT, niv * 0.42 - 0.4 + (h(X, Y, 585) - 0.5) * 0.4, X, Y); c = c_pqMez(c, ((X * 3 + Y * 5) % 9 === 0 && niv > 6) ? c_losaMT[0] : m, sue * (l === 'ave' ? 0.6 : 0.75)); }
    }
    if (rea > 0) {
      const a = rea * 0.82 * pulso, v = niv * 0.45 - 0.9;
      if (l === 'arbol') c = c_pqMez(c, c_pqTono(c_losaJA, v, X, Y), a);
      else if (l === 'ave') c = c_pqMez(c, c_pqTono(c_losaQU, v, X, Y), a);
      else if (l === 'pecho') c = c_pqMez(c, c_pqTono(c_losaER, v + 0.6, X, Y), a);
      else if (l === 'fauces') c = c_pqMez(c, c_pqTono(c_losaER, v, X, Y), a);
    }
    return c;
  };
  // la caja en pantalla (con margen para el halo y las llamas del sueño)
  const esq = [M(0, 0), M(100, 0), M(0, 170), M(100, 170)], mg = 2 + (sue > 0 ? 6 + 44 * s * pz * sue : 0) + (o.grosor ?? 0);
  const x0 = Math.max(0, Math.floor(Math.min(...esq.map((p) => p[0])) - mg)), x1 = Math.min(319, Math.ceil(Math.max(...esq.map((p) => p[0])) + mg));
  const y0 = Math.max(0, Math.floor(Math.min(...esq.map((p) => p[1])) - mg)), y1 = Math.min(179, Math.ceil(Math.max(...esq.map((p) => p[1])) + mg));
  // el canto delantero (cuando se ve desde arriba)
  if (o.grosor) { const [a, b] = [M(0, 170), M(100, 170)], g = o.grosor; R.poligono([[a[0], a[1]], [b[0], b[1]], [b[0], b[1] + g], [a[0], a[1] + g]], (X, Y) => piedra(X, Y, (Y - a[1]) < 1 ? 6.4 : 3.6 - (Y - a[1]) / g, 0)); }
  // ── el fondo de la losa, píxel a píxel: el campo rebajado, el marco, la ranura, el bisel y la piedra en bruto
  const B = R.buf;
  for (let Y = y0; Y <= y1; Y++) for (let X = x0; X <= x1; X++) {
    const [U, V] = Mi(X + 0.5, Y + 0.5);
    if (U >= 0 && U <= 100 && V >= 0 && V <= 170) {
      let niv;
      if (U < 1.3 || V < 1.3) niv = 7.6; else if (U > 98.7 || V > 168.7) niv = 3.2;
      else if (V < corte) { niv = 6.3 + (h(X >> 2, Y >> 2, 586) - 0.5) * 0.7 + (Math.sin((U * 0.7 + V) * 1.3) > 0.93 ? -0.7 : 0); }
      else if (Math.abs(U - 9) < 0.8 || Math.abs(U - 91) < 0.8 || (Math.abs(V - 9) < 0.8 && U > 9 && U < 91) || (Math.abs(V - 161) < 0.8 && U > 9 && U < 91)) niv = 3.0;
      else if (U < 9 || U > 91 || V < 9 || V > 161) niv = 5.9; else niv = 4.9 + ((Math.floor(U * 0.9) + Math.floor(V * 0.9)) % 7 === 0 ? -0.5 : 0);
      if (V >= corte && V < corte + 3 && corte > 0) niv -= 1.2;   // el frente del tallado, con su escalón
      B[Y * 320 + X] = piedra(X, Y, niv, 0);
    } else if (sue > 0) {
      // fuera de la losa: las llamas que salen por detrás de las fauces y el halo azul del sueño
      const L = 44 * sue * (0.55 + 0.45 * Math.abs(Math.sin(U * 0.23 + t * 7))) * Math.max(0, 1 - Math.abs(U - 50) / 30);
      if (V > 170 && V < 170 + L && U > 18 && U < 82) { const q = (V - 170) / L + (h(X, Y + Math.floor(t * 20), 587) - 0.5) * 0.3; B[Y * 320 + X] = c_pqTono(c_losaFL, 3.4 - q * 3.4, X, Y); continue; }
      const d = Math.max(-U, U - 100, -V, V - 170) * s, ond = 3.5 * sue + Math.sin(t * 4 + (U + V) * 0.15) * 1.2;
      if (d < ond && c_pqU(X + Math.floor(t * 4), Y) < (1 - d / ond) * 0.9 * sue) B[Y * 320 + X] = c_pqMez(B[Y * 320 + X], d < ond * 0.4 ? c_losaSU[2] : d < ond * 0.7 ? c_losaSU[1] : c_losaSU[0], 0.85);
    }
  }
  // ── las figuras en resalte: el canto de luz, la sombra y el cuerpo; lo de arriba del frente, solo esbozado
  const F = c_losaFormas(), d1 = Math.max(1, Math.round(s * 0.9));
  const NIVL = { pakal: 7.3, casco: 7.3, glifo: 6.5, adorno: 6.3 };
  for (const f of F.formas) { if (f.v < corte) continue; const pm = f.p.map(([U, V]) => M(U, V)), nb = NIVL[f.l] ?? 6.8;
    for (const [ox, oy, nivF] of [[-1, -1, () => 8.7], [d1, d1, () => 2.4], [0, 0, (X, Y) => nb + (h(X >> 1, Y >> 1, 588) - 0.5) * 0.6]])
      R.poligono(pm.map(([a, b]) => [a + ox, b + oy]), (X, Y) => { const n = nivF(X, Y); return tinte(piedra(X, Y, n, f.l), X, Y, f.l, n); }); }
  // el esbozo de almagre de lo que falta por tallar
  if (corte > 0) for (const f of F.formas) if (f.v < corte) { const n = f.p.length; for (let i = 0; i < n; i += 2) { const [a, b] = M(...f.p[i]), [c, d] = M(...f.p[(i + 2) % n]); R.linea(a, b, c, d, (X, Y) => c_pqMez(c_losaER[2], LZ[2], Math.max(0, 1 - lum(X, Y)) * 0.8)); } }
  // las incisiones: anillos del tronco, ojos, plumas, los puntos y barras de los glifos
  const inc = (X, Y) => tinte(c_pqTono(LZ, 2.2 * lum(X, Y), X, Y), X, Y, '', 2.2);
  for (const [a, b, c, d] of F.lineas) { if ((b + d) / 2 < corte) continue; const p = M(a, b), q = M(c, d); R.linea(p[0], p[1], q[0], q[1], inc); }
  const rp = Math.max(0.5, 0.75 * s);
  for (const [U, V] of F.puntos) { if (V < corte) continue; const p = M(U, V); if (rp < 0.8) R.pset(Math.floor(p[0]), Math.floor(p[1]), inc(p[0] | 0, p[1] | 0)); else R.disco(p[0], p[1], rp, inc); }
  // los destellos del sueño alrededor
  if (sue > 0.2) for (let k = 0; k < 7; k++) { const a = h(k, 1, 589) * 6.28, r = (60 + h(k, 2, 589) * 30), [px, py] = M(50 + Math.cos(a) * r * 0.75, 85 + Math.sin(a) * r * 1.1), b = Math.sin(t * 3 + k * 2.3);
    if (b > 0.3 && px > 2 && px < 317 && py > 2 && py < 177 && !(px > 272 && py < 48)) { const c = b > 0.8 ? c_losaSU[2] : c_losaSU[1]; R.pset(px, py, c); R.pset(px - 1, py, c_losaSU[0]); R.pset(px + 1, py, c_losaSU[0]); R.pset(px, py - 1, c_losaSU[0]); R.pset(px, py + 1, c_losaSU[0]); } }
  return { caja: [x0, y0, x1, y1], frente: corte, M };
}
// c_hoja1561(R, x, y, t, o): LA HOJA DE GLASER: un pliego de papel de trapo (x, y: el centro de abajo; 20 × 14 px por
// unidad de o.escala) con un renglón de cabecera en trazos, el grabado en su recuadro (e_grabado: la batalla del cielo
// con esferas, cruces, tubos, la lanza y el sol sobre el pueblo, iluminado a mano) y bloques de trazos debajo (nunca
// letras); el papel con manchas, bordes de barba (desde escala 2) y su sombra. o.ciudad 'basilea' (la de las bolas
// negras delante del sol). o.escala. o.revela 0–1 (el grabado aparece de arriba abajo, como al levantar el pliego de la
// plancha; 1 por omisión). o.colgada (sin sombra en la mesa, con un pliegue de la cuerda arriba)
export function c_hoja1561(R, x, y, t, o = {}) {
  const s = o.escala ?? 1, W = Math.max(8, Math.round(20 * s)), H = Math.max(6, Math.round(14 * s)), x0 = Math.round(x - W / 2), y0 = Math.round(y - H), rev = o.revela ?? 1, P = E_R.pap, ciudad = o.ciudad === 'basilea' ? 'basilea' : 'nuremberg';
  if (!o.colgada) { R.rect(x0 + 1, y0 + H, x0 + W, y0 + H, hex('#3a2a22')); R.rect(x0 + W, y0 + 1, x0 + W, y0 + H, hex('#3a2a22')); }
  const m = Math.max(1, Math.round(W * 0.06)), cab = s >= 1.5 ? Math.max(2, Math.round(H * 0.08)) : 0, iy0 = y0 + m + cab, iy1 = y0 + Math.round(H * 0.7), ix0 = x0 + m, ix1 = x0 + W - 1 - m, iw = ix1 - ix0 - 1, ih = iy1 - iy0 - 1, rs = Math.max(2, Math.round(s * 1.1));
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const X = x0 + i, Y = y0 + j, borde = i === 0 || j === 0 || i === W - 1 || j === H - 1;
    if (borde && s >= 2 && h(i, j, 504) < 0.3) continue;
    let c = e_tono(P, 3.3 + (h(i >> 1, j >> 1, 505) - 0.5) * 0.5 - (borde ? 0.9 : 0) - (h(i >> 2, j >> 2, 506) < 0.05 ? 1 : 0) - (o.colgada && j < 2 ? 0.8 : 0), X, Y);
    if (X >= ix0 && X <= ix1 && Y >= iy0 && Y <= iy1) {
      if (X === ix0 || X === ix1 || Y === iy0 || Y === iy1) c = E_G.k;
      else if ((Y - iy0) / (iy1 - iy0) <= rev) { const g = e_grabado((X - ix0 - 0.5) / iw, (Y - iy0 - 0.5) / ih, ciudad, iw, ih); if (g !== null) c = g === E_G.k ? g : u_mezcla(g, c, 0.12 + h(X, Y, 507) * 0.18); }
    } else if (cab && Y >= y0 + m && Y < y0 + m + cab - 1 && Math.abs(X - (x0 + W / 2)) < W * 0.3) { if (h(Math.floor(X / 3), 1, 508) > 0.25) c = E_G.k; }
    else if (Y > iy1 + 1 && Y < y0 + H - m && (Y - iy1 - 2) % rs === 0 && X >= ix0 && X <= ix1 - (Y + rs >= y0 + H - m ? W * 0.4 : 0)) { const seg = Math.floor((X - ix0 + Math.floor(h(Y, 2, 509) * 5)) / 4); if (h(seg, Y, 510) > 0.22 && (X - ix0 + seg) % 4 !== 3) c = s >= 2 ? hex('#3a3034') : hex('#6a5e58'); }
    R.pset(X, Y, c);
  }
}
// c_libro(R, x, y, t, o): EL LIBRO de von Däniken, sin letras. x: el centro; y: donde apoya (su borde de abajo). o.vista:
//   'tapa' (por omisión): de pie, de cara: tapa dura azul noche de tela (con su grano), la bisagra del lomo, un marco
//     de latón, y en el centro el emblema dorado: una nave (platillo) que echa un rayo de luz sobre una pirámide; a la
//     derecha, el canto de las hojas. Un brillo cruza la tapa cada cuatro segundos. 12 × 16 px a escala 1.
//   'abierto' (o.abierto true): abierto de cara, como quien lo enseña (o sobre la mesa con o.mesa: en perspectiva, más
//     bajo y más estrecho al fondo). Dos dibujos a tinta, con BORDE DE SUEÑO (un viñeteado azul eléctrico con motas que
//     flotan): a la izquierda, la nave con su rayo y dos astronautas que bajan flotando; a la derecha, una pirámide
//     escalonada y tres personas antiguas de rodillas con los brazos en alto. o.hoja 0–1: una hoja que pasa de derecha a
//     izquierda. 30 × 20 px a escala 1.
//   'lomo': de pie en una estantería, el lomo dorado: azul noche con dos bandas de latón, la navecita y el brillo.
//     4 × 16 px a escala 1.
//   'pila': una pila de o.n libros (por omisión 4) tumbados, de canto, un poco descuadrados, con la tapa del de arriba
//     a la vista (el escaparate). 16 px de ancho y 3 por libro a escala 1.
// o.escala; o.sombra false quita la sombra que deja en la superficie. Devuelve la caja que ocupa [x0, y0, x1, y1].
export function c_libro(R, x, y, t, o = {}) {
  const s = o.escala ?? 1, vista = o.abierto ? 'abierto' : (o.vista ?? 'tapa');
  const brillo = ((t * 0.25) % 1) * 40 - 12;   // la banda de brillo que cruza la tapa
  if (vista === 'abierto') return h_libroAbierto(R, x, y, t, o, s);
  if (vista === 'lomo') {
    if (o.sombra !== false) h_sombra(R, x + 1 * s, y, 3 * s, 0.9 * s, 0.25);
    h_spr(R, x, y, s, 0, [-2, -16, 2, 0], (u, v, X, Y) => {
      if (u < -2 || u >= 2 || v < -16 || v >= 0) return 0;
      let c = hl(H_AZUL, 0.75 - (u + 2) / 4 * 0.6 + (h(X, Y, 5) - 0.5) * 0.2, X, Y);
      if ((v > -15 && v < -14) || (v > -2.2 && v < -1.2) || (v > -13.4 && v < -13)) c = hl(H_LATON, 0.8 - (u + 2) * 0.15, X, Y);
      if (Math.abs(v + 8) < 0.5 && Math.abs(u) < 1.4) c = H_LATON[3];
      if (Math.abs(v + 8.9) < 0.5 && Math.abs(u) < 0.6) c = H_LATON[4];
      if (Math.abs(u * 2 + v * 0.5 - brillo * 0.5) < 0.9) c = u_mezcla(c, 0xffffffff, 0.35);
      return c;
    });
    return [x - 2 * s, y - 16 * s, x + 2 * s, y];
  }
  if (vista === 'pila') {
    const n = o.n ?? 4, tonos = [H_AZUL, hr('#2a1424', '#3e1c34', '#5a2a4a', '#7a3a62', '#9a5280'), H_AZUL, hr('#141e1a', '#1e2e26', '#2a4436', '#3a5a48', '#527a62')];
    if (o.sombra !== false) h_sombra(R, x + 2 * s, y, 10 * s, 1.2 * s, 0.28);
    for (let i = 0; i < n; i++) {
      const dx = ((i * 37) % 5 - 2) * 0.6 * s, by = y - i * 3 * s, P = i % 2 ? tonos[(i >> 1) % 4] : H_AZUL;
      h_spr(R, x + dx, by, s, 0, [-8, -3, 8.6, 0], (u, v, X, Y) => {
        if (v < -3 || v >= 0) return 0;
        if (u >= 7.2 && u < 8.6) return Math.floor(v * 1.6) % 2 ? H_PAPEL[3] : H_PAPEL[1];   // el canto de las hojas
        if (u < -8 || u >= 7.2) return 0;
        if (Math.abs(u + 5) < 0.5 || Math.abs(u - 4.6) < 0.5) return hl(H_LATON, 0.7 + v * 0.1, X, Y);
        if (Math.abs(u + 0.3) < 1.3 && Math.abs(v + 1.5) < 0.6) return H_LATON[3];
        return hl(P, 0.8 + v * 0.18 + (h(X, Y, 6) - 0.5) * 0.2, X, Y);
      });
    }
    // la tapa del de arriba, vista desde un poco más alto: el canto superior y la navecita
    const ty = y - n * 3 * s, dx = (((n - 1) * 37) % 5 - 2) * 0.6 * s;
    h_spr(R, x + dx, ty, s, 0, [-8, -2, 7.2, 0], (u, v, X, Y) => {
      if (v < -2 || v >= 0 || u < -8 + (v + 2) * 0.5 || u >= 7.2) return 0;
      if (Math.abs(u - 0.2) < 2.2 && Math.abs(v + 1) < 0.5) return H_LATON[3];
      return hl(H_AZUL, 0.9 + (h(X, Y, 8) - 0.5) * 0.25, X, Y);
    }, { borde: false });
    return [x - 8 * s, ty - 2 * s, x + 9 * s, y];
  }
  // 'tapa'
  if (o.sombra !== false) h_sombra(R, x + 2 * s, y, 8 * s, 1.2 * s, 0.28);
  h_spr(R, x, y, s, 0, [-6, -16, 8.2, 0], (u, v, X, Y) => {
    if (v >= 0 || v < -16) return 0;
    if (u >= 6) { if (u < 7.6 && v > -15.6 && v < -0.3) return Math.floor(-v * 1.5) % 2 ? H_PAPEL[3] : H_PAPEL[1]; if (u < 8.2 && v > -15.2) return H_AZUL[1]; return 0; }
    if (u < -6) return 0;
    let c;
    const tex = (h(X, Y, 4) - 0.5) * 0.18 + ((X + Y * 2) % 3 === 0 ? -0.05 : 0);
    const enMarco = u > -3.9 && u < 4.4 && v > -14.7 && v < -1.4, marco = enMarco && !(u > -3.3 && u < 3.8 && v > -14.1 && v < -2);
    if (u < -4.4 && u > -5.2) c = H_AZUL[0];                                             // la bisagra del lomo
    else if (marco) c = hl(H_LATON, 0.75 - (v + 14) * 0.03, X, Y);
    else if (Math.hypot(u - 0.2, v + 12) < 1.4 && v < -11.6) c = hl(H_LATON, 0.95, X, Y);   // la cúpula de la nave
    else if (Math.abs(u - 0.2) < 3.3 - Math.abs(v + 11.3) * 2.2 && Math.abs(v + 11.3) < 0.75) c = hl(H_LATON, 0.65 - (u - 0.2) * 0.08, X, Y);
    else if (v > -10.4 && v < -3.3 && Math.abs(u - 0.2) < 0.5 + (v + 10.4) * 0.3) c = (X + Y) & 1 ? hex('#f8e2a0') : hex('#b89448');   // el rayo
    else if (v > -5.6 && v <= -2.6 && Math.abs(u - 0.2) < (v + 5.6) * 0.95) c = hl(H_LATON, 0.4 + (u < 0.2 ? 0.3 : 0), X, Y);   // la pirámide
    else c = hl(H_AZUL, 0.62 - (u + 6) * 0.025 + tex, X, Y);
    if (Math.abs(u + v * 0.6 - brillo) < 1.1) c = u_mezcla(c, 0xffffffff, 0.3);
    return c;
  });
  return [x - 6 * s, y - 16 * s, x + 8 * s, y];
}
export function c_periodico(R, x, y, t, o = {}) {
  const vu = Math.max(0, Math.min(1, o.vuela ?? 0)), s = (o.escala ?? 1) * (1 - vu * 0.25), W = F_PAG_W * s, H = F_PAG_H * s, paso = 2;
  const pl = vu > 0 ? 0 : (o.plano ?? 0), pasoP = Math.max(2, Math.round(2 / (1 - pl * 0.62))), giro = (o.giro ?? 0) + vu * 4.2 + (vu > 0 ? Math.sin(t * 7) * 0.25 * vu : 0), aplasta = 1 - pl * 0.62, onda = vu > 0 ? 0.12 + vu * 0.2 : 0;
  const cx = x + vu * vu * 190 + vu * 40, cy = y - H * aplasta / 2 - vu * 95 + Math.sin(vu * 6) * 8, ca = Math.cos(giro), sa = Math.sin(giro);
  // las rayas del viento detrás de la hoja que vuela
  if (vu > 0.02) for (let k = 0; k < 4; k++) { const yy = Math.round(cy - 8 + k * 6 + Math.sin(t * 3 + k) * 2), L = 18 + k * 6, xx = Math.round(cx - W * 0.7 - 6 - k * 5); R.linea(xx - L, yy, xx, yy, (px, py) => ((px > 272 && py < 48) || (px + k) % 3 === 0 ? null : hex('#e8eef4'))); }
  // la sombra sobre la mesa (tramada, abajo a la derecha)
  if (pl > 0) for (let j = 0; j <= Math.round(H * aplasta); j++) { const fy = 1 - j / (H * aplasta), w = W / 2 * (1 - pl * 0.22 * (1 - fy)); for (let i = -Math.round(w); i <= Math.round(w); i++) { const px = Math.round(x + i + 2), py = Math.round(y - j + 2); if (f_umbral(px, py) < 0.5) R.pset(px, py, f_mezcla(R.pget(px, py), F.k, 0.3)); } }
  const RR = Math.ceil(Math.hypot(W, H) / 2) + 2;
  for (let py = Math.floor(cy - RR); py <= Math.ceil(cy + RR); py++) for (let px = Math.floor(cx - RR); px <= Math.ceil(cx + RR); px++) {
    if (px < 0 || px > 319 || py < 0 || py > 179) continue;
    const dx = px - cx, dy = py - cy; let lx = dx * ca + dy * sa, ly = -dx * sa + dy * ca;
    ly = ly / aplasta; const fy = (ly + H / 2) / H; lx = lx / (1 - pl * 0.22 * (1 - fy)); if (onda) ly += Math.sin(lx / Math.max(1, s) * 0.5 + t * 12) * s * onda * 2;
    const c = f_pagina(lx + W / 2, (ly + H / 2) * (pl > 0 ? 1 : 1), W, H, pasoP); if (c == null) continue;
    let cc = c; if (onda && Math.sin(lx / Math.max(1, s) * 0.5 + t * 12) > 0.5) cc = f_mezcla(c, F.k, 0.12); if (c === F.papel && h(Math.floor(lx), Math.floor(ly), 644) < 0.012) cc = f_mezcla(c, F.ocre, 0.3);
    R.pset(px, py, cc);
  }
}
// c_gagAA(R, x, y, t, o): LOS OBJETOS DE LOS GAGS, con su luz, su contorno y su vida. o.escala en todos (1 = el tamaño
// de un objeto de mesa junto a un chibi; 2 en los insertos). o.tipo:
//   'maquina': UNA MÁQUINA DE ESCRIBIR de los sesenta, verde menta, de tres cuartos (x, y: el centro de su base, que
//     apoya en la mesa; 20 × 17 px con la hoja): teclado de teclas redondas, la cesta de tipos, el rodillo negro con sus
//     pomos, la palanca de retorno cromada, la campanilla de latón y la hoja con renglones de trazos. o.teclea true: se
//     hunden teclas y el carro corre a la izquierda. o.carro 0–1 (el gag 1): hasta 0,2 suena la campanilla (tiembla y
//     echa ondas); de 0,2 a 1 el carro (rodillo, pomos y hoja) sale disparado hacia o.dir (−1 izquierda por omisión),
//     girando por el aire con rayas de velocidad, y recorre ~70 px en parábola. Devuelve carro: [x, y].
//   'ruedas': UN JUGUETE DE RUEDA DENTRO DE RUEDA de latón (el gag 2; x, y: donde toca el suelo; 15 px): dos aros
//     cruzados que giran cada uno sobre su eje, con «ojos» (puntos claros) en las llantas y el buje; lo de detrás de
//     cada aro, más oscuro y tapado. o.rueda 0–1: rueda en todas direcciones a la vez (gira rápido, da saltitos y
//     tiembla de un lado a otro, ±6 px); sin o.rueda, gira despacio. o.choque 0–1: el golpe contra la pared (se aplasta
//     y salta una estrella). Devuelve centro: [x, y].
//   'linterna': UNA LINTERNA de metal (el gag 3; x, y: su centro; 12 × 5 px): mango estriado, botón rojo, cabeza
//     ensanchada y el cristal; el haz es un cono de luz cálida que aclara lo que hay debajo, con motas de polvo que
//     flotan. o.dir: ángulo en radianes o 'der' (por omisión) / 'izq'; o.largo (px del haz; 60·escala); o.parpadeo 0–1
//     (el haz tartamudea y se apaga a ratos hasta quedar fijo en 1); o.encendida false la apaga. Devuelve lente: [x, y].
//   'escoba': UNA ESCOBA de paja (el gag 4; x, y: donde la paja toca el suelo): mango de madera de 22 px que sube hacia
//     o.dir (−1 izquierda por omisión), dos atados de cordel y la paja con sus briznas; barre de lado a lado
//     (o.barre 0 la deja quieta) levantando polvo. o.raya (px): la raya barrida que deja detrás, tierra clara entre
//     piedras oscuras apartadas; o.espiral 0–1: desde la escoba la raya sigue en espiral alrededor de o.centro [x, y]
//     (por omisión 14 px por delante), donde estarán los pies. Devuelve punta: [x, y] (el extremo del mango).
//   'gafas': UNAS GAFAS DE SOL de los cincuenta (el gag 5; x, y: el puente; 13 × 5 px); o.modelo 0 de pasta negra,
//     1 redondas de alambre dorado, 2 de ojo de gato rojas; cristales verde oscuro con el reflejo del cielo y un brillo
//     que pasa. o.soles true: en cada cristal se reflejan tres soles que titilan.
//   'reloj': UN RELOJ DE PULSERA (el gag 7; x, y: el centro de la esfera; 14 × 6 px): correa de cuero con pespunte,
//     caja dorada, esfera crema con las agujas que se mueven y la corona; un destello que gira. o.reflejo [x, y]: la
//     bolita de luz naranja que lanza el cristal, con su halo, temblando, y un rayo tenue de puntos desde el reloj.
//   'cristal': UN CRISTALITO DE HIELO hexagonal (x, y: su centro; 7 px) con sus facetas y destellos; o.halo 0–1: la luz
//     que lo atraviesa (o.luz [x, y], de dónde viene, con su rayo) se abre en un halo de 22°: un anillo con el canto
//     rojo por dentro y azul por fuera, de radio o.radio (22·escala) alrededor de o.centro (el cristal), y dos soles
//     falsos a los lados, con su cola de color.
export function c_gagAA(R, x, y, t, o = {}) {
  const s = o.escala ?? 1, tipo = o.tipo ?? 'maquina';
  return (H_GAG[tipo] ?? H_GAG.maquina)(R, x, y, t, o, s);
}
// mezcla de dos colores (0 → a, 1 → b), umbral de Bayer 4 × 4, rampa tramada, tramo suave y ruido de valor
const b_mez = (a, b, u) => { if (u <= 0) return a; if (u >= 1) return b; const r = (a & 255) + ((b & 255) - (a & 255)) * u, g = ((a >> 8) & 255) + (((b >> 8) & 255) - ((a >> 8) & 255)) * u, bl = ((a >> 16) & 255) + (((b >> 16) & 255) - ((a >> 16) & 255)) * u; return (0xff000000 | (Math.round(bl) << 16) | (Math.round(g) << 8) | Math.round(r)) >>> 0; };

const B_BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

const b_bay = (x, y) => (B_BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16;

const b_rampa = (Q, v, x, y) => { const i = Math.floor(v), f = v - i; return Q[Math.max(0, Math.min(Q.length - 1, f > b_bay(x, y) ? i + 1 : i))]; };

const b_tramo = (v, a, b) => Math.max(0, Math.min(1, (v - a) / (b - a)));

const b_suave = (u) => u * u * (3 - 2 * u);

function b_ruido(x, y, k = 0) {
  const xi = Math.floor(x), yi = Math.floor(y), fx = b_suave(x - xi), fy = b_suave(y - yi);
  const a = h(xi, yi, k), b = h(xi + 1, yi, k), c = h(xi, yi + 1, k), d = h(xi + 1, yi + 1, k);
  return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
}

const b_P = (...l) => l.map(hex);

const B_VACIO = 0x01020304;

// los fondos fijos: se pintan una vez en un búfer (con lo que queda vacío marcado) y se reutilizan
const b_capas = new Map();

function b_capa(R, clave, dibuja) {
  let b = b_capas.get(clave);
  if (!b) { b = R.nuevo(); b.fill(B_VACIO); const prev = R.usar(b); dibuja(); R.usar(prev); b_capas.set(clave, b); }
  return b;
}

// vuelca la capa fija sobre la pantalla entre las filas y0 e y1, saltando lo vacío; con tinte (k 0–1 hacia el color c,
// más fuerte cerca de [tx, ty]) para la luz de la visión
function b_volcar(R, b, y0, y1, tin) {
  const B = R.buf;
  for (let y = y0; y <= y1; y++) { const f = y * 320;
    for (let x = 0; x < 320; x++) { const c = b[f + x]; if (c === B_VACIO) continue;
      if (tin) { const k = tin.k * Math.max(0.25, 1 - Math.hypot(x - tin.x, (y - tin.y) * 1.3) / tin.r); B[f + x] = k > 0.02 ? b_mez(c, tin.c, k) : c; } else B[f + x] = c; } }
}

// relleno de polígono tramado por opacidad (a 0–1): lo que aparece de la visión se materializa a trama, no de golpe
function b_poli(R, pts, col, a = 1) {
  if (a <= 0) return;
  let y0 = Infinity, y1 = -Infinity; for (const [, y] of pts) { y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  for (let y = Math.max(0, Math.ceil(y0)); y <= Math.min(179, Math.floor(y1)); y++) {
    const xs = [];
    for (let i = 0; i < pts.length; i++) { const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % pts.length]; if ((ay <= y + 0.5 && by > y + 0.5) || (by <= y + 0.5 && ay > y + 0.5)) xs.push(ax + (y + 0.5 - ay) / (by - ay) * (bx - ax)); }
    xs.sort((p, q) => p - q);
    for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) if (a >= 1 || a > b_bay(x, y)) R.pset(x, y, typeof col === 'function' ? col(x, y) : col);
  }
}

// sombra tramada (elipse) que oscurece lo que hay debajo
function b_sombra(R, cx, cy, rx, ry, f = 0.7) {
  for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) { const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2; if (d <= 1 && (d < 0.55 || b_bay(x, y) > 0.4)) R.pset(x, y, b_mez(R.pget(x, y), hex('#1a1008'), 1 - f)); }
}

// el degradado tramado del cielo (rampa P de arriba abajo hasta y hor), teñido de ámbar alrededor de la visión
function b_cieloQ(R, hor, Pc, vis) {
  const B = R.buf, n = Pc.length - 1, ambar = hex('#ffb050'), oscuro = hex('#5a4a6a');
  for (let y = 0; y < hor; y++) { const f = y * 320, u = Math.pow(y / hor, 1.25) * n;
    for (let x = 0; x < 320; x++) { let c = b_rampa(Pc, u + (h(x >> 3, y >> 2, 61) - 0.5) * 0.35, x, y);
      if (vis) { const d = Math.hypot(x - vis.x, (y - vis.y) * 1.4), g = Math.max(0, 1 - d / vis.r); c = b_mez(c, oscuro, vis.k * 0.3 * (1 - g)); if (g > 0) c = b_mez(c, ambar, vis.k * g * g * 0.85); }
      B[f + x] = c; } }
}

// el sol con su halo tramado
function b_sol(R, x, y, r, t) {
  const L = b_P('#fff8d8', '#ffeaa0', '#ffd878');
  for (let j = -r * 2.4; j <= r * 2.4; j++) for (let i = -r * 2.4; i <= r * 2.4; i++) { const d = Math.hypot(i, j), xx = Math.round(x + i), yy = Math.round(y + j);
    if (d <= r) R.pset(xx, yy, d < r - 2 ? L[0] : L[1]);
    else { const g = 1 - (d - r) / (r * 1.4); if (g > 0 && g * 0.8 + Math.sin(t * 2) * 0.04 > b_bay(xx, yy)) R.pset(xx, yy, b_mez(R.pget(xx, yy), L[2], 0.35 + g * 0.3)); } }
}

// una nube de tres tonos: pompas alrededor de una base plana; la luz viene de arriba a la derecha
function b_nube(R, cx, cy, w, sem, T3) {
  const n = 5 + Math.floor(h(sem, 1, 62) * 3), pom = [];
  for (let i = 0; i < n; i++) { const u = i / (n - 1) - 0.5, r = w * (0.2 + 0.12 * (1 - Math.abs(u) * 2)) * (0.8 + h(sem, i, 63) * 0.4); pom.push([cx + u * w * 0.82, cy - r * 0.45 - h(sem, i, 64) * w * 0.05, r]); }
  const base = cy + w * 0.1, x0 = Math.floor(cx - w * 0.75), x1 = Math.ceil(cx + w * 0.75), y0 = Math.floor(cy - w * 0.55);
  for (let y = y0; y <= base; y++) for (let x = x0; x <= x1; x++) {
    let m = 0, luz = -1; for (const [px, py, r] of pom) { const d = Math.hypot(x - px, (y - py) * 1.1) / r; if (d < 1) { m = Math.max(m, 1 - d); luz = Math.max(luz, ((px - x) * -0.5 + (py - y)) / r); } }
    if (m <= 0) continue; if (m < 0.12 && m / 0.12 < b_bay(x, y)) continue;
    const abajo = (y - (base - w * 0.12)) / (w * 0.12);
    const k = abajo > 0.2 ? 2 : luz > 0.35 + (h(x, y, 65) - 0.5) * 0.3 ? 0 : luz < -0.15 || abajo > -0.4 + b_bay(x, y) * 0.5 ? 2 - (luz > -0.4 ? 1 : 0) : 1;
    R.pset(x, y, T3[k]);
  }
}

// las tres capas de nubes, a tres velocidades
function b_nubesQ(R, t, capas, T3) { for (const [x0, y, w, v, sem] of capas) b_nube(R, (((x0 + t * v) % 440) + 440) % 440 - 60, y, w, sem, T3); }

// aves: garcetas blancas que cruzan aleteando y golondrinas que pican sobre el agua
function b_garcetas(R, t, y, n, v, cada) {
  for (let k = 0; k < n; k++) { const x = Math.round(340 - (((t + k * 0.7) * v + k * 9) % (cada * v + 40))), yy = Math.round(y + k * 3 + Math.sin(t * 1.3 + k) * 2), a = Math.sin(t * 7 + k * 2) > 0;
    if (x < -10 || x > 330) continue;
    R.pset(x, yy, hex('#f4f0e8')); R.pset(x + 1, yy, hex('#f4f0e8')); R.pset(x + 2, yy, hex('#d8d4cc')); R.pset(x - 1, yy, hex('#e8b838')); R.pset(x + 3, yy + 1, hex('#2a2420'));
    if (a) { R.pset(x, yy - 1, hex('#ffffff')); R.pset(x + 1, yy - 2, hex('#ffffff')); R.pset(x - 1, yy - 2, hex('#e8e4dc')); } else { R.pset(x, yy + 1, hex('#d8d4cc')); R.pset(x + 1, yy + 2, hex('#c8c4bc')); } }
}

function b_golondrinas(R, t, y0, y1, n) {
  for (let k = 0; k < n; k++) { const u = ((t * 0.18 + k * 0.37) % 1), x = Math.round(-20 + u * 360 + Math.sin(t * 2 + k) * 6), y = Math.round(y0 + (y1 - y0) * (0.5 + 0.5 * Math.sin(u * 9 + k))), a = Math.sin(t * 12 + k) > 0;
    R.pset(x, y, hex('#1a2030')); R.pset(x + 1, y, hex('#1a2030')); R.pset(x - 1, y + (a ? -1 : 1), hex('#2a3040')); R.pset(x + 2, y + (a ? -1 : 1), hex('#2a3040')); R.pset(x - 1, y + 1, hex('#c86a4a')); }
}

// el zigurat lejano, brumoso, de cinco pisos con su rampa
function b_zigurat(R, cx, yb, s, c) {
  for (let k = 0; k < 5; k++) { const w = (22 - k * 4) * s, y1 = yb - k * 5 * s, y0 = y1 - 5 * s + 1;
    R.rect(Math.round(cx - w), Math.round(y0), Math.round(cx + w), Math.round(y1), c[1]); R.rect(Math.round(cx - w), Math.round(y0), Math.round(cx + w), Math.round(y0), c[2]);
    R.rect(Math.round(cx + w - 2 * s), Math.round(y0), Math.round(cx + w), Math.round(y1), c[0]);
    for (let x = Math.round(cx - w) + 2; x < cx + w - 2; x += 3) R.pset(x, Math.round(y1 - 1), c[0]); }
  R.linea(Math.round(cx), yb, Math.round(cx), Math.round(yb - 22 * s), c[2]); R.linea(Math.round(cx + 1), yb, Math.round(cx + 1), Math.round(yb - 22 * s), c[0]);
  R.rect(Math.round(cx - 3 * s), Math.round(yb - 28 * s), Math.round(cx + 3 * s), Math.round(yb - 25 * s), c[1]);
}

// una casa de adobe de los desterrados: revoque con manchas y desconchones que enseñan el ladrillo, el lado en sombra,
// la azotea con su pretil, las vigas que asoman, la puerta de madera, un ventanuco con celosía y lo que hay arriba
function b_casa(R, x0, yb, w, al, sem, o = {}) {
  const { rect, pset, linea } = R, x1 = x0 + w, y0 = yb - al, lado = o.lado ?? Math.max(3, Math.round(w * 0.16));
  const Ad = b_P('#9a7448', '#b88c5c', '#c8a070', '#d8b484', '#e8c89c'), lad = b_P('#7a5634', '#8a6440', '#9a7448');
  // el lado en sombra (la luz viene de la derecha: el lado es el izquierdo)
  for (let y = y0 + 2; y <= yb; y++) for (let x = x0 - lado; x < x0; x++) { if (y < y0 + 2 + (x0 - x) * 0.5) continue; pset(x, y, lad[(h(x >> 1, y >> 1, sem) * 3) | 0]); }
  for (let y = y0; y <= yb; y++) for (let x = x0; x <= x1; x++) {
    const n = h(x >> 1, y >> 1, sem + 1) * 0.6 + h(x, y, sem + 2) * 0.4, luz = (x - x0) / w;
    let c = b_rampa(Ad, 1.2 + luz * 1.4 + (n - 0.5) * 1.6 - (y > yb - 3 ? 1 : 0), x, y);
    const ds = b_ruido(x * 0.18, y * 0.25, sem + 3); if (ds > 0.78) { const fila = (y + 40) % 4, col = (x + (((y + 40) >> 2) & 1) * 3) % 6; c = fila === 0 || col === 0 ? Ad[0] : h(x >> 1, y >> 2, sem + 4) > 0.5 ? hex('#a86a40') : hex('#b87a4a'); }   // el ladrillo que asoma
    else if (ds > 0.74) c = Ad[0];
    pset(x, y, c);
  }
  rect(x0 - 1, y0 - 2, x1 + 1, y0 - 1, Ad[4]); rect(x0 - 1, y0, x1 + 1, y0, Ad[1]); rect(x0 - lado, y0 + 1, x0 - 1, y0 + 1, lad[2]);   // el pretil
  for (let x = x0 + 3; x < x1 - 1; x += 5) { pset(x, y0 + 2, hex('#4a3020')); pset(x + 1, y0 + 2, hex('#6a4a2a')); pset(x, y0 + 3, b_mez(Ad[1], hex('#000000'), 0.2)); }   // las vigas
  if (o.puerta !== false) { const px = x0 + Math.round(w * (o.px ?? 0.3)), pw = Math.max(4, Math.round(w * 0.18)), ph = Math.min(al - 5, 11);
    rect(px - 1, yb - ph - 1, px + pw + 1, yb - ph, hex('#5a3a20')); rect(px, yb - ph + 1, px + pw, yb, hex('#2a1810'));
    for (let y = yb - ph + 1; y <= yb; y++) { pset(px + pw - 1, y, hex('#6a4426')); if (y % 3 === 0) pset(px + pw, y, hex('#4a3020')); }   // la hoja entornada
    rect(px - 1, yb, px + pw + 1, yb, Ad[0]); }
  if (o.ventana !== false && w > 22) { const vx = x0 + Math.round(w * 0.68), vy = y0 + 5; rect(vx, vy, vx + 4, vy + 4, hex('#2a1810')); for (let i = 0; i <= 4; i += 2) { linea(vx + i, vy, vx + i, vy + 4, hex('#7a5430')); } rect(vx - 1, vy + 5, vx + 5, vy + 5, Ad[4]); }
  if (o.escalera) { const ex = x0 + Math.round(w * o.escalera); linea(ex, yb, ex + 4, y0 - 3, hex('#6a4a2a')); linea(ex + 3, yb, ex + 7, y0 - 3, hex('#6a4a2a')); for (let y = yb - 2; y > y0; y -= 3) { const u = (yb - y) / (yb - y0 + 3); linea(Math.round(ex + u * 4), y, Math.round(ex + 3 + u * 4), y, hex('#8a6a3a')); } }
  if (o.estera) { const sx = x0 + Math.round(w * o.estera); for (let i = 0; i < 9; i++) pset(sx + i, y0 - 3, i % 2 ? hex('#c8b070') : hex('#a89050')); for (let i = 0; i < 9; i++) pset(sx + i, y0 - 4, i % 2 ? hex('#a89050') : hex('#d8c080')); }
  if (o.tinaja) { const tx = x0 + Math.round(w * o.tinaja); R.disco(tx, y0 - 5, 2.6, hex('#a85a3a')); pset(tx - 1, y0 - 6, hex('#d88a5a')); rect(tx - 1, y0 - 8, tx + 1, y0 - 8, hex('#7a3a2a')); }
}

// una palmera datilera: el tronco escamado que se curva, la copa de hojas con sus foliolos y los racimos de dátiles;
// todo se mece con t y se dobla con el viento w (hacia la derecha)
function b_palmera(R, x, yb, al, t, w, sem, s = 1) {
  const { pset, linea } = R, inc = (h(sem, 1, 71) - 0.5) * 0.5, sway = Math.sin(t * 1.1 + sem) * (0.6 + w * 1.4) + w * 3;
  const Tr = b_P('#5a3c22', '#7a5530', '#946a3c', '#ac824c');
  let xt = x, yt = yb - al;
  for (let j = 0; j <= al; j++) { const u = j / al, cx = x + inc * al * u * u + sway * u * u * u, y = yb - j, ww = Math.max(1, Math.round((2.4 - u * 0.9) * s));
    for (let i = -ww; i <= ww; i++) { const esc = ((j + (i + 8) * 2) % 4 === 0) || ((j + 1) % 4 === 0 && (i & 1)); pset(Math.round(cx + i), y, i === ww ? Tr[0] : esc ? Tr[0] : i <= -ww + 1 ? Tr[1] : i > 0 ? Tr[2] : Tr[3]); }
    if (j === al) { xt = Math.round(cx); yt = y; } }
  // los racimos de dátiles bajo la copa
  for (let k = -1; k <= 1; k += 2) for (let i = 0; i < 6; i++) { const dx = xt + k * (2 + (i % 3)) + Math.round(sway * 0.1), dy = yt + 2 + (i >> 1) + Math.round(Math.sin(t * 1.4 + i) * 0.4); pset(dx, dy, i % 2 ? hex('#e8902a') : hex('#c8601a')); }
  const Ho = b_P('#2e4a1e', '#40642a', '#557e34', '#6e9a42', '#8ab454');
  const n = 11;
  for (let f = 0; f < n; f++) { const a0 = -Math.PI + (f / (n - 1)) * Math.PI + (h(sem, f, 72) - 0.5) * 0.25, a = a0 + Math.sin(t * 1.6 + f * 0.9 + sem) * 0.06 * (1 + w * 2) + w * 0.25 * Math.cos(a0),
    L = (12 + h(sem, f, 73) * 5) * s * (Math.abs(Math.cos(a0)) > 0.5 ? 1.1 : 0.8), caida = 0.9 + Math.abs(Math.cos(a0)) * 0.5;
    let px = xt, py = yt;
    for (let i = 1; i <= L; i++) { const u = i / L, nx = xt + Math.cos(a) * i, ny = yt + Math.sin(a) * i * 0.75 + caida * u * u * L * 0.55;
      const fol = Math.round((1 - u * 0.6) * 2.4 * s), tono = Math.sin(a0) < -0.6 ? 4 : Math.cos(a0) > 0 ? 3 : 2;
      linea(Math.round(px), Math.round(py), Math.round(nx), Math.round(ny), Ho[Math.max(0, tono - 2)]);
      if (i % 2 === 0) for (let q = 1; q <= fol; q++) { pset(Math.round(nx), Math.round(ny) + q, Ho[Math.max(0, tono - 1 - (q > 1 ? 1 : 0))]); pset(Math.round(nx - Math.sin(a) * q * 0.6), Math.round(ny) - q + 1, Ho[Math.min(4, tono)]); }
      px = nx; py = ny; } }
  R.disco(xt, yt + 1, 1.6 * s, Ho[0]);
}

// una mata de juncos con eneas: cada tallo es una curva que se mece; d (0–1) es cuánto los dobla el viento
function b_juncos(R, x0, yb, n, al, t, d, sem, s = 1) {
  const C3 = b_P('#5a6a2a', '#7a8a3a', '#9aaa4a', '#c0c870'), en = hex('#6a3e22'), enL = hex('#8a5432');
  for (let k = 0; k < n; k++) { const bx = x0 + (h(sem, k, 74) - 0.5) * n * 2.6 * s, L = al * (0.55 + h(sem, k, 75) * 0.5) * s, fase = h(sem, k, 76) * 6,
    flex = Math.sin(t * (1.6 + d * 2.5) + fase) * (1.2 + d * 3) * s + d * 10 * s, col = C3[(k % 3)];
    let px = bx, py = yb;
    for (let i = 1; i <= L; i++) { const u = i / L, nx = bx + flex * u * u, ny = yb - i * (1 - 0.25 * d * u * u);
      R.pset(Math.round(nx), Math.round(ny), u > 0.75 && k % 4 === 0 ? C3[3] : col); if (s > 1.2 && i < L * 0.6) R.pset(Math.round(nx) + 1, Math.round(ny), C3[0]);
      if (k % 3 === 0 && u > 0.6 && u < 0.78) { R.pset(Math.round(nx) - 1, Math.round(ny), en); R.pset(Math.round(nx) + 1, Math.round(ny), enL); if (s > 1.2) { R.pset(Math.round(nx) - 2, Math.round(ny), en); R.pset(Math.round(nx) + 2, Math.round(ny), en); } }
      px = nx; py = ny; }
    if (k % 2 === 1) { const hx = bx + (h(sem, k, 77) - 0.5) * 6, L2 = L * 0.5; for (let i = 1; i < L2; i++) { const u = i / L2; R.pset(Math.round(hx + (flex * 0.7 + (k % 4 === 1 ? -4 : 4) * s) * u * u), Math.round(yb - i), C3[(k + 1) % 3]); } } }
}

// gente pequeña de fondo (8–9 px): cabeza con su tocado, túnica y piernas; pose 'anda', 'quieto' o 'brazo' (el brazo
// en alto, d −1/1 hacia dónde mira)
function b_figura(R, x, yb, t, ropa, pose = 'quieto', d = 1, tocado = '#e8dcc0') {
  const { pset, rect } = R, piel = hex('#a8704a'), p = pose === 'anda' ? Math.floor(t * 5) % 2 : 0;
  pset(x - 1 + p, yb, hex('#3a2418')); pset(x + 1 - p, yb, hex('#3a2418'));
  rect(x - 1, yb - 5, x + 1, yb - 1, hex(ropa)); pset(x - 2, yb - 1, hex(ropa)); pset(x + 2, yb - 1, hex(ropa)); pset(x + (d > 0 ? -1 : 1), yb - 4, b_mez(hex(ropa), hex('#000000'), 0.3));
  pset(x, yb - 6, piel); pset(x + d, yb - 6, piel); pset(x - d, yb - 7, hex(tocado)); pset(x, yb - 7, hex(tocado)); pset(x + d, yb - 7, hex(tocado)); pset(x - d, yb - 6, hex(tocado));
  if (pose === 'brazo') { const a = Math.sin(t * 6) > 0; pset(x + d * 2, yb - 5, piel); pset(x + d * 2, yb - 6 - (a ? 1 : 0), piel); }
}

// una cabra que pasta: el cuerpo pardo con manchas, la cabeza que sube y baja, el rabo que se mueve
function b_cabra(R, x, yb, t, d, sem) {
  const { pset, rect } = R, c = hex(sem % 2 ? '#e8dcc8' : '#5a4230'), cS = hex(sem % 2 ? '#b8a890' : '#3a2a1e'), baja = Math.sin(t * 0.9 + sem * 2) > -0.2;
  b_sombra(R, x, yb + 1, 6, 1.2, 0.75);
  for (const lx of [-3, -2, 2, 3]) pset(x + lx, yb, hex('#2a2018')), pset(x + lx, yb - 1, cS);
  rect(x - 4, yb - 5, x + 4, yb - 2, c); rect(x - 4, yb - 2, x + 4, yb - 2, cS); pset(x - 2 * d, yb - 4, cS); pset(x + 1, yb - 3, cS);
  const hx = x + d * 5, hy = baja ? yb - 2 : yb - 6; rect(Math.min(hx, hx + d), hy, Math.max(hx, hx + d), hy + 2, c); pset(hx + d * 2, hy + 1, c); pset(hx, hy - 1, hex('#8a7a60')); pset(hx - d, hy - 2, hex('#8a7a60')); pset(hx + d * 2, hy + 2, cS);
  if (baja) pset(hx + d * 2, hy + 3, hex('#7a9a3a'));
  pset(x - d * 5, yb - 5 - (Math.sin(t * 6 + sem) > 0 ? 1 : 0), c);
}

// la nube de fuego del norte, los cuatro seres de luz, las ruedas con ojos y, encima, la bóveda, el trono de zafiro,
// la figura de luz y el arco iris. Sin caras: todo es luz y forma. (cx, cy) el centro, s la escala.
function b_vision(R, t, v, tr, cx, cy, s) {
  const out = { ruedas: [], trono: [Math.round(cx), Math.round(cy - 34 * s)] };
  if (v <= 0 && tr <= 0) return out;
  const { pset, linea } = R;
  const a = b_suave(b_tramo(v, 0, 0.4));
  const fuera = (x, y) => (x >= 276 && y <= 46) || (x >= 18 && x <= 172 && y <= 16);   // la zona de Atom y la barra del año
  // la nube: un nubarrón de tormenta violáceo, con el borde encendido por dentro, que llega desde arriba a la izquierda
  // y crece; dentro, el fuego que se repliega sobre sí mismo, en espiral lenta, y el ámbar blanco en el corazón
  const F = b_P('#3a2a44', '#5a3a52', '#8a4a4a', '#c8602a', '#f08a2a', '#ffb44a', '#ffd878', '#fff0b8', '#fffbe8');
  const ccx = lerp(cx - 170 * s, cx, a), ccy = lerp(cy - 70 * s, cy - 6 * s, a), rx = 58 * s * (0.35 + 0.65 * a), ry = 36 * s * (0.35 + 0.65 * a);
  // los rayos de luz que salen del centro (detrás de la nube), que giran despacio
  if (a > 0.3) { const k0 = (a - 0.3) / 0.7;
    for (let y = Math.max(0, Math.floor(ccy - ry * 2.1)); y <= Math.min(179, ccy + ry * 1.6); y++) for (let x = Math.max(0, Math.floor(ccx - rx * 1.7)); x <= Math.min(319, ccx + rx * 1.7); x++) {
      if (fuera(x, y)) continue; const dx = (x - ccx) / rx, dy = (y - ccy) / ry, d = Math.hypot(dx, dy); if (d < 0.9 || d > 1.7) continue;
      const r = Math.cos(Math.atan2(dy, dx) * 9 + t * 0.25); if (r < 0.75) continue;
      if ((r - 0.75) * 4 * (1.7 - d) * k0 > b_bay(x, y) + 0.1) pset(x, y, b_mez(R.pget(x, y), hex('#fff0c0'), 0.45)); } }
  if (v > 0) for (let y = Math.max(0, Math.floor(ccy - ry * 1.3)); y <= Math.min(179, ccy + ry * 1.3); y++) for (let x = Math.max(0, Math.floor(ccx - rx * 1.3)); x <= Math.min(319, ccx + rx * 1.3); x++) {
    if (fuera(x, y)) continue;
    const dx = (x - ccx) / rx, dy = (y - ccy) / ry, d = Math.sqrt(dx * dx + dy * dy); if (d > 1.3) continue;
    const an = Math.atan2(dy, dx), n = b_ruido(x * 0.06 / s + t * 0.35, y * 0.09 / s - t * 0.25, 81) * 0.6 + b_ruido(x * 0.16 / s - t * 0.5, y * 0.16 / s + t * 0.3, 82) * 0.4;
    const borde = 1 - d + (n - 0.5) * 0.5 + Math.sin(an * 7 + t * 0.6) * 0.04;   // la silueta del nubarrón, redondeada
    if (borde <= 0) continue; if (borde < 0.1 && borde / 0.1 < b_bay(x, y)) continue;
    const esp = Math.sin(an * 3 - d * 9 + t * 1.2) * 0.5 + 0.5;   // el fuego que se repliega en espiral
    let val = borde < 0.22 ? borde / 0.22 * 2.2 : 2.2 + (borde - 0.22) * 6.5 + esp * 1.1 * Math.min(1, borde * 2) + (n - 0.5) * 1.2;
    if (d < 0.32) val += (0.32 - d) * 10;
    if (borde < 0.3 && dy < 0 && dx > -0.2) val += 0.6;   // el filo de arriba, encendido
    pset(x, y, b_rampa(F, Math.min(8, val), x, y));
  }
  // los relámpagos: quebrados, desde el centro hacia el borde, breves
  if (a > 0.5) for (let k = 0; k < 3; k++) { const per = 1.3 + k * 0.45, f = ((t + k * 0.6) % per) / per, ep = Math.floor((t + k * 0.6) / per); if (f > 0.1) continue;
    let px = ccx, py = ccy; const an = h(ep, k, 83) * Math.PI * 2;
    for (let i = 1; i <= 6; i++) { const r = i / 6 * rx * 1.05, nx = ccx + Math.cos(an) * r + (h(ep, i + k * 7, 84) - 0.5) * 10 * s, ny = ccy + Math.sin(an) * r * (ry / rx) + (h(ep, i + k * 7, 85) - 0.5) * 8 * s;
      linea(Math.round(px), Math.round(py), Math.round(nx), Math.round(ny), i < 4 ? hex('#ffffff') : hex('#fff0a0')); px = nx; py = ny; } }
  // las chispas que suben del fuego
  if (a > 0.6) for (let k = 0; k < 14; k++) { const u = (t * 0.4 + h(k, 1, 88)) % 1, x = Math.round(ccx + (h(k, 2, 88) - 0.5) * rx * 1.6 + Math.sin(t * 2 + k) * 2), y = Math.round(ccy + ry * 0.4 - u * ry * 1.4); if (!fuera(x, y) && u < 0.85) pset(x, y, u < 0.4 ? hex('#fff4c8') : hex('#ffb04a')); }
  // los cuatro seres: siluetas de luz con dos alas arriba (extendidas, que tocan las del vecino) y dos que cubren el
  // cuerpo; la cabeza es un óvalo de luz, sin cara; los pies, como bronce bruñido
  const cs = b_suave(b_tramo(v, 0.3, 0.65));
  const XS = [-44, -15, 15, 44], YS = [4, -2, -2, 4];
  if (cs > 0) for (let i = 0; i < 4; i++) { const px = cx + XS[i] * s, py = cy + YS[i] * s, fl = Math.sin(t * 3 + i * 1.3) * 2 * s;
    const Al = b_P('#ffe8a0', '#fff4d0', '#ffffff', '#e8b860', '#c88a3a');
    for (let y = Math.round(py - 22 * s); y <= py + 14 * s; y++) for (let x = Math.round(px - 13 * s); x <= px + 13 * s; x++) { const g = 1 - Math.hypot((x - px) / (13 * s), (y - py + 4 * s) / (18 * s)); if (g > 0 && g * 0.6 * cs > b_bay(x, y) + 0.1) pset(x, y, b_mez(R.pget(x, y), Al[0], 0.45)); }
    for (const sd of [-1, 1]) { const tip = [px + sd * 14 * s, py - 18 * s + fl], hombro = [px + sd * 2 * s, py - 6 * s];
      b_poli(R, [hombro, [px + sd * 6 * s, py - 16 * s + fl * 0.5], tip, [px + sd * 12 * s, py - 13 * s + fl], [px + sd * 9 * s, py - 9 * s + fl * 0.6], [px + sd * 4 * s, py - 4 * s]], (x, y) => ((x + y * 2) % 4 === 0 ? Al[3] : Al[0]), cs);
      for (let q = 0; q < 4; q++) linea(Math.round(hombro[0]), Math.round(hombro[1]), Math.round(px + sd * (6 + q * 2.2) * s), Math.round(py - (16 - q * 1.4) * s + fl * (0.5 + q * 0.12)), q === 3 ? Al[4] : Al[1]); }
    b_poli(R, [[px - 3 * s, py - 6 * s], [px + 3 * s, py - 6 * s], [px + 4 * s, py + 9 * s], [px - 4 * s, py + 9 * s]], Al[1], cs);
    b_poli(R, [[px - 4 * s, py - 4 * s], [px, py + 1 * s], [px - 1 * s, py + 10 * s], [px - 5 * s, py + 9 * s]], (x, y) => ((x + y) % 3 === 0 ? Al[3] : Al[0]), cs);
    b_poli(R, [[px + 4 * s, py - 4 * s], [px, py + 1 * s], [px + 1 * s, py + 10 * s], [px + 5 * s, py + 9 * s]], (x, y) => ((x + y) % 3 === 0 ? Al[4] : Al[3]), cs);
    b_poli(R, [[px - 2.5 * s, py - 10.5 * s], [px + 2.5 * s, py - 10.5 * s], [px + 2.5 * s, py - 6.5 * s], [px - 2.5 * s, py - 6.5 * s]], Al[2], cs);
    if (cs > 0.8) for (const q of [-1, 1]) { const fx = Math.round(px + q * 2 * s), fy = Math.round(py + 10 * s); pset(fx, fy, hex('#e8a040')); pset(fx + q, fy, Math.sin(t * 6 + i + q) > 0.3 ? hex('#fff4c8') : hex('#c8782a')); }
  }
  // las ruedas: un aro y otro de canto (una dentro de otra), del color del berilo, llenas de luz, con ojos que destellan
  // en los aros; se desplazan en todas direcciones SIN GIRAR (los ojos no cambian de sitio en el aro)
  const rs = b_suave(b_tramo(v, 0.55, 0.9)), WX = [-47, -17, 17, 47];
  if (rs > 0) for (let i = 0; i < 4; i++) {
    const wx = cx + WX[i] * s + (Math.sin(t * 0.8 + i * 1.9) * 3 + Math.sin(t * 0.37 + i * 4) * 2) * s, wy = cy + 25 * s + Math.cos(t * 1.1 + i * 2.3) * 2 * s, r = 10 * s;
    out.ruedas.push([Math.round(wx), Math.round(wy)]);
    for (let y = Math.round(wy - r * 1.45); y <= wy + r * 1.45; y++) for (let x = Math.round(wx - r * 1.45); x <= wx + r * 1.45; x++) {
      const d1 = Math.hypot(x - wx, y - wy) / r, d2 = Math.hypot((x - wx) / 0.38, y - wy) / r, gr = 1.6 / r;
      let c = null;
      if (d1 > 1 - gr * 1.6 && d1 <= 1 + gr * 0.6) c = d1 > 1 ? hex('#3a3a1a') : (Math.atan2(y - wy, x - wx) < -0.4 && Math.atan2(y - wy, x - wx) > -2.2) ? hex('#fffbd0') : d1 < 1 - gr ? hex('#a8b848') : hex('#d8e070');
      else if (d2 > 1 - gr * 2.4 && d2 <= 1 + gr * 0.4 && d1 < 1) c = d2 > 1 - gr * 0.6 ? hex('#5a6a2a') : x > wx ? hex('#f0f4b0') : hex('#c0d060');
      else if (d1 < 1) { if (0.55 > b_bay(x, y)) c = b_mez(R.pget(x, y), hex('#fff6c8'), 0.55); }
      else if (d1 <= 1.45) { if ((1.45 - d1) * 1.8 * rs > b_bay(x, y) + 0.2) c = b_mez(R.pget(x, y), hex('#fff6c0'), 0.4); }
      if (d1 < 0.12) c = hex('#ffffff');
      if (c != null && (rs >= 1 || rs > b_bay(x, y))) pset(x, y, c);
    }
    if (rs > 0.4) { for (let k = 0; k < 10; k++) { const an = k / 10 * Math.PI * 2 + i * 0.3, ex = Math.round(wx + Math.cos(an) * r * 0.9), ey = Math.round(wy + Math.sin(an) * r * 0.9), br = Math.sin(t * 4.2 + k * 1.7 + i * 2.1);
        pset(ex, ey, br > 0.1 ? hex('#ffffff') : hex('#5ab8f0')); if (s > 1.1) pset(ex + 1, ey, br > 0.1 ? hex('#e8f8ff') : hex('#3a88c0'));
        if (br > 0.8) { pset(ex - 1, ey, hex('#c8f0ff')); pset(ex, ey - 1, hex('#c8f0ff')); pset(ex, ey + 1, hex('#c8f0ff')); pset(ex + (s > 1.1 ? 2 : 1), ey, hex('#c8f0ff')); } }
      for (let k = 0; k < 5; k++) { const yy = Math.round(wy - r * 0.78 + k * r * 0.39), ex = Math.round(wx + (k % 2 ? 1 : -1) * r * 0.3), br = Math.sin(t * 5 + k * 2.3 + i); pset(ex, yy, br > 0 ? hex('#ffffff') : hex('#5ab8f0')); } }
  }
  // encima: la bóveda de cristal, el trono de zafiro, la figura de luz y el arco iris
  const bv = b_suave(b_tramo(tr, 0, 0.35)), tz = b_suave(b_tramo(tr, 0.25, 0.6)), fg = b_suave(b_tramo(tr, 0.45, 0.8)), ai = b_tramo(tr, 0.6, 1);
  const vy = cy - 24 * s;
  if (bv > 0) for (let x = Math.round(cx - 50 * s); x <= cx + 50 * s; x++) { const u = (x - cx) / (50 * s), yy = vy + u * u * 4 * s;
    for (let j = 0; j < 4 * s; j++) { const y = Math.round(yy + j); if (!(bv >= 1 || bv > b_bay(x, y))) continue;
      const c = j < 1 ? hex('#ffffff') : (x + y * 2 + Math.floor(t * 6)) % 11 === 0 ? hex('#ffffff') : j < 2 * s ? hex('#c8f0ff') : hex('#88c8e8'); pset(x, y, c); }
    if (Math.abs(u) > 0.92) pset(x, Math.round(yy + 4 * s), hex('#6aa8c8')); }
  const ty = vy - 1;
  // el resplandor detrás del trono
  if (fg > 0) for (let y = Math.round(ty - 34 * s); y <= ty + 2; y++) for (let x = Math.round(cx - 18 * s); x <= cx + 18 * s; x++) { if (fuera(x, y)) continue; const g = 1 - Math.hypot((x - cx) / (18 * s), (y - ty + 16 * s) / (19 * s)); if (g > 0 && g * fg * (0.95 + Math.sin(t * 2.2) * 0.1) > b_bay(x, y) + 0.08) pset(x, y, b_mez(R.pget(x, y), hex('#fff0b0'), 0.5)); }
  if (tz > 0) { const Z = b_P('#101c5a', '#1e34a0', '#2a4ac8', '#4a6ae8', '#7a9aff', '#c8d8ff');
    const zf = (x, y, b) => b_rampa(Z, b + (x - cx) / (12 * s) * 0.9 + (h(x, y, 89) - 0.5) * 0.6, x, y);
    b_poli(R, [[cx - 9 * s, ty - 22 * s], [cx - 6 * s, ty - 26 * s], [cx + 6 * s, ty - 26 * s], [cx + 9 * s, ty - 22 * s], [cx + 9 * s, ty - 9 * s], [cx - 9 * s, ty - 9 * s]], (x, y) => zf(x, y, y < ty - 24 * s ? 4.2 : 2.2), tz);   // el respaldo
    for (const sd of [-1, 1]) b_poli(R, [[cx + sd * 9 * s, ty - 15 * s], [cx + sd * 13 * s, ty - 15 * s], [cx + sd * 13 * s, ty - 2 * s], [cx + sd * 9 * s, ty - 2 * s]], (x, y) => zf(x, y, y < ty - 13.5 * s ? 4.6 : sd > 0 ? 1.4 : 2.6), tz);   // los brazos
    b_poli(R, [[cx - 9 * s, ty - 9 * s], [cx + 9 * s, ty - 9 * s], [cx + 9 * s, ty], [cx - 9 * s, ty]], (x, y) => zf(x, y, y < ty - 7.5 * s ? 4 : 1.4), tz);   // el asiento
    if (tz > 0.7) for (let k = 0; k < 7; k++) { const xx = Math.round(cx + (h(k, 3, 87) - 0.5) * 24 * s), yy = Math.round(ty - h(k, 4, 87) * 24 * s); if (Math.sin(t * 5 + k * 2) > 0.5) pset(xx, yy, hex('#ffffff')); } }
  if (fg > 0) { const fy = ty - 9 * s, Lz = (x) => (Math.abs(x - cx) < 1.5 * s ? hex('#ffffff') : hex('#fff4c8'));
    // sentada en el trono: la cabeza de luz (sin rasgos), los hombros, el regazo y, de cintura abajo, como fuego
    b_poli(R, [[cx - 3 * s, fy - 13.5 * s], [cx + 3 * s, fy - 13.5 * s], [cx + 6 * s, fy - 11 * s], [cx + 6.5 * s, fy - 6 * s], [cx + 5 * s, fy], [cx - 5 * s, fy], [cx - 6.5 * s, fy - 6 * s], [cx - 6 * s, fy - 11 * s]], (x) => Lz(x), fg);   // los hombros y el pecho
    for (const sd of [-1, 1]) b_poli(R, [[cx + sd * 6 * s, fy - 10 * s], [cx + sd * 8 * s, fy - 6 * s], [cx + sd * 11 * s, fy - 3 * s], [cx + sd * 11 * s, fy - 1.5 * s], [cx + sd * 6.5 * s, fy - 4 * s]], hex('#fff0c0'), fg);   // los brazos, sobre los del trono
    b_poli(R, [[cx - 7 * s, fy], [cx + 7 * s, fy], [cx + 7 * s, fy + 2.5 * s], [cx - 7 * s, fy + 2.5 * s]], hex('#ffe8a0'), fg);   // el regazo
    b_poli(R, [[cx - 5.5 * s, fy + 2.5 * s], [cx + 5.5 * s, fy + 2.5 * s], [cx + 6 * s, fy + 9 * s], [cx - 6 * s, fy + 9 * s]], (x, y) => b_rampa(b_P('#f08a2a', '#ffb04a', '#ffd878', '#fff0b8'), 1.4 + Math.sin(x * 1.3 + t * 6) * 0.8 + (y - fy) / (9 * s) * -0.8 + (h(x, y + Math.floor(t * 8), 90) - 0.5), x, y), fg);   // de cintura abajo, como fuego
    // la cabeza: un óvalo de luz con su aura, sin rasgos
    for (let y = Math.round(fy - 22 * s); y <= fy - 13 * s; y++) for (let x = Math.round(cx - 5 * s); x <= cx + 5 * s; x++) { const d = Math.hypot((x - cx) / (3.4 * s), (y - (fy - 17.5 * s)) / (4 * s)); if (d > 1.4) continue;
      if (d <= 1) { if (fg >= 1 || fg > b_bay(x, y)) pset(x, y, d < 0.6 ? hex('#ffffff') : hex('#fff8dc')); } else if ((1.4 - d) * 2.5 * fg > b_bay(x, y)) pset(x, y, b_mez(R.pget(x, y), hex('#ffe890'), 0.6)); }
    if (fg > 0.9) for (let k = 0; k < 8; k++) { const an = k / 8 * Math.PI * 2 + t * 0.4, rr = (7 + Math.sin(t * 3 + k) * 0.8) * s; pset(Math.round(cx + Math.cos(an) * rr), Math.round(fy - 17.5 * s + Math.sin(an) * rr * 0.9), hex('#fff4c8')); } }
  if (ai > 0) { const AR = b_P('#e83a3a', '#ff8a2a', '#ffe04a', '#4ac85a', '#3a7ae8', '#8a4ad8'), acy = vy - 14 * s, r0 = 19 * s, r1 = 26 * s;
    for (let y = Math.round(acy - r1); y <= vy; y++) for (let x = Math.round(cx - r1); x <= cx + r1; x++) {
      if (fuera(x, y)) continue;
      const d = Math.hypot(x - cx, y - acy); if (d < r0 || d > r1) continue;
      const llega = (y > acy ? (x < cx ? 0 : 1) : (Math.atan2(y - acy, x - cx) + Math.PI) / Math.PI) <= ai * 1.08; if (!llega) continue;
      const k = Math.min(5, Math.floor((r1 - d) / (r1 - r0) * 6)); if ((k === 0 || k === 5) && b_bay(x, y) > 0.6) continue;
      pset(x, y, b_mez(R.pget(x, y), AR[k], 0.82)); } }
  return out;
}

// el agua del canal: refleja lo que hay encima (ondulado y oscurecido), con ondas que corren, el destello del sol y,
// con la visión, el ámbar
function b_agua(R, t, y0, y1, solX, vis, s = 1) {
  const B = R.buf, W = b_P('#2e5866', '#3a6a78', '#4a7a8a', '#5a8a98', '#7aaab4'), ambar = hex('#ffb050');
  for (let y = y0; y <= y1; y++) { const f = y * 320, u = (y - y0) / (y1 - y0 + 1);
    for (let x = 0; x < 320; x++) {
      const ond = Math.sin(x * 0.21 / s + t * 2.2 + y * 0.9) + Math.sin(x * 0.07 - t * 1.3 + y * 1.7) * 0.7, my = Math.round(2 * y0 - y - 1 - u * 2 + ond * 0.6), mx = Math.round(x + ond * 1.2);
      let c = (my >= 0 && mx >= 0 && mx < 320) ? B[my * 320 + mx] : W[3];
      c = b_mez(c, b_rampa(W, 3 - u * 2.4 + ond * 0.35, x, y), 0.5 + u * 0.25);
      const cresta = Math.sin(x * 0.33 / s - t * 1.7 + Math.sin(y * 2.1) * 3 + y * 0.5); if (cresta > 0.93 && (x + y) % 3) c = b_mez(c, hex('#c8e4e8'), 0.6);
      if (solX != null) { const ds = Math.abs(x - solX - Math.sin(y * 1.3 + t) * 3); if (ds < 12 - u * 4 && Math.sin(x * 0.8 + y * 2.3 + t * 5) > 0.55) c = hex('#fff4c8'); }
      if (vis && vis.k > 0) { const g = Math.max(0, 1 - Math.abs(x - vis.x) / (vis.r * 0.8)); if (g > 0 && Math.sin(x * 0.6 + y * 1.9 - t * 3) > 0.3 - g * 0.5) c = b_mez(c, ambar, vis.k * g * 0.6); }
      B[f + x] = c; } }
}

// la barca de juncos (un haz curvo atado) con el pescador que empuja con la pértiga
function b_barca(R, x, yw, t, d) {
  const { pset, linea, rect } = R, J = b_P('#8a7a3a', '#b8a050', '#d8c070', '#6a5a2a');
  for (let i = -11; i <= 11; i++) { const u = i / 11, top = Math.round(yw - 3 - u * u * 4), bot = Math.round(yw + 1 - Math.abs(u) * 1.5);
    for (let y = top; y <= bot; y++) pset(x + i, y, y === top ? J[2] : (i % 4 === 0 ? J[3] : y > bot - 1 ? J[0] : J[1])); }
  for (const i of [-7, 0, 7]) linea(x + i, yw - 3, x + i, yw, J[3]);
  for (let i = -10; i <= 10; i++) if (i % 3) pset(x + i, yw + 2, hex('#2e5866'));   // la sombra en el agua
  const fx = x - d * 2, fy = yw - 3, ang = Math.sin(t * 1.2) * 0.35;
  b_figura(R, fx, fy, t, '#e8dcc0', 'quieto', d, '#c8b890');
  linea(fx + d * 2, fy - 6, Math.round(fx + d * 2 - d * 10 * Math.cos(1.1 + ang)), Math.round(fy - 6 + 14 * Math.sin(1.1 + ang)), hex('#6a4a2a'));
  rect(x + d * 6, yw - 5, x + d * 6 + 2 * d, yw - 4, hex('#a8845a'));
}

// los patos que nadan, con su estela
function b_patos(R, t, y, x0) {
  for (let k = 0; k < 3; k++) { const x = Math.round(((x0 + t * 3 + k * 7) % 340) - 10), yy = y + (k % 2), c = k === 0 ? hex('#3a6a3a') : hex('#8a6a4a');
    R.rect(x, yy - 1, x + 3, yy, hex('#7a5a3a')); R.pset(x + 3, yy - 2, c); R.pset(x + 4, yy - 2, c); R.pset(x + 5, yy - 2, hex('#e8b838')); R.pset(x - 2, yy + 1, hex('#a8d0d8')); R.pset(x - 4, yy + 1, hex('#8ab8c0')); }
}

// el cigoñal (shaduf): el poste, la pértiga con su contrapeso de barro y el cubo que baja al agua; el hortelano tira
function b_shaduf(R, x, yb, t, yAgua) {
  const { linea, pset, rect, disco } = R, a = Math.sin(t * 0.9) * 0.45 + 0.15, piv = [x, yb - 24];
  linea(x, yb, x, yb - 24, hex('#5a3c22')); linea(x + 1, yb, x + 1, yb - 24, hex('#7a5530')); linea(x - 3, yb - 24, x + 4, yb - 24, hex('#4a3020'));
  const L1 = 22, L2 = 12, ex = piv[0] - Math.cos(a) * L1, ey = piv[1] + Math.sin(a) * L1, cx = piv[0] + Math.cos(a) * L2, cy = piv[1] - Math.sin(a) * L2;
  linea(Math.round(ex), Math.round(ey), Math.round(cx), Math.round(cy), hex('#8a6a3a'));
  disco(cx, cy, 2.4, hex('#6a5034')); pset(Math.round(cx), Math.round(cy - 2), hex('#9a7a50'));
  const by = Math.min(yAgua, ey + 12); linea(Math.round(ex), Math.round(ey), Math.round(ex), Math.round(by - 2), hex('#3a2a1a'));
  rect(Math.round(ex) - 2, Math.round(by) - 2, Math.round(ex) + 2, Math.round(by), hex('#7a4a2a')); rect(Math.round(ex) - 2, Math.round(by) - 2, Math.round(ex) + 2, Math.round(by) - 2, hex('#a86a3a'));
  if (by >= yAgua - 1) { pset(Math.round(ex) - 3, yAgua, hex('#c8e4e8')); pset(Math.round(ex) + 3, yAgua, hex('#c8e4e8')); }
  else if (Math.sin(t * 0.9) < 0) for (let k = 0; k < 2; k++) pset(Math.round(ex) + (k ? 1 : -1), Math.round(by) + 1 + Math.floor((t * 8 + k * 3) % 5), hex('#8ac0d0'));   // gotas que caen del cubo
  b_figura(R, x + 9, yb, t, '#d8ccb0', 'brazo', -1, '#f0e8d8');
}

// el humo de un horno de pan en una azotea, que el viento lleva hacia la derecha
function b_humo(R, x, y, t, w) {
  for (let k = 0; k < 9; k++) { const u = ((t * 0.35 + k / 9) % 1), xx = Math.round(x + u * (14 + w * 30) + Math.sin(t * 1.5 + k) * 1.5), yy = Math.round(y - u * 22), r = 1 + u * 3;
    for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j <= r * r && (1 - u) * 0.9 > b_bay(xx + i, yy + j) + (u > 0.5 ? 0.15 : 0)) R.pset(xx + i, yy + j, b_mez(R.pget(xx + i, yy + j), hex(u < 0.3 ? '#8a8078' : '#c8c0b4'), 0.6)); }
}

// el fondo fijo de la orilla (general): zigurat, muralla, palmerales lejanos, la otra orilla con las casas y el
// huerto, y esta orilla con el barro, la senda y sus grietas
function b_orillaFija(R) {
  const { rect, pset, linea } = R;
  // la llanura lejana, los palmerales y la muralla, en bruma
  const Z = b_P('#a89888', '#bcae9a', '#d4c6ae');
  b_zigurat(R, 46, 96, 1, Z);
  for (let x = 0; x < 120; x++) { const y = 93 - ((x % 9) < 3 ? 1 : 0); for (let yy = y; yy <= 96; yy++) pset(x, yy, yy === y ? Z[2] : Z[1]); }
  for (let k = 0; k < 26; k++) { const x = Math.round(h(k, 1, 91) * 320), y = 95 + Math.round(h(k, 2, 91) * 3); if (x > 20 && x < 74) continue; const c = hex('#8a9a7c');
    linea(x, y, x + (k % 2), y - 5, hex('#9a9078')); for (let i = -3; i <= 3; i++) pset(x + (k % 2) + i, y - 5 - (Math.abs(i) > 1 ? -1 : 0), c); pset(x + (k % 2), y - 6, c); }
  for (let y = 96; y < 121; y++) for (let x = 0; x < 320; x++) {   // los campos de la otra orilla
    const u = (y - 96) / 24, n = h(x >> 2, y, 92), surco = ((x + y * 3) % 6) < 2 && y > 100;
    let c = b_rampa(b_P('#8a8a5a', '#9a9a62', '#aaa870', '#b8b07a'), 2.6 - u * 1.5 + (n - 0.5) * 0.8 + (surco ? -0.8 : 0), x, y);
    if (y > 116) c = b_rampa(b_P('#6a5a3a', '#7a6a44', '#8a7a50'), 1 + (n - 0.5), x, y); pset(x, y, c); }
  // el huerto de la otra orilla, en el centro (bajo la visión): surcos verdes y una acequia que brilla
  for (let y = 104; y < 117; y++) for (let x = 112; x < 206; x++) { const q = (x + y * 2) % 5; if (q < 2) pset(x, y, (x + y) % 3 ? hex('#5a7a2a') : hex('#7a9a3a')); else if (q === 2) pset(x, y, hex('#6a5a38')); }
  for (let x = 112; x < 206; x++) pset(x, 110, (x % 7) < 4 ? hex('#8ab0b8') : hex('#5a8090'));
  // las casas de los desterrados: a la izquierda y a la derecha (el centro queda para la visión)
  b_casa(R, 46, 116, 30, 15, 201, { px: 0.55, estera: 0.2 });
  b_casa(R, 12, 119, 36, 21, 202, { escalera: 0.78, tinaja: 0.25 });
  b_casa(R, 78, 119, 26, 18, 203, { px: 0.25, ventana: false });
  b_casa(R, 214, 118, 30, 16, 204, { px: 0.4, estera: 0.5 });
  b_casa(R, 252, 119, 38, 23, 205, { escalera: 0.08, tinaja: 0.8 });
  b_casa(R, 296, 117, 24, 15, 206, { px: 0.3, ventana: false });
  // la tapia de cañizo entre las casas y unas matas
  for (const [a, b] of [[104, 112], [206, 213]]) for (let x = a; x <= b; x++) { linea(x, 119, x, 112 + (x % 2), x % 2 ? hex('#a89050') : hex('#c8b070')); pset(x, 114, hex('#7a6a3a')); }
  for (let k = 0; k < 8; k++) { const x = [4, 106, 110, 208, 248, 292, 316, 74][k], y = 119; R.disco(x, y - 2, 2.5, hex('#4a6a2a')); pset(x - 1, y - 4, hex('#6a8a3a')); pset(x + 1, y - 3, hex('#7a9a42')); }
  // la orilla de enfrente: el barro mojado
  for (let x = 0; x < 320; x++) { pset(x, 120, (x % 5) ? hex('#5a4a2e') : hex('#7a6a44')); }
  // esta orilla: el barro húmedo del borde, la senda de tierra con grietas, guijarros y matas
  const T5 = b_P('#8a6a44', '#a88858', '#c0a070', '#d4b484', '#e4c89a');
  for (let y = 140; y < 180; y++) for (let x = 0; x < 320; x++) {
    const u = (y - 140) / 40, n = h(x >> 1, y >> 1, 93) * 0.5 + h(x, y, 94) * 0.5;
    let c;
    if (y < 146 - Math.round(Math.sin(x * 0.11) * 1.5)) c = b_rampa(b_P('#4a3c26', '#5a4a30', '#6a5a3a', '#8a7a58'), 1 + (n - 0.5) * 1.6 + (y === 140 ? 1.5 : 0), x, y);
    else { c = b_rampa(T5, 1.6 + u * 1.2 + (n - 0.5) * 1.3 + (b_ruido(x * 0.05, y * 0.12, 95) - 0.5) * 1.2, x, y);
      const gx = b_ruido(x * 0.16, y * 0.32, 96); if (y > 152 && Math.abs(gx - 0.5) < 0.025) c = T5[0];   // grietas del barro seco
      if (h(x, y, 97) < 0.012) c = hex('#e8dcc0'); else if (h(x, y, 98) < 0.01) c = hex('#6a5034'); }
    pset(x, y, c); }
  // las huellas de pies y de pezuñas en la senda
  for (let k = 0; k < 9; k++) { const x = 70 + k * 17 + (k % 2) * 4, y = 163 + (k % 2) * 3; pset(x, y, T5[0]); pset(x + 1, y, T5[0]); pset(x, y + 1, T5[1]); }
  for (let k = 0; k < 14; k++) { const x = Math.round(h(k, 7, 99) * 320), y = 150 + Math.round(h(k, 8, 99) * 28); if (x > 60 && x < 230 && y > 150 && y < 170) continue;
    for (let i = -2; i <= 2; i++) linea(x + i, y, x + i * 2, y - 3 - (i === 0 ? 2 : 0), i % 2 ? hex('#6a7a2a') : hex('#8a9a3a')); }
  // el huerto de esta orilla (derecha): surcos con cebollas y pepinos, la acequia
  for (let y = 150; y < 174; y++) { const x0 = 242 + Math.round((174 - y) * 0.25); for (let x = x0; x < 320; x++) { const q = (y - 150) % 6;
    if (x === x0) { pset(x, y, hex('#7a5a36')); continue; }
    if (q === 0) pset(x, y, hex('#6a4e30')); else if (q === 4 && (x % 4) === ((y >> 1) % 2) * 2) { pset(x, y, hex('#2a5a1a')); pset(x, y - 1, hex('#4a8a2a')); pset(x - 1, y - 2, hex('#6aa83a')); pset(x + 1, y - 2, hex('#5a9a32')); pset(x, y - 3, hex('#8ac85a')); pset(x - 1, y - 1, hex('#3a6a22')); pset(x + 1, y, hex('#3a2a18')); } } }
  for (let x = 236; x < 320; x++) { const y = 146 + Math.round((x - 236) * 0.05); pset(x, y, hex('#6a9aa8')); pset(x, y + 1, hex('#4a7a8a')); }
  // la tinaja grande y un cesto de dátiles
  b_sombra(R, 18, 168, 9, 2.2, 0.7);
  for (let j = -9; j <= 9; j++) for (let i = -8; i <= 8; i++) { const d = (i / 8) ** 2 + (j / 9.5) ** 2; if (d > 1) continue; const x = 16 + i, y = 158 + j, l = (i + 4) / 12 - j / 20; pset(x, y, b_rampa(b_P('#6a3422', '#8a4a2e', '#a85e3a', '#c87a4a', '#e09a64'), 1.6 + l * 2 + (h(x, y, 100) - 0.5) * 0.5, x, y)); }
  rect(12, 147, 20, 149, hex('#7a3a26')); rect(13, 147, 19, 147, hex('#c87a4a')); for (let x = 10; x <= 22; x += 3) pset(x, 156, hex('#5a2a1a'));
  b_sombra(R, 232, 167, 7, 1.6, 0.7);
  for (let y = 160; y <= 166; y++) for (let x = 226; x <= 238; x++) pset(x, y, (x + y) % 2 ? hex('#a88050') : hex('#c8a060'));
  for (let i = 0; i < 9; i++) R.disco(228 + (i % 5) * 2.2, 159 - (i > 4 ? 1 : 0), 1.2, i % 2 ? hex('#a84a1a') : hex('#c8601a'));
}

// la orilla de cerca: el horizonte bajo (y 148) con la otra orilla pequeña, y la orilla de este lado
function b_orillaCercaFija(R) {
  const { pset, linea } = R;
  const Z = b_P('#a89888', '#bcae9a', '#d4c6ae');
  b_zigurat(R, 40, 144, 0.7, Z);
  for (let y = 140; y < 149; y++) for (let x = 0; x < 320; x++) { const n = h(x >> 1, y, 110); pset(x, y, b_rampa(b_P('#7a7a52', '#8a8a5a', '#9a9a62'), 1 + (n - 0.5) * 1.2 - (y - 140) * 0.1, x, y)); }
  b_casa(R, 82, 146, 22, 12, 211, { px: 0.5, ventana: false });
  b_casa(R, 104, 147, 18, 9, 212, { px: 0.4, ventana: false });
  b_casa(R, 232, 147, 26, 13, 213, { px: 0.3, ventana: false, estera: 0.4 });
  b_casa(R, 262, 146, 20, 10, 214, { px: 0.5, ventana: false });
  for (let x = 0; x < 320; x++) pset(x, 148, (x % 4) ? hex('#5a4a2e') : hex('#7a6a44'));
  for (let y = 158; y < 180; y++) for (let x = 0; x < 320; x++) { const n = h(x >> 1, y >> 1, 111) * 0.6 + h(x, y, 112) * 0.4, u = (y - 158) / 22;
    let c = y < 161 ? b_rampa(b_P('#4a3c26', '#5a4a30', '#6a5a3a'), 1 + (n - 0.5) * 2, x, y) : b_rampa(b_P('#8a6a44', '#a88858', '#c0a070', '#d4b484'), 1.4 + u * 1.2 + (n - 0.5) * 1.4, x, y);
    if (y > 164 && h(x, y, 113) < 0.015) c = hex('#e8dcc0'); pset(x, y, c); }
  for (let k = 0; k < 10; k++) { const x = Math.round(h(k, 9, 114) * 320), y = 166 + Math.round(h(k, 10, 114) * 12); if (x > 90 && x < 230) continue; for (let i = -2; i <= 2; i++) linea(x + i, y, x + i * 2, y - 4 - (i === 0 ? 2 : 0), i % 2 ? hex('#6a7a2a') : hex('#8a9a3a')); }
}

function b_orilla(R, t, o, cam) {
  const v = Math.max(0, Math.min(1, o.vision ?? 0)), tr = Math.max(0, Math.min(1, o.trono ?? 0)), w = Math.min(1.2, v * 0.9 + (o.viento ?? 0));
  const cerca = cam === 'cerca', hor = cerca ? 148 : 96, s = cerca ? 1.4 : 1, cx = cerca ? 196 : 184, cy = cerca ? 100 : 74;
  const vis = v > 0 ? { x: cx, y: cy - 6 * s, r: 140 * s, k: b_suave(b_tramo(v, 0, 0.45)) } : null;
  // el cielo, el sol, las nubes (se apartan y se oscurecen con la visión) y las aves
  b_cieloQ(R, hor, b_P('#4a86c4', '#5a96cc', '#6aa6d4', '#86b8dc', '#a8cce0', '#c8dce0', '#e4e4d4', '#f0e2c4'), vis);
  const solX = cerca ? 292 : 252; b_sol(R, solX, cerca ? 70 : 52, 7, t);
  const T3 = vis ? [b_mez(hex('#fffaf0'), hex('#ffd890'), vis.k * 0.6), b_mez(hex('#e4e8ec'), hex('#e8b070'), vis.k * 0.6), b_mez(hex('#b0bccc'), hex('#8a6a6a'), vis.k * 0.6)] : b_P('#fffaf0', '#e4e8ec', '#b0bccc');
  if (cerca) { b_nubesQ(R, t, [[20, 60, 70, 1.5, 1], [230, 46, 60, 1.5, 2], [120, 110, 80, 3, 3], [340, 120, 64, 3, 4], [60, 132, 50, 5, 5]], T3); }
  else { b_nubesQ(R, t, [[0, 30, 46, 1.5, 1], [210, 24, 40, 1.5, 2], [100, 52, 54, 3, 3], [330, 60, 44, 3, 4], [60, 78, 34, 5, 5], [250, 84, 30, 5, 6]], T3); }
  if (v < 0.6) { b_garcetas(R, t, cerca ? 118 : 64, 4, 22, 14); b_golondrinas(R, t, cerca ? 136 : 108, cerca ? 146 : 118, 3); }
  // el fondo fijo
  const tin = vis ? { k: vis.k * 0.32, x: cx, y: cy, r: 220 * s, c: hex('#ffa040') } : null;
  b_volcar(R, b_capa(R, cerca ? 'quebar-orilla-cerca' : 'quebar-orilla', () => (cerca ? b_orillaCercaFija(R) : b_orillaFija(R))), cerca ? 100 : 56, 179, tin);
  // la vida de la otra orilla
  if (!cerca) {
    b_humo(R, 90, 99, t, w);
    { const x = 266, y = 95, a = Math.sin(t * 5) > 0; b_figura(R, x, y, t, '#7a4a6a', 'quieto', -1, '#e8dcc0'); R.rect(x - 5, y - 5 + (a ? 0 : 1), x - 2, y - 4 + (a ? 0 : 1), hex('#e8e0d0')); }   // la mujer que sacude un paño
    { const u = ((t * 6) % 420) - 50, x = Math.round(330 - u); if (x > -20) { b_figura(R, x + 9, 119, t, '#5a6a8a', 'anda', -1); const p = Math.floor(t * 4) % 2;   // el arriero y su burro
      R.rect(x - 3, 113, x + 4, 116, hex('#8a8078')); R.rect(x - 5, 111, x - 3, 113, hex('#8a8078')); R.pset(x - 5, 110, hex('#6a6058')); R.pset(x - 4, 109, hex('#6a6058')); R.pset(x - 6, 112, hex('#4a4038'));
      for (const lx of [-2, 3]) { R.pset(x + lx + p, 117, hex('#5a5048')); R.pset(x + lx - p, 118, hex('#5a5048')); R.pset(x + lx, 119, hex('#3a3028')); } R.rect(x - 1, 110, x + 3, 112, hex('#c8a060')); R.pset(x + 5, 114 - p, hex('#6a6058')); } }
    b_figura(R, 30, 119, t, '#a87a4a', 'brazo', 1, '#e8dcc0');   // una vecina que llama desde su puerta
    for (const [x, sem] of [[8, 1], [118, 2], [196, 3], [292, 4], [244, 5]]) b_juncos(R, x, 121, 5, 7, t, w, 300 + sem);
  } else {
    for (const [x, sem] of [[70, 1], [140, 2], [220, 3], [300, 4]]) b_juncos(R, x, 149, 4, 5, t, w, 320 + sem);
  }
  // las palmeras (a los lados, para no tapar la visión)
  const PAL = cerca ? [[22, 148, 30, 1, 0.8], [64, 147, 22, 2, 0.6], [150, 149, 14, 3, 0.45], [282, 148, 26, 4, 0.75]] : [[66, 120, 40, 1, 1], [98, 121, 30, 2, 0.85], [232, 120, 36, 3, 0.95], [296, 119, 32, 4, 0.9], [8, 119, 26, 5, 0.75]];
  for (const [x, yb, al, sem, ps] of PAL) b_palmera(R, x, yb, al, t, w, 400 + sem, ps);
  // la visión (se refleja en el agua)
  const vi = b_vision(R, t, v, tr, cx, cy, s);
  // el río y lo que flota
  const ya0 = cerca ? 149 : 121, ya1 = cerca ? 157 : 139;
  b_agua(R, t, ya0, ya1, solX, vis, s);
  if (!cerca) { b_barca(R, Math.round(340 - ((t * 5) % 420)), 131, t, -1); b_patos(R, t, 125, 40); }
  else b_patos(R, t, 152, 120);
  // esta orilla: el borde del agua con sus juncos, las cabras, el cigoñal del huerto
  if (!cerca) {
    for (let x = 0; x < 320; x++) { const y = 140 + Math.round(Math.sin(x * 0.11 + t * 0.8) * 0.6); R.pset(x, y, (x + Math.floor(t * 6)) % 7 ? hex('#a8c8c8') : hex('#e8f4f0')); }   // la espuma que lame el barro
    for (const [x, n, al, sem] of [[40, 7, 18, 1], [74, 4, 12, 2], [212, 5, 14, 3], [290, 6, 20, 4]]) b_juncos(R, x, 145, n, al, t, w, 500 + sem);
    b_cabra(R, 40, 151, t, 1, 1); b_cabra(R, 60, 149, t, -1, 2);
    b_shaduf(R, 252, 145, t, 139);
  } else {
    for (let x = 0; x < 320; x++) R.pset(x, 158, (x + Math.floor(t * 6)) % 6 ? hex('#a8c8c8') : hex('#e8f4f0'));
  }
  return { encuadre: 'orilla', camara: cam, suelo: cerca ? 172 : 160, libre: cerca ? [96, 236] : [76, 226], vision: [cx, cy, s], trono: vi.trono, ruedas: vi.ruedas, agua: [ya0, ya1], horizonte: hor, sol: [solX, cerca ? 70 : 52] };
}

// la nave de Blumrich como trazos de plano (unidades: el cuerpo mide ±70 de ancho); cada trazo es [tipo, puntos]:
// 'c' construcción en azul, 'g' grafito, 'd' cota
const B_NAVE = (() => {
  const L = [], arco = (cx, cy, r, a0, a1, n = 12) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; });
  const bez = (p0, p1, p2, n = 16) => Array.from({ length: n + 1 }, (_, i) => { const u = i / n; return [(1 - u) ** 2 * p0[0] + 2 * u * (1 - u) * p1[0] + u * u * p2[0], (1 - u) ** 2 * p0[1] + 2 * u * (1 - u) * p1[1] + u * u * p2[1]]; });
  // las líneas de construcción: el suelo, el eje, la línea de las hélices y los ejes de las dos unidades de fuera
  L.push(['c', [[-118, 46], [118, 46]]], ['c', [[0, -62], [0, 54]]], ['c', [[-110, -40], [110, -40]]], ['c', [[-92, -50], [-92, 52]]], ['c', [[92, -50], [92, 52]]], ['c', [[-64, -15], [64, -15]]]);
  // la cápsula de mando arriba, con sus ventanillas
  L.push(['g', arco(0, -30, 12, Math.PI, Math.PI * 2)], ['g', [[-13, -30], [13, -30]]], ['g', [[-6, -36], [-2, -36]]], ['g', [[2, -36], [6, -36]]]);
  // el cuerpo como una peonza ancha: la parte de arriba, el anillo con sus portillas y el cono de abajo con la punta redonda
  L.push(['g', [[-13, -30], [-60, -18]]], ['g', [[13, -30], [60, -18]]], ['g', [[-60, -18], [60, -18]]], ['g', [[-60, -18], [-63, -12], [63, -12], [60, -18]]]);
  L.push(['g', [[-63, -12], [-8, 28]]], ['g', [[63, -12], [8, 28]]], ['g', bez([-8, 28], [0, 38], [8, 28], 8)]);
  for (const x of [-48, -32, -16, 0, 16, 32, 48]) L.push(['g', [[x - 1, -15], [x + 1, -15]]]);
  L.push(['g', [[-40, 3], [40, 3]]], ['g', [[-22, 16], [22, 16]]]);
  // las dos unidades de dentro (asoman por encima del cuerpo) con sus hélices
  for (const sx of [-1, 1]) L.push(['g', [[sx * 28, -25], [sx * 28, -50], [sx * 36, -50], [sx * 36, -23]]], ['g', [[sx * 32, -50], [sx * 32, -55]]], ['g', [[sx * 14, -55], [sx * 50, -55]]], ['g', [[sx * 30, -56], [sx * 34, -56]]]);
  // las dos de fuera: el brazo, la unidad, el rotor y la pata con su rueda
  for (const sx of [-1, 1]) L.push(['g', [[sx * 60, -17], [sx * 86, -17]]], ['g', [[sx * 63, -12], [sx * 86, -12]]], ['g', [[sx * 86, -34], [sx * 98, -34], [sx * 98, 10], [sx * 86, 10], [sx * 86, -34]]],
    ['g', [[sx * 86, -26], [sx * 98, -26]]], ['g', [[sx * 92, -34], [sx * 92, -40]]], ['g', [[sx * 64, -40], [sx * 120, -40]]], ['g', [[sx * 90, -41], [sx * 94, -41]]],
    ['g', [[sx * 92, 10], [sx * 92, 32]]], ['g', [[sx * 88, 14], [sx * 92, 22]]], ['g', arco(sx * 92, 39, 7, 0, Math.PI * 2, 16)], ['g', arco(sx * 92, 39, 2, 0, Math.PI * 2, 6)]);
  // las cotas (sin números): el ancho entre ruedas y el alto total
  L.push(['d', [[-92, 54], [92, 54]]], ['d', [[-92, 50], [-92, 58]]], ['d', [[92, 50], [92, 58]]], ['d', [[-89, 52], [-92, 54], [-89, 56]]], ['d', [[89, 52], [92, 54], [89, 56]]]);
  L.push(['d', [[112, -56], [112, 46]]], ['d', [[108, -56], [116, -56]]], ['d', [[108, 46], [116, 46]]], ['d', [[110, -53], [112, -56], [114, -53]]], ['d', [[110, 43], [112, 46], [114, 43]]]);
  const lon = (pts) => { let s = 0; for (let i = 1; i < pts.length; i++) s += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return s; };
  const tot = L.reduce((a, [, p]) => a + lon(p), 0);
  return { L, lon, tot };
})();

// dibuja la nave hasta la fracción u en (ox, oy) a escala s, recortada a clip; devuelve dónde está el lápiz
function b_naveBlumrich(R, ox, oy, s, u, clip, o = {}) {
  const { L, lon, tot } = B_NAVE; let resta = u * tot, lapiz = [ox, oy];
  R.recorte(clip);
  const cols = { c: o.c ?? hex('#8ab4e0'), g: o.g ?? hex('#3a3a44'), d: o.d ?? hex('#6a7a9a') };
  for (const [tipo, pts] of L) { if (resta <= 0) break;
    for (let i = 1; i < pts.length && resta > 0; i++) { const [ax, ay] = pts[i - 1], [bx, by] = pts[i], l = Math.hypot(bx - ax, by - ay), f = Math.min(1, resta / (l || 1)); resta -= l;
      const ex = ax + (bx - ax) * f, ey = ay + (by - ay) * f;
      R.linea(Math.round(ox + ax * s), Math.round(oy + ay * s), Math.round(ox + ex * s), Math.round(oy + ey * s), cols[tipo], tipo === 'c' && s > 0.5 ? 4 : 0);
      if (s > 0.6 && tipo === 'g') R.linea(Math.round(ox + ax * s), Math.round(oy + ay * s) + 1, Math.round(ox + ex * s), Math.round(oy + ey * s) + 1, b_mez(cols.g, hex('#ffffff'), 0.55));
      lapiz = [Math.round(ox + ex * s), Math.round(oy + ey * s)]; } }
  R.recorte(null);
  return lapiz;
}

// la pared de bloques pintados (con sus juntas, la mugre y el grano)
function b_bloques(R, x0, y0, x1, y1, base, sem) {
  const Pb = [b_mez(base, hex('#000000'), 0.14), b_mez(base, hex('#000000'), 0.07), base, b_mez(base, hex('#ffffff'), 0.12)];
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const fila = Math.floor((y - y0) / 8), jh = (y - y0) % 8 === 7, jv = (x + (fila & 1) * 8) % 16 === 0;
    const n = h(x >> 1, y >> 1, sem) * 0.5 + h(x, y, sem + 1) * 0.5;
    R.pset(x, y, jh ? Pb[0] : jv ? Pb[1] : b_rampa(Pb, 1.7 + (n - 0.5) * 1.1 + ((y - y0) % 8 === 0 ? 0.6 : 0), x, y)); }
}

// madera con vetas (tablas verticales del zócalo, mesas)
function b_madera(R, x0, y0, x1, y1, Pm, sem, tabla = 10, vertical = true) {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const a = vertical ? x : y, b = vertical ? y : x, tb = Math.floor((a - (vertical ? x0 : y0)) / tabla), junta = (a - (vertical ? x0 : y0)) % tabla === 0;
    const veta = Math.sin(b * 0.18 + Math.sin(a * 0.9 + tb * 3) * 1.6 + tb * 2) * 0.5 + h(tb, b >> 2, sem) * 0.4;
    R.pset(x, y, junta ? Pm[0] : b_rampa(Pm, 1.6 + veta + (h(tb, 0, sem) - 0.5) * 0.8, x, y)); }
}

// el fondo fijo del despacho (general): todo lo que no se mueve; la vista de la ventana y la puerta quedan vacías
function b_nasaFija(R) {
  const { rect, pset, linea, disco } = R;
  // el techo de placas con su fluorescente
  for (let y = 0; y <= 11; y++) for (let x = 0; x < 320; x++) { const jun = x % 32 === 0 || y === 11; pset(x, y, jun ? hex('#b8b4a4') : (h(x, y, 120) < 0.18 ? hex('#c8c4b4') : hex('#d8d4c4'))); }
  rect(0, 12, 319, 13, hex('#8a8474'));
  // la pared de bloques y el zócalo de madera
  b_bloques(R, 0, 14, 319, 99, hex('#dcd8c0'), 121);
  b_madera(R, 0, 100, 319, 116, b_P('#4a2e18', '#6a4426', '#7e5430', '#94663c'), 122, 9);
  rect(0, 99, 319, 100, hex('#a8845a')); rect(0, 117, 319, 119, hex('#2a2420'));
  // el suelo de losetas vinílicas en perspectiva, moteadas, con el sol de la ventana
  for (let y = 120; y < 180; y++) for (let x = 0; x < 320; x++) {
    const z = 60 / (y - 96), u = (x - 160) * z * 0.11, vv = z * 6, tu = Math.floor(u), tv = Math.floor(vv), fu = u - tu, fv = vv - tv;
    const cuadro = (tu + tv) & 1, junta = fu < 0.03 + 0.02 / z || fv < 0.03;
    let c = b_rampa(cuadro ? b_P('#9a8462', '#ac9670', '#bca67e') : b_P('#c8b894', '#d6c6a2', '#e2d4b0'), 1 + (h(x, y, 123) - 0.5) * 1.6, x, y);
    if (junta) c = hex('#8a765a');
    const sol = (x - (y - 120) * 1.1) > 18 && (x - (y - 120) * 1.1) < 96 && y < 168 && ((x - (y - 120) * 1.1) - 18) % 30 > 3;   // la luz de la ventana
    if (sol) c = b_mez(c, hex('#fff4d0'), 0.32);
    pset(x, y, c); }
  // el ventanal: marco de aluminio, montantes, la persiana recogida arriba y el alféizar
  rect(12, 22, 106, 98, hex('#5a5e64')); rect(13, 23, 105, 97, hex('#a8acb2'));
  for (let y = 26; y <= 94; y++) for (let x = 16; x <= 102; x++) pset(x, y, B_VACIO);
  for (const mx of [44, 74]) { rect(mx - 1, 26, mx + 1, 94, hex('#a8acb2')); pset(mx - 1, 26, hex('#d8dce0')); rect(mx + 1, 26, mx + 1, 94, hex('#6a6e74')); }
  rect(16, 56, 102, 57, hex('#a8acb2')); rect(16, 58, 102, 58, hex('#6a6e74'));
  for (let y = 24; y <= 36; y++) { rect(14, y, 104, y, y % 2 ? hex('#e8e4d8') : hex('#b8b4a8')); }
  rect(14, 37, 104, 38, hex('#8a8678'));
  linea(30, 38, 30, 58, hex('#d8d4c8')); linea(88, 38, 88, 52, hex('#d8d4c8')); rect(29, 58, 31, 60, hex('#c8c4b8')); rect(87, 52, 89, 54, hex('#c8c4b8'));
  rect(8, 98, 110, 101, hex('#c8c4b4')); rect(8, 101, 110, 102, hex('#7a7464'));
  // el radiador de convección bajo la ventana
  rect(14, 104, 104, 115, hex('#8a8e88')); for (let x = 16; x < 104; x += 3) rect(x, 105, x, 114, hex('#6a6e68')); rect(14, 104, 104, 104, hex('#b8bcb4'));
  // los planos colgados: uno azul de cohete, otro blanco de una tobera (solo trazos)
  rect(114, 24, 158, 64, hex('#1a3a6a')); for (let y = 25; y <= 63; y++) for (let x = 115; x <= 157; x++) pset(x, y, (x % 6 === 0 || y % 6 === 0) ? hex('#3a5a8a') : hex('#2a5a9a'));
  { const W2 = hex('#e8f0ff'); linea(136, 29, 132, 37, W2); linea(136, 29, 140, 37, W2); linea(132, 37, 132, 56, W2); linea(140, 37, 140, 56, W2); linea(132, 56, 127, 61, W2); linea(140, 56, 145, 61, W2); linea(127, 61, 145, 61, W2);
    linea(132, 44, 140, 44, W2); linea(132, 50, 140, 50, W2); linea(118, 30, 118, 60, hex('#a8c8f0')); for (let y = 30; y <= 60; y += 6) linea(117, y, 119, y, hex('#a8c8f0')); linea(148, 40, 154, 40, W2); linea(148, 46, 154, 46, W2); rect(146, 54, 155, 60, hex('#a8c8f0')); rect(147, 55, 154, 59, hex('#2a5a9a')); }
  rect(116, 65, 158, 65, hex('#a8a490'));
  rect(164, 30, 198, 60, hex('#8a8878')); rect(164, 29, 197, 59, hex('#f4f2e8'));
  { const G = hex('#4a4a54'); for (let i = 0; i < 7; i++) { const yy = 34 + i * 3, ww = 4 + i * 1.6; linea(Math.round(180 - ww), yy, Math.round(180 + ww), yy, hex('#c8c8d0')); }
    linea(176, 32, 168, 52, G); linea(184, 32, 192, 52, G); linea(176, 32, 184, 32, G); linea(168, 52, 192, 52, G); linea(170, 55, 190, 55, hex('#8a9ab8')); linea(170, 54, 170, 56, hex('#8a9ab8')); linea(190, 54, 190, 56, hex('#8a9ab8')); }
  for (let y = 56; y <= 59; y++) pset(197, y, hex('#d8d6cc')); pset(196, 59, hex('#c8c6bc'));
  for (const [x, y, c] of [[115, 25, '#e83a3a'], [157, 25, '#3ac83a'], [165, 30, '#e8c83a'], [196, 30, '#e83a3a']]) { pset(x, y, hex(c)); pset(x, y + 1, hex('#5a5a5a')); }
  // la foto enmarcada de un lanzamiento
  rect(172, 66, 196, 88, hex('#3a2a1a')); rect(174, 68, 194, 86, hex('#2a3a5a')); rect(174, 80, 194, 86, hex('#5a5a4a'));
  rect(183, 70, 185, 79, hex('#f0f0ea')); pset(184, 69, hex('#f0f0ea')); for (let k = 0; k < 6; k++) pset(182 + (k % 3), 80 + (k >> 1), k % 2 ? hex('#ffd060') : hex('#ff8a2a')); disco(181, 84, 3, hex('#d8d4c8')); disco(187, 84, 3, hex('#c8c4b8'));
  // el reloj de pared (sin números: solo marcas)
  disco(214, 38, 9, hex('#2a2a2a')); disco(214, 38, 8, hex('#f4f2ea')); for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; pset(Math.round(214 + Math.cos(a) * 6.5), Math.round(38 + Math.sin(a) * 6.5), hex('#3a3a3a')); }
  // la puerta abierta al pasillo (el hueco queda vacío: por él pasa la gente)
  rect(203, 80, 233, 117, hex('#6a5a44')); rect(205, 82, 231, 117, B_VACIO);
  for (let y = 82; y <= 117; y++) for (let x = 205; x <= 231; x++) pset(x, y, B_VACIO);
  for (let y = 83; y <= 117; y++) { const u = (y - 83) / 34; rect(232, y, 233 + Math.round(4 * (1 - u * 0.1)), y, y % 9 === 0 ? hex('#7a5a36') : hex('#946c42')); } pset(236, 100, hex('#e8c840'));
  // los archivadores con la maqueta de cohete encima y el ventilador
  for (const [x0, x1] of [[240, 262], [264, 286]]) { rect(x0, 82, x1, 124, hex('#4a5048')); rect(x0 + 1, 83, x1 - 1, 123, hex('#7a8478'));
    for (let k = 0; k < 4; k++) { const y = 85 + k * 10; rect(x0 + 2, y, x1 - 2, y + 8, hex('#8a9488')); rect(x0 + 2, y + 8, x1 - 2, y + 8, hex('#5a6258')); rect(x0 + 2, y, x1 - 2, y, hex('#a8b2a6')); rect(Math.round((x0 + x1) / 2) - 3, y + 3, Math.round((x0 + x1) / 2) + 3, y + 4, hex('#c8ccc4')); rect(Math.round((x0 + x1) / 2) - 2, y + 1, Math.round((x0 + x1) / 2) + 2, y + 1, hex('#e8e4d0')); }
    rect(x1 - 2, 83, x1 - 1, 123, hex('#5a6258')); }
  { const mx = 251; rect(mx - 6, 80, mx + 6, 81, hex('#3a3a3a')); for (let y = 52; y <= 79; y++) { const w = y < 56 ? (y - 52) * 0.5 : y < 74 ? 2.4 : 3.4; for (let x = Math.round(mx - w); x <= Math.round(mx + w); x++) pset(x, y, x > mx ? hex('#c8c8c0') : (y > 60 && y < 64) || (y > 68 && y < 71) ? hex('#2a2a2a') : hex('#f4f4ee')); }
    linea(mx - 4, 74, mx - 6, 79, hex('#2a2a2a')); linea(mx + 4, 74, mx + 6, 79, hex('#2a2a2a')); pset(mx, 51, hex('#e8e8e0')); }
  // la estantería de carpetas (debajo de la zona de Atom)
  rect(290, 56, 318, 124, hex('#5a3c22')); rect(292, 58, 316, 123, hex('#3a2616'));
  for (const sy of [58, 80, 102]) { rect(292, sy + 20, 316, sy + 21, hex('#7a5430')); for (let x = 293; x < 316; x += 3) { const c = [hex('#2a4a8a'), hex('#8a2a2a'), hex('#2a6a3a'), hex('#c8a030'), hex('#5a5a6a')][(x * 7 + sy) % 5], al = 14 + ((x + sy) % 5); rect(x, sy + 20 - al, x + 1, sy + 19, c); pset(x, sy + 22 - al, b_mez(c, hex('#ffffff'), 0.4)); pset(x, sy + 16, hex('#e8e4d8')); } }
  // la mesa de acero con la máquina de escribir de bola y el teléfono
  b_sombra(R, 266, 151, 30, 3, 0.75);
  rect(236, 126, 300, 129, hex('#3a3e3a')); rect(237, 126, 299, 127, hex('#7a8a7a')); rect(238, 130, 268, 149, hex('#5a645a')); rect(239, 131, 267, 148, hex('#6a786a'));
  for (const y of [133, 140]) { rect(241, y, 265, y + 5, hex('#7a887a')); rect(250, y + 2, 256, y + 2, hex('#c8ccc4')); }
  rect(296, 130, 298, 150, hex('#3a3e3a')); rect(240, 149, 242, 150, hex('#2a2a2a'));
  rect(244, 117, 262, 125, hex('#2a4a6a')); rect(245, 118, 261, 121, hex('#3a6a9a')); rect(246, 123, 260, 124, hex('#1a2a3a')); rect(247, 112, 259, 117, hex('#f8f6ee')); for (let y = 113; y <= 116; y++) linea(249, y, 249 + ((y * 5) % 8), y, hex('#9a9aa4'));
  rect(278, 120, 290, 125, hex('#1e1e22')); rect(279, 118, 289, 119, hex('#2e2e34')); disco(284, 122, 2.5, hex('#c8c8cc')); pset(284, 122, hex('#1e1e22'));
  // el tablero de dibujo del centro: la mesa basculante, su pie, el papel y el flexo (el dibujo y la luz van vivos)
  b_sombra(R, 158, 156, 30, 2.5, 0.7);
  linea(158, 140, 158, 154, hex('#3a3a3a')); linea(159, 140, 159, 154, hex('#6a6a6a')); linea(136, 156, 180, 156, hex('#3a3a3a')); linea(140, 155, 176, 155, hex('#5a5a5a')); rect(134, 156, 138, 157, hex('#1a1a1a')); rect(178, 156, 182, 157, hex('#1a1a1a'));
  linea(150, 141, 166, 141, hex('#3a3a3a'));
  b_poli(R, [[118, 113], [192, 109], [197, 140], [121, 143]], (x, y) => b_rampa(b_P('#2a5a3a', '#3a6e48', '#4a8458'), 1 + (h(x, y, 124) - 0.5), x, y));   // el tablero (vinilo verde)
  b_poli(R, [[121, 143], [197, 140], [197, 142], [121, 145]], hex('#1e3a28'));
  b_poli(R, [[126, 116], [188, 113], [192, 137], [128, 139]], (x, y) => ((x + y) % 7 === 0 ? hex('#e8ecf0') : hex('#f6f8fa')));
  linea(122, 144, 196, 141, hex('#8a6a3a')); linea(122, 145, 196, 142, hex('#5a4224'));
  for (const [x, y] of [[127, 117], [186, 114], [129, 136], [189, 134]]) { pset(x, y, hex('#e8d890')); pset(x + 1, y, hex('#e8d890')); }
  // el taburete alto de dibujante
  b_sombra(R, 104, 157, 9, 1.6, 0.7);
  rect(98, 134, 110, 136, hex('#2a2a30')); rect(99, 133, 109, 133, hex('#5a5a64')); linea(104, 137, 104, 148, hex('#6a6a6a')); linea(97, 156, 104, 148, hex('#4a4a4a')); linea(111, 156, 104, 148, hex('#4a4a4a')); linea(100, 150, 108, 150, hex('#8a8a8a'));
}

function b_nasa(R, t, o, cam) {
  const u = Math.max(0, Math.min(1, o.plano ?? 0)), { rect, pset, linea, disco } = R;
  if (cam === 'cerca') return b_nasaCerca(R, t, o, u);
  // la vista de la ventana: cielo tramado, nubes, pinos, el cohete de exposición, la carretera con coches y visitantes
  R.recorte([16, 26, 102, 94]);
  for (let y = 26; y <= 94; y++) for (let x = 16; x <= 102; x++) pset(x, y, b_rampa(b_P('#5a96d0', '#74a8d8', '#94bce0', '#b8d0e4'), (y - 26) / 40 * 3 + (h(x >> 2, y >> 1, 125) - 0.5) * 0.4, x, y));
  for (const [x0, y, w, v, sem] of [[10, 34, 26, 1.5, 7], [70, 44, 20, 3, 8], [40, 30, 16, 5, 9]]) { const x = 16 + ((((x0 + t * v) % 130) + 130) % 130) - 20; b_nube(R, x, y, w, sem, b_P('#ffffff', '#e4ecf2', '#b8c8d8')); }
  for (let x = 16; x <= 102; x++) { const ht = 6 + Math.round(h(x >> 1, 3, 126) * 6 + Math.abs(Math.sin(x * 0.7)) * 3); for (let y = 76 - ht; y <= 78; y++) pset(x, y, (x + y) % 3 ? hex('#2a4a32') : hex('#3a5a3a')); }
  for (let y = 79; y <= 94; y++) for (let x = 16; x <= 102; x++) pset(x, y, y >= 85 && y <= 88 ? (y === 86 && x % 6 < 3 ? hex('#e8d870') : hex('#5a5a5e')) : (h(x, y, 127) < 0.2 ? hex('#5a8a3a') : hex('#6a9a42')));
  { const rx = 64; for (let y = 32; y <= 80; y++) { const w = y < 38 ? (y - 32) * 0.35 : 2.4; for (let x = Math.round(rx - w); x <= Math.round(rx + w); x++) pset(x, y, x > rx ? hex('#c8c8c4') : ((y > 46 && y < 51) || (y > 60 && y < 65)) && x < rx ? hex('#1e1e1e') : hex('#f6f6f2')); }
    linea(rx - 3, 74, rx - 6, 81, hex('#2a2a2a')); linea(rx + 3, 74, rx + 6, 81, hex('#2a2a2a')); for (let y = 40; y <= 80; y += 4) pset(rx + 7, y, hex('#8a3a2a')); linea(rx + 7, 38, rx + 7, 81, hex('#a84a3a')); }
  for (let k = 0; k < 2; k++) { const x = Math.round(((t * (14 + k * 6) + k * 60) % 140) - 20), y = 87 - k; const d = k ? -1 : 1, xx = d > 0 ? x : 120 - x;
    rect(xx - 4, y - 2, xx + 4, y, [hex('#c83a2a'), hex('#e8d8a0')][k]); rect(xx - 2, y - 3, xx + 2, y - 3, hex('#3a4a5a')); pset(xx - 3, y + 1, hex('#1a1a1a')); pset(xx + 3, y + 1, hex('#1a1a1a')); }
  for (let k = 0; k < 3; k++) { const x = Math.round(((t * 3 + k * 31) % 100) + 12), p = Math.floor(t * 4 + k) % 2; pset(x, 92, hex('#2a2a3a')); pset(x + 1 - p, 93, hex('#2a2a3a')); pset(x, 90, [hex('#e83a3a'), hex('#3a6ae8'), hex('#e8c83a')][k]); pset(x, 91, [hex('#e83a3a'), hex('#3a6ae8'), hex('#e8c83a')][k]); pset(x, 89, hex('#e0aa80')); }
  R.recorte(null);
  // el pasillo al otro lado de la puerta y quien pasa
  for (let y = 82; y <= 117; y++) for (let x = 205; x <= 231; x++) pset(x, y, y > 110 ? (h(x, y, 128) < 0.3 ? hex('#a89878') : hex('#b8a888')) : (x % 9 === 0 ? hex('#b8b4a0') : hex('#d0ccb8')));
  { const ciclo = t % 9, x = Math.round(196 + ciclo * 8); if (x > 196 && x < 240) { R.recorte([205, 82, 231, 117]); const p = Math.floor(t * 5) % 2;
      for (const [i, j, c] of [[0, -1, '#2a2a3a'], [1, -1, '#2a2a3a'], [0, -2, '#2a2a3a'], [2, -2, '#2a2a3a'], [0, -3, '#2a2a3a'], [2, -3, '#2a2a3a']]) pset(x + i + (j === -1 ? p : 0), 115 + j, hex(c));
      for (let j = 4; j <= 10; j++) for (let i = 0; i <= 2; i++) pset(x + i, 115 - j, hex('#f4f4f0')); pset(x + 1, 109, hex('#2a2a6a')); pset(x + 1, 108, hex('#2a2a6a'));
      for (let j = 11; j <= 13; j++) for (let i = 0; i <= 2; i++) pset(x + i, 115 - j, j === 13 ? hex('#3a2a1a') : hex('#e0aa80')); pset(x + 3, 107, hex('#e8e4d8')); pset(x + 3, 106, hex('#e8e4d8')); R.recorte(null); } }
  // el fondo fijo
  b_volcar(R, b_capa(R, 'quebar-nasa', () => b_nasaFija(R)), 0, 179);
  // el fluorescente que zumba y parpadea, y su luz
  { const on = !(Math.sin(t * 23) > 0.92 && Math.sin(t * 1.7) > 0.4); rect(196, 4, 258, 8, hex('#8a8a84')); rect(197, 5, 257, 7, on ? hex('#fffff0') : hex('#c8c8bc')); rect(197, 8, 257, 8, on ? hex('#e8e8d8') : hex('#a8a89c')); }
  // el reloj: las agujas y el segundero
  { const mn = t * 0.1, sg = t * Math.PI * 2 / 60 * 6; linea(214, 38, Math.round(214 + Math.cos(mn - 1.2) * 4), Math.round(38 + Math.sin(mn - 1.2) * 4), hex('#1a1a1a')); linea(214, 38, Math.round(214 + Math.cos(mn * 0.08 + 2.4) * 3), Math.round(38 + Math.sin(mn * 0.08 + 2.4) * 3), hex('#1a1a1a'));
    linea(214, 38, Math.round(214 + Math.cos(sg - Math.PI / 2) * 6), Math.round(38 + Math.sin(sg - Math.PI / 2) * 6), hex('#d83a2a')); pset(214, 38, hex('#d83a2a')); }
  // el ventilador del archivador que oscila
  { const fx = 275, fy = 72, a = Math.sin(t * 0.8) * 0.8, rx = Math.max(1.5, 6 * Math.cos(a)); rect(fx - 3, 79, fx + 3, 81, hex('#3a4a5a')); linea(fx, 78, fx, 74, hex('#5a6a7a'));
    for (let y = -6; y <= 6; y++) for (let x = -6; x <= 6; x++) { const d = Math.hypot(x / (rx / 6), y); if (d > 6.2) continue; const xx = fx + x, yy = fy + y; if (d > 5.4 || (d < 5 && (Math.round(Math.atan2(y, x) * 3 + t * 30) % 3 === 0) && d > 1.5)) pset(xx, yy, d > 5.4 ? hex('#6a7a8a') : hex('#a8b8c8')); else if (d <= 1.5) pset(xx, yy, hex('#3a4a5a')); }
    for (let k = 0; k < 3; k++) { const uu = ((t * 1.5 + k / 3) % 1), xx = Math.round(fx - 8 - uu * 14), yy = Math.round(fy - 2 + k * 2 + Math.sin(uu * 6 + t) * 1); if (uu < 0.8) pset(xx, yy, hex('#e8ecee')); } }
  // la taza de café humeante sobre la mesa de acero
  { rect(268, 120, 273, 125, hex('#f0ece0')); rect(273, 121, 274, 123, hex('#d8d4c8')); rect(269, 120, 272, 120, hex('#5a3a1a'));
    for (let k = 0; k < 6; k++) { const uu = ((t * 0.6 + k / 6) % 1), xx = Math.round(270 + Math.sin(uu * 7 + t * 2) * 1.5 + uu * 2), yy = Math.round(118 - uu * 12); if (uu * 1.2 < 1 - b_bay(xx, yy) * 0.5) pset(xx, yy, b_mez(R.pget(xx, yy), hex('#ffffff'), 0.6 - uu * 0.4)); } }
  // el papel del tablero: la nave que se dibuja, el paralelógrafo y el flexo con su luz
  const lap = b_naveBlumrich(R, 158, 126, 0.24, u, [127, 114, 190, 137], { c: hex('#8ab4e0'), g: hex('#2a2a3a'), d: hex('#8a98b8') });
  { const px = lap[0] + 4, py = lap[1] + 4; linea(122, 112, px - 6, py - 6, hex('#9a9a9a')); linea(px - 6, py - 6, px, py, hex('#7a7a7a')); rect(px - 1, py - 1, px + 1, py + 1, hex('#3a3a3a')); linea(px, py, px + 14, py - 1, hex('#e8d8a0')); linea(px, py, px - 1, py + 10, hex('#e8d8a0')); }
  { const lx = 186, ly = 92; linea(192, 110, 198, 98, hex('#3a3a3a')); linea(198, 98, lx + 2, ly + 2, hex('#3a3a3a')); linea(193, 110, 199, 98, hex('#6a6a6a'));
    b_poli(R, [[lx - 6, ly + 6], [lx + 2, ly - 2], [lx + 6, ly + 2], [lx - 2, ly + 10]], hex('#c83a2a')); linea(lx - 6, ly + 6, lx - 2, ly + 10, hex('#fff8d0'));
    for (let y = ly + 9; y < 138; y++) for (let x = 140; x < 196; x++) { const dd = Math.abs(x - (lx - 6) + (y - ly - 9) * 0.9) / (4 + (y - ly) * 0.55); if (dd < 1 && (1 - dd) * 0.55 > b_bay(x, y)) pset(x, y, b_mez(R.pget(x, y), hex('#fff4c0'), 0.3)); } }
  return { encuadre: 'nasa', camara: 'general', suelo: 158, libre: [24, 120], tablero: [126, 113, 192, 139], lapiz: lap, puesto: [206, 158], taburete: [104, 156], pared: 6, puerta: [205, 82, 231, 117], ventana: [16, 26, 102, 94] };
}

// el tablero de frente (cámara 'cerca'): el papel con su cuadrícula y la nave grande
function b_nasaCercaFija(R) {
  const { rect, pset, linea, disco } = R;
  // la pared detrás (lisa y tranquila arriba a la derecha, con grano) y la persiana con el sol a la derecha
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const n = h(x >> 1, y >> 1, 130) * 0.5 + h(x, y, 131) * 0.5; pset(x, y, b_rampa(b_P('#b8b29a', '#c8c2a8', '#d4ceb4', '#dcd6bc'), 1.8 + (n - 0.5) * 0.9 - y / 180 * 0.8, x, y)); }
  rect(256, 58, 316, 146, hex('#8a8e94')); rect(258, 60, 314, 144, hex('#a8acb2'));
  for (let y = 61; y <= 143; y++) { const slat = (y - 61) % 4; rect(259, y, 313, y, slat === 0 ? hex('#7a7a70') : slat === 1 ? hex('#fff6d8') : slat === 2 ? hex('#ece4c8') : hex('#c8c0a4')); }
  linea(270, 61, 270, 143, hex('#d8d0b8')); linea(302, 61, 302, 143, hex('#d8d0b8'));
  rect(252, 146, 320, 150, hex('#c8c4b4')); rect(252, 150, 320, 151, hex('#7a7464'));
  // el tablero: el canto de madera, el vinilo verde y el papel con la cuadrícula azul, el margen y el cajetín
  rect(30, 22, 252, 156, hex('#5a3c22')); rect(32, 24, 250, 154, hex('#8a6038'));
  for (let y = 26; y <= 152; y++) for (let x = 34; x <= 248; x++) pset(x, y, b_rampa(b_P('#2a5a3a', '#3a6e48', '#4a8458'), 1 + (h(x >> 1, y >> 1, 132) - 0.5) * 0.9, x, y));
  for (let y = 32; y <= 140; y++) for (let x = 46; x <= 238; x++) { const g = (x - 46) % 8 === 0 || (y - 32) % 8 === 0; pset(x, y, g ? hex('#dce6f0') : ((h(x, y, 133) < 0.04) ? hex('#eef0f2') : hex('#f8f8f6'))); }
  linea(46, 141, 238, 141, hex('#c8c8c4')); linea(239, 32, 239, 141, hex('#c8c8c4'));
  rect(50, 36, 234, 36, hex('#5a5a6a')); rect(50, 136, 234, 136, hex('#5a5a6a')); rect(50, 36, 50, 136, hex('#5a5a6a')); rect(234, 36, 234, 136, hex('#5a5a6a'));
  rect(194, 120, 234, 136, hex('#f8f8f6')); linea(194, 120, 234, 120, hex('#5a5a6a')); linea(194, 120, 194, 136, hex('#5a5a6a')); linea(194, 128, 234, 128, hex('#8a8a9a')); linea(214, 120, 214, 136, hex('#8a8a9a'));
  for (const [y, x0, x1] of [[123, 197, 210], [125, 197, 206], [131, 217, 230], [133, 217, 226]]) linea(x0, y, x1, y, hex('#a8a8b4'));
  for (const [x, y] of [[44, 30], [232, 30], [44, 134], [232, 134]]) { rect(x, y, x + 7, y + 3, hex('#e8dca0')); rect(x, y + 3, x + 7, y + 3, hex('#c8bc80')); }
  // el canto inferior del tablero y su sombra
  rect(30, 156, 252, 158, hex('#3a2616'));
  for (let y = 159; y < 180; y++) for (let x = 0; x < 320; x++) pset(x, y, b_rampa(b_P('#4a3a2a', '#5a4632', '#6a543c'), 1 + (h(x >> 2, y, 134) - 0.5) - (y < 163 ? 0.8 : 0), x, y));
  // la planta de la ventana (un potos que cuelga) y una regla T apoyada
  rect(276, 138, 290, 146, hex('#a84a2a')); rect(276, 138, 290, 139, hex('#c86a3a'));
  for (let k = 0; k < 9; k++) { const x = 274 + k * 2, y = 136 - (k % 3) * 2; disco(x, y, 2, k % 2 ? hex('#3a7a3a') : hex('#4a9a42')); pset(x - 1, y - 1, hex('#7ac85a')); }
  for (let y = 140; y < 160; y++) { pset(272 - (y - 140) * 0.1, y, hex('#3a7a3a')); if (y % 4 === 0) pset(271, y, hex('#4a9a42')); }
  linea(254, 40, 254, 156, hex('#e8d8a0')); linea(255, 40, 255, 156, hex('#c8b880')); rect(250, 36, 259, 40, hex('#8a6a3a'));
}

function b_nasaCerca(R, t, o, u) {
  const { rect, pset, linea } = R;
  b_volcar(R, b_capa(R, 'quebar-nasa-cerca', () => b_nasaCercaFija(R)), 0, 179);
  // el polvo que flota en el sol de la persiana
  for (let k = 0; k < 7; k++) { const x = Math.round(262 + ((h(k, 1, 135) * 50 + t * (2 + k % 3)) % 50)), y = Math.round(64 + ((h(k, 2, 135) * 76 + t * 1.5 * (k % 2 ? 1 : -1)) % 76 + 76) % 76); if (Math.sin(t * 2 + k) > -0.3) pset(x, y, hex('#fffef0')); }
  // la luz del flexo sobre el papel (tramada, desde arriba a la izquierda)
  for (let y = 32; y <= 140; y++) for (let x = 46; x <= 238; x++) { const g = 1 - Math.hypot((x - 60) / 190, (y - 50) / 140); if (g > 0.3 && (g - 0.3) * 1.1 > b_bay(x, y) + 0.2) pset(x, y, b_mez(R.pget(x, y), hex('#fff6d8'), 0.35)); }
  // la nave
  const lap = b_naveBlumrich(R, 140, 86, 0.8, u, [47, 37, 233, 135]);
  // el paralelógrafo: los brazos desde la esquina, el cabezal y las dos reglas, que siguen al lápiz
  { const hx = Math.max(60, lap[0] - 20), hy = Math.min(124, lap[1] + 14), ex = Math.round((34 + hx) / 2 + 10), ey = Math.round((22 + hy) / 2 - 10);
    linea(34, 28, ex, ey, hex('#8a8a90')); linea(35, 28, ex + 1, ey, hex('#c8c8d0')); linea(ex, ey, hx, hy, hex('#8a8a90')); linea(ex + 1, ey, hx + 1, hy, hex('#c8c8d0'));
    R.disco(ex, ey, 2, hex('#5a5a60')); R.disco(hx, hy, 4, hex('#4a4a50')); R.disco(hx, hy, 3, hex('#9a9aa0')); pset(hx - 1, hy - 1, hex('#e8e8f0'));
    b_poli(R, [[hx + 3, hy - 2], [hx + 40, hy - 2], [hx + 40, hy + 2], [hx + 3, hy + 2]], (x, y) => (y === Math.round(hy - 2) ? hex('#fff4c8') : (x % 4 === 0 ? hex('#8a7a40') : hex('#e8d890'))), 0.95);
    b_poli(R, [[hx - 2, hy - 32], [hx + 2, hy - 32], [hx + 2, hy - 3], [hx - 2, hy - 3]], (x, y) => (x === Math.round(hx - 2) ? hex('#fff4c8') : (y % 4 === 0 ? hex('#8a7a40') : hex('#e8d890'))), 0.95); }
  // el flexo (arriba a la izquierda, fuera de la barra del año)
  { linea(0, 62, 10, 50, hex('#3a3a3a')); linea(0, 63, 10, 51, hex('#6a6a6a')); b_poli(R, [[4, 50], [18, 44], [24, 54], [10, 60]], hex('#c83a2a')); linea(10, 60, 24, 54, hex('#fff8d0')); linea(11, 59, 23, 54, hex('#ffe890')); pset(16, 46, hex('#e86a5a')); }
  // las virutas de goma de borrar que tiemblan con la mano, y una mina rota
  for (let k = 0; k < 5; k++) pset(Math.round(lap[0] - 12 + k * 3 + Math.sin(t * 3 + k) * 0.5), lap[1] + 8 + (k % 2), hex('#c87a8a'));
  // el lápiz en el trazo (la escena pone la mano canónica encima, en lapiz + [4, −4]); o.lapiz: false lo quita
  if (o.lapiz !== false && u > 0 && u < 1) { linea(lap[0] + 1, lap[1] - 1, lap[0] + 11, lap[1] - 11, hex('#e8c030')); linea(lap[0] + 2, lap[1] - 1, lap[0] + 12, lap[1] - 11, hex('#b8901a')); pset(lap[0], lap[1], hex('#2a2a2a')); pset(lap[0] + 1, lap[1] - 1, hex('#e8c8a0')); }
  return { encuadre: 'nasa', camara: 'cerca', suelo: 176, libre: [258, 316], tablero: [46, 32, 238, 140], lapiz: lap, mano: [lap[0] + 4, lap[1] - 4], ventana: [258, 60, 314, 144] };
}

const c_pqP = pal({
  // el cielo de la selva húmeda y sus nubes
  cielo0: '#3e8ccc', cielo1: '#5aa2d6', cielo2: '#7cb8de', cielo3: '#a2cee2', cielo4: '#c6e2e2', nubeL: '#ffffff', nube: '#e6eef0', nubeS: '#b8ccd6', nubeSS: '#98b0c0', halo: '#fff6d0', sol: '#fffbe8',
  // las sierras lejanas y la selva
  lej0: '#8ab8b4', lej1: '#78a8a2', lej2: '#6a9a94', med0: '#5a9478', med1: '#4a8468', med2: '#3a7458', s0: '#0e2e1c', s1: '#164024', s2: '#1e5030', s3: '#2a6a3a', s4: '#3e8a44', s5: '#62aa4e', s6: '#94c860',
  // la caliza, el musgo, el estuco
  c0: '#3a3830', c1: '#55524a', c2: '#706c60', c3: '#8c887a', c4: '#a8a492', c5: '#c4c0ac', c6: '#dcd8c4', musgo: '#4e7034', musgoL: '#76944a', estuco: '#a84a3a', estucoS: '#7a3428', hueco: '#14110e', huecoL: '#2a2420',
  // la tierra, la hierba, la ceiba
  t0: '#4e3a26', t1: '#6a4e32', t2: '#8a6a44', t3: '#a88a5a', t4: '#c4a878', h0: '#2e5a24', h1: '#3e7430', h2: '#58903c', h3: '#78ac4a', h4: '#a0c860', ceiba: '#a8a89a', ceibaS: '#7a7a6e', ceibaL: '#cacabc',
  // el campamento
  lona: '#cabc8e', lonaS: '#9a8c62', lonaL: '#e4d8aa', mad: '#8a6038', madS: '#5e3e22', madL: '#b08048', metal: '#8a929a', metalS: '#5a6068', metalL: '#c8d0d6', rojo: '#c8402a', azul: '#2a5ac8', amarillo: '#f0c838',
  perro: '#b8844a', perroS: '#86582e', humo: '#d8d8d0', humoS: '#a8a8a2', fuego: '#ff7a22', fuegoL: '#ffd860', fuegoS: '#c83a14', piel: '#b07a4e', camisa: '#e8e4d4', mono: '#2a1e16', monoL: '#4a3424',
  // dentro: la escalera, la cripta
  i0: '#0c0a0a', i1: '#1a1614', i2: '#2a2622', i3: '#3e3a32', i4: '#565246', i5: '#726c5e', i6: '#8e887a', i7: '#aca496', luzC: '#ffd890', luzF: '#ffe8b8', sal: '#c8ccc4', gota: '#b8d8e8', gotaS: '#6a8a9a', mota: '#a89a7a', motaL: '#f0e0b0',
  cr0: '#0a0c12', cr1: '#141820', cr2: '#1e2430', cr3: '#2a3240', cr4: '#3a4250', cr5: '#4e5664', cr6: '#666e7a', cr7: '#848a94', cr8: '#a2a6ac',
  // el taller de noche
  n0: '#060814', n1: '#0c1024', n2: '#141a34', n3: '#1e2646', n4: '#2a3458', est: '#c8d0f0', luna: '#f0ecd8', lunaS: '#c8c0a8', palo: '#6a4628', paloS: '#462c18', paloL: '#94683c', palma: '#8a7438', palmaS: '#5e4c22', palmaL: '#b89a50', cuerda: '#c8a870',
  suelT: '#7a5434', suelTS: '#563a22', suelTL: '#a8784a', luci: '#d8ff7a',
});

const c_pqB4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

// el umbral de la trama de Bayer (0–1) de un píxel
const c_pqU = (x, y) => (c_pqB4[((y & 3) << 2) | (x & 3)] + 0.5) / 16;

// un tono de una rampa con decimales, tramado con Bayer (así los degradados no hacen franjas)
const c_pqTono = (rampa, v, x, y) => { let i = Math.floor(v); if (v - i > c_pqU(x, y)) i++; return rampa[i < 0 ? 0 : i >= rampa.length ? rampa.length - 1 : i]; };

// mezcla de dos colores (0 = a, 1 = b)
const c_pqMez = (a, b, u) => { const r = (a & 255) + ((b & 255) - (a & 255)) * u, g = ((a >> 8) & 255) + (((b >> 8) & 255) - ((a >> 8) & 255)) * u, bl = ((a >>> 16) & 255) + (((b >>> 16) & 255) - ((a >>> 16) & 255)) * u; return (0xff000000 | (Math.round(bl) << 16) | (Math.round(g) << 8) | Math.round(r)) >>> 0; };

// aclara un color hacia la luz (a 0–1), conservando su dibujo
const c_pqAclara = (c, a, luz) => { const f = 1 + a * 1.1, r = Math.min(255, (c & 255) * f), g = Math.min(255, ((c >> 8) & 255) * f), b = Math.min(255, ((c >>> 16) & 255) * f); return c_pqMez((0xff000000 | (Math.round(b) << 16) | (Math.round(g) << 8) | Math.round(r)) >>> 0, luz, a * 0.35); };

// la zona de Atom y la barra del año: ahí lo que pasa se queda suave
const c_pqCalma = (x, y) => (x > 270 && y < 48) || (x > 16 && x < 174 && y < 18);

// los fondos fijos: uno por lienzo y clave, pintado una vez (transparente donde queda c_pqVACIO)
const c_pqCACHE = new WeakMap(), c_pqVACIO = 0x01020304;

function c_pqFijo(R, clave, dibuja, transp = false) {
  let m = c_pqCACHE.get(R); if (!m) c_pqCACHE.set(R, (m = {}));
  if (!m[clave]) { const b = R.nuevo(); if (transp) b.fill(c_pqVACIO); const prev = R.usar(b); dibuja(); R.usar(prev); m[clave] = b; }
  return m[clave];
}

// pega un fondo fijo transparente encima de lo que hay
function c_pqPegar(R, b) { const B = R.buf; for (let i = 0; i < 57600; i++) { const c = b[i]; if (c !== c_pqVACIO) B[i] = c; } }

// una nube de tres tonos (sombra abajo, cuerpo, luz arriba) hecha de bultos; en la zona de Atom y del año, suave
function c_pqNube(R, cx, cy, w, k, T = [c_pqP.nubeL, c_pqP.nube, c_pqP.nubeS]) {
  const n = 3 + (k % 3), bs = [];
  for (let i = 0; i < n; i++) { const u = n === 1 ? 0 : i / (n - 1) - 0.5; bs.push([u * w * 0.8, -Math.cos(u * 2.6) * w * 0.16 + (h(k, i, 711) - 0.5) * 2, w * (0.2 + 0.16 * Math.cos(u * 2.2)) * (0.8 + h(k, i, 712) * 0.4)]); }
  const pon = (c, a) => (X, Y) => (c_pqCalma(X, Y) ? c_pqMez(R.pget(X, Y), c, a * 0.35) : c);
  for (const [dx, dy, r] of bs) R.disco(cx + dx + 1, cy + dy + 1.5, r, pon(T[2], 1));
  R.rect(Math.round(cx - w * 0.42), Math.round(cy + 1), Math.round(cx + w * 0.42), Math.round(cy + 2), T[2]);
  for (const [dx, dy, r] of bs) R.disco(cx + dx, cy + dy, r * 0.94, pon(T[1], 1));
  for (const [dx, dy, r] of bs) R.disco(cx + dx - r * 0.25, cy + dy - r * 0.3, r * 0.55, pon(T[0], 1));
}

// una copa de árbol redonda de tres tonos (sombra, cuerpo, luz arriba a la izquierda) con hojas sueltas en el borde
function c_pqCopa(R, x, y, r, T, k) {
  R.disco(x + 1, y + 1, r, T[0]); R.disco(x, y, r * 0.9, T[1]); R.disco(x - r * 0.3, y - r * 0.32, r * 0.5, T[2]);
  for (let i = 0; i < r * 1.6; i++) { const a = h(k, i, 713) * 6.28, d = r * (0.6 + h(k, i, 714) * 0.45); R.pset(x + Math.cos(a) * d, y + Math.sin(a) * d, h(k, i, 715) < 0.5 ? T[0] : T[2]); }
}

// una hoja grande de selva (de primer plano): el pecíolo de (x0, y0) a la punta (x1, y1), con su nervio y sus cortes
function c_pqHoja(R, x0, y0, x1, y1, k) {
  const P = c_pqP, L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, nx = -uy, ny = ux;
  for (let i = 0; i <= L; i++) { const u = i / L, wdt = Math.sin(u * 3.1416) ** 0.8 * L * 0.32, cx = x0 + ux * i, cy = y0 + uy * i;
    for (let j = -wdt; j <= wdt; j += 0.5) { const corte = Math.abs(j) > wdt * 0.55 && ((i + (j > 0 ? 2 : 0)) % 6 < 1); if (corte) continue; const c = Math.abs(j) < 0.7 ? P.s5 : j < 0 ? (Math.abs(j) > wdt - 1 ? P.s2 : P.s4) : (Math.abs(j) > wdt - 1 ? P.s0 : P.s3); R.pset(cx + nx * j, cy + ny * j, c); } }
}

// la antorcha: el palo, el cuenco de resina y la llama que tiembla (x, y: la base de la llama); n: semilla
function c_pqAntorcha(R, x, y, t, n) {
  const P = c_pqP; R.rect(x - 1, y, x + 1, y + 12, P.paloS); R.rect(x - 1, y, x - 1, y + 12, P.palo); R.rect(x - 3, y - 1, x + 3, y + 1, P.c1); R.rect(x - 3, y - 1, x + 3, y - 1, P.c3);
  const a = Math.sin(t * 11 + n) * 1.2 + Math.sin(t * 17 + n * 2) * 0.8, al = 9 + Math.round(Math.sin(t * 7 + n) * 1.5);
  for (let j = 0; j < al; j++) { const u = j / al, wd = Math.round((1 - u) * 3.2 + 0.3), cx = Math.round(x + a * u * 1.5); for (let i = -wd; i <= wd; i++) R.pset(cx + i, y - 2 - j, Math.abs(i) >= wd ? P.fuegoS : u < 0.45 && Math.abs(i) < wd - 1 ? P.fuegoL : P.fuego); }
  if (Math.sin(t * 5 + n) > 0.6) R.pset(x + Math.round(a), y - al - 4, P.fuegoL);
}

// aclara un disco de luz (x, y, r) con la luz dada, por píxel (una lámpara, una antorcha, el haz de una linterna)
function c_pqLuz(R, x, y, r, fuerza, luz, aplast = 1) {
  const B = R.buf, x0 = Math.max(0, Math.floor(x - r)), x1 = Math.min(319, Math.ceil(x + r)), y0 = Math.max(0, Math.floor(y - r * aplast)), y1 = Math.min(179, Math.ceil(y + r * aplast));
  for (let Y = y0; Y <= y1; Y++) for (let X = x0; X <= x1; X++) { const d = Math.hypot(X - x, (Y - y) / aplast) / r; if (d >= 1) continue; const a = (1 - d) ** 1.6 * fuerza; if (a > 0.04 + c_pqU(X, Y) * 0.06) B[Y * 320 + X] = c_pqAclara(B[Y * 320 + X], a, luz); }
}

// un peón pequeño de la excavación (6 px de cuerpo, camisa clara, sombrero) que anda y lleva un cesto
function c_pqPeon(R, x, y, t, dir, k) {
  const P = c_pqP, p = Math.floor(t * 6 + k) % 2; x = Math.round(x); y = Math.round(y);
  R.pset(x - 1 + p, y, P.t0); R.pset(x + 1 - p, y, P.t0); R.rect(x - 1, y - 3, x + 1, y - 1, P.camisa); R.pset(x + 1, y - 3, P.lonaS);
  R.pset(x, y - 4, P.piel); R.rect(x - 1, y - 5, x + 1, y - 5, P.lonaS); R.rect(x - 2 * dir, y - 4, x - 2 * dir, y - 3, P.mad); R.pset(x - 3 * dir, y - 4, P.madS);
}

function c_pqTemplo(R, t, o) {
  const P = c_pqP, hor = 112;
  // el cielo: un degradado tramado de cinco azules, con el halo del sol
  R.copiar(c_pqFijo(R, 'pq-cielo', () => {
    const T = [P.cielo0, P.cielo1, P.cielo2, P.cielo3, P.cielo4];
    for (let y = 0; y < hor; y++) for (let x = 0; x < 320; x++) { const v = (y / hor) ** 0.9 * 4.2 + (h(x >> 3, y >> 2, 720) - 0.5) * 0.3; R.pset(x, y, c_pqTono(T, v, x, y)); }
    const [sx, sy, sr] = [236, 26, 7];
    for (let y = sy - 22; y <= sy + 22; y++) for (let x = sx - 22; x <= sx + 22; x++) { const d = Math.hypot(x - sx, y - sy); if (d > sr && d < 22 && c_pqU(x, y) < ((22 - d) / 15) ** 2) R.pset(x, y, c_pqMez(R.pget(x, y), P.halo, 0.5)); }
    R.disco(sx, sy, sr + 1, P.halo); R.disco(sx, sy, sr, P.sol); R.disco(sx - 2, sy - 2, sr * 0.5, hex('#ffffff'));
  }));
  // las nubes, en tres capas a tres velocidades (las lejanas, bajas y pequeñas; las cercanas, altas y grandes)
  for (const [n, vel, yb, w, sem, T] of [[7, 1.1, 74, 16, 0, [P.nube, P.cielo4, P.nubeS]], [5, 2.4, 52, 26, 10, [P.nubeL, P.nube, P.nubeS]], [3, 4.2, 30, 38, 20, [P.nubeL, P.nube, P.nubeSS]]])
    for (let i = 0; i < n; i++) { const x = ((h(i, 1, 721 + sem) * 400 + t * vel) % 420) - 50, y = yb + (h(i, 2, 721 + sem) - 0.5) * 12; c_pqNube(R, x, y, w * (0.7 + h(i, 3, 721 + sem) * 0.6), i + sem, T); }
  // el paisaje fijo: sierras, selva, ceibas, la pirámide con su templo, el claro y el campamento
  c_pqPegar(R, c_pqFijo(R, 'pq-templo', () => c_pqTemploFijo(R), true));
  // los guacamayos que cruzan por delante de la selva lejana
  for (let k = 0; k < 2; k++) { const u = ((t * 0.07 + k * 0.5) % 1), x = Math.round(-30 + u * 380), y = Math.round(62 + k * 10 + Math.sin(u * 9 + k) * 5), al = Math.floor(t * 7 + k * 3) % 2;
    for (const dx of [0, 7]) { const xx = x + dx + k * 3, yy = y + (dx ? 2 : 0); R.rect(xx, yy, xx + 3, yy + 1, P.rojo); R.pset(xx + 4, yy, P.amarillo); R.pset(xx + 4, yy - 1, P.c6); R.linea(xx - 1, yy + 1, xx - 5, yy + 2, P.rojo); R.linea(xx - 1, yy + 2, xx - 4, yy + 3, P.azul);
      R.linea(xx + 1, yy, xx - 1, yy + (al ? -3 : 3), P.azul); R.pset(xx + 2, yy + (al ? -2 : 2), P.amarillo); } }
  // las lianas que cuelgan de las ceibas y se mecen
  for (const [lx, ly, L, k] of [[18, 46, 44, 0], [52, 48, 60, 1], [70, 46, 36, 2], [244, 70, 40, 3], [286, 70, 52, 4]]) {
    let px = lx, py = ly; for (let i = 1; i <= L; i++) { const m = Math.sin(t * 0.9 + k) * (i / L) ** 1.5 * 3, x = lx + m + Math.sin(i * 0.15 + k) * 1.5, y = ly + i; R.linea(px, py, x, y, P.s1); if (i % 5 === 0) R.pset(x + (i % 10 ? 1 : -1), y, P.s4); px = x; py = y; } }
  // los monos aulladores en la ceiba de la izquierda: uno se rasca, el otro aúlla de vez en cuando
  for (const [mx, my, k] of [[24, 46, 0], [60, 45, 1]]) { const au = k === 1 && (t % 6) < 1.6, b = Math.round(Math.sin(t * 2 + k) * 0.6);
    R.rect(mx - 2, my - 4 + b, mx + 2, my, P.mono); R.rect(mx - 1, my - 4 + b, mx, my - 2 + b, P.monoL); R.disco(mx + 2, my - 6 + b - (au ? 1 : 0), 2, P.mono); R.pset(mx + 3, my - 6 + b - (au ? 1 : 0), P.piel);
    if (au) { R.pset(mx + 4, my - 7 + b, P.hueco); R.pset(mx + 4, my - 6 + b, P.hueco); const r = 2 + ((t * 4) % 3); for (let a = -0.9; a < 0.9; a += 0.3) R.pset(mx + 5 + Math.cos(a) * r, my - 7 + Math.sin(a) * r, P.c6); }
    let tx = mx - 2, ty = my; for (let i = 1; i < 8; i++) { const x = mx - 2 - Math.sin(i * 0.5 + t * (k ? 1.3 : 0.8)) * 2, y = my + i; R.linea(tx, ty, x, y, P.mono); tx = x; ty = y; } R.pset(tx + 1, ty, P.mono); }
  // los peones de la excavación que suben y bajan con cestos por las cornisas y la escalinata
  for (const [nivel, k, vel] of [[1, 0, 9], [3, 1, 7], [5, 2, 8], [7, 3, 6]]) { const y = 151 - nivel * 10, hw = 68 - nivel * 4 - 6, u = Math.sin(t * vel / hw + k * 2), x = 160 + u * hw, dir = Math.cos(t * vel / hw + k * 2) > 0 ? 1 : -1; if (Math.abs(x - 160) > 20) c_pqPeon(R, x, y, t, dir, k); }
  { const u = ((t * 0.08) % 1), sube = u < 0.5, f = sube ? u * 2 : 2 - u * 2, y = 160 - f * 88; c_pqPeon(R, 155 + Math.round(f * 2), y, t, sube ? 1 : -1, 9); }
  // la fogata del campamento: la llama, el cazo y el humo que sube y se deshace
  { const fx = 230, fy = 161; for (let i = -3; i <= 3; i += 2) R.linea(fx + i, fy, fx + i * 0.3, fy - 2, P.madS);
    for (let j = 0; j < 5; j++) { const w2 = 3 - Math.floor(j * 0.7), a = Math.round(Math.sin(t * 13 + j) * 0.8); R.rect(fx - w2 + a, fy - 2 - j, fx + w2 + a, fy - 2 - j, j < 2 ? P.fuegoL : P.fuego); }
    R.linea(fx - 5, fy - 12, fx + 5, fy - 12, P.metalS); R.linea(fx - 5, fy - 12, fx - 5, fy, P.madS); R.linea(fx + 5, fy - 12, fx + 5, fy, P.madS); R.rect(fx - 3, fy - 10, fx + 3, fy - 6, P.metalS); R.rect(fx - 3, fy - 10, fx + 3, fy - 10, P.metalL);
    for (let k = 0; k < 7; k++) { const u = ((t * 0.25 + k / 7) % 1), x = fx + Math.sin(t * 0.8 + k * 1.3) * 2 + u * 14, y = fy - 12 - u * 40, r = 1.2 + u * 3; if (y > 50) R.disco(x, y, r, (X, Y) => (((X + Y) & 1) || u < 0.3 ? (u < 0.5 ? P.humo : P.humoS) : R.pget(X, Y))); } }
  // el perro que duerme a la sombra de la lona (respira y mueve una oreja)
  { const px = 262, py = 161, r = Math.sin(t * 2.2) > 0 ? 1 : 0; R.rect(px - 6, py - 3 - r, px + 4, py, P.perro); R.rect(px - 6, py - 1, px + 4, py, P.perroS); R.disco(px + 6, py - 2, 2.5, P.perro); R.pset(px + 8, py - 1, P.hueco);
    R.pset(px + 5, py - 5 + (Math.floor(t * 0.7) % 4 === 0 ? 1 : 0), P.perroS); R.linea(px - 7, py - 1, px - 10, py - 3 + Math.round(Math.sin(t)), P.perro); if (Math.floor(t * 1.5) % 3 === 0) R.pset(px + 10, py - 6 - Math.floor(t * 3) % 3, P.c5); }
  // las mariposas azules del claro
  for (let k = 0; k < 3; k++) { const x = Math.round(40 + k * 70 + Math.sin(t * 0.7 + k * 2) * 24), y = Math.round(150 + Math.sin(t * 1.3 + k) * 6 - k * 3), a = Math.floor(t * 9 + k) % 2; R.pset(x, y, P.hueco); R.pset(x - 1, y - a, P.azul); R.pset(x + 1, y - a, P.azul); if (!a) { R.pset(x - 1, y - 1, hex('#6aa0ff')); R.pset(x + 1, y - 1, hex('#6aa0ff')); } }
  // la niebla baja que se arrastra entre los árboles (más rala delante de la pirámide)
  { const B = R.buf; for (let y = 122; y < 152; y++) { const fy = 1 - Math.abs(y - 137) / 15; for (let x = 0; x < 320; x++) {
    const d = fy * (0.55 + 0.45 * Math.sin(x * 0.03 + t * 0.25 + Math.sin(y * 0.2) * 0.8)) * (x > 100 && x < 220 ? 0.45 : 1);
    if (d > 0.18 && c_pqU(x + Math.floor(t * 3), y) < d * 0.55) B[y * 320 + x] = c_pqMez(B[y * 320 + x], P.cielo4, 0.45); } } }
  // las copas que brillan al moverse con el aire
  for (let k = 0; k < 24; k++) { const x = Math.round(h(k, 1, 722) * 320), y = Math.round(96 + h(k, 2, 722) * 50); if ((x < 92 || x > 228) && Math.sin(t * 2.4 + k * 1.7) > 0.7) R.pset(x, y, P.s6); }
  return { suelo: 166, libre: [20, 236], horizonte: hor, sol: [236, 26], piramide: [92, 228, 70, 160], escalinata: [145, 175, 70, 160], templo: [124, 196, 25, 70], puertaTemplo: [156, 59, 164, 70], campamento: [236, 316, 162], fogata: [230, 161] };
}

// la pirámide y todo lo fijo del templo (en un búfer transparente: el cielo queda vacío)
function c_pqTemploFijo(R) {
  const P = c_pqP, { pset, rect, linea, disco, poligono } = R;
  const L = [P.lej2, P.lej1, P.lej0], M = [P.med2, P.med1, P.med0], S = [P.s0, P.s1, P.s2, P.s3, P.s4, P.s5];
  // la sierra lejana con bruma, y la segunda, de selva
  for (let x = 0; x < 320; x++) { const top = Math.round(84 + 7 * Math.sin(x * 0.019 + 1) + 4 * Math.sin(x * 0.061) - Math.abs(Math.sin(x * 0.4)) * 1.5);
    for (let y = top; y < 124; y++) pset(x, y, c_pqTono(L, 2.4 - (y - top) * 0.05 + (h(x >> 1, y >> 1, 723) - 0.5) * 0.6, x, y)); }
  for (let x = 0; x < 320; x++) { const top = Math.round(100 + 6 * Math.sin(x * 0.031 + 2) + 3 * Math.sin(x * 0.11) - Math.abs(Math.sin(x * 0.23)) * 3);
    for (let y = top; y < 132; y++) pset(x, y, c_pqTono(M, 2.5 - (y - top) * 0.08 + (h(x >> 1, y, 724) - 0.5) * 0.8 + (Math.sin(x * 0.23) > 0.6 ? 0.5 : 0), x, y)); }
  // la selva de copas redondas, en dos hileras
  for (let i = 0; i < 64; i++) { const x = i * 5.2 + (h(i, 1, 725) - 0.5) * 4, y = 118 + (h(i, 2, 725) - 0.5) * 8, r = 6 + h(i, 3, 725) * 5; c_pqCopa(R, x, y, r, [P.s1, P.s2, P.s3], i); }
  for (let i = 0; i < 46; i++) { const x = i * 7.3 + (h(i, 1, 726) - 0.5) * 5, y = 132 + (h(i, 2, 726) - 0.5) * 8, r = 7 + h(i, 3, 726) * 6; c_pqCopa(R, x, y, r, [P.s1, P.s3, P.s4], i + 70); }
  // las ceibas: el tronco liso y claro con sus raíces de tabla y la copa en parasol con epífitas
  for (const [cx, top, cw, k] of [[38, 38, 48, 0], [268, 62, 36, 1]]) {
    for (let y = top + 6; y < 160; y++) { const w2 = 4 + (y > 138 ? Math.round((y - 138) * 0.55) : 0) + (y < top + 16 ? -1 : 0); for (let x = cx - w2; x <= cx + w2; x++) pset(x, y, x < cx - w2 + 2 ? P.ceibaL : x > cx + w2 - 2 ? P.ceibaS : (h(x, y >> 2, 727) < 0.12 ? P.ceibaS : (h(x >> 1, y >> 3, 7271) < 0.2 ? P.musgoL : P.ceiba))); }
    for (const dx of [-1, 1]) for (let y = 142; y < 160; y++) { const xr = cx + dx * (4 + (y - 138) * 0.55 + (y - 142) * 0.6); linea(cx + dx * 4, 140, xr, 160, P.ceibaS); }
    for (const [dx, dy] of [[-1, 0], [1, 0], [-0.55, -1], [0.6, -1]]) { const ex = cx + dx * cw * 0.7, ey = top + 6 + dy * 4; linea(cx, top + 16, ex, ey, P.ceibaS); linea(cx, top + 15, ex, ey - 1, P.ceiba); linea(cx, top + 17, ex, ey + 1, P.ceibaS); }
    for (let p = 0; p < 3; p++) for (let i = 0; i < 16; i++) { const u = i / 15 - 0.5, x = cx + u * cw * 2 * (1 - p * 0.18) + (h(i, p + k * 3, 728) - 0.5) * 5, y = top + u * u * 12 + p * -4 + (h(i, k, 729 + p) - 0.5) * 3, r = 5 + h(i, p, 730 + k) * 3.5;
      const T = p === 0 ? [P.s0, P.s1, P.s2] : p === 1 ? [P.s1, P.s2, P.s4] : [P.s2, P.s4, P.s5]; c_pqCopa(R, x, y, r, T, i + p * 30 + k * 100); }
    for (let i = 0; i < 9; i++) { const x = cx + (h(i, k, 731) - 0.5) * cw * 1.8, y = top + 4 + h(i, k, 732) * 6; pset(x, y, P.rojo); pset(x + 1, y, P.s5); pset(x, y + 1, P.s3); }
  }
  // la pirámide: nueve cuerpos de sillares con su talud, la cornisa, la cara de sombra, musgo y matas
  const cx = 160, hb = 10, base = 160, C6 = [P.c0, P.c1, P.c2, P.c3, P.c4, P.c5, P.c6];
  for (let i = 0; i < 9; i++) { const yb = base - i * hb, yt = yb - hb + 1, hw = 68 - i * 4;
    for (let y = yt; y <= yb; y++) { const tal = Math.round((y - yt) * 0.25), x0 = cx - hw + 2 - tal, x1 = cx + hw - 2 + tal, fila = Math.floor((y - yt) / 3), junta = (y - yt) % 3 === 0;
      for (let x = x0; x <= x1; x++) { const bl = Math.floor((x + fila * 5 + i * 3) / 8), jv = (x + fila * 5 + i * 3) % 8 === 0;
        let v = 4.4 - (x - x0) / (x1 - x0) * 1.6 + (h(bl, fila + i * 9, 732) - 0.5) * 1.1 + (h(x, y, 733) - 0.5) * 0.6;
        if (junta || jv) v -= 1.3; if (x > x1 - 4) v -= 1.4; if (y === yt) v = 5.6 - (x - x0) / (x1 - x0); if (y === yt + 1) v = 2.6;
        let c = c_pqTono(C6, v, x, y); const mz = h(x >> 2, y >> 1, 734 + i); if (mz < 0.16 && y > yt + 1) c = mz < 0.06 ? P.musgo : c_pqMez(c, P.musgo, 0.5); if (y > yt + 2 && h(x, 0, 735 + i) < 0.04 && y - yt < 3 + h(x, 1, 736) * 8) c = P.c1;
        pset(x, y, c); } }
    // las matas que crecen en la cornisa
    for (let k = 0; k < 4; k++) { const mx = cx + (h(i, k, 737) - 0.5) * hw * 1.8; if (Math.abs(mx - cx) < 22) continue; const r = 2 + h(i, k, 738) * 2.5; disco(mx + 0.5, yt - r * 0.5 + 0.5, r, P.s2); disco(mx - 0.5, yt - r * 0.6, r * 0.6, P.s4); pset(mx - 1, yt - r, P.s5); }
  }
  // la escalinata central: los peldaños (huella clara, tabica oscura), las alfardas y su sombra a la derecha
  for (let y = 70; y <= base; y++) { const pe = (y - 70) % 2 === 0; for (let x = 145; x <= 175; x++) pset(x, y, c_pqTono(C6, (pe ? 5.4 : 3.0) - (x - 145) / 30 * 0.9 + (h(x >> 2, y, 739) - 0.5) * 0.7 + (Math.abs(x - 158) < 5 && pe ? 0.5 : 0), x, y));
    for (const [a, b] of [[141, 144], [176, 179]]) for (let x = a; x <= b; x++) pset(x, y, c_pqTono(C6, (x === a ? 5.6 : x === b ? 2.2 : 4.2) + (h(x, y >> 1, 740) - 0.5) * 0.6, x, y));
    for (let x = 180; x <= 184; x++) pset(x, y, c_pqMez(R.pget(x, y), P.c0, 0.45)); }
  // el templo: la plataforma, el cuerpo con cinco puertas y pilares con estuco, el friso, el tejado en talud y la crestería
  { const q = 9;   // todo el templo, 9 px más abajo que su dibujo original
  rect(122, 58 + q, 198, 61 + q, P.c4); rect(122, 58 + q, 198, 58 + q, P.c6); rect(122, 61 + q, 198, 61 + q, P.c1);
  for (let y = 38 + q; y < 58 + q; y++) for (let x = 126; x <= 194; x++) pset(x, y, c_pqTono(C6, 3.9 - (x - 126) / 68 * 1.4 + (h(x >> 2, y >> 1, 741) - 0.5) * 0.9 - ((y - 38 - q) % 5 === 0 ? 0.9 : 0), x, y));
  for (let x = 190; x <= 194; x++) for (let y = 38 + q; y < 58 + q; y++) pset(x, y, c_pqMez(R.pget(x, y), P.c0, 0.35));
  for (const dx of [-24, -12, 0, 12, 24]) { const x0 = cx + dx - 3, x1 = cx + dx + 3; rect(x0, 44 + q, x1, 57 + q, P.hueco); rect(x0, 44 + q, x1, 44 + q, P.c1); rect(x0 + 1, 50 + q, x1, 57 + q, P.huecoL); rect(x0, 44 + q, x0, 57 + q, P.c1);
    for (let y = 46 + q; y < 57 + q; y += 4) pset(x0 + 2 + (y % 3), y, P.i3); }
  for (const dx of [-30, -18, -6, 6, 18, 30]) { const px = cx + dx;
    for (let y = 45 + q; y < 56 + q; y++) if (h(px, y, 742) < 0.55) pset(px + (y % 2), y, y < 49 + q ? P.estuco : P.estucoS); pset(px, 46 + q, P.c6); pset(px + 1, 47 + q, P.estuco); }
  for (let y = 36 + q; y < 38 + q; y++) rect(124, y, 196, y, y === 36 + q ? P.c6 : P.c2);
  poligono([[124, 36 + q], [196, 36 + q], [190, 28 + q], [130, 28 + q]], (x, y) => c_pqTono(C6, 3.3 + (36 + q - y) * 0.15 - (x - 130) / 60 * 0.9 + (h(x >> 1, y, 743) - 0.5) * 0.8 - ((x % 6) === 0 ? 0.8 : 0), x, y));
  rect(130, 28 + q, 190, 28 + q, P.c5); for (let x = 132; x < 190; x += 9) { rect(x, 30 + q, x + 3, 33 + q, P.estucoS); pset(x + 1, 31 + q, P.estuco); }
  // la crestería calada, con la punta derecha caída
  for (let y = 16 + q; y < 28 + q; y++) for (let x = 146; x <= 174; x++) { if (x > 166 && y < 16 + q + (x - 166) * 1.2) continue; const hu = (x - 146) % 5 > 1 && (y - 16 - q) % 5 > 1 && y < 26 + q; if (!hu) pset(x, y, c_pqTono(C6, 3.8 - (x - 146) / 28 + (h(x, y, 744) - 0.5) * 0.8, x, y)); }
  for (let k = 0; k < 6; k++) { const x = 146 + Math.round(h(k, 1, 745) * 28), y = 16 + q + Math.round(h(k, 2, 745) * 10); pset(x, y, P.s3); pset(x, y + 1, P.s4); } }
  // la selva baja de los lados, delante de las esquinas de la pirámide
  for (let i = 0; i < 18; i++) { const sg = i % 2 ? 1 : -1, x = cx + sg * (64 + (i >> 1) * 9 + h(i, 1, 746) * 6), y = 152 + h(i, 2, 746) * 6, r = 5 + h(i, 3, 746) * 4; if (x > 236 && x < 318) continue; c_pqCopa(R, x, y, r, [P.s1, P.s3, P.s5], i + 90); }
  // el claro: hierba con matas y el camino de tierra hasta la escalinata, con piedras
  for (let y = 156; y < 180; y++) for (let x = 0; x < 320; x++) {
    const cam = Math.abs(x - 160) < 16 + (y - 156) * 1.6 + Math.sin(y * 0.6) * 1.5;
    let c; if (cam) c = c_pqTono([P.t0, P.t1, P.t2, P.t3, P.t4], 2.6 + (h(x >> 1, y, 747) - 0.5) * 1.4 + (y - 156) * 0.02 - (Math.abs(x - 160) > 12 + (y - 156) * 1.6 ? 0.8 : 0), x, y);
    else { const br = h(x, y >> 1, 748), mata = Math.sin(x * 0.5 + h(x >> 3, 1, 749) * 6) > 0.6 && (y - 156) % 6 < 2; c = c_pqTono([P.h0, P.h1, P.h2, P.h3, P.h4], 2.2 + (br - 0.5) * 1.5 + (mata ? 1.2 : 0) + (y - 156) * 0.03, x, y); }
    pset(x, y, c); }
  for (let k = 0; k < 14; k++) { const x = 150 + Math.round((h(k, 1, 750) - 0.5) * 60), y = 162 + Math.round(h(k, 2, 750) * 16); if (Math.abs(x - 160) < 18 + (y - 156) * 1.4) { rect(x, y, x + 2, y + 1, P.c3); pset(x, y, P.c5); pset(x + 2, y + 1, P.c1); } }
  for (let k = 0; k < 40; k++) { const x = Math.round(h(k, 1, 751) * 320), y = 158 + Math.round(h(k, 2, 751) * 22); if (Math.abs(x - 160) > 22 + (y - 156) * 1.6) { linea(x, y, x - 1, y - 3, P.h3); linea(x + 1, y, x + 2, y - 2, P.h4); pset(x + 3, y - 1, k % 5 ? P.h2 : P.amarillo); } }
  // el campamento: la lona sobre dos palos con su sombra, las cajas, la mesa de tiestos, la carretilla, pala y cubo
  { const sh = (x, y) => pset(x, y, c_pqMez(R.pget(x, y), P.s0, 0.45)); for (let y = 150; y <= 163; y++) for (let x = 240 + (163 - y); x <= 316; x++) sh(x, y);
    for (const px of [246, 304]) { rect(px, 126, px + 1, 162, P.madS); pset(px, 126, P.madL); }
    poligono([[242, 126], [310, 126], [318, 146], [236, 146]], (x, y) => c_pqTono([P.lonaS, P.lona, P.lonaL], 2 - (y - 126) / 20 * 1.2 + (((x + (y >> 1)) % 7) === 0 ? -0.8 : 0) + (h(x >> 2, y, 752) - 0.5) * 0.5, x, y));
    linea(242, 126, 310, 126, P.lonaL); linea(236, 146, 318, 146, P.lonaS); for (const [a, b] of [[236, 146], [318, 146]]) linea(a, b, a + (a < 270 ? -4 : 2), 162, P.cuerda);
    for (const [bx, by, bw, bh] of [[250, 150, 14, 12], [252, 140, 11, 10], [266, 154, 10, 8]]) { rect(bx, by, bx + bw, by + bh, P.mad); rect(bx, by, bx + bw, by, P.madL); rect(bx + bw, by, bx + bw, by + bh, P.madS);
      for (let yy = by + 3; yy < by + bh; yy += 3) rect(bx + 1, yy, bx + bw - 1, yy, P.madS); rect(bx + 2, by + 2, bx + 4, by + 3, P.c0); }
    rect(280, 149, 302, 150, P.madL); rect(280, 151, 302, 151, P.madS); for (const lx of [282, 300]) rect(lx, 152, lx, 162, P.madS);
    for (let k = 0; k < 8; k++) { const x = 282 + k * 2.6, y = 147 + (k % 2); pset(x, y, k % 3 ? P.estuco : P.t3); pset(x + 1, y, P.estucoS); }
    rect(296, 144, 300, 148, P.c5); rect(296, 144, 300, 144, P.c6);
    // la carretilla y la pala, el cubo
    poligono([[288, 154], [306, 154], [303, 160], [290, 160]], P.metalS); linea(288, 154, 306, 154, P.metalL); disco(292, 161, 2, P.c0); pset(292, 161, P.metal); linea(304, 157, 314, 152, P.madS);
    linea(276, 162, 282, 140, P.madS); rect(281, 136, 284, 140, P.metal); rect(274, 156, 278, 162, P.metal); rect(274, 156, 278, 156, P.metalL); linea(274, 155, 278, 155, P.metalS);
    // el teodolito sobre su trípode
    linea(220, 162, 224, 146, P.madS); linea(228, 162, 224, 146, P.madS); linea(224, 162, 224, 146, P.mad); rect(221, 142, 227, 145, P.metalS); rect(222, 141, 226, 141, P.metalL); rect(227, 143, 229, 144, P.c0);
  }
}

const c_pqRampa = (x) => 150 + (x - 40) * 26 / 240;

// la y del peldaño bajo x (escalones de 2 px de alto): ahí se plantan los pies
const c_pqPisada = (x) => 150 + 2 * Math.max(-3, Math.min(12, Math.floor((x - 40) / (240 / 13))));

// el techo de la bóveda, que baja por tramos de 60 px
const c_pqTecho = (x) => 70 + Math.floor((x + 20) / 60) * 7;

function c_pqEscalera(R, t, o) {
  const P = c_pqP;
  R.copiar(c_pqFijo(R, 'pq-escalera', () => c_pqEscaleraFija(R)));
  // el haz del respiradero: un paralelogramo de luz tramada con el polvo que flota
  { const B = R.buf; for (let y = 98; y < 156; y++) { const d = (y - 98) * 0.85; for (let x = Math.round(116 + d); x <= Math.round(128 + d); x++) { if (y > c_pqPisada(x)) continue; const a = 0.32 * (1 - (y - 98) / 70) + 0.05 * Math.sin(t * 1.3 + y * 0.1); if (c_pqU(x, y) < a * 1.6) B[y * 320 + x] = c_pqAclara(B[y * 320 + x], a, P.luzF); } } }
  for (let k = 0; k < 10; k++) { const u = (h(k, 1, 760) + t * 0.03) % 1, x = Math.round(118 + u * 50 + Math.sin(t * 0.7 + k) * 3), y = Math.round(100 + u * 50 + Math.cos(t * 0.5 + k) * 2); if (y < c_pqPisada(x) && Math.sin(t * 1.9 + k * 2) > -0.3) R.pset(x, y, P.motaL); }
  // la lámpara de queroseno en el peldaño, que tiembla y alumbra su rincón
  { const lx = 232, ly = c_pqPisada(lx), fl = 0.5 + 0.08 * Math.sin(t * 9) + 0.05 * Math.sin(t * 23);
    c_pqLuz(R, lx, ly - 8, 30, fl, P.luzC, 0.9);
    R.rect(lx - 3, ly - 2, lx + 3, ly - 1, P.metalS); R.rect(lx - 2, ly - 9, lx + 2, ly - 3, hex('#e8d8a0')); R.rect(lx - 1, ly - 7, lx + 1, ly - 4, Math.sin(t * 9) > 0 ? P.fuegoL : P.fuego);
    R.rect(lx - 3, ly - 10, lx + 3, ly - 10, P.metalS); R.linea(lx - 2, ly - 11, lx, ly - 14, P.metalS); R.linea(lx + 2, ly - 11, lx, ly - 14, P.metalS); R.pset(lx - 2, ly - 8, P.luzF); }
  // la luz de la lámpara que llevan los personajes
  if (o.luz) c_pqLuz(R, o.luz[0], o.luz[1], 62, 0.75, P.luzC, 0.95);
  // las goteras: la gota se hincha en el techo, cae y salpica en el peldaño
  for (const [gx, fase] of [[96, 0], [204, 1.3], [252, 0.6]]) { const u = ((t + fase * 2.1) % 2.6) / 2.6, yc = c_pqTecho(gx) + 2, ys = c_pqPisada(gx);
    if (u < 0.5) { R.pset(gx, yc, P.gotaS); if (u > 0.3) R.pset(gx, yc + 1, P.gota); }
    else if (u > 0.92) { const r = (u - 0.92) * 60; R.pset(gx - Math.round(r), ys - 1, P.gota); R.pset(gx + Math.round(r), ys - 1, P.gota); R.pset(gx, ys - 1 - Math.round(r * 0.6), P.gotaS); } }
  // un murciélago colgado de la bóveda, que de vez en cuando estira las alas y se rasca
  { const bx = 196, by = c_pqTecho(bx) + 1, es = (t % 5) < 0.8, b = Math.round(Math.sin(t * 3) * 0.5);
    R.pset(bx, by, P.i0); R.rect(bx - 1, by + 1, bx + 1, by + 4 + b, P.i1); R.pset(bx, by + 5 + b, P.i1); R.pset(bx - 1, by + 4 + b, P.i3); R.pset(bx + 1, by + 4 + b, P.i3);
    if (es) { const a = Math.round(Math.sin(t * 14) * 1.5); R.linea(bx - 1, by + 2, bx - 5, by + 1 + a, P.i1); R.linea(bx - 5, by + 1 + a, bx - 4, by + 4, P.i1); R.linea(bx + 1, by + 2, bx + 5, by + 1 + a, P.i1); R.linea(bx + 5, by + 1 + a, bx + 4, by + 4, P.i1); } }
  // el resplandor tenue de la cripta por la rendija de la puerta
  { const a = 0.5 + 0.1 * Math.sin(t * 0.8); for (let y = 140; y < 175; y++) if (c_pqU(301, y) < a) R.pset(301 + (y % 3 === 0 ? 1 : 0), y, P.cr4); }
  return { suelo: 176, libre: [40, 280], rampa: [40, 150, 280, 176], pisada: c_pqPisada, techo: c_pqTecho, respiradero: [116, 92, 128, 98], lampara: [232, c_pqPisada(232) - 8], puertaCripta: [284, 118, 316, 176] };
}

function c_pqEscaleraFija(R) {
  const P = c_pqP, { pset, rect, linea, disco, poligono } = R, I = [P.i0, P.i1, P.i2, P.i3, P.i4, P.i5, P.i6, P.i7];
  // la luz: viene de arriba a la izquierda (la entrada) y se apaga hacia la derecha
  const luz = (x, y) => Math.max(0, 1.25 - x / 260) * 1.6 + (y < 100 ? 0 : 0);
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const te = c_pqTecho(x), pi = c_pqPisada(x), l = luz(x, y);
    let v;
    if (y < te - 22) { // la masa de piedra de arriba: bloques grandes irregulares, apagados (la zona de Atom, muy calma)
      const bx = Math.floor((x + Math.floor(y / 14) * 11) / 22), by = Math.floor(y / 14), jt = (y % 14 === 0) || ((x + by * 11) % 22 === 0);
      v = 1.4 + (h(bx, by, 761) - 0.5) * 0.8 + (h(x >> 1, y >> 1, 762) - 0.5) * 0.5 - (jt ? 0.7 : 0) + l * 0.25; if (x > 262 && y < 50) v = 1.2 + (h(x >> 2, y >> 2, 763) - 0.5) * 0.3;
    } else if (y < te) { // la bóveda en saledizo: tres hiladas que vuelan hacia nosotros y la losa de cierre
      const fila = Math.floor((y - te + 22) / 7.4), dy = (y - te + 22) % 7.4;
      v = (dy < 1.2 ? 4.6 : dy > 6 ? 1.5 : 3.2 - fila * 0.2) + l * 0.9 + (h(Math.floor((x + fila * 9) / 18), fila, 764) - 0.5) * 0.8 + (h(x, y, 765) - 0.5) * 0.5;
      if ((x + fila * 9) % 18 === 0) v -= 1; if (x > 262 && y < 50) v = Math.min(v, 2);
    } else if (y <= pi) { // el muro del fondo: sillares en hiladas horizontales, húmedos abajo
      const fila = Math.floor(y / 6), jh = y % 6 === 0, jv = (x + fila * 7) % 15 === 0, bl = Math.floor((x + fila * 7) / 15);
      v = 3.6 + l * 1.3 + (h(bl, fila, 766) - 0.5) * 1.0 + (h(x, y, 767) - 0.5) * 0.6 - (jh || jv ? 1.4 : 0) - Math.max(0, (y - pi + 22) / 22) * 0.9;
      if (y - te < 2) v -= 1.2;   // la sombra bajo la bóveda
    } else { // la escalera en sección y la masa de debajo con su relleno de cascote
      const d = y - pi;
      if (d === 0) v = 5.6 + l; else if (d === 1) v = 4.2 + l * 0.6; else if (d < 4 && (x - 40) % (240 / 13) < 1.2) v = 1.6;
      else { const r = h(Math.floor(x / 5), Math.floor(y / 4), 768); v = 2.0 + (r - 0.5) * 1.2 + l * 0.3 - (d > 6 ? 0.4 : 0) - ((x + y * 3) % 5 === 0 ? 0.4 : 0); }
    }
    pset(x, y, c_pqTono(I, v, x, y));
  }
  // los peldaños: la huella con su canto de luz y la tabica en sombra, más gastados en el centro de la pisada
  for (let x = 0; x < 320; x++) { const pi = c_pqPisada(x), sx = (x - 40) % (240 / 13); pset(x, pi, sx < 1 && x > 40 ? P.i2 : h(x, 1, 769) < 0.3 ? P.i7 : P.i6); pset(x, pi + 1, P.i3); pset(x, pi + 2, P.i1); if (sx < 1.5 && x > 40) { pset(x, pi - 1, P.i1); pset(x, pi - 2, P.i2); } }
  // las eflorescencias blancas, los regueros de humedad y el musgo junto al respiradero
  for (let k = 0; k < 26; k++) { const x = Math.round(h(k, 1, 770) * 300 + 6), te = c_pqTecho(x), L = 6 + Math.round(h(k, 2, 770) * 22); for (let j = 0; j < L; j++) { const y = te + 1 + j; if (y >= c_pqPisada(x) - 1) break; pset(x, y, k % 3 ? c_pqMez(R.pget(x, y), P.i1, 0.5) : c_pqMez(R.pget(x, y), P.sal, 0.45)); } }
  for (let k = 0; k < 30; k++) { const x = Math.round(h(k, 1, 771) * 280 + 10), y = c_pqPisada(x) - 2 - Math.round(h(k, 2, 771) * 8); pset(x, y, c_pqMez(R.pget(x, y), P.sal, 0.5)); pset(x + 1, y, c_pqMez(R.pget(x + 1, y), P.sal, 0.3)); }
  for (let k = 0; k < 40; k++) { const a = h(k, 1, 772) * 6.28, r = 3 + h(k, 2, 772) * 12, x = Math.round(122 + Math.cos(a) * r * 1.4), y = Math.round(96 + Math.sin(a) * r * 0.7); if (y > c_pqTecho(x) && y < c_pqPisada(x)) pset(x, y, k % 3 ? P.musgo : P.musgoL); }
  // las estalactitas pequeñas bajo cada tramo del techo
  for (let k = 0; k < 18; k++) { const x = Math.round(h(k, 1, 773) * 300 + 8), y = c_pqTecho(x); const L = 1 + Math.round(h(k, 2, 773) * 3); for (let j = 0; j < L; j++) pset(x, y + j, j === L - 1 ? P.sal : P.i5); }
  // el respiradero: un hueco cuadrado con su derrame de luz
  rect(115, 91, 129, 99, P.i1); rect(117, 92, 127, 98, P.i6); rect(118, 93, 126, 97, P.luzF); rect(118, 93, 126, 93, hex('#ffffff')); rect(115, 99, 129, 99, P.i7);
  // el escombro: montones de cascote en los peldaños, cestos llenos, un pico apoyado, la cuerda que baja por el muro
  for (const [mx, n] of [[176, 9], [196, 6], [262, 7]]) { const by = c_pqPisada(mx); for (let k = 0; k < n; k++) { const x = mx + Math.round((h(k, mx, 774) - 0.5) * 12), y = by - Math.round(h(k, mx, 775) * 4); rect(x, y - 1, x + 2, y, k % 2 ? P.i5 : P.i4); pset(x, y - 1, P.i7); } }
  for (const bx of [70, 214]) { const by = c_pqPisada(bx); poligono([[bx - 5, by - 7], [bx + 5, by - 7], [bx + 4, by], [bx - 4, by]], (x, y) => ((x + y) % 2 ? P.palma : P.palmaS)); rect(bx - 5, by - 8, bx + 5, by - 8, P.palmaL); for (let i = -4; i <= 4; i += 2) pset(bx + i, by - 9, P.i5); }
  { const px = 148, py = c_pqPisada(px); linea(px, py - 1, px + 8, py - 22, P.mad); linea(px + 1, py - 1, px + 9, py - 22, P.madS); poligono([[px + 3, py - 22], [px + 15, py - 23], [px + 14, py - 21], [px + 9, py - 20]], P.metalS); linea(px + 4, py - 23, px + 14, py - 23, P.metalL); }
  { let px = 20, py = c_pqTecho(20) + 4; for (let x = 20; x < 290; x += 2) { const y = c_pqTecho(x) + 5 + Math.sin(x * 0.08) * 2; linea(px, py, x, y, P.cuerda); px = x; py = y; } for (let x = 30; x < 290; x += 48) { const y = c_pqTecho(x) + 4; rect(x, y, x + 1, y + 2, P.metalS); } }
  // la puerta de la cripta: el vano triangular con sus jambas de piedra labrada (con luz en el canto), la penumbra de
  // dentro con el canto tallado de la losa apenas visible, y la losa-puerta triangular girada sobre su eje, a la derecha
  { const x0 = 286, x1 = 312, xm = 299, yt = 122, yb = 177;
    poligono([[x0 - 6, yb], [xm, yt - 9], [x1 + 6, yb]], (x, y) => c_pqTono(I, 4.4 + (x < xm ? 0.6 : -0.4) + (h(x >> 1, y >> 1, 776) - 0.5) * 0.8 - ((y - yt) % 7 === 0 ? 1 : 0), x, y));
    linea(x0 - 6, yb, xm, yt - 9, P.i7); linea(x0 - 5, yb, xm, yt - 8, P.i6);
    poligono([[x0, yb], [xm, yt], [x1, yb]], (x, y) => c_pqTono([P.cr0, P.cr1, P.cr2, P.cr3, P.cr4], 0.8 + (y - yt) / 40 + (h(x, y, 777) - 0.5) * 0.4, x, y));
    linea(x0, yb, xm, yt, P.i3); linea(xm, yt, x1, yb, P.i1);
    // dentro: el canto de la losa sobre el sarcófago, con sus cartuchos, y la luz de la linterna que se cuela
    for (let x = 290; x <= 309; x++) { const yy = 160; if (Math.abs(x - xm) < (yy - yt) * 0.32) { pset(x, yy, P.cr6); pset(x, yy + 1, P.cr4); if (x % 4 === 0) { pset(x, yy + 3, P.cr5); pset(x + 1, yy + 3, P.cr5); } for (let y = yy + 2; y < yb; y++) if ((x + y) % 2 === 0) pset(x, y, P.cr2); } }
    poligono([[310, yb], [313, yt + 22], [318, yt + 30], [318, yb]], (x, y) => c_pqTono(I, 5.4 - (x - 310) * 0.2 + (h(x, y >> 1, 778) - 0.5) * 0.6, x, y)); linea(310, yb, 313, yt + 22, P.i7); linea(313, yt + 22, 318, yt + 30, P.i7); }
}

// el perfil de la cámara, alrededor del punto de fuga (160, 56): suelo, muros y las hiladas de la bóveda hasta la losa
// de cierre, en coordenadas del muro del fondo (bx a lo ancho, by hacia abajo)
const c_pqPERFIL = (() => { const p = [[-48, 36], [48, 36], [48, -4], [42, -4], [42, -12], [36, -12], [36, -20], [30, -20], [30, -28], [24, -28], [24, -34], [-24, -34], [-24, -28], [-30, -28], [-30, -20], [-36, -20], [-36, -12], [-42, -12], [-42, -4], [-48, -4]]; return p; })();

function c_pqCripta(R, t, o) {
  const P = c_pqP;
  R.copiar(c_pqFijo(R, 'pq-cripta', () => c_pqCriptaFija(R)));
  // las gotas de las estalactitas
  for (const [gx, gy, ys, fase] of [[96, 34, 150, 0], [236, 30, 146, 1.1], [182, 22, 104, 2.2]]) { const u = ((t + fase) % 3.1) / 3.1; if (u < 0.55) { R.pset(gx, gy, P.cr6); if (u > 0.35) R.pset(gx, gy + 1, P.gota); } else if (u < 0.95) { const yy = Math.round(lerp(gy + 1, ys, ((u - 0.55) / 0.4) ** 2)); R.pset(gx, yy, P.gota); R.pset(gx, yy - 1, P.gotaS); } else { R.pset(gx - 2, ys, P.gota); R.pset(gx + 2, ys, P.gota); } }
  // el haz de la linterna sobre la piedra (con su cono tenue desde la mano, si se sabe de dónde sale)
  const li = o.linterna ?? null;
  if (li && o.linternaDe) { const [ax, ay] = o.linternaDe, B = R.buf, L = Math.hypot(li[0] - ax, li[1] - ay); for (let i = 0; i < L; i++) { const u = i / L, cx = ax + (li[0] - ax) * u, cy = ay + (li[1] - ay) * u, r = 2 + u * 20; for (let j = -r; j <= r; j += 1) { const x = Math.round(cx - (li[1] - ay) / L * j), y = Math.round(cy + (li[0] - ax) / L * j); if (x >= 0 && x < 320 && y >= 0 && y < 180 && c_pqU(x, y) < 0.22 * (1 - Math.abs(j) / r)) B[y * 320 + x] = c_pqAclara(B[y * 320 + x], 0.25, P.luzF); } } }
  if (li) c_pqLuz(R, li[0], li[1], 34, 0.95, P.luzF, 0.75);
  // la gran losa sobre el sarcófago, vista desde arriba (con su propia luz)
  c_losa(R, 160, 110, t, { ancho: 88, persp: 0.34, fuga: 0.16, grosor: 4, ambiente: 0.62, foco: li ? [li[0], li[1], 40] : null, sueno: o.sueno, real: o.real });
  return { suelo: 162, libre: [16, 304], zonas: [[16, 100], [220, 304]], fuga: [160, 56], sarcofago: [104, 139, 216, 158], losa: [160, 110], losaCaja: [108, 84, 212, 139], muroFondo: [112, 52, 208, 92] };
}

function c_pqCriptaFija(R) {
  const P = c_pqP, { pset, rect, linea, disco, poligono } = R, CR = [P.cr0, P.cr1, P.cr2, P.cr3, P.cr4, P.cr5, P.cr6, P.cr7, P.cr8];
  const VX = 160, VY = 56, PF = c_pqPERFIL, n = PF.length;
  // los nueve señores: cuatro en cada muro (en la profundidad k0 … k0 + 0,32) y uno en el fondo
  const SENORES = [1.12, 1.45, 1.9, 2.5];
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const dx = x + 0.5 - VX, dy = y + 0.5 - VY;
    // qué lado del perfil corta el rayo desde el punto de fuga: da la superficie (s), su coordenada (u) y la profundidad k
    let best = null;
    for (let i = 0; i < n; i++) { const [ax, ay] = PF[i], [bx, by] = PF[(i + 1) % n], ex = bx - ax, ey = by - ay, den = dx * ey - dy * ex; if (Math.abs(den) < 1e-9) continue;
      const k = (ax * ey - ay * ex) / den, u = (ax * dy - ay * dx) / den; if (k > 0 && u >= 0 && u <= 1) { best = { i, k: 1 / k, u, px: ax + ex * u, py: ay + ey * u }; break; } }
    let v, c = null;
    if (!best || best.k < 1) { // el muro del fondo, con un señor en el centro y sus sillares
      const bx = dx, by = dy; const fila = Math.floor((by + 40) / 5), jt = (by + 40) % 5 < 0.9 || (bx + fila * 6 + 96) % 13 < 0.9;
      v = 3.2 + (h(Math.floor((bx + fila * 6 + 96) / 13), fila, 780) - 0.5) * 0.9 - (jt ? 1 : 0) + (h(x, y, 781) - 0.5) * 0.5;
      const s = c_pqSenor((bx + 10) / 20, (by + 1) / 27, 0.05, 0.04); if (s >= 0) { v = c_pqSenorNiv[s]; if (s === 4) c = c_pqTono([P.estucoS, P.estuco], 0.6 + (h(x, y, 782) - 0.5), x, y); }
    } else {
      const { i, k, px, py } = best, e0 = PF[i], e1 = PF[(i + 1) % n], horiz = e0[1] === e1[1];
      if (i === 0) { // el suelo de losas en perspectiva, más claro en el centro (la luz de la escalera)
        const fx = px / 12, fz = Math.log(k) * 6; const jt = Math.abs(fx - Math.round(fx)) < 0.06 * k || Math.abs(fz - Math.round(fz)) < 0.08;
        v = 2.6 + (h(Math.round(fx), Math.round(fz), 783) - 0.5) * 0.8 - (jt ? 0.9 : 0) + (1 - Math.abs(px) / 48) * 0.6 + (h(x, y, 784) - 0.5) * 0.6;
      } else if (horiz) { v = 1.4 + (h(x >> 1, y, 785) - 0.5) * 0.6; if (i === 10) v = 2.0 + ((Math.floor(Math.log(k) * 5) % 2) ? 0.3 : 0); }   // los vuelos de las hiladas y la losa de cierre, en sombra
      else { // los muros: sillares en hiladas que siguen la perspectiva, más oscuros arriba
        const fila = Math.floor((py + 40) / 5), z = Math.log(k) * 7, jt = ((py + 40) % 5) < 0.6 || Math.abs(z + fila * 0.5 - Math.round(z + fila * 0.5)) < 0.07;
        v = 3.4 - Math.max(0, -py) / 40 * 1.2 + (h(Math.round(z + fila * 0.5), fila, 786) - 0.5) * 0.9 - (jt ? 1.1 : 0) + (h(x, y, 787) - 0.5) * 0.5 + (px > 0 ? -0.3 : 0.2);
        if (i === 1 || i === n - 1) for (let q = 0; q < 4; q++) { const k0 = SENORES[q], kw = 0.26 * k0; if (k >= k0 && k < k0 + kw) { const s = c_pqSenor(px > 0 ? 1 - (k - k0) / kw : (k - k0) / kw, (py - 1) / 30, 0.06, 0.035); if (s >= 0) { v = c_pqSenorNiv[s] - (px > 0 ? 0.4 : 0); if (s === 4) c = c_pqTono([P.estucoS, P.estuco], 0.5 + (h(x, y, 788) - 0.5), x, y); } } }
      }
      v -= Math.max(0, k - 2.4) * 0.15;
    }
    if (x > 268 && y < 50) v = Math.min(v, 1.6) + (h(x >> 2, y >> 2, 789) - 0.5) * 0.2;   // la zona de Atom, tranquila
    pset(x, y, c ?? c_pqTono(CR, v, x, y));
  }
  // dos vigas de piedra que cruzan la bóveda (más cerca, más grandes)
  for (const k of [1.55, 2.35]) { const y0 = Math.round(VY - 12 * k), y1 = Math.round(VY - 6 * k), x0 = Math.round(VX - 42 * k), x1 = Math.round(VX + 42 * k);
    for (let y = y0; y <= y1; y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) { if (x > 268 && y < 50) continue; pset(x, y, c_pqTono(CR, (y === y1 ? 1.2 : y === y0 ? 4.4 : 3.2) + (h(x >> 2, y, 790) - 0.5) * 0.8 - (x - VX) / (42 * k) * 0.4, x, y)); } }
  // estalactitas y coladas de calcita que bajan de las vigas y la bóveda
  for (const [sx, sy, L] of [[96, 26, 8], [101, 28, 4], [236, 24, 6], [182, 18, 4], [64, 18, 6], [128, 30, 3], [206, 30, 5]]) { for (let j = 0; j < L; j++) { const w2 = Math.max(0, Math.round((L - j) / 4)); rect(sx - w2, sy + j, sx + w2, sy + j, j > L - 2 ? P.cr8 : P.cr6); } pset(sx - 1, sy, P.cr7); }
  // el sarcófago: el gran bloque con su frente tallado (bandas y cartuchos) y su sombra en el suelo
  { const x0 = 104, x1 = 216, y0 = 139, y1 = 158;
    for (let y = y1 + 1; y <= y1 + 4; y++) for (let x = x0 - 4; x <= x1 + 6; x++) pset(x, y, c_pqMez(R.pget(x, y), P.cr0, 0.55));
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { let v = 3.8 - (y - y0) / 19 * 0.9 + (h(x >> 1, y >> 1, 791) - 0.5) * 0.8 - (x - x0) / (x1 - x0) * 0.5; if (y === y0) v = 5.2; if (y === y0 + 4 || y === y1 - 3) v = 1.8; if (x === x0) v += 1; if (x === x1) v -= 1.2; pset(x, y, c_pqTono(CR, v, x, y)); }
    for (let k = 0; k < 7; k++) { const cx = x0 + 10 + k * 15.3, cy = 150; rect(cx - 4, cy - 4, cx + 4, cy + 3, P.cr5); rect(cx - 3, cy - 5, cx + 3, cy - 5, P.cr6); rect(cx - 4, cy + 4, cx + 4, cy + 4, P.cr2); const tg = k % 3; if (tg === 0) { pset(cx - 2, cy, P.cr2); pset(cx, cy, P.cr2); pset(cx + 2, cy, P.cr2); } else if (tg === 1) { pset(cx, cy - 2, P.cr2); pset(cx - 2, cy, P.cr2); pset(cx + 2, cy, P.cr2); pset(cx, cy + 2, P.cr2); pset(cx, cy, P.cr6); } else { rect(cx - 2, cy + 1, cx + 2, cy + 1, P.cr2); pset(cx - 1, cy - 2, P.cr2); pset(cx + 1, cy - 2, P.cr2); } }
    // las patas de piedra (los soportes del bloque) que asoman a los lados
    for (const lx of [x0 - 6, x1 + 2]) { rect(lx, y0 + 6, lx + 4, y1, P.cr3); rect(lx, y0 + 6, lx + 4, y0 + 6, P.cr5); } }
  // las vasijas de ofrenda en el suelo, junto al sarcófago
  for (const [vx, vy, c] of [[90, 158, 0], [228, 160, 1], [238, 156, 2]]) { const col = [hex('#7a4a32'), hex('#8a5a3a'), hex('#6a3e2a')][c]; disco(vx, vy - 3, 3.5, col); rect(vx - 2, vy - 8, vx + 2, vy - 6, col); rect(vx - 3, vy - 8, vx + 3, vy - 8, hex('#a8784a')); pset(vx - 2, vy - 4, hex('#b88a5a')); rect(vx - 3, vy, vx + 3, vy, P.cr1); for (let i = -2; i <= 2; i += 2) pset(vx + i, vy - 3, hex('#4a2a1a')); }
}

// un señor de la noche en relieve de estuco, en un panel rebajado, en coordenadas del panel (u 0–1 a lo ancho, v 0–1
// de arriba abajo; du, dv: un píxel en esas unidades, para el contorno): −1 fuera, 0 fondo del panel, 1 cuerpo,
// 2 contorno inciso, 3 luz, 4 resto de rojo, 5 marco del panel. De perfil hacia la derecha: el tocado de plumas que cae
// hacia atrás, la cabeza, el torso con el collar, el faldellín, las piernas y los pies, y el brazo que sostiene el cetro
const c_pqSenorNiv = [2.2, 5.4, 1.2, 6.8, 0, 4.4];

function c_pqSenorEs(u, v) {
  const toc = Math.hypot((u - 0.36) / 0.26, (v - 0.13) / 0.1) < 1 || (v > 0.1 && v < 0.34 && u > 0.14 && u < 0.3 && (u - 0.14) * 1.8 > v - 0.12);
  const cab = Math.hypot((u - 0.54) / 0.12, (v - 0.25) / 0.075) < 1 || (u > 0.62 && u < 0.68 && v > 0.24 && v < 0.29);
  const tor = v >= 0.32 && v < 0.6 && u > 0.38 - (v - 0.32) * 0.1 && u < 0.66 - (v - 0.32) * 0.15, fal = v >= 0.58 && v < 0.7 && u > 0.33 && u < 0.69;
  const pie = (v >= 0.7 && v < 0.94 && (Math.abs(u - 0.43) < 0.05 || Math.abs(u - 0.59) < 0.05)) || (v >= 0.94 && v < 0.98 && ((u > 0.38 && u < 0.52) || (u > 0.54 && u < 0.68)));
  const bra = v > 0.4 && v < 0.45 && u > 0.6 && u < 0.84, cet = Math.abs(u - 0.86) < 0.025 && v > 0.16 && v < 0.98, cetP = Math.hypot((u - 0.86) / 0.06, (v - 0.15) / 0.04) < 1;
  return toc ? (v < 0.09 || u < 0.2 ? 4 : 3) : cab ? 3 : tor ? 1 : fal ? 3 : pie || bra || cet || cetP ? 1 : 0;
}

function c_pqSenor(u, v, du = 0.05, dv = 0.04) {
  if (u < 0 || u > 1 || v < 0 || v > 1) return -1;
  if (u < 0.05 || u > 0.95 || v < 0.03 || v > 0.985) return 5;
  const s = c_pqSenorEs(u, v); if (!s) return (c_pqSenorEs(u - du, v) || c_pqSenorEs(u, v - dv)) ? 1 : 0;   // la sombra que arroja el relieve
  if (!c_pqSenorEs(u + du, v) || !c_pqSenorEs(u, v + dv) || !c_pqSenorEs(u - du, v) || !c_pqSenorEs(u, v - dv)) return 2;
  if (s === 1 && Math.abs(v - 0.36) < 0.015) return 4;   // el collar de jade… en rojo de estuco
  return s;
}

// por dónde pasea el haz de la linterna sobre la losa cuando la escena no lo fija
const c_pqHazCerca = (t, o) => (o.lado ? [156 + Math.sin(t * 0.45) * 70, 94 + Math.sin(t * 0.7) * 28] : [160 + Math.sin(t * 0.5) * 26, 97 + Math.sin(t * 0.33) * 50]);

function c_pqLosaCerca(R, t, o) {
  const P = c_pqP, lado = !!o.lado;
  // el fondo: el suelo de losas de la cripta y, alrededor de la losa, la cara de arriba del gran bloque del sarcófago
  // (piedra más clara, con su banda de cartuchos tallados y su canto); casi negro arriba (la zona de Atom tranquila)
  R.copiar(c_pqFijo(R, 'pq-losaCerca' + (lado ? '-lado' : ''), () => {
    const [bx0, by0, bx1, by1] = lado ? [22, 14, 290, 178] : [88, 4, 232, 182], CRr = [P.cr0, P.cr1, P.cr2, P.cr3, P.cr4, P.cr5, P.cr6];
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
      const dentro = x >= bx0 && x <= bx1 && y >= by0 && y <= by1; let v;
      if (dentro) { const bd = Math.min(x - bx0, bx1 - x, y - by0, by1 - y), banda = bd > 3 && bd < 13; v = 3.2 + (h(x >> 1, y >> 1, 792) - 0.5) * 0.8 + (h(x, y, 793) - 0.5) * 0.4 - (bd < 2 ? 0.8 : 0) + (bd === 0 ? 1.6 : 0);
        if (banda) { const q = ((x - bx0) + (y - by0)) % 16, enC = q > 2 && q < 14 && bd > 4 && bd < 12; v = enC ? 4.0 + (((x * 3 + y * 5) % 9 === 0) ? -2 : 0) : 2.5; }
        v -= Math.max(0, (y - by0) < 30 ? (30 - (y - by0)) / 30 : 0) * 1.4; }
      else { const fx = Math.floor((x + (Math.floor(y / 22) % 2) * 20) / 40), jt = y % 22 === 0 || (x + (Math.floor(y / 22) % 2) * 20) % 40 === 0; v = 1.6 + (h(fx, Math.floor(y / 22), 794) - 0.5) * 0.6 - (jt ? 0.8 : 0) + (h(x, y, 795) - 0.5) * 0.4; }
      if (x > 268 && y < 50) v = Math.min(v, 1) + (h(x >> 2, y >> 2, 796) - 0.5) * 0.2;
      R.pset(x, y, c_pqTono(CRr, v, x, y)); }
    for (const [vx, vy] of lado ? [[10, 120], [304, 150], [12, 160]] : [[40, 150], [62, 164], [270, 140], [290, 166]]) { const col = hex('#5a3a2a'); R.disco(vx, vy - 4, 5, col); R.rect(vx - 3, vy - 11, vx + 3, vy - 8, col); R.rect(vx - 4, vy - 11, vx + 4, vy - 11, hex('#7a5a3a')); R.pset(vx - 3, vy - 6, hex('#8a6a48')); R.rect(vx - 5, vy + 1, vx + 5, vy + 1, P.cr0); }
  }));
  const li = o.linterna === null ? null : (o.linterna ?? c_pqHazCerca(t, o));
  const [cx, cy, w] = lado ? [156, 94, o.ancho ?? 140] : [160, 100, o.ancho ?? 92];
  // la sombra que la losa arroja sobre el canto
  { const hw = (lado ? w * 0.85 : w / 2) + 3, hh = (lado ? w / 2 : w * 0.85) + 3; for (let y = Math.round(cy - hh + 4); y <= Math.round(cy + hh + 4); y++) for (let x = Math.round(cx - hw + 4); x <= Math.round(cx + hw + 4); x++) if (x >= 0 && x < 320 && y >= 0 && y < 180) R.pset(x, y, P.cr0); }
  if (li) c_pqLuz(R, li[0], li[1], 50, 0.4, P.luzF, 0.8);
  const r = c_losa(R, cx, cy, t, { ancho: w, lado, sueno: o.sueno, real: o.real, ambiente: li ? 0.55 : 0.92, foco: li ? [li[0], li[1], lado ? 62 : 52] : null });
  return { suelo: 180, libre: [20, 300], losa: [cx, cy], losaCaja: r.caja, linterna: li, M: r.M };
}

function c_pqTaller(R, t, o) {
  const P = c_pqP;
  R.copiar(c_pqFijo(R, 'pq-taller', () => c_pqTallerFijo(R)));
  // las estrellas que titilan (fuera de la zona de Atom y de la barra del año, que quedan con las suyas tenues)
  for (let k = 0; k < 40; k++) { const x = Math.round(h(k, 1, 794) * 319), y = Math.round(h(k, 2, 794) * 38); if (y > 39) continue; const tw = Math.sin(t * (1.3 + h(k, 3, 794) * 2) + k); if (tw > 0.2) R.pset(x, y, c_pqCalma(x, y) ? P.n4 : tw > 0.8 ? P.est : P.n4); }
  // las antorchas de la pirámide lejana, y las luciérnagas de la selva
  for (const [ax, ay] of [[214, 84], [232, 70]]) R.pset(ax, ay - (Math.sin(t * 7 + ax) > 0 ? 1 : 0), Math.sin(t * 9 + ay) > -0.3 ? P.fuegoL : P.fuego);
  for (let k = 0; k < 14; k++) { const x = Math.round(h(k, 1, 795) * 320 + Math.sin(t * 0.5 + k) * 6), y = Math.round(70 + h(k, 2, 795) * 50 + Math.cos(t * 0.4 + k * 2) * 4); if ((x < 30 || x > 270 || y < 66) && Math.sin(t * 2.2 + k * 1.7) > 0.5) { R.pset(x, y, P.luci); if (Math.sin(t * 2.2 + k * 1.7) > 0.9) R.pset(x, y - 1, c_pqMez(P.luci, P.n2, 0.5)); } }
  // las dos antorchas de los postes y su luz que tiembla
  for (const [ax, ay, n] of [[40, 92, 0], [256, 92, 1]]) { c_pqLuz(R, ax, ay + 20, 64 + Math.sin(t * 8 + n) * 3, 0.42 + 0.06 * Math.sin(t * 11 + n * 2), P.luzC, 0.8); c_pqAntorcha(R, ax, ay, t, n); }
  // la losa a medio tallar sobre los troncos
  const tal = o.tallado ?? 0.55;
  c_losa(R, 160, 128, t, { ancho: 74, persp: 0.4, fuga: 0.14, grosor: 5, tallado: tal, ambiente: 0.82, foco: [150, 132, 70], sueno: o.sueno, real: o.real });
  for (const lx of [124, 196]) { R.disco(lx, 154, 4.5, P.paloS); R.disco(lx, 154, 3.5, P.palo); for (let a = 0; a < 6.28; a += 1.4) R.pset(lx + Math.cos(a) * 2, 154 + Math.sin(a) * 2, P.paloL); R.pset(lx, 154, P.paloS); }
  // el aprendiz pequeño que barre al fondo, con su escoba y el polvo
  { const u = Math.sin(t * 0.35), x = Math.round(84 + u * 22), y = 116, b = Math.round(Math.sin(t * 6) * 2), dir = Math.cos(t * 0.35) > 0 ? 1 : -1;
    R.rect(x - 1, y - 7, x + 1, y - 3, hex('#e8e0c8')); R.rect(x - 1, y - 2, x + 1, y, P.piel); R.pset(x - 1, y, P.paloS); R.pset(x + 1, y, P.paloS); R.disco(x, y - 9, 1.6, P.piel); R.rect(x - 1, y - 11, x + 1, y - 11, P.n0);
    R.linea(x + dir, y - 6, x + dir * 4 + b, y, P.palmaS); R.linea(x + dir * 3 + b, y, x + dir * 6 + b, y, P.palmaL); if (Math.sin(t * 6) > 0.5) { R.pset(x + dir * 7 + b, y - 1, P.suelTL); R.pset(x + dir * 8 + b, y - 2, P.suelTL); } }
  return { suelo: 160, libre: [16, 300], zonas: [[16, 100], [218, 300]], losa: [160, 128], losaCaja: [118, 108, 202, 152], antorchas: [[40, 92], [256, 92], [298, 104]], banco: [56, 104, 134], pigmentos: [[64, 130], [76, 130], [88, 130]], luna: [64, 30] };
}

function c_pqTallerFijo(R) {
  const P = c_pqP, { pset, rect, linea, disco, poligono } = R, N = [P.n0, P.n1, P.n2, P.n3, P.n4];
  // el cielo de noche, tramado, con estrellas fijas tenues y la luna con su halo
  for (let y = 0; y < 100; y++) for (let x = 0; x < 320; x++) pset(x, y, c_pqTono(N, 0.6 + y / 100 * 2.6 + (h(x >> 3, y >> 2, 796) - 0.5) * 0.3, x, y));
  for (let k = 0; k < 70; k++) { const x = Math.round(h(k, 1, 797) * 319), y = Math.round(h(k, 2, 797) ** 1.3 * 70); if (!c_pqCalma(x, y)) pset(x, y, k % 4 ? P.n4 : P.est); }
  { const [lx, ly, lr] = [64, 30, 6]; for (let y = ly - 14; y <= ly + 14; y++) for (let x = lx - 14; x <= lx + 14; x++) { const d = Math.hypot(x - lx, y - ly); if (d > lr && d < 14 && c_pqU(x, y) < (14 - d) / 16) pset(x, y, P.n4); }
    disco(lx, ly, lr, P.luna); disco(lx + 2, ly + 1, 1.5, P.lunaS); disco(lx - 2, ly - 2, 1, P.lunaS); pset(lx + 1, ly - 3, P.lunaS); }
  // a lo lejos, la pirámide en obras con su andamio, recortada contra el cielo, y la selva oscura
  for (let i = 0; i < 7; i++) { const yb = 114 - i * 7, hw = 44 - i * 5; for (let y = yb - 6; y <= yb; y++) for (let x = 214 - hw; x <= 214 + hw; x++) pset(x, y, c_pqTono([P.n2, P.n3, P.n4, hex('#3a4870')], (y === yb - 6 ? 3.2 : 1.9) - (x - 214 + hw) / (2 * hw) * 1.2 + (h(x >> 1, y, 797) - 0.5) * 0.5, x, y)); }
  for (let y = 64; y <= 114; y += 2) rect(210, y, 218, y, hex('#46547a'));
  for (const x of [198, 205, 223, 230]) linea(x, 58, x, 72, hex('#4a3e30')); for (const y of [60, 66]) linea(196, y, 232, y, hex('#4a3e30')); linea(198, 58, 230, 72, hex('#3a3026'));
  for (const [bx, by] of [[200, 56], [212, 54], [222, 56]]) { rect(bx, by, bx + 6, by + 3, hex('#3a4668')); rect(bx, by, bx + 6, by, hex('#5a6a90')); }
  for (let x = 0; x < 320; x++) { const top = Math.round(96 + 6 * Math.sin(x * 0.05) + 4 * Math.sin(x * 0.17 + 1) - Math.abs(Math.sin(x * 0.31)) * 4); for (let y = top; y < 126; y++) if (!(x > 186 && x < 258 && y < 112 && top > 100)) pset(x, y, c_pqTono([P.n0, P.n1, hex('#0e1a1a'), hex('#14261e')], 2.4 - (y - top) * 0.06 + (h(x >> 1, y >> 1, 798) - 0.5) * 0.8, x, y)); }
  // el suelo de tierra apisonada con lascas de piedra y la luz cálida en el centro
  for (let y = 112; y < 180; y++) for (let x = 0; x < 320; x++) { const l = Math.max(0, 1 - Math.hypot((x - 160) / 170, (y - 140) / 60)); pset(x, y, c_pqTono([P.n1, P.suelTS, P.suelT, P.suelTL], 0.8 + l * 2.2 + (h(x >> 1, y, 799) - 0.5) * 0.7 + ((x * 3 + y * 7) % 23 === 0 ? 0.6 : 0), x, y)); }
  for (let k = 0; k < 70; k++) { const x = Math.round(100 + (h(k, 1, 800) - 0.5) * 180), y = Math.round(146 + h(k, 2, 800) * 30); pset(x, y, k % 3 ? P.c5 : P.c3); if (k % 4 === 0) pset(x + 1, y, P.c2); }
  // los tableros tallados apoyados al fondo
  for (const [bx, bw] of [[146, 18], [168, 14], [186, 16]]) { poligono([[bx, 116], [bx + bw, 116], [bx + bw + 2, 92], [bx + 2, 92]], (x, y) => c_pqTono([P.c1, P.c2, P.c3, P.c4], 2 + (h(x, y, 801) - 0.5) * 0.8 - (x - bx) / bw * 0.6, x, y)); for (let y = 96; y < 114; y += 6) for (let x = bx + 4; x < bx + bw - 2; x += 5) { rect(x, y, x + 2, y + 3, P.c4); pset(x + 1, y + 1, P.c1); } }
  // el techo de palma por dentro: las varas, la palma tramada y el borde deshilachado
  for (let y = 36; y < 64; y++) for (let x = 0; x < 320; x++) { const borde = 58 + Math.round(Math.sin(x * 0.7) * 2 + h(x, 1, 802) * 3); if (y > borde) continue; if (x > 268 && y < 48) { pset(x, y, P.n1); continue; }
    const fibra = ((x + y * 2) % 4 === 0) || ((x * 3 - y) % 7 === 0), v = 1.8 + (y - 36) / 28 * 0.8 + (h(x >> 1, y, 803) - 0.5) * 0.8 - (fibra ? 0.8 : 0); pset(x, y, c_pqTono([hex('#2a2010'), P.palmaS, P.palma, P.palmaL], v, x, y)); }
  for (const vy of [42, 52]) linea(0, vy, 268, vy, P.paloS);
  // los postes de la palapa, con sus ataduras
  for (const px of [30, 250]) { rect(px, 50, px + 6, 160, P.palo); rect(px + 4, 50, px + 6, 160, P.paloS); rect(px, 50, px, 160, P.paloL); for (let y = 54; y < 160; y += 4) pset(px + 2 + ((y * 5) % 3), y, P.paloS); for (const yy of [60, 61, 110, 111]) rect(px - 1, yy, px + 7, yy, P.cuerda); }
  // el banco de los pigmentos: cuencos rojo, azul y verde, el pincel, los cinceles y los mazos
  { rect(56, 132, 112, 134, P.paloL); rect(56, 135, 112, 135, P.paloS); for (const lx of [58, 108]) rect(lx, 136, lx + 2, 160, P.palo);
    for (const [bx, c] of [[64, hex('#c8402a')], [76, hex('#2a6ac8')], [88, hex('#3aa86a')]]) { disco(bx, 131, 4, P.c2); rect(bx - 4, 127, bx + 4, 128, P.c4); rect(bx - 3, 128, bx + 3, 128, c); pset(bx - 2, 128, c_pqMez(c, hex('#ffffff'), 0.4)); }
    linea(96, 130, 106, 126, P.paloL); pset(106, 126, P.c6); for (const [cx2, cy2] of [[60, 147], [70, 149]]) { linea(cx2, cy2, cx2 + 8, cy2 - 1, P.c1); pset(cx2 + 8, cy2 - 1, P.c5); }
    rect(80, 144, 86, 148, P.paloS); rect(80, 144, 86, 144, P.paloL); linea(86, 146, 96, 150, P.palo); }
  // el petate bajo el banco y los bloques de caliza en bruto que esperan, apilados
  { for (let y = 156; y < 166; y++) for (let x = 46 + (y - 156); x < 124 + (y - 156); x++) pset(x, y, ((x + y) % 4 < 2) !== ((x - y) % 6 < 3) ? P.palmaL : P.palma); rect(46, 155, 124, 155, P.palmaS);
    for (const [bx, by, bw, bh] of [[196, 142, 18, 10], [200, 133, 14, 9], [232, 146, 12, 8]]) { for (let y = by; y <= by + bh; y++) for (let x = bx; x <= bx + bw; x++) pset(x, y, c_pqTono([P.c1, P.c2, P.c3, P.c4, P.c5], (y === by ? 4.2 : 3 - (x - bx) / bw) + (h(x, y, 810) - 0.5) * 0.9, x, y)); rect(bx + bw, by + 1, bx + bw, by + bh, P.c1); } }
  // el cesto y el cántaro de agua a la derecha (y nada más a la derecha: ahí trabaja el escultor)
  { poligono([[222, 148], [236, 148], [234, 160], [224, 160]], (x, y) => ((x + y) % 2 ? P.palma : P.palmaS)); rect(221, 147, 237, 147, P.palmaL);
    disco(246, 153, 6, hex('#8a5a3a')); rect(243, 144, 249, 147, hex('#8a5a3a')); rect(242, 144, 250, 144, hex('#a8784a')); pset(243, 151, hex('#b88a5a')); for (let x = 241; x <= 251; x += 2) pset(x, 154, hex('#5a3420')); }
}

function c_pqTallerCerca(R, t, o) {
  const P = c_pqP;
  R.copiar(c_pqFijo(R, 'pq-tallerCerca', () => {
    // el suelo de tierra visto desde arriba, el tronco de debajo, el poste y la noche al fondo arriba
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const l = Math.max(0, 1 - Math.hypot((x - 130) / 220, (y - 110) / 120));
      R.pset(x, y, y < 22 ? c_pqTono([P.n0, P.n1, P.n2], 0.5 + y / 22 * 1.6 + (h(x >> 2, y >> 1, 804) - 0.5) * 0.4, x, y) : c_pqTono([P.n1, P.suelTS, P.suelT, P.suelTL], 0.6 + l * 2.6 + (h(x >> 1, y, 805) - 0.5) * 0.7, x, y)); }
    for (let x = 0; x < 320; x++) { const b = 22 + Math.round(Math.sin(x * 0.4) + h(x, 2, 806) * 2); for (let y = 18; y <= b; y++) if (!(x > 268)) R.pset(x, y, (x + y) % 3 ? P.palmaS : hex('#2a2010')); }
    for (let k = 0; k < 90; k++) { const x = Math.round(h(k, 1, 807) * 320), y = Math.round(30 + h(k, 2, 807) * 150); R.pset(x, y, k % 3 ? P.c5 : P.c3); if (k % 3 === 0) R.pset(x + 1, y, P.c2); }
    for (const [ly, lr] of [[40, 6], [168, 7]]) { for (let y = ly - lr; y <= ly + lr; y++) for (let x = 40; x < 290; x++) { const d = Math.abs(y - ly) / lr; R.pset(x, y, c_pqTono([P.paloS, P.palo, P.paloL], 2.2 - d * 2 + (h(x >> 2, y, 808) - 0.5) * 0.8 - ((x * 7) % 19 === 0 ? 1 : 0), x, y)); } R.disco(290, ly, lr, P.paloL); R.disco(290, ly, lr - 2, P.palo); }
    R.rect(8, 0, 18, 179, P.palo); R.rect(15, 0, 18, 179, P.paloS); R.rect(8, 0, 9, 179, P.paloL); for (const yy of [70, 71, 72]) R.rect(7, yy, 19, yy, P.cuerda);
    // el cuenco de almagre y el pincel, y un cuenco de agua, en el suelo a la derecha
    R.disco(286, 120, 8, P.c2); R.disco(286, 119, 7, P.c4); R.disco(286, 119, 5, hex('#b03a24')); R.disco(284, 117, 1.5, hex('#e07050')); R.linea(270, 132, 290, 112, P.paloL); R.linea(270, 133, 290, 113, P.paloS); R.rect(289, 110, 292, 113, P.c6);
    R.disco(290, 150, 7, P.c2); R.disco(290, 149, 6, hex('#2a3a4a')); R.pset(288, 147, hex('#8aa8c8'));
    // un cesto con cinceles y mazos de recambio, y el montón de lascas barridas, abajo a la izquierda
    R.poligono([[30, 140], [58, 140], [54, 164], [34, 164]], (x, y) => (((x + y) % 4 < 2) !== ((x - y) % 6 < 3) ? P.palmaL : P.palma)); R.rect(29, 139, 59, 140, P.palmaS); R.rect(34, 164, 54, 165, P.n1);
    for (const [a, b, c] of [[36, 138, 1], [42, 136, 0], [48, 137, 1], [53, 135, 0]]) { R.linea(a, b + 4, a + 2, b - 6, c ? P.c4 : P.paloL); R.pset(a + 2, b - 7, c ? P.c6 : P.palo); }
    for (let k = 0; k < 40; k++) { const a = h(k, 1, 812) * 3.14, r = h(k, 2, 812) * 14, x = Math.round(62 + Math.cos(a) * r * 1.4), y = Math.round(172 - Math.sin(a) * r * 0.6); R.pset(x, y, k % 3 ? P.c5 : P.c3); if (k % 4 === 0) R.pset(x + 1, y, P.c1); }
  }));
  // la antorcha y su luz que tiembla
  c_pqLuz(R, 24, 80, 120, 0.3 + 0.05 * Math.sin(t * 9), P.luzC, 0.9); c_pqAntorcha(R, 24, 58, t, 4);
  // la losa a medio tallar, vista desde arriba
  const tal = o.tallado ?? 0.6, r = c_losa(R, 160, 104, t, { ancho: 150, persp: 0.5, fuga: 0.1, grosor: 6, tallado: tal, ambiente: 0.86, foco: [120, 110, 120], sueno: o.sueno, real: o.real });
  // el cincel y el mazo sobre la piedra, en el frente del tallado
  const [fx, fy] = r.M(62, Math.max(30, r.frente + 4));
  if (o.cincel !== false) {
    // el cincel de piedra (pedernal) con su filo claro, y el mazo de madera de mango largo, con sus sombras
    R.poligono([[fx + 1, fy + 3], [fx + 26, fy - 5], [fx + 27, fy - 1], [fx + 2, fy + 6]], P.c0);
    R.poligono([[fx, fy], [fx + 25, fy - 8], [fx + 26, fy - 4], [fx + 1, fy + 3]], (X, Y) => c_pqTono([P.c1, P.c2, P.c4, P.c5, P.c6], 3 - (Y - fy + (X - fx) * 0.32) * 0.5 + (h(X, Y, 811) - 0.5) * 0.8, X, Y)); R.linea(fx, fy, fx, fy + 3, P.c6); R.linea(fx + 1, fy, fx + 24, fy - 8, P.c6);
    const mx = fx + 34, my = fy + 12; R.rect(mx + 1, my + 2, mx + 13, my + 11, P.c0); R.linea(mx + 13, my + 8, mx + 40, my + 16, P.c0);
    R.rect(mx, my, mx + 12, my + 9, P.palo); R.rect(mx, my, mx + 12, my + 1, P.paloL); R.rect(mx + 10, my, mx + 12, my + 9, P.paloS); R.rect(mx, my + 9, mx + 12, my + 9, P.paloS); for (let y = my + 3; y < my + 8; y += 2) R.linea(mx + 2, y, mx + 8, y, P.paloS);
    for (const d of [0, 1, 2]) R.linea(mx + 12, my + 4 + d, mx + 38, my + 12 + d, d === 0 ? P.paloL : d === 1 ? P.palo : P.paloS); }
  for (let k = 0; k < 8; k++) { const x = Math.round(fx - 10 + h(k, 1, 809) * 40), y = Math.round(fy + 2 + h(k, 2, 809) * 6); R.pset(x, y, P.c6); }
  return { suelo: 176, libre: [20, 300], losa: [160, 104], losaCaja: r.caja, frente: [fx, fy], antorcha: [24, 58], M: r.M };
}

// las rampas de la losa: la caliza de la sombra a la luz (diez tonos), las llamas, el metal del «fuselaje», el jade, el
// verde quetzal, el estuco rojo y el azul del halo de sueño
const c_losaLZ = ['#141210', '#24211c', '#3a372e', '#55524a', '#706c60', '#8c887a', '#a8a492', '#c4c0ac', '#dcd8c4', '#f0ecd8'].map(hex);

const c_losaFL = ['#8a1a10', '#d0401a', '#ff7a22', '#ffb43a', '#ffe88a'].map(hex);

const c_losaMT = ['#4a5a72', '#7a8ca6', '#a8bad0', '#d4e2f0', '#f4f8fc'].map(hex);

const c_losaJA = ['#0e4a32', '#1a6a4a', '#2a8a5a', '#3aa87a', '#7ad8a8', '#c0f0d4'].map(hex);

const c_losaQU = ['#0e4a2a', '#1a7a4a', '#2aa05a', '#5ac87a', '#a8e8a0', '#e0f8c8'].map(hex);

const c_losaER = ['#5a1e14', '#8a3428', '#b04a36', '#d0684e', '#ec9a7a', '#f8c8a8'].map(hex);

const c_losaSU = ['#2a3ab8', '#6a8aff', '#d0e0ff'].map(hex);

// las formas de la losa en sus coordenadas (U 0–100, V 0–170), una sola vez: polígonos con su parte (l), las líneas
// incisas y los puntos
let c_losaF = null;

function c_losaFormas() {
  if (c_losaF) return c_losaF;
  const formas = [], lineas = [], puntos = [];
  const circ = (U, V, r, n = 14) => Array.from({ length: n }, (_, i) => [U + Math.cos(i / n * 6.2832) * r, V + Math.sin(i / n * 6.2832) * r]);
  const cap = (U0, V0, U1, V1, r) => { const a = Math.atan2(V1 - V0, U1 - U0), p = []; for (let i = 0; i <= 6; i++) { const b = a - 1.5708 + i / 6 * 3.1416; p.push([U1 + Math.cos(b) * r, V1 + Math.sin(b) * r]); } for (let i = 0; i <= 6; i++) { const b = a + 1.5708 + i / 6 * 3.1416; p.push([U0 + Math.cos(b) * r, V0 + Math.sin(b) * r]); } return p; };
  const add = (p, l) => formas.push({ p, l, v: p.reduce((s, q) => s + q[1], 0) / p.length });
  // el marco: cartuchos de glifos redondeados (octógonos) con puntos, aros, barras y volutas dentro
  const cart = (U, V, k) => { const r = 3.7, c = 1.3; add([[U - r + c, V - r], [U + r - c, V - r], [U + r, V - r + c], [U + r, V + r - c], [U + r - c, V + r], [U - r + c, V + r], [U - r, V + r - c], [U - r, V - r + c]], 'glifo');
    const tipo = k % 5; if (tipo === 0) puntos.push([U - 1.8, V], [U, V], [U + 1.8, V]); else if (tipo === 1) { puntos.push([U, V]); for (let i = 0; i < 8; i++) puntos.push([U + Math.cos(i * 0.785) * 2.2, V + Math.sin(i * 0.785) * 2.2]); }
    else if (tipo === 2) { lineas.push([U - 2.2, V + 1, U + 2.2, V + 1]); puntos.push([U - 1.2, V - 1.4], [U + 1.2, V - 1.4]); } else if (tipo === 3) { for (let i = 0; i < 6; i++) puntos.push([U - 1.5 + Math.cos(i * 1.05) * 1.6, V + Math.sin(i * 1.05) * 1.6]); puntos.push([U + 1.8, V + 1.6]); }
    else { puntos.push([U - 1.4, V - 1.4], [U + 1.4, V - 1.4], [U - 1.4, V + 1.4], [U + 1.4, V + 1.4]); } };
  let k = 0;
  for (let U = 9; U <= 91; U += 10.25) { cart(U, 4.6, k++); cart(U, 165.4, k++); }
  for (let V = 17; V <= 153; V += 11.4) { cart(4.6, V, k++); cart(95.4, V, k++); }
  // el árbol del mundo: el tronco con su raíz, los brazos en cruz, la serpiente bicéfala y sus cabezas, las cuentas
  add(cap(50, 112, 50, 36, 4.7), 'arbol'); add(cap(44, 113, 56, 113, 2.6), 'arbol');
  add(cap(18, 54, 82, 54, 3.3), 'arbol');
  for (const sg of [-1, 1]) { const ex = 50 + sg * 35; add(cap(50 + sg * 32, 54, ex, 47.5, 2.7), 'arbol'); add(circ(ex, 46, 4.3), 'arbol');
    add(cap(ex + sg * 2, 43.5, ex + sg * 6.5, 40.5, 1.4), 'arbol'); add(cap(ex + sg * 2, 48.5, ex + sg * 6.5, 50.5, 1.4), 'arbol'); puntos.push([ex + sg * 0.5, 45]);
    for (const du of [24, 31]) add(circ(50 + sg * du, 61, 1.5, 8), 'arbol'); }
  for (let U = 22; U <= 78; U += 3.2) add(circ(U, 49.3 + Math.sin(U * 0.45) * 1.3, 1.7, 8), 'arbol');
  add(cap(42, 33.5, 58, 33.5, 2.3), 'arbol'); add(circ(50, 30, 2.6, 10), 'arbol');
  lineas.push([45.6, 98, 54.4, 98], [45.6, 88, 54.4, 88], [45.8, 66, 54.2, 66], [46, 42, 54, 42]);
  for (let i = 0; i < 10; i++) puntos.push([50 + Math.cos(i * 0.63) * 2.6, 77 + Math.sin(i * 0.63) * 2.6]); puntos.push([50, 77]);
  // el ave sagrada en la copa: el cuerpo, el ala, la cabeza con su cresta y su pico, la cola larga
  add(cap(45, 24, 31, 35, 1.8), 'ave'); add(cap(46.5, 25.5, 35, 40, 1.5), 'ave');
  add(circ(50, 21, 6.4), 'ave'); add(circ(51.5, 24.5, 3.4, 10), 'pecho'); add([[47, 18], [37, 6.5], [34.5, 11], [36.5, 16], [44, 24]], 'ave');
  add(circ(58.5, 13, 4.3, 12), 'ave'); add(cap(57, 9.5, 52.5, 3.8, 1.4), 'ave'); add(cap(55, 10, 50, 6.5, 1.1), 'ave'); add([[61.5, 10.5], [67.5, 13], [66, 17.5], [61.5, 15.5]], 'ave');
  puntos.push([59.5, 12.2]); lineas.push([40, 11, 44.5, 19.5], [37.5, 12.5, 42, 20.5], [35.5, 32, 43, 26], [38, 37, 45, 28], [62, 13.4, 66.5, 14.6]);
  // las fauces del inframundo: la U con su boca, los dientes, los ojos, las cejas y los hocicos enroscados
  { const p = []; for (let i = 0; i <= 16; i++) { const a = i / 16 * 3.1416; p.push([50 + Math.cos(a) * 38.5, 139 + Math.sin(a) * 20.5]); } for (let i = 16; i >= 0; i--) { const a = i / 16 * 3.1416; p.push([50 + Math.cos(a) * 26, 137.5 + Math.sin(a) * 11]); } add(p, 'fauces'); }
  for (const U of [31, 37.5, 44, 50, 56, 62.5, 69]) { const vi = 137.5 + 11 * Math.sqrt(Math.max(0, 1 - ((U - 50) / 26) ** 2)); add([[U - 1.8, vi + 0.5], [U + 1.8, vi + 0.5], [U, vi - 3.6]], 'fauces'); }
  for (const sg of [-1, 1]) { add(cap(50 + sg * 36, 140, 50 + sg * 40, 126, 3.3), 'fauces'); add(cap(50 + sg * 40, 126, 50 + sg * 33, 120.5, 2.6), 'fauces'); add(circ(50 + sg * 33, 121.5, 1.8, 8), 'fauces');
    add(circ(50 + sg * 27, 147.5, 3.4, 12), 'fauces'); puntos.push([50 + sg * 27, 147.5]); lineas.push([50 + sg * 22, 143, 50 + sg * 31, 142.5], [50 + sg * 14, 150, 50 + sg * 20, 156]); }
  // Pakal reclinado: el tronco del cuerpo, la falda y el cinturón, las piernas, los brazos, la cabeza y el tocado
  add(cap(57, 128, 41, 113, 5.1), 'pakal'); add(cap(52, 128.5, 61, 131, 2.5), 'pakal');
  add(cap(57, 128, 70, 117, 3.8), 'pakal'); add(cap(70, 117, 76, 131, 3.2), 'pakal'); add(cap(76, 131.5, 81.5, 133, 1.9), 'pakal');
  add(cap(41, 118, 45, 127, 2), 'pakal'); add(cap(45, 127, 52, 127, 1.8), 'pakal');
  add(cap(44, 114.5, 51, 121, 2.3), 'pakal'); add(cap(51, 121, 55, 112, 2), 'pakal'); add(circ(55.5, 110.5, 2.2, 10), 'pakal');
  add(circ(35, 107, 5.3), 'pakal'); add(cap(31, 103, 24, 97, 2.3), 'casco'); add(cap(24, 97, 17.5, 101, 1.9), 'casco'); add(cap(29, 101.5, 22, 104, 1.6), 'casco');
  puntos.push([37.5, 106], [39.5, 115.5], [42.5, 114.5], [45.5, 113.5], [72, 118]); lineas.push([33, 110.5, 36.5, 111], [53, 126.5, 59, 129], [24, 98, 21, 102]);
  // las volutas y las cuentas de los huecos
  for (const [U, V, r] of [[17, 84, 3.6], [83, 86, 3.6], [21, 24, 3.2], [79, 27, 3.2], [86, 106, 3.4], [15, 113, 3], [16, 68, 2.6], [84, 68, 2.6]]) { add(circ(U, V, r), 'adorno'); for (let i = 0; i < 10; i++) puntos.push([U + Math.cos(i * 0.63) * r * 0.55, V + Math.sin(i * 0.63) * r * 0.55]); }
  for (const sg of [-1, 1]) for (const [du, dv] of [[22, 70], [25, 73], [28, 70], [30, 96], [33, 92], [36, 96]]) add(circ(50 + sg * du, dv, 1.35, 8), 'adorno');
  add(cap(66, 94, 74, 90, 1.4), 'adorno'); add(cap(74, 90, 77, 96, 1.2), 'adorno'); add(cap(26, 128, 20, 124, 1.3), 'adorno'); add(cap(64, 106, 70, 102, 1.2), 'adorno');
  return (c_losaF = { formas, lineas, puntos });
}

// la paleta de Nazca: las piedras de barniz (oscuras), la tierra clara de debajo, la arena de las quebradas, la bruma, y
// las luces del atardecer
const d_NZ = pal({
  bruma: '#d8c4b4', brumaT: '#e8b4a0', carretera: '#5a5250', carreteraL: '#7a706a', camion: '#c8442a', polvo: '#e0c8a8',
  cuerda: '#f4ecd0', estaca: '#6a4426', estacaL: '#a8784a', poncho: '#b8442e', ponchoL: '#e07a4a', poncho2: '#3a6a8a', poncho2L: '#5a9aba', pelo: '#1a1210', piel: '#a8704a',
  aviocuerpo: '#f4f4f0', avioS: '#b8bcc4', avioRojo: '#c83a2a', vidrio: '#3a5a7a', sombra: '#2a1810',
  adobe: '#b8845a', adobeL: '#e8b080', adobeS: '#7a5434', ventanaL: '#ffd070', alu: '#c8ccd4', aluL: '#f4f0e8', aluS: '#7a7e8a',
  escoba: '#8a5a30', paja: '#d8b060', pajaS: '#a8803a', lona: '#5a6a3a', lonaL: '#8a9a5a', cinta: '#f0d860', cintaS: '#b89a30', cuero: '#6a3a1e', cueroL: '#a8643a',
  huarango: '#4a4a2a', huarangoL: '#6e6a3a', lagarto: '#8a7a4a', lagartoS: '#4a3e24', ave: '#2a1e2a',
});

// las rampas (de oscuro a claro): las piedras de barniz, la tierra clara que hay debajo y la arena de las quebradas
const d_NZP = ['#2e1a16', '#3e241e', '#4e2e24', '#5e382a', '#6e4230', '#7e4e38', '#8e5a42', '#a06a4c'].map(hex);

const d_NZT = ['#a8825e', '#b89470', '#c8a47e', '#d6b48c', '#e2c49c', '#ecd2aa', '#f4e0bc'].map(hex);

const d_NZG = ['#2e2622', '#3c322c', '#4a3e36', '#5a4c42', '#6a5a4e', '#7a685a', '#8a7866', '#9c8a76'].map(hex);

const d_NZA = ['#b49274', '#c4a484', '#d2b494', '#dec4a4', '#e8d2b4'].map(hex);

// rampas del atardecer: las piedras con su filo encendido y la tierra clara teñida de rosa
const d_NZPT = ['#24141a', '#341c1c', '#462620', '#583026', '#6c3a2a', '#844830', '#a85c38', '#d27a48', '#f0a060'].map(hex);

const d_NZTT = ['#9a6a5a', '#b07c64', '#c48e6c', '#d4a078', '#e2b286', '#eec496', '#f8d8aa'].map(hex);

const d_NZBAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

const d_nzU = (x, y) => d_NZBAYER[((y & 3) << 2) | (x & 3)];

const d_nzLim = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

function d_nzMezcla(c1, c2, a) {
  const r1 = c1 & 255, g1 = (c1 >>> 8) & 255, b1 = (c1 >>> 16) & 255;
  return (0xff000000 | (Math.round(b1 + (((c2 >>> 16) & 255) - b1) * a) << 16) | (Math.round(g1 + (((c2 >>> 8) & 255) - g1) * a) << 8) | Math.round(r1 + ((c2 & 255) - r1) * a)) >>> 0;
}

// un color de la rampa P para la luz l (0–1), tramado con la matriz de Bayer (sin escalones lisos)
const d_nzRampa = (P, l, x, y) => P[Math.max(0, Math.min(P.length - 1, Math.floor(l * (P.length - 1) + d_nzU(x, y))))];

// ruido de valor suave (0–1) en coordenadas continuas, con la semilla k
function d_nzRuido(x, y, k = 0) {
  const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, su = u * u * (3 - 2 * u), sv = v * v * (3 - 2 * v);
  const a = h(i, j, k), b = h(i + 1, j, k), c = h(i, j + 1, k), d = h(i + 1, j + 1, k);
  return a + (b - a) * su + (c - a) * sv + (a - b - c + d) * su * sv;
}

// las capas fijas, una vez por clave (const prev = R.usar(b); …; R.usar(prev))
const d_nzCapas = new Map();

function d_nzCapa(R, clave, dibuja) {
  let b = d_nzCapas.get(clave);
  if (!b) { b = R.nuevo(); const prev = R.usar(b); dibuja(); R.usar(prev); d_nzCapas.set(clave, b); }
  return b;
}

// la zona de Atom (x 278–318, y 4–44) y la barra del año: ahí lo que se mueve en el cielo va muy suave
const d_nzAtom = (x, y) => x > 270 && y < 48;

// disco con máscara de cielo (M[i] = 1): las nubes solo pintan cielo; en la zona de Atom, casi transparentes
function d_nzDiscoM(R, M, cx, cy, r, c) {
  const B = R.buf;
  for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) { if (y < 0 || y > 179) continue;
    for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) { if (x < 0 || x > 319) continue; const dx = x + 0.5 - cx, dy = y + 0.5 - cy, i = y * 320 + x;
      if (dx * dx + dy * dy > r * r || !M[i]) continue; B[i] = d_nzAtom(x, y) || y < 16 ? d_nzMezcla(B[i], c, 0.25) : c; } }
}

// cúmulo de tres tonos (sombra abajo, cuerpo, luz arriba) con la base plana, sobre la máscara de cielo; sem, la forma
function d_nzNube(R, M, cx, cy, w, sem, c) {
  const n = 4 + Math.round(w / 12), bolas = [];
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n - 0.5, r = w * (0.13 + 0.15 * Math.cos(u * Math.PI) + 0.07 * h(i, sem, 611)); bolas.push([cx + u * w * 0.86, cy - r * 0.45 + (h(i, sem, 612) - 0.5) * w * 0.06, r]); }
  for (const [x, y, r] of bolas) d_nzDiscoM(R, M, x, y + 1, r, c[0]);
  for (const [x, y, r] of bolas) d_nzDiscoM(R, M, x, y, r * 0.92, c[1]);
  for (const [x, y, r] of bolas) d_nzDiscoM(R, M, x - 1, y - 1.5, r * 0.6, c[2]);
  const B = R.buf, y0 = Math.round(cy + w * 0.08);
  for (let x = Math.round(cx - w * 0.45); x <= Math.round(cx + w * 0.45); x++) for (const yy of [y0, y0 + 1]) { const i = yy * 320 + x; if (x >= 0 && x < 320 && yy >= 0 && yy < 180 && M[i] && !d_nzAtom(x, yy)) B[i] = c[0]; }
}

// cirros: vetas finas y largas que apenas se mueven (dos tonos), sobre la máscara de cielo
function d_nzCirros(R, M, t, n, y0, y1, c, sem) {
  const B = R.buf;
  for (let k = 0; k < n; k++) { const w = 30 + Math.round(h(k, sem, 621) * 50), x0 = ((h(k, sem, 622) * 440 + t * (0.5 + k * 0.2)) % 470) - 80, y = Math.round(y0 + h(k, sem, 623) * (y1 - y0));
    for (let i = 0; i < w; i++) { const x = Math.round(x0 + i), yy = y + Math.round(i * -0.06); if (x < 0 || x > 319 || yy < 0 || h(i >> 2, k, 624) < 0.25) continue; const e = Math.sin(i / w * Math.PI), j = yy * 320 + x;
      if (!M[j] || d_nzAtom(x, yy) || yy < 16) continue; B[j] = e > 0.4 ? c[1] : c[0]; if (e > 0.65 && i % 3 && M[j - 320]) B[j - 320] = c[1]; } }
}

// cielo en degradado tramado entre las paradas P ([fracción, color]) de y0 a y1, en el búfer activo
function d_nzDegradado(R, y0, y1, P) {
  const B = R.buf;
  for (let y = y0; y < y1; y++) { const f = (y - y0) / Math.max(1, y1 - y0 - 1); let i = 0; while (i + 2 < P.length && f > P[i + 1][0]) i++;
    const p = d_nzLim((f - P[i][0]) / Math.max(1e-6, P[i + 1][0] - P[i][0]));
    for (let x = 0; x < 320; x++) B[y * 320 + x] = d_nzU(x, y) < p ? P[i + 1][1] : P[i][1]; }
}

// una cordillera: la cresta (suma de senos, semilla sem) entre y0 − amp e y0, rellena hasta yb; la ladera con luz a la
// derecha (lu, el color de la cara que mira al sol) y cárcavas verticales; abajo se funde tramada con la bruma.
// M: la máscara de cielo, que se borra donde está el monte. Devuelve la cresta
function d_nzMonte(R, M, y0, amp, yb, P, bruma, sem) {
  const B = R.buf, cr = new Float32Array(321);
  for (let x = 0; x <= 320; x++) cr[x] = y0 - amp * (0.5 + 0.28 * Math.sin(x * 0.021 + sem) + 0.15 * Math.sin(x * 0.057 + sem * 2.3) + 0.07 * Math.sin(x * 0.16 + sem * 4.1));
  for (let x = 0; x < 320; x++) { const yc = Math.round(cr[x]), pend = cr[x + 1] - cr[x];
    for (let y = Math.max(0, yc); y <= yb; y++) { const i = y * 320 + x; M[i] = 0; const p = (y - yb + 6) / 7;
      const surco = Math.sin(x * 0.7 + Math.sin(y * 0.3 + x * 0.05) * 2 + sem) * 0.5 + 0.5, l = 0.5 + pend * 0.9 + (surco - 0.5) * 0.35 * d_nzLim((y - yc) / 6) - (y - yc) * 0.01;
      const c = y === yc ? P[P.length - 1] : d_nzRampa(P, l, x, y); B[i] = p > 0 ? d_nzMezcla(c, bruma, Math.min(1, p) * 0.85) : c; } }
  return cr;
}

// las figuras, en un cuadro de 0 a 100 (v hacia abajo; el pico del colibrí, la cabeza del mono y de la araña arriba):
// trazos (polilíneas) que se recorren en orden; el colibrí es un único trazo cerrado, simétrico
const d_NZFIG = (() => {
  const der = [[50, 1], [50.5, 3], [50.5, 27], [54, 29], [56, 34], [55, 39.5], [57, 42], [93, 29], [95.5, 31.5], [81, 39], [96.5, 37.5], [96.5, 41], [81, 45], [95, 46.5], [93.5, 50], [78, 50.5], [59, 52.5], [58, 60], [56, 67], [61, 86], [58, 88.5], [55, 86.5], [52.5, 89.5], [50, 88]];
  const colibri = [...der, ...der.slice(1, -1).reverse().map(([u, v]) => [100 - u, v]), der[0]];
  const elipse = (cx, cy, rx, ry, n = 18) => Array.from({ length: n + 1 }, (_, i) => [cx + Math.cos(i / n * 2 * Math.PI - Math.PI / 2) * rx, cy + Math.sin(i / n * 2 * Math.PI - Math.PI / 2) * ry]);
  const espiral = []; for (let a = 0; a <= 2.6 * 2 * Math.PI; a += 0.32) { const r = 17 - a * 0.92; espiral.push([79 + Math.cos(a + 3.6) * r, 70 + Math.sin(a + 3.6) * r]); }
  const mono = [
    elipse(30, 28, 8, 8.5, 14),                                                                                       // la cabeza
    [[37, 33.5], [36, 41], [46, 36.5], [58, 38.5], [63, 50], [61, 60], [50, 67], [40, 65], [34, 55], [36, 41]],       // el cuello y el cuerpo
    [[36, 45], [22, 47], [12, 41], [10, 27], [5, 23], [3.5, 12], [7, 21.5], [7.5, 9.5], [10, 21], [11.5, 9.5], [13, 21.5], [15.5, 12], [14.5, 23], [10, 27]],   // brazo y mano de cuatro dedos
    [[58, 41], [66, 31], [66.5, 21], [60.5, 19], [57, 8.5], [62, 17.5], [61.5, 5.5], [65.5, 17], [66.5, 4.5], [68.5, 17], [71.5, 6], [71, 18], [75.5, 9.5], [72.5, 20], [66.5, 21]],   // y la de cinco
    [[43, 66], [40, 80], [32, 87], [26, 86], [29, 91], [36, 89.5]],                                                   // las piernas
    [[54, 66], [58, 80], [65, 87], [71, 86], [68, 91], [61, 89.5]],
    [[61, 58], [67, 62], ...espiral],                                                                                 // la cola en espiral
  ];
  const pata = (p) => p, R3 = [[59, 41], [76, 48], [88, 62], [92, 79], [93.5, 84]];
  const arana = [
    elipse(50, 38, 9, 10), elipse(50, 64, 13, 17),                                                                    // el cefalotórax y el abdomen
    pata([[43, 33], [30, 22], [24, 6]]), pata([[41, 37], [24, 32], [10, 22]]), pata([[41, 41], [24, 48], [10, 58]]), pata([[43, 45], [30, 60], [24, 80]]),
    pata([[57, 33], [70, 22], [76, 6]]), pata([[59, 37], [76, 32], [90, 22]]), R3, pata([[57, 45], [70, 60], [76, 80]]),
    elipse(93.5, 86.5, 2.2, 2.6, 8), [[46, 29], [44, 22]], [[54, 29], [56, 22]], [[50, 81], [50, 88]],
  ];
  const mide = (trazos) => { let L = 0; for (const s of trazos) for (let i = 1; i < s.length; i++) L += Math.hypot(s[i][0] - s[i - 1][0], s[i][1] - s[i - 1][1]); return L; };
  const F = { colibri: [colibri], mono, arana };
  for (const k in F) F[k].largo = mide(F[k]);
  return F;
})();

// la figura f (de d_NZFIG) trazada hasta tr (0–1) con xf: (u, v) → [x, y] en pantalla; ancho, el del trazo en unidades
// de la figura; primero el caballón oscuro (más ancho) y luego la raya clara (colores por función (x, y)). Devuelve la
// punta del trazo { u, v, x, y, du, dv } (el sitio y la dirección donde se trabaja) o null si está acabada
function d_nzFigura(R, f, xf, tr, ancho, cBorde, cRaya, borde = 2.1) {
  const lim = tr * f.largo; let punta = null;
  for (const [w, c] of [[ancho * borde, cBorde], [ancho, cRaya]]) {
    let L = 0;
    for (const s of f) { for (let i = 1; i < s.length; i++) { const [u0, v0] = s[i - 1], [u1, v1] = s[i], l = Math.hypot(u1 - u0, v1 - v0); if (L >= lim) break;
        const q = Math.min(1, (lim - L) / l), ue = u0 + (u1 - u0) * q, ve = v0 + (v1 - v0) * q, nx = -(v1 - v0) / l * w / 2, ny = (u1 - u0) / l * w / 2;
        const ex = (u1 - u0) / l * w * 0.35, ey = (v1 - v0) / l * w * 0.35;   // se alarga un poco por los dos lados: juntas sin huecos
        R.poligono([xf(u0 + nx - ex, v0 + ny - ey), xf(ue + nx + ex, ve + ny + ey), xf(ue - nx + ex, ve - ny + ey), xf(u0 - nx - ex, v0 - ny - ey)], c);
        L += l; if (q < 1) punta = { u: ue, v: ve, du: (u1 - u0) / l, dv: (v1 - v0) / l }; }
      if (L >= lim) break; }
  }
  if (punta) { const [x, y] = xf(punta.u, punta.v); punta.x = x; punta.y = y; }
  return punta;
}

// una línea recta (o un polígono, si pts tiene más de dos puntos) de la pampa en coordenadas del mundo, proyectada con
// pr: el caballón y la raya; ancho en unidades del mundo
function d_nzRecta(R, pr, a, b, ancho, cBorde, cRaya) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l;
  for (const [w, c] of [[ancho * 2, cBorde], [ancho, cRaya]]) R.poligono([pr(a[0] + nx * w / 2, a[1] + ny * w / 2), pr(b[0] + nx * w / 2, b[1] + ny * w / 2), pr(b[0] - nx * w / 2, b[1] - ny * w / 2), pr(a[0] - nx * w / 2, a[1] - ny * w / 2)], c);
}

// un pájaro lejano (3 px que aletean) y el cóndor que planea (alas anchas con los dedos abiertos y el collar claro)
function d_nzPajaro(R, x, y, t, k, c) {
  x = Math.round(x); y = Math.round(y); const a = Math.floor(t * 6 + k * 1.7) % 4;
  R.pset(x, y, c); R.pset(x - 1, y + (a === 0 ? -1 : a === 2 ? 1 : 0), c); R.pset(x + 1, y + (a === 0 ? -1 : a === 2 ? 1 : 0), c);
  if (a !== 1) { R.pset(x - 2, y + (a === 0 ? -1 : a === 2 ? 1 : -1), c); R.pset(x + 2, y + (a === 0 ? -1 : a === 2 ? 1 : -1), c); }
}

function d_nzCondor(R, x, y, t, c, cl) {
  x = Math.round(x); y = Math.round(y); const b = Math.round(Math.sin(t * 0.9) * 0.6);
  R.rect(x - 1, y, x + 1, y, c); R.pset(x, y - 1, cl);
  for (let i = 2; i <= 6; i++) R.pset(x - i, y + (i > 4 ? b - 1 : 0), c), R.pset(x + i, y + (i > 4 ? -b - 1 : 0), c);
  R.pset(x - 3, y + 1, c); R.pset(x + 3, y + 1, c); R.pset(x - 7, y - 1 + b, c); R.pset(x + 7, y - 1 - b, c); R.pset(x - 7, y - 2 + b, c); R.pset(x + 7, y - 2 - b, c);
}

// un remolino de polvo lejano: una columna tramada que gira y se ensancha arriba, de alto a, en (x, ySuelo)
function d_nzRemolino(R, x, ys, a, t, c, c2) {
  for (let j = 0; j < a; j++) { const w = 1 + j * 0.28, ox = Math.sin(t * 3 + j * 0.5) * (0.5 + j * 0.12);
    for (let i = -Math.ceil(w); i <= Math.ceil(w); i++) { const xx = Math.round(x + ox + i), yy = ys - j; if (h(xx, yy + Math.floor(t * 9), 631) > 0.55 - j / a * 0.3) continue; const p = R.pget(xx, yy); R.pset(xx, yy, d_nzMezcla(p, Math.abs(i) < w * 0.5 ? c : c2, 0.6)); } }
}

// una mata seca (un huarango pequeño o una mata de tola) que se mece, en (x, ySuelo), de escala s
function d_nzMata(R, x, ys, t, s = 1) {
  const m = Math.sin(t * 1.6 + x) * 0.8;
  for (let k = 0; k < 9; k++) { const a = -Math.PI / 2 + (k - 4) * 0.28, l = (7 + h(k, x, 641) * 5) * s, ex = Math.round(x + Math.cos(a) * l + m * (l / 10)), ey = Math.round(ys + Math.sin(a) * l * 0.9);
    R.linea(x, ys, ex, ey, k % 2 ? d_NZ.huarango : d_NZ.huarangoL); if (k % 3 === 0) R.pset(ex, ey - 1, d_NZ.pajaS); }
  R.rect(x - 4 * s, ys, x + 4 * s, ys, d_NZ.sombra);
}

// granos de arena que corren con el viento por el suelo, entre y0 e y1 (los cercanos, más deprisa)
function d_nzArena(R, t, n, y0, y1, c, sem) {
  for (let k = 0; k < n; k++) { const v = 22 + h(k, sem, 651) * 40, y = Math.round(y0 + h(k, sem, 652) * (y1 - y0)), x = ((h(k, sem, 653) * 360 + t * v * (0.5 + (y - y0) / Math.max(1, y1 - y0))) % 360) - 20;
    if (h(k, Math.floor(t * 0.7 + k), 654) < 0.35) continue; const xx = Math.round(x), yy = y + Math.round(Math.sin(t * 4 + k) * 0.6);
    R.pset(xx, yy, c); if (k % 3 === 0) R.pset(xx - 1, yy, d_nzMezcla(R.pget(xx - 1, yy), c, 0.5)); }
}

// la cámara: altura 1, inclinada 45°; el horizonte en y = 40
const d_NZA_F = 100, d_NZA_CY = 140, d_NZA_S = Math.sin(45 * Math.PI / 180), d_NZA_C = Math.cos(45 * Math.PI / 180);

const d_nzPA = (X, Z) => { const dp = d_NZA_S + Z * d_NZA_C, up = -d_NZA_C + Z * d_NZA_S; return [160 + d_NZA_F * X / dp, d_NZA_CY - d_NZA_F * up / dp]; };

const d_nzZA = (y) => { const v = (d_NZA_CY - y) / d_NZA_F; return (d_NZA_C + v * d_NZA_S) / (d_NZA_S - v * d_NZA_C); };

// la figura del aire: X del centro, Z del centro, ancho y fondo en el mundo (el fondo, estirado para que se lea)
const d_NZA_FIG = { colibri: [0.1, 2.9, 3.6, 4.2], mono: [0.1, 2.9, 3.4, 4.0], arana: [0.1, 2.9, 3.0, 3.6] };

function d_nzAire(R, t, o) {
  const loma = !!o.loma, fig = d_NZFIG[o.figura] ? o.figura : 'colibri', HOR = 39;
  let M = d_nzCapas.get('~mAire');
  const capa = d_nzCapa(R, 'aire|' + loma, () => {
    M = new Uint8Array(57600); d_nzCapas.set('~mAire', M);
    const B = R.buf;
    // el cielo: azul alto, más pálido y polvoriento hacia el horizonte
    d_nzDegradado(R, 0, 48, [[0, hex('#3e84d0')], [0.3, hex('#5a9ade')], [0.55, hex('#80b2e4')], [0.78, hex('#a8c8e6')], [0.92, hex('#cad6e0')], [1, hex('#dcd6cc')]]);
    for (let i = 0; i < 48 * 320; i++) M[i] = 1;
    // la pampa: piedras de barniz con manchas grandes de tono (rojizas y otras más grises), motas de piedra, quebradas de
    // arena que bajan de la sierra, y la bruma que sube hacia el horizonte
    for (let y = HOR; y < 180; y++) { const Z = d_nzZA(y), dp = d_NZA_S + Z * d_NZA_C, pie = dp / d_NZA_F, niebla = d_nzLim((Z - 3) / 22) ** 0.8, cerca = d_nzLim((0.035 - pie) / 0.02);
      for (let x = 0; x < 320; x++) { const X = (x - 160) * pie, i = y * 320 + x; M[i] = 0;
        let l = 0.5 + (d_nzRuido(X * 0.5, Z * 0.5, 1) - 0.5) * 0.5 + (d_nzRuido(X * 2.2, Z * 2.2, 2) - 0.5) * 0.32 + (d_nzRuido(X * 9, Z * 9, 4) - 0.5) * 0.24 * cerca;
        const s = h(x, y, 3); if (s > 0.9) l -= 0.22; else if (s < 0.05) l += 0.26;
        if (pie < 0.014) { const cs = 0.03, ci = Math.floor(X / cs), cj = Math.floor(Z / cs), dx = (X - (ci + 0.25 + h(ci, cj, 5) * 0.5) * cs) / (cs * 0.3), dz = (Z - (cj + 0.25 + h(ci, cj, 6) * 0.5) * cs) / (cs * 0.24);
          if (dx * dx + dz * dz < 1) l = 0.2 + (dx - dz) * 0.18 + (dx - dz > 0.7 ? 0.3 : 0); else if (dx < 0 && dx > -2.2 && dz > -0.2 && dz < 1.4) l -= 0.14; }
        const gris = d_nzRuido(X * 0.35 + 7, Z * 0.35, 9);
        let c = d_nzRampa(d_NZP, l * 0.8 + 0.12, x, y); if (gris > 0.6) c = d_nzMezcla(c, d_nzRampa(d_NZG, l * 0.8 + 0.12, x, y), d_nzLim((gris - 0.6) * 5) * 0.55);
        for (const [z0, am, fq, an, ph] of [[9.5, 1.4, 0.3, 0.45, 2.1], [5.6, 0.6, 0.55, 0.12, 0.7]]) {
          const d = Math.abs(Z - (z0 + Math.sin(X * fq + ph) * am + Math.sin(X * fq * 2.7 + ph) * am * 0.25 + X * 0.12)), w = an * (0.6 + d_nzRuido(X * 2, 0, 7) * 0.8);
          if (d < w && d_nzU(x, y) < d_nzLim((w - d) / (w * 0.5))) c = d_nzRampa(d_NZA, 0.45 + (d_nzRuido(X * 6, Z * 6, 8) - 0.5) * 0.6 + (d < w * 0.35 ? 0.15 : 0), x, y); }
        B[i] = niebla > 0 ? d_nzMezcla(c, d_NZ.bruma, niebla * 0.75) : c; } }
    // afloramientos de roca oscura: su sombra abajo a la izquierda, la cúpula con luz arriba a la derecha y su filo claro
    for (let k = 0; k < 12; k++) { const X = (h(k, 1, 25) - 0.5) * 9, Z = 0.6 + h(k, 2, 25) ** 1.3 * 8, [mx, my] = d_nzPA(X, Z), r = (2.5 + h(k, 3, 25) * 3.5) / Math.max(0.5, Z * 0.45), nb = d_nzLim((Z - 3) / 22) * 0.6;
      if (Math.abs(X - 0.1) < 2 && Z > 0.7 && Z < 5.4) continue;   // la figura queda limpia
      for (let j = -Math.ceil(r * 0.6); j <= Math.ceil(r * 0.6) + 1; j++) for (let i = -Math.ceil(r) - 3; i <= Math.ceil(r); i++) { const xx = Math.round(mx + i), yy = Math.round(my + j), dx = i / r, dy = j / (r * 0.6);
        if (((dx + 0.4) ** 2 + (dy - 0.45) ** 2) < 1 && !(dx * dx + dy * dy < 1)) R.pset(xx, yy, d_nzMezcla(R.pget(xx, yy), d_NZ.sombra, 0.4));
        if (dx * dx + dy * dy < 1 && dy < 0.85) { const l = 0.3 + dx * 0.25 - dy * 0.3 + (dx - dy > 0.9 && dx * dx + dy * dy > 0.45 ? 0.35 : 0) + (h(xx, yy, 26) - 0.5) * 0.15; R.pset(xx, yy, d_nzMezcla(d_nzRampa(d_NZP, l, xx, yy), d_NZ.bruma, nb)); } } }
    // la carretera al fondo, recta, con su arcén
    const pr = d_nzPA, nie = (y) => d_nzLim((d_nzZA(y) - 3) / 22) ** 0.8 * 0.75, raya = (x, y) => d_nzMezcla(d_nzRampa(d_NZT, 0.55 + (h(x, y, 21) - 0.5) * 0.5 - (h(x, y, 22) > 0.9 ? 0.4 : 0), x, y), d_NZ.bruma, nie(y));
    const borde = (x, y) => d_nzMezcla(d_nzRampa(d_NZP, 0.12 + h(x, y, 23) * 0.25, x, y), d_NZ.bruma, nie(y) * 0.8);
    // cientos de rayas viejas, gastadas, que se cruzan en todas direcciones (apenas más claras que el suelo)
    for (let k = 0; k < 26; k++) { const a = [(h(k, 1, 27) - 0.5) * 12, 0.3 + h(k, 2, 27) * 6], an = h(k, 3, 27) * Math.PI, L = 3 + h(k, 4, 27) * 6, b = [a[0] + Math.cos(an) * L, a[1] + Math.sin(an) * L], w = 0.018 + h(k, 5, 27) * 0.02;
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / l * w, ny = (b[0] - a[0]) / l * w;
      R.poligono([pr(a[0] + nx, a[1] + ny), pr(b[0] + nx, b[1] + ny), pr(b[0] - nx, b[1] - ny), pr(a[0] - nx, a[1] - ny)], (x, y) => d_nzMezcla(R.pget(x, y), d_NZT[3], (0.3 + h(x, y, 28) * 0.15) * (1 - nie(y)))); }
    R.poligono([pr(-30, 13.2), pr(30, 11.0), pr(30, 11.5), pr(-30, 13.9)], (x, y) => (h(x, y, 24) < 0.2 ? d_NZ.carreteraL : d_NZ.carretera));
    // las líneas: un centro de líneas a la izquierda del que salen rayas largas; otras que cruzan la pampa; el trapecio
    const C0 = [-2.7, 4.4];
    for (const [b, w] of [[[-10, 16], 0.05], [[1.6, 16], 0.04], [[-30, 9], 0.05], [[-0.6, 0.3], 0.045], [[-12, 1.2], 0.05]]) d_nzRecta(R, pr, C0, b, w, borde, raya);
    d_nzRecta(R, pr, [-3.6, 0.25], [0.3, 16], 0.05, borde, raya);
    d_nzRecta(R, pr, [3.8, 0.2], [0.3, 16], 0.04, borde, raya);
    d_nzRecta(R, pr, [2.6, 1.0], [26, 30], 0.035, borde, raya);
    R.poligono([pr(1.7, 3.5), pr(2.25, 3.3), pr(5.1, 15), pr(4.85, 15.1)], borde);
    R.poligono([pr(1.78, 3.45), pr(2.18, 3.32), pr(5.03, 14.9), pr(4.9, 14.95)], raya);
    // el montículo del centro de líneas
    { const [mx, my] = pr(...C0); for (let j = -3; j <= 1; j++) for (let i = -6; i <= 6; i++) if ((i / 6) ** 2 + (j / 3) ** 2 < 1) R.pset(mx + i, my + j, d_nzRampa(d_NZP, 0.3 + (i > 0 ? 0.25 : 0) - j * 0.05, mx + i, my + j)); }
    // las dos cordilleras: la lejana violeta, la cercana parda con su cara de luz
    d_nzMonte(R, M, 30, 12, 44, ['#8a7a96', '#9a8aa4', '#ac9cb2', '#bcaec0', '#cec0cc'].map(hex), hex('#d0c4c4'), 1.3);
    d_nzMonte(R, M, 40, 13, 47, ['#5e3a34', '#74483a', '#8a5a44', '#a06c50', '#b88262', '#d29c78'].map(hex), d_NZ.bruma, 4.2);
    // la loma rocosa de primer plano (para poner chibis encima): el filo con luz, grietas, rocas con sombra
    if (loma) for (let x = 0; x < 320; x++) { const yc = Math.round(163 + Math.sin(x * 0.03) * 2.5 + Math.sin(x * 0.11 + 1) * 1.2);
      for (let y = yc; y < 180; y++) { const g = Math.sin(x * 0.5 + Math.sin(y * 0.4) * 2) > 0.92 ? -0.25 : 0, l = (y === yc ? 0.95 : y === yc + 1 ? 0.75 : 0.55 - (y - yc) * 0.012) + g + (h(x >> 1, y >> 1, 31) - 0.5) * 0.25;
        R.pset(x, y, d_nzRampa(d_NZP, l, x, y)); }
      if (x % 23 === 5) { const rx = x + Math.round(h(x, 1, 32) * 10), ry = yc + 6 + Math.round(h(x, 2, 32) * 6); R.disco(rx - 1, ry + 1, 3, d_NZP[1]); R.disco(rx, ry, 3, d_NZP[4]); R.rect(rx - 1, ry - 2, rx + 1, ry - 2, d_NZP[7]); } }
  });
  R.copiar(capa);
  const B = R.buf;
  // el cielo vivo: cirros lejanos casi quietos, cúmulos pequeños sobre la sierra a dos velocidades, el cóndor
  const CN = ['#9ab4d0', '#d8e4ee', '#ffffff'].map(hex);
  d_nzCirros(R, M, t, 4, 18, 30, [hex('#a8c4e0'), hex('#d4e2ee')], 3);
  for (let k = 0; k < 5; k++) { const cerca = k < 2, w = cerca ? 26 + k * 6 : 13 + (k % 2) * 5, v = cerca ? 2.4 + k : 0.9 + k * 0.25, y = cerca ? 30 + k * 2 : 22 + k * 2, x = ((h(k, 7, 661) * 420 + t * v) % 450) - 70;
    d_nzNube(R, M, x, y, w, k, CN); }
  d_nzCondor(R, 70 + Math.sin(t * 0.25) * 30, 27 + Math.cos(t * 0.25) * 4, t, d_NZ.ave, hex('#e8e0d8'));
  // el camión de la carretera, con su nube de polvo detrás
  { const u = ((t * 0.6 + 3) % 40) - 20, [cx, cy] = d_nzPA(u, 12.3 - u * 0.0367);
    for (let i = 1; i < 14; i++) { const xx = Math.round(cx - i), yy = Math.round(cy - 1 - Math.sin(i * 0.6 + t * 3) * 0.6 - i * 0.08); if (h(i, Math.floor(t * 8), 671) < 0.75 - i * 0.04) R.pset(xx, yy, d_nzMezcla(R.pget(xx, yy), d_NZ.polvo, 0.7)); }
    R.rect(Math.round(cx), Math.round(cy) - 1, Math.round(cx) + 2, Math.round(cy), d_NZ.camion); R.pset(Math.round(cx) + 3, Math.round(cy), d_NZ.avioS); }
  // la figura, trazada hasta o.trazado
  const [X0, Z0, S, D] = d_NZA_FIG[fig], xf = (u, v) => d_nzPA(X0 + (u - 50) / 100 * S, Z0 - (v - 50) / 100 * D);
  const nie = (y) => d_nzLim((d_nzZA(y) - 3) / 22) ** 0.8 * 0.6, raya = (x, y) => d_nzMezcla(d_nzRampa(d_NZT, 0.62 + (h(x, y, 41) - 0.5) * 0.45 - (h(x, y, 42) > 0.93 ? 0.45 : 0), x, y), d_NZ.bruma, nie(y)), borde = (x, y) => d_nzMezcla(d_nzRampa(d_NZP, 0.08 + h(x, y, 43) * 0.3, x, y), d_NZ.bruma, nie(y));
  d_nzFigura(R, d_NZFIG[fig], xf, o.trazado ?? 1, 1.9, borde, raya, 1.9);
  // la sombra de una nube que cruza la pampa despacio (también por encima de la figura): un óvalo de borde deshilachado
  { const cx = ((t * 0.09 + 0.3) % 2.4) * 6 - 7, cz = 2.3, rx = 1.5, rz = 0.75, [, ya] = d_nzPA(0, cz + rz), [, yb] = d_nzPA(0, cz - rz);
    for (let y = Math.max(HOR + 6, Math.floor(ya)); y <= Math.min(179, Math.ceil(yb)); y++) { const Z = d_nzZA(y), pie = (d_NZA_S + Z * d_NZA_C) / d_NZA_F;
      for (let x = 0; x < 320; x++) { const X = (x - 160) * pie, q = ((X - cx) / rx) ** 2 + ((Z - cz) / rz) ** 2 + (d_nzRuido(X * 3, Z * 3, 51) - 0.5) * 0.5; if (q > 1 || d_nzU(x, y) < (q - 0.75) * 4) continue;
        const i = y * 320 + x; B[i] = d_nzMezcla(B[i], d_NZ.sombra, 0.26); } } }
  // un remolino de polvo lejano que cruza despacio
  { const u = (t * 0.05) % 1, [rx, ry] = d_nzPA(3 + u * 4, 7.5); d_nzRemolino(R, rx, Math.round(ry), 11, t, d_NZ.polvo, d_NZA[2]); }
  // la avioneta (de ala alta, blanca con la franja roja) que cruza cada 14 s, con su sombra en el suelo
  if (o.avioneta !== false) { const u = (t % 14) / 14, ax = Math.round(-30 + u * 380), ay = Math.round(72 - u * 14);
    if (ax > -20 && ax < 340) { const sx = ax + 22, sy = ay + 40;
      for (const [i, j] of [[-6, 0], [-5, 0], [-4, 0], [-3, 0], [-2, 0], [-1, 0], [0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0], [0, -4], [0, -3], [0, -2], [0, -1], [0, 1], [0, 2], [0, 3], [1, -3], [1, 3], [-5, -1], [-5, 1], [1, -2], [1, 2]]) { const xx = sx + i, yy = sy + j; if (yy > HOR + 8) R.pset(xx, yy, d_nzMezcla(R.pget(xx, yy), d_NZ.sombra, 0.45)); }
      R.rect(ax - 6, ay, ax + 5, ay + 1, d_NZ.aviocuerpo); R.rect(ax - 6, ay + 1, ax + 5, ay + 1, d_NZ.avioS); R.rect(ax - 4, ay, ax + 3, ay, d_NZ.avioRojo);
      R.rect(ax - 1, ay - 6, ax + 1, ay + 6, d_NZ.aviocuerpo); R.rect(ax + 1, ay - 6, ax + 1, ay + 6, d_NZ.avioS); R.rect(ax - 1, ay - 6, ax + 1, ay - 6, d_NZ.avioRojo); R.rect(ax - 1, ay + 6, ax + 1, ay + 6, d_NZ.avioRojo);
      R.rect(ax - 7, ay - 2, ax - 6, ay + 2, d_NZ.aviocuerpo); R.pset(ax - 7, ay - 3, d_NZ.avioRojo); R.pset(ax + 2, ay, d_NZ.vidrio);
      const hel = Math.floor(t * 20) % 2; R.pset(ax + 6, ay - 1 + hel * 2, d_NZ.avioS); R.pset(ax + 6, ay, d_NZ.k ?? hex('#1a1a1a')); } }
  const [cfx, cfy] = xf(50, 50);
  return { encuadre: 'aire', camara: 'general', suelo: loma ? 172 : 180, libre: loma ? [20, 300] : null, horizonte: HOR, figura: fig, centroFigura: [Math.round(cfx), Math.round(cfy)], avioneta: o.avioneta === false ? null : [-30 + ((t % 14) / 14) * 380, 72 - ((t % 14) / 14) * 14] };
}

const d_nzCen = { clave: '', b: null };

function d_nzCenital(R, t, o) {
  const fig = d_NZFIG[o.figura] ? o.figura : 'mono', alt = d_nzLim(o.altura ?? 1), tr = o.trazado ?? 1;
  const foco0 = o.foco ?? (fig === 'mono' ? [14, 24] : [50, 50]), s = 1.5 * Math.pow(4.4 / 1.5, 1 - alt), fu = foco0[0] + (50 - foco0[0]) * alt, fv = foco0[1] + (52 - foco0[1]) * alt;
  const xf = (u, v) => [160 + (u - fu) * s, 96 + (v - fv) * s], inv = (x, y) => [(x - 160) / s + fu, (y - 96) / s + fv];
  const clave = fig + '|' + s.toFixed(3) + '|' + fu.toFixed(2) + '|' + fv.toFixed(2);
  if (!d_nzCen.b) d_nzCen.b = R.nuevo();
  if (d_nzCen.clave !== clave) { d_nzCen.clave = clave; const prev = R.usar(d_nzCen.b), B = R.buf;
    // el suelo: piedras una a una (una por celda de 1,1 unidades, con luz arriba a la izquierda y sombra abajo a la
    // derecha) sobre la tierra rojiza; de lejos, manchas de tono
    const cs = 1.1;
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const [u, v] = inv(x + 0.5, y + 0.5), i = Math.floor(u / cs), j = Math.floor(v / cs);
      let l = 0.44 + (h(x, y, 58) - 0.5) * 0.14 + (d_nzRuido(u * 0.04, v * 0.04, 61) - 0.5) * 0.4 + (d_nzRuido(u * 0.18, v * 0.18, 62) - 0.5) * 0.24 + (d_nzRuido(u * 0.7, v * 0.7, 60) - 0.5) * 0.14;
      const cx = (i + 0.3 + h(i, j, 63) * 0.4) * cs, cy = (j + 0.3 + h(i, j, 64) * 0.4) * cs, r = cs * (0.24 + h(i, j, 65) * 0.2), dx = u - cx, dy = v - cy, d2 = dx * dx + dy * dy;
      if (d2 < r * r) l = 0.24 + (-(dx + dy) / r) * 0.12 + h(i, j, 66) * 0.12 + (d2 < r * r * 0.2 && dx + dy < 0 ? 0.14 : 0);
      else if ((dx - r * 0.5) ** 2 + (dy - r * 0.5) ** 2 < r * r) l -= 0.12;
      else if (h(x, y, 67) < 0.04 && s > 2.5) l += 0.2;
      const gr = d_nzRuido(u * 0.03 + 5, v * 0.03, 59), c0 = d_nzRampa(d_NZP, l, x, y); B[y * 320 + x] = gr > 0.6 ? d_nzMezcla(c0, d_nzRampa(d_NZG, l, x, y), d_nzLim((gr - 0.6) * 4) * 0.4) : c0;
      // una quebrada de arena que cruza por arriba a la izquierda
      const dq = Math.abs(v - (-14 + u * 0.35 + Math.sin(u * 0.09) * 6)); if (dq < 6) { const w = 3 + d_nzRuido(u * 0.1, 0, 68) * 3;
        if (dq < w && d_nzU(x, y) < d_nzLim((w - dq) / 1.5)) B[y * 320 + x] = d_nzRampa(d_NZA, 0.5 + (d_nzRuido(u * 0.6, v * 0.6, 69) - 0.5) * 0.6, x, y); } }
    // las rectas por debajo de la figura
    const raya = (x, y) => d_nzRampa(d_NZT, 0.6 + (h(x, y, 71) - 0.5) * 0.4 - (h(x >> 1, y >> 1, 72) > 0.94 ? 0.5 : 0), x, y), borde = (x, y) => d_nzRampa(d_NZP, 0.06 + h(x, y, 73) * 0.32, x, y);
    d_nzRecta(R, xf, [-120, 118], [230, -40], 2.6, borde, raya);
    d_nzRecta(R, xf, [-60, -90], [150, 240], 2.0, borde, raya);
    for (let k = 0; k < 18; k++) { const a = [h(k, 1, 78) * 260 - 80, h(k, 2, 78) * 260 - 80], an = h(k, 3, 78) * Math.PI, L = 60 + h(k, 4, 78) * 200, b = [a[0] + Math.cos(an) * L, a[1] + Math.sin(an) * L], w = 0.5 + h(k, 5, 78) * 0.6;
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / l * w, ny = (b[0] - a[0]) / l * w;
      R.poligono([xf(a[0] + nx, a[1] + ny), xf(b[0] + nx, b[1] + ny), xf(b[0] - nx, b[1] - ny), xf(a[0] - nx, a[1] - ny)], (x, y) => d_nzMezcla(R.pget(x, y), d_NZT[3], 0.28 + h(x, y, 79) * 0.12)); }
    R.usar(prev); }
  R.copiar(d_nzCen.b);
  const B = R.buf;
  // la figura, trazada hasta o.trazado: el caballón de piedras apartadas a cada lado y la raya clara
  const raya = (x, y) => d_nzRampa(d_NZT, 0.62 + (h(x, y, 74) - 0.5) * 0.4 - (h(x >> 1, y >> 1, 75) > 0.95 ? 0.45 : 0), x, y);
  const borde = (x, y) => { const g = h(Math.floor(x * 2 / Math.max(1, s)), Math.floor(y * 2 / Math.max(1, s)), 76); return d_nzRampa(d_NZP, g < 0.5 ? 0.12 + g * 0.3 : 0.36 + g * 0.3, x, y); };
  const punta = d_nzFigura(R, d_NZFIG[fig], xf, tr, 1.6, borde, raya, 2.3);
  // la sombra de una nube que pasa despacio y la de un cóndor que cruza
  { const cx = ((t * 7) % 520) - 100, cy = 70 + Math.sin(t * 0.1) * 10;
    for (let y = 0; y < 180; y++) for (let x = Math.max(0, Math.floor(cx - 90)); x < Math.min(320, Math.ceil(cx + 90)); x++) { const q = ((x - cx) / 85) ** 2 + ((y - cy) / 60) ** 2 + (d_nzRuido(x * 0.06, y * 0.06 + t * 0.05, 77) - 0.5) * 0.6; if (q > 1 || d_nzU(x, y) < (q - 0.7) * 3.3) continue;
      const i = y * 320 + x; B[i] = d_nzMezcla(B[i], d_NZ.sombra, 0.22); } }
  { const u = (t % 11) / 11, cx = Math.round(-20 + u * 360), cy = Math.round(150 - u * 120);
    for (let i = -6; i <= 6; i++) { const yy = cy + (Math.abs(i) > 3 ? -1 : 0); R.pset(cx + i, yy, d_nzMezcla(R.pget(cx + i, yy), d_NZ.sombra, 0.4)); } R.pset(cx, cy + 1, d_nzMezcla(R.pget(cx, cy + 1), d_NZ.sombra, 0.4)); R.pset(cx, cy - 1, d_nzMezcla(R.pget(cx, cy - 1), d_NZ.sombra, 0.4)); }
  // la gente que traza: estaca en la punta, cuerda tensa a la estaca anterior, uno que barre, otro que lleva piedras
  const gente = punta ?? (o.gente ? { ...(() => { const [x, y] = xf(...foco0); return { x, y }; })(), du: 1, dv: 0 } : null);
  if (gente) { const e = Math.max(1, Math.round(s / 1.4)), px = gente.x, py = gente.y, nx = -gente.dv, ny = gente.du;
    const estaca = (x, y) => { x = Math.round(x); y = Math.round(y); R.rect(x, y - 2 * e, x, y, d_NZ.estaca); R.pset(x, y - 2 * e, d_NZ.estacaL); R.pset(x + 1, y + 1, d_NZ.sombra); };
    const persona = (x, y, c, cl, fase, carga) => { x = Math.round(x); y = Math.round(y); const b = Math.round(Math.sin(t * 5 + fase) * 0.6 * e);
      R.rect(x - e + 1, y + 1, x + e + 1, y + 1 + Math.max(0, e - 1), d_NZ.sombra);
      R.rect(x - e, y - 2 * e, x + e - 1, y, c); R.rect(x - e, y - 2 * e, x - 1, y - e, cl); R.rect(x - Math.max(1, e >> 1), y - 3 * e, x + Math.max(0, (e >> 1) - 1), y - 2 * e - 1, d_NZ.pelo);
      R.pset(x + e, y - e + b, d_NZ.piel); if (carga) R.rect(x - e, y - 3 * e - 1, x + e - 1, y - 3 * e, d_NZP[2]); };
    const ax = px - gente.du * 14 * s / 1.5, ay = py - gente.dv * 14 * s / 1.5;
    estaca(ax, ay); estaca(px + nx * 3, py + ny * 3);
    // la cuerda tensa, de estaca a estaca por la mano del que mide
    const mx = px + nx * 3 * s + Math.sin(t * 1.3) * 0.5, my = py + ny * 3 * s;
    R.linea(Math.round(ax), Math.round(ay - 2 * e), Math.round(mx), Math.round(my - e), d_NZ.cuerda);
    persona(mx, my, d_NZ.poncho, d_NZ.ponchoL, 0, false);
    // el que barre, junto a la punta, y su polvo
    const bx = px - gente.du * 3 * s - nx * 2.5 * s, by = py - gente.dv * 3 * s - ny * 2.5 * s; persona(bx, by, d_NZ.poncho2, d_NZ.poncho2L, 1.5, false);
    for (let k = 0; k < 4; k++) { const xx = Math.round(bx + nx * (e + 1) + Math.sin(t * 6 + k) * e), yy = Math.round(by + ny * (e + 1) + k % 2); R.pset(xx, yy, d_nzMezcla(R.pget(xx, yy), d_NZ.polvo, 0.6)); }
    // el que se lleva las piedras al montón, que va y vuelve
    const w = (Math.sin(t * 0.9) + 1) / 2, cx = bx - nx * (4 + w * 10) * s / 1.5, cy = by - ny * (4 + w * 10) * s / 1.5; persona(cx, cy, d_NZ.poncho, d_NZ.ponchoL, 3, Math.cos(t * 0.9) < 0);
    const ox = Math.round(bx - nx * 15 * s / 1.5), oy = Math.round(by - ny * 15 * s / 1.5); R.disco(ox, oy, Math.max(1.5, e * 1.5), d_NZP[1]); R.disco(ox - 1, oy - 1, Math.max(1, e), d_NZP[5]); }
  // granos de arena que corren con el viento
  d_nzArena(R, t, 40, 0, 180, d_NZA[3], 81);
  return { encuadre: 'aire', camara: 'cerca', suelo: 180, libre: null, figura: fig, escala: s, punta: punta && [Math.round(punta.x), Math.round(punta.y)], aPantalla: xf };
}

// la cámara a la altura de los ojos: horizonte y 100; la línea va de x 170 abajo al punto de fuga (132, 100); su medio
// ancho en pantalla crece con la distancia al horizonte
const d_NZR_H = 100, d_nzLx = (y) => 132 + (170 - 132) * (y - d_NZR_H) / 80, d_nzLw = (y) => 0.16 * (y - d_NZR_H);

const d_NZR_CIELO = [[0, '#26225a'], [0.16, '#3a347a'], [0.34, '#6a4288'], [0.5, '#a24e80'], [0.64, '#d06872'], [0.76, '#ea8c5c'], [0.88, '#f8b868'], [1, '#fcd896']].map(([f, c]) => [f, hex(c)]);

function d_nzSueloRaso(R, x, y, lleno) {
  // el suelo a ras: piedras por celdas del mundo, con el filo encendido por el sol (a la derecha) y la sombra larga a
  // la izquierda; la línea (si no lleno) despejada con la tierra clara y sus caballones; de lejos, tono y bruma
  const Z = 100 / (y - d_NZR_H), X = (x - 160) * Z / 100, pie = Z / 100, cs = 0.075, lx = (d_nzLx(y) - 160) * Z / 100, dl = Math.abs(X - lx), wl = 0.16;
  const enLinea = !lleno && dl < wl, enBorde = dl >= wl && dl < wl + 0.06;
  let base = 0.5 + (d_nzRuido(X * 3, Z * 1.5, 91) - 0.5) * 0.3, c;
  if (enLinea) c = d_nzRampa(d_NZTT, 0.55 + (d_nzRuido(X * 30, Z * 30, 92) - 0.5) * 0.4 - (dl > wl * 0.8 ? 0.15 : 0) + (pie < 0.02 && h(x, y, 93) > 0.93 ? -0.4 : 0), x, y);
  else c = d_nzRampa(d_NZPT, base * 0.6 + 0.1, x, y);
  if (pie < cs * 0.6 && !enLinea) { const i = Math.floor(X / cs), j = Math.floor(Z / cs), cx = (i + 0.3 + h(i, j, 94) * 0.4) * cs, cz = (j + 0.3 + h(i, j, 95) * 0.4) * cs;
    const r = cs * ((enBorde ? 0.34 : 0.2) + h(i, j, 96) * 0.14), dx = (X - cx) / r, dz = (Z - cz) / (r * 0.8);
    if (dx * dx + dz * dz < 1) c = d_nzRampa(d_NZPT, 0.22 + dx * 0.32 + (dz < -0.3 ? 0.12 : 0) + (dx > 0.55 ? 0.3 : 0) + h(i, j, 97) * 0.1, x, y);
    else if (dx < -0.8 && dx > -3.2 && Math.abs(dz) < 0.55) c = d_nzRampa(d_NZPT, 0.06 + base * 0.12, x, y); }
  else if (!enLinea && h(x, y, 98) > 0.8) c = d_nzRampa(d_NZPT, base * 0.4, x, y);
  const niebla = d_nzLim((Z - 3) / 18);
  return niebla > 0 ? d_nzMezcla(c, d_NZ.brumaT, niebla * 0.55) : c;
}

function d_nzRaso(R, t, o) {
  let M = d_nzCapas.get('~mRaso');
  const lleno = d_nzCapa(R, 'raso|lleno', () => { const B = R.buf; for (let y = d_NZR_H; y < 180; y++) for (let x = 0; x < 320; x++) B[y * 320 + x] = d_nzSueloRaso(R, x, y, true); });
  const capa = d_nzCapa(R, 'raso', () => {
    M = new Uint8Array(57600); d_nzCapas.set('~mRaso', M); const B = R.buf;
    d_nzDegradado(R, 0, d_NZR_H + 2, d_NZR_CIELO);
    for (let i = 0; i < (d_NZR_H + 2) * 320; i++) M[i] = 1;
    // el sol bajo, con su halo tramado
    const sx = 236, sy = 88, sr = 9;
    for (let y = sy - 30; y <= Math.min(d_NZR_H, sy + 30); y++) for (let x = sx - 34; x <= sx + 34; x++) { const d = Math.hypot(x - sx, (y - sy) * 1.1); if (d <= sr || d > 34) continue; const q = 1 - (d - sr) / 25; if (d_nzU(x, y) < q * q) B[y * 320 + x] = d_nzMezcla(B[y * 320 + x], hex('#ffe0a0'), 0.4); }
    R.disco(sx, sy, sr + 1, hex('#ffd890')); R.disco(sx, sy, sr, hex('#fff0c0')); R.disco(sx - 3, sy - 3, 3, hex('#fffcec'));
    // las colinas: las lejanas violetas y las cercanas rosadas con el filo encendido del lado del sol
    d_nzMonte(R, M, 92, 16, 101, ['#7a4a78', '#8a5684', '#9a6290', '#ae729a', '#c286a2'].map(hex), hex('#d88a88'), 2.2);
    const cr = d_nzMonte(R, M, 99, 9, 102, ['#5a3044', '#6e3a4c', '#844654', '#9c545a', '#c06a62', '#e89070'].map(hex), hex('#c87a70'), 5.1);
    // el suelo: la llanura de piedras con la línea despejada
    for (let y = d_NZR_H + 2; y < 180; y++) for (let x = 0; x < 320; x++) B[y * 320 + x] = d_nzSueloRaso(R, x, y, false);
    for (let y = d_NZR_H; y < d_NZR_H + 2; y++) for (let x = 0; x < 320; x++) if (!M[y * 320 + x] && y > cr[x]) B[y * 320 + x] = d_nzSueloRaso(R, x, y + 1, false);
    // los huarangos lejanos en el horizonte
    for (const [hx, ha] of [[22, 7], [96, 5], [286, 6], [304, 4]]) { const hy = 101; R.rect(hx, hy - ha + 2, hx, hy, d_NZ.huarango); for (let k = 0; k < 6; k++) R.rect(hx - ha + k * 2 - 1, hy - ha - (k % 2), hx - ha + k * 2 + 1, hy - ha + 2 - (k % 3 === 0 ? 1 : 0), k % 2 ? d_NZ.huarango : d_NZ.huarangoL); }
    // la casita de adobe al fondo a la izquierda: techo plano de esteras, puerta, ventana encendida y un bidón
    { const x0 = 44, y1 = 103; R.rect(x0 - 1, y1 - 12, x0 + 22, y1, d_NZ.adobe); R.rect(x0 + 15, y1 - 12, x0 + 22, y1, d_NZ.adobeL); R.rect(x0 - 2, y1 - 14, x0 + 23, y1 - 13, d_NZ.adobeS);
      for (let i = 0; i < 26; i += 2) R.pset(x0 - 2 + i, y1 - 15, d_NZ.pajaS); for (let k = 0; k < 5; k++) R.rect(x0 + k * 4, y1 - 10 + (k % 2) * 4, x0 + k * 4 + 2, y1 - 10 + (k % 2) * 4, d_NZ.adobeS);
      R.rect(x0 + 3, y1 - 8, x0 + 7, y1, d_NZ.cuero); R.rect(x0 + 10, y1 - 9, x0 + 13, y1 - 6, d_NZ.ventanaL); R.pset(x0 + 11, y1 - 9, hex('#fff4c0')); R.rect(x0 + 17, y1 - 4, x0 + 19, y1, hex('#4a5a6a')); R.rect(x0 - 4, y1 + 1, x0 + 26, y1 + 1, d_NZPT[1]); }
    // la carretera, una cinta oscura justo bajo el horizonte
    for (let x = 0; x < 320; x++) { R.pset(x, 104, d_nzMezcla(R.pget(x, 104), d_NZ.carretera, 0.7)); if (x % 7 === 0) R.pset(x, 104, d_NZ.carreteraL); }
    // la cinta métrica tendida junto al borde izquierdo de la línea, con sus estacas
    for (let y = 112; y < 167; y++) { const x = Math.round(d_nzLx(y) - d_nzLw(y) - 2 - (y - 100) * 0.03); R.pset(x, y, y % 7 ? d_NZ.cinta : d_NZ.cintaS); }
    for (const y of [116, 128, 145]) { const x = Math.round(d_nzLx(y) - d_nzLw(y) - 2), a = Math.round(2 + (y - 100) * 0.08); R.rect(x, y - a, x, y, d_NZ.estaca); R.pset(x, y - a, d_NZ.estacaL); R.pset(x - 1, y, d_NZPT[1]); R.pset(x - 2, y, d_NZPT[1]); }
    // la cantimplora junto a la escalera, con su correa y su sombra
    { const cx = 241, cy = 153; R.rect(cx - 8, cy + 3, cx + 1, cy + 4, d_NZPT[1]); R.disco(cx, cy, 3.5, d_NZ.lona); R.disco(cx + 1, cy - 1, 2, d_NZ.lonaL); R.rect(cx - 1, cy - 5, cx + 1, cy - 4, d_NZ.alu); R.linea(cx - 3, cy - 2, cx - 6, cy + 3, d_NZ.cuero); }
    // la escalera de mano de aluminio, de tijera, vista de lado (las dos patas abiertas, los peldaños, el filo de luz)
    { const yb = 157, yt = 112, xa = 214, xb = 234, xt = 222;
      R.rect(xa - 4, yb + 1, xb + 2, yb + 1, d_NZPT[1]); for (let i = 0; i < 18; i++) R.pset(xa - 6 - i, yb + 1 - (i % 3 === 0 ? 0 : 0), d_NZPT[2]);
      R.linea(xa, yb, xt, yt, d_NZ.aluS); R.linea(xa + 1, yb, xt + 1, yt, d_NZ.alu); R.linea(xa + 2, yb, xt + 2, yt, d_NZ.aluS);
      R.linea(xb, yb, xt + 3, yt + 1, d_NZ.aluS); R.linea(xb + 1, yb, xt + 4, yt + 1, d_NZ.aluL);
      for (let k = 1; k < 6; k++) { const y = Math.round(yb - k * 7.5), x0 = Math.round(xa + (xt - xa) * (yb - y) / (yb - yt)) + 2, x1 = Math.round(xb + (xt + 3 - xb) * (yb - y) / (yb - yt)) - 1; R.rect(x0, y, Math.min(x1, x0 + 4), y + 1, d_NZ.alu); R.pset(x0, y, d_NZ.aluL); }
      R.rect(xt - 1, yt - 2, xt + 5, yt, d_NZ.alu); R.rect(xt - 1, yt - 2, xt + 5, yt - 2, d_NZ.aluL);
      R.linea(xa + 6, yb - 22, xb - 3, yb - 22, d_NZ.aluS); }
  });
  R.copiar(capa);
  const B = R.buf;
  // o.raya: el trozo cercano de la línea (Z de 2,4 a 1,2) despejado solo desde el fondo hasta el frente
  const raya = d_nzLim(o.raya ?? 1), Zf = 2.4 + (1.2 - 2.4) * raya, yf = d_NZR_H + 100 / Zf;
  if (raya < 1) for (let y = Math.max(d_NZR_H + 2, Math.floor(yf)); y < 180; y++) { const xc = d_nzLx(y), w = d_nzLw(y) * 1.4 + 2; for (let x = Math.max(0, Math.floor(xc - w)); x <= Math.min(319, Math.ceil(xc + w)); x++) B[y * 320 + x] = lleno[y * 320 + x]; }
  // el cielo vivo: cirros, cúmulos de tres tonos a tres velocidades, pájaros
  const CN = ['#7a4476', '#de8478', '#ffd4a4'].map(hex);
  d_nzCirros(R, M, t, 5, 24, 60, [hex('#b8607a'), hex('#f0a888')], 7);
  for (let k = 0; k < 6; k++) { const cerca = k < 2, w = cerca ? 34 + k * 8 : 15 + (k % 3) * 5, v = cerca ? 2.6 + k * 1.1 : 0.8 + k * 0.3, y = cerca ? 48 + k * 9 : 30 + (k - 2) * 7, x = ((h(k, 3, 681) * 470 + t * v) % 500) - 90;
    d_nzNube(R, M, x, y, w, k + 10, CN); }
  for (let k = 0; k < 4; k++) d_nzPajaro(R, ((h(k, 1, 682) * 200 + t * (4 + k)) % 260) + 20 + (k > 1 ? 30 : 0), 52 + k * 5 + Math.sin(t + k) * 2, t, k, d_NZ.ave);
  // la carretera: un coche con los faros encendidos y su polvo
  { const u = ((t * 9 + 40) % 400) - 40, x = Math.round(u), y = 103; for (let i = 1; i < 12; i++) if (h(i, Math.floor(t * 6), 683) < 0.7 - i * 0.05) R.pset(x - i, y - (i % 3 === 0 ? 1 : 0), d_nzMezcla(R.pget(x - i, y), d_NZ.polvo, 0.6));
    R.rect(x, y, x + 4, y + 1, hex('#3a3a4a')); R.rect(x + 1, y - 1, x + 3, y - 1, hex('#5a5a6a')); R.pset(x + 5, y + 1, hex('#fff4c0')); R.pset(x + 6, y + 1, d_nzMezcla(R.pget(x + 6, y + 1), hex('#fff4c0'), 0.5)); }
  // un remolino de polvo lejano a la derecha
  d_nzRemolino(R, 262 + Math.sin(t * 0.2) * 12, 110, 14, t, d_NZ.polvo, d_NZTT[3]);
  // la escoba apoyada en la escalera (si o.escoba no es false): el palo, la atadura y la paja
  if (o.escoba !== false) { R.linea(229, 124, 244, 152, d_NZ.escoba); R.linea(230, 124, 245, 152, d_NZ.cuero); for (let i = -3; i <= 3; i++) R.linea(244, 152, 244 + i * 1.3 + 2, 158, i % 2 ? d_NZ.paja : d_NZ.pajaS); R.rect(243, 151, 246, 152, d_NZ.cuero); R.rect(238, 158, 250, 158, d_NZPT[1]); }
  // o.espiral [x, y, u]: la raya en espiral del gag (acaba en (x, y)), despejada hasta u
  if (o.espiral) { const [ex, ey, eu] = o.espiral, n = Math.round(150 * d_nzLim(eu ?? 1));
    for (let k = 0; k < n; k++) { const a = (150 - k) / 150 * 3.2 * Math.PI, r = 3 + a * 2.6, x = Math.round(ex + Math.cos(a) * r), y = Math.round(ey + Math.sin(a) * r * 0.42);
      for (let i = -1; i <= 1; i++) { R.pset(x + i, y, d_nzRampa(d_NZTT, 0.6 + h(x + i, y, 684) * 0.3, x + i, y)); } R.pset(x, y + 1, d_NZPT[2]); } }
  d_nzArena(R, t, 26, 120, 180, d_NZTT[5], 85);
  return { encuadre: 'suelo', camara: 'general', suelo: 158, libre: [30, 300], horizonte: d_NZR_H, sol: [236, 88], linea: { x: Math.round(d_nzLx(158)), ancho: Math.round(d_nzLw(158) * 2), fuga: [132, 100] }, raya: [Math.round(d_nzLx(Math.min(179, yf))), Math.round(Math.min(179, yf))], escalera: [212, 112, 236, 157], escoba: o.escoba === false ? null : [229, 124, 246, 158], cantimplora: [241, 153], casa: [44, 88, 66, 103], cinta: [144, 112, 150, 171] };
}

// la cámara a ras de suelo: horizonte y 66; la franja va de abajo a la izquierda al punto de fuga (210, 66); Z de la
// fila y es 100 / (y − 66) y X = (x − 160)·Z/100; la franja: |X − (−0,877 + 0,5·Z)| < 0,22
const d_NZC_H = 66, d_nzCx = (Z) => -0.877 + 0.5 * Z, d_NZC_W = 0.22, d_NZC_CS = 0.1;

const d_NZPOLVO = ['#6e4234', '#7e4e3a', '#8e5a42', '#9e684a', '#ae7652', '#be865c'].map(hex);

function d_nzSueloCerca(x, y, modo) {
  // modo 0: la franja despejada; 1: la franja todavía llena de piedras
  const Z = 100 / (y - d_NZC_H), X = (x - 160) * Z / 100, pie = Z / 100, dl = Math.abs(X - d_nzCx(Z)), enF = dl < d_NZC_W, enB = !enF && dl < d_NZC_W + 0.12;
  const base = 0.5 + (d_nzRuido(X * 4, Z * 4, 101) - 0.5) * 0.3;
  const escobazo = (d_nzRuido((X - d_nzCx(Z)) * 160, Z * 4, 110) - 0.5) * 0.3;
  let c = enF && modo === 0 ? d_nzRampa(d_NZTT, 0.56 + escobazo + (d_nzRuido(X * 40, Z * 40, 102) - 0.5) * 0.2 + (dl > d_NZC_W * 0.85 ? -0.14 : 0) + (h(x, y, 103) > 0.95 ? -0.35 : 0), x, y) : d_nzRampa(d_NZPOLVO, base + (h(x, y, 104) - 0.5) * 0.3, x, y);
  if (pie < d_NZC_CS * 0.7 && !(enF && modo === 0)) { const i = Math.floor(X / d_NZC_CS), j = Math.floor(Z / d_NZC_CS), cx = (i + 0.22 + h(i, j, 105) * 0.56) * d_NZC_CS, cz = (j + 0.25 + h(i, j, 106) * 0.5) * d_NZC_CS;
    const r = d_NZC_CS * (h(i, j, 112) < (enB ? 0 : 0.14) ? 0 : (enB ? 0.4 : 0.12) + h(i, j, 107) ** 1.5 * (enB ? 0.12 : 0.26)), dx = (X - cx) / r, dz = (Z - cz) / (r * 0.75), vuelta = enB && h(i, j, 108) < 0.16;
    if (dx * dx + dz * dz < 1) { const l = 0.2 + dx * 0.3 - dz * 0.05 + (dx > 0.5 && dz > -0.2 ? 0.35 : 0) + h(i, j, 109) * 0.12;
      c = vuelta ? d_nzRampa(d_NZTT, 0.15 + l * 0.5, x, y) : d_nzRampa(d_NZPT, l, x, y); if (dx * dx + dz * dz > 0.7 && dz > 0.4) c = d_NZPT[0]; }
    else if (dx < -0.7 && dx > -3.4 && dz > -0.8 && dz < 0.7) c = d_nzMezcla(c, d_NZ.sombra, 0.45); }
  const niebla = d_nzLim((Z - 2) / 10);
  return niebla > 0 ? d_nzMezcla(c, d_NZ.brumaT, niebla * 0.5) : c;
}

function d_nzPiedras(R, t, o) {
  let M = d_nzCapas.get('~mCerca');
  const llena = d_nzCapa(R, 'cerca|llena', () => { const B = R.buf; for (let y = d_NZC_H + 1; y < 180; y++) for (let x = 0; x < 320; x++) B[y * 320 + x] = d_nzSueloCerca(x, y, 1); });
  const capa = d_nzCapa(R, 'cerca', () => {
    M = new Uint8Array(57600); d_nzCapas.set('~mCerca', M); const B = R.buf;
    d_nzDegradado(R, 0, d_NZC_H + 2, d_NZR_CIELO);
    for (let i = 0; i < (d_NZC_H + 2) * 320; i++) M[i] = 1;
    const sx = 250, sy = 56, sr = 8;
    for (let y = sy - 28; y <= Math.min(d_NZC_H, sy + 28); y++) for (let x = sx - 32; x <= sx + 32; x++) { const d = Math.hypot(x - sx, (y - sy) * 1.1); if (d <= sr || d > 32 || d_nzAtom(x, y)) continue; const q = 1 - (d - sr) / 24; if (d_nzU(x, y) < q * q) B[y * 320 + x] = d_nzMezcla(B[y * 320 + x], hex('#ffe0a0'), 0.4); }
    R.disco(sx, sy, sr + 1, hex('#ffd890')); R.disco(sx, sy, sr, hex('#fff0c0')); R.disco(sx - 3, sy - 3, 3, hex('#fffcec'));
    d_nzMonte(R, M, 58, 14, 67, ['#7a4a78', '#8a5684', '#9a6290', '#ae729a', '#c286a2'].map(hex), hex('#d88a88'), 3.4);
    d_nzMonte(R, M, 65, 6, 67, ['#5a3044', '#6e3a4c', '#844654', '#9c545a', '#c06a62', '#e89070'].map(hex), hex('#c87a70'), 0.7);
    for (let y = d_NZC_H + 1; y < 180; y++) for (let x = 0; x < 320; x++) B[y * 320 + x] = d_nzSueloCerca(x, y, 0);
  });
  R.copiar(capa);
  const B = R.buf;
  // o.raya: la franja despejada desde el fondo hasta el frente (Z de 4 a 0,85); más cerca, todavía llena de piedras
  const raya = d_nzLim(o.raya ?? 1), Zf = 4 + (0.85 - 4) * raya, yf = d_NZC_H + 100 / Zf;
  if (raya < 1) {
    for (let y = Math.max(d_NZC_H + 1, Math.floor(yf)); y < 180; y++) { const Z = 100 / (y - d_NZC_H), xc = 160 + d_nzCx(Z) * 100 / Z, w = (d_NZC_W + 0.1) * 100 / Z + 2; for (let x = Math.max(0, Math.floor(xc - w)); x <= Math.min(319, Math.ceil(xc + w)); x++) B[y * 320 + x] = llena[y * 320 + x]; }
    // en el frente, piedras que se deslizan hacia el caballón (cada una en su vaivén)
    for (let k = 0; k < 7; k++) { const u = ((t * 0.8 + k / 7) % 1), Z = Zf + 0.05 + h(k, 1, 111) * 0.1, lado = k % 2 ? 1 : -1, X = d_nzCx(Z) + lado * (h(k, 2, 111) * 0.1 + u * (d_NZC_W - 0.02)), y = d_NZC_H + 100 / Z, x = 160 + X * 100 / Z, r = 100 / Z * 0.016;
      if (y > 179) continue; R.disco(x - r * 0.9, y + 0.5, r, d_nzMezcla(R.pget(x, y), d_NZ.sombra, 0.5)); R.disco(x, y, r, d_NZPT[3]); R.disco(x + r * 0.35, y - r * 0.3, r * 0.5, d_NZPT[7]); }
  }
  // el cielo vivo: cirros, cúmulos de tres tonos a tres velocidades, pájaros
  const CN = ['#7a4476', '#de8478', '#ffd4a4'].map(hex);
  d_nzCirros(R, M, t, 4, 20, 46, [hex('#b8607a'), hex('#f0a888')], 9);
  for (let k = 0; k < 5; k++) { const cerca = k < 2, w = cerca ? 30 + k * 8 : 14 + (k % 3) * 5, v = cerca ? 2.8 + k * 1.2 : 0.9 + k * 0.3, y = cerca ? 34 + k * 8 : 22 + (k - 2) * 6, x = ((h(k, 5, 691) * 470 + t * v) % 500) - 90;
    d_nzNube(R, M, x, y, w, k + 20, CN); }
  for (let k = 0; k < 3; k++) d_nzPajaro(R, ((h(k, 2, 692) * 220 + t * (5 + k)) % 260) + 10, 30 + k * 6 + Math.sin(t * 0.8 + k) * 2, t, k, d_NZ.ave);
  // la lagartija que cruza la franja cada 9 s, con sus paradas
  { const c = Math.floor(t / 9), u = (t % 9) / 9, p = u < 0.35 ? u / 0.35 : u < 0.55 ? 1 : u < 0.9 ? 1 + (u - 0.55) / 0.35 : 2, Z = 1.25 + h(c, 1, 693) * 0.5;
    const X = d_nzCx(Z) - 0.5 + p * 0.5, x = Math.round(160 + X * 100 / Z), y = Math.round(d_NZC_H + 100 / Z), m = Math.floor(t * 12) % 2;
    if (u < 0.95) { R.rect(x - 4, y + 1, x + 3, y + 1, d_nzMezcla(R.pget(x, y + 1), d_NZ.sombra, 0.5)); R.rect(x - 2, y, x + 2, y, d_NZ.lagarto); R.pset(x + 3, y, d_NZ.lagartoS); R.linea(x - 3, y, x - 7, y + (m ? 1 : 0), d_NZ.lagartoS); R.pset(x - 1, y + 1 - m * 2, d_NZ.lagartoS); R.pset(x + 1, y - 1 + m * 2, d_NZ.lagartoS); R.pset(x + 1, y - 1, d_NZ.lagartoS); R.pset(x - 1, y - 1, d_NZ.lagarto); } }
  d_nzArena(R, t, 30, 90, 180, d_NZTT[5], 87);
  const Zs = 100 / (172 - d_NZC_H), xc = 160 + d_nzCx(Zs) * 100 / Zs, w = d_NZC_W * 100 / Zs;
  return { encuadre: 'suelo', camara: 'cerca', suelo: 172, libre: [Math.round(xc + w + 8), 300], horizonte: d_NZC_H, sol: [250, 56], franja: [Math.round(xc - w), Math.round(xc + w)], fuga: [210, 66], raya: [Math.round(160 + d_nzCx(Zf) * 100 / Zf), Math.round(Math.min(179, yf))] };
}

// piedras grandes de primer plano en el borde de abajo (desde y0), n piedras con la semilla sem; tarde: con su filo de
// luz del atardecer
function d_nzPiedrasDelante(R, y0, n, sem, tarde) {
  const P = tarde ? d_NZPT : d_NZP;
  for (let k = 0; k < n; k++) { const x = Math.round(h(k, sem, 121) * 330 - 5), y = y0 + Math.round(h(k, sem, 122) * (184 - y0)), r = 3 + h(k, sem, 123) * 4;
    if (x > 120 && x < 210 && h(k, sem, 124) < 0.6) continue;   // el centro, más despejado: los pies se ven
    for (let j = -Math.ceil(r); j <= Math.ceil(r * 0.6); j++) for (let i = -Math.ceil(r * 1.3); i <= Math.ceil(r * 1.3); i++) { const dx = i / (r * 1.3), dz = j / r; if (dx * dx + dz * dz >= 1 || y + j > 179) continue;
      const l = tarde ? 0.2 + dx * 0.35 - dz * 0.2 + (dx > 0.45 && dz < 0 ? 0.35 : 0) : 0.3 - (dx + dz) * 0.25 + (dx + dz < -0.6 ? 0.25 : 0); R.pset(x + i, y + j, d_nzRampa(P, l + (h(i, j, k) - 0.5) * 0.1, x + i, y + j)); }
    for (let i = -Math.ceil(r * 1.3); i <= Math.ceil(r * 1.3); i++) R.pset(x + i - (tarde ? 2 : -1), y + Math.ceil(r * 0.6) + 1, d_nzMezcla(R.pget(x + i, y + Math.ceil(r * 0.6) + 1), d_NZ.sombra, 0.5)); }
}

// el carrete de cuero de la cinta métrica, en el suelo, con la cinta que sale hacia la línea y su manivela
function d_nzCarrete(R, x, y) {
  R.rect(x - 9, y + 4, x + 5, y + 5, d_NZPT[1]); R.disco(x, y, 5.5, d_NZ.cuero); R.disco(x - 0.5, y - 0.5, 4, d_NZ.cueroL); R.disco(x, y, 1.6, d_NZ.alu); R.pset(x - 1, y - 1, d_NZ.aluL);
  R.linea(x + 1, y, x + 4, y - 3, d_NZ.alu); R.pset(x + 4, y - 4, d_NZ.cuero); R.linea(x + 5, y + 4, x + 6, y - 2, d_NZ.cinta);
}

const E_VACIO = 0x01020304, E_FIJOS = new Map(), E_META = new Map();

// e_fijo: lo que no cambia se pinta una sola vez en su búfer (R.nuevo) y se devuelve; vacio: empieza transparente
// (E_VACIO), para ponerlo encima con e_capa
function e_fijo(R, clave, pinta, vacio = false) {
  let b = E_FIJOS.get(clave);
  if (!b) { b = R.nuevo(); if (vacio) b.fill(E_VACIO); const prev = R.usar(b); E_META.set(clave, pinta() ?? {}); R.usar(prev); E_FIJOS.set(clave, b); }
  return b;
}

// e_capa: pone encima un búfer de e_fijo(…, true) sin lo transparente (un recorrido de la pantalla)
function e_capa(R, b) { const B = R.buf; for (let i = 0; i < 57600; i++) { const c = b[i]; if (c !== E_VACIO) B[i] = c; } }

// la trama de Bayer 4×4 y un tono tramado de una rampa (v fraccionario: mezcla tramada de dos tonos)
const E_BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

const e_u = (x, y) => E_BAY[((y & 3) << 2) | (x & 3)];

const e_tono = (r, v, x, y) => { let l = Math.floor(v); if (v - l > e_u(x, y)) l++; return r[l < 0 ? 0 : l >= r.length ? r.length - 1 : l]; };

// la zona de Atom y la barra del año (con las cifras): ahí no va nada que se mueva ni contraste
const e_calma = (x, y) => (x > 274 && y < 48) || (y < 21 && x > 16 && x < 174);

const er = (...a) => a.map(hex);

const E_R = {
  alba: er('#24264e', '#353266', '#4e447a', '#73548a', '#a06688', '#c87a84', '#e2927c', '#f0ac7e', '#f8c892'),   // el cielo del alba, de arriba abajo
  manana: er('#4a70ae', '#5a80b8', '#6e92c2', '#86a6cc', '#a0b8d4', '#bac8da', '#d2d6dc', '#e8dece'),            // la mañana de Basilea
  nubeA: er('#5e4670', '#9c6a8c', '#f2a888'), nubeA2: er('#6e5478', '#b47c8e', '#ffc8a0'), cirro: er('#a8788e', '#e0a0a0', '#ffd0b0'),
  nubeM: er('#8ea0be', '#d8e0ea', '#ffffff'),
  yC: er('#5e4e48', '#8a7666', '#b49c80', '#d2bc98', '#ead6b0'), yO: er('#5a4234', '#8a6846', '#b48a5c', '#cea672', '#e6c288'),
  yR: er('#5a3c44', '#86585c', '#ac7a74', '#c89a88', '#e2b8a0'), yB: er('#4e4a58', '#7c7884', '#a8a4a8', '#cac6c0', '#e6e0d6'),
  are: er('#3e1e22', '#64302a', '#8a4636', '#ae6046', '#cc805c', '#e2a078'),   // arenisca roja
  mad: er('#1e120e', '#342016', '#4e3220', '#6a462c', '#88603c', '#a87c50'),   // roble y vigas
  teja: er('#341418', '#56201c', '#7a2e22', '#9a4028', '#ba5634', '#d8764a'),
  adoq: er('#2a2430', '#3e3640', '#54494e', '#6c5e60', '#857472', '#a08c84'), adoqL: er('#4a3836', '#6a5048', '#8a6a58', '#aa866a', '#c8a07c', '#e4bc90'),
  vid: er('#1a1c2c', '#2e3650', '#4c5a7a', '#8aa0bc'), luzV: er('#a86a2a', '#e8a040', '#ffd070', '#fff0b0'),
  hum: er('#3e3646', '#5a5060', '#7a6e7e', '#9c90a0', '#c0b4bc'),
  esR: er('#3a0c10', '#7e1a1c', '#c03430', '#f0745a', '#ffc0a0'), esA: er('#0c143e', '#1e3284', '#3a5ec4', '#7aa2f0', '#c8dcff'), esN: er('#050407', '#121016', '#24202a', '#463e52', '#8a7a96'),
  hierro: er('#141418', '#2c2c36', '#4e4c5a', '#7a7686', '#b4aab0', '#f0d8c0'),
  lejos: er('#5a4256', '#765868', '#94707a', '#b48a8a', '#d0a49a'),
  pap: er('#6e5e46', '#a8946e', '#d4c49c', '#e8dcb8', '#f6eed6'),
  yI: er('#5e4e40', '#8c7860', '#b4a080', '#d0be9c', '#e8dab8'),   // el yeso de dentro
  tabla: er('#2e1e14', '#4a3020', '#64422c', '#80583a', '#9c704a', '#ba8c5e'),
  oro: er('#5a3a14', '#9a6a20', '#d0a038', '#f0d070'),
  pizarra: er('#1a1e26', '#2a323c', '#3e4a54', '#56666e', '#7a8c8c'),
  rin: er('#1e3448', '#2a4a5e', '#386072', '#4a7884', '#6a9498', '#9ab8b4'),
  romb: er('#2a3a1e', '#c8a030', '#3a6a3a', '#8a2a22', '#e8d8a0'),   // las tejas vidriadas de la catedral
};

const E_K = hex('#140e12'), E_PIEL = hex('#e8b48c'), E_PIELS = hex('#b8805e');

// e_disco: disco con pset (respeta R.recorte) que no pisa la zona de Atom; ymax: lo corta por abajo (base plana)
function e_disco(R, cx, cy, r, c, ymax = 999) {
  for (let y = Math.floor(cy - r); y <= Math.min(ymax, Math.ceil(cy + r)); y++) for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) {
    const dx = x + 0.5 - cx, dy = y + 0.5 - cy; if (dx * dx + dy * dy <= r * r && !(x > 274 && y < 48)) R.pset(x, y, c); }
}

// e_cieloFondo: el cielo en degradado tramado (rampa de arriba abajo, hasta y1) con vetas horizontales y el resplandor
// tramado alrededor del sol [sx, sy, radio]
function e_cieloFondo(R, rampa, y1, sol) {
  const B = R.buf, n = rampa.length - 1;
  for (let y = 0; y <= Math.min(179, y1); y++) for (let x = 0; x < 320; x++) {
    let v = y / y1 * n + (h(x >> 3, y >> 1, 9) - 0.5) * 0.4 + (h(x >> 5, y >> 2, 19) - 0.5) * 0.3;
    if (sol) { const d = Math.hypot(x - sol[0], (y - sol[1]) * 1.25); if (d < sol[2]) v += (1 - d / sol[2]) ** 2 * 2.2; }
    B[y * 320 + x] = e_tono(rampa, v, x, y);
  }
}

// e_nube: un cúmulo de tres tonos (c = [sombra, cuerpo, luz]) con la base plana; abajo: la luz le da por debajo (el
// alba: arriba oscura, abajo encendida); si no, por arriba (de día)
function e_nube(R, cx, cy, w, sem, c, abajo = false) {
  const n = 3 + Math.round(w / 12), bolas = [], yb = Math.round(cy + w * 0.07);
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n - 0.5, r = w * (0.11 + 0.15 * Math.cos(u * Math.PI) + 0.06 * h(i, sem, 311)); bolas.push([cx + u * w * 0.9, cy - r * 0.35 + (h(i, sem, 312) - 0.5) * w * 0.05, r]); }
  const capa = (dx, dy, f, col) => { for (const [x, y, r] of bolas) e_disco(R, x + dx, y + dy, r * f, col, yb); };
  if (abajo) { capa(0, 0, 1, c[0]); capa(0.5, 1.4, 0.86, c[1]); capa(1, 2.6, 0.58, c[2]); for (let x = Math.round(cx - w * 0.42); x <= cx + w * 0.42; x++) if (!e_calma(x, yb)) R.pset(x, yb, c[2]); }
  else { capa(0, 1, 1, c[0]); capa(0, 0, 1, c[1]); capa(-1, -2, 0.68, c[2]); for (let x = Math.round(cx - w * 0.42); x <= cx + w * 0.42; x++) if (!e_calma(x, yb)) R.pset(x, yb, c[0]); }
}

// e_nubes: tres capas que se mueven a tres velocidades: cirros finos y lentos arriba, cúmulos medianos y bajos más
// rápidos. o: { y0, y1 (franja), abajo, c (cúmulos), c2 (los cercanos), cirro, n, sem }
function e_nubes(R, t, o) {
  const { y0, y1 } = o, sem = o.sem ?? 0;
  for (let k = 0; k < 5; k++) { const w = 30 + Math.round(h(k, 5, 302 + sem) * 50), x0 = ((h(k, 6, 302 + sem) * 440 + t * (0.6 + k * 0.2)) % 480) - 90, y = Math.round(y0 + 2 + k * (y1 - y0) * 0.14);
    for (let i = 0; i < w; i++) { const x = Math.round(x0 + i); if (x < 0 || x > 319 || e_calma(x, y) || h(i >> 2, k, 303) < 0.25) continue; const e = Math.sin(i / w * Math.PI);
      R.pset(x, y, e > 0.4 ? o.cirro[1] : o.cirro[0]); if (e > 0.6 && i % 4 && !e_calma(x + 2, y - 1)) R.pset(x + 2, y - 1, o.cirro[2]); if (e > 0.5 && i % 5 === 0) R.pset(x - 3, y + 1, o.cirro[0]); } }
  const n = o.n ?? 5;
  for (let k = n - 1; k >= 0; k--) { const cerca = k < 2, w = cerca ? 26 + k * 10 : 13 + ((k * 7) % 9), v = cerca ? 3.2 + k * 1.3 : 1.2 + k * 0.3, y = Math.round(cerca ? y0 + (y1 - y0) * (0.62 + k * 0.2) : y0 + (y1 - y0) * (0.3 + (k - 2) * 0.12)), x = ((h(k, 7, 302 + sem) * 470 + t * v) % 500) - 90;
    e_nube(R, Math.round(x), y, w, k + sem, cerca ? o.c2 ?? o.c : o.c, o.abajo); }
}

// e_aves: pájaros pequeños (grajillas, vencejos) que vuelan en corro alrededor de [cx, cy] con radios rx, ry y aletean
function e_aves(R, t, n, cx, cy, rx, ry, col, sem = 0) {
  for (let k = 0; k < n; k++) {
    const a = t * (0.45 + h(k, sem, 41) * 0.5) * (k % 3 ? 1 : -1) + h(k, sem, 42) * 6.3, x = Math.round(cx + Math.cos(a) * rx * (0.45 + h(k, sem, 43) * 0.55)), y = Math.round(cy + Math.sin(a) * ry * (0.45 + h(k, sem, 44) * 0.55)), al = Math.floor(t * 8 + k * 1.3) % 3;
    if (e_calma(x - 2, y - 1) || e_calma(x + 2, y - 1)) continue;
    R.pset(x, y, col); R.pset(x - 1, y - (al === 0 ? 1 : 0), col); R.pset(x + 1, y - (al === 0 ? 1 : 0), col);
    R.pset(x - 2, y + (al === 0 ? -1 : al === 1 ? 0 : 1), col); R.pset(x + 2, y + (al === 0 ? -1 : al === 1 ? 0 : 1), col);
  }
}

// e_sol: el disco del sol con su borde cálido y su brillo (c: 'alba' | 'manana')
function e_sol(R, sx, sy, r, c = 'alba') {
  R.disco(sx, sy, r + 2, hex(c === 'alba' ? '#ffcc88' : '#fff0c8')); R.disco(sx, sy, r + 1, hex(c === 'alba' ? '#ffe4a8' : '#fff8e0')); R.disco(sx, sy, r, hex('#fff6dc')); R.disco(sx - 1, sy - 1, Math.max(1, r - 2), hex('#fffdf4'));
}

// e_halo: el halo de 22° alrededor del sol (sx, sy) de radio Rh, con fuerza a 0–1: el cielo de dentro algo más oscuro,
// el anillo rojizo por dentro, blanco y luego azulado y difuso por fuera; los dos parhelios (soles falsos) a la altura
// del sol justo fuera del anillo, rojos por el lado del sol, blancos por fuera y con su cola; la columna de luz sobre
// el sol; el arco tangente superior en alas; y un trozo del círculo parhélico, horizontal, que pasa por el sol
function e_halo(R, t, sx, sy, Rh, a) {
  if (a <= 0) return;
  const B = R.buf, mix = (x, y, c, k) => { if (x < 0 || x > 319 || y < 0 || y > 179 || e_calma(x, y)) return; const i = y * 320 + x; B[i] = u_mezcla(B[i], c, k); };
  const cR = hex('#e88a70'), cB = hex('#fff4e0'), cA = hex('#c8d4f4'), cD = hex('#2e2a50'), cL = hex('#ffe8b8'), Ro = Rh + 9;
  for (let y = sy - Ro; y <= sy + Ro; y++) for (let x = sx - Ro; x <= sx + Ro; x++) {
    const d = Math.hypot(x - sx, y - sy), q = e_u(x, y);
    if (d < Rh - 1.6) { if (d > 10 && q < a * 0.55) mix(x, y, cD, 0.14); }
    else if (d < Rh) mix(x, y, cR, 0.62 * a);
    else if (d < Rh + 1.8) mix(x, y, cB, 0.66 * a);
    else if (d < Ro) { const f = 1 - (d - Rh - 1.8) / (Ro - Rh - 1.8); if (q < f * a * 0.9) mix(x, y, cA, 0.32); }
  }
  // la columna de luz, encima del sol (más fuerte en el centro, se apaga hacia arriba)
  for (let y = sy - 7; y > sy - Rh * 0.95; y--) { const f = 1 - (sy - y) / (Rh * 0.95); for (let dx = -2; dx <= 2; dx++) if (e_u(sx + dx, y) < f * a * (dx === 0 ? 1.1 : Math.abs(dx) === 1 ? 0.75 : 0.3)) mix(sx + dx, y, cL, 0.6); }
  // el arco tangente superior: dos alas que suben desde lo alto del anillo
  for (let dx = -24; dx <= 24; dx++) { const y = Math.round(sy - Rh - 1.5 - 0.021 * dx * dx), f = 1 - Math.abs(dx) / 25; if (e_u(sx + dx, y) < f * a * 1.2) mix(sx + dx, y, cB, 0.5); }
  // el círculo parhélico: una línea tenue y horizontal por el sol, más allá de los parhelios
  for (let dx = 8; dx < Rh + 26; dx++) for (const s of [-1, 1]) { const f = dx < Rh ? 0.35 : 0.8 - (dx - Rh) / 34; if (e_u(sx + s * dx, sy) < f * a) mix(sx + s * dx, sy, cB, 0.4); }
  // los parhelios (los soles falsos): rojo, amarillo y blanco de dentro afuera; laten un poco con los cristales
  const lat = 0.85 + 0.15 * Math.sin(t * 1.7);
  for (const s of [-1, 1]) { const px = sx + s * (Rh + 2);
    for (let dy = -6; dy <= 6; dy++) { const f = Math.min(1, (1 - Math.abs(dy) / 7) * 1.3) * a * lat;
      mix(px - 2 * s, sy + dy, cR, 0.55 * f); mix(px - s, sy + dy, cR, 0.85 * f); mix(px, sy + dy, hex('#ffe098'), 0.95 * f); mix(px + s, sy + dy, cB, 0.9 * f); if (Math.abs(dy) < 3) mix(px + 2 * s, sy + dy, cB, 0.7 * f); }
    for (let i = 3; i < 18; i++) if (e_u(px + s * i, sy) < (1 - i / 18) * a) { mix(px + s * i, sy, cB, 0.7); if (i < 8) { mix(px + s * i, sy - 1, cB, 0.35); mix(px + s * i, sy + 1, cB, 0.35); } }
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) mix(px + dx, sy + dy, hex('#fffcf0'), a * (dx === 0 && dy === 0 ? 1 : 0.6)); }
}

// e_esfera: una esfera de la batalla (tipo 'R' roja, 'A' azul, 'N' negra), con la luz del sol bajo por la izquierda,
// el contorno y un filo encendido para que se lea sobre el cielo
function e_esfera(R, x, y, r, tipo) {
  const ram = tipo === 'R' ? E_R.esR : tipo === 'A' ? E_R.esA : E_R.esN;
  for (let j = -r - 1; j <= r + 1; j++) for (let i = -r - 1; i <= r + 1; i++) {
    const d = Math.hypot(i, j); if (d > r + 0.5 || e_calma(x + i, y + j)) continue;
    const l = -i / (r + 0.5) * 0.8 + j / (r + 0.5) * 0.25;
    R.pset(x + i, y + j, d > r - 0.5 ? (i < 0 && j > -r * 0.6 && r > 1 ? hex('#ffd8a8') : ram[0]) : e_tono(ram, 2 + l * 1.4, x + i, y + j));
  }
  if (r > 2) R.pset(x - Math.round(r * 0.4), y - Math.round(r * 0.35), ram[4]);
}

// e_cruz: una cruz oscura de la batalla, con su filo de luz
function e_cruz(R, x, y, s) {
  const c = E_R.esN, pon = (i, j, col) => { if (!e_calma(x + i, y + j)) R.pset(x + i, y + j, col); };
  for (let j = -s - 1; j <= s + 2; j++) for (let i = -1; i <= 1; i++) pon(i, j, i === -1 ? c[3] : i === 1 ? c[0] : c[2]);
  for (let i = -s; i <= s; i++) for (let j = -2; j <= 0; j++) pon(i, j - 1, j === -2 ? c[3] : j === 0 ? c[0] : c[2]);
  pon(-1, -s - 2, hex('#ffd8a8')); pon(-s - 1, -2, hex('#ffd8a8'));
}

// e_tubo: un tubo largo de la batalla (centro, ángulo, largo, ancho): cilindro de hierro con aros y la boca oscura; de
// la boca salen esferas
function e_tubo(R, t, cx, cy, an, L, W, sem) {
  const ca = Math.cos(an), sa = Math.sin(an), ex = Math.ceil(L / 2 + W);
  for (let y = Math.floor(cy - ex); y <= cy + ex; y++) for (let x = Math.floor(cx - ex); x <= cx + ex; x++) {
    if (e_calma(x, y)) continue; const dx = x - cx, dy = y - cy, a = dx * ca + dy * sa, c = -dx * sa + dy * ca;
    if (Math.abs(a) > L / 2 || Math.abs(c) > W / 2) continue;
    const borde = Math.abs(c) > W / 2 - 1 || Math.abs(a) > L / 2 - 1, aro = Math.abs(((a + L) % 9) - 4.5) < 0.6, boca = a > L / 2 - 2.5 && Math.abs(c) < W / 2 - 1;
    R.pset(x, y, borde ? E_R.hierro[0] : boca ? E_R.esN[1] : e_tono(E_R.hierro, 3.2 - (c / W + 0.35) * 3.2 - (aro ? 1 : 0), x, y));
  }
  for (let k = 0; k < 3; k++) { const p = (t * 0.7 + k / 3 + h(sem, k, 7)) % 1, d = L / 2 + 2 + p * 26, ws = Math.sin(p * 9 + k) * 2;
    e_esfera(R, Math.round(cx + ca * d - sa * ws), Math.round(cy + sa * d + ca * ws), p < 0.15 ? 1 : 2, k === 1 ? 'N' : 'R'); }
}

// e_humo: una columna de humo que sube desde (x, y) hasta alto, se ensancha y se tuerce con el viento; f 0–1 crece
function e_humo(R, t, x, y, alto, f, sem, anchoMax = 10) {
  const n = Math.round(alto * f / 4);
  for (let s = n; s >= 0; s--) { const yy = y - s * 4, r = 3 + s / Math.max(1, alto / 4) * anchoMax + Math.sin(t * 2 + s * 1.3 + sem) * 1, xx = x + Math.sin(s * 0.6 + t * 0.5 + sem) * 3 + s * 1.1;
    e_disco(R, xx, yy, r, E_R.hum[1]); e_disco(R, xx - 1, yy - 1, r * 0.75, E_R.hum[2]); e_disco(R, xx - r * 0.45, yy - r * 0.2, r * 0.35, E_R.hum[3]); }
}

// e_batalla: la batalla del cielo de la hoja de Glaser en la zona [x0, y0, x1, y1] con fuerza b 0–1 (ver la
// cabecera de nuremberg); esc: el tamaño. Devuelve dónde suben las columnas de humo (las pinta)
const E_CORROS = [[0.2, 0.3, 'R'], [0.76, 0.2, 'A'], [0.46, 0.72, 'N']];

function e_batalla(R, t, b, zona, esc = 1) {
  if (b <= 0) return;
  const [zx0, zy0, zx1, zy1] = zona, X = (u) => zx0 + u * (zx1 - zx0), Y = (v) => zy0 + v * (zy1 - zy0), lim = b * 1.25, caida = Math.max(0, (b - 0.8) / 0.2);
  // el humo, detrás de los tejados (las casas se pintan luego por encima)
  if (caida > 0) for (const [u, k] of [[0.18, 0], [0.55, 1], [0.86, 2]]) e_humo(R, t, X(u), zy1 + 26, 70 * esc, Math.min(1, caida * 1.2 - k * 0.1), k * 3, 12 * esc);
  // los dos tubos
  [[0.08, 0.12, -0.35], [0.94, 0.3, 0.55]].forEach(([u, v, an], k) => { if (k * 0.3 + 0.1 > lim) return; e_tubo(R, t, Math.round(X(u + Math.sin(t * 0.3 + k) * 0.02)), Math.round(Y(v + Math.cos(t * 0.27 + k) * 0.04)), an + Math.sin(t * 0.5 + k) * 0.08, 40 * esc, 7 * esc, k); });
  // las cuatro cruces, que derivan despacio
  [[0.36, 0.1], [0.62, 0.46], [0.08, 0.66], [0.94, 0.04]].forEach(([u, v], k) => { if (k * 0.2 + 0.2 > lim) return; e_cruz(R, Math.round(X(u) + Math.sin(t * 0.4 + k * 2) * 5), Math.round(Y(v) + Math.cos(t * 0.33 + k) * 3), Math.round(3 * esc)); });
  // los tres corros de esferas que giran y se acercan
  const centros = [];
  E_CORROS.forEach(([cu, cv, tipo], g) => {
    const cx = X(cu + (0.5 - cu) * 0.22 * (1 + Math.sin(t * 0.21 + g * 2)) + Math.sin(t * 0.37 + g * 2.1) * 0.04), cy = Y(cv + Math.cos(t * 0.41 + g) * 0.07); centros.push([cx, cy]);
    for (let k = 0; k < 9; k++) {
      const ap = (g * 9 + k) / 27 * 0.95; if (ap > lim) continue; const pop = Math.min(1, (lim - ap) * 6);
      const rad = (7 + h(k, g, 401) * 15) * esc, vel = (0.5 + h(k, g, 402)) * (k % 2 ? 1 : -1), an = h(k, g, 403) * 6.28 + t * vel;
      let x = cx + Math.cos(an) * rad, y = cy + Math.sin(an) * rad * 0.62;
      const tipoK = h(k, g, 405) < 0.68 ? tipo : 'RAN'[(g + 1 + (k & 1)) % 3], r = Math.max(1, Math.round((2 + h(k, g, 406) * 2.4) * esc * pop));
      if (caida > 0 && k % 2 === 1) { const f = Math.min(1, caida * (0.7 + h(k, g, 404) * 0.6)); y += f * f * 150; x += f * 16;
        for (let s = 1; s < 12; s++) { const yy = Math.round(y - s * 3 * f - 2), xx = Math.round(x - s * f + Math.sin(s + t * 3) * 0.7); if (!e_calma(xx, yy) && e_u(xx, yy) < 0.9 - s * 0.07) R.pset(xx, yy, E_R.hum[s < 4 ? 3 : 2]); } }
      e_esfera(R, Math.round(x), Math.round(y), r, tipoK);
    }
  });
  // chispas donde chocan los corros
  for (let k = 0; k < 5; k++) { const ev = Math.floor(t * 1.6 + k * 0.37), u = (t * 1.6 + k * 0.37) % 1; if (u > 0.3 || (ev + k) % 2 || (k + 1) * 0.2 > lim) continue;
    const [ax, ay] = centros[ev % 3], [bx, by] = centros[(ev + 1) % 3], m = 0.35 + h(ev, k, 9) * 0.3, x = Math.round(ax + (bx - ax) * m + (h(ev, k, 10) - 0.5) * 14), y = Math.round(ay + (by - ay) * m + (h(ev, k, 11) - 0.5) * 10), L = u < 0.15 ? 3 : 2;
    if (e_calma(x - L, y - L) || e_calma(x + L, y - L)) continue;
    R.pset(x, y, hex('#ffffff')); for (let i = 1; i <= L; i++) { const c = i === 1 ? hex('#fff0a0') : hex('#ffb040'); R.pset(x + i, y, c); R.pset(x - i, y, c); R.pset(x, y + i, c); R.pset(x, y - i, c); } }
}

// e_tejaV: el valor de una teja (para e_tono con E_R.teja): hiladas de 3 px, tejas de 4 px a matajunta, juntas oscuras
const e_tejaV = (x, y, y0, sem = 0) => { const fy = y - y0, fila = Math.floor(fy / 3), fx = x + (fila & 1) * 2, en = ((fy % 3) + 3) % 3; if (en === 2) return 0.7; if (((fx % 4) + 4) % 4 === 0) return 1.4; return 3 + (h(Math.floor(fx / 4), fila, 77 + sem) - 0.5) * 1.3 + (en === 0 ? 0.5 : 0); };

// e_buhardilla: una buhardilla en un faldón: su frente de yeso con la ventanita y su tejadillo a dos aguas
function e_buhardilla(R, bx, by, Y, sem) {
  const { rect, pset, poligono } = R;
  rect(bx - 3, by - 5, bx + 3, by, Y[2]); rect(bx + 2, by - 5, bx + 3, by, Y[1]); rect(bx - 3, by - 5, bx - 3, by, Y[3]);
  rect(bx - 1, by - 4, bx + 1, by - 1, E_R.vid[1]); pset(bx - 1, by - 4, E_R.vid[3]); rect(bx - 2, by, bx + 2, by, E_R.mad[2]);
  poligono([[bx - 5, by - 4], [bx, by - 10], [bx + 6, by - 4]], (x, y) => e_tono(E_R.teja, e_tejaV(x, y, by - 10, sem) + (x < bx ? 0.6 : -0.4), x, y));
  R.linea(bx - 5, by - 4, bx, by - 9, E_R.teja[5]); R.linea(bx + 1, by - 9, bx + 5, by - 5, E_R.teja[1]);
  rect(bx - 4, by + 1, bx + 4, by + 1, E_R.teja[0]);
}

// e_chimenea: una chimenea de ladrillo con su remate (la base en y)
function e_chimenea(R, x, y, alto) {
  for (let j = 0; j < alto; j++) for (let i = 0; i < 5; i++) R.pset(x + i, y - j, (j % 3 === 2 || (i + (Math.floor(j / 3) & 1) * 2) % 4 === 0) ? E_R.are[1] : i === 0 ? E_R.are[4] : i === 4 ? E_R.are[2] : E_R.are[3]);
  R.rect(x - 1, y - alto - 1, x + 5, y - alto, E_R.are[1]); R.rect(x - 1, y - alto - 1, x + 5, y - alto - 1, E_R.are[4]); R.rect(x + 1, y - alto - 2, x + 3, y - alto - 2, E_K);
}

// e_ventanita: una ventana de vidrio emplomado en rombos con su marco, el reflejo del cielo arriba, contraventanas
// (si contra) y jardinera (si flores); devuelve el hueco
function e_ventanita(R, x0, y0, w, alto, o = {}) {
  const { rect, pset } = R, M = E_R.mad;
  rect(x0 - 1, y0 - 1, x0 + w, y0 + alto, M[1]);
  for (let y = y0; y < y0 + alto; y++) for (let x = x0; x < x0 + w; x++) pset(x, y, (w > 4 ? (x + y) % 3 === 0 || (x - y + 99) % 3 === 0 : x === x0 + (w >> 1) && w > 3) || y === y0 + (alto >> 1) ? E_R.vid[0] : y - y0 < 2 ? E_R.vid[3] : (x === x0 ? E_R.vid[1] : E_R.vid[2]));
  rect(x0 - 1, y0 + alto, x0 + w, y0 + alto, M[4]);
  if (o.contra) { for (const s of [-1, 1]) { const xs = s < 0 ? x0 - 3 : x0 + w + 1; rect(xs, y0 - 1, xs + 1, y0 + alto - 1, o.contra); pset(xs + (s < 0 ? 0 : 1), y0 + 1, E_K); } }
  if (o.flores) { rect(x0 - 1, y0 + alto + 1, x0 + w, y0 + alto + 2, M[3]); for (let i = 0; i < w + 2; i += 2) pset(x0 - 1 + i, y0 + alto, i % 4 ? hex('#d84a4a') : hex('#4a8a3a')); }
  return [x0, y0, x0 + w - 1, y0 + alto - 1];
}

// e_casa: una casa de entramado vista de frente, con la luz del alba por la izquierda. c: { x0, x1, base, alto (la
// fachada), tipo 'hastial' (el piñón a la plaza, con su polea) | 'alero' (el faldón con buhardillas y chimenea), yeso
// (rampa), bajo (la planta baja de arenisca), pisos, tejado (alto del faldón), hastial (alto del piñón), sem }. Anota en
// meta las ventanas con vela, las chimeneas y las poleas
function e_casa(R, c, meta) {
  const { pset, rect, linea, poligono } = R, { x0, x1, base, alto } = c, sem = c.sem ?? 0, Y = c.yeso, M = E_R.mad, w = x1 - x0, yF = base - alto, bajo = c.bajo ?? 16;
  const pisos = c.pisos ?? Math.max(1, Math.round((alto - bajo) / 13)), fh = (alto - bajo) / pisos;
  if (c.tipo === 'alero') {
    const th = c.tejado ?? 16, yT = yF - th;
    poligono([[x0 - 2, yF + 1], [x0 + 4, yT], [x1 - 4, yT], [x1 + 3, yF + 1]], (x, y) => e_tono(E_R.teja, e_tejaV(x, y, yT, sem) - (x - x0) / w * 1.1 + 0.3 - (y - yT) / th * 0.4, x, y));
    linea(x0 + 4, yT, x1 - 4, yT, E_R.teja[5]); linea(x0 + 4, yT - 1, x1 - 4, yT - 1, E_R.teja[1]);
    linea(x0 - 2, yF + 1, x0 + 4, yT, E_R.teja[4]);
    const nb = Math.max(1, Math.floor(w / 15));
    for (let j = 0; j < nb; j++) e_buhardilla(R, Math.round(x0 + (j + 0.5) * w / nb), yF - Math.round(th * 0.35), Y, sem + j);
    if (c.chimenea !== false) { const xc = Math.round(x0 + w * (0.2 + h(sem, 3, 61) * 0.6)); e_chimenea(R, xc, yT + 3, 7); meta.chimeneas.push([xc + 2, yT - 7]); }
  }
  for (let y = yF; y <= base; y++) for (let x = x0; x <= x1; x++) {
    const fx = x - x0, fy = base - y, lado = fx < 2 ? 0.9 : fx > w - 3 ? -0.9 : 0, pie = fy < 3 ? -0.7 : 0;
    if (fy < bajo) { const fila = Math.floor(fy / 4), junta = fy % 4 === 3 || (fx + fila * 5 + sem) % 9 === 0; pset(x, y, junta ? E_R.are[1] : e_tono(E_R.are, 2.6 + (h(Math.floor((fx + fila * 5) / 9), fila, sem + 50) - 0.5) * 1.2 + lado + pie - fx / w * 0.5, x, y)); }
    else pset(x, y, e_tono(Y, 2.5 + (h(x, y, sem) - 0.5) * 0.5 + (h(x >> 2, y >> 2, sem + 1) - 0.5) * 0.5 - fx / w * 0.6 + lado + (h(x >> 3, y >> 1, sem + 2) < 0.08 ? -0.8 : 0), x, y));
  }
  rect(x0, base - bajo, x1, base - bajo, E_R.are[1]);
  // las vigas de cada piso (cada piso vuela un poco y deja su sombra) y los postes, cruces y ventanas
  const nv = Math.max(2, Math.round(w / 10)), paso = w / nv;
  for (let p = 0; p < pisos; p++) {
    const yb = Math.round(base - bajo - p * fh), yt = Math.round(base - bajo - (p + 1) * fh);
    rect(x0, yb - 1, x1, yb, M[2]); rect(x0, yb - 1, x1, yb - 1, M[4]); rect(x0, yb + 1, x1, yb + 1, Y[1]);
    for (let j = 0; j <= nv; j++) { const px = Math.round(x0 + j * paso); rect(px - (j === nv ? 1 : 0), yt, px + (j === 0 ? 1 : 0), yb - 2, M[2]); pset(px, yt + 1, M[4]); }
    for (let j = 0; j < nv; j++) {
      const cx = Math.round(x0 + (j + 0.5) * paso), q = h(j, p, sem + 5);
      if (q < 0.74) { const vw = paso > 9 ? 5 : 3, vh = Math.max(4, Math.round(fh) - 6), hu = e_ventanita(R, cx - (vw >> 1), yt + 3, vw, vh, { contra: q < 0.25 ? hex('#3e5e3a') : q < 0.4 ? hex('#7a2a22') : null, flores: q > 0.62 });
        if (h(j, p, sem + 7) < 0.3) meta.ventanas.push(hu);
        linea(Math.round(x0 + j * paso) + 1, yb - 2, cx - (vw >> 1) - 1, yt + 3 + vh + 1, M[2]); linea(Math.round(x0 + (j + 1) * paso) - 1, yb - 2, cx + (vw >> 1) + 1, yt + 3 + vh + 1, M[2]); }
      else { const a = Math.round(x0 + j * paso) + 1, b2 = Math.round(x0 + (j + 1) * paso) - 1; linea(a, yb - 2, b2, yt, M[2]); linea(a, yt, b2, yb - 2, M[2]); }
    }
  }
  // la planta baja: la puerta en arco, de tablas con clavos, y un ventanuco con reja
  { const dx = Math.round(x0 + w * (0.18 + h(sem, 1, 62) * 0.5)), dy = base, dw = Math.max(5, Math.min(8, Math.round(w / 5)));
    for (let y = dy - 12; y <= dy; y++) for (let x = dx - 1; x <= dx + dw + 1; x++) { const ar = y < dy - 9 && Math.hypot(x - (dx + dw / 2), y - (dy - 9)) > dw / 2 + 1.2; if (ar) continue; const borde = x === dx - 1 || x === dx + dw + 1 || (y < dy - 9 && Math.hypot(x - (dx + dw / 2), y - (dy - 9)) > dw / 2 - 0.2);
      pset(x, y, borde ? E_R.are[4] : (x - dx) % 2 === 1 ? M[1] : M[3]); }
    pset(dx + dw - 1, dy - 5, E_R.oro[2]); for (const yy of [dy - 7, dy - 3]) for (let x = dx; x <= dx + dw; x += 2) pset(x, yy, M[0]);
    const vx = dx > x0 + w / 2 ? x0 + 3 : x1 - 7; rect(vx - 1, dy - 11, vx + 4, dy - 6, E_R.are[1]); rect(vx, dy - 10, vx + 3, dy - 7, E_R.vid[0]); for (let x = vx; x <= vx + 3; x += 2) linea(x, dy - 10, x, dy - 7, E_R.hierro[2]); }
  if (c.tipo !== 'alero') {
    const gh = c.hastial ?? Math.round(w * 0.95), xc = (x0 + x1) / 2, yA = yF - gh;
    poligono([[x0, yF + 1], [xc, yA], [x1 + 1, yF + 1]], (x, y) => e_tono(Y, 2.5 + (h(x, y, sem) - 0.5) * 0.5 - (x - x0) / w * 0.6 + (h(x >> 3, y >> 1, sem + 2) < 0.08 ? -0.7 : 0), x, y));
    for (let k = 1; k < 4; k++) { const yy = Math.round(yF - gh * k / 4), hw = (w / 2) * (1 - k / 4); rect(Math.round(xc - hw) + 1, yy, Math.round(xc + hw) - 1, yy, M[2]); }
    linea(Math.round(xc), yA + 3, Math.round(xc), yF, M[2]);
    linea(x0 + 2, yF, Math.round(xc) - 1, Math.round(yF - gh * 0.5), M[2]); linea(x1 - 2, yF, Math.round(xc) + 1, Math.round(yF - gh * 0.5), M[2]);
    const yv = Math.round(yF - gh * 0.25) + 2; e_ventanita(R, Math.round(xc) - 6, yv - 5, 3, 4, {}); const hu = e_ventanita(R, Math.round(xc) + 3, yv - 5, 3, 4, {}); if (h(sem, 9, 63) < 0.4) meta.ventanas.push(hu);
    const yp = Math.round(yA + gh * 0.32); rect(Math.round(xc) - 2, yp, Math.round(xc) + 2, yp + 5, M[1]); rect(Math.round(xc) - 1, yp + 1, Math.round(xc) + 1, yp + 5, M[3]);   // la puerta del desván
    rect(Math.round(xc), yp - 4, Math.round(xc), yp - 2, M[2]); rect(Math.round(xc) - 1, yp - 4, Math.round(xc) + 4, yp - 4, M[2]); meta.poleas.push([Math.round(xc) + 4, yp - 3]);   // la viga de la polea
    for (let s = 0; s <= gh; s++) { const yy = yA + s, dx = s / gh * (w / 2 + 1); pset(Math.round(xc - dx) - 1, yy, E_R.teja[4]); pset(Math.round(xc - dx) - 2, yy, E_R.teja[2]); pset(Math.round(xc + dx) + 1, yy, E_R.teja[2]); pset(Math.round(xc + dx) + 2, yy, E_R.teja[0]); }
    rect(Math.round(xc) - 1, yA - 2, Math.round(xc), yA, E_R.teja[1]); pset(Math.round(xc), yA - 3, E_R.oro[2]);
  }
  if (c.chorlein) { const cx = Math.round((x0 + x1) / 2), yb = Math.round(base - bajo - fh * 0.15);   // el mirador saliente (Chörlein), con su sombra
    rect(cx - 6, yb - 11, cx + 6, yb, E_R.are[3]); rect(cx + 4, yb - 11, cx + 6, yb, E_R.are[2]); rect(cx - 6, yb - 11, cx - 6, yb, E_R.are[5]);
    for (const vx of [cx - 4, cx + 1]) e_ventanita(R, vx, yb - 9, 3, 5, {});
    poligono([[cx - 7, yb - 11], [cx, yb - 17], [cx + 7, yb - 11]], (x, y) => e_tono(E_R.pizarra, 2.6 - (x - cx) / 7, x, y)); rect(cx - 5, yb + 1, cx + 5, yb + 2, E_R.are[1]); rect(cx - 3, yb + 3, cx + 3, yb + 3, Y[1]); }
}

// e_figura: una persona pequeña de fondo (9–11 px): calzas, sayo, cabeza con gorro o cofia; anda (pierna alterna),
// carga (un cesto en la cabeza), dir
function e_figura(R, x, base, t, o = {}) {
  const { pset, rect } = R, dir = o.dir ?? 1, al = o.alto ?? 10, paso = o.anda ? Math.floor(t * 6 + (o.fase ?? 0)) % 2 : 0, ropa = o.ropa ?? hex('#6a4a3a'), x0 = Math.round(x), b = Math.round(base);
  pset(x0 - 1 + paso, b, E_K); pset(x0 + 1 - paso, b, E_K); pset(x0 - 1, b - 1, o.calzas ?? E_R.mad[1]); pset(x0 + 1, b - 1, o.calzas ?? E_R.mad[1]);
  const yc = b - Math.round(al * 0.62); rect(x0 - 1, yc, x0 + 1, b - 2, ropa); pset(x0 - 2, yc + 1, ropa); pset(x0 + 2, yc + 1, ropa); pset(x0 + 1, yc, u_mezcla(ropa, hex('#ffffff'), 0.25)); if (o.falda) rect(x0 - 2, b - 3, x0 + 2, b - 2, ropa);
  pset(x0 + 2 * dir, yc + 2 + (o.brazo ? -2 : 0), E_PIEL);
  rect(x0 - 1, yc - 3, x0 + 1, yc - 1, E_PIEL); pset(x0 + dir, yc - 2, E_PIELS);
  rect(x0 - 1, yc - 4, x0 + 1, yc - 4, o.gorro ?? E_R.mad[1]); if (o.cofia) { rect(x0 - 1, yc - 4, x0 + 1, yc - 3, hex('#ece6d8')); pset(x0 - dir, yc - 2, hex('#ece6d8')); }
  if (o.carga) { rect(x0 - 3, yc - 7, x0 + 3, yc - 5, E_R.mad[4]); for (let i = -2; i <= 2; i += 2) pset(x0 + i, yc - 8, o.carga); }
}

// e_palomas: n palomas que picotean y dan saltitos por una franja del suelo (x0–x1, y)
function e_palomas(R, t, n, x0, x1, y, sem = 0) {
  for (let k = 0; k < n; k++) { const ph = t * (0.3 + h(k, sem, 91) * 0.3) + h(k, sem, 92) * 20, x = Math.round(x0 + (x1 - x0) * (0.5 + 0.5 * Math.sin(ph * 0.4))), yy = y + Math.round(h(k, sem, 93) * 6), pica = Math.floor(t * 3 + k) % 4 === 0, dir = Math.cos(ph * 0.4) > 0 ? 1 : -1;
    R.rect(x - 2, yy - 2, x + 1, yy - 1, hex('#7a7c8c')); R.pset(x - 1, yy - 2, hex('#9a9cac')); R.pset(x + (dir > 0 ? 2 : -3), yy - (pica ? 1 : 3), hex('#5a5c6c')); R.pset(x + (dir > 0 ? 3 : -4), yy - (pica ? 0 : 3), hex('#e8a040'));
    if (!pica) R.pset(x + (dir > 0 ? 2 : -3), yy - 2, hex('#5e8a6e')); R.pset(x - 1, yy, hex('#c86a5a')); R.pset(x, yy, hex('#c86a5a')); R.pset(x + (dir > 0 ? -3 : 2), yy - 2, hex('#4a4c5c')); }
}

// e_velas: las ventanas con una vela detrás, que titila (la luz cálida entre los plomos)
function e_velas(R, t, ventanas) {
  ventanas.forEach(([x0, y0, x1, y1], k) => { const f = 0.5 + 0.5 * Math.sin(t * (7 + k % 3) + k * 2.3) * Math.sin(t * 3.1 + k), lv = f > 0.3 ? 2 : 1;
    const mx = (x0 + x1) >> 1, my = (y0 + y1) >> 1;
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) R.pset(x, y, (x === mx && x1 - x0 > 3) || (y === my && y1 - y0 > 4) ? E_R.luzV[0] : y === y1 && f > 0.6 ? E_R.luzV[3] : E_R.luzV[lv - (y === y0 ? 1 : 0)]); });
}

const E_CASAS_PLAZA = [
  { x0: -6, x1: 30, base: 146, alto: 56, yeso: E_R.yC, hastial: 30, sem: 1 },
  { x0: 30, x1: 76, base: 146, alto: 40, yeso: E_R.yO, tipo: 'alero', tejado: 18, sem: 2, chorlein: true },
  { x0: 76, x1: 104, base: 146, alto: 52, yeso: E_R.yR, hastial: 28, sem: 3 },
  { x0: 104, x1: 130, base: 146, alto: 46, yeso: E_R.yB, hastial: 24, sem: 4 },
  { x0: 130, x1: 172, base: 146, alto: 40, yeso: E_R.yC, tipo: 'alero', tejado: 16, sem: 5 },
  { x0: 172, x1: 206, base: 146, alto: 48, yeso: E_R.yO, hastial: 30, sem: 6 },
  { x0: 264, x1: 296, base: 146, alto: 50, yeso: E_R.yR, hastial: 30, sem: 8 },
  { x0: 296, x1: 326, base: 146, alto: 44, yeso: E_R.yB, tipo: 'alero', tejado: 14, sem: 9 },
];

function e_plaza(R, t, o = {}) {
  const cielo = e_fijo(R, 'alba-g', () => e_cieloFondo(R, E_R.alba, 150, [60, 70, 80]));
  const capa = e_fijo(R, 'plaza', () => e_plazaFija(R), true), meta = E_META.get('plaza');
  R.copiar(cielo);
  const b = o.batalla ?? 0, a = o.halo ?? 0;
  // el lucero y las últimas estrellas
  for (let k = 0; k < 9; k++) { const x = 186 + Math.round(h(k, 1, 31) * 84), y = 22 + Math.round(h(k, 2, 31) * 18), tw = Math.sin(t * (1.3 + h(k, 3, 31) * 2) + k); if (tw > 0 && !e_calma(x, y)) R.pset(x, y, tw > 0.7 ? hex('#e8e0ff') : hex('#8a86b8')); }
  { const tw = 0.7 + 0.3 * Math.sin(t * 2.1); R.pset(196, 30, hex('#ffffff')); if (tw > 0.8) { R.pset(195, 30, hex('#c8c4f0')); R.pset(197, 30, hex('#c8c4f0')); R.pset(196, 29, hex('#c8c4f0')); R.pset(196, 31, hex('#c8c4f0')); } }
  e_nubes(R, t, { y0: 26, y1: 104, abajo: true, c: E_R.nubeA, c2: E_R.nubeA2, cirro: E_R.cirro, n: 5 });
  if (a > 0) e_velo(R, t, a, 24, 108);
  e_halo(R, t, 60, 70, 38, a);
  e_sol(R, 60, 70, 5, 'alba');
  e_batalla(R, t, b, [112, 30, 270, 94], 1);
  e_aves(R, t, 6, 148, 50, 30, 12, hex('#2a2234'), 3);
  e_capa(R, capa);
  e_plazaViva(R, t, meta);
  return { suelo: 162, libre: [36, 290], sol: [60, 70], halo: 38, parhelios: [[20, 70], [100, 70]], cielo: [112, 30, 270, 94], horizonte: 146, fuente: [54, 152], iglesia: [206, 264], casas: 146 };
}

// e_velo: el velo de cirroestratos (los cristalitos de hielo) que hace el halo: vetas finas y claras que derivan
function e_velo(R, t, a, y0, y1) {
  const B = R.buf, c = hex('#f4d8d0');
  for (let y = y0; y < y1; y += 2) { const o = Math.round(t * 1.5 + h(y, 1, 71) * 300); for (let x = 0; x < 320; x++) { if (e_calma(x, y)) continue; const v = h((x + o) >> 3, y >> 1, 72) * h((x + o) >> 5, y >> 2, 73); if (v > 0.32 - a * 0.1 && e_u(x, y) < a * 0.6) B[y * 320 + x] = u_mezcla(B[y * 320 + x], c, 0.28); } }
}

// lo fijo de la plaza: el castillo con bruma, las casas, la iglesia, la fuente, los puestos del fondo y el empedrado
function e_plazaFija(R) {
  const { pset, rect, linea, poligono } = R, meta = { ventanas: [], chimeneas: [], poleas: [] }, L = E_R.lejos;
  // el castillo en su peña (fondo, con la bruma del alba)
  poligono([[96, 120], [104, 100], [118, 94], [136, 92], [176, 90], [196, 94], [212, 104], [218, 120]], (x, y) => e_tono(L, 2.2 + (h(x >> 1, y, 81) - 0.5) * 1.2 - (x - 96) / 120 + (((x * 3 + y * 5) % 11) === 0 ? -0.8 : 0), x, y));
  rect(112, 82, 204, 92, L[2]); for (let x = 112; x <= 204; x++) { if (x % 4 < 2) pset(x, 81, L[2]); pset(x, 92, L[1]); if ((x + 3) % 7 === 0) linea(x, 83, x, 91, L[1]); }
  for (let y = 84; y < 91; y += 3) for (let x = 112; x <= 204; x++) if ((x + y) % 9 === 0) pset(x, y, L[1]);
  for (let y = 58; y <= 92; y++) for (let x = 139; x <= 151; x++) { const u = (x - 139) / 12; pset(x, y, e_tono(L, 3.4 - u * 2.4 + ((y % 4 === 0) ? -0.5 : 0), x, y)); }   // la torre redonda (Sinwell)
  for (const yy of [64, 72]) rect(143, yy, 145, yy + 3, L[0]);
  poligono([[137, 58], [145, 40], [153, 58]], (x, y) => e_tono(L, 3.2 - (x - 137) / 16 * 2.4, x, y)); rect(137, 58, 153, 58, L[0]);
  rect(160, 72, 200, 82, L[3]); rect(186, 72, 200, 82, L[2]); for (let x = 163; x < 198; x += 5) rect(x, 75, x + 1, 78, L[0]);   // el palacio
  poligono([[158, 72], [166, 58], [194, 58], [202, 72]], (x, y) => e_tono(L, 2.6 - (x - 158) / 44 * 1.6 + ((y - 58) % 3 === 2 ? -0.5 : 0), x, y));
  rect(122, 64, 132, 92, L[3]); rect(129, 64, 132, 92, L[2]); poligono([[121, 64], [127, 54], [133, 64]], L[1]); rect(125, 70, 126, 74, L[0]);   // la torre cuadrada
  // las casas y la iglesia
  for (const c of E_CASAS_PLAZA) e_casa(R, c, meta);
  e_iglesiaMar(R, meta);
  // el empedrado: hiladas en perspectiva, más grandes cerca; la sombra larga de las casas y el sol rasante que entra por
  // encima de la casa baja
  let y = 146, fila = 0;
  while (y < 180) { const rh = Math.round(2 + (y - 146) / 8), sw = rh * 2 + 2;
    for (let yy = y; yy < Math.min(180, y + rh); yy++) { const fy = yy - y;
      for (let x = 0; x < 320; x++) { const xs = x + (fila & 1) * (sw >> 1) + fila * 3, col = Math.floor(xs / sw), fx = xs % sw, id = h(col, fila, 84);
        const luz = Math.abs(x - (66 + (yy - 146) * 1.9)) < 20 + (yy - 146) * 0.9 && yy > 150 ? 1 : 0, somb = yy < 151 ? -0.8 : 0;
        const junta = fy === rh - 1 || fx === 0, v = junta ? 0.6 : 2.6 + (id - 0.5) * 1.3 + (fy === 0 ? 0.7 : 0) + (fx === 1 ? 0.5 : fx === sw - 1 ? -0.5 : 0) + somb + (yy - 146) / 34;
        pset(x, yy, e_tono(luz ? E_R.adoqL : E_R.adoq, v + (h(x, yy, 85) < 0.012 ? 1.5 : 0), x, yy)); } }
    y += rh; fila++; }
  for (let i = 0; i < 40; i++) { const x = Math.round(h(i, 1, 86) * 318), yy = 150 + Math.round(h(i, 2, 86) * 28); pset(x, yy, hex('#d8b860')); if (i % 3) pset(x + 1, yy, hex('#b89848')); }   // pajas sueltas
  for (let j = -3; j <= 3; j++) for (let i = -17; i <= 17; i++) if ((i / 17) ** 2 + (j / 3.4) ** 2 < 1) pset(196 + i, 172 + j, e_tono(E_R.alba, 6.4 - j * 0.6 + (Math.abs(i) > 12 ? -0.6 : 0), 196 + i, 172 + j));   // el charco que refleja el cielo
  e_fuente(R, 54, 152);
  // los puestos del fondo: mesas de tablas, toldos de rayas, cestas
  for (const [x0, c] of [[134, hex('#b83a2e')], [160, hex('#3e5e8e')]]) {
    rect(x0, 140, x0 + 18, 141, E_R.mad[4]); rect(x0, 142, x0 + 18, 143, E_R.mad[2]); rect(x0 + 1, 144, x0 + 1, 149, E_R.mad[1]); rect(x0 + 17, 144, x0 + 17, 149, E_R.mad[1]);
    rect(x0, 128, x0, 140, E_R.mad[2]); rect(x0 + 18, 128, x0 + 18, 140, E_R.mad[2]);
    for (let x = x0 - 2; x <= x0 + 20; x++) for (let yy = 126; yy <= 129 + ((x - x0) % 4 < 2 ? 1 : 0); yy++) pset(x, yy, ((x - x0 + 8) >> 1) % 2 ? c : hex('#ece0c4'));
    for (let k = 0; k < 4; k++) { const cx = x0 + 3 + k * 4; rect(cx - 1, 138, cx + 2, 139, E_R.mad[3]); pset(cx, 137, k % 2 ? hex('#c83a2a') : hex('#6a9a3a')); pset(cx + 1, 137, k % 2 ? hex('#e85a3a') : hex('#8aba4a')); }
    rect(x0 + 2, 147, x0 + 6, 150, E_R.mad[3]); rect(x0 + 3, 146, x0 + 5, 146, hex('#e0c890'));
  }
  return meta;
}

// e_iglesiaMar: la iglesia de Nuestra Señora: el hastial escalonado con pináculos, el ventanal gótico con tracería y
// vidrios de colores, el pórtico de tres arcos y el reloj con su balconcillo
function e_iglesiaMar(R, meta) {
  const { pset, rect, poligono } = R, A = E_R.are, x0 = 206, x1 = 264, xc = 235, base = 146;
  const piedra = (x, y) => { const fila = Math.floor(y / 4), junta = y % 4 === 0 || (x + fila * 4) % 10 === 0; return junta ? A[2] : e_tono(A, 3.4 + (h(Math.floor((x + fila * 4) / 10), fila, 87) - 0.5) * 0.8 - (x - x0) / 58 * 1.4 + (x < x0 + 2 ? 0.8 : 0), x, y); };
  const esc = [[92, 29], [84, 24], [76, 19], [68, 14], [60, 9], [52, 4]];
  for (let y = 92; y <= base; y++) for (let x = x0; x <= x1; x++) pset(x, y, piedra(x, y));
  for (let k = 0; k < esc.length; k++) { const [yb, hw] = esc[k], yt = k + 1 < esc.length ? esc[k + 1][0] : yb - 6; for (let y = yt; y < yb; y++) for (let x = xc - hw; x <= xc + hw; x++) pset(x, y, piedra(x, y));
    for (const s of [-1, 1]) { const px = xc + s * hw; rect(px - 1, yt - 4, px, yt, A[3]); pset(px, yt - 4, A[1]); pset(px - 1, yt - 5, A[5]); pset(px - 1, yt - 6, E_R.oro[2]); } }
  for (let k = 0; k < 4; k++) { const ax = xc - 18 + k * 12; for (let y = 96; y < 112; y++) { pset(ax, y, A[1]); pset(ax + 8, y, A[1]); } poligono([[ax, 96], [ax + 4, 90], [ax + 8, 96]], A[2]); }   // arcos ciegos
  for (let y = 98; y < 130; y++) for (let x = xc - 9; x <= xc + 9; x++) { const ar = y < 106 && Math.hypot(x - xc, y - 106) > 9.4; if (ar) continue;   // el ventanal
    const borde = Math.abs(x - xc) > 8 || (y < 106 && Math.hypot(x - xc, y - 106) > 8.4), plomo = (x - xc + 9) % 5 === 0 || y % 5 === 0;
    pset(x, y, borde ? A[1] : plomo ? E_R.vid[0] : h(x >> 1, y >> 1, 88) < 0.18 ? hex('#c83a3a') : h(x >> 1, y >> 1, 89) < 0.2 ? hex('#3a5ac8') : h(x >> 1, y >> 1, 90) < 0.15 ? E_R.oro[2] : E_R.vid[1 + (y < 104 ? 1 : 0)]); }
  R.disco(xc, 104, 3, E_R.vid[0]); R.disco(xc, 104, 2, hex('#c83a3a')); pset(xc, 104, E_R.oro[3]);
  rect(x0 + 10, 128, x1 - 10, base, A[4]); rect(x0 + 10, 127, x1 - 10, 127, A[5]); rect(x1 - 13, 128, x1 - 10, base, A[3]);   // el pórtico
  for (const ax of [x0 + 14, xc - 4, x1 - 22]) for (let y = 132; y <= base; y++) for (let x = ax; x <= ax + 8; x++) { if (y < 136 && Math.hypot(x - ax - 4, y - 136) > 4.4) continue; pset(x, y, y < 136 && Math.hypot(x - ax - 4, y - 136) > 3.6 ? A[2] : E_R.mad[0]); }
  for (const sx of [x0 + 12, x0 + 24, x1 - 13]) { rect(sx, 130, sx, 133, hex('#d8c8b0')); pset(sx, 129, E_PIEL); }   // estatuillas
  rect(xc - 6, 66, xc + 6, 86, A[4]); rect(xc + 4, 66, xc + 6, 86, A[3]); poligono([[xc - 7, 66], [xc, 58], [xc + 7, 66]], (x, y) => e_tono(E_R.pizarra, 3 - (x - xc + 7) / 14 * 2, x, y)); pset(xc, 57, E_R.oro[3]);   // el reloj
  R.disco(xc, 80, 4, E_R.oro[1]); R.disco(xc, 80, 3, hex('#2a3a8a')); for (let k = 0; k < 8; k++) pset(Math.round(xc + Math.cos(k * 0.785) * 3), Math.round(80 + Math.sin(k * 0.785) * 3), E_R.oro[3]);
  rect(xc - 5, 70, xc + 5, 73, E_R.mad[0]); rect(xc - 6, 74, xc + 6, 74, E_R.oro[2]);   // el balconcillo de las figurillas
  meta.reloj = [xc, 80];
}

// e_fuente: la fuente gótica de la plaza (base en y): el pilón con su reja dorada y la aguja de tracería pintada
function e_fuente(R, cx, base) {
  const { pset, rect } = R, P = er('#5e5058', '#8a7a78', '#b4a494', '#d6c8b0', '#eee2c8');
  for (let y = base - 12; y <= base; y++) for (let x = cx - 19; x <= cx + 19; x++) pset(x, y, y < base - 9 ? e_tono(P, 3.4 - (x - cx + 19) / 38 * 1.4, x, y) : e_tono(P, 2.4 - (x - cx + 19) / 38 * 1.4 + ((x - cx + 19) % 9 === 0 ? -1 : 0), x, y));
  rect(cx - 21, base + 1, cx + 21, base + 2, E_R.adoq[0]);
  const tiers = [[base - 12, base - 30, 9], [base - 30, base - 44, 7], [base - 44, base - 54, 5], [base - 54, base - 62, 3]];
  tiers.forEach(([yb, yt, hw], k) => { for (let y = yt; y < yb; y++) for (let x = cx - hw; x <= cx + hw; x++) { const u = (x - cx + hw) / (2 * hw), arco = (x - cx + hw) % 4 === 0 || (y - yt) % 7 === 0;
      pset(x, y, arco ? P[1] : e_tono(P, 3.6 - u * 2.4, x, y)); }
    for (let i = -hw + 2; i < hw; i += 4) { const fy = yt + 3; rect(cx + i, fy, cx + i + 1, fy + 3, [hex('#b83a32'), hex('#3a5ab8'), hex('#3a8a4a')][(i + hw + k) % 3]); pset(cx + i, fy - 1, E_PIEL); }
    for (const s of [-1, 1]) { const px = cx + s * hw; rect(px, yt - 4, px, yt, E_R.oro[2]); pset(px, yt - 5, E_R.oro[3]); } });
  rect(cx - 1, base - 70, cx + 1, base - 62, E_R.oro[2]); pset(cx, base - 71, E_R.oro[3]); pset(cx - 1, base - 66, E_R.oro[3]);
  for (let x = cx - 18; x <= cx + 18; x += 2) for (let y = base - 22; y <= base - 10; y++) pset(x, y, y === base - 22 || y === base - 16 ? E_R.oro[2] : (x + y) % 5 ? E_R.oro[1] : E_R.oro[3]);   // la reja dorada
  for (let x = cx - 18; x <= cx + 18; x++) { pset(x, base - 22, E_R.oro[3]); pset(x, base - 16, E_R.oro[2]); }
  R.disco(cx - 13, base - 19, 2, E_R.oro[3]); R.pset(cx - 13, base - 19, E_R.oro[1]);   // la anilla
}

// la vida de la plaza: velas, humo de chimeneas, banderola del castillo, figurillas del reloj, caños de la fuente,
// vendedores, palomas, la cuerda de la polea y un gato en un caballete
function e_plazaViva(R, t, meta) {
  const { pset, rect, linea } = R;
  e_velas(R, t, meta.ventanas);
  meta.chimeneas.forEach(([x, y], k) => { for (let s = 0; s < 9; s++) { const u = ((t * 0.9 + s / 9 + k * 0.3) % 1), yy = Math.round(y - u * 22), xx = Math.round(x + u * 9 + Math.sin(u * 7 + t + k) * 1.5), r = 1 + u * 2.6; if (!e_calma(xx, yy)) e_disco(R, xx, yy, r, u < 0.5 ? E_R.hum[3] : E_R.hum[2]); } });
  { const ond = t * 5; linea(145, 40, 145, 33, E_R.mad[1]); for (let i = 0; i < 7; i++) { const yy = 33 + Math.round(Math.sin(ond - i * 0.8) * (i / 7)); pset(146 + i, yy, i % 3 === 2 ? hex('#ece0c4') : hex('#b83a2e')); pset(146 + i, yy + 1, i < 5 ? hex('#8e2a22') : hex('#ece0c4')); } }   // la banderola
  { const [xc, yr] = meta.reloj, a = t * 0.05 - 1.2; linea(xc, yr, Math.round(xc + Math.cos(a) * 3), Math.round(yr + Math.sin(a) * 3), E_R.oro[3]);   // el reloj de un brazo y sus figurillas
    for (let k = 0; k < 3; k++) { const x = xc - 4 + ((Math.floor(t * 1.2) + k * 3) % 9); rect(x, 71, x, 73, [hex('#c83a3a'), E_R.oro[3], hex('#3a5ac8')][k]); pset(x, 70, E_PIEL); } }
  for (const s of [-1, 1]) for (let k = 0; k < 4; k++) { const u = (t * 1.6 + k / 4) % 1, x = Math.round(54 + s * (7 + u * 6)), y = Math.round(134 + u * u * 8 - u * 2); pset(x, y, k % 2 ? hex('#cfe4f4') : hex('#8ab4d8')); }   // los caños de la fuente
  for (let i = 0; i < 6; i++) if (Math.sin(t * 4 + i * 2) > 0.6) pset(40 + i * 5, 141, hex('#e4f0f8'));
  meta.poleas.forEach(([x, y], k) => { const sw = Math.round(Math.sin(t * 1.3 + k) * 1.2); linea(x, y, x + sw, y + 9, E_R.mad[4]); rect(x + sw - 1, y + 10, x + sw + 1, y + 11, E_R.mad[3]); });
  { const u = (t * 0.06) % 1, x = Math.round(118 + u * 76); e_figura(R, x, 148, t, { anda: true, ropa: hex('#4a5a7a'), carga: hex('#c83a2a') }); }   // la vendedora que trae un cesto
  e_figura(R, 151, 149, t, { ropa: hex('#7a4a2a'), dir: -1, brazo: Math.sin(t * 2) > 0, gorro: hex('#3a2a1a') });
  e_figura(R, 184, 147, t, { ropa: hex('#5a6a3a'), cofia: true, falda: true, dir: -1, alto: 9, brazo: Math.sin(t * 1.4 + 1) > 0.3 });
  e_palomas(R, t, 4, 150, 250, 158, 1);
  { const gx = 126, gy = 99, cola = Math.round(Math.sin(t * 2.2) * 1.5); rect(gx, gy - 2, gx + 3, gy, hex('#3a3038')); rect(gx + 3, gy - 4, gx + 4, gy - 2, hex('#3a3038')); pset(gx + 3, gy - 5, hex('#3a3038')); pset(gx + 4, gy - 3, hex('#e8c040')); pset(gx - 1, gy - 1 + cola, hex('#3a3038')); pset(gx - 2, gy - 2 + cola, hex('#3a3038')); }   // un gato en el alero
}

// el puesto de delante (esquina izquierda) y el tonel con la escoba (esquina derecha)
function e_puestoDelante(R, t) {
  const { rect, pset } = R, M = E_R.mad;
  rect(4, 122, 6, 180, M[1]); rect(5, 122, 5, 180, M[3]); rect(28, 128, 30, 180, M[1]);
  for (let x = -2; x <= 36; x++) { const ond = Math.round(Math.sin(t * 3 + x * 0.3) * 0.8); for (let y = 114 + Math.round(x * 0.2); y <= 122 + Math.round(x * 0.2) + ((x % 4 < 2) ? 1 : 0) + ond; y++) pset(x, y, ((x + 40) >> 2) % 2 ? hex('#b83a2e') : hex('#ece0c4')); pset(x, 113 + Math.round(x * 0.2), hex('#7a2a22')); }
  rect(0, 150, 34, 153, M[4]); rect(0, 154, 34, 157, M[2]); rect(0, 150, 34, 150, M[5]);
  for (let k = 0; k < 3; k++) { const cx = 6 + k * 11; for (let j = 0; j < 7; j++) for (let i = -5; i <= 5; i++) if (Math.abs(i) <= 5 - (j > 4 ? j - 4 : 0)) pset(cx + i, 157 + j, (i + j) % 2 ? M[3] : M[4]);
    for (let i = -4; i <= 4; i += 2) { R.disco(cx + i, 149, 1.6, k === 1 ? hex('#5a9a3a') : hex('#c83a2a')); pset(cx + i - 1, 148, k === 1 ? hex('#9aca6a') : hex('#f07a5a')); } }
  rect(0, 164, 34, 180, M[1]); for (let y = 166; y < 180; y += 4) rect(0, y, 34, y, M[0]);
  // el tonel y la escoba
  for (let y = 152; y <= 178; y++) { const bul = Math.round(Math.sin((y - 152) / 26 * Math.PI) * 3); for (let x = 296 - bul; x <= 318 + bul; x++) { const u = (x - 296 + bul) / (22 + 2 * bul), aro = y === 156 || y === 157 || y === 173 || y === 174; pset(x, y, aro ? (u < 0.3 ? E_R.hierro[3] : E_R.hierro[1]) : e_tono(M, 4.2 - u * 3 + ((x - 290) % 5 === 0 ? -0.8 : 0), x, y)); } }
  rect(294, 152, 320, 153, M[5]); rect(290, 179, 320, 179, E_R.adoq[0]);
  R.linea(288, 178, 300, 128, M[3]); R.linea(289, 178, 301, 128, M[2]); for (let i = 0; i < 8; i++) R.linea(286 + i, 179, 288 + Math.round(i * 0.4), 168, hex('#c8a858'));
}

function e_azotea(R, t, o = {}) {
  const cielo = e_fijo(R, 'alba-g2', () => e_cieloFondo(R, E_R.alba, 160, [62, 70, 86]));
  const capa = e_fijo(R, 'azotea', () => e_azoteaFija(R), true), meta = E_META.get('azotea');
  R.copiar(cielo);
  const b = o.batalla ?? 0, a = o.halo ?? 0;
  e_nubes(R, t, { y0: 22, y1: 118, abajo: true, c: E_R.nubeA, c2: E_R.nubeA2, cirro: E_R.cirro, n: 6, sem: 4 });
  if (a > 0) e_velo(R, t, a, 22, 120);
  e_halo(R, t, 62, 70, 40, a);
  e_sol(R, 62, 70, 6, 'alba');
  e_batalla(R, t, b, [84, 18, 270, 112], 1.25);
  e_capa(R, capa);
  e_aves(R, t, 7, 226, 46, 44, 20, hex('#221c2a'), 7);
  // la campana del campanario, que se balancea; el reloj de un brazo; las velas; el humo
  { const ang = Math.sin(t * 2.4) * 0.5, cx = 227, cy = 53; for (let j = 0; j < 8; j++) for (let i = -4; i <= 4; i++) { const w = 1.5 + j * 0.4; if (Math.abs(i) > w) continue; const x = Math.round(cx + i * Math.cos(ang) - j * Math.sin(ang)), y = Math.round(cy + j * Math.cos(ang) + i * Math.sin(ang) * 0.4); R.pset(x, y, i < -w + 1 ? E_R.oro[3] : i > w - 1 ? E_R.oro[0] : E_R.oro[1 + (i < 0 ? 1 : 0)]); } }
  { const a2 = t * 0.05 - 1.4; R.linea(227, 100, Math.round(227 + Math.cos(a2) * 7), Math.round(100 + Math.sin(a2) * 7), E_R.oro[3]); }
  e_velas(R, t, meta.ventanas);
  meta.chimeneas.forEach(([x, y], k) => { for (let s = 0; s < 10; s++) { const u = ((t * 0.8 + s / 10 + k * 0.37) % 1), yy = Math.round(y - u * 30), xx = Math.round(x + u * 12 + Math.sin(u * 7 + t + k) * 2), r = 1 + u * 3.4; if (!e_calma(xx, yy)) e_disco(R, xx, yy, r, u < 0.5 ? E_R.hum[3] : E_R.hum[2]); } });
  e_palomas(R, t, 2, 30, 90, 133, 5);
  { const x = Math.round(268 + Math.sin(t * 0.9) * 2), y = 160; R.rect(x - 3, y - 6, x + 3, y - 3, hex('#e8e4dc')); R.rect(x - 3, y - 6, x + 3, y - 6, hex('#ffffff')); R.linea(240, 150, 300, 150, E_R.mad[2]); for (const px of [252, 262]) { const sw = Math.round(Math.sin(t * 1.6 + px) * 1); R.rect(px + sw - 2, 151, px + sw + 2, 157, px === 252 ? hex('#c8b8a0') : hex('#8aa0b8')); R.pset(px + sw, 150, E_R.mad[0]); } }   // la ropa tendida
  return { suelo: 172, libre: [30, 300], sol: [62, 70], halo: 40, parhelios: [[20, 70], [104, 70]], cielo: [84, 18, 270, 112], torre: [196, 258], campana: [227, 56], reloj: [227, 100], barandilla: 150 };
}

// lo fijo de la azotea: el horizonte de tejados con bruma, los tejados cercanos con buhardillas, la torre de San
// Sebaldo, la barandilla y el suelo de tablas con macetas y una tina
function e_azoteaFija(R) {
  const { pset, rect, linea, poligono } = R, meta = { ventanas: [], chimeneas: [], poleas: [] }, L = E_R.lejos;
  // el horizonte lejano: siluetas de tejados y torres con bruma, en dos tonos
  for (let x = 0; x < 320; x++) { const k = Math.floor(x / 9), top = 112 + Math.round(h(k, 1, 51) * 8) + (x % 9 < 4 ? (x % 9) : 8 - (x % 9)) * -1; for (let y = top; y < 140; y++) pset(x, y, e_tono(L, 2.6 - (y - top) * 0.04 + (x % 9 === 0 ? -0.6 : 0) + ((y + x) % 7 === 0 ? -0.4 : 0), x, y)); }
  for (const [tx, ty] of [[24, 98], [150, 102]]) { rect(tx, ty, tx + 5, 118, L[2]); rect(tx + 4, ty, tx + 5, 118, L[1]); poligono([[tx - 1, ty], [tx + 3, ty - 10], [tx + 7, ty]], L[1]); }
  rect(102, 104, 132, 118, L[1]); poligono([[100, 104], [108, 96], [126, 96], [134, 104]], L[1]);   // el castillo lejos
  // los tejados de en medio y los de cerca (tejas más grandes), con buhardillas, chimeneas y un hastial
  const faldon = (x0, x1, yT, yB, sem, luz, g = 1) => { poligono([[x0, yB], [x0 + 6, yT], [x1 - 6, yT], [x1, yB]], (x, y) => e_tono(E_R.teja, e_tejaV(Math.floor(x / g), Math.floor((y - yT) / g) + yT, yT, sem) + luz - (x - x0) / (x1 - x0) * 1.2 + 0.4 - (y - yT) / (yB - yT) * 0.5, x, y)); linea(x0 + 6, yT, x1 - 6, yT, E_R.teja[5]); linea(x0, yB, x0 + 6, yT, E_R.teja[4]); rect(x0, yB, x1, yB + 1, E_R.mad[0]); };
  faldon(-8, 110, 122, 140, 11, 0); faldon(96, 200, 118, 138, 12, -0.3);
  for (const bx of [22, 56, 84]) e_buhardilla(R, bx, 134, E_R.yC, bx);
  for (const bx of [128, 168]) e_buhardilla(R, bx, 132, E_R.yO, bx);
  e_chimenea(R, 66, 124, 8); meta.chimeneas.push([68, 114]); e_chimenea(R, 150, 120, 8); meta.chimeneas.push([152, 110]);
  faldon(-12, 92, 136, 158, 13, 0.3, 1.5); faldon(150, 214, 138, 158, 15, -0.2, 1.5);
  e_casa(R, { x0: 92, x1: 150, base: 158, alto: 16, yeso: E_R.yR, hastial: 30, bajo: 0, pisos: 1, sem: 23 }, meta);   // un hastial que asoma entre los dos
  for (const bx of [30, 64]) { e_buhardilla(R, bx, 152, E_R.yB, bx + 3); }
  e_chimenea(R, 186, 140, 9); meta.chimeneas.push([188, 129]);
  // la torre de San Sebaldo: el fuste de sillares con contrafuertes, tracería ciega y el reloj; la galería; el
  // campanario octogonal con sus ventanales; la aguja de pizarra con crestería, lucernas, la bola y la veleta
  const A = E_R.are, sill = (x, y, x0, w, luz = 0) => { const fila = Math.floor(y / 6), junta = y % 6 === 0 || (x + (fila & 1) * 7) % 14 === 0, u = (x - x0) / w; return junta ? A[1] : e_tono(A, 3.6 - u * 2.2 + luz + (h(Math.floor((x + (fila & 1) * 7) / 14), fila, 52) - 0.5) * 0.7, x, y); };
  for (let y = 76; y < 160; y++) for (let x = 200; x <= 254; x++) pset(x, y, sill(x, y, 200, 54));
  for (const [bx, luz] of [[194, 0.9], [252, -1.2]]) for (let y = 70; y < 160; y++) { const sal = y < 90 ? 0 : y < 120 ? 1 : 2; for (let x = bx - sal; x <= bx + 6 + sal; x++) pset(x, y, x === bx - sal ? A[1] : sill(x, y, bx - sal, 8 + 2 * sal, luz)); if (y === 90 || y === 120) rect(bx - sal - 1, y, bx + 7 + sal, y, A[5]); }
  for (const ax of [204, 232]) { for (let y = 120; y < 156; y++) for (let x = ax; x <= ax + 18; x++) { if (y < 129 && Math.hypot(x - ax - 9, y - 129) > 9.4) continue; const borde = x === ax || x === ax + 18 || (y < 129 && Math.hypot(x - ax - 9, y - 129) > 8.4); pset(x, y, borde ? A[1] : (x - ax) % 6 === 3 || y === 140 ? A[2] : E_R.vid[0 + ((x + y) % 7 === 0 ? 1 : 0)]); } R.disco(ax + 9, 127, 2, A[2]); }
  R.disco(227, 100, 11, A[1]); R.disco(227, 100, 10, E_R.oro[1]); R.disco(227, 100, 9, hex('#22327a')); for (let k = 0; k < 12; k++) { const a = k * 0.5236; pset(Math.round(227 + Math.cos(a) * 7.5), Math.round(100 + Math.sin(a) * 7.5), E_R.oro[3]); if (k % 3 === 0) pset(Math.round(227 + Math.cos(a) * 6.5), Math.round(100 + Math.sin(a) * 6.5), E_R.oro[2]); } R.disco(227, 100, 1, E_R.oro[3]);
  for (let x = 196; x <= 258; x++) { pset(x, 74, A[5]); pset(x, 75, A[4]); pset(x, 76, A[1]); if (x % 4 === 0) { pset(x, 72, A[4]); pset(x, 73, A[3]); } else pset(x, 73, A[1]); } rect(196, 71, 258, 71, A[4]);   // la galería
  for (const px of [196, 216, 238, 256]) { rect(px - 1, 62, px + 1, 71, A[4]); rect(px + 1, 62, px + 1, 71, A[2]); pset(px, 61, A[5]); pset(px, 60, A[5]); pset(px, 59, E_R.oro[2]); }   // pináculos
  for (let y = 44; y < 72; y++) for (let x = 208; x <= 246; x++) { const cara = x < 216 ? 0.9 : x > 238 ? -1.4 : 0; pset(x, y, x === 216 || x === 238 ? A[1] : sill(x, y, 208, 38, cara)); }   // el campanario: tres caras del octógono
  for (const [ax, w, cara] of [[220, 14, 0], [210, 4, 1], [241, 3, -1]]) for (let y = 48; y < 69; y++) for (let x = ax; x <= ax + w; x++) { if (y < 54 && Math.hypot(x - ax - w / 2, y - 54) > w / 2 + 0.6) continue; pset(x, y, (y - 50) % 3 === 0 && cara === 0 && y > 58 ? E_R.mad[2] : E_K); }
  for (let y = 44; y >= 6; y--) { const u = (44 - y) / 38, hw = Math.round(19 * (1 - u)); for (let x = 227 - hw; x <= 227 + hw; x++) { const f = (x - 227 + hw) / Math.max(1, 2 * hw), cara = f < 0.3 ? 1 : f > 0.7 ? -1.2 : 0, esc = ((x + (y & 1) * 2) % 4 === 0) || y % 3 === 0;
      pset(x, y, (Math.abs(f - 0.3) < 0.03 || Math.abs(f - 0.7) < 0.03) ? E_R.pizarra[0] : e_tono(E_R.pizarra, 2.8 + cara + (esc ? -0.7 : 0), x, y)); }
    if (y % 5 === 0 && hw > 1) { pset(227 - hw - 1, y, hex('#6a9a82')); pset(227 + hw + 1, y, hex('#2e5a4a')); } }   // la aguja con su crestería
  for (const [lx, ly] of [[218, 32], [232, 24], [225, 16]]) { rect(lx, ly, lx + 3, ly + 3, E_R.pizarra[3]); pset(lx + 1, ly + 1, E_K); pset(lx + 2, ly + 1, E_K); poligono([[lx - 1, ly], [lx + 2, ly - 3], [lx + 5, ly]], E_R.pizarra[4]); }   // lucernas
  R.disco(227, 5, 2, E_R.oro[2]); pset(226, 4, E_R.oro[3]); linea(227, 3, 227, 0, E_R.oro[1]); rect(228, 1, 232, 2, E_R.oro[2]); pset(233, 1, E_R.oro[3]);   // la bola y la veleta
  // la azotea: la barandilla de balaustres (detrás de los personajes) y el suelo de tablas
  rect(0, 160, 320, 161, E_R.mad[0]);
  for (let x = 0; x < 320; x++) { pset(x, 150, E_R.mad[4]); pset(x, 151, E_R.mad[3]); pset(x, 152, E_R.mad[1]); }
  for (let x = 2; x < 320; x += 7) { for (let y = 153; y < 162; y++) { const w2 = y < 155 || y > 159 ? 1 : 2; for (let i = -w2; i <= w2; i++) pset(x + i, y, i < 0 ? E_R.mad[4] : i > 0 ? E_R.mad[1] : E_R.mad[3]); } }
  for (let y = 162; y < 180; y++) for (let x = 0; x < 320; x++) { const tab = Math.floor((x + (y - 162) * 0.0) / 1), junta = (y - 162) % 5 === 4, clavo = (y - 162) % 5 === 2 && (x + Math.floor((y - 162) / 5) * 13) % 40 === 0; pset(x, y, junta ? E_R.tabla[0] : clavo ? E_R.hierro[3] : e_tono(E_R.tabla, 3.2 + (h(Math.floor((x + Math.floor((y - 162) / 5) * 17) / 30), Math.floor((y - 162) / 5), 53) - 0.5) * 1.2 + (h(x >> 1, y, 54) < 0.12 ? -0.6 : 0) - (y - 162) / 40 + (x - 160) / 400, x, y)); void tab; }
  // macetas con romero y una tina
  for (const mx of [40, 58]) { for (let y = 164; y < 172; y++) for (let x = mx - 4 + Math.round((y - 164) * 0.25); x <= mx + 4 - Math.round((y - 164) * 0.25); x++) pset(x, y, e_tono(er('#5a2a1e', '#8a4430', '#b4643e', '#d48a5a'), 2.8 - (x - mx + 4) / 8 * 2, x, y));
    for (let k = 0; k < 9; k++) linea(mx - 3 + k * 0.8, 164, mx - 5 + k * 1.3, 155 + Math.round(h(k, mx, 55) * 3), k % 2 ? hex('#4a6a4a') : hex('#6a8a5a')); }
  for (let y = 162; y < 174; y++) for (let x = 284; x <= 306; x++) pset(x, y, (x - 284) % 5 === 0 ? E_R.mad[1] : e_tono(E_R.mad, 4.4 - (x - 284) / 22 * 2.4, x, y));
  rect(283, 162, 307, 163, E_R.hierro[3]); rect(283, 170, 307, 170, E_R.hierro[2]); rect(285, 161, 305, 161, hex('#6a8aa0'));
  return meta;
}

// la chimenea de delante, a la izquierda de la azotea, con su humo y una paloma
function e_chimeneaDelante(R, t) {
  const { rect, pset } = R, A = E_R.are;
  for (let y = 108; y < 180; y++) for (let x = 0; x <= 24; x++) { const fila = Math.floor(y / 4), junta = y % 4 === 3 || (x + (fila & 1) * 4) % 8 === 0; pset(x, y, junta ? A[1] : e_tono(A, 3.6 - x / 24 * 2 + (h(Math.floor((x + (fila & 1) * 4) / 8), fila, 56) - 0.5), x, y)); }
  rect(0, 102, 27, 107, A[1]); rect(0, 102, 27, 102, A[4]); rect(4, 100, 20, 101, E_K);
  for (let s = 0; s < 12; s++) { const u = ((t * 0.7 + s / 12) % 1), yy = Math.round(98 - u * 60), xx = Math.round(12 + u * 22 + Math.sin(u * 6 + t) * 3), r = 2 + u * 6; if (!e_calma(xx, yy)) e_disco(R, xx, yy, r, u < 0.4 ? E_R.hum[3] : E_R.hum[2]); }
  const pica = Math.floor(t * 2.3) % 5 === 0; rect(16, 97, 21, 100, hex('#7a7c8c')); pset(18, 97, hex('#a0a2b2')); pset(22, pica ? 99 : 96, hex('#5a5c6c')); pset(23, pica ? 100 : 96, hex('#e8a040')); pset(22, 97, hex('#5e8a6e')); pset(15, 98, hex('#4a4c5c')); pset(18, 101, hex('#c86a5a'));
}

function e_taller(R, t, o = {}) {
  R.copiar(e_fijo(R, 'taller', () => e_tallerFijo(R)));
  const hoja = o.hoja ?? 0, tira = o.tira ?? 0, cx = 70, suelo = 160;
  // la calle por la ventana: la gente que pasa y una paloma (recortadas al hueco)
  R.recorte([197, 47, 251, 101]);
  { const u = (t * 0.07) % 1, x = Math.round(186 + u * 80); e_figura(R, x, 98, t, { anda: true, ropa: hex('#5a3a5a'), cofia: true, falda: true }); }
  { const u = (t * 0.05 + 0.5) % 1, x = Math.round(262 - u * 80); e_figura(R, x, 99, t, { anda: true, dir: -1, ropa: hex('#3a4a6a'), carga: hex('#e0c890') }); }
  { const px = Math.round(205 + ((t * 9) % 60)), py = 58 + Math.round(Math.sin(t * 3) * 2); if (px < 250) { R.pset(px, py, hex('#3a3440')); R.pset(px - 1, py - (Math.floor(t * 8) % 2), hex('#3a3440')); R.pset(px + 1, py - (Math.floor(t * 8) % 2), hex('#3a3440')); } }
  R.recorte(null);
  // el haz de la ventana con motas que flotan
  for (let k = 0; k < 16; k++) { const u = (t * 0.03 + h(k, 1, 57)) % 1, x = Math.round(196 + h(k, 2, 57) * 50 - u * 40 + Math.sin(t * 0.7 + k) * 3), y = Math.round(104 + u * 50); if ((x + t * 3 + k) % 3 < 2) R.pset(x, y, hex('#fff0c8')); }
  // la prensa: el husillo que gira, la platina que baja y la barra de hierro con su mango (lo que se mueve)
  const ang = -tira * 1.3, baja = tira > 0.6 ? 2 : 0;
  for (let y = suelo - 54; y < suelo - 38 + baja; y++) for (let x = cx - 3; x <= cx + 3; x++) R.pset(x, y, ((y + x - cx + Math.round(ang * 8)) % 3 + 3) % 3 === 0 ? E_R.hierro[1] : x === cx - 3 ? E_R.hierro[5] : x === cx + 3 ? E_R.hierro[2] : E_R.hierro[4]);
  for (let y = suelo - 38 + baja; y <= suelo - 34 + baja; y++) for (let x = cx - 15; x <= cx + 15; x++) R.pset(x, y, y === suelo - 38 + baja ? E_R.mad[5] : y === suelo - 34 + baja ? E_R.mad[0] : e_tono(E_R.mad, 3.6 - (x - cx + 15) / 30 * 1.6, x, y));
  R.rect(cx - 15, suelo - 33 + baja, cx + 15, suelo - 33 + baja, E_R.hierro[2]);
  { const L = 24 * Math.cos(ang) + 3, by = suelo - 46 + Math.round(Math.sin(ang) * 4), ex = Math.round(cx + 3 + L);
    R.linea(cx + 3, suelo - 46, ex, by, E_R.hierro[3]); R.linea(cx + 3, suelo - 45, ex, by + 1, E_R.hierro[1]); R.linea(ex, by, ex + 3, by + 6, E_R.hierro[2]);
    R.rect(ex + 2, by + 6, ex + 5, by + 12, E_R.mad[4]); R.rect(ex + 2, by + 6, ex + 2, by + 12, E_R.mad[5]); R.rect(ex + 5, by + 6, ex + 5, by + 12, E_R.mad[2]); }
  // el carro con la forma entintada sale de debajo de la platina; el tímpano se levanta con el pliego y el grabado
  const u1 = Math.min(1, hoja / 0.4), u2 = Math.max(0, Math.min(1, (hoja - 0.4) / 0.3)), u3 = Math.max(0, Math.min(1, (hoja - 0.7) / 0.3)), xc = Math.round(cx - u1 * 34);
  for (let y = suelo - 26; y <= suelo - 21; y++) for (let x = xc - 16; x <= xc + 16; x++) R.pset(x, y, y === suelo - 26 ? E_R.mad[5] : x === xc - 16 || x === xc + 16 ? E_R.mad[1] : e_tono(E_R.mad, 3.2 - (y - suelo + 26) * 0.3, x, y));
  for (let x = xc - 12; x <= xc + 12; x++) R.pset(x, suelo - 27, (x + Math.floor(t)) % 5 === 0 ? hex('#4a4a56') : hex('#141218'));
  if (u2 > 0) e_timpano(R, xc - 15, suelo - 27, 30, Math.round(4 + u2 * 26), Math.round(u2 * 9), u3);
  else { R.rect(xc - 15, suelo - 28, xc + 15, suelo - 28, E_R.hierro[1]); R.rect(xc - 14, suelo - 29, xc + 14, suelo - 29, hex('#e8dcc0')); }
  // el farol del techo (titila) y las hojas que se mecen en las cuerdas
  { const f = Math.sin(t * 9) * Math.sin(t * 3.7); R.rect(247, 30, 251, 33, f > 0.3 ? hex('#fff0a0') : hex('#ffc860')); R.pset(249, 31, hex('#ffffff')); R.halo(249, 32, 10, [hex('#d8c08a'), hex('#ecd6a2')], 0.55 + 0.1 * f); }
  for (const [x, y, k] of [[14, 32, 0], [36, 32, 1], [110, 32, 3], [132, 32, 4], [154, 32, 5], [176, 32, 2], [122, 50, 7], [146, 50, 8], [170, 50, 6]]) { const sw = Math.round(Math.sin(t * 1.3 + k * 1.7) * 1.2); c_hoja1561(R, x + sw, y + 12, t, { escala: 0.85, ciudad: k % 3 === 2 ? 'basilea' : undefined, colgada: true }); R.pset(x + sw - 5, y, E_R.mad[4]); R.pset(x + sw + 5, y, E_R.mad[4]); }
  { const cola = Math.round(Math.sin(t * 1.9) * 2); R.pset(186 + cola, 61, hex('#2e2a30')); R.pset(186 + Math.round(cola / 2), 60, hex('#2e2a30')); R.pset(187, 59, hex('#2e2a30')); }   // la cola del gato
  if (Math.floor(t * 0.5) % 4 !== 1) { R.pset(181, 50, hex('#e8c040')); R.pset(183, 50, hex('#e8c040')); }   // parpadea
  return { suelo, libre: [26, 300], prensa: [cx, suelo - 36], barra: [cx + 30, suelo - 38], hoja: [xc - 4, suelo - 27 - Math.round(2 + u2 * 13)], carro: [xc, suelo - 24], ventana: [196, 46, 252, 102], mesa: [196, 262, 142], puerta: [270, 117, 296, 150] };
}

// e_timpano: el tímpano de la prensa levantado, visto de frente al abrirse: un bastidor de hierro con pergamino (desde
// la bisagra xh, yh hacia arriba, ancho w, alto ht, inclinado «tumba» px hacia la izquierda) y el pliego con el grabado
// que aparece hasta «revela»
function e_timpano(R, xh, yh, w, ht, tumba, revela) {
  for (let j = 0; j <= ht; j++) { const off = -Math.round(tumba * j / Math.max(1, ht)), y = yh - j;
    for (let i = 0; i <= w; i++) { const X = xh + i + off, borde = i === 0 || i === w || j === 0 || j === ht; let c;
      if (borde) c = j === ht ? E_R.hierro[3] : E_R.hierro[1];
      else if (i < 3 || i > w - 3 || j < 3 || j > ht - 3) c = hex('#d8ccae');
      else { const u = (i - 3) / (w - 6), v = 1 - (j - 3) / Math.max(1, ht - 6); c = E_R.pap[3];
        if (ht > 14 && v < 0.7) { const g = v / 0.7 <= revela ? e_grabado(u, v / 0.7, 'nuremberg', w - 6, (ht - 6) * 0.7) : null; if (g !== null) c = g; }
        else if (ht > 14 && (j % 2 === 0) && h(i >> 2, j, 511) > 0.25) c = hex('#6a5e58'); }
      R.pset(X, y, c); } }
}

// lo fijo del taller: techo de vigas, paredes de entramado con estampas clavadas, suelo de tablas, la prensa (sin lo que
// se mueve), las estanterías, la caja de tipos, la ventana con la calle, la mesa de entintar, la puerta y el farol
function e_tallerFijo(R) {
  const { pset, rect, linea, poligono } = R, Y = E_R.yI, M = E_R.mad, cx = 70, suelo = 160;
  for (let y = 0; y < 150; y++) for (let x = 0; x < 320; x++) pset(x, y, e_tono(Y, 2.4 + (h(x, y, 58) - 0.5) * 0.5 + (h(x >> 3, y >> 2, 59) - 0.5) * 0.5 - (y < 30 ? (30 - y) / 30 * 0.9 : 0) + (y > 136 ? -0.6 : 0) + (x > 186 && x < 262 && y > 100 ? 0.4 : 0) + (h(x >> 2, y >> 3, 60) < 0.05 ? -0.8 : 0), x, y));
  for (let x = 0; x < 320; x++) for (let y = 130; y < 150; y++) if (h(x >> 1, y >> 2, 99) < 0.12 + (y - 130) / 60) pset(x, y, Y[1]);   // el zócalo gastado y sucio
  // el entramado de la pared: postes, travesaño y cruces
  for (const px of [0, 112, 188, 262, 316]) { rect(px, 16, px + 3, 150, M[1]); rect(px, 16, px, 150, M[3]); }
  rect(0, 108, 320, 110, M[1]); rect(0, 108, 320, 108, M[3]); rect(0, 111, 320, 111, Y[1]);
  linea(116, 108, 186, 20, M[1]); linea(117, 108, 187, 20, M[2]); linea(266, 108, 314, 20, M[1]); linea(267, 108, 315, 20, M[2]);
  // el techo: la viga maestra y las cabezas de las viguetas (en calma bajo el año)
  rect(0, 0, 320, 11, M[2]); for (let x = 0; x < 320; x += 16) { rect(x, 0, x + 9, 11, M[1]); rect(x, 10, x + 9, 11, M[0]); } rect(0, 12, 320, 16, M[2]); rect(0, 12, 320, 12, M[3]); rect(0, 17, 320, 17, Y[0]);
  // las cuerdas de tender
  linea(4, 32, 186, 32, M[0]); linea(110, 50, 184, 50, M[0]);
  // estampas viejas clavadas en la pared (un cometa, una ballena, un árbol), sin letras
  const estampa = (x0, y0, w, al, tipo) => { rect(x0 + 1, y0 + 1, x0 + w + 1, y0 + al + 1, Y[0]); for (let y = y0; y <= y0 + al; y++) for (let x = x0; x <= x0 + w; x++) pset(x, y, e_tono(E_R.pap, 3 + (h(x, y, 98) - 0.5) * 0.6 - (y < y0 + 2 ? 0.6 : 0), x, y));
    rect(x0 + 2, y0 + 2, x0 + w - 2, y0 + 2, E_G.k); rect(x0 + 2, y0 + al - 6, x0 + w - 2, y0 + al - 6, E_G.k); rect(x0 + 2, y0 + 2, x0 + 2, y0 + al - 6, E_G.k); rect(x0 + w - 2, y0 + 2, x0 + w - 2, y0 + al - 6, E_G.k);
    for (let y = y0 + al - 4; y < y0 + al - 1; y += 2) for (let x = x0 + 3; x < x0 + w - 3; x++) if ((x + y) % 5 !== 0) pset(x, y, hex('#6a5e58'));
    const mx = x0 + (w >> 1), my = y0 + ((al - 6) >> 1) + 1;
    if (tipo === 0) { R.disco(mx + 5, my - 2, 2, E_G.sol); pset(mx + 5, my - 2, hex('#fff0c0')); for (let i = 1; i < 10; i++) { pset(mx + 5 - i, my - 2 + Math.round(i * 0.4), i < 5 ? E_G.solR : E_G.k); if (i % 2) pset(mx + 5 - i, my - 1 + Math.round(i * 0.4), E_G.k); } }
    else if (tipo === 1) { R.disco(mx, my + 1, 4, E_G.n); rect(mx - 7, my, mx - 3, my + 1, E_G.n); pset(mx - 8, my - 1, E_G.n); pset(mx - 8, my + 2, E_G.n); pset(mx + 2, my - 1, hex('#ffffff')); linea(mx + 1, my - 4, mx, my - 7, hex('#7aa0d0')); linea(mx + 1, my - 4, mx + 3, my - 7, hex('#7aa0d0')); for (let x = x0 + 3; x < x0 + w - 2; x++) pset(x, my + 5, (x % 3) ? E_G.a : E_G.k); }
    else { rect(mx, my, mx, my + 5, E_R.mad[2]); R.disco(mx, my - 1, 4, hex('#4a7a3a')); R.disco(mx - 1, my - 2, 2, hex('#7aaa5a')); for (let x = x0 + 3; x < x0 + w - 2; x++) pset(x, my + 5, E_G.k); }
    pset(mx, y0 + 1, E_R.hierro[1]); };
  estampa(4, 56, 24, 26, 0); estampa(52, 62, 18, 22, 2); estampa(74, 58, 18, 26, 1); estampa(204, 20, 22, 18, 1);
  // la balda de la izquierda con resmas de papel, el bote de cola y el reloj de arena
  rect(2, 88, 46, 90, M[4]); rect(2, 91, 46, 91, M[1]); linea(6, 92, 12, 98, M[1]); linea(40, 92, 34, 98, M[1]);
  for (let k = 0; k < 4; k++) rect(4, 86 - k * 2, 22, 87 - k * 2, k % 2 ? hex('#d8cca8') : hex('#f0e6c8')); rect(4, 80, 22, 80, hex('#8a6a46'));
  rect(26, 81, 31, 87, hex('#6a4a2e')); rect(27, 79, 30, 80, hex('#d8c8a0')); rect(35, 78, 40, 79, M[3]); rect(35, 86, 40, 87, M[3]); linea(36, 80, 39, 85, hex('#e8d8a8')); linea(39, 80, 36, 85, hex('#e8d8a8')); pset(37, 84, hex('#d8b860')); pset(38, 85, hex('#d8b860'));
  // el suelo de tablas, en perspectiva
  for (let y = 150; y < 180; y++) for (let x = 0; x < 320; x++) { const k = (x - 160) / (1 + (y - 150) * 0.03), tab = Math.floor((k + 400) / 14), fx = ((k + 400) % 14 + 14) % 14;
    pset(x, y, fx < 0.9 ? E_R.tabla[0] : e_tono(E_R.tabla, 2.8 + (h(tab, Math.floor(y / 12), 61) - 0.5) * 1 + (h(tab, y, 62) < 0.1 ? -0.5 : 0) + (y - 150) / 40 + (x > 150 && x < 250 && y > 152 ? 0.6 : 0), x, y)); }
  rect(0, 150, 320, 150, M[0]);
  for (let i = 0; i < 30; i++) { const x = Math.round(h(i, 1, 63) * 300) + 10, y = 154 + Math.round(h(i, 2, 63) * 24); pset(x, y, hex('#e8d8a8')); if (i % 3 === 0) { pset(x + 1, y, hex('#c8b888')); pset(x + 1, y - 1, hex('#e8d8a8')); } }   // virutas y recortes
  for (const [mx, my] of [[150, 166], [230, 172]]) for (let j = -2; j <= 2; j++) for (let i = -6; i <= 6; i++) if ((i / 6) ** 2 + (j / 2.2) ** 2 < 1 && e_u(mx + i, my + j) < 0.6) pset(mx + i, my + j, hex('#2a1e1a'));   // manchas de tinta
  // el haz de luz de la ventana en la pared y el suelo
  poligono([[196, 102], [252, 102], [236, 179], [150, 179]], (x, y) => { const c = R.pget(x, y); return e_u(x, y) < 0.35 ? u_mezcla(c, hex('#fff0c8'), 0.28) : c; });
  // la ventana abierta: la calle de enfrente (casas con sol), el derrame, la hoja abierta y el alféizar
  for (let y = 46; y <= 102; y++) for (let x = 196; x <= 252; x++) pset(x, y, y < 62 ? e_tono(E_R.alba, 7.2 + (y - 46) / 16, x, y) : e_tono(E_R.yO, 3.4 - (x - 196) / 56 + ((x - 196) % 14 === 0 || (y - 62) % 12 === 0 ? -2 : 0), x, y));
  for (const vx of [200, 214, 228, 242]) e_ventanita(R, vx, 66, 4, 6, { contra: vx % 28 ? hex('#3e5e3a') : null, flores: vx === 228 });
  poligono([[196, 62], [210, 50], [240, 50], [252, 60], [252, 62]], (x, y) => e_tono(E_R.teja, e_tejaV(x, y, 50, 3), x, y));
  for (let y = 88; y <= 102; y++) for (let x = 196; x <= 252; x++) pset(x, y, e_tono(E_R.adoq, 3 + (y - 88) / 8 + ((x + y * 2) % 6 === 0 ? -1 : 0), x, y));
  rect(192, 42, 256, 45, M[2]); rect(192, 42, 256, 42, M[4]); rect(192, 103, 256, 106, Y[4]); rect(192, 107, 256, 107, Y[1]); rect(192, 46, 195, 102, Y[3]); rect(253, 46, 256, 102, Y[1]);
  for (let y = 48; y <= 100; y++) for (let x = 168; x <= 192; x++) { const k = (x - 168) / 24, yy = y - (1 - k) * 4; if (yy < 46 || yy > 102) continue; pset(x, y, (x - 168) % 6 === 0 || (y % 6 === 0) ? M[1] : (Math.hypot((x - 168) % 6 - 3, y % 6 - 3) < 2 ? hex('#b8c8b8') : hex('#88a098'))); }   // la hoja de vidrios redondos, abierta
  rect(166, 46, 168, 102, M[2]);
  rect(228, 98, 236, 102, hex('#a85a3a')); rect(229, 94, 235, 97, hex('#4a7a3a')); pset(231, 93, hex('#d84a4a'));   // una maceta en el alféizar
  // la estantería con planchas, botes y el gato
  rect(122, 56, 184, 58, M[3]); rect(122, 59, 184, 59, M[0]); rect(122, 80, 184, 82, M[3]); rect(122, 83, 184, 83, M[0]); rect(122, 100, 184, 102, M[3]); rect(122, 103, 184, 103, M[0]); rect(122, 56, 123, 110, M[1]); rect(183, 56, 184, 110, M[1]);
  for (let k = 0; k < 6; k++) { const bx = 126 + k * 9; rect(bx, 70 - (k % 2) * 3, bx + 6, 79, e_tono(M, 3.6 + (k % 3) * 0.4, bx, 70)); rect(bx, 70 - (k % 2) * 3, bx + 6, 70 - (k % 2) * 3, M[5]); for (let j = 72; j < 79; j += 2) linea(bx + 1, j - (k % 2) * 3 + 2, bx + 5, j - (k % 2) * 3 + 1, M[2]); }
  for (let k = 0; k < 5; k++) { const bx = 128 + k * 11, c = [hex('#2a2a2e'), hex('#6a4a2a'), hex('#3a4a6a'), hex('#7a2a22'), hex('#2a2a2e')][k]; rect(bx, 84 + 6, bx + 5, 99, c); rect(bx + 1, 88, bx + 4, 89, hex('#d8c8a0')); pset(bx + 1, 91, u_mezcla(c, hex('#ffffff'), 0.4)); }
  for (let k = 0; k < 3; k++) { rect(128, 54 - k * 3, 150, 55 - k * 3, k % 2 ? hex('#d8cca8') : hex('#f0e6c8')); } rect(156, 48, 162, 55, hex('#5a6a3a')); rect(157, 46, 161, 47, hex('#d8c8a0'));
  rect(176, 50, 188, 55, hex('#2e2a30')); rect(180, 47, 184, 53, hex('#2e2a30')); pset(180, 46, hex('#2e2a30')); pset(184, 46, hex('#2e2a30')); rect(177, 50, 178, 52, hex('#3e3840'));   // el gato sentado arriba
  // la caja de tipos, inclinada sobre su caballete (casillas con bloques grises, sin letras)
  poligono([[124, 120], [182, 116], [184, 132], [122, 134]], M[3]);
  for (let y = 118; y < 133; y++) for (let x = 125; x < 182; x++) { const yy = y - (x - 124) * (-4 / 58); if (x % 5 === 0 || Math.round(yy) % 4 === 0) pset(x, y, M[1]); else if (h(x >> 1, y >> 1, 64) < 0.5) pset(x, y, E_R.hierro[3 + (x & 1)]); }
  linea(122, 134, 184, 132, M[0]); for (const lx of [128, 176]) { rect(lx, 134, lx + 2, suelo - 2, M[2]); rect(lx, 134, lx, suelo - 2, M[4]); }
  rect(126, 146, 182, 147, M[2]);
  // la mesa de entintar bajo la ventana: la losa de tinta, las balas de cuero y el bote
  rect(196, 142, 262, 145, M[4]); rect(196, 142, 262, 142, M[5]); rect(196, 146, 262, 147, M[1]); for (const lx of [198, 258]) rect(lx, 148, lx + 3, suelo - 2, M[2]);
  rect(204, 138, 230, 141, hex('#2a2a30')); rect(204, 138, 230, 138, hex('#5a5a68')); for (let x = 206; x < 228; x += 3) pset(x, 139, hex('#0a0a0e'));
  for (const bx of [236, 246]) { R.disco(bx, 136, 4, hex('#6a4a2e')); R.disco(bx - 1, 135, 2, hex('#8a6a46')); rect(bx - 1, 140, bx + 1, 141, M[2]); }
  rect(254, 134, 258, 141, hex('#5a6a3a')); rect(255, 132, 257, 133, hex('#d8c8a0'));
  // la puerta trasera entornada, con su luz
  rect(268, 114, 298, 150, M[1]); rect(270, 117, 296, 150, M[3]); for (let x = 272; x < 296; x += 4) linea(x, 117, x, 149, M[2]); rect(270, 117, 274, 150, hex('#f0d8a0')); rect(270, 117, 271, 150, hex('#fff0c8')); for (const yy of [122, 142]) rect(275, yy, 294, yy + 1, E_R.hierro[1]); pset(292, 133, E_R.oro[2]);
  rect(300, 96, 314, 98, M[4]); for (const [hx, c] of [[303, hex('#6a3a2a')], [310, hex('#3a3a4a')]]) { rect(hx - 2, 99, hx + 2, 112, c); pset(hx, 98, M[0]); }   // el delantal y el gorro colgados
  // el farol del techo
  linea(249, 17, 249, 28, M[0]); rect(245, 28, 253, 29, E_R.hierro[1]); rect(246, 30, 252, 34, E_R.hierro[2]); rect(246, 35, 252, 35, E_R.hierro[1]);
  // la prensa de husillo de roble: el banco, los dos montantes con sus puntales al techo, el cabezal tallado, el
  // invierno, la guía del husillo, las guías del carro con su pata y la manivela
  const roble = (x0, y0, x1, y1, vert) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const u = vert ? (x - x0) / Math.max(1, x1 - x0) : (y - y0) / Math.max(1, y1 - y0); pset(x, y, e_tono(M, 4.2 - u * 2.8 + (h(vert ? x : x >> 2, vert ? y >> 2 : y, 65) < 0.2 ? -0.7 : 0), x, y)); } rect(x0, y0, x1, y0, M[5]); };
  roble(cx - 25, 18, cx - 22, suelo - 60, true); roble(cx + 22, 18, cx + 25, suelo - 60, true);
  rect(cx - 27, 18, cx - 20, 21, M[2]); rect(cx + 20, 18, cx + 27, 21, M[2]);
  roble(cx - 34, suelo - 4, cx + 34, suelo, false); roble(cx - 27, suelo - 60, cx - 20, suelo - 4, true); roble(cx + 20, suelo - 60, cx + 27, suelo - 4, true);
  roble(cx - 31, suelo - 62, cx + 31, suelo - 52, false); rect(cx - 33, suelo - 63, cx + 33, suelo - 62, M[4]); rect(cx - 33, suelo - 64, cx + 33, suelo - 64, M[5]);
  for (let x = cx - 18; x <= cx + 18; x++) { const d = Math.round(2 * Math.cos((x - cx) / 18 * Math.PI / 2)); rect(x, suelo - 51, x, suelo - 51 + d, M[1]); }   // el perfil curvo bajo el cabezal
  roble(cx - 9, suelo - 47, cx + 9, suelo - 42, false); rect(cx - 20, suelo - 44, cx - 9, suelo - 43, M[2]); rect(cx + 9, suelo - 44, cx + 20, suelo - 43, M[2]);   // la guía y la balda
  roble(cx - 20, suelo - 18, cx + 20, suelo - 13, false);   // el invierno
  roble(cx - 56, suelo - 21, cx + 34, suelo - 19, false); roble(cx - 55, suelo - 19, cx - 51, suelo, true); rect(cx - 57, suelo - 1, cx - 49, suelo, M[1]);   // las guías del carro y su pata
  R.disco(cx + 32, suelo - 16, 4, M[1]); R.disco(cx + 32, suelo - 16, 3, M[3]); for (let k = 0; k < 4; k++) linea(cx + 32, suelo - 16, Math.round(cx + 32 + Math.cos(k * 1.57) * 3), Math.round(suelo - 16 + Math.sin(k * 1.57) * 3), M[1]); linea(cx + 32, suelo - 16, cx + 38, suelo - 22, E_R.hierro[2]); rect(cx + 37, suelo - 25, cx + 39, suelo - 22, M[4]);   // la manivela del carro
  for (let k = 0; k < 4; k++) rect(cx - 16, suelo - 8 - k * 2, cx + 16, suelo - 7 - k * 2, k % 2 ? hex('#d8cca8') : hex('#f0e6c8'));   // papel húmedo bajo la prensa
  // el cubo de mojar el papel y la pila de pliegos
  for (let y = 150; y < 160; y++) for (let x = 126; x <= 138; x++) pset(x, y, (x - 126) % 4 === 0 ? M[1] : e_tono(M, 4 - (x - 126) / 12 * 2, x, y)); rect(125, 150, 139, 150, E_R.hierro[3]); rect(127, 151, 137, 151, hex('#5a7a9a'));
  for (let k = 0; k < 6; k++) rect(150 - k % 2, 158 - k * 2, 170 + k % 2, 159 - k * 2, k % 2 ? hex('#d8cca8') : hex('#ece2c4'));
}

// las balas de papel (izquierda) y el banco con el cubo (derecha), delante en el taller
function e_tallerDelante(R, t) {
  const { rect, pset } = R, M = E_R.mad;
  for (let k = 0; k < 3; k++) { const y0 = 150 + k * 10; rect(0, y0, 26 - k * 2, y0 + 9, hex('#e6dcc0')); for (let y = y0 + 1; y < y0 + 9; y += 2) rect(0, y, 26 - k * 2, y, hex('#cfc4a4')); rect(0, y0 + 4, 26 - k * 2, y0 + 5, hex('#8a6a46')); rect(26 - k * 2, y0, 26 - k * 2, y0 + 9, hex('#b0a484')); }
  rect(292, 150, 320, 154, M[4]); rect(292, 150, 320, 150, M[5]); rect(294, 155, 297, 180, M[2]); rect(316, 155, 319, 180, M[1]);
  for (let y = 136; y < 150; y++) for (let x = 298; x <= 314; x++) pset(x, y, (x - 298) % 4 === 0 ? M[1] : e_tono(M, 4 - (x - 298) / 16 * 2, x, y)); rect(297, 136, 315, 137, E_R.hierro[3]);
  if (Math.sin(t * 1.5) > 0.7) pset(306, 138, hex('#e4f0f8'));
}

function e_mesaGlaser(R, t, o = {}) {
  R.copiar(e_fijo(R, 'mesaG', () => e_mesaFija(R)));
  const tallado = o.tallado ?? 1, tinta = o.tinta ?? 0, hoja = o.hoja ?? 1;
  // la plancha: el relieve de la batalla al revés, tallado hasta «tallado», entintado con «tinta»
  e_plancha(R, 18, 102, 72, 44, tallado, tinta, t);
  // la hoja en el atril: el grabado aparece de arriba abajo
  c_hoja1561(R, 158, 144, t, { escala: 3, revela: hoja });
  // la vela, las motas del haz, las hojas de la cuerda
  { const f = Math.sin(t * 11) * Math.sin(t * 4.3), fx = 110 + (f > 0.4 ? 1 : 0); R.rect(108, 112, 112, 121, hex('#ece2c8')); R.rect(108, 112, 108, 121, hex('#ffffff')); R.pset(fx, 108, hex('#ffffff')); R.rect(fx - 1, 109, fx + 1, 110, hex('#ffd070')); R.pset(fx, 107, hex('#ffb040')); R.pset(110, 111, E_K);
    R.halo(110, 109, 9, [hex('#c89a5a'), hex('#e8b870')], 0.5 + 0.1 * f); }
  for (let k = 0; k < 18; k++) { const u = (t * 0.035 + h(k, 1, 66)) % 1, x = Math.round(30 + h(k, 2, 66) * 70 + u * 40 + Math.sin(t * 0.8 + k) * 2), y = Math.round(40 + u * 80); if ((Math.floor(t * 2) + k) % 4) R.pset(x, y, hex('#fff4d0')); }
  for (const [x, k] of [[150, 0], [196, 1], [242, 2]]) { const sw = Math.round(Math.sin(t * 1.2 + k * 1.9) * 1.3); c_hoja1561(R, x + sw, 26 + 17, t, { escala: 1.2, ciudad: k === 1 ? 'basilea' : undefined, colgada: true }); R.pset(x + sw - 7, 26, E_R.mad[4]); R.pset(x + sw + 7, 26, E_R.mad[4]); }
  return { suelo: 174, libre: [232, 300], mesa: [0, 228, 124, 150], plancha: [18, 102, 90, 146], hoja: [158, 144, 60, 42], atril: [124, 82, 194, 148], vela: [110, 108], ventana: [20, 20, 92, 96], gubias: [104, 136] };
}

// lo fijo de la mesa de tallar: la pared con la ventana de vidrios redondos y el haz, el estante de gubias, la cuerda,
// el estante de botes, la mesa con vetas, manchas y virutas, el mazo y las gubias, las balas de tinta y el atril
function e_mesaFija(R) {
  const { pset, rect, linea, poligono } = R, Y = E_R.yI, M = E_R.mad;
  for (let y = 0; y < 150; y++) for (let x = 0; x < 320; x++) pset(x, y, e_tono(Y, 2.5 + (h(x, y, 67) - 0.5) * 0.5 + (h(x >> 3, y >> 2, 68) - 0.5) * 0.6 - (x > 200 ? (x - 200) / 160 : 0) + (h(x >> 2, y >> 3, 69) < 0.05 ? -0.8 : 0), x, y));
  rect(0, 0, 320, 9, M[2]); for (let x = 4; x < 320; x += 18) { rect(x, 0, x + 10, 9, M[1]); rect(x, 8, x + 10, 9, M[0]); } rect(0, 10, 320, 11, M[1]);
  for (const px of [104, 274]) { rect(px, 12, px + 3, 150, M[1]); rect(px, 12, px, 150, M[3]); } rect(0, 100, 320, 102, M[1]); rect(0, 100, 320, 100, M[3]);
  linea(108, 100, 160, 12, M[1]); linea(109, 100, 161, 12, M[2]);
  // la ventana de vidrios redondos (que brillan con la mañana) y su haz hacia la mesa
  rect(16, 16, 96, 100, M[1]); rect(18, 18, 94, 98, M[3]);
  for (let y = 20; y <= 96; y++) for (let x = 20; x <= 92; x++) { const cx = 20 + Math.floor((x - 20) / 8) * 8 + 4, cy = 20 + Math.floor((y - 20) / 8) * 8 + 4, d = Math.hypot(x - cx + 0.5, y - cy + 0.5);
    pset(x, y, d > 3.9 ? hex('#4a4038') : d < 1.2 ? hex('#fffbe8') : e_tono(er('#c8b890', '#e0d4a8', '#f4ecc8', '#fff8e0'), 3 - d * 0.6 + (x - 20) / 72 - (y - 20) / 90, x, y)); }
  rect(54, 18, 57, 98, M[2]); rect(18, 56, 94, 59, M[2]); rect(16, 100, 98, 104, Y[4]); rect(16, 105, 98, 105, Y[1]);
  poligono([[20, 100], [92, 100], [140, 150], [40, 150]], (x, y) => { const c = R.pget(x, y); return e_u(x, y) < 0.4 ? u_mezcla(c, hex('#fff4d0'), 0.25) : c; });
  // el estante de gubias: el listón con las herramientas colgadas
  rect(116, 58, 186, 61, M[4]); rect(116, 62, 186, 62, M[1]);
  for (let k = 0; k < 9; k++) { const gx = 120 + k * 8; rect(gx, 63, gx + 1, 70, k % 3 ? M[4] : hex('#a8784a')); rect(gx, 70, gx + 1, 76 - (k % 3), E_R.hierro[3]); pset(gx, 70, E_R.hierro[5]); pset(gx + 1, 76 - (k % 3), E_R.hierro[1]); }
  // el estante de botes, lejos de la esquina de Atom
  rect(196, 76, 268, 78, M[4]); rect(196, 79, 268, 79, M[1]);
  for (let k = 0; k < 6; k++) { const bx = 200 + k * 11, alto = 6 + (k % 3) * 2, c = [hex('#2a2a30'), hex('#6a4a2a'), hex('#3a5a7a'), hex('#8a3a2a'), hex('#4a5a3a'), hex('#2a2a30')][k]; rect(bx, 76 - alto, bx + 6, 75, c); rect(bx + 1, 75 - alto, bx + 5, 76 - alto, hex('#d8c8a0')); rect(bx, 76 - alto, bx, 75, u_mezcla(c, hex('#ffffff'), 0.3)); }
  linea(110, 26, 274, 26, M[0]);
  rect(234, 86, 308, 88, M[4]); rect(234, 89, 308, 89, M[1]); for (const px of [252, 277, 299]) rect(px, 90, px + 1, 92, M[1]);
  for (let y = 92; y <= 97; y++) for (let x = 236; x <= 262 - (y - 92); x++) pset(x, y, y === 97 ? ((x & 1) ? E_R.hierro[1] : E_R.hierro[3]) : e_tono(E_R.hierro, 4 - (y - 92) * 0.3, x, y));   // la sierra: la hoja con sus dientes y el mango
  rect(262, 91, 268, 98, M[4]); rect(264, 93, 266, 96, Y[2]); rect(262, 91, 268, 91, M[5]);
  const cuero = er('#4a2e1e', '#6a4428', '#8a5a34', '#a87444');   // el delantal de cuero: la cinta del cuello, el peto, las cintas y la falda con su bolsillo
  R.linea(274, 91, 276, 96, cuero[0]); R.linea(283, 91, 281, 96, cuero[0]); rect(275, 96, 282, 103, cuero[2]); rect(275, 96, 275, 103, cuero[3]);
  rect(269, 103, 288, 103, cuero[0]); for (let y = 104; y < 120; y++) { const w = 5 + Math.round((y - 104) * 0.2); rect(278 - w, y, 279 + w, y, e_tono(cuero, 2.6 - (y - 104) / 30 + (Math.abs(278 - w - 0) % 1), 278, y)); pset(278 - w, y, cuero[3]); pset(279 + w, y, cuero[0]); }
  rect(275, 108, 281, 112, cuero[1]); rect(275, 108, 281, 108, cuero[0]);
  R.disco(300, 97, 4, hex('#c8b490')); R.anillo(300, 97, 2, hex('#9a865e')); R.disco(300, 97, 1, hex('#e8d8b0'));   // un ovillo de cordel
  // el suelo a la derecha y la mesa con vetas, manchas de tinta y virutas
  for (let y = 146; y < 180; y++) for (let x = 0; x < 320; x++) { const k = (x - 260) / (1 + (y - 146) * 0.04), tab = Math.floor((k + 600) / 15), fx = ((k + 600) % 15 + 15) % 15; pset(x, y, fx < 0.9 ? E_R.tabla[0] : e_tono(E_R.tabla, 2.6 + (h(tab, 3, 70) - 0.5) + (y - 146) / 40, x, y)); }
  rect(0, 146, 320, 146, M[0]);
  for (let y = 124; y <= 150; y++) for (let x = 0; x <= 228; x++) { const veta = Math.sin(x * 0.11 + Math.sin(y * 0.7 + x * 0.02) * 2 + y * 0.3); pset(x, y, e_tono(M, 3.8 + veta * 0.45 + (y - 124) / 26 * 0.6 + (h(x >> 2, y >> 1, 71) - 0.5) * 0.5 - (x > 196 ? (x - 196) / 40 : 0) + (y === 124 ? 1.2 : 0), x, y)); }
  for (let k = 0; k < 7; k++) { const sx = Math.round(h(k, 1, 72) * 200) + 8, sy = 128 + Math.round(h(k, 2, 72) * 18); R.disco(sx, sy, 1 + h(k, 3, 72) * 1.6, hex('#2a2024')); }
  for (let y = 151; y <= 180; y++) for (let x = 0; x <= 228; x++) pset(x, y, e_tono(M, 2.4 + (Math.sin(x * 0.09 + y * 0.2) * 0.3) - (y - 151) / 30 + (x > 220 ? -0.8 : 0), x, y));
  rect(0, 151, 228, 152, M[1]); rect(40, 158, 120, 170, M[1]); rect(41, 159, 119, 169, M[3]); rect(78, 163, 82, 164, E_R.oro[1]); rect(222, 151, 228, 180, M[1]); rect(222, 151, 222, 180, M[3]);
  // el mazo, las gubias y la piedra de afilar
  rect(102, 138, 120, 141, M[5]); rect(102, 138, 120, 138, hex('#d8a870')); rect(98, 136, 104, 143, M[4]); rect(98, 136, 104, 136, M[5]);
  for (let k = 0; k < 3; k++) { const gy = 145 + k * 2; rect(94 + k * 3, gy, 104 + k * 3, gy, k === 1 ? hex('#a8784a') : M[4]); rect(105 + k * 3, gy, 109 + k * 3, gy, E_R.hierro[3]); pset(109 + k * 3, gy, E_R.hierro[5]); }
  // las balas de tinta sobre su losa
  rect(198, 136, 226, 141, hex('#2a2a30')); rect(198, 136, 226, 136, hex('#5a5a68'));
  for (const bx of [204, 218]) { R.disco(bx, 130, 5, hex('#5a3a22')); R.disco(bx - 1, 129, 3, hex('#7a5a3a')); pset(bx - 2, 128, hex('#9a7a5a')); rect(bx - 1, 124, bx + 1, 126, M[4]); rect(bx - 2, 134, bx + 2, 135, hex('#1a1a20')); }
  // el atril: el tablero inclinado y su pata
  poligono([[124, 148], [130, 84], [192, 84], [196, 148]], M[3]); linea(124, 148, 130, 84, M[1]); linea(192, 84, 196, 148, M[1]); rect(126, 146, 196, 148, M[1]); rect(130, 84, 192, 85, M[5]);
  rect(128, 98, 192, 146, hex('#e6dcc0'));
  // virutas
  for (let i = 0; i < 26; i++) { const x = 20 + Math.round(h(i, 1, 73) * 90), y = 126 + Math.round(h(i, 2, 73) * 22); pset(x, y, hex('#e8c890')); pset(x + 1, y - (i % 2), hex('#c8a060')); }
}

// e_plancha: la plancha de madera de peral sobre la mesa (x0, y0, ancho, alto), con la batalla en relieve AL REVÉS
// (como se talla), tallada de izquierda a derecha hasta «tallado» y entintada con «tinta»
function e_plancha(R, x0, y0, w, alto, tallado, tinta, t) {
  const { pset } = R, P = er('#5a3a1e', '#8a6038', '#b48650', '#d4a86c', '#ecc890');
  R.rect(x0 + 3, y0 + alto + 1, x0 + w + 4, y0 + alto + 2, hex('#3a2418'));   // su sombra en la mesa
  for (let y = y0; y <= y0 + alto + 2; y++) for (let x = x0; x <= x0 + w + 2; x++) pset(x, y, y > y0 + alto ? P[0] : x > x0 + w ? P[1] : (x === x0 || y === y0) ? P[4] : e_tono(P, 3.2 + Math.sin(y * 0.5 + x * 0.05) * 0.35, x, y));
  const tx = x0 + w * tallado;
  for (let y = y0; y <= y0 + alto; y++) for (let x = x0; x <= x0 + w; x++) {
    if (x > tx || x < x0 + 2 || x > x0 + w - 2 || y < y0 + 2 || y > y0 + alto - 2) continue;
    const g = e_grabado(1 - (x - x0 - 2) / (w - 4), (y - y0 - 2) / (alto - 4), 'nuremberg', w - 4, alto - 4), sobre = g === E_G.k;
    if (!sobre) pset(x, y, g !== null ? P[3] : ((x + y) % 3 ? P[1] : P[2]));
    else pset(x, y, tinta > 0 && e_u(x, y) < tinta ? (h(x, y, 74) < 0.15 ? hex('#5a5a6a') : hex('#16141a')) : P[4]);
  }
  for (let k = 0; k < 8; k++) { const x = Math.round(tx + 2 + h(k, 1, 75) * 10), y = Math.round(y0 + h(k, 2, 75) * alto); if (tallado < 1) { pset(x, y, P[4]); pset(x + 1, y + 1, P[3]); } }
}

function e_basilea(R, t, o = {}) {
  const cielo = e_fijo(R, 'manana-g', () => e_cieloFondo(R, E_R.manana, 104, [204, 50, 60]));
  const capa = e_fijo(R, 'basilea', () => e_basileaFija(R, cielo), true);
  R.copiar(cielo);
  e_nubes(R, t, { y0: 20, y1: 84, abajo: false, c: E_R.nubeM, c2: E_R.nubeM, cirro: er('#c4d0e0', '#e4eaf2', '#ffffff'), n: 5, sem: 9 });
  e_sol(R, 204, 50, 6, 'manana');
  e_bolas(R, t, o.bolas ?? 0, 204, 50, 1);
  e_aves(R, t, 5, 100, 50, 40, 10, hex('#3a3a4a'), 11);
  e_capa(R, capa);
  // el río: ondas que corren, el brillo del sol que tiembla, la barca y los cisnes
  for (let k = 0; k < 60; k++) { const y = 108 + Math.round(h(k, 1, 76) * 42), x = Math.round(((h(k, 2, 76) * 360 - t * (6 + (y - 108) * 0.3)) % 360 + 360) % 360 - 20), L = 2 + Math.round((y - 108) / 10); if (x > 222 + (y - 104) * 2.2) continue; for (let i = 0; i < L; i++) R.pset(x + i, y, (k % 3) ? E_R.rin[5] : hex('#e8f0f0')); }
  for (let k = 0; k < 22; k++) { const y = 108 + Math.round(h(k, 3, 76) * 40), x = 204 + Math.round((h(k, 4, 76) - 0.5) * (6 + (y - 108) * 0.5)); if (Math.sin(t * 5 + k * 2.1) > 0.2) { R.pset(x, y, hex('#fff8e0')); if (k % 3 === 0) R.pset(x + 1, y, hex('#fff0c0')); } }
  { const x = Math.round(60 + ((t * 4) % 140)), y = 128 + Math.round(Math.sin(t * 1.1) * 0.6); R.rect(x - 14, y, x + 14, y + 2, E_R.mad[2]); R.rect(x - 14, y, x + 14, y, E_R.mad[4]); R.linea(x - 17, y - 2, x - 14, y, E_R.mad[2]); R.linea(x + 14, y, x + 17, y - 2, E_R.mad[2]); R.rect(x - 12, y + 3, x + 12, y + 3, E_R.rin[1]);
    e_figura(R, x + 6, y - 1, t, { ropa: hex('#6a3a2a'), gorro: hex('#3a2a1a'), brazo: true }); R.linea(x + 9, y - 10 + Math.round(Math.sin(t) * 1), x + 14, y + 6, E_R.mad[4]); }
  for (const [k, x0] of [[0, 150], [1, 162]]) { const x = Math.round(x0 + Math.sin(t * 0.3 + k) * 6), y = 142 + k; R.rect(x - 3, y - 2, x + 2, y, hex('#f4f4f0')); R.rect(x - 3, y, x + 2, y, hex('#c8d0d4')); R.rect(x + 2, y - 6, x + 3, y - 2, hex('#f4f4f0')); R.pset(x + 4, y - 6, hex('#e8803a')); R.pset(x + 3, y - 6, E_K); R.rect(x - 4, y + 1, x + 3, y + 1, E_R.rin[1]); }
  // la gente que cruza el puente
  for (let k = 0; k < 4; k++) { const u = (t * 0.03 + k / 4) % 1, x = 232 + u * 80, y = 103 + u * 36 - 9; e_figura(R, x, y, t, { anda: true, dir: k % 2 ? 1 : 1, ropa: [hex('#5a3a5a'), hex('#3a4a6a'), hex('#7a4a2a'), hex('#4a5a3a')][k], cofia: k % 2 === 0, falda: k % 2 === 0, alto: 8 + Math.round(u * 4), fase: k }); }
  e_palomas(R, t, 2, 120, 220, 170, 3);
  return { suelo: 166, libre: [20, 296], sol: [204, 50], cielo: [0, 18, 270, 70], rio: [104, 150], catedral: [40, 152], puente: [222, 104, 320, 152], muelle: 152 };
}

// e_bolas: las bolas negras de Basilea (b 0–1, cuántas), que cruzan de izquierda a derecha por delante del sol con un
// leve vaivén; una de cada cinco, rojiza y encendida
function e_bolas(R, t, b, sx, sy, esc) {
  if (b <= 0) return;
  const n = Math.round(18 * b);
  for (let k = 0; k < n; k++) { const v = 9 + h(k, 1, 77) * 10, x = ((h(k, 2, 77) * 360 + t * v) % 360) - 20, y = sy + (h(k, 3, 77) - 0.5) * 44 + Math.sin(t * 1.3 + k) * 2, r = Math.round((2 + h(k, 4, 77) * 3) * esc);
    const roja = k % 5 === 2; e_esfera(R, Math.round(x), Math.round(y), r, roja ? 'R' : 'N');
    if (roja && r > 2) for (let i = 1; i < 6; i++) if (e_u(Math.round(x) - r - i, Math.round(y)) < 0.8 - i * 0.14) R.pset(Math.round(x) - r - i, Math.round(y), hex('#ff9a5a')); }
}

// lo fijo de Basilea: las colinas lejanas, la catedral en su terraza, las casas que bajan al río, el puente con la
// capillita, el río con los reflejos y el muelle
function e_basileaFija(R, cielo) {
  const { pset, rect, linea, poligono } = R, A = E_R.are, Lj = er('#5e6e98', '#7486aa', '#8c9cba', '#a8b4c8');
  for (let x = 0; x < 320; x++) { const top = 84 + Math.round(Math.sin(x * 0.03 + 1) * 4 + Math.sin(x * 0.11) * 2); for (let y = top; y < 106; y++) pset(x, y, e_tono(Lj, 2.6 - (y - top) * 0.05 + (h(x >> 1, y, 78) - 0.5) * 0.5, x, y)); }
  // la terraza de la catedral (muro de sillares que baja al río) y las casas de la ribera
  for (let y = 86; y < 108; y++) for (let x = 30; x <= 160; x++) { const fila = Math.floor(y / 4), j = y % 4 === 0 || (x + fila * 5) % 10 === 0; pset(x, y, j ? E_R.yB[1] : e_tono(E_R.yB, 3 - (x - 30) / 130 + (h(x >> 2, fila, 79) - 0.5) * 0.6, x, y)); }
  for (let x = 30; x <= 160; x += 3) { pset(x, 85, E_R.yB[4]); pset(x + 1, 85, E_R.yB[2]); }
  // la catedral: la nave de arenisca roja con ventanales, el tejado de tejas vidriadas en rombos y las dos torres
  for (let y = 66; y < 86; y++) for (let x = 42; x <= 124; x++) { const fila = Math.floor(y / 4), j = y % 4 === 0 || (x + fila * 4) % 9 === 0; pset(x, y, j ? A[2] : e_tono(A, 3.6 - (x - 42) / 82 * 1.2 + (h(Math.floor((x + fila * 4) / 9), fila, 80) - 0.5) * 0.6, x, y)); }
  for (let k = 0; k < 7; k++) { const wx = 48 + k * 11; for (let y = 70; y < 82; y++) for (let x = wx; x <= wx + 4; x++) { if (y < 72 && Math.hypot(x - wx - 2, y - 72) > 2.4) continue; pset(x, y, x === wx + 2 || y === 76 ? A[1] : E_R.vid[1 + ((x + y) & 1)]); } linea(wx + 7, 66, wx + 7, 85, A[1]); pset(wx + 7, 65, A[4]); }
  poligono([[38, 66], [56, 44], [112, 44], [128, 66]], (x, y) => { const u = x + (y - 44) * 0.9, v = x - (y - 44) * 0.9, d = Math.floor(u / 5) + Math.floor(v / 5), c = [1, 2, 3, 1, 4][((d % 5) + 5) % 5], borde = (u % 5 + 5) % 5 < 0.9 || (v % 5 + 5) % 5 < 0.9;
    return borde ? E_R.romb[0] : u_mezcla(E_R.romb[c], (x - 38) < 50 ? hex('#ffffff') : hex('#000000'), 0.12); });
  linea(56, 44, 112, 44, E_R.oro[3]); linea(38, 66, 56, 44, E_R.oro[2]);
  for (let y = 54; y < 86; y++) for (let x = 30; x <= 44; x++) { const fila = Math.floor(y / 4); pset(x, y, y % 4 === 0 ? A[2] : e_tono(A, 4 - (x - 30) / 14 * 2 + (h(x >> 2, fila, 81) - 0.5) * 0.5, x, y)); }   // el ábside
  poligono([[28, 56], [37, 46], [46, 56]], (x, y) => e_tono(E_R.pizarra, 3.4 - (x - 28) / 18 * 2.4, x, y)); for (let y = 60; y < 80; y += 8) rect(35, y, 37, y + 5, E_R.vid[1]);
  for (const [tx, top] of [[124, 30], [140, 32]]) { for (let y = top + 12; y < 86; y++) for (let x = tx; x <= tx + 11; x++) { const fila = Math.floor(y / 4), j = y % 4 === 0 || (x + fila * 4) % 7 === 0; pset(x, y, j ? A[2] : e_tono(A, 4 - (x - tx) / 11 * 2.4, x, y)); }
    for (const wy of [top + 18, top + 30, top + 42]) { rect(tx + 4, wy, tx + 7, wy + 6, E_K); pset(tx + 5, wy, A[2]); }
    for (let y = top; y < top + 12; y++) { const hw = (y - top) / 12 * 6; for (let x = Math.round(tx + 5.5 - hw); x <= Math.round(tx + 5.5 + hw); x++) pset(x, y, e_tono(E_R.pizarra, 3.4 - (x - tx + 0.5) / 11 * 2.6 + ((y + x) % 3 === 0 ? -0.6 : 0), x, y)); }
    for (const px of [tx, tx + 11]) { rect(px, top + 8, px, top + 12, A[4]); pset(px, top + 7, A[5]); } rect(tx + 5, top - 3, tx + 6, top, E_R.oro[2]); pset(tx + 5, top - 4, E_R.oro[3]); }
  // las casas que bajan al río (más bajas que en Núremberg) y las de la izquierda
  const casas = [[0, 26, 88, E_R.yC], [152, 170, 78, E_R.yO], [170, 186, 82, E_R.yR], [186, 202, 76, E_R.yB], [202, 222, 80, E_R.yC]];
  const meta = { ventanas: [], chimeneas: [], poleas: [] };
  casas.forEach(([x0, x1, top, Yc], k) => e_casa(R, { x0, x1, base: 106, alto: 106 - top, yeso: Yc, tipo: k % 2 ? 'alero' : undefined, tejado: 8, hastial: Math.round((x1 - x0) * 0.8), bajo: 8, pisos: 2, chimenea: false, sem: 30 + k }, meta));
  // el río con el reflejo de lo de arriba (roto por las ondas y oscurecido) y el puente
  const B = R.buf;
  for (let y = 106; y < 152; y++) { const ys0 = 106 - (y - 106) * 0.9 - 1; for (let x = 0; x < 320; x++) { const xs = Math.round(x + Math.sin(y * 1.3 + x * 0.05) * (1 + (y - 106) * 0.04)), ys = Math.max(0, Math.round(ys0)), xi = Math.min(319, Math.max(0, xs)), src = B[ys * 320 + xi] !== E_VACIO ? B[ys * 320 + xi] : cielo[ys * 320 + xi];
      B[y * 320 + x] = u_mezcla(src, E_R.rin[2], 0.45 + (y - 106) / 46 * 0.3 + ((y + Math.floor(x / 7)) % 4 === 0 ? 0.12 : 0)); } }
  // el puente que viene hacia aquí: pilas de piedra, el tablero de madera con su baranda y la capillita
  for (let k = 0; k < 6; k++) { const u = k / 5, px = Math.round(228 + u * 86), py = Math.round(106 + u * 44), pw = Math.round(3 + u * 6), ph = Math.round(4 + u * 10);
    for (let y = py - ph; y < py + 2; y++) for (let x = px - pw; x <= px + pw; x++) pset(x, y, y >= py ? E_R.rin[0] : e_tono(E_R.yB, 3 - (x - px + pw) / (2 * pw) * 2 + ((y % 3) === 0 ? -0.6 : 0), x, y)); }
  poligono([[222, 100], [232, 100], [324, 140], [324, 152], [310, 152]], (x, y) => e_tono(E_R.mad, 4.2 - ((x - 222) % 6 === 0 ? 1 : 0) - (y - 100) / 60, x, y));
  for (let k = 0; k < 18; k++) { const u = k / 17, x = Math.round(224 + u * 98), y = Math.round(100 + u * 44); linea(x, y - 4 - Math.round(u * 3), x, y, E_R.mad[1]); } linea(224, 96, 322, 137, E_R.mad[4]);
  { const cx = 268, cy = 118; rect(cx - 6, cy - 10, cx + 6, cy, E_R.yB[3]); rect(cx + 3, cy - 10, cx + 6, cy, E_R.yB[2]); rect(cx - 2, cy - 7, cx + 1, cy - 1, E_R.mad[1]); poligono([[cx - 8, cy - 10], [cx, cy - 19], [cx + 8, cy - 10]], (x, y) => e_tono(E_R.teja, e_tejaV(x, y, cy - 19, 5) + (x < cx ? 0.6 : -0.4), x, y)); rect(cx, cy - 25, cx, cy - 19, E_R.pizarra[2]); pset(cx, cy - 26, E_R.oro[3]); }
  rect(204, 88, 224, 106, A[3]); rect(218, 88, 224, 106, A[2]); poligono([[202, 88], [214, 76], [226, 88]], (x, y) => e_tono(E_R.teja, e_tejaV(x, y, 76, 6) + (x < 214 ? 0.4 : -0.6), x, y)); rect(210, 96, 216, 106, E_R.mad[0]); R.disco(214, 84, 2, E_R.oro[2]);   // la torre de la puerta del puente
  // el muelle de piedra con argollas y matas
  for (let y = 150; y < 180; y++) for (let x = 0; x < 320; x++) { const fila = Math.floor((y - 150) / 6), j = (y - 150) % 6 === 5 || (x + fila * 9) % 18 === 0, borde = y < 154;
    pset(x, y, borde ? (y === 150 ? E_R.yB[4] : y === 153 ? E_R.yB[0] : E_R.yB[3]) : j ? E_R.adoq[1] : e_tono(E_R.adoq, 3.6 + (h(Math.floor((x + fila * 9) / 18), fila, 82) - 0.5) * 1.2 + (y - 154) / 30, x, y)); }
  for (const ax of [60, 180]) { R.disco(ax, 157, 2, E_R.hierro[2]); pset(ax, 157, E_R.adoq[1]); }
  for (let i = 0; i < 24; i++) { const x = Math.round(h(i, 1, 83) * 318), y = 158 + Math.round(h(i, 2, 83) * 20); pset(x, y, hex('#5a7a3a')); pset(x + 1, y - 1, hex('#7a9a4a')); }
  // la terraza: contrafuertes, hiedra y los castaños sobre el muro
  for (const bx of [48, 82, 116, 150]) { for (let y = 88; y < 108; y++) { pset(bx, y, E_R.yB[4]); pset(bx + 1, y, E_R.yB[3]); pset(bx + 2, y, E_R.yB[1]); } }
  for (let i = 0; i < 260; i++) { const x = 30 + Math.round(h(i, 1, 91) * 128), y = 88 + Math.round(h(i, 2, 91) ** 0.6 * 18); if (h(x >> 3, 1, 92) < 0.45) { pset(x, y, i % 3 ? hex('#3e6a34') : hex('#5a8a44')); } }
  for (const [tx, tr] of [[22, 9], [134, 7], [160, 8]]) { rect(tx, 74, tx + 1, 86, E_R.mad[2]); R.disco(tx, 72, tr, hex('#2e5a2e')); R.disco(tx - 2, 70, tr - 2, hex('#4a7a3a')); R.disco(tx - 3, 68, Math.max(1, tr - 5), hex('#6a9a4a')); for (let k = 0; k < 6; k++) pset(tx - tr + Math.round(h(k, tx, 93) * tr * 2), 66 + Math.round(h(k, tx, 94) * 10), hex('#e8e0c8')); }
  // en el borde del muelle: la barca amarrada, las redes tendidas y unos toneles
  for (let y = 144; y <= 150; y++) for (let x = 84 + (150 - y); x <= 146 - (150 - y) * 0.6; x++) pset(x, y, y === 144 ? E_R.mad[5] : e_tono(E_R.mad, 3.6 - (y - 144) * 0.3 + ((x % 7) === 0 ? -0.8 : 0), x, y));
  linea(100, 144, 98, 152, hex('#b89a5a')); linea(96, 150, 104, 150, hex('#b89a5a'));
  for (const px of [232, 262]) { rect(px, 130, px + 1, 152, E_R.mad[2]); rect(px, 130, px, 152, E_R.mad[4]); }
  for (let y = 132; y < 150; y++) for (let x = 233; x <= 261; x++) if ((x + y) % 4 === 0 || (x - y + 400) % 4 === 0) pset(x, y + Math.round(Math.sin((x - 233) / 28 * Math.PI) * 2), hex('#8a7a5a'));
  for (const bx of [270, 282]) { for (let y = 138; y <= 152; y++) { const bul = Math.round(Math.sin((y - 138) / 14 * Math.PI) * 1.5); for (let x = bx - bul; x <= bx + 9 + bul; x++) pset(x, y, y === 141 || y === 149 ? E_R.hierro[1] : e_tono(E_R.mad, 4 - (x - bx) / 9 * 2.4, x, y)); } rect(bx, 138, bx + 9, 138, E_R.mad[5]); }
  return meta;
}

// el noray con su cabo y la cesta de pescado (izquierda) y las cajas (derecha), delante en el muelle
function e_muelleDelante(R, t) {
  const { rect, pset } = R, M = E_R.mad;
  for (let y = 150; y < 178; y++) for (let x = 6; x <= 18; x++) pset(x, y, e_tono(E_R.yB, 3.6 - (x - 6) / 12 * 2.4 + (y < 153 ? 0.6 : 0), x, y)); rect(4, 148, 20, 151, E_R.yB[3]); rect(4, 148, 20, 148, E_R.yB[4]);
  for (let k = 0; k < 4; k++) R.linea(4, 160 + k * 2, 20, 158 + k * 2, k % 2 ? hex('#b89a5a') : hex('#8a7040'));
  for (let y = 166; y < 180; y++) for (let x = 20; x <= 34; x++) pset(x, y, (x + y) % 3 ? M[4] : M[2]); for (let i = 0; i < 4; i++) { const x = 22 + i * 3, y = 165 + Math.round(Math.sin(t * 2 + i) * 0.5); rect(x, y, x + 2, y, hex('#a8b4c0')); pset(x + 2, y, hex('#e0e8f0')); }
  for (const [x0, y0] of [[298, 160], [304, 146]]) { rect(x0, y0, x0 + 16, y0 + 14, M[3]); rect(x0, y0, x0 + 16, y0, M[5]); rect(x0 + 14, y0, x0 + 16, y0 + 14, M[1]); for (let y = y0 + 4; y < y0 + 14; y += 4) rect(x0, y, x0 + 16, y, M[1]); }
}

function e_ventanaBasilea(R, t, o = {}) {
  R.copiar(e_fijo(R, 'ventanaB', () => e_ventanaFija(R)));
  // lo de fuera, recortado al hueco: nubes, el sol y las bolas, los pájaros
  R.recorte([131, 23, 249, 109]);
  e_nubes(R, t, { y0: 24, y1: 70, abajo: false, c: E_R.nubeM, c2: E_R.nubeM, cirro: er('#c4d0e0', '#e4eaf2', '#ffffff'), n: 3, sem: 13 });
  e_sol(R, 214, 50, 5, 'manana');
  e_bolas(R, t, o.bolas ?? 0, 214, 52, 0.9);
  e_aves(R, t, 3, 170, 40, 30, 8, hex('#3a3a4a'), 13);
  R.recorte(null);
  // lo de fuera que tapa el cielo (tejados y torres) se vuelve a poner encima
  e_capa(R, e_fijo(R, 'ventanaB-t', () => e_ventanaTejados(R), true));
  R.recorte([131, 23, 249, 109]); for (let s = 0; s < 7; s++) { const u = ((t * 0.8 + s / 7) % 1); e_disco(R, 194 + u * 10 + Math.sin(u * 6 + t) * 1.5, 82 - u * 26, 1 + u * 2.5, u < 0.5 ? E_R.hum[4] : E_R.hum[3]); } R.recorte(null);
  { const f = Math.sin(t * 9) * Math.sin(t * 3.3); R.pset(96, 72 + (f > 0.4 ? 0 : 1), hex('#ffffff')); R.rect(95, 73, 97, 74, hex('#ffd070')); R.halo(96, 74, 8, [hex('#d8c8b0'), hex('#ece0c8')], 0.5 + 0.1 * f); }   // el candil
  // la cuerda con las hojas que se mecen, las motas del haz
  R.linea(110, 30, 270, 34, E_R.mad[0]);
  { const sw = Math.round(Math.sin(t * 1.1) * 1.4); c_hoja1561(R, 156 + sw, 31 + 29, t, { escala: 2, ciudad: 'basilea', colgada: true }); R.pset(156 + sw - 14, 31, E_R.mad[4]); R.pset(156 + sw + 14, 32, E_R.mad[4]); }
  { const sw = Math.round(Math.sin(t * 1.3 + 2) * 1.2); c_hoja1561(R, 236 + sw, 33 + 18, t, { escala: 1.3, colgada: true }); R.pset(236 + sw - 9, 33, E_R.mad[4]); R.pset(236 + sw + 9, 33, E_R.mad[4]); }
  for (let k = 0; k < 14; k++) { const u = (t * 0.03 + h(k, 1, 84)) % 1, x = Math.round(140 + h(k, 2, 84) * 100 - u * 50), y = Math.round(112 + u * 50); if ((Math.floor(t * 2) + k) % 3) R.pset(x, y, hex('#fff4d0')); }
  { const sw = Math.round(Math.sin(t * 1.7) * 1); for (let k = 0; k < 7; k++) R.linea(200 + k, 108, 198 + k * 1.4 + sw, 96 + Math.round(h(k, 1, 85) * 3), k % 2 ? hex('#4a6a4a') : hex('#6a8a5a')); }   // el romero que mueve el aire
  return { suelo: 174, libre: [30, 124], libre2: [250, 300], sol: [214, 50], ventana: [124, 20, 256, 112], hueco: [131, 23, 249, 109], alfeizar: 112, cuerda: [110, 30, 270, 34], hoja: [156, 60, 40, 28] };
}

// lo fijo de la ventana de Basilea: la pared encalada con el friso, la ventana en su derrame con las hojas abiertas, el
// cielo de fuera, el alféizar con la maceta, el haz, el arcón, el estante y el suelo
function e_ventanaFija(R) {
  const { pset, rect, linea, poligono } = R, Y = E_R.yB, M = E_R.mad;
  for (let y = 0; y < 150; y++) for (let x = 0; x < 320; x++) pset(x, y, e_tono(Y, 2.8 + (h(x, y, 86) - 0.5) * 0.4 + (h(x >> 3, y >> 2, 87) - 0.5) * 0.5 + (h(x >> 2, y >> 3, 88) < 0.04 ? -0.8 : 0) - Math.abs(x - 190) / 260, x, y));
  rect(0, 0, 320, 8, M[2]); for (let x = 6; x < 320; x += 20) { rect(x, 0, x + 10, 8, M[1]); rect(x, 7, x + 10, 8, M[0]); }
  for (let y = 116; y < 150; y++) for (let x = 0; x < 320; x++) pset(x, y, (x % 22 === 0) ? M[1] : y === 116 ? M[5] : e_tono(M, 3.6 + Math.sin(x * 0.4) * 0.2 - (y - 116) / 34 + ((x % 22) === 1 ? 0.8 : 0), x, y));   // el friso de madera
  rect(0, 117, 320, 117, M[2]);
  // el cielo de fuera (el degradado) en el hueco
  for (let y = 23; y <= 109; y++) for (let x = 131; x <= 249; x++) pset(x, y, e_tono(E_R.manana, (y - 10) / 100 * 7 + (h(x >> 3, y >> 1, 9) - 0.5) * 0.4 + Math.max(0, 1 - Math.hypot(x - 214, (y - 50) * 1.2) / 40) ** 2 * 2, x, y));
  // el derrame: los lados de la ventana iluminados, la hoja abierta a cada lado con sus vidrios
  poligono([[118, 14], [131, 23], [131, 109], [118, 116]], (x, y) => e_tono(Y, 3.8, x, y)); poligono([[262, 14], [249, 23], [249, 109], [262, 116]], (x, y) => e_tono(Y, 1.8, x, y));
  rect(118, 12, 262, 14, Y[1]); poligono([[118, 14], [262, 14], [249, 23], [131, 23]], (x, y) => e_tono(Y, 1.6, x, y));
  for (const [xa, xb, s] of [[96, 118, -1], [262, 284, 1]]) for (let y = 22; y <= 106; y++) for (let x = xa; x <= xb; x++) { const k = s < 0 ? (x - xa) / 22 : (xb - x) / 22, yy = y + (1 - k) * 6; if (yy < 26 || yy > 106) continue; pset(x, y, ((x - xa) % 7 === 0 || y % 9 === 0) ? M[1] : (x + y) % 2 ? hex('#a8bcc8') : hex('#8aa0b0')); }
  rect(188, 23, 192, 109, E_R.yB[2]); rect(188, 23, 188, 109, E_R.yB[4]); rect(192, 23, 192, 109, E_R.yB[0]); rect(131, 64, 249, 66, E_R.yB[2]); rect(131, 64, 249, 64, E_R.yB[4]);   // el parteluz de piedra
  rect(114, 110, 266, 114, Y[4]); rect(114, 110, 266, 110, hex('#ffffff')); rect(114, 115, 266, 116, Y[0]);   // el alféizar
  for (let y = 102; y < 110; y++) for (let x = 196 + Math.round((y - 102) * 0.3); x <= 212 - Math.round((y - 102) * 0.3); x++) pset(x, y, e_tono(er('#5a2a1e', '#8a4430', '#b4643e', '#d48a5a'), 3 - (x - 196) / 16 * 2, x, y));   // la maceta
  // el haz en el suelo
  for (let y = 150; y < 180; y++) for (let x = 0; x < 320; x++) { const k = (x - 160) / (1 + (y - 150) * 0.035), tab = Math.floor((k + 400) / 16), fx = ((k + 400) % 16 + 16) % 16, luz = x > 120 + (y - 150) * -1.6 && x < 250 + (y - 150) * -0.6 ? 0.8 : 0;
    pset(x, y, fx < 0.9 ? E_R.tabla[0] : e_tono(E_R.tabla, 2.8 + (h(tab, 4, 89) - 0.5) + (y - 150) / 40 + luz, x, y)); }
  rect(0, 150, 320, 150, M[0]);
  // el arcón (izquierda) y el estante con libros cerrados y un candil (izquierda, alto)
  for (let y = 128; y < 150; y++) for (let x = 0; x <= 30; x++) pset(x, y, y < 131 ? M[5] : (x % 10 === 0 || y === 140) ? M[1] : e_tono(M, 4 - x / 30 * 1.6, x, y)); rect(14, 136, 16, 139, E_R.hierro[2]);
  rect(40, 52, 104, 54, M[4]); rect(40, 55, 104, 55, M[1]);
  for (let k = 0; k < 9; k++) { const bx = 42 + k * 6, al = 10 + (k * 5) % 6; rect(bx, 52 - al, bx + 4, 51, [hex('#6a2a22'), hex('#3a4a2a'), hex('#5a4a2a'), hex('#2a3a5a')][k % 4]); rect(bx, 52 - al, bx, 51, hex('#d8c8a0')); rect(bx + 1, 44 - (al - 10), bx + 3, 44 - (al - 10), E_R.oro[2]); }
  // el platero con tres platos de peltre, el ramo de hierbas, el candil de pared y el sayo colgado
  rect(6, 92, 62, 94, M[4]); rect(6, 95, 62, 95, M[1]); rect(6, 86, 62, 86, M[3]);
  for (const px of [16, 34, 52]) { R.disco(px, 84, 8, hex('#6a6e78')); R.disco(px, 84, 7, hex('#a4a8b4')); R.disco(px - 1, 83, 5, hex('#c4c8d2')); R.disco(px, 84, 3, hex('#9a9eaa')); pset(px - 4, 80, hex('#ffffff')); }
  linea(80, 64, 80, 70, M[0]); for (let k = 0; k < 7; k++) linea(80, 70, 76 + k * 1.3, 84 + Math.round(h(k, 3, 90) * 3), k % 2 ? hex('#6a7a4a') : hex('#8a9a5a')); rect(78, 69, 82, 71, hex('#b84a3a'));
  rect(92, 75, 100, 76, E_R.hierro[2]); rect(93, 70, 99, 74, E_R.hierro[1]); rect(94, 71, 98, 74, hex('#ffd890')); rect(95, 66, 97, 69, E_R.hierro[2]);
  for (let k = 0; k < 3; k++) { const jx = 70 + k * 12; rect(jx, 106 - (k === 1 ? 3 : 0), jx + 6, 115, k === 1 ? hex('#6a7a8a') : hex('#a86a3a')); rect(jx + 1, 104 - (k === 1 ? 3 : 0), jx + 5, 105 - (k === 1 ? 3 : 0), k === 1 ? hex('#8a9aaa') : hex('#c88a5a')); rect(jx, 107, jx, 114, hex('#ffffff')); }   // jarras sobre el friso
  rect(64, 115, 108, 115, M[4]);
  // el armario alto (derecha, bajo la esquina de Atom)
  rect(270, 60, 316, 150, M[1]); rect(272, 62, 314, 148, M[3]); for (const xx of [274, 294]) { rect(xx, 66, xx + 18, 104, M[4]); rect(xx + 2, 68, xx + 16, 102, M[2]); rect(xx, 110, xx + 18, 144, M[4]); rect(xx + 2, 112, xx + 16, 142, M[2]); } rect(291, 98, 292, 102, E_R.oro[2]); rect(296, 98, 297, 102, E_R.oro[2]); rect(268, 58, 318, 60, M[5]);
}

// los tejados y las torres de la catedral que se ven por la ventana (encima del cielo, recortados al hueco)
function e_ventanaTejados(R) {
  const { pset, rect, poligono } = R, Hz = er('#8a7a8a', '#a88e92', '#c4a6a2', '#d8bcb2'), Lj = er('#7a8cb0', '#90a0c0', '#a8b6cc');
  R.recorte([131, 23, 249, 109]);
  for (let x = 131; x <= 249; x++) { const top = 74 + Math.round(Math.sin(x * 0.05) * 3 + Math.sin(x * 0.13) * 1.5); for (let y = top; y < 92; y++) pset(x, y, e_tono(Lj, 1.6 - (y - top) * 0.05 + (h(x >> 1, y, 78) - 0.5) * 0.4, x, y)); }   // las colinas lejanas
  // la catedral lejos, con bruma: la nave con el tejado de rombos y las dos torres con su aguja
  poligono([[134, 82], [140, 72], [168, 72], [172, 82]], (x, y) => { const u = x + (y - 72), v = x - (y - 72), d = Math.floor(u / 3) + Math.floor(v / 3); return u_mezcla(E_R.romb[[1, 2, 3, 4][((d % 4) + 4) % 4]], Hz[3], 0.5); });
  for (const [tx, top] of [[168, 42], [178, 44]]) { for (let y = top + 9; y < 92; y++) for (let x = tx; x <= tx + 6; x++) pset(x, y, e_tono(Hz, 3.4 - (x - tx) / 6 * 2.4 + (y % 4 === 0 ? -0.5 : 0), x, y)); rect(tx + 2, top + 14, tx + 3, top + 18, Hz[0]); rect(tx + 2, top + 24, tx + 3, top + 28, Hz[0]);
    for (let y = top; y < top + 9; y++) { const hw = (y - top) / 9 * 3.6; for (let x = Math.round(tx + 3 - hw); x <= Math.round(tx + 3 + hw); x++) pset(x, y, x < tx + 3 ? hex('#7a8494') : hex('#5a6474')); } pset(tx + 3, top - 1, E_R.oro[3]); }
  for (let y = 80; y < 92; y++) for (let x = 134; x <= 186; x++) if (y > 82 || x > 172) pset(x, y, e_tono(Hz, 2.6 - (x - 134) / 60 + (x % 5 === 0 ? -0.6 : 0), x, y));
  // los tejados de cerca: un faldón con buhardillas y chimenea, un hastial a la derecha y la fachada de abajo
  poligono([[120, 102], [136, 88], [204, 88], [216, 102]], (x, y) => e_tono(E_R.teja, e_tejaV(x, y, 88, 14) - (x - 120) / 96 + 0.3, x, y)); R.linea(136, 88, 204, 88, E_R.teja[5]);
  for (const bx of [150, 176]) e_buhardilla(R, bx, 99, E_R.yC, bx);
  e_chimenea(R, 192, 92, 8);
  poligono([[196, 112], [224, 76], [256, 112]], (x, y) => e_tono(E_R.teja, e_tejaV(x, y, 76, 15) + (x < 224 ? 0.6 : -0.6), x, y)); R.linea(196, 112, 224, 76, E_R.teja[5]);
  for (let y = 102; y <= 109; y++) for (let x = 131; x <= 249; x++) if (x < 206 + (y - 102)) pset(x, y, e_tono(E_R.yC, 3 - (x - 131) / 120 + ((x % 9) === 0 ? -1.2 : 0), x, y));
  for (const wx of [140, 158, 176]) { rect(wx, 104, wx + 3, 108, E_R.vid[1]); pset(wx, 104, E_R.vid[3]); }
  R.recorte(null);
}

// el respaldo de una silla de madera, delante a la izquierda de la ventana de Basilea
function e_sillaDelante(R) {
  const { rect } = R, M = E_R.mad;
  rect(2, 128, 6, 180, M[2]); rect(2, 128, 2, 180, M[4]); rect(18, 132, 22, 180, M[1]);
  for (const y of [132, 146]) { rect(2, y, 22, y + 4, M[3]); rect(2, y, 22, y, M[5]); }
  rect(0, 164, 26, 168, M[3]); rect(0, 164, 26, 164, M[5]);
}

// el montón de pliegos de la esquina derecha, delante en la mesa de tallar
function e_pliegosDelante(R) {
  const { rect } = R;
  rect(292, 150, 320, 180, E_R.mad[1]); rect(292, 150, 320, 151, E_R.mad[4]);
  for (let k = 0; k < 8; k++) { const y = 148 - k * 2, dx = (k * 3) % 4; rect(294 + dx, y, 320, y + 1, k % 2 ? hex('#d8cca8') : hex('#f0e6c8')); rect(294 + dx, y + 1, 320, y + 1, hex('#b8ac88')); }
}

// e_grabado(u, v, ciudad, iw, ih): el dibujo del grabado en madera en un punto (u, v de 0 a 1 dentro del recuadro de
// iw × ih px): devuelve E_G.k (la línea negra, lo que queda en relieve en la plancha), un color iluminado a mano
// (esferas, sol, tubos, humo) o null (el papel). 'nuremberg': esferas rojas, azules y negras, tres cruces, dos tubos con
// esferas dentro, la lanza negra, el sol grande a la derecha, el pueblo con su torre y las colinas rayadas abajo, humo;
// 'basilea': el sol en medio con rayos, muchas bolas negras (alguna roja) y la ciudad con dos torres abajo
const E_G = { k: hex('#1c1618'), r: hex('#c4402e'), a: hex('#3e62b0'), n: hex('#2a2428'), sol: hex('#e8b838'), solR: hex('#d87830'), tubo: hex('#8a96a8'), humo: hex('#9a9294'), casa: hex('#d8b890'), tejado: hex('#b05a3a') };

const E_ESF = Array.from({ length: 21 }, (_, k) => [0.07 + h(k, 1, 501) * 0.66, 0.1 + h(k, 2, 501) * 0.44, 'RAN'[k % 3]]);

const E_BOL = Array.from({ length: 26 }, (_, k) => [0.05 + h(k, 1, 502) * 0.9, 0.06 + h(k, 2, 502) * 0.56, k % 6 === 3 ? 'R' : 'N']);

function e_grabado(u, v, ciudad, iw, ih) {
  const px = u * iw, py = v * ih, lw = Math.max(0.8, ih * 0.03), K = E_G.k;
  const circ = (cx, cy, r, fill) => { const d = Math.hypot(px - cx * iw, py - cy * ih); return d > r ? undefined : (d > r - lw && r > 1.6) ? K : fill; };
  let c;
  if (ciudad === 'basilea') {
    for (const [bu, bv, tp] of E_BOL) { const d = Math.hypot(u - 0.5, (bv - 0.32) * 0.6); if (d < 0.12) continue; if ((c = circ(bu, bv, Math.max(1, ih * 0.05), tp === 'R' ? E_G.r : E_G.n)) !== undefined) return c; }
    { const d = Math.hypot(px - 0.5 * iw, py - 0.3 * ih), r = ih * 0.16; if (d < r) return d > r - lw ? K : d < r * 0.45 ? E_G.solR : E_G.sol;
      if (d < r * 1.7) { const a = Math.atan2(py - 0.3 * ih, px - 0.5 * iw), rayo = Math.abs(((a / (Math.PI / 6)) % 1 + 1) % 1 - 0.5) < 0.12; if (rayo) return K; } }
    const sil = 0.74 + 0.05 * Math.abs(((u * 9) % 1) - 0.5) * 2 - (Math.abs(u - 0.3) < 0.025 || Math.abs(u - 0.37) < 0.025 ? 0.26 : 0) - (Math.abs(u - 0.7) < 0.04 ? 0.1 : 0);
    if (v > sil) { const borde = v < sil + lw / ih * 1.2; if (borde) return K; return ((Math.floor(px) + Math.floor(py)) % 4 === 0 || (Math.floor(py) % 5 === 0 && iw > 50)) ? K : v < 0.84 ? E_G.casa : E_G.tejado; }
  } else {
    for (const [bu, bv, tp] of E_ESF) if ((c = circ(bu, bv, Math.max(1, ih * 0.055), tp === 'R' ? E_G.r : tp === 'A' ? E_G.a : E_G.n)) !== undefined) return c;
    for (const [cu, cv] of [[0.32, 0.44], [0.56, 0.1], [0.68, 0.46]]) { const ax = Math.abs(px - cu * iw), ay = py - cv * ih, a = ih * 0.09, g = Math.max(0.6, ih * 0.022); if ((ax < g && ay > -a && ay < a * 1.3) || (Math.abs(ay + a * 0.2) < g && ax < a * 0.8)) return K; }
    for (const [tu, tv, an] of [[0.2, 0.2, -0.45], [0.5, 0.52, 0.55]]) { const dx = px - tu * iw, dy = py - tv * ih, ca = Math.cos(an), sa = Math.sin(an), a = dx * ca + dy * sa, b = -dx * sa + dy * ca, L = ih * 0.28, W = ih * 0.06;
      if (Math.abs(a) < L && Math.abs(b) < W) return Math.abs(b) > W - lw || Math.abs(a) > L - lw ? K : (Math.abs(((a / (W * 2)) % 1 + 1) % 1 - 0.5) < 0.25 && Math.abs(b) < W * 0.6 ? E_G.n : E_G.tubo); }
    { const dx = px - 0.7 * iw, dy = py - 0.22 * ih, a = (dx * 0.6 + dy * 0.8) / ih, b = (-dx * 0.8 + dy * 0.6) / ih; if (a > -0.2 && a < 0.2 && Math.abs(b) < (0.2 - a) * 0.12) return K; }   // la lanza negra
    { const d = Math.hypot(px - 0.9 * iw, py - 0.3 * ih), r = ih * 0.22; if (d < r) return d > r - lw ? K : d < r * 0.5 ? E_G.solR : E_G.sol; }
    for (const [hu, hv, hr] of [[0.68, 0.7, 0.07], [0.76, 0.64, 0.08], [0.85, 0.7, 0.06]]) if ((c = circ(hu, hv, ih * hr, E_G.humo)) !== undefined) return c;
    const tor = Math.abs(u - 0.2) < 0.02 ? 0.5 : 0, pueblo = u < 0.38 ? 0.66 + 0.06 * Math.abs(((u / 0.07) % 1) - 0.5) * 2 - (tor ? 0.16 : 0) : 9;
    if (v > pueblo && v < 0.86) { if (v < pueblo + lw / ih * 1.3) return K; return ((Math.floor(px) % 4 === 0 && Math.floor(py) % 3 === 0)) ? K : v < pueblo + 0.06 ? E_G.tejado : E_G.casa; }
    const g = 0.8 + 0.05 * Math.sin(u * 7) + (u < 0.38 ? 0.06 : 0);
    if (v > g) { if (v < g + lw / ih * 1.3) return K; return (Math.floor(px + py) % 3 === 0) ? K : null; }
  }
  if (iw > 50 && v < 0.1 && Math.floor(py) % 3 === 0 && h(Math.floor(px / 4), Math.floor(py), 503) < 0.7) return K;   // la trama del cielo del grabado
  return null;
}

const F_VISTAS = { pradera: f_pradera, pueblo: f_pueblo, cocina: f_cocina, redaccion: f_redaccion };

// la paleta de Aurora
const F = pal({
  k: '#1a1416', blanco: '#ffffff',
  tierra: '#a8845a', tierraS: '#86663e', tierraL: '#c4a074', tierraD: '#5e4630', polvo: '#dcc49a', charco: '#6a8aa8',
  hierba: '#7a9a44', hierbaS: '#56763a', hierbaL: '#a8bc5a', hierbaD: '#3e5a2e', trigo: '#d8b45a', trigoS: '#a8843a', trigoL: '#f2d684',
  tabla: '#a8845a', tablaS: '#7a5c3c', tablaL: '#c8a476', tablaD: '#4e3624', gris: '#9a948a', grisS: '#6e6a64', grisL: '#c4beb2',
  blanca: '#e6dece', blancaS: '#b4a890', blancaL: '#f8f2e2', rojoG: '#a83a2a', rojoGS: '#7a2a20', rojoGL: '#c85a3a',
  teja: '#6a5a4e', tejaS: '#4a3e36', tejaL: '#8a7a6a', verdeV: '#4a6a5a', verdeVS: '#344a40',
  hierro: '#2c2c34', hierroS: '#18181e', hierroL: '#5a5a68', niquel: '#d0d4dc', metal: '#9aa4b0', metalS: '#6a7482', metalL: '#dce2ea',
  vidrio: '#3a4a5c', vidrioL: '#a6c8dc', luz: '#ffd27a', luzL: '#fff2c0', luzS: '#e89a3a', fuego: '#ff7a2a', brasa: '#c83a1a',
  mantelR: '#c8463a', mantelB: '#f4ece0', mantelS: '#9a3028', mantelBS: '#d8ccbc', papel: '#ece4cc', papelS: '#c8bca0', tinta: '#3a3430', tintaS: '#8a8070',
  humo: '#c8c4c0', humoS: '#9a9692', humoL: '#ecebe8', ladrillo: '#9a4a36', ladrilloS: '#723424', ladrilloL: '#b8664a', junta: '#c8b8a4',
  sepia: '#5a3a1e', sepiaL: '#c89a5a', fondoN: '#141c3c', piel: '#e0a880', azulT: '#3a5a8a', verdeT: '#4a7a4a', ocre: '#c89a3a',
});

// tramado ordenado 4 × 4 (umbral entre 0 y 1) y la mezcla de dos colores (los de hex(): 0xAABBGGRR)
const F_BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

const f_umbral = (x, y) => F_BAYER[((y & 3) << 2) | (x & 3)];

function f_mezcla(c1, c2, a) {
  const r1 = c1 & 255, g1 = (c1 >>> 8) & 255, b1 = (c1 >>> 16) & 255;
  return (0xff000000 | (Math.round(b1 + (((c2 >>> 16) & 255) - b1) * a) << 16) | (Math.round(g1 + (((c2 >>> 8) & 255) - g1) * a) << 8) | Math.round(r1 + ((c2 & 255) - r1) * a)) >>> 0;
}

// los fondos fijos: se pintan una vez por lienzo en un búfer de R.nuevo() y se copian (f_fijo, entero) o se pegan
// encima de lo que ya hay salvo los píxeles VACÍOS (f_pegar, solo entre las filas y0–y1)
const F_VACIO = 0x01020304, F_CACHE = new WeakMap();

function f_buf(R, clave, dibuja) {
  let m = F_CACHE.get(R); if (!m) F_CACHE.set(R, (m = {}));
  if (!m[clave]) { const b = R.nuevo(), prev = R.usar(b); b.fill(F_VACIO); dibuja(); R.usar(prev); m[clave] = b; }
  return m[clave];
}

function f_fijo(R, clave, dibuja) { R.copiar(f_buf(R, clave, dibuja)); }

function f_pegar(R, clave, dibuja, y0 = 0, y1 = 179) {
  const b = f_buf(R, clave, dibuja), B = R.buf;
  for (let i = y0 * 320, n = (y1 + 1) * 320; i < n; i++) { const c = b[i]; if (c !== F_VACIO) B[i] = c; }
}

// la noche sobre lo ya pintado (en el búfer, una vez): todo se oscurece y azulea salvo los colores de luz (deja)
function f_noche(R, y0, y1, deja = [], a = 0.64) {
  const B = R.buf, D = new Set(deja.concat([F_VACIO]));
  for (let i = y0 * 320; i < (y1 + 1) * 320; i++) { const c = B[i]; if (!D.has(c)) B[i] = f_mezcla(c, F.fondoN, a); }
}

// un rayo de luz tramado de (x0, y0) a (x1, y1), de ancho w en la punta: aclara lo que toca hacia el color c
function f_haz(R, x0, y0, x1, y1, w, c, fuerza = 0.5) {
  const B = R.buf, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
  const xa = Math.max(0, Math.floor(Math.min(x0, x1) - w)), xb = Math.min(319, Math.ceil(Math.max(x0, x1) + w)), ya = Math.max(0, Math.floor(Math.min(y0, y1) - w)), yb = Math.min(179, Math.ceil(Math.max(y0, y1) + w));
  for (let y = ya; y <= yb; y++) for (let x = xa; x <= xb; x++) {
    if (x > 274 && y < 48) continue;   // la zona de Atom
    const px = x - x0, py = y - y0, u = (px * ux + py * uy) / L; if (u < 0.02 || u > 1.06) continue;
    const d = Math.abs(px * uy - py * ux), anc = 1 + w * u; if (d > anc) continue;
    const q = (1 - d / anc) * fuerza * (u > 1 ? (1.06 - u) / 0.06 : 1) * (0.55 + 0.45 * (1 - u));
    if (f_umbral(x, y) < q * 1.6) B[y * 320 + x] = f_mezcla(B[y * 320 + x], c, Math.min(0.85, 0.25 + q));
  }
}

// el charco de luz del foco en el suelo: una elipse tramada que aclara
function f_charcoLuz(R, cx, cy, rx, ry, c, a = 0.5) {
  const B = R.buf;
  for (let y = Math.max(0, Math.round(cy - ry)); y <= Math.min(179, Math.round(cy + ry)); y++) for (let x = Math.max(0, Math.round(cx - rx)); x <= Math.min(319, Math.round(cx + rx)); x++) {
    const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2; if (d > 1) continue; const q = (1 - d) * a;
    if (f_umbral(x, y) < q * 1.8) B[y * 320 + x] = f_mezcla(B[y * 320 + x], c, 0.2 + q * 0.7);
  }
}

// casi quietos, cúmulos de tres tonos a tres velocidades y pájaros (de día). o.hor; o.modo 'dia' | 'alba' | 'noche';
// o.luna [x, y, r]; o.sol [x, y, r]; o.cumulos (n); o.aves (n); o.x0, o.x1 (solo esas columnas: para una ventana)
const F_CIELOS = Object.fromEntries(Object.entries({
  dia: [[0, '#3a86d8'], [0.2, '#4a9ee6'], [0.42, '#6cb6ee'], [0.64, '#8cc6f0'], [0.84, '#acd6f0'], [0.95, '#d4e6e4']],
  alba: [[0, '#6a94cc'], [0.25, '#8ab0dc'], [0.5, '#b0cce0'], [0.72, '#e4d8c4'], [0.88, '#f6d0a0'], [0.96, '#fce0b0']],
  noche: [[0, '#0a0e28'], [0.3, '#10163a'], [0.58, '#182046'], [0.82, '#222c58'], [0.94, '#2e3866']],
}).map(([k, v]) => [k, v.map(([f, c]) => [f, hex(c)])]));

const F_NUBES = Object.fromEntries(Object.entries({ dia: ['#a4cce8', '#d6eaf8', '#ffffff'], alba: ['#c8a8a8', '#f0d4c4', '#fff4e4'], noche: ['#161c40', '#242c56', '#343e70'] }).map(([k, v]) => [k, v.map(hex)]));

function f_cielo(R, t, o = {}) {
  const B = R.buf, hor = o.hor ?? 100, modo = o.modo ?? 'dia', P = F_CIELOS[modo], tr = 3, lim = P.map(([f]) => Math.round(f * hor)), xa = o.x0 ?? 0, xb = o.x1 ?? 319;
  const atom = (x, y) => x > 272 && y < 48;
  for (let y = 0; y < hor; y++) {
    let i = 0; while (i + 1 < P.length && y >= lim[i + 1]) i++;
    let a = P[i][1], b = -1, p = 0;
    if (i + 1 < P.length && y >= lim[i + 1] - tr) { b = P[i + 1][1]; p = (y - lim[i + 1] + tr + 0.5) / (2 * tr); }
    else if (i > 0 && y < lim[i] + tr) { b = a; a = P[i - 1][1]; p = (y - lim[i] + tr + 0.5) / (2 * tr); }
    const f = y * 320; for (let x = xa; x <= xb; x++) B[f + x] = b >= 0 && f_umbral(x, y) < p ? b : a;
  }
  const dentro = (x, y) => x >= xa && x <= xb && y >= 0 && y < hor;
  if (modo === 'noche') {
    for (let k = 0; k < 110; k++) { const x = Math.round(h(k, 1, 581) * 319), y = Math.round(h(k, 2, 581) ** 1.3 * (hor - 4)); if (atom(x, y) || !dentro(x, y)) continue; const tw = Math.sin(t * (1.3 + h(k, 3, 581) * 2.4) + k * 1.7);
      if (tw > -0.6) B[y * 320 + x] = tw > 0.5 ? F.blanco : hex('#8a94c4'); if (k % 13 === 0 && tw > 0.7) for (const [i, j] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) if (dentro(x + i, y + j)) R.pset(x + i, y + j, hex('#6a74a8')); }
    // la Vía Láctea: un polvo de estrellas tenue en diagonal
    for (let k = 0; k < 260; k++) { const u = h(k, 4, 582), x = Math.round(u * 330 - 5), y = Math.round(hor * 0.15 + u * hor * 0.5 + (h(k, 5, 582) - 0.5) * 18); if (dentro(x, y) && !atom(x, y)) B[y * 320 + x] = f_mezcla(B[y * 320 + x], hex('#5a64a0'), 0.5); }
    if (o.luna) { const [lx, ly, lr] = o.luna;
      for (let y = ly - lr - 6; y <= ly + lr + 6; y++) for (let x = lx - lr - 6; x <= lx + lr + 6; x++) { if (!dentro(x, y)) continue; const d = Math.hypot(x - lx, y - ly);
        if (d <= lr) { const c = Math.hypot(x - lx + lr * 0.35, y - ly + lr * 0.3) < lr * 0.45 ? hex('#fffbe8') : (h(x, y, 583) < 0.16 || d > lr - 0.8) ? hex('#c8c0a4') : hex('#f2ead0'); B[y * 320 + x] = c; }
        else if (d < lr + 6 && f_umbral(x, y) < (lr + 6 - d) / 9) B[y * 320 + x] = f_mezcla(B[y * 320 + x], hex('#f2ead0'), 0.22); }
      R.pset(lx + 2, ly + 1, hex('#d0c8ac')); R.pset(lx - 1, ly + 2, hex('#d0c8ac')); R.pset(lx + 1, ly - 2, hex('#d8d0b4')); }
    { const k = Math.floor(t / 6), u = (t % 6) / 0.6; if (u < 1) { const x0 = 40 + h(k, 1, 584) * 180, y0 = 24 + h(k, 2, 584) * hor * 0.25; for (let i = 0; i < 8; i++) { const x = Math.round(x0 + u * 50 - i * 1.6), y = Math.round(y0 + u * 16 - i * 0.5); if (dentro(x, y) && !atom(x, y)) R.pset(x, y, i < 2 ? F.blanco : hex('#8a94c4')); } } }
  } else if (o.sol) {
    const [sx, sy, sr] = o.sol, R2 = sr + 12;
    for (let y = Math.max(0, sy - R2); y <= Math.min(hor - 1, sy + R2); y++) for (let x = Math.max(xa, sx - R2); x <= Math.min(xb, sx + R2); x++) { const d = Math.hypot(x - sx, y - sy); if (d <= sr || d > R2) continue; const q = 1 - (d - sr) / (R2 - sr); if (f_umbral(x, y) < q * q) B[y * 320 + x] = f_mezcla(B[y * 320 + x], hex('#fff8dc'), 0.45); }
  }
  const cn = F_NUBES[modo];
  for (let k = 0; k < 3; k++) { const w = 40 + Math.round(h(k, 5, 585) * 40), x0 = ((h(k, 6, 585) * 440 + t * (0.6 + k * 0.3)) % 480) - 90, y = Math.max(22, Math.round(hor * (0.2 + k * 0.13)));
    for (let i = 0; i < w; i++) { const x = Math.round(x0 + i); if (!dentro(x, y) || atom(x, y) || h(i >> 2, k, 586) < 0.25) continue; const e = Math.sin(i / w * Math.PI); R.pset(x, y, e > 0.35 ? cn[1] : cn[0]); if (e > 0.6 && i % 4 && dentro(x + 3, y - 1)) R.pset(x + 3, y - 1, cn[2]); } }
  const n = o.cumulos ?? 4;
  for (let k = n - 1; k >= 0; k--) { const cerca = k < 2, w = cerca ? 26 + k * 10 : 12 + ((k * 7) % 9), v = cerca ? 3.2 + k * 1.3 : 1.2 + k * 0.3, y = Math.round(cerca ? Math.max(34, hor * 0.36) + k * hor * 0.13 : Math.max(30, hor * (0.5 + (k - 2) * 0.09))), x = ((h(k, 7, 585) * 470 + t * v) % 500) - 90;
    f_nube(R, Math.round(x), y, w, k, cn, xa, xb, hor); }
  if (o.sol) { const [sx, sy, sr] = o.sol; R.disco(sx, sy, sr + 1, hex('#fff0b0')); R.disco(sx, sy, sr, hex('#ffe070')); R.disco(sx - Math.round(sr / 3), sy - Math.round(sr / 3), Math.max(1, Math.round(sr / 3)), hex('#fffcec')); }
  if (modo !== 'noche') for (let k = 0; k < (o.aves ?? 3); k++) { const v = 9 + k * 3, x = Math.round(((h(k, 8, 587) * 400 + t * v) % 420) - 50), y = Math.round(hor * 0.3 + k * 7 + Math.sin(t * 0.7 + k) * 3), al = Math.floor(t * 6 + k * 2) % 3;
    if (!dentro(x, y) || atom(x, y)) continue; const c = hex('#2a2a3a'); R.pset(x, y, c); R.pset(x - 1, y - (al === 0 ? 1 : 0), c); R.pset(x + 1, y - (al === 0 ? 1 : 0), c); R.pset(x - 2, y - (al === 1 ? 0 : al === 0 ? 2 : 1), c); R.pset(x + 2, y - (al === 1 ? 0 : al === 0 ? 2 : 1), c); }
}

// un cúmulo de tres tonos (sombra abajo, cuerpo, luz arriba) con la base plana, recortado a las columnas xa–xb
function f_nube(R, cx, cy, w, sem, c, xa = 0, xb = 319, hor = 180) {
  const n = 4 + Math.round(w / 14), bolas = [];
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n - 0.5, r = w * (0.14 + 0.16 * Math.cos(u * Math.PI) + 0.07 * h(i, sem, 588)); bolas.push([cx + u * w * 0.86, cy - r * 0.45 + (h(i, sem, 589) - 0.5) * w * 0.06, r]); }
  R.recorte([xa, 0, xb, hor - 1]);
  for (const [x, y, r] of bolas) R.disco(Math.round(x), Math.round(y + 1), Math.round(r), c[0]);
  for (const [x, y, r] of bolas) R.disco(Math.round(x), Math.round(y), Math.round(r), c[1]);
  for (const [x, y, r] of bolas) R.disco(Math.round(x - 1), Math.round(y - 2), Math.round(r * 0.7), c[2]);
  const y0 = Math.round(cy + w * 0.08); R.linea(Math.round(cx - w * 0.47), y0, Math.round(cx + w * 0.47), y0, c[0]); R.linea(Math.round(cx - w * 0.4), y0 - 1, Math.round(cx + w * 0.4), y0 - 1, c[1]);
  R.recorte(null);
}

// tablas horizontales de chilla (las de las casas de Texas): cada hilada de 3 px con su luz arriba, su sombra debajo del
// solape, vetas y algún nudo; c = [cuerpo, sombra, luz]; sem cambia las vetas
function f_tablas(R, x0, y0, x1, y1, c, sem = 0, paso = 3) {
  const B = R.buf, [cc, cs, cl] = c;
  for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) { const j = (y - y0) % paso, fila = ((y - y0) / paso) | 0;
    for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) {
      let col = j === 0 ? cl : j === paso - 1 ? cs : cc;
      if (j > 0 && j < paso - 1) { const v = h((x / 5) | 0, fila, 590 + sem); if (v < 0.12) col = cs; else if (v > 0.93) col = cl; }
      if ((x - x0 + fila * 23) % 61 === 0 && j < paso - 1) col = cs;   // la junta entre dos tablas
      B[y * 320 + x] = col;
    } }
}

// tablas verticales (suelos vistos de frente, paredes de granero, puertas): c = [cuerpo, sombra, luz]; ancho de tabla w
function f_tablasV(R, x0, y0, x1, y1, c, w = 5, sem = 0) {
  const B = R.buf, [cc, cs, cl] = c;
  for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) { const j = (x - x0) % w, tb = ((x - x0) / w) | 0;
    for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) { let col = j === 0 ? cs : j === 1 ? cl : cc; const v = h(tb, (y / 4) | 0, 591 + sem); if (j > 1 && v < 0.1) col = cs; if ((y - y0 + tb * 17) % 47 === 0) col = cs; B[y * 320 + x] = col; } }
}

// un vecino pequeño de fondo (9 px): sombrero, cara, ropa y piernas que andan; cols [ropa, pantalón, sombrero]
function f_paseante(R, x, y, t, cols, dir = 1, anda = true, k = 0) {
  const p = anda ? Math.floor(t * 5 + k) % 2 : 0, [ro, pa, so] = cols; x = Math.round(x); y = Math.round(y);
  R.pset(x - 1 + p, y, pa); R.pset(x + 1 - p, y, pa); R.pset(x - 1 + p, y - 1, pa); R.pset(x + 1 - p, y - 1, pa); R.rect(x - 1, y - 2, x + 1, y - 2, pa);
  R.rect(x - 1, y - 6, x + 1, y - 3, ro); R.pset(x + (dir > 0 ? -2 : 2), y - 5 + p, ro); R.pset(x + (dir > 0 ? 2 : -2), y - 4, ro);
  R.rect(x - 1, y - 8, x + 1, y - 7, F.piel); R.pset(x + dir, y - 7, F.piel); R.rect(x - 2, y - 9, x + 2, y - 9, so); R.rect(x - 1, y - 10, x + 1, y - 10, so);
}

// un caballo de tiro de perfil (24 px de largo) con la cola que se espanta las moscas y la oreja que se mueve; dir 1
// mira a la derecha; col [capa, sombra, crin]
function f_caballo(R, x, y, t, dir = 1, col = [hex('#8a5a34'), hex('#5e3a22'), hex('#2e1e14')]) {
  const [c, s, m] = col, ps = (dx, dy, cc) => R.pset(Math.round(x + dx * dir), Math.round(y + dy), cc), rr = (a, b, d, e, cc) => { for (let j = b; j <= e; j++) for (let i = a; i <= d; i++) ps(i, j, cc); };
  const cola = Math.sin(t * 2.3) * 1.5, oreja = Math.sin(t * 1.7) > 0.8 ? 1 : 0, cab = Math.sin(t * 0.6) > 0.7 ? 2 : 0;
  for (const [lx, fase] of [[-8, 0], [-6, 1], [5, 0], [7, 1]]) { rr(lx, -6, lx, -1, fase ? s : c); ps(lx, 0, F.k); }   // las patas con los cascos
  rr(-10, -13, 7, -7, c); rr(-10, -8, 7, -7, s); rr(-9, -14, 5, -14, c); rr(-11, -12, -11, -8, c); for (let i = -8; i < 6; i += 3) ps(i, -12, hex('#9a6a40'));   // el cuerpo con su luz
  rr(-6, -13, 2, -11, hex('#3a2a20')); rr(-6, -10, 2, -10, hex('#6a5a3a'));   // la collera y los tirantes
  rr(6, -18 + cab, 9, -12 + cab, c); rr(8, -20 + cab, 13, -16 + cab, c); rr(12, -17 + cab, 14, -16 + cab, s); ps(10, -19 + cab, F.k); ps(14, -16 + cab, F.k);   // el cuello y la cabeza
  ps(8, -21 - oreja + cab, c); ps(9, -21 + cab, s); for (let j = -19; j <= -13; j++) ps(6, j + cab, m);   // la oreja y la crin
  for (let i = 0; i < 6; i++) ps(-11 - Math.round(i * 0.3 + (i > 2 ? cola * (i - 2) / 3 : 0)), -12 + i, m);   // la cola
}

// un carro de granja de perfil: la caja de tablas con su carga de sacos, dos ruedas de radios con llanta de hierro y la
// lanza; x: el centro de la caja; y: el suelo
function f_carro(R, x, y, o = {}) {
  const { rect, pset, disco, linea } = R;
  for (const [wx, r] of [[x - 12, 6], [x + 10, 7]]) {   // la rueda: llanta de hierro, aro de madera, radios y cubo (se ve lo de detrás entre los radios)
    for (let a = 0; a < 64; a++) { const ca = Math.cos(a * 0.0982), sa = Math.sin(a * 0.0982); pset(Math.round(wx + ca * r), Math.round(y - r + sa * r), F.hierroS); pset(Math.round(wx + ca * (r - 1)), Math.round(y - r + sa * (r - 1)), sa < 0 ? F.tablaL : F.tablaS); }
    for (let a = 0; a < 8; a++) linea(wx, y - r, Math.round(wx + Math.cos(a * 0.785) * (r - 1)), Math.round(y - r + Math.sin(a * 0.785) * (r - 1)), a < 4 ? F.tablaS : F.tabla); disco(wx, y - r, 1, F.hierro); pset(wx, y - r, F.metal); }
  rect(x - 20, y - 16, x + 18, y - 9, F.tablaD); f_tablas(R, x - 19, y - 15, x + 17, y - 10, [F.tabla, F.tablaS, F.tablaL], 7, 2); rect(x - 20, y - 9, x + 18, y - 9, F.tablaD);
  if (o.carga !== false) for (let i = 0; i < 4; i++) { const sx = x - 16 + i * 8; disco(sx + 3, y - 19, 4, hex('#b8a47a')); disco(sx + 2, y - 20, 3, hex('#d4c49a')); pset(sx + 3, y - 23, hex('#8a7a5a')); }
  linea(x + 18, y - 11, x + 30, y - 9, F.tablaD);
}

// una gallina que picotea (k: cuál; col: blanca o pinta)
function f_gallina(R, x, y, t, k = 0, col = F.blancaL) {
  const pic = Math.sin(t * 3 + k * 2.1) > 0.4, d = k % 2 ? 1 : -1; x = Math.round(x); y = Math.round(y);
  R.rect(x - 2, y - 3, x + 1, y - 1, col); R.pset(x - 3 * d - (d > 0 ? 0 : 1), y - 3, col); R.pset(x - 2, y - 1, f_mezcla(col, F.k, 0.3));
  const hx = x + (pic ? 2 : 2) * d, hy = pic ? y - 1 : y - 4; R.pset(hx, hy, col); R.pset(hx + d, hy, F.ocre); R.pset(hx, hy - 1, F.rojoG); R.pset(x - 1, y, F.ocre); R.pset(x, y, F.ocre);
}

// un perro de granja sentado (11 px) que mueve la cola; o.mira: levanta el hocico al cielo y ladra (el vaho)
function f_perro(R, x, y, t, dir = 1, o = {}) {
  const ps = (dx, dy, c) => R.pset(Math.round(x + dx * dir), Math.round(y + dy), c), c = hex('#a8784a'), s = hex('#6e4a2e'), l = hex('#e8d4b0'), mira = o.mira ? 1 : 0;
  for (let j = -6; j <= -1; j++) for (let i = -3; i <= 1; i++) ps(i, j, j > -3 && i < 0 ? s : c); ps(-4, -1, c); ps(-4, 0, s); ps(0, 0, s); ps(1, 0, c); ps(-1, 0, c);   // el cuerpo sentado
  for (let i = 0; i < 3; i++) ps(1, -4 + i, l);   // el pecho claro
  const hy = -9 - mira; for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) ps(i, hy + j, c); ps(3, hy + 1 - mira, c); ps(4, hy + 1 - mira, s); ps(4, hy + 2 - mira, F.k); ps(1, hy, F.k); ps(0, hy - 1, s);   // la cabeza y la oreja
  const cola = Math.floor(t * 6) % 2; ps(-5, -2 - cola, c); ps(-6, -3 - cola, c);
  if (o.mira && Math.floor(t * 2) % 2) { ps(5, hy - 2, hex('#c8d0e0')); ps(6, hy - 3, hex('#9aa4c0')); }
}

// el dirigible de 1897 (52 px de largo a s = 1): el puro de lona con la luz de la luna arriba, las costuras y las
// costillas, las aletas de cola, la barquilla colgada de sus cables con tres ventanitas encendidas, dos alas que baten y
// la hélice que gira; el foco en la proa de la barquilla. o.s escala; o.inclina (radianes, morro abajo > 0); o.tiembla
// (0–1, se bambolea al caer). Devuelve [x, y] del foco
function f_dirigible(R, x, y, t, o = {}) {
  const s = o.s ?? 1, an = (o.inclina ?? 0) + Math.sin(t * 0.9) * 0.025 + (o.tiembla ? Math.sin(t * 13) * 0.06 * o.tiembla : 0), ca = Math.cos(an), sa = Math.sin(an), B = R.buf;
  const P = (lx, ly) => [x + (lx * ca - ly * sa) * s, y + (lx * sa + ly * ca) * s], a = 26, b = 7;
  const COL = { l: hex('#bcb4a4'), c: hex('#8a8478'), s: hex('#5a5662'), d: hex('#3a3844'), cost: hex('#6a6470'), k: hex('#16141c') };
  // las aletas de cola (detrás del puro)
  for (const sg of [-1, 1]) R.poligono([P(-19, sg * 4), P(-28, sg * 10), P(-31, sg * 10), P(-27, sg * 2)].map(([u, v]) => [Math.round(u), Math.round(v)]), sg < 0 ? COL.c : COL.s);
  // el puro: se recorre su caja y se colorea por la posición en él (luz arriba, sombra abajo, costillas, costuras)
  const R2 = (a + 2) * s; for (let yy = Math.floor(y - R2); yy <= Math.ceil(y + R2); yy++) for (let xx = Math.floor(x - R2); xx <= Math.ceil(x + R2); xx++) {
    if (xx < 0 || xx > 319 || yy < 0 || yy > 179 || (xx > 274 && yy < 48)) continue;
    const dx = (xx - x) / s, dy = (yy - y) / s, lx = dx * ca + dy * sa, ly = -dx * sa + dy * ca, bb = b * (lx < 0 ? 1 - 0.18 * (-lx / a) ** 2 : 1);
    const e = (lx / a) ** 2 + (ly / bb) ** 2; if (e > 1) continue;
    const v = ly / bb; let c = e > 0.86 ? COL.k : v < -0.55 ? COL.l : v < 0.05 ? COL.c : v < 0.6 ? COL.s : COL.d;
    if (e <= 0.86) { if (Math.abs(((lx + 40) % 6) - 3) < 0.5 && v > -0.75) c = v < 0 ? COL.cost : COL.d; if (Math.abs(v + 0.25) < 0.09 || Math.abs(v - 0.4) < 0.08) c = f_mezcla(c, COL.k, 0.3); if (lx > a * 0.72 && v < -0.2 && e > 0.5) c = hex('#e4dccc'); }
    B[yy * 320 + xx] = c;
  }
  // los cables y la barquilla
  const g0 = P(-6, b + 5), g1 = P(10, b + 5); for (const [u0, u1] of [[-8, -6], [-2, -1], [4, 4], [10, 10]]) { const [p, q] = P(u0, b - 1), [p2, q2] = P(u1, b + 4); R.linea(Math.round(p), Math.round(q), Math.round(p2), Math.round(q2), COL.d); }
  R.poligono([P(-8, b + 4), P(12, b + 4), P(10, b + 8), P(-6, b + 8)].map(([u, v]) => [Math.round(u), Math.round(v)]), hex('#4a3426'));
  R.linea(Math.round(P(-8, b + 4)[0]), Math.round(P(-8, b + 4)[1]), Math.round(P(12, b + 4)[0]), Math.round(P(12, b + 4)[1]), hex('#7a5a3a'));
  for (let i = 0; i < 3; i++) { const [p, q] = P(-3 + i * 5, b + 6); R.pset(Math.round(p), Math.round(q), Math.sin(t * 3 + i) > -0.8 ? F.luz : F.luzS); R.pset(Math.round(p) + 1, Math.round(q), F.luzS); }
  // las alas que baten y la hélice que gira
  const bate = Math.sin(t * 5) * 2.5; for (const sg of [-1, 1]) { const [p, q] = P(2, b + 5), [p2, q2] = P(2 + sg * 3, b + 5 + bate - 6); R.linea(Math.round(p), Math.round(q), Math.round(p2 - sg * 6), Math.round(q2), COL.c); R.linea(Math.round(p + 1), Math.round(q), Math.round(p2 - sg * 5), Math.round(q2 + 1), COL.s); }
  { const [hx, hy] = P(-10, b + 6), f = Math.floor(t * 14) % 3; if (f === 0) R.linea(Math.round(hx), Math.round(hy - 3 * s), Math.round(hx), Math.round(hy + 3 * s), COL.d); else if (f === 1) { R.pset(Math.round(hx - 1), Math.round(hy - 2), COL.d); R.pset(Math.round(hx + 1), Math.round(hy + 2), COL.d); R.pset(Math.round(hx), Math.round(hy), COL.d); } else { R.pset(Math.round(hx + 1), Math.round(hy - 2), COL.d); R.pset(Math.round(hx - 1), Math.round(hy + 2), COL.d); R.pset(Math.round(hx), Math.round(hy), COL.d); } }
  // el foco: la lámpara que deslumbra con su halo
  const [fx, fy] = P(13, b + 6); const xf = Math.round(fx), yf = Math.round(fy);
  if (o.foco !== null) { for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (i * i + j * j <= 9 && f_umbral(xf + i, yf + j) < 0.5) R.pset(xf + i, yf + j, f_mezcla(R.pget(xf + i, yf + j), F.luzL, 0.6)); R.rect(xf - 1, yf - 1, xf + 1, yf, F.luzL); R.pset(xf, yf, F.blanco); }
  return [xf, yf];
}

// el haz del foco del dirigible hasta el suelo, con su charco de luz (el que barre los campos)
function f_foco(R, [fx, fy], [tx, ty], fuerza = 0.5) { f_haz(R, fx, fy, tx, ty, 13, hex('#fff6c8'), fuerza); f_charcoLuz(R, tx, ty, 18, 5, hex('#fff2c0'), fuerza); }

// un molino de Texas (de aspas de chapa): la torre de madera de cuatro patas que se estrecha, los travesaños, las
// cruces de tirantes y la escalerilla, la plataforma, la cabeza con la rueda de 18 aspas en tres cuartos (la luz cambia
// con el giro de cada aspa), los dos aros, la cola con su veleta y la varilla de la bomba que sube y baja. cx: el eje;
// base: el suelo; hy: la altura del eje; r: el radio de la rueda. o.giro (el ángulo, en radianes); o.roto 0–1 (tras el
// choque: faltan aspas, otras torcidas, la cola caída); o.noche (colores apagados); o.cola (1: la cola a la derecha)
function f_molino(R, cx, base, hy, r, t, o = {}) {
  const { linea, pset, rect, poligono } = R, alto = base - hy, wb = Math.round(alto * 0.26), wt = Math.max(3, Math.round(r * 0.16)), roto = o.roto ?? 0, n = o.noche;
  const M = n ? [hex('#4a4038'), hex('#2e2826'), hex('#6a5e52')] : [F.tabla, F.tablaD, F.tablaL], CH = n ? [hex('#5a6070'), hex('#3a3e4a'), hex('#8a92a4'), hex('#22242c')] : [F.metal, F.metalS, F.metalL, hex('#3a4250')];
  const xi = (y, sg, k = 1) => Math.round(cx + sg * (wt + (wb - wt) * (y - hy - 6) / (alto - 6)) * k);
  // las patas de atrás (más oscuras y más juntas), luego los travesaños y tirantes, luego las de delante
  for (const sg of [-1, 1]) linea(xi(hy + 6, sg, 0.7), hy + 6, xi(base, sg, 0.7), base - 3, M[1]);
  const tramos = 5; for (let i = 0; i <= tramos; i++) { const y = Math.round(hy + 8 + (alto - 10) * i / tramos); linea(xi(y, -1), y, xi(y, 1), y, M[1]); if (i < tramos) { const y2 = Math.round(hy + 8 + (alto - 10) * (i + 1) / tramos); linea(xi(y, -1), y, xi(y2, 1), y2, M[1]); linea(xi(y, 1), y, xi(y2, -1), y2, n ? M[1] : hex('#8a6a48')); } }
  for (const sg of [-1, 1]) { linea(xi(hy + 6, sg), hy + 6, xi(base, sg), base, M[1]); linea(xi(hy + 6, sg) + (sg < 0 ? 1 : -1), hy + 6, xi(base, sg) + (sg < 0 ? 1 : -1), base, sg < 0 ? M[2] : M[0]); }
  for (let y = hy + 12; y < base - 2; y += 4) { const xa = xi(y, -1) + 2; linea(xa, y, xa + 2, y, M[2]); }   // la escalerilla
  for (const sg of [-1, 1]) { const xb = xi(base, sg); rect(xb - 2, base - 1, xb + 2, base, hex(n ? '#3a3632' : '#7a746a')); }   // las zapatas
  rect(cx - wt - 3, hy + 5, cx + wt + 3, hy + 7, M[1]); rect(cx - wt - 2, hy + 5, cx + wt + 2, hy + 5, M[2]);   // la plataforma
  // la varilla de la bomba (sube y baja con el giro)
  const g = o.giro ?? t * 2, vb = Math.round(Math.sin(g) * 1.5); linea(cx, hy + 4 + vb, cx, base - 6 + vb, CH[1]); pset(cx + 1, hy + 10 + vb, CH[2]);
  // la cola con la veleta (cae torcida si está roto)
  const dc = o.cola ?? 1, caida = roto > 0.5 ? 9 : 0; linea(cx, hy, cx + dc * r * 1.4, hy - 2 + caida, CH[3]); linea(cx, hy + 1, cx + dc * r * 1.4, hy - 1 + caida, CH[1]);
  { const vx = Math.round(cx + dc * r * 1.4), vh = Math.round(r * 0.45); poligono([[vx, hy - 2 - vh + caida], [vx + dc * Math.round(r * 0.5), hy - 2 - vh * 0.8 + caida], [vx + dc * Math.round(r * 0.5), hy - 2 + vh * 0.8 + caida], [vx, hy - 2 + vh + caida]], CH[0]);
    linea(vx, hy - 2 - vh + caida, vx, hy - 2 + vh + caida, CH[3]); for (let k = 1; k < 3; k++) linea(vx + dc * Math.round(r * 0.17 * k), hy - 1 - vh + caida + k, vx + dc * Math.round(r * 0.17 * k), hy - 3 + vh + caida - k, CH[1]); }
  rect(cx - 3, hy - 2, cx + 4, hy + 3, CH[3]); rect(cx - 2, hy - 1, cx + 3, hy + 1, CH[1]);   // la caja de engranajes
  // la rueda en tres cuartos: 18 aspas (cuadriláteros) entre 0,28 r y r; los aros
  const rx = 0.62, NA = 18, el = (rad, a) => [Math.round(cx - 3 + Math.cos(a) * rad * rx), Math.round(hy + Math.sin(a) * rad)];
  for (let k = 0; k < NA; k++) {
    if (roto > 0 && h(k, 1, 592) < roto * 0.55) continue;
    const a = g + k * 2 * Math.PI / NA + (roto > 0 && h(k, 2, 592) < roto * 0.5 ? 0.25 : 0), w = 0.12, l = Math.cos(a * 2 + 0.6);
    const r1 = roto > 0 && h(k, 3, 592) < roto * 0.4 ? r * 0.7 : r;
    poligono([el(r * 0.28, a - w * 0.6), el(r1, a - w), el(r1, a + w), el(r * 0.28, a + w * 0.6)], l > 0.3 ? CH[2] : l > -0.4 ? CH[0] : CH[1]);
    linea(...el(r * 0.28, a + w * 0.6), ...el(r1, a + w), CH[3]);
  }
  for (const f of [1, 0.62]) for (let i = 0; i < 90; i++) { const a = i / 90 * Math.PI * 2; if (roto > 0 && f === 1 && Math.abs(Math.sin(a * 1.5 + 1)) < roto * 0.4) continue; pset(...el(r * f, a), i < 45 ? CH[3] : CH[1]); }
  R.disco(cx - 3, hy, 2, CH[3]); pset(cx - 3, hy - 1, CH[2]);
}

// el borde de leyenda: como un grabado viejo, un viñeteado sepia tramado que entra desde los lados, el marco doble y
// adornos simétricos en las esquinas (volutas y un rombo); deja libres la barra del año y la zona de Atom. a 0–1
function f_leyenda(R, a) {
  if (a <= 0) return; const B = R.buf, sep = F.sepia, sl = F.sepiaL;
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    if ((x > 270 && y < 50) || (x < 176 && y < 22)) continue;
    const d = Math.min(x, 319 - x, (179 - y) * 1.4), q = (1 - d / 26) * a; if (q <= 0) continue;
    if (f_umbral(x, y) < q) B[y * 320 + x] = f_mezcla(B[y * 320 + x], sep, 0.55 + q * 0.3);
  }
  if (a < 0.4) return; const c = f_mezcla(sep, sl, (a - 0.4) / 0.6), m = 5;
  const lin = (x0, y0, x1, y1) => { for (const [ux, uy] of [[0, 0]]) R.linea(x0 + ux, y0 + uy, x1 + ux, y1 + uy, (x, y) => ((x > 270 && y < 50) || (x < 176 && y < 22) ? null : c)); };
  lin(m, 26, m, 179 - m); lin(319 - m, 54, 319 - m, 179 - m); lin(m, 179 - m, 319 - m, 179 - m);
  lin(m + 3, 30, m + 3, 176 - m); lin(316 - m, 58, 316 - m, 176 - m); lin(m + 3, 176 - m, 316 - m, 176 - m);
  // los remates de arriba de los dos lados: una voluta que cierra cada filete
  for (const [ex, ey, sg] of [[m, 26, 1], [319 - m, 54, -1]]) { for (let i = 0; i < 9; i++) { const an = Math.PI + i / 8 * Math.PI * 1.4; R.pset(Math.round(ex + sg * (1.5 + Math.cos(an) * 1.5 * -sg)), Math.round(ey - 2 + Math.sin(an) * 2), c); } R.pset(ex + sg * 3, ey + 4, c); R.pset(ex + sg * 3, ey + 3, sl); }
  // las volutas de las esquinas de abajo y los rombos de los lados (simétricos)
  for (const [ex, sg] of [[m + 3, 1], [316 - m, -1]]) { const ey = 176 - m; for (let i = 0; i < 8; i++) { const an = i / 8 * Math.PI * 1.5; R.pset(Math.round(ex + sg * (6 + Math.cos(an) * 3)), Math.round(ey - 6 + Math.sin(an) * 3), c); } R.pset(ex + sg * 6, ey - 6, c); R.linea(ex, ey - 3, ex + sg * 3, ey, c); }
  for (const ex of [m + 1, 318 - m - 1]) { const ey = 110; R.pset(ex, ey - 3, c); R.pset(ex - 1, ey - 1, c); R.pset(ex + 1, ey - 1, c); R.pset(ex - 2, ey + 1, c); R.pset(ex + 2, ey + 1, c); R.pset(ex, ey + 2, sl); R.pset(ex, ey, sl); }
}

// el dirigible de la pradera: dónde va según o.dirigible (0–1) y a dónde apunta su foco (barre solo, o o.foco)
function f_dirPradera(R, t, o, y0, suelo, s = 1) {
  if (o.dirigible == null) return null; const u = Math.max(0, Math.min(1, o.dirigible)), x = Math.round(lerp(-40, 360, u)), y = Math.round(y0 + Math.sin(u * 5) * 3);
  return { x, y, s, foco: o.foco ?? [x + 16 + Math.sin(t * 0.9) * 46, suelo] };
}

function f_pradera(R, t, o, cam) {
  const { rect, pset, disco, linea, poligono } = R, LUZ = [F.luz, F.luzL, F.luzS];
  const dg = f_dirPradera(R, t, o, cam === 'cerca' ? 58 : 60, cam === 'cerca' ? 124 : 154, cam === 'cerca' ? 1.1 : 1);
  if (cam === 'cerca') {
    // ── EL PORCHE DE CERCA
    const hor = 122;
    f_cielo(R, t, { hor, modo: 'noche', luna: [178, 34, 7], cumulos: 3 });
    // el campo lejano (lomas, trigo en filas, la cerca de alambre) y el porche: dos capas fijas
    f_pegar(R, 'aur-porche-lejos', () => {
      for (let x = 0; x < 320; x++) { const yc = Math.round(hor - 5 - 3 * Math.sin(x * 0.03 + 1) - 2 * Math.sin(x * 0.09)); for (let y = yc; y < hor + 2; y++) pset(x, y, y < yc + 2 ? hex('#3a4a3a') : hex('#2e3a2e')); }
      for (let y = hor + 2; y < 152; y++) for (let x = 90; x < 320; x++) { const fila = (y - hor) % 4; pset(x, y, fila === 0 ? F.trigoS : h(x >> 1, y, 600) < 0.2 ? F.trigoL : F.trigo); }
      for (let x = 100; x < 320; x += 18) { rect(x, 118, x, 126, F.tablaD); } for (const y of [120, 123]) for (let x = 96; x < 320; x++) if ((x + y) % 3) pset(x, y + Math.round(Math.sin(x * 0.2) * 0.5), F.grisS);
      for (let k = 0; k < 6; k++) { const ax = 130 + k * 34, ay = hor - 6 - (k % 2); rect(ax, ay - 3, ax + 1, ay, hex('#2a3a2a')); disco(ax, ay - 5, 3, hex('#2e3e2e')); }   // árboles lejanos
      f_noche(R, hor - 12, 160, [], 0.62);
    }, 100, 160);
    // el haz del foco cae sobre el campo lejano (antes que el porche, que lo tapa)
    if (dg) { const fp = f_dirigible(R, dg.x, dg.y, t, { s: dg.s }); f_foco(R, fp, [dg.foco[0], Math.max(126, Math.min(150, dg.foco[1]))], 0.45); dg.lampara = fp; }
    // el trigo lejano se mece: espigas claras que van y vienen
    for (let k = 0; k < 90; k++) { const x = 96 + Math.round(h(k, 1, 601) * 224), y = hor + 3 + Math.round(h(k, 2, 601) * 26), m = Math.round(Math.sin(t * 1.6 + x * 0.05) * 1); pset(x + m, y, hex('#6a6448')); pset(x + m, y - 1, hex('#8a8256')); }
    f_pegar(R, 'aur-porche', () => {
      // el techo del porche en perspectiva (las vigas por debajo), de x 0 a 244
      poligono([[0, 0], [244, 0], [244, 6], [0, 26]], F.tablaD); for (let x = 0; x < 244; x += 10) linea(x, 0, x, Math.round(26 - x * 20 / 244), F.tablaS); linea(0, 26, 244, 6, F.tablaL); linea(0, 27, 244, 7, F.tablaS);
      // la pared de la casa: tablas blancas de chilla; la ventana; la puerta con su mosquitera; el zócalo
      f_tablas(R, 0, 24, 96, 150, [F.blanca, F.blancaS, F.blancaL], 3);
      linea(96, 7, 96, 150, F.blancaS); rect(97, 7, 98, 150, F.tablaD);
      rect(20, 76, 64, 114, F.tablaD); rect(22, 78, 62, 112, F.blancaL); rect(24, 80, 60, 110, F.luz); rect(41, 80, 43, 110, F.blancaL); rect(24, 94, 60, 95, F.blancaL);
      for (const [x0, x1] of [[24, 31], [53, 60]]) for (let y = 80; y <= 110; y++) for (let x = x0; x <= x1; x++) pset(x, y, (x + y) % 5 === 0 ? hex('#d8a858') : hex('#e8b868'));   // las cortinas
      rect(36, 98, 40, 110, F.luzS); disco(38, 96, 2, hex('#a85a3a')); rect(46, 104, 52, 110, F.luzS);   // dentro: una lámpara y una silla
      rect(18, 113, 66, 116, F.tablaS); rect(18, 113, 66, 113, F.blancaL);   // el alféizar
      rect(68, 114, 94, 150, F.tablaD); f_tablasV(R, 70, 116, 92, 150, [F.verdeV, F.verdeVS, hex('#5e8070')], 4, 2); rect(73, 119, 89, 136, hex('#2a3028')); for (let y = 120; y < 136; y += 2) linea(74, y, 88, y, hex('#3a443a')); pset(90, 138, F.niquel);
      // el suelo del porche: tablas que vienen hacia nosotros
      for (let y = 150; y < 180; y++) { const f = (y - 150) / 30; for (let x = 0; x < 320; x++) { const xv = (x - 160) / (0.6 + f * 0.8), tb = Math.floor((xv + 400) / 9), j = ((xv + 400) % 9 + 9) % 9;
        pset(x, y, j < 0.9 ? F.tablaD : h(tb, (y / 3) | 0, 602) < 0.12 ? F.tablaS : (y === 150 || y === 151) ? F.tablaL : F.tabla); } }
      rect(0, 150, 320, 151, F.tablaL);
      // la baranda del porche: el pasamanos, los balaustres torneados y el zócalo; el poste de la esquina
      rect(96, 134, 240, 137, F.blancaS); rect(96, 134, 240, 134, F.blancaL); rect(96, 147, 240, 149, F.blancaS);
      for (let x = 102; x < 236; x += 6) { rect(x, 138, x + 2, 146, F.blanca); rect(x + 2, 138, x + 2, 146, F.blancaS); rect(x - 1, 141, x + 3, 142, F.blanca); }
      rect(236, 6, 243, 150, F.blancaS); rect(237, 6, 240, 150, F.blanca); rect(237, 6, 237, 150, F.blancaL); rect(235, 130, 244, 133, F.blancaS);
      // la mecedora (de perfil) y la lechera, el cubo y las botas
      { const mx = 44; linea(mx - 8, 150, mx + 10, 150, F.tablaD); linea(mx - 9, 149, mx - 6, 150, F.tablaD); rect(mx - 6, 134, mx + 6, 136, F.tablaS); rect(mx + 4, 112, mx + 6, 136, F.tablaS); for (let y = 114; y < 132; y += 4) linea(mx + 4, y, mx + 6, y, F.tablaL); linea(mx - 5, 136, mx - 6, 149, F.tablaS); linea(mx + 5, 136, mx + 6, 149, F.tablaS); rect(mx - 6, 126, mx - 5, 133, F.tablaS); }
      { const lx = 214; rect(lx, 136, lx + 9, 149, F.metalS); rect(lx + 1, 136, lx + 3, 149, F.metalL); rect(lx + 2, 132, lx + 7, 135, F.metal); rect(lx + 3, 130, lx + 6, 131, F.metalS); }
      { const bx = 196; rect(bx, 142, bx + 8, 149, hex('#7a6a5a')); rect(bx, 142, bx + 8, 142, F.metalL); linea(bx, 141, bx + 4, 138, F.metalS); linea(bx + 8, 141, bx + 4, 138, F.metalS); }
      for (let j = -7; j <= 7; j++) for (let i = -9; i <= 9; i++) { const e = (i / 9) ** 2 + (j / 7) ** 2; if (e <= 1) pset(14 + i, 44 + j, e > 0.75 ? F.metalS : (i + j) % 5 === 0 ? F.metalL : F.metal); } rect(13, 36, 15, 37, F.hierro);   // la tina de lavar colgada
      for (let i = 0; i < 8; i++) { const a = i / 7 * Math.PI; pset(Math.round(81 + Math.cos(a) * 3), Math.round(110 - Math.sin(a) * 3), F.hierroL); }   // la herradura sobre la puerta
      linea(62, 150, 66, 118, F.tablaL); for (let i = -3; i <= 3; i++) linea(62 + i, 150, 63, 141, F.trigoS);   // la escoba
      rect(120, 145, 125, 149, hex('#3a2a1e')); rect(126, 143, 131, 149, hex('#3a2a1e')); rect(121, 142, 124, 144, hex('#4a3a2a')); rect(127, 140, 130, 142, hex('#4a3a2a'));
      f_noche(R, 0, 179, LUZ, 0.6);
      // la luz de la ventana y del farol sobre el suelo del porche y la pared (tramada, cálida)
      for (let y = 116; y < 180; y++) for (let x = 0; x < 200; x++) { const d1 = Math.hypot((x - 42) / 1.6, (y - 116) * 1.1), d2 = Math.hypot((x - 102) / 1.4, (y - 112) * 0.9), q = Math.max(0, 1 - d1 / 46) * 0.7 + Math.max(0, 1 - d2 / 70) * 0.6;
        const c0 = R.pget(x, y); if (q > 0 && f_umbral(x, y) < q && c0 !== F.luz && c0 !== F_VACIO) pset(x, y, f_mezcla(R.pget(x, y), F.luzS, 0.22)); }
    }, 0, 179);
    // el gato en la mecedora (respira, mueve la cola) y la mecedora que apenas se balancea
    { const gx = 40, gy = 133, cola = Math.round(Math.sin(t * 1.3) * 1.5), c = hex('#4a3e3a'), l = hex('#7a6a5a'); rect(gx - 4, gy - 3, gx + 3, gy, c); rect(gx - 3, gy - 4, gx + 2, gy - 4 + (Math.sin(t * 2) > 0 ? 0 : 1), c); rect(gx - 6, gy - 5, gx - 3, gy - 2, c); pset(gx - 6, gy - 6, c); pset(gx - 4, gy - 6, c); pset(gx - 5, gy - 4, l); pset(gx - 3, gy - 2, l);
      linea(gx + 3, gy, gx + 6, gy - 2 + cola, c); }
    // el farol colgado junto a la puerta: la llama que parpadea y su halo
    { const fx = 102, fy = 104, fl = Math.sin(t * 9) * 0.5 + Math.sin(t * 13.7) * 0.5; linea(fx, 88, fx, fy - 6, F.hierro); rect(fx - 6, 88, fx, 88, F.hierro);
      for (let j = -14; j <= 14; j++) for (let i = -14; i <= 14; i++) { const d = Math.hypot(i, j * 1.1); if (d > 14 || d < 4) continue; if (f_umbral(fx + i, fy + j) < (1 - d / 14) * (0.55 + fl * 0.1)) pset(fx + i, fy + j, f_mezcla(R.pget(fx + i, fy + j), F.luz, 0.35)); }
      rect(fx - 3, fy - 6, fx + 3, fy - 5, F.hierro); rect(fx - 3, fy + 4, fx + 3, fy + 5, F.hierro); rect(fx - 2, fy - 4, fx + 2, fy + 3, hex('#f8e8b0')); linea(fx - 3, fy - 4, fx - 3, fy + 3, F.hierro); linea(fx + 3, fy - 4, fx + 3, fy + 3, F.hierro);
      rect(fx - 1, fy - 1 - (fl > 0.4 ? 1 : 0), fx, fy + 2, F.luz); pset(fx, fy, F.blanco); pset(fx - 1, fy - 3, fl > 0 ? F.luzL : F.luz); }
    // polillas alrededor del farol y luciérnagas sobre el trigo
    for (let k = 0; k < 3; k++) { const a = t * (3 + k) + k * 2; pset(Math.round(102 + Math.cos(a) * (6 + k * 2)), Math.round(102 + Math.sin(a * 1.3) * 5), hex('#d8c8a8')); }
    for (let k = 0; k < 10; k++) { const x = Math.round(110 + h(k, 3, 603) * 200 + Math.sin(t * 0.7 + k) * 6), y = Math.round(124 + h(k, 4, 603) * 18 + Math.sin(t * 1.1 + k * 2) * 3); if (Math.sin(t * 2.5 + k * 1.9) > 0.2) { pset(x, y, hex('#e8ff8a')); if (Math.sin(t * 2.5 + k * 1.9) > 0.8) pset(x, y - 1, hex('#a8c85a')); } }
    return { suelo: 168, libre: [100, 300], farol: [102, 104], ventana: [24, 80, 60, 110], puerta: [70, 116, 92, 150], baranda: [96, 134, 240, 149], dirigible: dg ? [dg.x, dg.y] : null };
  }
  // ── LA PRADERA DE NOCHE, GENERAL
  const hor = 118;
  f_cielo(R, t, { hor, modo: 'noche', luna: [58, 38, 6], cumulos: 4 });
  // las lomas lejanas con la vía del tren y sus postes (capa de lejos)
  f_pegar(R, 'aur-pradera-lejos', () => {
    for (let x = 0; x < 320; x++) { const yc = Math.round(hor - 8 - 4 * Math.sin(x * 0.021 + 0.7) - 2 * Math.sin(x * 0.07 + 2)); for (let y = yc; y <= hor + 2; y++) pset(x, y, y === yc ? hex('#2e3a52') : y < yc + 3 ? hex('#202c3e') : hex('#1a2434')); }
    for (let x = 0; x < 320; x++) { pset(x, hor - 2, hex('#2a2e3a')); if (x % 3 === 0) pset(x, hor - 1, hex('#3a3428')); }   // el terraplén y las traviesas
    for (let x = 6; x < 320; x += 26) { linea(x, hor - 9, x, hor - 2, hex('#14182a')); pset(x - 1, hor - 8, hex('#14182a')); pset(x + 1, hor - 8, hex('#14182a')); }
    for (let k = 0; k < 4; k++) pset(30 + k * 79, hor - 6 - (k % 2) * 2, F.luzS);   // granjas lejanas
  }, hor - 16, hor + 2);
  // el tren lejano: la locomotora con su faro, el ténder y cuatro coches con ventanas encendidas; el humo se queda atrás
  { const v = 16, x0 = Math.round(380 - ((t * v + 120) % 520)), yv = hor - 3;
    for (let k = 0; k < 14; k++) { const px = x0 + 4 + k * 3 + Math.round(k * k * 0.15), py = yv - 7 - Math.round(k * 0.6 + Math.sin(k + t) * 0.6), r = 1 + Math.min(3, k >> 2); if (px > 274 && py < 48) continue; disco(px, py, r, k < 4 ? hex('#6a6a7a') : hex('#4a4e64')); if (k < 6) pset(px - 1, py - r, hex('#8a8a9a')); }
    rect(x0, yv - 5, x0 + 8, yv - 1, hex('#0c0e18')); rect(x0 + 5, yv - 8, x0 + 8, yv - 5, hex('#0c0e18')); rect(x0 + 1, yv - 8, x0 + 2, yv - 6, hex('#0c0e18')); pset(x0 - 1, yv - 3, F.luzL);
    for (let i = -6; i <= -2; i++) pset(x0 + i, yv - 3, f_mezcla(hex('#1a2434'), F.luz, 0.4 + i * 0.05));
    rect(x0 + 10, yv - 4, x0 + 15, yv - 1, hex('#0c0e18'));
    for (let c = 0; c < 4; c++) { const cx = x0 + 17 + c * 12; rect(cx, yv - 6, cx + 10, yv - 1, hex('#10121e')); for (let w = 0; w < 4; w++) pset(cx + 2 + w * 2, yv - 4, Math.sin(t * 0.5 + c + w) > -0.7 ? F.luz : F.luzS); } }
  // la granja, el granero, el álamo, la cerca y el patio (capa de cerca, pintada de día y luego de noche)
  f_pegar(R, 'aur-pradera', () => {
    // el suelo: la pradera de hierba y el trigo detrás de la cerca
    for (let y = hor - 1; y < 180; y++) for (let x = 0; x < 320; x++) { const v = h(x >> 1, y >> 1, 604);
      let c = v < 0.25 ? F.hierbaS : v > 0.85 ? F.hierbaL : F.hierba; if (x > 140 && y > 122 && y < 150) c = (y - 122) % 4 === 0 ? F.trigoS : v < 0.2 ? F.trigoS : v > 0.85 ? F.trigoL : F.trigo; pset(x, y, c); }
    // el patio de tierra pisada y el camino que sale del porche
    for (let y = 148; y < 180; y++) for (let x = 0; x < 320; x++) { const borde = 150 + (y - 148) * 0.9 + Math.sin(y * 0.7) * 2; if (x > borde && !(x < 200 && Math.abs(x - 150 - (y - 148) * 1.6) < 10)) continue; const v = h(x, y, 605);
      pset(x, y, v < 0.12 ? F.tierraS : v > 0.92 ? F.tierraL : (x + y * 3) % 11 === 0 ? F.tierraS : F.tierra); }
    for (let k = 0; k < 18; k++) { const x = Math.round(h(k, 1, 606) * 140), y = 152 + Math.round(h(k, 2, 606) * 26); rect(x, y, x + 1, y, F.grisS); pset(x, y - 1, F.grisL); }   // piedras
    // el álamo detrás de la casa
    { const ax = 116; rect(ax - 2, 102, ax + 2, 150, hex('#5a4632')); rect(ax - 2, 102, ax - 1, 150, hex('#7a6248')); linea(ax, 110, ax + 10, 98, hex('#5a4632')); linea(ax, 116, ax - 9, 104, hex('#5a4632'));
      for (let k = 0; k < 26; k++) { const bx = ax + Math.round((h(k, 1, 607) - 0.5) * 34), by = 84 + Math.round(h(k, 2, 607) * 30), r = 5 + Math.round(h(k, 3, 607) * 4); disco(bx, by + 1, r, hex('#3e5a2e')); }
      for (let k = 0; k < 26; k++) { const bx = ax + Math.round((h(k, 1, 607) - 0.5) * 34), by = 84 + Math.round(h(k, 2, 607) * 30), r = 5 + Math.round(h(k, 3, 607) * 4); disco(bx - 1, by - 1, r - 2, hex('#5a7a3a')); disco(bx - 2, by - 2, Math.max(1, r - 4), hex('#7a9a4a')); } }
    // la casa: tejado de tejamanil a dos aguas, la buhardilla, la chimenea, el porche con sus postes y escalones
    { const x0 = 18, x1 = 102, top = 104, base = 150;
      f_tablas(R, x0, top, x1, base, [F.blanca, F.blancaS, F.blancaL], 4);
      poligono([[x0 - 4, top + 1], [60, 78], [x1 + 4, top + 1]], F.teja); for (let y = 80; y < top; y += 3) for (let x = x0; x < x1; x++) if (R.pget(x, y) === F.teja) { pset(x, y, F.tejaS); if ((x + y) % 7 === 0) pset(x, y + 1, F.tejaL); }
      linea(x0 - 4, top + 1, 60, 78, F.tejaL); linea(60, 78, x1 + 4, top + 1, F.tejaS);
      rect(82, 80, 88, 96, F.ladrillo); for (let y = 81; y < 96; y += 2) linea(82, y, 88, y, F.ladrilloS); rect(81, 79, 89, 80, F.ladrilloS);
      rect(52, 86, 68, 100, F.blancaS); rect(54, 88, 66, 98, F.luz); rect(59, 88, 60, 98, F.blancaS); rect(54, 93, 66, 93, F.blancaS);   // la buhardilla
      // el porche: el tejadillo, los postes, la baranda y el suelo
      poligono([[x0 - 6, 124], [x0 - 2, 118], [x1 + 2, 118], [x1 + 6, 124]], F.tejaS); linea(x0 - 6, 124, x1 + 6, 124, F.tejaL);
      for (const [wx, wy] of [[26, 128], [76, 128]]) { rect(wx - 1, wy - 1, wx + 13, wy + 13, F.tablaD); rect(wx, wy, wx + 12, wy + 12, F.luz); rect(wx + 6, wy, wx + 6, wy + 12, F.blancaS); rect(wx, wy + 6, wx + 12, wy + 6, F.blancaS); }
      rect(50, 126, 64, 146, F.tablaD); rect(51, 127, 63, 146, F.verdeVS); rect(53, 129, 61, 136, F.luzS);
      for (const px of [x0 - 3, 44, 70, x1 + 3]) { rect(px, 124, px + 1, 146, F.blancaL); pset(px + 1, 130, F.blancaS); }
      rect(x0 - 4, 146, x1 + 4, 149, F.tablaS); rect(x0 - 4, 146, x1 + 4, 146, F.tablaL); rect(50, 150, 64, 151, F.tablaS); rect(48, 152, 66, 153, F.tablaS);
      for (let x = x0 - 3; x < x1 + 3; x += 4) if (x < 48 || x > 66) rect(x, 139, x, 145, F.blancaS); rect(x0 - 3, 138, 48, 138, F.blanca); rect(66, 138, x1 + 3, 138, F.blanca); }
    // el pajar y el carro
    { const px = 174; for (let y = 124; y < 150; y++) { const w = Math.sqrt(Math.max(0, 1 - ((150 - y) / 26) ** 2)) * 16; for (let x = Math.round(px - w); x <= px + w; x++) pset(x, y, h(x, y, 608) < 0.3 ? F.trigoS : (x + y) % 3 === 0 ? F.trigoL : F.trigo); } }
    f_carro(R, 168, 158, {});
    // el granero rojo: tejado holandés, las puertas con la cruz blanca, el pajar abierto con heno, la polea
    { const x0 = 198, x1 = 264, top = 110, base = 150, mx = 231;
      f_tablasV(R, x0, top, x1, base, [F.rojoG, F.rojoGS, F.rojoGL], 4, 3);
      poligono([[x0 - 5, top + 1], [x0 + 6, 94], [mx, 84], [x1 - 6, 94], [x1 + 5, top + 1]], F.teja); for (let y = 86; y < top; y += 3) for (let x = x0 - 4; x <= x1 + 4; x++) if (R.pget(x, y) === F.teja) pset(x, y, F.tejaS);
      linea(x0 - 5, top + 1, x0 + 6, 94, F.tejaL); linea(x0 + 6, 94, mx, 84, F.tejaL); linea(mx, 84, x1 - 6, 94, F.tejaS); linea(x1 - 6, 94, x1 + 5, top + 1, F.tejaS);
      rect(mx - 6, 98, mx + 6, 108, F.tablaD); for (let k = 0; k < 14; k++) pset(mx - 5 + (k % 11), 103 + (k % 5), k % 3 ? F.trigo : F.trigoL); linea(mx, 94, mx, 97, F.hierro);
      rect(mx - 15, 124, mx + 15, base, F.blanca); rect(mx - 13, 126, mx - 1, base, F.rojoG); rect(mx + 1, 126, mx + 13, base, F.rojoG); for (const [a, b] of [[mx - 13, mx - 1], [mx + 1, mx + 13]]) { linea(a, 126, b, base, F.blanca); linea(b, 126, a, base, F.blanca); }
      for (const [a, b] of [[x0 + 4, x0 + 12], [x1 - 12, x1 - 4]]) { rect(a, 120, b, 128, F.blanca); rect(a + 1, 121, b - 1, 127, hex('#3a2a2a')); } }
    // el molinillo de la granja y su tanque
    rect(296, 138, 316, 148, F.metalS); rect(296, 138, 316, 139, F.metalL);
    // la cerca de troncos del campo
    for (let x = 146; x < 330; x += 15) { rect(x, 140, x + 1, 156, F.tablaS); pset(x, 140, F.tablaL); }
    for (const y of [144, 150]) { linea(146, y, 320, y - 2, F.tabla); linea(146, y + 1, 320, y - 1, F.tablaS); }
    // un pozo con su bomba de mano, el tajo con el hacha y la leñera
    rect(134, 140, 136, 152, F.metalS); rect(132, 138, 138, 140, F.metal); linea(136, 139, 142, 135, F.metalS); rect(130, 152, 140, 154, F.grisS);
    rect(6, 160, 12, 166, F.tablaS); rect(6, 160, 12, 160, F.tablaL); linea(10, 159, 14, 152, F.tablaD); rect(13, 151, 15, 153, F.metal);
    for (let k = 0; k < 8; k++) { const lx = 104 + (k % 4) * 5, ly = 146 - Math.floor(k / 4) * 3; rect(lx, ly - 2, lx + 4, ly, F.tablaS); pset(lx, ly - 1, F.tablaL); }
    f_noche(R, hor - 40, 179, LUZ, 0.62);
    // la luz de las ventanas cae al patio
    for (const [cx, cy] of [[32, 156], [82, 156]]) for (let y = cy; y < cy + 16; y++) for (let x = cx - 10 - (y - cy); x < cx + 10 + (y - cy) * 0.5; x++) if (f_umbral(x, y) < 0.45 - (y - cy) * 0.025) pset(Math.round(x), y, f_mezcla(R.pget(Math.round(x), y), F.luzS, 0.35));
  }, hor - 40, 179);
  // el molinillo de la granja gira
  f_molino(R, 288, 148, 104, 8, t, { giro: t * 1.6, noche: true });
  // el humo de la chimenea
  for (let k = 0; k < 8; k++) { const u = ((t * 0.35 + k / 8) % 1), x = Math.round(85 + u * 18 + Math.sin(u * 6 + t) * 2), y = Math.round(78 - u * 26), r = 1 + Math.round(u * 3); disco(x, y, r, f_mezcla(hex('#3a4060'), hex('#5a6078'), 1 - u)); }
  // el farol del porche: su halo que respira
  { const fx = 60, fy = 124, fl = Math.sin(t * 8) * 0.5 + Math.sin(t * 13) * 0.5; for (let j = -9; j <= 9; j++) for (let i = -9; i <= 9; i++) { const d = Math.hypot(i, j); if (d > 9 || d < 2) continue; if (f_umbral(fx + i, fy + j) < (1 - d / 9) * (0.6 + 0.1 * fl)) pset(fx + i, fy + j, f_mezcla(R.pget(fx + i, fy + j), F.luz, 0.4)); }
    rect(fx - 1, fy - 2, fx + 1, fy + 1, F.hierro); pset(fx, fy - 1, F.luzL); pset(fx, fy, fl > 0.3 ? F.blanco : F.luz); }
  // el trigo de delante: espigas que se mecen con el viento (a rachas)
  for (let k = 0; k < 230; k++) { const x0 = 150 + Math.round(h(k, 1, 609) * 175), y = 158 + Math.round(h(k, 2, 609) ** 0.8 * 22), al = 5 + Math.round((y - 156) / 4), m = Math.sin(t * 1.8 - x0 * 0.04) * (1 + Math.sin(t * 0.5) * 0.6);
    if (x0 < 155 + (y - 158) * 1.2) continue; const xt = Math.round(x0 + m * al / 6);
    linea(x0, y, xt, y - al, hex('#3e3a2a')); pset(xt, y - al, hex('#7a6e48')); pset(xt, y - al - 1, hex('#8a7e52')); if (k % 3 === 0) pset(xt + 1, y - al, hex('#6a5e3e')); }
  for (let k = 0; k < 60; k++) { const x0 = 142 + Math.round(h(k, 3, 609) * 178), y = 126 + Math.round(h(k, 4, 609) * 22), m = Math.round(Math.sin(t * 1.8 - x0 * 0.04) * 1); pset(x0 + m, y - 2, hex('#6a6046')); pset(x0, y - 1, hex('#4a4432')); }
  // el búho en el poste de la cerca, que gira la cabeza y parpadea
  { const bx = 251, by = 139, g = Math.sin(t * 0.4) > 0.3 ? 1 : 0, c = hex('#5a4e44'), l = hex('#8a7a66'); rect(bx - 2, by - 5, bx + 2, by, c); rect(bx - 1, by - 3, bx + 1, by, l); rect(bx - 2, by - 8, bx + 2, by - 5, c); pset(bx - 2, by - 9, c); pset(bx + 2, by - 9, c);
    if (Math.floor(t * 1.3) % 5) { pset(bx - 1 + g, by - 7, hex('#f0d040')); pset(bx + 1 + g, by - 7, hex('#f0d040')); } pset(bx + g, by - 6, hex('#c89a3a')); }
  // el perro junto al porche (mira al cielo cuando pasa el dirigible)
  f_perro(R, 98, 160, t, 1, { mira: !!dg && dg.x > 0 && dg.x < 320 });
  // luciérnagas sobre el trigo
  for (let k = 0; k < 14; k++) { const x = Math.round(160 + h(k, 5, 610) * 150 + Math.sin(t * 0.6 + k) * 8), y = Math.round(128 + h(k, 6, 610) * 40 + Math.sin(t * 0.9 + k * 3) * 4), q = Math.sin(t * 2.2 + k * 2.3); if (q > 0.1) { pset(x, y, hex('#e8ff8a')); if (q > 0.8) { pset(x + 1, y, hex('#90b050')); pset(x - 1, y, hex('#90b050')); } } }
  // el dirigible con su foco que barre los campos (lo último: su luz cae sobre todo)
  if (dg) { const fp = f_dirigible(R, dg.x, dg.y, t, { s: dg.s }); f_foco(R, fp, dg.foco, 0.5); dg.lampara = fp; }
  return { suelo: 164, libre: [20, 150], farol: [60, 124], perro: [98, 160], casa: [18, 102], granero: [198, 264], cerca: [146, 140, 320, 156], dirigible: dg ? [dg.x, dg.y] : null };
}

// la calle de Aurora fija (de día o de noche): las fachadas, la acera de tablas, la calle de tierra, el molino sin la
// rueda (que gira aparte) y la casa del juez
function f_puebloFijo(R, hor, noche) {
  const { rect, pset, linea, poligono, disco } = R, B = R.buf, VENT = noche ? F.luz : F.vidrio, VENTL = noche ? F.luzL : F.vidrioL;
  // la llanura lejana con árboles sueltos
  for (let x = 0; x < 320; x++) { const yc = Math.round(hor - 3 - 2 * Math.sin(x * 0.05 + 1) - Math.sin(x * 0.13)); for (let y = yc; y < hor + 4; y++) B[y * 320 + x] = y === yc ? hex('#8aa070') : hex('#9aae7a'); }
  for (let k = 0; k < 9; k++) { const ax = 4 + k * 37 + Math.round(h(k, 1, 611) * 10), ay = hor - 2; rect(ax, ay - 3, ax, ay, hex('#5a5a40')); disco(ax, ay - 5, 2 + (k % 2), hex('#6a8050')); pset(ax - 1, ay - 6, hex('#8aa064')); }
  // la calle: tierra con roderas, huellas de cascos y piedras; la hierba de los bordes
  for (let y = hor + 2; y < 180; y++) for (let x = 0; x < 320; x++) { const v = h(x >> 1, y, 612), rod = [146, 152, 166, 174].some((r) => Math.abs(y - r) < 1.5 + (y - 140) / 40);
    let c = rod ? F.tierraS : v < 0.1 ? F.tierraS : v > 0.9 ? F.tierraL : (x * 7 + y * 3) % 17 === 0 ? F.tierraL : F.tierra; if (y < 140 && h(x, y, 613) < 0.4) c = F.hierbaS; B[y * 320 + x] = c; }
  for (let k = 0; k < 40; k++) { const x = Math.round(h(k, 2, 614) * 318), y = 142 + Math.round(h(k, 3, 614) * 36); pset(x, y, F.tierraD); pset(x + 1, y, F.tierraD); pset(x, y + 1, F.tierraS); if (k % 4 === 0) { rect(x + 5, y + 2, x + 6, y + 2, F.grisS); pset(x + 5, y + 1, F.grisL); } }
  for (let k = 0; k < 30; k++) { const x = Math.round(h(k, 4, 614) * 320), y = 138 + Math.round(h(k, 5, 614) * 3); linea(x, y, x - 1, y - 3, F.hierbaS); linea(x + 1, y, x + 2, y - 2, F.hierba); }
  for (let k = 0; k < 26; k++) { const x = Math.round(h(k, 6, 614) * 300) + 8, y = 146 + Math.round(h(k, 7, 614) * 32); for (let i = 0; i < 3; i++) { const hx = x + i * 7, hy = y + (i % 2) * 2; pset(hx, hy, F.tierraD); pset(hx + 1, hy, F.tierraS); pset(hx, hy + 1, F.tierraS); pset(hx + 1, hy - 1, F.tierraL); } }   // huellas de cascos en fila
  for (let k = 0; k < 34; k++) { const x = Math.round(h(k, 8, 614) * 316), y = 142 + Math.round(h(k, 9, 614) * 36); linea(x, y, x + 2 + (k % 3), y - (k % 2), k % 2 ? F.ocre : hex('#d8c07a')); }   // briznas de paja
  for (let x = 0; x < 320; x++) for (const [y0, a] of [[158, 4], [161, 4]]) { const y = Math.round(y0 + a * Math.sin(x * 0.012 + 1)); pset(x, y, F.tierraD); if (x % 3) pset(x, y + 1, F.tierraS); }   // las roderas de una carreta que torció
  // el charco con el cielo reflejado
  for (let y = 168; y < 174; y++) for (let x = 140; x < 178; x++) { const e = ((x - 159) / 19) ** 2 + ((y - 171) / 3) ** 2; if (e < 1) pset(x, y, e > 0.7 ? F.tierraD : noche ? hex('#2a3460') : (y < 170 ? hex('#a8cce4') : F.charco)); }
  // A · el almacén de fachada falsa: la cornisa con ménsulas, el tablero con el dibujo de un saco y un barril (sin
  // letras), los escaparates con género, la puerta, el porche con postes, barriles y cajones
  { const x0 = 4, x1 = 60; f_tablas(R, x0, 66, x1, 132, [hex('#c8a06a'), hex('#9a7448'), hex('#e0bc84')], 11);
    rect(x0 - 2, 62, x1 + 2, 66, F.tablaD); rect(x0 - 2, 62, x1 + 2, 62, F.tablaL); for (let x = x0; x <= x1; x += 6) rect(x, 67, x + 1, 68, F.tablaD);
    rect(x0 + 8, 72, x1 - 8, 86, F.tablaD); rect(x0 + 9, 73, x1 - 9, 85, F.blancaL); disco(x0 + 22, 80, 4, hex('#b8a47a')); rect(x0 + 21, 75, x0 + 23, 76, hex('#8a7a5a')); rect(x0 + 32, 76, x0 + 38, 84, hex('#8a5a34')); linea(x0 + 32, 78, x0 + 38, 78, F.hierro); linea(x0 + 32, 82, x0 + 38, 82, F.hierro);
    poligono([[x0 - 3, 106], [x0 - 1, 100], [x1 + 1, 100], [x1 + 3, 106]], F.tejaS); linea(x0 - 3, 106, x1 + 3, 106, F.tejaL);
    for (const [a, b] of [[x0 + 3, x0 + 19], [x1 - 19, x1 - 3]]) { rect(a - 1, 109, b + 1, 126, F.tablaD); rect(a, 110, b, 125, VENT); rect(a, 110, b, 111, VENTL);
      if (!noche) { for (let i = 0; i < 4; i++) { rect(a + 1 + i * 4, 120, a + 3 + i * 4, 125, [F.rojoG, F.verdeT, F.ocre, F.azulT][i]); pset(a + 2 + i * 4, 119, F.blancaL); } rect(a + 2, 113, a + 6, 116, F.mantelB); } }
    rect(28, 110, 36, 132, F.tablaD); rect(29, 111, 35, 132, F.verdeVS); rect(30, 112, 34, 120, VENT); for (const px of [x0 - 1, x1 + 1]) rect(px, 106, px, 132, F.tablaL);
    for (const bx of [x0 + 1, x0 + 8]) { rect(bx, 125, bx + 5, 132, hex('#8a5a34')); rect(bx, 127, bx + 5, 127, F.hierro); rect(bx, 130, bx + 5, 130, F.hierro); rect(bx + 1, 125, bx + 2, 132, hex('#a8784a')); }
    rect(x1 - 8, 126, x1 - 1, 132, F.tablaS); linea(x1 - 8, 126, x1 - 1, 132, F.tablaD); }
  // B · la oficina del telégrafo: casita de tablas azules con frontón, ventana, la puerta y el banco; el cartel con un rayo
  { const x0 = 64, x1 = 108; f_tablas(R, x0, 88, x1, 132, [hex('#8a9ab0'), hex('#647488'), hex('#aab8c8')], 12);
    poligono([[x0 - 3, 89], [86, 74], [x1 + 3, 89]], F.teja); for (let y = 76; y < 89; y += 3) for (let x = x0; x < x1; x++) if (R.pget(x, y) === F.teja) pset(x, y, F.tejaS); linea(x0 - 3, 89, 86, 74, F.tejaL); linea(86, 74, x1 + 3, 89, F.tejaS);
    rect(80, 92, 92, 99, F.blancaL); rect(81, 93, 91, 98, F.tablaD); linea(87, 94, 84, 96, F.ocre); linea(84, 96, 88, 96, F.ocre); linea(88, 96, 85, 98, F.ocre);   // el cartel: un rayo
    rect(68, 104, 82, 118, F.blancaL); rect(69, 105, 81, 117, VENT); rect(75, 105, 75, 117, F.blancaL); rect(69, 111, 81, 111, F.blancaL); if (noche) { rect(71, 113, 73, 116, F.luzS); } else { rect(70, 114, 74, 117, F.tablaD); pset(72, 113, F.metal); }
    rect(90, 108, 102, 132, F.blancaL); rect(91, 109, 101, 132, F.tablaS); rect(92, 110, 100, 118, VENT); pset(99, 122, F.niquel);
    rect(66, 127, 82, 128, F.tablaS); rect(67, 129, 67, 132, F.tablaD); rect(81, 129, 81, 132, F.tablaD); }
  // C · la herrería: el cobertizo abierto de tablas viejas, el interior en sombra, la fragua (que brilla aparte), el
  // yunque sobre su tocón, herraduras y tenazas colgadas, una rueda apoyada, la chimenea de ladrillo; el cartel: una herradura
  { const x0 = 118, x1 = 176; f_tablasV(R, x0, 90, x1, 132, [hex('#7a6a5a'), hex('#544638'), hex('#988672')], 5, 4);
    poligono([[x0 - 4, 92], [x0 + 6, 82], [x1 + 4, 82], [x1 + 6, 92]], F.tejaS); for (let x = x0 - 2; x < x1 + 5; x += 3) linea(x, 83, x - 2, 91, F.teja); linea(x0 - 4, 92, x1 + 6, 92, F.tejaL);
    rect(x0 + 6, 98, x1 - 6, 132, hex('#2a2220')); rect(x0 + 6, 98, x1 - 6, 99, hex('#1a1412'));
    rect(x0 + 32, 104, x0 + 46, 124, F.ladrillo); for (let y = 106; y < 124; y += 3) linea(x0 + 32, y, x0 + 46, y, F.ladrilloS); rect(x0 + 35, 112, x0 + 43, 118, hex('#1a1210'));   // la fragua
    rect(x0 + 14, 120, x0 + 18, 132, F.tablaS); rect(x0 + 10, 116, x0 + 22, 119, F.hierro); rect(x0 + 8, 117, x0 + 10, 118, F.hierro); rect(x0 + 11, 116, x0 + 21, 116, F.hierroL);   // el yunque
    for (let k = 0; k < 4; k++) { const hx = x0 + 10 + k * 5; for (let i = 0; i < 6; i++) { const a = i / 5 * Math.PI; pset(Math.round(hx + Math.cos(a) * 2), Math.round(104 + Math.sin(a) * 2), F.hierroL); } }   // las herraduras
    linea(x1 - 12, 102, x1 - 10, 112, F.hierroL); linea(x1 - 9, 102, x1 - 10, 112, F.hierroL);   // las tenazas
    rect(x1 - 4, 64, x1 + 2, 82, F.ladrillo); for (let y = 66; y < 82; y += 2) linea(x1 - 4, y, x1 + 2, y, F.ladrilloS); rect(x1 - 5, 63, x1 + 3, 64, F.ladrilloS);
    rect(x0 + 22, 86, x0 + 34, 92, F.tablaD); for (let i = 0; i < 7; i++) { const a = i / 6 * Math.PI; pset(Math.round(x0 + 28 + Math.cos(a) * 3), Math.round(88 + Math.sin(a) * 2.5), F.hierroL); }
    { const wx = x1 + 2, wy = 124; for (let a = 0; a < 40; a++) { const an = a / 40 * Math.PI * 2; pset(Math.round(wx + Math.cos(an) * 7 * 0.5), Math.round(wy + Math.sin(an) * 7), F.tablaD); } linea(wx, wy - 7, wx, wy + 7, F.tablaS); linea(wx - 3, wy, wx + 3, wy, F.tablaS); } }
  // D · una casa que se vacía: tablas descoloridas, una ventana tapiada con dos tablas en aspa, el porche
  { const x0 = 182, x1 = 222; f_tablas(R, x0, 96, x1, 132, [hex('#b8b0a0'), hex('#8a8272'), hex('#d0c8b8')], 13);
    poligono([[x0 - 4, 97], [202, 80], [x1 + 4, 97]], F.teja); for (let y = 82; y < 97; y += 3) for (let x = x0; x < x1; x++) if (R.pget(x, y) === F.teja) pset(x, y, (x + y) % 9 ? F.tejaS : F.tejaL); linea(x0 - 4, 97, 202, 80, F.tejaL);
    rect(186, 104, 198, 118, F.tablaD); rect(187, 105, 197, 117, hex('#2a2a2a')); linea(186, 105, 198, 117, F.tabla); linea(186, 106, 198, 118, F.tablaS); linea(198, 105, 186, 117, F.tabla);
    rect(204, 108, 214, 132, F.tablaD); rect(205, 109, 213, 132, hex('#6a5a4a')); rect(206, 110, 212, 116, VENT); }
  // la acera de tablas delante de las fachadas
  for (let y = 132; y < 138; y++) for (let x = 0; x < 228; x++) pset(x, y, y === 132 ? F.tablaL : y === 137 ? F.tablaD : (x % 9 === 0 ? F.tablaS : h(x >> 2, y, 615) < 0.15 ? F.tablaS : F.tabla));
  for (let x = 4; x < 228; x += 18) rect(x, 138, x + 1, 140, F.tablaD);
  // la barra de amarrar delante de la herrería y el abrevadero de piedra
  rect(124, 140, 125, 150, F.tablaS); rect(158, 140, 159, 150, F.tablaS); rect(122, 140, 161, 141, F.tabla); rect(122, 140, 161, 140, F.tablaL);
  // E · el patio del juez: la cerca de estacas, el tanque al pie del molino, la torre (la rueda gira aparte)
  rect(236, 130, 264, 140, F.metalS); rect(236, 130, 264, 131, F.metalL); for (let x = 238; x < 264; x += 5) linea(x, 132, x, 139, F.metal);
  // la casa del juez: dos plantas, blanca con postigos verdes, porche con columnas
  { const x0 = 270, x1 = 322; f_tablas(R, x0, 74, x1, 132, [F.blanca, F.blancaS, F.blancaL], 14);
    poligono([[x0 - 4, 75], [300, 60], [x1 + 6, 75]], F.teja); for (let y = 62; y < 75; y += 3) for (let x = x0; x < 320; x++) if (R.pget(x, y) === F.teja) pset(x, y, F.tejaS); linea(x0 - 4, 75, 300, 60, F.tejaL);
    for (const [wx, wy] of [[278, 80], [302, 80], [278, 106]]) { rect(wx - 3, wy, wx - 2, wy + 13, F.verdeV); rect(wx + 11, wy, wx + 12, wy + 13, F.verdeV); rect(wx - 1, wy - 1, wx + 10, wy + 13, F.blancaS); rect(wx, wy, wx + 9, wy + 12, VENT); rect(wx, wy, wx + 9, wy + 1, VENTL); rect(wx + 4, wy, wx + 5, wy + 12, F.blancaL); rect(wx, wy + 6, wx + 9, wy + 6, F.blancaL); }
    rect(300, 106, 312, 132, F.tablaD); rect(301, 107, 311, 132, F.verdeVS); rect(303, 109, 309, 116, VENT);
    poligono([[x0 - 2, 102], [x0, 98], [320, 98], [320, 102]], F.tejaS); for (const px of [x0, 296, 316]) rect(px, 102, px + 1, 132, F.blancaL);
    rect(x0 - 2, 132, 320, 136, F.tablaS); rect(x0 - 2, 132, 320, 132, F.tablaL); }
  for (let x = 228; x < 320; x += 4) { rect(x, 128, x + 1, 138, F.blancaL); pset(x, 127, F.blancaL); pset(x + 1, 138, F.blancaS); } rect(228, 131, 320, 131, F.blancaS); rect(228, 135, 320, 135, F.blancaS);
  // el poste del telégrafo y sus aisladores (los cables van aparte)
  rect(112, 58, 114, 140, F.tablaS); rect(112, 58, 112, 140, F.tablaL); rect(104, 62, 122, 63, F.tablaS); for (const ix of [105, 109, 117, 121]) { pset(ix, 61, hex('#4a8a6a')); pset(ix, 60, hex('#6aaa8a')); }
  if (noche) {
    f_noche(R, 0, 179, [F.luz, F.luzL, F.luzS], 0.66);
    // la luz de las ventanas encendidas cae a la acera y a la calle
    for (const [cx, w] of [[11, 8], [49, 8], [75, 6], [96, 4], [283, 6]]) for (let y = 133; y < 150; y++) for (let x = cx - w - (y - 133) * 0.3; x < cx + w + (y - 133) * 0.3; x++) if (f_umbral(Math.round(x), y) < 0.5 - (y - 133) * 0.028) pset(Math.round(x), y, f_mezcla(R.pget(Math.round(x), y), F.luzS, 0.3));
  }
}

// los cables del telégrafo: del poste a los lados, con su comba; pájaros posados que saltan de vez en cuando
function f_cables(R, t, noche, aves = true) {
  const c = noche ? hex('#2a2e3a') : hex('#3a3630'), cab = (x0, y0, x1, y1, comba) => { for (let x = x0; x <= x1; x++) { const u = (x - x0) / (x1 - x0); R.pset(x, Math.round(y0 + (y1 - y0) * u + comba * 4 * u * (1 - u)), c); } };
  cab(0, 66, 105, 61, 5); cab(0, 70, 109, 61, 6); cab(117, 61, 270, 70, 7); cab(121, 61, 270, 74, 7); cab(270, 70, 319, 72, 2); cab(270, 74, 319, 76, 2);
  if (aves && !noche) for (let k = 0; k < 4; k++) { const x0 = 140 + k * 22 + (k > 1 ? 30 : 0), salta = Math.sin(t * 0.9 + k * 2.4) > 0.93 ? 1 : 0, u = (x0 - 117) / 153, y = Math.round(61 + 9 * u + 7 * 4 * u * (1 - u)) - 1 - salta;
    R.rect(x0, y - 1, x0 + 2, y, hex('#3a3440')); R.pset(x0 + (k % 2 ? 3 : -1), y - 2, hex('#3a3440')); R.pset(x0 + (k % 2 ? -1 : 3), y, hex('#3a3440')); }
}

function f_pueblo(R, t, o, cam) {
  const { rect, pset, disco, linea } = R;
  if (cam === 'cerca') {
    // ── EL MOLINO DEL JUEZ DE CERCA
    const hor = 112, vi = o.viento ?? 0.5;
    f_cielo(R, t * (0.6 + vi), { hor, modo: 'dia', sol: [92, 34, 7], cumulos: 5, aves: 3 });
    f_pegar(R, 'aur-molino-cerca', () => {
      // el pueblo lejos (tejados y fachadas pequeñas) y la llanura
      for (let x = 0; x < 320; x++) { const yc = Math.round(hor - 3 - 2 * Math.sin(x * 0.04)); for (let y = yc; y < hor + 3; y++) pset(x, y, y === yc ? hex('#8aa070') : hex('#9aae7a')); }
      for (let k = 0; k < 7; k++) { const bx = 6 + k * 18, bw = 12 + (k % 3) * 3, bt = hor - 10 - (k % 2) * 4; rect(bx, bt, bx + bw, hor, [hex('#c8b08a'), hex('#a8b0b8'), hex('#c8a07a')][k % 3]); rect(bx, bt, bx + bw, bt, hex('#7a6a5a')); for (let wx = bx + 2; wx < bx + bw - 1; wx += 4) rect(wx, bt + 3, wx + 1, bt + 5, hex('#4a5060')); }
      // la hierba del patio y el camino de tierra hacia el abrevadero
      for (let y = hor + 2; y < 180; y++) for (let x = 0; x < 320; x++) { const v = h(x >> 1, y >> 1, 616), camino = Math.abs(x - 120 - (y - 112) * 0.9) < 18 + (y - 112) * 0.6;
        pset(x, y, camino ? (v < 0.15 ? F.tierraS : v > 0.88 ? F.tierraL : F.tierra) : (v < 0.25 ? F.hierbaS : v > 0.86 ? F.hierbaL : F.hierba)); }
      // la cerca de troncos (dos palos cruzados y dos largueros)
      for (let x = 2; x < 320; x += 40) { linea(x - 3, 146, x + 3, 120, F.tablaS); linea(x + 3, 146, x - 3, 120, F.tablaD); }
      for (const [y0, y1] of [[126, 124], [136, 134]]) { linea(0, y0, 320, y1, F.tabla); linea(0, y0 + 1, 320, y1 + 1, F.tablaS); linea(0, y0 - 1, 320, y1 - 1, F.tablaL); }
      // el abrevadero: tablas con aros de hierro y el borde mojado
      { const x0 = 214, x1 = 300; rect(x0, 146, x1, 172, F.tablaS); f_tablasV(R, x0, 150, x1, 172, [F.tabla, F.tablaS, F.tablaL], 6, 5); rect(x0, 146, x1, 149, F.tablaD); rect(x0, 146, x1, 146, F.tablaL); for (const y of [156, 166]) rect(x0, y, x1, y, F.hierro); rect(x0 + 1, 173, x1 + 2, 174, F.hierbaD); }
      // piedras y una pala apoyada
      for (let k = 0; k < 14; k++) { const x = Math.round(h(k, 1, 617) * 210), y = 150 + Math.round(h(k, 2, 617) * 28); rect(x, y, x + 2, y + 1, F.grisS); rect(x, y, x + 1, y, F.grisL); }
      linea(300, 150, 310, 172, F.tablaD); rect(308, 172, 312, 176, F.metalS);
    }, hor - 14, 179);
    // la rueda que gira y la torre
    const giro = t * (1 + vi * 4);
    f_molino(R, 200, 170, 62, 40, t, { giro });
    // el caño de la bomba que echa agua al abrevadero cuando la varilla sube
    { const bx = 200, sube = Math.sin(giro) > 0; rect(bx - 3, 146, bx + 3, 168, F.hierro); rect(bx - 3, 146, bx - 2, 168, F.hierroL); rect(bx + 3, 150, bx + 16, 152, F.hierro); rect(bx + 3, 150, bx + 16, 150, F.hierroL); rect(bx - 4, 168, bx + 4, 170, F.grisS);
      if (sube) for (let y = 153; y < 160; y++) pset(bx + 15 + ((y + Math.floor(t * 12)) % 2), y, y % 2 ? hex('#cfe8f4') : hex('#8ac0dc')); }
    // el agua del abrevadero que se ondula, con el cielo reflejado
    for (let y = 147; y < 149; y++) for (let x = 216; x < 299; x++) pset(x, y, Math.sin(x * 0.5 - t * 4 + y) > 0.6 ? hex('#e8f4fc') : hex('#7aaecc'));
    for (let k = 0; k < 3; k++) { const u = ((t * 0.8 + k / 3) % 1), r = Math.round(2 + u * 10); for (let i = -r; i <= r; i++) if (u < 0.85) pset(216 + i + 4, 148, hex('#cfe8f4')); }
    // un gorrión que bebe en el borde del abrevadero
    { const gx = 268, pica = Math.sin(t * 3) > 0.3; rect(gx, 143, gx + 2, 145, hex('#8a6a4a')); pset(gx + 3, pica ? 145 : 143, hex('#6a4a2a')); pset(gx - 1, 144, hex('#5a4a3a')); pset(gx + 1, 146, F.k); }
    // la hierba y las flores silvestres que se mecen con el viento, el polvo que vuela
    for (let k = 0; k < 120; k++) { const x0 = Math.round(h(k, 1, 618) * 320), y = 116 + Math.round(h(k, 2, 618) ** 0.7 * 64), al = 2 + Math.round((y - 112) / 14), m = Math.sin(t * (1.5 + vi * 2) - x0 * 0.05) * (0.5 + vi * 1.6);
      if (x0 > 212 && x0 < 302 && y > 140 && y < 175) continue; if (Math.abs(x0 - 120 - (y - 112) * 0.9) < 14 + (y - 112) * 0.5) continue;
      linea(x0, y, Math.round(x0 + m * al / 3), y - al, k % 3 ? F.hierbaS : F.hierbaD); if (k % 11 === 0) pset(Math.round(x0 + m * al / 3), y - al - 1, k % 2 ? hex('#e8c83a') : hex('#c85a8a')); }
    for (let k = 0; k < Math.round(6 + vi * 10); k++) { const x = Math.round(((h(k, 3, 618) * 360 + t * (40 + vi * 60) * (0.7 + h(k, 4, 618))) % 360) - 20), y = Math.round(140 + h(k, 5, 618) * 34 + Math.sin(t * 3 + k) * 2); pset(x, y, F.polvo); if (k % 3 === 0) pset(x - 1, y, F.tierraL); }
    return { suelo: 170, libre: [30, 170], molino: [200, 62, 40], abrevadero: [214, 146, 300, 172], cano: [216, 152] };
  }
  // ── LA CALLE DE AURORA, GENERAL
  const ch = o.choque, noche = ch != null || o.hora === 'noche', hor = 104;
  f_cielo(R, t, noche ? { hor, modo: 'noche', luna: [212, 30, 5], cumulos: 3 } : { hor, modo: 'dia', sol: [206, 28, 8], cumulos: 5, aves: 3 });
  f_pegar(R, noche ? 'aur-pueblo-noche' : 'aur-pueblo-dia', () => f_puebloFijo(R, hor, noche), 56, 179);
  f_cables(R, t, noche);
  // la fragua que brilla (y de día suelta humo por la chimenea)
  { const fl = Math.sin(t * 7) * 0.5 + Math.sin(t * 11.3) * 0.5; rect(153, 113, 161, 117, fl > 0.3 ? F.fuego : F.brasa); for (let i = 0; i < 5; i++) pset(154 + i * 2, 116 - (Math.floor(t * 6 + i) % 2), fl > -0.2 ? F.luz : F.fuego);
    for (let j = -8; j <= 8; j++) for (let i = -12; i <= 12; i++) { const d = Math.hypot(i / 1.4, j); if (d > 8 || d < 3) continue; const x = 157 + i, y = 115 + j; if (y > 98 && y < 132 && x > 124 && x < 170 && f_umbral(x, y) < (1 - d / 8) * 0.5) pset(x, y, f_mezcla(R.pget(x, y), F.fuego, 0.35)); } }
  for (let k = 0; k < 9; k++) { const u = ((t * 0.3 + k / 9) % 1), x = Math.round(175 - u * 22 + Math.sin(u * 5 + t) * 2), y = Math.round(62 - u * 34), r = 1 + Math.round(u * 3); if (y > 22) disco(x, y, r, noche ? f_mezcla(hex('#3a4060'), hex('#2a3050'), u) : f_mezcla(F.humoS, F.humoL, u)); }
  // el molino del juez: la rueda gira (rota tras el choque)
  const roto = ch != null && ch > 0.55 ? Math.min(1, (ch - 0.55) / 0.1) : 0;
  f_molino(R, 250, 140, 52, 16, t, { giro: roto ? 0.4 : t * 2.2, noche, roto });
  if (!noche) {
    // la ropa tendida junto a la casa del juez, que ondea
    linea(268, 112, 268, 128, F.tablaS); for (let x = 228; x <= 268; x++) pset(x, Math.round(110 + 2 * Math.sin((x - 228) / 40 * Math.PI)), hex('#6a6a6a'));
    for (const [x0, w, c] of [[232, 7, F.blancaL], [242, 6, hex('#c8463a')], [252, 8, hex('#8ab0d0')]]) for (let i = 0; i < w; i++) { const al = 9 + Math.round(Math.sin(t * 3 + i * 0.6 + x0) * 1.2), y0 = Math.round(110 + 2 * Math.sin((x0 + i - 228) / 40 * Math.PI)) + 1; linea(x0 + i, y0, x0 + i + Math.round(Math.sin(t * 3 + i) * 0.7), y0 + al, i === w - 1 ? f_mezcla(c, F.k, 0.25) : c); }
    // el carro con su caballo a la puerta del almacén
    f_carro(R, 26, 148, {}); f_caballo(R, 66, 148, t, 1);
    // vecinos pequeños por la acera
    { const u = (t * 6) % 300; f_paseante(R, 230 - u, 135, t, [hex('#7a4a6a'), hex('#4a3a4a'), hex('#d8c8a8')], -1, true, 1); const v = (t * 5 + 120) % 260; f_paseante(R, -10 + v, 135, t, [hex('#4a5a7a'), hex('#3a3a3a'), hex('#3a2a1e')], 1, true, 2); }
    f_paseante(R, 98, 133, t, [hex('#6a6a4a'), hex('#3a3a3a'), hex('#3a2a1e')], -1, false);   // alguien sentado... de pie junto al telégrafo
    // gallinas que picotean en la calle y un perro que duerme en la acera
    for (let k = 0; k < 4; k++) f_gallina(R, 180 + k * 9 + Math.round(Math.sin(t * 0.4 + k) * 4), 152 + (k % 2) * 4, t, k, k === 2 ? hex('#b8784a') : F.blancaL);
    { const px = 136, py = 136, r = Math.sin(t * 1.5) > 0 ? 0 : 1; rect(px, py - 2 + r, px + 7, py, hex('#a87a4a')); rect(px + 6, py - 3, px + 9, py, hex('#a87a4a')); pset(px + 9, py - 1, F.k); pset(px - 1, py, hex('#6e4a2e')); }
    // un remolino de polvo que cruza la calle
    { const u = (t * 0.07) % 1, x = Math.round(-20 + u * 360), y = 160; for (let k = 0; k < 14; k++) { const a = t * 8 + k, r = 1 + k * 0.35; pset(Math.round(x + Math.cos(a) * r), Math.round(y - k * 0.9 + Math.sin(a) * 0.6), k % 2 ? F.polvo : F.tierraL); } }
  } else {
    // de noche, el farol del porche del juez y el gato en la acera
    { const fx = 296, fy = 100, fl = Math.sin(t * 8) * 0.5 + 0.5; rect(fx - 1, fy - 2, fx + 1, fy + 1, F.hierro); pset(fx, fy, fl > 0.3 ? F.luzL : F.luz); }
    { const gx = 92, gy = 136, cola = Math.round(Math.sin(t * 1.4)); rect(gx, gy - 3, gx + 4, gy - 1, hex('#2a2830')); rect(gx + 4, gy - 5, gx + 6, gy - 3, hex('#2a2830')); pset(gx + 4, gy - 6, hex('#2a2830')); pset(gx + 6, gy - 6, hex('#2a2830')); pset(gx + 5, gy - 4, hex('#c8e070')); linea(gx, gy - 2, gx - 2, gy - 5 + cola, hex('#2a2830')); }
  }
  // EL CHOQUE (borde de leyenda): el dirigible baja con su foco y choca contra el molino; el destello; la columna de humo
  let dpos = null;
  if (ch != null) {
    const ui = Math.min(1, ch / 0.55);
    if (ch < 0.56) { const x = Math.round(lerp(-30, 236, ui)), y = Math.round(lerp(30, 46, ui ** 1.6) + Math.sin(ui * 9) * 2); const fp = f_dirigible(R, x, y, t, { s: 0.75, inclina: 0.06 + ui * 0.22, tiembla: ui });
      f_foco(R, fp, [fp[0] + 26, 150], 0.4); dpos = [x, y]; }
    const e = (ch - 0.55) / 0.45;
    if (e > 0) {
      // las piezas que saltan y caen (lona, varillas, chapas)
      for (let k = 0; k < 16; k++) { const a = -Math.PI * (0.1 + 0.8 * h(k, 1, 620)), v = 30 + h(k, 2, 620) * 50, tt = Math.min(e * 2.4, 1.6), x = Math.round(250 + Math.cos(a) * v * tt), y = Math.round(50 + Math.sin(a) * v * tt + 60 * tt * tt);
        if (y < 140 && !(x > 274 && y < 48)) { pset(x, y, k % 3 ? hex('#8a8478') : F.metalL); if (k % 2) pset(x + 1, y, hex('#5a5662')); if (e < 0.3 && k % 3 === 0) pset(x - 1, y - 1, F.luz); } }
      // el resplandor del fuego al pie y la columna de humo que sube y se inclina a la izquierda
      if (e > 0.15) { const fl = Math.sin(t * 9) * 0.5 + Math.sin(t * 14) * 0.5; for (let k = 0; k < 7; k++) { const fx = 240 + k * 3 + Math.round(Math.sin(t * 6 + k) * 1), al = 4 + Math.round((Math.sin(t * 8 + k * 1.7) + 1) * 2); linea(fx, 140, fx, 140 - al, k % 2 ? F.fuego : F.luz); }
        for (let j = -10; j <= 10; j++) for (let i = -22; i <= 22; i++) { const d = Math.hypot(i / 2, j); if (d > 10) continue; const x = 250 + i, y = 136 + j; if (f_umbral(x, y) < (1 - d / 10) * (0.45 + fl * 0.08)) pset(x, y, f_mezcla(R.pget(x, y), F.fuego, 0.35)); }
        for (let k = 0; k < 16; k++) { const u = ((t * 0.25 + k / 16) % 1) * Math.min(1, (e - 0.15) * 3), x = Math.round(250 - u * 70 + Math.sin(u * 6 + t + k) * 3), y = Math.round(136 - u * 100), r = 2 + Math.round(u * 6); if (y > 24 && x < 272) disco(x, y, r, f_mezcla(hex('#4a4a5a'), hex('#2a2e44'), u)); } }
      // el destello: un fogonazo blanco tramado que se abre y se apaga, con rayos
      const f = 1 - Math.min(1, e / 0.35); if (f > 0) { const r = 6 + (1 - f) * 40; for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i, j), x = 250 + i, y = 52 + j; if (d > r || x < 0 || x > 319 || y < 0 || y > 179 || (x > 272 && y < 48)) continue; const q = (1 - d / r) * f * 1.4;
        if (f_umbral(x, y) < q) pset(x, y, q > 0.8 ? F.blanco : q > 0.45 ? F.luzL : F.luz); }
        for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + 0.2, L = r * 1.3; linea(250, 52, Math.round(250 + Math.cos(a) * L), Math.round(52 + Math.sin(a) * L * 0.8), (x, y) => ((x > 272 && y < 48) || (x < 176 && y < 22) ? null : F.luzL)); } }
    }
    f_leyenda(R, Math.min(1, ch * 4));
  }
  return { suelo: 164, libre: [40, 186], molino: [250, 52, 16], herreria: [118, 176], fragua: [157, 115], telegrafo: [64, 108], poste: [113, 58], carro: noche ? null : [26, 148], almacen: [4, 60], dirigible: dpos };
}

// lo que se ve por la ventana de la cocina (recortado a su hueco): el cielo de la mañana, el pueblo medio vacío con una
// casa tapiada, una planta rodadora y LAS VÍAS DEL TREN LEJOS por donde pasa un tren que no para
function f_vistaCocina(R, t, [x0, y0, x1, y1], yv) {
  const { pset } = R, B = R.buf;
  f_cielo(R, t, { hor: y1 + 1, modo: 'alba', sol: null, cumulos: 3, aves: 2, x0, x1 });
  R.recorte([x0, y0, x1, y1]);
  for (let x = x0; x <= x1; x++) { const yc = yv - 3 - Math.round(Math.sin(x * 0.11) * 1.2); for (let y = Math.max(y0, yc); y <= y1; y++) B[y * 320 + x] = y < yv + 1 ? hex('#a8b48a') : y < yv + 2 ? hex('#6a5a4a') : (h(x, y, 621) < 0.2 ? F.tierraS : hex('#c8b088')); }
  for (let x = x0; x <= x1; x++) { B[yv * 320 + x] = hex('#5a5a5a'); if (x % 3 === 0) B[(yv + 1) * 320 + x] = hex('#6a4a3a'); }   // las vías y sus traviesas
  // el tren que pasa sin parar (la locomotora, el ténder, tres coches) y su humo
  const tx = Math.round(x1 + 40 - ((t * 22) % ((x1 - x0) + 160)));
  for (let k = 0; k < 10; k++) { const px = tx + 5 + k * 3, py = yv - 8 - Math.round(k * 0.5); R.disco(px, py, 1 + (k >> 2), k < 3 ? hex('#f0ece4') : hex('#d8d4cc')); }
  R.recorte(null); const ps = (x, y, c) => { if (x >= x0 && x <= x1 && y >= y0 && y <= y1) pset(x, y, c); };
  for (let i = 0; i < 9; i++) for (let j = 1; j <= 4; j++) ps(tx + i, yv - j, i > 5 && j > 2 ? hex('#2a2a30') : hex('#1a1a22')); ps(tx + 1, yv - 6, hex('#1a1a22')); ps(tx + 1, yv - 5, hex('#1a1a22')); ps(tx - 1, yv - 2, hex('#c8463a'));
  for (let c = 0; c < 3; c++) for (let i = 0; i < 9; i++) for (let j = 1; j <= 4; j++) ps(tx + 11 + c * 10 + i, yv - j, j === 3 && i % 2 ? hex('#e8d8a8') : hex('#6a3a2a'));
  // el pueblo medio vacío: dos casitas (una tapiada), un depósito de agua y una planta rodadora
  const casa = (cx, w, hh, c, tap) => { for (let y = yv - 2 - hh; y < yv - 2; y++) for (let x = cx; x < cx + w; x++) ps(x, y, (y - yv) % 2 ? c : f_mezcla(c, F.k, 0.12)); for (let i = 0; i <= w / 2; i++) for (let x = cx + i; x < cx + w - i; x++) ps(x, yv - 3 - hh - i, F.tejaS); if (tap) { ps(cx + 2, yv - hh, F.tablaD); ps(cx + 3, yv - hh + 1, F.tablaD); ps(cx + 4, yv - hh, F.tablaD); ps(cx + 2, yv - hh + 1, F.tablaD); } else ps(cx + 2, yv - hh + 1, hex('#4a5060')); };
  casa(x0 + 6, 9, 7, hex('#c8b08a'), true); casa(x0 + 34, 7, 5, hex('#b0b0a8'), false); casa(x1 - 18, 10, 8, hex('#b8a07a'), true);
  { const wx = x0 + 52; for (let j = 0; j < 7; j++) { ps(wx, yv - 3 - j, F.tablaD); ps(wx + 5, yv - 3 - j, F.tablaD); } for (let i = -1; i < 7; i++) for (let j = 0; j < 4; j++) ps(wx + i, yv - 13 - j, j % 2 ? F.tablaS : F.tabla); }
  { const u = (t * 0.09) % 1, rx = Math.round(x0 - 6 + u * (x1 - x0 + 12)), ry = y1 - 3 - Math.round(Math.abs(Math.sin(t * 4)) * 2); for (let k = 0; k < 10; k++) { const a = k + t * 5; ps(rx + Math.round(Math.cos(a) * 2), ry + Math.round(Math.sin(a) * 2), k % 2 ? hex('#8a7a4a') : hex('#a89a6a')); } }
}

function f_cocina(R, t, o, cam) {
  const { rect, pset, disco, linea, poligono } = R, B = R.buf;
  const vapor = (x, y, n = 6, al = 16, c = hex('#f4f0ea')) => { for (let k = 0; k < n; k++) { const u = ((t * 0.5 + k / n) % 1), px = Math.round(x + Math.sin(u * 7 + t * 2 + k) * 2 * u), py = Math.round(y - u * al); if (u < 0.85 && f_umbral(px, py) < 0.9 - u) { pset(px, py, c); if (u > 0.3) pset(px + 1, py, f_mezcla(c, R.pget(px + 1, py), 0.5)); } } };
  if (cam === 'cerca') {
    // ── LA MESA DE CERCA
    const VEN = [152, 22, 236, 92];
    f_fijo(R, 'aur-cocina-cerca', () => {
      const B = R.buf;   // el búfer del fondo fijo (no la pantalla)
      // la pared de tablas encaladas, con el zócalo; el sol de la ventana pinta un trapecio cálido en la pared
      f_tablas(R, 0, 0, 319, 122, [hex('#e8dcc0'), hex('#c4b494'), hex('#f6ecd4')], 21, 4);
      for (let y = 0; y < 123; y++) for (let x = 0; x < 320; x++) { const d = Math.max(0, 1 - Math.hypot((x - 300) / 70, (y + 10) / 60)); if (d > 0) B[y * 320 + x] = f_mezcla(B[y * 320 + x], hex('#e4d8bc'), d * 0.8); }   // la esquina de Atom, calma
      // la estufa a la izquierda (el costado de hierro, el horno, la cafetera de hierro sobre la plancha)
      rect(0, 70, 44, 122, F.hierro); rect(0, 70, 44, 72, F.hierroL); rect(4, 80, 36, 104, F.hierroS); rect(6, 82, 34, 102, F.hierro); rect(30, 90, 33, 92, F.niquel); rect(0, 106, 44, 108, F.niquel); rect(2, 66, 46, 70, F.hierroS); rect(2, 66, 46, 66, F.hierroL);
      for (let x = 8; x < 34; x += 4) rect(x, 112, x + 1, 118, F.hierroS);
      rect(26, 34, 34, 66, F.hierroS); rect(27, 34, 28, 66, F.hierroL); rect(24, 48, 36, 50, F.hierroL); rect(0, 26, 34, 34, F.hierroS); rect(0, 26, 34, 27, F.hierroL); disco(30, 30, 4, F.hierroS); rect(4, 24, 6, 36, F.hierro);   // el tubo con su codo hasta la pared
      // la ventana: el marco, los seis cristales (la vista va aparte), las cortinas de cuadros, el geranio en el alféizar
      rect(VEN[0] - 4, VEN[1] - 4, VEN[2] + 4, VEN[3] + 6, F.blancaL); rect(VEN[0] - 3, VEN[1] - 3, VEN[2] + 3, VEN[3] + 5, F.blanca);
      rect(VEN[0] - 6, VEN[3] + 4, VEN[2] + 6, VEN[3] + 8, F.blancaS); rect(VEN[0] - 6, VEN[3] + 4, VEN[2] + 6, VEN[3] + 4, F.blancaL);
      for (const [a, b] of [[VEN[0] - 14, VEN[0] + 4], [VEN[2] - 4, VEN[2] + 14]]) for (let y = VEN[1] - 8; y < VEN[3] + 4; y++) for (let x = a; x <= b; x++) { const pl = (x - a + Math.round(Math.sin(y * 0.3) * 1)) % 4 === 0; pset(x, y, pl ? hex('#9a3028') : ((x >> 2) + (y >> 2)) % 2 ? hex('#c8463a') : hex('#f0e4d4')); }
      rect(VEN[0] - 16, VEN[1] - 10, VEN[2] + 16, VEN[1] - 8, F.tablaS);
      // EL TABLERO: el mantel de cuadros en perspectiva (los cuadros se achican hacia el fondo) y su caída delante
      for (let y = 122; y < 180; y++) { const f = (y - 122) / 38; for (let x = 64; x < 320; x++) {
        if (y > 160) { const pl = Math.floor((x - 64) / 9), c = ((Math.floor((x - 64) / 7) + Math.floor((y - 160) / 6)) % 2) ? F.mantelR : F.mantelB; pset(x, y, pl % 2 ? f_mezcla(c, F.k, 0.18) : c); continue; }
        const xv = (x - 180) / (0.55 + f * 0.6), yv2 = Math.log(1 + f * 6) * 9, cuadro = ((Math.floor((xv + 300) / 10) + Math.floor(yv2)) % 2); let c = cuadro ? F.mantelR : F.mantelB;
        if (((xv + 300) % 10) < 1.2 || (yv2 % 1) < 0.12) c = cuadro ? F.mantelS : F.mantelBS; pset(x, y, c); } }
      rect(64, 160, 320, 161, hex('#f8f0e4')); rect(64, 122, 320, 122, F.mantelS);
      // el suelo de la izquierda y la silla
      for (let y = 122; y < 180; y++) for (let x = 0; x < 64; x++) pset(x, y, y < 128 ? F.tablaD : ((x + Math.floor(y / 6) * 5) % 12 === 0) ? F.tablaS : h(x >> 2, y, 622) < 0.1 ? F.tablaS : F.tabla);
      rect(0, 122, 64, 124, F.tablaS);
      // la tabla del pan con la hogaza y el cuchillo; la mantequera; el azucarero; la cafetera de porcelana azul
      { const px = 98, py = 140; poligono([[px - 18, py + 4], [px - 12, py - 6], [px + 18, py - 6], [px + 22, py + 4]], F.tablaL); rect(px - 18, py + 4, px + 22, py + 6, F.tablaS);
        for (let j = 0; j < 12; j++) { const w = Math.round(Math.sqrt(1 - (j / 12) ** 2) * 14); rect(px - w, py - 2 - j, px + w, py - 2 - j, j < 3 ? hex('#a8682a') : j < 8 ? hex('#c8843a') : hex('#e0a050')); }
        for (let i = -9; i < 10; i += 5) linea(px + i, py - 12, px + i + 3, py - 6, hex('#8a4e1e')); rect(px + 15, py - 4, px + 16, py - 2, hex('#f0dcb0')); rect(px + 13, py - 3, px + 17, py - 3, hex('#f0dcb0'));
        linea(px - 14, py + 2, px + 2, py + 3, F.metalL); rect(px + 3, py + 2, px + 9, py + 3, F.tablaD); }
      { const mx = 138, my = 136; rect(mx - 7, my - 2, mx + 7, my, F.blancaS); rect(mx - 5, my - 6, mx + 5, my - 3, F.blancaL); rect(mx - 5, my - 6, mx + 5, my - 6, F.blanco); rect(mx - 1, my - 8, mx + 1, my - 7, F.blancaL); }
      { const sx = 226, sy = 132; rect(sx - 5, sy - 8, sx + 5, sy, F.blancaL); rect(sx + 3, sy - 8, sx + 5, sy, F.blancaS); rect(sx - 6, sy - 10, sx + 6, sy - 9, F.blanca); rect(sx - 1, sy - 12, sx + 1, sy - 11, F.blancaS); for (let i = -4; i < 4; i += 3) pset(sx + i, sy - 5, F.azulT); }
      { const cx = 292, cy = 140; for (let j = 0; j < 22; j++) { const w = Math.round(6 + Math.sin(j / 22 * Math.PI) * 5); rect(cx - w, cy - j, cx + w, cy - j, j > 18 ? hex('#2a4a8a') : hex('#3a62a8')); pset(cx + w, cy - j, hex('#2a4a8a')); pset(cx - w + 1, cy - j, hex('#6a8ac8')); }
        linea(cx + 10, cy - 14, cx + 18, cy - 20, hex('#2a4a8a')); linea(cx + 10, cy - 13, cx + 17, cy - 19, hex('#3a62a8')); for (let a = 0; a < 10; a++) pset(Math.round(cx - 11 - Math.sin(a / 9 * Math.PI) * 5), cy - 6 - a, hex('#2a4a8a')); rect(cx - 2, cy - 25, cx + 2, cy - 23, hex('#2a4a8a')); for (let k = 0; k < 4; k++) pset(cx - 4 + k * 3, cy - 10, F.blancaL); }
      // la taza con su plato
      { const tx = 250, ty = 156; rect(tx - 11, ty - 1, tx + 11, ty + 1, F.blancaS); rect(tx - 9, ty - 2, tx + 9, ty - 2, F.blanca); for (let j = 0; j < 9; j++) rect(tx - 6 + (j > 6 ? 1 : 0), ty - 3 - j, tx + 6 - (j > 6 ? 1 : 0), ty - 3 - j, j < 2 ? F.blancaS : F.blancaL); rect(tx - 5, ty - 12, tx + 5, ty - 11, hex('#5a3420')); rect(tx - 4, ty - 12, tx + 2, ty - 12, hex('#7a4a2a'));
        for (let a = 0; a < 8; a++) pset(Math.round(tx + 7 + Math.sin(a / 7 * Math.PI) * 3), ty - 5 - a, F.blancaS); rect(tx + 3, ty - 9, tx + 5, ty - 4, F.blanco); }
      // la cuchara junto a la taza
      linea(268, 158, 278, 152, F.metalL); rect(278, 151, 280, 152, F.metal);
    });
    f_vistaCocina(R, t, VEN, 70);
    // los parteluces de la ventana (encima de la vista) y el geranio que se mueve un poco
    rect(VEN[0] + 27, VEN[1], VEN[0] + 28, VEN[3], F.blanca); rect(VEN[0] + 56, VEN[1], VEN[0] + 57, VEN[3], F.blanca); rect(VEN[0], VEN[1] + 34, VEN[2], VEN[1] + 35, F.blanca);
    for (let y = VEN[1]; y <= VEN[3]; y++) for (let x = VEN[0]; x <= VEN[2]; x++) if (((x - y * 2 + 400) % 60) < 4) pset(x, y, f_mezcla(R.pget(x, y), F.blanco, 0.35));   // el reflejo del cristal
    { const gx = 194, gy = 98; rect(gx - 6, gy - 6, gx + 6, gy, hex('#b8603a')); rect(gx - 7, gy - 7, gx + 7, gy - 6, hex('#c8784a')); for (let k = 0; k < 9; k++) { const m = Math.round(Math.sin(t * 1.2 + k) * 0.8); disco(gx - 7 + k * 2 + m, gy - 10 - (k % 3) * 2, 2, hex('#4a7a3a')); } for (const [fx, fy] of [[gx - 4, gy - 16], [gx + 3, gy - 17], [gx + 7, gy - 13]]) { disco(fx, fy, 2, hex('#d83a4a')); pset(fx - 1, fy - 1, hex('#f07080')); } }
    // la llama de la estufa que asoma por la rejilla y el vapor de la cafetera
    { const fl = Math.sin(t * 7) > 0; for (let x = 9; x < 34; x += 4) rect(x, 114, x, 117, fl ? F.fuego : F.brasa); }
    // el haz de sol de la mañana que cruza la mesa (tramado)
    for (let y = 122; y < 161; y++) for (let x = 120; x < 300; x++) { const u = (x - 150 - (y - 122) * 1.4); if (u < 0 || u > 60) continue; if (f_umbral(x, y) < 0.35 * Math.sin(u / 60 * Math.PI)) B[y * 320 + x] = f_mezcla(B[y * 320 + x], hex('#fff0c0'), 0.3); }
    if (o.periodico !== false) c_periodico(R, 178, 158, t, { escala: 2.8, plano: 0.35 });
    vapor(250, 142, 7, 18); vapor(312, 116, 4, 10);
    // la mosca que revolotea y se posa
    { const a = t * 2.1, posa = Math.sin(t * 0.7) > 0.6, mx = posa ? 120 : Math.round(150 + Math.cos(a) * 30 + Math.sin(a * 2.3) * 10), my = posa ? 132 : Math.round(110 + Math.sin(a * 1.7) * 12); pset(mx, my, F.k); pset(mx + 1, my, F.k); if (!posa && Math.floor(t * 20) % 2) { pset(mx, my - 1, hex('#c8d0e0')); pset(mx + 1, my - 1, hex('#c8d0e0')); } }
    return { suelo: 176, libre: [14, 56], mesa: [64, 122, 320, 160], ventana: VEN, periodico: [178, 158, 2.8], taza: [250, 156], pan: [98, 140], cafetera: [292, 140] };
  }
  // ── LA COCINA, GENERAL
  const VEN = [176, 52, 246, 108];
  f_fijo(R, 'aur-cocina', () => {
      const B = R.buf;   // el búfer del fondo fijo (no la pantalla)
    // la pared de tablas encaladas y el zócalo de tablas verticales; la esquina de Atom, tranquila
    f_tablas(R, 0, 0, 319, 116, [hex('#e8dcc0'), hex('#c8b898'), hex('#f6ecd4')], 22, 4);
    for (let y = 0; y < 60; y++) for (let x = 250; x < 320; x++) { const d = Math.max(0, 1 - Math.hypot((x - 302) / 56, (y + 4) / 50)); if (d > 0) B[y * 320 + x] = f_mezcla(B[y * 320 + x], hex('#e6dac0'), d * 0.85); }
    f_tablasV(R, 0, 116, 319, 144, [hex('#7a9a8a'), hex('#5a7a6a'), hex('#9ab8a8')], 5, 6); rect(0, 116, 319, 117, F.tablaD); rect(0, 118, 319, 118, hex('#aac8b8'));
    rect(0, 144, 319, 146, F.tablaD);
    // el suelo de tablas en perspectiva, con nudos y una alfombra de trapo bajo la mesa
    for (let y = 147; y < 180; y++) { const f = (y - 147) / 33; for (let x = 0; x < 320; x++) { const xv = (x - 160) / (0.7 + f * 0.7), tb = Math.floor((xv + 500) / 12), j = ((xv + 500) % 12 + 12) % 12;
      B[y * 320 + x] = j < 0.9 ? F.tablaD : (h(tb, (y / 2) | 0, 623) < 0.08 ? F.tablaS : (x * 3 + y * 7 + tb) % 37 === 0 ? F.tablaL : F.tabla); } }
    for (let y = 156; y < 176; y++) for (let x = 90; x < 200; x++) { const e = ((x - 145) / 55) ** 2 + ((y - 166) / 10) ** 2; if (e < 1) B[y * 320 + x] = e > 0.85 ? hex('#6a4a5a') : [hex('#b86a5a'), hex('#d8b880'), hex('#6a8aa8'), hex('#a8a090')][Math.floor(Math.sqrt(e) * 7 + (x >> 3) * 0) % 4]; }
    // la cocina de hierro: la plancha, el horno con su puerta niquelada, las patas, el depósito del agua, el tubo hasta la pared
    { const x0 = 14, x1 = 74; rect(x0, 112, x1, 140, F.hierro); rect(x0, 112, x1, 113, F.hierroL); rect(x0 - 2, 108, x1 + 2, 112, F.hierroS); rect(x0 - 2, 108, x1 + 2, 108, F.hierroL);
      rect(x0 + 4, 117, x0 + 28, 135, F.hierroS); rect(x0 + 5, 118, x0 + 27, 134, F.hierro); rect(x0 + 22, 125, x0 + 26, 126, F.niquel); for (let i = 0; i < 3; i++) rect(x0 + 8, 121 + i * 4, x0 + 20, 121 + i * 4, F.hierroL);
      rect(x0 + 32, 117, x0 + 44, 128, F.hierroS); for (let x = x0 + 34; x < x0 + 43; x += 3) rect(x, 119, x + 1, 126, hex('#1a1414')); rect(x0 + 48, 114, x1 - 2, 138, F.metalS); rect(x0 + 49, 114, x0 + 51, 138, F.metalL);
      rect(x0, 140, x0 + 3, 146, F.hierroS); rect(x1 - 3, 140, x1, 146, F.hierroS); rect(x0, 106, x1, 107, F.niquel);
      rect(x0 + 38, 30, x0 + 44, 107, F.hierroS); rect(x0 + 39, 30, x0 + 40, 107, F.hierroL); rect(x0 + 36, 60, x0 + 46, 62, F.hierroL); rect(x0 + 36, 26, x0 + 54, 32, F.hierroS); rect(x0 + 36, 26, x0 + 54, 26, F.hierroL); disco(x0 + 56, 29, 4, F.blancaS); disco(x0 + 56, 29, 3, F.hierroS);
      // la cafetera de hierro esmaltado y la tetera sobre la plancha
      for (let j = 0; j < 12; j++) { const w = Math.round(3 + j * 0.35); rect(x0 + 12 - w, 107 - j, x0 + 12 + w, 107 - j, j > 9 ? hex('#3a5a7a') : hex('#4a6a8a')); } linea(x0 + 17, 103, x0 + 21, 98, hex('#3a5a7a')); rect(x0 + 10, 94, x0 + 14, 95, hex('#2a4a6a'));
      disco(x0 + 32, 103, 5, F.metalS); rect(x0 + 27, 103, x0 + 37, 107, F.metalS); disco(x0 + 31, 102, 3, F.metal); linea(x0 + 28, 97, x0 + 36, 97, F.hierro); linea(x0 + 37, 103, x0 + 41, 100, F.metalS); }
    // la leñera con troncos
    rect(78, 128, 94, 146, F.tablaS); f_tablas(R, 79, 129, 93, 145, [F.tabla, F.tablaS, F.tablaL], 9, 4); for (let k = 0; k < 5; k++) { disco(81 + k * 3, 126, 2, F.tablaL); pset(81 + k * 3, 126, F.tablaS); }
    // la repisa con tarros, latas y platos en su listón; los cazos colgados
    rect(84, 72, 156, 74, F.tablaS); rect(84, 72, 156, 72, F.tablaL); for (const bx of [88, 150]) linea(bx, 75, bx + 4, 80, F.tablaD);
    for (let k = 0; k < 7; k++) { const jx = 88 + k * 10, jh = 8 + (k % 3) * 2; rect(jx, 72 - jh, jx + 6, 71, [hex('#c8d4c8'), hex('#c84a3a'), hex('#d8c070'), hex('#7a9ab8')][k % 4]); rect(jx, 72 - jh, jx + 6, 72 - jh + 1, k % 2 ? F.metal : hex('#8a6a4a')); rect(jx + 1, 72 - jh + 3, jx + 1, 70, F.blancaL); }
    rect(84, 50, 156, 51, F.tablaS); for (let k = 0; k < 6; k++) { const px = 90 + k * 11; disco(px, 44, 5, F.blancaS); disco(px, 44, 4, F.blancaL); disco(px, 44, 2, hex('#7a9ab8')); }
    for (let k = 0; k < 3; k++) { const cx = 100 + k * 16; rect(cx, 80, cx, 84, F.hierro); disco(cx, 90, 5 - k, F.hierroS); disco(cx - 1, 89, 3 - (k >> 1), F.hierroL); }
    // la ventana: el marco, el alféizar, las cortinas de cuadros recogidas, la vara
    rect(VEN[0] - 4, VEN[1] - 4, VEN[2] + 4, VEN[3] + 4, F.blancaL); rect(VEN[0] - 3, VEN[1] - 3, VEN[2] + 3, VEN[3] + 3, F.blanca); rect(VEN[0] - 6, VEN[3] + 3, VEN[2] + 6, VEN[3] + 7, F.blancaS); rect(VEN[0] - 6, VEN[3] + 3, VEN[2] + 6, VEN[3] + 3, F.blancaL);
    rect(VEN[0] - 14, VEN[1] - 9, VEN[2] + 14, VEN[1] - 8, F.tablaD);
    for (const [a, b, sg] of [[VEN[0] - 12, VEN[0] + 6, 1], [VEN[2] - 6, VEN[2] + 12, -1]]) for (let y = VEN[1] - 7; y < VEN[3] + 2; y++) { const ata = y > VEN[1] + 30 && y < VEN[1] + 36, w = y < VEN[1] + 33 ? (b - a) * (1 - (y - VEN[1]) / 80) : (b - a) * (0.5 + (y - VEN[1] - 33) / 50);
      for (let x = 0; x <= w; x++) { const xx = sg > 0 ? a + x : b - x; pset(xx, y, ata ? hex('#7a2a20') : ((xx >> 2) + (y >> 2)) % 2 ? F.mantelR : F.mantelB); } }
    // el reloj de pared (la esfera sin números, solo marcas) y su caja de madera
    rect(262, 50, 282, 84, F.tablaD); rect(263, 51, 281, 83, F.tabla); rect(261, 49, 283, 50, F.tablaS); disco(272, 60, 7, F.tablaD); disco(272, 60, 6, F.blancaL); for (let k = 0; k < 12; k++) pset(Math.round(272 + Math.cos(k * 0.5236) * 5), Math.round(60 + Math.sin(k * 0.5236) * 5), F.tinta); linea(272, 60, 272, 56, F.tinta); linea(272, 60, 275, 61, F.tinta);
    rect(266, 69, 278, 80, hex('#2a2018')); rect(266, 69, 278, 69, F.tablaS);
    // la puerta trasera con su cristal
    rect(260, 108, 292, 146, F.tablaD); f_tablasV(R, 263, 111, 289, 146, [hex('#8a6a48'), hex('#6a4e34'), hex('#a8845a')], 6, 7); rect(267, 114, 285, 124, hex('#e4ecf0')); rect(267, 114, 285, 115, F.blancaL); rect(276, 114, 276, 124, F.tablaD); pset(286, 130, F.niquel); pset(286, 131, F.metalS);
    // la mesa (el tablero en el mantel de cuadros que cae, las patas torneadas) y las dos sillas de travesaños
    { const x0 = 96, x1 = 176, ty = 140; for (const lx of [x0 + 4, x1 - 6]) { rect(lx, ty + 8, lx + 2, 152, F.tablaS); rect(lx, ty + 8, lx, 152, F.tablaL); rect(lx - 1, 148, lx + 3, 149, F.tablaS); }
      for (let y = ty - 2; y <= ty + 7; y++) for (let x = x0 - 2; x <= x1 + 2; x++) { const c = ((Math.floor((x - x0) / 5) + Math.floor((y - ty) / 4)) % 2) ? F.mantelR : F.mantelB; pset(x, y, y < ty ? f_mezcla(c, F.blanco, 0.2) : (x - x0) % 12 === 0 ? f_mezcla(c, F.k, 0.2) : c); }
      for (let x = x0 - 2; x <= x1 + 2; x += 3) pset(x, ty + 8, F.mantelS);
      for (const [cx, d] of [[x0 - 12, 1], [x1 + 12, -1]]) { rect(cx - 4, 144, cx + 4, 146, F.tablaS); rect(cx - 4, 144, cx + 4, 144, F.tablaL); rect(cx - d * 4, 130, cx - d * 4 + 1, 152, F.tablaS); for (let y = 132; y < 143; y += 4) rect(Math.min(cx - d * 4, cx - d * 4 + d * 3), y, Math.max(cx - d * 4, cx - d * 4 + d * 3), y, F.tabla); rect(cx + d * 4, 146, cx + d * 4, 152, F.tablaS); linea(cx - 4, 150, cx + 4, 150, F.tablaS); } }
  });
  f_vistaCocina(R, t, VEN, 88);
  rect(VEN[0] + 23, VEN[1], VEN[0] + 24, VEN[3], F.blanca); rect(VEN[0] + 47, VEN[1], VEN[0] + 48, VEN[3], F.blanca); rect(VEN[0], VEN[1] + 27, VEN[2], VEN[1] + 28, F.blanca);
  for (let y = VEN[1]; y <= VEN[3]; y++) for (let x = VEN[0]; x <= VEN[2]; x++) if (((x - y * 2 + 400) % 50) < 3) pset(x, y, f_mezcla(R.pget(x, y), F.blanco, 0.3));
  // el haz de sol que entra por la ventana y cae al suelo (tramado, cálido) y las motas de polvo en él
  for (let y = VEN[3]; y < 180; y++) { const a = VEN[0] - (y - VEN[3]) * 0.9, b = VEN[2] - (y - VEN[3]) * 0.55; for (let x = Math.max(0, Math.round(a)); x < Math.min(320, b); x++) if (f_umbral(x, y) < (y > 146 ? 0.45 : 0.22)) B[y * 320 + x] = f_mezcla(B[y * 320 + x], hex('#fff0c0'), y > 146 ? 0.3 : 0.18); }
  for (let k = 0; k < 10; k++) { const u = ((t * 0.05 + h(k, 1, 624)) % 1), y = Math.round(VEN[3] + 4 + u * 50), x = Math.round(VEN[0] + 10 - (y - VEN[3]) * 0.7 + h(k, 2, 624) * 40 + Math.sin(t + k) * 2); if (Math.sin(t * 2 + k) > -0.3) pset(x, y, hex('#fff8e0')); }
  // el péndulo del reloj
  { const a = Math.sin(t * 3.1) * 0.35; linea(272, 70, Math.round(272 + Math.sin(a) * 7), Math.round(70 + Math.cos(a) * 7), F.ocre); disco(Math.round(272 + Math.sin(a) * 7), Math.round(70 + Math.cos(a) * 7), 1, hex('#f0c850')); }
  // la fragua de la cocina: las brasas por la rejilla, el vapor de la cafetera y de la tetera
  { const fl = Math.sin(t * 6) * 0.5 + Math.sin(t * 9.7) * 0.5; for (let x = 48; x < 57; x += 3) rect(x, 120, x, 125, fl > 0 ? F.fuego : F.brasa); for (let x = 47; x < 59; x++) if (f_umbral(x, 128) < 0.5) pset(x, 128, f_mezcla(R.pget(x, 128), F.fuego, 0.3)); }
  vapor(33, 94, 7, 20); vapor(55, 92, 5, 14);
  // lo que hay en la mesa: el periódico abierto, el pan, dos tazas que humean
  c_periodico(R, 134, 140, t, { escala: 0.9, plano: 0.4 });
  { rect(104, 135, 116, 139, hex('#c8843a')); rect(105, 134, 115, 134, hex('#e0a050')); rect(106, 133, 114, 133, hex('#e0a050')); for (const tx of [158, 168]) { rect(tx - 2, 134, tx + 2, 139, F.blancaL); rect(tx - 2, 134, tx + 2, 134, hex('#5a3420')); pset(tx + 3, 136, F.blancaS); } vapor(158, 132, 4, 9); vapor(168, 132, 4, 9); }
  // el gato que duerme junto a la estufa (respira; la cola se mueve a ratos)
  { const gx = 84, gy = 158, r = Math.sin(t * 1.6) > 0 ? 1 : 0, c = hex('#d8883a'), s = hex('#a8602a'); rect(gx - 6, gy - 4 - r, gx + 4, gy, c); rect(gx - 6, gy - 1, gx + 4, gy, s); for (let x = gx - 4; x < gx + 4; x += 3) pset(x, gy - 3 - r, s); rect(gx + 3, gy - 5, gx + 7, gy - 1, c); pset(gx + 4, gy - 6, c); pset(gx + 7, gy - 6, c); pset(gx + 6, gy - 3, s);
    const cola = Math.sin(t * 0.8) > 0.5 ? 1 : 0; linea(gx - 6, gy, gx - 10, gy - 1 - cola, c); }
  return { suelo: 160, libre: [100, 260], mesa: [96, 140, 176, 152], ventana: VEN, puerta: [263, 111, 289, 146], estufa: [14, 74], periodico: [134, 140, 0.9], taza: [158, 139] };
}

// la prensa plana con su volante (gira), los pliegos que salen y el cajista pequeño que la alimenta
function f_prensa(R, x, y, t, s = 1) {
  const { rect, pset, disco, linea } = R, g = t * 3;
  rect(x, y - 30, x + 60, y - 4, F.hierro); rect(x, y - 30, x + 60, y - 29, F.hierroL); rect(x + 2, y - 4, x + 6, y, F.hierroS); rect(x + 54, y - 4, x + 58, y, F.hierroS);
  disco(x + 30, y - 32, 9, F.hierroS); disco(x + 30, y - 32, 8, F.hierro); disco(x + 30, y - 32, 3, F.hierroL);   // el cilindro
  rect(x + 8, y - 36, x + 22, y - 34, F.papel); rect(x + 8, y - 36, x + 22, y - 36, F.blancaL);   // la mesa de alimentar con el pliego
  const sal = ((t * 0.7) % 1); rect(x + 40 + Math.round(sal * 14), y - 27, x + 54 + Math.round(sal * 14), y - 26, F.papel);   // el pliego impreso que sale
  rect(x + 62, y - 14, x + 78, y - 4, F.tablaS); for (let k = 0; k < 5; k++) rect(x + 63, y - 5 - k, x + 77, y - 5 - k, k % 2 ? F.papel : F.papelS);   // la pila de pliegos
  // el volante con sus radios que giran y la correa
  const vx = x + 74, vy = y - 30, vr = 13; for (let a = 0; a < 60; a++) { const an = a / 60 * Math.PI * 2; pset(Math.round(vx + Math.cos(an) * vr), Math.round(vy + Math.sin(an) * vr), F.hierroS); pset(Math.round(vx + Math.cos(an) * (vr - 1)), Math.round(vy + Math.sin(an) * (vr - 1)), an > Math.PI ? F.hierroL : F.hierro); }
  for (let k = 0; k < 6; k++) { const an = g + k * Math.PI / 3; linea(vx, vy, Math.round(vx + Math.cos(an) * (vr - 1)), Math.round(vy + Math.sin(an) * (vr - 1)), F.hierro); } disco(vx, vy, 2, F.hierroL);
  linea(vx - 2, vy + vr, x + 34, y - 24, F.tablaD); linea(vx + 2, vy - vr, x + 34, y - 40, F.tablaD);
  // el cajista (pequeño, de fondo) que mete pliegos: sube y baja el brazo
  const cx = x + 4, cy = y - 2, b = Math.sin(t * 4.4) > 0 ? 1 : 0; rect(cx - 1, cy - 4, cx + 1, cy, hex('#3a3a3a')); rect(cx - 2, cy - 11, cx + 2, cy - 5, F.blancaL); rect(cx - 1, cy - 10, cx + 1, cy - 6, hex('#3a3a4a')); rect(cx - 1, cy - 14, cx + 1, cy - 12, F.piel); rect(cx - 2, cy - 15, cx + 2, cy - 15, hex('#2a2a2a')); linea(cx + 2, cy - 10, cx + 6, cy - 12 - b * 2, F.blancaL);
}

// el telégrafo: la caja de madera con el resonador cuyo brazo tecletea y el manipulador; s: escala (1 o 2)
function f_telegrafo(R, x, y, t, s = 1) {
  const { rect, pset, linea } = R, golpe = Math.sin(t * 17) + Math.sin(t * 9.1) > 0.6 ? 1 : 0, S = (v) => Math.round(v * s);
  rect(x - S(8), y - S(3), x + S(8), y, F.tablaS); rect(x - S(8), y - S(3), x + S(8), y - S(3), F.tablaL);
  rect(x - S(6), y - S(8), x - S(5), y - S(3), F.ocre); rect(x + S(1), y - S(8), x + S(2), y - S(3), F.ocre); rect(x - S(6), y - S(9) + golpe * s, x + S(3), y - S(8) + golpe * s, F.metalL);   // el resonador
  rect(x + S(4), y - S(5), x + S(7), y - S(3), F.metalS); pset(x + S(7), y - S(6) + golpe, F.k);   // el manipulador
  if (golpe && Math.floor(t * 20) % 2) pset(x - S(2), y - S(10), F.luzL);
}

// un sobre de carta (cerrado): el papel, la solapa en V, el sello y el matasellos (símbolos, sin letras)
function f_sobre(R, x, y, w, k, B0 = null) {
  const { rect, pset, linea } = R, hh = Math.round(w * 0.6), col = [hex('#ece4cc'), hex('#f2ecdc'), hex('#e4d8bc'), hex('#d8e0e4')][k % 4];
  rect(x, y, x + w, y + hh, col); rect(x, y + hh, x + w, y + hh, f_mezcla(col, F.k, 0.3)); linea(x, y, x + (w >> 1), y + (hh >> 1), f_mezcla(col, F.k, 0.18)); linea(x + w, y, x + (w >> 1), y + (hh >> 1), f_mezcla(col, F.k, 0.18));
  rect(x + w - 3, y + 1, x + w - 1, y + 3, [F.rojoG, F.azulT, F.verdeT][k % 3]); for (let a = 0; a < 6; a++) pset(Math.round(x + w - 6 + Math.cos(a) * 2), Math.round(y + 3 + Math.sin(a) * 2), hex('#5a5a6a'));
  for (let i = 0; i < 2; i++) rect(x + 3, y + hh - 4 + i * 2, x + w - 8 + i * 3, y + hh - 4 + i * 2, hex('#7a7468'));
}

function f_redaccion(R, t, o, cam) {
  const { rect, pset, disco, linea, poligono } = R, B = R.buf;
  const quinque = (x, y, s = 1) => { const S = (v) => Math.round(v * s), fl = Math.sin(t * 9 + x) * 0.5 + Math.sin(t * 13.3) * 0.5;
    for (let j = -S(14); j <= S(14); j++) for (let i = -S(16); i <= S(16); i++) { const d = Math.hypot(i, j); if (d > S(16) || d < S(3)) continue; if (f_umbral(x + i, y - S(8) + j) < (1 - d / S(16)) * (0.5 + fl * 0.08)) pset(x + i, y - S(8) + j, f_mezcla(R.pget(x + i, y - S(8) + j), F.luz, 0.3)); }
    rect(x - S(4), y - S(4), x + S(4), y, hex('#3a6a4a')); rect(x - S(4), y - S(4), x - S(3), y, hex('#5a8a6a')); rect(x - S(5), y, x + S(5), y, F.ocre); rect(x - S(2), y - S(5), x + S(2), y - S(5), F.ocre);
    rect(x - S(2), y - S(13), x + S(2), y - S(6), hex('#f4ecd0')); rect(x - S(1), y - S(15), x + S(1), y - S(13), hex('#e8e0c8')); rect(x - S(1) + (fl > 0.4 ? 1 : 0), y - S(10), x, y - S(7), F.luz); pset(x, y - S(9), F.luzL); };
  if (cam === 'cerca') {
    // ── EL ESCRITORIO DE CERCA
    f_fijo(R, 'aur-red-cerca', () => {
      const B = R.buf;   // el búfer del fondo fijo (no la pantalla)
      // la pared de ladrillo del fondo, el casillero de cartas y la prensa lejos (más oscura)
      for (let y = 0; y < 124; y++) for (let x = 0; x < 320; x++) { const fila = (y / 5) | 0, j = y % 5 === 4 || (x + (fila % 2) * 6) % 12 === 0; B[y * 320 + x] = j ? hex('#8a7464') : h((x + (fila % 2) * 6) / 12 | 0, fila, 625) < 0.2 ? F.ladrilloS : h(x, y, 626) < 0.06 ? F.ladrilloL : F.ladrillo; }
      for (let y = 0; y < 60; y++) for (let x = 252; x < 320; x++) { const d = Math.max(0, 1 - Math.hypot((x - 300) / 50, (y + 4) / 46)); if (d > 0) B[y * 320 + x] = f_mezcla(B[y * 320 + x], hex('#8e5a46'), d * 0.8); }
      { const x0 = 14, x1 = 120; rect(x0 - 2, 24, x1 + 2, 124, F.tablaD); for (let r = 0; r < 6; r++) for (let c = 0; c < 7; c++) { const cx = x0 + c * 15, cy = 26 + r * 16; rect(cx, cy, cx + 13, cy + 14, hex('#2a1a12')); rect(cx, cy + 13, cx + 13, cy + 14, F.tablaS);
        const n = Math.floor(h(c, r, 627) * 4); for (let k = 0; k < n; k++) rect(cx + 1 + k, cy + 6 + k * 2, cx + 11 - k, cy + 12, k % 2 ? F.papel : F.papelS); } }
      // los pliegos tendidos en el cordel
      linea(190, 30, 268, 33, hex('#5a4a3a')); for (let k = 0; k < 4; k++) { const px = 194 + k * 19, py = 31 + Math.round(k * 0.7); rect(px, py, px + 14, py + 20, F.papel); rect(px, py, px + 14, py + 3, F.tinta); for (let i = 0; i < 4; i++) rect(px + 2, py + 6 + i * 3, px + 12 - (i % 2) * 3, py + 6 + i * 3, F.tintaS); rect(px + 6, py - 1, px + 7, py + 1, F.tablaS); }
      // EL TABLERO: madera con vetas y el secante verde; el canto delante
      for (let y = 124; y < 180; y++) for (let x = 60; x < 320; x++) { const v = Math.sin(y * 1.3 + Math.sin(x * 0.045 + y * 0.21) * 2.6) + (h(x >> 4, y, 628) - 0.5) * 0.9; B[y * 320 + x] = y > 172 ? (y === 173 ? F.tablaL : F.tablaS) : v > 1.05 ? F.tablaL : v < -0.75 ? F.tablaS : F.tabla; }
      poligono([[100, 132], [250, 132], [262, 166], [90, 166]], hex('#3a6a4a')); linea(100, 132, 250, 132, hex('#5a8a6a')); linea(90, 166, 262, 166, hex('#2a4a3a')); poligono([[100, 132], [110, 132], [92, 160], [90, 166]], F.tablaD); poligono([[240, 132], [250, 132], [262, 166], [258, 160]], F.tablaD);   // las cantoneras de cuero del secante
      // el suelo a la izquierda
      for (let y = 124; y < 180; y++) for (let x = 0; x < 60; x++) B[y * 320 + x] = (x + Math.floor(y / 5) * 7) % 14 === 0 ? F.tablaD : h(x >> 2, y, 629) < 0.1 ? F.tablaS : hex('#8a6a48');
      rect(58, 124, 60, 180, F.tablaD);
      // el tintero con la pluma, el abrecartas, el pincho de notas, la regla
      { const ix = 284, iy = 146; rect(ix - 7, iy - 8, ix + 7, iy, hex('#2a2a3a')); rect(ix - 7, iy - 8, ix - 5, iy, hex('#4a4a6a')); rect(ix - 3, iy - 11, ix + 3, iy - 8, hex('#1a1a2a')); linea(ix, iy - 11, ix + 8, iy - 26, F.blancaL); linea(ix + 1, iy - 11, ix + 9, iy - 25, F.blancaS); for (let k = 0; k < 6; k++) pset(ix + 4 + k, iy - 18 - k * 1.3 + 2, F.blancaL); }
      linea(104, 172, 138, 168, F.metalL); rect(98, 171, 104, 173, F.tablaD);
      { const px = 74, py = 160; rect(px - 6, py, px + 6, py + 2, F.hierroS); linea(px, py, px, py - 18, F.metalL); for (let k = 0; k < 4; k++) rect(px - 5 + k, py - 3 - k * 3, px + 5 - k, py - 2 - k * 3, k % 2 ? F.papel : F.papelS); }
      rect(264, 168, 314, 170, F.tablaL); for (let x = 266; x < 314; x += 4) pset(x, 168, F.tablaD);
    });
    // la prensa del fondo, a través de la puerta del taller (un hueco oscuro con su volante)
    { rect(132, 38, 184, 124, hex('#3a2a22')); for (let y = 38; y < 124; y++) for (let x = 132; x < 185; x++) if (f_umbral(x, y) < (y - 38) / 200) pset(x, y, hex('#2a1e18'));   // el taller de la prensa, al fondo por la puerta
      rect(134, 98, 172, 124, hex('#26262e')); rect(134, 98, 172, 99, hex('#4a4a58')); R.disco(150, 92, 7, hex('#2e2e38')); R.disco(150, 92, 2, hex('#5a5a68')); rect(140, 84, 156, 85, F.papelS);
      const g = t * 3; R.recorte([132, 38, 184, 124]); for (let a = 0; a < 90; a++) pset(Math.round(168 + Math.cos(a / 14.3) * 14), Math.round(80 + Math.sin(a / 14.3) * 14), a < 45 ? hex('#5a5a68') : hex('#7a7a8a')); for (let k = 0; k < 6; k++) { const an = g + k * 1.047; linea(168, 80, Math.round(168 + Math.cos(an) * 13), Math.round(80 + Math.sin(an) * 13), hex('#5a5a66')); } R.disco(168, 80, 2, hex('#8a8a9a')); R.recorte(null);
      if (Math.sin(t * 2) > 0) { rect(176, 104, 178, 110, F.blancaL); rect(176, 100, 178, 102, F.piel); }   // el cajista que pasa
      rect(130, 36, 132, 124, F.tablaD); rect(184, 36, 186, 124, F.tablaD); rect(130, 35, 186, 37, F.tablaD); rect(131, 36, 131, 124, F.tablaL); }
    quinque(80, 136, 1.4);
    f_telegrafo(R, 214, 176, t, 2);
    // EL MONTÓN DE CARTAS QUE CRECE: cada carta nueva cae girando y se posa
    const n = Math.round(4 + 20 * (o.cartas ?? Math.min(1, t / 9))), cx = 160, cy = 160;
    for (let k = 0; k < n; k++) { const dx = Math.round((h(k, 1, 630) - 0.5) * 18), dy = -Math.round(k * 1.6); f_sobre(R, cx - 13 + dx, cy - 9 + dy, 26, k); }
    { const fr = ((o.cartas == null ? t / 9 * 20 : 0) % 1); if (o.cartas == null && n < 24) { const y = Math.round(lerp(40, cy - 9 - n * 1.6, fr * fr)), x = Math.round(cx - 13 + Math.sin(fr * 9) * 8); f_sobre(R, x, y, 26, n); } }
    return { suelo: 176, libre: [14, 54], mesa: [60, 124, 320, 180], cartas: [cx, cy - Math.round(n * 1.6)], telegrafo: [214, 176], tintero: [284, 146], quinque: [80, 136] };
  }
  // ── LA REDACCIÓN, GENERAL
  f_fijo(R, 'aur-redaccion', () => {
      const B = R.buf;   // el búfer del fondo fijo (no la pantalla)
    // la pared de ladrillo con su zócalo de tablas; la esquina de Atom, tranquila
    for (let y = 0; y < 140; y++) for (let x = 0; x < 320; x++) { const fila = (y / 4) | 0, j = y % 4 === 3 || (x + (fila % 2) * 5) % 10 === 0; B[y * 320 + x] = j ? hex('#9a8070') : h((x + (fila % 2) * 5) / 10 | 0, fila, 631) < 0.2 ? F.ladrilloS : h(x, y, 632) < 0.05 ? F.ladrilloL : F.ladrillo; }
    for (let y = 0; y < 64; y++) for (let x = 246; x < 320; x++) { const d = Math.max(0, 1 - Math.hypot((x - 302) / 56, (y + 4) / 54)); if (d > 0) B[y * 320 + x] = f_mezcla(B[y * 320 + x], hex('#94584a'), d * 0.85); }
    f_tablasV(R, 0, 118, 319, 140, [F.tablaS, F.tablaD, F.tabla], 6, 8); rect(0, 118, 319, 118, F.tablaL);
    for (let y = 140; y < 180; y++) { const f = (y - 140) / 40; for (let x = 0; x < 320; x++) { const xv = (x - 160) / (0.7 + f * 0.7), tb = Math.floor((xv + 500) / 12), j = ((xv + 500) % 12 + 12) % 12; B[y * 320 + x] = j < 0.9 ? F.tablaD : h(tb, (y / 2) | 0, 633) < 0.08 ? F.tablaS : hex('#94744e'); } }
    for (let k = 0; k < 7; k++) { const x = 60 + Math.round(h(k, 1, 634) * 220), y = 146 + Math.round(h(k, 2, 634) * 30); disco(x, y, 1 + (k % 2), hex('#2a2628')); }   // manchas de tinta
    // la ventana de arco con la calle (de día) y el quinqué de pared
    { const x0 = 150, x1 = 190, y0 = 34, y1 = 96; for (let y = y0 - 12; y <= y1; y++) for (let x = x0 - 3; x <= x1 + 3; x++) { const arco = y < y0 ? Math.hypot(x - 170, (y - y0) * 1.7) <= 23 : true; if (arco) pset(x, y, F.ladrilloL); }
      for (let y = y0 - 10; y <= y1 - 2; y++) for (let x = x0; x <= x1; x++) { if (y < y0 && Math.hypot(x - 170, (y - y0) * 1.7) > 20) continue; pset(x, y, y < 70 ? (y < 50 ? hex('#8ac0e8') : hex('#a8d0ec')) : y < 74 ? hex('#c8b08a') : hex('#b89a72')); }
      for (let k = 0; k < 3; k++) { rect(x0 + 2 + k * 13, 56 - k * 3, x0 + 11 + k * 13, 72, [hex('#c8b08a'), hex('#b0b0b8'), hex('#c8a07a')][k]); rect(x0 + 4 + k * 13, 60 - k * 3, x0 + 6 + k * 13, 63 - k * 3, hex('#4a5060')); }
      rect(169, y0 - 10, 170, y1 - 2, F.blancaL); rect(x0, 64, x1, 65, F.blancaL); rect(x0 - 5, y1 - 2, x1 + 5, y1 + 2, F.blancaS); rect(x0 - 5, y1 - 2, x1 + 5, y1 - 2, F.blancaL); }
    // el casillero de cartas
    { const x0 = 6, x1 = 46; rect(x0 - 2, 62, x1 + 2, 140, F.tablaD); for (let r = 0; r < 7; r++) for (let c = 0; c < 4; c++) { const cx = x0 + c * 10, cy = 64 + r * 10; rect(cx, cy, cx + 9, cy + 9, hex('#2a1a12')); rect(cx, cy + 9, cx + 9, cy + 9, F.tablaS); const n = Math.floor(h(c, r, 635) * 4); for (let k = 0; k < n; k++) rect(cx + 1, cy + 8 - k * 2, cx + 8, cy + 8 - k * 2, k % 2 ? F.papel : F.papelS); }
      rect(x0 - 2, 134, x1 + 2, 140, F.tablaS); }
    // los pliegos tendidos a secar en un cordel
    linea(54, 22, 140, 26, hex('#4a3a2a')); for (let k = 0; k < 4; k++) { const px = 58 + k * 20, py = 23 + k; rect(px, py, px + 12, py + 17, F.papel); rect(px, py, px + 12, py + 2, F.tinta); for (let i = 0; i < 4; i++) rect(px + 2, py + 5 + i * 3, px + 10 - (i % 2) * 2, py + 5 + i * 3, F.tintaS); rect(px + 5, py - 1, px + 6, py + 1, F.tablaS); }
    // el reloj de pared redondo (marcas sin números)
    disco(216, 38, 9, F.tablaD); disco(216, 38, 8, F.blancaL); for (let k = 0; k < 12; k++) pset(Math.round(216 + Math.cos(k * 0.5236) * 6), Math.round(38 + Math.sin(k * 0.5236) * 6), F.tinta); linea(216, 38, 216, 33, F.tinta); linea(216, 38, 220, 38, F.tinta);
    // la estufa de barriga con su tubo
    { const sx = 120, sy = 140; for (let j = 0; j < 22; j++) { const w = Math.round(5 + Math.sin(j / 22 * Math.PI) * 3); rect(sx - w, sy - 6 - j, sx + w, sy - 6 - j, F.hierro); pset(sx - w + 1, sy - 6 - j, F.hierroL); } rect(sx - 6, sy - 6, sx + 6, sy - 4, F.hierroS); rect(sx - 5, sy - 4, sx - 4, sy, F.hierroS); rect(sx + 4, sy - 4, sx + 5, sy, F.hierroS); rect(sx - 2, 22, sx + 2, sy - 28, F.hierroS); rect(sx - 1, 22, sx - 1, sy - 28, F.hierroL); }
    // la mesa del redactor: tablero, cajonera, patas; montones de cartas
    { const x0 = 50, x1 = 112, ty = 140; rect(x0, ty, x1, ty + 2, F.tablaS); rect(x0, ty, x1, ty, F.tablaL); rect(x0 + 2, ty + 3, x0 + 20, 152, F.tablaS); for (let k = 0; k < 2; k++) { rect(x0 + 3, ty + 4 + k * 4, x0 + 19, ty + 6 + k * 4, F.tabla); pset(x0 + 11, ty + 5 + k * 4, F.ocre); } rect(x1 - 4, ty + 3, x1 - 2, 152, F.tablaS);
      for (let k = 0; k < 9; k++) f_sobre(R, x0 + 4 + (k % 3) * 2, ty - 4 - k * 2, 10, k); for (let k = 0; k < 5; k++) f_sobre(R, x0 + 22, ty - 4 - k * 2, 9, k + 2); }
    // la mesita del telégrafo con su cable al techo
    rect(124, 142, 150, 144, F.tablaS); rect(124, 142, 150, 142, F.tablaL); rect(126, 145, 127, 154, F.tablaS); rect(147, 145, 148, 154, F.tablaS); linea(146, 140, 152, 22, hex('#3a3436'));
    // la papelera con bolas de papel
    rect(178, 150, 188, 160, hex('#8a6a3a')); for (let x = 179; x < 188; x += 2) linea(x, 151, x, 159, hex('#6a4e2a')); disco(181, 149, 2, F.papel); disco(185, 148, 2, F.papelS); disco(178, 162, 1, F.papel);
  });
  // la prensa del fondo, con su volante, el pliego que sale y el cajista
  f_prensa(R, 196, 142, t);
  quinque(100, 139, 1); quinque(140, 74, 0.8); R.rect(136, 75, 144, 76, F.hierro);
  f_telegrafo(R, 137, 142, t, 1);
  // la tira de papel del telégrafo que sale y se enrosca
  { const L = 4 + Math.round((t * 2) % 8); for (let i = 0; i < L; i++) pset(140 + i, 143 + Math.round(Math.sin(i * 0.8) * 0.6 + i * 0.15), F.papel); }
  // las hojas que se apilan en la mesa (sin letras): una cae del aire cada poco
  { const fr = (t * 0.6) % 1; if (fr < 0.6) { const y = Math.round(lerp(90, 132, fr / 0.6)), x = Math.round(84 + Math.sin(fr * 12) * 6); f_sobre(R, x, y, 10, Math.floor(t * 0.6)); } }
  return { suelo: 160, libre: [116, 196], mesa: [50, 140, 112, 152], telegrafo: [137, 142], prensa: [196, 300], casillero: [6, 46], ventana: [150, 24, 190, 96] };
}

// c_periodico(R, x, y, t, o): EL PERIÓDICO DE 1897, abierto en sus dos páginas (28 × 20 px a escala 1; x, y: el centro
// del borde de abajo): la cabecera como una barra negra gruesa entre dos filetes, un titular en barra, columnas de trazos
// grises, el pliegue del centro y, en la página derecha, EL GRABADO DE UN DIRIGIBLE en su recuadro (el cielo rayado, el
// puro negro con su luz, la barquilla y el haz claro que baja al suelo rayado), con el papel amarillento y manchitas;
// sin letras. Se pinta muestreando la página, así que se puede escalar, tumbar y girar sin perder la forma. o.escala;
// o.plano 0–1 (tumbado sobre una mesa: se aplasta y se estrecha arriba, con su sombra); o.giro (radianes); o.vuela 0–1
// (el gag 6: el viento lo arranca y sale volando hacia arriba a la derecha, girando y ondeando, con rayas de viento).
const F_PAG_W = 28, F_PAG_H = 20;

// el color de la página en el punto (lx, ly), en píxeles de la página (W × H): se evalúa al tamaño real, así que los
// renglones son siempre de 1 px con su blanco entre medias (paso), a cualquier escala, y nunca forman letras
function f_pagina(lx, ly, W, H, paso) {
  if (lx < 0 || ly < 0 || lx >= W || ly >= H) return null;
  const P = F.papel, PS = F.papelS, T = F.tinta, TS = F.tintaS, fu = lx / W, fv = ly / H, yi = Math.floor(ly), xi = Math.floor(lx), grosor = Math.max(1, H * 0.03);
  if (lx < 0.8 || lx > W - 0.8 || ly > H - 0.8 || ly < 0.6) return PS;
  if (Math.abs(lx - W / 2) < 0.7) return PS;   // el pliegue
  const sombra = (c) => (lx > W / 2 && lx < W / 2 + W * 0.05 ? f_mezcla(c, PS, 0.5) : c);   // la página derecha se curva junto al pliegue
  if (fv > 0.05 && ly < H * 0.05 + grosor && fu > 0.04 && fu < 0.96) return T;   // el filete de arriba
  if (fv > 0.1 && fv < 0.21 && fu > 0.14 && fu < 0.86) { if ((Math.abs(fu - 0.22) < 0.025 || Math.abs(fu - 0.78) < 0.025) && Math.abs(fv - 0.155) < 0.03) return P; return T; }   // la cabecera: barra negra con dos rombos
  if (fv > 0.235 && ly < H * 0.235 + 1 && fu > 0.04 && fu < 0.96) return TS;
  const der = fu > 0.5;
  // EL GRABADO DEL DIRIGIBLE (página derecha): trazos gruesos para que se lea aunque el periódico esté tumbado
  if (der && fu > 0.53 && fu < 0.96 && fv > 0.27 && fv < 0.78) {
    const ex = (fu - 0.53) / 0.43, ey = (fv - 0.27) / 0.51;
    if (ex < 0.03 || ex > 0.97 || ey < 0.04 || ey > 0.96) return T;
    const e = ((ex - 0.52) / 0.36) ** 2 + ((ey - 0.3) / 0.14) ** 2;
    if (e < 1) return ey < 0.22 && e < 0.7 ? PS : T;   // el puro negro con su brillo arriba
    if (ex > 0.1 && ex < 0.19 && Math.abs(ey - 0.3) < 0.16 - (0.19 - ex) * 0.9) return T;   // la aleta de cola
    if (ex > 0.44 && ex < 0.66 && ey > 0.46 && ey < 0.54) return T;   // la barquilla
    if (Math.abs(ex - 0.52) < 0.012 && ey > 0.42 && ey < 0.47) return T;
    const hz = Math.abs(ex - 0.68 - (ey - 0.54) * 0.2) - (0.02 + (ey - 0.54) * 0.36);
    if (ey > 0.54 && ey < 0.84 && hz < 0) return P; if (ey > 0.54 && ey < 0.84 && hz < 0.025) return TS;   // el haz claro con su borde
    if (ey > 0.84) return yi % 2 ? T : TS;   // el suelo rayado
    if (ex > 0.07 && ex < 0.22 && ey > 0.72) return T;   // una casita
    if (Math.hypot(ex - 0.86, (ey - 0.13) * 0.85) < 0.06) return PS;   // la luna
    return (xi + yi) % 4 === 0 ? TS : sombra(P);   // el cielo rayado del grabado
  }
  if (der && fv > 0.81 && ly < H * 0.81 + 1) return fu > 0.62 && fu < 0.88 ? TS : sombra(P);   // el pie del grabado
  // los titulares de la página izquierda
  if (!der && fv > 0.28 && fv < 0.35 && fu > 0.06 && fu < 0.44) return T;
  if (!der && fv > 0.38 && ly < H * 0.38 + 1 && fu > 0.06 && fu < 0.36) return TS;
  // los renglones: dos columnas por página, un renglón cada «paso» px, con su final irregular y párrafos
  const v0 = der ? 0.84 : 0.44; if (fv < v0 || fv > 0.95) return sombra(P);
  const c0 = der ? 0.54 : 0.05, c1 = der ? 0.75 : 0.27, aw = der ? 0.2 : 0.19, col = fu < c1 - 0.01 ? 0 : 1, a = col ? c1 : c0, b = a + aw;
  if (fu < a || fu > b) return sombra(P);
  if (yi % paso) return sombra(P);
  const fila = Math.floor(yi / paso), largo = h(fila, col + (der ? 2 : 0), 642) < 0.18 ? 0.45 : 0.92 + h(fila, col, 643) * 0.08;
  return (fu - a) / aw < largo ? TS : sombra(P);
}

// la matriz de Bayer 4 × 4 (0–1) para tramar degradados y luces
const A_B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

// el umbral de la trama en (x, y)
const a_b4 = (x, y) => (A_B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16;

// mezcla de dos colores (k = 0, a; k = 1, b)
function a_mez(a, b, k) { let r = 0; for (const s of [0, 8, 16]) r |= Math.round(((a >>> s) & 255) * (1 - k) + ((b >>> s) & 255) * k) << s; return (r | 0xff000000) >>> 0; }

// los fondos fijos: se pintan una vez en un búfer propio (R.nuevo) y se copian en cada fotograma
const A_FIJOS = new Map();

// devuelve los datos que la pintura guardó (extra): máscaras, posiciones de chimeneas, ventanas…
function a_fijo(R, clave, pinta) {
  let b = A_FIJOS.get(clave);
  if (!b) { b = { buf: R.nuevo(), extra: {} }; const prev = R.usar(b.buf); R.recorte(null); pinta(b.extra); R.recorte(null); R.usar(prev); A_FIJOS.set(clave, b); }
  R.copiar(b.buf); return b.extra;
}

// degradado vertical tramado entre varias paradas de color, en el rectángulo (x0, y0)–(x1, y1)
function a_grad(R, x0, y0, x1, y1, cols) {
  const n = cols.length - 1;
  for (let y = y0; y <= y1; y++) { const f = (y - y0) / Math.max(1, y1 - y0) * n, i = Math.min(n - 1, Math.floor(f)), fr = f - i;
    for (let x = x0; x <= x1; x++) R.pset(x, y, fr > a_b4(x, y) ? cols[i + 1] : cols[i]); }
}

// oscurece (o aclara, con col) una elipse: la sombra pegada debajo de lo que apoya en el suelo
function a_sombra(R, cx, cy, rx, ry, k = 0.35, col = 0xff000000) {
  for (let j = -ry; j <= ry; j++) { const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (j / (ry + 0.5)) ** 2))); for (let x = cx - w; x <= cx + w; x++) { const c = R.pget(x, cy + j); if (c) R.pset(x, cy + j, a_mez(c, col, k)); } }
}

// tiñe un rectángulo hacia un color, tramado (a: cuánto; cada píxel decide con la Bayer)
function a_velo(R, x0, y0, x1, y1, col, a, trama = true) {
  for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) { const c = R.pget(x, y); R.pset(x, y, trama ? (a > a_b4(x, y) ? a_mez(c, col, 0.5) : c) : a_mez(c, col, a)); }
}

// tablero de madera (tablas horizontales de alto `tabla`): juntas, vetas claras y oscuras, nudos y el canto de luz (de th-comun)
function a_madera(R, x0, y0, x1, y1, c, cS, cL, cD, k = 0, tabla = 12) {
  const { rect } = R; rect(x0, y0, x1, y1, c);
  for (let y = y0 + 3, f = 0; y < y1; y += tabla, f++) {
    if (y + tabla - 1 < y1) rect(x0, y + tabla - 1, x1, y + tabla - 1, cD);
    for (let g = 0; g < 4; g++) { const gy = y + 1 + Math.round(h(f, g, 310 + k) * (tabla - 4)); let x = x0 - Math.round(h(f, g, 311 + k) * 24);
      while (x < x1) { const L = 8 + Math.round(h(x, gy, 312 + k) * 34); if (h(x, g, 313 + k) < 0.7 && gy < y1) rect(Math.max(x0, x), gy, Math.min(x1, x + L), gy, g === 3 ? cL : cS); x += L + 3 + Math.round(h(x, gy, 314 + k) * 12); } }
    if (h(f, 9, 315 + k) < 0.55 && y + 6 < y1 && x1 - x0 > 24) { const nx = x0 + 10 + Math.round(h(f, 7, 316 + k) * (x1 - x0 - 20)), ny = y + Math.round(tabla / 2) - 1; rect(nx - 3, ny, nx + 3, ny, cS); rect(nx - 1, ny - 1, nx + 1, ny + 1, cS); rect(nx, ny, nx, ny, cD); }
  }
  rect(x0, y0, x1, y0, cL);
}

// tablas verticales (un tabique de chalé o una puerta): juntas, vetas y la sombra de cada canto
function a_tablas(R, x0, y0, x1, y1, w, c, cS, cL, k = 0) {
  R.rect(x0, y0, x1, y1, c);
  for (let x = x0; x <= x1; x++) { const r = (x - x0) % w; if (r === 0) R.rect(x, y0, x, y1, cS); else if (r === 1) R.rect(x, y0, x, y1, cL);
    else for (let y = y0; y <= y1; y++) if (h(x, y >> 2, 640 + k) < 0.09) R.pset(x, y, cS); }
}

// una nube de tres tonos (sombra abajo, cuerpo, luz por el lado de la luna o del sol: lado = 1 a la derecha)
// (deja: (x, y) → true donde se puede pintar; así pasa por detrás de las montañas y del tejado)
function a_nube(R, cx, cy, w, [cS, cM, cL], lado = 1, deja = null) {
  const r = Math.max(2, w * 0.3), B = [[-w * 0.42, 1.5, r * 0.7], [-w * 0.15, -0.5, r * 0.9], [w * 0.15, -1.5, r], [w * 0.42, 1, r * 0.75]], f = (c) => (x, y) => (!deja || deja(x, y) ? c : null);
  for (const [dx, dy, rr] of B) a_disco(R, cx + dx, cy + dy + 1, rr, f(cS));
  for (const [dx, dy, rr] of B) a_disco(R, cx + dx - lado * 0.5, cy + dy, rr * 0.9, f(cM));
  for (const [dx, dy, rr] of B) a_disco(R, cx + dx + lado * rr * 0.3, cy + dy - rr * 0.35, rr * 0.45, (x, y) => (a_b4(x, y) < 0.7 ? f(cL)(x, y) : null));
}

// un disco cuyo color es una función (x, y) que puede devolver null (no pinta)
function a_disco(R, cx, cy, r, fn) {
  for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy; if (dx * dx + dy * dy <= r * r) { const c = fn(x, y); if (c != null) R.pset(x, y, c); } }
}

// una cordillera: la cresta une los picos (con dientes de ruido); nieve con la cara de la luz (a la derecha) y la de
// sombra, canchales de roca en lo empinado y, por debajo de yBosque, el bosque de abetos. Devuelve la cresta y(x).
function a_cordillera(R, picos, yFin, P, k, yBosque) {
  const cresta = (x) => { let i = 0; while (i < picos.length - 2 && picos[i + 1][0] < x) i++; const [ax, ay] = picos[i], [bx, by] = picos[i + 1], u = Math.max(0, Math.min(1, (x - ax) / (bx - ax)));
    return ay + (by - ay) * u + (h(x >> 1, 1, k) - 0.5) * 2.2 + (h(x >> 3, 2, k) - 0.5) * 3; };
  const Y = []; for (let x = -4; x < 324; x++) Y[x + 4] = cresta(x);
  for (let x = 0; x < 320; x++) {
    const top = Math.round(Y[x + 4]), s = Y[x + 7] - Y[x + 1], luz = s > 0.6 ? 1 : s < -0.6 ? 0 : 0.5, emp = Math.abs(s) > 3.2;
    const yb = yBosque + Math.round((h(x >> 2, 3, k) - 0.5) * 10 + Math.sin(x * 0.09 + k) * 4);
    for (let y = top; y <= yFin; y++) {
      const d = y - top; let c;
      if (y >= yb) { const tip = ((x * 5 + (y >> 1) * 3) % 7 === 0) || h(x, y, k + 7) < 0.18; c = y < yb + 2 && h(x, 9, k) < 0.5 ? P.bosqueL : tip ? P.bosqueL : (h(x >> 1, y >> 1, k + 8) < 0.5 ? P.bosque : P.bosqueS); }
      else if (emp && h(x >> 1, (y + (x >> 2)) >> 2, k + 3) > 0.62 && d > 2) c = luz >= 0.5 ? P.roca : P.rocaS;
      else if (luz === 1) c = d < 2 ? P.nieveL : (h(x, y, k + 4) < 0.06 ? P.nieve : (d > 26 && a_b4(x, y) < 0.25 ? P.nieve : P.nieveL2));
      else if (luz === 0) c = d < 1 ? P.nieve : (h(x, y, k + 5) < 0.07 ? P.nieveS2 : P.nieveS);
      else c = a_b4(x, y) < 0.5 ? P.nieve : P.nieveS;
      // los couloirs: rayas que bajan en diagonal
      if (y < yb && d > 4 && ((x + (y >> 1) + Math.round(h(x >> 3, 5, k) * 9)) % 23 === 0)) c = luz === 1 ? P.nieve : P.rocaS;
      R.pset(x, y, c);
    }
  }
  return (x) => Y[Math.max(0, Math.min(327, Math.round(x) + 4))];
}

// un abeto nevado (x: el pie del tronco; base: el suelo; alto): cuatro pisos de ramas con la nieve encima, la cara de la
// luz a la derecha, la sombra a la izquierda y los flecos de nieve que cuelgan
function a_pino(R, x, base, alto, P, lado = 1) {
  const pisos = alto > 40 ? 5 : alto > 18 ? 4 : 3, ancho = alto * 0.36;
  R.rect(x - 1, base - Math.round(alto * 0.2), x + 1, base, P.tronco); R.pset(x + lado, base - 1, P.troncoL ?? P.tronco);
  for (let i = 0; i < pisos; i++) {
    const top = base - alto + Math.round(i * alto * 0.19), bot = Math.min(base - 2, top + Math.round(alto * (0.26 + i * 0.03))), w = ancho * (0.38 + i * (0.62 / (pisos - 1)));
    R.poligono([[x + 0.5, top], [x + w + 1, bot + 1], [x - w, bot + 1]], (px, py) => {
      const u = (py - top) / Math.max(1, bot - top), dx = (px - x) * lado, nieve = u < 0.42 + h(px, i, 77) * 0.18 || (py >= bot - 1 && h(px, py, 78) < 0.55);
      if (nieve) return dx > 0 ? (u < 0.15 && a_b4(px, py) < 0.4 ? P.nieveL : P.nieve) : (u < 0.18 || dx > -1.5 ? P.nieve : P.nieveS);
      return dx > w * 0.35 ? (h(px, py, 79) < 0.3 ? P.ramaL : P.rama) : dx > -w * 0.2 ? P.rama : P.ramaS;
    });
    for (let q = 0; q < 3; q++) { const fx = Math.round(x - w * 0.8 + q * w * 0.8); R.pset(fx, bot + 2, P.nieveS); }
  }
  R.pset(x, base - alto - 1, P.nieveL);
}

// la nieve que cae (tres capas: lejos, pequeña y lenta; cerca, de 2 px y deprisa), con el viento que la mece; cl: el
// recorte; capa 0–2 (0 = solo lejos, 2 = solo cerca)
function a_nieve(R, t, n, cl, capas, P, luzEn) {
  const [x0, y0, x1, y1] = cl, W = x1 - x0 + 1, H = y1 - y0 + 1;
  for (const capa of capas) { const v = [9, 16, 28][capa], m = Math.round(n * [1, 0.6, 0.28][capa]);
    for (let i = 0; i < m; i++) {
      const sx = h(i, capa, 501) * W, sy = h(i, capa, 502) * H, fase = h(i, capa, 503) * 6.28;
      const y = y0 + ((sy + t * v * (0.8 + h(i, 4, 504) * 0.4)) % H), x = x0 + ((sx + Math.sin(t * 0.8 + fase) * (2 + capa * 2) + t * (3 + capa * 2)) % W + W) % W;
      const xi = Math.round(x), yi = Math.round(y); let c = capa === 0 ? P.copoS : P.copo;
      if (luzEn) { const l = luzEn(xi, yi); if (l) c = l; }
      R.pset(xi, yi, c); if (capa === 2) { R.pset(xi + 1, yi, c); R.pset(xi, yi + 1, c); R.pset(xi + 1, yi + 1, P.copoS); }
    }
  }
}

// el humo de una chimenea: bocanadas que suben, se ensanchan, se tuercen con el viento y se apagan
function a_humo(R, x, y, t, cols, k = 0, alto = 30) {
  for (let i = 0; i < 9; i++) { const u = ((t * 0.32 + i / 9 + k * 0.13) % 1), py = y - u * alto, px = x + u * u * 14 + Math.sin(t * 1.3 + i + k) * u * 2.5, r = 1 + u * 3.2;
    const c = u < 0.35 ? cols[0] : u < 0.7 ? cols[1] : cols[2]; if (u > 0.85 && (i & 1)) continue;
    a_disco(R, px, py, r, (xx, yy) => (a_b4(xx, yy) < 0.75 - u * 0.4 ? c : null)); }
}

// un coche de los sesenta (una berlina de aletas, de lado): carrocería de dos tonos, cromados, ventanillas, la nieve en
// el techo y el capó, las ruedas con su tapacubos y la sombra pegada debajo. x: el centro; base: el suelo; dir 1 = mira
// a la derecha
function a_coche(R, x, base, P, dir = 1, nieve = true) {
  const { rect, poligono, disco, pset } = R, X = (dx) => x + dx * dir;
  a_sombra(R, x, base, 27, 2, 0.45);
  const cuerpo = [[X(-27), base - 6], [X(-27), base - 12], [X(-24), base - 13], [X(-14), base - 14], [X(-10), base - 22], [X(8), base - 22], [X(13), base - 14], [X(24), base - 13], [X(27), base - 10], [X(27), base - 5], [X(-27), base - 5]];
  poligono(cuerpo.map(([a, b]) => [a, b + 1]), P.k);
  poligono(cuerpo, (px, py) => (py < base - 13 ? P.techo : py < base - 9 ? P.carro : P.carroS));
  // las aletas de atrás y la línea cromada
  poligono([[X(-27), base - 13], [X(-22), base - 16], [X(-20), base - 13]], P.carro);
  rect(Math.min(X(-26), X(26)), base - 10, Math.max(X(-26), X(26)), base - 10, P.cromo);
  // las ventanillas (con el reflejo) y el montante
  poligono([[X(-9), base - 14], [X(-7), base - 20], [X(7), base - 20], [X(11), base - 14]], P.cristal);
  rect(X(1), base - 20, X(1), base - 14, P.carroS); linea2(R, X(-5), base - 15, X(-2), base - 19, P.cristalL); linea2(R, X(4), base - 15, X(6), base - 18, P.cristalL);
  // faros, pilotos, parachoques, manilla
  rect(Math.min(X(25), X(27)), base - 11, Math.max(X(25), X(27)), base - 10, P.faro); rect(Math.min(X(-27), X(-26)), base - 12, Math.max(X(-27), X(-26)), base - 10, P.piloto);
  rect(Math.min(X(-28), X(28)), base - 6, Math.max(X(-28), X(28)), base - 5, P.cromo); pset(X(3), base - 12, P.cromo); pset(X(-12), base - 12, P.cromo);
  for (const dx of [-17, 16]) { disco(X(dx), base - 3, 3.6, P.k); disco(X(dx), base - 3, 2.6, P.rueda); disco(X(dx), base - 3, 1.3, P.cromo); pset(X(dx) - 1, base - 4, P.cristalL); }
  if (nieve) { // la nieve: un colchón en el techo, en el capó y en el maletero, que rebosa por los cantos
    for (let dx = -9; dx <= 9; dx++) { const hh = 2 + Math.round(Math.cos(dx / 9 * 1.4) * 1.5); rect(X(dx), base - 22 - hh, X(dx), base - 22, dx * dir > 0 ? P.nieveL : P.nieve); }
    for (const [a, b] of [[13, 26], [-26, -12]]) for (let dx = a; dx <= b; dx++) { const hh = 1 + (h(dx, 3, 520) < 0.6 ? 1 : 0); rect(X(dx), base - 14 - hh, X(dx), base - 14 + (dx === a || dx === b ? 0 : -1), P.nieve); pset(X(dx), base - 14 - hh, P.nieveL); }
  }
}

// una línea (atajo de R.linea para los reflejos del coche)
function linea2(R, x0, y0, x1, y1, c) { R.linea(x0, y0, x1, y1, c); }

// la farola de hierro con su globo: el halo tramado (de noche) y la nieve iluminada a su alrededor (la dibuja a_nieve)
function a_farola(R, x, base, alto, P, encendida) {
  const { rect, pset, disco } = R, y = base - alto;
  if (encendida) R.halo(x, y + 2, 15, [P.haloS, P.halo], 0.9);
  rect(x - 3, base - 2, x + 3, base, P.hierro); rect(x - 2, base - 4, x + 2, base - 3, P.hierro); rect(x - 1, y + 6, x, base - 4, P.hierro); rect(x + 1, y + 6, x + 1, base - 4, P.hierroL);
  rect(x - 3, y + 5, x + 3, y + 6, P.hierro); disco(x + 0.5, y + 1.5, 3.6, P.hierro); disco(x + 0.5, y + 1.5, 2.8, encendida ? P.globo : P.globoOff); if (encendida) { pset(x - 1, y, 0xffffffff); }
  rect(x - 1, y - 3, x + 1, y - 3, P.hierro); pset(x, y - 4, P.hierro); rect(x - 2, y - 4, x + 2, y - 4, P.nieve); pset(x, y - 5, P.nieveL);
}

// la paleta de noche y la de día del exterior
const A_EXT = {
  noche: pal({ cielo0: '#060a1c', cielo1: '#0a1230', cielo2: '#101c44', cielo3: '#18285a', cielo4: '#22346c', cielo5: '#2c3f78', estrella: '#e8ecff', estrellaS: '#6a78b0', luna: '#f4ecd0', lunaS: '#c8bca0', haloS: '#1c2a60', halo: '#2a3a74',
    nubeS: '#1a2650', nubeM: '#283666', nubeL: '#55628e',
    lejNieve: '#6a7aaa', lejNieveL: '#8494c0', lejNieveS: '#46568a', lejRoca: '#34406c',
    nieveL: '#c8d4ee', nieveL2: '#aab8dc', nieve: '#8e9ccc', nieveS: '#6a7ab0', nieveS2: '#5a6aa0', roca: '#3a4470', rocaS: '#262e52', bosque: '#16263a', bosqueS: '#0e1a2c', bosqueL: '#24384c',
    campo: '#7e8cbc', campoL: '#a2b0d8', campoS: '#5e6c9c',
    rama: '#1a3238', ramaS: '#102226', ramaL: '#2a4a48', tronco: '#2a1e1e', troncoL: '#4a342a', pNieve: '#a8b6dc', pNieveL: '#d4def4', pNieveS: '#7484b8',
    revoco: '#7c82a6', revocoL: '#959cbe', revocoS: '#5c6288', zocalo: '#4a4e6a', zocaloL: '#62668a', zocaloS: '#363a52', maderaF: '#4a3030', maderaFS: '#33201e', maderaFL: '#6a4638',
    tejaN: '#dce4f6', tejaNS: '#9aa8d0', tejaNL: '#f4f8ff', alero: '#2e2028', carambano: '#b8d0f0',
    vDark: '#141a30', vDarkL: '#2a3456', vLuz: '#ffd890', vLuzL: '#fff0c0', vLuzS: '#d89a50', cortina: '#c86a3a', cortinaS: '#8e4428', postigo: '#2a3a34', postigoL: '#3a5046',
    acera: '#4a4e6a', aceraL: '#62688c', aceraS: '#363a52', calzada: '#3a3e58', rodada: '#2a2e46', luzSuelo: '#8a7a6a',
    copo: '#e8eeff', copoS: '#9aa6d0', copoLuz: '#fff2c8',
    hierro: '#1a1a24', hierroL: '#3a3a4a', globo: '#fff0b8', globoOff: '#8a8a9a', halo2: '#3a3a5a' }),
  dia: pal({ cielo0: '#3a78d0', cielo1: '#4a88da', cielo2: '#5c98e2', cielo3: '#72aaea', cielo4: '#8abcf0', cielo5: '#a4ccf4', estrella: '#ffffff', estrellaS: '#ffffff', luna: '#fffbe0', lunaS: '#ffe890', haloS: '#9cc8f2', halo: '#c4e0f8',
    nubeS: '#b4c8e4', nubeM: '#e4eef8', nubeL: '#ffffff',
    lejNieve: '#c4d4ee', lejNieveL: '#e4ecfa', lejNieveS: '#9ab0d8', lejRoca: '#7a88a8',
    nieveL: '#ffffff', nieveL2: '#eef4fc', nieve: '#d4e0f2', nieveS: '#a8bce0', nieveS2: '#96acd6', roca: '#6a6a7a', rocaS: '#4a4a5c', bosque: '#2a5040', bosqueS: '#1c3a30', bosqueL: '#3e6a50',
    campo: '#e4ecf8', campoL: '#ffffff', campoS: '#b8c8e4',
    rama: '#2a5a44', ramaS: '#1a3e30', ramaL: '#3e7a56', tronco: '#4a3024', troncoL: '#6a4a34', pNieve: '#eaf0fa', pNieveL: '#ffffff', pNieveS: '#b0c2e2',
    revoco: '#e8dcc0', revocoL: '#f6eed8', revocoS: '#c4b494', zocalo: '#8a8478', zocaloL: '#a8a294', zocaloS: '#6a6458', maderaF: '#7a4a2a', maderaFS: '#4e2e1a', maderaFL: '#a06a40',
    tejaN: '#f4f8ff', tejaNS: '#bccce8', tejaNL: '#ffffff', alero: '#4e2e1a', carambano: '#d8ecff',
    vDark: '#2a3a5a', vDarkL: '#8ab0e0', vLuz: '#4a6a9a', vLuzL: '#c8e0f8', vLuzS: '#3a5478', cortina: '#e8d8b8', cortinaS: '#c8b48a', postigo: '#3a6a4a', postigoL: '#4e8a5e',
    acera: '#9a9aa4', aceraL: '#b8b8c2', aceraS: '#7a7a86', calzada: '#6a6a74', rodada: '#4e4e58', luzSuelo: '#9a9aa4',
    copo: '#ffffff', copoS: '#dce8f8', copoLuz: '#ffffff',
    hierro: '#2a2a34', hierroL: '#5a5a6a', globo: '#f0f0e8', globoOff: '#d8d8d0', halo2: '#c4e0f8' }),
};

// el hotel: dónde está cada cosa en la vista general (para el búfer, la vida y la geometría)
const A_H = { x0: 146, x1: 298, alero: 56, cumbre: 38, pb: 104, base: 150, puerta: [174, 118, 190, 150], ofi: [196, 112, 236, 138] };

// las ventanas de los tres pisos altos: [x, y, piso, columna]
const A_VENT_ALTAS = (() => { const v = []; for (let p = 0; p < 3; p++) for (let i = 0; i < 8; i++) v.push([151 + i * 18, [88, 71, 59][p], p, i]); return v; })();

// la vista general del exterior: el búfer (cielo, montañas, pueblo, hotel, árboles) y la máscara del cielo
function a_extFijo(R, P, dia, ex) {
  const { rect, pset, poligono, disco, linea } = R;
  a_grad(R, 0, 0, 319, 118, [P.cielo0, P.cielo1, P.cielo2, P.cielo3, P.cielo4, P.cielo5]);
  if (!dia) { // las estrellas fijas (las que titilan van en cada fotograma) y la Vía Láctea, un velo tramado en diagonal
    for (let i = 0; i < 160; i++) { const x = Math.round(h(i, 1, 530) * 319), y = Math.round(h(i, 2, 530) * 80); if ((x >= 272 && y <= 48) || (x >= 16 && x <= 174 && y <= 22)) continue; pset(x, y, h(i, 3, 530) < 0.25 ? P.estrella : P.estrellaS); }
    for (let y = 22; y < 84; y++) for (let x = 0; x < 260; x++) { const d = Math.abs((x - 40) * 0.42 - (y - 22) + 6); if (d < 9 && h(x, y, 531) < (1 - d / 9) * 0.22) pset(x, y, a_mez(R.pget(x, y), P.estrella, 0.18)); }
  } else for (let y = 0; y < 60; y++) for (let x = 0; x < 320; x++) if (h(x >> 2, y >> 2, 532) < 0.04 && a_b4(x, y) < 0.3) pset(x, y, P.cielo4);
  // la luna (de noche) o el sol (de día), arriba a la derecha pero fuera de la zona de Atom
  if (!dia) { R.halo(250, 24, 17, [P.haloS, P.halo], 1.0); disco(250, 24, 7, P.luna); disco(252, 23, 6.2, P.luna); for (const [cx, cy, r] of [[247, 22, 1.6], [251, 27, 1.2], [253, 20, 1], [246, 26, 0.8]]) disco(cx, cy, r, P.lunaS); pset(254, 21, 0xffffffff); }
  else { R.halo(246, 26, 20, [P.haloS, P.halo], 1.1); disco(246, 26, 8, P.lunaS); disco(246, 26, 6.5, P.luna); }
  // la cordillera lejana y la cercana (el pico grande a la izquierda), con el bosque por debajo
  ex.lejos = a_cordillera(R, [[-10, 74], [22, 60], [46, 50], [70, 64], [100, 54], [124, 66], [150, 58], [182, 68], [214, 56], [244, 64], [276, 58], [304, 70], [330, 62]], 120,
    { nieveL: P.lejNieveL, nieveL2: P.lejNieve, nieve: P.lejNieve, nieveS: P.lejNieveS, nieveS2: P.lejNieveS, roca: P.lejRoca, rocaS: P.lejRoca, bosque: P.lejRoca, bosqueS: P.lejRoca, bosqueL: P.lejNieveS }, 540, 104);
  ex.cresta = a_cordillera(R, [[-12, 100], [18, 70], [58, 42], [74, 50], [96, 80], [126, 72], [150, 90], [178, 84], [224, 66], [256, 76], [298, 62], [330, 86]], 130, P, 550, 98);
  // el telesférico: el cable desde el valle hasta la estación de arriba, con sus torres (la cabina va en cada fotograma)
  linea(8, 118, 104, 70, P.hierro); linea(8, 119, 104, 71, P.rocaS);
  for (const [tx, ty] of [[40, 102], [72, 86]]) { rect(tx, ty, tx, ty + 8, P.hierro); rect(tx - 2, ty, tx + 2, ty, P.hierro); }
  rect(100, 66, 110, 72, P.maderaFS); rect(99, 65, 111, 65, P.nieveL); pset(103, 69, P.vLuz); pset(106, 69, P.vLuz);
  const foto = R.buf.slice();
  // el valle: campos nevados con las cercas y el camino, y el pueblo de chalés con su iglesia
  for (let y = 116; y < 152; y++) for (let x = 0; x < 320; x++) { const r = R.pget(x, y), libre = y > ex.cresta(x) + 18 || y > 128; if (!libre) continue;
    pset(x, y, h(x >> 1, y, 560) < 0.08 ? P.campoS : (y < 122 && a_b4(x, y) < 0.3 ? P.campoS : (a_b4(x, y) < 0.15 ? P.campoL : P.campo))); }
  for (let x = 0; x < 150; x += 3) { const y = 136 + Math.round(Math.sin(x * 0.05) * 2); pset(x, y, P.maderaFS); if (x % 9 === 0) rect(x, y - 2, x, y, P.maderaFS); }
  for (let x = 0; x < 150; x++) { const y = 128 + Math.round(x * 0.08); pset(x, y, P.campoS); pset(x, y + 1, a_b4(x, y) < 0.5 ? P.campoS : P.campo); }
  const chale = (x, b, w, hh, k) => {
    const tope = b - hh, cum = tope - Math.round(w * 0.42);
    a_tablas(R, x - w / 2, tope, x + w / 2, b, 3, P.maderaF, P.maderaFS, P.maderaFL, k);
    poligono([[x - w / 2 - 3, tope + 1], [x, cum], [x + w / 2 + 3, tope + 1]], (px, py) => (py > tope - 1 ? P.tejaNS : px > x ? (a_b4(px, py) < 0.2 ? P.tejaNL : P.tejaN) : P.tejaNS));
    rect(x - w / 2 - 3, tope + 1, x + w / 2 + 3, tope + 1, P.alero);
    for (let i = 0; i < Math.floor(w / 5); i++) { const wx = Math.round(x - w / 2 + 2 + i * 5), wy = tope + 3; const on = !dia && h(k, i, 561) < 0.55; rect(wx, wy, wx + 1, wy + 2, on ? P.vLuz : P.vDark); if (on) pset(wx, wy + 2, P.vLuzS); }
    rect(x + 2, cum + 2, x + 3, cum + 6, P.zocaloS); rect(x + 1, cum + 2, x + 4, cum + 2, P.nieveL);
    return [x + 2.5, cum + 1];
  };
  ex.humos = [];
  for (const [x, b, w, hh] of [[12, 132, 16, 8], [34, 128, 14, 7], [58, 134, 18, 9], [84, 127, 12, 6], [106, 133, 16, 8], [128, 126, 12, 6]]) ex.humos.push(chale(x, b, w, hh, x));
  // la iglesia del pueblo: la torre con su chapitel nevado y el reloj sin números
  rect(70, 104, 77, 126, P.revocoS); rect(70, 104, 72, 126, a_mez(P.revocoS, P.zocaloS, 0.5)); poligono([[69, 105], [73.5, 90], [78, 105]], (px, py) => (px > 73 ? P.tejaN : P.tejaNS)); disco(73.5, 109, 2, P.revocoL); pset(73, 109, P.hierro); pset(74, 108, P.hierro);
  rect(72, 116, 75, 120, dia ? P.vDark : P.vLuzS);
  // los abetos del valle, en grupos
  const PP = { tronco: P.tronco, troncoL: P.troncoL, rama: P.rama, ramaS: P.ramaS, ramaL: P.ramaL, nieve: P.pNieve, nieveL: P.pNieveL, nieveS: P.pNieveS };
  for (const [x, b, a] of [[4, 140, 16], [24, 141, 12], [46, 142, 18], [96, 141, 14], [118, 142, 17], [138, 146, 20], [142, 140, 12]]) a_pino(R, x, b, a, PP);
  // ── el hotel ──
  const { x0, x1, alero, cumbre, pb, base } = A_H;
  // la fachada: el revoco con su grano y la luz de la luna que baja en diagonal; las esquinas de sillería
  for (let y = alero; y <= base; y++) for (let x = x0; x <= x1; x++) { const g = h(x, y, 570); let c = g < 0.08 ? P.revocoS : g > 0.94 ? P.revocoL : P.revoco; if ((x - x0) < 6 || (x1 - x) < 6) { const f = Math.floor((y - alero) / 5); c = ((f & 1) ? (x1 - x) < 4 || (x - x0) < 4 : true) ? (((y - alero) % 5 === 0) ? P.zocaloS : P.revocoL) : c; }
    pset(x, y, c); }
  for (let y = alero; y <= base; y++) for (let x = x0; x <= x1; x++) if (((x - x0) - (y - alero) * 0.7) % 70 > 60 && a_b4(x, y) < 0.3) pset(x, y, a_mez(R.pget(x, y), P.revocoL, 0.5));
  // las impostas entre pisos y el zócalo de piedra
  for (const y of [pb, 84, 68]) { rect(x0 - 2, y, x1 + 2, y + 1, P.zocaloL); rect(x0 - 2, y + 2, x1 + 2, y + 2, P.revocoS); }
  for (let y = 140; y <= base; y++) for (let x = x0; x <= x1; x++) { const f = Math.floor((y - 140) / 4), j = ((x + (f & 1) * 7) % 14 === 0) || (y - 140) % 4 === 0; pset(x, y, j ? P.zocaloS : h(x >> 1, f, 571) < 0.2 ? P.zocaloL : P.zocalo); }
  rect(x0 - 1, 139, x1 + 1, 139, P.zocaloL);
  // el tejado a dos aguas con su colchón de nieve, las buhardillas, las chimeneas y los carámbanos del alero
  poligono([[x0 - 10, alero], [176, cumbre], [262, cumbre], [x1 + 8, alero]], (px, py) => { const g = h(px, py, 572); if (py <= cumbre + 1) return P.tejaNL;
    return g < 0.05 ? P.tejaNS : ((px - py * 0.5) % 11 < 1 ? P.tejaNS : (a_b4(px, py) < 0.12 ? P.tejaNL : P.tejaN)); });
  for (let x = x0 - 10; x <= x1 + 8; x++) { const g = 2 + Math.round(h(x >> 1, 4, 573) * 1.6); rect(x, alero - g + 1, x, alero, P.tejaN); pset(x, alero + 1, P.alero); pset(x, alero + 2, P.alero); if (h(x, 5, 573) < 0.35) { const L = 1 + Math.round(h(x, 6, 573) * 4); rect(x, alero + 3, x, alero + 2 + L, P.carambano); } }
  rect(x0 - 10, alero - 2, x1 + 8, alero - 2, P.tejaNL);
  ex.chimeneas = [];
  for (const cx of [190, 252]) { rect(cx - 3, cumbre - 9, cx + 3, cumbre + 4, P.zocalo); rect(cx - 3, cumbre - 9, cx - 2, cumbre + 4, P.zocaloS); rect(cx - 4, cumbre - 10, cx + 4, cumbre - 9, P.zocaloL); rect(cx - 4, cumbre - 12, cx + 4, cumbre - 11, P.tejaNL); ex.chimeneas.push([cx, cumbre - 13]); }
  for (const bx of [204, 236]) { // buhardillas: ventanita, tejadillo nevado
    rect(bx - 6, 42, bx + 6, 53, P.maderaF); rect(bx - 4, 45, bx + 4, 52, P.vDark); rect(bx, 45, bx, 52, P.maderaFS); rect(bx - 4, 48, bx + 4, 48, P.maderaFS);
    poligono([[bx - 9, 44], [bx, 36], [bx + 9, 44]], (px, py) => (px > bx ? P.tejaNL : P.tejaN)); rect(bx - 9, 44, bx + 9, 44, P.alero); }
  // el frontón central de madera con el balcón corrido y el escudo sin letras (una estrella y montes)
  // las ventanas de los pisos altos: postigos, alféizar nevado, cortinas; las encendidas cálidas
  ex.ventanas = [];
  for (const [vx, vy, p, i] of A_VENT_ALTAS) {
    const on = !dia && h(i, p, 574) < 0.38, w = 9, hh = p === 2 ? 7 : 10;
    rect(vx - 1, vy - 1, vx + w, vy + hh, P.maderaFS);
    if (on) { rect(vx, vy, vx + w - 1, vy + hh - 1, P.vLuz); rect(vx, vy, vx + 1, vy + hh - 1, P.cortina); rect(vx + w - 2, vy, vx + w - 1, vy + hh - 1, P.cortina); rect(vx, vy + hh - 2, vx + w - 1, vy + hh - 1, P.vLuzS); pset(vx + 3, vy + 1, P.vLuzL); }
    else { rect(vx, vy, vx + w - 1, vy + hh - 1, P.vDark); linea(vx + 1, vy + hh - 2, vx + 4, vy + 1, P.vDarkL); if (dia) { rect(vx, vy, vx + w - 1, vy + 1, P.vLuzL); } }
    rect(vx + 4, vy, vx + 4, vy + hh - 1, P.maderaFS); rect(vx, vy + 3, vx + w - 1, vy + 3, P.maderaFS);
    rect(vx - 4, vy - 1, vx - 2, vy + hh, P.postigo); rect(vx + w + 1, vy - 1, vx + w + 3, vy + hh, P.postigo); pset(vx - 3, vy + 2, P.postigoL); pset(vx + w + 2, vy + 2, P.postigoL); pset(vx - 3, vy + hh - 3, P.postigoL); pset(vx + w + 2, vy + hh - 3, P.postigoL);
    rect(vx - 2, vy + hh, vx + w + 1, vy + hh, P.tejaN); rect(vx - 1, vy + hh - 1, vx + w, vy + hh - 1, h(i, p, 575) < 0.5 ? P.tejaNL : P.tejaN);
    ex.ventanas.push([vx, vy, w, hh, on]);
  }
  // los balcones de madera (pisos 1 y 2) delante de las ventanas centrales, con la nieve en la baranda
  for (const [y, a, b] of [[98, 182, 262], [81, 200, 244]]) {
    rect(a, y + 2, b, y + 4, P.maderaF); rect(a, y + 4, b, y + 4, P.maderaFS); for (let x = a + 1; x < b; x++) if (h(x, y, 576) < 0.4) pset(x, y + 3, P.maderaFL);
    for (let x = a; x <= b; x += 3) { rect(x, y - 5, x + 1, y + 1, P.maderaF); pset(x, y - 3, P.maderaFS); pset(x + 1, y - 4, P.maderaFL); }
    rect(a - 1, y - 7, b + 1, y - 6, P.maderaFL); rect(a - 1, y - 9, b + 1, y - 8, P.tejaN); for (let x = a; x <= b; x++) if (h(x, 7, 577) < 0.5) pset(x, y - 10, P.tejaNL);
    for (let x = a + 2; x < b; x += 8) { pset(x, y + 5, P.carambano); if (h(x, y, 578) < 0.5) pset(x, y + 6, P.carambano); }
  }
  // la planta baja: ventanas del comedor (cálidas, con cortinas recogidas), la puerta y su marquesina, la oficina
  ex.comedor = [];
  for (const [wx, ww] of [[150, 20], [246, 20], [272, 20]]) {
    rect(wx - 1, 109, wx + ww, 136, P.maderaFS); rect(wx, 110, wx + ww - 1, 135, dia ? P.vDark : P.vLuz);
    if (!dia) { rect(wx, 130, wx + ww - 1, 135, P.vLuzS); for (let x = wx + 2; x < wx + ww - 2; x += 5) { rect(x, 128, x + 2, 129, P.vLuzL); } }
    else { linea(wx + 2, 133, wx + 10, 112, P.vDarkL); linea(wx + 6, 133, wx + 14, 112, P.vDarkL); }
    rect(wx, 110, wx + 2, 135, P.cortina); rect(wx + ww - 3, 110, wx + ww - 1, 135, P.cortina); rect(wx + 1, 110, wx + 1, 135, P.cortinaS); rect(wx, 110, wx + ww - 1, 112, P.cortinaS);
    rect(wx + Math.floor(ww / 2), 110, wx + Math.floor(ww / 2), 135, P.maderaFS); rect(wx, 118, wx + ww - 1, 118, P.maderaFS);
    rect(wx - 2, 136, wx + ww + 1, 137, P.zocaloL); rect(wx - 2, 135, wx + ww + 1, 135, P.tejaNL);
    ex.comedor.push([wx + 3, 113, wx + ww - 4, 135]);
  }
  // la oficina (la ventana grande de la derecha de la puerta): dentro, la pared de papel pintado, el corcho, un estante y
  // la lámpara verde; el escritorio con la máquina se repite en hotelDelante por encima del gerente
  { const [a, b, c, d] = A_H.ofi; rect(a - 2, b - 2, c + 2, d + 2, P.maderaFS); rect(a - 1, b - 1, c + 1, d + 1, P.maderaF);
    a_extOficinaDentro(R, dia); rect(a - 3, d + 2, c + 3, d + 3, P.zocaloL); rect(a - 3, d + 1, c + 3, d + 1, P.tejaNL);
    rect(a - 7, b - 2, a - 3, d + 2, P.postigo); rect(c + 3, b - 2, c + 7, d + 2, P.postigo); for (let y = b; y < d; y += 4) { pset(a - 5, y, P.postigoL); pset(c + 5, y, P.postigoL); } }
  // la puerta de doble hoja acristalada, los escalones nevados y la marquesina con su colchón de nieve y sus luces
  { const [a, b, c, d] = A_H.puerta; rect(a - 2, b - 3, c + 2, d, P.maderaFS); rect(a, b, c, d, P.maderaF); for (const s of [a + 1, a + 9]) { rect(s, b + 2, s + 5, d - 8, dia ? P.vDark : P.vLuz); rect(s, d - 6, s + 5, d - 2, P.maderaFL); if (!dia) rect(s, d - 10, s + 5, d - 8, P.vLuzS); }
    rect(a + 8, b, a + 8, d, P.maderaFS); pset(a + 7, b + 18, P.cromo ?? P.vLuzL); pset(a + 10, b + 18, P.vLuzL);
    rect(166, 111, 198, 114, P.maderaFS); rect(165, 108, 199, 110, P.tejaN); rect(165, 107, 199, 107, P.tejaNL); for (let x = 166; x < 199; x += 4) pset(x, 115, P.carambano);
    linea(167, 114, 160, 104, P.hierro); linea(197, 114, 204, 104, P.hierro);
    for (let k = 0; k < 3; k++) { rect(170 - k * 2, 150 + k * 3, 194 + k * 2, 152 + k * 3, P.zocaloL); rect(170 - k * 2, 150 + k * 3, 194 + k * 2, 150 + k * 3, P.tejaNL); } }
  // el letrero sobre la marquesina: una tabla tallada con montañas y una estrella (sin letras)
  rect(171, 100, 193, 106, P.maderaFS); rect(172, 101, 192, 105, P.maderaFL); poligono([[173, 105], [178, 101], [182, 104], [186, 101.5], [191, 105]], P.maderaFS); pset(182, 102, P.vLuzL);
  // la nieve amontonada contra la fachada, el jardín nevado, la acera y la calzada con rodadas
  for (let x = 0; x < 320; x++) { const yb = 150 - Math.round(h(x >> 2, 8, 580) * 3 + (x > x0 && x < x1 ? 2 : 0)); for (let y = yb; y < 158; y++) pset(x, y, y === yb ? P.campoL : (h(x, y, 581) < 0.08 ? P.campoS : P.campo)); }
  for (let y = 158; y < 172; y++) for (let x = 0; x < 320; x++) { const f = Math.floor((y - 158) / 4), j = (y - 158) % 4 === 3 || ((x + f * 5) % 9 === 0); pset(x, y, j ? P.aceraS : (h(x, y, 582) < 0.06 ? P.aceraL : P.acera)); }
  for (let x = 0; x < 320; x++) { if (h(x >> 1, 9, 583) < 0.7) pset(x, 158, P.campoL); if (h(x >> 2, 10, 583) < 0.5) { pset(x, 159, P.campo); } }
  for (let y = 172; y < 180; y++) for (let x = 0; x < 320; x++) pset(x, y, y === 172 ? P.campoL : ((y === 175 || y === 178) && h(x >> 3, y, 584) < 0.8 ? P.rodada : (h(x, y, 585) < 0.25 ? P.campoS : P.calzada)));
  rect(0, 171, 319, 171, P.aceraL);
  // las huellas en la nieve de la puerta a la acera, el muñeco de nieve con su bufanda y el portaesquís junto a la fachada
  for (let k = 0; k < 6; k++) { const x = 180 + Math.round(Math.sin(k * 1.3) * 3) + (k & 1) * 3, y = 151 + k; pset(x, y, P.campoS); pset(x + 1, y, P.campoS); }
  for (let k = 0; k < 8; k++) { const x = 60 + k * 7 + (k & 1), y = 152 + (k & 1); pset(x, y, P.campoS); pset(x + 1, y, P.campoS); }
  { const x = 106, b = 156; a_sombra(R, x, b, 7, 1, 0.3); for (const [dy, r] of [[5, 5.5], [13, 4], [19, 3]]) R.disco(x, b - dy, r + 1, P.campoS); for (const [dy, r] of [[5, 5.5], [13, 4], [19, 3]]) R.disco(x, b - dy, r, (xx, yy) => (xx > x - 1 && yy < b - dy ? P.campoL : P.campo));
    pset(x - 1, b - 20, P.hierro); pset(x + 1, b - 20, P.hierro); pset(x + 2, b - 19, hex('#e87a2a')); pset(x + 3, b - 19, hex('#e87a2a')); rect(x - 3, b - 17, x + 3, b - 16, hex('#c83a3a')); rect(x + 2, b - 15, x + 3, b - 12, hex('#c83a3a'));
    pset(x, b - 13, P.hierro); pset(x, b - 10, P.hierro); rect(x - 2, b - 24, x + 2, b - 23, P.hierro); rect(x - 1, b - 26, x + 1, b - 24, P.hierro);
    linea(x - 4, b - 13, x - 9, b - 17, P.maderaFS); linea(x + 4, b - 13, x + 8, b - 18, P.maderaFS); }
  { rect(240, 140, 266, 141, P.maderaF); rect(240, 148, 266, 149, P.maderaF); rect(240, 140, 240, 151, P.maderaFS); rect(266, 140, 266, 151, P.maderaFS);
    for (let k = 0; k < 6; k++) { const x = 243 + k * 4, c = [hex('#c83a3a'), hex('#e8c040'), hex('#3a6ac8'), hex('#c83a3a'), hex('#e8e4dc'), hex('#3a8a5a')][k], c2 = dia ? c : a_mez(c, P.vDark, 0.45);
      rect(x, 126 + (k & 1) * 2, x, 150, c2); rect(x + 1, 126 + (k & 1) * 2, x + 1, 150, a_mez(c2, 0xff000000, 0.3)); pset(x, 125 + (k & 1) * 2, P.tejaNL); pset(x + 1, 125 + (k & 1) * 2, P.tejaNL); }
    rect(239, 139, 267, 139, P.tejaNL); }
  // los abetos grandes del primer término a la izquierda (enmarcan) y uno a la derecha del hotel
  a_pino(R, 18, 160, 96, PP); a_pino(R, 46, 156, 62, PP); a_pino(R, 124, 152, 44, PP); a_pino(R, 312, 156, 58, PP, -1);
  // las farolas de la acera, con su charco de luz en el suelo
  const PF = { hierro: P.hierro, hierroL: P.hierroL, globo: P.globo, globoOff: P.globoOff, haloS: hex('#4a4460'), halo: hex('#6a5e6a'), nieve: P.pNieve, nieveL: P.pNieveL };
  for (const fx of [141, 304]) { if (!dia) a_sombra(R, fx, 165, 16, 3, 0.3, P.luzSuelo); a_farola(R, fx, 166, 44, PF, !dia); }
  // la máscara del cielo: lo que sigue igual que antes del pueblo y del hotel es cielo o montaña (ahí va el sueño)
  ex.cielo = new Uint8Array(320 * 180); { const B = R.buf; for (let y = 0; y < 120; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x; ex.cielo[i] = B[i] === foto[i] ? 1 : 0; } }
}

// el interior de la oficina visto por la ventana de la general: papel pintado cálido, corcho, estante, lámpara verde
function a_extOficinaDentro(R, dia) {
  const [a, b, c, d] = A_H.ofi, { rect, pset } = R, P = A_EXT.noche;
  for (let y = b; y <= d; y++) for (let x = a; x <= c; x++) pset(x, y, ((x >> 1) + (y >> 2)) % 4 === 0 ? hex('#d8a860') : hex('#f0c880'));
  rect(a, b, a + 9, b + 8, hex('#a87850')); for (let k = 0; k < 4; k++) pset(a + 2 + k * 2, b + 3 + (k & 1) * 2, [hex('#c83a3a'), hex('#3a6ac8'), hex('#e8e0c8'), hex('#3a8a5a')][k]);
  rect(c - 12, b + 3, c, b + 4, hex('#7a4a2a')); for (let k = 0; k < 5; k++) rect(c - 11 + k * 2, b - 1, c - 10 + k * 2, b + 2, [hex('#8a2a2a'), hex('#2a4a7a'), hex('#c8a040'), hex('#3a6a3a'), hex('#6a3a5a')][k]);
  rect(a, d - 4, c, d, hex('#6a3e22')); rect(a, d - 4, c, d - 4, hex('#9a6a3e'));
  R.halo(c - 6, d - 11, 9, [hex('#ffe0a0'), hex('#fff0c8')], 0.8); rect(c - 8, d - 12, c - 4, d - 10, hex('#2a8a5a')); rect(c - 7, d - 9, c - 5, d - 9, hex('#ffe8a0')); rect(c - 6, d - 9, c - 6, d - 6, hex('#c8a040'));
  if (dia) for (let y = b; y <= d; y++) for (let x = a; x <= c; x++) if (((x + y) & 1) === 0) pset(x, y, a_mez(R.pget(x, y), hex('#8ab0e0'), 0.55));
}

// la vida de la vista general: estrellas que titilan, nubes a tres velocidades, la cabina del telesférico, humo,
// ventanas que se encienden y se apagan, sombras que pasan tras las cortinas del comedor, la bandera, la nieve
function a_extGeneral(R, t, o) {
  const dia = o.hora === 'dia', P = A_EXT[dia ? 'dia' : 'noche'], { pset, rect, disco } = R;
  const ex = a_fijo(R, 'ext_g_' + (dia ? 'dia' : 'noche'), (e) => a_extFijo(R, P, dia, e));
  const cielo = (x, y) => x >= 0 && x < 320 && y >= 0 && y < 120 && ex.cielo[y * 320 + x] === 1, alto = (x, y) => cielo(x, y) && y < ex.lejos(x) - 1;
  if (!dia) for (let i = 0; i < 26; i++) { const x = Math.round(h(i, 1, 590) * 319), y = Math.round(4 + h(i, 2, 590) * 60); if ((x >= 272 && y <= 48) || (x >= 16 && x <= 174 && y <= 22) || !alto(x, y)) continue;
    const b = Math.sin(t * (1.5 + h(i, 3, 590) * 2) + i * 2); if (b > 0.75) { pset(x, y, P.estrella); pset(x - 1, y, P.estrellaS); pset(x + 1, y, P.estrellaS); pset(x, y - 1, P.estrellaS); pset(x, y + 1, P.estrellaS); } else if (b > -0.3) pset(x, y, P.estrella); }
  // nubes: lejos (lentas, finas), en medio y cerca (más deprisa); solo sobre el cielo
  const NC = [P.nubeS, P.nubeM, P.nubeL];
  for (const [k, n, v, y0, w] of [[0, 3, 1.2, 30, 26], [1, 3, 2.4, 46, 20], [2, 2, 4, 62, 30]]) for (let i = 0; i < n; i++) {
    const x = ((h(i, k, 591) * 400 + t * v) % 400) - 40, y = y0 + h(i, k, 592) * 10;
    a_nube(R, x, y, w, NC, 1, (xx, yy) => yy > 16 && alto(xx, yy) && !(xx >= 272 && yy <= 48)); }
  // la cabina del telesférico, que sube y baja por el cable, con su ventanita encendida
  { const u = (Math.sin(t * 0.25) + 1) / 2, cx = Math.round(10 + u * 88), y = Math.round(118 - (cx - 8) * 0.5);
    rect(cx, y + 1, cx, y + 3, P.hierro); rect(cx - 3, y + 4, cx + 3, y + 8, dia ? hex('#c83a3a') : hex('#8a2a2a')); rect(cx - 2, y + 5, cx + 2, y + 6, dia ? P.vDarkL : P.vLuz); rect(cx - 3, y + 4, cx + 3, y + 4, P.nieveL); }
  // humo de las chimeneas del hotel y del pueblo
  const HC = dia ? [hex('#e8eef8'), hex('#d0dcec'), hex('#bccce4')] : [hex('#5a6488'), hex('#4a5478'), hex('#3a4468')];
  for (const [i, [x, y]] of ex.chimeneas.entries()) a_humo(R, x, y, t, HC, i, 18);
  for (const [i, [x, y]] of ex.humos.entries()) if (i % 2 === 0) a_humo(R, x, y, t * 0.8, HC, i + 3, 14);
  // ventanas que se encienden y se apagan (alguien entra en su cuarto), y sombras en el comedor
  if (!dia) {
    for (let k = 0; k < 3; k++) { const [vx, vy, w, hh, on] = ex.ventanas[[3, 12, 21][k]]; const enc = Math.floor(t / 4 + k * 1.7) % 3 !== 0; if (enc === on) continue; rect(vx, vy, vx + w - 1, vy + hh - 1, enc ? P.vLuz : P.vDark); rect(vx + 4, vy, vx + 4, vy + hh - 1, P.maderaFS); rect(vx, vy + 3, vx + w - 1, vy + 3, P.maderaFS); }
    for (const [i, [a, b, c, d]] of ex.comedor.entries()) { R.recorte([a, b, c, d]); for (let q = 0; q < 2; q++) { const x = a + ((t * (3 + i + q * 2) + q * 9 + i * 5) % 26) - 6; disco(x, d - 13, 2, P.vLuzS); R.poligono([[x - 3, d], [x - 3, d - 9], [x, d - 11], [x + 3, d - 9], [x + 3, d]], P.vLuzS); } R.recorte(null); }
  }
  // la bandera del mástil del tejado (dos franjas lisas, sin escudo) que ondea
  { const mx = 218, my = 24; rect(mx, my, mx, cumbreY(), P.hierro); pset(mx, my - 1, P.nieveL);
    for (let i = 0; i < 12; i++) { const dy = Math.round(Math.sin(t * 5 - i * 0.6) * (i / 12) * 2); rect(mx + 1 + i, my + 1 + dy, mx + 1 + i, my + 3 + dy, dia ? hex('#e8e4dc') : hex('#8a8aa0')); rect(mx + 1 + i, my + 4 + dy, mx + 1 + i, my + 6 + dy, dia ? hex('#3a7a4a') : hex('#2a4a3a')); } }
  // los copos: lejos y en medio (los de cerca van en hotelDelante, por delante de los personajes); de noche, los que
  // pasan junto a una farola o a la ventana de la oficina se encienden
  if (!dia) a_nieve(R, t, 120, [0, 0, 319, 179], [0, 1], P, a_luzCopo(P));
  else for (let i = 0; i < 22; i++) { const x = Math.round(h(i, 1, 593) * 319), y = 118 + Math.round(h(i, 2, 593) * 60); if (Math.sin(t * 3 + i * 1.7) > 0.85) { pset(x, y, 0xffffffff); pset(x - 1, y, P.nieve); pset(x + 1, y, P.nieve); } }
  // de día, esquiadores pequeños que bajan por la ladera del pico grande, con su estela
  if (dia) for (let k = 0; k < 3; k++) { const u = ((t * 0.07 + k * 0.33) % 1), x = Math.round(46 + u * 50 + Math.sin(u * 18 + k) * 5), y = Math.round(58 + u * 44); for (let s = 1; s < 6; s++) pset(x - Math.round(Math.sin((u - s * 0.006) * 18 + k) * 5) + 0, y - s * 0.9, P.nieveS);
    rect(x, y - 3, x, y - 1, [hex('#c83a3a'), hex('#2a4ac8'), hex('#e8a83a')][k]); pset(x, y - 4, hex('#2a2a2a')); rect(x - 1, y, x + 2, y, P.hierro); }
  if (o.sueno > 0) a_sueno(R, t, Math.min(1, o.sueno), cielo);
  return { suelo: 168, libre: [140, 300], ventana: A_H.ofi.slice(), piesVentana: 143, xEscribe: 210, puerta: A_H.puerta.slice(), horizonte: 116, luna: dia ? null : [250, 24], sol: dia ? [246, 26] : null };
}

// la altura del caballete del tejado del hotel (donde se apoya el mástil de la bandera)
function cumbreY() { return A_H.cumbre - 1; }

// la luz de las farolas y de la ventana de la oficina sobre los copos que pasan cerca
function a_luzCopo(P) { return (x, y) => (Math.hypot(x - 141, y - 122) < 16 || Math.hypot(x - 304, y - 122) < 16 || (x > 188 && x < 244 && y > 104 && y < 146) ? P.copoLuz : null); }

// EL CIELO DEL LIBRO (o.sueno 0–1): una bolsa de sueño sobre las montañas de la izquierda, con su borde de luz azul
// eléctrica que ondula y motas que flotan; dentro, tres dibujos de luz azul que se trazan uno tras otro: la rueda de fuego
// del profeta (dos ruedas, una dentro de otra, con ojos en el borde y llamas), la losa maya con forma de cohete (el
// marco de glifos, la figura recostada, las llamas abajo) y las líneas del desierto (el colibrí de Nazca y dos pistas)
function a_sueno(R, t, u, dentro) {
  const cx = 80, cy = 48, rx = 76 * Math.min(1, u * 1.6), ry = 25 * Math.min(1, u * 1.6), AZ = hex('#3a7aff'), AZL = hex('#9ad0ff'), AZB = hex('#e8f6ff'), AZO = hex('#14286a'), AZM = hex('#2050c0');
  const borde = (an) => 1 + Math.sin(an * 7 + t * 1.6) * 0.05 + Math.sin(an * 3 - t * 1.1) * 0.06;
  // el velo de dentro (el cielo se vuelve azul de sueño) y el borde tramado que brilla
  for (let y = Math.floor(cy - ry - 4); y <= cy + ry + 4; y++) for (let x = Math.floor(cx - rx - 4); x <= cx + rx + 4; x++) {
    if (!dentro(x, y)) continue; const dx = (x - cx) / Math.max(1, rx), dy = (y - cy) / Math.max(1, ry), d = Math.hypot(dx, dy) / borde(Math.atan2(dy, dx));
    if (d < 0.92) { if (a_b4(x, y) < 0.55) R.pset(x, y, a_mez(R.pget(x, y), AZO, 0.55)); }
    else if (d < 1.0) R.pset(x, y, a_b4(x, y) < (1 - d) * 10 ? AZL : AZM);
    else if (d < 1.08 && a_b4(x, y) < (1.08 - d) * 6) R.pset(x, y, AZ);
  }
  // las motas que flotan en el borde
  for (let i = 0; i < 26; i++) { const an = h(i, 1, 600) * 6.283 + t * 0.15 * (i & 1 ? 1 : -1), rr = 1.02 + h(i, 2, 600) * 0.16 + Math.sin(t * 1.3 + i) * 0.04, x = Math.round(cx + Math.cos(an) * rx * rr), y = Math.round(cy + Math.sin(an) * ry * rr - ((t * 3 + i * 5) % 8));
    if (!dentro(x, y) || u < 0.2) continue; R.pset(x, y, Math.sin(t * 4 + i) > 0.3 ? AZB : AZL); }
  // los trazos: cada dibujo se va trazando (f 0–1) con su halo
  const trazo = (pts, f, cerrado) => { const n = pts.length - (cerrado ? 0 : 1); let L = 0; const seg = []; for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i + 1) % pts.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); seg.push([a, b, l]); L += l; }
    let q = L * f; for (const [a, b, l] of seg) { if (q <= 0) break; const k = Math.min(1, q / l); const x1 = a[0] + (b[0] - a[0]) * k, y1 = a[1] + (b[1] - a[1]) * k;
      R.linea(a[0], a[1] + 1, x1, y1 + 1, (x, y) => (dentro(x, y) ? AZM : null)); R.linea(a[0], a[1], x1, y1, (x, y) => (dentro(x, y) ? AZL : null)); q -= l; } };
  const fase = (a) => Math.max(0, Math.min(1, (u - a) / 0.3)), brillo = 0.5 + Math.sin(t * 2.2) * 0.5;
  // 1 · la rueda de fuego (40, 46): llamas que giran alrededor, dos ruedas cruzadas y ojos que destellan
  { const f = fase(0.15), X = 30, Y = 46; if (f > 0) {
    const circ = (r, ry2, n = 28) => Array.from({ length: n }, (_, i) => [X + Math.cos(i / n * 6.283) * r, Y + Math.sin(i / n * 6.283) * ry2]);
    trazo(circ(13, 13), f, true); trazo(circ(13, 5), f, true); trazo(circ(5, 13), f, true);
    if (f > 0.6) { for (let k = 0; k < 10; k++) { const an = k / 10 * 6.283 + t * 0.8, r1 = 15, r2 = 18 + Math.sin(t * 6 + k) * 1.5; R.linea(X + Math.cos(an) * r1, Y + Math.sin(an) * r1, X + Math.cos(an + 0.15) * r2, Y + Math.sin(an + 0.15) * r2, (x, y) => (dentro(x, y) ? (k & 1 ? AZ : AZL) : null)); }
      for (let k = 0; k < 8; k++) { const an = k / 8 * 6.283, x = Math.round(X + Math.cos(an) * 13), y = Math.round(Y + Math.sin(an) * 13); if (dentro(x, y)) { R.pset(x, y, Math.sin(t * 5 + k * 1.3) > 0.2 ? AZB : AZ); } }
      a_disco(R, X, Y, 1.6, (x, y) => (dentro(x, y) ? AZB : null)); } } }
  // 2 · la losa con forma de cohete (96, 44): el marco con cartuchos de puntos, la figura recostada y las llamas abajo
  { const f = fase(0.4), X = 78, Y = 46; if (f > 0) {
    trazo([[X - 11, Y - 17], [X + 11, Y - 17], [X + 11, Y + 17], [X - 11, Y + 17]], f, true);
    trazo([[X, Y - 14], [X + 5, Y - 7], [X + 5, Y + 8], [X + 8, Y + 12], [X - 8, Y + 12], [X - 5, Y + 8], [X - 5, Y - 7]], f, true);
    if (f > 0.5) { a_disco(R, X - 1, Y - 2, 2.2, (x, y) => (dentro(x, y) ? AZL : null)); R.linea(X - 1, Y, X + 3, Y + 6, (x, y) => (dentro(x, y) ? AZL : null)); R.linea(X - 3, Y + 2, X + 2, Y + 2, (x, y) => (dentro(x, y) ? AZ : null));
      for (let k = 0; k < 5; k++) { const yy = Y - 13 + k * 6; for (const xx of [X - 9, X + 9]) { R.pset(xx, yy, AZ); R.pset(xx, yy + 2, AZL); R.pset(xx + (xx < X ? 1 : -1), yy + 1, AZ); } }
      for (let k = 0; k < 4; k++) { const fl = 2 + Math.round((Math.sin(t * 9 + k * 2) + 1) * 1.5); R.linea(X - 5 + k * 3.3, Y + 13, X - 5 + k * 3.3, Y + 13 + fl, (x, y) => (dentro(x, y) ? (k & 1 ? AZB : AZL) : null)); } } } }
  // 3 · las líneas del desierto (124, 46): el colibrí de Nazca (pico largo hacia arriba, alas abiertas con sus plumas,
  // la cola en abanico) y dos pistas rectas que lo cruzan por debajo
  { const f = fase(0.65), X = 124, Y = 48; if (f > 0) {
    trazo([[X - 30, Y + 20], [X + 22, Y + 8]], f, false); trazo([[X - 26, Y + 14], [X - 4, Y + 24]], f, false);
    trazo([[X, Y - 21], [X, Y - 11]], f, false);
    trazo([[X - 1, Y - 11], [X - 3, Y - 8], [X - 2, Y - 5], [X - 13, Y - 9], [X - 16, Y - 6], [X - 12, Y - 5], [X - 16, Y - 2], [X - 11, Y - 2], [X - 13, Y + 1], [X - 2, Y], [X - 3, Y + 8], [X - 6, Y + 13], [X - 2, Y + 11], [X, Y + 14], [X + 2, Y + 11], [X + 6, Y + 13], [X + 3, Y + 8], [X + 2, Y], [X + 13, Y + 1], [X + 11, Y - 2], [X + 16, Y - 2], [X + 12, Y - 5], [X + 16, Y - 6], [X + 13, Y - 9], [X + 2, Y - 5], [X + 3, Y - 8], [X + 1, Y - 11]], f, true);
    if (f > 0.8) { R.pset(X - 1, Y - 9, AZB); R.pset(X + 1, Y - 9, AZB); } } }
  // el pulso de luz que recorre los tres
  if (u > 0.9) for (let k = 0; k < 3; k++) { const x = [30, 78, 124][k], y = [46, 46, 48][k]; const p = Math.sin(t * 2 - k * 1.2); if (p > 0.8) a_disco(R, x, y, 17, (xx, yy) => (dentro(xx, yy) && a_b4(xx, yy) < (p - 0.8) * 2.5 * (1 - Math.hypot(xx - x, yy - y) / 17) ? a_mez(R.pget(xx, yy), AZL, 0.4) : null)); }
}

// papel pintado: fondo con su grano, rayas verticales finas cada `paso` y un rombo pequeño alterno entre ellas
function a_papel(R, x0, y0, x1, y1, c, cS, cL, paso = 10, k = 0) {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const r = ((x % paso) + paso) % paso, fila = Math.floor(y / 8), cx = r - (paso >> 1), cy = (y % 8) - 3 - ((fila & 1) ? 0 : 0), rombo = Math.abs(cx) + Math.abs(cy) <= 1 && ((Math.floor(x / paso) + fila) & 1);
    R.pset(x, y, r === 0 ? cS : rombo ? cL : (h(x, y, 700 + k) < 0.05 ? cS : c));
  }
}

// suelo de tablas en perspectiva (las filas crecen hacia abajo), juntas al tresbolillo, vetas y la franja de brillo
function a_tarima(R, x0, y0, x1, y1, c, cS, cL, cD, k = 0, brillo = null) {
  let y = y0, f = 0;
  while (y <= y1) { const alto = 2 + Math.floor((y - y0) / 12), largo = 30 + (y - y0) * 1.2, des = h(f, 1, 710 + k) * largo;
    for (let yy = y; yy < y + alto && yy <= y1; yy++) for (let x = x0; x <= x1; x++) { const jx = ((x + des) % largo + largo) % largo;
      let col = yy === y ? cD : jx < 1 ? cD : (h(Math.floor((x + des) / largo), f, 711 + k) < 0.3 ? cS : c); if (col === c && h(x >> 2, yy, 712 + k) < 0.12) col = cS;
      if (brillo && Math.abs(x - brillo[0] - (yy - y0) * brillo[1]) < brillo[2] && a_b4(x, yy) < 0.45) col = cL; R.pset(x, yy, col); }
    y += alto; f++; }
}

// suelo de baldosas en damero, en perspectiva (filas y columnas que se abren hacia abajo, con su fuga en cx)
function a_damero(R, x0, y0, x1, y1, cA, cB, cJ, cx = 160, k = 0, refl = null) {
  for (let y = y0; y <= y1; y++) { const u = (y - y0) / Math.max(1, y1 - y0), fila = Math.floor(Math.pow(u, 0.8) * 9), esc = 0.6 + u * 0.8;
    for (let x = x0; x <= x1; x++) { const col = Math.floor((x - cx) / (16 * esc) + 100), jx = ((x - cx) / (16 * esc) + 100) % 1, ju = (Math.pow(u, 0.8) * 9) % 1;
      let c = (col + fila) & 1 ? cA : cB; if (jx < 0.06 || ju < 0.07) c = cJ; else if (h(x, y, 720 + k) < 0.04) c = a_mez(c, cJ, 0.4);
      if (refl && Math.abs(x - refl[0]) < refl[1] * (0.4 + u) && a_b4(x, y) < 0.3) c = a_mez(c, 0xffffffff, 0.35); R.pset(x, y, c); } }
}

// una alfombra: el campo con su medallón de rombos tramado, la cenefa y los flecos de los extremos
function a_alfombra(R, x0, y0, x1, y1, c, cB, cL, cS) {
  R.rect(x0, y0, x1, y1, cB); R.rect(x0 + 2, y0 + 2, x1 - 2, y1 - 2, cL); R.rect(x0 + 3, y0 + 3, x1 - 3, y1 - 3, c);
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, w = (x1 - x0) / 2 - 6, hh = (y1 - y0) / 2 - 5;
  for (let y = y0 + 4; y <= y1 - 4; y++) for (let x = x0 + 4; x <= x1 - 4; x++) { const d = Math.abs(x - mx) / w + Math.abs(y - my) / hh;
    if (d < 0.5) R.pset(x, y, d < 0.25 ? cB : (a_b4(x, y) < 0.5 ? cL : c)); else if (Math.abs(d - 0.75) < 0.05) R.pset(x, y, cL); else if (((x + y) % 6 === 0) && h(x, y, 730) < 0.5) R.pset(x, y, cS); }
  for (let x = x0; x <= x1; x += 2) { R.pset(x, y0 - 1, cL); R.pset(x, y1 + 1, cL); }
}

// paneles de madera en relieve (un friso o la cara de un mostrador): marco, panel con bisel de luz arriba-izquierda
function a_paneles(R, x0, y0, x1, y1, n, c, cS, cL, cD) {
  R.rect(x0, y0, x1, y1, c); const w = (x1 - x0) / n;
  for (let i = 0; i < n; i++) { const a = Math.round(x0 + i * w + 3), b = Math.round(x0 + (i + 1) * w - 3), p = y0 + 3, q = y1 - 3; if (b - a < 3) continue;
    R.rect(a, p, b, q, cS); R.rect(a + 1, p + 1, b, q, c); R.rect(a, p, b, p, cD); R.rect(a, p, a, q, cD); R.rect(a + 1, q, b, q, cL); R.rect(b, p + 1, b, q, cL);
    for (let y = p + 2; y < q - 1; y++) if (h(i, y >> 1, 740) < 0.25) R.pset(a + 2 + Math.round(h(i, y, 741) * (b - a - 4)), y, cS); }
  R.rect(x0, y0, x1, y0, cL); R.rect(x0, y1, x1, y1, cD);
}

// lomos de libros en un estante: alturas, gruesos y colores distintos, con sus bandas (sin letras) y alguno inclinado
function a_libros(R, x0, x1, yb, alto, k = 0, cols = null) {
  const C0 = cols ?? [hex('#8a2a2a'), hex('#2a4a7a'), hex('#c8a040'), hex('#3a6a3a'), hex('#6a3a5a'), hex('#d8cfb8'), hex('#4a3a2a'), hex('#a8582a')];
  let x = x0, i = 0;
  while (x < x1 - 1) { const w = 2 + Math.floor(h(i, 1, 750 + k) * 3), hh = Math.round(alto * (0.7 + h(i, 2, 750 + k) * 0.3)), c = C0[Math.floor(h(i, 3, 750 + k) * C0.length)];
    if (x + w > x1) break;
    if (h(i, 4, 750 + k) < 0.06 && x + hh < x1) { for (let j = 0; j < hh; j++) R.rect(x + j, yb - w - Math.round(j * 0.25), x + j, yb - Math.round(j * 0.25), c); x += hh + 1; i++; continue; }
    R.rect(x, yb - hh, x + w - 1, yb, c); R.rect(x, yb - hh, x, yb, a_mez(c, 0xffffffff, 0.25)); R.rect(x + w - 1, yb - hh, x + w - 1, yb, a_mez(c, 0xff000000, 0.3));
    const banda = a_mez(c, hex('#e8c860'), 0.6); R.rect(x, yb - hh + 2, x + w - 1, yb - hh + 2, banda); if (hh > 8) R.rect(x, yb - 3, x + w - 1, yb - 3, banda);
    x += w + (h(i, 5, 750 + k) < 0.15 ? 1 : 0); i++; }
}

// un estante de madera con libros (y algún objeto) en n baldas
function a_estanteria(R, x0, y0, x1, y1, n, M, k = 0) {
  R.rect(x0, y0, x1, y1, M.d); R.rect(x0 + 2, y0 + 2, x1 - 2, y1 - 2, M.fondo);
  const paso = (y1 - y0 - 2) / n;
  for (let i = 1; i <= n; i++) { const yb = Math.round(y0 + 1 + i * paso); R.rect(x0 + 2, yb - 1, x1 - 2, yb, M.c); R.rect(x0 + 2, yb - 1, x1 - 2, yb - 1, M.l); a_libros(R, x0 + 3 + Math.round(h(i, 1, 760 + k) * 3), x1 - 3, yb - 2, paso - 4, k + i * 7); }
  R.rect(x0, y0, x1, y0 + 1, M.l); R.rect(x0, y0, x0, y1, M.l);
}

// el paisaje que se ve por una ventana (recortado al hueco cl): cielo, montes nevados, abetos, nubes que pasan y nieve
// que cae; o.hora 'dia' | 'noche' | 'tarde'
function a_paisaje(R, t, cl, hora = 'dia', nieva = true, k = 0) {
  const [x0, y0, x1, y1] = cl, P = hora === 'noche' ? A_EXT.noche : A_EXT.dia; R.recorte(cl);
  const cielo = hora === 'tarde' ? [hex('#4a3a6a'), hex('#8a5a7a'), hex('#d88a7a'), hex('#f0b888')] : [P.cielo1, P.cielo2, P.cielo3, P.cielo5];
  a_grad(R, x0, y0, x1, y1, cielo);
  if (hora === 'noche') for (let i = 0; i < 12; i++) { const x = x0 + Math.round(h(i, 1, 770 + k) * (x1 - x0)), y = y0 + Math.round(h(i, 2, 770 + k) * (y1 - y0) * 0.5); R.pset(x, y, Math.sin(t * 2 + i) > 0 ? P.estrella : P.estrellaS); }
  const N = hora === 'noche' ? [P.nubeS, P.nubeM, P.nubeL] : [P.nubeS, P.nubeM, P.nubeL], W = x1 - x0;
  for (let i = 0; i < 2; i++) a_nube(R, x0 + ((h(i, 3, 771 + k) * W + t * (2 + i * 2)) % (W + 30)) - 15, y0 + 6 + i * 7, 14 - i * 3, N, 1);
  const base = y0 + Math.round((y1 - y0) * 0.62), mon = (x) => base - 18 * Math.max(0, 1 - Math.abs(((x - x0 + k * 7) % 60) - 30) / 30) - 6 * Math.max(0, 1 - Math.abs(((x - x0 + 20 + k * 3) % 34) - 17) / 17);
  for (let x = x0; x <= x1; x++) { const top = Math.round(mon(x)); for (let y = top; y <= y1; y++) R.pset(x, y, y - top < 1 ? P.nieveL : (mon(x + 2) > mon(x - 2) ? P.nieveL2 : P.nieveS)); }
  for (let x = x0; x <= x1; x++) for (let y = base + 6; y <= y1; y++) R.pset(x, y, y === base + 6 ? P.campoL : (h(x, y, 772 + k) < 0.1 ? P.campoS : P.campo));
  const PP = { tronco: P.tronco, rama: P.rama, ramaS: P.ramaS, ramaL: P.ramaL, nieve: P.pNieve, nieveL: P.pNieveL, nieveS: P.pNieveS };
  for (let i = 0; i < 3; i++) a_pino(R, x0 + 6 + Math.round(h(i, 4, 773 + k) * (W - 12)), y1, 10 + Math.round(h(i, 5, 773 + k) * 8), PP);
  if (nieva) a_nieve(R, t, Math.round(W * (y1 - y0) / 60), cl, [0, 1], P, null);
  R.recorte(null);
}

// marco de ventana pintado (blanco o de madera) con sus travesaños: n columnas × m filas
function a_marcoVentana(R, x0, y0, x1, y1, n, m, c, cS, cL) {
  R.rect(x0 - 3, y0 - 3, x1 + 3, y0 - 1, c); R.rect(x0 - 3, y1 + 1, x1 + 3, y1 + 3, c); R.rect(x0 - 3, y0, x0 - 1, y1, c); R.rect(x1 + 1, y0, x1 + 3, y1, c);
  R.rect(x0 - 3, y0 - 3, x1 + 3, y0 - 3, cL); R.rect(x0 - 1, y0 - 1, x1 + 1, y0 - 1, cS); R.rect(x0 - 4, y1 + 3, x1 + 4, y1 + 4, cS);
  for (let i = 1; i < n; i++) { const x = Math.round(x0 + (x1 - x0) * i / n); R.rect(x, y0, x + 1, y1, c); R.pset(x, y0, cL); }
  for (let j = 1; j < m; j++) { const y = Math.round(y0 + (y1 - y0) * j / m); R.rect(x0, y, x1, y, c); }
}

// una cortina de terciopelo recogida (lado 1: cae hacia la derecha), con sus pliegues y el alzapaño
function a_cortina(R, x0, y0, x1, y1, c, cS, cL, lado = 1) {
  for (let y = y0; y <= y1; y++) { const recog = y > y0 + (y1 - y0) * 0.55 && y < y0 + (y1 - y0) * 0.65, w = x1 - x0, ancho = recog ? Math.round(w * 0.5) : w;
    for (let i = 0; i <= ancho; i++) { const x = lado > 0 ? x0 + i : x1 - i, f = (i * 3 + (y >> 3)) % 6; R.pset(x, y, f < 1 ? cS : f < 2 ? cL : c); } }
  const yr = Math.round(y0 + (y1 - y0) * 0.6); R.rect(x0, yr, x0 + Math.round((x1 - x0) * 0.5), yr + 1, hex('#e8c060'));
}

// la lámpara de banquero: pie de latón, pantalla de cristal verde con su brillo y, encendida, el halo tibio
function a_lamparaVerde(R, x, base, on = true, s = 1) {
  const L = hex('#c8a040'), LS = hex('#8a6a28'), V = hex('#1e7a4e'), VL = hex('#3ab87a'), VS = hex('#0e4a2e');
  if (on) R.halo(x, base - 9 * s, 16 * s, [hex('#5a4a2a'), hex('#8a7040')], 0.55);
  R.rect(x - 4 * s, base - 1, x + 4 * s, base, LS); R.rect(x - 3 * s, base - 2 * s, x + 3 * s, base - 1, L); R.rect(x, base - 8 * s, x, base - 2 * s, L); R.rect(x - 4 * s, base - 8 * s, x - 4 * s, base - 2 * s, L);
  R.rect(x - 6 * s, base - 11 * s, x + 6 * s, base - 8 * s, V); R.rect(x - 6 * s, base - 11 * s, x + 6 * s, base - 11 * s, VL); R.rect(x - 6 * s, base - 8 * s, x + 6 * s, base - 8 * s, VS); R.rect(x - 4 * s, base - 10 * s, x - 2 * s, base - 10 * s, hex('#8af0b8'));
  if (on) { R.rect(x - 5 * s, base - 7 * s, x + 5 * s, base - 7 * s, hex('#fff0b0')); for (let i = -5 * s; i <= 5 * s; i++) if (h(i, 1, 780) < 0.5) R.pset(x + i, base - 6 * s, hex('#ffe08a')); }
}

// una máquina de escribir pequeña (la de las vistas generales): cuerpo, teclado, carro con la hoja (car: cuánto ha
// corrido el carro, 0–1)
function a_maquinaPeq(R, x, base, car = 0, tapada = false) {
  if (tapada) { R.poligono([[x - 9, base], [x - 8, base - 7], [x - 4, base - 9], [x + 6, base - 9], [x + 9, base - 6], [x + 9, base]], hex('#6a6a72')); R.rect(x - 7, base - 8, x + 6, base - 8, hex('#8a8a94')); R.rect(x - 9, base - 1, x + 9, base, hex('#4a4a52')); return; }
  const dx = Math.round((0.5 - car) * 8);
  R.rect(x - 8, base - 5, x + 8, base, hex('#2e3e3c')); R.rect(x - 8, base - 5, x + 8, base - 5, hex('#5a7470')); R.rect(x - 7, base - 3, x + 7, base - 1, hex('#1e2a28'));
  for (let i = -6; i <= 6; i += 2) { R.pset(x + i, base - 3, hex('#e8e4d4')); R.pset(x + i + 1, base - 2, hex('#e8e4d4')); }
  R.rect(x - 9 + dx, base - 7, x + 9 + dx, base - 6, hex('#1a1a1a')); R.pset(x - 10 + dx, base - 7, hex('#c8ccd4')); R.rect(x - 5 + dx, base - 13, x + 5 + dx, base - 7, hex('#f4f0e4'));
  for (let j = 0; j < 3; j++) R.rect(x - 4 + dx, base - 12 + j * 2, x + 1 + dx + (j & 1) * 2, base - 12 + j * 2, hex('#8a8a90'));
}

// la araña de cristal: cadena, el cuerpo de latón, los brazos con sus velas encendidas y las lágrimas que destellan
function a_arana(R, x, y, t, s = 1) {
  const L = hex('#c8a040'), LS = hex('#8a6a28'), Cr = hex('#e8f4ff');
  R.rect(x, 0, x, y, LS); R.rect(x - 2 * s, y, x + 2 * s, y + 4 * s, L); R.disco(x, y + 8 * s, 3 * s, L); R.pset(x - 1, y + 7 * s, hex('#fff0b0'));
  for (const d of [-1, 1]) { R.linea(x, y + 8 * s, x + d * 12 * s, y + 10 * s, L); R.linea(x, y + 9 * s, x + d * 12 * s, y + 11 * s, LS); R.linea(x, y + 6 * s, x + d * 7 * s, y + 7 * s, L); }
  for (const dx of [-12, -7, 0, 7, 12]) { const cx = x + dx * s, cy = y + (Math.abs(dx) === 7 ? 4 : dx === 0 ? 2 : 7) * s; R.rect(cx - 1, cy, cx + 1, cy + 1, LS); R.rect(cx, cy - 3, cx, cy - 1, hex('#f4f0e4'));
    const fl = Math.sin(t * 13 + dx) > 0.2; R.pset(cx, cy - 4, fl ? hex('#fff0a0') : hex('#ffc860')); R.pset(cx, cy - 5, hex('#ffe890'));
    R.halo(cx, cy - 4, 5 * s, [hex('#c8a060'), hex('#e8c880')], 0.25); }
  for (let i = 0; i < 9; i++) { const lx = x - 11 * s + i * 2.7 * s, ly = y + 12 * s + (i % 3); R.pset(lx, ly, Math.sin(t * 3 + i * 1.7) > 0.7 ? 0xffffffff : Cr); R.pset(lx, ly + 1, hex('#9ab8d8')); }
}

// reloj de pared sin números: esfera, marcas, las agujas que andan (t) y el bisel
function a_reloj(R, x, y, r, t, marco = hex('#6a4a2a')) {
  R.disco(x, y, r + 1.5, marco); R.disco(x, y, r, hex('#f4ecd8')); for (let k = 0; k < 12; k++) { const an = k / 12 * 6.283; R.pset(Math.round(x + Math.cos(an) * (r - 1.5)), Math.round(y + Math.sin(an) * (r - 1.5)), hex('#5a4a3a')); }
  const am = t * 0.5, ah = t * 0.04 + 1.2; R.linea(x, y, x + Math.cos(am - 1.57) * (r - 2), y + Math.sin(am - 1.57) * (r - 2), hex('#2a2a2a')); R.linea(x, y, x + Math.cos(ah - 1.57) * (r - 3.5), y + Math.sin(ah - 1.57) * (r - 3.5), hex('#2a2a2a')); R.pset(x, y, hex('#c83a3a'));
}

// una planta en su maceta (una palmera de salón o un ficus): hojas que se mecen un poco
function a_planta(R, x, base, alto, t, maceta = hex('#a8582a')) {
  const PS = hex('#2a5a2a'), PM = hex('#3e7a3a'), PL = hex('#6aa84a');
  R.poligono([[x - 6, base - 9], [x + 6, base - 9], [x + 4, base], [x - 4, base]], maceta); R.rect(x - 7, base - 10, x + 7, base - 9, a_mez(maceta, 0xffffffff, 0.25)); R.rect(x + 2, base - 8, x + 3, base - 1, a_mez(maceta, 0xff000000, 0.25));
  a_sombra(R, x, base + 1, 6, 1, 0.3);
  for (let k = 0; k < 7; k++) { const an = -2.6 + k * 0.36 + Math.sin(t * 1.2 + k) * 0.05, L = alto * (0.6 + h(k, 1, 790) * 0.4); let px = x, py = base - 10;
    for (let s = 0; s < L; s++) { const u = s / L, qx = x + Math.cos(an) * s * 0.6, qy = base - 10 + Math.sin(an) * s * (1 - u * 0.5) + u * u * L * 0.35; R.pset(qx, qy, k % 2 ? PM : PS); if (s % 3 === 1 && u > 0.2) { R.pset(qx - 1, qy + 1, PL); R.pset(qx + 1, qy + 1, PS); } px = qx; py = qy; } }
}

// pájaros pequeños que cruzan el cielo (cuerpo y alas que baten, sin formar letras)
function a_pajaros(R, t, n, y0) {
  for (let k = 0; k < n; k++) { const x = Math.round(((t * (14 + k * 3) + k * 70) % 400) - 40), y = Math.round(y0 + k * 5 + Math.sin(t * 1.5 + k) * 3), al = Math.floor(t * 7 + k) % 2;
    if ((x >= 270 && y <= 48) || (x >= 16 && x <= 174 && y <= 22)) continue; R.rect(x, y, x + 1, y, hex('#2a2a3a')); R.pset(x - 1, y - al, hex('#2a2a3a')); R.pset(x + 2, y - al, hex('#2a2a3a')); R.pset(x - 2, y - al, hex('#4a4a5a')); R.pset(x + 3, y - al, hex('#4a4a5a')); }
}

const A_EC = [92, 48, 228, 140];

// el búfer de la ventana de cerca: la pared de tablas, el ventanal con la oficina dentro, el dintel nevado, los postigos,
// la jardinera, el farol, la leña y el trineo
function a_extCercaFijo(R, P, dia) {
  const { rect, pset, poligono, linea, disco } = R, [a, b, c, d] = A_EC;
  // la pared del chalé: tablas horizontales oscuras, con la luz de luna que resbala en diagonal
  a_madera(R, 0, 0, 319, 179, P.maderaF, P.maderaFS, P.maderaFL, a_mez(P.maderaFS, 0xff000000, 0.3), 801, 8);
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) if (((x * 0.6 + y) % 90) < 22 && a_b4(x, y) < 0.22) pset(x, y, a_mez(R.pget(x, y), P.revocoL, 0.25));
  // la zona de Atom (arriba a la derecha): la pared en sombra, tranquila
  for (let y = 0; y < 50; y++) for (let x = 268; x < 320; x++) pset(x, y, a_mez(R.pget(x, y), P.maderaFS, 0.6));
  // el zócalo de piedra abajo
  for (let y = 160; y < 180; y++) for (let x = 0; x < 320; x++) { const f = Math.floor((y - 160) / 6), j = (y - 160) % 6 === 0 || ((x + f * 9) % 18 === 0); pset(x, y, j ? P.zocaloS : h(x >> 1, f, 802) < 0.2 ? P.zocaloL : P.zocalo); }
  // el marco exterior con su moldura, el dintel tallado con la nieve encima y los carámbanos
  rect(a - 9, b - 9, c + 9, d + 6, P.maderaFS); rect(a - 8, b - 8, c + 8, d + 5, P.maderaFL); rect(a - 6, b - 6, c + 6, d + 3, P.maderaF); rect(a - 2, b - 2, c + 2, d + 2, P.maderaFS);
  for (let x = a - 8; x <= c + 8; x++) if (h(x, 1, 805) < 0.2) pset(x, b - 7, P.maderaF);
  rect(a - 16, b - 20, c + 16, b - 10, P.maderaF); rect(a - 16, b - 20, c + 16, b - 20, P.maderaFL); rect(a - 16, b - 10, c + 16, b - 10, P.maderaFS);
  for (let x = a - 14; x <= c + 14; x += 8) { disco(x + 4, b - 10, 3, P.maderaFS); disco(x + 4, b - 11, 2.4, P.maderaF); pset(x + 4, b - 15, P.maderaFL); }
  for (let x = a - 18; x <= c + 18; x++) { const g = 3 + Math.round(Math.sin(x * 0.08) * 1.5 + h(x >> 1, 2, 806) * 2); rect(x, b - 20 - g, x, b - 20, x > 160 ? P.tejaNL : P.tejaN); pset(x, b - 20, P.tejaNS); if (h(x, 3, 806) < 0.3) { const L = 2 + Math.round(h(x, 4, 806) * 6); rect(x, b - 9, x, b - 9 + L, P.carambano); pset(x, b - 9 + L, P.tejaNL); } }
  // dentro (después del marco, que lo rodea):  la pared de papel cálido, el estante de libros, un cuadro, el archivador con el globo y la luz de la lámpara
  a_papel(R, a, b, c, d, hex('#e8b870'), hex('#c89050'), hex('#f8d8a0'), 9, 1);
  for (let y = 118; y <= d; y++) for (let x = a; x <= c; x++) pset(x, y, y === 118 ? hex('#a06a3a') : (h(x, y >> 2, 803) < 0.1 ? hex('#7a4a2a') : hex('#8a5a32')));
  a_estanteria(R, a + 2, b + 8, a + 40, 116, 4, { d: hex('#4e2e1a'), c: hex('#7a4a2a'), l: hex('#a06a3a'), fondo: hex('#3a2416') }, 5);
  rect(150, 70, 172, 88, hex('#8a6a3a')); rect(152, 72, 170, 86, hex('#a8c8e8')); poligono([[152, 86], [158, 76], [162, 80], [166, 74], [170, 86]], hex('#e8eef8')); rect(152, 84, 170, 86, hex('#4a7a4a'));
  rect(194, 82, 222, 117, hex('#5a6a5a')); for (const y of [92, 104]) { rect(194, y, 222, y, hex('#3a4a3a')); rect(205, y - 6, 211, y - 5, hex('#c8c8b8')); } rect(194, 82, 222, 82, hex('#7a8a7a'));
  disco(208, 72, 7, hex('#3a6aa8')); for (let y = 66; y < 79; y++) for (let x = 201; x < 216; x++) if (Math.hypot(x - 208, y - 72) < 6.5 && h(x >> 1, y >> 1, 804) < 0.4) pset(x, y, hex('#5a9a4a')); linea(200, 72, 208, 63, hex('#c8a040')); rect(205, 79, 211, 81, hex('#c8a040'));
  // la luz tibia de la lámpara de la mesa sobre la pared
  for (let y = b; y <= d; y++) for (let x = a; x <= c; x++) { const g = 1 - Math.hypot(x - 206, (y - 118) * 1.3) / 70; if (g > 0 && g > a_b4(x, y) * 1.2) pset(x, y, a_mez(R.pget(x, y), hex('#fff0c0'), 0.3)); else if (g < -0.2 && a_b4(x, y) < 0.4) pset(x, y, a_mez(R.pget(x, y), hex('#4a2a1a'), 0.4)); }
  // los postigos abiertos, de tablas en espiga con el corazón calado y las bisagras de hierro
  for (const [x0, x1] of [[a - 36, a - 12], [c + 12, c + 36]]) { rect(x0 - 1, b - 7, x1 + 1, d + 4, P.maderaFS);
    for (let y = b - 6; y <= d + 3; y++) for (let x = x0; x <= x1; x++) pset(x, y, ((x - x0) + (y >> 0)) % 5 === 0 ? P.postigo : (((x - x0) % 6) === 0 ? a_mez(P.postigo, 0xff000000, 0.3) : (h(x, y, 807) < 0.08 ? P.postigoL : a_mez(P.postigo, P.postigoL, 0.4))));
    const hx = (x0 + x1) >> 1; for (const [dx, dy] of [[0, 0], [-1, -1], [1, -1], [-2, -2], [2, -2], [-2, -3], [2, -3], [-1, -4], [1, -4], [0, -3]]) pset(hx + dx, b + 40 + dy, P.maderaFS);
    for (const y of [b + 4, d - 6]) { rect(x0, y, x1, y + 1, P.hierro); pset(x0 + 2, y, P.hierroL); } }
  // el alféizar de piedra y la jardinera de madera con geranios helados bajo la nieve
  rect(a - 10, d + 6, c + 10, d + 9, P.zocaloL); rect(a - 10, d + 10, c + 10, d + 10, P.zocaloS);
  rect(a - 4, d + 11, c + 4, d + 26, P.maderaFS); rect(a - 3, d + 12, c + 3, d + 25, P.maderaF); for (let x = a; x < c; x += 12) rect(x, d + 12, x, d + 25, P.maderaFS); rect(a - 3, d + 12, c + 3, d + 12, P.maderaFL);
  for (let i = 0; i < 26; i++) { const x = a + 2 + Math.round(h(i, 1, 808) * (c - a - 4)), y = d + 8 + Math.round(h(i, 2, 808) * 3); disco(x, y, 1.5, hex('#9a2a3a')); pset(x, y - 1, hex('#c84a5a')); }
  for (let x = a - 5; x <= c + 5; x++) { const g = 2 + Math.round(h(x >> 2, 5, 809) * 2); rect(x, d + 10 - g, x, d + 10, x > 150 ? P.tejaNL : P.tejaN); } // la nieve de la jardinera
  // el farol de pared a la izquierda, con la luz que lame las tablas
  if (!dia) { R.halo(38, 78, 30, [hex('#3a2a2a'), hex('#5a4030')], 0.9); }
  linea(30, 64, 38, 64, P.hierro); linea(30, 66, 36, 64, P.hierro); rect(37, 64, 39, 66, P.hierro); poligono([[31, 73], [38, 66], [45, 73]], P.hierro); rect(31, 72, 45, 73, P.tejaN); pset(38, 67, P.tejaNL); rect(33, 74, 43, 85, P.hierro); rect(34, 75, 42, 84, dia ? P.globoOff : P.globo); if (!dia) { disco(38, 80, 2.2, 0xffffffff); pset(38, 77, hex('#ffe890')); } rect(35, 86, 41, 87, P.hierro); pset(38, 88, P.hierro); pset(38, 89, P.hierroL);
  // la leña apilada abajo a la izquierda, con nieve encima, y el trineo rojo apoyado a la derecha
  for (let j = 0; j < 5; j++) for (let i = 0; i < 6; i++) { const x = 6 + i * 8 + (j & 1) * 4, y = 166 - j * 7; if (x > 54) continue; disco(x, y, 3.6, hex('#5a3a22')); disco(x, y, 2.6, hex('#b8885a')); R.pset(x, y, hex('#8a5a32')); R.pset(x - 1, y - 1, hex('#d8a874')); }
  for (let x = 2; x < 58; x++) { const g = 2 + Math.round(h(x >> 1, 6, 810) * 2); rect(x, 134 - g, x, 134, x > 28 ? P.tejaNL : P.tejaN); }
  { const S = dia ? hex('#c83a2a') : hex('#7a2a2a'), SL = dia ? hex('#e86a4a') : hex('#9a4a3a'); linea(276, 176, 300, 132, P.hierro); linea(290, 176, 312, 136, P.hierro);
    for (let k = 0; k < 5; k++) { const y = 140 + k * 8; linea(276 + (176 - y) * 0.55 - 2, y, 300 + (176 - y) * 0.5 - 2, y - 2, S); linea(276 + (176 - y) * 0.55 - 2, y - 1, 300 + (176 - y) * 0.5 - 2, y - 3, SL); } }
  // el suelo nevado al pie de la pared
  for (let x = 0; x < 320; x++) { const g = 6 + Math.round(Math.sin(x * 0.05) * 2 + h(x >> 2, 7, 811) * 2); for (let y = 180 - g; y < 180; y++) pset(x, y, y === 180 - g ? P.campoL : P.campo); }
}

// la ventana de cerca en cada fotograma: el camachuelo de la jardinera, el farol que tiembla y la nieve
function a_extCerca(R, t, o) {
  const dia = o.hora === 'dia', P = A_EXT[dia ? 'dia' : 'noche'];
  a_fijo(R, 'ext_c_' + (dia ? 'dia' : 'noche'), () => a_extCercaFijo(R, P, dia));
  // el camachuelo (pecho rojo) que salta por la jardinera y picotea la nieve
  { const ciclo = t % 6, x = Math.round(118 + Math.floor(t / 6 % 3) * 30 + (ciclo < 0.4 ? ciclo * 20 : 8)), y = A_EC[3] + 8 - (ciclo < 0.4 ? Math.round(Math.sin(ciclo / 0.4 * Math.PI) * 4) : 0), pica = ciclo > 2 && ciclo < 3 && Math.floor(t * 6) % 2;
    R.rect(x - 2, y - 3, x + 2, y - 1, hex('#3a3a46')); R.rect(x - 1, y - 2, x + 2, y - 1, hex('#e85a3a')); R.rect(x + 2, y - 4 + (pica ? 2 : 0), x + 3, y - 3 + (pica ? 2 : 0), hex('#1a1a22')); R.pset(x + 4, y - 3 + (pica ? 2 : 0), hex('#5a5a5a')); R.rect(x - 4, y - 3, x - 3, y - 3, hex('#1a1a22')); R.pset(x, y, hex('#3a2a2a')); R.pset(x + 1, y, hex('#3a2a2a')); }
  if (!dia) R.halo(38, 79, 7, [hex('#ffd890'), hex('#fff0c0')], 0.5 + Math.sin(t * 9) * 0.05);
  a_nieve(R, t, 110, [0, 0, 319, 179], [0, 1], P, dia ? null : (x, y) => (Math.hypot(x - 38, y - 78) < 22 || (x > A_EC[0] && x < A_EC[2] && y > A_EC[1] && y < A_EC[3]) ? P.copoLuz : null));
  return { suelo: 138, libre: [140, 180], ventana: A_EC.slice(), mesa: [100, 128, 220], maquina: [178, 128], hueco: [140, 70, 180, 128] };
}

// lo de delante de la ventana de cerca: el escritorio, la máquina y la lámpara tras el cristal (por delante del gerente),
// los parteluces, el vaho, los reflejos, la nieve del alféizar y los copos de cerca
function a_extCercaDelante(R, t, o) {
  const dia = o.hora === 'dia', P = A_EXT[dia ? 'dia' : 'noche'], { rect, pset } = R, [a, b, c, d] = A_EC;
  R.recorte(A_EC);
  // el escritorio por delante del gerente: tablero con su canto de luz, faldón con cajones; encima, los cuadernos, la
  // máquina de escribir (el carro corre si o.tecleo) y la lámpara verde encendida
  rect(100, 128, 220, 131, hex('#7a4a2a')); rect(100, 128, 220, 128, hex('#b07a48')); rect(102, 132, 218, d, hex('#5a3420')); for (const x of [104, 150, 196]) { rect(x, 134, x + 18, 139, hex('#4a2a18')); rect(x + 7, 136, x + 11, 136, hex('#c8a040')); }
  for (let i = 0; i < 4; i++) { const x = 108 + i, y = 127 - i * 2; rect(x, y - 1, x + 18, y, [hex('#c83a3a'), hex('#e8e0c8'), hex('#3a5a8a'), hex('#e8d8a0')][i]); }
  a_maquinaPeq(R, 178, 128, o.tecleo === false ? 0.5 : (t * 0.25) % 1, o.tapada);
  a_lamparaVerde(R, 206, 128, !o.tapada);
  R.recorte(null);
  // los parteluces y el travesaño del ventanal; el vaho y la escarcha en las esquinas del cristal; los reflejos
  for (const x of [137, 181]) { rect(x, b, x + 2, d, hex('#4a3030')); rect(x, b, x, d, hex('#6a4638')); }
  rect(a, 70, c, 71, hex('#4a3030')); rect(a, 70, c, 70, hex('#6a4638'));
  for (let y = b; y <= d; y++) for (let x = a; x <= c; x++) { const e = Math.min(x - a, c - x, y - b, (d - y) * 1.6), fr = 1 - e / 14 + Math.sin(x * 0.7 + y * 0.3) * 0.15; if (fr > a_b4(x, y) + 0.15) pset(x, y, a_mez(R.pget(x, y), hex('#e8f0ff'), fr > 0.9 ? 0.75 : 0.45)); }
  for (const [x0, w] of [[96, 3], [212, 2]]) for (let y = b; y <= d; y++) for (let i = 0; i < w; i++) { const x = x0 + i + Math.round((d - y) * 0.35); if (x <= c && (x < 135 || x > 184) && a_b4(x, y) < 0.6) pset(x, y, a_mez(R.pget(x, y), 0xffffffff, 0.3)); }
  for (let x = a - 2; x <= c + 2; x++) { const g = 1 + Math.round(h(x >> 2, 8, 812) * 2); rect(x, d - g + 1, x, d + 3, x > 160 ? P.tejaNL : P.tejaN); }
  if (!dia) a_nieve(R, t, 110, [0, 0, 319, 179], [2], P, (x, y) => (Math.hypot(x - 38, y - 78) < 22 ? P.copoLuz : null));
}

const A_COM = { ventanas: [[14, 24, 62, 88], [82, 24, 130, 88], [150, 24, 198, 88]], puerta: [254, 80, 271, 118] };

const AC = pal({ papel: '#ecdcb4', papelS: '#d8c494', papelL: '#f8ecd0', friso: '#7a4a2a', frisoS: '#5a3420', frisoL: '#a06a3e', frisoD: '#3e2214', techo: '#6a4a2e', techoS: '#4e3420', marco: '#f4f0e4', marcoS: '#c8c0ac', marcoL: '#ffffff',
  terc: '#9a2a32', tercS: '#6a1a22', tercL: '#c84a4a', tarima: '#a8743e', tarimaS: '#8a5a2e', tarimaL: '#d8a868', tarimaD: '#5a3a1e', alf: '#8a2a2a', alfB: '#3a2a4a', alfL: '#d8a848', alfS: '#6a1a1e',
  mantel: '#f8f6f0', mantelS: '#d8d4cc', mantelL: '#ffffff', plato: '#ffffff', platoS: '#c8ccd8', copa: '#c8e0f0', plata: '#d8dce4', plataS: '#8a8e9a', vela: '#f4f0e0', llama: '#ffd860', flor: '#e84a6a', hoja: '#3a7a3a' });

// el búfer del comedor: papel pintado, techo de vigas, friso, ventanales con cortinas, apliques, cuadro, aparador,
// la puerta de la oficina con su interior, la tarima y la alfombra
function a_comedorFijo(R) {
  const { rect, pset, poligono, linea } = R;
  a_papel(R, 0, 10, 319, 92, AC.papel, AC.papelS, AC.papelL, 10, 2);
  // el techo de vigas (oscuro y tranquilo bajo la barra del año) y la moldura
  rect(0, 0, 319, 7, AC.techoS); for (let x = 6; x < 320; x += 26) rect(x, 0, x + 5, 7, AC.techo); rect(0, 8, 319, 9, AC.marcoS); rect(0, 10, 319, 10, AC.marco);
  for (let y = 10; y < 40; y++) for (let x = 264; x < 320; x++) if (a_b4(x, y) < 0.5) pset(x, y, a_mez(R.pget(x, y), AC.papel, 0.6));
  // el friso de madera con paneles y el zócalo
  a_paneles(R, 0, 92, 319, 118, 13, AC.friso, AC.frisoS, AC.frisoL, AC.frisoD); rect(0, 91, 319, 91, AC.frisoL);
  // los ventanales (el paisaje va en cada fotograma), con su alféizar y las cortinas de terciopelo; las cenefas
  for (const [x0, y0, x1, y1] of A_COM.ventanas) { rect(x0 - 5, y1 + 4, x1 + 5, y1 + 6, AC.marco); rect(x0 - 5, y1 + 7, x1 + 5, y1 + 7, AC.marcoS);
    a_cortina(R, x0 - 10, y0 - 4, x0 + 1, y1 + 10, AC.terc, AC.tercS, AC.tercL, 1); a_cortina(R, x1 - 1, y0 - 4, x1 + 10, y1 + 10, AC.terc, AC.tercS, AC.tercL, -1);
    rect(x0 - 11, y0 - 8, x1 + 11, y0 - 4, AC.terc); for (let x = x0 - 11; x <= x1 + 11; x += 4) { R.disco(x + 2, y0 - 3, 2, AC.terc); pset(x + 2, y0 - 2, AC.tercS); } rect(x0 - 11, y0 - 8, x1 + 11, y0 - 8, AC.tercL); rect(x0 - 12, y0 - 10, x1 + 12, y0 - 9, hex('#c8a040')); }
  // apliques de pared entre ventanas
  for (const x of [72, 140]) { rect(x - 1, 46, x + 1, 54, hex('#c8a040')); poligono([[x - 4, 46], [x + 4, 46], [x + 2, 40], [x - 2, 40]], hex('#f8e8c0')); rect(x - 4, 46, x + 4, 46, hex('#e8c880')); R.halo(x, 42, 9, [hex('#f8e4b8'), hex('#fff0d0')], 0.5); }
  // el cuadro de montañas con marco dorado y el aparador con la sopera de plata y la cafetera
  rect(208, 30, 244, 58, hex('#c8a040')); rect(210, 32, 242, 56, hex('#8a6a28')); rect(211, 33, 241, 55, hex('#a8c8e8')); poligono([[211, 55], [220, 40], [226, 47], [232, 37], [241, 55]], hex('#f0f4fa')); poligono([[226, 47], [232, 37], [241, 55], [232, 55]], hex('#c8d4e8')); rect(211, 50, 241, 55, hex('#4a7a4a')); for (let x = 212; x < 241; x += 3) pset(x, 49, hex('#2a5a3a'));
  rect(204, 98, 246, 101, AC.frisoL); rect(206, 102, 244, 118, AC.frisoS); rect(206, 102, 244, 102, AC.friso); for (const x of [208, 226]) { rect(x, 104, x + 16, 116, AC.friso); pset(x + 8, 110, hex('#c8a040')); }
  R.disco(216, 94, 4, AC.plata); rect(212, 94, 220, 97, AC.plata); rect(211, 97, 221, 97, AC.plataS); pset(214, 92, 0xffffffff); pset(216, 89, AC.plataS);
  rect(230, 88, 235, 97, AC.plata); rect(235, 90, 237, 92, AC.plata); pset(231, 89, 0xffffffff); rect(229, 97, 236, 97, AC.plataS);
  for (let k = 0; k < 4; k++) rect(239, 96 - k, 245, 96 - k, k & 1 ? AC.platoS : AC.plato);
  // la puerta del fondo: el marco con su frontón, la hoja entreabierta y, dentro, la oficina encendida
  { const [a, b, c, d] = A_COM.puerta; rect(a - 5, b - 9, c + 12, d, AC.frisoD); rect(a - 4, b - 8, c + 11, b - 4, AC.frisoL); poligono([[a - 6, b - 8], [(a + c + 7) / 2, b - 14], [c + 13, b - 8]], AC.friso); rect(a - 4, b - 3, a - 2, d, AC.friso); rect(c + 9, b - 3, c + 11, d, AC.friso);
    rect(a, b, c + 8, d, hex('#f0c880')); a_papel(R, a, b, c, d - 6, hex('#e8b870'), hex('#c89050'), hex('#f8d8a0'), 7, 4);
    a_estanteria(R, a + 1, b + 3, a + 12, b + 22, 2, { d: hex('#4e2e1a'), c: hex('#7a4a2a'), l: hex('#a06a3a'), fondo: hex('#3a2416') }, 9);
    rect(a, d - 9, c, d - 7, hex('#6a3e22')); rect(a, d - 9, c, d - 9, hex('#9a6a3e')); rect(a + 2, d - 6, a + 3, d, hex('#4a2a18')); a_maquinaPeq(R, a + 10, d - 9, 0.3); a_lamparaVerde(R, c - 2, d - 9, true);
    rect(a, d - 1, c + 8, d, hex('#8a5a32'));
    poligono([[c + 1, b], [c + 8, b - 3], [c + 8, d + 1], [c + 1, d]], AC.friso); linea(c + 2, b + 4, c + 7, b + 2, AC.frisoL); linea(c + 2, d - 4, c + 7, d - 3, AC.frisoS); pset(c + 3, b + 22, hex('#e8c060')); }
  // la palmera de salón del rincón
  // el suelo de tarima en espiga y la alfombra roja con su cenefa
  a_tarima(R, 0, 119, 319, 179, AC.tarima, AC.tarimaS, AC.tarimaL, AC.tarimaD, 3, [100, 0.5, 18]);
  rect(0, 118, 319, 118, AC.frisoD);
  a_alfombra(R, 24, 132, 296, 176, AC.alf, AC.alfB, AC.alfL, AC.alfS);
  for (let x = 0; x < 320; x++) for (let y = 119; y < 124; y++) if (a_b4(x, y) < (124 - y) / 8) pset(x, y, a_mez(R.pget(x, y), 0xff000000, 0.3));
}

// el comedor en cada fotograma: el paisaje de los ventanales, la palmera, la araña y el vapor de la cafetera
function a_comedor(R, t, o) {
  a_fijo(R, 'comedor_g', () => a_comedorFijo(R));
  for (const [i, v] of A_COM.ventanas.entries()) { a_paisaje(R, t, v, 'dia', o.nieva !== false, i * 5); a_marcoVentana(R, v[0], v[1], v[2], v[3], 2, 3, AC.marco, AC.marcoS, AC.marcoL); }
  a_planta(R, 296, 124, 30, t, hex('#c8a060'));
  a_arana(R, 226, 12, t, 1);
  // el vapor de la cafetera del aparador y la luz de la oficina que tiembla
  for (let i = 0; i < 4; i++) { const u = (t * 0.5 + i / 4) % 1; R.pset(Math.round(236 + Math.sin(t * 2 + i) * 1.5 + u * 2), Math.round(88 - u * 10), u < 0.5 ? 0xffffffff : AC.papelL); }
  return { suelo: 166, libre: [20, 300], mesas: [[74, 140], [196, 140]], detrasMesa: 150, puerta: A_COM.puerta.slice(), sueloOficina: 116, ventanas: A_COM.ventanas.map((v) => v.slice()) };
}

// una mesa de comedor con el mantel, la vajilla, copas, flores y una vela (cx: el centro; y: el tablero)
function a_mesaComedor(R, cx, y, t, w = 24) {
  const { rect, pset } = R;
  a_sombra(R, cx, y + 20, w + 2, 2, 0.3);
  R.poligono([[cx - w, y + 2], [cx + w, y + 2], [cx + w + 2, y + 18], [cx - w - 2, y + 18]], (x, yy) => { const f = ((x - cx + 60) % 7); return f < 1 ? AC.mantelS : (x > cx + w - 4 ? AC.mantelS : AC.mantel); });
  for (let x = cx - w - 2; x <= cx + w + 2; x += 3) pset(x, y + 19, AC.mantelS);
  R.rect(cx - w, y, cx + w, y + 2, AC.mantelL); R.rect(cx - w, y + 3, cx + w, y + 3, AC.mantelS);
  for (const dx of [-15, 13]) { rect(cx + dx - 4, y - 1, cx + dx + 4, y, AC.platoS); rect(cx + dx - 3, y - 1, cx + dx + 3, y - 1, AC.plato); pset(cx + dx - 6, y - 1, AC.plata); pset(cx + dx + 6, y - 1, AC.plata); rect(cx + dx - 6, y - 3, cx + dx - 6, y - 1, AC.plataS);
    rect(cx + dx + 5, y - 6, cx + dx + 7, y - 4, AC.copa); pset(cx + dx + 6, y - 3, AC.copa); rect(cx + dx + 5, y - 2, cx + dx + 7, y - 2, AC.copa); pset(cx + dx + 5, y - 6, 0xffffffff); pset(cx + dx + 6, y - 5, hex('#c83a4a')); }
  rect(cx - 1, y - 6, cx + 1, y - 1, AC.copa); pset(cx - 1, y - 6, 0xffffffff); for (const [dx, dy, c] of [[-2, -9, AC.flor], [1, -10, AC.flor], [0, -8, hex('#f8d040')], [2, -8, AC.flor], [-1, -7, AC.hoja], [2, -7, AC.hoja]]) pset(cx + dx, y + dy, c);
  rect(cx + 6, y - 6, cx + 6, y - 1, AC.vela); rect(cx + 5, y - 1, cx + 7, y - 1, AC.plata); const fl = Math.sin(t * 11 + cx) > 0; pset(cx + 6, y - 7, AC.llama); pset(cx + 6 + (fl ? 1 : 0), y - 8, hex('#fff4c0'));
}

// una silla de café de madera curvada (dir: hacia dónde mira el respaldo)
function a_sillaCurva(R, x, suelo, dir = 1) {
  const M = hex('#5a3420'), ML = hex('#8a5a32');
  R.rect(x - 5, suelo - 10, x + 5, suelo - 9, ML); R.rect(x - 5, suelo - 8, x + 5, suelo - 8, M);
  for (const dx of [-4, 4]) R.linea(x + dx, suelo - 8, x + dx + Math.sign(dx), suelo, M);
  const bx = x - dir * 5; R.rect(bx, suelo - 22, bx, suelo - 9, M); R.rect(bx - dir, suelo - 22, bx - dir, suelo - 18, M); R.linea(bx, suelo - 22, bx + dir * 3, suelo - 24, ML); R.linea(bx, suelo - 16, bx + dir * 2, suelo - 17, ML);
}

// lo de delante del comedor: las dos mesas puestas y sus sillas (tapan a los huéspedes de cintura abajo)
function a_comedorDelante(R, t, o) {
  for (const [cx, y] of [[74, 140], [196, 140]]) { a_sillaCurva(R, cx - 31, 160, 1); a_sillaCurva(R, cx + 31, 160, -1); a_mesaComedor(R, cx, y, t); }
}

// el comedor de cerca: la mesa en primer plano con la vajilla y, al fondo, la puerta de la oficina
const A_COMC = { puerta: [146, 64, 166, 104], ventana: [236, 52, 294, 96] };

// el búfer del comedor de cerca: la pared con el retrato, la puerta de la oficina, la ventana, la mesa del fondo y la
// mesa de primer plano con su mantel, el camino de mesa y la vajilla
function a_comedorCercaFijo(R) {
  const { rect, pset, poligono } = R;
  a_papel(R, 0, 8, 319, 80, AC.papel, AC.papelS, AC.papelL, 12, 6);
  rect(0, 0, 319, 6, AC.techoS); for (let x = 10; x < 320; x += 34) rect(x, 0, x + 7, 6, AC.techo); rect(0, 7, 319, 7, AC.marcoS);
  for (let y = 8; y < 46; y++) for (let x = 262; x < 320; x++) if (a_b4(x, y) < 0.5) pset(x, y, a_mez(R.pget(x, y), AC.papel, 0.6));
  a_paneles(R, 0, 80, 319, 104, 10, AC.friso, AC.frisoS, AC.frisoL, AC.frisoD);
  rect(24, 24, 70, 56, hex('#c8a040')); rect(26, 26, 68, 54, hex('#8a6a28')); rect(27, 27, 67, 53, hex('#e8dcc0')); R.disco(47, 40, 9, hex('#c8a880')); R.disco(47, 37, 5, hex('#e8d0b0')); rect(40, 46, 54, 53, hex('#4a3a5a'));
  { const [a, b, c, d] = A_COMC.puerta; rect(a - 4, b - 8, c + 4, d, AC.frisoD); rect(a - 3, b - 7, c + 3, b - 4, AC.frisoL); rect(a - 3, b - 3, a - 2, d, AC.friso); rect(c + 2, b - 3, c + 3, d, AC.friso);
    a_papel(R, a, b, c, d, hex('#e8b870'), hex('#c89050'), hex('#f8d8a0'), 6, 7); rect(a, d - 9, c, d - 7, hex('#6a3e22')); a_lamparaVerde(R, a + 4, d - 9, true); rect(a + 9, b + 6, c - 1, b + 18, hex('#b08a58')); for (let k = 0; k < 3; k++) rect(a + 10 + k * 3, b + 8 + k, a + 12 + k * 3, b + 11 + k, hex('#f4ecd8'));
    poligono([[a, b], [a - 2, b - 2], [a - 2, d + 2], [a, d]], AC.friso); }
  { const [a, b, c, d] = A_COMC.ventana; a_cortina(R, a - 10, b - 6, a + 2, d + 10, AC.terc, AC.tercS, AC.tercL, 1); a_cortina(R, c - 2, b - 6, c + 10, d + 10, AC.terc, AC.tercS, AC.tercL, -1); rect(a - 6, d + 4, c + 6, d + 6, AC.marco); }
  a_tarima(R, 0, 105, 319, 179, AC.tarima, AC.tarimaS, AC.tarimaL, AC.tarimaD, 8, [220, -0.3, 14]); rect(0, 104, 319, 104, AC.frisoD);
  // la mesa del fondo, ya puesta
  a_mesaComedor(R, 226, 112, 0, 18);
  // la mesa de primer plano: el mantel visto un poco desde arriba, el faldón con sus pliegues y la puntilla
  const MM = hex('#e8e4dc'), MD = hex('#c4bfb4');
  poligono([[-4, 128], [198, 128], [210, 152], [-4, 152]], (x, y) => { const u = (y - 128) / 24, tr = h(x >> 1, y, 820); if (y < 130) return AC.mantelL; if (((x + y * 2) % 9 === 0) && tr < 0.5) return MM; return u > 0.75 && a_b4(x, y) < (u - 0.75) * 3 ? MM : (tr < 0.03 ? AC.mantelS : AC.mantel); });
  // el camino de mesa bordado, en perspectiva, con su filo dorado
  poligono([[-4, 136], [200, 136], [203, 143], [-4, 143]], (x, y) => (y === 136 || y === 143 ? hex('#c8a040') : ((x + y * 3) % 7 === 0 ? hex('#e8c060') : hex('#9a2a32'))));
  for (let y = 152; y < 180; y++) for (let x = 0; x < 212; x++) { const f = ((x + Math.round(Math.sin(y * 0.15 + x * 0.02) * 2)) % 18 + 18) % 18, u = (y - 152) / 28;
    let c = f < 2 ? AC.mantelS : f < 5 ? MM : f === 6 || f === 7 ? AC.mantelL : AC.mantel; if (x > 196) c = f < 9 ? AC.mantelS : MD; if (u > 0.55 && a_b4(x, y) < (u - 0.55) * 1.6) c = a_mez(c, MD, 0.6); pset(x, y, c); }
  for (let x = 0; x < 212; x += 3) { pset(x, 177, AC.mantelS); pset(x + 1, 178, AC.mantelL); pset(x + 1, 176, MD); } rect(0, 152, 210, 153, MD); rect(0, 154, 210, 154, AC.mantelS);
  // la vajilla: dos servicios, la panera, la jarra, la sal, la servilleta en abanico
  for (const [cx, cy] of [[44, 142], [150, 140]]) { a_sombra(R, cx + 2, cy + 3, 12, 3, 0.12); R.disco(cx, cy, 11, AC.platoS); R.disco(cx, cy - 1, 10, AC.plato); R.disco(cx, cy - 1, 7, AC.platoS); R.disco(cx, cy - 1, 6.4, AC.plato);
    rect(cx - 16, cy - 7, cx - 15, cy + 7, AC.plata); rect(cx - 17, cy - 8, cx - 14, cy - 6, AC.plata); rect(cx + 14, cy - 8, cx + 15, cy + 7, AC.plata); rect(cx + 17, cy - 6, cx + 18, cy + 7, AC.plata); pset(cx - 15, cy - 4, 0xffffffff); }
  poligono([[40, 134], [48, 134], [46, 140], [42, 140]], hex('#e8e0f0')); pset(44, 133, hex('#c8c0e0'));
  { const x = 98, y = 140; rect(x - 10, y - 4, x + 10, y + 2, hex('#a8743e')); for (let i = -9; i <= 9; i += 2) pset(x + i, y - 1, hex('#6a4a2a')); for (const [dx, r] of [[-5, 4], [1, 4.5], [6, 3.5]]) { R.disco(x + dx, y - 6, r, hex('#d8a050')); R.disco(x + dx - 1, y - 7, r - 1.5, hex('#f0c070')); } }
  rect(122, 124, 127, 136, AC.copa); rect(121, 124, 128, 124, AC.plata); pset(123, 126, 0xffffffff); rect(122, 132, 127, 136, hex('#d8eef8'));
  rect(176, 132, 178, 136, AC.plata); pset(177, 131, AC.plataS); rect(182, 132, 184, 136, AC.plataS); pset(183, 131, AC.plata);
}

// el comedor de cerca en cada fotograma: el paisaje, la araña, la copa, la taza que humea, las flores y la vela
function a_comedorCerca(R, t, o) {
  a_fijo(R, 'comedor_c', () => a_comedorCercaFijo(R));
  const [a, b, c, d] = A_COMC.ventana; a_paisaje(R, t, A_COMC.ventana, 'dia', o.nieva !== false, 3); a_marcoVentana(R, a, b, c, d, 2, 2, AC.marco, AC.marcoS, AC.marcoL);
  a_arana(R, 216, 10, t, 1);
  // la copa de vino con su destello, la taza de café con su vapor, el florero y la vela encendida
  { const x = 70, y = 138; R.rect(x - 3, y - 14, x + 3, y - 8, AC.copa); R.rect(x - 2, y - 10, x + 2, y - 8, hex('#a82a3a')); R.rect(x, y - 7, x, y - 2, AC.copa); R.rect(x - 3, y - 1, x + 3, y - 1, AC.copa); if (Math.sin(t * 1.7) > 0.5) R.pset(x - 2, y - 13, 0xffffffff); else R.pset(x - 2, y - 13, hex('#e8f4ff')); }
  { const x = 186, y = 146; R.disco(x, y, 6, AC.platoS); R.disco(x, y - 1, 5, AC.plato); R.rect(x - 4, y - 8, x + 3, y - 2, AC.plato); R.rect(x + 4, y - 7, x + 6, y - 4, AC.plato); R.rect(x - 3, y - 8, x + 2, y - 8, hex('#5a3418')); R.rect(x + 3, y - 8, x + 3, y - 2, AC.platoS);
    for (let i = 0; i < 6; i++) { const u = (t * 0.45 + i / 6) % 1; R.pset(Math.round(x - 1 + Math.sin(t * 2.2 + i * 1.3) * 2 * u), Math.round(y - 10 - u * 16), u < 0.6 ? 0xffffffff : AC.mantelS); } }
  { const x = 120, y = 134; R.rect(x - 2, y - 3, x + 2, y + 2, AC.copa); for (const [dx, dy, col] of [[-3, -8, AC.flor], [0, -10, AC.flor], [3, -8, AC.flor], [-1, -6, hex('#f8d040')], [1, -7, hex('#ffffff')], [-4, -5, AC.hoja], [4, -5, AC.hoja], [0, -5, AC.hoja]]) { R.rect(x + dx, y + dy, x + dx + 1, y + dy + 1, col); } R.linea(x, y - 3, x - 2, y - 6, AC.hoja); R.linea(x, y - 3, x + 2, y - 6, AC.hoja); }
  { const x = 20, y = 138, fl = Math.sin(t * 9) * 0.6; R.rect(x - 3, y - 1, x + 3, y, AC.plata); R.rect(x - 1, y - 14, x + 1, y - 2, AC.vela); R.pset(x - 1, y - 14, AC.mantelL); R.halo(x, y - 17, 8, [hex('#f8e8b8'), hex('#fff4d8')], 0.6); R.rect(x, y - 19 + Math.round(fl), x, y - 15, AC.llama); R.pset(x, y - 16, hex('#fff8e0')); }
  return { suelo: 170, libre: [214, 300], puerta: A_COMC.puerta.slice(), mesa: [0, 128, 210], ventana: A_COMC.ventana.slice() };
}

const AO = pal({ papel: '#3e5a44', papelS: '#2e4634', papelL: '#7a8a4a', friso: '#5a3420', frisoS: '#3e2214', frisoL: '#8a5a32', frisoD: '#2a160c', suelo: '#4a2c1a', sueloS: '#3a2012', sueloL: '#7a4e2e', sueloD: '#24140a',
  corcho: '#c89a5a', corchoS: '#a87a42', corchoL: '#e0b878', marcoC: '#6a4a2a', papelH: '#f4ecd8', papelHS: '#d8ccb0', tinta: '#3a3a5a', hilo: '#d82a2a', chincheta: '#e8c040', mesa: '#5a3420', mesaS: '#3e2214', mesaL: '#8a5a32', archi: '#5a6a52', archiS: '#3e4a38', archiL: '#7a8a6e' });

// la oficina general: el corcho, los tres dibujos (rueda, losa, colibrí) y la ventana
const A_OFI = { corcho: [88, 84, 176, 132], dib: [[106, 101], [132, 99], [158, 104]], ventana: [18, 36, 62, 102] };

// un dibujo clavado en el corcho (tipo 0: la rueda; 1: la losa; 2: el colibrí), en una hoja de w × hh, apagado si o.apagado
function a_dibujo(R, cx, cy, tipo, s = 1, apagado = false) {
  const w = 8 * s, hh = 9 * s, T = apagado ? AO.papelHS : AO.tinta, P = apagado ? hex('#c8bea0') : AO.papelH;
  R.rect(cx - w, cy - hh, cx + w, cy + hh, P); R.rect(cx - w, cy + hh, cx + w, cy + hh, AO.papelHS); R.rect(cx + w, cy - hh, cx + w, cy + hh, AO.papelHS); R.pset(cx + w, cy + hh, AO.corchoS);
  if (tipo === 0) { R.anillo(cx + 0.5, cy + 0.5, 5.5 * s, T); R.anillo(cx + 0.5, cy + 0.5, 2.5 * s, T); for (let k = 0; k < 4; k++) R.linea(cx, cy, cx + Math.cos(k * 0.785 * 2) * 5 * s, cy + Math.sin(k * 0.785 * 2) * 5 * s, T); for (let k = 0; k < 8; k++) R.pset(cx + Math.round(Math.cos(k * 0.785) * 7 * s), cy + Math.round(Math.sin(k * 0.785) * 7 * s), hex('#d86a2a')); }
  else if (tipo === 1) { R.rect(cx - 5 * s, cy - 7 * s, cx + 5 * s, cy - 7 * s, T); R.rect(cx - 5 * s, cy + 7 * s, cx + 5 * s, cy + 7 * s, T); R.rect(cx - 5 * s, cy - 7 * s, cx - 5 * s, cy + 7 * s, T); R.rect(cx + 5 * s, cy - 7 * s, cx + 5 * s, cy + 7 * s, T);
    R.linea(cx, cy - 5 * s, cx + 2 * s, cy - 2 * s, T); R.linea(cx, cy - 5 * s, cx - 2 * s, cy - 2 * s, T); R.rect(cx - 2 * s, cy - 2 * s, cx - 2 * s, cy + 3 * s, T); R.rect(cx + 2 * s, cy - 2 * s, cx + 2 * s, cy + 3 * s, T); R.linea(cx - 2 * s, cy + 3 * s, cx + 2 * s, cy + 3 * s, T); for (let k = -1; k <= 1; k++) R.linea(cx + k * s, cy + 4 * s, cx + k * s * 1.5, cy + 6 * s, hex('#d86a2a')); }
  else { // el colibrí: pico largo, cabeza, cuerpo, alas macizas abiertas con sus plumas y la cola en abanico
    R.linea(cx, cy - 8 * s, cx, cy - 4 * s, T); a_disco(R, cx + 0.5, cy - 2.5 * s, 1.6 * s, () => T); a_disco(R, cx + 0.5, cy + 1 * s, 1.8 * s, () => T);
    for (const d of [-1, 1]) { R.poligono([[cx + 0.5, cy - 1 * s], [cx + 0.5 + d * 7 * s, cy - 5 * s], [cx + 0.5 + d * 7.5 * s, cy - 3 * s], [cx + 0.5 + d * 6 * s, cy - 1.5 * s], [cx + 0.5 + d * 6.5 * s, cy], [cx + 0.5, cy + 1.5 * s]], T); R.pset(cx + d * 6 * s, cy - 2 * s, P); }
    R.poligono([[cx - 0.5 * s, cy + 3 * s], [cx + 1.5 * s, cy + 3 * s], [cx + 3.5 * s, cy + 7 * s], [cx - 2.5 * s, cy + 7 * s]], T); R.pset(cx, cy + 6 * s, P); R.pset(cx + 1, cy + 6 * s, P); }
  R.disco(cx, cy - hh + 1, 1.2, AO.chincheta); R.pset(cx, cy - hh, hex('#fff4c0'));
}

// el hilo rojo entre las chinchetas, tendido hasta la fracción f
function a_hilo(R, pts, f) {
  let L = 0; const seg = []; for (let i = 0; i + 1 < pts.length; i++) { const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); seg.push(l); L += l; }
  let q = L * Math.max(0, Math.min(1, f)); for (let i = 0; i < seg.length && q > 0; i++) { const k = Math.min(1, q / seg[i]), [ax, ay] = pts[i], [bx, by] = pts[i + 1], x1 = ax + (bx - ax) * k, y1 = ay + (by - ay) * k + Math.sin(k * Math.PI) * 2;
    R.linea(ax, ay, (ax + x1) / 2, (ay + y1) / 2 + Math.sin(k * Math.PI) * 1.5, AO.hilo); R.linea((ax + x1) / 2, (ay + y1) / 2 + Math.sin(k * Math.PI) * 1.5, x1, y1, AO.hilo); q -= seg[i]; }
}

// el búfer de la oficina (tapada: la máquina enfundada, la lámpara apagada y los dibujos desvaídos)
function a_oficinaFijo(R, tapada) {
  const { rect, pset, poligono, linea, disco } = R;
  a_papel(R, 0, 0, 319, 119, AO.papel, AO.papelS, AO.papelL, 8, 11);
  for (let y = 0; y < 46; y++) for (let x = 266; x < 320; x++) if (a_b4(x, y) < 0.6) pset(x, y, a_mez(R.pget(x, y), AO.papel, 0.7));
  rect(0, 0, 319, 3, AO.frisoS); rect(0, 4, 319, 4, AO.frisoL);
  a_paneles(R, 0, 121, 319, 148, 12, AO.friso, AO.frisoS, AO.frisoL, AO.frisoD); rect(0, 119, 319, 120, AO.frisoL);
  // la ventana nevada de la izquierda (el paisaje va en cada fotograma), sus cortinas y el radiador de debajo
  { const [a, b, c, d] = A_OFI.ventana; a_cortina(R, a - 10, b - 5, a + 1, d + 8, hex('#7a3a2a'), hex('#4e2218'), hex('#a8583a'), 1); a_cortina(R, c - 1, b - 5, c + 10, d + 8, hex('#7a3a2a'), hex('#4e2218'), hex('#a8583a'), -1); rect(a - 11, b - 7, c + 11, b - 6, hex('#c8a040'));
    rect(a - 4, d + 4, c + 4, d + 6, AO.frisoL); rect(a - 4, d + 7, c + 4, d + 7, AO.frisoD);
    rect(22, 112, 58, 134, hex('#8a8a7a')); for (let x = 24; x < 58; x += 3) { rect(x, 113, x + 1, 133, hex('#a8a898')); rect(x + 2, 113, x + 2, 133, hex('#5a5a4e')); } rect(22, 112, 58, 112, hex('#c8c8b8')); rect(20, 134, 60, 135, hex('#4a4a40')); }
  a_planta(R, 50, 106, 16, 0, hex('#a8582a'));
  // el reloj de péndulo entre la ventana y el corcho (el péndulo va en cada fotograma)
  rect(70, 30, 84, 76, AO.frisoD); rect(71, 31, 83, 75, AO.friso); rect(73, 48, 81, 72, hex('#2a1a10')); rect(73, 48, 73, 72, AO.frisoL); poligono([[69, 30], [77, 24], [85, 30]], AO.friso);
  // el corcho: marco, textura de corcho, notas, una foto de pirámide y un recorte de mapa con puntos
  { const [a, b, c, d] = A_OFI.corcho; rect(a - 3, b - 3, c + 3, d + 3, AO.marcoC); rect(a - 3, b - 3, c + 3, b - 3, AO.frisoL); rect(a - 1, b - 1, c + 1, d + 1, AO.frisoS);
    for (let y = b; y <= d; y++) for (let x = a; x <= c; x++) { const g = h(x, y, 830); pset(x, y, g < 0.18 ? AO.corchoS : g > 0.88 ? AO.corchoL : AO.corcho); }
    rect(a + 4, b + 3, a + 14, b + 9, hex('#f8f0a0')); for (let k = 0; k < 2; k++) rect(a + 6, b + 5 + k * 2, a + 12 - k * 3, b + 5 + k * 2, hex('#8a8a6a'));
    rect(c - 22, d - 14, c - 4, d - 3, hex('#e8dcc0')); for (let i = 0; i < 6; i++) pset(c - 20 + Math.round(h(i, 1, 831) * 14), d - 12 + Math.round(h(i, 2, 831) * 7), hex('#c83a3a')); linea(c - 21, d - 9, c - 5, d - 6, hex('#6a8ac8'));
    rect(a + 3, d - 15, a + 17, d - 4, hex('#f4ecd8')); poligono([[a + 5, d - 6], [a + 10, d - 13], [a + 15, d - 6]], hex('#d8b878')); poligono([[a + 10, d - 13], [a + 15, d - 6], [a + 11, d - 6]], hex('#a8884a')); rect(a + 4, d - 5, a + 16, d - 5, hex('#c8a870'));
    rect(c - 18, b + 3, c - 6, b + 12, hex('#d8e4f0')); for (let k = 0; k < 3; k++) rect(c - 16, b + 5 + k * 2, c - 8 - (k & 1) * 3, b + 5 + k * 2, hex('#7a8aa8'));
    for (const [i, [x, y]] of A_OFI.dib.entries()) a_dibujo(R, x, y, i, 1, tapada); }
  // el archivador de las cuentas: tres cajones (el de arriba entreabierto, con carpetas) y el globo encima
  rect(180, 98, 200, 148, AO.archiS); rect(181, 99, 199, 147, AO.archi); rect(181, 99, 199, 99, AO.archiL);
  for (const y of [100, 116, 132]) { rect(182, y + 1, 198, y + 14, AO.archiS); rect(183, y + 2, 197, y + 13, AO.archi); rect(187, y + 6, 193, y + 7, hex('#c8c8b8')); rect(188, y + 3, 192, y + 4, hex('#e8e4d4')); }
  if (!tapada) { rect(179, 99, 201, 104, AO.archi); rect(179, 99, 201, 99, AO.archiL); for (let k = 0; k < 6; k++) rect(181 + k * 3, 96 - (k & 1), 183 + k * 3, 99, [hex('#e8d8a0'), hex('#c8a060'), hex('#e8e0c8')][k % 3]); }
  disco(190, 84, 8, hex('#2a5a9a')); for (let y = 76; y < 93; y++) for (let x = 182; x < 199; x++) if (Math.hypot(x - 190, y - 84) < 7.5 && h(x >> 1, y >> 1, 832) < 0.42) pset(x, y, hex('#6a9a4a')); pset(187, 80, hex('#a8d0ff')); R.anillo(190.5, 84.5, 9.5, hex('#c8a040')); rect(189, 94, 191, 96, hex('#c8a040')); rect(186, 97, 194, 97, hex('#8a6a28'));
  // la estantería sobre la mesa, con libros y un cuadro de montañas
  rect(204, 60, 272, 62, AO.frisoL); rect(204, 63, 272, 63, AO.frisoD); a_libros(R, 206, 270, 59, 16, 12); rect(204, 90, 272, 92, AO.frisoL); a_libros(R, 206, 240, 89, 14, 15);
  rect(246, 70, 268, 88, hex('#c8a040')); rect(248, 72, 266, 86, hex('#7a9ab8')); poligono([[248, 86], [254, 76], [258, 80], [262, 74], [266, 86]], hex('#e8eef8')); rect(248, 83, 266, 86, hex('#3a5a3a'));
  // la mesa del gerente: tablero, cajoneras, el sillón de cuero detrás; encima, cuadernos, libro abierto, cenicero
  rect(250, 96, 270, 118, hex('#4a2018')); rect(252, 98, 268, 116, hex('#6a2a20')); for (let y = 100; y < 116; y += 4) for (let x = 254; x < 268; x += 4) pset(x, y, hex('#c8a040'));
  rect(204, 116, 302, 121, AO.mesa); rect(204, 116, 302, 116, AO.mesaL); rect(204, 121, 302, 121, AO.mesaS);
  for (const [a, b] of [[206, 232], [272, 298]]) { rect(a, 122, b, 150, AO.mesaS); rect(a + 1, 123, b - 1, 149, AO.mesa); for (const y of [124, 133, 142]) { rect(a + 2, y, b - 2, y + 7, AO.mesaS); rect(a + 3, y + 1, b - 3, y + 6, AO.mesa); rect((a + b) / 2 - 2, y + 3, (a + b) / 2 + 2, y + 3, hex('#c8a040')); } }
  rect(233, 122, 271, 126, AO.mesaS); rect(233, 127, 271, 150, hex('#1e120a'));
  if (!tapada) { for (let i = 0; i < 5; i++) rect(208 + (i & 1), 115 - i * 2, 224 + (i & 1), 116 - i * 2, [hex('#c83a3a'), hex('#e8e0c8'), hex('#3a5a8a'), hex('#e8d8a0'), hex('#3a6a3a')][i]);
    rect(256, 113, 274, 115, AO.papelH); rect(265, 113, 265, 115, AO.papelHS); R.anillo(260.5, 114, 2, AO.tinta); R.linea(268, 115, 272, 113, AO.tinta); rect(286, 114, 292, 115, hex('#5a5a62')); pset(289, 113, hex('#e8e4dc')); }
  // el suelo de tablas oscuras, la alfombra y la luz fría de la ventana en el suelo
  a_tarima(R, 0, 149, 319, 179, AO.suelo, AO.sueloS, AO.sueloL, AO.sueloD, 13, [264, -0.2, 10]);
  rect(0, 148, 319, 148, AO.frisoD);
  a_alfombra(R, 30, 154, 192, 176, hex('#7a2a2a'), hex('#2a2a4a'), hex('#c8a048'), hex('#5a1a1e'));
  for (let y = 150; y < 180; y++) for (let x = 0; x < 140; x++) { const u = (y - 150) / 30, xa = 16 + u * 40, xb = 62 + u * 60; if (x > xa && x < xb && a_b4(x, y) < 0.35) pset(x, y, a_mez(R.pget(x, y), hex('#8aa8e0'), 0.35)); }
  // la penumbra: las esquinas de arriba y la pared de la izquierda, más oscuras; la luz de la lámpara cálida a la derecha
  for (let y = 0; y < 150; y++) for (let x = 0; x < 320; x++) { const g = Math.hypot(x - 286, (y - 108) * 1.2) / 90; if (!tapada && g < 1 && (1 - g) * 0.8 > a_b4(x, y)) pset(x, y, a_mez(R.pget(x, y), hex('#f8d890'), 0.22)); else if (g > 1.6 && a_b4(x, y) < Math.min(0.5, (g - 1.6) * 0.6)) pset(x, y, a_mez(R.pget(x, y), 0xff000000, 0.3)); }
}

// la oficina en cada fotograma: la nieve de la ventana, el péndulo, la máquina, la lámpara, el humo, el hilo y el polvo
function a_oficina(R, t, o) {
  const tapada = !!o.tapada;
  a_fijo(R, 'oficina_g' + (tapada ? '_t' : ''), () => a_oficinaFijo(R, tapada));
  const [a, b, c, d] = A_OFI.ventana; a_paisaje(R, t, A_OFI.ventana, 'noche', true, 7); a_marcoVentana(R, a, b, c, d, 2, 3, hex('#e8e0cc'), hex('#a8a08c'), hex('#ffffff'));
  // el péndulo del reloj y la esfera
  { const an = Math.sin(t * 3.1) * 0.35, px = 77 + Math.sin(an) * 18, py = 50 + Math.cos(an) * 18; R.linea(77, 50, px, py, hex('#c8a040')); R.disco(px, py, 2.4, hex('#e8c060')); R.pset(px - 1, py - 1, hex('#fff4c0')); a_reloj(R, 77, 39, 5, t, hex('#c8a040')); }
  // la máquina de escribir (o tapada), la lámpara verde y el humo del cigarrillo en el cenicero
  a_maquinaPeq(R, 244, 116, o.tecleo ? (t * 0.25) % 1 : 0.35, tapada);
  a_lamparaVerde(R, 292, 116, !tapada);
  if (!tapada) for (let i = 0; i < 7; i++) { const u = (t * 0.3 + i / 7) % 1; R.pset(Math.round(289 + Math.sin(t * 1.7 + u * 6) * u * 3), Math.round(112 - u * 22), u < 0.5 ? hex('#c8c8d0') : hex('#8a8a98')); }
  // el hilo rojo entre los dibujos (o.hilo 0–1): de la rueda a la losa, al colibrí y a la foto de la pirámide
  const pins = A_OFI.dib.map(([x, y]) => [x, y - 8]).concat([[98, 118]]);
  if ((o.hilo ?? 0) > 0) a_hilo(R, pins, o.hilo);
  // vacía: motas de polvo en la luz de la ventana
  if (tapada) for (let i = 0; i < 14; i++) { const x = Math.round(20 + h(i, 1, 833) * 80 + Math.sin(t * 0.4 + i) * 4), y = Math.round(110 + h(i, 2, 833) * 60 - (t * 2 + i * 7) % 20); R.pset(x, y, hex('#c8d4f0')); }
  return { suelo: 158, libre: [16, 200], corcho: A_OFI.corcho.slice(), dibujos: { rueda: A_OFI.dib[0].slice(), losa: A_OFI.dib[1].slice(), colibri: A_OFI.dib[2].slice() }, chinchetas: pins, mesa: [204, 116, 302], maquina: [244, 108], ventana: A_OFI.ventana.slice() };
}

// la oficina de cerca: el escritorio a la altura de los ojos con la máquina de escribir grande
function a_maquinaGrande(R, cx, base, t, o) {
  const { rect, pset, poligono, linea, disco } = R, B = hex('#2e4a46'), BL = hex('#4e746c'), BS = hex('#1a2e2c'), K = hex('#e8e4d4'), KS = hex('#8a8a7a'), N = hex('#121a1a'), CR = hex('#c8ccd4'), CRL = hex('#ffffff');
  if (o.tapada) { poligono([[cx - 44, base], [cx - 42, base - 30], [cx - 34, base - 44], [cx + 34, base - 44], [cx + 42, base - 30], [cx + 44, base]], (x, y) => ((x - cx + 50) % 9 < 1 ? hex('#5a5a62') : y < base - 36 ? hex('#8a8a94') : hex('#6e6e78'))); rect(cx - 44, base - 2, cx + 44, base, hex('#4a4a52')); return; }
  a_sombra(R, cx, base + 1, 46, 3, 0.35);
  // el cuerpo de chapa y el teclado en cuatro filas de teclas redondas, con la barra espaciadora
  poligono([[cx - 40, base], [cx - 36, base - 30], [cx + 36, base - 30], [cx + 40, base]], (x, y) => (y < base - 28 ? BL : x > cx + 30 ? BS : B));
  rect(cx - 40, base - 1, cx + 40, base, N);
  for (let f = 0; f < 4; f++) { const y = base - 24 + f * 5, n = 11 - (f === 3 ? 1 : 0); for (let i = 0; i < n; i++) { const x = Math.round(cx - 28 + i * 5.4 + f * 1.4); disco(x, y, 1.8, N); disco(x, y - 0.5, 1.4, K); pset(x - 1, y - 1, CRL); } }
  rect(cx - 16, base - 4, cx + 16, base - 3, K); rect(cx - 16, base - 3, cx + 16, base - 3, KS);
  // la cesta de las varillas (un arco oscuro) y la guía de la hoja
  poligono([[cx - 22, base - 30], [cx - 18, base - 36], [cx + 18, base - 36], [cx + 22, base - 30]], N); for (let i = -16; i <= 16; i += 2) linea(cx + i, base - 31, cx + i * 0.6, base - 35, KS);
  // el carro: se desplaza con o.carro (0 al empezar la línea, 1 al final); más allá de 1 sale disparado (el gag)
  let car = o.carro ?? (o.tecleo === false ? 0.3 : (t * 0.18) % 1), vuela = Math.max(0, car - 1); car = Math.min(1, car);
  const dx = Math.round((0.5 - car) * 44) - Math.round(vuela * 260), dy = -Math.round(Math.sin(Math.min(1, vuela * 1.4) * Math.PI) * 30), giro = vuela * 2;
  const yc = base - 44 + dy, X0 = cx - 54 + dx, X1 = cx + 54 + dx;
  // la hoja, con las líneas escritas (trazos, sin letras): tantas como lleve el texto
  { const hx0 = cx - 24 + dx, hx1 = cx + 24 + dx, hy0 = yc - 38 - Math.round(giro * 6), hy1 = yc + 2; rect(hx0, hy0, hx1, hy1, hex('#f8f6ee')); rect(hx1, hy0, hx1, hy1, hex('#d8d4c8')); rect(hx0, hy0, hx1, hy0, hex('#ffffff'));
    const n = o.lineas ?? 7; for (let j = 0; j < n; j++) { const y = hy1 - 6 - (n - 1 - j) * 4; if (y < hy0 + 3) continue; let x = hx0 + 5; for (let w = 0; w < 6 && x < hx1 - 5; w++) { const L = 2 + Math.floor(h(j, w, 840) * 6); rect(x, y, Math.min(hx1 - 5, x + L), y, hex('#3a3a4a')); x += L + 2; } } }
  rect(X0, yc, X1, yc + 7, BS); rect(X0 + 1, yc + 1, X1 - 1, yc + 6, B); rect(X0, yc, X1, yc, BL);
  rect(X0 + 6, yc - 3, X1 - 6, yc + 2, N); rect(X0 + 6, yc - 3, X1 - 6, yc - 3, hex('#3a3a3a'));
  for (const x of [X0 + 2, X1 - 4]) { rect(x, yc - 4, x + 2, yc + 3, CR); pset(x, yc - 4, CRL); }
  linea(X0 + 3, yc, X0 - 9, yc - 10, CR); linea(X0 + 3, yc + 1, X0 - 9, yc - 9, KS); rect(X0 - 12, yc - 12, X0 - 8, yc - 10, CR);
  rect(cx - 4 + dx, yc + 7, cx + 4 + dx, yc + 8, CR); rect(cx - 40, base - 36, cx + 40, base - 31, BS); rect(cx - 40, base - 36, cx + 40, base - 36, BL);
  // la campanilla del final de línea: un destello cuando el carro llega a la punta
  if ((o.campanilla ?? 0) > 0 || (car > 0.94 && !o.carro && !vuela)) { const u = o.campanilla ?? 1; for (let k = 0; k < 5; k++) { const an = -2.4 + k * 0.4, r = 6 + u * 4; linea(cx + 46 + Math.cos(an) * 4, base - 40 + Math.sin(an) * 4, cx + 46 + Math.cos(an) * r, base - 40 + Math.sin(an) * r, hex('#fff0a0')); } disco(cx + 46, base - 40, 2, hex('#e8c040')); }
}

// la oficina de cerca: el corcho y la ventana
const A_OFIC = { corcho: [14, 26, 112, 98], ventana: [204, 40, 258, 102] };

// el búfer del escritorio de cerca: la pared con el corcho, la ventana, el tablero en perspectiva, cuadernos y libro
function a_oficinaCercaFijo(R, tapada) {
  const { rect, pset, poligono, linea } = R;
  a_papel(R, 0, 0, 319, 112, AO.papel, AO.papelS, AO.papelL, 10, 21);
  for (let y = 0; y < 48; y++) for (let x = 264; x < 320; x++) if (a_b4(x, y) < 0.6) pset(x, y, a_mez(R.pget(x, y), AO.papel, 0.7));
  rect(0, 0, 319, 2, AO.frisoS);
  { const [a, b, c, d] = A_OFIC.corcho; rect(a - 3, b - 3, c + 3, d + 3, AO.marcoC); rect(a - 3, b - 3, c + 3, b - 3, AO.frisoL);
    for (let y = b; y <= d; y++) for (let x = a; x <= c; x++) { const g = h(x, y, 850); pset(x, y, g < 0.18 ? AO.corchoS : g > 0.88 ? AO.corchoL : AO.corcho); }
    rect(a + 4, b + 50, a + 24, b + 68, hex('#f4ecd8')); poligono([[a + 7, b + 66], [a + 14, b + 54], [a + 21, b + 66]], hex('#d8b878')); poligono([[a + 14, b + 54], [a + 21, b + 66], [a + 16, b + 66]], hex('#a8884a'));
    rect(c - 26, b + 50, c - 4, b + 68, hex('#e8dcc0')); for (let i = 0; i < 9; i++) pset(c - 24 + Math.round(h(i, 1, 851) * 18), b + 52 + Math.round(h(i, 2, 851) * 13), hex('#c83a3a')); linea(c - 25, b + 60, c - 5, b + 56, hex('#6a8ac8'));
    for (const [i, [x, y]] of [[30, 46], [62, 44], [94, 48]].entries()) a_dibujo(R, x, y, i, 1.6, tapada); }
  // la ventana de la derecha (el paisaje en cada fotograma), su marco de madera y la cortina
  { const [a, b, c, d] = A_OFIC.ventana; a_cortina(R, c - 1, b - 6, c + 12, d + 10, hex('#7a3a2a'), hex('#4e2218'), hex('#a8583a'), -1); rect(a - 5, d + 4, c + 5, d + 6, AO.frisoL); }
  a_paneles(R, 262, 114, 319, 150, 2, AO.friso, AO.frisoS, AO.frisoL, AO.frisoD);
  a_tarima(R, 262, 150, 319, 179, AO.suelo, AO.sueloS, AO.sueloL, AO.sueloD, 23);
  // el tablero del escritorio en perspectiva (el canto de atrás en y 112, el de delante en 166) con sus vetas
  poligono([[0, 112], [262, 112], [262, 166], [0, 166]], (x, y) => { const v = Math.sin((x * 0.04 + y * 0.6) + Math.sin(x * 0.02) * 2); return y < 114 ? AO.frisoD : v > 0.92 ? AO.mesaL : v < -0.85 ? AO.mesaS : (h(x >> 2, y, 852) < 0.06 ? AO.mesaS : AO.mesa); });
  rect(0, 166, 262, 168, AO.mesaL); rect(0, 169, 262, 179, AO.mesaS); for (const x of [30, 130, 230]) { rect(x - 14, 171, x + 14, 177, AO.frisoD); rect(x - 3, 174, x + 3, 174, hex('#c8a040')); } rect(262, 112, 264, 179, AO.frisoD);
  for (let y = 116; y < 166; y++) for (let x = 0; x < 262; x++) { const g = Math.hypot(x - 238, (y - 112) * 1.4) / 120; if (!tapada && g < 1 && (1 - g) * 0.5 > a_b4(x, y)) pset(x, y, a_mez(R.pget(x, y), hex('#f8d890'), 0.2)); }
  if (!tapada) {
    // la pila de cuadernos con el de arriba abierto (dibujos de una nave y de gente que se arrodilla, sin letras)
    for (let i = 0; i < 4; i++) rect(14 + i, 146 - i * 3, 70 + i, 148 - i * 3, [hex('#3a5a8a'), hex('#8a2a2a'), hex('#3a6a3a'), hex('#c8a040')][i]);
    poligono([[12, 136], [72, 136], [76, 116], [16, 116]], AO.papelH); rect(43, 116, 44, 136, AO.papelHS); for (let j = 0; j < 4; j++) { rect(20 + j, 120 + j * 4, 38 + j, 120 + j * 4, hex('#9a9aa8')); }
    poligono([[52, 128], [60, 120], [68, 128]], AO.tinta); rect(55, 129, 65, 129, AO.tinta); for (const x of [56, 60, 64]) rect(x, 130, x, 132, AO.tinta); pset(52, 133, AO.tinta); pset(68, 133, AO.tinta);
    linea(74, 140, 96, 132, hex('#e8c040')); linea(74, 141, 96, 133, hex('#a88028')); pset(97, 132, hex('#2a2a2a'));
    // el libro abierto con el dibujo de la pirámide y el cohete, la taza de café y el cenicero
    poligono([[196, 158], [252, 158], [246, 134], [204, 134]], AO.papelH); rect(224, 134, 225, 158, AO.papelHS); poligono([[208, 152], [214, 140], [220, 152]], hex('#c8a060')); rect(227, 146, 241, 147, AO.tinta); rect(230, 144, 238, 145, AO.tinta); rect(232, 142, 236, 143, AO.tinta); for (const x of [229, 234, 239]) { pset(x, 150, AO.tinta); pset(x, 152, AO.tinta); }
    R.disco(30, 160, 7, hex('#8a8a92')); R.disco(30, 159, 5, hex('#5a5a62')); rect(24, 158, 36, 159, hex('#a8a8b0'));
  }
}

// el escritorio de cerca en cada fotograma: la nieve, el hilo, la máquina grande, la lámpara y el cenicero que humea
function a_oficinaCerca(R, t, o) {
  const tapada = !!o.tapada;
  a_fijo(R, 'oficina_c' + (tapada ? '_t' : ''), () => a_oficinaCercaFijo(R, tapada));
  const [a, b, c, d] = A_OFIC.ventana; a_paisaje(R, t, A_OFIC.ventana, 'noche', true, 11); a_marcoVentana(R, a, b, c, d, 2, 2, hex('#e8e0cc'), hex('#a8a08c'), hex('#ffffff'));
  if ((o.hilo ?? 0) > 0) a_hilo(R, [[30, 31], [62, 29], [94, 33], [16 + 14, 76]], o.hilo);
  a_maquinaGrande(R, 132, 160, t, o);
  a_lamparaVerde(R, 238, 134, !tapada, 2);
  if (!tapada) { for (let i = 0; i < 8; i++) { const u = (t * 0.3 + i / 8) % 1; R.pset(Math.round(34 + Math.sin(t * 1.5 + u * 7) * u * 4), Math.round(156 - u * 30), u < 0.5 ? hex('#c8c8d0') : hex('#8a8a98')); } R.rect(30, 156, 37, 156, hex('#e8e4dc')); R.pset(37, 156, hex('#e86a2a')); }
  return { suelo: 176, libre: [268, 312], maquina: [132, 116], teclado: [100, 136, 164, 156], corcho: A_OFIC.corcho.slice(), ventana: A_OFIC.ventana.slice(), mesa: [0, 112, 262, 166] };
}

const AV = pal({ pared: '#c8a878', paredS: '#a8885a', paredL: '#e0c494', friso: '#5a3420', frisoS: '#3e2214', frisoL: '#8a5a32', frisoD: '#24140a', marA: '#e8dcc4', marB: '#7a3a2a', marJ: '#5a4a3a', alf: '#8a2a2a', alfL: '#d8a848', laton: '#c8a040', latonS: '#8a6a28', latonL: '#fff0b0', marmol: '#e8e0d0', marmolS: '#b8ac98', vidrio: '#2a3456' });

// la escalera: diez peldaños que bajan desde el rellano (izquierda, arriba) hasta el suelo; y(x) del pie de quien baja
const A_ESC = { x0: 34, y0: 88, x1: 124, y1: 160, n: 10 };

// la línea de los pies en la escalera del vestíbulo (y del peldaño bajo x)
const a_escY = (x) => { const { x0, y0, x1, y1, n } = A_ESC, i = Math.max(0, Math.min(n, Math.floor((x - x0) / ((x1 - x0) / n)))); return x <= x0 ? y0 : x >= x1 ? y1 : Math.round(y0 + (i + 1) * (y1 - y0) / (n + 1)); };

// el búfer del vestíbulo: pared con pilastras, cuadro, apliques, casillero, mostrador, escalera, reloj de pie, puerta
// giratoria, maletas, el damero y la alfombra
function a_vestFijo(R) {
  const { rect, pset, poligono, linea, disco } = R;
  // la pared: yeso cálido con pilastras, el friso de madera y el techo de vigas
  for (let y = 0; y < 124; y++) for (let x = 0; x < 320; x++) { const g = h(x >> 1, y >> 1, 860); pset(x, y, g < 0.05 ? AV.paredS : g > 0.97 ? AV.paredL : (((x >> 4) + (y >> 3)) % 2 === 0 && a_b4(x, y) < 0.12 ? AV.paredS : AV.pared)); }
  rect(0, 0, 319, 5, AV.frisoS); for (let x = 4; x < 320; x += 30) rect(x, 0, x + 6, 5, AV.friso); rect(0, 6, 319, 7, AV.frisoL);
  for (const x of [142, 280]) { rect(x, 8, x + 7, 96, AV.paredL); rect(x + 6, 8, x + 7, 96, AV.paredS); rect(x - 1, 8, x + 8, 10, AV.paredS); }
  a_paneles(R, 0, 96, 319, 124, 12, AV.friso, AV.frisoS, AV.frisoL, AV.frisoD); rect(0, 95, 319, 95, AV.frisoL);
  // la ventana del rellano (el paisaje nocturno en cada fotograma) y un cuadro grande de un glaciar
  { const a = 82, b = 26, c = 134, d = 60; rect(a - 3, b - 3, c + 3, d + 3, AV.laton); rect(a - 2, b - 2, c + 2, d + 2, AV.latonS); rect(a - 3, b - 3, c + 3, b - 3, AV.latonL); a_grad(R, a, b, c, d, [hex('#6a8ab8'), hex('#9ab8d8'), hex('#c8d8e8')]);
    poligono([[a, d], [a + 14, b + 10], [a + 22, b + 18], [a + 32, b + 6], [c, d]], hex('#eef2f8')); poligono([[a + 14, b + 10], [a + 22, b + 18], [a + 18, d], [a, d]], hex('#b8c8e0')); poligono([[a + 32, b + 6], [c, d], [a + 36, d]], hex('#c8d4e8'));
    for (let x = a; x <= c; x++) { const y = d - 6 + Math.round(Math.sin(x * 0.3) * 1.5); rect(x, y, x, d, h(x, 1, 863) < 0.5 ? hex('#2a5a3a') : hex('#3a6a4a')); } rect(a, d - 2, c, d, hex('#4a6a8a')); }
  for (const x of [74, 142, 170]) { rect(x - 1, 46, x + 1, 52, AV.laton); poligono([[x - 4, 46], [x + 4, 46], [x + 2, 40], [x - 2, 40]], hex('#f8e8c0')); rect(x - 4, 46, x + 4, 46, hex('#e8c880')); R.halo(x, 42, 10, [hex('#e0c490'), hex('#f0dcb0')], 0.5); }
  // el casillero de llaves detrás del mostrador: celdas de madera, llaves con su borla, alguna carta (rectángulos blancos)
  rect(194, 46, 266, 98, AV.frisoD); for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { const x = 196 + i * 12, y = 48 + j * 12; rect(x, y, x + 10, y + 10, AV.frisoS); rect(x, y, x + 10, y, AV.friso); rect(x + 10, y, x + 10, y + 10, AV.frisoL);
    const v = h(i, j, 861); if (v < 0.6) { rect(x + 5, y + 2, x + 5, y + 5, AV.laton); R.disco(x + 5, y + 6, 1.2, AV.laton); pset(x + 5, y + 8, [hex('#c83a3a'), hex('#3a6ac8'), hex('#3a8a5a')][(i + j) % 3]); pset(x + 5, y + 9, [hex('#c83a3a'), hex('#3a6ac8'), hex('#3a8a5a')][(i + j) % 3]); } else if (v < 0.8) rect(x + 2, y + 4, x + 8, y + 8, hex('#f4ecd8')); }
  rect(192, 44, 268, 45, AV.frisoL); rect(192, 99, 268, 100, AV.frisoL);
  // el mostrador de recepción: tablero de mármol, cara de paneles con filo de latón, zócalo
  rect(184, 126, 276, 131, AV.marmol); for (let x = 186; x < 276; x++) if (h(x, 1, 862) < 0.15) pset(x, 127 + Math.round(h(x, 2, 862) * 3), AV.marmolS); rect(184, 126, 276, 126, 0xffffffff); rect(184, 131, 276, 131, AV.marmolS);
  a_paneles(R, 186, 132, 274, 156, 4, AV.friso, AV.frisoS, AV.frisoL, AV.frisoD); rect(186, 132, 274, 132, AV.laton); rect(184, 156, 276, 158, AV.frisoD);
  // encima: el libro de registro abierto, el teléfono negro de los sesenta y la lámpara de latón con pantalla
  rect(222, 123, 244, 125, AV.marmol); poligono([[222, 125], [244, 125], [242, 121], [224, 121]], hex('#f4ecd8')); rect(233, 121, 233, 125, hex('#c8bca0')); for (let j = 0; j < 2; j++) { rect(225, 122 + j * 2, 231, 122 + j * 2, hex('#8a8a9a')); rect(235, 122 + j * 2, 241, 122 + j * 2, hex('#8a8a9a')); }
  rect(250, 120, 260, 125, hex('#1a1a1e')); rect(249, 118, 261, 119, hex('#2a2a30')); R.disco(255, 122, 2, hex('#e8e4dc')); pset(251, 118, hex('#5a5a6a'));
  rect(268, 110, 269, 125, AV.laton); poligono([[262, 110], [275, 110], [272, 102], [265, 102]], hex('#f0dca8')); rect(266, 125, 271, 125, AV.latonS); R.halo(268, 108, 10, [hex('#e0c088'), hex('#f0d8a8')], 0.5);
  // la escalera: el cuerpo bajo los peldaños (paneles), los peldaños con su alfombra roja y las varillas de latón,
  // el pasamanos de la pared y el poste de arranque con su bola
  const { x0, y0, x1, y1, n } = A_ESC, paso = (x1 - x0) / n;
  poligono([[0, y0], [x0, y0], [x1, y1], [0, y1]], AV.frisoS); a_paneles(R, 0, y0 + 6, 30, y1, 1, AV.friso, AV.frisoS, AV.frisoL, AV.frisoD);
  rect(0, y0 - 2, x0, y0, AV.frisoL); rect(0, y0 + 1, x0, y0 + 5, AV.friso);
  for (let i = 0; i <= n; i++) { const xa = Math.round(x0 + i * paso), ty = a_escY(xa + 1), xb = Math.round(x0 + (i + 1) * paso); if (i === n) break;
    rect(xa, ty, xb + 1, ty + 1, AV.frisoL); rect(xa, ty + 2, xb + 1, a_escY(xb + 1), AV.friso); rect(xa, ty + 2, xb + 1, ty + 2, AV.frisoD);
    rect(xa + 2, ty, xb - 1, a_escY(xb + 1), AV.alf); rect(xa + 2, ty, xb - 1, ty, a_mez(AV.alf, 0xffffffff, 0.2)); rect(xa + 2, ty + 2, xb - 1, ty + 2, AV.laton); pset(xa + 2, ty + 2, AV.latonL); }
  for (let x = 0; x < x1 - 4; x++) { const y = (x < x0 ? y0 : a_escY(x)) - 18; pset(x, y, AV.frisoL); pset(x, y + 1, AV.friso); if (x % 14 === 0) { rect(x, y + 2, x, y + 3, AV.laton); } }
  // bajo la escalera: el reloj de pie (el péndulo va en cada fotograma)
  rect(4, 118, 20, 160, AV.frisoD); rect(5, 119, 19, 159, AV.friso); poligono([[3, 118], [12, 112], [21, 118]], AV.friso); rect(8, 136, 16, 156, hex('#1e120a')); rect(8, 136, 8, 156, AV.frisoL);
  // la ventana del rellano (el paisaje va en cada fotograma): marco, cortinas
  a_cortina(R, 36, 18, 47, 74, AV.alf, hex('#5a1a1e'), hex('#b84a4a'), 1); a_cortina(R, 69, 18, 80, 74, AV.alf, hex('#5a1a1e'), hex('#b84a4a'), -1); rect(34, 16, 82, 17, AV.laton); rect(40, 70, 76, 72, AV.frisoL);
  // la puerta giratoria de la derecha: el tambor de latón y cristal (las hojas giran en cada fotograma), su marquesina
  rect(282, 62, 319, 66, AV.latonS); rect(282, 62, 319, 62, AV.latonL); rect(282, 67, 319, 158, AV.frisoD); rect(284, 70, 319, 156, AV.vidrio);
  rect(282, 66, 284, 158, AV.laton); rect(316, 66, 318, 158, AV.laton); rect(284, 156, 319, 158, AV.latonS);
  // las maletas apiladas y el carrito de latón bajo la escalera, a la izquierda
  for (const [x, y, w, hh, c] of [[34, 150, 26, 10, hex('#7a4a2a')], [38, 140, 20, 10, hex('#3a5a7a')], [42, 133, 13, 7, hex('#c8a060')]]) { rect(x, y, x + w, y + hh, c); rect(x, y, x + w, y, a_mez(c, 0xffffffff, 0.3)); rect(x + w, y, x + w, y + hh, a_mez(c, 0xff000000, 0.3)); rect(x + w / 2 - 2, y - 2, x + w / 2 + 2, y - 1, hex('#2a1a10')); rect(x + 2, y + 2, x + 3, y + hh - 1, hex('#c8a040')); }
  // el suelo de mármol en damero con el reflejo de la araña y la alfombra larga de la puerta al mostrador
  a_damero(R, 0, 124, 319, 179, AV.marA, AV.marB, AV.marJ, 200, 1, [212, 10]); rect(0, 123, 319, 123, AV.frisoD);
  poligono([[120, 176], [300, 176], [290, 162], [134, 162]], AV.alf); poligono([[124, 175], [296, 175], [288, 164], [136, 164]], (x, y) => (y === 164 || y === 175 ? AV.alfL : ((x + y) % 9 === 0 ? AV.alfL : AV.alf))); rect(120, 176, 300, 176, hex('#5a1a1e'));
  for (let x = 120; x < 300; x += 2) pset(x, 177, AV.alfL);
  a_planta(R, 162, 126, 26, 0, hex('#3a5a7a'));
}

// el vestíbulo en cada fotograma: la ventana del rellano, los péndulos y relojes, la puerta giratoria, la araña, el gato
// y la campanilla
function a_vestibulo(R, t, o) {
  a_fijo(R, 'vest_g', () => a_vestFijo(R));
  a_paisaje(R, t, [44, 24, 72, 66], 'noche', true, 23); a_marcoVentana(R, 44, 24, 72, 66, 2, 3, AV.friso, AV.frisoS, AV.frisoL);
  R.halo(300, 56, 10, [hex('#c8a060'), hex('#e8c880')], 0.6); R.disco(300, 57, 2.4, hex('#fff0c0')); R.rect(298, 53, 302, 54, AV.laton);
  // el péndulo del reloj de pie y su esfera
  { const an = Math.sin(t * 2.6) * 0.3, px = 12 + Math.sin(an) * 14, py = 138 + Math.cos(an) * 14; R.linea(12, 138, px, py, AV.laton); R.disco(px, py, 2, AV.laton); a_reloj(R, 12, 126, 4.5, t, AV.laton); }
  // el reloj sobre el casillero
  a_reloj(R, 230, 34, 7, t * 1.3, AV.laton);
  // la puerta giratoria: el exterior nevado por el cristal y las cuatro hojas que giran
  a_paisaje(R, t, [285, 71, 315, 155], 'noche', true, 13);
  for (let k = 0; k < 4; k++) { const an = t * 0.7 + k * Math.PI / 2, x = Math.round(300 + Math.cos(an) * 15), delante = Math.sin(an) > 0; R.rect(x, 70, x, 155, delante ? AV.laton : AV.latonS); if (delante) { R.rect(x + (Math.cos(an) > 0 ? -1 : 1), 72, x + (Math.cos(an) > 0 ? -1 : 1), 153, hex('#5a7aa8')); R.rect(Math.min(x, 300), 120, Math.max(x, 300), 121, AV.latonS); } }
  R.rect(299, 70, 300, 155, AV.latonS);
  a_arana(R, 214, 14, t, 1.2);
  // el gato del hotel dormido sobre las maletas: la cola que se mueve y la respiración
  { const x = 50, y = 132, r = Math.sin(t * 2) > 0 ? 1 : 0; R.rect(x - 6, y - 4 - r, x + 4, y, hex('#e8a050')); R.rect(x - 6, y - 4 - r, x + 4, y - 4 - r, hex('#f8c070')); R.disco(x + 5, y - 3, 3, hex('#e8a050')); R.pset(x + 4, y - 6, hex('#e8a050')); R.pset(x + 7, y - 6, hex('#e8a050')); R.pset(x + 6, y - 3, hex('#3a2a1a')); for (let i = 0; i < 3; i++) R.pset(x - 4 + i * 3, y - 3 - r, hex('#c87a30'));
    for (let i = 0; i < 6; i++) R.pset(x - 7 - i, y - Math.round(Math.sin(t * 2.4 + i * 0.6) * (i / 3)), hex('#e8a050')); }
  // la campanilla del mostrador (o.campanilla 0–1: brilla y suena)
  { const x = 204, y = 125, u = o.campanilla ?? 0; R.rect(x - 4, y, x + 4, y, AV.latonS); R.disco(x, y - 2, 3, AV.laton); R.rect(x - 3, y - 1, x + 3, y - 1, AV.latonS); R.rect(x, y - 6, x, y - 5, AV.latonS); R.pset(x - 1, y - 3, AV.latonL);
    if (u > 0) for (let k = 0; k < 4; k++) { const an = -2.8 + k * 0.55, rr = 5 + u * 5; R.linea(x + Math.cos(an) * 5, y - 3 + Math.sin(an) * 5, x + Math.cos(an) * rr, y - 3 + Math.sin(an) * rr, AV.latonL); } }
  return { suelo: 160, libre: [126, 280], escalera: { de: [A_ESC.x0, A_ESC.y0], a: [A_ESC.x1, A_ESC.y1], peldaño: (x) => a_escY(x) }, mostrador: [184, 126, 276], campanilla: [204, 120], casillero: [194, 46, 266, 98], puerta: [282, 66, 318, 158] };
}

// lo de delante del vestíbulo: la baranda del lado de acá de la escalera (tapa las piernas de quien baja)
function a_vestDelante(R) {
  const { x0, x1 } = A_ESC;
  for (let x = x0 + 4; x < x1 - 2; x += 5) { const y = a_escY(x); R.rect(x, y - 9, x, y, AV.friso); R.pset(x, y - 6, AV.frisoL); }
  for (let x = x0; x <= x1; x++) { const y = a_escY(x) - 10 - Math.round((x - x0) * 0.0); R.pset(x, y, AV.frisoL); R.pset(x, y + 1, AV.friso); }
  R.rect(x1 - 2, A_ESC.y1 - 18, x1 + 2, A_ESC.y1, AV.friso); R.rect(x1 - 2, A_ESC.y1 - 18, x1 - 2, A_ESC.y1, AV.frisoL); R.disco(x1, A_ESC.y1 - 20, 2.6, AV.laton); R.pset(x1 - 1, A_ESC.y1 - 21, AV.latonL);
}

// el vestíbulo de cerca: el mostrador con la campanilla y el pie de la escalera con su farol
function a_vestCercaFijo(R) {
  const { rect, pset, poligono, linea } = R;
  a_papel(R, 0, 0, 319, 96, hex('#8a2a2a'), hex('#6a1a1e'), hex('#c8a048'), 12, 31);
  for (let y = 0; y < 48; y++) for (let x = 262; x < 320; x++) if (a_b4(x, y) < 0.55) pset(x, y, a_mez(R.pget(x, y), hex('#7a2428'), 0.7));
  rect(0, 0, 319, 4, AV.frisoS);
  a_paneles(R, 0, 96, 319, 130, 9, AV.friso, AV.frisoS, AV.frisoL, AV.frisoD); rect(0, 95, 319, 95, AV.laton);
  // el casillero de llaves y un diploma enmarcado con un sello (sin letras)
  rect(192, 48, 276, 110, AV.frisoD); for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { const x = 194 + i * 14, y = 50 + j * 15; rect(x, y, x + 12, y + 13, AV.frisoS); rect(x, y, x + 12, y, AV.friso); rect(x + 12, y, x + 12, y + 13, AV.frisoL); if (h(i, j, 870) > 0.75) rect(x + 3, y + 5, x + 10, y + 10, hex('#f4ecd8')); }
  { const a = 18, b = 26, c = 78, d = 70; rect(a - 4, b - 4, c + 4, d + 4, AV.laton); rect(a - 3, b - 3, c + 3, d + 3, AV.latonS); rect(a - 4, b - 4, c + 4, b - 4, AV.latonL); a_grad(R, a, b, c, d, [hex('#e89a6a'), hex('#f0c08a'), hex('#f8dca8')]);
    poligono([[a, d - 8], [a + 18, b + 12], [a + 28, b + 20], [a + 40, b + 8], [c, d - 10], [c, d], [a, d]], hex('#8a7aa8')); poligono([[a + 18, b + 12], [a + 22, b + 15], [a + 14, b + 16]], hex('#f8f0f0')); poligono([[a + 40, b + 8], [a + 45, b + 12], [a + 36, b + 13]], hex('#f8f0f0'));
    for (let x = a; x <= c; x++) rect(x, d - 7 + Math.round(Math.sin(x * 0.4) * 1.2), x, d, h(x, 2, 872) < 0.5 ? hex('#3a5a3a') : hex('#2a4a2a')); R.disco(c - 12, b + 10, 4, hex('#fff4d0')); }
  for (const x of [150]) { rect(x - 1, 50, x + 1, 58, AV.laton); poligono([[x - 5, 50], [x + 5, 50], [x + 3, 42], [x - 3, 42]], hex('#f8e8c0')); rect(x - 5, 50, x + 5, 50, hex('#e8c880')); R.halo(x, 46, 14, [hex('#a84a3a'), hex('#c86a4a')], 0.5); }
  rect(284, 54, 312, 76, AV.laton); rect(286, 56, 310, 74, hex('#f4ecd8')); R.disco(298, 68, 3, hex('#c83a3a')); for (let k = 0; k < 2; k++) rect(290, 59 + k * 3, 306, 59 + k * 3, hex('#b8ac98'));
  // la escalera: cuatro peldaños que bajan hacia la derecha, alfombra roja con varillas, el poste y la baranda
  for (let i = 0; i < 4; i++) { const xa = i * 24, ty = 120 + i * 12; rect(xa, ty, xa + 26, 180, AV.frisoS); rect(xa, ty, xa + 26, ty + 2, AV.frisoL); rect(xa, ty + 3, xa + 26, ty + 12, AV.friso);
    rect(xa + 4, ty, xa + 26, ty + 12, AV.alf); rect(xa + 4, ty, xa + 26, ty, a_mez(AV.alf, 0xffffffff, 0.25)); rect(xa + 4, ty + 3, xa + 26, ty + 3, AV.laton); pset(xa + 6, ty + 3, AV.latonL); for (let x = xa + 6; x < xa + 26; x += 4) pset(x, ty + 7, hex('#6a1a1e')); }
  for (let i = 0; i < 8; i++) { const x = 4 + i * 12, y = 120 + Math.floor(x / 24) * 12; rect(x, y - 26, x + 1, y, AV.friso); rect(x, y - 26, x, y, AV.frisoL); }
  for (let x = 0; x < 100; x++) { const y = 92 + x * 0.5; pset(x, y, AV.frisoL); pset(x, y + 1, AV.friso); pset(x, y + 2, AV.frisoD); }
  rect(94, 98, 106, 168, AV.frisoD); rect(95, 99, 105, 167, AV.friso); rect(95, 99, 96, 167, AV.frisoL); for (const y of [104, 160]) rect(93, y, 107, y + 3, AV.frisoL); rect(92, 94, 108, 98, AV.frisoL);
  rect(99, 86, 101, 94, AV.laton);
  // el mostrador: tablero de madera con filo de latón y la cara tallada
  rect(186, 124, 319, 131, AV.marmol); rect(186, 124, 319, 124, 0xffffffff); for (let x = 188; x < 320; x++) if (h(x, 3, 871) < 0.15) pset(x, 126 + Math.round(h(x, 4, 871) * 3), AV.marmolS); rect(186, 131, 319, 132, AV.latonS);
  a_paneles(R, 188, 133, 319, 170, 4, AV.friso, AV.frisoS, AV.frisoL, AV.frisoD); rect(186, 170, 319, 173, AV.frisoD);
  // el libro de registro abierto con su pluma y el tintero
  poligono([[226, 124], [266, 124], [262, 116], [230, 116]], hex('#f4ecd8')); rect(246, 116, 246, 124, hex('#c8bca0')); for (let j = 0; j < 3; j++) { rect(233, 118 + j * 2, 243 - (j & 1) * 3, 118 + j * 2, hex('#8a8a9a')); rect(249, 118 + j * 2, 259 - (j & 1) * 4, 118 + j * 2, hex('#8a8a9a')); }
  rect(272, 118, 280, 124, hex('#2a2a3a')); rect(272, 118, 280, 118, hex('#5a5a6a')); linea(276, 117, 284, 106, hex('#e8e4dc')); linea(277, 117, 285, 107, hex('#b8b4ac'));
  // el paragüero junto al mostrador
  rect(170, 150, 180, 170, hex('#3a5a4a')); rect(170, 150, 180, 150, hex('#5a7a6a')); linea(172, 150, 168, 132, hex('#2a2a3a')); linea(177, 150, 180, 130, hex('#8a2a2a')); R.disco(168, 131, 1.5, hex('#2a2a3a')); rect(178, 129, 181, 130, hex('#8a2a2a'));
  a_sombra(R, 175, 171, 7, 1, 0.3);
  a_damero(R, 0, 131, 186, 179, AV.marA, AV.marB, AV.marJ, 140, 2, null);
  for (let i = 0; i < 4; i++) { const xa = i * 24, ty = 120 + i * 12; if (ty + 12 < 180) rect(xa, ty + 12, xa + 26, 179, AV.frisoS); }
  // repone los peldaños por encima del damero (el damero no pasa por debajo de la escalera)
  for (let i = 0; i < 4; i++) { const xa = i * 24, ty = 120 + i * 12; rect(xa + 4, ty, xa + 26, ty + 12, AV.alf); rect(xa + 4, ty, xa + 26, ty, a_mez(AV.alf, 0xffffffff, 0.25)); rect(xa + 4, ty + 3, xa + 26, ty + 3, AV.laton); rect(xa, ty + 12, xa + 26, 179, AV.frisoS); rect(xa, ty + 12, xa + 26, ty + 13, AV.frisoL); }
  rect(94, 98, 106, 168, AV.frisoD); rect(95, 99, 105, 167, AV.friso); rect(95, 99, 96, 167, AV.frisoL); for (const y of [104, 160]) rect(93, y, 107, y + 3, AV.frisoL);
  for (let x = 108; x < 186; x++) { R.pset(x, 168, a_mez(R.pget(x, 168), 0xff000000, 0.15)); }
}

// el vestíbulo de cerca en cada fotograma: el farol del poste, las llaves que se mecen, la campanilla y el gato
function a_vestCerca(R, t, o) {
  a_fijo(R, 'vest_c', () => a_vestCercaFijo(R));
  // el farol del poste, que tiembla un poco
  R.halo(100, 80, 16 + Math.sin(t * 7) * 0.6, [hex('#b07a40'), hex('#d8a860')], 0.7); R.disco(100, 80, 5, hex('#fff0c0')); R.disco(100, 79, 3.5, hex('#fffbe8')); R.rect(96, 74, 104, 75, AV.laton); R.rect(98, 72, 102, 73, AV.latonS);
  // las llaves del casillero, que se mecen
  for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { if (h(i, j, 870) > 0.62) continue; const x = 194 + i * 14 + 6, y = 50 + j * 15 + 2, an = Math.sin(t * 1.4 + i + j * 2) * 0.25; const kx = Math.round(x + Math.sin(an) * 7), ky = Math.round(y + Math.cos(an) * 7);
    R.linea(x, y, kx, ky, AV.laton); R.disco(kx, ky + 1, 1.6, AV.laton); R.pset(kx, ky + 3, [hex('#c83a3a'), hex('#3a6ac8'), hex('#3a8a5a')][(i + j) % 3]); R.pset(kx, ky + 4, [hex('#c83a3a'), hex('#3a6ac8'), hex('#3a8a5a')][(i + j) % 3]); }
  // la campanilla grande (o.campanilla 0–1: el botón baja y suena) y el gato del hotel en el mostrador
  { const x = 208, y = 124, u = o.campanilla ?? 0, baja = u > 0 && u < 0.5 ? 1 : 0; R.rect(x - 7, y - 1, x + 7, y, AV.latonS); R.disco(x, y - 4, 5.5, AV.laton); R.rect(x - 6, y - 2, x + 6, y - 1, AV.latonS); R.disco(x - 2, y - 6, 1.5, AV.latonL); R.rect(x, y - 11 + baja, x, y - 9, AV.latonS); R.rect(x - 1, y - 12 + baja, x + 1, y - 12 + baja, AV.laton);
    if (u > 0) for (let k = 0; k < 5; k++) { const an = -2.9 + k * 0.45, rr = 9 + u * 7; R.linea(x + Math.cos(an) * 9, y - 5 + Math.sin(an) * 9, x + Math.cos(an) * rr, y - 5 + Math.sin(an) * rr, AV.latonL); } }
  { const x = 300, y = 123, r = Math.sin(t * 1.8) > 0 ? 1 : 0; R.rect(x - 8, y - 5 - r, x + 6, y, hex('#3a3a42')); R.rect(x - 8, y - 5 - r, x + 6, y - 5 - r, hex('#5a5a66')); R.disco(x + 7, y - 4, 3.6, hex('#3a3a42')); R.pset(x + 5, y - 8, hex('#3a3a42')); R.pset(x + 9, y - 8, hex('#3a3a42')); R.pset(x + 8, y - 4, Math.sin(t * 0.7) > 0.95 ? hex('#e8d040') : hex('#1a1a1e'));
    for (let i = 0; i < 7; i++) R.pset(x - 9 - Math.round(i * 0.3), y - 1 - Math.round(Math.sin(t * 2 + i * 0.5) * i * 0.4) + i, hex('#3a3a42')); }
  return { suelo: 168, libre: [110, 168], mostrador: [186, 124, 319], campanilla: [208, 118], escalera: { poste: [100, 168] } };
}

const AL = pal({ cal: '#d8d4c8', calS: '#b8b4a6', calL: '#ecebe2', zocalo: '#7a8a7a', zocaloS: '#5a6a5a', ladrillo: '#a85a3a', ladrilloS: '#7a3a2a', losa: '#8a8a86', losaS: '#6a6a66', losaL: '#a8a8a2', hierro: '#2a2a30', hierroL: '#5a5a66', madera: '#7a5a3a', maderaS: '#5a3e26', maderaL: '#a07a4e', manta: '#5a6a7a', mantaS: '#3e4a58' });

// pared encalada con desconchones (que dejan ver el ladrillo), manchas de humedad y una grieta
function a_cal(R, x0, y0, x1, y1, k = 0) {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const g = h(x >> 1, y >> 1, 880 + k) * 0.6 + h(x, y, 881 + k) * 0.4; R.pset(x, y, g < 0.12 ? AL.calS : g > 0.9 ? AL.calL : AL.cal); }
  for (let i = 0; i < 5; i++) { const cx = x0 + 10 + h(i, 1, 882 + k) * (x1 - x0 - 20), cy = y0 + 10 + h(i, 2, 882 + k) * (y1 - y0 - 30), rx = 6 + h(i, 3, 882 + k) * 9, ry = 4 + h(i, 4, 882 + k) * 5;
    for (let y = Math.floor(cy - ry - 1); y <= cy + ry + 1; y++) for (let x = Math.floor(cx - rx - 1); x <= cx + rx + 1; x++) { const d = Math.hypot((x - cx) / rx, (y - cy) / ry) + (h(x, y, 883) - 0.5) * 0.3; if (d < 1) { const f = Math.floor(y / 3), j = y % 3 === 0 || ((x + (f & 1) * 4) % 8 === 0); R.pset(x, y, j ? AL.calS : (h(x >> 2, f, 884) < 0.3 ? AL.ladrilloS : AL.ladrillo)); } else if (d < 1.15) R.pset(x, y, AL.calS); } }
}

// el cuarto de la ventana enrejada: la ventana y la mesa [x0, tablero, x1]
const A_CEL = { ventana: [200, 30, 250, 70], mesa: [120, 136, 180] };

// el búfer del cuarto: la cal con desconchones, la tubería, el zócalo, el derrame de la ventana, el catre, el estante,
// la percha, la puerta de tablones, las losas, la banqueta y la mancha de sol
function a_celdaFijo(R) {
  const { rect, pset, poligono, linea } = R;
  a_cal(R, 0, 0, 319, 148, 0);
  for (let y = 0; y < 48; y++) for (let x = 266; x < 320; x++) pset(x, y, a_mez(R.pget(x, y), AL.cal, 0.6));
  // el zócalo pintado de verde gris, gastado por arriba, y las manchas de humedad bajo la ventana
  for (let y = 118; y <= 148; y++) for (let x = 0; x < 320; x++) { const borde = 118 + Math.round(h(x >> 2, 1, 885) * 3); if (y >= borde) pset(x, y, y === borde ? AL.zocaloS : (h(x, y, 886) < 0.08 ? AL.zocaloS : AL.zocalo)); }
  for (let y = 72; y < 118; y++) for (let x = 204; x < 246; x++) if (h(x >> 1, y >> 2, 887) < 0.25 * (1 - (y - 72) / 46) + 0.05 && a_b4(x, y) < 0.5) pset(x, y, a_mez(R.pget(x, y), hex('#8a8470'), 0.4));
  linea(40, 20, 52, 44, AL.calS); linea(52, 44, 48, 60, AL.calS); linea(52, 44, 60, 50, AL.calS);
  // la tubería de la calefacción que recorre la pared, con sus abrazaderas, y la rejilla de ventilación
  rect(0, 22, 196, 24, hex('#8a8a86')); rect(0, 22, 196, 22, hex('#b8b8b0')); rect(0, 25, 196, 25, AL.calS); rect(194, 22, 196, 116, hex('#8a8a86')); rect(194, 22, 194, 116, hex('#b8b8b0'));
  for (const x of [30, 90, 150]) rect(x, 21, x + 2, 26, hex('#5a5a56')); for (const y of [60, 100]) rect(193, y, 197, y + 2, hex('#5a5a56'));
  rect(130, 92, 150, 104, hex('#7a7a76')); for (let y = 94; y < 103; y += 2) rect(132, y, 148, y, hex('#3a3a3a')); rect(130, 92, 150, 92, hex('#a8a8a0'));
  // la ventana alta: el derrame del muro grueso (en sombra), los barrotes van en cada fotograma
  { const [a, b, c, d] = A_CEL.ventana; poligono([[a - 6, b - 6], [c + 6, b - 6], [c, b], [a, b]], AL.calS); poligono([[a - 6, d + 8], [c + 6, d + 8], [c, d], [a, d]], AL.calL); poligono([[a - 6, b - 6], [a, b], [a, d], [a - 6, d + 8]], AL.calS); poligono([[c + 6, b - 6], [c, b], [c, d], [c + 6, d + 8]], hex('#c8c4b6')); }
  // el catre de hierro con el colchón fino, la manta gris doblada y la almohada; la maleta de debajo
  rect(12, 142, 92, 144, AL.hierro); rect(12, 128, 14, 160, AL.hierro); rect(90, 136, 92, 160, AL.hierro); rect(12, 128, 14, 128, AL.hierroL); rect(12, 158, 92, 159, AL.hierro);
  rect(15, 136, 89, 141, hex('#c8c0a8')); rect(15, 136, 89, 136, hex('#e0d8c0')); rect(16, 131, 32, 136, hex('#e8e4d8')); rect(16, 131, 32, 131, 0xffffffff);
  rect(50, 133, 89, 141, AL.manta); for (let x = 52; x < 89; x += 5) rect(x, 133, x, 141, AL.mantaS); rect(50, 133, 89, 133, hex('#7a8a9a'));
  rect(30, 148, 58, 157, hex('#6a4a2a')); rect(30, 148, 58, 148, hex('#8a6a3a')); rect(43, 146, 45, 147, hex('#2a1a10'));
  // el estante con tres libros, una taza de lata y una vela; la percha con la chaqueta
  rect(18, 76, 76, 78, AL.madera); rect(18, 79, 76, 79, AL.maderaS); a_libros(R, 22, 40, 75, 12, 41); rect(50, 70, 55, 75, hex('#a8acb8')); rect(55, 71, 56, 73, hex('#a8acb8')); rect(64, 68, 66, 75, hex('#f4f0e0')); pset(65, 67, hex('#3a2a1a'));
  rect(104, 60, 106, 62, AL.hierro); poligono([[100, 62], [110, 62], [113, 92], [97, 92]], hex('#4a4a5a')); rect(104, 62, 106, 70, hex('#3a3a48')); rect(97, 92, 113, 92, hex('#3a3a48'));
  // la puerta de tablones con flejes de hierro, la mirilla y los goznes
  a_tablas(R, 266, 82, 306, 148, 6, AL.madera, AL.maderaS, AL.maderaL, 3); rect(264, 80, 308, 81, AL.hierro); rect(264, 80, 265, 148, AL.hierro); rect(307, 80, 308, 148, AL.hierro);
  for (const y of [92, 134]) { rect(266, y, 306, y + 2, AL.hierro); for (let x = 268; x < 306; x += 8) pset(x, y + 1, AL.hierroL); }
  rect(278, 104, 294, 110, AL.hierro); rect(280, 106, 292, 108, hex('#1a1a1e')); rect(270, 116, 274, 120, AL.hierro);
  // el suelo de losas con juntas y desgaste, la banqueta y el cubo
  for (let y = 149; y < 180; y++) for (let x = 0; x < 320; x++) { const f = Math.floor((y - 149) / (5 + (y - 149) / 8)), w = 22 + (y - 149) * 0.5, j = ((x + f * 11) % Math.round(w)) < 1 || (y - 149) % Math.round(5 + (y - 149) / 8) === 0; pset(x, y, j ? AL.losaS : (h(x >> 2, y >> 1, 888) < 0.15 ? AL.losaL : AL.losa)); }
  rect(0, 148, 319, 148, AL.zocaloS);
  rect(196, 150, 212, 152, AL.madera); rect(196, 150, 212, 150, AL.maderaL); rect(198, 153, 199, 162, AL.maderaS); rect(209, 153, 210, 162, AL.maderaS); a_sombra(R, 204, 163, 9, 1, 0.3);
  // la mancha de luz del sol en el suelo, con la sombra de los barrotes
  for (let y = 152; y < 178; y++) { const u = (y - 152) / 26, xa = 132 - u * 22, xb = 176 - u * 16; for (let x = Math.round(xa); x <= xb; x++) { const bx = (x - xa) / (xb - xa); if (Math.abs((bx * 5) % 1 - 0.5) > 0.42 || Math.abs(u - 0.5) < 0.05) continue; pset(x, y, a_mez(R.pget(x, y), hex('#fff4d0'), 0.45)); } }
}

// el cuarto en cada fotograma: el cielo, la paloma, los barrotes, el haz de luz con su polvo, la bombilla y la araña
function a_celda(R, t, o) {
  a_fijo(R, 'celda_g', () => a_celdaFijo(R));
  const [a, b, c, d] = A_CEL.ventana, nube = 0.5 + Math.sin(t * 0.5) * 0.5;
  a_paisaje(R, t, A_CEL.ventana, 'dia', false, 17);
  // la paloma en el alféizar de fuera, que cabecea
  { const x = 238, y = d - 1, p = Math.floor(t * 2) % 4 === 0 ? 1 : 0; R.rect(x - 4, y - 4, x + 2, y, hex('#8a8a96')); R.rect(x - 4, y - 4, x + 2, y - 4, hex('#a8a8b4')); R.disco(x + 3, y - 5 + p, 2, hex('#7a7a88')); R.pset(x + 5, y - 5 + p, hex('#e8a040')); R.pset(x + 3, y - 6 + p, hex('#1a1a1a')); R.pset(x + 2, y - 3, hex('#5a8a7a')); R.rect(x - 6, y - 3, x - 5, y - 2, hex('#6a6a78')); }
  // los barrotes, con su brillo
  for (let i = 1; i < 6; i++) { const x = Math.round(a + i * (c - a) / 6); R.rect(x, b, x + 1, d, AL.hierro); R.pset(x, b + 4, AL.hierroL); R.rect(x, b + 6, x, d - 4, AL.hierroL); }
  R.rect(a, (b + d) / 2, c, (b + d) / 2 + 1, AL.hierro); R.rect(a, b, c, b + 1, AL.hierro); R.rect(a, d - 1, c, d, AL.hierro);
  // el haz de luz que baja tramado de la ventana a la mancha del suelo, con el polvo que flota (las nubes lo apagan)
  for (let y = d + 2; y < 160; y++) { const u = (y - d) / (160 - d), xa = a - 8 + (132 - a + 8) * u - u * u * 20, xb = c - 4 + (176 - c + 4) * u - u * u * 16;
    for (let x = Math.round(xa); x <= xb; x++) if (a_b4(x, y) < 0.14 + nube * 0.1 - u * 0.08) R.pset(x, y, a_mez(R.pget(x, y), hex('#fff8e0'), 0.35)); }
  for (let i = 0; i < 18; i++) { const u = (h(i, 1, 890) + t * 0.02 * (1 + i % 3)) % 1, x = Math.round(a + (132 - a) * u + h(i, 2, 890) * 40 + Math.sin(t * 0.7 + i) * 3), y = Math.round(d + 6 + u * 80 + Math.cos(t * 0.5 + i) * 2); if (Math.sin(t * 1.3 + i * 2) > -0.2) R.pset(x, y, hex('#fffbe8')); }
  // la bombilla desnuda que cuelga del techo y se mece un poco, con su halo
  { const sx = Math.round(262 + Math.sin(t * 0.9) * 1.5); R.linea(262, 0, sx, 50, hex('#3a3a3a')); R.rect(sx - 1, 50, sx + 1, 52, hex('#5a5a5a')); R.disco(sx, 55, 2.6, hex('#fff4c8')); R.pset(sx - 1, 54, 0xffffffff); }
  // la araña del rincón, que baja y sube por su hilo
  { const y = 14 + Math.round((Math.sin(t * 0.35) + 1) * 10); R.linea(18, 0, 18, y, hex('#a8a49a')); R.rect(17, y, 19, y + 1, hex('#2a2a2a')); for (const dx of [-2, 2]) { R.pset(18 + dx, y, hex('#2a2a2a')); R.pset(18 + dx, y + 2, hex('#2a2a2a')); } }
  return { suelo: 160, libre: [100, 260], mesa: A_CEL.mesa.slice(), detrasMesa: 150, ventana: A_CEL.ventana.slice(), puerta: [266, 82, 306, 148], catre: [12, 128, 92, 160] };
}

// la mesa sencilla con el cuaderno a medias (va por delante de quien escribe detrás de ella)
function a_mesaCelda(R, t) {
  const [a, y, b] = A_CEL.mesa;
  a_sombra(R, (a + b) / 2, 161, 32, 2, 0.3);
  R.rect(a - 2, y, b + 2, y + 3, AL.madera); R.rect(a - 2, y, b + 2, y, AL.maderaL); R.rect(a - 2, y + 4, b + 2, y + 4, AL.maderaS);
  for (const x of [a, b - 2]) { R.rect(x, y + 5, x + 2, 160, AL.maderaS); R.rect(x, y + 5, x, 160, AL.madera); } R.rect(a + 2, y + 10, b - 2, y + 11, AL.maderaS);
  R.rect(a + 14, y - 1, a + 38, y, hex('#f4ecd8')); R.rect(a + 26, y - 1, a + 26, y, hex('#c8bca0')); for (let i = 0; i < 3; i++) R.pset(a + 16 + i * 3, y - 1, hex('#8a8a9a'));
  R.linea(a + 40, y - 1, a + 46, y - 3, hex('#e8c040')); R.rect(b - 12, y - 5, b - 7, y - 1, hex('#a8acb8')); R.rect(b - 12, y - 5, b - 7, y - 5, hex('#d8dce4')); R.rect(a + 2, y - 3, a + 10, y - 1, hex('#e8e0c8')); R.rect(a + 2, y - 3, a + 10, y - 3, hex('#f8f4e8'));
}

// el cuarto de cerca: la mesa con el cuaderno y la luz de la ventana
function a_celdaCercaFijo(R) {
  const { rect, pset, poligono, linea } = R;
  a_cal(R, 0, 0, 319, 128, 3);
  for (let y = 0; y < 48; y++) for (let x = 264; x < 320; x++) pset(x, y, a_mez(R.pget(x, y), AL.cal, 0.65));
  { const a = 30, b = 26, c = 86, d = 70; poligono([[a - 7, b - 7], [c + 7, b - 7], [c, b], [a, b]], AL.calS); poligono([[a - 7, d + 9], [c + 7, d + 9], [c, d], [a, d]], AL.calL); poligono([[a - 7, b - 7], [a, b], [a, d], [a - 7, d + 9]], hex('#c8c4b6')); poligono([[c + 7, b - 7], [c, b], [c, d], [c + 7, d + 9]], AL.calS); }
  for (let y = 108; y <= 128; y++) for (let x = 0; x < 320; x++) if (y >= 108 + Math.round(h(x >> 2, 2, 891) * 3)) pset(x, y, h(x, y, 892) < 0.08 ? AL.zocaloS : AL.zocalo);
  for (let y = 129; y < 180; y++) for (let x = 230; x < 320; x++) { const j = (x % 26 === 0) || (y - 129) % 9 === 0; pset(x, y, j ? AL.losaS : (h(x >> 2, y >> 1, 893) < 0.15 ? AL.losaL : AL.losa)); }
  rect(230, 128, 319, 128, AL.zocaloS);
  // el tablero de la mesa visto desde arriba, gastado, con arañazos y un nudo
  poligono([[0, 118], [228, 118], [236, 160], [0, 160]], (x, y) => { const v = Math.sin(x * 0.05 + y * 0.9 + Math.sin(x * 0.03) * 3); return y < 120 ? AL.maderaS : v > 0.9 ? AL.maderaL : v < -0.85 ? AL.maderaS : (h(x >> 2, y, 894) < 0.05 ? AL.maderaS : AL.madera); });
  for (let i = 0; i < 9; i++) { const x = Math.round(h(i, 1, 895) * 220), y = 124 + Math.round(h(i, 2, 895) * 30); linea(x, y, x + 6 + Math.round(h(i, 3, 895) * 8), y + 1, AL.maderaS); }
  rect(0, 160, 236, 163, AL.maderaL); rect(0, 164, 236, 167, AL.maderaS); rect(8, 168, 14, 179, AL.maderaS); rect(220, 168, 226, 179, AL.maderaS); rect(8, 168, 9, 179, AL.madera); rect(0, 168, 7, 179, hex('#4a4a46')); rect(15, 168, 219, 179, hex('#5a5a56')); for (let x = 15; x < 220; x++) if (h(x >> 2, 9, 896) < 0.3) pset(x, 172 + (x & 3), hex('#6a6a66'));
  // el cuaderno abierto: la página de la izquierda escrita (renglones de trazos) y la de la derecha a medias, con el
  // dibujo de una rueda; el lápiz con sus virutas y la goma
  poligono([[60, 152], [176, 152], [170, 122], [66, 122]], hex('#f4ecd8')); rect(117, 122, 119, 152, hex('#d8ccb0')); linea(118, 122, 118, 152, hex('#b8ac90'));
  for (let j = 0; j < 7; j++) { const y = 126 + j * 4; let x = 70 + Math.round((152 - y) * 0.05); for (let w = 0; w < 6 && x < 114; w++) { const L = 3 + Math.floor(h(j, w, 897) * 7); rect(x, y, Math.min(114, x + L), y, hex('#4a4a6a')); x += L + 2; } }
  for (let j = 0; j < 3; j++) { const y = 126 + j * 4; let x = 123; for (let w = 0; w < 4 && x < 164; w++) { const L = 3 + Math.floor(h(j, w, 898) * 7); rect(x, y, Math.min(164 - j * 10, x + L), y, hex('#4a4a6a')); x += L + 2; } }
  R.anillo(150.5, 142.5, 6, hex('#4a4a6a')); R.anillo(150.5, 142.5, 2.5, hex('#4a4a6a')); for (let k = 0; k < 4; k++) linea(150, 142, 150 + Math.cos(k * 1.57) * 6, 142 + Math.sin(k * 1.57) * 6, hex('#4a4a6a'));
  linea(176, 146, 200, 136, hex('#e8c040')); linea(176, 147, 200, 137, hex('#a88028')); pset(175, 147, hex('#2a2a2a')); pset(201, 136, hex('#e88a8a')); for (const [x, y] of [[190, 150], [194, 152], [186, 153]]) { pset(x, y, hex('#d8b880')); pset(x + 1, y, hex('#a88040')); }
  // el fajo de hojas atado con cordel, la taza de lata y el cabo de vela
  for (let k = 0; k < 4; k++) rect(10 + k, 132 - k * 2, 50 + k, 144 - k * 2, k & 1 ? hex('#e8e0c8') : hex('#f4ecd8')); rect(28, 126, 29, 144, hex('#a8885a')); rect(10, 136, 53, 136, hex('#a8885a'));
  rect(204, 120, 214, 134, hex('#a8acb8')); rect(204, 120, 214, 121, hex('#d8dce4')); rect(214, 124, 217, 130, hex('#a8acb8')); rect(212, 121, 213, 133, hex('#7a7e8a'));
}

// la mesa de cerca en cada fotograma: la ventana, los barrotes, el haz sobre el cuaderno, el polvo y la hoja que se alza
function a_celdaCerca(R, t, o) {
  a_fijo(R, 'celda_c', () => a_celdaCercaFijo(R));
  const a = 30, b = 26, c = 86, d = 70, nube = 0.5 + Math.sin(t * 0.5) * 0.5;
  a_paisaje(R, t, [a, b, c, d], 'dia', false, 19);
  for (let i = 1; i < 5; i++) { const x = Math.round(a + i * (c - a) / 5); R.rect(x, b, x + 1, d, AL.hierro); R.rect(x, b + 5, x, d - 4, AL.hierroL); } R.rect(a, 47, c, 48, AL.hierro); R.rect(a, b, c, b + 1, AL.hierro); R.rect(a, d - 1, c, d, AL.hierro);
  // el haz de luz que cae en diagonal sobre el cuaderno, con la sombra de los barrotes, y el polvo que flota
  for (let y = d + 2; y < 160; y++) { const u = (y - d) / (160 - d), xa = a + 10 + u * 70, xb = c + 10 + u * 90;
    for (let x = Math.round(xa); x <= xb; x++) { const bx = (x - xa) / Math.max(1, xb - xa), barra = Math.abs((bx * 5) % 1 - 0.5) > 0.44; if (barra) continue; const fuerte = y > 118; if (a_b4(x, y) < (fuerte ? 0.45 : 0.16) * (0.75 + nube * 0.25)) R.pset(x, y, a_mez(R.pget(x, y), hex('#fff6d8'), fuerte ? 0.3 : 0.35)); } }
  for (let i = 0; i < 20; i++) { const u = (h(i, 1, 899) + t * 0.025 * (1 + i % 3)) % 1, x = Math.round(a + 14 + u * 80 + h(i, 2, 899) * 50 + Math.sin(t * 0.7 + i) * 3), y = Math.round(d + 4 + u * 70); if (Math.sin(t * 1.3 + i * 2) > -0.3) R.pset(x, y, hex('#fffbe8')); }
  // la esquina de la hoja que se levanta con la corriente
  { const lev = Math.max(0, Math.sin(t * 0.9)) * 3; R.poligono([[170, 122], [176, 152], [172, 152 - lev], [167, 126]], hex('#e8e0c8')); }
  return { suelo: 172, libre: [240, 312], mesa: [0, 118, 236, 160], cuaderno: [60, 122, 176, 152], ventana: [a, b, c, d] };
}

// lo de delante del cuarto: la mesa (quien escribe detrás asoma cabeza y hombros)
function a_celdaDelante(R, t, o) { a_mesaCelda(R, t); }

const AB = pal({ fach: '#e0c890', fachS: '#b89a62', fachL: '#f0dca8', verde: '#1e4a3a', verdeS: '#12301e', verdeL: '#3a6a52', oro: '#e8c060', oroS: '#a8803a', libro: '#1e2a5a', libroS: '#121a3a', libroL: '#3a4a8a', calido: '#ffd890', calidoL: '#fff0c0', calidoS: '#e8a860' });

// la portada del libro (azul noche, filo dorado y una nave dorada en el centro; sin letras)
function a_portada(R, x, y, w, hh) {
  R.rect(x, y, x + w - 1, y + hh - 1, AB.libro); R.rect(x, y, x, y + hh - 1, AB.libroL); R.rect(x + w - 1, y, x + w - 1, y + hh - 1, AB.libroS); R.rect(x + 1, y + 1, x + w - 2, y + 1, AB.oroS);
  const cx = x + Math.floor(w / 2), cy = y + Math.floor(hh / 2); if (w >= 7) { R.rect(cx - 2, cy, cx + 2, cy, AB.oro); R.rect(cx - 1, cy - 1, cx + 1, cy - 1, AB.oro); if (w >= 10) { R.rect(cx - 3, cy + 1, cx + 3, cy + 1, AB.oroS); R.pset(cx, cy - 2, hex('#fff4c0')); } } else R.pset(cx, cy, AB.oro);
  for (let i = 0; i < 3; i++) R.pset(x + 2 + i * Math.max(1, Math.floor((w - 4) / 3)), y + hh - 3, AB.oroS);
}

// una pila de libros iguales de canto (los lomos azules con banda dorada)
function a_pilaLomos(R, x, yb, n, w) { for (let i = 0; i < n; i++) { const y = yb - i * 3, dx = Math.round(h(i, x, 900) * 2) - 1; R.rect(x + dx, y - 2, x + dx + w, y, AB.libro); R.rect(x + dx, y - 2, x + dx + w, y - 2, AB.libroL); R.rect(x + dx + 2, y - 1, x + dx + 4, y - 1, AB.oro); R.rect(x + dx + w, y - 2, x + dx + w, y, hex('#e8e0c8')); } }

// la librería: el escaparate y la puerta
const A_LIB = { escaparate: [66, 98, 196, 146], puerta: [206, 102, 232, 158] };

// el búfer de la calle: el cielo del atardecer, los dos vecinos, la fachada con su rótulo sin letras, el toldo, el zócalo,
// la puerta, la acera, la calzada y la luz del escaparate en el suelo
function a_libFijo(R) {
  const { rect, pset, poligono, linea } = R;
  a_grad(R, 0, 0, 319, 100, [hex('#2a2450'), hex('#3e2e62'), hex('#6a3e72'), hex('#a8587a'), hex('#e0846a'), hex('#f4b07a')]);
  for (let i = 0; i < 30; i++) { const x = Math.round(h(i, 1, 901) * 319), y = Math.round(h(i, 2, 901) * 26); if ((x >= 272 && y <= 48) || (x >= 16 && x <= 174 && y <= 22)) continue; pset(x, y, hex('#c8c0e8')); }
  // el edificio de la izquierda (con el café abajo) y el de la derecha (la relojería, con su muestra colgada)
  const fachada = (x0, x1, top, c, cS, cL, k) => { for (let y = top; y < 158; y++) for (let x = x0; x <= x1; x++) { const g = h(x, y, 902 + k); pset(x, y, g < 0.07 ? cS : g > 0.94 ? cL : c); } rect(x0 - 2, top - 3, x1 + 2, top, cS); for (let x = x0 - 2; x <= x1 + 2; x++) { const g = 2 + Math.round(h(x >> 1, 3, 903) * 2); rect(x, top - 3 - g, x, top - 3, x > (x0 + x1) / 2 ? hex('#f4f0f8') : hex('#d8d0e8')); } };
  fachada(0, 56, 34, hex('#c8b4a0'), hex('#9a8470'), hex('#e0d0c0'), 1); fachada(254, 319, 54, hex('#a8b4c4'), hex('#7a8494'), hex('#c8d0dc'), 2);
  for (const [x, y, on] of [[8, 44, 1], [32, 44, 0], [8, 70, 0], [32, 70, 1], [262, 64, 1], [288, 64, 0], [262, 88, 0], [288, 88, 1], [306, 88, 0]]) { rect(x - 1, y - 1, x + 11, y + 15, hex('#5a4a4a')); rect(x, y, x + 10, y + 14, on ? AB.calido : hex('#3a3456')); rect(x + 5, y, x + 5, y + 14, hex('#5a4a4a')); rect(x - 2, y + 15, x + 12, y + 16, hex('#f4f0f8')); if (on) rect(x, y + 10, x + 10, y + 14, AB.calidoS); }
  rect(4, 100, 52, 140, hex('#3a2a2a')); rect(6, 104, 50, 138, AB.calido); for (let x = 6; x < 50; x += 3) { rect(x, 96, x + 1, 102, hex('#c83a3a')); rect(x + 2, 96, x + 2, 102, hex('#f4ecd8')); } rect(4, 95, 52, 95, hex('#f4f0f8'));
  rect(6, 128, 50, 130, hex('#7a4a2a')); for (const x of [14, 30, 44]) { rect(x - 2, 124, x + 2, 127, hex('#f4ecd8')); }
  rect(262, 112, 282, 156, hex('#3a3a52')); rect(264, 114, 280, 154, hex('#5a4a6a')); poligono([[262, 112], [272, 104], [282, 112]], hex('#3a3a52'));
  rect(290, 110, 314, 140, hex('#3a3a52')); rect(292, 112, 312, 138, AB.calidoS); for (let k = 0; k < 4; k++) R.anillo(297.5 + (k & 1) * 10, 118.5 + (k >> 1) * 12, 3, hex('#c8a040'));
  linea(256, 80, 270, 80, hex('#2a2a32')); rect(270, 80, 270, 84, hex('#2a2a32'));
  // la librería: tres pisos de revoco crema, ventanas con postigos verdes y jardineras nevadas, la cornisa con nieve
  fachada(58, 252, 26, AB.fach, AB.fachS, AB.fachL, 3);
  for (let p = 0; p < 2; p++) for (let i = 0; i < 5; i++) { const x = 68 + i * 38, y = 34 + p * 22, on = h(i, p, 904) < 0.5; rect(x - 1, y - 1, x + 13, y + 15, AB.verdeS); rect(x, y, x + 12, y + 14, on ? AB.calido : hex('#3a3456')); if (on) { rect(x, y, x + 2, y + 14, hex('#c86a3a')); rect(x + 10, y, x + 12, y + 14, hex('#c86a3a')); }
    rect(x + 6, y, x + 6, y + 14, AB.verdeS); rect(x, y + 6, x + 12, y + 6, AB.verdeS); rect(x - 5, y - 1, x - 2, y + 15, AB.verde); rect(x + 14, y - 1, x + 17, y + 15, AB.verde); rect(x - 2, y + 15, x + 14, y + 16, hex('#f4f0f8')); }
  // el rótulo sin letras: tabla verde con un libro abierto dorado, dos estrellas y filetes
  rect(62, 74, 248, 86, AB.verdeS); rect(63, 75, 247, 85, AB.verde); rect(63, 75, 247, 75, AB.verdeL); rect(66, 77, 244, 77, AB.oroS); rect(66, 83, 244, 83, AB.oroS);
  { const cx = 155, cy = 80; poligono([[cx - 9, cy - 3], [cx, cy - 1], [cx + 9, cy - 3], [cx + 9, cy + 3], [cx, cy + 4], [cx - 9, cy + 3]], AB.oro); rect(cx, cy - 1, cx, cy + 4, AB.oroS); for (const s of [-1, 1]) for (let k = 0; k < 2; k++) rect(cx + s * 3 - (s < 0 ? 3 : 0), cy + k * 2, cx + s * 3 + (s > 0 ? 3 : 0), cy + k * 2, AB.oroS); }
  for (const sx of [110, 200]) { pset(sx, 78, AB.oro); rect(sx - 1, 79, sx + 1, 79, AB.oro); pset(sx, 80, AB.oro); rect(sx - 3, 80, sx - 2, 80, AB.oroS); rect(sx + 2, 80, sx + 3, 80, AB.oroS); }
  // el toldo a rayas con la nieve encima y el faldón festoneado
  for (let x = 60; x <= 250; x++) { const r = Math.floor((x - 60) / 6) & 1; for (let y = 87; y <= 95; y++) pset(x, y, r ? AB.verde : hex('#f0e8d8')); if ((x - 60) % 6 < 4) { pset(x, 96, r ? AB.verde : hex('#f0e8d8')); } if ((x - 60) % 6 === 1) pset(x, 97, r ? AB.verde : hex('#f0e8d8')); }
  for (let x = 60; x <= 250; x++) { const g = 1 + Math.round(h(x >> 1, 4, 905) * 2); rect(x, 87 - g, x, 87, hex('#f4f0f8')); }
  // el zócalo de madera verde de la tienda, el escaparate (el interior va en cada fotograma) y la puerta acristalada
  rect(58, 96, 252, 158, AB.verde); rect(58, 146, 252, 158, AB.verdeS); for (let x = 62; x < 200; x += 22) { rect(x, 149, x + 18, 155, AB.verdeL); rect(x + 1, 150, x + 17, 154, AB.verde); }
  { const [a, b, c, d] = A_LIB.escaparate; rect(a - 3, b - 3, c + 3, d + 3, AB.oroS); }
  { const [a, b, c, d] = A_LIB.puerta; rect(a - 2, b - 2, c + 2, d, AB.verdeS); rect(a, b, c, d, AB.verde); rect(a + 3, b + 3, c - 3, b + 30, AB.calido); for (let k = 0; k < 4; k++) rect(a + 5 + k * 4, b + 16, a + 7 + k * 4, b + 28, [AB.libro, hex('#8a2a2a'), AB.libro, hex('#3a6a3a')][k]); rect(a + 3, b + 34, c - 3, d - 4, AB.verdeL); rect(a + 4, b + 35, c - 4, d - 5, AB.verde); rect(c - 6, b + 32, c - 4, b + 33, AB.oro); rect(a - 4, d, c + 4, d + 1, hex('#c8c0b0')); }
  // la acera con las losas, la nieve en los bordes, el bordillo, la calzada con las rodadas de los coches
  for (let y = 158; y < 172; y++) for (let x = 0; x < 320; x++) { const j = (y - 158) % 5 === 0 || ((x + Math.floor((y - 158) / 5) * 8) % 16 === 0); pset(x, y, j ? hex('#6a6478') : (h(x, y, 906) < 0.07 ? hex('#a8a0b8') : hex('#8a8498'))); }
  for (let x = 0; x < 320; x++) { if (h(x >> 2, 5, 907) < 0.6) pset(x, 158, hex('#f4f0f8')); const g = Math.round(h(x >> 2, 6, 907) * 3); rect(x, 171 - g, x, 171, hex('#e8e4f0')); }
  for (let y = 172; y < 180; y++) for (let x = 0; x < 320; x++) pset(x, y, y === 172 ? hex('#c8c4d4') : ((y === 175 || y === 178) && h(x >> 3, y, 908) < 0.8 ? hex('#3a3448') : (h(x, y, 909) < 0.2 ? hex('#7a7488') : hex('#4e4860'))));
  // la luz cálida que sale del escaparate y cae sobre la acera
  for (let y = 158; y < 172; y++) for (let x = 50; x < 240; x++) { const u = (y - 158) / 14; if (x > 66 - u * 14 && x < 196 + u * 14 && a_b4(x, y) < 0.4 - u * 0.25) pset(x, y, a_mez(R.pget(x, y), AB.calido, 0.35)); }
}

// la calle en cada fotograma: nubes, cornejas, humo, el interior del escaparate, la ventana con alguien, farola y nieve
function a_libreria(R, t, o) {
  const { rect } = R;
  a_fijo(R, 'lib_g', () => a_libFijo(R));
  // nubes del atardecer a tres velocidades y un par de cornejas que cruzan
  for (const [k, v, y, w] of [[0, 1.5, 14, 30], [1, 3, 30, 22], [2, 5, 44, 16]]) { const x = ((h(k, 1, 910) * 360 + t * v) % 380) - 30; a_nube(R, x, y, w, [hex('#5a3a6a'), hex('#9a5a7a'), hex('#f0a888')], -1, (xx, yy) => yy < (xx < 58 ? 32 : xx > 252 ? 50 : 22) && !(xx >= 272 && yy <= 48) && !(xx >= 14 && xx <= 176 && yy <= 22)); }
  for (let k = 0; k < 2; k++) { const x = Math.round(((t * 9 + k * 160) % 400) - 40), y = Math.round(20 + k * 6 + Math.sin(t * 2 + k) * 2), al = Math.sin(t * 8 + k) > 0 ? -1 : 1; if (x > 272 && y < 48) continue; R.pset(x, y, hex('#1a1424')); R.pset(x - 1, y + al, hex('#1a1424')); R.pset(x + 1, y + al, hex('#1a1424')); }
  // el humo de la chimenea del edificio de la izquierda
  a_humo(R, 30, 26, t, [hex('#8a7a9a'), hex('#6a5a7a'), hex('#5a4a6a')], 2, 12);
  // el interior del escaparate: estantes al fondo, la pirámide del libro, las pilas, las tarjetas con estrella y la
  // maqueta de la nave dorada que gira en su peana; las lamparitas que cuelgan
  { const [a, b, c, d] = A_LIB.escaparate; R.recorte(A_LIB.escaparate); rect(a, b, c, d, AB.calidoL);
    for (let y = b; y <= d; y++) for (let x = a; x <= c; x++) if (((x + y) & 3) === 0) R.pset(x, y, AB.calido);
    for (const y of [112, 126]) { rect(a, y, c, y + 1, hex('#a8743e')); a_libros(R, a + 2, c - 2, y - 1, 11, y); }
    for (let f = 0; f < 4; f++) for (let i = 0; i <= 3 - f; i++) a_portada(R, 112 + f * 6 + i * 12, d - 14 - f * 10, 11, 13);
    a_pilaLomos(R, 72, d - 1, 6, 16); a_pilaLomos(R, 172, d - 1, 5, 16);
    for (const x of [94, 168]) { rect(x - 4, d - 10, x + 4, d - 4, hex('#f4ecd8')); R.pset(x, d - 8, AB.oroS); R.rect(x - 1, d - 7, x + 1, d - 7, AB.oroS); R.pset(x, d - 6, AB.oroS); rect(x, d - 3, x, d, hex('#a8743e')); }
    { const gx = 131, gy = b + 12, an = t * 1.5, w = Math.round(Math.abs(Math.cos(an)) * 7) + 2; rect(gx, gy + 4, gx, gy + 12, hex('#a8743e')); R.disco(gx, gy, w * 0 + 2, hex('#e8c060')); rect(gx - w, gy + 1, gx + w, gy + 2, AB.oro); rect(gx - w + 1, gy + 3, gx + w - 1, gy + 3, AB.oroS); R.rect(gx - 2, gy - 2, gx + 2, gy, AB.oro); R.pset(gx - 1, gy - 2, hex('#fff4c0')); if (Math.cos(an) > 0.9) R.pset(gx + w, gy + 1, 0xffffffff); }
    for (const x of [84, 178]) { R.linea(x, b, x, b + 6, hex('#5a4a3a')); R.disco(x, b + 8, 2.5, hex('#fff8e0')); R.halo(x, b + 9, 9, [AB.calido, AB.calidoL], 0.6); }
    R.recorte(null);
    // el cristal: el parteluz, el reflejo en diagonal y la escarcha de los bordes
    rect(131, b, 132, d, AB.oroS);
    for (let y = b; y <= d; y++) for (let x = a; x <= c; x++) { const e = Math.min(x - a, c - x, y - b, d - y); if (e < 4 && a_b4(x, y) < (4 - e) / 6) R.pset(x, y, a_mez(R.pget(x, y), 0xffffffff, 0.5)); if (((x - a) - (d - y) * 0.6 + 400) % 90 < 5 && a_b4(x, y) < 0.4) R.pset(x, y, a_mez(R.pget(x, y), 0xffffffff, 0.35)); }
    rect(a - 3, d + 1, c + 3, d + 3, hex('#f4f0f8')); }
  // la campanilla de la puerta y la luz que tiembla, las siluetas que pasan tras las ventanas de arriba
  { const W = [182, 34, 194, 48]; R.rect(W[0], W[1], W[2], W[3], AB.calido); R.rect(W[0], W[3] - 4, W[2], W[3], AB.calidoS); R.recorte(W); const x = 176 + ((t * 5) % 26); a_disco(R, x, 39, 2, () => hex('#a8603a')); R.poligono([[x - 3, 48], [x - 3, 43], [x, 41], [x + 3, 43], [x + 3, 48]], hex('#a8603a')); R.recorte(null); R.rect(188, 34, 188, 48, AB.verdeS); R.rect(182, 40, 194, 40, AB.verdeS); }
  // la farola de la izquierda, encendida, con los copos iluminados
  const PF = { hierro: hex('#1a1a24'), hierroL: hex('#3a3a4a'), globo: hex('#fff0b8'), globoOff: hex('#8a8a9a'), haloS: hex('#6a4a6a'), halo: hex('#8a6a7a'), nieve: hex('#f4f0f8'), nieveL: 0xffffffff };
  a_farola(R, 42, 168, 46, PF, true);
  a_nieve(R, t, 110, [0, 0, 319, 179], [0, 1], { copo: hex('#f4f0f8'), copoS: hex('#b8a8c8') }, (x, y) => (Math.hypot(x - 42, y - 124) < 16 || (x > 60 && x < 200 && y > 96 && y < 160) ? hex('#fff2c8') : null));
  return { suelo: 166, libre: [56, 300], escaparate: A_LIB.escaparate.slice(), puerta: A_LIB.puerta.slice(), cola: [70, 250] };
}

// por delante de la cola: el escarabajo que pasa por la calzada con los faros encendidos, y los copos de cerca
function a_libDelante(R, t, o) {
  if (o.coche !== false) { const u = (t % 9) / 9, x = Math.round(-50 + u * 420); if (x < 370) {
    const P = { k: hex('#0a0a14'), techo: hex('#c8a060'), carro: hex('#c88a3a'), carroS: hex('#8a5a28'), cromo: hex('#d8d4e4'), cristal: hex('#3a3456'), cristalL: hex('#8a7a9a'), faro: hex('#fff6c8'), piloto: hex('#e83a3a'), rueda: hex('#2a2a34'), nieve: hex('#f4f0f8'), nieveL: 0xffffffff };
    for (let y = 168; y < 180; y++) for (let k = 0; k < 30; k++) { const xx = x + 28 + k; if (a_b4(xx, y) < 0.3 - k / 120) R.pset(xx, y, a_mez(R.pget(xx, y), P.faro, 0.5)); }
    a_coche(R, x, 180, P, 1, true); } }
  a_nieve(R, t, 110, [0, 0, 319, 179], [2], { copo: hex('#f4f0f8'), copoS: hex('#b8a8c8') }, null);
}

// el escaparate de cerca: el cristal con la pirámide del libro, la nave que cuelga y los reflejos de la calle
function a_libCercaFijo(R) {
  const { rect, pset } = R;
  rect(0, 0, 319, 179, AB.verdeS);
  for (let x = 0; x < 272; x++) { const r = Math.floor(x / 10) & 1; for (let y = 0; y < 10; y++) pset(x, y, r ? AB.verdeS : a_mez(AB.verde, AB.verdeS, 0.3)); if (x % 10 < 7) pset(x, 10, r ? AB.verdeS : AB.verde); if (x % 10 === 3) pset(x, 11, AB.verde); }
  for (let y = 0; y < 50; y++) for (let x = 272; x < 320; x++) pset(x, y, h(x, y, 920) < 0.1 ? AB.verde : AB.verdeS);
  rect(6, 14, 304, 152, AB.oroS); rect(8, 16, 302, 150, AB.calidoL);
  for (let y = 16; y <= 150; y++) for (let x = 8; x <= 302; x++) if (((x + y) & 3) === 0) pset(x, y, AB.calido);
  // los estantes del fondo, llenos de libros
  for (const y of [42, 70, 98]) { rect(8, y, 302, y + 2, hex('#a8743e')); rect(8, y + 3, 302, y + 3, hex('#7a4a2a')); a_libros(R, 10, 300, y - 1, 22, y * 3); }
  // la grada con la pirámide del libro de frente (portadas con la nave dorada) y las pilas de lomos a los lados
  rect(8, 136, 302, 150, hex('#8a2a2a')); rect(8, 136, 302, 136, hex('#c84a4a')); rect(60, 124, 250, 136, hex('#7a2428')); rect(60, 124, 250, 124, hex('#b8444a'));
  for (let f = 0; f < 4; f++) for (let i = 0; i <= 3 - f; i++) a_portada(R, 104 + f * 13 + i * 26, 100 - f * 26, 24, 26);
  a_pilaLomos(R, 26, 135, 9, 30); a_pilaLomos(R, 254, 135, 8, 30); a_pilaLomos(R, 64, 123, 5, 26); a_pilaLomos(R, 222, 123, 5, 26);
  for (const x of [44, 268]) { rect(x - 8, 108, x + 8, 120, hex('#f4ecd8')); rect(x - 8, 108, x + 8, 108, 0xffffffff); for (const [dx, dy] of [[0, -3], [-1, -2], [0, -2], [1, -2], [-3, -1], [-2, -1], [-1, -1], [0, -1], [1, -1], [2, -1], [3, -1], [-1, 0], [0, 0], [1, 0], [-2, 1], [2, 1]]) pset(x + dx, 114 + dx * 0 + dy, AB.oroS); rect(x, 121, x, 124, hex('#a8743e')); }
  // el alféizar nevado y la acera
  rect(0, 152, 319, 158, hex('#c8c0b0')); rect(0, 152, 319, 152, 0xffffffff); for (let x = 0; x < 320; x++) { const g = 1 + Math.round(h(x >> 1, 7, 921) * 3); rect(x, 152 - g, x, 152, hex('#f4f0f8')); }
  for (let y = 159; y < 180; y++) for (let x = 0; x < 320; x++) { const j = (y - 159) % 6 === 0 || ((x + Math.floor((y - 159) / 6) * 10) % 20 === 0); pset(x, y, j ? hex('#6a6478') : (h(x, y, 922) < 0.07 ? hex('#a8a0b8') : hex('#8a8498'))); }
  for (let y = 159; y < 180; y++) for (let x = 0; x < 320; x++) if (a_b4(x, y) < 0.35 - (y - 159) / 60) pset(x, y, a_mez(R.pget(x, y), AB.calido, 0.35));
}

// el escaparate de cerca en cada fotograma: la guirnalda, la nave que gira, los reflejos de la calle, el vaho y la nieve
function a_libCerca(R, t, o) {
  a_fijo(R, 'lib_c', () => a_libCercaFijo(R));
  // la guirnalda de bombillas que titila y la nave de cartón dorada que cuelga y gira despacio
  R.recorte([8, 16, 302, 150]);
  for (let i = 0; i < 24; i++) { const x = 14 + i * 12, y = 20 + Math.round(Math.sin(i * 0.52) * 3 + 3); R.pset(x, y - 1, hex('#5a4a3a')); const on = (i + Math.floor(t * 3)) % 3; R.disco(x, y + 1, 1.4, [hex('#ff6a4a'), hex('#ffe060'), hex('#6ad0ff')][i % 3]); if (on === 0) R.pset(x, y + 1, 0xffffffff); }
  { const gx = 156, gy = 32 + Math.round(Math.sin(t * 0.8) * 1.5), an = t * 0.9, w = Math.round(Math.abs(Math.cos(an)) * 20) + 6; R.linea(gx - 10, 16, gx - 8, gy - 2, hex('#5a4a3a')); R.linea(gx + 10, 16, gx + 8, gy - 2, hex('#5a4a3a'));
    R.disco(gx, gy - 1, 5, AB.oro); R.disco(gx - 1, gy - 2, 3, hex('#fff4c0')); R.rect(gx - w, gy + 1, gx + w, gy + 3, AB.oro); R.rect(gx - w + 2, gy + 4, gx + w - 2, gy + 5, AB.oroS); R.rect(gx - w, gy + 1, gx + w, gy + 1, hex('#fff0b0'));
    for (let k = 0; k < 4; k++) { const x = Math.round(gx + Math.cos(an + k * 1.57) * (w - 3)); if (Math.sin(an + k * 1.57) > 0) R.pset(x, gy + 2, Math.sin(t * 6 + k) > 0 ? hex('#ff6a4a') : hex('#6ad0ff')); } }
  R.recorte(null);
  // el cristal: la calle reflejada (las siluetas que pasan, la farola de enfrente), el reflejo en diagonal, el vaho de
  // los bordes y los copos que caen por delante
  for (let k = 0; k < 3; k++) { const x = Math.round(((t * (8 + k * 3) + k * 120) % 380) - 30), y0 = 108 + k * 4; for (let y = y0; y < 150; y++) for (let dx = -4; dx <= 4; dx++) { const xx = x + dx, ancho = y < y0 + 7 ? 2.5 : 4; if (Math.abs(dx) > ancho || xx < 8 || xx > 302) continue; if (a_b4(xx, y) < 0.5) R.pset(xx, y, a_mez(R.pget(xx, y), hex('#2a2440'), 0.4)); } }
  for (let y = 16; y <= 150; y++) for (let x = 8; x <= 302; x++) { const e = Math.min(x - 8, 302 - x, y - 16, 150 - y), d = ((x - 8) - (150 - y) * 0.6 + 400) % 140; if (e < 6 && a_b4(x, y) < (6 - e) / 9) R.pset(x, y, a_mez(R.pget(x, y), 0xffffffff, 0.5)); if ((d < 8 || (d > 14 && d < 17)) && a_b4(x, y) < 0.35) R.pset(x, y, a_mez(R.pget(x, y), 0xffffffff, 0.35)); }
  a_nieve(R, t, 120, [0, 0, 319, 179], [0, 1, 2], { copo: hex('#f4f0f8'), copoS: hex('#c8b8d8') }, null);
  return { suelo: 176, libre: [20, 300], escaparate: [8, 16, 302, 150], libro: [143, 22, 167, 48] };
}

const AP = pal({ cesped: '#5aa84a', cespedS: '#3e8a3a', cespedL: '#8ac86a', camino: '#e0d0b0', caminoS: '#c0ac88', losa: '#d8d0c0', losaS: '#a8a090', cupula: '#f4f4f0', cupulaS: '#b8c0c8', cupulaL: '#ffffff', cristal: '#6ab0d8', cristalS: '#3a7aa8', cristalL: '#c8ecff', bronce: '#a8743e', broncS: '#7a4e28' });

// el búfer del parque: cielo, sol, Alpes, lago, césped, caminos, parterres, la cúpula, la pirámide, la torre, el
// pabellón, los árboles y la plaza con sus bancos
function a_parqueFijo(R) {
  const { rect, pset, poligono, linea } = R, P = A_EXT.dia;
  a_grad(R, 0, 0, 319, 100, [P.cielo0, P.cielo1, P.cielo2, P.cielo3, P.cielo4, P.cielo5]);
  R.halo(246, 26, 20, [P.haloS, P.halo], 1.1); R.disco(246, 26, 8, P.lunaS); R.disco(246, 26, 6.5, P.luna);
  const VER = { nieveL: P.nieveL, nieveL2: P.nieveL2, nieve: P.nieve, nieveS: P.nieveS, nieveS2: P.nieveS2, roca: P.roca, rocaS: P.rocaS, bosque: hex('#3a7a4a'), bosqueS: hex('#2a6a3a'), bosqueL: hex('#5a9a5a') };
  a_cordillera(R, [[-10, 70], [30, 50], [70, 62], [110, 44], [150, 60], [190, 52], [230, 66], [270, 56], [330, 70]], 110, VER, 960, 66);
  a_cordillera(R, [[-10, 96], [40, 80], [90, 92], [140, 78], [200, 88], [250, 76], [330, 90]], 120, { ...VER, nieveL: hex('#6aa85a'), nieveL2: hex('#5a9a4a'), nieve: hex('#4a8a3e'), nieveS: hex('#3a7a36'), nieveS2: hex('#3a7a36'), roca: hex('#6a7a5a'), rocaS: hex('#4a5a3e') }, 961, 84);
  // el lago con su orilla
  for (let y = 104; y < 112; y++) for (let x = 0; x < 320; x++) pset(x, y, y === 104 ? hex('#a8d8f0') : (h(x >> 2, y, 962) < 0.2 ? hex('#5a9ad0') : hex('#4a8ac8')));
  // el césped del parque, los caminos y los parterres
  for (let y = 112; y < 150; y++) for (let x = 0; x < 320; x++) { const g = h(x >> 1, y, 963); pset(x, y, g < 0.12 ? AP.cespedS : g > 0.9 ? AP.cespedL : AP.cesped); }
  poligono([[140, 150], [180, 150], [168, 132], [152, 132]], AP.camino); poligono([[0, 140], [320, 136], [320, 142], [0, 146]], AP.camino); for (let x = 0; x < 320; x += 3) pset(x, 141 + Math.round(-x * 0.012), AP.caminoS);
  for (const [x, y, c] of [[30, 146, hex('#e84a6a')], [110, 147, hex('#f8d040')], [214, 146, hex('#e84a6a')], [290, 145, hex('#a86ae8')]]) for (let i = 0; i < 14; i++) pset(x + Math.round(h(i, 1, 964) * 16), y + Math.round(h(i, 2, 964) * 3), (i & 1) ? c : AP.cespedL);
  // la cúpula geodésica (facetas triangulares con luz y sombra)
  { const cx = 80, b = 134, r = 40; for (let y = b - r; y <= b; y++) for (let x = cx - r; x <= cx + r; x++) { const d = Math.hypot(x - cx, (y - b) * 1.05); if (d > r) continue; const u = (x - cx) / r, v = (b - y) / r, fa = (Math.floor((Math.atan2(b - y, x - cx)) * 4) + Math.floor(d / 8)) & 1;
      let c = u > 0.25 ? AP.cupulaL : u < -0.45 ? AP.cupulaS : AP.cupula; if (fa && c !== AP.cupulaL) c = a_mez(c, AP.cupulaS, 0.3); if ((Math.round(d) % 8 === 0) || (Math.round(Math.atan2(b - y, x - cx) * 12) % 3 === 0 && h(x, y, 965) < 0.5)) c = AP.cupulaS; pset(x, y, c); }
    rect(cx - r - 2, b, cx + r + 2, b + 2, AP.losaS); rect(cx - 6, b - 12, cx + 6, b, hex('#3a5a7a')); rect(cx - 5, b - 11, cx + 5, b - 1, AP.cristal); rect(cx, b - 11, cx, b - 1, hex('#3a5a7a')); }
  // la pirámide de cristal (cara de luz y cara de sombra, la retícula y el reflejo del cielo)
  { const cx = 188, b = 134, w = 34, top = 86; poligono([[cx - w, b], [cx, top], [cx, b]], (x, y) => (((x - cx) * 2 + y) % 6 === 0 || y % 6 === 0 ? AP.cristalS : (h(x >> 2, y >> 2, 966) < 0.15 ? AP.cristalL : AP.cristal))); poligono([[cx, top], [cx + w, b], [cx, b]], (x, y) => (((x - cx) * 2 - y + 600) % 6 === 0 || y % 6 === 0 ? hex('#2a5a88') : AP.cristalS)); linea(cx, top, cx, b, AP.cristalL); rect(cx - w - 2, b, cx + w + 2, b + 2, AP.losaS); }
  // la torre de bronce con el mirador y el pabellón cúbico
  rect(240, 72, 258, 134, AP.bronce); rect(240, 72, 244, 134, hex('#c8945a')); rect(254, 72, 258, 134, AP.broncS); for (let y = 78; y < 134; y += 8) rect(240, y, 258, y, AP.broncS); rect(236, 66, 262, 72, AP.cupula); rect(236, 66, 262, 66, AP.cupulaL); rect(238, 68, 260, 70, AP.cristal);
  rect(264, 104, 316, 134, hex('#e8e4dc')); rect(264, 104, 316, 106, AP.cupulaL); for (let x = 268; x < 314; x += 8) rect(x, 110, x + 5, 130, AP.cristal); rect(264, 134, 316, 136, AP.losaS);
  // árboles redondos de parque
  for (const [x, b, r] of [[16, 138, 10], [128, 132, 8], [226, 136, 9], [306, 142, 10]]) { rect(x - 1, b - r, x + 1, b, hex('#6a4a2a')); R.disco(x, b - r - 4, r, hex('#2a6a3a')); R.disco(x - 2, b - r - 6, r * 0.7, hex('#3e8a3e')); R.disco(x - 3, b - r - 8, r * 0.35, hex('#6aa85a')); a_sombra(R, x + 3, b, r, 1, 0.3); }
  // la plaza de delante: losas grises con su junta y dos bancos
  for (let y = 150; y < 180; y++) for (let x = 0; x < 320; x++) { const f = Math.floor((y - 150) / (4 + (y - 150) / 6)), w = 18 + (y - 150) * 0.6, j = ((x + f * 9) % Math.round(w)) < 1 || (y - 150) % Math.round(4 + (y - 150) / 6) === 0; pset(x, y, j ? AP.losaS : (h(x >> 2, y, 967) < 0.1 ? hex('#e8e0d0') : AP.losa)); }
  rect(0, 149, 319, 149, AP.cespedS);
  for (const x of [40, 270]) { rect(x - 12, 160, x + 12, 162, hex('#8a5a32')); rect(x - 12, 156, x + 12, 157, hex('#8a5a32')); rect(x - 11, 163, x - 10, 168, hex('#3a3a3a')); rect(x + 10, 163, x + 11, 168, hex('#3a3a3a')); a_sombra(R, x, 169, 13, 1, 0.3); }
}

// el parque en cada fotograma: nubes, pájaros, brillos del lago, banderas lisas, la fuente y los visitantes
function a_parque(R, t, o) {
  a_fijo(R, 'parque_g', () => a_parqueFijo(R));
  const P = A_EXT.dia;
  for (const [k, v, y, w] of [[0, 1.5, 22, 26], [1, 3, 36, 18], [2, 5, 52, 14]]) for (let i = 0; i < 2; i++) { const x = ((h(i, k, 970) * 380 + t * v) % 400) - 40; a_nube(R, x, y + i * 4, w, [P.nubeS, P.nubeM, P.nubeL], 1, (xx, yy) => yy > 16 && yy < 70 && !(xx >= 272 && yy <= 48) && !(xx >= 16 && xx <= 174 && yy <= 20)); }
  a_pajaros(R, t, 4, 34);
  // el agua del lago que brilla, las banderas lisas que ondean, la fuente y los visitantes pequeños
  for (let i = 0; i < 14; i++) { const x = Math.round((h(i, 1, 971) * 320 + t * 4) % 320), y = 105 + Math.round(h(i, 2, 971) * 6); if (Math.sin(t * 3 + i) > 0.6) R.rect(x, y, x + 2, y, hex('#e8f6ff')); }
  for (const [k, x] of [130, 150, 232].entries()) { R.rect(x, 104, x, 128, hex('#8a8a92')); for (let i = 0; i < 8; i++) { const dy = Math.round(Math.sin(t * 5 - i * 0.7 + k) * (i / 8) * 1.5); R.rect(x + 1 + i, 104 + dy, x + 1 + i, 106 + dy, [hex('#e84a3a'), hex('#3a8ae8'), hex('#f8c030')][k]); R.rect(x + 1 + i, 107 + dy, x + 1 + i, 108 + dy, hex('#f4f4f0')); } }
  { const fx = 160, fy = 150; R.rect(fx - 10, fy - 3, fx + 10, fy, hex('#a8a8b0')); R.rect(fx - 9, fy - 3, fx + 9, fy - 2, hex('#6ab0e8')); for (let k = 0; k < 9; k++) { const u = ((t * 1.4 + k / 9) % 1), an = -1.57 + (k - 4) * 0.12; R.pset(Math.round(fx + Math.cos(an) * u * 10), Math.round(fy - 4 - Math.sin(-an) * u * 14 + u * u * 12), u < 0.5 ? 0xffffffff : hex('#a8d8ff')); } }
  for (let k = 0; k < 6; k++) { const u = ((t * 0.04 + h(k, 1, 972)) % 1), x = Math.round(k & 1 ? 320 - u * 340 : u * 340 - 20), y = 138 + (k % 3); const c = [hex('#e84a3a'), hex('#3a6ac8'), hex('#f8c030'), hex('#3a9a5a'), hex('#e87aa8'), hex('#f4f4f0')][k];
    R.rect(x, y - 5, x + 1, y - 2, c); R.rect(x, y - 7, x + 1, y - 6, hex('#e8b890')); R.pset(x + (Math.floor(t * 4 + k) % 2), y - 1, hex('#3a3a4a')); R.pset(x + 1 - (Math.floor(t * 4 + k) % 2), y - 1, hex('#3a3a4a')); }
  return { suelo: 166, libre: [20, 300], cupula: [80, 94], piramide: [188, 86], sol: [246, 26] };
}

// la estantería con el libro de lomo dorado
function a_estanteCercaFijo(R) {
  const { rect, pset, poligono } = R;
  a_papel(R, 0, 0, 319, 168, hex('#d8c8a8'), hex('#c4b490'), hex('#e8dcc0'), 12, 41);
  for (let y = 0; y < 50; y++) for (let x = 270; x < 320; x++) if (a_b4(x, y) < 0.6) pset(x, y, a_mez(R.pget(x, y), hex('#d8c8a8'), 0.7));
  a_tarima(R, 0, 168, 319, 179, hex('#8a5a32'), hex('#6a4224'), hex('#b07a48'), hex('#4a2a14'), 41);
  // el mueble: los costados, el copete, cinco baldas llenas de libros y algunos objetos
  rect(10, 16, 266, 168, hex('#4a2a14')); rect(14, 20, 262, 164, hex('#2a180c')); rect(8, 12, 268, 18, hex('#7a4a2a')); rect(8, 12, 268, 12, hex('#a87a4a')); rect(10, 160, 266, 168, hex('#5a3420'));
  for (let i = 0; i < 5; i++) { const yb = 46 + i * 28; rect(14, yb, 262, yb + 2, hex('#8a5a32')); rect(14, yb, 262, yb, hex('#b07a48')); rect(14, yb + 3, 262, yb + 3, hex('#3a2010')); a_libros(R, 16, 260, yb - 1, 24, 50 + i * 13); }
  rect(10, 16, 13, 168, hex('#7a4a2a')); rect(263, 16, 266, 168, hex('#5a3420')); rect(10, 16, 10, 168, hex('#a87a4a'));
  // los objetos de las baldas: un globo, una maqueta de cohete, una planta, unos sujetalibros
  rect(30, 30, 46, 45, hex('#2a180c')); R.disco(38, 36, 6, hex('#3a6aa8')); for (let y = 31; y < 42; y++) for (let x = 33; x < 44; x++) if (Math.hypot(x - 38, y - 36) < 5.5 && h(x >> 1, y >> 1, 980) < 0.4) pset(x, y, hex('#6a9a4a')); rect(36, 42, 40, 45, hex('#c8a040'));
  rect(220, 88, 240, 101, hex('#2a180c')); rect(229, 86, 231, 100, hex('#e8e4dc')); poligono([[228, 86], [230, 80], [232, 86]], hex('#c83a3a')); rect(227, 96, 233, 100, hex('#c83a3a')); rect(229, 100, 231, 101, hex('#8a8a92'));
  rect(110, 116, 134, 129, hex('#2a180c')); a_planta(R, 122, 129, 12, 0, hex('#a8582a'));
  rect(146, 60, 176, 73, hex('#2a180c'));
}

// la estantería en cada fotograma: el libro de lomo dorado con su destello, el polvo en el rayo de sol y el reloj
function a_estanteCerca(R, t, o) {
  a_fijo(R, 'parque_c', () => a_estanteCercaFijo(R));
  // el libro de lomo dorado en el centro de la balda del medio, con sus nervios, la nave en pequeño y el destello que
  // lo recorre cada pocos segundos
  const x0 = 150, x1 = 158, y0 = 74, y1 = 101, O = hex('#e8c060'), OS = hex('#a8803a'), OL = hex('#fff4c0');
  R.halo((x0 + x1) / 2, (y0 + y1) / 2, 18, [hex('#5a3a18'), hex('#7a5a28')], 0.5 + Math.sin(t * 2) * 0.08);
  R.rect(x0 - 1, y0 - 1, x1 + 1, y1, hex('#2a180c')); R.rect(x0, y0, x1, y1, O); R.rect(x0, y0, x0, y1, OL); R.rect(x1, y0, x1, y1, OS);
  for (const y of [y0 + 3, y0 + 6, y1 - 6, y1 - 3]) R.rect(x0, y, x1, y, OS);
  R.rect(x0 + 2, y0 + 12, x1 - 2, y0 + 13, hex('#1e2a5a')); R.rect(x0 + 3, y0 + 11, x1 - 3, y0 + 11, hex('#1e2a5a')); R.pset((x0 + x1) >> 1, y0 + 10, hex('#1e2a5a'));
  { const u = (t % 3.2) / 0.8; if (u < 1) { const y = Math.round(y1 - u * (y1 - y0)); for (let k = 0; k < 3; k++) R.rect(x0, y + k, x1, y + k, k === 1 ? 0xffffffff : OL); } else if (u < 1.4) { R.pset(x1 + 2, y0 - 2, 0xffffffff); R.pset(x1 + 1, y0 - 2, OL); R.pset(x1 + 3, y0 - 2, OL); R.pset(x1 + 2, y0 - 3, OL); R.pset(x1 + 2, y0 - 1, OL); } }
  // el rayo de sol de la izquierda con el polvo que flota
  for (let i = 0; i < 16; i++) { const u = (h(i, 1, 981) + t * 0.03) % 1, x = Math.round(20 + u * 120 + Math.sin(t * 0.6 + i) * 3), y = Math.round(24 + h(i, 2, 981) * 120 - u * 20); if (Math.sin(t * 1.4 + i * 2) > -0.2) R.pset(x, y, hex('#fff8e0')); }
  // el reloj de sobremesa sin números (balda de arriba)
  a_reloj(R, 161, 66, 4.5, t, hex('#c8a040'));
  return { suelo: 176, libre: [272, 312], libro: [x0, y0, x1, y1], estante: [10, 16, 266, 168] };
}

// las vistas por encuadre y cámara
const A_VISTAS = {
  exterior: { general: a_extGeneral, cerca: a_extCerca },
  comedor: { general: a_comedor, cerca: a_comedorCerca },
  oficina: { general: a_oficina, cerca: a_oficinaCerca },
  vestibulo: { general: a_vestibulo, cerca: a_vestCerca },
  celda: { general: a_celda, cerca: a_celdaCerca },
  libreria: { general: a_libreria, cerca: a_libCerca },
  parque: { general: a_parque, cerca: a_estanteCerca },
};

// lo que va por delante de los personajes, por vista
const A_DELANTE = { exterior_general: a_extGeneralDelante, exterior_cerca: a_extCercaDelante, comedor_general: a_comedorDelante, vestibulo_general: a_vestDelante, celda_general: a_celdaDelante, libreria_general: a_libDelante };

// exterior general: el escritorio y la máquina tras el cristal de la oficina (por delante del gerente), el parteluz y el
// reflejo del cristal, el coche aparcado en la calzada y los copos de cerca
function a_extGeneralDelante(R, t, o) {
  const dia = o.hora === 'dia', P = A_EXT[dia ? 'dia' : 'noche'], { rect, pset, linea } = R, [a, b, c, d] = A_H.ofi;
  rect(a, d - 4, c, d, hex('#6a3e22')); rect(a, d - 4, c, d - 4, hex('#9a6a3e')); rect(a + 2, d - 2, c - 2, d - 2, hex('#4e2c18'));
  // la máquina de escribir sobre la mesa, con su hoja y el carro que avanza
  { const mx = 223, my = d - 5, car = Math.round(((t * 1.2) % 4) * 1.5); rect(mx - 6, my - 3, mx + 5, my, hex('#3a4a4a')); rect(mx - 6, my - 3, mx + 5, my - 3, hex('#6a7a7a')); rect(mx - 4 + car - 3, my - 7, mx + 2 + car - 3, my - 4, hex('#f4f0e4')); rect(mx - 8 + car - 3, my - 4, mx + 6 + car - 3, my - 4, hex('#1a1a1a')); }
  R.halo(c - 6, d - 11, 7, [hex('#ffe0a0'), hex('#fff0c8')], 0.5); rect(c - 8, d - 12, c - 4, d - 10, hex('#2a8a5a')); rect(c - 6, d - 9, c - 6, d - 6, hex('#c8a040'));
  rect(a, b + 7, c, b + 7, P.maderaFS); rect(a + 8, b, a + 8, d, P.maderaFS); rect(c - 8, b, c - 8, d, P.maderaFS);
  for (let k = 0; k < 7; k++) { pset(a + 2 + k, d - 8 - k * 2, a_mez(R.pget(a + 2 + k, d - 8 - k * 2), 0xffffffff, 0.35)); pset(c - 12 + k, b + 14 - k, a_mez(R.pget(c - 12 + k, b + 14 - k), 0xffffffff, 0.3)); }
  rect(a - 3, d + 1, c + 3, d + 1, P.tejaNL);
  // el coche de los sesenta, aparcado con nieve encima
  a_coche(R, 98, 178, { k: hex('#0a0a14'), techo: dia ? hex('#e8e0cc') : hex('#8a8aa0'), carro: dia ? hex('#a83a32') : hex('#5a2a3a'), carroS: dia ? hex('#7a2a24') : hex('#3e1e2c'), cromo: dia ? hex('#e8ecf4') : hex('#9aa4c4'), cristal: dia ? hex('#7aa0d0') : hex('#2a3456'), cristalL: dia ? hex('#d8ecff') : hex('#5a6a9a'), faro: hex('#fff0c0'), piloto: hex('#c83a3a'), rueda: hex('#2a2a34'), nieve: P.pNieve, nieveL: P.pNieveL }, -1);
  // los copos de cerca, grandes, por delante de todo
  if (!dia) a_nieve(R, t, 120, [0, 0, 319, 179], [2], P, a_luzCopo(P));
}

// el tramado de Bayer 4 × 4 (0–1) para los degradados y las transparencias
const g_B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

const g_b4 = (x, y) => (g_B4[(y & 3) * 4 + (x & 3)] + 0.5) / 16;

// mezcla de dos colores (u 0–1)
const g_mez = (a, b, u) => { const r = (a & 255) + ((b & 255) - (a & 255)) * u, g = ((a >> 8) & 255) + (((b >> 8) & 255) - ((a >> 8) & 255)) * u, bl = ((a >> 16) & 255) + (((b >> 16) & 255) - ((a >> 16) & 255)) * u; return (0xff000000 | (Math.round(bl) << 16) | (Math.round(g) << 8) | Math.round(r)) >>> 0; };

// los fondos fijos y las capas de cada lienzo: se pintan una vez y se copian en cada fotograma
const g_CACHE = new WeakMap();

const g_VACIO = 0x01020304;

// un fondo fijo de pantalla entera: lo pinta la primera vez y luego lo copia entero (rápido)
function g_fijo(R, clave, dibuja) {
  let m = g_CACHE.get(R); if (!m) g_CACHE.set(R, (m = {}));
  if (!m[clave]) { const b = R.nuevo(), prev = R.usar(b); dibuja(); R.usar(prev); m[clave] = b; }
  R.copiar(m[clave]); return m[clave];
}

// una capa con huecos (lo no pintado queda transparente): la pinta una vez y la pega encima en la caja [x0, y0, x1, y1],
// desplazada (dx, dy)
function g_capa(R, clave, dibuja, caja = [0, 0, 319, 179], dx = 0, dy = 0) {
  let m = g_CACHE.get(R); if (!m) g_CACHE.set(R, (m = {}));
  if (!m[clave]) { const b = R.nuevo(); b.fill(g_VACIO); const prev = R.usar(b); dibuja(); R.usar(prev); m[clave] = b; }
  const b = m[clave], D = R.buf, [x0, y0, x1, y1] = caja;
  for (let y = y0; y <= y1; y++) { const yy = y + dy; if (yy < 0 || yy > 179) continue;
    for (let x = x0; x <= x1; x++) { const c = b[y * 320 + x], xx = x + dx; if (c !== g_VACIO && xx >= 0 && xx < 320) D[yy * 320 + xx] = c; } }
}

// degradado tramado entre una lista de colores, de y0 a y1 (curva > 1: los tonos de abajo se aprietan junto al horizonte)
function g_degradado(R, y0, y1, cols, k = 0, curva = 1, x0 = 0, x1 = 319) {
  const n = cols.length - 1;
  for (let y = y0; y <= y1; y++) { const v = Math.pow((y - y0) / Math.max(1, y1 - y0), curva) * n, i = Math.min(n - 1, Math.floor(v)), f = v - i;
    for (let x = x0; x <= x1; x++) R.pset(x, y, f + (h(x >> 1, y >> 1, k) - 0.5) * 0.18 > g_b4(x, y) ? cols[i + 1] : cols[i]); }
}

// el cielo de noche en el búfer: degradado tramado, la Vía Láctea en diagonal, estrellas (algunas en cruz) y la luna con
// su halo (luna: [x, y, r] o null; creciente: la parte en sombra, 0–1)
function g_cieloNoche(R, hor, cols, k, luna, creciente = 0) {
  g_degradado(R, 0, hor, cols, k, 1.15);
  const via = hex('#2a3460'), viaL = hex('#46508a');
  for (let y = 0; y < hor - 6; y++) for (let x = 0; x < 320; x++) { const d = (x * 0.42 + y - 92) / 20, g = Math.exp(-d * d) * (1 - y / hor);
    const r = h(x, y, k + 3); if (r < g * 0.35) R.pset(x, y, r < g * 0.07 ? viaL : via); }
  for (let i = 0; i < 150; i++) { const x = Math.floor(h(i, 1, k + 4) * 320), y = Math.floor(Math.pow(h(i, 2, k + 4), 1.4) * (hor - 8)), b = h(i, 3, k + 4);
    R.pset(x, y, b > 0.85 ? hex('#ffffff') : b > 0.5 ? hex('#b8c4e8') : hex('#6a76a8'));
    if (b > 0.96) { const c = hex('#8a96c8'); R.pset(x - 1, y, c); R.pset(x + 1, y, c); R.pset(x, y - 1, c); R.pset(x, y + 1, c); } }
  if (luna) { const [lx, ly, lr] = luna;
    R.halo(lx, ly, lr * 3.4, [cols[2], hex('#3a4a7a'), hex('#5a6a9a')], 1.1);
    R.disco(lx, ly, lr, (x, y) => { const dx = x + 0.5 - lx, dy = y + 0.5 - ly; if (creciente && Math.hypot(dx - lr * creciente * 1.1, dy + 1) < lr) return R.pget(x, y);
      return dx + dy < -lr * 0.6 ? hex('#fffaf0') : h(x, y, 9) < 0.18 ? hex('#c8c8c0') : hex('#ecead8'); });
    if (!creciente) { R.disco(lx + 2, ly - 1, 1.6, hex('#c8c6b8')); R.disco(lx - 2, ly + 2, 1.2, hex('#d0cec0')); R.pset(lx + 1, ly + 3, hex('#c0beb0')); } }
}

// estrellas que titilan encima del búfer (un puñado cambia en cada instante)
function g_titilan(R, t, y1, k, n = 18) {
  for (let i = 0; i < n; i++) { const x = Math.floor(h(i, 11, k) * 320), y = Math.floor(h(i, 12, k) * y1), f = Math.sin(t * (1.5 + h(i, 13, k) * 3) + i * 2);
    if (f > 0.6) { R.pset(x, y, hex('#ffffff')); if (f > 0.93) { R.pset(x - 1, y, hex('#8a96c8')); R.pset(x + 1, y, hex('#8a96c8')); } } else if (f > 0) R.pset(x, y, hex('#7a86b8')); }
}

// una nube alargada de noche, de base plana y tres tonos (sombra abajo, cuerpo, el borde de luz arriba a la izquierda)
function g_nube(R, cx, cy, w, cols, k) {
  const m = Math.max(4, Math.round(w / 5)), B = [], base = Math.round(cy + w * 0.07);
  for (let i = 0; i < m; i++) { const f = i / (m - 1), r = w * (0.07 + 0.15 * h(i, k, 21)) * (1.25 - Math.abs(f - 0.5) * 1.3); B.push([cx - w / 2 + f * w + (h(i, k, 24) - 0.5) * 4, base - r * (0.3 + h(i, k, 22) * 0.5), r]); }
  const sin = (c) => (x, y) => (y > base + 1 ? R.pget(x, y) : c);
  for (const [x, y, r] of B) R.disco(x, y + 1.5, r, sin(cols[0]));
  for (const [x, y, r] of B) R.disco(x, y, r * 0.88, sin(cols[2]));
  for (const [x, y, r] of B) R.disco(x + r * 0.14, y + r * 0.3, r * 0.8, sin(cols[1]));
  for (let x = Math.round(cx - w / 2 - 4); x < cx + w / 2 + 6; x++) if (h(x, k, 23) < 0.55) R.pset(x, base + 2, cols[0]);
}

// las capas de nubes que pasan (cada capa: [y, ancho, velocidad px/s, cuántas, colores]); dir −1 hacia la izquierda
function g_nubes(R, t, capas, k, dir = -1) {
  capas.forEach(([y, w, v, n, cols], j) => { const L = 320 + w * 2;
    for (let i = 0; i < n; i++) { const x0 = h(i, j, k) * L + i * (L / n); const x = ((x0 + dir * t * v) % L + L) % L - w; g_nube(R, x, y + Math.round((h(i, j + 5, k) - 0.5) * 16), w * (0.55 + h(i, j + 9, k) * 0.9), cols, i + j * 7 + k); } });
}

// el valle del Rin desde el aire, de y0 (horizonte) a y1, en la franja x0–x1: campos de noche en perspectiva que pasan
// (vel), setos, el río que serpentea con el reflejo de la luna (lunaX), aldeas a oscuras y jirones de niebla
function g_valle(R, t, y0, y1, x0, x1, vel, lunaX, k) {
  const D = R.buf, campos = [hex('#121a1e'), hex('#162024'), hex('#1a2422'), hex('#141c24'), hex('#1c2420')];
  const agua = hex('#2a3a5c'), aguaL = hex('#9aaed8'), aguaB = hex('#c8d4f0'), orilla = hex('#0a0e12'), seto = hex('#0c1214'), niebla = hex('#3e4a6a'), nieblaL = hex('#5a6888'), bruma = hex('#2a3456');
  for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) { const d = (y - y0) / (y1 - y0), s = 0.3 + d * 1.2, wz = 22 / s;
    for (let x = x0; x <= x1; x++) { const wx = (x - 160) / s + t * vel;
      const cx = Math.floor(wx / 24), cz = Math.floor(wz * 1.4);
      let c = campos[Math.floor(h(cx, cz, k) * 5)];
      const fx = wx / 24 - cx; if (fx < 0.05 / s) c = seto;
      if (h(Math.floor(wx / 3), Math.floor(wz * 6), k + 1) < 0.08) c = seto;
      const rz = 34 + 12 * Math.sin(wx * 0.011) + 5 * Math.sin(wx * 0.034 + 1), dr = Math.abs(wz - rz);
      if (dr < 3) { c = agua; if (Math.abs(x - lunaX) < 8 + d * 22 && h(x >> 1, y, k + Math.floor(t * 5) % 4) < 0.45) c = h(x, y, 7) < 0.3 ? aguaB : aguaL; else if (h(x, y, k + 2) < 0.06) c = aguaL; }
      else if (dr < 3.8) c = orilla;
      const aldea = h(cx, Math.floor(wz / 5), k + 5) < 0.06 && fx > 0.3 && fx < 0.7;
      if (aldea && h(x >> 1, y, k + 6) < 0.5) c = (y & 1) ? hex('#2a3038') : hex('#3a4048');
      if (aldea && h(cx, 1, k + 7) < 0.4 && fx > 0.48 && fx < 0.52 && Math.sin(t * 2 + cx) > -0.6) c = hex('#c89a5a');
      const f = Math.sin(wx * 0.021 + t * 0.35) * 0.5 + Math.sin(wz * 0.4 + wx * 0.006) * 0.5;
      if (f > 0.25 && (f - 0.25) * 2.4 > g_b4(x, y)) c = f > 0.62 ? nieblaL : niebla;
      if (y - y0 < 3 && g_b4(x, y) < 0.6 - (y - y0) * 0.2) c = bruma;
      D[y * 320 + x] = c; } }
}

// una bola de luz naranja (foo fighter): halo tramado, cuerpo, núcleo claro; tiembla un poco
function g_bola(R, x, y, r, t, k) {
  const rr = r * (1 + Math.sin(t * 13 + k * 2) * 0.08);
  R.halo(x, y, rr * 3.4, [hex('#4a2a3a'), hex('#8a3a2a'), hex('#c8602a'), hex('#ff9a3a')], 1.15);
  R.disco(x, y, rr, hex('#ff9a3a')); R.disco(x - rr * 0.15, y - rr * 0.15, rr * 0.62, hex('#ffe0a0')); R.disco(x - rr * 0.2, y - rr * 0.2, Math.max(0.8, rr * 0.25), hex('#ffffff'));
}

// dónde está cada bola en el instante t (o.luces 0–1: van saliendo de una en una); [x, y, r] o null
function g_bolas(t, luces, base) {
  return [0, 1, 2].map((k) => { const s = Math.max(0, Math.min(1, (luces - k / 3) * 3)); if (s <= 0) return null;
    const [bx, by, sep, cae] = base; return [Math.round(bx + k * sep + Math.sin(t * 0.9 + k * 1.7) * 5), Math.round(by + k * cae + Math.sin(t * 1.7 + k * 2.3) * 4), (base[4] ?? 4.5) * s]; });
}

function g_cabina(R, t, o) {
  const luces = o.luces ?? 0;
  g_fijo(R, 'g_cabCielo', () => g_cieloNoche(R, 112, [hex('#070b1c'), hex('#0c1230'), hex('#121a40'), hex('#1a2450'), hex('#243062'), hex('#34406e')], 31, [236, 44, 7]));
  R.recorte([52, 22, 264, 150]);
  g_titilan(R, t, 100, 31);
  g_nubes(R, t, [[30, 46, 4, 3, [hex('#1c2448'), hex('#2a3460'), hex('#4a5a8a')]], [62, 38, 9, 3, [hex('#222a52'), hex('#323e6c'), hex('#5a6a9a')]], [92, 30, 16, 3, [hex('#283058'), hex('#3a4674'), hex('#6a7aa8')]]], 31);
  R.recorte(null);
  g_valle(R, t, 112, 150, 52, 264, 14, 236, 31);
  // el ala y el motor de este lado, abajo a la izquierda: el borde del ala, la góndola del motor, el escape y la hélice
  R.recorte([52, 22, 264, 150]);
  R.poligono([[52, 132], [150, 128], [176, 131], [176, 136], [52, 142]], hex('#121418')); R.linea(52, 132, 150, 128, hex('#4a5470')); R.linea(150, 128, 176, 131, hex('#3a4258'));
  for (let x = 60; x < 172; x += 14) R.pset(x, 134 - Math.round((x - 52) * 0.04), hex('#2a3040'));
  R.poligono([[78, 122], [112, 118], [126, 122], [126, 134], [80, 136]], hex('#16181e')); R.linea(78, 122, 112, 118, hex('#5a6680')); R.linea(112, 118, 126, 122, hex('#4a5470'));
  R.disco(127, 127, 6, hex('#1e2228')); R.disco(126, 126, 4, hex('#2a3040')); R.pset(124, 123, hex('#6a7690'));
  for (let i = 0; i < 4; i++) { const f = h(i, Math.floor(t * 14), 33); R.pset(84 - i * 2, 132 + (i & 1), f < 0.5 ? hex('#ff9a3a') : hex('#7a9aff')); if (f > 0.7) R.pset(82 - i * 2, 131, hex('#ffe0a0')); }
  for (let j = -9; j <= 9; j++) { const a = (t * 37 + j * 0.3) % 1; if (g_b4(132, 127 + j) < 0.4 + a * 0.2) R.pset(133 + (j & 1), 127 + j, hex('#3a4258')); }
  { const p = Math.round(Math.sin(t * 41) * 8); R.pset(133, 127 + p, hex('#8a96b0')); R.pset(134, 127 - p, hex('#6a7690')); }
  // las bolas naranjas, por la cristalera de la izquierda
  const bolas = g_bolas(t, luces, [76, 56, 36, 7, 4.5]);
  for (let k = 0; k < 3; k++) if (bolas[k]) g_bola(R, bolas[k][0], bolas[k][1], bolas[k][2], t, k);
  // reflejos en el cristal: dos franjas diagonales tenues
  for (const [x0, w] of [[150, 6], [214, 3]]) for (let y = 24; y < 110; y++) for (let i = 0; i < w; i++) { const x = x0 + i + Math.round((110 - y) * 0.35); if ((x + y) % 3 === 0) R.pset(x, y, g_mez(R.pget(x, y), hex('#8a9ac8'), 0.35)); }
  R.recorte(null);
  // el armazón, las paredes, la consola del radar, el panel y los respaldos (fijo)
  g_capa(R, 'g_cabEstructura', () => g_estructuraCabina(R));
  // lo que vive dentro: las agujas, los pilotos, la pantalla del radar, la lámpara roja
  const dial = [[234, 118], [250, 118], [266, 118], [282, 118], [234, 134], [250, 134], [266, 134], [282, 134]];
  dial.forEach(([cx, cy], i) => { const a = -2.2 + h(i, 1, 35) * 3.4 + Math.sin(t * (0.7 + i * 0.3) + i) * 0.12 + (i === 2 ? Math.sin(t * 9) * 0.05 : 0);
    R.linea(cx, cy, Math.round(cx + Math.cos(a) * 4), Math.round(cy + Math.sin(a) * 4), hex('#e8f0d8')); R.pset(cx, cy, hex('#c8a040')); });
  for (let i = 0; i < 7; i++) { const x = 230 + i * 9, on = Math.sin(t * (1.1 + i * 0.7) + i * 3) > 0.1; const c = [hex('#ff5a3a'), hex('#ffb040'), hex('#5ae87a')][i % 3];
    R.rect(x, 146, x + 1, 147, on ? c : g_mez(c, hex('#1e2018'), 0.7)); }
  g_radar(R, 143, 137, 8, t, luces);
  { const f = 0.6 + Math.sin(t * 3.1) * 0.15 + (h(Math.floor(t * 9), 1, 36) < 0.1 ? -0.3 : 0); R.disco(42, 30, 2, g_mez(hex('#5a1a14'), hex('#ff5a3a'), f));
    for (let j = 0; j < 14; j++) for (let i = -j; i <= j; i++) if ((i + j) % 2 === 0 && g_b4(42 + i, 33 + j) < (1 - j / 14) * f * 0.5) R.pset(42 + i, 33 + j, g_mez(R.pget(42 + i, 33 + j), hex('#a83a2a'), 0.4)); }
  // la luz naranja de las bolas tiñe los montantes que miran hacia ellas
  if (luces > 0) { const f = Math.min(1, luces * 1.5) * (0.75 + Math.sin(t * 13) * 0.25);
    for (const [x, ya, yb] of [[54, 30, 120], [121, 30, 120], [189, 40, 110], [55, 76, 77]]) for (let y = ya; y <= yb; y++) if (g_b4(x, y) < f * 0.8) R.pset(x, y, g_mez(R.pget(x, y), hex('#ff9a3a'), 0.6));
    for (let x = 54; x < 186; x++) if (g_b4(x, 78) < f * 0.6) R.pset(x, 78, g_mez(R.pget(x, 78), hex('#ff9a3a'), 0.5)); }
  return { encuadre: 'cabina', camara: 'general', suelo: 170, libre: [90, 230], asientos: { radarista: [110, 170], piloto: [190, 170] }, cristal: [52, 22, 264, 150], panel: [222, 100, 300, 156], radar: [143, 137], luna: [236, 44], horizonte: 112, luces: bolas };
}

// la pantalla verde del radar: los anillos, el barrido que gira y deja estela, y un eco que se enciende al pasar
function g_radar(R, cx, cy, r, t, luces = 0) {
  const a0 = t * 2.4;
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const d = Math.hypot(x, y); if (d > r) continue;
    let da = (a0 - Math.atan2(y, x)) % (Math.PI * 2); if (da < 0) da += Math.PI * 2;
    let c = hex('#0a2a14'); if (Math.abs(d - r * 0.5) < 0.5 || Math.abs(d - r + 0.5) < 0.5) c = hex('#1a5a2a');
    if (da < 1.4 && g_b4(cx + x, cy + y) < (1 - da / 1.4) * 0.9) c = da < 0.15 ? hex('#aaffc0') : hex('#3ac85a');
    R.pset(cx + x, cy + y, c); }
  R.pset(cx, cy, hex('#aaffc0'));
  for (const [an, rr] of [[0.8, 0.7], [3.6, 0.4]]) { let da = (a0 - an) % (Math.PI * 2); if (da < 0) da += Math.PI * 2; if (da < 2) { const x = Math.round(cx + Math.cos(an) * r * rr), y = Math.round(cy + Math.sin(an) * r * rr); R.pset(x, y, da < 0.7 ? hex('#ffffff') : hex('#6aff8a')); } }
}

// el armazón y el interior fijo de la cabina (en la capa con huecos: el cristal queda transparente)
function g_estructuraCabina(R) {
  const OL = hex('#3a4028'), OLs = hex('#2a2e1c'), OLl = hex('#566040'), OLd = hex('#1e2216'), REM = hex('#6a7450');
  const chapa = (x0, y0, x1, y1, base, k) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const n = h(x >> 1, y >> 1, k); R.pset(x, y, n < 0.12 ? OLs : n > 0.93 ? g_mez(base, OLl, 0.5) : base); } };
  // el techo (tranquilo: la barra del año y Atom van encima), el mamparo de atrás y el morro
  chapa(0, 0, 319, 21, hex('#1c1f16'), 41); for (let x = 4; x < 320; x += 12) { R.pset(x, 7, hex('#2a2e20')); R.pset(x + 6, 15, hex('#2a2e20')); }
  R.rect(0, 19, 319, 21, OLd);
  chapa(0, 22, 51, 179, OL, 42); chapa(265, 22, 319, 179, hex('#2e3422'), 43); chapa(0, 151, 319, 179, OL, 44);
  for (let j = 0; j < 14; j++) { const w = Math.round(14 - Math.sqrt(196 - (14 - j) * (14 - j))); R.rect(52, 22 + j, 52 + w, 22 + j, OL); R.rect(264 - w, 22 + j, 264, 22 + j, hex('#2e3422')); if (w > 0) { R.pset(53 + w, 22 + j, OLl); R.pset(263 - w, 22 + j, OLs); } }
  for (const x of [16, 34]) R.linea(x, 24, x, 150, OLs); for (let y = 26; y < 150; y += 8) { R.pset(4, y, REM); R.pset(30, y + 4, REM); R.pset(48, y, REM); }
  for (let y = 48; y < 150; y += 7) R.pset(268, y, REM);
  // la radio de esferas a la izquierda, la botella de oxígeno, los cables y la lámpara roja
  R.rect(5, 42, 41, 78, hex('#141412')); R.rect(6, 43, 40, 77, hex('#22221e')); for (let i = 0; i < 70; i++) R.pset(6 + Math.floor(h(i, 1, 45) * 35), 43 + Math.floor(h(i, 2, 45) * 35), hex('#2c2c26'));
  R.rect(6, 43, 40, 43, hex('#3a3a32'));
  for (const [cx, cy] of [[14, 54], [31, 54]]) { R.disco(cx, cy, 5, hex('#5a5a50')); R.disco(cx, cy, 4, hex('#1a2a20')); for (let a = 0; a < 6.28; a += 0.7) R.pset(Math.round(cx + Math.cos(a) * 3), Math.round(cy + Math.sin(a) * 3), hex('#5ad87a')); }
  for (const x of [10, 18, 26, 34]) { R.disco(x, 70, 2, hex('#3a3a34')); R.pset(x - 1, 69, hex('#7a7a6a')); }
  R.rect(8, 63, 38, 64, hex('#101010')); R.rect(9, 63, 22, 63, hex('#c8a040'));
  R.rect(12, 92, 23, 140, hex('#6a5a24')); R.rect(13, 92, 21, 140, hex('#a8903a')); R.rect(14, 92, 15, 140, hex('#d0b860')); R.rect(21, 92, 22, 140, hex('#7a6a2a'));
  R.disco(17, 92, 5, hex('#a8903a')); R.disco(16, 91, 3, hex('#d0b860')); R.rect(15, 84, 19, 88, hex('#5a5a50')); R.rect(11, 110, 24, 112, hex('#3a3a32')); R.rect(11, 126, 24, 128, hex('#3a3a32'));
  for (let i = 0; i < 40; i++) { const u = i / 39; R.pset(Math.round(19 + u * 26 + Math.sin(u * 9) * 2), Math.round(86 - Math.sin(u * 3.1) * 8 + u * 30), hex('#121210')); }
  for (let i = 0; i < 30; i++) { const u = i / 29; R.pset(Math.round(40 + u * 8), Math.round(78 + u * 70 + Math.sin(u * 6) * 3), hex('#1a1a16')); }
  R.rect(38, 26, 46, 28, hex('#2a2a22')); R.disco(42, 30, 3, hex('#3a1a14'));
  // el borde del cristal y los montantes del armazón, con luz, sombra y remaches
  const montante = (x0, x1, y0, y1) => { R.rect(x0, y0, x1, y1, OL); R.linea(x0, y0, x0, y1, OLl); R.linea(x1, y0, x1, y1, OLs); for (let y = y0 + 3; y < y1; y += 6) R.pset(Math.round((x0 + x1) / 2), y, REM); };
  montante(50, 53, 22, 150); montante(118, 120, 22, 150); montante(186, 188, 22, 150); montante(262, 265, 22, 150);
  R.rect(52, 22, 264, 24, OL); R.linea(52, 24, 264, 24, OLs); R.linea(52, 22, 264, 22, OLl); for (let x = 56; x < 262; x += 6) R.pset(x, 23, REM);
  R.rect(53, 76, 185, 77, OL); R.linea(53, 76, 185, 76, OLl); R.linea(53, 77, 185, 77, OLs);
  R.rect(121, 50, 185, 50, OLs); R.rect(189, 60, 261, 60, OLs);
  // el alféizar (detrás de los torsos) y el suelo de la cabina
  R.rect(52, 150, 264, 153, OLs); R.linea(52, 150, 264, 150, OLl);
  // la consola del radar del operador (x 128–158): la caja, la capucha alrededor de la pantalla y los mandos
  R.rect(127, 123, 159, 160, OLd); R.rect(128, 124, 158, 160, hex('#262a1e')); R.linea(128, 124, 158, 124, OLl);
  R.disco(143, 137, 12, hex('#16180f')); R.disco(143, 137, 10, hex('#3a3e30')); R.disco(143, 137, 9, hex('#0a1a10'));
  for (const x of [133, 141, 149]) { R.disco(x, 153, 2, hex('#4a4a40')); R.pset(x - 1, 152, hex('#8a8a7a')); }
  R.rect(131, 157, 155, 157, hex('#1a1c14'));
  // los respaldos blindados de los dos asientos, con su cabezal de cuero
  for (const x of [98, 178]) { R.rect(x, 140, x + 14, 168, hex('#22261a')); R.rect(x + 1, 141, x + 13, 168, hex('#30342a')); R.linea(x + 1, 141, x + 1, 168, hex('#4a4e3e')); R.linea(x + 1, 141, x + 13, 141, hex('#4a4e3e'));
    for (let y = 145; y < 168; y += 6) { R.pset(x + 3, y, hex('#5a6048')); R.pset(x + 11, y, hex('#5a6048')); }
    R.rect(x + 2, 134, x + 12, 141, hex('#3a2414')); R.rect(x + 3, 135, x + 11, 140, hex('#6a4426')); R.rect(x + 3, 135, x + 6, 136, hex('#8a6038')); for (const i of [5, 8]) R.linea(x + i, 136, x + i, 140, hex('#4a2e18')); }
  // el panel del piloto (x 222–300): la visera, la cara negra, ocho relojes de esfera verde, interruptores y el colimador
  R.poligono([[218, 104], [300, 96], [300, 104], [222, 110]], hex('#14160f')); R.linea(218, 104, 300, 96, hex('#4a5040'));
  R.rect(222, 108, 300, 156, hex('#1a1c14')); for (let i = 0; i < 260; i++) R.pset(222 + Math.floor(h(i, 3, 46) * 78), 108 + Math.floor(h(i, 4, 46) * 48), hex('#22241a'));
  R.linea(222, 108, 222, 156, hex('#3a3e30'));
  for (const [cx, cy] of [[234, 118], [250, 118], [266, 118], [282, 118], [234, 134], [250, 134], [266, 134], [282, 134]]) {
    R.disco(cx, cy, 6.5, hex('#0c0d08')); R.disco(cx, cy, 6, hex('#7a7e70')); R.disco(cx, cy, 5, hex('#0e2018'));
    for (let a = 0; a < 6.28; a += 0.52) R.pset(Math.round(cx + Math.cos(a) * 4.4), Math.round(cy + Math.sin(a) * 4.4), a < 1.5 ? hex('#e8a040') : hex('#5ad87a'));
    R.pset(cx - 3, cy - 5, hex('#c8ccb8')); R.pset(cx - 4, cy - 4, hex('#a8ac98')); }
  for (let i = 0; i < 9; i++) { const x = 228 + i * 8; R.rect(x, 150, x + 2, 152, hex('#3a3a32')); R.pset(x + 1, 149, hex('#b8b8a8')); }
  R.rect(236, 92, 246, 97, hex('#16180f')); R.rect(237, 93, 245, 96, hex('#2e3226')); R.linea(238, 91, 244, 85, hex('#9ab8b0')); R.linea(239, 91, 245, 85, hex('#6a8a88')); R.pset(241, 88, hex('#ff7a5a'));
  // el morro por dentro, a la derecha: cables y una caja (lo de arriba, tranquilo: ahí va Atom)
  R.rect(272, 58, 312, 92, hex('#1e2216')); R.rect(273, 59, 311, 91, hex('#2a2e20')); R.linea(273, 59, 311, 59, OLl); R.linea(273, 91, 311, 91, OLd);
  R.disco(286, 74, 9, hex('#14160f')); R.disco(286, 74, 8, hex('#5a5e50')); R.disco(286, 74, 7, hex('#0e1a14')); R.disco(286, 75, 5, hex('#c8b890')); R.disco(286, 76, 4, hex('#a8986e'));
  for (let i = -4; i <= 4; i += 2) R.pset(286 + i, 73, hex('#3a3a32')); R.linea(286, 70, 286, 78, hex('#c83a2a')); R.pset(283, 69, hex('#e8f0f0')); R.pset(284, 68, hex('#ffffff'));
  for (const y of [64, 84]) for (const x of [300, 306]) { R.disco(x, y, 2, hex('#3a3a32')); R.pset(x - 1, y - 1, hex('#9a9a8a')); }
  R.rect(298, 70, 308, 78, hex('#14160f')); R.rect(299, 71, 307, 77, hex('#3a2a1a')); R.rect(300, 72, 306, 72, hex('#5a4026'));
  // la tablilla de vuelo en el mamparo (papel con rayas, sin letras) y el extintor
  R.rect(24, 98, 46, 124, hex('#4a3a22')); R.rect(26, 100, 44, 123, hex('#e0d8bc')); R.rect(31, 96, 39, 100, hex('#9a9a8a')); R.rect(32, 97, 38, 99, hex('#5a5a50'));
  for (let y = 104; y < 121; y += 3) R.linea(28, y, 28 + 8 + Math.floor(h(y, 1, 48) * 8), y, hex('#8a8a90')); R.linea(30, 118, 40, 110, hex('#3a5aa8'));
  R.rect(6, 142, 13, 150, hex('#6a1a14')); R.rect(7, 142, 12, 150, hex('#a8281e')); R.rect(8, 142, 9, 150, hex('#d0483a')); R.rect(8, 139, 11, 141, hex('#2a2a22')); R.linea(11, 139, 15, 137, hex('#2a2a22'));
  for (let i = 0; i < 40; i++) { const u = i / 39; R.pset(Math.round(300 + Math.sin(u * 5) * 4), Math.round(88 + u * 60), hex('#141410')); }
}

// la pared de la cabina de este lado y el volante del piloto (por delante de los tripulantes)
function g_paredCabina(R, t) {
  const OL = hex('#3e4630'), OLs = hex('#2a2e1e'), OLl = hex('#6a7450'), REM = hex('#7a8460');
  for (let y = 167; y < 180; y++) for (let x = 0; x < 320; x++) { const n = h(x >> 1, y >> 1, 47); R.pset(x, y, n < 0.1 ? OLs : n > 0.94 ? hex('#4a5238') : OL); }
  R.rect(0, 165, 319, 166, OLl); R.rect(0, 167, 319, 168, hex('#525a3c')); R.rect(0, 169, 319, 169, OLs);
  for (let x = 3; x < 320; x += 7) R.pset(x, 167, REM);
  for (const x of [80, 160, 240]) { R.linea(x, 170, x, 179, OLs); R.linea(x + 1, 170, x + 1, 179, hex('#4a5238')); }
  for (let x = 6; x < 320; x += 10) R.pset(x, 176, REM);
  // el bolsillo del mapa con el mapa doblado (sin letras: colores y una línea de río)
  R.rect(30, 171, 66, 179, hex('#2e2414')); R.rect(31, 172, 65, 179, hex('#4a3a22')); R.rect(36, 168, 60, 174, hex('#d8ccaa')); R.rect(36, 168, 47, 174, hex('#c8bc98'));
  R.linea(38, 171, 58, 169, hex('#5a7aa8')); R.pset(44, 170, hex('#8aa070')); R.rect(31, 172, 65, 172, hex('#6a5434'));
  // la linterna en su pinza
  R.rect(286, 170, 304, 174, hex('#1a1c16')); R.rect(287, 171, 303, 173, hex('#3a3e34')); R.rect(304, 169, 307, 175, hex('#5a5a50')); R.rect(287, 171, 300, 171, hex('#6a6e60'));
  R.rect(292, 168, 294, 176, hex('#2a2a22'));
  // el volante: la columna desde el suelo y el puño en «U» con sus empuñaduras
  R.rect(212, 152, 214, 179, hex('#14160f')); R.linea(212, 152, 212, 179, hex('#3a3e30'));
  R.rect(206, 148, 220, 150, hex('#14160f')); R.linea(206, 148, 220, 148, hex('#4a4e40'));
  R.rect(205, 146, 207, 152, hex('#3a2414')); R.rect(219, 146, 221, 152, hex('#3a2414')); R.pset(205, 146, hex('#7a5232')); R.pset(219, 146, hex('#7a5232'));
  R.pset(213, 147, Math.sin(t * 3) > 0 ? hex('#ff5a3a') : hex('#5a1a14'));
}

function g_cazaFuera(R, t, o) {
  const luces = o.luces ?? 0, dy = Math.round(Math.sin(t * 1.3) * 2);
  g_fijo(R, 'g_cerCielo', () => g_cieloNoche(R, 126, [hex('#070b1c'), hex('#0c1230'), hex('#121a40'), hex('#1a2450'), hex('#243062'), hex('#3a4672')], 32, [64, 46, 8]));
  g_titilan(R, t, 110, 32);
  g_nubes(R, t, [[34, 56, 10, 3, [hex('#1c2448'), hex('#2a3460'), hex('#4a5a8a')]], [72, 44, 22, 3, [hex('#222a52'), hex('#323e6c'), hex('#5a6a9a')]], [112, 36, 40, 4, [hex('#283058'), hex('#3a4674'), hex('#6a7aa8')]]], 32);
  g_valle(R, t, 126, 179, 0, 319, 26, 64, 32);
  // las bolas detrás de la cola
  const bolas = g_bolas(t, luces, [14, 80 + dy, 19, 4, 5]);
  for (let k = 0; k < 3; k++) if (bolas[k]) g_bola(R, bolas[k][0], bolas[k][1], bolas[k][2], t, k);
  // el avión (capa fija) que cabecea
  g_capa(R, 'g_p61', () => g_p61(R), [54, 50, 272, 128], 0, dy);
  // lo que se mueve en el avión: la hélice, el buje, el escape, las cúpulas encendidas
  for (let j = -17; j <= 17; j++) { const y = 95 + j + dy; for (const x of [242, 243, 244]) if (g_b4(x, y + (x & 1)) < 0.62 - Math.abs(j) * 0.016) R.pset(x, y, x === 243 ? hex('#5a6680') : hex('#3a4458')); }
  { const p = Math.round(Math.sin(t * 47) * 16); R.pset(242, 95 + p + dy, hex('#9aa6c0')); R.pset(243, 95 + p + dy + 1, hex('#6a7690')); R.pset(242, 95 - p + dy, hex('#6a7690')); }
  R.disco(244, 95 + dy, 3, hex('#1e2228')); R.disco(244, 94 + dy, 1.5, hex('#4a5470')); R.pset(243, 93 + dy, hex('#9aa6c0'));
  for (let i = 0; i < 6; i++) { const f = h(i, Math.floor(t * 14), 34); R.pset(197 - i * 2, 105 + dy + (i & 1), f < 0.5 ? hex('#ff9a3a') : hex('#7a9aff')); if (f > 0.75) R.pset(195 - i * 2, 106 + dy, hex('#ffe0a0')); }
  for (const [x, y] of [[245, 77], [192, 79]]) R.pset(x, y + dy, Math.sin(t * 2 + x) > -0.5 ? hex('#3ae86a') : hex('#1a8a3a'));
  // la luz naranja en la deriva y la viga
  if (luces > 0) { const f = Math.min(1, luces * 1.5) * (0.75 + Math.sin(t * 13) * 0.25);
    const pl = [hex('#15171c'), hex('#262c3a'), hex('#08090c'), hex('#5a6680')];
    for (let y = 54; y < 100; y++) { const yy = y + dy; let x = 56; while (x < 120 && !pl.includes(R.pget(x, yy))) x++; if (x >= 120) continue;
      R.pset(x, yy, f > 0.55 ? hex('#ffb060') : hex('#c86a3a')); if (g_b4(x + 1, yy) < f) R.pset(x + 1, yy, hex('#8a4a30')); } }
  // jirones de nube que pasan por delante, muy deprisa
  for (let i = 0; i < 2; i++) { const L = 560, x = ((h(i, 1, 37) * L - t * 90) % L + L) % L - 120, y = 70 + i * 34;
    for (let yy = y; yy < y + 8; yy++) for (let xx = Math.max(0, Math.round(x)); xx < Math.min(320, x + 90); xx++) { const u = (xx - x) / 90, g = Math.sin(u * Math.PI) * (1 - Math.abs(yy - y - 4) / 4); if (g_b4(xx, yy) < g * 0.35) R.pset(xx, yy, g_mez(R.pget(xx, yy), hex('#6a7aa8'), 0.5)); } }
  return { encuadre: 'cabina', camara: 'cerca', suelo: 180, libre: [], avion: [58, 54 + dy, 268, 124 + dy], cabinas: [[228, 73 + dy, 250, 81 + dy], [176, 75 + dy, 200, 82 + dy]], luna: [64, 46], horizonte: 126, luces: bolas };
}

// el bimotor nocturno negro de doble viga, de perfil hacia la derecha y visto un poco desde abajo (en la capa): la viga y
// la deriva del otro lado más apagadas, el estabilizador que las une, el ala de este lado que viene hacia nosotros, la
// góndola con las dos cúpulas, la torreta y el morro del radar, el motor con su capota y la viga de este lado con su
// deriva redondeada; cada columna con su luz de luna arriba, su medio tono tramado y su sombra abajo
function g_p61(R) {
  const N = hex('#15171c'), Nm = hex('#262c3a'), Nl = hex('#5a6680'), Ns = hex('#08090c'), L = hex('#0b0c0f'), F = hex('#101216');
  const D = R.buf, es = (x, y) => x >= 0 && x < 320 && y >= 0 && y < 180 && D[y * 320 + x] !== g_VACIO;
  // sombrea lo pintado en la caja: por columnas, cada tramo seguido con luz arriba, medio tono y sombra abajo
  const sombrea = (x0, x1, y0, y1, luz, med, som, solo) => { for (let x = x0; x <= x1; x++) { let y = y0;
    while (y <= y1) { if (!es(x, y) || (solo && D[y * 320 + x] !== solo)) { y++; continue; } let e = y; while (e + 1 <= y1 && es(x, e + 1) && (!solo || D[(e + 1) * 320 + x] === solo)) e++;
      const n = e - y + 1; for (let j = 0; j < n; j++) { const yy = y + j, f = j / n; if (j === 0) R.pset(x, yy, luz); else if (j === n - 1 && n > 2) R.pset(x, yy, som); else if (f < 0.4 && g_b4(x, yy) < 0.7 - f * 1.5) R.pset(x, yy, med); }
      y = e + 1; } } };
  // lo del otro lado: la viga y la deriva, apagadas
  R.poligono([[84, 85], [184, 82], [188, 89], [84, 90]], F); R.poligono([[72, 60], [76, 55], [82, 54], [94, 85], [76, 89]], F);
  sombrea(70, 190, 50, 92, hex('#3a4458'), hex('#1a1e28'), Ns, F);
  // el estabilizador de cola que une las dos vigas
  R.poligono([[60, 92], [100, 85], [102, 89], [62, 96]], N); sombrea(58, 104, 82, 98, Nl, Nm, Ns, N);
  // el ala de este lado, que viene hacia la cámara (vista por debajo), con sus líneas de chapa
  R.poligono([[162, 99], [230, 99], [218, 109], [156, 108]], hex('#101216'));
  R.linea(162, 99, 156, 108, Nl); R.linea(156, 108, 218, 109, hex('#3a4458')); R.linea(230, 99, 218, 109, Ns);
  for (let i = 1; i < 4; i++) R.linea(162 + i * 17, 100, 156 + i * 15, 108, L);
  // la góndola (los dos tripulantes), con la cola cónica y el morro redondo del radar
  R.poligono([[138, 92], [156, 85], [198, 81], [228, 80], [250, 81], [262, 85], [268, 91], [266, 97], [256, 101], [210, 105], [156, 102]], N);
  R.poligono([[200, 81], [214, 81], [212, 75], [202, 75]], N);
  sombrea(136, 270, 70, 108, Nl, Nm, Ns, N);
  R.linea(212, 76, 226, 75, Nm); R.linea(212, 78, 226, 77, Nm); R.pset(227, 75, Nl);
  for (const x of [172, 214, 252]) for (let y = 83; y < 103; y++) if (es(x, y - 1) && es(x, y + 1)) R.pset(x, y, L);
  // el motor sobre el ala, con la capota del motor radial
  R.poligono([[168, 89], [212, 83], [234, 84], [240, 89], [240, 102], [232, 107], [184, 106], [168, 99]], N);
  sombrea(166, 242, 80, 109, Nl, Nm, Ns, N);
  R.linea(168, 89, 168, 99, L); for (let y = 85; y <= 106; y++) { R.pset(230, y, Ns); R.pset(231, y, hex('#3a4458')); R.pset(232, y, Nm); } R.linea(233, 85, 239, 89, Nl); R.linea(233, 84, 238, 87, hex('#8a96b0'));
  for (let y = 88; y < 104; y += 3) R.pset(236, y, L);
  for (let x = 186; x < 228; x += 7) R.pset(x, 97, L); R.rect(198, 104, 208, 105, hex('#2a2a2e'));
  // la viga de este lado y su deriva redondeada
  R.poligono([[78, 92], [170, 89], [170, 99], [78, 98]], N); R.poligono([[60, 66], [63, 59], [70, 56], [77, 57], [88, 92], [62, 98]], N);
  sombrea(58, 172, 50, 100, Nl, Nm, Ns, N);
  R.linea(170, 89, 170, 99, L); R.linea(70, 60, 82, 90, L); for (let x = 82; x < 168; x += 6) R.pset(x, 95, hex('#1e2228'));
  // las cúpulas: el cristal con el reflejo de la luna, el armazón y el brillo verde de dentro con las dos cabecitas
  const cupula = (x0, x1, yb, alto) => { R.poligono([[x0, yb], [x0 + 4, yb - alto], [x1 - 4, yb - alto], [x1, yb]], hex('#1e2a44'));
    for (let x = x0 + 1; x < x1; x++) for (let y = yb - alto + 1; y < yb; y++) if (g_b4(x, y) < (y - (yb - alto)) / alto * 0.5) R.pset(x, y, hex('#1a3a2a'));
    R.linea(x0 + 4, yb - alto, x1 - 4, yb - alto, Nl); for (let x = x0 + 6; x < x1 - 3; x += 6) R.linea(x, yb - alto, x, yb, N);
    R.linea(x0 + 3, yb - 1, x0 + 7, yb - alto + 1, hex('#8aa0c8')); };
  cupula(228, 250, 81, 8); cupula(176, 200, 82, 7);
  for (const [x, y] of [[240, 76], [186, 78]]) { R.rect(x, y, x + 2, y + 2, hex('#3a2a1a')); R.pset(x + 2, y + 1, hex('#c89a6a')); }
}

function g_lago(R, t, o) {
  const hor = 118, u = o.cohete ?? 0;
  const b = g_fijo(R, 'g_lagoFondo', () => {
    g_cieloNoche(R, hor, [hex('#0a1230'), hex('#101c44'), hex('#182a56'), hex('#243c68'), hex('#3a5476'), hex('#5a6a84'), hex('#8a7a8a'), hex('#b88a80')], 51, [70, 40, 7], 0.5);
    g_orilla(R, hor, 51);
    g_casita(R);
    g_reflejo(R, hor, 179, 51);
  });
  g_onda(R, b, t, hor + 1, 179);
  g_titilan(R, t, 60, 51, 14);
  g_nubes(R, t, [[28, 60, 2, 2, [hex('#1c2a50'), hex('#2c3e66'), hex('#6a6a8a')]], [56, 50, 4, 2, [hex('#2a3a60'), hex('#3e5072'), hex('#8a7a8e')]], [84, 40, 7, 3, [hex('#3a4a6a'), hex('#566282'), hex('#b08a8a')]]], 51, 1);
  g_murcielago(R, t, 52);
  // el humo de la chimenea, que sube y se va a la derecha
  for (let k = 0; k < 8; k++) { const a = (t * 0.35 + k / 8) % 1, x = Math.round(242 + a * 26 + Math.sin(t + k) * 2), y = Math.round(82 - a * 32), r = 1 + a * 3;
    R.disco(x, y, r, (xx, yy) => g_b4(xx, yy) < 0.7 - a * 0.6 ? (a < 0.4 ? hex('#5a6278') : hex('#4a5470')) : R.pget(xx, yy)); }
  // el banderín que ondea
  for (let i = 0; i < 22; i++) { const y = Math.round(79 + Math.sin(t * 4 - i * 0.45) * (i * 0.12)), w = Math.max(0, 2 - Math.floor(i / 8)); for (let j = -w; j <= w; j++) R.pset(205 + i, y + j, j === 0 && w > 0 ? hex('#e8c83a') : hex('#2a5aa8')); }
  // la ventana que tiembla con el fuego de dentro, y su reflejo en el agua
  { const f = h(Math.floor(t * 6), 1, 52) < 0.25; if (f) { R.rect(221, 103, 225, 105, hex('#ffb060')); R.rect(227, 107, 229, 109, hex('#ffb060')); }
    for (let y = hor + 3; y < 160; y += 2) { const w = Math.round(2 + (y - hor) / 12), x = 225 + Math.round(Math.sin(y * 0.8 + t * 3) * 2); if (h(y, Math.floor(t * 4), 53) < 0.7) R.linea(x - w, y, x + w, y, (y & 2) ? hex('#c8904a') : hex('#8a6a4a')); } }
  // un colimbo que nada despacio con su estela en uve, y anillos de peces
  { const x = Math.round(118 + ((t * 3.5) % 70)), y = 136; for (let i = 1; i < 14; i++) { R.pset(x - i * 2, y + 1 + Math.round(i * 0.5), hex('#3a5070')); R.pset(x - i * 2, y + 1 - Math.round(i * 0.3), hex('#3a5070')); }
    R.rect(x - 6, y - 2, x + 1, y + 1, hex('#0e1218')); R.rect(x - 5, y - 2, x - 1, y - 2, hex('#1e2430')); R.pset(x - 4, y - 1, hex('#c8c8c8')); R.pset(x - 2, y - 1, hex('#c8c8c8')); R.pset(x - 3, y, hex('#a8a8a8'));
    R.rect(x + 1, y - 5, x + 2, y - 1, hex('#0e1218')); R.rect(x + 1, y - 6, x + 4, y - 5, hex('#0e1218')); R.pset(x + 5, y - 5, hex('#3a3e48')); R.pset(x + 2, y - 6, hex('#a83a2a')); }
  for (let k = 0; k < 2; k++) { const c = Math.floor(t / 3.2 + k * 0.5), a = (t / 3.2 + k * 0.5) % 1, cx = 40 + h(c, k, 54) * 140, cy = 126 + h(c, k + 2, 54) * 18, r = 1 + a * 9;
    if (a < 0.9) for (let an = 0; an < 6.28; an += 0.25) { const x = Math.round(cx + Math.cos(an) * r), y = Math.round(cy + Math.sin(an) * r * 0.3); if (y > hor + 1 && y < 150) R.pset(x, y, a < 0.5 ? hex('#7a8aa8') : hex('#4a5a7a')); } }
  // la estela del cohete fantasma y su reflejo
  let cabeza = null;
  if (u > 0) { cabeza = g_cohete(R, t, u, [20, 50], [196, 82]); R.recorte([0, hor + 2, 319, 179]); g_cohete(R, t, u, [20, 50], [196, 82], hor); R.recorte(null); }
  // el muelle (fijo), la barca que cabecea y el farol con sus polillas
  g_barca(R, t, 212, 168);
  g_capa(R, 'g_lagoMuelle', () => g_muelleLejos(R), [0, 118, 210, 179]);
  g_farol(R, t, 200, 126, true);
  return { encuadre: 'lago', camara: 'general', suelo: 162, libre: [36, 190], muelle: [0, 150, 206, 166], farol: [200, 126], casita: [214, 84, 250, 116], ventana: [220, 102, 230, 110], barca: [212, 162, 248, 172], luna: [70, 38], horizonte: hor, cohete: cabeza };
}

// la otra orilla: colinas azuladas y la franja de pinos, recortadas contra el cielo claro del norte, con una luz lejana
function g_orilla(R, hor, k) {
  for (let x = 0; x < 320; x++) { const y0 = Math.round(100 + Math.sin(x * 0.03) * 3 + Math.sin(x * 0.011 + 1) * 4); for (let y = y0; y < hor; y++) R.pset(x, y, y === y0 ? hex('#3a4a66') : (y < y0 + 3 && g_b4(x, y) < 0.4) ? hex('#2e3e5a') : hex('#24344e')); }
  for (let x = 0; x < 320; x++) { const y0 = Math.round(110 + Math.sin(x * 0.05) * 2); for (let y = y0; y < hor; y++) R.pset(x, y, hex('#141e28')); }
  for (let i = 0; i < 120; i++) { const px = Math.floor(h(i, 1, k + 8) * 330) - 5, alto = 4 + Math.floor(h(i, 2, k + 8) * 10), y0 = Math.round(110 + Math.sin(px * 0.05) * 2);
    for (let j = 0; j < alto; j++) { const w = Math.floor((j + (j % 3)) / 3.2); R.linea(px - w, y0 - alto + j, px + w, y0 - alto + j, hex('#121c26')); }
    R.pset(px, y0 - alto, hex('#2a3a48')); }
  R.pset(140, 112, hex('#ffd890')); R.pset(141, 112, hex('#c89a5a')); R.pset(96, 114, hex('#c89a5a'));
}

// la casita roja de esquinas blancas sobre su punta de granito, con el abedul y el mástil del banderín
function g_casita(R) {
  R.poligono([[188, 118], [200, 112], [262, 110], [306, 114], [312, 118]], hex('#3a3e48'));
  for (let y = 110; y < 119; y++) for (let x = 188; x < 312; x++) { const c = R.pget(x, y); if (c !== hex('#3a3e48')) continue; const n = h(x, y, 55); if (n < 0.12) R.pset(x, y, hex('#5a6a5a')); else if (n > 0.85) R.pset(x, y, hex('#2a2e36')); if (y < 113 && n < 0.5) R.pset(x, y, hex('#6a6e78')); }
  // el abedul
  R.rect(266, 88, 267, 113, hex('#d8d8d0')); for (let y = 90; y < 113; y += 4) R.pset(266 + (y & 1), y, hex('#1a1a1a')); R.linea(267, 96, 272, 90, hex('#b8b8b0'));
  for (const [x, y, r] of [[262, 82, 6], [272, 80, 7], [267, 74, 6], [276, 88, 4], [258, 90, 4]]) { R.disco(x, y, r, hex('#16302a')); R.disco(x - 1, y - 1, r * 0.6, hex('#24402e')); }
  // el mástil
  R.rect(204, 78, 204, 114, hex('#c8c4bc')); R.pset(204, 77, hex('#e8c83a'));
  // la casa: paredes de tablas rojas, esquinas blancas, tejado oscuro con su remate blanco, chimenea, ventana y puerta
  R.rect(214, 98, 250, 116, hex('#8a2e22')); for (let x = 215; x < 250; x += 2) R.linea(x, 98, x, 116, hex('#74241a'));
  for (let y = 99; y < 116; y++) if (h(y, 1, 56) < 0.3) R.pset(216 + Math.floor(h(y, 2, 56) * 32), y, hex('#a03a2c'));
  R.rect(214, 98, 215, 116, hex('#c8c4bc')); R.rect(249, 98, 250, 116, hex('#a8a4a0'));
  R.poligono([[209, 99], [232, 84], [255, 99]], hex('#22222a')); for (let y = 88; y < 99; y += 2) R.linea(232 - (y - 84) * 1.5, y, 232 + (y - 84) * 1.5, y, hex('#2c2c36'));
  R.linea(209, 99, 232, 84, hex('#d8d4c8')); R.linea(232, 84, 255, 99, hex('#a8a4a0'));
  R.rect(240, 84, 244, 92, hex('#5a2a22')); R.rect(239, 83, 245, 84, hex('#3a3a3a'));
  R.rect(219, 101, 231, 111, hex('#d8d4c8')); R.rect(220, 102, 230, 110, hex('#ffd890')); R.rect(220, 102, 221, 110, hex('#e8b890')); R.rect(229, 102, 230, 110, hex('#e8b890'));
  R.linea(225, 102, 225, 110, hex('#d8d4c8')); R.linea(220, 106, 230, 106, hex('#d8d4c8')); R.rect(222, 103, 223, 104, hex('#fff4d0'));
  R.rect(235, 103, 244, 116, hex('#d8d4c8')); R.rect(236, 104, 243, 116, hex('#2a3444')); R.pset(242, 110, hex('#c8a040')); R.rect(234, 116, 245, 117, hex('#6a6e78'));
  for (let y = 112; y < 118; y++) for (let x = 216; x < 234; x++) if (g_b4(x, y) < 0.35 - (y - 112) * 0.05) R.pset(x, y, hex('#7a5a3a'));
}

// el reflejo del cielo y la orilla en el agua (en el búfer): la imagen de arriba volteada, oscurecida y con rayas
function g_reflejo(R, hor, y1, k) {
  const agua = hex('#0e1a30');
  for (let y = hor; y <= y1; y++) { const sy = Math.max(0, 2 * hor - y), m = 0.38 + Math.min(0.3, (y - hor) / 200);
    for (let x = 0; x < 320; x++) { let c = g_mez(R.pget(x, sy), agua, m); if (h(x >> 3, y, k + 9) < 0.1) c = g_mez(c, hex('#8a9ab8'), 0.25); R.pset(x, y, c); } }
  R.linea(0, hor, 319, hor, hex('#3a4a66'));
}

// el agua ondulante: copia las filas del búfer desplazadas de lado, más cuanto más cerca
function g_onda(R, b, t, y0, y1) {
  const D = R.buf;
  for (let y = y0; y <= y1; y++) { const dx = Math.round(Math.sin(y * 0.7 + t * 2.4) * (0.4 + (y - y0) / 28)); if (!dx) continue;
    for (let x = 0; x < 320; x++) { const sx = Math.min(319, Math.max(0, x + dx)); D[y * 320 + x] = b[y * 320 + sx]; } }
}

// el murciélago que cruza el cielo aleteando
function g_murcielago(R, t, y0) {
  const u = (t % 9) / 9, x = Math.round(-20 + u * 360), y = Math.round(y0 + Math.sin(t * 5) * 5 + Math.sin(t * 1.3) * 6), a = Math.floor(t * 12) % 2;
  if (x > 270 && y < 46) return;
  R.rect(x - 1, y, x + 1, y + 1, hex('#0a0c14')); R.pset(x, y - 1, hex('#0a0c14'));
  if (a) { R.linea(x - 5, y - 2, x - 1, y, hex('#0a0c14')); R.linea(x + 1, y, x + 5, y - 2, hex('#0a0c14')); } else { R.linea(x - 5, y + 2, x - 1, y, hex('#0a0c14')); R.linea(x + 1, y, x + 5, y + 2, hex('#0a0c14')); }
}

// la estela del cohete fantasma (u 0–1: cruza hasta 0,8 y luego se deshace en chispas); hor: pintarla como reflejo
// (volteada en el agua y más apagada). Devuelve dónde está la cabeza
function g_cohete(R, t, u, P0, P1, hor = null) {
  const pt = (x, y, c, a = 1) => { if (hor != null) { y = 2 * hor - y; x += Math.round(Math.sin(y * 0.7 + t * 2.4) * 1.2); c = g_mez(c, hex('#0e1a30'), 0.45); }
    x = Math.round(x); y = Math.round(y); if (a < 1 && g_b4(x, y) > a) return; R.pset(x, y, c); };
  const vuela = Math.min(1, u / 0.8), rompe = u > 0.8 ? (u - 0.8) / 0.2 : 0;
  const at = (s) => [P0[0] + (P1[0] - P0[0]) * s, P0[1] + (P1[1] - P0[1]) * s + Math.sin(s * 3) * 2];
  const largo = 0.42 * (1 - rompe * 0.8), n = 60;
  for (let i = 0; i < n; i++) { const s = vuela - (i / n) * largo; if (s < 0) break; const [x, y] = at(s), f = i / n, a = (1 - f) * (1 - rompe * 0.7);
    pt(x, y, f < 0.08 ? hex('#ffffff') : f < 0.3 ? hex('#c8f8e0') : f < 0.6 ? hex('#7ac8a8') : hex('#4a7a8a'), a);
    if (f < 0.35) pt(x, y - 1, hex('#5a9a9a'), a * 0.5); }
  const [hx, hy] = at(vuela);
  if (!rompe) { if (hor == null) R.halo(hx, hy, 6, [hex('#2a4a6a'), hex('#5a9aa8'), hex('#c8f8e0')], 1.2); pt(hx, hy, hex('#ffffff')); pt(hx + 1, hy, hex('#ffffff')); pt(hx, hy + 1, hex('#e8fff0')); }
  else for (let k = 0; k < 7; k++) { const an = -0.6 + (k / 6) * 1.4 + Math.sin(k * 3.3) * 0.2, d = rompe * (10 + k * 3), x = hx + Math.cos(an) * d, y = hy + Math.sin(an) * d * 0.7 + rompe * rompe * 10;
    const c = rompe < 0.35 ? hex('#fff0c0') : rompe < 0.7 ? hex('#ffb050') : hex('#a85a3a'); pt(x, y, c, 1 - rompe * 0.6); if (rompe < 0.6) pt(x - 1, y - 0.5, hex('#7ac8a8'), 0.6); }
  return [Math.round(hx), Math.round(hy)];
}

// el farol de petróleo en su poste (x, y: el centro del cristal), que tiembla; con o sin polillas alrededor
function g_farol(R, t, x, y, polillas) {
  const f = 0.85 + Math.sin(t * 7) * 0.08 + (h(Math.floor(t * 10), 2, 57) < 0.15 ? -0.15 : 0);
  R.halo(x, y, 16 * f, [hex('#2a2a3a'), hex('#5a4a3a'), hex('#a8784a'), hex('#e8b060')], 1.1);
  R.rect(x - 4, y - 7, x + 4, y - 6, hex('#1a1a1a')); R.rect(x - 2, y - 9, x + 2, y - 8, hex('#2a2a2a')); R.pset(x, y - 10, hex('#3a3a3a'));
  R.rect(x - 3, y - 5, x + 3, y + 4, hex('#ffd890')); R.rect(x - 1, y - 2, x + 1, y + 2, f > 0.8 ? hex('#fff4d0') : hex('#ffe0a0'));
  R.linea(x - 4, y - 5, x - 4, y + 4, hex('#1a1a1a')); R.linea(x + 4, y - 5, x + 4, y + 4, hex('#1a1a1a')); R.rect(x - 4, y + 5, x + 4, y + 6, hex('#1a1a1a'));
  if (polillas) for (let k = 0; k < 4; k++) { const a = t * (3 + k) + k * 2, px = Math.round(x + Math.cos(a) * (7 + k * 2)), py = Math.round(y + Math.sin(a * 1.3) * (5 + k)); R.pset(px, py, hex('#e8dcc0')); if (Math.floor(t * 16 + k) % 2) R.pset(px + 1, py, hex('#a89a80')); }
}

// la barca de remos amarrada, que cabecea (x: la popa, y: la línea de flotación)
function g_barca(R, t, x, y) {
  const dy = Math.round(Math.sin(t * 1.6) * 1);
  R.poligono([[x, y - 6 + dy], [x + 36, y - 7 + dy], [x + 32, y + dy], [x + 4, y + dy]], hex('#5a3a24'));
  R.linea(x, y - 6 + dy, x + 36, y - 7 + dy, hex('#a87a4a')); R.linea(x + 1, y - 4 + dy, x + 35, y - 5 + dy, hex('#6e4a2e'));
  R.rect(x + 10, y - 7 + dy, x + 12, y - 5 + dy, hex('#3a2616')); R.rect(x + 24, y - 7 + dy, x + 26, y - 5 + dy, hex('#3a2616'));
  R.linea(x + 14, y - 8 + dy, x + 30, y - 11 + dy, hex('#8a6a4a'));
  for (let i = 0; i < 40; i++) R.pset(x - 2 + i, y + 1, (i + Math.floor(t * 4)) % 5 ? hex('#3a4a6a') : hex('#7a8aa8'));
  R.linea(x, y - 6 + dy, x - 8, y - 12, hex('#8a7a5a'));
}

// el muelle de tablas del lago, de lejos (en la capa): el tablero, la viga de delante, los pilotes y el poste del farol
function g_muelleLejos(R) {
  for (let y = 150; y <= 162; y++) for (let x = 0; x <= 206 - (162 - y) * 0.3; x++) { const p = Math.floor(x / 5); let c = p % 2 ? hex('#6a5038') : hex('#5e4630');
    if (x % 5 === 0) c = hex('#2a1e16'); else if (h(p, y >> 1, 58) < 0.25 && h(x, y, 59) < 0.5) c = hex('#4a3624'); else if (y === 150) c = hex('#8a7050'); R.pset(x, y, c); }
  R.rect(0, 163, 206, 166, hex('#3e2c1e')); R.linea(0, 163, 206, 163, hex('#5a4430')); for (let x = 4; x < 206; x += 9) R.pset(x, 165, hex('#8a8070'));
  for (const x of [6, 46, 86, 126, 166, 202]) { R.rect(x, 167, x + 3, 179, hex('#2e2218')); R.linea(x, 167, x, 179, hex('#4a3a28')); R.linea(x - 1, 176, x + 4, 176, hex('#4a5a78')); }
  R.rect(198, 132, 202, 162, hex('#3e2c1e')); R.linea(198, 132, 198, 162, hex('#6a5438')); R.rect(196, 131, 204, 132, hex('#2a1e14'));
  R.rect(10, 144, 22, 152, hex('#5a4228')); R.rect(10, 144, 22, 145, hex('#7a5a38')); R.linea(16, 144, 16, 152, hex('#3e2c1e'));
  for (let a = 0; a < 6.28; a += 0.35) R.pset(Math.round(30 + Math.cos(a) * 4), Math.round(156 + Math.sin(a) * 2), hex('#c8b890'));
}

// los juncos de la esquina derecha (por delante), que se mecen
function g_juncos(R, t) {
  for (let k = 0; k < 22; k++) { const x = 262 + k * 2.7 + h(k, 1, 60) * 3, alto = 18 + h(k, 2, 60) * 24, m = Math.sin(t * 1.8 + k * 0.7) * 3 * (alto / 40);
    R.linea(Math.round(x), 179, Math.round(x + m), Math.round(179 - alto), k % 3 ? hex('#1e2e1e') : hex('#2a3e26'));
    if (k % 4 === 0) R.rect(Math.round(x + m) - 1, Math.round(179 - alto) - 5, Math.round(x + m), Math.round(179 - alto), hex('#3a2a1a')); }
  R.poligono([[0, 180], [0, 168], [12, 164], [28, 168], [34, 180]], hex('#2a2e36')); R.linea(1, 168, 12, 164, hex('#5a5e68')); R.linea(12, 164, 27, 168, hex('#4a4e58'));
  for (let i = 0; i < 20; i++) R.pset(3 + Math.floor(h(i, 1, 61) * 26), 168 + Math.floor(h(i, 2, 61) * 11), h(i, 3, 61) < 0.5 ? hex('#5a6a5a') : hex('#1a1e24'));
}

function g_muelle(R, t, o) {
  const hor = 100, u = o.cohete ?? 0;
  const b = g_fijo(R, 'g_muelleFondo', () => {
    g_cieloNoche(R, hor, [hex('#0a1230'), hex('#121e48'), hex('#1c2e5a'), hex('#2a446e'), hex('#46607e'), hex('#7a7a8c'), hex('#b0887e')], 52, null);
    for (let x = 0; x < 320; x++) { const y0 = Math.round(86 + Math.sin(x * 0.025 + 2) * 3 + Math.sin(x * 0.07) * 1.5); for (let y = y0; y < hor; y++) R.pset(x, y, y === y0 ? hex('#3a4a66') : hex('#22324c')); }
    for (let i = 0; i < 90; i++) { const px = Math.floor(h(i, 1, 62) * 330) - 5, alto = 3 + Math.floor(h(i, 2, 62) * 6); for (let j = 0; j < alto; j++) { const w = Math.floor(j / 3); R.linea(px - w, hor - 5 - alto + j, px + w, hor - 5 - alto + j, hex('#141e28')); } }
    R.rect(0, hor - 5, 319, hor - 1, hex('#141e28'));
    R.rect(252, 93, 260, 97, hex('#7a2a20')); R.poligono([[250, 93], [256, 89], [262, 93]], hex('#1e1e26')); R.pset(255, 95, hex('#ffd890'));
    g_reflejo(R, hor, 157, 52);
    // la isla de pinos, en medio del agua, con su reflejo
    for (let i = 0; i < 14; i++) { const px = 46 + i * 5 + Math.floor(h(i, 1, 63) * 3), alto = 8 + Math.floor(h(i, 2, 63) * 12);
      for (let j = 0; j < alto; j++) { const w = Math.floor(j / 2.6); R.linea(px - w, 106 - alto + j, px + w, 106 - alto + j, hex('#101a20')); if ((j & 1) === 0) R.linea(px - w, 110 + alto - j, px + w, 110 + alto - j, hex('#16223a')); } R.pset(px, 106 - alto, hex('#2a3a44')); }
    R.poligono([[38, 110], [52, 104], [104, 103], [120, 110]], hex('#2a2e36')); R.linea(52, 104, 104, 103, hex('#5a5e68'));
    for (let i = 0; i < 30; i++) R.pset(42 + Math.floor(h(i, 1, 68) * 74), 105 + Math.floor(h(i, 2, 68) * 5), h(i, 3, 68) < 0.5 ? hex('#5a6a5a') : hex('#1a1e24'));
    // las tablas del muelle en perspectiva, con vetas, rendijas y clavos
    for (let y = 157; y < 180; y++) { const s = 1 + (y - 157) / 36; for (let x = 0; x < 320; x++) { const wx = (x - 160) / s + 160, p = Math.floor(wx / 10), uu = wx / 10 - p;
      let c = [hex('#6e5238'), hex('#62482f'), hex('#5a4229'), hex('#684c33')][((p % 4) + 4) % 4];
      if (uu < 0.07) c = hex('#22180f'); else if (h(p * 7 + Math.floor(uu * 8), y >> 1, 64) < 0.14) c = hex('#4e3a26'); else if (h(x, y, 65) < 0.04) c = hex('#8a6e4e');
      if ((y === 161 || y === 174) && Math.abs(uu - 0.5) < 0.06) c = hex('#a8a090');
      if (y < 160) c = g_mez(c, hex('#8a7a6a'), 0.25);
      R.pset(x, y, c); } }
    R.rect(0, 156, 319, 157, hex('#3a2a1c'));
    // la baranda: postes y travesaños
    R.rect(0, 145, 319, 146, hex('#4a3624')); R.linea(0, 145, 319, 145, hex('#6a5034'));
    for (const x of [14, 84, 154, 224, 294]) { R.rect(x, 132, x + 4, 156, hex('#4e3a28')); R.linea(x, 132, x, 156, hex('#7a5e40')); R.linea(x + 4, 132, x + 4, 156, hex('#3a2a1c')); R.rect(x - 1, 131, x + 5, 132, hex('#5a4430')); }
    R.rect(0, 134, 319, 137, hex('#5a4430')); R.linea(0, 134, 319, 134, hex('#8a7050')); R.linea(0, 137, 319, 137, hex('#3a2a1c'));
    for (let x = 2; x < 320; x += 3) if (h(x, 1, 66) < 0.3) R.pset(x, 136, hex('#4a3624'));
    // la libreta abierta (con el dibujo de la estela, sin letras) y el lápiz
    R.rect(139, 129, 161, 134, hex('#3a2a1c')); R.rect(140, 129, 149, 133, hex('#e8e0c8')); R.rect(151, 129, 160, 133, hex('#f0ead8')); R.linea(150, 129, 150, 133, hex('#a8a090'));
    for (const y of [130, 132]) R.linea(141, y, 148, y, hex('#a8a8b0')); R.linea(152, 132, 158, 130, hex('#5a5a68')); R.pset(159, 130, hex('#5a5a68')); R.pset(157, 131, hex('#8a8a98'));
    R.linea(156, 133, 166, 130, hex('#d8b040')); R.pset(166, 130, hex('#e89a9a')); R.pset(156, 133, hex('#3a3a3a'));
    // los prismáticos, con la correa que cuelga
    for (const y of [128, 131]) { R.rect(188, y, 202, y + 2, hex('#1a1a1e')); R.linea(188, y, 202, y, hex('#4a4a54')); R.rect(186, y, 187, y + 2, hex('#2a2a30')); R.rect(203, y, 204, y + 2, hex('#2a2a30')); R.pset(204, y + 1, hex('#8ab0e0')); }
    R.rect(193, 130, 197, 131, hex('#2a2a30'));
    for (let i = 0; i <= 20; i++) { const s = i / 20; R.pset(Math.round(189 + s * 12), Math.round(134 + Math.sin(s * Math.PI) * 9), hex('#3a2a1a')); }
    // el teléfono de campaña en su caja, con el auricular y la manivela, y el cubo
    R.rect(266, 160, 290, 174, hex('#2a3020')); R.rect(267, 161, 289, 173, hex('#4a5232')); R.linea(267, 161, 289, 161, hex('#6a7450')); R.rect(268, 158, 288, 160, hex('#1a1e14'));
    R.rect(270, 156, 286, 158, hex('#14160f')); R.rect(270, 155, 273, 158, hex('#14160f')); R.rect(283, 155, 286, 158, hex('#14160f'));
    R.linea(291, 166, 295, 163, hex('#8a8a7a')); R.rect(295, 162, 296, 163, hex('#5a3a24')); R.rect(272, 168, 278, 170, hex('#1a1e14'));
    for (let x = 266; x < 292; x++) R.pset(x, 175, hex('#22180f'));
    R.poligono([[18, 164], [32, 164], [30, 176], [20, 176]], hex('#5a4a3a')); R.rect(18, 163, 32, 164, hex('#7a7a7a')); R.rect(19, 170, 31, 170, hex('#7a7a7a')); R.linea(20, 165, 21, 175, hex('#7a6a52'));
  });
  g_onda(R, b, t, hor + 1, 155);
  g_titilan(R, t, 70, 52, 16);
  R.recorte([0, 0, 319, hor - 1]);
  g_nubes(R, t, [[24, 70, 2, 2, [hex('#1c2a50'), hex('#2c3e66'), hex('#6a6a8a')]], [50, 54, 4, 2, [hex('#2a3a60'), hex('#3e5072'), hex('#8a7a8e')]], [74, 44, 7, 3, [hex('#3a4a6a'), hex('#566282'), hex('#b08a8a')]]], 52, 1);
  R.recorte(null);
  g_murcielago(R, t + 4, 56);
  // una barca lejana con su remero, que cruza despacio
  { const x = Math.round(330 - ((t * 4) % 420)), y = 116, r = Math.sin(t * 2.2);
    R.poligono([[x - 8, y - 2], [x + 8, y - 2], [x + 6, y + 1], [x - 6, y + 1]], hex('#3a2a1c')); R.linea(x - 8, y - 2, x + 8, y - 2, hex('#7a5a3a'));
    R.rect(x - 1, y - 8, x + 1, y - 3, hex('#2a3a5a')); R.rect(x - 1, y - 10, x + 1, y - 9, hex('#c89a7a')); R.rect(x - 1, y - 11, x + 1, y - 11, hex('#3a2a1a'));
    R.linea(x - 1, y - 5, x - 6 - Math.round(r * 3), y + 1, hex('#8a6a4a')); R.linea(x + 1, y - 5, x + 6 + Math.round(r * 3), y + 1, hex('#8a6a4a'));
    for (let i = 1; i < 8; i++) { R.pset(x + 8 + i * 2, y + 1 + (i >> 2), hex('#4a5a7a')); R.pset(x + 8 + i * 2, y + 2 - (i >> 1), hex('#3a4a6a')); }
    if (r > 0.8) { R.pset(x - 9, y + 1, hex('#8a9ab8')); R.pset(x + 9, y + 1, hex('#8a9ab8')); } }
  // destellos en el agua
  for (let k = 0; k < 14; k++) { const x = Math.floor(h(k, 1, 67) * 320), y = hor + 3 + Math.floor(h(k, 2, 67) * 50); if (Math.sin(t * 3 + k * 2) > 0.5) { R.pset(x, y, hex('#8a9ab8')); R.pset(x + 1, y, hex('#5a6a8a')); } }
  let cabeza = null;
  if (u > 0) { cabeza = g_cohete(R, t, u, [24, 34], [236, 72]); R.recorte([0, hor + 2, 319, 155]); g_cohete(R, t, u, [24, 34], [236, 72], hor); R.recorte(null); }
  // el farol colgado del poste de x 224 y su charco de luz en las tablas
  R.linea(226, 131, 226, 118, hex('#2a1e14')); R.linea(226, 118, 232, 118, hex('#2a1e14')); R.linea(232, 118, 232, 121, hex('#3a3a3a'));
  g_farol(R, t, 232, 128, true);
  for (let y = 158; y < 170; y++) for (let x = 210; x < 256; x++) { const g = 1 - Math.hypot((x - 232) / 24, (y - 162) / 7); if (g > 0 && g_b4(x, y) < g * 0.5) R.pset(x, y, g_mez(R.pget(x, y), hex('#e8b060'), 0.3)); }
  return { encuadre: 'lago', camara: 'cerca', suelo: 172, libre: [40, 250], baranda: [0, 134, 319, 137], libreta: [140, 129, 160, 134], prismaticos: [186, 128, 204, 134], farol: [232, 128], telefono: [266, 156, 290, 174], horizonte: hor, cohete: cabeza };
}

// el noray con su cabo enrollado, abajo a la izquierda (por delante)
function g_noray(R, t) {
  R.rect(4, 158, 16, 179, hex('#3a2a1c')); R.rect(5, 158, 8, 179, hex('#5a4430')); R.rect(3, 156, 17, 158, hex('#4a3624')); R.linea(3, 156, 17, 156, hex('#7a6040'));
  for (let k = 0; k < 4; k++) for (let a = 0; a < 6.28; a += 0.2) R.pset(Math.round(10 + Math.cos(a) * (8 + k)), Math.round(172 + Math.sin(a) * (3 + k * 0.5)), k % 2 ? hex('#a89a70') : hex('#c8b890'));
  R.linea(16, 162, 30, 158, hex('#c8b890')); R.linea(16, 163, 30, 159, hex('#8a7a58'));
}

// la tinta del contorno y las rampas de color (de la sombra a la luz)
const H_TINTA = hex('#1c1424');

const hr = (...c) => c.map(hex);

const H_LATON = hr('#5a3a14', '#8a6224', '#c8962e', '#e8c060', '#fff0b0');

const H_ROJO = hr('#4a1018', '#7a1c24', '#b02a2a', '#e04a3a', '#ff8a6a');

const H_PLATA = hr('#3a404c', '#646c7c', '#949cac', '#c4cad6', '#eef2f8');

const H_BLANCO = hr('#7a7480', '#aaa4aa', '#d4cec8', '#eeeae0', '#ffffff');

const H_VIDRIO = hr('#14305a', '#2a5aa0', '#4a8ad0', '#8ac0f0', '#e8f8ff');

const H_JADE = hr('#0e3a2a', '#1a5a3a', '#2a8a5a', '#4ab87a', '#9ae8b0');

const H_HOJA = hr('#1a3a14', '#2a5a1e', '#3e7e2a', '#62a83a', '#9ad25a');

const H_MADERA = hr('#3e2614', '#6a4224', '#9a6a3a', '#c4935a', '#e6be86');

const H_AZUL = hr('#0c1226', '#141c38', '#1e2a4a', '#2c3c66', '#40568a');

const H_PAPEL = hr('#a89878', '#cfc09c', '#e8dcbc', '#f6eed8', '#fffaec');

// tramado ordenado 2×2 y la elección de tono de una rampa con él (f de 0, sombra, a 1, luz)
const hb = (x, y) => (((x & 1) * 2 + (y & 1) * 3) % 4) / 4 - 0.375;

const hl = (p, f, X, Y) => p[Math.max(0, Math.min(p.length - 1, Math.floor(f * (p.length - 1) + 0.5 + hb(X, Y) * 0.8)))];

// la luz de una esfera de radio r en (du, dv): lambert con la luz arriba a la izquierda
const hesf = (du, dv, r) => { const nu = du / r, nv = dv / r, nz = Math.sqrt(Math.max(0, 1 - nu * nu - nv * nv)); return Math.max(0, Math.min(1, 0.15 + (-0.5 * nu - 0.55 * nv + 0.67 * nz) * 0.85)); };

// h_spr: pinta un objeto descrito por fn(u, v, X, Y) → color (0, vacío) en coordenadas locales u, v (px a escala 1),
// con su origen en (ox, oy), a escala s, girado ang rad y estrechado en horizontal por o.k (el giro de canto); le pone
// el contorno de tinta (o.borde false lo quita) y lo blanquea o.blanco 0–1. ext = [u0, v0, u1, v1], la caja local.
function h_spr(R, ox, oy, s, ang, ext, fn, o = {}) {
  const k = o.k ?? 1, ca = Math.cos(ang), sa = Math.sin(ang);
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const [u, v] of [[ext[0], ext[1]], [ext[2], ext[1]], [ext[0], ext[3]], [ext[2], ext[3]]]) { const lx = u * k * s, ly = v * s, X = ox + lx * ca - ly * sa, Y = oy + lx * sa + ly * ca; x0 = Math.min(x0, X); x1 = Math.max(x1, X); y0 = Math.min(y0, Y); y1 = Math.max(y1, Y); }
  x0 = Math.floor(x0) - 1; y0 = Math.floor(y0) - 1; x1 = Math.ceil(x1) + 1; y1 = Math.ceil(y1) + 1;
  const W = x1 - x0 + 1, H = y1 - y0 + 1, b = new Uint32Array(W * H);
  for (let j = 1; j < H - 1; j++) for (let i = 1; i < W - 1; i++) {
    const X = x0 + i, Y = y0 + j, dx = X + 0.5 - ox, dy = Y + 0.5 - oy, lx = dx * ca + dy * sa, ly = -dx * sa + dy * ca;
    const c = fn(lx / (k * s), ly / s, X, Y); if (c) b[j * W + i] = c;
  }
  const bl = o.blanco ?? 0, borde = o.borde !== false;
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    let c = b[j * W + i];
    if (!c) { if (!borde || i === 0 || j === 0 || i === W - 1 || j === H - 1) continue; if (!(b[j * W + i - 1] || b[j * W + i + 1] || b[(j - 1) * W + i] || b[(j + 1) * W + i])) continue; c = H_TINTA; }
    R.pset(x0 + i, y0 + j, bl > 0 ? u_mezcla(c, 0xffffffff, bl) : c);
  }
}

// h_sombra: una sombra blanda (dos óvalos tramados que oscurecen lo que hay) en (cx, cy), de radios rx, ry
function h_sombra(R, cx, cy, rx, ry, f = 0.3) {
  for (let j = Math.floor(-ry - 1); j <= ry + 1; j++) for (let i = Math.floor(-rx - 1); i <= rx + 1; i++) {
    const d = Math.hypot(i / rx, j / ry); if (d > 1) continue; const X = Math.round(cx + i), Y = Math.round(cy + j);
    if (d > 0.7 && ((X + Y) & 1)) continue; R.pset(X, Y, u_mezcla(R.pget(X, Y), 0xff000000, d > 0.7 ? f * 0.6 : f));
  }
}

// h_aclara: mezcla el pixel (X, Y) con el color c en la proporción f (la luz que se suma a lo que ya hay)
const h_aclara = (R, X, Y, c, f) => { if (f > 0.01) R.pset(X, Y, u_mezcla(R.pget(X, Y), c, Math.min(1, f))); };

// h_destello: el fogonazo del cambio, que culmina en u = 0,5: el núcleo blanco, la cruz de rayos largos que se desvanecen,
// los rayos cortos en aspa y una corona de chispas en cruz que se abre y titila
function h_destello(R, cx, cy, r, u, t) {
  const a = Math.sin(Math.PI * u); if (a <= 0.02) return;
  const L = r * a, oro = hex('#fff2b0'), bl = 0xffffffff;
  for (let i = -Math.ceil(L); i <= L; i++) { const f = (1 - Math.abs(i) / (L + 1)) * a; h_aclara(R, Math.round(cx + i), Math.round(cy), bl, f); h_aclara(R, Math.round(cx), Math.round(cy + i), bl, f); h_aclara(R, Math.round(cx + i), Math.round(cy - 1), oro, f * 0.5); }
  for (let i = -Math.ceil(L * 0.45); i <= L * 0.45; i++) { const f = (1 - Math.abs(i) / (L * 0.45 + 1)) * a * 0.8; h_aclara(R, Math.round(cx + i), Math.round(cy + i), oro, f); h_aclara(R, Math.round(cx + i), Math.round(cy - i), oro, f); }
  const rc = Math.max(1, r * 0.22 * a); for (let j = -Math.ceil(rc); j <= rc; j++) for (let i = -Math.ceil(rc); i <= rc; i++) { const d = Math.hypot(i, j) / rc; if (d <= 1) h_aclara(R, Math.round(cx + i), Math.round(cy + j), bl, (1 - d * d) * a + 0.1); }
  for (let k = 0; k < 8; k++) {
    const an = k * Math.PI / 4 + 0.4 + u * 1.5, rr = r * (0.45 + u * 0.75) * (k % 2 ? 0.8 : 1), X = Math.round(cx + Math.cos(an) * rr), Y = Math.round(cy + Math.sin(an) * rr * 0.85);
    if (Math.sin(t * 17 + k * 2.3) < -0.5) continue; const c = k % 3 ? oro : bl;
    R.pset(X, Y, c); if (a > 0.4) { R.pset(X - 1, Y, c); R.pset(X + 1, Y, c); R.pset(X, Y - 1, c); R.pset(X, Y + 1, c); }
  }
}

// la armella de latón de arriba de cada forma (de donde la coge el hilo)
const harm = (u, v, X, Y) => { const d = Math.hypot(u, v - 1); return v < 2.6 && Math.abs(d - 0.9) < 0.55 ? hl(H_LATON, 0.6 - u * 0.2, X, Y) : 0; };

// las cinco formas de la maqueta: fn(u, v, X, Y, t, o) en px de escala 1, con la v hacia abajo desde el hilo
const H_FORMAS = {
  // la esfera de 1561: roja, con su franja de latón y el aro que gira alrededor (lo de detrás del aro, tapado por ella)
  esfera(u, v, X, Y, t) {
    const r = 5.8, dv = v - 8.6, fi = t * 0.9, ry = 2.3 + Math.sin(fi) * 0.9, rx = 8.6, sl = 0.2 * Math.cos(fi * 0.5);
    const dv2 = dv - sl * u, e = (u / rx) ** 2 + (dv2 / ry) ** 2, g = Math.hypot(u / (rx * rx), dv2 / (ry * ry)) * 2, aro = Math.abs((e - 1) / (g || 1)) < 0.62;
    if (aro && dv2 > 0) return hl(H_LATON, 0.75 - u / rx * 0.35 + (Math.abs(u + 4 * Math.sin(fi)) < 0.8 ? 0.4 : 0), X, Y);
    if (u * u + dv * dv < r * r) {
      const f = hesf(u, dv, r);
      if (Math.hypot(u + 2.1, dv + 2.3) < 1) return H_BLANCO[4];
      if (Math.abs(dv + u * 0.12) < 0.7) return hl(H_LATON, f, X, Y);
      return hl(H_ROJO, f * 0.95 + (h(Math.floor(u * 2), Math.floor(v * 2), 3) - 0.5) * 0.12, X, Y);
    }
    if (aro) return hl(H_LATON, 0.3 - u / rx * 0.2, X, Y);
    if (v < 2.9) { if (Math.abs(u) < 0.45 && v > 2) return H_LATON[2]; return harm(u, v, X, Y); }
    return 0;
  },
  // el zepelín plateado (o.dir: hacia dónde mira la proa)
  dirigible(u0, v, X, Y, t, o) {
    const u = u0 * (o.dir ?? 1), cy = 9, dv = v - cy, rx = 10, ry = 3.9;
    if (u >= -12.2 && u <= -10.4 && Math.abs(dv) < 0.6 + 2.6 * Math.abs(Math.sin(t * 19))) return u > -11 ? H_PLATA[1] : H_PLATA[4];
    const eb = (u / rx) ** 2 + (dv / ry) ** 2;
    if (eb < 1) {
      let f = 0.88 - (dv / ry + 1) * 0.36 - Math.max(0, u - 6) * 0.04;
      if (Math.abs(((u + 32) % 3.2) - 1.6) < 0.28) f -= 0.18;
      if (dv > 0.3 && dv < 1.1) return hl(H_ROJO, f + 0.15, X, Y);
      if (dv < -2.6 && u < 2 && u > -6) f += 0.15;
      return hl(H_PLATA, f, X, Y);
    }
    const cola = -u - 6.4;
    if (cola > 0 && u > -10.6 && (dv < 0 ? -dv < 3.6 + cola * 0.85 : dv < 3.6 + cola * 0.85)) return hl(H_ROJO, dv < 0 ? 0.6 : 0.35, X, Y);
    if (Math.abs(u + 0.5) < 3.2 && v >= 12.4 && v < 14.6) { if (v > 13 && v < 13.9 && Math.abs(((u + 10) % 1.6) - 0.8) < 0.4) return Math.sin(t * 2 + u) > -0.6 ? hex('#ffd890') : hex('#b08a40'); return hl(H_MADERA, 0.55 - (v - 12.4) * 0.2, X, Y); }
    if (Math.abs(u) < 0.45 && v > 2.2 && v < 5.4) return H_PLATA[1];
    return harm(u0, v, X, Y);
  },
  // el cohete de punta roja, colgado de la punta
  cohete(u, v, X, Y, t) {
    if (v < 1.8) return harm(u, v + 0.4, X, Y);
    const L = 3.2 + Math.sin(t * 13) * 1.1 + Math.sin(t * 7.7) * 0.7;
    if (v >= 16 && v < 16 + L) { const q = (v - 16) / L, hw = 2.1 * (1 - q) + 0.3 * Math.sin(t * 21 + v); if (Math.abs(u) < hw) return Math.abs(u) < hw * 0.45 && q < 0.7 ? hex('#fff6c8') : q < 0.5 ? hex('#ffd070') : hex('#ff7a2a'); return 0; }
    if (v >= 14.6 && v < 16 && Math.abs(u) < 2.3) return hl(H_PLATA, 0.5 - u * 0.15, X, Y);
    const fin = v > 10.6 && v < 16.4 && Math.abs(u) >= 3.3 && Math.abs(u) < 3.3 + (v - 10.6) * 0.6;
    if (fin) return hl(H_ROJO, u < 0 ? 0.75 : 0.35, X, Y);
    const hw = v < 6.2 ? (v - 1.8) / 4.4 * 3.4 + 0.2 : 3.4;
    if (v <= 14.6 && Math.abs(u) < hw) {
      const f = 0.82 - (u / hw) * 0.4 - (Math.abs(u / hw) > 0.8 ? 0.15 : 0);
      if (v > 13 && Math.abs(u) < 0.7) return hl(H_ROJO, 0.4, X, Y);
      if (v < 6.2) return hl(H_ROJO, f, X, Y);
      const dp = Math.hypot(u, v - 8.3);
      if (dp < 1.6) return dp > 1.05 ? hl(H_LATON, 0.7 - u * 0.2, X, Y) : Math.hypot(u + 0.4, v - 7.9) < 0.5 ? H_VIDRIO[4] : hl(H_VIDRIO, 0.5 - (v - 8.3) * 0.2, X, Y);
      if (v > 11 && v < 12.1) return hl(H_ROJO, f, X, Y);
      return hl(H_BLANCO, f, X, Y);
    }
    return 0;
  },
  // el platillo: cúpula de cristal, disco de metal, lucecitas en ronda y el resplandor de debajo
  platillo(u, v, X, Y, t) {
    if (v < 2.8) return harm(u, v - 0.6, X, Y);
    const dd = Math.hypot(u, v - 7);
    if (v < 7 && dd < 3.9) return Math.hypot(u + 1.3, v - 5) < 0.8 ? H_VIDRIO[4] : hl(H_VIDRIO, hesf(u, v - 7, 3.9) * 0.9 + 0.1, X, Y);
    const q = 1 - (u / 10.5) ** 2;
    if (q > 0) {
      const top = 7.1 - 1.5 * q, bot = 8.3 + 2.3 * q;
      if (v >= top && v < bot) {
        if (v >= 7.6 && v < 8.6) { const ph = ((u + 30 + t * 4) % 3); if (ph < 1.1 && Math.abs(u) < 9.6) { const n = Math.floor((u + 30 + t * 4) / 3) % 3; return [hex('#ffd070'), hex('#7af0ff'), hex('#ff7a5a')][n]; } return hl(H_PLATA, 0.25, X, Y); }
        if (v < 7.6) return hl(H_PLATA, 0.95 - (u + 10) / 20 * 0.4, X, Y);
        return hl(H_PLATA, 0.55 - (v - 8.6) * 0.18 - u / 10.5 * 0.15, X, Y);
      }
    }
    if (v >= 10.4 && v < 11.4 && Math.abs(u) < 2.2) return 0.5 + Math.sin(t * 3) * 0.5 > 0.4 ? hex('#a8f8ff') : hex('#4ab8d0');
    return 0;
  },
  // el arbolito maya: el quetzal en la copa, el árbol del mundo de jade en cruz con sus cabezas de serpiente y la peana
  arbol(u, v, X, Y, t) {
    const sw = Math.sin(t * 1.7) * 0.5;
    if (v < 1.5) return harm(u - 0.4, v + 0.2, X, Y);
    // el quetzal
    if (Math.hypot(u - 2.5, v - 2.4) < 1.15) return Math.hypot(u - 2.9, v - 2.2) < 0.4 ? H_TINTA : hl(H_HOJA, 0.85, X, Y);
    if (u > 3.4 && u < 4.6 && Math.abs(v - 2.6) < 0.45) return H_LATON[3];
    if (((u - 0.4) / 2.3) ** 2 + ((v - 3.5) / 1.4) ** 2 < 1) return Math.hypot(u - 1.6, v - 4.1) < 0.9 ? hl(H_ROJO, 0.7, X, Y) : hl(H_HOJA, 0.8 - (v - 3.5) * 0.25, X, Y);
    { const q = (v - 3.4) / 5; if (q > 0 && q < 1) { const cu = -1.6 - q * 3.2 + Math.sin(t * 2.6 - q * 3) * q * 1.2; if (Math.abs(u - cu) < 0.55 + (1 - q) * 0.2) return hl(H_HOJA, 0.75 - q * 0.4, X, Y); } }
    // las hojas que se mecen
    if (Math.hypot(u + 2.6 - sw * 0.6, v - 5.8) < 1.7 || Math.hypot(u - 2.7 - sw * 0.6, v - 6) < 1.6) return hl(H_HOJA, 0.7 - (v - 5.8) * 0.2 + (h(Math.floor(u * 2), Math.floor(v * 2), 7) - 0.5) * 0.3, X, Y);
    // los brazos de la cruz con las cabezas de serpiente
    for (const sg of [-1, 1]) { const d = Math.hypot(u - sg * 6.9, v - 9.2); if (d < 1.5) return Math.hypot(u - sg * 7.3, v - 8.9) < 0.45 ? H_ROJO[3] : hl(H_JADE, 0.85 - (v - 8) * 0.2, X, Y); }
    if (Math.abs(u) < 6.4 && v >= 8.6 && v < 10) return hl(H_JADE, 0.8 - (v - 8.6) * 0.35, X, Y);
    for (const sg of [-1, 1]) if (Math.abs(u - sg * 3.6) < 0.5 && v >= 10 && v < 11.8) return Math.floor(v * 2) % 2 ? H_LATON[3] : H_JADE[3];
    // el tronco
    if (Math.abs(u) < 1.2 && v >= 4.4 && v < 16.2) return hl(H_JADE, 0.7 - u * 0.3 - (Math.floor(v * 1.4) % 3 === 0 ? 0.25 : 0), X, Y);
    // la peana
    if (Math.abs(u) < 4 && v >= 16.2 && v < 18.4) return hl(H_MADERA, v < 16.9 ? 0.85 : 0.45 - u * 0.05, X, Y);
    return 0;
  },
};

// h_libroAbierto: el libro abierto de c_libro (de cara, o en perspectiva sobre la mesa con o.mesa)
function h_libroAbierto(R, x, y, t, o, s) {
  const mesa = !!o.mesa, m = mesa ? 0.55 : 1, sc = (v) => (mesa ? 0.8 + 0.2 * v / 20 : 1), hoja = o.hoja ?? 0;
  const SUE = hex('#4a7aff'), SUEL = hex('#a8c8ff'), TIN = hex('#3a3050'), SEP = hex('#6a4a34');
  // las motas del sueño: flotan despacio dentro de cada dibujo
  const motas = []; for (let k = 0; k < 10; k++) { const lado = k < 5 ? -1 : 1, q = (t * (0.08 + (k % 3) * 0.03) + h(k, 1, 9)) % 1; motas.push([lado * (2.6 + h(k, 2, 9) * 10), 16.5 - q * 14, k]); }
  if (o.sombra !== false) h_sombra(R, x + 2 * s, y, 16 * s, 1.5 * s, 0.28);
  const pagina = (u, v, X, Y) => {
    if (Math.abs(u) > 15 || v < 0 || v > 20) return 0;
    if (Math.abs(u) > 14.2 || v > 19.3) return hl(H_AZUL, 0.6, X, Y);   // la tapa asoma por el borde
    const au = Math.abs(u);
    // la hoja que pasa
    if (hoja > 0 && hoja < 1) { const pw = 13.6 * Math.cos(Math.PI * hoja), a0 = Math.min(0.4, 0.4 + pw), a1 = Math.max(0.4, 0.4 + pw); if (u >= a0 && u <= a1) return hl(H_PAPEL, 0.55 + (pw > 0 ? (u - 0.4) / 14 : -(u - 0.4) / 14) * 0.4, X, Y); }
    if (au < 0.5) return H_PAPEL[0];
    let c = hl(H_PAPEL, Math.min(1, 0.35 + au / 4 * 0.5) - (v < 1 ? 0.2 : 0), X, Y);
    // los dibujos: un rectángulo por página con su borde de sueño
    const ru = au - 7.6, rv = v - 9.6, dB = Math.min(5.6 - Math.abs(ru), 7.6 - Math.abs(rv));
    if (dB < 0) return c;
    if (dB < 2.2 && (dB < 0.8 || ((X * 3 + Y * 5 + Math.floor(t * 6)) % 4) < (2.2 - dB) * 1.6)) c = dB < 0.6 ? SUE : u_mezcla(c, SUE, 0.55);
    for (const [mu, mv, k] of motas) if (Math.abs(u - mu) < 0.5 && Math.abs(v - mv) < 0.5 && Math.sin(t * 5 + k) > -0.3) return SUEL;
    if (u < 0) {
      // la nave y su rayo, y dos astronautas que bajan
      const bob = Math.sin(t * 1.6) * 0.6;
      if (Math.hypot(u + 7.6, v - 4.1) < 1.3 && v < 4.4) return TIN;
      if (Math.abs(u + 7.6) < 3.6 - Math.abs(v - 4.8) * 3 && Math.abs(v - 4.8) < 0.7) return TIN;
      if (v > 5.5 && v < 15.6 && Math.abs(u + 7.6) < 0.7 + (v - 5.5) * 0.28 && (X + Y) % 2) c = u_mezcla(c, hex('#f8e078'), 0.6);
      for (const [fu, fv] of [[-9, 9 + bob], [-6.1, 11.8 - bob]]) {
        if (Math.hypot(u - fu, v - fv) < 0.9) return Math.hypot(u - fu + 0.3, v - fv + 0.3) < 0.35 ? TIN : hex('#f4f4ff');
        if (Math.abs(u - fu) < 0.7 && v > fv + 0.8 && v < fv + 2.6) return hex('#e8ecf8');
        if (Math.abs(u - fu) < 1.5 && Math.abs(v - fv - 1.3) < 0.35) return TIN;
      }
      if (Math.abs(v - 16.2) < 0.3) return SEP;
      return c;
    }
    // la pirámide escalonada y la gente de rodillas con los brazos en alto
    for (let k = 0; k < 4; k++) { const hw = 3.6 - k * 0.85, vt = 15.9 - (k + 1) * 1.4; if (Math.abs(u - 9.6) < hw && v > vt && v <= vt + 1.4) return Math.abs(v - vt) < 0.35 ? SEP : u_mezcla(c, SEP, 0.35); }
    for (const [fu, k] of [[3.6, 0], [5.6, 1], [7.3, 2]]) {
      const arr = Math.sin(t * 2.2 + k) * 0.3;
      if (Math.hypot(u - fu, v - 13.4) < 0.75) return SEP;
      if (Math.abs(u - fu - 0.2) < 0.6 && v > 14 && v < 15.4) return SEP;
      if (Math.abs(u - fu - 0.9) < 0.9 && v >= 15.2 && v < 15.9) return SEP;
      if ((Math.abs(u - fu - 0.8) < 0.3 || Math.abs(u - fu + 0.6) < 0.3) && v > 11.6 + arr && v < 13.4) return SEP;
    }
    if (Math.abs(v - 16.2) < 0.3) return SEP;
    // el sol de la página derecha
    if (Math.hypot(u - 4.6, v - 4.6) < 1.2) return hex('#e8a83a');
    return c;
  };
  const w = 15 * s, top = y - 20 * s * m;
  for (let Y = Math.floor(top); Y <= y; Y++) {
    const v = 20 - (y - Y - 0.5) / (s * m), k = sc(v);
    for (let X = Math.floor(x - w * k) - 1; X <= x + w * k + 1; X++) { const u = (X + 0.5 - x) / (s * k), c = pagina(u, v, X, Y); if (c) R.pset(X, Y, c); }
  }
  // el contorno de tinta de la tapa por fuera
  for (let Y = Math.floor(top); Y <= y; Y++) { const v = 20 - (y - Y - 0.5) / (s * m), k = sc(v); R.pset(Math.floor(x - w * k) - 1, Y, H_TINTA); R.pset(Math.ceil(x + w * k), Y, H_TINTA); }
  for (let X = Math.floor(x - w * sc(0)); X <= x + w * sc(0); X++) R.pset(X, Math.floor(top) - 1, H_TINTA);
  for (let X = Math.floor(x - w); X <= x + w; X++) R.pset(X, y + 1, H_TINTA);
  return [x - w, top, x + w, y];
}

const H_MENTA = hr('#26332e', '#3e5248', '#5a7466', '#7e9a8a', '#a8c4b2');

const H_CUERO = hr('#3a2214', '#5a3420', '#7a4a2a', '#9a643a', '#b8804e');

const H_PAJA = hr('#6a4a1a', '#9a7228', '#c89a3a', '#e0be5a', '#f4dc88');

const H_CRIST = hr('#1a2a2a', '#22383a', '#2e4a4a', '#46666a', '#9ac0c4');

const H_GAG = {
  maquina(R, x, y, t, o, s) {
    const cr = o.carro ?? 0, dir = o.dir ?? -1, vuela = cr > 0.2, q = vuela ? (cr - 0.2) / 0.8 : 0;
    const teclea = !!o.teclea, cx = teclea ? 4 - ((t * 1.6) % 8) : 0;   // el carro corre al teclear
    const tecla = teclea ? Math.floor(t * 9) : -1;
    const tiembla = !vuela && cr > 0 ? Math.sin(t * 60) * 0.5 : 0;
    h_sombra(R, x + 2 * s, y, 11 * s, 1.4 * s, 0.3);
    // el cuerpo: base, teclado, capó, cesta de tipos y la campanilla
    h_spr(R, x, y, s, 0, [-10, -9, 10, 0], (u, v, X, Y) => {
      if (v >= 0 || v < -8.4) return 0;
      if (Math.hypot(u - 7.6 - tiembla, v + 7.4) < 1.1 && v < -7.2) return hl(H_LATON, 0.8 - (u - 7.6) * 0.3, X, Y);   // la campanilla
      if (v >= -1.6) return Math.abs(u) < 9.4 ? hl(H_MENTA, 0.35 - (v + 1.6) * 0.15, X, Y) : (Math.abs(u) < 9.8 && v > -0.6 ? H_TINTA : 0);
      if (v >= -5) {   // el teclado en tres filas
        const hw = 9 - (v + 5) * 0.15; if (Math.abs(u) > hw) return 0;
        const fila = Math.floor((v + 5) / 1.15), cu = u + 9 - (fila % 2) * 0.7, col = Math.floor(cu / 1.65), du = cu - col * 1.65 - 0.82, dvv = (v + 5) - fila * 1.15 - 0.57;
        if (Math.abs(u) < 3.8 && v > -1.9) return hl(H_PLATA, 0.4, X, Y);   // la barra espaciadora
        if (Math.hypot(du, dvv) < 0.58) return (col * 3 + fila) % 11 === tecla % 11 ? H_PLATA[1] : hl(H_BLANCO, 0.8 - dvv * 0.4, X, Y);
        return hl(H_MENTA, 0.3, X, Y);
      }
      if (v >= -7.2) { if (Math.abs(u) < 3.2 && v < -6.2) return hl(H_PLATA, 0.25 + Math.abs(u) * 0.08, X, Y); return Math.abs(u) < 8.4 ? hl(H_MENTA, 0.85 - (v + 7.2) * 0.12 - u * 0.02, X, Y) : 0; }
      if (Math.abs(u) < 7.4) return hl(H_MENTA, 0.6, X, Y);
      return 0;
    });
    // el carro: rodillo, pomos, palanca y hoja (en su sitio o volando)
    const carro = (u, v, X, Y) => {
      if (v > -1.8 && v <= 0 && Math.abs(u) < 9.4) return Math.abs(v + 1.2) < 0.35 ? hex('#5a5a62') : hex('#16161c');   // el rodillo
      if (Math.hypot(Math.abs(u) - 10.3, v + 0.9) < 1.1) return hl(H_PLATA, 0.55 - v * 0.1, X, Y);                       // los pomos
      if (u < -10 && u > -12.4 && v > -3.4 && v < -2.6) return H_PLATA[3];                                                  // la palanca
      if (u > -12.4 && u < -11.6 && v > -3.4 && v < -1) return H_PLATA[2];
      if (Math.abs(u) < 5 && v > -9 && v <= -1.8) { if (Math.abs(v + 6.6) < 0.25 && u < 3.4 || Math.abs(v + 5.1) < 0.25 && u < 1.6 || Math.abs(v + 3.6) < 0.25 && u < 4 - ((t * 1.6) % 8) * 0.4) return hex('#8a8478'); return hl(H_PAPEL, 0.8 - (u + 5) * 0.03, X, Y); }
      return 0;
    };
    let cxp = x + cx * s, cyp = y - 7.4 * s, rot = 0;
    if (vuela) { cxp += dir * q * 70 * s; cyp -= Math.sin(Math.PI * Math.min(1, q * 1.1)) * 22 * s - q * 4 * s; rot = dir * q * 7; for (let k = 1; k <= 3; k++) { const lx = cxp - dir * (12 + k * 4) * s; R.linea(Math.round(lx), Math.round(cyp - 4 * s + k * 3 * s), Math.round(lx - dir * 6 * s), Math.round(cyp - 4 * s + k * 3 * s), hex('#e8e4da'), 2); } }
    h_spr(R, cxp, cyp, s, rot, [-12.6, -9.2, 11.6, 0.2], carro);
    // las ondas de la campanilla
    if (cr > 0 && cr < 0.35) { const a = 1 - cr / 0.35, bx = x + 7.6 * s, by = y - 8.6 * s; for (let k = 1; k <= 2; k++) { const rr = (2 + k * 2 + (t * 8) % 2) * s; for (let an = -1.2; an <= 1.2; an += 0.25) { R.pset(Math.round(bx + Math.cos(an - Math.PI / 2) * rr * 1.2), Math.round(by + Math.sin(an - Math.PI / 2) * rr), a > 0.4 ? H_LATON[4] : H_LATON[3]); } } }
    return { carro: [cxp, cyp], caja: [x - 10 * s, y - 16 * s, x + 10 * s, y] };
  },
  ruedas(R, x, y, t, o, s) {
    const ru = o.rueda, ch = o.choque ?? 0, r = 7;
    const f1 = ru != null ? ru * 26 : t * 1.4, f2 = ru != null ? ru * 19 + 1 : t * 1.1 + 1;
    const dx = ru != null ? (Math.sin(ru * 31) * 4 + Math.sin(ru * 13) * 2) * s : 0, dy = ru != null ? -Math.abs(Math.sin(ru * 23)) * 3 * s * (1 - ch) : 0;
    const sq = 1 - Math.sin(Math.PI * Math.min(1, ch * 2)) * 0.3;
    const cx = x + dx, cy = y - r * s + dy;
    h_sombra(R, cx + 1 * s, y, (7 - dy / s * 0.4) * s, 1.3 * s, 0.3);
    const ojo = (a) => Math.abs(((a / (Math.PI * 2) * 8) % 1 + 1) % 1 - 0.5) < 0.12;
    h_spr(R, cx, cy, s, 0, [-8, -8, 8, 8], (u, v, X, Y) => {
      // aro 1: gira sobre el eje vertical (elipse de ancho variable); aro 2: sobre el horizontal
      const rx1 = Math.max(0.8, r * Math.abs(Math.cos(f1))), ry2 = Math.max(0.8, r * Math.abs(Math.sin(f2)));
      const e1 = Math.hypot(u / rx1, v / r), e2 = Math.hypot(u / r, v / ry2);
      const t1 = 0.9 / Math.min(rx1, r) + 0.06, t2 = 0.9 / Math.min(ry2, r) + 0.06;
      const in1 = Math.abs(e1 - 1) < t1, in2 = Math.abs(e2 - 1) < t2;
      const fr1 = u * Math.sin(f1) >= 0, fr2 = v * Math.cos(f2) <= 0;
      const pinta1 = (luz) => ojo(Math.atan2(v, u) + f1 * 0.3) ? H_BLANCO[4] : hl(H_LATON, luz - v / r * 0.25, X, Y);
      const pinta2 = (luz) => ojo(Math.atan2(v, u) + f2 * 0.5) ? hex('#a8f0ff') : hl(H_LATON, luz - u / r * 0.25, X, Y);
      if (in1 && fr1) return pinta1(0.75);
      if (in2 && fr2) return pinta2(0.7);
      if (Math.hypot(u, v) < 1.6) return Math.hypot(u + 0.5, v + 0.5) < 0.5 ? H_LATON[4] : hl(H_LATON, hesf(u, v, 1.6), X, Y);
      if (Math.abs(u) < 0.4 && Math.abs(v) < r) return H_LATON[1];   // el eje
      if (in2) return pinta2(0.3);
      if (in1) return pinta1(0.3);
      return 0;
    }, { k: sq });
    if (ch > 0 && ch < 1) h_destello(R, cx + (o.dir ?? 1) * 8 * s, cy, 9 * s, ch, t);
    return { centro: [cx, cy] };
  },
  linterna(R, x, y, t, o, s) {
    const ang = typeof o.dir === 'number' ? o.dir : o.dir === 'izq' ? Math.PI : 0;
    let on = o.encendida === false ? 0 : 1;
    if (o.parpadeo != null && o.parpadeo < 1) { const p = o.parpadeo, n = Math.floor(p * 18); on = h(n, 3, 11) < 0.45 + p * 0.3 ? 0 : 0.5 + h(n, 4, 11) * 0.5; }
    else if (on) on = 0.9 + Math.sin(t * 23) * 0.05 + Math.sin(t * 7) * 0.05;
    const ca = Math.cos(ang), sa = Math.sin(ang), lx = x + 5.6 * s * ca, ly = y + 5.6 * s * sa;
    // el haz: un cono que aclara lo de debajo, con motas de polvo
    if (on > 0) {
      const Lh = o.largo ?? 60 * s, ab = 0.3, cal = hex('#fff2c0');
      const xs = [lx, lx + Math.cos(ang - ab) * Lh, lx + Math.cos(ang + ab) * Lh], ys = [ly, ly + Math.sin(ang - ab) * Lh, ly + Math.sin(ang + ab) * Lh];
      for (let Y = Math.max(0, Math.floor(Math.min(...ys))); Y <= Math.min(179, Math.ceil(Math.max(...ys))); Y++) for (let X = Math.max(0, Math.floor(Math.min(...xs))); X <= Math.min(319, Math.ceil(Math.max(...xs))); X++) {
        const ddx = X - lx, ddy = Y - ly, d = ddx * ca + ddy * sa; if (d <= 0 || d > Lh) continue;
        const lat = Math.abs(-ddx * sa + ddy * ca) / (d * Math.tan(ab) + 1.5); if (lat > 1) continue;
        let f = (1 - d / Lh) * (1 - lat * lat) * 0.55 * on; if (lat > 0.85 && (X + Y) & 1) f *= 0.5;
        h_aclara(R, X, Y, cal, f);
      }
      for (let k = 0; k < 7; k++) { const d = ((h(k, 1, 12) + t * (0.03 + k * 0.006)) % 1) * Lh * 0.9, la = (h(k, 2, 12) - 0.5) * 1.4 * Math.tan(ab) * d + Math.sin(t + k) * 1.5; const X = Math.round(lx + ca * d - sa * la), Y = Math.round(ly + sa * d + ca * la); if (Math.sin(t * 3 + k * 1.7) > 0) h_aclara(R, X, Y, 0xffffffff, 0.6 * on); }
    }
    h_sombra(R, x + 1 * s, y + 3 * s, 6 * s, 1 * s, 0.25);
    h_spr(R, x, y, s, ang, [-6.4, -2.8, 6, 2.8], (u, v, X, Y) => {
      if (u < -6.2 || u > 5.8) return 0;
      if (u > 5.2) return Math.abs(v) < 2.3 ? (on > 0 ? (Math.abs(v + 0.6) < 0.6 ? 0xffffffff : hex('#fff2a8')) : hl(H_VIDRIO, 0.4, X, Y)) : 0;
      const hw = u > 1.4 ? 1.4 + (u - 1.4) * 0.26 : 1.4;
      if (Math.abs(v) > hw) return Math.abs(u + 1) < 0.8 && v < 0 && v > -2.1 ? hl(H_ROJO, 0.7, X, Y) : 0;   // el botón
      const f = 0.7 - v / hw * 0.4;
      if (u < 0.4 && u > -5.6 && Math.abs(((u + 10) % 1.1) - 0.55) < 0.22) return hl(H_PLATA, f - 0.35, X, Y);   // las estrías
      if (u > 1.2 && u < 1.8) return hl(H_PLATA, f - 0.2, X, Y);
      return hl(H_PLATA, f, X, Y);
    });
    if (on > 0.3) h_aclara(R, Math.round(lx + ca), Math.round(ly + sa), 0xffffffff, 0.8);
    return { lente: [lx, ly] };
  },
  escoba(R, x, y, t, o, s) {
    const dir = o.dir ?? -1, barre = o.barre ?? 1;
    const TC = C.tierraN, TCL = hex('#f4dcb8'), PIE = C.piedraN, PIES = C.piedraNS;
    const brocha = (X, Y, k) => { for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) if (Math.abs(i) + Math.abs(j) < 2) R.pset(X + i, Y + j, (X + Y + i) % 5 === 0 ? TCL : TC); if (k % 3 === 0) { R.pset(X, Y - 2, PIES); R.pset(X + 1, Y + 2, PIE); } };
    // la raya barrida de detrás y la espiral
    const ra = o.raya ?? 0; for (let i = 0; i <= ra; i++) brocha(Math.round(x + dir * 2 * s + dir * i), Math.round(y + Math.sin(i * 0.3) * 0.4), i);
    const ep = o.espiral ?? 0;
    if (ep > 0) {
      const ce = o.centro ?? [x - dir * 14 * s, y], r0 = Math.hypot(x - ce[0], (y - ce[1]) / 0.45), a0 = Math.atan2((y - ce[1]) / 0.45, x - ce[0]), vueltas = 2.2 * ep, N = Math.ceil(vueltas * 60);
      for (let k = 0; k <= N; k++) { const q = k / N * vueltas, rr = r0 * (1 - q / 2.6), an = a0 - dir * q * Math.PI * 2; brocha(Math.round(ce[0] + Math.cos(an) * rr), Math.round(ce[1] + Math.sin(an) * rr * 0.45), k); }
    }
    // el polvo que levanta
    if (barre > 0) for (let k = 0; k < 6; k++) { const q = (t * 0.9 + k / 6) % 1, X = Math.round(x - dir * (3 + q * 10) * s + Math.sin(k * 3 + t * 4) * 2), Y = Math.round(y - 1 - q * 7 * s); if (q < 0.8) h_aclara(R, X, Y, hex('#e8d0a8'), 0.7 - q * 0.6); }
    const ang = dir * 0.5 + Math.sin(t * 6) * 0.16 * barre;
    h_spr(R, x, y, s, ang, [-5, -23, 5, 0], (u, v, X, Y) => {
      if (v > -6.5 && v < 0) { const hw = 2.4 + (v + 6.5) * 0.36; if (Math.abs(u) < hw) { if (v < -5.2) return hl(H_ROJO, 0.55 - u * 0.1, X, Y); if (Math.abs(v + 3.8) < 0.45) return hl(H_HOJA, 0.6, X, Y); const br = Math.abs(((u * 2.2 + 30) % 1.4) - 0.7) < 0.25; return hl(H_PAJA, (br ? 0.35 : 0.75) - u / hw * 0.2 + (h(Math.floor(u * 3), 1, 13) - 0.5) * 0.3, X, Y); } return 0; }
      if (v <= -6.5 && v > -23 && Math.abs(u) < 0.75) return hl(H_MADERA, 0.65 - u * 0.4 - (Math.floor(-v * 1.3) % 5 === 0 ? 0.15 : 0), X, Y);
      return 0;
    });
    // las briznas sueltas en el suelo
    for (let k = 0; k < 3; k++) R.pset(Math.round(x + (k - 1) * 4 * s + Math.sin(t * 6 + k) * 1.5), y, H_PAJA[3]);
    return { punta: [x + Math.sin(ang) * 23 * s, y - Math.cos(ang) * 23 * s] };
  },
  gafas(R, x, y, t, o, s) {
    const mod = o.modelo ?? 0, marco = mod === 1 ? H_LATON : mod === 2 ? H_ROJO : hr('#0e0a10', '#1a141e', '#2a2230', '#3e3446', '#5a4e62');
    const br = ((t * 0.35) % 1) * 22 - 8;
    h_spr(R, x, y, s, 0, [-7.4, -3, 7.4, 3], (u, v, X, Y) => {
      const au = Math.abs(u), lu = au - 3.6;
      // la forma de cada cristal: rectangular, redonda o de ojo de gato
      const d = mod === 1 ? Math.hypot(lu, v + 0.1) / 2.4 : mod === 2 ? Math.max(Math.abs(lu) / 3, Math.abs(v - 0.4 + lu * 0.18 * Math.sign(u) * (u < 0 ? -1 : 1) * 0.6) / 2) : Math.max(Math.abs(lu) / 3.1, (v < 0 ? -v / 2.2 : v / 1.9));
      const grosor = mod === 1 ? 0.22 : 0.3;
      if (d < 1 - grosor) {
        if (o.soles) { for (let k = 0; k < 3; k++) { const su = (k - 1) * 1.5, sv = -0.3 + (k === 1 ? -0.5 : 0); if (Math.hypot(lu - su, v - sv) < 0.6 + (Math.sin(t * 6 + k) > 0.3 ? 0.2 : 0)) return k === 1 ? 0xffffffff : hex('#fff0a0'); if (Math.hypot(lu - su, v - sv) < 1.1 && (X + Y) & 1) return hex('#c8a050'); } }
        if (Math.abs(u + v * 0.8 - br) < 0.6) return H_CRIST[4];
        return hl(H_CRIST, 0.75 - (v + 2) / 4 * 0.6, X, Y);
      }
      if (d < 1 + (mod === 1 ? 0.05 : 0.12)) return hl(marco, v < 0 ? 0.8 : 0.45, X, Y);
      if (au < 0.9 && v > -1.6 && v < -0.6) return hl(marco, 0.6, X, Y);   // el puente
      if (au > 6.2 && au < 7.4 && v > -1.8 && v < -0.8) return hl(marco, 0.35, X, Y);   // las patillas
      return 0;
    });
  },
  reloj(R, x, y, t, o, s) {
    const rf = o.reflejo;
    if (rf) {
      const [rx, ry] = rf, jx = rf[0] + Math.sin(t * 7) * 1.2 * s, jy = rf[1] + Math.cos(t * 5.3) * 1 * s, N = Math.max(1, Math.hypot(jx - x, jy - y));
      for (let i = 4; i < N; i += 3) h_aclara(R, Math.round(x + (jx - x) * i / N), Math.round(y + (jy - y) * i / N), hex('#ffb060'), 0.25);
      const rh = 9 * s; for (let j = -rh; j <= rh; j++) for (let i = -rh; i <= rh; i++) { const dd = Math.hypot(i, j) / rh; if (dd < 1) h_aclara(R, Math.round(jx + i), Math.round(jy + j), hex('#ff9a3a'), (1 - dd) * (1 - dd) * 0.7); }
      R.disco(Math.round(jx), Math.round(jy), Math.max(2, Math.round(2.4 * s)), hex('#ff8a2a')); R.disco(Math.round(jx), Math.round(jy), Math.max(1, Math.round(1.5 * s)), hex('#ffb050')); R.pset(Math.round(jx - 0.6 * s), Math.round(jy - 0.6 * s), hex('#fff0c0'));
      void rx; void ry;
    }
    const am = t * 0.8, ah = t * 0.07;
    h_spr(R, x, y, s, 0, [-7.2, -3.4, 7.2, 3.4], (u, v, X, Y) => {
      const d = Math.hypot(u, v);
      if (d < 2.1) {
        const pu = u, pv = v;
        const enAguja = (a, L) => { const ax = Math.sin(a), ay = -Math.cos(a), p = pu * ax + pv * ay; return p > -0.2 && p < L && Math.abs(pu * ay - pv * ax) < 0.35; };
        if (enAguja(am, 1.8) || enAguja(ah, 1.2)) return H_TINTA;
        if (d < 0.4) return H_ROJO[2];
        return hl(H_PAPEL, 0.95 - (v + 2) * 0.12, X, Y);
      }
      if (d < 2.9) { const g = Math.atan2(v, u) - t * 1.3; return Math.cos(g) > 0.93 ? H_LATON[4] : hl(H_LATON, 0.6 - v * 0.15, X, Y); }
      if (u > 2.6 && u < 3.6 && Math.abs(v) < 0.6) return H_LATON[3];   // la corona
      if (Math.abs(v) < 1.6 && Math.abs(u) < 7.2) return Math.abs(Math.abs(v) - 1) < 0.22 && Math.floor(u * 1.5) % 2 ? H_CUERO[4] : hl(H_CUERO, 0.6 - v * 0.15, X, Y);
      return 0;
    });
    return { reflejo: rf ?? null };
  },
  cristal(R, x, y, t, o, s) {
    const ha = o.halo ?? 0, ce = o.centro ?? [x, y], rr = o.radio ?? 22 * s;
    if (o.luz && ha > 0) { const [lx, ly] = o.luz, N = Math.hypot(x - lx, y - ly); for (let i = 0; i < N; i++) { const X = Math.round(lx + (x - lx) * i / N), Y = Math.round(ly + (y - ly) * i / N); h_aclara(R, X, Y, hex('#fff6d0'), 0.5 * ha); h_aclara(R, X, Y + 1, hex('#fff6d0'), 0.25 * ha); } }
    if (ha > 0) {
      // el anillo de 22°: rojo por dentro, blanco en medio, azul por fuera, que se abre con o.halo
      const R0 = rr * (0.4 + 0.6 * Math.min(1, ha * 1.3));
      for (let j = -Math.ceil(R0 + 3); j <= R0 + 3; j++) for (let i = -Math.ceil(R0 + 3); i <= R0 + 3; i++) {
        const d = Math.hypot(i, j) - R0; if (d < -2.5 || d > 2.5) continue; const X = Math.round(ce[0] + i), Y = Math.round(ce[1] + j);
        const c = d < -1.2 ? hex('#ff7a5a') : d < 0.4 ? hex('#fff4d8') : d < 1.4 ? hex('#a8d8ff') : hex('#7aa8ff'); h_aclara(R, X, Y, c, ha * (0.65 - Math.abs(d) * 0.18) * (0.85 + Math.sin(Math.atan2(j, i) * 5 + t * 2) * 0.15));
      }
      // los dos soles falsos, con su cola de color hacia fuera
      for (const sg of [-1, 1]) { const px = ce[0] + sg * R0, py = ce[1]; for (let k = 0; k < 10 * s; k++) h_aclara(R, Math.round(px + sg * k), Math.round(py), k < 3 * s ? hex('#ffe0a0') : hex('#c8d8ff'), ha * 0.6 * (1 - k / (10 * s))); for (let j = -2 * s; j <= 2 * s; j++) for (let i = -2 * s; i <= 2 * s; i++) { const dd = Math.hypot(i, j) / (2 * s); if (dd < 1) h_aclara(R, Math.round(px + i), Math.round(py + j), 0xffffffff, ha * (1 - dd) * 0.9); } }
    }
    h_spr(R, x, y, s, t * 0.25, [-3.6, -3.6, 3.6, 3.6], (u, v, X, Y) => {
      const a = Math.atan2(v, u), sec = Math.floor(((a + Math.PI) / (Math.PI / 3)) % 6), r6 = 3.2 * Math.cos(Math.PI / 6) / Math.cos(((a + Math.PI) % (Math.PI / 3)) - Math.PI / 6);
      const d = Math.hypot(u, v); if (d > r6) return 0;
      if (d > r6 - 0.6) return hex('#e8f8ff');
      if (Math.abs(u) < 0.25 || Math.abs(v - u * 1.732) < 0.4 || Math.abs(v + u * 1.732) < 0.4) return hex('#c8ecff');
      return [hex('#9ad0f0'), hex('#bce4ff'), hex('#7ab8e0'), hex('#a8d8f4'), hex('#6aa8d8'), hex('#d8f4ff')][sec];
    }, { borde: true });
    // los destellos que titilan
    for (let k = 0; k < 3; k++) { if (Math.sin(t * 4 + k * 2.1) < 0.6) continue; const an = k * 2.1 + t * 0.3, X = Math.round(x + Math.cos(an) * 5 * s), Y = Math.round(y + Math.sin(an) * 5 * s); R.pset(X, Y, 0xffffffff); R.pset(X - 1, Y, hex('#c8ecff')); R.pset(X + 1, Y, hex('#c8ecff')); R.pset(X, Y - 1, hex('#c8ecff')); R.pset(X, Y + 1, hex('#c8ecff')); }
    return { centro: ce };
  },
};

// el viento de la visión: dobla juncos, palmeras y cortinas
const b_vientoQ = (o) => Math.min(1.2, Math.max(0, Math.min(1, o.vision ?? 0)) * 0.9 + (o.viento ?? 0));

// una casa de adobe de la aldea vista de cerca y de frente: el revoque con manchas, regueros bajo las vigas, grietas y
// desconchones que enseñan el ladrillo; el zócalo húmedo; el pretil de la azotea con su gárgola; las vigas de palmera que
// asoman con su sombra; el lado en escorzo (o.lado < 0: el izquierdo, en sombra; > 0: el derecho, al sol); la puerta
// con su dintel de tronco, las jambas y el umbral de piedra (el hueco queda oscuro: la cortina la pinta b_cortina, que
// se mueve); un ventanuco con celosía (o.ventana false lo quita; o.vx, o.vy, dónde); o.hornacina [fx, fy] con su
// candil; en la azotea o.estera (dátiles al sol), o.tinaja y o.lena (fx, dónde); o.escalera (fx) la escalera de mano.
// Devuelve el hueco de la puerta [x0, y0, x1, y1] (o null).
function b_casaG(R, x0, yb, w, al, sem, o = {}) {
  const { rect, pset, linea } = R, x1 = x0 + w, y0 = yb - al;
  const Ad = ['#80603c', '#9c764c', '#b48c5e', '#c6a070', '#d6b484', '#e6c89a'].map(hex), Sd = ['#5e4228', '#6e4e30', '#7e5a38', '#8e6842'].map(hex);
  const ld = o.lado ?? -Math.max(3, Math.round(w * 0.1));
  for (let i = 1; i <= Math.abs(ld); i++) { const x = ld < 0 ? x0 - i : x1 + i, ya = y0 + 1 + Math.round(i * 0.5), yz = yb - Math.round(i * 0.3);
    for (let y = ya; y <= yz; y++) { const n = h(x >> 1, y >> 1, sem + 9) * 0.6 + h(x, y, sem + 8) * 0.4; pset(x, y, ld < 0 ? Sd[Math.min(3, (n * 3.4) | 0)] : b_rampa(Ad, 3.3 + (n - 0.5) * 1.4 - (y > yz - 4 ? 1 : 0), x, y)); }
    pset(x, ya - 1, ld < 0 ? Sd[3] : Ad[5]); pset(x, ya - 2, ld < 0 ? Sd[2] : Ad[4]); }
  for (let y = y0; y <= yb; y++) for (let x = x0; x <= x1; x++) {
    const n = h(x >> 1, y >> 1, sem + 1) * 0.55 + h(x, y, sem + 2) * 0.45, luz = (x - x0) / w;
    let v = 1.5 + luz * 1.6 + (n - 0.5) * 1.3 + (b_ruido(x * 0.07, y * 0.09, sem + 5) - 0.5) * 1.4;
    if (y > yb - 6) v -= 1.3 * (1 - (yb - y) / 6);   // la humedad que sube del suelo
    if (y < y0 + 4) v -= 0.7;                        // la sombra del pretil
    let c = b_rampa(Ad, v, x, y);
    const vg = (x - x0 - 3) % 7; if ((vg === 0 || vg === 1) && x < x1 - 1 && y > y0 + 4 && y < y0 + 5 + h(x - vg, 3, sem + 6) * al * 0.45) c = b_mez(c, Sd[0], 0.28);   // los regueros bajo las vigas
    const ds = b_ruido(x * 0.17, y * 0.23, sem + 3) * 0.8 + b_ruido(x * 0.05, y * 0.06, sem + 13) * 0.2;
    if (ds > 0.8) { const fila = (y + 64) % 4, col = (x + (((y + 64) >> 2) & 1) * 3) % 6; c = fila === 0 || col === 0 ? hex('#8a6a4a') : h(x >> 1, y >> 2, sem + 4) > 0.5 ? hex('#a8643a') : hex('#b8744a'); }   // el ladrillo que asoma
    else if (ds > 0.78) c = Ad[0];
    else if (ds > 0.765 && h(x, y, sem + 7) > 0.5) c = Ad[5];
    const gr = b_ruido(x * 0.22, y * 0.05, sem + 11); if (Math.abs(gr - 0.5) < 0.016 && y > y0 + 8 && h(x >> 3, y >> 4, sem + 12) > 0.6) c = Sd[0];   // las grietas
    pset(x, y, c);
  }
  // el pretil con su remate redondeado y la gárgola de barro con su mancha
  rect(x0 - 1, y0 - 3, x1 + 1, y0 - 1, Ad[3]); rect(x0 - 1, y0 - 3, x1 + 1, y0 - 3, Ad[5]); rect(x0 - 1, y0 - 1, x1 + 1, y0 - 1, Ad[1]);
  for (let x = x0; x <= x1; x += 5) pset(x, y0 - 2, Ad[2]);
  { const gx = ld > 0 ? x0 + 2 : x1 - 3; rect(gx, y0 + 1, gx + 2, y0 + 2, hex('#8a5a36')); pset(gx + 1, y0 + 2, hex('#5a3a22')); for (let y = y0 + 3; y < y0 + Math.min(al - 4, 18); y++) if (h(gx, y, sem) > 0.25) pset(gx + 1 + (y % 3 === 0 ? 1 : 0), y, b_mez(R.pget(gx + 1, y), Sd[0], 0.45)); }
  // las vigas de palmera que asoman, con su sombra
  for (let x = x0 + 3; x < x1 - 2; x += 7) { pset(x, y0 + 2, hex('#5a3a22')); pset(x + 1, y0 + 2, hex('#8a6438')); pset(x, y0 + 3, hex('#4a3020')); pset(x + 1, y0 + 3, hex('#6a4a2a')); pset(x, y0 + 4, b_mez(Ad[1], hex('#000000'), 0.3)); pset(x + 1, y0 + 4, b_mez(Ad[1], hex('#000000'), 0.2)); }
  let hueco = null;
  if (o.puerta !== false) { const pw = o.pw ?? Math.max(6, Math.round(w * 0.2)), ph = o.ph ?? Math.min(al - 8, Math.round(pw * 1.7)), px = x0 + Math.round((w - pw) * (o.px ?? 0.3)), py = yb - ph;
    for (let y = py; y <= yb; y++) for (let x = px; x <= px + pw; x++) pset(x, y, b_rampa(['#120a06', '#1e130b', '#2c1d11'].map(hex), (y - py) / ph * 1.4 + (x - px) / pw * 0.8, x, y));
    rect(px - 3, py - 3, px + pw + 3, py - 1, hex('#6a4a2a')); rect(px - 3, py - 3, px + pw + 3, py - 3, hex('#a8804a')); for (let x = px - 2; x <= px + pw + 2; x += 3) pset(x, py - 2, hex('#4a3020'));
    rect(px - 3, py, px + pw + 3, py, b_mez(Ad[1], hex('#000000'), 0.3));
    linea(px, py, px, yb, Sd[0]); linea(px + 1, py, px + 1, yb, Sd[1]);
    rect(px - 2, yb - 1, px + pw + 2, yb, hex('#8a8272')); rect(px - 2, yb - 1, px + pw + 2, yb - 1, hex('#c8bca8')); pset(px + 3, yb, hex('#6a6252'));
    hueco = [px + 2, py, px + pw, yb - 2]; }
  if (o.ventana !== false && w > 26) { const vw = Math.max(5, Math.round(w * 0.1)), vx = x0 + Math.round(w * (o.vx ?? 0.74)), vy = y0 + (o.vy ?? 7);
    rect(vx - 1, vy - 1, vx + vw + 1, vy + vw - 1, Sd[1]); rect(vx, vy, vx + vw, vy + vw - 2, hex('#1a100a'));
    for (let i = 1; i < vw; i += 2) linea(vx + i, vy, vx + i, vy + vw - 2, hex('#7a5430'));
    linea(vx, vy + ((vw - 2) >> 1), vx + vw, vy + ((vw - 2) >> 1), hex('#6a4426'));
    rect(vx - 1, vy + vw - 1, vx + vw + 1, vy + vw - 1, Ad[5]); }
  if (o.hornacina) { const nx = x0 + Math.round(w * o.hornacina[0]), ny = y0 + Math.round(al * o.hornacina[1]);
    for (let y = ny - 7; y <= ny; y++) for (let x = nx - 3; x <= nx + 3; x++) { if (y < ny - 4 && Math.hypot(x - nx, (y - (ny - 4)) * 1.2) > 3.4) continue; pset(x, y, x < nx - 1 ? hex('#2a1a10') : hex('#3e2a1a')); }
    rect(nx - 4, ny + 1, nx + 4, ny + 1, Ad[5]); rect(nx - 2, ny - 1, nx + 1, ny, hex('#a8643a')); pset(nx + 2, ny - 1, hex('#a8643a')); pset(nx - 2, ny - 1, hex('#d88a5a')); }
  if (o.estera != null) { const sx = x0 + Math.round(w * o.estera); for (let i = 0; i < 14; i++) { pset(sx + i, y0 - 4, i % 2 ? hex('#c8b070') : hex('#a89050')); pset(sx + i, y0 - 5, i % 2 ? hex('#a89050') : hex('#d8c080')); if (i % 3 === 1) pset(sx + i, y0 - 6, hex('#8a3a1a')); if (i % 3 === 2) pset(sx + i, y0 - 6, hex('#b8581a')); } }
  if (o.tinaja != null) { const tx = x0 + Math.round(w * o.tinaja); R.disco(tx, y0 - 7, 3.2, hex('#a85a3a')); pset(tx + 1, y0 - 9, hex('#d88a5a')); pset(tx + 2, y0 - 8, hex('#c87a4a')); rect(tx - 1, y0 - 11, tx + 1, y0 - 10, hex('#7a3a2a')); pset(tx - 2, y0 - 6, hex('#7a3a2a')); }
  if (o.lena != null) { const lx = x0 + Math.round(w * o.lena); for (let i = 0; i < 4; i++) { linea(lx + i * 2, y0 - 4, lx + i * 2 + 6, y0 - 7 - (i & 1), i % 2 ? hex('#7a5a3a') : hex('#5a3e26')); } for (let i = 0; i < 5; i++) pset(lx + 2 + i * 2, y0 - 8 - (i % 2), hex('#6a8a3a')); }
  if (o.escalera != null) { const ex = x0 + Math.round(w * o.escalera); linea(ex, yb, ex + 5, y0 - 5, hex('#5a3c22')); linea(ex + 4, yb, ex + 9, y0 - 5, hex('#7a5530')); for (let y = yb - 3; y > y0 - 3; y -= 4) { const u = (yb - y) / (yb - y0 + 5); linea(Math.round(ex + u * 5), y, Math.round(ex + 4 + u * 5), y, hex('#9a7444')); } }
  return hueco;
}

// la cortina de lana a rayas de una puerta (hu = [x0, y0, x1, y1], el hueco): cuelga de su vara, va recogida a un lado
// con un cordón (deja ver lo oscuro de dentro), tiene pliegues con luz y sombra, flecos, y el bajo ondea con el viento w;
// lado 1 la recoge a la derecha, −1 a la izquierda; sem elige los colores
function b_cortina(R, hu, t, w, sem, lado = 1) {
  const { pset, linea } = R, [x0, y0, x1, y1] = hu, W = x1 - x0 + 1, H = y1 - y0 + 1;
  const Cs = [['#5a1c16', '#862c22', '#ac4430', '#cc6a44'], ['#1e2a50', '#304274', '#4a5e98', '#6c84b8'], ['#7a5a22', '#9a7632', '#b89244', '#d4b062']].map((l) => l.map(hex));
  const crudo = ['#9a8c6c', '#bcb090', '#dcd2b4'].map(hex);
  const yT = y0 + Math.round((H - 1) * 0.6);
  for (let y = y0; y <= y1; y++) { const u = (y - y0) / (H - 1), at = u < 0.6 ? 1 - 0.6 * b_suave(u / 0.6) : 0.4 + 0.22 * (u - 0.6) / 0.4, ww = Math.max(2, Math.round(W * at));
    const sw = Math.sin(t * 1.8 + u * 3.2 + sem) * (0.3 + w * 1.6) * u * u;
    for (let i = 0; i < ww; i++) { const x = Math.round((lado > 0 ? x1 - i : x0 + i) + sw); if (x < x0 - 1 || x > x1 + 1) continue;
      if (y === y1 && (x & 1)) continue;
      const cx = (lado > 0 ? ww - 1 - i : i) / ww, fr = Math.floor(cx * 7), pl = Math.sin(cx * W * 1.05 + sem) * 0.8;
      const P = fr % 3 === 1 ? crudo : Cs[(sem + fr) % 3]; let v = 1.7 + pl - u * 0.4 - (i === ww - 1 ? 0.9 : 0);
      pset(x, y, b_rampa(P, v, x, y)); } }
  // el cordón que la recoge, con su borla
  const xa = lado > 0 ? x1 - Math.round(W * 0.4) : x0, xb = lado > 0 ? x1 : x0 + Math.round(W * 0.4);
  linea(xa, yT, xb, yT, hex('#e0b850')); linea(xa, yT + 1, xb, yT + 1, hex('#a8802a'));
  const bx = lado > 0 ? x1 + 1 : x0 - 1; pset(bx, yT + 2, hex('#e0b850')); pset(bx, yT + 3, hex('#c89a3a')); pset(bx, yT + 4 + (Math.sin(t * 2 + sem) > 0 ? 1 : 0), hex('#a8802a'));
  // la vara
  linea(x0 - 2, y0 - 1, x1 + 2, y0 - 1, hex('#5a3a22')); pset(x0 - 2, y0 - 2, hex('#8a6438')); pset(x1 + 2, y0 - 2, hex('#8a6438'));
}

// un telar vertical de pesas apoyado en la pared: los dos postes, el enjullo de arriba con la tela ya tejida (rayas y
// rombos de lana roja, cruda, añil y ocre), la urdimbre tensa, la vara de lizos que va y viene (o.mueve), los manojos de
// hilos con sus pesas de barro que se mecen y, con o.grande, la lanzadera que cuelga de su hilo; o.tejido 0–1 (cuánto
// lleva tejido), o.viento; sombra en la pared a la izquierda
function b_telar(R, x0, y0, x1, y1, t, o = {}) {
  const { pset, linea, disco } = R, tej = o.tejido ?? 0.45, g = o.grande ? 1 : 0, w = o.viento ?? 0;
  const Mad = ['#3e2818', '#5a3c22', '#7a5530', '#9a7040', '#b88a52'].map(hex);
  for (let y = y0 - 2; y <= y1; y++) for (let k = 2; k <= 3 + g; k++) { const x = x0 - k; pset(x, y, b_mez(R.pget(x, y), hex('#2a1a10'), 0.35)); }   // la sombra en la pared
  // los postes
  for (const xp of [x0, x1 - 1 - g]) for (let y = y0 - 3; y <= y1; y++) for (let i = 0; i <= 1 + g; i++) pset(xp + i, y, i === 0 ? Mad[1] : i === 1 + g ? Mad[3] : Mad[2]);
  for (const xp of [x0, x1 - 1 - g]) for (let y = y0; y <= y1; y += 5) pset(xp, y, Mad[0]);
  // el enjullo de arriba
  for (let y = y0; y <= y0 + 2 + g; y++) for (let x = x0 - 3; x <= x1 + 3; x++) pset(x, y, y === y0 ? Mad[4] : y === y0 + 2 + g ? Mad[0] : Mad[2]);
  const cx0 = x0 + 2 + g, cx1 = x1 - 2 - g, yc0 = y0 + 3 + g, yk = y1 - 7 - 3 * g, yw = Math.round(yc0 + (yk - yc0) * tej * 0.7), bh = 4 + 2 * g;
  const Col = [['#6a1e18', '#962c22', '#b8442e'], ['#b4a684', '#d0c4a2', '#e8dec0'], ['#1e2a54', '#30437a', '#4a5e9c'], ['#8a6424', '#ac8434', '#cca04a']].map((l) => l.map(hex));
  for (let y = yc0; y <= yw; y++) for (let x = cx0; x <= cx1; x++) { const r = y - yc0, c = x - cx0, band = Math.floor(r / bh) % 4;
    let P = Col[band]; const rr = r % bh; if (band === 1 && Math.abs(((c + (Math.floor(r / bh) % 2) * 4) % 8) - 4) + Math.abs(rr - (bh - 1) / 2) <= 1.6 + g) P = Col[0];
    if (band === 3 && (c + rr) % 4 === 0) P = Col[2];
    pset(x, y, P[(c & 1) ? 1 : (r & 1) ? 2 : 1 - (y === yw ? 1 : 0)]); }
  for (let x = cx0; x <= cx1; x++) pset(x, yw + 1, Mad[0]);   // el borde de lo tejido
  // la urdimbre, los lizos y las pesas
  const abre = Math.sin(t * 0.9) > 0, yh = Math.round(yw + (yk - yw) * 0.35) + (abre ? 1 : 0), yv = Math.round(yw + (yk - yw) * 0.7);
  for (let x = cx0; x <= cx1; x += 1 + (1 - g)) for (let y = yw + 2; y <= yk; y++) { const par = ((x - cx0) >> (1 - g)) & 1, sag = Math.round(Math.sin((y - yw) / (yk - yw) * Math.PI) * 0.4);
    pset(x + sag * 0, y, (par === (abre ? 1 : 0) && y > yh) ? hex('#c8bc9c') : hex('#ece2c6')); }
  for (let x = x0 - 1; x <= x1 + 1; x++) { pset(x, yh, Mad[3]); pset(x, yh + 1, Mad[1]); pset(x, yv, Mad[2]); }
  const paso = o.grande ? 6 : 5, n = Math.floor((cx1 - cx0) / paso);
  for (let k = 0; k <= n; k++) { const xk = cx0 + k * paso + (paso >> 1), sx = Math.round(Math.sin(t * 1.3 + k * 0.7) * (0.5 + w * 1.5)), r = 1.4 + g;
    if (xk > cx1) continue; pset(xk, yk + 1, hex('#e8dec0')); linea(xk, yk + 1, xk + sx, yk + 3, hex('#d8ccae'));
    disco(xk + sx, yk + 4 + g, r, hex('#8a5232')); pset(xk + sx - 1, yk + 3 + g, hex('#b8784a')); pset(xk + sx, yk + 4 + g, hex('#3a2418')); }
  if (o.grande) { const lx = Math.round(cx0 + (cx1 - cx0) * 0.6 + Math.sin(t * 0.7) * 2), ly = yw + 12;
    linea(lx, yw + 1, lx + Math.round(Math.sin(t * 0.7 + 1) * 1.5), ly, hex('#b8442e'));
    for (let i = -4; i <= 4; i++) pset(lx + i + Math.round(Math.sin(t * 0.7 + 1) * 1.5), ly, Math.abs(i) > 2 ? Mad[3] : hex('#b8442e'));
    for (let i = -2; i <= 2; i++) pset(lx + i + Math.round(Math.sin(t * 0.7 + 1) * 1.5), ly + 1, hex('#862c22')); }
}

// el horno de pan (tannur): la cúpula de barro hecha a rollos con el lado en sombra, la boca de arriba con las brasas que
// laten y el resplandor, el respiradero de abajo con su brillo y, con tortas, las tortas en su estera a la izquierda
function b_horno(R, cx, yb, r, al, t, tortas = true) {
  const { pset, linea } = R, B = ['#5e3622', '#7a4a2c', '#945c36', '#ac7046', '#c28656', '#d89e6a'].map(hex);
  b_sombra(R, cx - r * 0.4, yb + 1, r * 1.4, 2.4, 0.7);
  for (let y = yb - al; y <= yb; y++) { const u = (y - (yb - al)) / al, ww = r * (0.6 + 0.4 * Math.sqrt(u));
    for (let x = Math.round(cx - ww); x <= Math.round(cx + ww); x++) { const l = (x - cx) / ww, n = h(x, y, 151) * 0.5 + h(x >> 1, y >> 1, 152) * 0.5;
      let v = 2.2 + l * 1.9 + (n - 0.5) * 1.1; if ((y - (yb - al)) % 4 === 0) v -= 0.8; if (Math.abs(l) > 0.88) v -= 0.9; if (y > yb - 2) v -= 0.8;
      pset(x, y, b_rampa(B, v, x, y)); } }
  linea(Math.round(cx - r * 0.3), yb - al + 4, Math.round(cx - r * 0.2), yb - al + 10, B[0]); linea(Math.round(cx + r * 0.45), yb - 6, Math.round(cx + r * 0.38), yb - 2, B[1]);
  // la boca y las brasas
  const ym = yb - al, rb = Math.round(r * 0.5), f = 0.5 + 0.5 * Math.sin(t * 7) * Math.sin(t * 3.1 + 1);
  for (let x = cx - rb - 1; x <= cx + rb + 1; x++) { pset(x, ym - 1, B[5]); pset(x, ym, B[2]); }
  for (let x = cx - rb; x <= cx + rb; x++) pset(x, ym - 2, h(x, Math.floor(t * 8), 153) > 0.6 - f * 0.3 ? hex('#ffd060') : h(x, 1, 154) > 0.5 ? hex('#e8602a') : hex('#a8301a'));
  for (let j = 3; j < 3 + Math.round(r * 0.5); j++) for (let x = cx - rb; x <= cx + rb; x++) { const k = (1 - (j - 3) / (r * 0.5)) * (0.35 + f * 0.25); if (k > b_bay(x, ym - j)) pset(x, ym - j, b_mez(R.pget(x, ym - j), hex('#ffb050'), 0.35)); }
  // el respiradero de abajo
  const vx = Math.round(cx + r * 0.15); for (let y = yb - 4; y <= yb; y++) for (let x = vx - 2; x <= vx + 2; x++) pset(x, y, y === yb - 4 && Math.abs(x - vx) === 2 ? B[2] : (h(x, Math.floor(t * 6) + y, 155) > 0.55 - f * 0.2 ? hex('#e8702a') : hex('#3a1a10')));
  if (tortas) { const tx = Math.round(cx - r - 14), ty = yb;
    for (let x = tx - 9; x <= tx + 9; x++) { pset(x, ty, x % 2 ? hex('#a89050') : hex('#c8b070')); pset(x, ty - 1, x % 2 ? hex('#c8b070') : hex('#a89050')); }
    for (let k = 0; k < 4; k++) { const by = ty - 2 - k * 2; for (let x = tx - 6 + (k & 1); x <= tx + 6 - (k & 1); x++) { pset(x, by, hex('#c8903a')); pset(x, by - 1, h(x, k, 156) > 0.8 ? hex('#7a4a1a') : hex('#e8b860')); } } }
}

// un niño de la aldea (7 px): el pelo, la cara, la túnica corta, el brazo y las piernas que corren
function b_nino(R, x, yb, t, ropa, d, corre) {
  const { pset, rect } = R, p = corre ? Math.floor(t * 9 + x * 0.01) % 2 : 0, piel = hex('#a8704a'), pelo = hex('#2a1a10');
  b_sombra(R, x, yb + 1, 3, 0.8, 0.7);
  pset(x - 1 + p, yb, piel); pset(x + 1 - p, yb, piel); pset(x - 1 + p, yb - 1, piel); pset(x + 1 - p, yb - 1, piel);
  rect(x - 1, yb - 4, x + 1, yb - 2, hex(ropa)); pset(x - d, yb - 2, b_mez(hex(ropa), hex('#000000'), 0.3)); pset(x + d * 2, yb - 3 - p, piel);
  pset(x, yb - 5, piel); pset(x + d, yb - 5, piel); pset(x - d, yb - 5, pelo); pset(x, yb - 6, pelo); pset(x - d, yb - 6, pelo); pset(x + d, yb - 6, hex('#3a2418'));
}

// dos niños que corren detrás de un aro por la calle (van y vuelven entre xc − amp y xc + amp): uno lo empuja con un
// palo, el aro rueda (el punto claro da la vuelta) y el otro corre detrás
function b_ninosAro(R, t, yb, xc, amp) {
  const { pset, linea } = R, ang = t * 0.42, x = xc + Math.sin(ang) * amp, d = Math.cos(ang) >= 0 ? 1 : -1, xa = Math.round(x + d * 8), ya = yb - 3;
  b_sombra(R, xa, yb + 1, 3, 0.7, 0.75);
  for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; pset(Math.round(xa + Math.cos(a) * 3), Math.round(ya + Math.sin(a) * 3), hex('#9a6a3a')); }
  const ar = -x / 3; pset(Math.round(xa + Math.cos(ar) * 3), Math.round(ya + Math.sin(ar) * 3), hex('#f0d090')); pset(Math.round(xa - Math.cos(ar) * 3), Math.round(ya - Math.sin(ar) * 3), hex('#5a3a1a'));
  linea(Math.round(x) + d * 2, yb - 4, xa - d * 3, ya + 1, hex('#6a4a2a'));
  b_nino(R, Math.round(x), yb - (Math.floor(t * 9) % 2), t, '#e8dcc0', d, true);
  b_nino(R, Math.round(x - d * 12), yb + 2 - (Math.floor(t * 9 + 1) % 2), t + 0.3, '#b8442e', d, true);
}

// una gallina que picotea: el cuerpo, la cola, la cresta roja y la cabeza que baja al suelo; da pasitos
function b_gallina(R, x, yb, t, d, sem) {
  const { pset, rect } = R, c = hex(sem % 2 ? '#ece4d4' : '#a8582a'), cS = hex(sem % 2 ? '#b8ac98' : '#6e3418'), pica = Math.sin(t * 2.3 + sem * 1.7) > 0.5, xx = x + Math.round(Math.sin(t * 0.3 + sem) * 3), dd = Math.cos(t * 0.3 + sem) >= 0 ? d : -d;
  b_sombra(R, xx, yb + 1, 3, 0.8, 0.75);
  pset(xx, yb, hex('#d8a030')); pset(xx + 1, yb, hex('#d8a030'));
  rect(xx - 2, yb - 3, xx + 2, yb - 1, c); pset(xx - 2, yb - 1, cS); pset(xx - 1, yb - 1, cS); pset(xx - dd, yb - 2, cS); pset(xx - dd * 3, yb - 4, cS); pset(xx - dd * 3, yb - 3, c); pset(xx - dd * 2, yb - 4, c);
  const hx = xx + dd * 3, hy = pica ? yb - 1 : yb - 4; pset(hx, hy, c); pset(hx, hy - 1, hex('#d83a2a')); pset(hx + dd, hy, hex('#e8b838')); pset(hx, hy + 1, hex('#d83a2a')); if (!pica) pset(xx + dd * 2, yb - 3, c);
}

// una paloma en un pretil que mueve la cabeza (y de vez en cuando se gira)
function b_paloma(R, x, y, t, sem) {
  const { pset } = R, d = Math.sin(t * 0.37 + sem) > 0 ? 1 : -1, cab = Math.sin(t * 5 + sem) > 0 ? 1 : 0;
  pset(x - 1, y, hex('#8a8c98')); pset(x, y, hex('#a8aab4')); pset(x + 1, y, hex('#8a8c98')); pset(x - d * 2, y, hex('#5a5c68')); pset(x, y + 1, hex('#c86a5a'));
  pset(x + d * (1 + cab), y - 1, hex('#6a7c8a')); pset(x + d * (2 + cab), y - 1, hex('#3a3a40')); pset(x, y - 1, hex('#9a9ca8'));
}

// una mujer pequeña de fondo que va con el cántaro en la cabeza
function b_aguadora(R, x, yb, t, d) {
  b_figura(R, x, yb, t, '#3e5a8a', 'anda', d, '#d8ccb0');
  R.pset(x, yb - 8, hex('#a85a3a')); R.pset(x + 1, yb - 8, hex('#c87a4a')); R.pset(x - 1, yb - 8, hex('#8a4a2a')); R.pset(x, yb - 9, hex('#a85a3a')); R.pset(x + d * 2, yb - 7, hex('#a8704a'));
}

// los huecos de las puertas de la aldea (los rellena b_aldeaFija al pintarse; las cortinas los usan)
const b_aldeaHu = { general: [], cerca: [] };

// el suelo de tierra apisonada de la calle o del patio: grano, terrones, rodadas en perspectiva hacia (160, fy) si
// rod, paja, guijarros y cagarrutas
function b_tierra(R, y0, y1, fy, rod, sem) {
  const { pset, linea } = R, T5 = ['#7e6242', '#987852', '#ae8e64', '#c2a276', '#d4b68a', '#e2c89e'].map(hex);
  for (let y = y0; y <= y1; y++) for (let x = 0; x < 320; x++) {
    const u = (y - y0) / (y1 - y0 + 1), n = h(x >> 1, y >> 1, sem) * 0.5 + h(x, y, sem + 1) * 0.5, pz = (x - 160) / Math.max(4, y - fy);
    let v = 1.9 + u * 0.9 + (n - 0.5) * 1.2 + (b_ruido(x * 0.045, y * 0.1, sem + 2) - 0.5) * 1.4;
    if (rod && y > y0 + 4) { const r = Math.min(Math.abs(pz - 0.52), Math.abs(pz + 0.48), Math.abs(pz - 0.82), Math.abs(pz + 0.78)); if (r < 0.03) v -= 1.2; else if (r < 0.055) v += 0.6; }
    let c = b_rampa(T5, v, x, y);
    if (h(x, y, sem + 3) < 0.01) c = T5[5]; else if (h(x, y, sem + 4) < 0.008) c = hex('#5a4228');
    pset(x, y, c); }
  for (let k = 0; k < 46; k++) { const x = Math.round(h(k, 1, sem + 5) * 318), y = Math.round(y0 + 3 + h(k, 2, sem + 5) * (y1 - y0 - 4)), l = 2 + (k % 3);   // paja
    linea(x, y, x + l, y + (k % 2 ? -1 : 0), k % 2 ? hex('#e0c870') : hex('#c8a84a')); }
  for (let k = 0; k < 26; k++) { const x = Math.round(h(k, 3, sem + 6) * 318), y = Math.round(y0 + 3 + h(k, 4, sem + 6) * (y1 - y0 - 4)), g = y > (y0 + y1) / 2 ? 1 : 0;   // guijarros
    pset(x, y, hex('#8a8272')); pset(x + 1, y, hex('#a8a090')); if (g) { pset(x, y - 1, hex('#c8c0b0')); pset(x + 2, y, hex('#6a6252')); } pset(x - 1, y + 1, b_mez(T5[1], hex('#000000'), 0.2)); }
}

// el fondo fijo de la calle de la aldea (general): el zigurat y la muralla en bruma, casitas lejanas, la fila de casas del
// fondo con sus puertas, la casa grande de la izquierda con su poyo, tinajas y escoba, la calle con rodadas y sombras
function b_aldeaFija(R) {
  const { rect, pset, linea } = R, hu = b_aldeaHu.general; hu.length = 0;
  const Z = ['#a49a8c', '#b8ae9e', '#cec4b0'].map(hex);
  b_zigurat(R, 58, 96, 1.3, Z);
  for (let x = 0; x < 320; x++) { const torre = (x % 70) < 10, yt = torre ? 82 : 88, al = (x % 4) < 2;
    for (let y = yt - (al ? 1 : 0); y <= 100; y++) pset(x, y, y === yt - (al ? 1 : 0) ? Z[2] : torre && (x % 70) === 9 ? Z[0] : (y + (x >> 2)) % 9 === 0 ? Z[0] : Z[1]); }
  for (let k = 0; k < 30; k++) { const x = Math.round(h(k, 1, 171) * 320), y = 90 + Math.round(h(k, 2, 171) * 4), c = hex('#8a957a');
    linea(x, y, x + (k % 2), y - 6, hex('#988e78')); for (let i = -3; i <= 3; i++) pset(x + (k % 2) + i, y - 6 + (Math.abs(i) > 1 ? 1 : 0), c); pset(x + (k % 2), y - 7, c); }
  b_tierra(R, 98, 179, 92, true, 172);
  b_casa(R, 80, 109, 16, 11, 173, { px: 0.4, ventana: false }); b_casa(R, 186, 108, 18, 10, 174, { px: 0.5, ventana: false }); b_casa(R, 300, 108, 18, 12, 175, { px: 0.2, ventana: false });
  // la fila de casas del fondo (base y 121) y su sombra corta sobre la calle
  const FILA = [[92, 44, 40, 176, { px: 0.22, estera: 0.45 }], [152, 38, 33, 177, { px: 0.16, tinaja: 0.75, ventana: false }], [208, 46, 44, 178, { px: 0.55, lena: 0.15, hornacina: [0.18, 0.62] }], [268, 50, 34, 179, { px: 0.62, vx: 0.12, escalera: 0.86 }]];
  for (const [x0, w, al, sem, op] of FILA) { const hq = b_casaG(R, x0, 121, w, al, sem, op); if (hq) hu.push([hq, sem]);
    const ld = Math.max(3, Math.round(w * 0.1)); for (let y = 122; y <= 126; y++) for (let x = x0 - ld - (y - 121) * 3 - 6; x < x0 + Math.round(w * 0.2); x++) if ((y - 121) < 4 || b_bay(x, y) > 0.5) pset(x, y, b_mez(R.pget(x, y), hex('#3a2414'), 0.32)); }
  // la casa grande de la izquierda (más cerca): de frente, con su lado al sol; el poyo, la escoba, la ristra de cebollas
  const hq = b_casaG(R, 0, 154, 70, 78, 180, { lado: 10, px: 0.4, pw: 20, ph: 36, vx: 0.74, vy: 14, hornacina: [0.14, 0.5], estera: 0.1 }); hu.push([hq, 180]);
  for (let y = 144; y <= 154; y++) for (let x = 0; x <= 14; x++) pset(x, y, y === 144 ? hex('#e6c89a') : y > 152 ? hex('#7e5e3c') : b_rampa(['#9c764c', '#b48c5e', '#c6a070'].map(hex), 1.2 + (h(x, y, 181) - 0.5) * 1.2 + x * 0.05, x, y));
  for (let k = 0; k < 5; k++) { R.disco(52 + (k % 3), 112 + k * 2, 1.8, k % 2 ? hex('#c89a5a') : hex('#e0b874')); pset(52 + (k % 3), 111 + k * 2, hex('#f0d8a0')); } linea(52, 106, 52, 111, hex('#7a6a3a'));   // la ristra
  linea(62, 154, 66, 128, hex('#7a5530')); for (let i = 0; i < 7; i++) linea(60 + i, 154, 62 + Math.round(i * 0.6), 146, i % 2 ? hex('#c8a84a') : hex('#a88a3a'));   // la escoba
  // dos tinajas junto a la puerta, con su sombra
  for (const [tx, r, al] of [[10, 6, 14], [86, 5, 11]]) { b_sombra(R, tx - 2, 157, r + 3, 1.6, 0.7);
    for (let j = 0; j <= al; j++) { const u = j / al, ww = r * Math.sin(Math.PI * (0.15 + u * 0.8)); for (let x = Math.round(tx - ww); x <= Math.round(tx + ww); x++) { const l = (x - tx) / (ww + 0.01); pset(x, 156 - j, b_rampa(['#5e2a1a', '#7e3e26', '#a25834', '#c47448', '#de9462'].map(hex), 1.8 + l * 1.6 + (h(x, j, 182) - 0.5) * 0.6, x, 156 - j)); } }
    rect(tx - 2, 156 - al - 2, tx + 2, 156 - al - 1, hex('#6a3020')); rect(tx - 2, 156 - al - 2, tx + 2, 156 - al - 2, hex('#c87a4a')); }
  // a la derecha: la leña apilada del horno y un cesto
  for (let k = 0; k < 9; k++) { const lx = 304 + (k % 3) * 5, ly = 158 - Math.floor(k / 3) * 4; R.disco(lx, ly, 2.2, hex('#7a5530')); pset(lx, ly, hex('#c8a060')); pset(lx + 1, ly - 1, hex('#e0bc80')); pset(lx - 1, ly + 1, hex('#4a3020')); }
  for (let y = 150; y <= 160; y++) for (let x = 238; x <= 252; x++) { const ww = 7 - (160 - y) * 0.15; if (Math.abs(x - 245) > ww) continue; pset(x, y, (x + y) % 3 === 0 ? hex('#8a6a3a') : (x + y) % 3 === 1 ? hex('#b8944e') : hex('#a8843e')); }
  for (let i = 0; i < 5; i++) R.disco(240 + i * 2.4, 149, 1.6, i % 2 ? hex('#b83a2a') : hex('#d85a3a'));   // granadas
}

// el fondo fijo del patio (cerca): la habitación alta de la izquierda con la puerta, el muro del patio con su pretil,
// la ristra de cebollas y ajos, la hornacina del candil, la escalera de mano, el estante de cuencos, la tinaja grande
// con su tapa de paño, la estera con el molino de mano y los dátiles, el suelo con paja y la sombra del muro
function b_aldeaCercaFija(R) {
  const { rect, pset, linea } = R, hu = b_aldeaHu.cerca; hu.length = 0;
  b_casaG(R, 62, 140, 258, 84, 190, { puerta: false, ventana: false, lado: 0 });
  const hq = b_casaG(R, 0, 140, 62, 112, 191, { lado: 0, px: 0.34, pw: 24, ph: 36, vx: 0.4, vy: 16 }); hu.push([hq, 191]);
  for (let y = 28; y <= 140; y++) { pset(62, y, hex('#5e4228')); pset(63, y, b_mez(R.pget(63, y), hex('#3a2414'), 0.4)); }
  b_tierra(R, 140, 179, 60, false, 192);
  for (let y = 140; y <= 150; y++) for (let x = 0; x < 320; x++) { const k = (150 - y) / 10; if (k * 0.8 > b_bay(x, y) * 0.9) pset(x, y, b_mez(R.pget(x, y), hex('#3a2414'), 0.3)); }   // la sombra al pie del muro
  // la ristra de cebollas y ajos y los manojos de hierbas
  linea(92, 66, 170, 70, hex('#7a6a3a')); for (const xp of [92, 170]) { rect(xp - 1, 64, xp + 1, 67, hex('#5a3a22')); }
  for (let k = 0; k < 13; k++) { const x = 98 + k * 6, y = 67 + Math.round((x - 92) * 0.05) + (k % 2) * 2;
    if (k % 4 === 3) { for (let j = 0; j < 7; j++) { pset(x - 1 + (j % 3), y + j, j % 2 ? hex('#5a7a2a') : hex('#7a9a3a')); } continue; }
    const cb = k % 4 === 1; R.disco(x, y + 4, cb ? 2.2 : 2.6, cb ? hex('#e8e0d0') : hex('#c8823a')); pset(x - 1, y + 3, cb ? hex('#ffffff') : hex('#e8a85a')); pset(x + 1, y + 5, cb ? hex('#b8b0a0') : hex('#8a5224')); linea(x, y, x, y + 2, hex('#8a7a4a')); }
  // la hornacina del candil (la llama la pinta b_aldea)
  for (let y = 80; y <= 94; y++) for (let x = 138; x <= 150; x++) { if (y < 86 && Math.hypot(x - 144, (y - 86) * 1.1) > 6.2) continue; pset(x, y, x < 141 ? hex('#2a1a10') : hex('#3e2a1a')); }
  rect(136, 95, 152, 96, hex('#e6c89a')); rect(136, 97, 152, 97, hex('#8e6842'));
  for (let x = 140; x <= 148; x++) { pset(x, 94, hex('#a8643a')); pset(x, 93, x < 147 ? hex('#c8784a') : hex('#a8643a')); } pset(148, 92, hex('#a8643a'));
  // la escalera de mano hacia la azotea, con su sombra
  for (let y = 52; y <= 152; y++) { const u = (152 - y) / 100, xa = Math.round(70 + u * 8); pset(xa - 2, y, b_mez(R.pget(xa - 2, y), hex('#2a1a10'), 0.4)); pset(xa, y, hex('#5a3c22')); pset(xa + 1, y, hex('#8a6438')); pset(xa + 10, y, hex('#5a3c22')); pset(xa + 11, y, hex('#8a6438')); }
  for (let y = 148; y > 54; y -= 7) { const u = (152 - y) / 100, xa = Math.round(70 + u * 8); linea(xa + 1, y, xa + 10, y, hex('#a87e4a')); linea(xa + 1, y + 1, xa + 10, y + 1, hex('#6a4a2a')); }
  // el estante de cuencos y jarras
  rect(256, 84, 308, 86, hex('#7a5530')); rect(256, 84, 308, 84, hex('#b88a52')); for (const xp of [260, 304]) { rect(xp, 87, xp + 1, 90, hex('#5a3c22')); }
  for (const [x, ty] of [[262, 0], [272, 1], [282, 2], [292, 0], [300, 1]]) { const c = ty === 1 ? '#c87a4a' : ty === 2 ? '#8a9a8a' : '#a8643a';
    if (ty === 0) { for (let j = 0; j < 5; j++) for (let i = -4 + (j >> 1); i <= 4 - (j >> 1); i++) pset(x + i, 83 - j + 4 - 4, j === 0 ? hex('#e0a070') : hex(c)); }
    else { for (let j = 0; j < 9; j++) { const ww = j < 2 ? 1 : j < 4 ? 3 : 2; for (let i = -ww; i <= ww; i++) pset(x + i, 83 - j, i === ww ? b_mez(hex(c), hex('#000000'), 0.3) : i === -ww ? b_mez(hex(c), hex('#ffffff'), 0.2) : hex(c)); } } }
  // la tinaja grande con su tapa de paño atada, el cazo y una jarrita
  { const tx = 106, yb = 164, r = 15, al = 38; b_sombra(R, tx - 4, yb + 1, r + 6, 2.6, 0.65);
    for (let j = 0; j <= al; j++) { const u = j / al, ww = r * Math.sin(Math.PI * (0.12 + u * 0.78)) + (u > 0.9 ? 1 : 0); for (let x = Math.round(tx - ww); x <= Math.round(tx + ww); x++) { const l = (x - tx) / (ww + 0.01), n = h(x, j, 193);
      let v = 2 + l * 1.7 - (u < 0.15 ? 0.6 : 0) + (n - 0.5) * 0.6; if (j % 9 === 5 && u > 0.3 && u < 0.85) v -= 0.9; pset(x, yb - j, b_rampa(['#4e2416', '#6e3820', '#924e2e', '#b46a42', '#d08a5a', '#e8aa7a'].map(hex), v, x, yb - j)); } }
    for (let j = 10; j < 34; j += 9) for (let x = tx - 10; x <= tx + 10; x += 3) pset(x, yb - j + 1, hex('#e8aa7a'));
    rect(tx - 9, yb - al - 4, tx + 9, yb - al, hex('#d8ccb0')); rect(tx - 9, yb - al - 4, tx + 9, yb - al - 4, hex('#f0e8d4')); for (let x = tx - 9; x <= tx + 9; x += 2) pset(x, yb - al + 1, hex('#bcb090')); rect(tx - 10, yb - al - 1, tx + 10, yb - al - 1, hex('#8a3a2a'));
    linea(tx + 4, yb - al - 5, tx + 14, yb - al - 12, hex('#6a4a2a')); R.disco(tx + 3, yb - al - 5, 2, hex('#8a6438'));
    for (let x = tx - 22; x <= tx - 6; x++) if (h(x, 0, 194) > 0.3) pset(x, yb + 2, b_mez(R.pget(x, yb + 2), hex('#3a2414'), 0.35));   // el cerco de humedad
    const jx = tx + 22; for (let j = 0; j < 12; j++) { const ww = j < 2 ? 3 : j < 8 ? 4 - Math.abs(j - 5) * 0.4 : j < 10 ? 1.5 : 2.5; for (let x = Math.round(jx - ww); x <= Math.round(jx + ww); x++) pset(x, yb - j, b_rampa(['#6e3820', '#924e2e', '#b46a42', '#d08a5a'].map(hex), 1.5 + (x - jx) / 3, x, yb - j)); }
    pset(jx + 3, yb - 9, hex('#924e2e')); pset(jx + 4, yb - 8, hex('#924e2e')); pset(jx + 4, yb - 7, hex('#924e2e')); }
  // la estera con el molino de mano, la harina y el cuenco de dátiles
  for (let y = 156; y <= 174; y++) { const x0 = 126 - Math.round((y - 156) * 0.4), x1 = 196 + Math.round((y - 156) * 0.4);
    for (let x = x0; x <= x1; x++) pset(x, y, x === x0 || x === x1 || y === 174 ? hex('#8a7038') : ((x + y) % 4 < 2) === ((x - y + 400) % 8 < 4) ? hex('#c8ae68') : hex('#b0944e')); }
  for (let y = 158; y <= 166; y++) for (let x = 134; x <= 160; x++) { const top = y < 160; pset(x, y, top ? (h(x, y, 195) > 0.4 ? hex('#a8a090') : hex('#c8c0b0')) : x > 156 ? hex('#6a6252') : hex('#8a8272')); }
  for (let y = 154; y <= 158; y++) for (let x = 140; x <= 152; x++) pset(x, y, y === 154 ? hex('#d8d0c0') : x > 149 ? hex('#7a7262') : hex('#a8a090'));
  for (let x = 160; x <= 168; x++) { pset(x, 166, hex('#f4f0e4')); if (x % 2) pset(x, 165, hex('#e8e0d0')); }
  for (let j = 0; j < 5; j++) for (let x = 176 - (5 - j); x <= 186 + (5 - j) - 1; x++) pset(x, 168 - j, j === 4 ? hex('#5a2a1a') : b_rampa(['#6e3820', '#924e2e', '#b46a42'].map(hex), 1 + (x - 181) / 8, x, 168 - j));
  for (let k = 0; k < 7; k++) { const x = 177 + k * 1.5, y = 162 - (k % 2); pset(Math.round(x), y, hex('#7a3a14')); pset(Math.round(x), y - 1, hex('#a85a24')); }
}

// la aldea de los desterrados: 'general' (la calle) o 'cerca' (el patio del telar)
function b_aldea(R, t, o, cam) {
  const cerca = cam === 'cerca', w = b_vientoQ(o), v = Math.max(0, Math.min(1, o.vision ?? 0)), tr = Math.max(0, Math.min(1, o.trono ?? 0));
  const hor = cerca ? 64 : 100, cx = 226, cy = 34, s = 0.5;
  const vis = cerca && v > 0 ? { x: cx, y: cy, r: 160, k: b_suave(b_tramo(v, 0, 0.45)) } : null;
  b_cieloQ(R, hor, ['#4a86c4', '#5a96cc', '#6aa6d4', '#86b8dc', '#a8cce0', '#c8dce0', '#e4e4d4'].map(hex), vis);
  const solX = cerca ? 196 : 236, solY = cerca ? 22 : 36; if (!vis || vis.k < 0.6) b_sol(R, solX, solY, 6, t);
  const T3 = vis ? [b_mez(hex('#fffaf0'), hex('#ffd890'), vis.k * 0.6), b_mez(hex('#e4e8ec'), hex('#e8b070'), vis.k * 0.6), b_mez(hex('#b0bccc'), hex('#8a6a6a'), vis.k * 0.6)] : ['#fffaf0', '#e4e8ec', '#b0bccc'].map(hex);
  if (cerca) b_nubesQ(R, t, [[10, 34, 40, 1.5, 21], [170, 22, 34, 3, 22], [300, 44, 30, 5, 23]], T3);
  else b_nubesQ(R, t, [[0, 30, 44, 1.5, 11], [200, 22, 36, 1.5, 12], [110, 52, 46, 3, 13], [330, 58, 38, 3, 14], [50, 72, 30, 5, 15], [260, 76, 28, 5, 16]], T3);
  if (!vis) { b_garcetas(R, t, cerca ? 30 : 54, 3, 20, 16); b_golondrinas(R, t, cerca ? 40 : 62, cerca ? 56 : 80, 3); }
  let vi = { trono: null, ruedas: [] };
  if (cerca) {
    if (v > 0 || tr > 0) vi = b_vision(R, t, v, tr, cx, cy, s);
    b_palmera(R, 98, 70, 40, t, w, 431, 0.9); b_palmera(R, 268, 76, 28, t, w, 432, 0.7);
    const tin = vis ? { k: vis.k * 0.3, x: cx, y: cy, r: 300, c: hex('#ffa040') } : null;
    b_volcar(R, b_capa(R, 'quebar-aldea-cerca', () => b_aldeaCercaFija(R)), 24, 179, tin);
    for (const [hq, sem] of b_aldeaHu.cerca) b_cortina(R, hq, t, w, sem, 1);
    { const f = Math.sin(t * 9) * 0.5 + Math.sin(t * 5.3) * 0.5, fy = 90 - (f > 0.3 ? 1 : 0);   // el candil de la hornacina
      R.pset(141, 91, hex('#ffb040')); R.pset(141, 90, hex('#ffe08a')); R.pset(141 + (f > 0 ? 1 : 0), fy - 1, hex('#fff4c8'));
      for (let j = -5; j <= 3; j++) for (let i = -6; i <= 6; i++) { const x = 141 + i, y = 89 + j, d = Math.hypot(i, j * 1.2) / 6.5; if (d < 1 && (1 - d) * (0.5 + f * 0.15) > b_bay(x, y) && !(x === 141 && y >= 88)) R.pset(x, y, b_mez(R.pget(x, y), hex('#ffc070'), 0.3)); } }
    b_telar(R, 196, 94, 252, 154, t, { grande: true, tejido: o.tejido ?? 0.5, viento: w });
    b_paloma(R, 210, 52, t, 1); b_paloma(R, 288, 52, t + 2, 2);
    b_gallina(R, 286, 172, t, -1, 1); b_gallina(R, 300, 166, t + 1.3, 1, 2); b_gallina(R, 22, 170, t + 0.7, 1, 3);
    for (let k = 0; k < 2; k++) { const a = t * 3.1 + k * 2, x = Math.round(182 + Math.cos(a) * 6 + Math.sin(a * 2.3) * 3), y = Math.round(156 + Math.sin(a * 1.7) * 4); R.pset(x, y, hex('#1a1a1a')); if (Math.sin(t * 40 + k) > 0) R.pset(x - 1, y - 1, hex('#c8d0d8')); }   // las moscas de los dátiles
    return { encuadre: 'aldea', camara: cam, suelo: 168, libre: [126, 306], telar: [196, 94, 252, 154], tinaja: [106, 164], puerta: b_aldeaHu.cerca[0] ? b_aldeaHu.cerca[0][0] : [22, 104, 44, 138], estera: [126, 156, 196, 174], escalera: [70, 52, 88, 152], horizonte: hor, vision: [cx, cy, s], trono: vi.trono, ruedas: vi.ruedas };
  }
  b_volcar(R, b_capa(R, 'quebar-aldea', () => b_aldeaFija(R)), 50, 179, null);
  for (const [hq, sem] of b_aldeaHu.general) b_cortina(R, hq, t, w, sem, (sem & 1) ? 1 : -1);
  b_palmera(R, 145, 124, 54, t, w, 441, 1); b_palmera(R, 262, 124, 46, t, w, 442, 0.9); b_palmera(R, 200, 123, 34, t, w, 443, 0.7);
  b_telar(R, 176, 98, 188, 121, t, { tejido: 0.5, viento: w }); b_figura(R, 182, 123, t, '#8a3a2a', 'brazo', -1, '#e8dcc0');
  b_humo(R, 284, 134, t, w + 0.1); b_humo(R, 236, 84, t + 1.7, w);
  b_horno(R, 286, 160, 15, 24, t, true);
  { const u = ((t * 7) % 440), x = Math.round(330 - u); b_aguadora(R, x, 125, t, -1); }
  { const u = ((t * 5 + 200) % 440), x = Math.round(u - 60); b_figura(R, x, 127, t, '#6a5a3a', 'anda', 1, '#f0e8d8'); }
  b_paloma(R, 42, 73, t, 1); b_paloma(R, 120, 77, t + 1.1, 2);
  b_cabra(R, 104, 146, t, 1, 1); b_cabra(R, 122, 143, t + 0.5, -1, 2);
  b_ninosAro(R, t, 138, 168, 56);
  b_gallina(R, 204, 152, t, 1, 1); b_gallina(R, 216, 154, t + 0.8, -1, 2); b_gallina(R, 226, 150, t + 1.6, 1, 3);
  return { encuadre: 'aldea', camara: cam, suelo: 162, libre: [92, 252], puerta: b_aldeaHu.general[4] ? b_aldeaHu.general[4][0] : [30, 118, 48, 152], umbral: 154, horno: [286, 160], calle: [121, 180], tinajas: [[10, 156], [86, 156]], horizonte: hor, sol: [solX, solY] };
}

// lo que va por delante en la aldea: general, el borde de un poyo con un cesto de granadas (abajo a la izquierda) y un
// haz de forraje con una gallina (abajo a la derecha); cerca, el cesto de lana con el huso (izquierda) y una jarra
function b_aldeaDelante(R, t, o, cerca) {
  const { pset, rect, linea, disco } = R;
  const cesto = (x0, x1, y0, y1) => { for (let y = y0; y <= y1; y++) for (let x = x0 + Math.round((y - y0) * 0.15); x <= x1 - Math.round((y - y0) * 0.15); x++) pset(x, y, y === y0 ? hex('#e0c070') : (x + y) % 3 === 0 ? hex('#7a5a2a') : ((x + (y >> 1)) & 1) ? hex('#b8944e') : hex('#a07c3a')); };
  if (!cerca) {
    for (let y = 166; y <= 179; y++) for (let x = 0; x <= 30; x++) pset(x, y, y === 166 ? hex('#e6c89a') : b_rampa(['#80603c', '#9c764c', '#b48c5e', '#c6a070'].map(hex), 1.4 + (h(x, y, 201) - 0.5) * 1.2 + x * 0.04, x, y));
    cesto(4, 24, 158, 166); for (let i = 0; i < 6; i++) { disco(8 + i * 3, 156 - (i % 2), 2.2, i % 2 ? hex('#b83a2a') : hex('#d85a3a')); pset(8 + i * 3, 154 - (i % 2), hex('#f08a6a')); }
    for (let i = 0; i < 16; i++) linea(294 + i, 180, 298 + i + Math.round(Math.sin(t * 1.5 + i) * 1), 166 - (i % 3) * 2, i % 2 ? hex('#c8a84a') : hex('#e0c870'));
    b_gallina(R, 302, 178, t, -1, 4);
    return;
  }
  cesto(2, 40, 160, 179); for (let i = 0; i < 6; i++) { disco(8 + i * 6, 157, 3.4, i % 2 ? hex('#e8dec0') : hex('#b8442e')); pset(7 + i * 6, 155, i % 2 ? hex('#ffffff') : hex('#d86a50')); }
  linea(30, 158, 44, 142, hex('#8a6438')); disco(41, 146, 2.2, hex('#ece2c6')); pset(40, 145, hex('#ffffff'));
  for (let j = 0; j < 16; j++) { const ww = j < 3 ? 6 : j < 12 ? 7 - Math.abs(j - 7) * 0.2 : j < 14 ? 3 : 4.5; for (let x = Math.round(304 - ww); x <= Math.round(304 + ww); x++) pset(x, 180 - j, b_rampa(['#6e3820', '#924e2e', '#b46a42', '#d08a5a'].map(hex), 1.5 + (x - 304) / 5, x, 180 - j)); }
}

// el agua del río vista desde el agua: refleja lo que hay encima de yEje (estirado por k: 1 de frente, < 1 a ras del
// agua), con ondas que corren, crestas claras, el reguero del sol (solX) y, con la visión, el ámbar alrededor de vis.x
function b_aguaRio(R, t, y0, y1, yEje, k, solX, vis) {
  const B = R.buf, W = ['#24485a', '#2e5866', '#3a6a78', '#4a7a8a', '#5a8a98', '#7aaab4'].map(hex), ambar = hex('#ffb050'), cr = hex('#d0e8ec');
  for (let y = y0; y <= y1; y++) { const f = y * 320, u = (y - yEje) / (180 - yEje), esc = 1 + u * 2.2;
    for (let x = 0; x < 320; x++) {
      const ond = Math.sin(x * 0.18 / esc + t * 2.1 + y * 0.8) + Math.sin(x * 0.06 / esc - t * 1.2 + y * 1.6) * 0.7;
      const my = Math.round(yEje - (y - yEje) * k + ond * (0.6 + u * 1.4)), mx = Math.round(x + ond * (1 + u * 2));
      let c = (my >= 0 && my < yEje && mx >= 0 && mx < 320) ? B[my * 320 + mx] : W[3];
      c = b_mez(c, b_rampa(W, 3.4 - u * 2.6 + ond * 0.35, x, y), 0.42 + u * 0.3);
      const cresta = Math.sin(x * 0.3 / esc - t * 1.6 + Math.sin(y * 2.1) * 3 + y * 0.5); if (cresta > 0.94 - u * 0.03 && (x + y) % 3 && b_ruido(x * 0.06, y * 0.3 + t * 0.4, 255) > 0.42) c = b_mez(c, cr, 0.55);
      if (solX != null) { const ds = Math.abs(x - solX - Math.sin(y * 1.3 + t) * (2 + u * 6)); if (ds < 6 + u * 10 && Math.sin(x * 0.7 / esc + y * 2.3 + t * 5) > 0.6) c = b_mez(c, hex('#fff4c8'), 0.85); }
      if (vis && vis.k > 0) { const g = Math.max(0, 1 - Math.abs(x - vis.x) / (vis.r * (0.5 + u))); c = b_mez(c, ambar, vis.k * (0.18 + g * 0.5) * (Math.sin(x * 0.5 / esc + y * 1.9 - t * 3) > 0.2 - g * 0.6 ? 1 : 0.5)); }
      B[f + x] = c; } }
}

// un «R» que pinta lo mismo dado la vuelta bajo yb (el reflejo en el agua de lo que solo usa pset): ondulado y teñido
// del color del agua
function b_reflejo(R, yb, t, ag = hex('#2e5866'), f = 0.55) {
  return { pset: (x, y, c) => { if (y > yb) return; const yy = 2 * yb - y + 1; if (yy > 179) return; R.pset(Math.round(x + Math.sin(yy * 0.9 + t * 2.4) * (0.6 + (yy - yb) * 0.05)), yy, b_mez(c, ag, f)); } };
}

// una garza real de pie en el agua: las patas, el cuerpo gris, el cuello en S que se estira y a veces arponea, el moño
// negro y el pico amarillo; d −1/1 hacia dónde mira
function b_garza(R, x, yb, t, d, sem) {
  const { pset } = R, P = ['#5a6068', '#8a929c', '#b4bcc4', '#dde2e6'].map(hex), ciclo = (t * 0.25 + sem * 0.3) % 1, pesca = ciclo > 0.82 ? Math.sin((ciclo - 0.82) / 0.18 * Math.PI) : 0;
  pset(x - 1, yb, P[0]); pset(x + 1, yb, P[0]); for (let y = yb - 1; y > yb - 8; y--) { pset(x - 1, y, hex('#8a7a5a')); pset(x + 1, y - (y % 2), hex('#8a7a5a')); }
  for (let j = 0; j < 6; j++) for (let i = -4 + (j > 3 ? 1 : 0); i <= 3; i++) pset(x - i * d, yb - 8 - j, j > 3 ? P[2] : i > 1 ? P[0] : j < 2 ? P[1] : P[2]);
  for (let i = 0; i < 4; i++) pset(x + (4 + i) * d * -1, yb - 9 - (i >> 1), P[0]);   // la cola
  const nx = x + d * (3 + pesca * 5), ny = yb - 14 + pesca * 6;
  for (let i = 0; i <= 6; i++) { const u = i / 6, xx = Math.round(x + d * 2 + (nx - x - d * 2) * u + Math.sin(u * Math.PI) * d * -1.5 * (1 - pesca)), yy = Math.round(yb - 13 - u * (7 - pesca * 8)); pset(xx, yy, P[3]); pset(xx - d, yy, P[2]); }
  const hx = Math.round(nx), hy = Math.round(ny - 7 + pesca * 8); pset(hx, hy, P[3]); pset(hx + d, hy, P[3]); pset(hx - d, hy - 1, hex('#1a1a1a')); pset(hx - d * 2, hy - 1, hex('#1a1a1a')); pset(hx + d, hy - 1, hex('#1a1a1a'));
  for (let i = 2; i <= 5; i++) pset(hx + d * i, hy + (pesca > 0.5 ? 1 : 0), hex('#e8b838'));
  if (pesca > 0.6) for (let k = 0; k < 4; k++) pset(hx + d * (5 + k % 2), yb + 1 - k, hex('#d8ecf0'));
}

// una garza que cruza volando, con el cuello recogido y las patas atrás, aleteando despacio
function b_garzaVuela(R, t, y, v) {
  const x = Math.round(340 - ((t * v) % 420)), a = Math.sin(t * 3.2), { pset } = R; if (x < -20 || x > 330) return;
  for (let i = 0; i < 7; i++) pset(x + i, y, i < 2 ? hex('#dde2e6') : hex('#8a929c')); pset(x - 1, y, hex('#e8b838')); pset(x - 2, y, hex('#e8b838')); pset(x, y - 1, hex('#1a1a1a'));
  for (let i = 7; i < 11; i++) pset(x + i, y + 1, hex('#5a6068'));
  for (let i = 0; i < 6; i++) { const yy = Math.round(y - a * (i * 0.9)); pset(x + 3 + (i >> 1), yy - (i > 0 ? 1 : 0), i < 4 ? hex('#b4bcc4') : hex('#5a6068')); }
}

// la barca grande de juncos (haces atados con cuerda, las puntas que suben) amarrada: dentro, la red en su cesto, una
// pértiga y un cántaro; solo usa pset, así sirve también para su reflejo (b_reflejo). (cx, yw) el centro en la línea del agua
function b_barcaG(Rr, cx, yw, t) {
  const J = ['#6a5a2a', '#8a7a3a', '#b8a050', '#d8c070', '#ecd890'].map(hex);
  for (let i = -36; i <= 36; i++) { const u = i / 36, top = Math.round(yw - 6 - Math.pow(Math.abs(u), 3) * 14), bot = Math.round(yw + 1 - Math.abs(u) * 3);
    for (let y = top; y <= bot; y++) { const atado = (i + 40) % 9 < 2, cara = y - top; Rr.pset(cx + i, y, atado ? (cara === 0 ? hex('#c8a868') : hex('#7a5a32')) : cara === 0 ? J[4] : cara === 1 ? J[3] : y >= bot - 1 ? J[0] : (y + (i >> 1)) % 3 === 0 ? J[1] : J[2]); } }
  for (let i = -30; i <= 30; i++) { Rr.pset(cx + i, yw - 7, J[0]); }   // el borde de dentro
  // la red en su cesto, la pértiga cruzada y el cántaro
  for (let j = 0; j < 5; j++) for (let i = -6; i <= 6; i++) Rr.pset(cx - 14 + i, yw - 8 - j, j === 4 ? hex('#c8a868') : (i + j) % 2 ? hex('#8a6a3a') : hex('#a8844a'));
  for (let i = -5; i <= 5; i++) Rr.pset(cx - 14 + i, yw - 13 - (i & 1), (i & 1) ? hex('#d8d0b8') : hex('#a8a088'));
  for (let i = -26; i <= 34; i++) Rr.pset(cx + i, yw - 9 - Math.round(i * 0.12), hex('#6a4a2a'));
  for (let j = 0; j < 8; j++) { const ww = j < 2 ? 2 : j < 6 ? 3 : 1; for (let i = -ww; i <= ww; i++) Rr.pset(cx + 16 + i, yw - 8 - j, i === ww ? hex('#7a3a22') : hex('#b8643a')); }
}

// una hoja de nenúfar flotando (con su muesca y su brillo) y, si flor, el loto blanco
function b_nenufar(R, x, y, r, t, flor, sem) {
  const { pset } = R, dy = Math.round(Math.sin(t * 1.1 + sem) * 0.5);
  for (let j = -r; j <= r; j++) for (let i = -r * 2; i <= r * 2; i++) { const d = Math.hypot(i / 2, j); if (d > r) continue; const an = Math.atan2(j, i / 2); if (an > -0.35 && an < 0.1) continue;
    pset(x + i, y + j + dy, d > r - 0.8 ? hex('#2e5a2a') : j < 0 ? (i > 0 ? hex('#6a9a3a') : hex('#4e7e2e')) : hex('#3e6a2a')); }
  pset(x - Math.round(r * 0.8), y - 1 + dy, hex('#9ac85a'));
  if (flor) { const fx = x - 2, fy = y - 2 + dy; for (const [i, j, c] of [[0, -3, '#ffffff'], [-1, -2, '#f0ecf4'], [1, -2, '#ffffff'], [-2, -1, '#e0dce8'], [2, -1, '#f4f0f8'], [0, -2, '#ffe890'], [0, -1, '#ffd050'], [-1, -1, '#f8f4fc'], [1, -1, '#e8e4f0']]) pset(fx + i, fy + j, hex(c)); }
}

// los anillos de agua que se abren (zapateros o un pez que sube), cada uno en su sitio con su ritmo
function b_anillos(R, t, L) {
  for (const [x, y, per, sem] of L) { const u = ((t + sem) % per) / per; if (u > 0.6) continue; const r = 1 + u * 14, a = 1 - u / 0.6;
    for (let k = 0; k < 28; k++) { const an = k / 28 * Math.PI * 2, xx = Math.round(x + Math.cos(an) * r * 1.6), yy = Math.round(y + Math.sin(an) * r * 0.45); if (a > b_bay(xx, yy) * 0.9) R.pset(xx, yy, b_mez(R.pget(xx, yy), hex('#dcf0f4'), 0.5 * a + 0.2)); } }
}

// una libélula azul que se queda quieta en el aire, da un salto y vuelve a pararse
function b_libelula(R, t, x0, y0, sem) {
  const fase = Math.floor(t / 1.6 + sem), u = (t / 1.6 + sem) % 1, p = (k) => [x0 + (h(k, 1, 211 + sem) - 0.5) * 60, y0 + (h(k, 2, 211 + sem) - 0.5) * 24];
  const [ax, ay] = p(fase), [bx, by] = p(fase + 1), m = b_suave(b_tramo(u, 0.75, 1)), x = Math.round(ax + (bx - ax) * m), y = Math.round(ay + (by - ay) * m + Math.sin(t * 6) * 0.6), d = bx > ax ? 1 : -1, { pset } = R;
  for (let i = 0; i < 6; i++) pset(x - d * i, y, i < 2 ? hex('#3a8ad8') : (i & 1) ? hex('#2a5aa8') : hex('#5aaae8'));
  const al = Math.sin(t * 40) > 0; pset(x - d, y - 1 - (al ? 1 : 0), hex('#e8f4ff')); pset(x - d * 2, y - 1 - (al ? 1 : 0), hex('#c8e0f8')); pset(x - d, y + 1 + (al ? 0 : 1), hex('#e8f4ff')); pset(x - d * 2, y + 1, hex('#c8e0f8'));
}

// el río visto desde el agua (general), lejos: el zigurat y el palmeral en bruma, la orilla de enfrente baja
function b_rioLejosFija(R) {
  const { pset, linea } = R, Z = ['#a69c90', '#bab0a2', '#cec6b6'].map(hex);
  b_zigurat(R, 210, 100, 0.85, Z);
  for (let k = 0; k < 40; k++) { const x = Math.round(h(k, 1, 221) * 320), y = 96 + Math.round(h(k, 2, 221) * 4), c = k % 3 ? hex('#7e8c70') : hex('#94a084');
    linea(x, y, x + (k % 2), y - 7 - (k % 3), hex('#8a8270')); for (let i = -4; i <= 4; i++) pset(x + (k % 2) + i, y - 7 - (k % 3) + (Math.abs(i) > 2 ? 1 : 0), c); pset(x + (k % 2), y - 8 - (k % 3), c); }
  for (let y = 97; y <= 103; y++) for (let x = 0; x < 320; x++) pset(x, y, y === 103 ? hex('#5a5238') : b_rampa(['#7a7a52', '#8a8a5c', '#9c9a68'].map(hex), 1.4 + (h(x >> 1, y, 222) - 0.5) * 1.2 - (y - 97) * 0.12, x, y));
}

// la copa de un árbol de hoja plateada: matas de hojas con luz arriba a la derecha y sombra abajo, huecos de cielo y
// el borde roto (pixel a pixel, para el búfer fijo)
function b_copa(R, cx, cy, rx, ry, sem) {
  const P = ['#24361e', '#34482a', '#4a6038', '#62784a', '#7e9462', '#a4b88a', '#c8d8b4'].map(hex);
  for (let y = Math.round(cy - ry * 1.2); y <= cy + ry * 1.2; y++) for (let x = Math.round(cx - rx * 1.2); x <= cx + rx * 1.2; x++) {
    if (y < 46) continue; const dx = (x - cx) / rx, dy = (y - cy) / ry, d = Math.hypot(dx, dy), m = b_ruido(x * 0.22, y * 0.3, sem), m2 = b_ruido(x * 0.6, y * 0.6, sem + 1);
    if (d + (0.5 - m) * 0.7 + (0.5 - m2) * 0.25 > 1) continue;
    const luz = -dy * 0.9 + dx * 0.5 + (m - 0.5) * 2.2 + (b_ruido((x + 2) * 0.22, (y - 2) * 0.3, sem) - m) * 6;
    R.pset(x, y, b_rampa(P, 2.8 + luz * 1.3 + (m2 - 0.5) * 0.8, x, y)); }
}

// la orilla de esta parte (general): la ribera de barro con hierba, dos casitas, el álamo del Éufrates (con el arpa
// colgada: «colgamos nuestras arpas en los sauces»), las redes tendidas en sus palos, la nasa de mimbre, el poste de
// amarre, huellas y el barro mojado del borde
function b_rioOrillaFija(R) {
  const { pset, linea, rect } = R, T5 = ['#6e5434', '#8a6c46', '#a4865a', '#bc9e70', '#d0b486'].map(hex);
  const borde = (x) => (x < 146 ? 146 - (x - 108) * 0.6 : 124 + Math.round(Math.sin(x * 0.09) * 1.5));
  const filo = (x) => 141 + Math.round(Math.sin(x * 0.13) * 1.6 + Math.sin(x * 0.041 + 1) * 1.2);   // donde empieza el talud mojado
  for (let x = 108; x < 320; x++) for (let y = Math.round(borde(x)); y <= 146; y++) { const n = h(x >> 1, y >> 1, 231) * 0.5 + h(x, y, 232) * 0.5, u = (y - 124) / 22, fy = filo(x);
    let c = b_rampa(T5, 2.4 + u * 0.6 + (n - 0.5) * 1.4 + (b_ruido(x * 0.05, y * 0.12, 233) - 0.5) * 1.2, x, y);
    if (y >= fy) c = b_rampa(['#2e241a', '#3e3020', '#4e3c28', '#5e4a32'].map(hex), 2.4 - (y - fy) * 0.45 + (n - 0.5) * 1.4, x, y);
    else if (y === fy - 1) c = (x % 4) ? hex('#4a6a24') : hex('#6a8a32');
    else if (y < 129 && h(x, y, 234) > 0.55) c = (x + y) % 3 ? hex('#6a8a32') : hex('#8aa842');
    pset(x, y, c); }
  for (let k = 0; k < 30; k++) { const x = Math.round(112 + h(k, 11, 239) * 206), y = filo(x); linea(x, y, x + (k % 3) - 1, y + 2 + (k % 3), k % 2 ? hex('#6a8a32') : hex('#2a2018')); }   // las matas y raíces que cuelgan del talud
  for (let k = 0; k < 18; k++) { const x = Math.round(128 + h(k, 5, 235) * 188), y = Math.round(126 + h(k, 6, 235) * 14); for (let i = -2; i <= 2; i++) linea(x + i, y, x + i * 2, y - 3 - (i === 0 ? 2 : 0), i % 2 ? hex('#5a7a2a') : hex('#8aa842')); }
  b_casaG(R, 196, 127, 30, 22, 236, { px: 0.3, pw: 6, ph: 10, ventana: false, estera: 0.5 }); b_casaG(R, 232, 126, 22, 17, 237, { px: 0.5, pw: 5, ph: 9, ventana: false, lado: -3 });
  // el álamo del Éufrates: tronco, ramas y copa de hojas plateadas
  { const tx = 280, yb = 128; for (let y = yb - 40; y <= yb; y++) { const ww = 2 + (y > yb - 6 ? 1 : 0); for (let i = -ww; i <= ww; i++) pset(tx + i + Math.round((yb - y) * 0.08), y, i === -ww ? hex('#3a2a1e') : i > 0 ? hex('#8a7a62') : (y % 5 === 0 ? hex('#4a3a2a') : hex('#6a5a46'))); }
    linea(tx + 3, yb - 28, tx - 18, yb - 44, hex('#5a4a36')); linea(tx + 3, yb - 34, tx + 22, yb - 50, hex('#5a4a36')); linea(tx - 8, yb - 34, tx - 22, yb - 30, hex('#5a4a36'));
    b_copa(R, tx + 2, yb - 58, 30, 15, 238); }
  // las redes tendidas en sus palos
  for (const xp of [150, 172, 194]) { linea(xp, 140, xp, 118, hex('#6a4a2a')); pset(xp + 1, 118, hex('#8a6438')); }
  for (let x = 151; x < 194; x++) { const sag = Math.round(Math.sin(((x - 150) % 22) / 22 * Math.PI) * 3); for (let y = 119 + sag; y < 134 + sag; y++) if (((x + y) % 4 === 0) || ((x - y + 400) % 4 === 0)) pset(x, y, hex('#d8d0b8')); pset(x, 119 + sag, hex('#a89a7a')); }
  // la nasa de mimbre y el poste de amarre con su cuerda
  for (let j = 0; j < 9; j++) for (let i = 0; i < 14 - j * 0.6; i++) pset(212 + i, 142 - j + Math.round(i * 0.1), (i + j) % 3 === 0 ? hex('#7a5a2a') : (j & 1) ? hex('#b8944e') : hex('#a07c3a'));
  rect(128, 120, 131, 146, hex('#5a3c22')); rect(130, 120, 131, 146, hex('#8a6438')); rect(127, 119, 132, 120, hex('#a88050')); for (let y = 128; y <= 131; y++) linea(127, y, 132, y, hex('#c8a868'));
  for (let k = 0; k < 8; k++) { const x = 230 + k * 9 + (k % 2) * 3, y = 133 + (k % 2) * 2; pset(x, y, T5[0]); pset(x + 1, y, T5[0]); }
}

// el río Quebar: 'general' desde el agua (el cañaveral, la garza, la orilla con las redes, la barca grande amarrada) o
// 'cerca' (los juncos, los nenúfares y el agua con reflejos; con o.vision, el reflejo de la visión y el ámbar)
function b_rio(R, t, o, cam) {
  const cerca = cam === 'cerca', w = b_vientoQ(o), v = Math.max(0, Math.min(1, o.vision ?? 0)), tr = Math.max(0, Math.min(1, o.trono ?? 0));
  if (!cerca) {
    const hor = 104, solX = 150, vis = v > 0 ? { x: 160, y: 40, r: 200, k: b_suave(b_tramo(v, 0, 0.45)) * 0.6 } : null;
    b_cieloQ(R, hor, ['#4a86c4', '#5a96cc', '#6aa6d4', '#86b8dc', '#a8cce0', '#c8dce0', '#e4e4d4', '#f0e2c4'].map(hex), vis);
    b_sol(R, solX, 38, 6, t);
    b_nubesQ(R, t, [[0, 28, 44, 1.5, 31], [220, 22, 40, 1.5, 32], [120, 54, 50, 3, 33], [340, 60, 40, 3, 34], [70, 80, 32, 5, 35], [260, 84, 30, 5, 36]], ['#fffaf0', '#e4e8ec', '#b0bccc'].map(hex));
    b_garcetas(R, t, 60, 4, 18, 16); b_garzaVuela(R, t, 46, 9);
    b_volcar(R, b_capa(R, 'quebar-rio-lejos', () => b_rioLejosFija(R)), 80, 103, null);
    b_aguaRio(R, t, 104, 146, 103, 1, solX, vis);
    { const x = Math.round(((t * 4 + 60) % 400) - 40); b_barca(R, x, 114, t, 1); }   // la barca lejana del pescador
    b_volcar(R, b_capa(R, 'quebar-rio-orilla', () => b_rioOrillaFija(R)), 48, 146, null);
    b_palmera(R, 150, 126, 44, t, w, 451, 0.9); b_palmera(R, 248, 124, 36, t, w, 452, 0.8);
    { const ax = Math.round(268 + Math.sin(t * 1.1) * 1), ay = 96; R.linea(272, 90, ax, ay - 6, hex('#6a5a3a'));   // el arpa colgada del álamo, que se mece
      for (let j = 0; j < 9; j++) { R.pset(ax - 3 + Math.round(j * 0.15), ay - j, hex('#8a5a2a')); R.pset(ax + 3 - Math.round(j * 0.1), ay - j, hex('#8a5a2a')); }
      R.linea(ax - 3, ay - 8, ax + 3, ay - 9, hex('#b8844a')); R.linea(ax - 3, ay, ax + 3, ay, hex('#6a3a1a')); for (let i = -2; i <= 2; i++) R.linea(ax + i, ay - 1, ax + i, ay - 8, hex('#e8dcb0')); }
    b_aguadora(R, Math.round(330 - ((t * 6) % 200)), 130, t, -1);
    for (let x = 112; x < 320; x++) { const y = Math.round(146 + Math.sin(x * 0.11 + t * 0.8) * 0.5); R.pset(x, y, (x + Math.floor(t * 6)) % 7 ? hex('#a8c8c8') : hex('#e8f4f0')); }
    // el cañaveral de la izquierda (detrás y delante) y la garza entre las cañas
    for (const [x, n, al, sem] of [[14, 9, 62, 1], [44, 8, 70, 2], [74, 7, 56, 3], [100, 5, 40, 4]]) { b_juncos(R, x, 136, n, al, t, w, 520 + sem, 1.3); }
    b_garza(R, 92, 146, t, 1, 1);
    for (const [x, n, al, sem] of [[8, 6, 44, 1], [34, 6, 50, 2], [62, 5, 38, 3]]) b_juncos(R, x, 147, n, al, t, w, 560 + sem, 1.5);
    b_aguaRio(R, t, 147, 179, 146, 1, solX, vis);
    const dy = Math.round(Math.sin(t * 1.3) * 0.8), bx = 176, bw = 166 + dy;
    b_barcaG(b_reflejo(R, bw, t, hex('#2e5866'), 0.5), bx, bw, t); b_barcaG(R, bx, bw, t);
    { const px = 140, py = bw - 12; for (let i = 0; i <= 16; i++) { const u = i / 16; R.pset(Math.round(130 + (px - 130) * u), Math.round(130 + (py - 130) * u + Math.sin(u * Math.PI) * 4), hex('#c8a868')); } }   // la amarra
    b_nenufar(R, 236, 160, 3, t, false, 1); b_nenufar(R, 262, 172, 4, t, true, 2); b_nenufar(R, 96, 170, 3, t, false, 3);
    b_anillos(R, t, [[118, 156, 3.1, 0], [290, 152, 4.3, 1.2], [60, 176, 3.7, 2.1]]);
    b_libelula(R, t, 250, 150, 1);
    return { encuadre: 'rio', camara: cam, suelo: 144, libre: [140, 310], orilla: [112, 124, 320, 146], barca: [bx, bw - 6], barcaLibre: [152, 200], poste: [130, 120], cañaveral: [0, 110], garza: [92, 146], agua: [104, 180], horizonte: hor, sol: [solX, 38] };
  }
  // cerca: a ras del agua
  const hor = 68, cx = 124, cy = 44, s = 0.42, vis = v > 0 ? { x: cx, y: cy, r: 200, k: b_suave(b_tramo(v, 0, 0.45)) } : null;
  b_cieloQ(R, hor, ['#5a96cc', '#6aa6d4', '#86b8dc', '#a8cce0', '#c8dce0', '#e4e4d4', '#f0e2c4'].map(hex), vis);
  const solX = 250; if (!vis || vis.k < 0.6) b_sol(R, solX, 46, 5, t);
  const T3 = vis ? [b_mez(hex('#fffaf0'), hex('#ffd890'), vis.k * 0.6), b_mez(hex('#e4e8ec'), hex('#e8b070'), vis.k * 0.6), b_mez(hex('#b0bccc'), hex('#8a6a6a'), vis.k * 0.6)] : ['#fffaf0', '#e4e8ec', '#b0bccc'].map(hex);
  b_nubesQ(R, t, [[20, 30, 40, 1.5, 41], [230, 26, 34, 1.5, 42], [120, 48, 44, 3, 43], [330, 52, 36, 3, 44], [60, 60, 26, 5, 45]], T3);
  if (!vis) b_golondrinas(R, t, 50, 64, 3);
  const vi = (v > 0 || tr > 0) ? b_vision(R, t, v, tr, cx, cy, s) : { trono: null, ruedas: [] };
  const tin = vis ? { k: vis.k * 0.3, x: cx, y: cy, r: 260, c: hex('#ffa040') } : null;
  b_volcar(R, b_capa(R, 'quebar-rio-cerca', () => b_rioCercaFija(R)), 50, 179, tin);
  b_aguaRioCerca(R, t, solX, vis);
  b_juncos(b_reflejo(R, 104, t, hex('#2e5866'), 0.5), 200, 104, 7, 40, t, w, 581, 1.1); b_juncos(R, 200, 104, 7, 40, t, w, 581, 1.1);
  b_juncos(b_reflejo(R, 98, t, hex('#2e5866'), 0.5), 300, 98, 6, 34, t, w, 582, 1); b_juncos(R, 300, 98, 6, 34, t, w, 582, 1);
  b_nenufar(R, 118, 128, 5, t, true, 1); b_nenufar(R, 160, 112, 4, t, false, 2); b_nenufar(R, 112, 150, 6, t, false, 3); b_nenufar(R, 250, 120, 4, t, false, 4); b_nenufar(R, 140, 160, 5, t, false, 5);
  { const x = 112, y = 148, g = Math.sin(t * 6) > 0.3 ? 1 : 0, sal = (t % 7) > 6.4, { pset } = R;   // la rana del nenúfar, que hincha el buche
    if (!sal) { for (let i = -3; i <= 3; i++) pset(x + i, y, hex('#4a7a2a')); for (let i = -2; i <= 2; i++) pset(x + i, y - 1, hex('#6a9a3a')); pset(x - 2, y - 2, hex('#e8d840')); pset(x + 2, y - 2, hex('#e8d840')); pset(x - 2, y - 3, hex('#1a1a1a')); pset(x + 2, y - 3, hex('#1a1a1a')); pset(x, y + 1, g ? hex('#e8e0a0') : hex('#6a9a3a')); if (g) { pset(x - 1, y + 1, hex('#d8d090')); pset(x + 1, y + 1, hex('#d8d090')); } pset(x - 4, y + 1, hex('#4a7a2a')); pset(x + 4, y + 1, hex('#4a7a2a')); } }
  b_anillos(R, t, [[100, 120, 3.3, 0], [210, 138, 4.1, 1.3], [44, 104, 3.9, 2.2], [180, 158, 5.1, 0.7]]);
  b_peces(R, t);
  b_libelula(R, t, 150, 92, 2); b_libelula(R, t + 5, 230, 100, 3);
  return { encuadre: 'rio', camara: cam, suelo: 172, libre: [214, 304], orilla: [190, 150, 320, 180], agua: [68, 180], horizonte: hor, vision: [cx, cy, s], trono: vi.trono, ruedas: vi.ruedas, reflejoVision: [cx, 2 * hor - cy] };
}

// el borde de la ribera de cerca (abajo a la derecha): a la izquierda de esta x, agua
const b_rioCercaBorde = (x, y) => (x - (196 - (y - 150) * 1.4 + Math.sin(y * 0.45) * 3 + Math.sin(y * 0.17 + 2) * 4)) / 10;

// el fondo fijo del río de cerca: la otra orilla baja y lejana (zigurat, palmeras, casitas, cañas) y la ribera de barro
// de abajo a la derecha con guijarros, conchas, huellas y una mata; el agua la pinta b_aguaRioCerca
function b_rioCercaFija(R) {
  const { pset, linea } = R, Z = ['#a69c90', '#bab0a2', '#cec6b6'].map(hex);
  b_zigurat(R, 40, 64, 0.6, Z);
  for (let k = 0; k < 34; k++) { const x = Math.round(h(k, 1, 241) * 320), y = 63 + Math.round(h(k, 2, 241) * 2), c = k % 3 ? hex('#7e8c70') : hex('#94a084');
    if (x > 270 && y < 50) continue; linea(x, y, x + (k % 2), y - 5 - (k % 3), hex('#8a8270')); for (let i = -3; i <= 3; i++) pset(x + (k % 2) + i, y - 5 - (k % 3) + (Math.abs(i) > 1 ? 1 : 0), c); }
  b_casa(R, 150, 66, 14, 8, 242, { px: 0.4, ventana: false }); b_casa(R, 168, 66, 10, 6, 243, { px: 0.4, ventana: false }); b_casa(R, 236, 66, 16, 8, 244, { px: 0.3, ventana: false });
  for (let y = 64; y <= 67; y++) for (let x = 0; x < 320; x++) pset(x, y, y === 67 ? hex('#4a4430') : b_rampa(['#7a7a52', '#8a8a5c', '#9c9a68'].map(hex), 1.6 + (h(x >> 1, y, 245) - 0.5) * 1.2, x, y));
  for (let x = 0; x < 320; x += 2) { const al = 2 + Math.round(h(x, 0, 246) * 3); linea(x, 66, x, 66 - al, (x >> 1) % 2 ? hex('#6a7a3a') : hex('#8a9a4a')); }
  // la ribera de abajo a la derecha
  const T5 = ['#5e4a30', '#7a6040', '#967852', '#ae9066', '#c4a87a'].map(hex);
  for (let y = 150; y < 180; y++) for (let x = 0; x < 320; x++) { const b = b_rioCercaBorde(x, y); if (b < 0) continue; const n = h(x >> 1, y >> 1, 247) * 0.5 + h(x, y, 248) * 0.5;
    let c = b < 0.6 ? b_rampa(['#3a2e1e', '#4a3c28', '#5a4a32'].map(hex), 1 + (n - 0.5) * 1.6, x, y) : b_rampa(T5, 1.6 + Math.min(1.4, b * 0.2) + (n - 0.5) * 1.4 + (b_ruido(x * 0.08, y * 0.15, 249) - 0.5), x, y);
    if (b > 1 && h(x, y, 250) < 0.012) c = hex('#ece4d4'); else if (b > 1 && h(x, y, 251) < 0.01) c = hex('#8a8272'); pset(x, y, c); }
  for (let k = 0; k < 7; k++) { const x = 238 + k * 11, y = 162 + (k % 2) * 5; pset(x, y, T5[0]); pset(x + 1, y, T5[0]); pset(x, y + 1, T5[1]); pset(x + 2, y + 1, T5[0]); }
  for (let k = 0; k < 16; k++) { const x = Math.round(200 + h(k, 1, 252) * 116), y = Math.round(154 + h(k, 2, 252) * 24); if (b_rioCercaBorde(x, y) < 1.2) continue; const r = 1 + (k % 3);   // guijarros redondos con su brillo y su sombra
    for (let j = -r; j <= 0; j++) for (let i = -r - 1; i <= r + 1; i++) if (Math.hypot(i / (r + 1), j / r) <= 1) pset(x + i, y + j, j === -r || (i < 0 && j < -r / 2) ? hex('#d8d0c0') : i > r / 2 ? hex('#6a6252') : hex('#a8a090'));
    for (let i = -r; i <= r + 2; i++) pset(x + i, y + 1, b_mez(R.pget(x + i, y + 1), hex('#2a2018'), 0.4)); }
  for (let y = 150; y < 180; y++) for (let x = 150; x < 320; x++) { const b = b_rioCercaBorde(x, y); if (b >= 0 && b < 0.9 && h(x, y, 253) < 0.25) pset(x, y, hex('#2a2218')); }   // el barro mojado del filo
  for (let k = 0; k < 5; k++) { const x = 220 + k * 22, y = 176 - (k % 2) * 6; for (let i = -3; i <= 3; i++) linea(x + i, y, x + i * 2, y - 4 - (i === 0 ? 3 : (k % 2)), i % 2 ? hex('#4a6a24') : hex('#7a9a3a')); }
  for (const [x, y] of [[226, 170], [292, 160], [262, 176]]) { pset(x, y, hex('#f4ece0')); pset(x + 1, y, hex('#d8ccb8')); pset(x, y - 1, hex('#ffffff')); pset(x + 1, y - 1, hex('#e8dcc8')); }
  for (let i = -3; i <= 3; i++) linea(308 + i, 166, 308 + i * 2, 158 - (i === 0 ? 3 : 0), i % 2 ? hex('#5a7a2a') : hex('#8aa842'));
}

// el agua de cerca: refleja estirado lo de arriba (cielo, nubes, la otra orilla, la visión), con ondas y crestas; solo
// donde no está la ribera; la espuma lame su borde
function b_aguaRioCerca(R, t, solX, vis) {
  const B = R.buf, W = ['#24485a', '#2e5866', '#3a6a78', '#4a7a8a', '#5a8a98', '#7aaab4'].map(hex), ambar = hex('#ffb050'), yE = 67;
  for (let y = 68; y < 180; y++) { const f = y * 320, u = (y - yE) / (180 - yE), esc = 1 + u * 3;
    for (let x = 0; x < 320; x++) { const b = y >= 150 ? b_rioCercaBorde(x, y) : -1; if (b >= 0) continue;
      const ond = Math.sin(x * 0.14 / esc + t * 1.9 + y * 0.55) + Math.sin(x * 0.05 / esc - t * 1.1 + y * 1.2) * 0.7;
      const my = Math.round(yE - (y - yE) * 0.55 + ond * (0.5 + u * 2)), mx = Math.round(x + ond * (1 + u * 3));
      let c = (my >= 0 && mx >= 0 && mx < 320) ? B[my * 320 + mx] : W[3];
      c = b_mez(c, b_rampa(W, 3.6 - u * 2.8 + ond * 0.3, x, y), 0.32 + u * 0.38);
      const cresta = Math.sin(x * 0.22 / esc - t * 1.5 + Math.sin(y * 1.3) * 3 + y * 0.35); if (cresta > 0.95 - u * 0.03 && (x + y) % 3 && b_ruido(x * 0.06, y * 0.3 + t * 0.4, 254) > 0.45) c = b_mez(c, hex('#d8eef2'), 0.6);
      if (solX != null) { const ds = Math.abs(x - solX - Math.sin(y * 0.9 + t) * (2 + u * 8)); if (ds < 4 + u * 14 && Math.sin(x * 0.5 / esc + y * 1.7 + t * 5) > 0.65) c = b_mez(c, hex('#fff4c8'), 0.85); }
      if (vis && vis.k > 0) { const g = Math.max(0, 1 - Math.abs(x - vis.x) / (60 + u * 120)); c = b_mez(c, ambar, vis.k * (0.22 + g * 0.55)); }
      if (b > -0.25 && b < 0) c = (x + Math.floor(t * 6)) % 5 ? hex('#c8e0e0') : hex('#f0f8f4');
      B[f + x] = c; } }
}

// las sombras de los peces que pasan bajo el agua y, de vez en cuando, uno que salta y vuelve a caer
function b_peces(R, t) {
  for (let k = 0; k < 3; k++) { const x = Math.round(((t * (8 + k * 3) + k * 110) % 380) - 30), y = 120 + k * 16 + Math.round(Math.sin(t * 0.8 + k) * 3);
    for (let i = 0; i < 9; i++) for (let j = -1; j <= 1; j++) { if (Math.abs(j) === 1 && (i < 2 || i > 6)) continue; const xx = x - i, yy = y + j; if (b_bay(xx, yy) < 0.7) R.pset(xx, yy, b_mez(R.pget(xx, yy), hex('#1a3040'), 0.35)); }
    R.pset(x - 9 - (Math.sin(t * 8 + k) > 0 ? 1 : 0), y - 1, b_mez(R.pget(x - 9, y - 1), hex('#1a3040'), 0.3)); }
  const u = (t % 6.5) / 1.1; if (u < 1) { const x0 = 170, y0 = 132, x = Math.round(x0 + u * 16), y = Math.round(y0 - Math.sin(u * Math.PI) * 12), { pset } = R;
    for (let i = -3; i <= 3; i++) pset(x + i, y + Math.round(i * (0.5 - u) * 0.8), i < -1 ? hex('#8a9aa8') : hex('#c8d4dc')); pset(x + 2, y - 1, hex('#1a1a1a')); pset(x - 4, y - 1, hex('#8a9aa8')); pset(x - 4, y + 1, hex('#8a9aa8'));
    for (let k = 0; k < 4; k++) { pset(x0 + k - 2, y0 + 1 - Math.round(u * 3) + (k % 2), hex('#e8f4f8')); pset(x0 + 16 + k - 2, y0 + 1 - Math.round((1 - u) * 3) + (k % 2), hex('#e8f4f8')); } }
}

// lo que va por delante en el río: general, las cañas grandes de la esquina de abajo a la izquierda; cerca, la mata de
// juncos y eneas grande de la izquierda (x 0–86) y una mata baja a la derecha, que se doblan con la visión
function b_rioDelante(R, t, o, cerca) {
  const w = b_vientoQ(o);
  if (!cerca) { b_juncos(R, 16, 184, 8, 58, t, w, 591, 1.7); return; }
  b_juncos(R, 22, 184, 12, 96, t, w, 592, 2); b_juncos(R, 60, 184, 6, 64, t, w, 593, 1.7); b_juncos(R, 314, 184, 5, 30, t, w, 594, 1.4);
}

// el papel pintado de los setenta: aros y flores en mostaza, óxido y crema, repetidos al tresbolillo (k 0–1 apaga el
// dibujo: la esquina de Atom queda tranquila)
function b_papel70(R, x0, y0, x1, y1, sem) {
  const P = ['#7e5626', '#9a7038', '#b08a46', '#c29e56', '#d6b46a'].map(hex), Ro = hex('#8e4a22'), Ce = hex('#e4c886'), Ol = hex('#7a7a34');
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const cx = x % 18, cy = (y + ((x / 18 | 0) & 1) * 9) % 18, d = Math.hypot(cx - 8.5, cy - 8.5), n = h(x, y, sem) * 0.5 + h(x >> 2, y >> 2, sem + 1) * 0.5;
    const calma = (x > 262 && y < 50) ? 0.25 : 1;
    let c = b_rampa(P, 2.3 + (n - 0.5) * 0.8 + ((x % 3) === 0 ? -0.3 : 0), x, y);
    if (calma > 0.5) { if (Math.abs(d - 5.2) < 0.85) c = b_mez(c, Ro, 0.8); else if (d < 1.8) c = b_mez(c, Ce, 0.8); else if (d < 3.6 && Math.abs(Math.sin(Math.atan2(cy - 8.5, cx - 8.5) * 3)) > 0.6) c = b_mez(c, Ce, 0.45); else if (d > 8.4 && Math.abs(cx - 8.5) < 1.5) c = b_mez(c, Ol, 0.55); }
    R.pset(x, y, c); }
}

// la moqueta de pelo largo: mechones dorados y pardos con las puntas claras y alguna pisada aplastada
function b_moqueta(R, y0, y1, sem) {
  const P = ['#4a2e10', '#6a4418', '#8a5c22', '#a8742e', '#c48e3c', '#dca850'].map(hex);
  for (let y = y0; y <= y1; y++) for (let x = 0; x < 320; x++) {
    const n = h(x, y, sem), m = h(x >> 1, (y + (x & 1)) >> 1, sem + 1), u = (y - y0) / (y1 - y0 + 1), pisada = b_ruido(x * 0.05, y * 0.12, sem + 2);
    let v = 1.8 + u * 0.6 + (n - 0.5) * 2.2 + (m - 0.5) * 1.0 - (pisada > 0.68 ? 0.7 : 0);
    if (h(x, y + 1, sem + 3) > 0.86) v += 1.4;   // la punta del mechón
    R.pset(x, y, b_rampa(P, v, x, y)); }
}

// la pana: canalé vertical con luz y sombra (v el tono 0–5 de la rampa P)
const b_pana = (R, x, y, P, v) => R.pset(x, y, b_rampa(P, v + ((x & 1) ? -0.55 : 0.25), x, y));

// la luz de la lámpara sobre lo ya pintado del búfer (una sola vez): oscurece lo lejano hacia la noche y calienta lo
// cercano; (lx, ly) la bombilla, r el alcance; sin tocar lo vacío
function b_luzLampara(R, lx, ly, r, fuerza = 1) {
  const B = R.buf, noche = hex('#120a1a'), calido = hex('#ffb860');
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x, c = B[i]; if (c === B_VACIO) continue;
    let L = Math.max(0, 1 - Math.hypot((x - lx) * 0.85, (y - ly) * 1.15) / r);
    if (y < ly - 8 && Math.abs(x - lx) < (ly - 8 - y) * 0.55 + 9) L = Math.min(1, L + 0.22);   // el cono de luz hacia el techo
    B[i] = b_mez(b_mez(c, noche, (1 - L) * 0.58 * fuerza), calido, L * L * 0.26 * fuerza); }
}

// el fondo fijo del salón (general): techo de gotelé con moldura, papel pintado de los setenta, friso de madera, la
// moqueta, la ventana (el hueco queda vacío para el jardín) con las cortinas verde aguacate y su galería, el cuadro del
// lanzamiento, el reloj de sol, la tele de mueble apagada con su antena de cuernos, el sofá de pana con la manta de
// ganchillo y el cojín, la lámpara de pie y la estantería de libros con la maqueta del cohete; luego, la luz
function b_salonFija(R) {
  const { pset, rect, linea, disco } = R;
  for (let y = 0; y <= 9; y++) for (let x = 0; x < 320; x++) pset(x, y, b_rampa(['#a49a8a', '#bcb2a2', '#d2c8b8'].map(hex), 1.3 + (h(x, y, 261) - 0.5) * 1.6 + y * 0.05, x, y));
  rect(0, 10, 319, 10, hex('#e8e0d0')); rect(0, 11, 319, 11, hex('#8a7a62')); rect(0, 12, 319, 12, hex('#5a4a3a'));
  b_papel70(R, 0, 13, 319, 103, 262);
  rect(0, 104, 319, 104, hex('#a07a4a')); rect(0, 105, 319, 105, hex('#6a4a2a')); rect(0, 106, 319, 106, hex('#3e2816'));
  b_madera(R, 0, 107, 319, 149, ['#2a180c', '#3a2414', '#4a301a', '#5c3c22', '#70492a'].map(hex), 263, 12, true);
  rect(0, 150, 319, 150, hex('#c8b49a')); rect(0, 151, 319, 152, hex('#a8947a')); rect(0, 153, 319, 153, hex('#5a4a3a'));
  b_moqueta(R, 154, 179, 264);
  // la ventana: el marco, el alféizar, los parteluces y el hueco vacío
  rect(192, 34, 264, 102, hex('#e8e2d4')); rect(194, 36, 262, 100, hex('#c8c0b0'));
  for (let y = 38; y <= 98; y++) for (let x = 198; x <= 258; x++) pset(x, y, (x >= 227 && x <= 229) || (y >= 67 && y <= 69) ? (x === 229 || y === 69 ? hex('#a8a090') : hex('#e8e2d4')) : B_VACIO);
  rect(188, 101, 268, 104, hex('#f0eadc')); rect(188, 104, 268, 104, hex('#a8a090'));
  // las cortinas verde aguacate con sus pliegues y la galería festoneada
  const Cv = ['#2e3814', '#3e4a1e', '#56622a', '#6e7a36', '#8a9446'].map(hex);
  for (const [a, b] of [[178, 198], [256, 276]]) for (let y = 30; y <= 120; y++) for (let x = a; x <= b; x++) { const f = Math.sin((x - a) * 0.85 + (y > 100 ? (y - 100) * 0.05 : 0)), u = (y - 30) / 90; pset(x, y, b_rampa(Cv, 2.2 + f * 1.2 - u * 0.4 + (x === a || x === b ? -1 : 0), x, y)); }
  for (let y = 24; y <= 36; y++) for (let x = 176; x <= 278; x++) { const fest = 33 + Math.round(Math.abs(Math.sin((x - 176) / 102 * Math.PI * 4)) * 3); if (y > fest) continue; pset(x, y, y === 24 ? Cv[4] : y >= fest - 1 ? Cv[0] : b_rampa(Cv, 2.6 + Math.sin(x * 0.6) * 0.5, x, y)); }
  // el cuadro del lanzamiento sobre el sofá
  rect(64, 48, 126, 86, hex('#8a6a2a')); rect(64, 48, 126, 48, hex('#d8b860')); rect(66, 50, 124, 84, hex('#5a4018'));
  for (let y = 52; y <= 82; y++) for (let x = 68; x <= 122; x++) { let c = b_rampa(['#3a6aa8', '#5a8ac0', '#8ab0d4', '#c8d8e0'].map(hex), (y - 52) / 30 * 3, x, y);
    if (y > 74) c = (x + y) % 3 ? hex('#6a7a5a') : hex('#5a6a4a'); pset(x, y, c); }
  for (let k = 0; k < 40; k++) { const a = h(k, 1, 265) * Math.PI, r = h(k, 2, 265) * 12; disco(Math.round(95 + Math.cos(a) * r * 1.4), Math.round(77 - Math.sin(a) * r * 0.5), 2, k % 3 ? hex('#e8e4dc') : hex('#bcb8b0')); }
  for (let y = 60; y <= 77; y++) { pset(84, y, hex('#a83a2a')); if (y % 3 === 0) { pset(83, y, hex('#a83a2a')); pset(85, y, hex('#a83a2a')); } }
  for (let y = 56; y <= 72; y++) for (let x = 94; x <= 96; x++) pset(x, y, (y > 62 && y < 65) || (y > 67 && y < 69) ? hex('#1e1e1e') : x === 96 ? hex('#c8c8c4') : hex('#fafaf6'));
  pset(95, 55, hex('#fafaf6')); for (let y = 73; y <= 76; y++) for (let x = 93; x <= 97; x++) pset(x, y, y === 73 ? hex('#fff4a0') : hex('#ffa030'));
  // el reloj de sol de la pared (los rayos y la esfera; las agujas las pinta b_salon)
  for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2, l = k % 2 ? 11 : 14; linea(Math.round(166 + Math.cos(a) * 7), Math.round(50 + Math.sin(a) * 7), Math.round(166 + Math.cos(a) * l), Math.round(50 + Math.sin(a) * l), k % 2 ? hex('#b8902a') : hex('#e0bc4a')); pset(Math.round(166 + Math.cos(a) * l), Math.round(50 + Math.sin(a) * l), hex('#f8dc7a')); }
  disco(166, 50, 6.5, hex('#c89a2a')); disco(166, 50, 5.5, hex('#f4ecd8')); for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; pset(Math.round(166 + Math.cos(a) * 4.5), Math.round(50 + Math.sin(a) * 4.5), hex('#5a4a3a')); }
  // la tele de mueble, apagada: la caja de nogal, la pantalla curva con el reflejo de la lámpara, los mandos, el altavoz
  b_madera(R, 4, 108, 48, 152, ['#2a180c', '#46301a', '#5e4024', '#78522e', '#8e6438'].map(hex), 266, 46, false);
  rect(4, 108, 48, 108, hex('#a87a48')); rect(4, 152, 48, 153, hex('#1e1008'));
  for (let y = 113; y <= 138; y++) for (let x = 8; x <= 35; x++) { const ex = Math.min(x - 8, 35 - x), ey = Math.min(y - 113, 138 - y); if (ex + ey < 3) continue;
    const ed = ex < 2 || ey < 2; pset(x, y, ed ? hex('#0e1210') : b_rampa(['#141c18', '#1c2622', '#26322c', '#34423a'].map(hex), 1.2 + (1 - Math.hypot(x - 21, y - 125) / 18) * 1.6, x, y)); }
  for (let k = 0; k < 6; k++) { pset(28 + (k >> 1), 116 + k, hex('#6a7a6a')); } pset(30, 117, hex('#c8d0c0')); rect(11, 132, 16, 133, hex('#3a4a42'));
  for (const [x, y] of [[41, 118], [41, 127]]) { disco(x, y, 3, hex('#1e1610')); disco(x, y, 2, hex('#c8c0b0')); pset(x - 1, y - 1, hex('#ffffff')); pset(x + 1, y, hex('#5a5048')); }
  for (let y = 141; y <= 149; y++) for (let x = 9; x <= 43; x++) pset(x, y, x % 3 === 0 ? hex('#1e1408') : (y & 1) ? hex('#a8946a') : hex('#8e7a52'));
  for (const xl of [7, 45]) { linea(xl, 154, xl, 156, hex('#1e1008')); }
  linea(26, 107, 16, 86, hex('#c8c8c8')); linea(28, 107, 40, 88, hex('#c8c8c8')); disco(27, 106, 2.4, hex('#3a3a3a')); pset(16, 86, hex('#ffffff')); pset(40, 88, hex('#ffffff'));
  for (let y = 100; y <= 107; y++) for (let x = 8; x <= 15; x++) pset(x, y, y < 103 ? (h(x, y, 267) > 0.4 ? hex('#4a7a2a') : hex('#6a9a3a')) : (x > 13 ? hex('#8a4a22') : hex('#b8643a')));
  for (let k = 0; k < 6; k++) linea(11, 101, 6 + k * 2, 94 + (k % 3), k % 2 ? hex('#6a9a3a') : hex('#9ac85a'));
  // el sofá de pana con la manta de ganchillo y el cojín
  const Pn = ['#4a1e0e', '#6a2c14', '#8a3e1c', '#a85428', '#c46e36', '#da8c4e'].map(hex);
  for (let y = 104; y <= 132; y++) for (let x = 48; x <= 142; x++) { const k = Math.floor((x - 48) / 31.5), xc = 48 + k * 31.5 + 15.75, top = 106 + Math.round(((x - xc) / 15.75) ** 4 * 4); if (y < top) continue;
    b_pana(R, x, y, Pn, 2.2 + (x - 48) / 94 * 1.2 - (y - top < 2 ? -0.8 : 0) - (Math.abs(x - xc) > 14.5 ? 1.2 : 0) - (y > 128 ? 0.8 : 0)); }
  for (const [a, b] of [[36, 50], [140, 154]]) for (let y = 116; y <= 150; y++) for (let x = a; x <= b; x++) { const top = 116 + Math.round(((x - (a + b) / 2) / 7) ** 2 * 2.5); if (y < top) continue;
    b_pana(R, x, y, Pn, 2.6 + (x - a) / 14 * 1.4 - (y - top < 2 ? -0.7 : 0) - (y > 146 ? 1 : 0) - (x === a ? 1 : 0)); }
  for (let y = 130; y <= 149; y++) for (let x = 50; x <= 140; x++) { const k = Math.floor((x - 50) / 30.4), xc = 50 + k * 30.4 + 15.2, sup = y < 134;
    b_pana(R, x, y, Pn, sup ? 3.4 + (x - 50) / 90 * 0.8 - (Math.abs(x - xc) > 14 ? 1.2 : 0) : y < 141 ? 2.4 + (x - 50) / 90 * 0.8 - (Math.abs(x - xc) > 14 ? 1.2 : 0) - (y === 140 ? 1 : 0) : 1.2 + (x - 50) / 90 * 0.6); }
  for (const xl of [42, 52, 138, 150]) { rect(xl, 151, xl + 1, 154, hex('#3a2414')); pset(xl + 1, 151, hex('#7a5030')); }
  const Gc = ['#e8902a', '#7a4a1a', '#e8c84a', '#6a7a2a', '#e8dcc0', '#b84a2a'].map(hex);
  for (let y = 104; y <= 124; y++) for (let x = 54; x <= 88; x++) { const top = 106 + Math.round(((x - 63.75) / 15.75) ** 4 * 4) - 1; if (y < top || y > 124 - Math.round((x - 54) * 0.12)) continue;
    const qx = Math.floor((x - 54) / 6), qy = Math.floor((y - 104) / 6), lx = (x - 54) % 6, ly = (y - 104) % 6, borde = lx === 0 || ly === 0;
    pset(x, y, borde ? hex('#1e1410') : (lx > 1 && lx < 4 && ly > 1 && ly < 4) ? Gc[(qx + qy) % 6] : Gc[(qx * 2 + qy + 3) % 6]); }
  for (let y = 124; y <= 128; y++) for (let x = 56; x <= 86; x += 2) if (h(x, y, 268) > 0.3) pset(x, y + Math.round((x - 54) * -0.12), Gc[(x >> 1) % 6]);   // los flecos
  for (let y = 118; y <= 131; y++) for (let x = 112; x <= 128; x++) { const d = Math.max(Math.abs(x - 120) / 8, Math.abs(y - 124.5) / 6.5); if (d > 1) continue; pset(x, y, b_rampa(['#3e4a1e', '#56622a', '#6e7a36', '#8a9446', '#a8b05a'].map(hex), 2.4 + (x - 120) / 8 * 0.8 - (y - 124) / 7 * 0.6 - (d > 0.88 ? 1.2 : 0) - (Math.hypot(x - 120, y - 124.5) < 1.5 ? 1.2 : 0), x, y)); }
  // la lámpara de pie: la base, el pie de latón y la pantalla de tela encendida
  for (let x = 160; x <= 176; x++) { pset(x, 155, hex('#8a6a2a')); pset(x, 156, hex('#4a3414')); } for (let x = 162; x <= 174; x++) pset(x, 154, hex('#d8b860'));
  for (let y = 100; y <= 154; y++) { pset(168, y, hex('#e0c070')); pset(169, y, hex('#9a7a3a')); }
  for (let y = 84; y <= 100; y++) { const ww = 7 + (y - 84) * 0.25; for (let x = Math.round(168.5 - ww); x <= Math.round(168.5 + ww); x++) { const l = (x - 168.5) / ww; pset(x, y, y === 84 || y === 100 ? hex('#c8a860') : b_rampa(['#e8c880', '#f4dca0', '#fff0c8', '#fffae8'].map(hex), 2.6 - Math.abs(l) * 1.6 + (y % 3 === 0 ? -0.3 : 0), x, y)); } }
  // la estantería con los libros, la maqueta del cohete, el globo, una foto y el potos que cuelga
  b_madera(R, 278, 56, 318, 153, ['#2a180c', '#3a2414', '#4e321c', '#603e24', '#744c2c'].map(hex), 269, 40, false);
  for (let y = 58; y <= 151; y++) for (let x = 281; x <= 315; x++) pset(x, y, b_mez(R.pget(x, y), hex('#120a06'), 0.45));
  for (const ys of [80, 104, 128, 152]) { rect(279, ys, 317, ys + 1, hex('#5c3c22')); rect(279, ys, 317, ys, hex('#8e6438')); }
  const Lb = ['#8a2a22', '#2a4a7a', '#c89a2a', '#3a6a3a', '#e8dcc0', '#5a2a5a', '#b8582a', '#1e2a3a', '#7a7a6a'].map(hex);
  for (const [ys, x0, x1, sem] of [[80, 281, 315, 1], [104, 281, 299, 2], [128, 281, 315, 3], [152, 288, 315, 4]]) { let x = x0, k = 0;
    while (x < x1 - 2) { const bw = 3 + Math.floor(h(k, sem, 270) * 3), bh = 14 + Math.floor(h(k, sem + 9, 270) * 8), c = Lb[Math.floor(h(k, sem + 5, 270) * Lb.length)], incl = k === 5 && sem === 1;
      if (incl) { for (let j = 0; j < bh; j++) for (let i = 0; i < bw; i++) pset(x + i + Math.round(j * 0.35), ys - 1 - j, i === 0 ? b_mez(c, hex('#000000'), 0.4) : c); x += bw + 6; k++; continue; }
      for (let j = 0; j < bh; j++) for (let i = 0; i < bw; i++) pset(x + i, ys - 1 - j, i === 0 ? b_mez(c, hex('#000000'), 0.35) : i === bw - 1 ? b_mez(c, hex('#ffffff'), 0.15) : (j === 3 || j === bh - 4) ? b_mez(c, hex('#e8c860'), 0.5) : c);
      x += bw; k++; } }
  for (let y = 88; y <= 103; y++) for (let x = 303; x <= 306; x++) pset(x, y, (y > 92 && y < 95) || (y > 97 && y < 99) ? hex('#1e1e1e') : x === 306 ? hex('#c8c8c4') : hex('#fafaf6'));
  pset(304, 87, hex('#fafaf6')); pset(305, 87, hex('#fafaf6')); pset(304, 86, hex('#fafaf6')); rect(301, 102, 308, 103, hex('#3a3a3a'));
  disco(310, 120, 5, hex('#3a6aa8')); for (let k = 0; k < 6; k++) pset(307 + k, 118 + (k % 3), hex('#6aa84a')); pset(312, 117, hex('#c8e0f8')); linea(310, 126, 310, 127, hex('#8a6a2a')); rect(306, 127, 314, 127, hex('#8a6a2a'));
  rect(282, 138, 296, 151, hex('#c8a860')); rect(284, 140, 294, 149, hex('#8ab0c8')); rect(284, 146, 294, 149, hex('#6a8a4a'));
  for (let y = 48; y <= 55; y++) for (let x = 290; x <= 302; x++) { if (y > 51) { pset(x, y, x > 299 ? hex('#7a3a1a') : hex('#b8643a')); continue; } if (h(x, y, 271) > 0.35) pset(x, y, h(x, y, 272) > 0.5 ? hex('#3e6a2a') : hex('#5a8a3a')); }
  for (let k = 0; k < 2; k++) for (let j = 0; j < 22; j++) { const x = 284 + k * 4 + Math.round(Math.sin(j * 0.5 + k) * 1.5), y = 56 + j; if (j % 3 === 0) { pset(x, y, hex('#5a8a3a')); pset(x + 1, y, hex('#3e6a2a')); } else pset(x, y, hex('#2e4a1e')); }
  b_luzLampara(R, 168, 94, 200, 1);
  // la luz fría de la ventana sobre el alféizar y la moqueta (después de la luz de la lámpara)
  for (let y = 154; y <= 179; y++) for (let x = 0; x < 320; x++) { const c0 = R.pget(x, y), sx = (y - 154) * 0.8, dentro = x > 198 - sx && x < 262 - sx * 0.2 && (y - 154) < 22; if (dentro && b_bay(x, y) > 0.35) pset(x, y, b_mez(c0, hex('#6a7aa8'), 0.18)); }
}

// el jardín de noche por la ventana del salón (recortado a su hueco v = [x0, y0, x1, y1]): el cielo azul noche tramado
// con estrellas que titilan, la luna, nubes oscuras que pasan, los pinos, la casa del vecino con su ventana encendida y
// la luz del porche, el césped con el buzón y las luciérnagas que se encienden; un coche pasa por la calle con los faros
function b_jardinNoche(R, t, v, luna = true) {
  const { pset, disco } = R, [x0, y0, x1, y1] = v, yh = y0 + Math.round((y1 - y0) * 0.6);
  R.recorte(v);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) pset(x, y, b_rampa(['#0a0e24', '#121836', '#1c2448', '#2a3258', '#3a3e62'].map(hex), (y - y0) / (yh - y0) * 3.6 + (h(x >> 2, y >> 1, 281) - 0.5) * 0.4, x, y));
  for (let k = 0; k < 14; k++) { const x = x0 + Math.round(h(k, 1, 282) * (x1 - x0)), y = y0 + Math.round(h(k, 2, 282) * (yh - y0 - 8)); if (Math.sin(t * (1.5 + k % 3) + k) > -0.4) pset(x, y, k % 4 ? hex('#c8d0e8') : hex('#ffffff')); }
  if (luna) { const lx = x1 - 10, ly = y0 + 9; disco(lx, ly, 4.4, hex('#f4eccc')); disco(lx - 2, ly - 1, 3.6, hex('#121836')); for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2; if ((k + Math.floor(t * 2)) % 3) pset(Math.round(lx + Math.cos(a) * 7), Math.round(ly + Math.sin(a) * 7), b_mez(R.pget(Math.round(lx + Math.cos(a) * 7), Math.round(ly + Math.sin(a) * 7)), hex('#f4eccc'), 0.2)); } }
  for (const [ox, oy, wn, vv, sem] of [[0, y0 + 14, 24, 1.2, 51], [40, y0 + 6, 18, 2, 52]]) { const cx = x0 + ((((ox + t * vv) % (x1 - x0 + 50)) + (x1 - x0 + 50)) % (x1 - x0 + 50)) - 25; b_nube(R, cx, oy, wn, sem, ['#4a4e72', '#363a5a', '#262a46'].map(hex)); }
  for (let x = x0; x <= x1; x++) { const al = 8 + Math.round(Math.abs(Math.sin(x * 0.45 + 1)) * 6 + h(x >> 1, 0, 283) * 4); for (let y = yh - al; y <= yh; y++) pset(x, y, (x + y) % 4 ? hex('#0e1a16') : hex('#16241e')); }
  // la casa del vecino: el tejado, la pared, la ventana encendida y el porche
  { const hx = x0 + 6; for (let y = yh - 10; y <= yh + 2; y++) for (let x = hx; x <= hx + 22; x++) pset(x, y, y < yh - 5 ? (Math.abs(x - hx - 11) < (y - yh + 11) * 2 ? hex('#1e1a20') : R.pget(x, y)) : hex('#2a2a36'));
    for (let y = yh - 3; y <= yh; y++) for (let x = hx + 4; x <= hx + 9; x++) pset(x, y, x === hx + 6 || y === yh - 2 ? hex('#a86a2a') : hex('#ffd07a'));
    const pl = Math.sin(t * 13) > -0.9; pset(hx + 15, yh - 2, pl ? hex('#fff0b0') : hex('#c8a860')); for (let j = -2; j <= 2; j++) for (let i = -3; i <= 3; i++) if (Math.abs(i) + Math.abs(j) > 1 && Math.abs(i) + Math.abs(j) < 4 && b_bay(hx + 15 + i, yh - 2 + j) > 0.5) pset(hx + 15 + i, yh - 2 + j, b_mez(R.pget(hx + 15 + i, yh - 2 + j), hex('#ffe090'), 0.3)); }
  for (let y = yh + 1; y <= y1; y++) for (let x = x0; x <= x1; x++) pset(x, y, y === yh + 4 ? hex('#2a2a30') : b_rampa(['#0a140c', '#101e12', '#16281a', '#1e3422'].map(hex), 1.2 + (y - yh) / (y1 - yh) * 1.6 + (h(x, y, 284) - 0.5) * 1.2, x, y));
  // el coche que pasa por la calle, con los faros y las luces de atrás
  { const per = 9, u = (t % per) / 3.2; if (u < 1) { const cx = Math.round(x1 + 14 - u * (x1 - x0 + 34)), cy = yh + 3; for (let i = 0; i < 16; i++) for (let j = 0; j < 4; j++) { if (j === 0 && (i < 4 || i > 11)) continue; pset(cx + i, cy - j, j === 1 && i > 4 && i < 11 ? hex('#2a3a4a') : hex('#3a2a2a')); }
    pset(cx, cy - 1, hex('#fff8d0')); pset(cx - 1, cy - 1, hex('#fff8d0')); for (let k = 2; k < 12; k++) for (let j = -1; j <= 1; j++) if ((12 - k) / 10 > b_bay(cx - k, cy - 1 + j)) pset(cx - k, cy - 1 + j, b_mez(R.pget(cx - k, cy - 1 + j), hex('#fff4c0'), 0.4)); pset(cx + 15, cy - 1, hex('#e82a1a')); } }
  pset(x1 - 12, yh + 8, hex('#5a5a62')); for (let y = yh + 6; y <= yh + 12; y++) pset(x1 - 11, y, hex('#3a3a40')); pset(x1 - 13, yh + 7, hex('#6a6a72')); pset(x1 - 12, yh + 7, hex('#6a6a72'));   // el buzón
  for (let k = 0; k < 9; k++) { const x = x0 + Math.round(h(k, 3, 285) * (x1 - x0) + Math.sin(t * 0.7 + k) * 3), y = yh + 3 + Math.round(h(k, 4, 285) * (y1 - yh - 4) + Math.cos(t * 0.9 + k) * 2), on = Math.sin(t * 2.2 + k * 1.9) > 0.55;
    if (on) { pset(x, y, hex('#e8ff8a')); for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) pset(x + i, y + j, b_mez(R.pget(x + i, y + j), hex('#b8e860'), 0.45)); } }
  for (let k = 0; k < 2; k++) for (let i = 0; i < 18; i++) { const x = x0 + 8 + k * 26 + i, y = y0 + 4 + i * 2; if (y <= y1 && b_bay(x, y) > 0.5) pset(x, y, b_mez(R.pget(x, y), hex('#c8d4f0'), 0.1)); }   // el brillo del cristal
  R.recorte(null);
}

// una polilla que da vueltas alrededor de la pantalla de una lámpara (cx, cy)
function b_polilla(R, t, cx, cy, rx, ry) {
  const a = t * 3.3 + Math.sin(t * 1.7) * 1.5, x = Math.round(cx + Math.cos(a) * rx), y = Math.round(cy + Math.sin(a * 1.3) * ry), al = Math.sin(t * 30) > 0;
  R.pset(x, y, hex('#a89878')); R.pset(x + 1, y, hex('#8a7a60')); R.pset(x, y - (al ? 1 : 0) - 1, hex('#d8ccb0')); R.pset(x + 1, y - (al ? 1 : 0) - 1, hex('#c8bca0'));
}

// un gato atigrado que duerme hecho un ovillo: respira, mueve la punta de la cola y alguna oreja
function b_gato(R, x, y, t, sem) {
  const { pset } = R, P = ['#3a3430', '#5a524a', '#7a7064', '#9a9082', '#bab0a0'].map(hex), resp = Math.sin(t * 1.6 + sem) > 0 ? 1 : 0;
  for (let j = -3 - resp; j <= 0; j++) for (let i = -7; i <= 7; i++) { const d = (i / 7.5) ** 2 + ((j + 1.5) / (3 + resp)) ** 2; if (d > 1) continue; pset(x + i, y + j, b_rampa(P, 2.6 - (j + 3) * -0.3 + (i % 3 === 0 ? -1 : 0) + (i / 7) * 0.6, x + i, y + j)); }
  pset(x - 6, y - 4, P[1]); pset(x - 5, y - 5, P[2]); pset(x - 3, y - 5 - (Math.sin(t * 0.9 + sem) > 0.92 ? 1 : 0), P[2]); pset(x - 6, y - 2, P[4]); pset(x - 4, y - 2, hex('#1a1410'));
  const c = Math.sin(t * 2.4 + sem) * 1.5; for (let i = 0; i < 6; i++) pset(x + 7 - i, y + 1 - Math.round(i > 3 ? c * (i - 3) / 2 : 0), i % 2 ? P[1] : P[3]);
}

// el fondo fijo del salón de cerca: papel pintado, friso, moqueta, la ventana de la izquierda (hueco vacío) con sus
// cortinas, el plano azul enmarcado de un cohete, el termostato, el canto de la estantería, la lámpara de pie detrás de
// la mesita, EL SILLÓN de tweed verde oliva con sus botones, la mesita de nogal con las revistas, las zapatillas y la
// papelera con bocetos arrugados; luego, la luz
function b_salonCercaFija(R) {
  const { pset, rect, linea, disco } = R;
  b_papel70(R, 0, 0, 319, 91, 291);
  rect(0, 92, 319, 92, hex('#a07a4a')); rect(0, 93, 319, 93, hex('#6a4a2a')); rect(0, 94, 319, 94, hex('#3e2816'));
  b_madera(R, 0, 95, 319, 145, ['#2a180c', '#3a2414', '#4a301a', '#5c3c22', '#70492a'].map(hex), 292, 14, true);
  rect(0, 146, 319, 146, hex('#c8b49a')); rect(0, 147, 319, 148, hex('#a8947a')); rect(0, 149, 319, 149, hex('#5a4a3a'));
  b_moqueta(R, 150, 179, 293);
  // la ventana de la izquierda
  rect(6, 26, 64, 94, hex('#e8e2d4')); rect(8, 28, 62, 92, hex('#c8c0b0'));
  for (let y = 30; y <= 88; y++) for (let x = 10; x <= 60; x++) pset(x, y, (x >= 34 && x <= 36) || (y >= 58 && y <= 60) ? (x === 36 || y === 60 ? hex('#a8a090') : hex('#e8e2d4')) : B_VACIO);
  rect(2, 92, 68, 95, hex('#f0eadc')); rect(2, 95, 68, 95, hex('#a8a090'));
  const Cv = ['#2e3814', '#3e4a1e', '#56622a', '#6e7a36', '#8a9446'].map(hex);
  for (const [a, b] of [[0, 9], [56, 78]]) for (let y = 24; y <= 112; y++) for (let x = a; x <= b; x++) { const f = Math.sin((x - a) * 0.85), u = (y - 24) / 88; pset(x, y, b_rampa(Cv, 2.2 + f * 1.2 - u * 0.4 + (x === b ? -1 : 0), x, y)); }
  for (let y = 22; y <= 28; y++) for (let x = 0; x <= 80; x++) { const fest = 26 + Math.round(Math.abs(Math.sin(x / 80 * Math.PI * 3)) * 2); if (y > fest) continue; pset(x, y, y === 22 ? Cv[4] : y >= fest - 1 ? Cv[0] : Cv[2]); }
  // el plano azul enmarcado: un cohete de tres etapas con su cuadrícula y sus cotas, sin letras
  rect(96, 26, 154, 68, hex('#1e1e22')); rect(96, 26, 154, 26, hex('#6a6a72'));
  for (let y = 28; y <= 66; y++) for (let x = 98; x <= 152; x++) pset(x, y, (x - 98) % 6 === 0 || (y - 28) % 6 === 0 ? hex('#3a62a8') : (h(x, y, 294) > 0.92 ? hex('#2e58a0') : hex('#24509a')));
  { const cx = 125; for (let y = 34; y <= 62; y++) { const ww = y < 38 ? (y - 34) * 0.6 : y < 44 ? 2.5 : y < 54 ? 3.5 : 4.5; pset(Math.round(cx - ww), y, hex('#e8f0ff')); pset(Math.round(cx + ww), y, hex('#e8f0ff')); }
    for (const y of [44, 54, 62]) linea(cx - 4, y, cx + 4, y, hex('#e8f0ff')); linea(cx - 5, 62, cx - 8, 66, hex('#c8d8f8')); linea(cx + 5, 62, cx + 8, 66, hex('#c8d8f8'));
    linea(140, 34, 140, 62, hex('#a8c0f0')); for (const y of [34, 62]) linea(138, y, 142, y, hex('#a8c0f0')); linea(104, 50, 114, 50, hex('#a8c0f0')); disco(109, 40, 3, hex('#24509a')); for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; pset(Math.round(109 + Math.cos(a) * 3), Math.round(40 + Math.sin(a) * 3), hex('#a8c0f0')); } }
  // el termostato redondo y el canto de la estantería
  disco(282, 82, 5, hex('#c8c0b0')); disco(282, 82, 3.6, hex('#e8e2d4')); pset(282, 79, hex('#c83a2a')); pset(283, 80, hex('#5a5048')); pset(280, 80, hex('#ffffff'));
  b_madera(R, 296, 54, 319, 149, ['#2a180c', '#3a2414', '#4e321c', '#603e24', '#744c2c'].map(hex), 295, 30, false);
  for (let y = 56; y <= 148; y++) for (let x = 300; x <= 319; x++) pset(x, y, b_mez(R.pget(x, y), hex('#120a06'), 0.45));
  for (const ys of [78, 102, 126]) { rect(297, ys, 319, ys + 1, hex('#5c3c22')); rect(297, ys, 319, ys, hex('#8e6438')); }
  { const Lb = ['#8a2a22', '#2a4a7a', '#c89a2a', '#3a6a3a', '#e8dcc0', '#5a2a5a'].map(hex); for (const ys of [78, 102, 126]) for (let k = 0; k < 5; k++) { const x = 300 + k * 4, bh = 14 + (k * 7 + ys) % 6, c = Lb[(k + ys) % 6]; for (let j = 0; j < bh; j++) for (let i = 0; i < 3; i++) pset(x + i, ys - 1 - j, i === 0 ? b_mez(c, hex('#000000'), 0.35) : c); } }
  // la lámpara de pie, detrás de la mesita
  for (let y = 64; y <= 150; y++) { pset(258, y, hex('#e0c070')); pset(259, y, hex('#9a7a3a')); }
  for (let y = 48; y <= 66; y++) { const ww = 9 + (y - 48) * 0.3; for (let x = Math.round(258.5 - ww); x <= Math.round(258.5 + ww); x++) { const l = (x - 258.5) / ww; pset(x, y, y === 48 || y === 66 ? hex('#c8a860') : b_rampa(['#e8c880', '#f4dca0', '#fff0c8', '#fffae8'].map(hex), 2.6 - Math.abs(l) * 1.6 + (y % 3 === 0 ? -0.3 : 0), x, y)); } }
  // EL SILLÓN de tweed verde oliva: el respaldo con sus botones, el cojín, el faldón y los brazos enrollados
  const Ol = ['#262c12', '#363e1a', '#4a5424', '#5e6a2e', '#76843c', '#909e4e'].map(hex), tw = (x, y, v) => pset(x, y, b_rampa(Ol, v + (h(x, y, 296) - 0.5) * 0.9 + (((x + y) & 3) === 0 ? -0.4 : 0), x, y));
  for (let y = 72; y <= 128; y++) for (let x = 132; x <= 200; x++) { const top = 72 + Math.round(((x - 166) / 34) ** 6 * 10); if (y < top) continue;
    let v = 2.4 + (x - 132) / 68 * 1.3 - (y - top < 2 ? -0.8 : 0) - (x < 135 || x > 197 ? 1.1 : 0);
    for (const bx of [146, 166, 186]) for (const by of [86, 102]) { const d = Math.hypot(x - bx, y - by); if (d < 1.2) v -= 1.8; else if (d < 3.5) v -= 0.5 * (1 - d / 3.5); }
    for (const by of [94, 110]) if (Math.abs(y - by) < 0.6 && x > 140 && x < 192) v -= 0.6;
    tw(x, y, v); }
  for (let y = 122; y <= 150; y++) for (let x = 130; x <= 202; x++) { const sup = y < 128, v = sup ? 3.8 + (x - 130) / 72 * 0.8 - (y === 122 ? -0.4 : 0) : y < 137 ? 2.8 + (x - 130) / 72 * 0.8 - (y === 136 ? 1 : 0) : 1.6 + (x - 130) / 72 * 0.6 + (y === 137 ? 0.8 : 0) - (y > 148 ? 1 : 0); tw(x, y, v); }
  for (const [a, b] of [[114, 134], [198, 218]]) for (let y = 100; y <= 150; y++) for (let x = a; x <= b; x++) { const top = 100 + Math.round(((x - (a + b) / 2) / 10) ** 2 * 3); if (y < top) continue;
    tw(x, y, 2.8 + (x - a) / 20 * 1.4 - (y - top < 3 ? -0.9 : 0) - (y > 146 ? 1.1 : 0) - (x === a ? 1.2 : 0) - (y - top > 3 && y - top < 5 ? 0.6 : 0)); }
  for (const xl of [118, 132, 200, 214]) { rect(xl, 151, xl + 1, 153, hex('#2a1a0e')); pset(xl + 1, 151, hex('#6a4a2a')); }
  b_sombra(R, 166, 153, 54, 2.5, 0.6);
  // la mesita de nogal: el tablero, el faldón, las patas que se afinan y la balda con revistas
  const Nm = ['#2a180c', '#46301a', '#5e4024', '#78522e', '#946a3e'].map(hex);
  for (const xl of [225, 258]) for (let y = 126; y <= 152; y++) { const ww = y < 140 ? 1 : 0; for (let i = -ww; i <= ww + 1; i++) pset(xl + i, y, i === ww + 1 ? Nm[1] : i < 0 ? Nm[4] : Nm[3]); }
  for (let y = 116; y <= 125; y++) for (let x = 220; x <= 264; x++) pset(x, y, y < 119 ? b_rampa(Nm, 3 + Math.sin(x * 0.3 + y) * 0.4 - (y === 116 ? -0.6 : 0), x, y) : y < 120 ? Nm[1] : b_rampa(Nm, 2 + Math.sin(x * 0.25) * 0.5, x, y));
  rect(222, 140, 262, 142, Nm[3]); rect(222, 140, 262, 140, Nm[4]); rect(222, 143, 262, 143, Nm[0]);
  for (let k = 0; k < 3; k++) for (let i = 0; i < 26 - k * 3; i++) { const c = ['#c83a2a', '#3a6aa8', '#e8c84a'][k]; pset(228 + k + i, 139 - k, hex(c)); pset(228 + k + i, 138 - k, b_mez(hex(c), hex('#ffffff'), 0.3)); }
  // las gafas plegadas y el cuaderno con un lápiz sobre la mesita
  for (let x = 242; x <= 258; x++) { pset(x, 115, hex('#f0ecdc')); pset(x, 114, hex('#e4dec8')); } for (let x = 244; x <= 256; x += 3) pset(x, 114, hex('#8a8aa0'));
  linea(246, 113, 256, 111, hex('#e8c030')); pset(257, 111, hex('#e8c8a0'));
  disco(224, 114, 1.6, hex('#3a3a3a')); disco(228, 114, 1.6, hex('#3a3a3a')); pset(224, 114, hex('#a8c0d0')); pset(228, 114, hex('#a8c0d0'));
  // las zapatillas y la papelera de bocetos arrugados
  for (const [x, y] of [[96, 162], [104, 165]]) { for (let i = 0; i < 9; i++) for (let j = 0; j < 3; j++) pset(x + i, y + j, j === 0 && i > 5 ? hex('#a8845a') : i < 2 ? hex('#3a2414') : hex('#6a4a2a')); pset(x + 8, y + 1, hex('#e8d8b8')); }
  for (let y = 136; y <= 152; y++) for (let x = 276 + Math.round((y - 136) * 0.15); x <= 294 - Math.round((y - 136) * 0.15); x++) pset(x, y, x % 3 === 0 ? hex('#5a5a52') : y === 136 ? hex('#c8c8be') : hex('#8a8a80'));
  for (const [x, y] of [[280, 134], [287, 133], [291, 135]]) { disco(x, y, 2.8, hex('#f0ece0')); pset(x - 1, y - 1, hex('#ffffff')); pset(x + 1, y + 1, hex('#bcb8a8')); pset(x, y, hex('#8a8aa0')); }
  b_luzLampara(R, 258, 60, 190, 1);
}

// el salón de Blumrich en Alabama, de noche: 'general' (la sala) o 'cerca' (el sillón de leer)
function b_salon(R, t, o, cam) {
  const cerca = cam === 'cerca';
  if (!cerca) {
    b_jardinNoche(R, t, [198, 38, 258, 98], true);
    b_volcar(R, b_capa(R, 'quebar-salon', () => b_salonFija(R)), 0, 179, null);
    // los faros del coche que pasa barren el techo y la pared
    { const u = (t % 9) / 3.2; if (u < 1) { const bx = Math.round(330 - u * 420); for (let y = 0; y <= 103; y++) { const x0 = bx + Math.round(y * 0.6); for (let x = Math.max(0, x0); x < Math.min(320, x0 + 22); x++) if (b_bay(x, y) < 0.55 * Math.sin((x - x0) / 22 * Math.PI)) R.pset(x, y, b_mez(R.pget(x, y), hex('#d8dcf0'), 0.16)); } } }
    // las agujas del reloj de sol
    { const a = t / 60 * Math.PI * 2 - Math.PI / 2; R.linea(166, 50, Math.round(166 + Math.cos(-0.9) * 3), Math.round(50 + Math.sin(-0.9) * 3), hex('#2a2018')); R.linea(166, 50, 166 + 4, 50, hex('#2a2018')); R.linea(166, 50, Math.round(166 + Math.cos(a) * 5), Math.round(50 + Math.sin(a) * 5), hex('#c83a2a')); R.pset(166, 50, hex('#c89a2a')); }
    b_gato(R, 147, 115, t, 1);
    b_polilla(R, t, 168, 90, 13, 7);
    return { encuadre: 'salon', camara: cam, suelo: 166, libre: [150, 272], sofa: [36, 104, 154, 150], asiento: [95, 131], lampara: [168, 92], ventana: [198, 38, 258, 98], tele: [4, 108, 48, 154], estanteria: [278, 56, 318, 153], mesita: [58, 144, 126, 162], reloj: [166, 50] };
  }
  b_jardinNoche(R, t, [10, 30, 60, 88], false);
  b_volcar(R, b_capa(R, 'quebar-salon-cerca', () => b_salonCercaFija(R)), 0, 179, null);
  // el libro abierto sobre el cojín del sillón (o.libro false lo quita: lo tiene la escena en la mano)
  if (o.libro !== false) { const { pset } = R, x0 = 150, y0 = 120, hoja = (Math.sin(t * 0.8) > 0.7) ? Math.round((Math.sin(t * 0.8) - 0.7) / 0.3 * 3) : 0;
    for (let x = x0 - 1; x <= x0 + 33; x++) { pset(x, y0 + 7, hex('#1e2a5a')); pset(x, y0 + 8, hex('#141c40')); }
    for (let i = 0; i <= 31; i++) { const x = x0 + i, cur = Math.round(Math.abs(i - 15.5) < 2 ? 1 : 0); for (let y = y0 + cur; y <= y0 + 6; y++) pset(x, y, i === 15 || i === 16 ? hex('#c8bca0') : (i < 16 ? hex('#ece4d0') : hex('#f8f2e2'))); }
    for (let r = 0; r < 3; r++) for (let i = 2; i < 13; i++) if ((i + r * 3) % 7 !== 0) pset(x0 + i, y0 + 2 + r * 2, hex('#a8a090'));
    for (let i = 20; i < 30; i++) pset(x0 + i, y0 + 3, hex('#8a8a9a')); pset(x0 + 24, y0 + 2, hex('#8a8a9a')); pset(x0 + 25, y0 + 2, hex('#8a8a9a')); pset(x0 + 21, y0 + 4, hex('#8a8a9a')); pset(x0 + 28, y0 + 4, hex('#8a8a9a'));
    for (let i = 19; i < 31; i += 3) pset(x0 + i, y0 + 6, hex('#a8a090'));
    if (hoja > 0) for (let i = 17; i <= 30; i++) pset(x0 + i, y0 - Math.round((i - 16) / 14 * hoja), hex('#fffaf0')); }
  // la taza humeante de la mesita
  { const { pset, rect } = R; rect(230, 106, 238, 115, hex('#d86a2a')); rect(236, 106, 238, 115, hex('#a84a1a')); rect(230, 109, 238, 110, hex('#6a3414')); rect(230, 106, 238, 106, hex('#f09a5a')); rect(231, 107, 237, 107, hex('#3a1e0e'));
    for (let y = 108; y <= 112; y++) { pset(239, y, hex('#a84a1a')); pset(241, y, hex('#a84a1a')); } pset(240, 108, hex('#a84a1a')); pset(240, 112, hex('#a84a1a'));
    for (let k = 0; k < 8; k++) { const u = ((t * 0.45 + k / 8) % 1), x = Math.round(234 + Math.sin(u * 6 + t * 1.6 + k) * 2.4), y = Math.round(104 - u * 22); if ((1 - u) * 0.75 > b_bay(x, y)) pset(x, y, b_mez(R.pget(x, y), hex('#ffffff'), 0.5 - u * 0.3)); } }
  b_polilla(R, t, 258, 56, 16, 8);
  b_gato(R, 76, 164, t, 2);
  return { encuadre: 'salon', camara: cam, suelo: 168, libre: [84, 112], libre2: [268, 312], sillon: [114, 72, 218, 150], asiento: [166, 124], libro: [150, 120, 182, 128], mesita: [220, 116, 264, 152], taza: [234, 110], lampara: [258, 58], ventana: [10, 30, 60, 88] };
}

// lo que va por delante en el salón: general, la mesa baja de nogal (x 58–126, tablero y 144–150) con el libro de la
// nave dorada, la taza, la revista y el platillo de caramelos (tapa las piernas de quien está detrás); cerca, la pila de
// libros del suelo y una revista abierta (abajo a la izquierda)
function b_salonDelante(R, t, o, cerca) {
  const { pset, rect } = R, Nm = ['#1e1008', '#3a2414', '#523620', '#6a4a2c', '#86603a'].map(hex);
  if (!cerca) {
    b_sombra(R, 92, 163, 38, 2, 0.6);
    for (const xl of [62, 120]) for (let y = 150; y <= 162; y++) { pset(xl, y, Nm[3]); pset(xl + 1, y, Nm[1]); if (y < 156) pset(xl + 2, y, Nm[1]); }
    for (let y = 144; y <= 152; y++) for (let x = 56 + (y < 148 ? 2 : 0); x <= 128 - (y < 148 ? 2 : 0); x++) pset(x, y, y < 148 ? b_rampa(Nm, 3.1 + Math.sin(x * 0.28 + y * 0.7) * 0.5 + (y === 144 ? 0.6 : 0), x, y) : y === 148 ? Nm[4] : b_rampa(Nm, 1.8 + Math.sin(x * 0.2) * 0.4, x, y));
    // el libro: tapa azul noche con la nave dorada, cerrado
    rect(84, 140, 104, 145, hex('#1e2a5a')); rect(84, 140, 104, 140, hex('#3a4a8a')); rect(84, 145, 104, 145, hex('#f0e8d0')); for (let x = 90; x <= 98; x++) pset(x, 142, hex('#e8c040')); pset(94, 141, hex('#ffe080')); pset(91, 143, hex('#c89a2a')); pset(97, 143, hex('#c89a2a'));
    // la revista, la taza y el platillo de caramelos
    for (let y = 145; y <= 147; y++) for (let x = 62; x <= 78; x++) pset(x, y, y === 145 ? hex('#f0ecdc') : x < 70 ? hex('#c83a2a') : hex('#3a8ac8'));
    rect(110, 138, 116, 146, hex('#e8e0c8')); rect(114, 138, 116, 146, hex('#b8b098')); rect(110, 138, 116, 138, hex('#ffffff')); rect(111, 139, 115, 139, hex('#4a2a12')); pset(117, 141, hex('#b8b098')); pset(118, 142, hex('#b8b098')); pset(117, 143, hex('#b8b098'));
    for (let i = -5; i <= 5; i++) { pset(108 + i, 147, hex('#c8a860')); } for (let i = -3; i <= 3; i++) { pset(108 + i, 146, [hex('#e83a2a'), hex('#3ab84a'), hex('#e8c030')][(i + 3) % 3]); }
    return;
  }
  for (let k = 0; k < 4; k++) { const c = ['#2a4a7a', '#8a2a22', '#3a6a3a', '#c89a2a'][k], x0 = 4 + (k % 2) * 3, y = 176 - k * 5; for (let j = 0; j < 5; j++) for (let x = x0; x <= x0 + 34 - k * 2; x++) pset(x, y - j, j === 0 ? hex('#1e1410') : x === x0 + 34 - k * 2 ? hex('#e8e0c8') : j === 4 ? b_mez(hex(c), hex('#ffffff'), 0.25) : hex(c)); }
  for (let y = 168; y <= 179; y++) for (let x = 44; x <= 70; x++) pset(x, y, x === 57 ? hex('#c8bca0') : y === 168 ? hex('#ffffff') : ((x + y) % 5 === 0 && y < 176) ? hex('#a8a090') : hex('#f0eadc'));
}

// los colores de la selva y del Palacio: el agua turquesa de las pozas, el travertino, la mula y su carga, las aves
const c_pqQ = pal({
  a0: '#0a3440', a1: '#105a66', a2: '#18808a', a3: '#2ca2a2', a4: '#5cc4b8', a5: '#a8e8da', esp: '#f2fff8', espS: '#c8ece4',
  tr0: '#5e5238', tr1: '#857452', tr2: '#a99a72', tr3: '#c8ba90', tr4: '#e2d6b0', tr5: '#f6eed4',
  mula: '#7e6450', mulaS: '#56402f', mulaL: '#a4856a', mulaH: '#cbb9a0', crin: '#261a12', casco: '#1e1812',
  manta: '#b0382a', mantaL: '#e2a43c', caja: '#9a7444', cajaS: '#6a4c2a', cajaL: '#c49a5c', soga: '#d8c08a',
  garza: '#f6f6f0', garzaS: '#b8c0c0', pico: '#e8b030', tucan: '#161412', tucanP: '#f08a1a', tucanA: '#f6e040',
  mayaAz: '#3a94a8', mayaAzS: '#24687a', ocre: '#c8903a', barro: '#5a4430', barroL: '#7a5e40', golon: '#1a2030', golonP: '#e8dcc8',
  luzS: '#fff4c8',
});

// un segmento ahusado de (ax, ay) a (bx, by), de ancho wa a wb, relleno con col (color o función (x, y))
function c_pqEje(R, ax, ay, bx, by, wa, wb, col) {
  const L = Math.hypot(bx - ax, by - ay) || 1, nx = -(by - ay) / L, ny = (bx - ax) / L;
  if (Math.max(wa, wb) < 1.6) { R.linea(ax, ay, bx, by, typeof col === 'function' ? col(Math.round(ax), Math.round(ay)) : col); return; }
  R.poligono([[ax + nx * wa / 2, ay + ny * wa / 2], [bx + nx * wb / 2, by + ny * wb / 2], [bx - nx * wb / 2, by - ny * wb / 2], [ax - nx * wa / 2, ay - ny * wa / 2]], col);
}

// una elipse rellena (color o función)
function c_pqElipse(R, cx, cy, rx, ry, col) { const p = []; for (let i = 0; i < 28; i++) { const a = i / 28 * 6.2832; p.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); } R.poligono(p, col); }

// c_mula(R, x, suelo, t, o): UNA MULA DE CARGA de perfil (a escala 1, unos 21 px hasta el lomo y 30 con las orejas, del
// alto de un chibi), con la manta roja, una caja de madera atada con soga y la lona enrollada encima; x es el centro
// del cuerpo y suelo la línea de los cascos (con su sombra pegada). o.dir (1: mira a la derecha), o.anda (las patas
// andan y la cabeza cabecea), o.bebe (baja la cabeza al agua y sorbe), o.escala (1), o.carga (true; false: sin carga),
// o.k (fase). La cola espanta moscas y las orejas se mueven. Devuelve { hocico: [x, y], lomo: y }.
export function c_mula(R, x, y, t, o = {}) {
  const Q = c_pqQ, s = o.escala ?? 1, d = o.dir ?? 1, k = o.k ?? 0, anda = !!o.anda, bebe = !!o.bebe;
  const X = (u) => x + u * s * d, Y = (v) => y - v * s, ph = t * 5.2 + k * 1.7;
  const resp = anda ? Math.abs(Math.sin(ph)) * 0.6 : Math.sin(t * 1.6 + k) * 0.3;
  // la sombra pegada a los cascos
  c_pqElipse(R, X(0.5), y + 0.4, 14 * s, 1.5 * s + 0.4, (xx, yy) => c_pqMez(R.pget(xx, yy), Q.casco, 0.42));
  // las patas: las de lejos más oscuras; al andar, en diagonal (mano y pata contraria a la vez)
  const pata = (u, fase, lejos) => {
    const sw = anda ? Math.sin(ph + fase) * 2.4 : 0, lift = anda ? Math.max(0, Math.cos(ph + fase)) * 1.6 : 0, c = lejos ? Q.mulaS : Q.mula;
    c_pqEje(R, X(u), Y(12), X(u + sw * 0.4), Y(5 + lift), 3.4 * s, 2.2 * s, c); c_pqEje(R, X(u + sw * 0.4), Y(5 + lift), X(u + sw), Y(lift + 1), 2.2 * s, 1.8 * s, c);
    if (!lejos && s >= 0.8) R.linea(X(u + sw * 0.4) - d, Y(5 + lift), X(u + sw) - d, Y(lift + 1), Q.mulaL);
    c_pqEje(R, X(u + sw), Y(lift + 1.2), X(u + sw), Y(lift), 2.4 * s, 2.4 * s, Q.casco);
  };
  pata(-8, Math.PI, true); pata(8, 0, true);
  // el cuerpo: el barril, la grupa y el pecho, con la luz arriba y la barriga clara (pelo de mula)
  const cy = Y(15 + resp * 0.3), som = (yy, ry, c0) => { const v = (yy - c0) / ry; return v < -0.55 ? Q.mulaL : v > 0.62 ? Q.mulaH : v > 0.3 ? Q.mulaS : Q.mula; };
  c_pqElipse(R, X(0), cy, 12 * s, 5.5 * s, (xx, yy) => som(yy, 5.5 * s, cy));
  R.disco(X(-9), cy - 1.2 * s, 5 * s, (xx, yy) => som(yy, 5 * s, cy - 1.2 * s)); R.disco(X(8), cy, 4.6 * s, (xx, yy) => som(yy, 4.6 * s, cy));
  pata(-6, 0, false); pata(10, Math.PI, false);
  // el cuello y la cabeza: alta al andar, abajo al beber
  const bob = anda ? Math.sin(ph * 2) * 0.6 : Math.sin(t * 0.8 + k) * 0.4, sorbo = bebe ? Math.max(0, Math.sin(t * 3 + k)) * 0.7 : 0;
  const [px, py] = bebe ? [X(15), Y(8)] : [X(15), Y(25 + bob)], [mx, my] = bebe ? [X(20.5), Y(1.6 - sorbo)] : [X(21.5), Y(19 + bob)];
  c_pqEje(R, X(8), Y(17), px, py, 8 * s, 4.4 * s, (xx, yy) => (yy < Y(17) - 1 && h(xx, yy, 990) < 0.2 ? Q.mulaL : Q.mula));
  R.linea(X(6.5), Y(20.5), px - 1.2 * s * d, py - 1.6 * s, Q.crin); if (s >= 0.8) R.linea(X(7.5), Y(20.8), px - 0.4 * s * d, py - 1.8 * s, Q.crin);
  c_pqEje(R, px, py, mx, my, 4.8 * s, 3.2 * s, (xx, yy) => (yy > Math.min(py, my) + 2.6 * s ? Q.mulaS : Q.mula));
  R.disco(mx, my, 1.7 * s, Q.mulaH); R.pset(mx + d * s * 0.6, my, Q.casco);
  R.pset(lerp(px, mx, 0.32), lerp(py, my, 0.32) - 1.2 * s, Q.casco);
  // las orejas largas, que se mueven de vez en cuando
  const ore = Math.sin(t * 1.3 + k) > 0.8 ? 1.5 : 0, [ux, uy] = bebe ? [-1.5, -5.5] : [-2.4, -6.2];
  c_pqEje(R, px, py - 0.6 * s, px + (ux - 1.4) * s * d, py + (uy + 0.4) * s, 2 * s, 0.8 * s, Q.mulaS);
  c_pqEje(R, px + 0.6 * s * d, py - 0.8 * s, px + (ux - ore + 0.4) * s * d, py + (uy + ore * 0.3) * s, 2 * s, 0.8 * s, Q.mula);
  // la cola, que espanta moscas
  const cola = Math.sin(t * 2.3 + k) * 1.6 + (Math.sin(t * 0.7 + k) > 0.85 ? Math.sin(t * 14) * 2 : 0);
  c_pqEje(R, X(-12.5), Y(17.5), X(-14 + cola * 0.5), Y(11), 1.8 * s, 1.4 * s, Q.crin); c_pqEje(R, X(-14 + cola * 0.5), Y(11), X(-13.5 + cola), Y(6), 1.4 * s, 2 * s, Q.crin);
  // la carga: la manta roja con su franja, la caja de madera atada y la lona enrollada encima
  if (o.carga !== false) {
    const xa = Math.min(X(-8), X(6)), xb = Math.max(X(-8), X(6));
    R.poligono([[xa, Y(21)], [xb, Y(21)], [xb + s * 0.5, Y(12.5)], [xa - s * 0.5, Y(12.5)]], (xx, yy) => (yy >= Y(14) ? Q.mantaL : (xx + yy) % 5 === 0 ? Q.mantaL : Q.manta));
    const ca = Math.min(X(-5), X(3)), cb = Math.max(X(-5), X(3)), ct = Y(22.5), cbot = Y(15);
    R.poligono([[ca, ct], [cb, ct], [cb, cbot], [ca, cbot]], (xx, yy) => (yy <= ct + 0.6 ? Q.cajaL : xx >= cb - s ? Q.cajaS : (Math.round(yy - ct) % Math.max(2, Math.round(3 * s)) === 0 ? Q.cajaS : Q.caja)));
    R.linea(ca, ct + 1, cb, cbot - 1, Q.soga); R.linea(ca, cbot - 1, cb, ct + 1, Q.soga);
    c_pqElipse(R, X(-1), Y(23.6), 6.4 * s, 1.7 * s, (xx, yy) => (yy < Y(23.6) ? c_pqP.lonaL : (xx % 3 === 0 ? c_pqP.lonaS : c_pqP.lona)));
  }
  return { hocico: [Math.round(mx), Math.round(my)], lomo: Math.round(Y(21)) };
}

// una fronda de helecho que nace en (x, y) con ángulo a (radianes, 0 = derecha), largo L y curva cu (se dobla al
// final); folíolos alternos que se acortan hacia la punta, con su cara de luz y su envés; T = [oscuro, medio, claro]
function c_pqFronda(R, x, y, a, L, cu, T) {
  let px = x, py = y;
  for (let i = 1; i <= L; i++) { const u = i / L, an = a + cu * u * u, nx = px + Math.cos(an), ny = py + Math.sin(an); R.linea(px, py, nx, ny, T[1]);
    if (i % 2 === 0 && u > 0.08) { const lf = (1 - u) * L * 0.26 + 1, s = i % 4 === 0 ? 1 : -1, b = an + s * 1.15;
      R.linea(nx, ny, nx + Math.cos(b) * lf, ny + Math.sin(b) * lf, s * Math.cos(an) > 0 ? T[0] : T[2]); if (lf > 3) R.pset(nx + Math.cos(b) * lf * 0.5 + Math.cos(an), ny + Math.sin(b) * lf * 0.5 + Math.sin(an), T[s > 0 ? 1 : 2]); }
    px = nx; py = ny; }
}

// una mata de helechos con n frondas en abanico desde (x, y), de largo L, que se mece con el aire (m: cuánto)
function c_pqHelecho(R, x, y, n, L, t, m, k, T = [c_pqP.s2, c_pqP.s4, c_pqP.s5]) {
  for (let i = 0; i < n; i++) { const u = n === 1 ? 0.5 : i / (n - 1), a = -2.75 + u * 2.4 + Math.sin(t * 1.1 + k + i) * 0.05 * m, cu = Math.cos(a) > 0 ? 0.9 : -0.9;
    c_pqFronda(R, x, y, a, L * (0.75 + 0.25 * Math.sin(u * 3.14)) * (0.85 + h(i, k, 991) * 0.3), cu, T); }
}

// el agua que corre: los índices de las cortinas de cascada (con la y donde empieza la caída) y de las pozas, de un
// fondo fijo; se pintan en cada fotograma: la cortina en hilos que bajan, la poza con su rizo y sus brillos
function c_pqAguaViva(R, A, t, vel = 26) {
  const Q = c_pqQ, B = R.buf, { cort, cy0, poza } = A;
  for (let i = 0; i < cort.length; i++) { const p = cort[i], x = p % 320, y = (p / 320) | 0, f = y - cy0[i], hx = h(x, 0, 992), osc = h(x >> 1, 1, 993) < 0.22;
    const s = (((f - t * vel * (0.8 + hx * 0.5) + hx * 40) % 9) + 9) % 9; let c = s < 1.6 ? Q.esp : s < 4.5 ? Q.a5 : Q.a4; if (osc) c = s < 1.2 ? Q.a5 : Q.a3; if (f < 1) c = Q.espS; B[p] = c; }
  for (let i = 0; i < poza.length; i++) { const p = poza[i], x = p % 320, y = (p / 320) | 0; if (y & 1) continue;
    const w = Math.sin(x * 0.33 + t * 1.6 + Math.sin(y * 0.9 + t * 0.7) * 1.8); if (w > 0.93) B[p] = Q.a5; else if (w < -0.97) B[p] = c_pqMez(B[p], Q.a0, 0.35); }
}

// la espuma al pie de una cortina (de x0 a x1, en y): bultos blancos que hierven
function c_pqEspuma(R, x0, x1, y, t, k) {
  const Q = c_pqQ; for (let x = x0; x <= x1; x += 2) { const v = Math.sin(t * 7 + x * 1.3 + k) + Math.sin(t * 4.3 + x * 0.7); R.pset(x, y + (v > 0.6 ? -1 : 0), Q.esp); if (v > -0.4) R.pset(x + 1, y + 1, Q.espS); if (v > 1.2) R.pset(x, y - 2, Q.espS); }
}

// el borde de una terraza de travertino: el labio redondeado que vuela sobre la poza de abajo (de x0 a x1 en yl) y la
// cara de toba con sus «tubos de órgano», musgo y gotas petrificadas hasta yb; las cortinas (pares [a, b]) se guardan en A
function c_pqTerraza(R, A, x0, x1, yl, yb, cortinas, k, amp = 1) {
  const P = c_pqP, Q = c_pqQ, TR = [Q.tr0, Q.tr1, Q.tr2, Q.tr3, Q.tr4, Q.tr5];
  for (let x = x0; x <= x1; x++) { if (x < 0 || x > 319) continue; const lb = yl + Math.round(Math.sin(x * 0.07 + k) * amp + Math.sin(x * 0.19 + k * 2) * amp * 0.5) + (h(x >> 2, k, 994) < 0.3 ? 1 : 0), enC0 = cortinas.some(([a, b]) => x >= a - 2 && x <= b + 2);
    for (let y = lb; y <= yb; y++) { if (y > 179) break;
      const enC = enC0 && cortinas.some(([a, b]) => { const w = Math.round(Math.sin(y * 0.45 + a) * 1.2 + h(a, y >> 2, 1000) * 1.5); return x >= a + w && x <= b - w; });
      if (enC && y > lb) { R.pset(x, y, Q.a4); A.cort.push(y * 320 + x); A.cy0.push(lb + 1); continue; }
      let c; if (y === lb) c = Q.tr5; else if (y === lb + 1) c = Q.tr4;
      else { const v = 3.4 - (y - lb) / (yb - lb + 1) * 2 + (h(x, k, 995) - 0.5) * 1.4 + (x % 3 === 0 ? -0.7 : 0) + (h(x >> 1, y >> 2, 996) - 0.5) * 0.6; c = c_pqTono(TR, v, x, y);
        const mz = h(x >> 1, (y - lb) >> 1, 997 + k); if (y - lb < 5 && mz < 0.22) c = mz < 0.08 ? P.musgo : P.musgoL; }
      R.pset(x, y, c); }
    if (!enC0 && h(x, k, 998) < 0.12) for (let y = lb + 2; y < yb; y += 3) R.pset(x, y, Q.a3); }
}

// una poza: el agua turquesa entre ya e yb, de xa(y) a xb(y); más clara en la orilla y bajo el labio; se guarda en A
function c_pqPoza(R, A, ya, yb, xa, xb, k, refl = 0) {
  const Q = c_pqQ, AQ = [Q.a0, Q.a1, Q.a2, Q.a3, Q.a4, Q.a5];
  for (let y = ya; y <= yb; y++) { const x0 = Math.max(0, Math.round(xa(y))), x1 = Math.min(319, Math.round(xb(y)));
    for (let x = x0; x <= x1; x++) { const borde = Math.min(x - x0, x1 - x, 12) / 12, v = 3.6 - borde * 1.5 - (y - ya) / Math.max(1, yb - ya) * (0.6 + refl) + (h(x >> 2, y, 999 + k) - 0.5) * 0.5 + (y === ya ? 1 : 0);
      R.pset(x, y, c_pqTono(AQ, v, x, y)); A.poza.push(y * 320 + x); } }
}

// el sendero de la selva (encuadre 'selva', cámara 'general'): el cielo, las nubes, las mulas, el agua, la niebla
function c_pqSelva(R, t, o) {
  const P = c_pqP, Q = c_pqQ;
  R.copiar(c_pqFijo(R, 'pq-selvaCielo', () => {
    const T = [P.cielo0, P.cielo1, P.cielo2, P.cielo3, P.cielo4];
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, c_pqTono(T, (y / 110) ** 0.9 * 4.2 + (h(x >> 3, y >> 2, 1001) - 0.5) * 0.3, x, y));
    // el resplandor del sol escondido detrás de las copas de la izquierda
    for (let y = 0; y < 90; y++) for (let x = 100; x < 200; x++) { const d = Math.hypot(x - 128, y - 40) / 60; if (d < 1 && c_pqU(x, y) < (1 - d) ** 2 * 0.8) R.pset(x, y, c_pqMez(R.pget(x, y), P.halo, 0.45)); }
  }));
  // las nubes en tres capas a tres velocidades
  for (const [n, vel, yb, w, sem, T] of [[5, 1.0, 78, 16, 0, [P.nube, P.cielo4, P.nubeS]], [4, 2.2, 56, 24, 10, [P.nubeL, P.nube, P.nubeS]], [3, 3.8, 32, 34, 20, [P.nubeL, P.nube, P.nubeSS]]])
    for (let i = 0; i < n; i++) { const x = ((h(i, 1, 1002 + sem) * 400 + t * vel) % 420) - 50, y = yb + (h(i, 2, 1002 + sem) - 0.5) * 10; c_pqNube(R, x, y, w * (0.7 + h(i, 3, 1002 + sem) * 0.6), i + sem + 40, T); }
  // una bandada lejana que cruza el claro del cielo
  for (let k = 0; k < 5; k++) { const u = ((t * 0.035 + 0.3) % 1), x = Math.round(330 - u * 360 + k * 6 + (k % 2) * 3), y = Math.round(64 + k * 2 - (k % 2) * 3 + Math.sin(t * 2 + k) * 1), al = Math.floor(t * 6 + k) % 2; if (!c_pqCalma(x, y)) { R.pset(x - 1, y - al, P.s1); R.pset(x, y, P.s0); R.pset(x + 1, y - al, P.s1); } }
  // el paisaje fijo: la sierra con las ruinas, la selva, las ceibas, el camino de las mulas, el sendero y las terrazas
  const F = c_pqFijo(R, 'pq-selva', () => c_pqSelvaFija(R), true), A = c_pqCACHE.get(R)['pq-selvaAgua'];
  c_pqPegar(R, F);
  c_pqAguaViva(R, A, t, 24);
  for (const [a, b, y, k] of [[228, 246, 110, 0], [208, 222, 128, 1], [236, 262, 128, 2], [190, 214, 146, 3], [226, 252, 146, 4], [264, 296, 146, 5], [178, 206, 161, 6], [216, 300, 161, 7], [306, 319, 161, 8]]) c_pqEspuma(R, a, b, y, t, k);
  // las hojas que bajan flotando por la poza grande
  for (let k = 0; k < 4; k++) { const u = ((t * 0.04 + k / 4) % 1), x = Math.round(318 - u * 140), y = Math.round(166 + k * 3 + Math.sin(t + k) * 1); if (x > 176 - (y - 161) * 0.6 + 2) { R.pset(x, y, k % 2 ? Q.ocre : P.s4); R.pset(x + 1, y, k % 2 ? P.estucoS : P.s3); } }
  // la garza en el labio de la segunda terraza: de vez en cuando hunde el pico
  { const gx = 290, gy = 135, pesca = (t % 7) > 5.6, b = pesca ? 4 : 0;
    R.linea(gx, gy, gx, gy - 4, Q.pico); R.linea(gx + 2, gy, gx + 2, gy - 4, Q.pico); c_pqElipse(R, gx + 1, gy - 7, 3.4, 2.2, (xx, yy) => (yy > gy - 7 ? Q.garzaS : Q.garza));
    R.linea(gx + 3, gy - 8, gx + 4 + (pesca ? 2 : 0), gy - 12 + b, Q.garza); R.linea(gx + 4, gy - 8, gx + 5 + (pesca ? 2 : 0), gy - 12 + b, Q.garza); R.rect(gx + 4 + (pesca ? 2 : 0), gy - 14 + b, gx + 6 + (pesca ? 2 : 0), gy - 13 + b, Q.garza);
    R.linea(gx + 7 + (pesca ? 2 : 0), gy - 13 + b, gx + 10 + (pesca ? 2 : 0), gy - 12 + b, Q.pico); R.pset(gx + 6 + (pesca ? 2 : 0), gy - 14 + b, Q.casco); R.linea(gx - 2, gy - 6, gx - 4, gy - 4, Q.garzaS);
    if (pesca && (t % 7) > 6.2) { R.pset(gx + 12, gy + 1, Q.esp); R.pset(gx + 9, gy + 1, Q.esp); } }
  // la recua: dos mulas cargadas y el arriero por el camino del medio, hacia las ruinas (se pierden entre los helechos)
  if (o.mulas !== false) { const u = ((t * 0.022 + 0.62) % 1), x0 = -40 + u * 220;
    for (const [dx, k, arriero] of [[0, 0, 0], [-26, 3, 0], [-44, 5, 1]]) { const x = x0 + dx, y = Math.round(144 - x * 0.04); if (x < -20 || x > 176) continue;
      if (arriero) { const p = Math.floor(t * 6) % 2; R.pset(x - 1 + p, y, P.t0); R.pset(x + 1 - p, y, P.t0); R.rect(x - 1, y - 4, x + 1, y - 1, P.camisa); R.rect(x - 1, y - 2, x + 1, y - 1, P.mad); R.pset(x, y - 5, P.piel); R.rect(x - 2, y - 6, x + 2, y - 6, P.lonaL); R.pset(x, y - 7, P.lonaL); R.linea(x + 2, y - 3, x + 6, y - 6, P.cuerda); }
      else c_mula(R, x, y, t, { dir: 1, anda: true, escala: 0.62, k }); } }
  // la mata de helechos donde se pierde el camino del medio (va por delante de la recua)
  c_pqHelecho(R, 172, 150, 7, 20, t, 1, 3); c_pqHelecho(R, 156, 152, 5, 14, t, 1, 5, [P.s1, P.s3, P.s4]);
  // las lianas que cuelgan de las copas de la izquierda y se mecen
  for (const [lx, ly, L, k] of [[44, 52, 58, 0], [70, 48, 44, 1], [96, 50, 66, 2], [118, 46, 36, 3], [286, 66, 30, 4]]) {
    let px = lx, py = ly; for (let i = 1; i <= L; i++) { const m = Math.sin(t * 0.8 + k) * (i / L) ** 1.5 * 3.5, x = lx + m + Math.sin(i * 0.15 + k) * 1.5, y = ly + i; R.linea(px, py, x, y, P.s1); if (i % 5 === 0) R.pset(x + (i % 10 ? 1 : -1), y, P.s4); px = x; py = y; } }
  // los haces de luz que entran entre las copas y caen sobre el sendero
  { const B = R.buf; for (const [xa, w, k] of [[92, 12, 0], [128, 8, 1]]) { const fu = 0.2 + 0.07 * Math.sin(t * 0.6 + k * 2);
    for (let y = 60; y < 176; y++) { const x0 = Math.round(xa + (y - 60) * 0.32); for (let x = x0; x < x0 + w; x++) { const a = fu * (1 - Math.abs(x - x0 - w / 2) / (w / 2)) * (1 - (y - 60) / 150); if (a > 0.03 && c_pqU(x, y) < a * 2.2) B[y * 320 + x] = c_pqAclara(B[y * 320 + x], a * 1.2, Q.luzS); } } } }
  // la niebla baja que se arrastra entre los árboles
  { const B = R.buf; for (let y = 98; y < 134; y++) { const fy = 1 - Math.abs(y - 116) / 18; for (let x = 0; x < 320; x++) {
    const d = fy * (0.55 + 0.45 * Math.sin(x * 0.028 + t * 0.22 + Math.sin(y * 0.2) * 0.8)); if (d > 0.18 && c_pqU(x + Math.floor(t * 3), y) < d * 0.5) B[y * 320 + x] = c_pqMez(B[y * 320 + x], P.cielo4, 0.42); } } }
  // el tucán que cruza de una copa a otra de vez en cuando
  { const u = (t % 11) / 4; if (u < 1) { const x = Math.round(lerp(130, 250, u)), y = Math.round(72 - Math.sin(u * 3.14) * 12), al = Math.floor(t * 8) % 2;
    R.rect(x - 3, y, x + 2, y + 2, Q.tucan); R.pset(x - 1, y + 2, Q.tucanA); R.rect(x + 3, y, x + 7, y + 1, Q.tucanP); R.pset(x + 7, y + 1, Q.casco); R.pset(x + 3, y + 1, Q.tucanA); R.linea(x - 4, y + 1, x - 7, y + 2, Q.tucan); R.linea(x - 1, y, x - 3, y + (al ? -4 : 4), Q.tucan); R.linea(x, y, x - 1, y + (al ? -4 : 4), Q.tucan); } }
  // las mariposas azules del sendero y las hojas que caen
  for (let k = 0; k < 3; k++) { const x = Math.round(36 + k * 46 + Math.sin(t * 0.7 + k * 2) * 20), y = Math.round(150 + Math.sin(t * 1.3 + k) * 6 - k * 4), a = Math.floor(t * 9 + k) % 2; R.pset(x, y, P.hueco); R.pset(x - 1, y - a, P.azul); R.pset(x + 1, y - a, P.azul); if (!a) { R.pset(x - 1, y - 1, hex('#6aa0ff')); R.pset(x + 1, y - 1, hex('#6aa0ff')); } }
  for (let k = 0; k < 3; k++) { const u = ((t * 0.09 + k / 3) % 1), x = Math.round(30 + k * 50 + Math.sin(t * 1.7 + k) * 6 + u * 12), y = Math.round(58 + u * 110); R.pset(x, y, k % 2 ? Q.ocre : P.s5); R.pset(x + (Math.sin(t * 3 + k) > 0 ? 1 : -1), y, k % 2 ? P.estucoS : P.s4); }
  return { suelo: 168, libre: [20, 160], horizonte: 82, ruinas: [184, 70], caminoMulas: { x: [0, 160], y: (x) => Math.round(144 - x * 0.04) }, sendero: [0, 156, 176, 180], terrazas: [[204, 118], [186, 136], [170, 153]], poza: [160, 161, 319, 179], garza: [290, 135] };
}

// lo fijo del sendero: la sierra con las ruinas, la selva, las ceibas, el camino de las mulas, el sendero, las terrazas
function c_pqSelvaFija(R) {
  const P = c_pqP, Q = c_pqQ, { pset, rect, linea, disco } = R, L = [P.lej2, P.lej1, P.lej0], M = [P.med2, P.med1, P.med0];
  const A = { cort: [], cy0: [], poza: [] }; c_pqCACHE.get(R)['pq-selvaAgua'] = A;
  // la sierra lejana con bruma y, en su loma, las ruinas pálidas adonde lleva el camino
  const lomo = (x) => Math.round(84 + 7 * Math.sin(x * 0.017 + 0.6) + 3 * Math.sin(x * 0.07) - Math.max(0, 8 - Math.abs(x - 186) * 0.18));
  for (let x = 0; x < 320; x++) for (let y = lomo(x); y < 126; y++) pset(x, y, c_pqTono(L, 2.4 - (y - lomo(x)) * 0.05 + (h(x >> 1, y >> 1, 1003) - 0.5) * 0.6, x, y));
  { const bx = 186, by = lomo(186) + 1, Cn = [c_pqMez(P.c3, P.lej0, 0.55), c_pqMez(P.c5, P.lej0, 0.5), c_pqMez(P.c6, P.lej0, 0.45)];
    for (let i = 0; i < 5; i++) { const yb = by - i * 3, hw = 15 - i * 2.4; rect(Math.round(bx - hw), yb - 2, Math.round(bx + hw), yb, Cn[1]); rect(Math.round(bx - hw), yb - 2, Math.round(bx + hw), yb - 2, Cn[2]); rect(Math.round(bx + hw - 2), yb - 1, Math.round(bx + hw), yb, Cn[0]); }
    rect(bx - 2, by - 14, bx + 2, by - 1, Cn[2]); rect(bx - 5, by - 19, bx + 5, by - 15, Cn[1]); rect(bx - 5, by - 19, bx + 5, by - 19, Cn[2]); for (const dx of [-3, 0, 3]) pset(bx + dx, by - 17, Cn[0]); rect(bx - 2, by - 22, bx + 2, by - 20, Cn[1]); pset(bx - 1, by - 21, Cn[0]); pset(bx + 1, by - 21, Cn[0]); }
  // la segunda sierra, de selva, y las copas en dos hileras
  for (let x = 0; x < 320; x++) { const top = Math.round(100 + 5 * Math.sin(x * 0.029 + 2) + 3 * Math.sin(x * 0.11) - Math.abs(Math.sin(x * 0.23)) * 3); for (let y = top; y < 134; y++) pset(x, y, c_pqTono(M, 2.5 - (y - top) * 0.08 + (h(x >> 1, y, 1004) - 0.5) * 0.8 + (Math.sin(x * 0.23) > 0.6 ? 0.5 : 0), x, y)); }
  for (let i = 0; i < 60; i++) { const x = i * 5.4 + (h(i, 1, 1005) - 0.5) * 4, y = 116 + (h(i, 2, 1005) - 0.5) * 8, r = 6 + h(i, 3, 1005) * 5; c_pqCopa(R, x, y, r, [P.s1, P.s2, P.s3], i + 300); }
  for (let i = 0; i < 44; i++) { const x = i * 7.4 + (h(i, 1, 1006) - 0.5) * 5, y = 130 + (h(i, 2, 1006) - 0.5) * 6, r = 7 + h(i, 3, 1006) * 5; c_pqCopa(R, x, y, r, [P.s1, P.s3, P.s4], i + 370); }
  // el arroyo que baja de la selva hasta la primera terraza
  for (let y = 98; y < 111; y++) { const xc = 237 + Math.sin(y * 0.4) * 2, w = 3 + (y - 98) * 0.5; for (let x = Math.round(xc - w); x <= Math.round(xc + w); x++) { pset(x, y, Q.a4); if (y > 101) { A.cort.push(y * 320 + x); A.cy0.push(98); } } }
  // la ceiba grande de la izquierda: el tronco claro con sus raíces de tabla, y la bóveda de copas con epífitas
  for (let y = 24; y < 172; y++) { const w2 = 7 + (y > 140 ? Math.round((y - 140) * 0.7) : 0), cx = 12; for (let x = Math.max(0, cx - w2); x <= cx + w2; x++) pset(x, y, x > cx + w2 - 3 ? P.ceibaS : x < cx - w2 + 3 ? P.ceibaL : h(x, y >> 2, 1007) < 0.12 ? P.ceibaS : h(x >> 1, y >> 3, 1008) < 0.2 ? P.musgoL : P.ceiba); }
  for (const [a, b] of [[16, 144], [20, 150], [14, 154]]) { linea(a, b, a + 22, 172, P.ceibaS); linea(a + 1, b, a + 23, 172, P.ceiba); linea(a + 2, b + 1, a + 24, 172, P.ceibaL); }
  for (let p = 0; p < 3; p++) for (let i = 0; i < 18; i++) { const x = -6 + i * 8 + (h(i, p, 1009) - 0.5) * 6 - p * 4, y = 24 + p * 8 + ((x - 46) / 60) ** 2 * 18 + (h(i, p, 1010) - 0.5) * 9, r = 6 + h(i, p, 1011) * 6;
    const T = p === 0 ? [P.s0, P.s1, P.s2] : p === 1 ? [P.s1, P.s2, P.s4] : [P.s2, P.s4, P.s5]; c_pqCopa(R, x, Math.max(y, 22 + r), r, T, i + p * 40 + 400); }
  for (let i = 0; i < 16; i++) { const x = 8 + i * 8 + (h(i, 1, 1026) - 0.5) * 6, y = 52 + h(i, 2, 1026) * 12 - (i > 11 ? (i - 11) * 2 : 0), r = 3 + h(i, 3, 1026) * 4; c_pqCopa(R, x, y, r, [P.s0, P.s2, P.s3], i + 480); }
  for (let i = 0; i < 12; i++) { const x = Math.round(h(i, 1, 1012) * 130), y = Math.round(46 + h(i, 2, 1012) * 16); pset(x, y, P.rojo); pset(x + 1, y, P.s5); pset(x - 1, y + 1, P.s3); pset(x + 1, y + 1, P.s3); }
  // la ceiba de la derecha, detrás de las terrazas (su copa, bajo la zona de Atom)
  for (let y = 58; y < 134; y++) for (let x = 300; x <= 310; x++) pset(x, y, x > 307 ? P.ceibaS : x < 302 ? P.ceibaL : h(x, y >> 2, 1013) < 0.14 ? P.ceibaS : P.ceiba);
  for (let p = 0; p < 2; p++) for (let i = 0; i < 9; i++) { const x = 262 + i * 8 + (h(i, p, 1014) - 0.5) * 5, y = 62 + p * 5 + (h(i, p, 1015) - 0.5) * 5, r = 6 + h(i, p, 1016) * 3; c_pqCopa(R, x, y, r, p ? [P.s1, P.s3, P.s4] : [P.s0, P.s2, P.s3], i + 450 + p * 20); }
  // el camino de las mulas por el medio, de tierra con piedras, y la maleza entre los dos caminos
  for (let x = 0; x < 168; x++) { const yc = 144 - x * 0.04; for (let y = Math.round(yc - 5); y <= Math.round(yc + 2); y++) pset(x, y, c_pqTono([P.t0, P.t1, P.t2, P.t3], y < yc - 3 ? 1.2 : 2.3 + (h(x >> 1, y, 1017) - 0.5) * 1.2, x, y)); }
  for (let y = 146; y < 160; y++) for (let x = 0; x < 180; x++) { const v = 2 + (h(x, y >> 1, 1018) - 0.5) * 1.6 + (Math.sin(x * 0.6 + h(x >> 3, 1, 1019) * 6) > 0.5 ? 1 : 0) - (y - 146) * 0.03; pset(x, y, c_pqTono([P.h0, P.h1, P.h2, P.h3], v, x, y)); }
  for (let k = 0; k < 10; k++) c_pqHelecho(R, 30 + k * 15 + h(k, 1, 1020) * 8, 158 + h(k, 2, 1020) * 2, 5, 9 + h(k, 3, 1020) * 5, 0, 0, 500 + k, k % 2 ? [P.s1, P.s3, P.s4] : [P.s2, P.s4, P.s5]);
  // el sendero de delante: tierra con roderas, raíces que lo cruzan, piedras, un charco con el cielo y huellas de casco
  const orilla = (y) => 176 - (y - 161) * 0.6;
  for (let y = 158; y < 180; y++) for (let x = 0; x < 320; x++) { if (x > orilla(Math.max(161, y)) + 2) continue;
    const ro = Math.abs(((x * 0.9 + y * 0.4) % 26) - 13) < 1.2 && y > 162, v = 2.5 + (h(x >> 1, y, 1021) - 0.5) * 1.3 + (y - 158) * 0.03 - (ro ? 0.8 : 0) + (h(x >> 3, y >> 2, 1022) - 0.5) * 0.6;
    pset(x, y, c_pqTono([P.t0, P.t1, P.t2, P.t3, P.t4], v, x, y)); }
  for (const [a, b, c, d] of [[0, 166, 70, 174], [26, 172, 110, 178], [120, 160, 150, 166]]) { linea(a, b, c, d, P.madS); linea(a, b - 1, c, d - 1, P.mad); }
  for (let y = 170; y < 175; y++) for (let x = 88 - (y - 170) * 2; x < 110 + (y - 170); x++) if (Math.abs(y - 172) * 6 + Math.abs(x - 98) * 0.6 < 14) pset(x, y, y === 170 ? Q.barro : c_pqTono([P.cielo1, P.cielo3, P.cielo4], 1.4 + (h(x, y, 1023) - 0.5), x, y));
  for (let k = 0; k < 18; k++) { const x = Math.round(h(k, 1, 1024) * 150), y = 161 + Math.round(h(k, 2, 1024) * 17); if (k % 3) { rect(x, y, x + 2, y + 1, P.c3); pset(x, y, P.c5); pset(x + 2, y + 1, P.c1); } else { pset(x, y, Q.barro); pset(x + 2, y, Q.barro); pset(x + 1, y + 1, Q.barro); } }
  for (let k = 0; k < 26; k++) { const x = Math.round(h(k, 1, 1025) * 160), y = 159 + Math.round(h(k, 2, 1025) * 20); pset(x, y, k % 3 ? Q.ocre : P.estucoS); if (k % 2) pset(x + 1, y, P.s3); }
  // las terrazas de travertino que bajan en escalones de agua turquesa, de atrás adelante
  c_pqPoza(R, A, 110, 117, (y) => 206 + (117 - y) * 1.5, (y) => 268 - (117 - y) * 1.5, 1);
  c_pqTerraza(R, A, 200, 274, 118, 127, [[208, 222], [236, 262]], 1);
  c_pqPoza(R, A, 128, 135, (y) => 186 + (135 - y) * 1.4, (y) => 302 - (135 - y) * 0.6, 2);
  c_pqTerraza(R, A, 182, 306, 136, 145, [[190, 214], [226, 252], [264, 296]], 2);
  c_pqPoza(R, A, 146, 152, (y) => 172 + (152 - y) * 1.2, () => 319, 3);
  c_pqTerraza(R, A, 170, 319, 153, 160, [[178, 206], [216, 300], [306, 319]], 3);
  c_pqPoza(R, A, 161, 179, (y) => orilla(y) + 3, () => 319, 4, 0.8);
  // las piedras de la orilla de la poza grande, con musgo, y unos juncos
  for (let y = 161; y < 180; y += 3) { const x = Math.round(orilla(y)) + 1; disco(x, y + 1, 2.6, P.c2); disco(x - 0.5, y + 0.4, 1.8, P.c4); pset(x - 1, y - 1, P.c6); if (y % 2) pset(x + 1, y - 1, P.musgoL); }
  for (const jx of [182, 186, 190]) { linea(jx, 160, jx - 1, 150 - (jx % 4) * 2, P.h2); pset(jx - 1, 149 - (jx % 4) * 2, P.t1); }
}

// el arroyo de cerca (encuadre 'selva', cámara 'cerca'): las pozas y la cascada, la mula que bebe
function c_pqSelvaCerca(R, t, o) {
  const P = c_pqP, Q = c_pqQ;
  R.copiar(c_pqFijo(R, 'pq-selvaCerca', () => c_pqSelvaCercaFija(R)));
  const A = c_pqCACHE.get(R)['pq-selvaCercaAgua'];
  c_pqAguaViva(R, A, t, 30);
  for (const [a, b, y, k] of [[118, 140, 96, 0], [148, 196, 96, 1], [206, 232, 96, 2], [242, 300, 96, 3], [306, 319, 96, 4], [106, 150, 129, 5], [160, 230, 129, 6], [240, 319, 129, 7]]) { c_pqEspuma(R, a, b, y, t, k); c_pqEspuma(R, a + 1, b - 1, y + 2, t + 0.5, k + 9); }
  // la rociada que sube al pie de las cascadas
  for (let k = 0; k < 26; k++) { const u = ((t * 0.5 + h(k, 1, 1030)) % 1), x = Math.round(110 + h(k, 2, 1030) * 210 + Math.sin(t + k) * 2), y = Math.round((k % 2 ? 128 : 95) - u * 12); if (!c_pqCalma(x, y)) R.pset(x, y, u < 0.5 ? Q.esp : Q.a5); }
  // las hojas que la corriente se lleva por la poza
  for (let k = 0; k < 5; k++) { const u = ((t * 0.05 + k / 5) % 1), x = Math.round(300 - u * 150 + Math.sin(t * 0.8 + k) * 3), y = Math.round(140 + k * 7 + Math.sin(t * 1.2 + k) * 1.5); if (x > 92 + (y - 128) * 0.9 + 3) { R.pset(x, y, k % 2 ? Q.ocre : P.s4); R.pset(x + 1, y, k % 2 ? P.estucoS : P.s3); R.pset(x, y + 1, c_pqMez(Q.a2, Q.a0, 0.4)); } }
  // un pez que salta de vez en cuando, con sus anillos
  { const u = (t % 9) / 9; if (u > 0.7) { const f = (u - 0.7) / 0.3, cx = 236, cy = 160; for (let r = 1; r < 1 + f * 8; r += 3) for (let a = 0; a < 6.28; a += 0.5) R.pset(cx + Math.cos(a) * r * 1.6, cy + Math.sin(a) * r * 0.5, Q.a5); if (f < 0.3) { R.rect(cx - 1, cy - 4 + f * 8, cx + 2, cy - 3 + f * 8, P.c5); R.pset(cx - 2, cy - 5 + f * 8, P.c3); } } }
  // la mula que bebe en la orilla, con sus ondas en el agua
  let hoc = null;
  if (o.mula !== false) { hoc = c_mula(R, o.mulaX ?? 104, 168, t, { dir: 1, bebe: true, k: 2 }).hocico;
    if (o.mulaX == null) { const ff = (t * 0.7) % 1; for (const r of [ff * 7, ((ff + 0.5) % 1) * 7]) for (let a = -1.4; a < 1.6; a += 0.35) R.pset(hoc[0] + 1 + Math.cos(a) * r * 1.5, hoc[1] + 1 + Math.sin(a) * r * 0.45, Q.a5); } }
  // la libélula que se para en el aire y cambia de sitio
  { const tr = Math.floor(t / 2.2), u = (t % 2.2) / 2.2, a = [150 + h(tr, 1, 1031) * 120, 116 + h(tr, 2, 1031) * 30], b = [150 + h(tr + 1, 1, 1031) * 120, 116 + h(tr + 1, 2, 1031) * 30], f = u < 0.75 ? 0 : (u - 0.75) / 0.25, x = Math.round(lerp(a[0], b[0], f)), y = Math.round(lerp(a[1], b[1], f) + Math.sin(t * 9) * 0.6);
    R.linea(x - 3, y, x + 2, y, Q.mayaAzS); R.pset(x + 2, y, Q.mayaAz); const al = Math.floor(t * 20) % 2; R.linea(x - 1, y - 1 - al, x - 1, y - 3, Q.a5); R.linea(x + 1, y - 1 - al, x + 1, y - 3, Q.a5); }
  // las lianas que bajan delante de la cascada y se mecen con el aire de la caída
  for (const [lx, ly, L, k] of [[52, 0, 92, 0], [74, 0, 64, 1], [270, 0, 40, 2]]) { let px = lx, py = ly; for (let i = 1; i <= L; i++) { const m = Math.sin(t * 1.1 + k) * (i / L) ** 1.5 * 3, x = lx + m + Math.sin(i * 0.12 + k) * 2, y = ly + i; R.linea(px, py, x, y, P.s1); if (i % 6 === 0) { R.pset(x + 1, y, P.s4); R.pset(x + 2, y + 1, P.s5); } px = x; py = y; } }
  // los destellos del sol en las copas, y una mariposa azul
  for (let k = 0; k < 14; k++) { const x = Math.round(h(k, 1, 1032) * 260), y = Math.round(6 + h(k, 2, 1032) * 40); if (!c_pqCalma(x, y) && Math.sin(t * 2.2 + k * 1.7) > 0.75) R.pset(x, y, P.s6); }
  { const x = Math.round(60 + Math.sin(t * 0.6) * 26), y = Math.round(132 + Math.sin(t * 1.4) * 8), a = Math.floor(t * 9) % 2; R.pset(x, y, P.hueco); R.pset(x - 1, y - a, P.azul); R.pset(x + 1, y - a, P.azul); if (!a) { R.pset(x - 1, y - 1, hex('#6aa0ff')); R.pset(x + 1, y - 1, hex('#6aa0ff')); } }
  return { suelo: 170, libre: [16, 84], orilla: (y) => Math.round(90 + (y - 128) * 0.9), mula: o.mula === false ? null : [o.mulaX ?? 104, 168], hocico: hoc, poza: [130, 128, 319, 179], cascadas: [[116, 60, 319, 96], [104, 108, 319, 128]] };
}

// lo fijo del arroyo de cerca: la pared de selva, la ceiba, las dos cascadas de travertino, las pozas y la orilla
function c_pqSelvaCercaFija(R) {
  const P = c_pqP, Q = c_pqQ, { pset, rect, linea, disco } = R;
  const A = { cort: [], cy0: [], poza: [] }; c_pqCACHE.get(R)['pq-selvaCercaAgua'] = A;
  // la pared de selva: el fondo oscuro tramado, las copas en tres capas y unos huecos de cielo (fuera del año y de Atom)
  for (let y = 0; y < 130; y++) for (let x = 0; x < 320; x++) pset(x, y, c_pqTono([P.s0, P.s1, P.s2, P.s3], 1.2 + (h(x >> 2, y >> 2, 1033) - 0.5) * 1.2 + y / 130 * 0.8, x, y));
  for (let p = 0; p < 3; p++) for (let i = 0; i < 28; i++) { const x = i * 12 + (h(i, p, 1034) - 0.5) * 12, y = 8 + p * 15 + (h(i, p, 1035) - 0.5) * 16, r = 5 + h(i, p, 1036) * 9;
    const T = p === 0 ? [P.s0, P.s1, P.s2] : p === 1 ? [P.s1, P.s2, P.s4] : [P.s2, P.s4, P.s5];
    if (c_pqCalma(x, y) || (x > 262 && y < 50)) { c_pqCopa(R, x, y, r, [P.s1, P.s1, P.s2], i + 600); continue; } c_pqCopa(R, x, y, r, T, i + p * 30 + 600); }
  for (let i = 0; i < 12; i++) { const x = Math.round(80 + h(i, 1, 1037) * 180), y = Math.round(30 + h(i, 2, 1037) * 14); if (c_pqCalma(x, y)) continue; pset(x, y, P.rojo); pset(x + 1, y, P.s5); pset(x, y + 1, P.s3); }
  // las hojas al sol entre las copas: grumos de luz, lejos del año y de Atom
  for (let i = 0; i < 30; i++) { const x = Math.round(150 + h(i, 1, 1047) * 110), y = Math.round(6 + h(i, 2, 1047) * 30); if (c_pqCalma(x, y)) continue; pset(x, y, P.s6); pset(x + 1, y, P.s5); pset(x, y + 1, P.s5); }
  // la poza de arriba (el agua que llega al borde), su labio y la gran cortina de la cascada con sus columnas de toba
  c_pqPoza(R, A, 50, 57, (y) => 112 + (57 - y) * 1.2, () => 319, 5);
  c_pqTerraza(R, A, 110, 319, 58, 95, [[118, 140], [148, 196], [206, 232], [242, 300], [306, 319]], 5, 3);
  c_pqPoza(R, A, 96, 106, (y) => 100 + (106 - y) * 0.8, () => 319, 6);
  c_pqTerraza(R, A, 98, 319, 107, 128, [[106, 150], [160, 230], [240, 319]], 6, 2);
  // la poza grande, y la orilla de la izquierda: la loma de raíces y piedras, el suelo de barro con huellas
  const orilla = (y) => 90 + (y - 128) * 0.9;
  c_pqPoza(R, A, 129, 179, (y) => orilla(y) + 2, () => 319, 7, 0.6);
  for (let y = 112; y < 180; y++) for (let x = 0; x < 320; x++) { const xe = y < 129 ? 100 + (y - 112) * -0.6 : orilla(y); if (x > xe + 1) continue;
    let c; if (y < 150) { const v = 2.4 + (h(x >> 2, y >> 1, 1038) - 0.5) * 1.6 - (y - 112) * 0.01 + (h(x, y, 1039) < 0.1 ? -1 : 0); c = c_pqTono([P.s1, P.s2, P.musgo, P.musgoL], v, x, y); if (h(x >> 2, y >> 2, 1040) < 0.25) c = c_pqTono([P.c1, P.c2, P.c3, P.c4], 2 + (h(x, y, 1041) - 0.5) - (x % 4 === 0 ? 0.6 : 0), x, y); }
    else { const v = 2.6 + (h(x >> 1, y, 1042) - 0.5) * 1.2 + (y - 150) * 0.03 - (x > xe - 4 ? 1.2 : 0); c = c_pqTono([P.t0, Q.barro, Q.barroL, P.t2, P.t3], v, x, y); const gr = h(x >> 2, y >> 1, 1048); if (gr < 0.3 && x < xe - 6) c = c_pqTono([P.h1, P.h2, P.h3], 1.4 + (h(x, y, 1049) - 0.5) * 1.6, x, y); }
    pset(x, y, c); }
  for (let y = 129; y < 180; y += 2) { const x = Math.round(orilla(y)); disco(x + 1, y, 2.2, P.c2); disco(x + 0.5, y - 0.5, 1.4, P.c4); if (y % 4 === 1) pset(x, y - 2, P.musgoL); }
  for (let k = 0; k < 20; k++) { const x = Math.round(10 + h(k, 1, 1043) * 100), y = 152 + Math.round(h(k, 2, 1043) * 26); if (x > orilla(y) - 6) continue; if (k % 3) { rect(x, y, x + 2, y + 1, P.c3); pset(x, y, P.c5); pset(x + 2, y + 1, P.c1); } else { pset(x, y, P.t0); pset(x + 2, y, P.t0); pset(x + 1, y + 1, P.t0); } }
  for (let k = 0; k < 7; k++) c_pqHelecho(R, 30 + k * 12 + h(k, 1, 1044) * 6, 150 + h(k, 2, 1044) * 2, 6, 12 + h(k, 3, 1044) * 6, 0, 0, 700 + k, k % 2 ? [P.s1, P.s3, P.s4] : [P.s2, P.s4, P.s5]);
  // la ceiba de la izquierda: el tronco claro con musgo y sus raíces de tabla que bajan a la loma
  for (let y = 0; y < 160; y++) { const w2 = 12 + (y > 120 ? Math.round((y - 120) * 0.5) : 0), cx = 14; for (let x = 0; x <= cx + w2; x++) pset(x, y, x > cx + w2 - 4 ? P.ceibaS : x > cx + w2 - 6 ? P.ceiba : x < 6 ? P.ceibaL : h(x, y >> 2, 1045) < 0.12 ? P.ceibaS : h(x >> 1, y >> 3, 1046) < 0.25 ? P.musgoL : P.ceiba); }
  for (const [a, b] of [[30, 128], [34, 138]]) { linea(a, b, a + 26, 158, P.ceibaS); linea(a + 1, b, a + 27, 158, P.ceiba); linea(a + 2, b + 1, a + 28, 158, P.ceibaL); }
  for (let k = 0; k < 6; k++) { const y = 20 + k * 22; linea(26, y, 30, y + 3, P.s3); pset(31, y + 3, P.s4); pset(27, y + 5, P.rojo); }
}

// el Palacio de día (encuadre 'palacio', cámara 'general')
function c_pqPalacio(R, t, o) {
  const P = c_pqP, Q = c_pqQ;
  R.copiar(c_pqFijo(R, 'pq-palacioCielo', () => {
    const T = [P.cielo0, P.cielo1, P.cielo2, P.cielo3, P.cielo4];
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, c_pqTono(T, (y / 104) ** 0.9 * 4.2 + (h(x >> 3, y >> 2, 1050) - 0.5) * 0.3, x, y));
    const [sx, sy, sr] = [250, 62, 7];
    for (let y = sy - 22; y <= sy + 22; y++) for (let x = sx - 22; x <= sx + 22; x++) { const d = Math.hypot(x - sx, y - sy); if (d > sr && d < 22 && !c_pqCalma(x, y) && c_pqU(x, y) < ((22 - d) / 15) ** 2) R.pset(x, y, c_pqMez(R.pget(x, y), P.halo, 0.5)); }
    R.disco(sx, sy, sr + 1, P.halo); R.disco(sx, sy, sr, P.sol); R.disco(sx - 2, sy - 2, sr * 0.5, hex('#ffffff'));
  }));
  for (const [n, vel, yb, w, sem, T] of [[6, 1.1, 84, 16, 0, [P.nube, P.cielo4, P.nubeS]], [5, 2.3, 58, 26, 10, [P.nubeL, P.nube, P.nubeS]], [3, 4.0, 30, 38, 20, [P.nubeL, P.nube, P.nubeSS]]])
    for (let i = 0; i < n; i++) { const x = ((h(i, 1, 1051 + sem) * 400 + t * vel) % 420) - 50, y = yb + (h(i, 2, 1051 + sem) - 0.5) * 12; c_pqNube(R, x, y, w * (0.7 + h(i, 3, 1051 + sem) * 0.6), i + sem + 80, T); }
  // los zopilotes que planean en círculos sobre la torre
  for (let k = 0; k < 2; k++) { const a = t * 0.35 + k * 3.1, x = Math.round(226 + Math.cos(a) * 24), y = Math.round(26 + Math.sin(a) * 7 + k * 5), ala = Math.sin(t * 1.5 + k) > 0.6 ? 1 : 0;
    R.linea(x - 5, y - 1 - ala, x - 1, y, P.mono); R.linea(x + 1, y, x + 5, y - 1 - ala, P.mono); R.pset(x, y, P.mono); R.pset(x - 6, y - 1 - ala, P.monoL); R.pset(x + 6, y - 1 - ala, P.monoL); R.pset(x + (Math.cos(a) > 0 ? 1 : -1), y - 1, P.estucoS); }
  // el Palacio: la selva de atrás, la torre de cuatro pisos, la galería del patio, la galería de delante y el basamento
  c_pqPegar(R, c_pqFijo(R, 'pq-palacio', () => c_pqPalacioFija(R), true));
  // las sombras de las nubes que cruzan el Palacio
  { const B = R.buf; for (let k = 0; k < 2; k++) { const cx = ((t * 6 + k * 190) % 460) - 70, cy = 116 + k * 30, rx = 44, ry = 12;
    for (let y = Math.max(0, cy - ry); y < Math.min(180, cy + ry); y++) for (let x = Math.max(0, Math.round(cx - rx)); x < Math.min(320, Math.round(cx + rx)); x++) { const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2; if (d < 1 && c_pqU(x, y) < (1 - d) * 1.6) B[y * 320 + x] = c_pqMez(B[y * 320 + x], P.c0, 0.18); } } }
  // las golondrinas que entran y salen de las galerías
  for (let k = 0; k < 4; k++) { const a = t * (0.9 + k * 0.15) + k * 1.7, x = Math.round(80 + k * 50 + Math.sin(a) * 34), y = Math.round(100 + Math.sin(a * 2 + k) * 10 - k * 3), al = Math.floor(t * 10 + k) % 2, d = Math.cos(a) > 0 ? 1 : -1;
    R.pset(x, y, Q.golon); R.pset(x + d, y, Q.golon); R.pset(x - d, y + 1, Q.golon); R.pset(x - 2 * d, y + 2, Q.golon); R.pset(x, y - 1 - al, Q.golon); R.pset(x - d, y - 2 - al, Q.golon); R.pset(x, y + 1, Q.golonP); }
  // los peones que limpian la maleza en la plataforma (machete arriba y abajo) y el que sube con el cesto
  for (const [x, y, k] of [[64, 129, 0], [254, 129, 1]]) { const golpe = Math.sin(t * 5 + k * 2) > 0; c_pqPeon(R, x, y, 0, k ? -1 : 1, k); const d = k ? -1 : 1; R.linea(x + d * 2, y - 3, x + d * (golpe ? 5 : 3), y - (golpe ? 1 : 7), P.metalL); if (golpe && Math.sin(t * 5 + k * 2) > 0.8) { R.pset(x + d * 6, y - 2, P.h4); R.pset(x + d * 7, y - 4, P.h3); } }
  { const u = ((t * 0.07) % 1), sube = u < 0.5, f = sube ? u * 2 : 2 - u * 2, y = 155 - f * 26; c_pqPeon(R, 162 + Math.round(f * 2), y, t, sube ? 1 : -1, 7); }
  // la hierba que se mece delante del basamento, y las mariposas
  for (let k = 0; k < 46; k++) { const x = Math.round(h(k, 1, 1052) * 320), y = 160 + Math.round(h(k, 2, 1052) * 19); if (x > 128 && x < 192 && y < 168) continue; const m = Math.round(Math.sin(t * 2 + x * 0.05) * 1.3); R.linea(x, y, x + m, y - 4, P.h3); R.linea(x + 1, y, x + 1 + m, y - 3, P.h4); if (k % 7 === 0) R.pset(x + m, y - 5, P.amarillo); }
  for (let k = 0; k < 3; k++) { const x = Math.round(40 + k * 100 + Math.sin(t * 0.7 + k * 2) * 20), y = Math.round(162 + Math.sin(t * 1.3 + k) * 5), a = Math.floor(t * 9 + k) % 2; R.pset(x, y, P.hueco); R.pset(x - 1, y - a, k === 1 ? P.amarillo : P.azul); R.pset(x + 1, y - a, k === 1 ? P.amarillo : P.azul); }
  return { suelo: 168, libre: [16, 304], horizonte: 100, sol: [250, 62], torre: [196, 226, 30, 92], escalinata: [134, 186, 128, 156], plataforma: 129, galeria: [34, 286, 92, 128], patio: [60, 286, 70, 92] };
}

// la piedra del Palacio: caliza gris con sillares (filas de 3 px, bloques de 7), ruido, manchas de musgo y de estuco
function c_pqSillar(x, y, v, k, P = c_pqP) {
  const fila = Math.floor(y / 3), junta = y % 3 === 0 || (x + fila * 4) % 7 === 0;
  let w = v + (h((x + fila * 4) / 7 | 0, fila, 1053 + k) - 0.5) * 0.9 + (h(x, y, 1054) - 0.5) * 0.5 - (junta ? 1 : 0);
  let c = c_pqTono([P.c0, P.c1, P.c2, P.c3, P.c4, P.c5, P.c6], w, x, y); const mz = h(x >> 2, y >> 1, 1055 + k); if (mz < 0.08) c = c_pqMez(c, P.musgo, 0.55); return c;
}

// una fachada de galería maya: el tejado en talud (de yr a yf) con su friso y restos de estuco, la cornisa, y los
// pilares con sus relieves entre vanos oscuros (de yf a yb); pil = ancho del pilar, van = ancho del vano
function c_pqGaleria(R, x0, x1, yr, yf, yb, pil, van, k, sombra = 0) {
  const P = c_pqP, Q = c_pqQ, { pset, rect } = R, tal = Math.round((yf - yr) * 0.45);
  for (let y = yr; y < yf; y++) { const e = Math.round((yf - y) * 0.45); for (let x = x0 + e; x <= x1 - e; x++) {
    let c = c_pqSillar(x, y, 4.2 - (yf - y) / (yf - yr) * 0.6 - (x - x0) / (x1 - x0) * 0.6 - sombra + (y === yr ? 1.3 : 0), k);
    if (h(x >> 3, y >> 2, 1056 + k) < 0.2 && h(x, y, 1057) < 0.55 && y > yr + 1) c = h(x, y, 1058) < 0.5 ? P.estuco : P.estucoS; pset(x, y, c); } }
  for (let x = x0 + tal; x <= x1 - tal; x += 10) { rect(x + 2, yr + 2, x + 5, yr + 4, P.c2); pset(x + 3, yr + 3, P.estucoS); pset(x + 4, yr + 3, P.c1); }
  rect(x0 - 1, yf, x1 + 1, yf, P.c6); rect(x0 - 1, yf + 1, x1 + 1, yf + 1, P.c2);
  for (let x = x0; x <= x1; x++) { const m = (x - x0) % (pil + van), esPil = m < pil;
    for (let y = yf + 2; y <= yb; y++) {
      if (esPil) { let c = c_pqSillar(x, y, 4.4 - (m === 0 ? -1 : m === pil - 1 ? 1.4 : 0) - sombra, k + 3);
        // el relieve de estuco en el centro del pilar: una figura de pie con su penacho, sobre fondo rojo, y su marco
        const rx = m - 1, ry = y - yf - 4, ph = yb - yf - 8; if (pil >= 7 && rx >= 0 && rx < pil - 2 && ry >= 0 && ry < ph) { const cx = (pil - 2) / 2, u = ry / ph;
          c = c_pqMez(P.estucoS, P.c3, 0.35 + h(x, y, 1058) * 0.3); if (rx === 0 || rx === pil - 3 || ry === 0) c = P.c5;
          const fig = (u < 0.25 && Math.abs(rx - cx + 0.5) < 1.3 + (u < 0.12 ? 1 : 0)) || (u >= 0.25 && u < 0.8 && Math.abs(rx - cx + 0.5) < 1.6) || (u >= 0.8 && (rx === Math.floor(cx) - 1 || rx === Math.ceil(cx)));
          if (fig && rx > 0 && rx < pil - 3 && ry > 0) c = h(x, y, 1059) < 0.75 ? P.c6 : P.c4; if (u < 0.12 && rx === pil - 4 && ry > 0) c = Q.mayaAz; }
        pset(x, y, c); }
      else { const prof = y - yf - 2; pset(x, y, prof < 2 ? P.huecoL : c_pqTono([P.hueco, P.huecoL, P.i3], 0.6 + (m - pil) / van * 0.8 + (prof > (yb - yf) * 0.55 ? 0.6 : 0), x, y)); } } }
  rect(x0 - 2, yb + 1, x1 + 2, yb + 1, P.c5); rect(x0 - 2, yb + 2, x1 + 2, yb + 2, P.c2);
}

function c_pqPalacioFija(R) {
  const P = c_pqP, Q = c_pqQ, { pset, rect, linea, poligono } = R, M = [P.med2, P.med1, P.med0];
  // la sierra de selva detrás y las copas a los lados
  for (let x = 0; x < 320; x++) { const top = Math.round(96 + 5 * Math.sin(x * 0.025 + 1) + 3 * Math.sin(x * 0.09) - Math.abs(Math.sin(x * 0.3)) * 2); for (let y = top; y < 140; y++) pset(x, y, c_pqTono(M, 2.5 - (y - top) * 0.06 + (h(x >> 1, y, 1060) - 0.5) * 0.8, x, y)); }
  for (let i = 0; i < 60; i++) { const x = i * 5.5 + (h(i, 1, 1061) - 0.5) * 4, y = 108 + (h(i, 2, 1061) - 0.5) * 8, r = 6 + h(i, 3, 1061) * 5; c_pqCopa(R, x, y, r, [P.s1, P.s2, P.s3], i + 800); }
  // la torre de cuatro pisos: cada piso más estrecho, con su tejado en talud, cornisa y vanos; arriba, el remate
  { const cx = 211; for (let p = 0; p < 4; p++) { const yb = 96 - p * 15, yt = yb - 14, hw = 16 - p * 2;
      for (let y = yt; y <= yb; y++) for (let x = cx - hw; x <= cx + hw; x++) { const enTej = y < yt + 5, e = enTej ? Math.round((yt + 5 - y) * 0.6) : 0; if (x < cx - hw + e || x > cx + hw - e) continue;
        pset(x, y, c_pqSillar(x, y, (enTej ? 4.6 - (yt + 5 - y) * 0.15 : 4) - (x - cx + hw) / (2 * hw) * 1.6 + (y === yt ? 1.2 : 0), 20 + p)); }
      rect(cx - hw - 1, yt + 5, cx + hw + 1, yt + 5, P.c6); rect(cx - hw, yt + 6, cx + hw, yt + 6, P.c2);
      for (const dx of [-hw + 4, -2, hw - 7]) { if (p === 3 && dx !== -2) continue; rect(cx + dx, yt + 8, cx + dx + 3, yb - 1, P.hueco); rect(cx + dx, yt + 8, cx + dx + 3, yt + 8, P.huecoL); pset(cx + dx + 3, yt + 9, P.c1); }
      for (let k = 0; k < 3; k++) pset(cx - hw + 2 + Math.round(h(p, k, 1062) * (2 * hw - 4)), yt + 2, P.estuco); }
    rect(cx - 5, 30, cx + 5, 36, P.c4); rect(cx - 5, 30, cx + 5, 30, P.c6); rect(cx + 2, 31, cx + 5, 36, P.c2); for (let k = 0; k < 4; k++) { pset(cx - 6 + k * 4, 29 - (k % 2), P.s3); pset(cx - 5 + k * 4, 28 - (k % 2), P.s4); } }
  // la galería del fondo del patio, que nos mira (se ve por encima del tejado de delante)
  c_pqGaleria(R, 52, 192, 70, 80, 92, 8, 8, 1, 0.5); c_pqGaleria(R, 230, 292, 72, 81, 92, 8, 8, 2, 0.5);
  // la galería de delante: tejado en talud, pilares con relieves y vanos
  c_pqGaleria(R, 34, 286, 92, 104, 127, 10, 9, 3);
  // las matas y arbolillos que crecen en los tejados
  for (const [mx, my, r] of [[60, 92, 4], [118, 91, 3], [258, 92, 5], [150, 70, 3], [276, 72, 3]]) { R.disco(mx, my - r * 0.4, r, P.s2); R.disco(mx - 1, my - r * 0.7, r * 0.6, P.s4); pset(mx - 2, my - r, P.s5); linea(mx, my, mx, my + 2, P.madS); }
  // el basamento en tres cuerpos de sillares en talud con la escalinata central y sus alfardas
  for (let c = 0; c < 3; c++) { const yt = 129 + c * 9, yb2 = yt + 8, x0 = 28 - c * 8, x1 = 292 + c * 8;
    for (let y = yt; y <= yb2; y++) { const e = Math.round((y - yt) * 0.5); for (let x = x0 - e; x <= x1 + e; x++) pset(x, y, c_pqSillar(x, y, (y === yt ? 5.6 : 4.1) - (x > x1 ? 1.4 : 0) - (y - yt) * 0.06, 30 + c)); }
    for (let k = 0; k < 6; k++) { const mx = x0 + h(c, k, 1063) * (x1 - x0); if (mx > 124 && mx < 196) continue; R.disco(mx, yt - 0.5, 2 + h(k, c, 1064) * 1.5, P.s3); pset(mx - 1, yt - 2, P.s5); } }
  for (let y = 128; y <= 156; y++) { const pe = (y - 128) % 2 === 0, e = Math.round((y - 128) * 0.25); for (let x = 138 - e; x <= 182 + e; x++) pset(x, y, c_pqSillar(x, y, (pe ? 5.4 : 3.2) - (x - 138) / 44 * 0.7, 40));
    for (const [a, b] of [[134 - e, 137 - e], [183 + e, 186 + e]]) for (let x = a; x <= b; x++) pset(x, y, c_pqSillar(x, y, x === a ? 5.4 : x === b ? 2.2 : 4.2, 41)); }
  // el claro de hierba, el sendero de piedras hasta la escalinata, sillares caídos y un trozo de estela
  for (let y = 154; y < 180; y++) for (let x = 0; x < 320; x++) { if (y < 157 && c_pqHay(R, x, y)) continue; const cam = Math.abs(x - 160) < 22 + (y - 156) * 1.4;
    let c; if (cam) c = c_pqTono([P.t1, P.t2, P.t3, P.t4], 2 + (h(x >> 1, y, 1065) - 0.5) * 1.3 + ((x * 3 + y * 5) % 11 === 0 ? -1 : 0), x, y);
    else c = c_pqTono([P.h0, P.h1, P.h2, P.h3, P.h4], 2.3 + (h(x, y >> 1, 1066) - 0.5) * 1.5 + (Math.sin(x * 0.5 + h(x >> 3, 1, 1067) * 6) > 0.6 && (y - 156) % 6 < 2 ? 1 : 0) + (y - 156) * 0.03, x, y); pset(x, y, c); }
  for (let k = 0; k < 16; k++) { const x = 140 + Math.round((h(k, 1, 1068) - 0.5) * 70), y = 160 + Math.round(h(k, 2, 1068) * 18); if (Math.abs(x - 160) < 20 + (y - 156) * 1.3) { rect(x, y, x + 3, y + 1, P.c3); pset(x, y, P.c5); pset(x + 3, y + 1, P.c1); } }
  for (const [bx, by, bw, bh] of [[22, 166, 16, 7], [40, 170, 10, 6], [284, 164, 18, 8], [266, 172, 9, 5]]) { for (let y = by; y <= by + bh; y++) for (let x = bx; x <= bx + bw; x++) pset(x, y, c_pqSillar(x, y, y === by ? 5.2 : 3.6 - (x - bx) / bw, 50)); rect(bx + 1, by + bh + 1, bx + bw + 1, by + bh + 1, P.h0); pset(bx + 2, by - 1, P.s4); }
  { const sx = 300, sy = 140; for (let y = sy; y < 166; y++) for (let x = sx; x < sx + 10; x++) pset(x, y, c_pqSillar(x, y, 3.8 - (x - sx) * 0.2, 51)); for (let y = sy + 3; y < 163; y += 4) { pset(sx + 3, y, P.c1); pset(sx + 5, y + 1, P.c1); pset(sx + 4, y + 2, P.c5); } linea(sx, sy, sx + 9, sy - 2, P.c5); }
}

// ¿ya hay basamento pintado ahí? (para no tapar su pie con la hierba)
const c_pqHay = (R, x, y) => (R.pget(x, y) >>> 24) !== 0 && R.pget(x, y) !== c_pqVACIO;

// una galería del Palacio por dentro (encuadre 'palacio', cámara 'cerca'): el pilar con el relieve, el vano al patio y
// el mascarón; el patio se ve por el vano, con su vida recortada al hueco
function c_pqPalacioCerca(R, t, o) {
  const P = c_pqP, Q = c_pqQ, V = [64, 38, 236, 149];
  R.copiar(c_pqFijo(R, 'pq-palCercaFondo', () => c_pqPalCercaFondo(R)));
  R.recorte(V);
  // las nubes del cielo del patio
  for (let i = 0; i < 4; i++) { const x = ((h(i, 1, 1070) * 300 + t * (2 + i * 0.8)) % 340) - 10, y = 46 + i * 4; c_pqNube(R, x, y, 18 + h(i, 2, 1070) * 12, i + 120, i % 2 ? [P.nubeL, P.nube, P.nubeS] : [P.nube, P.cielo4, P.nubeS]); }
  // las golondrinas del patio (una entra en la galería y va a su nido)
  for (let k = 0; k < 3; k++) { const a = t * (1.1 + k * 0.2) + k * 2, x = Math.round(150 + Math.sin(a) * 70), y = Math.round(80 + Math.sin(a * 2.3 + k) * 14), al = Math.floor(t * 10 + k) % 2, d = Math.cos(a) > 0 ? 1 : -1;
    R.pset(x, y, Q.golon); R.pset(x + d, y, Q.golon); R.pset(x - d, y + 1, Q.golon); R.pset(x - 2 * d, y + 2, Q.golon); R.pset(x, y - 1 - al, Q.golon); R.pset(x - d, y - 2 - al, Q.golon); R.pset(x, y + 1, Q.golonP); }
  // la hierba del patio que se mece y el peón que barre al fondo, delante de la escalinata
  for (let k = 0; k < 40; k++) { const x = Math.round(66 + h(k, 1, 1071) * 168), y = 118 + Math.round(h(k, 2, 1071) * 30); if (Math.abs(x - 150) < 22 && y < 128) continue; const m = Math.round(Math.sin(t * 2 + x * 0.07) * 1.2); R.linea(x, y, x + m, y - 3, P.h3); R.pset(x + m, y - 4, P.h4); }
  { const u = Math.sin(t * 0.3), x = Math.round(206 + u * 16), y = 124, b = Math.round(Math.sin(t * 6) * 2), d = Math.cos(t * 0.3) > 0 ? 1 : -1; c_pqPeon(R, x, y, t, d, 4); R.linea(x + d, y - 3, x + d * 4 + b, y, P.palmaS); R.linea(x + d * 3 + b, y, x + d * 6 + b, y, P.palmaL); if (Math.sin(t * 6) > 0.5) R.pset(x + d * 7 + b, y - 1, P.t3); }
  R.recorte(null);
  // el marco de la galería: la bóveda en saledizo, el dintel, el pilar del relieve, el muro del mascarón y el suelo
  c_pqPegar(R, c_pqFijo(R, 'pq-palCercaMarco', () => c_pqPalCercaMarco(R), true));
  // la luz del sol que entra por el vano y se tiende en el suelo, con la sombra de las hojas que tiembla
  { const B = R.buf; for (let y = 150; y < 180; y++) { const xa = Math.round(70 + (y - 150) * 1.4), xb = Math.round(238 + (y - 150) * 2.2); for (let x = xa; x < Math.min(320, xb); x++) {
      const hoja = Math.sin(x * 0.4 + Math.sin(y * 0.6) * 2 + t * 1.3) + Math.sin(x * 0.13 - y * 0.5 - t * 0.9) > 1.2, a = (hoja ? 0.1 : 0.42) * (1 - (y - 150) / 70); if (c_pqU(x, y) < a * 2.4) B[y * 320 + x] = c_pqAclara(B[y * 320 + x], a, Q.luzS); } } }
  // la lagartija del pilar, que gira la cabeza y corre un poco de vez en cuando
  { const tr = Math.floor(t / 3), f = Math.min(1, (t % 3) / 0.5), y = Math.round(lerp(96 + h(tr, 1, 1072) * 40, 96 + h(tr + 1, 1, 1072) * 40, f)), x = 56, cab = Math.sin(t * 3) > 0.6 ? 1 : 0;
    R.rect(x, y, x + 1, y + 6, P.musgo); R.pset(x + cab, y - 1, P.musgoL); R.pset(x - 1, y + 1, P.musgo); R.pset(x + 2, y + 1, P.musgo); R.pset(x - 1, y + 5, P.musgo); R.pset(x + 2, y + 5, P.musgo); R.linea(x + 1, y + 7, x + 2 + Math.round(Math.sin(t * 2)), y + 11, P.musgo); }
  return { suelo: 170, libre: [70, 232], vano: V, patio: [64, 112, 236, 149], relieve: [8, 58, 52, 146], mascaron: [246, 84, 308, 140], torre: [176, 200, 40, 72], nido: [124, 24] };
}

// lo que se ve por el vano: el cielo, la galería del otro lado del patio con la torre detrás, la escalinata y el patio
function c_pqPalCercaFondo(R) {
  const P = c_pqP, { pset, rect, linea } = R, T = [P.cielo0, P.cielo1, P.cielo2, P.cielo3, P.cielo4];
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) pset(x, y, c_pqTono(T, 1 + (y / 80) * 3 + (h(x >> 3, y >> 2, 1073) - 0.5) * 0.3, x, y));
  // la torre detrás de la galería del fondo, con sus pisos y vanos
  { const cx = 188; for (let p = 0; p < 3; p++) { const yb = 74 - p * 13, yt = yb - 12, hw = 15 - p * 3; for (let y = yt; y <= yb; y++) for (let x = cx - hw; x <= cx + hw; x++) { const e = y < yt + 4 ? Math.round((yt + 4 - y) * 0.6) : 0; if (x < cx - hw + e || x > cx + hw - e) continue; pset(x, y, c_pqSillar(x, y, 4.3 - (x - cx + hw) / (2 * hw) * 1.5 + (y === yt ? 1.2 : 0), 60 + p)); }
      rect(cx - hw - 1, yt + 4, cx + hw + 1, yt + 4, P.c6); for (const dx of p === 2 ? [-2] : [-hw + 4, hw - 7]) { rect(cx + dx, yt + 7, cx + dx + 3, yb - 1, P.hueco); rect(cx + dx, yt + 7, cx + dx + 3, yt + 7, P.huecoL); } } }
  // la galería del otro lado del patio: tejado, pilares con relieves, y su escalinata
  c_pqGaleria(R, 40, 300, 72, 86, 110, 10, 10, 5, 0.2);
  for (let y = 110; y <= 120; y++) { const e = (y - 110); for (let x = 20 - e; x <= 300 + e; x++) pset(x, y, c_pqSillar(x, y, y === 110 ? 5.4 : 4 - (y - 110) * 0.08, 61)); }
  for (let y = 100; y <= 124; y++) { const pe = y % 2 === 0, e = Math.round((y - 100) * 0.4); for (let x = 132 - e; x <= 168 + e; x++) pset(x, y, c_pqSillar(x, y, pe ? 5.6 : 3.3, 62)); for (const xx of [130 - e, 170 + e]) { pset(xx, y, P.c5); pset(xx + 1, y, P.c3); } }
  // las losas de los cautivos a los lados de la escalinata: lajas con relieves (trazos, sin caras)
  for (const lx of [108, 178]) { rect(lx, 104, lx + 12, 120, P.c4); rect(lx, 104, lx + 12, 104, P.c6); rect(lx + 12, 104, lx + 12, 120, P.c2); for (let y = 107; y < 118; y += 3) { linea(lx + 2, y, lx + 9, y + 1, P.c2); pset(lx + 4, y + 1, P.c6); } R.disco(lx + 6, 108, 2, P.c3); pset(lx + 5, 107, P.c6); }
  // el suelo del patio: hierba al sol con un sendero de lajas
  for (let y = 121; y < 150; y++) for (let x = 0; x < 320; x++) { const laja = Math.abs(x - 150) < 10 + (y - 121) * 0.6; pset(x, y, laja ? c_pqSillar(x, y, 4.6, 63) : c_pqTono([P.h1, P.h2, P.h3, P.h4], 2.6 + (h(x, y >> 1, 1074) - 0.5) * 1.4 - (y < 124 ? 1 : 0), x, y)); }
}

// el marco de la galería (transparente en el vano)
function c_pqPalCercaMarco(R) {
  const P = c_pqP, Q = c_pqQ, { pset, rect, linea, disco } = R, I = [P.i1, P.i2, P.i3, P.i4, P.i5, P.i6];
  const [vx0, vy0, vx1, vy1] = [64, 38, 236, 149];
  // la bóveda en saledizo: las hiladas que vuelan hacia el centro y la losa de cierre, en penumbra
  for (let y = 0; y < vy0; y++) for (let x = 0; x < 320; x++) { const hil = Math.floor(y / 6), escalon = Math.abs(x - 150) < 40 + hil * 22, junta = y % 6 === 0 || (x + hil * 5) % 14 === 0;
    const eV = 36 + hil * 20, dV = Math.abs(x - 150), filo = Math.abs(dV - eV) < 1.5 || (y % 6 === 5 && dV > eV - 20 && dV < eV);
    let v = 1.5 + (y / vy0) * 1.3 - (junta ? 0.8 : 0) + (h((x + hil * 5) / 14 | 0, hil, 1075) - 0.5) * 0.8 + (h(x, y, 1076) - 0.5) * 0.5 - (dV < eV ? 0.7 : 0) + (filo ? 2 : 0); if (c_pqCalma(x, y)) v = 1.6 + (h(x >> 2, y >> 2, 1077) - 0.5) * 0.3;
    if (!c_pqCalma(x, y) && h(x >> 3, y >> 2, 1078) < 0.12) v -= 0.5; pset(x, y, c_pqTono(I, v, x, y)); }
  // el nido de las golondrinas en la bóveda
  disco(124, 27, 3, P.t1); rect(121, 26, 127, 26, P.t2); pset(123, 25, P.t3);
  // el dintel de piedra sobre el vano, con su banda de estuco
  for (let y = vy0 - 6; y < vy0; y++) for (let x = vx0 - 4; x <= vx1 + 4; x++) pset(x, y, c_pqSillar(x, y, y === vy0 - 6 ? 4.6 : 3.4, 70));
  for (let x = vx0; x < vx1; x += 12) { rect(x + 3, vy0 - 4, x + 7, vy0 - 2, P.estucoS); pset(x + 5, vy0 - 3, P.estuco); }
  // el pilar de la izquierda con el gran relieve de estuco: un señor de pie con su penacho de plumas y su bastón,
  // sobre fondo rojo, con restos de azul; sin rasgos de cara (es estuco gastado)
  for (let y = vy0; y < 152; y++) for (let x = 0; x < vx0; x++) pset(x, y, c_pqSillar(x, y, 2.9 - (x > vx0 - 5 ? -1.2 : 0) + (x === vx0 - 6 ? 1 : 0) + (x === vx0 - 1 ? 1 : 0), 71));
  { const [rx0, ry0, rx1, ry1] = [8, 58, 52, 146];
    for (let y = ry0; y <= ry1; y++) for (let x = rx0; x <= rx1; x++) { let c = c_pqTono([P.estucoS, P.estuco, Q.ocre], 1 + (h(x >> 1, y >> 1, 1079) - 0.5) * 1.2, x, y); if (h(x >> 2, y >> 2, 1080) < 0.18) c = c_pqSillar(x, y, 3.6, 72); pset(x, y, c); }
    rect(rx0 - 2, ry0 - 2, rx1 + 2, ry0 - 1, P.c6); rect(rx0 - 2, ry1 + 1, rx1 + 2, ry1 + 2, P.c2); rect(rx0 - 2, ry0, rx0 - 1, ry1, P.c5); rect(rx1 + 1, ry0, rx1 + 2, ry1, P.c2);
    const fig = (cx, cy, r) => disco(cx, cy, r, (x, y) => (x < cx - r * 0.3 ? P.c6 : x > cx + r * 0.4 ? P.c3 : P.c5));
    const cx = 30;
    // el penacho: plumas en abanico hacia atrás, con restos de azul
    for (let k = 0; k < 6; k++) { const a = -2.9 + k * 0.28, L2 = 14 - Math.abs(k - 2) * 1.5; linea(cx, 74, cx + Math.cos(a) * L2, 74 + Math.sin(a) * L2, k % 2 ? P.c6 : P.c5); linea(cx, 75, cx + Math.cos(a) * L2, 75 + Math.sin(a) * L2, P.c4); if (k % 2 === 0) pset(cx + Math.cos(a) * L2, 74 + Math.sin(a) * L2, Q.mayaAz); }
    fig(cx + 1, 78, 5); rect(cx - 2, 72, cx + 4, 74, P.c6); fig(cx + 6, 82, 2); rect(cx - 1, 84, cx + 3, 86, P.c5);
    for (let y = 86; y < 122; y++) { const w2 = y < 96 ? 6 : y < 112 ? 5 : 7 - (y - 112) * 0.2; for (let x = Math.round(cx - w2); x <= Math.round(cx + w2); x++) pset(x, y, x < cx - w2 + 2 ? P.c6 : x > cx + w2 - 2 ? P.c3 : (y > 104 && y < 108 ? Q.mayaAz : P.c5)); }
    for (const dx of [-3, 3]) { rect(cx + dx - 1, 122, cx + dx + 1, 138, P.c5); rect(cx + dx + 1, 122, cx + dx + 1, 138, P.c3); rect(cx + dx - 2, 138, cx + dx + 3, 140, P.c6); }
    linea(cx + 9, 76, cx + 11, 142, P.c6); linea(cx + 10, 76, cx + 12, 142, P.c3); fig(cx + 10, 75, 2); rect(cx + 6, 96, cx + 9, 99, P.c6);
    for (const [ex, ey] of [[cx - 7, 98], [cx + 7, 124]]) { disco(ex, ey, 2.5, P.c5); pset(ex - 1, ey - 1, P.c6); pset(ex + 1, ey + 1, P.c3); } }
  // el muro de la derecha (el fondo de la galería), con el mascarón de estuco: la frente con su banda, dos grandes ojos
  // cuadrados con la pupila en voluta, la nariz, la boca ancha con colmillos y las orejeras redondas; rojo y azul gastados
  for (let y = vy0; y < 152; y++) for (let x = vx1 + 1; x < 320; x++) pset(x, y, c_pqSillar(x, y, 2.6 - (x - vx1) / 84 * 0.9 + (x < vx1 + 5 ? 1.4 : 0) + (x === vx1 + 1 ? 1 : 0), 73));
  { const [mx0, my0, mx1, my1] = [246, 84, 308, 140], cx = (mx0 + mx1) / 2, S = (x, y, v) => pset(x, y, c_pqTono([P.c2, P.c3, P.c4, P.c5, P.c6], v + (h(x, y, 1081) - 0.5) * 0.7, x, y));
    // la voluta: un rizo de estuco de 5 × 5 (en la pupila, en las mejillas, en las comisuras), girado con sx
    const voluta = (x, y, sx, cl, cs) => { for (const [i, j] of [[0, 0], [1, 0], [2, 0], [3, 1], [3, 2], [2, 3], [1, 3], [1, 2], [2, 2]]) pset(x + i * sx, y + j, cl); pset(x + 4 * sx, y + 2, cs); pset(x + 3 * sx, y + 3, cs); };
    // el bloque de la cara, de esquinas redondeadas, con su sombra en el muro
    for (let y = my0 + 6; y <= my1; y++) for (let x = mx0 + 3; x <= mx1 - 3; x++) { const cu = Math.max(0, 6 - Math.min(y - my0 - 6, my1 - y)), dx = Math.min(x - mx0 - 3, mx1 - 3 - x); if (dx < cu * 0.8) continue; S(x, y, 2.7 - (y - my0) / (my1 - my0) * 0.9 - (x > mx1 - 7 ? 0.9 : 0) + (x < mx0 + 6 ? 0.8 : 0)); }
    for (let y = my0 + 8; y <= my1 + 2; y++) pset(mx1 - 2, y, P.c1);
    // la frente: la banda con sus cuentas, rojo gastado
    for (let y = my0; y < my0 + 9; y++) for (let x = mx0 + 4; x <= mx1 - 4; x++) pset(x, y, y === my0 ? P.c6 : y === my0 + 8 ? P.c2 : (x - mx0) % 8 < 2 ? P.c5 : (h(x, y, 1085) < 0.7 ? P.estuco : P.estucoS));
    for (let x = mx0 + 8; x < mx1 - 6; x += 8) R.disco(x + 0.5, my0 + 4.5, 1.6, P.c6);
    // los dos ojos: el párpado en voluta, el ojo hundido de esquinas redondas y la pupila en rizo
    for (const sx of [-1, 1]) { const ex = Math.round(cx + sx * 14), ey = my0 + 21;
      R.disco(ex, ey, 8.5, P.c6); R.disco(ex + 0.5, ey + 0.5, 7.5, P.c2); R.disco(ex, ey, 6.5, P.c4); R.disco(ex + 0.5, ey + 1, 4.5, P.c1);
      voluta(ex - 2 * sx, ey - 1, sx, P.c6, P.c3); for (let i = -7; i <= 7; i++) pset(ex + i, ey - 9 + Math.round(Math.abs(i) * 0.3), P.c6);
      // las orejeras redondas con su cuenta colgante y el azul maya
      const ox = Math.round(cx + sx * 35); R.disco(ox, my0 + 30, 7, P.c6); R.disco(ox + 0.5, my0 + 30.5, 5.5, P.c2); R.disco(ox, my0 + 30, 3.5, Q.mayaAz); R.disco(ox - 1, my0 + 29, 1.2, hex('#7ac8d8'));
      for (let y = my0 + 37; y < my0 + 46; y++) pset(ox, y, P.c4); R.disco(ox, my0 + 47, 2, P.c5); pset(ox - 1, my0 + 46, P.c6);
      // las volutas de las mejillas
      voluta(Math.round(cx + sx * 20) - 2 * sx, my0 + 34, sx, P.c6, P.c2); }
    // la nariz ancha con sus aletas
    for (let y = my0 + 12; y < my0 + 36; y++) { const w = 3 + (y > my0 + 26 ? (y - my0 - 26) * 0.6 : 0); for (let x = Math.round(cx - w); x <= Math.round(cx + w); x++) pset(x, y, x < cx - w + 1.5 ? P.c6 : x > cx + w - 1.5 ? P.c2 : P.c5); }
    R.disco(cx - 4, my0 + 35, 2, P.c1); R.disco(cx + 4, my0 + 35, 2, P.c1); pset(cx - 5, my0 + 34, P.c6);
    // la boca ancha y abierta, el labio en arco, los colmillos curvos en las comisuras y los dientes
    for (let x = Math.round(cx - 19); x <= Math.round(cx + 19); x++) { const d = Math.abs(x - cx) / 19, ya = Math.round(my0 + 40 + d * d * 4), yb2 = Math.round(my0 + 50 - d * d * 3);
      for (let y = ya; y <= yb2; y++) pset(x, y, y === ya ? P.c6 : y === ya + 1 ? P.c4 : y >= yb2 - 1 ? P.c5 : P.hueco); }
    for (const sx of [-1, 1]) { for (let j = 0; j < 7; j++) { const x = Math.round(cx + sx * (13 - j * 0.6)), y = my0 + 43 + j; pset(x, y, P.c6); pset(x + sx, y, j < 4 ? P.c6 : P.c4); } voluta(Math.round(cx + sx * 21), my0 + 42, -sx, P.c6, P.c2); }
    for (const fx of [-7, -2, 3]) { rect(cx + fx, my0 + 42, cx + fx + 2, my0 + 44, P.c6); pset(cx + fx + 2, my0 + 44, P.c4); }
    // la barbilla con su banda de cuentas, restos de pintura y las grietas del estuco
    for (let x = mx0 + 10; x <= mx1 - 10; x += 5) { R.disco(x + 0.5, my0 + 54.5, 1.5, P.c5); pset(x, my0 + 54, P.c6); }
    for (let k = 0; k < 46; k++) { const x = Math.round(mx0 + 6 + h(k, 1, 1082) * (mx1 - mx0 - 12)), y = Math.round(my0 + 9 + h(k, 2, 1082) * (my1 - my0 - 10)); if (R.pget(x, y) !== P.hueco) pset(x, y, k % 3 ? P.estucoS : Q.mayaAzS); }
    linea(mx0 + 12, my1 - 2, mx0 + 18, my1 - 10, P.c1); linea(mx1 - 14, my0 + 10, mx1 - 10, my0 + 16, P.c1); }
  // el suelo de la galería: losas en perspectiva, gastadas, con polvo en las juntas
  for (let y = 150; y < 180; y++) for (let x = 0; x < 320; x++) { const yy = y - 150, u = (x - 160) / (1 + yy * 0.08), fila = Math.floor(Math.log(1 + yy * 0.25) * 6), junta = Math.abs((u * 0.12) % 1) < 0.08 || (Math.log(1 + yy * 0.25) * 6) % 1 < 0.15;
    pset(x, y, c_pqTono([P.c1, P.c2, P.c3, P.c4, P.c5], 1.6 + (h(Math.floor(u * 0.12), fila, 1083) - 0.5) * 0.9 + (h(x, y, 1084) - 0.5) * 0.6 - (junta ? 1 : 0) + yy * 0.02, x, y)); }
  rect(0, 150, vx0 - 1, 150, P.c1); rect(vx1 + 1, 150, 319, 150, P.c1); for (let x = vx0; x <= vx1; x++) pset(x, 150, P.c5);
  // un cubo y una escoba de palma apoyados en el muro de la derecha, y unas piedras sueltas
  rect(292, 156, 302, 166, P.metalS); rect(292, 156, 302, 156, P.metalL); rect(300, 157, 302, 166, P.c1); linea(306, 128, 312, 168, P.madS); linea(307, 128, 313, 168, P.mad); for (let k = 0; k < 7; k++) linea(310 + k * 0.6, 166, 308 + k, 172, P.palmaL);
  for (const [sx, sy] of [[250, 170], [258, 174], [20, 168]]) { rect(sx, sy, sx + 4, sy + 2, P.c3); pset(sx, sy, P.c5); pset(sx + 4, sy + 2, P.c1); }
}

// lo de delante de la selva y del Palacio (lo llama palenqueDelante): en la selva, las frondas grandes de helecho en las
// esquinas de abajo que se mecen; de cerca, además la rociada que flota; en el Palacio, matas de hierba alta en las
// esquinas; en la galería, las motas de polvo que brillan en la luz que entra por el vano
function c_pqDelanteNuevo(R, t, enc, cam, o) {
  const P = c_pqP, Q = c_pqQ;
  if (enc === 'selva') {
    const T1 = [P.s1, P.s3, P.s4], T2 = [P.s2, P.s4, P.s5];
    const fr = cam === 'cerca' ? [[-2, 184, -0.9, 34, 1.1, T1], [4, 186, -0.55, 28, 0.9, T2], [322, 184, -2.3, 40, -1.0, T1], [316, 188, -2.6, 30, -0.8, T2], [324, 172, -2.9, 26, -0.6, T1]]
      : [[-2, 184, -0.8, 30, 1.0, T1], [6, 188, -0.45, 24, 0.8, T2], [322, 186, -2.3, 32, -1.0, T1], [314, 188, -2.65, 26, -0.8, T2]];
    for (let i = 0; i < fr.length; i++) { const [x, y, a, L, cu, T] = fr[i]; c_pqFronda(R, x, y, a + Math.sin(t * 1.2 + i * 1.7) * 0.04, L, cu, T); }
    if (cam === 'cerca') for (let k = 0; k < 10; k++) { const u = ((t * 0.12 + h(k, 1, 1090)) % 1), x = Math.round(200 + h(k, 2, 1090) * 110 + Math.sin(t * 0.7 + k) * 5), y = Math.round(150 - u * 50); if (Math.sin(t * 2 + k) > 0) R.pset(x, y, Q.espS); }
  } else if (cam !== 'cerca') {
    for (const [bx, sg, k] of [[2, 1, 0], [318, -1, 1]]) for (let i = 0; i < 9; i++) { const x = bx + sg * i * 2, m = Math.sin(t * 2 + i * 0.7 + k) * 1.5, L = 14 + (i % 3) * 4;
      R.linea(x, 180, x + sg * 3 + m, 180 - L, i % 2 ? P.h2 : P.h3); R.pset(x + sg * 3 + m, 180 - L - 1, i % 3 ? P.h4 : P.t3); }
  } else {
    for (let k = 0; k < 16; k++) { const u = ((t * 0.05 + h(k, 1, 1091)) % 1), x = Math.round(80 + h(k, 2, 1091) * 170 + u * 20 + Math.sin(t * 0.6 + k) * 4), y = Math.round(150 + h(k, 3, 1091) * 26 - u * 40); if (Math.sin(t * 1.7 + k * 2) > -0.2) R.pset(x, y, k % 3 ? P.mota : P.motaL); }
  }
}
