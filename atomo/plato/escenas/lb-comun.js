// Fontanería y decorados del episodio 62 (El laberinto perdido de Egipto), con el canon del 43 (relato hablado, ATOM EN
// ESCENA con atom-personaje.js) y la narración del 25/12/2026, al nivel de episodios/ESTANDAR.md. Decorados del guion:
//   A escalera: LA ESCALERA PROHIBIDA (EL PRIMER PLANO, la miniatura y el final) con sus dos guardias;
//   B fuera: el laberinto por fuera, en obra, desde el aire, en líneas de luz; el camino de las pirámides, los siglos y Grecia;
//   C patios: el patio de columnas, los cuartos, el corredor, el cruce y el dibujo en la arena; y templo: la estatua y la azotea;
//   D lago: el lago de Sobek, el cocodrilo con aretes, su comida, su carrera y su tumba;
//   E heracleopolis: la plaza de la mangosta, Plinio y la ribera; e inserto: la bandeja, el rollo, la astilla y la balanza;
//   F cantera: el laberinto a medio desmontar, el mostrador del cantero, la fila, los siglos y el pueblito;
//   G hawara: Hawara en 1888: la caravana, las lomas, el cuartito, el campamento, la zanja, las visitas y el piso liso;
//   H piramide: la pirámide de adobe: la ladera, la boca del túnel, el túnel por dentro y la pirámide en corte;
//   I trampas: el cuarto sin salida, los pozos, el pasillo y el lodo; y camara: la cámara del faraón;
//   J hoy: el campo de Hawara hoy: el canal, el radar, las estacas y el atardecer;
//   K excavacion: la de 2026: la cuadrícula, los bloques, la bomba y la entrada con agua; y gabinete: el estudio y el instituto;
//   L debajo: lo que nadie ha visto, con borde de sueño;
//   M internet: el satélite, las pantallas y el escritorio de Atom; y mapa: el Nilo, el Fayún y el mapa viejo.
// EL HILO VISUAL: LOS DOS GUARDIAS y EL OVILLO ROJO de Atom (T.ovillo, T.hilo).
// ÉPOCA FIEL Y SIEMPRE IGUAL:
// EL LABERINTO (hasta que lo desmontan): un edificio larguísimo, bajo y de techo plano, de PIEDRA BLANCA (C.piedra, piedraS, piedraSS, piedraL):
//   muros con relieves tallados de un dedo (figuras y pictogramas sueltos pintados en turquesa, rojo y ocre, nunca texto), una cornisa
//   egipcia (gola) corrida, una fila de columnas blancas de capitel de papiro en la fachada y UNA SOLA PUERTA en el centro, alta, con dos
//   colosos sentados de piedra a los lados y un disco alado de oro encima. Desde el aire: DOCE PATIOS cuadrados en dos filas de seis,
//   rodeados de techo de losas, con pasillos finos entre ellos. Pegada a su lado de atrás, LA PIRÁMIDE BLANCA LISA (T.piramideBlanca).
//   En su época hay palmeras, el verde del Fayún y un canal con barcas.
// LA PIRÁMIDE DE ADOBE (1888 y hoy): la misma pirámide sin su piel blanca: una montaña de ladrillo de barro pardo, gastada, con surcos y la
//   punta roma. SIEMPRE con T.piramideAdobe (no se dibuja otra). En 1888 no hay nada alrededor: lomas, arena y un canal lejano. Hoy: un
//   canal ancho parte el campo, hay postes de la luz, sembrados verdes al fondo y un cobertizo.
// LA ESCALERA PROHIBIDA SIEMPRE IGUAL: peldaños anchos de piedra dorada (C.dorada…) gastados en el centro, que bajan hacia el fondo entre dos muros con
//   relieves de cocodrilos y reyes; arriba, un vano con dintel de sol alado; abajo, lo oscuro azulado. En los tres primeros peldaños hay
//   una franja turquesa.
// EL COCODRILO SIEMPRE EL MISMO: T.cocodrilo: verde oliva, panza clara, aretes de aro de oro y dos pulseras de oro en las patas de
//   delante; digno, nunca feroz.
// SIN LETRAS Y SIN NÚMEROS EN PANTALLA salvo el año de la barra: rollos, mapas, estudios y pantallas con trazos que no se lean como letra ni
// como cifra. Los jeroglíficos, pictogramas sueltos y redondos, nunca una línea de escritura.
// NADA MORBOSO: ni momias, ni huesos, ni cuerpos; sarcófagos abiertos y vacíos; los reyes de abajo son estatuas de piedra dormidas.
// LO QUE NADIE HA ENCONTRADO (el piso de abajo) lleva borde de sueño: T.sueno_(R, t, u), que se pinta encima de los personajes.
// EL EPISODIO 30 YA DIBUJÓ HAWARA (gz-comun.js, hawara()): aquí, otras composiciones; no se copia nada de sus vistas.
// ORDEN DE DIBUJO (fallo habitual: 31 en el 61): lo que va delante de los personajes, en <x>Delante, que la escena llama DESPUÉS de los
// actores; quien va detrás de una mesa, una borda o un muro asoma de cintura para arriba; la cabecera de cada encuadre dice qué Delante le toca y la
// geometría que devuelve la función dice dónde se pisa. Nada flota. CADA VISTA APUNTA SUS BASES con R.base (tabla <g>_BASES), en cada
// fotograma y fuera de los búferes: es lo que mira el aviso PIES.
// ESCALA A PRUEBA DE MÓVIL: lo que cuenta la historia en cada vista ocupa al menos 40 px de alto o de ancho, y se comprueba en la hoja a 640 px y
// también a 320 px. Una puerta, 1,3 chibis; una mesa, a la cintura; un bloque del laberinto, un chibi de alto.
// CÁMARA (norma del 59): la imagen final se acerca o recorre (zoom de 1,1 a 1,3): los bordes se pintan con el mismo cuidado y lo importante no se
// pega a ellos. Bajo la barra del año (x 20–170, y 0–14; las cifras bajan hasta y ≈ 20 bajo x 20–60) no se pone nada blanco ni muy claro. La zona de
// Atom (x 278–318, y 4–44) queda tranquila. Negro puro (0,0,0) prohibido.
// CUANDO UN ENCUADRE TRAE DOS CÁMARAS, 'general' y 'cerca', LA 'cerca' ES OTRA COMPOSICIÓN DESDE EL PRINCIPIO (otro ángulo, otro tamaño de plano, otro primer
// término), no un zoom de la general. Los que solo traen 'general' salen una vez en el episodio.
// Personajes: ELENCO_LB (atomo/plato/kits/pixel-chibi.js) por su clave en ELENCO_CHIBI (o T.LB). LOS DECORADOS NO DIBUJAN A LOS PROTAGONISTAS.
// Esqueletos del 27/12/2026: la primera versión de verdad la hace hacer-video-borrador.
//
//   import * as T from '/atomo/plato/escenas/lb-comun.js';
//   const { E, R, M } = await T.preparar('lb-gancho');
//   T.rodar(E, R, [[0, (t) => T.escalera(R, t, { encuadre: 'gran' })]], { año: null });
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
export const LB = CHIBI.ELENCO_LB ?? {};
export { primerT, cielo, arbol, bandada, viento, gato, mano, brazo, silla, visto, tinte, motas, fugaz, halcon, tela, ELENCO_CHIBI, AT };

const pal = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, hex(v)]));
export const C = {
  ...COV,
  ...pal({
    // la piedra blanca del laberinto y la dorada de la escalera
    piedra: '#ece2cc', piedraL: '#fbf5e4', piedraS: '#b8a688', piedraSS: '#7e6c56', dorada: '#d8ac68', doradaL: '#f4d898', doradaS: '#a47a40', doradaSS: '#64482a',
    // el adobe de la pirámide y de las casitas
    adobe: '#a8805a', adobeL: '#d0a878', adobeS: '#785638', adobeSS: '#4c3524',
    // la arena, de sol a sombra, y el suelo en corte
    arenaL: '#f6dca0', arena: '#e4bc78', arenaS: '#bc8e50', arenaSS: '#805c34', astilla: '#f4ecd8', astillaS: '#c8b898', tierra0: '#6a4a30', tierra1: '#4e3624', tierra2: '#36261c',
    // lo oscuro de abajo, el agua de la cámara y las luces
    hondo0: '#0e1424', hondo1: '#182340', hondo2: '#28385e', hondo3: '#4a6088', aguaO: '#1c4a5a', aguaM: '#2f7a86', aguaL: '#7cc4c0', fuego: '#ff9a3a', fuegoL: '#ffe08a', brasa: '#c8482a',
    // el lago, el verde del Fayún y el cielo
    lago0: '#1f5f7a', lago1: '#3a8ea4', lago2: '#74c0c4', lago3: '#c4ecdc', verde: '#6aa84a', verdeL: '#a0d060', verdeS: '#3e7434', palma: '#4a9a4a', palmaS: '#2c6a38', cielo0: '#4a9ad4', cielo1: '#8accec', cielo2: '#d8f0f0',
    // los colores de los relieves y el oro
    turquesa: '#2aa8a0', lapis: '#2a5ab0', rojoE: '#c04a34', ocre: '#d89a3a', oro: '#f0b838', oroL: '#ffe890', oroS: '#a8741e',
    // el cocodrilo, el papiro, la madera y el hilo
    croco: '#6a8a4a', crocoL: '#94b060', crocoS: '#46602f', crocoP: '#e0d8a0', papiro: '#ecdcac', papiroS: '#bc9e64', madera: '#8a5a34', maderaS: '#5a3820', maderaL: '#b88050', hilo: '#e0343c', hiloL: '#ff7a74', hiloS: '#9c1e2a',
    // la noche, las pantallas y el sueño
    noche0: '#141a38', noche1: '#24305e', noche2: '#3e4c86', luna: '#e8ecff', pantalla: '#3ac0e0', pantallaS: '#1c5a7a', sueno: '#7a5ac8', luz: '#8af0e0',
  }),
};

export async function preparar(id) {
  const E = await escena(id, 'ep62');
  const R = conChibi(await crearRoma(document.getElementById('lienzo')));
  R.recorteTodo(true);   // R.rect también respeta R.recorte (desde el 59)
  // la barra del año: los viajeros griegos (−460 a 30, la columna), Petrie (1840–1912, la pala) y hoy (2004–2030, la lupa)
  Object.assign(R.ICONOS, {
    columna: ['#######', '.#####.', '..###..', '..###..', '..###..', '.#####.', '#######'],
    pala: ['..###..', '...#...', '...#...', '...#...', '.#####.', '.#####.', '..###..'],
    lupa: ['.###...', '#...#..', '#...#..', '#...#..', '.####..', '....##.', '.....##'],
  });
  R.tramosTiempo([[-460, 30, R.PALA.ROJO, 'columna'], [1840, 1912, R.PALA.AZUL ?? R.PALA.ROJO, 'pala'], [2004, 2030, R.PALA.TURQUESA ?? R.PALA.AZUL ?? R.PALA.ROJO, 'lupa']]);
  const barra = R.barraTiempo; R.barraTiempo = (t, año, o = {}) => barra(t, año, { encendidos: 5, siglas: 'BC', ...o });   // los años de antes de Cristo, con «BC» (el usuario, 26/12/2026)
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
// las luces de cada hora para las dos pirámides: [cara al sol, luz, sombra, sombra honda, tinte, cuánto tinte]
const Z_HORAS = { dia: ['#ffffff', 0], manana: ['#ffe0b0', 0.18], tarde: ['#ff9a4a', 0.32], noche: ['#1c2850', 0.62], sepia: ['#a87a44', 0.45] };
// piramideAdobe(R, cx, base, w, alto, o): LA PIRÁMIDE DE ADOBE, SIEMPRE ESTA (1888 y hoy): cx, el centro; base, la fila donde se apoya; w, su
//   ancho en la base (sin los derrubios); alto. Los perfiles gastados, la punta roma y ladeada, los surcos que bajan, las hiladas de ladrillo, la cara al
//   sol (o.luz −1, a la izquierda, por omisión; 1, a la derecha) y la otra en sombra, y los derrubios al pie. o.hora: 'dia' (por omisión) |
//   'manana' | 'tarde' | 'noche' | 'sepia'. No tiene nada que se mueva: vale dentro de un búfer. Desde w 40 hasta w 300. Devuelve { cima: [x, y], izq, der }.
export function piramideAdobe(R, cx, base, w, alto, o = {}) {
  const luz = o.luz ?? -1, [tc, tu] = Z_HORAS[o.hora ?? 'dia'], T0 = hex(tc), col = [C.adobeL, C.adobe, C.adobeS, C.adobeSS].map((c) => z_mez(c, T0, tu)), polvo = z_mez(C.arenaS, T0, tu);
  const esc = Math.max(1, w / 110), top = 0.09;   // la punta roma
  let izq = cx, der = cx;
  for (let j = 0; j <= alto; j++) {
    const y = base - alto + j, f = j / alto, g = top + (1 - top) * Math.pow(f, 0.94);
    const ond = (k) => (Math.sin(f * 17 + k * 2.1) * 0.9 + Math.sin(f * 41 + k) * 0.6 + (h(Math.floor(j / (2 * esc)), k, 620) - 0.5) * 2.2) * esc * (0.4 + f * 0.6);
    const pie = f > 0.86 ? Math.pow((f - 0.86) / 0.14, 2) * w * 0.07 : 0;   // los derrubios
    const xi = Math.round(cx - g * w / 2 - pie + ond(1)), xd = Math.round(cx + g * w / 2 + pie + ond(5)), ar = cx + luz * -1 * w * 0.13 * f + Math.sin(f * 9) * 1.6 * esc;   // la arista
    if (j === alto) { izq = xi; der = xd; }
    for (let x = xi; x <= xd; x++) {
      const sol = luz < 0 ? x < ar : x > ar, u = sol ? Math.abs(x - ar) / Math.max(1, Math.abs((luz < 0 ? xi : xd) - ar)) : 0;
      let v = sol ? 0.72 + u * 0.18 : 0.3;   // 0 oscuro … 1 claro
      const surco = Math.sin((x - cx) / (g * w + 4) * 46 + Math.sin(f * 7) * 1.3) + Math.sin((x - cx) / (g * w + 4) * 23 + 2) * 0.7; if (surco > 0.9) v -= 0.2; else if (surco < -1.1) v += 0.09;
      const hil = Math.max(2, Math.round(2.2 * esc)); if (j % hil === 0 && h(x >> 1, j, 621) > 0.35) v -= 0.13; else if (h(Math.floor(x / (3 * esc)), Math.floor(j / hil), 622) > 0.86) v -= 0.12; else if (h(Math.floor(x / (4 * esc)), Math.floor(j / hil), 623) > 0.9) v += 0.12;
      if (f > 0.88) v = v * 0.6 + 0.24;
      v += (z_bay(x, y) - 0.5) * 0.2;
      let c = v > 0.74 ? col[0] : v > 0.48 ? col[1] : v > 0.22 ? col[2] : col[3];
      if (f > 0.9 && h(x, j, 624) > 0.62) c = polvo;
      R.pset(x, y, c);
    }
  }
  return { cima: [cx, base - alto], izq, der };
}
// piramideBlanca(R, cx, base, w, alto, o): LA PIRÁMIDE EN SU ÉPOCA: lisa, de caliza blanca con las juntas finas y la punta de piedra oscura pulida que brilla.
//   Las mismas opciones o.luz y o.hora. o.obra 0–1 (1 por omisión): hasta qué altura está forrada (lo de arriba enseña el ladrillo).
export function piramideBlanca(R, cx, base, w, alto, o = {}) {
  const luz = o.luz ?? -1, obra = o.obra ?? 1, [tc, tu] = Z_HORAS[o.hora ?? 'dia'], T0 = hex(tc), col = [C.piedraL, C.piedra, C.piedraS, C.piedraSS, C.adobe, C.adobeS].map((c) => z_mez(c, T0, tu)), hil = Math.max(3, Math.round(alto / 22));
  for (let j = 0; j <= alto; j++) {
    const y = base - alto + j, f = j / alto, m = f * w / 2, ar = cx - luz * w * 0.13 * f, hecho = 1 - f <= obra;
    for (let x = Math.round(cx - m); x <= Math.round(cx + m); x++) {
      const sol = luz < 0 ? x < ar : x > ar, b = z_bay(x, y), fila = Math.floor(j / hil), lad = Math.floor((x + (fila % 2) * hil) / (hil * 2));
      let c;
      if (!hecho) c = sol ? (j % 2 && h(x >> 1, j, 630) > 0.3 ? col[5] : col[4]) : col[5];
      else if (f < 0.07) c = sol ? hex('#8a7a8a') : hex('#4a3e50');
      else { c = sol ? (b > 0.75 - f * 0.35 ? col[1] : col[0]) : (b > 0.55 + f * 0.2 ? col[3] : col[2]); if (j % hil === 0 && h(x >> 2, j, 631) > 0.25) c = sol ? col[2] : col[3]; else if ((x + (fila % 2) * hil) % (hil * 2) === 0 && h(lad, fila, 632) > 0.45) c = sol ? col[2] : col[3]; else if (sol && h(lad, fila, 633) > 0.88) c = col[1]; }
      R.pset(x, y, c);
    }
  }
  const s = Math.round(alto * 0.03); R.pset(cx + luz, base - alto + s + 1, C.oroL); R.pset(cx + luz, base - alto + s + 2, C.piedraL);
  return { cima: [cx, base - alto], izq: Math.round(cx - w / 2), der: Math.round(cx + w / 2) };
}
// hilo(R, pts, t, o): EL HILO ROJO de Atom por los puntos [[x, y], …] (rectas con comba: o.comba px, 3 por omisión; o.tenso 0–1 la quita y lo hace
//   vibrar), de 1 px con luz arriba y sombra debajo; o.hasta 0–1, cuánto se ve
export function hilo(R, pts, t, o = {}) {
  const comba = (o.comba ?? 3) * (1 - (o.tenso ?? 0)), hasta = o.hasta ?? 1; let tot = 0; const L = [];
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; }
  let ac = 0, fin = pts[0];
  for (let i = 1; i < pts.length; i++) { const n = Math.max(1, Math.ceil(L[i - 1] * 1.5));
    for (let k = 0; k <= n; k++) { const u = k / n; if ((ac + L[i - 1] * u) / tot > hasta) return fin; const x = Math.round(lerp(pts[i - 1][0], pts[i][0], u)), y = Math.round(lerp(pts[i - 1][1], pts[i][1], u) + Math.sin(u * Math.PI) * comba * Math.min(1, L[i - 1] / 24) + (o.tenso ? Math.sin(t * 40 + u * 9) * 0.6 * Math.sin(u * Math.PI) : 0));
      R.pset(x, y + 1, C.hiloS); R.pset(x, y, (k >> 1) % 5 === 0 ? C.hiloL : C.hilo); fin = [x, y]; }
    ac += L[i - 1]; }
  return fin;
}
// ovillo(R, x, y, t, o): EL OVILLO ROJO con su centro en (x, y): o.r radio (5 por omisión), o.gira en radianes (si rueda); vueltas de hilo que se cruzan, luz arriba a la
//   izquierda y la sombra pegada (o.sombra false la quita). Devuelve la punta suelta [x, y]
export function ovillo(R, x, y, t, o = {}) {
  const r = o.r ?? 5, g = o.gira ?? 0;
  if (o.sombra !== false) for (let i = -r; i <= r; i++) R.pset(Math.round(x + i), Math.round(y + r), z_mez(R.pget(Math.round(x + i), Math.round(y + r)), C.hondo0, 0.45));
  for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i, j); if (d > r + 0.2) continue;
    const a = Math.cos(g), b = Math.sin(g), u = i * a + j * b, v = -i * b + j * a, l = (-i - j) / (r * 1.6), z = Math.floor(u + v * 0.4 + 40) % 3 === 0 || (Math.abs(v) < r * 0.45 && Math.floor(v * 1.2 - u * 0.3 + 40) % 3 === 0);
    R.pset(Math.round(x + i), Math.round(y + j), d > r - 0.7 ? C.hiloS : z ? C.hiloS : l > 0.35 ? C.hiloL : C.hilo); }
  return [Math.round(x + Math.cos(g) * r), Math.round(y + Math.sin(g) * r)];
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

// ── A · La escalera prohibida: el primer plano, la miniatura y el final ─────────────────────────────────────────
// escalera(R, t, o): pinta los 320 × 180 y devuelve { encuadre, camara, suelo, libre, …geometría (peldanos: [[x0, x1, y], …], puerta, vano…) }. o.encuadre:
//   'gran' (por omisión): EL PRIMER PLANO DEL EPISODIO Y LA MINIATURA. Desde arriba y de tres cuartos: LA ESCALERA GIGANTESCA que baja en perspectiva hacia lo oscuro,
//     entre dos muros altísimos tallados (cocodrilos y reyes de perfil, pictogramas pintados), con los tres primeros peldaños turquesa y el centro gastado; al fondo, lo oscuro azulado
//     del que sale una bruma fría que sube despacio. o.luz 0–1 (0,35): hasta dónde baja la luz cálida de la lámpara por los peldaños; o.lampara [x, y]: de dónde sale (100, 96);
//     o.sombra 0–1 (0): algo grande que se mueve abajo del todo (una cola que barre un peldaño y dos brillos que se apagan; insinuado, nunca un monstruo). Cámara
//     'general': a la izquierda (x 10–125) sitio para UN PERSONAJE ENORME (figura() ×4) de pie en el rellano (suelo 176); la boca de la escalera ocupa x 110–310
//     y se lee a 168 px de ancho (la miniatura del móvil). Cámara 'cerca': ABAJO DEL TODO, mirando de frente LA PUERTA DEL PISO DE ABAJO: dos hojas de piedra
//     dorada con un cocodrilo coronado tallado en cada una, enteras y cerradas, con un sello de barro; los últimos peldaños a los lados, polvo en suspensión; o.rendija 0–1 (0,3): la línea de
//     luz de oro que sale por la junta y por debajo y late; suelo 160; nadie delante, salvo Atom si hace falta (x 60–110).
//   'guardias': LA PUERTA DE ARRIBA de frente: el vano oscuro (x 118–202, y 40–150) con los primeros peldaños que se hunden dentro, dintel con el sol alado, muros blancos tallados con dos braseros
//     (fuego y humo) y losas. Los guardias van a los lados del vano (x 104 y 216, suelo 156) y Heródoto delante (x 60–90, suelo 164). o.arena 0–1 (0): LA ARENA QUE SUBE
//     con los siglos: entra por los lados en rampa, tapa los braseros, el suelo y a los guardias hasta las lanzas y deja solo el dintel (con 1); la que va por delante de los personajes, en
//     escaleraDelante; con o.arena > 0,2 los braseros están apagados y la luz es de fuera, de tarde. Cámara 'cerca': de tres cuartos y más cerca, desde dentro del vano hacia fuera: el marco de piedra a la
//     izquierda, el patio con sol y columnas detrás, el primer peldaño abajo; los guardias de medio cuadro (x 150–230, suelo 158) y Heródoto que llega por la derecha.
//   'paso': cámara 'general': EL MISMO VANO DE LADO, con el patio detrás sin techo: los guardias quietos (x 130 y 190, suelo 150) y por detrás CARRETAS con bloques y columnas que pasan de derecha a izquierda, tiradas
//     por bueyes, con gente pequeña; o.queda 1→0 (1): el muro y las columnas del patio que se van desmontando y dejan ver el desierto. Cámara 'cerca': DESDE LO OSCURO, mirando hacia arriba: la puerta de luz arriba (x 120–200, y 20–92),
//     los peldaños que suben hacia ella con el filo iluminado, los muros azulados a los lados; los guardias son siluetas a los lados de la puerta (suelo 90) y Atom baja por los
//     peldaños (devuelve peldanos con su x y su y, de arriba abajo, de más pequeño a más grande).
// escaleraDelante(R, t, o): la bruma de abajo ('gran'), la arena que tapa a los guardias ('guardias' con o.arena), la rueda de una carreta cercana ('paso' general) y el filo oscuro de los muros ('paso' cerca).
export function escalera(R, t, o = {}) { return esqueleto(R, t, V_ESCALERA, o, 'gran'); }
const V_ESCALERA = { gran: { general: V1('#a47a40', '#182340', 176), cerca: V1('#28385e', '#64482a', 160) }, guardias: { general: V1('#ece2cc', '#a47a40', 156), cerca: V1('#64482a', '#d8ac68', 158) }, paso: { general: V1('#8accec', '#d8ac68', 150), cerca: V1('#f4d898', '#182340', 170) } };
export function escaleraDelante(R, t, o = {}) {}

// ── B · El laberinto por fuera, y lo que se compara con él ──────────────────────────────────────────────────────
// fuera(R, t, o). o.encuadre:
//   'entrada': cámara 'general': EL LABERINTO INMENSO de tres cuartos, desde una loma: la fachada blanca con su columnata que se va hacia el horizonte por la derecha, la puerta con los dos colosos y el disco
//     alado, los techos de losas con los patios que se adivinan, la pirámide blanca detrás, palmeras, un canal con barcas de vela, gente diminuta que entra y sale (da la escala); suelo 164 en el camino de primer término (x 30–150). Cámara 'cerca': AL PIE DE LA PUERTA,
//     en contrapicado: los dos colosos sentados (de 90 px) a los lados de la puerta altísima, la cornisa y el disco alado arriba, banderolas; el burro y Heródoto llegan abajo (x 90–150, suelo 168).
//   'obra': AMENEMHAT CONSTRUYE: la pirámide blanca a la izquierda y el laberinto a medio hacer pegado a ella, con rampas de adobe, trineos, andamios de madera, obreros pequeños que tiran de un bloque; en primer término, la última losa: o.losa 0–1 (0):
//     se desliza y encaja en su hueco (x 180–230, y 118–140) con un golpe de polvo; el faraón mira desde un estrado con sombrilla (x 70–100, suelo 152); los obreros que empujan, x 236–270, suelo 158.
//   'aire': EL EDIFICIO ENTERO DESDE EL AIRE, inclinado: los doce patios en dos filas de seis, los techos de losas, los pasillos, la pirámide detrás, el canal y las palmeras. o.deshace 0–1 (0): se deshace de arriba abajo en bloques que
//     suben girando y se van con el viento, y debajo queda la arena con la planta apenas marcada; con 1, solo arena y la pirámide de adobe (T.piramideAdobe). Ningún personaje.
//   'giza': cámara 'general': EL CAMINO JUNTO AL NILO con las tres pirámides de Giza detrás (blancas, en su época), palmeras, un pueblito, barcas, una noria no (es de más tarde): un shaduf que sube agua; suelo 160 todo el ancho para caminar. Cámara 'cerca':
//     un bloque de piedra a la sombra de una palmera (asiento en x 120, y 138; suelo 160), con el tintero y los rollos encima; detrás, muy grande y cortada por el cuadro, una cara de la pirámide con sus hiladas; un gato.
//   'siglos': LA PANTALLA PARTIDA EN DOS por una junta de piedra (x 157–162): a la izquierda, hacia el 450 a. C., la mano y la rodilla de un coloso gastado del laberinto, con hierbas y un lagarto (personaje en x 100, suelo 158); a la derecha, hoy, Roma: las columnas rotas del Foro, un pino,
//     una paloma y turistas pequeños (personaje en x 220, suelo 158). La misma luz y la misma altura de la piedra en los dos lados.
//   'lineas': EL LABERINTO EN LÍNEAS DE LUZ sobre el campo de 1888, de noche, azul (la escena añade T.sueno_). o.alza 0–1 (1): las líneas (C.luz) crecen del suelo hasta la cornisa; o.rompe 0–1 (0): se parten en bloques y los bloques en
//     astillas que caen. Cámara 'general': a la altura de los ojos: columnas, puertas y muros de luz alrededor de un personaje (x 160, suelo 160), con la pirámide de adobe detrás. Cámara 'cerca': DESDE EL AIRE: la planta de luz de los doce patios sobre la arena;
//     o.templos 0–1 (0): dos templos dorados (Karnak, con su bosque de columnas y obeliscos; Luxor, con sus dos pilonos), del tamaño justo, bajan y encajan dentro, y sobra un rincón vacío (x 226–262, y 118–140, para el burro de Atom). Devuelve planta y rincon.
//   'grecia': UNA COLINA GRIEGA con su templo de columnas pintado (blanco, azul y rojo), olivos, cabras, el mar con islas y un barco; o.mas 0–1 (0): van saliendo otros cuatro templos en las colinas y en las islas de alrededor; suelo 160 (x 40–110).
// fueraDelante(R, t, o): juncos y piedras de primer término; en 'obra', la cuerda y el rodillo de delante; en 'aire', los bloques que pasan cerca de la cámara.
export function fuera(R, t, o = {}) { return esqueleto(R, t, V_FUERA, o, 'entrada'); }
const V_FUERA = { entrada: { general: V1('#8accec', '#ece2cc', 164), cerca: V1('#4a9ad4', '#ece2cc', 168) }, obra: { general: V1('#8accec', '#d8ac68', 158) }, aire: { general: V1('#e4bc78', '#ece2cc', 180) }, giza: { general: V1('#8accec', '#6aa84a', 160), cerca: V1('#ece2cc', '#bc8e50', 160) },
  siglos: { general: V1('#d8ac68', '#8accec', 158) }, lineas: { general: V1('#141a38', '#28385e', 160), cerca: V1('#24305e', '#805c34', 180) }, grecia: { general: V1('#4a9ad4', '#6aa84a', 160) } };
export function fueraDelante(R, t, o = {}) {}

// ── C · Los patios, los pasillos y el templo ────────────────────────────────────────────────────────────────────
// patios(R, t, o). Todo es la piedra blanca del laberinto, con relieves tallados y pintados en los muros. o.luz: 'manana' (por omisión) | 'tarde' | 'antorcha' (de noche o muy adentro). o.encuadre:
//   'patio': cámara 'general': EL PATIO DE COLUMNAS BLANCAS: columnata alta de papiros en tres lados, el cielo arriba (solo sobre x 90–270), los haces de sol de lado con motas, las sombras de las columnas en las losas, un estanque con lotos, sirvientes pequeños; una puerta al fondo (x 214–238, suelo 130) y otra
//     a la izquierda (x 6–24); suelo 160. Las dos columnas de primer término van en patiosDelante. Cámara 'cerca': LA COLUMNA DEL OVILLO: una columna enorme a la derecha del centro (x 176–206, de arriba abajo, con su basa en y 158) y otras detrás en fila, con tres puertas iguales
//     entre ellas; sitio para Atom enredado delante de la columna (x 150–175, suelo 164) y para quien pasa por detrás (suelo 146). Devuelve columna.
//   'cuartos': LOS CUARTOS EN FILA, de lado, como una casa de muñecas cortada: cuatro cuartos tallados seguidos, cada uno de otro color de relieve y con sus cosas (tinajas, una estatua, arcones, un altar), unidos por puertas en la misma línea (x 78, 156 y 234; suelo 152), el techo de losas gruesas en corte
//     y arriba, la azotea con el cielo; y una galería de columnas al final (x 250–319). Se camina de punta a punta. Los marcos de las puertas de delante van en patiosDelante.
//   'corredor': EL CORREDOR LARGUÍSIMO en perspectiva central: muros tallados con filas de figuras (de perfil, pintadas), puertas a los dos lados, vigas de piedra en el techo; o.luz 'antorcha' por omisión aquí: lo alumbra quien lleva la antorcha (o.foco [x, y], 150, 100): las sombras de las figuras
//     se alargan y se mueven; al fondo, un cruce oscuro. Quien camina va por el centro (suelo 164 cerca y 118 lejos; devuelve suelo(f)).
//   'cruce': EL CRUCE DE PASILLOS DESDE ARRIBA, sin techo: un laberinto de muros gruesos en vista cenital inclinada que llena el cuadro, con cuatro pasillos que se cruzan en el centro (160, 96), esquinas, un gato dormido, lámparas en hornacinas y arena; los chibis se ven de pie, a su escala normal, por los
//     pasillos: devuelve pasos, tres recorridos distintos [[x, y], …] que entran y salen por lados distintos. Lo que tapa a quien pasa por detrás de un muro, en patiosDelante.
//   'arena': EL DIBUJO EN LA ARENA: un rincón del patio con el suelo cubierto de arena fina, visto desde arriba y de tres cuartos; el dibujo del edificio en corte ocupa x 70–250, y 70–150: arriba, los cuartos de arriba; una línea de suelo; abajo, los cuartos de abajo. o.dibuja 0–1 (1): se va dibujando, y los cuartos se llenan solos en
//     cadena (los de arriba primero); el guía va detrás del dibujo (x 60, suelo 66…: arriba, de pie, suelo 74) y quien mira, delante a la derecha (x 268, suelo 160). Devuelve punta (dónde va la vara).
// templo(R, t, o). o.encuadre:
//   'ofrendas': LA CAPILLA DEL FARAÓN: la estatua sentada y grande de Amenemhat (nemes, 90 px) en su nicho, con la luz de una claraboya, la mesa de ofrendas delante (panes, flores, uvas, jarras), incensarios con humo que sube, los muros pintados y dos hileras de columnas; los sacerdotes a los lados (x 90 y 230, suelo 160).
//   'azotea': LA AZOTEA: un mar de losas gigantes hasta el horizonte, con las juntas, los doce huecos de los patios que se adivinan (de alguno asoma la copa de una palmera y luz), la pirámide blanca a la derecha, el lago y el verde al fondo, el sol de la tarde; un personaje pequeño de pie a la izquierda (x 70, suelo 142). Devuelve patio (el borde por donde asoma una cabecita, x 190, y 150).
// patiosDelante y temploDelante(R, t, o): lo que va por delante de los personajes en cada encuadre (columnas de primer término, marcos, muros, la mesa de ofrendas baja).
export function patios(R, t, o = {}) { return esqueleto(R, t, V_PATIOS, o, 'patio'); }
const V_PATIOS = { patio: { general: V1('#8accec', '#ece2cc', 160), cerca: V1('#ece2cc', '#b8a688', 164) }, cuartos: { general: V1('#8accec', '#b8a688', 152) }, corredor: { general: V1('#7e6c56', '#d8ac68', 164) }, cruce: { general: V1('#b8a688', '#7e6c56', 110) }, arena: { general: V1('#ece2cc', '#e4bc78', 160) } };
export function patiosDelante(R, t, o = {}) {}
export function templo(R, t, o = {}) { return esqueleto(R, t, V_TEMPLO, o, 'ofrendas'); }
const V_TEMPLO = { ofrendas: { general: V1('#7e6c56', '#d8ac68', 160) }, azotea: { general: V1('#8accec', '#ece2cc', 142) } };
export function temploDelante(R, t, o = {}) {}

// ── D · El lago del cocodrilo ───────────────────────────────────────────────────────────────────────────────────
// cocodrilo(R, x, suelo, t, o): EL COCODRILO MANSO, SIEMPRE EL MISMO, de perfil y tumbado; (x, suelo) el centro de la panza. o.s escala (1: unos 70 px de largo; 2 para cerca), o.dir 1 | −1 (hacia dónde mira), o.boca 0–1 (abierta), o.ojo 0–1 (1 abierto), o.anda (camina
//   con pasitos), o.nada (solo asoman el lomo, la cabeza y los aretes, con su estela), o.traga 0–1 (el bulto que baja por la garganta), o.cola (cuánto la mueve). Aretes de aro de oro que se mecen, dos pulseras de oro en las patas de delante, escamas con luz y sombra, dientes chatos. Devuelve { boca: [x, y], ojo, arete, pulsera, lomo }.
// lago(R, t, o). EL LAGO DEL TEMPLO DE SOBEK: agua verde azulada con reflejos y lotos, juncos y papiros, muros bajos de piedra blanca, palmeras. o.hora: 'amanecer' | 'dia' (por omisión) | 'tarde'. o.encuadre:
//   'orilla': cámara 'general': EL MUELLE de piedra que entra en el lago por la derecha (x 150–319, y 128–150; se pisa en suelo 134) con dos figuras de pie; a la izquierda, el agua, con los OJOS DEL COCODRILO que salen (o.ojos 0–1, 0; o.ojosX, 100). El templo pequeño detrás. Cámara 'cerca': EL EMBARCADERO: una barca de vela blanca que
//     llega (o.barca 0–1: de fuera a atracada, 1) con su barquero, los escalones y el poste, sacos y ánforas; quien baja, x 150 → 200, suelo 156; quien espera, x 236, suelo 156. El casco de la barca, en lagoDelante.
//   'santuario': LA ESTATUA DE SOBEK (hombre con cabeza de cocodrilo, sentado, 110 px, de piedra verde con la corona de plumas y el disco) de frente, en su patio junto al agua, con el sol que sale detrás; las garras sobre las rodillas, a la altura de los niños subidos a un escalón (x 118 y 202, suelo 150); flores de loto por el suelo; ibis.
//   'cocodrilo': cámara 'general': EL COCODRILO EN SU ESTERA (escala 2, x 60–250, suelo 150, con T.cocodrilo; o.croco = sus opciones, false: no lo pinta), cojines, un cuenco de agua, un parasol de palma que se mece; el sacerdote de rodillas junto a la pata de delante (x 226, suelo 160); Atom detrás (x 110, suelo 128). Cámara 'cerca': DE FRENTE, su cabeza enorme en primer término
//     (x 90–230, y 70–165), con los ojos dorados (o.ojo 0–1, abre uno y luego los dos), los aretes a los lados y las pulseras abajo; quien lo saluda queda detrás, a la izquierda (x 50, suelo 120) y a la derecha (x 270).
//   'boca': LA COMIDA de perfil y de cerca: la cabeza y medio cuerpo (escala 3) con la boca abierta (o.boca 0–1); o.come 0–1: el pastelito, la carne y el chorro de miel con leche caen dentro, y la garganta traga; el sacerdote que sujeta la mandíbula, x 190, suelo 158 (detrás del morro), y el que vacía la bandeja, x 236, suelo 158.
//   'nado': EL LAGO DESDE ARRIBA y de lado: el cocodrilo nada de izquierda a derecha muy digno (o.x 40→280), con estela en V, los patos que se apartan, lotos que se mecen, peces que se adivinan y la otra orilla con palmeras; sin personajes en el agua (los sacerdotes, pequeños, en la orilla de arriba).
//   'carrera': cámara 'general': LA ORILLA LARGA de lado, con el camino de losas (suelo 158) para correr de izquierda a derecha, y el lago detrás con el cocodrilo que ya sale por la derecha (o.x); el paisaje resbala (o.corre: px que ha corrido el fondo). Cámara 'cerca': EL OTRO LADO DEL LAGO: el cocodrilo en la arena a la
//     izquierda (x 50–150, suelo 158, boca o.boca), con la bandeja volcada; Atom delante, a la derecha (x 186, suelo 160); o.sombrero 0–1: el sombrero asomando entre sus dientes.
//   'tumba': LA TUMBITA DEL COCODRILO: una capilla de piedra blanca, a media altura de un chibi y medio, con la puerta pintada y cerrada y un cocodrilo tallado encima con flores; palmeras, el muro del lago y un gato; tarde. El sacerdote, x 118, suelo 160.
// lagoDelante(R, t, o): juncos, papiros y el casco de la barca.
export function cocodrilo(R, x, suelo, t, o = {}) { const s = o.s ?? 1; R.rect(Math.round(x - 35 * s), Math.round(suelo - 12 * s), Math.round(x + 35 * s), Math.round(suelo), C.croco); return { boca: [x + 35 * s * (o.dir ?? 1), suelo - 6 * s] }; }
export function lago(R, t, o = {}) { return esqueleto(R, t, V_LAGO, o, 'orilla'); }
const V_LAGO = { orilla: { general: V1('#8accec', '#1f5f7a', 134), cerca: V1('#8accec', '#3a8ea4', 156) }, santuario: { general: V1('#f4d898', '#3a8ea4', 150) }, cocodrilo: { general: V1('#74c0c4', '#e4bc78', 150), cerca: V1('#3a8ea4', '#6a8a4a', 120) }, boca: { general: V1('#74c0c4', '#6a8a4a', 158) }, nado: { general: V1('#6aa84a', '#1f5f7a', 60) },
  carrera: { general: V1('#8accec', '#e4bc78', 158), cerca: V1('#74c0c4', '#e4bc78', 160) }, tumba: { general: V1('#f4d898', '#d8ac68', 160) } };
export function lagoDelante(R, t, o = {}) {}

// ── E · Heracleópolis y los objetos de cerca ────────────────────────────────────────────────────────────────────
// heracleopolis(R, t, o). LA CIUDAD DE AL LADO: casas de adobe encaladas de dos pisos con toldos naranjas y verdes, palomares, palmeras. o.encuadre:
//   'plaza': cámara 'general': LA PLAZA con LA ESTATUA DE LA MANGOSTA de pie sobre las patas de atrás (de bronce, 70 px, en su pedestal; x 150–180), orgullosa, con un disco de sol; a sus pies, una cesta de huevos (o.huevos 0–1, cuántos hay) y flores; puestos con toldo, gente pequeña, una mangosta de verdad que se rasca; vecinos en x 100, 210 y 240, suelo 158. Cámara 'cerca': LA MURALLA de la ciudad,
//     de lado: las almenas a la altura de la cintura de quien se asoma (van en heracleopolisDelante; suelo 150), y al fondo, sobre el campo, el laberinto blanco lejano con LA BANDERA DEL COCODRILO que ondea, bien visible (40 px: el mástil en x 232, y 30–86); una mangosta en la almena (x 120).
//   'plinio': EL ESTUDIO DE PLINIO en Roma, de noche: la mesa con lámparas de aceite, tinteros y muchos rollos; estantes de casillas llenos de rollos, un busto, la ventana con el golfo de Nápoles y el Vesubio dormido (sin humo); él va sentado detrás de la mesa (x 150, suelo 150, asoma medio cuerpo; la mesa, en Delante); o.torre 0–1 (0): la torre de rollos de la derecha se ladea y se viene abajo encima de la mesa.
//   'ribera': LA ORILLA A RAS DE SUELO: hierba, juncos y barro en primer término, el agua detrás con dos ojos de cocodrilo que miran (o.ojos 0–1, 1); LA MANGOSTA (de verdad, de unos 60 px de largo, parda, con vida) empuja un huevo grande con las patas (o.x 60→250: rueda), se para, mira a los lados y sigue. Sin personajes.
// inserto(R, t, o). LOS OBJETOS DE CERCA, siempre sobre su sitio y con cosas alrededor. o.encuadre:
//   'bandeja': la bandeja de plata sobre un mantel a rayas, junto al lago (borrado al fondo): el pastelito de miel, la carne asada y la jarrita de miel con leche; o.pone 0–3 (3): cuántas cosas hay (con fracción, la que baja). Devuelve sitios.
//   'rollo': EL ROLLO DE HERÓDOTO sobre sus rodillas (el manto terracota), abierto: a la izquierda, renglones de trazos que no se leen; en el centro, el edificio en corte: o.dibuja 0–1 (1): primero los cuartos de arriba, con tinta segura; o.tacha 0–1 (0): abajo, solo un contorno de puntos con una raya. Devuelve pluma [x, y] (la escena pone T.mano). Al lado, el tintero y una hoja de palma.
//   'astilla': LA PALMA DE LA MANO de Petrie (T.mano grande no: el hueco para T.mano en x 150, y 118) sobre la zanja blanca borrosa; o.cae 0–1: una astilla de caliza cae y se posa; o.astillas 1–4; la grande (40 px) enseña las rayas paralelas del cincel. Devuelve palma.
//   'balanza': UNA BALANZA de bronce de dos platos sobre un escalón del patio blanco (300 px de ancho no: x 60–260, y 40–160): en el plato izquierdo, un montón de templitos griegos (o.templos 0–7, 4), en el derecho, el laberinto pequeñito con su pirámide; el lado del laberinto pesa más siempre: con cada templito la balanza tiembla, sube 2 px y vuelve. Devuelve platos.
// heracleopolisDelante(R, t, o): las almenas ('plaza' cerca), la mesa de Plinio con sus rollos ('plinio'), los juncos ('ribera').
export function heracleopolis(R, t, o = {}) { return esqueleto(R, t, V_HERACLEOPOLIS, o, 'plaza'); }
const V_HERACLEOPOLIS = { plaza: { general: V1('#8accec', '#e4bc78', 158), cerca: V1('#8accec', '#a8805a', 150) }, plinio: { general: V1('#5a3820', '#8a5a34', 150) }, ribera: { general: V1('#3a8ea4', '#6aa84a', 160) } };
export function heracleopolisDelante(R, t, o = {}) {}
export function inserto(R, t, o = {}) { return esqueleto(R, t, V_INSERTO, o, 'rollo'); }
const V_INSERTO = { bandeja: { general: V1('#74c0c4', '#e4bc78', 180) }, rollo: { general: V1('#d8743a', '#ecdcac', 180) }, astilla: { general: V1('#f4ecd8', '#bc8e50', 180) }, balanza: { general: V1('#ece2cc', '#a47a40', 160) } };

// ── F · El laberinto cantera ────────────────────────────────────────────────────────────────────────────────────
// cantera(R, t, o). EL MISMO LABERINTO BLANCO mientras se lo llevan (época romana y después). o.encuadre:
//   'esquina': LA ESQUINA PICADA del edificio de cerca: la cornisa rota, relieves con golpes, un coloso sin nariz (la nariz de piedra, 40 px, en el suelo, x 90–130), matas; un vecino que pasa silbando (x 200, suelo 160).
//   'mostrador': LA «FERRETERÍA» DEL CANTERO: bajo un toldo de rayas, un mostrador hecho con un bloque del laberinto (x 110–220, y 118–150; en canteraDelante), y detrás, en estantes de piedra, columnas cortas por tamaños, bloques, capiteles y losas colgadas de cuerdas como si fueran herramientas; una grúa de madera; el cantero detrás (x 165, suelo 140, asoma medio cuerpo) y el cliente delante (x 80, suelo 162).
//   'fila': cámara 'general': LA FILA de gente con carretas, burros y bueyes que serpentea desde el edificio (al fondo a la izquierda, ya con huecos) hasta el primer término; gente pequeña en la fila, y tres sitios para personajes (x 70, 130 y 200, suelo 162). Cámara 'cerca': LA CARGA: una rampa de piedra a la derecha con una columna que baja rodando por ella (o.columna 0–1),
//     y la carretilla de Atom en x 130–160, suelo 160 (o.palanca 0–1: la carretilla hace balancín y levanta el mango); arriba, sitio para que Atom vuele (x 60–200, y 10–100: el cielo con nubes y una grúa).
//   'siglos': EL EDIFICIO DE FRENTE, SIEMPRE EN EL MISMO SITIO, que baja: o.queda 1→0 (1): se van la cornisa, los techos, las columnas y los muros, hilada a hilada; el sol y la luna cruzan rápido (o.dias: cuántos), las carretas pequeñas no paran, crecen palmeras, y con o.queda < 0,3 salen casitas de adobe encima; la pirámide de detrás va perdiendo su piel blanca hasta quedar en adobe. Sin personajes.
//   'pueblito': EL PUEBLITO DE LADRILLO sobre las ruinas: casitas con ropa tendida, hornos que humean, gallinas, niños pequeños que corren, trozos de columna usados de banco y de mesa; el camino por donde se va la última columna en una carreta (o.carreta 0–1: se aleja hacia la derecha); suelo 158.
//   'cincel': DOS MANOS NO: EL BLOQUE de cerca (x 90–230, y 60–150), con un relieve, y dos canteros a los lados con cuña y mazo (x 70 y 250, suelo 158); o.golpe 0–1: el mazo cae, salta una lluvia de ASTILLAS BLANCAS y el bloque se raja (o.raja 0–1); el suelo ya cubierto de astillas que suben (o.capa 0–1).
//   'resto': LO QUE QUEDÓ, al atardecer: un campo de piedritas blancas con tres pedazos de columna (el mayor, 50 px), un trozo de relieve y una lagartija; el viento levanta polvo; T.piramideAdobe lejos; nubes naranjas. Suelo 160.
// canteraDelante(R, t, o): el mostrador, la rampa, las gallinas y la cerca de delante.
export function cantera(R, t, o = {}) { return esqueleto(R, t, V_CANTERA, o, 'fila'); }
const V_CANTERA = { esquina: { general: V1('#8accec', '#ece2cc', 160) }, mostrador: { general: V1('#d8ac68', '#7e6c56', 162) }, fila: { general: V1('#8accec', '#e4bc78', 162), cerca: V1('#8accec', '#b8a688', 160) }, siglos: { general: V1('#8accec', '#e4bc78', 164) }, pueblito: { general: V1('#f4d898', '#a8805a', 158) }, cincel: { general: V1('#b8a688', '#f4ecd8', 158) }, resto: { general: V1('#ff9a3a', '#bc8e50', 160) } };
export function canteraDelante(R, t, o = {}) {}

// ── G · Hawara, 1888 ────────────────────────────────────────────────────────────────────────────────────────────
// hawara(R, t, o). El desierto a la orilla del Fayún, con T.piramideAdobe en todas las vistas de fuera, cada una con otra luz y otro sitio de la pirámide. o.encuadre:
//   'llegada': LA CARAVANA: una duna en primer término por la que se camina de izquierda a derecha (suelo 160), palmeras y el verde del Fayún al fondo a la izquierda, la pirámide a la derecha, cerca (w 150); burros con cajas y un baúl en fila (los pinta el decorado: o.x, por dónde va el primero), polvo, huellas; mañana.
//   'lomas': cámara 'general': EL CAMPO DE LOMAS desde lo alto de una (suelo 150, x 30–110): lomas de arena con PAREDES BAJAS DE LADRILLO que asoman en cuadrículas hasta la pirámide (w 110, a la derecha), sombras largas, un milano, dos obreros pequeños. Cámara 'cerca': ENTRE LAS PAREDES, a la altura de los ojos: un pasillo de muritos de ladrillo a la cintura, con la tienda blanca de los alemanes de 1843,
//     un trípode y una mesa plegable con el plano grande (en hawaraDelante: x 120–200, y 128); los dos alemanes detrás de la mesa (x 135 y 185, suelo 150); o.sepia 0–1 (0): el recuerdo, en sepia.
//   'cuartito': UN CUARTITO DE LADRILLO por dentro, sin techo, de cara: tan estrecho que Petrie toca las dos paredes con los brazos abiertos (paredes en x 128 y 192; él en x 160, suelo 158), un horno de pan, un poyo, tiestos, una olla de cocina medio enterrada (o.olla 0–1 (0): ya no está, la tiene él); por encima, el cielo y la punta de la pirámide.
//   'campamento': LA MESA DE PETRIE: su tienda remendada, la mesa de cajas (x 120–230, y 120; en hawaraDelante) llena de TIESTOS ORDENADOS por filas, latas de conserva, un cordel con etiquetas en blanco, una lámpara; a la izquierda, el montón de basura antigua (x 20–80, y 130–160) de donde recoge; alguien con la estatuilla dorada en x 250, suelo 160.
//   'zanja': cámara 'general': LA ZANJA EN CORTE, de lado y con las capas bien separadas: arriba (y 30–62) el aire, la pirámide lejos y una casita de ladrillo cortada; debajo, arena; después LA CAPA BLANCA DE ASTILLAS (y 84–136, más alta que un chibi, de punta a punta) que brilla; y abajo del todo, sin ver aún el piso (o.piso 0–1 (0): se descubre la losa lisa, y 150). Petrie de pie en el hueco de la zanja (x 130–190, suelo 150),
//     una escalera de mano, cestas que suben con una cuerda; caen piedritas (o.caen 0–1, 0,5). Cámara 'cerca': EL BLANCO DE LAS ASTILLAS A RAS DE SUELO hasta el horizonte: astillas grandes (12–24 px, con marcas de cincel) en primer término y cada vez más pequeñas, los obreros en fila con cestas a lo lejos, la pirámide pequeña (w 60) al fondo; aire que tiembla; suelo 160.
//   'visitas': EL BORDE DE LA ZANJA con las visitas elegantes: una alfombra y una mesita de té absurda en mitad del desierto, el burro con montura de lado, la sombrilla clavada, un montón de astillas delante (x 130–190, y 140–166); las visitas en x 190–250, suelo 158, y Petrie en x 110, suelo 160; tarde.
//   'piso': cámara 'general': EL PISO LISO: en el fondo de una zanja ancha, los obreros barren (sitios x 90, 150 y 210, suelo 150) y o.barrido 0–1 (0) descubre de izquierda a derecha una losa enorme, lisa y clara que sigue por debajo del corte; paredes de la zanja con la capa blanca. Cámara 'cerca': DESDE ARRIBA, cenital inclinada: el piso inmenso con sus juntas, las sombras largas, cordeles y estacas, montones de
//     cestas en los bordes; Petrie, pequeño, en el centro (x 160, suelo 104) con su sombra larga; o.pasos 0–1: la hilera de huellas que va dejando.
// hawaraDelante(R, t, o): la mesa del plano, la de los tiestos, el borde de la zanja, las astillas de primer término y la cesta.
export function hawara(R, t, o = {}) { return esqueleto(R, t, V_HAWARA, o, 'lomas'); }
const V_HAWARA = { llegada: { general: V1('#8accec', '#e4bc78', 160) }, lomas: { general: V1('#8accec', '#e4bc78', 150), cerca: V1('#d8f0f0', '#a8805a', 150) }, cuartito: { general: V1('#8accec', '#a8805a', 158) }, campamento: { general: V1('#f4d898', '#bc8e50', 160) }, zanja: { general: V1('#bc8e50', '#f4ecd8', 150), cerca: V1('#8accec', '#f4ecd8', 160) }, visitas: { general: V1('#f4d898', '#e4bc78', 158) }, piso: { general: V1('#bc8e50', '#d8ac68', 150), cerca: V1('#d8ac68', '#ece2cc', 104) } };
export function hawaraDelante(R, t, o = {}) {}

// ── H · La pirámide de adobe ────────────────────────────────────────────────────────────────────────────────────
// piramide(R, t, o). o.encuadre:
//   'ladera': cámara 'general': LA PIRÁMIDE ENORME que no cabe en el cuadro (T.piramideAdobe con w 300, base 164, o más): quien la rodea va al pie, pequeño (suelo 166, x 20–300), con montones de ladrillos caídos, un burro y una escalera apoyada. Cámara 'cerca': LOS LADRILLOS DE CERCA: la ladera de adobe llena el cuadro, con ladrillos de 22 × 9 px, paja, grietas, arena que resbala y nidos de abeja;
//     un ladrillo que se saca (x 178–200, y 84–93; o.saca 0–1) y deja un hueco oscuro del que sale un lagarto (o.lagarto 0–1); Petrie de pie en un escalón (x 140, suelo 142).
//   'boca': cámara 'general': LA BOCA DEL TÚNEL recién abierta en la ladera (x 200–240, y 96–140, con su marco de tablas), la cadena de obreros que saca ladrillos (sitios x 60, 100, 140, 180, suelo 158), el montón que crece (o.monton 0–1), una carretilla, cestas, faroles. Cámara 'cerca': LA BOCA DE FRENTE, grande (x 100–220, y 50–158), oscura por dentro, con las tablas del marco: Atom de pie en el centro
//     (x 160, suelo 158) sujetando el techo; o.arena 0–1 (0): primero un hilito, luego un chorro y al final un montón que llena la boca hasta y 100 (la que lo tapa va en piramideDelante) y deja solo un sombrero encima (devuelve sombrero).
//   'tunel': cámara 'general': EL TÚNEL DE LADO, EN CORTE: un tubo estrecho (y 84–132) que entra desde la izquierda por entre hiladas de ladrillo puestas sobre arena; un hombre al fondo (x 210, suelo 130), agachado; o.arena 0–1: al quitar el ladrillo de arriba (x 222–238), la arena cae a chorro y hace montón; un farol, tablas puestas; el corte de ladrillo y arena llena el resto del cuadro, con capas y alguna
//     piedra. Cámara 'cerca': DE FRENTE, POR EL TÚNEL, hacia la boca: un pasillo cuadrado de ladrillo en perspectiva con la luz del día al fondo (disco de luz en 160, 70), las tablas del techo y los puntales (o.tablas 0–5), arena que gotea; quien gatea viene hacia nosotros (suelo 150; devuelve suelo(f)).
//   'corte': LA PIRÁMIDE ENTERA EN CORTE. Cámara 'general': de noche, de frente: la silueta de adobe cortada (x 30–290, y 24–140) con su LABERINTO DENTRO bien legible: la entrada por la derecha abajo, el pasillo que baja, un cuarto sin salida con trampilla en el techo, otro pasillo, otro cuarto igual, el pasillo largo relleno de piedra que no lleva a nada, los dos pozos falsos y, en el centro, la cámara
//     del faraón con su agua; o.antorchas: [[x, y], …] luces pequeñas que alumbran lo que tienen cerca; estrellas, luna. Devuelve ruta [[x, y], …] y los sitios (cuarto, pozos, pasillo, camara). Cámara 'cerca': SOLO EL LADO IZQUIERDO, de día, más grande: la ladera, y dentro o.tunel 0–1 (0): el túnel recto de Petrie que avanza hacia la cámara (arriba a la derecha, x 236–300, y 96–140), con una luz en la punta; en el cielo, o.dias (0–1) el sol y la
//     luna que cruzan varias veces; el campamento pequeño fuera, y otra temporada (la tienda se va y vuelve en o.dias 0,5).
// piramideDelante(R, t, o): los puntales de delante, el montón de arena de la boca y el borde del corte.
export function piramide(R, t, o = {}) { return esqueleto(R, t, V_PIRAMIDE, o, 'ladera'); }
const V_PIRAMIDE = { ladera: { general: V1('#8accec', '#a8805a', 166), cerca: V1('#d0a878', '#785638', 142) }, boca: { general: V1('#a8805a', '#e4bc78', 158), cerca: V1('#785638', '#36261c', 158) }, tunel: { general: V1('#785638', '#36261c', 130), cerca: V1('#4c3524', '#f4d898', 150) }, corte: { general: V1('#141a38', '#4c3524', 180), cerca: V1('#8accec', '#785638', 180) } };
export function piramideDelante(R, t, o = {}) {}

// ── I · El laberinto de dentro de la pirámide y la cámara del faraón ────────────────────────────────────────────
// trampas(R, t, o). POR DENTRO: sillares grandes de caliza amarillenta, techos bajos, oscuridad azulada con la luz de las antorchas (o.focos: [[x, y], …]). La escena pone T.sueno_ cuando salen los ladrones. o.encuadre:
//   'cuarto': UN CUARTO SIN SALIDA, de frente: tres paredes de sillares, vasijas rotas; en el techo, la losa que se corre: o.trampilla 0–1 (0): se desliza hacia la derecha y deja un hueco negro (x 140–180, y 18–30) por el que cae polvo y un hilo de luz; los tres ladrones, x 100, 160 y 215, suelo 154.
//   'pozos': DOS POZOS FALSOS en el suelo de una galería, vistos de tres cuartos y en corte por delante, para ver que no son nada: el de la izquierda (x 84–124, y 122–166, el fondo a un metro) y el de la derecha (x 196–236); una piedra que cae (o.piedra 0–1); quien se asoma, x 70, suelo 120; quien está dentro del segundo asoma la mano (devuelve manoPozo).
//   'pasillo': cámara 'general': EL PASILLO RELLENO DE PIEDRA de lado, en corte, larguísimo: bloques que lo tapan de abajo arriba y que se van sacando: o.vacio 0–1 (0): de derecha a izquierda, quedan montones detrás; ladrones en cadena, x 200, 235 y 270, suelo 144. Cámara 'cerca': EL FINAL DEL PASILLO, de frente: una pared lisa, sin nada, que llena el fondo (x 90–230, y 40–140), con marcas
//     de palancas; los tres de espaldas y de medio lado delante (x 120, 160 y 200, suelo 156).
//   'lodo': EL PASILLO BAJO CON LODO, de lado: el techo a y 96 y el suelo de lodo con agua a y 146: solo se pasa acostado; o.foco [x, y] la lámpara que avanza; burbujas, gotas, huellas de manos; al fondo a la derecha, la misma pared lisa (x 288); devuelve suelo (quien se arrastra va acostado: x 60 → 240).
// camara(R, t, o). LA CÁMARA DEL FARAÓN: tallada en un solo bloque de cuarcita amarilla pulida, con el agua oscura a media altura y dos sarcófagos lisos de cuarcita con la tapa corrida, VACÍOS. o.vela [x, y] | null: la única luz, cálida, que tiembla y se refleja en la piedra pulida y en el agua. o.encuadre:
//   'hueco': cámara 'general': DESDE DENTRO, A OSCURAS, mirando hacia arriba: el techo de losas inmensas y, en una, el HUECO roto (x 136–184, y 30–66) con luz de farol detrás, por donde asoma una cabeza (la cara en 160, 50); polvo que cae en el haz de luz; abajo, el reflejo en el agua. Cámara 'cerca': ARRIBA, EN EL TÚNEL, junto al hueco: el final del túnel de ladrillo con dos faroles y tablas, la losa del techo de la
//     cámara en el suelo con su agujero negro (x 150–190, y 140–152); Petrie de rodillas o de pie (x 130, suelo 146), Atom (x 216, suelo 150).
//   'bajada': LA CÁMARA EN CORTE, de lado: arriba el hueco (x 150), la escalera de cuerda que baja (o.baja 0–1: por dónde va el muchacho con la vela; la escala se mece) y la luz que va descubriendo los muros pulidos, los sarcófagos y el agua (suelo del agua, y 138). Devuelve muchacho [x, y] y vela [x, y].
//   'sarcofagos': DESDE ARRIBA, por el hueco: los dos sarcófagos abiertos y vacíos (el grande, x 90–180; el pequeño, x 190–250; y 70–130) con el agua que entra y sale, la tapa corrida, el muchacho pequeño con la vela en un borde (x 210, suelo 140), cuencos de alabastro con forma de pato en el agua; el borde roto del hueco enmarca el cuadro (en camaraDelante). o.revela 0–1 (1): la luz que crece.
// trampasDelante y camaraDelante(R, t, o): los bordes del corte, los bloques de delante, el marco del hueco, el agua que tapa las piernas.
export function trampas(R, t, o = {}) { return esqueleto(R, t, V_TRAMPAS, o, 'cuarto'); }
const V_TRAMPAS = { cuarto: { general: V1('#64482a', '#28385e', 154) }, pozos: { general: V1('#64482a', '#36261c', 120) }, pasillo: { general: V1('#36261c', '#a47a40', 144), cerca: V1('#a47a40', '#28385e', 156) }, lodo: { general: V1('#36261c', '#6a4a30', 146) } };
export function trampasDelante(R, t, o = {}) {}
export function camara(R, t, o = {}) { return esqueleto(R, t, V_CAMARA, o, 'sarcofagos'); }
const V_CAMARA = { hueco: { general: V1('#0e1424', '#28385e', 180), cerca: V1('#4c3524', '#a47a40', 146) }, bajada: { general: V1('#182340', '#1c4a5a', 138) }, sarcofagos: { general: V1('#a47a40', '#1c4a5a', 140) } };
export function camaraDelante(R, t, o = {}) {}

// ── J · Hawara hoy ──────────────────────────────────────────────────────────────────────────────────────────────
// hoy(R, t, o). EL CAMPO DE HOY: arena con astillas blancas sueltas, EL CANAL ancho de agua verde que lo parte en dos con sus orillas de tierra y juncos, sembrados y palmeras al fondo, postes de la luz con cables, T.piramideAdobe. o.encuadre:
//   'campo': cámara 'general': DE FRENTE: el canal entra por abajo a la derecha y se va en diagonal hacia el horizonte; la pirámide a la izquierda (w 130, base 104); en primer término, el sitio de LA PUERTA QUE YA NO EXISTE: dos basas de piedra partidas (x 96 y 130, suelo 160) entre las que cruza Atom; una garza, un perro que duerme. Cámara 'cerca': UNA PALA VIEJA CLAVADA (de 1911), enorme en primer término (x 150–180,
//     y 40–150), oxidada, con un nido y su pajarito en el mango, telarañas; la arena que corre con el viento y tapa una lata; detrás, el campo vacío y la pirámide pequeña a la derecha (w 70).
//   'canal': EL CANAL de punta a punta, de lado y a ras de agua: el agua con reflejos ocupa y 96–150, garzas, un barquito de papel (o.barco 0–1), un tubo de riego, la orilla cortada donde se ven astillas y un trozo de columna; detrás, la pirámide centrada a la derecha (w 150) y su reflejo; mañana. Suelo 160 en la orilla de delante.
//   'radar': cámara 'general': EL APARATO DEL RADAR: un carrito de tres ruedas con su caja naranja, su manillar y su pantallita (o.x: por dónde va, 60→250; lo empujan en x − 16, suelo 156), cordeles en paralelo en la arena, una mesa con portátiles bajo una sombrilla (x 236–290), una camioneta blanca; la pirámide lejos. Cámara 'cerca': EN CORTE: arriba (y 40–84) la arena y las ruedas del
//     carrito, grandes, con las piernas de quien empuja (los chibis enteros, suelo 84); abajo, la tierra en capas con las ONDAS del radar que bajan en arcos (o.ondas 0–1) y encienden una línea de luz (o.linea 0–1) a y 132, por donde ya ha pasado (o.x).
//   'estacas': cámara 'general': UN CUADRO PEQUEÑO DEL CAMPO cercado con estacas y cuerda (o.cuerda 0–1: se va tendiendo; las esquinas, en 110,120 · 220,120 · 244,158 · 86,158), visto desde un poco alto, para que se note que es una esquinita de un campo enorme; aparatos en una caja; los científicos en las esquinas. Cámara 'cerca': LA PALA Y EL SUELO: a ras de arena, una pala de obra nueva, enorme (x 190–214, y 30–150), clavada junto a Atom
//     (x 150, suelo 156); la cuerda del cuadro cruza por delante; el sol detrás.
//   'atardecer': EL ÚLTIMO PLANO: el campo vacío al atardecer, el cielo naranja y violeta con las primeras estrellas, el canal que brilla, la pirámide en silueta a la izquierda (w 120), dos lucecitas de casas; en el centro, la arena lisa y suave de donde sale EL HILO (x 186, y 158); Atom en x 130, suelo 158. Devuelve hilo [x, y].
// hoyDelante(R, t, o): juncos del canal, la cuerda del cuadro y las matas de primer término.
export function hoy(R, t, o = {}) { return esqueleto(R, t, V_HOY, o, 'campo'); }
const V_HOY = { campo: { general: V1('#8accec', '#e4bc78', 160), cerca: V1('#d8f0f0', '#bc8e50', 156) }, canal: { general: V1('#f4d898', '#3a8ea4', 160) }, radar: { general: V1('#8accec', '#e4bc78', 156), cerca: V1('#e4bc78', '#4e3624', 84) }, estacas: { general: V1('#8accec', '#e4bc78', 158), cerca: V1('#d8f0f0', '#e4bc78', 156) }, atardecer: { general: V1('#ff9a3a', '#805c34', 158) } };
export function hoyDelante(R, t, o = {}) {}

// ── K · La excavación de 2026 y los gabinetes ───────────────────────────────────────────────────────────────────
// excavacion(R, t, o). El mismo campo de hoy, con T.piramideAdobe cerca. o.encuadre:
//   'cuadricula': cámara 'general': LA CUADRÍCULA: seis cuadros excavados a distinta profundidad con cuerdas y estacas, cribas que se mecen, cubos, carretillas, una carpa azul, banderines; arqueólogos pequeños que trabajan y sitios para tres personajes (x 80, 160 y 235, suelo 160). Cámara 'cerca': DENTRO DE UN CUADRO: el suelo de tierra apisonada con UNA TABLA DE MADERA grande en el centro (x 120–210, y 130–150;
//     o.tabla 0–1: se levanta por un lado) y debajo… arena (o.debajo 'arena'), con un escarabajo que se asoma; paredes del cuadro con capas, brochas, una lámpara; la arqueóloga en x 104, suelo 150.
//   'bloques': cámara 'general': LA ZANJA DE LOS BLOQUES ENORMES: una zanja honda, de tres cuartos, con cinco bloques de caliza gigantes (cada uno más alto que un chibi) colocados sin orden claro, uno con un trocito de relieve; escaleras de mano, puntales; quien se asoma, arriba en el borde (x 60–250, suelo 78; el borde, en excavacionDelante no: es el suelo); quien baja, x 150, suelo 156. Cámara 'cerca': EL TELÉFONO: en primer
//     término a la derecha, un teléfono grande (x 196–286, y 60–120) cuya pantalla enseña los bloques en directo (o.foto 0–1: el destello y la foto quieta); la escena pone la mano (devuelve agarre); a la izquierda, un bloque enorme y Atom (x 90, suelo 158).
//   'bomba': LA BOMBA DE AGUA: un motor amarillo que tiembla y echa humo (x 70–110, suelo 156), la manguera gorda azul que cruza el cuadro y late (o.late), un hoyo con agua que no baja (x 130–200, y 130–160) con una regla sin números, y a la derecha el canal, adonde cae el chorro (y vuelve por debajo: se ve filtrar por la orilla); un arqueólogo en x 216, suelo 156.
//   'entrada': LA ENTRADA DE LA PIRÁMIDE INUNDADA: el pasillo que baja, con sus escalones de piedra y su dintel, y EL AGUA verde y quieta que llega casi al dintel (y 108); la mole de adobe alrededor; escalones a la vista, tres (Atom baja por ellos: devuelve escalones y agua); una rana; el agua que tapa las piernas, en excavacionDelante.
// gabinete(R, t, o). o.encuadre:
//   'estudio': EL ESTUDIO DEL ARTISTA en Gante, de día y con lluvia en la ventana: planos y dibujos del laberinto en las paredes (sin letras), una maqueta blanca del edificio, pinceles, botes, una mesa larga (x 100–230, y 122; en gabineteDelante) con la carpeta azul (o.carpeta 0–1: cerrada) y el cajón (o.cajon 0–1: se abre y se cierra, con la carpeta dentro); él, detrás, x 165, suelo 144.
//   'instituto': EL INSTITUTO en Egipto: mesas con ordenadores, mapas del subsuelo en colores, una ventana con El Cairo y sus antenas, un ventilador de techo, un samovar; la impresora (x 220–260, y 108–130) que saca hojas (o.sale 0–1) y el estudio encuadernado (40 px; o.estudio 0–1) en la mesa de delante (en gabineteDelante, x 110–210, y 126); los científicos en x 90, 160 y 205, suelo 150.
// excavacionDelante y gabineteDelante(R, t, o): la cuerda y los cubos de delante, el agua de la entrada, las mesas.
export function excavacion(R, t, o = {}) { return esqueleto(R, t, V_EXCAVACION, o, 'cuadricula'); }
const V_EXCAVACION = { cuadricula: { general: V1('#8accec', '#bc8e50', 160), cerca: V1('#805c34', '#bc8e50', 150) }, bloques: { general: V1('#e4bc78', '#ece2cc', 156), cerca: V1('#bc8e50', '#ece2cc', 158) }, bomba: { general: V1('#8accec', '#bc8e50', 156) }, entrada: { general: V1('#a8805a', '#1c4a5a', 108) } };
export function excavacionDelante(R, t, o = {}) {}
export function gabinete(R, t, o = {}) { return esqueleto(R, t, V_GABINETE, o, 'estudio'); }
const V_GABINETE = { estudio: { general: V1('#d8f0f0', '#8a5a34', 144) }, instituto: { general: V1('#d8f0f0', '#5a3820', 150) } };
export function gabineteDelante(R, t, o = {}) {}

// ── L · Debajo del campo ────────────────────────────────────────────────────────────────────────────────────────
// debajo(R, t, o). LO QUE NADIE HA VISTO, siempre en corte bajo la arena y con otra composición en cada vista: arriba una franja fina de campo (más o menos), abajo la tierra en capas (C.tierra0–2, con piedras, raíces y astillas) y dentro lo que se imagina, con piedra dorada y luz azulada (C.luz). La escena añade T.sueno_ encima. o.encuadre:
//   'escalera': arriba, el campo de hoy (y 0–52: el cielo, la pirámide pequeña a la derecha y una persona diminuta con la oreja en el suelo, x 100, suelo 52); debajo, LA ESCALERA DE LOS GUARDIAS (los mismos peldaños, con los tres turquesa) que empieza ya enterrada bajo la arena en x 90, y 66 y baja en zigzag hasta perderse en lo oscuro abajo a la derecha; o.traza 0–1 (1): se dibuja bajando.
//   'reyes': LA SALA DE LOS REYES DORMIDOS: doce no, cinco ESTATUAS DE PIEDRA acostadas en fila sobre sus losas (coronas distintas, brazos cruzados, serenas, de piedra gris azulada: nunca cuerpos), en perspectiva hacia la derecha, entre columnas; o.cola 0–1 (0): la cola de un cocodrilo que se desliza y desaparece detrás de una columna (x 236–290, y 120–150); lámparas apagadas, polvo. Suelo 162.
//   'tapa': LA LOSA DE PETRIE es un techo: la capa de astillas arriba (y 20–44) y, debajo, la losa lisa de punta a punta (y 48–62) que se levanta por la izquierda como una tapa: o.abre 0–1 (0); de debajo sale luz azul y se adivinan las columnas de la planta de abajo.
//   'cuartos': LOS MUROS GRUESOS Y LOS CUARTOS CERRADOS, en corte: a la derecha (x 120–310) la cuadrícula de cuartos a oscuras que se encienden uno a uno (o.enciende 0–1); a la izquierda (x 20–100), LA CASA DE TRES PISOS QUE CUELGA BOCA ABAJO desde el suelo como medida (tejado abajo, a y 158; ventanas con luz, ropa tendida al revés, una maceta que cuelga hacia arriba; o.cuelga 0–1: baja desde el suelo); arriba, el campo (y 0–30).
//   'salones': LA LÁMINA DE 2025: el campo arriba, diminuto (y 0–16), un pozo de tierra larguísimo y, muy abajo, SALONES GIGANTESCOS con columnas que se repiten hasta el infinito, en azul y oro, como dibujados sobre una lámina con los bordes doblados (que se note que es un dibujo); o.baja 0–1 (1): se ven de arriba abajo.
//   'mancha': cámara 'general': LA IMAGEN DEL ESTUDIO: a la izquierda (x 24–170, y 40–150), en un marco de papel, el mapa de MANCHAS ALARGADAS Y CUADRADAS de colores (azul, verde, amarillo, rojo) que se dibuja por líneas (o.traza 0–1, 1); a la derecha (x 188–296, y 48–148), el dibujo de Heródoto en papiro con sus cuartos; o.une 0–1 (0): unas líneas de luz unen las formas que se parecen, y dos no encajan. Todo sobre una mesa con lápices y piedras. Cámara 'cerca': BAJO TIERRA A TAMAÑO REAL:
//     un corte de tierra con dos zonas de otro color (más clara a la izquierda, más oscura y húmeda a la derecha) y ningún muro; las ondas bajan en arcos y rebotan en la frontera (o.ondas 0–1, 1); Atom de pie dentro de la tierra, en un hueco de luz (x 160, suelo 146), que palpa buscando la pared.
//   'dosCosas': LA MISMA MANCHA PARTIDA EN DOS por una junta de luz: arriba, la mancha roja y cuadrada entera (y 24–62, x 100–220); abajo a la izquierda, lo que podría ser: UN CUARTO de piedra con su columna y sus vasijas; abajo a la derecha, UNA BOLSA DE AGUA SALADA con sus cristales de sal y sus burbujas (cada una, x 24–152 y 168–296, y 80–160); o.elige −1…1 (0): cuál brilla más.
//   'tres': LOS TRES HUECOS de la última pregunta, bajo la arena del atardecer (y 0–40): a la izquierda, un rey de piedra dormido; en el centro, un cocodrilo con sus aretes, dormido (T.cocodrilo); a la derecha, agua quieta con un reflejo; o.enciende 0–3 (0): se encienden uno a uno (cada hueco, 84 px de ancho, y 70–150).
// debajoDelante(R, t, o): la columna que tapa la cola ('reyes'), los terrones de delante ('mancha' cerca).
export function debajo(R, t, o = {}) { return esqueleto(R, t, V_DEBAJO, o, 'escalera'); }
const V_DEBAJO = { escalera: { general: V1('#8accec', '#4e3624', 52) }, reyes: { general: V1('#182340', '#4a6088', 162) }, tapa: { general: V1('#f4ecd8', '#28385e', 180) }, cuartos: { general: V1('#4e3624', '#28385e', 180) }, salones: { general: V1('#4e3624', '#182340', 180) }, mancha: { general: V1('#8a5a34', '#ecdcac', 180), cerca: V1('#6a4a30', '#36261c', 146) }, dosCosas: { general: V1('#4e3624', '#1c4a5a', 180) }, tres: { general: V1('#ff9a3a', '#36261c', 180) } };
export function debajoDelante(R, t, o = {}) {}

// ── M · Internet y los mapas ────────────────────────────────────────────────────────────────────────────────────
// internet(R, t, o). o.encuadre:
//   'satelite': EL SATÉLITE sobre Egipto de noche: la curva de la Tierra, el Nilo como un río de luces doradas con el delta y la manchita verde del Fayún (con su brillo, 40 px), estrellas, la atmósfera azul; el satélite grande (80 px, paneles azules) arriba a la izquierda, que pasa despacio; o.haz 0–1 (0): su haz de luz barre y se posa en el Fayún.
//   'pantallas': cámara 'general': UNA PARED DE PANTALLAS EN LA NOCHE: doce pantallas de distintos tamaños (teléfonos, tabletas, monitores, una tele) flotando en un cuarto oscuro con cables; en cada una, EL MISMO DIBUJO cada vez más grande y más loco: un cuarto, un salón, un salón con otro dentro, una ciudad, naves no; o.crece 0–1 (0): se encienden de izquierda a derecha, y la última (x 214–296, y 60–130, la más grande)
//     enseña el objeto brillante; corazones y pulgares que suben (pictogramas). Cámara 'cerca': UN TELÉFONO ENORME de pie (x 112–208, y 14–170) en la oscuridad: la página sube con el dedo (o.sube 0–1), pasan salones cada vez más grandes y se queda en EL OBJETO DE METAL con forma de pastilla, brillante, con destellos y una silueta de persona pequeña al lado para la escala; barra de reacciones con pictogramas; devuelve dedo [x, y] (la escena pone T.mano).
//   'escritorio': EL ESCRITORIO DE ATOM de noche, de frente: una mesa llena de libros, montones de papeles, un flexo, una taza que humea, la pantalla de espaldas con su brillo, la ventana con la ciudad y la luna; la mesa (y 118–150) en internetDelante; o.papeles 0–1 (0): los papeles vuelan; o.cajon 0–1 (0): el cajón se abre; Atom en x 150–200, suelo 150, detrás; delante, suelo 168.
// internetDelante(R, t, o): la mesa de Atom y lo que lleva encima.
// mapa(R, t, o). MAPAS PINTADOS (con equirect y pintar de ov-mapas.js y TIERRA, o a mano), sin letras. o.encuadre:
//   'egipto': EGIPTO DESDE EL DELTA HACIA EL SUR sobre papiro pintado: el Nilo azul, el delta verde, el desierto con dunas y dibujitos (camellos no: burros, palmeras, un hipopótamo), las pirámides de Giza (sin nombre), El Cairo con su silueta (hoy), y EL HILO ROJO (T.hilo) que baja hacia el sur: o.ruta 0–1 (1), de (196, 62) a (150, 128), donde está el laberinto pequeñito; la rosa de los vientos en una esquina tranquila.
//   'fayun': EL OASIS EN RELIEVE, de tres cuartos y más cerca: el Nilo a la derecha, el brazo de agua que entra en el Fayún, el oasis verde con forma de hoja, su lago grande arriba a la izquierda, y EN LA ENTRADA (x 214, y 104) el laberinto con su pirámide (40 px), que brilla (o.brilla 0–1); nubes con su sombra que pasan por encima.
//   'viejo': UN MAPA VIEJO DE PERGAMINO sobre una mesa de madera con compás, lupa, vela y polvo: el dibujo del laberinto en el centro (x 124–196, y 66–114): o.borra 0–1 (0): se desvanece con el polvo y el trapo (devuelve trapo [x, y]: la escena pone T.mano con el trapo) y queda un hueco claro; o.siglos: la vela se consume.
export function internet(R, t, o = {}) { return esqueleto(R, t, V_INTERNET, o, 'pantallas'); }
const V_INTERNET = { satelite: { general: V1('#141a38', '#2a5ab0', 180) }, pantallas: { general: V1('#141a38', '#24305e', 180), cerca: V1('#141a38', '#1c5a7a', 180) }, escritorio: { general: V1('#24305e', '#5a3820', 168) } };
export function internetDelante(R, t, o = {}) {}
export function mapa(R, t, o = {}) { return esqueleto(R, t, V_MAPA, o, 'egipto'); }
const V_MAPA = { egipto: { general: V1('#e4bc78', '#ecdcac', 180) }, fayun: { general: V1('#e4bc78', '#6aa84a', 180) }, viejo: { general: V1('#5a3820', '#ecdcac', 180) } };
