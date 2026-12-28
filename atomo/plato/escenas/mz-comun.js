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
//   'montana' (por omisión): EL PRIMER PLANO DEL EPISODIO Y LA MINIATURA. De noche, con luna entre nubes: UNA MONTAÑA DE ORO (x 120–317) de discos, máscaras de mosaico, vasos, collares, cascabeles, escudos y BARRAS, coronada por EL SOL DE ORO
//     (T.solOro, r 31) y que SE VA HUNDIENDO en el agua negra del lago, con su filo de espuma y luz. Detrás, en azul, la ciudad del lago con sus antorchas; el reflejo del oro tiembla en el agua y sube vapor dorado con chispas. Opciones: o.hunde 0–1 (0): baja hasta que
//     solo asoma medio sol; o.resbala 0–1: una barra grande cae desde la cima (0–0,5), entra en el agua (0,5) y levanta su salpicadura y tres aros de luz (0,5–1); o.lluvia 0–1 (0,5): la llovizna, que LA PINTA oroDelante (la escena no llama a T.lluvia). MOCTEZUMA ENORME va
//     a la izquierda: figura(…, 40, 196, t, op, 4) (x 40: con menos de 38 se corta el penacho). Devuelve además sol y cima [x, y], barra, salpica, agua, horizonte, laderaIzq y delante (la fila desde la que tapa el agua).
//   'fragua': UNA FRAGUA VISTA DE LADO, al anochecer: el horno de ladrillo encendido (x 6–87), el crisol colgado de su grúa que se inclina con la cadena y vierte un hilo de oro en el molde de la mesa baja de piedra (o.vierte 0–1: 0–0,28 se inclina, hasta 0,95 cae y el molde se llena, 1 la barra hecha) y un estante con
//     cosas de oro de muchas épocas que esperan turno y dan saltitos (un broche, una copa, monedas, una cruz, un reloj de bolsillo); yunque, cazos, un gato dormido. Suelo 160: quien funde, en x 95 (devuelve cadena, el tirador que baja con el crisol) y Atom en x 235.
//   'metamorfosis': UNA MESA LARGA QUE CRUZA CUATRO ÉPOCAS, de lado; o.paso 0–3 (0) desliza todo hacia la izquierda y cambia la cosa, que siempre está en x 160: 0, LA BARRA (60 px) sobre madera basta, con farol, casco y tinaja; 1, UN MONTÓN DE MONEDAS con una cruz, bajo una balanza, en tapete verde; 2, UNA CADENA de eslabones
//     gordos en un estuche azul del siglo XIX, con quinqué, reloj de péndulo y vitrina; 3, UN ANILLO de 34 px en un expositor de hoy. Entre una y otra se calienta, brilla, gotea y se vuelve a formar. Devuelve centro y mano (dónde está y por dónde se coge), paso, calor 0–1 y mesa. No tiene parte de delante.
//   'tres': EL FINAL: un muro oscuro con tres ventanas altas de marco de oro (x 8–104, 112–208, 216–312; y 28–172): 1, las calles de México en corte, con gente, un taxi, los tubos, el templo enterrado y UNA BARRA que brilla en el lodo; 2, la laguna de Utah con la pared roja, el símbolo y un perro que nada; 3, la mano canónica, ampliada × 5, con
//     un anillo de sello que destella. o.luz [a, b, c] 0–1 ([1, 1, 1]): cuál está encendida (las otras, en penumbra azul); el filo del marco se enciende con ella. Atom pequeño, delante, en x 150–170, suelo 178. Devuelve ventanas, barra y anillo.
// oroDelante(R, t, o): con las mismas opciones que oro. 'montana': la luz del oro en el canto de los personajes con x < 150, y el agua de delante con el reflejo y su aro, que los tapa desde y 168, y la llovizna; 'fragua': la mesa y el molde; las otras dos, nada.
export function oro(R, t, o = {}) {
  const enc = a_VORO[o.encuadre] ? o.encuadre : 'montana', cam = 'general', g = a_VORO[enc](R, t, o);
  R.recorte(null); a_apunta(R, `${enc} ${cam}`);
  return { encuadre: enc, camara: cam, ...g };
}
const V_ORO = { montana: { general: V1('#14263c', '#f6bc36', 178) }, fragua: { general: V1('#5e3a20', '#c8482a', 160) }, metamorfosis: { general: V1('#38220f', '#c47e1e', 150) }, tres: { general: V1('#f6bc36', '#14263c', 178) } };
export function oroDelante(R, t, o = {}) { const enc = a_VORO[o.encuadre] ? o.encuadre : 'montana'; a_VOROD[enc]?.(R, t, o); R.recorte(null); }
// orfebres(R, t, o): EL PATIO DE LOS ORFEBRES del palacio: muros de cal blanca con friso y zócalo rojos, almenas, hornos redondos de barro con la boca encendida, sopladores de caña por turnos, cargadores y mujeres que pasan, los volcanes detrás. Pinta los 320 × 180 y devuelve { encuadre, camara, suelo, libre, …geometría }. o.encuadre:
//   'patio' (por omisión): de día, con el gran templo al fondo: bajo un toldo de petate, tres petates: a la izquierda (x 9–82) el montón de las plumas y las piedras, en el centro (x 104–197) lo que falta por desarmar (máscara de mosaico, escudo, vaso, pectoral, collar…) y a la derecha (x 224–308) EL ORO; una chapa y una pluma saltan cada una a su montón. o.dias
//     0–3 (0): pasan los días: la sombra del toldo gira, atardece, es de noche con los hornos encendidos, amanece; la pila del centro se vacía cada día y los montones crecen (con 3, el centro queda vacío). Los de delante, chibi × 1: R.actor en x 86 y 202, suelo 160 (los huecos entre petates).
//   'crisol': MÁS CERCA, bajo techo: UN CRISOL DE BARRO GRANDE (x 108–212, y 76–151) al rojo sobre las brasas, con grietas encendidas, el oro líquido que se mueve y alumbra el cuarto, y la puerta al patio. o.pajaro 0–1 (0): UN PÁJARO DE ORO con las alas abiertas (48 px, de filigrana, con pechera de turquesas) cuelga de dos cordeles (0), baja, entra en el
//     oro (0,45), se ablanda y gotea, y ya no queda nada (0,98). Quienes miran, a los dos lados: figura × 2 en x 60 y 232, suelo 162.
//   'barras': LA MESA DE PIEDRA BAJA del patio, al atardecer: a la izquierda, el montón de joyas que baja (o.joyas 1→0, por omisión 1); en el centro, el bloque de seis moldes: cada barra se vierte, se enfría y salta a la derecha, a LA PILA (o.barras 0–14, por omisión 0; T.barraOro de 34 px; la parte decimal es el vaivén de la que se está haciendo); y detrás de
//     los moldes, la caja abierta con las cuatro joyas más finas. Personajes detrás de la mesa: figura × 2 en x 92 y 190, suelo 152 (la mesa los tapa de la cintura para abajo).
// orfebresDelante(R, t, o): con las mismas opciones que orfebres, siempre después de los personajes: 'patio': dos canastas y un molde de primer término, el polvo en la luz y, encima de todo, la hora del día (los personajes se oscurecen con la noche); 'crisol': la luz del oro en la cara de quienes miran, el cerco de piedras con sus brasas, el humo, una canasta de
//   carbón y una olla; 'barras': el sol bajo en su canto y la mesa con todo lo suyo.
export function orfebres(R, t, o = {}) {
  const enc = a_VORF[o.encuadre] ? o.encuadre : 'patio', cam = 'general', g = a_VORF[enc](R, t, o);
  R.recorte(null); a_apunta(R, `${enc} ${cam}`);
  return { encuadre: enc, camara: cam, ...g };
}
const V_ORFEBRES = { patio: { general: V1('#f2ead8', '#d8b46c', 160) }, crisol: { general: V1('#5e3a20', '#ff9a3a', 162) }, barras: { general: V1('#f8c070', '#a89a88', 164) } };
export function orfebresDelante(R, t, o = {}) { const enc = a_VORF[o.encuadre] ? o.encuadre : 'patio'; a_VORFD[enc](R, t, o); R.recorte(null); }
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
// palacio(R, t, o): UN SALÓN DEL PALACIO DEL PADRE DE MOCTEZUMA, siempre el mismo: la pared del fondo de cal blanca, con su franja roja de discos arriba y su zócalo rojo gastado abajo, vigas de cedro, suelo rojo bruñido con un petate, dos pilares pintados con greca, un nicho con vasijas y cempasúchil,
//   petates enrollados y un brasero encendido. LA PUERTA TAPADA está siempre en el mismo sitio de la pared y con la misma forma: el vano (en la general, x 150–200, y 62–142) y, encima, su dintel un poco más ancho (x 144–206, y 55–62). Devuelve { encuadre, camara, suelo, libre, … } (lo de cada vista, abajo). o.encuadre:
//   'pared' (por omisión): cámara 'general': el salón de frente y de día; por el hueco de la izquierda (x 8–44) se ve el patio, con cielo, estanque y gente que pasa, y por él entra el sol, con la sombra de unas ramas que se mueven sobre la pared; una manta colgada, una guacamaya en su aro, un colibrí en las flores, el
//     baúl y el casco de los recién llegados; suelo 158 (x 40–262). o.traza 0–1 (0): el borde de la puerta tapada sale en la cal (a 0,3 se insinúa; a 1 se lee entera, también a 320 px). Cámara 'cerca': DE TRES CUARTOS, CON LA PARED QUE SE VA HACIA LA DERECHA (pensada para figura() ×2; también vale a ×1): la cal con
//     sus brochazos y sus grietas, la misma manta y el mismo nicho, y la caja de herramientas de Yáñez (x 38–96, y 142–172); él va en x 118–120, suelo 162–164, con la pose dedo: true (al doble, la mano le queda en x 157, y 127, justo donde nace el golpe; con sostiene se le queda en y 149, muy por debajo). o.hueco 0–1 (0): UN GOLPE entero, de principio a fin (la escena lo repite en cada golpe, en unos 0,8 s): aros de polvo, desconchones que caen, la cal
//     tiembla y, un instante (hacia 0,2–0,6), se transparenta y deja ver la puerta entera con la oscuridad de detrás y dos o tres brillos; a 1, todo en calma. o.golpe [x, y] ([158, 126]): dónde da; con otra pose u otro sitio, pásale la mano que devuelve figura(). o.traza, como en la general. Devuelve golpe, puerta y sueloPared(x).
//   'borde': LA PARED LLENA EL CUADRO, de frente y muy cerca, a la luz rasante de una vela (abajo a la izquierda, en una mesa con las cosas del carpintero) que hace bailar las sombras de cada pase de llana; una plomada que se mece y una lagartija. o.sigue 0–1 (0): el dedo sigue el contorno de la puerta (sube por x 92, dintel en y 21–40, baja
//     por x 228) y por donde ha pasado se abre una raya fina por la que se escapan hilos de luz de oro y polvo; pasado 0,72, la lagartija huye. La mano la pone la escena: devuelve punta [x, y] (donde va el dedo), va [dx, dy] (hacia dónde avanza) y camino(u), el punto a cualquier altura del recorrido. El brazo entra mejor por la derecha y por abajo.
//   'tapia': cámara 'general': LA MISMA PARED, AÑOS ATRÁS Y DE NOCHE, en sepia azulada: la luna por el patio, una lámpara de aceite en el suelo (x 184), una escalera, la artesa de la mezcla y un montón de piedras que va bajando. o.tapa 0–1 (0): de 0 a 0,58 suben las diez hiladas y se apaga el oro de dentro; de 0,54 a 0,82 la mezcla las
//     cubre; de 0,8 a 1 la alisan, se seca y se pinta el zócalo, hasta que no se nota nada. Quienes trabajan (los pone la escena), x 120 y 226, suelo 158; o.sombras [x, …] ([120, 226]): la x de cada uno, para su sombra grande en la pared ([] sin sombras). Cámara 'cerca': LA SEGUNDA VEZ QUE LA TAPAN: el rincón en esquina, con una
//     antorcha, el patio de noche con su centinela y un soldado dormido; a la derecha, la puerta (x 171–250) con piedras y mezcla fresca bajo el dintel. o.tapa 0–1 (1): cuánta mezcla lleva. o.sombrero 0–1 (0): sale el bulto del sombrero de Atom con el ala fuera y la mezcla que gotea (centro del ala, x 214, y 84; 42 px). Atom, en x 150, suelo 162–164; pensada para ×2.
//   'hueco': LA ABREN EN SECRETO, de noche: o.abre 0–1 (0): 0, la pared entera; a 0,02 cae la primera piedra (x 160, y 98) y sale el primer haz; luego la cal salta, las piedras caen una a una y el boquete llega a x 118–206, y 58–150, con el dintel a la vista; detrás, el cuarto del oro (planchas, discos, collares, máscaras de turquesa); la
//     luz de oro lo cruza todo en haces que se mueven y se dibuja en la pared, en el suelo y en el techo. Los que miran, x 70, 92 y 246, suelo 160: palacioDelante los vuelve siluetas con el filo de oro. o.sombras [x, …] ([70, 92, 246]): la x de cada uno, para su sombra larga en el suelo. Devuelve hueco, centro, radio (lo abierto) y primera.
// palacioDelante(R, t, o), DESPUÉS de los actores y con LAS MISMAS opciones: 'pared', el pilar de primer término (general, x 293–319) o la cortina y el ramo (cerca, x 0–16 y x 262–319, desde y 100); 'tapia', la cubeta con la llana y los sillares; 'hueco', los haces, los sillares y el polvo. En 'tapia' y 'hueco' LES ECHA A LOS PERSONAJES LA LUZ DE LA
//   VISTA (todo lo que se haya pintado entre palacio y palacioDelante): por eso lo que no deba oscurecerse se pinta después, o se salva con o.salvo [[x0, y0, x1, y1], …] (Atom, por ejemplo); las llamas de T.d_antorcha se quedan encendidas solas. o.silueta 0–1 (1): cuánto se oscurecen en 'hueco'. En 'borde' no pinta nada.
// Piezas para las escenas: d_altar (el altar plegable) y d_antorcha (la antorcha que lleva alguien en la mano).
export function palacio(R, t, o = {}) {
  const [enc, cam] = d_vista(o); R.recorte(null); const g = D_VISTAS[enc][cam](R, t, o); R.recorte(null);
  for (const b of d_BASES[`${enc} ${cam}`] ?? []) R.base(...b);
  D_FOTO.set(R.buf); return { encuadre: enc, camara: cam, ...g };
}
const V_PALACIO = { pared: { general: V1('#5e3a20', '#f2ead8', 158), cerca: V1('#f2ead8', '#c4b49a', 162) }, borde: { general: V1('#f2ead8', '#c4b49a', 180) }, tapia: { general: V1('#14263c', '#a89a88', 158), cerca: V1('#38220f', '#c4b49a', 162) }, hueco: { general: V1('#14263c', '#f6bc36', 160) } };
// palacioDelante: lo que va por delante de los personajes en cada vista, con las mismas opciones que palacio (ver la cabecera)
export function palacioDelante(R, t, o = {}) { const [enc, cam] = d_vista(o); R.recorte(null); D_DELANTE[enc]?.[cam]?.(R, t, o); R.recorte(null); }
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
// Cada encuadre devuelve { encuadre, camara, suelo, libre: [x0, x1], … } y apunta sus R.base (g_BASES). El decorado se llama antes de los personajes y su «Delante», con las mismas opciones, después.
// bruselas(R, t, o). o.encuadre:
//   'salon' (por defecto): cámara 'general': EL SALÓN DEL PALACIO DE BRUSELAS (agosto de 1520): piedra gris con rodapié de madera, vigas pintadas, dos ventanales emplomados (x 14–45 y 83–114, y 34–104) con haces de luz y motas que bailan, un tapiz de bosque en medio, el damero en perspectiva; al fondo, sobre la tela roja con greca de oro, EL SOL DE ORO (T.solOro, r 34, en x 196, y 74) con su reflejo tembloroso en las baldosas;
//     a los lados, escudos de plumas con flecos que se mueven, una manta, y el penacho en su pie (x 294); dos galgos (uno levanta la cabeza) y cinco curiosos de 12 px, uno que se pasea. Suelo 160, libre x 50–226. Durero entra en x 70. La mesa de las vasijas va en bruselasDelante. o.galgos false quita los perros. Devuelve sol {x, y, r}, mesa, tarima y ventanas.
//     Cámara 'cerca': DE LADO Y MUY CERCA DEL SOL: el sol gigante (r 66, centro x 268, y 92) sale por la derecha del cuadro, con sus figuras y su destello; detrás, todo desenfocado: los ventanales, el tapiz y dos visitantes. figura() ×2 en x 120, suelo 174 (hasta x 150 no pisa el aparador). o.toca 0–1 (0): de donde acerca el dedo (o.dedo [x, y], por defecto [216, 138]) sale un brillo que recorre el canto por los dos lados. Devuelve sol, toca [x, y] y aparador.
//   'taller': EL TALLER DEL PADRE DE DURERO, en Núremberg (hacia 1480): ventana de culos de botella con una hoja abierta a los tejados de punta y el castillo, estante de copas a medio hacer, martillos y tenazas, dibujos sin letras clavados en la pared, la chimenea con el horno encendido (fuego y chispas vivos), yunque en su tajo, cubo, fuelle, cesto de carbón y un gato que duerme. El niño va subido en el cajón (x 196, suelo 150) y el padre, detrás del banco (x 114, suelo 157).
//     El banco y la copa van en bruselasDelante. Devuelve banco, cajon, padre, copa [x, y] (la base de la copa en alto), horno y ventana.
//   'vacio': EL MISMO SALÓN, SIN NADA, en invierno y al anochecer: ventanas azules con la nieve que cae, la tela roja descolgada y caída, y en la pared LA MARCA REDONDA Y MÁS CLARA del sol (r 34, el mismo sitio) y las de los escudos; un sirviente de 26 px barre junto a su farol (x 98–158, y 126–150); en el suelo, un aro de luz de oro que tiembla: o.apaga 0–1 (0) lo apaga. Suelo 160. Devuelve marca, aro, barre, farol y escalera.
// bruselasDelante(R, t, o): 'salon' general, la mesa verde con sus vasijas de oro y barro, el collar de jade y el jaguar (x 234–314, y 149–178; deja ver dos caras detrás, en x 249 y 271); 'salon' cerca, el aparador donde se apoya el sol y la luz dorada sobre la figura (solo sobre ella); 'taller', el banco con su mandil de cuero, la vela, la balanza y las limaduras que caen;
//   o.brilla 0–1 (0): la copa que levanta el padre (en o.copa [x, y], por defecto [146, 129]) echa rayos de luz sobre la pared y alumbra las caras; 'vacio', nada.
export function bruselas(R, t, o = {}) {
  const enc = o.encuadre === 'taller' || o.encuadre === 'vacio' ? o.encuadre : 'salon', cam = enc === 'salon' && o.camara === 'cerca' ? 'cerca' : 'general';
  const g = enc === 'taller' ? g_taller(R, t, o) : enc === 'vacio' ? g_vacio(R, t, o) : cam === 'cerca' ? g_salonCerca(R, t, o) : g_salon(R, t, o);
  g_apunta(R, `${enc} ${cam}`); return { encuadre: enc, camara: cam, ...g };
}
const V_BRUSELAS = { salon: { general: V1('#a8a294', '#a02a3a', 160), cerca: V1('#746e64', '#f6bc36', 174) }, taller: { general: V1('#5e3a20', '#a8d8e8', 158) }, vacio: { general: V1('#48443e', '#746e64', 160) } };
export function bruselasDelante(R, t, o = {}) {
  if (o.encuadre === 'taller') g_tallerDelante(R, t, o); else if (o.encuadre === 'vacio') return; else if (o.camara === 'cerca') g_salonCercaDelante(R, t); else g_salonDelante(R, t);
}
// mar(R, t, o). o.encuadre:
//   'barco' (por defecto): EL BARCO DEL REY CRUZA EL ATLÁNTICO: la nao de tres palos de perfil, con la proa a la derecha (x 52–306; casco de 210 px), velas llenas que respiran con la cruz roja, gallardetes y bandera que ondean, faja pintada, portas, ancla y farol; cabecea sobre tres planos de olas con espuma; en la cubierta, en su cuna y atado con cabos, EL SOL DE ORO (r 20, x 168, y 88) tapado a medias con una lona que el viento mueve:
//     brilla por la rendija y echa rayos; delfines que saltan junto a la proa y por detrás, seis gaviotas, nubes a tres velocidades y una nao de escolta en el horizonte (y 103). Devuelve cubierta(t, x = 168): la y del suelo de la cubierta (112 en reposo) en esa x, que sube y baja y se inclina con el barco; enNave(t, x, y) → [x, y] de cualquier punto de la nao en la pantalla; sol y su sitio en pantalla (sol.en), agua y horizonte. Sitio para gente: x 118–140 y 196–226.
//   'abordaje': LA CUBIERTA DE LA NAO DEL REY al atardecer, con el barco del corsario enganchado detrás (sube y baja a otro compás): velas oscuras remendadas, cinco corsarios que vocean en su borda, ganchos y cuerdas que se tensan, humo y fogonazos lejos, el palo mayor (x 51–78) con su farol que se balancea, enjaretado, barriles y cabos. Suelo 160; marineros del rey en x 84 y 236; el corsario, detrás del arca (x 160, suelo 139: asoma de cintura para arriba).
//     o.abre 0–1 (1): el arca se abre: la tapa salta, gira y queda apoyada a la derecha (x 196–228), y sale la luz del oro. Devuelve arca, corsario {x, suelo}, marineros, luz [x, y] y borda.
// marDelante(R, t, o): 'barco', el costado de la nao (tapa los pies de la tripulación) y la ola grande de primer término (y 160–179); 'abordaje', el arca llena (x 139–197, y 134–160), su tapa, la luz que sube y la que da en las caras (con el mismo o.abre).
export function mar(R, t, o = {}) {
  const enc = o.encuadre === 'abordaje' ? 'abordaje' : 'barco', g = enc === 'abordaje' ? g_abordaje(R, t, o) : g_barco(R, t, o);
  g_apunta(R, `${enc} general`); return { encuadre: enc, camara: 'general', ...g };
}
const V_MAR = { barco: { general: V1('#84c6ec', '#2c4a8c', 112) }, abordaje: { general: V1('#f8c070', '#8e5c34', 160) } };
export function marDelante(R, t, o = {}) { if (o.encuadre === 'abordaje') g_abordajeDelante(R, t, o); else g_barcoDelante(R, t, o); }
// casa(R, t, o): LA CASA BLANCA DE CORTÉS EN COYOACÁN (1521), la pared larga de cal. o.encuadre:
//   'noche' (por defecto): la pared en escorzo suave (x 62–319, y 57–150) con la luna (x 27, y 43), los volcanes, el lago y las luces del pueblo a la izquierda; un farol de hierro (x 172, y 68) que parpadea con dos polillas, un gato en la azotea, un murciélago, un ventanuco con reja (x 80–97) y el portón (x 298). Suelo 160; soldados en x 110, 170 y 236, que pintan lo que tienen a su derecha.
//     o.pinta 0–1 (0): salen a la vez, trazo a trazo y con carbón, la cara con barba y dos bolsas de oro en los carrillos, la montaña de barras con uno abrazado a la de arriba y la corona boca abajo; desde 0,74, la mano que señala; debajo, pintadas viejas medio borradas. Nada se lee como letra ni cifra. Devuelve puntas [[x, y] ×3] (dónde va el carbón de cada uno ahora), sitios (el rectángulo de cada dibujo), soldados, farol, luna y pared.
//   'manana': la pared de frente y a pleno sol, LLENA de pintadas (ocho dibujos distintos, unos frescos y otros gastados); arriba, el volcán con su humo, nubes, la ropa tendida que ondea y una paloma; abajo, el portón (x 210–246, y 104–151), el banco con ollas, el poste, tres gallinas que pican (o.gallinas false las quita) y la sombra de un pirul que se mece. Suelo 162, libre x 56–296.
//     o.abre 0–1 (0): las hojas de la ventana (hueco x 206–250, y 40–80) giran hasta quedar abiertas contra la pared; Cortés se dibuja con R.recorte(g.ventana) en g.cortes {x 220, suelo 87}. El cubo de cal, en x 114–127. o.cal 0–1 (0): de 0 a 0,72 se encala la franja g.franja (x 80–131, y 92–143, encima de la montaña de barras) a brochazos que chorrean; desde 0,74 aparece encima otra corona boca abajo. Devuelve ventana, cortes, puerta, cubo, franja, brocha [x, y] y pintor {x 62, suelo 162}.
// casaDelante(R, t, o): 'noche', el nopal y el maguey de primer término (x 0–64) y las cañas con el carbón atado, de o.manos [[x, y] ×3] a o.puntas (las que devuelve casa), mientras 0 < o.pinta < 1; 'manana', el alféizar con sus claveles y las hojas de la ventana, que tapan a Cortés de cintura para abajo, y la brocha de palo largo, de o.mano [x, y] a la franja, mientras 0 < o.cal < 0,72.
export function casa(R, t, o = {}) {
  const enc = o.encuadre === 'manana' ? 'manana' : 'noche', g = enc === 'manana' ? g_casaManana(R, t, o) : g_casaNoche(R, t, o);
  g_apunta(R, `${enc} general`); return { encuadre: enc, camara: 'general', ...g };
}
const V_CASA = { noche: { general: V1('#14263c', '#8cb4bc', 160) }, manana: { general: V1('#84c6ec', '#fffaf0', 162) } };
export function casaDelante(R, t, o = {}) { if (o.encuadre === 'manana') g_casaMananaDelante(R, t, o); else g_casaNocheDelante(R, t, o); }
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
// orilla(R, t, o): LAS ORILLAS DEL LAGO, 1520–1521. Todas devuelven suelo, libre [x0, x1], horizonte y lo suyo. o.encuadre:
//   'rescate': AL DÍA SIGUIENTE, al amanecer, en el corte de la calzada: los mexicas sacan el oro con redes desde tres canoas y desde los bordes rotos (gente pequeña de la función, con cargadores que pasan por la calzada); en primer término, un muelle de tablas (y 134–179) con petates. o.monton 0–1 (0): crece el montón de en medio (barras con lodo, collares, cuentas).
//     suelo 160; los personajes, en x 60–110 y 200–262 (el montón ocupa x 126–196 y pisa en y 157). Devuelve monton (la punta, para soltar algo encima), petate, canoas, red, casco, ciudad, sol, corte.
//   'amanecer': LA OTRA ORILLA, después de la lluvia: juncos, lodo con charcos, una garza (x 28), un ahuehuete enorme a la derecha con su heno, neblina rosa y la ciudad lejos con hilos de humo; en el agua flotan un sombrero de paja, un pañuelo amarillo y una tabla (o.pasan 0–1 (0,25): pasan de derecha a izquierda).
//     suelo 158; Bernal se sienta en la raíz con T.j_sentado(R, def, ...g.asiento, t, { dir: -1, pies: g.pies, descalzo: true }) (asiento 196, 140). Devuelve asiento, pies, flotan (dónde va cada cosa), sol, ciudad.
//   'puesto': EL PUESTO DE UNA CURANDERA en un pueblo aliado: techo de palma, manojos de hierbas colgados, jarros, fogón con tortillas y olla con vapor (derecha), metate y guajolote (izquierda), niños que juegan a la pelota y la gente del pueblo detrás. La mesa (x 120–210, y 135–156) va en orillaDelante.
//     suelo 160; ella detrás de la mesa en g.curandera (172, 144): asoman la cabeza y los hombros; Bernal delante en x 96; o.piedra 0–1 (0): LA PIEDRITA VERDE ya en la mesa (en orillaDelante; g.piedra es su sitio, 131, 137).
//   'ejercito': UN AÑO DESPUÉS, desde un cerro: por la orilla llega un ejército de muchos pueblos en cinco columnas de colores con sus estandartes de plumas (garza, águila, sol), tambor y polvo dorado; en el lago, trece bergantines de vela; la ciudad blanca al fondo. o.avanza 0–1 (1): cuánto han llegado (y con él asoman las lanzas de delante).
//     suelo 162; Cortés en x 60 y los aliados en x 96 y 130 (libre 44–150). Devuelve cerro, ciudad, barcos, tambor.
// orillaDelante(R, t, o): lo que va por delante de los personajes, con las mismas opciones: los petates de abajo con barras, collares y el casco ('rescate'; o.casco: false lo quita, si alguien ya lo lleva en la mano), los juncos de los lados y una libélula ('amanecer'), la mesa y la canasta de mazorcas ('puesto'), las lanzas y dos estandartes ('ejercito').
// Piezas exportadas: T.j_joya(R, 'collar' | 'cuentas' | 'vaso' | 'cascabel' | 'orejera' | 'casco', x, y, t, o), T.j_sentado (un personaje sentado), T.j_flota(R, 'sombrero' | 'panuelo' | 'tabla', x, y, t), T.j_estandarte(R, x, y, H, pueblo, t).
export function orilla(R, t, o = {}) { return j_vista(R, t, o, 'orilla', J_ORILLA, 'amanecer'); }
const V_ORILLA = { rescate: { general: V1('#e89a8a', '#2f98a4', 160) }, amanecer: { general: V1('#fbdca8', '#5a4a3a', 158) }, puesto: { general: V1('#d8b46c', '#8e5c34', 160) }, ejercito: { general: V1('#84c6ec', '#dcae74', 162) } };
export function orillaDelante(R, t, o = {}) { j_vistaD(R, t, o, J_ORILLA, 'amanecer'); }
// norte(R, t, o): LA LEYENDA DEL NORTE, de 1520 a hoy. o.encuadre:
//   'cargadores': LA LEYENDA, de noche: una fila larguísima de cargadores con bultos y antorchas sale de la ciudad del lago, cruza la loma y sube en vueltas por el cerro hacia el norte (izquierda), bajo la Vía Láctea y una estrella; en medio, cuatro llevan EL SOL DE ORO en unas andas (T.j_andas, r 24). La función pinta la fila entera, que camina de verdad. o.pasan 0–1 (0): cuánto ha avanzado (llévala de 0 a 1 en todo el plano: los pasos van con ella).
//     El suelo es la loma, que baja hacia la derecha: g.sueloEn(x). Atom, el último, en g.cola (se mueve con la fila), con pose 'camina' y su bultito. Devuelve sol, cola, estrella, ciudad.
//   'polvo': DE LA LEYENDA A 1914: la fila en silueta sobre un desierto rojo al atardecer. o.deshace 0–1 (0): el viento barre de derecha a izquierda, la fila y el sol se vuelven polvo de oro, y detrás queda el cielo azul de 1914 con un camino de tierra entre paredones. o.paso: los px que ha andado la fila (0: las andas en x 190); pásala siempre (p. ej. u * 9), o irá con el reloj del episodio.
//     suelo 150, camino y 141–158. El hombre en bicicleta lo pone la escena desde deshace ≈ 0,7: T.j_bici(R, x, 150, t, { dir: -1 }).
//   'desierto': cámara 'general': EL DESIERTO DE UTAH, HOY: monumentos de arenisca, una carretera vacía que se pierde (izquierda), su cerca, salvia, nubes cuya sombra corre por el suelo, un buitre y un coyote que cruza, olfatea, mira y sigue (cada 13 s; o.coyote: segundos de adelanto (1,5); se para en x 206, y 152); los cargadores, transparentes, por y 138: o.quedan 1→0 (1): se apagan uno a uno con un destello de oro. o.corre: los px andados por la fila, si la escena la quiere fijar. suelo 160, libre 188–300 (la cerca, en x 180).
//     cámara 'cerca': DEBAJO DE UNA PIEDRA: una roca plana (x 92–212, y 101–151) que gira sobre su esquina izquierda. o.levanta 0–1 (0): debajo, arena húmeda, tres cochinillas y una lagartija de collar con cara de «¿qué?» (T.j_lagartija). Atom, al doble (s: 2), en g.atom (213, 159), dir -1, pose 'brazos': sus manos caen en g.agarre. Devuelve borde (la esquina que sube), agarre, atom, lagartija (sobre su cabeza, para un icono), angulo.
// norteDelante(R, t, o): lo de delante, con las mismas opciones: magueyes y nopal a contraluz ('cargadores'), rocas y salvia ('polvo'), salvia y una planta rodadora ('desierto'). En 'cargadores' y 'polvo' YA PINTA EL BORDE DE SUEÑO (T.sueno_; o.sueno 0–1 (1); en 'polvo' se va solo con deshace): la escena no lo repite.
// Piezas exportadas: T.j_bici (la bicicleta de 1914), T.j_andas (las andas con el sol), T.j_coyote, T.j_lagartija.
export function norte(R, t, o = {}) { return j_vista(R, t, o, 'norte', J_NORTE, 'cargadores'); }
const V_NORTE = { cargadores: { general: V1('#0c1626', '#5a3a78', 158) }, polvo: { general: V1('#f8c070', '#c4583a', 150) }, desierto: { general: V1('#84c6ec', '#c4583a', 160), cerca: V1('#84c6ec', '#dcae74', 160) } };
export function norteDelante(R, t, o = {}) { j_vistaD(R, t, o, J_NORTE, 'cargadores'); }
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
// estanque(R, t, o): LA LAGUNA SIEMPRE IGUAL (ver la cabecera), en los años de Child (hacia 1990), de día. Pinta los 320 × 180 y devuelve { encuadre, camara, suelo, libre, …geometría }. En casi todos, o.luz 0–1 enciende el símbolo. o.encuadre:
//   'roca' (por omisión): cámara 'general': LA LAGUNA ENTERA, de frente: la concha de arenisca (arriba, la sombra de la visera; franjas en y ≈ 30, 58 y 84; chorreras en x 96, 150 y 250), el símbolo en su losa oscura (206, 62), dos álamos (x 20 y 38), juncos y berros, el
//     reflejo de la pared en el agua (x 34–286, y 112–144), gotas y aros, luz temblorosa al pie de la roca, golondrinas con sus nidos, lagartija, libélulas, pelusas de álamo. LA BOMBA pequeña con su manguera ya en el agua (x 225–274, suelo 158): o.bomba false la quita; o.marcha 0–1 la enciende (vibra, gira, humo); o.palanca 0–1 la baja.
//     o.caracol 0–1: el caracol diminuto que aparece por la arena, de x 176 a x 202 en y 167, con su hilo (sin la opción no sale; o.caracolEn [x0, y0, x1, y1] cambia el camino). Suelo 160 (x 40–210).
//   'roca', cámara 'cerca': CON LA CABEZA HACIA ARRIBA: contrapicado de la pared, que llena el cuadro (la visera y las ramas que cuelgan arriba, las capas que se cierran en arco), con el símbolo grande (s 3, x 206, y 66) y el agua abajo (x 110–320, y 153–180), que le manda reflejos temblorosos; gotas que caen, una golondrina que
//     entra y sale del nido. Child de medio cuerpo a la izquierda (figura() ×2, x 60, suelo 178). o.luz 0–1: el símbolo se enciende y alumbra la roca.
//   'corte': LA LAGUNA EN CORTE: arriba la orilla, la pared y Child sentado en su silla plegable: R.actor en ...g.asiento, quieto, dir 1 (las piernas dobladas las pone estanqueDelante); al lado, su nevera. Abajo el agua clara con haces de sol, peces, plantas, una salamandra y dos patos que reman; la roca con raíces, fósiles, una grieta que
//     gotea y la madriguera de una ardilla que se asoma; y, debajo del fondo de arena, LO QUE ÉL IMAGINABA: una cámara de piedra con el sol, las barras, la máscara y las vasijas: o.imagina 0–1 (0): se abre desde el sol, con borde de luz, y el oro sube por las grietas hasta el agua. La escena añade T.sueno_.
//   'orilla': LA ORILLA, de lado: la pared que huye hacia la izquierda con la laguna al pie y una boya de buceo, cielo con nubes y mesas lejanas; la camioneta crema con la caja abierta (x 0–110), toallas, tanques de aire, un termo que humea, aletas, un tanque de pie, el hornillo con la cafetera y UN CUERVO que escucha (x 247, y 129).
//     Child sentado en la puerta de la caja: R.actor en ...g.asiento, quieto, dir 1 (las piernas que cuelgan, en estanqueDelante). Los buzos recién salidos, x 150 y 186, suelo 160; T.m_manta, después de cada uno, les pone la manta (si no levantan los brazos).
//   'cerca': EL TERRENO ES SUYO: el camino de tierra que va a la laguna (al fondo, en su domo de roca, con el símbolo y la camioneta), y la cerca de postes en perspectiva que lo cierra, con un cartel de no cavar y UNA VACA que mira y rumia. o.clava 0–1 (0): el último poste (x 127, suelo 160) baja a cinco golpes de mazo: en cada quinto de
//     o.clava, el golpe cae al 0,55 (g.golpe: true mientras tiembla). o.alambre 0–1 (0): se tienden los hilos del poste del cartel al último (hasta 0,5) y de ahí al más cercano. Child en x 98 con T.m_mazo; Atom en x 196–200 con T.m_rollo; suelo 160.
//   'bomba': cámara 'general': LA BOMBA ENORME en primer término (x 171–302, y 52–160), con su volante, su escape, su manómetro y su palanca roja; detrás, la laguna desde la otra punta (la pared huye hacia la derecha) y un cumulonimbo; la manguera azul baja por la arena, pasa por las manos de Child y entra en el agua. o.marcha 0–1:
//     vibra, gira el volante, echa humo, el agua corre por la manguera y se arremolina en la punta; o.palanca 0–1. Child en x 90, suelo 160, dir -1, con sostiene: g.jala (87, 150); o.jala [x, y] mueve la manguera a otras manos.
//   'bomba', cámara 'cerca': LA MANGUERA CRUZA EL CUADRO de lado a lado (y 118–146) y por encima pasa EL CARACOL, pequeño pero en el centro de todas las miradas: o.cruza 0–1 (0): va de x 90 a x 230, dejando un hilito brillante; o.esconde 0–1: mete los cuernos (un susto); o.caracol false lo quita; o.marcha 0–1: la manguera late. Detrás de él, el agua a
//     contraluz; a la izquierda, la bióloga (x 40) y Child (x 66), suelo 112; a la derecha, el trozo de bomba con su pedal rojo: Atom, de pie encima, en ...g.atom (271, 103); o.palanca 0–1 lo baja (y Atom con él).
// estanqueDelante(R, t, o), después de los actores y con las mismas opciones: los juncos de las esquinas ('roca', 'orilla', 'bomba'), las piernas de Child y la silla ('corte'), sus piernas que cuelgan ('orilla'), el poste más cercano con sus alambres ('cerca'), y LA MANGUERA CON EL CARACOL ('bomba' cerca).
// Piezas para las escenas: T.m_caracol (el caracol, a cualquier tamaño), T.m_manta, T.m_mazo y T.m_rollo (cada una, con su cabecera).
export function estanque(R, t, o = {}) {
  const enc = m_VISTAS[o.encuadre] ? o.encuadre : 'roca', cam = m_VISTAS[enc][o.camara] ? o.camara : 'general';
  const g = m_VISTAS[enc][cam](R, t, o); R.recorte(null); m_apunta(R, `${enc} ${cam}`, o);
  return { encuadre: enc, camara: cam, ...g };
}
const V_ESTANQUE = { roca: { general: V1('#c4583a', '#23787a', 160), cerca: V1('#e88a5c', '#8e3626', 178) }, corte: { general: V1('#23787a', '#561e1a', 62) }, orilla: { general: V1('#c4583a', '#f4d8a4', 160) }, cerca: { general: V1('#84c6ec', '#dcae74', 160) }, bomba: { general: V1('#c4583a', '#5fa048', 160), cerca: V1('#23787a', '#2c4a8c', 112) } };
export function estanqueDelante(R, t, o = {}) {
  const enc = m_VISTAS[o.encuadre] ? o.encuadre : 'roca', cam = m_VISTAS[enc][o.camara] ? o.camara : 'general';
  m_DELANTE[`${enc} ${cam}`]?.(R, t, o); R.recorte(null);
}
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

// las vistas de oro y lo que cada una pinta por delante de los personajes
const a_VORO = { montana: (R, t, o) => a_montana(R, t, o), fragua: (R, t, o) => a_fragua(R, t, o), metamorfosis: (R, t, o) => a_metamorfosis(R, t, o), tres: (R, t, o) => a_tres(R, t, o) };

const a_VOROD = { montana: (R, t, o) => a_montanaDelante(R, t, o), fragua: (R, t, o) => a_fraguaDelante(R, t, o) };

const a_P = pal({
  oro0: '#3c1c08', oro1: '#6a3a10', oro2: '#97581a', oro3: '#c47e1e', oro4: '#e09c2a', oro5: '#f6bc36', oro6: '#fcd25e', oro7: '#ffe68c', oro8: '#fff6c0',
  tur0: '#0e4a56', tur1: '#1c7c84', tur2: '#2fa8a4', tur3: '#56d0c0', tur4: '#a4f2dc', concha: '#f6efdc', conchaS: '#c8b494', coral: '#e0584a', coralS: '#96303a', coralL: '#ff9a80',
  ladr: '#8a4a34', ladrL: '#b4694a', ladrS: '#5e2e24', ladrK: '#371a18', hollin: '#1e1418', junta: '#4a2c26',
  viga: '#6a4428', vigaL: '#94643a', vigaS: '#432a1a', vigaSS: '#291910', hierro: '#4a4c58', hierroL: '#7e8290', hierroS: '#2c2c36', barro: '#a85e38', barroL: '#d08a58', barroS: '#74391f', barroSS: '#48210f',
});

// la rampa del oro, de lo más oscuro a lo más claro
const a_ORO = [a_P.oro0, a_P.oro1, a_P.oro2, a_P.oro3, a_P.oro4, a_P.oro5, a_P.oro6, a_P.oro7, a_P.oro8];

// a_lim: acota v entre a y b; a_suave: 0–1 suavizado entre a y b
const a_lim = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);

const a_suave = (a, b, v) => { const u = a_lim((v - a) / (b - a)); return u * u * (3 - 2 * u); };

// a_rampa(P, v, x, y, d): el color de la rampa P para la luz v (0–1), tramado; d: cuánta trama
const a_rampa = (P, v, x, y, d = 1) => P[Math.round(a_lim(v * (P.length - 1) + (z_bay(x, y) - 0.5) * d, 0, P.length - 1))];

// a_au: el oro con la luz v en (x, y)
const a_au = (v, x, y, d = 0.9) => a_rampa(a_ORO, v, x, y, d);

// a_bufer(R, k, f): pinta f una sola vez en un búfer (vacío: 0) y lo guarda con la clave k
const a_BUF = new Map();

// a_bufer: el búfer k, que se pinta una sola vez con f
const a_bufer = (R, k, f) => { let b = a_BUF.get(k); if (!b) { b = R.nuevo(); const prev = R.usar(b); f(b); R.usar(prev); a_BUF.set(k, b); } return b; };

// a_pega(R, b, dx, dy, y0, y1): copia lo pintado (≠ 0) de un búfer, corrido (dx, dy), entre las filas y0 e y1
const a_pega = (R, b, dx = 0, dy = 0, y0 = 0, y1 = 179) => { const B = R.buf; dx = Math.round(dx); dy = Math.round(dy); for (let y = Math.max(0, y0, dy); y <= Math.min(179, y1, 179 + dy); y++) for (let x = Math.max(0, dx), n = Math.min(319, 319 + dx); x <= n; x++) { const c = b[(y - dy) * 320 + x - dx]; if (c) B[y * 320 + x] = c; } };

// a_mz: mezcla el píxel (x, y) del cuadro con el color c
const a_mz = (R, x, y, c, f) => { x |= 0; y |= 0; if (x < 0 || y < 0 || x > 319 || y > 179) return; const i = y * 320 + x; R.pset(x, y, z_mez(R.buf[i], c, f)); };

// a_RUIDO: ruido suave de 512 × 256 que se repite sin costura (nubes, humo, manchas); a_ru(x, y) lo lee, 0–1
let a_RUIDO = null;

// a_ruido: el ruido suave de 512 × 256 que se repite sin costura; a_ru(x, y): lo lee
function a_ruido() {
  if (a_RUIDO) return a_RUIDO; a_RUIDO = new Float32Array(512 * 256);
  let amp = 0.52; for (const p of [64, 32, 16, 8, 4]) { const nx = 512 / p, ny = 256 / p; for (let y = 0; y < 256; y++) for (let x = 0; x < 512; x++) { const X = x / p, Y = y / p, i = Math.floor(X), j = Math.floor(Y), u = X - i, v = Y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v), q = (m, n) => h(((m % nx) + nx) % nx, ((n % ny) + ny) % ny, 600 + p);
    a_RUIDO[y * 512 + x] += amp * ((q(i, j) * (1 - a) + q(i + 1, j) * a) * (1 - b) + (q(i, j + 1) * (1 - a) + q(i + 1, j + 1) * a) * b); } amp *= 0.5; }
  return a_RUIDO;
}

const a_ru = (x, y) => a_ruido()[((y & 255) << 9) | (x & 511)];

// a_pon(R, w, h, x, y, ang, f, o): ESTAMPA UN OBJETO con su sombra y su contorno: f(u, v, X, Y, i, j) da el color (o 0) en coordenadas propias (u, v), giradas ang; (i, j), sin girar, para la luz. o.k: contorno; o.s: lo que cae la sombra
function a_pon(R, w, hh, x, y, ang, f, o = {}) {
  const m = Math.ceil(Math.hypot(w, hh) / 2) + 2, n = 2 * m + 1, G = new Uint32Array(n * n), c = Math.cos(ang), s = Math.sin(ang), k = o.k ?? a_P.oro0, S = o.s ?? 2, X0 = Math.round(x), Y0 = Math.round(y);
  for (let j = -m; j <= m; j++) for (let i = -m; i <= m; i++) { const u = i * c + j * s, v = -i * s + j * c; if (Math.abs(u) > w / 2 + 0.5 || Math.abs(v) > hh / 2 + 0.5) continue; G[(j + m) * n + i + m] = f(u, v, X0 + i, Y0 + j, i, j) || 0; }
  const g = (i, j) => (i < -m || j < -m || i > m || j > m ? 0 : G[(j + m) * n + i + m]);
  if (S) for (let j = -m; j <= m + S; j++) for (let i = -m; i <= m + S; i++) if (!g(i, j) && g(i - S, j - S)) a_mz(R, X0 + i, Y0 + j, a_P.oro0, 0.55);
  for (let j = -m; j <= m; j++) for (let i = -m; i <= m; i++) { const q = g(i, j); if (q) R.pset(X0 + i, Y0 + j, q); else if (k && (g(i - 1, j) || g(i + 1, j) || g(i, j - 1) || g(i, j + 1))) R.pset(X0 + i, Y0 + j, k); }
}

// a_brilla: un destello de cuatro puntas en (x, y), de tamaño v (0–1)
const a_brilla = (R, x, y, v, c = C.oroLL) => { if (v <= 0.12) return; const n = Math.round(v * 4); R.pset(x, y, c); for (let i = 1; i <= n; i++) for (const [a, b] of [[i, 0], [-i, 0], [0, i], [0, -i]]) a_mz(R, x + a, y + b, c, 0.95 - i / (n + 1) * 0.75); };

// a_disco: pectoral redondo de radio r; e 0,4–1: visto de canto; k: 0 flor de cuatro pétalos, 1 rayos, 2 centro de mosaico turquesa, 3 greca en espiral
const a_disco = (R, x, y, r, k = 0, e = 1, ang = 0) => a_pon(R, r * 2, r * 2 * e, x, y, ang, (u, v, X, Y, i, j) => {
  const a = u / r, b = v / (r * e), d = Math.hypot(a, b); if (d > 1.02) return 0; const an = Math.atan2(b, a), l = 0.56 - (i + j * 1.2) / (r * 1.6) * 0.24;
  if (d > 0.84) return a_au(l + (Math.floor(an * r * 0.62) % 2 ? 0.2 : -0.12), X, Y, 0.4); if (d > 0.7) return a_au(l - 0.32, X, Y, 0.4);
  if (k === 2) { if (d > 0.56) return a_au(l + 0.18, X, Y); const q = h(X >> 1, Y >> 1, 611); return q < 0.16 ? a_P.tur0 : q < 0.42 ? a_P.tur1 : q < 0.74 ? a_P.tur2 : q < 0.93 ? a_P.tur3 : a_P.tur4; }
  if (d < 0.2) return a_au(l + 0.3, X, Y); if (d < 0.3) return a_au(l - 0.34, X, Y);
  if (k === 0) return a_au(l + (Math.cos(an * 4) > 0.1 ? 0.16 : -0.24), X, Y); if (k === 1) return a_au(l + (Math.cos(an * 8) > 0 ? 0.2 : -0.2), X, Y);
  return a_au(l + (Math.sin(an * 1 + d * 16) > 0 ? 0.18 : -0.24), X, Y);
});

// a_mascara: máscara de mosaico turquesa de alto H (16–34), serena, con ojos y dientes de concha, diadema y orejeras de oro
const a_mascara = (R, x, y, H, ang = 0) => { const W = H * 0.96; a_pon(R, W, H, x, y, ang, (u, v, X, Y, i, j) => {
  const a = u / (W / 2), b = v / (H / 2), au = Math.abs(a), l = 0.55 - (i + j) / H * 0.34;
  if (au > 0.72 && Math.hypot((au - 0.84) / 0.17, (b - 0.12) / 0.17) < 1) return Math.hypot((au - 0.84) / 0.17, (b - 0.12) / 0.17) < 0.4 ? C.jade : a_au(l + 0.12, X, Y);   // las orejeras
  const w = b < -0.5 ? 0.74 : b < 0.3 ? 0.74 - (b + 0.5) * 0.02 : 0.72 * Math.sqrt(Math.max(0, 1 - Math.pow((b - 0.3) / 0.72, 2))); if (au > w || b < -1) return 0;
  if (b < -0.62) return b < -0.9 || b > -0.7 ? a_au(l + 0.24, X, Y, 0.4) : (Math.floor((u + 100) / Math.max(2, H / 9)) % 2 ? a_P.coral : a_au(l, X, Y));   // la diadema
  const ey = (b + 0.2) / 0.13, ex = (au - 0.36) / 0.21;   // los ojos de concha, almendrados
  if (ex * ex + ey * ey < 1) return Math.hypot(ex * 0.21 * W, ey * 0.13 * H) < H * 0.055 ? a_P.oro0 : a_P.concha; if (ex * ex + ey * ey < 2) return a_P.tur0;
  if (au < 0.13 && b > -0.32 && b < 0.26) return au < 0.05 ? a_P.tur4 : a < 0 ? a_P.tur3 : a_P.tur1; if (au < 0.22 && b >= 0.18 && b < 0.28) return a_P.tur0;   // la nariz
  if (Math.abs(b - 0.52) < 0.1 && au < 0.34) return Math.abs(b - 0.52) < 0.055 ? (Math.floor((u + 100) / 2) % 2 ? a_P.concha : a_P.conchaS) : a_P.coralS;   // la boca
  const T = H > 22 ? 3 : 2, cx = Math.floor((u + 200) / T), cy = Math.floor((v + 200) / T), q = h(cx, cy, 612) * 0.7 + l * 0.6; if (T === 3 && ((Math.floor(u + 200) % T === 0) || (Math.floor(v + 200) % T === 0)) && h(cx, cy, 613) < 0.5) return a_P.tur1;
  return q < 0.36 ? a_P.tur0 : q < 0.54 ? a_P.tur1 : q < 0.8 ? a_P.tur2 : q < 1.0 ? a_P.tur3 : a_P.tur4;
}); };

// a_vaso: copa de oro de alto H con su pie, una franja de grecas o de turquesas (k) y la boca abierta
const a_vaso = (R, x, y, H, ang = 0, k = 0) => { const W = H * 0.8; a_pon(R, W, H, x, y, ang, (u, v, X, Y) => {
  const b = v / H + 0.5, w = (b < 0.1 ? 0.5 : b < 0.56 ? 0.46 - (b - 0.1) * 0.22 : b < 0.62 ? 0.3 : b < 0.8 ? 0.13 : 0.13 + (b - 0.8) * 1.35) * W; if (Math.abs(u) > w) return 0;
  const q = u / w; if (b < 0.1) return Math.abs(q) > 0.8 || b < 0.03 ? a_au(0.86, X, Y) : a_P.oro0; if (b < 0.16) return a_au(0.8 - q * 0.3, X, Y);
  if (b > 0.28 && b < 0.44) { if (k) return Math.floor((u + 100) / 3) % 2 ? a_P.tur2 : a_P.tur4; if (Math.floor((u + 100) / 2) % 2) return a_au(0.3 - q * 0.1, X, Y); }
  return a_au(0.62 - q * 0.34 + (q > -0.55 && q < -0.25 ? 0.24 : 0) - (q > 0.7 ? 0.12 : 0), X, Y);
}); };

// a_cuenco: cuenco de oro de ancho W lleno de cuentas de jade y de oro
const a_cuenco = (R, x, y, W, ang = 0) => { const H = W * 0.72; a_pon(R, W, H, x, y, ang, (u, v, X, Y) => {
  const b = v / H + 0.5, q = u / (W / 2); if (b < 0.36) { if (Math.hypot(q * 1.1, (b - 0.36) / 0.36) > 1) return 0; const c = h(X >> 1, Y >> 1, 614); return c < 0.3 ? C.jade : c < 0.45 ? C.jadeL : c < 0.6 ? C.jadeS : a_au(c, X, Y); }
  if (Math.abs(q) > Math.sqrt(Math.max(0, 1 - Math.pow((b - 0.36) / 0.66, 2)))) return 0; if (b < 0.48) return a_au(0.88 - q * 0.2, X, Y, 0.4); if (b > 0.62 && b < 0.7) return a_au(0.24, X, Y); return a_au(0.56 - q * 0.36, X, Y);
}); };

// a_cascabel: cascabel de oro de radio r, con su argolla y su ranura; a_cuenta: bola (oro, jade, coral o turquesa)
const a_cascabel = (R, x, y, r) => a_pon(R, r * 2, r * 2 + 3, x, y, 0, (u, v, X, Y) => { const b = v - 1, d = Math.hypot(u, b) / r; if (v < -r + 0.6 && Math.abs(u) < 1.6) return a_P.oro3; if (d > 1.05) return 0; if (Math.abs(u) < 0.6 && b > r * 0.1) return a_P.oro0; return a_au(0.62 - (u + b) / r * 0.3, X, Y, 0.5); }, { s: 1 });

// a_cuenta: una cuenta redonda de oro, jade, coral o turquesa (sus rampas, en a_CUENTAS)
const a_CUENTAS = { oro: a_ORO, jade: [C.jadeS, C.jadeS, C.jade, C.jade, C.jadeL], coral: [a_P.coralS, a_P.coralS, a_P.coral, a_P.coral, a_P.coralL], tur: [a_P.tur0, a_P.tur1, a_P.tur2, a_P.tur3, a_P.tur4] };

const a_cuenta = (R, x, y, r, col = 'oro', s = 1) => a_pon(R, r * 2, r * 2, x, y, 0, (u, v, X, Y) => { const d = Math.hypot(u, v) / r; return d > 1.08 ? 0 : a_rampa(a_CUENTAS[col], 0.58 - (u + v) / r * 0.32, X, Y, 0.3); }, { s });

// a_aro: brazalete u orejera: un aro de radio r y grueso g, de canto e; col: el color del centro (sin él, hueco)
const a_aro = (R, x, y, r, g, e = 1, ang = 0, col = null) => a_pon(R, r * 2, r * 2 * e, x, y, ang, (u, v, X, Y, i, j) => { const d = Math.hypot(u, v / e), l = 0.6 - (i + j) / r * 0.26; if (d > r + 0.3) return 0; if (d < r - g) return col ? (d < (r - g) * 0.45 ? C.jadeL : a_CUENTAS[col][2]) : 0; return a_au(l + (d > r - 1.1 ? -0.12 : 0.1) + (Math.floor(Math.atan2(v, u) * 5) % 2 ? 0.1 : -0.08), X, Y, 0.4); });

// a_barra: LA BARRA de siempre (T.barraOro) con su sombra debajo
const a_barra = (R, x, y, w, t, o = {}) => { const A = o.alto ?? Math.max(3, w * 0.2), g = o.ang ?? 0, c = Math.cos(g), s = Math.sin(g), m = Math.ceil(w / 2 + A); if (o.sombra !== 0) for (let j = -m; j <= m; j++) for (let i = -m; i <= m; i++) { const u = i * c + j * s, v = -i * s + j * c; if (Math.abs(u) < w / 2 && Math.abs(v) < A / 2 + 0.6) a_mz(R, Math.round(x) + i + 2, Math.round(y) + j + 3, a_P.oro0, 0.62); } return barraOro(R, x, y, w, t, o); };

// a_plancha: plancha de oro repujada, de w × hh, con un ave o una greca marcada
const a_plancha = (R, x, y, w, hh, ang = 0) => a_pon(R, w, hh, x, y, ang, (u, v, X, Y, i, j) => { const bu = w / 2 - Math.abs(u), bv = hh / 2 - Math.abs(v), l = 0.62 - (i + j) / (w + hh) * 0.34; if (bu < 0 || bv < 0) return 0; if (bu < 1.2 || bv < 1.2) return a_au(l + 0.2, X, Y, 0.4); if (bu < 2.4 || bv < 2.4) return a_au(l - 0.24, X, Y, 0.4); const q = (Math.floor((u + 60) / 3) + Math.floor((v + 60) / 3) * 2) % 5; return a_au(l + (q === 0 ? 0.22 : q === 2 ? -0.2 : 0), X, Y); });

// a_escudo: chimalli de radio r: aro de oro, mosaico turquesa, un disco de oro en medio y el fleco de plumas por debajo
const a_escudo = (R, x, y, r) => { a_pon(R, r * 1.8, r * 1.1, x, y + r * 1.1, 0, (u, v, X, Y) => { const f = Math.floor((u + 60) / 3), L = r * 0.5 + (h(f, 1, 615) - 0.5) * 5 - Math.abs(u) * 0.25; if (v > L - 2 || Math.abs(u) > r * 0.86) return 0; const p = Math.floor(u + 60) % 3; return v > L - 5 ? (p ? C.jade : C.jadeS) : f % 3 === 0 ? (p ? a_P.coral : a_P.coralS) : p === 1 ? C.jadeL : p ? C.jade : C.jadeS; });
  a_pon(R, r * 2, r * 2, x, y, 0, (u, v, X, Y) => { const d = Math.hypot(u, v) / r, an = Math.atan2(v, u), l = 0.6 - (u + v) / r * 0.22; if (d > 1.02) return 0; if (d > 0.86) return a_au(l + (Math.floor(an * 6) % 2 ? 0.16 : -0.12), X, Y, 0.4); if (d > 0.46) { const q = h(X >> 1, Y >> 1, 616); if (Math.abs(d - 0.66) < 0.05) return a_P.coral; return q < 0.25 ? a_P.tur1 : q < 0.7 ? a_P.tur2 : a_P.tur3; } if (d > 0.4) return a_P.oro1; return a_au(l + 0.12 + (Math.cos(an * 4) > 0.3 ? 0.14 : -0.14), X, Y); }); };

// a_collar: collar de cuentas por los puntos P (una curva suave), con cuentas de oro, jade y coral y cascabeles colgando
const a_collar = (R, P, r = 2, k = 0) => { const L = []; for (let q = 0; q + 1 < P.length; q++) { const [ax, ay] = P[q], [bx, by] = P[q + 1], n = Math.max(1, Math.round(Math.hypot(bx - ax, by - ay) / 1)); for (let i = 0; i < n; i++) L.push([ax + (bx - ax) * i / n, ay + (by - ay) * i / n]); }
  for (let i = 0, n = 0; i < L.length; i += Math.round(r * 2.1), n++) { const [x, y] = L[i]; if (n % 3 === 1) a_cascabel(R, x, y + r * 2 + 2, r + 0.4); a_cuenta(R, x, y, r, n % 3 === 1 ? 'oro' : ['jade', 'coral', 'tur'][(n + k) % 3]); } };

// a_curva: puntos de una curva que cuelga entre (x0, y0) y (x1, y1), con c de comba
const a_curva = (x0, y0, x1, y1, c, n = 12) => Array.from({ length: n + 1 }, (_, i) => { const u = i / n; return [x0 + (x1 - x0) * u, y0 + (y1 - y0) * u + Math.sin(u * Math.PI) * c]; });

// a_tortuga y a_rana: dos figuritas de oro macizo
const a_tortuga = (R, x, y, s = 1, ang = 0) => a_pon(R, 16 * s, 11 * s, x, y, ang, (u, v, X, Y, i, j) => { const a = u / s, b = v / s, d = Math.hypot(a / 5.6, b / 4.4), l = 0.6 - (i + j) / (12 * s) * 0.3; if (d < 1) return a_au(l + (d > 0.84 ? -0.26 : (Math.floor(a + 20) % 3 === 0 || Math.floor(b + 20) % 3 === 0) ? -0.2 : 0.16), X, Y, 0.4); if (Math.hypot((a - 6.6) / 1.8, b / 1.5) < 1) return a > 7 && Math.abs(b) < 0.6 ? a_P.oro0 : a_au(l + 0.14, X, Y); if (Math.abs(Math.abs(a) - 3.6) < 1.3 && Math.abs(b) < 5.4) return a_au(l, X, Y); return 0; });

// el perfil de la montaña: centro x 218; a_ladera(y): el medio ancho en la fila y del búfer (sin hundir)
const a_MX = 218, a_ladera = (y) => { const s = a_lim((y - 50) / 102, 0, 1.3); return s <= 0 ? 0 : 20 + 66 * s + 13 * s * s; };

// la altura del sol
const a_ARRIBA = 46;   // y del centro del sol sin hundir

// a_nubesNoche: el cielo de la noche de la huida: tres capas de nubes tramadas a tres velocidades, el claro por donde se adivina la luna y la bruma del horizonte (hasta la fila y1)
const a_CN = pal({ c0: '#0a1220', c1: '#0e1a2c', c2: '#14263c', c3: '#1a3048', c4: '#223f58', c5: '#2c506a', c6: '#3c667c', c7: '#547f92' });

// la rampa de las nubes de noche
const a_CNR = Object.values(a_CN);

// a_nubesNoche: el cielo de noche hasta la fila y1, con sus nubes a la deriva y la luna en luna [x, y]
function a_nubesNoche(R, t, y1, luna = [150, 26]) {
  const B = R.buf, N = a_ruido(); for (let y = 0; y < y1; y++) { const a = Math.round(t * 5), b = Math.round(t * 2.2), c = Math.round(t * 9), g = y / y1;
    for (let x = 0; x < 320; x++) {
      const n1 = N[((y * 2 + 40) & 255) * 512 + ((x + b) & 511)], n2 = N[((y * 3 + 130) & 255) * 512 + ((x + a + 200) & 511)], n3 = N[((y * 4 + 60) & 255) * 512 + ((x * 2 + c) & 511)], d = 1 - Math.min(1, Math.hypot((x - luna[0]) / 90, (y - luna[1]) / 44));
      let v = 0.13 + g * g * 0.3 + (n1 > 0.52 ? (n1 - 0.52) * 1.5 : (n1 - 0.52) * 0.5) + (n2 > 0.56 ? (n2 - 0.56) * 1.1 : 0) - (n3 > 0.6 ? (n3 - 0.6) * 0.9 : 0) + d * d * 0.34 * (1.5 - n2 * 1.4);
      v += (z_bay(x, y) - 0.5) * 0.11; B[y * 320 + x] = a_CNR[v < 0 ? 0 : v > 0.99 ? 7 : (v * 8) | 0]; } }
}

// a_ciudadNoche: al fondo, sobre el horizonte hor, la ciudad del lago en azul: casas bajas con azotea, el gran templo con sus dos casitas y el humo de los braseros (las luces, aparte)
function a_ciudadNoche(R, hor) {
  const { rect, pset } = R, A0 = hex('#1c3852'), A1 = hex('#274a66'), A2 = hex('#15293e'), AL = hex('#3a6480');
  for (let x = -4, k = 0; x < 324; k++) { const w = 7 + Math.floor(h(k, 1, 620) * 11), a = 4 + Math.floor(h(k, 2, 620) * 7), y = hor - a, c = k % 2 ? A0 : A1; rect(x, y, x + w, hor, c); rect(x, y, x + w, y, AL); rect(x + w - 1, y + 1, x + w, hor, A2); if (k % 3 === 0) { rect(x + 2, y - 3, x + 5, y, A1); rect(x + 2, y - 3, x + 5, y - 3, AL); } if (w > 9) rect(x + 4, hor - 3, x + 5, hor, A2); if (k % 4 === 1) for (let i = 0; i < 4; i++) { pset(x + 3, y - 2 - i, A2); pset(x + 2 + (i & 1) * 2, y - 3 - i, A2); } x += w + 1; }
  const templo = (cx, s) => { for (let k = 0; k < 5; k++) { const w = (20 - k * 3) * s, y0 = hor - Math.round((k + 1) * 5 * s), y1 = hor - Math.round(k * 5 * s); rect(cx - w, y0, cx + w, y1, k % 2 ? A1 : A0); rect(cx - w, y0, cx + w, y0, AL); rect(cx + w - 2 * s, y0 + 1, cx + w, y1, A2); } for (const d of [-1, 1]) { const ex = cx + d * 3.5 * s; for (let y = hor - Math.round(25 * s); y <= hor; y++) rect(ex - 2 * s, y, ex + 2 * s, y, y % 2 ? AL : A1); const yt = hor - Math.round(25 * s); rect(cx + d * 5 * s - 3 * s, yt - 7 * s, cx + d * 5 * s + 3 * s, yt, A0); rect(cx + d * 5 * s - 3 * s, yt - 7 * s, cx + d * 5 * s + 3 * s, yt - 6 * s, AL); rect(cx + d * 5 * s - 1, yt - 3 * s, cx + d * 5 * s + 1, yt, a_CN.c0); } };
  templo(148, 1); templo(40, 0.6); templo(292, 0.55);
}

// las antorchas de la ciudad: [x, y] sobre el horizonte
const a_ANT = [[12, 104], [28, 100], [58, 103], [84, 105], [104, 101], [124, 104], [143, 79], [153, 79], [160, 103], [176, 105], [198, 102], [226, 104], [250, 101], [274, 104], [300, 98], [312, 104]];

// a_aguaC: el color del agua negra del lago en (x, y), con el horizonte en hor: ondas largas que se aprietan hacia el fondo
const a_AG = pal({ a0: '#070e1a', a1: '#0c1828', a2: '#122438', a3: '#1a3449', a4: '#28505f', a5: '#447a86' }), a_AGR = Object.values(a_AG);

// a_aguaC: el color del agua negra del lago en (x, y); hor: el horizonte
function a_aguaC(x, y, t, hor) {
  const d = (y - hor) / (180 - hor), f = 0.34 / (0.35 + d * 1.5), a = Math.sin(x * f + y * 2.3 + t * 1.3 + Math.sin(y * 0.8 + t * 0.6) * 2), b = Math.sin(x * f * 0.43 - t * 0.9 + y * 1.1 + Math.sin(x * 0.03 + t * 0.3) * 1.6), q = a * 0.55 + b * 0.55;
  let v = 0.36 - d * 0.2 + (q > 0.62 ? (q - 0.62) * 1.1 : q < -0.5 ? (q + 0.5) * 0.3 : 0); v += (z_bay(x, y) - 0.5) * 0.1; return a_AGR[v < 0 ? 0 : v > 0.99 ? 5 : (v * 6) | 0];
}

// a_montonFijo(R, capa): el tesoro amontonado, en su búfer: capa 0, lo que queda detrás del sol; capa 1, lo de delante. Las piezas grandes van a mano; el resto, a filas, de arriba (lejos) a abajo (cerca)
function a_montonFijo(R, capa) {
  const { pset } = R, L = [], add = (y, f) => L.push([y, f]);
  // el fondo: granos y cuentas en sombra, para que entre pieza y pieza haya oro oscuro y no un color liso
  const y0 = capa ? 66 : 48; for (let y = y0; y < 180; y++) { const w = a_ladera(y) - 2 + Math.sin(y * 0.9) * 1.5; for (let x = Math.round(a_MX - w); x <= a_MX + w; x++) { if (capa && y < 74 && Math.abs(x - a_MX) < (74 - y) * 2.2) continue; const cy = Math.floor(y / 4), cx = Math.floor((x + (cy % 2) * 2) / 4), i = ((x + (cy % 2) * 2) % 4) - 1.5, j = (y % 4) - 1.5, q = h(cx, cy, 621), v = 0.12 + q * 0.3 - (i + j) * 0.07; pset(x, y, Math.hypot(i, j) > 1.9 ? a_P.oro0 : a_au(v, x, y, 0.6)); } }
  const T0 = capa ? 72 : 50, T1 = capa ? 182 : 74;
  for (let y = T0, f = 0; y < T1; y += 6, f++) { const w = a_ladera(y), z = 0.85 + (y - 50) / 260; for (let x = a_MX - w + 1 + (f % 2) * 4, k = 0; x < a_MX + w; k++) { const a = h(f, k, 622), b = h(f, k, 623), X = x + (b - 0.5) * 4, Y = y + (h(f, k, 624) - 0.5) * 4, g = (h(f, k, 625) - 0.5) * 1.6; x += 7 + b * 5;
    if (capa && Y < 76 && Math.abs(X - a_MX) < 12) continue;
    add(Y, () => (a < 0.2 ? a_cuenta(R, X, Y, 2.4 * z, ['oro', 'jade', 'oro', 'coral', 'tur'][Math.floor(b * 5)], 1) : a < 0.36 ? a_cascabel(R, X, Y, 2.8 * z) : a < 0.54 ? a_disco(R, X, Y, 5.4 * z, Math.floor(b * 4), 0.62 + b * 0.38, g) : a < 0.66 ? a_aro(R, X, Y, 5 * z, 1.9, 0.6 + b * 0.4, g, b < 0.4 ? 'jade' : null) : a < 0.8 ? a_barrita(R, X, Y, (14 + b * 7) * z, g) : a < 0.88 ? a_plancha(R, X, Y, 11 * z, 8 * z, g) : a < 0.94 ? a_tortuga(R, X, Y, 0.62 * z, g) : a_cuenco(R, X, Y, 11 * z, g * 0.4))); } }
  if (capa) {   // las piezas grandes, que se leen de una en una
    add(92, () => a_vaso(R, 196, 86, 25, -0.22, 1)); add(96, () => a_disco(R, 244, 90, 12, 2, 0.9, 0.2)); add(100, () => a_barra(R, 220, 92, 34, 0, { ang: -0.18 }));
    add(116, () => a_mascara(R, 184, 110, 27, -0.16)); add(113, () => a_barra(R, 222, 110, 42, 0, { ang: 0.12 })); add(120, () => a_escudo(R, 258, 108, 14)); add(124, () => a_cuenco(R, 214, 126, 21, 0.06));
    add(131, () => a_barra(R, 160, 131, 38, 0, { ang: -0.42 })); add(135, () => a_disco(R, 188, 139, 13, 1, 0.92, -0.2)); add(134, () => a_barra(R, 241, 135, 48, 0, { ang: -0.1 })); add(140, () => a_mascara(R, 280, 134, 24, 0.2));
    add(150, () => a_barra(R, 218, 150, 50, 0, { ang: 0.08 })); add(152, () => a_barra(R, 146, 151, 40, 0, { ang: 0.14 })); add(154, () => a_vaso(R, 256, 151, 24, 0.5, 0)); add(158, () => a_barra(R, 294, 153, 40, 0, { ang: 0.4 })); add(168, () => a_disco(R, 176, 164, 15, 0, 0.8, 0)); add(172, () => a_barra(R, 236, 168, 52, 0, { ang: -0.06 }));
    add(121.5, () => a_collar(R, a_curva(228, 118, 254, 128, 9), 2, 0)); add(145, () => a_collar(R, a_curva(196, 128, 170, 150, 6), 2, 1)); add(103, () => a_collar(R, a_curva(206, 98, 176, 92, 8), 1.8, 2)); add(146, () => a_collar(R, a_curva(262, 128, 306, 146, 4), 2, 0));
  }
  L.sort((a, b) => a[0] - b[0]); for (const [, f] of L) f();
  // el volumen: la luz le llega al centro de arriba; hacia la derecha, hacia abajo y en los bordes se va quedando en sombra
  const B = R.buf; for (let y = 40; y < 180; y++) for (let x = 100; x < 320; x++) { const i = y * 320 + x; if (!B[i]) continue; const w = Math.max(20, a_ladera(y)), q = (x - a_MX) / w, s = a_lim(Math.max(0, q - 0.05) * 0.62 + Math.max(0, -q - 0.45) * 0.5 + (y - 60) / 120 * 0.16 - 0.05 + (z_bay(x, y) - 0.5) * 0.1, 0, 0.66); B[i] = z_mez(B[i], hex('#30140c'), s); }
}

// a_barrita: una barra pequeña del montón (T.barraOro con su sombra)
const a_barrita = (R, x, y, w, ang) => a_barra(R, x, y, w, 0, { ang, alto: Math.max(4, w * 0.27) });

// EL PRIMER PLANO: el cielo cerrado, la ciudad al fondo, el tesoro con su sol, el agua que lo refleja y se lo traga
let a_FOTO = null;   // el cuadro sin personajes, para que oroDelante sepa dónde está Moctezuma y le ponga la luz del oro en la cara

// LA MONTAÑA (o.hunde, o.resbala, o.lluvia)
function a_montana(R, t, o) {
  const B = R.buf, hor = 108, hu = a_lim(o.hunde ?? 0), dy = Math.round(hu * 104 + Math.sin(t * 0.9) * 0.6 * (1 - hu)), re = a_lim(o.resbala ?? 0), sy = a_ARRIBA + dy, gira = 0.3 + Math.sin(t * 0.5) * 0.02 + hu * 0.12, late = 0.5 + 0.5 * Math.sin(t * 1.3);
  a_nubesNoche(R, t, hor + 1);
  a_pega(R, a_bufer(R, 'mont-ciudad', () => a_ciudadNoche(R, hor)));
  // la bruma sobre el horizonte y las antorchas que tiemblan
  { const N = a_ruido(); for (let y = 88; y <= hor; y++) for (let x = 0; x < 320; x++) { const n = N[((y * 3) & 255) * 512 + ((x + Math.round(t * 6)) & 511)], v = (y - 88) / 20 * 0.62 * n * 1.5; if (v > z_bay(x, y) * 0.55 + 0.12) B[y * 320 + x] = z_mez(B[y * 320 + x], C.noche3, 0.34); } }
  a_ANT.forEach(([x, y], k) => { const f = 0.6 + 0.4 * Math.sin(t * (5 + k % 4) + k * 2.1); for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) { const d = Math.hypot(i, j); if (d < 5 && (1 - d / 5) * f > z_bay(x + i, y + j) * 0.9) a_mz(R, x + i, y + j, C.fuego, 0.3); } R.pset(x, y, C.fuegoL); R.pset(x, y - 1, f > 0.7 ? C.fuegoL : C.fuego); R.pset(x, y + 1, C.brasa); });
  // el resplandor del oro en el aire
  { const cy = 74 + dy, r = 122; for (let y = Math.max(0, cy - 90); y < hor + 1; y++) for (let x = 70; x < 320; x++) { const d = Math.hypot((x - a_MX) / r, (y - cy) / 92); if (d >= 1) continue; const v = (1 - d) * (0.6 + 0.08 * late); if (v > z_bay(x, y) * 0.5 + 0.08) B[y * 320 + x] = z_mez(B[y * 320 + x], hex('#a8641e'), Math.min(0.4, v * 0.5)); } }
  // el tesoro: lo de detrás, EL SOL y lo de delante
  const M0 = a_bufer(R, 'mont-0', () => a_montonFijo(R, 0)), M1 = a_bufer(R, 'mont-1', () => a_montonFijo(R, 1));
  a_pega(R, M0, 0, dy); solOro(R, a_MX - 2, sy, 31, t, { gira, brillo: 0.9, luz: 0.42 + 0.1 * late }); a_pega(R, M1, 0, dy);
  // la barra que resbala desde la cima (o.resbala): rueda por la ladera, salpica y deja un aro de luz
  const wl0 = 150, base = wl0 - dy, hw = Math.max(a_ladera(base), Math.sqrt(Math.max(0, 31 * 31 - (wl0 - sy) ** 2))), wl = (x) => wl0 + (hw > 0 ? 8 * Math.sqrt(Math.max(0, 1 - ((x - a_MX) / hw) ** 2)) : 0) + Math.sin(x * 0.21 + t * 2.1) * 0.8;
  const ex = Math.round(a_MX - hw * 0.86) - 2, ey = Math.round(wl(ex + 4)), y00 = Math.min(ey - 14, 80 + dy), x00 = a_MX - Math.max(8, a_ladera(80)) * 0.55; let bar = null;
  if (re > 0 && re < 0.5) { const u = a_suave(-0.35, 1, re / 0.5), bot = Math.abs(Math.sin(u * Math.PI * 2.5)) * 7 * (1 - u); bar = [x00 + (ex - x00) * u, y00 + (ey - y00) * u * u * 0.6 + (ey - y00) * u * 0.4 - 4 - bot]; a_barra(R, bar[0], bar[1], 46, t, { ang: -0.55 - u * 0.75 + Math.sin(u * 9) * 0.22, brillo: 1 });
    for (let k = 0; k < 9; k++) { const q = u - 0.05 - k * 0.035; if (q < 0) continue; const X = x00 + (ex - x00) * q + (h(k, 1, 630) - 0.5) * 12, Y = y00 + (ey - y00) * q - Math.abs(Math.sin(q * 12 + k)) * 9; if (k % 3) a_cuenta(R, X, Y, 1.6, k % 2 ? 'oro' : 'jade', 1); else a_brilla(R, Math.round(X), Math.round(Y), 0.8); } }
  // EL AGUA: la que refleja, la que deja ver un poco de oro hundido y el borde de espuma y luz
  const mon = (x, y) => { const Y = y - dy; if (Y >= 0 && Y < 180 && (M1[Y * 320 + x] || M0[Y * 320 + x])) return true; return Math.hypot(x - a_MX + 2, y - sy) < 31; };
  const F = B.slice();
  for (let y = hor + 1; y < 180; y++) for (let x = 0; x < 320; x++) {
    const i = y * 320 + x, w = wl(x), m = mon(x, y); if (m && y < w) continue; let c = a_aguaC(x, y, t, hor); const d = y - w;
    // el reflejo: el tesoro del revés, roto por las ondas
    if (d > 0) { const on = Math.sin(y * 1.1 + t * 3.1 + x * 0.04) * (1 + d * 0.12) + Math.sin(y * 0.5 - t * 2) * 1.4, X = Math.round(x + on), Y = Math.round(w - 1 - d * 1.7); if (X >= 0 && X < 320 && Y > 0 && mon(X, Y)) { const f = (0.6 - d * 0.008) * (Math.sin(y * 1.9 + t * 2.4 + Math.sin(x * 0.09) * 2) > 0.45 ? 0.3 : 1); c = z_mez(c, F[Y * 320 + X], Math.max(0, f)); } }
    else { const q = Math.abs(x - a_MX) / 150, s = Math.sin(y * 1.7 + t * 2.6 + x * 0.06); if (s > 0.55 && q < 1) c = z_mez(c, a_P.oro3, (1 - q) * 0.4); }   // el oro en las ondas de detrás
    if (m && d >= 0 && d < 15) c = z_mez(F[i], c, 0.42 + d / 15 * 0.58);   // lo hundido, que aún se ve
    B[i] = c; }
  // el borde: espuma, luz y los aros que se abren
  if (hw > 0) { for (let x = Math.max(0, Math.round(a_MX - hw)); x <= Math.min(319, a_MX + hw); x++) { const y = Math.round(wl(x)); if (!mon(x, y - 1)) continue; const q = h(x >> 1, Math.floor(t * 5), 631); R.pset(x, y, q < 0.6 ? C.oroLL : C.oroL); if (q < 0.45 + hu * 0.3) R.pset(x, y - 1, hex('#e8f4f0')); a_mz(R, x, y + 1, C.oroL, 0.55); if (q > 0.62) a_mz(R, x, y + 2, C.gota, 0.5); }
    for (let k = 0; k < 4; k++) { const u = (t * 0.16 + k / 4) % 1, rx = hw + 4 + u * 62, ry = 8 + u * 22; for (let a = 0; a < 700; a++) { const an = a / 700 * Math.PI * 2, x = Math.round(a_MX + Math.cos(an) * rx), y = Math.round(wl0 + Math.sin(an) * ry); if (x < 0 || x > 319 || y <= hor + 2 || y > 179 || (mon(x, y) && y < wl(x))) continue; if ((1 - u) * 0.8 > z_bay(x, y) + 0.05 && Math.sin(an * 23 + t * 2 + k) > -0.35) a_mz(R, x, y, u < 0.5 ? C.oroL : C.oro, 0.62 * (1 - u)); } } }
  // el chapuzón de la barra
  if (re >= 0.5) a_salpica(R, ex, ey + 2, (re - 0.5) / 0.5, t);
  // el vaho dorado que sube del agua y las chispas
  for (let k = 0; k < 26; k++) { const u = (t * (0.1 + h(k, 1, 632) * 0.08) + h(k, 2, 632)) % 1, x = Math.round(a_MX + (h(k, 3, 632) - 0.5) * 2.1 * Math.max(40, hw) + Math.sin(t * 0.7 + k) * 5), y = Math.round(wl0 + 2 - u * 58), r = 3 + u * 6, f = Math.sin(u * Math.PI) * 0.5; for (let j = -Math.ceil(r); j <= r; j++) for (let i = -Math.ceil(r * 1.6); i <= r * 1.6; i++) { const d = Math.hypot(i / 1.6, j) / r; if (d < 1 && (1 - d) * f > z_bay(x + i, y + j) * 0.75 + 0.03) a_mz(R, x + i, y + j, u < 0.4 ? hex('#ffd890') : C.niebla, 0.17); } }
  for (let k = 0; k < 20; k++) { const u = (t * (0.13 + h(k, 4, 632) * 0.14) + h(k, 5, 632)) % 1, x = Math.round(a_MX + (h(k, 6, 632) - 0.5) * 190 + Math.sin(t * 1.2 + k * 2) * 6), y = Math.round(150 - u * 120); if (x > 274 && y < 46) continue; if (Math.sin(t * 4 + k * 1.7) > -0.2) R.pset(x, y, u < 0.5 ? C.oroL : C.oro); }
  // de vez en cuando, una cuenta o un cascabel se suelta, rueda por la ladera y cae al agua con su aro
  if (hw > 34) for (let k = 0; k < 4; k++) { const T = 3.4, q = (t + k * 0.85) / T, n = Math.floor(q), u = q - n, lado = h(n, k, 636) < 0.5 ? -1 : 1, yA = 84 + h(n, k, 637) * 26, yB = base, v = Math.min(1, u / 0.62), y = yA + (yB - yA) * v * v, x = a_MX + lado * (a_ladera(y) - 1), Y = y + dy - Math.abs(Math.sin(v * 13)) * 5 * (1 - v * 0.6) - 3; if (yA + dy > wl0 - 12) continue;
    if (v < 1) { if (k % 2) a_cuenta(R, x, Y, 2.2, ['oro', 'jade', 'coral'][n % 3], 1); else a_cascabel(R, x, Y, 2.4); } else { const g = (u - 0.62) / 0.38, wx = a_MX + lado * hw, rx = 2 + g * 13; for (let a = 0; a < 60; a++) { const an = a / 60 * Math.PI * 2; a_mz(R, Math.round(wx + Math.cos(an) * rx), Math.round(wl0 + 1 + Math.sin(an) * rx * 0.3), C.oroL, (1 - g) * 0.8); } } }
  // los destellos en las piezas grandes
  for (const [k, x, y] of [[0, 191, 78], [1, 238, 84], [2, 211, 90], [3, 172, 100], [4, 207, 106], [5, 252, 98], [6, 146, 135], [7, 181, 130], [8, 226, 135], [9, 272, 126], [10, 202, 147], [11, 131, 149], [12, 284, 146], [13, 262, 142]]) { const Y = y + dy, v = a_lim(Math.sin(t * 1.5 + k * 2.3) * 2.2 - 1.2); if (v > 0 && Y < wl(x) - 1) a_brilla(R, x, Y, v); }
  // la llovizna lejana
  for (let k = 0; k < 70; k++) { const v = 90 + h(k, 1, 633) * 40, y = (h(k, 2, 633) * 190 + t * v) % 190 - 6, x = (h(k, 3, 633) * 340 - y * 0.18 + 340) % 340 - 10; for (let i = 0; i < 3; i++) a_mz(R, x - i * 0.2, y + i, C.gota, 0.13); }
  a_FOTO ??= new Uint32Array(320 * 180); a_FOTO.set(B);
  return { suelo: 178, libre: [4, 126], agua: wl0, horizonte: hor, sol: [a_MX - 2, sy, 31], cima: [a_MX, 60 + dy], barra: bar, salpica: [ex, ey], laderaIzq: Math.round(a_MX - hw), delante: 168 };
}

let a_HUNDE = null;   // el búfer de la barra que se hunde

// a_salpica(R, x, y, u, t): el chapuzón de una barra en (x, y): la corona de gotas, los aros de luz que se abren y la barra que baja, cada vez más apagada (u 0–1)
function a_salpica(R, x, y, u, t) {
  // la barra se clava en el agua: lo que asoma se ve entero; lo de debajo, partido en franjas que tiemblan y cada vez más hondo y azul
  if (u < 0.6) { const v = u / 0.6; a_HUNDE ??= R.nuevo(); a_HUNDE.fill(0); const prev = R.usar(a_HUNDE); barraOro(R, x + 2, y + 1 + v * 26, 40 * (1 - v * 0.2), t, { ang: -1.15 }); R.usar(prev);
    for (let yy = Math.max(0, y - 40); yy < 180; yy++) { const d = yy - y, on = d > 0 ? Math.round(Math.sin(yy * 1.1 + t * 7) * (0.7 + d * 0.05)) : 0, f = d <= 0 ? 1 : (1 - v) * 0.7 * a_lim(1 - d / 26) * (Math.sin(yy * 1.9 - t * 6) > 0.55 ? 0.35 : 1); if (f < 0.04) continue; for (let xx = Math.max(1, x - 40); xx < Math.min(319, x + 44); xx++) { const c = a_HUNDE[yy * 320 + xx - on]; if (c) a_mz(R, xx, yy, d > 0 ? z_mez(c, hex('#1c5a62'), a_lim(0.18 + d * 0.03)) : c, f); } } }
  for (let k = 0; k < 5; k++) { const q = a_lim(u * 1.5 - k * 0.12); if (q <= 0 || q >= 1) continue; const rx = 5 + q * 52, ry = rx * 0.27, n = Math.round(rx * 7); for (let a = 0; a < n; a++) { const an = a / n * Math.PI * 2, X = Math.round(x + Math.cos(an) * rx), Y = Math.round(y + Math.sin(an) * ry); if (Y < 112) continue; a_mz(R, X, Y, k < 2 ? C.oroLL : C.oroL, (1 - q) * 0.95); a_mz(R, X, Y + 1, C.oro, (1 - q) * 0.6); } }
  for (let k = 0; k < 34; k++) { const an = -Math.PI * (0.12 + 0.76 * h(k, 1, 634)), v = 26 + h(k, 2, 634) * 44, T = u * 1.5, X = Math.round(x + Math.cos(an) * v * T * 0.7), Y = Math.round(y + Math.sin(an) * v * T * 1.5 + 78 * T * T); if (Y > y + 3) continue; const c = k % 3 === 0 ? C.oroLL : k % 3 === 1 ? C.gota : hex('#ffffff'); R.pset(X, Y, c); if (k % 2) R.pset(X, Y + 1, c); if (k % 5 === 0) R.rect(X, Y, X + 1, Y + 1, c); }
  if (u < 0.4) { const q = u / 0.4, H = Math.sin(q * Math.PI) * 30; for (let j = 0; j < H; j++) { const w = (1 - j / H) * 2.4, sx = Math.sin(j * 0.5 + t * 20) * 0.8; for (let i = -Math.round(w); i <= w; i++) if (h(i + 9, j + Math.floor(t * 20), 635) > j / H * 0.7) R.pset(Math.round(x + i + sx), Math.round(y - j), i < 0 ? C.oroLL : (i + j) % 2 ? C.gota : C.oroL); }
    for (let k = 0; k < 12; k++) { const a = -Math.PI * (0.1 + 0.8 * k / 11), L = (7 + h(k, 5, 634) * 9) * Math.sin(q * Math.PI); for (let i = 2; i < L; i++) { const X = Math.round(x + Math.cos(a) * i * 1.5), Y = Math.round(y + Math.sin(a) * i + i * i * 0.02); R.pset(X, Y, i > L - 3 ? hex('#ffffff') : k % 2 ? C.oroL : C.gota); } } }
}

// a_montanaDelante: la luz del oro sobre quien esté a la izquierda (el canto derecho encendido, la cara dorada), el agua de delante, que lo tapa desde la fila 168, con su aro y su reflejo, y la llovizna de cerca (o.lluvia, 0–1: 0,5)
function a_montanaDelante(R, t, o) {
  const B = R.buf, hor = 108, late = 0.5 + 0.5 * Math.sin(t * 1.3), B0 = B.slice(), osc = (x, y) => { const c = B0[y * 320 + x]; return (c & 255) + ((c >> 8) & 255) + ((c >> 16) & 255) < 120; }, esta = (x, y) => x >= 0 && x < 320 && y >= 0 && y < 180 && !!a_FOTO && B0[y * 320 + x] !== a_FOTO[y * 320 + x];
  if (a_FOTO) for (let y = 24; y < 170; y++) for (let x = 0; x < 150; x++) { if (!esta(x, y) || osc(x, y)) continue;
    // n: lo que falta hasta el canto derecho de la figura (sin contar su contorno): 4 px de luz viva, 4 de paso y el resto, una penumbra cálida que se apaga hacia la izquierda
    let n = 1; while (n < 14 && esta(x + n, y) && !osc(x + n, y)) n++; let m = n; while (m < n + 6 && esta(x + m, y)) m++; const canto = n < 14 && !esta(x + m, y), i = y * 320 + x, g = Math.round(a_lim((x - 10) / 120) * 5) / 5;
    B[i] = canto && n <= 4 ? z_mez(B0[i], C.oroLL, 0.5 + late * 0.12) : canto && n <= 8 ? z_mez(B0[i], C.oro, 0.32) : z_mez(z_mez(B0[i], C.noche1, 0.24 - g * 0.2), C.oro, g * 0.14); }
  const wy = (x) => 167 + Math.sin(x * 0.13 + t * 1.7) * 1.1 + Math.sin(x * 0.05 - t * 1.1) * 1.2, S = B.slice();
  for (let y = 164; y < 180; y++) for (let x = 0; x < 320; x++) { const w = wy(x), d = y - w; if (d < 0) continue; const i = y * 320 + x; let c = a_aguaC(x, y, t, hor); const Y = Math.round(w - 1 - d * 1.6), X = Math.round(x + Math.sin(y * 1.3 + t * 3) * 1.8);
    if (esta(X, Y)) c = z_mez(c, S[Y * 320 + Math.max(0, X)], Math.sin(y * 2.1 + t * 2.4) > 0.5 ? 0.16 : 0.42); else if (x > 104) c = z_mez(c, B0[i], 0.82); else if (Math.sin(y * 1.8 + t * 2.2 + x * 0.05) > 0.6) c = z_mez(c, a_P.oro3, a_lim((x - 10) / 150) * 0.5);
    if (d < 1 && esta(x, y - 1)) c = z_bay(x, Math.floor(t * 4)) < 0.6 ? C.oroL : C.gota; else if (d < 2 && esta(x, y - 2)) c = z_mez(c, C.oro, 0.4);
    B[i] = c; }
  if (o.lluvia !== 0) lluvia(R, t, { fuerza: o.lluvia ?? 0.5 });
}

// a_sillares: muro de piedra en hiladas irregulares; P: [junta, sombra, medio, claro, brillo]; hb: alto de la hilada
function a_sillares(R, x0, y0, x1, y1, P, k = 0, hb = 10) {
  for (let y = y0, f = 0; y <= y1; f++) { const al = hb + Math.floor(h(f, 1, 640 + k) * 3) - 1; for (let x = x0 - Math.floor(h(f, 2, 640 + k) * 18), c = 0; x <= x1; c++) { const an = 13 + Math.floor(h(f, c, 641 + k) * 16), q = h(f, c, 642 + k);
    for (let j = 0; j < al; j++) for (let i = 0; i < an; i++) { const X = x + i, Y = y + j; if (X < x0 || X > x1 || Y > y1) continue; const jt = j === al - 1 || i === an - 1; let v = 0.3 + q * 0.3 + (a_ru(X * 3 + k * 40, Y * 5) - 0.5) * 0.7 + (j === 0 ? 0.2 : j === al - 2 ? -0.2 : 0) + (i === 0 ? 0.12 : i === an - 2 ? -0.14 : 0); if ((i < 1 || i > an - 3) && (j < 1 || j > al - 3)) v -= 0.2; R.pset(X, Y, jt ? P[0] : a_rampa(P.slice(1), v, X, Y, 0.7)); }
    if (q > 0.86) { let gx = x + 4, gy = y + 1; for (let n = 0; n < al - 3; n++) { if (gx < x1 && gx > x0 && gy < y1) R.pset(gx, gy, P[1]); gy++; if (h(n, c, 643) < 0.5) gx++; } } x += an; } y += al; }
}

// a_ladrillos: ladrillo a soga, con el tizne tz (0–1) que sube hacia arriba si es función (x, y)
function a_ladrillos(R, x0, y0, x1, y1, k = 0, tz = null, dentro = null) {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { if (dentro && !dentro(x, y)) continue; const f = Math.floor((y + 400) / 5), j = (y + 400) % 5, X = x + 400 + (f % 2) * 6, c = Math.floor(X / 12), i = X % 12, q = h(f, c, 645 + k); let col = j === 4 || i === 11 ? a_P.junta : a_rampa([a_P.ladrK, a_P.ladrS, a_P.ladr, a_P.ladrL], 0.36 + q * 0.42 + (j === 0 ? 0.18 : j === 3 ? -0.16 : 0) + (h(x, y, 646) - 0.5) * 0.24, x, y, 0.5); const z = tz ? (typeof tz === 'function' ? tz(x, y) : tz) : 0; if (z > 0) col = z_mez(col, a_P.hollin, a_lim(z + (z_bay(x, y) - 0.5) * 0.2, 0, 0.92)); R.pset(x, y, col); }
}

// a_tablas: tablones con vetas, nudos y clavos; vert: de pie; an: ancho de cada uno; P: [junta, sombra, medio, claro]
function a_tablas(R, x0, y0, x1, y1, P, k = 0, an = 12, vert = false) {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const a = vert ? x - x0 : y - y0, b = vert ? y : x, n = Math.floor(a / an), i = a % an, q = h(n, k, 648), L = 46 + q * 50, cor = Math.floor((b + q * 90) / L), fin = Math.floor(b + q * 90) % Math.round(L) === 0; if (i === an - 1 || fin) { R.pset(x, y, P[0]); continue; }
    const nx = (b + q * 200) % 61 - 30, ny = i - an * (0.3 + h(n, cor, 649) * 0.4), nud = Math.hypot(nx / 1.8, ny), v = 0.5 + (h(n, cor, 650 + k) - 0.5) * 0.3 + Math.sin((i * 1.7 + Math.sin(b * 0.06 + n * 3) * 2.2 + (nud < 7 ? 6 / (nud + 1) : 0)) * 1.4) * 0.2 + (i === 0 ? 0.24 : i === an - 2 ? -0.18 : 0) + (h(b >> 2, a, 651) - 0.5) * 0.16 - (nud < 1.6 ? 0.4 : 0); R.pset(x, y, a_rampa(P.slice(1), v, x, y, 0.5)); }
}

// a_losas: suelo de losas en perspectiva de la fila y0 a la 179, con el punto de fuga en (fx, fy); P: [junta, sombra, medio, claro]
function a_losas(R, y0, P, k = 0, fx = 160, fy = 60, an = 40) {
  const F = []; for (let y = y0, a = 4; y < 200; y += a, a = Math.round(a * 1.28 + 0.6)) F.push(y);
  for (let y = y0; y < 180; y++) { let f = 0; while (f + 1 < F.length && F[f + 1] <= y) f++; const e = (y - fy) / (180 - fy); for (let x = 0; x < 320; x++) { const X = (x - fx) / e + (f % 2) * an / 2 + 4000, c = Math.floor(X / an), i = X - c * an, q = h(f, c, 652 + k), jt = y === F[f] || i < 1 / e * 0.9; let v = 0.34 + q * 0.32 + (a_ru(x * 2 + k * 31, y * 5) - 0.5) * 0.6 + (y === F[f] + 1 ? 0.16 : 0) + (i < 2 / e ? 0.1 : 0); R.pset(x, y, jt ? P[0] : a_rampa(P.slice(1), v, x, y, 0.6)); } }
}

// a_luz: mancha de luz de color c, tramada, con centro (cx, cy) y radios rx, ry; f: fuerza; y0–y1, hasta dónde llega
const a_luz = (R, cx, cy, rx, ry, c, f, y0 = 0, y1 = 179) => { const B = R.buf; for (let y = Math.max(y0, Math.floor(cy - ry)); y <= Math.min(y1, cy + ry); y++) for (let x = Math.max(0, Math.floor(cx - rx)); x <= Math.min(319, cx + rx); x++) { const d = Math.hypot((x - cx) / rx, (y - cy) / ry); if (d >= 1) continue; const v = (1 - d) * (1 - d) * f + (z_bay(x, y) - 0.5) * 0.1; if (v > 0.03) { const i = y * 320 + x; B[i] = z_mez(B[i], c, Math.min(0.7, Math.round(v * 12) / 12)); } } };

// a_sombraDe: sombra pegada al suelo, un óvalo tramado
const a_sombraDe = (R, cx, cy, rx, ry, f = 0.5) => { for (let j = -ry; j <= ry; j++) for (let i = -rx; i <= rx; i++) { const d = Math.hypot(i / rx, j / Math.max(1, ry)); if (d <= 1) a_mz(R, cx + i, cy + j, a_P.hollin, d < 0.75 ? f : f * 0.6); } };

// a_fuego: llamas entre x0 y x1 con la base en yb y hasta H de alto, sobre un lecho de brasas
function a_fuego(R, t, x0, x1, yb, H, k = 0) {
  const m = (x0 + x1) / 2, w = (x1 - x0) / 2; for (let x = Math.round(x0); x <= x1; x++) { const q = 1 - Math.abs(x - m) / (w + 1), a = Math.sin(x * 0.9 + t * 9 + k) * 0.22 + Math.sin(x * 0.37 - t * 6.3 + k * 2) * 0.3 + Math.sin(x * 1.9 + t * 14) * 0.1, L = H * Math.sqrt(q) * (0.62 + a);
    for (let j = 0; j < L; j++) { const v = j / L, s = Math.round(Math.sin(j * 0.5 + t * 7 + x * 0.2) * v * 1.6), c = v < 0.3 * q + 0.1 ? C.oroLL : v < 0.5 ? C.fuegoL : v < 0.78 ? C.fuego : C.brasa; if (v > 0.7 && z_bay(x, yb - j) < (v - 0.7) * 2.6) continue; R.pset(x + s, Math.round(yb - j), c); } }
  for (let x = Math.round(x0) - 1; x <= x1 + 1; x++) for (let j = 0; j < 3; j++) { const q = h(x >> 1, j + Math.floor(t * 2 + h(x >> 1, j, 653) * 4), 654); R.pset(x, yb + j, q < 0.3 ? C.fuegoL : q < 0.6 ? C.fuego : q < 0.84 ? C.brasa : a_P.hollin); }
}

// a_humo: bocanadas que suben desde (x, y) hasta H de alto, con el viento vx; c: su color
function a_humo(R, t, x, y, H, o = {}) { const n = o.n ?? 8, c = o.c ?? hex('#8a8088'), c2 = o.c2 ?? c, f = o.f ?? 0.34, r0 = o.r ?? 3, vx = o.vx ?? 8, v = o.v ?? 0.16; for (let k = 0; k < n; k++) { const u = (t * v + k / n + h(k, 1, 655) * 0.05) % 1, X = Math.round(x + Math.sin(t * 0.8 + k * 1.9) * (1 + u * 4) + u * u * vx), Y = Math.round(y - u * H), r = r0 + u * r0 * 2.2, a = Math.min(1, u * 5) * (1 - u); for (let j = -Math.ceil(r); j <= r; j++) for (let i = -Math.ceil(r * 1.25); i <= r * 1.25; i++) { const d = Math.hypot(i / 1.25, j) / r; if (d > 1) continue; if (a * (1.25 - d) > z_bay(X + i, Y + j) * 0.9 + 0.05) a_mz(R, X + i, Y + j, i + j < -r * 0.3 ? c2 : c, f); } } }

// a_chispas: chispas que saltan de (x, y): n, su alcance v y cuánto duran (s)
function a_chispas(R, t, x, y, n = 12, v = 26, k = 0) { for (let q = 0; q < n; q++) { const T = 0.5 + h(q, 1, 656 + k) * 0.6, z = t / T + h(q, 2, 656 + k), u = z % 1, m = Math.floor(z), an = -Math.PI * (0.08 + 0.84 * h(q, m % 17, 657 + k)), L = v * (0.4 + h(q, m % 13, 658 + k) * 0.6), X = Math.round(x + Math.cos(an) * L * u * 1.3), Y = Math.round(y + Math.sin(an) * L * u * 1.4 + L * 1.1 * u * u); if (u > 0.92) continue; R.pset(X, Y, u < 0.35 ? C.oroLL : u < 0.7 ? C.fuegoL : C.fuego); if (u < 0.3) a_mz(R, X - Math.sign(Math.cos(an)), Y + 1, C.fuego, 0.6); } }

// a_oroLiquido: el color del oro derretido en (x, y): blanco amarillo en las vetas calientes, naranja en las orillas (b, 0–1: lo cerca que está del borde)
const a_LIQ = [hex('#b8481c'), hex('#e8761c'), C.fuego, hex('#ffb83a'), hex('#ffd860'), C.fuegoL, C.oroLL, hex('#fffdf0')];

// a_oroLiquido: el color del oro derretido en (x, y); b 0–1: el borde, más frío
const a_oroLiquido = (x, y, t, b = 0) => { const a = Math.sin(x * 0.16 + t * 1.6 + Math.sin(y * 0.4 + t * 0.9) * 1.8), c = Math.sin(y * 0.7 - t * 1.2 + x * 0.09 + Math.sin(x * 0.11 - t) * 2); return a_rampa(a_LIQ, 0.66 + (a * c) * 0.26 - b * 0.5, x, y, 0.8); };

const a_FR = { muro: ['#1c1518', '#2a2024', '#40323a', '#58464a', '#74605e'].map(hex), losa: ['#231a1c', '#33272a', '#4c3c3c', '#665250', '#826c64'].map(hex), mad: [a_P.vigaSS, a_P.vigaSS, a_P.vigaS, a_P.viga, a_P.vigaL] };

// el hueco del horno de la fragua
const a_HB = [26, 64, 112, 145];   // la boca del horno: x0, x1, arriba y abajo

// lo fijo de la fragua: el muro de piedra con su tizne, el horno de ladrillo con la campana, la ventana (su hueco queda vacío), el estante, las herramientas, el yunque y el suelo
function a_fraguaFijo(R) {
  const { rect, pset, linea, poligono } = R;
  a_sillares(R, 0, 0, 319, 133, a_FR.muro, 1, 11);
  a_tablas(R, 0, 0, 319, 9, a_FR.mad, 3, 10); for (const x of [4, 92, 186, 262]) { a_tablas(R, x, 8, x + 11, 22, a_FR.mad, 5, 12, true); rect(x, 22, x + 11, 23, a_P.vigaSS); for (let y = 8; y < 22; y++) pset(x + 12, y, a_FR.muro[0]); }   // el techo y las cabezas de las vigas
  a_tablas(R, 0, 23, 319, 29, a_FR.mad, 7, 7); rect(0, 30, 319, 31, a_FR.muro[0]);
  a_losas(R, 134, a_FR.losa, 1, 150, 40, 34); rect(0, 131, 319, 133, a_FR.muro[1]); for (let x = 0; x < 320; x++) if (h(x >> 2, 1, 660) < 0.6) pset(x, 131, a_FR.muro[3]);
  // la campana y el horno de ladrillo
  const campana = (x, y) => { const w = y < 84 ? 13 + Math.max(0, y - 44) * 0.62 : 38; return Math.abs(x - 45) <= w; };
  a_ladrillos(R, 4, 0, 86, 84, 1, (x, y) => 0.44 - (y / 84) * 0.1 + Math.abs(x - 45) / 130, campana); for (let y = 0; y < 84; y++) for (const d of [-1, 1]) { const w = y < 84 ? Math.round(13 + Math.max(0, y - 44) * 0.62) : 38; pset(45 + d * (w + 1), y, a_P.hollin); if (d > 0) for (let i = 0; i < 6; i++) a_mz(R, 45 + w - i, y, a_P.hollin, 0.4 - i * 0.06); else a_mz(R, 45 - w, y, a_P.ladrL, 0.4); }
  a_ladrillos(R, 8, 84, 82, 160, 2, (x, y) => (Math.hypot(x - 45, y - 116) < 27 ? 0.5 : 0) + Math.max(0, (x - 66) / 40)); rect(6, 82, 84, 86, a_P.ladrS); rect(6, 82, 84, 82, a_P.ladrL); rect(6, 87, 84, 87, a_P.hollin); rect(83, 87, 83, 160, a_P.hollin); rect(7, 87, 7, 160, a_P.hollin); rect(4, 154, 86, 161, a_P.ladrS); for (let x = 4; x <= 86; x += 9) { rect(x, 154, x, 161, a_P.junta); } rect(4, 154, 86, 154, a_P.ladrL);
  for (let a = 0; a <= 12; a++) { const an = Math.PI + a / 12 * Math.PI, x = 45 + Math.cos(an) * 23, y = 131 + Math.sin(an) * 23; poligono([[45 + Math.cos(an - 0.11) * 19, 131 + Math.sin(an - 0.11) * 19], [45 + Math.cos(an - 0.11) * 27, 131 + Math.sin(an - 0.11) * 27], [45 + Math.cos(an + 0.11) * 27, 131 + Math.sin(an + 0.11) * 27], [45 + Math.cos(an + 0.11) * 19, 131 + Math.sin(an + 0.11) * 19]], a % 2 ? a_P.ladr : a_P.ladrL); pset(x, y, a_P.junta); }
  for (let y = 111; y <= 146; y++) for (let x = 24; x <= 66; x++) if (Math.abs(x - 45) <= (y < 131 ? Math.sqrt(Math.max(0, 19.5 * 19.5 - (131 - y) ** 2)) : 19.5)) pset(x, y, z_mez(a_P.hollin, a_P.ladrS, y > 140 ? 0.5 : 0.2));
  rect(20, 146, 70, 149, a_P.hierroS); rect(20, 146, 70, 146, a_P.hierroL); for (let x = 24; x < 70; x += 6) { rect(x, 149, x + 1, 153, a_P.hollin); }   // la repisa y el cenicero
  for (const x of [14, 76]) { rect(x - 2, 96, x + 1, 97, a_P.hierroL); rect(x - 2, 98, x + 1, 98, a_P.hierroS); }
  // el hueco de la ventana, con su marco y su alféizar
  rect(203, 34, 241, 72, a_P.vigaSS); rect(204, 35, 240, 71, a_P.vigaS); rect(204, 35, 240, 35, a_P.vigaL); rect(201, 72, 243, 75, a_FR.muro[4]); rect(201, 75, 243, 76, a_FR.muro[1]); for (let y = 38; y <= 68; y++) for (let x = 207; x <= 237; x++) R.buf[y * 320 + x] = 0; rect(221, 38, 223, 68, a_P.vigaS); rect(207, 52, 237, 53, a_P.vigaS); rect(221, 38, 221, 68, a_P.vigaL);
  // el estante con sus escuadras: ahí esperan turno las cosas (que se mueven: van aparte)
  a_sombraDe(R, 256, 112, 48, 3, 0.4); rect(208, 104, 306, 108, a_P.vigaSS); a_tablas(R, 209, 104, 305, 107, a_FR.mad, 9, 5); rect(209, 104, 305, 104, a_P.vigaL); for (const x of [216, 296]) { poligono([[x, 109], [x + 5, 109], [x, 118]], a_P.hierroS); linea(x, 109, x, 118, a_P.hierroL); }
  // dos cazos de colar colgados de la viga y un rollo de cuerda
  for (const [x, L] of [[250, 24], [262, 30]]) { rect(x, 31, x + 1, 31 + L, a_P.hierro); rect(x, 31, x, 31 + L, a_P.hierroL); for (let j = 0; j < 7; j++) rect(x - 5 + Math.floor(j / 2.4), 31 + L + j, x + 6 - Math.floor(j / 2.4), 31 + L + j, j ? a_P.hierroS : a_P.hierroL); rect(x - 4, 32 + L, x - 3, 34 + L, a_P.hierro); }
  for (let a = 0; a < 6.3; a += 0.08) for (const q of [8, 6.6, 5.2]) pset(182 + Math.cos(a) * q * 0.8, 46 + Math.sin(a) * q, (a * 10 | 0) % 2 ? hex('#a08458') : hex('#6e5636')); rect(181, 31, 182, 38, hex('#6e5636'));
  // la barra de las herramientas: tenazas, martillos, un cazo y una lima (x 84–120)
  rect(86, 84, 120, 86, a_P.hierroS); rect(86, 84, 120, 84, a_P.hierroL);
  const tz = (x, L) => { linea(x, 87, x - 2, 87 + L, a_P.hierro); linea(x + 1, 87, x + 4, 87 + L, a_P.hierroL); R.disco(x + 1, 87 + L * 0.6, 1.6, a_P.hierroS); linea(x - 2, 87 + L, x + 1, 90 + L, a_P.hierro); linea(x + 4, 87 + L, x + 1, 90 + L, a_P.hierroL); }; tz(90, 20);
  rect(98, 88, 99, 106, a_P.vigaL); rect(99, 88, 99, 106, a_P.vigaS); rect(95, 104, 103, 109, a_P.hierroS); rect(95, 104, 103, 105, a_P.hierroL);
  // el yunque en su tocón, con el martillo encima, y el barril del agua
  a_sombraDe(R, 283, 161, 17, 3, 0.6); a_tablas(R, 273, 146, 293, 161, a_FR.mad, 11, 5, true); R.disco(283, 146, 0.5, a_P.vigaL); rect(273, 146, 293, 146, a_P.vigaL); rect(272, 151, 294, 152, a_P.hierroS); rect(272, 157, 294, 158, a_P.hierroS); poligono([[277, 146], [279, 141], [287, 141], [289, 146]], a_P.hierroS); poligono([[266, 135], [272, 133], [296, 133], [296, 137], [288, 141], [278, 141], [272, 139]], a_P.hierro); linea(267, 134, 296, 133, a_P.hierroL); linea(272, 133, 296, 133, hex('#a8acb8')); rect(281, 129, 291, 132, a_P.hierroS); rect(281, 129, 291, 129, a_P.hierroL); linea(291, 130, 302, 128, a_P.vigaL); linea(291, 131, 302, 129, a_P.vigaS);
  // el cesto del carbón junto al horno y la leña
  a_sombraDe(R, 12, 172, 16, 3, 0.5); a_tablas(R, 0, 158, 24, 172, a_FR.mad, 13, 5); for (let k = 0; k < 26; k++) { const x = Math.floor(h(k, 1, 661) * 25), y = 151 + Math.floor(h(k, 2, 661) * 8); R.disco(x, y, 2.4, a_P.hollin); pset(x - 1, y - 1, a_P.hierro); } rect(0, 158, 24, 158, a_P.vigaL);
  // cisco y ceniza por el suelo
  for (let k = 0; k < 90; k++) { const x = Math.round(h(k, 3, 661) ** 1.6 * 230), y = 138 + Math.round(h(k, 4, 661) * 41); pset(x, y, k % 3 ? a_P.hollin : a_FR.losa[4]); if (k % 7 === 0) pset(x + 1, y, a_P.hollin); }
}

// las cosas de oro que esperan turno en el estante (y 104): un broche con su piedra, una copa, un montón de monedas, una cruz y un reloj de bolsillo; cada una da un saltito cuando le toca
function a_turno(R, t) {
  const S = 104, salta = (k) => { const u = (t * 0.55 + k * 0.2) % 1; return u < 0.14 ? Math.round(Math.sin(u / 0.14 * Math.PI) * 3) : 0; }, A = a_au;
  { const y = S - 9 - salta(0); a_disco(R, 220, y, 9, 0, 1, 0.2); a_cuenta(R, 220, y, 3.6, 'coral', 0); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + 0.2; R.pset(Math.round(220 + Math.cos(a) * 6), Math.round(y + Math.sin(a) * 6), hex('#fffdf4')); } }
  { const y = S - 11 - salta(1); a_vaso(R, 238, y, 21, 0, 0); for (const d of [-1, 1]) for (let a = -1.3; a < 1.5; a += 0.2) R.pset(Math.round(238 + d * (8 + Math.cos(a) * 3.4)), Math.round(y - 4 + Math.sin(a) * 4), a_P.oro4); }
  { const y = S - salta(2); for (const [x, n] of [[251, 3], [258, 6], [265, 4]]) for (let k = 0; k < n; k++) for (let j = 0; j < 3; j++) for (let i = -4; i <= 4; i++) R.pset(x + i, y - 1 - k * 3 - j, j === 0 ? a_P.oro1 : A(0.72 - i * 0.06 + (j === 2 ? 0.14 : 0) + (i % 2 ? 0 : -0.1), x + i, y - j)); }
  { const y = S - 11 - salta(3); a_pon(R, 15, 21, 279, y, 0.08, (u, v, X, Y) => { const a = Math.abs(u) < 2.2, b = Math.abs(v + 3) < 2.2 && Math.abs(u) < 7.4; if (!a && !b) return 0; if (Math.hypot(u, v + 3) < 1.8) return a_P.coral; return A(0.66 - u * 0.05 - v * 0.012 + (Math.abs(u) < 0.7 || Math.abs(v + 3) < 0.7 ? 0.2 : 0), X, Y, 0.4); }); }
  { const y = S - 9 - salta(4); a_pon(R, 18, 23, 296, y - 1, 0, (u, v, X, Y) => { const d = Math.hypot(u, v - 2.4) / 8; if (v < -5.4) return Math.hypot(u, v + 8.4) < 2.7 && Math.hypot(u, v + 8.4) > 1.2 || Math.abs(u) < 1.2 ? A(0.6, X, Y) : 0; if (d > 1.04) return 0; if (d > 0.76) return A(0.62 - (u + v) * 0.03, X, Y, 0.4); const an = Math.atan2(v - 2.4, u); if (d > 0.58 && Math.cos(an * 12) > 0.6) return a_P.oro1; return hex(u + v < 0 ? '#fffdf0' : '#e8e0cc'); });
    const ag = (an, L) => R.linea(296, y + 1, Math.round(296 + Math.sin(an) * L), Math.round(y + 1 - Math.cos(an) * L), a_P.oro0); ag(t * 2.2, 4.6); ag(t * 0.3 + 2, 3); }
}

// a_fraguaMesa: la mesa de piedra baja con el molde y las barras ya hechas (la pintan la fragua y, otra vez, oroDelante, por si alguien pasa por detrás): v, o.vierte
function a_fraguaMesa(R, t, v) {
  a_pega(R, a_bufer(R, 'frag-mesa', () => { const { rect, pset } = R, P = ['#2c2630', '#48404c', '#6a606a', '#8c8288', '#b0a6a4'].map(hex);
    a_sombraDe(R, 170, 161, 46, 3, 0.6); rect(127, 139, 213, 161, a_P.hollin); a_sillares(R, 130, 149, 210, 160, P, 4, 6); for (let y = 140; y <= 148; y++) for (let x = 128 - (y > 145 ? 0 : 0); x <= 212; x++) pset(x, y, y === 148 ? P[0] : y > 145 ? a_rampa(P.slice(1), 0.42 + (h(x, y, 662) - 0.5) * 0.4, x, y) : a_rampa(P.slice(1), 0.72 + (a_ru(x * 4, y * 9) - 0.5) * 0.8 + (y === 140 ? 0.2 : 0), x, y)); for (let k = 0; k < 7; k++) { const x = 134 + Math.floor(h(k, 1, 662) * 74); pset(x, 146, P[1]); pset(x + 1, 147, P[1]); }
    rect(147, 131, 195, 143, a_P.hollin); rect(148, 132, 194, 142, a_P.hierroS); rect(148, 132, 194, 132, a_P.hierroL); rect(148, 141, 194, 142, a_P.hierro); rect(150, 134, 192, 140, a_P.hollin); rect(144, 136, 147, 138, a_P.hierro); rect(195, 136, 198, 138, a_P.hierro); }));   // la mesa y el molde de hierro
  const ll = a_suave(0.3, 0.95, v); if (ll > 0) { const w = 41 * Math.min(1, ll * 1.6), ca = 1 - a_suave(0.9, 1, v); for (let y = 134; y <= 140; y++) for (let x = Math.round(171 - w / 2); x <= 171 + w / 2; x++) if (y > 140 - ll * 7) R.pset(x, y, a_oroLiquido(x, y, t, 0.2)); if (ca < 1) barraOro(R, 171, 137, 41, t, { alto: 8, brillo: 1 }); }
  barraOro(R, 205, 138, 15, t, { alto: 5 }); barraOro(R, 204, 134, 14, t, { alto: 5, brillo: 0.7 }); barraOro(R, 137, 139, 14, t, { alto: 5 });
}

// LA FRAGUA
function a_fragua(R, t, o) {
  const { rect, pset, linea } = R, B = R.buf, v = a_lim(o.vierte ?? 0), inc = a_suave(0, 0.28, v) * (1 - a_suave(0.94, 1, v)), cae = v > 0.28 && v < 0.955, lat = 0.5 + 0.3 * Math.sin(t * 7.3) + 0.2 * Math.sin(t * 11.9);
  // lo que se ve por la ventana: el anochecer, unos tejados y un pájaro que cruza
  R.recorte([207, 38, 237, 68]); const N = a_ruido(); for (let y = 38; y <= 68; y++) for (let x = 207; x <= 237; x++) { const g = (y - 38) / 30, n = N[((y * 5) & 255) * 512 + ((x * 2 + Math.round(t * 5)) & 511)]; pset(x, y, a_rampa([hex('#2a2a5a'), C.tarde0, hex('#8a4a7a'), C.tarde1, hex('#ec9058'), C.tarde2], g * 0.86 + (n > 0.5 ? 0.16 : -0.04), x, y, 0.9)); }
  for (const [x, a, w] of [[206, 9, 9], [215, 13, 6], [222, 7, 9], [231, 11, 8]]) { rect(x, 69 - a, x + w, 69, hex('#2a1c38')); rect(x, 69 - a, x + w, 69 - a, hex('#6a3a5a')); pset(x + 3, 72 - a, Math.sin(t * 0.7 + x) > -0.4 ? C.fuegoL : C.brasa); } { const x = 207 + (t * 7) % 60 - 10, f = Math.sin(t * 9) > 0 ? 1 : 0; pset(x, 46, a_P.hollin); pset(x - 1, 46 - f, a_P.hollin); pset(x + 1, 46 - f, a_P.hollin); } R.recorte(null);
  a_pega(R, a_bufer(R, 'frag', () => a_fraguaFijo(R)));
  // el fuego del horno y su luz en el muro y en el suelo
  R.recorte([25, 111, 65, 146]); a_luz(R, 45, 134, 26, 26, C.fuego, 0.7 + lat * 0.2); a_fuego(R, t, 29, 61, 143, 25); R.recorte(null);
  a_luz(R, 45, 134, 108 + lat * 10, 74, C.fuego, 0.42 + lat * 0.1); a_luz(R, 58, 168, 100, 22, C.fuegoL, 0.3 + lat * 0.14, 150);
  a_chispas(R, t, 45, 134, 9, 30, 1);
  // la grúa: el poste, el brazo, la polea y la cadena de tirar (baja cuando el crisol se inclina)
  rect(121, 32, 126, 142, a_P.hollin); a_tablas(R, 122, 32, 125, 142, a_FR.mad, 15, 5, true); rect(106, 47, 160, 53, a_P.hollin); a_tablas(R, 107, 48, 159, 52, a_FR.mad, 16, 5); linea(126, 68, 140, 53, a_P.vigaL); linea(126, 69, 141, 53, a_P.vigaS);
  const cad = (x, y0, y1) => { for (let y = Math.round(y0); y <= y1; y++) { const q = (y + 400) % 4; pset(x, y, q === 0 ? a_P.hierroS : a_P.hierroL); if (q === 1 || q === 2) { pset(x - 1, y, a_P.hierro); pset(x + 1, y, a_P.hierroS); } } };
  const ty = 128 + inc * 12, bx = 148, by = 88 + Math.round(Math.sin(t * 1.4) * 0.6); R.disco(112, 54, 4, a_P.hollin); R.disco(112, 54, 3, a_P.hierro); pset(112, 54, a_P.hierroL); cad(112, 57, ty); R.anillo(112, ty + 3, 2.6, a_P.hierroL); cad(bx, 53, by - 25);
  // el crisol, que cuelga de su asa y se inclina
  a_luz(R, bx + 4, by - 10, 46, 40, C.fuego, 0.36 + lat * 0.08);
  linea(bx - 14, by - 6, bx, by - 26, a_P.hierroS); linea(bx + 14, by - 6, bx, by - 26, a_P.hierroS); linea(bx - 13, by - 6, bx, by - 25, a_P.hierroL); linea(bx + 13, by - 6, bx, by - 25, a_P.hierro);
  const an = inc * 1.12, ca = Math.cos(an), sa = Math.sin(an);
  a_pon(R, 40, 38, bx, by, an, (u, q, X, Y, i, j) => { const b = (q + 19) / 38, w = b < 0.74 ? 17.4 - b * 4.6 : 14 * Math.sqrt(Math.max(0, 1 - ((b - 0.74) / 0.28) ** 2)); const pico = b < 0.12 && u > 0 && u < 20 - b * 26; if (Math.abs(u) > w && !pico) return 0; if (b < 0.13) return Math.abs(u) > w - 2 && !pico ? a_P.barroL : b < 0.04 ? a_P.barroL : a_oroLiquido(X, Y, t, 0.1); const s = u / w, l = 0.56 - s * 0.32 + (a_ru(X * 6, Y * 6) - 0.5) * 0.4 - b * 0.12; if ((b > 0.3 && b < 0.38) || (b > 0.6 && b < 0.67)) return a_rampa([a_P.hierroS, a_P.hierro, a_P.hierroL], l + 0.1, X, Y, 0.4); const cal = a_lim(0.55 - Math.abs(b - 0.2) * 1.4); return z_mez(a_rampa([a_P.barroSS, a_P.barroS, a_P.barro, a_P.barroL], l, X, Y, 0.6), C.fuego, cal * (0.5 + lat * 0.3)); });
  R.disco(bx + 0.5, by - 4.5, 3, a_P.hierroS); pset(bx - 1, by - 6, a_P.hierroL);
  // el hilo de oro, que baja del pico al molde, y su salpicadura
  const px = Math.round(bx + 18 * ca + 17 * sa), py = Math.round(by + 18 * sa - 17 * ca);
  a_fraguaMesa(R, t, v);
  if (cae) { const y1 = 137, y0 = py; for (let y = y0; y <= y1; y++) { const u = (y - y0) / (y1 - y0), x = px + Math.round(Math.sqrt(u) * 3 + Math.sin(y * 0.5 - t * 16) * 0.5), w = u < 0.15 ? 2 : Math.sin(y * 0.8 - t * 22) > 0.3 ? 2 : 1; for (let i = -w - 1; i <= w + 1; i++) { if (Math.abs(i) > w) { a_mz(R, x + i, y, C.fuego, 0.7); continue; } pset(x + i, y, i === 0 ? C.oroLL : i < 0 ? C.fuegoL : hex('#ffc84a')); } } a_luz(R, px + 3, 118, 34, 44, C.fuegoL, 0.5 + lat * 0.12); a_chispas(R, t, px + 3, 134, 22, 34, 3); a_humo(R, t, px + 4, 130, 60, { n: 7, c: hex('#c8a890'), f: 0.2, vx: 6 }); }
  // las cosas que esperan turno, el humo del horno que lame la campana y las motas de ceniza
  a_turno(R, t); { const k = Math.floor(t * 0.8) % 5, x = [217, 235, 258, 279, 293][k], u = (t * 0.8) % 1; a_brilla(R, x, 90 + (k % 2) * 3, Math.sin(u * Math.PI)); }
  a_humo(R, t, 60, 110, 62, { n: 6, c: hex('#5a4a50'), f: 0.36, vx: 16 }); for (let k = 0; k < 18; k++) { const u = (t * (0.05 + h(k, 1, 663) * 0.06) + h(k, 2, 663)) % 1; if (Math.sin(t * 2.4 + k) > -0.3) pset(Math.round(20 + h(k, 3, 663) * 190 + Math.sin(t * 0.8 + k) * 6), Math.round(150 - u * 112), u < 0.4 ? C.fuego : hex('#8a6a5a')); }
  a_gatoDuerme(R, 62, 172, t);
  return { suelo: 160, libre: [88, 116], cadena: [112, Math.round(ty + 4)], crisol: [bx, by], pico: [px, py], molde: [171, 137], estante: [209, 305, 104], boca: a_HB, yunque: [283, 133], atom: 235, fundidor: 95 };
}

// lo de delante de la fragua: la mesa y el molde, otra vez
const a_fraguaDelante = (R, t, o) => { a_fraguaMesa(R, t, a_lim(o.vierte ?? 0)); };

// a_gatoDuerme: un gato canela hecho un ovillo al calor del horno: respira, mueve una oreja y la punta de la cola
function a_gatoDuerme(R, x, y, t) { const G = ['#5a2c1a', '#96542a', '#c47c3c', '#eab06a'].map(hex), res = Math.sin(t * 1.5) * 0.6; a_sombraDe(R, x + 1, y + 1, 12, 2, 0.5); a_pon(R, 20, 11, x, y - 4, 0, (u, v, X, Y) => { const d = Math.hypot(u / 9.6, (v - 0.4) / (5 + res)); if (d > 1) return 0; return a_rampa(G, 0.55 - (u + v * 2) / 26 + (Math.sin(u * 1.5 + v * 0.8) > 0.55 ? -0.24 : 0), X, Y, 0.6); }, { s: 0, k: a_P.hollin }); a_pon(R, 8, 7, x + 6, y - 4, 0, (u, v, X, Y) => (Math.hypot(u / 3.8, v / 3.1) < 1 ? a_rampa(G, 0.68 - v * 0.09, X, Y, 0.4) : 0), { s: 0, k: a_P.hollin }); const o = Math.sin(t * 0.9) > 0.86 ? 1 : 0; for (const [a, b] of [[3, 0], [8, o]]) { R.pset(x + a, y - 8 - b, G[1]); R.pset(x + a, y - 9 - b, a_P.hollin); R.pset(x + a + 1, y - 8, G[2]); } R.pset(x + 5, y - 4, a_P.hollin); R.pset(x + 8, y - 4, a_P.hollin); const c = Math.round(Math.sin(t * 1.1) * 1.2); for (let i = 0; i < 9; i++) R.pset(x - 7 + i, y + 1 - (i > 6 ? c : 0), i % 3 ? G[1] : G[0]); }

// a_cal: pared encalada, con sus manchas, desconchones y grietas; P: [sombra … claro]; k: otra pared
function a_cal(R, x0, y0, x1, y1, P, k = 0, luz = null) {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const n = a_ru(x * 2 + k * 70, y * 3 + k * 30), m = a_ru(x * 7 + k * 20, y * 7), l = luz ? luz(x, y) : 0; R.pset(x, y, a_rampa(P, 0.62 + (n - 0.5) * 0.7 + (m - 0.5) * 0.5 + l, x, y, 0.8)); }
  for (let q = 0; q < Math.round((x1 - x0) * (y1 - y0) / 5200) + 1; q++) { let x = x0 + h(q, 1, 670 + k) * (x1 - x0), y = y0 + h(q, 2, 670 + k) * (y1 - y0) * 0.7; const n = 8 + h(q, 3, 670 + k) * 18; for (let i = 0; i < n; i++) { if (x >= x0 && x <= x1 && y <= y1) { R.pset(x, y, P[0]); if (x + 1 <= x1) a_mz(R, x + 1, y, P[P.length - 1], 0.4); } x += (h(q, i, 671) - 0.5) * 2.2; y += 0.9; } }
}

// los colores de las cuatro épocas
const a_EP = { cal: ['#6e6054', '#8e7e6c', '#b4a48c', '#cfc0a4', '#e2d6bc'].map(hex), noche: ['#171c30', '#232a44', '#38405e', '#545a78'].map(hex), rojo: ['#4a1a1c', '#7e2a26', '#a83c30', '#c85a44'].map(hex), ocre: ['#5a3e24', '#84602f', '#ae8440', '#cba458', '#e0be78'].map(hex), verde: ['#16342a', '#1e4a38', '#2a624a', '#3c7c5c', '#569470'].map(hex), nogal: ['#22120e', '#351c14', '#50301e', '#6e4628', '#8e6036'].map(hex), burdeos: ['#2c0e1a', '#441626', '#5e2234', '#7a3244', '#984a56'].map(hex), hoy: ['#0e1420', '#182234', '#26344a', '#3a4c66', '#566a84'].map(hex), marmol: ['#6a7488', '#8e98aa', '#b4bcc8', '#d4dae2', '#eef2f6'].map(hex) };

// a_velaF: una llama de vela en (x, y) con su halo
const a_velaF = (R, x, y, t, k = 0, r = 26) => { const f = 0.7 + 0.2 * Math.sin(t * 8 + k) + 0.1 * Math.sin(t * 13 + k * 2), m = Math.round(Math.sin(t * 5 + k) * 0.7); a_luz(R, x, y - 2, r, r, C.fuego, 0.55 * f); for (let j = 0; j < 7; j++) { const w = j < 2 ? 1 : j < 5 ? 1 : 0; for (let i = -w; i <= w; i++) R.pset(x + i + (j > 3 ? m : 0), y - j, j < 1 ? C.fuego : j < 4 && i === 0 ? C.oroLL : C.fuegoL); } };

// los cuatro talleres, uno por época, de 320 px cada uno (la pared hasta la fila 130; el tablero, de la 130 a la 156; el canto, hasta abajo)
const a_EPOCAS = [
  // 0 · 1521: una pared encalada con su zócalo rojo, la ventana al lago, un petate colgado, el casco, el cántaro, el arcón y la mesa basta
  (R) => { const { rect, pset, linea, poligono } = R;
    a_cal(R, 0, 0, 319, 131, a_EP.cal.map((c) => z_mez(c, C.noche1, 0.34)), 1, (x, y) => -Math.abs(x - 210) / 420 - (y < 30 ? (30 - y) / 60 : 0)); for (const x of [8, 78, 150, 224, 294]) { a_tablas(R, x, 0, x + 13, 18, a_FR.mad, 21, 14, true); rect(x, 18, x + 13, 20, a_P.vigaSS); for (let y = 21; y < 27; y++) for (let i = 0; i < 14; i++) if (z_bay(x + i, y) < 0.6 - (y - 21) * 0.1) a_mz(R, x + i + 2, y, a_P.hollin, 0.4); } a_tablas(R, 0, 0, 319, 6, a_FR.mad, 22, 7);
    for (let y = 96; y < 131; y++) for (let x = 0; x < 320; x++) pset(x, y, y === 96 ? a_EP.rojo[3] : y === 97 ? a_EP.rojo[0] : a_rampa(a_EP.rojo.map((c) => z_mez(c, C.noche1, 0.22)), 0.5 + (a_ru(x * 3, y * 4) - 0.5) * 0.9, x, y)); for (let x = 2; x < 320; x += 16) { for (const [a, b, w] of [[0, 100, 9], [0, 101, 1], [8, 101, 1], [8, 102, 1], [3, 103, 6], [3, 102, 1]]) rect(x + a, b, x + a + w, b, z_mez(C.cal, C.noche1, 0.36)); }   // el zócalo rojo con su greca
    rect(30, 36, 84, 86, a_P.vigaSS); rect(32, 38, 82, 84, a_P.vigaS); for (let y = 40; y <= 82; y++) for (let x = 34; x <= 80; x++) R.buf[y * 320 + x] = 0; rect(28, 86, 86, 89, a_EP.cal[2]); rect(28, 89, 86, 90, a_EP.cal[0]); rect(56, 40, 58, 82, a_P.viga);
    for (let y = 40; y < 94; y++) for (let x = 112; x < 208; x++) { const q = ((x >> 2) + (y >> 1)) % 2, bo = x < 115 || x > 204 || y < 43 || y > 90; pset(x, y, bo ? ((x + y) % 4 < 2 ? a_EP.rojo[2] : C.petateS) : z_mez(q ? C.petate : C.petateS, C.noche1, 0.3 + (h(x >> 2, y >> 1, 672) - 0.5) * 0.14)); } for (let x = 112; x < 208; x++) pset(x, 94, a_P.hollin); rect(108, 38, 211, 39, a_P.viga);   // el petate colgado
    a_tablas(R, 0, 130, 319, 155, [a_P.vigaSS, a_P.vigaSS, a_P.vigaS, a_P.viga, a_P.vigaL], 23, 9); rect(0, 130, 319, 130, a_P.vigaL); rect(0, 156, 319, 157, a_P.vigaL); a_tablas(R, 0, 158, 319, 179, [a_P.hollin, a_P.vigaSS, a_P.vigaSS, a_P.vigaS], 24, 11); for (let x = 20; x < 320; x += 74) { R.disco(x, 166, 2, a_P.hierroS); pset(x - 1, 165, a_P.hierroL); }
    // el casco de hierro, el cántaro con su greca, el rollo de papel, la bolsa y el arcón
    a_sombraDe(R, 62, 146, 24, 3); a_pon(R, 46, 30, 60, 132, 0, (u, v, X, Y) => { const d = Math.hypot(u / 15, (v - 5) / 17), P = [a_P.hierroS, a_P.hierro, a_P.hierroL, hex('#b8c0cc'), hex('#e8eef4')]; if (v > 5) { const w = 23 - Math.abs(v - 8) * 2.2, c = Math.abs(u) / 23; return Math.abs(u) < w && v < 12 - c * c * 6 + 2 ? a_rampa(P, 0.62 - u / 60 - (v - 5) * 0.06, X, Y) : 0; } if (Math.abs(u) < 2 && v > -15 && v < 5) return a_rampa(P, 0.8 - (u + 2) * 0.16, X, Y); return d < 1 ? a_rampa(P, 0.52 - u / 34 - (v + 6) / 60 + (v > 2 ? -0.24 : 0) + (v > 2 && Math.floor(u + 40) % 5 === 0 ? 0.5 : 0), X, Y) : 0; }, { s: 0, k: a_P.hollin });
    a_sombraDe(R, 16, 146, 14, 3); a_pon(R, 28, 40, 14, 126, 0, (u, v, X, Y) => { const b = v / 40 + 0.5, w = b < 0.08 ? 9 : b < 0.24 ? 6 : 6 + 8 * Math.sin((b - 0.24) / 0.76 * Math.PI * 0.86 + 0.2); if (Math.abs(u) > w) return 0; if (b > 0.44 && b < 0.58) return (Math.floor(u + 40) % 6 < 3) === (b < 0.51) ? a_EP.rojo[1] : hex('#e8c89a'); return a_rampa([a_P.barroSS, a_P.barroS, a_P.barro, a_P.barroL], 0.62 - u / 26 - (b < 0.24 ? 0.1 : 0), X, Y); }, { s: 0, k: a_P.hollin });
    a_sombraDe(R, 105, 151, 20, 2); a_pon(R, 38, 9, 104, 147, -0.08, (u, v, X, Y) => { if (Math.abs(u) > 16 && Math.hypot((Math.abs(u) - 16) / 2.4, v / 4) > 1) return 0; if (Math.abs(u) > 15) return Math.hypot((Math.abs(u) - 16) / 2.4, v / 4) < 0.5 ? hex('#a88a58') : hex('#e8d4a4'); return Math.abs(u) < 2 ? a_EP.rojo[2] : a_rampa([hex('#8a6c40'), hex('#b8965e'), hex('#dcc08a'), hex('#f0dcae')], 0.7 - v * 0.12, X, Y); }, { s: 0, k: a_P.hollin });
    a_tablas(R, 270, 100, 319, 142, a_FR.mad, 25, 8); rect(268, 98, 319, 100, a_P.vigaL); rect(268, 101, 319, 101, a_P.vigaSS); for (const x of [276, 304]) { rect(x, 98, x + 4, 142, a_P.hierroS); rect(x, 98, x, 142, a_P.hierroL); for (let y = 102; y < 142; y += 8) pset(x + 2, y, a_P.hierroL); } rect(268, 112, 319, 113, a_P.hierroS); rect(287, 110, 295, 120, a_P.hierro); rect(287, 110, 295, 110, a_P.hierroL); pset(291, 115, a_P.hollin); rect(291, 116, 291, 117, a_P.hollin); rect(269, 98, 269, 142, a_P.hollin); a_sombraDe(R, 294, 143, 27, 2);
    a_sombraDe(R, 242, 146, 16, 3); rect(232, 142, 254, 145, a_P.hierroS); rect(232, 142, 254, 142, a_P.hierroL); rect(236, 100, 250, 103, a_P.hierroS); poligono([[236, 100], [250, 100], [246, 92], [240, 92]], a_P.hierro); rect(236, 100, 250, 100, a_P.hierroL); R.anillo(243, 88, 4, a_P.hierroL); rect(240, 132, 246, 141, hex('#e8dcb4')); rect(245, 132, 246, 141, hex('#b8a878')); for (const x of [234, 242, 251]) rect(x, 103, x, 142, a_P.hierroS); rect(234, 103, 234, 142, a_P.hierroL); },
  // 1 · la casa de moneda: el zócalo de tableros, la ventana con reja, los libros de cuentas, los sacos, el tintero y el tapete verde
  (R) => { const { rect, pset, linea, poligono } = R;
    a_cal(R, 0, 0, 319, 84, a_EP.ocre.map((c) => z_mez(c, hex('#2a1a14'), 0.3)), 2, (x, y) => -Math.abs(x - 90) / 500 - (y < 34 ? (34 - y) / 70 : 0)); a_tablas(R, 0, 0, 319, 8, a_EP.nogal, 31, 9); rect(0, 9, 319, 10, a_EP.nogal[0]);
    a_tablas(R, 0, 84, 319, 131, a_EP.nogal, 32, 160); rect(0, 82, 319, 84, a_EP.nogal[4]); rect(0, 85, 319, 85, a_EP.nogal[0]); for (let x = 6; x < 320; x += 40) { rect(x, 90, x + 30, 126, a_EP.nogal[0]); a_tablas(R, x + 2, 92, x + 29, 125, a_EP.nogal, 33 + x, 14, true); rect(x + 2, 92, x + 29, 92, a_EP.nogal[1]); rect(x + 2, 125, x + 30, 126, a_EP.nogal[4]); }
    rect(28, 28, 82, 80, a_EP.ocre[1]); rect(30, 30, 80, 78, a_EP.ocre[0]); for (let y = 32; y <= 78; y++) for (let x = 32; x <= 78; x++) if (y > 44 || Math.hypot((x - 55) / 23.5, (y - 44) / 12) < 1) R.buf[y * 320 + x] = 0; rect(24, 79, 86, 82, a_EP.ocre[4]); rect(24, 82, 86, 83, a_EP.ocre[0]);
    // la estantería de los libros de cuentas
    rect(222, 34, 276, 82, a_EP.nogal[0]); a_tablas(R, 224, 34, 274, 37, a_EP.nogal, 34, 4); for (const y of [56, 78]) { rect(224, y, 274, y + 2, a_EP.nogal[4]); rect(224, y + 3, 274, y + 3, a_EP.nogal[0]); } for (const [yb, k] of [[55, 1], [77, 2]]) for (let x = 226, q = 0; x < 270; q++) { const w = 4 + Math.floor(h(q, k, 673) * 4), a = 12 + Math.floor(h(q, k, 674) * 5), c = [hex('#6a2a24'), hex('#8a5a2c'), hex('#2e4a3a'), hex('#4a3a5a'), hex('#a8864e')][Math.floor(h(q, k, 675) * 5)]; rect(x, yb - a, x + w - 1, yb, c); rect(x, yb - a, x, yb, z_mez(c, C.oroLL, 0.35)); rect(x + w - 1, yb - a, x + w - 1, yb, a_P.hollin); rect(x + 1, yb - a + 3, x + w - 2, yb - a + 3, C.oroS); rect(x + 1, yb - 4, x + w - 2, yb - 4, C.oroS); x += w + (h(q, k, 676) < 0.15 ? 3 : 0); }
    // el tapete verde con su fleco dorado
    for (let y = 130; y < 158; y++) for (let x = 0; x < 320; x++) pset(x, y, a_rampa(a_EP.verde, 0.6 + (h(x, y, 677) - 0.5) * 0.4 + (a_ru(x * 2, y * 5) - 0.5) * 0.6 - (y > 150 ? 0.1 : 0) + (y === 130 ? 0.3 : 0), x, y)); rect(0, 156, 319, 158, C.oroS); rect(0, 156, 319, 156, C.oroL); for (let x = 0; x < 320; x++) for (let y = 159; y < 168; y++) pset(x, y, x % 3 === 2 ? a_EP.verde[0] : y > 165 ? C.oroS : C.oro); a_tablas(R, 0, 168, 319, 179, a_EP.nogal, 35, 12); for (let x = 0; x < 320; x++) for (let y = 168; y < 172; y++) a_mz(R, x, y, a_P.hollin, 0.6 - (y - 168) * 0.14);
    // los sacos de monedas, el arca, el tintero con su pluma, la palmatoria y las columnitas de monedas
    for (const [x, w, a] of [[292, 34, 34], [262, 28, 28]]) { a_sombraDe(R, x, 147, w / 2 + 3, 3); a_pon(R, w, a, x, 147 - a / 2, 0, (u, v, X, Y) => { const b = v / a + 0.5, q = b < 0.16 ? 0.42 + (0.1 - b) * 1.6 : b < 0.24 ? 0.3 : 0.4 + 0.6 * Math.sqrt(Math.sin(Math.min(1, (b - 0.24) / 0.7) * Math.PI * 0.55 + 0.1)); if (Math.abs(u) > q * w / 2 || (b > 0.92 && Math.abs(u) > w * 0.44)) return 0; if (b >= 0.16 && b < 0.23) return a_EP.rojo[1]; return a_rampa([hex('#6a5434'), hex('#92764a'), hex('#b89a66'), hex('#d8bc88')], 0.6 - u / w * 0.7 + Math.sin(u * 0.9 + v * 0.2) * 0.12 - (b > 0.86 ? 0.16 : 0) + (h(X, Y, 678) - 0.5) * 0.2, X, Y); }, { s: 0, k: a_P.hollin }); }
    a_disco(R, 292, 132, 7, 1, 1); a_sombraDe(R, 90, 148, 10, 2); rect(82, 138, 97, 147, a_P.hollin); rect(83, 139, 96, 146, hex('#3a5a7a')); rect(83, 139, 86, 145, hex('#6a90ae')); rect(86, 135, 93, 138, a_P.hierro); rect(86, 135, 93, 135, a_P.hierroL); for (let i = 0; i < 34; i++) { const u = i / 34, x = 91 + u * 14 + u * u * 4, y = 136 - i; for (let q = -Math.round(4 * Math.sin(u * 2.9)); q <= Math.round(2 * Math.sin(u * 2.9)); q++) pset(x + q, y + Math.abs(q) * 0.5, q === 0 ? hex('#8a8494') : q < 0 ? hex('#f0ece4') : hex('#c4bccc')); }
    a_sombraDe(R, 42, 148, 16, 3); poligono([[28, 143], [56, 143], [50, 148], [34, 148]], C.oroS); rect(28, 142, 56, 143, C.oroL); rect(39, 118, 45, 142, hex('#efe6cc')); rect(44, 118, 45, 142, hex('#c4b48e')); rect(38, 122, 39, 130, hex('#fffbe8')); rect(37, 139, 47, 142, C.oro); R.anillo(60, 143, 3.4, C.oroS);
    for (const [x, n] of [[112, 5], [214, 7], [226, 4]]) { a_sombraDe(R, x + 1, 151, 8, 2); for (let k = 0; k < n; k++) a_moneda(R, x + (h(k, x, 679) - 0.5) * 1.4, 150 - k * 3); } },
  // 2 · el joyero del siglo XIX: el papel pintado de damasco, el reloj de péndulo, la vitrina, el quinqué y el estuche de terciopelo
  (R) => { const { rect, pset, linea, poligono } = R;
    for (let y = 0; y < 98; y++) for (let x = 0; x < 320; x++) { const X = ((x + (Math.floor(y / 26) % 2) * 13) % 26) - 13, Y = (y % 26) - 13, a = Math.abs(X), fl = Math.hypot(a - 3.4, Y + 2) < 3.4 || Math.hypot(a, Y + 6) < 2.4 || (Math.abs(Y - 4) < 1 && a < 7) || (a < 1 && Y > 0 && Y < 10) || (Math.abs(a - 9) < 0.8 && Math.abs(Y) < 4); pset(x, y, a_rampa(a_EP.burdeos, (fl ? 0.66 : 0.4) - Math.abs(x - 70) / 700 - (y < 30 ? (30 - y) / 80 : 0) + (a_ru(x * 3, y * 3) - 0.5) * 0.2, x, y, 0.6)); }
    rect(0, 96, 319, 99, a_EP.nogal[4]); rect(0, 99, 319, 99, a_EP.nogal[0]); a_tablas(R, 0, 100, 319, 131, a_EP.nogal, 41, 200); for (let x = 2; x < 320; x += 32) { rect(x, 104, x + 24, 127, a_EP.nogal[1]); rect(x, 104, x + 24, 104, a_EP.nogal[0]); rect(x, 127, x + 24, 127, a_EP.nogal[4]); } rect(0, 0, 319, 5, a_EP.nogal[2]); rect(0, 5, 319, 6, C.oroS); rect(0, 7, 319, 7, a_EP.nogal[0]);
    // el reloj de pared (las agujas y el péndulo, aparte)
    rect(86, 26, 112, 88, a_EP.nogal[0]); a_tablas(R, 87, 27, 111, 87, a_EP.nogal, 42, 13, true); poligono([[84, 27], [99, 17], [114, 27]], a_EP.nogal[3]); linea(84, 27, 99, 17, a_EP.nogal[4]); R.disco(99.5, 40.5, 9, C.oroS); R.disco(99.5, 40.5, 8, hex('#f4ecd4')); for (let k = 0; k < 12; k++) pset(99 + Math.round(Math.sin(k * Math.PI / 6) * 6), 40 + Math.round(Math.cos(k * Math.PI / 6) * 6), a_P.hollin); rect(92, 54, 106, 84, a_P.hollin); rect(93, 55, 105, 83, hex('#2a1820'));
    // la vitrina de los relojes de bolsillo y las copas
    rect(222, 46, 300, 130, a_EP.nogal[0]); a_tablas(R, 224, 48, 298, 128, a_EP.nogal, 43, 10, true); poligono([[218, 48], [304, 48], [298, 42], [224, 42]], a_EP.nogal[3]); rect(218, 48, 304, 49, a_EP.nogal[4]); for (const x of [228, 263]) { rect(x, 53, x + 31, 124, a_P.hollin); rect(x + 1, 54, x + 30, 123, hex('#1c2430')); for (const y of [76, 100, 122]) { rect(x + 1, y, x + 30, y + 1, a_EP.nogal[4]); rect(x + 1, y + 2, x + 30, y + 2, a_P.hollin); } }
    for (const [x, y] of [[234, 62], [246, 62], [256, 62]]) { rect(x, 54, x, y, C.oroS); a_disco(R, x, y + 5, 4.4, 1, 1); R.disco(x + 0.5, y + 5.5, 2, hex('#f4ecd4')); } for (const x of [270, 282]) { rect(x, 54, x + 1, 58, C.oroS); a_aro(R, x + 1, 65, 6, 1.6, 1, 0); } a_vaso(R, 238, 92, 14, 0, 1); a_vaso(R, 252, 92, 14, 0, 0); for (const x of [270, 279, 287]) { a_pon(R, 7, 12, x, 93, 0, (u, v, X, Y) => (Math.abs(u) < (v < -3 ? 1.4 : v < 0 ? 2.4 : 3.4) ? a_rampa([hex('#5a6a80'), hex('#9aaec4'), C.plata, hex('#ffffff')], 0.7 - u * 0.12, X, Y) : 0), { s: 0 }); } a_plancha(R, 244, 115, 22, 11); a_collar(R, a_curva(268, 108, 290, 108, 9), 1.6, 1);
    // el tablero de caoba con su paño bordado
    a_tablas(R, 0, 130, 319, 156, ['#1c0c0c', '#3a1814', '#5a281c', '#7c3c26', '#a25a36'].map(hex), 44, 27); rect(0, 130, 319, 130, hex('#c88a5a')); rect(0, 156, 319, 159, hex('#a25a36')); rect(0, 156, 319, 156, hex('#d89a68')); rect(0, 160, 319, 160, hex('#1c0c0c')); a_tablas(R, 0, 161, 319, 179, ['#1c0c0c', '#2e1210', '#46201a', '#5e3022'].map(hex), 45, 19); for (let x = 14; x < 320; x += 64) { rect(x, 165, x + 46, 177, hex('#1c0c0c')); rect(x + 1, 166, x + 45, 176, hex('#4e261c')); rect(x + 1, 176, x + 45, 176, hex('#7c3c26')); R.disco(x + 23, 171, 2, C.oroS); pset(x + 22, 170, C.oroLL); }
    // el estuche abierto (tapa detrás, bandeja de terciopelo delante) y las pinzas, la lupa
    a_sombraDe(R, 160, 152, 54, 3); rect(110, 88, 210, 130, a_P.hollin); a_tablas(R, 111, 89, 209, 129, a_EP.nogal, 46, 6); for (let y = 93; y < 128; y++) for (let x = 115; x < 206; x++) pset(x, y, a_rampa(['#0e1c40', '#182c60', '#24407e', '#3a5a9c'].map(hex), 0.5 + Math.sin(x * 0.22) * 0.12 + Math.sin((x + y) * 0.35) * 0.1 + (h(x, y, 680) - 0.5) * 0.2 - (y - 93) * 0.006, x, y)); rect(114, 92, 206, 92, C.oroS); rect(114, 92, 114, 128, C.oroS); rect(206, 92, 206, 128, C.oroS);
    rect(106, 130, 214, 152, a_P.hollin); a_tablas(R, 107, 144, 213, 151, a_EP.nogal, 47, 8); rect(107, 143, 213, 143, a_EP.nogal[4]); rect(156, 144, 164, 149, C.oro); rect(156, 144, 164, 144, C.oroLL); pset(160, 147, a_P.hollin); for (let y = 131; y < 143; y++) for (let x = 107; x < 214; x++) pset(x, y, x < 110 || x > 210 ? a_EP.nogal[3] : a_rampa(['#122450', '#1e3870', '#2c4e90', '#4a70b4'].map(hex), 0.55 + Math.sin(x * 0.3 + y * 0.3) * 0.14 + (h(x, y, 681) - 0.5) * 0.24 - (y > 139 ? 0.12 : 0), x, y));
    a_sombraDe(R, 246, 150, 16, 2, 0.4); linea(262, 149, 252, 146, a_EP.nogal[4]); linea(262, 150, 252, 147, a_EP.nogal[2]); R.disco(245, 143, 8, C.oroS); R.disco(245, 143, 7, C.oro); R.disco(245, 143, 6, hex('#a8c8d0')); R.disco(243, 141, 2, hex('#e8f8fa')); linea(272, 150, 292, 145, C.plata); linea(272, 151, 292, 148, hex('#8a9ab0'));
    a_sombraDe(R, 56, 148, 18, 3); a_pon(R, 34, 26, 56, 136, 0, (u, v, X, Y) => { const b = v / 26 + 0.5, w = b < 0.1 ? 5 : b < 0.56 ? 5 + 11 * Math.sin((b - 0.1) / 0.46 * Math.PI * 0.8) : b < 0.76 ? 5 : 5 + (b - 0.76) * 44; return Math.abs(u) > w ? 0 : a_rampa([hex('#5a3a10'), C.oroS, C.oro, C.oroL, C.oroLL], 0.56 - u / 24 + (u > -w * 0.5 && u < -w * 0.2 ? 0.26 : 0), X, Y); }, { s: 0, k: a_P.hollin }); },
  // 3 · la joyería de hoy: la pared oscura con sus luces, el ventanal a la ciudad, las hornacinas iluminadas y el mármol blanco
  (R) => { const { rect, pset, linea, poligono } = R;
    for (let y = 0; y < 131; y++) for (let x = 0; x < 320; x++) { const X = x % 27; pset(x, y, X === 0 ? a_EP.hoy[0] : a_rampa(a_EP.hoy, 0.34 + (X === 1 ? 0.18 : 0) + (a_ru(x, y * 6) - 0.5) * 0.3 + (y > 50 ? 0.06 : 0) - Math.abs(x - 160) / 900, x, y, 0.8)); }
    rect(0, 0, 319, 7, a_EP.hoy[0]); rect(0, 7, 319, 8, a_EP.hoy[3]); for (const x of [40, 100, 160, 220]) { rect(x - 6, 8, x + 6, 11, a_EP.hoy[0]); rect(x - 4, 12, x + 4, 13, hex('#c8d4e4')); }
    rect(14, 26, 104, 118, hex('#0a0e18')); for (let y = 29; y <= 115; y++) for (let x = 17; x <= 101; x++) R.buf[y * 320 + x] = 0; rect(58, 29, 60, 115, a_EP.hoy[1]); rect(12, 118, 106, 121, a_EP.hoy[4]); rect(12, 121, 106, 122, a_EP.hoy[0]);
    for (const [x, y] of [[222, 50], [266, 50], [222, 92], [266, 92]]) { rect(x - 1, y - 1, x + 35, y + 33, a_EP.hoy[4]); rect(x, y, x + 34, y + 32, hex('#0c1420')); for (let j = 1; j < 32; j++) for (let i = 1; i < 34; i++) pset(x + i, y + j, a_rampa([hex('#1a2638'), hex('#3a4a60'), hex('#7a8494'), hex('#c8c4b4'), hex('#f4ecd8')], 0.82 - j / 40 - Math.abs(i - 17) / 60, x + i, y + j, 0.9)); rect(x + 1, y + 32, x + 33, y + 32, a_EP.marmol[3]); }
    const busto = (x, y, c) => { a_pon(R, 20, 24, x, y - 12, 0, (u, v, X, Y) => { const b = v / 24 + 0.5, w = b < 0.34 ? 3.4 : 3.4 + Math.sin((b - 0.34) / 0.66 * 1.5) * 6.4; return Math.abs(u) > w ? 0 : a_rampa(a_EP.hoy, 0.42 - u / 30 + 0.1, X, Y); }, { s: 0, k: hex('#0a0e18') }); a_collar(R, a_curva(x - 6, y - 14, x + 6, y - 14, 7, 8), 1.2, c); }; busto(239, 82, 0); busto(283, 124, 1);
    for (const [x, y] of [[276, 82], [290, 82]]) { rect(x - 5, y - 9, x + 5, y - 1, a_EP.marmol[2]); rect(x - 5, y - 9, x - 4, y - 1, a_EP.marmol[4]); a_aro(R, x, y - 13, 5, 1.8, 1, 0, null); a_cuenta(R, x, y - 19, 2, 'jade', 0); } rect(228, 116, 250, 123, a_EP.hoy[2]); rect(228, 116, 250, 116, a_EP.hoy[4]); a_disco(R, 239, 108, 7, 1, 1); 
    // el mármol, su canto y la vitrina de cristal de debajo
    for (let y = 130; y < 156; y++) for (let x = 0; x < 320; x++) { const n = a_ru(x * 2 + y * 2, y * 5 + x), ve = Math.abs(n - 0.5) < 0.022; pset(x, y, a_rampa(a_EP.marmol, 0.76 + (a_ru(x * 3, y * 4 + 90) - 0.5) * 0.4 - (ve ? 0.4 : 0) - Math.abs(x - 160) / 700 + (y === 130 ? 0.2 : 0), x, y, 0.7)); } rect(0, 156, 319, 158, a_EP.marmol[4]); rect(0, 158, 319, 159, a_EP.marmol[1]); rect(0, 160, 319, 179, hex('#101a2a')); for (let x = 0; x < 320; x++) for (let y = 160; y < 180; y++) if ((x + y * 2) % 46 < 5) pset(x, y, hex('#22344c')); for (let x = 12; x < 320; x += 33) { rect(x, 172, x + 18, 176, a_EP.marmol[1]); rect(x, 172, x + 18, 172, a_EP.marmol[3]); a_aro(R, x + 9, 167, 4.6, 1.6, 1, 0, x % 2 ? 'jade' : 'coral'); } rect(0, 160, 319, 160, a_EP.hoy[4]);
    // la planta, y el expositor del anillo
    a_sombraDe(R, 122, 146, 11, 2, 0.4); rect(114, 132, 130, 145, a_EP.marmol[0]); rect(114, 132, 118, 145, a_EP.marmol[2]); rect(113, 131, 131, 133, a_EP.marmol[3]); a_sombraDe(R, 160, 151, 26, 3, 0.45); poligono([[142, 150], [178, 150], [173, 134], [147, 134]], a_EP.hoy[1]); poligono([[142, 150], [150, 150], [152, 134], [147, 134]], a_EP.hoy[3]); rect(145, 131, 175, 134, a_EP.hoy[2]); rect(145, 131, 175, 131, a_EP.hoy[4]); rect(139, 150, 181, 152, a_EP.hoy[0]); rect(139, 150, 181, 150, a_EP.hoy[3]); },
];

// a_moneda: una moneda tumbada de 9 px, de canto (x, y: el centro de su base); a_monedaPie: de pie, con su cruz
const a_moneda = (R, x, y) => a_pon(R, 9.6, 6, x, y - 3, 0, (u, v, X, Y) => { const s = Math.hypot(u / 4.7, (v + 1.1) / 1.9) < 1, c = Math.hypot(u / 4.7, (v - 1.1) / 1.9) < 1 || (Math.abs(u) < 4.7 && Math.abs(v) < 1.1); if (s) return a_au(Math.abs(u) < 0.6 || Math.abs(v + 1.1) < 0.5 ? 0.46 : 0.86 - u * 0.03, X, Y, 0.4); return c ? a_au(0.44 - u * 0.05 + (Math.floor(u + 20) % 2 ? 0.12 : -0.08), X, Y, 0.3) : 0; }, { s: 0 });

// a_monedaPie: una moneda de cara, de radio r y girada g
const a_monedaPie = (R, x, y, r = 4.7, g = 0) => a_pon(R, r * 2, r * 2, x, y, g, (u, v, X, Y, i, j) => { const d = Math.hypot(u, v) / r, l = 0.66 - (i + j) / r * 0.14; if (d > 1.04) return 0; if (d > 0.8) return a_au(l + (Math.floor(Math.atan2(v, u) * 5) % 2 ? 0.12 : -0.1), X, Y, 0.3); return Math.abs(u) < r * 0.17 && Math.abs(v) < r * 0.56 || Math.abs(v) < r * 0.17 && Math.abs(u) < r * 0.56 ? a_au(l - 0.4, X, Y, 0.3) : a_au(l + 0.12, X, Y, 0.4); }, { s: 1 });

// las cuatro formas del mismo oro, con su centro en (x, y): 0 la barra, 1 el montón de monedas, 2 la cadena, 3 el anillo
const a_FORMAS = [
  (R, x, y, t) => { barraOro(R, x, y, 60, t, { brillo: 1, alto: 14 }); },
  (R, x, y, t) => { for (const [dx, n, dy] of [[-15, 4, 5], [15, 5, 5], [-5, 6, 6], [6, 3, 8], [-22, 2, 9], [23, 2, 9], [-12, 1, 12], [14, 1, 12]]) for (let k = 0; k < n; k++) a_moneda(R, x + dx + (h(k, dx + 40, 682) - 0.5) * 1.6, y + dy - k * 3); a_monedaPie(R, x - 24, y + 1, 4.7, -0.3); a_monedaPie(R, x + 2, y + 6, 4.7, 0.2); a_monedaPie(R, x + 24, y + 1, 4.7, 0.4); a_monedaPie(R, x - 6, y - 16 + 1, 4.7, 0); },
  (R, x, y, t) => { const n = 11; for (const par of [0, 1]) for (let k = par; k < n; k += 2) { const u = k / (n - 1), a = (u - 0.5) * 60, b = Math.sin(u * Math.PI * 2) * 4, g = Math.atan2(Math.cos(u * Math.PI * 2) * 4 * Math.PI * 2 / 60, 1); if (par) a_pon(R, 10, 4, x + a, y + b, g, (p, q, X, Y) => (Math.abs(p) > 4.8 || Math.abs(q) > 1.7 ? 0 : a_au(0.72 - q * 0.2, X, Y, 0.4)), { s: 1 }); else a_pon(R, 13, 10, x + a, y + b, g, (p, q, X, Y, i, j) => { const d = Math.hypot(p / 6.4, q / 4.8), e = Math.hypot(p / 3.6, q / 1.9); return d > 1 || e < 1 ? 0 : a_au(0.62 - (i + j) / 22 + (q < -2.6 ? 0.18 : 0), X, Y, 0.4); }, { s: 1 }); } },
  (R, x, y, t) => { const b0 = ((t * 0.5) % 2.4) * 2.6 - 3.2; a_pon(R, 34, 34, x, y, 0, (u, v, X, Y) => { const d = Math.hypot(u, v), e = Math.hypot(u, (v + 1.4) * 1.04), l = 0.6 - (u * 0.6 + v) / 34; if (d > 17) return 0; if (e < 11.4) return 0; if (e < 13.2) return a_au(l - 0.34 + (v > 6 ? 0.3 : 0), X, Y, 0.4); const an = Math.atan2(v, u); let q = l + (d > 16 ? -0.2 : d > 14.2 && Math.floor(an * 11) % 2 ? -0.16 : 0.1); q += Math.max(0, 0.5 - Math.abs(an - b0) * 1.4); if (an > -2.6 && an < -2) q += 0.34; return a_au(q, X, Y, 0.4); }, { s: 0 }); a_disco(R, x, y - 15, 5.6, 1, 1); },
];

// a_campo(R, n): la distancia de cada píxel al borde de la forma n (negativa por dentro), en una rejilla de 96 × 64 con el centro en (48, 36): con ella una forma se vuelve otra sin saltos
const a_CAMPOS = new Map();

// a_campo: el campo de distancias de la forma n, para fundir una en otra
function a_campo(R, n) {
  let C0 = a_CAMPOS.get(n); if (C0) return C0; const W = 96, H = 64, b = a_bufer(R, 'forma' + n, () => a_FORMAS[n](R, 160, 90, 0)), m = (i, j) => b[(j + 54) * 320 + i + 112] !== 0; C0 = new Float32Array(W * H);
  for (const s of [0, 1]) { const D = new Float32Array(W * H).fill(99); for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) if (m(i, j) === !s) D[j * W + i] = 0; const q = (i, j) => (i < 0 || j < 0 || i >= W || j >= H ? 99 : D[j * W + i]); for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) D[j * W + i] = Math.min(D[j * W + i], q(i - 1, j) + 1, q(i, j - 1) + 1, q(i - 1, j - 1) + 1.41, q(i + 1, j - 1) + 1.41); for (let j = H - 1; j >= 0; j--) for (let i = W - 1; i >= 0; i--) D[j * W + i] = Math.min(D[j * W + i], q(i + 1, j) + 1, q(i, j + 1) + 1, q(i + 1, j + 1) + 1.41, q(i - 1, j + 1) + 1.41); for (let k = 0; k < W * H; k++) C0[k] += s ? -D[k] : D[k]; }
  a_CAMPOS.set(n, C0); return C0;
}

// el centro de cada cosa en reposo
const a_CENTRO = [[160, 143], [160, 138], [160, 134], [160, 114]];   // dónde descansa cada forma en su mesa

// LA METAMORFOSIS: la mesa larga; o.paso 0–3
function a_metamorfosis(R, t, o) {
  const p = a_lim(o.paso ?? 0, 0, 3), n = Math.min(2, Math.floor(p)), f = p - n, cam = Math.round((n + a_suave(0.2, 0.82, f)) * 320), B = R.buf;
  // lo que se ve por las ventanas de cada época y lo que vive en cada mesa
  for (const e of [0, 1, 2, 3]) { const dx = e * 320 - cam; if (dx <= -320 || dx >= 320) continue; a_vidaDetras[e](R, t, dx); }
  for (const e of [0, 1, 2, 3]) { const dx = e * 320 - cam; if (dx <= -320 || dx >= 320) continue; a_pega(R, a_bufer(R, 'epoca' + e, () => a_EPOCAS[e](R)), dx); if (dx > 0) for (let y = 0; y < 180; y++) for (let i = -5; i < 5; i++) { const c = y < 130 ? (i === -5 || i === 4 ? a_P.hollin : i === -4 ? a_P.vigaL : i > 1 ? a_P.vigaS : a_P.viga) : (i === 0 ? a_P.hollin : 0); if (c) R.pset(dx + i, y, c); } }
  for (const e of [0, 1, 2, 3]) { const dx = e * 320 - cam; if (dx <= -320 || dx >= 320) continue; a_vidaDelante[e](R, t, dx); }
  // el oro: se calienta, se funde en una gota que flota de una mesa a otra, gotea y se vuelve a formar
  const A = a_CENTRO[n], Z = a_CENTRO[Math.min(3, n + 1)], sube = Math.sin(a_suave(0.16, 0.86, f) * Math.PI), cx = 160, cy = Math.round(A[1] + (Z[1] - A[1]) * a_suave(0.2, 0.85, f) - sube * 26), cal = a_suave(0.04, 0.24, f) * (1 - a_suave(0.78, 0.98, f)), fun = a_suave(0.16, 0.42, f), hace = a_suave(0.54, 0.82, f);
  if (f === 0 || p === 3) { a_FORMAS[Math.round(p)](R, a_CENTRO[Math.round(p)][0], a_CENTRO[Math.round(p)][1], t); a_luz(R, 160, a_CENTRO[Math.round(p)][1], 44, 30, C.oroL, 0.12 + 0.04 * Math.sin(t * 2)); }
  else {
    a_luz(R, cx, cy, 90, 66, C.fuego, 0.6 * cal + 0.08); a_luz(R, cx, 150, 70, 12, C.fuegoL, 0.5 * cal, 130, 158);
    const FA = a_campo(R, n), FZ = a_campo(R, n + 1), va = f < 0.5, b = a_BUF.get('forma' + (va ? n : n + 1)), M = new Uint8Array(96 * 64);
    for (let j = 0; j < 64; j++) for (let i = 0; i < 96; i++) { const X = i - 48, Y = j - 36, an = Math.atan2(Y, X), gota = Math.hypot(X / 1.45, Y) - 14 - Math.sin(an * 3 + t * 5) * 1.6 - Math.sin(an * 5 - t * 7) * 0.9 - (Y > 0 && Math.abs(X) < 5 ? Math.sin(t * 6) * 2 + 2 : 0), d = va ? FA[j * 96 + i] * (1 - fun) + gota * fun : gota * (1 - hace) + FZ[j * 96 + i] * hace; if (d < 0) M[j * 96 + i] = d > -1.4 ? 2 : 1; }
    for (let j = 0; j < 64; j++) for (let i = 0; i < 96; i++) { const m = M[j * 96 + i], X = cx + i - 48, Y = cy + j - 36; if (!m) { if ((i && M[j * 96 + i - 1]) || (i < 95 && M[j * 96 + i + 1]) || (j && M[j * 96 - 96 + i]) || (j < 63 && M[j * 96 + 96 + i])) R.pset(X, Y, z_mez(a_P.oro0, C.brasa, cal)); continue; } const l = a_oroLiquido(X, Y, t, m === 2 ? 0.6 : 0.1), s = b[(j + 54) * 320 + i + 112]; R.pset(X, Y, s ? z_mez(s, l, Math.round(Math.max(cal, va ? fun : 1 - hace) * 8) / 8) : l); }
    if (cal > 0.5) { for (let k = 0; k < 4; k++) { const u = (t * 1.3 + k * 0.27) % 1, X = cx - 14 + k * 9, y0 = cy + 14, y1 = 150, Y = Math.round(y0 + (y1 - y0) * u * u); if (u < 0.86) { R.rect(X, Y - 2, X + 1, Y + 1, C.fuegoL); R.pset(X, Y + 2, C.oroLL); R.pset(X, Y - 3, C.fuego); } else { const q = Math.round((u - 0.86) * 40); for (const s of [-1, 1]) R.pset(X + s * q, y1 - Math.round(Math.sin((u - 0.86) / 0.14 * Math.PI) * 3), C.fuegoL); } } a_chispas(R, t, cx, cy, 14, 30, 5); a_humo(R, t, cx, cy - 12, 44, { n: 6, c: hex('#d8b088'), f: 0.2, vx: 4 }); }
  }
  const e = Math.round(p); return { suelo: 150, libre: [20, 300], centro: [cx, cy], mano: [cx, cy - [7, 16, 9, 20][e]], paso: e, calor: cal, mesa: [130, 156] };
}

// a_rec: R.recorte sin salirse del cuadro (R.poligono, con un recorte que se sale por la derecha, pinta en la fila siguiente)
const a_rec = (R, x0, y0, x1, y1) => R.recorte([Math.max(0, x0), Math.max(0, y0), Math.min(319, x1), Math.min(179, y1)]);

// lo que se ve por el hueco de cada ventana (detrás de la pared)
const a_vidaDetras = [
  (R, t, dx) => { a_rec(R, 34 + dx, 40, 80 + dx, 82); const { pset, rect } = R; for (let y = 40; y < 68; y++) for (let x = 34; x <= 80; x++) { const n = a_ru(x * 2 + Math.round(t * 4), y * 4); pset(x + dx, y, a_rampa([C.noche0, C.noche1, C.noche2, C.noche3], 0.2 + (y - 40) / 50 + (n > 0.55 ? 0.2 : 0), x, y)); } R.disco(66 + dx, 48, 4, hex('#e8ecd8')); R.disco(68 + dx, 47, 3, hex('#fffff0')); R.poligono([[34 + dx, 68], [46 + dx, 54], [58 + dx, 68]], C.volcanS); R.poligono([[42 + dx, 59], [46 + dx, 54], [50 + dx, 59]], C.nieve); rect(34 + dx, 67, 80 + dx, 68, C.noche3); for (let k = 0; k < 6; k++) { rect(50 + dx + k * 5, 64 - (k % 3), 53 + dx + k * 5, 68, C.noche2); if (Math.sin(t * 3 + k * 2) > -0.3) pset(51 + dx + k * 5, 65, C.fuegoL); } for (let y = 69; y <= 82; y++) for (let x = 34; x <= 80; x++) pset(x + dx, y, Math.abs(x - 67) < 3 + Math.sin(y * 1.4 + t * 2) * 2 && (y + Math.floor(t * 3)) % 3 ? hex('#a8c0b8') : a_aguaC(x * 2, y + 50, t, 108)); R.recorte(null); },
  (R, t, dx) => { a_rec(R, 32 + dx, 32, 78 + dx, 78); const { pset, rect } = R; for (let y = 32; y < 79; y++) for (let x = 32; x <= 78; x++) { const n = a_ru(x * 2 + Math.round(t * 5), y * 4 + 90); pset(x + dx, y, a_rampa([C.cielo0, hex('#62acdc'), C.cielo1, C.cielo2, hex('#ffffff')], 0.2 + (y - 32) / 90 + (n > 0.52 ? (n - 0.52) * 3.4 : 0), x, y)); } const T1 = hex('#d8b890'), T2 = hex('#a88460'); rect(36 + dx, 56, 48 + dx, 80, T1); rect(46 + dx, 56, 48 + dx, 80, T2); R.poligono([[35 + dx, 56], [42 + dx, 48], [49 + dx, 56]], hex('#c8603a')); rect(40 + dx, 60, 43 + dx, 65, hex('#4a3428')); pset(41 + dx, 62, C.oro); R.disco(63 + dx, 62, 8, hex('#d87a4a')); rect(54 + dx, 62, 72 + dx, 80, T1); rect(70 + dx, 62, 72 + dx, 80, T2); rect(62 + dx, 50, 63 + dx, 54, C.oro); rect(60 + dx, 51, 65 + dx, 51, C.oro); for (const x of [56, 61, 66]) rect(x + dx, 67, x + 2 + dx, 72, hex('#5a4434')); for (let k = 0; k < 4; k++) { const x = 32 + ((t * 9 + k * 13) % 60) - 6, y = 40 + k * 3 + Math.sin(t * 2 + k) * 2, f = Math.sin(t * 10 + k * 2) > 0 ? 1 : 0; pset(x + dx, y, hex('#4a4a5a')); pset(x - 1 + dx, y - f, hex('#4a4a5a')); pset(x + 1 + dx, y - f, hex('#4a4a5a')); } for (const x of [40, 48, 56, 64, 72]) { rect(x + dx, 32, x + dx, 79, a_P.hierroS); } for (const y of [46, 62]) rect(32 + dx, y, 78 + dx, y, a_P.hierroS); R.recorte(null); },
  () => {},
  (R, t, dx) => { a_rec(R, 17 + dx, 29, 101 + dx, 115); const { pset, rect } = R; for (let y = 29; y < 116; y++) for (let x = 17; x <= 101; x++) { const n = a_ru(x + Math.round(t * 4), y * 3 + 30); pset(x + dx, y, a_rampa([hex('#141838'), hex('#2a2458'), hex('#4e3474'), hex('#8a4c80'), hex('#d07a78')], (y - 29) / 86 + (n > 0.5 ? (n - 0.5) * 0.9 : 0), x, y)); }
    for (let k = 0; k < 9; k++) { const x = 15 + k * 10, a = 26 + Math.floor(h(k, 1, 690) * 34); rect(x + dx, 116 - a, x + 8 + dx, 116, k % 2 ? hex('#1a1e3a') : hex('#232848')); rect(x + dx, 116 - a, x + dx, 116, hex('#3c4270')); for (let y = 119 - a; y < 104; y += 4) for (let i = 2; i < 8; i += 2) if (h(k * 9 + i, y + Math.floor(t * 0.25 + h(i, y, 691)), 692) < 0.5) pset(x + i + dx, y, h(i, y, 693) < 0.7 ? C.fuegoL : C.rayo); } rect(74 + dx, 40, 83 + dx, 116, hex('#2e4a78')); rect(74 + dx, 40, 75 + dx, 116, hex('#5a84b4')); rect(78 + dx, 30, 79 + dx, 40, hex('#8a94b0')); pset(78 + dx, 30, Math.sin(t * 3) > 0 ? hex('#ff6a5a') : hex('#6a2a34')); for (let y = 43; y < 104; y += 3) rect(76 + dx, y, 82 + dx, y, h(y, Math.floor(t * 0.3), 694) < 0.6 ? hex('#b8d8f0') : hex('#3e5e8e')); rect(17 + dx, 106, 101 + dx, 116, hex('#181a2a')); rect(17 + dx, 106, 101 + dx, 106, hex('#3a3e5a')); for (let k = 0; k < 6; k++) { const v = 13 + (k % 3) * 5, s = k % 2 ? 1 : -1, x = 17 + (((t * v * s + k * 23) % 100) + 100) % 100 - 6, y = s > 0 ? 113 : 109; rect(x + dx, y - 1, x + 7 + dx, y + 1, [hex('#d8506a'), hex('#e8e8f0'), hex('#4a8ac8')][k % 3]); pset(x + dx + (s > 0 ? 8 : -1), y, C.oroLL); pset(x + dx + (s > 0 ? -1 : 8), y, hex('#ff5a5a')); a_mz(R, x + dx + (s > 0 ? 10 : -3), y + 1, C.oroL, 0.5); } R.recorte(null); },
];

// lo que se mueve encima de cada mesa: el farol, la balanza y la vela, el péndulo y el quinqué, los focos y la planta
const a_vidaDelante = [
  (R, t, dx) => { a_velaF(R, 243 + dx, 130, t, 0, 60); a_luz(R, 243 + dx, 148, 70, 10, C.fuegoL, 0.4, 131, 156); for (let y = 104; y < 141; y++) for (let x = 235; x < 251; x++) if ((x + y) % 9 === 0) a_mz(R, x + dx, y, C.oroLL, 0.35); for (let k = 0; k < 2; k++) { const a = t * (2.6 + k) + k * 3, x = Math.round(243 + dx + Math.cos(a) * (15 + k * 5)), y = Math.round(116 + Math.sin(a * 1.4) * 11); R.pset(x, y, hex('#e8dcc0')); R.pset(x + (Math.sin(t * 22) > 0 ? 1 : -1), y - 1, hex('#b8a888')); } },
  (R, t, dx) => { const { rect, linea } = R, X = 160 + dx, s = Math.sin(t * 1.1) * 0.07; rect(X - 2, 52, X + 2, 131, a_P.hollin); for (let y = 52; y < 131; y++) for (let i = -1; i <= 1; i++) R.pset(X + i, y, a_au(0.66 - i * 0.24 + (y % 14 === 0 ? -0.3 : 0), X + i, y, 0.4)); R.disco(X + 0.5, 50, 4, a_P.oro0); a_cuenta(R, X, 50, 3.2, 'oro', 0); a_pon(R, 40, 6, X, 131, 0, (u, v, x, y) => (Math.abs(u) < 14 + v * 1.8 ? a_au(0.66 - v * 0.08 - u * 0.012, x, y) : 0));
    const L = 44, ax = Math.cos(s) * L, ay = Math.sin(s) * L; for (const d of [-1, 0, 1]) linea(X - ax, 56 - ay + d, X + ax, 56 + ay + d, d < 0 ? C.oroL : d ? C.oroS : C.oro); for (const [q, n] of [[-1, 0], [1, 1]]) { const px = Math.round(X + q * ax), py = Math.round(56 + q * ay), b = Math.round(Math.sin(t * 1.1 + 1) * 1.2), yp = py + 46; for (const i of [-13, 0, 13]) for (let k = 0; k <= 46; k++) if (k % 3) R.pset(Math.round(px + i * k / 46 + b * k / 46), py + k, C.oroS); a_pon(R, 32, 9, px + b, yp + 3, 0, (u, v, x, y) => { const a = Math.hypot(u / 15.4, (v + 3) / 7); return v < -3 || a > 1 ? 0 : a_au(v < -1.6 ? 0.86 : 0.56 - u * 0.018 - v * 0.03, x, y, 0.4); }, { s: 0 }); if (n) { for (let k = 0; k < 3; k++) a_moneda(R, px + b - 5 + k * 5, yp - (k === 1 ? 3 : 0)); } else { rect(px + b - 5, yp - 9, px + b + 4, yp - 1, a_P.hollin); rect(px + b - 4, yp - 8, px + b + 3, yp - 1, C.oroS); rect(px + b - 4, yp - 8, px + b - 3, yp - 1, C.oroL); rect(px + b - 1, yp - 11, px + b, yp - 9, C.oro); } }
    a_velaF(R, 42 + dx, 117, t, 2, 44); { const u = (t * 0.2) % 1; for (let k = 0; k < 9; k++) { const y = 48 + ((t * 5 + k * 14) % 80); a_mz(R, Math.round(70 + dx + (y - 40) * 0.6 + Math.sin(t + k) * 4 + k * 3), Math.round(y), hex('#fff4d0'), 0.7); } a_brilla(R, 292 + dx, 128, Math.sin(u * Math.PI * 2)); } for (let y = 32; y < 131; y++) for (let x = 60 + Math.round((y - 32) * 0.5); x < 98 + (y - 32) * 0.9; x++) if (z_bay(x, y) < 0.2) a_mz(R, x + dx, y, hex('#ffe8b0'), 0.2); },
  (R, t, dx) => { const { rect, linea } = R, X = 99 + dx, a = Math.sin(t * 3.1) * 0.24, px = Math.round(X + Math.sin(a) * 22), py = Math.round(56 + Math.cos(a) * 20); linea(X, 55, px, py, C.oroS); a_cuenta(R, px, py, 3, 'oro', 0); linea(X, 40, Math.round(X + Math.sin(t * 0.4) * 5), Math.round(40 - Math.cos(t * 0.4) * 5), a_P.hollin); linea(X, 40, X - 3, 38, a_P.hollin); rect(X, 40, X, 40, C.oroS);
    // el quinqué: la llama dentro del tubo de cristal y la pantalla
    a_velaF(R, 56 + dx, 121, t, 4, 64); a_luz(R, 56 + dx, 144, 80, 14, C.fuegoL, 0.4, 131, 158); for (let y = 90; y < 123; y++) { const w = y < 100 ? 4 : 4 + Math.round(Math.sin((y - 100) / 22 * Math.PI) * 5); for (const s of [-1, 1]) a_mz(R, 56 + dx + s * w, y, hex('#e8f4f8'), s < 0 ? 0.85 : 0.5); if (y % 3) a_mz(R, 56 + dx - w + 2, y, hex('#ffffff'), 0.4); } for (let j = 0; j < 17; j++) { const w = 8 + j * 0.95; for (let i = -Math.round(w); i <= w; i++) R.pset(56 + dx + i, 78 + j, j === 16 ? C.oroS : a_rampa([hex('#7a2a34'), hex('#b8484a'), hex('#e8805a'), hex('#ffc07a'), C.fuegoL], 0.44 + j * 0.022 - Math.abs(i) / w * 0.34 + (i % 5 === 0 ? -0.1 : 0) + 0.04 * Math.sin(t * 8), 56 + i, j, 0.7)); }
    for (const x of [229, 264]) for (let y = 54; y < 124; y++) for (let i = 0; i < 30; i++) if ((i + y + Math.round(t * 3)) % 54 < 4) a_mz(R, x + i + dx, y, hex('#d8ecf4'), 0.24); { const k = Math.floor(t * 0.9) % 4; a_brilla(R, [234, 270, 252, 246][k] + dx, [65, 60, 88, 113][k], Math.sin((t * 0.9 % 1) * Math.PI)); } },
  (R, t, dx) => { const B = R.buf; for (const [x0, f] of [[40, 0.3], [100, 0.3], [160, 1], [220, 0.4]]) for (let y = 14; y < 152; y++) { const w = 4 + (y - 14) * 0.24; for (let x = Math.round(x0 - w); x <= x0 + w; x++) { const X = x + dx; if (X < 0 || X > 319) continue; const v = f * (0.4 - Math.abs(x - x0) / w * 0.3 - (y - 14) / 700); if (v > z_bay(x, y) * 0.4) B[y * 320 + X] = z_mez(B[y * 320 + X], hex('#e8f0ff'), 0.2); } } a_luz(R, 160 + dx, 150, 40, 8, hex('#ffffff'), 0.5, 131, 157); for (let k = 0; k < 14; k++) { const y = 16 + ((t * 4 + k * 11) % 128), x = 160 + (h(k, 1, 695) - 0.5) * (8 + (y - 14) * 0.4) + Math.sin(t + k) * 2; if (Math.sin(t * 2 + k * 2) > 0) R.pset(Math.round(x + dx), Math.round(y), hex('#ffffff')); }
    for (const [a, L, g] of [[-1.9, 20, 0], [-1.3, 23, 1], [-2.5, 17, 2], [-0.8, 18, 3], [-1.6, 26, 4]]) { const m = a + Math.sin(t * 0.9 + g) * 0.05; for (let i = 0; i < L; i++) { const x = 122 + dx + Math.cos(m) * i, y = 131 + Math.sin(m) * i + i * i * 0.012, w = Math.sin(i / L * Math.PI) * 2.4; for (let j = -Math.round(w); j <= w; j++) R.pset(Math.round(x + j), Math.round(y), j < 0 ? C.verdeL : j ? C.verdeS : C.verde); } } },
];

const a_VEN = [[8, 104], [112, 208], [216, 312]], a_VY = [28, 172];   // las tres ventanas: x0–x1 y las filas

// lo fijo de cada ventana, ya en su sitio (los cielos y el agua quedan vacíos: van aparte)
const a_TRES = [
  // 1 · la calle de hoy y, debajo, en corte: el asfalto, las capas de tierra, los tubos, el muro del templo enterrado y el lodo del canal antiguo
  (R) => { const { rect, pset, linea, poligono } = R, X0 = 8, X1 = 104;
    const casa = (x0, x1, y, c, cs, n) => { for (let yy = y; yy < 72; yy++) for (let x = x0; x <= x1; x++) pset(x, yy, z_mez(x > x1 - 4 ? cs : c, a_P.hollin, (a_ru(x * 5, yy * 6) - 0.4) * 0.3)); rect(x0 - 1, y - 2, x1 + 1, y - 1, z_mez(c, C.calL, 0.5)); rect(x0, y, x1, y, cs); for (let yy = y + 4; yy < 60; yy += 10) for (let i = 0; i < n; i++) { const x = x0 + 4 + i * 9; if (x + 4 > x1) continue; rect(x - 1, yy - 1, x + 4, yy + 6, C.cal); rect(x, yy, x + 3, yy + 5, hex('#2c3c54')); rect(x, yy, x + 1, yy + 2, hex('#6a92b0')); rect(x - 1, yy + 7, x + 4, yy + 7, cs); rect(x - 1, yy + 5, x + 4, yy + 5, a_P.hierroS); } };
    rect(76, 38, 87, 72, hex('#4a86b4')); rect(76, 38, 78, 72, hex('#8cc4e4')); rect(86, 38, 87, 72, hex('#2c5a84')); rect(78, 35, 85, 38, hex('#2c5a84')); for (let y = 41; y < 72; y += 3) rect(76, y, 87, y, hex('#2c5a84')); rect(81, 30, 82, 35, hex('#6a7c90'));   // la torre de cristal
    casa(8, 30, 44, hex('#c86a4a'), hex('#8e4230'), 2); casa(32, 54, 50, hex('#e0b464'), hex('#a87c3a'), 2); casa(88, 104, 46, hex('#b8a0c8'), hex('#7e6892'), 1); casa(56, 78, 54, hex('#d8d0c0'), hex('#9a9080'), 2);
    for (const [x, w, c] of [[11, 17, hex('#d85a5a')], [35, 17, C.jade], [60, 15, hex('#4a8ac8')]]) for (let i = 0; i <= w; i++) for (let j = 0; j < 4; j++) pset(x + i, 60 + j, j === 3 && i % 4 === 3 ? 0 : (i >> 1) % 2 ? c : C.calL);
    for (const [x0, x1] of [[13, 26], [37, 50], [62, 73]]) { rect(x0, 64, x1, 72, hex('#2a2430')); rect(x0 + 1, 65, x1 - 1, 68, hex('#ffd890')); for (let x = x0 + 2; x < x1; x += 3) rect(x, 67, x + 1, 69, [hex('#d85a5a'), C.jade, C.oro][x % 3]); }
    rect(X0, 73, X1, 75, C.banqueta); rect(X0, 73, X1, 73, hex('#dcd6ca')); for (let x = 12; x < X1; x += 9) rect(x, 73, x, 75, hex('#8a847a')); rect(X0, 76, X1, 84, C.asfalto); for (let y = 76; y < 85; y++) for (let x = X0; x <= X1; x++) if (h(x, y, 700) < 0.2) pset(x, y, h(x, y, 701) < 0.5 ? C.asfaltoL : hex('#363840')); for (let x = 12; x < X1; x += 14) rect(x, 80, x + 6, 80, C.oroL);
    // las capas, con su borde irregular, piedras, tiestos y raíces
    const cap = [[85, C.capa0], [98, C.capa1], [113, C.capa2], [128, C.capa3], [139, C.lodo]]; for (let y = 85; y <= 172; y++) for (let x = X0; x <= X1; x++) { let c = cap[0][1], k = 0; for (let q = 1; q < cap.length; q++) if (y > cap[q][0] + Math.sin(x * 0.11 + q * 2) * 2.4 + (a_ru(x * 4, q * 50) - 0.5) * 6) { c = cap[q][1]; k = q; } const v = (a_ru(x * 4, y * 8 + k * 40) - 0.5) * 0.9 + (h(x, y, 702) - 0.5) * 0.2; pset(x, y, v > 0 ? z_mez(c, hex('#d8c8a0'), Math.min(0.34, v * 0.7)) : z_mez(c, C.noche0, Math.min(0.5, -v * 0.9))); }
    rect(X0, 85, X1, 86, hex('#2a2a30')); for (let k = 0; k < 34; k++) { const x = X0 + 2 + h(k, 1, 703) * 92, y = 90 + h(k, 2, 703) * 44, r = 1 + h(k, 3, 703) * 1.8; R.disco(x, y, r, C.piedraS); pset(x - 1, y - 1, C.piedraL); }
    const tubo = (y, r, c, cl, cs) => { for (let x = X0; x <= X1; x++) for (let j = -r; j <= r; j++) pset(x, y + j, j < -r * 0.3 ? cl : j > r * 0.5 ? cs : c); for (const x of [32, 78]) rect(x, y - r - 1, x + 3, y + r + 1, cs); }; tubo(93, 3, C.metal, C.metalL, C.metalD); rect(X0, 101, X1, 102, hex('#c86a3a')); rect(X0, 101, X1, 101, hex('#f0a070'));
    // el rincón del templo enterrado: sillares y una cabeza de serpiente de piedra, y los pilotes del canal antiguo
    a_sillares(R, 8, 112, 34, 141, [C.piedraSS, C.piedraSS, C.piedraS, C.piedra, C.piedraL], 7, 7); rect(8, 111, 36, 112, C.piedraL); a_sillares(R, 8, 128, 42, 141, [C.piedraSS, C.piedraSS, C.piedraS, C.piedra, C.piedraL], 8, 7); rect(8, 127, 43, 128, C.piedraL); poligono([[42, 129], [54, 130], [59, 135], [54, 139], [42, 140]], C.piedra); linea(42, 129, 54, 130, C.piedraL); rect(46, 131, 49, 134, C.piedraSS); pset(47, 132, C.cal); rect(50, 136, 58, 136, C.piedraSS); pset(53, 137, C.cal); pset(56, 137, C.cal);
    for (const x of [66, 74, 83, 92, 100]) { rect(x, 126 + (x % 5), x + 2, 160, C.maderaS); rect(x, 126 + (x % 5), x, 160, C.madera); pset(x + 1, 125 + (x % 5), C.maderaL); }
    for (let y = 142; y <= 172; y++) for (let x = X0; x <= X1; x++) { if (y < 144 + Math.sin(x * 0.2) * 1.6) continue; const v = a_ru(x * 3, y * 9 + 20); pset(x, y, a_rampa([C.lodoS, C.lodoS, C.lodo, C.lodoL], v, x, y)); } for (let k = 0; k < 12; k++) { const x = 10 + h(k, 1, 704) * 90, y = 150 + h(k, 2, 704) * 20; linea(x, y, x + 3 + k % 4, y - 1, C.lodoL); if (k % 4 === 0) { R.anillo(x, y, 2, hex('#a8764a')); } } },
  // 2 · la laguna: la pared de arenisca con sus franjas, el símbolo, los álamos, los juncos y la orilla
  (R) => { const { rect, pset, linea } = R, X0 = 112, X1 = 208;
    for (let y = 32; y < 98; y++) for (let x = X0; x <= X1; x++) { const b = 38 + Math.sin(x * 0.09) * 5 + Math.sin(x * 0.31) * 1.6 + (x > 186 ? (x - 186) * 0.3 : 0); if (y < b) continue; const f = y + Math.sin(x * 0.06 + 1) * 6 + (a_ru(x * 2, y * 2) - 0.5) * 9, cr = ((f % 17) + 17) % 17 < 2.6, agua = a_ru(x * 7, y) > 0.62 && x % 13 < 5, v = 0.6 + (a_ru(x * 5, y * 3) - 0.5) * 0.8 - (y - b < 2 ? -0.3 : 0) - Math.max(0, (y - 78) / 60) - (Math.sin(x * 0.23 + Math.sin(y * 0.1)) > 0.8 ? 0.26 : 0); let c = cr ? a_rampa([C.cremaS, C.cremaS, C.crema], v, x, y) : a_rampa([C.rocaSS, C.rocaS, C.roca, C.rocaL], v, x, y); if (agua) c = z_mez(c, C.rocaSS, 0.4); pset(x, y, c); }
    for (let k = 0; k < 9; k++) { const x = X0 + 4 + h(k, 1, 705) * 90, y = 38 + h(k, 2, 705) * 4; R.disco(x, y - 1, 2 + k % 2, C.salviaS); R.disco(x - 1, y - 2, 1.4, C.salvia); }
    simbolo(R, 176, 66, 1.5, 0);
    for (let y = 142; y <= 172; y++) for (let x = X0; x <= X1; x++) { if (y < 146 + Math.sin(x * 0.12) * 3) continue; pset(x, y, a_rampa([C.arenaS, C.arena, C.arenaL, hex('#fce8c0')], 0.5 + (a_ru(x * 4, y * 6) - 0.5) * 0.8 + (h(x, y, 706) - 0.5) * 0.2 - (y < 149 + Math.sin(x * 0.12) * 3 ? 0.3 : 0), x, y)); } for (const [x, y, r] of [[118, 150, 4], [126, 154, 2.5], [202, 152, 4.5], [194, 157, 2.4]]) { a_sombraDe(R, x + 1, y + r, r + 1, 1); R.disco(x, y, r + 1, C.rocaSS); R.disco(x, y, r, C.roca); R.disco(x - r * 0.3, y - r * 0.3, r * 0.5, C.rocaL); } },
  // 3 · la noche tibia detrás de la mano: una mesa de café con su taza y su vela, muy desenfocadas
  (R) => { const { pset } = R; for (let y = 22; y <= 172; y++) for (let x = 216; x <= 312; x++) pset(x, y, a_rampa([hex('#141228'), hex('#221a3c'), hex('#38264e'), hex('#563458'), hex('#7a4658')], 0.12 + (y - 22) / 210 + (a_ru(x, y * 2) - 0.5) * 0.4 + (y > 142 ? 0.12 : 0), x, y, 0.9)); for (let x = 216; x <= 312; x++) { pset(x, 142, hex('#a8685a')); pset(x, 143, hex('#5a3040')); }
    R.disco(238, 146, 12, hex('#4a2c44')); R.disco(238, 144, 11, hex('#c8a898')); R.disco(238, 144, 8, hex('#5a3234')); R.disco(236, 143, 3, hex('#8a5648')); for (let a = -1.2; a < 1.3; a += 0.1) for (const r of [6, 7]) pset(249 + Math.cos(a) * r, 146 + Math.sin(a) * r, hex('#c8a898')); },
];

// la mano canónica (T.mano) ampliada: se pinta una vez y se copia × 5
let a_MANOG = null;

// a_manoGrande: pinta en (x, y) la mano canónica ampliada s veces, con su luz de arriba; luz 0–1: encendida o en penumbra
function a_manoGrande(R, x, y, s, luz) {
  if (!a_MANOG) { const b = R.nuevo(), prev = R.usar(b); R.recorte(null); mano(R, 20, 20, 1, '#2f86b8', { sinManga: true }); R.usar(prev); a_rec(R, 216, a_VY[0], 312, a_VY[1]); a_MANOG = b; }
  const S = hex('#f6c290'), SS = hex('#d48a5a'), BL = hex('#ffe0b4'), AZ = hex('#2f86b8'); for (let j = 0; j < 8 * s; j++) for (let i = 0; i < 14 * s; i++) { const c = a_MANOG[(16 + Math.floor(j / s)) * 320 + 17 + Math.floor(i / s)]; if (!c) continue; let q = c; if (c === S) q = j < 2.2 * s ? z_mez(S, BL, 0.6) : z_mez(S, SS, a_lim((j / s - 3) / 4 + (z_bay(x + i, y + j) - 0.5) * 0.4) * 0.7); else if (c === SS) q = z_mez(SS, hex('#9a5438'), j > 5.4 * s ? 0.4 : 0.1); else if (c === AZ) q = z_mez(AZ, j < 4 * s ? hex('#8ac8ec') : C.noche1, j < 4 * s ? 0.3 : 0.4); R.pset(x + i, y + j, luz < 1 ? z_mez(q, hex('#141228'), (1 - luz) * 0.2) : q); }
}

// EL FINAL: las tres ventanas; o.luz [a, b, c]
function a_tres(R, t, o) {
  const { rect, pset, linea } = R, B = R.buf, L = (o.luz ?? [1, 1, 1]).map((v) => a_lim(v ?? 0)), [Y0, Y1] = a_VY;
  a_pega(R, a_bufer(R, 'tres-marco', () => a_tresMarco(R)));
  // 1 · el cielo, la gente, un taxi, el farol; y abajo, la barra en el lodo
  { R.recorte([8, Y0, 104, Y1]); for (let y = Y0; y < 72; y++) for (let x = 8; x <= 104; x++) { const n = a_ru(x * 2 + Math.round(t * 5), y * 4), m = a_ru(x * 3 + Math.round(t * 9), y * 5 + 80); pset(x, y, a_rampa([C.cielo0, hex('#5ea8dc'), C.cielo1, hex('#b4dff0'), C.cielo2, hex('#ffffff')], 0.24 + (y - Y0) / 110 + (n > 0.54 ? (n - 0.54) * 3 : 0) + (m > 0.62 ? 0.12 : 0), x, y)); }
    a_pega(R, a_bufer(R, 'tres-0', () => { R.recorte([8, Y0, 104, Y1]); a_TRES[0](R); R.recorte([8, Y0, 104, Y1]); }));
    const pas = (x, y, c, p, dir) => { const q = Math.floor(t * 6 + x * 0.2) % 2; pset(x - 1 + q, y, a_P.hollin); pset(x + 1 - q, y, a_P.hollin); rect(x - 1, y - 2, x + 1, y - 1, p); rect(x - 1, y - 6, x + 1, y - 3, c); pset(x + dir * 2, y - 4 + q, C.maderaL); rect(x - 1, y - 9, x + 1, y - 7, hex('#c08a5a')); rect(x - 1, y - 10, x + 1, y - 9, a_P.hollin); };
    for (const [k, v, c, p] of [[0, 6, hex('#d8506a'), hex('#2c3a5a')], [1, -5, C.jade, hex('#4a3a2c')], [2, 7.4, C.oroL, hex('#3a3a48')], [3, -7, hex('#e8e4dc'), hex('#5a2a3a')], [4, 4.4, hex('#5a9ad8'), hex('#2a2a34')]]) { const x = Math.round(8 + (((t * v + k * 27) % 112) + 112) % 112 - 8); pas(x, 74, c, p, Math.sign(v)); }
    { const x = Math.round(8 + ((t * 17) % 150) - 26), c = hex('#e85a8a'); rect(x, 78, x + 20, 82, c); rect(x, 81, x + 20, 82, hex('#a03060')); rect(x + 4, 74, x + 15, 78, hex('#f4ecf0')); rect(x + 5, 75, x + 9, 77, hex('#3a4a64')); rect(x + 11, 75, x + 14, 77, hex('#3a4a64')); rect(x + 8, 72, x + 11, 73, C.oroL); for (const w of [4, 16]) { R.disco(x + w + 0.5, 83, 2, a_P.hollin); pset(x + w, 83, C.metalL); } pset(x + 20, 79, C.oroLL); pset(x, 79, hex('#ff5a5a')); }
    // el agua que se filtra y LA BARRA que brilla en el lodo
    for (let k = 0; k < 5; k++) { const u = (t * 0.5 + k * 0.23) % 1; pset(48 + k * 11, Math.round(104 + u * 40), hex('#8ab0b8')); }
    const la = 0.5 + 0.5 * Math.sin(t * 2.2); a_luz(R, 60, 156, 46, 26, C.oro, L[0] * (0.7 + la * 0.25)); barraOro(R, 60, 157, 42, t, { ang: -0.12, brillo: L[0], lodo: 0.07 }); for (let x = 34; x < 88; x++) { const y = Math.round(162 + Math.sin(x * 0.4) * 1.2 + Math.sin(x * 0.13) * 1.4); for (let j = 0; j < 4; j++) pset(x, y + j, j ? C.lodoS : C.lodo); } for (let k = 0; k < 9; k++) { const u = (t * 0.22 + h(k, 1, 707)) % 1; if (L[0] > 0.4) pset(Math.round(40 + h(k, 2, 707) * 42 + Math.sin(t + k) * 2), Math.round(154 - u * 26), u < 0.5 ? C.oroLL : C.oro); } if (L[0] > 0.5) { a_brilla(R, 47, 154, 0.4 + la * 0.7); a_brilla(R, 74, 152, 1 - la); }
    R.recorte(null); a_penumbra(R, 0, L[0]); }
  // 2 · la laguna: el cielo, el agua con su reflejo, los juncos, y el perro que nada
  { R.recorte([112, Y0, 208, Y1]); for (let y = Y0; y < 52; y++) for (let x = 112; x <= 208; x++) { const n = a_ru(x * 2 + Math.round(t * 4) + 150, y * 4 + 60); pset(x, y, a_rampa([C.cielo0, hex('#5ea8dc'), C.cielo1, C.cielo2, hex('#ffffff')], 0.2 + (y - Y0) / 80 + (n > 0.53 ? (n - 0.53) * 3.4 : 0), x, y)); } { const x = 116 + (t * 6) % 100, y = 29 + Math.sin(t * 0.8) * 2, f = Math.round(Math.sin(t * 3)); linea(x - 3, y - f, x, y, a_P.hollin); linea(x, y, x + 3, y - f, a_P.hollin); }
    a_pega(R, a_bufer(R, 'tres-1', () => { R.recorte([112, Y0, 208, Y1]); a_TRES[1](R); R.recorte([112, Y0, 208, Y1]); }));
    const or = (x) => 146 + Math.sin(x * 0.12) * 3, F = B.slice(); for (let y = 98; y < 152; y++) for (let x = 112; x <= 208; x++) { if (y >= or(x)) continue; const d = y - 98, ry = 97 - Math.round(d * 0.9), rx = Math.round(x + Math.sin(y * 0.9 + t * 2) * (1 + d * 0.05)), on = Math.sin(x * 0.2 / (0.5 + d * 0.02) + y * 1.6 + t * 1.6) + Math.sin(x * 0.07 - t + y * 0.7); let c = a_rampa([C.poza0, C.poza1, C.poza2, C.poza3], 0.34 + d / 150 + (on > 1.25 ? 0.4 : 0), x, y, 0.7); if (ry > 38 && on < 1.25 && d < 40) c = z_mez(c, F[ry * 320 + Math.max(112, Math.min(208, rx))], 0.4 - d * 0.008); if (y > or(x) - 3) c = z_mez(c, C.poza3, 0.5); pset(x, y, c); }
    for (let x = 112; x <= 208; x++) if (h(x >> 1, Math.floor(t * 3), 708) < 0.5) pset(x, Math.round(or(x)), hex('#f4fff4'));
    { const u = (t * 0.075) % 1, dir = u < 0.5 ? 1 : -1, x = Math.round(dir > 0 ? 128 + u * 2 * 62 : 190 - (u - 0.5) * 2 * 62), y = 119 + Math.round(Math.sin(t * 3.4) * 0.7); for (let k = 0; k < 3; k++) { const q = (t * 0.9 + k / 3) % 1, rx = 8 + q * 13; for (let a = 0; a < 44; a++) { const an = a / 44 * Math.PI * 2; if (Math.cos(an) * dir > 0.7) continue; a_mz(R, Math.round(x - dir * 5 + Math.cos(an) * rx), Math.round(y + 5 + Math.sin(an) * rx * 0.26), C.poza3, (1 - q) * 0.75); } }
      const P = (a, b, c) => pset(x + a * dir, y + b, c), M = hex('#b8743a'), ML = hex('#e0a468'), MS = hex('#7a4522'); for (let i = -11; i <= 4; i++) for (let j = 0; j <= 4; j++) if (Math.hypot((i + 3.5) / 8, (j - 3) / 3.4) < 1) P(i, j, j < 1 ? ML : j < 3 ? M : MS); for (let j = -7; j <= 3; j++) for (let i = 2; i <= 9; i++) if (Math.hypot((i - 5.5) / 3.8, (j + 2.4) / 4.2) < 1) P(i, j, j < -4 ? ML : i < 4 ? MS : M); for (const [i, j] of [[9, -2], [10, -2], [11, -1], [9, -1], [10, -1], [9, 0], [10, 0]]) P(i, j, ML); P(12, -2, a_P.hollin); P(11, -2, a_P.hollin); P(7, -4, a_P.hollin); for (let j = -5; j < 0; j++) { P(3, j, MS); P(2, j + 1, MS); } P(10, 1, hex('#e87a8a')); for (let i = 3; i < 9; i++) P(i, 2, hex('#d8384a')); const c = Math.round(Math.sin(t * 9) * 2); P(-11, 0, M); P(-12, -1 - (c > 0 ? 1 : 0), M); P(-13, -2 - (c > 0 ? 1 : 0), ML); for (let i = -12; i <= 9; i++) if ((i + Math.floor(t * 6)) % 3) P(i, 5, C.poza3); }
    const jun = (x0, n, y, k) => { for (let i = 0; i < n; i++) { const x = x0 + i * 2.4, a = 16 + h(i, k, 709) * 14, m = Math.sin(t * 1.4 + i * 0.6) * 2; linea(x, y, x + m, y - a, i % 3 ? C.verdeS : C.verde); if (i % 4 === 1) { rect(x + m - 0.5, y - a - 4, x + m + 0.5, y - a + 1, C.maderaS); } } }; jun(113, 9, 149, 1); jun(188, 9, 151, 2);
    a_luz(R, 176, 66, 30, 26, C.crema, L[1] * (0.42 + 0.14 * Math.sin(t * 2))); if (L[1] > 0.5) for (let k = 0; k < 8; k++) { const x = 124 + h(k, 1, 710) * 76, y = 103 + h(k, 2, 710) * 36; a_brilla(R, Math.round(x), Math.round(y), a_lim(Math.sin(t * 2 + k * 1.9) * 1.6 - 0.9), hex('#ffffff')); }
    R.recorte(null); a_penumbra(R, 1, L[1]); }
  // 3 · la mano con el anillo, sobre las luces desenfocadas de la calle
  { R.recorte([216, Y0, 312, Y1]); a_pega(R, a_bufer(R, 'tres-2', () => { R.recorte([216, Y0, 312, Y1]); a_TRES[2](R); R.recorte([216, Y0, 312, Y1]); })); for (let k = 0; k < 12; k++) { const x = 216 + (((h(k, 1, 711) * 110 + t * (k % 2 ? 2.4 : -1.8)) % 110) + 110) % 110 - 6, y = 54 + h(k, 2, 711) * 76, r = 3.5 + h(k, 3, 711) * 5, c = [C.fuego, C.oroL, hex('#e8708a'), hex('#7ab4e8')][k % 4], f = 0.16 + 0.1 * Math.sin(t * 1.3 + k * 2); for (let j = -Math.ceil(r); j <= r; j++) for (let i = -Math.ceil(r); i <= r; i++) { const d = Math.hypot(i, j) / r; if (d < 1) a_mz(R, x + i, y + j, c, d > 0.8 ? f * 1.7 : f); } } a_velaF(R, 290, 134, t, 6, 36); rect(287, 135, 293, 150, hex('#c8a898')); rect(292, 135, 293, 150, hex('#8a6a6a')); a_humo(R, t, 238, 138, 34, { n: 5, c: hex('#c8b8c8'), f: 0.24, vx: 3, r: 2 });
    const s = 5, mx = 228, my = 84 + Math.round(Math.sin(t * 1.2) * 1.4); for (let x = 216; x < mx + 2; x++) for (let j = 2 * s; j < 7 * s; j++) { const v = (j - 2 * s) / (5 * s), pl = Math.sin(x * 0.5 + j * 0.16) > 0.75; pset(x, my + j, j < 3 * s || j >= 6 * s ? C.k : z_mez(hex('#2f86b8'), v < 0.4 ? hex('#8ac8ec') : C.noche1, (v < 0.4 ? 0.34 - v * 0.7 : (v - 0.4) * 0.7) + (pl ? 0.14 : 0))); }
    a_luz(R, 274, my + 20, 40, 34, C.oroL, L[2] * (0.5 + 0.16 * Math.sin(t * 2.6))); a_manoGrande(R, mx, my, s, L[2]);
    // el anillo, que abraza los dedos: la banda curva, su canto y el sello con un sol
    const ax = mx + 38, ay = my + 6; for (let j = -1; j <= 31; j++) { const q = (j - 15) / 16, c = Math.round(Math.sqrt(Math.max(0, 1 - q * q)) * 4), w = 6; for (let i = 0; i < w; i++) pset(ax + i + c - 2, ay + j, i === 0 || i === w - 1 ? a_P.oro1 : a_au(0.74 - q * 0.36 + (i === 2 ? 0.16 : i > 3 ? -0.14 : 0), ax + i, ay + j, 0.4)); } a_disco(R, ax + 6, ay + 13, 8.4, 1, 1, t * 0.1);
    { const u = (t * 0.6) % 1, v = Math.sin(u * Math.PI) * (0.4 + L[2] * 0.6); if (L[2] > 0.3) { for (let i = 1; i < 16 * v; i++) { const f = 0.9 * (1 - i / (16 * v)); for (const [a, b] of [[i, 0], [-i, 0], [0, i], [0, -i]]) a_mz(R, ax + 8 + a, ay + 9 + b, C.oroLL, f); if (i < 7 * v) for (const [a, b] of [[i, i], [-i, i], [i, -i], [-i, -i]]) a_mz(R, ax + 8 + a, ay + 9 + b, C.oroLL, f * 0.7); } } a_brilla(R, ax + 8, ay + 9, 0.3 + v * 0.6); }
    R.recorte(null); a_penumbra(R, 2, L[2]); }
  // el filo de los marcos se enciende con su ventana
  a_VEN.forEach(([x0, x1], k) => { const l = L[k], f = 0.55 + 0.12 * Math.sin(t * 2 + k); if (l > 0) for (let q = 0; q < 2; q++) { for (let x = x0 - 1 - q; x <= x1 + 1 + q; x++) for (const y of [Y0 - 1 - q, Y1 + 1 + q]) a_mz(R, x, y, C.oroLL, l * f * (q ? 0.5 : 1)); for (let y = Y0 - q; y <= Y1 + q; y++) for (const x of [x0 - 1 - q, x1 + 1 + q]) a_mz(R, x, y, C.oroLL, l * f * (q ? 0.5 : 1)); } const v = (t * 40 + k * 90) % 420; if (l > 0.4 && v < 250) { const [x, y] = v < 96 ? [x0 + v, Y0 - 2] : [x1 + 2, Y0 + v - 96]; a_brilla(R, Math.round(x), Math.round(y), 0.6); } });
  return { suelo: 178, libre: [150, 170], ventanas: a_VEN.map(([a, b]) => [a, Y0, b, Y1]), barra: [60, 157], anillo: [274, 98], perro: null, atom: 160 };
}

// a_penumbra: apaga la ventana k (l = 1, encendida; 0, en penumbra azulada) y le sombrea el borde de dentro
const a_penumbra = (R, k, l) => { const B = R.buf, [x0, x1] = a_VEN[k], N0 = hex('#0e1428'); for (let y = a_VY[0]; y <= a_VY[1]; y++) for (let x = x0; x <= x1; x++) { const i = y * 320 + x, b = Math.min(x - x0, y - a_VY[0]), f = (1 - l) * 0.66 + (b < 3 ? (3 - b) * 0.14 : 0); if (f > 0) B[i] = z_mez(B[i], N0, Math.min(0.85, f)); } };

// a_tresMarco: el muro de piedra oscura con grecas y los tres marcos de oro repujado
function a_tresMarco(R) {
  const { rect, pset } = R; a_sillares(R, 0, 0, 319, 179, ['#0c0e1a', '#121626', '#1a2036', '#252c48', '#333c5c'].map(hex), 9, 12);
  for (const [x0, x1] of a_VEN) { rect(x0 - 6, a_VY[0] - 6, x1 + 6, a_VY[1] + 6, a_P.oro0); for (let y = a_VY[0] - 5; y <= a_VY[1] + 5; y++) for (let x = x0 - 5; x <= x1 + 5; x++) { if (x >= x0 && x <= x1 && y >= a_VY[0] && y <= a_VY[1]) { pset(x, y, 0); continue; } const dx = x < x0 ? x0 - x : x > x1 ? x - x1 : 0, dy = y < a_VY[0] ? a_VY[0] - y : y > a_VY[1] ? y - a_VY[1] : 0, d = Math.max(dx, dy), l = (x < x0 || y < a_VY[0] ? 0.62 : 0.44) + (y < a_VY[0] ? 0.1 : 0), s = dy >= dx ? x : y, g = Math.floor(s / 2) % 5; pset(x, y, d === 1 || d === 5 ? a_au(l + 0.2, x, y, 0.4) : d === 2 || d === 4 ? a_au(l - 0.26, x, y, 0.3) : a_au(l + (g === 0 || g === 2 ? 0.2 : -0.1), x, y, 0.3)); }
    for (const [x, y] of [[x0 - 3, a_VY[0] - 3], [x1 + 3, a_VY[0] - 3], [x0 - 3, a_VY[1] + 3], [x1 + 3, a_VY[1] + 3]]) a_disco(R, x, y, 4, 0, 1); a_cuenta(R, (x0 + x1) / 2, a_VY[0] - 3, 3, 'jade', 0); }
}

// las vistas de orfebres y lo que cada una pinta por delante de los personajes
const a_VORF = { patio: (R, t, o) => a_patio(R, t, o), crisol: (R, t, o) => a_crisol(R, t, o), barras: (R, t, o) => a_barras(R, t, o) };

const a_VORFD = { patio: (R, t, o) => a_patioDelante(R, t, o), crisol: (R, t, o) => a_crisolDelante(R, t, o), barras: (R, t, o) => a_barrasDelante(R, t, o) };

const a_PT = { cal: ['#9a8a74', '#c4b49a', '#dccfb4', '#ece2cc', '#f8f2e2'].map(hex), rojo: ['#6a1e1c', '#94302a', '#c2412e', '#dc6450'].map(hex), losa: ['#8a7860', '#a8957a', '#c4b294', '#d8c8aa', '#e8dcc2'].map(hex), barro: [a_P.barroSS, a_P.barroS, a_P.barro, a_P.barroL], petate: ['#8a6a34', '#b08c48', '#d0ac62', '#e6cc88'].map(hex), piel: ['#5e3820', '#8a5630', '#ac7446'].map(hex) };

// los colores del cielo y de las nubes, de día y al atardecer
const a_CD = { dia: ['#3a86c8', '#4c98d6', '#66aee2', '#84c6ec', '#a4d8f2', '#c8e8f6'].map(hex), tarde: ['#5a3a78', '#8a4a80', '#b8567a', '#dc6e60', '#f09058', '#f8b868', '#fcd890'].map(hex) }, a_NUB = { dia: ['#9ab4cc', '#c4d6e4', '#e8f0f4', '#ffffff'].map(hex), tarde: ['#7a4a78', '#b05a78', '#e88a6a', '#fcd0a0'].map(hex) };

// a_cumulo: una nube de base plana, con sus bultos, la luz arriba a la izquierda y la panza en sombra; (x, y): el centro de la base
const a_cumulo = (R, x, y, w, H, P, k = 0, y1 = 179) => { for (let i = -w; i <= w; i++) { const u = i / w, al = H * Math.sqrt(1 - u * u) * (0.62 + 0.24 * Math.abs(Math.sin(i * 7 / w + k)) + 0.18 * Math.abs(Math.sin(i * 13 / w + k * 2))); for (let j = 0; j < al; j++) { const Y = Math.round(y - j), X = Math.round(x + i); if (Y > y1 || Y < 0 || X < 0 || X > 319) continue; const v = 0.2 + j / al * 0.8 - u * 0.16 + (Math.abs(Math.sin(i * 7 / w + k)) - 0.6) * 0.24; if (j < 2 && z_bay(X, Y) < 0.4) continue; R.pset(X, Y, a_rampa(P, v, X, Y, 0.9)); } } };

// a_cieloP: el cielo del patio hasta la fila y1, con cirros y cúmulos a tres velocidades y zopilotes que planean; m: 'dia' o 'tarde'
function a_cieloP(R, t, y1, m) {
  const P = a_CD[m], N = a_NUB[m]; for (let y = 0; y <= y1; y++) for (let x = 0; x < 320; x++) { const n = a_ru(x + Math.round(t * 2) + 60, y * 5 + 20), n2 = a_ru(x * 2 + Math.round(t * 5), y * 7 + 130); let c = a_rampa(P, y / y1 * 0.94, x, y, 0.9); if (n > 0.56) c = z_mez(c, N[2], a_lim((n - 0.56) * 5 + (z_bay(x, y) - 0.5) * 0.3) * 0.55); if (n2 > 0.63 && z_bay(x, y) < 0.6) c = z_mez(c, N[3], 0.4); R.pset(x, y, c); }
  for (const [x, y, w, H, v, k] of [[30, y1 - 4, 26, 9, 1.6, 1], [120, y1 - 7, 34, 12, 1.6, 2], [250, y1 - 3, 30, 10, 1.6, 3], [70, y1 - 16, 22, 9, 3.2, 4], [200, y1 - 18, 30, 12, 3.2, 5]]) a_cumulo(R, (x + t * v + 60) % 420 - 50, y, w, H, N, k, y1);
  for (let k = 0; k < 3; k++) { const a = t * 0.35 + k * 2.1, x = 150 + k * 28 + Math.cos(a) * 18, y = 13 + k * 3 + Math.sin(a) * 4, f = Math.sin(t * 1.4 + k) > 0.7 ? 1 : 0; for (let i = 1; i < 4; i++) { R.pset(x - i, y - (i > 1 ? 1 : 0) + f, hex('#3a3444')); R.pset(x + i, y - (i > 1 ? 1 : 0) + f, hex('#3a3444')); } R.pset(x, y, hex('#3a3444')); }
}

// a_volcanes: los dos volcanes con nieve sobre la fila hor (el de punta, con centro en cx; el otro, la mujer dormida, a su izquierda); el humo va aparte
function a_volcanes(R, hor, cx, s, m) {
  const V = m === 'tarde' ? ['#4a3460', '#64447a', '#845a8a', '#a87496'].map(hex) : ['#4e6492', '#6078a6', '#7a92ba', '#98aeca'].map(hex), N = m === 'tarde' ? ['#c88a9a', '#f4b8a0', '#ffe0c0'].map(hex) : ['#b4c8de', '#dce8f2', '#ffffff'].map(hex);
  const pinta = (x0, x1, alt, k) => { for (let x = Math.round(x0); x <= x1; x++) { const a = alt(x) + (a_ru(x * 5, k * 40) - 0.5) * 2.4; for (let j = 0; j < a; j++) { const Y = Math.round(hor - j), q = Math.sin(x * 0.7 + j * 0.25 + k) * 0.16, nv = j > a * 0.1 && hor - Y > 21 * s + Math.sin(x * 0.9) * 2.4 * s; R.pset(x, Y, nv ? a_rampa(N, 0.66 + q * 1.6 - (x - (x0 + x1) / 2) / (x1 - x0) * 0.8, x, Y) : a_rampa(V, 0.5 + q - (x - (x0 + x1) / 2) / (x1 - x0) * 0.7 - (1 - j / a) * -0.12, x, Y, 0.7)); } } };
  pinta(cx - 122 * s, cx - 30 * s, (x) => { const u = (x - (cx - 122 * s)) / (92 * s); return s * (6 + 20 * Math.sin(u * Math.PI) + 7 * Math.exp(-Math.pow((u - 0.2) * 9, 2)) + 9 * Math.exp(-Math.pow((u - 0.46) * 7, 2)) + 4 * Math.exp(-Math.pow((u - 0.76) * 8, 2))); }, 1);
  pinta(cx - 48 * s, cx + 52 * s, (x) => { const d = Math.abs(x - cx) / s; return s * Math.max(0, d < 3 ? 38 : 40.5 - d * 0.98 + d * d * 0.0042); }, 2);
}

// a_friso: la franja roja de lo alto del muro, con su hilera de discos blancos y sus filos
function a_friso(R, x0, x1, y, al = 10) { for (let j = 0; j < al; j++) for (let x = x0; x <= x1; x++) { const X = ((x + 400) % 14) - 7, d = Math.hypot(X, j - al / 2 + 0.5); R.pset(x, y + j, j === 0 ? a_PT.rojo[3] : j === al - 1 ? a_PT.rojo[0] : d < al * 0.3 ? (d < al * 0.12 ? a_PT.rojo[1] : a_rampa(a_PT.cal, 0.8 - X * 0.03, x, y + j)) : a_rampa(a_PT.rojo, 0.56 + (a_ru(x * 4, (y + j) * 6) - 0.5) * 0.6, x, y + j, 0.6)); } }

// a_puerta: vano oscuro con dintel de madera y su cortina de algodón con grecas, recogida a un lado (la cortina, aparte: la mueve el aire)
function a_puerta(R, x0, y0, x1, y1) { const { rect, pset } = R; rect(x0 - 3, y0 - 4, x1 + 3, y0 - 1, a_P.vigaSS); a_tablas(R, x0 - 2, y0 - 3, x1 + 2, y0 - 1, a_FR.mad, 61, 4); for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) pset(x, y, a_rampa([hex('#1c1420'), hex('#2e2028'), hex('#4a3230'), hex('#6a4a38')], 0.2 + (y - y0) / (y1 - y0) * 0.4 + (a_ru(x * 6, y * 4) - 0.5) * 0.5, x, y)); rect(x0 - 1, y0, x0 - 1, y1, a_PT.cal[0]); rect(x1 + 1, y0, x1 + 1, y1, a_PT.cal[4]); }

// a_cortina: la cortina de algodón de una puerta, que se mece; (x0, y0): la esquina de arriba
const a_cortina = (R, x0, y0, w, H, t, k = 0) => { for (let i = 0; i < w; i++) { const on = Math.sin(i * 0.7 + t * 1.2 + k) * 0.5 + 0.5; for (let j = 0; j < H; j++) { const X = Math.round(x0 + i + Math.sin(j * 0.12 - t * 1.5 + k) * j / H * 1.8), g = j > H - 7 && j < H - 3; R.pset(X, y0 + j, g ? ((i + j) % 4 < 2 ? a_PT.rojo[2] : C.anil) : a_rampa([C.algodonS, hex('#dccfb0'), C.algodon, C.calL], 0.4 + on * 0.5, X, y0 + j, 0.6)); } } };

// a_horno: horno redondo de barro con su base en yb y radio r: rollos de barro, tizne sobre la boca y la chimenea arriba (el fuego y el humo, en a_hornoVivo)
function a_horno(R, x, yb, r) {
  a_sombraDe(R, x + 4, yb + 1, r + 7, 3, 0.4); for (let y = Math.round(yb - r * 1.35); y <= yb; y++) { const q = (yb - y) / (r * 1.35), w = r * Math.pow(Math.max(0, 1 - Math.pow(q, 2.6)), 0.5); for (let i = -Math.round(w); i <= w; i++) { const X = Math.round(x + i), v = 0.58 - i / r * 0.34 + ((yb - y) % 4 === 0 ? -0.22 : (yb - y) % 4 === 3 ? 0.12 : 0) + (a_ru(X * 6, y * 6) - 0.5) * 0.4; let c = a_rampa(a_PT.barro, v, X, y, 0.6); const dz = Math.hypot(i, y - (yb - r * 0.66)) / (r * 0.62); if (dz < 1) c = z_mez(c, a_P.hollin, (1 - dz) * 0.8); if (Math.abs(i) >= w - 0.6) c = a_P.barroSS; R.pset(X, y, c); } }
  for (let y = Math.round(yb - r * 0.62); y <= yb - 1; y++) for (let i = -Math.round(r * 0.46); i <= r * 0.46; i++) if (Math.hypot(i / (r * 0.46), Math.min(0, y - (yb - r * 0.3)) / (r * 0.34)) < 1) R.pset(x + i, y, a_P.hollin); R.rect(x - 4, yb - Math.round(r * 1.35) - 2, x + 4, yb - Math.round(r * 1.35), a_P.barroS); R.rect(x - 4, yb - Math.round(r * 1.35) - 2, x + 4, yb - Math.round(r * 1.35) - 2, a_P.barroL); R.rect(x - 3, yb - Math.round(r * 1.35) - 2, x + 3, yb - Math.round(r * 1.35) - 1, a_P.hollin);
}

// a_repone: vuelve a pintar el horno desde el búfer fijo k, por delante de la gente que acaba de pasar por detrás
const a_repone = (R, k, x, yb, r) => { const F = a_BUF.get(k); for (let y = Math.round(yb - r * 1.35) - 2; y <= yb; y++) { const q = Math.min(1, (yb - y) / (r * 1.35)), w = Math.max(4, r * Math.sqrt(Math.max(0, 1 - Math.pow(q, 2.6)))); for (let X = Math.max(0, Math.round(x - w)); X <= Math.min(319, x + w); X++) { const c = F[y * 320 + X]; if (c) R.buf[y * 320 + X] = c; } } };

// a_hornoVivo: la lumbre de la boca, su resplandor y el humo; sopla 0–1 la aviva
function a_hornoVivo(R, x, yb, r, t, k, sopla) { const w = Math.round(r * 0.4); a_luz(R, x, yb - r * 0.3, r * (1.3 + sopla * 0.5), r * (1.1 + sopla * 0.4), C.fuego, 0.42 + sopla * 0.26); a_rec(R, x - w, yb - Math.round(r * 0.6), x + w, yb - 1); a_fuego(R, t + k * 3, x - w, x + w, yb - 3, r * (0.42 + sopla * 0.26), k); R.recorte(null); a_humo(R, t + k, x, yb - r * 1.35 - 3, 40, { n: 7, c: hex('#b4aab0'), c2: hex('#dcd6d6'), f: 0.3, vx: 14, r: 2 }); }

// a_soplador: un orfebre pequeño (15 px) en cuclillas que sopla por una caña hacia el fuego; sopla 0–1: el soplido (se le inflan los cachetes)
function a_soplador(R, x, y, t, dir, sopla, tela = '#e8dcc0') {
  const P = (a, b, c) => R.pset(x + a * dir, y + b, c), F = (a, b, y0, c) => { for (let i = a; i <= b; i++) P(i, y0, c); }, [S0, S1, S2] = a_PT.piel, K = a_P.hollin, b = sopla > 0.5 ? 1 : 0; a_sombraDe(R, x, y + 1, 7, 1, 0.4);
  F(-4, 3, 0, S0); F(-5, -1, -1, S1); F(1, 4, -1, S1); F(-5, 3, -2, hex(tela)); F(-4, 2, -3, hex(tela)); for (let j = 4; j <= 8; j++) { F(-4 + b, 1 + b, -j, S1); P(-4 + b, -j, S0); P(1 + b, -j, S2); } F(2 + b, 6 + b, -7, S2); F(3 + b, 6 + b, -6, S1);
  F(-3 + b, 2 + b, -9, S1); for (let j = 10; j <= 13; j++) F(-3 + b, 3 + b, -j, S2); P(4 + b, -11, S2); if (b) { P(4 + b, -10, S2); P(5 + b, -10, S1); } F(-4 + b, 3 + b, -14, K); F(-3 + b, 2 + b, -15, K); for (let j = 10; j <= 13; j++) { P(-4 + b, -j, K); if (j > 11) P(-3 + b, -j, K); } F(-3 + b, 3 + b, -13, a_PT.rojo[2]); P(2 + b, -11, K);
  R.linea(x + (5 + b) * dir, y - 10, x + 14 * dir, y - 5, hex('#e0c47a')); R.linea(x + (6 + b) * dir, y - 9, x + 14 * dir, y - 4, hex('#9a7a3a')); if (sopla > 0.4) { P(15, -4, C.fuegoL); P(16, -4 - (Math.floor(t * 9) % 2), C.fuego); P(15, -3, C.fuego); }
}

// a_petate: petate en el suelo, en perspectiva: de (x0, y0)–(x1, y0) arriba a (x2, y1)–(x3, y1) abajo, con su cenefa roja, los hilos sueltos y su sombra
function a_petate(R, x0, x1, y0, x2, x3, y1) { for (let y = y0; y <= y1 + 2; y++) { const u = (y - y0) / (y1 - y0), a = Math.round(x0 + (x2 - x0) * u), b = Math.round(x1 + (x3 - x1) * u); for (let x = a; x <= b; x++) { if (y > y1) { a_mz(R, x + 1, y, a_P.hollin, 0.4); continue; } const s = (x - a) / (b - a), X = Math.floor(s * (x1 - x0 + 14) / 3), Y = Math.floor((y - y0) / 2), bo = x - a < 3 || b - x < 3 || y - y0 < 2 || y1 - y < 2; R.pset(x, y, bo ? ((x + y) % 5 < 2 ? a_PT.rojo[1] : a_PT.rojo[2]) : a_rampa(a_PT.petate, 0.5 + ((X + Y) % 2 ? 0.22 : -0.14) + (h(X, Y, 720) - 0.5) * 0.3, x, y, 0.4)); } if (y <= y1 && y % 2) { R.pset(a - 1, y, a_PT.petate[3]); R.pset(b + 1, y, a_PT.petate[1]); } } }

// a_plumon: una pluma larga (L px) desde (x, y) con el ángulo a, con sus barbas y su raya; col: 0 verde, 1 roja, 2 azul, 3 amarilla, 4 blanca
const a_PLU = [['#1e6e4c', '#3ab07a', '#94e8b8'], ['#7e2420', '#d0463a', '#f49070'], ['#1c5478', '#2f86b8', '#8cd0ee'], ['#a4742a', '#ecb43c', '#ffe898'], ['#a49a8c', '#e8e2d4', '#ffffff']].map((c) => c.map(hex));

const a_plumon = (R, x, y, a, L, col, w = 2.6) => { const P = a_PLU[col], nx = -Math.sin(a), ny = Math.cos(a); for (let pas = 0; pas < 2; pas++) for (let i = 0; i <= L; i += 0.7) { const u = i / L, cu = u * u * 3, q = Math.min(1, u * 5) * Math.sqrt(Math.max(0, 1 - Math.pow(u, 5))) * w; for (let s = -q - (pas ? 0 : 1); s <= q + (pas ? 0 : 1); s += 0.6) { const X = Math.round(x + Math.cos(a) * i + nx * (s + cu)), Y = Math.round(y + Math.sin(a) * i + ny * (s + cu)); R.pset(X, Y, pas ? (Math.abs(s) < 0.5 ? P[2] : s < 0 ? P[1] : (Math.floor(i) % 3 === 0 ? P[0] : P[1])) : a_P.hollin); } } };

// a_cesta: canasta de tule de boca (x0–x1, y) y alto H; la boca queda en sombra para llenarla
function a_cesta(R, x0, x1, y, H) { const c = (x0 + x1) / 2, w = (x1 - x0) / 2; a_sombraDe(R, c + 3, y + H, w + 3, 3, 0.45); for (let j = 0; j <= H; j++) { const q = w * (1 - Math.pow(j / H, 3) * 0.24); for (let i = -Math.round(q); i <= q; i++) { const X = Math.round(c + i), Y = y + j, cy = Math.round(j + (1 - (i / q) ** 2) * 3), k = (Math.floor((i + 80) / 3) + Math.floor(cy / 2)) % 2; R.pset(X, Y, Math.abs(i) > q - 1 || j === H ? a_P.vigaSS : cy === 8 || cy === 9 ? a_PT.rojo[(i + 80) % 4 < 2 ? 1 : 2] : a_rampa(a_PT.petate, 0.56 - i / w * 0.3 + (k ? 0.16 : -0.2), X, Y, 0.4)); } } for (let i = -Math.round(w); i <= w; i++) for (let j = -4; j <= 4; j++) { const d = Math.hypot(i / w, j / 4); if (d < 1) R.pset(Math.round(c + i), y + j, d > 0.8 ? a_rampa(a_PT.petate, j < 0 ? 0.5 : 0.9, i + 80, y + j) : a_P.vigaSS); } }

// a_pajaro: EL PÁJARO DE ORO, con las alas abiertas (48 px de ala a ala) y su centro en (x, y): plumas cinceladas, granulado, ojo de jade y pechera de turquesas; fun 0–1: se ablanda, gotea y se pone al rojo; o.s: escala
function a_pajaro(R, x, y, t, fun = 0, o = {}) {
  const s = o.s ?? 1, f = (u, v, X, Y) => {
    let a = u / s, b = v / s; const A = Math.abs(a); b -= fun * (A * A * 0.018 + Math.sin(a * 0.9) * 0.8); const l = 0.6 - (a * 0.5 + b) / 60; let c = 0;
    const au = (q) => a_au(q, X, Y, 0.45);
    // la cola, en abanico
    if (b > 7 && b < 18 && A < 2 + (b - 7) * 0.72) { const q = Math.floor(Math.atan2(a, b + 2) * 14 + 50) % 2; c = b > 15.6 ? (Math.floor(a + 40) % 2 ? a_P.tur2 : au(l + 0.24)) : au(l + (q ? 0.18 : -0.2)); }
    // las alas: el brazo con su granulado y tres filas de plumas
    const te = -9 - 7.4 * Math.sin(a_lim((A - 3) / 21) * 2.5) + A * 0.1, lar = 15.5 - Math.max(0, A - 7) * 0.5, pl = Math.floor(A / 3), on = Math.abs((A % 3) - 1.5) / 1.5, ba = te + lar + (1 - on * on) * 3.2; if (A > 3 && A < 24.4 && b > te && b < ba) { const q = b - te; if (q < 1.1) c = au(l + 0.34); else if (q < 3.6) c = Math.hypot((A % 2.5) - 1.25, q - 2.4) < 0.85 ? a_P.oro8 : au(l - 0.22); else if (q < 4.6) c = au(l - 0.36); else if (q < 8.4) { const e = Math.abs(((A + 1.2) % 2.6) - 1.3); c = au(l + (e > 0.95 ? -0.3 : 0.12 + (q > 7.2 ? -0.24 : 0))); } else c = on > 0.86 ? a_P.oro1 : on < 0.16 ? au(l + 0.34) : au(l + (pl % 2 ? 0.06 : -0.06) - (q - 8) * 0.02 + (Math.floor(q + A) % 3 === 0 ? -0.12 : 0.06)); if (b > ba - 1.1) c = au(l + 0.3); }
    // el cuerpo, con la pechera, y la cabeza de perfil con su copete y su pico
    if (Math.hypot(a / 5.2, (b - 1) / 10) < 1) { const e = Math.hypot(a / 5.2, (b - 1) / 10); c = e > 0.86 ? a_P.oro2 : b > -4 && b < 1 && A < 3.4 ? [a_P.tur1, a_P.tur2, a_P.tur3][Math.floor(h(Math.floor(a / 1.6 + 9), Math.floor(b / 1.6 + 9), 721) * 3)] : au(l + ((Math.floor(b + 30) % 3 === 0 && (Math.floor(a + 30) + Math.floor((b + 30) / 3)) % 3) ? -0.24 : 0.14)); }
    if (Math.hypot(a / 4.4, (b + 11) / 4.4) < 1) c = Math.hypot(a - 1.2, b + 12) < 1.1 ? C.jade : Math.hypot(a - 1.2, b + 12) < 2 ? a_P.oro1 : au(l + 0.2); if (a > 3.4 && a < 9 && Math.abs(b + 10.6 - (a - 3.4) * 0.3) < 1.9 - (a - 3.4) * 0.3) c = au(l + (b < -10.4 ? 0.26 : -0.1)); if (a < 1.4 && a > -5 && b < -14 && b > -19.4 && Math.floor((a + b * 0.5 + 40) % 2) === 0) c = au(l + 0.22);
    if (!c) return 0; if (fun > 0) c = z_mez(c, a_oroLiquido(X, Y, t, 0), a_lim(fun * 1.7 - (12 - b) / 40)); return c; };
  a_pon(R, 50 * s, 40 * s, x, y, 0, f, { s: o.sombra ?? 0, k: fun > 0.3 ? C.brasa : a_P.oro0 });
}

// a_mini: gente pequeña del fondo (15 px), de paso: o.tela, o.carga (una canasta a la espalda, con su mecapal), o.falda
function a_mini(R, x, y, t, dir, o = {}) { const X = Math.round(x), P = (a, b, c) => R.pset(X + a * dir, y + b, c), F = (a, b, y0, c) => { for (let i = a; i <= b; i++) P(i, y0, c); }, [S0, S1, S2] = a_PT.piel, K = a_P.hollin, p = Math.floor(t * 6 + x * 0.3) % 2, c = hex(o.tela ?? '#f0e6d0'), cs = z_mez(c, K, 0.3); a_sombraDe(R, X + 1, y + 1, 5, 1, 0.4);
  if (o.falda) { for (let j = 0; j <= 6; j++) F(-3 + (j > 4 ? 1 : 0), 2 - (j > 4 ? 1 : 0), -j - 1, j === 1 ? a_PT.rojo[2] : j % 3 ? c : cs); P(-1 + p, 0, S0); P(1 - p, 0, S0); } else { for (const [a, l] of [[-2 + p, 0], [1 - p, 0]]) { P(a, 0, S0); P(a, -1, S1); P(a, -2, S1); P(a + 1, -1, S1); } F(-2, 2, -3, c); F(-2, 2, -4, c); }
  F(-2, 2, -5, o.falda ? c : S1); F(-2, 2, -6, o.falda ? cs : S1); F(-2, 2, -7, S1); F(-2, 2, -8, S2); P(3, -6 + p, S1); P(3, -7, S1); P(-3, -6 - p, S0); F(-1, 2, -9, S1); F(-2, 2, -10, S2); F(-2, 3, -11, S2); F(-2, 2, -12, S2); F(-2, 2, -13, K); F(-1, 1, -14, K); P(-2, -11, K); P(-3, -11, K); P(-3, -12, K); P(1, -11, K); if (o.falda) { P(-3, -10, K); P(-3, -9, K); }
  if (o.carga) { for (let j = 0; j < 8; j++) F(-7 + (j < 2 ? 1 : 0), -3, -5 - j, (j + (j >> 1)) % 2 ? a_PT.petate[1] : a_PT.petate[2]); F(-7, -3, -13, C.oroL); P(-6, -14, C.oro); P(-4, -14, C.jade); F(-3, 2, -12, a_PT.petate[1]); } }

// lo fijo del patio de día: los volcanes, el gran templo que asoma, el muro con su friso y sus puertas, el pórtico pintado, los hornos, las losas y los petates (el cielo queda vacío)
function a_patioFijo(R) {
  const { rect, pset, linea, poligono } = R;
  a_volcanes(R, 44, 226, 0.78, 'dia');
  { const cx = 82, A = [hex('#a89a88'), hex('#cabdaa'), hex('#766a5c')]; for (let k = 0; k < 3; k++) { const w = 30 - k * 6; rect(cx - w, 41 - (k + 1) * 5, cx + w, 41 - k * 5, A[0]); rect(cx - w, 41 - (k + 1) * 5, cx + w, 41 - (k + 1) * 5, A[1]); rect(cx + w - 3, 42 - (k + 1) * 5, cx + w, 41 - k * 5, A[2]); } for (const [d, c, cs] of [[-9, C.azulM, C.azulMS], [9, C.rojo, C.rojoS]]) { for (let y = 26; y < 41; y++) rect(cx + d - 4, y, cx + d + 4, y, y % 2 ? A[1] : A[2]); rect(cx + d - 6, 16, cx + d + 6, 26, a_PT.cal[2]); rect(cx + d + 4, 16, cx + d + 6, 26, a_PT.cal[0]); poligono([[cx + d - 7, 17], [cx + d - 5, 9], [cx + d + 5, 9], [cx + d + 8, 17]], c); rect(cx + d + 3, 10, cx + d + 6, 16, cs); rect(cx + d - 2, 19, cx + d + 2, 26, a_P.hollin); for (const i of [-5, -1, 3]) rect(cx + d + i, 7, cx + d + i + 1, 9, c); } }
  a_cal(R, 0, 42, 319, 100, a_PT.cal, 5, (x, y) => (y < 60 ? 0.1 : -0.02) - (x > 236 ? 0.16 : 0)); for (let x = 0; x < 320; x += 22) { rect(x + 3, 37, x + 13, 42, a_PT.cal[3]); rect(x + 3, 37, x + 13, 37, a_PT.cal[4]); rect(x + 12, 38, x + 13, 42, a_PT.cal[0]); rect(x + 6, 35, x + 10, 37, a_PT.cal[3]); rect(x + 6, 35, x + 10, 35, a_PT.cal[4]); } rect(0, 42, 319, 43, a_PT.cal[4]); a_friso(R, 0, 319, 45, 10); for (let x = 0; x < 320; x++) for (let y = 55; y < 59; y++) a_mz(R, x, y, hex('#7a5a5a'), 0.4 - (y - 55) * 0.1);
  for (let y = 91; y <= 100; y++) for (let x = 0; x < 320; x++) pset(x, y, y === 91 ? a_PT.rojo[3] : a_rampa(a_PT.rojo, 0.5 + (a_ru(x * 4, y * 6) - 0.5) * 0.8, x, y));
  a_puerta(R, 40, 66, 60, 100); a_puerta(R, 168, 66, 188, 100); for (const x of [14, 118, 142]) { rect(x, 62, x + 10, 72, a_PT.cal[0]); rect(x + 1, 63, x + 9, 71, hex('#3a2a30')); for (let i = 2; i < 10; i += 3) rect(x + i, 63, x + i, 71, a_P.viga); rect(x, 72, x + 11, 73, a_PT.cal[4]); }
  // el pórtico de pilares pintados, a la derecha
  rect(232, 58, 319, 100, hex('#3a2832')); for (let y = 66; y < 100; y++) for (let x = 232; x < 320; x++) pset(x, y, a_rampa([hex('#2a1c28'), hex('#4a3438'), hex('#6e5048'), hex('#94705a')], 0.3 + (y - 66) / 70 + (a_ru(x * 4, y * 4) - 0.5) * 0.5, x, y)); a_tablas(R, 230, 57, 319, 65, a_FR.mad, 62, 5); rect(230, 57, 319, 57, a_P.vigaL); rect(230, 66, 319, 67, a_P.hollin); for (const x of [234, 268, 302]) { rect(x - 1, 66, x + 11, 101, a_P.hollin); a_cal(R, x, 66, x + 10, 100, a_PT.cal, 6, (X) => (X > x + 7 ? -0.4 : 0.08)); rect(x, 66, x + 10, 70, a_PT.rojo[2]); rect(x, 71, x + 10, 72, C.azulM); rect(x, 90, x + 10, 100, a_PT.rojo[1]); rect(x, 90, x + 7, 90, a_PT.rojo[3]); for (const [a, b] of [[3, 76], [4, 75], [5, 75], [6, 76], [6, 77], [5, 78], [4, 78], [3, 80], [4, 81], [5, 82], [6, 81], [4, 84], [5, 84]]) pset(x + a, b, a_PT.rojo[2]); }
  a_losas(R, 101, a_PT.losa, 5, 160, -40, 34); for (let y = 101; y < 106; y++) for (let x = 0; x < 320; x++) a_mz(R, x, y, hex('#6a4a50'), 0.42 - (y - 101) * 0.08); for (let k = 0; k < 60; k++) { const x = h(k, 1, 722) * 320, y = 108 + h(k, 2, 722) * 70; pset(x, y, a_PT.losa[0]); pset(x + 1, y, a_PT.losa[4]); }
  a_horno(R, 25, 121, 18); a_horno(R, 300, 119, 16); a_horno(R, 90, 111, 11);
  // la leña y el carbón junto a los hornos, y una hilera de ollas
  for (let k = 0; k < 9; k++) { const x = 64 + (k % 5) * 4 + (k > 4 ? 2 : 0), y = 107 - (k > 4 ? 3 : 0); R.disco(x, y, 2.2, a_P.vigaS); R.disco(x, y, 1.2, a_P.vigaL); } for (const [x, r] of [[206, 5], [216, 4]]) { a_sombraDe(R, x + 1, 107, r + 2, 1, 0.4); a_cuentaBarro(R, x, 102, r); }
  a_petate(R, 22, 82, 133, 9, 80, 156); a_petate(R, 114, 190, 127, 104, 197, 155); a_petate(R, 228, 292, 131, 224, 308, 156);
}

// a_cuentaBarro: una olla redonda de barro con su cuello; (x, y): el centro de la panza
const a_cuentaBarro = (R, x, y, r) => { a_pon(R, r * 2, r * 2, x, y, 0, (u, v, X, Y) => (Math.hypot(u, v) > r ? 0 : a_rampa(a_PT.barro, 0.6 - (u + v) / r * 0.3, X, Y)), { s: 0, k: a_P.hollin }); R.rect(x - 2, y - r - 2, x + 2, y - r, a_P.barroS); R.rect(x - 2, y - r - 2, x + 2, y - r - 2, a_P.barroL); };

// los montones del patio: [x, y, clase, ángulo, azar] de abajo a arriba; el del oro (g = 1) y el de plumas y piedras (g = 0)
const a_MONTON = (n, w, H, k) => Array.from({ length: n }, (_, i) => { const u = i / (n - 1), a = (h(i, 1, k) - 0.5) * 2 * (1 - u * 0.86); return [a * w, -Math.pow(u, 0.86) * H + (Math.abs(a) * 5), h(i, 2, k), (h(i, 3, k) - 0.5) * 2, h(i, 4, k)]; });

// los dos montones del patio ya sorteados: el del oro y el de las plumas y las piedras
const a_MORO = a_MONTON(64, 34, 40, 724), a_MPLU = a_MONTON(34, 27, 22, 725);

// a_montonOro: el montón de piezas de oro con la base en yb; u 0–1: cuánto hay
function a_montonOro(R, cx, yb, u, L = a_MORO, s = 1) { const n = Math.round(L.length * u); const V = L.slice(0, n).sort((a, b) => a[1] - b[1]); for (const [x, y, c, g, z] of V) { const X = cx + x, Y = yb + y; if (c < 0.24) a_plancha(R, X, Y, 12 * s, 7 * s, g * 0.6); else if (c < 0.46) a_disco(R, X, Y, 5.4 * s, Math.floor(z * 2), 0.7 + z * 0.3, g); else if (c < 0.62) a_cascabel(R, X, Y, 3 * s); else if (c < 0.76) a_aro(R, X, Y, 5 * s, 1.8, 0.75, g); else if (c < 0.9) a_cuenta(R, X, Y, 2.8 * s, 'oro', 1); else a_tortuga(R, X, Y, 0.7 * s, g * 0.5); } }

// a_montonPlumas: el montón de plumas, cuentas y mosaico; u 0–1: cuánto hay; las plumas se mecen con t
function a_montonPlumas(R, cx, yb, u, t) { const n = Math.round(a_MPLU.length * u), V = a_MPLU.slice(0, n).sort((a, b) => a[1] - b[1]); for (const [x, y, c, g, z] of V) { const X = cx + x, Y = yb + y; if (c < 0.62) a_plumon(R, X - g * 4, Y + 2, -Math.PI / 2 + g * 0.9 + Math.sin(t * 1.3 + z * 9) * 0.05, 14 + z * 7, Math.floor(z * 4.99)); else if (c < 0.8) a_cuenta(R, X, Y + 1, 2.6, z < 0.5 ? 'jade' : 'tur', 1); else a_pon(R, 9, 7, X, Y + 1, g, (p, q, A, B) => (Math.abs(p) + Math.abs(q) * 1.2 > 5.4 ? 0 : a_rampa(a_CUENTAS[z < 0.6 ? 'tur' : 'coral'], 0.6 - (p + q) * 0.06, A, B)), { s: 1 }); } }

// a_hora: la hora del patio según la fracción del día f: { giro del sol −1 … 1, tinte, cuánto, noche 0–1 }
const a_hora = (d) => { const f = d - Math.floor(d), noche = a_suave(0.66, 0.78, f) * (1 - a_suave(0.9, 0.99, f)), tarde = a_suave(0.52, 0.66, f) * (1 - a_suave(0.7, 0.78, f)), alba = a_suave(0.88, 0.94, f) * (1 - a_suave(0.97, 1, f)); return { f, noche, tarde, alba, sol: f < 0.7 ? -1 + f / 0.7 * 2 : 1 - a_suave(0.72, 0.98, f) * 2 }; };

// EL PATIO, de día (o.dias 0–3: pasan los días, con su sol, su noche y su alba)
function a_patio(R, t, o) {
  const { rect, pset, linea } = R, B = R.buf, dias = a_lim(o.dias ?? 0, 0, 3), H = a_hora(dias), av = dias / 3;
  a_cieloP(R, t, 44, 'dia'); a_humo(R, t, 226, 13, 20, { n: 6, c: hex('#c8d0dc'), c2: hex('#ffffff'), f: 0.5, vx: 22, r: 2, v: 0.08 });
  a_pega(R, a_bufer(R, 'patio', () => a_patioFijo(R)));
  // las cortinas, la gente que pasa por el pórtico y las cargadoras junto al muro
  a_cortina(R, 40, 66, 9, 32, t, 1); a_cortina(R, 178, 66, 11, 32, t, 2);
  R.recorte([232, 68, 319, 100]); for (const [v, k, op] of [[5, 0, { tela: '#e8dcc0', carga: 1 }], [-4, 50, { tela: '#d8b8a0', falda: 1 }]]) { const x = 232 + (((t * v + k) % 110) + 110) % 110 - 10; a_mini(R, x, 100, t, Math.sign(v), op); } R.recorte(null); for (const x of [234, 268, 302]) for (let y = 66; y <= 100; y++) for (let i = 0; i <= 10; i++) { const c = a_BUF.get('patio')[y * 320 + x + i]; if (c) B[y * 320 + x + i] = c; }
  for (const [v, k, y, op] of [[7, 20, 107, { carga: 1 }], [-5.5, 190, 110, { tela: '#f4ecd8', falda: 1 }]]) { const x = (((t * v + k) % 360) + 360) % 360 - 20; a_mini(R, x, y, t, Math.sign(v), op); }
  for (const [x, yb, r] of [[25, 121, 18], [300, 119, 16], [90, 111, 11]]) a_repone(R, 'patio', x, yb, r);
  // los hornos encendidos y quienes soplan por turnos
  const so = (k) => a_suave(0.15, 0.5, Math.sin(t * 1.5 + k) * 0.5 + 0.5); a_hornoVivo(R, 25, 121, 18, t, 0, so(0)); a_hornoVivo(R, 300, 119, 16, t, 2, so(2)); a_hornoVivo(R, 90, 111, 11, t, 4, so(4)); a_soplador(R, 51, 123, t, -1, so(0)); a_soplador(R, 275, 121, t, 1, so(2), '#c8d8dc'); a_soplador(R, 113, 113, t, -1, so(4), '#e0b8a0');
  // la sombra del toldo, que gira con el sol, y el toldo de petate con su fleco
  const dx = -H.sol * 40, lar = 1 + Math.abs(H.sol) * 0.12; if (H.noche < 0.6) for (let y = 112; y < 152; y++) { const u = (y - 112) / 40, a = 106 - u * 8 + dx * (0.7 + u * 0.4), b = 214 + u * 8 + dx * (0.7 + u * 0.4); for (let x = Math.max(0, Math.round(a - lar * 3)); x <= Math.min(319, b + lar * 3); x++) { const bo = Math.min(x - a, b - x), v = a_lim((bo + 3) / 6) * (1 - H.noche); if (v > z_bay(x, y) * 0.9) a_mz(R, x, y, hex('#5a4468'), 0.3); } }
  for (const [x, y0, y1] of [[110, 52, 108], [210, 52, 108]]) { rect(x - 1, y0, x + 2, y1, a_P.vigaSS); rect(x, y0, x + 1, y1, a_P.viga); rect(x, y0, x, y1, a_P.vigaL); a_sombraDe(R, x + 1, y1 + 1, 4, 1); }
  for (let y = 48; y < 63; y++) { const u = (y - 48) / 15, a = Math.round(112 - u * 18), b = Math.round(208 + u * 18), com = Math.round(Math.sin(t * 0.8) * 0.6); for (let x = a; x <= b; x++) { const pl = Math.sin((x - a) / (b - a) * Math.PI * 4) * 1.2, X = Math.floor((x - 160) / (0.86 + u * 0.14) / 4 + 50), Y = Math.floor((y - 48) / 2.4); pset(x, Math.round(y + pl + com * u), y === 48 ? a_PT.petate[3] : a_rampa(a_PT.petate, 0.6 + ((X + Y) % 2 ? 0.2 : -0.12) + pl * 0.07 + (h(X, Y, 726) - 0.5) * 0.2, x, y, 0.4)); } }
  for (let x = 94; x <= 226; x++) { const q = Math.sin((x - 94) / 132 * Math.PI * 4) * 1.2 + Math.sin(t * 0.8) * 0.6, on = Math.sin(x * 0.24 + t * 2) * 1.1, y0 = Math.round(62 + q), L = 8 + (x % 11 < 6 ? 2 : 0) + Math.round(on); for (let y = y0; y < y0 + L; y++) pset(x, y, y === y0 ? a_PT.rojo[3] : y < y0 + 3 ? a_PT.rojo[2] : y === y0 + 3 ? a_PT.rojo[0] : y > y0 + L - 3 ? (x % 3 ? a_PT.petate[0] : 0) || a_PT.petate[1] : a_rampa(a_PT.petate, 0.34 + (x % 4 < 2 ? 0.2 : 0), x, y)); }
  for (const x of [98, 221]) { rect(x - 1, 64, x + 2, 127, a_P.vigaSS); for (let y = 64; y < 127; y++) { pset(x, y, y % 9 < 2 ? a_PT.rojo[2] : a_P.vigaL); pset(x + 1, y, y % 9 < 2 ? a_PT.rojo[1] : a_P.viga); } a_sombraDe(R, x + 2, 128, 5, 1); }
  // los montones, que crecen con los días: a la izquierda plumas y piedras; a la derecha, el oro
  a_montonPlumas(R, 46, 150, 0.32 + av * 0.68, t); a_montonOro(R, 265, 150, 0.16 + av * 0.84);
  // lo que falta por desarmar hoy, en el petate del centro
  const q = dias >= 3 ? 0 : 8 - Math.floor(a_lim(H.f / 0.66) * 7.99); if (H.noche < 0.5) { const P = [() => a_disco(R, 176, 147, 9, 2, 0.8, 0.1), () => a_vaso(R, 118, 141, 17, 0.1, 1), () => a_collar(R, a_curva(128, 146, 158, 146, 5), 1.8, 0), () => a_aro(R, 184, 136, 6, 2, 0.8, 0, 'jade'), () => a_escudo(R, 166, 129, 11), () => a_mascara(R, 142, 131, 23, -0.05), () => a_tortuga(R, 126, 150, 0.9), () => a_cuenco(R, 160, 148, 14)]; for (const k of [4, 5, 3, 1, 0, 2, 7, 6]) if (k < q) P[k](); }
  // de mano en mano: una chapita de oro salta al montón de la derecha y una pluma planea al de la izquierda
  if (q > 0 && H.noche < 0.4) { const u = (t * 0.7) % 1, x = 190 + (262 - 190) * u, y = 140 - Math.sin(u * Math.PI) * 26 - av * 22 * u; a_disco(R, x, y, 4, 1, 0.5 + 0.5 * Math.abs(Math.cos(t * 9))); const w = (t * 0.45 + 0.4) % 1; a_plumon(R, 114 - 62 * w, 138 - Math.sin(w * Math.PI) * 20 + Math.sin(t * 4) * 2, Math.PI + Math.sin(t * 3) * 0.5, 13, Math.floor(t * 0.45 + 0.4) % 5, 2); }
  for (const [k, x, y] of [[0, 262, 140], [1, 280, 144], [2, 250, 146], [3, 268, 146 - av * 30], [4, 142, 122]]) a_brilla(R, x, y, a_lim(Math.sin(t * 1.7 + k * 2.1) * 2 - 1.1) * (1 - H.noche));
  { const u = (t * 0.13) % 1, x = Math.round(330 - u * 350), y = 30 + Math.sin(t * 2) * 2; for (const [a, b] of [[0, 0], [9, 4], [16, 1]]) { const f = Math.sin(t * 9 + a) > 0 ? 1 : -1; linea(x + a - 2, y + b - f, x + a, y + b, a_PT.cal[4]); linea(x + a, y + b, x + a + 2, y + b - f, a_PT.cal[4]); } }
  a_FOTO ??= new Uint32Array(320 * 180); a_FOTO.set(B);
  return { suelo: 160, quienes: [86, 202], libre: [84, 218], petates: [[9, 133, 82, 156], [104, 127, 197, 155], [224, 131, 308, 156]], montonPlumas: [46, 150], montonOro: [265, Math.round(150 - 40 * (0.16 + av * 0.84))], hornos: [[25, 121], [90, 111], [300, 119]], toldo: [94, 48, 226, 72], fondoSuelo: 108, noche: H.noche, dia: Math.floor(dias) };
}

// lo de delante: dos canastas (una con plumas, otra con piezas de oro), un molde de piedra con sus cañas, el polvo en la luz; y, encima de todo, la hora: el atardecer, la noche con los hornos encendidos y el alba
function a_patioDelante(R, t, o) {
  const B = R.buf, dias = a_lim(o.dias ?? 0, 0, 3), H = a_hora(dias);
  a_pega(R, a_bufer(R, 'patio-del', () => { a_cesta(R, 4, 52, 166, 20); a_cesta(R, 268, 316, 167, 20); for (const [x, y, a, L, c] of [[14, 168, -1.9, 22, 0], [22, 169, -1.5, 25, 1], [31, 169, -1.2, 23, 0], [38, 168, -1.7, 20, 3], [43, 169, -0.9, 18, 2], [27, 170, -2.2, 18, 4]]) a_plumon(R, x, y, a, L, c, 3); for (let i = -22; i <= 22; i++) { const y = 166 + Math.round(4 * Math.sqrt(1 - (i / 24) ** 2)); R.pset(28 + i, y, a_PT.petate[3]); R.pset(28 + i, y + 1, a_PT.petate[1]); }
    a_disco(R, 280, 162, 7, 1, 0.9); a_vaso(R, 294, 158, 18, 0.2, 0); a_disco(R, 306, 163, 6, 0, 0.9); a_cascabel(R, 287, 166, 3.4); a_cuenta(R, 300, 167, 3, 'oro'); for (let i = -22; i <= 22; i++) { const y = 167 + Math.round(4 * Math.sqrt(1 - (i / 24) ** 2)); R.pset(292 + i, y, a_PT.petate[3]); R.pset(292 + i, y + 1, a_PT.petate[1]); }
    a_sombraDe(R, 162, 179, 34, 2); a_pon(R, 60, 13, 160, 175, 0, (u, v, X, Y) => (v < -1.5 ? (Math.abs(u) > 28 + (v + 6) * 0.4 ? 0 : Math.abs(v + 4) < 1.6 && Math.abs(((u + 60) % 20) - 10) < 7.4 ? a_P.hollin : a_rampa([hex('#6a6068'), hex('#8c8288'), hex('#b0a6a4'), hex('#d0c6be')], 0.7 + (h(X, Y, 727) - 0.5) * 0.4, X, Y)) : a_rampa([hex('#4a424c'), hex('#6a6068'), hex('#8c8288')], 0.5 + (h(X, Y, 728) - 0.5) * 0.6, X, Y)), { s: 0, k: a_P.hollin }); R.linea(96, 178, 128, 170, hex('#e0c47a')); R.linea(96, 179, 128, 171, hex('#9a7a3a')); }));
  for (let k = 0; k < 16; k++) { const u = (t * 0.05 + h(k, 1, 729)) % 1; if (Math.sin(t * 2 + k * 1.7) > 0) a_mz(R, 60 + h(k, 2, 729) * 230 + Math.sin(t * 0.7 + k) * 5, 160 - u * 60, a_PT.cal[4], 0.7); }
  const tinte_ = (c, f) => { if (f <= 0.01) return; for (let i = 0; i < B.length; i++) B[i] = z_mez(B[i], c, f); }; tinte_(hex('#ff8a4a'), H.tarde * 0.3); if (H.noche > 0.01) { const m = (c, k, a) => Math.round((c >> k & 255) * (1 - H.noche + H.noche * a)) << k; for (let i = 0; i < B.length; i++) { const c = B[i]; B[i] = (0xff000000 | m(c, 0, 0.27) + (Math.round(H.noche * 8)) | m(c, 8, 0.36) | m(c, 16, 0.66)) >>> 0; } } tinte_(hex('#f0a0a0'), H.alba * 0.22);
  if (H.noche > 0.1) { for (const [x, y, r] of [[25, 112, 62], [90, 106, 44], [300, 111, 58]]) a_luz(R, x, y, r, r * 0.8, C.fuego, 0.75 * H.noche); a_rec(R, 0, 0, 319, 34); for (let k = 0; k < 40; k++) { const x = 176 * (k % 2) + h(k, 1, 730) * 150, y = 22 + h(k, 2, 730) * 12; if (Math.sin(t * 2 + k) > -0.3) a_mz(R, x, y, hex('#f4f0e0'), H.noche * 0.9); } R.recorte(null); }
}

const a_CR = { x: 160, y: 86, rx: 50, ry: 11 };

// a_CR: la boca del crisol (centro y radios); a_anchoCrisol: su media anchura en la fila y
const a_anchoCrisol = (y) => { const u = (y - 86) / 64; return u < 0.14 ? 50 + u * 12 : 51.6 - Math.pow((u - 0.14) / 0.86, 1.5) * 18; };

// lo fijo del taller: el muro en sombra con su friso, la puerta al patio (su hueco, vacío), los pilares pintados, la repisa de los moldes, las losas y el cerco de piedras de la lumbre
function a_crisolFijo(R) {
  const { rect, pset, linea } = R, SO = hex('#2c1a2c'), cal = a_PT.cal.map((c) => z_mez(c, SO, 0.56)), roj = a_PT.rojo.map((c) => z_mez(c, SO, 0.4));
  a_cal(R, 0, 0, 319, 122, cal, 9, (x, y) => 0.1 - Math.hypot((x - 160) / 260, (y - 90) / 150) * 0.5); for (let j = 0; j < 12; j++) for (let x = 0; x < 320; x++) { const X = ((x + 8) % 18) - 9, d = Math.hypot(X, j - 5.5); pset(x, 30 + j, j === 0 ? roj[3] : j === 11 ? roj[0] : d < 3.6 ? (d < 1.5 ? roj[1] : cal[3]) : a_rampa(roj, 0.5 + (a_ru(x * 4, j * 9) - 0.5) * 0.6, x, j)); }
  a_tablas(R, 0, 0, 319, 8, a_FR.mad, 71, 9); for (const x of [10, 66, 122, 178, 234, 290]) { a_tablas(R, x, 6, x + 15, 25, a_FR.mad, 72 + x, 16, true); rect(x, 25, x + 15, 27, a_P.vigaSS); for (let y = 6; y < 27; y++) for (let i = 0; i < 5; i++) a_mz(R, x + 16 + i, y, a_P.hollin, 0.4 - i * 0.07); }
  for (let y = 108; y <= 122; y++) for (let x = 0; x < 320; x++) pset(x, y, y === 108 ? roj[3] : a_rampa(roj, 0.5 + (a_ru(x * 4, y * 6) - 0.5) * 0.7, x, y));
  a_losas(R, 123, a_PT.losa.map((c) => z_mez(c, SO, 0.5)), 8, 160, -10, 38);
  rect(6, 50, 54, 122, a_P.vigaSS); a_tablas(R, 4, 46, 56, 51, a_FR.mad, 73, 6); for (let y = 52; y <= 122; y++) for (let x = 9; x <= 51; x++) R.buf[y * 320 + x] = 0; rect(52, 52, 53, 122, cal[4]); rect(6, 123, 54, 125, cal[3]);
  for (const x of [96, 212]) { rect(x - 1, 27, x + 13, 128, a_P.hollin); a_cal(R, x, 27, x + 12, 127, cal, 11, (X) => (x < 160 ? (X - x) / 26 - 0.1 : 0.36 - (X - x) / 26)); for (const [a, b, P] of [[27, 40, roj], [100, 127, roj]]) for (let y = a; y <= b; y++) for (let X = x; X <= x + 12; X++) pset(X, y, a_rampa(P, 0.5 + (x < 160 ? 1 : -1) * (X - x - 6) * 0.05 + (h(X, y, 731) - 0.5) * 0.2, X, y)); rect(x, 41, x + 12, 43, z_mez(C.azulM, SO, 0.3)); rect(x, 97, x + 12, 99, z_mez(C.azulM, SO, 0.3)); for (const yy of [52, 70, 88]) for (let a = 0; a < 9; a += 0.2) { const r = 0.6 + a * 0.44; pset(x + 6 + Math.cos(a) * r, yy + Math.sin(a) * r, roj[2]); } }
  // la repisa: moldes de piedra, un jarro, figuritas; y debajo, cañas de soplar y una estera colgada
  rect(234, 82, 312, 86, a_P.vigaSS); a_tablas(R, 235, 82, 311, 85, a_FR.mad, 74, 4); for (const x of [242, 302]) rect(x, 86, x + 3, 92, a_P.vigaSS); for (const [x, w] of [[238, 17], [240, 13]]) { const y = x === 238 ? 75 : 68; rect(x, y, x + w, y + 6, a_P.hollin); rect(x + 1, y + 1, x + w - 1, y + 5, hex('#7a7078')); rect(x + 1, y + 1, x + w - 1, y + 1, hex('#a89ea2')); rect(x + 4, y + 2, x + w - 4, y + 3, a_P.hollin); } a_cuentaBarro(R, 268, 75, 6); a_tortuga(R, 284, 77, 0.8); a_pajaro(R, 302, 74, 0, 0, { s: 0.42 });
  for (const [x, d] of [[294, 5], [299, 3], [305, 7]]) { linea(x, 122, x + d, 92, hex('#c0a05c')); linea(x + 1, 122, x + d + 1, 92, hex('#7a5e30')); } for (let y = 93; y < 116; y++) for (let x = 238; x < 246; x++) pset(x, y, a_rampa(a_PT.petate.map((c) => z_mez(c, SO, 0.4)), 0.5 + (((x >> 1) + (y >> 1)) % 2 ? 0.2 : -0.2), x, y));
  // el cerco de la lumbre
  a_sombraDe(R, 160, 163, 82, 9, 0.5); for (let a = 0; a < 26; a++) { const an = Math.PI + a / 26 * Math.PI, x = 160 + Math.cos(an) * 74, y = 156 + Math.sin(an) * 10; a_piedra(R, x, y, 5 + h(a, 1, 732) * 2, a); } for (let y = 146; y < 170; y++) for (let x = 84; x < 238; x++) if (Math.hypot((x - 160) / 72, (y - 157) / 10.5) < 1) pset(x, y, a_P.hollin);
}

// a_piedra: un canto rodado de radio r, con su azar k
const a_piedra = (R, x, y, r, k) => a_pon(R, r * 2.4, r * 1.7, x, y, 0, (u, v, X, Y) => (Math.hypot(u / (r * 1.15), v / (r * 0.8)) > 1 + Math.sin(Math.atan2(v, u) * 3 + k) * 0.08 ? 0 : a_rampa([hex('#3a2c34'), hex('#5e4c50'), hex('#86706a'), hex('#b0988a')], 0.6 - (u + v * 1.6) / r * 0.24 + (h(X, Y, 733) - 0.5) * 0.3, X, Y)), { s: 1, k: a_P.hollin });

// el cuerpo del crisol, con su labio de delante: barro grueso, tiznado, con grietas por donde se ve el calor
function a_crisolCuerpo(R) { const { x: cx, y: cy, rx, ry } = a_CR; for (let y = cy - 1; y <= 151; y++) { const w = a_anchoCrisol(y); for (let i = -Math.ceil(w); i <= w; i++) { const X = cx + i, bo = cy + ry * Math.sqrt(Math.max(0, 1 - (i / rx) ** 2)), bi = cy + (ry - 3.4) * Math.sqrt(Math.max(0, 1 - (i / (rx - 5)) ** 2)); if (y < (Math.abs(i) > rx - 5 ? cy : bi)) continue; if (Math.abs(i) > w) continue; if (y > 147 && Math.abs(i) > w - (y - 147) * 3) continue; const u = i / w; let v = y < bo ? 0.86 - Math.abs(u) * 0.2 : 0.42 + (y - 116) / 34 * 0.26 + (1 - Math.abs(u)) * 0.12 + ((y - Math.round((1 - u * u) * 4)) % 9 === 0 ? -0.26 : 0) + (a_ru(X * 5, y * 5) - 0.5) * 0.6; if (y >= bo && y < bo + 3) v -= 0.34; let c = a_rampa([a_P.barroSS, a_P.barroS, a_P.barro, a_P.barroL], v, X, y, 0.7); const tz = a_ru(X * 3 + 90, y * 2 + 40); if (tz > 0.55 && y > bo + 4) c = z_mez(c, a_P.hollin, 0.4); if (Math.abs(i) > w - 1.4) c = a_P.barroSS; R.pset(X, y, c); } }
  for (const [x, y, n, s] of [[126, 104, 22, 1], [186, 110, 26, 2], [152, 122, 18, 3], [172, 100, 12, 4]]) { let X = x, Y = y; for (let i = 0; i < n; i++) { R.pset(X, Y, a_GRIETA); if (h(i, s, 734) < 0.62) Y++; X += h(i, s, 735) < 0.5 ? 1 : h(i, s, 736) < 0.5 ? -1 : 0; } } }

// el color que marca las grietas en el búfer del crisol
const a_GRIETA = hex('#fe7a21');   // el color de las grietas en el búfer: se cambia por el del calor de cada momento

// EL CRISOL (o.pajaro 0–1: el pájaro de oro baja, entra y se derrite)
function a_crisol(R, t, o) {
  const { rect, pset, linea } = R, B = R.buf, { x: cx, y: cy, rx, ry } = a_CR, p = a_lim(o.pajaro ?? 0), lat = 0.5 + 0.3 * Math.sin(t * 5.3) + 0.2 * Math.sin(t * 8.7), ent = a_suave(0.42, 0.95, p);
  // el patio a pleno sol, por la puerta
  R.recorte([9, 52, 51, 122]); for (let y = 52; y < 74; y++) for (let x = 9; x <= 51; x++) { const n = a_ru(x * 2 + Math.round(t * 4), y * 5); pset(x, y, a_rampa(a_CD.dia, 0.4 + (y - 52) / 40 + (n > 0.52 ? (n - 0.52) * 3 : 0), x, y)); } a_pega(R, a_bufer(R, 'crisol-patio', () => { R.recorte([9, 52, 51, 122]); a_cal(R, 9, 72, 51, 100, a_PT.cal, 12); a_friso(R, 9, 51, 74, 8); rect(9, 95, 51, 100, a_PT.rojo[2]); rect(9, 95, 51, 95, a_PT.rojo[3]); for (let y = 101; y <= 122; y++) for (let x = 9; x <= 51; x++) pset(x, y, a_rampa(a_PT.losa, 0.66 + (a_ru(x * 5, y * 7) - 0.5) * 0.6 - ((y === 107 || y === 115 || (x + y) % 17 === 0) ? 0.4 : 0), x, y)); rect(14, 84, 22, 100, a_P.hollin); rect(13, 82, 23, 84, a_P.viga); R.recorte([9, 52, 51, 122]); }));
    a_cortina(R, 14, 84, 4, 15, t, 3); a_mini(R, 9 + (((t * 6) % 70) + 70) % 70 - 12, 110, t, 1, { carga: 1 }); a_mini(R, 51 - (((t * 4.4 + 30) % 80) + 80) % 80 + 12, 116, t, -1, { falda: 1, tela: '#f0d8c0' }); R.recorte(null);
  a_pega(R, a_bufer(R, 'crisol', () => a_crisolFijo(R)));
  // la luz de la puerta en el suelo y el resplandor del oro en todo el cuarto
  for (let y = 124; y < 160; y++) for (let x = Math.round(8 + (y - 124) * 0.7); x < 52 + (y - 124) * 1.1; x++) if (z_bay(x, y) < 0.5 - (y - 124) * 0.012) a_mz(R, x, y, hex('#fff0cc'), 0.32);
  a_luz(R, cx, 92, 176, 116, C.fuego, 0.62 + lat * 0.12 + ent * 0.12); a_luz(R, cx, 158, 150, 26, hex('#ff7a2a'), 0.6 + lat * 0.14, 122);
  // las brasas y las llamas que lamen el crisol por detrás y por los lados
  for (let y = 146; y < 169; y++) for (let x = 86; x < 235; x++) { const d = Math.hypot((x - 160) / 72, (y - 157) / 10.5); if (d >= 1) continue; const q = h(x >> 1, (y >> 1) + Math.floor(t * 1.6 + h(x >> 2, y >> 2, 737) * 5), 738) + (1 - d) * 0.24; pset(x, y, q > 1.02 ? C.fuegoL : q > 0.72 ? C.fuego : q > 0.4 ? C.brasa : q > 0.2 ? hex('#6a2218') : a_P.hollin); }
  a_fuego(R, t, 92, 128, 156, 26, 1); a_fuego(R, t, 194, 230, 156, 25, 5); a_fuego(R, t * 0.9, 116, 204, 154, 16, 3);
  // la boca: el fondo del labio, el oro líquido, sus burbujas
  for (let y = cy - ry - 1; y <= cy + ry; y++) for (let x = cx - rx - 1; x <= cx + rx + 1; x++) { const d = Math.hypot((x - cx) / rx, (y - cy) / ry), e = Math.hypot((x - cx) / (rx - 5), (y - cy - 0.6) / (ry - 2.8)); if (d > 1.03) continue; pset(x, y, e < 1 ? a_oroLiquido(x, y, t, a_lim((e - 0.72) * 2.4)) : d > 0.98 ? a_P.barroSS : a_rampa([a_P.barroS, a_P.barro, a_P.barroL, hex('#ffb070')], 0.62 + lat * 0.16 - (x - cx) / rx * 0.12, x, y)); }
  for (let k = 0; k < 7; k++) { const T = 1.5 + h(k, 1, 739), q = (t / T + h(k, 2, 739)) % 1, n = Math.floor(t / T + h(k, 2, 739)), x = cx + (h(n, k, 740) - 0.5) * 66, y = cy + 1 + (h(n, k, 741) - 0.5) * 8, r = q * 3.4; if (q < 0.8) { for (let a = 0; a < 16; a++) pset(Math.round(x + Math.cos(a / 16 * 6.283) * r), Math.round(y + Math.sin(a / 16 * 6.283) * r * 0.5), a < 8 ? C.brasa : C.oroLL); } else a_mz(R, x, y - 3 - (q - 0.8) * 20, C.oroLL, 1); }
  // EL PÁJARO: baja colgado de dos cordeles, entra en el oro y se derrite
  if (p < 0.985) { const y = 48 + a_suave(0, 0.5, p) * 27 + a_suave(0.45, 1, p) * 32 + (p < 0.4 ? Math.sin(t * 1.6) * 1.2 : 0), giro = p < 0.4 ? Math.sin(t * 1.1) * 1.4 : 0, fu = a_suave(0.38, 0.86, p), sp = a_suave(0.6, 0.72, p) * 70; for (const d of [-1, 1]) { const x = cx + d * 13 + giro; for (let yy = 27; yy < y - 12 - sp; yy++) pset(Math.round(cx + d * 9 + (x - cx - d * 9) * (yy - 27) / (y - 39)), yy, yy % 3 ? hex('#e8d8b0') : hex('#a08860')); }
    R.recorte([90, 24, 230, cy + 3]); a_pajaro(R, cx + giro, y, t, fu); R.recorte(null); if (y + 16 > cy) for (let k = 0; k < 3; k++) { const q = (t * 0.8 + k / 3) % 1, r = 8 + q * 34; for (let a = 0; a < 90; a++) { const an = a / 90 * 6.283, X = Math.round(cx + Math.cos(an) * r), Y = Math.round(cy + 2 + Math.sin(an) * r * 0.17); if (Math.hypot((X - cx) / (rx - 6), (Y - cy - 0.6) / (ry - 3.4)) < 1) a_mz(R, X, Y, C.oroLL, (1 - q) * 0.8); } }
    if (fu > 0.1 && y + 16 < cy + 22) for (let k = 0; k < 6; k++) { const u = (t * 1.4 + k * 0.17) % 1, X = cx - 18 + k * 7, Y0 = Math.min(cy - 2, y + 9); const Y = Math.round(Y0 + (cy + 1 - Y0) * u * u); rect(X, Y - 1, X, Y + 1, C.fuegoL); }
    if (p < 0.4) a_brilla(R, Math.round(cx - 16 + giro), Math.round(y - 13), a_lim(Math.sin(t * 2.3) * 1.6 - 0.6)); }
  // el cuerpo, con las grietas al rojo que laten
  const K = a_bufer(R, 'crisol-cuerpo', () => a_crisolCuerpo(R)), g = a_rampa([C.brasa, hex('#f0682a'), C.fuego, C.fuegoL], lat, 0, 0, 0); for (let y = cy - 1; y <= 151; y++) for (let x = 104; x <= 216; x++) { const c = K[y * 320 + x]; if (!c) continue; const fr = y > 118 ? a_lim((y - 118) / 34) * (0.5 + lat * 0.2) : y < cy + 14 ? 0.22 + lat * 0.08 : 0; B[y * 320 + x] = c === a_GRIETA ? g : fr > 0.02 ? z_mez(c, y > 118 ? hex('#ff6a22') : C.fuego, Math.round(fr * 10) / 10) : c; }
  for (const x of [128, 192]) a_piedra(R, x, 153, 7, x);
  // un escurrido de oro por el labio, las chispas, el humo y el aire que tiembla
  { const u = (t * 0.12) % 1, L = Math.round(a_suave(0, 0.6, u) * 22); for (let j = 0; j < L; j++) for (let i = 0; i < 2; i++) pset(136 + i + Math.round(Math.sin(j * 0.5) * 0.7), cy + 10 + j, j > L - 3 ? C.oroLL : u > 0.7 ? C.oroS : C.fuegoL); }
  a_chispas(R, t, cx, cy - 2, 16 + Math.round(ent * 14), 44, 7); a_humo(R, t, cx - 10, cy - 14, 66, { n: 9, c: hex('#8a6a70'), c2: hex('#d8a890'), f: 0.2, vx: 12 }); for (let k = 0; k < 16; k++) { const u = (t * (0.12 + h(k, 1, 742) * 0.1) + h(k, 2, 742)) % 1; pset(Math.round(104 + h(k, 3, 742) * 112 + Math.sin(t * 1.4 + k) * 5), Math.round(148 - u * 118), u < 0.4 ? C.fuegoL : u < 0.75 ? C.fuego : C.brasa); }
  { const S = B.slice(80 * 0, 80 * 320); for (let y = 30; y < 74; y++) { const d = Math.round(Math.sin(y * 0.5 - t * 7) * 0.9 * (y - 26) / 48); if (d) for (let x = 124; x < 196; x++) if (p > 0.55 || y > 66) B[y * 320 + x] = S[y * 320 + x + d]; } }
  a_FOTO ??= new Uint32Array(320 * 180); a_FOTO.set(B);
  return { suelo: 162, quienes: [60, 232], libre: [58, 92], libre2: [230, 280], boca: [cx, cy, rx, ry], pajaro: [cx, Math.round(48 + a_suave(0, 0.5, p) * 27 + a_suave(0.45, 1, p) * 32)], entra: 0.45, derretido: 0.9, puerta: [9, 52, 51, 122], escala: 2 };
}

// a_alumbra: la luz de un fuego en (cx) sobre los personajes (lo que cambió desde a_FOTO): el canto que le da la cara se enciende y el resto se entibia; s: la escala de la figura
function a_alumbra(R, cx, s, c1, c2, f, y0 = 40, y1 = 179) { if (!a_FOTO) return; const B = R.buf, B0 = B.slice(), esta = (x, y) => x >= 0 && x < 320 && B0[y * 320 + x] !== a_FOTO[y * 320 + x], osc = (x, y) => { const c = B0[y * 320 + x]; return (c & 255) + ((c >> 8) & 255) + ((c >> 16) & 255) < 120; };
  for (let y = y0; y <= y1; y++) for (let x = 0; x < 320; x++) { if (!esta(x, y) || osc(x, y)) continue; const d = x < cx ? 1 : -1; let n = 1; while (n < 4 * s && esta(x + n * d, y) && !osc(x + n * d, y)) n++; let m = n; while (m < n + s + 1 && esta(x + m * d, y)) m++; const can = n < 4 * s && !esta(x + m * d, y), i = y * 320 + x; B[i] = can && n <= s ? z_mez(B0[i], c1, f) : can && n <= 2 * s ? z_mez(B0[i], c2, f * 0.6) : z_mez(B0[i], c2, f * 0.22); } }

// lo de delante del crisol: la luz del oro en quienes miran, el cerco de piedras con sus brasas y el humo
function a_crisolDelante(R, t, o) {
  const lat = 0.5 + 0.3 * Math.sin(t * 5.3) + 0.2 * Math.sin(t * 8.7); a_alumbra(R, 160, 2, C.fuegoL, C.fuego, 0.5 + lat * 0.14, 96, 170);
  for (let a = 0; a <= 15; a++) { const an = a / 15 * Math.PI, x = 160 + Math.cos(an) * 76, y = 159 + Math.sin(an) * 11; a_piedra(R, x, y, 5.5 + h(a, 2, 732) * 2, a + 40); if (Math.sin(an) > 0.4) for (let i = -4; i <= 4; i++) a_mz(R, Math.round(x + i), Math.round(y - 5 + Math.abs(i) * 0.4), C.fuego, 0.5 + lat * 0.2); }
  for (let k = 0; k < 9; k++) { const x = 104 + k * 14, q = 0.5 + 0.5 * Math.sin(t * 6 + k * 2); R.pset(x, 163, q > 0.4 ? C.fuegoL : C.fuego); a_mz(R, x + 1, 163, C.fuego, 0.8); }
  a_humo(R, t, 100, 158, 70, { n: 5, c: hex('#7a5a60'), f: 0.2, vx: -20 }); a_humo(R, t + 2, 220, 158, 70, { n: 5, c: hex('#7a5a60'), f: 0.2, vx: 20 });
  a_pega(R, a_bufer(R, 'crisol-del', () => { a_cesta(R, -8, 40, 164, 22); for (let k = 0; k < 26; k++) { const x = h(k, 1, 743) * 34, y = 158 + h(k, 2, 743) * 6 - Math.sin(x / 34 * Math.PI) * 5; R.disco(x, y, 3, a_P.hollin); R.pset(x - 1, y - 1, a_P.hierroL); R.pset(x, y - 2, a_P.hierro); } for (let i = -23; i <= 23; i++) { const y = 164 + Math.round(4 * Math.sqrt(1 - (i / 24) ** 2)); R.pset(16 + i, y, a_PT.petate[3]); R.pset(16 + i, y + 1, a_PT.petate[1]); } a_cuentaBarro(R, 304, 170, 12); R.rect(296, 152, 312, 158, a_P.barroS); R.rect(296, 152, 312, 153, a_P.barroL); R.rect(298, 153, 310, 154, a_P.hollin); for (let i = -10; i <= 10; i++) R.pset(304 + i, 170, (i + 20) % 4 < 2 ? a_PT.rojo[2] : a_PT.cal[3]); }));
}

// a_GRECA: la greca escalonada (la escalera y su gancho), 16 × 11
const a_GRECA = ['......##########', '......##########', '......##......##', '....####..##..##', '....####..##..##', '....##....######', '..####....######', '..####..........', '..##............', '####............', '################'];

// lo fijo del patio al atardecer: los volcanes, el muro con la percha y la greca, las puertas, los pilares, los hornos y las sombras largas
function a_barrasFijo(R) {
  const { rect, pset, linea } = R, TA = hex('#e8784a'), cal = a_PT.cal.map((c, k) => z_mez(c, k < 2 ? hex('#6a3a5a') : hex('#ffa868'), k < 2 ? 0.5 : 0.36)), roj = a_PT.rojo.map((c) => z_mez(c, hex('#5a2444'), 0.24)), lo = a_PT.losa.map((c, k) => z_mez(c, k < 2 ? hex('#5a3454') : hex('#f09058'), 0.44));
  a_volcanes(R, 54, 196, 0.9, 'tarde'); a_cal(R, 0, 54, 319, 106, cal, 14, (x) => 0.06 - Math.max(0, x - 200) / 1100); for (let x = -6; x < 320; x += 22) { rect(x + 3, 49, x + 13, 54, cal[2]); rect(x + 3, 49, x + 4, 54, cal[4]); rect(x + 12, 50, x + 13, 54, cal[0]); rect(x + 6, 47, x + 10, 49, cal[2]); } rect(0, 54, 319, 54, cal[4]);
  for (let j = 0; j < 10; j++) for (let x = 0; x < 320; x++) { const X = ((x + 5) % 14) - 7, d = Math.hypot(X, j - 4.5); pset(x, 57 + j, j === 0 ? roj[3] : j === 9 ? roj[0] : d < 3 ? (d < 1.2 ? roj[1] : cal[3]) : a_rampa(roj, 0.5 + (a_ru(x * 4, j * 9) - 0.5) * 0.6, x, j)); } for (let y = 97; y <= 106; y++) for (let x = 0; x < 320; x++) pset(x, y, y === 97 ? roj[3] : a_rampa(roj, 0.46 + (a_ru(x * 4, y * 6) - 0.5) * 0.7, x, y));
  a_puerta(R, 116, 74, 138, 106); a_puerta(R, 254, 74, 276, 106); for (const x of [150, 214]) { rect(x - 1, 67, x + 11, 107, a_P.hollin); a_cal(R, x, 67, x + 10, 106, cal, 16, (X) => (X > x + 6 ? -0.4 : 0.1)); rect(x, 67, x + 10, 71, roj[2]); rect(x, 96, x + 10, 106, roj[1]); rect(x, 72, x + 10, 73, z_mez(C.azulM, TA, 0.2)); }
  // la percha de las cosas de pluma, con sus cañas y sus jícaras; la greca pintada entre los pilares; la ventana de barrotes
  a_tablas(R, 12, 72, 104, 75, a_FR.mad, 83, 5); rect(12, 76, 104, 76, z_mez(cal[0], a_P.hollin, 0.3)); rect(12, 72, 104, 72, a_P.vigaL); a_escudo(R, 28, 86, 9); for (const [x, c, k] of [[46, 0, 1], [52, 1, 2], [58, 0, 3], [64, 2, 4], [70, 3, 5]]) a_plumon(R, x, 76, Math.PI / 2 + (h(k, 1, 754) - 0.5) * 0.3, 15 + h(k, 2, 754) * 4, c, 2.4); for (const x of [82, 87, 92, 97]) { linea(x, 77, x + 1, 95, hex('#d8b468')); linea(x + 1, 77, x + 2, 95, hex('#8a6430')); } for (const [x, q] of [[40, 4], [74, 3]]) { rect(x - q, 72 - q, x + q, 71, a_P.hollin); rect(x - q + 1, 72 - q, x + q - 1, 70, roj[2]); rect(x - q, 71 - q, x + q, 71 - q, roj[3]); }
  for (let k = 0; k < 3; k++) a_GRECA.forEach((f, j) => { for (let i = 0; i < f.length; i++) if (f[i] === '#') { const x = 164 + k * 17 + i, y = 78 + j; if (x < 214) pset(x, y, a_rampa(roj, 0.5 + (h(x, y, 755) - 0.5) * 0.3, x, y, 0.5)); } }); rect(161, 74, 213, 75, roj[2]); rect(161, 91, 213, 92, roj[2]); rect(161, 76, 213, 76, z_mez(C.azulM, TA, 0.2)); rect(161, 90, 213, 90, z_mez(C.azulM, TA, 0.2));
  rect(288, 74, 304, 88, cal[0]); rect(289, 75, 303, 87, hex('#3a2030')); for (let i = 291; i < 303; i += 3) rect(i, 75, i, 87, a_P.vigaS); rect(287, 88, 305, 89, cal[4]); rect(287, 72, 305, 74, a_P.vigaSS); rect(287, 72, 305, 72, a_P.viga);
  a_losas(R, 107, lo, 12, 160, -30, 34); for (let y = 107; y < 113; y++) for (let x = 0; x < 320; x++) a_mz(R, x, y, hex('#4a2a4a'), 0.44 - (y - 107) * 0.07); for (const [x, w] of [[24, 30], [118, 24], [214, 18], [282, 26]]) for (let y = 108; y < 150; y++) for (let i = 0; i < w; i++) { const X = Math.round(x + i + (y - 108) * 0.9); if (X < 320 && z_bay(X, y) < 0.7) a_mz(R, X, y, hex('#5a3460'), 0.3); }
  a_horno(R, 60, 124, 16); a_horno(R, 296, 122, 15); for (const [x, r] of [[180, 6], [192, 5], [202, 4]]) { a_sombraDe(R, x + 3, 114, r + 3, 1); a_cuentaBarro(R, x, 108, r); }
}

// la mesa de piedra baja, con su canto labrado, el bloque de los moldes y la caja de las cuatro joyas finas (todo fijo)
function a_mesaPiedra(R) {
  const { rect, pset, linea } = R, P = ['#4a3444', '#6e5458', '#96786e', '#bc9c86', '#e0c2a0'].map(hex);
  for (let y = 142; y < 164; y++) for (let x = 0; x < 320; x++) pset(x, y, y === 142 ? P[4] : a_rampa(P.slice(1), 0.6 + (a_ru(x * 3, y * 8) - 0.5) * 0.8 - Math.abs(x - 150) / 900, x, y)); rect(0, 164, 319, 165, P[4]); for (let y = 166; y < 180; y++) for (let x = 0; x < 320; x++) { const X = x % 40, Y = y - 166, g = (Y === 3 && X > 4 && X < 34) || (X > 32 && X < 35 && Y > 2 && Y < 11) || (Y === 10 && X > 12 && X < 35) || (X > 11 && X < 14 && Y > 5 && Y < 11) || (Y === 6 && X > 11 && X < 26); pset(x, y, g ? P[0] : a_rampa(P, 0.42 + (a_ru(x * 4, y * 6) - 0.5) * 0.6 - (y > 175 ? 0.14 : 0), x, y)); } for (let k = 0; k < 16; k++) { let x = h(k, 1, 745) * 320, y = 144 + h(k, 2, 745) * 14; for (let i = 0; i < 7; i++) { pset(x, y, P[1]); x += 1 + h(i, k, 746); y += (h(i, k, 747) - 0.4); } }
  // la caja abierta: la tapa detrás, forrada de algodón, y las cuatro joyas
  rect(126, 116, 188, 145, a_P.hollin); a_tablas(R, 127, 117, 187, 144, a_FR.mad, 81, 7); rect(127, 117, 187, 117, a_P.vigaL); for (let y = 120; y < 138; y++) for (let x = 130; x < 185; x++) pset(x, y, a_rampa([C.algodonS, hex('#dccfb0'), C.algodon, C.calL], 0.62 + Math.sin(x * 0.5 + y * 0.2) * 0.14 - (y < 122 ? 0.3 : 0), x, y)); rect(124, 138, 190, 147, a_P.hollin); a_tablas(R, 125, 139, 189, 146, a_FR.mad, 82, 8); rect(125, 139, 189, 139, a_P.vigaL); for (let x = 130; x < 188; x += 8) { rect(x, 142, x + 3, 144, a_PT.rojo[2]); pset(x + 1, 143, C.oroL); } a_sombraDe(R, 158, 148, 34, 2);
  a_pajaro(R, 140, 130, 0, 0, { s: 0.36 }); a_disco(R, 153, 130, 6.4, 2); a_mascara(R, 166, 129, 15); a_aro(R, 179, 130, 6, 2, 1, 0, 'jade');
  // el bloque de los moldes: seis canales en dos filas
  rect(111, 149, 200, 166, a_P.hollin); for (let y = 150; y < 162; y++) for (let x = 112; x < 200; x++) pset(x, y, a_rampa([hex('#5a4a58'), hex('#7e6c74'), hex('#a4908e'), hex('#c8b0a2')], 0.7 + (h(x, y, 748) - 0.5) * 0.3 + (y === 150 ? 0.2 : 0), x, y)); rect(112, 162, 199, 165, hex('#5a4a58')); rect(112, 162, 199, 162, hex('#7e6c74')); for (const [x, y] of a_MOL) { rect(x - 12, y - 2, x + 12, y + 1, a_P.hollin); rect(x - 12, y + 2, x + 12, y + 2, hex('#c8b0a2')); }
}

// los seis moldes del bloque: el centro de cada canal
const a_MOL = [[126, 153], [155, 153], [184, 153], [126, 158], [155, 158], [184, 158]];

// la pila de barras: el sitio de la barra n (0–13): dos por hilera, siete hileras cruzadas
const a_PILA = (n) => { const f = Math.floor(n / 2), c = n % 2; return [237 + c * 37 + (f % 2) * 5, 155 - f * 6.4]; };

// el montón de joyas de la mesa, ya sorteado
const a_JOY = a_MONTON(56, 35, 50, 750);

// a_barrasMesa: la mesa con todo lo suyo (se pinta detrás de los personajes y otra vez delante); joyas 1→0, barras 0–14
function a_barrasMesa(R, t, o) {
  const joy = a_lim(o.joyas ?? 1), bar = a_lim(o.barras ?? 0, 0, 14), n = Math.floor(bar + 1e-6), f = bar - n; a_pega(R, a_bufer(R, 'barras-mesa', () => a_mesaPiedra(R)));
  // el montón de joyas, que baja
  const cx = 50, yb = 156; if (joy > 0.02) a_sombraDe(R, cx + 3, yb + 3, Math.round(16 + 22 * Math.min(1, joy * 2)), 3, 0.4); const V = a_JOY.slice(0, Math.round(a_JOY.length * joy)).sort((a, b) => a[1] - b[1]); for (const [x, y, c, g, z] of V) { const X = cx + x, Y = yb + y; if (c < 0.16) a_disco(R, X, Y, 7, Math.floor(z * 4), 0.85, g); else if (c < 0.27) a_mascara(R, X, Y - 2, 17, g * 0.3); else if (c < 0.4) a_vaso(R, X, Y - 2, 15, g * 0.5, z < 0.5 ? 1 : 0); else if (c < 0.52) a_aro(R, X, Y, 6, 2, 0.85, g, z < 0.4 ? 'jade' : null); else if (c < 0.62) a_tortuga(R, X, Y, 0.9, g * 0.6); else if (c < 0.74) a_plancha(R, X, Y, 13, 9, g * 0.7); else if (c < 0.86) a_cascabel(R, X, Y, 3.6); else a_cuenta(R, X, Y, 3, ['jade', 'coral', 'oro', 'tur'][Math.floor(z * 4)]); } if (joy > 0.7) a_collar(R, a_curva(cx - 22, yb - 24 * joy, cx + 14, yb - 14, 8), 1.8, 1);
  // los moldes: el que toca se llena, brilla, se enfría y suelta su barra, que salta a la pila
  for (let k = 0; k < n; k++) { const [x, y] = a_PILA(k); a_barra(R, x, y, 34, t, { alto: 8, brillo: k > n - 3 ? 0.8 : 0.3, ang: (h(k, 1, 751) - 0.5) * 0.06, sombra: k < 2 ? 0 : 1 }); } if (n > 0 || f > 0.6) a_sombraDe(R, 258, 160, 42, 2, 0.4);
  a_MOL.forEach(([x, y], k) => { const q = ((n - k) % 6 + 6) % 6, llena = n < 14 && q === 0 ? a_suave(0, 0.42, f) : 0, quieta = n < 14 && q === 5 && f < 0.7 ? 0.4 : 0; if (llena > 0 && f < 0.62) { for (let j = -1; j <= 1; j++) for (let i = -11; i <= -11 + 22 * llena; i++) R.pset(x + i, y + j, a_oroLiquido(x + i, y + j, t, f > 0.46 ? 0.6 : 0.1)); a_luz(R, x, y - 2, 24, 13, C.fuegoL, 0.5 * llena * (1 - a_suave(0.46, 0.62, f))); if (f < 0.4) a_chispas(R, t, x - 11 + 22 * llena, y - 1, 6, 12, k); } else if (quieta) for (let j = -1; j <= 1; j++) for (let i = -11; i <= 11; i++) if (h(i, j + Math.floor(t * 3), 752) < 0.2) R.pset(x + i, y + j, C.brasa); });
  if (n < 14 && f > 0.6) { const [x0, y0] = a_MOL[n % 6], [x1, y1] = a_PILA(n), u = (f - 0.6) / 0.4, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u - Math.sin(u * Math.PI) * 15; a_barra(R, x, y, 28 + u * 6, t, { alto: 8, brillo: 1, ang: Math.sin(u * Math.PI) * -0.5, sombra: 0 }); }
  const k = Math.floor(t * 1.1) % 5; a_brilla(R, [36, 62, 153, 166, 250][k], [140, 132, 126, 124, 150][k], Math.sin((t * 1.1 % 1) * Math.PI));
}

// EL PATIO AL ATARDECER, con la mesa de piedra de los moldes
function a_barras(R, t, o) {
  const { rect, pset } = R, B = R.buf; a_cieloP(R, t, 56, 'tarde');
  { const sx = 128, sy = 47; a_luz(R, sx, sy, 70, 40, hex('#ffe0a0'), 0.8, 0, 56); R.disco(sx, sy, 9, hex('#fff0c0')); R.disco(sx, sy, 7.4, hex('#fffbe8')); for (let y = 41; y < 56; y += 3) for (let x = sx - 14; x < sx + 14; x++) if (Math.sin(x * 0.4 + y + t * 0.4) > 0.1) pset(x, y, z_mez(R.pget(x, y), hex('#f09058'), 0.6)); }
  a_humo(R, t, 196, 18, 18, { n: 6, c: hex('#b87088'), c2: hex('#fcc8a0'), f: 0.5, vx: 22, r: 2, v: 0.08 });
  a_pega(R, a_bufer(R, 'barras', () => a_barrasFijo(R))); a_cortina(R, 116, 74, 9, 30, t, 1); a_cortina(R, 265, 74, 11, 30, t, 4);
  for (const [v, k, y, op] of [[6, 40, 113, { carga: 1 }], [-5, 210, 116, { tela: '#f0d0b8', falda: 1 }], [4.4, 300, 119, { tela: '#d8c0b0' }]]) a_mini(R, (((t * v + k) % 370) + 370) % 370 - 25, y, t, Math.sign(v), op);
  for (const [x, yb, r] of [[60, 124, 16], [296, 122, 15]]) a_repone(R, 'barras', x, yb, r);
  const so = (k) => a_suave(0.15, 0.5, Math.sin(t * 1.5 + k) * 0.5 + 0.5); a_hornoVivo(R, 60, 124, 16, t, 1, so(1)); a_hornoVivo(R, 296, 122, 15, t, 3, so(3)); a_soplador(R, 84, 126, t, -1, so(1), '#e8c8a8'); a_soplador(R, 271, 124, t, 1, so(3), '#d0c0c0');
  // la esquina del toldo, en primer término arriba, con su fleco
  for (let x = 0; x < 118; x++) { const b = Math.round(27 - x * 0.09 + Math.sin(x * 0.08 + t * 0.9) * 1.4), a = Math.max(0, (x - 92) * 0.9); for (let y = Math.round(a); y < b; y++) pset(x, y, a_rampa([hex('#3a2030'), hex('#54303a'), hex('#744644'), hex('#94604c')], 0.36 + ((Math.floor(x / 4) + Math.floor(y / 3)) % 2 ? 0.18 : -0.1) + y / 120, x, y, 0.5)); if (a < b) { for (let y = b; y < b + 3; y++) pset(x, y, y === b ? hex('#c0483a') : hex('#7e2a30')); if (x % 3) for (let y = b + 3; y < b + 6 + (x % 2); y++) pset(x, y, hex('#a8744c')); } }
  for (let k = 0; k < 14; k++) { const u = (t * 0.05 + h(k, 1, 753)) % 1; if (Math.sin(t * 2 + k * 1.7) > 0) a_mz(R, 20 + h(k, 2, 753) * 280 + Math.sin(t * 0.7 + k) * 5, 146 - u * 70, hex('#ffe0a0'), 0.8); }
  a_barrasMesa(R, t, o); a_FOTO ??= new Uint32Array(320 * 180); a_FOTO.set(B);
  const bar = a_lim(o.barras ?? 0, 0, 14); return { suelo: 152, quienes: [92, 190], libre: [90, 222], escala: 2, mesa: [142, 164], joyas: [50, 156], moldes: a_MOL, caja: [124, 116, 190, 147], pila: a_PILA(Math.min(13, Math.floor(bar))), salta: 0.6, fondoSuelo: 134 };
}

// lo de delante: el sol bajo en el canto de quienes trabajan, y la mesa, que los tapa de la cintura para abajo
function a_barrasDelante(R, t, o) { a_alumbra(R, 128, 2, hex('#ffd890'), hex('#f09058'), 0.36, 80, 160); a_barrasMesa(R, t, o); }

// lo que se apoya en el suelo de cada vista [x0, y0, x1, y1, nombre], con y1 en la fila donde pisa (no van ni lo que se pisa ni lo que pinta la parte de delante)
const a_BASES = {
  'montana general': [], 'metamorfosis general': [], 'tres general': [],
  'fragua general': [[6, 40, 87, 162, 'el horno de ladrillo'], [267, 127, 305, 162, 'el yunque'], [52, 163, 73, 174, 'el gato']],
  'patio general': [[7, 95, 43, 121, 'el horno de la izquierda'], [79, 95, 101, 111, 'el horno del fondo'], [284, 95, 316, 119, 'el horno de la derecha'], [200, 95, 221, 107, 'las ollas'], [97, 63, 100, 127, 'el poste izquierdo del toldo'], [220, 63, 223, 127, 'el poste derecho del toldo'], [18, 122, 74, 153, 'el montón de las plumas'], [228, 110, 299, 155, 'el montón de oro']],
  'crisol general': [[108, 76, 212, 152, 'el crisol']],
  'barras general': [[44, 100, 76, 124, 'el horno de la izquierda'], [281, 100, 311, 122, 'el horno de la derecha'], [173, 100, 206, 114, 'las ollas']],
};

// a_apunta: apunta con R.base lo que se apoya en el suelo de la vista v (lo mira el aviso PIES)
const a_apunta = (R, v) => { for (const b of a_BASES[v] ?? []) R.base(...b); };

const D_FOTO = new Uint32Array(57600);

const d_vista = (o) => { const e = D_VISTAS[o.encuadre] ? o.encuadre : 'pared'; return [e, D_VISTAS[e][o.camara] ? o.camara : 'general']; };

const D_VISTAS = { pared: { general: (R, t, o) => d_paredG(R, t, o), cerca: (R, t, o) => d_paredC(R, t, o) }, borde: { general: (R, t, o) => d_borde(R, t, o) }, tapia: { general: (R, t, o) => d_tapiaG(R, t, o), cerca: (R, t, o) => d_tapiaC(R, t, o) }, hueco: { general: (R, t, o) => d_hueco(R, t, o) } };

const D_DELANTE = { pared: { general: (R) => d_paredGD(R), cerca: (R, t) => d_paredCD(R, t) }, tapia: { general: (R, t, o) => d_tapiaGD(R, t, o), cerca: (R, t, o) => d_tapiaCD(R, t, o) }, hueco: { general: (R, t, o) => d_huecoD(R, t, o) } };

const d_BASES = {
  'pared general': [[50, 136, 67, 149, 'el cántaro'], [81, 98, 107, 146, 'los petates enrollados'], [212, 118, 237, 150, 'el brasero'], [236, 122, 267, 151, 'el baúl']],
  'pared cerca': [[38, 142, 97, 173, 'la caja de herramientas'], [234, 118, 259, 150, 'el brasero']],
  'borde general': [],
  // de noche, solo el pie de cada cosa: la luz que se echa sobre los personajes cambia sus colores y el aviso los daría por tapados
  'tapia general': [[50, 143, 67, 149, 'el cántaro'], [81, 140, 107, 146, 'los petates enrollados'], [174, 150, 194, 156, 'la lámpara'], [211, 145, 238, 151, 'la escalera y el brasero'], [236, 146, 266, 153, 'la artesa']],
  'tapia cerca': [[82, 146, 124, 152, 'las lanzas y la rodela'], [24, 160, 87, 167, 'el que duerme']],
  'hueco general': [[41, 150, 64, 157, 'el cántaro'], [50, 162, 70, 168, 'la lámpara'], [86, 148, 101, 154, 'el pico'], [255, 147, 281, 154, 'los petates enrollados']],
};

const d_ri = Math.round, d_lim = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v), d_tr = (v, a, b) => d_lim((v - a) / (b - a)), d_sua = (u) => u * u * (3 - 2 * u), d_mod = (a, n) => ((a % n) + n) % n;

// d_por: un color multiplicado por (r, g, b), para lo que se oscurece o se tiñe; d_suma: un color más otro × f (luz que se suma)
const d_por = (c, r, g = r, b = r) => (0xff000000 | (Math.min(255, ((c >>> 16) & 255) * b) << 16) | (Math.min(255, ((c >>> 8) & 255) * g) << 8) | Math.min(255, (c & 255) * r)) >>> 0;

const d_suma = (c, k, f) => (0xff000000 | (Math.min(255, ((c >>> 16) & 255) + ((k >>> 16) & 255) * f) << 16) | (Math.min(255, ((c >>> 8) & 255) + ((k >>> 8) & 255) * f) << 8) | Math.min(255, (c & 255) + (k & 255) * f)) >>> 0;

const d_K = hex('#1a1424');

// las rampas del salón, de la sombra al brillo: cal, zócalo rojo, cedro, suelo bruñido, petate, piedra gris, tezontle (la piedra roja y porosa de la ciudad), mezcla fresca y oro
const d_ram = (...cs) => cs.map(hex);

const D_CALR = d_ram('#6a5c50', '#82725f', '#9a8a74', '#b0a088', '#c4b49a', '#d2c4aa', '#ddd0b9', '#e6dbc6', '#ede4d0', '#f2ead8', '#f7f0e0', '#fbf5e8'), D_ROJ = d_ram('#4a1614', '#641c1a', '#7e2420', '#9a2e24', '#b03828', '#c2412e', '#d2573e', '#e8705a');

const D_CED = d_ram('#24130c', '#341c12', '#4a2a1a', '#5f3720', '#784628', '#945a34', '#b07444'), D_SUE = d_ram('#3e1c18', '#542822', '#6c352a', '#844434', '#9a5540', '#b06a50', '#c88668'), D_PET = d_ram('#5e451f', '#8a6a32', '#a4803e', '#bf9a50', '#d8b46c', '#eacf92');

const D_PIE = d_ram('#2e2824', '#4a4038', '#625648', '#766a5c', '#8e8272', '#a89a88', '#cabdaa'), D_TEZ = d_ram('#341816', '#54261f', '#70352a', '#8a4636', '#a45a46', '#bc745c'), D_MEZ = d_ram('#50443a', '#6e6052', '#8a7a68', '#a59482', '#bcab95', '#d2c2a8'), D_OROR = d_ram('#4a280e', '#7a4614', '#a0621a', '#c47e1e', '#e09e2a', '#f6bc36', '#ffd258', '#ffe07a', '#fff6c0');

// d_tono: el tono v (0–1) de una rampa, tramado
const d_tono = (P, v, x, y) => { const i = Math.floor(v * (P.length - 1) + z_bay(x, y)); return P[i < 0 ? 0 : i >= P.length ? P.length - 1 : i]; };

// d_um: ruido suave (una tabla de azar de 256 × 256 interpolada); d_fbm: tres octavas
const D_AZAR = Float32Array.from({ length: 65536 }, (_, i) => h(i & 255, i >> 8, 631)), d_az = (x, y) => D_AZAR[((y & 255) << 8) | (x & 255)];

const d_um = (x, y) => { const X = Math.floor(x), Y = Math.floor(y), u = d_sua(x - X), v = d_sua(y - Y), a = d_az(X, Y), b = d_az(X + 1, Y), c = d_az(X, Y + 1), d = d_az(X + 1, Y + 1); return a + (b - a) * u + (c - a + (a - b - c + d) * u) * v; };

const d_fbm = (x, y) => d_um(x, y) * 0.55 + d_um(x * 2.1 + 17, y * 2.1 + 5) * 0.3 + d_um(x * 4.3 + 3, y * 4.3 + 41) * 0.15;

// d_fijo: un búfer que se pinta una vez; d_mapa: una tabla de 320 × 180 (una luz, una distancia) que se calcula una vez
const D_BUF = new Map(), d_fijo = (R, k, pinta) => { let b = D_BUF.get(k); if (!b) { b = R.nuevo(); const prev = R.usar(b); R.recorte(null); pinta(b); R.usar(prev); D_BUF.set(k, b); } return b; };

const d_mapa = (k, f) => { let m = D_BUF.get(k); if (!m) { m = new Float32Array(57600); for (let y = 0, i = 0; y < 180; y++) for (let x = 0; x < 320; x++, i++) m[i] = f(x, y); D_BUF.set(k, m); } return m; };

const D_TRAMA = Float32Array.from({ length: 57600 }, (_, i) => z_bay(i % 320, (i / 320) | 0));

// d_luz: pinta en el cuadro el dibujo alb (sus colores a plena luz; los píxeles a 0 se dejan como estén) con la luz de fondo amb [r, g, b] y las luces L = [[mapa, [r, g, b], fuerza], …], que caen a escalones tramados
function d_luz(R, alb, amb, L, N = 10) {
  const B = R.buf, n = L.length;
  for (let i = 0; i < 57600; i++) {
    const c = alb[i]; if (!c) continue;
    let r = amb[0], g = amb[1], b = amb[2];
    for (let k = 0; k < n; k++) { const l = L[k], v = Math.floor(l[0][i] * l[2] * N + D_TRAMA[i]) / N; if (v > 0) { r += v * l[1][0]; g += v * l[1][1]; b += v * l[1][2]; } }
    const cr = (c & 255) * r, cg = ((c >>> 8) & 255) * g, cb = ((c >>> 16) & 255) * b;
    B[i] = (0xff000000 | ((cb > 255 ? 255 : cb) << 16) | ((cg > 255 ? 255 : cg) << 8) | (cr > 255 ? 255 : cr)) >>> 0;
  }
}

// d_foco: el mapa de una luz de radio r con su centro en (x, y); al: cuánto se aplasta en vertical
const d_foco = (k, cx, cy, r, al = 1, pot = 1.6) => d_mapa(k, (x, y) => Math.pow(Math.max(0, 1 - Math.hypot(x - cx, (y - cy) / al) / r), pot));

// d_vela_: el parpadeo de una llama (0,75–1,13), sin saltos
const d_vela_ = (t, k = 0) => 0.94 + Math.sin(t * 8.3 + k) * 0.07 + Math.sin(t * 13.1 + k * 2.3) * 0.05 + Math.sin(t * 2.9 + k) * 0.07;

// d_cal: EL RELIEVE DE LA CAL, una tabla de 1024 × 256 con los pases de llana en arco (cada uno deja su reborde), las cerdas de la brocha, los picotazos y los bultitos. Es la misma pared en todas las vistas: cambia la luz
const D_CW = 1024, D_CH = 256; let D_CAL = null;

// d_cal: devuelve esa tabla (la hace una vez)
function d_cal() {
  if (D_CAL) return D_CAL;
  const A = D_CAL = new Float32Array(D_CW * D_CH), mas = (x, y, v) => { x = d_ri(x); y = d_ri(y); if (x >= 0 && y >= 0 && x < D_CW && y < D_CH) A[y * D_CW + x] += v; };
  for (let y = 0; y < D_CH; y++) for (let x = 0; x < D_CW; x++) A[y * D_CW + x] = d_fbm(x / 38, y / 30) * 5 + d_um(x / 3.1, y / 2.3) * 0.5;
  for (let k = 0; k < 420; k++) {
    const r = 26 + h(k, 1, 632) * 70, cx = h(k, 2, 632) * D_CW, cy = h(k, 3, 632) * D_CH + r * (h(k, 4, 632) < 0.7 ? 0.8 : -0.8), a0 = (h(k, 5, 632) < 0.5 ? -Math.PI / 2 : Math.PI / 2) + (h(k, 6, 632) - 0.5) * 1.6, ab = 0.5 + h(k, 7, 632) * 0.8, w = 5 + h(k, 8, 632) * 8, f = 0.7 + h(k, 9, 632) * 0.8, n = Math.ceil(r * ab * 1.3);
    for (let i = 0; i <= n; i++) { const u = i / n, a = a0 + (u - 0.5) * ab, pu = Math.min(1, Math.sin(u * Math.PI) * 1.8); for (let s = -w; s <= w; s += 0.8) mas(cx + Math.cos(a) * (r + s), cy + Math.sin(a) * (r + s), pu * f * ((s / w) * 0.75 + (d_az(d_ri(s * 1.3) + k * 7, k) - 0.5) * 0.34)); }
  }
  for (let k = 0; k < 900; k++) { const x = h(k, 1, 633) * D_CW, y = h(k, 2, 633) * D_CH, v = h(k, 3, 633) < 0.6 ? -1.7 : 1.3; mas(x, y, v); if (h(k, 4, 633) < 0.4) { mas(x + 1, y, v * 0.8); mas(x, y + 1, v * 0.6); } }
  return A;
}

// d_rel: cuánta luz rasante (de la izquierda y de arriba) recibe la cal en (tx, ty): −0,5 … 0,5
const d_rel = (tx, ty) => { const A = d_cal(), x = d_mod(d_ri(tx), D_CW - 2) + 1, y = d_mod(d_ri(ty), D_CH - 2) + 1, i = y * D_CW + x; return d_lim((A[i] - A[i - 1]) * 0.16 + (A[i] - A[i - D_CW]) * 0.1, -0.5, 0.5); };

// d_puerta: LA PUERTA TAPADA, SIEMPRE LA MISMA, en las medidas de la pared (las de la cámara general): el vano, x 150–200, y 62–142, y su dintel de madera, x 144–206, y 55–62. Devuelve [distancia al contorno, dentro o no]
const d_seg = (px, py, ax, ay, bx, by) => { const dx = bx - ax, dy = by - ay, u = d_lim(((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)); return Math.hypot(px - ax - dx * u, py - ay - dy * u); };

const D_CONTORNO = [[150, 142], [150, 62], [144, 62], [144, 55], [206, 55], [206, 62], [200, 62], [200, 142]];

const d_puerta = (U, V) => { let d = 99; for (let k = 0; k < 7; k++) d = Math.min(d, d_seg(U, V, ...D_CONTORNO[k], ...D_CONTORNO[k + 1])); return [d, (U > 150 && U < 200 && V > 62) || (U > 144 && U < 206 && V > 55 && V < 62)]; };

// d_GRECA: la greca escalonada (12 × 9), la de los pilares y las telas
const D_GRECA = ['#...........', '##..#######.', '###.#.....#.', '####..###.#.', '#####...#.#.', '#########.#.', '..........#.', '###########.', '............'], d_greca = (u, v) => D_GRECA[d_mod(Math.floor(v), 9)][d_mod(Math.floor(u), 12)] === '#';

// d_pared: el color de la pared en (U, V), en las medidas de la cámara general (V 36, el techo; 142, el suelo): la franja roja con discos, la cal, la raya y el zócalo rojo gastado. (tx, ty): dónde se lee el relieve; am: cuánto se marca
function d_pared(U, V, x, y, tx, ty, am = 1) {
  const r = d_rel(tx, ty) * am, m = d_fbm(tx / 52 + 3, ty / 34 + 9) - 0.5;
  if (V < 47) { const a = V - 36, u = d_mod(U, 13) - 6.5, d = Math.hypot(u, a - 5.3); if (a < 1.4 || a > 9.4) return d_tono(D_CALR, (a > 9.4 ? 0.5 : 0.3) + r, x, y); if (d < 1.2) return d_tono(D_ROJ, 0.5, x, y); if (d < 3.7) return d_tono(D_CALR, 0.74 + r - (a > 6 ? 0.16 : 0), x, y); return d_tono(D_ROJ, 0.48 + r * 1.2 + m * 0.5 - (a < 3 ? 0.2 : 0), x, y); }
  if (V >= 116.4 && V < 118) return d_tono(D_ROJ, 0.42 + r + m, x, y);
  if (V >= 120) { const roce = V > 134 ? (V - 134) * 0.028 * d_um(tx / 7, ty / 5) : 0, sal = d_um(tx / 2.6 + 60, ty / 2.2) > 0.86 && d_um(tx / 22, ty / 16 + 50) > 0.52; if (sal) return d_tono(D_CALR, 0.36 + r, x, y); return d_tono(D_ROJ, 0.62 + r * 1.3 + m * 0.55 - roce * 1.6 - (V < 121.4 ? -0.2 : 0), x, y); }
  // la cal: manchas anchas de humedad, chorretones muy suaves y el relieve
  const chor = Math.max(0, d_um(tx / 5, 7.3) - 0.72) * d_tr(V, 48, 80) * (1 - d_tr(V, 80, 112)) * 0.5;
  return d_tono(D_CALR, 0.79 + r * 1.1 + m * 0.34 - chor, x, y);
}

// d_mancha: la sombra ovalada pegada al suelo (o en la pared), tramada en el borde
const d_mancha = (R, cx, cy, rx, ry, a = 0.42) => { for (let j = -Math.ceil(ry); j <= ry; j++) for (let i = -Math.ceil(rx); i <= rx; i++) { const d = (i / rx) ** 2 + (j / ry) ** 2; if (d <= 1) { const X = d_ri(cx + i), Y = d_ri(cy + j), c = R.pget(X, Y); if (c && (1 - d) * 1.8 > z_bay(X, Y)) R.pset(X, Y, z_mez(c, d_K, a)); } } };

// d_pilar: UN PILAR PINTADO de sección cuadrada, de (x0, y0) a (x1, y1) con y1 donde pisa: basa, cinta de greca, rayas y capitel. e: la escala del dibujo; o.luz: el lado de la luz (−1 izquierda)
function d_pilar(R, x0, y0, x1, y1, e = 1, o = {}) {
  const w = x1 - x0, al = y1 - y0, lz = o.luz ?? -1, lado = Math.max(2, d_ri(w * 0.2));
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const u = x - x0, v = y1 - y, canto = lz < 0 ? x1 - x < lado : u < lado, r = d_rel(x * 1.3 + 300, y + x0) * 0.9, m = (d_fbm(x / 14 + x0, y / 11) - 0.5) * 0.4, so = canto ? -0.24 : (lz < 0 ? u : w - u) < e * 1.2 ? 0.14 : 0, q = Math.floor((u - (lz > 0 ? lado : 0)) / e), g = Math.floor(v / e);
    let c;
    if (v < 7 * e || al - v < 8 * e) c = d_tono(D_CALR, 0.52 + r + m + so - (g === 6 || v < e || Math.floor((al - v) / e) === 7 ? 0.26 : 0), x, y);
    else if (v < 30 * e) c = d_tono(D_ROJ, 0.58 + r + m + so - (g === 29 ? 0.3 : 0), x, y);
    else if (g >= 33 && g < 45) { const b = g === 33 || g === 44; c = b ? d_tono(D_ROJ, 0.4 + so, x, y) : d_greca(q + 1, 43 - g) ? z_mez(C.azulM, C.azulMS, d_lim(0.3 - so - r * 2 + (z_bay(x, y) - 0.5) * 0.3)) : d_tono(D_CALR, 0.8 + r + m + so, x, y); }
    else if (g === 48 || g === 49 || g === 53) c = d_tono(D_ROJ, 0.56 + so + r, x, y);
    else c = d_tono(D_CALR, 0.78 + r + m + so, x, y);
    R.pset(x, y, c);
  }
  for (let y = y0; y <= y1; y++) { R.pset(x0 - 1, y, d_K); R.pset(x1 + 1, y, d_K); }
  // el capitel y la basa salen un poco a los lados
  for (const [a, b] of [[y0, y0 + 5 * e], [y1 - 5 * e, y1]]) { for (let y = a; y <= b; y++) for (const x of [x0 - 1, x0 - 2, x1 + 1, x1 + 2]) R.pset(x, y, d_tono(D_CALR, x < x0 ? 0.62 : 0.24, x, y)); R.linea(x0 - 3, a, x0 - 3, b, d_K); R.linea(x1 + 3, a, x1 + 3, b, d_K); }
  R.linea(x0 - 2, y1 - 5 * e - 1, x1 + 2, y1 - 5 * e - 1, D_CALR[7]); R.linea(x0 - 2, y1 + 1, x1 + 2, y1 + 1, d_K);
}

// d_petates: PETATES ENROLLADOS de pie contra la pared, con sus cuerdas; (x, y): el centro y el suelo
function d_petates(R, x, y) {
  d_mancha(R, x + 5, y, 15, 3, 0.5);
  for (const [dx, al, inc, w] of [[7, 40, 0.1, 4], [-5, 46, -0.05, 4.4], [1, 34, 0.03, 4.8]]) for (let j = 0; j <= al; j++) { const cx = x + dx + inc * j, yy = y - j; for (let i = -Math.ceil(w) - 1; i <= Math.ceil(w) + 1; i++) { const q = i / w, X = d_ri(cx + i); if (Math.abs(q) > 1.24) continue; if (Math.abs(q) > 1) { R.pset(X, yy, d_K); continue; } const cu = Math.abs(j - al * 0.28) < 1 || Math.abs(j - al * 0.72) < 1; R.pset(X, yy, cu ? d_tono(D_ROJ, 0.55 - q * 0.3, X, yy) : d_tono(D_PET, 0.62 - q * 0.42 + (((j + Math.floor(i / 2) * 2) % 4) < 2 ? 0.1 : -0.1), X, yy)); } if (j === al) for (let i = -4; i <= 4; i++) { const X = d_ri(cx + i); R.pset(X, yy - 1, d_K); R.pset(X, yy, Math.abs(i) % 2 ? D_PET[1] : D_PET[4]); } }
}

// d_brasero: EL BRASERO DE BARRO (22 × 28), de cintura estrecha, con picos y una cinta pintada; o.brasa 0–1. (x, y): el centro y el suelo. El humo, aparte (d_humo)
function d_brasero(R, x, y, t, o = {}) {
  const P = d_ram('#4a2418', '#6e3824', '#94502f', '#b86c40', '#d88e58'), an = (j) => (j < 10 ? 9 - j * 0.45 : j < 15 ? 5 : 5 + (j - 14) * 0.62);
  if (!o.vivo) { d_mancha(R, x + 4, y, 15, 3, 0.5); for (let j = 0; j <= 25; j++) { const w = an(j); for (let i = -Math.ceil(w) - 1; i <= Math.ceil(w) + 1; i++) { const q = i / w, X = x + i, Y = y - j; if (Math.abs(i) > w + 0.9) continue; R.pset(X, Y, Math.abs(i) > w - 0.1 ? d_K : j === 13 || j === 14 ? (Math.abs(i) % 3 ? C.azulM : C.cal) : j > 17 && j < 22 ? ((i + 40 + (j % 2)) % 5 < 2 ? C.cal : d_tono(D_ROJ, 0.6 - q * 0.3, X, Y)) : d_tono(P, 0.56 - q * 0.34 + (d_az(X * 3, Y) - 0.5) * 0.18, X, Y)); } }
    for (const [i, j] of [[-11, 21], [11, 21], [-9, 3], [9, 3]]) { R.pset(x + i, y - j, P[3]); R.pset(x + i, y - j - 1, d_K); R.pset(x + i, y - j + 1, d_K); }
    R.linea(x - 12, y - 26, x + 12, y - 26, d_K); R.linea(x - 11, y - 25, x + 11, y - 25, P[4]); return; }
  const f = o.brasa ?? 1;   // lo vivo: las brasas que laten y las lenguas de fuego
  for (let i = -9; i <= 9; i++) { const v = d_um(i * 0.7 + 5, t * 1.7 + 30), Y = y - 27 - (h(i, 3, 634) < 0.4 ? 1 : 0); R.pset(x + i, Y, v * f > 0.6 ? C.fuegoL : v * f > 0.4 ? C.fuego : C.brasa); if (Math.abs(i) < 8) R.pset(x + i, Y - 1, v > 0.55 ? C.brasa : D_CED[1]); }
  for (let i = -7; i <= 7; i++) { const al = (3.2 + 8 * d_um(i * 0.42 + 9, t * 2.6) * (1 - (i / 9) ** 2)) * f, s = Math.sin(t * 5 + i * 0.5) * 0.12; for (let j = 0; j < al; j++) { const u = j / al; R.pset(d_ri(x + i * (1 - u * 0.3) + s * j), y - 28 - j, u < 0.28 && Math.abs(i) < 5 ? C.oroLL : u < 0.55 ? C.fuegoL : u < 0.85 ? C.fuego : C.brasa); } }
}

// d_humo: un hilo de humo que sube de (x, y), se tuerce y se deshace; al: hasta dónde sube; col, su color; f, su fuerza; v: la corriente (−1 a la izquierda … 1)
function d_humo(R, x, y, t, o = {}) {
  const al = o.al ?? 70, n = o.n ?? 26, col = o.col ?? hex('#d8d4cc'), f = o.f ?? 0.4;
  for (let k = 0; k < n; k++) { const u = d_mod(t * (o.vel ?? 0.16) + k / n, 1), yy = y - u * al, xx = x + Math.sin(u * 7 - t * 0.9) * (1 + u * 7) + Math.sin(u * 15 + t * 1.3 + k) * u * 2 + (o.v ?? 0.3) * u * u * 26, r = 0.8 + u * 4.2; for (let j = -Math.ceil(r); j <= r; j++) for (let i = -Math.ceil(r); i <= r; i++) { const d = Math.hypot(i, j) / r; if (d > 1) continue; const X = d_ri(xx + i), Y = d_ri(yy + j), a = f * (1 - u) * (1 - d * 0.6) * Math.min(1, u * 8); if (a > 0.05 + z_bay(X, Y) * 0.16) R.pset(X, Y, z_mez(R.pget(X, Y), col, a * 0.5)); } }
}

// d_motas: motas de polvo que flotan en la luz, dentro de la caja [x0, y0, x1, y1]; sube: a dónde van
function d_motas(R, t, [x0, y0, x1, y1], n, col, o = {}) {
  for (let k = 0; k < n; k++) { const w = x1 - x0, al = y1 - y0, x = x0 + d_mod(h(k, 1, 635) * w + t * (o.vx ?? 2) * (0.4 + h(k, 2, 635)) + Math.sin(t * 0.7 + k) * 4, w), y = y0 + d_mod(h(k, 3, 635) * al + t * (o.vy ?? -1.6) * (0.4 + h(k, 4, 635)) + Math.sin(t * 0.9 + k * 2) * 2, al), v = 0.5 + 0.5 * Math.sin(t * (1 + h(k, 5, 635) * 2) + k * 1.7); if (o.si && !o.si(x, y)) continue; if (v > 0.35) { const X = d_ri(x), Y = d_ri(y); R.pset(X, Y, z_mez(R.pget(X, Y), col, v * (o.f ?? 0.8))); if (o.gordas && k % 6 === 0 && v > 0.8) for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) R.pset(X + i, Y + j, z_mez(R.pget(X + i, Y + j), col, 0.4)); } }
}

// d_mantaC: el color de una manta de algodón de w × al en el punto (x, v), con pl, la luz del pliegue; k: el dibujo (0 roja, 1 azul)
function d_mantaC(x, v, w, al, pl, k, X, Y) {
  const C1 = k ? C.azulM : C.rojo, C2 = k ? C.azulMS : C.rojoS, ro = z_mez(C1, C2, d_lim(0.32 - pl * 2.4)), bl = d_tono(D_CALR, 0.82 + pl + (d_az(d_ri(x) * 5, d_ri(v) * 3) - 0.5) * 0.06, X, Y);
  if (v > al - 4) return Math.floor(x) % 3 === 0 ? ro : bl;
  if (v < 4 || (v > al - 8 && v < al - 5)) return ro; if (v >= 7 && v < 16) return d_greca(x, v - 7) ? ro : bl; if (v >= al - 20 && v < al - 11) return d_greca(w - x, v - al + 20) ? ro : bl;
  const u = Math.abs(x - w / 2), q = Math.abs(v - (al - 5) / 2) * 1.1, d = u + q; return d < 3 ? C.calL : d < 6 ? z_mez(C.oro, C.oroS, d_lim(0.3 - pl * 2)) : d < 8 ? ro : d > 9.5 && d < 11.5 && q < 9 ? z_mez(C.jade, C.jadeS, d_lim(0.4 - pl * 2)) : bl;
}

// d_manta: UNA MANTA COLGADA de su palo, de (x0, y0), w × al; se mece por abajo y hace pliegues
function d_manta(R, x0, y0, w, al, t, k = 0) {
  R.linea(x0 - 4, y0 - 1, x0 + w + 4, y0 - 1, D_CED[5]); R.linea(x0 - 4, y0, x0 + w + 4, y0, D_CED[2]); R.pset(x0 - 5, y0 - 1, d_K); R.pset(x0 + w + 5, y0 - 1, d_K);
  for (let x = 0; x <= w; x++) { const fin = al + d_ri(Math.sin(x * 0.3 + t * 1.2) * 1.2); for (let y = 1; y <= fin; y++) { const dx = d_ri(Math.sin(t * 1.1 + y * 0.05) * (y / al) * 1.6), X = x0 + x + dx, Y = y0 + y, pl = Math.sin(x * 0.55 + Math.sin(t * 1.2) * 0.5 + y * 0.012) * 0.16 * (0.4 + y / al); R.pset(X, Y, x === 0 || x === w || y === fin ? d_K : d_mantaC(x, y, w, fin, pl, k, X, Y)); } }
}

// d_guacamaya: UNA GUACAMAYA en su aro, que cuelga de la viga (x, y: de donde cuelga; L: el largo de la cuerda). Se mece, gira la cabeza, abre un ala
function d_guacamaya(R, x, y, L, t) {
  const a = Math.sin(t * 1.25) * 0.07, cx = x + Math.sin(a) * L, cy = y + Math.cos(a) * L, X = d_ri(cx), Y = d_ri(cy);
  R.linea(x, y, X, Y - 9, D_PET[1]); for (let k = 0; k < 40; k++) { const q = k / 40 * Math.PI * 2, px = d_ri(X + Math.cos(q) * 9), py = d_ri(Y + Math.sin(q) * 9); R.pset(px, py, q > Math.PI ? D_CED[5] : D_CED[3]); }
  const mira = Math.floor(t * 0.55) % 3 === 1 ? -1 : 1, ala = d_tr(Math.sin(t * 0.8 - 1), 0.72, 0.95), p = (i, j, c) => R.pset(X + i * 1, Y + j, c), RO = hex('#d8342c'), RS = hex('#9a2024'), AM = C.oro, AZ = C.azulM;
  const G = ['....kkk....', '...krrrk...', '..krrrrrk..', '..krrrrrk..', '..krrrrrRk.', '..kyrrrrRk.', '..kybrrRRk.', '..kbbbrRk..', '...kbbrRk..', '...kbkrRk..', '....kbkRk..', '....kbkRk..', '....kbkRk..', '.....kkRk..', '......kRk..', '.......k...'], cc = { k: d_K, r: RO, R: RS, y: AM, b: AZ };
  G.forEach((f, j) => { for (let i = 0; i < 11; i++) if (cc[f[i]]) p(i - 5, j - 5, cc[f[i]]); });
  // la cabeza, con la cara blanca y el pico
  const hx = mira > 0 ? 1 : -1; for (let j = -3; j <= 2; j++) for (let i = -3; i <= 3; i++) if (Math.hypot(i, j + 0.5) < 3.3) p(hx + i, j - 8, Math.hypot(i, j + 0.5) > 2.5 ? d_K : RO); p(hx + mira, -8, C.calL); p(hx + mira * 2, -8, C.calL); p(hx + mira, -9, (t % 3.1) < 0.12 ? C.calL : d_K); p(hx + mira * 3, -8, hex('#3a3440')); p(hx + mira * 4, -8, d_K); p(hx + mira * 3, -7, d_K); p(hx + mira * 3, -9, C.calL);
  if (ala > 0) for (let k = 0; k < 5; k++) { const l = d_ri(8 * ala) - Math.abs(k - 1); for (let i = 0; i < l; i++) p(-5 - i, -3 + k + d_ri(i * 0.25), i > l - 2 ? d_K : k < 1 ? RO : k < 3 ? AM : AZ); }
}

// d_colibri: UN COLIBRÍ que entra volando, se queda en el aire picando las flores de (x, y) y se va (cada 9 s)
function d_colibri(R, x, y, t) {
  const c = d_mod(t + 1.5, 9), en = d_sua(d_tr(c, 0, 1.4)), sa = d_sua(d_tr(c, 6.4, 7.6)); if (c > 7.6) return; const q = Math.floor(c * 0.9), fx = x + (h(q, 1, 636) - 0.5) * 14, X = d_ri(lerp(lerp(x - 120, fx, en), x + 90, sa) + Math.sin(t * 2.3) * 1.5), Y = d_ri(lerp(lerp(y - 6, y - 4, en), y - 44, sa) + Math.sin(t * 5) * 1.6), v = Math.floor(t * 22) % 2, p = (i, j, k) => R.pset(X + i, Y + j, k), V = hex('#1e8a5a'), L = hex('#5ae0a0');
  p(0, 0, V); p(1, 0, L); p(2, -1, V); p(3, -1, L); p(3, 0, C.rojo); p(2, 0, C.calL); p(1, 1, C.calS); p(-1, 1, V); p(-2, 2, V); p(-3, 2, d_K); p(4, -1, d_K); p(5, -1, d_K); p(6, 0, d_K);
  for (let k = 1; k < 5; k++) { const Yy = v ? -k : k * 0.5 + 0.5, a = d_ri(1 - k * 0.7), b = d_ri(Yy); R.pset(X + a, Y + b, z_mez(R.pget(X + a, Y + b), C.azulMS, 0.7)); R.pset(X + a + 1, Y + b, z_mez(R.pget(X + a + 1, Y + b), C.calL, 0.45)); }
}

// d_polillas: dos polillas que dan vueltas a una llama
function d_polillas(R, x, y, t, r = 15) { for (let k = 0; k < 3; k++) { const a = t * (2.3 + k * 0.7) + k * 2.4, X = d_ri(x + Math.cos(a) * r * (0.8 + 0.4 * Math.sin(t * 1.7 + k * 3))), Y = d_ri(y + Math.sin(a * 1.3) * r * 0.7), v = Math.floor(t * 12 + k) % 2, c = k % 2 ? hex('#e8d8b0') : hex('#c8b088'); R.pset(X, Y, d_por(c, 0.6)); R.pset(X - 1, Y - v, c); R.pset(X + 1, Y - v, c); if (v) { R.pset(X - 2, Y - 2, c); R.pset(X + 2, Y - 2, c); } } }

// d_gente: alguien pequeño y de lejos (12 px) que pasa con un canasto o un cántaro en la cabeza; (x, y): los pies; k: quién
function d_gente(R, x, y, t, k = 0, dir = 1, o = {}) {
  x = d_ri(x); const P = [['#f4ecd8', '#c8bca0', '#a82a3e'], ['#e8d8b0', '#b89a64', '#2c4a8c'], ['#d8604a', '#9a3a30', '#f6bc36']][k % 3].map(hex), pi = hex('#a86a44'), pa = Math.floor(t * 5 + k) % 2, b = pa ? 1 : 0, q = (i, j, c) => R.pset(x + i * dir, y + j - (j < -2 ? b : 0), c);
  for (let j = -12; j <= -10; j++) for (let i = -1; i <= 1; i++) q(i, j, i === -1 || j === -12 ? hex('#1c1418') : pi);
  for (let j = -9; j <= -3; j++) for (let i = -2; i <= 2; i++) if (Math.abs(i) < 2 || j > -8) q(i, j, i === -2 ? P[1] : j === -4 ? P[2] : P[0]);
  q(3, -7, pi); q(pa ? 1 : -1, -2, pi); q(pa ? -1 : 1, -2, pi); q(pa ? 2 : -1, -1, pi); q(pa ? -2 : 1, -1, pi); q(pa ? 2 : -1, 0, d_K); q(pa ? -2 : 1, 0, d_K);
  if (o.lanza) { for (let j = -17; j <= -1; j++) q(4, j, C.maderaS); q(4, -18, C.piedraL); q(4, -19, C.piedraL); } else { for (let i = -3; i <= 3; i++) { q(i, -13, C.petateS); q(i, -14, (i & 1) ? C.petate : C.petateS); } for (let i = -2; i <= 2; i++) q(i, -15, [C.rojo, C.verdeL, C.oro, C.rojoL, C.verde][i + 2]); }
}

// d_llama: una llama de (x, y) hacia arriba, de alto al, con su corazón claro y chispas
function d_llama(R, x, y, t, al = 12, k = 0) {
  for (let j = 0; j < al; j++) { const u = j / al, w = al * 0.3 * Math.pow(Math.sin(Math.min(1, u * 1.5 + 0.22) * Math.PI * 0.75), 1.1) * (1 - u * u) + 0.5, cx = x + Math.sin(t * 7 + k + u * 4) * u * al * 0.16 + Math.sin(t * 11 + u * 7 + k) * u * 0.8; for (let i = -Math.ceil(w); i <= w; i++) { const d = Math.abs(i) / w; if (d > 1) continue; R.pset(d_ri(cx + i), d_ri(y - j), d < 0.42 && u < 0.62 ? C.oroLL : d < 0.72 && u < 0.8 ? C.fuegoL : u > 0.86 ? C.brasa : C.fuego); } }
  for (let q = 0; q < 3; q++) { const u = d_mod(t * 0.9 + q * 0.37 + k * 0.1, 1); R.pset(d_ri(x + Math.sin(t * 3 + q * 4) * 3 * u + (q - 1) * 2), d_ri(y - al - u * al * 1.3), u < 0.5 ? C.fuegoL : C.brasa); }
}

// d_antorcha(R, x, y, t, o): UNA ANTORCHA DE OCOTE con su llama: (x, y), donde se agarra; o.ang: cuánto se inclina (0, derecha); o.s: tamaño (1 = 14 px de palo; con un chibi al doble, 2). Para que la lleve un personaje (en su .mano). Devuelve el centro de la llama
export function d_antorcha(R, x, y, t, o = {}) {
  const s = o.s ?? 1, a = o.ang ?? 0, sx = Math.sin(a), sy = -Math.cos(a), L = 14 * s, w = Math.max(1, d_ri(s));
  for (let k = -4 * s; k <= L; k++) for (let i = -w - 1; i <= w + 1; i++) { const X = d_ri(x + sx * k - sy * i * 0.9), Y = d_ri(y + sy * k + sx * i * 0.9), e = Math.abs(i) > w - (s > 1 ? 0 : 0.5); R.pset(X, Y, e ? d_K : k > L - 5 * s ? (d_ri(k) % 2 ? D_PET[2] : D_CED[2]) : i < 0 ? D_CED[5] : D_CED[3]); }
  const fx = x + sx * L, fy = y + sy * L; d_llama(R, fx, fy, t, 11 * s, x); return [d_ri(fx), d_ri(fy - 5 * s)];
}

// d_altar(R, x, y, t, o): EL ALTAR PLEGABLE que buscan dónde poner: una mesita de madera con mantel, y encima el retablillo de tres hojas con una cruz sencilla. (x, y): el centro y donde apoya. o.abre 0–1 (1): las dos hojas de los lados; o.ang: cuánto se
//   ladea cuando lo llevan en brazos (radianes, poco); o.s: tamaño (1 = 26 px de alto; con personajes al doble, 2); o.sombra true: su sombra en el suelo. Se pinta DESPUÉS de quien lo lleva por detrás y ANTES de quien va delante. Devuelve asas: los dos puntos de donde se coge
export function d_altar(R, x, y, t, o = {}) {
  const s = o.s ?? 1, ab = d_lim(o.abre ?? 1), g = o.ang ?? 0, cg = Math.cos(g), sg = Math.sin(g);
  if (o.sombra) d_mancha(R, x + 2 * s, y, 15 * s, 2.2 * s, 0.5);
  const M = D_CED, F = [[M[1]], [M[3], M[4], M[5]]];
  // p: un punto del dibujo (i, −13…13; j, 0 abajo … 27 arriba)
  const pinta = (i, j) => {
    const a = Math.abs(i);
    if (j < 11) {   // la mesita: patas, mantel con su puntilla y el tablero
      if (j >= 9) return a > 13 ? 0 : a > 12 || j === 10 ? d_K : C.calL;
      if (a > 12) return 0; if (a === 12) return d_K; if (j > 2) { const pl = Math.sin(i * 1.1) * 0.5; return j === 3 ? (a % 2 ? C.oro : C.calS) : j === 5 && a < 11 ? C.rojo : pl > 0.2 ? C.calL : pl < -0.25 ? C.calS : C.cal; }
      return a > 8 ? (a === 9 || j === 0 ? d_K : F[1][i < 0 ? 2 : 0]) : j === 2 ? M[1] : 0;
    }
    if (j > 21) return (a < 1.5 && j < 28) || (a < 3.5 && (j === 24 || j === 25)) ? ((a === 0 && j < 27) || (j === 25 && a < 3) ? C.oro : d_K) : 0;   // la cruz de arriba
    if (a <= 6) { const q = j === 11 || j === 21 || a === 6; return q ? d_K : a === 5 || j === 12 || j === 20 ? (i < 0 || j === 20 ? C.oroL : C.oroS) : (a === 0 && j > 12 && j < 20) || (j === 17 && a < 3) ? C.calL : i < 0 ? C.tapizL : C.tapiz; }   // la hoja del centro
    const w = 6 * ab; if (w < 1.5 || a > 6 + w + 0.5) return 0; const u = (a - 6) / w, bajo = 11 + (1 - ab) * u * 2, alto = 20 - (1 - ab) * u * 2 - (u > 0.5 ? 1 : 0);   // las dos hojas, que se abren
    if (j < bajo || j > alto) return 0; if (a >= 5.5 + w || j === d_ri(bajo) || j === d_ri(alto)) return d_K; return u > 0.65 || j <= bajo + 1 ? (i < 0 ? C.oroS : M[4]) : j > 15 ? (i < 0 ? hex('#4f86b0') : hex('#3a6a94')) : hex('#7a9a5a');
  };
  const r = Math.ceil(30 * s); for (let Y = -r; Y <= 4 * s; Y++) for (let X = -17 * s; X <= 17 * s; X++) { const u = (X * cg + (Y) * sg) / s, v = (-X * sg + Y * cg) / s, c = pinta(Math.round(u), -Math.floor(v)); if (c) R.pset(d_ri(x + X), d_ri(y + Y), c); }
  if (o.brillo !== false && Math.sin(t * 2.1) > 0.9) { const X = d_ri(x + 27 * s * sg), Y = d_ri(y - 26 * s * cg); R.pset(X, Y, C.oroLL); R.pset(X + 1, Y, C.oroL); R.pset(X - 1, Y, C.oroL); }
  const P = (i, j) => [d_ri(x + (i * cg + j * sg) * s), d_ri(y + (i * sg - j * cg) * s)]; return { asas: [P(-12, 7), P(12, 7)], cima: P(0, 27) };
}

// d_salon: el dibujo del salón a plena luz: una caja con su punto de fuga en (176, 94), la pared del fondo de x 54 a 290 y de y 36 a 142, el hueco que da al patio en la pared de la izquierda (a 0: se ve lo que haya detrás), el techo de vigas, el suelo bruñido y el
//   petate. antes: como estaba años atrás (sin el equipaje de los españoles)
const D_PATIO = (x) => [94 - 34 * (176 - x) / 122, 94 + 48 * (176 - x) / 122];   // de dónde a dónde está abierto el hueco del patio en la columna x (8–44)

// d_salon: pinta el salón de la general, sin luz, en el lienzo que esté puesto (antes: el de años atrás)
function d_salon(R, antes) {
  return d_fijo(R, 'salon' + (antes ? 1 : 0), () => {
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
      const la = x < 176 ? (176 - x) / 122 : (x - 176) / 114, sT = (94 - y) / 58, sB = (y - 94) / 48, s = Math.max(la, sT, sB, 1), X = (x - 176) / s, V = 94 + (y - 94) / s, D = 200 * (1 - 1 / s); let c;
      if (s === 1) { c = d_pared(x, y, x, y, x + 60, y + 20, 0.8); const ao = Math.min((x - 54) / 26, (290 - x) / 26, (y - 34) / 20, 1), a2 = Math.min(1, (142 - y) / 9); c = d_por(c, 0.8 + 0.2 * ao * (0.7 + 0.3 * a2), 0.78 + 0.22 * ao * (0.7 + 0.3 * a2), 0.8 + 0.2 * ao * (0.7 + 0.3 * a2)); }
      else if (s === la) { const iz = x < 176, U = iz ? 54 - D * 1.1 : 290 + D * 1.1; c = d_por(d_pared(U, V, x, y, U + 400, y + 40, 0.8), iz ? 0.7 : 0.84, iz ? 0.68 : 0.8, iz ? 0.76 : 0.8);
        if (iz && x >= 8 && x <= 49) { const [a, b] = D_PATIO(Math.min(x, 44)); if (x <= 44 && y >= a && y <= b) c = 0; else if (x > 44 && y >= a + (x - 44) * 0.4 && y <= b + (x - 44) * 0.2) c = d_tono(D_CALR, 0.98 - (x - 44) * 0.05 + d_rel(x, y) * 0.5, x, y); else if (y > a - 5 && y < a && x < 48) c = d_tono(D_CED, 0.6 + (d_um(x / 5, y) - 0.5) * 0.4, x, y); } }
      else if (s === sT) {   // el techo: las vigas vienen hacia aquí; entre ellas, tablitas
        const u = d_mod(X + 122 + 6, 23.6), ve = (d_um(X * 0.9, D / 9) - 0.5) * 0.4, luz = d_lim(0.5 - (X + 122) / 420) * 0.35; c = u < 10 ? d_tono(D_CED, 0.34 + luz + ve + (u < 1.2 ? 0.2 : 0) - (D > 60 ? (D - 60) * 0.004 : 0), x, y) : u < 13 ? D_CED[0] : d_tono(D_CED, 0.16 + luz * 0.6 + (d_mod(D, 9) < 1.6 ? -0.16 : 0) + ve * 0.5, x, y);
      } else {   // el suelo: estuco rojo bruñido, con sus juntas, desconchones y un brillo de la pared; y el petate
        const pe = X > -66 && X < 92 && D > 13 && D < 82; const m = (d_fbm(X / 24, D / 13) - 0.5) * 0.5; c = d_tono(D_SUE, 0.56 + m - (D < 4 ? 0.3 - D * 0.06 : 0) + (d_um(X / 3, D / 2 + 70) > 0.88 ? -0.2 : 0) + (D < 34 ? 0.12 : 0), x, y);
        if (Math.abs(d_mod(D, 44) - 40) < 0.7 || Math.abs(d_mod(X + 6 * d_um(D / 9, 3), 58) - 30) < 0.5) c = d_tono(D_SUE, 0.22, x, y);
        if (pe) { const bo = X < -62 || X > 88 || D < 17 || D > 77, ce = X > -54 && X < 80 && D > 23 && D < 70, tr = (Math.floor(X / 3.2) + Math.floor(D / 4.6)) & 1, hi = d_mod(X, 3.2) < 0.8; c = bo ? d_tono(D_ROJ, 0.5 + (tr ? 0.12 : -0.1), x, y) : !ce && Math.floor(X / 5) % 2 === 0 && D > 20 && D < 73 && (X < -57 || X > 83 || D < 23 || D > 70) ? d_tono(D_ROJ, 0.42, x, y) : d_tono(D_PET, 0.6 + (tr ? 0.13 : -0.12) - (hi ? 0.12 : 0) + m * 0.7, x, y); }
      }
      R.pset(x, y, c);
    }
    // las aristas del cuarto y la viga que corre pegada a la pared, con las cabezas de los clavos de madera
    for (let y = 36; y <= 142; y++) { R.pset(54, y, z_mez(R.pget(54, y), d_K, 0.34)); R.pset(290, y, z_mez(R.pget(290, y), d_K, 0.4)); }
    for (let x = 54; x <= 290; x++) { for (let y = 31; y <= 36; y++) R.pset(x, y, y === 36 || y === 31 ? d_K : d_tono(D_CED, 0.62 - (y - 32) * 0.1 + (d_um(x / 11, y * 2) - 0.5) * 0.5, x, y)); R.pset(x, 142, d_K); R.pset(x, 143, D_SUE[0]); }
    for (let x = 62; x < 290; x += 23.6) { R.rect(d_ri(x) - 1, 33, d_ri(x) + 1, 34, D_CED[1]); R.pset(d_ri(x), 33, D_CED[6]); }
    // la sombra del petate en su canto de delante y las hebras sueltas
    for (let x = 0; x < 320; x++) { const s = (180 - 94) / 48; if (x % 3 === 0) { const X = (x - 176) / 1.695; if (X > -66 && X < 92) R.pset(x, 176, D_PET[1]); } }
    // las grietas finas de la cal: bajan de las vigas y suben del zócalo
    for (const [gx, gy, n, k, dy] of [[88, 48, 26, 1, 1], [208, 47, 20, 2, 1], [140, 119, 15, 3, -1], [258, 118, 22, 4, -1], [118, 48, 12, 5, 1]]) { let x = gx, y = gy; for (let i = 0; i < n; i++) { R.pset(d_ri(x), d_ri(y), z_mez(R.pget(d_ri(x), d_ri(y)), D_CALR[0], 0.62 * (1 - i / n) + 0.14)); if (i % 7 === 3) for (let q = 1; q < 5; q++) R.pset(d_ri(x + q * (i % 2 ? 1 : -1)), d_ri(y + q * dy * 0.6), z_mez(R.pget(d_ri(x + q * (i % 2 ? 1 : -1)), d_ri(y + q * dy * 0.6)), D_CALR[1], 0.4)); x += (h(i, k, 636) - 0.5) * 2.2; y += dy; } }
    // lo que hay contra la pared: los pilares, los petates enrollados, el nicho con vasijas y flores, el brasero y (hoy) el baúl
    for (let y = 40; y < 142; y++) for (let i = 0; i < 9; i++) if (1 - i / 9 > z_bay(82 + i, y)) R.pset(82 + i, y, d_por(R.pget(82 + i, y), 0.84, 0.81, 0.86));
    d_pilar(R, 61, 37, 79, 146, 1); d_pilar(R, 268, 37, 286, 146, 1);
    d_petates(R, 94, 145);
    d_nicho(R, 222, 70);
    d_brasero(R, 224, 149, 0);
    if (!antes) d_baul(R, 251, 149);
    else { for (const [x, y, k] of [[250, 148, 0], [260, 146, 1]]) d_vasija(R, x, y, k, 1.3); }
    // el banco bajo de la izquierda, junto al hueco
    d_vasija(R, 58, 148, 2, 1.2);
  });
}

// d_vasija: una vasija de barro pintada, con el centro en x y el suelo en y; k: la forma y el color; e: el tamaño
function d_vasija(R, x, y, k, e = 1) {
  const F = [[3, 5, 6, 6.4, 6, 5, 3.6, 2.6, 2.6, 3.4], [2.6, 3.6, 4.4, 4.8, 4.8, 4.4, 3.8, 3.2, 3.2, 3.6, 4], [4, 6, 7.2, 7.6, 7.4, 6.6, 5.2, 3.6, 3, 3, 3.8]][k % 3], P = [d_ram('#4a1c18', '#74302a', '#a04a3a', '#c8705a'), d_ram('#5a3a20', '#8a5c30', '#b8864a', '#dcb478'), d_ram('#2a2430', '#443a48', '#625668', '#8a7c90')][k % 3], n = d_ri(F.length * e);
  d_mancha(R, x + 3 * e, y, 8 * e, 2, 0.5);
  for (let j = 0; j < n; j++) { const q = F[Math.min(F.length - 1, Math.floor(j / e))] * e; for (let i = -Math.ceil(q) - 1; i <= Math.ceil(q) + 1; i++) { const a = Math.abs(i); if (a > q + 0.9) continue; const X = d_ri(x + i), Y = y - j, g = j / n; R.pset(X, Y, a > q - 0.1 || j === 0 ? d_K : g > 0.4 && g < 0.6 ? ((i + 30) % 4 < 2 ? C.cal : P[1]) : i < -q * 0.45 && i > -q * 0.75 && g > 0.25 && g < 0.75 ? P[3] : d_tono(P, 0.62 - (i / q) * 0.4, X, Y)); } } R.linea(x - d_ri(F[F.length - 1] * e), y - n, x + d_ri(F[F.length - 1] * e), y - n, d_K);
}

// d_nicho: un nicho en la pared, con su repisa roja, tres vasijas y un ramo de cempasúchil; (x, y): el centro y el borde de arriba
function d_nicho(R, x, y) {
  R.rect(x - 17, y - 2, x + 17, y + 24, D_CALR[2]); for (let j = 0; j < 22; j++) for (let i = -15; i <= 15; i++) R.pset(x + i, y + j, i > 12 || j > 20 ? d_tono(D_CALR, 0.86, x + i, y + j) : d_tono(D_ROJ, 0.2 + (i + 15) * 0.012 + j * 0.008 + d_rel(x + i, y + j) * 0.5, x + i, y + j));
  R.linea(x - 17, y - 2, x + 17, y - 2, D_CALR[7]); R.linea(x - 17, y - 2, x - 17, y + 24, D_CALR[6]); R.rect(x - 19, y + 22, x + 19, y + 25, D_CED[4]); R.linea(x - 19, y + 22, x + 19, y + 22, D_CED[6]); R.linea(x - 19, y + 26, x + 19, y + 26, d_K);
  d_vasija(R, x - 8, y + 21, 1, 1); d_vasija(R, x + 8, y + 21, 0, 0.8); R.rect(x - 1, y + 14, x + 2, y + 21, C.azulM); R.linea(x - 2, y + 14, x - 2, y + 21, d_K); R.linea(x + 3, y + 14, x + 3, y + 21, d_K); R.pset(x, y + 16, C.vidrioL);
  for (let k = 0; k < 9; k++) { const a = -Math.PI * (0.12 + k * 0.095), r = 5 + (k % 3) * 1.6, fx = d_ri(x + 0.5 + Math.cos(a) * r), fy = d_ri(y + 14 + Math.sin(a) * r); R.linea(x + 0.5, y + 14, fx, fy, C.verdeS); R.rect(fx - 1, fy - 1, fx + 1, fy, k % 2 ? C.fuego : C.oro); R.pset(fx, fy - 1, C.oroL); }
}

// d_baul: el equipaje de los recién llegados: un baúl de tapa curva con flejes de hierro, un casco encima y un tambor al lado; (x, y): el centro y el suelo
function d_baul(R, x, y) {
  d_mancha(R, x + 3, y + 1, 18, 3, 0.55);
  for (let j = 0; j <= 19; j++) for (let i = -13; i <= 13; i++) { const cur = j > 13 ? Math.sqrt(1 - ((j - 13) / 6.6) ** 2) * 13.4 : 13.4; if (Math.abs(i) > cur) continue; const b = Math.abs(i) > cur - 1.2 || j === 0 || j === 19 || j === 12, fl = Math.abs(Math.abs(i) - 8) < 1.2; R.pset(x + i, y - j, b ? d_K : fl ? (j % 4 === 1 ? C.piedraL : C.piedraS) : d_tono(D_CED, 0.62 + (j > 12 ? 0.12 : 0) - (i + 13) * 0.012 + (d_um(i / 7, j * 0.9 + 20) - 0.5) * 0.5, x + i, y - j)); }
  R.rect(x - 2, y - 14, x + 2, y - 9, C.oroS); R.rect(x - 1, y - 13, x + 1, y - 11, C.oroL); R.pset(x, y - 11, d_K);
  for (let j = 0; j < 7; j++) { const w = j < 2 ? 8 : 5.6 - (j - 2) * 0.9; for (let i = -Math.ceil(w); i <= w; i++) R.pset(x + 3 + i, y - 19 - j, Math.abs(i) > w - 1 || j === 0 ? d_K : i < -1 ? hex('#e4ecf4') : i < 2 ? hex('#a8b4c4') : hex('#6c788c')); } R.linea(x + 1, y - 27, x + 5, y - 27, d_K);
}

// d_patio: lo que se ve por el hueco: el patio con su cielo, la galería de enfrente, el jardín, el estanque y la gente que pasa. noche: con luna y una antorcha
function d_patio(R, t, noche) {
  const b = d_fijo(R, 'patio' + (noche ? 1 : 0), () => {
    const N = (c) => (noche ? d_por(c, 0.2, 0.28, 0.46) : c), S = noche ? [C.noche0, C.noche1, C.noche2, C.noche3] : [C.cielo0, C.cielo1, C.cielo1, C.cielo2];
    for (let y = 40; y < 172; y++) for (let x = 0; x < 52; x++) { const v = d_tr(y, 46, 92) * 3, i = Math.min(2, Math.floor(v)); let c = v - i > z_bay(x, y) ? S[i + 1] : S[i]; const pr = (y - 118) / 50;
      if (y > 88 && y < 120) { const p = x % 16 < 5; c = N(y < 93 ? ((x + 2) % 6 < 3 && y < 91 ? c : D_CALR[6]) : y < 96 ? D_ROJ[5] : y > 113 ? D_ROJ[4] : p ? d_tono(D_CALR, x % 16 === 4 ? 0.5 : 0.9, x, y) : d_tono(D_CALR, 0.18 + (y - 96) * 0.012, x, y)); if (y < 91 && (x + 2) % 6 < 3) c = v - i > z_bay(x, y) ? S[i + 1] : S[i]; }
      else if (y >= 120) { const m = d_fbm(x / 6, y / 4); c = N(y < 128 ? (d_az(x, y) > 0.86 ? [C.rojoL, C.oroL, C.calL][(x + y) % 3] : m > 0.56 ? C.verdeL : m > 0.42 ? C.verde : C.verdeS) : y < 130 ? D_CALR[3] : y > 136 && y < 146 && x > 4 && x < 34 - (y - 136) * 0.4 ? (y === 137 ? D_CALR[7] : C.lago2) : d_tono(D_CALR, 0.78 - (Math.abs((y - 118) ** 1.6 % 14) < 1 || (x + Math.floor(pr * 8) * 5) % 13 === 0 ? 0.26 : 0) + (m - 0.5) * 0.3, x, y)); }
      R.pset(x, y, c); }
    // un árbol de copa redonda detrás de la galería
    for (const [cx, cy, r] of [[31, 82, 9], [23, 86, 6], [39, 87, 6]]) R.disco(cx, cy, r, (x, y, d) => N(y - cy < -r * 0.2 && d_az(x, y) > 0.4 ? C.verdeL : d_az(x + 7, y) > 0.35 ? C.verde : C.verdeS));
  });
  const B = R.buf; for (let y = 40; y < 172; y++) B.set(b.subarray(y * 320, y * 320 + 52), y * 320);
  R.recorte([6, 44, 46, 170]);
  if (noche) { for (let k = 0; k < 14; k++) if (Math.sin(t * (1 + k % 3) + k * 2) > -0.4) R.pset(8 + d_ri(h(k, 1, 637) * 36), 48 + d_ri(h(k, 2, 637) * 26), C.noche4); R.disco(17, 62, 5, C.nieve); R.disco(19, 61, 4, hex('#c8d8e8')); R.pset(15, 63, C.niebla); }
  else for (const [y0, v, x0, w] of [[58, 1.4, 6, 15], [70, 2.3, 30, 11]]) { const cx = d_mod(x0 + t * v, 76) - 14; for (const [dx, dy, r] of [[-w * 0.5, 0, w * 0.26], [0, -w * 0.14, w * 0.36], [w * 0.5, 0, w * 0.24]]) R.disco(cx + dx, y0 + dy, r, (x, y, d) => (y > y0 + 1 ? C.cielo2 : y > y0 - 1 ? hex('#e4f2f6') : C.calL)); }
  for (let k = 0; k < 5; k++) { const x = 8 + d_mod(k * 7 + t * 1.5, 24), y = 139 + (k * 3) % 6; R.linea(x, y, x + 3, y, noche ? C.noche4 : C.lago3); }
  { const x = d_mod(t * 5.5, 74) - 14; if (noche) { d_gente(R, 58 - x, 134, t, 1, -1, { lanza: true }); const l = d_vela_(t, 3); R.disco(11, 106, 2.4 * l, C.fuego); R.pset(11, 105, C.fuegoL); R.pset(11, 104, C.fuegoL); } else { d_gente(R, x, 134, t, 0, 1); d_gente(R, 60 - d_mod(t * 4 + 34, 80), 152, t, 2, -1); } }
  if (!noche) for (let k = 0; k < 2; k++) { const u = t * 1.1 + k * 3, x = 24 + Math.sin(u) * 13, y = 116 + Math.sin(u * 2.3) * 6; R.pset(d_ri(x), d_ri(y), C.oroL); R.pset(d_ri(x) + (Math.floor(t * 9) % 2 ? 1 : -1), d_ri(y) - 1, C.rojoL); }
  R.recorte(null);
}

// d_solSalon: el sol que entra del patio: por cada punto del salón, a qué punto del hueco (fondo D, altura V) va a dar su rayo y cuánto entra; las hojas del árbol le ponen sombra
const D_SOL = { m: 0.42, tan: 0.2 };

// d_solSalon: hace una vez por vista (k) la tabla de por dónde entra cada rayo; de: qué punto del salón se ve en cada píxel
function d_solSalon(k = 'sol', de = d_deG) {
  let q = D_BUF.get(k); if (q) return q;
  const f = new Float32Array(57600), gx = new Float32Array(57600), gy = new Float32Array(57600), lista = [];
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const P = de(x, y); if (!P) continue;
    const X = P[0] - 54, D = P[2] + X * D_SOL.m, W = P[1] - X * D_SOL.tan * 1.08, p = 1.2 + X * 0.03, e = Math.min((D - 17) / p, (78 - D) / p, (W - 60) / p) + 0.5; if (e <= 0) continue;
    const i = y * 320 + x; f[i] = Math.min(1, e); gx[i] = D; gy[i] = W; lista.push(i);
  }
  // las hojas: ramas que cuelgan por delante del hueco, en una tabla de 128 × 128
  const H = new Float32Array(16384); for (let k = 0; k < 74; k++) { const cx = 10 + h(k, 1, 638) * 100, cy = 20 + h(k, 2, 638) * h(k, 3, 638) * 84, a = h(k, 4, 638) * 3.1, l = 4 + h(k, 5, 638) * 5; for (let v = -9; v <= 9; v++) for (let u = -9; u <= 9; u++) { const p = u * Math.cos(a) + v * Math.sin(a), n = -u * Math.sin(a) + v * Math.cos(a), d = (p / l) ** 2 + (n / (l * 0.42)) ** 2, X = d_ri(cx + u), Y = d_ri(cy + v); if (d < 1 && X >= 0 && Y >= 0 && X < 128 && Y < 128) H[Y * 128 + X] = Math.max(H[Y * 128 + X], Math.min(1, (1 - d) * 2.4)); } }
  q = { f, gx, gy, lista, H, luz: new Float32Array(57600) }; D_BUF.set(k, q); return q;
}

// d_deG: qué punto del salón (U, V, fondo) se ve en (x, y) desde la cámara general
const d_deG = (x, y) => { const la = x < 176 ? (176 - x) / 122 : (x - 176) / 114, s = Math.max(la, (94 - y) / 58, (y - 94) / 48, 1); return s === la && la > 1 ? null : [(x - 176) / s + 176, 94 + (y - 94) / s, 200 * (1 - 1 / s)]; };

// d_solLuz: el mapa de luz del sol en este instante, con la sombra de las ramas que se mueve (k, de: como en d_solSalon)
function d_solLuz(t, k, de) { const q = d_solSalon(k, de), sx = Math.sin(t * 0.9) * 2.4 + Math.sin(t * 2.1) * 0.8, sy = Math.sin(t * 1.3 + 1) * 1.4; for (const i of q.lista) { const X = (q.gx[i] + sx + (q.gy[i] - 60) * 0.02 * sx + 12) | 0, Y = (q.gy[i] - 44 + sy) | 0, o = X >= 0 && Y >= 0 && X < 128 && Y < 128 ? q.H[Y * 128 + X] : 0; q.luz[i] = q.f[i] * (1 - o * 0.82); } return q.luz; }

// d_haz: el haz de luz con polvo que va del hueco del patio a la pared
function d_haz(R, t, f = 1) {
  const m = d_mapa('haz', (x, y) => { if (x < 44 || x > 190) return 0; const u = (x - 44) / 146, a = lerp(64, 96, u), b = lerp(150, 146, u); if (y < a || y > b) return 0; return Math.min(1, (y - a) / 5, (b - y) / 8) * (1 - u * 0.75) * (0.55 + 0.45 * d_um((y - a) / (b - a) * 9, 4.4)); }), B = R.buf, K = hex('#ffeec0');
  for (let y = 60; y < 152; y++) for (let x = 44; x < 192; x++) { const i = y * 320 + x, v = Math.floor((m[i] * f * (0.86 + 0.14 * Math.sin(t * 0.8 + y * 0.12))) * 5 + D_TRAMA[i]) / 5; if (v > 0) B[i] = z_mez(B[i], K, v * 0.24); }
  d_motas(R, t, [46, 70, 180, 148], 34, C.oroLL, { f: 0.85 * f, vx: 2.4, vy: 0.7 });
}

// d_traza: el borde de la puerta tapada sale en la cal, un tono más oscuro; a 0–1. Se le aplica al dibujo de la pared (alb) antes de la luz
function d_traza(alb, a, donde = (x, y) => [x, y], caja = [138, 50, 212, 142]) {
  if (a <= 0) return;
  for (let y = caja[1]; y <= caja[3]; y++) for (let x = caja[0]; x <= caja[2]; x++) { const [U, V] = donde(x, y), [d, den] = d_puerta(U, V); if (!den && d > 3) continue; const i = y * 320 + x, c = alb[i]; if (!c) continue;
    const roto = d_um(U / 4 + 9, V / 4), k = d < 0.75 ? 0.5 + roto * 0.3 : d < 1.6 ? 0.24 : d < 3 && (den || U > 200) ? 0.12 : 0, q = den ? (V < 62 ? 0.16 : 0.085) + ((V + d_um(U / 9, V / 3) * 3) % 9 < 1 ? 0.07 : 0) : 0, v = Math.max(k, q) * a; if (v > 0) alb[i] = z_mez(c, V > 118 ? D_ROJ[0] : D_CALR[0], Math.min(0.8, v + (D_TRAMA[i] - 0.5) * 0.06 * a)); }
}

const D_TMP = new Uint32Array(57600);

// 'pared', cámara general
function d_paredG(R, t, o) {
  d_patio(R, t, false);
  D_TMP.set(d_salon(R, false)); d_traza(D_TMP, d_lim(o.traza ?? 0));
  const rel = d_mapa('relG', (x, y) => Math.max(0, 1 - Math.hypot(x - 40, (y - 100) * 0.9) / 300));
  d_luz(R, D_TMP, [0.75, 0.74, 0.79], [[rel, [0.23, 0.21, 0.17], 1], [d_solLuz(t), [0.44, 0.38, 0.2], 1]], 9);
  d_cortina(R, t, false);
  d_manta(R, 106, 52, 32, 53, t, 0);
  d_brasero(R, 224, 149, t, { vivo: true }); d_humo(R, 224, 118, t, { al: 84, v: 0.25, f: 0.5 });
  d_guacamaya(R, 246, 36, 42, t);
  d_haz(R, t); d_colibri(R, 220, 78, t);
  return { suelo: 158, libre: [40, 262], puerta: [150, 62, 200, 142], dintel: [144, 55, 206, 62], patio: [8, 60, 44, 146], brasero: [224, 122], centro: [175, 102] };
}

// d_cortina: la cortina de algodón recogida a un lado del hueco del patio, que se mueve con el aire
function d_cortina(R, t, noche) {
  const N = (c) => (noche ? d_por(c, 0.3, 0.36, 0.52) : c);
  for (let y = 40; y < 156; y++) { const u = (y - 40) / 116, w = u < 0.56 ? lerp(12, 5, d_sua(u / 0.56)) : lerp(5, 10, d_sua((u - 0.56) / 0.44)), ai = Math.sin(t * 1.4 - u * 3) * u * 2.6; for (let i = 0; i <= w; i++) { const x = d_ri(1 + i + (i / w) * ai), pl = Math.sin(i * 1.3 + u * 3 + t * 0.6), nu = Math.abs(y - 105) < 3, gr = (y > 128 && y < 134) || (y > 138 && y < 141); if (x < 0) continue; R.pset(x, y, i >= w - 0.5 ? d_K : N(nu ? (y === 103 ? C.rojoL : C.rojo) : gr ? (pl > 0 ? C.rojo : C.rojoS) : y > 150 ? (i % 2 ? C.cal : C.calSS) : d_tono(D_CALR, 0.74 + pl * 0.24 + (i / w) * 0.1, x, y))); } }
  R.linea(0, 39, 48, 53, N(D_CED[5])); R.linea(0, 40, 48, 54, N(D_CED[2]));
}

// d_tesoro: EL CUARTO DEL ORO visto por un hueco, en la caja [x0, y0]–[x1, y1]: al fondo, planchas apiladas y discos colgados; a los lados, el montón que sube, con collares, vasos, cajas y máscaras de turquesa; en medio, un paso. e: el tamaño de las piezas
function d_tesoro(R, x0, y0, x1, y1, e = 1) {
  const w = x1 - x0, al = y1 - y0, cx = (x0 + x1) / 2, OR = D_OROR;
  R.recorte([x0, y0, x1, y1]);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const u = Math.abs(x - cx) / (w / 2), v = (y - y0) / al; R.pset(x, y, v < 0.12 ? (d_mod(x - cx + (x - cx) * v * 3, 13 * e) < 6 * e ? D_CED[4] : D_CED[1]) : d_tono(OR, 0.24 + Math.max(0, 1 - Math.hypot(u * 1.1, (v - 0.55) * 1.7)) * 0.42 + (d_fbm(x / 9, y / 7) - 0.5) * 0.2 - (v < 0.17 ? 0.1 : 0), x, y)); }
  const disco = (x, y, r) => { R.disco(x + 1, y + 1, r + 0.6, OR[0]); R.disco(x, y, r, (X, Y, d) => (d > 0.86 ? OR[2] : d > 0.7 ? OR[5] : d > 0.56 ? OR[3] : d < 0.26 ? OR[8] : X + Y < x + y - r * 0.3 ? OR[7] : OR[5])); };
  // una plancha de oro apoyada en la pared, con su marco y su greca grabada; y una pila de hojas sueltas
  const plancha = (x, y, a, b, inc, k) => { for (let j = 0; j < b; j++) for (let i = -1; i <= a; i++) { const X = d_ri(x + i + inc * j), Y = y - j, bo = i <= 0 || i >= a - 1 || j === 0 || j === b - 1, ma = i === 1 || i === a - 2 || j === 1 || j === b - 2, gr = k % 3 === 0 ? d_greca((i - 3) / e, (b - 4 - j) / e) : k % 3 === 1 ? Math.abs(Math.max(Math.abs(i - a / 2) / a, Math.abs(j - b / 2) / b) * 8 % 2 - 1) < 0.3 : (Math.floor(j / (4 * e)) + Math.floor(i / (4 * e))) % 2 === 0 && Math.floor(j / (4 * e)) % 2 === 0, br = Math.abs(d_mod(i * 0.8 + j * 0.7, 26 * e) - 9 * e) < 2.2 * e; R.pset(X, Y, i < 0 ? OR[0] : bo ? OR[1] : ma ? OR[7] : br ? OR[8] : gr ? OR[3] : OR[i < a * 0.55 ? 6 : 5]); } };
  const pila = (x, y, a, n, k) => { for (let q = 0; q < n; q++) { const q3 = Math.max(2, d_ri(3 * e)), dx = d_ri((h(q, k, 639) - 0.5) * 5 * e), aa = a - d_ri(h(q, k, 640) * 5 * e), Y = y - q * q3; for (let i = 0; i < aa; i++) for (let j = 0; j < q3; j++) R.pset(d_ri(x + dx + i), Y - j, i === 0 || i === aa - 1 ? OR[1] : j === q3 - 1 ? OR[8] : j === 0 ? OR[2] : OR[i < aa * 0.4 ? 6 : 4]); } };
  const vaso = (x, y, a) => { for (let j = 0; j < a; j++) { const u = j / a, q = a * (u < 0.55 ? 0.24 + Math.sin(u / 0.55 * Math.PI) * 0.2 : u < 0.8 ? 0.17 : 0.17 + (u - 0.8) * 0.9); for (let i = -Math.ceil(q); i <= q; i++) R.pset(x + i, y - j, Math.abs(i) > q - 0.9 ? OR[1] : i < -q * 0.3 ? OR[8] : i < q * 0.3 ? OR[6] : OR[4]); } };
  // la máscara de mosaico de turquesa: banda de oro, orejeras, ojos de concha con su pupila, nariz y boca roja (que se lea cara viva)
  const MK = ['..ooooooo..', '.oOoOoOoOo.', '.ttTttTttt.', 'ttTTtttTTtt', 'tkkkttkkkkt', 'twkwtTwkwtt', 'ottttTtttto', 'OtTttTttTtO', 'ottttdttTto', '.ttrrrrrtt.', '.tTtrrrtTt.', '..ttttttt..', '...dtttd...'], MC = { o: OR[6], O: OR[8], t: hex('#3ac0b0'), T: hex('#8ef0dc'), k: hex('#0e3a3a'), w: C.calL, d: hex('#1e8a86'), r: C.rojo };
  const mascara = (x, y, s) => { const W = d_ri(11 * s), H = d_ri(13 * s), g = (i, j) => { const f = MK[Math.floor(j / s)]; return f && i >= 0 && j >= 0 ? MC[f[Math.floor(i / s)]] : 0; }; for (let j = -1; j <= H; j++) for (let i = -1; i <= W; i++) { const c = g(i, j); if (c) R.pset(d_ri(x - W / 2 + i), d_ri(y - H / 2 + j), c); else if (g(i - 1, j) || g(i + 1, j) || g(i, j - 1) || g(i, j + 1)) R.pset(d_ri(x - W / 2 + i), d_ri(y - H / 2 + j), OR[0]); } };
  const collar = (x, y, a, b, c1, c2) => { for (let k = 0; k <= 14; k++) { const u = k / 14, X = x + (u - 0.5) * a, Y = y + Math.sin(u * Math.PI) * b; R.rect(d_ri(X), d_ri(Y), d_ri(X) + 1, d_ri(Y) + 1, c2); R.pset(d_ri(X), d_ri(Y), c1); } R.disco(x, y + b + 2, 2, OR[7]); };
  // al fondo: las planchas de oro de pie, los discos y un abanico de plumas de quetzal
  for (const [u, a, b, c, k] of [[0.15, 16, 38, 0.06, 0], [0.7, 17, 36, -0.05, 1], [0.32, 14, 29, 0.09, 2], [0.56, 15, 31, -0.08, 3], [0.45, 11, 20, 0.02, 4]]) plancha(d_ri(x0 + u * w), d_ri(y0 + al * 0.72), d_ri(a * e), d_ri(b * e), c, k);
  pila(d_ri(x0 + 0.24 * w), d_ri(y0 + al * 0.8), d_ri(15 * e), 5, 1); pila(d_ri(x0 + 0.62 * w), d_ri(y0 + al * 0.79), d_ri(14 * e), 4, 2);
  for (const [u, v, r] of [[0.31, 0.24, 6.4], [0.5, 0.2, 7.6], [0.68, 0.25, 5.4], [0.13, 0.27, 5]]) disco(d_ri(x0 + u * w), d_ri(y0 + v * al), r * e);
  { const fx = d_ri(x0 + 0.87 * w), fy = d_ri(y0 + 0.46 * al); for (let k = 0; k < 15; k++) { const a = -Math.PI * (0.12 + k * 0.054), r = (15 + (k % 2) * 3) * e; R.linea(fx, fy, fx + Math.cos(a) * r, fy + Math.sin(a) * r, k % 3 ? hex('#2fa457') : hex('#7ee070')); } R.disco(fx, fy, 3.4 * e, C.rojo); R.disco(fx, fy, 2 * e, OR[7]); }
  // el montón: cientos de piezas de atrás hacia delante, más alto a los lados
  const alto = (x) => { const u = (x - cx) / (w / 2); return al * (0.13 + 0.42 * Math.pow(Math.abs(u), 1.5) + 0.05 * Math.sin(u * 9 + 1)); }, L = [];
  const n = d_ri(w * al * 0.03 / (e * e)); for (let k = 0; k < n; k++) { const x = x0 + h(k, 1, 641) * w, q = h(k, 2, 641), y = y1 - alto(x) * (1 - q) + 2; L.push([x, y, h(k, 3, 641), k]); } L.sort((a, b) => a[1] - b[1]);
  for (let x = x0; x <= x1; x++) for (let y = d_ri(y1 - alto(x)); y <= y1; y++) R.pset(x, y, d_tono(OR, 0.2 + (d_az(x, y) - 0.5) * 0.3, x, y));
  for (const [x, y, q, k] of L) { const f = 0.66 + 0.22 * d_tr(y, y0 + al * 0.4, y1), l = (i) => OR[Math.max(0, Math.min(8, d_ri(i * f + 0.8)))], X = d_ri(x), Y = d_ri(y);
    if (q < 0.5) { const r = (2 + h(k, 4, 641) * 2.8) * e; R.disco(X, Y + 1, r + 0.9, OR[0]); R.disco(X, Y, r, (a, b, d) => (d > 0.8 ? l(3) : d > 0.62 ? l(6) : d < 0.32 && r > 2.6 ? l(2) : a + b < X + Y - 2 ? l(7) : l(4.6))); }
    else if (q < 0.68) { const a = d_ri((4 + h(k, 5, 641) * 4) * e); R.rect(X - a - 1, Y - 2, X + a + 1, Y + 2, OR[0]); R.rect(X - a, Y - 1, X + a, Y + 1, l(3.6)); R.linea(X - a, Y - 1, X + a - 1, Y - 1, l(7)); R.linea(X - a, Y, X + a * 0.4, Y, l(5)); }
    else if (q < 0.87) { for (let i = 0; i < 6; i++) { R.pset(X + i * 2, Y + (i === 2 ? 1 : 0), k % 2 ? C.jadeL : hex('#8ef0dc')); R.pset(X + i * 2, Y + 1 + (i === 2 ? 1 : 0), k % 2 ? C.jadeS : hex('#1e8a86')); } }
    else if (q < 0.94) { R.disco(X, Y, 1.7 * e, k % 2 ? C.rojo : C.jade); R.pset(X - 1, Y - 1, C.calL); }
    else { R.rect(X - 1, Y - 1, X + 2, Y + 2, OR[0]); R.rect(X, Y, X + 1, Y + 1, l(5)); R.pset(X, Y, l(8)); } }
  // lo grande de delante: la caja de cedro abierta, dos vasos, los collares que cuelgan y las máscaras
  vaso(d_ri(x0 + 0.1 * w), d_ri(y1 - al * 0.36), 15 * e); vaso(d_ri(x0 + 0.8 * w), d_ri(y1 - al * 0.3), 13 * e);
  mascara(d_ri(x0 + 0.23 * w), d_ri(y1 - al * 0.23), e < 0.8 ? 0.7 : 1.4); mascara(d_ri(x0 + 0.88 * w), d_ri(y1 - al * 0.25), e < 0.8 ? 0.7 : 1);
  collar(d_ri(x0 + 0.12 * w), d_ri(y1 - al * 0.14), 17 * e, 6 * e, C.jadeL, C.jadeS); collar(d_ri(x0 + 0.72 * w), d_ri(y1 - al * 0.2), 15 * e, 7 * e, OR[8], OR[3]);
  { const bx = d_ri(x0 + 0.6 * w), by = d_ri(y1 - al * 0.03), a = d_ri(9 * e); R.rect(bx - a, by - 8 * e, bx + a, by, d_K); R.rect(bx - a + 1, by - 7 * e, bx + a - 1, by - 1, D_CED[4]); R.linea(bx - a + 1, by - 7 * e, bx + a - 1, by - 7 * e, D_CED[6]); for (let i = -a + 1; i < a; i++) { const b = d_ri(2 + Math.sin(i * 0.9) + 2 * (1 - (i / a) ** 2)); for (let j = 0; j < b; j++) R.pset(bx + i, by - 8 * e - j, OR[4 + ((i * 3 + j * 5 + 30) % 5)]); } }
  R.recorte(null);
}

// d_brillos: los destellos que se encienden y se apagan en el oro, dentro de la caja; si(x, y): solo donde se ve
function d_brillos(R, t, [x0, y0, x1, y1], n, si, o = {}) {
  for (let k = 0; k < n; k++) { const c = t * (0.5 + h(k, 1, 642) * 0.6) + h(k, 2, 642) * 9, v = Math.sin(d_mod(c, 1) * Math.PI), q = Math.floor(c), x = d_ri(x0 + h(k, q, 643) * (x1 - x0)), y = d_ri(y0 + (0.2 + h(k, q, 644) * 0.8) * (y1 - y0)); if (v < 0.35 || (si && !si(x, y))) continue; const l = v > 0.85 ? (k % 4 ? 2 : 4) : v > 0.6 ? 1 : 0; R.pset(x, y, C.calL); for (let i = 1; i <= l; i++) for (const [a, b] of [[i, 0], [-i, 0], [0, i], [0, -i]]) if (!si || si(x + a, y + b)) R.pset(x + a, y + b, i < l ? C.oroLL : z_mez(R.pget(x + a, y + b), C.oroLL, 0.6)); }
}

// la pared se va hacia la derecha (punto de fuga en x 640, y 84); d_deC: qué punto del salón (U, V, fondo) se ve en (x, y), y qué es (0 pared, 1 suelo, 2 techo, 3 la pared del otro lado)
const d_fC = (x) => (640 - x) / 640, D_XESQ = 299;

// d_deC: de la pantalla al salón en la cámara de tres cuartos (lo contrario de d_xC y d_yC)
function d_deC(x, y) {
  const f = d_fC(x), q = (y - 84) / f, V = 142 + (q - 88) / 1.472;
  if (x > D_XESQ && y > 84 - 68 * d_fC(D_XESQ) - (x - D_XESQ) * 0.5 && y < 84 + 88 * d_fC(D_XESQ) + (x - D_XESQ) * 0.62) { const b = 84 + 88 * d_fC(D_XESQ) + (x - D_XESQ) * 0.62, a = 84 - 68 * d_fC(D_XESQ) - (x - D_XESQ) * 0.5; return [290 + (x - D_XESQ) * 1.6, 36 + (y - a) / (b - a) * 106, 0, 3]; }
  if (q >= -68 && q <= 88) return [78.6 + 241.7 * (1 / f - 1), V, 0, 0];
  const su = q > 88, e = su ? 59.8 / (y - 84) : 46.2 / (84 - y), Xc = (x - 160) * e + 108.7, Zc = 300 * e - 203.9, al = Xc * 0.848 + Zc * 0.53, pe = Xc * 0.53 - Zc * 0.848;
  return [78.6 + al * 0.63, su ? 142 : 36, pe, su ? 1 : 2, al];
}

const d_yC = (x, V) => 84 + ((V - 142) * 1.472 + 88) * d_fC(x), d_xC = (U) => 640 * (1 - 1 / (1 + (U - 78.6) / 241.7));   // y de una altura de la pared en la columna x; x de una medida U

// d_salonC: pinta el salón de tres cuartos, sin luz
function d_salonC(R) {
  return d_fijo(R, 'salonC', () => {
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
      const [U, V, pe, q, al] = d_deC(x, y); let c;
      if (q === 0) { c = d_pared(U, V, x, y, x * 1.15 + 70, V * 1.5 + 12, 1.25); const ao = Math.min(1, (V - 33) / 16, (D_XESQ + 3 - x) / 22); c = d_por(c, 0.8 + 0.2 * ao, 0.78 + 0.22 * ao, 0.82 + 0.18 * ao); }
      else if (q === 3) c = d_por(d_pared(U, V, x, y, x + 500, y + 60, 0.9), 0.78, 0.74, 0.78);
      else if (q === 2) { const u = d_mod(al - 8, 44), ve = (d_um(pe / 12, al * 0.5) - 0.5) * 0.45; c = u < 19 ? d_tono(D_CED, 0.42 + ve + (u < 1.6 ? 0.22 : 0) - Math.min(0.2, pe * 0.0016), x, y) : u < 25 ? D_CED[0] : d_tono(D_CED, 0.17 + (d_mod(pe, 12) < 1.6 ? -0.14 : 0) + ve * 0.5, x, y); }
      else { const m = (d_fbm(al / 26, pe / 26) - 0.5) * 0.5, est = pe > 26 && pe < 118 && al > 30 && al < 420, bo = est && (pe < 32 || pe > 112 || al < 36), tr = (Math.floor(al / 5.4) + Math.floor(pe / 5.4)) & 1;
        c = d_tono(D_SUE, 0.6 + m - (pe < 5 ? 0.3 - pe * 0.05 : 0) + (d_um(al / 3, pe / 3 + 70) > 0.88 ? -0.2 : 0), x, y); if (!est && (Math.abs(d_mod(al + 6 * d_um(pe / 12, 3), 74) - 30) < 0.8)) c = D_SUE[1];
        if (est) c = bo ? d_tono(D_ROJ, 0.5 + (tr ? 0.12 : -0.12), x, y) : (pe > 38 && pe < 43 && Math.floor(al / 8) % 2) ? d_tono(D_ROJ, 0.42, x, y) : d_tono(D_PET, 0.6 + (tr ? 0.15 : -0.14) - (d_mod(al, 5.4) < 1 ? 0.12 : 0) + m * 0.6, x, y); }
      R.pset(x, y, c);
    }
    // la viga de la pared, la raya del suelo y la esquina
    for (let x = 0; x <= D_XESQ; x++) { const a = d_ri(84 - 68 * d_fC(x)), n = d_ri(8 * d_fC(x)); for (let j = 0; j <= n; j++) R.pset(x, a - j, j === 0 || j === n ? d_K : d_tono(D_CED, 0.5 + j / n * 0.25 + (d_um(x / 13, j * 2) - 0.5) * 0.5, x, a - j)); const b = d_ri(84 + 88 * d_fC(x)); R.pset(x, b, d_K); R.pset(x, b + 1, D_SUE[0]); }
    for (let y = 48; y < 132; y++) R.pset(D_XESQ, y, z_mez(R.pget(D_XESQ, y), d_K, 0.5));
    // las grietas, más gruesas de cerca, y los clavijones de madera
    for (const [gU, gV, n, k, dy] of [[122, 118, 40, 1, -1], [90, 48, 44, 2, 1], [186, 47, 30, 3, 1], [212, 118, 20, 4, -1], [168, 100, 16, 5, 1]]) { let x = d_xC(gU), y = d_yC(x, gV); for (let i = 0; i < n; i++) { const X = d_ri(x), Y = d_ri(y); R.pset(X, Y, z_mez(R.pget(X, Y), D_CALR[0], 0.8 * (1 - i / n) + 0.16)); R.pset(X + 1, Y, z_mez(R.pget(X + 1, Y), D_CALR[11], 0.35)); if (i % 8 === 5) { const s = i % 16 === 5 ? 1 : -1; for (let q = 1; q < 9; q++) { const a = d_ri(x + q * s), b = d_ri(y + q * dy * (0.4 + h(i, k, 645) * 0.5)); R.pset(a, b, z_mez(R.pget(a, b), D_CALR[0], 0.6 * (1 - q / 9))); } } x += (h(i, k, 646) - 0.5) * 2.6; y += dy; } }
    // lo de la pared del fondo, en su sitio: el nicho, el pilar, el brasero; y la caja de herramientas del carpintero
    d_nicho(R, 240, d_ri(d_yC(240, 70)));
    d_pilar(R, 277, 46, 294, 137, 1);
    d_brasero(R, 246, 149, 0);
    d_caja(R, 62, 172);
  });
}

// d_caja: LA CAJA DE HERRAMIENTAS de Yáñez, de tablas con asa, con el serrucho, la escuadra, el cepillo y el formón; (x, y): el centro y el suelo (44 × 30)
function d_caja(R, x, y) {
  d_mancha(R, x + 5, y, 27, 4, 0.55);
  const T_ = (i, j) => d_tono(D_CED, 0.7 - (j > 9 ? 0 : 0.06) + (d_um(i / 9, j * 1.1) - 0.5) * 0.5, x + i, y - j);
  // el serrucho y la escuadra asoman por detrás
  for (let k = 0; k < 24; k++) { const X = x - 14 + k, Y = y - 14 - d_ri(k * 0.55); for (let j = 0; j < 6 - k * 0.12; j++) R.pset(X, Y - j, j === 0 && k % 2 ? d_K : j > 4 ? C.piedraL : hex('#9aa8b4')); R.pset(X, Y - 6 + d_ri(k * 0.12), d_K); } R.rect(x - 20, y - 20, x - 14, y - 13, d_K); R.rect(x - 19, y - 19, x - 15, y - 14, D_CED[5]); R.rect(x - 18, y - 17, x - 16, y - 16, d_K);
  R.rect(x + 13, y - 29, x + 15, y - 12, D_PET[4]); R.linea(x + 12, y - 29, x + 12, y - 12, d_K); R.linea(x + 16, y - 26, x + 16, y - 12, d_K); R.rect(x + 13, y - 29, x + 24, y - 27, D_PET[4]); R.linea(x + 13, y - 30, x + 24, y - 30, d_K); R.linea(x + 17, y - 26, x + 24, y - 26, d_K); R.linea(x + 25, y - 29, x + 25, y - 27, d_K);
  // las tablas
  for (let j = 0; j <= 13; j++) for (let i = -22; i <= 22; i++) R.pset(x + i, y - j, Math.abs(i) === 22 || j === 0 || j === 13 ? d_K : j === 7 ? D_CED[1] : Math.abs(Math.abs(i) - 19) < 1 && (j === 3 || j === 10) ? C.piedraL : T_(i, j));
  R.linea(x - 21, y - 12, x + 21, y - 12, D_CED[6]);
  // el mazo apoyado delante
  R.rect(x + 25, y - 12, x + 33, y - 5, d_K); R.rect(x + 26, y - 11, x + 32, y - 6, D_CED[5]); R.linea(x + 26, y - 11, x + 32, y - 11, D_CED[6]); R.rect(x + 28, y - 5, x + 30, y, D_CED[4]); R.linea(x + 27, y - 4, x + 27, y, d_K); R.linea(x + 31, y - 4, x + 31, y, d_K);
}

// d_paredC: la vista 'pared cerca' entera: el salón, el sol, el golpe con sus aros y lo que se transparenta
function d_paredC(R, t, o) {
  const u = d_lim(o.hueco ?? 0), [gx, gy] = o.golpe ?? [158, 126], S = d_salonC(R), on = u > 0 && u < 1;
  D_TMP.set(S); if (o.traza) d_traza(D_TMP, d_lim(o.traza), (x, y) => { const p = d_deC(x, y); return p[3] ? [0, 0] : [p[0], p[1]]; }, [130, 44, 226, 158]);
  // el temblor: la cal de dentro de la puerta se sacude y, un instante, se transparenta: detrás está hueco
  if (on) {
    const V_ = d_fijo(R, 'huecoC', () => { d_tesoro(R, 140, 46, 222, 158, 1); }), am = Math.pow(1 - u, 2) * 2.4, rad = 8 + d_sua(d_tr(u, 0, 0.45)) * 96, ve = Math.pow(Math.sin(Math.min(1, u * 1.25) * Math.PI), 0.8) * (1 - u * 0.35);
    for (let y = 44; y < 160; y++) for (let x = 134; x < 228; x++) { const p = d_deC(x, y); if (p[3]) continue; const [d, den] = d_puerta(p[0], p[1]); if (!den && d > 1.2) continue; const i = y * 320 + x, q = d_ri(Math.sin(u * 60 + y * 0.35) * am); let c = S[i + q] || S[i];
      const r = Math.hypot(x - gx, (y - gy) * 0.9), f = d_lim((rad - r) / 16) * ve; if (den && f > 0) { const o_ = V_[i] || d_K, bo = d_lim(d / 7), n = d_mez3(D_CED[0], o_, 0.1 + 0.2 * bo * d_um(x / 6, y / 5 + t * 3)); const w = Math.floor(f * 7 + D_TRAMA[i]) / 7; if (w > 0) c = z_mez(c, n, Math.min(0.9, w)); } if (d < 1.2) c = z_mez(c, D_CALR[0], 0.75 * Math.min(1, ve * 1.3)); D_TMP[i] = c; }
    for (let k = 0; k < 9; k++) if (ve > 0.35 && Math.sin(t * 9 + k * 2.4) > 0.2) { const x = 152 + d_ri(h(k, 1, 648) * 52), y = 96 + d_ri(h(k, 2, 648) * 48); if (Math.hypot(x - gx, y - gy) < rad - 12) { D_TMP[y * 320 + x] = C.oroL; if (k % 3 === 0) for (const q of [1, -1, 320, -320]) D_TMP[y * 320 + x + q] = C.oroS; } }
  }
  const rel = d_mapa('relC', (x, y) => Math.max(0, 1 - Math.hypot(x - 60, (y - 90) * 0.8) / 330));
  d_luz(R, D_TMP, [0.72, 0.71, 0.78], [[rel, [0.26, 0.23, 0.17], 1], [d_solLuz(t, 'solC', (x, y) => { const p = d_deC(x, y); return p[3] < 2 ? [p[0], p[1], p[2] * 0.6] : null; }), [0.44, 0.38, 0.2], 1]], 9);
  // la manta, en la misma pared
  { const U0 = 106, U1 = 138, a = d_ri(d_xC(U0)), b = d_ri(d_xC(U1)); for (let x = a - 5; x <= b + 5; x++) { const y = d_ri(d_yC(x, 52)); R.pset(x, y - 2, d_K); R.pset(x, y - 1, D_CED[5]); R.pset(x, y, D_CED[2]); R.pset(x, y + 1, d_K); }
    for (let x = a; x <= b; x++) { const U = 78.6 + 241.7 * (1 / d_fC(x) - 1), on2 = Math.sin(x * 0.18 + t * 1.2) * 1.3, y0 = d_ri(d_yC(x, 52)), y1 = d_ri(d_yC(x, 105) + on2); for (let y = y0 + 1; y <= y1; y++) { const v = (y - y0) / (y1 - y0), dx = d_ri(Math.sin(t * 1.1 + v * 3) * v * 2), pl = Math.sin(x * 0.36 + Math.sin(t * 1.2) * 0.5) * 0.14 * (0.4 + v); R.pset(x + dx, y, x === a || x === b || y === y1 ? d_K : d_por(d_mantaC((U - U0) * 1, v * 53, 32, 53, pl, 0, x, y), 1, 0.98, 0.98)); if (x === b) for (let k = 1; k < 6; k++) if (z_bay(x + dx + k, y) > k / 6) R.pset(x + dx + k, y, d_por(R.pget(x + dx + k, y), 0.82, 0.8, 0.85)); } } }
  d_brasero(R, 246, 149, t, { vivo: true }); d_humo(R, 246, 118, t, { al: 76, v: 0.3, f: 0.5 });
  // los aros de polvo del golpe (corren por la cal: se cortan donde acaba la pared), los desconchones que saltan y el polvo que cae
  if (on) {
    for (const [de, v] of [[0, 1], [0.12, 0.8], [0.26, 0.6]]) { const q = d_tr(u, de, de + 0.6); if (q <= 0 || q >= 1) continue; const r = 4 + d_sua(q) * 40 * v; for (let a = 0; a < 6.28; a += 0.9 / r) { const n = d_um(60 + Math.cos(a) * 4.5 + de * 40, 60 + Math.sin(a) * 4.5 + r / 6), X = d_ri(gx + Math.cos(a) * (r + n * 4) * 0.8), Y = d_ri(gy + Math.sin(a) * (r + n * 4)); if (Y < 83 + 88 * d_fC(X) && n * (1 - q) * 2.2 > z_bay(X, Y) * 0.8) { R.pset(X, Y, z_mez(R.pget(X, Y), C.calL, 0.95)); R.pset(X + 1, Y, z_mez(R.pget(X + 1, Y), C.calL, 0.7)); R.pset(X + 1, Y + 1, z_mez(R.pget(X + 1, Y + 1), D_CALR[0], 0.6)); } } }
    for (let k = 0; k < 16; k++) { const q = d_tr(u, 0.02 + h(k, 1, 647) * 0.1, 1), a = h(k, 2, 647) * 6.28, X = d_ri(gx + Math.cos(a) * 16 * q + (h(k, 3, 647) - 0.5) * 8), Y = d_ri(gy + Math.sin(a) * 9 * q + 58 * q * q); if (Y < 160 && q < 1) { R.rect(X, Y, X + (k % 3 ? 0 : 1), Y + (k % 3 ? 0 : 1), k % 2 ? C.calL : D_CALR[5]); R.pset(X, Y + 1, D_CALR[1]); } }
  }
  d_colibri(R, 236, 80, t + 3);
  d_motas(R, t, [40, 60, 236, 160], 30, C.oroLL, { f: 0.7, vx: 2.2, vy: 0.9 });
  return { suelo: 162, libre: [100, 236], golpe: [gx, gy], puerta: [146, 54, 214, 152], sueloPared: (x) => d_ri(84 + 88 * d_fC(x)) };
}

const d_mez3 = (a, b, f) => z_mez(a, b, d_lim(f));

// d_sobre: copia de un búfer solo lo pintado
const d_sobre = (R, b) => { const B = R.buf; for (let i = 0; i < 57600; i++) if (b[i]) B[i] = b[i]; };

// general: el pilar de primer término, a contraluz, por la derecha
function d_paredGD(R) {
  d_sobre(R, d_fijo(R, 'pilarD', (b) => { d_pilar(R, 296, -14, 326, 196, 2); for (let y = 0; y < 180; y++) for (let x = 288; x < 320; x++) { const i = y * 320 + x; if (b[i]) b[i] = x < 296 ? (x < 294 ? d_K : d_por(b[i], 0.8, 0.72, 0.66)) : d_por(b[i], 0.5 - (x - 296) * 0.004, 0.44 - (x - 296) * 0.004, 0.52 - (x - 296) * 0.004); } }));
}

// cerca: la cortina del patio a la izquierda y las flores del jarrón a la derecha, las dos en sombra
function d_paredCD(R, t) {
  for (let y = 0; y < 180; y++) { const w = 13 + Math.sin(y * 0.021 + 1) * 3 + Math.sin(t * 1.1 - y * 0.03) * 1.6; for (let x = 0; x <= w; x++) { const pl = Math.sin(x * 0.75 + y * 0.012 + Math.sin(t * 0.8) * 0.5), g = d_mod(y, 58), c = x > w - 1 ? d_K : g > 20 && g < 38 ? (d_greca(x / 1.5, (g - 20) / 2) ? z_mez(C.rojo, C.rojoS, 0.6 - pl * 0.3) : d_tono(D_CALR, 0.42 + pl * 0.16, x, y)) : g > 42 && g < 46 ? C.rojoS : d_tono(D_CALR, 0.44 + pl * 0.18, x, y); R.pset(x, y, d_por(c, 0.62, 0.57, 0.66)); } }
  d_ramo(R, 300, 180, t);
}

// d_ramo: el jarrón de primer término con cempasúchil, maíz y hojas largas que se mecen; (x, y): el centro y el suelo
function d_ramo(R, x, y, t) {
  const os = (c) => d_por(c, 0.62, 0.55, 0.6);
  for (let k = 0; k < 13; k++) { const a = -Math.PI * (0.1 + k * 0.066), r = 34 + (k % 3) * 9, m = Math.sin(t * 1.2 + k) * 2, fx = x + Math.cos(a) * r + m, fy = y - 26 + Math.sin(a) * r; const n = 26; for (let i = 0; i <= n; i++) { const u = i / n, X = lerp(x, fx, u) + Math.sin(u * 3) * 3 * Math.cos(a), Y = lerp(y - 24, fy, u) + (k % 2 ? u * u * 9 : 0), g = k % 2 ? 1.8 * Math.sin(u * Math.PI) : 0.6; for (let j = -Math.ceil(g); j <= g; j++) R.pset(d_ri(X + j), d_ri(Y), os(j < 0 ? C.verde : C.verdeS)); } if (k % 2 === 0) { R.disco(fx, fy, 5.4, d_K); R.disco(fx, fy, 4.6, (X, Y, d) => os(d < 0.3 ? C.oroL : (X + Y) % 3 === 0 ? C.oro : Y < fy ? C.fuego : hex('#d8702a'))); } }
  for (let j = 0; j < 30; j++) { const q = 9 + Math.sin(j / 30 * Math.PI * 0.9) * 8; for (let i = -Math.ceil(q); i <= q; i++) R.pset(d_ri(x + i), y - j, Math.abs(i) > q - 1.2 ? d_K : os(j > 10 && j < 20 ? (d_greca(i + 40, j - 10) ? C.cal : C.azulMS) : i < -q * 0.4 ? D_CED[6] : D_CED[4])); }
}

// la misma pared a 2,72 aumentos: el vano, de x 92 a 228, y desde y 40 hacia abajo; el dintel, x 76–244, y 21–40
const D_CAMINO = [[92, 184], [92, 40], [76, 40], [76, 21], [244, 21], [244, 40], [228, 40], [228, 184]], D_LARGO = D_CAMINO.reduce((s, p, k) => (k ? s + Math.hypot(p[0] - D_CAMINO[k - 1][0], p[1] - D_CAMINO[k - 1][1]) : 0), 0);

// d_camino: el punto del contorno a u (0–1) del recorrido, y hacia dónde va
const d_camino = (u) => { let q = d_lim(u) * D_LARGO; for (let k = 1; k < D_CAMINO.length; k++) { const [a, b] = D_CAMINO[k - 1], [c, d] = D_CAMINO[k], l = Math.hypot(c - a, d - b); if (q <= l || k === D_CAMINO.length - 1) { const f = Math.min(1, q / l); return [a + (c - a) * f, b + (d - b) * f, (c - a) / l, (d - b) / l]; } q -= l; } };

// d_bordeM: por cada punto, a qué distancia queda del contorno (d), a qué altura del recorrido (s) y las pendientes del relieve (gx, gy)
function d_bordeM() {
  let m = D_BUF.get('bordeM'); if (m) return m;
  const d = new Float32Array(57600), s = new Float32Array(57600), gx = new Float32Array(57600), gy = new Float32Array(57600), A = new Float32Array(57600), T_ = d_cal(), G = D_GRIETAS_B;
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    let mejor = 1e9, su = 0, ac = 0; for (let k = 1; k < D_CAMINO.length; k++) { const [a, b] = D_CAMINO[k - 1], [c, e] = D_CAMINO[k], l = Math.hypot(c - a, e - b), u = d_lim(((x - a) * (c - a) + (y - b) * (e - b)) / (l * l)), r = Math.hypot(x - a - (c - a) * u, y - b - (e - b) * u); if (r < mejor) { mejor = r; su = (ac + u * l) / D_LARGO; } ac += l; }
    const i = y * 320 + x, den = (x > 92 && x < 228 && y > 40) || (x > 76 && x < 244 && y > 21 && y < 40);
    // la llana de dentro va a lo ancho; la de fuera, en arcos grandes; en el contorno, un reborde que casi no se nota
    d[i] = mejor; s[i] = su; A[i] = (den ? T_[(d_mod(y + 60, 250)) * D_CW + 180 + x] * 0.46 + Math.sin(y * 0.3 + d_um(x / 40, y / 11) * 6) * 0.45 * d_um(x / 25 + 9, y / 18) - 0.4 : T_[(y + 30) * D_CW + 640 + x] * 0.95) + (mejor < 2.2 ? -(2.2 - mejor) * 0.36 : 0);
  }
  for (const [x0, y0, n, k, dx, dy] of G) { let x = x0, y = y0; for (let i = 0; i < n; i++) { const p = d_ri(y) * 320 + d_ri(x); if (p >= 0 && p < 57600) { A[p] -= 5 * (1 - i / n) + 1; } x += dx + (h(i, k, 650) - 0.5) * 1.9; y += dy + (h(i, k, 651) - 0.5) * 1.5; } }
  for (let y = 1; y < 179; y++) for (let x = 1; x < 319; x++) { const i = y * 320 + x; gx[i] = (A[i + 1] - A[i - 1]) * 0.5; gy[i] = (A[i + 320] - A[i - 320]) * 0.5; if ((x < 64 && y > 152) || (Math.abs(x - 28) < 5 && y > 118)) gx[i] = gy[i] = 0; }
  m = { d, s, gx, gy, luz: new Float32Array(57600), oro: new Float32Array(57600) }; D_BUF.set('bordeM', m); return m;
}

const D_GRIETAS_B = [[262, 60, 60, 1, -0.2, 1], [66, 70, 44, 2, -0.5, 0.9], [150, 52, 40, 3, 0.9, 0.35], [206, 120, 34, 4, -0.8, 0.5], [120, 150, 40, 5, 0.7, -0.7], [286, 150, 26, 6, 0.6, -0.8]];

// d_bordeAlb: pinta la pared de muy cerca, sin luz: la cal, las grietas y la mesa del carpintero
function d_bordeAlb(R) {
  return d_fijo(R, 'borde', () => {
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const m = d_fbm(x / 60 + 5, y / 44 + 3) - 0.5, den = (x > 92 && x < 228 && y > 40) || (x > 76 && x < 244 && y > 21 && y < 40), hum = Math.max(0, d_um(x / 21 + 40, y / 34) - 0.62) * 0.7; let c = d_tono(D_CALR, 0.8 + m * 0.34 - hum - (den ? 0.05 : 0) + (d_az(x, y) - 0.5) * 0.08, x, y); if (den) c = z_mez(c, D_MEZ[4], 0.12); if (d_um(x / 1.7 + 80, y / 1.5) > 0.93) c = z_mez(c, D_PET[2], 0.5); R.pset(x, y, c); }
    for (const [x0, y0, n, k, dx, dy] of D_GRIETAS_B) { let x = x0, y = y0; for (let i = 0; i < n; i++) { R.pset(d_ri(x), d_ri(y), z_mez(R.pget(d_ri(x), d_ri(y)), D_CALR[0], 0.85 * (1 - i / n) + 0.1)); if (i % 9 === 6) for (let q = 1; q < 7; q++) R.pset(d_ri(x + q * (i % 2 ? 1 : -1)), d_ri(y + q * 0.7), z_mez(R.pget(d_ri(x + q * (i % 2 ? 1 : -1)), d_ri(y + q * 0.7)), D_CALR[0], 0.5 * (1 - q / 7))); x += dx + (h(i, k, 650) - 0.5) * 1.9; y += dy + (h(i, k, 651) - 0.5) * 1.5; } }
    // huellas de manos de quien la alisó, apenas marcadas, y el clavo de la plomada
    for (const [hx, hy, s] of [[262, 96, 1], [56, 58, -1]]) { for (let j = 0; j < 9; j++) for (let i = -5; i <= 5; i++) if (Math.hypot(i / 5, (j - 4) / 4.6) < 1) R.pset(hx + i, hy + j, z_mez(R.pget(hx + i, hy + j), D_CALR[2], 0.3)); for (let f = 0; f < 4; f++) for (let j = 0; j < 9 - Math.abs(f - 1.4) * 1.6; j++) { const X = hx + (f * 3 - 5) + d_ri(j * (f - 1.5) * 0.12), Y = hy - 1 - j; R.pset(X, Y, z_mez(R.pget(X, Y), D_CALR[2], 0.34)); R.pset(X + 1, Y, z_mez(R.pget(X + 1, Y), D_CALR[2], 0.24)); } for (let j = 0; j < 6; j++) R.pset(hx + s * (6 + d_ri(j * 0.5)), hy + 3 - j, z_mez(R.pget(hx + s * 6, hy + 3 - j), D_CALR[2], 0.34)); }
    // la mesa baja con las cosas del carpintero, y la vela en su palmatoria
    for (let y = 154; y < 180; y++) for (let x = 0; x <= 62; x++) R.pset(x, y, y === 154 || x === 62 ? d_K : y < 159 ? d_tono(D_CED, 0.86 + (d_um(x / 11, y * 1.1) - 0.5) * 0.4, x, y) : y === 159 ? d_K : d_tono(D_CED, 0.5 + (d_um(x / 11, y * 1.1) - 0.5) * 0.5 - (x % 31 === 0 ? 0.3 : 0), x, y));
    for (let i = -11; i <= 11; i++) for (let j = 0; j < 4; j++) R.pset(28 + i, 153 - j, Math.abs(i) > 10 - j * 0.5 || j === 0 ? d_K : i < -3 ? C.oroL : i < 4 ? C.oro : C.oroS); R.rect(24, 146, 32, 150, d_K); R.rect(25, 146, 31, 149, C.oro); R.rect(25, 146, 26, 149, C.oroL);
    for (let y = 122; y < 147; y++) for (let i = -3; i <= 3; i++) R.pset(28 + i, y, Math.abs(i) === 3 ? D_CED[2] : d_tono(D_CALR, 0.94 - (i + 3) * 0.07, 28 + i, y)); for (const [i, a, b] of [[-4, 124, 132], [4, 123, 137], [2, 124, 129]]) R.linea(28 + i, a, 28 + i, b, i === 2 ? D_CALR[11] : D_CALR[7]); R.linea(28, 119, 28, 122, d_K);
    // el formón y el cordel enrollado
    R.rect(40, 149, 48, 152, d_K); R.rect(41, 150, 47, 151, D_CED[5]); R.rect(49, 150, 57, 152, d_K); R.rect(49, 150, 56, 151, C.piedraL); R.disco(9, 150, 5, d_K); R.disco(9, 150, 4, (x, y, d) => (Math.floor(d * 4) % 2 ? D_PET[4] : D_PET[2]));
    R.rect(285, 51, 288, 53, d_K); R.rect(286, 51, 287, 52, D_CED[5]);
  });
}

// d_borde: la vista 'borde' entera: la luz de la vela sobre el relieve, la raya de oro que sigue al dedo, la plomada y la lagartija
function d_borde(R, t, o) {
  const u = d_lim(o.sigue ?? 0), m = d_bordeM(), alb = d_bordeAlb(R), l = d_vela_(t), lx = 30 + Math.sin(t * 5.3) * 1.6, ly = 108 + Math.sin(t * 7.1) * 1.4, lz = 46, L = m.luz, O = m.oro, lat = 0.9 + 0.1 * Math.sin(t * 2.4), s1 = u * 1.0001;
  for (let y = 0, i = 0; y < 180; y++) for (let x = 0; x < 320; x++, i++) {
    const dx = lx - x, dy = (ly - y) * 1.05, r2 = dx * dx + dy * dy, r = Math.sqrt(r2 + lz * lz), nd = (lz - (dx * m.gx[i] + dy * m.gy[i]) * 0.62) / (r * Math.sqrt(1 + (m.gx[i] ** 2 + m.gy[i] ** 2) * 0.4));
    L[i] = nd <= 0 ? 0 : Math.min(1.02, nd * 1.26 * l / (0.82 + r2 / 26000)) * (y < 46 ? 0.42 + y * 0.0126 : 1);
    const d = m.d[i], s = m.s[i]; O[i] = u > 0 && s <= s1 && d < 44 ? Math.exp(-d / 11) * (0.75 + 0.25 * Math.sin(t * 3 + s * 40)) * d_lim((s1 - s) * 44) * lat : 0;
  }
  d_luz(R, alb, [0.27, 0.25, 0.34], [[L, [0.84, 0.62, 0.36], 1], [O, [0.85, 0.56, 0.14], 1]], 12);
  // la raya que se abre detrás del dedo: un filo de sombra, el hilo de luz y su resplandor
  if (u > 0) { const n = Math.ceil(D_LARGO * u); for (let k = 0; k <= n; k++) { const s = k / D_LARGO, [x, y, vx, vy] = d_camino(s), j = d_ri((d_um(k / 5, 3.3) - 0.5) * 1.7), X = d_ri(x + vy * j), Y = d_ri(y - vx * j), fr = d_lim((u - s) * 26), q = d_um(k / 9 - t * 0.9, 9); if (Y > 179) continue;
      R.pset(X - d_ri(vy * 2), Y + d_ri(vx * 2), D_CALR[0]); R.pset(X + d_ri(vy), Y - d_ri(vx), fr > 0.5 ? C.oroL : C.oro); R.pset(X - d_ri(vy), Y + d_ri(vx), fr > 0.5 ? C.oro : C.oroS); R.pset(X, Y, q > 0.3 ? C.oroLL : C.oroL); if (q > 0.62 && fr > 0.6) { R.pset(X + d_ri(vy * 2), Y - d_ri(vx * 2), C.oroL); } }
    // los hilos de luz que se escapan, con su polvo
    for (let k = 0; k < 64; k++) { const s = (k + 0.5) / 64; if (s > u - 0.004) continue; const [x, y, vx, vy] = d_camino(s), la = h(k, 1, 652) < 0.5 ? 1 : -1, a = 0.5 + 0.5 * Math.sin(t * (0.8 + h(k, 2, 652)) + k * 1.9), L_ = (12 + h(k, 3, 652) * 26) * (0.35 + a * 0.65) * d_lim((u - s) * 16), ang = (h(k, 4, 652) - 0.5) * 0.9 + Math.sin(t * 0.5 + k) * 0.08, ex = vy * la + vx * ang, ey = -vx * la + vy * ang; for (let i = 2; i < L_; i++) { const X = d_ri(x + ex * i), Y = d_ri(y + ey * i), f = (1 - i / L_) * a * 0.9; if (f > z_bay(X, Y) * 0.5 && Y < 180) R.pset(X, Y, z_mez(R.pget(X, Y), i < 6 ? C.oroLL : C.oroL, f * 0.62)); } }
    for (let k = 0; k < 70; k++) { const s = h(k, 1, 653) * u, [x, y] = d_camino(s), c = d_mod(t * (0.35 + h(k, 2, 653) * 0.3) + h(k, 3, 653), 1), X = d_ri(x + Math.sin(c * 5 + k) * 3 + (h(k, 4, 653) - 0.5) * 10), Y = d_ri(y + c * c * 58 + c * 6); if (Y > 176) continue; R.pset(X, Y, z_mez(R.pget(X, Y), k % 3 ? C.oroL : C.calL, (1 - c) * 0.95)); }
    // donde va el dedo: el polvo que salta
    if (u < 1) { const [x, y] = d_camino(u); for (let k = 0; k < 18; k++) { const c = d_mod(t * 1.7 + k / 18, 1), a = k * 2.4; const X = d_ri(x + Math.cos(a) * c * 12), Y = d_ri(y + Math.sin(a) * c * 6 + c * c * 14); R.pset(X, Y, k % 2 ? C.calL : D_CALR[4]); } } }
  // la llama y su halo
  for (let j = -16; j <= 16; j++) for (let i = -16; i <= 16; i++) { const d = Math.hypot(i, j) / 16; if (d < 1 && (1 - d) * 0.8 * l > z_bay(28 + i, 112 + j)) R.pset(28 + i, 112 + j, z_mez(R.pget(28 + i, 112 + j), C.fuegoL, 0.34)); } d_llama(R, 28, 119, t, 15, 2);
  // la plomada que se mece y la lagartija, que se va corriendo cuando la luz le llega
  { const a = Math.sin(t * 1.7) * 0.05, x1 = 287 + Math.sin(a) * 82, y1 = 53 + Math.cos(a) * 82; for (let k = 0; k <= 82; k++) { const X = d_ri(lerp(287, x1, k / 82)), Y = d_ri(lerp(53, y1, k / 82)); R.pset(X + 3, Y + 1, d_por(R.pget(X + 3, Y + 1), 0.7)); R.pset(X, Y, k % 3 ? D_PET[2] : D_PET[3]); } for (let j = 0; j < 12; j++) { const w = j < 2 ? 1 : j < 7 ? 3 : (11 - j) * 0.7; for (let i = -Math.ceil(w); i <= w; i++) R.pset(d_ri(x1 + i), d_ri(y1 + j), Math.abs(i) > w - 0.8 ? d_K : i < 0 ? C.oro : C.oroSS); } }
  { const hu = d_tr(u, 0.72, 0.86), tr = Math.floor(t * 0.7), q = d_mod(t * 0.7, 1), pas = tr + d_sua(d_tr(q, 0.6, 0.8)), gx_ = 262 + Math.sin(pas * 1.9) * 9 + hu * 78, gy_ = 84 + Math.cos(pas * 1.3) * 9 - hu * 6; d_lagartija(R, gx_, gy_, t, hu > 0 ? 0 : -1.57 + Math.sin(pas * 2.3) * 0.7, (q > 0.6 && q < 0.8) || hu > 0); }
  const p = d_camino(u); return { suelo: 180, libre: [60, 300], punta: [d_ri(p[0]), Math.min(176, d_ri(p[1]))], va: [p[2], p[3]], camino: (v) => { const q = d_camino(v); return [d_ri(q[0]), Math.min(176, d_ri(q[1]))]; }, vela: [28, 112], puerta: [92, 40, 228, 180] };
}

// d_lagartija: una lagartija de la pared, vista desde arriba, de 18 px, con la cabeza hacia ang; corre: mueve las patas
function d_lagartija(R, x, y, t, ang, corre) {
  const c = Math.cos(ang), s = Math.sin(ang), q = (a, b, col) => R.pset(d_ri(x + a * c - b * s), d_ri(y + a * s + b * c), col), V = [hex('#3a4a34'), hex('#6a8450'), hex('#9ab870')], f = corre ? Math.sin(t * 26) * 1.6 : 0;
  for (let i = -12; i <= 7; i++) { const w = i > 3 ? 1.6 - (i > 6 ? 0.8 : 0) : i > -5 ? 1.7 : Math.max(0, 1.3 + (i + 5) * 0.17), on = Math.sin(i * 0.45 + t * (corre ? 20 : 1.6)) * (i < -3 ? (-i - 3) * 0.24 : 0); for (let j = -Math.ceil(w) - 1; j <= Math.ceil(w) + 1; j++) { const a = Math.abs(j); q(i + 1, j + on + 2, d_por(R.pget(d_ri(x + (i + 1) * c - (j + on + 2) * s), d_ri(y + (i + 1) * s + (j + on + 2) * c)), 0.93)); if (a <= w + 0.4) q(i, j + on, a > w - 0.5 ? V[0] : (i + 20) % 4 === 0 ? V[0] : j < 0 ? V[2] : V[1]); } }
  for (const [i, k] of [[2, 1], [2, -1], [-3, 1], [-3, -1]]) { const d = f * k * (i > 0 ? 1 : -1); for (let r = 2; r < 5; r++) q(i + (i > 0 ? 1 : -1) * (r - 2) * 0.6 + d * (r - 2) * 0.4, k * r, V[r === 4 ? 0 : 1]); } q(6, 1, d_K); q(6, -1, d_K);
}

// d_moja: los píxeles que han cambiado desde que se pintó el decorado (los personajes) se bañan con la luz de la vista: f(color, i, x, y) → color. Va lo primero en palacioDelante
function d_moja(R, o, f) { const B = R.buf, li = d_libra(o); for (let i = 0; i < 57600; i++) if (B[i] !== D_FOTO[i] && !D_FUEGO.has(B[i])) { const x = i % 320, y = (i / 320) | 0; if (!li(x, y)) B[i] = f(B[i], i, x, y); } }

// d_libra: o.salvo, una lista de cajas [x0, y0, x1, y1] donde los personajes conservan sus colores (Atom, por ejemplo)
const d_libra = (o) => { const L = o.salvo ?? []; return L.length ? (x, y) => L.some(([a, b, c, d]) => x >= a && x <= c && y >= b && y <= d) : () => false; };

const D_FUEGO = new Set([C.fuego, C.fuegoL, C.oroLL, C.brasa]);   // una llama que lleve alguien (T.d_antorcha) sigue encendida

// d_sillar: UN SILLAR GRANDE de primer término, con su cara de arriba, sus poros, desconchones y restos de cal; (x, y): la esquina de abajo a la izquierda; w × a, la cara; k, cuál; tn(color, cara, X, Y): su luz (cara 1, la de arriba)
function d_sillar(R, x, y, w, a, k, tn = (c) => c) {
  const P = h(k, 1, 660) < 0.45 ? D_TEZ : D_PIE, sx = x + w / 2 < 160 ? 4 : -4, tp = 5;
  for (let j = 0; j <= tp; j++) for (let i = 0; i <= w; i++) { const X = d_ri(x + i + sx * j / tp), Y = y - a - j; R.pset(X, Y, i === 0 || i === w || j === tp ? d_K : tn(d_tono(P, 0.8 + (d_fbm(X / 6 + k, Y / 2) - 0.5) * 0.6 - (j === 0 ? -0.2 : 0), X, Y), 1, X, Y)); }
  for (let j = 0; j <= a; j++) for (let i = 0; i <= w; i++) { const X = x + i, Y = y - j, b = Math.min(i, w - i) + Math.min(j, a - j); if (b < 2 && j < 3) continue; const po = d_um(X / 1.7 + k * 9, Y / 1.5) > 0.74, cal_ = d_fbm(X / 9 + k * 5, Y / 6 + k) > 0.63, m = (d_fbm(X / 8 + k, Y / 6) - 0.5) * 0.6; R.pset(X, Y, i === 0 || i === w || j === 0 ? d_K : tn(cal_ ? d_tono(D_MEZ, 0.6 + m - (po ? 0.2 : 0), X, Y) : d_tono(P, 0.56 + m - (po ? 0.32 : 0) + (j > a - 1.5 ? 0.24 : 0) + (i < 2 ? 0.1 : i > w - 2 ? -0.18 : 0) - (1 - j / a) * 0.16, X, Y), 0, X, Y)); }
}

// d_sepia: un color medio desteñido, como de recuerdo
const d_sepia = (c, f = 0.5) => { const g = ((c & 255) * 0.35 + ((c >>> 8) & 255) * 0.5 + ((c >>> 16) & 255) * 0.15) / 255; return z_mez(c, (0xff000000 | (d_ri(g * 200) << 16) | (d_ri(g * 224) << 8) | d_ri(Math.min(255, g * 248))) >>> 0, f); };

// d_piedra: un sillar de (x0, y0) a (x1, y1), redondeado por las esquinas, de tezontle rojo o de piedra gris según k
function d_piedra(p, x0, y0, x1, y1, k) {
  const P = h(k, 1, 660) < 0.45 ? D_TEZ : D_PIE, to = 0.5 + (h(k, 2, 660) - 0.5) * 0.26;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const bx = Math.min(x - x0, x1 - x), by = Math.min(y - y0, y1 - y); if (bx + by < 1) continue; const po = d_az(x * 3 + k, y * 5) > 0.84; p(x, y, d_tono(P, to + (y === y0 || x === x0 ? 0.24 : y === y1 || x === x1 ? -0.3 : 0) + (po ? -0.24 : 0) + (d_az(x, y) - 0.5) * 0.12, x, y)); }
}

// las hiladas que tapan la puerta: [x0, y0, x1, y1] de cada piedra, de abajo arriba, en las medidas de la pared
const D_HILADAS = (() => { const L = []; for (let r = 0; r < 10; r++) { let x = 150; const c = [[14, 11, 13, 12], [9, 14, 12, 15], [12, 15, 10, 13]][r % 3]; for (let k = 0; k < 4; k++) { L.push([x, 134 - r * 8, k === 3 ? 199 : x + c[k] - 1, 141 - r * 8]); x += c[k]; } } return L; })();

// d_tapando: la puerta según va (u 0–1), en las medidas de la pared: pone(x, y, color) pinta el dibujo de la pared; 0 deja ver el cuarto. 0–0,58 suben las hiladas; 0,54–0,82, la mezcla las cubre; 0,8–1, la alisan, se seca y se pinta el zócalo
function d_tapando(pone, u, orig) {
  const n = d_tr(u, 0, 0.58) * 40, me = d_tr(u, 0.54, 0.83) * 1.3, al = d_tr(u, 0.8, 1) * 1.35;
  if (u >= 1) return;
  for (let y = 62; y < 142; y++) for (let x = 150; x < 200; x++) pone(x, y, 0);
  // el dintel de cedro y el canto de la pared
  for (let y = 55; y < 62; y++) for (let x = 144; x <= 206; x++) pone(x, y, y === 55 || y === 61 || x === 144 || x === 206 ? d_K : d_tono(D_CED, 0.78 - (y - 56) * 0.07 + (d_um(x / 9, y * 1.3) - 0.5) * 0.5, x, y));
  for (let y = 62; y < 142; y++) for (let k = 0; k < 4; k++) { pone(150 + k, y, d_tono(D_OROR, 0.66 - k * 0.12 + (d_az(k, y) - 0.5) * 0.2, 150 + k, y)); pone(199 - k, y, d_tono(D_OROR, 0.6 - k * 0.12 + (d_az(k + 9, y) - 0.5) * 0.2, 199 - k, y)); }
  for (let k = 0; k < 40 && k < n; k++) { const [a, b, c, d] = D_HILADAS[k], q = d_lim(n - k), dy = d_ri(-(1 - d_sua(Math.min(1, q * 1.4))) * 9); if (q <= 0.02) continue; const p = (x, y, col) => { if (y + dy >= 62) pone(x, y + dy, d_por(col, 0.92)); }; if (q > 0.7) for (let x = a; x <= c; x++) { p(x, d, D_MEZ[1]); p(x, b, D_MEZ[3]); } for (let y = b; y <= d; y++) p(a, y, D_MEZ[1]); d_piedra(p, a + 1, b + 1, c, d - 1, k + 3); }
  if (me > 0) for (let y = 53; y < 142; y++) for (let x = 142; x <= 208; x++) { const den = (x >= 150 && x < 200 && y >= 62) || (x >= 144 && x <= 206 && y >= 55 && y < 62), bor = !den && d_puerta(x, y)[0] < 1 + d_um(x / 3, y / 3) * 3; if (!den && !bor) continue; const f = (142 - y) / 88 * 0.86 + d_fbm(x / 9, y / 7) * 0.36; if (f > me) continue; const filo = f > me - 0.05;
    let c = d_tono(D_MEZ, 0.5 + d_rel(x * 1.6 + 200, y * 1.6 + 30) * 1.5 + (d_fbm(x / 6, y / 3) - 0.5) * 0.4 + (filo ? 0.3 : 0), x, y);
    if (al > 0) { const g = (x - 142) / 66 * 0.6 + (142 - y) / 88 * 0.34 + d_fbm(x / 12 + 7, y / 9) * 0.34, z = d_lim((al - g) * 5); if (z > 0) c = z > D_TRAMA[y * 320 + x] ? z_mez(orig(x, y), c, (1 - z) * 0.5 + (1 - d_tr(u, 0.9, 1)) * 0.14) : c; }
    pone(x, y, c); }
}

const D_AZUL_T = [0.3, 0.37, 0.53];

// d_antesAlb: el salón de entonces, desteñido, con la escalera, la artesa de la mezcla, el cántaro y la lana de trabajo
function d_antesAlb(R) {
  return d_fijo(R, 'antesAlb', (b) => {
    b.set(d_salon(R, true));
    // la escalera de mano, atada con cuerda, apoyada a la derecha de la puerta
    const L = [[213, 150, 205, 66], [223, 151, 214, 66]]; for (const [a, c, d, e] of L) for (let k = 0; k <= 84; k++) { const x = d_ri(lerp(a, d, k / 84)), y = d_ri(lerp(c, e, k / 84)); R.pset(x + 4, y + 1, d_por(R.pget(x + 4, y + 1), 0.7)); R.pset(x - 1, y, d_K); R.pset(x, y, D_CED[6]); R.pset(x + 1, y, D_CED[4]); R.pset(x + 2, y, d_K); }
    for (let k = 1; k < 9; k++) { const u = k / 9, y = d_ri(lerp(150, 66, u)), a = d_ri(lerp(213, 205, u)), c = d_ri(lerp(223, 214, u)); R.linea(a - 2, y, c + 3, y, D_CED[5]); R.linea(a - 2, y + 1, c + 3, y + 1, d_K); R.rect(a - 1, y - 1, a + 1, y + 1, D_PET[4]); R.rect(c, y - 1, c + 2, y + 1, D_PET[3]); }
    // la artesa de madera con la mezcla, y la pala
    d_mancha(R, 252, 153, 17, 3, 0.5); for (let j = 0; j < 9; j++) { const w = 12 + j * 0.6; for (let i = -Math.ceil(w); i <= w; i++) R.pset(d_ri(250 + i), 152 - j, Math.abs(i) > w - 1 || j === 0 ? d_K : d_tono(D_CED, 0.62 + (d_um(i / 7, j) - 0.5) * 0.5, 250 + i, 152 - j)); } for (let i = -15; i <= 15; i++) { const a = d_ri(3 + Math.cos(i / 15 * 1.5) * 4 + d_az(i + 20, 4) * 1.5); for (let j = 0; j < a; j++) R.pset(250 + i, 143 - j, d_tono(D_MEZ, 0.8 - j * 0.02 + (i < 0 ? 0.1 : -0.1), 250 + i, 143 - j)); }
    R.linea(256, 138, 266, 112, D_CED[5]); R.linea(257, 138, 267, 112, D_CED[2]); R.linea(255, 138, 265, 112, d_K); R.linea(258, 138, 268, 112, d_K);
    for (let i = 0; i < 57600; i++) if (b[i]) b[i] = d_sepia(b[i], 0.42);
  });
}

// el montón de piedras que espera, a la izquierda de la puerta: baja según se van poniendo
const D_MONTON = (() => { const L = []; for (let r = 0; r < 4; r++) for (let k = 0; k < 5 - r; k++) L.push([98 + r * 5 + k * 10 + d_ri(h(r, k, 661) * 2), 149 - r * 7, 9 + d_ri(h(r, k, 662) * 2), r * 9 + k]); return L; })();

// d_tapiaG: la vista 'tapia general' entera: la noche, las hiladas que suben, la mezcla, las sombras de quienes trabajan y la lámpara
function d_tapiaG(R, t, o) {
  const u = d_lim(o.tapa ?? 0), l = d_vela_(t, 1), S = d_antesAlb(R), so = o.sombras ?? [120, 226];
  d_patio(R, t, true); for (let y = 40; y < 172; y++) for (let x = 6; x < 46; x++) { const i = y * 320 + x; R.buf[i] = d_sepia(R.buf[i], 0.3); }
  // el cuarto del oro, por lo que queda abierto
  const V_ = d_fijo(R, 'oroG', () => d_tesoro(R, 150, 62, 199, 141, 0.62)), la = 0.9 + 0.1 * Math.sin(t * 2.3) + 0.04 * Math.sin(t * 7.3);
  if (u < 0.6) for (let y = 62; y < 142; y++) for (let x = 150; x < 200; x++) R.pset(x, y, d_por(V_[y * 320 + x], la, la * 0.96, la * 0.9));
  D_TMP.set(S); d_tapando((x, y, c) => { D_TMP[y * 320 + x] = c && d_sepia(c, 0.3); }, u, (x, y) => S[y * 320 + x]);
  const ab = 1 - d_tr(u, 0, 0.58), cub = d_ri(D_MONTON.length * (1 - d_tr(u, 0.02, 0.56)));
  { const prev = R.usar(D_TMP); if (cub) d_mancha(R, 122, 150, 30, 3, 0.5); for (let k = 0; k < cub; k++) { const [x, y, w, q] = D_MONTON[k]; R.rect(x - 1, y - 7, x + w, y, d_K); d_piedra((a, b, c) => R.pset(a, b, d_sepia(c, 0.3)), x, y - 6, x + w - 1, y - 1, q + 60); } R.usar(prev); }
  if (cub > 3) R.base(96, 143, 96 + 10 * Math.min(5, cub), 150, 'las piedras');
  // la luz: la lámpara de aceite, en el suelo; el oro, por el vano (abre un camino en el suelo y tiñe el techo); la luna, por el patio
  const Lq = d_foco('lampG', 184, 150, 190, 0.82, 1.5), Lo = d_mapa('oroGL', (x, y) => { if (y >= 142) { const q = (y - 142) / 38, w = 25 + q * 46, a = Math.abs(x - 175) / w; return Math.max(0, 1 - a * a) * (1 - q * 0.62) * 1.1; } const dx = Math.max(0, 150 - x, x - 200), dy = Math.max(0, 62 - y), d = Math.hypot(dx, dy); return y < 36 ? Math.max(0, 1 - Math.abs(x - 175) / 90) * 0.5 : Math.max(0, 1 - d / 34) * 0.62; }), Lu = d_mapa('lunaG', (x, y) => { const p = d_deG(x, y); if (!p) return 0; const X = p[0] - 54, D = p[2] + X * 0.42, W = p[1] - X * 0.34; return Math.min(1, Math.max(0, Math.min((D - 17) / 3, (78 - D) / 3, (W - 60) / 3))); });
  d_luz(R, D_TMP, D_AZUL_T, [[Lq, [0.72, 0.5, 0.22], l], [Lo, [0.95, 0.62, 0.12], Math.pow(ab, 0.75) * la], [Lu, [0.12, 0.17, 0.26], 1]], 16);
  // las sombras de quienes trabajan, agrandadas en la pared por la lámpara
  for (const x0 of so) { const c = x0 + 7, k = (c - 184) / 62, cx = 184 + (c - 184) * 1.52 + Math.sin(t * 9) * 0.8, al = 70 + l * 6; if (Math.abs(k) < 0.12) continue; for (let y = 60; y < 142; y++) for (let x = d_ri(cx - 24); x <= cx + 24; x++) { if (x < 56 || x > 266 || (x > 149 && x < 200 && y > 61)) continue; const v = (142 - y) / al, dx = Math.abs(x - cx - Math.sin(t * 9 + v * 2) * v), cab = Math.hypot(dx / 11.5, (v - 0.8) / 0.185), cu = v < 0.56 ? 9.5 + Math.sin(v * 5) * 2.4 - (v > 0.5 ? (v - 0.5) * 60 : 0) : v < 0.66 ? 4 : 0, br = v > 0.24 && v < 0.52 ? Math.abs(dx - 13 - (0.52 - v) * 9) : 9, f = cab < 1 || dx < cu || br < 2.6 ? 1 : cab < 1.16 || (cu && dx < cu + 2) || br < 4 ? 0.5 : 0; if (f > z_bay(x, y) * 0.9) R.pset(x, y, d_por(R.pget(x, y), 0.6, 0.62, 0.74)); } }
  // la lámpara, el haz de la luna y los brillos del oro
  d_lampara(R, 184, 156, t); d_polillas(R, 185, 140, t, 13); d_haz2(R, t);
  if (ab > 0.05) { const den = (x, y) => D_TMP[y * 320 + x] === 0 && x > 149 && x < 200 && y > 61 && y < 142; d_brillos(R, t, [152, 64, 198, 140], 16, den); d_motas(R, t, [140, 60, 212, 160], d_ri(26 * ab), C.oroL, { vy: -4, f: 0.9 }); }
  d_brasero(R, 224, 149, t, { vivo: true, brasa: 0.5 }); d_humo(R, 224, 120, t, { al: 80, f: 0.34, col: hex('#8a9ab0') });
  return { suelo: 158, libre: [96, 262], puerta: [150, 62, 200, 142], lampara: [184, 150], nivel: d_ri(142 - d_tr(u, 0, 0.58) * 80), escalera: [214, 150, 206, 66], artesa: [236, 134, 266, 152] };
}

// d_lampara: LA LÁMPARA DE ACEITE, un cuenco de barro con su mecha; (x, y): el centro y el suelo
function d_lampara(R, x, y, t) { d_mancha(R, x, y + 1, 10, 2, 0.4); for (let j = 0; j < 6; j++) { const w = 4 + j * 0.8; for (let i = -Math.ceil(w); i <= w; i++) R.pset(d_ri(x + i), y - j, Math.abs(i) > w - 1 || j === 0 ? d_K : i < 0 ? hex('#c8784a') : hex('#8a4a2c')); } R.linea(x - 7, y - 6, x + 7, y - 6, hex('#e8a060')); R.pset(x + 1, y - 7, d_K); for (let j = -11; j <= 11; j++) for (let i = -13; i <= 13; i++) { const d = Math.hypot(i / 1.15, j) / 11; if (d < 1 && (1 - d) * 0.75 > z_bay(x + i, y - 11 + j)) R.pset(x + i, y - 11 + j, z_mez(R.pget(x + i, y - 11 + j), C.fuegoL, 0.3)); } d_llama(R, x + 1, y - 7, t, 9, 5); }

// d_haz2: el haz azul de la luna que entra del patio
function d_haz2(R, t) { const m = d_mapa('haz2', (x, y) => { if (x < 44 || x > 150) return 0; const u = (x - 44) / 106, a = lerp(62, 112, u), b = lerp(150, 156, u); return y < a || y > b ? 0 : Math.min(1, (y - a) / 6, (b - y) / 8) * (1 - u) * (0.5 + 0.5 * d_um((y - a) / (b - a) * 8, 7.7)); }), B = R.buf, K = hex('#a8c8e8'); for (let y = 60; y < 158; y++) for (let x = 44; x < 152; x++) { const i = y * 320 + x, v = Math.floor(m[i] * (0.86 + 0.14 * Math.sin(t * 0.7 + y * 0.1)) * 5 + D_TRAMA[i]) / 5; if (v > 0) B[i] = z_mez(B[i], K, v * 0.17); } d_motas(R, t, [46, 70, 140, 150], 16, C.nieve, { f: 0.5, vx: 1.6, vy: 0.5 }); }

// general, delante: los personajes, con la luz del recuerdo; la cubeta y las piedras de primer término, y el borde que se apaga
function d_tapiaGD(R, t, o) {
  const u = d_lim(o.tapa ?? 0), ab = Math.pow(1 - d_tr(u, 0, 0.58), 0.75), l = d_vela_(t, 1), Lq = d_foco('lampG', 184, 150, 190, 0.82, 1.5);
  d_moja(R, o, (c, i, x, y) => { const iz = x < 184 ? 1 : -1, v = Lq[i] * l, q = Math.exp(-Math.hypot((x - 175) / 40, (y - 140) / 34)) * ab, bo = R.buf[i + iz] === D_FOTO[i + iz] ? 0.34 * (0.4 + ab) : 0; return d_por(d_sepia(c, 0.34), 0.44 + v * 0.66 + q * 0.5 + bo, 0.48 + v * 0.44 + q * 0.32 + bo * 0.8, 0.62 + v * 0.18 + bo * 0.3); });
  d_sobre(R, d_fijo(R, 'tapiaGD', (b) => {
    d_cubeta(R, 36, 178, 1.25); for (const [x, y, w, a, k] of [[284, 163, 27, 12, 78], [266, 182, 25, 13, 73], [293, 183, 30, 18, 71], [66, 183, 23, 11, 74]]) d_sillar(R, x, y, w, a, k);
    for (let i = 0; i < 57600; i++) if (b[i]) { const q = Math.max(0, 1 - Math.hypot(i % 320 - 184, ((i / 320) | 0) - 150) / 170); b[i] = d_por(d_sepia(b[i], 0.4), 0.42 + q * 0.5, 0.45 + q * 0.32, 0.6); }
  }));
  const V_ = d_mapa('vinT', (x, y) => Math.max(0, Math.hypot((x - 160) / 190, (y - 96) / 118) - 0.72) * 1.5), B = R.buf, K = hex('#0e1830'); for (let i = 0; i < 57600; i++) { const v = Math.floor(V_[i] * 8 + D_TRAMA[i]) / 8; if (v > 0) B[i] = z_mez(B[i], K, Math.min(0.72, v)); }
}

// d_cubeta: LA CUBETA DE MADERA con mezcla y la llana clavada; (x, y): el centro y el suelo; e: el tamaño (1 = 22 × 22)
function d_cubeta(R, x, y, e = 1) {
  d_mancha(R, x + 3 * e, y, 14 * e, 2.6 * e, 0.5); const al = d_ri(20 * e);
  for (let j = 0; j <= al; j++) { const w = (8.4 + j / al * 2.6) * e; for (let i = -Math.ceil(w); i <= w; i++) { const f = j / al; R.pset(d_ri(x + i), y - j, Math.abs(i) > w - 1 || j === 0 ? d_K : Math.abs(f - 0.25) < 0.055 || Math.abs(f - 0.72) < 0.055 ? (i < -w * 0.3 ? C.piedraL : C.piedraS) : d_mod(d_ri(i), d_ri(5 * e)) === 0 ? D_CED[1] : d_tono(D_CED, 0.72 - (i / w) * 0.26 + (d_um(i / 2, j / 6) - 0.5) * 0.4, x + i, y - j)); } }
  const W = 11 * e; for (let j = -3 * e; j <= 3 * e; j++) for (let i = -W; i <= W; i++) { const d = (i / W) ** 2 + (j / (3.2 * e)) ** 2; if (d <= 1) R.pset(d_ri(x + i), d_ri(y - al + j), d > 0.78 ? d_K : d > 0.6 ? D_CED[5] : d_tono(D_MEZ, 0.72 + (d_um(i / 3, j) - 0.5) * 0.7, d_ri(x + i), d_ri(y - al + j))); }
  // la llana: la hoja en la mezcla y el mango
  R.linea(x + 3 * e, y - al, x + 9 * e, y - al - 9 * e, d_K); for (let k = 0; k < 10 * e; k++) for (let i = -1; i <= 2; i++) R.pset(d_ri(x + 3 * e + k * 0.62 + i), d_ri(y - al - k), i === -1 || i === 2 ? d_K : k > 4 * e ? D_CED[6] : C.piedraL);
}

// el rincón del salón en esquina (x 128): la pared de la puerta viene hacia aquí por la derecha y la otra se va por la izquierda. d_deT: qué se ve en (x, y): [U, V, qué (0 la pared de la puerta, 1 la otra, 2 suelo, 3 techo)]
const d_fT = (x) => (x >= 128 ? (x + 160) / 288 : 1 + (128 - x) / 420);

const d_deT = (x, y) => { const f = d_fT(x), v = (y - 92) / f; return [x >= 128 ? 128 + 288 * (1 - 1 / f) : 128 - (128 - x) / (0.5 + 0.5 * f), 92 + v, v > 58 ? 2 : v < -50 ? 3 : x >= 128 ? 0 : 1, f]; };

const D_PT = [165, 214, 62];   // la puerta en esta pared: de U 165 a U 214, desde V 62 (en pantalla, x 171–250)

// d_tapiaCAlb: pinta el rincón de noche, sin luz
function d_tapiaCAlb(R) {
  return d_fijo(R, 'tapiaC', () => {
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
      const [U, V, q, f] = d_deT(x, y); let c;
      if (q < 2) { const W = 36 + (V - 42) / 108 * 106; c = d_pared(q ? U + 6 : U * 1.02, W, x, y, q ? x + 660 : U * 2.1 + 300, y / f * 1.3 + 30, q ? 0.9 : 1.2); const ao = Math.min(1, Math.abs(x - 128) / 26); c = d_por(c, 0.74 + 0.26 * ao, 0.72 + 0.28 * ao, 0.78 + 0.22 * ao); if (q) c = d_por(c, 0.86, 0.86, 0.92); }
      else if (q === 3) { const s = (92 - y) / 50, X = (x - 128) / s, D = 100 / s; const u = d_mod(X * 0.8 + D * 1.5, 26), ve = (d_um((X - D) / 14, u) - 0.5) * 0.4; c = u < 11 ? d_tono(D_CED, 0.46 + ve + (u < 1.4 ? 0.2 : 0), x, y) : u < 14 ? D_CED[0] : d_tono(D_CED, 0.2 + (d_mod(X - D, 11) < 1.3 ? -0.16 : 0) + ve * 0.5, x, y); }
      else { const s = (y - 92) / 58, X = (x - 128) / s, D = 120 / s, a = X * 0.7 + D * 1.3, b = X * 0.7 - D * 1.3, m = (d_fbm(a / 22, b / 22) - 0.5) * 0.5; c = d_tono(D_SUE, 0.58 + m + (d_um(a / 3, b / 3 + 70) > 0.88 ? -0.2 : 0), x, y); if (Math.abs(d_mod(a, 46) - 20) < 0.6 || Math.abs(d_mod(b + 3 * d_um(a / 8, 2), 52) - 20) < 0.6) c = D_SUE[1]; }
      R.pset(x, y, c);
    }
    // las aristas: la esquina, la viga de arriba y la raya del suelo
    for (let x = 0; x < 320; x++) { const f = d_fT(x), a = d_ri(92 - 50 * f), b = d_ri(92 + 58 * f), n = d_ri(5 * f); for (let j = 0; j <= n; j++) R.pset(x, a - j, j === 0 || j === n ? d_K : d_tono(D_CED, 0.56 + (d_um(x / 12, j * 2) - 0.5) * 0.5, x, a - j)); R.pset(x, b, d_K); R.pset(x, b + 1, D_SUE[0]); }
    for (let y = 43; y < 150; y++) { R.pset(128, y, z_mez(R.pget(128, y), d_K, 0.6)); R.pset(127, y, z_mez(R.pget(127, y), d_K, 0.25)); }
    // el paso al patio en la otra pared (x 22–70), con su marco de cedro
    for (let y = 58; y < 160; y++) for (let x = 18; x <= 74; x++) { const b = 92 + 58 * d_fT(x); if (y >= b) continue; const m = x < 22 || x > 70 || y < 62; R.pset(x, y, m ? (x === 18 || x === 74 || y === 58 || x === 21 || x === 71 || y === 62 ? d_K : d_tono(D_CED, 0.6 + (d_um(y < 62 ? x / 9 : x * 1.3, y < 62 ? y * 1.3 : y / 9) - 0.5) * 0.5, x, y)) : x > 66 ? d_tono(D_CALR, 0.62 - (x - 66) * 0.06, x, y) : 0); }
    // lo que queda en el rincón: un brasero apagado, lanzas y una rodela contra la pared
    for (const [a, b] of [[84, 90], [89, 93], [95, 97]]) { for (let k = 0; k <= 92; k++) { const x = d_ri(lerp(a, b, k / 92)), y = 153 - k; R.pset(x + 2, y, d_por(R.pget(x + 2, y), 0.72)); R.pset(x, y, D_CED[5]); R.pset(x + 1, y, D_CED[2]); } for (let j = 0; j < 9; j++) { const w = j < 6 ? 2 - j * 0.1 : (8 - j) * 0.7; for (let i = -Math.ceil(w); i <= w; i++) R.pset(d_ri(b + i), 60 - j, i < 0 ? C.piedraL : C.piedraS); } }
    R.disco(110, 136, 14, d_K); R.disco(110, 136, 13, (x, y, d) => (d > 0.84 ? (Math.floor(Math.atan2(y - 136, x - 110) * 6) % 2 ? C.piedraL : C.piedra) : d < 0.24 ? (x + y < 246 ? C.piedraL : C.piedraS) : Math.abs(x - 110) < 1.6 || Math.abs(y - 136) < 1.6 ? D_CED[1] : d_tono(D_ROJ, 0.6 - (x - 110) * 0.02 - (y - 136) * 0.02, x, y)));
  });
}

// d_bulto: el relieve del sombrero de Atom debajo de la mezcla y su ala, que queda fuera; centro del ala en (x, y), 40 px de ancho; u: cuánto ha salido
function d_sombreroPared(R, x, y, u, t, luz) {
  if (u <= 0) return; const P = d_ram('#3a2a18', '#5a4326', '#a07c44', '#cda864', '#eccf90'), a = d_sua(d_tr(u, 0, 0.6)), b = d_sua(d_tr(u, 0.35, 1)), alto = 17 * a, W = 13 * (0.6 + 0.4 * a);
  // la copa, un bulto tapado de mezcla con un trozo de fieltro y su cinta a la vista
  for (let j = 0; j <= alto + 2; j++) { const v = j / Math.max(1, alto), w = W * (v < 0.72 ? 1 - v * 0.14 : 0.9 * Math.sqrt(Math.max(0, 1 - ((v - 0.72) / 0.36) ** 2))); for (let i = -Math.ceil(w) - 2; i <= Math.ceil(w) + 3; i++) { const X = d_ri(x + i), Y = d_ri(y - 2 - j), q = i / Math.max(1, w), c = R.pget(X, Y); if (Math.abs(q) > 1) { if (i > 0 && i < w + 3 && v < 0.9) R.pset(X, Y, d_por(c, 0.5, 0.48, 0.52)); continue; } const hue = d_um(i / 4 + 3, j / 3.4 + 2) > 0.6 && v > 0.1, l = 0.72 - q * 0.5 + (v > 0.78 ? 0.14 : 0) + d_rel(X * 1.7, Y * 1.7) * 1.2 - (Math.abs(q) < 0.24 && v > 0.62 ? 0.2 : 0); const base = v < 0.24 && v > 0.04 ? (d_um(i / 5, 4) > 0.4 ? d_tono(D_ROJ, l * 0.9, X, Y) : d_tono(D_MEZ, l, X, Y)) : hue ? d_tono(P, l + 0.16, X, Y) : d_tono(D_MEZ, l, X, Y); R.pset(X, Y, Math.abs(q) > 0.93 ? d_K : d_por(base, luz * 1.02, luz * 0.82, luz * 0.62)); } }
  // el ala, que asoma hacia fuera, con su sombra larga y la mezcla que escurre
  const L = 21 * (0.35 + 0.65 * b), g = 2.2 + 3.4 * b; for (let i = -L - 2; i <= L + 5; i++) for (let j = 0; j < 9 * b; j++) { const X = d_ri(x + i + 3), Y = d_ri(y + 3 + j); if (((i / (L + 2)) ** 2 + (j / (9 * b)) ** 2) < 1) R.pset(X, Y, d_por(R.pget(X, Y), 0.56, 0.52, 0.56)); }
  for (let j = -g; j <= g; j++) for (let i = -L; i <= L; i++) { const d = (i / L) ** 2 + (j / g) ** 2; if (d > 1) continue; const X = d_ri(x + i), Y = d_ri(y + j + Math.abs(i / L) ** 2 * -1.6), l = 0.82 - (i / L) * 0.26 + (j < 0 ? 0.06 : -0.1), bo = ((i / (L - 1)) ** 2 + (j / (g - 0.9)) ** 2) > 1; R.pset(X, Y, bo ? d_K : d_por(j < -g * 0.3 && Math.abs(i) < W ? D_MEZ[2] : j > g * 0.45 ? P[2] : d_tono(P, l, X, Y), Math.min(1.1, luz * 1.08), luz * 0.94, luz * 0.78)); }
  for (const [i, v, k] of [[-9, 0.4, 1], [4, 0.27, 2], [13, 0.33, 3]]) { const q = d_mod(t * v + k * 0.3, 1), n = d_ri(q * 7 * b); for (let j = 0; j < n; j++) R.pset(d_ri(x + i), d_ri(y + g + j), D_MEZ[4]); if (q > 0.7) R.pset(d_ri(x + i), d_ri(y + g + 6 + (q - 0.7) * 90), D_MEZ[4]); }
}

// d_tapiaC: la vista 'tapia cerca' entera: el patio, la mezcla fresca, la antorcha, el sombrero y el que duerme
function d_tapiaC(R, t, o) {
  const u = d_lim(o.tapa ?? 1), S = d_tapiaCAlb(R), l = d_vela_(t, 4), M = R.buf;
  // por el paso: el patio de noche, con el centinela que va y viene
  { const b = d_fijo(R, 'patioT', () => { for (let y = 56; y < 162; y++) for (let x = 18; x < 72; x++) { const v = d_tr(y, 60, 104) * 3, i = Math.min(2, Math.floor(v)), S_ = [C.noche0, C.noche1, C.noche2, C.noche3], q = x < 40 ? 100 : 96; let c = v - i > z_bay(x, y) ? S_[i + 1] : S_[i]; const N = (k) => d_por(k, 0.24, 0.32, 0.5); if (y > q && y < 128) c = N(y < q + 3 ? D_CALR[9] : y < q + 6 ? D_ROJ[5] : x % 17 < 5 ? D_CALR[8] : D_CALR[y > 124 ? 2 : 0]); if (y >= 128) c = N(d_tono(D_CALR, 0.6 + (d_fbm(x / 7, y / 3) - 0.5) * 0.5 - ((y * 1.7 | 0) % 11 === 0 ? 0.2 : 0), x, y)); R.pset(x, y, c); } }); for (let y = 56; y < 162; y++) M.set(b.subarray(y * 320 + 18, y * 320 + 72), y * 320 + 18); }
  R.recorte([22, 63, 66, 160]); for (let k = 0; k < 16; k++) if (Math.sin(t * (1 + k % 3) + k * 2) > -0.4) R.pset(23 + d_ri(h(k, 1, 665) * 42), 65 + d_ri(h(k, 2, 665) * 26), C.noche4); R.disco(52, 74, 6, C.nieve); R.disco(54, 73, 4.6, hex('#d4e0ec')); R.pset(50, 75, C.niebla); R.pset(53, 77, C.niebla); { const x = 14 + Math.abs(d_mod(t * 6, 116) - 58), dir = d_mod(t * 6, 116) > 58 ? 1 : -1; d_gente(R, x, 142, t, 1, dir, { lanza: true }); d_llama(R, 58, 118, t, 7, 7); R.linea(58, 119, 58, 126, C.maderaS); } for (let y = 63; y < 160; y++) for (let x = 22; x < 67; x++) R.pset(x, y, d_por(R.pget(x, y), 0.84, 0.9, 1)); R.recorte(null);
  // la puerta, tapada de prisa: piedras mal cubiertas de mezcla fresca
  D_TMP.set(S);
  for (let y = 0; y < 180; y++) for (let x = 150; x < 292; x++) {
    const [U, V, q, f] = d_deT(x, y); if (q !== 0) continue; const den = U > D_PT[0] && U < D_PT[1] && V > D_PT[2], din = U > D_PT[0] - 6 && U < D_PT[1] + 6 && V > 54 && V <= D_PT[2], dx = Math.max(D_PT[0] - U, U - D_PT[1], 0), dy = Math.max(D_PT[2] - V, 0), lej = Math.hypot(dx, dy), i = y * 320 + x; let c = D_TMP[i];
    if (din) c = Math.abs(V - 54.5) < 0.6 || V > 61.4 || U < D_PT[0] - 5.2 || U > D_PT[1] + 5.2 ? d_K : d_tono(D_CED, 0.8 - (V - 55) * 0.05 + (d_um(U / 8, V * 1.2) - 0.5) * 0.5, x, y);
    if (den) { const r = Math.floor((150 - V) / 11), a = d_mod(U + (r % 2) * 7 + r * 3, 15.5), b = d_mod(150 - V, 11), k = Math.floor((U + (r % 2) * 7 + r * 3) / 15.5) + r * 9, P = h(k, 1, 666) < 0.45 ? D_TEZ : D_PIE; c = a < 1.3 || b < 1.3 ? D_MEZ[1] : d_tono(P, 0.52 + (h(k, 2, 666) - 0.5) * 0.26 + (a < 2.6 || b > 9.6 ? 0.22 : a > 14 || b < 2.4 ? -0.22 : 0) + (d_az(x * 3, y * 5) > 0.84 ? -0.2 : 0) + (d_az(x, y) - 0.5) * 0.12, x, y); }
    // la mezcla: tapa casi todo, se sale por los bordes a brochazos y deja asomar piedras en la esquina de arriba
    if (den || din || lej < 7) { const n = d_fbm(U / 9 + 3, V / 8), sube = (150 - V) / 96, cub = u * 1.36 - sube * 0.72 - n * 0.5 - (den ? 0 : din ? 0.7 - (U - 176) * 0.006 : 0.4 + lej * 0.1) - (U > 190 && V < 82 ? (U - 188) * 0.02 : 0); if (cub > 0) { const rel = d_rel(x * 1.1 + 90, y / f * 1.2 + 14), pa = Math.floor(U / 17 + V / 23 + n), ra = Math.hypot(U - 150 - h(pa, 1, 668) * 40, V - 160 + h(pa, 2, 668) * 60), arco = (d_mod(ra + n * 6, 7.5) / 7.5 - 0.5) * 0.26 + (d_mod(ra + n * 6, 7.5) < 0.9 ? -0.16 : 0); c = d_tono(D_MEZ, 0.64 + rel * 1.1 + arco + (cub < 0.05 ? 0.3 : 0) + (d_fbm(U / 20, V / 16) - 0.5) * 0.34, x, y); if (cub < 0.03) c = z_mez(c, d_K, 0.35); } }
    D_TMP[i] = c;
  }
  const La = d_mapa('antT', (x, y) => { const p = d_deT(x, y), d = Math.hypot(x - 142, (y - 66) * 0.95) / 212; return Math.pow(Math.max(0, 1 - d), 1.35) * (p[2] === 1 ? 0.86 : p[2] === 3 ? 0.8 : 1.06); });
  d_luz(R, D_TMP, [0.24, 0.27, 0.42], [[La, [0.98, 0.66, 0.3], l]], 16);
  // el brillo húmedo de la mezcla, que tiembla con la llama
  for (let k = 0; k < 60; k++) { const U = 167 + h(k, 1, 667) * 45, V = 64 + h(k, 2, 667) * 82, x = d_ri(288 / (1 - (U - 128) / 288) - 160), y = d_ri(92 + (V - 92) * d_fT(x)), v = 0.5 + 0.5 * Math.sin(t * (3 + h(k, 3, 667) * 4) + k); if (v > 0.55 && D_MEZ.includes(D_TMP[y * 320 + x])) { R.pset(x, y, z_mez(R.pget(x, y), C.oroLL, 0.55)); R.pset(x + 1, y, z_mez(R.pget(x + 1, y), C.oroLL, 0.3)); } }
  const s = [214, 84]; d_sombreroPared(R, s[0], s[1], d_lim(o.sombrero ?? 0), t, 0.86 * l + 0.04);
  // la antorcha en su argolla, junto a la esquina, y quien duerme en el petate del rincón
  for (let j = 0; j < 22; j++) { const x = 140 + d_ri(j * 0.18); R.rect(x - 2, 90 - j, x + 2, 90 - j, d_K); R.rect(x - 1, 90 - j, x + 1, 90 - j, j > 15 ? D_PET[j % 2 ? 2 : 3] : D_CED[5]); } R.rect(134, 80, 146, 82, d_K); R.linea(135, 81, 145, 81, C.piedraL);
  for (let j = -30; j <= 30; j++) for (let i = -30; i <= 30; i++) { const d = Math.hypot(i, j) / 30; if (d < 1 && (1 - d) * 0.75 * l > z_bay(144 + i, 60 + j)) R.pset(144 + i, 60 + j, z_mez(R.pget(144 + i, 60 + j), C.fuegoL, 0.26)); } d_llama(R, 144, 69, t, 21, 3); d_humo(R, 144, 46, t, { al: 40, n: 14, f: 0.4, col: hex('#6a6070') });
  d_polillas(R, 145, 54, t, 17); d_dormido(R, 60, 166, t, 0.42);
  return { suelo: 162, libre: [84, 262], puerta: [171, 54, 250, 168], sombrero: s, antorcha: [144, 60], mezcla: [[190, 126], [236, 100], [222, 140]] };
}

// d_dormido: un soldado que duerme en su petate, tapado con la manta, que sube y baja; el casco al lado
function d_dormido(R, x, y, t, l) {
  const N = (c) => d_por(c, l + 0.1, l + 0.02, l + 0.12), re = Math.sin(t * 1.5) * 1.3; d_mancha(R, x, y, 30, 3, 0.4);
  for (let i = -27; i <= 25; i++) for (let j = 0; j < 3; j++) R.pset(x + i, y - j, N(j === 0 ? D_PET[0] : D_PET[(i + j * 2 + 60) % 4 < 2 ? 4 : 2]));
  for (let i = -14; i <= 24; i++) { const a = d_ri(4 + Math.sin((i + 14) / 38 * Math.PI) * (5 + re) + (i > 16 ? 2 : 0)); for (let j = 0; j <= a; j++) R.pset(x + i, y - 3 - j, j === a || i === -14 || i === 24 ? d_K : N(d_mod(i + 14, 9) < 2 ? C.oroS : d_tono(D_ROJ, 0.7 - (1 - j / a) * 0.4 + Math.sin(i * 0.9) * 0.1, x + i, y - 3 - j))); }
  R.disco(x - 19, y - 8, 5, d_K); R.disco(x - 19, y - 8, 4, (X, Y) => N(Y < y - 9 || X < x - 21 ? hex('#4a2c18') : hex('#e0a878'))); R.pset(x - 18, y - 8, N(hex('#6a4030'))); R.pset(x - 16, y - 8, N(hex('#6a4030')));
  for (let j = 0; j < 6; j++) { const w = j < 1 ? 6 : 4.6 - j * 0.6; for (let i = -Math.ceil(w); i <= w; i++) R.pset(d_ri(x - 34 + i), y - j, Math.abs(i) > w - 0.9 ? d_K : N(i < 0 ? hex('#dce4ec') : hex('#7c889a'))); }
}

// cerca, delante: los personajes con la luz de la antorcha; la cubeta, las piedras que sobraron y la mezcla caída
function d_tapiaCD(R, t, o) {
  const l = d_vela_(t, 4); d_moja(R, o, (c, i, x, y) => { const d = Math.max(0, 1 - Math.hypot(x - 142, (y - 80) * 0.9) / 190) * l, iz = x > 142 ? -1 : 1, bo = R.buf[i + iz] === D_FOTO[i + iz] ? 0.3 : 0; return d_por(c, 0.44 + d * 0.72 + bo, 0.42 + d * 0.5 + bo * 0.7, 0.54 + d * 0.22 + bo * 0.2); });
  d_sobre(R, d_fijo(R, 'tapiaCD', (b) => {
    for (const [x, y, w, a, k] of [[296, 160, 26, 13, 85], [264, 183, 22, 10, 78], [287, 184, 36, 18, 84]]) d_sillar(R, x, y, w, a, k);
    for (const [x, y, r] of [[208, 176, 9], [226, 179, 6], [188, 179, 5], [252, 178, 4]]) for (let j = -3; j <= 3; j++) for (let i = -r; i <= r; i++) if ((i / r) ** 2 + (j / 2.6) ** 2 <= 1) R.pset(x + i, y + j, d_tono(D_MEZ, 0.7 - j * 0.12 + (d_az(x + i, y + j) - 0.5) * 0.3, x + i, y + j));
    d_cubeta(R, 240, 178, 1.3);
    for (let i = 0; i < 57600; i++) if (b[i]) { const x = i % 320, d = Math.max(0, 1 - Math.hypot(x - 142, ((i / 320) | 0) - 80) / 220); b[i] = d_por(b[i], 0.3 + d * 0.9, 0.29 + d * 0.62, 0.42 + d * 0.3); }
  }));
}

// el salón de noche, más cerca que en la general (1,3 veces): la pared va de y 26 a y 150; el vano de la puerta, x 130–195; el boquete, x 118–206, y 56–150. Sale del centro (161, 100)
const D_HC = [161, 100];

// d_huecoAlb: pinta el salón de noche visto más cerca, sin luz, y prepara la forma del boquete
function d_huecoAlb(R) {
  return d_fijo(R, 'huecoAlb', () => {
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { let c;
      if (y >= 26 && y < 150) { const V = y < 62 ? 36 + (y - 26) / 1.3 : 142 - (150 - y) / 1.3, U = 174 + (x - 162) / 1.3; c = d_pared(U, V, x, y, x + 380, y + 50, 1); const ao = Math.min(1, (y - 24) / 14, (152 - y) / 8); c = d_por(c, 0.82 + 0.18 * ao); }
      else if (y < 26) { const s = (100 - y) / 74, X = (x - 161) / s, D = 1 - 1 / s, u = d_mod(X + 15, 33), ve = (d_um(X * 0.7, D * 22) - 0.5) * 0.4; c = u < 14 ? d_tono(D_CED, 0.62 + ve + (u < 1.4 ? 0.2 : 0), x, y) : u < 17 ? D_CED[0] : d_tono(D_CED, 0.3 + (d_mod(D * 200, 11) < 2 ? -0.18 : 0) + ve * 0.5, x, y); }
      else { const s = (y - 100) / 50, X = (x - 161) / s, D = 200 * (1 - 1 / s), m = (d_fbm(X / 24, D / 13) - 0.5) * 0.5; c = d_tono(D_SUE, 0.62 + m - (D < 5 ? 0.3 - D * 0.05 : 0) + (d_um(X / 3, D / 2 + 70) > 0.88 ? -0.2 : 0), x, y); if (Math.abs(d_mod(D, 40) - 34) < 0.8 || Math.abs(d_mod(X + 6 * d_um(D / 9, 3), 62) - 40) < 0.5) c = D_SUE[1]; }
      R.pset(x, y, c); }
    for (let x = 0; x < 320; x++) { for (let y = 21; y <= 26; y++) R.pset(x, y, y === 21 || y === 26 ? d_K : d_tono(D_CED, 0.6 + (d_um(x / 11, y * 2) - 0.5) * 0.5, x, y)); R.pset(x, 150, d_K); R.pset(x, 151, D_SUE[0]); }
    for (const [gx, gy, n, k, dy] of [[92, 44, 40, 1, 1], [236, 42, 50, 2, 1], [104, 120, 26, 3, -1], [222, 122, 30, 4, -1]]) { let x = gx, y = gy; for (let i = 0; i < n; i++) { R.pset(d_ri(x), d_ri(y), z_mez(R.pget(d_ri(x), d_ri(y)), D_CALR[0], 0.74 * (1 - i / n) + 0.16)); x += (h(i, k, 670) - 0.5) * 2.6; y += dy; } }
    d_pilar(R, 14, 27, 38, 156, 1.3); d_pilar(R, 284, 27, 308, 156, 1.3, { luz: 1 });
    d_petates(R, 268, 153); d_vasija(R, 52, 156, 2, 1.5);
    // el pico y la barra con que la abren, contra la pared
    for (let k = 0; k <= 50; k++) { const x = d_ri(98 - k * 0.2), y = 153 - k; R.pset(x - 1, y, d_K); R.pset(x, y, D_CED[6]); R.pset(x + 1, y, D_CED[3]); R.pset(x + 2, y, d_K); } for (let i = -10; i <= 10; i++) { const y = 103 + d_ri(i * i * 0.05); R.rect(88 + i, y - 2, 88 + i, y + 1, i % 20 === 0 ? d_K : C.piedraS); R.pset(88 + i, y - 2, C.piedraL); R.pset(88 + i, y + 2, d_K); R.pset(88 + i, y - 3, d_K); }
  });
}

// d_huecoM: a qué altura de la obra (o.abre) se abre cada punto (ab) y salta la cal de encima (cal); y sus piedras: [x, y, cuándo cae, k]
function d_huecoM() {
  let m = D_BUF.get('huecoM'); if (m) return m;
  const ab = new Float32Array(57600).fill(9), cal = new Float32Array(57600).fill(9), id = new Int16Array(57600).fill(-1), S = [];
  // la forma final: un boquete roto dentro de (118–206, 56–150)
  const den = (x, y) => { const n = (d_um(x / 7, y / 7 + 60) - 0.5) * 9 + (d_az(x >> 2, y >> 2) - 0.5) * 3.4, w = 44 - Math.max(0, 82 - y) * 0.5 + (y > 126 ? (y - 126) * 0.05 : 0); return Math.abs(x - 162) < w + n && y > 57 + Math.abs(x - 162) * 0.1 + n * 0.5 && y < 150; };
  for (let r = 0; r < 10; r++) { let x = 108 - (r % 2) * 8; for (let k = 0; k < 8; k++) { const w = 13 + d_ri(h(r, k, 671) * 7), a = x, c = x + w - 1, y0 = 141 - r * 9.6, y1 = y0 + 9.6, mx = (a + c) / 2, my = (y0 + y1) / 2, d = Math.hypot((mx - 160) / 48, (my - 98) / 54), th = r === 5 && a < 160 && c >= 160 ? 0.015 : 0.09 + d_lim(d) * 0.72 + h(r, k, 672) * 0.13, n = S.length; let hay = 0; for (let y = d_ri(y0); y < d_ri(y1); y++) for (let X = a; X <= c; X++) { if (X < 100 || X > 224 || y < 48) continue; const i = y * 320 + X; id[i] = n; if (den(X, y)) { ab[i] = Math.min(0.94, th); hay++; } } S.push([a, d_ri(y0), c, d_ri(y1) - 1, hay > 30 ? Math.min(0.94, th) : 9, r * 9 + k]); x += w; } }
  for (let y = 48; y < 150; y++) for (let x = 100; x < 226; x++) { const d = Math.hypot((x - 160) / 52, (y - 98) / 58) + (d_um(x / 6 + 9, y / 6) - 0.5) * 0.3, i = y * 320 + x; let pr = 9; for (const [a, b] of [[0, 0], [7, 0], [-7, 0], [0, 7], [0, -7], [5, 5], [-5, 5], [5, -5], [-5, -5]]) { const j = i + b * 320 + a; if (j >= 0 && j < 57600) pr = Math.min(pr, ab[j] + d_um(x / 4, y / 4) * 0.03); } cal[i] = Math.min(pr < 9 ? pr - 0.02 : 9, d < 0.98 ? 0.03 + d * 0.8 : 9, y > 47 && y < 61 && x > 115 && x < 209 ? 0.6 + Math.abs(x - 162) * 0.004 + d_um(x / 5, y / 5) * 0.1 + (y < 49 || x < 118 || x > 206 ? d_um(x / 3, y / 3) * 0.7 : 0) : 9); if (y < 59) ab[i] = 9; }
  const ang = new Float32Array(57600), dis = new Float32Array(57600); for (let y = 0, i = 0; y < 180; y++) for (let x = 0; x < 320; x++, i++) { ang[i] = Math.atan2(y - D_HC[1], x - D_HC[0]); dis[i] = Math.hypot(x - D_HC[0], (y - D_HC[1]) * 0.94); }
  const orden = S.filter((s) => s[4] < 1).sort((a, b) => a[4] - b[4]), fin = orden.map((s, k) => { const la = h(k, 1, 673) < 0.5 ? -1 : 1, b = 20 + h(k, 2, 673) * 38; return [162 + la * b + (k % 5 === 0 ? -la * 14 : 0), 154 + h(k, 3, 673) * 8 + (b > 50 ? -1 : 0)]; });
  m = { ab, cal, id, S, orden, fin, ang, dis, luz: new Float32Array(57600), abr: 0 }; D_BUF.set('huecoM', m); return m;
}

// d_rayo: cuánta luz sale del hueco en cada dirección (a, el ángulo): haces que se abren y se cierran muy despacio
const d_rayo = (a, t) => { const u = d_um(a * 5.2 + 40, t * 0.16) * 0.55 + d_um(a * 13 + 90, t * 0.24 + 7) * 0.45; return d_lim((u - 0.3) * 2.3); };

const D_RAY = new Float32Array(1024);

// d_hueco: la vista 'hueco' entera: el cuarto del oro por el boquete, las piedras que caen y la luz en la pared, el suelo y el techo
function d_hueco(R, t, o) {
  const u = d_lim(o.abre ?? 0), m = d_huecoM(), S = d_huecoAlb(R), l = d_vela_(t, 6), la = 0.92 + 0.05 * Math.sin(t * 2.1) + 0.03 * Math.sin(t * 6.7), B = R.buf;
  const V_ = d_fijo(R, 'oroH', () => d_tesoro(R, 112, 50, 212, 150, 1)), f = Math.pow(u, 0.8), rad = 5 + f * 44;   // rad: el radio de lo que ya está abierto
  D_TMP.set(S);
  for (let k = 0; k < 1024; k++) D_RAY[k] = d_rayo(-Math.PI + k / 1024 * 6.2832, t);
  // el hueco: el oro del fondo, el canto de las piedras (que se enciende) y la cal rota alrededor
  for (let y = 48; y < 150; y++) for (let x = 100; x < 226; x++) {
    const i = y * 320 + x;
    if (m.ab[i] < u) { const g = 1.09, X = d_ri(D_HC[0] + (x - D_HC[0]) * g), Y = d_ri(D_HC[1] + (y - D_HC[1]) * g), j = Y * 320 + X, g2 = 1.045, j2 = d_ri(D_HC[1] + (y - D_HC[1]) * g2) * 320 + d_ri(D_HC[0] + (x - D_HC[0]) * g2);
      if (Y >= 150 || m.ab[j] >= u || (Y < 48)) { const k = m.id[i]; B[i] = Y >= 150 ? d_tono(D_OROR, 0.7 + (d_az(x, y) - 0.5) * 0.3, x, y) : d_por(d_tono(D_OROR, (m.ab[j2] >= u ? 0.34 : 0.62) + (d_az(x * 2, y * 3 + k) - 0.5) * 0.24, x, y), la); } else B[i] = d_por(V_[i], 1.04 * la, 1.02 * la, la);
      D_TMP[i] = 0; continue; }
    if (m.cal[i] < u) { const n = m.id[i]; let c = D_MEZ[1]; if (n >= 0) { const [a, b, c1, d] = m.S[n], bx = Math.min(x - a, c1 - x), by = Math.min(y - b, d - y), P = h(n, 1, 674) < 0.45 ? D_TEZ : D_PIE; c = bx < 1 || by < 1 ? D_MEZ[1] : d_tono(P, 0.56 + (h(n, 2, 674) - 0.5) * 0.24 + (y - b < 2 || x - a < 2 ? 0.2 : bx < 2 || by < 2 ? -0.24 : 0) + (d_az(x * 3, y * 5) > 0.84 ? -0.24 : 0), x, y); }
      if (y >= 49 && y <= 58 && x >= 118 && x <= 206) c = y === 49 || y === 58 || x === 118 || x === 206 ? d_K : d_tono(D_CED, 0.92 - (y - 50) * 0.05 + (d_um(x / 9, y * 1.3) - 0.5) * 0.5, x, y);   // el dintel, que sigue ahí
      if (m.cal[i - 321] >= u || m.cal[i - 320] >= u) c = D_CALR[0]; D_TMP[i] = c; }
    else if (m.cal[i + 1] < u || m.cal[i + 320] < u || m.cal[i - 1] < u) D_TMP[i] = D_CALR[11];
  }
  // las luces: la de fuera (una lámpara tapada, a la izquierda) y la de oro, en haces por la pared, el techo y el suelo
  const G = m.luz, fz = 0.3 + 0.7 * Math.pow(u, 0.6); for (let i = 0, y = 0; y < 180; y++) for (let x = 0; x < 320; x++, i++) { const d = m.dis[i] - rad * (y > 150 ? 0.7 : 0.9), r = D_RAY[((m.ang[i] + Math.PI) * 162.97) & 1023]; const cerca = Math.exp(-Math.max(0, d) / 16), lejos = Math.exp(-Math.max(0, d) / (y > 150 || y < 26 ? 105 : 78)); let v = cerca * 0.6 + lejos * (0.14 + r * (y > 150 ? 1.05 : y < 26 ? 1.15 : 0.66)); if (y > 150) v += Math.max(0, 1 - Math.abs(x - 161) / (rad + 14 + (y - 150) * 1.1)) * 0.5 * (1 - (y - 150) / 60); G[i] = u > 0.015 ? v * fz * la : 0; }
  const Lf = d_foco('fueraH', 52, 150, 170, 0.9, 1.5), no = 1 - 0.35 * u; d_luz(R, D_TMP, [0.17 * no + 0.02, 0.2 * no, 0.34 * no], [[Lf, [0.6, 0.42, 0.2], l * (1 - 0.55 * u)], [G, [1.02, 0.68, 0.2], 1]], 18);
  // las sombras de quienes miran, largas, en el suelo
  for (const x0 of o.sombras ?? [70, 92, 246]) { if (u < 0.05) break; const c = x0 + 7, dx = (c - 161) / 60, dy = 1; for (let k = 0; k < 24; k++) { const y = 159 + k, w = 5 + k * 0.28, cx = c + dx * k * 1.7; for (let i = -Math.ceil(w); i <= w; i++) { const X = d_ri(cx + i); if (y < 180 && 1 - Math.abs(i) / (w + 1) > z_bay(X, y) * 0.5) R.pset(X, y, z_mez(R.pget(X, y), hex('#1c1018'), 0.62 * Math.min(1, u * 2))); } } }
  // las piedras que caen, y las que ya están en el suelo
  for (let k = 0; k < m.orden.length; k++) { const [a, b, c, d, th, q] = m.orden[k]; if (u <= th) continue; const p = d_tr(u, th, th + 0.075), [fx, fy] = m.fin[k], w = c - a + 1, al = d - b + 1, s = 1 + d_sua(p) * 0.12, x = lerp(a, fx - w / 2, d_sua(p)), y = lerp(b, fy - al + 1, p * p), W = d_ri(w * 0.72 * s), H = d_ri(al * 0.8 * s), X0 = d_ri(x), Y0 = d_ri(y) + al - H; if (p >= 1) for (let i = -2; i < W + 3; i++) for (let j = 0; j < 3; j++) { const X = d_ri(X0 + i + (fx - 161) * 0.04 * j), Y = fy + j; if (0.8 - j * 0.22 > z_bay(X, Y)) R.pset(X, d_ri(Y), z_mez(R.pget(X, d_ri(Y)), hex('#1c0e10'), 0.6)); }
    R.rect(X0 - 1, Y0 - 1, X0 + W, Y0 + H, d_K); const ld = X0 + W / 2 > 161 ? 0 : 1; d_piedra((i, j, co) => { const fi = j === Y0 || (ld ? i === X0 + W - 1 : i === X0); R.pset(i, j, fi && d_um(i / 3 + k, j / 3) > 0.3 ? z_mez(C.oroS, C.oroL, d_um(i / 4, j / 3 + k)) : d_por(co, 0.62 + 0.36 * f, 0.5 + 0.2 * f, 0.44)); }, X0, Y0, X0 + W - 1, Y0 + H - 1, q + 90); }
  if (u > 0.02) { const den = (x, y) => m.ab[y * 320 + x] < u && D_TMP[y * 320 + x] === 0; d_brillos(R, t, [D_HC[0] - rad, D_HC[1] - rad, D_HC[0] + rad, Math.min(149, D_HC[1] + rad)], d_ri(8 + 26 * u), den); }
  d_lampara(R, 52 + 8, 168, t);
  return { suelo: 160, libre: [44, 278], hueco: [118, 56, 206, 150], centro: D_HC, radio: rad, primera: [160, 98], pico: [88, 103] };
}

// delante: quienes miran se vuelven siluetas con el filo de oro (o.silueta 0–1); los haces, por delante de todo; los cascotes de primer término y el polvo
function d_huecoD(R, t, o) {
  const u = d_lim(o.abre ?? 0), m = d_huecoM(), si = d_lim(o.silueta ?? 1), f = Math.pow(u, 0.8), rad = 5 + f * 44, B = R.buf, k = d_sua(d_tr(u, 0.02, 0.4)) * si, l = d_vela_(t, 6), foto = D_FOTO, quien = m.quien ?? (m.quien = new Uint8Array(57600)); quien.fill(0);
  // el cuerpo, a oscuras; el filo del lado del hueco, encendido
  { const C0 = B.slice(), li = d_libra(o); for (let i = 320; i < 57280; i++) { if (C0[i] === foto[i]) continue; quien[i] = 1; if (D_FUEGO.has(C0[i])) continue; const x = i % 320, y = (i / 320) | 0; if (li(x, y)) continue; const ha = x < 161 ? 1 : -1, fi = C0[i + ha] === foto[i + ha] ? 1 : C0[i + 2 * ha] === foto[i + 2 * ha] ? 0.45 : C0[i - 320] === foto[i - 320] && Math.abs(x - 161) < 130 ? 0.6 : 0, lu = Math.max(0, 1 - Math.hypot(x - 60, y - 160) / 150) * l, a = d_por(C0[i], 0.44 + lu * 0.5, 0.42 + lu * 0.34, 0.54 + lu * 0.1), s = d_suma(d_por(C0[i], 0.13, 0.09, 0.13), hex('#1a0e14'), 0.55); let c = z_mez(a, s, k); if (fi) c = z_mez(c, fi === 1 ? C.oroL : C.oro, fi * 0.85 * Math.max(k, u > 0.02 ? 0.25 : 0)); B[i] = c; } }
  // los haces en el aire
  if (u > 0.015) { const K = hex('#ffcf6a'); for (let i = 0, y = 0; y < 180; y++) for (let x = 0; x < 320; x++, i++) { const d = m.dis[i] - rad * 0.55; if (d < 0 || d > 190) continue; const r = D_RAY[((m.ang[i] + Math.PI) * 162.97) & 1023], v = Math.floor(r * r * Math.exp(-d / 85) * d_lim(d / 14) * 6 * (0.35 + 0.65 * u) + D_TRAMA[i]) / 6; if (v > 0) B[i] = z_mez(B[i], K, v * (quien[i] ? 0.08 : 0.3)); } }
  // los cascotes de primer término
  { const cas = (k2, lu) => d_fijo(R, k2, () => { for (const [x, y, w, a, q] of [[-2, 163, 22, 11, 105], [299, 162, 24, 12, 106], [-8, 184, 36, 16, 101], [285, 184, 38, 17, 103], [30, 185, 22, 9, 102], [262, 185, 22, 9, 104]]) d_sillar(R, x, y, w, a, q, (c, ar, X, Y) => (!lu ? d_por(c, 0.3, 0.27, 0.36) : ar ? z_mez(d_por(c, 1.3, 0.95, 0.4), C.oroL, 0.2 + 0.5 * d_um(X / 4, Y / 2)) : d_por(c, 0.62, 0.42, 0.36))); }), A = cas('huecoD0', 0), L = cas('huecoD1', 1), q = d_lim(0.12 + f * 0.75) * (u > 0.01 ? 1 : 0); for (let i = 0; i < 57600; i++) if (A[i]) B[i] = z_mez(A[i], L[i], q); }
  // el polvo: nubes bajas que ruedan delante del hueco y motas de oro
  if (u > 0) { for (let q = 0; q < 16; q++) { const c = d_mod(t * (0.07 + h(q, 1, 676) * 0.05) + h(q, 2, 676), 1), cx = 161 + (h(q, 3, 676) - 0.5) * 150 * (0.4 + c), cy = 158 - c * 20 + h(q, 4, 676) * 8, r = 7 + c * 15, a = Math.sin(c * Math.PI) * 0.42 * d_lim(u * 3); for (let j = -d_ri(r * 0.5); j <= r * 0.5; j++) for (let i = -d_ri(r); i <= r; i++) { const d = Math.hypot(i / r, j / (r * 0.5)); if (d >= 1) continue; const X = d_ri(cx + i), Y = d_ri(cy + j); const v = Math.floor((1 - d) * a * 9 + z_bay(X, Y)) / 9; if (v > 0) R.pset(X, Y, z_mez(R.pget(X, Y), j < 0 ? hex('#ffdc90') : hex('#c89050'), v * 0.62)); } } d_motas(R, t, [20, 20, 304, 176], d_ri(20 + 60 * f), C.oroL, { vy: -3, vx: 3, f: 0.95, gordas: true }); }
}

// lo que se apoya en el suelo y se puede rodear, por encuadre y cámara: [x0, y0, x1, y1, nombre] (y1, la fila donde pisa)
const g_BASES = {
  'salon general': [[285, 70, 303, 130, 'el pie del penacho'], [31, 135, 59, 147, 'el galgo blanco'], [6, 143, 32, 150, 'el galgo canela']],
  'salon cerca': [],
  'taller general': [[218, 98, 285, 134, 'el horno'], [18, 139, 45, 172, 'el yunque y su tajo'], [51, 155, 71, 173, 'el cubo'], [262, 155, 281, 165, 'el gato'], [292, 153, 317, 175, 'el cesto de carbón']],
  'vacio general': [[206, 118, 272, 139, 'la tela caída'], [283, 46, 305, 140, 'la escalera'], [81, 134, 89, 150, 'el farol']],
  'barco general': [],
  'abordaje general': [[51, 0, 78, 152, 'el palo mayor'], [274, 126, 294, 152, 'el barril pequeño'], [293, 127, 317, 158, 'el barril grande']],
  'noche general': [],
  'manana general': [[3, 122, 49, 157, 'el banco de las ollas'], [113, 149, 128, 163, 'el cubo de cal'], [300, 122, 306, 163, 'el poste']],
};

const G_NADA = 0x01020304, G_K = hex('#1c1422');   // el hueco de una capa transparente y el contorno

const g_r = (...c) => c.map((x) => hex(x));   // una rampa, de la sombra a la luz

const g_lim = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);

const g_suave = (u) => { u = g_lim(u); return u * u * (3 - 2 * u); };

// g_ruido: ruido suave de valores (0–1)
function g_ruido(x, y, k = 0) { const a = Math.floor(x), b = Math.floor(y), u = x - a, v = y - b, p = u * u * (3 - 2 * u), q = v * v * (3 - 2 * v), i = h(a, b, k), j = h(a + 1, b, k), l = h(a, b + 1, k), m = h(a + 1, b + 1, k); return (i + (j - i) * p) * (1 - q) + (l + (m - l) * p) * q; }

// g_tono: el color v (0 … n-1) de la rampa P, tramado
const g_tono = (P, v, x, y, d = 0.7) => P[g_lim(Math.floor(v + 0.5 + (z_bay(x, y) - 0.5) * d), 0, P.length - 1)];

// g_capa: lo fijo se pinta una vez y se guarda; vacia: la capa nace transparente (G_NADA)
const G_CAPAS = new Map();

function g_capa(R, id, pinta, vacia = false) { let b = G_CAPAS.get(id); if (!b) { b = R.nuevo(); b.fill(vacia ? G_NADA : G_K); const prev = R.usar(b); pinta(b); R.usar(prev); G_CAPAS.set(id, b); } return b; }

// g_pega: copia una capa transparente encima
function g_pega(R, S) { const B = R.buf; for (let i = 0; i < 57600; i++) if (S[i] !== G_NADA) B[i] = S[i]; }

// g_tinta: mezcla c en (x, y) con la fuerza f (0–1), con trama
const g_tinta = (R, x, y, c, f) => { if (f > 0.02 && x >= 0 && x < 320 && y >= 0 && y < 180) R.pset(x, y, z_mez(R.pget(x, y), c, g_lim(f + (z_bay(x, y) - 0.5) * 0.08))); };

// g_brillo: una luz redonda que se suma alrededor de (cx, cy)
function g_brillo(R, cx, cy, rx, ry, c, f, pot = 1.4) { for (let y = Math.max(0, Math.floor(cy - ry)); y <= Math.min(179, cy + ry); y++) for (let x = Math.max(0, Math.floor(cx - rx)); x <= Math.min(319, cx + rx); x++) { const d = Math.hypot((x - cx) / rx, (y - cy) / ry); if (d < 1) g_tinta(R, x, y, c, f * (1 - d) ** pot); } }

// g_recuerda / g_alumbra: el decorado guarda cómo quedó; después de los actores, lo que ha cambiado (los actores) recibe la luz de (cx, cy), sin tocar el fondo
let g_antes = null;

const g_recuerda = (R) => { g_antes ??= new Uint32Array(57600); g_antes.set(R.buf); };

function g_alumbra(R, cx, cy, r, c, f, x0 = 0, y0 = 0, x1 = 319, y1 = 179) {
  if (!g_antes) return; const B = R.buf;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const i = y * 320 + x; if (B[i] === g_antes[i]) continue; const d = Math.hypot(x - cx, y - cy) / r; if (d >= 1) continue;
    const lado = Math.sign(cx - x), borde = B[i + lado] === g_antes[i + lado] || B[i + 2 * lado] === g_antes[i + 2 * lado]; B[i] = z_mez(B[i], c, g_lim((1 - d) * f * (borde ? 1.5 : 0.75) + (z_bay(x, y) - 0.5) * 0.1, 0, 0.7)); }
}

// g_nube: una nube de bolas con su luz arriba a la izquierda y la panza plana; w, el ancho; P, cuatro tonos de la sombra a la luz
function g_nube(R, x, y, w, k, P, y1 = 180) {
  const n = 7 + (k % 3), L = []; for (let i = 0; i < n; i++) { const u = (i + 0.5) / n * 2 - 1, r = w * (0.1 + 0.11 * (1 - u * u) + h(i, k, 701) * 0.05); L.push([u * w * 0.42, -r * 0.55 - (1 - u * u) * w * (0.03 + h(i, k, 702) * 0.1), r]); }
  const b = Math.round(y + 1);
  for (let j = Math.floor(y - w * 0.42); j <= b; j++) for (let i = Math.floor(x - w * 0.62); i <= x + w * 0.62; i++) {
    if (i < 0 || i > 319 || j < 0 || j >= y1) continue; let m = -1, l = 0;
    for (const [a, c, r] of L) { const p = (i - x - a) / r, q = (j - y - c) / (r * 0.92), d = 1 - p * p - q * q; if (d > 0) { const s = -p * 0.5 - q * 0.8 + d * 0.3; if (d > m) { m = d; l = Math.max(l * 0.6, s); } else l = Math.max(l, s * 0.9); } }
    if (m < 0) continue; const v = 1.15 + l * 1.7 - g_lim((j - y + w * 0.07) / (w * 0.07)) * 1.1 + (g_ruido(i / 5, j / 3, k + 703) - 0.5) * 0.5; if (m < 0.1 && z_bay(i, j) > 0.55) continue; R.pset(i, j, g_tono(P, v, i, j, 0.6));
  }
}

// g_desenfoca: borra un búfer (n pasadas de caja de radio r) y lo vuelve a tramar en escalones, para lo que queda fuera de foco
function g_desenfoca(b, r, n = 2, pasos = 22) {
  const C3 = [0, 8, 16].map((s) => Float32Array.from(b, (c) => (c >>> s) & 255)), T = new Float32Array(57600), q = 2 * r + 1;
  for (const A of C3) for (let p = 0; p < n; p++) {
    for (let y = 0; y < 180; y++) { let s = 0; for (let i = -r; i <= r; i++) s += A[y * 320 + g_lim(i, 0, 319)]; for (let x = 0; x < 320; x++) { T[y * 320 + x] = s / q; s += A[y * 320 + g_lim(x + r + 1, 0, 319)] - A[y * 320 + g_lim(x - r, 0, 319)]; } }
    for (let x = 0; x < 320; x++) { let s = 0; for (let i = -r; i <= r; i++) s += T[g_lim(i, 0, 179) * 320 + x]; for (let y = 0; y < 180; y++) { A[y * 320 + x] = s / q; s += T[g_lim(y + r + 1, 0, 179) * 320 + x] - T[g_lim(y - r, 0, 179) * 320 + x]; } }
  }
  for (let i = 0; i < 57600; i++) { const d = z_bay(i % 320, (i / 320) | 0) - 0.5; let c = 0xff000000; for (let k = 0; k < 3; k++) c |= g_lim(Math.round(Math.round(C3[k][i] / 255 * pasos + d * 0.9) / pasos * 255), 0, 255) << (k * 8); b[i] = c >>> 0; }
}

// g_apunta: las bases de la vista, para el aviso PIES
const g_apunta = (R, v) => { for (const b of g_BASES[v] ?? []) R.base(...b); };

// — bruselas: el salón —
const G_PIE = g_r('#2e2a34', '#403c46', '#565258', '#6e6a68', '#88847a', '#a29e8e', '#beb8a4', '#d8d2bc'), G_PIEI = g_r('#161a2c', '#20263a', '#2c344a', '#3a4458', '#4c5668', '#626c7a', '#7c8690', '#9aa2a6');   // la piedra, en agosto y en invierno

const G_TELA = g_r('#2a0a18', '#480f20', '#6c162a', '#902134', '#b0333e', '#cc5650'), G_MAD = g_r('#1e120e', '#2e1c14', '#442a1a', '#603e26', '#825a36', '#a67c4c', '#c8a068');

const G_VID = g_r('#4a7a98', '#6a9cb8', '#8cbcd2', '#aed6e2', '#d0ecee', '#f2fbf2'), G_VIDI = g_r('#141c3a', '#1c2850', '#283868', '#384c80', '#526698', '#7488b4');

const G_SOLB = [196, 74, 34];   // el sol del salón: x, y, r; la marca del vacío es la misma

const G_VENT = [[14, 45, 60, 104], [83, 114, 60, 104]];   // los ventanales: x0, x1, el arranque del arco y el alféizar

const G_VIDRIOS = { v: [], i: [] };   // los píxeles de vidrio de cada estación, con su tono, para que la luz de fuera cambie

// g_ventanal: ventana gótica de piedra con dos luces y un óculo, vidrio emplomado en rombos, cenefa de color y un medallón en cada luz
function g_ventanal(R, x0, x1, ys, yb, P, V, inv) {
  const w = x1 - x0 + 1, cx = (x0 + x1) / 2, arco = (x, y, a, b, s) => { const m = (a + b) / 2, W = b - a + 1; return y >= s ? Math.abs(x - m) <= W / 2 : W * W - (s - y) ** 2 > 0 && Math.abs(x - m) <= Math.sqrt(W * W - (s - y) ** 2) - W / 2; };
  for (let y = ys - 34; y <= yb + 7; y++) for (let x = x0 - 6; x <= x1 + 6; x++) {
    if (y > yb) { if (y <= yb + 5) R.pset(x, y, g_tono(P, (y === yb + 1 ? 7 : y < yb + 4 ? 5.4 : 2.6) + (h(x >> 3, y, 711) - 0.5) * 0.7, x, y)); else R.pset(x, y, P[1]); continue; }   // el alféizar
    if (!arco(x, y, x0 - 5, x1 + 5, ys)) continue;
    if (!arco(x, y, x0, x1, ys)) { const d = arco(x, y, x0 - 2, x1 + 2, ys) ? 2 : arco(x, y, x0 - 4, x1 + 4, ys) ? 1 : 0, iz = x < cx; R.pset(x, y, g_tono(P, [1.4, iz ? 3.2 : 5, iz ? 1.6 : 3.4][d] + (h(x, y >> 2, 712) - 0.5) * 0.5, x, y)); continue; }   // el derrame moldurado
    const m = Math.floor(cx), en = (a, b) => arco(x, y, a, b, ys + 3), izq = en(x0, m - 1), der = en(m + 2, x1), oc = Math.hypot(x - cx, y - ys + 13) < 4.9;
    if (!(izq || der || oc) || (y - ys) % 15 === 14) { const f = (y - ys) % 15 === 14 && (izq || der); R.pset(x, y, f ? C.plomo : g_tono(P, (x === m ? 5.6 : 3.6) + (y < ys ? 0.4 : 0), x, y)); continue; }   // el mainel, la tracería y las barras de hierro
    const a = izq ? x0 : m + 2, b = izq ? m - 1 : x1, my = ys + 21, mx = (a + b) / 2, q = Math.hypot(x - mx, y - my);
    if (oc) { const d = Math.hypot(x - cx, y - ys + 13); R.pset(x, y, d < 1.6 ? hex(inv ? '#6a5a50' : '#f0c850') : d > 4 ? C.plomo : hex(inv ? (Math.floor(Math.atan2(y - ys + 13, x - cx) * 1.6 + 9) % 2 ? '#3a2440' : '#243460') : (Math.floor(Math.atan2(y - ys + 13, x - cx) * 1.6 + 9) % 2 ? '#c04040' : '#3a6ab0'))); continue; }
    if (q < 5.6) { const c = q > 4.7 ? '#3a3a44' : q > 3.2 ? (inv ? '#5a4a40' : '#e8b840') : (Math.abs(x - mx) < 0.8 || Math.abs(y - my) < 0.8) ? (inv ? '#6a6a78' : '#f6ecd0') : izq ? (inv ? '#3a2440' : '#b83440') : (inv ? '#1e3458' : '#2f62a8'); R.pset(x, y, hex(c)); continue; }   // el medallón (cuatro cuarteles de color, sin escudo de nadie)
    if (x === a || x === b) { R.pset(x, y, hex(inv ? ['#32243e', '#24305a', '#4a4238'][(y >> 2) % 3] : ['#b04048', '#3f6cae', '#e0b850'][(y >> 2) % 3])); continue; }
    if ((x + y) % 7 === 0 || ((x - y) % 7 + 7) % 7 === 0) { R.pset(x, y, inv ? hex('#1c2034') : hex('#5c6a78')); continue; }
    // lo de fuera, borroso: el cielo, y abajo los tejados de la ciudad
    const u = (y - ys) / (yb - ys), tej = yb - 12 - Math.abs(((x + 200) * 1.0) % 11 - 5) * 1.3 - (((x / 11) | 0) % 3) * 4; let v = 4.4 - u * 1.4 + (h(Math.floor((x + y) / 7), Math.floor((x - y) / 7), 713) - 0.5) * 1.1; if (y > tej) v = 1.1 + (y - tej) * 0.06 + (h(x >> 1, y >> 1, 714) - 0.5) * 0.7;
    V.push([y * 320 + x, v, y > tej ? 1 : 0]);
  }
}

// g_vidrioVivo: la luz de fuera: pasan nubes por el vidrio (y, en invierno, cae la nieve)
function g_vidrioVivo(R, t, inv) {
  const B = R.buf, P = inv ? G_VIDI : G_VID, Q = inv ? g_VI_TEJ : g_V_TEJ;
  for (const [i, v, tj] of G_VIDRIOS[inv ? 'i' : 'v']) { const x = i % 320, y = (i / 320) | 0, n = (g_ruido(x / 26 - t * 0.28, y / 20, 715) - 0.5) * (tj ? 0.8 : 2.6); B[i] = g_tono(tj ? Q : P, v + n, x, y, 0.6); }
  if (inv) for (let k = 0; k < 60; k++) { const [x0, x1, ys, yb] = G_VENT[k & 1], y = Math.floor(ys - 14 + (h(k, 1, 716) * 80 + t * (7 + h(k, 2, 716) * 6)) % (yb - ys + 14)), x = Math.floor(x0 + 1 + (h(k, 3, 716) * 30 + Math.sin(t * 0.9 + k) * 2 + t * 1.2) % (x1 - x0 - 1)), i = y * 320 + x; if (B[i] !== C.plomo && g_ESVIDRIO.i[i]) B[i] = k % 3 ? hex('#a8b8d8') : hex('#e8f0fa'); }
}

const g_V_TEJ = g_r('#5a5a78', '#7a6a7c', '#a07a78', '#c09a8c'), g_VI_TEJ = g_r('#101830', '#1c2744', '#34436a', '#7e8eb0'), g_ESVIDRIO = {};

// g_tapizB: un tapiz de bosque (verdura): la orla de flores, los troncos, el follaje a manojos, un lebrel y una corza, y el prado florido
function g_tapizB(R, x0, y0, x1, y1, k, inv) {
  const F = inv ? g_r('#0e1a22', '#14262c', '#1c3436', '#28443e', '#385648') : g_r('#132a26', '#1e4032', '#2e5a3c', '#4a7a48', '#7a9a56'), O = inv ? g_r('#1a1424', '#2a1c30', '#3c2a3a') : g_r('#38162a', '#5a2234', '#7e3440');
  R.rect(x0 - 3, y0 - 4, x1 + 3, y0 - 3, G_MAD[inv ? 2 : 4]); R.rect(x0 - 3, y0 - 2, x1 + 3, y0 - 2, G_MAD[1]); for (const x of [x0 - 4, x1 + 4]) R.disco(x + 0.5, y0 - 2.5, 1.8, inv ? G_MAD[3] : hex('#c89a40'));
  for (let x = x0 + 2; x < x1; x += 6) { R.pset(x, y0 - 1, hex('#c0a868')); R.pset(x, y0 - 2, hex('#e0c888')); }
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const b = Math.min(x - x0, x1 - x, y - y0, y1 - y); let c;
    if (b === 0) c = O[0]; else if (b < 5) { const q = (x + y * 2 + k) % 8, r = b === 1 || b === 4; c = r ? hex(inv ? '#5a4c40' : '#b08a3c') : q < 2 ? hex(inv ? '#5a3a48' : '#d8685c') : q === 4 ? hex(inv ? '#3a5048' : '#6a9a58') : q === 5 && b === 2 ? hex(inv ? '#6a6458' : '#ecd890') : O[1 + ((x + y) & 1)]; }
    else {
      const u = (y - y0) / (y1 - y0), n = g_ruido(x / 4.5, y / 3.6, k + 721), m = g_ruido(x / 9, y / 8, k + 722); let v = 0.7 + n * 2.9 + m * 1.7 - u * 0.7; c = g_tono(F, v, x, y, 0.5);
      if (u > 0.3 && u < 0.8) { const q = ((x - x0 + 2) % 9) - 4 + Math.round(Math.sin(y * 0.13 + ((x - x0 + 2) / 9 | 0) * 2)); if (g_ruido(x / 3, y / 5, k + 724) > 0.44) c = inv ? hex('#24344a') : hex(u < 0.55 ? '#a8c090' : '#c8c890'); if (Math.abs(q) < 1.2) c = q < 0 ? hex(inv ? '#4a4038' : '#b08a54') : G_MAD[inv ? 1 : 2]; }   // los claros y los troncos
      if (u > 0.76) { c = F[1 + ((n * 3) | 0)]; if (h(x, y, k + 723) > 0.9) c = hex(inv ? '#6a6a80' : ['#f0d060', '#e87868', '#f4f0e0', '#88a8d8'][(x + y * 3) & 3]); }
    }
    R.pset(x, y, ((y & 1) && b > 0) ? z_mez(c, G_K, 0.16) : c);   // la trama del tejido
  }
  const cx = Math.round((x0 + x1) / 2), yy = Math.round(y0 + (y1 - y0) * 0.78), S = inv ? { a: hex('#5a5a6a'), k: hex('#141a28') } : { a: hex(k % 2 ? '#e8dcc0' : '#c88a4a'), k: hex('#1a2a22') };
  R.sprite(k % 2 ? ['.........kk..', '........kaak.', '.......kaaaak', '.kkkkkkaakkk.', 'kaaaaaaaak...', '.kaaaaaaak...', '.kak.kakak...', '.kk..kk.kk...'] : ['........k.k.', '........kkk.', '........kaak', '.......kaakk', '.kkkkkkaak..', 'kaaaaaaaak..', '.kaaaaaaak..', '.kakkkkkak..', '.kak...kak..', '.kk....kk...'], cx - 6, yy - 9, S);
  for (let x = x0; x <= x1; x += 2) { R.pset(x, y1 + 1, hex(inv ? '#4a4454' : '#c8a458')); if (x % 4 === 0) R.pset(x, y1 + 2, hex(inv ? '#3a3444' : '#a07c3a')); }
}

// g_chimalli: un escudo de plumas mexica, redondo, con cuatro dibujos (greca de escalones, lunas de oro, bandas, piel de jaguar) y su canto; el fleco lo pinta g_fleco
function g_chimalli(R, cx, cy, r, k) {
  const D = [['#2f7ab0', '#e8c048', '#b8342e'], ['#a83034', '#f0c850', '#2a6a9a'], ['#3a9a6a', '#f0e6c0', '#c84838'], ['#d8a040', '#5a3420', '#2f86b8']][k % 4].map((c) => hex(c));
  for (let j = -r - 1; j <= r + 1; j++) for (let i = -r - 1; i <= r + 1; i++) { const d = Math.hypot(i, j); if (d > r + 0.6) continue; let c; const u = i / r, v = j / r;
    if (d > r - 0.4) c = G_K; else if (d > r - 1.6) c = D[2]; else if (d > r - 2.6) c = hex('#f4e8c4');
    else if (k % 4 === 0) { const e = Math.abs(u) < 0.62 && Math.abs(v) < 0.62 && (Math.floor((u + 1) * 4) + Math.floor((v + 1) * 4)) % 4 < 2; c = e ? D[1] : D[0]; }
    else if (k % 4 === 1) { const p = [[-0.38, -0.36], [0.38, -0.36], [-0.38, 0.34], [0.38, 0.34]].some(([a, b]) => { const q = Math.hypot(u - a, v - b); return q < 0.3 && Math.hypot(u - a, v - b + 0.16) > 0.22; }); c = p ? D[1] : D[0]; }
    else if (k % 4 === 2) c = Math.abs(v) < 0.16 ? D[2] : Math.abs(v) < 0.3 ? D[1] : (Math.floor((u + 2) * 5) & 1) && v < 0 ? D[1] : D[0];
    else c = h(Math.floor((i + 20) / 3), Math.floor((j + 20) / 3), 725) > 0.55 && ((i + 20) % 3 || (j + 20) % 3) ? D[1] : D[0];
    if (d < r - 2.6) { if (i + j < -r * 0.7) c = z_mez(c, C.oroLL, 0.22); if (i + j > r * 0.8) c = z_mez(c, G_K, 0.26); if ((i * 3 + j) % 5 === 0) c = z_mez(c, G_K, 0.12); }
    R.pset(cx + i, cy + j, c); }
}

function g_fleco(R, cx, cy, r, k, t) { const c = [['#3a9a6a', '#7ad09a'], ['#2f86b8', '#8ac8e8'], ['#c84838', '#f0a080'], ['#e0b040', '#f8e090']][k % 4].map((q) => hex(q)); for (let i = -r + 2; i <= r - 2; i++) { const y0 = cy + Math.round(Math.sqrt(r * r - i * i)), L = 6 + ((i + 20) % 3), d = Math.sin(t * 1.3 + i * 0.25 + k) * 1.1; for (let j = 1; j <= L; j++) R.pset(Math.round(cx + i + d * (j / L) ** 2), y0 + j, j === L ? G_K : i % 3 === 0 ? c[1] : j < 3 ? c[0] : z_mez(c[0], G_K, 0.18)); } }

// g_penacho: EL PENACHO de plumas de quetzal en su pie: el abanico verde, la banda azul con discos de oro, la roja y la de cuentas
function g_penacho(R, cx, yb, r, t) {
  const V = g_r('#0a3a30', '#12594a', '#1c8064', '#34ac7c', '#7ce0a4'), O = [C.oroS, C.oro, C.oroL];
  R.rect(cx - 1, yb, cx + 1, yb + 30, G_MAD[4]); R.rect(cx + 1, yb, cx + 1, yb + 30, G_MAD[2]); R.rect(cx - 7, yb + 29, cx + 7, yb + 31, G_MAD[3]); R.rect(cx - 7, yb + 29, cx + 7, yb + 29, G_MAD[5]); R.rect(cx - 8, yb + 32, cx + 8, yb + 32, G_K);
  for (let j = -r - 4; j <= 2; j++) for (let i = -r - 2; i <= r + 2; i++) { const d = Math.hypot(i, j * 0.94), a = Math.atan2(-j, i), n = Math.floor(a * 13.4), lim = r * (0.86 + 0.14 * Math.sin(Math.max(0, a)) + ((n * 7) % 3) * 0.022) + Math.sin(t * 1.1 + a * 5) * 0.5; if (d > lim || j > 1) continue;
    let c; if (d > lim - 1) c = V[0]; else if (d > r * 0.5) { const f = (a * 13.4) % 1; c = g_tono(V, 1.5 + (f > 0.35 && f < 0.75 ? 1.1 : f < 0.2 ? -1.1 : 0) + Math.sin(a * 6 - t * 1.4) * 0.8 + (d / r - 0.7), cx + i, yb + j, 0.5); }
    else if (d > r * 0.42) c = (Math.floor(a * 9) & 1) ? O[2] : O[1]; else if (d > r * 0.3) c = Math.floor(a * 7) % 2 ? hex('#2a78b8') : hex('#58a8dc'); else if (d > r * 0.24) c = O[Math.floor(a * 8) % 3]; else if (d > r * 0.12) c = hex('#b83238'); else c = hex('#6a1a28');
    R.pset(cx + i, yb + j, c); }
  R.rect(cx - 5, yb + 1, cx + 5, yb + 2, C.oroS); R.rect(cx - 5, yb + 1, cx + 5, yb + 1, C.oroL);
}

// g_manta: una manta de algodón colgada, con su cenefa de grecas de escalones, rombos y fleco de plumitas
function g_manta(R, x0, y0, x1, y1, c1, c2) {
  R.rect(x0 - 2, y0 - 2, x1 + 2, y0 - 1, G_MAD[4]); R.rect(x0 - 2, y0, x1 + 2, y0, G_MAD[1]); const m = Math.round((x0 + x1) / 2), A = hex(c1), Z = hex(c2);
  for (let y = y0 + 1; y <= y1; y++) for (let x = x0; x <= x1; x++) { const b = Math.min(x - x0, x1 - x, y1 - y), pl = Math.sin(x * 0.7 + y * 0.03) * 0.5; let c = g_tono([C.calSS, C.algodonS, C.algodon, C.calL], 1.9 + pl - (y - y0) / (y1 - y0) * 0.5, x, y);
    if (b === 0) c = G_K; else if (b < 5) c = b === 1 || b === 4 ? A : ((x + y) >> 1) % 3 ? Z : C.algodon; else { const u = ((Math.abs(x - m) + 7) % 14) - 7, v = (y - y0 - 5) % 14 - 7, e = Math.abs(u) + Math.abs(v); if (e === 5 || e === 6) c = A; else if (e < 2) c = Z; else if (e === 3) c = C.oroS; }
    if (c !== G_K && pl < -0.35) c = z_mez(c, G_K, 0.2); R.pset(x, y, c); }
  for (let x = x0; x <= x1; x++) for (let j = 1; j < 4 + (x % 3); j++) R.pset(x, y1 + j, x % 3 === 0 ? A : x % 3 === 1 ? C.jade : Z);
}

// g_curioso: un visitante pequeño del fondo (17 px), de espaldas o de lado, con ropa de 1520; k elige quién; señala de vez en cuando
const G_SENOR = ['...kkkkk..', '..kJJJJJk.', '.kJJJJJJJk', '..kHHSSk..', '..kHSSSk..', '..kHHSk...', '.kkRRRkk..', 'kRRRRRRRk.', 'kRrRPRrRk.', 'kRrRPRrRk.', 'kRrRPRrRk.', 'kSkRPRkSk.', '.kRRPRRk..', '.kRrPRrk..', '.kRrPRrk..', '.kkLkLkk..', '..kk.kk...'];

const G_DAMA = ['...kkkkk..', '..kWWWWWk.', '.kWWwSSSk.', '.kWWwSSSk.', '.kWWwkSk..', '.kkRRRk...', '.kRRRRRk..', '.kRrRRrk..', '.kSkRkSk..', '..kPPPk...', '.kRRrRRk..', '.kRrRRrk..', 'kRRrRRrRk.', 'kRrRRRrRk.', 'kRrRRrRRk.', 'kRrRRrRRk.', 'kkkkkkkkk.'];

function g_curioso(R, x, y, t, k, dir = 1) {
  const c = [['#7a2a3a', '#541c2a', '#2a2430', '#6a3e20'], ['#2c5a6a', '#1c3e4c', '#6a2434', '#a8702e'], ['#6a5a2a', '#4a3e1c', '#283858', '#3a2418'], ['#4a3a6a', '#33284c', '#2a2430', '#8a8490'], ['#3a5a3a', '#284028', '#5a3420', '#c08a40']][k % 5].map((q) => hex(q)), b = Math.sin(t * 1.2 + k * 2.1) > 0.7 ? 1 : 0;
  R.rect(x - 1, y + 1, x + 9, y + 1, z_mez(R.pget(x + 4, y + 1), G_K, 0.45)); const G = k % 5 === 1 || k % 5 === 4 ? G_DAMA : G_SENOR, D = { k: G_K, J: c[2], H: c[3], S: hex('#f0c098'), R: c[0], r: c[1], P: hex('#c8a060'), W: hex('#f0e8d8'), w: hex('#c0b4a4'), L: hex('#2a2028') };
  R.sprite(b ? [G[0], ...G.slice(0, 5), ...G.slice(6)] : G, x, y - 16, D, dir < 0); if ((t * 0.23 + k * 0.37) % 1 < 0.35) { const X = dir > 0 ? x + 8 : x + 1; for (let i = 0; i < 5; i++) { R.pset(X + dir * i, y - 10 - i + 1, G_K); R.pset(X + dir * i, y - 10 - i, i > 2 ? D.S : c[0]); } }
}

// g_galgo: un galgo echado con la cabeza en alto (o dormido), que mueve la oreja, la cola y respira; x, el lomo; y, donde apoya
const G_GALGO = ['...................kk....', '..................kGGkk..', '.................kgGGkGk.', '.................kGGGGGGk', '................kGGGkkkk.', '....kkkkkkkk...krrrk.....', '..kkGGGGGGGGkkkGGgk......', '.kGGGGGGGGGGGGGGGgk......', '.kGgGGGGGgGGGGGGgk.......', 'kGGgkGGGGgkkGGGgkkkkk....', 'kGGGkkkkkkkkkGGGGGGGGk...', '.kkkk.......kkkkkkkkk....'];

function g_galgo(R, x, y, t, k, dir = 1, dormido = false) {
  const D = { k: G_K, G: hex(k ? '#c8a47a' : '#c4c0c4'), g: hex(k ? '#94704a' : '#8a8694'), r: hex('#b83a3a') }, res = Math.sin(t * 1.7 + k) > 0.3; R.rect(x + 1, y + 1, x + 22, y + 1, z_mez(R.pget(x + 10, y + 1), G_K, 0.45));
  let G = G_GALGO; if (dormido) G = ['.'.repeat(25), '.'.repeat(25), '.'.repeat(25), '.'.repeat(25), '.'.repeat(25), '....kkkkkkkk.............', '..kkGGGGGGGGkkk..........', '.kGGGGGGGGGGGGGkkk.......', '.kGgGGGGGgGGGGrGGkkk.....', 'kGGgkGGGGgkkGrGGgGGGkkk..', 'kGGGkkkkkkkkkGGGkkGGGGGk.', '.kkkk.......kkkkkkkkkkk..'];
  if (res) G = G.map((f, j) => (j === 4 && !dormido) ? f.slice(0, 4) + 'kkkkkkkk' + f.slice(12) : j === 5 ? f.slice(0, 4).replace(/k/g, '.') + 'GGGGGGGG' + f.slice(12) : f); R.sprite(G, x, y - 11, D, dir < 0);
  const X = (i) => (dir > 0 ? x + i : x + 24 - i); if (!dormido && t % 3.4 < 0.3) { R.pset(X(18), y - 12, G_K); R.pset(X(17), y - 11, D.g); } const w = Math.sin(t * (dormido ? 0.7 : 2.4) + k) * 2.2; for (let i = 0; i < 7; i++) { const Y = Math.round(y - 1 - (i / 6) ** 2 * (2.5 + w)); R.pset(X(-i), Y, D.g); R.pset(X(-i), Y + 1, G_K); }
}

// g_damero: el suelo de baldosas en perspectiva (fuga en x 178, y 92), con vetas, juntas y bruñido; devuelve el tono 0–7
function g_damero(R, y0, P, inv) {
  for (let y = y0; y < 180; y++) for (let x = 0; x < 320; x++) { const Z = 190 * 2.72 / (y - 92), X = (x - 178) * 2.72 / (y - 92), a = Math.floor(X + 100), b = Math.floor(Z), u = X + 100 - a, w = Z - b, e = (a + b) & 1, aa = g_lim(((y - 92) ** 2 / 517 - 1.6) / 4.6), g = Math.min(u, 1 - u) * (y - 92) / 2.72;
    let v = (e ? 4.9 : 2.3) * aa + 3.6 * (1 - aa) + (h(a, b, 731) - 0.5) * 0.9 + (g_ruido(X * 5 + Z * 2, Z * 3, 732) - 0.5) * 1.1 - (y < y0 + 3 ? 1.2 : 0); if (Math.abs(g_ruido(X * 3 + Z, Z * 4, 733) - 0.5) < 0.03) v += e ? -0.9 : 1; if (g < 0.6 || w < (y - 92) ** 2 / 100000) v -= 1.3; else if (g < 1.5 && u < 0.5) v += 0.5; R.pset(x, y, g_tono(P, v - (inv ? 0.6 : 0), x, y, 0.8)); }
}

// lo fijo del salón: el techo de vigas pintadas, los sillares, los ventanales, los tapices, la tarima y el suelo. inv: el mismo, vacío y en invierno
function g_salonFijo(R, inv) {
  const P = inv ? G_PIEI : G_PIE, M = inv ? G_MAD.map((c) => z_mez(c, hex('#10162a'), 0.5)) : G_MAD, YP = 128, VX = 178, [sx, sy, sr] = G_SOLB;
  // los sillares, con sus juntas, el hollín de arriba y la luz de las ventanas
  for (let y = 22; y < YP; y++) for (let x = 0; x < 320; x++) { const f = Math.floor((y - 22) / 11), xx = x + (f & 1) * 13 + Math.floor(h(f, 3, 741) * 6), q = Math.floor(xx / 26), jx = xx % 26, jy = (y - 22) % 11; let v = 3 + (h(q, f, 742) - 0.5) * 1.2 + (g_ruido(x / 7, y / 5, 743) - 0.5) * 1.2 + (h(x, y, 744) - 0.5) * 0.4 - g_lim((52 - y) / 34) * 1.5; if (!inv) v += Math.exp(-(((x - 130) / 90) ** 2) - ((y - 84) / 44) ** 2) * 0.7;
    if (jx === 0 || jy === 0) v -= 1.7; else if (jx === 1 || jy === 1) v += 0.7; else if (jx === 25 || jy === 10) v -= 0.5; if (h(x >> 1, y >> 1, 745) > 0.985) v -= 1.1; R.pset(x, y, g_tono(P, v, x, y)); }
  // el arrimadero de roble tallado (pliegues de pergamino) al pie de la pared
  for (let y = 112; y < YP; y++) for (let x = 0; x < 320; x++) { const c = x % 15, b = y === 112 ? 5.4 : y === 113 ? 4 : y === 114 ? 1 : c === 0 ? 0.6 : c === 1 || c === 14 ? 3.6 : y < 117 || y > 125 ? 2.6 : 2.7 + Math.sin((c - 2) * 1.05) * 1.5; R.pset(x, y, g_tono(M, b + (g_ruido(x / 2, y / 8, 746) - 0.5) * 0.8 - (y > 125 ? 0.8 : 0), x, y)); }
  // el techo: tablas y vigas que vienen hacia aquí, con su cenefa pintada, y la solera con canes
  for (let y = 0; y < 22; y++) for (let x = 0; x < 320; x++) { const k = (92 - y) / 70, X = (x - VX) / k + VX + 400, q = ((X % 34) + 34) % 34, viga = q < 11, d = (92 - 22) / (92 - y); let v = viga ? (q < 1.2 ? 1.2 : q > 9.6 ? 0.4 : 2.1) : 0.9 - (q < 14 ? 0.8 : 0) + ((X | 0) % 6 === 0 ? -0.7 : 0); v += (g_ruido(X * 0.8, d * 30, 751) - 0.5) * 0.9; let c = g_tono(M, v, x, y); if (viga && q > 2 && q < 9) { const z = Math.floor(d * 46) % 5; if (z === 0) c = hex(inv ? '#2a2434' : '#7a3a30'); else if (z === 2 && q > 4 && q < 7) c = hex(inv ? '#383a44' : '#9a7a38'); } R.pset(x, y, c); }
  for (let x = 0; x < 320; x++) { for (let y = 22; y < 27; y++) R.pset(x, y, g_tono(M, [3.8, 2.4, 2.2, 1.6, 0.2][y - 22] + (h(x >> 2, y, 752) - 0.5) * 0.6, x, y)); if (x % 6 < 3) R.pset(x, 24, hex(inv ? '#3a3440' : x % 12 < 6 ? '#a07c3c' : '#7e3a34')); R.pset(x, 27, P[0]); R.pset(x, 28, z_mez(R.pget(x, 28), G_K, 0.4)); }
  for (const x of [3, 64, 124, 262]) { R.poligono([[x - 4, 27], [x + 5, 27], [x + 3, 36], [x - 2, 36]], (X, y) => g_tono(M, 3.2 - (y - 27) * 0.18 - (X > x + 1 ? 1.2 : 0), X, y)); R.rect(x - 2, 36, x + 2, 36, G_K); }
  // las columnillas adosadas entre vano y vano
  for (const x of [3, 64, 124]) for (let y = 37; y < YP; y++) for (let i = -3; i <= 3; i++) { if (i === -3 || i === 3) { g_tinta(R, x + i, y, G_K, i > 0 ? 0.45 : 0.2); continue; } R.pset(x + i, y, g_tono(P, y < 41 || y > 121 ? 5.2 - (y % 4) : 4.4 - Math.abs(i + 0.8) * 0.9 + (h(x + i, y >> 1, 753) - 0.5) * 0.5, x + i, y)); }
  const V = G_VIDRIOS[inv ? 'i' : 'v']; V.length = 0; for (const [a, b, ys, yb] of G_VENT) g_ventanal(R, a, b, ys, yb, P, V, inv); const E = new Uint8Array(57600); for (const [i] of V) E[i] = 1; g_ESVIDRIO[inv ? 'i' : 'v'] = E;
  g_damero(R, YP, P, inv);
  // la tarima bajo la tela, con su alfombra
  for (let y = 124; y < 136; y++) for (let x = 146; x <= 248; x++) { const f = y < 130 ? 0 : 1, m = 5 - (y - 124); if (f === 0 && (x < 146 + m || x > 248 - m)) continue; const alf = x > 158 && x < 236; R.pset(x, y, alf && !inv ? g_tono(G_TELA, (f ? 1.6 : 2.6) + ((x + y) % 6 === 0 ? 0.9 : 0) + (y === 130 ? 1.4 : 0), x, y) : g_tono(M, (f ? 2 : 3.6) + (y === 130 ? 1.4 : 0) + (g_ruido(x / 9, y, 754) - 0.5) * 1.2, x, y)); }
  for (let x = 146; x <= 248; x++) { R.pset(x, 135, G_K); g_tinta(R, x + 2, 136, G_K, 0.5); g_tinta(R, x + 3, 137, G_K, 0.3); }
  if (inv) { g_salonVacio(R, P, M); return; }
  g_tapizB(R, 51, 42, 77, 106, 1);
  // la tela roja: el dosel con su barra, los pliegues, el galón y el fleco de oro
  R.rect(144, 29, 248, 30, C.oroS); R.rect(144, 29, 248, 29, C.oroL); for (const x of [143, 249]) { R.disco(x + 0.5, 29.5, 2.6, C.oroS); R.pset(x, 28, C.oroLL); }
  for (let y = 31; y < 125; y++) for (let x = 148; x <= 244; x++) { const b = Math.min(x - 148, 244 - x, 124 - y); let v = 2.5 + Math.sin(x * 0.36 + Math.sin(y * 0.045) * 0.9) * 0.95 + Math.sin(x * 0.83 + 1) * 0.4 - g_lim((40 - y) / 9) * 1.1 - (y - 31) * 0.004; let c = g_tono(G_TELA, v, x, y);
    if (b === 0) c = G_TELA[0]; else if (b === 3 || b === 6) c = v > 2.4 ? C.oro : C.oroS; else if (b > 3 && b < 6) c = (x + y) % 5 < 2 ? C.oroL : c; else if (b > 9 && (x + 3) % 12 < 3 && (y + ((x / 12 | 0) & 1) * 7) % 14 < 3) c = z_mez(c, C.oroS, (x + y) & 1 ? 0.75 : 0.35); R.pset(x, y, c); }
  // las mantas y las armas colgadas
  g_manta(R, 129, 80, 143, 108, '#a82a3e', '#2c4a8c'); g_chimalli(R, 135, 57, 10, 0); g_chimalli(R, 258, 56, 10, 1); g_chimalli(R, 258, 90, 10, 2);
  // la hornacina ciega de la derecha, lisa y tranquila, y la manta azul detrás del penacho
  g_manta(R, 274, 62, 314, 106, '#2c4a8c', '#c2412e');
}

// lo que queda en el salón vacío: la marca redonda del sol, los clavos, las marcas de los escudos, la tela caída, una escalera y un cajón con paja
function g_salonVacio(R, P, M) {
  const [sx, sy, sr] = G_SOLB, marca = (cx, cy, r, f) => { for (let j = -r - 7; j <= r + 7; j++) for (let i = -r - 7; i <= r + 7; i++) { const d = Math.hypot(i, j) + Math.sin(Math.atan2(j, i) * 7) * 0.3; const x = cx + i, y = cy + j; if (d <= r) g_tinta(R, x, y, hex('#d0d0c8'), f * (d > r - 2 ? 0.75 : 1) * (0.9 + 0.2 * g_ruido(x / 6, y / 5, 762))); else if (d <= r + 7) g_tinta(R, x, y, hex('#0a0e1c'), (r > 20 ? 0.5 : 0.35) * (1 - (d - r) / 7)); } };
  g_tapizB(R, 51, 42, 77, 106, 1, true);
  marca(135, 57, 10, 0.24); marca(258, 56, 10, 0.24); marca(258, 90, 10, 0.24); marca(sx, sy, sr, 0.5);
  for (let k = 0; k < 9; k++) { const a = k * 0.7 + 0.3, x = Math.round(sx + Math.cos(a) * (sr - 3)), y = Math.round(sy + Math.sin(a) * (sr - 3)); if (k % 2) { R.pset(x, y, hex('#2a2a36')); R.pset(x + 1, y + 1, hex('#5a5a66')); } } for (const [x, y] of [[sx, sy - sr + 4], [sx - 14, sy + 20], [sx + 14, sy + 20], [135, 49], [258, 48], [258, 82]]) { R.pset(x, y, G_K); R.pset(x + 1, y, hex('#8a8a90')); R.pset(x + 1, y + 1, G_K); }
  // la barra torcida y la tela, que cuelga de una punta y se amontona en la tarima
  for (let x = 144; x <= 248; x++) { const y = 29 + Math.round((x - 144) * 0.02); R.pset(x, y, hex('#7a6440')); R.pset(x, y + 1, hex('#3a3030')); }
  const T = G_TELA.map((c) => z_mez(c, hex('#141a34'), 0.42)); R.poligono([[238, 30], [248, 31], [252, 60], [255, 92], [260, 118], [262, 134], [216, 134], [222, 124], [232, 112], [238, 88], [240, 60]], (x, y) => g_tono(T, 2.4 + Math.sin(x * 0.7 + y * 0.05) * 1.3 + (y > 118 ? Math.sin(y * 0.9 + x * 0.2) : 0), x, y));
  for (let x = 206; x < 272; x++) { const al = 9 * Math.sqrt(Math.max(0, 1 - ((x - 239) / 33) ** 2)) + Math.sin(x * 0.6) * 1.4; for (let y = Math.round(137 - al); y <= 138; y++) R.pset(x, y, y === Math.round(137 - al) ? T[0] : g_tono(T, 2.8 + Math.sin(x * 0.55 + (y - 130) * 0.5) * 1.3 - (y - 130) * 0.12, x, y)); g_tinta(R, x, 139, G_K, 0.6); }
  for (let k = 0; k < 40; k++) { const x = 208 + Math.floor(h(k, 1, 761) * 60), y = 132 + Math.floor(h(k, 2, 761) * 5); if (k % 3 === 0) R.pset(x, y, hex('#9a7c3c')); }
  // la escalera apoyada en la pared
  for (let k = 0; k < 2; k++) for (let y = 46; y <= 140; y++) { const x = Math.round(284 + k * 13 - (y - 46) * 0.06 * 1.4 + 6); R.pset(x, y, M[4]); R.pset(x + 1, y, M[2]); g_tinta(R, x + 5, y, G_K, 0.3); } for (let y = 52; y < 138; y += 9) { const x = Math.round(290 - (y - 46) * 0.084); R.rect(x + 1, y, x + 13, y, M[5]); R.rect(x + 1, y + 1, x + 13, y + 1, M[1]); }
}

// g_haces: los haces de luz que entran por los ventanales y bajan hacia la derecha, con sus motas; f, la fuerza
function g_haces(R, t, V, c, f, pend = 0.95, y1 = 172) {
  for (let k = 0; k < V.length; k++) { const [a, b, ys, yb] = V[k], w = b - a; for (let y = ys - 10; y < y1; y++) { const x0 = a + (y - ys) * pend, cae = 1 - (y - ys) / (y1 - ys) * 0.62; for (let x = Math.round(x0); x < x0 + w; x++) { if (x < 0 || x > 319) continue; const u = (x - x0) / w, r = Math.abs(u - 0.5) < 0.05 ? 0.35 : 1, s = Math.min(1, Math.min(u, 1 - u) * 7), n = 0.55 + 0.45 * Math.sin(u * 9 + k * 2 + t * 0.35) + (g_ruido(u * 6 + t * 0.12, (y - t * 3) / 30, 771) - 0.5) * 0.7; g_tinta(R, x, y, c, f * cae * r * s * n); } } }
  for (let k = 0; k < 46; k++) { const [a, b, ys] = V[k % V.length], q = (h(k, 1, 772) + t * (0.012 + h(k, 2, 772) * 0.02)) % 1, y = ys + q * (y1 - ys), x = a + (y - ys) * pend + 2 + h(k, 3, 772) * (b - a - 4) + Math.sin(t * 0.7 + k) * 2.5; if (Math.sin(t * 1.4 + k * 2.3) > -0.2) g_tinta(R, Math.round(x), Math.round(y), k % 3 ? hex('#f4ecc8') : hex('#fffdf0'), f > 0.2 ? 0.92 : 0.36); }
}

// el salón, cada fotograma
function g_salon(R, t, o) {
  const [sx, sy, sr] = G_SOLB; R.buf.set(g_capa(R, 'salon', () => g_salonFijo(R, false))); g_vidrioVivo(R, t, false);
  // el reflejo de oro del sol en las baldosas, que tiembla
  for (let y = 137; y < 180; y++) { const w = 24 + (y - 137) * 0.3; for (let x = Math.round(sx - w * 1.3); x < sx + w * 1.3; x++) { const d = Math.abs(x - sx) / w, n = Math.sin(y * 1.1 + Math.sin(x * 0.2 + t * 1.4) * 1.2 + t * 0.8); if (d < 1.3) g_tinta(R, x, y, C.oro, (0.25 - (y - 137) * 0.004) * Math.pow(1 - d / 1.3, 0.8) * Math.max(0.1, 0.72 + 0.75 * n)); } }
  for (const [x, y, r, k] of [[135, 57, 10, 0], [258, 56, 10, 1], [258, 90, 10, 2]]) g_fleco(R, x, y, r, k, t);
  g_penacho(R, 294, 98, 21, t);
  const sol = solOro(R, sx, sy, sr, t, { brillo: 0.9, luz: 0.5 + 0.12 * Math.sin(t * 1.6), sombra: [4, 5] });
  for (let k = 0; k < 4; k++) { const a = k * 1.7 + 0.6, q = (t * 0.55 + k * 0.27) % 1, x = Math.round(sx + Math.cos(a) * sr * 0.72), y = Math.round(sy + Math.sin(a) * sr * 0.72), L = Math.round(Math.sin(q * Math.PI) * 4); if (q < 0.6) for (let i = -L; i <= L; i++) { R.pset(x + i, y, Math.abs(i) < 2 ? C.calL : C.oroLL); R.pset(x, y + i, Math.abs(i) < 2 ? C.calL : C.oroLL); } }
  // los visitantes del fondo: miran, señalan y se mueven despacio; los dos galgos echados
  if (o.gente !== false) { g_curioso(R, 128, 139, t, 0, 1); g_curioso(R, 250 + Math.round(Math.sin(t * 0.3) * 3), 140, t, 1, -1); g_curioso(R, 268, 141, t, 2, 1); g_curioso(R, Math.round(74 + Math.sin(t * 0.21) * 9), 138, t, 4, 1); g_curioso(R, 304, 139, t, 3, -1); }
  if (o.galgos !== false) { g_galgo(R, 35, 146, t, 0, 1); g_galgo(R, 9, 149, t + 3, 1, 1, true); }
  g_haces(R, t, G_VENT, hex('#fff4d0'), 0.34);
  return { suelo: 160, libre: [50, 226], sol: { x: sx, y: sy, r: sr, ...sol }, mesa: [234, 149, 314, 178], tarima: [146, 124, 248, 135], ventanas: G_VENT.map(([a, b, ys, yb]) => [a, ys - 26, b, yb]) };
}

// lo que va delante en el salón: la mesa con su paño y las vasijas, las joyas de mosaico y las figuritas de oro
function g_salonMesaFijo(R) {
  const x0 = 234, x1 = 314, ya = 149, P = g_r('#0e2420', '#16382e', '#1f5040', '#2c6c54', '#46906e', '#74b48c');
  for (let y = ya; y <= 178; y++) for (let x = x0 - (y > ya + 7 ? 2 : 0) + Math.max(0, ya + 5 - y); x <= x1 + (y > ya + 7 ? 2 : 0) - Math.max(0, ya + 5 - y); x++) { const arriba = y < ya + 7; let v = arriba ? 3.6 + (y - ya) * 0.12 : 2.1 + Math.sin(x * 0.52 + Math.sin(y * 0.1) * 0.6) * 1 - (y - ya - 7) * 0.03, c = g_tono(P, v + (h(x, y, 781) - 0.5) * 0.3, x, y); if (y === ya + 7) c = P[5]; if (y === ya + 8) c = P[0]; if (!arriba && y < 174 && (x + (y >> 3) * 5) % 13 < 2 && y % 8 < 2) c = P[4]; if (y > 173) c = y === 174 ? C.oroS : x % 2 ? C.oro : C.oroSS; if (y > 176 && x % 2 === 0) continue; if (arriba && (x % 9 === 0 && y % 3 === 0)) c = P[4]; R.pset(x, y, c); }
  for (let y = ya; y <= 177; y++) for (let x = x0 - 3; x <= x1 + 3; x++) { /* el contorno */ if (y > ya + 7 && (x === x0 - 3 || x === x1 + 3)) R.pset(x, y, G_K); } R.rect(x0 + 5, ya - 1, x1 - 5, ya - 1, G_K); for (let i = 0; i < 6; i++) { R.pset(x0 + 4 - i, ya + i, G_K); R.pset(x1 - 4 + i, ya + i, G_K); }
  const O = [C.oroSS, C.oroS, C.oro, C.oroL, C.oroLL], vaso = (cx, yb, perfil, col, dib) => { const n = perfil.length; for (let j = 0; j < n; j++) { const w = perfil[j], y = yb - n + 1 + j; for (let i = -w - 1; i <= w + 1; i++) { const u = i / (w + 0.5); let c = Math.abs(i) > w ? G_K : g_tono(col, 2.6 - u * 1.7 - (Math.abs(u + 0.45) < 0.14 ? -1.2 : 0), cx + i, y, 0.4); if (Math.abs(i) <= w && dib) c = dib(i, j, w, c) ?? c; R.pset(cx + i, y, c); } } R.rect(cx - perfil[0], yb - n, cx + perfil[0], yb - n, G_K); for (let i = -perfil[n - 1] - 1; i <= perfil[n - 1] + 3; i++) g_tinta(R, cx + i, yb + 1, G_K, 0.5); };
  const BA = g_r('#4a1e14', '#7a3220', '#a84c30', '#cc7048', '#eca070'), TQ = g_r('#0e4a56', '#1a7080', '#2c9ca4', '#5cc8c4', '#b0f0e4');
  vaso(243, 154, [4, 4, 3, 3, 4, 6, 7, 8, 8, 8, 7, 6, 5, 6], O, (i, j, w, c) => (j === 7 && (i & 1) ? O[1] : j === 9 ? ((i + 20) % 3 ? null : O[4]) : null));   // el jarro de oro con su banda
  vaso(304, 154, [6, 6, 6, 6, 6, 6, 5, 5, 4, 3, 5, 6], BA, (i, j) => (j === 1 || j === 5 ? hex('#f0e0b8') : j > 1 && j < 5 && (Math.abs(((i + 24) % 6) - 3) <= j - 2) ? hex('#2a2430') : null));   // el vaso pintado
  // el pectoral de turquesa: la serpiente de dos cabezas, de mosaico
  { const S = ['.kkkk.........kkkk.', 'kttttk.......kttttk', 'ktwrtk..kkk..ktrwtk', 'kwkttk.ktttk.kttkwk', '.kkttk.ktktk.kttkk.', '...kttkttkttkttk...', '...kktttk.ktttkk...', '.....kkk...kkk.....']; const x = 279, y = 145; for (let j = 0; j < 8; j++) for (let i = 0; i < 19; i++) { const q = S[j][i]; if (q === '.') continue; R.pset(x + i, y + j, q === 'k' ? G_K : q === 'w' ? C.calL : q === 'r' ? C.rojo : TQ[1 + Math.floor(h(i, j, 782) * 3.9)]); } R.rect(x + 7, y + 8, x + 11, y + 9, G_MAD[2]); R.rect(x + 5, y + 10, x + 13, y + 10, G_K); }
  // el jaguar de oro, el collar de jade sobre el paño y un cascabel
  R.sprite(['..k..k......', '.kOkkOk.....', 'kOkOkOOkkkk.', 'kOOOOOOoOook', '.kkoOoOOOoOk', '..kOOoOOoOOk', '..kOkkOkkOk.', '..kok.kokok.'], 253, 147, { k: G_K, O: C.oro, o: C.oroS });
  for (let k = 0; k <= 16; k++) { const a = Math.PI * k / 16, x = Math.round(275 + Math.cos(a) * 11), y = Math.round(158 + Math.sin(a) * 6); R.disco(x + 0.5, y + 0.5, 1.4, k % 4 === 0 ? C.oro : C.jade); R.pset(x, y, k % 4 === 0 ? C.oroLL : C.jadeL); } R.disco(275.5, 166, 2.6, G_K); R.disco(275.5, 166, 1.8, C.jade); R.pset(275, 165, C.jadeL);
}

function g_salonDelante(R, t) {
  g_pega(R, g_capa(R, 'salon-mesa', () => g_salonMesaFijo(R), true));
  for (const [x, y, k] of [[240, 146, 0], [257, 149, 1], [302, 146, 2], [288, 147, 3]]) { const q = (t * 0.45 + k * 0.31) % 1; if (q < 0.25) { const L = Math.round(Math.sin(q * 4 * Math.PI) * 2); for (let i = -L; i <= L; i++) { R.pset(x + i, y, C.calL); R.pset(x, y + i, C.calL); } } }
}

// — el salón, 'cerca': el sol gigante de lado, en foco; detrás, fuera de foco, el ventanal —
const G_SOLC = [268, 92, 66];

function g_salonCercaFijo(R) {
  const S = g_capa(R, 'salon', () => g_salonFijo(R, false)), B = R.buf; for (const [i, v, tj] of G_VIDRIOS.v) S[i] = tj ? g_V_TEJ[g_lim(Math.round(v), 0, 3)] : G_VID[g_lim(Math.round(v), 0, 5)];
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) B[y * 320 + x] = S[Math.floor(26 + y * 0.62) * 320 + Math.floor(26 + x * 0.62)]; g_desenfoca(B, 3, 2, 26);
  for (let y = 0; y < 180; y++) for (let x = 0; x < 200; x++) g_tinta(R, x, y, hex('#241a28'), 0.1 + g_lim((y - 120) / 60) * 0.24);
  // la tela roja en foco, con la luz del sol y el galón
  const borde = (y) => 188 + Math.sin(y * 0.05) * 3;
  for (let y = 0; y < 180; y++) for (let x = Math.floor(borde(y)); x < 320; x++) { const b = x - Math.floor(borde(y)), d = Math.hypot(x - G_SOLC[0], y - G_SOLC[1]); let v = 2.2 + Math.sin(x * 0.2 + Math.sin(y * 0.03) * 1.6) * 1.05 + Math.sin(x * 0.47 + y * 0.01) * 0.45 + (g_ruido(x * 0.9, y / 5, 791) - 0.5) * 0.7 + Math.exp(-(((d - 66) / 14) ** 2)) * 1.1, c = g_tono(G_TELA, v, x, y); if (b < 1) c = G_K; else if (b === 5 || b === 13) c = v > 2.4 ? C.oro : C.oroS; else if (b > 5 && b < 13) { const q = Math.abs((y % 11) - 5) + Math.abs(b - 9); c = q === 3 || q === 0 ? C.oroL : y % 11 === 10 ? C.oro : c; } else if (b > 18) { const p = (x + (((y / 22) | 0) & 1) * 13) % 26 - 13, q = y % 22 - 11, r = Math.abs(p) + Math.abs(q) * 0.8; if ((r > 6 && r < 7.2) || r < 1.8) c = z_mez(c, C.oroS, 0.7); } R.pset(x, y, c); }
  for (let y = 0; y < 180; y++) for (let k = 1; k < 9; k++) g_tinta(R, Math.floor(borde(y)) - k, y, G_K, 0.34 - k * 0.036);
  // el aparador tallado donde se apoya el sol, con el paño y los objetos pequeños
  for (let y = 156; y < 180; y++) for (let x = 184; x < 320; x++) { const c = (x - 184) % 34, e = Math.hypot(c - 17, (y - 172) * 1.3); let v = y === 156 ? 6 : y < 161 ? 4.4 - (y - 157) * 0.3 : y === 161 ? 0.4 : c < 2 ? 1.4 : c < 4 ? 4.4 : e < 9 ? (Math.floor(Math.atan2(y - 172, c - 17) * 2.6 + 20) % 2 ? 4 : 2.2) + (e < 3 ? 1.2 : 0) : e < 10.5 ? 1 : 2.9; v += (g_ruido(x / 6, y * 1.4, 792) - 0.5) * 1.1; R.pset(x, y, g_tono(G_MAD, v, x, y)); }
  R.rect(183, 156, 183, 179, G_K); R.rect(184, 155, 319, 155, G_K);
}

function g_salonCerca(R, t, o) {
  const [sx, sy, sr] = G_SOLC, B = R.buf; B.set(g_capa(R, 'salon-cerca', () => g_salonCercaFijo(R)));
  // fuera de foco: la luz del ventanal que respira, puntos de color y dos visitantes borrosos que pasan
  for (let k = 0; k < 26; k++) { const x = 4 + h(k, 1, 794) * 160, y = 22 + h(k, 2, 794) * 96, f = 0.12 + 0.12 * Math.sin(t * 0.8 + k * 1.9), r = 3 + (k % 3); if (f > 0.02) R.disco(x, y, r, (X, Y) => z_mez(R.pget(X, Y), k % 5 === 0 ? hex('#ffd890') : k % 5 === 1 ? hex('#f0a0a0') : k % 5 === 2 ? hex('#a0c8f8') : hex('#f4fcf4'), f)); }
  for (const [k, v, c] of [[0, 3.2, '#38283e'], [1, -2.4, '#4a2a34']]) { const x = ((k * 130 + 30 + t * v) % 250 + 250) % 250 - 25, y = 176, c0 = hex(c), P = (cx, cy, rx, ry, f) => { for (let j = -ry; j <= ry; j++) for (let i = -rx; i <= rx; i++) { const d = Math.hypot(i / rx, j / ry); if (d < 1 && x + cx + i < 184) g_tinta(R, Math.round(x + cx + i), Math.round(y + cy + j), c0, f * Math.min(1, (1 - d) * 3)); } }; P(0, -22, 14, 34, 0.5); P(0, -58, 8, 9, 0.6); P(k ? 0 : 2, -64, k ? 9 : 11, 5, 0.55); }
  g_haces(R, t, [[34, 88, -40, 0]], hex('#fff0c4'), 0.2, 0.62, 180);
  // el resplandor del sol en la tela y en el aire, el sol y su apoyo
  g_brillo(R, sx - 40, sy, 150, 96, C.oro, 0.34 + 0.05 * Math.sin(t * 1.5), 1.5);
  const sol = solOro(R, sx, sy, sr, t, { brillo: 1, sombra: [-6, 7] });
  // el canto: el grosor de la plancha, a la izquierda, con su luz
  for (let y = -sr; y <= sr; y++) { const x = Math.sqrt(sr * sr - y * y); for (let i = 1; i <= 4; i++) R.pset(Math.round(sx - x) - i, sy + y, i === 4 ? G_K : g_tono([C.oroSS, C.oroS, C.oro, C.oroL, C.oroLL], 2.4 - y / sr * 1.7 + (i === 1 ? 0.9 : 0) + ((y + 200) % 6 === 0 ? -1.2 : 0), sx, y)); }
  for (const x of [226, 304]) { R.poligono([[x - 7, 156], [x + 7, 156], [x + 4, 146], [x - 4, 146]], (X, Y) => g_tono(G_MAD, 4.4 - (X - x + 6) * 0.2, X, Y)); R.linea(x - 4, 145, x + 4, 145, G_K); R.linea(x - 5, 146, x - 8, 156, G_K); R.linea(x + 5, 146, x + 8, 156, G_K); }
  // el cascabel, las cuentas de jade y la pluma del aparador
  for (const [x, r] of [[196, 4], [206, 3]]) { R.disco(x + 0.5, 155 - r, r + 1, G_K); R.disco(x + 0.5, 155 - r, r, C.oro); R.pset(x - 1, 153 - r, C.oroLL); R.rect(x, 154, x, 155, G_K); } for (let k = 0; k < 7; k++) { const x = 240 + k * 5, y = 158 + (k % 2); R.disco(x, y, 2.2, G_K); R.disco(x, y, 1.6, C.jade); R.pset(x - 1, y - 1, C.jadeL); }
  // o.toca: donde acerca el dedo sale una onda de brillo que recorre el canto, por arriba y por abajo, hasta juntarse
  const u = o.toca ?? 0, [dx, dy] = o.dedo ?? [216, 138], A0 = Math.atan2(dy - sy, dx - sx); if (u > 0) { const tope = Math.PI * g_suave(u); for (let a = 0; a <= tope; a += 0.012) for (const s of [-1, 1]) { const A = A0 + s * a, cola = 1 - (tope - a) / 1.5, ap = u > 0.9 ? (1 - u) * 10 : 1; if (cola <= 0) continue; for (let r = sr - 9; r <= sr + 3; r++) { const X = Math.round(sx + Math.cos(A) * r), Y = Math.round(sy + Math.sin(A) * r), f = cola * ap * (1 - Math.abs(r - sr + 3) / 7); if (f > 0.05) g_tinta(R, X, Y, C.calL, f); } }
    for (const s of [-1, 1]) { const A = A0 + s * tope, x = Math.round(sx + Math.cos(A) * (sr - 3)), y = Math.round(sy + Math.sin(A) * (sr - 3)); if (u < 0.97) for (let i = -8; i <= 8; i++) { const f = 1 - Math.abs(i) / 9; g_tinta(R, x + i, y, C.calL, f); g_tinta(R, x, y + i, C.calL, f); if (Math.abs(i) < 4) { g_tinta(R, x + i, y + i, C.oroLL, f * 0.8); g_tinta(R, x + i, y - i, C.oroLL, f * 0.8); } } }
    for (let k = 0; k < 3; k++) { const q = u * 2.2 - k * 0.28; if (q > 0 && q < 1) for (let a = 0; a < 6.28; a += 0.05) { const r = 4 + q * 26, X = Math.round(sx + Math.cos(A0) * sr + Math.cos(a) * r), Y = Math.round(sy + Math.sin(A0) * sr + Math.sin(a) * r); g_tinta(R, X, Y, C.oroLL, (1 - q) * 0.8); } } }
  g_recuerda(R);
  return { suelo: 174, libre: [40, 176], sol: { x: sx, y: sy, r: sr, ...sol }, toca: [216, 138], aparador: [184, 155, 319, 179] };
}

// delante, de cerca: la luz del oro en quien se acerca, y las motas que brillan entre él y el sol
function g_salonCercaDelante(R, t) {
  g_alumbra(R, 222, 104, 132, C.oroL, 0.44);
  for (let k = 0; k < 34; k++) { const q = (h(k, 1, 795) + t * (0.02 + h(k, 2, 795) * 0.03)) % 1, x = Math.round(96 + h(k, 3, 795) * 110 + Math.sin(t * 0.6 + k) * 5), y = Math.round(172 - q * 160), f = Math.sin(t * 1.7 + k * 2.1); if (f > 0) { R.pset(x, y, f > 0.7 ? C.oroLL : C.oroL); if (f > 0.9) { g_tinta(R, x - 1, y, C.oroL, 0.5); g_tinta(R, x + 1, y, C.oroL, 0.5); g_tinta(R, x, y - 1, C.oroL, 0.5); g_tinta(R, x, y + 1, C.oroL, 0.5); } } }
}

// — el salón vacío: la nieve en los vidrios, el sirviente que barre, el farol en el suelo y el aro de luz que se apaga —
function g_vacio(R, t, o) {
  R.buf.set(g_capa(R, 'vacio', () => g_salonFijo(R, true))); g_vidrioVivo(R, t, true); const [sx, sy, sr] = G_SOLB, ap = o.apaga ?? 0;
  g_haces(R, t, G_VENT, hex('#8aa4d8'), 0.13);
  // en la pared, un resto de brillo que recorre la marca, y en el suelo el aro de luz
  for (let a = 0; a < 6.283; a += 0.02) { const f = (0.16 + 0.34 * Math.max(0, Math.cos(a - t * 0.9))) * (1 - ap * 0.7); g_tinta(R, Math.round(sx + Math.cos(a) * sr), Math.round(sy + Math.sin(a) * sr), C.oroL, f); }
  for (let y = 138; y < 172; y++) for (let x = 140; x < 254; x++) { const d = Math.hypot((x - sx) / 46, (y - 154) / 13), an = Math.exp(-(((d - 0.86) / 0.12) ** 2)), f = (an * 0.72 + (d < 0.86 ? 0.15 : 0)) * (1 - ap) * (0.82 + 0.18 * Math.sin(t * 2 + x * 0.12)); if (d < 1.3) g_tinta(R, x, y, d < 0.9 && d > 0.8 ? C.oroL : C.oro, f); }
  for (let k = 0; k < 14; k++) { const q = (t * 0.16 + h(k, 1, 797)) % 1, a = h(k, 2, 797) * 6.283, x = Math.round(sx + Math.cos(a) * 40), y = Math.round(154 + Math.sin(a) * 11 - q * 30); if ((1 - ap) * Math.sin(q * Math.PI) > 0.3) R.pset(x, y, q > 0.5 ? C.oro : C.oroL); }
  // el farol del que barre, en el suelo
  const fl = 0.85 + 0.15 * Math.sin(t * 9) * Math.sin(t * 5.3); g_brillo(R, 85, 146, 70, 36, C.fuego, 0.46 * fl, 1.4); R.rect(82, 138, 88, 149, G_K); R.rect(83, 140, 87, 147, hex('#7a4a1c')); R.rect(84, 141, 86, 147, C.fuegoL); R.pset(85, 143 - (Math.floor(t * 8) & 1), C.calL); R.rect(83, 137, 87, 137, G_K); R.pset(84, 135, G_K); R.pset(86, 135, G_K); R.pset(85, 134, G_K); R.rect(81, 150, 89, 150, G_K);
  // el sirviente: barre con todo el cuerpo, adelanta la escoba, y levanta polvo
  { const c = Math.sin(t * 3.1), av = Math.sin(t * 0.33) * 14, x = Math.round(112 + av), y = 150, i = Math.round(c * 1.4), D = { k: G_K, H: hex('#5a3a24'), S: hex('#e8b48c'), s: hex('#b8805c'), C: hex('#4a6a8a'), c: hex('#33506c'), A: hex('#c8bca0'), a: hex('#988c74'), P: hex('#4a3a34'), L: hex('#2a2028') };
    R.rect(x - 1, y + 1, x + 13, y + 1, z_mez(R.pget(x, y + 1), G_K, 0.5));
    R.sprite(['...kkkkk...', '..kHHHHHk..', '.kHHHHHHHk.', '.kHHSSSSSk.', '.kHSSkSkSk.', '.kHSSSSSSk.', '..kSSSSsk..', '...kkkkk...'], x + 1 + i, y - 22, D); R.sprite(['..kCCCCk...', '.kCCCCCCk..', '.kcCAAACk..', '.kcCAAACk..', '.kcCAAACk..', '..kAAAAak..', '..kAAAAak..', '..kCCCCck..'], x + Math.round(i / 2), y - 14, D);
    const b = Math.floor(t * 3.1 / Math.PI) & 1; R.rect(x + 3, y - 6, x + 5, y - 1, D.P); R.rect(x + 7, y - 6, x + 9, y - 1, D.P); R.rect(x + 3 - b, y - 1, x + 6 - b, y, D.L); R.rect(x + 7 + b, y - 1, x + 10 + b, y, D.L); R.rect(x + 6, y - 6, x + 6, y - 2, G_K); R.rect(x + 2, y - 6, x + 2, y - 1, G_K); R.rect(x + 10, y - 6, x + 10, y - 1, G_K);
    const ex = x + 24 + Math.round(c * 7), pto = (f) => [Math.round(x + 6 + i + (ex - x - 6 - i) * f), Math.round(y - 19 + 15 * f)];   // la escoba de brezo: el palo de la mano al suelo y la cabeza abierta
    for (const [d, q] of [[-1, G_K], [2, G_K], [0, hex('#d0a060')], [1, hex('#94683a')]]) R.linea(x + 6 + i, y - 19 + d, ex, y - 4 + d, q);
    for (let j = 0; j < 7; j++) { const w = 2 + j * 0.75; for (let q = -w - 1; q <= w + 1; q++) R.pset(Math.round(ex + 1 + q - c * j * 0.45), y - 6 + j, Math.abs(q) > w || j === 0 ? G_K : j === 1 ? hex('#b83a34') : (Math.round(q) + 20) % 3 === 0 ? hex('#7a5a28') : (Math.round(q) + 20) % 3 === 1 ? hex('#e0bc6c') : hex('#b89048')); }
    for (const f of [0.16, 0.5]) { const [a, q] = pto(f); R.linea(x + (f < 0.3 ? 4 : 9), y - 12, a, q + 1, G_K); R.linea(x + (f < 0.3 ? 5 : 9), y - 13, a, q, D.C); R.rect(a - 1, q - 1, a + 2, q + 2, G_K); R.rect(a, q, a + 1, q + 1, D.S); }
    for (let k = 0; k < 9; k++) { const q = (t * 0.9 + k / 9) % 1; g_tinta(R, Math.round(ex + 6 + q * 16 + h(k, 1, 798) * 5), Math.round(y - 1 - q * 7 - h(k, 2, 798) * 3), hex('#c8c0b0'), 0.6 * (1 - q)); } }
  // el vaho frío junto a las ventanas y la nieve que se cuela por una rendija
  for (let k = 0; k < 10; k++) { const q = (t * 0.2 + k / 10) % 1; R.pset(Math.round(47 + q * 20 + Math.sin(t + k) * 2), Math.round(96 + q * 34), q < 0.7 ? hex('#c8d4ea') : hex('#7a88a8')); }
  return { suelo: 160, libre: [30, 280], marca: { x: sx, y: sy, r: sr }, aro: [sx, 154, 46, 13], barre: [98, 126, 158, 150], farol: [85, 143], escalera: [284, 46, 304, 140] };
}

// — 'taller': el taller del padre de Durero, Núremberg, hacia 1480 —
const G_YES = g_r('#33241e', '#4e382a', '#6e523a', '#90704e', '#ae8e66', '#c8aa80', '#dcc49a'), G_LAD = g_r('#2e1410', '#4e241a', '#743828', '#985038', '#b86a4a', '#d48c66');

// g_copa: una copa de orfebre de pie, con su tapa y su nudo; (x, y), la base; s, la escala; o.luz 0–1: el resplandor; o.plata; o.mitad: sin tapa y a medio repujar
export function g_copa(R, x, y, t, o = {}) {
  const s = o.s ?? 1, P = o.plata ? g_r('#3a4458', '#6a7890', '#a0b0c4', '#d4e0ec', '#ffffff') : [C.oroSS, C.oroS, C.oro, C.oroL, C.oroLL], F = o.mitad ? [5, 5, 5, 5, 4, 3, 1, 1, 2, 1, 1, 3, 4] : [0, 1, 2, 4, 5, 6, 5, 5, 6, 5, 4, 2, 1, 2, 1, 1, 3, 5], n = F.length;
  if (o.luz && !o.sinHalo) { g_brillo(R, x, y - n * s * 0.6, 34 * s, 30 * s, C.oroL, 0.36 * o.luz, 1.5); for (let k = 0; k < 10; k++) { const a = k * 0.628 + t * 0.35, L = (15 + 5 * Math.sin(t * 3 + k * 2)) * s * o.luz; for (let r = 9 * s; r < L; r++) g_tinta(R, Math.round(x + Math.cos(a) * r), Math.round(y - n * s * 0.6 + Math.sin(a) * r), C.oroLL, 0.75 * (1 - r / L)); } }
  for (let j = 0; j < n * s; j++) { const w = F[Math.floor(j / s)] * s + (s > 1 ? s - 1 : 0), Y = Math.round(y - n * s + 1 + j); for (let i = -Math.floor(w) - 1; i <= Math.floor(w) + 1; i++) { const u = i / (w + 0.5); R.pset(Math.round(x) + i, Y, Math.abs(i) > w ? G_K : g_tono(P, 2.7 - u * 1.8 + (Math.abs(u + 0.42) < 0.18 ? 1 : 0) + ((i + j) % 4 === 0 && w > 3 * s ? -0.8 : 0) + (o.luz ?? 0) * 0.7, Math.round(x) + i, Y, 0.5)); } }
}

// lo que se ve por la hoja abierta: la ciudad de tejados de punta, el castillo en la loma y las dos torres (el cielo, transparente)
const G_VT = [60, 36, 92, 99];   // el hueco abierto

function g_tejados(R) {
  const [x0, y0, x1, y1] = G_VT; R.recorte(G_VT); const casa = (x, w, yb, al, pt, c, m) => { const T = g_r(...c), M = hex(m), cx = x + w / 2; for (let y = yb - al - pt; y <= y1; y++) for (let X = x; X <= x + w; X++) { const d = yb - al - y; if (d >= 0) { if (Math.abs(X - cx) <= (w / 2) * (1 - d / pt)) R.pset(X, y, g_tono(T, 1.6 + (X < cx ? 0.9 : -0.6) + ((y + (X >> 1)) % 3 === 0 ? -0.6 : 0), X, y)); } else R.pset(X, y, X === x || X === x + w ? G_K : z_mez(M, G_K, X > cx ? 0.22 : 0)); } for (let k = 0; k < 2; k++) { const X = Math.round(x + w * (0.25 + k * 0.4)); R.rect(X, yb - al + 3, X + 1, yb - al + 5, hex('#3a3444')); } R.linea(Math.round(cx), yb - al - pt, x, yb - al, T[0]); R.linea(Math.round(cx), yb - al - pt, x + w, yb - al, T[0]); };
  for (let x = x0; x <= x1; x++) for (let y = Math.round(66 - Math.sin((x - x0) / 33 * 3) * 8); y <= y1; y++) R.pset(x, y, g_tono(g_r('#5a7a78', '#7a9a88', '#98b49a'), 1 + g_ruido(x / 3, y / 2, 801) * 1.6 - 0.4, x, y));
  R.rect(64, 49, 68, 60, hex('#a89c98')); R.rect(67, 49, 68, 60, hex('#7a7078')); R.rect(69, 54, 80, 61, hex('#b4a8a0')); R.poligono([[63, 49], [70, 49], [66.5, 41]], hex('#8a4a40')); R.poligono([[69, 54], [81, 54], [79, 50], [71, 50]], hex('#9a5a4a')); for (const x of [71, 75, 78]) R.pset(x, 57, hex('#4a4050'));
  for (const x of [84, 89]) { R.rect(x, 54, x + 3, 74, hex('#9a8e94')); R.rect(x + 2, 54, x + 3, 74, hex('#7a7080')); R.poligono([[x - 1, 54], [x + 5, 54], [x + 2, 43]], hex('#4a6a70')); R.pset(x + 1, 58, hex('#3a3444')); R.pset(x + 1, 63, hex('#3a3444')); }
  casa(57, 12, 90, 10, 11, ['#5a2820', '#8a4030', '#b85c40'], '#d8c8a8'); casa(79, 14, 92, 11, 12, ['#5e2a22', '#8e4432', '#c06444'], '#d0b890'); casa(68, 13, 98, 9, 15, ['#6a2e22', '#a04a34', '#d0704a'], '#ecdcb8'); for (let i = 0; i < 4; i++) { R.linea(70, 90 + i * 3, 79, 90 + i * 3 + (i & 1 ? 3 : -2), hex('#7a5a40')); } R.recorte(null);
}

function g_tallerFijo(R) {
  const M = G_MAD, P = G_YES, YP = 134;
  // la pared de yeso ahumado con su entramado
  for (let y = 0; y < YP; y++) for (let x = 0; x < 320; x++) { let v = 3.4 + (g_ruido(x / 11, y / 8, 811) - 0.5) * 1.7 + (h(x, y, 812) - 0.5) * 0.5 - g_lim((46 - y) / 40) * 1.6 - g_lim((x - 190) / 130) * 0.9 + Math.exp(-(((x - 120) / 70) ** 2) - ((y - 96) / 46) ** 2) * 1.3; if (g_ruido(x / 5 + y / 9, y / 2.6, 813) > 0.86) v -= 0.8; R.pset(x, y, g_tono(P, v, x, y)); }
  const viga = (x0, y0, x1, y1, w) => { const L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L; for (let y = Math.floor(Math.min(y0, y1) - w); y <= Math.max(y0, y1) + w; y++) for (let x = Math.floor(Math.min(x0, x1) - w); x <= Math.max(x0, x1) + w; x++) { const s = (x - x0) * ux + (y - y0) * uy, d = -(x - x0) * uy + (y - y0) * ux; if (s < 0 || s > L || Math.abs(d) > w / 2) continue; const l = Math.abs(uy) > 0.7 ? -Math.sign(uy) * -d : d; R.pset(x, y, Math.abs(d) > w / 2 - 1 ? M[l > 0 ? 0 : 4] : g_tono(M, 2.4 - l / w * 1.4 + (g_ruido(s / 14, d * 0.9, 814) - 0.5) * 1.8, x, y)); } };
  viga(0, 24, 319, 24, 9); viga(105, 28, 105, YP, 8); viga(207, 28, 207, YP, 8); viga(4, 28, 4, YP, 9); viga(203, 66, 176, 30, 6);
  // el techo de vigas, visto de canto, con hierbas y moldes colgados
  for (let y = 0; y < 20; y++) for (let x = 0; x < 320; x++) { const q = (x + 8) % 40, b = q < 15; R.pset(x, y, g_tono(M, b ? (q < 1 || q > 13 ? 0.4 : y > 17 ? 3.4 : 2 - q * 0.05) + (Math.hypot(q - 7, y - 9) % 3 < 1 ? -0.5 : 0) : 0.5 + (y % 5 === 0 ? -0.4 : 0.2), x, y)); }
  // la ventana: el marco, la hoja cerrada de culos de botella y la hoja abierta en escorzo
  R.rect(21, 31, 101, 104, M[0]); for (let y = 32; y <= 103; y++) for (let x = 22; x <= 100; x++) R.pset(x, y, g_tono(M, (x < 25 || y < 35 ? 4.2 : 3.2) + (g_ruido(x / (y > 34 && y < 100 ? 2 : 9), y / 9, 815) - 0.5) * 1.4, x, y)); R.rect(18, 103, 104, 107, M[4]); R.rect(18, 103, 104, 103, M[6]); R.rect(18, 107, 104, 108, M[0]); for (let x = 20; x < 104; x++) g_tinta(R, x, 109, G_K, 0.4);
  R.rect(26, 36, 57, 99, M[1]); for (let y = 37; y <= 98; y++) for (let x = 27; x <= 56; x++) { const c = Math.floor((x - 27) / 10), f = Math.floor((y - 37) / 10.4), cx = 27 + c * 10 + 4.7, cy = 37 + f * 10.4 + 4.9, d = Math.hypot(x - cx, y - cy); if (d > 4.7) { R.pset(x, y, Math.abs(d - 4.9) < 0.4 ? C.plomo : d > 6 ? hex('#8ab0a4') : hex('#3c4450')); continue; } R.pset(x, y, d < 1.1 ? hex('#d8f0dc') : g_tono(g_r('#3e6a60', '#5a8c7a', '#80b098', '#aad0b4', '#dcf2dc'), 2.2 + (cx - x + cy - y) * 0.22 + Math.sin(d * 2.1) * 0.7 + (h(c, f, 816) - 0.5) * 1.2, x, y)); }
  R.rect(60, 36, 92, 99, G_NADA); R.rect(58, 35, 59, 100, M[3]); R.rect(58, 35, 58, 100, M[5]);
  R.poligono([[93, 34], [101, 28], [101, 108], [93, 101]], (x, y) => { const u = (x - 93) / 8, a = 35 - u * 5, b = 100 + u * 7, q = ((y - a) / (b - a) * 6) % 1; return u < 0.14 || u > 0.86 || q < 0.12 ? M[u < 0.5 ? 3 : 4] : Math.abs(q - 0.55) < 0.12 && Math.abs(u - 0.5) < 0.15 ? hex('#d8f0dc') : g_tono(g_r('#4a7a6c', '#6a9c88', '#92c0a4'), 0.6 + q * 1.4, x, y); }); R.linea(101, 28, 101, 108, M[0]); R.linea(93, 34, 101, 28, M[0]);
  // el tiesto de claveles y la jarra de estaño del alféizar
  R.rect(64, 96, 73, 102, G_K); R.rect(65, 97, 72, 102, G_LAD[3]); R.rect(65, 97, 66, 102, G_LAD[5]); R.rect(63, 95, 74, 96, G_LAD[4]); for (const [x, y, q] of [[65, 90, 0], [69, 87, 1], [73, 91, 0], [67, 93, 2], [71, 93, 2]]) { R.linea(69, 95, x, y, C.verdeS); if (q < 2) { R.disco(x + 0.5, y + 0.5, 1.8, hex('#d84a58')); R.pset(x, y, hex('#f8a0a0')); } else R.disco(x, y, 1.5, C.verde); }
  // el estante de las copas a medio hacer (dibujos de muestra clavados debajo)
  R.rect(112, 72, 200, 75, M[4]); R.rect(112, 72, 200, 72, M[6]); R.rect(112, 76, 200, 76, G_K); for (const x of [118, 194]) R.poligono([[x, 76], [x + 4, 76], [x, 84]], M[2]); for (let x = 113; x < 200; x++) for (let y = 77; y < 80; y++) g_tinta(R, x, y, G_K, 0.4 - (y - 77) * 0.12);
  g_copa(R, 122, 71, 0, { mitad: true }); g_copa(R, 138, 71, 0, { plata: true }); g_copa(R, 154, 71, 0, { mitad: true, plata: true }); g_copa(R, 170, 71, 0); g_copa(R, 187, 71, 0, { mitad: true });
  // la tabla de los martillitos, las tenazas y las limas
  R.rect(114, 86, 200, 88, M[3]); R.rect(114, 86, 200, 86, M[5]); R.rect(114, 89, 200, 89, G_K); const HI = g_r('#2e3240', '#5c6478', '#98a2b4', '#d4dce8');
  for (let k = 0; k < 11; k++) { const x = 118 + k * 7.7 | 0, L = [13, 16, 11, 15, 12, 17, 13, 15, 11, 16, 13][k]; if (k % 4 === 3) { R.linea(x - 1, 90, x - 2, 90 + L, HI[1]); R.linea(x + 1, 90, x + 2, 90 + L, HI[2]); R.rect(x - 1, 89, x + 1, 91, HI[2]); R.pset(x, 90, G_K); } else if (k % 4 === 2) { R.rect(x, 90, x, 90 + L, HI[2]); R.rect(x + 1, 90, x + 1, 90 + L, HI[0]); R.rect(x - 1, 88, x + 2, 92, M[5]); } else { R.rect(x, 90, x + 1, 90 + L, M[5]); R.rect(x + 1, 90, x + 1, 90 + L, M[2]); R.rect(x - 3, 91, x + 3, 94, G_K); R.rect(x - 2, 92, x + 3, 93, HI[2]); R.rect(x - 2, 92, x + 2, 92, HI[3]); R.pset(x + 3, 93, HI[1]); } for (let y = 91; y < 90 + L; y += 1) g_tinta(R, x + 4, y + 1, G_K, 0.18); }
  for (const [x, y, k] of [[128, 112, 0], [150, 110, 1], [176, 113, 2]]) { R.rect(x, y, x + 13, y + 15, hex('#e4d4ac')); R.rect(x, y + 15, x + 13, y + 15, hex('#a89468')); R.pset(x + 7, y, C.rojo); const K = hex('#6a4a34'); if (k === 0) { R.linea(x + 3, y + 3, x + 5, y + 8, K); R.linea(x + 11, y + 3, x + 9, y + 8, K); R.linea(x + 3, y + 3, x + 11, y + 3, K); R.linea(x + 7, y + 8, x + 7, y + 11, K); R.linea(x + 4, y + 12, x + 10, y + 12, K); } else if (k === 1) { for (let a = 0; a < 6.3; a += 0.25) R.pset(Math.round(x + 7 + Math.cos(a) * 4), Math.round(y + 7 + Math.sin(a) * 4), K); R.disco(x + 7, y + 7, 1.6, K); } else { R.poligono([[x + 5, y + 3], [x + 9, y + 3], [x + 8, y + 5], [x + 11, y + 8], [x + 9, y + 12], [x + 5, y + 12], [x + 3, y + 8], [x + 6, y + 5]], K); R.rect(x + 5, y + 8, x + 9, y + 8, hex('#c89030')); R.linea(x + 11, y + 5, x + 11, y + 7, K); R.linea(x + 9, y + 4, x + 11, y + 5, K); } }
  // el hornito de ladrillo con su campana, la boca, la repisa con crisoles y el gancho de las tenazas
  const lad = (x, y) => { const f = Math.floor(y / 5), X = x + (f & 1) * 5; let v = 2.6 + (h(Math.floor(X / 10), f, 821) - 0.5) * 1.6 + (h(x, y, 822) - 0.5) * 0.6 + (x < 232 ? 0.5 : x > 268 ? -0.8 : 0); if (y % 5 === 0 || X % 10 === 0) v = 0.7; else if (y % 5 === 1) v += 0.5; return g_tono(G_LAD, v, x, y); };
  R.poligono([[236, 28], [266, 28], [284, 92], [218, 92]], (x, y) => z_mez(lad(x, y), G_K, g_lim((60 - y) / 60) * 0.45)); R.linea(236, 28, 218, 92, G_K); R.linea(266, 28, 284, 92, G_K); R.rect(212, 92, 290, 96, M[3]); R.rect(212, 92, 290, 92, M[5]); R.rect(212, 97, 290, 97, G_K);
  for (let y = 98; y < 160; y++) for (let x = 218; x <= 284; x++) R.pset(x, y, x === 218 || x === 284 ? G_K : lad(x, y)); for (let y = 97; y < 104; y++) for (let x = 219; x < 284; x++) g_tinta(R, x, y, G_K, 0.6 - (y - 97) * 0.08);
  for (let y = 104; y <= 132; y++) for (let x = 232; x <= 270; x++) { const d = y < 122 ? Math.hypot((x - 251) / 19, (y - 122) / 18) : Math.abs(x - 251) / 19; if (d < 1) R.pset(x, y, d > 0.86 ? G_LAD[0] : hex('#2a0c08')); else if (d < 1.12) R.pset(x, y, Math.floor(Math.atan2(y - 122, x - 251) * 5) % 2 ? G_LAD[4] : G_LAD[2]); }
  R.rect(226, 133, 276, 136, hex('#6a5a56')); R.rect(226, 133, 276, 133, hex('#a08c80')); R.rect(226, 137, 276, 137, G_K); for (let x = 240; x < 262; x += 1) for (let y = 142; y < 152; y++) R.pset(x, y, y === 142 || x === 240 ? G_K : hex('#1e1214'));
  for (const [x, c] of [[219, 0], [230, 1], [272, 0], [282, 1]]) { R.poligono([[x - 4, 84], [x + 5, 84], [x + 3, 92], [x - 2, 92]], c ? hex('#8a7a70') : hex('#6a4a3a')); R.rect(x - 4, 83, x + 4, 84, c ? hex('#c0b0a4') : hex('#9a705a')); }
  R.rect(288, 54, 317, 56, M[3]); R.rect(288, 54, 317, 54, M[5]); R.rect(288, 57, 317, 57, G_K); for (const x of [293, 303, 313]) { R.rect(x, 57, x, 59, HI[2]); }
  for (const [x, c, r] of [[293, C.oroL, 5], [303, HI[3], 6]]) for (let a = 0; a < 6.283; a += 0.05) for (let d = 0; d < 3; d++) R.pset(Math.round(x + Math.cos(a) * (r - d) + 0.2), Math.round(60 + r + Math.sin(a) * (r - d)), d === 1 ? c : z_mez(c, G_K, 0.4 + 0.2 * Math.sin(a)));
  R.poligono([[309, 60], [317, 60], [318, 74], [318, 92], [306, 92], [307, 74]], (x, y) => g_tono(g_r('#3a1e14', '#5a3020', '#7e4a2e', '#a06a44'), 1.8 + Math.sin(x * 0.9) * 0.8, x, y)); R.linea(306, 92, 318, 92, G_K); R.linea(306, 74, 306, 92, G_K); R.linea(309, 60, 306, 74, G_K); R.linea(309, 60, 313, 57, M[4]);
  for (let j = -7; j <= 7; j++) for (let i = -8; i <= 8; i++) { const d = Math.hypot(i / 8, j / 7); if (d < 1) R.pset(296 + i, 92 + j, d > 0.8 ? M[i + j < 0 ? 5 : 3] : (i + j) % 2 ? hex('#b8a070') : hex('#6a5a44')); else if (d < 1.12) R.pset(296 + i, 92 + j, G_K); }
  // el suelo de tablas anchas, con nudos, clavos, limaduras y la luz de la ventana
  for (let y = YP; y < 180; y++) for (let x = 0; x < 320; x++) { const k = (y - 84) / 96, X = (x - 150) / k + 600, q = Math.floor(X / 26), u = X / 26 - q; let v = 3 + (h(q, 1, 831) - 0.5) * 1.3 + (g_ruido(X / 3, y / 16 + q * 9, 832) - 0.5) * 1.7 - (y < YP + 3 ? 1.6 : 0); if (u * 26 * k < 1) v = 0.4; else if (u * 26 * k < 2) v += 0.7; const lz = x - (y - YP) * 0.9; if (lz > 66 && lz < 104 && y > 142 && y < 172) v += (lz > 84 && lz < 87) ? 0.2 : 1.4; if (Math.hypot(x - 251, (y - 164) * 1.6) < 46) v += 0.7 * (1 - Math.hypot(x - 251, (y - 164) * 1.6) / 46); if (y > 172 && h(q, 3, 833) > 0.6 && Math.abs(u - 0.5) < 0.04) v = 5; R.pset(x, y, g_tono(M, v, x, y)); }
  for (let k = 0; k < 70; k++) R.pset(92 + Math.floor(h(k, 1, 834) * 100), 166 + Math.floor(h(k, 2, 834) * 12), k % 3 ? C.oroS : C.oroL);
  for (let y = YP - 4; y < YP; y++) for (let x = 0; x < 218; x++) R.pset(x, y, g_tono(M, y === YP - 4 ? 4.4 : 2, x, y));
  // el tajo con el yunque de bigornia, el cubo de agua y el cesto del carbón
  for (let y = 146; y <= 170; y++) for (let x = 18; x <= 44; x++) { const u = (x - 31) / 13.5; if (Math.abs(u) > 1) continue; const Y = y - Math.sqrt(1 - u * u) * 3 + 2; if (y > 168 + Math.sqrt(1 - u * u) * 2) continue; R.pset(x, y, Math.abs(u) > 0.93 ? G_K : y < 150 ? g_tono(M, 5 - (Math.hypot(u * 13, (y - 148) * 3) % 4 < 1 ? 1.2 : 0), x, y) : g_tono(M, 3 - u * 1.6 + (g_ruido(x * 0.8, Y / 9, 835) - 0.5) * 2, x, y)); } R.rect(18, 171, 45, 171, G_K); R.rect(18, 160, 44, 161, HI[1]); R.rect(18, 160, 30, 160, HI[2]);
  R.sprite(['kkkkkkkkkkkkkkkkkkk....', 'kwwwwwwwwwwwwwwwwwwkkk.', '.kmmmmmmmmmmmmmmmmmmmwk', '..kkkmmmmmmmmmmmmkkkkk.', '.....kkmmmmmmmkkk......', '.......kmmmmmk.........', '......kmmmmmmmk........', '....kkddddddddddkk.....'], 21, 139, { k: G_K, w: HI[3], m: HI[2], d: HI[1] });
  R.poligono([[52, 156], [70, 156], [68, 172], [54, 172]], (x, y) => ((y === 160 || y === 168) ? HI[1] : g_tono(M, 4.4 - (x - 52) * 0.14 - (x % 4 === 0 ? 1 : 0), x, y))); R.rect(53, 156, 69, 158, hex('#3a5a70')); R.rect(55, 157, 62, 157, hex('#8ab4c8')); R.linea(51, 156, 53, 172, G_K); R.linea(71, 156, 69, 172, G_K); R.rect(54, 173, 68, 173, G_K); R.rect(51, 155, 71, 155, G_K);
  for (let y = 154; y <= 174; y++) for (let x = 292; x <= 316; x++) { const w = 12 - Math.max(0, y - 160) * 0.16, u = (x - 304) / w; if (Math.abs(u) > 1) continue; if (y < 160) { if (h(x >> 1, y >> 1, 836) > 0.2 + Math.abs(u) * 0.6 - (y - 154) * 0.12) R.pset(x, y, h(x, y, 837) > 0.86 ? hex('#6a6470') : hex('#241c26')); } else R.pset(x, y, Math.abs(u) > 0.92 ? G_K : g_tono(M, 4.2 - u * 1.4 + (((x >> 1) + (y >> 1)) & 1 ? 0.7 : -0.7), x, y)); } R.rect(293, 160, 315, 160, M[6]); R.rect(294, 175, 314, 175, G_K);
  // el cajón donde se sube el niño
  R.rect(190, 150, 216, 167, G_K); for (let y = 151; y <= 166; y++) for (let x = 191; x <= 215; x++) R.pset(x, y, y < 154 ? g_tono(M, 5.4 - (y === 153 ? 1.4 : 0), x, y) : g_tono(M, (y - 154) % 6 === 5 ? 0.6 : 3.4 + (g_ruido(x / 7, y, 838) - 0.5) * 1.8 - (x > 210 ? 0.8 : 0), x, y)); for (const x of [193, 213]) for (const y of [157, 163]) R.pset(x, y, HI[2]); for (let x = 190; x < 220; x++) g_tinta(R, x, 168, G_K, 0.5);
}

// g_fuego: llamas en una boca de horno, de brasa a blanco
function g_fuego(R, x0, x1, yb, al, t, k = 0) { for (let x = x0; x <= x1; x++) { const u = (x - x0) / (x1 - x0), f = Math.sin(u * Math.PI), a = al * f * (0.45 + 0.75 * g_ruido(x / 3.4 + k, t * 3.2, 841)) + 1; for (let j = 0; j < a; j++) { const q = j / a + (g_ruido(x / 2.5, j / 3 - t * 9, 842) - 0.5) * 0.4; R.pset(x, yb - j, q < 0.28 ? C.fuegoL : q < 0.6 ? C.fuego : q < 0.86 ? hex('#e8602a') : C.brasa); } } }

function g_taller(R, t, o) {
  // la calle por la hoja abierta: el cielo, las nubes, los tejados, el humo y las palomas; todo recortado a su hueco
  const [a, b, c, d] = G_VT; R.recorte(G_VT); for (let y = b; y <= d; y++) for (let x = a; x <= c; x++) R.pset(x, y, g_tono(g_r('#6ab0dc', '#8cc6e6', '#b4def0', '#dcf0f0'), (y - b) / 16 + (g_ruido(x / 9, y / 4, 843) - 0.5), x, y)); for (const [x, y, w, k, v] of [[70, 50, 20, 1, 1.1], [96, 56, 14, 2, 0.6], [50, 46, 26, 3, 1.7]]) g_nube(R, a - 14 + ((x - a + 14 + t * v) % 62), y, w, k, g_r('#a8c4d8', '#d0e2ea', '#eef6f6', '#ffffff'), d);
  g_pega(R, g_capa(R, 'tejados', () => g_tejados(R), true)); R.recorte(G_VT);
  for (const [x, y, k] of [[72, 73, 0], [89, 80, 1]]) for (let i = 0; i < 9; i++) { const q = (t * 0.26 + i / 9 + k * 0.4) % 1; R.disco(x + q * 9 + Math.sin(t + i) * 0.8, y - q * 20, 0.8 + q * 2, (X, Y) => z_mez(R.pget(X, Y), hex('#f0ece4'), 0.55 * (1 - q))); }
  for (let k = 0; k < 4; k++) { const x = Math.round(a - 6 + ((t * 7 + k * 5) % 52)), y = Math.round(47 + Math.sin(t * 1.4 + k) * 3 + k * 2), w = Math.sin(t * 11 + k) > 0 ? 1 : -1; R.pset(x, y, hex('#4a4a5e')); R.pset(x - 1, y - w, hex('#5a5a6e')); R.pset(x + 1, y - w, hex('#5a5a6e')); } R.recorte(null);
  g_pega(R, g_capa(R, 'taller', () => g_tallerFijo(R), true));
  // la lumbre: las llamas, el crisol al rojo, las chispas y el resplandor que sube y baja con el fuelle
  const s = (Math.sin(t * 2.2) + 1) / 2, fl = 0.72 + 0.28 * s + 0.08 * Math.sin(t * 13); R.recorte([234, 105, 268, 132]); g_fuego(R, 234, 268, 132, 15 + s * 8, t); for (let x = 235; x < 268; x++) for (let y = 129; y <= 132; y++) R.pset(x, y, h(x >> 1, y >> 1, 845 + (Math.floor(t * 3 + x * 0.1) % 5)) > 0.45 ? C.fuego : C.brasa); R.recorte(null);
  R.poligono([[244, 120], [259, 120], [256, 131], [247, 131]], (x, y) => z_mez(hex('#8a4a34'), C.fuego, 0.25 + 0.3 * s + (x < 249 ? 0.15 : 0))); R.rect(243, 118, 260, 120, G_K); R.rect(244, 119, 259, 119, C.fuegoL); R.rect(246, 118, 257, 118, C.oroL);
  g_brillo(R, 251, 124, 78, 58, C.fuego, 0.34 * fl, 1.5);
  for (let k = 0; k < 16; k++) { const q = (t * (0.5 + h(k, 1, 846) * 0.5) + h(k, 2, 846)) % 1, x = 251 + (h(k, 3, 846) - 0.5) * 22 + Math.sin(t * 3 + k) * 3 * q, y = 116 - q * 40; if (q < 0.9) R.pset(Math.round(x), Math.round(y), q < 0.4 ? C.fuegoL : q < 0.7 ? C.fuego : C.brasa); }
  // el fuelle de cuero, que se abre y se cierra, con su palanca
  { const al = Math.round(5 + s * 8), y = 128, x = 288; for (let i = 0; i < 24; i++) { const w = Math.round(al * (0.3 + 0.7 * i / 23)); for (let j = -w; j <= 3; j++) R.pset(x + i, y + j, j === -w || j === 3 ? G_K : j === -w + 1 || j === 2 ? G_MAD[5] : (j + w) % 3 === 0 ? hex('#3a1c14') : hex('#8a4a30')); } R.rect(283, y - 1, 288, y + 1, G_K); R.rect(283, y, 288, y, hex('#98a2b4')); R.linea(311, y - al, 317, y - al - 7, G_MAD[4]); R.rect(296, y + 4, 298, 153, G_MAD[2]); R.rect(296, y + 4, 296, 153, G_MAD[4]); R.rect(306, y + 4, 308, 153, G_MAD[2]); R.rect(306, y + 4, 306, 153, G_MAD[4]); }
  // la luz de la ventana sobre el banco, el gato al calor y el brillo que corre por las copas
  g_haces(R, t, [[60, 92, 44, 99]], hex('#fff2c8'), 0.22, 0.9, 170);
  for (let k = 0; k < 5; k++) { const x = [122, 138, 154, 170, 187][k], q = (t * 0.3 + k * 0.23) % 1; if (q < 0.16) { const L = Math.round(Math.sin(q / 0.16 * Math.PI) * 2.6); for (let i = -L; i <= L; i++) { R.pset(x - 2 + i, 61, C.calL); R.pset(x - 2, 61 + i, C.calL); } } }
  g_gatoOvillo(R, 262, 168, t);
  g_recuerda(R);
  return { suelo: 158, libre: [70, 214], banco: [84, 149, 188, 175], cajon: { x: 196, suelo: 150 }, padre: { x: 114, suelo: 157 }, copa: [146, 129], horno: [234, 104, 268, 132], ventana: G_VT };
}

// g_gatoOvillo: un gato hecho un ovillo junto al fuego: respira, mueve la oreja y la punta de la cola
function g_gatoOvillo(R, x, y, t) { const r = Math.sin(t * 1.6) > 0.2 ? 1 : 0, D = { k: G_K, G: hex('#c87a38'), g: hex('#9a5424'), w: hex('#f6e4c4') }; R.rect(x + 1, y + 1, x + 18, y + 1, z_mez(R.pget(x + 9, y + 1), G_K, 0.45)); R.sprite(['.....kkkkkkk.......', '...kkGGgGGgGkk.....', '..kGGgGGgGGgGGkk.kk', '.kGGgGGgGGgGGGGkkGk', '.kGGGGGGGGGGkkGGGGk', 'kGGGGGGGGGGkGGGGkGk', 'kGgkkkkkkkGkGGGGGwk', '.kGGGGGGGgkkkGGGkk.', '..kkkkkkkkk..kkk...'].slice(r ? 0 : 0), x, y - 8, D); if (r) R.rect(x + 5, y - 9, x + 11, y - 9, G_K); if (t % 2.9 < 0.2) R.pset(x + 17, y - 7, D.G); const c = Math.round(Math.sin(t * 1.9)); R.pset(x + 9, y - 1 + (c > 0 ? 0 : 1), D.w); }

// el banco del orfebre, delante: el tablero con su media luna, el mandil de cuero que recoge las limaduras, el tas, los buriles, la balanza y la vela
function g_bancoFijo(R) {
  const M = G_MAD, x0 = 84, x1 = 188, ya = 149, HI = g_r('#2e3240', '#5c6478', '#98a2b4', '#d4dce8'), luna = (x) => (Math.abs(x - 136) < 25 ? Math.sqrt(625 - (x - 136) ** 2) * 0.2 : 0);
  for (const [a, b] of [[88, 93], [179, 184]]) { R.rect(a - 1, 155, b + 1, 175, G_K); for (let y = 156; y <= 174; y++) for (let x = a; x <= b; x++) R.pset(x, y, g_tono(M, 3.6 - (x - a) * 0.4 + (g_ruido(x, y / 7, 851) - 0.5) * 1.4, x, y)); } for (let x = 86; x < 190; x++) g_tinta(R, x, 176, G_K, 0.5);
  R.rect(94, 167, 178, 170, M[2]); R.rect(94, 167, 178, 167, M[4]); R.rect(94, 171, 178, 171, G_K);
  // el mandil de cuero, clavado al borde, con pliegues y polvo de oro
  for (let x = 108; x <= 164; x++) { const u = (x - 136) / 28, fondo = 156 + Math.sqrt(1 - u * u * 0.98) * 16; for (let y = 155; y <= fondo; y++) R.pset(x, y, y > fondo - 1 || Math.abs(u) > 0.97 ? G_K : g_tono(g_r('#3a1e14', '#5a3020', '#7e4a2e', '#a06a44', '#c08c60'), 2.4 + Math.sin(x * 0.42 + (y - 155) * u * 0.12) * 1 - (y - 155) * 0.06, x, y)); if (x % 5 === 0) R.pset(x, 156, C.oroL); }
  for (let k = 0; k < 26; k++) { const x = 122 + Math.floor(h(k, 1, 852) * 30), y = 164 + Math.floor(h(k, 2, 852) * 6); R.pset(x, y, k % 3 ? C.oro : C.oroLL); }
  // el tablero
  for (let x = x0; x <= x1; x++) { const L = luna(x), z = 154 - L; for (let y = ya; y <= z + 2; y++) R.pset(x, y, y === ya ? M[6] : y > z ? (y > z + 1 ? G_K : M[1]) : g_tono(M, 4.4 + (g_ruido(x / 8, y * 1.2, 853) - 0.5) * 1.8, x, y)); } R.rect(x0 - 1, ya, x0 - 1, 156, G_K); R.rect(x1 + 1, ya, x1 + 1, 156, G_K); for (const [x, w] of [[98, 5], [172, 7], [112, 3]]) for (let i = 0; i < w; i++) R.pset(x + i, 152, M[1]);
  // a la izquierda: la vela, el tas con su martillo y el bote de los buriles
  R.rect(88, 141, 91, 148, C.algodonS); R.rect(88, 141, 89, 148, C.algodon); R.rect(86, 148, 93, 149, HI[1]); R.rect(86, 148, 93, 148, HI[2]);
  R.sprite(['kkkkkkkkkkk', 'kwwwwwwwwwk', '.kkmmmmmkk.', '...kmmmk...', '..kmmmmmk..', '.kkkkkkkkk.'], 97, 144, { k: G_K, w: HI[3], m: HI[2] });
  // a la derecha: el bote, la balanza de platillos y la copa a medias
  for (const [i, c] of [[0, 5], [2, 7], [4, 6], [6, 8]]) { R.rect(154 + i, 143 - c, 154 + i, 143, M[5]); R.pset(154 + i, 142 - c, HI[3]); } R.rect(152, 142, 162, 149, G_K); R.rect(153, 143, 161, 148, G_LAD[3]); R.rect(153, 143, 154, 148, G_LAD[5]); R.rect(153, 145, 161, 145, G_LAD[1]);
}

function g_tallerDelante(R, t, o) {
  const br = o.brilla ?? 0, [cx, cy] = o.copa ?? [146, 129]; if (br > 0) { g_alumbra(R, cx, cy - 9, 70, C.oroL, 0.36 * br); const B = R.buf, X = cx, Y = cy - 9;   // el resplandor va en la pared y no borra las caras
    for (let y = Math.max(0, Y - 52); y < Y + 34; y++) for (let x = X - 58; x <= X + 58; x++) { const i = y * 320 + x; if (B[i] !== g_antes[i]) continue; const dx = x - X, dy = y - Y, d = Math.hypot(dx, dy) / 56; if (d >= 1) continue; const an = Math.atan2(dy, dx), ra = Math.pow(Math.max(0, Math.cos(an * 6 + t * 0.7)), 6) * (d > 0.16 ? 1 : 0); g_tinta(R, x, y, C.oroLL, br * ((1 - d) ** 1.6 * 0.72 + ra * (1 - d) * 0.42)); } }
  g_pega(R, g_capa(R, 'taller-banco', () => g_bancoFijo(R), true));
  // la llama, la balanza que se mece y las limaduras que caen
  { const q = Math.sin(t * 7) > 0 ? 1 : 0; g_brillo(R, 90, 137, 20, 18, C.fuegoL, 0.3 + 0.05 * Math.sin(t * 11), 1.2); R.pset(89, 140, G_K); R.rect(89, 137, 90, 139, C.fuego); R.pset(89 + q, 136, C.fuegoL); R.pset(89, 138, C.calL); }
  { const a = Math.sin(t * 0.9) * 1.6, x = 175, y = 134; R.rect(x, y, x, 148, C.oroS); R.rect(x - 3, 148, x + 3, 149, C.oroS); R.linea(x - 8, y + a, x + 8, y - a, C.oroL); for (const d of [-1, 1]) { const Y = Math.round(y - d * a), X = x + d * 8; R.linea(X, Y, X - 2, Y + 7, hex('#c8b080')); R.linea(X, Y, X + 2, Y + 7, hex('#c8b080')); R.rect(X - 3, Y + 8, X + 3, Y + 8, C.oro); R.rect(X - 2, Y + 9, X + 2, Y + 9, C.oroS); if (d > 0) R.rect(X - 1, Y + 6, X, Y + 7, C.oroL); } }
  for (let k = 0; k < 7; k++) { const q = (t * 0.8 + k / 7) % 1; R.pset(Math.round(130 + h(k, Math.floor(t * 0.8 + k / 7), 855) * 14), Math.round(152 + q * q * 14), q < 0.5 ? C.oroLL : C.oro); }
  if (br > 0) { g_copa(R, cx, cy, t, { luz: br, sinHalo: true }); g_brillo(R, 136, 152, 50, 14, C.oroL, 0.34 * br, 1); }
}

// — 'barco': la nao del rey de perfil, con la proa a la derecha —
const G_MAR = g_r('#0b2850', '#113a6c', '#184f88', '#2166a2', '#3283bc', '#54a4d0', '#8ccae2', '#c8e8ee', '#f6fdfa'), G_CIE = g_r('#2a70b8', '#3c8acc', '#58a2da', '#7cbae6', '#a4d2f0', '#cae6f4', '#eaf4ec'), G_NUB = g_r('#8aa8cc', '#b8cee4', '#e2ecf4', '#ffffff');

const G_CAS = g_r('#1c100e', '#321c14', '#4e2c1c', '#6e4226', '#925e36', '#b67e4c', '#d6a46c'), G_LON = g_r('#5a4a3c', '#80705a', '#a8967a', '#ccbc9a', '#eadfc0'), G_VEL = g_r('#9a8a74', '#c0b094', '#dccfb2', '#f0e6cc', '#fffaec');

const G_AGUAN = 142, G_XN = 165;   // la flotación y el eje del cabeceo

// g_cabeceo: cuánto sube la nao y cuánto se inclina en el instante t
const g_cabeceo = (t) => ({ dy: Math.sin(t * 1.15) * 2.3, a: Math.sin(t * 1.15 + 1.1) * 0.024 });

// g_nave: copia una capa de la nao con su cabeceo (cada píxel de pantalla busca el suyo); y0–y1, solo esas filas de la capa
function g_nave(R, S, t, y0 = 0, y1 = 179) { const { dy, a } = g_cabeceo(t), B = R.buf; for (let Y = 0; Y < 180; Y++) for (let X = 0; X < 320; X++) { const x = Math.round(X + (Y - G_AGUAN) * a), y = Math.round(Y - dy - (X - G_XN) * a); if (x < 0 || x > 319 || y < y0 || y > y1) continue; const c = S[y * 320 + x]; if (c !== G_NADA) B[Y * 320 + X] = c; } }

// g_enNave: dónde cae en la pantalla el punto (x, y) de la nao
const g_enNave = (t, x, y) => { const { dy, a } = g_cabeceo(t), X = x - (y - G_AGUAN) * a; return [Math.round(X), Math.round(y + dy + (X - G_XN) * a)]; };

// g_borda: el alto de la regala en cada x (popa alta, combés bajo, castillo de proa)
const g_borda = (x) => (x < 85 ? 87 - (85 - x) * 0.12 : x < 112 ? 95 : x < 231 ? 105 - ((x - 170) / 60) ** 2 * 1.6 : 95 - (x - 231) * 0.16);

// el casco (lo que va por delante de la gente de cubierta)
function g_cascoFijo(R) {
  const P = G_CAS, izq = (y) => 57 + Math.max(0, y - 92) * 0.07 + Math.max(0, y - 130) * 0.4, der = (y) => 266 - Math.max(0, y - 98) ** 1.35 * 0.115;
  for (let y = 84; y < 156; y++) for (let x = 54; x < 275; x++) { const yb = Math.round(g_borda(x)); if (y < yb || x < izq(y) || x > der(y)) continue; const r = y - yb, a = 7 * ((x - 160) / 105) ** 2, q = y + a, tr = Math.floor(q / 4);
    let v = 3.5 - (y - 104) * 0.03 + (h(Math.floor((x + tr * 17) / 23), tr, 861) - 0.5) * 0.9 + (g_ruido(x / 12, q * 1.3, 862) - 0.5) * 1.3 - g_lim((x - 236) / 34) * 0.9 - g_lim((66 - x) / 12) * 0.5; if (q % 4 < 1) v -= 1.3; if ((x + tr * 17) % 23 === 0) v -= 1; if (((x + tr * 17) % 23 === 2 || (x + tr * 17) % 23 === 21) && q % 4 >= 2 && q % 4 < 3) v -= 0.9;
    const cinta = [15, 26, 36].some((c) => Math.abs(q - 104 - c) < 1.6); if (cinta) v = q % 11 < 1 ? 1 : 1.5 + ((q - 104) % 11 < 4 ? 0.8 : -0.2); if (r === 0) v = 6; else if (r === 1) v = 4.6; else if (r === 2) v = 0.4;
    if (y > 137) v -= 1.2 + (y - 137) * 0.1; let c = g_tono(P, v, x, y); if (x < izq(y) + 1 || x > der(y) - 1) c = G_K; R.pset(x, y, c); }
  // la faja pintada de los castillos: dientes rojos y crema con filo de oro
  for (let x = 59; x < 262; x++) { if (x > 111 && x < 231) continue; const yb = Math.round(g_borda(x)); for (let j = 4; j < 10; j++) { const u = (x + 600) % 8, d = Math.abs(u - 4) < (j - 4) * 0.8; R.pset(x, yb + j, j === 4 || j === 9 ? C.oro : d ? hex('#ecdcb4') : hex('#a8302e')); } R.pset(x, yb + 10, P[0]); }
  // las portas con su cuarterón rojo y la boca de la lombarda; los imbornales y los cabos que escurren
  for (const x of [124, 150, 188, 212]) { R.rect(x - 4, 120, x + 4, 126, G_K); R.rect(x - 3, 121, x + 3, 125, hex('#1a1016')); R.rect(x - 4, 116, x + 4, 119, hex('#8e2a28')); R.rect(x - 4, 116, x + 4, 116, hex('#d0584a')); R.disco(x + 0.5, 123.5, 2.2, hex('#4a4a58')); R.pset(x - 1, 122, hex('#a0a4b4')); R.disco(x + 0.5, 123.5, 0.9, G_K); }
  for (const x of [118, 138, 170, 200, 226]) for (let j = 0; j < 9; j++) if (h(x, j, 863) > 0.3) g_tinta(R, x, 112 + j, G_K, 0.35);
  // las ventanitas de la popa y su galería, el timón, el ancla y la serviola
  for (const x of [62, 70, 78]) { R.rect(x, 101, x + 5, 109, G_K); R.rect(x + 1, 102, x + 4, 108, hex('#f0b850')); R.rect(x + 1, 102, x + 2, 104, hex('#ffe8a0')); R.rect(x + 1, 105, x + 4, 105, P[1]); } R.rect(58, 111, 86, 113, P[5]); R.rect(58, 114, 86, 114, G_K); for (let x = 59; x < 86; x += 3) R.pset(x, 112, P[2]);
  R.poligono([[52, 116], [58, 114], [61, 152], [54, 154]], (x, y) => g_tono(P, 2.6 + (x < 55 ? 1 : 0) - (y > 137 ? 1 : 0), x, y)); R.linea(51, 116, 53, 154, G_K);
  R.linea(243, 104, 246, 98, P[5]); R.linea(244, 104, 247, 98, P[1]); const HI = [hex('#23262f'), hex('#5a6272'), hex('#9aa4b4')]; R.linea(246, 100, 246, 119, HI[1]); R.linea(247, 100, 247, 119, HI[0]); R.rect(241, 102, 252, 103, P[1]); R.rect(241, 102, 252, 102, P[4]); for (const d of [-1, 1]) { R.linea(246, 120, 246 + d * 6, 114, HI[1]); R.linea(246, 121, 246 + d * 6, 115, HI[0]); R.pset(246 + d * 6, 112, HI[2]); R.pset(246 + d * 5, 114, HI[2]); } R.disco(246.5, 99, 1.8, HI[1]);
  // el tajamar con su mascarón: un león de oro sin escudo
  R.poligono([[258, 98], [274, 91], [277, 94], [262, 110]], (x, y) => g_tono(P, 3.6 - (y - 92) * 0.12, x, y)); R.linea(258, 97, 275, 90, G_K); R.linea(277, 95, 262, 111, G_K); R.disco(276, 91, 3.6, G_K); R.disco(276, 91, 2.8, C.oro); R.pset(275, 89, C.oroLL); R.pset(277, 91, G_K); R.pset(274, 93, C.oroS); R.pset(278, 93, C.oroSS);
  for (let k = 0; k < 90; k++) { const x = 64 + Math.floor(h(k, 1, 864) * 186), y = 138 + Math.floor(h(k, 2, 864) ** 1.4 * 8); if (x > izq(y) + 2 && x < der(y) - 2) R.pset(x, y, k % 3 ? hex('#4a5a4a') : hex('#a8b098')); }
}

// lo que va por detrás de la gente: la cubierta, la borda del otro lado, los castillos, los palos y la jarcia
function g_naoFijo(R) {
  const P = G_CAS, jar = hex('#3a2a22'), jl = hex('#7a6248');
  for (let x = 110; x < 234; x++) { const y0 = Math.round(g_borda(x)) - 4; for (let y = y0; y < 118; y++) { const r = y - y0; let v = r === 0 ? 5.4 : r === 1 ? 3 : y < 108 ? 1.9 + ((x % 8) < 1 ? 1.2 : 0) + (r % 3 === 0 ? -0.5 : 0) : 4.2 + ((x + 200 - y) % 7 === 0 ? -1.2 : 0); R.pset(x, y, g_tono(P, v + (g_ruido(x / 6, y, 871) - 0.5) * 0.7, x, y)); } }
  // el alcázar y el castillo de proa: paredes con su puerta, la escala, la barandilla de balaustres
  for (let y = 88; y < 116; y++) for (let x = 84; x < 113; x++) R.pset(x, y, g_tono(P, 2.6 + (x % 6 === 0 ? -1.2 : 0) + (g_ruido(x, y / 6, 872) - 0.5), x, y)); R.rect(100, 97, 108, 115, G_K); R.rect(101, 98, 107, 115, P[1]); R.pset(106, 107, C.oroL); R.rect(110, 95, 113, 115, P[1]); R.rect(110, 95, 111, 115, P[4]);
  for (let y = 96; y < 116; y++) for (let x = 229; x < 262; x++) R.pset(x, y, g_tono(P, 2.4 + (x % 6 === 0 ? -1.2 : 0), x, y)); R.rect(234, 99, 241, 114, G_K); R.rect(235, 100, 240, 114, P[1]);
  const baranda = (x0, x1, y) => { R.rect(x0, y - 7, x1, y - 6, P[5]); R.rect(x0, y - 6, x1, y - 6, P[2]); for (let x = x0; x <= x1; x += 4) { R.rect(x, y - 5, x, y, P[4]); R.pset(x + 1, y - 3, P[1]); } }; baranda(60, 84, 86); baranda(86, 112, 94); baranda(232, 262, 93);
  // la escotilla donde va el sol, con su cuna de maderos
  R.rect(146, 107, 191, 116, P[1]); R.rect(146, 107, 191, 108, P[5]); R.poligono([[150, 107], [156, 107], [160, 96], [156, 96]], P[3]); R.poligono([[186, 107], [180, 107], [176, 96], [180, 96]], P[2]);
  // los palos, con sus zunchos, la cofa y las vergas; el bauprés
  const palo = (x, y0, y1, w) => { for (let y = y0; y <= y1; y++) for (let i = 0; i < w; i++) R.pset(x + i, y, i === 0 || i === w - 1 ? (i ? P[0] : P[3]) : (y % 9 === 0 ? P[1] : i === 1 ? P[5] : P[4])); }; palo(82, 16, 90, 4); palo(141, 12, 116, 5); palo(219, 20, 100, 4);
  for (const [x, y, w] of [[143, 19, 9], [221, 27, 6]]) { for (let j = 0; j < 6; j++) for (let i = -w + (j >> 1); i <= w - (j >> 1); i++) R.pset(x + i, y + j, j === 0 ? P[5] : j === 5 ? G_K : i % 3 === 0 ? P[1] : P[3]); }
  R.poligono([[258, 96], [262, 91], [306, 68], [307, 70]], (x, y) => g_tono(P, 4.4 - (y - 68 - (306 - x) * 0.52) * 0.8, x, y)); R.linea(262, 90, 306, 67, G_K);
  // la jarcia: los obenques con sus flechastes y los estays
  const ob = (xm, ym, xs, yb) => { for (const x of xs) R.linea(xm, ym, x, yb, jar); for (let y = ym + 12; y < yb; y += 5) { const f = (y - ym) / (yb - ym); R.linea(xm + (xs[0] - xm) * f, y, xm + (xs[xs.length - 1] - xm) * f, y, jl); } };
  ob(142, 24, [122, 127, 132, 137], 104); ob(144, 24, [196, 202, 208], 104); ob(220, 32, [234, 240, 246], 92); ob(83, 30, [66, 71, 76], 86); R.linea(143, 13, 221, 30, jar); R.linea(221, 21, 300, 70, jar); R.linea(143, 13, 62, 80, jar); R.linea(221, 32, 285, 80, jar);
  // el farol de popa
  R.rect(57, 72, 58, 82, P[2]); R.rect(53, 64, 60, 72, G_K); R.rect(54, 65, 59, 71, C.oroS); R.rect(55, 66, 58, 70, hex('#ffe8a0')); R.rect(55, 62, 58, 63, C.oro); R.pset(56, 61, C.oroL); R.pset(57, 61, C.oroL);
}

// g_velaCuadra: una vela cuadrada hinchada; (x0–x1, y0–y1) la verga y el pujamen, ba el vientre; cruz roja en el centro
function g_velaCuadra(R, x0, x1, y0, y1, ba, t, k) {
  const m = (x0 + x1) / 2, w = (x1 - x0) / 2;
  for (let y = y0; y <= y1; y++) { const v = (y - y0) / (y1 - y0), b = Math.sin(Math.pow(v, 0.8) * Math.PI) * ba, L = x0 + b * 0.55 - v * 2, D = x1 + b + v * 2; for (let x = Math.round(L); x <= D; x++) { const u = (x - L) / (D - L), pu = 1 - Math.sin(u * Math.PI) * 0.13; if (v > pu) continue; const vv = v / pu; let q = 2.9 + Math.sin(vv * Math.PI) * 0.8 - Math.abs(u - 0.36) * 1.9 + Math.sin(u * 26 + Math.sin(t * 1.6 + k) * 0.5) * (1 - vv) * 0.6 + Math.sin(u * 9 + t * 1.9 + k + vv * 3) * 0.26; if (vv > 0.93) q -= 0.8; if (Math.floor(u * 6) !== Math.floor((u - 1 / (D - L)) * 6)) q -= 0.7; if (vv < 0.07) q -= 1.2;
      let c = g_tono(G_VEL, q, x, y); const al = y1 - y0, br = al * 0.38, ax = Math.abs((u - 0.5) * (D - L)), ay = Math.abs((vv - 0.5) * al * 0.92), ens = (d) => al * 0.055 + (d / br) ** 2 * al * 0.075; if ((ax < ens(ay) && ay < br) || (ay < ens(ax) && ax < br)) c = q > 2.9 ? hex('#d8443c') : q > 2 ? hex('#b82e30') : hex('#8e2028');
      if (x === Math.round(L) || x + 1 > D || vv > 0.985) c = hex('#6a5a4c'); R.pset(x, y, c); } }
  R.rect(x0 - 5, y0 - 2, x1 + 5, y0, G_CAS[2]); R.rect(x0 - 5, y0 - 2, x1 + 5, y0 - 2, G_CAS[5]); R.rect(x0 - 5, y0 + 1, x1 + 5, y0 + 1, G_K); for (let x = x0; x < x1; x += 7) R.rect(x, y0 - 2, x + 1, y0 + 1, hex('#d8c8a0'));
  R.linea(m - w * 0.98 + 2, y1, m - w * 0.6, y1 + 30, hex('#4a382c')); R.linea(m + w + 2, y1, m + w * 0.9, y1 + 30, hex('#4a382c'));
}

// g_bandera: una bandera o un gallardete que ondea hacia la derecha; cs, sus franjas; pico: acaba en dos puntas
function g_bandera(R, x, y, l, a, t, cs, pico = false) { for (let i = 0; i < l; i++) { const u = i / l, d = Math.sin(t * 5.5 - i * 0.42) * u * (a * 0.34 + 1), s = Math.cos(t * 5.5 - i * 0.42), h2 = pico ? a * (1 - u * 0.55) : a; for (let j = 0; j < h2; j++) { if (pico && u > 0.72 && Math.abs(j - h2 / 2) < (u - 0.72) * h2 * 1.6) continue; const c = cs[Math.floor(j / h2 * cs.length)]; R.pset(x + i, Math.round(y + (a - h2) / 2 + j + d), z_mez(c, s > 0 ? C.calL : G_K, Math.abs(s) * 0.22)); } } }

// la nao entera en su capa, cada fotograma: las velas que respiran, las banderas, el sol atado bajo la lona y sus cabos
let g_tmpNao = null;

function g_naoViva(R, t) {
  g_tmpNao ??= R.nuevo(); const S = g_tmpNao; S.set(g_capa(R, 'nao', () => g_naoFijo(R), true)); const prev = R.usar(S), bz = Math.sin(t * 1.3) * 1.1;
  // la mesana latina
  { const b = 7 + bz; for (let y = 22; y < 80; y++) for (let x = 56; x < 120; x++) { const f = (y - 20) / 58, L = 112 - 52 * f, D = 111 - 4 * f + Math.sin(f * Math.PI) * b; if (x < L || x > D || y > 78 - (x - 58) * 0.05 + 0) continue; const u = (x - L) / Math.max(1, D - L); let q = 2.8 - Math.abs(u - 0.4) * 1.5 + Math.sin((x + y) * 0.24 + t * 1.7) * 0.3; if ((x + y) % 13 === 0) q -= 0.7; if (y > 75) q -= 0.8; R.pset(x, y, x + 1 > D || y >= 77 ? hex('#6a5a4c') : g_tono(G_VEL, q, x, y)); } R.linea(56, 82, 115, 16, G_CAS[2]); R.linea(57, 82, 116, 16, G_CAS[5]); R.linea(58, 82, 117, 16, G_K); }
  g_velaCuadra(R, 197, 243, 36, 74, 7 + bz, t, 2); g_velaCuadra(R, 105, 181, 29, 65, 10 + bz, t, 0);
  g_bandera(R, 146, 11, 32, 5, t, [hex('#c8302e'), hex('#e8b840'), hex('#c8302e')], true); g_bandera(R, 223, 19, 24, 5, t + 1, [hex('#e8b840'), hex('#c8302e')], true); g_bandera(R, 86, 14, 18, 4, t + 2, [hex('#c8302e'), hex('#e8b840')], true);
  R.rect(63, 58, 64, 82, G_CAS[4]); g_bandera(R, 65, 58, 20, 13, t * 0.9 + 0.6, [hex('#c8302e'), hex('#e8b840'), hex('#e8b840'), hex('#c8302e')]);
  // EL SOL, en su cuna, y la lona que lo tapa a medias y que el viento levanta
  solOro(R, 168, 88, 20, t, { brillo: 1 });
  const L = g_r('#46301f', '#6c4a2c', '#94693e', '#bc8f5a', '#e0be88'), fl = Math.sin(t * 3.4) * 1.3 + Math.sin(t * 5.1) * 0.7;
  for (let y = 64; y < 113; y++) for (let x = 146; x < 198; x++) { const dx = x - 168, dy = y - 88, d = Math.hypot(dx, dy * 0.98), corte = dx * 0.86 + dy * 0.42 + Math.sin(y * 0.36 + t * 2.2) * 1.2 - (y < 76 ? fl * (76 - y) * 0.12 : 0); if (corte < 0.5) continue; const cae = y > 88 ? 23 + (y - 88) * 0.3 : 0; if (!(d < 23.2 || (y > 88 && dx < cae && dx > -14 + (y - 88) * 0.2))) continue; const pl = Math.sin(dx * 0.5 - dy * 0.1 + Math.sin(dy * 0.16) * 1.1 + 0.8); let q = 2.3 + pl * 1.15 - (dx - 4) * 0.04 + (corte < 2 ? 1.4 : 0) + (y % 2 && h(x, y, 873) > 0.7 ? 0.3 : 0); if (pl < -0.86) q = 0.4; if (Math.abs(corte - 4) < 0.6 && (x + y) % 3) q -= 1; if (d > 22.2 && y < 90) q = 0.2; if (y > 110) q -= 1.2; R.pset(x, y, g_tono(L, q, x, y)); if (corte < 1.2) R.pset(x, y, L[4]); }
  // un roto en la lona por donde también se ve el oro
  for (let k = 0; k < 11; k++) { const x = 180 + Math.round(Math.sin(k * 0.6) * 1.2), y = 84 + k; R.pset(x, y, C.oroL); if (k > 2 && k < 9) R.pset(x + 1, y, k % 2 ? C.oroLL : C.oro); R.pset(x + (k > 2 && k < 9 ? 2 : 1), y, L[0]); }
  // los cabos que lo trincan, con sus nudos
  const cabo = (x0, y0, x1, y1, co) => { const n = Math.abs(x1 - x0); for (let i = 0; i <= n; i++) { const f = i / n, x = Math.round(x0 + (x1 - x0) * f), y = Math.round(y0 + (y1 - y0) * f + Math.sin(f * Math.PI) * co); R.pset(x, y, i % 3 ? hex('#d8c090') : hex('#8a6c44')); R.pset(x, y + 1, hex('#4a3424')); } }; cabo(143, 105, 194, 105, -34); cabo(147, 78, 195, 104, -6); cabo(141, 104, 189, 76, -5); R.disco(168, 88 - 16, 0.1, G_K); for (const [x, y] of [[143, 105], [194, 105]]) { R.disco(x + 0.5, y, 2, G_K); R.disco(x + 0.5, y, 1.2, hex('#d8c090')); }
  R.usar(prev); return S;
}

// g_ola: un plano de olas: la cresta que rueda hacia la izquierda, la luz que la atraviesa, los regueros y la espuma
function g_ola(R, t, yb, amp, lam, vel, y1, k, o = {}) {
  const f = o.tono ?? 0;
  for (let x = 0; x < 320; x++) { const a = x / lam + t * vel + k, b = x / (lam * 0.43) + t * vel * 1.5 + k * 2.1, p = Math.pow(Math.abs(Math.sin(a / 2)), 1.6), Y = yb + amp * (p * 2 - 1) + Math.sin(b) * amp * 0.25, cresta = 1 - p, y0 = Math.round(Y);
    for (let y = Math.max(0, y0); y <= y1; y++) { const d = y - y0, X = x + t * vel * lam; let v = 5 + f - Math.pow(d, 0.72) * (o.cae ?? 0.42) + cresta * 1.1 * Math.max(0, 1 - d / (amp * 2.4)) + Math.sin(X / (lam * 0.3) + d * 0.5) * 0.35 + (g_ruido(X / (5 + d * 0.5), d / 2.4 + k * 9, 881) - 0.5) * 1.7; const es = g_ruido(X / (7 + amp), d / 1.7 - t * 0.4 + k * 5, 882); if (d < 2 + amp * 0.5 && es + cresta * 0.42 > 0.86 + d * 0.05) v = 8; else if (d >= 2 && es > 0.79 + d * 0.004) v += 1.7; R.pset(x, y, g_tono(G_MAR, v, x, y)); }
    if (cresta > 0.55 && y0 > 1) { const w = g_ruido((x + t * vel * lam) / 3, Math.floor(t * 6), 883); if (w > 0.6) R.pset(x, y0 - 1, G_MAR[8]); if (w > 0.84) R.pset(x - 1, y0 - 2 - (Math.floor(t * 8 + x) % 2), G_MAR[7]); } }
}

// g_delfin: un delfín que salta (u 0–1) desde (x0, y0): L de largo y al de alto del salto; con su salpicón al salir y al entrar
const G_DELFIN = ['...........kk.............', '..........kok.............', '.........kook.............', 'kk...kkkkooookkkkk........', 'kok.koooooooooooookkk.....', '.kokooooooooooooooookkk...', '..koommmmmmmoooookoooook..', '.kokkmbbbbbbbbmmmmbbbkkkk.', 'kok..kkkbbkbbbbbbbkkk.....', 'kk......kmmkkkkkkk........', '.........kmk..............', '..........kk..............'];

function g_delfin(R, x0, y0, u, L, al, s = 1) {
  if (u <= 0 || u >= 1.3) return; const D = { k: hex('#122840'), o: hex('#3a6286'), m: hex('#7aa4bc'), b: hex('#e8f2f0') }, f = Math.min(u, 1.12), cx = x0 + L * f, cy = y0 + 5 - Math.sin(f * Math.PI) * (al + 5), a = -Math.atan2(Math.cos(f * Math.PI) * Math.PI * (al + 5), L) * 0.9, ca = Math.cos(a), sa = Math.sin(a), q = Math.ceil(15 * s); R.recorte([0, 0, 319, y0]);
  for (let j = -q; j <= q; j++) for (let i = -q; i <= q; i++) { const X = (i * ca + j * sa) / s, Y = (-i * sa + j * ca) / s, cu = Y - (X * X) * 0.012 * (f < 0.12 || f > 0.9 ? 0 : 1), col = Math.floor(X + 13), fil = Math.floor(cu + 6.5); if (fil < 0 || fil > 11 || col < 0 || col > 25) continue; const c = D[G_DELFIN[fil][col]]; if (c) R.pset(Math.round(cx + i), Math.round(cy + j), c); }
  if (f > 0.1 && f < 0.95) for (let k = 0; k < 7; k++) { const w = (t_delfin(k) + u * 2.2) % 1; R.pset(Math.round(cx - 10 * s * ca + (h(k, 2, 885) - 0.5) * 8), Math.round(cy - 6 * s * sa + w * 14), k % 2 ? G_MAR[8] : G_MAR[6]); }
  R.recorte(null); for (const [c, x] of [[0.04, x0 + 2], [0.9, x0 + L]]) { const w = (u - c) / 0.3; if (w > 0 && w < 1) for (let k = 0; k < 18; k++) { const an = -0.25 - k * 0.155, r = w * (6 + h(k, 1, 884) * 9) * s; R.pset(Math.round(x + Math.cos(an) * r), Math.round(y0 + Math.sin(an) * r * 1.4 + w * w * 12), k % 3 ? G_MAR[8] : G_MAR[6]); if (k % 3 === 0 && w < 0.6) R.pset(Math.round(x + Math.cos(an) * r) + 1, Math.round(y0 + Math.sin(an) * r * 1.4 + w * w * 12), G_MAR[8]); } }
}

const t_delfin = (k) => h(k, 1, 885);

// g_gavia: una gaviota que planea y aletea
function g_gavia(R, x, y, t, k, s = 1) { const a = Math.sin(t * 6.5 + k * 2) * ((t * 0.3 + k * 0.4) % 1 < 0.55 ? 1 : 0.15), W = G_MAR[8], S = hex('#8a9cb4'); x = Math.round(x); y = Math.round(y); for (let i = 1; i <= 5 * s; i++) { const d = Math.round(-a * i * 0.55 - (i < 3 ? i * 0.4 : 1.2 - (i - 3) * 0.4)); for (const q of [-1, 1]) { R.pset(x + q * i, y + d, i > 4 * s ? G_K : W); R.pset(x + q * i, y + d + 1, i > 2 * s ? S : W); } } R.rect(x - 1, y, x + 2, y + 1, W); R.rect(x - 1, y + 1, x + 1, y + 1, S); R.pset(x + 3, y, C.oro); }

function g_barco(R, t, o) {
  // el cielo con nubes de tres tamaños y tres pasos, las gaviotas y una nao lejos
  R.buf.set(g_capa(R, 'mar-cielo', () => { for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, g_tono(G_CIE, y / 104 * 5.6 + (g_ruido(x / 46, y / 7, 886) - 0.5) * 1.3 + Math.exp(-(((x - 40) / 90) ** 2) - ((y - 60) / 50) ** 2) * 0.8, x, y, 0.9)); }));
  const vu = (x, v) => ((x + t * -v + 480) % 440) - 60; for (const [x, y, w, k, v] of [[30, 101, 54, 1, 0.8], [130, 100, 40, 2, 0.8], [262, 101, 66, 3, 0.8], [360, 100, 46, 4, 0.8]]) g_nube(R, vu(x, v), y, w, k, g_r('#a8c4de', '#c6daea', '#dceaf2', '#f0f6f6'), 103); for (const [x, y, w, k, v] of [[16, 86, 78, 5, 2], [250, 78, 96, 6, 2], [390, 84, 70, 8, 2]]) g_nube(R, vu(x, v), y, w, k, G_NUB, 103); for (const [x, y, w, k, v] of [[300, 50, 62, 9, 3.6], [90, 42, 46, 10, 3.6]]) g_nube(R, vu(x, v), y, w, k, G_NUB, 103);
  // el mar hasta el horizonte y la nao de escolta
  for (let y = 103; y < 126; y++) { const d = (y - 103) / 22; for (let x = 0; x < 320; x++) { const v = 4.9 - d * 1.2 + Math.sin(x * (0.3 - d * 0.16) + t * (0.7 + d) + y * 1.9) * 0.5 + (g_ruido(x / (4 + d * 9) + t * 0.5, y * 0.9, 887) - 0.5) * 1.9; R.pset(x, y, g_tono(G_MAR, y === 103 ? 6 : v, x, y)); } }
  { const x = 27 + Math.sin(t * 0.15) * 2, y = 106 + Math.round(Math.sin(t * 0.9) * 0.8), S = hex('#e0dcc8'), S2 = hex('#b0b4b4'), M = hex('#4a4450'); R.poligono([[x - 9, y - 4], [x - 4, y - 3], [x + 6, y - 3], [x + 11, y - 5], [x + 8, y + 1], [x - 7, y + 1]], M); for (const [a, w, b] of [[-5, 4, 9], [1, 6, 13], [7, 4, 10]]) { R.linea(x + a, y - 4, x + a, y - b - 5, M); R.poligono([[x + a - w / 2, y - b - 3], [x + a + w / 2, y - b - 3], [x + a + w / 2 + 1, y - 5], [x + a - w / 2, y - 5]], (X) => (X > x + a + 1 ? S2 : S)); } R.pset(x + 1, y - 12, hex('#c04038')); R.pset(x + 1, y - 10, hex('#c04038')); R.pset(x, y - 11, hex('#c04038')); R.pset(x + 2, y - 11, hex('#c04038')); R.pset(x + 1, y - 11, hex('#c04038')); }
  g_ola(R, t, 122, 2.6, 34, -0.42, 150, 1, { tono: 0.1, cae: 0.36 }); g_delfin(R, 30, 131, (t * 0.36 + 0.2) % 2.1, 30, 13, 0.8);
  // las gaviotas que la siguen (por detrás de las velas)
  for (let k = 0; k < 6; k++) { const a = t * (0.22 + k * 0.03) + k * 1.9, x = 70 + k * 38 + Math.cos(a) * 34, y = 34 + (k * 17) % 40 + Math.sin(a * 1.4) * 8; if (x > 20 && x < 172 && y < 22) continue; if (x > 276 && y < 46) continue; g_gavia(R, x, y, t, k, k % 3 === 0 ? 1.2 : 0.8); }
  // la estela de luz de la nao en el agua, la nao y su casco
  g_nave(R, g_naoViva(R, t), t); g_nave(R, g_capa(R, 'casco', () => g_cascoFijo(R), true), t);
  // el oro que brilla por la rendija: el halo y los rayos
  const [sx, sy] = g_enNave(t, 162, 86); g_brillo(R, sx, sy, 46, 40, C.oroL, 0.3 + 0.06 * Math.sin(t * 2.1), 1.5); for (let k = 0; k < 9; k++) { const a = Math.PI * 0.62 + k * 0.2 + Math.sin(t * 0.5 + k) * 0.06, L = 30 + 10 * Math.sin(t * 1.8 + k * 2.3); for (let r = 20; r < L; r++) g_tinta(R, Math.round(sx + Math.cos(a) * r), Math.round(sy + Math.sin(a) * r), C.oroLL, 0.62 * (1 - (r - 20) / (L - 20))); }
  // la ola en la que navega, el bigote de espuma de la proa y los delfines que juegan delante
  g_ola(R, t, 143, 2.8, 46, -0.62, 179, 2.4, { tono: -0.3, cae: 0.4 });
  { const [bx, by] = g_enNave(t, 252, 142); for (let k = 0; k < 80; k++) { const q = (t * (0.7 + h(k, 1, 888) * 0.6) + h(k, 2, 888)) % 1, x = bx - 4 - q * (44 + h(k, 3, 888) * 60) + (k % 5 === 0 ? 14 * q + 10 : 0), y = by + 2 - Math.sin(q * Math.PI) * (4 + h(k, 4, 888) * 6) * (1 - q * 0.5) + q * 3; R.pset(Math.round(x), Math.round(y), k % 4 === 0 ? G_MAR[6] : G_MAR[8]); if (k % 3 === 0) R.pset(Math.round(x) + 1, Math.round(y), G_MAR[7]); } for (let x = 62; x < bx; x++) { const n = g_ruido(x / 6 + t * 3.1, 3, 889), Y = by + 1 + Math.round(Math.sin(x * 0.14 + t * 2.4)); if (n > 0.3) R.pset(x, Y, G_MAR[8]); if (n > 0.55) R.pset(x, Y + 1, G_MAR[7]); if (n > 0.7) R.pset(x, Y - 1, G_MAR[8]); } }
  g_delfin(R, 262, 151, (t * 0.46) % 2, 42, 26, 1.1); g_delfin(R, 270, 160, (t * 0.46 + 1.55) % 2, 38, 20, 1);
  return { suelo: 112, libre: [118, 226], cubierta: (tt, x = 168) => g_enNave(tt ?? t, x, 112)[1], enNave: (tt, x, y) => g_enNave(tt, x, y), sol: { x: 168, y: 88, r: 20, en: [sx + 6, sy + 2] }, agua: 142, horizonte: 103 };
}

// delante: el costado de la nao (tapa los pies de quien va en cubierta) y la ola grande de primer término
function g_barcoDelante(R, t) { g_nave(R, g_capa(R, 'casco', () => g_cascoFijo(R), true), t, 98, 122); g_ola(R, t, 166, 5.5, 70, -0.95, 179, 0.7, { tono: -0.5, cae: 0.5 }); }

// — 'abordaje': la cubierta de la nao del rey al atardecer, con el barco del corsario enganchado detrás —
const G_TAR = g_r('#3e2f62', '#643c74', '#94506f', '#c86a5e', '#ea8e54', '#f7b566', '#fcd894'), G_NEG = g_r('#120e1a', '#1c1624', '#2a2030', '#3a2c3c', '#50404c', '#6c5a60');

// el barco del corsario: el costado negro con sus portas, la regala y los palos
function g_corsarioFijo(R) {
  const P = G_NEG, reg = (x) => 82 + ((x - 170) / 150) ** 2 * -7;
  for (let x = 26; x < 306; x++) { const yb = Math.round(reg(x)); for (let y = yb; y < 126; y++) { const r = y - yb, q = y - (reg(x) - 82), tr = Math.floor(q / 5); let v = 2.7 + (h(Math.floor((x + tr * 19) / 27), tr, 901) - 0.5) + (g_ruido(x / 10, q, 902) - 0.5) * 1.2 - r * 0.02; if (q % 5 < 1) v = 0.8; if (r === 0) v = 5; else if (r === 1) v = 3.6; else if (r === 2) v = 0; if (Math.abs(r - 9) < 1.5) v = r === 8 ? 4 : 1; if (x < 28 || x > 303) v = 0; R.pset(x, y, g_tono(P, v, x, y)); } }
  for (const x of [58, 100, 142, 196, 240, 280]) { const y = Math.round(reg(x)) + 15; R.rect(x - 6, y, x + 6, y + 9, P[0]); R.rect(x - 6, y - 5, x + 6, y - 1, hex('#5a2428')); R.rect(x - 6, y - 5, x + 6, y - 5, hex('#8a3a38')); R.disco(x + 0.5, y + 5, 3.6, hex('#3a3a46')); R.disco(x + 0.5, y + 5, 1.8, P[0]); R.pset(x - 2, y + 3, hex('#9a98a8')); R.pset(x - 1, y + 2, hex('#9a98a8')); }
  for (const [x, a] of [[104, 0], [226, 12]]) for (let y = a; y < 82; y++) for (let i = -3; i <= 2; i++) R.pset(x + i, y, g_tono(P, i === -3 ? 4.4 : 2.4 - i * 0.5 + (y % 11 === 0 ? -1.4 : 0), x + i, y));
}

// g_velaNegra: la vela oscura del corsario, remendada, que palpita con el viento
function g_velaNegra(R, x0, x1, y0, y1, t, k) {
  for (let y = Math.max(0, y0); y <= y1; y++) { const v = (y - y0) / (y1 - y0), b = Math.sin(Math.pow(v, 0.8) * Math.PI) * (8 + Math.sin(t * 1.4 + k) * 1.6), L = x0 - b * 0.5 - v * 3, D = x1 + b + v * 3; for (let x = Math.round(L); x <= D; x++) { const u = (x - L) / (D - L), pu = 1 - Math.sin(u * Math.PI) * 0.12; if (v > pu) continue; const pa = Math.floor(u * 6), re = h(pa, Math.floor(v * 5), 903 + k) > 0.8; let q = 2.3 + Math.sin(u * Math.PI) * 0.9 + (0.5 - u) * 1 + Math.sin(u * 11 + v * 4 + t * 2.1 + k) * 0.42 + (g_ruido(x / 4, y / 5, 904) - 0.5) * 0.7 + (re ? 0.9 : 0); if (Math.floor(u * 6 + 0.02) !== Math.floor(u * 6 - 0.03) || (re && (Math.abs((v * 5) % 1) < 0.1))) q -= 1.1; if (v > pu - 0.03) q = 0; if (v < 0.05) q = 0.4; R.pset(x, y, g_tono(g_r('#1a1426', '#281e36', '#3a2c48', '#50405a', '#6e566a', '#967078'), q, x, y)); } }
  if (y0 > 0) { R.rect(x0 - 7, y0 - 3, x1 + 7, y0, G_NEG[2]); R.rect(x0 - 7, y0 - 3, x1 + 7, y0 - 3, G_NEG[5]); }
}

// g_pirata: un corsario a contraluz en su borda (de la cintura para arriba), que levanta el sable o el puño y vocea; k, cuál
function g_pirata(R, x, y, t, k) {
  const b = Math.round(Math.abs(Math.sin(t * 3.2 + k * 1.7)) * 2), Y = y - b, c = [['#4a3048', '#2e2034', '#6a2c34'], ['#3c4058', '#262a40', '#3a2a3c'], ['#5a4030', '#38281e', '#2a3a4a'], ['#3a4a40', '#24302c', '#7a4a30']][k % 4].map((q) => hex(q)), D = { k: G_K, H: c[2], h: z_mez(c[2], hex('#f7b566'), 0.4), S: hex('#b87850'), s: hex('#8a5440'), C: c[0], c: c[1], L: z_mez(c[0], hex('#f7b566'), 0.45) }, d = k % 2 ? -1 : 1, X = (i) => (d > 0 ? x + i : x + 13 - i);
  R.sprite(k % 3 === 0 ? ['...kkkkkkk....', '..khHHHHHHk...', 'kkhHHHHHHHHkkk', '.kkkkkkkkkkkk.', '..kHSSSSSSk...', '..kHSSkSkSk...', '..kHSSSSSSk...', '..kHHkkkkHk...', '...kHHHHHk....', '..kLCCCCCck...', '.kLCCCCCCCck..', '.kLCcCCCcCck..', '.kLCcCCCcCck..'] : ['....kkkkkk....', '...khHHHHHk...', '..khHHHHHHHk..', '..kkkkkkkkkHk.', '..kSSSSSSSkHk.', '..kSSSkSkSkk..', '..kSSSSSSSk...', '...kSkkkSk....', '....kkkkk.....', '..kLCCCCCck...', '.kLCCCCCCCck..', '.kLCcCCCcCck..', '.kLCcCCCcCck..'], x, Y - 13, D, d < 0);
  const s = Math.sin(t * 3.2 + k * 1.7) * 2; R.linea(X(11), Y - 3, X(14), Y - 9 - s, D.C); R.linea(X(12), Y - 3, X(15), Y - 9 - s, D.k); R.rect(Math.min(X(13), X(15)), Y - 12 - s, Math.max(X(13), X(15)), Y - 10 - s, G_K); R.pset(X(14), Y - 11 - s, D.S);
  if (k % 2 === 0) for (let i = 0; i < 11; i++) { const xx = X(14 + Math.round(i * 0.35 + (i * i) * 0.018)), yy = Math.round(Y - 13 - s - i); R.pset(xx, yy, i < 1 ? C.oroS : hex('#e8dcd0')); R.pset(xx + 1, yy, i < 1 ? G_K : hex('#8a8094')); }
}

// la cubierta: la amurada con sus candeleros y cabillas, las tablas calafateadas, el enjaretado, el palo con su adujado, el cañón y los barriles
function g_cubiertaFijo(R) {
  const P = g_r('#241510', '#3a2318', '#583722', '#7a5032', '#9e6c42', '#c08c58', '#e0b47a'), ya = 104, yp = 126;
  for (let y = ya; y < yp; y++) for (let x = 0; x < 320; x++) { const r = y - ya; let v = r === 0 ? 6 : r < 3 ? 4.6 : r === 3 ? 0.4 : 2.9 - (r - 4) * 0.05 + ((r - 4) % 6 === 5 ? -1.6 : (r - 4) % 6 === 0 ? 0.5 : 0) + (g_ruido(x / 14, r * 1.3, 911) - 0.5) * 1.5; const c = (x + 14) % 44; if (r > 3) { if (c < 6) v = 4 - c * 0.35; else if (c === 6 || c === 7) v = 0.6; } if (r === 21) v = 0.3; R.pset(x, y, g_tono(P, v, x, y)); }
  for (let x = 10; x < 320; x += 11) { if ((x + 14) % 44 < 9) continue; R.rect(x, 101, x + 1, 104, P[5]); R.rect(x, 107, x + 1, 110, P[2]); }   // las cabillas
  for (const x of [106, 202, 292]) for (let k = 0; k < 4; k++) for (let a = 0.3; a < 2.85; a += 0.12) R.pset(Math.round(x + Math.cos(a) * (6 - k)), Math.round(107 + Math.sin(a) * (9 + k)), k & 1 ? hex('#8a6c44') : hex('#d8c090'));   // los cabos adujados que cuelgan
  // las tablas en perspectiva (fuga en x 168, y 40), con brea en las juntas, clavos y la luz de la tarde
  for (let y = yp; y < 180; y++) for (let x = 0; x < 320; x++) { const k = (y - 40) / 100, X = (x - 168) / k + 800, q = Math.floor(X / 15), u = X / 15 - q, z = 6000 / (y - 40), tp = Math.floor((z + q * 13) / 26); let v = 3.6 + (h(q, tp, 912) - 0.5) * 1.3 + (g_ruido(X / 2.4, z * 0.5 + q * 7, 913) - 0.5) * 1.7 - (y < yp + 4 ? 1.5 : 0) + g_lim((y - 140) / 60) * 0.5; if (u * 15 * k < 1) v = 0.4; else if (u * 15 * k < 2) v += 0.7; const e = ((z + q * 13) / 26 - tp) * 26 * (y - 40) ** 2 / 6000; if (e < 1) v = 0.8; else if (e > 1.6 && e < 3 && (Math.abs(u - 0.25) < 0.05 || Math.abs(u - 0.75) < 0.05)) v = 0.9; const l = x + (y - yp) * 1.4; if ((l % 118) > 30 && (l % 118) < 78) v += 0.55; R.pset(x, y, g_tono(P, v, x, y)); }
  // el enjaretado de la escotilla, a la derecha
  R.poligono([[214, 140], [262, 140], [270, 156], [214, 156]], (x, y) => { const X = (x - 168) / (y - 40) * 100; return y < 142 || y > 154 || x < 216 || x > 260 + (y - 140) * 0.5 ? g_tono(P, 4.6, x, y) : ((X * 0.36) % 1 < 0.42 || y % 4 === 0) ? g_tono(P, 3.8, x, y) : hex('#1a0e10'); }); R.linea(214, 157, 271, 157, G_K);
  // el palo mayor con sus cabos, los obenques y el cubo
  for (let y = 0; y <= 150; y++) for (let x = 58; x <= 71; x++) { const u = (x - 64.5) / 7; R.pset(x, y, x === 58 || x === 71 ? G_K : (y > 96 && y < 116) ? g_tono(g_r('#6a4c30', '#a07c50', '#d0ac78', '#f0d8a4'), 2.4 - u * 1.3 - (y % 3 === 0 ? 1.4 : 0), x, y) : y % 42 < 3 ? g_tono(g_r('#2a2830', '#4c4a58', '#7a7888'), 1.4 - u, x, y) : g_tono(P, 3.6 - u * 1.8 + (g_ruido(x, y / 9, 914) - 0.5) * 1.2, x, y)); }
  R.poligono([[54, 146], [75, 146], [78, 152], [51, 152]], (x, y) => g_tono(P, y < 148 ? 5 : 2.6, x, y)); R.linea(51, 153, 78, 153, G_K); for (const a of [2, 13, 24]) R.linea(a, 104, 50 + a * 0.24, 22, hex('#4a382c')); for (let y = 30; y < 100; y += 8) { const f = (y - 22) / 82; R.linea(50.5 - 48.5 * f, y, 55.8 - 31.8 * f, y, hex('#7a6248')); }
  for (let k = 0; k < 5; k++) for (let a = 0; a < 6.283; a += 0.04) R.pset(Math.round(20 + Math.cos(a) * (13 - k * 2)), Math.round(165 + Math.sin(a) * (6 - k)), k & 1 ? hex('#8a6c44') : hex('#dcc494')); R.disco(20, 165, 1.5, G_K); for (let x = 6; x < 36; x++) g_tinta(R, x, 172, G_K, 0.4);
  // los barriles de la derecha, uno tumbado
  const barril = (x, yb, w, al) => { for (let y = yb - al; y <= yb; y++) { const f = (y - yb + al) / al, W = w * (0.82 + 0.18 * Math.sin(f * Math.PI)); for (let i = -Math.ceil(W); i <= Math.ceil(W); i++) { const u = i / W; if (Math.abs(u) > 1) continue; const ar = [0.12, 0.3, 0.7, 0.88].some((q) => Math.abs(f - q) < 0.045); R.pset(x + i, y, Math.abs(u) > 0.93 ? G_K : f < 0.08 ? g_tono(P, 5.2 - (i % 4 === 0 ? 1.4 : 0), x + i, y) : ar ? g_tono(g_r('#2a2830', '#4c4a58', '#8a8898'), 1.3 - u * 1.2, x + i, y) : g_tono(P, 3.4 - u * 1.8 + (Math.round(u * 6) % 2 ? 0.4 : -0.2), x + i, y)); } } R.rect(x - w * 0.8, yb - al - 1, x + w * 0.8, yb - al - 1, G_K); for (let i = -w; i < w + 5; i++) g_tinta(R, Math.round(x + i), yb + 1, G_K, 0.5); };
  barril(284, 152, 9, 25); barril(305, 158, 11, 30);
}

function g_abordaje(R, t, o) {
  // el cielo de la tarde, las nubes encendidas y el humo de los cañones, lejos
  R.buf.set(g_capa(R, 'abordaje-cielo', () => { for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, g_tono(G_TAR, y / 92 * 5.8 + (g_ruido(x / 40, y / 6, 921) - 0.5) * 1.3 + Math.exp(-(((x - 168) / 70) ** 2) - ((y - 78) / 34) ** 2) * 0.9, x, y, 0.9)); }));
  for (const [x, y, w, k, v] of [[20, 40, 60, 21, 1.2], [300, 62, 70, 22, 1.2], [180, 34, 44, 23, 1.2], [10, 72, 84, 24, 2.4], [250, 26, 54, 25, 2.4]]) g_nube(R, ((x + t * v + 60) % 440) - 60, y, w, k, g_r('#7a3e68', '#b85a68', '#ea8a62', '#fcc684'), 90);
  for (let k = 0; k < 5; k++) { const q = (t * 0.13 + k / 5) % 1, x = 6 + k * 6 + q * 34; R.disco(x, 78 - q * 22, 3 + q * 9, (X, Y) => z_mez(R.pget(X, Y), hex('#d8b8b0'), 0.5 * (1 - q))); } if (t % 5 < 0.16) g_brillo(R, 10, 82, 26, 18, C.fuegoL, 0.8, 1);
  for (let k = 0; k < 4; k++) { const a = t * 0.3 + k * 1.6; g_gavia(R, 160 + Math.cos(a) * 40 + k * 14, 40 + Math.sin(a * 1.3) * 12 + k * 4, t, k, 0.7); }
  // el barco enemigo sube y baja a otro compás: las velas, el casco, los hombres en la borda
  const by = Math.round(Math.sin(t * 0.95) * 1.6), S = g_capa(R, 'corsario', () => g_corsarioFijo(R), true), B = R.buf;
  g_velaNegra(R, 66, 142, -14, 62 + by, t, 0); g_velaNegra(R, 194, 256, 18 + by, 66 + by, t, 1); R.linea(104, 0, 60, 78 + by, G_NEG[1]); R.linea(226, 14 + by, 268, 78 + by, G_NEG[1]); R.linea(226, 14 + by, 300, 76 + by, G_NEG[1]);
  g_bandera(R, 229, 6 + by, 26, 9, t, [hex('#2a2030'), hex('#8e2a34'), hex('#2a2030')], true);
  for (const [x, k] of [[36, 0], [122, 1], [206, 2], [250, 3], [282, 4]]) g_pirata(R, x, 84 + by - Math.round(((x - 170) / 150) ** 2 * 7), t, k);
  for (let y = 0; y < 180; y++) { const Y = y - by; if (Y < 0 || Y > 179) continue; for (let x = 0; x < 320; x++) { const c = S[Y * 320 + x]; if (c !== G_NADA) B[y * 320 + x] = c; } }
  for (let x = 0; x < 320; x++) for (let y = 98; y < 104; y++) g_tinta(R, x, y, hex('#20122a'), 0.35);
  g_pega(R, g_capa(R, 'cubierta', () => g_cubiertaFijo(R), true));
  // los ganchos de abordaje clavados en la borda y sus cuerdas, que se tensan y se aflojan con cada ola
  for (const [x, x2, k] of [[84, 70, 0], [126, 134, 1], [218, 204, 2], [262, 272, 3]]) { const te = 3 + Math.sin(t * 0.95 + k) * 2.4, y0 = 85 + by; for (let i = 0; i <= 30; i++) { const f = i / 30, X = Math.round(x2 + (x - x2) * f), Y = Math.round(y0 + (101 - y0) * f + Math.sin(f * Math.PI) * te); R.pset(X, Y, i % 3 ? hex('#e0c898') : hex('#94744a')); R.pset(X + 1, Y, hex('#3a281e')); } R.rect(x - 1, 100, x + 1, 107, G_K); R.rect(x, 100, x, 106, hex('#a8a8b8')); for (const d of [-1, 1]) { R.linea(x, 106, x + d * 4, 103, hex('#8a8a9c')); R.linea(x, 107, x + d * 4, 104, G_K); R.pset(x + d * 4, 102, hex('#e0e0ec')); } R.linea(x - 2, 108, x - 5, 111, hex('#e0b47a')); R.linea(x + 2, 108, x + 4, 112, hex('#e0b47a')); }
  // el farol que se balancea en el palo y el humo que cruza la cubierta
  { const a = Math.sin(t * 1.15) * 0.3, x = Math.round(79 + Math.sin(a) * 16), y = Math.round(66 + Math.cos(a) * 14); R.linea(71, 63, 79, 65, G_K); R.linea(71, 64, 79, 66, G_K); R.linea(79, 66, x, y, hex('#3a281e')); R.rect(x - 3, y, x + 3, y + 9, G_K); R.rect(x - 2, y + 1, x + 2, y + 8, C.fuego); R.rect(x - 1, y + 3, x + 1, y + 7, C.fuegoL); g_brillo(R, x, y + 5, 30, 26, C.fuego, 0.3 + 0.05 * Math.sin(t * 9), 1.4); }
  const ab = o.abre ?? 1; g_brillo(R, 168, 136, 118, 56, C.oroL, 0.58 * g_suave((ab - 0.1) * 1.4) * (0.92 + 0.08 * Math.sin(t * 3)), 1.5);
  g_recuerda(R); return { suelo: 160, libre: [58, 262], arca: [139, 134, 197, 160], corsario: { x: 160, suelo: 139 }, marineros: [84, 236], luz: [168, 136], borda: 104 };
}

// lo fijo del arca: la caja con sus herrajes y el montón de oro que asoma
function g_arcaFijo(R) {
  const P = g_r('#2a1410', '#46221a', '#683626', '#8e5034', '#b47048', '#d49a66'), HI = g_r('#24222c', '#4a4856', '#84829a', '#c8c8d8');
  for (let y = 139; y <= 160; y++) for (let x = 139; x <= 197; x++) { const b = x === 139 || x === 197 || y === 160, r = y - 139; let c; if (b) c = G_K; else if (r < 2) c = P[r ? 3 : 5]; else { let v = 2.7 + (g_ruido(x / 11, r * 1.1, 931) - 0.5) * 1.6 - (r % 7 === 6 ? 1.8 : r % 7 === 0 ? -0.6 : 0) - (x - 168) * 0.012; c = g_tono(P, v, x, y); } for (const h0 of [144, 164, 184]) { const d = x - h0; if (d >= 0 && d < 7 && r > 0 && !b) c = d === 6 ? HI[0] : (r % 6 === 3 && d === 3) ? HI[3] : g_tono(HI, 2.1 - d * 0.25, x, y); } if ((x < 142 || x > 194) && !b) c = HI[1]; R.pset(x, y, c); }
  R.rect(163, 144, 172, 153, G_K); R.rect(164, 145, 171, 152, C.oroS); R.rect(164, 145, 171, 145, C.oroL); R.disco(168, 148, 1.6, G_K); R.rect(167, 148, 168, 151, G_K); for (let x = 138; x < 204; x++) { g_tinta(R, x, 161, G_K, 0.55); g_tinta(R, x + 2, 162, G_K, 0.3); }
  // dentro: monedas, planchas, un collar, un disco pequeño y dos barras
  for (let x = 143; x <= 193; x++) { const al = 2.5 + 2.5 * Math.sqrt(Math.max(0, 1 - ((x - 172) / 26) ** 2)) + h(x >> 1, 1, 932) * 1.6; for (let y = Math.round(139 - al); y < 140; y++) { const n = h(x >> 1, y, 933); R.pset(x, y, y === Math.round(139 - al) ? (n > 0.5 ? C.oroLL : C.oroL) : n > 0.72 ? C.oroL : n > 0.34 ? C.oro : n > 0.12 ? C.oroS : C.oroSS); } }
  barraOro(R, 187, 133, 15, 0, { ang: -0.4 }); barraOro(R, 183, 136, 17, 0, { ang: 0.1 }); for (let k = 0; k <= 12; k++) { const a = Math.PI * k / 12, x = Math.round(150 + Math.cos(a) * 6), y = Math.round(138 + Math.sin(a) * 6); R.disco(x + 0.5, y + 0.5, 1.3, k % 3 ? C.jade : C.oro); R.pset(x, y, k % 3 ? C.jadeL : C.oroLL); }
  // lo que ha rodado por la cubierta
  for (const [x, y] of [[130, 163], [146, 167], [207, 166], [188, 169], [120, 169]]) { R.rect(x - 2, y, x + 2, y + 1, C.oroS); R.rect(x - 1, y - 1, x + 1, y, C.oro); R.pset(x - 1, y - 1, C.oroLL); R.rect(x - 2, y + 2, x + 3, y + 2, G_K); }
}

// delante: el arca (tapa al corsario de cintura para abajo), su tapa, que salta y queda apoyada a la derecha, la luz del oro en las caras y las chispas
function g_abordajeDelante(R, t, o) {
  const ab = g_lim(o.abre ?? 1), f = g_suave((ab - 0.1) * 1.4), P = g_r('#2a1410', '#46221a', '#683626', '#8e5034', '#b47048', '#d49a66'); if (f > 0) g_alumbra(R, 168, 138, 112, C.oroL, 0.36 * f);
  g_pega(R, g_capa(R, 'arca', () => g_arcaFijo(R), true));
  // la tapa abombada con sus flejes: cerrada en su sitio; al abrirse salta, gira y cae apoyada en el costado derecho
  { const u = g_suave(ab), cx = 168 + u * 40, cy = 135 + u * 6 - Math.sin(u * Math.PI) * 26, a = u * 1.22, ca = Math.cos(a), sa = Math.sin(a); for (let j = -34; j <= 34; j++) for (let i = -34; i <= 34; i++) { const X = i * ca + j * sa, Y = -i * sa + j * ca; const al = -11 + Math.max(0, Math.abs(X) - 26) ** 2 * 0.35; if (Math.abs(X) > 29.5 || Y > 4.5 || Y < al) continue; const b = Math.abs(X) > 28.4 || Y > 3.4 || Y < al + 1, h0 = [-21, 0, 20].some((q) => Math.abs(X - q) < 3.4); const x = Math.round(cx + i), y = Math.round(cy + j); if (u > 0.98 && y > 166) continue; R.pset(x, y, b ? G_K : h0 ? (Math.abs(Y + 4) < 0.7 ? hex('#d8d8e6') : g_tono(g_r('#24222c', '#4a4856', '#84829a', '#c8c8d8'), 1.5 - Y * 0.16, x, y)) : Math.abs(X) < 3.4 && Y > -1 ? (Y > 2 ? C.oroS : C.oro) : g_tono(P, 2.7 - Y * 0.26 + ((Math.round(Y) + 40) % 4 === 0 ? -1.5 : 0) + (g_ruido(X / 8, Y, 936) - 0.5), x, y)); } if (u > 0.98) for (let x = 200; x < 226; x++) g_tinta(R, x, 167, G_K, 0.5); }
  // el resplandor que sube del arca, por delante, muy suave, y las chispas de oro
  if (f > 0) { for (let y = 92; y < 137; y++) { const q = (137 - y) / 45, w = 25 + q * 20; for (let x = Math.round(168 - w); x <= 168 + w; x++) { const u = (x - 168) / w, ra = 0.55 + 0.45 * Math.sin(u * 14 + t * 0.8 + Math.sin(t * 0.5) * 2); g_tinta(R, x, y, C.oroLL, 0.24 * f * (1 - q) * (1 - Math.abs(u)) * ra); } }
    for (let k = 0; k < 22; k++) { const q = (t * (0.26 + h(k, 1, 934) * 0.3) + h(k, 2, 934)) % 1, x = Math.round(146 + h(k, 3, 934) * 46 + Math.sin(t * 2 + k) * 3), y = Math.round(136 - q * 46); if (Math.sin(q * Math.PI) * f > 0.35) R.pset(x, y, k % 3 ? C.oroL : C.oroLL); }
    for (let k = 0; k < 4; k++) { const q = (t * 0.6 + k * 0.27) % 1, x = [151, 163, 184, 176][k], y = [135, 134, 132, 136][k]; if (q < 0.35) { const L = Math.round(Math.sin(q / 0.35 * Math.PI) * 3); for (let i = -L; i <= L; i++) { R.pset(x + i, y, C.calL); R.pset(x, y + i, C.calL); } } } }
}

// — las pintadas de carbón: dibujitos de trazos (ninguno se lee como letra ni como cifra) —
const g_arco = (cx, cy, rx, ry, a0 = 0, a1 = 6.4, n = 14) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; });

const G_PINTA = {
  // la cara con la gorra de pluma, la barba en puntas y una bolsa de oro en cada carrillo (40 × 48)
  cara: [[[6, 12], [4, 7], [10, 3], [22, 1], [33, 4], [36, 9], [34, 12], [6, 12]], [[33, 5], [40, -4], [46, -5], [42, 1], [36, 7]], [[8, 12], [7, 20]], [[32, 12], [33, 20]], [[10, 15], [17, 16.5]], [[30, 15], [23, 16.5]], g_arco(14, 19, 1.6, 1.6), g_arco(26, 19, 1.6, 1.6), [[20, 17], [17, 25], [20, 27], [23, 25]], g_arco(3, 30, 9, 8.5, -1.2, 5.1), g_arco(37, 30, 9, 8.5, -1.9, 4.4), [[-1, 20], [4, 22], [9, 19]], [[31, 19], [36, 22], [41, 20]], g_arco(3, 31, 3.4, 3.4), g_arco(3, 31, 0.8, 0.8), g_arco(37, 31, 3.4, 3.4), g_arco(37, 31, 0.8, 0.8), [[20, 29], [15, 31], [12, 29]], [[20, 29], [25, 31], [28, 29]], [[12, 36], [15, 45], [17.5, 39], [20, 50], [22.5, 39], [25, 45], [28, 36]]],
  // la montaña de barras con un hombrecillo abrazado a la de arriba (48 × 46)
  barras: [...[0, 1, 2, 3].flatMap((f) => Array.from({ length: 4 - f }, (_, i) => { const x = f * 6 + i * 12, y = 45 - f * 7.5; return [[x, y], [x + 9.5, y], [x + 11.5, y - 5.5], [x + 2, y - 5.5], [x, y]]; })), g_arco(24, 8, 3.6, 3.6), [[19, 5], [29, 5]], [[21, 5], [22, 1], [27, 1], [28, 5]], [[24, 12], [24, 17]], [[24, 13], [17, 18], [15, 23]], [[24, 13], [31, 18], [34, 23]], [[8, 14], [4, 10]], [[40, 14], [44, 10]], [[5, 22], [0, 20]], [[43, 22], [48, 20]]],
  // la corona boca abajo, de la que se caen las monedas (34 × 40)
  corona: [[[2, 2], [32, 2], [31, 8], [3, 8], [2, 2]], [[3, 8], [5, 21], [11, 12], [17, 25], [23, 12], [29, 21], [31, 8]], g_arco(5, 23.5, 2.2, 2.2), g_arco(17, 27.5, 2.2, 2.2), g_arco(29, 23.5, 2.2, 2.2), g_arco(9, 5, 1.2, 1.2), g_arco(17, 5, 1.2, 1.2), g_arco(25, 5, 1.2, 1.2), g_arco(10, 33, 3.4, 2), [[9, 33], [11, 33]], g_arco(23, 36, 3.4, 2), [[22, 36], [24, 36]], [[10, 27], [10, 29]], [[23, 30], [23, 32]]],
  // la mano que señala (40 × 16)
  dedo: [[[0, 5], [14, 4], [17, 1], [25, 0], [32, 2], [33, 13], [25, 15], [17, 14], [15, 9], [1, 9], [0, 5]], [[17, 6], [23, 6]], [[16.5, 10], [23, 10]], [[19, 1], [22, 4], [27, 4]], [[34, 0], [39, 0], [39, 15], [34, 15], [34, 0]], [[36.5, 3], [36.5, 12]]],
  // la bolsa de oro que se escapa corriendo y saca la lengua (28 × 38)
  bolsa: [g_arco(14, 19, 10, 10.5, -1.15, 4.3, 18), [[9, 9], [11, 7], [17, 7], [19, 9]], [[11, 7], [7, 1], [12, 3], [14, 0], [17, 3], [21, 1], [17, 7]], g_arco(11, 16, 1.6, 2), g_arco(18, 16, 1.6, 2), g_arco(14.5, 20, 5.5, 4, 0.1, 3.04, 8), [[15, 24], [15.5, 28], [18, 28], [18.5, 23.6]], [[10, 29], [7, 34], [2, 34]], [[18, 29], [22, 34], [27, 32]], [[4, 18], [-1, 14], [-3, 17]], [[24, 18], [29, 22], [31, 19]], [[-7, 24], [-2, 24]], [[-9, 28], [-1, 28]]],
  // el barco que se hunde de tan cargado (34 × 32)
  barco: [[[3, 18], [31, 13], [29, 22], [8, 26], [3, 18]], [[16, 16], [13, 1]], [[13, 2], [25, 8], [15, 12], [13, 2]], g_arco(10, 15, 2.4, 2), g_arco(20, 13, 2.4, 2), g_arco(15, 13, 2.4, 2), [[-1, 27], [3, 24], [7, 27], [11, 24], [15, 27], [19, 24], [23, 27], [27, 24], [31, 27], [35, 24]], [[4, 31], [8, 29], [12, 31], [16, 29], [20, 31]]],
  // el ratón que se lleva una moneda (32 × 18)
  raton: [g_arco(14, 11, 9, 6, 2.9, 6.5, 10), [[5, 13], [23, 13]], [[23, 13], [27, 10], [22, 6]], g_arco(18, 4.5, 2.8, 2.8), g_arco(23, 9, 0.8, 0.8), [[5, 11], [0, 8], [-4, 11], [-8, 8]], [[9, 13], [8, 16]], [[18, 13], [19, 16]], g_arco(30, 13, 3.6, 3.6), g_arco(30, 13, 1, 1)],
  // el ojo que vigila (26 × 14)
  ojo: [[[0, 8], [6, 3], [13, 1], [20, 3], [26, 8], [20, 12], [13, 14], [6, 12], [0, 8]], g_arco(16, 7.5, 4, 4), g_arco(17, 7.5, 1.4, 1.4), [[5, 1], [3, -3]], [[12, -1], [12, -5]], [[19, 0], [22, -4]]],
};

const G_LARGO = Object.fromEntries(Object.entries(G_PINTA).map(([k, D]) => [k, D.reduce((s, p) => s + p.reduce((a, q, i) => (i ? a + Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) : 0), 0), 0)]));

// g_pinta: dibuja la pintada k con su esquina en (x0, y0) y la escala s, hasta la fracción u; carbón con su grano y su polvillo; f, lo negro que está (1; menos, medio borrada). Devuelve la punta del trazo
function g_pinta(R, k, x0, y0, s, u = 1, f = 1, c = hex('#1e1a22')) {
  const D = G_PINTA[k]; let q = G_LARGO[k] * g_lim(u), pu = [x0 + D[0][0][0] * s, y0 + D[0][0][1] * s]; if (u <= 0) return pu;
  for (const p of D) { for (let i = 1; i < p.length && q > 0; i++) { const [a, b] = p[i - 1], [d, e] = p[i], l = Math.hypot(d - a, e - b), n = Math.max(1, Math.ceil(l * s * 1.4)), m = Math.min(1, q / Math.max(0.01, l)); for (let j = 0; j <= n * m; j++) { const x = x0 + (a + (d - a) * j / n) * s, y = y0 + (b + (e - b) * j / n) * s, X = Math.round(x), Y = Math.round(y), g = h(X, Y, 951); pu = [X, Y]; g_tinta(R, X, Y, c, f * (g > 0.1 ? 0.92 : 0.5)); g_tinta(R, X + 1, Y, c, f * (g > 0.35 ? 0.72 : 0.3)); if (g > 0.72) g_tinta(R, X, Y + 1, c, f * 0.45); if (g > 0.93) g_tinta(R, X + 1, Y + 3, c, f * 0.22); } q -= l; } if (q <= 0) break; }
  return pu;
}

const G_NOC = g_r('#10182c', '#18233c', '#243452', '#34486a', '#4a6284', '#647e9c', '#849eb2', '#a8bec6', '#cadad6');

// — 'noche': la pared en escorzo, con la luna, el farol y los tres carbones —
const g_casaT = (x) => 60 - (x - 62) * 0.045, g_casaB = (x) => 147 + (x - 62) * 0.022;   // el alero y el pie de la pared

const G_FAR = [172, 68];   // el farol de la pared

const G_SITIOS = [['cara', 122, 84, 0.98], ['barras', 184, 90, 0.96], ['corona', 254, 88, 1]];   // lo que pinta cada soldado

function g_nocheFijo(R) {
  const N = G_NOC;
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, g_tono(N, 0.1 + y / 150 * 3.1 + (g_ruido(x / 40, y / 9, 961) - 0.5) * 0.9 + 1.7 * Math.exp(-Math.hypot(x - 27, (y - 43) * 1.1) / 22), x, y, 0.9));
  // los volcanes con su nieve, el lago con la luna y las casas del pueblo
  for (let x = 0; x < 64; x++) { const a = 96 - Math.max(0, 25 - Math.abs(x - 14) * 1.05) - g_ruido(x / 4, 1, 962) * 3, b = 98 - Math.max(0, 15 - Math.abs(x - 47) * 0.62) - g_ruido(x / 5, 2, 962) * 3, y0 = Math.min(a, b); for (let y = Math.round(y0); y < 112; y++) R.pset(x, y, y < y0 + 7 - g_ruido(x / 2, 3, 962) * 5 && y < 90 ? g_tono(N, x < 14 ? 6.4 : 5, x, y) : g_tono(N, 2.2 + (y - y0) * 0.035, x, y)); for (let y = 104; y < 118; y++) R.pset(x, y, g_tono(N, 3 + (Math.abs(x - 27) < 7 + (y - 104) * 0.4 && (x + y * 3) % 5 < 2 ? 3 : 0) + (g_ruido(x / 6, y, 963) - 0.5), x, y)); }
  const casita = (x, yb, w, al) => { for (let y = yb - al; y <= yb; y++) for (let i = 0; i <= w; i++) R.pset(x + i, y, i === 0 || y === yb - al ? N[7] : i > w * 0.7 ? N[3] : g_tono(N, 5.2 + (h(x + i, y, 964) - 0.5), x + i, y)); R.rect(x, yb - al + 2, x + w, yb - al + 2, hex('#5a3040')); R.rect(x + 3, yb - 6, x + 5, yb, N[0]); }; casita(4, 126, 15, 11); casita(24, 122, 11, 8); casita(37, 129, 17, 13);
  for (const [x, y, r] of [[-2, 112, 13], [22, 118, 7], [56, 108, 12]]) for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i, j * 1.1) / r + (g_ruido((x + i) / 2.6, (y + j) / 2.6, 965) - 0.5) * 0.5; if (d < 0.9) R.pset(x + i, y + j, g_tono(g_r('#0c1a22', '#14292e', '#1e3c3c', '#305650'), 1.7 - i / r * 0.9 - j / r * 0.8, x + i, y + j)); }
  // el suelo de tierra y guijarros, con las rodadas
  for (let y = 126; y < 180; y++) for (let x = 0; x < 320; x++) { if (x < 62 && y < 130) continue; const z = (y - 100) / 60; let v = 2.6 + (g_ruido(x / (9 * z), y / 3, 966) - 0.5) * 1.9 + (g_ruido(x / 40, y / 10, 967) - 0.5) * 1.1; const cx = Math.floor(x / (7 * z)), ly = Math.log(y - 100) * 17, cy = Math.floor(ly); if (h(h(cx, 3, 968) * 97, cy, 969) > 0.88) { const u = x / (7 * z) - cx, w = ly - cy, d = Math.hypot(u - 0.5, w - 0.5); if (d < 0.42) v = 4.4 - w * 2.4 - (u - 0.4); else if (d < 0.55 && w > 0.5) v -= 1.4; } if (Math.abs(y - 171 - Math.sin(x / 40) * 1.5) < 1.6) v -= 0.8; R.pset(x, y, g_tono(N, v, x, y)); }
  // la pared de cal: brochazos, grietas, desconchones de adobe, el rodapié de piedra y la sombra del alero
  for (let x = 50; x < 320; x++) { const T = g_casaT(Math.max(62, x)) + (x < 62 ? (62 - x) * 0.5 : 0), B = g_casaB(Math.max(62, x)) - (x < 62 ? (62 - x) * 0.55 : 0); for (let y = Math.round(T); y <= B; y++) { const r = y - T, q = B - y, lado = x < 62; let v = lado ? 3.1 : 6.1 - (x - 62) * 0.0035 + (g_ruido(x / 13, y / 5, 971) - 0.5) * 1.3 + (g_ruido(x / 3, y / 17, 972) - 0.5) * 0.8 - g_lim((B - 26 - y) / -26) * 0.7; if (Math.abs(x - 62) < 1) v = 7.4; if (r > 5 && r < 14 && !lado) v -= 1.9 * (1 - (r - 5) / 9);
    let c = g_tono(N, v, x, y); const de = g_ruido(x / 9, y / 6, 973) + (q < 26 ? 0.16 : 0); if (!lado && de > 0.87 && q > 11) c = de > 0.9 ? ((y % 5 === 0 || (x + (Math.floor(y / 5) & 1) * 6) % 12 === 0) ? N[1] : hex('#5e4c54')) : N[3]; if (q < 11) { const f = Math.floor(q / 5.5), X = x + f * 9 + Math.floor(h(f, x >> 5, 974) * 3), u = X % 15, w = q - f * 5.5; c = u < 1 || w < 1 ? N[0] : g_tono(N, (lado ? 1.8 : 3) + (h(Math.floor(X / 15), f, 975) - 0.5) * 1.5 + (w > 4.2 ? 1 : 0), x, y); } if (r < 5) c = r < 1 ? N[8] : r < 3 ? N[lado ? 4 : 7] : r < 4 ? N[1] : N[lado ? 2 : 5]; R.pset(x, y, c); }
    for (let k = 1; k < 5; k++) g_tinta(R, x, Math.round(B) + k, G_K, 0.5 - k * 0.1); }
  for (const [a, b] of [[100, 74], [236, 62], [300, 104]]) { let x = a, y = b; for (let k = 0; k < 16; k++) { R.pset(x, y, N[3]); if (k % 5 === 2) R.pset(x + 1, y, N[3]); x += Math.round((h(k, a, 976) - 0.45) * 2.6); y += 1 + (k & 1); } }
  // las vigas que asoman bajo el alero, con su sombra larga, y las canales de barro
  for (let x = 72; x < 320; x += 17) { const y = Math.round(g_casaT(x)) + 7; for (let k = 0; k < 13; k++) g_tinta(R, x + 3 + Math.round(k * 0.35), y + 4 + k, N[1], 0.4 - k * 0.024); R.rect(x, y, x + 4, y + 4, G_K); R.rect(x + 1, y + 1, x + 3, y + 3, hex('#4a3a44')); R.pset(x + 1, y + 1, hex('#8a7480')); }
  // el portón de la derecha (cerrado, con sus clavos) y el ventanuco con su reja
  R.rect(298, 96, 319, 152, G_K); for (let y = 98; y < 152; y++) for (let x = 300; x < 320; x++) R.pset(x, y, (x - 300) % 6 === 0 ? hex('#1a1220') : (y % 13 === 4 && (x - 300) % 6 === 3) ? N[6] : g_tono(g_r('#241a28', '#3a2a34', '#54404a', '#705a62'), 1.6 + (g_ruido(x, y / 7, 977) - 0.5) * 1.6, x, y)); R.rect(294, 92, 319, 96, hex('#3a2e3a')); R.rect(294, 92, 319, 92, N[5]);
  R.rect(80, 88, 97, 108, G_K); R.rect(82, 90, 95, 106, N[0]); for (const x of [84, 88, 92]) { R.rect(x, 90, x + 1, 106, hex('#3a3442')); R.pset(x, 92, N[5]); } R.rect(78, 109, 99, 111, N[7]); R.rect(78, 112, 99, 112, N[2]);
}

function g_casaNoche(R, t, o) {
  const N = G_NOC; R.buf.set(g_capa(R, 'casa-noche', () => g_nocheFijo(R)));
  // las estrellas, la luna con su halo y las nubes que le pasan por delante, recortadas al cielo
  for (let k = 0; k < 64; k++) { const x = Math.floor(h(k, 1, 981) * 320), y = Math.floor(h(k, 2, 981) ** 1.3 * 56); if (y > (x < 62 ? 60 : g_casaT(x) - 2)) continue; const f = Math.sin(t * (1 + h(k, 3, 981) * 2) + k); if (f > -0.4) R.pset(x, y, f > 0.6 ? N[8] : N[6]); if (k % 13 === 0 && f > 0.8 && !(x > 274 && y < 46)) for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) R.pset(x + i, y + j, N[4]); }
  R.disco(27, 43, 10, (x, y, d) => (d > 0.9 ? hex('#c8d4d8') : g_ruido(x / 3.2, y / 3.2, 982) > 0.62 ? hex('#ccd2cc') : hex('#f2f2e4')));
  R.recorte([0, 20, 319, 57]); for (const [x, y, w, k, v] of [[10, 56, 36, 31, 1.6], [120, 46, 48, 32, 2.2], [262, 47, 42, 33, 1.6]]) g_nube(R, ((x + t * v + 60) % 440) - 60, y, w, k, g_r('#1c2a46', '#2e4060', '#4c6484', '#8aa2b4'), 58); R.recorte(null);
  g_recuerdaTecho(R);
  // las luces del pueblo y el brillo de la luna en el lago
  for (const [x, y] of [[12, 121], [28, 118], [48, 122]]) { const f = Math.sin(t * 6 + x) > -0.6; R.rect(x, y, x + 1, y + 1, f ? C.fuegoL : C.fuego); } for (let k = 0; k < 10; k++) { const y = 105 + (k * 5) % 12, x = Math.round(27 + (h(k, 1, 983) - 0.5) * (10 + (y - 104)) + Math.sin(t * 1.6 + k)); if (Math.sin(t * 2.4 + k * 1.7) > 0) R.rect(x, y, x + 2, y, N[8]); }
  // el farol de hierro y su luz caliente, que parpadea, con dos polillas
  const [fx, fy] = G_FAR, fl = 0.86 + 0.1 * Math.sin(t * 8.3) * Math.sin(t * 5.1) + 0.04 * Math.sin(t * 17); g_brillo(R, fx, fy + 24, 128, 82, hex('#ffb050'), 0.44 * fl, 1.35); g_brillo(R, fx, 164, 118, 17, hex('#ffb050'), 0.3 * fl, 1.2);
  R.linea(fx - 9, fy - 10, fx, fy - 10, G_K); R.linea(fx - 9, fy - 9, fx, fy - 9, hex('#4a4450')); R.linea(fx - 9, fy - 10, fx - 9, fy - 1, G_K); R.linea(fx, fy - 9, fx, fy - 6, G_K); R.poligono([[fx - 5, fy - 2], [fx + 6, fy - 2], [fx + 2, fy - 7], [fx - 1, fy - 7]], G_K); R.rect(fx - 4, fy - 2, fx + 4, fy + 8, G_K); R.rect(fx - 3, fy - 1, fx + 3, fy + 7, hex('#e88a30')); R.rect(fx - 2, fy + 1, fx + 2, fy + 7, C.fuegoL); R.rect(fx - 1, fy + 2 - (Math.floor(t * 9) & 1), fx + 1, fy + 6, C.calL); R.rect(fx, fy - 1, fx, fy + 7, hex('#8a4a1c')); R.rect(fx - 5, fy + 8, fx + 5, fy + 9, G_K);
  // las pintadas viejas, medio borradas, y las que se van haciendo
  g_pinta(R, 'ojo', 134, 64 + 3, 0.8, 1, 0.34); g_pinta(R, 'raton', 200, 134, 0.7, 1, 0.4); g_pinta(R, 'barco', 218, 62, 0.8, 1, 0.34); g_pinta(R, 'dedo', 262, 131, 0.8, g_lim(((o.pinta ?? 0) - 0.72) / 0.28), 1);
  const u = o.pinta ?? 0, puntas = G_SITIOS.map(([k, x, y, s], i) => g_pinta(R, k, x, y, s, g_lim((u - i * 0.04) / (i === 2 ? 0.66 : 0.9)))); if (u > 0.74) puntas[2] = g_pinta(R, 'dedo', 262, 131, 0.8, 0.001 + (u - 0.72) / 0.28, 0);
  for (let k = 0; k < 2; k++) { const a = t * (3.1 + k) + k * 2.6, x = Math.round(fx + Math.cos(a) * (8 + 3 * Math.sin(t * 1.7 + k))), y = Math.round(fy + 3 + Math.sin(a * 1.3) * 7); R.pset(x, y, hex('#f0e4d0')); R.pset(x + (Math.floor(t * 14 + k) & 1 ? 1 : -1), y - 1, hex('#c8b8a8')); }
  // el gato en la azotea y el murciélago
  { const x = 224, y = Math.round(g_casaT(224)) - 1, c = Math.sin(t * 1.4), D = { k: hex('#0a0e1a'), g: hex('#223050'), o: t % 4 < 0.2 ? hex('#0a0e1a') : hex('#e8d860') }; R.sprite(['.k..k.......', '.kkkk.......', 'kokokk......', '.kkkkkkkk...', '..kkkkkkkk..', '...kkkkkkkk.', '...kkgkkkkk.', '...kk.kk.kk.'], x, y - 7, D); for (let i = 0; i < 8; i++) R.pset(x + 11 + Math.round(Math.sin(i * 0.35) * 2 + c * i * 0.2), y + i - 1, D.k); }
  { const u2 = (t * 0.12 + 0.2) % 1, x = Math.round(330 - u2 * 350), y = Math.round(30 + Math.sin(t * 2.2) * 7), a = Math.floor(t * 9) & 1; if (!(x > 274 && y < 46)) { R.rect(x - 1, y, x + 1, y + 1, hex('#0a0e1a')); for (const d of [-1, 1]) { R.pset(x + d * 2, y - a, hex('#0a0e1a')); R.pset(x + d * 3, y - a * 2, hex('#0a0e1a')); R.pset(x + d * 4, y - a, hex('#0a0e1a')); } } }
  return { suelo: 160, libre: [66, 292], puntas, sitios: G_SITIOS.map(([k, x, y, s]) => [x, y, Math.round(x + 44 * s), Math.round(y + 47 * s)]), soldados: [110, 170, 236], farol: G_FAR, luna: [27, 43], pared: [62, 57, 319, 150] };
}

const g_recuerdaTecho = (R) => { const S = g_capa(R, 'casa-noche', () => g_nocheFijo(R)), B = R.buf; for (let x = 50; x < 320; x++) for (let y = Math.max(0, Math.round(g_casaT(Math.max(62, x)))); y < 60; y++) B[y * 320 + x] = S[y * 320 + x]; for (let y = 48; y < 60; y++) for (let x = 0; x < 50; x++) if (y > 53 && S[y * 320 + x] !== B[y * 320 + x] && y > 56) B[y * 320 + x] = S[y * 320 + x]; };

// g_cana: una caña con el carbón atado a la punta, de la mano (x0, y0) a la pared (x1, y1)
export function g_cana(R, x0, y0, x1, y1) { const c = [hex('#e8cc88'), hex('#b8924c')]; R.linea(x0, y0 + 1, x1, y1 + 1, G_K); R.linea(x0, y0, x1, y1, (x, y, k) => (k % 6 === 5 ? c[1] : c[0])); R.rect(x1 - 1, y1 - 1, x1 + 1, y1 + 1, hex('#1a161e')); R.pset(x1 - 1, y1 - 1, hex('#4a4450')); R.rect(x0 - 1, y0 - 1, x0 + 1, y0 + 1, G_K); R.pset(x0, y0, hex('#e8b48c')); }

function g_casaNocheDelante(R, t, o) {
  const u = o.pinta ?? 0; if (o.manos && u > 0 && u < 1) { const p = o.puntas; o.manos.forEach((m, i) => { if (m && p?.[i]) g_cana(R, m[0], m[1], p[i][0], p[i][1]); }); }
  // en primer término, el nopal y el maguey, a contraluz
  g_pega(R, g_capa(R, 'nopal-noche', () => g_nopal(R, 14, 184, true), true));
}

// g_nopal: el nopal y el maguey de primer término; noche: con la luz fría de la luna
function g_nopal(R, x, y, noche) {
  const P = noche ? g_r('#0a1220', '#12202c', '#1e3438', '#34524e', '#6a8e86') : g_r('#1c3a2a', '#2c5a38', '#45804a', '#6aa85c', '#a4d084'), pala = (cx, cy, rx, ry, a) => { const ca = Math.cos(a), sa = Math.sin(a), m = Math.ceil(Math.max(rx, ry)) + 1; for (let j = -m; j <= m; j++) for (let i = -m; i <= m; i++) { const X = i * ca + j * sa, Y = -i * sa + j * ca, d = Math.hypot(X / rx, Y / ry); if (d > 1.1) continue; R.pset(Math.round(cx + i), Math.round(cy + j), d > 0.98 ? P[0] : (Math.round(X) % 4 === 0 && Math.round(Y) % 4 === 0) ? P[4] : g_tono(P, 2.6 - X / rx * 0.9 - Y / ry * 0.8, cx + i, cy + j)); } };
  pala(x + 2, y - 14, 8, 13, 0.1); pala(x - 8, y - 30, 7, 10, -0.5); pala(x + 10, y - 33, 7, 11, 0.45); pala(x - 1, y - 42, 6, 9, -0.1); for (const [i, j] of [[-13, -40], [16, -44], [-2, -52], [3, -50]]) { R.disco(x + i, y + j, 2, P[0]); R.disco(x + i, y + j, 1.4, noche ? hex('#6a3a58') : hex('#d8405a')); }
  for (let k = 0; k < 7; k++) { const a = -2.7 + k * 0.38, L = 17 + (k % 2) * 4; for (let r = 0; r < L; r++) { const w = 2.6 * Math.sin(Math.min(1, (r + 3) / L) * Math.PI * 0.82); for (let i = -w; i <= w; i++) R.pset(Math.round(x + 34 + Math.cos(a) * r - Math.sin(a) * i), Math.round(y - 2 + Math.sin(a) * r + Math.cos(a) * i), Math.abs(i) > w - 0.8 ? P[0] : g_tono(P, 2.2 - i * 0.5 + (k % 2) * 0.5, x + r, y + i)); } }
}

// — 'manana': la misma pared, de frente y a pleno sol, llena de pintadas —
const G_VCASA = [206, 40, 250, 84], G_CAL = [80, 92, 131, 143], G_CALP = g_r('#8a7a72', '#b0a294', '#cfc2ae', '#e6dcc8', '#f4eedd', '#fffaf0'), G_TIE = g_r('#5e4430', '#7e5e40', '#a07c54', '#bf9a6c', '#d8b686', '#ecd2a6');   // la ventana, lo que tapa la cal y las rampas

function g_mananaFijo(R) {
  const P = G_CALP;
  // el muro: brochazos, sombra del alero, humedad, grietas y desconchones de adobe; el rodapié de piedra de volcán
  for (let y = 28; y < 152; y++) for (let x = 0; x < 320; x++) { const r = y - 28, q = 151 - y; let v = 4.5 + (g_ruido(x / 14, y / 5, 991) - 0.5) * 1.2 + (g_ruido(x / 3, y / 20, 992) - 0.5) * 0.8 + (h(x, y, 993) - 0.5) * 0.3 - g_lim((y - 112) / 34) * 0.9; if (r > 5 && r < 15) v -= 2.1 * (1 - (r - 5) / 14); let c = g_tono(P, v, x, y), de = g_ruido(x / 11, y / 7, 994) + (q < 34 ? 0.15 : 0);
    if (de > 0.88 && q > 12 && r > 14) { const f = Math.floor(y / 6), X = x + (f & 1) * 7; c = de < 0.9 ? P[1] : y % 6 === 0 || X % 14 === 0 ? hex('#7a4c36') : g_tono(g_r('#94583c', '#b4744e', '#cc9068'), 1 + (h(Math.floor(X / 14), f, 995) - 0.5) * 1.4, x, y); }
    if (q < 12) { const f = Math.floor(q / 6), X = x + f * 11, u = (X % 19), w = q - f * 6; c = u < 1 || w < 1 ? hex('#3a3440') : g_tono(g_r('#4c4650', '#645c64', '#807678', '#a0948e'), 1.2 + (h(Math.floor(X / 19), f, 996) - 0.5) * 1.7 + (w > 4.6 ? 1 : 0) + (g_ruido(x / 2, y / 2, 997) - 0.5), x, y); }
    if (r < 5) c = r === 0 ? P[5] : r < 3 ? g_tono(P, 3.8 + (h(x >> 3, 1, 998) - 0.5) * 0.8, x, y) : r === 3 ? P[0] : hex('#a89684'); R.pset(x, y, c); }
  for (const [a, b] of [[60, 48], [186, 92], [292, 56], [22, 104]]) { let x = a, y = b; for (let k = 0; k < 18; k++) { R.pset(x, y, P[1]); if (k % 4 === 1) R.pset(x + 1, y, P[1]); x += Math.round((h(k, a, 999) - 0.45) * 2.8); y += 1 + (k & 1); } }
  for (let x = 10; x < 320; x += 19) { for (let k = 0; k < 15; k++) for (let i = 0; i < 4; i++) g_tinta(R, x + i + Math.round(k * 0.6), 39 + k, hex('#7a6a78'), 0.42 - k * 0.022); R.rect(x, 34, x + 4, 38, G_K); R.rect(x + 1, 35, x + 3, 37, G_MAD[4]); R.pset(x + 1, 35, G_MAD[6]); R.pset(x + 2, 36, G_MAD[3]); }
  // el portón bajo la ventana, con el dintel de madera, los clavos y la aldaba
  R.rect(207, 100, 249, 151, P[1]); R.rect(205, 97, 251, 102, G_MAD[3]); R.rect(205, 97, 251, 97, G_MAD[5]); R.rect(205, 103, 251, 103, G_K); R.rect(210, 104, 246, 151, G_K); for (let y = 105; y < 152; y++) for (let x = 211; x <= 245; x++) { const u = (x - 211) % 6, m = x === 228; R.pset(x, y, m ? G_K : u === 0 ? G_MAD[1] : (y % 12 === 6 && u === 3) ? hex('#c8b090') : g_tono(G_MAD, 3.6 + (u === 1 ? 0.7 : 0) + (g_ruido(x, y / 9, 1001) - 0.5) * 1.6 - (y < 110 ? 1.4 : 0), x, y)); } for (const y of [112, 141]) R.rect(211, y, 245, y + 1, hex('#4a4450')); R.disco(233.5, 128, 2.6, G_K); R.disco(233.5, 128, 1.3, G_MAD[3]); R.rect(206, 150, 250, 153, hex('#94888a')); R.rect(206, 150, 250, 150, hex('#c4b8b0')); R.rect(206, 154, 250, 154, G_K);
  // el hueco de la ventana: el cuarto en penumbra, con la cama de dosel
  const [a, b, c, d] = G_VCASA; R.rect(a - 4, b - 5, c + 4, b - 1, G_MAD[4]); R.rect(a - 4, b - 5, c + 4, b - 5, G_MAD[6]); R.rect(a - 4, b, a - 1, d, P[2]); R.rect(c + 1, b, c + 4, d, P[5]); for (let y = b; y <= d; y++) for (let x = a; x <= c; x++) R.pset(x, y, g_tono(g_r('#1e1826', '#2e2434', '#423444', '#5a4a56'), 1.3 + (g_ruido(x / 9, y / 9, 1002) - 0.5) - (y < b + 5 ? 1 : 0) + (x > c - 12 ? 0.6 : 0), x, y)); R.rect(a + 27, b + 6, a + 29, d, G_MAD[3]); R.rect(a + 27, b + 6, a + 27, d, G_MAD[5]); for (let y = b + 6; y < b + 30; y++) for (let x = a + 30; x <= c; x++) if (y - b - 6 < 13 + Math.sin(x * 0.7) * 3 + (x - a - 30) * 0.7) R.pset(x, y, g_tono(g_r('#4a1828', '#6a2434', '#8a3444'), 1 + Math.sin(x * 1.1) * 0.9, x, y)); R.rect(a + 30, d - 9, c, d, hex('#c8bca8')); R.rect(a + 30, d - 9, c, d - 9, hex('#ece2d0'));
  // la calle: tierra apisonada, guijarros, rodadas, hierba al pie y la sombra de la casa
  for (let y = 152; y < 180; y++) for (let x = 0; x < 320; x++) { const z = (y - 122) / 40; let v = 3.6 + (g_ruido(x / (11 * z), y / 3, 1003) - 0.5) * 1.7 + (g_ruido(x / 46, y / 12, 1004) - 0.5) * 1; const cx = Math.floor(x / (8 * z)), ly = Math.log(y - 122) * 12, cy = Math.floor(ly); if (h(h(cx, 3, 1005) * 97, cy, 1008) > 0.9) { const u = x / (8 * z) - cx, w = ly - cy, k = Math.hypot(u - 0.5, w - 0.5); if (k < 0.42) { R.pset(x, y, g_tono(g_r('#6a5c58', '#8c7c74', '#b4a698', '#d8ccba'), 2.6 - w * 2.2, x, y)); continue; } if (k < 0.56 && w > 0.5) v -= 1.5; } if (Math.abs(y - 172 - Math.sin(x / 50) * 1.4) < 1.5 || Math.abs(y - 177 - Math.sin(x / 50) * 1.4) < 1.2) v -= 0.8; if (y < 155) v -= 1.6 - (y - 152) * 0.5; R.pset(x, y, g_tono(G_TIE, v, x, y)); }
  for (let x = 2; x < 320; x += 3) if (h(x, 1, 1006) > 0.55 && !(x > 202 && x < 254)) { const H = 2 + Math.floor(h(x, 2, 1006) * 5); for (let j = 0; j < H; j++) R.pset(x + (j > 2 ? (x & 1 ? 1 : -1) : 0), 153 - j, j > H - 2 ? C.verdeL : C.verde); R.pset(x + 1, 153, C.verdeS); }
  // el banco de piedra con las ollas, a la izquierda, y el poste con la argolla, a la derecha
  R.rect(3, 141, 49, 145, G_K); R.rect(4, 141, 48, 144, hex('#b4a698')); R.rect(4, 141, 48, 141, hex('#e0d4c2')); for (const x of [8, 38]) { R.rect(x - 1, 146, x + 7, 157, G_K); R.rect(x, 146, x + 6, 156, hex('#8c7c74')); R.rect(x, 146, x + 1, 156, hex('#b4a698')); } R.rect(16, 146, 36, 154, hex('#5e4a44')); for (let x = 3; x < 54; x++) g_tinta(R, x, 158, G_K, 0.45);
  const olla = (x, yb, r, k) => { const Q = [g_r('#5e2a1c', '#8e4228', '#b85e38', '#dc8a58', '#f4b888'), g_r('#3e3a3a', '#5e5652', '#80766c', '#a89c8c', '#ccc0ac')][k]; for (let j = -r; j <= r; j++) for (let i = -r - 1; i <= r + 1; i++) { const e = Math.hypot(i / (r + 0.6), j / r); if (e <= 1) R.pset(x + i, yb - r + j, e > 0.88 ? G_K : g_tono(Q, 2.6 - i / r * 1.4 - j / r * 0.9, x + i, yb - r + j)); } R.rect(x - r + 2, yb - r * 2 - 2, x + r - 2, yb - r * 2, Q[2]); R.rect(x - r + 2, yb - r * 2 - 2, x + r - 2, yb - r * 2 - 2, Q[4]); R.rect(x - r + 1, yb - r * 2 - 3, x + r - 1, yb - r * 2 - 3, G_K); R.rect(x - r + 2, yb - r, x + r - 2, yb - r, Q[0]); }; olla(13, 140, 6, 0); olla(28, 140, 5, 1); olla(41, 140, 4, 0);
  R.rect(300, 122, 306, 163, G_K); for (let y = 123; y < 163; y++) for (let x = 301; x <= 305; x++) R.pset(x, y, g_tono(G_MAD, 4.6 - (x - 301) * 0.6 + (g_ruido(x, y / 6, 1007) - 0.5) * 1.3, x, y)); for (let a = 0; a < 6.3; a += 0.2) R.pset(Math.round(303 + Math.cos(a) * 3.4), Math.round(134 + Math.sin(a) * 3.4), hex('#5a5666')); for (let x = 299; x < 314; x++) g_tinta(R, x, 164, G_K, 0.45);
  // las pintadas de esta noche y las de las otras
  g_pinta(R, 'cara', 136, 52, 1.06); g_pinta(R, 'barras', 82, 94, 1); g_pinta(R, 'corona', 256, 88, 1); g_pinta(R, 'dedo', 254, 130, 0.95); g_pinta(R, 'bolsa', 44, 97, 1); g_pinta(R, 'barco', 60, 52, 1.05); g_pinta(R, 'ojo', 102, 54, 0.9, 1, 0.8); g_pinta(R, 'raton', 158, 122, 1.05); g_pinta(R, 'corona', 18, 58, 0.95, 1, 0.55); g_pinta(R, 'bolsa', 288, 60, 0.7, 1, 0.5); g_pinta(R, 'dedo', 3, 110, 0.7, 1, 0.5);
}

// g_postigos: las dos hojas de la ventana; u 0, cerradas; 1, abiertas de par en par contra la pared (y con media pintada en cada una)
function g_postigos(R, u) {
  const [a, b, c, d] = G_VCASA, w = Math.cos(g_lim(u) * Math.PI) * 22;   // lo que se ve de cada hoja: a la derecha de su gozne (cerrada) o a la izquierda (abierta)
  for (const s of [0, 1]) { const gx = s ? c + 1 : a - 1, dir = s ? -1 : 1, n = Math.abs(w), sg = Math.sign(w) * dir; for (let i = 0; i <= n; i++) { const f = i / Math.max(1, n), x = Math.round(gx + sg * i), esc = Math.sin(g_lim(u) * Math.PI) * 5 * f; for (let y = Math.round(b - 1 - esc); y <= d + 1 + esc; y++) { const v = (y - b + 1 + esc) / (d - b + 2 + 2 * esc), B = f > 0.94 || i === 0 || v < 0.03 || v > 0.97; let q = 4 + (g_ruido(f * 20 + s * 9, y / 9, 1011) - 0.5) * 1.6 - (w < 0 ? 0.7 : 0) + (sg < 0 ? 0.4 : -0.2); const tb = Math.floor(f * 4); if (Math.abs(f * 4 - tb) < 0.12) q -= 2; if (Math.abs(v - 0.18) < 0.04 || Math.abs(v - 0.82) < 0.04) q = 5; R.pset(x, y, B ? G_K : g_tono(G_MAD, q, x, y)); } } if (n > 8 && w > 0) { const cx = gx + dir * n * 0.55; for (let k = 0; k < 3; k++) R.linea(cx - dir * n * 0.3, 56 + k * 7, cx + dir * n * 0.3, 52 + k * 7, hex('#2a1c1c')); } }
}

// g_gallina: una gallina que pica, anda un poco y levanta la cabeza
function g_gallina(R, x, y, t, k) {
  const c = [['#d8763a', '#9a4a24', '#f0a860'], ['#f0e8d8', '#b8ac98', '#ffffff'], ['#4a3a3e', '#2a2026', '#7a6266']][k % 3].map((q) => hex(q)), f = (t * 0.55 + k * 0.37) % 1, pica = f < 0.5 && Math.floor(t * 5 + k) % 2 === 0, d = Math.sin(t * 0.21 + k * 2.4) > 0 ? 1 : -1, X0 = Math.round(x + Math.sin(t * 0.21 + k * 2.4) * -9), D = { k: G_K, C: c[0], c: c[1], l: c[2], r: hex('#d8303a'), p: hex('#f0b040') };
  R.rect(X0 - 5, y + 1, X0 + 5, y + 1, z_mez(R.pget(X0, y + 1), G_K, 0.4)); R.sprite(pica ? ['kk.........', 'kck.kkk....', 'kcckCCCkk..', '.kcCClCCCk.', '..kCCCCCCrk', '...kkkkkCk.', '...p..pkpk.', '...p..p....'] : ['.......rr..', 'kk....kCCk.', 'kck...kCkCp', 'kcckkkCCCk.', '.kcCCCCCCk.', '.kCclCCCk..', '..kkCCkk...', '...p..p....'], X0 - 5, y - 7, D, d < 0);
}

function g_casaManana(R, t, o) {
  // el cielo de la mañana sobre la azotea: el volcán, las copas de los ahuehuetes, las nubes y los pájaros
  const S = g_capa(R, 'casa-manana', () => { R.buf.fill(G_NADA); g_mananaFijo(R); }, true), F = g_capa(R, 'casa-manana-cielo', () => { for (let y = 0; y < 60; y++) for (let x = 0; x < 320; x++) R.pset(x, y, g_tono(g_r('#3a82c4', '#5298d2', '#74b2e0', '#9ccaea', '#c8e2ee'), y / 28 * 3.4 + (g_ruido(x / 40, y / 5, 1021) - 0.5) + g_lim((x - 200) / 120) * 0.6, x, y)); });
  R.buf.set(F); R.recorte([0, 0, 319, 29]); for (const [x, y, w, k, v] of [[210, 22, 46, 41, 1.4], [330, 27, 60, 42, 1.4], [40, 31, 40, 43, 1.4]]) g_nube(R, ((x + t * v + 60) % 440) - 60, y, w, k, G_NUB, 30);
  for (let x = 176; x < 262; x++) { const y0 = 28 - Math.max(0, 20 - Math.abs(x - 216) * 0.62) + g_ruido(x / 3, 1, 1022) * 2; for (let y = Math.round(y0); y < 29; y++) R.pset(x, y, y < y0 + 5 + g_ruido(x / 2, 2, 1022) * 4 && Math.abs(x - 216) < 16 ? (x < 214 ? hex('#f4f8fa') : hex('#b8c8dc')) : g_tono(g_r('#4c5c88', '#62749c', '#8294b4'), x < 214 ? 1.6 : 0.8, x, y)); } for (let k = 0; k < 5; k++) { const q = (t * 0.12 + k / 5) % 1; R.disco(216 + q * 14, 8 - q * 6, 1 + q * 2.6, (X, Y) => z_mez(R.pget(X, Y), hex('#e4e8ee'), 0.6 * (1 - q))); }
  for (const [x, y, r] of [[-3, 26, 15], [17, 31, 13], [268, 33, 12], [289, 34, 13], [312, 32, 14]]) for (let j = -r; j <= 2; j++) for (let i = -r; i <= r; i++) { const X = x + i + Math.round(Math.sin(t * 1.2 + x + j * 0.2) * (r + j < 6 ? -0.6 : 0)), Y = y + j, d = Math.hypot(i, j * 1.15) / r + (g_ruido((x + i) / 2.8, Y / 2.8, 1023) - 0.5) * 0.55; if (d < 0.88) R.pset(X, Y, g_tono(g_r('#1e4a30', '#2e6a3a', '#4a8c44', '#76b254', '#a8d470'), 2 - i / r * 1.1 - j / r * 0.9 - 0.6 + (g_ruido((x + i) / 1.6, Y / 1.6, 1024) - 0.5) * 1.6, X, Y)); }
  for (let k = 0; k < 3; k++) { const x = ((t * 15 + k * 9) % 420) - 40, y = 14 + Math.sin(t * 1.3 + k) * 3 + k * 3; if (x > 170 && x < 276) { const a = Math.sin(t * 10 + k * 2) > 0 ? 1 : -1; R.pset(x, y, hex('#2a3448')); R.pset(x - 1, y - a, hex('#2a3448')); R.pset(x + 1, y - a, hex('#2a3448')); } } R.recorte(null);
  g_pega(R, S);
  // en la azotea: la ropa tendida que ondea y la paloma
  for (const [x0, c, k] of [[126, '#f0e8d8', 0], [140, '#5a8ac0', 1], [152, '#c85a4a', 2]]) for (let i = 0; i < 10; i++) for (let j = 0; j < 7; j++) { const d = Math.round(Math.sin(t * 3 + i * 0.5 + k) * j * 0.16); R.pset(x0 + i + Math.round(Math.sin(t * 2 + k) * j * 0.14), 21 + j + (d > 0 ? 0 : d), i === 0 || i === 9 ? z_mez(hex(c), G_K, 0.4) : z_mez(hex(c), Math.sin(t * 3 + i * 0.7 + k) > 0 ? C.calL : G_K, 0.14)); } R.linea(120, 20, 166, 20, hex('#6a5a4a')); for (const x of [119, 166]) R.rect(x, 17, x + 1, 28, G_MAD[3]);
  { const x = Math.round(72 + Math.sin(t * 0.4) * 9), b = Math.floor(t * 4) & 1; R.rect(x, 25, x + 4, 26, hex('#8a92a8')); R.rect(x + 1, 27, x + 3, 27, hex('#6a7288')); R.rect(x + 4 + b, 23, x + 5 + b, 24, hex('#6a7288')); R.pset(x + 6 + b, 24, C.oro); R.pset(x - 1, 25, hex('#6a7288')); }
  // la franja recién encalada: cae a brochazos, de arriba abajo, gotea y se queda más blanca; encima, al final, sale otra pintada
  const cal = o.cal ?? 0, [cx0, cy0, cx1, cy1] = G_CAL, nb = 6, bw = (cx1 - cx0) / nb, q = g_lim(cal / 0.72) * nb; let brocha = [cx0 + 4, cy0 + 6];
  if (cal > 0) { for (let k = 0; k < nb; k++) { const f = g_lim(q - k); if (f <= 0) break; const baja = k % 2 === 0, x0 = Math.round(cx0 + k * bw); for (let x = x0 - 1; x < x0 + bw + 1; x++) { const n = h(x, k, 1031) * 5, a = cy0 - n, b = cy1 - h(x, 9, 1031) * 6; for (let y = Math.round(a); y <= b; y++) { const v = (y - a) / (b - a); if (baja ? v > f : 1 - v > f) continue; R.pset(x, y, g_tono(g_r('#d8dce0', '#eceef0', '#ffffff'), 1.35 + Math.sin(x * 1.9) * 0.5 + (g_ruido(x, y / 14, 1032) - 0.5) * 0.9, x, y)); } if (f >= 1 && x % 7 === 3) { const L = Math.min(9, (q - k - 1) * 5 + h(x, 1, 1033) * 3); for (let j = 0; j < L; j++) R.pset(x, Math.round(b) + j, hex('#f4f6f8')); } } brocha = [Math.round(x0 + bw / 2), Math.round(baja ? cy0 + (cy1 - cy0) * f : cy1 - (cy1 - cy0) * f)]; }
    if (cal > 0.74) g_pinta(R, 'corona', 87, 93, 1.16, (cal - 0.74) / 0.24); }
  // el cubo de cal con su brocha
  { const x = 114, y = 162; R.poligono([[x, y - 11], [x + 13, y - 11], [x + 11, y + 1], [x + 2, y + 1]], (X, Y) => (Y === y - 7 || Y === y - 2 ? hex('#6a6470') : g_tono(G_MAD, 4.8 - (X - x) * 0.16 - (X % 3 === 0 ? 0.9 : 0), X, Y))); R.rect(x, y - 13, x + 12, y - 12, C.calL); R.rect(x + 1, y - 11, x + 11, y - 11, hex('#d8d4d0')); R.linea(x - 1, y - 12, x + 1, y, G_K); R.linea(x + 13, y - 12, x + 11, y, G_K); R.rect(x + 2, y + 1, x + 11, y + 1, G_K); for (let i = 0; i < 17; i++) g_tinta(R, x + 1 + i, y + 2, G_K, 0.4); for (const [i, j] of [[3, -9], [4, -8], [4, -6], [9, -9]]) R.pset(x + i, y + j, C.calL); if (!(cal > 0 && cal < 0.72)) { R.linea(x + 8, y - 13, x + 15, y - 25, G_MAD[2]); R.linea(x + 7, y - 13, x + 14, y - 25, G_MAD[5]); } }
  // la sombra de las ramas de un pirul, que se mece en la pared; las hojas de la ventana y las gallinas
  { const M = new Set(), hoja = (x, y, a) => { const c = Math.cos(a), q = Math.sin(a); for (let r = 0; r < 7; r++) { const w = Math.sin((r + 0.6) / 7 * Math.PI) * 1.9; for (let k = -w; k <= w; k += 0.8) M.add(Math.round(y + q * r + c * k) * 320 + Math.round(x + c * r - q * k)); } };
    for (const [y0, L, a0, k] of [[40, 52, 2.9, 0], [58, 62, 2.72, 1], [84, 46, 2.5, 2], [104, 30, 2.62, 3]]) { const a = a0 + Math.sin(t * 0.9 + k) * 0.05; for (let r = 0; r < L; r++) { const x = 322 + Math.cos(a) * r, y = y0 + Math.sin(a) * r + (r / L) ** 2 * 7; M.add(Math.round(y) * 320 + Math.round(x)); if (r > 6 && r % 5 === 0) for (const s of [-1, 1]) hoja(x, y, a + s * (0.75 + h(r, k, 1041) * 0.4) + Math.sin(t * 1.7 + r * 0.4 + k) * 0.13); } hoja(322 + Math.cos(a) * L, y0 + Math.sin(a) * L + 7, a); }
    for (const i of M) { const x = i % 320, y = Math.floor(i / 320); if (x < 320 && y > 38 && y < 150) g_tinta(R, x, y, hex('#8078a0'), 0.3); } }
  g_postigos(R, o.abre ?? 0); if (o.gallinas !== false) { g_gallina(R, 40, 172, t, 0); g_gallina(R, 196, 174, t, 1); g_gallina(R, 288, 171, t, 2); }
  return { suelo: 162, libre: [56, 296], ventana: [206, 40, 250, 80], cortes: { x: 220, suelo: 87 }, pintor: { x: 62, suelo: 162 }, puerta: [210, 104, 246, 151], cubo: [114, 149, 127, 163], franja: G_CAL, brocha };
}

// delante: el alféizar con sus claveles y las hojas de la ventana (tapan a Cortés de cintura para abajo), la brocha de la cal y el nopal
function g_casaMananaDelante(R, t, o) {
  const [a, b, c, d] = G_VCASA; g_postigos(R, o.abre ?? 0); R.rect(a - 6, 80, c + 6, 84, hex('#d8ccba')); R.rect(a - 6, 80, c + 6, 80, C.calL); R.rect(a - 6, 85, c + 6, 85, G_K); for (let x = a - 4; x < c + 9; x++) for (let k = 1; k < 4; k++) g_tinta(R, x, 85 + k, hex('#6a5a68'), 0.4 - k * 0.09);
  R.rect(a - 3, 73, a + 6, 79, G_K); R.rect(a - 2, 74, a + 5, 79, hex('#b85e38')); R.rect(a - 2, 74, a - 1, 79, hex('#dc8a58')); R.rect(a - 4, 72, a + 7, 73, hex('#c87048')); for (const [i, j, f] of [[-1, -7, 0], [3, -9, 1], [6, -6, 0], [1, -4, 2], [5, -3, 2]]) { const s = Math.round(Math.sin(t * 1.5 + i) * 0.6); R.linea(a + 1, 72, a + i + s, 72 + j, C.verdeS); if (f < 2) { R.disco(a + i + s + 0.5, 72 + j + 0.5, 1.8, hex('#e0485a')); R.pset(a + i + s, 72 + j, hex('#f8a8a8')); } else R.disco(a + i, 72 + j, 1.4, C.verde); }
  const cal = o.cal ?? 0; if (cal > 0 && cal < 0.72) { const [cx0, cy0, cx1, cy1] = G_CAL, nb = 6, q = cal / 0.72 * nb, k = Math.min(nb - 1, Math.floor(q)), f = q - k, x = Math.round(cx0 + (k + 0.5) * (cx1 - cx0) / nb), y = Math.round(k % 2 === 0 ? cy0 + (cy1 - cy0) * f : cy1 - (cy1 - cy0) * f), m = o.mano ?? [x - 12, 150]; R.linea(m[0], m[1] + 1, x, y + 1, G_K); R.linea(m[0], m[1], x, y, hex('#c8a068')); R.rect(x - 5, y - 3, x + 5, y + 3, G_K); R.rect(x - 4, y - 2, x + 4, y - 1, G_MAD[4]); R.rect(x - 4, y, x + 4, y + 2, C.calL); for (let i = -4; i <= 4; i += 2) R.pset(x + i, y + 3, C.calL); R.rect(m[0] - 1, m[1] - 1, m[0] + 1, m[1] + 1, G_K); R.pset(m[0], m[1], hex('#e8b48c')); }
}

// J_ORILLA y J_NORTE: { encuadre: { camara: [pinta, pintaDelante] } }; j_vista pinta la vista pedida y apunta sus bases; j_vistaD, lo que va por delante de los personajes
const j_cual = (V, o, def) => { const e = V[o.encuadre] ? o.encuadre : def, c = V[e][o.camara] ? o.camara : 'general'; return [e, c, V[e][c]]; };

const j_vista = (R, t, o, f, V, def) => { const [e, c, v] = j_cual(V, o, def); R.recorte(null); const g = v[0](R, t, o); R.recorte(null); for (const b of j_BASES[`${f} ${e} ${c}`] ?? []) R.base(...b); return { encuadre: e, camara: c, ...g }; };

const j_vistaD = (R, t, o, V, def) => { const v = j_cual(V, o, def)[2]; R.recorte(null); v[1]?.(R, t, o); R.recorte(null); };

// j_BASES: lo que se apoya en el suelo de cada vista, [x0, y0, x1, y1 (donde pisa), nombre], para el aviso PIES de medir-planos --orden
const j_BASES = {
  'orilla rescate general': [[42, 138, 62, 151, 'la canasta'], [29, 144, 45, 154, 'la canasta chica'], [126, 130, 196, 157, 'el montón de oro'], [243, 108, 289, 150, 'la red tendida']],
  'orilla amanecer general': [[228, 60, 319, 160, 'el ahuehuete']],
  'orilla puesto general': [[18, 155, 54, 170, 'el metate'], [238, 138, 292, 157, 'el fogón'], [291, 135, 317, 158, 'la olla grande'], [103, 64, 109, 156, 'el poste'], [223, 64, 229, 156, 'el poste']],
  'orilla ejercito general': [[0, 132, 46, 158, 'el maguey'], [24, 163, 52, 176, 'las piedras'], [149, 166, 167, 175, 'la piedra']],
  'norte cargadores general': [], 'norte polvo general': [],
  'norte desierto general': [[176, 152, 184, 178, 'el poste de la cerca']],
  'norte desierto cerca': [[92, 101, 212, 151, 'la piedra'], [262, 106, 306, 150, 'el nopal']],
};

const j_K = hex('#17121e');   // el contorno de todo lo pequeño

const j_lim = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);

const j_suave = (a, b, v) => { const u = j_lim((v - a) / (b - a)); return u * u * (3 - 2 * u); };

// ruido suave y ruido de tres octavas (0–1)
const j_vn = (x, y, k = 0) => { const a = Math.floor(x), b = Math.floor(y), u = x - a, v = y - b, s = u * u * (3 - 2 * u), w = v * v * (3 - 2 * v); return lerp(lerp(h(a, b, k), h(a + 1, b, k), s), lerp(h(a, b + 1, k), h(a + 1, b + 1, k), s), w); };

const j_fbm = (x, y, k = 0) => j_vn(x, y, k) * 0.55 + j_vn(x * 2.1, y * 2.1, k + 1) * 0.3 + j_vn(x * 4.3, y * 4.3, k + 2) * 0.15;

// el tono v (0 … n − 1, con decimales) de una rampa, tramado 4×4
const j_ton = (P, v, x, y) => { const i = Math.floor(v), k = v - i > z_bay(x, y) ? i + 1 : i; return P[k < 0 ? 0 : k > P.length - 1 ? P.length - 1 : k]; };

const j_ram = (...c) => c.map((s) => hex(s));

const j_R = (v) => Math.round(v);

// los búferes fijos: j_fijo, una capa que se pinta una vez (transparente donde nadie pinta) y j_pon, que la copia encima de lo que haya, con su desplazamiento
const j_FIJOS = {};

const j_fijo = (R, k, f) => { if (!j_FIJOS[k]) { const b = R.nuevo(), p = R.usar(b); try { f(); } finally { R.usar(p); } j_FIJOS[k] = b; } return j_FIJOS[k]; };

const j_pon = (R, b, dx = 0, y0 = 0, y1 = 179) => { const B = R.buf; dx = Math.round(dx); for (let y = y0; y <= y1; y++) for (let x = Math.max(0, dx), i = y * 320 + x - dx, e = Math.min(320, 320 + dx); x < e; x++, i++) if (b[i]) B[y * 320 + x] = b[i]; };

// mezcla el píxel que hay con el color c (a: cuánto)
const j_tiñe = (R, x, y, c, a) => { x = Math.round(x); y = Math.round(y); if (x < 0 || x > 319 || y < 0 || y > 179) return; const q = R.pget(x, y); if (q) R.pset(x, y, z_mez(q, c, a)); };   // en una capa transparente no mancha lo que está vacío: las sombras se pintan fuera de los búferes

// un halo tramado (u, la fuerza) y una sombra ovalada en el suelo
const j_halo = (R, cx, cy, r, c, u, ry = r) => { for (let j = -ry; j <= ry; j++) for (let i = -r; i <= r; i++) { const d = 1 - Math.hypot(i / r, j / ry); if (d <= 0) continue; const a = d * u + (z_bay(j_R(cx + i), j_R(cy + j)) - 0.5) * 0.12; if (a > 0.05) j_tiñe(R, cx + i, cy + j, c, Math.min(0.85, a)); } };

const j_sombra = (R, cx, y, rx, ry = 2, a = 0.4, c = j_K) => { for (let j = -ry; j <= ry; j++) for (let i = -rx; i <= rx; i++) if ((i / (rx + 0.4)) ** 2 + (j / (ry + 0.4)) ** 2 <= 1) j_tiñe(R, cx + i, y + j, c, a * ((i / rx) ** 2 > 0.6 ? 0.6 : 1)); };

// j_lapiz(): un dibujo pequeño suelto, con su contorno solo: p (punto), r (rectángulo), l (línea de grueso g), d (disco), g (rejilla de letras con su paleta).
// pinta(R, o): o.k, el color del contorno (null, sin él); o.a, transparencia (0–1); o.sil, un color (o función (x, y, c)) que lo vuelve silueta; o.f(x, y, c), si se da, pinta cada punto a su manera
const j_lapiz = () => {
  const M = new Map(), p = (x, y, c) => { x = Math.round(x); y = Math.round(y); M.set((y + 200) * 1000 + x + 300, c); };
  const r = (x0, y0, x1, y1, c) => { for (let y = Math.round(y0); y <= Math.round(y1); y++) for (let x = Math.round(x0); x <= Math.round(x1); x++) p(x, y, c); };
  const l = (x0, y0, x1, y1, c, g = 1) => { const n = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)))); for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, y = y0 + (y1 - y0) * i / n; for (let a = 0; a < g; a++) for (let b = 0; b < g; b++) p(x + a - (g - 1) / 2, y + b - (g - 1) / 2, typeof c === 'function' ? c(i / n, a, b) : c); } };
  const d = (cx, cy, rx, ry, c) => { for (let j = -Math.ceil(ry); j <= ry; j++) for (let i = -Math.ceil(rx); i <= rx; i++) if ((i / (rx + 0.3)) ** 2 + (j / (ry + 0.3)) ** 2 <= 1) p(cx + i, cy + j, typeof c === 'function' ? c(i / rx, j / ry, Math.round(cx + i), Math.round(cy + j)) : c); };
  const g = (G, x, y, dir, P) => G.forEach((f, j) => { for (let i = 0; i < f.length; i++) { const c = P[f[i]]; if (c) p(dir > 0 ? x + i : x + f.length - 1 - i, y + j, c); } });
  const pinta = (R, o = {}) => {
    const f = o.f ?? (o.a != null ? (x, y, c) => j_tiñe(R, x, y, c, o.a) : R.pset), s = o.sil, k = o.k === undefined ? j_K : o.k;
    if (k) for (const q of M.keys()) for (const e of [1, -1, 1000, -1000]) if (!M.has(q + e)) { const x = (q + e) % 1000 - 300, y = Math.floor((q + e) / 1000) - 200; f(x, y, s ? (typeof s === 'function' ? s(x, y, k) : s) : k); }
    for (const [q, c] of M) { const x = q % 1000 - 300, y = Math.floor(q / 1000) - 200; f(x, y, s ? (typeof s === 'function' ? s(x, y, c) : s) : c); }
  };
  return { M, p, r, l, d, g, pinta };
};

// el cielo tramado: P, la rampa de arriba abajo hasta y1; vetas largas y finas (o.vetas: cuánto) para que nunca sea un degradado liso
const j_cielo = (R, P, y1, o = {}) => { const n = P.length - 1, k = o.k ?? 0, ve = o.vetas ?? 0.5; for (let y = 0; y <= y1; y++) for (let x = 0; x < 320; x++) { const u = y / y1, v = u * n + (j_fbm(x / 46 + y / 30, y / 5.5, 700 + k) - 0.5) * ve * 2.4 * (0.4 + u); R.pset(x, y, j_ton(P, v, x, y)); } };

// una nube de cúmulo ya sombreada, de w × H, en cuatro o cinco tonos (P: de la sombra a la luz), con la luz por o.luz [x, y]; se guarda y se copia con j_nubes
const j_NUBE = {};

const j_nube = (w, H, P, sem, o = {}) => {
  const id = `${w} ${H} ${sem} ${P[0]} ${P[P.length - 1]}`; if (j_NUBE[id]) return j_NUBE[id];
  const px = new Uint32Array(w * H), [lx, ly] = o.luz ?? [-0.45, -0.85], B = [], n = Math.max(5, Math.round(w / 6));
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, a = Math.sin(u * Math.PI) ** 0.7 * (0.55 + h(i, 1, 710 + sem) * 0.45), r = Math.max(2, H * (0.16 + a * 0.2)); B.push([u * (w - r * 2) + r, H - r * 0.9 - a * (H - r * 2.1) * 0.96, r]); B.push([u * (w - r * 2) + r, H - r * 0.8 - a * H * 0.3, r * 1.1]); }
  for (let y = 0; y < H; y++) for (let x = 0; x < w; x++) {
    let m = 0, q = null; for (const b of B) { const dx = (x - b[0]) / b[2], dy = (y - b[1]) / b[2], z = 1 - dx * dx - dy * dy; if (z > 0 && z * b[2] > m) { m = z * b[2]; q = [dx, dy, Math.sqrt(z)]; } }
    if (!q || y > H - 1 - h(x >> 2, 3, 711 + sem) * 2) continue;
    const l = q[0] * lx + q[1] * ly + q[2] * 0.35, v = (0.42 + l * 0.42 - (y / H) * 0.34 + (j_vn(x / 4, y / 3, 712 + sem) - 0.5) * 0.24) * P.length;
    px[y * w + x] = j_ton(P, v, x, y);
  }
  return (j_NUBE[id] = { w, H, px });
};

// las nubes que pasan: L = [[x0, y, w, H, v (px/s), semilla]…]; dan la vuelta; o.a, la transparencia; o.hasta, no pintan más abajo
const j_nubes = (R, t, L, P, o = {}) => { for (const [x0, y, w, H, v, s] of L) { const S = j_nube(w, H, P, s, o), an = 320 + w + 40, X = Math.round((((x0 + w + 20 + t * v) % an) + an) % an - w - 20); for (let j = 0; j < H; j++) { const Y = y + j; if (Y < 0 || Y > (o.hasta ?? 179)) continue; for (let i = 0; i < w; i++) { const c = S.px[j * w + i], x = X + i; if (c && x >= 0 && x < 320) { if (o.a) j_tiñe(R, x, Y, c, o.a); else R.pset(x, Y, c); } } } } };

// pájaros lejanos en uve que baten las alas: L = [[y, v, fase, tamaño]…]
const j_aves = (R, t, L, c, o = {}) => { for (const [y, v, f, s] of L) { const X = v > 0 ? ((t * v + f) % 380) - 30 : 350 - ((-t * v + f) % 380), Y = y + Math.sin(t * 0.9 + f) * 2, a = Math.round(Math.sin(t * 7 + f) * s); if (o.libre && X > 272 && Y < 48) continue; for (let i = 0; i <= s; i++) { R.pset(j_R(X - i), j_R(Y - a * i / s), c); R.pset(j_R(X + i), j_R(Y - a * i / s), c); } R.pset(j_R(X), j_R(Y) + 1, c); } };

// LOS DOS VOLCANES CON NIEVE, de lejos: el de punta (cx, base, media anchura w, alto H) y la mujer dormida; P = [roca clara, roca, roca en sombra, nieve, nieve en sombra]; la luz viene de o.lado (−1 izquierda)
const j_volcanes = (R, [px, pw, pH], [mx, mw, mH], base, P, lado = -1) => {
  const cono = (x) => { const u = Math.abs(x - px) / pw; return u > 1 ? 0 : pH * (Math.pow(1 - u, 1.35) * 1.02) - (Math.abs(x - px) < 3 ? 1.5 : 0); };
  const G = [[-1, 0], [-0.86, 0.22], [-0.7, 0.66], [-0.6, 0.8], [-0.5, 0.62], [-0.4, 0.6], [-0.24, 0.98], [-0.1, 1], [0.06, 0.78], [0.3, 0.72], [0.46, 0.84], [0.6, 0.62], [0.78, 0.4], [1, 0]];   // la cabeza, el pecho, las rodillas y los pies
  const mujer = (x) => { const u = (x - mx) / mw; if (u < -1 || u > 1) return 0; for (let i = 1; i < G.length; i++) if (u <= G[i][0]) return mH * lerp(G[i - 1][1], G[i][1], (u - G[i - 1][0]) / (G[i][0] - G[i - 1][0])); return 0; };
  for (const [f, H, k, x0, x1] of [[mujer, mH, 1, mx - mw, mx + mw], [cono, pH, 2, px - pw, px + pw]]) for (let x = Math.max(0, Math.floor(x0)); x <= Math.min(319, x1); x++) {
    const a = f(x) + (j_vn(x / 3, 1, 720 + k) - 0.5) * 2, dl = f(x + 2) - f(x - 2);
    for (let y = Math.round(base - a); y <= base; y++) { const p = (base - y) / H, arr = Math.sin((x + (base - y) * 0.6 * Math.sign(x - (k === 2 ? px : mx) || 1)) / 3.1 + j_vn(x / 5, y / 6, 721 + k) * 5) * 0.35, l = 0.5 + dl * 0.13 * (lado < 0 ? 1 : -1) + arr;
      const nieve = p > 0.58 + (j_vn(x / 2.4, y / 7, 722 + k) - 0.5) * 0.36; R.pset(x, y, nieve ? (l > 0.42 + (z_bay(x, y) - 0.5) * 0.3 ? P[3] : P[4]) : l > 0.72 + (z_bay(x, y) - 0.5) * 0.3 ? P[0] : l > 0.34 + (z_bay(x, y) - 0.5) * 0.3 ? P[1] : P[2]); }
  }
};

// el hilo de humo del volcán
const j_humo = (R, x, y, t, c, o = {}) => { const n = o.n ?? 14, H = o.H ?? 26, vi = o.viento ?? 10; for (let i = 0; i < n; i++) { const u = ((t * (o.v ?? 0.05) + i / n) % 1), X = x + u * vi + Math.sin(u * 7 + i + t * 0.4) * (1 + u * 2.4), Y = y - u * H, r = 0.6 + u * (o.r ?? 3); for (let j = -Math.ceil(r); j <= r; j++) for (let k = -Math.ceil(r); k <= r; k++) if (j * j + k * k <= r * r + 0.4) j_tiñe(R, X + k, Y + j, c, (1 - u) * (o.a ?? 0.45)); } };

// LA CIUDAD DEL LAGO DE LEJOS, silueta con su detalle: casas de cal con azotea y franja roja, ahuejotes, y EL GRAN TEMPLO en cx con sus dos escaleras y sus dos casitas (azul y roja). y: la orilla; s: la escala del templo (1 = 26 px de alto);
//   f(c): el filtro de la luz y la bruma; o.seco, los huecos de la guerra (casas rotas) 0–1; o.verde, el color de las chinampas (null, sin ellas)
const j_ciudad = (R, x0, x1, y, cx, s, f, o = {}) => {
  const p = (x, Y, c) => R.pset(x, Y, f(c));
  // las casas del fondo y las de delante, en dos filas
  for (const [fila, dy, k, alto] of [[0, 3, 730, 4], [1, 0, 731, 5]]) for (let x = x0 + fila * 3, i = 0; x < x1; i++) {
    const w = 4 + Math.floor(h(i, 1, k) * 7), cerca = 1 - Math.min(1, Math.abs(x + w / 2 - cx) / ((x1 - x0) * 0.52)), H = Math.round((2 + h(i, 2, k) * alto * (0.5 + cerca * 0.7)) * (o.rota && h(i, 5, k) < o.rota ? 0.45 : 1)), Y0 = y - dy - H;
    for (let j = 0; j <= H + dy; j++) for (let q = 0; q < w && x + q <= x1; q++) { const lado = q >= w - Math.max(1, Math.round(w * 0.28)); p(x + q, Y0 + j, j === 0 ? (lado ? C.calS : C.calL) : j === 1 && H > 3 && h(i, 3, k) < 0.55 ? (lado ? C.rojoS : C.rojo) : lado ? C.calSS : h(x + q, Y0 + j, k) > 0.86 ? C.calS : C.cal); }
    if (H > 3 && w > 5) { p(x + 2, y - dy - 1, C.maderaSS); p(x + 2, y - dy - 2, C.maderaSS); } if (h(i, 4, k) > 0.72) for (let j = 0; j < 5 + (i % 3); j++) { p(x + w, y - dy - j - 1, j % 2 ? C.verdeS : C.verde); if (j > 1) p(x + w - 1, y - dy - j - 1, C.verdeS); }
    x += w + (h(i, 6, k) > 0.7 ? 2 : 0);
  }
  // otros dos templos menores
  for (const [dx, g] of [[-34 * s, 0.42], [36 * s, 0.5]]) { const H = Math.round(26 * s * g), b = Math.round(cx + dx); for (let j = 0; j < H; j++) { const w = Math.round((3 + (j - j % 3) * 0.62)); for (let i = -w; i <= w; i++) p(b + i, y - H + j, j % 3 === 0 ? C.calL : i > w * 0.4 ? C.piedraS : Math.abs(i) < 2 ? C.cal : C.piedraL); } for (let i = -2; i <= 2; i++) for (let j = 1; j < 4; j++) p(b + i, y - H - j, j === 3 ? C.rojoS : i > 0 ? C.calS : C.cal); }
  // el gran templo: cuatro cuerpos escalonados, las dos escaleras gemelas y las dos casitas
  const H = Math.round(20 * s), W0 = 9 * s, W1 = 21 * s; for (let j = 0; j <= H; j++) { const cu = Math.floor(j / H * 4.001), w = Math.round(lerp(W0, W1, cu / 3.4) + (j / H * 4 - cu) * 1.2 * s), fil = Math.floor(j / H * 4.001) !== Math.floor((j - 1) / H * 4.001);
    for (let i = -w; i <= w; i++) { const e = Math.abs(Math.abs(i) - 4 * s), esc = e < 2.6 * s, alf = !esc && e < 3.6 * s; p(cx + i, y - H + j, alf ? (i > 0 ? C.calS : C.calL) : esc ? (j % 2 ? C.calS : C.cal) : fil ? C.calL : i > w * 0.62 ? C.piedraSS : i > 0 ? C.piedraS : h(cx + i, j, 733) > 0.8 ? C.piedra : C.piedraL); } }
  for (const [d, c, cs] of [[-1, C.azulM, C.azulMS], [1, C.rojo, C.rojoS]]) { const a = Math.round(cx + d * 4.6 * s), w = Math.max(2, Math.round(3.2 * s)), Hh = Math.round(7 * s); for (let j = 0; j < Hh; j++) for (let i = -w; i <= w; i++) { const te = j < Hh * 0.5, b = te && Math.abs(i) > w - (Hh * 0.5 - j) * 0.35; if (b) continue; p(a + i, y - H - Hh + j, te ? (i > 0 ? cs : (j + i) % 3 ? c : C.calL) : Math.abs(i) < 1.2 ? C.maderaSS : i > 0 ? C.calS : C.cal); } }
};

// las chinampas: islitas verdes con maíz y ahuejotes, en y
const j_chinampa = (R, x, y, w, f, k = 0) => { for (let i = 0; i < w; i++) { const H = 1 + Math.round(h(x + i, 1, 740 + k) * 2.4); for (let j = 0; j < H; j++) R.pset(x + i, y - 1 - j, f(j === H - 1 ? (h(x + i, 2, 740) > 0.6 ? C.maiz : C.verdeL) : C.verde)); R.pset(x + i, y, f(C.verdeS)); if (h(x + i, 3, 740 + k) > 0.9) for (let j = 0; j < 7 + (i % 3); j++) { R.pset(x + i, y - 2 - j, f(j % 3 ? C.verdeS : C.verde)); if (j > 2 && j < 8) R.pset(x + i + 1, y - 2 - j, f(C.verde)); } } };

// EL AGUA DEL LAGO entre y0 e y1 (y x0–x1): P, la rampa del horizonte a lo cercano; ondas en rayitas que crecen con la cercanía; o.refleja 0–1: cuánto se ve del revés lo que hay encima de y0; o.sol [x, ancho, color, fuerza]: la senda de luz; o.v, la prisa; o.brillo, el color de las crestas; o.ola 0–1
const j_agua = (R, t, y0, y1, P, o = {}) => {
  const n = P.length - 1, v = o.v ?? 1, x0 = o.x0 ?? 0, x1 = o.x1 ?? 319, re = o.refleja ?? 0, ola = o.ola ?? 1, B = R.buf, br = o.brillo ?? P[0], os = o.oscuro ?? P[n];
  for (let y = y0; y <= y1; y++) {
    const u = (y - y0) / Math.max(1, (o.y1 ?? y1) - y0), L = 2.6 + u * 13, f1 = h(y, 1, 750) * 40, f2 = h(y, 2, 750) * 40, ve = (0.5 + u * 1.4) * v, de = Math.sin(t * 1.5 * v + y * 1.3) * (0.6 + u * 2.4), ys = 2 * y0 - y - 1, fr = re * (1 - u * 0.75);
    for (let x = x0; x <= x1; x++) {
      const w = Math.sin((x + f1) / L + t * ve) + Math.sin((x + f2) / (L * 0.57) - t * ve * 0.7) * 0.7 + Math.sin((x * 0.31 + f1) / L + t * 0.4) * 0.5;
      let c = j_ton(P, u * n + w * 0.22, x, y);
      if (re && ys >= 0) { const X = Math.max(0, Math.min(319, Math.round(x + de + w))); c = z_mez(c, B[ys * 320 + X], fr); }
      if (w > 1.62) c = z_mez(c, br, 0.62 * ola); else if (w < -1.62) c = z_mez(c, os, 0.4 * ola);
      if (o.sol) { const [sx, an, cs, fz] = o.sol, d = Math.abs(x - sx - de) / (an * (0.5 + u * 1.3)); if (d < 1 && w > 0.2 + d * 1.5 - fz * 0.5) c = z_mez(c, cs, (1 - d * 0.6) * fz); }
      B[y * 320 + x] = c;
    }
  }
};

// las ondas que hace algo en el agua: aros aplastados que se abren
const j_ondas = (R, x, y, t, c, o = {}) => { for (let k = 0; k < (o.n ?? 3); k++) { const u = ((t * (o.v ?? 0.5) + k / (o.n ?? 3)) % 1), r = (o.r0 ?? 4) + u * (o.r ?? 14); for (let a = 0; a < 6.28; a += 1 / r) if ((Math.floor(a * r / 3) + k) % 3) j_tiñe(R, x + Math.cos(a) * r, y + Math.sin(a) * r * 0.26, c, (1 - u) * (o.a ?? 0.7)); } };

// jirones de neblina que se deslizan: [y, alto, velocidad, fuerza]
const j_niebla = (R, t, L, c, x0 = 0, x1 = 319) => { for (const [y, H, v, a] of L) for (let j = -H; j <= H; j++) for (let x = x0; x <= x1; x++) { const d = 1 - Math.abs(j) / H, q = (j_vn((x + t * v) / 38, y / 7 + t * 0.05, 760) * 0.7 + j_vn((x + t * v * 1.6) / 13, (y + j) / 5, 761) * 0.4 - 0.32) * d * a * 1.7; if (q > 0.06 + z_bay(x, y + j) * 0.1) j_tiñe(R, x, y + j, c, Math.min(0.8, q)); } };

// UNA PERSONITA de fondo, de ~15 px con los pies en (x, suelo): o.dir; o.fase (radianes: camina de verdad, con las piernas alternas); o.piel, o.pelo, o.ropa, o.ropaS, o.manto (color de la capa), o.banda; o.m1 y o.m2 [x, y]: dónde tiene cada mano;
//   o.sin: sin piernas (va dentro de una canoa o detrás de algo); o.falda (vestido largo, el huipil); o.agacha 0–1; o.lapiz: dibuja en ese lápiz y no pinta. Devuelve { L, cabeza }
const j_PIEL = j_ram('#b8744a', '#a8643e', '#c48254'), j_PIELS = j_ram('#8a5030', '#7c442a', '#98603a');

const j_gente = (R, x, suelo, t, o = {}) => {
  const L = o.lapiz ?? j_lapiz(), d = o.dir ?? 1, S = o.piel ?? j_PIEL[0], s = o.pielS ?? j_PIELS[0], H = o.pelo ?? hex('#1c1620'), W = o.ropa ?? C.algodon, w = o.ropaS ?? C.algodonS, ag = (o.agacha ?? 0) * 4, f = o.fase, an = f != null;
  const bob = an && Math.abs(Math.cos(f)) > 0.75 ? 1 : 0, y = suelo - (o.sin ? 0 : 5) - bob, X = (i) => x + i * d;
  if (!o.sin) { const pie = (q, c, cs) => { const a = an ? Math.sin(q) * 3 : (c === S ? 1.4 : -1.4), up = an ? Math.max(0, Math.cos(q)) * 1.8 : 0; if (o.falda) { L.p(X(a * 0.6), suelo, c); L.p(X(a * 0.6 + 1), suelo, c); return; } L.l(X(a > 0 ? 0.6 : -0.6), y, X(a * 0.8 + (up ? 1 : 0)), suelo - 2 - up, c, 1); L.l(X(a > 0 ? 1.6 : 0.4), y, X(a * 0.8 + 1 + (up ? 1 : 0)), suelo - 2 - up, c, 1); L.p(X(a), suelo - 1 - up, c); L.p(X(a), suelo - up, cs); L.p(X(a + 1), suelo - up, cs); }; pie((f ?? 0) + Math.PI, s, C.maderaSS); pie(f ?? 0, S, C.maderaS); }
  const cx = ag * 0.7, cy = ag * 0.5, br = (m, c, cm) => { if (!m) return; const sx = X(1 + cx * 0.8), sy = y - 5 + cy * 0.9, D = Math.hypot(m[0] - sx, m[1] - sy), q = Math.min(1, 8 / (D || 1)); L.l(sx, sy, sx + (m[0] - sx) * q, sy + (m[1] - sy) * q, (u) => (u > 0.45 ? c : cm), 2); };
  br(o.m2, s, w);
  if (o.falda) for (let j = 0; j < 5; j++) L.r(X(-2 - j * 0.25), y + j - 1, X(2 + j * 0.25), y + j - 1, j === 3 ? (o.banda ?? C.rojo) : W);
  for (let j = 0; j < 6; j++) { const q = (1 - j / 6) * cx * 0.8; for (let i = -2; i <= 2; i++) L.p(X(i + q), y - 6 + j + (1 - j / 6) * cy, i < -0.5 ? w : W); }
  if (o.manto) { for (let j = 0; j < 8; j++) { const q = (1 - j / 6) * cx * 0.8; for (let i = -4; i <= -1; i++) if (i > -3 - j * 0.3) L.p(X(i + q), y - 6 + j, i < -2 ? (o.mantoS ?? w) : o.manto); } L.p(X(1), y - 6, o.manto); L.p(X(2), y - 6, o.manto); }
  if (!o.falda) { for (let i = -2; i <= 2; i++) L.p(X(i), y - 1, o.banda ?? C.rojo); L.p(X(1), y, o.banda ?? C.rojo); }
  const hx = cx, hy = y - 7 + cy; for (let j = 0; j < 6; j++) for (let i = -3; i <= 3; i++) { if ((j === 0 || j === 5) && Math.abs(i) === 3) continue; L.p(X(i + hx), hy - 5 + j, j < 2 || (i < -1 && j < 5) ? H : S); }
  L.p(X(2 + hx), hy - 2, j_K); L.p(X(1 + hx), hy - 4, H); if (o.cinta) for (let i = -3; i <= 3; i++) L.p(X(i + hx), hy - 4, o.cinta); if (o.largo) for (let j = 0; j < 4; j++) { L.p(X(-3 + hx), hy + j, H); L.p(X(-2 + hx), hy + j, H); }
  br(o.m1, S, W);
  if (!o.lapiz) L.pinta(R, o.op); return { L, cabeza: [X(hx), hy - 6] };
};

// UN CARGADOR de ~21 px, visto de lado: inclinado bajo el bulto, que cuelga de la frente con el mecapal; camina con el paso de verdad (fase en radianes: rodillas, pies que se levantan, cabeceo). o.dir; o.carga: 0 bulto de petate, 1 canasta con oro, 2 cántaro grande, 3 fardo de manta con discos,
//   4 sin carga (lleva las andas al hombro); o.antorcha (la mano de delante, en alto); o.k, la variante. Dibuja en el lápiz L; devuelve { mano, hombro }
const j_cargador = (L, x, suelo, f, o = {}) => {
  const d = o.dir ?? -1, k = o.k ?? 0, bob = Math.abs(Math.cos(f)) > 0.7 ? 1 : 0, X = (i) => x + i * d, Y = (j) => suelo - bob - j, S = j_PIEL[k % 3], s = j_PIELS[k % 3], H = hex('#1c1620'), W = [C.algodon, hex('#e8d4b0'), hex('#d8c0a0')][k % 3], w = [C.algodonS, hex('#b89c74'), hex('#a4865e')][k % 3];
  const pierna = (q, c, cs) => { const a = Math.sin(q) * 4.6, up = Math.max(0, Math.cos(q)) * 2.6, kx = a * 0.5 + 1 + up * 0.5, ky = 4 + up * 0.5; L.l(X(0), Y(7.6), X(kx), Y(ky), c, 2); L.l(X(kx), Y(ky), X(a), suelo - 1 - up, c, 2); L.r(Math.min(X(a - 0.5), X(a + 2)), suelo - up, Math.max(X(a - 0.5), X(a + 2)), suelo - up, cs); };
  pierna(f + Math.PI, s, C.maderaSS); pierna(f, S, C.maderaS);
  const ca = o.carga ?? k % 4, bx = -5, by = 14;
  if (ca === 0) L.d(X(bx), Y(by), 4.6, 6, (i, j) => (Math.abs(j - 0.35) < 0.1 || Math.abs(j + 0.4) < 0.1 ? C.maderaS : (Math.round(i * 5 + j * 6) & 1) ? C.petate : i * d < -0.2 ? C.petateS : hex('#e8c888')));
  if (ca === 1) { for (let j = 0; j < 9; j++) { const q = 3.4 + j * 0.16; for (let i = -q; i <= q; i++) L.p(X(bx + i), Y(by - 5 + j), j % 3 === 1 ? C.maderaS : (Math.round(i + 20) + j) & 1 ? C.petate : C.petateS); } for (const [i, j, c] of [[-4, 4, C.oro], [-3, 5, C.oroL], [-2, 5, C.oro], [-1, 6, C.oroLL], [0, 5, C.oroL], [1, 5, C.oro], [2, 5, C.oroL], [3, 4, C.oroS], [0, 6, C.oro], [-2, 6, C.oroS]]) L.p(X(bx + i), Y(by + j - 1), c); }
  if (ca === 2) { L.d(X(bx), Y(by - 1), 4.6, 5, (i, j) => (Math.abs(j) < 0.14 ? C.algodon : i * d < -0.3 ? hex('#8a4422') : j < -0.4 ? hex('#e0905a') : hex('#c0683a'))); L.r(Math.min(X(bx - 2), X(bx + 2)), Y(by + 6), Math.max(X(bx - 2), X(bx + 2)), Y(by + 5), hex('#8a4422')); }
  if (ca === 3) { L.d(X(bx), Y(by), 5, 5.4, (i, j) => (j > -0.2 && j < 0.12 ? C.oroL : i * d < -0.25 ? hex('#6e2030') : (Math.round(j * 5) & 1) ? C.grana : hex('#c84a5a'))); L.d(X(bx - 1), Y(by + 6), 2, 2, (i, j) => (i + j < 0 ? C.oroLL : C.oro)); }
  // el cuerpo, echado hacia delante
  for (let j = 0; j < 7; j++) { const q = j * 0.42; for (let i = -2; i <= 2; i++) L.p(X(i + q), Y(7 + j), i < 0 ? w : W); } for (let i = -2; i <= 2; i++) L.p(X(i), Y(7), C.rojo); L.p(X(1), Y(6), C.rojo); L.p(X(1), Y(5), C.rojoS);
  const hx = 4, hy = 15; for (let j = 0; j < 6; j++) for (let i = -3; i <= 3; i++) { if ((j === 0 || j === 5) && Math.abs(i) === 3) continue; L.p(X(hx + i), Y(hy + 5 - j - 1), j < 2 || (i < -1 && j < 5) ? H : S); }
  L.p(X(hx + 2), Y(hy + 1), j_K); L.p(X(hx + 3), Y(hy + 1), S);
  if (ca < 4) { for (let i = -2; i <= 3; i++) L.p(X(hx + i), Y(hy + 2), i === 3 ? C.petateS : C.petate); L.l(X(hx - 3), Y(hy + 2), X(bx + 3), Y(by - 2), C.petateS, 1); }   // el mecapal: de la frente al bulto
  let mano; if (o.antorcha) { L.l(X(3), Y(12), X(7), Y(13), (u) => (u > 0.4 ? S : W), 2); mano = [X(8), Y(14)]; L.l(X(8), Y(11), X(9), Y(20), C.maderaS, 1); L.l(X(9), Y(11), X(10), Y(20), C.madera, 1); L.r(Math.min(X(8), X(11)), Y(22), Math.max(X(8), X(11)), Y(20), C.maderaSS); }
  else if (ca === 4) { L.l(X(2), Y(12), X(4), Y(14.5), (u) => (u > 0.4 ? S : W), 2); mano = [X(4), Y(15)]; } else { L.l(X(2), Y(12), X(6), Y(11), (u) => (u > 0.45 ? S : W), 2); mano = [X(6), Y(11)]; if (k % 5 === 2) { L.l(X(7), Y(17), X(7), suelo - 1, C.madera, 1); } }
  return { mano, hombro: [X(3), Y(14)], llama: o.antorcha ? [X(9.5), Y(23)] : null };
};

// la llama de una antorcha (y su halo, con r)
const j_llama = (R, x, y, t, k = 0, s = 1, r = 13) => { if (r) j_halo(R, x, y - 2, r, C.fuego, 0.42 + 0.08 * Math.sin(t * 11 + k * 3)); const m = Math.sin(t * 9 + k * 2.1) * 0.9, H = (5 + Math.sin(t * 13 + k) * 1.2) * s; for (let j = 0; j < H; j++) { const u = j / H, w = (1 - u) * 2.1 * s + 0.3; for (let i = -Math.round(w); i <= Math.round(w); i++) R.pset(j_R(x + i + m * u * 1.6), j_R(y - j), u < 0.35 && Math.abs(i) < w * 0.6 ? C.fuegoL : Math.abs(i) > w * 0.6 || u > 0.7 ? C.brasa : C.fuego); } for (let i = 0; i < 2; i++) { const u = (t * 1.3 + i * 0.5 + k * 0.37) % 1; R.pset(j_R(x + Math.sin(u * 6 + k + i * 2) * 3), j_R(y - 5 - u * 12), u < 0.6 ? C.fuegoL : C.brasa); } };

const j_ALBA = j_ram('#34407c', '#4d5796', '#7a70a8', '#ac84ac', '#dc98a0', '#f4b490', '#fcd498', '#fff0c4');

const j_AGUA_R = j_ram('#f8c8a0', '#c8a0a4', '#7e98a8', '#44869a', '#2a6c84', '#1e5570', '#17435c');

// una canoa de tronco vista de lado: x, el centro; y, la línea de flotación; w, el largo; se mece sola. Devuelve la y de la borda
const j_canoa = (R, x, y, w, t, k = 0, o = {}) => {
  const b = Math.round(Math.sin(t * 1.3 + k * 2) * 0.8), Y = y + b, m = w / 2;
  for (let i = -m - 3; i <= m + 3; i++) { const q = Math.abs(i) / m; if (h(j_R(x + i), Math.floor(t * 3), 770) > 0.35) j_tiñe(R, x + i, y + 2 + (Math.abs(i) % 3 ? 0 : 1), j_K, 0.42 * (1.1 - q * 0.5)); if ((j_R(i + t * 4) % 5) < 3) j_tiñe(R, x + i, y + 1, o.espuma ?? hex('#ffe8d0'), 0.55); }
  for (let i = -m; i <= m; i++) { const q = Math.abs(i) / m, sube = q > 0.76 ? Math.round((q - 0.76) * 15) : 0, y0 = Y - 5 - sube, y1 = Y + 1 - Math.round(q > 0.86 ? (q - 0.86) * 26 : 0); for (let j = y0; j <= y1; j++) { const v = (j - y0) / Math.max(1, y1 - y0); R.pset(j_R(x + i), j, j === y0 ? C.maderaL : j === y0 + 1 ? hex('#d8a066') : j === y1 ? C.maderaSS : j_ton([C.maderaS, C.madera, C.maderaL], 1.9 - v * 1.9 + (j_vn((x + i) / 7, j * 1.2, 771 + k) - 0.5) * 1.4, j_R(x + i), j)); } R.pset(j_R(x + i), y0 - 1, j_K); if (Math.round(q * m) >= Math.floor(m) - 0) for (let j = y0; j <= y1; j++) R.pset(j_R(x + i), j, j_K); }
  return Y - 5;
};

// la red que sube del agua: de la mano (mx, my) cuelga una bolsa de malla con su centro en (x, y); lo que queda por debajo de ag (el agua) no se pinta; llena: cuántas barras lleva
const j_red = (R, mx, my, x, y, w, ag, t, llena = 2) => {
  const p = (X, Y, c, a) => { X = Math.round(X); Y = Math.round(Y); if (Y < ag) { if (a) j_tiñe(R, X, Y, c, a); else R.pset(X, Y, c); } }, cu = hex('#e8d4a4'), cS = hex('#a88a58');
  for (const q of [-w * 0.55, w * 0.55]) { const n = Math.ceil(Math.hypot(x + q - mx, y - w * 0.5 - my)); for (let i = 0; i <= n; i++) p(mx + (x + q - mx) * i / n, my + (y - w * 0.5 - my) * i / n, i % 3 ? cu : cS); }
  for (let j = -w * 0.5; j <= w * 0.75; j++) { const q = (j + w * 0.5) / (w * 1.25), an = w * 0.62 * Math.sqrt(Math.max(0, 1 - Math.pow(q, 2.4))); for (let i = -an; i <= an; i++) { const X = Math.round(x + i), Y = Math.round(y + j), bo = Math.abs(i) > an - 1; if (bo) p(X, Y, cS); else if ((X + Y) % 4 === 0 || (((X - Y) % 4) + 4) % 4 === 0) p(X, Y, cu); else p(X, Y, hex('#4a5a5c'), 0.42); } }
  R.recorte([0, 0, 319, ag - 1]);
  for (let i = 0; i < llena; i++) barraOro(R, j_R(x + (i % 2 ? 2 : -2)), j_R(y + w * 0.42 - i * 4), Math.round(w * 0.95), t + i * 0.7, { ang: i % 2 ? 0.35 : -0.3, lodo: 0.22, brillo: 1 });
  R.recorte(null);
  for (let j = -w * 0.3; j <= w * 0.6; j++) { const an = w * 0.55; for (let i = -an; i <= an; i++) { const X = Math.round(x + i), Y = Math.round(y + j); if ((X + Y) % 6 === 0) p(X, Y, cu, 0.65); } }
  for (let k = 0; k < 5; k++) { const u = (t * 1.6 + k * 0.23) % 1, Y = y + w * 0.75 + u * u * 18; if (Y < ag) p(x + (h(k, 1, 772) - 0.5) * w, Y, C.gota); }
};

// los petates (esteras tejidas en zigzag, con su fleco), en perspectiva: x0–x1 y de y0 a y1; m: cuánto se abre hacia abajo
const j_petate = (R, x0, x1, y0, y1, m = 6, k = 0) => { for (let y = y0; y <= y1; y++) { const u = (y - y0) / (y1 - y0), a = x0 - m * u, b = x1 + m * u; for (let x = Math.round(a); x <= Math.round(b); x++) { const q = (x - a) / (b - a), i = Math.floor(q * (x1 - x0) / 4), z = (Math.floor(y / 2) + i) % 2, bor = x - a < 2.5 || b - x < 2.5 || y - y0 < 1 || y1 - y < 1; let c = z ? C.petate : hex('#e6c684'); if ((i + k) % 7 === 3) c = z ? hex('#b8503a') : hex('#d8744a'); if (bor) c = (x + y) % 2 ? C.petateS : hex('#8a6830'); else if (h(x, y, 773 + k) > 0.9) c = C.petateS; R.pset(x, y, c); } } for (let x = Math.round(x0 - m); x <= x1 + m; x++) j_tiñe(R, x, y1 + 1, j_K, 0.45); for (let y = y0 + 1; y <= y1; y += 2) { const u = (y - y0) / (y1 - y0); R.pset(j_R(x0 - m * u) - 1, y, C.petateS); R.pset(j_R(x1 + m * u) + 1, y, C.petateS); } };

// las piezas que salen del lago: 'collar', 'cuentas', 'vaso', 'cascabel', 'orejera', 'casco'; (x, y): donde se apoya
export function j_joya(R, que, x, y, t = 0, o = {}) {
  const p = R.pset, b = Math.sin(t * 2.3 + x) > 0.8;
  if (que === 'collar' || que === 'cuentas') { const n = 15, c1 = que === 'collar' ? C.oro : C.jade, c2 = que === 'collar' ? C.oroLL : C.jadeL, c3 = que === 'collar' ? C.oroSS : C.jadeS; for (let i = 0; i <= n; i++) { const a = -0.3 + i / n * 3.75, X = Math.round(x + Math.cos(a) * 8), Y = Math.round(y - 4 + Math.sin(a) * 3.6); p(X, Y + 1, c3); p(X, Y, i % 3 === 0 ? (que === 'collar' ? C.jadeL : C.oroL) : (i + (b ? 1 : 0)) % 3 === 1 ? c2 : c1); } R.disco(x + 0.5, y + 1, 2.4, c3); R.disco(x + 0.5, y + 0.5, 1.6, c1); p(x, y, c2); }
  if (que === 'vaso') { for (let j = 0; j < 9; j++) { const w = j < 2 ? 4 : j < 4 ? 3 : 4.4 - Math.abs(j - 6) * 0.5; for (let i = -Math.round(w); i <= w; i++) p(x + i, y - 8 + j, Math.abs(i) >= w - 0.6 || j === 8 ? C.oroSS : j === 0 ? C.oroLL : i < -1 ? C.oroL : i > 1 ? C.oroS : C.oro); } p(x - 2, y - 4, C.oroLL); p(x, y - 3, C.jade); }
  if (que === 'cascabel') for (const [i, j] of [[-4, 0], [0, -1], [4, 0], [-2, -4], [2, -4]]) { R.disco(x + i + 0.5, y + j - 1, 2.6, C.oroSS); R.disco(x + i + 0.5, y + j - 1.2, 1.8, C.oro); p(x + i - 1, y + j - 2, C.oroLL); p(x + i, y + j, C.oroSS); }
  if (que === 'orejera') { R.disco(x, y - 3, 4.2, C.oroSS); R.disco(x, y - 3, 3.4, C.oro); R.disco(x, y - 3, 1.8, C.jade); p(x - 1, y - 4, C.jadeL); p(x - 3, y - 5, C.oroLL); }
  if (que === 'casco') { const g = [hex('#dfe6ee'), hex('#a8b4c4'), hex('#74829a'), hex('#465068')], iv = o.vuelta ? -1 : 1; for (let j = 0; j < 9; j++) { const w = Math.sqrt(Math.max(0, 1 - ((8 - j) / 9) ** 2)) * 8; for (let i = -Math.round(w); i <= w; i++) { const Y = iv > 0 ? y - 11 + j : y - j; p(x + i, Y, Math.abs(i) > w - 1 ? j_K : i < -w * 0.45 ? g[0] : i < w * 0.2 ? g[1] : i < w * 0.65 ? g[2] : g[3]); } } const Yb = iv > 0 ? y - 2 : y - 9; for (let i = -11; i <= 11; i++) { p(x + i, Yb, Math.abs(i) > 9 ? j_K : i < -4 ? g[0] : g[1]); p(x + i, Yb + 1, Math.abs(i) > 10 ? j_K : g[2]); p(x + i, Yb + 2, j_K); } for (let j = 1; j < 9; j++) p(x + (iv > 0 ? 0 : 0), iv > 0 ? y - 12 + j : y - j, g[0]); if (o.vuelta) for (let i = -7; i <= 7; i++) p(x + i, Yb - 1, i < 0 ? g[3] : g[2]); if (o.lodo !== false) for (const [i, j] of [[-5, -4], [-4, -4], [3, -5], [4, -4], [5, -4], [1, -8]]) p(x + i, y + j, C.lodo); }
}

// lo que crece en el petate de en medio: [x, y (donde apoya), qué, largo o variante, ángulo], por orden de llegada
const j_MONTON = [[140, 154, 'b', 26, -0.05], [172, 155, 'b', 28, 0.08], [156, 156, 'collar'], [186, 154, 'vaso'], [130, 155, 'cascabel'], [150, 150, 'b', 26, 0.1], [172, 149, 'b', 26, -0.12], [161, 152, 'cuentas'], [138, 150, 'orejera'], [184, 151, 'orejera'], [160, 146, 'b', 28, 0.04], [146, 145, 'b', 22, -0.2], [174, 144, 'b', 22, 0.22], [150, 148, 'collar'], [170, 148, 'cuentas'], [160, 141, 'b', 26, -0.08], [152, 139, 'cascabel'], [170, 139, 'vaso'], [161, 136, 'b', 24, 0.12], [156, 133, 'orejera'], [163, 131, 'collar'], [160, 129, 'b', 20, -0.1]];

const j_monton = (R, t, m) => { const n = 5 + m * (j_MONTON.length - 5); for (let i = 0; i < Math.min(j_MONTON.length, Math.ceil(n)); i++) { const [x, y, q, w, a] = j_MONTON[i], cae = 1 - Math.min(1, n - i), dy = -cae * cae * 16; if (q === 'b') { barraOro(R, x, Math.round(y - 3 + dy), w, t + i * 0.6, { ang: a, lodo: i % 3 === 0 ? 0.3 : 0.12, brillo: 1 }); } else j_joya(R, q, x, Math.round(y + dy), t + i); } if (m > 0.1) for (let k = 0; k < 6; k++) { const v = Math.sin(t * 2.2 + k * 1.9); if (v < 0.6) continue; const q = j_MONTON[Math.min(Math.floor(n) - 1, (k * 5) % 21)] ?? j_MONTON[0], X = q[0] + (k % 3) * 4 - 4, Y = q[1] - 6; R.pset(X, Y, C.oroLL); if (v > 0.85) for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) R.pset(X + i, Y + j, C.oroL); } };

const j_bruma = (c, a) => (q) => z_mez(q, c, a);

function j_rescate(R, t, o) {
  const HZ = 70;
  R.copiar(j_fijo(R, 'res-cielo', () => { j_cielo(R, j_ALBA, HZ + 2, { vetas: 0.8 }); }));
  j_halo(R, 112, 56, 46, hex('#fff0b0'), 0.7, 34);
  R.disco(112, 56, 9.5, hex('#ffe08a')); R.disco(112, 56, 8, hex('#fffbe0'));
  const N = j_ram('#8a6a9c', '#b87c9c', '#e09a98', '#f8bc9c', '#ffe4bc');
  j_nubes(R, t, [[250, 16, 78, 18, 1.1, 1], [30, 24, 52, 12, 1.6, 2], [170, 32, 44, 8, 2.4, 3], [100, 38, 60, 7, 3, 4], [300, 40, 40, 8, 2, 5]], N);
  j_aves(R, t, [[30, 14, 40, 2], [34, 14, 51, 2], [37, 14, 34, 2], [26, -9, 100, 2]], hex('#5a4a78'), { libre: true });
  j_pon(R, j_fijo(R, 'res-lejos', () => {
    j_volcanes(R, [238, 78, 40], [52, 74, 24], HZ + 1, j_ram('#a47a9c', '#84689a', '#665690', '#ffe8d8', '#c0a0c0'), -1);
    for (let x = 0; x < 320; x++) for (let y = HZ - 7 - j_R(j_vn(x / 17, 1, 774) * 5); y <= HZ; y++) R.pset(x, y, j_ton(j_ram('#c08aa0', '#9c7898'), (y - HZ + 10) / 9, x, y));
    const f = j_bruma(hex('#f0a890'), 0.2);
    for (const [x, w, k] of [[6, 34, 1], [48, 30, 2], [262, 30, 3], [298, 24, 4]]) j_chinampa(R, x, HZ, w, j_bruma(hex('#c88c98'), 0.35), k);
    j_ciudad(R, 86, 240, HZ, 164, 1.2, f, { rota: 0.18 });
  }));
  for (const [x, y, k] of [[134, 60, 0], [206, 56, 1], [228, 60, 2]]) j_humo(R, x, y, t + k * 7, hex('#8a708c'), { H: 34, viento: 14, v: 0.06, r: 3.4 });
  j_agua(R, t, HZ + 1, 179, j_AGUA_R, { y1: 150, refleja: 0.62, sol: [112, 13, hex('#fff0b8'), 0.85], brillo: hex('#ffe0c0'), v: 0.9 });
  j_niebla(R, t, [[HZ + 3, 4, 4, 0.7], [84, 5, -3, 0.5]], hex('#ffd8c8'));
  // canoas lejanas que van y vienen
  for (const [x0, v, y, k] of [[20, 5, 76, 1], [210, -4, 79, 2], [120, 3, 82, 3]]) { const X = v > 0 ? (x0 + t * v) % 340 - 10 : 330 - ((-t * v + 330 - x0) % 340); for (let i = -6; i <= 6; i++) { R.pset(j_R(X + i), y - (Math.abs(i) > 4 ? 1 : 0), C.maderaSS); if (Math.abs(i) < 5) j_tiñe(R, X + i, y + 1, j_K, 0.35); } for (const q of [-2, 2]) { R.pset(j_R(X + q), y - 1, C.algodon); R.pset(j_R(X + q), y - 2, C.algodon); R.pset(j_R(X + q), y - 3, C.maderaSS); } const m = Math.sin(t * 3 + k) * 2; R.linea(j_R(X + 2), y - 3, j_R(X + 5 + m), y + 1, C.maderaS); }
  // la calzada, cortada: los dos trozos y las vigas rotas
  j_pon(R, j_fijo(R, 'res-calzada', () => {
    const muro = (x0, x1, dc) => { for (let x = x0; x <= x1; x++) { const b = dc > 0 ? x1 - x : x - x0, me = b < 4 ? Math.round(h(x, 1, 775) * 2) : 0; for (let y = 90 + me; y <= 114; y++) {
        if (y < 95) { const q = h(x >> 3, y >> 1, 776); R.pset(x, y, y === 90 + me ? hex('#ffe4c0') : q > 0.7 ? C.piedraL : q > 0.35 ? hex('#d4b8a4') : C.piedra); continue; }
        const f = Math.floor((y - 95) / 5), a = Math.floor((x + f * 7) / 13), jx = (x + f * 7) % 13, jy = (y - 95) % 5, q = h(a, f, 777); let v = 1.9 + (q - 0.5) * 1.6 + (j_vn(x / 3, y / 3, 778) - 0.5) * 1.1 - (y - 95) / 22; if (jx === 0 || jy === 4) v = 0; else if (jy === 0) v += 0.8;
        if (y > 109) v -= 0.8; R.pset(x, y, y > 108 && h(x, y >> 1, 779) > 0.45 ? (h(x, y, 780) > 0.5 ? C.verdeS : C.tule) : j_ton([C.piedraSS, hex('#6a5a5c'), hex('#8c7a74'), hex('#b09a8c'), hex('#d8bca4')], v, x, y)); } } };
    muro(0, 90, 1); muro(236, 319, -1);
    // el corte: tierra y estacas a la vista, y dos vigas quebradas que cuelgan hacia el agua
    for (const [x0, d] of [[91, 1], [235, -1]]) { for (let j = 0; j < 22; j++) for (let i = 0; i < 5 - (j < 3 ? 2 : 0); i++) R.pset(x0 + d * i, 93 + j, j_ton([C.lodoS, C.lodo, C.lodoL], 1.6 - i * 0.35 + h(i, j, 781), x0 + i, j)); for (const q of [1, 4]) for (let j = -2; j < 24; j++) R.pset(x0 + d * q, 93 + j, j % 6 === 0 ? C.maderaSS : C.maderaS); }
    for (const [a, b, c, d] of [[86, 91, 106, 103], [88, 95, 99, 112], [240, 91, 222, 100], [238, 95, 229, 111]]) { const n = Math.hypot(c - a, d - b); for (let i = 0; i <= n; i++) for (let j = 0; j < 4; j++) R.pset(j_R(a + (c - a) * i / n), j_R(b + (d - b) * i / n) + j, j === 0 ? hex('#e0a870') : j === 3 ? j_K : h(i >> 1, j, 782) > 0.6 ? C.maderaS : C.madera); }
    // sobre la calzada: braseros apagados, un poste con su banderola y canastas
    for (const [x, c] of [[24, 0], [296, 1]]) { for (let j = 0; j < 9; j++) { const w = j < 3 ? 4 : j < 6 ? 2 : 3; for (let i = -w; i <= w; i++) R.pset(x + i, 82 + j, Math.abs(i) === w ? j_K : j === 0 ? C.brasa : i < 0 ? hex('#c8703a') : hex('#8e4420')); } }
    for (const x of [262, 270]) for (let j = 0; j < 7; j++) for (let i = -3; i <= 3; i++) R.pset(x + i, 84 + j, Math.abs(i) === 3 ? j_K : j === 0 ? C.oroL : (i + j) & 1 ? C.petate : C.petateS);
  }));
  for (let x = 0; x < 320; x++) if (x < 95 || x > 230) { j_tiñe(R, x, 115, hex('#ffe4cc'), 0.35 + 0.3 * Math.sin(x * 0.5 + t * 2)); for (let j = 0; j < 7; j++) j_tiñe(R, x + Math.sin(t * 2 + j) * 1.5, 116 + j, C.piedraSS, 0.5 - j * 0.06); }
  j_humo(R, 24, 81, t, hex('#b8a0b0'), { H: 20, viento: 7, v: 0.1, n: 8, r: 2, a: 0.35 }); j_humo(R, 296, 81, t + 3, hex('#b8a0b0'), { H: 20, viento: 7, v: 0.1, n: 8, r: 2, a: 0.35 });
  // por la calzada, los que se llevan las canastas (caminan) y el que jala de una cuerda desde el borde
  for (const [i, v] of [[0, 11], [1, 11], [2, 11]]) { const X = 100 - ((t * v + i * 34) % 112); if (X > 84) continue; const f = X * 0.75; const L = j_lapiz(); j_gente(R, X, 92, t, { dir: -1, fase: -f, ropa: [C.algodon, hex('#d8744a'), hex('#e8d4b0')][i], ropaS: [C.algodonS, hex('#a04a30'), hex('#b89c74')][i], m1: [X - 4, 78], m2: [X + 3, 78], lapiz: L }); L.r(X - 5, 74, X + 4, 78, C.petate); for (let q = -5; q <= 4; q += 2) L.p(X + q, 76, C.petateS); for (let q = -4; q <= 3; q++) L.p(X + q, 73, q % 2 ? C.oroL : C.oro); L.pinta(R); }
  { const u = (t * 0.25) % 1, tira = Math.sin(t * 4) * 1.5, yB = lerp(114, 96, j_suave(0.1, 0.75, u)); j_red(R, 230, 86, 226, yB + 4, 9, 116, t, 1); if (yB > 104) j_ondas(R, 226, 117, t, hex('#fff0e0'), { r: 9 }); j_gente(R, 241 + tira, 92, t, { dir: -1, m1: [231, 85], m2: [235, 87 + tira], agacha: 0.4 + tira * 0.12, banda: C.anil, cinta: C.rojo }); j_gente(R, 254 + tira, 92, t + 1, { dir: -1, m1: [244, 86], m2: [247, 87], agacha: 0.3 + tira * 0.1, ropa: hex('#d8b46c'), ropaS: hex('#a4803e') }); R.linea(231, 86, 248, 87, C.petate); }
  // LAS TRES CANOAS. La del fondo: uno sondea con la pértiga y otro sube una canasta
  { const x = 146, y = 101, b = y - 5, p = Math.sin(t * 1.1) * 5; j_gente(R, x - 9, b + 1, t, { sin: true, dir: -1, m1: [x - 15 + p * 0.3, b - 6], m2: [x - 12 + p * 0.3, b - 10], agacha: 0.3 }); R.linea(j_R(x - 9 + p * 0.5), b - 18, j_R(x - 20), y + 3, C.maderaSS); R.linea(j_R(x - 8 + p * 0.5), b - 18, j_R(x - 19), y + 3, C.maderaL); j_ondas(R, x - 20, y + 3, t, hex('#fff0e0'), { r: 7, r0: 1 }); j_gente(R, x + 8, b + 1, t + 2, { sin: true, dir: 1, ropa: hex('#d8744a'), ropaS: hex('#a04a30'), m1: [x + 15, b - 6 + p * 0.4], m2: [x + 14, b - 3] }); const q = b - 2 + p * 0.7; R.linea(x + 15, j_R(b - 6 + p * 0.4), x + 18, j_R(q), C.petate); for (let j = 0; j < 6; j++) for (let i = -4 + (j > 3 ? 1 : 0); i <= 4 - (j > 3 ? 1 : 0); i++) R.pset(x + 18 + i, j_R(q) + j, j === 0 ? (i % 2 ? C.oroL : C.oro) : (i + j) & 1 ? C.petate : C.petateS); j_canoa(R, x, y, 40, t, 1); }
  // la de la izquierda: uno iza la red llena de barras, el otro equilibra con el remo
  { const x = 122, y = 126, b = y - 5, u = (t * 0.22 + 0.35) % 1, s = j_suave(0.12, 0.62, u) * (1 - j_suave(0.9, 1, u)), yR = lerp(136, 110, s), j1 = Math.sin(t * 5) * (s > 0.02 && s < 0.98 ? 2 : 0.4); const X = x + 29; if (yR + 8 > y) j_ondas(R, X, y + 2, t, hex('#fff4e4'), { r: 13, v: 0.8 }); j_red(R, x + 16, b - 13 + j1, X, yR, 18, y + 2, t, 4); j_gente(R, x + 8, b + 1, t, { sin: true, dir: 1, m1: [x + 16, b - 13 + j1], m2: [x + 15, b - 10 - j1], agacha: 0.5 - s * 0.4, cinta: C.rojo }); j_gente(R, x - 14, b + 1, t + 1, { sin: true, dir: -1, ropa: hex('#58a090'), ropaS: hex('#357068'), m1: [x - 21, b - 6 + Math.sin(t * 1.6) * 1.5], m2: [x - 19, b - 9] }); R.linea(x - 17, b - 15, j_R(x - 27 + Math.sin(t * 1.6) * 2), y + 4, C.maderaSS); R.linea(x - 16, b - 15, j_R(x - 26 + Math.sin(t * 1.6) * 2), y + 4, C.maderaL); j_canoa(R, x, y, 54, t, 2); if (s > 0.3) barraOro(R, x - 2, b - 1, 14, t, { brillo: 1, lodo: 0.3, ang: 0.1 }); }
  // la de la derecha: se agachan sobre el agua con las canastas; la mujer amontona
  { const x = 206, y = 124, b = y - 5, p = Math.max(0, Math.sin(t * 1.5)), q = Math.max(0, Math.sin(t * 1.5 + 2.6)); j_gente(R, x - 13, b + 1, t, { sin: true, dir: -1, m1: [x - 21, b + 3 - p * 9], m2: [x - 19, b + 1 - p * 9], agacha: 1 - p * 0.7, ropa: C.algodon, banda: C.anil }); for (let j = 0; j < 6; j++) for (let i = -4; i <= 4; i++) { const Y = j_R(b + 3 - p * 9) + j; if (Y < y + 2) R.pset(x - 23 + i, Y, j === 0 ? (i & 1 ? C.oroL : C.oroS) : (i + j) & 1 ? C.petate : C.petateS); } if (p < 0.5) j_ondas(R, x - 23, y + 2, t, hex('#fff4e4'), { r: 9 }); j_gente(R, x + 4, b + 1, t, { sin: true, dir: 1, falda: true, largo: true, ropa: hex('#e86a5a'), ropaS: hex('#a83a3a'), m1: [x + 11, b - 2 - q * 5], m2: [x + 9, b - 1 - q * 5], agacha: 0.5 - q * 0.3 }); for (let i = 0; i < 3; i++) barraOro(R, x + 15 + (i === 2 ? 0 : i * 5 - 3), b - 2 - (i === 2 ? 3 : 0), 11, t + i, { brillo: 1, lodo: 0.15 }); barraOro(R, x + 13, j_R(b - 4 - q * 6), 9, t, { brillo: 1 }); j_canoa(R, x, y, 50, t, 3); }
  // EL MUELLE: tablones en fuga, mojados, con lodo y clavos; los pilotes con sus cuerdas
  j_pon(R, j_fijo(R, 'res-muelle', () => {
    for (let y = 134; y < 180; y++) { const u = (y - 134) / 46, a = 18 - u * 22, b = 306 + u * 22; for (let x = Math.max(0, j_R(a)); x <= Math.min(319, j_R(b)); x++) {
      if (y < 137) { R.pset(x, y, y === 134 ? hex('#f4c08a') : y === 135 ? C.maderaL : C.maderaS); continue; }
      const q = (x - 162) / (1 + u * 0.42), n = Math.floor((q + 400) / 13), jx = (q + 400) - n * 13, tono = h(n, 1, 783), ve = j_vn(q * 1.6 + n * 9, y / 9 + n * 3, 784) + j_vn(q * 0.8, y / 24, 785) * 0.5;
      let v = 1.8 + (tono - 0.5) * 1.7 + (ve - 0.75) * 1.3 - u * 0.4; if (jx < 0.9) v = 0; else if (jx < 1.9) v += 0.9; const ch = j_fbm(x / 17, y / 6, 786); let c = j_ton([j_ram('#2e1c18')[0], C.maderaSS, C.maderaS, C.madera, C.maderaL, hex('#dca068')], v + 0.6, x, y);
      if (ch > 0.61) c = z_mez(c, ch > 0.66 ? hex('#e8a8a0') : hex('#5a4a5a'), ch > 0.66 ? 0.42 : 0.4); else if (ch < 0.3) c = z_mez(c, C.lodoS, 0.45);
      if (jx > 5.5 && jx < 7 && (y === 140 || y === 141 || y === 175)) c = y === 140 ? C.maderaL : j_K; R.pset(x, y, c); } }
    for (const x of [30, 88, 232, 290]) for (let y = 122; y < 139; y++) for (let i = -3; i <= 3; i++) R.pset(x + i, y, Math.abs(i) === 3 ? j_K : y < 124 ? hex('#f0b880') : i < -1 ? C.maderaL : i > 1 ? C.maderaS : (y % 5 === 0 ? C.maderaS : C.madera));
    for (const [a, b] of [[30, 88], [232, 290]]) for (let i = 0; i <= b - a; i++) { const y = 126 + Math.sin(i / (b - a) * Math.PI) * 6; if (i > 2 && i < b - a - 2) { R.pset(a + i, j_R(y), i % 3 ? C.petate : C.petateS); R.pset(a + i, j_R(y) + 1, C.petateS); R.pset(a + i, j_R(y) + 2, j_K); } }
    for (let j = 0; j < 4; j++) for (const x of [30, 232]) for (let i = -4; i <= 4; i++) R.pset(x + i, 129 + j, Math.abs(i) === 4 ? j_K : (i + j) & 1 ? C.petate : C.petateS);
    // las canastas de la izquierda y el rollo de cuerda
    for (const [x, y, w, H] of [[52, 151, 10, 13], [37, 154, 8, 10]]) { j_sombra(R, x + 3, y, w + 3, 2, 0.45); for (let j = 0; j <= H; j++) { const q = w - (j > H * 0.6 ? (j - H * 0.6) * 0.5 : 0); for (let i = -j_R(q); i <= q; i++) R.pset(x + i, y - H + j, Math.abs(i) >= q - 0.6 || j === H ? j_K : j === 0 ? C.petateS : (Math.floor((i + 40) / 2) + Math.floor(j / 2)) & 1 ? (i < 0 ? hex('#e8c888') : C.petate) : i > w * 0.4 ? hex('#7e5e2a') : C.petateS); } }
    for (const [i, j, c] of [[46, 137, 0], [50, 136, 1], [54, 137, 0], [57, 137, 2], [48, 136, 2], [52, 135, 1]]) R.disco(i + 0.5, j, 2, [C.oroS, C.oroL, C.oro][c]);
    j_petate(R, 118, 202, 143, 158, 7, 1);
  }));
  // la red tendida a secar entre dos palos, que se mece y gotea
  { const x0 = 246, x1 = 286; for (const x of [x0, x1]) for (let y = 108; y < 150; y++) for (let i = -1; i <= 1; i++) R.pset(x + i, y, i < 0 ? C.maderaL : i ? C.maderaSS : C.madera); R.rect(x0 - 3, 109, x1 + 3, 110, C.maderaS); R.rect(x0 - 3, 109, x1 + 3, 109, C.maderaL); for (let x = x0 + 2; x < x1 - 1; x++) { const L = 24 + Math.sin(x * 0.4) * 3, m = Math.sin(t * 1.4 + x * 0.12) * 1.6; for (let y = 0; y < L; y++) { const X = x + m * y / L; if ((j_R(X) + y) % 5 === 0 || (((j_R(X) - y) % 5) + 5) % 5 === 0) R.pset(j_R(X), 111 + y, y % 7 ? hex('#e8d4a4') : hex('#a88a58')); } } for (let k = 0; k < 7; k++) { const u = (t * 1.1 + h(k, 1, 787)) % 1; R.pset(j_R(x0 + 4 + h(k, 2, 787) * 34), j_R(136 + u * u * 13), C.gota); } j_sombra(R, x0 + 2, 150, 5, 1, 0.4); j_sombra(R, x1 + 2, 150, 5, 1, 0.4); }
  j_monton(R, t, o.monton ?? 0);
  // una garza en el pilote de la izquierda, que mira y se acicala
  { const x = 88, y = 121, g = Math.sin(t * 0.7) > 0.3 ? 1 : -1, b = Math.max(0, Math.sin(t * 0.9 + 1)) > 0.9 ? 1 : 0, L = j_lapiz(); L.l(x, y - 4, x, y, C.oroS); L.l(x + 1, y - 4, x + 2, y - 2, C.oroS); L.d(x, y - 7, 4, 2.4, (i, j) => (j > 0.2 ? C.algodonS : C.calL)); L.l(x + 3 * g, y - 8, x + 4 * g, y - 13 + b, C.calL, 2); L.r(Math.min(x + 4 * g, x + 6 * g), y - 15 + b, Math.max(x + 4 * g, x + 6 * g), y - 14 + b, C.calL); L.l(x + 7 * g, y - 14 + b, x + 10 * g, y - 13 + b, C.oro); L.p(x + 5 * g, y - 15 + b, j_K); L.pinta(R); }
  return { suelo: 160, libre: [60, 262], monton: [160, j_R(152 - 24 * (o.monton ?? 0))], petate: [111, 143, 209, 158], corte: [96, 230], canoas: [[146, 101], [122, 126], [206, 124]], red: [149, 118], casco: [52, 176], ciudad: [164, 70], sol: [112, 56], horizonte: HZ };
}

// los petates de delante, con las barras a secar, el casco y los collares; van pegados al borde de abajo
function j_rescateD(R, t, o) {
  j_pon(R, j_fijo(R, 'res-delante', () => { j_petate(R, 14, 92, 165, 176, 6, 2); j_petate(R, 226, 304, 165, 176, 6, 4); }));
  barraOro(R, 74, 170, 26, t, { ang: 0.12, lodo: 0.4, brillo: 1 }); barraOro(R, 82, 174, 22, t + 0.8, { ang: -0.1, lodo: 0.2, brillo: 1 }); j_joya(R, 'collar', 32, 173, t); if (o.casco !== false) j_joya(R, 'casco', 52, 175, t);
  barraOro(R, 246, 170, 28, t + 0.4, { ang: -0.08, lodo: 0.3, brillo: 1 }); barraOro(R, 254, 174, 24, t + 1.3, { ang: 0.1, lodo: 0.45, brillo: 1 }); j_joya(R, 'cuentas', 280, 172, t); j_joya(R, 'vaso', 298, 174, t); j_joya(R, 'cascabel', 270, 176, t);
}

// un personaje del elenco SENTADO (o en el sillín de la bicicleta): el torso de R.actor sin sus piernas, y las piernas dobladas con los colores de su ropa. (x, y): la cadera, en el centro del asiento; o.dir; o.pies: la y del suelo donde apoya los pies; o.cuelga: los balancea;
//   o.descalzo: el pie de delante, sin bota; lo demás de o va a R.actor (habla, sonrisa, sostiene…). Devuelve { cabeza, mano, rodilla, pie }
const j_SINP = new Map();

const j_sinPiernas = (def) => { if (!j_SINP.has(def)) j_SINP.set(def, { ...def, cuerpo: def.cuerpo.map((f, j) => (j >= 7 ? '.'.repeat(f.length) : f)) }); return j_SINP.get(def); };

export function j_sentado(R, def, x, y, t, o = {}) {
  const d = o.dir ?? 1, P = def.pal ?? {}, F = P.F ?? C.maderaS, f = P.f ?? z_mez(F, j_K, 0.3), B = P.L ?? C.maderaSS, S = P.S ?? hex('#f0c090'), pie = o.pies ?? y + 14, X = (i) => x + i * d, me = o.cuelga ? Math.sin(t * 2.4) * 1.5 : 0;
  const pierna = (q, c, b, dy) => { const L = j_lapiz(), kx = 7 + q; L.l(X(-1), y - 1 + dy, X(kx), y + 1 + dy, c, 4); L.l(X(kx), y + 1 + dy, X(kx + me * (q ? -1 : 1)), pie - 3, c, 3); L.r(Math.min(X(kx - 2 + me), X(kx + 3 + me)), pie - 2, Math.max(X(kx - 2 + me), X(kx + 3 + me)), pie, b); L.pinta(R); return [X(kx), pie]; };
  pierna(3, f, z_mez(B, j_K, 0.35), -1);
  const r = R.actor(j_sinPiernas(def), d > 0 ? x - 7 : x - 7, y + 6, t, { ...o, dir: d, quieto: false, anda: false });
  const p = pierna(0, F, o.descalzo ? S : B, 0);
  return { ...r, rodilla: [X(7), y + 1], pie: p };
}

// lo que quedó flotando: 'sombrero' (de paja), 'panuelo' (amarillo) y 'tabla'; (x, y): el centro, a ras de agua; se mecen y hacen aros
export function j_flota(R, que, x, y, t, o = {}) {
  const b = Math.sin(t * 1.5 + x * 0.05 + (que === 'tabla' ? 2 : 0)) * 1.2, X = Math.round(x), Y = Math.round(y + b), g = Math.sin(t * 1.1 + (que === 'tabla' ? 1 : 0)) * 0.05; j_ondas(R, X, Y + 1, t, o.aro ?? hex('#fff2e4'), { r0: que === 'tabla' ? 16 : 11, r: 12, v: 0.32, a: 0.6 });
  const L = j_lapiz();
  if (que === 'sombrero') { L.d(X, Y, 13, 3, (i, j) => (j < -0.3 ? hex('#f8e0a0') : Math.abs(i) > 0.86 || j > 0.5 ? C.petateS : (Math.round(i * 13) + Math.round(j * 3)) & 1 ? C.petate : hex('#ecca84'))); for (let j = 0; j < 7; j++) { const w = j < 1 ? 4 : 6; for (let i = -w; i <= w; i++) L.p(X + i + Math.round(g * 20), Y - 7 + j, j >= 5 ? C.rojo : i < -2 ? hex('#f8e0a0') : i > 3 ? C.petateS : (i + j) & 1 ? C.petate : hex('#ecca84')); } L.r(X - 2, Y - 7, X + 2, Y - 7, C.petateS); L.p(X + 11, Y - 1, hex('#8a6830')); L.p(X + 12, Y - 2, C.petate); }
  if (que === 'panuelo') { for (let j = -5; j <= 6; j++) for (let i = -15; i <= 15; i++) { const q = Math.abs(i / 15 + j * 0.04) + Math.abs((j - i * 0.06) / 5.6); if (q > 1) continue; const v = Math.sin(i * 0.62 - j * 0.5 + t * 1.9), Yy = Y + j + Math.sin(i * 0.4 + t * 1.9) * 1.1, bor = q > 0.8, lun = (((i + 60) % 6) === 0 && ((j + 60) % 4) === 0) || (((i + 63) % 6) === 0 && ((j + 62) % 4) === 0); L.p(X + i, Yy, bor ? hex('#fffbe0') : lun ? hex('#fffdf4') : v > 0.55 ? hex('#fff27a') : v > -0.5 ? hex('#fcdc3c') : hex('#dcae22')); } }
  if (que === 'tabla') { for (let i = -19; i <= 19; i++) { const dy = i * g; for (let j = -2; j <= 3; j++) L.p(X + i, Y + dy + j, j === -2 ? hex('#e8b880') : j === 3 ? C.maderaSS : j_vn(i / 5, j * 1.3, 790) > 0.6 ? C.maderaS : j_vn(i / 5, j * 1.3, 790) > 0.36 ? C.madera : C.maderaL); } for (const i of [-15, 14]) { L.p(X + i, Y - 1, j_K); L.p(X + i, Y + 1, j_K); } L.p(X - 19, Y + 1, C.maderaSS); L.p(X + 19, Y - 1, C.maderaSS); }
  const op = { f: (a, c, col) => { if (c <= y + b + (que === 'tabla' ? 3 : 3)) R.pset(a, c, col); else j_tiñe(R, a, c, col, 0.35); } }; L.pinta(R, op);
  return [X, Y - (que === 'sombrero' ? 7 : 3)];
}

// un manojo de juncos: x, el centro del pie; y, el suelo; H, el alto; n, cuántos; P, la rampa (de la sombra a la luz); se mecen con el viento
const j_juncos = (R, x, y, H, n, t, P, k = 0) => { for (let i = 0; i < n; i++) { const a = (h(i, 1, 791 + k) - 0.5) * 2, x0 = x + a * n * 1.15, Hh = H * (0.55 + h(i, 2, 791 + k) * 0.45), v = Math.sin(t * 1.1 + i * 0.5 + k) * 1.6 + a * Hh * 0.2, c = P[Math.min(P.length - 1, Math.floor(h(i, 3, 791 + k) * P.length))], c2 = P[Math.max(0, P.indexOf(c) - 1)]; for (let j = 0; j <= Hh; j++) { const u = j / Hh, X = Math.round(x0 + v * u * u), Y = Math.round(y - j); R.pset(X, Y, u > 0.82 ? P[P.length - 1] : c); if (u < 0.6) R.pset(X + 1, Y, c2); } if (i % 4 === 1) { const X = Math.round(x0 + v), Y = Math.round(y - Hh); for (let j = 0; j < 7; j++) { R.pset(X, Y - j, hex('#7a4a2e')); R.pset(X + 1, Y - j, hex('#4e2c1e')); } R.pset(X, Y - 7, P[1]); R.pset(X, Y - 8, P[1]); R.pset(X, Y - 5, hex('#a86a40')); } if (i % 3 === 2) { const s = a < 0 ? -1 : 1; for (let j = 0; j < Hh * 0.3; j++) R.pset(Math.round(x0 + v * 0.3 + s * j * 0.8), Math.round(y - Hh * 0.45 - j * 0.55 + j * j * 0.05), c); } } };

const j_CIE_A = j_ram('#5c6ca4', '#8486b4', '#b49cba', '#dcb0b4', '#f6c8b0', '#fcdcb8', '#fff0d4');

const j_borA = (x) => 146 - 12 * j_suave(40, 200, x) + Math.sin(x * 0.07) * 2.2 + (j_vn(x / 7, 2, 792) - 0.5) * 3;   // el borde del lodo

function j_amanecer(R, t, o) {
  const HZ = 76, pa = o.pasan ?? 0.25;
  R.copiar(j_fijo(R, 'ama-cielo', () => { j_cielo(R, j_CIE_A, HZ + 2, { vetas: 0.6, k: 3 }); }));
  j_halo(R, 92, 58, 40, hex('#fff6d8'), 0.75, 30); R.disco(92.5, 58.5, 11, hex('#ffeec0')); R.disco(92.5, 58.5, 9.5, hex('#fffdf0'));
  j_nubes(R, t, [[210, 18, 84, 14, 0.9, 11], [20, 26, 60, 10, 1.5, 12], [120, 34, 56, 8, 2.2, 13], [300, 40, 70, 8, 2.8, 14]], j_ram('#a08cb0', '#c8a0b4', '#eab8b0', '#fcd4bc', '#fff0dc'));
  j_aves(R, t, [[44, 16, 40, 2], [48, 16, 52, 2], [47, 16, 30, 2], [52, 16, 62, 2]], hex('#6e6088'), { libre: true });
  j_pon(R, j_fijo(R, 'ama-lejos', () => {
    j_volcanes(R, [40, 58, 28], [214, 66, 17], HZ, j_ram('#c8a0b4', '#b494b4', '#a088b0', '#fff0e4', '#dcc0cc'), 1);
    for (let x = 0; x < 320; x++) for (let y = HZ - 5 - j_R(j_vn(x / 15, 4, 793) * 5); y <= HZ; y++) R.pset(x, y, j_ton(j_ram('#c4a0b0', '#a88ca8'), (y - HZ + 8) / 8, x, y));
    const f = j_bruma(hex('#e4b4b8'), 0.42); for (const [x, w, k] of [[62, 24, 5], [168, 34, 6], [212, 20, 7], [16, 26, 8]]) j_chinampa(R, x, HZ, w, j_bruma(hex('#c49cac'), 0.52), k); j_ciudad(R, 92, 172, HZ, 134, 0.72, f, { rota: 0.3 });
  }));
  for (const [x, y, k, H] of [[108, 68, 0, 44], [122, 64, 1, 36], [150, 66, 2, 48], [166, 70, 3, 34]]) j_humo(R, x, y, t + k * 5, hex('#8c7c98'), { H, viento: 16, v: 0.045, n: 18, r: 3, a: 0.5 });
  j_agua(R, t, HZ + 1, 158, j_ram('#fcdcc4', '#ecc0b8', '#c4a4b4', '#9490ac', '#6c7ca0', '#4e6a90'), { y1: 146, refleja: 0.5, sol: [92, 13, hex('#fff8e0'), 0.85], brillo: hex('#fff0e0'), v: 0.65, ola: 0.8 });
  j_niebla(R, t, [[HZ + 2, 6, 5, 0.95], [90, 6, -4, 0.8], [104, 6, 3, 0.6]], hex('#fff0e8'));
  // una canoa sola en la neblina, y una garza que pesca
  { const x = 40 + Math.sin(t * 0.12) * 8; for (let i = -13; i <= 13; i++) for (let j = 0; j < 3; j++) R.pset(j_R(x + i), 99 + j - (Math.abs(i) > 10 ? 1 : 0), j ? hex('#6a5670') : hex('#a88890')); for (let i = -11; i <= 11; i++) j_tiñe(R, x + i, 103, hex('#5a4c6c'), 0.45); j_ondas(R, x, 103, t, hex('#fff4ec'), { r0: 12, r: 9, a: 0.45 }); }
  // lo que flota, de derecha a izquierda
  const F = []; for (const [q, x0, x1, y] of [['panuelo', 164, 12, 104], ['tabla', 224, 72, 113], ['sombrero', 190, 38, 126]]) F.push(j_flota(R, q, lerp(x0, x1, pa), y, t));
  j_niebla(R, t, [[112, 5, 7, 0.45]], hex('#fff0e8'));
  // LA ORILLA DE LODO: huellas, charcos que copian el cielo, hierba aplastada; y la espuma que la lame
  j_pon(R, j_fijo(R, 'ama-lodo', () => {
    const P = j_ram('#2c2028', '#46343a', '#62484a', '#80605a', '#a07c6e', '#c8a08a');
    for (let x = 0; x < 320; x++) for (let y = Math.round(j_borA(x)); y < 180; y++) { const d = y - j_borA(x), n = j_fbm(x / 21, y / 6, 794), g = j_vn(x / 2.6, y / 1.9, 795); let c = j_ton(P, 3.5 - d / 17 + (n - 0.5) * 3.4 + (g - 0.5) * 1.4 + (d < 2 ? 1 : 0), x, y); const ch = j_fbm(x / 26 + 9, y / 5 + 3, 796); if (d > 5 && ch > 0.63) c = ch > 0.655 ? j_ton(j_ram('#f8d0bc', '#d8b0b8', '#a898b8'), (y - 140) / 16, x, y) : P[1]; R.pset(x, y, c); }
    // huellas de botas que salen del agua hacia la raíz
    for (let i = 0; i < 9; i++) { const x = 112 + i * 9, y = 150 + (i % 2) * 5 + i * 0.4; for (let a = -3; a <= 3; a++) for (let b = -1; b <= 1; b++) if (Math.abs(a) + Math.abs(b) < 4) R.pset(j_R(x + a), j_R(y + b), b < 0 ? P[0] : a < -1 ? hex('#c8a4a4') : P[1]); }
    for (let i = 0; i < 46; i++) { const x = h(i, 1, 797) * 230, y = j_borA(x) + 4 + h(i, 2, 797) * 32; if (i % 3) { for (let q = -2; q <= 2; q++) R.linea(x, y, x + q * 2, y - 4 - h(i, q + 5, 797) * 4, [C.verdeS, C.tule, hex('#5a7048')][i % 3]); } else { R.disco(x, y, 2, P[1]); R.disco(x - 0.5, y - 0.7, 1.4, P[4]); } }
  }));
  for (let x = 0; x < 240; x++) { const y = j_borA(x) + Math.sin(t * 0.9 + x * 0.05) * 1.6; j_tiñe(R, x, y, hex('#fff4ea'), 0.75); j_tiñe(R, x, y - 1, hex('#fff0e4'), 0.3); j_tiñe(R, x, y + 1, hex('#5a4450'), 0.35); }
  // EL AHUEHUETE: tronco acanalado, raíces como arcos, y la copa que cae con su heno
  j_sombra(R, 262, 162, 70, 7, 0.5, hex('#1e1626')); j_sombra(R, 208, 164, 34, 4, 0.4, hex('#1e1626'));
  j_pon(R, j_fijo(R, 'ama-arbol', () => {
    const P = j_ram('#1e1626', '#32222e', '#4c343a', '#6c4c48', '#926a5a', '#bc8c74', '#e8b89c');
    const raiz = (pts, w0, w1, k) => { for (let s = 0; s < pts.length - 1; s++) { const [a, b] = pts[s], [c, d] = pts[s + 1], n = Math.ceil(Math.hypot(c - a, d - b) * 1.5); for (let i = 0; i <= n; i++) { const u = (s + i / n) / (pts.length - 1), x = lerp(a, c, i / n), y = lerp(b, d, i / n), w = lerp(w0, w1, u); for (let j = -w; j <= w; j += 0.5) { const v = 4.6 - (j / w + 1) * 1.9 + Math.sin(j * 1.7 + u * 5) * 0.7 + (j_vn(x / 6, y / 2 + j, 798 + k) - 0.5) * 1.8; R.pset(j_R(x), j_R(y + j), Math.abs(j) > w - 0.6 ? P[0] : j_ton(P, v, j_R(x), j_R(y + j))); } } } };
    raiz([[262, 128], [240, 141], [218, 153], [196, 164], [170, 168]], 8, 2, 1);
    raiz([[262, 130], [236, 131], [218, 134], [204, 141], [186, 143], [177, 150], [170, 160]], 7, 4, 2);   // la raíz del asiento
    const an = (y) => { const u = j_lim((y - 20) / 140); return [250 - 20 * Math.pow(u, 5) * 1.5 - 4 * (1 - u) - (u < 0.25 ? (0.25 - u) * 60 : 0), 306 + 30 * Math.pow(u, 4) + (u < 0.25 ? (0.25 - u) * 80 : 0)]; };
    for (let y = 12; y < 166; y++) { const [a, b] = an(y), ym = 160 + Math.sin(y) * 0; for (let x = Math.round(a); x <= Math.min(319, b); x++) { const q = (x - a) / (b - a), fl = Math.sin(q * 26 + j_vn(x / 9, y / 30, 799) * 5) , fi = j_vn(x / 1.7, y / 13, 800); let v = 4.7 - q * 4.4 + fl * 0.95 + (fi - 0.5) * 1.7 - (y > 150 ? (y - 150) * 0.12 : 0); if (x - a < 1.2) v = 6; const by = 160 + Math.sin(x * 0.35) * 4; if (y > by) continue; if (y > 121 && y < 141 && x - a < 16 && R.pget(x, y) && z_bay(x, y) > (x - a) / 16 - 0.05) continue; if ((y - 128) ** 2 + (x - 262) ** 2 < 100 && R.pget(x, y) && z_bay(x, y) > 0.8) continue; R.pset(x, y, x === Math.round(a) - 0 && y < 158 ? P[5] : j_ton(P, v, x, y)); } }
    // un hueco en el tronco y nudos
    for (const [x, y, rx, ry] of [[276, 92, 5, 8], [262, 122, 3, 4]]) for (let j = -ry; j <= ry; j++) for (let i = -rx; i <= rx; i++) { const d = (i / rx) ** 2 + (j / ry) ** 2; if (d <= 1) R.pset(x + i, y + j, d > 0.62 ? (i < 0 ? P[2] : P[5]) : P[0]); }
    raiz([[290, 138], [284, 152], [270, 166], [262, 174]], 7, 3, 3); raiz([[306, 140], [310, 158], [319, 172]], 7, 4, 4);
    for (let i = 0; i < 26; i++) { const x = 184 + h(i, 1, 801) * 56, y = 138 + (x < 204 ? 0 : -(x - 204) * 0.16) + h(i, 2, 801) * 3 - 4; R.pset(j_R(x), j_R(y), i % 3 ? C.verdeS : C.tule); R.pset(j_R(x) + 1, j_R(y), hex('#5a7048')); }   // musgo
    // la rama grande hacia el agua
    raiz([[268, 40], [240, 34], [214, 36], [190, 30], [172, 32]], 7, 2, 5); raiz([[222, 36], [206, 46], [192, 50]], 4, 1.5, 6);
  }));
  // la copa: racimos de hojas, con la luz rosa por la izquierda; la esquina de arriba a la derecha queda en sombra y tranquila
  j_pon(R, j_fijo(R, 'ama-copa', () => {
    const P = j_ram('#1c2430', '#263644', '#34504a', '#4a6c50', '#6e8c58', '#a4ac6c', '#ecc49c'), Q = [];
    for (let i = 0; i < 84; i++) { const u = h(i, 1, 802), x = 168 + u * 162, y = -6 + h(i, 2, 802) * (22 + 30 * Math.sin(Math.min(1, u * 1.5) * 1.7)) * (0.5 + u * 0.55), r = 8 + h(i, 3, 802) * 9; Q.push([x, y, r]); }
    Q.sort((a, b) => a[1] - b[1]);
    for (const [x, y, r] of Q) for (let j = -r; j <= r; j++) for (let i = -r * 1.35; i <= r * 1.35; i++) { const X = j_R(x + i), Y = j_R(y + j), d = Math.hypot(i / 1.35, j) / r + (j_vn(X / 2.2, Y / 1.8, 803) - 0.5) * 0.5; if (d > 1 || X < 0 || X > 319 || Y < 0) continue; const os = j_suave(236, 292, X + (h(X, Y, 807) - 0.5) * 8), v = 3.2 - (i / r) * 1.3 - (j / r) * 1.5 + (h(X, Y >> 1, 804) - 0.5) * 2.2 ; R.pset(X, Y, j_ton(P, lerp(v, 1.05 + (v - 3) * 0.26, os), X, Y)); }
  }));
  // el heno que cuelga de la rama y se mece, y las gotas que caen después de la lluvia
  for (let i = 0; i < 40; i++) { const x = 172 + h(i, 1, 805) * 104, y0 = 34 + h(i, 2, 805) * 12, H = 8 + h(i, 3, 805) * 24, v = Math.sin(t * 0.9 + x * 0.05) * 2.4, c = [hex('#6e8070'), hex('#93a088'), hex('#546a64')][i % 3]; for (let j = 0; j < H; j++) { const u = j / H, X = j_R(x + v * u * u + Math.sin(j * 0.6 + i) * 0.8); R.pset(X, j_R(y0 + j), u > 0.7 && i % 2 ? hex('#c4bca0') : c); if (u < 0.5) R.pset(X + 1, j_R(y0 + j), c); } }
  for (let k = 0; k < 14; k++) { const T = 1.6 + h(k, 1, 806) * 2, u = ((t + h(k, 2, 806) * 9) % T) / T, x = 170 + h(k, 3, 806) * 90, fin = x < 200 ? 128 : 136, y = 58 + Math.max(0, u - 0.4) ** 2 * 2.78 * (fin - 58); if (u > 0.4) { R.pset(j_R(x), j_R(y), hex('#fff4f0')); R.pset(j_R(x), j_R(y - 1), hex('#dcd8f0')); R.pset(j_R(x), j_R(y - 2), hex('#dcd8f0')); } if (u > 0.95) j_ondas(R, x, fin, 0.3, hex('#fff6f0'), { r0: 1, r: 4, n: 1, a: 0.8 }); }
  // una garza pesca en la orilla
  { const x = 28, y = 150, p = j_suave(0.72, 0.76, (t * 0.21) % 1) * (1 - j_suave(0.8, 0.88, (t * 0.21) % 1)), L = j_lapiz(), cc = hex('#e8e0ec'), cs = hex('#a89cb8'); L.l(x - 1, y - 9, x - 1, y, hex('#7a6050')); L.l(x + 2, y - 9, x + 3, y, hex('#7a6050')); L.d(x, y - 12, 6, 3.4, (i, j) => (j > 0 || i < -0.6 ? cs : cc)); L.l(x + 5, y - 13, lerp(x + 7, x + 11, p), lerp(y - 22, y - 12, p), cc, 2); const hx = lerp(x + 8, x + 13, p), hy = lerp(y - 23, y - 10, p); L.r(hx - 1, hy - 1, hx + 2, hy + 1, cc); L.p(hx + 1, hy - 1, j_K); L.l(hx + 3, hy, lerp(hx + 8, hx + 5, p), lerp(hy + 1, hy + 6, p), hex('#e8a040')); L.p(hx - 2, hy - 1, cs); L.p(hx - 3, hy, cs); L.pinta(R); if (p > 0.5) j_ondas(R, x + 18, y - 2, t * 2, hex('#fff4ec'), { r: 7, r0: 1 }); }
  return { suelo: 158, libre: [64, 176], asiento: [196, 140], pies: 158, flotan: F, horizonte: HZ, sol: [92, 58], ciudad: [134, HZ] };
}

// los juncos de delante, a los dos lados, con sus gotas y una libélula
function j_amanecerD(R, t, o) {
  const P = j_ram('#1e2c30', '#2e4640', '#48664c', '#6c8452', '#a8a868');
  j_juncos(R, 14, 182, 62, 26, t, P, 1); j_juncos(R, 52, 184, 34, 16, t + 1, P, 2); j_juncos(R, 304, 182, 48, 24, t + 2, P, 3); j_juncos(R, 262, 184, 26, 12, t + 3, P, 4);
  for (let k = 0; k < 7; k++) { const x = [6, 18, 27, 40, 296, 308, 316][k], y = 150 + (k * 7) % 22; if (Math.sin(t * 1.7 + k * 2) > 0.3) { R.pset(x, y, hex('#fff6f0')); R.pset(x, y + 1, hex('#c8d8f0')); } }
  { const u = (t * 0.13) % 1, q = Math.floor(u * 4), v = j_suave(0.7, 1, u * 4 - q), A = [[40, 126], [66, 134], [84, 120], [58, 112], [40, 126]], x = lerp(A[q][0], A[q + 1][0], v), y = lerp(A[q][1], A[q + 1][1], v) + Math.sin(t * 3) * 1; for (let i = 0; i < 7; i++) R.pset(j_R(x - i), j_R(y + (i > 4 ? 1 : 0)), i < 2 ? hex('#2a4a6a') : i % 2 ? hex('#3a9ab0') : hex('#7ae0dc')); if (Math.floor(t * 30) % 2) { for (const [i, j] of [[-2, -2], [-3, -3], [-4, -3], [-1, -3], [0, -4]]) j_tiñe(R, x + i, y + j, hex('#ffffff'), 0.75); } else for (const [i, j] of [[-3, -1], [-4, -1], [-3, 1], [0, -2], [1, -3]]) j_tiñe(R, x + i, y + j, hex('#ffffff'), 0.75); }
}

const j_CIE_D = j_ram('#4a9ad8', '#6cb4e6', '#92ccee', '#b8e0f2', '#dcf0f0', '#f6f2dc');

const j_NUBE_D = j_ram('#8eb4d4', '#b8d4e8', '#dcecf4', '#f8fcff', '#ffffff');

// una casa de pueblo de lejos: muros de cal con zócalo rojo, puerta con su cortina y techo de palma a dos aguas
const j_casa = (R, x0, x1, yT, suelo, k = 0, o = {}) => {
  const an = x1 - x0, cx = (x0 + x1) / 2, hP = o.techo ?? Math.round(an * 0.42);
  for (let y = yT; y <= suelo; y++) for (let x = x0; x <= x1; x++) { const q = (x - x0) / an, zo = y > suelo - 9; let v = 3.6 - q * 1.7 + (j_fbm(x / 9, y / 7, 810 + k) - 0.5) * 2.4 - (y - yT < 6 ? 1.6 : 0); const c = zo ? j_ton([C.rojoS, C.rojo, C.rojoL], 1.3 - q + (h(x, y, 811) - 0.5), x, y) : j_ton([C.calSS, C.calS, hex('#dccfb4'), C.cal, C.calL], v, x, y); R.pset(x, y, c); if (!zo && j_vn(x / 5, y / 4, 812 + k) > 0.83 && y > suelo - 26) R.pset(x, y, C.lodoL); }
  if (o.puerta) { const [a, b, H] = o.puerta; for (let y = suelo - H; y <= suelo; y++) for (let x = a; x <= b; x++) R.pset(x, y, x === a || x === b || y === suelo - H ? C.maderaS : h(x, y >> 2, 813) > 0.8 ? hex('#3a2820') : hex('#241822')); for (let x = a - 1; x <= b + 1; x++) R.pset(x, suelo - H - 1, C.madera); }
  for (let y = yT - hP; y <= yT + 4; y++) { const u = (y - yT + hP) / hP, w = lerp(an * 0.14, an / 2 + 6, Math.min(1.04, u)); for (let x = Math.round(cx - w); x <= cx + w; x++) { const fr = y > yT + 1 && h(x, 1, 814 + k) > 0.55; if (fr) continue; const fi = j_vn(x / 1.6, y / 5 + (x % 3), 815 + k), ca = (y - yT + hP) % 7; let v = 2.7 - (x - cx) / w * 0.9 + (fi - 0.5) * 2.6 - (ca === 0 ? 1.6 : ca === 1 ? -0.6 : 0) - (y > yT ? 1.4 : 0); if (y - (yT - hP) < 2) v += 0.8; R.pset(x, y, j_ton(j_ram('#4a3420', '#7a5a30', '#a47e40', '#caa254', '#e6c67a', '#f8e4a8'), v, x, y)); } }
};

// una olla de barro panzuda; (x, y) donde apoya; w media panza; devuelve la boca
const j_olla = (R, x, y, w, H, k = 0) => { j_sombra(R, x + 2, y, w + 3, 2, 0.4); for (let j = 0; j <= H; j++) { const u = j / H, a = u < 0.16 ? w * 0.72 : u < 0.26 ? w * 0.58 : w * Math.sqrt(Math.max(0.08, 1 - ((u - 0.62) / 0.46) ** 2)); for (let i = -Math.round(a); i <= a; i++) { const bo = Math.abs(i) > a - 0.8 || j === H, q = i / a; let v = 2.6 - q * 1.7 + (h(x + i, j, 816 + k) - 0.5) * 0.7; const ban = u > 0.4 && u < 0.52; R.pset(x + i, y - H + j, bo ? j_K : u < 0.1 ? hex('#4a2418') : ban ? ((i + j) & 3 ? C.algodon : C.rojoS) : j_ton(k % 2 ? j_ram('#3a2a2a', '#5e4640', '#86685a', '#b0907a') : j_ram('#6a2e1c', '#9a4a2a', '#c86e3e', '#eaa06a'), v, x + i, j)); } } return [x, y - H]; };

// el vapor que sube a hebras
const j_vapor = (R, x, y, t, k = 0, H = 22, c = hex('#fffaf0'), a0 = 0.6) => { for (let s = 0; s < 3; s++) for (let j = 0; j < H; j++) { const u = j / H, a = Math.sin(u * 7 - t * 3 + s * 2 + k) * (1 + u * 3); const f = (1 - u) * a0 * (0.55 + 0.45 * Math.sin(u * 9 - t * 4 + s * 1.7)); if (f > 0.1) { j_tiñe(R, x + (s - 1) * 3 + a, y - j, c, f); j_tiñe(R, x + (s - 1) * 3 + a + 1, y - j, c, f * 0.6); } } };

// los manojos que cuelgan del techo: x, y0 (de dónde), qué: 0 hierba verde, 1 flores amarillas, 2 lavanda, 3 ristra de chiles, 4 mazorcas, 5 hojas anchas, 6 raíces, 7 guaje
const j_cuelga = (R, x, y0, q, t, k = 0) => {
  const v = Math.sin(t * 1.2 + k * 1.3) * 1.8, L = j_lapiz(), X = (j, i = 0) => x + i + v * (j / 22);
  for (let j = 0; j < 5; j++) R.pset(j_R(X(j)), y0 + j, C.petateS);
  if (q <= 2 || q === 5) { const P = q === 0 ? j_ram('#2e5a30', '#4a8a3c', '#7cb850') : q === 1 ? j_ram('#4a7a34', '#7aa848', '#ffd84a') : q === 2 ? j_ram('#4a6a4a', '#7a6ab0', '#b09ae0') : j_ram('#1e4a34', '#2e7048', '#58a060'); for (let i = -5; i <= 5; i++) for (let j = 4; j < 20 - Math.abs(i) * 0.7 - h(i + 9, k, 817) * 4; j++) { const w = 1 + (j - 4) * 0.42; if (Math.abs(i) > w) continue; const c = q === 5 ? (Math.abs(i) % 3 === 0 ? P[0] : j % 5 === 0 ? P[2] : P[1]) : j > 13 && h(i, j, 818 + k) > 0.4 ? P[2] : h(i, j, 819 + k) > 0.5 ? P[1] : P[0]; L.p(X(j, i), y0 + j, c); } L.r(X(4, -1), y0 + 5, X(4, 1), y0 + 6, C.rojo); }
  if (q === 3) for (let j = 4; j < 22; j++) for (let i = -3; i <= 3; i++) { const s = ((j >> 1) + (i > 0 ? 1 : 0)) % 3; if (Math.abs(i) < 3 - (s === 2 ? 1 : 0)) L.p(X(j, i), y0 + j, s === 0 ? hex('#e8483a') : s === 1 ? hex('#b02a2a') : hex('#7a1e24')); }
  if (q === 4) for (const [a, j0] of [[-3, 5], [3, 5], [0, 8]]) for (let j = 0; j < 11; j++) { const w = j < 3 ? 1 : 2 - (j > 9 ? 1 : 0); for (let i = -w; i <= w; i++) L.p(X(j0 + j, a + i), y0 + j0 + j, j < 3 ? (i ? C.petate : hex('#f2e2b0')) : (i + j) & 1 ? (a === 0 ? hex('#8a3a5a') : hex('#ffd458')) : a === 0 ? hex('#6a2a4a') : hex('#e0a030')); }
  if (q === 6) for (const [a, H] of [[-3, 12], [0, 15], [3, 10]]) for (let j = 4; j < H + 4; j++) { const w = j < 7 ? 1.4 : 1.4 * (1 - (j - 7) / H); for (let i = -Math.ceil(w); i <= w; i++) L.p(X(j, a + i), y0 + j, i < 0 ? hex('#e8c8a0') : hex('#b88a5c')); }
  if (q === 7) { L.d(X(10), y0 + 8, 2.4, 3, (i) => (i < 0 ? hex('#e8a850') : hex('#b87828'))); L.d(X(16), y0 + 15, 4.6, 5, (i, j) => (i + j < -0.5 ? hex('#ffd890') : i + j < 0.5 ? hex('#e8a850') : hex('#a8641e'))); }
  L.pinta(R);
};

function j_puesto(R, t, o) {
  const HZ = 104;
  R.copiar(j_fijo(R, 'pue-cielo', () => { j_cielo(R, j_CIE_D, HZ, { vetas: 0.45, k: 6 }); }));
  j_nubes(R, t, [[20, 20, 88, 24, 1.4, 21], [200, 14, 70, 18, 2.1, 22], [270, 50, 96, 20, 0.8, 23], [110, 34, 54, 13, 3, 24]], j_NUBE_D);
  j_aves(R, t, [[30, 20, 10, 3], [36, 20, 24, 3], [58, -13, 80, 2]], hex('#3a5a80'), { libre: true });
  j_pon(R, j_fijo(R, 'pue-lejos', () => {
    j_volcanes(R, [74, 104, 62], [262, 84, 34], HZ - 4, j_ram('#90a4c8', '#7488b4', '#5a6e9c', '#ffffff', '#bcd4ec'), -1);
    for (let x = 0; x < 320; x++) { const y0 = HZ - 14 - j_R(j_vn(x / 26, 1, 820) * 9 + j_vn(x / 6, 2, 821) * 3); for (let y = y0; y <= HZ + 8; y++) R.pset(x, y, j_ton(j_ram('#a8c878', '#82ac5c', '#5e8c48', '#44703c'), (y - y0) / 6 + (h(x >> 1, y, 822) - 0.5) * 1.6, x, y)); }
    // surcos de maíz en la ladera
    for (let r = 0; r < 4; r++) for (let x = 60; x < 268; x += 3) { const y = HZ - 6 + r * 5, H = 4 + r * 1.6; for (let j = 0; j < H; j++) { R.pset(x + (r % 2), y - j, j > H - 2 ? C.maiz : C.verdeS); if (j % 3 === 1) { R.pset(x + (r % 2) - 1, y - j - 1, C.verde); R.pset(x + (r % 2) + 1, y - j - 1, C.verdeL); } } }
    // el piso de tierra apisonada
    const P = j_ram('#7a5636', '#9a7248', '#b88e5e', '#d2aa76', '#e6c492');
    for (let y = HZ + 8; y < 180; y++) for (let x = 0; x < 320; x++) { const u = (y - HZ) / 76; R.pset(x, y, j_ton(P, 2.9 - u * 0.5 + (j_fbm(x / 34, y / 8, 823) - 0.5) * 2.6 + (j_vn(x / 2.4, y / 1.6, 824) - 0.5) * 1.1, x, y)); }
    for (let i = 0; i < 70; i++) { const x = h(i, 1, 825) * 320, y = 116 + h(i, 2, 825) * 62; if (i % 3) { R.pset(x, y, P[4]); R.pset(x + 1, y, P[4]); R.pset(x, y + 1, P[0]); R.pset(x + 1, y + 1, P[0]); } else for (let q = -1; q <= 1; q++) R.linea(x, y, x + q * 2, y - 3, i % 2 ? C.verde : C.tule); }
    j_casa(R, 0, 50, 78, 130, 1, { puerta: [18, 32, 28], techo: 26 }); j_casa(R, 262, 319, 84, 132, 2, { puerta: [282, 297, 28], techo: 28 });
    // la barda de carrizo y un maguey entre las casas
    for (let x = 51; x < 104; x++) for (let y = 110 + (x % 4 === 0 ? -1 : 0); y < 131; y++) R.pset(x, y, y === 116 || y === 125 ? C.maderaS : x % 4 === 0 ? C.petateS : x % 4 === 1 ? hex('#ecd094') : C.petate); for (let x = 51; x < 104; x++) { j_tiñe(R, x, 131, j_K, 0.45); j_tiñe(R, x, 132, j_K, 0.25); }
    for (const [x, y, s] of [[60, 134, 1], [252, 134, 0.8]]) for (let i = -6; i <= 6; i++) { const a = i / 6 * 1.25, L = (15 - Math.abs(i) * 0.6) * s; for (let j = 0; j < L; j++) { const w = (1 - j / L) * 1.8; for (let q = -w; q <= w; q++) R.pset(j_R(x + Math.sin(a) * j + q), j_R(y - Math.cos(a) * j), q < 0 ? hex('#a8d0a0') : q > w - 1 ? hex('#3e6e5e') : hex('#6ea488')); } }
  }));
  // la gente del pueblo que pasa por la calle, detrás: una con su cántaro, uno con leña, dos niños que corren
  { const x1 = ((t * 9) % 260) + 38, x2 = 330 - ((t * 7 + 40) % 380); j_gente(R, x1, 133, t, { dir: 1, fase: x1 * 0.8, falda: true, largo: true, ropa: hex('#f2ead8'), banda: C.anil, m1: [x1 + 2, 113], m2: [x1 - 2, 113] }); R.disco(x1 + 0.5, 114, 4.4, j_K); R.disco(x1 + 0.5, 114, 3.4, hex('#c8703a')); R.pset(j_R(x1) - 1, 112, hex('#f0a870')); if (x2 > -20) { const L = j_lapiz(); for (let q = -5; q <= 5; q++) for (let j = 0; j < 4; j++) L.p(x2 + 4 + q * 0.6 + 2, 118 + j + (q & 1), (q + j) & 1 ? C.madera : C.maderaS); j_gente(R, x2, 134, t, { dir: -1, fase: x2 * 0.8, ropa: hex('#d8a46c'), ropaS: hex('#a87840'), lapiz: L, m1: [x2 - 4, 124] }); L.pinta(R); } }
  // un niño que corre detrás de su pelota de hule, y dos vecinos que platican junto a la casa de la derecha
  { const u = (t * 0.16) % 1, v = u < 0.5 ? u * 2 : 2 - u * 2, X = 58 + v * 40, d = u < 0.5 ? 1 : -1, L = j_lapiz(); j_gente(R, X, 142, t, { dir: d, fase: X * 0.9, ropa: hex('#e8a83a'), ropaS: hex('#b07a24'), banda: C.anil, m1: [X + 7 * d, 131 + Math.sin(t * 9)] }); const bx = X + 13 * d, by = 141 - Math.abs(Math.sin(t * 6)) * 6; R.disco(bx + 0.5, by, 2.6, j_K); R.disco(bx + 0.5, by, 1.8, hex('#6a3a2a')); j_tiñe(R, bx, 142, j_K, 0.4); }
  { const g = Math.sin(t * 2.2) > 0.2; j_gente(R, 240, 138, t, { dir: 1, ropa: hex('#4a8aa8'), ropaS: hex('#2c5a78'), manto: C.algodon, mantoS: C.algodonS, m1: g ? [247, 125] : [244, 131] }); j_gente(R, 254, 139, t, { dir: -1, falda: true, largo: true, ropa: hex('#e8d4b0'), ropaS: hex('#b89c74'), banda: C.grana, m1: [248, 130 - (g ? 0 : 2)] }); }
  // el guajolote que picotea
  j_guajolote(R, 30 + Math.sin(t * 0.35) * 14, 150, t, Math.cos(t * 0.35) > 0 ? 1 : -1);
  // EL PUESTO: la pared de carrizo del fondo con sus repisas
  j_sombra(R, 168, 148, 74, 10, 0.34, hex('#3a2418')); for (const x of [109, 229]) j_sombra(R, x, 156, 7, 2, 0.45);
  j_pon(R, j_fijo(R, 'pue-puesto', () => {
    for (let x = 112; x <= 222; x++) for (let y = 66; y <= 138; y++) { const q = x % 5, at = y % 24 > 21; let v = q === 0 ? 0.3 : q === 1 ? 3 : q === 4 ? 1.4 : 2.3; v += (h(x / 5 | 0, 1, 826) - 0.5) * 1.1 - (y < 84 ? (84 - y) / 9 : 0) - (y > 128 ? 0.6 : 0); R.pset(x, y, at ? (y % 24 === 22 ? C.madera : C.maderaS) : j_ton(j_ram('#4e3a24', '#7a5c34', '#a07e48', '#c0a062', '#d8bc80'), v, x, y)); }
    for (const [y, x0, x1] of [[105, 116, 160], [105, 194, 220]]) { R.rect(x0, y, x1, y, C.maderaL); R.rect(x0, y + 1, x1, y + 2, C.maderaS); R.rect(x0, y + 3, x1, y + 3, C.maderaSS); }
    for (const [x, y, w, H, k] of [[122, 104, 4, 8, 0], [133, 104, 5, 9, 1], [145, 104, 4, 7, 2], [155, 104, 3, 9, 3], [200, 104, 4, 9, 1], [212, 104, 5, 8, 4]]) j_olla(R, x, y, w, H, k);
    // los postes y las vigas
    for (const x of [106, 226]) for (let y = 58; y <= 155; y++) for (let i = -3; i <= 3; i++) R.pset(x + i, y, Math.abs(i) === 3 ? j_K : j_ton([C.maderaS, C.madera, C.maderaL], 1.6 - i * 0.6 + (j_vn(i * 2, y / 6, 827) - 0.5) * 1.6, x + i, y)); for (const x of [106, 226]) { for (let i = -4; i <= 4; i++) for (let j = 0; j < 4; j++) R.pset(x + i, 78 + j, Math.abs(i) === 4 ? j_K : (i + j) & 1 ? C.petate : C.petateS); }
    R.rect(98, 64, 234, 68, C.maderaS); R.rect(98, 64, 234, 65, C.maderaL); R.rect(98, 69, 234, 69, j_K);
  }));
  // los manojos, que se mecen
  [[118, 0], [129, 3], [141, 1], [153, 5], [165, 2], [178, 4], [190, 0], [201, 6], [212, 3], [221, 7]].forEach(([x, q], k) => j_cuelga(R, x, 68, q, t, k));
  // el techito de palma con su fleco vivo
  j_pon(R, j_fijo(R, 'pue-techo', () => { for (let y = 30; y <= 63; y++) { const u = (y - 30) / 33, a = lerp(116, 88, u), b = lerp(216, 244, u); for (let x = Math.round(a); x <= b; x++) { const ca = (y - 30 + ((x * 0.13) | 0) % 2) % 8, fi = j_vn(x / 1.5 + (y >> 3) * 7, y / 7, 828); let v = 3.6 - (x - a) / (b - a) * 1.4 + (fi - 0.5) * 3 - (ca === 0 ? 1.8 : ca === 7 ? -0.7 : 0) - u * 0.4; R.pset(x, y, x <= a + 0.5 || x >= b - 0.5 || y === 30 ? hex('#5a4020') : j_ton(j_ram('#5a4020', '#8a6630', '#b48c44', '#d6b05a', '#f0d284', '#fff0b8'), v, x, y)); } } for (let x = 114; x < 219; x++) for (let j = 0; j < 4; j++) R.pset(x, 28 + j, j === 0 ? hex('#fff0b8') : (x >> 1) % 5 === 0 ? C.maderaS : hex('#c49a4c')); }));
  for (let x = 88; x <= 244; x++) { const H = 3 + h(x, 1, 829) * 6 + Math.sin(t * 2 + x * 0.09) * 1.1, c = [hex('#8a6630'), hex('#b48c44'), hex('#d6b05a'), hex('#f0d284')][Math.floor(h(x, 2, 829) * 4)]; for (let j = 0; j < H; j++) R.pset(j_R(x + Math.sin(t * 1.6 + x * 0.07) * j * 0.12), 63 + j, j > H - 2 ? hex('#5a4020') : c); }
  // EL FOGÓN: tres piedras, el comal con las tortillas que se inflan, la olla que humea
  { const x = 264, y = 156; j_halo(R, x, y - 4, 24, C.fuego, 0.35 + 0.08 * Math.sin(t * 9), 14); j_sombra(R, x, y + 1, 30, 4, 0.35); for (const dx of [-14, 0, 14]) { R.disco(x + dx, y - 2, 6.4, j_K); R.disco(x + dx, y - 2, 5.4, (X, Y) => j_ton(j_ram('#4a4248', '#6e6468', '#968a88', '#c0b0a4'), 2.6 - (X - x - dx) * 0.22 - (Y - y + 2) * 0.24, X, Y)); }
    for (let k = 0; k < 9; k++) { const X = x - 15 + k * 3.8, H = 4 + Math.abs(Math.sin(t * (6 + k % 3) + k * 2)) * 6; for (let j = 0; j < H; j++) { const w = (1 - j / H) * 2; for (let i = -w; i <= w; i++) R.pset(j_R(X + i + Math.sin(t * 8 + j + k) * 0.6), y - 3 - j, j < 2 ? C.fuegoL : j < H * 0.6 ? C.fuego : C.brasa); } }
    for (const [a, b] of [[-26, -6], [26, 5]]) for (let i = 0; i <= 16; i++) for (let j = 0; j < 3; j++) R.pset(j_R(x + a + (b - a) * i / 16), y - 1 + j - (i > 12 ? 1 : 0), j === 0 ? C.maderaL : j === 2 ? C.maderaSS : C.madera);
    for (let j = -4; j <= 4; j++) for (let i = -24; i <= 24; i++) { const d = (i / 24) ** 2 + (j / 4.4) ** 2; if (d <= 1) R.pset(x + i, y - 14 + j, d > 0.86 ? (j > 0 ? j_K : hex('#6a4a40')) : hex(h(i, j, 830) > 0.7 ? '#5a3e38' : '#46302e')); } for (let i = -23; i <= 23; i++) { R.pset(x + i, y - 9 - (Math.abs(i) > 18 ? 1 : 0), hex('#2e1e22')); }
    for (const [dx, dy, k] of [[-13, 0, 0], [0, -1, 1], [13, 0, 2]]) { const inf = Math.max(0, Math.sin(t * 1.3 + k * 2.1)) * 2; for (let j = -2 - j_R(inf); j <= 2; j++) for (let i = -6; i <= 6; i++) if ((i / 6.4) ** 2 + (j / (j < 0 ? 2.4 + inf : 2.4)) ** 2 <= 1) R.pset(x + dx + i, y - 14 + dy + j, h(i, j, 831 + k) > 0.86 ? hex('#b07838') : j < 0 ? hex('#fff0c4') : hex('#ecce90')); }
    j_vapor(R, x, y - 19, t, 1, 20); }
  { const b = j_olla(R, 304, 158, 13, 23, 0); for (let i = -7; i <= 7; i++) { const q = Math.sin(t * 6 + i) > 0.4 ? 1 : 0; R.pset(304 + i, b[1] + 1 - q, hex('#f0c070')); } j_vapor(R, 304, b[1] - 1, t, 4, 30, hex('#fff6e4'), 0.7); }
  // a la izquierda, el metate con su masa y la canasta de mazorcas
  { const x = 36, y = 170; j_sombra(R, x, y, 20, 3, 0.4); const L = j_lapiz(); for (let i = -16; i <= 16; i++) for (let j = 0; j < 5; j++) L.p(x + i, y - 14 + j + (i + 16) * 0.12, j === 0 ? hex('#a8a0a4') : h(i, j, 832) > 0.6 ? hex('#6a6068') : hex('#80767c')); L.l(x - 13, y - 9, x - 14, y, hex('#5a525a'), 3); L.l(x + 12, y - 6, x + 13, y, hex('#5a525a'), 3); const m = Math.sin(t * 0) * 0; L.d(x - 2 + m, y - 14, 5, 2, () => hex('#fff0cc')); L.l(x + 3, y - 15, x + 13, y - 13, hex('#b8b0b4'), 3); L.pinta(R); }
  return { suelo: 160, libre: [54, 112], curandera: [172, 144], mesa: [120, 135, 210, 156], piedra: [131, 137], bernal: [96, 160], comal: [264, 142], olla: [304, 135], horizonte: HZ };
}

// un guajolote que camina, se esponja y picotea
const j_guajolote = (R, x, y, t, d = 1) => { const L = j_lapiz(), X = (i) => x + i * d, p = j_suave(0.55, 0.65, (t * 0.4) % 1) * (1 - j_suave(0.8, 0.9, (t * 0.4) % 1)), a = Math.sin(t * 5) * 1.5; j_sombra(R, x, y, 9, 1, 0.4); L.l(X(-1), y - 5, X(-1 + a), y, C.oroS); L.l(X(3), y - 5, X(3 - a), y, C.oroS); for (let i = 0; i < 9; i++) { const g = 2 + i * 0.16; L.l(X(-4), y - 9, X(-4 + Math.cos(g + 0.55) * 11), y - 9 - Math.sin(g + 0.55) * 11, (u) => (u > 0.85 ? hex('#f2e2c0') : u > 0.7 ? hex('#8a4a2a') : i % 2 ? hex('#4a3a4a') : hex('#33283a')), 2); } L.d(X(0), y - 8, 7, 5, (i, j) => (j < -0.3 ? hex('#6a5a70') : (Math.round(i * 7) + Math.round(j * 5)) & 1 ? hex('#3a2e42') : hex('#4e3e54'))); const hx = lerp(9, 12, p), hy = lerp(17, 3, p); L.l(X(5), y - 11, X(hx - 1), y - hy + 1, hex('#58a0c8'), 2); L.r(Math.min(X(hx - 1), X(hx + 1)), y - hy - 1, Math.max(X(hx - 1), X(hx + 1)), y - hy + 1, hex('#7ac0e0')); L.p(X(hx), y - hy, j_K); L.p(X(hx + 2), y - hy, C.oro); L.p(X(hx + 2), y - hy + 1, hex('#e8483a')); L.p(X(hx + 1), y - hy + 2, hex('#e8483a')); L.p(X(hx), y - hy + 3, hex('#c83a3a')); L.pinta(R); };

// la mesa baja de tablas, por delante de la curandera: jarritos, el molcajete, un manojo cortado, el tazón y (o.piedra 0–1) la piedrita verde con su brillo
function j_puestoD(R, t, o) {
  j_sombra(R, 166, 156, 50, 3, 0.42);
  j_pon(R, j_fijo(R, 'pue-mesa', () => {
    for (const x of [126, 202]) for (let y = 144; y <= 156; y++) for (let i = -3; i <= 3; i++) R.pset(x + i, y, Math.abs(i) === 3 ? j_K : i < 0 ? C.madera : C.maderaS);
    for (let y = 134; y <= 141; y++) { const u = (y - 134) / 7, a = 124 - u * 4, b = 206 + u * 4; for (let x = Math.round(a); x <= b; x++) { const ta = (y - 134) % 4 === 3; R.pset(x, y, y === 134 || x - a < 1 || b - x < 1 ? j_K : ta ? C.maderaS : j_ton([C.madera, C.maderaL, hex('#d8a468'), hex('#f0c488')], 1.8 + (j_vn(x / 9, y * 1.3, 833) - 0.5) * 2.4 - (x - a) / (b - a) * 0.6, x, y)); } }
    for (let y = 142; y <= 146; y++) for (let x = 120; x <= 210; x++) R.pset(x, y, y === 146 || x === 120 || x === 210 ? j_K : y === 142 ? hex('#f4cc94') : j_ton([C.maderaS, C.madera, C.maderaL], 1.5 + (j_vn(x / 11, y, 834) - 0.5) * 2 - (y - 142) * 0.2, x, y));
    // un paño bordado que cuelga
    for (let y = 137; y <= 151; y++) for (let x = 146; x <= 168; x++) { const c = y < 142 ? C.algodon : (x - 146) % 6 < 3 !== (y % 6 < 3) && y > 146 && y < 150 ? C.rojo : y === 151 ? (x % 2 ? C.algodonS : null) : x > 163 ? C.algodonS : C.algodon; if (c) R.pset(x, y, c); }
    j_olla(R, 140, 139, 4, 8, 1); j_olla(R, 194, 139, 5, 9, 0); j_olla(R, 204, 141, 3, 6, 3);
    for (const [i, c] of [[0, '#4a8a3c'], [1, '#7cb850'], [2, '#2e5a30'], [3, '#7cb850'], [4, '#4a8a3c']]) R.linea(176 + i * 2, 141 - (i % 2), 186 + i, 137 + (i % 3), hex(c)); R.rect(182, 138, 183, 141, C.rojo);
    { const x = 157, y = 142; for (let j = 0; j < 6; j++) { const w = 7 - j * 0.6; for (let i = -Math.round(w); i <= w; i++) R.pset(x + i, y - 6 + j, Math.abs(i) >= w - 0.6 || j === 5 ? j_K : j === 0 ? hex('#3a3238') : i < 0 ? hex('#8a7e84') : hex('#645a62')); } R.linea(x + 1, y - 7, x + 5, y - 11, hex('#a89ca0')); R.linea(x + 2, y - 7, x + 6, y - 11, hex('#6a5e66')); for (let i = -4; i <= 0; i++) R.pset(x + i, y - 7, hex('#7cb850')); }
  }));
  // en la esquina de delante, a la derecha, la canasta de mazorcas y las calabazas
  j_sombra(R, 276, 178, 34, 3, 0.4);
  j_pon(R, j_fijo(R, 'pue-canasta', () => { for (const [x, c, d] of [[246, 0, 0], [257, 1, 1]]) { const P = c ? j_ram('#8a3a14', '#c8641e', '#f09038', '#ffc070') : j_ram('#2e4a2a', '#4e7a3a', '#7ea850', '#c0d880'), L = j_lapiz(); L.d(x, 173 + d, 8, 5, (i, j) => { const g = Math.abs(Math.sin(i * 7)); return P[Math.max(0, Math.min(3, Math.round(2 - i * 0.7 - j * 1.1 - (g < 0.3 ? 1 : 0))))]; }); L.r(x - 1, 166 + d, x + 1, 168 + d, C.verdeS); L.pinta(R); }
    const x = 288, y = 179; for (let j = 0; j < 15; j++) { const w = 20 - j * 0.25; for (let i = -Math.round(w); i <= w; i++) R.pset(x + i, y - 15 + j, Math.abs(i) >= w - 0.8 ? j_K : j < 2 ? ((i + j) & 1 ? C.petateS : hex('#8a6830')) : (Math.floor((i + 60) / 3) + Math.floor(j / 3)) & 1 ? (i < 0 ? hex('#ecd094') : C.petate) : i > 8 ? hex('#7e5e2a') : C.petateS); }
    for (let k = 0; k < 9; k++) { const X = x - 16 + k * 4, a = (k - 4) * 0.12, c = k % 3 === 1 ? j_ram('#5a2444', '#8a3a5a', '#b8607c') : j_ram('#b87c20', '#e8aa34', '#ffe084'), L = j_lapiz(); for (let j = 0; j < 12; j++) { const w = j > 9 ? 1 : 2; for (let i = -w; i <= w; i++) L.p(X + i + a * j * 2, y - 14 - j + (k % 2) * 2, i < -1 ? c[2] : (i + j) & 1 ? c[1] : i > 0 ? c[0] : c[1]); } L.r(X - 2, y - 15 + (k % 2) * 2, X + 2, y - 13 + (k % 2) * 2, k % 2 ? hex('#d8e0a0') : hex('#9cb868')); L.pinta(R); } }));
  if (o.piedra) { const u = j_lim(o.piedra), x = 131, y = 140; if (u > 0.05) { const L = j_lapiz(); L.d(x, y - 2, 3, 2, (i, j) => (i + j < -0.5 ? hex('#c8ffe0') : i + j < 0.5 ? C.jade : C.jadeS)); L.pinta(R); const b = Math.max(0, Math.sin(t * 2.6)); R.pset(x - 1, y - 3, hex('#f4fff8')); if (b > 0.6) for (const [i, j] of [[-1, -5], [-1, -1], [-3, -3], [1, -3]]) R.pset(x + i, y + j, C.jadeL); j_halo(R, x, y - 2, 9, C.jadeL, 0.35 * b * u); } }
}

// los pueblos: el color de la tilma, el de la rodela, el del penacho y su emblema
const j_PUEBLOS = [['#f6f0e0', '#d8382e', '#f8f8f4', 'garza'], ['#3a78c8', '#f6c842', '#7ae0f0', 'aguila'], ['#3aa05a', '#f6f0e0', '#e8583a', 'sol'], ['#f08a2c', '#3a2a3a', '#ffd84a', 'garza'], ['#a04ab0', '#f6d84a', '#ff9ac8', 'aguila']].map(([a, b, c, e]) => ({ a: hex(a), as: z_mez(hex(a), j_K, 0.35), b: hex(b), c: hex(c), e }));

// un estandarte de plumas: (x, y), la punta de abajo del asta; H, el alto; P, el pueblo; con su emblema (garza, águila o sol) si cabe; las plumas ondean
export function j_estandarte(R, x, y, H, P, t, k = 0) {
  const w = Math.max(1, Math.round(H * 0.2)), yT = Math.round(y - H), v = Math.sin(t * 2.4 + k), pl = Math.max(1, Math.round(H * 0.11));
  for (let j = yT; j <= y; j++) { R.pset(j_R(x), j, C.maderaL); if (H > 22) { R.pset(j_R(x) + 1, j, C.maderaS); } }
  const cy = yT + pl + w, disc = P.e === 'sol';
  for (let j = -w - pl; j <= w + pl; j++) for (let i = -w - pl; i <= w + pl; i++) { const d = disc ? Math.hypot(i, j) : Math.max(Math.abs(i), Math.abs(j)); const X = j_R(x + i + v * (j + w) * 0.03), Y = cy + j; if (d > w + pl + 0.2 || (H > 22 && d > w && (disc ? Math.floor(Math.atan2(j, i) * 5 + 20) : i + j + 40) % 3 === 0 && d > w + pl - 1)) continue; let c = d > w ? (((disc ? Math.floor(Math.atan2(j, i) * 5 + 20) : Math.abs(j) > Math.abs(i) ? i : j) + 40) % 2 ? P.c : z_mez(P.c, P.b, 0.35)) : d > w - 1 && w > 2 ? C.oroL : P.b; if (i > w * 0.4 && d <= w) c = z_mez(c, j_K, 0.18); R.pset(X, Y, c); }
  if (w >= 5) { const X = (i) => j_R(x + i), Y = (j) => cy + j; if (P.e === 'sol') solOro(R, j_R(x), cy, w - 1.4, t, { brillo: 1 }); else { const G = P.e === 'garza' ? ['...##..', '..#.##.', '....#..', '..###..', '.####..', '..##...', '..#.#..', '..#.#..'] : ['#.....#', '##.#.##', '#######', '.#####.', '..###..', '..###..', '.#.#.#.']; const c = P.e === 'garza' ? C.calL : C.oroL; G.forEach((f, j) => { for (let i = 0; i < 7; i++) if (f[i] === '#') { R.pset(X(i - 3), Y(j - 4), c); } }); } }
  if (H > 14) for (const s of [-1, 1]) for (let j = 0; j < H * 0.22; j++) R.pset(j_R(x + s * (w + 1) + Math.sin(t * 3 + j * 0.5 + k + s) * j * 0.18), cy + w + j, j % 2 ? P.c : P.a);
}

// uno de la tropa, de H px de alto con los pies en (x, y); camina hacia dir (f, la fase); q, su número (lanza, rodela o tambor)
const j_tropa = (R, x, y, H, P, f, q, t, dir = -1) => {
  x = Math.round(x); y = Math.round(y);
  if (H < 4) { R.pset(x, y, z_mez(P.as, j_K, 0.3)); R.pset(x, y - 1, P.a); if (H > 2.8) R.pset(x, y - 2, C.maderaSS); if (H > 3.3 && q % 3 === 0) R.pset(x, y - 4, P.c); return; }
  if (H < 11.5) { const w = Math.max(1, Math.round(H * 0.17)), lp = Math.max(1, Math.round(H * 0.28)), a = Math.sin(f) * H * 0.16; const yb = y - lp; R.linea(x - (w > 1 ? 1 : 0), yb, x - a, y, j_PIELS[0]); R.linea(x + (w > 1 ? 1 : 0), yb, x + a, y, j_PIEL[0]); const hB = Math.round(H * 0.34), hC = Math.round(H * 0.34), bo = Math.cos(f * 2) > 0.3 ? 1 : 0; R.rect(x - w, yb - hB - bo, x + w, yb - bo, P.a); R.rect(x - w * dir, yb - hB - bo, x - w * dir, yb - bo, P.as); R.rect(x - w, yb - hB - hC - bo, x + w, yb - hB - 1 - bo, j_PIEL[q % 3]); R.rect(x - w, yb - hB - hC - bo, x + w, yb - hB - hC + (H > 8 ? 1 : 0) - bo, C.maderaSS); if (q % 2) { R.pset(x, yb - hB - hC - 1 - bo, P.c); if (H > 7) { R.pset(x - 1, yb - hB - hC - 2 - bo, P.c); R.pset(x + 1, yb - hB - hC - 2 - bo, P.c); } } if (q % 3 !== 1) { R.linea(x + dir * (w + 1), y - 1, x + dir * (w + 1), Math.round(y - H * 1.35), C.maderaS); R.pset(x + dir * (w + 1), Math.round(y - H * 1.35) - 1, C.calL); } if (H > 6) { const r = H * 0.17; R.disco(x + dir * w + 0.5, yb - hB * 0.4 - bo, r + 0.6, P.b); R.pset(x + dir * w, Math.round(yb - hB * 0.4) - bo, P.c); } return; }
  const L = j_lapiz(), g = j_gente(R, x, y, t, { dir, fase: f, ropa: P.a, ropaS: P.as, piel: j_PIEL[q % 3], pielS: j_PIELS[q % 3], banda: P.b, cinta: P.c, m1: [x + 6 * dir, y - 9], lapiz: L }), hy = g.cabeza[1];
  if (q % 2) for (let i = -3; i <= 3; i++) for (let j = 0; j < 4 - Math.abs(i) * 0.5; j++) L.p(x + i, hy - 1 - j, (i & 1) ? P.c : j > 1 ? C.oroL : P.b);
  L.d(x + 5 * dir, y - 8, 3.4, 3.4, (i, j) => (Math.hypot(i, j) > 0.75 ? P.c : (i + j > 0.1 ? P.b : z_mez(P.b, C.calL, 0.35)))); for (const i of [-2, 0, 2]) L.p(x + 5 * dir + i, y - 4, P.c);
  if (q % 3 !== 1) { L.l(x + 7 * dir, y - 1, x + 7 * dir, y - 23, C.madera); L.p(x + 7 * dir, y - 24, C.calL); L.p(x + 7 * dir, y - 25, C.calL); L.p(x + 6 * dir, y - 22, P.c); }
  L.pinta(R);
};

// las cinco columnas: por dónde van (P0 → P1 → P2), ya repartidas en filas a distancia de la talla: [x, y, talla]
const j_talla = (y) => 2.3 + Math.max(0, y - 71) / 111 * 14.5;

const j_COLS = [[[322, 71], [246, 88], [128, 160]], [[326, 71], [262, 92], [178, 196]], [[330, 72], [282, 96], [238, 198]], [[334, 72], [306, 100], [300, 200]], [[338, 73], [326, 104], [360, 200]]].map(([a, b, c]) => { const L = []; let ac = 0, px = a[0], py = a[1]; for (let i = 0; i <= 2000; i++) { const u = i / 2000, x = lerp(lerp(a[0], b[0], u), lerp(b[0], c[0], u), u), y = lerp(lerp(a[1], b[1], u), lerp(b[1], c[1], u), u); ac += Math.hypot(x - px, y - py) / (j_talla(y) * 0.72); px = x; py = y; while (L.length <= ac * 8) L.push([x, y]); } return L; });   // ocho puntos por fila

const j_enCol = (c, w) => { const L = j_COLS[c], q = Math.max(0, Math.min(L.length - 1.001, w * 8)), i = Math.floor(q), f = q - i; return [lerp(L[i][0], L[i + 1][0], f), lerp(L[i][1], L[i + 1][1], f)]; };

// un bergantín: (x, y) la línea de flotación, s el tamaño; vela latina que se hincha, remos, bandera
const j_bergantin = (R, x, y, s, t, k = 0) => {
  const b = Math.sin(t * 1.4 + k * 1.7) * 0.7, X = (i) => x + i * s, Y = (j) => y + b - j * s, w = 9 * s;
  for (let i = -w - 2; i <= w + 2; i++) { if ((Math.round(i + t * 5) + k) % 4 < 2) j_tiñe(R, x + i, y + 1, C.calL, 0.8); j_tiñe(R, x + i, y + 2, C.lago0, 0.5); } for (let i = 0; i < 7 * s; i++) j_tiñe(R, x - w - 2 - i, y + (i % 2), C.calL, 0.7 * (1 - i / (7 * s)));
  R.poligono([[X(-9), Y(4)], [X(-7), Y(3)], [X(6), Y(3)], [X(10), Y(5)], [X(7), Y(-0.4)], [X(-7), Y(-0.4)]], (a, c) => (c < Y(2.6) ? C.maderaL : c < Y(1.4) ? C.madera : C.maderaS));
  const vi = 1 + Math.sin(t * 1.2 + k) * 0.15; R.linea(j_R(X(0)), j_R(Y(3)), j_R(X(0)), j_R(Y(17)), C.maderaSS);
  R.poligono([[X(-6), Y(5)], [X(0.6), Y(16)], [X(1 + 6 * vi), Y(6)]], (a, c) => (a > X(2.6) ? C.algodonS : (a - j_R(x)) % 4 === 0 ? hex('#e4dcc8') : C.calL)); if (s > 0.85) { R.poligono([[X(4), Y(5)], [X(7), Y(11)], [X(10), Y(5.4)]], (a) => (a > X(7.4) ? C.algodonS : C.calL)); }
  for (let i = 0; i < 4 * s; i++) R.pset(j_R(X(0) - i - 1), j_R(Y(17.4) + Math.sin(t * 6 + i + k) * 0.7), C.rojo); if (s > 0.7) for (let i = -2; i <= 1; i++) { const q = Math.sin(t * 2.6 + k) * 1.4; R.linea(j_R(X(i * 3)), j_R(Y(1.6)), j_R(X(i * 3) - 2 + q), j_R(y + 2), C.maderaSS); }
};

const j_cerro = (x) => 145 + Math.sin(x * 0.06) * 1.6 + (x > 118 ? Math.pow((x - 118) / 62, 2) * 36 : 0);

function j_ejercito(R, t, o) {
  const HZ = 66, av = o.avanza ?? 1;
  R.copiar(j_fijo(R, 'eje-cielo', () => { j_cielo(R, j_ram('#3f8fd0', '#5ea6dc', '#84c0e6', '#b0d8ec', '#e4e4cc', '#fbe2a4'), HZ + 2, { vetas: 0.5, k: 9 }); }));
  j_nubes(R, t, [[30, 16, 96, 26, 1.3, 31], [220, 12, 62, 15, 2, 32], [150, 30, 70, 16, 0.9, 33], [310, 36, 90, 16, 2.6, 34]], j_ram('#98b0cc', '#c4d4e0', '#ecece4', '#fffaec', '#ffffff'));
  j_aves(R, t, [[28, 15, 20, 3], [34, 15, 34, 3], [32, 15, 8, 3], [46, -11, 60, 2]], hex('#3c5876'), { libre: true });
  j_pon(R, j_fijo(R, 'eje-lejos', () => {
    j_volcanes(R, [216, 76, 34], [66, 70, 20], HZ, j_ram('#92a4c4', '#788cb2', '#62749c', '#ffffff', '#c4d8ec'), 1);
    for (let x = 0; x < 320; x++) for (let y = HZ - 4 - j_R(j_vn(x / 15, 9, 840) * 5); y <= HZ + 7; y++) R.pset(x, y, j_ton(j_ram('#8cac9c', '#7a9e8c', '#6e9484', '#5c8878'), (y - HZ + 8) / 5, x, y));
    for (const [x, w, k] of [[8, 38, 1], [52, 26, 2], [184, 34, 3], [226, 24, 4]]) j_chinampa(R, x, HZ + 5, w, j_bruma(hex('#bcdce0'), 0.18), k);
    j_ciudad(R, 78, 184, HZ + 6, 130, 0.92, j_bruma(hex('#dcecf0'), 0.08));
  }));
  j_agua(R, t, HZ + 7, 168, j_ram('#d4f0e4', '#94d8d0', '#5abcbc', '#379fac', '#277f94', '#1e6880'), { y1: 150, refleja: 0.42, brillo: hex('#f4fffa'), v: 1 });
  // las dos calzadas que salen de la ciudad
  for (let x = 184; x < 290; x++) { const y = HZ + 8 + (x - 184) * 0.03; R.pset(x, j_R(y), C.calL); R.pset(x, j_R(y) + 1, C.piedraS); if (x % 9 === 0) R.pset(x, j_R(y) + 1, C.lago0); }
  // los trece barcos
  [[24, 84, 0.55], [62, 81, 0.5], [104, 85, 0.55], [150, 83, 0.55], [196, 86, 0.6], [42, 95, 0.75], [88, 97, 0.8], [136, 96, 0.8], [180, 98, 0.8], [20, 112, 1.05], [66, 114, 1.1], [112, 114, 1.1], [150, 117, 1.15]].forEach(([x, y, s], k) => j_bergantin(R, ((x + 24 + t * (0.8 + s)) % 344) - 24, y, s, t, k));
  // el llano de la orilla: hierba pisada, tierra dorada y caminos
  j_pon(R, j_fijo(R, 'eje-llano', () => {
    const P = j_ram('#5c5a2c', '#7e7a38', '#a29a48', '#c4b45c', '#dfca7c', '#f4e4a4'), T = j_ram('#8a6236', '#ae8448', '#cca45e', '#e4c27c', '#f6dfa0');
    for (let y = HZ + 6; y < 180; y++) { const u = (y - HZ - 6) / 108, xo = 300 - 210 * Math.pow(u, 0.62) + Math.sin(y * 0.22) * 5 * u + (j_vn(y / 5, 1, 841) - 0.5) * 10 * u; for (let x = Math.max(0, Math.round(xo)); x < 320; x++) { const d = x - xo, s = 1 + u * 5; if (d < 1 + u * 3) { R.pset(x, y, d < 1 + u ? C.calL : T[4]); continue; } const n = j_fbm(x / (7 * s), y / (1.6 * s), 842), g = j_vn(x / (0.5 * s), y / (0.4 * s), 843); let v = 2.6 + (n - 0.5) * 4 + (g - 0.5) * 1.5 - u * 0.4; R.pset(x, y, n > 0.5 ? j_ton(T, v - 0.7, x, y) : j_ton(P, v, x, y)); } }
    for (let c = 0; c < 5; c++) for (let w = 0; w < j_COLS[c].length / 8 - 0.5; w += 0.1) { const [x, y] = j_enCol(c, w), H = j_talla(y); for (let i = -H * 0.8; i <= H * 0.8; i++) { const Y = j_R(y + 1 + (h(j_R(x + i), j_R(y), 844) - 0.5) * H * 0.2); if (R.pget(j_R(x + i), Y) && h(j_R(x + i), Y, 845) > 0.25) R.pset(j_R(x + i), Y, j_ton(T, 1.6 + h(j_R(x + i) >> 1, Y, 846) * 2, j_R(x + i), Y)); } }
    for (let i = 0; i < 90; i++) { const y = 84 + Math.pow(h(i, 1, 847), 0.7) * 94, u = (y - 72) / 108, x = 300 - 200 * Math.pow(u, 0.62) + 8 + h(i, 2, 847) * 220; const H = 1 + u * 6; if (x < 320 && R.pget(j_R(x), j_R(y))) for (let q = -2; q <= 2; q++) R.linea(x, y, x + q * H * 0.4, y - H, [C.verdeS, C.tule, C.verde][i % 3]); }
  }));
  // el polvo dorado que levantan, por detrás de los de delante
  const polvo = (y0, y1, a) => { for (let y = y0; y <= y1; y++) { const u = (y - 72) / 108, xo = 296 - 200 * Math.pow(Math.max(0, u), 0.62); for (let x = Math.max(0, Math.round(xo)); x < 320; x++) { const q = (j_vn((x + t * 9) / 22, y / 7 - t * 0.35, 848) * 0.65 + j_vn((x + t * 14) / 9, y / 4 - t * 0.6, 849) * 0.35 - 0.42) * a * Math.min(1, (y - y0 + 1) / 5, (y1 - y + 1) / 8); if (q > 0.05 + z_bay(x, y) * 0.08) j_tiñe(R, x, y, hex('#ffe6a0'), Math.min(0.7, q)); } } };
  // LAS COLUMNAS, de lejos a cerca
  const G = [], paso = t * 0.85, fr = paso - Math.floor(paso);
  for (let c = 0; c < 5; c++) { const n = j_COLS[c].length / 8 - 1, cab = lerp(n * 0.42, n + 1, av) - c * 0.6 * (1 - av); for (let i = 0; i < n; i++) { const w = i + fr; if (w > cab) continue; const id = i - Math.floor(paso) + 9000, [x, y] = j_enCol(c, w), H = j_talla(y); if (H < 3 && i % 2) continue; for (const l of H > 11.5 ? [-0.42, 0.42] : [-0.55, 0, 0.55]) G.push([y + l * 1.5, x + l * H, H, c, w * 3.3 + l * 2, id * 3 + Math.round(l * 2) + 40]); if (id % 6 === c) G.push([y - 0.4, x, H, c, -1, id]); } }
  G.sort((a, b) => a[0] - b[0]); let hecho = false;
  for (const [y, x, H, c, f, q] of G) { if (!hecho && y > 100) { polvo(74, 118, 1.5); hecho = true; } if (f < 0) j_estandarte(R, x, y - H * 0.5, H * 2.3, j_PUEBLOS[c], t, q); else j_tropa(R, x, y, H, j_PUEBLOS[c], f, Math.abs(q), t); } if (!hecho) polvo(74, 118, 1.5);
  // los tambores (huéhuetl) que marcan el paso, en un claro
  { const x = 214, y = 134, g = Math.abs(Math.sin(t * 5.3)), g2 = Math.abs(Math.cos(t * 5.3)); j_sombra(R, x + 2, y, 12, 1, 0.4); const L = j_lapiz(); for (let j = 0; j < 12; j++) { const w = 4 - (j > 9 ? 0 : Math.sin(j / 9 * 3.1) * 0.7); for (let i = -Math.round(w); i <= w; i++) if (!(j > 9 && Math.abs(i) < 2)) L.p(x + i, y - 11 + j, j < 2 ? C.algodon : j === 5 || j === 7 ? C.oroL : i < -1 ? C.maderaL : i > 1 ? C.maderaS : C.rojo); } j_gente(R, x + 9, y, t, { dir: -1, m1: [x + 2, y - 11 - g * 6], m2: [x - 1, y - 11 - g2 * 6], ropa: hex('#f08a2c'), ropaS: hex('#a85a1c'), cinta: C.calL }); L.pinta(R); if (g < 0.2) for (const i of [-6, 6]) R.pset(x + i, y - 14, C.calL); }
  polvo(120, 179, 0.8);
  // EL CERRO de delante, con su hierba al viento, flores, piedras y magueyes
  j_pon(R, j_fijo(R, 'eje-cerro', () => { const P = j_ram('#34421e', '#4c6228', '#6a8234', '#8ca044', '#b4bc5c', '#dcd884'); for (let x = 0; x < 186; x++) for (let y = Math.round(j_cerro(x)); y < 180; y++) { const d = y - j_cerro(x), n = j_fbm(x / 19, y / 7, 850); let c = j_ton(P, 4.2 - d / 13 + (n - 0.5) * 3 + (h(x, y >> 1, 851) - 0.5) * 1.6 + (d < 2 ? 0.8 : 0), x, y); if (n > 0.64 && d > 5) c = j_ton(j_ram('#8a6236', '#ae8448', '#cca45e'), 1 + (h(x, y, 852) - 0.5) * 2, x, y); R.pset(x, y, c); } for (const [x, y, r] of [[34, 170, 7], [44, 173, 5], [158, 172, 6]]) for (let j = -r; j <= r * 0.6; j++) for (let i = -r * 1.5; i <= r * 1.5; i++) { const d = Math.hypot(i / 1.5, j) / r; if (d <= 1) R.pset(j_R(x + i), y + j, d > 0.9 ? j_K : j_ton(j_ram('#5a5248', '#7e7466', '#a69a88', '#cec2ac'), 2 - (i / r) * 0.8 - (j / r) * 1.4 + (h(j_R(x + i), y + j, 853) - 0.5), j_R(x + i), y + j)); } }));
  for (let i = 0; i < 74; i++) { const x = h(i, 1, 854) * 176, y = j_cerro(x) + h(i, 2, 854) * Math.max(0, 178 - j_cerro(x)), H = 3 + h(i, 3, 854) * 4, v = Math.sin(t * 2.2 + x * 0.08) * 1.4; for (let q = -1; q <= 1; q++) R.linea(x, y, x + q * 1.6 + v, y - H, [hex('#8ca044'), hex('#6a8234'), hex('#dcd884')][(i + q + 3) % 3]); if (i % 6 === 0) { R.pset(j_R(x + v), j_R(y - H) - 1, i % 4 ? hex('#f6c842') : hex('#f0584a')); R.pset(j_R(x + v) + 1, j_R(y - H) - 1, i % 4 ? hex('#fff0a0') : hex('#ff9a7a')); } }
  j_maguey(R, 20, 158, 26, t);
  return { suelo: 162, libre: [44, 150], cerro: [[0, 145], [118, 145], [150, 154], [180, 180]], ciudad: [130, HZ + 6], barcos: [112, 114], tambor: [214, 134], horizonte: HZ };
}

// un maguey grande: (x, y) el pie, r el largo de las pencas
const j_maguey = (R, x, y, r, t, P = j_ram('#24483e', '#3e6e5e', '#6ea488', '#a8d0a0', '#e0f0c0')) => { const L = []; for (let i = -7; i <= 7; i++) L.push(i); L.sort((a, b) => Math.abs(b) - Math.abs(a)); for (const i of L) { const a = i / 7 * 1.42, l = r * (1 - Math.abs(i) * 0.022) * (i % 2 ? 0.86 : 1), v = Math.sin(t * 1.1 + i) * 0.015; for (let j = 0; j <= l; j += 0.6) { const u = j / l, g = a + v * u * 6 + (a * 0.22) * u * u, w = Math.sin(Math.min(1, u * 1.25 + 0.2) * Math.PI) ** 0.6 * r * 0.115 * (u > 0.8 ? 1 - (u - 0.8) * 4 : 1) + 0.6, X = x + Math.sin(g) * j, Y = y - Math.cos(g) * j; for (let q = -w; q <= w; q += 0.7) { const n = q / w; R.pset(j_R(X + Math.cos(g) * q), j_R(Y + Math.sin(g) * q), Math.abs(n) > 0.82 ? P[0] : n < -0.35 ? P[3] : n < 0.3 ? P[2] : P[1]); } if (u > 0.95) R.pset(j_R(X), j_R(Y), hex('#3a2020')); } } };

// por delante, al pie del cerro, pasan más: lanzas con plumas, cabezas y dos estandartes grandes; bajan hacia la izquierda y no tapan a los del cerro
function j_ejercitoD(R, t, o) {
  const v = 11, av = o.avanza ?? 1, pie = (x) => 196 + Math.pow(1 - j_lim(x / 320), 1.4) * 46;
  for (let i = 0; i < 24; i++) { const X = 344 - ((t * v + i * 16) % 384), k = i, y = pie(X), P = j_PUEBLOS[(k * 2) % 5], b = Math.abs(Math.sin(X * 0.3)) * 1.4; if (X < lerp(330, -12, Math.min(1, av * 1.3))) continue; const yT = y - 40 - (k % 3) * 5 - b; for (let j = yT; j < 180; j++) { R.pset(j_R(X + 5), j_R(j), C.madera); R.pset(j_R(X + 6), j_R(j), C.maderaSS); } for (let j = 0; j < 6; j++) for (let q = -2; q <= 2; q++) if (Math.abs(q) <= (j < 3 ? j * 0.8 : (6 - j) * 0.8)) R.pset(j_R(X + 5 + q), j_R(yT - 5 + j), q < 0 ? hex('#c8d4e0') : hex('#5a6478')); for (let j = 0; j < 5; j++) { R.pset(j_R(X + 4 - j * 0.6 + Math.sin(t * 4 + i) * 0.8), j_R(yT + 3 + j), P.c); R.pset(j_R(X + 7 + j * 0.6 + Math.sin(t * 4 + i) * 0.8), j_R(yT + 3 + j), P.b); }
    const yc = y - 15 - b; if (yc < 181) { const L = j_lapiz(); for (let j = 0; j < 9; j++) for (let q = -5; q <= 5; q++) if (!(j === 0 && Math.abs(q) > 3)) L.p(X - 4 + q, yc + j, j < 3 || q > 1 ? hex('#1c1620') : j_PIEL[k % 3]); for (let q = -5; q <= 5; q++) L.p(X - 4 + q, yc + 3, P.c); for (let q = -4; q <= 4; q++) for (let j = 0; j < 7 - Math.abs(q); j++) L.p(X - 4 + q * 1.2, yc - 1 - j, (q & 1) ? P.c : j > 3 ? C.oroL : P.b); L.pinta(R); }
    if (k % 12 === 5 && X > 150) j_estandarte(R, X - 4, 182, 52 - Math.max(0, 200 - X) * 0.5, j_PUEBLOS[k === 5 ? 0 : 2], t, k); }
}

// LAS ANDAS CON EL SOL: (x, suelo), el centro; r, el radio del sol; f, la fase del paso; dibuja a los cuatro que las llevan (dos de este lado y dos del otro), los palos, la tarima con su manta y sus plumas, y T.solOro. o.op: cómo se pintan las figuras (lápiz); o.f(c), el filtro de la tarima; o.sol: opciones del sol; o.g(x), la y del suelo. Devuelve { sol: [x, y] }
export function j_andas(R, x, suelo, r, f, t, o = {}) {
  const g = o.g ?? (() => suelo), q = o.f ?? ((c) => c), d = o.dir ?? -1, m = Math.abs(Math.cos(f)) > 0.7 ? 1 : 0, e = r + 7, yP = suelo - 13 - m, ladea = (X) => (g(X) - suelo) * 0.6;
  for (const [a, k] of [[-e + 9, 1], [e - 7, 2]]) { const L = j_lapiz(); j_cargador(L, x + a, g(x + a) - 2, f + 1.2 + k, { dir: d, carga: 4, k }); L.pinta(R, { ...o.op, ...(o.op ? {} : { f: (X, Y, c) => R.pset(X, Y, z_mez(c, C.noche1, 0.35)) }) }); }
  const palo = (dy, c) => { for (let i = -e - 9; i <= e + 9; i++) { const Y = j_R(yP + dy + ladea(x + i)); R.pset(j_R(x + i), Y - 1, q(j_K)); R.pset(j_R(x + i), Y, q(c ? C.maderaL : C.madera)); R.pset(j_R(x + i), Y + 1, q(C.maderaS)); R.pset(j_R(x + i), Y + 2, q(j_K)); } };
  palo(-3, 0);
  const w = Math.round(r * 0.86), ys = yP - 9 - r;
  // la tarima: la manta con greca y fleco, y los abanicos de plumas a los lados
  for (const s of [-1, 1]) for (let i = 0; i < 7; i++) { const a = -0.2 + i * 0.24, L = 9 + r * 0.24; for (let j = 0; j < L; j++) { const X = x + s * (w - 2 + Math.cos(a) * j), Y = yP - 6 - Math.sin(a) * j + Math.sin(t * 2.4 + i + s) * j * 0.03; R.pset(j_R(X), j_R(Y), q(j > L - 3 ? C.oroL : i % 3 === 0 ? hex('#2fa457') : i % 3 === 1 ? hex('#2aa0c8') : C.rojo)); R.pset(j_R(X), j_R(Y) + 1, q(i % 3 === 0 ? hex('#17683a') : i % 3 === 1 ? hex('#1c6484') : C.rojoS)); } }
  for (let i = -w; i <= w; i++) { const dy = ladea(x + i); for (let j = 0; j < 10; j++) { const c = j === 0 ? C.oroL : j === 9 ? (i & 1 ? C.rojo : null) : j < 3 ? C.grana : (((i + 60) % 8 < 4) !== (j > 5)) ? C.algodon : C.grana; if (c) R.pset(j_R(x + i), j_R(yP - 8 + j + dy), q(Math.abs(i) >= w ? j_K : c)); } }
  solOro(R, j_R(x), j_R(ys), r, t, { brillo: 1, luz: 0.75, ...(o.sol ?? {}) });
  palo(0, 1);
  for (const [a, k] of [[-e - 1, 0], [e + 3, 3]]) { const L = j_lapiz(); j_cargador(L, x + a, g(x + a) + 1, f + k * 1.4, { dir: d, carga: 4, k }); L.pinta(R, o.op ?? {}); }
  return { sol: [j_R(x), j_R(ys)] };
}

const j_loma = (x) => 126 + x * 0.122;   // la línea por la que sube la fila

const j_SENDA = [[-14, 118], [60, 103], [122, 96], [84, 85], [36, 76], [78, 66], [104, 58], [74, 50], [58, 44]];   // la vereda que se pierde loma arriba, de cerca a lejos

const j_enSenda = (u) => { const q = j_lim(u, 0, 0.9999) * (j_SENDA.length - 1), i = Math.floor(q), f = q - i, a = j_SENDA[i], b = j_SENDA[i + 1]; return [lerp(a[0], b[0], f), lerp(a[1], b[1], j_suave(0, 1, f) * 0.5 + f * 0.5), b[0] > a[0] ? 1 : -1]; };

function j_cargadores(R, t, o) {
  const HZ = 82, pa = o.pasan ?? (t % 8) / 8, xs = lerp(182, 122, pa);
  R.copiar(j_fijo(R, 'car-cielo', () => {
    j_cielo(R, j_ram('#0b0f26', '#101836', '#182449', '#24305f', '#3a3f78', '#5c4f8c', '#86629a'), HZ + 2, { vetas: 0.7, k: 12 });
    // la vía láctea, en diagonal, y las estrellas chicas
    for (let y = 0; y < HZ; y++) for (let x = 0; x < 320; x++) { const d = (y - 62 + (x - 60) * 0.26) / 20, n = j_fbm(x / 20, y / 11, 860); let v = Math.exp(-d * d) * (0.25 + n * 0.9) - Math.exp(-((d - 0.2) ** 2) * 9) * j_vn(x / 12, y / 6, 861) * 0.45; v *= 1 - j_suave(205, 285, x) * (1 - j_suave(40, 74, y)); if (v > 0.28 + z_bay(x, y) * 0.4) R.pset(x, y, z_mez(R.pget(x, y), hex('#8a7ac8'), 0.3)); if (h(x, y, 862) < 0.004 + Math.max(0, v) * 0.05) R.pset(x, y, z_mez(R.pget(x, y), hex('#e8e4ff'), 0.35 + h(x, y, 863) * 0.55)); }
  }));
  for (let k = 0; k < 46; k++) { const x = j_R(h(k, 1, 864) * 320), y = j_R(h(k, 2, 864) * 74), b = 0.5 + 0.5 * Math.sin(t * (1.4 + h(k, 3, 864) * 2.4) + k * 1.7), c = k % 5 === 0 ? hex('#ffe0b0') : k % 5 === 1 ? hex('#b0d0ff') : hex('#f4f4ff'); if (x > 270 && y < 50) continue; j_tiñe(R, x, y, c, 0.45 + b * 0.55); if (b > 0.7 && k % 3 === 0) for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) j_tiñe(R, x + i, y + j, c, 0.4); }
  // la estrella del norte, encima de la vereda
  { const x = 62, y = 30, b = 0.7 + 0.3 * Math.sin(t * 2.1); j_halo(R, x, y, 11, hex('#cfe0ff'), 0.35 * b); for (let i = -7; i <= 7; i++) { const a = (1 - Math.abs(i) / 8) * b; j_tiñe(R, x + i, y, hex('#ffffff'), a); j_tiñe(R, x, y + i, hex('#ffffff'), a); } R.rect(x - 1, y - 1, x + 1, y + 1, hex('#ffffff')); }
  { const u = (t % 9) / 0.9; if (u < 1) for (let i = 0; i < 16; i++) j_tiñe(R, 236 - u * 60 - (-i) * 1.4, 18 + u * 26 - i * 0.6, hex('#ffffff'), (1 - i / 16) * (1 - u) * 0.9); }
  // la ciudad de noche, con sus luces, y el lago
  const nf = (c) => z_mez(c, hex('#1c2a56'), 0.68);
  j_pon(R, j_fijo(R, 'car-lejos', () => { j_volcanes(R, [252, 66, 30], [172, 50, 16], HZ, j_ram('#4a4a80', '#363a6a', '#272c56', '#a8a8d8', '#6a6ca8'), 1); for (let x = 130; x < 320; x++) for (let y = HZ - 3 - j_R(j_vn(x / 14, 3, 865) * 4); y <= HZ + 3; y++) R.pset(x, y, hex('#1c2448')); for (const [x, w, k] of [[186, 22, 1], [300, 19, 2]]) j_chinampa(R, x, HZ + 3, w, nf, k); j_ciudad(R, 204, 302, HZ + 3, 254, 0.76, nf); }));
  for (let k = 0; k < 26; k++) { const x = 206 + h(k, 1, 866) * 94, y = HZ + 1 - h(k, 2, 866) * 5, b = Math.sin(t * (5 + k % 4) + k * 2); R.pset(j_R(x), j_R(y), b > -0.2 ? C.fuegoL : C.fuego); if (k % 4 === 0) j_halo(R, x, y, 4, C.fuego, 0.35 + b * 0.08); } for (const d of [-9, 10]) { j_halo(R, 254 + d, 70, 4, C.fuego, 0.5 + Math.sin(t * 7 + d) * 0.1); R.pset(254 + d, 70, C.fuegoL); R.pset(254 + d, 71, C.fuego); }
  j_agua(R, t, HZ + 4, 168, j_ram('#3c4478', '#2a3668', '#1e2c58', '#16244a', '#101c3a'), { y1: 126, refleja: 0.85, brillo: hex('#8a90d0'), v: 0.7, ola: 0.7 });
  j_niebla(R, t, [[HZ + 5, 4, 4, 0.5], [100, 4, -3, 0.3]], hex('#8c90c8'));
  // la calzada con más antorchas, de la ciudad a la orilla (de ahí viene la fila)
  for (let i = 0; i <= 60; i++) { const u = i / 60, x = lerp(262, 312, u), y = lerp(HZ + 4, 156, u * u * 0.4 + u * 0.6), w = 1 + u * 6; for (let j = -w; j <= w; j++) R.pset(j_R(x + j), j_R(y), j > w * 0.4 ? hex('#2c3052') : hex('#4c4c74')); }
  // LA LOMA DEL FONDO, con la vereda en vueltas
  j_pon(R, j_fijo(R, 'car-loma', () => {
    const P = j_ram('#0f1630', '#161f3e', '#202b4e', '#2e385e', '#444a72'), top = (x) => 43 + Math.pow(Math.abs(x - 58) / 118, 1.5) * 44 + (j_vn(x / 9, 1, 867) - 0.5) * 4;
    for (let x = 0; x < 300; x++) for (let y = Math.round(top(x)); y < 160; y++) { const d = y - top(x), n = j_fbm(x / 15, y / 8, 868); R.pset(x, y, d < 1 ? P[4] : j_ton(P, 1.3 + (n - 0.5) * 3.6 + (h(x, y, 869) - 0.5) * 0.9 - d / 80 + (x < 58 ? 0.5 : 0), x, y)); }
    for (let u = 0; u < 1; u += 0.0012) { const [x, y] = j_enSenda(u), w = 5.5 * (1 - u) + 1; for (let i = -w; i <= w; i++) { const X = j_R(x + i), Y = j_R(y + 1 + (h(X, j_R(y), 870) - 0.5) * w * 0.35); if (X >= 0 && X < 320) R.pset(X, Y, h(X, Y, 871) > 0.5 ? hex('#5a5078') : hex('#463f68')); } }
    for (let i = 0; i < 60; i++) { const x = h(i, 1, 872) * 160, y = 52 + h(i, 2, 872) * 66; if (y < top(x) + 4) continue; const H = 2 + (y - 40) / 22; for (let q = -2; q <= 2; q++) R.linea(x, y, x + q * H * 0.5, y - H, i % 2 ? P[0] : hex('#26385a')); }
  }));
  // la cabeza de la fila, que ya se pierde loma arriba, con sus antorchas
  const N = 40, av = (pa * 2.2) % 1; for (let i = N - 1; i >= 0; i--) { const u = 1 - Math.pow(1 - (i + av) / N, 1.0), [x, y, d] = j_enSenda(u), H = lerp(12, 2.6, Math.pow(u, 0.62)); if (x < -8) continue; j_tropa(R, x, y, H, { a: hex('#a89ab8'), as: hex('#6a6088'), b: hex('#c89a4a'), c: hex('#e0c080') }, -x * 0.9 + i, i * 3 + 1, t, d); if (H > 5) { R.disco(x - d * H * 0.26, y - H * 0.66, H * 0.2, hex('#8a6a4a')); } if (i % 3 === 0) { const Y = y - H * 1.15; j_halo(R, x, Y, Math.max(3, H * 0.9), C.fuego, 0.6); R.pset(j_R(x), j_R(Y), C.fuegoL); R.pset(j_R(x), j_R(Y) - 1, C.fuego); if (H > 6) R.pset(j_R(x), j_R(Y) - 2, C.brasa); } }
  // EL SUELO de la loma cercana: tierra, hierba seca y piedras, con la luz del sol de oro y de las antorchas
  j_pon(R, j_fijo(R, 'car-suelo', () => { const P = j_ram('#12142c', '#1c1c38', '#2a2646', '#3c3354', '#544662', '#766070'); for (let x = 0; x < 320; x++) { const y0 = j_loma(x) - 9 + (j_vn(x / 11, 5, 873) - 0.5) * 5; for (let y = Math.round(y0); y < 180; y++) { const d = y - y0, n = j_fbm(x / 24, y / 7, 874), ve = Math.abs(y - j_loma(x)) < 5; R.pset(x, y, d < 1.2 ? P[5] : j_ton(P, (ve ? 3.4 : 2.5) + (n - 0.5) * 3 + (j_vn(x / 2.5, y / 1.7, 875) - 0.5) * 1.6 - d / 34, x, y)); } } for (let i = 0; i < 40; i++) { const x = h(i, 1, 876) * 320, y = j_loma(x) + 4 + h(i, 2, 876) * 30, r = 1 + h(i, 3, 876) * 2.4; R.disco(x, y, r + 0.7, P[0]); R.disco(x - 0.4, y - 0.4, r, P[4]); R.pset(j_R(x - 1), j_R(y - r), hex('#a08a90')); } }));
  j_halo(R, j_R(xs), j_R(j_loma(xs) + 2), 74, hex('#ffb84a'), 0.42, 15);
  for (let i = 0; i < 60; i++) { const x = h(i, 4, 876) * 320, y = j_loma(x) + (i % 2 ? -7 : 6 + h(i, 5, 876) * 26), H = 4 + h(i, 6, 876) * 5, v = Math.sin(t * 1.8 + x * 0.05) * 1.3, c = Math.abs(x - xs) < 60 ? hex('#b08a50') : hex('#4c4668'); for (let q = -1; q <= 1; q++) R.linea(x, y, x + q * 2 + v, y - H, q ? c : z_mez(c, j_K, 0.3)); }
  // LA FILA: los que van delante del sol, las andas y los dos últimos
  const F = [], fa = (x) => -x * 0.34; for (let k = 0; k < 9; k++) F.push([xs - 52 - k * 23, k]); F.push([xs + 54, 11], [xs + 77, 12]);
  const uno = ([x, k]) => { if (x < -14 || x > 336) return; const s = j_loma(x); j_sombra(R, x, j_R(s), 8, 1, 0.45); const L = j_lapiz(), an = k % 3 === 0 || k === 12, r = j_cargador(L, x, s, fa(x) + k * 1.7, { dir: -1, carga: [1, 3, 0, 2][k % 4], antorcha: an, k }); if (r.llama) j_halo(R, r.llama[0], s, 20, C.fuego, 0.35, 5); L.pinta(R); if (r.llama) j_llama(R, r.llama[0], r.llama[1], t, k); };
  F.filter(([x]) => x > xs).forEach(uno);
  j_sombra(R, xs, j_R(j_loma(xs) + 1), 38, 3, 0.4);
  const S = j_andas(R, xs, j_loma(xs), 24, fa(xs), t, { g: j_loma });
  F.filter(([x]) => x < xs).reverse().forEach(uno);
  // el polvo de oro que se le desprende al sol
  for (let k = 0; k < 26; k++) { const u = (t * (0.16 + h(k, 1, 877) * 0.14) + h(k, 2, 877)) % 1, x = S.sol[0] + (h(k, 3, 877) - 0.4) * 44 + u * 44 + Math.sin(t * 1.6 + k) * 3, y = S.sol[1] + 14 - u * 46 - h(k, 4, 877) * 10; const a = Math.sin(u * Math.PI) * (0.5 + 0.5 * Math.sin(t * 5 + k)); if (a > 0.15) { j_tiñe(R, x, y, C.oroL, a); if (a > 0.7) j_tiñe(R, x + 1, y, C.oro, a * 0.6); } }
  return { suelo: 158, sueloEn: j_loma, libre: [xs + 88, 306], sol: S.sol, cola: [j_R(xs + 98), j_R(j_loma(xs + 98))], estrella: [62, 30], ciudad: [254, HZ + 3], horizonte: HZ };
}

// un nopal: pencas redondas con espinas y tunas; (x, y) el pie; s el tamaño
const j_nopal = (R, x, y, s, t, P, tuna = null, k = 0) => { const pen = (cx, cy, rx, ry, a) => { const ca = Math.cos(a), sa = Math.sin(a), m = Math.ceil(ry + 1); for (let j = -m; j <= m; j++) for (let i = -m; i <= m; i++) { const u = (i * ca + j * sa) / rx, v = (-i * sa + j * ca) / ry, d = u * u + v * v; if (d > 1) continue; const X = j_R(cx + i), Y = j_R(cy + j); R.pset(X, Y, d > 0.8 ? P[0] : (X * 2 + Y) % 6 === 0 && Y % 3 === 0 ? P[4] : j_ton(P, 2 - u * 0.9 - v * 0.5 + (h(X, Y, 878 + k) - 0.5) * 0.6, X, Y)); } }; const B = [[0, -8, 6, 9, 0], [-8, -19, 5.5, 8, -0.6], [7, -20, 6, 8.5, 0.5], [-1, -25, 5, 7, 0], [13, -31, 4.6, 6.6, 0.7], [-14, -29, 4.4, 6, -0.7], [2, -36, 4.2, 6, 0.15]]; for (const [a, b, c, d, e] of B) pen(x + a * s, y + b * s, c * s, d * s, e); if (tuna) for (const [a, b] of [[-1, -43], [5, -42], [17, -38], [12, -39], [-18, -35], [-12, -36], [-11, -27]]) { R.rect(j_R(x + a * s) - 1, j_R(y + b * s) - 1, j_R(x + a * s) + 1, j_R(y + b * s) + 1, P[0]); R.pset(j_R(x + a * s), j_R(y + b * s), tuna[1]); R.pset(j_R(x + a * s), j_R(y + b * s) + 1, tuna[0]); R.pset(j_R(x + a * s) - 1, j_R(y + b * s), tuna[0]); } };

// por delante: un maguey y un nopal a contraluz, hierba y, encima de todo, el borde de sueño (o.sueno 0–1, 1)
function j_cargadoresD(R, t, o) {
  j_maguey(R, 24, 184, 34, t, j_ram('#0c1026', '#141a34', '#1c2644', '#2a3656', '#5a5478')); j_maguey(R, 118, 190, 20, t + 2, j_ram('#0c1026', '#141a34', '#1c2644', '#2a3656', '#5a5478')); j_nopal(R, 306, 194, 0.95, t, j_ram('#0c1026', '#161c36', '#202a48', '#2e385a', '#6a6088'));
  sueno_(R, t, o.sueno ?? 1);
}

// j_bici(R, x, suelo, t, o): de 45 px de largo, con cuadro verde botella, llantas crema, sillín de cuero, manubrio curvo, farolito de carburo y, atrás, la cobija enrollada; x: el centro; suelo: donde tocan las ruedas. Las ruedas giran con sus rayos y los pedales van con ellas.
//   o.dir (1); o.anda (true): si rueda; o.v (30), la prisa en px/s; o.rueda: los radianes, si la escena los quiere llevar ella (p. ej. x / 9); o.jinete: quién la monta (por omisión crystalMZ, con las piernas que pedalean, la cabeza a y = suelo − 41); o.sinJinete: sola (apoyada, con o.pata, en su patilla);
//   o.actor: opciones para el jinete (habla, sonrisa, sorpresa…); o.carga (true): la cobija; o.polvo (true si anda): el polvo de la llanta. Devuelve { sillin, manubrio, cabeza, mano, ruedas }
let j_TMP = null;

export function j_bici(R, x, suelo, t, o = {}) {
  const d = o.dir ?? 1, r = 9, an = o.anda ?? true, g = o.rueda ?? (an ? t * (o.v ?? 30) / r : 0.4), X = (i) => x + i * d, Y = (j) => suelo - j, def = o.sinJinete ? null : o.jinete ?? MZ.crystalMZ, K = j_K, V = j_ram('#16352e', '#2a6250', '#5aa888', '#c0ecd4'), xa = -14, xd = 14, ry = r, salta = an ? (Math.sin(t * 9) > 0.86 ? 1 : 0) : 0;
  j_sombra(R, x, suelo + 1, 23, 1, 0.42);
  const rueda = (cx) => { const px = X(cx), py = Y(ry) + 0; for (let q = 0; q < 5; q++) { const a = g * d + q * Math.PI / 5, c = q % 2 ? hex('#c8ccd4') : hex('#8a90a0'); R.linea(j_R(px - Math.cos(a) * (r - 2)), j_R(py - Math.sin(a) * (r - 2)), j_R(px + Math.cos(a) * (r - 2)), j_R(py + Math.sin(a) * (r - 2)), c); }
    for (let j = -r - 1; j <= r + 1; j++) for (let i = -r - 1; i <= r + 1; i++) { const D = Math.hypot(i, j); if (D > r + 0.5 || D < r - 3.1) continue; const Q = j_R(py + j); if (Q > suelo) continue; const a = Math.atan2(j, i); R.pset(j_R(px + i), Q, D > r - 0.5 || D < r - 2.3 ? K : (Math.floor((a - g * d) * 3 + 60) % 9 === 0) ? hex('#a8926a') : j < 0 ? hex('#fff4dc') : hex('#d8c8a4')); }
    R.rect(j_R(px) - 1, j_R(py) - 1, j_R(px) + 1, j_R(py) + 1, K); R.pset(j_R(px), j_R(py), hex('#d8e0ec')); };
  const tubo = (a, b, c, e, w = 1) => { const L = j_lapiz(); L.l(X(a), Y(b), X(c), Y(e), w ? V[1] : V[0], 2); L.pinta(R); R.linea(X(a), Y(b), X(c), Y(e), V[2]); };
  const PE = [-1, 8], ang = g * 0.45, ped = (s) => [PE[0] + Math.cos(-ang + s) * 4.4, PE[1] + Math.sin(-ang + s) * 4.4];
  const pierna = (s, c, b) => { const p = ped(s), h0 = [-7, 21], D = Math.max(6, Math.min(17.4, Math.hypot(p[0] + 1 - h0[0], p[1] + 2 - h0[1]))), m = [(p[0] + 1 + h0[0]) / 2, (p[1] + 2 + h0[1]) / 2], k = Math.sqrt(Math.max(0, 77 - D * D / 4)), n = [-(p[1] + 2 - h0[1]) / D, (p[0] + 1 - h0[0]) / D], kn = [m[0] + n[0] * k, m[1] + n[1] * k], L = j_lapiz(); L.l(X(h0[0]), Y(h0[1]), X(kn[0]), Y(kn[1]), c, 4); L.l(X(kn[0]), Y(kn[1]), X(p[0]), Y(p[1] + 3), c, 3); L.r(Math.min(X(p[0] - 2), X(p[0] + 4)), Y(p[1] + 2), Math.max(X(p[0] - 2), X(p[0] + 4)), Y(p[1] + 1), b); L.pinta(R); };
  const P = def?.pal ?? {}, F = P.F ?? C.maderaS, f = P.f ?? z_mez(F, K, 0.3), B = P.L ?? C.maderaSS;
  if (def) pierna(Math.PI, f, z_mez(B, K, 0.35)); { const p = ped(Math.PI); R.linea(X(PE[0]), Y(PE[1]), X(p[0]), Y(p[1]), hex('#6a7080')); }
  rueda(xa); rueda(xd);
  // la parrilla y la carga
  R.linea(X(-8), Y(20), X(-22), Y(20), K); R.linea(X(-14), Y(9), X(-20), Y(20), hex('#6a7080'));
  if (o.carga !== false) { const L = j_lapiz(); L.d(X(-16), Y(24), 6.4, 3.2, (i, j) => (Math.abs(i * d + 0.35) < 0.12 || Math.abs(i * d - 0.4) < 0.12 ? C.maderaS : j < -0.4 ? hex('#e07860') : j > 0.45 ? hex('#7a2c2c') : (Math.round(i * 6) + 20) % 4 === 0 ? hex('#f0dcb0') : hex('#b8463a'))); L.l(X(-23), Y(22), X(-9), Y(28), C.madera, 1); L.r(Math.min(X(-9), X(-11)), Y(30), Math.max(X(-9), X(-11)), Y(27), hex('#9aa4b4')); L.pinta(R); }
  // el cuadro
  tubo(PE[0], PE[1], xa, 9); tubo(-6, 18, xa, 9); tubo(PE[0], PE[1], -6, 19); tubo(-6, 18, 9, 19); tubo(PE[0], PE[1], 10, 15); tubo(9, 21, 11, 14); tubo(11, 14, xd, 9);
  R.disco(X(PE[0]) + 0.5, Y(PE[1]) + 0.5, 3.4, K); for (let a = 0; a < 6.28; a += 0.4) if (Math.floor(a / 0.4) % 2) R.pset(j_R(X(PE[0]) + Math.cos(a + ang * d) * 3), j_R(Y(PE[1]) + Math.sin(a + ang * d) * 3), hex('#c8ccd4')); R.pset(j_R(X(PE[0])), Y(PE[1]), hex('#ffffff')); R.linea(X(PE[0]), Y(5), X(xa), Y(7), hex('#5a6070')); R.linea(X(PE[0]), Y(11), X(xa), Y(11), hex('#5a6070'));
  { const L = j_lapiz(); L.l(X(-6), Y(18), X(-6), Y(21), hex('#8a90a0'), 1); L.r(Math.min(X(-11), X(-3)), Y(22), Math.max(X(-11), X(-3)), Y(21), hex('#8a4c26')); L.r(Math.min(X(-11), X(-8)), Y(23), Math.max(X(-11), X(-8)), Y(23), hex('#b87440')); L.p(X(-9), Y(20), hex('#8a90a0')); L.pinta(R); }
  { const L = j_lapiz(); L.l(X(9), Y(21), X(8), Y(25), hex('#c8ccd4'), 1); L.l(X(8), Y(25), X(12), Y(25), hex('#c8ccd4'), 1); L.l(X(12), Y(25), X(11), Y(22), hex('#c8ccd4'), 1); L.l(X(11), Y(22), X(6), Y(22), hex('#8a90a0'), 1); L.r(Math.min(X(3), X(6)), Y(23), Math.max(X(3), X(6)), Y(22), hex('#5a3420')); L.d(X(14), Y(21), 2, 2, (i, j) => (i * d > 0.2 ? hex('#fff4b0') : hex('#d8a040'))); L.pinta(R); }
  let s = {};
  if (def) { pierna(0, F, B); { const p = ped(0); R.linea(X(PE[0]), Y(PE[1]), X(p[0]), Y(p[1]), hex('#c8ccd4')); R.linea(j_R(X(p[0] - 2)), j_R(Y(p[1])), j_R(X(p[0] + 3)), j_R(Y(p[1])), K); }
    // el torso, en un búfer aparte (no cuenta como alguien de pie para los avisos de pies) y con el brazo en el manubrio
    if (!j_TMP) j_TMP = R.nuevo(); j_TMP.fill(0); const prev = R.usar(j_TMP); s = R.actor(j_sinPiernas(def), 100 + (d > 0 ? 0 : 0), 100, t, { quieto: true, ...(o.actor ?? {}), dir: d, sostiene: [100 + 7 + 12 * d, 100 - 9] }) || {}; R.usar(prev);
    const ox = j_R(X(-7)) - 107, oy = Y(15) - 100 - salta; for (let y = 50; y < 112; y++) for (let q = 70; q < 150; q++) { const c = j_TMP[y * 320 + q]; if (c) R.pset(q + ox, y + oy, c); } s = { cabeza: [s.cabeza[0] + ox, s.cabeza[1] + oy], mano: [s.mano[0] + ox, s.mano[1] + oy] }; }
  else { const p = ped(0); R.linea(X(PE[0]), Y(PE[1]), X(p[0]), Y(p[1]), hex('#c8ccd4')); R.rect(Math.min(X(p[0] - 2), X(p[0] + 2)), j_R(Y(p[1])), Math.max(X(p[0] - 2), X(p[0] + 2)), j_R(Y(p[1])) + 1, K); if (o.pata) { const L = j_lapiz(); L.l(X(-3), Y(8), X(-8), suelo, hex('#8a90a0'), 1); L.pinta(R); } }
  // el polvo que levanta la llanta: bolitas con su luz arriba y su sombra abajo, que se quedan atrás, crecen y se borran
  if (o.polvo ?? an) for (let k = 0; k < 8; k++) { const u = (t * 1.3 + k / 8) % 1, q = 1.4 + u * 3.6, xx = X(xa - 9 - u * 25 - h(k, 1, 880) * 4), yy = suelo - q * 0.7 - u * 11 * (0.4 + h(k, 2, 880) * 0.6); for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) { const D = Math.hypot(i, j) / q; if (D > 1 || yy + j > suelo + 1) continue; j_tiñe(R, xx + i, yy + j, (i + j * 1.6) / q > 0.55 ? hex('#a8764e') : o.colorPolvo ?? hex('#fff2d4'), (1 - u * u) * (D > 0.75 ? 0.5 : 0.85)); } }
  return { sillin: [X(-7), Y(22)], manubrio: [X(5), Y(22)], cabeza: s.cabeza, mano: s.mano, ruedas: [[X(xa), Y(ry)], [X(xd), Y(ry)]] };
}

const j_ROJO = j_ram('#4a1a1c', '#7c2e24', '#a84630', '#cc6240', '#e88a5c', '#fab484');

// un monumento de arenisca: x0–x1 el ancho de la base, yT la cima, yB el pie; paredes acanaladas, bandas crema, repisas y su talud de escombro; o.ta: cuánto ocupa el talud (0–1); o.f: el filtro (bruma); o.cumbre(x): el perfil de arriba; k, la semilla; la luz llega por la izquierda
const j_monte = (R, x0, x1, yT, yB, k, o = {}) => {
  const f = o.f ?? ((c) => c), W = x1 - x0, H = yB - yT, ta = o.ta ?? 0.36, yt = yB - H * ta, bo = W * (o.borde ?? 0.16), cima = o.cumbre ?? ((q) => (h(Math.floor(q * 9), 1, 881 + k) - 0.5) * H * 0.09);
  for (let x = Math.floor(x0); x <= x1; x++) { if (x < 0 || x > 319) continue; for (let y = Math.max(0, Math.floor(yT - H * 0.2)); y <= yB; y++) {
    const u = (y - yT) / (yt - yT), esc = Math.floor(u * 4.2), a = x0 + bo + (1 - Math.min(1, esc / 4)) * W * 0.035 + (j_vn(y / 5, 1, 882 + k) - 0.5) * W * 0.03, b = x1 - bo - (1 - Math.min(1, esc / 4)) * W * 0.035 - (j_vn(y / 5, 2, 882 + k) - 0.5) * W * 0.03;
    if (y < yt) { if (x < a || x > b) continue; const q = (x - a) / (b - a); if (y < yT + cima(q)) continue; const ca = j_vn(x / (W * 0.045 + 1), y / (H * 0.7), 883 + k), gr = j_vn(x / 1.5, y / 6, 884 + k), es = j_vn(5.5, y / (H * 0.055 + 1.2) + Math.sin(x / (W * 0.2)) * 0.25, 885 + k); let v = 3.7 - q * 2.2 + (ca - 0.5) * 3.2 + (gr - 0.5) * 1.1; if (ca < 0.24) v -= 1.2; if (x - a < 1.6) v += 1.2; const crema = es > 0.7 && es < 0.86; if (Math.abs(es - 0.7) < 0.03) v -= 1.3; R.pset(x, y, f(crema ? j_ton([C.rocaS, C.cremaS, C.crema, hex('#ffe8c4')], v * 0.62 - 0.1, x, y) : j_ton(j_ROJO, v, x, y))); }
    else { const w = (y - yt) / (yB - yt), a2 = x0 + bo * (1 - Math.pow(w, 0.8)), b2 = x1 - bo * (1 - Math.pow(w, 0.8)); if (x < a2 || x > b2) continue; const q = (x - a2) / (b2 - a2), n = j_vn(x / 3.2 + y * 0.35, y / 3, 886 + k), v = 3.2 - q * 1.7 + (n - 0.5) * 2.2 - w * 0.4 + (w < 0.12 ? -1 : 0); R.pset(x, y, f(j_ton(j_ROJO, v, x, y))); }
  } }
};

// el suelo del desierto entre y0 y 179: arena rojiza con ondas, piedritas y matas; f, el filtro; no: función (x, y) que dice dónde no se pinta
const j_arenal = (R, y0, k, f = (c) => c, o = {}) => { const P = j_ram('#8a4a30', '#b46a42', '#d08c58', '#e4ac74', '#f4cc98'); for (let y = y0; y < 180; y++) { const u = (y - y0) / (180 - y0), s = 1 + u * 5; for (let x = 0; x < 320; x++) { const n = j_fbm(x / (9 * s), y / (1.7 * s), 887 + k), on = Math.sin((y * 2.2) / (0.4 + u) + Math.sin(x / (8 * s)) * 2.4 + n * 4) * 0.5, g = h(x, y, 888 + k); R.pset(x, y, f(j_ton(P, 2.3 + (n - 0.5) * 3.2 + on * (0.4 + u * 0.4) + (g > 0.94 ? 1 : g < 0.05 ? -1.2 : 0) - u * 0.1, x, y))); } } for (let i = 0; i < (o.n ?? 70); i++) { const y = y0 + 3 + Math.pow(h(i, 1, 889 + k), 0.8) * (176 - y0), x = h(i, 2, 889 + k) * 320, u = (y - y0) / (180 - y0), r = 0.6 + u * 2.4 * h(i, 3, 889 + k); R.disco(x + 0.6, y + 0.7, r + 0.6, f(j_ROJO[1])); R.disco(x, y, r, f(j_ROJO[4])); R.pset(j_R(x - r * 0.4), j_R(y - r * 0.5), f(j_ROJO[5])); } };

// una mata de salvia, gris plateada y espinosa; (x, y) el pie; s, el tamaño (1 = 14 px); se mece
const j_salvia = (R, x, y, s, t, f = (c) => c, k = 0) => { const v = Math.sin(t * 1.7 + x * 0.06) * 1.2 * s, P = j_ram('#34402f', '#4e6648', '#769468', '#a2b88c', '#d2dcb8'); j_sombra(R, x + 2 * s, y, j_R(9 * s), Math.max(1, j_R(1.6 * s)), 0.4, hex('#4a1a1c')); const n = Math.round(15 * s + 7);
  for (let i = 0; i < n; i += 2) { const a = (i / (n - 1) - 0.5) * 2.7; R.linea(x + a * 1.5, y, x + Math.sin(a) * 7 * s, y - Math.cos(a) * 5 * s, f(hex('#5a4030'))); }
  for (const [an, os] of s > 0.7 ? [[1, 0], [0.72, 0.3], [0.44, 0.7]] : [[1, 0], [0.6, 0.5]]) for (let i = 0; i < n * (0.4 + an * 0.6); i++) { const m = n * (0.4 + an * 0.6), a = ((i + (os ? 0.5 : 0)) / (m - 1) - 0.5) * 2.7, L = (8 + h(i, 1 + an, 890 + k) * 6) * s * an, X = x + Math.sin(a) * L + v * Math.cos(a) * an, Y = y - 1 - Math.cos(a) * L * 0.86, r = (1.6 + h(i, 2 + an, 890 + k) * 1.5) * Math.sqrt(s); for (let j = -Math.ceil(r); j <= r; j++) for (let q = -Math.ceil(r); q <= r; q++) if (Math.hypot(q, j) <= r && Y + j <= y && h(i * 9 + q, j + k, 891) > 0.14) { const Xx = j_R(X + q), Yy = j_R(Y + j); R.pset(Xx, Yy, f(j_ton(P, 2.2 - (q + j * 1.5) / r * 0.9 + (h(q, j + i, 892) - 0.5) - os - (Y > y - 4 * s ? 0.7 : 0), Xx, Yy))); } } };

const j_borde1 = (y) => 150 - Math.sin((y - 92) / 50 * 2.6) * 34 + (y - 92) * 0.5;   // el eje del camino que viene del fondo

// la tierra de los dos mundos: la misma forma; f, el filtro; camino: si ya está el de 1914
const j_tierraP = (R, f, camino) => {
  const br = (a) => (c) => f(z_mez(c, hex('#d8b0b8'), a));
  j_monte(R, 96, 146, 66, 92, 1, { f: br(0.5), ta: 0.45 }); j_monte(R, 168, 200, 60, 92, 2, { f: br(0.45), ta: 0.4, borde: 0.24 }); j_monte(R, 206, 262, 72, 92, 3, { f: br(0.55), ta: 0.5 });
  j_arenal(R, 92, 4, f);
  if (camino) { const T = j_ram('#a86a44', '#cc9462', '#e4b880', '#f6d8a4', '#ffecc8'); for (let y = 93; y < 180; y++) { const u = (y - 92) / 50, cx = j_borde1(y), w = 1.5 + u * u * 15, ll = y >= 141 && y <= 158; for (let x = 0; x < 320; x++) { const q = (x - cx) / w, ori = y > 141 ? 9 : Math.abs(q), de = ll ? Math.min(y - 141, 158 - y) + (j_vn(x / 7, 3, 893) - 0.5) * 4 : -9; if (ori > 1 && de < 0) continue; const hue = (ori < 1 && Math.abs(Math.abs(q) - 0.45) < 0.13) || (de > 0 && (Math.abs(y - 145.5) < 1.2 || Math.abs(y - 152.5) < 1.2)); R.pset(x, y, f(j_ton(T, 2.7 + (j_fbm(x / 14, y / 4, 894) - 0.5) * 3 - (hue ? 1.3 : 0) + (h(x, y, 895) - 0.5) * 0.7, x, y))); } } }
  // los dos paredones de los lados
  j_monte(R, -46, 84, 24, 140, 5, { f, ta: 0.2, borde: 0.12, cumbre: (q) => (q > 0.72 ? 16 + (q > 0.86 ? 14 : 0) : 0) + (h(Math.floor(q * 12), 1, 896) - 0.5) * 6 }); j_monte(R, 242, 372, 54, 140, 6, { f, ta: 0.24, borde: 0.13, cumbre: (q) => (q < 0.16 ? 13 : 0) + (h(Math.floor(q * 14), 2, 896) - 0.5) * 5 });
};

function j_polvo(R, t, o) {
  const D = j_lim(o.deshace ?? 0), HZ = 92, pas = o.paso ?? t * 9;
  // el mundo de la leyenda: el atardecer rojo
  const A = j_fijo(R, 'pol-A', () => { j_cielo(R, j_ram('#3a2458', '#6a2e68', '#a83e60', '#dc6450', '#f89a54', '#ffd080', '#fff0b4'), HZ, { vetas: 0.9, k: 15 }); R.disco(150.5, 76.5, 17, hex('#ffe49a')); R.disco(150.5, 76.5, 15, hex('#fffbe0')); j_tierraP(R, (c) => z_mez(z_mez(c, hex('#3a1238'), 0.42), hex('#f08a4a'), 0.12), false); });
  // el de 1914: el cielo azul y el camino
  const B = j_fijo(R, 'pol-B', () => { j_cielo(R, j_ram('#2f7ec8', '#4a9ada', '#74b8e6', '#a4d4ee', '#d0ecf2', '#f6f0dc'), HZ, { vetas: 0.45, k: 16 }); j_tierraP(R, (c) => c, true); });
  const BB = j_fijo(R, 'pol-Bt', () => { j_tierraP(R, (c) => c, true); });   // solo la tierra, para que las nubes pasen por detrás
  const AA = j_fijo(R, 'pol-At', () => { j_tierraP(R, (c) => z_mez(z_mez(c, hex('#3a1238'), 0.42), hex('#f08a4a'), 0.12), false); });
  const mundoA = () => { R.copiar(A); j_nubes(R, t, [[40, 26, 80, 12, 2, 41], [200, 16, 60, 9, 3, 42], [120, 44, 70, 9, 1.2, 43], [290, 36, 50, 8, 2.4, 44]], j_ram('#7a2c5c', '#b04460', '#e8705a', '#ffb070', '#ffe4a4')); j_pon(R, AA); for (let i = 0; i < 16; i++) { const x = h(i, 1, 897) * 320, y = 100 + h(i, 2, 897) * 76; j_salvia(R, x, y, 0.3 + (y - 92) / 90 * 0.6, t, (c) => z_mez(c, hex('#3a1238'), 0.6), i); } };
  const mundoB = () => { R.copiar(B); j_nubes(R, t, [[30, 20, 84, 22, 2, 45], [210, 14, 60, 15, 3, 46], [130, 40, 64, 14, 1.2, 47], [300, 34, 56, 13, 2.4, 48]], j_NUBE_D); j_aves(R, t, [[36, 13, 60, 3], [40, 13, 74, 3]], hex('#3a3040'), { libre: true }); j_pon(R, BB); { const a = t * 0.5, X = 176 + Math.cos(a) * 26, Y = 40 + Math.sin(a) * 7; j_buitre(R, X, Y, 7, t); }
    for (let i = 0; i < 18; i++) { const x = h(i, 1, 897) * 320, y = 100 + h(i, 2, 897) * 76; if (y > 134 && y < 162) continue; if (y < 141 && Math.abs(x - j_borde1(y)) < 12 + (y - 92) * 0.3) continue; j_salvia(R, x, y, 0.3 + (y - 92) / 90 * 0.6, t, undefined, i); } };
  if (D <= 0) mundoA(); else if (D >= 1) mundoB(); else {
    if (!j_POLVO.b) j_POLVO.b = R.nuevo(); const p = R.usar(j_POLVO.b); mundoB(); R.usar(p); mundoA();
    const Bf = R.buf, S = j_POLVO.b; for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const m = D * 1.75 - 0.28 - (1 - x / 320) * 0.55 + (j_POLVO.n[(y >> 1) * 160 + (x >> 1)] - 0.5) * 0.5; if (m > 0.28) { Bf[y * 320 + x] = S[y * 320 + x]; continue; } if (m > 0) { const i = y * 320 + x, a = m / 0.28; Bf[i] = z_mez(z_mez(Bf[i], S[i], a), C.oroL, Math.sin(a * Math.PI) * 0.6 * (z_bay(x, y) > 0.35 ? 1 : 0.4)); } }
  }
  // LA FILA EN SILUETA, que el viento vuelve polvo de oro
  if (D < 1) {
    const SI = hex('#2a0f2a'), fa = (x) => -x * 0.34;
    const suelta = (x, y, c) => { if (x < -20 || x > 340) return; const u = j_lim((D * 1.9 - (1 - x / 320) * 0.62 - h(x, y, 898) * 0.3) / 0.62); if (u <= 0) { R.pset(x, y, c); return; } if (u >= 1) return; const q = h(x, y, 899), X = x - Math.pow(u, 1.4) * (50 + q * 130), Y = y - u * (8 + h(y, x, 900) * 44) + Math.sin(u * 8 + q * 6) * 4 * u; j_tiñe(R, X, Y, q > 0.6 ? C.oroLL : q > 0.25 ? C.oroL : C.oro, 1 - u * u); if (q > 0.7) j_tiñe(R, X + 1, Y, C.oro, (1 - u) * 0.7); };
    const sil = (x, y, c) => z_mez(c, SI, 0.8), filo = (L) => (x, y, c) => (!L.M.has((y - 1 + 200) * 1000 + x + 300) && y < 146 ? hex('#f8a050') : z_mez(c, SI, 0.82));
    const X0 = 214 - (pas % 368); for (let k = 0; k < 10; k++) { const x = ((X0 + 52 + k * 29.3) % 368 + 368) % 368 - 24; const L = j_lapiz(), r = j_cargador(L, x, 150, fa(x) + k * 1.7, { dir: -1, carga: [0, 1, 2, 3][k % 4], antorcha: k % 4 === 1, k }); L.pinta(R, { k: null, sil: filo(L), f: suelta }); if (r.llama && D * 1.9 - (1 - r.llama[0] / 320) * 0.62 <= 0) j_llama(R, r.llama[0], r.llama[1], t, k, 0.9, 9); }
    const xs2 = (X0 % 368 + 368) % 368 - 24;
    // las andas en un búfer aparte, para deshacerlas punto a punto
    if (!j_POLVO.s) j_POLVO.s = R.nuevo(); const S = j_POLVO.s; S.fill(0); const p = R.usar(S); j_andas(R, xs2, 150, 21, fa(xs2), t, { op: { k: null, sil }, f: (c) => z_mez(c, SI, 0.7), sol: { luz: 0, brillo: 1, apaga: 0.06 } }); R.usar(p);
    if (D < 0.5) j_halo(R, j_R(xs2), 103, 40, hex('#ffd070'), 0.5 * (1 - D * 2)); for (let y = 60; y < 156; y++) for (let x = Math.max(0, j_R(xs2) - 46); x < Math.min(320, xs2 + 47); x++) { const c = S[y * 320 + x]; if (c) suelta(x, y, c); }
    for (let x = 0; x < 320; x++) if (D < 0.4) j_tiñe(R, x, 151, SI, 0.35 * (1 - D * 2.4) * (h(x, 1, 902) > 0.3 ? 1 : 0));
  }
  // la polvareda de oro que cruza
  if (D > 0 && D < 1) { const fz = Math.sin(D * Math.PI); for (let y = 62; y < 172; y++) for (let x = 0; x < 320; x++) { const c = lerp(360, -60, D), d = 1 - Math.abs(x - c) / 150; if (d <= 0) continue; const q = (j_vn((x + t * 70) / 26, (y + Math.sin(x / 30 + t * 2) * 6) / 9, 903) - 0.4) * d * fz * 1.7 * (1 - Math.abs(y - 122) / 62); if (q > 0.05 + z_bay(x, y) * 0.12) j_tiñe(R, x, y, hex('#ffdf90'), Math.min(0.75, q)); } for (let k = 0; k < 90; k++) { const v = 60 + h(k, 1, 904) * 130, x = 330 - ((h(k, 2, 904) * 400 + t * v) % 400), y = 70 + h(k, 3, 904) * 92 + Math.sin(t * 5 + k) * 3; if (h(k, 4, 904) > fz) continue; const L = 2 + h(k, 5, 904) * 5; for (let i = 0; i < L; i++) j_tiñe(R, x + i, y, k % 3 ? C.oroL : C.oroLL, (1 - i / L) * fz); } }
  return { suelo: 150, libre: [70, 260], bici: [150, 150], camino: [141, 158], sol: [150, 76], horizonte: HZ };
}

// un buitre que planea: alas en uve con las puntas abiertas
const j_buitre = (R, x, y, w, t) => { const c = hex('#2c1c24'), a = Math.sin(t * 1.3) * 0.06; for (let i = -w; i <= w; i++) { const q = Math.abs(i) / w, Y = j_R(y - Math.abs(i) * (0.34 + a) + q * q * 1.5); R.pset(j_R(x + i), Y, c); if (q < 0.75) R.pset(j_R(x + i), Y + 1, q < 0.3 ? c : hex('#6a4a44')); if (q > 0.8 && i % 2) R.pset(j_R(x + i), Y - 1, c); } R.rect(j_R(x) - 1, j_R(y), j_R(x), j_R(y) + 2, c); R.pset(j_R(x) + 1, j_R(y), hex('#c84a3a')); };

const j_POLVO = { b: null, s: null, n: (() => { const a = new Float32Array(160 * 90); for (let y = 0; y < 90; y++) for (let x = 0; x < 160; x++) a[y * 160 + x] = j_fbm(x / 13, y / 8, 905); return a; })() };

// por delante, dos matas grandes y rocas en las esquinas (a contraluz mientras dura la leyenda) y el borde de sueño, que se va con ella
function j_polvoD(R, t, o) {
  const D = j_lim(o.deshace ?? 0), f = D >= 1 ? undefined : (c) => z_mez(c, hex('#3a1238'), 0.62 * (1 - j_suave(0.35, 0.8, D))), g = f ?? ((c) => c);
  for (const [x, y, r] of [[18, 176, 13], [40, 179, 8], [306, 178, 12]]) for (let j = -r; j <= r * 0.5; j++) for (let i = -r * 1.4; i <= r * 1.4; i++) { const d = Math.hypot(i / 1.4, j) / r + (j_vn((x + i) / 4, (y + j) / 4, 906) - 0.5) * 0.24; if (d <= 1 && y + j < 180) R.pset(j_R(x + i), y + j, g(d > 0.92 ? j_K : j_ton(j_ROJO, 3 - (i / r) * 1.1 - (j / r) * 1.6 + (j_vn((x + i) / 5, (y + j) / 1.6, 907) - 0.5) * 2, j_R(x + i), y + j))); }
  j_salvia(R, 62, 178, 1.15, t, g, 3); j_salvia(R, 276, 179, 1.25, t, g, 5); j_salvia(R, 176, 182, 0.8, t, g, 7);
  if (D < 1) sueno_(R, t, (o.sueno ?? 1) * (1 - j_suave(0.45, 0.95, D)));
}

// un coyote de 30 px que trota (o.anda), se para, mira (o.mira: gira la cabeza hacia nosotros) y mueve la cola; (x, suelo) el centro
export function j_coyote(R, x, suelo, t, o = {}) {
  const d = o.dir ?? -1, an = o.anda ?? true, f = o.fase ?? t * 11, X = (i) => x + i * d, bo = an && Math.sin(f * 2) > 0.3 ? 1 : 0, Y = (j) => suelo - j - bo, P = j_ram('#6a4a34', '#9a744e', '#c49c6c', '#e4c898', '#fbeed0'), L = j_lapiz();
  j_sombra(R, x, suelo, 13, 1, 0.42, hex('#4a1a1c'));
  const pata = (bx, q, c, tras) => { const a = an ? Math.sin(q) * 4 : 0, up = an ? Math.max(0, Math.cos(q)) * 2.4 : 0, kx = bx + a * 0.4 + (tras ? -1.4 : 0.6); L.l(X(bx), Y(8), X(kx), Y(4.6), c, 2); L.l(X(kx), Y(4.6), X(bx + a), suelo - up, c, 1); L.p(X(bx + a + 1), suelo - up, c); };
  pata(7, f + Math.PI, P[0]); pata(-7, f, P[0], true);
  const co = Math.sin(t * 5) * 1.4; L.l(X(-9), Y(11), X(-15), Y(7 + co * 0.4), (u) => (u > 0.75 ? P[0] : u > 0.3 ? P[1] : P[2]), 3); L.p(X(-17), Y(6 + co * 0.5), j_K);
  for (let i = -9; i <= 9; i++) { const T = 13 + Math.sin((i + 9) / 18 * 3.1) * 0.8 + (i > 5 ? 1 : 0), B = 7.4 + (i < 2 ? Math.max(0, 2 - i) * 0.12 : 0); for (let y = B; y <= T; y++) L.p(X(i), Y(y), y > T - 1.6 ? (h(i, 1, 910) > 0.5 ? P[0] : P[1]) : y > B + 2 ? P[2] : P[3]); }
  pata(9, f, P[2]); pata(-6, f + Math.PI, P[2], true);
  const cx = 13, cy = o.huele ? 8 : 16; L.l(X(8), Y(12), X(cx - 1), Y(cy - 1), P[2], 4); L.d(X(cx), Y(cy), 3.6, 3, (i, j) => (j < -0.3 ? P[1] : j > 0.4 ? P[4] : P[2]));
  if (o.mira) { for (const s of [-1, 1]) { L.l(X(cx + s * 2.6), Y(cy + 2), X(cx + s * 3), Y(cy + 5), P[1], 2); L.p(X(cx + s * 2.8), Y(cy + 3.6), hex('#e8a08a')); } L.d(X(cx), Y(cy - 1.4), 1.8, 1.6, () => P[4]); L.p(X(cx - 2), Y(cy + 0.6), j_K); L.p(X(cx + 2), Y(cy + 0.6), j_K); L.p(X(cx), Y(cy - 1), j_K); }
  else { L.l(X(cx + 3), Y(cy - 0.6), X(cx + 7), Y(cy - 1.6), P[2], 2); L.p(X(cx + 8), Y(cy - 1.4), j_K); L.l(X(cx + 3), Y(cy - 2), X(cx + 6), Y(cy - 2.4), P[4], 1); L.l(X(cx - 1), Y(cy + 2), X(cx - 2), Y(cy + 6), P[1], 2); L.l(X(cx + 1), Y(cy + 2), X(cx + 1), Y(cy + 5.4), P[2], 1); L.p(X(cx + 2), Y(cy + 0.6), j_K); }
  L.pinta(R); return { cabeza: [X(cx), Y(cy + 6)] };
}

const j_CIE_U = j_ram('#1f6cc0', '#3486d2', '#58a4e0', '#88c4ec', '#bce2f0', '#ecf2e4');

// la sombra de las nubes, que corre por el suelo
const j_sombraNubes = (R, t, y0, y1, v = 13) => { for (let y = y0; y <= y1; y++) { const u = (y - y0) / (180 - y0), s = 16 + u * 62; for (let x = 0; x < 320; x++) { const n = j_vn((x - t * v * (0.5 + u) + 900) / s, (y - y0) / (5 + u * 16), 911); if (n > 0.6 + (z_bay(x, y) - 0.5) * 0.07) j_tiñe(R, x, y, hex('#4a2050'), 0.3); } } };

const j_CAM = (y) => { const u = (y - 88) / 92; return [118 - u * 34 - Math.sin(u * 3) * 6, 1 + Math.pow(u, 1.25) * 62]; };   // [eje, medio ancho] de la carretera

function j_desierto(R, t, o) {
  const HZ = 88, qu = o.quedan ?? 1;
  R.copiar(j_fijo(R, 'des-cielo', () => { j_cielo(R, j_CIE_U, HZ, { vetas: 0.45, k: 18 }); }));
  j_nubes(R, t, [[10, 18, 104, 30, 2.4, 51], [190, 12, 74, 20, 3.4, 52], [120, 44, 80, 18, 1.4, 53], [290, 48, 70, 16, 1.8, 54], [250, 64, 50, 9, 0.9, 55]], j_NUBE_D);
  j_aves(R, t, [[42, 12, 60, 3]], hex('#2c2434'), { libre: true }); { const a = t * 0.42, X = 150 + Math.cos(a) * 34, Y = 40 + Math.sin(a) * 9; j_buitre(R, X, Y, 9, t); }
  j_pon(R, j_fijo(R, 'des-tierra', () => {
    const br = (a) => (c) => z_mez(c, hex('#b8b0d0'), a);
    j_monte(R, 128, 190, 76, HZ + 1, 11, { f: br(0.6), ta: 0.5 }); j_monte(R, 84, 126, 72, HZ + 1, 12, { f: br(0.5), ta: 0.45 }); j_monte(R, 262, 330, 58, HZ + 4, 13, { f: br(0.32), ta: 0.42 });
    j_arenal(R, HZ, 20);
    j_monte(R, -26, 92, 33, 104, 14, { f: br(0.06), ta: 0.42, borde: 0.2, cumbre: (q) => (q > 0.84 ? 10 : 0) + (h(Math.floor(q * 10), 3, 912) - 0.5) * 5 }); j_monte(R, 182, 262, 40, 100, 15, { f: br(0.14), ta: 0.46, borde: 0.27, cumbre: (q) => (q < 0.2 ? 16 : q < 0.27 ? 30 : q > 0.78 ? 14 : 0) + (h(Math.floor(q * 9), 4, 912) - 0.5) * 4 });
    // la sombra de los monumentos en el suelo
    for (let y = 100; y < 112; y++) for (let x = 200; x < 300; x++) if (x - 226 < 62 - (y - 100) * 3 && x > 210 + (y - 100) * 3 && y > 100) j_tiñe(R, x, y, hex('#4a2050'), 0.35); for (let y = 104; y < 116; y++) for (let x = 50; x < 130; x++) if (x < 122 - (y - 104) * 3 && x > 40 + (y - 104) * 4) j_tiñe(R, x, y, hex('#4a2050'), 0.32);
    // la carretera vacía: asfalto viejo, grietas remendadas, la raya amarilla gastada y las orillas de arena
    const As = j_ram('#4a4654', '#64606c', '#807a80', '#a09a98'); for (let y = HZ + 1; y < 180; y++) { const [cx, w] = j_CAM(y), u = (y - HZ) / 92; for (let x = Math.max(0, Math.floor(cx - w * 1.12)); x <= Math.min(319, cx + w * 1.12); x++) { const q = (x - cx) / w, a = Math.abs(q); if (a > 1) { if (h(x, y, 913) > (a - 1) * 8) R.pset(x, y, C.arenaL); continue; } let c = j_ton(As, 1.9 + (j_fbm(x / (4 + u * 14), y / 5, 914) - 0.5) * 2 + (h(x, y, 915) - 0.5) * 0.7 + (Math.abs(a - 0.5) < 0.14 ? -0.35 : 0), x, y); const gr = Math.abs(j_vn(x / (5 + u * 16), y / (3 + u * 7), 916) - 0.5); if (u > 0.1 && gr < 0.006 + u * 0.002) c = z_mez(c, hex('#2e2a38'), 0.6); if (a < 0.03 + 0.006 / u && Math.floor(9 / (u + 0.08) + 0.3) % 2 && h(x, y, 917) > 0.14) c = hex('#f0c040'); if (Math.abs(a - 0.94) < 0.018 && h(x, y, 918) > 0.2) c = hex('#e8e4dc'); if (a > 0.86 && h(x >> 1, y, 919) > 0.8) c = C.arena; R.pset(x, y, c); } }
  }));
  j_sombraNubes(R, t, HZ + 1, 179);
  // la cerca de postes que se va con la carretera
  let ant = null; for (let i = 0; i < 9; i++) { const u = Math.pow(1 - i / 9, 2.1), y = HZ + 3 + u * 86, [cx, w] = j_CAM(y), x = cx + w * 1.3 + 5 + u * 12, H = 2 + u * 24, a = Math.sin(i * 2.3) * 0.08; for (let j = 0; j < H; j++) for (let q = 0; q < 1 + u * 3; q++) R.pset(j_R(x + q + a * j), j_R(y - j), q === 0 ? hex('#d8b890') : q > 1 ? hex('#5a3c2c') : hex('#9a7450')); if (ant) for (const f of [0.92, 0.55]) R.linea(ant[0], ant[1] - ant[2] * f, x, y - H * f, (X, Y, k) => (k % 7 === 0 ? hex('#e8e4e8') : hex('#7a6a74'))); ant = [x, y, H]; }
  for (let i = 0; i < 26; i++) { const y = 96 + Math.pow(h(i, 1, 920), 0.8) * 58, x = h(i, 2, 920) * 330, [cx, w] = j_CAM(y); if (Math.abs(x - cx) < w * 1.45 + 6) continue; j_salvia(R, x, y, 0.22 + (y - HZ) / 92 * 0.75, t, undefined, i); }
  // LOS CARGADORES, transparentes; se apagan uno a uno
  { const n = 8, su = 138, sepa = 45, Vt = n * sepa, luz = (k) => j_lim(qu * n - [1, 6, 3, 0, 5, 2, 7, 4][k]), tinta = (a) => (X, Y, c) => j_tiñe(R, X, Y, c === j_K || c === GH ? GH : z_mez(c, hex('#fff6dc'), 0.45), c === GH || c === j_K ? a * 0.75 : a), GH = hex('#5a3a8a');
    for (let k = 0; k < n; k++) { const a = luz(k), x = ((306 - k * sepa - (o.corre ?? t * 7)) % Vt + Vt) % Vt - 18; if (a > 0.02) { const L = j_lapiz(), f = -x * 0.34 + k; if (k === 3) { if (!j_POLVO.s) j_POLVO.s = R.nuevo(); const S = j_POLVO.s; S.fill(0); const p = R.usar(S); j_andas(R, x, su, 14, f, t, { sol: { luz: 0, brillo: 1 } }); R.usar(p); j_halo(R, j_R(x), su - 44, 28, C.oroLL, 0.5 * a); for (let y = 76; y < 146; y++) for (let X = Math.max(0, j_R(x) - 38); X < Math.min(320, x + 40); X++) { const c = S[y * 320 + X]; if (c) tinta(0.8 * a)(X, y, c); } } else { j_cargador(L, x, su, f, { dir: -1, carga: k % 4, k }); j_halo(R, j_R(x), su - 11, 17, hex('#fff0d0'), 0.42 * a); L.pinta(R, { k: GH, f: tinta(0.78 * a) }); } for (let i = -7; i <= 7; i++) j_tiñe(R, x + i, su + 1, hex('#5a3a78'), 0.2 * a); }
      if (a < 1 && a > 0) for (let i = 0; i < 16; i++) { const u = 1 - a, X = x + (h(i, k, 921) - 0.5) * 18 - u * 14, Y = su - h(i, k, 922) * 20 - u * 16; j_tiñe(R, X, Y, C.oroL, Math.sin(u * Math.PI)); if (i % 3 === 0) j_tiñe(R, X + 1, Y, C.oroLL, Math.sin(u * Math.PI) * 0.7); } } }
  // el coyote que cruza, olfatea, mira y sigue
  { const T = 13, u = ((t + (o.coyote ?? 1.5)) % T) / T, x = u < 0.36 ? lerp(344, 206, u / 0.36) : u < 0.58 ? 206 : lerp(206, -24, (u - 0.58) / 0.42), pa = u >= 0.36 && u < 0.58; j_coyote(R, x, 152, t, { dir: -1, anda: !pa, fase: -x * 0.42, huele: pa && u < 0.44, mira: pa && u > 0.47 }); }
  // un remolino de polvo a lo lejos
  { const x = 156 + Math.sin(t * 0.3) * 12; for (let j = 0; j < 30; j++) { const w = 1 + j * 0.16, X = x + Math.sin(j * 0.35 - t * 5) * w + j * 0.2; for (let i = -w; i <= w; i++) j_tiñe(R, X + i, 100 - j, hex('#f4c896'), 0.42 * (1 - j / 32)); } }
  return { suelo: 160, libre: [150, 300], carretera: [84, 160], coyote: [206, 152], fila: 138, horizonte: HZ };
}

function j_desiertoD(R, t, o) {
  // una planta rodadora que cruza botando y las matas de la esquina
  { const u = ((t + 4) % 11) / 5; if (u < 1) { const x = lerp(-16, 336, u), b = Math.abs(Math.sin(u * 16)) * 13, r = 8, a = u * 26; j_sombra(R, x, 176, 7, 1, 0.35, hex('#4a1a1c')); for (let i = 0; i < 26; i++) { const p = a + i * 0.9, q = r * (0.35 + h(i, 1, 923) * 0.65); R.linea(x + Math.cos(p) * q, 168 - b + Math.sin(p) * q, x + Math.cos(p + 1.4) * r, 168 - b + Math.sin(p + 1.4) * r, i % 3 ? hex('#a87c4c') : hex('#e0bc84')); } } }
  j_salvia(R, 300, 180, 1.5, t, undefined, 4); j_salvia(R, 268, 183, 1.1, t, undefined, 6); j_salvia(R, 10, 184, 1.2, t, undefined, 8);
}

// la lagartija de collar (verde azulada, cabeza amarilla, dos bandas negras): (x, y) el vientre; u 0–1: cuánto se sorprende; parpadea, saca la lengua, ladea la cabeza y levanta una mano
export function j_lagartija(R, x, y, t, u = 1, d = 1) {
  const L = j_lapiz(), X = (i) => x + i * d, G = j_ram('#1c5a5a', '#2f8a7c', '#5cc09a', '#a8e8b8'), Am = j_ram('#b8862a', '#f0c840', '#fff08a'), la = Math.sin(t * 1.7) * 0.8 * u, sube = u * 1.4 + Math.max(0, Math.sin(t * 2.6)) * 0.6;
  for (let i = 0; i <= 26; i++) { const p = i / 26, w = 2.6 * (1 - p) + 0.6, cx = -12 - i, cy = 3 + Math.sin(p * 5 + t * 1.6) * (1 + p * 4) * 0.6; for (let j = -w; j <= w; j++) L.p(X(cx), y - cy + j * 0.9, (i >> 1) % 4 === 0 ? G[0] : j < 0 ? G[2] : G[1]); }
  const pata = (a, b, c, e, col) => { L.l(X(a), y - b, X((a + c) / 2 + 1), y - (b + e) / 2 - 2, col, 2); L.l(X((a + c) / 2 + 1), y - (b + e) / 2 - 2, X(c), y - e, col, 2); for (const q of [-1, 1, 3]) L.p(X(c + q), y - e + (q === 1 ? 1 : 0), col); };
  pata(-8, 4, -12, 0, G[0]); pata(7, 6, 11, 0, G[0]);
  for (let i = -13; i <= 11; i++) { const p = (i + 13) / 24, w = 3.2 + Math.sin(p * 3.1) * 2, cy = 4.4 + p * sube * 0.7; for (let j = -w; j <= w; j++) L.p(X(i), y - cy + j, j > w - 1.6 ? hex('#fff4c8') : (((i + 40) % 5 === 0 && j < 0) || h(i, Math.round(j), 924) > 0.86) ? G[3] : j < -w * 0.3 ? G[2] : G[1]); }
  for (const [a, c] of [[8, j_K], [9, j_K], [10, hex('#fffbe8')], [11, hex('#fffbe8')], [12, j_K], [13, j_K]]) for (let j = -4; j <= 4; j++) L.p(X(a), y - 5.5 - sube * 0.75 + j, c);
  pata(-6, 3, -4, 0, G[2]); const mano = u > 0.5 ? 7 + Math.sin(t * 6) * 1.6 * u : 0; pata(7, 5, 13 + mano * 0.3, mano, G[2]);
  const hx = 18, hy = 9 + sube + la; for (let j = -5; j <= 5; j++) for (let i = -6; i <= 8; i++) { const e = i < 0 ? Math.hypot(i / 6.4, j / 5.4) : Math.hypot(i / 8.6, j / (5.2 - i * 0.22)); if (e <= 1) L.p(X(hx + i), y - hy + j, j > 2 ? hex('#fff8d8') : j < -2 ? Am[2] : h(i, j, 925) > 0.9 ? Am[0] : Am[1]); }
  const bo = u * (0.6 + 0.4 * Math.sin(t * 2)); L.l(X(hx + 3), y - hy + 2, X(hx + 8), y - hy + 1.6, j_K); if (bo > 0.5) { L.p(X(hx + 6), y - hy + 3, hex('#d8506a')); L.p(X(hx + 7), y - hy + 3, hex('#d8506a')); }
  L.pinta(R);
  const oj = (i, j, r) => { R.disco(X(i) + 0.5, y - j + 0.5, r + 1, j_K); R.disco(X(i) + 0.5, y - j + 0.5, r, hex('#fffef4')); if ((t % 2.7) < 0.12) { R.disco(X(i) + 0.5, y - j + 0.5, r, Am[1]); R.linea(X(i) - 2, y - j, X(i) + 2, y - j, j_K); } else { const px = X(i + 1), py = y - j; R.rect(j_R(px) - 1, j_R(py) - 1, j_R(px), j_R(py) + 1, j_K); R.pset(j_R(px) - 1, j_R(py) - 1, hex('#ffffff')); } };
  oj(hx - 2, hy + 4, 2.4 + u * 0.5); oj(hx + 4, hy + 3.6, 2.6 + u * 0.8);
  R.linea(j_R(X(hx + 2)), j_R(y - hy - 9 - u * 2), j_R(X(hx + 6)), j_R(y - hy - 10 - u * 2), Am[0]);   // la ceja levantada
  if ((t % 3.1) > 2.8) { R.linea(X(hx + 9), y - hy + 2, X(hx + 13), y - hy + 1, hex('#e8506a')); R.pset(j_R(X(hx + 14)), j_R(y - hy), hex('#e8506a')); }
  return { cabeza: [X(hx + 2), y - hy - 8] };
}

const j_ROCA = { x: 92, y: 151, W: 120, H: 50 };   // el gozne (la esquina de abajo a la izquierda) y el tamaño

// el color de la roca plana en (u, v): u de 0 a W, v de 0 (abajo) a H (arriba); 0, fuera
const j_rocaEn = (u, v) => { const { W, H } = j_ROCA, cu = 27 + Math.sin(u / 17) * 2 + (j_vn(u / 6, 1, 930) - 0.5) * 3, iz = 2 + Math.pow(Math.max(0, v - 4) / 46, 1.5) * 26 + (j_vn(v / 4, 2, 930) - 0.5) * 4, de = W - 1 - Math.pow(Math.max(0, v - 6) / 44, 1.7) * 20 - (j_vn(v / 4, 3, 930) - 0.5) * 4, ar = H - 3 - Math.pow(Math.abs(u - 62) / 60, 3) * 9 + (j_vn(u / 9, 4, 930) - 0.5) * 4, ab = 0.5 + j_vn(u / 5, 5, 930) * 2.4; if (u < iz || u > de || v > ar || v < ab) return 0; const X = Math.round(u), Y = Math.round(v); if (u - iz < 1.2 || de - u < 1.2 || ar - v < 1 || v - ab < 1) return j_K;
  if (v > cu) { const n = j_fbm(u / 15, v / 4, 931), liq = j_fbm(u / 9 + 4, v / 5, 932); if (liq > 0.66) return j_ton(j_ram('#8a9a4a', '#c8c86a', '#f0e8a0'), (liq - 0.66) * 22 + h(X, Y, 933), X, Y); if (Math.abs(j_vn(u / 14, v / 5, 934) - 0.5) < 0.014) return j_ROJO[1]; return j_ton(j_ram('#b8583c', '#d87a50', '#f0a070', '#fcc494', '#ffe4bc'), 2.6 - u / W * 1.2 + (n - 0.5) * 2.8 + (v > ar - 3 ? 1 : 0), X, Y); }
  if (cu - v < 1.6) return hex('#ffdcae'); const es = j_vn(3, v / 3.1 + Math.sin(u / 26) * 0.6, 935), g = j_vn(u / 3, v / 1.5, 936); if (es > 0.62 && es < 0.8) return j_ton([C.rocaS, C.cremaS, C.crema], 1.5 - u / W * 0.8 + (g - 0.5) * 1.6, X, Y); if (Math.abs(j_vn(u / 7, v / 22, 937) - 0.5) < 0.03) return j_ROJO[0]; return j_ton(j_ROJO, 2.6 - u / W * 1.2 + (g - 0.5) * 1.8 + (es - 0.5) * 1.8 - (v < 7 ? 1 : 0), X, Y); };

let j_ROCAPX = null;

function j_piedra(R, t, o) {
  const HZ = 78, le = j_lim(o.levanta ?? 0), an = le * 0.21 + (le > 0.05 && le < 0.98 ? Math.sin(t * 17) * 0.005 : 0), { x: gx, y: gy, W, H } = j_ROCA;
  R.copiar(j_fijo(R, 'pie-cielo', () => { j_cielo(R, j_CIE_U, HZ, { vetas: 0.45, k: 21 }); }));
  j_nubes(R, t, [[60, 12, 120, 34, 1.8, 61], [230, 26, 80, 22, 2.8, 62], [330, 52, 70, 14, 1.1, 63]], j_NUBE_D); j_aves(R, t, [[34, 13, 80, 3], [39, 13, 95, 3]], hex('#2c2434'), { libre: true });
  j_pon(R, j_fijo(R, 'pie-tierra', () => {
    const br = (a) => (c) => z_mez(c, hex('#b8b0d0'), a);
    j_monte(R, 10, 120, 40, HZ + 3, 31, { f: br(0.36), ta: 0.44, borde: 0.2, cumbre: (q) => (q > 0.7 ? 9 : 0) + (h(Math.floor(q * 9), 5, 938) - 0.5) * 4 }); j_monte(R, 150, 186, 48, HZ + 2, 32, { f: br(0.42), ta: 0.46, borde: 0.3 }); j_monte(R, 214, 330, 60, HZ + 4, 33, { f: br(0.46), ta: 0.5 });
    j_arenal(R, HZ, 40, undefined, { n: 90 });
    // huellas de pájaro y de lagartija, y un tronco seco
    for (let i = 0; i < 13; i++) { const x = 246 + i * 5 - i * i * 0.1, y = 172 - i * 3.6; R.pset(j_R(x), j_R(y), j_ROJO[1]); R.pset(j_R(x) - 1, j_R(y) - 1, j_ROJO[1]); R.pset(j_R(x) + 1, j_R(y) - 1, j_ROJO[1]); R.pset(j_R(x), j_R(y) - 2, j_ROJO[1]); }
    for (let i = 0; i < 40; i++) { const x = 20 + i, y = 124 - i * 0.22 + Math.sin(i * 0.4); for (let j = 0; j < 5; j++) R.pset(x, j_R(y) + j, j === 0 ? hex('#e8d4bc') : j === 4 ? j_K : j_vn(x / 6, j, 939) > 0.55 ? hex('#8a7468') : hex('#b8a090')); } R.linea(34, 121, 28, 110, hex('#b8a090')); R.linea(35, 121, 29, 110, hex('#6a564c')); R.linea(50, 118, 56, 108, hex('#b8a090'));
  }));
  j_sombraNubes(R, t, HZ + 1, 179, 10);
  for (const [x, y, s, k] of [[20, 100, 0.5, 1], [70, 96, 0.4, 2], [140, 94, 0.36, 3], [206, 98, 0.5, 4], [246, 108, 0.7, 5], [300, 98, 0.45, 6], [84, 108, 0.6, 7]]) j_salvia(R, x, y, s, t, undefined, k);
  j_sombra(R, 286, 151, 20, 3, 0.4, hex('#4a1a1c')); j_nopal(R, 284, 150, 1.02, t, j_ram('#22503e', '#3e7e54', '#6aac68', '#a4d084', '#f4f4cc'), [hex('#c82a5a'), hex('#ff6a90')], 2);
  // el hueco: la arena húmeda y oscura que estaba tapada, raicitas, una cochinilla y LA LAGARTIJA
  const co = Math.cos(an), si = Math.sin(an);
  if (le > 0.01) { for (let y = 128; y <= 153; y++) for (let x = 94; x <= 212; x++) { const d = Math.hypot((x - 153) / 59, (y - 144) / (9.5)); if (d > 1 + (j_vn(x / 5, y / 3, 940) - 0.5) * 0.2) continue; R.pset(x, y, j_ton(j_ram('#2c1418', '#4a2422', '#6a3a2c', '#8a5238'), 1.1 + d * 1.5 + (j_fbm(x / 8, y / 3, 941) - 0.5) * 2.2 + le * 0.4, x, y)); } for (let i = 0; i < 9; i++) { const x = 104 + h(i, 1, 942) * 96, y = 138 + h(i, 2, 942) * 12; R.linea(x, y, x + 5 + h(i, 3, 942) * 6, y + (i % 3) - 1, hex('#c8a07a')); }
    for (let i = 0; i < 3; i++) { const x = 112 + i * 34 + Math.sin(t * 0.8 + i * 2) * 7, y = 149 - i % 2 * 9; R.rect(j_R(x) - 2, y - 1, j_R(x) + 2, y + 1, j_K); R.rect(j_R(x) - 1, y - 1, j_R(x) + 1, y, hex('#8a94a8')); R.pset(j_R(x), y - 1, hex('#c8d0e0')); }
    for (let i = -20; i <= 26; i++) for (let j = 0; j < 4; j++) j_tiñe(R, 162 + i + j, 149 + j, hex('#14080c'), 0.55 * (1 - Math.abs(i - 3) / 30)); j_lagartija(R, 163, 149, t, j_suave(0.45, 0.95, le)); }
  // la sombra de la roca, que se abre al levantarla, y la roca, que gira sobre su esquina izquierda
  { const an2 = lerp(1, 0.94, le); j_sombra(R, j_R(gx + W * an2 / 2 + 5), gy + 1, j_R(W * an2 / 2 + 6), 3, le > 0.02 ? 0.3 : 0.5, hex('#4a1a1c')); }
  if (!j_ROCAPX) { j_ROCAPX = new Uint32Array(W * 2 * H * 2); for (let v = 0; v < H * 2; v++) for (let u = 0; u < W * 2; u++) j_ROCAPX[v * W * 2 + u] = j_rocaEn(u / 2, v / 2); }
  for (let y = 40; y <= 156; y++) for (let x = gx - 32; x <= gx + W + 4; x++) { const i = x - gx, j = gy - y, u = Math.round((i * co + j * si) * 2), v = Math.round((-i * si + j * co) * 2); if (u < 0 || v < 0 || u >= W * 2 || v >= H * 2) continue; const c = j_ROCAPX[v * W * 2 + u]; if (c) R.pset(x, y, le > 0.05 && v < 24 ? z_mez(c, hex('#2c1418'), 0.35 * le * (1 - v / 24)) : c); }
  if (le > 0.02) for (let k = 0; k < 16; k++) { const u = (t * 1.2 + h(k, 1, 943)) % 1, a = 20 + h(k, 2, 943) * 96; if (le > 0.95 && k > 5) continue; const x = gx + a * co, y0 = gy - a * si; j_tiñe(R, x, y0 + u * u * (gy - y0), j_ROJO[4], 0.9); }   // la arenita que se le cae
  // un escarabajo que pasa a lo suyo
  { const x = 232 - ((t * 5) % 150), y = 171 + Math.sin(t * 0.7) * 1.5; if (x > 84) { const L = j_lapiz(); L.d(x, y - 2, 3.4, 2, (i, j) => (j < -0.3 ? hex('#6a7ab0') : hex('#2a2c4a'))); L.r(x - 5, y - 2, x - 4, y - 1, hex('#1c1c30')); L.pinta(R); for (const i of [-2, 0, 2]) R.pset(j_R(x + i + (Math.floor(t * 9 + i) % 2)), j_R(y) + 1, j_K); } }
  return { suelo: 160, libre: [214, 262], roca: [92, 100, 212, 151], borde: [j_R(gx + (W - 4) * co), j_R(gy - (W - 4) * si)], agarre: [198, j_R(gy - 106 * si / co) + 4], atom: [213, 159], angulo: an, lagartija: [183, 130], horizonte: HZ };
}

function j_piedraD(R, t, o) { j_salvia(R, 26, 180, 2, t, undefined, 9); j_salvia(R, 62, 184, 1.1, t, undefined, 10); j_salvia(R, 306, 184, 1.3, t, undefined, 11); }

// qué función pinta cada vista: { encuadre: { camara: [pinta, pintaDelante] } }
const J_ORILLA = { rescate: { general: [j_rescate, j_rescateD] }, amanecer: { general: [j_amanecer, j_amanecerD] }, puesto: { general: [j_puesto, j_puestoD] }, ejercito: { general: [j_ejercito, j_ejercitoD] } };

const J_NORTE = { cargadores: { general: [j_cargadores, j_cargadoresD] }, polvo: { general: [j_polvo, j_polvoD] }, desierto: { general: [j_desierto, j_desiertoD], cerca: [j_piedra, j_piedraD] } };

// m_VISTAS: qué función pinta cada encuadre y cámara; m_DELANTE: lo que va por delante de los personajes
const m_VISTAS = {
  roca: { general: (R, t, o) => m_rocaG(R, t, o), cerca: (R, t, o) => m_rocaC(R, t, o) }, corte: { general: (R, t, o) => m_corte(R, t, o) },
  orilla: { general: (R, t, o) => m_orilla(R, t, o) }, cerca: { general: (R, t, o) => m_cerca(R, t, o) }, bomba: { general: (R, t, o) => m_bombaG(R, t, o), cerca: (R, t, o) => m_bombaC(R, t, o) },
};

const m_DELANTE = {
  'roca general': (R, t, o) => m_rocaGD(R, t, o), 'roca cerca': (R, t, o) => m_rocaCD(R, t, o), 'corte general': (R, t, o) => m_corteD(R, t, o), 'orilla general': (R, t, o) => m_orillaD(R, t, o),
  'cerca general': (R, t, o) => m_cercaD(R, t, o), 'bomba general': (R, t, o) => m_bombaGD(R, t, o), 'bomba cerca': (R, t, o) => m_bombaCD(R, t, o),
};

// m_vn: ruido suave (0–1); m_fb: el mismo en tres octavas; m_ra: elige el color de la rampa P para el tono v, con la trama (d: cuánta); m_tr: rampa lineal 0–1 entre a y b
const m_vn = (x, y, k = 0) => { const X = Math.floor(x), Y = Math.floor(y), a = x - X, b = y - Y, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b); return (h(X, Y, k) * (1 - u) + h(X + 1, Y, k) * u) * (1 - v) + (h(X, Y + 1, k) * (1 - u) + h(X + 1, Y + 1, k) * u) * v; };

const m_fb = (x, y, k = 0) => m_vn(x, y, k) * 0.55 + m_vn(x * 2.1, y * 2.1, k + 1) * 0.3 + m_vn(x * 4.3, y * 4.3, k + 2) * 0.15;

const m_ra = (P, v, x, y, d = 0.6) => P[Math.max(0, Math.min(P.length - 1, Math.round(v + (z_bay(x, y) - 0.5) * d)))];

const m_tr = (v, a, b) => Math.max(0, Math.min(1, (v - a) / (b - a)));

const m_su = (u) => u * u * (3 - 2 * u);

const m_P = (...c) => c.map(hex);

// las rampas del sitio, de la sombra a la luz: la arenisca, la franja crema, la arena, el agua, las hojas, los juncos, el metal, el verde del motor, la manguera y la madera vieja
const m_RO = m_P('#3a1016', '#561e1a', '#722a20', '#8e3626', '#aa4530', '#c4583a', '#d6704a', '#e88a5c', '#f6ac7c');

const m_CR = m_P('#7a4430', '#96603e', '#b07e54', '#c89a6a', '#dcb482', '#f0cc9c', '#fae2bc');

const m_AR = m_P('#7a5434', '#96683e', '#b07e4c', '#c8965e', '#dcae74', '#e8c48c', '#f4d8a4', '#fcebc4');

const m_AG = m_P('#0e3a44', '#17505a', '#1d646a', '#23787a', '#35907c', '#4aa894', '#74c4ac', '#a0dcc0', '#d4f4e0');

const m_HO = m_P('#1e3a22', '#2c5228', '#3f7030', '#5a923a', '#80b446', '#acd05a', '#d8ec8c');

const m_JU = m_P('#2e4420', '#4a6428', '#6c8432', '#94a644', '#c4cc6c');

const m_ME = m_P('#1c1c28', '#3a3c4a', '#5c6070', '#8a90a0', '#b8bec8', '#eaeef2');

const m_VE = m_P('#0e2a1e', '#1a4a30', '#266a3e', '#368a4c', '#58ac5e', '#94d484');

const m_AZ = m_P('#101c48', '#1a3276', '#2650ac', '#3a74dc', '#6aa4f4', '#b8dcff');

const m_MA = m_P('#2a1a14', '#4a3222', '#6a4a30', '#8a6644', '#aa8660', '#ccac84');

const m_SA = m_P('#3c5240', '#5a7256', '#74906a', '#8aa07a', '#b0c4a0', '#d4e0c0');

const m_K = hex('#1a1018');

// m_fijo: un fondo que se pinta una sola vez (clave) y se copia en cada fotograma; con guarda = false devuelve el búfer sin copiarlo
const m_B = new Map();

function m_fijo(R, clave, f, copia = true) {
  if (!m_B.has(clave)) { const b = R.nuevo(), prev = R.usar(b); f(); R.recorte(null); R.usar(prev); m_B.set(clave, b); }
  const b = m_B.get(clave); if (copia) R.copiar(b); return b;
}

// m_tin: tiñe el píxel (x, y) hacia el color c; m_sombra: una sombra ovalada pegada al suelo
const m_tin = (R, x, y, c, f) => { if (x >= 0 && x < 320 && y >= 0 && y < 180) R.pset(x, y, z_mez(R.pget(x, y), c, f)); };

function m_sombra(R, cx, cy, rx, ry, f = 0.42, c = hex('#3a1a1e')) { for (let j = -ry; j <= ry; j++) for (let i = -rx; i <= rx; i++) { const d = Math.hypot(i / rx, j / Math.max(1, ry)); if (d < 1) m_tin(R, Math.round(cx + i), Math.round(cy + j), c, d > 0.72 ? f * 0.55 : f); } }

// m_muro: LA ARENISCA ROJA. Pinta de x0 a x1 y de y0 hasta abajo(x): capas en onda con su canto claro y su sombra, estratificación cruzada, bloques con grietas, franjas crema, manchas oscuras de agua que escurre. o: { esc: tamaño del grano (1),
//   arriba(x): dónde empieza, mapa(x, y): [X, Y] de la pared de frente que cae en ese píxel (para verla en perspectiva), sem, curva(x, y): cuánto suben las capas, franjas: [[y, grosor], …], manchas: [[x, medio ancho, y0, y1, fuerza], …], luz(x, y): lo que suma al tono, hueco(x, y): dónde no se pinta, tinte(c, x, y): un color por encima, tono: el de partida (4,8) }
const m_capasMuro = new Map();

function m_muro(R, x0, y0, x1, abajo, o = {}) {
  const e = o.esc ?? 1, sem = o.sem ?? 1, curva = o.curva ?? (() => 0), luz = o.luz ?? (() => 0), mp = o.mapa, ab = typeof abajo === 'number' ? () => abajo : abajo;
  if (!m_capasMuro.has(sem)) { const L = []; let v = -80; for (let k = 0; v < 320; k++) { const g = h(k, 1, sem) < 0.3 ? 2 + h(k, 2, sem) * 2 : 5 + h(k, 2, sem) * 9; L.push({ a: v, b: v + g, t: (h(k, 3, sem) - 0.5) * 1.5, cruz: g > 6 && h(k, 4, sem) < 0.62 ? (h(k, 5, sem) < 0.5 ? -1 : 1) : 0, bw: 16 + h(k, 6, sem) * 34, off: h(k, 7, sem) * 60, repisa: h(k, 8, sem) < 0.4, k }); v += g; }
    const T = []; let q = 0; for (let i = 0; i < 1600; i++) { const v = -80 + i / 4; while (L[q].b <= v) q++; T.push(L[q]); } m_capasMuro.set(sem, T); }
  const TT = m_capasMuro.get(sem);
  for (let px = x0; px <= x1; px++) { const yb = ab(px); for (let py = o.arriba ? Math.max(y0, Math.round(o.arriba(px))) : y0; py <= yb; py++) {
    if (o.hueco && o.hueco(px, py)) continue; let x = px, y = py; if (mp) [x, y] = mp(px, py);
    const on = (m_vn(x * 0.018 / e, y * 0.012 / e, sem + 20) - 0.5) * 13 * e + (m_vn(x * 0.07 / e, y * 0.05 / e, sem + 21) - 0.5) * 3.4 * e, w = y + curva(x, y) + on, v = w / e;
    const L = TT[Math.max(0, Math.min(1599, Math.floor((v + 80) * 4)))], g = (L.b - L.a) * e, d0 = (v - L.a) * e, d1 = (L.b - v) * e, f = d0 / g;
    let to = (o.tono ?? 4.8) + L.t + (0.5 - f) * 0.9;
    if (L.repisa) { if (d0 < 1.3) to += 1.3; if (d1 < 1.8) to -= 1.9; } else if (d1 < 1) to -= 1.1;
    if (L.cruz) { const q = (x * 0.42 * L.cruz + d0 * 1.25) / (3.4 * e), fr = q - Math.floor(q); if (fr < 0.3) to -= 0.62; else if (fr > 0.82) to += 0.4; }
    const bx = (x + L.off + (m_vn(x * 0.1, y * 0.16 / e, 31) - 0.5) * 5 * e) / (L.bw * e), cb = Math.floor(bx), fx = (bx - cb) * L.bw * e; to += (h(cb, L.k, sem + 3) - 0.5) * 0.95;
    if (h(cb, L.k, sem + 4) < 0.55) { if (fx < 1) to -= 2.1; else if (fx < 2.1) to += 0.8; }
    to += (m_vn(x * 0.4 / e, y * 0.4 / e, sem + 5) - 0.5) * 0.9 + luz(px, py);
    // las franjas crema, en onda, de grosor desigual, con su filo claro arriba y su sombra debajo
    let cr = false; for (const [yc, gr] of o.franjas ?? []) { const oy = y + curva(x, y) * 0.8 + Math.sin(x * 0.024 / e + yc) * 3.4 * e + (m_vn(x * 0.05 / e, yc, 41) - 0.5) * 5 * e - yc, me = gr / 2 * (0.62 + m_vn(x * 0.045 / e, yc, 42) * 0.8); if (Math.abs(oy) < me) { cr = true; if (oy < -me + 1.1) to += 0.9; if (oy > me - 1.4) to -= 1.2; } else if (oy > 0 && oy < me + 1.6) to -= 1; else if (Math.abs(oy + me + 3.4) < 0.7 && h(Math.floor(x / 6 / e), yc, 43) < 0.7) cr = true; }
    // las manchas de agua que escurre: cortinas de hilos verticales, más oscuras arriba
    let ma = 0; for (const [mx, an, m0, m1, fu] of o.manchas ?? []) { if (y < m0 || y > m1) continue; const an2 = an * (0.72 + 0.5 * m_vn(y * 0.035, mx, 51)), d = Math.abs(x - mx - Math.sin(y * 0.05 + mx) * 2.2 * e) / an2; if (d > 1.25) continue;
      const hilo = m_vn(x * 0.62 / e, y * 0.018, mx) * 0.8 + 0.35 * m_vn(x * 1.4, 0, mx + 1), pu = m_tr(m1 - y, 0, 34 * hilo * e + 2); ma = Math.max(ma, fu * Math.max(0, 1.12 - d * 0.75) * (hilo > 0.44 ? 1 : 0.34) * pu); }
    to -= ma * 2.7;
    let c = cr ? m_ra(m_CR, 0.4 + to * 0.86 - 1, px, py, 0.5) : m_ra(o.P ?? m_RO, to, px, py, 0.62); if (ma > 0.3) c = z_mez(c, hex('#2a1626'), Math.min(0.42, ma * 0.4));
    R.pset(px, py, o.tinte ? o.tinte(c, px, py) : c);
  } }
}

// m_piedra: un canto rodado con luz arriba a la izquierda, grieta y filo oscuro; P, su rampa
function m_piedra(R, cx, cy, rx, ry, sem, P = m_RO, o = {}) {
  for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) {
    const i = (x - cx) / rx, j = (y - cy) / ry, a = Math.atan2(j, i), r = 0.86 + 0.14 * Math.sin(a * 3 + sem) * Math.cos(a * 2 + sem * 1.7), d = Math.hypot(i, j) / r; if (d > 1 || (o.corta && y > o.corta)) continue;
    let v = P.length * 0.56 - i * 1.2 - j * 2.3 + (m_vn(x * 0.4, y * 0.45, sem) - 0.5) * 1.5; if (d > 1 - 1.5 / Math.min(rx, ry)) v = j > 0.1 || i > 0.5 ? 0 : v - 1; if (Math.abs(i * 0.8 + j * 0.5 - 0.2 + (m_vn(y * 0.4, sem) - 0.5) * 0.4) < 0.7 / rx && rx > 5) v -= 1.6;
    if (o.musgo && j < -0.1 && m_vn(x * 0.5, y * 0.5, sem + 3) > 0.62) { R.pset(x, y, m_ra(m_HO, 2 + v * 0.2, x, y)); continue; }
    R.pset(x, y, m_ra(P, v, x, y, 0.5));
  }
}

// m_arenal: un suelo de arena de y0(x) hasta y1: ondas del viento que se abren con la cercanía, granos, piedritas con su sombra; o.tono, o.luz(x, y)
function m_arenal(R, x0, y0, x1, y1, sem, o = {}) {
  const f0 = typeof y0 === 'number' ? () => y0 : y0;
  for (let x = x0; x <= x1; x++) for (let y = Math.round(f0(x)); y <= y1; y++) {
    const z = m_tr(y, o.hor ?? 100, 180), fre = 1.5 - z * 0.95, q = Math.sin((y + (m_vn(x * 0.03, y * 0.06, sem) - 0.5) * 16 + (m_vn(x * 0.012, 3, sem) - 0.5) * 14) * fre);
    let v = (o.tono ?? 5.1) + (m_fb(x * 0.03, y * 0.07, sem + 2) - 0.5) * 2.6 + (o.luz ? o.luz(x, y) : 0); if (q > 0.72) v += 0.75; else if (q < -0.8) v -= 0.75; const g = h(x, y, sem + 4); if (g < 0.018) v -= 1.7; else if (g > 0.988) v += 1.3;
    R.pset(x, y, m_ra(o.P ?? m_AR, v, x, y, 0.55));
  }
}

// m_junco: una mata de juncos con sus espadañas, que se mece; (x0, yb) el pie, n tallos, al el alto, s el grosor (1 o 2)
function m_junco(R, x0, yb, n, al, t, sem, s = 1, o = {}) {
  const P = o.P ?? m_JU, br = o.sombra ? 1 : 0;
  for (let k = 0; k < n; k++) { const bx = x0 + (h(sem, k, 74) - 0.5) * n * (o.ab ?? 2.3) * s, L = al * (0.52 + h(sem, k, 75) * 0.5), fa = h(sem, k, 76) * 6, fl = Math.sin(t * 1.5 + fa) * (0.8 + L * 0.035) + Math.sin(t * 0.55 + x0 * 0.03) * L * 0.045 + (h(sem, k, 78) - 0.5) * L * 0.3, col = Math.max(0, 1 + (k % 3) - br);
    for (let i = 0; i <= L; i++) { const u = i / L, x = Math.round(bx + fl * u * u), y = Math.round(yb - i); R.pset(x, y, u > 0.8 && k % 2 ? P[4 - br] : u < 0.16 ? P[Math.max(0, col - 1)] : P[col]); if (s > 1 && u < 0.72) R.pset(x + 1, y, P[Math.max(0, col - 1)]); if (s > 1 && u < 0.35) R.pset(x - 1, y, P[Math.min(4, col + 1)]);
      if (k % 3 === 0 && u > 0.7 && u < 0.7 + 6 * s / L + 0.05) for (let q = -s; q <= s; q++) if (s > 1 || q >= 0) R.pset(x + q, y, q < 0 ? hex('#a86a3c') : q === s ? hex('#4a2618') : hex('#7a4426')); }
    if (k % 2 === 1) { const h2 = bx + (h(sem, k, 77) - 0.5) * 5 * s, L2 = L * 0.62, d = (k % 4 === 1 ? -1 : 1) * (4 + h(sem, k, 79) * 6) * s; for (let i = 0; i <= L2; i++) { const u = i / L2, y = Math.round(yb - i + u * u * u * L2 * 0.35), x = Math.round(h2 + (fl * 0.6 + d) * u * u); R.pset(x, y, P[Math.max(0, Math.min(4, col + (u > 0.6 ? 1 : 0)))]); if (s > 1 && u < 0.7) R.pset(x + 1, y, P[Math.max(0, col - 1)]); } }
  }
}

// m_salvia: una mata de artemisa gris verdosa con sus ramitas y su sombra; tiembla un poco
function m_salvia(R, cx, yb, r, t, sem) {
  m_sombra(R, cx + 1, yb, r * 1.15, Math.max(1, r * 0.22), 0.34);
  for (let k = 0; k < r * 7; k++) { const a = h(k, 1, sem) * Math.PI, q = Math.sqrt(h(k, 2, sem)), m = Math.sin(t * 1.7 + k * 0.7) > 0.6 && q > 0.7 ? 1 : 0, x = Math.round(cx + Math.cos(a) * r * q * 1.1) + m, y = Math.round(yb - Math.sin(a) * r * q * 0.92 - 1), v = 1.2 + (yb - y) / r * 3 + (h(k, 3, sem) - 0.5) * 1.6 - (x - cx) / r * 0.8;
    R.pset(x, y, m_ra(m_SA, v, x, y)); R.pset(x + 1, y, m_ra(m_SA, v - 0.8, x + 1, y)); if (k % 3 === 0) R.pset(x, y - 1, m_ra(m_SA, v + 1, x, y - 1)); }
  for (let k = 0; k < 3; k++) R.linea(cx, yb, cx + (k - 1) * r * 0.5, yb - r * 0.45, m_MA[1]);
}

// m_hierba: una matita de hierba seca o verde que mueve el viento, abierta en abanico
function m_hierba(R, x, y, a, t, sem, P = m_JU) { for (let k = 0; k < 8; k++) { const f = (k - 3.5) / 3.5, L = a * (1.15 - Math.abs(f) * 0.45 + (h(k, sem, 72) - 0.5) * 0.4), d = f * a * 0.75 + Math.sin(t * 1.8 + sem + k * 0.4) * 0.9; for (let i = 0; i <= L; i++) { const u = i / L; R.pset(Math.round(x + f * 2.4 + d * u * u), Math.round(y - i + Math.abs(f) * u * u * a * 0.25), P[Math.min(P.length - 1, (k + sem) % 2 + (u > 0.7 ? 2 : u > 0.25 ? 1 : 0))]); } } }

// m_copa: la copa de un álamo: racimos redondos de hojas, de los oscuros de atrás a los claros de delante, con el borde roto y huecos (fija); m_hojas: las hojas que tiemblan y brillan encima
function m_copa(R, cx, cy, rx, ry, sem, n = 26, P = m_HO) {
  const L = []; for (let k = 0; k < n; k++) { const a = h(k, 1, sem) * 6.283, q = Math.sqrt(h(k, 2, sem)) * 0.84, x = cx + Math.cos(a) * rx * q, y = cy + Math.sin(a) * ry * q; L.push([x, y, (3 + h(k, 3, sem) * 3.2) * Math.min(1.5, Math.max(0.7, rx / 18)), -(y - cy) / ry * 1.3 - (x - cx) / rx * 0.8 + h(k, 4, sem) * 1.1 + q * 0.5, k]); }
  L.sort((a, b) => a[3] - b[3]);
  for (const [x, y, r, lu, k] of L) for (let j = -Math.ceil(r); j <= r; j++) for (let i = -Math.ceil(r * 1.2); i <= r * 1.2; i++) { const a = Math.atan2(j, i / 1.2), d = Math.hypot(i / 1.2, j) / (r * (0.84 + 0.2 * Math.sin(a * 7 + k * 2.3))); if (d > 1) continue; const X = Math.round(x + i), Y = Math.round(y + j), v = 2.3 + lu * 0.62 - (i * 0.35 + j) / r * 1.35 + (h(X, Y, sem + k) - 0.5) * 0.9 - (d > 0.82 && j > -r * 0.2 ? 1.1 : 0); R.pset(X, Y, m_ra(P, v, X, Y, 0.35)); }
}

function m_hojas(R, cx, cy, rx, ry, t, sem, n = 40) { for (let k = 0; k < n; k++) { const a = h(k, 1, sem) * 6.283, q = Math.sqrt(h(k, 2, sem)) * 0.92, b = Math.sin(t * (5 + h(k, 3, sem) * 5) + k * 1.9) * 0.6 + Math.sin(t * 1.1 + cx * 0.05 + h(k, 1, sem)) * 0.5, x = Math.round(cx + Math.cos(a) * rx * q), y = Math.round(cy + Math.sin(a) * ry * q), p = R.pget(x, y), g = (p >> 8) & 255, r = p & 255; if (g < r + 6) continue; if (b > 0.25) { R.pset(x, y, m_HO[b > 0.75 ? 6 : 5]); if (b > 0.5) R.pset(x + 1, y, m_HO[5]); } else if (b < -0.6) R.pset(x, y, m_HO[1]); } }

// m_tronco: un tronco de álamo de (x, yb) hasta yt, de medio ancho a abajo y b arriba, con corteza de surcos y dos o tres ramas
function m_tronco(R, x, yb, yt, a, b, sem, ladea = 0) {
  const P = m_P('#3a2a26', '#5e4a3c', '#84705a', '#a8947a', '#ccbc9c');
  for (let y = yt; y <= yb; y++) { const u = (yb - y) / (yb - yt), w = a + (b - a) * u + (u < 0.1 ? (0.1 - u) * 22 : 0), cx = x + ladea * u + Math.sin(u * 4 + sem) * 1.2; for (let i = -Math.round(w); i <= Math.round(w); i++) { const X = Math.round(cx + i), q = i / Math.max(1, w), s = m_vn(X * 0.9, y * 0.16, sem); R.pset(X, y, Math.abs(q) > 0.92 ? P[q > 0 ? 0 : 1] : m_ra(P, 2.6 - q * 1.5 + (s > 0.62 ? -1.4 : s < 0.3 ? 0.7 : 0), X, y, 0.4)); } }
}

// m_libelula: se queda quieta en el aire, da un salto y vuelve a pararse; m_aro: un aro que se abre en el agua (u 0–1)
function m_libelula(R, t, x0, y0, sem, o = {}) {
  const T = t / 1.7 + sem * 0.37, k = Math.floor(T), u = T - k, p = (q) => [x0 + (h(q, 1, 211 + sem) - 0.5) * (o.ax ?? 54), y0 + (h(q, 2, 211 + sem) - 0.5) * (o.ay ?? 18)], [ax, ay] = p(k), [bx, by] = p(k + 1), m = m_su(m_tr(u, 0.72, 1)), x = Math.round(ax + (bx - ax) * m), y = Math.round(ay + (by - ay) * m + Math.sin(t * 5 + sem) * 0.7), d = bx > ax ? 1 : -1, c = m_P(...(sem % 2 ? ['#1c4aa0', '#3a8ae8', '#a8dcff'] : ['#8a1c2a', '#e04a3a', '#ffb090']));
  for (let i = 0; i < 7; i++) R.pset(x - d * i, y + (i > 4 ? 1 : 0), i < 2 ? c[1] : c[i % 2 ? 0 : 1]); R.pset(x + d, y, c[2]);
  const al = Math.sin(t * 42) > 0, A = hex('#eefaff'), B = hex('#bfe4f0'); for (let i = 1; i <= 4; i++) { R.pset(x - d - (i > 2 ? d : 0), y - i + (al ? 0 : 1), i % 2 ? A : B); R.pset(x - d * 3 + (i > 2 ? -d : 0), y - i + (al ? 1 : 0), i % 2 ? B : A); }
  return [x, y];
}

function m_aro(R, x, y, r, a, c = m_AG[8]) { if (a <= 0 || r < 1) return; const n = Math.max(12, Math.round(r * 7)); for (let k = 0; k < n; k++) { const g = k / n * 6.283, X = Math.round(x + Math.cos(g) * r), Y = Math.round(y + Math.sin(g) * r * 0.3); m_tin(R, X, Y, Math.sin(g) > 0.3 ? c : m_AG[7], Math.min(0.85, a * (0.35 + 0.45 * Math.abs(Math.sin(g))))); } }

// m_golondrina: una golondrina que cruza por delante de la pared en curva y vuelve
function m_golondrina(R, t, cx, cy, rx, ry, v, sem) { const a = t * v + sem * 2.1, x = Math.round(cx + Math.cos(a) * rx), y = Math.round(cy + Math.sin(a * 2 + sem) * ry), d = -Math.sin(a) * v > 0 ? 1 : -1, al = Math.sin(t * 13 + sem * 3), P = hex('#20162a'), B = hex('#f4e4d0'); R.pset(x, y, P); R.pset(x + d, y, P); R.pset(x - d, y, P); R.pset(x + d, y + 1, B); R.pset(x - d * 2, y - 1, P); R.pset(x - d * 2, y + 1, P); for (let i = 1; i <= 3; i++) { R.pset(x - (i > 1 ? d : 0), y - Math.round(i * al), P); R.pset(x + d - (i > 1 ? d : 0), y - Math.round(i * al * 0.8), P); } }

// m_mariposa: una mariposa pequeña que revolotea; m_pelusas: el algodón de los álamos que flota por el aire
function m_mariposa(R, t, x0, y0, sem, c = '#f0b83a') { const x = Math.round(x0 + Math.sin(t * 0.55 + sem) * 24 + Math.sin(t * 1.9 + sem * 2) * 6), y = Math.round(y0 + Math.sin(t * 1.3 + sem) * 7 + Math.cos(t * 3.1) * 2), a = Math.sin(t * 15 + sem) > 0; R.pset(x, y, m_K); R.pset(x, y + 1, m_K); if (a) for (const [i, j] of [[-2, -1], [-1, 0], [1, 0], [2, -1], [-1, 1], [1, 1]]) R.pset(x + i, y + j, hex(c)); else { R.pset(x - 1, y - 1, hex(c)); R.pset(x + 1, y - 1, hex(c)); } }

function m_pelusas(R, t, n, x0, y0, x1, y1, sem) { for (let k = 0; k < n; k++) { const v = 5 + h(k, 3, sem) * 8, w = x1 - x0, x = Math.round(x0 + ((h(k, 1, sem) * w + t * v) % w)), y = Math.round(y0 + ((h(k, 2, sem) * (y1 - y0) + t * (1.6 + h(k, 4, sem) * 2) + Math.sin(t * 0.9 + k) * 4 + 40) % (y1 - y0))); if (x > 274 && y < 48) continue; m_tin(R, x, y, hex('#fff8ea'), 0.8); if (k % 3 === 0) m_tin(R, x + 1, y, hex('#fff8ea'), 0.45); } }

// m_lagartija: una lagartija pegada a la roca, vista desde arriba, que hace flexiones, corre un poco y se para
function m_lagartija(R, t, x, y, sem = 0) { const T = (t + sem) % 9, u = m_su(m_tr(T, 3, 3.7)) - m_su(m_tr(T, 7.6, 8.4)), X = Math.round(x + u * 16), Y = Math.round(y - u * 5), f = T < 2 && Math.sin(t * 9) > 0 ? 1 : 0, c = m_P('#4a3a2a', '#8a7a4a', '#c8b878'), d = T > 5 ? -1 : 1; for (let i = -3; i <= 3; i++) R.pset(X + i * d, Y - f, i > 1 ? c[2] : c[1]); for (let i = 4; i < 9; i++) R.pset(X - i * d, Y - f + Math.round(Math.sin(i * 0.9 + t * 2) * 0.9), c[i % 2]); for (const [i, j] of [[-2, 2], [2, 2], [-2, -2], [2, -2]]) { R.pset(X + i * d, Y + j - f, c[0]); R.pset(X + (i + (T > 3 && T < 3.7 ? Math.sin(t * 30) : 0)) * d, Y + j / 2 - f, c[1]); } R.pset(X + 4 * d, Y - f, c[2]); R.pset(X + 3 * d, Y - 1 - f, m_K); }

// m_cielo: el cielo de Utah: azul hondo arriba y claro en el horizonte, tramado, con cúmulos de tres tonos a tres velocidades (nubes: [[x, y, ancho, alto, velocidad, semilla], …]) y dos buitres que planean
function m_cieloFijo(R, hor) { const P = m_P('#2a5cae', '#3a78c8', '#4c92da', '#68aee8', '#8ac8f0', '#b2def4', '#d8eef2', '#f2ecd8'); for (let y = 0; y <= hor; y++) for (let x = 0; x < 320; x++) R.pset(x, y, m_ra(P, Math.pow(y / hor, 1.15) * 7 + (m_vn(x * 0.02, y * 0.12, 120) - 0.5) * 0.9, x, y, 1)); }

function m_nube(R, cx, cy, w, a, sem, hor) { const P = m_P('#8fa8cc', '#b4c6de', '#d6e0ea', '#f2f0ea', '#fffdf6'); for (let y = Math.round(cy - a); y <= cy; y++) for (let x = Math.round(cx - w); x <= cx + w; x++) { if (x < 0 || x > 319 || y > hor || y < 0) continue; const i = (x - cx) / w, j = (cy - y) / a; let m = 0; for (let k = 0; k < 7; k++) { const bx = ((k + h(k, 1, sem)) / 7 - 0.5) * 1.42, r = 0.23 + h(k, 2, sem) * 0.17 - Math.abs(bx) * 0.14, by = 0.04 + r * 0.5 + (1 - Math.abs(bx) * 1.35) * (0.2 + h(k, 3, sem) * 0.8) * (0.88 - r * 1.9), d = 1 - Math.hypot((i - bx) / r, (j - by) / (r * 1.5)); if (d > m) m = d; } if (m <= 0.02 + 0.1 * m_vn(x * 0.3, y * 0.3, sem)) continue; const v = 1 + j * 3 + m * 0.9 - i * 0.7 + (m_vn((x - cx) * 0.18, y * 0.22, sem + 5) - 0.5) * 1.9; R.pset(x, y, m_ra(P, v, x, y, 0.7)); } }

function m_nubes(R, t, N, hor, x1 = 340) { for (const [x, y, w, a, v, s] of N) { const L = x1 + w * 2, X = ((x + t * v + w) % L + L) % L - w; m_nube(R, X, y, w, a, s, hor); } }

function m_buitre(R, t, cx, cy, r, v, sem) { const a = t * v + sem, x = Math.round(cx + Math.cos(a) * r), y = Math.round(cy + Math.sin(a) * r * 0.3), q = Math.sin(t * 1.7 + sem) > 0.8 ? 1 : 0, P = hex('#2a2438'); for (let i = -4; i <= 4; i++) R.pset(x + i, y - (Math.abs(i) > 2 ? 1 + q : Math.abs(i) > 0 ? 1 : 0), P); R.pset(x, y + 1, P); }

// m_guarda y m_pon: guarda el trozo de fondo [x0, y0, x1, y1] que hay detrás de las piernas de quien se va a sentar, y lo vuelve a poner encima del personaje (las piernas de pie desaparecen y m_piernas pinta las dobladas)
const m_TRAS = new Map();

function m_guarda(R, k, x0, y0, x1, y1) { const w = x1 - x0 + 1, P = new Uint32Array(w * (y1 - y0 + 1)); for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) P[(y - y0) * w + x - x0] = R.pget(x, y); m_TRAS.set(k, [x0, y0, x1, y1, P]); }

function m_pon(R, k) { const q = m_TRAS.get(k); if (!q) return; const [x0, y0, x1, y1, P] = q, w = x1 - x0 + 1; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) R.pset(x, y, P[(y - y0) * w + x - x0]); }

// m_piernas: las piernas dobladas de Child sentado, en mezclilla y con botas: (x, y) la cadera, baja: cuánto bajan las espinillas, d: hacia dónde mira, bal: cuánto las balancea
function m_piernas(R, x, y, baja, t, d = 1, bal = 0) {
  const J = m_P('#1c2c48', '#345078', '#4a6a9a', '#6c90c0'), B = m_P('#2e1a10', '#6a4020', '#9a6434');
  for (const [k, dx, dy, f] of [[0, 2, -1, -1], [1, 0, 0, 0]]) { const s = Math.round(Math.sin(t * 2.6 + k * 2.4) * bal), X = (i) => x + (i + dx) * d; const r = (a, b, c, e, col) => R.rect(Math.min(X(a), X(c)), y + b + dy, Math.max(X(a), X(c)), y + e + dy, col);
    r(-4, -1, 8, 4, m_K); r(5 + s, 3, 9 + s, baja, m_K); r(5 + s, baja - 2, 12 + s, baja + 1, m_K); r(-3, 0, 7, 3, J[2 + f]); r(-3, 0, 7, 0, J[3 + f]); r(-3, 3, 5, 3, J[1]); r(6 + s, 3, 8 + s, baja - 2, J[2 + f]); r(6 + s, 3, 6 + s, baja - 2, J[1]); r(6 + s, baja - 1, 11 + s, baja, B[1 + (f ? 0 : 0)]); r(6 + s, baja - 1, 10 + s, baja - 1, B[2]); }
}

// m_chapa: una pieza de chapa redondeada con filo oscuro, luz arriba y sombra abajo; P de 6 tonos; o: { r: radio de la esquina, cil: sombreado de cilindro ('h' tumbado, 'v' de pie), roce: arañazos (semilla), tono }
function m_chapa(R, x0, y0, x1, y1, P, o = {}) {
  [x0, y0, x1, y1] = [x0, y0, x1, y1].map(Math.round); const r = o.r ?? 1, w = Math.max(1, x1 - x0), a = Math.max(1, y1 - y0);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const ex = Math.max(x0 + r - x, x - x1 + r, 0), ey = Math.max(y0 + r - y, y - y1 + r, 0); if (r && Math.hypot(ex, ey) > r + 0.35) continue; const borde = x === x0 || x === x1 || y === y0 || y === y1 || (r > 1 && Math.hypot(ex, ey) > r - 0.75);
    if (borde && o.filo !== false) { R.pset(x, y, P[0]); continue; } const i = (x - x0) / w, j = (y - y0) / a; let v = (o.tono ?? 2.9) + (o.cil === 'h' ? 1.7 * Math.cos((j - 0.28) * 3.6) - 0.6 : o.cil === 'v' ? 1.7 * Math.cos((i - 0.3) * 3.6) - 0.6 : 0.9 - j * 1.9 - i * 0.3);
    if (y === y0 + 1 && !o.cil) v += 1; if (o.roce) { const n = m_vn(x * 0.5, y * 0.9, o.roce); if (n > 0.8) v -= 1.1; else if (n < 0.14) v += 0.8; } R.pset(x, y, m_ra(P, v, x, y, 0.5)); }
}

// m_volante: la rueda de hierro del motor: canto, cinco radios curvos y cubo rojo; ang, el giro; rap 0–1: los radios se emborronan
function m_volante(R, cx, cy, r, ang, rap = 0) {
  const H = m_P('#24242e', '#444654', '#6e7282', '#a0a6b4', '#d4dae0'), RJ = m_P('#5a1418', '#a82a2a', '#e8604a');
  for (let j = -Math.ceil(r); j <= r; j++) for (let i = -Math.ceil(r); i <= r; i++) { const d = Math.hypot(i, j) / r; if (d > 1.02) continue; const X = Math.round(cx + i), Y = Math.round(cy + j), a = Math.atan2(j, i), lu = (-i - j) / r;
    if (d > 1 - 1.1 / r) R.pset(X, Y, m_K); else if (d > 0.76) { const m = Math.floor((a - ang) * r * 0.32) % 3 === 0 && r > 12 ? -0.8 : 0; R.pset(X, Y, m_ra(H, 2.5 + lu * 1.2 + (d > 0.9 ? 0.8 : 0) + m, X, Y, 0.5)); } else if (d > 0.76 - 1.1 / r) R.pset(X, Y, m_K);
    else if (d < 0.24) R.pset(X, Y, d > 0.24 - 1 / r ? m_K : m_ra(RJ, 1.1 + lu * 3, X, Y, 0.4)); else { const q = (((a - ang + d * 0.7) / 6.283 * 5) % 1 + 1) % 1, an = Math.abs(q - 0.5) * 6.283 / 5 * d * r; if (rap > 0.4) { if (z_bay(X, Y) < 0.4) R.pset(X, Y, H[q > 0.5 ? 2 : 1]); } else if (an < Math.max(1, r * 0.085)) R.pset(X, Y, H[an < r * 0.04 ? 3 : 2]); else if (an < Math.max(1, r * 0.085) + 1 && r > 12) R.pset(X, Y, m_K); } }
}

// m_llanta: una rueda de goma con su llanta (P) y sus tuercas; ang, el giro
function m_llanta(R, cx, cy, r, ang, P = m_P('#5a4a3a', '#b8a888', '#e8dcc0'), o = {}) {
  const G = m_P('#141018', '#26242e', '#3c3a46', '#585664');
  for (let j = -Math.ceil(r); j <= r; j++) for (let i = -Math.ceil(r); i <= r; i++) { const d = Math.hypot(i, j) / r; if (d > 1.02) continue; const X = Math.round(cx + i), Y = Math.round(cy + j), a = Math.atan2(j, i), lu = (-i - j) / r, q = o.r ?? 0.52;
    if (d > q + 0.06) { const ta = d > 0.86 && Math.floor((a - ang) * r * 0.55) % 2 === 0; R.pset(X, Y, d > 1 - 0.9 / r ? G[0] : m_ra(G, 1.2 + lu * 0.8 + (Math.abs(d - 0.74) < 0.05 ? 0.9 : 0) - (ta ? 1 : 0), X, Y, 0.4)); } else if (d > q - 0.05) R.pset(X, Y, m_K); else { const tu = Math.abs(d - q * 0.58) < 0.09 && Math.cos((a - ang) * 5) > 0.72; R.pset(X, Y, d < 0.13 ? P[0] : tu ? P[0] : m_ra(P, 1.1 + lu * 1.6, X, Y, 0.4)); } }
}

// m_curva: una curva suave por los puntos pts, con n pasos por tramo; m_manguera: LA MANGUERA AZUL gruesa por esos puntos, con sus anillos de refuerzo, luz y sombra. g: medio grosor; o.pulso: el agua que empuja por dentro (bultos que corren con t); o.contra: luz de atrás en el canto de arriba
const m_curva = (pts, n = 24) => { const S = []; for (let k = 0; k < pts.length - 1; k++) { const a = pts[Math.max(0, k - 1)], b = pts[k], c = pts[k + 1], d = pts[Math.min(pts.length - 1, k + 2)]; for (let i = 0; i < n; i++) { const u = i / n, u2 = u * u, u3 = u2 * u; S.push([0, 1].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * u + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * u3))); } } S.push(pts[pts.length - 1]); return S; };

function m_manguera(R, pts, g, t = 0, o = {}) {
  const S = m_curva(pts, Math.max(14, Math.round(g * 6))), P = o.P ?? m_AZ, N = S.length, L = [0]; for (let k = 1; k < N; k++) L.push(L[k - 1] + Math.hypot(S[k][0] - S[k - 1][0], S[k][1] - S[k - 1][1]));
  const G = (l) => g * (o.pulso ? 1 + o.pulso * 0.16 * Math.max(0, Math.sin(l * 0.16 / Math.max(1, g / 4) - t * 9)) : 1);
  if (o.filo !== false) for (let k = 0; k < N; k++) R.disco(Math.round(S[k][0]), Math.round(S[k][1]), Math.round(G(L[k]) + 0.8), m_K);
  const paso = o.paso ?? Math.max(3, g * 0.9);
  for (let k = 0; k < N - 1; k++) { const [ax, ay] = S[k], [bx, by] = S[k + 1], d = L[k + 1] - L[k], nq = Math.max(1, Math.ceil(d / 0.4)), dx = (bx - ax) / (d || 1), dy = (by - ay) / (d || 1); let nx = -dy, ny = dx; if (ny > 0 || (ny === 0 && nx > 0)) { nx = -nx; ny = -ny; }   // la normal, hacia arriba
    for (let q = 0; q < nq; q++) { const f = q / nq, l = L[k] + d * f, gg = G(l), fr = (l % paso) / paso; for (let i = -gg; i <= gg; i += 0.5) { const u = i / Math.max(0.6, gg), X = Math.round(ax + (bx - ax) * f + nx * i), Y = Math.round(ay + (by - ay) * f + ny * i); let v = 2.6 + 1.9 * Math.cos((u - 0.42) * 2.1) - 0.9; if (g >= 1.6) { if (fr < 1.1 / paso) v -= 1.5; else if (fr < 2.1 / paso) v += 0.6; } if (o.contra && u > 0.8) v += 1.6 * o.contra; R.pset(X, Y, m_ra(P, v, X, Y, 0.4)); } } }
  return S;
}

// m_motor: LA BOMBA, SIEMPRE ESTA: el motor verde con su volante, el depósito, el escape con tapita, el caracol de hierro de la bomba (por donde sale la manguera) y la palanca roja, sobre un remolque de dos ruedas. (X, S): el origen
//   (la boca de la manguera queda a la izquierda) y el suelo; s: el tamaño (1 = 50 × 42 px). o: { marcha 0–1: vibra, gira el volante y echa humo; palanca 0–1: de arriba a abajo; espalda: sin sombra }. Devuelve { boca, volante, escape, palanca, asiento, caja }
function m_motor(R, X, S, s, t, o = {}) {
  const ma = o.marcha ?? 0, vb = ma > 0 ? Math.round(Math.sin(t * 34) * Math.min(1, ma) * 0.75 * Math.max(1, s * 0.6)) : 0, U = (u) => Math.round(X + u * s), V = (v) => Math.round(S - v * s) + vb, W = (v) => Math.round(S - v * s), gr = s > 1.8, L = (a, b, c, d, w, col) => { for (let i = 0; i < w; i++) R.linea(a, b + i, c, d + i, col); };
  const YE = m_P('#3a2a10', '#8a641c', '#c89a2c', '#ecc650', '#f8e490', '#fff4c0'), RJ = m_P('#3a0e14', '#7a1a20', '#b8302c', '#e05a44', '#f49a7c', '#ffd0b8'), HI = m_P('#14141c', '#2c2e3a', '#4a4e5e', '#6e7486', '#989eae', '#c8ccd6');
  if (!o.sinSombra) m_sombra(R, U(21), S, 25 * s, Math.max(1, 2.2 * s), 0.46);
  // el remolque: la rueda de atrás, el larguero, el enganche con su apoyo y la pata
  m_llanta(R, U(25), W(6.5), 5.6 * s, 0.4, m_P('#2a2028', '#5a4a48', '#7a6a60'));
  L(U(-5), W(4), U(3), W(11), Math.max(1, Math.round(1.6 * s)), HI[1]); if (gr) R.linea(U(-5), W(4), U(3), W(11), HI[4]); R.disco(U(-5.5), W(3.2), Math.max(1, Math.round(1.3 * s)), HI[0]); if (gr) { R.disco(U(-5.5), W(3.2), Math.round(0.9 * s), HI[3]); R.disco(U(-5.5), W(3.2), Math.round(0.4 * s), HI[0]); }
  m_chapa(R, U(-3.2), W(7), U(-2), W(0.6), HI, { cil: 'v', r: 0 }); m_chapa(R, U(-4.4), W(1), U(-0.8), W(0), HI, { r: 0 }); m_chapa(R, U(43), W(10), U(44.4), W(0), HI, { cil: 'v', r: 0 }); m_chapa(R, U(41.6), W(1), U(45.8), W(0), HI, { r: 0 });
  m_chapa(R, U(1), W(12.8), U(47), W(9.8), YE, { r: 0, roce: 7 }); if (gr) for (let k = 0; k < 9; k++) { R.pset(U(4 + k * 5), W(11.3), YE[0]); R.pset(U(4 + k * 5) + 1, W(11.3), YE[4]); }
  // el escape: sube del motor por detrás, con su silenciador y la tapita que da golpes
  m_chapa(R, U(29.6), V(34), U(31.4), V(26), HI, { cil: 'v', r: 0 }); m_chapa(R, U(28.4), V(41), U(32.6), V(33), HI, { cil: 'v', r: gr ? 2 : 1 }); m_chapa(R, U(29.8), V(45), U(31.2), V(40.6), HI, { cil: 'v', r: 0 }); if (gr) for (let k = 0; k < 4; k++) R.linea(U(28.9), V(39.4 - k * 1.5), U(31.9), V(39.4 - k * 1.5), HI[k % 2 ? 1 : 0]);
  { const ab = ma > 0 ? 0.5 + 0.5 * Math.sin(t * 26) : Math.max(0, Math.sin(t * 0.9) - 0.93) * 6, a = -ab * 0.9; L(U(29.4), V(45.6), Math.round(U(29.4) + Math.cos(a) * 2.6 * s), Math.round(V(45.6) + Math.sin(a) * 2.6 * s), Math.max(1, Math.round(s * 0.5)), HI[gr ? 1 : 0]); }
  // el bloque verde, con las aletas del cilindro, el depósito y la rejilla
  m_chapa(R, U(16), V(27), U(36), V(12.4), m_VE, { r: gr ? 2 : 1, roce: 11, tono: 2.9 });
  m_chapa(R, U(18), V(32), U(33.4), V(26.4), HI, { r: 0, tono: 3.2 }); for (let k = 0; k < 7; k++) { const x = U(19.4 + k * 2); R.rect(x, V(31.4), x + (gr ? 1 : 0), V(27), HI[0]); if (gr) R.rect(x + 2, V(31.4), x + 2, V(27), HI[5]); }
  m_chapa(R, U(16.6), V(38), U(28), V(31.6), m_VE, { cil: 'h', r: Math.round(2 * s), tono: 3.3 }); m_chapa(R, U(20.4), V(39.4), U(23), V(37.6), YE, { r: 0 }); if (gr) { R.rect(U(18.6), V(36.4), U(26), V(36.2), m_VE[5]); for (const u of [18.4, 26]) R.rect(U(u), V(37.4), U(u), V(32), m_VE[1]); for (let k = 0; k < 5; k++) R.rect(U(27 + k * 1.5), V(22.4), U(27 + k * 1.5) + 1, V(16), k % 2 ? m_VE[1] : m_VE[0]); }
  if (gr) { for (const [u, v] of [[17.6, 25.6], [34.4, 25.6], [17.6, 13.8], [34.4, 13.8]]) { R.disco(U(u), V(v), 1, m_VE[0]); R.pset(U(u), V(v) - 1, m_VE[5]); }   // tornillos, el manómetro y su aguja, la placa
    const gx = U(21.4), gy = V(21.6), gR = Math.round(2.6 * s); R.disco(gx, gy, gR + 1, m_K); R.disco(gx, gy, gR, YE[2]); R.disco(gx, gy, gR - 1, hex('#f4f0e2')); for (let k = 0; k < 7; k++) { const a = -3.6 + k * 0.68; R.pset(Math.round(gx + Math.cos(a) * (gR - 2)), Math.round(gy + Math.sin(a) * (gR - 2)), k > 4 ? RJ[3] : HI[1]); } const a = -3.6 + ma * 3 + Math.sin(t * (ma > 0 ? 19 : 1.4)) * (ma > 0 ? 0.18 : 0.06); R.linea(gx, gy, Math.round(gx + Math.cos(a) * (gR - 2)), Math.round(gy + Math.sin(a) * (gR - 2)), RJ[2]); R.pset(gx - 1, gy - gR + 2, hex('#ffffff'));
    m_chapa(R, U(18), V(17.4), U(25), V(14.2), YE, { r: 0 }); R.disco(U(20), V(15.8), 2, m_VE[1]); for (let k = 0; k < 3; k++) R.rect(U(21.8), V(16.7) + k * 2, U(24 - k * 0.5), V(16.7) + k * 2, YE[1]); }
  // el caracol de hierro de la bomba, con su brida, sus tornillos y la boca de la manguera
  { const cx = U(9), cy = V(19.4), r = 6.8 * s; m_chapa(R, U(14), V(21.6), U(17), V(17), HI, { cil: 'h', r: 0 }); m_chapa(R, U(7), V(29), U(12), V(24), m_AZ, { cil: 'v', r: 0, tono: 2.2 }); m_chapa(R, U(5.8), V(30.4), U(13.2), V(28.4), HI, { r: 0 }); for (let j = -Math.ceil(r); j <= r; j++) for (let i = -Math.ceil(r); i <= r; i++) { const d = Math.hypot(i, j) / r, a = Math.atan2(j, i), q = d * (1 + 0.1 * Math.cos(a - 0.6)); if (q > 1) continue; const Xx = cx + i, Yy = Math.round(cy + j); let v = 2.7 + (-i - j) / r * 1.3; if (q > 1 - 1.1 / r) v = 0; else if (Math.abs(q - 0.7) < 0.7 / r) v = 0.8; else if (q < 0.34) v += q > 0.34 - 1.2 / r ? -2.4 : 0.6; else if (gr && Math.abs(q - 0.84) < 0.07 && Math.cos(a * 8) > 0.6) v = Math.cos(a * 8) > 0.86 ? 5 : 1; R.pset(Xx, Yy, m_ra(m_AZ, v * 0.86, Xx, Yy, 0.4)); }
    m_chapa(R, U(0), V(23.4), U(3.4), V(15.8), HI, { cil: 'h', r: 0 }); if (gr) { m_chapa(R, U(-0.8), V(24.4), U(0.6), V(14.8), HI, { r: 0, tono: 3.6 }); for (const v of [23.2, 16]) R.pset(U(0), V(v), HI[5]); } }
  // la rueda de delante, el guardabarros y el volante con su polea
  m_llanta(R, U(17), W(6), 6 * s, 0.2, YE.slice(1, 5)); if (gr) { for (let a = Math.PI * 1.08; a < Math.PI * 1.92; a += 0.02) for (let q = 0; q < 3; q++) R.pset(Math.round(U(17) + Math.cos(a) * (7 * s + q)), Math.round(W(6) + Math.sin(a) * (7 * s + q)), q === 0 ? m_VE[0] : q === 2 ? m_VE[4] : m_VE[2]); }
  m_chapa(R, U(35), V(21.6), U(40), V(18), HI, { cil: 'h', r: 0 }); m_volante(R, U(40), V(19.8), 8.6 * s, ma > 0 ? t * 9 * ma : Math.sin(t * 0.5) * 0.04, ma > 0.6 ? 1 : 0);
  // la palanca de arranque: un brazo de hierro con su puño rojo
  const p = o.palanca ?? 0, an = -2.0 + p * 1.75, px = U(33.4), py = V(14.6), pl = 14.5 * s, qx = Math.round(px + Math.cos(an) * pl), qy = Math.round(py + Math.sin(an) * pl), nn = Math.max(1, Math.round(s * 0.9));
  for (let i = 0; i <= pl; i++) { const x = px + Math.cos(an) * i, y = py + Math.sin(an) * i; for (let q = -1; q <= nn; q++) R.pset(Math.round(x + q * -Math.sin(an)), Math.round(y + q * Math.cos(an)), q === -1 || q === nn ? m_K : i > pl * 0.72 ? RJ[q === 0 ? 4 : 2] : HI[q === 0 ? 5 : 3]); } R.disco(qx, qy, Math.max(1, Math.round(1.5 * s)), RJ[0]); R.disco(qx, qy, Math.max(1, Math.round(1.1 * s)), RJ[3]); R.pset(qx - 1, qy - 1, RJ[5]); R.disco(px, py, Math.max(1, Math.round(1.2 * s)), m_K); R.pset(px, py, HI[5]);
  // el humo, si está en marcha; parada, una gota de aceite de vez en cuando
  if (ma > 0) for (let k = 0; k < 9; k++) { const u = (t * 0.8 + k / 9) % 1, r = (0.7 + u * 3.4) * s * 0.8, x = Math.round(U(30.5) + u * u * 16 * s * 0.5 + Math.sin(k * 2 + t * 2) * u * 4), y = Math.round(V(47) - u * 17 * s * 0.7); for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (Math.hypot(i, j) < r && z_bay(Math.round(x + i), Math.round(y + j)) < (1 - u) * 0.85) m_tin(R, Math.round(x + i), Math.round(y + j), hex(j < 0 ? '#c8bcb4' : '#7a6e74'), 0.6); }
  else { const u = (t % 3.4) / 0.5; if (u < 1) R.pset(U(24), Math.round(W(9) + (S - W(9)) * u * u), m_K); }
  return { boca: [U(-0.4), V(19.6)], volante: [U(40), V(19.8), Math.round(8.6 * s)], escape: [U(30.5), V(46)], palanca: [qx, qy], pivote: [px, py], manometro: [U(21.4), V(21.6)], caja: [U(-6), W(46), U(49), S] };
}

// m_caracol: EL CARACOL DEL ESTANQUE, SIEMPRE ESTE: concha ámbar en espiral con la luz de atrás en el canto, cuerpo claro que se estira a oleadas y dos cuernos con los ojos en la punta. (x, y): el suelo bajo el centro del cuerpo. o: { s: 1 = concha de 14 px y
//   cuerpo de 28; 2, 3…: a píxeles gordos; menos de 0,75, el diminuto de 13 px para verlo de lejos; dir (1); anda (true: avanza a oleadas); esconde 0–1: mete los cuernos y la cabeza; luz 0–1: el resplandor que lo rodea }. Devuelve { cabeza, concha }
const m_CONCHA = ['....RRRRRR....', '..RReeddccRR..', '.Reeddddcccbk.', '.kedkkkkkccbk.', 'keddkcccbkcbbk', 'kedkceedcbkcbk', 'kddkcekkcbkcbk', 'kdckcdkccbkbak', 'kcckccbbbkcbak', 'kbcckbbbkccaak', '.kbbckkkccbak.', '.kabbbcccbaak.', '..kkkkkkkkkk..'];

const m_CONCHITA = ['..kRRRk......', '.kReddck..K.K', 'kRedkkdck.W.W', 'kedkdckbk.WW.', 'kddkckcbkkvWk', 'kcdckkcbkvWWk', '.kccccbkvWWk.', 'kkkkkkkkvWk..', 'kvvvvvvvWWk..', 'kkkkkkkkkkk..'];

export function m_caracol(R, x, y, t, o = {}) {
  const s = o.s ?? 1, d = o.dir ?? 1, es = o.esconde ?? 0, on = o.anda === false ? 0 : Math.sin(t * 2.6), q = Math.max(1, Math.round(s)), D = { k: '#3a160c', K: '#2a1a24', a: '#8a4412', b: '#c06a18', c: '#ee9c26', d: '#ffc84a', e: '#fff0a8', R: '#fff6d8', W: '#f4dcc0', w: '#c89c84', v: '#fff8ea', u: '#8a5c50' }, X = Math.round(x), Y = Math.round(y);
  const P = (i, j, c) => { for (let a = 0; a < q; a++) for (let b = 0; b < q; b++) R.pset(X + (d > 0 ? i * q + a : -i * q - a), Y + j * q + b, typeof c === 'string' ? hex(D[c]) : c); };
  if (o.luz) { const r = (s < 0.75 ? 12 : 20) * q; for (let j = -r; j <= r; j++) for (let i = -r * 1.25; i <= r * 1.25; i++) { const l = Math.hypot(i / 1.25, j) / r, xx = Math.round(X + i), yy = Math.round(Y - (s < 0.75 ? 5 : 8) * q + j); if (l < 1 && yy <= Y) m_tin(R, xx, yy, hex('#fff2b8'), o.luz * (1 - l) * 0.55 * (z_bay(xx, yy) < 1.15 - l ? 1 : 0.3)); } }
  if (s < 0.75) { const T = Math.floor(t * 1.4) % 2 && on ? 1 : 0; m_CONCHITA.forEach((f, j) => { for (let i = 0; i < 13; i++) if (f[i] !== '.' && !(es > 0.5 && i > 8 && j < 3) && !(T && i === 0 && j > 6)) P(i - 6 + (T && j < 7 && i < 9 ? 1 : 0), j - 9, f[i]); }); return { cabeza: [X + 5 * d, Y - 6], concha: [X - 2 * d, Y - 5] }; }
  // el pie: del rabo, fino, a la cabeza, que se levanta; el filo oscuro lo recorta y las oleadas de luz lo recorren por abajo
  const lar = 1 + on * 0.045, cola = Math.round(-14 * lar), pun = Math.round((14 - es * 3) * lar), alto = (i) => (i < -6 ? 1 + (i - cola) / Math.max(1, -6 - cola) * 2.4 : i > 7 ? 3.6 + Math.min(1, (i - 7) / 3) * (5 - es * 2) : 3.6);
  for (let i = cola; i <= pun; i++) { const a = Math.round(alto(i)), b = i > 9 ? Math.round(Math.pow((i - 9) / Math.max(1, pun - 9), 1.6) * (4 - es)) : 0; for (let j = b; j <= a; j++) P(i, -j, j === a || i === pun || i === cola || (b > 0 && j === b) ? 'k' : j >= a - 1 ? 'v' : j === 0 ? (Math.sin(i * 1.1 - t * 6) > 0.2 ? 'W' : 'u') : j === 1 ? (Math.sin(i * 1.1 - t * 6 + 0.8) > 0.4 ? 'v' : 'w') : (i * 3 + j * 5) % 7 === 0 ? 'w' : 'W'); }
  P(pun - 2, -5 + Math.round(es), 'K');   // la boca
  // los cuernos, que se mueven cada uno por su lado
  for (const [bx, le, fa] of [[pun - 1, 7, 0], [pun - 4, 6, 1.9]]) { const l = Math.round(le * (1 - es * 0.85)), inc = 0.32 + Math.sin(t * 1.5 + fa) * 0.16; for (let i = 1; i <= l; i++) { const xx = Math.round(bx + i * inc); P(xx, -9 + Math.round(es * 2) - i, 'W'); P(xx + 1, -9 + Math.round(es * 2) - i, 'k'); } const ex = Math.round(bx + l * inc); for (const [a, b] of [[0, 0], [1, 0], [0, -1], [1, -1]]) P(ex + a, -10 + Math.round(es * 2) - l + b, 'K'); P(ex, -11 + Math.round(es * 2) - l, 'v'); }
  // la concha, que cabecea un poco al avanzar
  const by = on > 0.5 ? -1 : 0; m_CONCHA.forEach((f, j) => { for (let i = 0; i < 14; i++) if (f[i] !== '.') P(i - 10, j - 15 + by, f[i]); }); if (Math.sin(t * 1.1) > 0.2) { P(-6, -12 + by, hex('#ffffff')); P(-7, -11 + by, hex('#ffffff')); }
  return { cabeza: [X + pun * q * d, Y - 7 * q], concha: [X - 3 * q * d, Y - 9 * q] };
}

// el borde de delante de la poza (fila donde empieza la arena) y la línea de agua de la pared
const m_GF = Array.from({ length: 320 }, (_, x) => { const u = Math.max(-1, Math.min(1, (x - 160) / 126)); return x < 34 || x > 286 ? 0 : Math.round(112 + 32 * Math.pow(1 - Math.pow(Math.abs(u), 3.4), 0.62) + (Math.abs(u) < 0.93 ? Math.sin(x * 0.09) * 0.9 : 0)); });

const m_GFRANJAS = [[30, 6], [58, 8], [84, 6]], m_GMANCHAS = [[96, 11, 0, 104, 1], [150, 7, 0, 92, 0.85], [250, 12, 0, 106, 1], [118, 3, 20, 78, 0.6], [272, 4, 30, 90, 0.55]];

function m_rocaGFijo(R) {
  const curva = (x) => Math.pow(Math.abs(x - 168) / 160, 2) * 10;
  // la pared: arriba, la sombra de la visera; abajo, a pleno sol; los lados se vienen hacia nosotros
  const visera = (x) => 21 + 13 * Math.pow(Math.abs(x - 190) / 150, 1.6) + (m_vn(x * 0.07, 1, 61) - 0.5) * 7;
  m_muro(R, 0, 0, 319, 128, { sem: 631, curva, franjas: m_GFRANJAS, manchas: m_GMANCHAS, tono: 5.15, luz: (x, y) => { const q = y - visera(x); return (q < 0 ? -2.5 : q < 1.6 ? 0.9 : 0.25) + (x - 160) / 160 * -0.5 - Math.pow(Math.abs(x - 160) / 160, 3) * 0.8 - m_tr(y, 96, 113) * 1.3; } });
  // la losa lisa y oscura donde está tallado el símbolo
  for (let y = 42; y <= 84; y++) for (let x = 186; x <= 227; x++) { const i = (x - 206) / 19.5, j = (y - 63) / 20, a = Math.atan2(j, i), d = Math.pow(Math.pow(Math.abs(i), 3) + Math.pow(Math.abs(j), 3), 1 / 3) / (0.93 + 0.07 * Math.sin(a * 5 + 1)); if (d > 1) continue; let v = 2.6 - j * 0.5 - i * 0.4 + (m_vn(x * 0.16, y * 0.5, 64) - 0.5) * 1.3; if (d > 0.93) v = j < 0 || i < 0 ? 5.8 : 0.4; R.pset(x, y, m_ra(m_RO, v, x, y, 0.5)); }
  simbolo(R, 206, 62, 1.5, 0);
  // los nidos de golondrina bajo la visera y los helechos que cuelgan donde rezuma el agua
  for (const [x, y] of [[126, 25], [133, 24], [139, 26], [132, 29]]) { R.disco(x, y, 3, m_RO[0]); R.disco(x, y - 1, 2, hex('#a87a54')); R.pset(x - 1, y - 2, hex('#d4a87c')); R.pset(x, y + 1, m_K); R.pset(x + 1, y + 1, m_K); }
  for (let k = 0; k < 46; k++) { const gx = [92, 100, 148, 153, 246, 254, 180, 66][k % 8] + (h(k, 1, 65) - 0.5) * 18, gy = 90 + (h(k, 2, 65) - 0.4) * 14, L = 3 + h(k, 3, 65) * 7; for (let i = 0; i < L; i++) R.pset(Math.round(gx + Math.sin(i * 0.5 + k) * 1.4 + (k % 2 ? i * 0.3 : -i * 0.3)), Math.round(gy + i), m_HO[Math.min(5, 1 + (k % 3) + (i > L - 2 ? 1 : 0))]); }
  // las orillas de los lados y la arena de delante
  m_arenal(R, 0, (x) => (m_GF[x] ? m_GF[x] : x < 160 ? 116 + (x - 34) * -0.05 + Math.sin(x * 0.3) * 1.2 : 114 + Math.sin(x * 0.4) * 1.5), 319, 179, 66, { hor: 108, tono: 5.3, luz: (x, y) => -m_tr(Math.hypot((x - 30) / 62, (y - 134) / 11), 1.3, 0.6) * 1.9 - (x > 296 ? 0.7 : 0) });
  // la hierba de la orilla izquierda, a la sombra de los álamos
  for (let k = 0; k < 340; k++) { const x = Math.round(h(k, 1, 67) * 60 - 2), y = Math.round(118 + h(k, 2, 67) * 24 - (x > 40 ? 0 : 0)); if (m_GF[Math.max(0, x)] && y < m_GF[x] + 1) continue; if (h(k, 3, 67) < (y - 116) / 34) continue; R.linea(x, y, x + (k % 3) - 1, y - 2 - (k % 3), m_JU[k % 4]); }
  // el borde mojado de la arena, con su filo de barro
  for (let x = 34; x <= 286; x++) { const y = m_GF[x]; if (!y) continue; for (let i = 0; i < 5; i++) { const p = R.pget(x, y + i); R.pset(x, y + i, i === 0 ? hex('#5a3a28') : z_mez(p, hex('#6a4226'), [0, 0.62, 0.5, 0.34, 0.16][i])); } if (h(x, 3, 68) < 0.12) R.pset(x, y + 2, hex('#e8d8b8')); }
  // las piedras rojas: el derrubio al pie de la pared, los cantos de la orilla y los dos grandes de la derecha
  for (let k = 0; k < 30; k++) { const x = 38 + k * 8.4 + (h(k, 1, 69) - 0.5) * 7, r = 2.5 + h(k, 2, 69) * 5; m_piedra(R, x, 113 - r * 0.4, r * 1.35, r, k + 2, h(k, 3, 69) < 0.25 ? m_CR : m_RO, { musgo: h(k, 4, 69) < 0.5, corta: 114 }); }
  for (const [x, y, a, b, k] of [[306, 116, 17, 11, 3], [291, 122, 9, 6, 7], [313, 128, 10, 6, 5]]) { m_sombra(R, x + 3, y + b, a, 3, 0.4); m_piedra(R, x, y, a, b, k, m_RO, { musgo: k === 7 }); }
  for (const [x, y, a, b, k] of [[52, 146, 5, 3, 4], [178, 148, 4, 2.4, 1], [214, 146, 6, 3.6, 9], [102, 150, 3, 2, 6], [288, 142, 6, 4, 8]]) { m_sombra(R, x + 1, y + b, a, 1, 0.36); m_piedra(R, x, y, a, b, k); }
  // las huellas de botas que van y vienen, y la sombra moteada de los álamos en la arena
  for (let k = 0; k < 15; k++) { const x = 66 + k * 10 + (k % 2) * 2, y = 164 + Math.round(Math.sin(k * 0.7) * 3) + (k % 2) * 3; R.rect(x, y, x + 3, y, m_AR[2]); R.pset(x + 1, y + 1, m_AR[6]); R.pset(x + 5, y, m_AR[2]); }
  // los álamos: los troncos y las copas
  m_tronco(R, 20, 132, 58, 4, 2.4, 1, 1); m_tronco(R, 39, 127, 62, 3, 1.8, 2, -1); for (const [a, b, c, d] of [[21, 84, 11, 66], [20, 78, 31, 60], [38, 86, 48, 70], [38, 80, 30, 64]]) { R.linea(a, b, c, d, hex('#5e4a3c')); R.linea(a + 1, b, c + 1, d, hex('#a8947a')); }
  for (const c of m_GCOPAS) m_copa(R, ...c);
}

const m_GCOPAS = [[4, 72, 15, 11, 85], [12, 50, 23, 19, 82, 34], [54, 70, 12, 9, 84, 14], [41, 57, 19, 16, 81], [28, 38, 19, 12, 83, 22]];

// m_agua: el agua de la poza en el fotograma: el reflejo ondulado de lo que hay encima de la línea lin (su claridad, pasada a verde azulado, y un poco de su color), más claro y transparente hacia la orilla; franjas de luz que corren.
//   lin: la línea de agua (o una por columna); borde[x]: la fila donde acaba; o.k: cuánto se aplasta el reflejo; o.am: las ondas; o.prof: las filas de la línea a la orilla (32); o.tinta: cuánto color propio guarda el reflejo (0,24)
const m_lum = (c) => ((c & 255) * 0.32 + ((c >> 8) & 255) * 0.54 + ((c >> 16) & 255) * 0.14) / 255;

function m_agua(R, b, t, x0, x1, lin0, borde, o = {}) {
  const k = o.k ?? 1.7, am = o.am ?? 1, pr = o.prof ?? 32, ti = o.tinta ?? 0.24;
  for (let x = x0; x <= x1; x++) { const yb = borde[x], lin = typeof lin0 === 'number' ? lin0 : lin0[x]; if (!yb) continue; for (let y = lin; y < yb; y++) {
    const z = (y - lin) / pr, w = Math.sin(y * 1.15 - t * 1.5 + Math.sin(x * 0.03 + t * 0.4) * 2) * (0.5 + z * 1.7) * am, sx = Math.max(0, Math.min(319, Math.round(x + w))), sy = Math.max(0, Math.round(lin - 2 - (y - lin) * k + Math.sin(x * 0.07 + t * 0.9 + y) * 0.7)), re = b[sy * 320 + sx], f = 1 - m_tr(yb - y, 0, pr * 0.45);
    const lu = Math.sin(x * 0.05 + y * 0.42 - t * 0.55 + Math.sin(y * 0.3 + t * 0.3) * 1.6) + Math.sin(x * 0.021 - y * 0.8 + t * 0.35) * 0.7, v = 0.3 + m_lum(re) * 6.2 + f * 2.2 + (lu > 1.25 ? 1.2 : lu < -1.2 ? -0.7 : 0); let c = z_mez(m_ra(m_AG, v, x, y, 0.6), re, ti * (1 - f * 0.8)); if (y < lin + 2) c = z_mez(c, m_AG[0], 0.6);
    if (lu > 1.52 && Math.sin(x * 0.7 + y * 3 + t * 2) > -0.3) c = z_mez(c, m_AG[7], 0.65); if (yb - y === 1 && Math.sin(x * 0.2 + t * 1.3) > -0.3) c = m_AG[8]; R.pset(x, y, c);
  } }
}

// m_causticas: la luz que el agua manda a la pared, una red temblorosa entre y0 e y1, más viva abajo; esc: el tamaño de la malla
function m_causticas(R, t, x0, x1, y0, y1, f = 0.4, esc = 1) { for (let y = y0; y <= y1; y++) { const g0 = m_tr(y, y0, y1); for (let x = x0; x <= x1; x++) { const X = x / esc, Y = y / esc, a = Math.sin(X * 0.31 + Math.sin(Y * 0.5 + t * 1.1) * 1.3 + t * 0.6), b = Math.sin(X * 0.23 - Y * 0.62 - t * 0.8 + Math.sin(X * 0.15 - t * 0.7) * 1.3), q = 1 - Math.abs(a + b) * 1.25; if (q <= 0.1) continue; const g = q * f * g0 * (0.6 + 0.4 * Math.sin(x * 0.03 - t * 0.5)); if (g > 0.07) m_tin(R, x, y, hex('#ffeeb8'), Math.min(0.55, g)); } } }

function m_rocaG(R, t, o) {
  const b = m_fijo(R, 'rocaG', () => m_rocaGFijo(R));
  m_causticas(R, t, 60, 290, 84, 111, 0.62);
  m_agua(R, b, t, 34, 286, 112, m_GF);
  // las gotas que escurren por las manchas y los aros que dejan al caer
  for (const [x, per, fa] of [[97, 3.1, 0], [151, 4.3, 1.4], [249, 3.7, 2.2], [256, 5.2, 0.6]]) { const T = (t + fa) % per, y = 88 + T * T * 60; if (y < 114) { R.pset(x, Math.round(y), hex('#e4fbff')); R.pset(x, Math.round(y) - 1, m_AG[6]); } const u = (T - 0.66) / 1.7; if (u > 0 && u < 1) { m_aro(R, x, 118, 2 + u * 13, 1 - u); if (u > 0.2) m_aro(R, x, 118, u * 8, 0.8 - u); } }
  // zapateros, un pez que asoma y la rana del borde
  for (let k = 0; k < 4; k++) { const T = t * 0.7 + k * 1.7, n = Math.floor(T), u = m_su(m_tr(T - n, 0.7, 1)), p = (q) => 100 + h(q, k, 70) * 120, x = Math.round(p(n) + (p(n + 1) - p(n)) * u * 0.25), y = 124 + k * 4; R.pset(x, y, m_K); R.pset(x - 2, y + 1, m_AG[8]); R.pset(x + 2, y + 1, m_AG[8]); R.pset(x - 1, y, m_K); }
  { const T = (t + 2) % 6.5, u = (T - 4) / 2; if (u > 0 && u < 1) { m_aro(R, 128, 133, 1 + u * 16, 1 - u, m_AG[8]); m_aro(R, 128, 133, u * 9, 1 - u); if (u < 0.16) { R.rect(126, 130, 130, 131, hex('#c8d8c0')); R.pset(131, 129, hex('#8aa89a')); } } }
  const l = o.luz ?? 0; if (l > 0) { for (let j = -32; j <= 32; j++) for (let i = -32; i <= 32; i++) { const d = Math.hypot(i, j) / 32; if (d < 1 && z_bay(206 + i, 62 + j) < (1 - d) * 1.3) m_tin(R, 206 + i, 62 + j, C.luz, l * (1 - d) * 0.4); } simbolo(R, 206, 62, 1.5, t, { luz: l }); }
  for (let k = 0; k < m_GCOPAS.length; k++) { const [x, y, a, c] = m_GCOPAS[k]; m_hojas(R, x, y, a, c, t, 90 + k, 46); }
  m_junco(R, 48, 134, 9, 27, t, 1); m_junco(R, 62, 141, 8, 22, t, 2); m_junco(R, 38, 126, 6, 21, t, 3); m_junco(R, 270, 136, 9, 25, t, 4); m_junco(R, 282, 129, 6, 20, t, 5);
  for (let k = 0; k < 14; k++) { const x = 66 + h(k, 1, 71) * 10 + (k > 6 ? 184 : 0), y = 139 + (k % 4); R.rect(Math.round(x), y, Math.round(x) + 1, y, m_HO[3 + k % 3]); }   // los berros
  m_lagartija(R, t, 172, 98, 1.5); m_golondrina(R, t, 150, 44, 92, 9, 0.75, 1); m_golondrina(R, t, 170, 36, 80, 12, -0.62, 2.4); m_golondrina(R, t, 120, 60, 60, 8, 0.9, 4);
  m_libelula(R, t, 104, 120, 1); m_libelula(R, t, 172, 124, 2, { ax: 40 }); m_pelusas(R, t, 16, 30, 30, 320, 160, 73); m_mariposa(R, t, 84, 152, 1);
  m_salvia(R, 305, 150, 9, t, 1); m_salvia(R, 12, 152, 8, t, 2); m_hierba(R, 172, 152, 6, t, 1); m_hierba(R, 116, 151, 7, t, 3); m_hierba(R, 292, 160, 8, t, 5); m_hierba(R, 28, 162, 7, t, 6);
  const g = { suelo: 160, libre: [40, 210], agua: { x0: 34, x1: 286, y0: 112, y1: 144 }, simbolo: [206, 62], borde: 146 };
  if (o.bomba !== false) { { const S = m_manguera(R, [[222, 147], [214, 152], [205, 151], [196, 146], [187, 141], [178, 138]], 1.6, t); for (const [x, y] of S) if (y < 144) for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (h(Math.round(x + i), Math.round(y + j), 74) < 0.55 + (144 - y) * 0.08) m_tin(R, Math.round(x + i), Math.round(y + j), m_AG[3], 0.5 + (144 - y) * 0.07); } m_aro(R, 191, 142, 4 + Math.sin(t * 2) * 0.8, 0.9); m_aro(R, 191, 142, 8 + Math.sin(t * 2 - 1), 0.5); const m = m_motor(R, 230, 158, 0.9, t, { marcha: o.marcha, palanca: o.palanca }); m_manguera(R, [m.boca, [m.boca[0] - 4, m.boca[1] + 1], [225, 147], [221, 147]], 1.6, t); Object.assign(g, { bomba: m.caja, palanca: m.palanca, boca: m.boca, volante: m.volante, manguera: [[214, 152], [192, 143]] }); }
  if (o.caracol != null) { const u = Math.max(0, Math.min(1, o.caracol)), [x0, y0, x1, y1] = o.caracolEn ?? [176, 167, 202, 166], x = Math.round(lerp(x0, x1, u)), y = Math.round(lerp(y0, y1, u)); for (let i = x0 - 4; i < x - 4; i++) m_tin(R, i, y, hex('#ffffff'), 0.55 + 0.4 * Math.sin(i * 0.8 - t * 3)); m_sombra(R, x, y, 6, 1, 0.4); g.caracol = m_caracol(R, x, y, t, { s: 0.5, luz: 1 }).concha; }
  return g;
}

// por delante: los juncos grandes de las dos esquinas
function m_rocaGD(R, t) { m_junco(R, 10, 184, 9, 56, t, 11, 2); m_junco(R, 310, 184, 7, 46, t, 12, 2); m_hierba(R, 34, 179, 9, t, 2); m_hierba(R, 288, 179, 8, t, 4); }

// el contrapicado: las capas se cierran en arco hacia lo alto, la visera hace sombra arriba y el agua manda su luz desde abajo
const m_CF = Array.from({ length: 320 }, (_, x) => (x < 100 ? 0 : Math.min(180, Math.round(153 + Math.pow(Math.max(0, x - 100), 0.8) * 1.15 + Math.sin(x * 0.12) * 1.2))));

function m_rocaCFijo(R) {
  const curva = (x, y) => Math.pow((x - 176) / 160, 2) * (46 - y * 0.2), vis = (x) => 20 - 15 * Math.pow((x - 160) / 160, 2) + (m_vn(x * 0.06, 2, 91) - 0.5) * 9 + (m_vn(x * 0.25, 2, 92) - 0.5) * 3;
  m_muro(R, 0, 0, 319, 179, { esc: 1.9, sem: 632, curva, franjas: [[52, 9], [116, 12]], manchas: [[118, 13, 0, 150, 1], [96, 5, 20, 120, 0.7], [272, 15, 0, 150, 1], [150, 6, 10, 90, 0.7]], tono: 5, luz: (x, y) => { const q = y - vis(x); return (q < 0 ? -3.4 : q < 1.8 ? 0.6 : 0.2 + m_tr(q, 0, 14) * 0.25) - Math.pow(Math.abs(x - 190) / 190, 2) * 1.2 - m_tr(y, 118, 160) * 1.1; } });
  // la visera: el canto de la roca de arriba, a contraluz, con sus dientes, y las raíces y hojas que cuelgan de ella
  for (let x = 0; x < 320; x++) { const v = Math.round(vis(x)); for (let y = 0; y < v; y++) if (y > v - 3) m_tin(R, x, y, m_RO[0], 0.6); }
  // la losa del símbolo: lisa y oscura, con el canto roto que coge la luz por arriba y un desconchón
  for (let y = 26; y <= 106; y++) for (let x = 164; x <= 249; x++) { const i = (x - 206) / 40, j = (y - 66) / 38, a = Math.atan2(j, i), d = Math.pow(Math.pow(Math.abs(i), 3.4) + Math.pow(Math.abs(j), 3.4), 1 / 3.4) / (0.92 + 0.05 * Math.sin(a * 5 + 1) + 0.04 * Math.sin(a * 11)); if (d > 1.03) continue; if (d > 1) { R.pset(x, y, m_RO[j > 0 ? 0 : 1]); continue; }
    let v = 2.5 - j * 0.7 - i * 0.4 + (m_vn(x * 0.09, y * 0.4, 94) - 0.5) * 1.5 + (m_vn(x * 0.4, y * 0.4, 95) - 0.5) * 0.7; const gr = Math.abs(i * 0.9 + j * 0.35 + 0.55 + (m_vn(y * 0.2, 1, 96) - 0.5) * 0.3); if (gr < 0.022) v -= 2; else if (gr < 0.05) v += 0.9; if (d > 0.955) v = j < -0.3 || i < -0.4 ? 6.6 : 0.6; else if (d > 0.92) v += j < 0 ? 1.2 : -0.9; R.pset(x, y, m_ra(m_RO, v, x, y, 0.5)); }
  for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) simbolo(R, 206 + i, 66 + j, 3, 0);
  // bloques desprendidos en la repisa, helechos y musgo donde rezuma
  for (let k = 0; k < 120; k++) { const gx = [112, 122, 268, 282, 92, 150][k % 6] + (h(k, 1, 97) - 0.5) * 26, gy = 122 + (h(k, 2, 97) - 0.4) * 30, L = 5 + h(k, 3, 97) * 12; for (let i = 0; i < L; i++) { const x = Math.round(gx + Math.sin(i * 0.3 + k) * 2 + (k % 2 ? i * 0.35 : -i * 0.35)), y = Math.round(gy + i - Math.max(0, 5 - i) * 0.3), c = Math.min(6, 1 + (k % 4) + (i > L * 0.7 ? 1 : 0)); R.pset(x, y, m_HO[c]); if (i % 3 === 1 && i < L - 2) { R.pset(x - 1, y, m_HO[c]); R.pset(x + 1, y, m_HO[Math.max(0, c - 1)]); } } }
  for (const [x, y] of [[62, 34], [72, 31], [81, 34], [70, 40]]) { R.disco(x, y, 6, m_RO[0]); R.disco(x, y - 1, 5, hex('#8e6242')); R.disco(x - 1, y - 2, 3, hex('#b88a60')); for (let k = 0; k < 7; k++) R.pset(x - 4 + k % 5 * 2, y - 3 + (k % 3) * 2, hex(k % 2 ? '#d8b084' : '#74482e')); R.disco(x, y + 2, 2, m_K); }   // los nidos de barro de las golondrinas
  // la orilla de la izquierda: la losa donde pisa Child, con arena, y las piedras del borde del agua
  m_arenal(R, 0, (x) => (x < 100 ? 164 + Math.sin(x * 0.12) * 1.6 + (x > 84 ? (x - 84) * 0.1 : 0) : m_CF[x] < 180 ? m_CF[x] : 181), 319, 179, 98, { hor: 150, tono: 4.4, luz: (x) => -m_tr(x, 40, 0) * 1 });
  for (let k = 0; k < 26; k++) { const x = 118 + k * 8.2 + (h(k, 1, 104) - 0.5) * 6, r = 3 + h(k, 2, 104) * 6; m_piedra(R, x, 154 - r * 0.35, r * 1.4, r, k + 3, h(k, 3, 104) < 0.2 ? m_CR : m_RO, { musgo: h(k, 4, 104) < 0.5, corta: 154 }); }
  for (let x = 100; x < 140; x++) for (let i = 0; i < 4; i++) if (m_CF[x] + i < 180) m_tin(R, x, m_CF[x] + i, hex('#5a3626'), 0.6 - i * 0.13);
  for (const [x, y, a, b, k] of [[10, 164, 13, 9, 3], [27, 168, 9, 5, 6], [98, 160, 12, 8, 2], [112, 165, 7, 5, 8], [88, 167, 6, 4, 4], [122, 171, 5, 3, 1]]) { m_sombra(R, x + 2, y + b, a, 2, 0.4); m_piedra(R, x, y, a, b, k, m_RO, { musgo: k % 2 === 0 }); }
}

function m_rocaC(R, t, o) {
  const b = m_fijo(R, 'rocaC', () => m_rocaCFijo(R)), l = o.luz ?? 0;
  m_causticas(R, t, 0, 319, 58, 152, 0.62, 2.2);
  if (l > 0) { for (let y = 14; y <= 118; y++) for (let x = 146; x <= 266; x++) { const d = Math.hypot((x - 206) / 60, (y - 66) / 52); if (d < 1) m_tin(R, x, y, C.luz, l * (1 - d) * (0.34 + 0.08 * Math.sin(t * 3)) * (z_bay(x, y) < 1.15 - d ? 1 : 0.4)); }
    for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) simbolo(R, 206 + i, 66 + j, 3, t, { luz: l }); for (let k = 0; k < 18; k++) { const u = (t * 0.35 + h(k, 1, 99)) % 1, a = h(k, 2, 99) * 6.283, r = 24 + u * 24; if (h(k, 3, 99) < l) m_tin(R, Math.round(206 + Math.cos(a) * r), Math.round(66 + Math.sin(a) * r * 0.8 - u * 8), C.luz, (1 - u) * 0.9); } }
  m_agua(R, b, t, 100, 319, 153, m_CF, { prof: 27, k: 2.6, am: 1.5 });
  // las gotas que caen desde la visera hacia nosotros, y sus aros
  for (const [x, per, fa] of [[120, 2.7, 0], [270, 3.3, 1.2], [152, 4.1, 2.6], [288, 5.1, 3]]) { const T = (t + fa) % per, y = 18 + T * T * 150; if (y < 160) for (let i = 0; i < 4; i++) m_tin(R, x, Math.round(y - i), hex('#e8fcff'), 0.95 - i * 0.2); const u = (T - 0.97) / 1.5; if (u > 0 && u < 1) { m_aro(R, x, 163, 3 + u * 22, 1 - u); m_aro(R, x, 163, u * 13, 1 - u); if (u < 0.12) for (const i of [-3, -1, 2, 4]) R.pset(x + i, 159 - Math.abs(i % 3), hex('#e8fcff')); } }
  // las ramas que cuelgan de la visera y se mecen, y las golondrinas que entran a sus nidos
  for (let k = 0; k < 15; k++) { const x0 = [14, 30, 44, 100, 134, 158, 236, 256][k % 8] + (k > 7 ? 7 : 0), y0 = 12 + (k % 3) * 3, L = 14 + h(k, 1, 101) * 22; for (let i = 0; i < L; i++) { const u = i / L, x = Math.round(x0 + Math.sin(i * 0.25 + k) * 1.5 + Math.sin(t * 1.1 + k * 0.8) * u * u * 4), y = y0 + i; R.pset(x, y, m_HO[u > 0.75 ? 3 : 1]); if (i % 3 === 0) { R.pset(x - 1, y, m_HO[2 + (k % 2)]); R.pset(x + 1, y + 1, m_HO[1 + (k % 3)]); } } }
  { const T = (t + 1) % 6, u = m_tr(T, 0, 1.6), v = m_tr(T, 3.2, 5); if (T < 1.6 || (T > 3.2 && T < 5)) { const q = T < 1.6 ? u : 1 - v, x = Math.round(lerp(150, 72, m_su(q))), y = Math.round(lerp(96, 38, q) - Math.sin(q * 3.1) * 14), d = T < 1.6 ? -1 : 1, al = Math.sin(t * 16) * 5, P = hex('#20162a'); R.rect(x - 3, y, x + 3, y + 1, P); R.pset(x + d * 4, y, P); R.pset(x + d * 5, y + 1, hex('#e8a040')); R.rect(x - 1, y + 2, x + 2, y + 2, hex('#f4dcc0')); R.pset(x + d * 3, y + 1, hex('#c85a34')); for (let i = 1; i < 7; i++) { R.pset(x - d * Math.round(i * 0.5), Math.round(y - al * i / 6), P); R.pset(x - d * Math.round(i * 0.5) + 1, Math.round(y - al * i / 6), P); } R.pset(x - d * 4, y - 1, P); R.pset(x - d * 5, y - 2, P); R.pset(x - d * 4, y + 1, P); R.pset(x - d * 5, y + 2, P); }
    else { const x = 71, y = 41; R.rect(x - 2, y - 1, x + 2, y + 1, hex('#20162a')); R.pset(x, y + 1, hex('#f4dcc0')); R.pset(x + (Math.sin(t * 5) > 0 ? 2 : -2), y, hex('#c85a34')); } }
  m_lagartija(R, t, 142, 110, 3); m_libelula(R, t, 150, 142, 1, { ax: 70, ay: 14 }); m_libelula(R, t, 236, 146, 2, { ax: 60, ay: 12 });
  m_pelusas(R, t, 14, 0, 40, 320, 150, 103);
  return { suelo: 178, libre: [36, 104], simbolo: [206, 66], tamSimbolo: 3, agua: { x0: 110, x1: 319, y0: 153, y1: 180 }, visera: 20 };
}

function m_rocaCD(R, t) { m_junco(R, 306, 186, 9, 74, t, 21, 2); m_junco(R, 5, 186, 6, 50, t, 22, 2); m_junco(R, 262, 184, 4, 30, t, 23, 1); }

// el fondo de la poza (la fila donde empieza la arena) y la cámara que él imagina
const m_XF = (x) => (x < 104 || x > 296 ? 0 : 64 + 41 * Math.pow(Math.sin(Math.PI * (x - 104) / 192), 0.5) + (m_vn(x * 0.09, 1, 130) - 0.5) * 5);

const m_enSala = (x, y) => y >= 125 && y <= 169 && Math.abs(x - 210) <= 58 + (y - 125) * 0.24;

function m_corteFijo(R) {
  // arriba: la pared, pequeña, con el símbolo en su losa
  m_muro(R, 0, 0, 319, 62, { esc: 0.7, sem: 631, curva: (x) => Math.pow((x - 200) / 160, 2) * 6, franjas: [[17, 4], [32, 5], [46, 4]], manchas: [[126, 7, 0, 58, 1], [172, 5, 0, 48, 0.8], [262, 8, 0, 58, 1]], tono: 5.1, luz: (x, y) => { const q = y - 11 - Math.sin(x * 0.03) * 3 - (m_vn(x * 0.1, 1, 131) - 0.5) * 5; return (q < 0 ? -2.4 : q < 1.4 ? 0.8 : 0.2) - m_tr(y, 50, 62) * 1.5; } });
  for (let y = 22; y <= 49; y++) for (let x = 200; x <= 228; x++) { const i = (x - 214) / 13, j = (y - 35.5) / 13.4, d = Math.pow(Math.pow(Math.abs(i), 3) + Math.pow(Math.abs(j), 3), 1 / 3) / (0.94 + 0.06 * Math.sin(Math.atan2(j, i) * 5 + 1)); if (d < 1) R.pset(x, y, d > 0.9 ? (j < 0 ? m_RO[6] : m_RO[1]) : m_ra(m_RO, 2.5 - j * 0.6 + (m_vn(x * 0.2, y * 0.5, 132) - 0.5), x, y, 0.4)); }
  simbolo(R, 214, 35, 1, 0);
  for (let k = 0; k < 22; k++) { const x = 100 + k * 9.4 + (h(k, 1, 133) - 0.5) * 6, r = 2 + h(k, 2, 133) * 3.4; m_piedra(R, x, 60 - r * 0.4, r * 1.4, r, k + 2, h(k, 3, 133) < 0.2 ? m_CR : m_RO, { musgo: h(k, 4, 133) < 0.4, corta: 60 }); }
  m_piedra(R, 306, 55, 14, 9, 3); m_piedra(R, 294, 59, 7, 4, 7);
  // abajo: la roca en corte, más oscura cuanto más honda, con su veta de cuarzo y sus fósiles
  m_muro(R, 0, 62, 319, 179, { esc: 1, sem: 633, curva: (x) => Math.sin(x * 0.02) * 6, franjas: [[116, 4], [158, 5]], tono: 3.7, luz: (x, y) => -m_tr(y, 70, 180) * 1.5, tinte: (c, x, y) => z_mez(c, hex('#2a1838'), 0.16 + m_tr(y, 80, 180) * 0.2) });
  const fos = (x, y, r) => { for (let a = 0; a < 15; a += 0.12) { const q = r * (1 - a / 16); R.pset(Math.round(x + Math.cos(a) * q), Math.round(y + Math.sin(a) * q), Math.floor(a * 3) % 3 ? m_CR[3] : m_CR[1]); } R.pset(x, y, m_CR[5]); }; fos(46, 112, 7); fos(296, 142, 6); fos(78, 150, 4);
  for (const [x, y] of [[24, 142], [36, 146], [50, 142]]) for (const [i, j] of [[0, 0], [0, 1], [0, 2], [-2, -1], [-3, -3], [2, -1], [3, -3], [0, -2], [0, -4], [-1, 0], [1, 0]]) R.pset(x + i, y + j, m_RO[0]);   // huellas de dinosaurio, que en Utah las hay
  for (let i = 0; i < 9; i++) { const x = 82 + i * 3; R.linea(x, 120 - Math.round(Math.sin(i / 8 * 3.1) * 3), x, 120 + Math.round(Math.sin(i / 8 * 3.1) * 3), m_CR[i % 2 ? 3 : 4]); } R.linea(79, 120, 110, 120, m_CR[5]); R.linea(108, 117, 112, 120, m_CR[4]); R.linea(108, 123, 112, 120, m_CR[4]); R.disco(80, 120, 2, m_CR[4]); R.pset(79, 119, m_K);   // un pez de piedra
  // la tierra de la orilla: la hierba, la arena, las raíces de los álamos
  for (let x = 0; x < 320; x++) { if (x >= 104 && x <= 296) continue; const d = x < 104 ? 12 + (m_vn(x * 0.1, 3, 134) - 0.5) * 8 + (x > 88 ? (x - 88) * 0.5 : 0) : 12 + (m_vn(x * 0.1, 3, 135) - 0.5) * 6; for (let y = 62; y < 62 + d + 8; y++) { const q = y - 62; if (q < d) R.pset(x, y, m_ra(m_AR, 4.6 - q * 0.16 + (h(x >> 1, y, 136) - 0.5) * 1.6 - (q > d - 2 ? 1.5 : 0), x, y, 0.5)); else if (h(x, y, 137) < 0.4 - (q - d) * 0.05) R.pset(x, y, m_AR[1]); } }
  for (const [x0, d, L, s] of [[20, -0.5, 34, 1], [22, 0.3, 42, 2], [38, 0.5, 30, 3], [36, -0.15, 38, 4], [40, 1, 30, 5]]) for (let i = 0; i < L; i++) { const x = Math.round(x0 + d * i + Math.sin(i * 0.35 + s) * 2), y = 64 + Math.round(i * (0.9 - Math.abs(d) * 0.4)); R.pset(x, y, m_MA[2]); if (i < L * 0.55) R.pset(x + 1, y, m_MA[3]); if (i % 7 === 3) for (let q = 1; q < 5; q++) R.pset(x + (s % 2 ? q : -q), y + q, m_MA[2]); }
  for (let x = 0; x < 104; x++) { R.pset(x, 62, m_JU[1 + (x % 3)]); if (h(x, 1, 138) < 0.5) R.pset(x, 61, m_JU[2 + (x % 2)]); if (h(x, 2, 138) < 0.24) { R.pset(x, 60, m_JU[3]); R.pset(x + 1, 59, m_JU[3]); } } for (let x = 297; x < 320; x++) R.pset(x, 62, m_AR[5]);
  // la madriguera de la ardilla de tierra, bajo la orilla, con su nido de hierba y su despensa; y la grieta por donde rezuma el agua
  { const tun = [[54, 62], [56, 70], [52, 78], [58, 85], [68, 88]], S = m_curva(tun, 20); for (const [x, y] of S) { R.disco(Math.round(x), Math.round(y), 4, m_RO[0]); } for (const [x, y] of S) R.disco(Math.round(x), Math.round(y), 3, hex('#2a1420')); for (let j = -8; j <= 7; j++) for (let i = -14; i <= 14; i++) { const d = Math.hypot(i / 14, j / 7.5); if (d < 1) R.pset(74 + i, 88 + j, d > 0.88 ? m_RO[j > 0 ? 4 : 0] : hex('#2a1420')); } for (let k = 0; k < 40; k++) R.linea(64 + Math.round(h(k, 1, 170) * 20), 94 - (k % 3), 66 + Math.round(h(k, 2, 170) * 20), 93 - (k % 4), m_CR[2 + k % 4]); for (let k = 0; k < 5; k++) { R.pset(80 + k, 91 - (k % 2), hex('#8a4a24')); R.pset(80 + k, 90 - (k % 2), hex('#c88a4a')); } R.rect(50, 60, 58, 61, m_AR[5]); R.rect(52, 59, 56, 59, m_AR[6]); }
  for (let i = 0; i < 74; i++) { const x = Math.round(118 - i * 0.28 + Math.sin(i * 0.5) * 2), y = 92 + i; R.pset(x, y, m_RO[0]); R.pset(x + 1, y, z_mez(R.pget(x + 1, y), m_AG[4], 0.5)); }
  // la poza vacía: el lecho de arena con piedras (el agua se pinta en cada fotograma)
  for (let x = 104; x <= 296; x++) { const f = m_XF(x), g = 5 + m_vn(x * 0.12, 5, 139) * 4; for (let y = 62; y < f + g; y++) R.pset(x, y, y < f ? m_AG[2] : m_ra(m_AR, 4.8 - (y - f) * 0.55 + (h(x, y, 140) - 0.5) * 1.8, x, y, 0.5)); }
  for (const [x, a, b, k] of [[142, 6, 4, 2], [157, 4, 3, 5], [236, 8, 5, 3], [250, 5, 3, 7], [196, 5, 3, 8]]) m_piedra(R, x, m_XF(x) - b * 0.4, a, b, k, m_RO, { musgo: true });
  m_tronco(R, 20, 62, 24, 3, 1.8, 1, 1); m_tronco(R, 38, 61, 28, 2.4, 1.4, 2, -1); for (const c of m_XCOPAS) m_copa(R, ...c);
  // la nevera de Child, con su refresco encima
  m_chapa(R, 91, 54, 101, 61, m_P('#4a1418', '#8a2224', '#c83a34', '#e8604e', '#f89a84', '#ffd0c0'), {}); m_chapa(R, 90, 51, 102, 54, m_P('#5a5a66', '#a8a8b0', '#d8d8dc', '#f0f0ee', '#ffffff', '#ffffff'), {}); R.rect(94, 57, 98, 57, hex('#f4e8e0')); R.rect(97, 46, 99, 50, m_K); R.rect(98, 47, 98, 49, hex('#4ac0a0'));
}

const m_XCOPAS = [[6, 34, 12, 9, 142, 14], [22, 24, 17, 9, 143, 24], [42, 31, 13, 9, 144, 16]];

// la cámara que él imagina: sillares, una banda pintada con grecas, las barras apiladas, las vasijas, la máscara de turquesa (el sol se pinta en cada fotograma)
function m_salaFijo(R) {
  const PI = m_P('#2a2018', '#4a3a2a', '#6e5840', '#947a58', '#ba9c70', '#dcc294');
  for (let y = 106; y < 180; y++) for (let x = 118; x <= 302; x++) { const f = Math.floor((y - 92) / 7) - 3, w = 13, X = x + (f % 2) * 6, c = Math.floor(X / w), fx = X - c * w, fy = (y - 92) % 7; let v = 2.7 + (h(c, f, 150) - 0.5) * 1.3 + (fy === 0 ? 1 : fy === 6 ? -2.4 : 0) + (fx === 0 ? -2.2 : fx === 1 ? 0.8 : 0) + (h(x, y, 151) - 0.5) * 0.8; if (m_enSala(x, y)) { const lu = 1 - Math.min(1, Math.hypot((x - 210) / 66, (y - 148) / 36)); v = 0.5 + (v - 2.7) * 0.4 + lu * 2.6; } R.pset(x, y, m_ra(PI, v, x, y, 0.6)); }
  for (let y = 125; y <= 169; y++) { const w = Math.floor(58 + (y - 125) * 0.24); for (let i = 0; i < 3; i++) { m_tin(R, 210 - w + i, y, m_K, 0.7 - i * 0.2); m_tin(R, 210 + w - i, y, m_K, 0.7 - i * 0.2); } } for (let x = 152; x <= 268; x++) { R.pset(x, 125, m_K); m_tin(R, x, 126, m_K, 0.5); }
  for (let x = 154; x <= 266; x++) { R.rect(x, 128, x, 133, C.rojoS); const q = (x - 154) % 8; if (q < 6) R.pset(x, 132 - Math.floor(q / 2) * 1, C.oroL); if (q === 5) R.rect(x, 129, x, 132, C.oroL); if (q < 2) R.pset(x, 132, C.oroL); }
  for (let x = 145; x <= 275; x++) for (let y = 166; y <= 169; y++) R.pset(x, y, m_ra(PI, 3.6 - (y - 166) * 0.8 + (h(x >> 3, y, 152) - 0.5), x, y));
  R.rect(194, 160, 226, 166, PI[1]); m_chapa(R, 194, 160, 226, 166, PI, { roce: 5 }); m_chapa(R, 200, 156, 220, 161, PI, { roce: 6 });
  for (let f = 0; f < 4; f++) for (let k = 0; k < 4 - f; k++) barraOro(R, 160 + k * 11 + f * 5.5, 164 - f * 3, 11, 0, { curva: 0, alto: 4 });   // las barras, en pila
  const vas = (x, y, a, b, c0, c1, c2) => { for (let j = 0; j <= b; j++) { const u = j / b, w = Math.round(a * (u < 0.18 ? 0.5 : u < 0.3 ? 0.42 : Math.sin((u - 0.1) / 0.95 * Math.PI) * 0.95 + 0.12)); for (let i = -w; i <= w; i++) R.pset(x + i, y - b + j, Math.abs(i) === w ? m_K : j > b * 0.45 && j < b * 0.66 ? ((i + j) & 3 ? c2 : hex('#f4e4c0')) : i < -w * 0.2 ? c0 : c1); } };
  vas(238, 166, 6, 15, hex('#d8764a'), hex('#a84e30'), hex('#2a1c24')); vas(252, 166, 8, 19, hex('#e8a868'), hex('#b87840'), C.rojoS); vas(266, 166, 5, 12, hex('#d8764a'), hex('#a84e30'), C.azulMS);
  { const x = 180, y = 145; R.poligono([[x - 7, y - 7], [x + 7, y - 7], [x + 7, y + 3], [x, y + 9], [x - 7, y + 3]], m_K); R.poligono([[x - 6, y - 6], [x + 6, y - 6], [x + 6, y + 2], [x, y + 7], [x - 6, y + 2]], hex('#3ab0a8')); for (let k = 0; k < 30; k++) R.pset(x - 5 + k % 11, y - 5 + Math.floor(k / 11) * 3, hex(k % 3 ? '#86e0d0' : '#1e7a80')); R.rect(x - 4, y - 3, x - 2, y - 2, hex('#fff6e0')); R.rect(x + 2, y - 3, x + 4, y - 2, hex('#fff6e0')); R.pset(x - 3, y - 2, m_K); R.pset(x + 3, y - 2, m_K); R.rect(x - 2, y + 3, x + 2, y + 3, hex('#fff6e0')); }   // la máscara de mosaico
  for (let k = 0; k < 60; k++) { const x = 196 + h(k, 1, 153) * 74, y = 165 + h(k, 2, 153) * 4; R.pset(Math.round(x), Math.round(y), k % 5 === 0 ? C.jadeL : k % 7 === 0 ? C.rojoL : k % 2 ? C.oro : C.oroL); } for (let k = 0; k < 6; k++) { R.disco(200 + k * 13, 166 - (k % 2), 2, C.oroSS); R.disco(200 + k * 13, 166 - (k % 2), 1, C.oroL); }
}

// m_pato: un pato que flota de lado (macho: cabeza verde y pecho pardo); hembra: pardo moteado; pica: mete el pico en el agua
function m_pato(R, x, y, d, hembra, pica) {
  const F = ['....kkk....', '...kHHHk...', '...kHeHOO..', '...kHHHk...', 'kk..kwwk...', 'kBkkkPPPk..', 'kBBWWBPPk..', '.kWWBWWPk..', '..kkkkkkk..'], D = hembra ? { k: '#2a1a18', H: '#a87e54', e: '#1a1018', O: '#e8903a', w: '#c8a078', B: '#6a4a34', P: '#b48a60', W: '#c8a078' } : { k: '#201820', H: '#2a8a5a', e: '#f8f8f0', O: '#f8c040', w: '#f8f8f0', B: '#8a6a58', P: '#7a4430', W: '#e8e4d8' }, dy = pica ? 1 : 0;
  F.forEach((f, j) => { for (let i = 0; i < f.length; i++) { const c = f[i]; if (c !== '.') R.pset(x + (i - 5) * d, y - 7 + j + (j < 4 ? dy : 0), hex(D[c])); } });
}

let m_tmpA = null;

function m_corte(R, t, o) {
  const b = m_fijo(R, 'corte', () => m_corteFijo(R)), u = Math.max(0, Math.min(1, o.imagina ?? 0));
  m_causticas(R, t, 104, 296, 44, 58, 0.5, 0.7);
  // la lámina de agua, en escorzo, y el agua en corte: clara arriba y honda abajo, con haces de sol que se mueven
  for (let x = 104; x <= 296; x++) { const f = Math.round(m_XF(x)), ol = Math.round(Math.sin(x * 0.12 + t * 1.6) * 0.8 + Math.sin(x * 0.05 - t) * 0.6); for (let y = 59; y < f; y++) { if (y < 64 + ol) { if (x > 107 && x < 293) R.pset(x, y, Math.sin(x * 0.2 + y * 1.4 - t * 1.2) > 0.7 ? m_AG[7] : z_mez(b[Math.max(0, 59 - (y - 59) * 3) * 320 + x], m_AG[4], 0.6)); continue; }
    const q = (y - 64) / 42, ha = Math.sin((x + y * 0.55) * 0.075 + Math.sin(t * 0.25) * 1.4) + Math.sin((x + y * 0.55) * 0.17 - t * 0.5) * 0.6; let v = 6.3 - q * 4.1 + (ha > 0.75 ? 1.15 * (1.1 - q * 0.7) : 0) + (m_vn(x * 0.08, y * 0.16 - t * 0.12, 154) - 0.5) * 0.9 - (f - y < 2 ? 0.8 : 0); R.pset(x, y, y === 64 + ol ? m_AG[8] : y === 65 + ol ? m_AG[7] : m_ra(m_AG, v, x, y, 0.7)); } }
  for (let x = 116; x <= 284; x++) { const f = Math.round(m_XF(x)); if (Math.sin(x * 0.35 + Math.sin(x * 0.12 - t) * 2 + t * 1.2) > 0.72) for (let i = 0; i < 2; i++) m_tin(R, x, f + i, hex('#fff6cc'), 0.6); }   // la red de luz en la arena
  // las plantas del fondo, que se mecen; los peces; la salamandra que pasea; dos patos arriba, con las patas que reman
  for (let k = 0; k < 26; k++) { const x0 = 118 + (k * 37) % 168, f = m_XF(x0), L = Math.min(f - 72, 8 + h(k, 1, 155) * 22); for (let i = 0; i < L; i++) { const a = i / L, x = Math.round(x0 + Math.sin(t * 1.1 + k + i * 0.22) * a * 3.4 + (k % 3 - 1) * a * 3); R.pset(x, Math.round(f - i), m_HO[1 + (k % 3) + (a > 0.7 ? 1 : 0)]); if (i % 3 === 0) R.pset(x + (i % 2 ? 1 : -1), Math.round(f - i), m_HO[2 + (k % 3)]); } }
  for (let k = 0; k < 7; k++) { const v = 4 + h(k, 1, 156) * 7, q = (h(k, 2, 156) * 260 + t * v) % 260, ida = q < 130, x = Math.round(134 + (ida ? q : 260 - q)), y = Math.round(76 + (k * 7) % 25 + Math.sin(t * 0.9 + k) * 2.4), d = ida ? 1 : -1, co = [['#1c4a50', '#d8e4c8', '#f0a060'], ['#1c4a50', '#a8c8b0', '#e8f4d8']][k % 2].map(hex), c = Math.round(Math.sin(t * 8 + k)); if (y > m_XF(x) - 4) continue; for (let i = -3; i <= 3; i++) { R.pset(x + i * d, y, co[1]); if (Math.abs(i) < 3) { R.pset(x + i * d, y - 1, co[0]); if (i > -2) R.pset(x + i * d, y + 1, co[2]); } } R.pset(x - 4 * d, y - 1 + (c > 0 ? 0 : 1), co[0]); R.pset(x - 5 * d, y - 1, co[0]); R.pset(x - 5 * d, y + 1, co[0]); R.pset(x + 2 * d, y, m_K); }
  { const q = (t * 3.2) % 120, x = Math.round(168 + (q < 60 ? q : 120 - q)), d = q < 60 ? 1 : -1, f = Math.round(m_XF(x)) - 1; for (let i = -5; i <= 5; i++) { R.pset(x + i * d, f - 1, hex(i % 3 === 0 ? '#f0d040' : '#3a3428')); R.pset(x + i * d, f, hex('#2a241c')); } for (let i = 6; i < 12; i++) R.pset(x - i * d, f + Math.round(Math.sin(t * 5 + i) * 0.7), hex(i % 3 ? '#3a3428' : '#f0d040')); for (const i of [-3, 3]) R.pset(x + i * d + (Math.sin(t * 9 + i) > 0 ? 1 : 0), f + 1, hex('#3a3428')); R.pset(x + 6 * d, f - 1, hex('#5a5038')); }
  for (const [x0, fa] of [[244, 0], [266, 1.8]]) { const x = Math.round(x0 + Math.sin(t * 0.25 + fa) * 8), d = Math.cos(t * 0.25 + fa) > 0 ? 1 : -1, y = 63 + Math.round(Math.sin(x * 0.12 + t * 1.6) * 0.8), re = Math.round(Math.sin(t * 7 + fa) * 2); for (const q of [re, -re]) { R.rect(x + q - 1, y + 1, x + q - 1, y + 3, hex('#f08030')); R.pset(x + q - 1 - d, y + 4, hex('#f08030')); R.pset(x + q - 1, y + 4, hex('#f08030')); } m_pato(R, x, y, d, fa > 0, Math.sin(t * 0.8 + fa) > 0.9); }
  for (let k = 0; k < 10; k++) { const v = 7 + k % 4 * 2, x0 = 150 + (k * 29) % 110, f = m_XF(x0), y = f - (t * v + k * 13) % (f - 66); m_tin(R, Math.round(x0 + Math.sin(t * 2 + k) * 1.4), Math.round(y), m_AG[8], 0.8); }
  for (let k = 0; k < 4; k++) { const i = ((t * 9 + k * 19) % 74), x = Math.round(118 - i * 0.28 + Math.sin(Math.floor(i) * 0.5) * 2) + 1; R.pset(x, 92 + Math.floor(i), m_AG[8]); R.pset(x, 91 + Math.floor(i), m_AG[6]); }   // el agua que rezuma por la grieta
  { const T = t % 7, P = m_P('#4a2c1c', '#8a5c38', '#c08a58', '#ecd0a0'), so = m_su(m_tr(T, 0.6, 1.2)) - m_su(m_tr(T, 3.4, 3.8)), al = (x, y, d) => { R.rect(x - 2, y - 4, x + 2, y, P[2]); R.rect(x - 2, y - 4, x - 2, y, P[1]); R.rect(x - 1, y - 2, x + 1, y, P[3]); R.rect(x - 2, y - 8, x + 2, y - 5, P[2]); R.pset(x - 2, y - 9, P[1]); R.pset(x + 2, y - 9, P[1]); R.pset(x + d, y - 7, m_K); R.pset(x + 3 * d, y - 6, P[1]); R.pset(x + d, y - 3 - (Math.sin(t * 11) > 0 ? 1 : 0), P[1]); };
    if (so > 0.05) { R.recorte([44, 40, 64, 61]); al(54, Math.round(lerp(70, 61, so)), Math.sin(t * 1.9) > 0 ? 1 : -1); R.recorte(null); } else { const y = 93; for (let i = -5; i <= 5; i++) for (let j = 0; j < 6; j++) if (Math.hypot(i / 5.4, (j - 1) / (4.6 + 0.4 * Math.sin(t * 2.4))) < 1) R.pset(74 + i, y - j, P[j > 3 ? 2 : i < -2 ? 1 : 2]); R.rect(76, y - 3, 79, y - 1, P[3]); R.pset(78, y - 2, m_K); for (let i = 0; i < 8; i++) R.pset(68 - i + 2, y - 1 - Math.round(Math.sin(i * 0.4) * 4), P[i % 2 ? 1 : 3]); } }   // la ardilla, que duerme y se asoma
  // lo que imagina: la cámara se abre desde el sol, con el borde de luz; el oro alumbra la roca, la arena y el agua
  if (u > 0) {
    const s = m_fijo(R, 'sala', () => m_salaFijo(R), false); if (!m_tmpA) m_tmpA = R.nuevo(); const prev = R.usar(m_tmpA); R.copiar(s);
    solOro(R, 210, 144, 16, t, { brillo: 1, luz: 0.7 + 0.12 * Math.sin(t * 2.4) }); for (let k = 0; k < 16; k++) { const v = Math.sin(t * (2 + h(k, 1, 157) * 3) + k * 2.2), x = Math.round(152 + h(k, 2, 157) * 118), y = Math.round(152 + h(k, 3, 157) * 15), p = R.pget(x, y); if (v > 0.75 && (p & 255) > 170) { R.pset(x, y, C.oroLL); R.pset(x + 1, y, C.oroL); R.pset(x - 1, y, C.oroL); R.pset(x, y - 1, C.oroL); R.pset(x, y + 1, C.oroL); } } R.usar(prev);
    const lim = Math.min(1, u * 1.15); for (let y = 100; y < 180; y++) for (let x = 112; x <= 308; x++) { const d = Math.pow(Math.pow(Math.abs(x - 210) / 78, 3) + Math.pow(Math.abs(y - 146) / 31, 3), 1 / 3) + (m_vn(x * 0.13 + t * 0.2, y * 0.13 - t * 0.15, 158) - 0.5) * 0.1; if (d < lim) R.pset(x, y, m_tmpA[y * 320 + x]); else if (d < lim + 0.2) { const q = 1 - (d - lim) / 0.2; if (d < lim + 0.022) R.pset(x, y, C.oroL); else if (z_bay(x, y) < q * 0.95) m_tin(R, x, y, q > 0.6 ? C.oro : C.oroS, 0.2 + q * 0.4); } }
    // la luz de oro que sube por las grietas hasta el agua
    for (const [x0, x1, w] of [[180, 172, 5], [212, 214, 7], [244, 250, 5]]) { const f = Math.round(m_XF(x1)), top = Math.round(lerp(112, 72, u)); for (let y = 114; y > top; y--) { const q = (114 - y) / 42, cx = lerp(x0, x1, q) + Math.sin(t * 0.6 + x0) * q * 3, an = w * (y > f + 4 ? 0.35 : 0.6 + q * 1.2); for (let i = -an; i <= an; i++) { const a = (1 - Math.abs(i) / an) * u * (y > f + 4 ? 0.95 : 0.85 - q * 0.75) * (0.8 + 0.2 * Math.sin(t * 3 + x0 + y * 0.1)); const X = Math.round(cx + i); if (a > 0.06 && z_bay(X, y) < a * 1.5) m_tin(R, X, y, C.oroL, Math.min(0.75, a)); } } }
    for (let k = 0; k < 20; k++) { const v = (t * 0.16 + h(k, 1, 159)) % 1; if (h(k, 2, 159) > u) continue; const x = Math.round(176 + h(k, 3, 159) * 72 + Math.sin(t + k) * 3), y = Math.round(108 - v * 38); m_tin(R, x, y, v < 0.6 ? C.oroLL : C.oro, 1 - v); }
  }
  // la vida de arriba: las hojas, los juncos, las libélulas, la silla plegable
  for (let k = 0; k < m_XCOPAS.length; k++) { const [x, y, a, c] = m_XCOPAS[k]; m_hojas(R, x, y, a, c, t, 160 + k, 30); }
  m_junco(R, 110, 66, 6, 20, t, 31); m_junco(R, 290, 66, 6, 18, t, 32); m_libelula(R, t, 150, 50, 1, { ax: 50, ay: 10 }); m_golondrina(R, t, 170, 28, 80, 8, 0.8, 1); m_golondrina(R, t, 200, 22, 70, 7, -0.7, 3); m_hierba(R, 52, 62, 6, t, 1); m_hierba(R, 8, 62, 6, t, 2); m_lagartija(R, t, 240, 48, 2);
  { const x = 67, y = 62, TU = hex('#c8d0d8'), TS = hex('#7a8494'); R.linea(x - 1, y, x + 13, y - 9, m_K); R.linea(x, y, x + 14, y - 9, TS); R.linea(x + 3, y - 8, x - 3, y - 25, m_K); R.linea(x + 2, y - 8, x - 4, y - 25, TU); for (let j = 0; j < 14; j++) { const X = Math.round(x + 1.4 - j * 0.35); R.rect(X - 1, y - 10 - j, X + 1, y - 10 - j, hex(j % 4 < 2 ? '#3aa06a' : '#f4f0e0')); } }
  m_guarda(R, 'corte', 64, 53, 92, 62);
  return { suelo: 62, libre: [48, 92], asiento: [66, 60], agua: { x0: 104, x1: 296, y0: 64, y1: 105 }, simbolo: [214, 35], sala: { x0: 146, x1: 274, y0: 125, y1: 169 }, sol: [210, 144, 16], orilla: 104 };
}

// por delante: las piernas dobladas de Child, el asiento y el brazo de la silla
function m_corteD(R, t) {
  m_pon(R, 'corte'); const y = 62; R.linea(82, y, 68, y - 8, m_K); R.linea(83, y, 69, y - 8, hex('#c8d0d8')); m_piernas(R, 74, 54, 7, t, 1, 0); for (let x = 68; x <= 82; x++) { R.pset(x, 58, hex(x % 4 < 2 ? '#3aa06a' : '#f4f0e0')); R.pset(x, 59, m_K); } R.linea(67, 50, 79, 50, m_K); R.linea(67, 49, 79, 49, hex('#e8eef2')); R.linea(79, 50, 79, 57, m_K); R.linea(80, 50, 80, 57, hex('#9aa4b2'));
}

// la pared en perspectiva: huye hacia la izquierda, al punto de fuga (85, 80); la línea de agua y el canto de arriba salen de ahí
const m_OW = (x) => 80 + (x - 85) * 0.188, m_OA = (x) => 80 - (x - 85) * 0.4235;

const m_OMAPA = (x, y) => { const d = Math.max(4, x - 85); return [319 - (1 / d - 1 / 234) / 0.01112 * 260, ((y - 80) / d + 0.4235) / 0.6115 * 112]; };

const m_OLIN = Array.from({ length: 320 }, (_, x) => Math.round(m_OW(Math.max(146, x)) - (x < 146 ? (146 - x) * 0.02 : 0)));

const m_OBOR = Array.from({ length: 320 }, (_, x) => { if (x < 112) return 0; const u = (x - 112) / 207; return Math.round(m_OLIN[x] + 1 + (36 - u * 9) * Math.pow(Math.min(1, u * 3.2), 0.62) + Math.sin(x * 0.11) * 1.2); });

const m_OE = (y) => 148 + (m_vn(y * 0.12, 1, 203) - 0.5) * 9 + Math.pow(Math.max(0, 78 - y), 1.35) * 0.16;   // el canto redondo donde acaba la pared

const m_ONUBES = [[12, 36, 20, 8, 1.7, 7], [120, 72, 16, 6, 2.4, 8], [40, 58, 34, 17, 1.1, 1], [150, 46, 40, 20, 0.8, 2], [250, 62, 30, 13, 1.6, 3], [90, 70, 22, 8, 2.2, 4], [210, 74, 26, 8, 2.4, 5], [320, 52, 26, 14, 1.1, 6]];

function m_orillaCielo(R) { m_cieloFijo(R, 100); }

function m_orillaFijo(R) {
  // las mesas del fondo, en bruma, con su franja crema y su talud
  for (let x = 0; x < 180; x++) { const c1 = 66 + (m_vn(Math.floor(x / 9) * 0.7, 1, 180) - 0.4) * 11 + Math.sin(x * 0.7) * 0.5 + (x > 96 ? (x - 96) * 0.12 : 0), c2 = 74 + (m_vn(Math.floor(x / 6) * 0.6, 2, 181) - 0.5) * 9; for (let y = Math.round(c1); y < 92; y++) { const q = y - c1; let v = 5.4 + (q < 1 ? 1.6 : 0) + (q > 3 && q < 6 ? 1.4 : 0) - (q > 9 ? 0.6 : 0) + (m_vn(x * 0.5, y * 0.1, 182) - 0.5) * 2.6; R.pset(x, y, z_mez(m_ra(m_RO, v, x, y), hex('#a8b4d8'), 0.42)); } for (let y = Math.round(c2); y < 94; y++) { const q = y - c2; const v = 5 + (q < 1 ? 1.5 : 0) + (q > 5 && q < 7 ? 1.6 : 0) + (m_vn(x * 0.45, y * 0.14, 183) - 0.5) * 2.8 - q * 0.06; R.pset(x, y, z_mez(m_ra(m_RO, v, x, y), hex('#b0a4c4'), 0.24)); } }
  // el llano: hierba seca, matas y la fila de álamos lejanos
  for (let x = 0; x < 175; x++) for (let y = 88 + Math.round(Math.sin(x * 0.05) * 1.5); y < 112; y++) R.pset(x, y, m_ra([...m_SA.slice(1, 5), m_AR[4], m_AR[5]], 1.4 + (y - 88) * 0.17 + (m_vn(x * 0.12, y * 0.4, 184) - 0.5) * 3, x, y));
  for (const [x, y, a, b, s] of [[18, 82, 13, 10, 185], [44, 84, 10, 8, 186], [66, 82, 9, 9, 187], [100, 84, 10, 8, 188], [122, 86, 8, 6, 189]]) { m_tronco(R, x, 93, 84, 1, 0.8, s); m_copa(R, x, y, a, b, s, 14); }
  // la pared en perspectiva
  m_muro(R, 146, 0, 319, (x) => m_OW(x) + 2, { arriba: m_OA, mapa: m_OMAPA, hueco: (x, y) => x < m_OE(y), sem: 631, curva: (x) => Math.pow((x - 168) / 160, 2) * 8, franjas: m_GFRANJAS, manchas: m_GMANCHAS, tono: 5, luz: (x, y) => { const Y = m_OMAPA(x, y)[1]; return (Y < 26 + Math.sin(x * 0.11) * 4 ? -2.3 : Y < 28 + Math.sin(x * 0.11) * 4 ? 0.7 : 0) - m_tr(Y, 98, 112) * 1.4 - m_tr(x, 250, 319) * 0.7; }, tinte: (c, x) => (x < 215 ? z_mez(c, hex('#d8a0a0'), (215 - x) / 69 * 0.3) : c) });
  for (let x = 152; x < 246; x++) { const y = Math.round(m_OA(x)); if (x < m_OE(y) + 1) continue; for (let i = 0; i < 2; i++) R.pset(x, y + i, m_RO[7 - i * 2]); if (h(x, 1, 190) < 0.3) for (let i = 1; i < 2 + h(x, 2, 190) * 4; i++) R.pset(x, y - i, m_SA[1 + (x % 3)]); }   // el canto de arriba, con sus matas
  for (let y = 48; y < 93; y++) { const e = Math.ceil(m_OE(y)); for (let i = 0; i < 5; i++) if (R.pget(e + i, y)) R.pset(e + i, y, i < 1 ? m_RO[2] : z_mez(R.pget(e + i, y), i < 3 ? m_RO[8] : m_RO[6], 0.42)); } m_tronco(R, 146, 94, 82, 1.2, 0.8, 204); m_tronco(R, 157, 96, 84, 1, 0.8, 205); m_copa(R, 145, 79, 11, 10, 204, 18); m_copa(R, 158, 85, 7, 6, 205, 12);
  for (let y = 58; y <= 85; y++) for (let x = 183; x <= 208; x++) { const i = (x - 195) / 11, j = (y - 71 + (x - 195) * 0.1) / 12.5, d = Math.pow(Math.pow(Math.abs(i), 3) + Math.pow(Math.abs(j), 3), 1 / 3); if (d < 1) R.pset(x, y, d > 0.9 ? (j < 0 ? m_RO[6] : m_RO[1]) : m_ra(m_RO, 2.5 - j * 0.5, x, y, 0.4)); } simbolo(R, 195, 71, 0.9, 0);
  for (let k = 0; k < 17; k++) { const x = 152 + k * 10 + (h(k, 1, 191) - 0.5) * 6, r = (1.6 + h(k, 2, 191) * 3) * (0.6 + (x - 150) / 130); m_piedra(R, x, m_OW(x) + 1 - r * 0.4, r * 1.4, r, k + 3, h(k, 3, 191) < 0.2 ? m_CR : m_RO, { musgo: h(k, 4, 191) < 0.4, corta: Math.round(m_OW(x)) + 1 }); }
  // esta orilla: arena, hierba, el borde mojado
  m_arenal(R, 0, (x) => (m_OBOR[x] ? m_OBOR[x] : 103 + Math.sin(x * 0.08) * 1.5), 319, 179, 192, { hor: 100, tono: 5.2, luz: (x, y) => -m_tr(Math.hypot((x - 44) / 74, (y - 162) / 9), 1.25, 0.7) * 2 });
  for (let x = 112; x < 320; x++) { const y = m_OBOR[x]; for (let i = 0; i < 6; i++) { const p = R.pget(x, y + i); R.pset(x, y + i, i === 0 ? hex('#5a3a28') : z_mez(p, hex('#6a4226'), [0, 0.6, 0.5, 0.36, 0.22, 0.1][i])); } }
  for (let k = 0; k < 200; k++) { const x = Math.round(h(k, 1, 193) * 124), y = Math.round(102 + h(k, 2, 193) * 9); R.linea(x, y, x + (k % 3) - 1, y - 2 - (k % 3), m_JU[1 + k % 4]); }
  // las huellas mojadas de los buzos, del agua a donde están; piedras
  for (const [x0, y0, x1, y1] of [[166, 134, 158, 160], [206, 136, 196, 160]]) for (let k = 0; k < 6; k++) { const u = k / 6, x = Math.round(lerp(x0, x1, u) + (k % 2 ? 4 : 0)), y = Math.round(lerp(y0, y1, u)); for (let i = 0; i < 5; i++) { m_tin(R, x + i, y, hex('#6a4226'), 0.55); if (i > 0 && i < 4) m_tin(R, x + i, y + 1, hex('#6a4226'), 0.5); } }
  for (const [x, y, a, b, k] of [[247, 151, 13, 9, 3], [264, 154, 8, 5, 7], [234, 155, 5, 3, 5], [304, 148, 7, 4, 2]]) { m_sombra(R, x + 2, y + b, a, 2, 0.4); m_piedra(R, x, y, a, b, k, m_RO, { musgo: k === 8 }); }
  m_camioneta(R, 160);
}

// m_camioneta: la caja de la camioneta crema de los ochenta, de lado, con la cabina cortada por el borde izquierdo y la puerta de atrás abierta (x 90–108, y 139); suelo S
function m_camioneta(R, S) {
  const { rect } = R, CM = m_P('#4a3a34', '#a08c6c', '#d0bc94', '#ead9b2', '#f8eed0', '#fffaf0'), CR = m_P('#24242e', '#5a5e6c', '#9aa0ae', '#ccd2da', '#f0f4f6', '#ffffff'), MR = m_P('#4a2014', '#8a4020', '#c86a2c', '#f0a048');
  m_sombra(R, 40, S, 66, 4, 0.5);
  for (const x of [66, 2]) { R.disco(x, S - 12, 15, hex('#16121a')); }
  m_chapa(R, 86, S - 14, 100, S - 10, CR, { cil: 'h' }); rect(88, S - 10, 90, S - 8, CR[0]);   // la defensa cromada
  // la cabina: el pilar, el cristal de atrás y la puerta con su manija y su ventanilla bajada
  R.poligono([[-1, S - 66], [26, S - 66], [33, S - 62], [37, S - 42], [-1, S - 42]], CM[0]); R.poligono([[-1, S - 65], [25, S - 65], [32, S - 61], [36, S - 42], [-1, S - 42]], CM[3]); rect(0, S - 65, 25, S - 64, CM[5]); R.poligono([[-1, S - 60], [17, S - 60], [19, S - 43], [-1, S - 43]], CM[0]); R.poligono([[-1, S - 59], [16, S - 59], [18, S - 44], [-1, S - 44]], hex('#2e3848')); R.poligono([[22, S - 60], [27, S - 60], [31, S - 44], [23, S - 44]], CM[0]); R.poligono([[23, S - 59], [26, S - 59], [30, S - 45], [24, S - 45]], hex('#88b4c8')); R.linea(25, S - 57, 28, S - 47, hex('#e4f6fa')); R.linea(2, S - 56, 9, S - 46, hex('#5a7890')); rect(4, S - 53, 10, S - 44, hex('#4a3428')); rect(5, S - 52, 9, S - 45, hex('#7a5a44'));   // el asiento
  m_chapa(R, -2, S - 43, 38, S - 14, CM, { r: 1, tono: 3.1 }); rect(19, S - 42, 19, S - 16, CM[1]); rect(20, S - 42, 20, S - 16, CM[4]); m_chapa(R, 10, S - 36, 16, S - 34, CR, { r: 0 });
  // la caja: el costado con su franja de calcomanía, el riel, el tapón de la gasolina y la calavera
  m_chapa(R, 38, S - 42, 91, S - 14, CM, { r: 1, tono: 3.1 }); rect(38, S - 44, 91, S - 41, CM[0]); rect(39, S - 43, 90, S - 42, CM[4]); for (let x = 0; x < 91; x++) { rect(x, S - 31, x, S - 29, MR[2]); R.pset(x, S - 32, MR[3]); R.pset(x, S - 28, MR[1]); if (x > 40) { rect(x, S - 26, x, S - 26, MR[1]); } }
  m_chapa(R, 46, S - 40, 52, S - 34, CM, { r: 1, tono: 2.6 }); R.pset(51, S - 37, CM[0]); m_chapa(R, 87, S - 40, 91, S - 28, m_P('#4a1014', '#a01e20', '#e03a30', '#f87a5a', '#ffc0a0', '#ffe8d8'), { r: 0 }); rect(88, S - 32, 90, S - 30, hex('#f8b040'));
  // polvo rojo en los bajos y una abolladura
  for (let y = S - 26; y <= S - 14; y++) for (let x = 0; x < 91; x++) if (h(x, y, 200) < (y - S + 27) / 17 * (0.4 + m_vn(x * 0.12, 1, 201) * 0.7)) m_tin(R, x, y, hex('#b86a44'), 0.6); R.linea(56, S - 24, 62, S - 21, CM[1]); R.linea(57, S - 23, 63, S - 20, CM[4]);
  // las salpicaderas y las ruedas
  for (const cx of [66, 2]) { for (let a = Math.PI; a < Math.PI * 2; a += 0.02) for (let q = 13; q < 16; q++) R.pset(Math.round(cx + Math.cos(a) * q), Math.round(S - 12 + Math.sin(a) * q), q === 13 ? hex('#16121a') : q === 15 ? CM[1] : CM[4]); m_llanta(R, cx, S - 11, 11, 0.3, m_P('#5a5e6c', '#b8bec8', '#f0f4f6')); }
  // la puerta de atrás, abierta como una mesa, con sus tirantes
  m_chapa(R, 90, S - 21, 110, S - 17, CM, { r: 0, tono: 3.4 }); rect(91, S - 20, 109, S - 20, CM[5]); rect(92, S - 17, 109, S - 17, CM[0]); R.linea(92, S - 40, 106, S - 21, CR[1]); R.linea(92, S - 41, 107, S - 21, CR[3]);
  // lo que lleva: los tanques de aire tumbados, la caja de herramientas, una cuerda, las toallas en el riel
  for (const [x, y, c] of [[42, S - 47, ['#4a3a08', '#b88a10', '#f0c030', '#ffe070', '#fff4b0', '#ffffff']], [46, S - 52, ['#24303c', '#5a7284', '#94aabc', '#c8d8e2', '#eef6fa', '#ffffff']]]) { m_chapa(R, x, y - 4, x + 26, y + 2, m_P(...c), { r: 3, cil: 'h' }); m_chapa(R, x + 26, y - 3, x + 30, y + 1, CR, { r: 0 }); rect(x + 6, y - 4, x + 7, y + 2, m_K); rect(x + 18, y - 4, x + 19, y + 2, m_K); R.disco(x + 31, y - 1, 1, m_K); }
  m_chapa(R, 74, S - 52, 88, S - 44, m_P('#3a0e14', '#8a2224', '#c83a34', '#e8604e', '#f89a84', '#ffd0c0'), { r: 1 }); rect(78, S - 54, 84, S - 53, m_K); rect(80, S - 48, 82, S - 47, hex('#f0d060'));
  for (const [x, w, c0, c1] of [[44, 11, '#f4f0e4', '#d8463a'], [60, 12, '#8ad8d0', '#f4f0e4'], [75, 9, '#f8d060', '#f08040']]) for (let i = 0; i < w; i++) { const L = 15 + Math.round(Math.sin(i * 0.7 + x) * 1.2); for (let j = 0; j < L; j++) R.pset(x + i, S - 45 + j, i === 0 || i === w - 1 || j === L - 1 ? hex('#4a3430') : z_mez(hex(Math.floor(j / 3) % 2 ? c1 : c0), hex('#5a3a50'), Math.sin(i * 1.3) > 0.4 ? 0.22 : 0)); }
}

function m_cuervo(R, x, y, t, o = {}) {   // m_cuervo: el cuervo que escucha: ladea la cabeza, mira a un buzo y al otro, abre el pico y a veces da un saltito; (x, y): donde pisa
  const T = t % 6.4, d = T < 3 ? -1 : T < 4.4 ? 1 : -1, sal = T > 4.4 && T < 4.7 ? Math.sin((T - 4.4) / 0.3 * Math.PI) * 4 : 0, lad = Math.sin(t * 1.2) > 0.4 ? 1 : 0, Y = Math.round(y - sal), P = m_P('#0e0c18', '#201c34', '#383458', '#5a5a90', '#8a94c8');
  for (const i of [-1, 2]) { R.rect(x + i, Y - 3, x + i, Y, hex('#3a3440')); R.pset(x + i + d, Y, hex('#3a3440')); }
  for (let j = -5; j <= 4; j++) for (let i = -8; i <= 6; i++) { const q = Math.hypot(i / 7, (j + i * 0.25) / 4.4); if (q > 1) continue; R.pset(x + i * d, Y - 7 + j, q > 0.86 ? P[0] : m_ra(P, 1.7 - j * 0.45 - i * 0.05 + (i < 1 && (i + j * 2) % 4 === 0 ? 1.3 : 0), x + i, Y + j, 0.5)); }
  for (let i = 0; i < 7; i++) { R.pset(x - (6 + i) * d, Y - 5 + Math.round(i * 0.45), P[1]); R.pset(x - (6 + i) * d, Y - 4 + Math.round(i * 0.45), P[0]); if (i < 5) R.pset(x - (6 + i) * d, Y - 6 + Math.round(i * 0.45), P[2]); }
  const hx = x + 6 * d, hy = Y - 13 + lad; R.disco(hx, hy, 4, P[0]); R.disco(hx, hy, 3, P[1]); R.pset(hx - d, hy - 2, P[3]); R.pset(hx, hy - 3, P[3]); R.pset(hx + d, hy - 1, hex('#fff6e0')); R.pset(hx + d * 2, hy - 1, P[0]); const ab = Math.sin(t * 3.1) > 0.86 ? 1 : 0; for (let i = 0; i < 5; i++) { R.pset(hx + (4 + i) * d, hy + (i > 3 ? 1 : 0) - (lad && i > 2 ? 1 : 0), hex('#4a4a58')); if (i < 4) R.pset(hx + (4 + i) * d, hy + 1 + ab, hex('#2a2a36')); }
}

// m_manta: LA MANTA de los buzos recién salidos: se llama justo DESPUÉS de R.actor con la misma x y el mismo suelo y lo envuelve de los hombros a las rodillas, abierta por delante (deja ver la cara, un poco de traje y los pies);
//   o.c: 'roja' (por omisión) o 'azul'; o.dir; tirita de frío (o.tirita false: no). No va con los brazos en alto
export function m_manta(R, x, suelo, t, o = {}) {
  const d = o.dir ?? 1, P = o.c === 'azul' ? m_P('#16204a', '#2a4494', '#4a74cc', '#8ab4ec', '#f4f0e4') : m_P('#4a1218', '#96262c', '#cc4438', '#f08060', '#f8e8c8'), q = o.tirita === false ? 0 : Math.sin(t * 24) > 0.6 ? 1 : 0, X = (i) => Math.round(x) + (d > 0 ? i : 14 - i) + q;
  for (let j = 0; j <= 11; j++) { const a = j === 0 ? 2 : j === 1 ? 0 : -1 - (j > 7 ? 1 : 0), b = j === 0 ? 12 : j === 1 ? 14 : 15, ab0 = 9, ab1 = 9 + (j < 2 ? 3 : j < 5 ? 1 : 2 + (j > 8 ? 1 : 0)), on = j > 8 ? Math.round(Math.sin(t * 1.6) * 0.5) : 0;
    for (let i = a + on; i <= b; i++) { if (i > ab0 && i < ab1 && j > 0 && j < 11) continue; const bo = i === a + on || i === b || j === 0 || j === 11 || ((i === ab0 || i === ab1) && j > 0), pl = (i + (j >> 2)) % 5; R.pset(X(i), suelo - 14 + j, bo ? P[0] : j === 4 || j === 8 ? P[4] : pl === 0 ? P[1] : pl === 2 ? P[3] : P[2]); } }
}

function m_orilla(R, t, o) {
  // el cielo y sus nubes se ven solo por encima de las mesas, los árboles y la pared
  const c = m_fijo(R, 'orillaC', () => m_orillaCielo(R)), b = m_fijo(R, 'orilla', () => { for (let i = 0; i < 57600; i++) R.buf[i] = 0; m_orillaFijo(R); }, false); m_nubes(R, t, m_ONUBES, 92, 330); m_buitre(R, t, 96, 34, 26, 0.35, 0); m_buitre(R, t, 124, 48, 18, -0.42, 2);
  const B = R.buf; for (let i = 0; i < 57600; i++) if (b[i]) B[i] = b[i];
  // el reflejo del agua: un búfer aparte con el cielo y la pared
  m_agua(R, m_reflejoOrilla(R, c, b), t, 112, 319, m_OLIN, m_OBOR, { k: 1.5, prof: 34, tinta: 0.34 });
  for (let k = 0; k < 3; k++) { const T = (t + k * 1.9) % 5, u = T / 2.4; if (u < 1) m_aro(R, [176, 246, 292][k], [116, 124, 132][k], 2 + u * 15, 1 - u); }
  for (let x = 160; x < 320; x++) { const w = m_OW(x), al = 10 + (x - 160) * 0.12; for (let y = Math.round(w - al); y < w; y++) { const q = 1 - Math.abs(Math.sin(x * 0.2 + Math.sin(y * 0.45 + t) * 1.4 + t * 0.6) + Math.sin(x * 0.14 - y * 0.5 - t * 0.8)) * 1.25; if (q > 0.2) m_tin(R, x, y, hex('#ffeeb8'), q * 0.5 * (1 - (w - y) / al)); } }
  m_luzSimbolo(R, 195, 71, 0.9, 18, t, o.luz ?? 0);
  // los álamos de lejos, la bandera de una boya de buceo que cabecea, los juncos
  for (const [x, y, a, b2, s] of [[18, 82, 13, 10, 185], [44, 84, 10, 8, 186], [100, 84, 10, 8, 188], [145, 79, 11, 10, 204]]) m_hojas(R, x, y, a, b2, t, s, 16);
  { const x = 226, y = 119 + Math.round(Math.sin(t * 1.5) * 1), i2 = Math.round(Math.sin(t * 1.5 + 0.7) * 1.4); m_aro(R, x, y + 1, 6 + Math.sin(t * 1.5), 0.8); R.disco(x, y - 2, 3, m_K); R.disco(x, y - 3, 2, hex('#f07030')); R.pset(x - 1, y - 4, hex('#ffd0a0')); R.linea(x, y - 5, x + i2, y - 16, hex('#e8e4d8')); for (let i = 0; i < 9; i++) for (let j = 0; j < 6; j++) { const w = Math.round(Math.sin(t * 5 - i * 0.7) * 0.8); R.pset(x + i2 + 1 + i, y - 16 + j + w, Math.abs(j - i * 0.62) < 1 ? hex('#fff6ea') : hex('#d83a30')); } }
  m_junco(R, 120, 112, 6, 18, t, 41); m_junco(R, 140, 126, 6, 20, t, 42); m_junco(R, 286, 142, 6, 24, t, 43); m_junco(R, 312, 146, 8, 34, t, 44); m_libelula(R, t, 180, 112, 1, { ax: 50 }); m_golondrina(R, t, 210, 60, 60, 9, 0.8, 1); m_golondrina(R, t, 240, 40, 50, 9, -0.7, 2.6);
  // el termo con su taza que humea en la puerta de la camioneta, el hornillo con la cafetera, la red con las aletas y un tanque de pie
  m_termo(R, 108, 138, t); m_hornillo(R, 219, 160, t); m_tanque(R, 124, 160, t); m_cuervo(R, 247, 143, t);
  for (const [x, y] of [[101, 169], [109, 171]]) { R.poligono([[x, y], [x + 4, y - 3], [x + 14, y - 4], [x + 15, y], [x + 2, y + 1]], m_K); R.poligono([[x + 2, y - 1], [x + 5, y - 2], [x + 13, y - 3], [x + 13, y - 1]], hex('#f0c030')); R.linea(x + 7, y - 2, x + 12, y - 2, hex('#b88a10')); }
  for (let k = 0; k < 6; k++) { const T = (t * 1.4 + k * 0.37) % 1, x = [160, 164, 170, 194, 199, 203][k]; if (T < 0.7) R.pset(x, Math.round(148 + T * T * 24), hex('#d4f4f4')); }   // las gotas que les escurren
  m_salvia(R, 300, 162, 9, t, 3); m_hierba(R, 276, 158, 8, t, 1); m_pelusas(R, t, 10, 0, 60, 320, 160, 202); m_mariposa(R, t, 270, 138, 2, '#f4f0e0');
  m_guarda(R, 'orilla', 88, 134, 118, 152);
  return { suelo: 160, libre: [146, 212], asiento: [90, 145], agua: { x0: 112, x1: 319 }, simbolo: [195, 71], cuervo: [247, 129], termo: [108, 130], cafetera: [219, 146], boya: [226, 117], horizonte: 90, puerta: { x0: 90, x1: 110, y: 139 } };
}

// m_reflejoOrilla: lo que refleja el agua de lado (la pared y, donde no hay pared, el cielo)
function m_reflejoOrilla(R, c, b) { if (!m_B.has('orillaR')) { const r = new Uint32Array(57600); for (let i = 0; i < 57600; i++) r[i] = b[i] || c[i]; m_B.set('orillaR', r); } return m_B.get('orillaR'); }

// m_luzSimbolo: el símbolo encendido, con su resplandor de radio r, si l > 0
function m_luzSimbolo(R, x, y, s, r, t, l) { if (l <= 0) return; for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i, j) / r; if (d < 1 && z_bay(x + i, y + j) < (1 - d) * 1.3) m_tin(R, x + i, y + j, C.luz, l * (1 - d) * 0.4); } simbolo(R, x, y, s, t, { luz: l }); }

// m_termo, m_hornillo y m_tanque: el termo a cuadros con la taza que humea; el hornillo de gas con la cafetera azul que hierve; un tanque de aire amarillo de pie con su regulador
function m_humo(R, x, y, t, n = 5, alto = 14, c = '#fff8ee') { for (let k = 0; k < n; k++) { const u = (t * 0.45 + k / n) % 1, X = Math.round(x + Math.sin(u * 5 + k + t) * (1 + u * 2)), Y = Math.round(y - u * alto); m_tin(R, X, Y, hex(c), (1 - u) * 0.75); m_tin(R, X + 1, Y, hex(c), (1 - u) * 0.4); m_tin(R, X, Y - 1, hex(c), (1 - u) * 0.4); } }

function m_termo(R, x, y, t) { m_chapa(R, x - 7, y - 11, x - 3, y, m_P('#4a1418', '#8a2224', '#c83a34', '#e8604e', '#f89a84', '#ffd0c0'), { cil: 'v', r: 0 }); for (let j = 0; j < 9; j += 3) R.rect(x - 6, y - 9 + j, x - 4, y - 9 + j, hex('#2a4a3a')); m_chapa(R, x - 7, y - 14, x - 3, y - 11, m_P('#5a5e6c', '#9aa0ae', '#ccd2da', '#f0f4f6', '#ffffff', '#ffffff'), { r: 0 }); R.rect(x - 1, y - 4, x + 2, y, m_K); R.rect(x, y - 3, x + 1, y - 1, hex('#e8ecf0')); m_humo(R, x + 1, y - 5, t); }

function m_hornillo(R, x, y, t) { m_sombra(R, x, y, 10, 2); m_chapa(R, x - 8, y - 5, x + 8, y - 1, m_P('#10281c', '#2a5a3c', '#3f8a56', '#66b478', '#a0dca0', '#d8f8d0'), { r: 0 }); R.rect(x - 7, y, x - 6, y, m_K); R.rect(x + 6, y, x + 7, y, m_K); R.disco(x + 5, y - 3, 1, hex('#e8d060')); R.rect(x - 6, y - 7, x + 5, y - 7, m_K); for (let i = -3; i <= 3; i++) { const l = 1 + Math.round(Math.abs(Math.sin(t * 13 + i * 2))); R.rect(x + i, y - 7 - l, x + i, y - 7, i % 2 ? hex('#6ac8ff') : hex('#ffe08a')); } const v = Math.sin(t * 17) > 0.7 ? 1 : 0; m_chapa(R, x - 5, y - 19 - v, x + 5, y - 8 - v, m_P('#101c48', '#1f3f8e', '#2f62c4', '#5a92e8', '#a8d0ff', '#ffffff'), { r: 2, cil: 'v' }); for (const [i, j] of [[-3, 4], [1, 7], [3, 3], [-1, 9]]) R.pset(x + i, y - 19 + j - v, hex('#dceaff')); R.rect(x - 4, y - 21 - v, x + 4, y - 20 - v, m_K); R.pset(x, y - 22 - v, hex('#e8ecf0')); R.linea(x + 5, y - 14 - v, x + 8, y - 18 - v, m_K); R.linea(x + 6, y - 13 - v, x + 9, y - 17 - v, hex('#2f62c4')); R.rect(x - 8, y - 17 - v, x - 7, y - 11 - v, m_K); m_humo(R, x + 9, y - 19, t, 6, 20); }

function m_tanque(R, x, y, t) { m_sombra(R, x + 1, y, 7, 2); m_chapa(R, x - 4, y - 24, x + 4, y, m_P('#4a3a08', '#b88a10', '#f0c030', '#ffe070', '#fff4b0', '#ffffff'), { r: 3, cil: 'v' }); R.rect(x - 4, y - 3, x + 4, y - 1, hex('#26242e')); for (const j of [18, 9]) { R.rect(x - 4, y - j, x + 4, y - j + 1, hex('#26242e')); R.pset(x + 1, y - j, hex('#c8ccd6')); } R.rect(x - 1, y - 28, x + 1, y - 25, hex('#8a90a0')); R.rect(x - 3, y - 29, x + 3, y - 28, m_K); const S = m_curva([[x + 2, y - 28], [x + 8, y - 24], [x + 7, y - 14], [x + 10, y - 6 + Math.sin(t * 1.4) * 0.6]], 12); for (const [a, b] of S) { R.pset(Math.round(a), Math.round(b), m_K); R.pset(Math.round(a) + 1, Math.round(b), hex('#4a4a58')); } R.rect(x + 8, y - 6, x + 12, y - 3, m_K); R.pset(x + 9, y - 5, hex('#f0c030')); }

// por delante: las piernas de Child, que cuelgan de la puerta de la camioneta y se balancean
function m_orillaD(R, t) { m_pon(R, 'orilla'); m_piernas(R, 97, 136, 11, t, 1, 1.2); m_junco(R, 6, 186, 7, 34, t, 45, 2); m_junco(R, 316, 188, 6, 44, t, 46, 2); m_hierba(R, 24, 179, 9, t, 7); }

// m_KT: la tierra roja del llano
const m_KT = m_P('#6a3426', '#8a4a32', '#a86244', '#c07c56', '#d4986c', '#e4b48a', '#f0cca4');

// los postes, del más cercano al más lejano: [x, la fila donde pisan]; el tercero lleva el cartel; m_KH: lo que mide cada uno
const m_KP = [[46, 178], [127, 160], [181, 148], [219, 139.5], [248, 133], [269, 128.5], [284, 125], [297, 122], [306, 120], [314, 118]], m_KH = (y) => (y - 84) * 0.36;

const m_KRISCO = (x) => (x < 104 ? 40 + Math.pow(x / 104, 1.7) * 44 + Math.sin(x * 0.11) * 2.4 : 92), m_KDOMO = (x) => 46 + Math.pow(Math.abs(x - 238) / 98, 2.6) * 40 + Math.sin(x * 0.09) * 1.6 - (x > 268 ? 0 : 6) * Math.exp(-Math.pow((x - 214) / 34, 2));

const m_KNUBES = [[30, 34, 26, 11, 1, 11], [128, 54, 44, 22, 0.7, 12], [236, 38, 26, 9, 1.4, 13], [180, 28, 18, 6, 1.9, 14], [90, 70, 24, 8, 2.1, 15], [310, 60, 24, 9, 1.2, 16]];

function m_cercaFijo(R) {
  // al fondo, una mesa azulada
  for (let x = 60; x < 180; x++) { const c = 74 + (m_vn(Math.floor(x / 10) * 0.7, 1, 210) - 0.5) * 8; for (let y = Math.round(c); y < 94; y++) { const q = y - c, v = 5 + (q < 1 ? 1.6 : 0) + (q > 4 && q < 7 ? 1.4 : 0) + (m_vn(x * 0.5, y * 0.12, 211) - 0.5) * 2.4; R.pset(x, y, z_mez(m_ra(m_RO, v, x, y), hex('#a8b4d8'), 0.42)); } }
  // el risco de la izquierda y el domo de la derecha, con la concha donde está la laguna
  m_muro(R, 0, 0, 104, 96, { arriba: m_KRISCO, esc: 0.75, sem: 634, curva: (x) => -x * 0.16, franjas: [[62, 5], [84, 4]], manchas: [[24, 5, 40, 92, 0.8], [58, 4, 50, 92, 0.7]], tono: 5.2, luz: (x) => -m_tr(x, 30, 0) * 1 });
  const con = (x, y) => Math.pow(Math.pow(Math.abs(x - 214) / 48, 2.4) + Math.pow(Math.abs(y - 96) / 40, 2.4), 1 / 2.4);
  m_muro(R, 134, 0, 319, 96, { arriba: m_KDOMO, esc: 0.62, sem: 631, curva: (x) => Math.pow((x - 220) / 100, 2) * 14, franjas: [[62, 3.4], [73, 4], [83, 3]], manchas: [[190, 4, 58, 92, 1], [206, 3, 58, 88, 0.7], [240, 5, 58, 94, 1], [286, 4, 50, 96, 0.8]], tono: 5.5, luz: (x, y) => { const d = con(x, y); return d < 1 ? (d > 0.72 && y < 88 ? -2.6 + (1 - d) * 2 : -0.6) + (x - 214) / 48 * 0.7 : d < 1.05 ? 1.3 : 0.2 - (y - m_KDOMO(x)) * 0.006 - m_tr(x, 285, 319) * 0.8; } });
  for (let x = 0; x < 320; x++) { const y = Math.round(x < 104 ? m_KRISCO(x) : x > 134 ? m_KDOMO(x) : 999); if (y > 96) continue; R.pset(x, y, m_RO[8]); R.pset(x, y + 1, m_RO[7]); if (h(x, 1, 212) < 0.16) { const r = 1 + Math.round(h(x, 2, 212) * 2); for (let j = 0; j <= r; j++) for (let i = -r; i <= r; i++) if (Math.hypot(i, j) <= r) R.pset(x + i, y - j, m_HO[j === r ? 3 : 1 + ((x + i) & 1)]); } }   // enebros en lo alto
  simbolo(R, 226, 74, 0.55, 0);
  // el llano de arena roja, en perspectiva, y el camino de tierra con sus dos rodadas
  for (let y = 93; y < 180; y++) { const dz = y - 84, prof = 900 / dz; for (let x = 0; x < 320; x++) { const z = m_tr(y, 93, 180), cx = lerp(214, 146, Math.pow(z, 0.9)), an = lerp(4, 96, z), q = (x - cx) / an, X = (x - 200) * 14 / dz, n = m_vn(X * 0.6, prof * 0.6, 213), g = h(x, y, 215); let v, P = m_AR;
    if (Math.abs(q) < 0.62 + (n - 0.5) * 0.07) { const ro = Math.min(Math.abs(q - 0.36), Math.abs(q + 0.36)); v = 5.1 + (m_fb(X * 0.5, prof * 0.5, 214) - 0.5) * 2.2 - (ro < 0.1 ? 1.5 : ro < 0.13 ? -0.8 : 0) + (Math.abs(q) < 0.1 && n > 0.62 ? -1.4 : 0); if (ro < 0.1 && (y + Math.round(x * 0.2)) % 4 === 0) v -= 0.7; } else { P = m_KT; v = 3.3 + (m_fb(X * 0.45, prof * 0.45, 216) - 0.5) * 4.2 + (Math.abs(q) < 0.68 ? -0.6 : 0) + (y < 98 ? 0.6 : 0); } if (g < 0.016) v -= 1.6; else if (g > 0.99) v += 1.4;
    R.pset(x, y, m_ra(P, v, x, y, 0.6)); } }
  // la laguna a lo lejos, con sus álamos y sus juncos
  for (let x = 172; x <= 256; x++) { const u = (x - 214) / 42, a = Math.round(7 * Math.sqrt(1 - u * u)); for (let y = 92; y < 92 + a; y++) R.pset(x, y, y < 94 ? m_AG[1] : z_mez(m_ra(m_AG, 2.5 + (y - 92) * 0.45, x, y), R.pget(x, 184 - y * 1), 0.18)); if (a > 0) R.pset(x, 92 + a, m_AR[6]); }
  for (const [x, y, a, b, s] of [[164, 78, 9, 11, 217], [174, 82, 8, 9, 218]]) { m_tronco(R, x, 98, 80, 1, 0.8, s); m_copa(R, x, y, a, b, s, 18); } for (let k = 0; k < 26; k++) { const x = 178 + (k % 2 ? 60 : 0) + h(k, 1, 219) * 18; R.linea(x, 98, x + (k % 3) - 1, 94 - (k % 3), m_JU[1 + k % 4]); }
  // la camioneta crema, parada junto al agua
  { const x = 118, y = 112, c = m_P('#4a3a34', '#d0bc94', '#ead9b2', '#fffaf0'); m_sombra(R, x + 14, y, 17, 2, 0.45); R.rect(x, y - 8, x + 28, y - 2, c[0]); R.rect(x + 1, y - 7, x + 27, y - 3, c[1]); R.rect(x + 1, y - 7, x + 27, y - 6, c[2]); R.rect(x + 1, y - 5, x + 27, y - 5, hex('#c86a2c')); R.poligono([[x + 13, y - 8], [x + 15, y - 14], [x + 22, y - 14], [x + 24, y - 8]], c[0]); R.poligono([[x + 14, y - 8], [x + 16, y - 13], [x + 21, y - 13], [x + 23, y - 8]], c[2]); R.rect(x + 17, y - 12, x + 20, y - 9, hex('#6a98b0')); for (const i of [6, 22]) { R.disco(x + i, y - 2, 3, m_K); R.pset(x + i, y - 2, hex('#b8bec8')); } }
  // las matas del llano, cada vez más grandes hacia acá, en filas que se cruzan: artemisa, hierba dorada y alguna flor
  const M = []; for (let k = 0; k < 210; k++) { const z = Math.pow(h(k, 1, 226), 1.7), y = 97 + z * 74, x = h(k, 2, 226) * 328 - 4, cx = lerp(214, 146, Math.pow(z, 0.9)), an = lerp(4, 96, z); if (Math.abs((x - cx) / an) < 0.74 || (x > 112 && x < 150 && y < 114) || (Math.abs(x - 80) < 30 && Math.abs(y - 166) < 9) || (x > 90 && x < 142 && y > 150)) continue; M.push([x, y, z, k]); }
  M.sort((a, b) => a[1] - b[1]); for (const [x, y, z, k] of M) { const X = Math.round(x), Y = Math.round(y); if (k % 3 === 0) m_hierba(R, X, Y, 3 + z * 6, 0, k, [m_AR[1], m_AR[3], m_AR[5], m_AR[6], m_AR[7]]); else m_salvia(R, X, Y, 2 + z * 6.5 + h(k, 3, 226) * 2, 0, k); if (k % 11 === 0) for (let q = 0; q < 4; q++) R.pset(X - 3 + q * 2, Y - 3 - Math.round(z * 5) - (q % 2), hex(k % 2 ? '#f0c040' : '#e86a5a')); }
  // los postes apilados, la caja de grapas y la tierra removida donde va el último
  m_sombra(R, 80, 171, 24, 3, 0.4); for (const [x, y] of [[60, 170], [64, 166], [62, 162]]) { m_chapa(R, x, y - 4, x + 34, y, m_MA, { cil: 'h', r: 1, roce: 9 + y }); R.disco(x + 34, y - 2, 2, m_MA[0]); R.disco(x + 34, y - 2, 1, m_MA[5]); }
  for (let k = 0; k < 70; k++) { const a = h(k, 1, 220) * 6.283, q = Math.sqrt(h(k, 2, 220)); R.pset(Math.round(127 + Math.cos(a) * 11 * q), Math.round(160 + Math.sin(a) * 3 * q), m_AR[k % 3 === 0 ? 5 : 1 + (k % 2)]); }
}

// m_poste: un poste de madera vieja, partido y con vetas, clavado en (x, y), de alto H y medio ancho a; ladea: lo que tiembla la punta
function m_poste(R, x, y, H, a, sem, ladea = 0) { for (let j = 0; j <= H; j++) { const u = j / H, w = a * (1 - u * 0.08), cx = x + Math.sin(u * 5 + sem) * 0.5 + ladea * u; for (let i = -Math.round(w); i <= Math.round(w); i++) { const X = Math.round(cx + i), Y = Math.round(y - j), q = i / Math.max(1, w); let v = 3 - q * 1.5 + (m_vn(X * 1.1, Y * 0.13, sem) - 0.5) * 2.4 + (j > H - 1.6 ? 1.4 : 0); if (a > 1.6 && Math.abs(q) > 0.9) v = 0; if (j === Math.round(H)) v = a > 1.6 ? 0 : 5; R.pset(X, Y, m_ra(m_MA, v, X, Y, 0.4)); } } }

// m_alambre: tres hilos de alambre entre dos postes [x, y], con sus púas y su comba; u 0–1: hasta dónde está tendido; devuelve la punta
function m_alambre(R, a, b, t, u = 1) { let fin = b; for (let k = 0; k < 3; k++) { const f = [0.9, 0.62, 0.34][k], ya = a[1] - m_KH(a[1]) * f, yb = b[1] - m_KH(b[1]) * f, L = Math.max(4, Math.abs(b[0] - a[0])), n = Math.ceil(L * u); for (let i = 0; i <= n; i++) { const q = i / L, x = Math.round(lerp(a[0], b[0], q)), y = lerp(ya, yb, q) + Math.sin(q * Math.PI) * (a[1] - 84) * 0.02 * (1 + 0.3 * Math.sin(t * 1.6 + k + a[0])), Y = Math.round(y); R.pset(x, Y, (x + k) % 7 === 0 ? hex('#f4f0e8') : hex('#5a5460')); if (a[1] > 135 && (i + k * 5) % 13 === 0) { R.pset(x, Y - 1, hex('#8a8490')); R.pset(x + 1, Y + 1, hex('#8a8490')); } if (k === 0 && i === n) fin = [x, Y]; } } return fin; }

// m_rollo: EL ROLLO DE ALAMBRE que sostiene Atom, con su centro en (x, y) y radio r (6): se pinta después de él
export function m_rollo(R, x, y, t, r = 6) { for (let a = 0; a < 6.283; a += 0.08) for (let q = 0; q < 4; q++) { const rr = r - q + Math.sin(a * 5 + q * 1.4) * 0.6; R.pset(Math.round(x + Math.cos(a + t * 0.2) * rr), Math.round(y + Math.sin(a + t * 0.2) * rr), q === 0 ? m_K : q === 3 ? hex('#3a3c4a') : hex(Math.floor(a * 4 + q) % 3 ? '#a0a6b4' : '#eaeef2')); } for (let k = 0; k < 5; k++) { const a = k * 1.256 + t * 0.2; R.pset(Math.round(x + Math.cos(a) * (r + 1)), Math.round(y + Math.sin(a) * (r + 1)), hex('#d4dae0')); } }

// m_mazo: EL MAZO de Child: la mano en (x, y), el mango hacia ang (radianes; −1,57, derecho hacia arriba) y largo L (16); se pinta después de él. Devuelve la cabeza
export function m_mazo(R, x, y, ang, L = 16) { const c = Math.cos(ang), s = Math.sin(ang); for (let i = -3; i <= L; i++) { const X = Math.round(x + c * i), Y = Math.round(y + s * i); R.pset(X, Y - 1, m_K); R.pset(X, Y + 1, m_K); R.pset(X + 1, Y, m_K); R.pset(X - 1, Y, m_K); } for (let i = -3; i <= L; i++) R.pset(Math.round(x + c * i), Math.round(y + s * i), m_MA[4]); const hx = x + c * L, hy = y + s * L; for (let u = -6; u <= 6; u += 0.5) for (let v = -3.4; v <= 3.4; v += 0.5) { const X = Math.round(hx - s * u + c * v), Y = Math.round(hy + c * u + s * v), bo = Math.abs(u) > 5.2 || Math.abs(v) > 2.6; R.pset(X, Y, bo ? m_K : Math.abs(u) > 3.6 ? m_ME[3] : m_MA[v < -0.6 ? 4 : v > 1 ? 2 : 3]); } return [Math.round(hx), Math.round(hy)]; }

// m_vaca: una vaca Hereford (parda, con la cara blanca) que mira: rumia, mueve una oreja, espanta moscas con la cola; (x, y) el pie de las patas de delante, mira hacia nosotros
function m_vaca(R, x, y, t) {
  const P = m_P('#2a100c', '#6a2a1a', '#92402a', '#b85c3c', '#d88058'), B = m_P('#8a7a72', '#d8ccc0', '#f8f0e4'), { rect, pset } = R; m_sombra(R, x + 14, y, 22, 2, 0.4);
  for (const [i, s] of [[2, 0], [7, 1], [26, 0], [31, 1]]) { rect(x + i - 1, y - 9, x + i + 3, y + (s ? -1 : 0), P[0]); rect(x + i, y - 9, x + i + 2, y - 3 - s, P[s ? 1 : 2]); rect(x + i, y - 3 - s, x + i + 2, y - 1 - s, B[s ? 0 : 1]); }
  for (let j = 0; j <= 15; j++) for (let i = 0; i <= 36; i++) { const ex = Math.max(4 - i, i - 32, 0), ey = Math.max(4 - j, j - 12, 0); if (Math.hypot(ex, ey) > 4.4) continue; const bo = Math.hypot(ex, ey) > 3.5 || j === 0 || j === 15; const v = 3.2 - j * 0.16 + (m_vn(i * 0.35, j * 0.4, 221) - 0.5) * 1.5 + (Math.abs(i - 26) < 1.2 && j < 9 ? -0.8 : 0); const blanco = (i < 7 && j < 5 && j > 0) || (j > 11 && i > 6); pset(x + i - 1, y - 23 + j, bo ? P[0] : blanco ? m_ra(B, 1.6 + (j < 5 ? 0.6 : -0.4), i, j, 0.5) : m_ra(P, v, x + i, y + j, 0.5)); }
  { const s = Math.sin(t * 2.2) * 3 + Math.sin(t * 5.3) * 1.4; for (let k = 0; k <= 13; k++) { const u = k / 13, X = Math.round(x + 35 + 2 * Math.sin(u * 3) + s * u * u), Y = Math.round(y - 20 + k); pset(X, Y, P[1]); pset(X + 1, Y, P[0]); if (k > 10) { pset(X - 1, Y, B[1]); pset(X, Y, B[2]); } } }   // la cola
  const cab = Math.round(Math.sin(t * 0.8) * 1), cx = x - 1, cy = y - 24 + cab, ru = Math.sin(t * 5.4), or = Math.sin(t * 1.7) > 0.82 ? 2 : 0;   // la cabeza, de frente
  for (const s of [-1, 1]) { rect(cx + s * 6 - (s < 0 ? 4 : 0), cy - 4 + (s > 0 ? or : 0), cx + s * 6 + (s > 0 ? 4 : 0), cy - 1 + (s > 0 ? or : 0), P[0]); rect(cx + s * 6 - (s < 0 ? 3 : 0), cy - 3 + (s > 0 ? or : 0), cx + s * 6 + (s > 0 ? 3 : 0), cy - 2 + (s > 0 ? or : 0), P[2]); pset(cx + s * 5, cy - 6, m_K); pset(cx + s * 6, cy - 7, hex('#e8dcc0')); pset(cx + s * 6, cy - 6, hex('#e8dcc0')); pset(cx + s * 6, cy - 8, hex('#e8dcc0')); }
  for (let j = -6; j <= 10; j++) for (let i = -7; i <= 7; i++) { const w = j < 1 ? 6.2 : j < 5 ? 5.2 : 5.8 + (ru > 0 && j > 6 ? 0.5 : 0); if (Math.abs(i) > w || (Math.abs(i) > w - 1.4 && (j === -6 || j === 10))) continue; const bo = Math.abs(i) > w - 1 || j === -6 || j === 10; pset(cx + i + (j > 5 ? Math.round(ru * 0.7) : 0), cy + j, bo ? P[0] : j > 5 ? (j > 8 ? hex('#c88a80') : hex('#e8b0a4')) : Math.abs(i) > 3.4 && j < 1 ? P[3] : m_ra(B, 2 - Math.max(0, i) * 0.16, i, j, 0.4)); }
  for (const s of [-1, 1]) { const ci = (t % 3.7) < 0.14; rect(cx + s * 4 - 1, cy - 1, cx + s * 4, cy + (ci ? -1 : 1), m_K); if (!ci) pset(cx + s * 4 - 1, cy - 1, hex('#ffffff')); pset(cx + s * 2 + Math.round(ru * 0.7), cy + 7, m_K); } pset(cx + 7 + Math.round(ru * 1.2), cy + 9, m_JU[3]); pset(cx + 8 + Math.round(ru * 1.2), cy + 8, m_JU[4]); pset(cx + 6, cy + 9, m_JU[2]);
  for (let k = 0; k < 3; k++) { const a = t * (3 + k) + k * 2; pset(Math.round(x + 24 + Math.cos(a) * (8 + k * 2)), Math.round(y - 27 + Math.sin(a * 1.6) * 4), m_K); }   // las moscas
}

function m_cerca(R, t, o) {
  const c = m_fijo(R, 'cercaC', () => m_cieloFijo(R, 94)), b = m_fijo(R, 'cerca', () => { for (let i = 0; i < 57600; i++) R.buf[i] = 0; m_cercaFijo(R); }, false); void c; m_nubes(R, t, m_KNUBES, 93, 330); m_buitre(R, t, 200, 30, 30, 0.33, 0); m_buitre(R, t, 160, 40, 20, -0.4, 2);
  const B = R.buf; for (let i = 0; i < 57600; i++) if (b[i]) B[i] = b[i];
  // la sombra de una nube que cruza el llano, los brillos de la laguna, un remolino de polvo a lo lejos
  { const X = ((t * 9) % 460) - 70; for (let y = 95; y < 132; y++) for (let x = Math.max(0, Math.round(X - 60)); x < Math.min(320, X + 60); x++) { const d = Math.hypot((x - X) / 58, (y - 113) / 16) + (m_vn(x * 0.08, y * 0.2, 222) - 0.5) * 0.4; if (d < 1) m_tin(R, x, y, hex('#3a2a50'), d > 0.85 ? 0.12 : 0.24); } }
  for (let x = 176; x < 252; x++) for (let y = 94; y < 98; y++) if (R.pget(x, y) !== m_AR[6] && Math.sin(x * 0.5 + y * 2 - t * 1.5) + Math.sin(x * 0.17 + t) > 1.4) m_tin(R, x, y, m_AG[8], 0.75);
  { const X = 40 + ((t * 3.4) % 70); for (let k = 0; k < 60; k++) { const u = k / 60, w = 1 + u * 5, a = t * 7 + k * 0.9; m_tin(R, Math.round(X + Math.cos(a) * w + Math.sin(t + u * 4) * 2), Math.round(102 - u * 26), m_AR[5], 0.5 * (1 - u * 0.6)); } }
  for (const [x, y, a, b2, s] of [[164, 78, 9, 11, 217], [174, 82, 8, 9, 218]]) m_hojas(R, x, y, a, b2, t, s, 20);
  { const T = t % 8, x = 268, y = 112, a = m_su(m_tr(T, 1, 1.4)) - m_su(m_tr(T, 6, 6.4)); if (a > 0) { const P = m_P('#5a4634', '#a08058', '#d8bc90'), Y = Math.round(y - a * 5), o2 = Math.sin(t * 3) > 0.7 ? 1 : 0; R.rect(x - 2, Y - 3, x + 1, Y, P[1]); R.pset(x - 1, Y - 2, m_K); R.pset(x + 1, Y, P[2]); R.rect(x - 2, Y - 8 + o2, x - 2, Y - 4, P[1]); R.rect(x, Y - 8, x, Y - 4, P[2]); R.pset(x - 2, Y - 8 + o2, P[0]); R.pset(x, Y - 8, P[0]); m_salvia(R, 268, 113, 4, t, 268); } }   // la liebre que se asoma detrás de una mata
  m_vaca(R, 233, 134, t);
  // la cerca: del fondo hacia acá; los alambres ya tendidos y, con o.alambre, los que faltan
  const al = Math.max(0, Math.min(1, o.alambre ?? 0)), cl = Math.max(0, Math.min(1, o.clava ?? 0));
  for (let k = m_KP.length - 1; k >= 2; k--) { const [x, y] = m_KP[k]; if (k > 2) m_alambre(R, m_KP[k], m_KP[k - 1], t); m_sombra(R, x + 2, y, 3 + (y - 118) * 0.12, 1, 0.4); m_poste(R, x, y, m_KH(y), 0.6 + (y - 84) * 0.034, k, 0); }
  // el cartel de «aquí no se cava»: una pala en su círculo rojo, que se mece con el viento
  { const x = 181, y = 137 + Math.round(Math.sin(t * 1.4) * 0.6); m_chapa(R, x - 8, y - 8, x + 8, y + 7, m_P('#3a2a24', '#c8bca4', '#e8dfc8', '#f8f2e0', '#fffdf4', '#ffffff'), { r: 1, tono: 3.4 }); for (let a = 0; a < 6.283; a += 0.1) for (const r of [5.4, 6]) R.pset(Math.round(x + Math.cos(a) * r), Math.round(y - 0.5 + Math.sin(a) * r), hex('#d83a30')); R.linea(x, y - 5, x, y + 1, hex('#5a3a28')); R.rect(x - 1, y - 5, x + 1, y - 5, hex('#5a3a28')); R.rect(x - 1, y + 1, x + 1, y + 3, hex('#4a5264')); R.linea(x - 4, y - 4, x + 4, y + 4, hex('#d83a30')); R.pset(x - 7, y - 7, m_K); R.pset(x + 7, y - 7, m_K); }
  // el último poste: baja a golpes de mazo (o.clava), y con cada golpe tiembla y salta tierra
  const [px, py] = m_KP[1], gol = 5, f = cl * gol, n = Math.floor(f), e = f - n, Hp = lerp(37, m_KH(py), Math.min(1, (n + m_tr(e, 0.55, 0.7)) / gol)), viv = cl > 0 && cl < 1 && e > 0.55, tie = viv ? (e - 0.55) / 0.45 : 1;
  if (al > 0) m_alambre(R, m_KP[2], m_KP[1], t, Math.min(1, al * 2));
  m_sombra(R, px + 5, py, 9, 1, 0.42); m_poste(R, px, py, Hp, 3.2, 1, viv ? Math.sin(t * 60) * (1 - tie) * 1.6 : 0); for (let i = -5; i <= 5; i++) R.pset(px + i, py + (Math.abs(i) < 3 ? 1 : 0), m_AR[i % 2 ? 1 : 4]); R.rect(px - 3, py, px + 3, py, m_AR[2]);
  if (viv) for (let k = 0; k < 14; k++) { const a = -Math.PI * (0.1 + 0.8 * h(k, n, 223)), v = 10 + h(k, n, 224) * 14; R.pset(Math.round(px + Math.cos(a) * v * tie), Math.round(py + Math.sin(a) * v * tie + 14 * tie * tie), k % 3 ? m_AR[4] : m_AR[1]); }
  // la mata rodadora que cruza el camino, la hierba, las mariposas
  { const T = (t + 3) % 11, x = -12 + T * 34, sa = Math.abs(Math.sin(T * 3.2)) * 7; if (x < 334) { m_sombra(R, x, 121, 6, 1, 0.3); for (let k = 0; k < 60; k++) { const a = k * 2.4 + T * 4, r = 2 + (k % 5); R.pset(Math.round(x + Math.cos(a) * r), Math.round(115 - sa + Math.sin(a) * r), m_MA[2 + k % 4]); } } }
  for (const [x, y, a, s] of [[24, 150, 7, 1], [40, 160, 8, 2], [274, 146, 7, 3], [292, 152, 8, 4], [308, 140, 6, 5], [246, 158, 6, 6]]) m_hierba(R, x, y, a, t, s, [m_JU[1], m_JU[2], m_AR[4], m_AR[6], m_AR[7]]);
  m_salvia(R, 300, 164, 11, t, 6); m_salvia(R, 276, 168, 7, t, 7); m_mariposa(R, t, 262, 150, 1); m_mariposa(R, t + 4, 40, 142, 3, '#f4f0e0'); m_pelusas(R, t, 8, 0, 50, 320, 160, 225);
  return { suelo: 160, libre: [84, 214], poste: [px, Math.round(py - Hp)], golpe: viv, golpes: gol, cartel: [181, 137], vaca: [232, 110], alambre: [181, Math.round(148 - m_KH(148) * 0.9)], horizonte: 93, laguna: { x0: 172, x1: 256, y0: 92, y1: 99 } };
}

// por delante: el poste más cercano con sus alambres, que salen por la izquierda, y la artemisa de la esquina
function m_cercaD(R, t, o) {
  const al = Math.max(0, Math.min(1, o.alambre ?? 0)); if (al > 0.5) m_alambre(R, m_KP[1], m_KP[0], t, al * 2 - 1); m_alambre(R, m_KP[0], [-16, 192], t); m_sombra(R, 50, 178, 9, 1, 0.42); m_poste(R, 46, 178, m_KH(178), 3.9, 7);
  for (const f of [0.9, 0.62, 0.34]) { const y = Math.round(178 - m_KH(178) * f); R.rect(42, y, 50, y, hex('#c8ccd6')); R.rect(42, y + 1, 50, y + 1, hex('#3a3440')); } m_salvia(R, 16, 180, 14, t, 8); m_hierba(R, 60, 179, 8, t, 9); m_hierba(R, 312, 179, 10, t, 10);
}

// la laguna desde la otra punta: la pared huye hacia la derecha, al punto de fuga (250, 82)
const m_BW = (x) => 82 + (250 - x) * 0.184, m_BA = (x) => 82 - (250 - x) * 0.432, m_BE = (y) => 193 + (m_vn(y * 0.12, 1, 240) - 0.5) * 9 - Math.pow(Math.max(0, 76 - y), 1.35) * 0.18;

const m_BMAPA = (x, y) => { const d = Math.max(4, 250 - x); return [20 + (1 / d - 0.004) / 0.012667 * 280, ((y - 82) / d + 0.432) / 0.616 * 112]; };

const m_BLIN = Array.from({ length: 320 }, (_, x) => Math.round(m_BW(Math.min(198, x)))), m_BBOR = Array.from({ length: 320 }, (_, x) => { if (x > 236) return 0; const u = (236 - x) / 236; return Math.round(m_BLIN[x] + 1 + 26 * Math.pow(Math.min(1, u * 2.6), 0.62) - u * 9 + Math.sin(x * 0.1) * 1.2); });

const m_BNUBES = [[250, 74, 58, 40, 0.6, 21], [120, 30, 26, 9, 1.5, 22], [300, 84, 34, 12, 1.1, 23], [200, 40, 20, 8, 1.8, 24], [20, 60, 30, 12, 1, 25]];

function m_bombaFijo(R) {
  for (let x = 176; x < 320; x++) { const c1 = 72 + (m_vn(Math.floor(x / 11) * 0.7, 1, 241) - 0.5) * 12 - (x > 270 ? (x - 270) * 0.1 : 0), c2 = 81 + (m_vn(Math.floor(x / 7) * 0.6, 2, 242) - 0.5) * 7; for (let y = Math.round(c1); y < 96; y++) { const q = y - c1, v = 5.2 + (q < 1 ? 1.6 : 0) + (q > 4 && q < 7 ? 1.4 : 0) + (m_vn(x * 0.5, y * 0.1, 243) - 0.5) * 2.6; R.pset(x, y, z_mez(m_ra(m_RO, v, x, y), hex('#a8b4d8'), 0.42)); } for (let y = Math.round(c2); y < 98; y++) { const q = y - c2, v = 5 + (q < 1 ? 1.5 : 0) + (m_vn(x * 0.45, y * 0.14, 244) - 0.5) * 2.8; R.pset(x, y, z_mez(m_ra(m_RO, v, x, y), hex('#b0a4c4'), 0.24)); } for (let y = 93; y < 120; y++) R.pset(x, y, m_ra([...m_SA.slice(1, 5), m_AR[4], m_AR[5]], 1.2 + (y - 93) * 0.18 + (m_vn(x * 0.12, y * 0.4, 245) - 0.5) * 3, x, y)); }
  for (const [x, y, a, b, s] of [[206, 86, 11, 9, 246], [226, 88, 8, 7, 247], [304, 86, 11, 9, 248], [318, 90, 8, 7, 249]]) { m_tronco(R, x, 99, 88, 1, 0.8, s); m_copa(R, x, y, a, b, s, 14); }
  m_muro(R, 0, 0, 200, (x) => m_BW(x) + 2, { arriba: m_BA, mapa: m_BMAPA, hueco: (x, y) => x > m_BE(y), sem: 631, curva: (x) => Math.pow((x - 168) / 160, 2) * 8, franjas: m_GFRANJAS, manchas: m_GMANCHAS, tono: 4.8, luz: (x, y) => { const Y = m_BMAPA(x, y)[1]; return (Y < 27 + Math.sin(x * 0.11) * 4 ? -2.4 : Y < 29 + Math.sin(x * 0.11) * 4 ? 0.7 : 0) - m_tr(Y, 98, 112) * 1.4 - m_tr(x, 70, 0) * 0.6; }, tinte: (c, x) => (x > 140 ? z_mez(c, hex('#d8a0a0'), (x - 140) / 60 * 0.26) : c) });
  for (let y = 46; y < 94; y++) { const e = Math.floor(m_BE(y)); for (let i = 0; i < 4; i++) if (R.pget(e - i, y)) R.pset(e - i, y, i < 1 ? m_RO[1] : z_mez(R.pget(e - i, y), m_RO[2], 0.4)); } for (let x = 60; x < 190; x++) { const y = Math.round(m_BA(x)); if (y < 1 || x > m_BE(y) - 1) continue; R.pset(x, y, m_RO[7]); R.pset(x, y + 1, m_RO[5]); if (h(x, 1, 250) < 0.3) for (let i = 1; i < 2 + h(x, 2, 250) * 4; i++) R.pset(x, y - i, m_SA[1 + (x % 3)]); }
  for (let y = 62; y <= 89; y++) for (let x = 157; x <= 181; x++) { const i = (x - 169) / 10, j = (y - 75.5 - (x - 169) * 0.1) / 11.5, d = Math.pow(Math.pow(Math.abs(i), 3) + Math.pow(Math.abs(j), 3), 1 / 3); if (d < 1) R.pset(x, y, d > 0.89 ? (j < 0 ? m_RO[6] : m_RO[1]) : m_ra(m_RO, 2.5 - j * 0.5, x, y, 0.4)); } simbolo(R, 169, 75, 0.8, 0);
  for (let k = 0; k < 19; k++) { const x = 190 - k * 10 + (h(k, 1, 251) - 0.5) * 6, r = (1.6 + h(k, 2, 251) * 3) * (0.6 + (190 - x) / 130); m_piedra(R, x, m_BW(x) + 1 - r * 0.4, r * 1.4, r, k + 3, h(k, 3, 251) < 0.2 ? m_CR : m_RO, { musgo: h(k, 4, 251) < 0.4, corta: Math.round(m_BW(x)) + 1 }); }
  m_arenal(R, 0, (x) => (m_BBOR[x] ? m_BBOR[x] : 104 + Math.sin(x * 0.08) * 1.5), 319, 179, 252, { hor: 100, tono: 5.1 });
  for (let x = 0; x < 237; x++) { const y = m_BBOR[x]; for (let i = 0; i < 6; i++) { const p = R.pget(x, y + i); R.pset(x, y + i, i === 0 ? hex('#5a3a28') : z_mez(p, hex('#6a4226'), [0, 0.6, 0.5, 0.36, 0.22, 0.1][i])); } }
  for (let k = 0; k < 160; k++) { const x = Math.round(214 + h(k, 1, 253) * 106), y = Math.round(103 + h(k, 2, 253) * 14); R.linea(x, y, x + (k % 3) - 1, y - 2 - (k % 3), m_JU[1 + k % 4]); }
  // las rodadas del remolque, el charco de aceite, los tablones donde se apoya, piedras y pisadas
  for (let x = 236; x < 320; x++) for (const y0 of [151, 160]) { const y = Math.round(y0 - (x - 236) * 0.05); R.pset(x, y, m_AR[(x + y0) % 4 === 0 ? 1 : 2]); R.pset(x, y + 1, m_AR[(x + y0) % 4 === 2 ? 1 : 3]); R.pset(x, y + 2, m_AR[6]); }
  for (let j = -4; j <= 4; j++) for (let i = -20; i <= 20; i++) if (Math.hypot(i / 20, j / 4) + (m_vn(i * 0.3 + 9, j * 0.5, 254) - 0.5) * 0.5 < 0.9) m_tin(R, 242 + i, 166 + j, hex('#2a1a24'), 0.5);
  m_chapa(R, 210, 159, 262, 163, m_MA, { r: 0, roce: 12 }); R.rect(211, 164, 261, 164, m_AR[1]); for (const x of [214, 236, 258]) R.pset(x, 161, m_MA[0]);
  for (const [x, y, a, b, k] of [[12, 148, 9, 6, 3], [26, 152, 5, 3, 6], [150, 166, 5, 3, 4], [308, 170, 7, 4, 8]]) { m_sombra(R, x + 2, y + b, a, 1, 0.4); m_piedra(R, x, y, a, b, k); } for (let k = 0; k < 9; k++) { const x = 112 + k * 9, y = 168 + (k % 2) * 3; R.rect(x, y, x + 4, y, m_AR[2]); R.rect(x + 1, y + 1, x + 3, y + 1, m_AR[3]); R.rect(x + 6, y, x + 7, y, m_AR[2]); }
  // el bidón de gasolina, la caja de herramientas abierta y la aceitera
  { const RJ = m_P('#3a0e14', '#8a2224', '#c83a34', '#e8604e', '#f89a84', '#ffd0c0'); m_sombra(R, 306, 160, 9, 2); m_chapa(R, 299, 142, 313, 160, RJ, { r: 1, roce: 14 }); R.linea(301, 145, 311, 157, RJ[1]); R.linea(311, 145, 301, 157, RJ[1]); R.linea(301, 144, 311, 156, RJ[4]); R.rect(302, 138, 309, 139, m_K); R.rect(302, 139, 302, 142, m_K); R.rect(309, 139, 309, 142, m_K); m_chapa(R, 311, 138, 315, 142, RJ, { r: 0 }); }
  { m_sombra(R, 160, 176, 16, 2); m_chapa(R, 146, 167, 174, 176, m_P('#14243a', '#2a4a74', '#3f6ea4', '#6a9cd0', '#a4ccf0', '#e0f0ff'), { r: 1, roce: 15 }); R.rect(148, 168, 172, 169, m_K); R.linea(151, 168, 155, 160, m_ME[4]); R.linea(152, 168, 156, 160, m_ME[2]); R.disco(156, 159, 2, m_ME[3]); R.pset(156, 158, m_K); R.linea(163, 168, 166, 158, hex('#e8b030')); R.linea(164, 168, 167, 158, hex('#a87a18')); R.rect(169, 161, 170, 168, hex('#d84a3a')); R.rect(158, 171, 162, 173, hex('#e8d060')); }
}

// el camino de la manguera: de la boca de la bomba, por la arena, a las manos de Child (o.jala) y al agua
function m_BRUTA(o, t) { const [jx, jy] = o.jala ?? [87, 150], ti = Math.sin(t * 3) * 0.7, fx = Math.max(12, jx - 66); return { P: [[184, 113], [171, 115], [160, 130], [152, 150], [138, 162], [jx + 34, 162 + ti * 0.3], [jx + 18, jy + 5 + ti * 0.5], [jx + 2, jy + ti * 0.3], [jx - 14, jy + 1 + ti], [jx - 32, 149 + ti * 0.4], [jx - 48, 140], [fx, 134]], fin: [fx, 134], mano: [jx, jy] }; }

function m_bombaG(R, t, o) {
  m_fijo(R, 'bombaC', () => m_cieloFijo(R, 104)); const b = m_fijo(R, 'bomba', () => { for (let i = 0; i < 57600; i++) R.buf[i] = 0; m_bombaFijo(R); }, false), ma = o.marcha ?? 0; m_nubes(R, t, m_BNUBES, 100, 330); m_buitre(R, t, 252, 26, 20, 0.35, 0);
  const B = R.buf; for (let i = 0; i < 57600; i++) if (b[i]) B[i] = b[i];
  if (!m_B.has('bombaR')) { const c = m_B.get('bombaC'), r = new Uint32Array(57600); for (let i = 0; i < 57600; i++) r[i] = b[i] || c[i]; m_B.set('bombaR', r); }
  m_agua(R, m_B.get('bombaR'), t, 0, 236, m_BLIN, m_BBOR, { k: 1.5, prof: 32, tinta: 0.32 });
  for (let x = 0; x < 186; x++) { const w = m_BW(x), al = 9 + (186 - x) * 0.11; for (let y = Math.round(w - al); y < w; y++) { const q = 1 - Math.abs(Math.sin(x * 0.2 + Math.sin(y * 0.45 + t) * 1.4 + t * 0.6) + Math.sin(x * 0.14 - y * 0.5 - t * 0.8)) * 1.25; if (q > 0.2) m_tin(R, x, y, hex('#ffeeb8'), q * 0.5 * (1 - (w - y) / al)); } }
  m_luzSimbolo(R, 169, 75, 0.8, 16, t, o.luz ?? 0);
  for (const [x, y, a, b2, s] of [[206, 86, 11, 9, 246], [304, 86, 11, 9, 248]]) m_hojas(R, x, y, a, b2, t, s, 16);
  m_golondrina(R, t, 90, 52, 70, 10, 0.8, 1); m_golondrina(R, t, 60, 74, 50, 8, -0.7, 2.6); m_libelula(R, t, 120, 120, 1, { ax: 50 });
  m_junco(R, 10, 146, 9, 34, t, 51); m_junco(R, 140, 122, 7, 20, t, 52); m_junco(R, 160, 118, 6, 18, t, 53);
  // la manguera, que se mete en el agua; en marcha, el agua gira en remolino hacia la boca
  const { P, fin, mano } = m_BRUTA(o, t), [fx, fy] = fin; if (ma > 0) for (let k = 0; k < 40; k++) { const u = (t * 0.9 + k / 40) % 1, a = k * 0.6 + t * 5 + u * 5, r = 17 * (1 - u); m_tin(R, Math.round(fx + Math.cos(a) * r), Math.round(fy - 2 + Math.sin(a) * r * 0.32), m_AG[k % 3 ? 8 : 7], 0.8); }
  const G0 = R.buf.slice(120 * 320, 156 * 320); m_sombra(R, 140, 163, 26, 2, 0.34); m_manguera(R, P, 3.4, t, { pulso: ma });
  // el trozo que ya está dentro: se va perdiendo en el verde
  for (let x = Math.max(0, fx - 6); x < fx + 44; x++) for (let y = 120; y < Math.min(156, (m_BBOR[x] || 0) - 1); y++) R.pset(x, y, z_mez(R.pget(x, y), G0[(y - 120) * 320 + x], Math.min(1, 0.42 + (fx + 40 - x) * 0.018)));
  m_aro(R, fx + 30, fy + 9, 6 + Math.sin(t * 2.2), 0.9); m_aro(R, fx + 28, fy + 8, 12 + Math.sin(t * 2.2 - 1) * 1.4, 0.5);
  const m = m_motor(R, 185, 160, 2.36, t, { marcha: ma, palanca: o.palanca }); { const [bx, by] = m.boca; R.recorte([160, 0, bx + 2, 179]); m_manguera(R, P, 3.4, t, { pulso: ma }); R.recorte(null); m_chapa(R, bx - 4, by - 5, bx - 1, by + 5, m_ME, { r: 0, cil: 'h' }); R.rect(bx - 3, by - 7, bx - 2, by - 5, m_ME[4]); }
  // el pájaro que se posa en el depósito mientras está parada (y sale volando en cuanto arranca)
  if (ma <= 0) { const T = t % 5, sa = T > 3.6 && T < 3.9 ? 2 : 0, d = T < 2.2 ? -1 : 1, x = m.manometro[0] + 6, y = Math.round(160 - 38 * 2.36) - 1 - sa, c = m_P('#1c3a74', '#3a74d0', '#7ab4f4', '#e8945a', '#f8f0e4'); R.rect(x - 2, y - 4, x + 2, y - 1, c[1]); R.rect(x + (d > 0 ? 0 : -1), y - 2, x + (d > 0 ? 1 : 0), y - 1, c[3]); R.rect(Math.min(x + d, x + 3 * d), y - 7, Math.max(x + d, x + 3 * d), y - 5, c[1]); R.pset(x + 2 * d, y - 6, m_K); R.pset(x + 4 * d, y - 5, hex('#4a3a2a')); for (let i = 3; i < 6; i++) R.pset(x - i * d, y - 3 + (Math.sin(t * 6) > 0.6 ? -1 : 0), c[0]); R.pset(x - 1, y, m_K); R.pset(x + 1, y, m_K); R.pset(x - d, y - 4, c[2]); }
  m_hierba(R, 200, 168, 7, t, 1); m_hierba(R, 286, 172, 8, t, 2); m_salvia(R, 40, 170, 8, t, 3); m_mariposa(R, t, 130, 140, 1); m_pelusas(R, t, 10, 0, 40, 320, 160, 256);
  return { suelo: 160, libre: [46, 146], palanca: m.palanca, pivote: m.pivote, volante: m.volante, escape: m.escape, manometro: m.manometro, boca: m.boca, bomba: m.caja, jala: mano, agua: { x0: 0, x1: 236, orilla: 139 }, simbolo: [169, 75], punta: fin };
}

// por delante: los juncos de las esquinas (la manguera pasa por detrás de Child y su mano, que se pinta encima, la agarra en g.jala)
function m_bombaGD(R, t) { m_junco(R, 312, 188, 6, 40, t, 54, 2); m_junco(R, 4, 188, 6, 40, t, 55, 2); m_hierba(R, 26, 179, 9, t, 4); }

// m_CB: la fila donde empieza la arena de esta orilla (la bahía del centro deja el agua detrás del caracol); m_CH: el eje de la manguera
const m_CB = (x) => Math.round(101 + 19 * m_su(m_tr(x, 100, 122)) * (1 - m_su(m_tr(x, 238, 256))) + Math.sin(x * 0.14) * 1.1 - (x < 60 ? (60 - x) * 0.05 : 0)), m_CH = (x) => 132 + Math.sin(x * 0.019 + 0.3) * 2.2, m_CG = 13.4;

function m_bombaCFijo(R) {
  // la pared, grande y en sombra; su pie con piedras musgosas
  m_muro(R, 0, 0, 319, 54, { esc: 1.5, sem: 631, curva: (x) => Math.pow((x - 168) / 160, 2) * 8, franjas: [[24, 8]], manchas: [[84, 15, 0, 50, 1], [156, 9, 0, 44, 0.8], [252, 15, 0, 52, 1]], tono: 3.5, luz: (x, y) => -m_tr(y, 14, 0) * 1.1 - m_tr(x, 250, 319) * 0.5 - m_tr(y, 44, 54) * 0.8, tinte: (c) => z_mez(c, hex('#3a2450'), 0.2) });
  for (let k = 0; k < 24; k++) { const x = -4 + k * 14 + (h(k, 1, 260) - 0.5) * 9, r = 4 + h(k, 2, 260) * 6; m_piedra(R, x, 53 - r * 0.35, r * 1.5, r, k + 2, h(k, 3, 260) < 0.16 ? m_CR : m_RO, { musgo: h(k, 4, 260) < 0.6, corta: 54 }); } for (let y = 40; y < 55; y++) for (let x = 0; x < 320; x++) m_tin(R, x, y, hex('#3a2450'), 0.2);
  for (let x = 0; x < 320; x++) for (let y = 54; y < 122; y++) R.pset(x, y, m_AG[2]);
  // la arena de esta orilla, con el borde mojado, conchitas, hojas secas y piedras
  m_arenal(R, 0, m_CB, 319, 179, 261, { hor: 96, tono: 5, luz: (x, y) => -m_tr(Math.abs(y - 149), 7, 0) * 2.4 + m_tr(y, 150, 180) * 0.2 });
  for (let x = 0; x < 320; x++) { const y = m_CB(x); for (let i = 0; i < 5; i++) { const p = R.pget(x, y + i); R.pset(x, y + i, i === 0 ? hex('#5a3a28') : z_mez(p, hex('#6a4226'), [0, 0.62, 0.48, 0.3, 0.14][i])); } }
  for (const [x, y, a, b, k] of [[24, 164, 12, 7, 3], [44, 170, 7, 4, 6], [282, 168, 10, 6, 5], [198, 172, 6, 4, 8], [118, 174, 5, 3, 2], [8, 104, 8, 6, 4]]) { m_sombra(R, x + 2, y + b, a + 1, 2, 0.4); m_piedra(R, x, y, a, b, k, k === 6 || k === 8 ? m_CR : m_RO); }
  for (const [x, y, d, c] of [[78, 168, 1, 0], [150, 164, -1, 1], [236, 160, 1, 0], [172, 176, 1, 1]]) { for (let i = -5; i <= 5; i++) { const w = Math.round(Math.sqrt(1 - i * i / 30) * 2.4); for (let j = -w; j <= w; j++) R.pset(x + i, y + j + Math.round(i * 0.3 * d), Math.abs(j) === w ? hex('#7a4a1c') : hex(c ? (j < 0 ? '#e8c050' : '#c08a30') : (j < 0 ? '#d88a3c' : '#a85a24'))); R.pset(x + i, y + Math.round(i * 0.3 * d), hex('#7a4a1c')); } R.pset(x + 6, y + 2 * d, hex('#7a4a1c')); }   // hojas de álamo
}

// m_bombaCTrozo: el trozo de bomba que se ve a la derecha
function m_bombaCTrozo(R) {
  // el trozo de bomba de la derecha: el bloque verde con su rejilla, el manómetro, el larguero amarillo y la rueda
  const YE = m_P('#3a2a10', '#8a641c', '#c89a2c', '#ecc650', '#f8e490', '#fff4c0'), HI = m_P('#14141c', '#2c2e3a', '#4a4e5e', '#6e7486', '#989eae', '#c8ccd6'); m_sombra(R, 304, 118, 24, 3, 0.5);
  m_chapa(R, 290, 46, 322, 54, HI, { r: 0 }); for (let k = 0; k < 6; k++) { R.rect(293 + k * 5, 47, 294 + k * 5, 53, HI[0]); R.rect(295 + k * 5, 47, 295 + k * 5, 53, HI[5]); } m_chapa(R, 286, 54, 324, 97, m_VE, { r: 2, roce: 11 }); for (const [x, y] of [[290, 58], [290, 93]]) { R.disco(x, y, 1, m_VE[0]); R.pset(x, y - 1, m_VE[5]); } for (let k = 0; k < 5; k++) { R.rect(311, 78 + k * 3, 319, 78 + k * 3, m_VE[0]); R.rect(311, 79 + k * 3, 319, 79 + k * 3, m_VE[4]); }
  m_llanta(R, 314, 102, 17, 0.2, YE.slice(1, 5)); m_chapa(R, 282, 95, 322, 101, YE, { r: 0, roce: 7 }); for (const x of [287, 297, 307]) { R.pset(x, 98, YE[0]); R.pset(x + 1, 98, YE[5]); } m_chapa(R, 284, 101, 288, 118, HI, { cil: 'v', r: 0 }); m_chapa(R, 281, 116, 291, 118, HI, { r: 0 });
}

function m_bombaC(R, t, o) {
  const b = m_fijo(R, 'bombaCe', () => m_bombaCFijo(R)), B = R.buf;
  m_causticas(R, t, 0, 319, 16, 52, 0.42, 1.8);
  // el agua a contraluz: el reflejo hondo de la pared y el camino de sol que tiembla justo detrás del caracol
  for (let x = 0; x < 320; x++) { const yb = m_CB(x); for (let y = 54; y < yb; y++) { const z = (y - 54) / 66, w = Math.sin(y * 0.8 - t * 1.4 + Math.sin(x * 0.03 + t * 0.4) * 2) * (0.6 + z * 2.6), sy = Math.max(0, Math.round(52 - (y - 54) * 0.75)), re = b[sy * 320 + Math.max(0, Math.min(319, Math.round(x + w)))], lu = Math.sin(x * 0.045 + y * 0.36 - t * 0.6 + Math.sin(y * 0.25 + t * 0.3) * 1.6) + Math.sin(x * 0.019 - y * 0.7 + t * 0.35) * 0.7, v = 0.5 + m_lum(re) * 4.4 + z * 1.5 + (lu > 1.2 ? 1.3 : lu < -1.2 ? -0.8 : 0); let c = z_mez(m_ra(m_AG, v, x, y, 0.6), re, 0.2 * (1 - z)); if (y < 56) c = m_AG[0];
    const so = Math.exp(-Math.pow((x - 164) / (16 + z * 34), 2)) * (1 - m_tr(y, 84, 102) * 0.6) * m_tr(y, 55, 62), br = Math.sin(x * 0.55 + Math.sin(y * 1.9 + t * 2.4) * 2.2 + t * 1.2) * Math.sin(y * 1.31 - t * 2.1 + x * 0.06); if (br > 0.9 - so * 0.5) c = br > 1.06 - so * 0.42 ? hex('#fff8d8') : z_mez(c, hex('#ffe6a0'), 0.55 * so + 0.15); if (yb - y === 1) c = m_AG[8]; B[y * 320 + x] = c; } }
  for (let k = 0; k < 3; k++) { const T = (t + k * 1.7) % 4.6, u = T / 2.2; if (u < 1) m_aro(R, [136, 206, 180][k], [84, 76, 98][k], 2 + u * 16, 1 - u); }
  m_junco(R, 14, 104, 8, 40, t, 61); m_junco(R, 122, 112, 5, 22, t, 62); m_junco(R, 240, 108, 7, 34, t, 63); m_junco(R, 256, 102, 5, 28, t, 64); m_libelula(R, t, 176, 74, 1, { ax: 80, ay: 20 }); m_libelula(R, t, 60, 70, 2, { ax: 50, ay: 14 }); m_golondrina(R, t, 150, 36, 110, 10, 0.7, 1);
  { const p = m_fijo(R, 'bombaCeP', () => { for (let i = 0; i < 57600; i++) R.buf[i] = 0; m_bombaCTrozo(R); }, false); for (let y = 40; y < 122; y++) for (let x = 270; x < 320; x++) if (p[y * 320 + x]) B[y * 320 + x] = p[y * 320 + x]; }
  // el manómetro, que tiembla, y la palanca de arranque, que baja con o.palanca
  { const gx = 301, gy = 67, HI = m_P('#14141c', '#2c2e3a', '#4a4e5e', '#6e7486', '#989eae', '#c8ccd6'); R.disco(gx, gy, 8, m_K); R.disco(gx, gy, 7, hex('#c89a2c')); R.disco(gx, gy, 6, hex('#f4f0e2')); for (let k = 0; k < 7; k++) { const a = -3.6 + k * 0.68; R.pset(Math.round(gx + Math.cos(a) * 5), Math.round(gy + Math.sin(a) * 5), k > 4 ? hex('#e05a44') : HI[1]); } const a = -3.6 + Math.sin(t * 1.4) * 0.12; R.linea(gx, gy, Math.round(gx + Math.cos(a) * 4), Math.round(gy + Math.sin(a) * 4), hex('#b8302c'));
    const p = Math.max(0, Math.min(1, o.palanca ?? 0)), x0 = 291, y0 = 92, x1 = 271, y1 = Math.round(lerp(102, 109, p)); for (let i = 0; i <= 20; i++) { const u = i / 20, x = Math.round(lerp(x0, x1, u)), y = Math.round(lerp(y0, y1, u)); R.rect(x, y - 1, x, y + 3, m_K); R.rect(x, y, x, y + 2, HI[3]); R.pset(x, y, HI[5]); } m_chapa(R, x1 - 9, y1 + 1, x1 + 9, y1 + 5, m_P('#3a0e14', '#7a1a20', '#b8302c', '#e05a44', '#f49a7c', '#ffd0b8'), { r: 1 }); for (let i = -7; i <= 7; i += 2) R.pset(x1 + i, y1 + 2, hex('#ffd0b8')); m_sombra(R, x1, 114, 9, 1, 0.4); R.disco(x0, y0, 3, m_K); R.disco(x0, y0, 2, HI[4]); R.pset(x0 - 1, y0 - 1, HI[5]); }
  m_mariposa(R, t, 206, 84, 1); m_pelusas(R, t, 12, 0, 50, 320, 118, 262);
  const u = Math.max(0, Math.min(1, o.cruza ?? 0)), x = lerp(90, 230, u), y = Math.round(m_CH(x)) - 14, pe = Math.round(lerp(102, 109, Math.max(0, Math.min(1, o.palanca ?? 0))));
  return { suelo: 112, libre: [24, 98], biologa: 40, child: 66, atom: [271, pe + 1], caracol: [Math.round(x), y], pedal: [271, pe + 1], manguera: { y0: 118, y1: 146 }, simbolo: null, agua: { x0: 104, x1: 252, y0: 54, y1: 119 } };
}

// por delante: la manguera enorme con su abrazadera, sus gotas y su sombra, el hilo brillante y EL CARACOL
function m_bombaCD(R, t, o) {
  const u = Math.max(0, Math.min(1, o.cruza ?? 0)), xc = lerp(90, 230, u), top = (x) => Math.round(m_CH(x)) - 14;
  for (let x = 0; x < 320; x++) for (let j = 0; j < 7; j++) m_tin(R, x, Math.round(m_CH(x) + m_CG) + j, hex('#3a1a2a'), 0.55 - j * 0.07);
  const P = []; for (let x = -24; x <= 344; x += 23) P.push([x, m_CH(x)]); m_manguera(R, P, m_CG, t, { paso: 11, contra: 1, pulso: o.marcha ?? 0 });
  // la abrazadera de acero, los raspones, el polvo y las gotas que resbalan
  { const x = 36, y = Math.round(m_CH(36)); m_chapa(R, x, y - 15, x + 9, y + 15, m_ME, { cil: 'h', r: 0 }); R.rect(x + 2, y - 14, x + 2, y + 14, m_ME[1]); R.rect(x + 7, y - 14, x + 7, y + 14, m_ME[1]); m_chapa(R, x + 1, y - 19, x + 8, y - 14, m_ME, { r: 1 }); R.rect(x + 3, y - 17, x + 6, y - 17, m_K); }
  for (let k = 0; k < 26; k++) { const x = Math.round(h(k, 1, 263) * 320), y = Math.round(m_CH(x) + 2 + h(k, 2, 263) * 9), L = 2 + Math.round(h(k, 3, 263) * 5); for (let i = 0; i < L; i++) m_tin(R, x + i, y, k % 3 ? hex('#c89a6a') : m_AZ[5], 0.4); }
  for (let k = 0; k < 15; k++) { const x = Math.round(12 + k * 21.4 + h(k, 1, 264) * 8), T = (t * 0.32 + h(k, 2, 264)) % 1, y = Math.round(m_CH(x) - 8 + T * T * 20), a = T > 0.92 ? 0.3 : 0.9; m_tin(R, x, y, hex('#f4fcff'), a); m_tin(R, x, y + 1, m_AZ[5], a); m_tin(R, x + 1, y + 1, m_AZ[1], a * 0.7); m_tin(R, x, y - 1, m_AZ[4], a * 0.6); }
  // el hilito que deja: brillante, con destellos que lo recorren
  if (u > 0) for (let x = 90; x < xc - 10; x++) { const y = top(x), v = Math.sin(x * 0.33 - t * 2.4) + Math.sin(x * 0.13 + t * 1.1); R.pset(x, y, v > 0.5 ? hex('#ffffff') : hex('#cff4ff')); R.pset(x, y + 1, v > 1 ? hex('#ffffff') : hex('#a4e4fa')); m_tin(R, x, y + 2, hex('#a4e4fa'), 0.5); if (x % 13 === 4 && y > 0) { R.pset(x, y + 3, hex('#cff4ff')); if (x % 2) R.pset(x, y + 4, hex('#ffffff')); } }
  if (u > 0) for (let k = 0; k < 9; k++) { const x = 94 + k * 15 + (k % 3) * 3, v = Math.sin(t * 2.3 + k * 1.9); if (x > xc - 14 || v < 0.35) continue; const y = top(x), L = v > 0.8 ? 3 : 2; for (let i = -L; i <= L; i++) { R.pset(x + i, y, hex('#ffffff')); R.pset(x, y + i, Math.abs(i) === L ? hex('#ffeeb0') : hex('#ffffff')); } }
  if (o.caracol !== false) m_caracol(R, xc, top(xc), t, { dir: 1, luz: 0.75, esconde: o.esconde ?? 0, anda: u > 0 && u < 1 });
  // la hierba y los juncos del primer término, y las hormigas que van a lo suyo
  for (let k = 0; k < 7; k++) { const x = Math.round(((k * 11 + t * 7) % 210) + 60), y = 169 + Math.round(Math.sin(x * 0.05) * 3); R.rect(x, y, x + 1, y, m_K); R.pset(x + 3, y, m_K); R.pset(x + (Math.sin(t * 20 + k) > 0 ? 0 : 2), y + 1, m_K); if (k % 3 === 0) { R.rect(x + 2, y - 2, x + 4, y - 1, m_HO[4]); } }
  m_junco(R, 306, 190, 7, 50, t, 65, 2); m_hierba(R, 12, 180, 14, t, 1); m_hierba(R, 62, 181, 10, t, 2); m_hierba(R, 262, 181, 12, t, 3); m_hierba(R, 214, 181, 8, t, 4);
}

// m_BASES: lo que se apoya en el suelo de cada vista, [x0, y0, x1, y1 (donde pisa), nombre], para el aviso PIES de medir-planos --orden. No pinta nada; m_apunta las apunta en cada fotograma
const m_BASES = {
  'roca general': [[225, 118, 274, 158, 'la bomba']],
  'cerca general': [[122, 122, 132, 160, 'el último poste'], [178, 126, 185, 148, 'el poste del cartel'], [58, 158, 98, 172, 'los postes apilados']],
  'bomba general': [[171, 52, 302, 160, 'la bomba'], [299, 138, 315, 160, 'el bidón'], [145, 158, 175, 176, 'la caja de herramientas']],
  'bomba cerca': [[281, 46, 319, 118, 'la bomba']],
  'orilla general': [[0, 94, 91, 160, 'la camioneta'], [120, 131, 128, 160, 'el tanque'], [210, 138, 228, 160, 'el hornillo'], [230, 142, 271, 160, 'la piedra del cuervo']],
};

function m_apunta(R, v, o) { for (const b of m_BASES[v] ?? []) if (!(o.bomba === false && b[4] === 'la bomba')) R.base(...b); }
