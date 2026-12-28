// Fontanería y decorados del episodio 63 (El oro de Moctezuma), con el canon del 43 (relato hablado, ATOM EN ESCENA con
// atom-personaje.js) y la narración del 25/12/2026, al nivel de episodios/ESTANDAR.md. Decorados del guion:
//   A oro: LA MONTAÑA DE ORO (EL PRIMER PLANO y la miniatura), la fragua, la metamorfosis y el final; y orfebres: las joyas que se funden;
//   B ciudad: Tenochtitlan en medio del lago, de lejos, de día, de noche y con los siglos; y mapa: la huida, el camino a Utah y el mundo;
//   C llegada: la calzada de día, la fiesta y la terraza; y costa: los regalos y los barcos;
//   D palacio: la pared tapada, de frente, de cerca, tapiada de noche y abierta;
//   E aposentos: el portón, el patio, el cuarto de Moctezuma, la cocina, el trono vacío y la medianoche;
//   F tesoro: el cuarto del oro; y escritorio: Bernal Díaz de viejo;
//   G bruselas: el salón del sol y el taller del padre de Durero; mar: el barco del rey; y casa: la pared blanca de Cortés;
//   H calzada: la calzada de noche, con lluvia: la fila, el canal, el puente y la mujer del cántaro;
//   I agua: el agua en corte; fondo: los que bucean; y tunel: lo que contaban los buzos de Utah;
//   J orilla: el amanecer, el puesto, el ejército y el rescate; y norte: la leyenda y el desierto;
//   K alameda: la obra de 1981; y laboratorio: los rayos X y el museo;
//   L kanab: el pueblo; y canon: el túnel tapado y las tiendas;
//   M estanque: la laguna de Brandt Child;
//   N refugio: la misma laguna, después; y calle: la Ciudad de México de hoy;
//   O inserto: los objetos de cerca.
// EL HILO VISUAL: EL SOL DE ORO (T.solOro) y LA BARRA (T.barraOro), SIEMPRE con esas dos piezas: nadie dibuja otro sol ni otra barra.
// ÉPOCA FIEL Y SIEMPRE IGUAL:
// TENOCHTITLAN (1519–1521): una ciudad blanca y baja en medio de un lago ancho de agua turquesa: casas de un piso de cal blanca con azotea plana y una
//   franja roja, canales entre ellas, y en el centro EL GRAN TEMPLO: una pirámide escalonada con DOS escaleras gemelas y DOS casitas arriba (la izquierda, azul; la
//   derecha, roja). Tres CALZADAS rectas de piedra la unen a la orilla, con cortes donde pasa el agua y puentes de madera. Chinampas (islitas de cultivo verdes
//   con maíz y ahuejotes, árboles finos y altos), canoas planas de madera, garzas. Al fondo, DOS VOLCANES con nieve (uno en punta con un hilo de humo; el otro, una mujer dormida).
// EL PALACIO DEL PADRE: muros gruesos de cal blanca con zócalo rojo, vigas de cedro en el techo, petates en el suelo, braseros de barro, cortinas de algodón con
//   grecas, cascabeles, flores; patios con pilares cuadrados pintados. Nada de arcos, tejas, cristales ni sillas con patas (se sientan en petates y en asientos bajos con respaldo de palma, el icpalli).
// LOS ESPAÑOLES traen: cascos de hierro, un altar plegable de madera, baúles, caballos, tambores, una cruz sencilla.
// LA NOCHE DE LA HUIDA: azul verdosa, con llovizna fina (T.lluvia), neblina baja sobre el agua y antorchas a lo lejos. Nada de heridos ni de muertos: se ven barras que se
//   hunden, sombreros que flotan, ondas en el agua.
// CIUDAD DE MÉXICO, 1981 Y HOY: la Alameda (árboles grandes, bancas, quioscos), el palacio de mármol blanco con cúpula naranja y amarilla, una torre alta de cristal azul con antena,
//   taxis de colores, cables. Nada de marcas ni de letras.
// KANAB (1914 y hacia 1922): un pueblito de una sola calle ancha de tierra con casas de madera de dos pisos y porche, una tienda, un granero, álamos, carretas y algún coche de los años veinte, y detrás
//   LOS ACANTILADOS ROJOS de arenisca con franjas crema (los Vermilion Cliffs).
// LA LAGUNA SIEMPRE IGUAL (grupos M y N): una poza de agua verde azulada muy quieta (unos 200 px de ancho) pegada al pie de UNA PARED ALTA DE ARENISCA ROJA con franjas crema en onda y manchas oscuras de
//   agua que escurre, que la rodea por detrás como una concha; en la pared, a la derecha del centro, EL SÍMBOLO tallado (T.simbolo, siempre esa pieza); juncos y berros en la orilla, dos álamos a la izquierda, piedras rojas
//   y una orilla de arena clara delante. LA BOMBA: un motor verde con volante sobre un remolque de dos ruedas, y LA MANGUERA gruesa azul que va al agua. En la época de Child, una camioneta crema de los ochenta. En 2021, una cerca de madera limpia y juguetes de perro.
// SIN LETRAS Y SIN NÚMEROS EN PANTALLA salvo el año de la barra: mapas, papeles, carteles, pantallas y pintadas con trazos y dibujitos que no se lean como letra ni como cifra.
// NADA MORBOSO: ni sacrificios, ni calaveras, ni sangre, ni cuerpos. El tormento de Cuauhtémoc no se enseña.
// LO QUE ES LEYENDA O NADIE HA COMPROBADO (los cargadores hacia el norte, el oro bajo la laguna, el túnel de los buzos) lleva borde de sueño: T.sueno_(R, t, u), que se pinta encima de los personajes.
// ORDEN DE DIBUJO: lo que va delante de los personajes, en <x>Delante, que la escena llama DESPUÉS de los actores con las mismas opciones; quien va detrás de una mesa, una borda o un muro asoma de cintura para
// arriba; la cabecera de cada encuadre dice qué Delante le toca y la geometría que devuelve la función dice dónde se pisa. Nada flota. CADA VISTA APUNTA SUS BASES con R.base (tabla <g>_BASES), en cada fotograma y
// fuera de los búferes: es lo que mira el aviso PIES.
// ESCALA A PRUEBA DE MÓVIL: lo que cuenta la historia en cada vista ocupa al menos 40 px de alto o de ancho, y se comprueba en la hoja a 640 px y también a 320 px. Una puerta, 1,3 chibis; una mesa, a la cintura.
// CÁMARA (norma del 59): la imagen final se acerca o recorre (zoom de 1,1 a 1,3): los bordes se pintan con el mismo cuidado y lo importante no se pega a ellos (12 px de margen). Bajo la barra del año (x 20–170, y 0–14;
// las cifras bajan hasta y ≈ 20 bajo x 20–60) no se pone nada blanco ni muy claro. La zona de Atom (x 278–318, y 4–44) queda tranquila. Negro puro (0,0,0) prohibido.
// CUANDO UN ENCUADRE TRAE DOS CÁMARAS, 'general' y 'cerca', LA 'cerca' ES OTRA COMPOSICIÓN DESDE EL PRINCIPIO (otro ángulo, otro tamaño de plano, otro primer término), no un zoom de la general.
// Personajes: ELENCO_MZ (atomo/plato/kits/pixel-chibi.js) por su clave en ELENCO_CHIBI (o T.MZ). LOS DECORADOS NO DIBUJAN A LOS PROTAGONISTAS.
// Esqueletos del 28/12/2026: la primera versión de verdad la hace hacer-video-borrador.
//
//   import * as T from '/atomo/plato/escenas/mz-comun.js';
//   const { E, R, M } = await T.preparar('mz-gancho');
//   T.rodar(E, R, [[0, (t) => T.oro(R, t, { encuadre: 'montana' })]], { año: null });
import { escena } from '/atomo/plato/escena.js';
import { crearRoma } from '/atomo/plato/kits/pixel-roma.js';
import * as CHIBI from '/atomo/plato/kits/pixel-chibi.js';
import { hex } from '/atomo/plato/kits/pixel-retro.js';
import { C as COV, rodar as rodarOv, primerT, cielo, arbol, bandada, viento, gato, mano, brazo, silla, visto, tinte, motas, fugaz, halcon } from '/atomo/plato/escenas/ov-comun.js';
import * as AT from '/atomo/plato/escenas/atom-personaje.js';
import { equirect, pintar, rosa } from '/atomo/plato/escenas/ov-mapas.js';
import { TIERRA } from '/atomo/plato/escenas/geo-ov.js';

const { conChibi, ELENCO_CHIBI, tela } = CHIBI;
// el reparto por su nombre (ELENCO_CHIBI lo pisan las uniones posteriores: lo aprendido en el 43)
export const MZ = CHIBI.ELENCO_MZ ?? {};
export { primerT, cielo, arbol, bandada, viento, gato, mano, brazo, silla, visto, tinte, motas, fugaz, halcon, tela, ELENCO_CHIBI, AT };

const pal = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, hex(v)]));
export const C = {
  ...COV,
  ...pal({
    // el oro, del brillo a la sombra, y el jade
    oroLL: '#fff6c0', oroL: '#ffe07a', oro: '#f6bc36', oroS: '#c47e1e', oroSS: '#7a4614', jade: '#3ab07a', jadeL: '#94e8b8', jadeS: '#1e6e4c',
    // la cal blanca, el zócalo rojo y la piedra de la ciudad del lago
    cal: '#f2ead8', calL: '#fffaf0', calS: '#c4b49a', calSS: '#8a7a66', rojo: '#c2412e', rojoL: '#e8705a', rojoS: '#7e2420', piedra: '#a89a88', piedraL: '#cabdaa', piedraS: '#766a5c', piedraSS: '#4a4038', azulM: '#2f86b8', azulMS: '#1c5478',
    // el lago de día, las chinampas y los volcanes
    lago0: '#1c6a80', lago1: '#2f98a4', lago2: '#66c4c0', lago3: '#bfeadc', verde: '#5fa048', verdeL: '#98cc5c', verdeS: '#346a34', maiz: '#d8c050', tule: '#8a9a4a', nieve: '#eef4fa', volcan: '#5a6a92', volcanS: '#3c4a70',
    // la noche de la huida: el agua, la neblina, la lluvia y las antorchas
    noche0: '#0c1626', noche1: '#14263c', noche2: '#1e3c54', noche3: '#33607a', noche4: '#5e92a4', niebla: '#8cb4bc', gota: '#b4d8e0', fuego: '#ff9a3a', fuegoL: '#ffe08a', brasa: '#c8482a',
    // la madera, el cuero, el petate y las telas
    madera: '#8e5c34', maderaL: '#b98450', maderaS: '#5e3a20', maderaSS: '#38220f', petate: '#d8b46c', petateS: '#a4803e', algodon: '#f4ecd8', algodonS: '#c6b898', grana: '#a82a3e', anil: '#2c4a8c',
    // el lodo y las capas de tierra de debajo de la ciudad
    lodo: '#5a4a3a', lodoL: '#7c6850', lodoS: '#382c22', capa0: '#8a7458', capa1: '#6e5a44', capa2: '#4c5a52', capa3: '#33443e', asfalto: '#4a4c56', asfaltoL: '#6a6e7a', banqueta: '#b4aea4',
    // Bruselas: la piedra gris, el tapiz y el vidrio emplomado
    muroB: '#a8a294', muroBS: '#746e64', muroBSS: '#48443e', tapiz: '#6a2a3a', tapizL: '#a04a54', vidrio: '#a8d8e8', vidrioL: '#e4f6fa', vidrioS: '#5a8aa4', plomo: '#3a3a44',
    // Utah: la arenisca roja con franjas crema, la arena, la salvia y la laguna
    roca: '#c4583a', rocaL: '#e88a5c', rocaS: '#8e3626', rocaSS: '#561e1a', crema: '#f0cc9c', cremaS: '#c89a6a', arenaL: '#f4d8a4', arena: '#dcae74', arenaS: '#b07e4c', salvia: '#8aa07a', salviaS: '#5a7256', poza0: '#17505a', poza1: '#23787a', poza2: '#4aa894', poza3: '#a0dcc0',
    // los cielos
    cielo0: '#3f8fd0', cielo1: '#84c6ec', cielo2: '#d4eef4', tarde0: '#5a3a78', tarde1: '#d8684e', tarde2: '#f8c070', alba0: '#4a5a94', alba1: '#e89a8a', alba2: '#fbdca8',
    // el laboratorio y lo que nadie ha comprobado
    lab: '#dfe8ee', labS: '#a4b4c2', labSS: '#6a7a8c', rayo: '#7af0ff', rayoS: '#2a98c0', cobre: '#f08050', plata: '#d8e4f4', sueno: '#7a5ac8', luz: '#8af0e0',
  }),
};

export async function preparar(id) {
  const E = await escena(id, 'ep63');
  const R = conChibi(await crearRoma(document.getElementById('lienzo')));
  R.recorteTodo(true);   // R.rect también respeta R.recorte (desde el 59)
  // la barra del año: Cortés y Moctezuma (1515–1525, el sol), Kanab (1910–1930, el pico), 1981 (1975–1990, el casco), y lo de después (1991–2030, la lupa)
  Object.assign(R.ICONOS, {
    sol: ['#..#..#', '.#.#.#.', '..###..', '#######', '..###..', '.#.#.#.', '#..#..#'],
    pico: ['.#####.', '#..#..#', '...#...', '...#...', '...#...', '...#...', '...#...'],
    casco: ['..###..', '.#####.', '.#####.', '#######', '.......', '.......', '.......'],
    lupa: ['.###...', '#...#..', '#...#..', '#...#..', '.####..', '....##.', '.....##'],
  });
  R.tramosTiempo([[1515, 1525, R.PALA.ROJO, 'sol'], [1910, 1930, R.PALA.AZUL ?? R.PALA.ROJO, 'pico'], [1975, 1990, R.PALA.AMARILLO ?? R.PALA.TURQUESA ?? R.PALA.ROJO, 'casco'], [1991, 2030, R.PALA.TURQUESA ?? R.PALA.AZUL ?? R.PALA.ROJO, 'lupa']]);
  R.companero = () => {};   // canon del 43: Atom no vive en la esquina, actúa en la escena (T.AT)
  return { E, R, M: (k, d) => E.marca(k, d) };
}
export const rodar = rodarOv;

const h = (x, y, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
export function lerp(a, b, u) { return a + (b - a) * u; }
// un instante dentro de la frase de la marca k: f = 0 su comienzo, f = 1 su final
export const momento = (M, k, f) => { const a = M(k, 0), b = M(k + '_fin', a + 12); return a + (b - a) * f; };

// ── Piezas comunes (z_): las usan todos los grupos y no las toca ninguno ────────────────────────────────────────
// z_bay: la trama ordenada 4×4 (0–1) en (x, y); z_mez(a, b, u): mezcla de dos colores
const Z_BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const z_bay = (x, y) => (Z_BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
const z_mez = (a, b, f) => { const g = 1 - f; return (0xff000000 | (Math.round(((a >>> 16) & 255) * g + ((b >>> 16) & 255) * f) << 16) | (Math.round(((a >>> 8) & 255) * g + ((b >>> 8) & 255) * f) << 8) | Math.round((a & 255) * g + (b & 255) * f)) >>> 0; };
// sueno_(R, t, u): EL BORDE DE SUEÑO: un viñeteado violeta que respira y motas de oro junto al borde (u 0–1: cuánto se ve). Se pinta
//   encima de todo, personajes incluidos; la barra del año la pinta T.rodar después. El centro (x 34–286, y 24–156) queda limpio.
export function sueno_(R, t, u = 1) {
  if (u <= 0) return;
  const B = R.buf, V0 = hex('#2a1450'), V1 = hex('#5a34a0'), V2 = C.sueno, V3 = hex('#c8a0f0');
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const b = Math.min(x, 319 - x) / 1.35, c = Math.min(y, 179 - y), m = Math.min(b, c), e = b < 26 && c < 26 ? 26 - Math.hypot(26 - b, 26 - c) : m;   // distancia al borde, con las esquinas redondas
    if (e > 25) continue;
    const n = Math.sin(x * 0.055 + t * 0.7) * 2.2 + Math.sin(y * 0.09 - t * 0.55 + x * 0.02) * 2 + Math.sin((x - y) * 0.12 + t * 0.4) * 1.3, d = (e + n) / 21, a = (1 - d) * u + (z_bay(x, y) - 0.5) * 0.2;
    if (a < 0.1) continue;
    const i = y * 320 + x;
    B[i] = a > 0.88 ? z_mez(B[i], V0, 0.78) : a > 0.66 ? z_mez(B[i], V1, 0.62) : a > 0.42 ? z_mez(B[i], V2, 0.4) : a > 0.22 ? z_mez(B[i], V2, 0.2) : z_mez(B[i], V3, 0.1);
  }
  // las motas de oro: giran despacio alrededor del cuadro, suben y titilan
  for (let k = 0; k < 46; k++) {
    const lado = k % 4, f = (h(k, 1, 901) + t * (0.008 + h(k, 2, 901) * 0.014)) % 1, d = 2 + h(k, 3, 901) * 20 + Math.sin(t * 0.9 + k) * 3;
    const x = Math.round(lado === 0 ? f * 320 : lado === 1 ? 319 - d * 1.4 : lado === 2 ? 319 - f * 320 : d * 1.4), y = Math.round(lado === 0 ? d : lado === 1 ? 180 - f * 180 : lado === 2 ? 179 - d : 180 - f * 180);
    const v = (0.5 + 0.5 * Math.sin(t * (1.6 + h(k, 4, 901) * 2) + k * 2.1)) * u; if (v < 0.25 || (x > 274 && y < 46 && k % 3)) continue;
    R.pset(x, y, v > 0.6 ? C.oroL : C.oro);
    if (v > 0.8) for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) R.pset(x + i, y + j, z_mez(R.pget(x + i, y + j), C.oro, 0.55));
    if (v > 0.94 && k % 5 === 0) for (const [i, j] of [[2, 0], [-2, 0], [0, 2], [0, -2]]) R.pset(x + i, y + j, z_mez(R.pget(x + i, y + j), C.oroL, 0.4));
  }
}
// solOro(R, x, y, r, t, o): EL SOL DE ORO DE MOCTEZUMA, SIEMPRE ESTE: un disco con su centro en (x, y) y radio r (de 5 a 70): una cara serena en el centro, un anillo de puntos, otro de figuras grabadas, ocho
//   rayos en punta y el canto con cuentas. o.gira, en radianes (si rueda); o.brillo 0–1: un destello que lo cruza (con t); o.luz 0–1 (0): el halo cálido que echa alrededor; o.apaga 0–1 (0): lo oscurece
//   (bajo el agua o de noche); o.ancho 0,1–1 (1): visto de lado, más estrecho; o.sombra [dx, dy]. Devuelve { izq, der, arriba, abajo }.
export function solOro(R, x, y, r, t, o = {}) {
  const g = o.gira ?? 0, an = o.ancho ?? 1, ap = o.apaga ?? 0, osc = C.noche1, rx = r * an, f = (c) => (ap ? z_mez(c, osc, ap) : c);
  if (o.luz) { const q = r * 1.7; for (let j = -q; j <= q; j++) for (let i = -q * an; i <= q * an; i++) { const d = Math.hypot(i / an, j) / r; if (d <= 1 || d > 1.7) continue; const u = o.luz * (1.7 - d) * 0.62 + (z_bay(Math.round(x + i), Math.round(y + j)) - 0.5) * 0.12; if (u > 0.05) { const X = Math.round(x + i), Y = Math.round(y + j); if (X >= 0 && X < 320 && Y >= 0 && Y < 180) R.pset(X, Y, z_mez(R.pget(X, Y), C.oroL, Math.min(0.6, u))); } } }
  if (o.sombra) for (let j = -r; j <= r; j++) for (let i = -rx; i <= rx; i++) if (Math.hypot(i / an, j) <= r) { const X = Math.round(x + i + o.sombra[0]), Y = Math.round(y + j + o.sombra[1]); if (X >= 0 && X < 320 && Y >= 0 && Y < 180) R.pset(X, Y, z_mez(R.pget(X, Y), osc, 0.4)); }
  const b0 = ((t * 0.32) % 1.6) * 2.6 - 1.4;
  for (let j = -Math.ceil(r); j <= r; j++) for (let i = -Math.ceil(rx); i <= rx; i++) {
    const X = i / an, d = Math.hypot(X, j) / r; if (d > 1.02) continue;
    const a = Math.atan2(j, X) - g, ca = Math.cos(a) * d, sa = Math.sin(a) * d, luz = (-X - j) / (r * 1.5);   // la luz, arriba a la izquierda
    let v = 0.52 + luz * 0.2;   // 0 sombra … 1 brillo
    const s8 = Math.abs(((a / (Math.PI / 4)) % 1 + 1.5) % 1 - 0.5);   // 0 en el eje de cada rayo, 0,5 entre dos
    if (d > 0.95) v = 0.02; else if (d > 0.86) v += Math.floor(a * Math.max(4, r / 2.4)) % 2 ? 0.2 : -0.24;   // el canto y las cuentas
    else if (d > 0.82) v = 0.1;
    else if (d > 0.5) { const p = (d - 0.5) / 0.32, borde = 0.42 * (1 - p); if (s8 < borde) v += s8 > borde - 0.07 ? -0.3 : 0.24; else { v -= 0.16; if (r >= 14 && Math.sin(a * 16) * Math.cos(d * r * 0.9) > 0.55) v += 0.2; } }   // los rayos y las figuras de entre los rayos
    else if (d > 0.45) v = 0.08; else if (d > 0.36) v += Math.floor(a * 5) % 2 ? 0.22 : -0.14;   // el anillo de puntos
    else if (d > 0.325) v = 0.12;
    else if (r >= 11) {   // la cara: la frente con su banda, los ojos cerrados, la nariz y la boca
      const u = ca / 0.325, w = sa / 0.325; v += 0.16;
      if (Math.abs(w + 0.12) < 0.1 && Math.abs(Math.abs(u) - 0.42) < 0.24) v = 0.08; if (Math.abs(u) < 0.1 && w > -0.1 && w < 0.32) v = 0.36; if (Math.abs(w - 0.55) < 0.09 && Math.abs(u) < 0.34) v = 0.1; if (w < -0.52 && w > -0.64) v = 0.2;
    } else v += 0.2;
    if (o.brillo) { const q = Math.abs((X + j * 0.6) / r - b0); if (q < 0.16) v += o.brillo * (0.16 - q) * 3.4; }
    v += (z_bay(Math.round(x + i), Math.round(y + j)) - 0.5) * 0.12;
    const c = v > 0.92 ? C.oroLL : v > 0.68 ? C.oroL : v > 0.4 ? C.oro : v > 0.16 ? C.oroS : C.oroSS;
    R.pset(Math.round(x + i), Math.round(y + j), f(c));
  }
  return { izq: Math.round(x - rx), der: Math.round(x + rx), arriba: Math.round(y - r), abajo: Math.round(y + r) };
}
// barraOro(R, x, y, w, t, o): LA BARRA DE ORO, SIEMPRE ESTA: fundida a mano, un poco curva, de canto redondeado, con su centro en (x, y) y w de largo (de 8 a 150; el alto es w × 0,2, o.alto lo cambia). o.ang, en radianes; o.lodo
//   0–1: cuánto lodo la tapa (a manchas); o.apaga 0–1 la oscurece; o.brillo 0–1: el destello que la recorre; o.curva (1). Devuelve los dos extremos [[x, y], [x, y]].
export function barraOro(R, x, y, w, t, o = {}) {
  const A = o.alto ?? Math.max(3, w * 0.2), g = o.ang ?? 0, cg = Math.cos(g), sg = Math.sin(g), ap = o.apaga ?? 0, cu = (o.curva ?? 1) * w * 0.035, m = Math.ceil(w / 2 + A), b0 = ((t * 0.45) % 1.7) * 1.6 - 0.8;
  for (let j = -m; j <= m; j++) for (let i = -m; i <= m; i++) {
    const u = i * cg + j * sg, v0 = -i * sg + j * cg, q = u / (w / 2); if (Math.abs(q) > 1) continue;
    const v = (v0 - cu * (q * q * 2 - 1)) / (A / 2), punta = Math.abs(u) > w / 2 - A * 0.4 ? Math.sqrt(Math.max(0, 1 - Math.pow((Math.abs(u) - (w / 2 - A * 0.4)) / (A * 0.4), 2))) * 0.35 + 0.65 : 1;
    if (Math.abs(v) > punta) continue;
    const X = Math.round(x + i), Y = Math.round(y + j), filo = Math.abs(v) > punta - 2.1 / A || Math.abs(u) > w / 2 - 1.05;
    let l = v < -0.35 ? 0.86 : v < 0.25 ? 0.56 : 0.28; l += (h(Math.round(u / Math.max(1, w / 26)), Math.round(v * 2), 640) - 0.5) * 0.24 + (z_bay(X, Y) - 0.5) * 0.14; if (o.brillo && Math.abs(q - v * 0.2 - b0) < 0.12) l += o.brillo * 0.6;
    let c = filo && w > 9 ? C.oroSS : l > 0.95 ? C.oroLL : l > 0.7 ? C.oroL : l > 0.38 ? C.oro : C.oroS;
    if (o.lodo && h(Math.floor((u + 200) / Math.max(1, w / 20)), Math.floor((v + 3) * 2.4), 641) < o.lodo) c = l > 0.6 ? C.lodoL : l > 0.35 ? C.lodo : C.lodoS;
    if (ap) c = z_mez(c, C.noche1, ap);
    R.pset(X, Y, c);
  }
  return [[Math.round(x - cg * w / 2), Math.round(y - sg * w / 2)], [Math.round(x + cg * w / 2), Math.round(y + sg * w / 2)]];
}
// lluvia(R, t, o): LA LLOVIZNA de la noche de la huida, encima de todo (también de los personajes): o.fuerza 0–1 (0,5), o.y1 (180): hasta dónde cae; tres distancias, inclinada
export function lluvia(R, t, o = {}) {
  const n = Math.round(150 * (o.fuerza ?? 0.5)), y1 = o.y1 ?? 180;
  for (let k = 0; k < n; k++) { const z = k % 3, v = 130 + z * 70 + h(k, 3, 650) * 40, L = 2 + z * 2, x0 = h(k, 1, 650) * 360, y = (h(k, 2, 650) * (y1 + 20) + t * v) % (y1 + 20) - 10, x = (x0 - (y + t * v * 0.02) * 0.18 + 400) % 360 - 20;
    for (let i = 0; i < L; i++) { const X = Math.round(x - i * 0.18), Y = Math.round(y + i); if (X < 0 || X > 319 || Y < 0 || Y >= y1) continue; R.pset(X, Y, z_mez(R.pget(X, Y), C.gota, 0.22 + z * 0.12)); } }
}
// simbolo(R, x, y, s, t, o): EL SÍMBOLO DE LA ROCA, SIEMPRE ESTE: tallado, con su centro en (x, y): un círculo abierto por abajo con una línea que baja dentro de otra curva; s, el tamaño (1 = 16 px de ancho). o.luz 0–1: brilla (para quien lo mira);
//   sin luz, es una talla clara y vieja con su sombra.
export function simbolo(R, x, y, s, t, o = {}) {
  const l = o.luz ?? 0, P = [], add = (a, b) => P.push([Math.round(x + a * s), Math.round(y + b * s)]);
  for (let a = 0.6; a < Math.PI * 2 - 0.6; a += 0.12 / Math.max(1, s)) add(Math.sin(a + Math.PI) * -7 * 1, -Math.cos(a + Math.PI) * 7 - 3);
  for (let b = -6; b <= 9; b += 0.5 / s) add(0, b);
  for (let a = -1.1; a <= 1.1; a += 0.12 / Math.max(1, s)) add(Math.sin(a) * 9, Math.cos(a) * 7 + 3);
  for (const [a, b] of P) { R.pset(a + 1, b + 1, C.rocaSS); if (s >= 1.5) R.pset(a + 1, b, C.rocaSS); }
  for (const [a, b] of P) { const c = l ? z_mez(C.crema, C.luz, l * (0.6 + 0.4 * Math.sin(t * 3))) : C.crema; R.pset(a, b, c); if (s >= 1.5) R.pset(a, b + 1, c); }
}

// ── Esqueletos (los sustituye el decorado de verdad) ────────────────────────────────────────────────────────────
// relleno provisional: un degradado tramado con los dos colores de la vista y la línea de suelo punteada
const provisional = (R, t, c0, c1) => { for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, (y / 180 + h(x >> 2, y >> 2) * 0.15) > 0.55 ? c1 : c0); };
// V = { encuadre: { camara: { col: ['#…', '#…'], geo: {…} } } }: pinta la vista pedida (o la general del encuadre, o la del encuadre por omisión) y devuelve
// { encuadre, camara, suelo, libre, …geo }
function esqueleto(R, t, V, o, encDef) {
  const enc = V[o.encuadre] ? o.encuadre : encDef, cam = o.camara ?? 'general', v = V[enc][cam] ?? V[enc].general;
  provisional(R, t, hex(v.col[0]), hex(v.col[1]));
  const g = { suelo: 156, libre: [40, 260], ...v.geo };
  if (g.suelo < 180) for (let x = 0; x < 320; x += 4) R.pset(x, g.suelo, hex('#ffffff'));
  return { encuadre: enc, camara: cam, ...g };
}
const V1 = (a, b, suelo = 156) => ({ col: [a, b], geo: { suelo } });

// ── A · La montaña de oro, la fragua y el final; y el patio de los orfebres ─────────────────────────────────────
// oro(R, t, o): pinta los 320 × 180 y devuelve { encuadre, camara, suelo, libre, …geometría }. o.encuadre:
//   'montana' (por omisión): EL PRIMER PLANO DEL EPISODIO Y LA MINIATURA. De noche, con llovizna: UNA MONTAÑA DE ORO (x 120–318, cima en y 34) de joyas, collares, discos, máscaras de mosaico, vasos y BARRAS, coronada por EL SOL DE ORO
//     (T.solOro, r 30, inclinado) y que SE VA HUNDIENDO en el agua oscura del lago: o.hunde 0–1 (0): baja, el agua sube por ella con un borde de espuma y luz, y sueltan barras que resbalan (o.resbala 0–1: una barra grande que cae desde la cima, salpica y deja
//     un aro de luz en el agua). El oro alumbra: reflejo cálido y tembloroso en el agua, vapor dorado, chispas. Al fondo, muy en azul, las siluetas de la ciudad del lago con antorchas. A la izquierda (x 6–120) sitio para MOCTEZUMA ENORME (figura() ×4, suelo 196: se ve de la rodilla
//     para arriba, con el penacho entero dentro del cuadro) con el agua por delante; el oro le da en la cara desde la derecha. Se tiene que leer a 168 px de ancho.
//   'fragua': UNA FRAGUA VISTA DE LADO donde el oro se vuelve a fundir: el horno de ladrillo con la boca encendida a la izquierda (x 10–80), el crisol que vierte (o.vierte 0–1) un hilo de oro en un molde sobre la mesa de piedra (x 130–210, y 118), y un estante con cosas de oro de muchas épocas que esperan turno
//     (un broche, una copa, monedas, una cruz, un reloj de bolsillo); chispas, humo, herramientas colgadas; suelo 160; quien funde va en x 95 y Atom en x 235.
//   'metamorfosis': UNA MESA LARGA QUE CRUZA CUATRO ÉPOCAS, de lado: o.paso 0–3 (0): la cámara ya la mueve la función (todo se desliza hacia la izquierda de una época a otra): 0, LA BARRA (T.barraOro, 60 px) sobre una mesa de madera basta con un farol, 1521; 1, se deshace y queda UN MONTÓN DE MONEDAS (cada una de 9 px, con una cruz
//     sin letras) bajo una balanza colonial, tapete verde; 2, las monedas se juntan y son UNA CADENA de eslabones gordos (70 px de largo) en un joyero de terciopelo del siglo XIX, con lámpara de petróleo; 3, la cadena es UN ANILLO grande (34 px) en un expositor de hoy con luz blanca. El cambio de una cosa en otra pasa a la
//     vista: se calienta, brilla, gotea y se vuelve a formar. Las manos las pone la escena (devuelve mano, el punto donde cogen cada cosa en cada paso, y centro).
//   'tres': EL FINAL: el cuadro partido en tres ventanas altas con marco de oro (x 8–104, 112–208, 216–312; y 22–172): 1, las calles de México en corte con un brillo en el lodo; 2, la laguna de Utah con la pared roja; 3, una mano (la canónica, grande) con un anillo. o.luz [a, b, c] 0–1: cuál brilla en cada momento (las otras
//     se quedan en penumbra); cada ventana viva: gente arriba, un perro que nada, el anillo que destella. Sin personajes, salvo Atom pequeño delante (x 150–170, suelo 178).
// oroDelante(R, t, o): 'montana': el agua de delante, con el reflejo del oro, que tapa a Moctezuma por debajo de y 168; 'fragua': la mesa y el molde.
export function oro(R, t, o = {}) { return esqueleto(R, t, V_ORO, o, 'montana'); }
const V_ORO = { montana: { general: V1('#14263c', '#f6bc36', 178) }, fragua: { general: V1('#5e3a20', '#c8482a', 160) }, metamorfosis: { general: V1('#38220f', '#c47e1e', 150) }, tres: { general: V1('#f6bc36', '#14263c', 178) } };
export function oroDelante(R, t, o = {}) {}
// orfebres(R, t, o): EL PATIO DE LOS ORFEBRES del palacio, de día: muros de cal blanca con franja roja, un toldo de petate, hornos redondos de barro con la boca encendida, sopladores de caña, moldes de piedra, canastas. o.encuadre:
//   'patio': de tres cuartos: tres petates en el suelo llenos de adornos (máscaras de mosaico, pectorales, plumas), y las plumas y la piedra que se apartan en un montón y el oro en otro; o.dias 0–3 (0): pasan los días (la sombra del toldo gira y el montón de oro crece); orfebres pequeños de fondo; los de delante, en x 90 y 200, suelo 160.
//   'crisol': MÁS CERCA: UN CRISOL DE BARRO GRANDE (x 110–210, y 78–150) al rojo sobre las brasas, con el oro líquido que se mueve y alumbra las caras; o.pajaro 0–1 (0): UN PÁJARO DE ORO con las alas abiertas (48 px, precioso, con filigrana) baja, entra y se derrite (0 entero, encima; 1 ya es líquido); quienes miran, a los dos lados
//     (x 62 y 246, suelo 162).
//   'barras': LA MESA DE PIEDRA BAJA del patio al atardecer: a la izquierda, el montón de joyas que baja (o.joyas 1→0); en el centro, una rejilla de moldes de los que sale una barra tras otra; a la derecha, LA PILA DE BARRAS que sube (o.barras 0–14, con T.barraOro de 34 px); y detrás, una caja abierta con cuatro joyas enteras (las más finas); suelo 164.
// orfebresDelante(R, t, o): el borde de los petates y las canastas de primer término ('patio'), las brasas y el humo ('crisol'), la mesa ('barras').
export function orfebres(R, t, o = {}) { return esqueleto(R, t, V_ORFEBRES, o, 'patio'); }
const V_ORFEBRES = { patio: { general: V1('#f2ead8', '#d8b46c', 160) }, crisol: { general: V1('#5e3a20', '#ff9a3a', 162) }, barras: { general: V1('#f8c070', '#a89a88', 164) } };
export function orfebresDelante(R, t, o = {}) {}

// ── B · La ciudad del lago, de lejos; y los mapas ────────────────────────────────────────────────────────────────
// ciudad(R, t, o): TENOCHTITLAN VISTA DE LEJOS (ver la cabecera). o.encuadre:
//   'lago': DESDE UNA LOMA: la ciudad blanca en medio del lago, con el gran templo en el centro, las tres calzadas, las chinampas, decenas de canoas que van y vienen, garzas que cruzan y los dos volcanes detrás; en primer término, magueyes y un nopal (x 0–70 y 270–319), con un sitio llano para un personaje (x 40–110, suelo 166).
//     o.hora: 'dia' (por omisión) | 'tarde' (cielo rojo, columnas de humo y antorchas que se encienden: o.humo 0–1). o.hoy 0–1 (0): LA CIUDAD DE MÉXICO DE HOY aparece encima en líneas de luz (la torre alta con antena, el palacio de la cúpula, edificios) en el mismo sitio, y se va.
//   'cerco': LA CIUDAD ENTERA RODEA EL PALACIO, de noche y desde arriba: el palacio blanco en el centro (x 100–220, y 62–130) con las puertas cerradas, y por todas las calles, los canales y las azoteas llegan antorchas: o.cierra 0–1 (0): de pocas a cientos, que cierran el aro y lo dejan dentro. Caracolas y tambores se ven, no se oyen: siluetas pequeñas que soplan y golpean.
//   'canoas': EL LAGO DE NOCHE A RAS DE AGUA, con llovizna y neblina: o.llegan 0–1 (0): de la neblina salen, por los dos lados y desde el fondo, canoas con antorchas y siluetas de remeros, de pequeñas a grandes, hasta llenar el lago; la calzada al centro, fina, con la fila de cascos que brillan; las luces, reflejadas en el agua.
//   'caida': LA CIUDAD CALLADA (1521): amanecer gris y rosa, casas vacías, humo fino a lo lejos, canoas amarradas, un perro solo no: una garza en una azotea; una terraza en primer término (suelo 162) donde está Cortés (x 90–120).
//   'siglos': LOS SIGLOS PASAN SOBRE EL LAGO: la misma vista, de lado y en corte bajo: o.paso 0–1 (0): el lago baja y se seca, los canales se vuelven calles de tierra, salen iglesias y casas de teja, luego edificios, tranvías, coches y la ciudad de 1981 con su torre; abajo, en el corte (y 140–180), queda la capa de lodo oscuro con un
//     brillito que nadie ve (x 170, y 166). El cielo, con nubes deprisa y días y noches muy suaves.
// ciudadDelante(R, t, o): los magueyes ('lago'), las proas de las canoas más cercanas ('canoas'), el pretil de la terraza ('caida').
export function ciudad(R, t, o = {}) { return esqueleto(R, t, V_CIUDAD, o, 'lago'); }
const V_CIUDAD = { lago: { general: V1('#84c6ec', '#2f98a4', 166) }, cerco: { general: V1('#0c1626', '#ff9a3a', 180) }, canoas: { general: V1('#1e3c54', '#0c1626', 180) }, caida: { general: V1('#e89a8a', '#c4b49a', 162) }, siglos: { general: V1('#84c6ec', '#6e5a44', 138) } };
export function ciudadDelante(R, t, o = {}) {}
// mapa(R, t, o): MAPAS PINTADOS, sin una letra: papel de amate con fibras, dobleces y tinta de color. o.encuadre:
//   'huida': LA CIUDAD Y SUS CALZADAS en un plano pintado como los códices (el lago en ondas azules, casas, el templo): o.ruta 0–1 (0): una fila de huellitas rojas de pies sale del palacio (x 176, y 84) hacia el oeste (izquierda) por la calzada y cruza canales; o.punto 0–1 (0): en uno de ellos (x 96, y 92) se enciende un punto de oro con aros. Devuelve puntos.
//   'norte': DE MÉXICO A UTAH: el mapa en relieve de Norteamérica (montañas, desiertos, el golfo), con la ciudad del lago abajo (x 214, y 150) y una pared roja arriba a la izquierda (x 92, y 44); o.ruta 0–1 (0): la línea de puntos va subiendo por sierras y desiertos; Atom camina por ella (devuelve ruta(f) → [x, y]).
//   'mundo': EL PLANISFERIO en relieve, de noche: o.luces 0–1 (0): se encienden cientos de brillitos de oro por todas las ciudades del mundo, muchos en México, Europa, India y Estados Unidos, y laten; barcos y aviones diminutos que llevan brillos de un sitio a otro. Con las costas de verdad (T.TIERRA y equirect, que ya se importan).
export function mapa(R, t, o = {}) { return esqueleto(R, t, V_MAPA, o, 'huida'); }
const V_MAPA = { huida: { general: V1('#d8b46c', '#2f98a4', 180) }, norte: { general: V1('#dcae74', '#8aa07a', 180) }, mundo: { general: V1('#0c1626', '#1e3c54', 180) } };

// ── C · La llegada, la fiesta y la terraza; y la costa ───────────────────────────────────────────────────────────
// llegada(R, t, o). o.encuadre:
//   'calzada': cámara 'general': LA CALZADA ANCHA de piedra que entra en la ciudad, en perspectiva hacia el gran templo, con el lago a los dos lados, canoas llenas de gente que mira y saluda, gente en las azoteas, flores en el suelo y banderas de plumas; Cortés y los suyos caminan por el centro (suelo 162 cerca, 120 lejos; devuelve suelo(f)). Cámara 'cerca': LA COLUMNA DE LADO,
//     a la altura de los ojos: el pretil bajo de la calzada, el agua y los volcanes detrás; por el fondo pasan de izquierda a derecha y sin parar filas de cascos y estandartes y, detrás, cientos de aliados con sus escudos y banderas blancas y rojas (de 10 px, pintados por la función); delante caben cuatro personajes en marcha (suelo 160) y un caballo.
//   'fiesta': LA PLAZA DEL GRAN TEMPLO EN FIESTA, de día: guirnaldas de flores, dos tambores grandes de madera (uno en pie, x 70, y 100–150; otro tumbado, x 120), incienso, danzantes de fondo en rueda con plumas (o.baila 1→0: se van parando), y al fondo LA PUERTA de la plaza con sus dos hojas: o.cierra 0–1 (0): se cierran despacio, y la sombra avanza por el suelo; las flores caen.
//     Nada más. Un capitán español va en x 240, suelo 158; los soldados, junto a la puerta.
//   'terraza': UNA AZOTEA JUNTO AL AGUA (1521), al atardecer: el pretil blanco con un trozo roto, el lago ancho y rosa detrás con una canoa vacía, los volcanes; sitio para Cuauhtémoc de pie en el centro (x 150, suelo 160) y un soldado a cada lado (x 112 y 190); el dedo señala el agua a la derecha, donde unas ondas se abren solas (o.onda 0–1).
// llegadaDelante(R, t, o): las cabezas y las flores de la gente de primer término ('calzada'), las guirnaldas ('fiesta').
export function llegada(R, t, o = {}) { return esqueleto(R, t, V_LLEGADA, o, 'calzada'); }
const V_LLEGADA = { calzada: { general: V1('#84c6ec', '#cabdaa', 162), cerca: V1('#66c4c0', '#a89a88', 160) }, fiesta: { general: V1('#f2ead8', '#c2412e', 158) }, terraza: { general: V1('#d8684e', '#c4b49a', 160) } };
export function llegadaDelante(R, t, o = {}) {}
// costa(R, t, o): LA PLAYA DE VERACRUZ: arena clara, palmeras, médanos, toldos de vela, baúles, y los barcos de tres palos anclados. o.encuadre:
//   'regalos': cámara 'general': EL CAMPAMENTO: Cortés bajo un toldo (x 210–230, suelo 158) y los enviados delante con petates abiertos llenos de regalos (mantas, plumas, collares; x 90–170), porteadores que siguen llegando por la derecha no: por la izquierda, los barcos detrás. Cámara 'cerca': EL SOL SE DESTAPA: sobre un petate, tapado con una manta de algodón,
//     EL SOL DE ORO (T.solOro, r 42, en x 176, y 96, de pie apoyado en un bastidor de madera): o.destapa 0–1 (0): la manta cae y el sol llena de luz el toldo y las caras; los enviados a la izquierda (x 60 y 92, suelo 160), Cortés a la derecha (x 262, suelo 160). Devuelve sol.
//   'barcos': LOS BARCOS EN LA BAHÍA, con la escalera de cuerda lista y un marinero pequeño que espera con la mano en el timón y se aburre: Cortés (x 110, suelo 158) les da la espalda; a la derecha, una rampa de arena por la que puede rodar el sol (devuelve rampa(f) → [x, y], de x 210, y 96 a x 60, y 150, para el gag de Atom).
//   'cuba': LOS QUE LLEGAN DE CUBA (1520): más barcos, botes en la orilla, hombres con sombrero que desembarcan y hacen fila; un barril hace de mesa (x 150–172, y 126–158) con cadenas de oro encima que brillan; Cortés detrás del barril (x 176, suelo 156) y los de Cuba delante (x 70–130, suelo 160); atardecer.
// costaDelante(R, t, o): la esquina del toldo y un baúl ('regalos'), el barril con las cadenas ('cuba'), hierbas de la duna.
export function costa(R, t, o = {}) { return esqueleto(R, t, V_COSTA, o, 'regalos'); }
const V_COSTA = { regalos: { general: V1('#84c6ec', '#f4d8a4', 158), cerca: V1('#f4ecd8', '#d8b46c', 160) }, barcos: { general: V1('#84c6ec', '#2f98a4', 158) }, cuba: { general: V1('#f8c070', '#dcae74', 160) } };
export function costaDelante(R, t, o = {}) {}

// ── D · La pared tapada ──────────────────────────────────────────────────────────────────────────────────────────
// palacio(R, t, o): UN SALÓN DEL PALACIO DEL PADRE DE MOCTEZUMA (ver la cabecera), siempre el mismo: la pared del fondo blanca y muy lisa, el zócalo rojo, vigas de cedro, un brasero, un petate enrollado, dos pilares pintados con greca. LA PUERTA TAPADA está siempre en el mismo sitio de la pared (en la general, x 150–200, y 62–142). o.encuadre:
//   'pared': cámara 'general': el salón de frente y de día, con luz que entra por la izquierda; los soldados buscan sitio con un altar de madera en brazos (lo lleva la escena; T.d_altar, exportada: un altarcito plegable con una cruz, 26 px) y miden la pared; suelo 158 (x 40–280); o.traza 0–1 (0): el borde de la puerta tapada se insinúa apenas, un tono más oscuro. Cámara 'cerca': DE TRES CUARTOS, CON LA PARED QUE SE VA HACIA LA DERECHA:
//     se ve la cal con sus brochazos y sus grietitas; Yáñez a la izquierda (x 120, suelo 162) pasa la mano y da golpecitos en x 150–170, y 118–130; o.hueco 0–1 (0): con cada golpe, aros de polvo y un temblor en la cal que deja ver, un instante, que detrás está vacío.
//   'borde': LA PARED LLENA EL CUADRO, vista de frente y muy cerca: la cal con sus texturas y sombras rasantes de una vela; o.sigue 0–1 (0): un dedo (la escena pone T.mano; devuelve punta) sigue el contorno de la puerta, y por donde pasa se abre una raya fina por la que se escapa un hilo de luz de oro y polvo.
//   'tapia': cámara 'general': LA MISMA PARED, AÑOS ATRÁS Y DE NOCHE, en sepia azulada, con una lámpara de aceite en el suelo: la puerta a medio tapar con piedras: o.tapa 0–1 (0): las hiladas suben, la mezcla las cubre y alguien la alisa hasta que no se nota nada; dentro, por lo que queda abierto, el brillo del oro que se va; quienes trabajan, x 120 y 226, suelo 158 (los pone la escena). Cámara 'cerca': LA SEGUNDA VEZ QUE LA TAPAN: los soldados la cierran de prisa,
//     de lado y con antorcha: la pared con mezcla fresca a la derecha (x 170–300), una cubeta, una llana; o.sombrero 0–1 (0): en la mezcla queda el bulto del sombrero de Atom con el ala fuera (x 214, y 84). Atom va en x 150, suelo 162.
//   'hueco': LA ABREN EN SECRETO, de noche: un boquete de bordes rotos en la pared (x 118–206, y 56–150), cascotes en el suelo y polvo; o.abre 0–1 (0): de una piedra que cae a un hueco por el que cabe una persona; y del hueco SALE UNA LUZ DE ORO que lo cruza todo en haces y dibuja en el suelo y en el techo; los que miran son siluetas (x 70, 92 y 246, suelo 160).
// palacioDelante(R, t, o): el pilar de primer término ('pared'), la cubeta y las piedras ('tapia'), los cascotes y el polvo ('hueco').
export function palacio(R, t, o = {}) { return esqueleto(R, t, V_PALACIO, o, 'pared'); }
const V_PALACIO = { pared: { general: V1('#5e3a20', '#f2ead8', 158), cerca: V1('#f2ead8', '#c4b49a', 162) }, borde: { general: V1('#f2ead8', '#c4b49a', 180) }, tapia: { general: V1('#14263c', '#a89a88', 158), cerca: V1('#38220f', '#c4b49a', 162) }, hueco: { general: V1('#14263c', '#f6bc36', 160) } };
export function palacioDelante(R, t, o = {}) {}

// ── E · Los otros cuartos del palacio ────────────────────────────────────────────────────────────────────────────
// aposentos(R, t, o): el mismo palacio (cal blanca, zócalo rojo, vigas de cedro, petates, braseros). o.encuadre:
//   'porton': EL PORTÓN DEL PALACIO POR FUERA, de noche y con llovizna: el muro blanco alto, la puerta ancha entreabierta (x 60–110, y 70–150) con una rendija de luz, el camino empedrado mojado que brilla y va hacia la derecha, casas oscuras, un perro mexicano sin pelo que duerme en un umbral (levanta una oreja con o.oreja 0–1); por él salen de puntitas los soldados cargados (suelo 160, de x 100 a x 300).
//   'patio': EL PATIO GRANDE DEL PALACIO, de día: pilares pintados, un estanque cuadrado con flores, aves de colores en jaulas de carrizo, sirvientes pequeños con canastas y flores, cortinas que se mueven; Moctezuma enseña la casa (x 120, suelo 158) y Cortés mira (x 190).
//   'aposento': cámara 'general': EL CUARTO DONDE LO TIENEN: el asiento bajo de palma con respaldo (icpalli, x 146–176, asiento y 140) sobre una estera, una ventana alta con un haz de luz, cojines, una mesa baja con chocolate espumoso y flores, y la única puerta con guardias (x 92 y 236, suelo 158); el rey, sentado o de pie, en x 160. Cámara 'cerca': LA ENTREGA: detrás, la pared tapada al fondo del pasillo,
//     vista por una puerta (x 214–262, y 50–134); delante, canastas con el tesoro ya fuera; Moctezuma a la izquierda (x 96, suelo 162) señala hacia allá; los soldados en fila a la derecha (x 176–286, suelo 164) se miran los zapatos.
//   'cocina': LOS QUE ESTÁN ENCERRADOS: una cocina de humo del palacio: el fogón de tres piedras apagado, cántaros vacíos boca abajo, una olla enorme (x 136–184, y 108–150) con un hilo de nada, una mazorca pelada, un ratón que se va con su maletita; por la ventana, el resplandor de las antorchas de fuera que se mueve en el techo; soldados alrededor de la olla (x 108, 210, suelo 160).
//   'trono': EL TRONO VACÍO: el icpalli de Moctezuma en el centro, de frente, sobre su estera y dos escalones, con EL PENACHO DE QUETZAL encima, grande (76 px de ancho; T.e_penacho, exportada), una cortina blanca que respira, incienso que se apaga y pétalos en el suelo; luz gris de ventana. A los lados, dos grupos que no se miran: españoles (x 50–80) y mexicas (x 240–275), suelo 160.
//   'medianoche': EL PATIO A MEDIANOCHE: la luna entre nubes, el estanque con gotas, dos caballos cargados con cajas y mantas (los pinta la función; mueven las orejas y el rabo) y a un lado un montón apartado con un estandarte rojo (lo del rey, x 40–90); Cortés da órdenes con la mano (x 160, suelo 160) a la luz de un farol tapado.
// aposentosDelante(R, t, o): la jamba ('aposento' cerca), la olla ('cocina'), los escalones y el incienso ('trono'), el pescuezo del caballo de delante ('medianoche').
export function aposentos(R, t, o = {}) { return esqueleto(R, t, V_APOSENTOS, o, 'patio'); }
const V_APOSENTOS = { porton: { general: V1('#0c1626', '#5e4a3a', 160) }, patio: { general: V1('#84c6ec', '#f2ead8', 158) }, aposento: { general: V1('#c4b49a', '#d8b46c', 158), cerca: V1('#f2ead8', '#a4803e', 162) }, cocina: { general: V1('#38220f', '#766a5c', 160) }, trono: { general: V1('#c4b49a', '#766a5c', 160) }, medianoche: { general: V1('#14263c', '#4a4038', 160) } };
export function aposentosDelante(R, t, o = {}) {}

// ── F · El cuarto del tesoro; y el escritorio de Bernal ──────────────────────────────────────────────────────────
// tesoro(R, t, o): EL CUARTO ESCONDIDO: paredes de cal, techo de vigas, sin ventanas, LLENO hasta media pared: láminas de oro apiladas, vasos, collares, pectorales, máscaras de mosaico de turquesa, discos, plumas de quetzal, cajas de cedro abiertas, y todo devuelve la luz de la antorcha en puntos que se mueven por el techo. o.encuadre:
//   'cuarto': cámara 'general': LA REVELACIÓN: el cuarto entero de frente, desde la puerta, con el oro que sube hasta los lados y un pasillo en el centro (suelo 160, x 120–200); o.luz 0–1 (1): de oscuro a encendido, de abajo arriba, cuando entra la antorcha. Cámara 'cerca': DESDE LO ALTO DE UN MONTÓN, con el oro en primer término y el cuarto detrás: el montón (x 60–260, y 100–180) se mueve:
//     o.bulto 0–1 (0): algo sube por debajo, y sale Atom lleno de collares (devuelve bulto [x, y]).
//   'umbral': DESDE DENTRO DEL CUARTO, mirando hacia el boquete: el hueco roto en el centro (x 104–216, y 40–150) con el salón a oscuras detrás; quien se asoma es de medio cuadro (figura() ×2, x 130, suelo 172) y el oro de primer término, desenfocado y grande, a los lados.
//   'reparto': cámara 'general': LA NOCHE DEL REPARTO: el mismo cuarto medio vacío, con BARRAS en el suelo en un montón ancho (x 90–230, y 118–158), antorchas y cajas volcadas; Cortés a la izquierda (x 60, suelo 160) abre los brazos y los soldados se lanzan (x 240–300); o.queda 1→0 (1): el montón baja. Cámara 'cerca': A RAS DE SUELO: el montón de barras enorme en primer término a la derecha, botas, un casco boca arriba que hace de
//     canasta, un saco; los de Cuba se atiborran (x 90 y 160, suelo 164).
// tesoroDelante(R, t, o): el oro de primer término de cada encuadre, que tapa los pies.
export function tesoro(R, t, o = {}) { return esqueleto(R, t, V_TESORO, o, 'cuarto'); }
const V_TESORO = { cuarto: { general: V1('#38220f', '#f6bc36', 160), cerca: V1('#7a4614', '#f6bc36', 176) }, umbral: { general: V1('#14263c', '#c47e1e', 172) }, reparto: { general: V1('#5e3a20', '#c47e1e', 160), cerca: V1('#38220f', '#f6bc36', 164) } };
export function tesoroDelante(R, t, o = {}) {}
// escritorio(R, t, o): BERNAL DÍAZ DE VIEJO, EN SU CASA DE GUATEMALA (hacia 1568): un cuarto encalado con techo de teja y vigas, una mesa de madera (x 110–230, y 122–160) con papeles, tintero y una vela; por la ventana (x 20–78, y 40–104), un volcán, un patio con naranjos y lluvia de tarde; en la pared cuelga su casco viejo, con un nido dentro, y un gato en el alféizar; él va
//   detrás de la mesa (x 160, suelo 158, asoma de cintura para arriba); o.dibuja 0–1 (0): del papel sale, en tinta de oro, el dibujo del cuarto del tesoro que crece sobre la mesa como humo. escritorioDelante: la mesa con todo.
export function escritorio(R, t, o = {}) { return esqueleto(R, t, V_ESCRITORIO, o, 'casa'); }
const V_ESCRITORIO = { casa: { general: V1('#f2ead8', '#8e5c34', 158) } };
export function escritorioDelante(R, t, o = {}) {}

// ── G · Bruselas, el mar y la casa de Cortés ─────────────────────────────────────────────────────────────────────
// bruselas(R, t, o). o.encuadre:
//   'salon': cámara 'general': EL SALÓN DEL PALACIO DE BRUSELAS (1520): alto, de piedra gris, con ventanales de vidrio emplomado por donde entra luz de agosto en haces con motas, vigas pintadas, tapices de bosques, suelo de baldosas en damero, dos perros galgos echados; al fondo, sobre una tela roja, EL SOL DE ORO (T.solOro, r 34, en x 196, y 74),
//     y a los lados escudos de plumas, un penacho, mantas y una mesa con vasijas; visitantes pequeños que miran; Durero entra por la izquierda (x 70, suelo 160). Cámara 'cerca': DE LADO Y MUY CERCA DEL SOL: el sol gigante (r 66) sale por la derecha del cuadro (centro x 268, y 92), con sus figuras y su destello, y alumbra a quien se acerca (figura() ×2 en x 120, suelo 174); detrás, desenfocado, el ventanal.
//     o.toca 0–1 (0): donde acerca el dedo, sale un aro de brillo que recorre el canto. Devuelve sol.
//   'taller': EL TALLER DEL PADRE DE DURERO en Núremberg (hacia 1480): un banco de orfebre con su mandil de cuero colgado para recoger limaduras, un hornito encendido, martillitos, copas a medio hacer, una ventana de culos de botella con tejados de punta; el niño se asoma al banco subido en un cajón (x 196, suelo 150) y el padre trabaja (x 120, suelo 158, detrás del banco); o.brilla 0–1: la copa que levanta el padre echa luz.
//   'vacio': EL MISMO SALÓN, SIN NADA, en invierno y al anochecer: la tela roja descolgada, y en la pared LA MARCA REDONDA Y MÁS CLARA donde estuvo el sol (r 34, el mismo sitio); un sirviente barre; nieve por la ventana; en el suelo, un aro de luz que se va apagando (o.apaga 0–1).
// bruselasDelante(R, t, o): el banco y su mandil ('taller'), la mesa de vasijas ('salon' general).
export function bruselas(R, t, o = {}) { return esqueleto(R, t, V_BRUSELAS, o, 'salon'); }
const V_BRUSELAS = { salon: { general: V1('#a8a294', '#a02a3a', 160), cerca: V1('#746e64', '#f6bc36', 174) }, taller: { general: V1('#5e3a20', '#a8d8e8', 158) }, vacio: { general: V1('#48443e', '#746e64', 160) } };
export function bruselasDelante(R, t, o = {}) {}
// mar(R, t, o). o.encuadre:
//   'barco': EL BARCO DEL REY CRUZA EL ATLÁNTICO: una nao de tres palos de perfil, grande (200 px), con las velas llenas y la cruz roja, que cabecea sobre olas de tres planos con espuma; en la cubierta, atado y tapado a medias con una lona, EL SOL DE ORO (r 20, x 168, y 92), que brilla por la rendija; delfines, gaviotas, nubes grandes; cubierta: suelo 112, x 120–230 (devuelve cubierta(t): la y que sube y baja).
//   'abordaje': LA CUBIERTA DEL BARCO DEL REY, con el barco del corsario pegado detrás (la vela oscura, ganchos y cuerdas, humo de cañón lejano): un arca abierta en el centro (x 140–196, y 116–152) de la que sale luz de oro; el corsario detrás del arca (x 168, suelo 146: asoma de cintura para arriba) y dos marineros del rey a los lados con cara de susto (x 80 y 250, suelo 160).
// marDelante(R, t, o): las olas de primer término y la borda ('barco'), el arca ('abordaje').
export function mar(R, t, o = {}) { return esqueleto(R, t, V_MAR, o, 'barco'); }
const V_MAR = { barco: { general: V1('#84c6ec', '#2c4a8c', 112) }, abordaje: { general: V1('#f8c070', '#8e5c34', 160) } };
export function marDelante(R, t, o = {}) {}
// casa(R, t, o): LA CASA BLANCA DE CORTÉS EN COYOACÁN (1521), la pared larga de cal y una puerta con ventana arriba. o.encuadre:
//   'noche': de noche, con luna y un farol: la pared ocupa x 60–319; los soldados escriben en ella con carbón y se ríen con la mano en la boca (x 110, 170 y 236, suelo 160); o.pinta 0–1 (0): van saliendo garabatos y dibujitos (una cara con barba y bolsas de oro en las mejillas, una montaña de barras, una corona al revés, un dedo): graciosos, y que no se lean como letras.
//   'manana': la misma pared, de frente y con el sol de la mañana, LLENA de dibujos; la ventana (x 206–250, y 40–84) se abre con o.abre 0–1 y se asoma Cortés en camisa; abajo, vecinos y soldados que miran a otro lado y silban (suelo 162); un cubo de cal con brocha en x 120: o.cal 0–1 (0): una franja recién encalada… con un dibujo nuevo encima.
export function casa(R, t, o = {}) { return esqueleto(R, t, V_CASA, o, 'noche'); }
const V_CASA = { noche: { general: V1('#14263c', '#8cb4bc', 160) }, manana: { general: V1('#84c6ec', '#fffaf0', 162) } };
export function casaDelante(R, t, o = {}) {}

// ── H · La calzada, la noche de la lluvia ────────────────────────────────────────────────────────────────────────
// calzada(R, t, o): LA NOCHE DE LA HUIDA (ver la cabecera), en la calzada de piedra que cruza el lago. La lluvia la añade la escena con T.lluvia, después de los personajes. o.encuadre:
//   'fila': cámara 'general': DE LADO Y DESDE EL AGUA: la calzada (y 118–142, de lado a lado) se refleja en el lago negro; la fila entera pasa de puntitas (suelo 118): la función pinta cascos, lanzas y bultos pequeños a lo lejos y deja sitio en x 60–260 para los personajes; casas oscuras detrás, una sola ventana encendida; cuatro cargan EL PUENTE DE MADERA (T.h_puente, exportada, 70 px). Cámara 'cerca': DE CERCA Y DE FRENTE: vienen hacia nosotros (figura() ×2, x 60 y 200, suelo 176), la calzada mojada
//     se va hacia el fondo con más cascos entre la neblina; el oro que asoma de la ropa echa brillitos en la piedra mojada.
//   'canal': UN CORTE EN LA CALZADA, de tres cuartos: el canal negro en medio (x 120–200) sin puente; a la izquierda los soldados que no saben cómo pasar (x 40–110, suelo 132), al otro lado los que ya cruzaron; canoas con guerreros y antorchas que se acercan por delante y por detrás (o.cerca 0–1); una barra que cae y hace un aro de luz (o.cae 0–1).
//   'puente': cámara 'general': EL PUENTE PUESTO: el mismo corte con las vigas de madera de lado a lado (x 112–208, y 128); pasan por encima los caballos y la gente (suelo 128); o.pone 0–1 (0): lo bajan con cuerdas y encaja. Cámara 'cerca': EL PUENTE SE PIERDE: desde el agua, en contrapicado: las vigas cruzan el cuadro en diagonal: o.ladea 0–1 (0): crujen, se ladean y se hunden con burbujas y tablas que flotan; arriba, en la orilla rota (suelo 96), los que venían detrás empujan
//     a los de delante; un casco rueda y cae.
//   'aguadora': cámara 'general': LA ORILLA DE UNA CHINAMPA, de noche: un muelle de tablas (x 30–130, suelo 156), casitas de carrizo, una canoa amarrada, juncos y ranas; la mujer llena el cántaro (x 90); al fondo, muy cerca, la calzada con la fila de cascos que brillan (y 92–104). Cámara 'cerca': LA ALARMA: por encima de la mujer (de espaldas a la casa, x 70, suelo 164), LAS AZOTEAS DE TODA LA CIUDAD: o.enciende 0–1 (0): antorchas que prenden una detrás de otra hasta el horizonte, siluetas con caracolas
//     que corren; el agua se llena de reflejos; el cántaro cae y rueda (o.cantaro 0–1).
// calzadaDelante(R, t, o): el agua de delante con reflejos y neblina ('fila', 'canal'), las vigas de delante ('puente'), los juncos ('aguadora').
export function calzada(R, t, o = {}) { return esqueleto(R, t, V_CALZADA, o, 'fila'); }
const V_CALZADA = { fila: { general: V1('#1e3c54', '#0c1626', 118), cerca: V1('#14263c', '#33607a', 176) }, canal: { general: V1('#1e3c54', '#0c1626', 132) }, puente: { general: V1('#33607a', '#5e3a20', 128), cerca: V1('#0c1626', '#5e3a20', 96) }, aguadora: { general: V1('#1e3c54', '#5a7256', 156), cerca: V1('#14263c', '#ff9a3a', 164) } };
export function calzadaDelante(R, t, o = {}) {}

// ── I · Debajo del agua ──────────────────────────────────────────────────────────────────────────────────────────
// agua(R, t, o): EL LAGO EN CORTE, la noche de la huida: arriba la superficie con la lluvia y las antorchas borrosas; agua verde azulada con haces, burbujas, plantas y peces blancos pequeños; abajo, el lodo. o.encuadre:
//   'corte': cámara 'general': la superficie en y 40, el fondo en y 158: UNA BARRA cae (o.cae 0–1: de la superficie al fondo, derecha, dejando una estela de burbujas y luz) y se clava en el lodo con una nube; arriba, unos pies en el borde de la calzada y una cara que se asoma en la superficie (solo la silueta). Cámara 'cerca': CERCA DEL FONDO: caen barras una detrás de otra (o.cuantas 0–12) y se clavan de punta en fila como si las plantaran; un collar baja en espiral, un casco llega
//     y se vuelve casa de un ajolote; cada una alumbra un poco.
//   'bajada': ATOM Y LA BOTELLA: el agua en vertical que corre hacia arriba (o.v, la velocidad), con peces que lo miran pasar; en el centro (x 150–180) baja Atom abrazado a una botella llena de oro; al final (o.fondo 0–1) llega el lodo y se sienta en él. Devuelve centro.
// aguaDelante(R, t, o): plantas y burbujas de primer término, y la nube de lodo.
export function agua(R, t, o = {}) { return esqueleto(R, t, V_AGUA, o, 'corte'); }
const V_AGUA = { corte: { general: V1('#33607a', '#0c1626', 158), cerca: V1('#1e3c54', '#382c22', 160) }, bajada: { general: V1('#33607a', '#14263c', 170) } };
export function aguaDelante(R, t, o = {}) {}
// fondo(R, t, o): LOS QUE BUSCAN EN EL AGUA (1521), de día. o.encuadre:
//   'buceo': en corte: arriba una canoa y la orilla (y 44), abajo agua turbia verde con haces de sol; tres soldados bajan en calzones con los cachetes inflados (la escena los pone: x 80, 160 y 240, en y 80–140) y remueven el lodo con las manos: salen una olla, un zapato, un cangrejo de río; o.turbia 0–1.
//   'superficie': A RAS DE AGUA: el agua verde hasta y 110 con aros, la canoa a la derecha con un escribano que apunta en un papel, la orilla con sauces; sitio para una cabeza grande que sale del agua (figura() ×2 cortada por el agua, x 120, suelo 190) y levanta el brazo con una joyita (devuelve joya [x, y]).
//   'estanque': EL ESTANQUE DE LA CASA DE CUAUHTÉMOC: un patio con pilares rojos y un estanque cuadrado verde (x 70–250, y 104–150) con lirios y carpas no: ajolotes; dos soldados con el agua a la cintura (x 118 y 206) levantan OTRO SOL DE ORO (T.solOro, r 26) con algas colgando: o.sale 0–1 (0): del agua al aire, chorreando. Devuelve sol.
// fondoDelante(R, t, o): el agua que tapa los cuerpos de quien está dentro ('superficie', 'estanque').
export function fondo(R, t, o = {}) { return esqueleto(R, t, V_FONDO, o, 'buceo'); }
const V_FONDO = { buceo: { general: V1('#66c4c0', '#5f7a48', 160) }, superficie: { general: V1('#84c6ec', '#2f98a4', 150) }, estanque: { general: V1('#f2ead8', '#2f98a4', 150) } };
export function fondoDelante(R, t, o = {}) {}
// tunel(R, t, o): LO QUE CONTABAN LOS BUZOS DE UTAH, debajo de la laguna, de arenisca roja que se vuelve azul: la escena añade T.sueno_. o.encuadre:
//   'figuras': LA BOCA DEL TÚNEL (x 190–290, y 40–140), oscura, con agua que gira hacia dentro en espiral y tira de las burbujas y de las hojas (o.tira 0–1); un buzo con linterna delante (x 90, y 100: nada, no pisa; el haz lo pinta la función desde o.foco [x, y]); en lo oscuro, FIGURAS DE LUZ altas y finas, de contorno de agua, que se asoman, inclinan la cabeza y se deshacen (o.figuras 0–1): raras, no monstruos.
//   'detector': MÁS ADENTRO: el suelo de arena del túnel con ondas, y el detector del buzo (x 150, y 130) que se pone verde y late: o.pita 0–1 (0): aros de luz verde, y debajo de la arena, en transparencia, la sombra de algo redondo y dorado; el techo suelta granitos.
export function tunel(R, t, o = {}) { return esqueleto(R, t, V_TUNEL, o, 'figuras'); }
const V_TUNEL = { figuras: { general: V1('#23787a', '#17505a', 160) }, detector: { general: V1('#17505a', '#561e1a', 150) } };
export function tunelDelante(R, t, o = {}) {}

// ── J · La orilla del lago; y la leyenda del norte ───────────────────────────────────────────────────────────────
// orilla(R, t, o): LAS ORILLAS DEL LAGO, 1520–1521. o.encuadre:
//   'rescate': AL DÍA SIGUIENTE, al amanecer, en el corte de la calzada: los mexicas sacan el oro con redes, canastas y pértigas desde tres canoas (gente pequeña de la función); en primer término, un muelle con petates donde se seca y se cuenta lo que sale (x 60–260, suelo 160): barras con lodo (T.barraOro), collares, un casco; o.monton 0–1 (0) crece.
//   'amanecer': LA OTRA ORILLA, después de la lluvia: juncos, lodo, un ahuehuete enorme a la derecha, neblina rosa sobre el agua y la ciudad lejos con hilos de humo; en el agua flotan un sombrero de paja, un pañuelo amarillo y una tabla (o.pasan 0–1: pasan despacio de derecha a izquierda); Bernal sentado en una raíz (asiento x 196, y 140; suelo 158).
//   'puesto': EL PUESTO DE UNA CURANDERA en un pueblo aliado: un techito de palma, manojos de hierbas colgados, ollas con humo, tortillas en el comal, una mesa baja de tablas (x 120–210, y 126–152) con jarritos; ella detrás (x 180, suelo 148, asoma), Bernal delante con el brazo vendado (x 96, suelo 160); una mano deja UNA PIEDRITA VERDE en la mesa (devuelve piedra).
//   'ejercito': UN AÑO DESPUÉS, desde un cerro: por la orilla y hasta el horizonte llega un ejército de muchos pueblos, en columnas de colores distintos con sus banderas de plumas (garzas, águilas, soles), tambores y polvo dorado; en el lago, trece barcos de vela pequeños; la ciudad blanca al fondo; Cortés a la izquierda en el cerro (x 60, suelo 162) y dos aliados (x 96 y 130). o.avanza 0–1.
// orillaDelante(R, t, o): los petates ('rescate'), los juncos ('amanecer'), la mesa ('puesto'), las lanzas de los que pasan delante ('ejercito').
export function orilla(R, t, o = {}) { return esqueleto(R, t, V_ORILLA, o, 'amanecer'); }
const V_ORILLA = { rescate: { general: V1('#e89a8a', '#2f98a4', 160) }, amanecer: { general: V1('#fbdca8', '#5a4a3a', 158) }, puesto: { general: V1('#d8b46c', '#8e5c34', 160) }, ejercito: { general: V1('#84c6ec', '#dcae74', 162) } };
export function orillaDelante(R, t, o = {}) {}
// norte(R, t, o). o.encuadre:
//   'cargadores': LA LEYENDA (con T.sueno_): de noche, una fila larguísima de cargadores con bultos a la espalda y antorchas sale de la ciudad del lago y sube por una loma hacia el norte (izquierda) bajo un cielo de estrellas; en medio, cuatro llevan EL SOL DE ORO en unas andas (T.solOro, r 24, en x 170, y 96); la función pinta la fila entera (figuras de 16–20 px que caminan de verdad); o.pasan 0–1. Sitio para Atom al final de la fila (x 262, suelo 158), con un bultito.
//   'polvo': DE LA LEYENDA A 1914: la fila de cargadores en silueta sobre un desierto rojo: o.deshace 0–1 (0): el viento la deshace en polvo dorado, y del polvo sale, con el cielo azul, un camino de tierra entre rocas rojas por el que viene un hombre en bicicleta (lo pone la escena: T.j_bici, exportada, con sus ruedas que giran; x 150, suelo 150).
//   'desierto': cámara 'general': EL DESIERTO DE UTAH, HOY, de día: monumentos de arenisca, un camino vacío que se pierde, salvia, un coyote que cruza, nubes con su sombra que corre por el suelo; los cargadores, transparentes, se apagan uno a uno (o.quedan 1→0). Cámara 'cerca': DEBAJO DE UNA PIEDRA: una roca plana en primer término (x 90–210, y 96–150) que Atom levanta (x 226, suelo 160): o.levanta 0–1 (0): debajo hay una lagartija con cara de «¿qué?» y su sombra, y nada más.
export function norte(R, t, o = {}) { return esqueleto(R, t, V_NORTE, o, 'cargadores'); }
const V_NORTE = { cargadores: { general: V1('#0c1626', '#5a3a78', 158) }, polvo: { general: V1('#f8c070', '#c4583a', 150) }, desierto: { general: V1('#84c6ec', '#c4583a', 160), cerca: V1('#84c6ec', '#dcae74', 160) } };
export function norteDelante(R, t, o = {}) {}

// ── K · La Alameda, 1981; y el laboratorio ───────────────────────────────────────────────────────────────────────
// alameda(R, t, o): LA OBRA JUNTO A LA ALAMEDA, marzo de 1981 (ver la cabecera): vallas de lámina, montones de tierra, varillas, una excavadora amarilla con oruga (la misma en todas). o.encuadre:
//   'obra': LA CALLE: el parque a la izquierda, el palacio de mármol con su cúpula y la torre alta detrás, taxis y autobuses de la época, gente que mira por un hueco de la valla, un vendedor de globos, palomas; la excavadora trabaja en el centro (o.pala 0–1); suelo 162 (x 30–130).
//   'corte': LA TIERRA EN CORTE, como un pastel: arriba la calle y la máquina (y 0–48), y hacia abajo asfalto, tubos, un muro de ladrillo antiguo, tierra parda, cacharros rotos, ceniza y, al fondo (y 140–172), EL LODO VERDE OSCURO DE UN CANAL ANTIGUO con conchitas, juncos secos y la quilla de una canoa; o.baja 0–1 (0): la pala abre la zanja de arriba abajo; y en el lodo, algo que brilla (x 176, y 156; o.brilla 0–1).
//   'pala': LA CUCHARA DE LA MÁQUINA, ENORME, en primer término (x 90–240, y 30–130), con sus dientes, que sube del hoyo chorreando lodo: o.sube 0–1 (0); entre los dientes asoma LA BARRA (T.barraOro, 46 px, con lodo): o.brilla 0–1: el barro se le cae y destella; detrás, borrosos, el borde de la fosa y los cascos de los que se asoman.
//   'fosa': cámara 'general': EL FONDO DE LA FOSA: paredes de tierra por capas con puntales de madera, una escalera de mano (x 58–74, y 30–150), charcos, agua que escurre, cuerdas; arriba, contra el cielo, cabezas con casco que miran; Félix con la barra en x 170, suelo 160; la barra le alumbra (o.luz 0–1). Cámara 'cerca': ARRIBA, EN EL BORDE: tablones, conos, el parque detrás; Félix en el centro (x 156, suelo 162) abrazado a la barra y un ingeniero a cada lado que jala
//     (x 112 y 200).
//   'caseta': LA CASETA DE LOS ARQUEÓLOGOS: tablas y techo de lámina, planos sin letras en la pared, cajas con cacharros etiquetados con puntitos de color, un ventilador, una lámpara, una cafetera; la mesa (x 120–220, y 122–156) con un paño; los jefes detrás (x 150 y 186, suelo 152) y Félix delante (x 92, suelo 160); un perchero con un casco blanco nuevo (x 262, y 90).
// alamedaDelante(R, t, o): la valla y los conos ('obra'), los dientes de la pala ('pala'), los puntales ('fosa'), la mesa ('caseta').
export function alameda(R, t, o = {}) { return esqueleto(R, t, V_ALAMEDA, o, 'obra'); }
const V_ALAMEDA = { obra: { general: V1('#84c6ec', '#8a7458', 162) }, corte: { general: V1('#8a7458', '#33443e', 48) }, pala: { general: V1('#84c6ec', '#5a4a3a', 170) }, fosa: { general: V1('#6e5a44', '#382c22', 160), cerca: V1('#84c6ec', '#8a7458', 162) }, caseta: { general: V1('#a89a88', '#8e5c34', 160) } };
export function alamedaDelante(R, t, o = {}) {}
// laboratorio(R, t, o): HOY. o.encuadre:
//   'mesa': EL LABORATORIO DE LOS RAYOS X: claro y azul, con aparatos, pantallas con curvas de tres picos (sin letras ni números), plantas, una ventana con la ciudad; un brazo mecánico con el cabezal que baja (x 176, y 40–86) sobre LA BARRA (T.barraOro, 70 px, en una almohadilla, x 176, y 112); o.rayo 0–1 (0): un haz fino celeste la toca y de ella salen tres brillos que suben separados: uno amarillo, uno blanco y uno naranja (oro, plata y cobre: o.brillos [a, b, c]);
//     los científicos detrás de la mesa (x 92 y 250, suelo 148) y la mesa en laboratorioDelante.
//   'comparacion': PRIMER PLANO DE LA MESA NEGRA: a la izquierda, LA BARRA (90 px, x 90, y 108); a la derecha, UNA JOYA DEL GRAN TEMPLO (un pendiente de oro con cascabeles en forma de lágrima y una cara de serpiente serena, 60 px, x 232, y 100); encima de cada una suben sus tres columnas de luz (amarilla, blanca, naranja): o.a 0–1 y o.b 0–1; las dos salen iguales, y una línea las une. Atom, pequeño, con una lupa (x 160, suelo 160).
//   'museo': LA SALA DEL MUSEO: penumbra, una vitrina iluminada en el centro (x 118–202, y 56–140) con LA BARRA (60 px) sobre un soporte, el reflejo de los visitantes en el cristal, otras vitrinas con máscaras y vasijas, una maqueta del gran templo, un niño con la nariz pegada al vidrio; suelo 162.
// laboratorioDelante(R, t, o): la mesa ('mesa'), el cristal con sus reflejos ('museo').
export function laboratorio(R, t, o = {}) { return esqueleto(R, t, V_LABORATORIO, o, 'mesa'); }
const V_LABORATORIO = { mesa: { general: V1('#dfe8ee', '#a4b4c2', 160) }, comparacion: { general: V1('#14263c', '#2a98c0', 160) }, museo: { general: V1('#38220f', '#14263c', 162) } };
export function laboratorioDelante(R, t, o = {}) {}

// ── L · Kanab y el cañón ─────────────────────────────────────────────────────────────────────────────────────────
// kanab(R, t, o): EL PUEBLO (ver la cabecera). o.encuadre:
//   'camino': EL CAMINO ENTRE LAS ROCAS ROJAS (1914): los acantilados con franjas crema, una curva de tierra, salvia, un cactus no: un enebro retorcido, un buitre que da vueltas, una liebre; se va en bicicleta de derecha a izquierda (suelo 156; la función mueve el fondo con o.v en tres planos).
//   'calle': LA CALLE DE KANAB, en perspectiva, de día: casas de madera con porche a los dos lados, caballos atados, gallinas, ropa tendida, los acantilados al fondo; de cada puerta sale alguien a mirar (o.salen 0–1: gente pequeña en puertas y balcones); la bicicleta entra por el centro (suelo 160).
//   'porche': EL PORCHE DE LA TIENDA (hacia 1920): barriles, un banco, una mecedora, herramientas a la venta, un perro que duerme, un farol; una mesa de tablas (x 126–214, y 120–152) donde Crystal extiende SU MAPA (o.abre 0–1: un pergamino con ríos, cerros y una equis, sin letras); él detrás (x 168, suelo 148) y los vecinos alrededor (x 92, 240 y 268, suelo 160).
//   'vacio': LA MISMA CALLE, SIN NADIE: puertas abiertas, un plato servido que humea en una mesa del porche, una planta rodadora que cruza, una gallina que manda; en primer término, UNA MECEDORA QUE SE MUEVE SOLA (x 200–250, y 100–160); una escoba que cae.
// kanabDelante(R, t, o): el enebro ('camino'), el abrevadero ('calle'), la mesa con el mapa ('porche'), la baranda ('vacio').
export function kanab(R, t, o = {}) { return esqueleto(R, t, V_KANAB, o, 'calle'); }
const V_KANAB = { camino: { general: V1('#84c6ec', '#c4583a', 156) }, calle: { general: V1('#84c6ec', '#dcae74', 160) }, porche: { general: V1('#b98450', '#8e5c34', 160) }, vacio: { general: V1('#f8c070', '#dcae74', 160) } };
export function kanabDelante(R, t, o = {}) {}
// canon(R, t, o): EL CAÑÓN DE CRYSTAL (hacia 1922). o.encuadre:
//   'tapia': UNA PARED DE ARENISCA con escalones tallados y gastados que suben, y al final, EL TÚNEL TAPADO con piedras y lodo (x 150–230, y 60–140): o.cae 0–1 (0): Crystal aparta una piedra y sale aire viejo y polvo de un agujero negro; el mapa en su mano; suelo 158 (x 90–140).
//   'tiendas': cámara 'general': EL CAMPAMENTO al pie del cerro, desde arriba, al atardecer: decenas de tiendas de lona con lámparas dentro, fogatas, carretas, mulas, un caminito que sube hasta la boca del túnel con gente que entra y sale con carretillas (hormiguitas de la función); un vigía con catalejo sobre una roca (x 58, suelo 150). Cámara 'cerca': ENTRE LAS TIENDAS, a la altura de los ojos: una mesa larga con platos de peltre, ropa tendida, una fogata con café; todos se llevan el dedo a los labios
//     (x 60, 100, 232 y 270, suelo 162) y Atom en el centro (x 166, suelo 164).
//   'partida': DOS AÑOS DESPUÉS: la boca del túnel con vigas, una montaña de escombro gris (x 180–310, y 90–150), carretillas rotas, tiendas que se desmontan, un cartel de madera sin letras caído, viento; Crystal se va por el camino con su maleta (o con la bicicleta) hacia un sol bajo (x 90, suelo 160).
export function canon(R, t, o = {}) { return esqueleto(R, t, V_CANON, o, 'tapia'); }
const V_CANON = { tapia: { general: V1('#e88a5c', '#8e3626', 158) }, tiendas: { general: V1('#d8684e', '#f8c070', 150), cerca: V1('#f8c070', '#dcae74', 162) }, partida: { general: V1('#f8c070', '#8e3626', 160) } };
export function canonDelante(R, t, o = {}) {}

// ── M · La laguna de Brandt Child ────────────────────────────────────────────────────────────────────────────────
// estanque(R, t, o): LA LAGUNA SIEMPRE IGUAL (ver la cabecera), en los años de Child (hacia 1990). o.encuadre:
//   'roca': cámara 'general': LA LAGUNA ENTERA, de frente: la concha de arenisca roja, el símbolo, los álamos, el reflejo de la pared en el agua quieta con libélulas y aros; LA BOMBA con su manguera lista a la derecha (x 226–270, suelo 158; o.bomba false la quita); suelo 160 (x 40–210). Cámara 'cerca': CON LA CABEZA HACIA ARRIBA: contrapicado de la pared, que llena el cuadro, con el símbolo grande (s 3, x 206, y 66) y el agua abajo que le manda reflejos temblorosos; Child de medio cuerpo a la izquierda
//     (figura() ×2, x 60, suelo 178); o.luz 0–1: el símbolo se enciende al mirarlo.
//   'corte': LA LAGUNA EN CORTE: arriba la orilla con Child sentado en una silla plegable (x 70, suelo 62) y la pared; abajo el agua clara y, debajo del fondo de arena, LO QUE ÉL IMAGINABA: una cámara de piedra con el tesoro (el sol, barras, vasijas) que brilla: o.imagina 0–1 (0). La escena añade T.sueno_.
//   'orilla': LA ORILLA, de lado: una camioneta crema con la caja abierta, toallas, tanques de aire, un termo; los buzos recién salidos, con mantas (x 150 y 186, suelo 160), cuentan con los brazos abiertos; Child sentado en la defensa de la camioneta (x 90, y 140); un cuervo que escucha.
//   'cerca': EL TERRENO ES SUYO: una cerca de postes en perspectiva que cierra el camino, con la laguna y la pared detrás; Child clava el último poste (x 120, suelo 160: o.clava 0–1); Atom sostiene el rollo de alambre (x 190); una vaca mira.
//   'bomba': cámara 'general': LA BOMBA ENORME en primer término (x 170–300, y 74–160), con su volante, su tubo de escape y su palanca de arranque (devuelve palanca), y la manguera azul gruesa que baja a la laguna; Child jala de la manguera (x 90, suelo 160). Cámara 'cerca': LA MANGUERA CRUZA EL CUADRO de lado a lado (y 118–146) y por encima pasa EL CARACOL, pequeño pero en el centro de todas las miradas: o.cruza 0–1 (0): va de x 90 a x 230, despacísimo, dejando un hilito brillante;
//     detrás, a los lados, Atom con el pie en la palanca (x 262, suelo 128), la bióloga (x 60) y Child (x 100), suelo 112.
// estanqueDelante(R, t, o): los juncos ('roca'), la puerta de la camioneta ('orilla'), la manguera ('bomba').
export function estanque(R, t, o = {}) { return esqueleto(R, t, V_ESTANQUE, o, 'roca'); }
const V_ESTANQUE = { roca: { general: V1('#c4583a', '#23787a', 160), cerca: V1('#e88a5c', '#8e3626', 178) }, corte: { general: V1('#23787a', '#561e1a', 62) }, orilla: { general: V1('#c4583a', '#f4d8a4', 160) }, cerca: { general: V1('#84c6ec', '#dcae74', 160) }, bomba: { general: V1('#c4583a', '#5fa048', 160), cerca: V1('#23787a', '#2c4a8c', 112) } };
export function estanqueDelante(R, t, o = {}) {}

// ── N · La laguna, después; y la calle de hoy ────────────────────────────────────────────────────────────────────
// refugio(R, t, o): LA MISMA LAGUNA (ver la cabecera), desde otros lados. o.encuadre:
//   'papel': LA BIÓLOGA Y EL PAPEL: junto al cofre de una camioneta verde del servicio de campo, con la laguna al fondo: sobre el cofre (x 130–220, y 118), un frasco con agua, un cuaderno, una red pequeña y un papel oficial con sello (sin letras); la bióloga (x 200, suelo 160) y Child (x 110, suelo 160).
//   'tarde': LA LAGUNA AL ATARDECER: el cielo de fuego en el agua, la manguera enrollada y la bomba tapada con una lona, grillos, la primera estrella; un tronco a la orilla (asiento x 130–170, y 142) con sitio para Child y Atom, de espaldas; en el agua, el reflejo del símbolo que tiembla.
//   'perros': LA LAGUNA EN 2021, CON LOS PERROS: de día, la cerca limpia, cubetas, toallas, una rampa de madera; el agua (x 60–300, y 90–150) llena de perros de verdad y todos distintos que nadan, saltan (o.salta 0–1: uno entra con una salpicada enorme) y se sacuden (T.perro es una pieza hecha; para los que nadan, la tuya); la bomba vieja con flores plantadas encima; Atom y quien los cuida en la orilla (x 40–90, suelo 162).
//   'quitan': EN 2021 QUITAN EL AVISO: el poste con un dibujo de caracol en un círculo (x 150, y 70–158) que alguien se lleva (o.quita 0–1); una puerta de madera nueva con una huella de perro pintada; la laguna y la pared detrás; por la izquierda, polvo y orejas que asoman detrás de la loma (o.vienen 0–1).
// refugioDelante(R, t, o): el cofre ('papel'), el agua y las salpicaduras de delante ('perros').
export function refugio(R, t, o = {}) { return esqueleto(R, t, V_REFUGIO, o, 'perros'); }
const V_REFUGIO = { papel: { general: V1('#84c6ec', '#5fa048', 160) }, tarde: { general: V1('#d8684e', '#23787a', 160) }, perros: { general: V1('#c4583a', '#4aa894', 162) }, quitan: { general: V1('#84c6ec', '#c4583a', 160) } };
export function refugioDelante(R, t, o = {}) {}
// calle(R, t, o): LA CIUDAD DE MÉXICO DE HOY, de día. o.encuadre:
//   'corte': LA CALLE EN CORTE: arriba (suelo 74) la banqueta con gente que pasa, un puesto de tacos, bicis, un organillero, árboles y el palacio de la cúpula detrás; debajo, asfalto, tubos, el metro que pasa con sus ventanas encendidas (y 104–122), un muro antiguo, y al fondo el lodo del lago con UNAS BARRAS que laten muy despacio (o.brilla 0–1; x 150–190, y 156). o.hora 'dia' | 'noche'.
//   'joyeria': EL ESCAPARATE DE UNA JOYERÍA, de noche no: de tarde: cientos de cosas de oro en estantes de luz (anillos, cadenas, aretes, monedas, dientes no), reflejos de coches en el cristal, un letrero de neón con forma de diamante; Atom fuera, con la nariz en el vidrio y una barra dibujada en un papel para comparar (x 96, suelo 164); o.destella 0–1: brillan todas a la vez.
//   'acera': cámara 'general': LA BANQUETA de una calle con jacarandas moradas: pasa gente en los dos sentidos y Atom les da la mano a todos (x 150, suelo 162); puestos de flores, un ciclista, papel picado. Cámara 'cerca': ATOM MIRA A CÁMARA CON LA LUPA: la calle borrosa detrás con luces redondas; sitio para Atom grande en el centro (T.AT a escala 3 o más, x 160, suelo 176) que se acerca a nuestra mano con la lupa; luz de tarde.
// calleDelante(R, t, o): el cristal con sus reflejos ('joyeria'), la gente de primer término que cruza borrosa ('acera').
export function calle(R, t, o = {}) { return esqueleto(R, t, V_CALLE, o, 'corte'); }
const V_CALLE = { corte: { general: V1('#84c6ec', '#33443e', 74) }, joyeria: { general: V1('#f8c070', '#f6bc36', 164) }, acera: { general: V1('#a07ac8', '#b4aea4', 162), cerca: V1('#f8c070', '#a07ac8', 176) } };
export function calleDelante(R, t, o = {}) {}

// ── O · Los objetos de cerca ─────────────────────────────────────────────────────────────────────────────────────
// inserto(R, t, o): LOS OBJETOS DE CERCA, siempre sobre su sitio (nunca sobre un fondo liso). Las manos las pone la escena con T.mano (la canónica, 14 px) o T.brazo; cada uno devuelve dónde. o.encuadre:
//   'jade': UNA MESA BAJA DEL PALACIO con estera y flores: a la izquierda, DOS CARGAS DE ORO (dos bultos de red llenos hasta arriba, 60 px cada uno, x 30–150) sobre un plato de una balanza de palo no: sobre un tronco que se comba; a la derecha, en un cojín rojo, UNA CUENTA DE JADE (30 px, pulida, con luz por dentro, x 236, y 100). o.gana 0–1 (0): el jade se ilumina y el oro se apaga y se hace menos.
//   'piedras': LA PALMA DE BERNAL y su escaupil de algodón (el pecho acolchado llena el cuadro, con sus costuras y las cintas): o.guarda 0–1 (0): CUATRO PIEDRITAS VERDES (12 px cada una, cada una distinta) pasan de la palma (x 110, y 108) a un hueco entre la ropa y el algodón (x 214, y 96) y dejan cuatro bultitos; detrás, borroso, el brillo de los que se llevan barras.
//   'botella': UNA MESA DE COCINA DE HOY, con ventana y cosas (un frutero, un trapo, una planta): UNA BOTELLA DE AGUA de un cuarto (44 px de alto, x 160, y 66–118): o.llena 0–1 (0): se llena de oro líquido desde abajo; o.pesa 0–1 (0): cuando Atom la quiere levantar, LA MESA BAJA (se comba, cruje, se hunde en el suelo con las baldosas que saltan) y él con ella. Devuelve botella y mesa.
//   'hoja': LA BARRA SOBRE UNA HOJA DE PAPEL: la mesa de campo de 1981 (madera, brocha, lupa, un trapo con lodo, una regla sin números), una hoja blanca en vertical tumbada (150 px de largo, x 80–240) y LA BARRA (T.barraOro, 138 px, x 160, y 96, con restos de lodo: o.lodo 1→0) casi tan larga como ella; al lado, dos tazas en una báscula de plato contra la barra pequeña no. o.brocha 0–1: la brocha la limpia.
//   'caracol': LA YEMA DE UN DEDO, enorme (la forma canónica de T.mano a gran tamaño no: solo la punta del dedo, redonda, con su uña, x 60–210, y 90–180), con la laguna borrosa detrás, y encima EL CARACOL ÁMBAR (12 px de concha al lado de una uña de 46: así se ve lo pequeño que es; x 150, y 86) que saca los cuernos y mira (sin cara: dos puntitos en los cuernos); o.sale 0–1. Una gota de agua que cae.
//   'conchas': EN EL LABORATORIO: una bandeja negra con filas de CARACOLITOS IGUALES bajo una lupa redonda grande (r 56, x 160, y 92): o.pasa 0–1 (0): la lupa recorre la fila, y uno a uno se ven idénticos (el mismo dibujo de la concha); cada uno con un puntito de color distinto, de otro sitio; pinzas y un cuaderno con dibujos.
//   'anillo': UNA MANO CON UN ANILLO (la mano la dibuja aquí la función: las canónicas de T.mano y T.brazo se quedan cortas; mano grande de cuatro dedos con la misma forma redonda y simple, x 70–250, y 70–180), con la calle borrosa detrás, y encima la lupa de Atom (r 40): o.destello 0–1 (0): del anillo sale un destello redondo que crece, y dentro se ve EL SOL DE ORO (T.solOro, r 30) girando.
export function inserto(R, t, o = {}) { return esqueleto(R, t, V_INSERTO, o, 'hoja'); }
const V_INSERTO = { jade: { general: V1('#d8b46c', '#3ab07a', 180) }, piedras: { general: V1('#f4ecd8', '#c6b898', 180) }, botella: { general: V1('#a8d8e8', '#b98450', 160) }, hoja: { general: V1('#8e5c34', '#fffaf0', 180) }, caracol: { general: V1('#4aa894', '#f6c290', 180) }, conchas: { general: V1('#dfe8ee', '#14263c', 180) }, anillo: { general: V1('#f8c070', '#f6c290', 180) } };
