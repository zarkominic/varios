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
export function cantera(R, t, o = {}) { const enc = F_VISTAS[o.encuadre] ? o.encuadre : 'fila', cam = F_VISTAS[enc][o.camara] ? o.camara : 'general'; const g = F_VISTAS[enc][cam](R, t, o); for (const b of f_BASES[enc + ' ' + cam] ?? []) R.base(...b); return { encuadre: enc, camara: cam, ...g }; }
const V_CANTERA = { esquina: { general: V1('#8accec', '#ece2cc', 160) }, mostrador: { general: V1('#d8ac68', '#7e6c56', 162) }, fila: { general: V1('#8accec', '#e4bc78', 162), cerca: V1('#8accec', '#b8a688', 160) }, siglos: { general: V1('#8accec', '#e4bc78', 164) }, pueblito: { general: V1('#f4d898', '#a8805a', 158) }, cincel: { general: V1('#b8a688', '#f4ecd8', 158) }, resto: { general: V1('#ff9a3a', '#bc8e50', 160) } };
export function canteraDelante(R, t, o = {}) { F_DELANTE[o.encuadre]?.[o.camara ?? 'general']?.(R, t, o); }
// ── G · Hawara, 1888 ────────────────────────────────────────────────────────────────────────────────────────────
// hawara(R, t, o): el desierto a la orilla del Fayún, con T.piramideAdobe en todas las vistas, cada una con otra luz, otro primer término y otro sitio de la pirámide. Pinta los 320 × 180 y devuelve
// { encuadre, camara, suelo, libre [x0, x1], …geometría }; la primera vez que se pinta una vista tarda 0,2–0,5 s (guarda lo fijo) y después 2–20 ms. o.encuadre:
//   'llegada' (mañana): LA CARAVANA: el sol bajo a la izquierda (62, 66), el verde del Fayún con su canal, su pueblo y una vela que pasa, la pirámide a la derecha (x 154–310, cima y 49) y dunas de filo
//     vivo. Suelo 160 de punta a punta. LOS BURROS, con cajas, baúl, tienda y cestas, los pinta el decorado: o.x (196), la grupa del primero (cada burro, 34 px; el siguiente, 47 px más atrás);
//     o.n (4), cuántos; o.anda (true; false: parados). Dejan huellas, polvo y sombra larga; van atados uno a otro. g.petrie = [o.x + 50, 160], su sitio delante. g.burros [{ x, lomo, cabeza }].
//   'lomas' (mediodía claro): cámara 'general' (la de omisión): EL CAMPO DE LOMAS desde lo alto de una (suelo 150, x 28–116): cuadrículas de paredes de ladrillo a medio enterrar hasta la pirámide
//     (x 155–273, cima y 15), un cuarto roto en primer término a la derecha (x 226–319, y 118–167), obreros pequeños que cavan y llevan cestas, un milano con su sombra y la sombra de una nube.
//     g.sube(u) → [x, suelo]: la subida de la loma, de (132, 172) a (66, 150). Cámara 'cerca' (aire pálido): ENTRE LAS PAREDES: muritos a la cintura que se van hacia el fondo, la pirámide a
//     la izquierda (cima 66, 49), la tienda blanca con gallardete (x 224–302), un camello detrás del muro, el teodolito (x 98). Los alemanes, DETRÁS de la mesa, en x 137 y 175, suelo 145 (asoman la
//     cabeza y los hombros). En hawaraDelante: LA MESA CON EL PLANO GRANDE (x 115–209, y 137–163; el plano cuelga por delante, con los cuartos en azul y rosa y la pirámide vista desde arriba) y
//     o.sepia 0–1 (0): el recuerdo, en sepia y con el borde claro, encima de todo lo pintado hasta ahí (personajes incluidos).
//   'cuartito' (mediodía): UNA CASITA DE PUEBLO de tres cuartos, sin techo y de cara, delante de la pirámide enorme (cima 92, 26): a la izquierda, el horno de pan, el molino y el poyo con vasijas; a la
//     derecha, la tinaja y la escalera de la azotea; EN EL CENTRO, EL CUARTITO ESTRECHO: Petrie en x 153, suelo 158, con { brazos: true }, toca las dos paredes (caras de dentro en x 149 y 171 a su altura, que
//     se abren hacia delante hasta x 129 y 191). LA OLLA, medio enterrada a sus pies (172, 171); o.olla 0–1 (0): sale y queda el hoyo (la olla en la mano: T.g_enMano(R, 'olla', …)). Palomas, una lagartija, moscas.
//   'campamento' (tarde, sol a la derecha): LA MESA DE PETRIE (x 116–234, y 122–155) llena de TIESTOS EN FILAS, con latas, cuaderno y lámpara; la tienda remendada (x 204–292), el cordel de etiquetas en
//     blanco y una camisa tendida, la lumbre (304, 157), un perro (x 274–294, suelo 176) y, a la izquierda, EL MONTÓN DE BASURA ANTIGUA (x 12–86, y 128–163), de donde recoge con la mano en (84, 158).
//     Se pasa por delante de la mesa con suelo 160–166 (libre x 92–300); la estatuilla, en x 250, suelo 160. o.mesaDelante (false): la mesa pasa a hawaraDelante, para quien esté detrás (x 124–190, suelo 133).
//   'zanja' (día fuerte): cámara 'general': LA ZANJA EN CORTE: arriba (suelo de arriba 62, libre x 220–262), la casita de ladrillo cortada (x 24–95), la pirámide lejos (cima 150, 23), la polea y el montón
//     sacado; debajo, arena, la capa de adobes, LA CAPA BLANCA DE ASTILLAS (y 84–136, de punta a punta, dos chibis de alto, con destellos), arena apretada y tierra. Petrie en el hueco, x 140–176, suelo 150;
//     la escalera de mano de (138, 152) a (120, 52); la cesta que sube llena y baja vacía por x 186 (o.cesta: su fase, 0,1); o.caen 0–1 (0,5): las piedritas que saltan de la capa, rebotan y levantan polvo;
//     o.piso 0–1 (0): la losa lisa aparece desde el centro. Cámara 'cerca': EL BLANCO SIN FIN: las astillas hasta el horizonte (y 88), una senda pisada (suelo 160, x 30–280), dos filas de obreros con cestas (y 103
//     y 124), la pirámide pequeña (cima 236, 59) y el aire que tiembla; en hawaraDelante, astillas grandes con marcas de cincel (y > 163).
//   'visitas' (ocaso): EL BORDE DE LA ZANJA (a la izquierda, con su capa blanca que se va hacia el fondo): la pirámide a contraluz (cima 78, 46), el sol en (206, 86), Petrie en x 106, suelo 160; EL MONTÓN
//     DE ASTILLAS (x 130–188, y 138–166); la alfombra (x 166–288, y 151–167) con las visitas en x 192–250, suelo 158; la mesita del té (270, 144–160), el burro con silla de lado y la sombrilla clavada.
//   'piso' (día): cámara 'general': EL PISO LISO en el fondo de una zanja ancha con la capa blanca alrededor (pared y 63–115), la pirámide asomada (cima 214, 26) y obreros por el borde; o.barrido 0–1 (0) descubre la
//     losa de izquierda a derecha, con su polvo; g.frente(y) da la x hasta donde está barrido en esa fila (los que barren, en x = g.frente(150) − 12 o repartidos en 90, 150 y 210, suelo 150). Cámara 'cerca':
//     DESDE ARRIBA: la losa inmensa con sus juntas, los cordeles que vibran en sus estacas, las cestas del borde y la sombra de la pirámide, que entra por la derecha. o.pasos 0–1 (0): las huellas y la sombra
//     larga de quien cuenta pasos; g.petrie = [centro x, suelo] (de (286, 150) a (168, 104)): R.actor(…, g.petrie[0] − 7, g.petrie[1]). o.petrie [x, suelo] pone la sombra en otro sitio; false la quita.
// hawaraDelante(R, t, o), después de los actores y con LAS MISMAS opciones: la mesa del plano y el sepia (lomas cerca), la mesa de los tiestos si o.mesaDelante, las astillas del borde y del primer término,
//   las cestas y el pico (piso) y las matas de abajo (y > 165).
export function hawara(R, t, o = {}) {
  const enc = V_HAWARA[o.encuadre] ? o.encuadre : 'lomas', cam = V_HAWARA[enc][o.camara] ? o.camara : 'general', g = V_HAWARA[enc][cam](R, t, o);
  for (const b of g_BASES[`${enc} ${cam}`] ?? []) if (!(o.mesaDelante && b[4] === 'la mesa') && !(b[4] === 'la olla' && (o.olla ?? 0) >= 0.5)) R.base(...b);
  return { encuadre: enc, camara: cam, ...g };
}
const V_HAWARA = { llegada: { general: g_llegada }, lomas: { general: g_lomas, cerca: g_entre }, cuartito: { general: g_cuartito }, campamento: { general: g_campamento }, zanja: { general: g_zanja, cerca: g_blanco }, visitas: { general: g_visitas }, piso: { general: g_piso, cerca: g_arriba } };
export function hawaraDelante(R, t, o = {}) {
  const enc = V_HAWARA[o.encuadre] ? o.encuadre : 'lomas', cam = V_HAWARA[enc][o.camara] ? o.camara : 'general';
  g_DELANTE[`${enc} ${cam}`]?.(R, t, o);
}
// ── H · La pirámide de adobe ────────────────────────────────────────────────────────────────────────────────────
export function piramide(R, t, o = {}) { const [enc, cam] = h_vista(o), g = h_VISTAS[enc][cam](R, t, o); for (const b of h_BASES[`${enc} ${cam}`] ?? []) R.base(...b); return { encuadre: enc, camara: cam, ...g }; }
const V_PIRAMIDE = { ladera: { general: V1('#8accec', '#a8805a', 166), cerca: V1('#d0a878', '#785638', 142) }, boca: { general: V1('#a8805a', '#e4bc78', 158), cerca: V1('#785638', '#36261c', 158) }, tunel: { general: V1('#785638', '#36261c', 130), cerca: V1('#4c3524', '#f4d898', 150) }, corte: { general: V1('#141a38', '#4c3524', 180), cerca: V1('#8accec', '#785638', 180) } };
export function piramideDelante(R, t, o = {}) { const [enc, cam] = h_vista(o); h_DELANTE[`${enc} ${cam}`]?.(R, t, o); }
// ── I · El laberinto de dentro de la pirámide y la cámara del faraón ────────────────────────────────────────────
// POR DENTRO DE LA PIRÁMIDE, con luz de verdad: cada vista tiene su piedra (color, relieve, pulido) y en cada fotograma la encienden las llamas: cerca, dorado; lejos, azul con su textura; los cantos miran a la luz.
//   o.focos: [[x, y, alcance (90), fuerza (0,8)], …]: las luces que añade la escena (la antorcha de un ladrón, una lámpara); en 'cuarto' y 'pasillo' cerca sustituyen a las de relleno, y en las demás se suman a las antorchas del decorado.
// trampas(R, t, o). Sillares grandes de caliza amarillenta, techos bajos. La escena pone T.sueno_ cuando salen los ladrones. Todas devuelven { encuadre, camara, suelo, libre, … }. o.encuadre:
//   'cuarto': UN CUARTO SIN SALIDA, de frente, en perspectiva: el fondo (x 70–250, y 40–124) y dos paredes de sillares, sin una puerta; tinajas (dos, rotas), palancas, capazo, soga, marcas rojas de cantero, un candil encendido (x 118, y 146), un ratón que corre por el rincón. En el techo, la losa: o.trampilla 0–1 (0, no se nota):
//     se mete hacia la derecha y deja un hueco azul (x 129–190, y 12–33) por el que caen polvo, piedrecitas y un hilo de luz fría hasta el suelo (154, 153), donde crece un montoncito. Suelo 154 (x 100, 153, 215) y, pegado a la pared del fondo, 130.
//   'pozos': LOS DOS POZOS FALSOS en el suelo de una galería con dos antorchas y un pasillo que se pierde (con una lucecita lejos), y el corte por delante: el de la izquierda (x 84–124, boca y 108–122, fondo 166) se ve entero: no es nada; el de la derecha (x 196–236) solo enseña la boca (o.tapa2 false lo abre también, para meter
//     a alguien de pie en el fondo). o.piedra null | 0–1: la piedra sale de la mano (92, 103), da en el fondo enseguida (0,5), levanta polvo, bota y el escarabajo echa a correr. Quien se asoma, x 66, suelo 120. La mano que dice que no: T.i_manoPozo(R, t, EL.ladron1LB, { sube, no }) entre trampas() y trampasDelante().
//   'pasillo': cámara 'general': EL PASILLO RELLENO DE PIEDRA, de lado y en corte (y 92–146), con la bóveda de ladrillo, su arco de descarga y una bolsa de arena encima: o.vacio 0–1 (0): los bloques desaparecen uno a uno, de derecha a izquierda y de arriba abajo; el montón de la derecha crece y las antorchas de la pared se encienden al
//     quedar libres. Devuelve frente (la x de la última piedra). Suelo 144. Para pasarse piedras: T.i_piedra(R, x, y, w, alto, k). Cámara 'cerca': EL FINAL, de frente: un pasillo de techo a dos aguas que muere en UNA LOSA LISA (x 90–230, y 34–140), con golpes de palanca y nada más; montones, capazo, palancas, una araña. o.sombras:
//     [[def, x, opciones de R.actor, fuerza], …]: la sombra grande de cada uno en la losa. Suelo 156.
//   'lodo': EL PASILLO BAJO CON LODO, de lado y en corte: el tubo (techo y 120, barro y 146) bajo losas enormes, con la galería ya vaciada encima y el pozo de la soga por donde se baja (x 41); la misma losa lisa lo cierra en x 288. o.foco [x, y] (150, 134): la lámpara, la única luz; o.cuerpo [x0, x1]: el barro se abre alrededor de quien se arrastra.
//     Gotas con su anillo, burbujas, huellas de manos. Petrie: T.i_arrastra(R, EL.petrieLodoLB, x, 146, t, { anda, pinta: (R, m) => T.i_lampara(R, m[0] + 3, m[1] - 1, t) }), de x 60 a 238.
// camara(R, t, o). LA CÁMARA DEL FARAÓN: un solo bloque de cuarcita amarilla pulida con una hilada de sillares arriba, el agua oscura y dos sarcófagos lisos, claros, con la tapa corrida, VACÍOS; cuencos de alabastro con forma de pato que flotan. o.encuadre:
//   'hueco': cámara 'general': DESDE DENTRO, A OSCURAS, mirando al techo: en la losa del centro, el BOQUETE roto (x 133–188, y 27–74) con su agujero (x 148–172, y 36–63) y el túnel iluminado detrás; el haz con su polvo y el reflejo en el agua. Petrie: R.actor(…, 153, 64, …): camaraDelante le tapa el cuerpo y solo se ven la cabeza y el cuello de
//     la camisa. o.luz 0–1 (1): el farol de arriba; o.empuja 0–1 (0,25): el polvo que tira al forcejear. Cámara 'cerca': ARRIBA, AL FINAL DEL TÚNEL: ladrillos sobre arena que se escurre, tablas, puntales, dos faroles que se mecen, el sombrero y la chaqueta colgados; la viga de caliza (x 40–130, y 86–153) donde se apoya la frente; la losa con su
//     agujero (x 150–191, y 140–154), con la vela del muchacho en lo hondo (o.vela 0–1, 1), y la escalera de cuerda. Petrie, x 131, suelo 146, dir −1; Atom, x 216, suelo 150.
//   'bajada': LA CÁMARA EN CORTE, de lado: el túnel y las losas con el boquete (x 139–161), la cámara (x 34–286, y 46–158) y el agua (desde y 141). o.baja 0–1 (0): por dónde va el muchacho en la escalera de cuerda, que se mece. Devuelve muchacho [x, suelo] y vela [x, y]: R.actor(EL.muchachoLB, ...g.muchacho, t, { sostiene: g.vela }) y
//     T.i_vela(R, ...mano, t). La luz va con la vela y descubre la piedra, los reflejos del agua y una rana en la tapa. camaraDelante pinta el agua de delante, que le tapa las piernas.
//   'sarcofagos': DESDE ARRIBA, POR EL HUECO: el sarcófago grande (x 91–183, y 66–136) y el pequeño (x 195–249, y 74–124), abiertos: dentro, un charquito y nada; la tapa grande, corrida; la pequeña asoma del agua y ahí está el muchacho (x 203, suelo 140); el agua entra por una grieta del muro y se va por la izquierda. o.vela [x, y] ([222, 122]) |
//     null; o.revela 0–1 (1): la luz que crece. El borde roto del hueco, en camaraDelante.
// trampasDelante y camaraDelante(R, t, o), con LAS MISMAS opciones y después de los actores: los bloques de primer término, la roca que tapa el segundo pozo, el barro, el borde del boquete, el agua en corte y el marco del hueco.
// Piezas para la escena: i_manoPozo, i_piedra, i_arrastra, i_lampara, i_vela, i_pato.
export function trampas(R, t, o = {}) { const [e, c, v] = i_vista(I_TRAMPAS, o, 'cuarto'); R.recorte(null); const g = v[0](R, t, o); if (v[1]) I_FOTO.set(R.buf); i_apunta(R, `trampas ${e} ${c}`); return { encuadre: e, camara: c, ...g }; }
const V_TRAMPAS = { cuarto: { general: V1('#64482a', '#28385e', 154) }, pozos: { general: V1('#64482a', '#36261c', 120) }, pasillo: { general: V1('#36261c', '#a47a40', 144), cerca: V1('#a47a40', '#28385e', 156) }, lodo: { general: V1('#36261c', '#6a4a30', 146) } };
export function trampasDelante(R, t, o = {}) { const v = i_vista(I_TRAMPAS, o, 'cuarto')[2]; v[1]?.(R, t, o); }
export function camara(R, t, o = {}) { const [e, c, v] = i_vista(I_CAMARA, o, 'sarcofagos'); R.recorte(null); const g = v[0](R, t, o); if (v[1]) I_FOTO.set(R.buf); i_apunta(R, `camara ${e} ${c}`); return { encuadre: e, camara: c, ...g }; }
const V_CAMARA = { hueco: { general: V1('#0e1424', '#28385e', 180), cerca: V1('#4c3524', '#a47a40', 146) }, bajada: { general: V1('#182340', '#1c4a5a', 138) }, sarcofagos: { general: V1('#a47a40', '#1c4a5a', 140) } };
export function camaraDelante(R, t, o = {}) { const v = i_vista(I_CAMARA, o, 'sarcofagos')[2]; v[1]?.(R, t, o); }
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

const f_K = hex('#2a1c1a');   // el contorno cálido de las piezas

const F_PIE = ['#57483c', '#7e6c56', '#9c8a72', '#b8a688', '#d4c8ac', '#ece2cc', '#fbf5e4'].map(hex);   // la piedra blanca, de sombra a sol

const F_PIEA = ['#443e4a', '#625a62', '#80767a', '#9c9292', '#b6aca8', '#cec6bc', '#e2dace'].map(hex);   // la misma piedra en sombra (azulada)

const F_ARE = ['#6a4a2c', '#8c6638', '#ac8248', '#c89c58', '#dcb46e', '#ecca88', '#f8e0a8'].map(hex);   // la arena

const F_ADO = ['#38261c', '#4c3524', '#684a30', '#8a6644', '#a8805a', '#c09a6c', '#d8b484'].map(hex);   // el adobe

const F_MAD = ['#3c2416', '#5a3820', '#78502c', '#8a5a34', '#a8703e', '#c49054'].map(hex);   // la madera

const F_VER = ['#1e4a30', '#2c6a38', '#3e7f3c', '#56984a', '#74b050', '#a0d060'].map(hex);   // las hojas

const f_cl = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

const f_sv = (a, b, x) => { const u = f_cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };

// f_vn: ruido suave (0–1); f_ram: el color de la rampa que toca a v (0–1), tramado (d: cuánto se mezclan los tonos vecinos)
const f_vn = (x, y, k = 0) => { const xi = Math.floor(x), yi = Math.floor(y), u = x - xi, v = y - yi, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return (h(xi, yi, k) * (1 - a) + h(xi + 1, yi, k) * a) * (1 - b) + (h(xi, yi + 1, k) * (1 - a) + h(xi + 1, yi + 1, k) * a) * b; };

const f_ram = (cs, v, x, y, d = 1) => { const n = cs.length - 1, i = Math.floor(v * n + 0.5 + (z_bay(x, y) - 0.5) * d); return cs[i < 0 ? 0 : i > n ? n : i]; };

const f_ps = (R, x, y, c, a = 1) => { x = Math.round(x); y = Math.round(y); if (a >= 1) return R.pset(x, y, c); if (a > 0.02 && x >= 0 && x < 320 && y >= 0 && y < 180) { const p = R.pget(x, y); if (p) R.pset(x, y, z_mez(p, c, a)); } };

// f_fijo: lo que no se mueve, pintado una vez en un búfer (los píxeles a 0 son huecos); f_sobre: lo copia encima de lo que haya, por filas
const f_BUF = new Map();

function f_fijo(R, k, pinta) { let b = f_BUF.get(k); if (!b) { b = R.nuevo(); const prev = R.usar(b); R.recorte(null); pinta(b); R.usar(prev); f_BUF.set(k, b); } return b; }

function f_sobre(R, b, y0 = 0, y1 = 179) { const B = R.buf; for (let i = y0 * 320, n = (y1 + 1) * 320; i < n; i++) if (b[i]) B[i] = b[i]; }

// f_hoja: un lienzo pequeño para montar una pieza (animales, gente, carretas) y f_pieza: la guarda ya perfilada (contorno, luz arriba y sombra abajo)
function f_hoja(w, alto) {
  w = Math.ceil(w); alto = Math.ceil(alto); const px = new Uint32Array(w * alto);
  const p = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && x < w && y >= 0 && y < alto) px[y * w + x] = typeof c === 'function' ? c(x, y) : c; };
  const e = (cx, cy, rx, ry, c) => { for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) if (((x - cx) / (rx + 0.25)) ** 2 + ((y - cy) / (ry + 0.25)) ** 2 <= 1) p(x, y, c); };
  const r = (x0, y0, x1, y1, c) => { for (let y = Math.round(y0); y <= Math.round(y1); y++) for (let x = Math.round(x0); x <= Math.round(x1); x++) p(x, y, c); };
  const l = (x0, y0, x1, y1, g, c) => { const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 2)); for (let k = 0; k <= n; k++) { const x = lerp(x0, x1, k / n), y = lerp(y0, y1, k / n); if (g <= 1) p(x, y, c); else e(x, y, g / 2 - 0.3, g / 2 - 0.3, c); } };
  return { w, h: alto, px, p, e, r, l, get: (x, y) => (x >= 0 && x < w && y >= 0 && y < alto ? px[y * w + x] : 0) };
}

const f_PZ = new Map();

function f_pieza(k, w, alto, pinta, o = {}) {
  let g = f_PZ.get(k); if (g) return g;
  g = f_hoja(w, alto); pinta(g);
  const s = g.px.slice(), S = (x, y) => (x >= 0 && x < g.w && y >= 0 && y < g.h ? s[y * g.w + x] : 0), K = o.k ?? f_K;
  for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) { const c = S(x, y), i = y * g.w + x;
    if (!c) { if (o.borde !== false && (S(x - 1, y) || S(x + 1, y) || S(x, y - 1) || S(x, y + 1))) g.px[i] = K; }
    else if (o.luz !== false) { if (!S(x, y - 1)) g.px[i] = z_mez(c, C.piedraL, 0.32); else if (!S(x, y + 1)) g.px[i] = z_mez(c, K, 0.3); } }
  if (o.tn) for (let i = 0; i < g.px.length; i++) if (g.px[i]) g.px[i] = o.tn(g.px[i]);
  f_PZ.set(k, g); return g;
}

// f_pega: la pieza con su esquina de arriba en (x, y); dir −1, vuelta
function f_pega(R, g, x, y, dir = 1) { x = Math.round(x); y = Math.round(y); for (let j = 0; j < g.h; j++) for (let i = 0; i < g.w; i++) { const c = g.px[j * g.w + (dir > 0 ? i : g.w - 1 - i)]; if (c) R.pset(x + i, y + j, c); } }

// f_sombra: la sombra ovalada pegada al suelo, tramada en el borde
function f_sombra(R, cx, y, rx, ry = 2, a = 0.36) { for (let j = -ry; j <= ry; j++) for (let i = -rx; i <= rx; i++) { const d = (i / rx) ** 2 + (j / (ry + 0.3)) ** 2; if (d <= 1 && (d < 0.7 || ((i + j) & 1))) f_ps(R, cx + i, y + j, f_K, a); } }

// el cielo de cada hora: la rampa de arriba abajo, los tonos de las nubes (sombra, medio, luz, brillo) y el sol
const F_CIE = Object.fromEntries(Object.entries({
  dia: [['#2f78bc', '#4a94d2', '#6cb0e0', '#94cbea', '#bfe2ee', '#e2efe4', '#f6ecd0'], ['#8fb4d4', '#c4dcec', '#f2f8fa', '#ffffff'], ['#fff6cc', '#ffe890']],
  manana: [['#4a88c4', '#6aa4d4', '#92c0de', '#bcd8e0', '#e4e4d0', '#fae2b4', '#ffd89c'], ['#a4b4cc', '#e0d8d4', '#fff0dc', '#ffffff'], ['#fff2c0', '#ffdc80']],
  oro: [['#3e74b0', '#6494c0', '#94b4c8', '#c8ccbc', '#f0d49c', '#fcc878', '#ffba62'], ['#a88ea0', '#e0b898', '#ffe0b0', '#fff6dc'], ['#fff0b0', '#ffce62']],
  tarde: [['#43306e', '#6c3f80', '#9c4e80', '#cc6470', '#ee8558', '#ffae5c', '#ffd884'], ['#7c3f6c', '#c05a62', '#f28e58', '#ffd08a'], ['#fff4c0', '#ffd060']],
  noche: [['#0e1430', '#141c40', '#1c2852', '#263664', '#344878', '#465c8a', '#5a7298'], ['#1c2648', '#2c3a62', '#46587e', '#6a7ea0'], ['#e8ecff', '#c0ccf0']],
}).map(([k, v]) => [k, v.map((l) => l.map(hex))]));

const f_fina = (c, n = 3) => { const s = []; for (let i = 0; i < c.length - 1; i++) for (let k = 0; k < n; k++) s.push(z_mez(c[i], c[i + 1], k / n)); s.push(c[c.length - 1]); return s; };   // la rampa con pasos intermedios

function f_aire(R, hor, hora) { const c = f_fina(F_CIE[hora][0]); for (let y = 0; y <= hor; y++) for (let x = 0; x < 320; x++) { const v = Math.pow(y / hor, 0.92) + (f_vn(x / 46, y / 11, 640) - 0.5) * 0.09; R.pset(x, y, f_ram(c, v, x, y, 1)); } }

// f_nubeP: una nube de cuatro tonos: bolas con la base casi plana, la luz arriba a la izquierda y jirones debajo
function f_nubeP(w, sem, hora) {
  return f_pieza(`nube|${w}|${sem}|${hora}`, w + 8, Math.ceil(w * 0.52) + 6, (g) => {
    const cs = F_CIE[hora][1], base = g.h - 5, n = 5 + Math.floor(w / 9), m = new Uint8Array(g.w * g.h), M = (x, y) => (x >= 0 && x < g.w && y >= 0 && y < g.h ? m[y * g.w + x] : 0);
    for (let k = 0; k < n; k++) { const u = (k + 0.5 + (h(k, sem, 641) - 0.5) * 0.7) / n, q = 1 - Math.abs(u * 2 - 1), r = w * (0.055 + 0.13 * q * (0.6 + h(k, sem, 642) * 0.55)), cx = 4 + r * 0.6 + u * (w - r * 1.2), cy = base - r * (0.35 + q * 0.75 * h(k, sem, 643));
      for (let y = Math.floor(cy - r); y <= base; y++) for (let x = Math.floor(cx - r); x <= cx + r; x++) if (x >= 0 && x < g.w && y >= 0 && Math.hypot(x - cx, (y - cy) * (y > cy ? 1.5 : 1.12)) <= r) m[y * g.w + x] = 1; }
    for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) { if (!M(x, y)) continue; let d = 0; while (d < 14 && M(Math.round(x - d * 0.6), y - d)) d++;
      const v = 1.05 - d / (w * 0.17 + 2) - f_sv(0.55, 1, y / base) * 0.35 + (f_vn(x / 5, y / 4, sem) - 0.5) * 0.35; g.px[y * g.w + x] = f_ram(cs, v, x, y, 0.8); }
    for (let k = 0; k < 4; k++) { const x0 = 4 + h(k, sem, 644) * w * 0.6, L = w * (0.15 + h(k, sem, 645) * 0.25); for (let i = 0; i < L; i++) if ((i & 1) || i > 2) g.p(x0 + i, base + 1 + (k % 3), i % 5 ? cs[1] : cs[2]); }
  }, { borde: false, luz: false });
}

// f_nubes: L = [[x, y (la base), ancho, velocidad, semilla], …]: pasan y vuelven a entrar
function f_nubes(R, t, L, hora = 'dia') { for (const [x0, y, w, v, sem] of L) { const g = f_nubeP(w, sem, hora), W = 360 + w; f_pega(R, g, ((((x0 + t * v) + w + 10) % W) + W) % W - w - 10, y - g.h + 5); } }

// f_cirros: hilachas altas; f_sol: el disco con su halo tramado; f_aves: pájaros que aletean por el cielo; f_milano: el que planea en círculos
function f_cirros(R, t, y, hora, k = 0) { const c = F_CIE[hora][1][2]; for (let n = 0; n < 5; n++) { const x0 = ((h(n, k, 646) * 380 + t * (0.8 + n * 0.3)) % 380) - 50, L = 26 + h(n, k, 647) * 40, yy = y + h(n, k, 648) * 16; for (let i = 0; i < L; i++) { const q = Math.sin(i / L * Math.PI); if (q > 0.3) f_ps(R, x0 + i, yy - i * 0.1 + Math.sin(i * 0.2 + n) * 0.8, c, 0.3 * q); if (q > 0.6 && i % 3) f_ps(R, x0 + i + 3, yy + 1 - i * 0.1, c, 0.2); } } }

function f_sol(R, x, y, r, hora, a = 1) { const [c0, c1] = F_CIE[hora][2]; for (let j = -r * 3; j <= r * 3; j++) for (let i = -r * 3; i <= r * 3; i++) { const d = Math.hypot(i, j) / r; if (d > 3) continue; if (d <= 1) f_ps(R, x + i, y + j, d < 0.72 ? c0 : c1, a); else if ((3 - d) / 2.4 > z_bay(Math.round(x + i), Math.round(y + j)) + 0.12) f_ps(R, x + i, y + j, c1, 0.42 * a * (1.25 - d / 3)); } }

function f_aves(R, t, L, c = hex('#38465c')) { for (const [x0, y0, v, k] of L) { const W = 380, x = (((x0 + t * v) % W) + W) % W - 30, y = y0 + Math.sin(t * 0.8 + k) * 3, a = Math.sin(t * 9 + k * 2) * 2; for (let i = 0; i < 3; i++) { const q = -a * i / 2; f_ps(R, x + i, y + q, c); f_ps(R, x - i, y + q, c); } } }

function f_milano(R, t, cx, cy, r = 18, c = hex('#4a3428')) { const a = t * 0.5, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * 0.3, q = Math.sin(a) * 1.4; for (let i = -5; i <= 5; i++) { const y1 = y - Math.abs(i) * 0.3 + (Math.abs(i) > 3 ? -1 : 0) + i * q * 0.12; f_ps(R, x + i, y1, c); if (Math.abs(i) < 4) f_ps(R, x + i, y1 + 1, hex('#6a4c38')); } f_ps(R, x + 1, y + 2, c); f_ps(R, x + 1, y + 3, c); f_ps(R, x, y + 3, c); }

// f_suelo: la arena desde y0 hasta y1: más clara y lisa lejos, con ondas, piedrecitas y vetas cerca; o.tono sube o baja la luz; o.ast: cuántas astillas blancas
function f_suelo(R, y0, y1, o = {}) {
  const cs = o.cs ?? F_ARE, borde = o.borde ?? (() => y0), m = o.tono ?? 0;
  for (let x = 0; x < 320; x++) for (let y = Math.max(0, Math.round(borde(x))); y <= y1; y++) {
    const p = f_cl((y - y0) / Math.max(1, 179 - y0)), e = 0.25 + p * 0.95, onda = Math.sin(y / e * 0.62 + f_vn(x / (26 * e + 6), y / (7 * e + 2), 650) * 7 + x * 0.018);
    let v = 0.74 - p * 0.16 + m + onda * 0.055 + (f_vn(x / (30 * e + 8), y / (9 * e + 2), 651) - 0.5) * 0.3 + (h(x, y, 652) - 0.5) * 0.07;
    if (h(x, y, 653) > 0.994 - p * 0.004) v -= 0.3;
    R.pset(x, y, f_ram(cs, v, x, y, 0.85));
  }
  if (o.ast) f_astillas(R, y0, y1, o.ast, o.sem ?? 1, { borde });
}

// f_astilla: una astilla de piedra blanca de lado s (1–14), con su cara al sol, su canto en sombra y la sombra en el suelo
function f_astilla(R, x, y, s, k, o = {}) {
  x = Math.round(x); y = Math.round(y); const tn = o.tn ?? ((c) => c), L = tn(C.piedraL), M = tn(C.astilla), S = tn(C.astillaS), D = tn(F_PIE[1]);
  if (s < 1.5) { R.pset(x, y, L); if (o.sombra !== false) f_ps(R, x + 1, y, f_K, 0.3); return; }
  if (s < 2.6) { R.pset(x, y, L); R.pset(x + 1, y, M); R.pset(x + (k > 0.5 ? 1 : 0), y - 1, L); if (o.sombra !== false) { f_ps(R, x + 2, y, f_K, 0.35); f_ps(R, x + 1, y + 1, f_K, 0.25); } else R.pset(x + 1, y + 1, S); return; }
  const w = s, al = s * (0.45 + k * 0.4), a = (k - 0.5) * s * 0.5, P = [[x - w * 0.5, y], [x - w * 0.36 + a * 0.3, y - al * 0.72], [x + a, y - al], [x + w * 0.42, y - al * 0.5], [x + w * 0.5, y]];
  if (o.sombra !== false) for (let i = 0; i <= w * 0.9; i++) { f_ps(R, x - w * 0.35 + i, y + 1, f_K, 0.34); if (s > 6) f_ps(R, x - w * 0.1 + i, y + 2, f_K, ((i + y) & 1) ? 0.26 : 0.1); }
  R.poligono(P, (i, j) => { const u = (i - x) / w + (j - y + al) / al * 0.25 - a / w * 0.5; return u > 0.22 ? S : u > 0.06 && ((i + j) & 1) ? S : j < y - al * 0.66 ? L : ((Math.floor(i - j * 0.7) % 4 === 0) && s > 6) ? S : M; });
  R.linea(P[1][0], P[1][1], P[2][0], P[2][1], L); if (s > 4) { R.linea(P[2][0], P[2][1], P[3][0], P[3][1], S); R.linea(P[3][0], P[3][1], P[4][0], P[4][1], D); R.linea(P[0][0], y, P[4][0], y, D); }
}

function f_astillas(R, y0, y1, dens, sem, o = {}) { const L = []; for (let k = 0; k < dens; k++) { const p = Math.pow(h(k, sem, 655), 0.75), y = y0 + 2 + p * (y1 - y0 - 1), x = h(k, sem, 656) * 326 - 3; if (o.borde && y < o.borde(Math.max(0, Math.min(319, Math.round(x)))) + 2) continue; if (o.deja && o.deja(x, y)) continue; L.push([x, y, (0.8 + p * 3.2) * (0.6 + h(k, sem, 657) * (o.gr ?? 0.9)), h(k, sem, 658)]); } L.sort((a, b) => a[1] - b[1]); for (const [x, y, s, k] of L) f_astilla(R, x, y, s, k, o); }

// f_paño: un paño de sillería: hiladas de alto o.hil y bloques de largo o.lar; o.luz 0–1; o.falta(i, j, x, y): quita ese bloque; o.cs la rampa
function f_panio(R, x0, y0, x1, y1, o = {}) {
  const hil = o.hil ?? 9, lar = o.lar ?? 17, sem = o.sem ?? 1, luz = o.luz ?? 0.8, cs = o.cs ?? F_PIE, top = o.top, baja = o.baja;
  for (let x = Math.round(x0); x <= x1; x++) { const a = top ? Math.round(top(x)) : Math.round(y0), b = baja ? Math.round(baja(x)) : Math.round(y1), H = (b - a) / (y1 - y0);
    for (let y = a; y <= b; y++) {
      const yy = top ? (y - a) / Math.max(0.01, H) : y - y0, j = Math.floor(yy / hil), off = (j & 1) * lar * 0.5 + h(j, 3, sem) * lar * 0.35, X = (o.ux ? o.ux(x) : x) + off + 1000 * lar, i = Math.floor(X / lar) - 1000, fx = X - Math.floor(X / lar) * lar, fy = yy - j * hil;
      if (o.falta && o.falta(i, j, x, y)) continue;
      let v = luz + (h(i, j, sem) - 0.5) * 0.17 + (f_vn(x / 9, y / 6, sem + 5) - 0.5) * 0.2;
      if (fy < 1) v -= 0.3; else if (fy < 2) v += 0.1; if (fx < 1 && h(i, j, sem + 1) > 0.12) v -= 0.27; else if (fx < 2) v += 0.06; else if (fx > lar - 1.2) v -= 0.07;
      const g = h(x, y, sem + 2); if (g > 0.984) v -= 0.22; else if (g < 0.012) v += 0.12;
      R.pset(x, y, f_ram(cs, v, x, y, 0.7));
    } }
}

// los pictogramas de los relieves (redondos y sueltos, nunca una línea de escritura): figura con vara, cocodrilo, ibis, ojo, loto, sol alado, barca, jarra, escarabajo, palma
const F_PIC = {
  rey: ['...##....', '..####...', '..####...', '..###...#', '...#....#', '.#####..#', '#.####.##', '#.###.#.#', '#.###...#', '..###...#', '..####..#', '.#####..#', '.######.#', '..#..#..#', '..#..#..#', '..#..#..#', '.##.##..#'],
  dama: ['..###...', '.#####..', '.####.#.', '.###.###', '..##..#.', '.####.#.', '#.###.#.', '#.###.#.', '..###...', '..###...', '..####..', '..####..', '..####..', '..####..', '..#.#...', '..#.#...', '.##.##..'],
  coco: ['..............###..', '....#.#.#.#.######.', '..################.', '.######.############', '#####.#######.#####', '##...##...##.......', '#...##...##........'],
  ibis: ['...###...', '..#.##...', '.#..#....', '#...##...', '....#####.', '....######', '.....####.', '......##..', '......#...', '......#...', '.....##...'],
  ojo: ['..#######..', '.#.......#.', '#..#####..#', '..#.###.#..', '#..#####..#', '.#..###..#.', '..#######..', '....#..#...', '...##...##.', '...#......#'],
  loto: ['#..#..#', '##.#.##', '.#####.', '.#####.', '..###..', '...#...', '...#...', '..#....', '..#....', '...#...'],
  sol: ['.......###.......', '##....#####....##', '.####.#####.####.', '..#############..', '....##.###.##....', '.......#.#.......'],
  barca: ['......##.......', '#.....##......#', '##...####....##', '.##..####...##.', '.#############.', '..###########..', '...#########...'],
  jarra: ['.####.', '..##..', '.####.', '######', '######', '######', '.####.', '..##..', '.####.'],
  escara: ['.#.###.#.', '..#####..', '#.#####.#', '.#######.', '#.##.##.#', '.###.###.', '#.##.##.#', '..#####..', '...###...'],
  palma: ['..#...#..', '.##.#.##.', '#..###..#', '.#######.', '#.#.#.#.#', '....#....', '....#....', '....#....', '...##....', '...###...'],
};

// f_relieve: el pictograma k tallado (hundido) a escala s con su pintura gastada (col); (x, y) la esquina de arriba; o.gasta 0–1: cuánta pintura se ha ido; o.dir
function f_relieve(R, x, y, k, col, s = 1, o = {}) {
  const g = F_PIC[k], W = Math.max(...g.map((f) => f.length)), H = g.length, gs = o.gasta ?? 0.45, tn = o.tn ?? ((c) => c), M = (i, j) => { const a = Math.floor(i / s), b = Math.floor(j / s); return b >= 0 && b < H && a >= 0 && a < W && g[b][o.dir === -1 ? W - 1 - a : a] === '#'; };
  for (let j = -1; j <= H * s; j++) for (let i = -1; i <= W * s; i++) { const X = Math.round(x + i), Y = Math.round(y + j);
    if (M(i, j)) { const p = R.pget(X, Y); if (!p) continue; const sup = !M(i - 1, j) || !M(i, j - 1); f_ps(R, X, Y, sup ? tn(z_mez(F_PIE[1], col, 0.35)) : tn(col), sup ? 0.8 : f_vn(X / 3.2, Y / 3.2, 660) > gs ? 0.72 : 0.26); }
    else if (M(i - 1, j) || M(i, j - 1)) { if (R.pget(X, Y)) f_ps(R, X, Y, tn(C.piedraL), 0.6); } }
}

const F_PIN = [C.turquesa, C.rojoE, C.ocre, C.lapis];

// f_columna: una columna blanca de papiro (cx, de yt a yb, radio r): fuste de haces con luz de la izquierda, collar pintado, capitel de campana y basa; o.rota: sin capitel,
//   con la punta partida; o.cs la rampa (F_PIEA en sombra); o.luz; o.pinta false: sin color
function f_columna(R, cx, yt, yb, r, o = {}) {
  const cs = o.cs ?? F_PIE, luz = o.luz ?? 0, sem = o.sem ?? cx, hc = o.rota ? 0 : Math.round(r * (o.cap ?? 1.9)), tn = o.tn ?? ((c) => c), K = tn(o.k ?? hex('#5c4a3c')), f0 = yt + hc + (o.rota ? 0 : Math.round(r * 0.5));
  const luzx = (u) => 0.93 - Math.pow(Math.abs(u + 0.42), 1.7) * 0.52 + luz;
  for (let y = yt; y <= yb; y++) for (let x = -r - Math.round(r * 0.9); x <= r + Math.round(r * 0.9); x++) {
    const X = cx + x; let rr = r - (y - f0) / Math.max(1, yb - f0) * -0.4, c = null;
    if (o.rota && y < yt + 2 + f_vn(X / 2.6, sem, 661) * r * 1.3) continue;
    if (!o.rota && y < yt + Math.max(2, Math.round(r * 0.35))) { if (Math.abs(x) <= r * 1.05) c = f_ram(cs, luzx(x / (r * 1.2)) + (y === yt ? 0.12 : 0), X, y, 0.7); }   // el ábaco
    else if (!o.rota && y < f0) { const q = (y - yt) / (f0 - yt); rr = r * (1.75 - Math.pow(q, 0.55) * 0.85); if (Math.abs(x) <= rr) { const u = x / rr, hoja = Math.sin(Math.asin(Math.max(-1, Math.min(1, u))) * 7 + 0.5); let v = luzx(u) - (q > 0.85 ? 0.12 : 0); c = f_ram(cs, v, X, y, 0.7);
      if (o.pinta !== false && f_vn(X / 2.5, y / 2.5, sem) > 0.32) { const col = hoja > 0.35 ? C.turquesa : hoja < -0.55 ? C.rojoE : null; if (col && q > 0.12) c = z_mez(c, tn(col), 0.5 - Math.abs(u) * 0.15); } } }
    else if (y > yb - Math.max(2, Math.round(r * 0.45))) { rr = r * 1.32; if (Math.abs(x) <= rr) c = f_ram(cs, luzx(x / rr) - (y === yb ? 0.25 : 0) + (y === yb - Math.max(2, Math.round(r * 0.45)) + 1 ? 0.14 : 0), X, y, 0.6); }
    else if (Math.abs(x) <= rr) { const u = x / rr, haz = Math.cos(Math.asin(Math.max(-1, Math.min(1, u))) * (r > 5 ? 9 : 5)); let v = luzx(u) + haz * 0.05 + (f_vn(X / 4, y / 7, sem + 2) - 0.5) * 0.14; if ((y - yt) % Math.max(9, r * 4) === 0) v -= 0.22; if (h(X, y, sem) > 0.985) v -= 0.2; c = f_ram(cs, v, X, y, 0.7);
      const b = y - f0; if (!o.rota && o.pinta !== false && b >= 1 && b < r * 1.1 && f_vn(X / 3, y / 3, sem + 4) > 0.25) { const n = Math.floor(b / Math.max(1, r * 0.22)) % 4; c = z_mez(c, tn([C.rojoE, C.piedraL, C.turquesa, C.ocre][n]), 0.55); } }
    if (c != null) R.pset(X, y, c);
  }
  if (o.contorno !== false) { const B = (x, y) => Math.abs(x - cx); for (let y = f0; y <= yb - Math.round(r * 0.45); y++) { if (o.rota && y < yt + r) continue; R.pset(cx + r + 1, y, K); if (r > 5) R.pset(cx - r - 1, y, z_mez(K, cs[3], 0.4)); } R.rect(Math.round(cx - r * 1.32), yb + 1, Math.round(cx + r * 1.32), yb + 1, K); }
}

// f_tumbada: un trozo de columna en el suelo, de lado: de x0 a x0 + len, apoyado en la fila y (la de abajo), radio r; cara −1 | 1: en qué punta se ve el corte; o.cap: capitel en la otra punta; o.gira: el fuste rueda
function f_tumbada(R, x0, y, len, r, o = {}) {
  const cs = o.cs ?? F_PIE, cy = y - r, cara = o.cara ?? -1, rx = Math.max(2, Math.round(r * 0.42)), sem = o.sem ?? 3, tn = o.tn ?? ((c) => c), K = tn(o.k ?? hex('#5c4a3c')), xc = cara < 0 ? x0 : x0 + len, xf = cara < 0 ? x0 + len : x0;
  if (o.sombra !== false) for (let i = -2; i <= len + r * 0.9; i++) for (let j = 0; j < Math.max(2, r * 0.32); j++) if (i > j * 2 && (j < r * 0.2 || ((i + j) & 1))) f_ps(R, x0 + i, y + 1 + j - 1, f_K, 0.34);
  for (let j = -r; j <= r; j++) { const u = j / r, w = Math.sqrt(Math.max(0, 1 - u * u)), q = Math.asin(u), roto = (f_vn(j / 2.4, sem, 662) - 0.4) * r * 0.7;
    for (let i = 0; i <= len; i++) { const X = x0 + i, haz = Math.cos((q + (o.gira ?? 0)) * 9), fin = cara < 0 ? len - i : i; if (!o.cap && fin < roto - r * 0.1) continue; if ((cara < 0 ? i : len - i) < rx * (1 - w) * 0 ) continue;
      let v = 0.98 - Math.pow((u + 1) / 2, 1.25) * 0.78 + haz * 0.055 + (f_vn(X / 8, (j + 40) / 3, sem) - 0.5) * 0.16; if (h(X, j, sem) > 0.985) v -= 0.22; if (Math.floor(i) === Math.floor(len * 0.55) && h(j, sem, 663) > 0.3) v -= 0.25; if (u > 0.82) v += 0.07;
      let c = f_ram(cs, v, X, cy + j, 0.7); const b = (cara < 0 ? len - i : i) - (o.cap ? r * 1.3 : 0); if (o.pinta && b >= 0 && b < r * 1.4 && f_vn(X / 3, (j + 40) / 3, sem + 4) > 0.3) c = z_mez(c, tn([C.rojoE, C.piedraL, C.turquesa, C.ocre][Math.floor(b / Math.max(1, r * 0.3)) % 4]), 0.5); R.pset(X, cy + j, c); }
  }
  if (o.cap) { const L = Math.round(r * 1.3); for (let i = 0; i <= L; i++) { const rr = r * (1 + Math.pow(i / L, 1.6) * 0.62), X = cara < 0 ? x0 + len - L + i : x0 + L - i; for (let j = -Math.round(rr); j <= Math.round(rr); j++) { const u = j / rr; if (cy + j > y) continue; let c = f_ram(cs, 0.96 - Math.pow((u + 1) / 2, 1.25) * 0.74, X, cy + j, 0.7); const hoja = Math.sin(Math.asin(Math.max(-1, Math.min(1, u))) * 6); if (f_vn(X / 2.6, (j + 30) / 2.6, sem) > 0.3 && Math.abs(hoja) > 0.45) c = z_mez(c, tn(hoja > 0 ? C.turquesa : C.rojoE), 0.5); R.pset(X, cy + j, c); } R.pset(X, Math.round(cy - rr) - 1, K); } R.linea(xf, cy - r * 1.6, xf, y, K); }
  // el corte: una elipse con sus anillos y sus grietas
  for (let j = -r; j <= r; j++) for (let i = -rx; i <= rx; i++) { const d = Math.hypot(i / (rx + 0.3), j / (r + 0.2)); if (d > 1) continue; const a = Math.atan2(j / r, i / rx) + (o.gira ?? 0); let v = (o.luzCara ?? 0.86) - (j / r) * 0.1 + (f_vn(i / 2 + 9, j / 2 + 9, sem) - 0.5) * 0.22; if (d > 0.8 && d < 0.92) v -= 0.18; if (d < 0.7 && Math.abs(Math.sin(a * 1.5 + 0.6)) < 0.13 / Math.max(0.2, d)) v -= 0.26; R.pset(xc + i, cy + j, d > 0.93 ? K : f_ram(cs, v, xc + i, cy + j, 0.7)); }
  for (let i = 0; i <= len; i++) { if (!o.cap || (cara < 0 ? i < len - r * 1.3 : i > r * 1.3)) R.pset(x0 + i, cy - r - 1, z_mez(K, cs[3], 0.25)); R.pset(x0 + i, y + 1, K); }
}

// f_bloque: un sillar suelto: la cara de delante (x0…x0 + w, y − alto…y), la de arriba y el costado en sombra (fondo d); o.pic: un relieve; o.sem; o.cs
function f_bloque(R, x0, y, w, alto, o = {}) {
  const cs = o.cs ?? F_PIE, d = o.d ?? Math.max(2, Math.round(alto * 0.32)), sem = o.sem ?? x0, tn = o.tn ?? ((c) => c), K = tn(o.k ?? hex('#5c4a3c')), y0 = y - alto; x0 = Math.round(x0); y = Math.round(y);
  if (o.sombra !== false) for (let j = 0; j < Math.max(2, d * 0.7); j++) for (let i = 0; i < w + d; i++) if (((i + j) & 1) || j < 1) f_ps(R, x0 + 2 + i + j, y + 1 + j, f_K, 0.34);
  for (let j = 1; j <= d; j++) for (let i = 0; i <= w; i++) R.pset(x0 + i + j, Math.round(y0) - j, f_ram(cs, 0.98 + (f_vn((x0 + i) / 5, j, sem) - 0.5) * 0.14 - (j === d ? 0.12 : 0), x0 + i + j, Math.round(y0) - j, 0.7));
  for (let j = 0; j <= alto; j++) for (let i = 1; i <= d; i++) R.pset(x0 + w + i, Math.round(y0) + j - i, f_ram(cs, 0.36 + (f_vn(i, j / 4, sem) - 0.5) * 0.2, x0 + w + i, Math.round(y0) + j - i, 0.7));
  for (let j = 0; j <= alto; j++) for (let i = 0; i <= w; i++) { let v = 0.78 - j / alto * 0.1 + (f_vn((x0 + i) / 6, j / 4, sem) - 0.5) * 0.24; if (j === 0 || i === 0) v += 0.14; if (i === w || j === alto) v -= 0.14; if (w > 9 && (i + j * 2 + Math.floor(h(sem, 1) * 9)) % 9 === 0 && h(i, j, sem) > 0.5) v -= 0.12; if (h(i, j, sem + 1) > 0.985) v -= 0.24; R.pset(x0 + i, Math.round(y0) + j, f_ram(cs, v, x0 + i, Math.round(y0) + j, 0.7)); }
  for (let i = 0; i <= w; i++) { R.pset(x0 + i, y + 1, K); R.pset(x0 + i + d, Math.round(y0) - d - 1, z_mez(K, cs[3], 0.3)); } for (let j = 0; j <= alto; j++) { R.pset(x0 - 1, Math.round(y0) + j, z_mez(K, cs[3], 0.25)); R.pset(x0 + w + d + 1, Math.round(y0) + j - d, K); } for (let j = 1; j <= d; j++) { R.pset(x0 - 1 + j, Math.round(y0) - j, z_mez(K, cs[3], 0.3)); R.pset(x0 + w + j, y + 1 - j, K); }
  if (o.pic) { const g = F_PIC[o.pic], s = o.ps ?? 1; f_relieve(R, x0 + Math.round((w + 1 - Math.max(...g.map((f) => f.length)) * s) / 2), Math.round(y0 + (alto + 1 - g.length * s) / 2), o.pic, tn(o.col ?? C.turquesa), s, { gasta: 0.35, tn }); }
}

// f_palmera: una palmera datilera: (x, base) el pie, alto del tronco, s la escala de la copa; el viento mueve las hojas; o.tn tiñe
function f_palmera(R, x, base, alto, t, o = {}) {
  const s = o.s ?? 1, sem = o.sem ?? x, tn = o.tn ?? ((c) => c), inc = (h(sem, 1, 670) - 0.5) * alto * 0.34, vi = Math.sin(t * 1.1 + sem) * 0.05 + Math.sin(t * 2.3 + sem * 2) * 0.03, gr = Math.max(1, Math.round(2.2 * s)), T = [F_MAD[1], F_MAD[2], F_MAD[4], F_MAD[5]].map(tn), V = F_VER.map(tn), K = tn(hex('#1c2c20'));
  let X = x, Y = base;
  for (let j = 0; j <= alto; j++) { const f = j / alto; X = x + inc * f * f + vi * 6 * f; Y = base - j; const g = gr + (f < 0.08 ? 1 : 0); for (let i = -g; i <= g; i++) R.pset(Math.round(X + i * 0.75), Math.round(Y), (j % 3 === 0 ? T[0] : i < -g * 0.2 ? T[3] : i < g * 0.4 ? T[2] : T[1])); }
  for (let k = 0; k < 5; k++) for (let q = 0; q < 4; q++) R.pset(Math.round(X + (k - 2) * 1.6 * s), Math.round(Y + 2 * s + q * s), tn(q & 1 ? C.ocre : hex('#a8602a')));
  const n = 11; for (let pas = 0; pas < 2; pas++) for (let k = 0; k < n; k++) { if ((k % 2) !== pas) continue; const a0 = -Math.PI * (0.02 + 0.96 * (k + 0.5) / n) + (h(sem, k, 671) - 0.5) * 0.2, L = (15 + h(sem, k, 672) * 6) * s, cae = 0.055 / s; let px = X, py = Y, a = a0 + vi * (1 + k % 3);
    for (let i = 0; i < L; i++) { const lado = Math.cos(a0) >= 0 ? 1 : -1; a += lado * cae * (0.5 + i / L * 1.2) + Math.sin(t * 2.6 + k * 1.9 + i * 0.25) * 0.006; px += Math.cos(a); py += Math.sin(a); const lh = Math.max(1, Math.round((1 - Math.abs(i / L - 0.45) * 1.5) * 4.4 * s));
      for (let q = 0; q <= lh; q++) R.pset(Math.round(px - lado * q * 0.35), Math.round(py + q), q === 0 ? V[pas ? 5 : 3] : (i + q) % 3 === 0 ? V[0] : q === lh ? V[1] : V[pas ? 3 : 2]); } }
  R.pset(Math.round(X), Math.round(Y) - 1, K);
}

// f_palmita: la de lejos, de 5–14 px, para las filas del horizonte
function f_palmita(R, x, base, alto, c0, c1, k = 0) { const d = h(x, k, 673) > 0.5 ? 1 : -1; for (let j = 0; j < alto; j++) R.pset(Math.round(x + d * (j / alto) ** 2 * alto * 0.12), base - j, c0); const X = Math.round(x + d * alto * 0.12), Y = base - alto, r = Math.max(2, Math.round(alto * 0.34)); for (let i = -r; i <= r; i++) { const y = Math.round(i * i / r * 0.55); R.pset(X + i, Y + y, c1); if (Math.abs(i) > 1 && Math.abs(i) < r) R.pset(X + i, Y + y + 1, c0); if (Math.abs(i) < r) R.pset(X + i, Y - 1 + (Math.abs(i) >> 1), c1); } }

// f_mata: hierbas secas o verdes que mueve el viento
function f_mata(R, x, y, t, n = 5, a = 6, c = [C.verdeS, C.verde, C.verdeL]) { const vi = Math.sin(t * 1.7 + x * 0.3) * 1.3 + Math.sin(t * 3.1 + x) * 0.5; for (let k = 0; k < n; k++) { const e = (k - (n - 1) / 2) * 1.1, L = a * (0.6 + h(x, k, 674) * 0.5); for (let j = 0; j <= L; j++) { const f = j / L; R.pset(Math.round(x + e * (0.5 + f * 0.8) + vi * f * f), Math.round(y - j), c[f > 0.7 ? 2 : k & 1 ? 1 : 0]); } } }

// f_humo: una columnita de humo tramado que sube y se tuerce
function f_humo(R, x, y, t, o = {}) { const n = o.n ?? 9, al = o.alto ?? 34, c = o.c ?? hex('#d8d4cc'), a = o.a ?? 0.5; for (let k = 0; k < n; k++) { const u = (t * (o.v ?? 0.22) + k / n) % 1, r = 1 + u * (o.r ?? 4), X = x + Math.sin(u * 5 + t * 0.7 + k) * 2.4 * u + u * (o.viento ?? 7), Y = y - u * al; for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j <= r * r && z_bay(Math.round(X + i), Math.round(Y + j)) < (1 - u) * 1.05) f_ps(R, X + i, Y + j, c, a * (1 - u * 0.5)); } }

// f_polvo: una nubecilla de polvo a ras de suelo que se abre (u 0–1)
function f_polvo(R, x, y, u, r = 9, c = C.arenaL) { if (u <= 0 || u >= 1) return; for (let k = 0; k < 7; k++) { const a = k / 6 * Math.PI, d = r * (0.3 + u), X = x + Math.cos(a) * d * 1.3, Y = y - Math.sin(a) * d * 0.55, q = r * 0.32 * (1 - u * 0.4); for (let j = -q; j <= q; j++) for (let i = -q; i <= q; i++) if (i * i + j * j <= q * q && z_bay(Math.round(X + i), Math.round(Y + j)) < 1 - u) f_ps(R, X + i, Y + j, c, 0.6); } }

// f_gente: una persona de alto H (5–18 px) con túnica; o.tun, o.piel, o.pelo; o.carga: 'cesta' | 'bloque' | 'cantaro' | 'palo'; o.anda; o.pica (golpea con un mazo); o.sienta (sentado, con las piernas por delante del asiento); o.dir
const F_TUN = ['#c85a3a', '#e8dcc0', '#6aa8c8', '#d89a3a', '#5a8a5a', '#8a5a8a', '#b8a884', '#e0a070'].map(hex), F_PIEL = ['#b0764a', '#8a5a38', '#c8905e'].map(hex);

function f_gente(R, x, suelo, t, H, o = {}) {
  const k = o.k ?? 0, tun = o.tun ?? F_TUN[Math.floor(h(k, 1, 680) * F_TUN.length)], piel = o.piel ?? F_PIEL[Math.floor(h(k, 2, 680) * 3)], pelo = o.pelo ?? (h(k, 3, 680) > 0.75 ? hex('#efe6d2') : hex('#241a1c')), fa = o.anda ? Math.floor(t * 6 + k * 1.3) % 4 : o.pica ? 4 + Math.floor((t * 2.4 + k * 0.37) % 1 * 5) : 0, car = o.carga ?? '', bot = o.anda && (fa & 1) ? 1 : 0;
  H = Math.round(H);
  if (H < 8) { const d = o.dir ?? 1, X = Math.round(x), Y = Math.round(suelo), tn = o.tn ?? ((c) => c), y0 = Y - H + 1 - (H > 5 ? bot : 0); R.pset(X, y0, tn(pelo)); if (H > 5) R.pset(X - d, y0, tn(pelo)); R.pset(X, y0 + 1, tn(piel)); const bw = H > 5 ? 1 : 0; for (let j = y0 + 2; j <= Y - (H > 5 ? 2 : 1); j++) for (let i = -bw; i <= bw; i++) R.pset(X + i, j, tn(i === 1 ? z_mez(tun, f_K, 0.3) : tun)); if (H > 5) { R.pset(X - (fa === 1 ? 1 : 0), Y - 1, tn(piel)); R.pset(X + (fa === 3 ? 1 : 0), Y, tn(f_K)); R.pset(X - (fa === 1 ? 1 : 0), Y, tn(f_K)); } else R.pset(X + (fa & 1), Y, tn(f_K));
    if (car === 'bloque' || car === 'cesta') { for (let i = -1; i <= 1; i++) { R.pset(X + i, y0 - 1, tn(car === 'cesta' ? C.maderaL : C.piedra)); R.pset(X + i, y0 - 2, tn(C.piedraL)); } } return; }
  const W = Math.ceil(H * 2.2), cx = Math.round(W / 2), g = f_pieza(`g|${H}|${tun}|${piel}|${pelo}|${car}|${fa}|${o.tk ?? ''}|${o.sienta ? 1 : ''}`, W, H + Math.ceil(H * 0.75), (g) => {
    const s = H / 12, y0 = g.h - 1 - H, rc = Math.max(1.4, 2.1 * s), ys = y0 + rc * 2 + (fa & 1 && fa < 4 ? 0 : 0.4), yb = g.h - 1 - 3 * s, Y = g.h - 2, oz = z_mez(tun, f_K, 0.34), pl = Math.max(1, s * 1.3), z = fa < 4 ? [0, 1.7, 0, -1.7][fa] * s : 0;
    if (o.sienta) { g.l(cx, yb - s * 0.6, cx + s * 3, yb - s * 0.4, s * 2, tun); g.l(cx + s * 3, yb, cx + s * 3.2, Y, pl, piel); } else { g.l(cx - s * 0.9, yb, cx - s * 0.9 - z, Y, pl, z_mez(piel, f_K, 0.25)); g.l(cx + s * 0.9, yb, cx + s * 0.9 + z, Y, pl, piel); }
    for (let y = Math.round(ys); y <= yb; y++) { const f = (y - ys) / (yb - ys), w = s * (1.6 + f * 0.9); for (let i = -w; i <= w; i++) g.p(cx + i, y, i > w * 0.35 ? oz : tun); }
    g.r(cx - s * 1.7, ys + s * 2.6, cx + s * 1.7, ys + s * 2.6, z_mez(tun, f_K, 0.5));
    g.e(cx, y0 + rc, rc, rc, piel); for (let y = 0; y <= rc * 0.9; y++) for (let i = -rc; i <= rc; i++) if (g.get(Math.round(cx + i), Math.round(y0 + y))) g.p(cx + i, y0 + y, pelo); for (let y = 0; y <= rc * 1.5; y++) g.p(cx - rc + 0.2, y0 + y + 0.5, pelo); g.p(cx + rc * 0.55, y0 + rc + 0.4, f_K);
    const sx = cx + s * 0.4, sy = ys + s * 1.2;
    if (car === 'cesta' || car === 'cantaro') { g.l(sx, sy, cx + rc + 0.6, y0 - 0.4, pl, piel); const yy = y0 - s * 1.4; if (car === 'cesta') { g.e(cx, yy, s * 3, s * 1.6, C.maderaL); g.r(cx - s * 2.6, yy, cx + s * 2.6, yy, C.madera); g.e(cx, yy - s * 1.4, s * 2.3, s * 1.1, C.piedraL); g.p(cx + 1, yy - s * 1.4, C.piedraS); } else { g.e(cx, yy - s, s * 1.9, s * 2, hex('#c0703e')); g.r(cx - s * 0.8, yy - s * 3.4, cx + s * 0.8, yy - s * 2.6, hex('#d8905a')); } }
    else if (car === 'bloque') { g.r(cx - s * 2.8, y0 - s * 2.8, cx + s * 2.6, y0 - 0.6, C.piedra); g.r(cx + s * 1.6, y0 - s * 2.8, cx + s * 2.6, y0 - 0.6, C.piedraS); g.l(sx, sy, cx + s * 2, y0, pl, piel); g.l(cx - s, sy, cx - s * 2, y0, pl, piel); }
    else if (car === 'palo') { g.l(cx - s * 5, g.h - 2, cx + s * 4.4, y0 - s, Math.max(1, s), C.maderaL); g.l(sx, sy, cx + s * 2, y0 + s * 2.6, pl, piel); }
    else if (fa >= 4) { const a = [-2.3, -2.5, -1.4, 0.1, -1][fa - 4], hx = sx + Math.cos(a) * s * 3, hy = sy + Math.sin(a) * s * 3; g.l(sx, sy, hx, hy, pl, piel); const ex = hx + Math.cos(a) * s * 3.6, ey = hy + Math.sin(a) * s * 3.6; g.l(hx, hy, ex, ey, 1, C.maderaL); g.e(ex, ey, s * 1.5, s * 1.5, C.madera); }
    else g.l(sx, sy, sx + (o.anda ? [0.6, 2, 0.6, -1][fa] : 0.8) * s, sy + s * 2.6, pl, piel);
  }, { tn: o.tn });
  f_pega(R, g, Math.round(x) - cx, Math.round(suelo) - g.h + 1 + (o.anda ? 0 : 0), o.dir ?? 1);
}

// las bestias, mirando a la derecha en una hoja g: (x, y) el centro del cuerpo en el suelo, s la escala (1: a la de los chibis), p el paso 0–7 (−1, quieta)
const f_patas = (g, x, y, s, p, L, al, gr, c, cD) => { for (const [lx, f, d] of L) { const a = (p / 8 + f) * Math.PI * 2, z = p < 0 ? 0 : Math.sin(a) * 2.4 * s, u = p < 0 ? 0 : Math.max(0, Math.cos(a)) * 1.6 * s; g.l(x + lx * s, y - al * s, x + lx * s + z * 0.5, y - al * 0.5 * s, gr * s, d ? cD : c); g.l(x + lx * s + z * 0.5, y - al * 0.5 * s, x + lx * s + z, y - 1 - u, Math.max(1, gr * 0.78 * s), d ? cD : c); g.p(x + lx * s + z, y - 1 - u, f_K); } };

function f_bueyG(g, x, y, s, p, col = 0, cola = 0) {
  const [c, cS, cL] = [['#b0724a', '#7e4c30', '#d09a6a'], ['#e0d4bc', '#a89a80', '#f8f0de'], ['#6e4c3a', '#4a3026', '#94705a']][col].map(hex);
  f_patas(g, x, y, s, p, [[-9, 0.5, 1], [9, 0, 1]], 10, 3, cS, cS); g.l(x - 13 * s, y - 19 * s, x - (15.5 + cola) * s, y - 9 * s, Math.max(1, s), cS); g.e(x - (15.5 + cola) * s, y - 8 * s, s, 1.6 * s, f_K);
  g.e(x, y - 15 * s, 13.5 * s, 6 * s, c); g.e(x - 9 * s, y - 16.5 * s, 5 * s, 5.5 * s, c); g.e(x + 8 * s, y - 18 * s, 5.5 * s, 5.5 * s, c); for (let i = -9; i <= 9; i++) for (let j = 0; j < 3; j++) if (((i + j) & 1) || j > 1) g.p(x + i * s, y - (11 - j) * s, cS);
  if (col === 1) { g.e(x - 4 * s, y - 17 * s, 4 * s, 2.6 * s, hex('#8a6a50')); g.e(x + 5 * s, y - 14 * s, 2.4 * s, 2 * s, hex('#8a6a50')); }
  f_patas(g, x, y, s, p, [[-11.5, 0, 0], [6.5, 0.5, 0]], 10, 3.2, c, cS); g.l(x + 11 * s, y - 17.5 * s, x + 16 * s, y - 18 * s, 7 * s, c); g.e(x + 13 * s, y - 12.6 * s, 2.6 * s, 3 * s, cS);
  const hy = y - (18 + (p >= 0 ? Math.sin(p / 8 * Math.PI * 4) * 0.7 : 0)) * s; g.e(x + 19 * s, hy, 4.4 * s, 3.7 * s, c); g.e(x + 22.5 * s, hy + 2 * s, 2.7 * s, 2.3 * s, cL); g.p(x + 24 * s, hy + 1.6 * s, f_K); g.p(x + 20 * s, hy - 0.8 * s, f_K); g.l(x + 15.5 * s, hy - 1.6 * s, x + 13.4 * s, hy - 0.4 * s, Math.max(1, 1.6 * s), cS);
  g.l(x + 17.5 * s, hy - 3.6 * s, x + 16.4 * s, hy - 7.4 * s, Math.max(1, 1.7 * s), C.piedraL); g.l(x + 16.4 * s, hy - 7.4 * s, x + 19 * s, hy - 10 * s, Math.max(1, 1.3 * s), C.piedra);
}

function f_burroG(g, x, y, s, p, carga = '', oreja = 0) {
  const c = hex('#8e8480'), cS = hex('#5e5654'), cL = hex('#c4bab0');
  f_patas(g, x, y, s, p, [[-6, 0.5, 1], [7, 0, 1]], 8, 2.2, cS, cS); g.l(x - 9 * s, y - 14 * s, x - 11.5 * s, y - 7 * s, Math.max(1, s), cS); g.p(x - 11.5 * s, y - 6 * s, f_K);
  g.e(x, y - 12 * s, 9.6 * s, 4.7 * s, c); g.e(x - 6 * s, y - 13 * s, 4 * s, 4.2 * s, c); for (let i = -6; i <= 6; i++) { g.p(x + i * s, y - 8.4 * s, cL); if (i & 1) g.p(x + i * s, y - 9.4 * s, cL); }
  f_patas(g, x, y, s, p, [[-7.5, 0, 0], [5.5, 0.5, 0]], 8, 2.4, c, cS); g.l(x + 7.5 * s, y - 13.5 * s, x + 12 * s, y - 20 * s, 4.6 * s, c); g.l(x + 5.5 * s, y - 16.5 * s, x + 10 * s, y - 22.4 * s, Math.max(1, 1.2 * s), f_K);
  const b = p >= 0 ? Math.sin(p / 8 * Math.PI * 4) * 0.6 * s : 0; g.l(x + 12.4 * s, y - 20 * s + b, x + 17 * s, y - 16.8 * s + b, 4.2 * s, c); g.e(x + 17.8 * s, y - 16 * s + b, 2 * s, 1.8 * s, cL); g.p(x + 18.8 * s, y - 16.4 * s + b, f_K); g.p(x + 14 * s, y - 20 * s + b, f_K);
  g.l(x + 11.4 * s, y - 22 * s + b, x + (9.6 - oreja * 2) * s, y - (27 - oreja * 2) * s + b, Math.max(1, 1.9 * s), c); g.l(x + 13.2 * s, y - 22 * s + b, x + 13.6 * s, y - 27.6 * s + b, Math.max(1, 1.7 * s), cS);
  if (carga) { g.r(x - 6 * s, y - 17.6 * s, x + 5 * s, y - 16 * s, C.rojoE); g.r(x - 6 * s, y - 16 * s, x + 5 * s, y - 15.4 * s, C.ocre); }
  if (carga === 'bloques') { g.r(x - 6 * s, y - 15 * s, x - 1.4 * s, y - 8 * s, C.piedra); g.r(x + 0.4 * s, y - 15 * s, x + 5 * s, y - 8 * s, C.piedra); g.r(x - 2.4 * s, y - 15 * s, x - 1.4 * s, y - 8 * s, C.piedraS); g.r(x + 4 * s, y - 15 * s, x + 5 * s, y - 8 * s, C.piedraS); g.r(x - 6 * s, y - 12 * s, x + 5 * s, y - 11.6 * s, C.madera); g.r(x - 4 * s, y - 22 * s, x + 3 * s, y - 18 * s, C.piedra); g.r(x + 2 * s, y - 22 * s, x + 3 * s, y - 18 * s, C.piedraS); }
  if (carga === 'vacio') { g.e(x - 3 * s, y - 12 * s, 2.8 * s, 3.4 * s, C.maderaL); g.e(x + 3 * s, y - 12 * s, 2.8 * s, 3.4 * s, C.maderaL); for (let j = -3; j <= 3; j += 2) for (let i = -5; i <= 5; i++) g.p(x + i * s, y - (12 + j) * s, C.madera); }
}

const f_paso = (t, v, k) => Math.floor(((t * v + k * 0.173) % 1 + 1) % 1 * 8);

// f_burro y f_buey: el animal pintado en (x, suelo), con su sombra; o.s, o.dir, o.anda, o.carga ('bloques' | 'vacio'), o.k
function f_burro(R, x, suelo, t, o = {}) { const s = o.s ?? 1, p = o.anda ? f_paso(t, 1.25, o.k ?? 0) : -1, or = Math.sin(t * 1.7 + (o.k ?? 0) * 3) > 0.82 ? 1 : 0, W = Math.ceil(46 * s) + 4, g = f_pieza(`bu|${s}|${p}|${o.carga}|${or}|${o.tk ?? ''}`, W, Math.ceil(32 * s) + 4, (g) => f_burroG(g, W * 0.42, g.h - 2, s, p, o.carga, or), { tn: o.tn }); if (o.sombra !== false) f_sombra(R, x, suelo, Math.round(12 * s), Math.max(1, Math.round(1.6 * s))); f_pega(R, g, x - (o.dir === -1 ? W - 1 - W * 0.42 : W * 0.42), suelo - g.h + 2, o.dir ?? 1); }

function f_buey(R, x, suelo, t, o = {}) { const s = o.s ?? 1, p = o.anda ? f_paso(t, 0.95, o.k ?? 0) : -1, co = Math.round(Math.sin(t * 2.2 + (o.k ?? 0)) * 1.2), W = Math.ceil(56 * s) + 4, g = f_pieza(`by|${s}|${p}|${o.col ?? 0}|${co}|${o.tk ?? ''}`, W, Math.ceil(34 * s) + 4, (g) => f_bueyG(g, W * 0.4, g.h - 2, s, p, o.col ?? 0, co), { tn: o.tn }); if (o.sombra !== false) f_sombra(R, x, suelo, Math.round(16 * s), Math.max(1, Math.round(1.8 * s))); f_pega(R, g, x - (o.dir === -1 ? W - 1 - W * 0.4 : W * 0.4), suelo - g.h + 2, o.dir ?? 1); }

// f_carreta: la carreta de un buey: x, el eje de la rueda; o.dir hacia dónde va; o.carga: 'columna' | 'bloques' | 'losas' | 'vacia'; o.anda; o.guia: el boyero al lado (si s < 0,8). Mide 90 × s de largo
function f_carreta(R, x, suelo, t, o = {}) {
  const s = o.s ?? 1, dir = o.dir ?? 1, k = o.k ?? 0, p = o.anda ? f_paso(t, 0.95, k) : -1, car = o.carga ?? 'vacia', W = Math.ceil(100 * s) + 6, ex = 34 * s + 2, co = Math.round(Math.sin(t * 2.2 + k) * 1.2), bot = p >= 0 && (p & 1) ? 1 : 0;
  const g = f_pieza(`ca|${s}|${p}|${car}|${o.col ?? 0}|${co}|${o.tk ?? ''}`, W, Math.ceil(46 * s) + 4, (g) => {
    const y = g.h - 2, b = y - bot * Math.min(1, s), P = (i, j, c) => g.r(ex + i[0] * s, b - i[1] * s, ex + j[0] * s, b - j[1] * s, c);
    f_bueyG(g, ex + 40 * s, y, s, p, o.col ?? 0, co);
    g.l(ex + 18 * s, b - 13 * s, ex + 46 * s, b - 20 * s, Math.max(1, 2 * s), F_MAD[4]); g.l(ex + 47 * s, b - 25 * s, ex + 49 * s, b - 14 * s, Math.max(1, 2.4 * s), F_MAD[2]);
    if (car === 'columna') { for (let j = 0; j <= 11 * s; j++) { const u = j / (11 * s); for (let i = -31 * s; i <= 22 * s; i++) g.p(ex + i, b - 27 * s + j, u < 0.12 ? C.piedraL : u < 0.45 ? C.piedra : u < 0.72 ? F_PIE[4] : C.piedraS); } for (let i = 0; i <= 7 * s; i++) { const rr = (5.5 + (i / (7 * s)) ** 1.5 * 3.4) * s; for (let j = -rr; j <= rr; j++) g.p(ex - 25 * s - i, b - 21.5 * s + j, j < -rr * 0.3 ? C.piedraL : j < rr * 0.35 ? (Math.round(j) % 3 === 0 ? C.turquesa : C.piedra) : C.piedraS); } g.e(ex + 22 * s, b - 21.5 * s, 2.4 * s, 5.6 * s, C.piedraL); g.e(ex + 22 * s, b - 21.5 * s, 1.1 * s, 3 * s, C.piedraS); for (const q of [-16, 10]) g.l(ex + q * s, b - 28 * s, ex + q * s, b - 14 * s, Math.max(1, 1.2 * s), F_MAD[1]); for (const [q, c] of [[-22, C.rojoE], [-20.4, C.turquesa]]) g.l(ex + q * s, b - 26 * s, ex + q * s, b - 17 * s, 1, c); }
    if (car === 'bloques') { const B = (i, j, w, a) => { g.r(ex + i * s, b - (j + a) * s, ex + (i + w) * s, b - j * s, C.piedra); g.r(ex + (i + w - 2) * s, b - (j + a) * s, ex + (i + w) * s, b - j * s, C.piedraS); g.r(ex + i * s, b - j * s, ex + (i + w) * s, b - j * s, C.piedraSS); g.p(ex + (i + 3) * s, b - (j + a * 0.5) * s, C.turquesa); g.p(ex + (i + 4.4) * s, b - (j + a * 0.4) * s, C.rojoE); }; B(-20, 15, 12, 8); B(-7, 15, 12, 8); B(6, 15, 10, 8); B(-15, 24, 12, 8); B(-2, 24, 11, 8); g.l(ex - 9 * s, b - 32 * s, ex - 20 * s, b - 15 * s, 1, F_MAD[1]); g.l(ex + 4 * s, b - 32 * s, ex + 15 * s, b - 15 * s, 1, F_MAD[1]); }
    if (car === 'losas') for (let j = 0; j < 4; j++) { g.r(ex - (19 - j) * s, b - (17.4 + j * 3.4) * s, ex + (15 - j * 2) * s, b - (15 + j * 3.4) * s, j & 1 ? C.piedra : F_PIE[4]); g.r(ex - (19 - j) * s, b - (15 + j * 3.4) * s, ex + (15 - j * 2) * s, b - (15 + j * 3.4) * s, C.piedraSS); }
    P([-22, 14], [18, 10.5], F_MAD[3]); P([-22, 14], [18, 13.4], F_MAD[5]); for (const q of [-21, -8, 5, 17]) g.l(ex + q * s, b - 17 * s, ex + q * s, b - 11 * s, Math.max(1, 1.6 * s), F_MAD[2]);
    if (car === 'vacia') { g.l(ex - 21 * s, b - 17.4 * s, ex + 17 * s, b - 17.4 * s, Math.max(1, 1.2 * s), F_MAD[4]); g.e(ex - 10 * s, b - 15.6 * s, 4 * s, 1.8 * s, C.ocre); }
    const r = 8.4 * s, a0 = p < 0 ? 0.4 : p / 8 * Math.PI / 2; g.e(ex, y - r - 0.2, r + 0.2, r + 0.2, F_MAD[1]); g.e(ex, y - r - 0.2, r * 0.78, r * 0.78, F_MAD[4]); g.e(ex, y - r - 0.2, r * 0.66, r * 0.66, F_MAD[1]); for (let q = 0; q < 2; q++) { const a = a0 + q * Math.PI / 2; g.l(ex - Math.cos(a) * r * 0.75, y - r - Math.sin(a) * r * 0.75, ex + Math.cos(a) * r * 0.75, y - r + Math.sin(a) * r * 0.75, Math.max(1, 1.7 * s), F_MAD[5]); } g.e(ex, y - r - 0.2, 1.6 * s, 1.6 * s, F_MAD[2]);
  }, { tn: o.tn });
  if (o.sombra !== false) f_sombra(R, x + dir * 12 * s, suelo, Math.round(42 * s), Math.max(1, Math.round(2.2 * s)), 0.32);
  f_pega(R, g, dir > 0 ? x - ex : x - (g.w - 1 - ex), suelo - g.h + 2, dir);
  if (o.guia) f_gente(R, x + dir * 24 * s, suelo + Math.round(3 * s), t, 24 * s, { k: k + 11, dir, anda: o.anda, tk: o.tk, tn: o.tn });
}

// f_coloso: el busto del coloso sin nariz, con el nemes de rayas gastadas: cx, el centro de la cara; y0, lo alto; ocupa 96 × 118; en un búfer
function f_coloso(R, cx, y0) {
  const D = F_DOR, K = hex('#4a3424'), luz = (x, y) => 0.8 - (x - cx + 30) / 74 * 0.5 + (f_vn(x / 6, y / 6, 750) - 0.5) * 0.18, P = (x, y, v) => R.pset(x, y, f_ram(D, v - (h(x, y, 751) > 0.985 ? 0.22 : 0), x, y, 0.7));
  const en = (x, y, a, b, rx, ry) => ((x - a) / rx) ** 2 + ((y - b) / ry) ** 2 <= 1;
  // los hombros y el pecho, con el collar
  for (let y = y0 + 70; y <= y0 + 122; y++) { const w = y < y0 + 88 ? 30 + Math.sqrt(1 - ((y0 + 88 - y) / 18) ** 2) * 22 : 52 + (y - y0 - 88) * 0.02; for (let x = Math.round(cx - w); x <= cx + w; x++) { const u = (x - cx) / w; let v = 0.82 - (u + 0.55) * 0.34 - f_sv(0.62, 1, Math.abs(u)) * 0.1 + (f_vn(x / 7, y / 7, 752) - 0.5) * 0.2; if (Math.abs(x - cx) < 19 && y < y0 + 84) v -= 0.34 - (y - y0 - 70) * 0.02; if (Math.abs(x - cx) < 1.5 && y > y0 + 100) v -= 0.18; if (Math.abs(Math.abs(u) - 0.66) < 0.02 && y > y0 + 92) v -= 0.25; P(x, y, v); } R.pset(Math.round(cx - w) - 1, y, K); R.pset(Math.round(cx + w) + 1, y, K); }
  for (let y = y0 + 66; y < y0 + 92; y++) for (let x = cx - 30; x <= cx + 30; x++) { const d = Math.hypot(x - cx, (y - y0 - 62) * 1.05); if (d > 18 && d < 29 && f_vn(x / 3, y / 3, 753) > 0.24) f_ps(R, x, y, [C.turquesa, C.ocre, C.rojoE, C.ocre][Math.floor((d - 17) / 3) % 4], Math.floor(Math.atan2(y - y0 - 62, x - cx) * 14) % 3 === 0 ? 0.25 : 0.55); }
  // el nemes: el casquete, la banda de la frente y las dos caídas a rayas
  for (let y = y0; y <= y0 + 82; y++) { const j = y - y0, w = j < 26 ? Math.sqrt(Math.max(0, 1 - ((26 - j) / 26) ** 2)) * 31 : j < 56 ? 31 + (j - 26) * 0.26 : 38.8 - (j - 56) * 0.32; for (let x = Math.round(cx - w); x <= cx + w; x++) { const a = Math.abs(x - cx); if (j > 56 && a < 17 + (j > 70 ? 2 : 0)) continue; const raya = j < 26 ? Math.floor((Math.hypot(x - cx, (y - y0 - 30) * 1.1)) / 3.4) : Math.floor((j + a * 0.55) / 3.6); let v = luz(x, y) + (raya & 1 ? 0.1 : -0.13) - f_sv(0.84, 1, a / w) * 0.14; if (h(raya, 3, 754) > 0.8) v -= 0.08; P(x, y, v); if (!(raya & 1) && f_vn(x / 4, y / 3, 755) > 0.42) f_ps(R, x, y, C.lapis, 0.42); } R.pset(Math.round(cx - w) - 1, y, K); R.pset(Math.round(cx + w) + 1, y, K); }
  for (let y = y0 + 58; y <= y0 + 82; y++) for (const d of [-1, 1]) R.pset(cx + d * 17, y, K);
  for (let y = y0 + 50; y <= y0 + 72; y++) for (let x = cx - 17; x <= cx + 17; x++) if (Math.abs(x - cx) < 17) P(x, y, 0.4 - (x - cx) / 90 + (f_vn(x / 5, y / 5, 764) - 0.5) * 0.14);   // el cuello, a la sombra de la barbilla
  // la cara: el óvalo, las orejas, los ojos con su raya, la boca y, en medio, la cicatriz donde estaba la nariz
  for (let y = y0 + 14; y <= y0 + 70; y++) for (let x = cx - 26; x <= cx + 26; x++) { const oreja = en(x, y, cx - 24, y0 + 36, 4, 8) || en(x, y, cx + 24, y0 + 36, 4, 8), cara = en(x, y, cx, y0 + 34, 21, 34) && y > y0 + 17; if (!cara && !oreja) continue; let v = 0.92 - (x - cx + 20) / 44 * 0.46 + (f_vn(x / 6, y / 7, 756) - 0.5) * 0.12; if (oreja && !cara) v -= Math.abs(Math.hypot(x - cx + (x < cx ? 24 : -24), (y - y0 - 36) / 2) - 2) < 0.8 ? 0.3 : 0.08; else { if (!en(x, y, cx, y0 + 34, 19.6, 32.4)) v -= 0.26; if (y > y0 + 58) v -= 0.1; if (en(x, y, cx - 11, y0 + 46, 6, 7)) v += 0.06; } P(x, y, v); }
  for (let x = cx - 20; x <= cx + 20; x++) for (let y = y0 + 15; y <= y0 + 19; y++) { P(x, y, luz(x, y) + (y === y0 + 15 ? 0.2 : y === y0 + 19 ? -0.32 : 0.06)); if (y > y0 + 15 && y < y0 + 19 && f_vn(x / 3, y, 757) > 0.35) f_ps(R, x, y, C.ocre, 0.6); }
  for (let j = 0; j < 12; j++) for (let i = -2; i <= 2; i++) P(cx + i + Math.round(Math.sin(j * 0.5) * 1), y0 + 6 + j, i < 0 ? 0.95 : i > 1 ? 0.3 : 0.7);   // la cobra
  for (const d of [-1, 1]) { const ex = cx + d * 10; for (let i = -6; i <= 6; i++) { R.pset(ex + i, y0 + 26 - Math.round(Math.cos(i / 6) * 2.4 - 1), D[1]); R.pset(ex + i, y0 + 27 - Math.round(Math.cos(i / 6) * 2.4 - 1), D[2]); } for (let j = -3; j <= 3; j++) for (let i = -6; i <= 6; i++) if ((i / 6.5) ** 2 + (j / 3.2) ** 2 <= 1) R.pset(ex + i, y0 + 33 + j, (i / 2.6) ** 2 + (j / 2.8) ** 2 <= 1 ? D[1] : D[6]); for (let i = -7; i <= 7; i++) { R.pset(ex + i, y0 + 33 - Math.round(Math.sqrt(Math.max(0, 1 - (i / 7.4) ** 2)) * 3.8), K); R.pset(ex + i, y0 + 33 + Math.round(Math.sqrt(Math.max(0, 1 - (i / 7.4) ** 2)) * 3.4), D[1]); } for (let i = 0; i < 6; i++) R.pset(ex + d * (7 + i), y0 + 33 + (i >> 2), K); }
  for (let i = -9; i <= 9; i++) { const c = Math.round(Math.abs(i) > 6 ? -1 : 0), y = y0 + 56 + c; R.pset(cx + i, y, D[0]); if (Math.abs(i) < 8) { P(cx + i, y - 1, 0.62); P(cx + i, y - 2, Math.abs(i) < 2 ? 0.5 : 0.78); P(cx + i, y + 1, 0.95); P(cx + i, y + 2, 0.86); P(cx + i, y + 3, 0.42); } } R.pset(cx - 10, y0 + 54, D[1]); R.pset(cx + 10, y0 + 54, D[1]);
  const borde = (y) => { const f = (y - y0 - 28) / 24; return 3.4 + f * 6 + (f_vn(y / 2, 2, 758) - 0.5) * 3; };
  for (let y = y0 + 28; y <= y0 + 51; y++) { const w = borde(y); for (let x = Math.round(cx - w); x <= Math.round(cx + w); x++) { const e = Math.abs(x - cx) > w - 1.2, v = 0.66 + (f_vn(x / 2.6, y / 2.2, 759) - 0.5) * 0.7; R.pset(x, y, e ? (x < cx ? D[1] : C.piedraL) : f_ram([D[2], D[4], C.piedra, C.piedraL], v, x, y, 0.8)); } } for (let i = -9; i <= 9; i++) R.pset(cx + i, y0 + 52, i < 0 ? D[2] : D[6]);
  // las grietas y lo que falta
  let gx = cx + 17, gy = y0 + 6; for (let k = 0; k < 34; k++) { gx += h(k, 1, 760) > 0.55 ? -1 : h(k, 2, 760) > 0.6 ? 1 : 0; gy += 1; R.pset(gx, gy, D[0]); R.pset(gx + 1, gy, D[6]); }
}

// f_nariz: la nariz de piedra en el suelo, de 36 × 32, vista de frente: el puente, las aletas y los dos agujeros; (cx, y) dónde pisa
function f_nariz(R, cx, y) {
  const D = F_DOR, K = hex('#4a3424'), H = 32; for (let i = -20; i <= 26; i++) for (let j = 0; j < 4; j++) if (((i + j) & 1) || j < 2) f_ps(R, cx + i + j, y + 1 + j, f_K, 0.38);
  const w = (j) => { const f = j / H; return f < 0.52 ? 4.6 + f * 7 : 8.2 + Math.sin(Math.min(1, (f - 0.52) / 0.42) * Math.PI * 0.56) * 9.4; };
  for (let j = 0; j <= H; j++) { const a = w(j), y1 = y - H + j; for (let x = Math.round(cx - a); x <= Math.round(cx + a); x++) { const u = (x - cx) / a, f = j / H, aleta = f > 0.6 && Math.abs(u) > 0.52; let v = 0.98 - (u + 0.5) * 0.44 + (f_vn(x / 4, y1 / 4, 761) - 0.5) * 0.14; if (Math.abs(u) < 0.34 && u < 0.2) v += 0.1; if (aleta) v = 0.86 - (u + 1) * 0.24 + Math.cos((Math.abs(u) - 0.76) * 5) * 0.1; if (f > 0.6 && Math.abs(Math.abs(u) - 0.5) < 0.05) v -= 0.26; if (f > 0.9) v -= 0.16; if (j < 3) v = 0.95 + (h(x, j, 762) - 0.5) * 0.3; if (h(x, y1, 763) > 0.98) v -= 0.2; R.pset(x, y1, j < 3 ? f_ram([D[4], C.piedra, C.piedraL], v - 0.3, x, y1, 0.8) : f_ram(D, v, x, y1, 0.7)); } R.pset(Math.round(cx - a) - 1, y1, K); R.pset(Math.round(cx + a) + 1, y1, K); }
  for (const d of [-1, 1]) for (let j = -3; j <= 3; j++) for (let i = -4; i <= 4; i++) if ((i / 4.4) ** 2 + (j / 3) ** 2 <= 1) R.pset(cx + d * 7 + i, y - 5 + j - (Math.abs(i) > 2 ? 0 : 1), j > 1 ? hex('#6a4830') : hex('#2e1c18'));
  for (let i = -17; i <= 17; i++) R.pset(cx + i, y + 1, K); for (let i = -4; i <= 4; i++) R.pset(cx + i, y - H - 1, K); for (let k = 0; k < 9; k++) R.pset(cx + 3 + (k >> 1) + (k % 3 === 0 ? 1 : 0), y - H + 4 + k, D[1]);
}

function f_esquina(R, t) {
  R.copiar(f_fijo(R, 'esq-cielo', () => f_aire(R, 114, 'manana'))); f_cirros(R, t, 20, 'manana', 5); f_nubes(R, t, [[30, 60, 86, 2, 31], [150, 38, 48, 3.4, 32], [230, 44, 66, 1.4, 33], [110, 86, 40, 4.4, 34]], 'manana'); f_milano(R, t, 128, 34); f_aves(R, t, [[60, 90, 10, 1], [70, 94, 10, 2]]);
  f_sobre(R, f_fijo(R, 'esq-lejos', () => { f_lejos(R, 108, 118, { palmas: 40 }); f_suelo(R, 116, 179, { ast: 0, cs: F_ARE.map((c, i) => z_mez(c, F_PIE[Math.min(6, i + 1)], 0.16)) }); }));
  f_palmera(R, 110, 128, 66, t, { s: 0.7, sem: 4 }); f_palmera(R, 6, 124, 42, t, { s: 0.65, sem: 9 }); f_burro(R, 122 + ((t * 5) % 60) - 40, 132, t, { s: 0.62, anda: true, carga: 'bloques', k: 1 }); f_gente(R, 100 + ((t * 5) % 60) - 40, 132, t, 15, { k: 5, anda: true, carga: 'bloque' });
  f_sobre(R, f_fijo(R, 'esq-fijo', () => {
    const X = 146, T0 = 46, B0 = 146;
    // el costado, en sombra, que se va hacia el fondo, y la fachada al sol; la esquina, comida a sillares
    const sube = (x) => (X - x) / 34, rota = (i, j, x, y) => { const d = x < X ? (X - x) * 0.8 : x - X, al = y - T0; return al < 30 - d * 0.62 + (f_vn(x / 9, y / 7, 770) - 0.5) * 16 || (h(i, j, 771) > 0.972 && j < 8 && j > 1); };
    for (let y = 60; y <= 138; y++) for (let x = 124; x < 176; x++) { const a = 60 + Math.abs(x - 148) * 0.2 + f_vn(x / 6, 2, 772) * 9; if (y > a) R.pset(x, y, f_ram(F_PIEA, 0.4 + (f_vn(x / 5, y / 4, 773) - 0.5) * 0.6, x, y, 0.8)); }   // el relleno de cascote que asoma
    f_panio(R, 112, T0, X - 1, B0, { hil: 10, lar: 13, luz: 0.5, sem: 41, cs: F_PIEA, top: (x) => T0 + sube(x) * 11, baja: (x) => B0 - sube(x) * 9, falta: rota });
    f_panio(R, X, T0, 319, B0, { hil: 10, lar: 22, luz: 0.74, sem: 42, falta: rota });
    // la cornisa de gola con sus colores y el toro; con mellas
    for (let x = X + 22; x < 320; x++) { if (f_vn(x / 6, 8, 774) > 0.78) continue; const me = Math.floor(f_vn(x / 4, 9, 775) * 3); for (let y = T0 + me - 1; y <= T0 + 13; y++) { const j = y - T0; let v = j < 2 ? 1 : j < 10 ? 0.98 - (j - 2) * 0.07 : j === 10 ? 0.24 : j < 13 ? 0.95 - (j - 11) * 0.2 : 0.3; let c = f_ram(F_PIE, v + (h(x, y, 776) - 0.5) * 0.08, x, y, 0.7); if (j >= 2 && j < 10 && x % 8 < 5 && f_vn(x / 4, y / 3, 777) > 0.25) c = z_mez(c, F_PIN[Math.floor(x / 8) % 3], x % 8 === 0 || x % 8 === 4 ? 0.3 : 0.55); R.pset(x, y, c); } }
    for (let y = T0 + 30; y <= B0; y++) if (!rota(0, 3, X + 1, y)) { R.pset(X, y, F_PIE[6]); R.pset(X - 1, y, F_PIEA[2]); }
    // los relieves del muro: dos reyes que ofrecen, un loto, un ojo… y los golpes de cincel por encima
    const RL = [[164, 80, 'rey', 0, 2, 1], [186, 92, 'loto', 1, 2, 1], [203, 80, 'dama', 2, 2, 1], [244, 80, 'rey', 3, 2, -1], [266, 86, 'jarra', 1, 2, 1], [283, 80, 'dama', 0, 2, -1], [304, 92, 'ibis', 2, 2, -1], [166, 62, 'ojo', 3, 1, 1], [218, 64, 'sol', 1, 1, 1], [274, 64, 'coco', 0, 1, 1]];
    for (const [x, y, k, c, s, dir] of RL) f_relieve(R, x, y, k, F_PIN[c], s, { gasta: 0.38, dir });
    for (let x = X + 2; x < 320; x++) for (const y of [118, 126]) if (R.pget(x, y)) f_ps(R, x, y, F_PIE[1], 0.6); for (let x = X + 3; x < 319; x++) for (let y = 119; y < 126; y++) if (f_vn(x / 5, y / 3, 778) > 0.34) f_ps(R, x, y, [C.turquesa, C.piedraL, C.rojoE, C.piedraL, C.ocre, C.piedraL][Math.floor(x / 6) % 6], 0.55);
    for (let k = 0; k < 46; k++) { const x = X + 6 + h(k, 1, 779) * 166, y = 66 + h(k, 2, 779) * 72, r = 1.5 + h(k, 3, 779) * 3.6; if (!R.pget(Math.round(x), Math.round(y))) continue; for (let j = -r; j <= r; j++) for (let i = -r * 1.3; i <= r * 1.3; i++) { const d = Math.hypot(i / 1.3, j) / r + (f_vn((x + i) / 1.6, (y + j) / 1.6, 780) - 0.5) * 0.7; if (d < 1 && R.pget(Math.round(x + i), Math.round(y + j))) R.pset(Math.round(x + i), Math.round(y + j), i + j < -r * 0.7 ? F_PIE[2] : i + j > r * 0.8 ? C.piedraL : F_PIE[5]); } }
    // las columnas de la fachada: la primera, partida; la segunda, entera; la tercera, sin capitel
    for (const [x, o] of [[232, { cap: 1.7 }], [309, { cap: 1.7 }]]) { for (let y = 62; y < 146; y++) for (let i = 10; i < 17; i++) if ((i + y) & 1) f_ps(R, x + i, y, F_PIE[1], 0.3); f_columna(R, x, 60, 150, 9, { ...o, sem: x }); }
    f_columna(R, 270, 100, 151, 9, { rota: true, sem: 270 });
    // la sombra del pie, los cascotes del rincón y los sillares caídos
    for (let x = 112; x < 320; x++) for (let y = 147; y < 153; y++) if (((x + y) & 1) || y < 150) f_ps(R, x, y, f_K, 0.28);
    for (const [x, y, w, a, k, p] of [[150, 152, 18, 10, 1, ''], [128, 148, 14, 8, 2, ''], [140, 141, 13, 8, 3, ''], [166, 156, 14, 7, 4, ''], [246, 157, 22, 12, 5, 'ojo'], [292, 158, 16, 9, 6, '']]) f_bloque(R, x, y, w, a, { sem: k, pic: p || null, col: C.lapis });
    // el coloso, hundido hasta el pecho en la arena y los cascotes
    for (let i = -56; i <= 66; i++) for (let j = 0; j < 9; j++) if (((i + j) & 1) || j < 5) f_ps(R, 50 + i + j, 150 + j, f_K, 0.26); f_coloso(R, 48, 30);
    for (let x = 0; x < 116; x++) { const a = 146 - Math.sin((x + 8) / 124 * Math.PI) * 5 + (f_vn(x / 9, 1, 781) - 0.5) * 9; for (let y = Math.round(a); y < 158; y++) { const v = 0.82 - (y - a) * 0.02 + (f_vn(x / 4, y / 2.4, 782) - 0.5) * 0.5 - (x > 80 ? 0.05 : 0); R.pset(x, y, f_ram(F_ARE, v, x, y, 0.8)); } }
    for (let k = 0; k < 60; k++) f_astilla(R, h(k, 1, 783) * 116, 148 + h(k, 2, 783) * 12, 2 + h(k, 3, 783) * 6, h(k, 4, 783)); for (const [x, y, w, a] of [[4, 158, 16, 9], [70, 160, 14, 8]]) f_bloque(R, x, y, w, a, { sem: x + 2 });
    for (let x = 118; x < 320; x++) for (const dy of [0, 7]) { const y = 165 + dy + Math.sin(x * 0.02) * 2; if (h(x, dy, 785) > 0.2) { f_ps(R, x, y, F_ARE[1], 0.5); f_ps(R, x, y + 1, C.arenaL, 0.5); } } f_astillas(R, 150, 180, 230, 44, { deja: (x, y) => (Math.abs(x - 118) < 24 && y > 150 && y < 172) || (y > 156 && y < 162 && x > 130) });
    f_nariz(R, 118, 168);
  }));
  // las palomas de la cabeza del coloso, que picotean y se arrullan
  for (const [x, y, k, c] of [[38, 31, 0, '#8a92a8'], [52, 29, 1, '#e8e4dc'], [61, 33, 2, '#7a8298']]) { const p = Math.sin(t * 2.4 + k * 2) > 0.5 ? 2 : 0, d = k === 1 ? -1 : 1, c0 = hex(c), cS = z_mez(c0, f_K, 0.35); for (let i = -3; i <= 3; i++) for (let j = 0; j < 4; j++) if (Math.abs(i) + j * 0.7 < 4.2) R.pset(x + i, y - 1 - j, j === 0 ? cS : c0); for (let i = 0; i < 3; i++) R.pset(x - d * (4 + i), y - 3 + (i >> 1), cS); R.rect(x + d * 3, y - 6 + p, x + d * 3 + 1, y - 4 + p, c0); R.pset(x + d * 3 + (d > 0 ? 2 : -1), y - 5 + p, C.ocre); R.pset(x + d * 3 + (d > 0 ? 1 : 0), y - 6 + p, f_K); R.pset(x, y, C.rojoE); R.pset(x + 1, y, C.rojoE); }
  // los que desmontan arriba: uno pica la cornisa, dos hacen palanca con un sillar que se mueve, y lo que cae
  const mu = Math.max(0, Math.sin(t * 1.5)), bx = 190 - Math.round(mu * 3); f_bloque(R, bx, 46 - Math.round(mu * 1.6), 18, 9, { d: 5, sem: 88, sombra: false }); f_gente(R, 218, 46, t, 17, { k: 41, carga: 'palo', dir: -1 }); f_gente(R, 252, 46, t, 17, { k: 43, pica: true, dir: 1 }); f_gente(R, 234, 46, t, 17, { k: 47, pica: true, dir: -1 });
  for (let k = 0; k < 12; k++) { const u = (t * 0.8 + k * 0.137) % 1, x = (k < 6 ? 178 : 248) + (h(k, 1, 784) - 0.5) * 22 - u * 6, y = 50 + u * u * 98; f_astilla(R, x, y, 1.6 + h(k, 2, 784) * 3, (h(k, 3, 784) + u * 4) % 1, { sombra: false }); } f_polvo(R, 180, 148, (t * 0.8) % 1, 10, C.piedraL); f_polvo(R, 250, 150, (t * 0.8 + 0.5) % 1, 9, C.piedraL);
  
  // el sillar que baja con la cuerda, el que lo recibe abajo y la paloma que va y viene
  { const u = (t * 0.2) % 1, d = u < 0.7 ? f_sv(0, 0.7, u) : 1 - f_sv(0.72, 1, u), L = 6 + d * 72, x = Math.round(206 + Math.sin(t * 1.5) * (1 + d * 1.5)); R.linea(206, 47, x, 48 + L, C.maderaS); R.linea(207, 47, x + 1, 48 + L, C.papiroS); if (u < 0.7) { R.linea(x, 48 + L - 4, x - 7, 49 + L, C.papiroS); R.linea(x, 48 + L - 4, x + 7, 49 + L, C.papiroS); f_bloque(R, x - 8, 60 + L, 15, 10, { d: 4, sem: 15, sombra: false }); } else { R.rect(x - 1, 48 + L, x + 2, 50 + L, F_MAD[2]); } f_gente(R, 190, 151, t, 21, { k: 53, dir: 1, tun: C.ocre, carga: 'palo' }); if (u > 0.68 && u < 0.8) f_polvo(R, 206, 146, (u - 0.68) / 0.12, 10, C.piedraL); }
  { const w = (t * 0.17) % 1, an = w * Math.PI * 2, x = 112 + Math.cos(an) * 30, y = 40 + Math.sin(an) * 15, al = Math.sin(t * 16) * 3, d = Math.sin(an) > 0 ? -1 : 1, c = hex('#e8e4dc'), s = hex('#9aa0b4'); for (let i = -4; i <= 4; i++) { R.pset(Math.round(x + i), Math.round(y), c); if (Math.abs(i) < 3) R.pset(Math.round(x + i), Math.round(y) + 1, s); } R.pset(Math.round(x + d * 5), Math.round(y) - 1, c); R.pset(Math.round(x + d * 6), Math.round(y), C.ocre); for (let i = 0; i < 6; i++) { f_ps(R, x - d * i * 0.4 - 1, y - al * i / 3, i < 4 ? c : s); f_ps(R, x - d * i * 0.4 + 1, y - al * i / 3, s); } }
  { const u = (t * 0.22) % 1, q = u < 0.4 ? 0 : u < 0.5 ? (u - 0.4) * 10 : u < 0.9 ? 1 : 1 - (u - 0.9) * 10, x = 282, y = Math.round(lerp(114, 90, q)), L = hex('#4a6a3a'); for (let j = -3; j <= 3; j++) { R.pset(x, y + j, L); R.pset(x + 1, y + j, hex('#7a9a4a')); } for (let j = 0; j < 6; j++) R.pset(x + Math.round(Math.sin(j * 0.8 + t * 6)), y + (u >= 0.9 ? -4 - j : 4 + j), L); for (const j of [-2, 2]) { R.pset(x - 1, y + j, L); R.pset(x + 2, y + j, L); } }
  for (const [x, y, n, a] of [[96, 158, 6, 9], [28, 160, 5, 7], [152, 168, 6, 8], [214, 152, 5, 8], [288, 172, 7, 10], [60, 172, 5, 7], [240, 176, 6, 8]]) f_mata(R, x, y, t, n, a);
  return { suelo: 160, nariz: [100, 136, 136, 168], cara: [48, 70], coloso: [0, 30, 104, 150], esquina: [146, 76], cornisa: 46, horizonte: 110, libre: [[142, 300]] };
}

function f_esquinaD(R, t) { f_mata(R, 306, 181, t, 8, 15); f_mata(R, 12, 181, t, 7, 13); f_astilla(R, 292, 181, 15, 0.4); f_astilla(R, 34, 181, 12, 0.7); }

const F_MOS = { mostr: [108, 134, 222, 154], fondo: 126 };

// f_toldo: el toldo de rayas con sus ondas y su sombra: de x0 a x1, y0 arriba y y1 abajo
function f_toldo(R, x0, x1, y0, y1, t) { const A = hex('#c8503a'), B = hex('#f0e2c4'); for (let x = x0; x <= x1; x++) { const n = Math.floor((x - x0) / 13), c = n & 1 ? B : A, w = Math.sin(t * 1.9 + x * 0.05) * 1.5 + Math.sin(t * 3.1 + x * 0.11) * 0.7, u = ((x - x0) % 13) / 13, yb = y1 + w; for (let y = y0; y <= Math.round(yb); y++) { const f = (y - y0) / (y1 - y0); let v = 0.06 + Math.sin(x * 0.12 + t * 1.2 + f * 2) * 0.09 - f * 0.12; R.pset(x, y, v > 0.02 ? z_mez(c, C.piedraL, Math.min(0.4, v * 2 + ((x + y) & 1) * 0.06)) : z_mez(c, f_K, Math.min(0.4, -v * 2 + ((x + y) & 1) * 0.08))); }
  const on = Math.round(6 + Math.sqrt(Math.max(0, 1 - (u * 2 - 1) ** 2)) * 5); for (let j = 1; j <= on; j++) R.pset(x, Math.round(yb) + j, j === 1 ? z_mez(c, f_K, 0.45) : j === on ? z_mez(c, f_K, 0.5) : j < 4 ? z_mez(c, f_K, 0.12) : c); R.pset(x, Math.round(yb) + on + 1, f_K); R.pset(x, y0 - 1, z_mez(A, f_K, 0.6)); } }

// los géneros de la tienda: capiteles, tambores, bloques, trozos de estatua y lo que cuelga
function f_capitel(R, cx, y, r, o = {}) { const al = Math.round(r * 1.7), K = hex('#4a3a30'); for (let j = 0; j <= al; j++) { const q = j / al, rr = j < 2 ? r * 1.05 : r * (1 - Math.pow(q, 0.6) * 0.45); for (let x = -Math.round(rr); x <= rr; x++) { const u = x / rr; let c = f_ram(F_PIE, 0.84 - (u + 0.4) * 0.34 + (j === 0 ? 0.1 : j === 2 ? -0.25 : 0), cx + x, y - al + j, 0.7); const l = Math.sin(Math.asin(Math.max(-1, Math.min(1, u))) * 7 + 0.5); if (j > 2 && Math.abs(l) > 0.45) c = z_mez(c, l > 0 ? (o.col ?? C.turquesa) : C.ocre, 0.55); R.pset(cx + x, y - al + j, c); } R.pset(cx - Math.round(rr) - 1, y - al + j, K); R.pset(cx + Math.round(rr) + 1, y - al + j, K); } for (let x = -r; x <= r; x++) { R.pset(cx + x, y - al - 1, K); } for (let x = -Math.round(r * 0.6); x <= r * 0.6; x++) R.pset(cx + x, y + 1, K); }

function f_mostrador(R, t, o) {
  R.copiar(f_fijo(R, 'mos-cielo', () => f_aire(R, 104, 'dia')));
  f_nubes(R, t, [[160, 84, 40, 2.4, 41], [290, 66, 46, 2, 42], [210, 74, 30, 4, 43]]); f_aves(R, t, [[250, 78, 8, 1]]);
  f_sobre(R, f_fijo(R, 'mos-lejos', () => { f_lejos(R, 102, 112); f_suelo(R, 110, 179, { ast: 0 });
    // por la abertura del fondo: el laberinto a medio quitar
    const nie = (c) => z_mez(c, C.cielo2, 0.3), P = F_PIE.map(nie); f_panio(R, 146, 84, 214, 116, { hil: 6, lar: 12, luz: 0.7, sem: 51, cs: P, falta: (i, j) => j < 4 - Math.floor(f_vn(i * 0.8, 4, 790) * 6) }); for (const [x, y, r] of [[156, 76, 0], [170, 92, 1], [184, 70, 0], [198, 96, 1]]) f_columna(R, x, y, 118, 4, { cs: P, tn: nie, rota: !!r, sem: x });
    f_panio(R, 270, 92, 319, 122, { hil: 7, lar: 14, luz: 0.7, sem: 52, cs: P, falta: (i, j) => j < 4 - Math.floor(f_vn(i * 0.8, 7, 790) * 6) }); f_columna(R, 312, 74, 124, 6, { cs: P, tn: nie, sem: 5 }); }));
  { const nie = (c) => z_mez(c, C.cielo2, 0.24); for (const [x, y, k, a] of [[163, 118, 1, 'pica'], [191, 119, 2, 'pica']]) f_gente(R, x, y, t, 12, { k, pica: true, dir: k & 1 ? 1 : -1, tn: nie, tk: 'n' }); f_gente(R, 146 + ((t * 7) % 60), 121, t, 13, { k: 9, anda: true, carga: 'cesta', tn: nie, tk: 'n' }); f_polvo(R, 168, 116, (t * 0.8) % 1, 7, C.piedraL); }
  f_palmera(R, 300, 128, 46, t, { s: 0.7, sem: 3 }); f_grua(R, 296, 146, 78, 20, t, { lado: -1, carga: 'bloque' }); f_burro(R, 300, 152, t, { s: 0.9, dir: -1, carga: 'vacio', k: 2 });
  f_sobre(R, f_fijo(R, 'mos-fijo', () => {
    const S = F_MOS, hueco = (x, y) => x >= 152 && x <= 206 && y >= 58 && y < 124;
    // la pared del fondo: sillares del laberinto a la sombra del toldo, con sus relieves (uno, cabeza abajo)
    f_panio(R, 18, 34, 266, S.fondo, { hil: 11, lar: 24, luz: 0.42, sem: 53, falta: (i, j, x, y) => hueco(x, y) }); for (let y = 34; y < 60; y++) for (let x = 18; x <= 266; x++) if (!hueco(x, y) && (y < 50 || ((x + y) & 1))) f_ps(R, x, y, hex('#3a2838'), 0.34 - (y - 34) * 0.008);
    for (let y = 56; y < 124; y++) { for (let i = 0; i < 3; i++) { R.pset(149 + i, y, F_MAD[[1, 4, 2][i]]); R.pset(207 + i, y, F_MAD[[4, 3, 1][i]]); } } for (let x = 147; x <= 211; x++) for (let j = 0; j < 4; j++) R.pset(x, 54 + j, F_MAD[[5, 3, 3, 1][j]]);
    // las baldas: dos estantes de tres pisos, con los géneros del más chico al más grande
    for (const [x0, x1] of [[96, 146], [214, 262]]) for (const y of [70, 94, 119]) { for (let x = x0; x <= x1; x++) { R.pset(x, y, F_PIE[5]); R.pset(x, y + 1, F_PIE[4]); R.pset(x, y + 2, F_PIE[1]); if (y < 119) for (let j = 3; j < 6; j++) if ((x + j) & 1) f_ps(R, x, y + j, f_K, 0.4); } for (const x of [x0 + 2, x1 - 5]) if (y < 119) for (let j = 3; j < 8; j++) R.rect(x + (j > 5 ? 1 : 0), y + j, x + 3, y + j, F_PIE[j & 1 ? 2 : 3]); }
    f_capitel(R, 101, 69, 4, { col: C.turquesa }); f_capitel(R, 115, 69, 6, { col: C.rojoE }); f_capitel(R, 134, 69, 9, { col: C.turquesa });
    for (const [x, y, w, a, p, c] of [[98, 93, 7, 6, '', 0], [111, 93, 10, 9, '', 0], [128, 93, 14, 13, 'jarra', C.rojoE]]) f_bloque(R, x, y, w, a, { d: 3, pic: p || null, col: c || 0, sem: x, sombra: false, k: hex('#4a3a30') });
    for (const [x, a, r] of [[100, 9, 3], [111, 13, 4], [124, 16, 5], [139, 19, 5]]) { f_columna(R, x, 118 - a, 118, r, { rota: true, sem: x, k: hex('#4a3a30') }); for (let i = -r + 1; i < r; i++) R.pset(x + i, 118 - a + 2, F_PIE[6]); }
    // el estante de la derecha: un gatito de piedra, un escarabajo, una mano de estatua, losas de pie
    { const c = (x, y) => f_ram(F_DOR, 0.85 - ((x - 216) % 14) / 22, x, y, 0.7), K = hex('#4a3424'), g = (F, x, y) => F.forEach((f, j) => [...f].forEach((q, i) => { if (q === 'k') R.pset(x + i, y - F.length + 1 + j, K); else if (q === '#') R.pset(x + i, y - F.length + 1 + j, c(x + i, y + j)); else if (q === 't') R.pset(x + i, y - F.length + 1 + j, C.turquesa); }));
      g(['.k...k....', '.#k.k#....', '.#####....', 'k#k#k#k...', '.#####k...', '..ttt#k...', '..#####k..', '..######k.', '..#k#####k', '..#k#####k', '..#k#####k', '.##k######', 'k##k#####k'], 217, 69); g(['...kkkkk...', '.kk##t##kk.', 'k###ttt###k', 'k####t####k', 'k##kk#kk##k', 'k####k####k', '.k###k###k.', '..kkkkkkk..'], 231, 69); g(['.kk.kk......', 'k##k##k.....', 'k##k##kkk...', 'k##k##k##k..', 'k##k##k##k..', 'k########k..', 'k#########kk', 'k##########k', '.k########k.', '.k#######k..', '..k#####k...', '..kkkkkkk...'], 247, 69); }
    for (const [x, y, w, a, p, c] of [[216, 93, 8, 16, 'loto', C.turquesa], [230, 93, 11, 18, 'dama', C.lapis], [246, 93, 12, 19, 'rey', C.rojoE]]) f_bloque(R, x, y, w, a, { d: 2, pic: p, col: c, sem: x, sombra: false, k: hex('#4a3a30') });
    for (const [x, y, w, a] of [[215, 118, 20, 5], [217, 112, 18, 5], [220, 106, 14, 5]]) f_bloque(R, x, y, w, a, { d: 2, sem: x + y, sombra: false, k: hex('#4a3a30') }); f_tumbada(R, 244, 118, 14, 7, { sombra: false, pinta: true, sem: 31 });
    // el suelo de la tienda: losas y tierra, con astillas y las franjas de sol
    for (let y = S.fondo; y < 180; y++) for (let x = 10; x < 276; x++) { const f = (y - S.fondo) / 54, xx = (x - 143) / (0.62 + f * 0.6), j = Math.floor(Math.sqrt(f) * 6), i = Math.floor((xx + (j & 1) * 11) / 22), bj = Math.abs(Math.sqrt(f) * 6 - j) < 0.09, bi = Math.abs(((xx + (j & 1) * 11) / 22) - i) < 0.04; if ((x < 22 || x > 262) && f_vn(x / 4, y / 4, 791) > (x < 22 ? (x - 10) / 12 : (276 - x) / 14)) continue; let v = 0.52 + (h(i, j, 792) - 0.5) * 0.14 + (f_vn(x / 8, y / 4, 793) - 0.5) * 0.22 + (y > 160 ? 0.24 : 0); if (bj || bi) v -= 0.22; R.pset(x, y, f_ram(F_PIE.map((c, n) => z_mez(c, F_ARE[Math.min(6, n + 1)], 0.42)), v, x, y, 0.8)); }
    for (let x = 18; x < 268; x++) for (let j = 0; j < 4; j++) if (((x + j) & 1) || j < 2) f_ps(R, x, S.fondo + j, f_K, 0.3);
    for (let x = 14; x < 272; x++) { const yy = 160 + Math.sin(x * 0.12) * 1.6; for (let j = -1; j < 1; j++) f_ps(R, x, yy + j, C.piedraL, 0.35); }
    f_astillas(R, 128, 180, 90, 54, { deja: (x, y) => y > 158 && y < 166 && x < 110 });
    // los postes del toldo, las losas amontonadas, el rollo de cuerda y la cesta de cuñas
    for (const x of [14, 268]) { for (let y = 26; y < 158; y++) for (let i = 0; i < 5; i++) R.pset(x + i, y, i === 0 ? f_K : i === 4 ? f_K : F_MAD[[0, 5, 3, 1][i] + ((y % 17 === 0) ? -1 : 0)] ?? F_MAD[0]); f_sombra(R, x + 3, 158, 6, 1); R.rect(x - 1, 155, x + 5, 158, F_PIE[2]); R.rect(x - 1, 155, x + 5, 155, F_PIE[5]); }
    for (const [x, y, w] of [[230, 160, 34], [232, 154, 30], [235, 148, 26]]) f_bloque(R, x, y, w, 5, { d: 5, sem: y, sombra: y === 160 }); f_sombra(R, 36, 157, 14, 2); for (let k = 0; k < 4; k++) for (let a = 0; a < 44; a++) { const q = a / 44 * Math.PI * 2, X = 36 + Math.cos(q) * (11 - k * 0.4), Y = 153 - k * 3 + Math.sin(q) * 3.6; R.pset(Math.round(X), Math.round(Y), (a + k) % 3 ? C.papiro : C.papiroS); R.pset(Math.round(X), Math.round(Y) + 1, F_MAD[2]); }
  }));
  // lo que cuelga: tres losas y las herramientas, que se mecen con el aire
  R.linea(20, 40, 94, 40, F_MAD[1]); R.linea(20, 41, 94, 41, F_MAD[4]); R.linea(20, 42, 94, 42, F_MAD[2]);
  const cuelga = (x, L, f, k) => { const a = Math.sin(t * 1.25 + k * 1.1) * 0.045 + Math.sin(t * 0.6 + k) * 0.03, X = Math.round(x + a * L), Y = 42 + L; R.linea(x, 43, X, Y, C.papiroS); f(X, Y); };
  [[30, 12, 12, 17, 'ibis', C.rojoE], [51, 10, 15, 22, 'dama', C.turquesa], [74, 8, 19, 28, 'rey', C.lapis]].forEach(([x, L, w, al, p, c], k) => cuelga(x, L, (X, Y) => { for (let j = 0; j < al; j++) for (let i = 0; i < 2; i++) f_ps(R, X + (w >> 1) + 2 + i, Y + 3 + j, f_K, 0.35); f_bloque(R, X - (w >> 1), Y + al, w, al, { d: 1, sem: k + 60, sombra: false, pic: p, col: c, k: hex('#4a3a30') }); R.rect(X - 1, Y + 1, X + 1, Y + 2, f_K); R.linea(X, Y - 3, X - 3, Y, C.papiro); R.linea(X, Y - 3, X + 3, Y, C.papiro); }, k));
  R.linea(22, 98, 92, 98, F_MAD[1]); R.linea(22, 99, 92, 99, F_MAD[4]);
  const util = [(X, Y) => { R.rect(X - 1, Y, X, Y + 13, F_MAD[4]); R.rect(X, Y, X, Y + 13, F_MAD[2]); R.rect(X - 5, Y + 11, X + 4, Y + 17, f_K); R.rect(X - 4, Y + 12, X + 3, Y + 16, F_MAD[3]); R.rect(X - 4, Y + 12, X + 3, Y + 12, F_MAD[5]); }, (X, Y) => { for (let j = 0; j < 16; j++) R.rect(X - (j > 10 ? 1 : 1), Y + j, X + 1 - (j > 13 ? 1 : 0), Y + j, j < 4 ? C.oroL : j % 6 === 0 ? C.oroS : C.oro); R.rect(X + 2, Y, X + 2, Y + 13, f_K); }, (X, Y) => { R.linea(X, Y, X - 7, Y + 13, F_MAD[4]); R.linea(X, Y, X + 7, Y + 13, F_MAD[4]); R.linea(X - 5, Y + 9, X + 5, Y + 9, F_MAD[5]); R.linea(X, Y + 1, X, Y + 12, C.papiro); R.rect(X - 1, Y + 12, X + 1, Y + 14, C.astillaS); }, (X, Y) => { R.disco(X, Y + 7, 7, f_K); R.disco(X, Y + 7, 6, C.papiroS); R.disco(X, Y + 7, 4.5, C.papiro); R.disco(X, Y + 7, 3, F_PIE[1]); for (let k = 0; k < 8; k++) R.pset(Math.round(X + Math.cos(k * 0.8) * 5), Math.round(Y + 7 + Math.sin(k * 0.8) * 5), F_MAD[2]); }];
  [30, 44, 60, 80].forEach((x, k) => { const a = Math.round(Math.sin(t * 1.6 + k * 1.7) * 0.9); util[k](x + a, 101); R.pset(x, 100, C.papiro); });
  // el gato de la tienda, en la balda de en medio, que mueve la cola
  { const x = 178, y = 53; const K = hex('#3a2a24'), c = hex('#c88444'), cS = hex('#8e5628'), co = Math.sin(t * 1.4) * 3; for (let i = -7; i <= 7; i++) { const a = Math.round(Math.sqrt(1 - (i / 7.6) ** 2) * 5); for (let j = 0; j <= a; j++) R.pset(x + i, y - j, j === a ? K : i % 4 === 0 ? cS : c); } for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) if (!((j === 0) && (i === 2 || i === 3))) R.pset(x - 12 + i, y - 6 + j, j === 5 || i === 0 ? K : c); const g = Math.sin(t * 0.7) > 0.8; R.pset(x - 10, y - 3, g ? K : C.verdeL); R.pset(x - 8, y - 3, g ? K : C.verdeL); for (let j = 0; j < 9; j++) R.pset(Math.round(x + 8 + Math.sin(j * 0.35) * 2 + (j / 9) * co * 0.4), y + j - 1, j > 6 ? cS : c); }
  // la luz que cuela el toldo, con sus motas
  for (let k = 0; k < 3; k++) { const x0 = 60 + k * 74 + Math.sin(t * 0.4 + k) * 2; for (let y = 48; y < 150; y++) { const x = x0 + (y - 48) * 0.36; for (let i = 0; i < 9; i++) if (((Math.round(x) + i + y) % 3) === 0) f_ps(R, x + i, y, C.fuegoL, 0.16); } } for (let k = 0; k < 16; k++) { const u = (h(k, 1, 794) + t * 0.03) % 1, x = 60 + h(k, 2, 794) * 190 + Math.sin(t * 0.8 + k) * 5; if (Math.sin(t * 2 + k * 1.9) > 0) f_ps(R, x, 60 + u * 80, C.fuegoL, 0.8); }
  f_toldo(R, 8, 276, 20, 32, t);
  return { suelo: 162, cantero: { x: 172, suelo: 131 }, clientes: [{ x: 84, suelo: 162, dir: 1 }, { x: 52, suelo: 164, dir: 1 }], mostrador: F_MOS.mostr, encimera: 131, bloque: [146, 131], libre: [[40, 100], [224, 228]] };
}

// el mostrador: un sillar del laberinto con su cenefa de cocodrilos; encima, el muestrario, la cuerda y el mazo; o.bloque: el sillar que se vende
function f_mostradorD(R, t, o) {
  f_sobre(R, f_fijo(R, 'mos-del', () => { const [x0, y0, x1, y1] = F_MOS.mostr; f_bloque(R, x0, y1, x1 - x0 - 8, y1 - y0, { d: 8, sem: 97, k: f_K, sombra: false });
    for (let x = x0 + 3; x < x1 - 10; x++) for (const y of [y0 + 3, y1 - 2]) { f_ps(R, x, y, F_PIE[2], 0.9); if (f_vn(x / 4, y, 795) > 0.3) f_ps(R, x, y + (y < 140 ? 1 : -1), Math.floor(x / 5) & 1 ? C.rojoE : C.ocre, 0.5); } for (const [dx, k, c, d] of [[7, 'coco', C.turquesa, 1], [32, 'loto', C.rojoE, 1], [45, 'ojo', C.lapis, 1], [62, 'loto', C.rojoE, 1], [74, 'coco', C.turquesa, -1]]) f_relieve(R, x0 + dx, 145 - (F_PIC[k].length >> 1), k, c, 1, { gasta: 0.12, dir: d }); for (let j = 0; j < 6; j++) for (let i = 0; i < 6 - j; i++) R.buf[(y0 + j) * 320 + x0 + i] = F_PIE[2 + ((i + j) & 1)];
    // lo de encima: el muestrario de piedrecitas, el rollo de cuerda y el mazo
    f_bloque(R, 196, 131, 7, 6, { d: 2, sem: 3, k: f_K }); f_bloque(R, 206, 131, 5, 4, { d: 2, sem: 4, k: f_K }); f_bloque(R, 201, 125, 5, 4, { d: 2, sem: 6, k: f_K, sombra: false }); for (let a = 0; a < 40; a++) for (let k = 0; k < 2; k++) { const q = a / 40 * Math.PI * 2; R.pset(Math.round(130 + Math.cos(q) * 6), Math.round(130 - k * 2 + Math.sin(q) * 2), (a + k) % 3 ? C.papiro : F_MAD[2]); } }));
  if (o.bloque) { const u = f_cl(o.bloque.cuerda ?? 0), g = f_cl(o.bloque.golpe ?? 0), x = Math.round(o.bloque.x ?? 146), y = 131 - (g > 0 && g < 1 && Math.sin(g * Math.PI * 4) > 0.6 ? 1 : 0); f_bloque(R, x, y, 17, 13, { d: 5, sem: 55, k: f_K, pic: 'escara', col: C.turquesa });
    const cu = (n, f) => { const v = f_cl(u * 4 - n); if (v > 0) f(v); }, S = (X, Y) => { R.pset(X, Y, C.papiro); R.pset(X + 1, Y, F_MAD[2]); }; cu(0, (v) => { for (let j = 0; j <= 13 * v; j++) S(x + 5, y - 13 + j); for (let j = 1; j <= 5 * v; j++) S(x + 5 + j, y - 13 - j); }); cu(1, (v) => { for (let j = 0; j <= 13 * v; j++) S(x + 12, y - 13 + j); for (let j = 1; j <= 5 * v; j++) S(x + 12 + j, y - 13 - j); }); cu(2, (v) => { for (let i = 0; i <= 17 * v; i++) { R.pset(x + i, y - 6, C.papiro); R.pset(x + i, y - 5, F_MAD[2]); } }); cu(3, (v) => { for (const d of [-1, 1]) for (let i = 0; i < 6 * v; i++) { R.pset(x + 11 + d * i, y - 17 - Math.round(Math.sin(i / 6 * Math.PI) * 3), C.papiro); R.pset(x + 11 + d * i, y - 16 - Math.round(Math.sin(i / 6 * Math.PI) * 3), F_MAD[2]); } });
    if (g > 0 && g < 1) for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2, r = 4 + g * 7; f_ps(R, x + 2 + Math.cos(a) * r, y - 11 + Math.sin(a) * r, C.fuegoL); } }
  f_cestaCunas(R, 186, 166);
}

// f_cestaCunas: la cesta de cuñas y cinceles del primer término
function f_cestaCunas(R, x, y) { const g = f_pieza('cestaC', 26, 24, (g) => { for (const [a, b, c] of [[7, 2, C.oro], [11, 0, F_MAD[4]], [15, 3, C.oro], [19, 1, F_MAD[4]]]) g.l(a, b + 1, a - 1 + (a > 12 ? 2 : 0), 12, 2.2, c); for (let j = 0; j < 12; j++) for (let i = 0; i < 20 - Math.abs(j - 3) * 0.6; i++) g.p(3 + i + Math.abs(j - 3) * 0.3, 10 + j, (Math.floor(i / 2) + Math.floor(j / 2)) & 1 ? C.maderaL : C.madera); g.r(2, 9, 23, 10, C.papiroS); }); f_sombra(R, x + 13, y, 12, 1); f_pega(R, g, x, y - 22); }

// f_sigMini(R, q, k): el edificio de los siglos con lo que queda q, reducido a la mitad por medias (para verlo lejos); k, su nombre en la reserva; devuelve un búfer con la esquina en (0, 0) y 160 × 74
const f_MINI = new Map();

function f_sigMini(R, q) {
  const kk = Math.round(q * 100); if (f_MINI.has(kk)) return f_MINI.get(kk);
  const D = f_sigCapas(R), g = new Uint32Array(320 * 180), out = new Uint32Array(160 * 74);
  for (let i = 20 * 320; i < 126 * 320; i++) { const c = q > D.uP[i] ? D.blanca[i] : D.adobe[i]; if (c) g[i] = c; } for (const c of D.capas) for (let i = 70 * 320; i < 141 * 320; i++) if (c.b[i] && c.u[i] <= q) g[i] = c.b[i - 320] && c.u[i - 320] > q ? C.piedraL : c.b[i];
  for (let y = 0; y < 60; y++) for (let x = 0; x < 160; x++) { let r = 0, v = 0, b = 0, n = 0; for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const c = g[(22 + y * 2 + j) * 320 + x * 2 + i]; if (c) { r += c & 255; v += (c >> 8) & 255; b += (c >> 16) & 255; n++; } } if (n > 1) out[y * 160 + x] = (0xff000000 | (Math.round(b / n) << 16) | (Math.round(v / n) << 8) | Math.round(r / n)) >>> 0; }
  f_MINI.set(kk, out); return out;
}

// f_miniTop: lo más alto que queda del edificio reducido en su columna x
const f_miniTop = (R, x, q) => Math.round((f_sigTop(f_sigCapas(R), x * 2, q) - 22) / 2) - 1;

const f_ponMini = (R, m, x0, y0, tn) => { for (let y = 0; y < 60; y++) for (let x = 0; x < 160; x++) { const c = m[y * 160 + x]; if (c) R.pset(x0 + x, y0 + y, tn(c)); } };

// el camino de la fila, de cerca a lejos: [x, escala]; el suelo de cada escala s es 70 + 92 s (el horizonte, en y 70)
const F_FIL = [[-60, 0.78], [30, 0.72], [130, 0.64], [222, 0.555], [276, 0.47], [262, 0.395], [186, 0.33], [120, 0.275], [84, 0.225], [76, 0.18]], f_filY = (s) => 70 + 92 * s;

let f_filP = null;

function f_filCamino() {   // la curva suavizada, con su largo medido en «pasos» (a escala 1)
  if (f_filP) return f_filP; const P = []; let L = 0; const q = (a, b, c, d, u) => 0.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u * u * u), n = F_FIL.length;
  for (let i = 0; i < n - 1; i++) for (let k = 0; k < 40; k++) { const p = [i - 1, i, i + 1, i + 2].map((j) => F_FIL[Math.max(0, Math.min(n - 1, j))]), u = k / 40, x = q(p[0][0], p[1][0], p[2][0], p[3][0], u), s = q(p[0][1], p[1][1], p[2][1], p[3][1], u), y = f_filY(s), a = P[P.length - 1]; if (a) L += Math.hypot(x - a.x, (y - a.y) * 2.2) / ((s + a.s) / 2); P.push({ x, y, s, L }); }
  return (f_filP = P);
}

const f_filEn = (P, L) => { let a = 0, b = P.length - 1; if (L <= 0 || L >= P[b].L) return null; while (b - a > 1) { const m = (a + b) >> 1; if (P[m].L < L) a = m; else b = m; } const u = (L - P[a].L) / Math.max(1e-6, P[b].L - P[a].L); return { x: lerp(P[a].x, P[b].x, u), y: lerp(P[a].y, P[b].y, u), s: lerp(P[a].s, P[b].s, u), dir: P[b].x >= P[a].x ? 1 : -1 }; };

function f_filaG(R, t, o) {
  R.copiar(f_fijo(R, 'fil-cielo', () => f_aire(R, 80, 'dia'))); f_cirros(R, t, 16, 'dia', 7); f_nubes(R, t, [[20, 40, 70, 2.2, 51], [170, 30, 50, 3.4, 52], [262, 60, 84, 1.3, 53], [110, 58, 36, 4.6, 54]]); f_aves(R, t, [[190, 40, -9, 1], [200, 44, -9, 2], [212, 41, -9, 3]]); f_milano(R, t * 0.8, 236, 34, 22);
  const P = f_filCamino();
  f_sobre(R, f_fijo(R, 'fil-fijo', () => {
    f_lejos(R, 74, 84, { palmas: 34 });
    f_suelo(R, 82, 179, { ast: 0 });
    // el canal y los sembrados de la derecha
    for (let x = 176; x < 320; x++) { const a = 83 + (320 - x) * 0.018, b = a + 3 + (x - 176) * 0.035; for (let y = Math.round(a); y <= b; y++) R.pset(x, y, f_ram([C.verdeS, C.verde, C.verdeL], f_vn(x / 4, y * 1.2, 800) + ((y & 1) ? 0.15 : -0.1), x, y, 0.8)); }
    // el camino pisado: más claro, con roderas y piedras en las orillas
    for (const p of P) { const w = 9 * p.s, wx = 26 * p.s; for (let j = -w; j <= w; j++) for (let i = -wx; i <= wx; i++) { if ((i / wx) ** 2 + (j / w) ** 2 > 1) continue; const X = Math.round(p.x + i), Y = Math.round(p.y + j); if (X < 0 || X > 319 || Y > 179 || Y < 80) continue; const v = 0.86 + (f_vn(X / (10 * p.s + 2), Y / (3 * p.s + 1), 801) - 0.5) * 0.3 - (Math.abs(Math.abs(j / w) - 0.42) < 0.09 ? 0.16 : 0) - (Math.abs(j / w) > 0.9 ? 0.14 : 0); R.pset(X, Y, f_ram(F_ARE, v, X, Y, 0.8)); } }
    f_ponMini(R, f_sigMini(R, 0.72), 6, 28, (c) => z_mez(c, C.cielo2, 0.12)); for (let x = 16; x < 156; x++) for (let j = 0; j < 3; j++) if (((x + j) & 1) || !j) f_ps(R, x, 88 + j, f_K, 0.25);
    f_astillas(R, 90, 180, 150, 61, { deja: (x, y) => P.some((p) => Math.abs(p.y - y) < 7 * p.s && Math.abs(p.x - x) < 24 * p.s) || (y > 156 && y < 166) });
    for (const [x, y, w, a, k, p] of [[150, 100, 7, 4, 1], [196, 108, 9, 5, 2], [214, 141, 18, 10, 3, 'ojo'], [238, 146, 14, 8, 4], [288, 136, 16, 9, 5], [14, 112, 12, 6, 6], [40, 109, 9, 5, 7]]) f_bloque(R, x, y, w, a, { sem: k, pic: p, col: C.turquesa }); f_tumbada(R, 60, 118, 30, 6, { pinta: true, sem: 4 });
    // las sombrillas de los que esperan sentados
    for (const [x, y, s, c] of [[176, 112, 0.5, C.rojoE], [118, 104, 0.4, C.lapis]]) { const w = 26 * s, al = 30 * s; for (const d of [-1, 1]) R.linea(x + d * w * 0.8, y, x + d * w * 0.8, y - al, F_MAD[2]); for (let i = -w; i <= w; i++) for (let j = 0; j < 7 * s; j++) R.pset(Math.round(x + i), Math.round(y - al - 3 * s + j + Math.abs(i) / w * 3 * s), Math.floor((i + w) / (5 * s)) & 1 ? C.piedraL : c); for (let i = -w; i <= w * 1.2; i++) for (let j = 0; j < 3; j++) if ((Math.round(i) + j) & 1) f_ps(R, x + i + 3, y + j - 1, f_K, 0.35); }
  }));
  // el laberinto con vida: los que pican, el polvo y la grúa chiquita
  for (const [x, k] of [[34, 1], [58, 2], [86, 3], [122, 4], [138, 5]]) { const y = f_miniTop(R, x - 6, 0.72) + 28; f_gente(R, x, y, t, 5, { k, dir: 1 }); if (Math.sin(t * 5 + k * 2) > 0.3) R.pset(x + 2, y - 4, F_MAD[4]); f_polvo(R, x + 2, y, (t * 0.7 + k * 0.23) % 1, 4, C.piedraL); }
  // las carretas cargadas que se van por la derecha, chiquitas
  for (let k = 0; k < 6; k++) { const u = (t * 0.028 + k / 6) % 1, s = 0.2 + u * 0.14, x = 90 + u * 260; f_carreta(R, x, 88 + u * 7, t, { s: Math.round(s * 50) / 50, dir: 1, anda: true, carga: k & 1 ? 'columna' : 'bloques', k, col: k % 3, sombra: false }); }
  f_palmera(R, 246, 104, 26, t, { s: 0.42, sem: 5 }); f_palmera(R, 300, 128, 44, t, { s: 0.72, sem: 2 }); f_palmera(R, 312, 124, 36, t, { s: 0.6, sem: 8 }); f_palmera(R, 6, 110, 26, t, { s: 0.45, sem: 6 });
  for (const [x, y, s, k] of [[170, 112, 0.5, 1], [182, 112, 0.5, 2], [115, 104, 0.4, 3], [122, 104, 0.4, 4]]) f_gente(R, x, y, t, 25 * s * 0.8, { k: k + 60 });
  for (const [x, y, n, a] of [[226, 144, 5, 6], [284, 140, 5, 7], [20, 116, 4, 4], [92, 121, 4, 4], [306, 170, 6, 9]]) f_mata(R, x, y, t, n, a);
  // la fila: avanza a tirones, primero los de delante
  const pat = [['p', 24], ['b', 50], ['p', 30], ['p', 24], ['c', 118], ['p', 26], ['p', 24], ['b', 52], ['p', 26], ['m', 118], ['p', 24], ['p', 30], ['b', 52]], tot = pat.reduce((a, b) => a + b[1], 0), Lt = P[P.length - 1].L, E0 = []; let ac = 0;
  for (let n = 0; ac < Lt + tot; n++) { const [tp, lar] = pat[n % pat.length]; E0.push([tp, ac + lar / 2, n]); ac += lar; }
  const V = o.avanza ?? 0.42;
  const L = []; for (const [tp, L0, n] of E0) { const ta = t * V + 40 - (1 - f_cl(L0 / Lt)) * 1.7, e = Math.floor(ta), mv = f_sv(0, 0.62, ta - e), p = f_filEn(P, ((L0 + (e + mv) * 26) % ac) - 40); if (p) L.push(Object.assign(p, { n, tp, an: ta - e < 0.6 })); } L.sort((a, b) => a.y - b.y);
  for (const p of L) { const s = Math.max(0.16, Math.round(p.s * 40) / 40), k = p.n * 7 + 3; if (p.tp === 'p') f_gente(R, p.x, p.y, t, 25 * s, { k, dir: p.dir, anda: p.an, carga: k % 5 === 0 ? 'cantaro' : k % 5 === 2 ? 'palo' : '' }); else if (p.tp === 'b') { f_burro(R, p.x, p.y, t, { s, dir: p.dir, anda: p.an, carga: 'vacio', k }); f_gente(R, p.x - p.dir * 16 * s, p.y + 2 * s, t, 25 * s, { k: k + 1, dir: p.dir, anda: p.an }); } else f_carreta(R, p.x - p.dir * 14 * s, p.y, t, { s, dir: p.dir, anda: p.an, carga: 'vacia', k, col: p.n % 3, guia: true }); }
  // el que ya va de vuelta con lo suyo, más cerca
  { const x = 350 - ((t * 15 + (o.vuelta ?? 60)) % 470); f_burro(R, x, 149, t, { s: 0.85, dir: -1, anda: true, carga: 'bloques', k: 9 }); f_gente(R, x + 20, 151, t, 21, { k: 71, dir: -1, anda: true, carga: 'cesta' }); }
  return { suelo: 162, horizonte: 70, edificio: [16, 50, 156, 88], camino: F_FIL.map(([x, s]) => [x, Math.round(f_filY(s)), s]), sitios: [70, 130, 200], libre: [[16, 300]] };
}

function f_filaGD(R, t) { for (const [x, y, s, k] of [[10, 181, 14, 0.4], [30, 181, 9, 0.7], [286, 181, 16, 0.5], [304, 181, 11, 0.2]]) f_astilla(R, x, y, s, k); f_mata(R, 268, 181, t, 7, 12); f_mata(R, 48, 181, t, 6, 9); }

const F_CAR = { eje: [156, 151], r: 8, mango: 46, rampa: [[196, 158], [319, 88]] };

// f_carretilla: con el eje en el centro de la rueda; a, el ángulo del balancín (0, en reposo; 0,62, el morro en el suelo)
function f_carretillaG(a) { const [ex, ey] = F_CAR.eje, ca = Math.cos(a), sa = Math.sin(a); return (u, v) => [ex + u * ca - v * sa, ey + u * sa + v * ca]; }

function f_carretilla(R, t, a) {
  const P = f_carretillaG(a), pol = (L, c) => R.poligono(L.map(([u, v]) => P(u, v)), c), lin = (u0, v0, u1, v1, g, cs) => { const [x0, y0] = P(u0, v0), [x1, y1] = P(u1, v1), n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5), nx = -(y1 - y0) / (n / 1.5), ny = (x1 - x0) / (n / 1.5); for (let k = 0; k <= n; k++) for (let q = -1; q <= g; q += 0.5) R.pset(Math.round(lerp(x0, x1, k / n) + nx * (q - g / 2)), Math.round(lerp(y0, y1, k / n) + ny * (q - g / 2)), q < 0 || q > g - 0.4 ? f_K : q < g * 0.5 ? cs[1] : cs[0]); };
  const [ex, ey] = F_CAR.eje, r = F_CAR.r; f_sombra(R, ex - 6, 160, 30, 2, 0.34);
  lin(-22, -4, -24, 8, 3, [F_MAD[1], F_MAD[3]]);   // la pata
  pol([[-27, -17], [19, -14], [17, -2], [-20, -2]], f_K); pol([[-25.5, -16], [17.8, -13], [16, -3], [-19, -3]], (x, y) => { const [ax, ay] = [x - ex, y - ey], v = -ax * Math.sin(a) + ay * Math.cos(a), u = ax * Math.cos(a) + ay * Math.sin(a); return v < -14 ? F_MAD[5] : Math.floor(v + 40) % 4 === 0 ? F_MAD[1] : Math.floor(u / 9 + 9) % 2 && Math.abs((u + 90) % 9) < 1 ? F_MAD[1] : v < -9 ? F_MAD[4] : F_MAD[3]; });
  lin(-46, -11, 20, -3, 3, [F_MAD[2], F_MAD[5]]); lin(-46, -11, -38, -10, 4, [F_MAD[0], F_MAD[2]]); for (const u of [-14, 6]) lin(u, -14, u + 1, -3, 2, [F_PIE[1], C.astillaS]);
  R.disco(ex + 0.5, ey + 0.5, r + 1, f_K); R.disco(ex + 0.5, ey + 0.5, r, F_MAD[4]); R.disco(ex + 0.5, ey + 0.5, r - 2.4, F_MAD[1]); for (let k = 0; k < 3; k++) { const q = a * 1.2 + k * Math.PI / 3; R.linea(ex - Math.cos(q) * (r - 2), ey - Math.sin(q) * (r - 2), ex + Math.cos(q) * (r - 2), ey + Math.sin(q) * (r - 2), F_MAD[5]); } R.disco(ex + 0.5, ey + 0.5, 2, f_K); R.pset(ex, ey, C.oro);
  return P(-44, -13).map(Math.round);
}

// f_rueda: la columna que baja: un tambor visto por la punta (r 14), con el fuste que se va hacia el fondo; gira
function f_rodada(R, cx, cy, g) {
  const r = 14, D = 26, dx = 0.82, dy = -0.5, K = hex('#4a3a30'); 
  for (let d = D; d >= 0; d -= 0.6) { const X = cx + d * dx, Y = cy + d * dy, b = d > D - 1.2; for (let q = 0; q < 110; q++) { const a = q / 110 * Math.PI * 2, x = X + Math.cos(a) * r, y = Y + Math.sin(a) * r, haz = Math.cos((a + g) * 12), n = Math.cos(a + 2.2); let v = 0.62 + n * 0.3 + haz * 0.1; if (b) { R.pset(Math.round(x), Math.round(y), K); continue; } let c = f_ram(F_PIE, v, Math.round(x), Math.round(y), 0.6); const bd = Math.floor((d - 8) / 2.4); if (bd >= 0 && bd < 4) c = z_mez(c, [C.rojoE, C.piedraL, C.turquesa, C.ocre][bd], 0.55); R.pset(Math.round(x), Math.round(y), c); } }
  for (const s of [1, -1]) { const m = Math.hypot(dx, dy), nx = dy / m * s, ny = -dx / m * s; for (let d = 0; d <= D; d += 0.5) R.pset(Math.round(cx + d * dx + nx * (r + 1)), Math.round(cy + d * dy + ny * (r + 1)), K); }
  for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i, j); if (d > r + 0.2) continue; const a = Math.atan2(j, i) + g; let v = 0.86 - j / r * 0.08 - i / r * 0.06 + (f_vn(Math.cos(a) * d / 3 + 9, Math.sin(a) * d / 3 + 9, 810) - 0.5) * 0.3; if (d > r - 3.4 && d < r - 2.2) v -= 0.24; if (d < r - 4 && (Math.abs(Math.sin(a * 1.5)) < 1.1 / Math.max(2, d))) v -= 0.3; if (d < 2) v -= 0.4; R.pset(Math.round(cx + i), Math.round(cy + j), d > r - 0.8 ? K : f_ram(F_PIE, v, Math.round(cx + i), Math.round(cy + j), 0.6)); }
}

const f_rampaY = (x) => lerp(F_CAR.rampa[0][1], F_CAR.rampa[1][1], (x - F_CAR.rampa[0][0]) / (F_CAR.rampa[1][0] - F_CAR.rampa[0][0]));

function f_filaC(R, t, o) {
  const u = f_cl(o.columna ?? 0), pal = f_cl(o.palanca ?? 0);
  R.copiar(f_fijo(R, 'fic-cielo', () => f_aire(R, 112, 'dia'))); f_cirros(R, t, 14, 'dia', 9); f_nubes(R, t, [[70, 44, 90, 2.4, 61], [196, 28, 56, 3.8, 62], [250, 70, 74, 1.5, 63], [10, 80, 50, 3, 64], [140, 92, 38, 5, 65]]); f_aves(R, t, [[120, 24, 12, 1], [130, 28, 12, 2], [138, 23, 12, 3], [60, 60, -8, 4]]);
  f_sobre(R, f_fijo(R, 'fic-fijo', () => {
    f_lejos(R, 106, 114, { palmas: 40 }); const m = f_sigMini(R, 0.55); f_suelo(R, 113, 179, { ast: 0 });
    // el edificio a medio quitar, a lo lejos por la izquierda y, detrás de la rampa, el muro de cerca
    f_ponMini(R, m, 26, 61, (c) => z_mez(c, C.cielo2, 0.2)); for (let x = 36; x < 176; x++) for (let j = 0; j < 3; j++) if (((x + j) & 1) || !j) f_ps(R, x, 121 + j, f_K, 0.22);
    const nie = (c) => z_mez(c, C.cielo2, 0.08); f_panio(R, 226, 52, 319, 150, { hil: 10, lar: 22, luz: 0.7, sem: 91, cs: F_PIE.map(nie), falta: (i, j, x) => j < (x < 240 ? 7 : x < 258 ? 5 : x < 278 ? 3 : x < 299 ? 1 : 0) }); for (const [x, y, k, c, d] of [[276, 58, 'rey', 0, 1], [300, 58, 'dama', 1, -1], [252, 96, 'loto', 2, 1]]) f_relieve(R, x, y, k, F_PIN[c], 2, { gasta: 0.35, dir: d });
    for (let k = 0; k < 26; k++) { const x = 244 + h(k, 1, 812) * 74, y = 62 + h(k, 2, 812) * 50; if (!R.pget(Math.round(x), Math.round(y))) continue; for (let i = 0; i < 4; i++) { f_ps(R, x + i, y + i * 1.3, F_PIE[2], 0.6); f_ps(R, x + i + 1, y + i * 1.3, C.piedraL, 0.6); } }
    // el camino de tierra pisada, las roderas y las astillas
    for (let y = 126; y < 180; y++) for (let x = 0; x < 320; x++) { const c = 150 + Math.sin(x * 0.022) * 3, d = Math.abs(y - c - 6) / 17; if (d < 1) { const v = 0.84 + (f_vn(x / 11, y / 3, 813) - 0.5) * 0.3 - (Math.abs(d - 0.5) < 0.05 ? 0.18 : 0) - (d > 0.92 ? 0.12 : 0); if (z_bay(x, y) > d - 0.3) R.pset(x, y, f_ram(F_ARE, v, x, y, 0.8)); } }
    f_astillas(R, 124, 180, 150, 63, { deja: (x, y) => y > 152 && y < 168 && x > 90 && x < 196 });
    // la rampa: ladrillo y cascote, con el canto de tablones por donde ruedan las columnas
    const [[x0, y0], [x1, y1]] = F_CAR.rampa; for (let x = x0; x < 320; x++) { const a = Math.round(f_rampaY(x)); for (let y = a; y <= 160; y++) { const j = Math.floor((y - 88) / 5), i = Math.floor((x + (j & 1) * 6) / 12), v = 0.62 + (h(i, j, 814) - 0.5) * 0.24 + (f_vn(x / 6, y / 4, 815) - 0.5) * 0.22 - ((y - 88) % 5 === 0 ? 0.2 : 0) - ((x + (j & 1) * 6) % 12 === 0 ? 0.16 : 0) - (y < a + 7 ? 0.18 : 0); R.pset(x, y, f_ram(h(i, j, 816) > 0.84 ? F_PIE.slice(0, 6) : F_ADO, v, x, y, 0.7)); } R.pset(x, 161, f_K);
      for (let j = 0; j < 14; j++) { const X = x + Math.round(j * 0.9), Y = a - Math.round(j * 0.62); if (X > 319) continue; const tb = Math.floor((x - x0) / 14); R.pset(X, Y, (x - x0) % 14 === 0 ? F_MAD[1] : j === 0 ? F_MAD[1] : f_ram([F_MAD[2], F_MAD[4], F_MAD[5]], 0.6 + (h(tb, 1, 817) - 0.5) * 0.5 + (f_vn(x / 9, j * 1.4, 818) - 0.5) * 0.4, X, Y, 0.7)); } R.pset(x, a + 1, f_K); }
    for (let x = x0 - 2; x < 320; x++) for (let j = 0; j < 4; j++) if (((x + j) & 1) || j < 2) f_ps(R, x, 162 + j, f_K, 0.32);
    // lo que espera su turno: tambores y capiteles junto a la rampa, y el pie de la grúa
    f_bloque(R, 268, 170, 22, 13, { sem: 5, pic: 'ojo', col: C.lapis }); f_bloque(R, 294, 173, 18, 11, { sem: 6 }); f_bloque(R, 272, 157, 15, 9, { sem: 8, sombra: false }); f_tumbada(R, 14, 150, 32, 8, { pinta: true, cap: true, cara: 1, sem: 14 }); f_bloque(R, 6, 166, 20, 12, { sem: 12 });
  }));
  // la fila que llega por el fondo, la grúa y los que pican en el muro
  for (let k = 0; k < 13; k++) { const x = ((k * 27 + t * 5) % 350) - 20; if (k % 4 === 1) f_burro(R, x, 131, t, { s: 0.5, dir: 1, anda: true, carga: 'vacio', k }); else if (k % 6 === 2) f_carreta(R, x, 131, t, { s: 0.46, dir: 1, anda: true, carga: 'vacia', k }); else f_gente(R, x, 130 + (k & 1), t, 12, { k: k + 80, dir: 1, anda: true }); }
  for (const [x, k] of [[66, 1], [96, 2], [150, 3]]) f_gente(R, x, f_miniTop(R, x - 26, 0.55) + 61, t, 6, { k, tun: k & 1 ? C.rojoE : C.lapis }); f_grua(R, 52, 146, 92, 24, t, { lado: 1, carga: 'bloque', u: 0.42 + 0.3 * Math.sin(t * 0.6), rueda: true });
  f_gente(R, 286, 61, t, 17, { k: 91, pica: true, dir: 1 }); f_gente(R, 250, 101, t, 17, { k: 92, pica: true, dir: 1 }); for (let k = 0; k < 7; k++) { const q = (t * 0.8 + k * 0.17) % 1, x = 282 + (h(k, 1, 819) - 0.5) * 30, y = 58 + q * q * 40; f_astilla(R, x, y, 2 + h(k, 2, 819) * 2, q, { sombra: false }); } f_polvo(R, 290, 58, (t * 0.9) % 1, 8, C.piedraL);
  f_palmera(R, 14, 128, 46, t, { s: 0.7, sem: 7 }); f_palmera(R, 196, 124, 34, t, { s: 0.55, sem: 12 });
  // la carretilla y la columna: baja por la rampa acelerando (u 0–0,8), salta al morro (0,8–0,92) y ahí se queda; con la palanca, el morro toca el suelo
  const a = 0.6 * (pal < 0.75 ? Math.sin(pal / 0.75 * Math.PI / 2) : 1 + Math.sin((pal - 0.75) / 0.25 * Math.PI * 2) * 0.08 * (1 - pal)), mango = f_carretilla(R, t, a), G = f_carretillaG(a), nido = G(14, -30);
  const v = Math.min(1, u / 0.8), xr = lerp(290, 197, v * v), q = f_sv(0.8, 0.93, u), xa = lerp(290, 197, 1), cx = q > 0 ? lerp(xa, nido[0], q) : xr, cy = q > 0 ? lerp(f_rampaY(xa) - 15, nido[1], q) - Math.sin(q * Math.PI) * 7 : f_rampaY(xr) - 15;
  if (u > 0.06 && u < 0.8) for (let k = 0; k < 4; k++) f_polvo(R, cx + 14 + k * 9, f_rampaY(Math.min(319, cx + 14 + k * 9)) - 2, 0.25 + k * 0.18, 6, C.arenaL); f_rodada(R, Math.round(cx), Math.round(cy), (290 - cx) / 14 * -1 + (o.gira ?? 0)); if (u > 0.92) f_polvo(R, nido[0] + 6, 158, f_cl((u - 0.92) / 0.08) * 0.8 + pal * 0.2, 14, C.arenaL); if (pal > 0.3) f_polvo(R, 176, 160, f_cl((pal - 0.3) / 0.7), 14, C.arenaL);
  for (const [x, y, n, al] of [[92, 172, 6, 8], [206, 172, 6, 8], [38, 158, 5, 7], [308, 178, 6, 9]]) f_mata(R, x, y, t, n, al);
  // el vuelo de Atom, por si sirve: de la punta del mango a lo alto y afuera por la izquierda
  return { suelo: 160, mango, columna: [Math.round(cx), Math.round(cy)], rampa: F_CAR.rampa, cargador: { x: 298, suelo: Math.round(f_rampaY(306)) - 4 }, vuelo: (w) => [Math.round(112 + w * 62), Math.round(118 - Math.sin(Math.min(1, w) * Math.PI * 0.62) * 92 + (w > 0.8 ? (w - 0.8) * 60 : 0))], horizonte: 106, libre: [[60, 108], [208, 262]] };
}

function f_filaCD(R, t) { for (const [x, y, s, k] of [[8, 181, 15, 0.3], [30, 182, 11, 0.6], [232, 182, 13, 0.4], [252, 181, 8, 0.8], [312, 182, 16, 0.5]]) f_astilla(R, x, y, s, k); f_mata(R, 66, 182, t, 7, 11); }

// la franja verde del Fayún con sus palmitas, el canal y las dunas del fondo, entre x0 y x1, con el horizonte en hor (para un búfer)
function f_lejos(R, hor, base, o = {}) {
  const x0 = o.x0 ?? 0, x1 = o.x1 ?? 319, tn = o.tn ?? ((c) => c), dn = [z_mez(C.arenaL, C.cielo2, 0.45), z_mez(C.arena, C.cielo2, 0.35), z_mez(C.arenaS, C.cielo2, 0.4)].map(tn), vd = [z_mez(C.verdeS, C.cielo1, 0.3), z_mez(C.verde, C.cielo1, 0.22), z_mez(C.verdeL, C.cielo2, 0.2)].map(tn);
  for (let x = x0; x <= x1; x++) { const a = hor - 6 - Math.sin(x * 0.021 + 1) * 4 - f_vn(x / 34, 2, 690) * 7, b = hor - 1 - f_vn(x / 17, 5, 691) * 3;
    for (let y = Math.round(a); y <= base; y++) { if (y < b) { const l = Math.sin(x * 0.05 + y * 0.3 + f_vn(x / 12, y / 3, 692) * 3); R.pset(x, y, f_ram([dn[2], dn[1], dn[0]], 0.72 + l * 0.2 - (y - a) * 0.03, x, y, 0.8)); }
      else if (y > hor + 1 && Math.abs(y - (hor + 3 + Math.sin(x * 0.03) * 1.2)) < 1.2) R.pset(x, y, tn((x + y) % 7 < 3 ? C.lago3 : C.lago2));
      else { const s = f_vn(x / 5, y / 1.6, 693) + ((y & 1) ? 0.08 : -0.06); R.pset(x, y, f_ram(vd, s, x, y, 0.8)); } } }
  for (let k = 0; k < (o.palmas ?? 26); k++) { const x = Math.round(x0 + h(k, 1, 694) * (x1 - x0)), al = 5 + Math.round(h(k, 2, 694) * 6); f_palmita(R, x, hor + Math.round(h(k, 3, 694) * 3), al, vd[0], z_mez(vd[1], vd[0], 0.4), k); }
}

// f_casita: una casita de adobe: la cara de delante (x…x + w, hasta alto), el costado en sombra a la derecha (fondo d), el pretil, las vigas, la puerta y el ventanuco; o.crece 0–1: cuánto han levantado;
//   o.puerta (0–1, dónde, o false), o.vent [[u, v], …], o.blanco: sillares del laberinto metidos en el muro; o.toldo color; o.cs
function f_casita(R, x, base, w, alto, o = {}) {
  const cs = o.cs ?? F_ADO, u = o.crece ?? 1, H = Math.round(alto * u), y0 = base - H, d = o.d ?? Math.round(w * 0.22), sem = o.sem ?? x, tn = o.tn ?? ((c) => c), K = tn(hex('#3a261c')), hl = o.hl ?? (alto > 24 ? 3 : 2); if (H < 2) return;
  for (let i = 0; i <= w + d; i++) { const lado = i > w, sube = lado ? Math.round((i - w) * 0.35) : 0; for (let y = y0 - (lado ? sube : 0); y <= base - sube; y++) {
    const j = Math.floor((base - y) / hl), fila = (base - y) % hl === 0, mell = h(Math.floor((x + i) / 3), 7, sem) > 0.7 ? 1 : 0; if (y < y0 - sube + mell && u >= 1) continue; if (u < 1 && y < y0 + 2 && ((Math.floor((x + i) / 4) + j) & 1)) continue;
    let v = (lado ? 0.34 : 0.72) + (f_vn((x + i) / 7, y / 6, sem) - 0.5) * 0.3 - (base - y < 3 ? 0.1 : 0); if (fila) v -= 0.1; if (((x + i + (j & 1) * 3) % 6 === 0) && h(i, j, sem) > 0.45) v -= 0.08; if (y - y0 + sube < 2) v += 0.14; if (h(x + i, y, sem) > 0.985) v -= 0.2; R.pset(x + i, y, tn(f_ram(cs, v, x + i, y, 0.7))); } }
  if (u >= 1) { for (let i = 3; i < w - 1; i += Math.max(4, Math.round(w / 7))) { R.rect(x + i, y0 + 4, x + i + 1, y0 + 5, tn(F_MAD[1])); R.pset(x + i, y0 + 4, tn(F_MAD[4])); R.pset(x + i + 1, y0 + 6, tn(F_ADO[1])); } }
  for (const [bu, bv, bw, bh, pic] of o.blanco ?? []) { const X = Math.round(x + bu * w), Y = Math.round(base - bv * alto); if (Y - bh < y0) continue; for (let j = 0; j < bh; j++) for (let i = 0; i < bw; i++) R.pset(X + i, Y - j, tn(f_ram(F_PIE, 0.76 - (i === bw - 1 || j === 0 ? 0.3 : 0) + (j === bh - 1 ? 0.12 : 0) + (h(X + i, j, 5) - 0.5) * 0.12, X + i, j, 0.6))); if (pic) f_relieve(R, X + Math.round((bw - F_PIC[pic][0].length) / 2), Y - bh + 1 + Math.round((bh - F_PIC[pic].length) / 2), pic, tn(C.turquesa), 1, { gasta: 0.4 }); }
  for (const [a, b] of o.vent ?? []) { const X = Math.round(x + a * w), Y = Math.round(base - b * alto), q = Math.max(2, Math.round(w * 0.09)); if (Y - q < y0 + 2) continue; R.rect(X - 1, Y - q - 1, X + q + 1, Y + 1, tn(F_ADO[2])); R.rect(X, Y - q, X + q, Y, tn(hex('#2a1a1c'))); R.rect(X - 1, Y + 1, X + q + 1, Y + 1, tn(F_ADO[6])); if (q > 2) R.rect(X + (q >> 1), Y - q, X + (q >> 1), Y, tn(F_MAD[2])); }
  if (o.puerta !== false) { const pw = o.pw ?? Math.max(4, Math.round(w * 0.22)), ph = o.ph ?? Math.round(alto * 0.56), X = Math.round(x + (o.puerta ?? 0.4) * w); if (H > ph) { R.rect(X - 1, base - ph - 1, X + pw + 1, base, tn(F_ADO[2])); R.rect(X, base - ph, X + pw, base, tn(hex('#2a1a1c'))); R.rect(X - 2, base - ph - 2, X + pw + 2, base - ph - 1, tn(F_MAD[3])); R.rect(X - 2, base - ph - 2, X + pw + 2, base - ph - 2, tn(F_MAD[5])); if (pw > 5) for (let j = 2; j < ph; j++) R.pset(X + 1 + (j & 1), base - j, tn(hex('#4a3028'))); if (o.cortina) { for (let j = 0; j < ph * 0.8; j++) for (let i = 0; i <= pw; i++) R.pset(X + i, base - ph + j, tn((i % 3 === 0) ? z_mez(o.cortina, f_K, 0.35) : j % 5 === 0 ? z_mez(o.cortina, C.piedraL, 0.35) : o.cortina)); } } }
  for (let y = y0; y <= base; y++) { f_ps(R, x - 1, y, K, 0.7); f_ps(R, x + w + d + 1, y - Math.round(d * 0.35), K, 0.8); } for (let i = -1; i <= w; i++) f_ps(R, x + i, y0 - 1, K, 0.55); for (let i = 0; i <= d; i++) f_ps(R, x + w + i, y0 - 1 - Math.round(i * 0.35), K, 0.7);
}

// la geometría del edificio de los siglos: los ejes de las columnas de la fachada y la puerta
const F_DOR = ['#4c3828', '#64482a', '#8a6638', '#b08a50', '#d0a86c', '#e8c88c', '#f8e4b4'].map(hex);   // la piedra dorada de los colosos

const F_SIG = { x0: 22, x1: 298, top: 82, base: 140, puerta: [147, 173], ejes: [30, 46, 62, 78, 94, 110, 126, 194, 210, 226, 242, 258, 274, 290], pir: [222, 124, 168, 88] };

let f_sigC = null;

// f_sigCapas: las tres capas del edificio (los patios de dentro, el muro y la columnata) y las dos pirámides, cada píxel con su umbral: se va cuando o.queda baja de él
function f_sigCapas(R) {
  if (f_sigC) return f_sigC;
  const S = F_SIG, capa = (pinta, umbral) => { const b = R.nuevo(), prev = R.usar(b); R.recorte(null); pinta(); R.usar(prev); const u = new Float32Array(320 * 180); for (let i = 0; i < b.length; i++) if (b[i]) u[i] = Math.min(0.985, umbral(i % 320, (i / 320) | 0)); return { b, u }; };
  const ola = (x, k) => (f_vn(x / 31, k, 700) - 0.5) * 0.34 + (f_vn(x / 11, k, 701) - 0.5) * 0.1, fila = (y, hil) => Math.floor((S.base - y) / hil), blk = (x, y, hil, lar, k) => h(Math.floor((x + (fila(y, hil) & 1) * lar / 2) / lar), fila(y, hil), k) - 0.5;
  // los patios de dentro: muros en sombra y columnas de atrás, más altos que lo que queda del muro
  const dentro = capa(() => {
    f_panio(R, 34, 90, 286, 138, { hil: 6, lar: 13, luz: 0.5, sem: 71 }); for (let x = 34; x <= 286; x++) for (const y of [90, 91]) R.pset(x, y, y === 90 ? F_PIE[5] : F_PIE[4]);
    for (const [a, b] of [[52, 62], [100, 110], [206, 216], [254, 264], [152, 168]]) for (let y = 104; y <= 138; y++) for (let x = a; x <= b; x++) R.pset(x, y, y < 106 ? F_PIE[2] : h(x, y, 72) > 0.8 ? hex('#4a3e4c') : hex('#3a3040'));
    for (let k = 0; k < 17; k++) f_columna(R, 42 + k * 15, 92, 138, 3, { sem: k + 80, luz: -0.2, contorno: false });
  }, (x, y) => 0.66 - (y - 90) / 48 * 0.56 + ola(x, 31) * 0.8 + blk(x, y, 6, 13, 702) * 0.06);
  // el muro de la fachada, con sus relieves pintados y la puerta con el disco de oro
  const muro = capa(() => {
    f_panio(R, 24, 92, 296, 140, { hil: 6, lar: 14, luz: 0.56, sem: 61 }); for (let y = 95; y < 106; y++) for (let x = 24; x <= 296; x++) if (y < 100 || ((x + y) & 1)) f_ps(R, x, y, F_PIE[1], 0.3);
    const K = ['rey', 'loto', 'ibis', 'dama', 'ojo', 'jarra', 'rey', 'palma', 'coco', 'dama', 'escara', 'rey']; S.ejes.forEach((e, i) => { if (i === S.ejes.length - 1 || i === 6) return; const k = K[i % K.length], g = F_PIC[k]; if (g[0].length > 13) return; f_relieve(R, e + 8 - (g[0].length >> 1), 128 - g.length, k, F_PIN[i % 4], 1, { gasta: 0.3 }); });
    for (let x = 24; x <= 296; x++) for (let y = 136; y <= 140; y++) R.pset(x, y, f_ram(F_PIE, y === 136 ? 0.95 : 0.6 - (y - 136) * 0.07, x, y, 0.7));
    // la portada: jambas, dintel con el disco alado y el vano oscuro
    f_panio(R, 141, 78, 179, 140, { hil: 7, lar: 16, luz: 0.84, sem: 64 }); for (let y = 94; y <= 140; y++) for (let x = 150; x <= 170; x++) R.pset(x, y, y < 96 ? F_PIE[1] : y > 134 && ((x + y) & 1) ? hex('#5a4a50') : h(x, y, 73) > 0.86 ? hex('#3c3246') : hex('#2c2438'));
    for (let y = 94; y <= 140; y++) { R.pset(149, y, F_PIE[6]); R.pset(171, y, F_PIE[1]); } f_relieve(R, 152, 84, 'sol', C.oro, 1, { gasta: 0 });
    for (const [x, k, c] of [[143, 'ojo', 0], [174, 'jarra', 1]]) for (let q = 0; q < 3; q++) R.rect(x + 1, 98 + q * 11, x + 3, 103 + q * 11, F_PIN[(c + q) % 4]);
    // los dos colosos sentados
    for (const X of [139, 181]) { const c = (x, y) => f_ram(F_DOR, 0.95 - (x - X + 7) / 15 * 0.6 + (h(x, y, 74) - 0.5) * 0.12, x, y, 0.7); R.rect(X - 7, 132, X + 7, 140, c); for (let y = 132; y <= 140; y++) for (let x = X - 7; x <= X + 7; x++) R.pset(x, y, c(x, y)); for (let y = 122; y <= 131; y++) for (let x = X - 6; x <= X + 6; x++) R.pset(x, y, c(x, y)); for (let y = 111; y <= 122; y++) for (let x = X - 5; x <= X + 5; x++) R.pset(x, y, c(x, y)); for (let y = 101; y <= 111; y++) for (let x = X - 4; x <= X + 4; x++) R.pset(x, y, c(x, y));
      for (let y = 102; y <= 112; y++) for (const x of [X - 4, X + 4]) R.pset(x, y, y & 1 ? C.lapis : C.ocre); R.rect(X - 2, 104, X + 2, 109, F_PIE[5]); R.pset(X - 1, 106, f_K); R.pset(X + 1, 106, f_K); R.rect(X - 1, 109, X + 1, 109, F_PIE[2]); R.rect(X - 5, 122, X + 5, 122, F_PIE[2]); R.rect(X, 123, X, 131, F_PIE[2]); for (let y = 101; y <= 140; y++) R.pset(X + 8, y, z_mez(F_PIE[0], F_PIE[2], 0.4)); }
  }, (x, y) => (x >= 141 && x <= 179 ? 0.62 - (y - 78) / 62 * 0.6 + blk(x, y, 7, 16, 703) * 0.05 : 0.8 - (y - 92) / 44 * 0.72 + ola(x, 33) + blk(x, y, 6, 14, 703) * 0.07));
  // la columnata y la cornisa de gola
  const cols = capa(() => {
    for (const e of S.ejes) { for (let y = 98; y < 138; y++) for (let i = 5; i < 9; i++) if ((i + y) & 1 || i < 7) f_ps(R, e + i, y, C.piedraSS, 0.01); f_columna(R, e, 95, 137, 4, { sem: e, luz: 0.05 }); }
    for (const [a, b] of [[22, 141], [179, 298]]) for (let x = a; x <= b; x++) { for (let y = 82; y <= 94; y++) { let v; if (y < 84) v = 1; else if (y < 90) { v = 0.95 - (y - 84) * 0.08; } else if (y === 90) v = 0.3; else v = 0.82 - (y === 94 ? 0.3 : 0); if (y >= 91 && (x - a) % 16 === 0) v -= 0.25; let c = f_ram(F_PIE, v + (h(x, y, 75) - 0.5) * 0.08, x, y, 0.7); if (y >= 84 && y < 90 && x % 5 < 2) c = z_mez(c, F_PIN[Math.floor(x / 5) % 3], 0.5); R.pset(x, y, c); } R.pset(x, 81, z_mez(F_PIE[1], F_PIE[3], 0.4)); }
    // la gola de la portada
    for (let x = 138; x <= 182; x++) for (let y = 72; y <= 78; y++) R.pset(x, y, y === 72 ? F_PIE[6] : y === 78 ? F_PIE[1] : x % 5 < 2 ? z_mez(F_PIE[5], F_PIN[Math.floor(x / 5) % 3], 0.5) : F_PIE[y < 75 ? 5 : 4]);
  }, (x, y) => { if (x >= 138 && x <= 182 && y < 80) return 0.7; if (y <= 90) return 0.97 - (y - 82) * 0.006 + ola(x, 34) * 0.32 + blk(x, 85, 8, 16, 704) * 0.1; const e = S.ejes.reduce((a, b) => (Math.abs(b - x) < Math.abs(a - x) ? b : a)), q = h(e, 1, 705); if (y <= 94) return 0.86 + ola(x, 34) * 0.32 + blk(x, 92, 8, 16, 704) * 0.06; return 0.8 - q * 0.4 - Math.floor((y - 95) / 9) / 5 * (0.3 - q * 0.1); });
  // las dos pirámides, en el mismo sitio
  const P = S.pir, unab = (f) => { const b = R.nuevo(), prev = R.usar(b); f(); R.usar(prev); return b; };
  const blanca = unab(() => piramideBlanca(R, P[0], P[1], P[2], P[3], {})), adobe = unab(() => piramideAdobe(R, P[0], P[1], P[2], P[3], {})), uP = new Float32Array(320 * 126);
  for (let y = 0; y < 126; y++) for (let x = 0; x < 320; x++) { const f = (y - (P[1] - P[3])) / P[3], j = Math.floor(y / 4), i = Math.floor((x + (j & 1) * 4) / 8); uP[y * 320 + x] = 0.9 - f_cl(f) * 0.5 + (f_vn(x / 22, y / 15, 706) - 0.5) * 0.42 + (h(i, j, 707) - 0.5) * 0.12; }
  return (f_sigC = { capas: [dentro, muro, cols], blanca, adobe, uP });
}

// f_sigTop: la fila de lo más alto que queda del edificio en la columna x
function f_sigTop(D, x, q) { x = Math.round(x); for (let y = 70; y < 138; y++) for (const c of D.capas) { const i = y * 320 + x; if (c.b[i] && c.u[i] <= q) return y; } return 139; }

const F_CASITAS = [[34, 143, 20, 15, 1], [60, 141, 16, 12, 2], [84, 144, 24, 18, 3], [116, 142, 17, 13, 4], [140, 145, 22, 21, 5], [172, 142, 18, 13, 6], [198, 144, 23, 17, 7], [230, 141, 16, 12, 8], [252, 144, 24, 16, 9]];

let f_sigB = null;

function f_siglos(R, t, o) {
  const q = f_cl(o.queda ?? 1), D = f_sigCapas(R), fase = 0.3 + (1 - q) * (o.dias ?? 6) + t * 0.012, f = fase - Math.floor(fase);
  // el día va de f 0 a 0,58; la noche, el resto; n: cuánta noche; r: el rojo de la salida y la puesta
  const n = f_sv(0.52, 0.64, f) * (1 - f_sv(0.92, 1, f)), rojo = Math.max(1 - Math.abs(f - 0.55) / 0.09, 1 - Math.min(f, 1 - f) / 0.08, 0);
  const cd = f_fijo(R, 'sig-d', () => f_aire(R, 126, 'dia')), cn = f_fijo(R, 'sig-n', () => f_aire(R, 126, 'noche')), B = R.buf, OR = hex('#ff9a58');
  for (let i = 0; i < 126 * 320; i++) { let c = n <= 0 ? cd[i] : n >= 1 ? cn[i] : z_mez(cd[i], cn[i], n); if (rojo > 0) { const v = (i / 320 - 40) / 86 * rojo * 0.7; if (v > 0.006) c = z_mez(c, OR, v + (z_bay(i % 320, (i / 320) | 0) - 0.5) * 0.03 * rojo); } B[i] = c; }
  if (n > 0.2) for (let k = 0; k < 70; k++) { const x = h(k, 1, 710) * 320, y = 3 + h(k, 2, 710) * 92; if (Math.sin(t * 2 + k * 1.7) > -0.4) f_ps(R, x, y, k % 5 ? C.luna : C.fuegoL, n * (k % 3 ? 0.55 : 0.95)); }
  if (n < 0.85) f_cirros(R, t * 3, 26, 'dia', 1);
  const arco = (u) => [lerp(-16, 268, u), 112 - Math.sin(u * Math.PI) * 78];
  { const [x, y] = arco(f / 0.58); if (f < 0.6) f_sol(R, x, y, 9, rojo > 0.4 ? 'oro' : 'dia'); }
  if (f > 0.56) { const [x, y] = arco((f - 0.56) / 0.44); f_sol(R, x, y, 8, 'noche'); for (let j = -8; j <= 8; j++) for (let i = -8; i <= 8; i++) if (Math.hypot(i + 4.5, j + 1.5) > 7.6 && Math.hypot(i, j) <= 8.2) 0; f_ps(R, x - 3, y - 2, hex('#b0bcdc')); f_ps(R, x - 2, y - 2, hex('#b0bcdc')); f_ps(R, x + 2, y + 2, hex('#b0bcdc')); f_ps(R, x + 3, y - 3, hex('#b0bcdc')); f_ps(R, x + 2, y + 3, hex('#c0cae6')); }
  f_nubes(R, t * 3 + (1 - q) * 220, [[20, 50, 58, 2, 1], [150, 36, 40, 3.2, 2], [250, 62, 70, 1.4, 3], [330, 46, 34, 4, 4]], n > 0.5 ? 'noche' : rojo > 0.5 ? 'oro' : 'dia');
  // lo demás se monta aparte y se tiñe de noche al copiarlo
  if (!f_sigB) f_sigB = R.nuevo(); f_sigB.fill(0); const prev = R.usar(f_sigB), G = f_sigB;
  f_sobre(R, f_fijo(R, 'sig-suelo', () => { f_lejos(R, 116, 124); f_suelo(R, 123, 179, { ast: 60, sem: 3, gr: 0.6 }); for (const [y0, w] of [[156, 5], [170, 7]]) for (let x = 0; x < 320; x++) for (let j = -w; j <= w; j++) { const y = Math.round(y0 + j + Math.sin(x * 0.02) * 1.5); if (Math.abs(j) === Math.round(w * 0.45) || h(x, y, 711) > 0.93) f_ps(R, x, y, C.arenaS, 0.7); else if (h(x, j, 712) > 0.8) f_ps(R, x, y, C.arenaL, 0.5); } }));
  for (let i = 20 * 320; i < 126 * 320; i++) { const c = q > D.uP[i] ? D.blanca[i] : D.adobe[i]; if (c) G[i] = c; }
  // la sombra del edificio en el suelo y las capas que quedan
  for (let x = 24; x < 312; x++) { const al = 139 - f_sigTop(D, Math.max(24, Math.min(296, x - 4)), q); for (let y = 141; y < 141 + al * 0.13; y++) if (((x + y) & 1) || y < 141 + al * 0.08) f_ps(R, x, y, f_K, 0.32); }
  for (const c of D.capas) for (let i = 70 * 320, m = 141 * 320; i < m; i++) if (c.b[i] && c.u[i] <= q) { const s = c.b[i - 320] && c.u[i - 320] > q; G[i] = s ? C.piedraL : c.b[i]; }
  // los cimientos que nunca se van y los cascotes que se amontonan
  const casc = 1 - q; for (let k = 0; k < 90; k++) { if (h(k, 1, 713) > casc * 1.15) continue; f_astilla(R, 20 + h(k, 2, 713) * 282, 138 + h(k, 3, 713) * 9, 2 + h(k, 4, 713) * 5, h(k, 5, 713)); }
  for (const [x, w, k] of [[36, 9, 1], [92, 12, 2], [204, 10, 3], [262, 11, 4]]) if (q < 0.42 - k * 0.04) f_bloque(R, x, 146 + (k & 1), w, 5, { d: 2, sem: k });
  // las palmeras que crecen con los años
  for (const [x, y, al, k] of [[12, 142, 44, 1], [308, 143, 40, 2], [76, 140, 30, 3], [280, 140, 34, 4]]) { const u = f_sv(k < 3 ? 1.02 : 0.62, k < 3 ? 0.35 : 0.1, q); if (u > 0.06) f_palmera(R, x, y, Math.round(al * (0.25 + u * 0.75)), t, { s: 0.35 + u * 0.4, sem: k * 7 }); }
  // las casitas de adobe encima, de una en una
  F_CASITAS.forEach(([x, y, w, al, k], i) => { const u = f_sv(0.31 - i * 0.022, 0.2 - i * 0.022, q); if (u <= 0) return; f_casita(R, x, y, w, al, { crece: u, sem: k, puerta: 0.2 + h(k, 1) * 0.4, pw: 4, ph: 8, vent: [[0.7, 0.62]], blanco: [[0.05, 0.02, 6, 4]] }); if (u >= 1 && i % 3 !== 1) f_humo(R, x + w * 0.8, y - al - 1, t, { n: 6, alto: 24, r: 2.4, viento: 9 }); if (u >= 1 && i % 3 === 1) for (let j = 0; j < w; j += 5) R.rect(x + j, y - al - 4, x + j + 3, y - al - 1 + Math.round(Math.sin(t * 4 + j) * 0.6), [C.rojoE, C.piedraL, C.turquesa][(j / 5 + k) % 3 | 0]); });
  // los que desmontan, encima de lo que queda, con su polvo y los sillares que bajan con la cuerda
  const act = q > 0.02 && q < 0.995 ? 1 : 0; for (let k = 0; k < 9; k++) { const x = [40, 72, 104, 126, 160, 196, 222, 254, 284][k], y = f_sigTop(D, x, q); if (y > 134 || q < 0.03 || (q >= 0.995 && k % 3)) continue; f_gente(R, x, y - 1, t, 10, { k: k + 20, pica: k % 3 !== 1, carga: k % 3 === 1 ? 'palo' : '', dir: k & 1 ? 1 : -1 });
    if (act) { const u = (t * 1.2 + k * 0.31) % 1; f_polvo(R, x + 3, y, u, 7, C.piedraL); for (let j = 0; j < 3; j++) { const w = (t * 1.4 + k * 0.7 + j * 0.33) % 1; f_ps(R, x + (h(k, j, 714) - 0.5) * 12, y + w * w * (140 - y), C.piedraL); } }
    if ((k === 0 || k === 2 || k === 7) && y < 122) { const u = (t * 0.32 + k * 0.21) % 1, yy = Math.round(lerp(y + 3, 134, u)); R.linea(x + 6, y - 3, x + 6, yy, F_MAD[2]); f_bloque(R, x + 3, yy + 5, 6, 5, { d: 2, sombra: false, sem: k }); } }
  // las dos filas de carretas que no paran y la gente que acarrea
  const fila = (y, s, v, dir, n, sem) => { const W = 460; for (let k = 0; k < n; k++) { const u = (((k / n) * W + t * v + h(k, sem, 715) * 18) % W + W) % W - 70, x = dir > 0 ? u : 320 - u; if (k % 3 === 2) f_burro(R, x, y, t, { s: s * 1.1, dir, anda: true, carga: 'bloques', k }); else f_carreta(R, x, y, t, { s, dir, anda: true, k, col: (k + sem) % 3, carga: k % 3 ? 'bloques' : 'columna', guia: true }); f_gente(R, x - dir * 50 * s, y + 2, t, 24 * s, { k: k * 3 + sem, dir, anda: true, carga: ['bloque', 'cesta', 'cantaro'][k % 3] }); } };
  fila(156, 0.44, 17, 1, 4, 1); fila(171, 0.62, 23, -1, 3, 2);
  R.usar(prev);
  const T0 = hex('#1c2858'), a = n * 0.46; for (let i = 0; i < G.length; i++) { const c = G[i]; if (c) B[i] = a > 0.02 ? z_mez(c, T0, a) : rojo > 0.05 ? z_mez(c, OR, rojo * 0.16) : c; }
  if (n > 0.5) F_CASITAS.forEach(([x, y, w, al, k], i) => { if (f_sv(0.31 - i * 0.022, 0.2 - i * 0.022, q) >= 1) { const X = Math.round(x + 0.7 * w), Y = Math.round(y - 0.62 * al); for (let j = -2; j <= 0; j++) for (let e = 0; e <= 2; e++) f_ps(R, X + e, Y + j, C.fuegoL, 0.9); } });
  return { suelo: 178, base: 140, top: f_sigTop(D, 60, q), puerta: [150, 94, 170, 140], carriles: [156, 171], piramide: [222, 36], horizonte: 116 };
}

const F_PUE = { hor: 86 }, f_pueY = (s) => 86 + 80 * s, f_pueX = (s) => 318 - 178 * Math.pow((s - 0.2) / 0.75, 0.8);

// f_ropa: la ropa tendida entre dos puntos, que el viento levanta; L = [[color, ancho, alto], …]
function f_ropa(R, x0, y0, x1, y1, L, t) { const Y = (x) => { const u = (x - x0) / (x1 - x0); return lerp(y0, y1, u) + Math.sin(u * Math.PI) * 4 + Math.sin(t * 1.6 + u * 4) * 0.5; }; for (let x = x0; x <= x1; x++) R.pset(x, Math.round(Y(x)), C.papiroS); let x = x0 + 4; for (const [c, w, al] of L) { for (let i = 0; i < w; i++) { const a = Y(x + i); for (let j = 0; j < al; j++) { const f = j / al, on = Math.sin(t * 3.2 + i * 0.5 + j * 0.3 + x) * 1.6 * f, X = Math.round(x + i + on + f * 1.5 * Math.sin(t * 1.3 + x)), Y1 = Math.round(a + 1 + j + Math.sin(t * 2.4 + i * 0.7) * f); let k = c; const pl = Math.sin(i * 0.9 + j * 0.12 + t * 2.4); if (pl > 0.55) k = z_mez(c, C.piedraL, 0.3); else if (pl < -0.55) k = z_mez(c, f_K, 0.24); if (j === al - 2) k = z_mez(c, C.oro, 0.4); if (i === 0 || i === w - 1 || j === al - 1) k = z_mez(c, f_K, 0.42); R.pset(X, Y1, k); } } R.pset(x + 1, Math.round(Y(x + 1)) - 1, F_MAD[5]); R.pset(x + w - 2, Math.round(Y(x + w - 2)) - 1, F_MAD[5]); x += w + 3; } }

// f_horno: el horno de pan: la cúpula de barro con su boca encendida
function f_horno(R, cx, y, r, t) { for (let j = -r; j <= 0; j++) for (let i = -r - 1; i <= r + 1; i++) { const d = Math.hypot(i / (r + 0.5), j / (r + 0.5)); if (d > 1) continue; const v = 0.8 - (i + j) / r * -0.0 - (i / r + 0.4) * 0.34 + (f_vn((cx + i) / 3, (y + j) / 3, 820) - 0.5) * 0.3 - ((j + 40) % 4 === 0 ? 0.08 : 0); R.pset(cx + i, y + j, d > 0.93 ? F_ADO[0] : f_ram(F_ADO, v, cx + i, y + j, 0.7)); } const f = 0.6 + Math.sin(t * 9) * 0.2 + Math.sin(t * 5.3) * 0.2, b = Math.round(r * 0.42); for (let j = -Math.round(r * 0.6); j <= 0; j++) for (let i = -b; i <= b; i++) if ((i / (b + 0.4)) ** 2 + (j / (r * 0.62)) ** 2 <= 1) { const q = -j / (r * 0.6) + Math.abs(i) / b * 0.4 + (h(i, j + Math.floor(t * 9), 821) - 0.5) * 0.5; R.pset(cx + i, y + j, q < 0.3 * f ? C.fuegoL : q < 0.7 * f ? C.fuego : q < 1 * f ? C.brasa : hex('#3a1c1a')); } for (let i = -3; i <= 3; i++) if ((i + Math.floor(t * 8)) & 1) f_ps(R, cx + i, y + 1, C.fuego, 0.35 * f); R.rect(cx - 1, y - r - 2, cx + 1, y - r, F_ADO[1]); }

// f_gallina: de 12 × 10, que picotea, anda y aletea; f_cabra: de 20 × 18, que rumia
const F_GAL = ['......rr..', '.....rww..', 'w....wkwy.', 'ww..wwwr..', 'wwwwwwww..', 'wswwwsww..', '.wsssww...', '..wwww....'];

function f_gallina(R, x, y, t, k = 0, c = '#f4ead8') { const w = hex(c), D = { w, s: z_mez(w, f_K, 0.28), r: C.rojoE, k: f_K, y: C.oro }, pi = (t * 0.6 + k * 0.37) % 1, pica = pi < 0.42 && Math.sin(t * 9 + k) > 0, an = pi > 0.55, X = Math.round(x + (an ? (pi - 0.55) * 14 : 6.3 * 0) * (k & 1 ? 1 : -1)), d = k & 1 ? 1 : -1, P = (i, j, q) => R.pset(X + (d > 0 ? i : 9 - i), y - 9 + j, q); f_sombra(R, X + 5, y, 5, 1, 0.3); F_GAL.forEach((f, j) => [...f].forEach((q, i) => { if (q === '.') return; const cab = i >= 5 && j < 4; P(i + (cab && pica ? 1 : 0), j + (cab && pica ? 4 : 0), D[q]); })); const z = an ? Math.floor(t * 9) & 1 : 0; P(3 - z, 8, C.oroS); P(5 + z, 8, C.oroS); P(3 - z, 9, C.oroS); P(5 + z, 9, C.oroS); P(6 + z, 9, C.oroS); }

function f_cabra(R, x, y, t) { const r = Math.sin(t * 5) > 0 ? 1 : 0, g = f_pieza('cabra' + r, 28, 24, (g) => { const c = hex('#e4d8c4'), s = hex('#a08a70'), o = hex('#6e4c38'); for (const [i, k] of [[6, s], [16, s], [4, c], [14, c]]) { g.l(i, 14, i, 22, 2, k); g.p(i, 22, f_K); } g.e(10, 12, 8, 4.4, c); g.e(6, 12, 4, 4, o); g.l(16, 10, 19, 6, 4, c); g.e(21, 6, 3.4, 2.6, c); g.e(23.4, 7 + r * 0.6, 1.8, 1.4, o); g.p(21, 5, f_K); g.l(19, 3.5, 16, 0.5, 1.6, C.papiroS); g.l(18, 6, 15.6, 7.4, 1.6, o); g.l(22.4, 9, 22, 11, 1, c); g.l(2, 10, 0.5, 7, 1.6, o); }); f_sombra(R, x, y, 10, 1); f_pega(R, g, x - 12, y - 22); }

const f_nino = (R, x, y, t, k, dir) => f_gente(R, x, y - Math.abs(Math.sin(t * 10 + k)) * 1.6, t * 1.7, 15, { k: k + 3, anda: true, dir, tun: [C.turquesa, C.ocre, C.rojoE][k % 3], pelo: hex('#241a1c') });

function f_pueblito(R, t, o) {
  const car = o.carreta ?? 0.12;
  R.copiar(f_fijo(R, 'pue-cielo', () => f_aire(R, 92, 'oro'))); f_cirros(R, t, 18, 'oro', 4); f_nubes(R, t, [[10, 40, 80, 2, 71], [130, 28, 52, 3.2, 72], [210, 56, 76, 1.4, 73], [290, 74, 40, 4, 74]], 'oro'); f_aves(R, t, [[150, 40, 10, 1], [160, 44, 10, 2], [168, 39, 10, 3], [176, 45, 10, 4]], hex('#5a4660'));
  const cal = (c) => z_mez(c, hex('#ffb45a'), 0.1);
  f_sobre(R, f_fijo(R, 'pue-fijo', () => {
    f_lejos(R, 84, 94, { tn: (c) => z_mez(c, hex('#f0b070'), 0.24), palmas: 44 }); piramideAdobe(R, 206, 92, 116, 50, { hora: 'manana' });
    f_suelo(R, 92, 179, { cs: F_ARE.map(cal) });
    // el sembrado de la derecha y el camino que se va
    for (let y = 95; y < 120; y++) for (let x = 180; x < 320; x++) { const xr = f_pueX((y - 86) / 80); if (x > xr + 26 && x < 319) R.pset(x, y, f_ram([C.verdeS, C.verde, C.verdeL], f_vn(x / 5, y / 1.4, 830) + (y % 4 === 0 ? -0.3 : 0.1), x, y, 0.8)); }
    for (let n = 0; n <= 120; n++) { const s = 0.2 + n / 120 * 0.85, x = f_pueX(Math.min(0.95, s)) - (s > 0.95 ? (s - 0.95) * 700 : 0), y = f_pueY(s), w = 34 * s, wy = 7 * s; for (let j = -wy; j <= wy; j++) for (let i = -w; i <= w; i++) { if ((i / w) ** 2 + (j / wy) ** 2 > 1) continue; const X = Math.round(x + i), Y = Math.round(y + j); if (X < 0 || X > 319 || Y > 179) continue; R.pset(X, Y, f_ram(F_ARE.map(cal), 0.86 + (f_vn(X / 9, Y / 2.4, 831) - 0.5) * 0.3 - (Math.abs(Math.abs(j / wy) - 0.4) < 0.1 ? 0.16 : 0), X, Y, 0.8)); } }
    // el huerto de la derecha, con su bordillo de barro y sus surcos, y dos casitas lejos
    f_casita(R, 286, 106, 15, 9, { sem: 31, puerta: 0.5, pw: 3, ph: 5, vent: [] }); f_casita(R, 304, 108, 14, 11, { sem: 32, puerta: 0.3, pw: 3, ph: 6, vent: [] });
    for (let y = 128; y < 149; y++) for (let x = Math.round(270 - (y - 128) * 0.9); x < 320; x++) { const b = y < 130 || y > 146 || x < 273 - (y - 128) * 0.9, sur = Math.floor((x + (y - 128) * 0.9 - 270) / 9) % 2, v = 0.6 + (f_vn(x / 5, y / 3, 835) - 0.5) * 0.4; R.pset(x, y, b ? f_ram(F_ADO, v + (y === 128 || y === 147 ? 0.25 : 0), x, y, 0.8) : f_ram([F_ADO[1], F_ADO[2], F_ADO[3]], v - sur * 0.3, x, y, 0.8)); } for (let x = 252; x < 320; x++) f_ps(R, x, 149, f_K, 0.4);
    // el montículo con las hiladas del laberinto que asoman debajo de las casas
    const mon = (x) => 128 - f_sv(214, 150, x) * 12 - f_sv(120, 40, x) * 6; for (let x = 0; x < 214; x++) for (let y = Math.round(mon(x)); y < 148; y++) R.pset(x, y, f_ram(F_ADO.map((c, i) => z_mez(c, F_ARE[i], 0.4)), 0.72 + (f_vn(x / 9, y / 5, 832) - 0.5) * 0.4 - (y > 142 ? 0.12 : 0), x, y, 0.8));
    // la fila de atrás
    f_casita(R, 2, 118, 34, 26, { sem: 1, puerta: 0.55, vent: [[0.18, 0.62]], cs: F_ADO.map((c) => z_mez(c, C.arenaL, 0.14)) }); f_casita(R, 48, 116, 40, 33, { sem: 2, puerta: 0.2, vent: [[0.62, 0.68], [0.82, 0.68]], cs: F_ADO.map((c) => z_mez(c, C.arenaL, 0.14)) }); f_casita(R, 102, 119, 34, 24, { sem: 3, puerta: 0.36, vent: [[0.72, 0.6]], cs: F_ADO.map((c) => z_mez(c, C.arenaL, 0.14)) }); f_casita(R, 146, 122, 30, 27, { sem: 4, puerta: 0.5, vent: [[0.2, 0.66]], cs: F_ADO.map((c) => z_mez(c, C.arenaL, 0.14)) });
    // las hiladas blancas de cimiento y la fila de delante, con sillares del laberinto metidos en los muros
    f_panio(R, 0, 141, 130, 150, { hil: 5, lar: 15, luz: 0.76, sem: 7, falta: (i, j) => h(i, j, 833) > 0.8 }); f_panio(R, 156, 128, 208, 136, { hil: 4, lar: 12, luz: 0.72, sem: 8, falta: (i, j) => h(i, j, 834) > 0.7 }); for (let x = 0; x < 134; x++) if ((x & 1)) f_ps(R, x, 151, f_K, 0.4); else f_ps(R, x, 151, f_K, 0.2);
    f_casita(R, 0, 142, 44, 40, { sem: 5, puerta: 0.52, pw: 12, ph: 27, cortina: C.rojoE, vent: [[0.16, 0.6]], blanco: [[0.04, 0.02, 14, 10, 'jarra']] });
    f_casita(R, 64, 142, 52, 46, { sem: 6, puerta: 0.62, pw: 13, ph: 28, vent: [[0.12, 0.62], [0.36, 0.62]], blanco: [[0.02, 0.02, 24, 13, 'coco'], [0.5, 0.02, 6, 9], [0.02, 0.33, 15, 9, 'ojo']] });
    // el tocón de columna de la cabra, el banco y la mesa hechos con pedazos, y el borde del huerto
    f_sombra(R, 292, 170, 16, 2); f_columna(R, 290, 146, 169, 10, { rota: true, sem: 41 }); for (let i = -10; i <= 10; i++) for (let j = -3; j <= 3; j++) if ((i / 10.6) ** 2 + (j / 3.3) ** 2 <= 1) R.pset(290 + i, 154 + j, F_PIE[j < 0 ? 6 : j > 1 ? 4 : 5]);
    f_tumbada(R, 34, 164, 42, 7, { pinta: true, sem: 21, cara: 1 }); f_sombra(R, 96, 170, 12, 2); f_capitel(R, 96, 169, 9, { col: C.turquesa }); 
    f_astillas(R, 146, 180, 60, 71); for (const [x, y, w, a, p] of [[196, 146, 12, 7, ''], [184, 142, 9, 5, ''], [122, 152, 10, 6, 'ojo']]) f_bloque(R, x, y, w, a, { sem: x });
  }));
  f_palmera(R, 48, 122, 60, t, { s: 0.85, sem: 13 }); f_palmera(R, 188, 126, 44, t, { s: 0.7, sem: 4 }); f_palmera(R, 262, 108, 24, t, { s: 0.42, sem: 6 });
  f_humo(R, 30, 90, t, { n: 9, alto: 46, r: 4, viento: 12 }); f_humo(R, 128, 94, t + 3, { n: 7, alto: 36, r: 3, viento: 10 });
  // en las azoteas: la que tiende y el que tiende esteras
  f_gente(R, 78, 84, t, 15, { k: 5, dir: 1, tun: C.lapis, carga: 'cantaro' }); f_gente(R, 14, 101, t, 17, { k: 8, dir: Math.sin(t * 0.5) > 0 ? 1 : -1 }); f_ropa(R, 70, 86, 116, 88, [[C.rojoE, 7, 9], [C.piedraL, 9, 7], [C.turquesa, 6, 10], [C.ocre, 8, 8]], t);
  for (let y = 84; y < 96; y++) { R.pset(69, y, F_MAD[3]); R.pset(117, y, F_MAD[3]); }
  // la última columna, que se va por el camino en su carreta: car 0 (cerca) → 1 (lejos)
  const s = lerp(0.92, 0.26, Math.pow(f_cl(car), 0.8)), q = Math.round(s * 50) / 50, cx = f_pueX(s), cy = f_pueY(s); f_carreta(R, cx, cy, t, { s: q, dir: 1, anda: car > 0 && car < 1, carga: 'columna', guia: true, k: 4 }); for (let k = 0; k < 3; k++) f_polvo(R, cx - 14 * s - k * 8 * s, cy, (t * 0.9 + k * 0.33) % 1, 9 * s, C.arenaL);
  // las matas del huerto, que mueve el aire, y el que las riega con su cántaro
  for (let j = 0; j < 4; j++) for (let k = 0; k < 7; k++) { const y = 133 + j * 4, x = 275 - (y - 128) * 0.9 + k * 9; if (x < 318) f_mata(R, x, y, t, 4, 3 + (k + j) % 2, [C.verdeS, C.verde, C.verdeL]); } f_gente(R, 266 + Math.sin(t * 0.4) * 3, 151, t, 19, { k: 29, dir: 1, carga: 'cantaro', tun: C.ocre });
  // el horno, el tendedero grande y la cabra encima de su columna
  f_horno(R, 164, 146, 12, t); f_humo(R, 166, 132, t + 1, { n: 10, alto: 50, r: 5, viento: 14, a: 0.6 }); for (const x of [117, 158]) for (let y = 106; y < 142 + (x > 150 ? 4 : 0); y++) { R.pset(x, y, F_MAD[4]); R.pset(x + 1, y, F_MAD[2]); } f_ropa(R, 118, 110, 158, 109, [[C.piedraL, 10, 14], [C.turquesa, 7, 11], [C.rojoE, 9, 16], [C.lapis, 5, 9]], t); f_cabra(R, 291, 154, t);
  // el que descansa en el banco, la que amasa junto al horno y los niños que se persiguen
  f_gente(R, 54, 156, t, 19, { k: 22, dir: 1, sienta: true }); f_gente(R, 182, 148, t, 19, { k: 17, dir: -1, carga: 'cesta' }); { const w = 60, u = (t * 26) % (w * 2), ida = u < w, x = 186 + (ida ? u : w * 2 - u); f_nino(R, x + (ida ? 12 : -12), 170, t, 0, ida ? 1 : -1); f_nino(R, x, 172, t + 0.3, 1, ida ? 1 : -1); }
  R.rect(91, 150, 94, 153, hex('#c0703e')); R.rect(92, 148, 93, 149, hex('#d8905a')); R.rect(97, 151, 102, 153, C.ocre); R.rect(97, 151, 102, 151, C.arenaL);
  for (const [x, y, k, c] of [[104, 158, 1, '#f4ead8'], [214, 160, 2, '#c87a44']]) f_gallina(R, x, y, t, k, c);
  return { suelo: 158, horizonte: 88, carreta: [Math.round(cx), Math.round(cy)], horno: [164, 146], banco: [34, 150, 76, 164], mesa: [87, 154, 105, 169], cabra: [291, 154], piramide: [206, 42], libre: [[200, 300]] };
}

function f_pueblitoD(R, t) {
  for (const [x, y, k, c] of [[120, 176, 3, '#f4ead8'], [146, 178, 4, '#7a5040'], [76, 178, 5, '#e8c890']]) f_gallina(R, x, y, t, k, c);
  // la cerca de cañas de delante
  for (let x = -2; x < 30; x += 5) { const a = 162 + Math.round(h(x, 1, 840) * 4); for (let y = a; y < 180; y++) { R.pset(x, y, f_K); R.pset(x + 1, y, y % 6 === 0 ? F_MAD[1] : C.papiro); R.pset(x + 2, y, y % 6 === 0 ? F_MAD[1] : C.papiroS); R.pset(x + 3, y, f_K); } R.pset(x + 1, a - 1, f_K); R.pset(x + 2, a - 1, f_K); } for (const y of [167, 175]) for (let x = 0; x < 32; x++) { R.pset(x, y, F_MAD[4]); R.pset(x, y + 1, F_MAD[1]); } f_mata(R, 38, 181, t, 6, 11); f_mata(R, 312, 181, t, 7, 12);
}

// f_grua: la grúa de madera: dos patas que se juntan arriba en (x, base − alto), el brazo que sale hacia lado (−1 | 1) largo L, la polea y la carga que sube y baja; o.carga 'bloque' | 'columna' | ''; o.u 0–1 fija la altura (si no, va sola); o.rueda: la rueda de andar al pie con su hombre; o.tn
function f_grua(R, x, base, alto, L, t, o = {}) {
  const lado = o.lado ?? 1, tn = o.tn ?? ((c) => c), K = tn(f_K), M = F_MAD.map(tn), top = base - alto, px = x + lado * L, py = top - Math.round(L * 0.24), s = alto / 70;
  const palo = (x0, y0, x1, y1, g) => { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.4), nx = Math.abs(y1 - y0) > Math.abs(x1 - x0) ? 1 : 0, ny = 1 - nx; for (let k = 0; k <= n; k++) { const X = lerp(x0, x1, k / n), Y = lerp(y0, y1, k / n); for (let q = -1; q <= g; q++) f_ps(R, X + nx * q, Y + ny * q, q === -1 || q === g ? K : q === 0 ? M[5] : k % 7 === 0 ? M[1] : M[3]); } };
  R.linea(x - lado * L * 0.75, base, x, top, tn(hex('#a88a5c')));   // el viento de cuerda
  palo(x - 9 * s, base, x - 1, top, 3); palo(x + 11 * s, base, x + 1, top, 3); palo(x - 6 * s, base - alto * 0.34, x + 7 * s, base - alto * 0.34, 2); palo(x, top + 6 * s, px, py, 3);
  for (let k = 0; k < 4; k++) { R.pset(Math.round(x - 1 + k), Math.round(top + 5 * s), tn(C.papiroS)); R.pset(Math.round(x - 1 + k), Math.round(top + 7 * s), tn(C.papiroS)); }
  const u = o.u ?? 0.5 + 0.5 * Math.sin(t * 0.55 + x), sw = Math.sin(t * 1.3 + x) * 1.6, yc = lerp(py + 12 * s, base - 16 * s, u);
  R.disco(px + 0.5, py + 3, 2.6, K); R.disco(px + 0.5, py + 3, 1.6, M[4]); R.linea(px, py + 5, px + sw, yc, tn(C.papiroS)); R.linea(px, py + 2, x + lado * 4 * s, base - 12 * s, tn(hex('#a88a5c')));
  if (o.carga !== '') { const X = Math.round(px + sw), Y = Math.round(yc); if (o.carga === 'columna') { R.linea(X, Y, X - 9 * s, Y + 6 * s, tn(C.papiroS)); R.linea(X, Y, X + 9 * s, Y + 6 * s, tn(C.papiroS)); f_tumbada(R, X - Math.round(14 * s), Y + Math.round(16 * s), Math.round(28 * s), Math.round(5 * s), { sombra: false, tn, pinta: true, cs: F_PIE.map(tn) }); } else { const w = Math.round(14 * s); R.linea(X, Y, X - w / 2, Y + 5 * s, tn(C.papiroS)); R.linea(X, Y, X + w / 2, Y + 5 * s, tn(C.papiroS)); f_bloque(R, X - w / 2, Y + Math.round(16 * s), w, Math.round(11 * s), { d: Math.round(4 * s), sombra: false, sem: x, cs: F_PIE.map(tn), tn }); } }
  if (o.rueda) { const r = Math.round(12 * s), cx = x - lado * 4 * s, cy = base - r, a = t * 0.8; R.disco(cx, cy, r + 1, K); R.disco(cx, cy, r, M[4]); R.disco(cx, cy, r - 2, tn(hex('#5c4634'))); for (let k = 0; k < 6; k++) { const q = a + k * Math.PI / 3; R.linea(cx, cy, cx + Math.cos(q) * (r - 2), cy + Math.sin(q) * (r - 2), M[2]); } f_gente(R, cx, cy + r - 2, t, Math.round(r * 1.45), { k: 7, anda: true, dir: lado, tn: o.tn, tk: o.tk }); R.anillo(cx, cy, r, K); }
}

// f_mascara: un relieve grande a partir de una hoja g con sus colores: hundido (sombra arriba a la izquierda, luz abajo a la derecha), con la pintura gastada
function f_mascara(R, g, x, y, o = {}) { const gs = o.gasta ?? 0.35; for (let j = -1; j <= g.h; j++) for (let i = -1; i <= g.w; i++) { const X = x + i, Y = y + j, c = g.get(i, j); if (c) { const sup = !g.get(i - 1, j) || !g.get(i, j - 1); f_ps(R, X, Y, sup ? F_PIE[1] : c, sup ? 0.85 : f_vn(X / 4, Y / 4, 661) > gs ? 0.74 : 0.3); } else if (g.get(i - 1, j) || g.get(i, j - 1)) f_ps(R, X, Y, C.piedraL, 0.75); } }

// el cocodrilo coronado del bloque grande (116 × 46)
const f_cocoG = () => { const g = f_hoja(118, 48), V = C.turquesa, VS = z_mez(C.turquesa, f_K, 0.35), O = C.ocre; for (let i = 0; i <= 44; i++) { const f = i / 44, r = 1.4 + f * 6; g.e(4 + i, 40 - Math.sin(f * 2.6) * 10, r * 0.7, r * 0.8, V); } g.e(58, 32, 22, 8, V); g.e(80, 29, 10, 7, V); for (let i = 0; i < 34; i++) { const r = 5.6 - i * 0.09; g.e(82 + i, 26 + Math.sin(i / 8) * 0.8, 1, r * 0.7, V); } g.e(86, 21, 4, 3.2, V);
  for (const [a, b] of [[40, 1], [52, 0], [70, 1], [80, 0]]) { g.l(a, 36, a + (b ? 5 : -3), 44, 4, V); g.l(a + (b ? 5 : -3), 45, a + (b ? 11 : 3), 45, 3, V); } for (let k = 0; k < 11; k++) g.l(24 + k * 5.4, 27 - Math.sin(k / 11 * 2.6) * 4, 26 + k * 5.4, 23 - Math.sin(k / 11 * 2.6) * 4, 2.4, VS); g.e(56, 37, 18, 2.4, O); for (let k = 0; k < 9; k++) g.p(88 + k * 3, 29 + (k & 1), C.piedraL); g.e(87, 21, 1.2, 1.2, f_K);
  g.e(82, 9, 5, 5, C.rojoE); g.l(76, 16, 88, 16, 2, C.ocre); g.l(74, 14, 71, 2, 3, O); g.l(90, 14, 93, 2, 3, O); return g; };

const F_CIN = { x0: 78, x1: 230, y0: 94, y1: 160, d: 16, cuna: [160, 90], golpes: [0.35, 0.85] };

// la raja: por dónde va (x) en la fila y del frente del bloque
const f_rajaX = (y) => 160 + Math.sin(y * 0.21) * 3.6 + Math.sin(y * 0.53 + 1) * 2.2 + (f_vn(y / 3, 4, 720) - 0.5) * 5;

let f_cinB = null;

function f_cinBloque(R) {
  if (f_cinB) return f_cinB; const S = F_CIN, b = R.nuevo(), prev = R.usar(b); R.recorte(null);
  f_bloque(R, S.x0, S.y1, S.x1 - S.x0, S.y1 - S.y0, { d: S.d, sem: 9, sombra: false, k: f_K });
  // la cenefa de colores, los lotos y el cocodrilo; las marcas de cincel y una esquina que falta
  for (let x = S.x0 + 3; x < S.x1 - 2; x++) for (let y = 97; y <= 103; y++) { const c = [C.turquesa, C.piedraL, C.rojoE, C.piedraL, C.ocre, C.piedraL, C.lapis, C.piedraL][Math.floor(x / 5) % 8]; if (y === 97 || y === 103) f_ps(R, x, y, F_PIE[2], 0.8); else if (f_vn(x / 4, y / 3, 721) > 0.3) f_ps(R, x, y, c, 0.6); }
  f_mascara(R, f_cocoG(), 96, 108); f_relieve(R, 82, 112, 'loto', C.rojoE, 2, { gasta: 0.3 }); f_relieve(R, 213, 112, 'loto', C.lapis, 2, { gasta: 0.3 }); for (let x = S.x0 + 3; x < S.x1 - 2; x++) f_ps(R, x, 156, F_PIE[2], 0.8);
  for (let k = 0; k < 60; k++) { const x = S.x0 + 3 + h(k, 1, 722) * (S.x1 - S.x0 - 8), y = S.y0 + 3 + h(k, 2, 722) * 60; for (let j = 0; j < 4; j++) { f_ps(R, x + j, y + j * 1.6, F_PIE[2], 0.45); f_ps(R, x + j + 1, y + j * 1.6, C.piedraL, 0.5); } }
  // la ranura de las cuñas en la cara de arriba
  for (let j = 0; j <= S.d; j++) { const x = Math.round(160 + (S.d - 6 - j) * -1 + 0), X = 156 + j; for (let i = 0; i < 3; i++) R.pset(X + i, S.y0 - j, i === 2 ? C.piedraL : F_PIE[i ? 1 : 0]); }
  R.usar(prev); return (f_cinB = b);
}

const f_cinG = (t, o) => { const g = o.golpe ?? (t / 1.3) % 1; return g - Math.floor(g); };

// la fase de cada mazo desde su último golpe (0–1) y su ángulo: se queda en la cuña, sube, espera y cae acelerando
const f_mazoA = (p) => (p < 0.07 ? 0 : p < 0.5 ? f_sv(0.07, 0.5, p) : p < 0.78 ? 1 + Math.sin((p - 0.5) / 0.28 * Math.PI) * 0.06 : 1 - Math.pow((p - 0.78) / 0.22, 2));

function f_cinMazos(t, o) { const g = f_cinG(t, o), S = F_CIN, hund = Math.round((o.raja ?? 0.35) * 3); return [1, -1].map((d, i) => { const p = ((g - S.golpes[i]) % 1 + 1) % 1, a = o.solo && i ? 1 : f_mazoA(p), an = lerp(-0.2, -2.25, a), mano = [160 - d * lerp(27, 33, a), lerp(79, 72, a) + hund * (1 - a)], cab = [mano[0] + d * Math.cos(an) * 25, mano[1] + Math.sin(an) * 25]; return { mano: mano.map(Math.round), cabeza: cab.map(Math.round), ang: an, dir: d, fase: p }; }); }

// f_mazo: el mazo de madera, con el mango desde la mano y la cabeza cruzada con su aro de bronce
function f_mazo(R, m) { const [x0, y0] = m.mano, ca = Math.cos(m.ang) * m.dir, sa = Math.sin(m.ang), P = (u, v, c) => { const x = x0 + ca * u - sa * v * m.dir, y = y0 + sa * u + ca * v * m.dir; for (const [i, j] of [[0, 0], [0.5, 0], [0, 0.5]]) f_ps(R, x + i, y + j, c); };
  for (let u = -5; u <= 25; u += 0.5) for (let v = -2; v <= 2; v += 0.5) P(u, v, Math.abs(v) > 1.4 ? f_K : v < 0 ? F_MAD[5] : F_MAD[3]);
  for (let v = -9.5; v <= 9.5; v += 0.5) for (let u = 18.5; u <= 31.5; u += 0.5) { const b = Math.abs(v) > 8.7 || u < 19.3 || u > 30.7; P(u, v, b ? f_K : Math.abs(Math.abs(v) - 5.5) < 1 ? (u < 23 ? C.oroL : C.oroS) : u < 22 ? F_MAD[5] : u > 28 ? F_MAD[1] : Math.floor(v * 1.3 + 40) % 5 === 0 ? F_MAD[2] : F_MAD[3 + (u < 25 ? 1 : 0)]); } }

// el patio de la cantera, detrás del bloque: columnas a medio quitar, muros, andamios y montones
function f_cinFondo(R) { return f_fijo(R, 'cin-fondo', () => {
  const nie = (c) => z_mez(c, C.cielo2, 0.3), P = F_PIE.map(nie), PA = F_PIE.map((c) => z_mez(c, C.cielo1, 0.42));
  f_lejos(R, 108, 116); f_suelo(R, 116, 179, { cs: F_ARE.map((c, i) => z_mez(c, F_PIE[Math.min(6, i + 1)], 0.5)), ast: 0, tono: 0.08 });
  f_panio(R, 0, 70, 84, 128, { hil: 8, lar: 18, luz: 0.7, sem: 31, cs: PA, falta: (i, j) => j < 6 - Math.floor(f_vn(i * 0.9 + 3, 1, 723) * 7) }); f_panio(R, 226, 64, 319, 130, { hil: 8, lar: 18, luz: 0.66, sem: 32, cs: PA, falta: (i, j) => j < 5 - Math.floor(f_vn(i * 0.8 + 9, 2, 723) * 6) });
  for (const [x, k, c] of [[14, 'rey', 0], [40, 'dama', 1], [246, 'rey', 3], [276, 'ibis', 0], [300, 'dama', 1]]) f_relieve(R, x, 104, k, nie(F_PIN[c]), 1, { gasta: 0.3, tn: nie });
  f_columna(R, 22, 62, 136, 8, { cs: P, tn: nie, sem: 1 }); f_columna(R, 58, 88, 137, 8, { cs: P, tn: nie, rota: true, sem: 2 }); f_columna(R, 262, 104, 138, 8, { cs: P, tn: nie, rota: true, sem: 3 }); f_columna(R, 300, 58, 139, 8, { cs: P, tn: nie, sem: 4 });
  for (let x = 4; x <= 40; x++) for (let y = 54; y <= 61; y++) R.pset(x, y, y === 54 ? P[6] : y === 61 ? P[1] : (x - 4) % 19 === 0 ? P[2] : P[x > 34 + (y & 3) ? 3 : 5]);
  // el andamio de la derecha
  for (const x of [232, 254, 284]) R.linea(x, 74, x, 138, nie(F_MAD[2])), R.linea(x + 1, 74, x + 1, 138, nie(F_MAD[4])); for (const y of [84, 106]) for (let j = 0; j < 3; j++) R.linea(230, y + j, 288, y + j, nie(j === 0 ? F_MAD[5] : j === 1 ? F_MAD[3] : F_MAD[1])); R.linea(232, 106, 254, 84, nie(F_MAD[3])); R.linea(254, 138, 284, 106, nie(F_MAD[3]));
  for (const [x, y, w, a, k] of [[36, 142, 18, 9, 1], [50, 146, 14, 8, 2], [2, 146, 20, 11, 3], [272, 144, 20, 10, 4], [296, 148, 18, 10, 5], [280, 134, 14, 7, 6]]) f_bloque(R, x, y, w, a, { cs: P, sem: k, tn: nie });
}); }

// f_capa: el suelo de astillas que sube (c 0–1), en pasos, cada uno en su búfer
const f_capaY = (x, c) => 163 - c * (5 + 9 * f_vn(x / 24, 3, 725) + 4 * f_vn(x / 7, 4, 725)) - c * 7 * Math.exp(-Math.pow((x - 70) / 26, 2)) - c * 7 * Math.exp(-Math.pow((x - 256) / 24, 2));

function f_capa(R, c) { const n = Math.round(f_cl(c) * 16); return f_fijo(R, 'cin-capa' + n, () => { const u = n / 16; if (u > 0) for (let x = 0; x < 320; x++) { const a = Math.round(f_capaY(x, u)); for (let y = a; y < 180; y++) { const v = 0.8 - f_sv(a, 180, y) * 0.12 + (f_vn(x / 3.4, y / 2.2, 726) - 0.5) * 0.75 - (y - a < 1 ? -0.2 : 0); R.pset(x, y, f_ram(F_PIE, v, x, y, 0.9)); } }
  const L = []; for (let k = 0; k < 430; k++) { if (h(k, 1, 727) > 0.12 + u * 0.95) continue; const x = h(k, 2, 727) * 324 - 2, y0 = f_capaY(Math.max(0, Math.min(319, x)), u), y = y0 + 1 + Math.pow(h(k, 3, 727), 0.9) * (181 - y0), p = f_cl((y - 145) / 35); L.push([x, y, (1.6 + p * 6.5) * (0.5 + h(k, 4, 727) * 0.9), h(k, 5, 727)]); } L.sort((a, b) => a[1] - b[1]); for (const [x, y, s, k] of L) f_astilla(R, x, y, s, k); }); }

function f_cincel(R, t, o) {
  const S = F_CIN, raja = f_cl(o.raja ?? 0.35), capa = f_cl(o.capa ?? 0.5), nie = (c) => z_mez(c, C.cielo2, 0.24);
  R.copiar(f_fijo(R, 'cin-cielo', () => f_aire(R, 116, 'dia'))); f_cirros(R, t, 22, 'dia', 3); f_nubes(R, t, [[60, 52, 74, 2.2, 11], [196, 40, 52, 3.4, 12], [300, 60, 60, 1.6, 13], [140, 74, 34, 5, 14]]); f_aves(R, t, [[40, 40, 9, 1], [52, 45, 9, 2], [220, 58, -7, 3]]);
  f_grua(R, 70, 137, 92, 24, t, { lado: -1, tn: nie, tk: 'n', carga: 'bloque', u: 0.3 + 0.25 * Math.sin(t * 0.6) });
  f_sobre(R, f_cinFondo(R));
  // la vida del fondo: los que pican arriba, la grúa, los que se llevan las cestas y las carretas
  const G = (x, y, a, q) => f_gente(R, x, y, t, a, { ...q, tn: nie, tk: 'n' });
  G(30, 53, 13, { k: 1, pica: true, dir: -1 }); G(58, 91, 13, { k: 2, pica: true, dir: 1 }); G(242, 83, 13, { k: 3, pica: true, dir: 1 }); G(272, 83, 13, { k: 4, carga: 'cesta', anda: true, dir: Math.sin(t) > 0 ? 1 : -1 }); G(268 + Math.sin(t * 0.5) * 12, 105, 13, { k: 5, carga: 'bloque', anda: true, dir: Math.cos(t * 0.5) > 0 ? 1 : -1 });
  for (let k = 0; k < 7; k++) { const x = ((k * 58 + t * 11) % 400) - 40; G(x, 137 + (k % 3), 14, { k: k + 30, anda: true, carga: ['cesta', 'bloque', 'cesta', ''][k % 4], dir: 1 }); }
  { const x = 360 - ((t * 13 + 60) % 460); f_carreta(R, x, 143, t, { s: 0.6, dir: -1, anda: true, carga: 'bloques', tn: nie, tk: 'n', k: 3, guia: true }); }
  for (let k = 0; k < 4; k++) f_polvo(R, [30, 60, 244, 262][k], [52, 90, 84, 104][k], (t * 0.9 + k * 0.27) % 1, 8, C.piedraL);
  // la sombra del bloque y el bloque, en dos mitades
  for (let y = S.y1 + 1; y < S.y1 + 12; y++) for (let x = S.x0 + (y - S.y1) * 2; x < S.x1 + S.d + 14; x++) if (((x + y) & 1) || y < S.y1 + 7) f_ps(R, x, y, f_K, 0.34);
  const b = f_cinBloque(R), B = R.buf, dx = Math.round(f_sv(0.8, 1, raja) * 7), cae = dx > 0 ? 1 : 0;
  for (let y = S.y0 - S.d - 2; y <= S.y1 + 1; y++) { const cx = y >= S.y0 ? f_rajaX(y) : 157 + (S.y0 - y), largo = (y - S.y0 + S.d) / (S.y1 - S.y0 + S.d), abre = f_cl((raja * 1.12 - largo) * 3), g = abre > 0 ? Math.max(0, Math.round(abre * raja * 3.2)) : -1;
    for (let x = S.x0 - 2; x <= S.x1 + S.d + 3; x++) { const c = b[y * 320 + x]; if (!c) continue; const der = x > cx, X = der ? x + dx : x, Y = der && dx > 3 && x > S.x1 - 40 ? y : y; if (g >= 0 && y >= S.y0 && Math.abs(x - cx) <= g / 2 + 0.5) { if (!dx) B[Y * 320 + X] = Math.abs(x - cx) > g / 2 - 0.5 && g > 1 ? (der ? C.piedraL : F_PIE[1]) : F_PIE[0]; continue; } if (X < 320) B[Y * 320 + X] = der && dx && x < cx + 2 ? C.piedraL : c; }
    if (dx > 1 && y >= S.y0) for (let x = Math.round(cx); x <= cx + dx; x++) if (x < cx + dx * 0.45) B[y * 320 + x] = f_ram(F_PIE, 0.24 + h(x, y, 728) * 0.2, x, y, 0.8); }
  // las ramas de la raja
  if (raja > 0.3) for (const [y0, d, L] of [[106, 1, 15], [118, -1, 19], [134, 1, 22], [146, -1, 13]]) { const u = f_cl((raja * 1.2 - (y0 - 78) / 82) * 3); let x = f_rajaX(y0) + (d > 0 ? dx : 0), y = y0; for (let i = 0; i < L * u; i++) { x += d; y += (h(i, y0, 729) - 0.3) * 1.5; f_ps(R, x, y, F_PIE[0], 0.9); f_ps(R, x, y + 1, C.piedraL, 0.7); } }
  f_sobre(R, f_capa(R, capa), 130);
  // las piedrecitas que siguen rodando por el montón
  for (let k = 0; k < 9; k++) { const u = (t * 0.7 + k * 0.23) % 1, d = k & 1 ? 1 : -1, x = (d > 0 ? 238 : 74) + d * (4 + u * (20 + h(k, 1, 730) * 30)); f_astilla(R, x, Math.min(178, f_capaY(Math.max(0, Math.min(319, x)), capa) + u * 9), 2 + h(k, 2, 730) * 3, (u * 5 + k * 0.3) % 1); }
  const mz = f_cinMazos(t, o);
  return { suelo: 90, sueloAbajo: 165, bloque: [S.x0, S.y0 - S.d, S.x1 + S.d, S.y1], cuna: [160, 80], canteros: [{ x: 110, suelo: 90, dir: 1, mano: mz[0].mano }, { x: 195, suelo: 90, dir: -1, mano: mz[1].mano }], mazos: mz, golpes: S.golpes, libre: [[20, 62], [252, 300]] };
}

// f_esquirla: una astilla en el aire: una lasca afilada de largo s que gira (an), con una cara al sol, la otra en sombra y el filo oscuro para que se lea contra el cielo
function f_esquirla(R, x, y, s, an) {
  if (s < 2.6) { R.pset(Math.round(x), Math.round(y), C.piedraL); R.pset(Math.round(x) + 1, Math.round(y), C.piedraL); R.pset(Math.round(x), Math.round(y) + 1, F_PIE[3]); if (s > 2) R.pset(Math.round(x) + 1, Math.round(y) + 1, F_PIE[2]); return; }
  const ca = Math.cos(an), sa = Math.sin(an), G = (q) => [[-0.62, 0.05], [-0.08, -0.36], [0.68, -0.08], [0.16, 0.34]].map(([u, v]) => [x + (u * ca - v * sa) * q, y + (u * sa + v * ca) * q]);
  R.poligono(G(s + 2.2), hex('#8c745a')); R.poligono(G(s), (i, j) => ((i - x) * -sa + (j - y) * ca > 0.1 * s ? (Math.cos(an) > 0 ? F_PIE[3] : C.piedraL) : Math.cos(an) > 0 ? C.piedraL : F_PIE[4]));
}

// lo que va delante de los canteros: la cuña, los mazos, el fogonazo y las astillas que vuelan
function f_cincelD(R, t, o) {
  const raja = f_cl(o.raja ?? 0.35), capa = f_cl(o.capa ?? 0.5), hund = Math.round(raja * 3), dura = o.dura ?? 1.3, mz = f_cinMazos(t, o), cy = 80 + hund;
  // la cuña de bronce, con la cabeza machacada, y dos cuñas de madera más atrás en la ranura
  for (const [x, y] of [[166, 85], [170, 81]]) { for (let j = 0; j < 6; j++) for (let i = -2 + (j >> 2); i <= 2 - (j >> 2); i++) R.pset(x + i, y - 6 + j, i === -2 + (j >> 2) ? F_MAD[5] : j === 0 ? F_MAD[4] : F_MAD[2]); }
  for (let j = 2; j <= 13 - hund; j++) { const w = 3; for (let i = -w - 1; i <= w + 1; i++) R.pset(160 + i, cy + j, Math.abs(i) > w ? f_K : i < -w * 0.4 ? C.oroL : i < w * 0.3 ? C.oro : C.oroS); } for (let i = -5; i <= 5; i++) { if (Math.abs(i) < 5) R.pset(160 + i, cy - 2, f_K); for (let j = -1; j <= 2; j++) R.pset(160 + i, cy + j, Math.abs(i) === 5 ? (j < 2 ? f_K : 0) || R.pget(160 + i, cy + j) : j === -1 ? (i < 2 ? C.oroL : C.oro) : j === 2 ? C.oroS : i < -1 ? C.oroL : i < 2 ? C.oro : C.oroS); }
  for (const m of mz) f_mazo(R, m);
  // cada golpe: el fogonazo, el anillo de polvo y la lluvia
  mz.forEach((m, n) => { if (o.solo && n) return; const T = m.fase * dura, u = m.fase;
    f_polvo(R, 160, cy + 6, u * 1.6, 17, C.piedraL);
    for (let k = 0; k < 64; k++) { const a = -Math.PI * (0.04 + 0.92 * h(k, n, 731)), cerca = k % 9 === 0, v = (cerca ? 70 : 44) + h(k, n, 732) * 92, tt = T - h(k, n, 733) * 0.04, x = 160 + Math.cos(a) * v * tt * 1.15, y = cy - 1 + Math.sin(a) * v * tt + 0.5 * 190 * tt * tt; if (tt < 0) continue;
      const enc = x > F_CIN.x0 && x < F_CIN.x1 + 12, piso = cerca ? 176 : enc && k % 3 ? 90 : f_capaY(Math.max(0, Math.min(319, x)), capa) + 2 + h(k, 5, 734) * 10; if (y > piso) { if (k % 3 === 0 && !enc) f_ps(R, x, piso, C.piedraL); continue; }
      const s = cerca ? 6 + h(k, n, 735) * 4 : 1.8 + Math.pow(h(k, n, 735), 1.6) * 5; if (y > 58 && y < 92 && s > 2.4 && (Math.abs(x - 118) < 12 || Math.abs(x - 202) < 12)) continue; f_esquirla(R, x, y, s, h(k, 1, 736) * 6.28 + tt * (5 + h(k, 2, 736) * 9) * (k & 1 ? 1 : -1)); if (tt < 0.35 && !cerca) { f_ps(R, x - Math.cos(a) * 3, y - Math.sin(a) * 3, C.piedraL, 0.7); f_ps(R, x - Math.cos(a) * 5, y - Math.sin(a) * 5, C.piedraL, 0.4); } } });
  // el fogonazo del golpe, encima de todo: una estrella blanca y dorada con su anillo
  for (const m of mz) { if ((o.solo && m.dir < 0) || m.fase > 0.13) continue; const f = 1 - m.fase / 0.13, y0 = cy - 3; for (let k = 0; k < 8; k++) { const an = k * Math.PI / 4 + 0.12, L = (k & 1 ? 13 : 25) * (0.55 + f * 0.45); for (let i = 0; i <= L; i += 0.5) { const w = (1 - i / L) * (k & 1 ? 2.2 : 3.4) * (0.4 + f * 0.6); for (let q = -w; q <= w; q += 0.5) f_ps(R, 160 + Math.cos(an) * i - Math.sin(an) * q, y0 + Math.sin(an) * i + Math.cos(an) * q, Math.abs(q) > w - 1 ? C.fuego : Math.abs(q) > w - 2 ? C.fuegoL : hex('#ffffff')); } } R.disco(160, y0, 5 * f + 2, C.fuegoL); R.disco(160, y0, 4 * f + 1, hex('#ffffff')); const r = 16 + (1 - f) * 22; for (let k = 0; k < 70; k++) { const an = k / 70 * Math.PI * 2; if (k % 3) f_ps(R, 160 + Math.cos(an) * r * 1.3, y0 + Math.sin(an) * r * 0.75, C.fuegoL, f * 0.8); } }
  // las astillas grandes del primer término
  for (const [x, y, s, k] of [[14, 179, 16, 0.3], [40, 181, 12, 0.7], [288, 180, 15, 0.6], [310, 178, 12, 0.2], [262, 181, 10, 0.8]]) f_astilla(R, x, y, s, k);
}

const F_ARET = ['#4a2838', '#6e3c40', '#96564a', '#bc7450', '#dc9458', '#f0b46c', '#fcd692'].map(hex), F_PIET = ['#4e3648', '#74505c', '#9c7068', '#c49474', '#e4b888', '#f8d8a4', '#fff0c8'].map(hex);

const f_tar = (c) => z_mez(c, hex('#e8743c'), 0.3);

function f_resto(R, t, o) {
  R.copiar(f_fijo(R, 'res-cielo', () => { f_aire(R, 112, 'tarde'); }));
  f_cirros(R, t, 30, 'tarde', 2); f_sol(R, 84, 88, 13, 'tarde');
  for (let k = 0; k < 9; k++) { const y = 70 + k * 4, L = 60 - k * 3, x0 = 84 - L / 2 + Math.sin(t * 0.3 + k) * 6; if (k % 2) for (let i = 0; i < L; i++) if (Math.sin(i / L * Math.PI) > 0.25) f_ps(R, x0 + i, y + Math.round(Math.sin(i * 0.15 + k)), F_CIE.tarde[1][k % 3], 0.6); }
  f_nubes(R, t, [[-10, 46, 96, 2.4, 21], [120, 60, 70, 1.5, 22], [214, 40, 62, 3.6, 23], [300, 70, 84, 1.2, 24], [70, 30, 40, 5, 25]], 'tarde'); f_aves(R, t, [[20, 56, 11, 1], [30, 60, 11, 2], [40, 57, 11, 3], [10, 62, 11, 4], [52, 62, 11, 5]], hex('#4a2444'));
  f_sobre(R, f_fijo(R, 'res-fijo', () => {
    f_lejos(R, 108, 116, { tn: (c) => z_mez(c, hex('#8a3a58'), 0.5), palmas: 34 }); piramideAdobe(R, 232, 113, 96, 46, { hora: 'tarde' });
    f_suelo(R, 113, 179, { cs: F_ARET, tono: 0.02 });
    // las hiladas de cimientos a ras de suelo: se adivina la planta
    for (const [y, x0, x1, s] of [[121, 20, 200, 3], [130, 0, 280, 5], [145, 0, 110, 8]]) for (let x = x0; x < x1; x += Math.round(s * 2.4)) if (f_vn(x / 26, y, 740) + h(x, y, 740) * 0.5 > 0.86) f_bloque(R, x + h(x, 1, 740) * 6, y + Math.round(h(x, 2, 740) * 4), Math.round(s * (0.7 + h(x, 3, 740) * 1.6)), Math.max(1, Math.round(s * (0.25 + h(x, 4, 740) * 0.4))), { d: Math.max(1, Math.round(s * 0.4)), cs: F_PIET, sem: x });
    f_astillas(R, 114, 180, 300, 41, { tn: f_tar, gr: 1.1, deja: (x, y) => Math.abs(y - 160) < 3 && x > 176 && x < 214 });
    for (let k = 0; k < 24; k++) { const x = h(k, 1, 741) * 320, y = 124 + h(k, 2, 741) * 54, L = 10 + (y - 120) * 0.4; for (let i = 0; i < L; i++) if ((i + k) % 3) f_ps(R, x + i, y + Math.sin(i * 0.4) * 0.8, F_ARET[k & 1 ? 1 : 5], 0.35); }
  // las sombras largas y los tres pedazos de columna
  const som = (x, y, w, L) => { for (let i = 0; i < L; i++) for (let j = 0; j < w; j++) { const X = x + i, Y = y + j * 0.55 + i * 0.1; if (((X + Math.round(Y)) & 1) || i < L * 0.7) f_ps(R, X, Y, hex('#4a2444'), 0.3 * (1 - i / L * 0.5)); } };
  som(168, 139, 20, 60); som(54, 134, 14, 54); som(262, 156, 16, 50);
    f_columna(R, 48, 110, 143, 9, { rota: true, cs: F_PIET, tn: f_tar, sem: 5 });
    f_tumbada(R, 114, 153, 54, 12, { cs: F_PIET, tn: f_tar, cara: -1, pinta: true, sem: 8, luzCara: 0.96 });
    // el capitel volcado, con sus hojas pintadas
    f_tumbada(R, 236, 168, 26, 10, { cs: F_PIET, tn: f_tar, cara: -1, cap: true, sem: 12, luzCara: 0.92 });
    // el trozo de relieve: media figura y un cocodrilo partido
    f_bloque(R, 72, 171, 32, 20, { d: 6, cs: F_PIET, sem: 77, tn: f_tar }); f_relieve(R, 77, 153, 'rey', f_tar(C.lapis), 1, { gasta: 0.2, tn: f_tar }); f_relieve(R, 89, 157, 'loto', f_tar(C.rojoE), 1, { gasta: 0.2, tn: f_tar }); 
  }));
  for (const [x, y, n, a] of [[34, 146, 5, 7], [178, 154, 6, 8], [108, 172, 5, 7], [274, 169, 6, 9], [206, 132, 4, 5], [20, 170, 7, 10], [306, 158, 5, 8], [146, 176, 5, 7]]) f_mata(R, x + (1.5 + Math.sin(t * 0.9)) * 0, y, t * 1.6, n, a, [hex('#5a4030'), hex('#8a6438'), hex('#d89a50')]);
  // la lagartija: quieta, mueve la cabeza, y de pronto corre por la columna
  { const c = (t % 7) / 7, u = c < 0.5 ? 0 : c < 0.6 ? f_sv(0.5, 0.6, c) : c < 0.92 ? 1 : 1 - f_sv(0.92, 1, c), d = c >= 0.9 ? -1 : 1, cx = Math.round(lerp(128, 154, u)), cy = 128, co = (c > 0.5 && c < 0.6) || c > 0.92, L = hex('#3e5a34'), LL = hex('#7a9a48'); for (let i = -4; i <= 4; i++) { R.pset(cx + i, cy, L); if (Math.abs(i) < 4) R.pset(cx + i, cy - 1, i & 1 ? LL : L); } for (let i = 0; i < 8; i++) R.pset(cx - d * (5 + i), cy - Math.round(Math.sin(i * 0.7 + t * (co ? 20 : 2)) * 0.7), L); const al = !co && Math.sin(t * 5) > 0.3 ? 1 : 0; for (let i = 0; i < 3; i++) { R.pset(cx + d * (5 + i), cy - 1 - al, L); R.pset(cx + d * (5 + i), cy - 2 - al, LL); } R.pset(cx + d * 6, cy - 2 - al, f_K); for (const p of [-3, 3]) { const z = co ? Math.round(Math.sin(t * 24 + p)) : 0; R.pset(cx + p + z, cy + 1, L); R.pset(cx + p - z + 1, cy - 2, L); } }
  // el viento: hilos de arena que corren a ras de suelo, el polvo y una pluma que pasa
  for (let k = 0; k < 26; k++) { const v = 52 + h(k, 1, 743) * 60, x = ((h(k, 2, 743) * 420 + t * v) % 420) - 60, y = 118 + h(k, 3, 743) * 60, L = 14 + h(k, 4, 743) * 28; for (let i = 0; i < L; i++) if ((i + k) % 4 && Math.sin(i / L * Math.PI) > 0.3) f_ps(R, x + i, y + Math.sin((x + i) * 0.09 + k) * 1.4, C.arenaL, 0.5); }
  for (let k = 0; k < 4; k++) { const u = (t * 0.16 + k * 0.27) % 1, x = -30 + u * 380, y = 126 + k * 13; for (let q = 0; q < 6; q++) { const r = 5 + q % 3 * 2, X = x + q * 6 - 14, Y = y - Math.abs(Math.sin(q + t)) * 5; for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j < r * r && z_bay(Math.round(X + i), Math.round(Y + j)) < 0.3) f_ps(R, X + i, Y + j, C.arenaL, 0.4); } }
  return { suelo: 160, horizonte: 112, sol: [84, 88], columnas: [[39, 110, 57, 143], [108, 129, 168, 153], [232, 152, 270, 168]], relieve: [72, 145, 110, 171], lagartija: [128, 128], piramide: [232, 67], libre: [[176, 214], [4, 26]] };
}

function f_restoD(R, t, o) { for (const [x, y, s, k] of [[8, 181, 13, 0.4], [30, 181, 9, 0.7], [196, 182, 12, 0.3], [226, 181, 8, 0.8], [312, 180, 14, 0.5]]) f_astilla(R, x, y, s, k, { tn: f_tar }); f_mata(R, 300, 180, t * 1.6, 7, 13, [hex('#5a4030'), hex('#8a6438'), hex('#d89a50')]); }

// f_BASES: lo que se apoya en el suelo y junto a lo que alguien puede pasar: [x0, y0, x1, y1 (donde pisa), nombre], para el aviso PIES de medir-planos --orden
const f_BASES = {
  'esquina general': [[0, 30, 104, 156, 'el coloso'], [4, 146, 24, 158, 'un sillar'], [70, 150, 88, 160, 'un sillar'], [100, 136, 136, 168, 'la nariz'], [150, 139, 172, 152, 'un sillar'], [166, 147, 183, 156, 'un sillar'], [220, 60, 244, 150, 'una columna'], [246, 141, 272, 157, 'un sillar'], [258, 100, 282, 151, 'una columna rota'], [292, 146, 311, 158, 'un sillar']],
  'mostrador general': [[14, 26, 18, 158, 'un poste'], [24, 141, 48, 157, 'la cuerda'], [230, 137, 270, 160, 'las losas'], [268, 26, 272, 158, 'un poste'], [288, 126, 318, 152, 'el burro']],
  'fila general': [[60, 106, 92, 118, 'una columna'], [214, 128, 236, 141, 'un sillar'], [238, 135, 255, 146, 'un sillar'], [288, 124, 307, 136, 'un sillar']],
  'fila cerca': [[6, 150, 30, 166, 'un sillar'], [14, 132, 48, 150, 'un capitel'], [36, 122, 62, 146, 'la rueda de la grúa'], [268, 153, 294, 170, 'un sillar'], [294, 158, 316, 173, 'un sillar']],
  'siglos general': [],
  'pueblito general': [[0, 102, 54, 142, 'una casa'], [64, 96, 127, 142, 'una casa'], [34, 149, 76, 164, 'el banco'], [84, 152, 108, 169, 'la mesa'], [151, 132, 178, 146, 'el horno'], [277, 146, 304, 169, 'el tocón de la cabra']],
  'cincel general': [[2, 132, 25, 146, 'un sillar'], [272, 131, 295, 144, 'un sillar'], [296, 135, 317, 148, 'un sillar']],
  'resto general': [[36, 110, 60, 143, 'la columna de pie'], [109, 128, 168, 153, 'la columna'], [72, 145, 110, 171, 'el relieve'], [231, 146, 268, 168, 'el capitel']],
};

const F_VISTAS = { esquina: { general: f_esquina }, mostrador: { general: f_mostrador }, fila: { general: f_filaG, cerca: f_filaC }, pueblito: { general: f_pueblito }, siglos: { general: f_siglos }, cincel: { general: f_cincel }, resto: { general: f_resto } };

const F_DELANTE = { esquina: { general: f_esquinaD }, mostrador: { general: f_mostradorD }, fila: { general: f_filaGD, cerca: f_filaCD }, pueblito: { general: f_pueblitoD }, cincel: { general: f_cincelD }, resto: { general: f_restoD } };

// g_enMano(R, que, x, y, t, o): LO QUE SE COGE EN HAWARA, para pintarlo en la mano (x, y) que devuelve R.actor(…, { sostiene }).mano. que: 'olla' (la misma de barro del cuartito) | 'astilla' (la
//   piedrita blanca, que brilla) | 'estatuilla' (dorada, de pie en su peana) | 'tiesto' (rojo, con su banda pintada) | 'escoba' (de palma, de la mano al suelo: o.suelo, la fila; o.dir; barre
//   sola con t, o con o.u −1…1) | 'cesta' (o.lleno: 'astillas' | 'arena')
export function g_enMano(R, que, x, y, t, o = {}) {
  x = Math.round(x); y = Math.round(y); const k = g_x('#2c1a1c'), d = o.dir ?? 1, bri = (i, j) => { const v = Math.sin(t * 3 + x * 0.1); if (v > 0.55) { R.pset(x + i, y + j, g_x('#ffffff')); if (v > 0.8) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) R.pset(x + i + a, y + j + b, g_x('#fff4c8')); } };
  if (que === 'olla') { g_vasija(R, x, y + 1, 13, 11, g_BARROS[4], { olla: 1, asas: 1, banda: g_x('#8a3a22'), sombra: false }); bri(-3, -7); }
  if (que === 'astilla') { g_laja(R, x - 6, y - 1, 13, 9, 12, g_BLANCA, { k, suelta: true }); bri(-1, -7); }
  if (que === 'tiesto') { R.poligono([[x - 5, y - 7], [x + 4, y - 8], [x + 6, y - 3], [x + 1, y + 1], [x - 4, y - 1]], k); R.poligono([[x - 4, y - 6], [x + 3, y - 7], [x + 5, y - 3], [x + 1, y], [x - 3, y - 1]], (a, b) => (b === y - 4 ? g_x('#f0dcb0') : a > x + 2 ? g_x('#a04a28') : b < y - 5 ? g_x('#f0a060') : g_x('#cc6e3c'))); bri(-2, -6); }
  if (que === 'estatuilla') { const F = ['..kkk..', '.kLOOk.', 'kLOOOSk', 'kLOkOSk', 'kSOOOSk', '.kLOSk.', 'kLOOOSk', 'kLkOkSk', '.kLOSk.', '.kLOSk.', '.kLOSk.', 'kkkkkkk', 'kLOOOSk', 'kkkkkkk']; const c = { k, L: C.oroL, O: C.oro, S: C.oroS }; F.forEach((f, j) => { for (let i = 0; i < 7; i++) if (f[i] !== '.') R.pset(x - 3 + i, y - 13 + j, c[f[i]]); }); bri(-1, -10); }
  if (que === 'escoba') { const s = o.suelo ?? y + 9, u = o.u ?? Math.sin(t * 5 + x * 0.05), px = Math.round(x + d * (5 + u * 4)); R.linea(x - d * 3, y - 9, px - d, s - 5, k); R.linea(x - d * 3 + 1, y - 9, px - d + 1, s - 5, g_x('#b88050')); R.linea(x - d * 3 + 2, y - 9, px - d + 2, s - 5, k); for (let j = 0; j < 6; j++) { const m = 1 + Math.round(j * 0.75), lad = Math.round(-u * j * 0.35); for (let i = -m - 1; i <= m + 1; i++) R.pset(px + lad * d + i, s - 5 + j, Math.abs(i) > m ? k : j === 0 ? g_x('#a83a2e') : (i + j) & 1 ? g_x('#e0b860') : g_x('#a87c30')); } }
  if (que === 'cesta') g_cesta(R, x - 7, y + 1, 15, 8, o.lleno ?? null, k);
}

// g_fijo(R, k, f): lo que no se mueve se pinta una vez en un búfer (con la clave k) y se guarda; g_pega: lo copia encima dejando ver lo que ya hay donde el búfer
//   está vacío; g_x: el color de un '#rrggbb', guardado
const g_CAJA = new Map(), g_HEX = new Map();

const g_x = (s) => { let c = g_HEX.get(s); if (c === undefined) g_HEX.set(s, c = hex(s)); return c; };

const g_fijo = (R, k, f) => { let b = g_CAJA.get(k); if (!b) { b = R.nuevo(); const prev = R.usar(b); f(b); R.usar(prev); g_CAJA.set(k, b); } return b; };

const g_pega = (R, b) => { const B = R.buf; for (let i = 0; i < 57600; i++) if (b[i]) B[i] = b[i]; };

const g_guarda = (k, f) => { let b = g_CAJA.get(k); if (!b) g_CAJA.set(k, b = f()); return b; };

const g_01 = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u), g_sua = (u) => { u = g_01(u); return u * u * (3 - 2 * u); };

// ruido suave (g_vn), en tres octavas (g_fbm), y el color de una rampa (de oscuro a claro) para un valor 0–1, tramado (tr)
const g_vn = (x, y, k = 0) => { const i = Math.floor(x), j = Math.floor(y), u = g_sua(x - i), v = g_sua(y - j); return (h(i, j, k) * (1 - u) + h(i + 1, j, k) * u) * (1 - v) + (h(i, j + 1, k) * (1 - u) + h(i + 1, j + 1, k) * u) * v; };

const g_fbm = (x, y, k = 0) => g_vn(x, y, k) * 0.56 + g_vn(x * 2.1, y * 2.1, k + 1) * 0.29 + g_vn(x * 4.3, y * 4.3, k + 2) * 0.15;

const g_tono = (r, v, x, y, tr = 0.2) => r[Math.max(0, Math.min(r.length - 1, Math.floor((v + (z_bay(x, y) - 0.5) * tr) * r.length)))];

const g_r = (...a) => a.map(g_x);

// LAS LUCES de cada vista: el cielo (de arriba al horizonte), las rampas de arena, adobe y astilla (de sombra a luz), la bruma, las nubes [sombra, cuerpo, luz] y el contorno
const g_LUZ = {
  manana: { cielo: g_r('#4a86c4', '#6ca2d2', '#92bedc', '#bcd6da', '#e2e2c4', '#fbe2a8', '#ffd488'), arena: g_r('#5c4450', '#8a6058', '#b6845c', '#dcac6c', '#f4cc8c', '#ffe8b8'), adobe: g_r('#3e2a32', '#5e403a', '#845a42', '#aa7c54', '#d0a26e', '#f0cc92'), bruma: g_x('#f4dcb4'), nube: g_r('#e0b8a0', '#f8dcb8', '#fff4d8'), k: g_x('#33222a') },
  dia: { cielo: g_r('#2a78c2', '#4592d2', '#68aee0', '#92cbea', '#bfe2ec', '#e6eeda'), arena: g_r('#5a4238', '#84624a', '#b08656', '#d6ac6a', '#efce90', '#feecc0'), adobe: g_r('#38261e', '#583c2c', '#7e5a3c', '#a67c54', '#caa070', '#e8ca9a'), bruma: g_x('#d8dcd0'), nube: g_r('#a8c8dc', '#dcecf0', '#ffffff'), k: g_x('#2c1e1c') },
  palido: { cielo: g_r('#82b0c6', '#9ec4d0', '#bad6d8', '#d2e2da', '#e8ead4', '#f6eccc'), arena: g_r('#5e4a42', '#886a54', '#b28e64', '#d4b07c', '#ecd09c', '#fbeac4'), adobe: g_r('#3c2a24', '#5c4232', '#805e42', '#a67e58', '#c89e72', '#e6c698'), bruma: g_x('#e8e4cc'), nube: g_r('#c4d4d0', '#ecefdc', '#fffbea'), k: g_x('#30221e') },
  mediodia: { cielo: g_r('#1c5eae', '#2c78c4', '#4896d8', '#72b6e6', '#a6d6ee', '#d4ece8'), arena: g_r('#4c3634', '#745242', '#a67a4e', '#d4a864', '#f2d090', '#fff0c8'), adobe: g_r('#32201c', '#50342a', '#74503a', '#9e7450', '#c89c6c', '#ecce9c'), bruma: g_x('#d4dcd4'), nube: g_r('#9cc2dc', '#d8ecf4', '#ffffff'), k: g_x('#281a1a') },
  tarde: { cielo: g_r('#5684b4', '#7e9eb8', '#aebab0', '#dccca0', '#f4d68c', '#ffde90', '#ffe6a4'), arena: g_r('#4c3440', '#785048', '#a8764c', '#d69e58', '#f2c074', '#ffe0a0'), adobe: g_r('#36222a', '#563834', '#7e543c', '#aa784a', '#d29e60', '#f4ca84'), bruma: g_x('#f6d49a'), nube: g_r('#d69c80', '#f4cc98', '#fff0c0'), k: g_x('#2c1a22') },
  zanja: { cielo: g_r('#2670b6', '#408eca', '#66aeda', '#96cce4', '#c6e4e2'), arena: g_r('#4e362c', '#74523a', '#9a7046', '#c09056', '#dcb06e', '#f4d498'), adobe: g_r('#38241c', '#583a28', '#7c5638', '#a2764e', '#c69a6a', '#e6c692'), bruma: g_x('#d0dcd4'), nube: g_r('#a4c6da', '#daecf0', '#ffffff'), k: g_x('#2a1c1a') },
  blanco: { cielo: g_r('#1a5aa4', '#2e74bc', '#4a94d2', '#76b6e4', '#aad8f0', '#d8eef0'), arena: g_r('#5a5460', '#8a8080', '#b4a898', '#d8ccb4', '#f0e6d0', '#fffaec'), adobe: g_r('#38261e', '#583c2c', '#7e5a3c', '#a67c54', '#caa070', '#e8ca9a'), bruma: g_x('#dcecec'), nube: g_r('#9ac0de', '#d6eaf6', '#ffffff'), k: g_x('#3a3240') },
  ocaso: { cielo: g_r('#3a4684', '#625694', '#96648e', '#cc767c', '#f09266', '#ffb860', '#ffdc80'), arena: g_r('#38243e', '#5e364a', '#925048', '#c8784a', '#f0a45c', '#ffd088'), adobe: g_r('#2c1a30', '#4a2c3c', '#744440', '#a8664a', '#dc9656', '#ffcc7c'), bruma: g_x('#f8a868'), nube: g_r('#8a4c7a', '#e07a6a', '#ffcc80'), k: g_x('#26162a') },
};

const g_BLANCA = g_r('#6a5c58', '#94867a', '#bcae9a', '#dcd0ba', '#f2ead6', '#fffaee'), g_BLANCAO = g_r('#5a3a48', '#8c5c58', '#c08c6c', '#e8bc8c', '#ffe0ac', '#fff4cc');

// g_cielo(R, L, hor, k, sol): el cielo tramado de una luz hasta la fila hor, ondulado con ruido para que no haga franjas; sol = [x, y, radio, halo]: el disco y su resplandor
function g_cielo(R, L, hor, k = 0, sol = null) {
  const c = L.cielo, n = c.length - 1;
  for (let y = 0; y <= Math.min(179, hor); y++) for (let x = 0; x < 320; x++) {
    let f = Math.pow(y / hor, 0.92) * n + (g_vn(x / 46, y / 11, 700 + k) - 0.5) * 0.7;
    if (sol) { const g = 1 - Math.hypot(x - sol[0], (y - sol[1]) * 1.15) / sol[3]; if (g > 0) f += g * g * 2.6; }
    f = Math.max(0, Math.min(n - 0.001, f)); const i = Math.floor(f);
    R.pset(x, y, c[f - i > z_bay(x, y) ? i + 1 : i]);
  }
  if (sol) { const [sx, sy, r] = sol, a = z_mez(c[n], g_x('#fffbe0'), 0.6);
    for (let j = -r - 3; j <= r + 3; j++) for (let i = -r - 3; i <= r + 3; i++) { const d = Math.hypot(i, j); if (d <= r) R.pset(sx + i, sy + j, d < r - 2 ? g_x('#fffdec') : g_x('#fff2b4')); else if (d <= r + 3 && (i + j & 1) === 0 && sy + j < hor) R.pset(sx + i, sy + j, a); } }
}

// g_nubes(R, t, k, L, o): una capa de nubes que corre: una tira de ruido de 512 px (guardada) con luz arriba, cuerpo y sombra abajo. o.y0, o.alto, o.sx y o.sy (el tamaño
//   de los bultos), o.um (cuánto cielo queda libre, 0–1), o.v (px/s). Bajo la barra del año no hay luz, y detrás de Atom van muy apagadas
function g_nubes(R, t, k, L, o) {
  const { y0, alto, sx = 34, sy = 8, um = 0.58, v = 2 } = o, W = 512;
  const T0 = g_guarda('nube' + k, () => {
    const D = new Float32Array(W * alto), Q = new Uint8Array(W * alto), per = Math.round(W / sx), nz = (x, y, e, s) => { const p = per * e, u = x / W * p, w = y / sy * e, i = Math.floor(u), j = Math.floor(w), a = g_sua(u - i), b = g_sua(w - j), H = (q, r) => h(((q % p) + p) % p, r, s); return (H(i, j) * (1 - a) + H(i + 1, j) * a) * (1 - b) + (H(i, j + 1) * (1 - a) + H(i + 1, j + 1) * a) * b; };
    for (let y = 0; y < alto; y++) for (let x = 0; x < W; x++) { const m = (y + 0.5) / alto; D[y * W + x] = nz(x, y, 1, 710 + k) * 0.55 + nz(x, y, 2, 711 + k) * 0.3 + nz(x, y, 5, 712 + k) * 0.15 - um - Math.pow(Math.abs(m - 0.5) * 2, 3) * 0.25; }
    const d = (x, y) => (y < 0 || y >= alto ? -1 : D[y * W + ((x + W) % W)]);
    for (let y = 0; y < alto; y++) for (let x = 0; x < W; x++) { const e = d(x, y); if (e < 0 || (e < 0.012 && (x + y) & 1)) continue; Q[y * W + x] = d(x - 1, y - 2) < 0.005 || d(x, y - 1) < 0 ? 3 : d(x + 1, y + 2) < 0.012 ? 1 : e > 0.05 && z_bay(x, y) < e * 5 ? 3 : 2; }
    return Q; });
  const off = Math.floor(t * v) + (o.off ?? 0), [a, b, c] = L.nube;
  for (let y = 0; y < alto; y++) { const Y = y0 + y; if (Y < 0 || Y > (o.hasta ?? 179)) continue; for (let x = 0; x < 320; x++) { const q = T0[y * W + ((x + off) & 511)]; if (!q) continue;
    let p = q === 3 ? c : q === 2 ? b : a; const at = Math.max(g_01((272 - x) / 34), g_01((Y - 44) / 12)), li = g_01((Y - 13) / 10); let f = (0.2 + 0.8 * at) * (0.25 + 0.75 * li) * (o.f ?? 1); f = Math.floor(f * 8 + z_bay(x, Y)) / 8; if (f <= 0) continue; if (f < 1) p = z_mez(R.pget(x, Y), p, f);
    R.pset(x, Y, p); } }
}

// g_piramide: T.piramideAdobe con el aire de por medio: o.aire 0–1 la acerca al color de la bruma de la luz (y más abajo que arriba)
function g_piramide(R, cx, base, w, alto, L, o) {
  const b = R.nuevo(), prev = R.usar(b), r = piramideAdobe(R, cx, base, w, alto, o); R.usar(prev);
  for (let i = 0; i < 57600; i++) if (b[i]) { const y = (i / 320) | 0, a = (o.aire ?? 0) * (0.55 + 0.45 * (y - base + alto) / alto); R.pset(i % 320, y, a > 0 ? z_mez(b[i], o.tinte ?? L.bruma, a) : b[i]); }
  return r;
}

// g_traza(R, S): EL TERRENO EN PERSPECTIVA, con sus muros y sus sombras de verdad. Las medidas, en metros (un chibi, 1,65). S.hor: la fila del horizonte; S.F: el objetivo; S.alt: lo
//   alto que está la cámara; S.H(x, z): el alto del suelo; S.cajas [{ x0, x1, y0, y1, z0, z1, m }]: muros y losas; S.sol: hacia dónde está el sol; S.L: la luz; S.color(p): el color de un punto
//   (o null para el de siempre: arena rizada, ladrillo). Devuelve { p(X, Y, Z) → [x, y, px por metro], prof }. No pinta el cielo: vale para un búfer transparente
function g_traza(R, S) {
  const { hor, F, alt, H, L, cajas = [], lejos = 320, cx = 160, ox = 0 } = S, n = 57600, P = new Float32Array(n).fill(1e9), Q = new Int16Array(n), K = new Uint8Array(n);
  const m = Math.hypot(...S.sol), [sx, sy, sz] = S.sol.map((q) => q / m);
  for (let x = 0; x < 320; x++) { const dx = (x + 0.5 - cx) / F; let yb = 180;
    for (let z = S.cerca ?? 3; z < lejos && yb > 0; z *= 1.006) { const a = H(ox + dx * z, z), y1 = Math.ceil(hor + (alt - a) * F / z - 0.5); if (y1 >= yb) continue;
      for (let y = Math.max(0, y1); y < yb; y++) { const i = y * 320 + x; P[i] = z; Q[i] = 1; } yb = y1; } }
  cajas.forEach((c, k) => { let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9; for (const z of [c.z0, c.z1]) { for (const X of [c.x0, c.x1]) { const u = cx + (X - ox) * F / z; u0 = Math.min(u0, u); u1 = Math.max(u1, u); } for (const Y of [c.y0, c.y1]) { const v = hor + (alt - Y) * F / z; v0 = Math.min(v0, v); v1 = Math.max(v1, v); } }
    for (let y = Math.max(0, Math.floor(v0)); y <= Math.min(179, Math.ceil(v1)); y++) for (let x = Math.max(0, Math.floor(u0)); x <= Math.min(319, Math.ceil(u1)); x++) {
      const dx = (x + 0.5 - cx) / F + 1e-9, dy = -(y + 0.5 - hor) / F + 1e-9, a0 = (c.x0 - ox) / dx, a1 = (c.x1 - ox) / dx, b0 = (c.y0 - alt) / dy, b1 = (c.y1 - alt) / dy, ta = Math.min(a0, a1), tb = Math.min(b0, b1), t0 = Math.max(c.z0, ta, tb), t1 = Math.min(c.z1, Math.max(a0, a1), Math.max(b0, b1)), i = y * 320 + x;
      if (t0 > t1 || t0 >= P[i]) continue; P[i] = t0; Q[i] = k + 2; K[i] = t0 === ta ? 1 : t0 === tb ? 2 : 0; } });
  const umbra = (X, Y, Z, yo) => { for (let k = 0; k < cajas.length; k++) { const c = cajas[k]; if (k === yo || X < c.x0 - 9 || X > c.x1 + 9 || Z < c.z0 - 9 || Z > c.z1 + 9) continue; const a0 = (c.x0 - X) / (sx || 1e-9), a1 = (c.x1 - X) / (sx || 1e-9), b0 = (c.y0 - Y) / sy, b1 = (c.y1 - Y) / sy, d0 = (c.z0 - Z) / (sz || 1e-9), d1 = (c.z1 - Z) / (sz || 1e-9); if (Math.min(Math.max(a0, a1), Math.max(b0, b1), Math.max(d0, d1)) > Math.max(0.03, Math.min(a0, a1), Math.min(b0, b1), Math.min(d0, d1))) return true; }
    for (let q = 0.35; q < 26; q *= 1.45) { const y = Y + sy * q; if (H(X + sx * q, Z + sz * q) > y + 0.04) return true; } return false; };
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x, q = Q[i]; if (!q) continue;
    let z = P[i]; const dx = (x + 0.5 - cx) / F, X = ox + dx * z, Y = alt - (y + 0.5 - hor) * z / F, e = F / z; let l, cara, base = 0, ladera = false;
    if (q === 1) { const d = 0.06 + z * 0.004, a = H(X - d, z) - H(X + d, z), b = H(X, z - d) - H(X, z + d), g = Math.hypot(a, 2 * d, b); l = (a * sx + 2 * d * sy + b * sz) / g; ladera = 2 * d / g < 0.5; cara = 3; if (ladera) l = Math.max(l, 0) * 0.9 + 0.08; }
    else { cara = K[i]; l = cara === 2 ? sy : cara === 1 ? Math.max(0, (X > (cajas[q - 2].x0 + cajas[q - 2].x1) / 2 ? 1 : -1) * sx) : Math.max(0, -sz); base = Y - H(X, z); }
    const som = l <= 0 || umbra(X, q === 1 && !ladera ? H(X, z) + 0.03 : Y, cara === 0 ? z - 0.02 : z, q - 2), pp = { X, Y, Z: z, x, y, e, l: Math.max(0, l), som, cara, ladera, m: q === 1 ? 'suelo' : cajas[q - 2].m ?? 'adobe', base, alt };
    let c = S.color ? S.color(pp) : null; if (c === undefined || c === null) c = pp.m === 'suelo' ? g_cArena(pp, L) : g_cAdobe(pp, L);
    // la cresta: un filo de luz donde una loma tapa a lo que hay detrás; y el contorno de los muros
    if (y > 0) { const ar = P[i - 320]; if (ar > z * 1.12) c = q > 1 ? z_mez(c, L.adobe[5], 0.45) : som ? c : z_mez(c, L.arena[5], 0.4); }
    if (q > 1 && x > 0 && x < 319 && e > 5 && (P[i - 1] > z * 1.05 || P[i + 1] > z * 1.05)) c = z_mez(c, L.k, 0.5);
    const br = g_01((z - (S.b0 ?? 40)) / ((S.b1 ?? 220) - (S.b0 ?? 40))) * (S.bm ?? 0.5); if (br > 0.02) c = z_mez(c, L.bruma, Math.floor(br * 6 + z_bay(x, y)) / 6);
    R.pset(x, y, c); }
  return { p: (X, Y, Z) => [cx + (X - ox) * F / Z, hor + (alt - Y) * F / Z, F / Z], prof: P, que: Q };
}

// g_cArena y g_cAdobe: el color de un punto de arena (rizos del viento a la escala que se ve, manchas, chinas y guijarros) y de un muro de ladrillo de barro (hiladas, llagas, ladrillos
//   de distinto tono, enlucido a parches, la arena que se amontona al pie y el canto de arriba comido)
function g_cArena(p, L, rampa = L.arena) {
  const { X, Z, x, y, e, l, som, alt } = p, pv = e * Math.max(0.6, alt) / Z; let la = 0.45; while (la * pv < 3 && la < 1.3) la *= 1.6;
  let v = som ? 0.2 + l * 0.12 : 0.34 + l * 0.56; v += (g_vn(X * 0.22, Z * 0.22, 640) - 0.5) * 0.14 + (g_vn(X * 0.9, Z * 0.7, 641) - 0.5) * 0.06;
  const f = g_01((la * pv - 2.2) / 1.4) * g_01((g_vn(X * 0.16 + 7, Z * 0.2, 644) - 0.34) * 4);
  if (f > 0.1) { const r = Math.sin((Z + X * 0.12 + Math.sin(X * 0.5 + Z * 0.1) * 0.6 * la + g_vn(X * 0.4, Z * 0.4, 642) * 2.6 * la) * 6.283 / la); if (r > 0.62) v += 0.06 * f; else if (r < -0.7) v -= 0.09 * f; }
  const q = h(x, y, 643); if (q > 0.9955) v -= 0.28; else if (q > 0.991) v += 0.14; else if (h(x - 1, y, 643) > 0.9955) v -= 0.14;
  return g_tono(rampa, v, x, y, 0.11);
}

// g_malla(H, x0, x1, z0, z1, d): la misma altura del suelo, guardada en una cuadrícula de d metros (para que g_traza no la calcule millones de veces)
function g_malla(H, x0, x1, z0, z1, d) { const nx = Math.ceil((x1 - x0) / d) + 2, nz = Math.ceil((z1 - z0) / d) + 2, A = new Float32Array(nx * nz); for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) A[j * nx + i] = H(x0 + i * d, z0 + j * d); return (X, Z) => { const u = Math.max(0, Math.min(nx - 1.001, (X - x0) / d)), v = Math.max(0, Math.min(nz - 1.001, (Z - z0) / d)), i = u | 0, j = v | 0, a = u - i, b = v - j, q = j * nx + i; return (A[q] * (1 - a) + A[q + 1] * a) * (1 - b) + (A[q + nx] * (1 - a) + A[q + nx + 1] * a) * b; }; }

// g_duna(X, Z, [cx, cz, alto, wl, wr, lz, s]): una duna con su filo, que corre hacia el fondo (s: cuánto se tuerce): la espalda larga a la izquierda y la cara de caída, corta, a la derecha
const g_duna = (X, Z, [cx, cz, a, wl, wr, lz, s]) => { const q = X - cx - s * (Z - cz) - Math.sin(Z * 0.21 + cx) * lz * 0.12, u = q < 0 ? 1 + q / wl : 1 - q / wr; return u <= 0 ? 0 : a * Math.exp(-(((Z - cz) / lz) ** 2)) * (q < 0 ? g_sua(u) : u); };

function g_cAdobe(p, L) {
  const { X, Y, Z, x, y, e, l, som, cara, base } = p;
  if (cara === 2) { let v = som ? 0.26 : 0.42 + l * 0.52; v += (h(Math.floor(X * 3), Math.floor(Z * 3), 650) - 0.5) * 0.2; if (h(x, y, 651) > 0.93) v -= 0.18; if (g_vn(X * 1.3, Z * 1.3, 652) > 0.66) return g_tono(L.arena, v + 0.04, x, y); return g_tono(L.adobe, v, x, y); }
  if (base < 0.1 + g_vn((X + Z) * 1.6, 0, 653) * 0.34) return g_cArena({ ...p, l: l * 0.8 + 0.1 }, L);
  const u = cara === 1 ? Z : X, hb = 0.23, lb = 0.56, f = Y / hb, fi = Math.floor(f), w = u / lb + (fi & 1) * 0.5, wi = Math.floor(w); let v = som ? 0.2 + l * 0.1 : 0.32 + l * 0.52;
  if (g_fbm(u * 0.55, Y * 0.8, 654) > 0.6) { v += 0.07 + (g_vn(u * 4, Y * 4, 655) - 0.5) * 0.1; if (h(x, y, 656) > 0.96) v -= 0.16; }   // el enlucido que queda
  else { v += (h(fi, wi, 657) - 0.5) * 0.26; const px = 1 / (e * hb), py = 1 / (e * lb), nit = g_01((e * hb - 1.6) / 1.4);
    if (f - fi < px) v -= 0.22 * nit + 0.04; else if (w - wi < py) v -= 0.18 * nit; else if (f - fi > 1 - px) v += 0.08 * nit; }
  return g_tono(L.adobe, v, x, y, 0.12);
}

// g_muro(H, x0, z0, x1, z1, alto, k, o): un murete de ladrillo por tramos de 0,8 m, a lo largo de x o de z, con la coronación comida a escalones y algún hueco (o.hueco: cuánto; o.g, el grueso;
//   o.nivel: la coronación a esa altura en vez de seguir el suelo). Devuelve cajas para g_traza
function g_muro(H, x0, z0, x1, z1, alto, k, o = {}) {
  const c = [], g = o.g ?? 0.5, enX = Math.abs(x1 - x0) > Math.abs(z1 - z0), d = enX ? x1 - x0 : z1 - z0, n = Math.max(1, Math.round(Math.abs(d) / (o.tramo ?? 0.8)));
  for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n, X0 = enX ? x0 + d * a : x0 - g / 2, X1 = enX ? x0 + d * b : x0 + g / 2, Z0 = enX ? z0 - g / 2 : z0 + d * a, Z1 = enX ? z0 + g / 2 : z0 + d * b;
    if (h(i, k, 660) < (o.hueco ?? 0.08)) continue; const s = H((X0 + X1) / 2, (Z0 + Z1) / 2), com = Math.floor((g_vn(i * 0.45, k, 661) * 1.1 + h(i, k, 662) * 0.3) * 4) / 4 * (o.comido ?? 0.6), y1 = (o.nivel ?? s + alto) - com * alto; if (y1 < s + 0.08) continue;
    c.push({ x0: Math.min(X0, X1), x1: Math.max(X0, X1), z0: Math.min(Z0, Z1), z1: Math.max(Z0, Z1), y0: s - 1, y1 }); }
  return c;
}

// g_lasca(u, v, k): LA TEXTURA DE LAS ASTILLAS en corte: lascas angulosas echadas unas sobre otras; devuelve el valor 0–1 del punto (en unidades de lasca): la cara de cada una con su tono,
//   el canto de arriba con luz, el de abajo en sombra, y el hueco oscuro entre ellas
function g_lasca(u, v, k = 0) {
  const ci = Math.floor(u), cj = Math.floor(v); let m1 = 9, m2 = 9, id = 0, A = 0, B = 0, bb = 1, aa = 1;
  for (let j = cj - 1; j <= cj + 1; j++) for (let i = ci - 1; i <= ci + 1; i++) { const q = h(i, j, 670 + k), an = (h(i, j, 671 + k) - 0.5) * 1.5, ca = Math.cos(an), sa = Math.sin(an), dx = u - i - 0.15 - h(i, j, 672 + k) * 0.7, dy = v - j - 0.15 - h(i, j, 673 + k) * 0.7, a = 0.55 + q * 0.42, b = 0.3 + h(i, j, 674 + k) * 0.3, U = dx * ca + dy * sa, V = -dx * sa + dy * ca, d = Math.max(Math.abs(U) / a, Math.abs(V) / b, (Math.abs(U + V * 0.4) / a + Math.abs(V) / b) * 0.7);
    if (d < m1) { m2 = m1; m1 = d; id = q; A = U; B = V; bb = b; aa = a; } else if (d < m2) m2 = d; }
  if (m1 > 1.02) return 0.12; if (m2 - m1 < 0.1) return 0.3;
  let w = 0.66 + id * 0.26; if (B < -bb * 0.45) w += 0.14; else if (B > bb * 0.5) w -= 0.2; if (A > aa * 0.6) w -= 0.1; if (id > 0.7 && Math.floor((A * 1.2 + B) * 7 + 40) % 3 === 0 && Math.abs(A) < aa * 0.5) w -= 0.12;   // las marcas del cincel
  return w;
}

// g_piedra(R, x, y, w, a, k, r, o): UNA ASTILLA de caliza suelta apoyada en la fila y, de w px de ancho y a de alto: tres caras (arriba, de frente y la de la sombra), canto de luz, marcas de cincel y
//   su sombra pegada. o.som: la dirección de la sombra (1, a la derecha), o.k: el contorno (sin él, no lleva); r: la rampa
function g_piedra(R, x, y, w, a, k, r, o = {}) {
  x = Math.round(x); y = Math.round(y); const s = o.som ?? 1;
  if (w < 5) { const c = r[4 + (h(k, 1, 680) > 0.5 ? 1 : 0)]; for (let i = 0; i < w; i++) R.pset(x + i, y, r[2]); for (let j = 1; j < Math.max(2, a); j++) for (let i = 0; i < w - (j > 1 ? 1 : 0); i++) R.pset(x + i, y - j, i === (s > 0 ? w - 1 : 0) ? r[3] : c); if (o.sombra !== false) R.pset(x + (s > 0 ? w : -1), y, z_mez(R.pget(x + (s > 0 ? w : -1), y), r[0], 0.6)); return; }
  const q = (i) => h(k, i, 681), W = w / 2, cx = x + W, f = (i, j) => [cx + i * W * s, y + 0.5 - j * a];
  const lb = f(-1, 0.02), lu = f(-0.88 + q(1) * 0.2, 0.42 + q(2) * 0.3), tl = f(-0.34 + q(3) * 0.3, 1), tr = f(0.36 + q(4) * 0.3, 0.8 + q(5) * 0.18), rr = f(1, 0.34 + q(6) * 0.2), rb = f(0.82, 0), c1 = f(0.12 + q(7) * 0.28, 0.5 + q(8) * 0.12), c0 = f(0.3, -0.02);
  if (o.sombra !== false) for (let j = 0; j <= Math.max(1, a * 0.14); j++) for (let i = -W + 1; i <= W + a * 0.5 - j * 2; i++) { const X = Math.round(cx + i * s), Y = y + j; R.pset(X, Y, z_mez(R.pget(X, Y), o.oscuro ?? r[0], 0.55)); }
  const T0 = (v) => (X, Y) => g_tono(r, v + (h(X >> 1, Y, 682 + (k & 7)) - 0.5) * 0.1, X, Y, 0.14), poly = [lb, lu, tl, tr, rr, rb];
  if (o.k) for (const [i, j] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) R.poligono(poly.map(([X, Y]) => [X + i, Y + j]), o.k);
  R.poligono([lb, lu, c1, c0], T0(0.74)); R.poligono([c1, tr, rr, rb, c0], T0(0.48)); R.poligono([lu, tl, tr, c1], T0(0.97));
  R.linea(Math.round(lu[0]), Math.round(lu[1]), Math.round(c1[0]), Math.round(c1[1]), r[5]); if (w > 9) { R.linea(Math.round(c1[0]), Math.round(c1[1]), Math.round(c0[0]), Math.round(c0[1]) - 1, r[3]); for (let i = 0; i < Math.floor(w / 6); i++) { const X = Math.round(lb[0] + (c1[0] - lb[0]) * (0.2 + i * 0.2)), Y = Math.round(y - a * (0.12 + 0.1 * (i % 2))); R.linea(X, Y, X + s * 2, Y - Math.max(2, Math.round(a * 0.16)), r[2]); R.pset(X + s, Y, r[3]); } }
}

// g_laja(R, x, y, w, a, k, r, o): UNA ASTILLA GRANDE y plana, de cantos vivos: la cara de arriba con los surcos del cincel y dos cantos de frente, uno a la luz y otro en sombra; para el primer término
function g_laja(R, x, y, w, a, k, r, o = {}) {
  const q = (i) => h(k, i, 684), es = q(9) > 0.5, X = (u) => Math.round(x + (es ? 1 - u : u) * w), Y = (v) => Math.round(y - v * a), A = [X(0), Y(0.36 + q(1) * 0.12)], B = [X(0.2 + q(2) * 0.16), Y(0.94)], D = [X(0.78 + q(3) * 0.12), Y(1)], E = [X(1), Y(0.5 + q(4) * 0.12)], F = [X(0.52 + q(5) * 0.18), Y(0.26)], A1 = [X(0.05), Y(0.06)], F1 = [F[0], Y(-0.02)], E1 = [X(0.96), Y(0.18)];
  if (!o.suelta) for (let i = -2; i < w + a * 0.4; i++) { const Q = Math.round(x + i); for (let j = 0; j < 3; j++) if (j < 2 || (Q & 1)) R.pset(Q, y + j, z_mez(R.pget(Q, y + j), o.k ?? r[0], 0.5)); }
  const p = [A, B, D, E, E1, F1, A1], tn = (v) => (px, py) => g_tono(r, v + (g_vn(px * 0.3, py * 0.5, 685 + (k & 7)) - 0.5) * 0.14, px, py, 0.12);
  if (o.k) for (const [i, j] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) R.poligono(p.map(([m, n]) => [m + i, n + j]), o.k);
  R.poligono([A, F, F1, A1], tn(es ? 0.42 : 0.7)); R.poligono([F, E, E1, F1], tn(es ? 0.7 : 0.42)); R.poligono([A, B, D, E, F], tn(0.95));
  const n = Math.floor(w / 5); for (let i = 1; i < n; i++) { const u = i / n, sx = lerp(lerp(A[0], F[0], u), lerp(B[0], D[0], u), 0.18 + (i % 3) * 0.16), sy = lerp(lerp(A[1], F[1], u), lerp(B[1], D[1], u), 0.18 + (i % 3) * 0.16); R.linea(sx, sy, sx + (es ? -2 : 2), sy - a * 0.26, r[3]); R.linea(sx + 1, sy, sx + (es ? -1 : 3), sy - a * 0.26, r[5]); }
  R.linea(A[0], A[1], F[0], F[1], r[5]); R.linea(F[0], F[1], E[0], E[1], r[5]); R.linea(F[0], F[1] + 1, F1[0], F1[1] - 1, r[3]);
}

// g_gente(R, x, suelo, a, t, o): un obrero pequeño de fondo (galabiya y turbante) de a px de alto (5–16), con los pies en (x, suelo). o.dir, o.anda, o.cesta (en la cabeza; o.blanca, con
//   astillas), o.cava (la azada sube y baja), o.barre, o.ropa, o.k (contorno, para los de más de 11 px), o.tn: la bruma, una función color → color
const g_ROPAS = g_r('#e8dcc4', '#5a7ab0', '#c8b48c', '#8a5a4a', '#7a9a8a', '#d8c4a4');

function g_gente(R, x, suelo, a, t, o = {}) {
  x = Math.round(x); suelo = Math.round(suelo); a = Math.round(a); const tn = o.tn ?? ((c) => c), d = o.dir ?? 1, k = o.ropa ?? 0, ropa = tn(g_ROPAS[k % 6]), rS = tn(z_mez(g_ROPAS[k % 6], g_x('#4a3040'), 0.35)), piel = tn(g_x('#8a5636')), blanco = tn(g_x('#f6eee0')), paso = o.anda ? Math.floor(t * 5 + x * 0.3) % 2 : 0;
  const p = (i, j, c) => R.pset(x + i * d, suelo - j, c), caja = (i0, i1, j0, j1, c) => { for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) p(i, j, c); };
  const an = Math.max(1, Math.round(a * 0.15)), cab = Math.max(1, Math.round(a * 0.2)), cu = a - cab - Math.max(1, Math.round(a * 0.1));
  if (o.k) { caja(-an - 1, an + 1, 0, cu + 1, o.k); caja(-Math.ceil(cab / 2) - 1, Math.ceil(cab / 2) + 1, cu, a + 1, o.k); }
  if (a < 7) { caja(0, 0, 0, cu, ropa); p(1, 1, rS); caja(0, 1, 1, cu - 1, ropa); p(1, cu - 1, rS); p(0, cu + 1, piel); p(0, a, blanco); p(paso, 0, piel); }
  else {
    p(-an + paso, 0, piel); p(an - paso, 0, piel);
    for (let j = 1; j <= cu; j++) { const q = Math.round(an + (1 - j / cu) * a * 0.06); for (let i = -q; i <= q; i++) p(i, j, i < q * 0.2 - 0.4 || j === cu ? (i === -q ? rS : ropa) : i === q ? ropa : z_mez(ropa, blanco, 0.12)); }
    for (let j = cu + 1; j <= cu + cab; j++) for (let i = -Math.floor(cab / 2); i <= Math.ceil(cab / 2) - (cab % 2 ? 1 : 0); i++) p(i, j, piel); const w = Math.max(1, Math.ceil(cab / 2)); caja(-w, w - 1, a - (o.cesta || a < 10 ? 0 : cab >> 1), a, blanco); if (a > 10) { p(-w, a - (o.cesta ? 0 : cab >> 1), tn(g_x('#b8a48c'))); p(1, cu + Math.max(1, cab - 1), tn(g_x('#2c1a1c'))); p(-1, cu + 1, tn(g_x('#5e3824'))); }
  }
  const hy = Math.round(cu * 0.82);
  if (o.cava) { const s = (t * 1.1 + x * 0.17) % 1, u = s < 0.6 ? s / 0.6 : 1 - (s - 0.6) / 0.4, mx = Math.round(an + 2 + (1 - u) * 2), my = Math.round(hy - 2 + u * a * 0.45); R.linea(x + an * d, suelo - hy, x + mx * d, suelo - my, piel); R.linea(x + mx * d, suelo - my, x + (mx + Math.round(a * 0.28)) * d, suelo - my - Math.round((u * 2 - 1) * a * 0.3), tn(g_x('#6a4428'))); p(mx + Math.round(a * 0.28), my + Math.round((u * 2 - 1) * a * 0.3) - 1, tn(g_x('#5a5a68'))); }
  if (o.barre) { const s = Math.sin(t * 5 + x) * a * 0.18; R.linea(x + an * d, suelo - hy, Math.round(x + (an + a * 0.3 + s) * d), suelo - 1, tn(g_x('#7a4e2a'))); for (let i = -1; i <= 1; i++) R.pset(Math.round(x + (an + a * 0.3 + s) * d + i), suelo, tn(g_x('#caa050'))); }
  if (o.cesta) { const w = Math.max(1, Math.round(a * 0.24)), c = tn(g_x('#c08a48')), cs = tn(g_x('#7e5428')), al = Math.max(1, Math.round(a * 0.2)), ll = o.blanca ? tn(g_x('#fffaf0')) : tn(g_x('#e0b878')); if (o.k) caja(-w - 1, w + 1, a + 1, a + al + 1, o.k);
    for (let j = 1; j <= al; j++) { const q = w - (j === 1 && w > 1 ? 1 : 0); for (let i = -q; i <= q; i++) p(i, a + j, (i + j) & 1 && a > 9 ? cs : i > q * 0.4 ? cs : c); } const m = a > 9 ? 2 : 1; for (let j = 1; j <= m; j++) { const q = w - j; if (o.k) { p(-q - 1, a + al + j, o.k); p(q + 1, a + al + j, o.k); } for (let i = -q; i <= q; i++) p(i, a + al + j, ll); } if (o.k) for (let i = -w + m; i <= w - m; i++) p(i, a + al + m + 1, o.k);
    if (a > 8) { const hx = an + 1; R.linea(x + hx * d, suelo - Math.round(cu * 0.8), x + (w) * d, suelo - a - 1, piel); } }
}

// g_burro(R, x, suelo, t, o): EL BURRO, a la escala de los chibis (34 px de largo y 27 con las orejas), con la grupa en x y las pezuñas en la fila suelo. o.dir; o.anda: anda (las cuatro patas a su
//   tiempo y la cabeza que asiente); o.carga: 'cajas' | 'baul' | 'tienda' | 'cestas' | 'silla' (la de montar de lado); o.masca; o.P: la rampa del pelo; o.ladea: la sombra larga [px, color]
const G_BURRO = ['......................kk.kk', '.....................kalkask', '.....................kamkask', '.....................kamkask', '......................kakask', '.....................kkaaaakk', '....................knaaaaaaakk', '...................knnaalkaaaaakk', '..................knnaaaakaaaallmk', '..kkkkkkkkkkkkkkkknnaaaaasaaalmmmk', '.kalllllllllllllllaaaaasskkmmmhmk', 'kaalaaaaaaaaaaaaaaaaaaask.kkmmmk', 'kaaaaaaaaaaaaaaaaaaaaask....kkk', 'kaaaaaaaaaaaaaaaaaaaask', 'kasaaaaaaaaaaaaaaaaaask', 'kssaaaaaaaaaaaaaaaaassk', 'ksssaaammmmmmmmmaaasssk', '.kssskmmmmmmmmkksssskk', '..kkk.kkkkkkkk..kkkk'];

function g_burro(R, x, suelo, t, o = {}) {
  const d = o.dir ?? 1, C0 = o.P ?? { k: '#2c2028', a: '#9a8880', s: '#6e5c5c', l: '#c0aea0', m: '#f0e4d2', n: '#46363c', h: '#241a20' }, c = {}; for (const q in C0) c[q] = g_x(C0[q]);
  x = Math.round(x); const y0 = suelo - 26, bob = o.anda ? Math.round(Math.sin(t * 7 + x * 0) * 0.8) : 0, X = (i) => (d > 0 ? x + i : x + 33 - i), p = (i, j, q) => R.pset(X(i), y0 + j, q);
  const bra = (i0, j0, i1, j1, q) => R.linea(X(i0), y0 + j0, X(i1), y0 + j1, q), oreja = Math.sin(t * 1.9 + x * 0.4) > 0.86 ? 1 : 0, masca = o.masca && Math.floor(t * 5) % 2 ? 1 : 0;
  // las patas: las de allá en sombra, y luego las de acá
  for (const [i, f, lejos] of [[6, 0.5, 1], [19, 0, 1], [3, 0, 0], [16, 0.5, 0]]) { const u = o.anda ? (t * 1.15 + f + (i > 10 ? 0.22 : 0)) % 1 : 0, dx = o.anda ? Math.round(Math.cos(u * 6.283) * 3) : 0, al = o.anda && u > 0.5 ? Math.round(Math.sin((u - 0.5) * 6.283) * 2) : 0;
    for (let j = 17; j <= 26 - al; j++) { const g = (j - 17) / 9, q = Math.round(i + dx * g * (al ? 1.1 : 1)), w = j < 20 ? 3 : 2; p(q - 1, j, c.k); for (let m = 0; m < w; m++) p(q + m, j, j >= 25 - al ? c.h : lejos ? c.s : m === w - 1 ? c.s : j > 22 ? c.m : c.a); p(q + w, j, c.k); } if (al) p(Math.round(i + dx), 27 - al, c.h); }
  // la cola, con su pincel
  const co = Math.sin(t * 2.6 + x) * 2.2; for (let j = 0; j < 9; j++) { const q = Math.round(-1 - Math.min(2, j * 0.4) + co * j / 9); p(q, 11 + j, j > 5 ? c.n : c.s); p(q - 1, 11 + j, c.k); if (j > 5) p(q + 1, 11 + j, c.n); }
  // el cuerpo, el cuello y la cabeza
  G_BURRO.forEach((f, j) => { for (let i = 0; i < f.length; i++) { const q = f[i]; if (q === '.') continue; const cab = i >= 18 && j < 13, or = j < 5 && i < 25 ? oreja : 0; p(i - or, j + (cab ? bob : 0) + (masca && i > 26 && j > 9 ? 1 : 0), c[q]); } });
  if (bob > 0) for (let i = 18; i < 23; i++) p(i, 9, c.a); if ((t + x * 0.13) % 3.1 < 0.12) p(25, 7 + bob, c.a);   // parpadea
  bra(20, 9 + bob, 29, 9 + bob, g_x('#a83a2e')); bra(26, 6 + bob, 27, 10 + bob, g_x('#a83a2e')); p(26, 6 + bob, g_x('#f0b838'));   // la cabezada
  // la manta de rayas con flecos y la carga
  const K = c.k, tela0 = (i0, i1, j0, j1) => { for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) p(i, j, [g_x('#c0402e'), g_x('#c0402e'), g_x('#f0d49a'), g_x('#2c6a8a'), g_x('#f0d49a')][(i - i0) % 5]); for (let i = i0; i <= i1; i += 2) p(i, j1 + 1, g_x('#f0d49a')); };
  if (o.carga) tela0(5, 17, 9, 14);
  const caja = (i0, j0, i1, j1, a, s, l) => { for (let j = j0 - 1; j <= j1 + 1; j++) for (let i = i0 - 1; i <= i1 + 1; i++) p(i, j, i < i0 || i > i1 || j < j0 || j > j1 ? K : j === j0 ? l : (j - j0) % 3 === 2 ? s : i === i1 ? s : a); for (const i of [i0 + 1, i1 - 1]) for (let j = j0; j <= j1; j++) p(i, j, j === j0 ? l : j % 3 === 0 ? K : l); };
  const M = [g_x('#b8844a'), g_x('#7e5428'), g_x('#e4b878')], Q = [g_x('#8a4a2c'), g_x('#5c2c1e'), g_x('#b87048')], gir = o.anda ? Math.round(Math.sin(t * 7 + 1) * 0.6) : 0;
  if (o.carga === 'cajas') { caja(6, 1 + gir, 16, 7 + gir, ...M); caja(4, 9, 11, 15, M[0], M[1], M[2]); caja(12, 9, 18, 14, Q[0], Q[1], Q[2]); bra(5, 8, 17, 8, g_x('#e8d8b0')); bra(11, 0 + gir, 11, 15, g_x('#e8d8b0')); }
  if (o.carga === 'baul') { for (let j = 0; j <= 9; j++) for (let i = 3; i <= 19; i++) { const b = j === 0 ? 2 : j === 1 ? 1 : 0; if (i < 3 + b || i > 19 - b) continue; const bo = j === 0 || j === 9 || i === 3 + b || i === 19 - b; p(i, j + gir, bo ? K : j === 1 ? Q[2] : j === 4 ? K : j === 5 ? g_x('#f0b838') : i === 7 || i === 15 ? g_x('#c8902a') : j > 7 ? Q[1] : Q[0]); } p(11, 5 + gir, K); p(11, 6 + gir, g_x('#ffe890')); p(11, 7 + gir, K); caja(5, 11, 17, 15, M[0], M[1], M[2]); }
  if (o.carga === 'tienda') { for (let j = 0; j < 7; j++) for (let i = 0; i <= 21; i++) { const bo = j === 0 || j === 6 || i === 0 || i === 21; p(i, 2 + j + gir, bo ? K : i === 6 || i === 15 ? g_x('#7a4e2a') : j < 3 ? g_x('#fbf2dc') : j < 5 ? g_x('#dccdaa') : g_x('#a89878')); } p(21, 5 + gir, g_x('#a89878')); p(20, 5 + gir, K); bra(-5, 1 + gir, 25, -4 + gir, g_x('#6a4428')); bra(-5, 0 + gir, 25, -5 + gir, g_x('#b88050')); caja(5, 10, 16, 15, ...Q); }
  if (o.carga === 'cestas') { for (const [i0, j0] of [[3, 7], [11, 8]]) for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { const b = j > 5 ? 1 : 0; if (i < b || i > 7 - b) continue; const bo = i === b || i === 7 - b || j === 7; p(i0 + i, j0 + j, bo ? K : j === 0 ? g_x('#e8c484') : (i + j) % 2 ? g_x('#b07c40') : g_x('#7c5226')); } bra(4, 6, 1, -4, g_x('#8a5a34')); bra(5, 6, 2, -4, g_x('#6a4428')); bra(-2, -3, 4, -5, g_x('#8a8a98')); bra(8, 6, 12, -3, g_x('#8a5a34')); for (let j = -6; j <= -3; j++) bra(11, j, 14, j, g_x('#a8a8b4')); for (let i = 12; i < 17; i++) p(i, 7, g_x('#f6ecd8')); }
  if (o.carga === 'silla') { bra(7, 8, 16, 8, g_x('#6a3420')); bra(7, 7, 15, 7, g_x('#a85a34')); bra(6, 5, 7, 7, K); bra(14, 6, 16, 3, K); bra(13, 6, 15, 3, g_x('#a85a34')); bra(8, 6, 13, 7, g_x('#c87a4a')); bra(11, 9, 11, 16, g_x('#5a2c1c')); p(10, 17, g_x('#d8d8e0')); p(11, 17, g_x('#d8d8e0')); p(12, 17, g_x('#d8d8e0')); p(10, 16, g_x('#d8d8e0')); p(12, 16, g_x('#d8d8e0')); }
  return { lomo: [X(11), y0 + 9], cabeza: [X(28), y0 + 8 + bob], hocico: [X(33), y0 + 10] };
}

// g_sombra(R, x0, x1, y, dx, n, c, a): la sombra larga en el suelo de algo que pisa entre x0 y x1 en la fila y: n filas (n < 0, hacia arriba) que se corren dx px en total, oscureciendo hacia c
function g_sombra(R, x0, x1, y, dx, n, c, a = 0.45) { const s = Math.sign(n), N = Math.abs(n); for (let j = 0; j <= N; j++) { const q = dx * j / Math.max(1, N), m = j / Math.max(1, N); for (let x = Math.round(x0 + q + m * 2); x <= Math.round(x1 + q - m * 2); x++) { const Y = y + j * s; if (m > 0.75 && (x + Y) & 1) continue; R.pset(x, Y, z_mez(R.pget(x, Y), c, a)); } } }

// g_mata(R, x, y, a, t, P, k): una mata seca del desierto que mueve el viento, de a px de alto; P [oscuro, medio, claro]
function g_mata(R, x, y, a, t, P, k = 0) { const n = 6 + Math.round(a * 0.6); for (let i = 0; i < n; i++) { const an = (i / (n - 1) - 0.5) * 2.3, L = a * (0.65 + h(i, k, 690) * 0.5), w = Math.sin(t * 2.2 + i * 0.7 + k) * 0.09; for (let q = 0; q <= L; q++) { const u = q / L, X = Math.round(x + Math.sin(an + w * u * 2) * q), Y = Math.round(y - Math.cos(an) * q * 0.95); R.pset(X, Y, u < 0.35 ? P[0] : i % 3 ? P[1] : P[2]); if (q > L * 0.5 && q % 3 === 0) R.pset(X + (i % 2 ? 1 : -1), Y, P[2]); } } }

// g_palmar(R, x0, x1, base, k, cols, al): la línea lejana de palmeras y huertas del Fayún, con su bruma: copas redondas, plumeros y el verde de abajo
function g_palmar(R, x0, x1, base, k, cols, al = 9) {
  for (let x = x0; x <= x1; x++) { const a = 2 + Math.round(g_vn(x * 0.13, k, 691) * 4); for (let j = 0; j <= a; j++) R.pset(x, base - j, j === a ? cols[2] : h(x, j, 692 + k) > 0.6 ? cols[1] : cols[0]); }
  for (let i = 0; i < (x1 - x0) / 5; i++) { const x = Math.round(x0 + h(i, k, 693) * (x1 - x0)), a = Math.round(al * (0.55 + h(i, k, 694) * 0.6)); for (let j = 1; j < a; j++) R.pset(x, base - j, cols[3]); for (const [u, v] of [[0, 0], [-1, 0], [1, 0], [-2, 1], [2, 1], [-1, -1], [1, -1], [-3, 2], [3, 2], [0, 1], [-2, 0], [2, 0]]) if (Math.abs(u) < 3 || al > 8) R.pset(x + u, base - a + v, v < 0 ? cols[2] : v > 0 ? cols[0] : cols[1]); }
}

// g_viento(R, t, y0, y1, cols, n): hilos de arena que el viento lleva a ras de suelo
function g_viento(R, t, y0, y1, c, n = 7, v = 46) { for (let k = 0; k < n; k++) { const y = Math.round(y0 + (y1 - y0) * h(k, 1, 695)), L = 10 + h(k, 2, 695) * 26, x = ((h(k, 3, 695) * 420 + t * v * (0.6 + h(k, 4, 695) * 0.8)) % 420) - 50; for (let i = 0; i < L; i++) { const X = Math.round(x + i), Y = Math.round(y + Math.sin((x + i) * 0.09 + k) * 1.6); if ((X + k) % 3 === 0 && i > 3 && i < L - 3) continue; R.pset(X, Y, z_mez(R.pget(X, Y), c, 0.55)); } } }

// g_milano(R, x, y, t, c, s): un milano que planea y a ratos aletea; s: el tamaño (1 = 9 px de punta a punta)
function g_milano(R, x, y, t, c, s = 1) { x = Math.round(x); y = Math.round(y); const al = Math.sin(t * 0.9) > 0.55 ? Math.round(Math.sin(t * 11) * 2 * s) : -1; const n = Math.round(4 * s); for (let i = 1; i <= n; i++) for (const d of [-1, 1]) { const Y = y + Math.round(al * i / n) + (i === n ? 0 : 0); R.pset(x + i * d, Y, c); if (i < n * 0.7) R.pset(x + i * d, Y + 1, c); } R.rect(x - 1, y, x, y + 1 + Math.round(s), c); R.pset(x - 1, y + 2 + Math.round(s), c); R.pset(x + 1, y + 2 + Math.round(s), c); }

// g_cesta(R, x, y, w, a, t, lleno, L): una cesta de palma con la base en la fila y; lleno: 'astillas' | 'arena' | null (vacía)
function g_cesta(R, x, y, w, a, lleno, k = g_x('#2c1e1c')) {
  const c0 = g_x('#c8944e'), c1 = g_x('#94642e'), c2 = g_x('#f0c884'), W = w / 2;
  if (lleno) for (let i = 1; i < w - 1; i++) { const u = (i - W) / W, al = Math.round((1 - u * u) * a * 0.5); for (let j = 0; j <= al; j++) R.pset(x + i, y - a - j, j === al ? (lleno === 'arena' ? g_x('#e4bc78') : g_x('#fffaee')) : h(x + i, j, 696) > 0.6 ? (lleno === 'arena' ? g_x('#bc8e50') : g_x('#c8b898')) : (lleno === 'arena' ? g_x('#d8ac68') : g_x('#f2ead6'))); }
  for (let j = 0; j <= a; j++) { const f = j / a, q = Math.round((1 - f) * w * 0.12); for (let i = q; i < w - q; i++) { const bo = i === q || i === w - q - 1 || j === 0; R.pset(x + i, y - j, bo ? k : j === a ? c2 : ((i >> 1) + (j >> 1)) % 2 ? (i > w * 0.65 ? c1 : c0) : (i > w * 0.65 ? g_x('#7a4e24') : c1)); } }
  for (const i of [0, w - 1]) { R.pset(x + i, y - a - 1, k); R.pset(x + i + (i ? -1 : 1), y - a - 2, k); }
  for (let i = 0; i <= w; i++) { const Y = y + 1; R.pset(x + i, Y, z_mez(R.pget(x + i, Y), k, 0.5)); }
}

// g_tiesto(R, x, y, w, a, k, o): un tiesto (trozo de vasija) tumbado, de w × a px: barro rojo, pardo, crema o negro, con su canto claro y a veces una banda pintada
const g_BARROS = [g_r('#6a2e20', '#a8502e', '#d8804a'), g_r('#5a3a28', '#8e6242', '#c09468'), g_r('#8a6a48', '#caa878', '#f0dcb0'), g_r('#2a2024', '#4e3e42', '#80686a'), g_r('#74351e', '#c06a36', '#f0a060')];

function g_tiesto(R, x, y, w, a, k, o = {}) { const c = g_BARROS[k % 5], q = h(k, 3, 697); for (let j = 0; j < a; j++) { const m0 = Math.round((q > 0.5 ? j : a - 1 - j) * w * 0.12), m1 = Math.round((q > 0.5 ? a - 1 - j : j) * w * 0.1); for (let i = m0; i < w - m1; i++) R.pset(x + i, y - j, j === a - 1 ? c[2] : i === w - m1 - 1 || j === 0 ? c[0] : (k % 3 === 0 && j === 1 && a > 2) ? (k % 2 ? g_x('#f0e0c0') : g_x('#3a2a30')) : c[1]); } if (o.sombra !== false) for (let i = 0; i < w; i++) R.pset(x + i + 1, y + 1, z_mez(R.pget(x + i + 1, y + 1), g_x('#3a2430'), 0.45)); }

// g_vasija(R, cx, y, w, a, c, o): una vasija de barro de pie (o.boca, el ancho de la boca; o.rota: le falta un trozo; o.hollin: el culo negro del fuego; o.asas; o.olla: la de cocina, panzuda y de cuello corto)
function g_vasija(R, cx, y, w, a, c, o = {}) {
  const k = o.k ?? g_x('#2c1a1c'), per = o.olla ? (f) => (f > 0.92 ? 0.68 : f > 0.8 ? 0.56 : Math.sqrt(Math.max(0.12, 1 - ((f - 0.42) / 0.5) ** 2))) * w / 2 : (f) => { const u = f < 0.72 ? Math.sin(Math.PI * (0.18 + f / 0.72 * 0.72)) : 0.36 + (f - 0.72) * 0.6; return Math.max(1, (f > 0.93 ? (o.boca ?? 0.5) + 0.1 : f > 0.74 ? (o.boca ?? 0.5) : u) * w / 2); };
  for (let j = 0; j <= a; j++) { const f = j / a, m = Math.round(per(f)); for (let i = -m; i <= m; i++) { if (o.rota && f > 0.62 && i > m * 0.1 && i - m * 0.1 > (1 - f) * w * 0.9) continue; const u = i / (m + 0.01), bo = i === -m || i === m || j === 0; let q = u < -0.35 ? c[2] : u > 0.4 ? c[0] : c[1]; if (Math.abs(u + 0.45) < 0.16 && f > 0.3 && f < 0.6) q = z_mez(c[2], g_x('#ffffff'), 0.35); if (o.hollin && f < 0.34 + h(i, 1, 698) * 0.1) q = z_mez(q, k, 0.65); if (o.banda && Math.abs(f - 0.55) < 1.1 / a) q = o.banda; if (j === a) q = c[2]; R.pset(cx + i, y - j, bo ? k : q); } }
  if (o.asas) for (const s of [-1, 1]) { const m = Math.round(per(0.62)); R.pset(cx + s * (m + 1), y - Math.round(a * 0.74), k); R.pset(cx + s * (m + 2), y - Math.round(a * 0.68), k); R.pset(cx + s * (m + 2), y - Math.round(a * 0.6), k); R.pset(cx + s * (m + 1), y - Math.round(a * 0.54), k); }
  if (o.sombra !== false) for (let i = -Math.round(w * 0.35); i <= w * 0.6; i++) R.pset(cx + i, y + 1, z_mez(R.pget(cx + i, y + 1), k, 0.5));
}

// LA LLEGADA: por la mañana, a la altura de la gente: el verde del Fayún y el sol bajo a la izquierda, la pirámide a la derecha y la caravana por el lomo de una duna
function g_llegada(R, t, o) {
  const L = g_LUZ.manana, hor = 112;
  R.copiar(g_fijo(R, 'lle-cielo', () => g_cielo(R, L, hor + 6, 1, [62, 66, 8, 92])));
  g_nubes(R, t, 1, L, { y0: 20, alto: 26, sx: 52, sy: 6, um: 0.56, v: 1.2 }); g_nubes(R, t, 2, L, { y0: 50, alto: 30, sx: 30, sy: 6, um: 0.6, v: 2.6 }); g_nubes(R, t, 3, L, { y0: 84, alto: 20, sx: 40, sy: 4, um: 0.57, v: 0.7, f: 0.3 });
  g_pega(R, g_fijo(R, 'lle-lejos', () => {   // el oasis: dos filas de palmeras, el canal que brilla, un pueblo con su palomar
    const V = [z_mez(C.palmaS, L.bruma, 0.52), z_mez(C.palma, L.bruma, 0.5), z_mez(C.verdeL, L.bruma, 0.42), z_mez(C.maderaS, L.bruma, 0.5)], W = V.map((c) => z_mez(c, L.bruma, 0.4));
    for (let x = 0; x < 320; x++) { const a = 2 + g_vn(x * 0.05, 1, 5) * 5; for (let j = 0; j < a; j++) R.pset(x, 112 - j, z_mez(L.arena[3], L.bruma, 0.55)); }
    g_palmar(R, 0, 176, 110, 1, W, 11);
    for (const [x, w, a] of [[36, 9, 9], [47, 7, 6], [55, 11, 7], [68, 6, 12], [76, 9, 6]]) for (let j = 0; j < a; j++) for (let i = 0; i < w; i++) R.pset(x + i, 111 - j, z_mez(i < w * 0.6 ? C.adobeL : C.adobe, L.bruma, j === a - 1 ? 0.6 : 0.42));
    for (const [i, j] of [[38, 107], [50, 108], [59, 107], [70, 103], [70, 107], [79, 108]]) { R.pset(i, j, z_mez(C.adobeSS, L.bruma, 0.3)); R.pset(i, j + 1, z_mez(C.adobeSS, L.bruma, 0.3)); }
    for (let x = 0; x < 170; x++) for (let y = 111; y < 116; y++) R.pset(x, y, y < 113 ? z_mez(C.verde, L.bruma, 0.3 + h(x, y, 6) * 0.25) : z_mez(C.lago2, L.bruma, 0.35 + h(x >> 2, y, 7) * 0.3));
    g_palmar(R, 0, 34, 117, 2, V, 17); g_palmar(R, 84, 150, 116, 3, V, 13);
  }));
  { const x = 40 + ((t * 2.2) % 130); for (let j = 0; j < 12; j++) for (let i = 0; i <= (12 - j) * 0.5; i++) R.pset(Math.round(x + i), 112 - j, j % 5 === 4 ? z_mez(C.piedraS, L.bruma, 0.3) : z_mez(C.piedraL, L.bruma, 0.12)); for (let i = -3; i < 8; i++) R.pset(Math.round(x + i), 113, z_mez(C.maderaS, L.bruma, 0.3)); }   // la vela del canal
  for (let k = 0; k < 9; k++) { const x = Math.floor(h(k, 1, 8) * 150); if (Math.sin(t * 3 + k * 2) > 0.2) R.pset(x, 114 + (k & 1), g_x('#fff8dc')); }
  g_pega(R, g_fijo(R, 'lle-pir', () => { g_piramide(R, 232, 123, 156, 74, L, { luz: -1, hora: 'manana', aire: 0.16 }); }));
  const DU = [[-9, 36, 1.9, 9, 3.2, 9, -0.25], [-27, 58, 2.6, 13, 5, 14, 0.2], [6, 52, 2.1, 11, 4, 12, 0.3], [21, 34, 1.7, 9, 3.4, 8, -0.2], [30, 70, 2.4, 14, 6, 15, 0.1], [-55, 90, 3, 20, 7, 20, 0.1]];
  const H = (X, Z) => { let a = 0; for (const q of DU) a = Math.max(a, g_duna(X, Z, q)); return a * g_sua((Z - 19) / 8) + 0.05 * Math.sin(X * 0.7 + Z * 0.3) - (Z < 14.2 ? Math.pow(14.2 - Z, 1.4) * 0.34 * (0.85 + 0.15 * Math.sin(X * 0.5)) : 0); };
  g_pega(R, g_fijo(R, 'lle-suelo', () => { g_traza(R, { hor, F: 230, alt: 3.17, H, L, sol: [-0.84, 0.36, 0.16], lejos: 175, cerca: 6, b0: 30, b1: 190, bm: 0.55 });
    for (let k = 0; k < 16; k++) { const y = 126 + Math.round(h(k, 1, 9) * 26), x = Math.round(h(k, 2, 9) * 316); if (k % 3) g_piedra(R, x, y, 3 + Math.round(h(k, 3, 9) * 3), 2 + (k & 1), k, L.arena); else g_mata(R, x, y, 3 + (y - 120) * 0.1, 0, [L.arena[0], z_mez(C.verdeS, L.arena[1], 0.5), z_mez(C.verde, L.arena[4], 0.5)], k); }
  }));
  g_viento(R, t, 124, 150, L.arena[5], 7);
  // la caravana: las huellas que deja, las cuerdas de burro a burro, las sombras largas y el polvo de las pezuñas
  const x0 = Math.round(o.x ?? 196), n = o.n ?? 4, car = ['cajas', 'baul', 'tienda', 'cestas'], pelo = [undefined, { k: '#2a1e22', a: '#7e6656', s: '#574438', l: '#a08872', m: '#e8d4b8', n: '#33241f', h: '#201618' }, { k: '#2c2028', a: '#b0a294', s: '#82746c', l: '#d4c8b4', m: '#f6ecda', n: '#5a4a48', h: '#241a20' }, { k: '#2a1e22', a: '#8a7a7c', s: '#625458', l: '#b0a09c', m: '#ecdccb', n: '#3e3036', h: '#201618' }], anda = o.anda !== false, burros = [];
  for (let x = 2; x < Math.min(319, x0 + 30); x += 5) { const y = 160 + ((x / 5) & 1) * 2 + Math.round(h(x, 3, 10)); R.pset(x, y, L.arena[1]); R.pset(x + 1, y, L.arena[2]); R.pset(x, y + 1, L.arena[4]); }
  for (let k = n - 1; k >= 0; k--) { const x = x0 - k * 47; if (x < -46 || x > 330) continue; g_sombra(R, x + 2, x + 23, 161, 17, 6, L.arena[0], 0.42); if (k < n - 1) { const u = x - 47 + 33; for (let i = 0; i <= 14; i++) R.pset(u + i, 146 + Math.round(Math.sin(i / 14 * Math.PI) * 3 + i * 0.1), g_x('#7a5a3a')); } burros.unshift({ x, ...g_burro(R, x, 160, t + k * 0.31, { anda, carga: car[k % 4], P: pelo[k % 4] }) }); }
  if (anda) for (let k = 0; k < n; k++) for (let q = 0; q < 4; q++) { const u = (t * 1.3 + q * 0.25 + k * 0.13) % 1, x = x0 - k * 47 - 2 - u * 13 + q * 6, y = 160 - u * 5 + (q & 1); const r = 1 + Math.round((1 - Math.abs(u - 0.4)) * 1.4); for (let j = -r; j <= r; j++) for (let i = -r - 1; i <= r + 1; i++) if (i * i * 0.6 + j * j <= r * r && z_bay(Math.round(x + i), Math.round(y + j)) > u * 0.9 + 0.1) R.pset(Math.round(x + i), Math.round(y + j), z_mez(L.arena[4], L.arena[5], 0.4)); }
  return { suelo: 160, libre: [40, 300], horizonte: hor, sol: [62, 66], piramide: { cx: 232, base: 123, cima: 49 }, burros, petrie: [x0 + 50, 160] };
}

// lo de delante de la llegada: la pendiente en sombra de la duna, con matas y cascotes, por debajo de los pies
function g_llegadaD(R, t) { const L = g_LUZ.manana, P = [g_x('#4a3a34'), g_x('#7a7a44'), g_x('#b8b060')]; g_mata(R, 20, 178, 13, t, P, 1); g_mata(R, 34, 180, 9, t, P, 2); g_mata(R, 296, 179, 12, t, P, 3); g_tiesto(R, 60, 175, 7, 4, 0); g_tiesto(R, 72, 178, 5, 3, 2); g_piedra(R, 262, 177, 13, 8, 4, L.arena, { k: L.k }); g_piedra(R, 276, 179, 8, 5, 5, L.arena, { k: L.k }); }

// LAS LOMAS: desde lo alto de una, el campo entero: lomas con cuadrículas de paredes de ladrillo a medio enterrar hasta la pirámide
const g_CASAS = [[-13.5, 32, 3, 2, 1.5], [7.5, 38, 3, 2, 1.5], [29, 47, 3, 2, 1.6], [-33, 50, 3, 2, 1.6], [-9, 56, 3, 2, 1.7], [15, 66, 3, 2, 1.8], [46, 74, 3, 2, 1.9], [-36, 82, 4, 2, 2], [-4, 86, 3, 2, 2], [27, 100, 4, 2, 2.2], [-66, 108, 3, 2, 2.4], [66, 112, 4, 2, 2.4], [-22, 124, 4, 2, 2.6], [12, 138, 4, 2, 2.8], [52, 150, 4, 2, 3], [-62, 160, 5, 2, 3]];

const g_hLomas0 = (X, Z) => { let a = 0.4 * Math.sin(X * 0.13 + Z * 0.07) + 0.3 * Math.sin(Z * 0.16 - X * 0.05); for (const [cx, cz, nx, nz] of g_CASAS) { const u = (X - cx) / (nx * 3), v = (Z - cz) / (nz * 3.6), d = u * u + v * v; if (d < 4) a += 1.1 * Math.exp(-d); } const d = ((X + 5.6) / 8.5) ** 2 + ((Z - 17) / 5) ** 2; return a * g_sua((Z - 20) / 6) + Math.min(3.05, 4.3 * Math.exp(-d)) + (Z < 22 ? 0.05 * Math.sin(X * 1.3) : 0); };

const g_hLomas = (X, Z) => g_guarda('lom-malla', () => ({ f: g_malla(g_hLomas0, -150, 150, 6, 240, 0.6) })).f(X, Z);

function g_lomasTraza(R, L) {
  g_hLomas(0, 20); const H = g_CAJA.get('lom-malla').f, cajas = [];
  g_CASAS.forEach(([cx, cz, nx, nz, al], q) => { const w = 3.9, d = 4.6, x0 = cx - nx * w / 2, z0 = cz - nz * d / 2, tr = cz > 60 ? 1.95 : 1.3, nivel = H(cx, cz) + al * 0.62, g = cz > 60 ? 0.85 : 0.6;
    for (let j = 0; j <= nz; j++) cajas.push(...g_muro(H, x0, z0 + j * d, x0 + nx * w, z0 + j * d, al, q * 10 + j, { tramo: tr, nivel, hueco: 0.07, comido: 0.3, g }));
    for (let i = 0; i <= nx; i++) cajas.push(...g_muro(H, x0 + i * w, z0, x0 + i * w, z0 + nz * d, al, q * 10 + 5 + i, { tramo: tr, nivel, hueco: 0.1, comido: 0.3, g })); });
  // el muro de cerca, abajo a la derecha: el primer término
  cajas.push(...g_muro(H, 5.6, 21, 17, 21, 1.9, 301, { tramo: 1.1, hueco: 0, g: 0.65, comido: 0.45, nivel: 1.9 }), ...g_muro(H, 5.6, 21, 5.6, 28, 1.9, 302, { tramo: 1.2, hueco: 0, g: 0.65, comido: 0.35, nivel: 1.9 }), ...g_muro(H, 11.4, 21, 11.4, 28, 1.8, 303, { tramo: 1.2, hueco: 0, g: 0.65, comido: 0.35, nivel: 1.9 }), ...g_muro(H, 5.6, 28, 17, 28, 1.8, 304, { tramo: 1.2, hueco: 0.1, g: 0.65, comido: 0.3, nivel: 1.9 }));
  return g_traza(R, { hor: 50, F: 260, alt: 9.6, H, L, cajas, sol: [-0.78, 0.46, -0.3], lejos: 228, cerca: 9, b0: 55, b1: 260, bm: 0.6 });
}

function g_lomas(R, t) {
  const L = g_LUZ.dia, hor = 50;
  R.copiar(g_fijo(R, 'lom-cielo', () => g_cielo(R, L, hor + 12, 2)));
  g_nubes(R, t, 4, L, { y0: 14, alto: 22, sx: 44, sy: 7, um: 0.55, v: 2.4 }); g_nubes(R, t, 5, L, { y0: 34, alto: 18, sx: 36, sy: 4, um: 0.54, v: 1.1, f: 0.25 });
  g_pega(R, g_fijo(R, 'lom-lejos', () => {
    const V = [z_mez(C.palmaS, L.bruma, 0.58), z_mez(C.palma, L.bruma, 0.56), z_mez(C.verdeL, L.bruma, 0.5), z_mez(C.maderaS, L.bruma, 0.6)];
    for (let x = 0; x < 320; x++) for (let y = 53 - Math.round(g_vn(x * 0.04, 2, 11) * 5); y < 66; y++) R.pset(x, y, z_mez(y < 54 ? L.arena[3] : L.arena[4], L.bruma, 0.62));
    g_palmar(R, 0, 150, 57, 4, V, 6); for (let x = 0; x < 150; x++) R.pset(x, 58, z_mez(C.lago2, L.bruma, 0.4)); g_palmar(R, 270, 319, 56, 5, V, 5);
    g_piramide(R, 214, 65, 118, 50, L, { luz: -1, hora: 'dia', aire: 0.24 });
  }));
  const T0 = g_guarda('lom-geo', () => ({})); g_pega(R, g_fijo(R, 'lom-suelo', () => { T0.g = g_lomasTraza(R, L); }));
  const p = T0.g.p, tn = (z) => (c) => z_mez(c, L.bruma, g_01((z - 50) / 190) * 0.6);
  // la sombra de una nube que cruza el campo
  { const cx = ((t * 7) % 420) - 60; for (let y = 72; y < 120; y++) for (let x = Math.max(0, Math.floor(cx - 50)); x < Math.min(320, cx + 50); x++) { const d = ((x - cx) / 46) ** 2 + ((y - 94 + (x - cx) * 0.05) / 15) ** 2 + (g_vn(x * 0.08, y * 0.16, 12) - 0.5) * 0.7; if (d < 1 && (d < 0.8 || (x + y) & 1)) R.pset(x, y, z_mez(R.pget(x, y), L.arena[0], 0.22)); } }
  // los obreros, pequeños: dos cavan y otro va y viene con la cesta; el burro que espera
  const gen = (X, Z, o1) => { const [x, y, e] = p(X, g_hLomas(X, Z), Z); g_sombra(R, x - 1, x + 1, Math.round(y), 6 * e / 6, -2, L.arena[0], 0.5); g_gente(R, x, y, 1.65 * e, t, { tn: tn(Z), ...o1 }); };
  gen(-1.8, 43, { cava: true, ropa: 1 }); gen(1.8, 41.5, { cava: true, ropa: 0, dir: -1 }); { const u = (t * 0.045) % 2, v = u < 1 ? u : 2 - u; gen(lerp(3, 17, v), lerp(43, 50, v), { anda: true, cesta: true, dir: u < 1 ? 1 : -1, ropa: 2 }); } gen(-20, 62, { ropa: 3, cava: true }); gen(-17.5, 62.5, { ropa: 5 }); for (let q = 0; q < 6; q++) { const X = -34 + ((t * 1.7 + q * 6.5) % 78); gen(X, 72 - X * 0.12, { anda: true, cesta: true, dir: 1, ropa: q }); }
  // un remolino de polvo que se pasea entre las lomas
  { const [bx, by] = p(9 + Math.sin(t * 0.17) * 9, 0.8, 53), cl = L.arena[5], os = L.arena[3]; g_sombra(R, bx - 5, bx + 5, Math.round(by) + 1, 8, 2, L.arena[1], 0.3);
    for (let j = 0; j < 30; j++) { const f = j / 30, w = 2 + f * 6.5, cx = bx + Math.sin(j * 0.13 - t * 1.4) * (0.6 + f * 3.4), de = 0.78 - f * 0.5; for (let i = -Math.ceil(w); i <= w; i++) { const X = Math.round(cx + i), Y = Math.round(by - j), u = i / w, gi = Math.sin(u * 2.4 + j * 0.75 - t * 8); if (z_bay(X, Y) < de + gi * 0.22) R.pset(X, Y, z_mez(R.pget(X, Y), u > 0.35 ? os : gi > 0.2 ? cl : L.arena[4], 0.72 - f * 0.3)); } }
    for (let q = 0; q < 9; q++) { const f = (t * 0.9 + q / 9) % 1, l = q & 1 ? 1 : -1, X = Math.round(bx + l * (2 + f * 9)), Y = Math.round(by - f * 3 - (q % 3)); if (z_bay(X, Y) > f * 0.8) for (let i = 0; i < 2; i++) R.pset(X + i, Y, z_mez(R.pget(X + i, Y), cl, 0.6)); } }
  g_viento(R, t, 112, 176, L.arena[5], 8, 40);
  { const a = t * 0.42, x = 128 + Math.cos(a) * 58, y = 32 + Math.sin(a) * 9; g_milano(R, x, y, t, g_x('#4a3630'), 1.25); const X = 150 + Math.cos(a) * 58, Y = 118 + Math.sin(a) * 14; for (let i = -3; i <= 3; i++) R.pset(Math.round(X + i), Math.round(Y - Math.abs(i) * 0.4), z_mez(R.pget(Math.round(X + i), Math.round(Y - Math.abs(i) * 0.4)), L.arena[0], 0.5)); }
  return { suelo: 150, libre: [28, 116], horizonte: hor, piramide: { cx: 214, base: 65, cima: 15 }, sube: (u) => [Math.round(lerp(132, 66, g_01(u))), Math.round(lerp(172, 150, g_sua(u)))] };
}

function g_lomasD(R, t) { const P = [g_x('#4a3a2c'), g_x('#76803e'), g_x('#b4b45e')]; g_mata(R, 10, 179, 12, t, P, 5); g_mata(R, 22, 180, 8, t, P, 6); g_tiesto(R, 34, 176, 6, 4, 4); g_tiesto(R, 44, 179, 5, 3, 1); }

// g_tienda(R, x, suelo, w, a, t, r, o): una tienda de lona a dos aguas vista en escorzo: la boca a la izquierda (o.dir −1, a la derecha), con una hoja que mueve el viento, el agua del tejado con sus
//   paños y arrugas, los vientos con sus estacas y, con o.remiendos, parches cosidos. r: la rampa de la lona; o.k: el contorno; o.dentro: el color de lo oscuro
function g_tienda(R, x, suelo, w, a, t, r, o = {}) {
  const k = o.k ?? g_x('#2c1a22'), d = o.dir ?? 1, X = (u) => Math.round(d > 0 ? x + u * w : x + w - u * w), Y = (v) => Math.round(suelo - v * a), bo = Math.sin(t * 1.7 + x) * 1.2, A = [X(0), Y(0)], B0 = [X(0.4), Y(0)], P = [X(0.2), Y(1)], Q = [X(0.84), Y(0.95)], D = [X(1), Y(0.1)], S = suelo;
  g_sombra(R, x - (o.sx ?? 0), x + w, S + 1, o.sx ? -o.sx : 6, 4, k, 0.35);
  for (const [i, j, u, v] of [[0.2, 1, -0.16, -0.05], [0.84, 0.95, 1.16, 0.02], [0.52, 0.97, 0.62, -0.1]]) { if (v < 0 && i > 0.4) continue; R.linea(X(i), Y(j), X(u), Y(v), z_mez(k, r[3], 0.35)); R.linea(X(u), Y(v) - 3, X(u) + (u < 0 ? -1 : 1) * d, Y(v) + 1, k); }
  const lona = (base) => (px, py) => { const u = Math.abs(px - P[0]) / w, v = (S - py) / a; let q = base - v * 0.05 + (g_vn(px * 0.12, py * 0.05, 700) - 0.5) * 0.2; const pl = Math.sin(px * 0.42 + py * 0.11 + Math.sin(py * 0.09) * 1.5); if (pl > 0.86) q += 0.12; else if (pl < -0.88) q -= 0.13; if (Math.abs((u * 100) % 21) < 0.8) q -= 0.14; return g_tono(r, q, px, py, 0.14); };
  R.poligono([[P[0] - d, P[1] - 1], [Q[0] + d, Q[1] - 1], [D[0] + d, D[1] + 1], [B0[0], B0[1] + 1]], k); R.poligono([P, Q, D, B0], lona(o.techo ?? 0.7));
  for (let i = 0; i <= 20; i++) { const u = i / 20, px = Math.round(lerp(B0[0], D[0], u)), py = Math.round(lerp(B0[1], D[1], u)); R.pset(px, py, k); if (i % 2) R.pset(px, py - 1, r[1]); }
  R.poligono([[A[0] - d, A[1] + 1], [P[0], P[1] - 2], [B0[0] + d, B0[1] + 1]], k); R.poligono([A, P, B0], (px, py) => z_mez(o.dentro ?? g_x('#3a2430'), g_x('#1e1420'), z_bay(px, py) < (S - py) / a ? 0.6 : 0));
  o.interior?.(X, Y);
  const f1 = lerp(P[0], A[0], 0.0), h1 = Math.round(bo); R.poligono([[P[0], P[1]], A, [X(0.1) + h1, Y(0) + 0], [X(0.13) + h1, Y(0.4)]], lona(o.boca ?? 0.86)); R.linea(f1, P[1], X(0.13) + h1, Y(0.4), r[1]); R.linea(X(0.13) + h1, Y(0.4), X(0.1) + h1, Y(0), r[1]);
  R.poligono([[P[0], P[1]], B0, [X(0.33) - h1 * 0.5, Y(0)], [X(0.27), Y(0.42)]], lona((o.boca ?? 0.86) - 0.16));
  R.linea(P[0], P[1] - 4, P[0], P[1], k); R.linea(Q[0], Q[1] - 3, Q[0], Q[1], k); R.linea(P[0], P[1], Q[0], Q[1], r[5]);
  for (const [u, v, pw, ph, c] of o.remiendos ?? []) { const px = X(u), py = Y(v); for (let j = 0; j < ph; j++) for (let i = 0; i < pw; i++) { const sx = px + i + Math.round(j * 0.35 * d); const b = i === 0 || i === pw - 1 || j === 0 || j === ph - 1; R.pset(sx, py + j, b ? ((i + j) % 2 ? k : z_mez(g_x(c), g_x('#ffffff'), 0.25)) : z_bay(sx, py + j) > 0.75 ? z_mez(g_x(c), k, 0.25) : g_x(c)); } }
  return { cumbre: P, cumbre2: Q };
}

// ENTRE LAS PAREDES (el recuerdo de los alemanes): a la altura de los ojos, entre muritos de ladrillo a la cintura, con su tienda blanca, el camello, el trípode y la pirámide detrás
const G_CAMELLO = ['...................kkk....', '..................kaaakk..', '.......kk.........kalkaak.', '......kaak........kaaammk.', '.....kaaaak.......kaakkk..', '.....kalaaakk....kaak.....', '....kaalaaaaakkkkaaak.....', '...kaaaaaaaaaaaaaaak......', '..kaaalaaaaaaaaaask.......', '..kasaaaaaaaaaaask........', '..kassaaaaaaaaassk........', '..kksssaammaasssk.........', '...k.kksssssskkk..........'];

function g_entre(R, t, o) {
  const L = g_LUZ.palido, hor = 94;
  R.copiar(g_fijo(R, 'ent-cielo', () => g_cielo(R, L, hor + 6, 3, null)));
  g_nubes(R, t, 6, L, { y0: 22, alto: 30, sx: 60, sy: 8, um: 0.53, v: 1.5 }); g_nubes(R, t, 7, L, { y0: 60, alto: 28, sx: 34, sy: 5, um: 0.57, v: 2.8 });
  g_pega(R, g_fijo(R, 'ent-lejos', () => { for (let x = 0; x < 320; x++) for (let y = 95 - Math.round(g_vn(x * 0.03, 3, 13) * 7); y < 104; y++) R.pset(x, y, z_mez(L.arena[3], L.bruma, 0.55)); g_piramide(R, 66, 101, 112, 52, L, { luz: -1, hora: 'manana', aire: 0.22 }); const V = [z_mez(C.palmaS, L.bruma, 0.6), z_mez(C.palma, L.bruma, 0.56), z_mez(C.verdeL, L.bruma, 0.5), z_mez(C.maderaS, L.bruma, 0.6)]; g_palmar(R, 134, 226, 97, 6, V, 7); }));
  const H = (X, Z) => 0.12 * Math.sin(X * 0.5 + Z * 0.2) + 0.7 * g_sua((Z - 24) / 30) * (0.5 + 0.5 * Math.sin(X * 0.16 + Z * 0.09)) + 0.45 * Math.exp(-(((X + 5.4) / 1.2) ** 2)) * g_sua((Z - 14) / 5) + 0.35 * Math.exp(-(((X - 7.4) / 1.3) ** 2)) * g_sua((Z - 17) / 5);
  const G = g_guarda('ent-geo', () => ({}));
  g_pega(R, g_fijo(R, 'ent-suelo', () => {
    const m = (a, b, c, d, al, k, q = {}) => g_muro(H, a, b, c, d, al, k, { tramo: 0.8, comido: 0.35, hueco: 0.03, ...q });
    const cajas = [...m(-15, 14, -6.2, 14, 1.35, 1, { comido: 0.25 }), ...m(-6.2, 14, -6.2, 48, 1.4, 2, { tramo: 1.5, comido: 0.2 }), ...m(-24, 26, -6.2, 26, 1.4, 4, { tramo: 1.3, comido: 0.25 }), ...m(-30, 42, -6.2, 42, 1.6, 5, { tramo: 1.6, comido: 0.2 }), ...m(-15, 26, -15, 42, 1.4, 12, { tramo: 1.5, comido: 0.2 }), ...m(-6.2, 27, -1.4, 27, 1.35, 6, { comido: 0.2 }), ...m(1.4, 27, 7.4, 27, 1.35, 7, { comido: 0.2 }), ...m(-6.2, 42, 7.4, 42, 1.5, 8, { tramo: 1.5, comido: 0.2 }), ...m(7.4, 16.4, 7.4, 50, 1.3, 9, { tramo: 1.5, comido: 0.2 }), ...m(7.4, 16.4, 16, 16.4, 1.05, 10)];
    G.g = g_traza(R, { hor, F: 230, alt: 3.7, H, L, cajas, sol: [-0.5, 0.6, -0.5], lejos: 150, cerca: 5, b0: 24, b1: 130, bm: 0.6 });
    // cascotes de ladrillo y tiestos por el suelo del pasillo
    for (let k = 0; k < 26; k++) { const Z = 12.6 + h(k, 1, 14) * 16, X = -5.4 + h(k, 2, 14) * 12, [x, y, e] = G.g.p(X, H(X, Z), Z); if (k % 3 === 0) g_tiesto(R, Math.round(x), Math.round(y), Math.max(2, Math.round(e * 0.3)), Math.max(2, Math.round(e * 0.16)), k); else g_piedra(R, x, y, Math.max(3, e * (0.2 + h(k, 3, 14) * 0.3)), Math.max(2, e * 0.24), k, L.adobe, { som: 1 }); }
  }));
  // la tienda blanca, con su gallardete, detrás del murito de la derecha; y el camello, echado a mirar
  { const [x, y] = [224, 134]; const r = g_tienda(R, x, y, 78, 46, t, g_r('#94887c', '#bcae9c', '#dacdb6', '#eee4ce', '#fbf4e2', '#ffffff'), { k: L.k, techo: 0.82, boca: 0.94, interior: (X, Y) => { R.rect(X(0.17), Y(0.2), X(0.26), Y(0.02), g_x('#7a4e2c')); R.rect(X(0.17), Y(0.2), X(0.26), Y(0.17), g_x('#b0804a')); } });
    const [px, py] = r.cumbre; R.linea(px, py - 18, px, py, L.k); for (let i = 0; i < 18; i++) { const w = Math.round(Math.sin(t * 6 - i * 0.55) * (0.4 + i * 0.12)), q = Math.round(4 * (1 - i / 18)); for (let j = -q; j <= q; j++) R.pset(px + 1 + i, py - 14 + j + w, Math.abs(j) === q && i ? g_x('#7e2a2a') : j < 0 ? g_x('#d85a48') : g_x('#b8403a')); } }
  { const x = 12, s = 145, c = { k: L.k, a: g_x('#c89a62'), s: g_x('#94683e'), l: g_x('#e6c48c'), m: g_x('#dcb482') }, bo = Math.round(Math.sin(t * 1.1) * 0.7), mas = Math.floor(t * 4) % 2; g_sombra(R, x + 3, x + 17, s + 1, 7, 2, L.arena[0], 0.4);
    for (const i of [4, 7, 13, 15]) { R.rect(x + i, s - 11, x + i + 1, s, i % 2 ? c.a : c.s); R.rect(x + i - 1, s - 11, x + i - 1, s, c.k); R.rect(x + i + 2, s - 10, x + i + 2, s, c.k); }
    G_CAMELLO.forEach((f, j) => { for (let i = 0; i < f.length; i++) if (f[i] !== '.') R.pset(x + i, s - 23 + j + (i > 16 && j < 6 ? bo : 0) + (mas && i > 21 && j === 3 ? 1 : 0), c[f[i]]); }); for (let i = 5; i < 13; i++) for (let j = 0; j < 5; j++) R.pset(x + i, s - 17 + j, i % 3 === 0 ? g_x('#f0d49a') : g_x('#b0402e')); for (let i = 5; i < 13; i += 2) R.pset(x + i, s - 12, g_x('#f0d49a')); }
  // el murito de delante del campamento tapa el pie de la tienda
  { const b = g_CAJA.get('ent-suelo'), B = R.buf; for (let y = 126; y < 160; y++) for (let x = 262; x < 320; x++) { const i = y * 320 + x; if (G.g.que[i] > 1 && G.g.prof[i] < 18) B[i] = b[i]; } for (let y = 112; y < 160; y++) for (let x = 0; x < 60; x++) { const i = y * 320 + x; if (G.g.que[i] > 1 && G.g.prof[i] < 21.6) B[i] = b[i]; } }
  // el teodolito en su trípode
  { const x = 98, s = 154, k = L.k; g_sombra(R, x - 5, x + 6, s + 1, 9, 3, L.arena[0], 0.4); for (const [i, c] of [[-7, '#8a5a34'], [7, '#6a4428'], [1, '#b88050']]) { R.linea(x, s - 20, x + i, s, k); R.linea(x + 1, s - 20, x + i + 1, s, g_x(c)); } R.rect(x - 3, s - 22, x + 4, s - 20, k); R.rect(x - 2, s - 21, x + 3, s - 21, g_x('#f0c860')); R.rect(x - 1, s - 26, x + 2, s - 22, k); R.rect(x, s - 26, x + 1, s - 22, g_x('#c8902a')); R.rect(x - 6, s - 30, x + 6, s - 26, k); R.rect(x - 5, s - 29, x + 5, s - 28, g_x('#f0c860')); R.rect(x - 5, s - 27, x + 5, s - 27, g_x('#a8741e')); R.rect(x + 6, s - 31, x + 8, s - 25, k); R.pset(x + 7, s - 28, g_x('#d8f0f0')); if (Math.sin(t * 2) > 0.7) { R.pset(x + 3, s - 29, g_x('#ffffff')); R.pset(x + 7, s - 29, g_x('#ffffff')); } }
  g_viento(R, t, 128, 176, L.arena[5], 5, 30);
  if (Math.sin(t * 0.7) > -0.2) g_milano(R, 176 + Math.cos(t * 0.35) * 40, 50 + Math.sin(t * 0.7) * 7, t, z_mez(g_x('#4a3630'), L.bruma, 0.2), 0.8);
  return { suelo: 145, libre: [112, 214], detras: [132, 186], horizonte: hor, mesa: { x0: 118, x1: 206, y: 138 }, plano: [128, 138, 196, 160], paredes: [[36, 150], [222, 146], [160, 116]] };
}

// lo de delante: la mesa plegable con EL PLANO GRANDE de los cuartos, que cuelga por delante, y sus pesos; y, con o.sepia, el recuerdo en sepia (encima de todo)
function g_entreD(R, t, o) {
  const L = g_LUZ.palido, k = L.k, m = g_r('#6a4428', '#8a5a34', '#b88050', '#d8a870');
  g_sombra(R, 122, 206, 160, 12, 5, L.arena[0], 0.42);
  for (const [a, b] of [[126, 138], [138, 126], [188, 200], [200, 188]]) { R.linea(a - 1, 147, b - 1, 160, k); R.linea(a + 2, 147, b + 2, 160, k); R.linea(a, 147, b, 160, m[a < b ? 2 : 1]); R.linea(a + 1, 147, b + 1, 160, m[a < b ? 1 : 0]); }
  R.poligono([[122, 137], [202, 137], [209, 147], [115, 147]], k); R.poligono([[123, 138], [201, 138], [207, 146], [117, 146]], (x, y) => (y === 138 ? m[3] : (y - 138) % 3 === 2 ? m[1] : m[2])); R.rect(115, 147, 208, 149, k); R.rect(116, 147, 207, 148, m[1]);
  // el plano: papel crema sobre la mesa y colgando; las habitaciones en azul y rosa, en cuadrículas como las paredes de detrás (sin letras)
  const pa = g_r('#b89c6a', '#d8c08c', '#f0e0b4', '#fbf2d4'), az = g_x('#2a4a7a'), ro = g_x('#d87a6a'), on = (x) => Math.round(Math.sin(x * 0.16 + t * 1.6) * 0.9);
  R.poligono([[130, 137], [194, 137], [198, 147], [126, 147]], (x, y) => (y === 137 ? pa[1] : pa[3]));
  for (let x = 126; x <= 198; x++) { const y1 = 163 + on(x) + (x > 190 ? Math.round((x - 190) * -0.3) : 0); for (let y = 147; y <= y1; y++) R.pset(x, y, x === 126 || x === 198 || y === y1 ? k : y === 147 ? pa[3] : Math.sin(x * 0.16 + t * 1.6) > 0.75 ? pa[3] : Math.sin(x * 0.16 + t * 1.6) < -0.7 ? pa[1] : pa[2]); }
  // los cuartos, desiguales, con sus puertas; un pasillo largo, un patio con sus columnas y los que «ya han encontrado», en rosa
  const vl = (x, y0, y1, p = -9) => { for (let y = y0; y <= y1; y++) if (y !== p && y !== p + 1) R.pset(x, y + on(x), az); }, hl = (x0, x1, y, p = -99) => { for (let x = x0; x <= x1; x++) if (x < p || x > p + 2) R.pset(x, y + on(x), az); };
  for (const [x0, y0, x1, y1] of [[131, 150, 137, 154], [153, 157, 162, 161]]) for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) R.pset(x, y + on(x), (x + y) & 1 ? ro : g_x('#f0b8a0'));
  hl(130, 176, 149); hl(130, 176, 161, 140); vl(130, 149, 161); vl(176, 149, 161, 154); hl(130, 138, 155, 133); vl(138, 149, 155); vl(147, 149, 161, 157); vl(152, 149, 161, 151); hl(152, 163, 156, 156); vl(163, 149, 161, 158);
  for (const x of [167, 171]) for (const y of [152, 155, 158]) { R.pset(x, y + on(x), az); R.pset(x + 1, y + on(x), az); }
  // la pirámide, vista desde arriba: un cuadro con sus dos diagonales
  for (let y = 149; y <= 161; y++) for (let x = 181; x <= 193; x++) { const i = x - 181, j = y - 149, bo = i === 0 || j === 0 || i === 12 || j === 12; R.pset(x, y + on(x), bo || i === j || i + j === 12 ? g_x('#7a4a26') : j < i && i + j < 12 ? g_x('#f0c884') : j > i && i + j > 12 ? g_x('#b8844a') : g_x('#d8a460')); }
  R.linea(134, 139, 190, 139, pa[1]); hl(133, 158, 142); hl(166, 193, 143);
  // los pesos, el tintero, el compás de latón y la regla
  R.rect(125, 135, 131, 140, k); R.rect(126, 136, 130, 139, g_x('#f0c860')); R.rect(126, 139, 130, 139, g_x('#a8741e')); R.rect(192, 135, 198, 140, k); R.rect(193, 136, 197, 139, g_x('#3a5a8a')); R.pset(194, 136, g_x('#a8c8f0')); R.rect(194, 133, 196, 135, k); R.linea(196, 133, 201, 125, g_x('#f6f0e0')); R.linea(197, 133, 202, 126, g_x('#b8a890'));
  R.linea(160, 141, 164, 136, g_x('#c8902a')); R.linea(168, 141, 164, 136, g_x('#f0c860')); R.pset(164, 135, k);
  // el primer término: el canto de un murete roto, matas y cascotes
  g_mata(R, 18, 180, 12, t, [g_x('#4a3a2c'), g_x('#7e7c44'), g_x('#bcb468')], 7); g_piedra(R, 34, 178, 14, 8, 11, L.adobe, { k }); g_piedra(R, 288, 178, 16, 9, 12, L.adobe, { k }); g_piedra(R, 276, 179, 8, 5, 13, L.adobe, { k });
  const s = o.sepia ?? 0; if (s > 0) { const B = R.buf, S0 = g_r('#2e1c12', '#5a3a22', '#8a6238', '#b88e58', '#dcba84', '#f6e4ba'); for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x, c = B[i], lu = ((c & 255) * 0.3 + ((c >>> 8) & 255) * 0.59 + ((c >>> 16) & 255) * 0.11) / 255, d = Math.max(Math.abs(x - 159.5) / 160, Math.abs(y - 89.5) / 90), vi = d > 0.86 ? (d - 0.86) * 4.5 : 0; let f = lu * 5.4; f = Math.max(0, Math.min(4.99, f)); const q = Math.floor(f), g = z_mez(S0[q], S0[q + 1], Math.round((f - q) * 4) / 4); B[i] = z_mez(z_mez(c, g, s * 0.86), S0[5], Math.min(0.85, vi) * s); }
    for (let q = 0; q < 5; q++) if (h(q, Math.floor(t * 9), 15) > 0.6) { const x = Math.floor(h(q, Math.floor(t * 9), 16) * 320), y = Math.floor(h(q, Math.floor(t * 9), 17) * 180); R.pset(x, y, S0[5]); R.pset(x + 1, y + 1, S0[4]); } }
}

// EL CUARTITO: tres cuartos de una casita de pueblo, sin techo y de cara, con el del medio tan estrecho que quien está dentro toca las dos paredes; detrás, la pirámide enorme
function g_cuartito(R, t, o) {
  const L = g_LUZ.mediodia, hor = 90, Z0 = 16.6;
  R.copiar(g_fijo(R, 'cua-cielo', () => g_cielo(R, L, hor + 14, 4)));
  g_nubes(R, t, 8, L, { y0: 24, alto: 34, sx: 40, sy: 9, um: 0.55, v: 2.2 }); g_nubes(R, t, 9, L, { y0: 58, alto: 26, sx: 30, sy: 5, um: 0.58, v: 1, f: 0.2 });
  g_pega(R, g_fijo(R, 'cua-lejos', () => { for (let x = 0; x < 320; x++) for (let y = 92 - Math.round(g_vn(x * 0.025, 4, 18) * 9); y < 124; y++) R.pset(x, y, g_tono(L.arena, 0.7 + (g_vn(x * 0.1, y * 0.3, 19) - 0.5) * 0.3, x, y)); g_piramide(R, 92, 122, 236, 96, L, { luz: 1, hora: 'dia', aire: 0.2 }); }));
  const H = (X, Z) => 0.03 * Math.sin(X * 2 + Z) + (Z > 18 ? 0.5 + 0.4 * Math.sin(X * 0.3) : 0) + (Z < 13.2 ? 0.12 : 0) * g_vn(X, Z, 20) + 0.5 * Math.exp(-(((X - 8) / 1) ** 2 + ((Z - 16) / 0.8) ** 2)) + 0.4 * Math.exp(-(((X + 8.2) / 1) ** 2 + ((Z - 15.9) / 0.9) ** 2)), G = g_guarda('cua-geo', () => ({}));
  g_pega(R, g_fijo(R, 'cua-suelo', () => {
    const cajas = [], alto = (X) => 3.05 - Math.floor((g_vn(X * 0.55, 5, 21) * 1.5 + h(Math.floor(X / 0.55), 1, 22) * 0.35) * 5) / 5 * 0.8 + (Math.abs(X) < 1.4 ? 0.45 : 0);
    for (let X = -10.4; X < 11.2; X += 0.55) cajas.push({ x0: X, x1: X + 0.55, z0: Z0, z1: Z0 + 0.55, y0: -0.5, y1: alto(X) });   // la pared del fondo, con la coronación comida
    const lado = (X, g, zf, a0, a1, k, ab = 0) => { const n = Math.round((Z0 - zf) / 0.25); for (let i = 0; i < n; i++) { const u = i / (n - 1), q = X + ab * Math.max(0, 15.5 - zf - i * 0.25), y1 = Math.round(lerp(a0, a1, Math.floor(u * n / 2) / (n / 2)) * 4 + (h(i >> 1, k, 23) - 0.5) * 1.2) / 4; cajas.push({ x0: q - g / 2, x1: q + g / 2, z0: zf + i * 0.25, z1: zf + (i + 1) * 0.25, y0: -0.5, y1 }); } };
    lado(-1.03, 0.6, 12.6, 1.5, 3.2, 1, -0.34); lado(1.03, 0.6, 12.6, 1.5, 3.2, 2, 0.34); lado(-8.9, 0.55, 12.9, 0.6, 2.6, 3); lado(9, 0.55, 12.6, 0.9, 2.8, 4);
    for (const [a, b, al, k] of [[-8.9, -5.9, 0.4, 5], [6.6, 9, 0.42, 8]]) for (let X = a; X < b; X += 0.55) cajas.push({ x0: X, x1: X + 0.55, z0: 12.7, z1: 13.2, y0: -0.5, y1: al * (0.6 + h(X * 3 | 0, k, 24) * 0.8) });   // lo que queda del muro de delante
    cajas.push({ x0: -4.7, x1: -1.6, z0: 15.7, z1: Z0, y0: -0.5, y1: 0.55, m: 'poyo' });   // el poyo
    for (let i = 0; i < 5; i++) cajas.push({ x0: 5.6 + i * 0.62, x1: 6.24 + i * 0.62, z0: 15.6, z1: Z0, y0: -0.5, y1: 0.45 + i * 0.45, m: 'poyo' });   // la escalera de la azotea
    const nichos = [[-3.3, 1.25, 1.95, 0.42], [2.5, 1.15, 1.85, 0.42], [4.1, 1.15, 1.85, 0.42], [0, 1.9, 2.4, 0.26]];
    G.g = g_traza(R, { hor, F: 230, alt: 4.49, H, L, cajas, sol: [0.24, 0.74, -0.62], lejos: 60, cerca: 5, b0: 30, b1: 90, bm: 0.5, color: (p) => {
      if (p.m === 'suelo') return p.Z < 16.7 && p.Z > 12 ? g_cArena({ ...p, l: p.l * 0.86 }, L) : null;
      if (p.m === 'poyo') { let v = p.som ? 0.24 : p.cara === 2 ? 0.86 : 0.5 + p.l * 0.2; v += (g_vn(p.X * 3, p.Y * 3 + p.Z * 2, 25) - 0.5) * 0.18; return g_tono(L.adobe, v, p.x, p.y, 0.12); }
      if (p.cara === 0 && p.Z < 16.7 && p.Z > 16) { for (const [nx, a, b, w] of nichos) { const u = (p.X - nx) / w, v = (p.Y - a) / (b - a); if (Math.abs(u) < 1 && v > 0 && v < 1 - Math.max(0, Math.abs(u) - 0.55) * 0.7) return g_tono(L.adobe, u > 0.55 ? 0.34 : v < 0.16 ? 0.5 : 0.08 + (1 - v) * 0.08, p.x, p.y); if (Math.abs(u) < 1.22 && v > -0.12 && v < 1.12) return g_tono(L.adobe, p.som ? 0.36 : 0.84, p.x, p.y); }
        // el zócalo encalado con su franja roja, que queda a trozos
        const e = g_fbm(p.X * 0.7 + 3, p.Y * 1.1, 26); if (p.X * 1 && e > 0.42 && p.Y < 1.5 + e && Math.abs(p.X) > 1.2) { if (Math.abs(p.Y - 1.02) < 0.075) return z_mez(g_x(p.som ? '#6a2e2a' : '#b8492e'), L.adobe[4], h(p.x, p.y, 27) > 0.8 ? 0.5 : 0); return g_tono(L.adobe, (p.som ? 0.36 : 0.78) + (g_vn(p.X * 5, p.Y * 5, 28) - 0.5) * 0.14, p.x, p.y); } }
      return null; } });
    const p = G.g.p, k = L.k;
    // el horno de pan, en el cuarto de la izquierda: una cúpula de barro con la boca negra de hollín, y la leña
    { const [x, y] = p(-6.4, 0, 15.2).map(Math.round), r = 13; for (let j = 0; j <= 20; j++) { const m = Math.round(j > 6 ? r * Math.sqrt(Math.max(0, 1 - ((j - 6) / 14.5) ** 2)) : r); for (let i = -m - 1; i <= m + 1; i++) { const u = i / m, bo = Math.abs(i) > m || j === 20; let v = 0.62 + u * 0.3 - (g_vn(i * 0.3, j * 0.3, 29) - 0.5) * 0.24; if (j % 5 === 0) v -= 0.1; R.pset(x + i, y - j, bo ? k : g_tono(L.adobe, v, x + i, y - j)); } } for (let j = 0; j <= 9; j++) { const m = Math.round(5 * Math.sqrt(1 - (j / 9.6) ** 2)); for (let i = -m - 1; i <= m + 1; i++) R.pset(x + i, y - j, Math.abs(i) > m || j === 9 ? L.adobe[1] : z_mez(g_x('#1e1216'), g_x('#4a2a22'), z_bay(x + i, y - j) > 0.8 ? 1 : 0)); } for (let j = 10; j < 16; j++) for (let i = -3; i <= 3; i++) if (z_bay(x + i, y - j) > (j - 9) * 0.13 + Math.abs(i) * 0.1) R.pset(x + i, y - j, L.adobe[1]); for (let q = 0; q < 4; q++) R.linea(x + 15 + q, y + 1 - q, x + 25 + q, y - 1 - q, g_r('#5a3820', '#8a5a34', '#b88050', '#6a4428')[q]); g_sombra(R, x - 13, x + 13, y + 1, -4, 2, k, 0.4); }
    // sobre el poyo, las vasijas; en los nichos, un candil; al otro lado, la tinaja grande en su pie, una rota y las pesas del telar
    { const c1 = g_BARROS[4], c2 = g_BARROS[2], c3 = g_BARROS[1]; let q = p(-3.9, 0.55, 16.1); g_vasija(R, Math.round(q[0]), Math.round(q[1]), 9, 11, c1, { asas: 1, banda: g_x('#f0dcb0') }); q = p(-2.9, 0.55, 16.1); g_vasija(R, Math.round(q[0]), Math.round(q[1]), 7, 7, c2, {}); q = p(-2.1, 0.55, 16.1); g_vasija(R, Math.round(q[0]), Math.round(q[1]), 8, 9, c3, { hollin: 1 });
      q = p(3.4, 0, 15.6); g_vasija(R, Math.round(q[0]), Math.round(q[1]), 17, 22, c2, { boca: 0.6, asas: 1, banda: g_x('#a8502e') }); q = p(4.9, 0, 15.3); g_vasija(R, Math.round(q[0]), Math.round(q[1]), 13, 14, c1, { rota: 1 }); q = p(5.7, 0, 13.9); g_vasija(R, Math.round(q[0]), Math.round(q[1]), 9, 8, c3, { hollin: 1 });
      q = p(2.5, 1.2, 16.6); R.rect(Math.round(q[0]) - 2, Math.round(q[1]) - 3, Math.round(q[0]) + 2, Math.round(q[1]) - 2, g_x('#c06a36')); R.pset(Math.round(q[0]) + 3, Math.round(q[1]) - 3, g_x('#f0a060')); }
    // el molino de mano, el cedazo y los tiestos por el suelo
    { let [x, y] = p(-3.6, 0, 14.4).map(Math.round); R.poligono([[x - 9, y + 1], [x - 7, y - 5], [x + 9, y - 3], [x + 10, y + 1]], k); R.poligono([[x - 8, y], [x - 6, y - 4], [x + 8, y - 2], [x + 9, y]], (a, b) => (b < y - 2 ? g_x('#b8a8a0') : g_x('#84767a'))); R.rect(x - 2, y - 8, x + 4, y - 5, k); R.rect(x - 1, y - 7, x + 3, y - 6, g_x('#a89a98')); for (let i = 0; i < 8; i++) R.pset(x - 5 + i * 2, y - 3, g_x('#f0d898'));
      for (let q = 0; q < 12; q++) { const Z = 12.4 + h(q, 1, 30) * 3, X = (h(q, 2, 30) > 0.5 ? 2.6 : -8) + h(q, 3, 30) * 5.4, [a, b, e] = p(X, 0, Z); if (q % 2) g_tiesto(R, Math.round(a), Math.round(b), Math.round(e * 0.3), 3, q); else g_piedra(R, a, b, 3 + Math.round(h(q, 4, 30) * 5), 3, q, L.adobe, { som: -1 }); } }
    { const [x, y] = [276, 172]; g_cesta(R, x, y, 20, 11, 'arena', k); }
  }));
  // por detrás de la casa pasan los obreros con sus cestas: los tapa la pared del fondo
  { const p = G.g.p, b = g_CAJA.get('cua-suelo'), B = R.buf, Q = G.g.que; for (let q = 0; q < 4; q++) { const X = -26 + ((t * 1.5 + q * 13.5) % 54), [x, y, e] = p(X, 0.7, 34); g_gente(R, x, y, 1.7 * e, t + q * 0.3, { dir: 1, anda: 1, cesta: 1, ropa: q, k: L.k }); } for (let y = 96; y < 122; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x; if (Q[i] > 1 && b[i]) B[i] = b[i]; } }
  g_viento(R, t, 158, 178, L.arena[5], 5, 36);
  // LA OLLA de cocina, medio enterrada delante de los pies (o.olla 0–1: la saca y deja el hoyo)
  { const u = o.olla ?? 0, x = 172, y = 171; for (let i = -9; i <= 9; i++) for (let j = -2; j <= 2; j++) if ((i / 9) ** 2 + (j / 2.6) ** 2 < 1) R.pset(x + i, y + j, u > 0.5 ? (j < 0 ? L.arena[0] : L.arena[1]) : L.arena[2]); if (u < 0.5) { const s = Math.round(u * 8); R.recorte([x - 16, 0, x + 16, y + 1]); g_vasija(R, x, y + 6 - s, 17, 15, g_BARROS[4], { olla: 1, asas: 1, banda: g_x('#8a3a22') }); R.recorte(null); for (let i = -8; i <= 8; i++) { const a = Math.round(1.4 + Math.sin(i * 0.9) * 0.8 + (Math.abs(i) > 5 ? 0.6 : 0)); for (let j = 0; j < a; j++) R.pset(x + i, y + 1 - j, j === a - 1 ? L.arena[5] : L.arena[4]); } if (Math.sin(t * 2.4) > 0.8) { R.pset(x - 3, y - 7, g_x('#ffffff')); R.pset(x - 4, y - 7, g_x('#fff0d0')); } } else for (let q = 0; q < 4; q++) { const v = (t * 0.8 + q / 4) % 1; R.pset(x - 7 + q * 4, Math.round(y - 1 + v * 2), L.arena[5]); } }
  // vida: palomas en lo alto del muro, una lagartija que cruza la pared, la arena que escurre y las moscas
  const muro = (x) => { const X = (x + 0.5 - 160) * Z0 / 230, i = Math.floor((X + 10.4) / 0.55), x0 = -10.4 + i * 0.55, a = 3.05 - Math.floor((g_vn(x0 * 0.55, 5, 21) * 1.5 + h(Math.floor(x0 / 0.55), 1, 22) * 0.35) * 5) / 5 * 0.8 + (Math.abs(x0) < 1.4 ? 0.45 : 0); return Math.round(hor + (4.49 - a) * 230 / (Z0 + 0.25)); };
  for (const [x, q] of [[214, 0], [223, 1], [118, 2]]) { const y = muro(x) - 1, pic = Math.sin(t * 1.3 + q * 2) > 0.7 ? 1 : 0, c = g_r('#6a7486', '#98a4b4', '#d0d8e0'); R.rect(x - 2, y - 3, x + 2, y - 1, c[1]); R.rect(x - 1, y - 1, x + 1, y - 1, c[2]); R.pset(x - 3, y - 2, c[0]); R.pset(x - 4, y - 1, c[0]); R.rect(x + 2, y - 5 + pic * 2, x + 3, y - 4 + pic * 2, c[0]); R.pset(x + 4, y - 4 + pic * 2, g_x('#e8a040')); R.pset(x, y, g_x('#d06a5a')); }
  { const u = (t * 0.22) % 2, v = u < 0.4 ? u / 0.4 : u < 1 ? 1 : u < 1.4 ? 1 - (u - 1) / 0.4 : 0, x = Math.round(lerp(252, 268, v)), y = 136 - Math.round(v * 6), c = g_x('#5a6a3a'), w = Math.floor(t * 8) % 2; R.linea(x - 4, y + 1, x + 1, y, c); R.pset(x + 2, y - 1, c); R.pset(x + 3, y - 1, g_x('#8a9a4a')); if (u < 0.4 || (u > 1 && u < 1.4)) { R.pset(x - 2 + w, y + 2, c); R.pset(x + 1 - w, y - 2 + 1, c); } R.pset(x - 5, y + 2, c); }
  for (let q = 0; q < 9; q++) { const v = (t * 0.7 + q / 9) % 1, y = Math.round(lerp(muro(186) + 1, 152, v)); if (h(q, Math.floor(t * 0.7 + q / 9), 31) > 0.25) R.pset(186 + (q % 2), y, L.arena[4 + (q & 1)]); }
  if ((o.olla ?? 0) < 0.5) for (let q = 0; q < 3; q++) R.pset(Math.round(172 + Math.sin(t * 3.1 + q * 2) * 9), Math.round(158 + Math.cos(t * 4.3 + q * 3) * 4), L.k);
  return { suelo: 158, libre: [30, 300], horizonte: hor, paredes: [149, 171], sitio: [153, 158], olla: [172, 171], piramide: { cx: 92, cima: 26 }, horno: [64, 156], cuartos: [[26, 136], [149, 171], [184, 296]] };
}

function g_cuartitoD(R, t) { const L = g_LUZ.mediodia; g_piedra(R, 6, 179, 18, 10, 21, L.adobe, { k: L.k, som: -1 }); g_piedra(R, 24, 180, 10, 6, 22, L.adobe, { k: L.k, som: -1 }); g_mata(R, 306, 180, 13, t, [g_x('#4a3a2c'), g_x('#76803e'), g_x('#b4b45e')], 9); }

// EL CAMPAMENTO: la tienda remendada, la mesa de cajas con los tiestos ordenados y, a la izquierda, el montón de basura antigua; por la tarde, con el sol a la derecha
function g_mesaTiestos(R, t) {
  const L = g_LUZ.tarde, k = L.k, m = g_r('#5a3820', '#7e5230', '#a87444', '#d09a5c', '#ecc284');
  g_sombra(R, 116, 232, 155, -14, 6, L.arena[0], 0.42);
  // las cajas que hacen de patas, con sus tablas y sus clavos, y una con paja que asoma
  for (const [x0, x1, q] of [[122, 146, 0], [148, 172, 1], [180, 203, 2], [205, 228, 3]]) { R.rect(x0 - 1, 137, x1 + 1, 155, k); for (let y = 138; y <= 154; y++) for (let x = x0; x <= x1; x++) { const f = (y - 138) % 6; let v = 0.52 + (h(q, Math.floor((y - 138) / 6), 32) - 0.5) * 0.2 + (Math.sin(x * 0.4 + y * 2 + q) > 0.8 ? -0.12 : 0) + (x > x1 - 4 ? 0.1 : 0); if (f === 5) v = 0.06; else if (f === 0) v += 0.16; R.pset(x, y, g_tono(m, v, x, y, 0.1)); } for (const x of [x0 + 2, x1 - 3]) { R.rect(x, 138, x + 1, 154, m[1]); R.rect(x, 138, x, 154, m[3]); for (let y = 140; y < 154; y += 6) R.pset(x + 1, y, g_x('#e0e0e8')); } }
  R.rect(173, 139, 179, 154, g_x('#36222a')); for (let i = 0; i < 9; i++) R.linea(156 + i, 149, 154 + i * 1.4, 144 + (i % 3), g_x(i % 2 ? '#f0d078' : '#c89a44'));
  // el tablero, visto un poco desde arriba, con sus tres tablones
  R.poligono([[125, 122], [225, 122], [234, 138], [116, 138]], k); R.poligono([[126, 123], [224, 123], [232, 137], [118, 137]], (x, y) => { let v = 0.76 + (g_vn(x * 0.09, y * 0.8, 33) - 0.5) * 0.3; if (y === 127 || y === 132) v = 0.32; else if (Math.sin(x * 0.22 + y * 3.1) > 0.88) v -= 0.14; return g_tono(m, v, x, y, 0.1); }); R.rect(115, 138, 234, 141, k); R.rect(116, 138, 233, 140, m[2]); R.rect(116, 138, 233, 138, m[4]); for (let x = 118; x < 232; x += 9) R.pset(x, 140, m[1]);
  // LOS TIESTOS EN FILAS: cada fila, de una clase, de menor a mayor
  for (const [y, n, x0, x1, b, a] of [[126, 13, 130, 196, 2, 3], [130, 12, 128, 197, 0, 3], [134, 11, 125, 198, 3, 4], [138, 11, 122, 199, 4, 5]]) for (let q = 0; q < n; q++) { const u = q / (n - 1), w = Math.round(3 + u * 3.4), x = Math.round(lerp(x0, x1 - 6, u)); g_tiesto(R, x, y - 1, w, Math.max(2, Math.round(a * (0.7 + u * 0.4))), b + 5 * (q % 3)); }
  // las latas, el cuaderno con su lápiz, la lámpara de aceite y la lupa
  for (const [x, y, w, a, c, c2] of [[205, 130, 7, 9, '#c8ccd4', '#b83a30'], [213, 129, 6, 7, '#c8ccd4', '#3a6a9a']]) { R.rect(x - 1, y - a, x + w, y, k); for (let j = 0; j < a; j++) for (let i = 0; i < w; i++) R.pset(x + i, y - 1 - j + 0, j === a - 1 || j === 0 ? g_x(c) : z_mez(g_x(c2), i > w * 0.6 ? g_x('#ffe0a0') : k, i > w * 0.6 ? 0.35 : i === 0 ? 0.4 : 0)); }
  R.poligono([[203, 132], [214, 132], [216, 137], [203, 137]], k); R.poligono([[204, 133], [208, 133], [209, 136], [204, 136]], g_x('#fbf2d4')); R.poligono([[209, 133], [213, 133], [215, 136], [210, 136]], g_x('#ece0bc')); for (let j = 133; j < 136; j++) for (let i = 205; i < 208; i += 2) R.pset(i, j, g_x('#a89878'));
  { const x = 225, y = 134, ll = Math.sin(t * 9) * 0.6; R.rect(x - 3, y - 4, x + 3, y, k); R.rect(x - 2, y - 3, x + 2, y - 1, g_x('#c8902a')); R.rect(x - 2, y - 3, x - 1, y - 1, g_x('#8a5e1c')); R.rect(x - 2, y - 11, x + 2, y - 4, k); R.rect(x - 1, y - 11, x + 1, y - 5, g_x('#e8f0e0')); R.rect(x - 1, y - 8, x + 1, y - 6, g_x('#ffd070')); R.pset(x, Math.round(y - 8 + ll), g_x('#fff8d8')); R.pset(x, y - 12, k); }
}

function g_campamento(R, t, o) {
  const L = g_LUZ.tarde, hor = 92;
  R.copiar(g_fijo(R, 'cam-cielo', () => g_cielo(R, L, hor + 6, 5, null)));
  g_nubes(R, t, 10, L, { y0: 16, alto: 34, sx: 56, sy: 7, um: 0.52, v: 1.6 }); g_nubes(R, t, 11, L, { y0: 54, alto: 32, sx: 30, sy: 5, um: 0.56, v: 3 });
  g_pega(R, g_fijo(R, 'cam-lejos', () => { for (let x = 0; x < 320; x++) for (let y = 93 - Math.round(g_vn(x * 0.03 + 4, 6, 34) * 9); y < 104; y++) R.pset(x, y, z_mez(L.arena[3], L.bruma, 0.5)); g_piramide(R, 78, 99, 104, 48, L, { luz: 1, hora: 'tarde', aire: 0.2 }); const V = [z_mez(C.palmaS, L.bruma, 0.55), z_mez(C.palma, L.bruma, 0.55), z_mez(C.verdeL, L.bruma, 0.5), z_mez(C.maderaS, L.bruma, 0.55)]; g_palmar(R, 134, 210, 96, 7, V, 8); }));
  const monte = (X, Z) => 2.5 * Math.pow(Math.max(0, 1 - ((X + 7.6) / 2.9) ** 2 - ((Z - 15.2) / 1.7) ** 2), 0.62) * (0.88 + 0.24 * g_vn(X * 1.2, Z * 1.2, 35)), H = (X, Z) => monte(X, Z) + 0.08 * Math.sin(X * 0.6 + Z * 0.3) + 1.1 * g_sua((Z - 26) / 22) * (0.5 + 0.5 * Math.sin(X * 0.14 + Z * 0.11 + 1)), G = g_guarda('cam-geo', () => ({}));
  g_pega(R, g_fijo(R, 'cam-suelo', () => {
    const mu = (a, b, c, d, al, k) => g_muro(H, a, b, c, d, al, k, { tramo: 1, comido: 0.35, hueco: 0.06, g: 0.6 }), cajas = [...mu(-17, 30, -4, 30, 1.4, 21), ...mu(-17, 37, -4, 37, 1.5, 22), ...mu(-4, 30, -4, 44, 1.5, 23), ...mu(-10.5, 30, -10.5, 44, 1.5, 24), ...mu(1, 42, 14, 42, 1.6, 25), ...mu(1, 42, 1, 52, 1.6, 26), ...mu(7, 42, 7, 52, 1.6, 27)];
    const CEN = g_r('#4a3038', '#6e4c48', '#94705a', '#b89470', '#d8ba88', '#f2dca4');
    G.g = g_traza(R, { hor, F: 230, alt: 4.49, H, L, cajas, sol: [0.72, 0.42, -0.16], lejos: 150, cerca: 6, b0: 24, b1: 130, bm: 0.55, color: (p) => { if (p.m !== 'suelo') return null; const a = monte(p.X, p.Z); if (a < 0.06 + h(p.x >> 1, p.y, 36) * 0.12) return null; let v = (p.som ? 0.2 : 0.3) + p.l * 0.55 + (g_vn(p.X * 4, p.Z * 4 + p.Y * 5, 37) - 0.5) * 0.2; const q = Math.sin(p.Y * 9 + g_vn(p.X * 2, p.Z, 38) * 5); if (q > 0.7) v -= 0.08; return g_tono(q > -0.2 ? CEN : L.adobe, v, p.x, p.y, 0.14); } });
    // el montón: tiestos, asas, cuellos de vasija, paja, trapos y ceniza, clavados por todas partes
    for (let q = 0; q < 96; q++) { const X = -10.4 + h(q, 1, 39) * 5.6, Z = 15.6 - q / 96 * 2.1, a = monte(X, Z); if (a < 0.12) continue; const [x, y] = G.g.p(X, H(X, Z), Z).map(Math.round), e = 4 + Math.round(h(q, 2, 39) * 4); if (y > 163) continue; if (q % 11 === 0) { R.linea(x, y, x + 5, y - 4, g_x('#e8c870')); R.linea(x + 1, y, x + 4, y - 6, g_x('#c89a44')); } else if (q % 17 === 3) g_vasija(R, x, y, 9, 8, g_BARROS[q % 5], { rota: 1, asas: 1 }); else g_tiesto(R, x, y, e, 2 + Math.round(h(q, 3, 39) * 2), q); }
    g_vasija(R, 34, 162, 13, 15, g_BARROS[2], { rota: 1, asas: 1 }); g_tiesto(R, 78, 165, 8, 5, 0); g_tiesto(R, 90, 167, 5, 3, 4); g_tiesto(R, 18, 169, 6, 4, 1);
    for (let q = 0; q < 22; q++) { const x = Math.round(h(q, 4, 40) * 316), y = 158 + Math.round(h(q, 5, 40) * 20); if (q % 3) g_piedra(R, x, y, 3 + Math.round(h(q, 6, 40) * 3), 2, q, L.arena, { som: -1 }); else R.linea(x, y, x + 3, y - 1, g_x('#c89a44')); }
  }));
  // al fondo, la excavación que sigue: dos que cavan y uno que lleva la cesta
  { const tn = (c) => z_mez(c, L.bruma, 0.25), p = G.g.p; for (const [X, Z, q] of [[-1.6, 33, { cava: 1, ropa: 1 }], [1.8, 34, { cava: 1, dir: -1, ropa: 0 }]]) { const [x, y, e] = p(X, H(X, Z), Z); g_gente(R, x, y, 1.65 * e, t, { tn, ...q }); } const u = (t * 0.06) % 2, v = u < 1 ? u : 2 - u, X = lerp(-2, 9, v), [x, y, e] = p(X, H(X, 36), 36); g_gente(R, x, y, 1.65 * e, t, { tn, anda: 1, cesta: 1, dir: u < 1 ? 1 : -1, ropa: 2 }); }
  const T1 = g_tienda(R, 204, 134, 88, 60, t, g_r('#6a4a48', '#94705e', '#c09a74', '#e0c090', '#f6dcac', '#fff0c8'), { k: L.k, techo: 0.72, boca: 0.62, sx: 12, remiendos: [[0.42, 0.74, 9, 8, '#8a9ab0'], [0.62, 0.5, 10, 9, '#c86a4a'], [0.75, 0.82, 7, 6, '#b8a05a'], [0.56, 0.24, 8, 7, '#7a8a5a']], interior: (X, Y) => { R.rect(X(0.13), Y(0.14), X(0.31), Y(0.06), g_x('#6a4a5a')); R.rect(X(0.13), Y(0.17), X(0.31), Y(0.14), g_x('#a88a7a')); R.rect(X(0.13), Y(0.06), X(0.14), Y(0), g_x('#5a3820')); R.rect(X(0.3), Y(0.06), X(0.31), Y(0), g_x('#5a3820')); } });
  // el cordel con etiquetas en blanco, de la tienda a un poste, y una camisa tendida
  { const [ax, ay] = [T1.cumbre[0], T1.cumbre[1] + 12], bx = 116, by = 90; R.rect(bx - 1, by - 3, bx + 1, 146, L.k); R.rect(bx, by - 2, bx, 145, g_x('#b88050')); g_sombra(R, bx - 1, bx + 1, 147, -14, 4, L.arena[0], 0.42);
    const yy = (u) => lerp(by, ay, u) + Math.sin(u * Math.PI) * (9 + Math.sin(t * 1.3) * 0.8); for (let i = 0; i <= 110; i++) { const u = i / 110; R.pset(Math.round(lerp(bx, ax, u)), Math.round(yy(u)), g_x('#6a4a38')); }
    for (let q = 0; q < 9; q++) { const u = 0.06 + q * 0.065 + (q > 4 ? 0.29 : 0), x = lerp(bx, ax, u), y = yy(u), w = Math.sin(t * 2.6 + q * 0.8) * 1.6; R.pset(Math.round(x), Math.round(y) + 1, g_x('#6a4a38')); for (let j = 0; j < 7; j++) for (let i = -2; i <= 2; i++) { if (j === 0 && Math.abs(i) === 2) continue; R.pset(Math.round(x + i + w * j / 7), Math.round(y) + 2 + j, j === 1 && i === 0 ? L.k : i === -2 ? g_x('#c8a878') : g_x('#fff4d4')); } }
    { const u = 0.5, x = lerp(bx, ax, u), y = yy(u), w = Math.sin(t * 2.1) * 2; for (let j = 0; j < 15; j++) { const an = j < 5 ? 10 : 6; for (let i = -an; i <= an; i++) { const X = Math.round(x + i + w * j / 15), b = Math.abs(i) === an || j === 14 || (j === 4 && Math.abs(i) > 6); R.pset(X, Math.round(y) + j, b ? L.k : i < -2 ? g_x('#7a94b8') : (i + j) % 5 === 0 ? g_x('#8aa8cc') : g_x('#a8c4e0')); } } R.pset(Math.round(x) - 7, Math.round(y), g_x('#b88050')); R.pset(Math.round(x) + 7, Math.round(y), g_x('#b88050')); } }
  // la lumbre con su tetera que humea
  { const x = 304, y = 157; for (const [i, j] of [[-6, 0], [-3, 1], [1, 2], [5, 1], [6, -1]]) g_piedra(R, x + i - 2, y + j, 5, 3, i + 9, L.arena, { som: -1 }); for (let i = -2; i <= 3; i++) { const a = 2 + Math.round(Math.abs(Math.sin(t * 8 + i * 1.7)) * 3); for (let j = 0; j < a; j++) R.pset(x + i, y - 1 - j, j < 1 ? C.fuegoL : j < a - 1 ? C.fuego : C.brasa); } R.linea(x - 8, y, x, y - 19, L.k); R.linea(x + 8, y, x, y - 19, L.k); R.linea(x, y - 19, x, y - 12, g_x('#6a5a5a')); for (let j = 0; j < 6; j++) for (let i = -4; i <= 4; i++) if (Math.abs(i) < 5 - (j === 0 || j === 5 ? 1.5 : 0)) R.pset(x + i, y - 11 + j, Math.abs(i) > 3 || j === 5 ? L.k : i > 1 ? g_x('#a87858') : g_x('#5a4a50')); R.linea(x + 5, y - 8, x + 7, y - 11, L.k); for (let q = 0; q < 7; q++) { const u = (t * 0.35 + q / 7) % 1; const X = x + 7 + Math.sin(u * 5 + q) * 2 + u * 7, Y = y - 12 - u * 30, r = 0.6 + u * 2; if (u < 0.9) R.disco(X, Y, r, (a, b) => z_bay(a, b) > u * 0.9 + 0.06 ? z_mez(R.pget(a, b), g_x('#fff6e0'), 0.6 - u * 0.3) : R.pget(a, b)); } }
  { const x = 274, y = 176, D = { k: L.k, a: g_x('#c08a50'), s: g_x('#8a5a34'), m: g_x('#f8e4bc'), n: g_x('#5a3828') }, ca = Math.sin(t * 0.8) > 0.6 ? 1 : 0, w = Math.round(Math.sin(t * 9) * 2); g_sombra(R, x + 3, x + 15, y + 1, -9, 3, L.arena[0], 0.42);
    for (let i = 0; i < 6; i++) { R.pset(x + 14 + i, y - 2 - Math.round(i * 0.8) - (i > 2 ? Math.round(w * i / 6) : 0), D.a); R.pset(x + 14 + i, y - 1 - Math.round(i * 0.8) - (i > 2 ? Math.round(w * i / 6) : 0), D.k); if (i > 3) R.pset(x + 14 + i, y - 3 - Math.round(i * 0.8) - Math.round(w * i / 6), D.m); }
    ['...kkkk', '..kaaaakk', '.kakaaannk', 'kaaaaaannk', 'kmmaaannnk', '.kkkaaankk', '...kaaaaakk', '...kmaaaaaak', '...kmmaaaaaak', '...kmmaaaaaaak', '...kmaaaaaaaak', '...kaakaassaaak', '...kaakasaaaaak', '...kaakaaaaaaak', '..kaakkaaaaaask', '..kmmkkmmmkkkk'].forEach((f, j) => { for (let i = 0; i < f.length; i++) if (f[i] !== '.') R.pset(x + i, y - 15 + j - (j < 6 ? ca : 0), D[f[i]]); }); }   // el perro del campamento, sentado, que mueve el rabo
  if (!o.mesaDelante) g_mesaTiestos(R, t);
  g_viento(R, t, 156, 178, L.arena[5], 4, 34); if (Math.sin(t * 0.5) > -0.6) for (let q = 0; q < 3; q++) g_milano(R, 40 + ((t * 7 + q * 13) % 300), 34 + q * 5 + Math.sin(t + q) * 2, t + q, g_x('#7a5a5a'), 0.6);
  return { suelo: 162, libre: [92, 300], detrasMesa: { suelo: 133, x: [124, 190] }, horizonte: hor, mesa: [116, 122, 234, 155], monton: { x0: 14, x1: 86, y0: 130, y1: 163, mano: [84, 158] }, estatuilla: [250, 160], piramide: { cx: 78, base: 99, cima: 51 } };
}

function g_campamentoD(R, t, o) { if (o.mesaDelante) g_mesaTiestos(R, t); const L = g_LUZ.tarde; g_mata(R, 306, 180, 10, t, [g_x('#4c3440'), g_x('#8a7a40'), g_x('#d0b458')], 12); g_tiesto(R, 8, 178, 9, 5, 0); g_tiesto(R, 22, 179, 6, 4, 2); }

// LA ZANJA en corte: arriba, el aire, la pirámide y la casita; debajo, la arena, la capa de las casas y LA CAPA BLANCA DE ASTILLAS, dos veces más alta que una persona
const g_zL = (y) => 112 + (y - 62) * 0.1 + Math.sin(y * 0.23) * 1.3 + Math.sin(y * 0.61) * 0.7, g_zR = (y) => 208 - (y - 62) * 0.1 + Math.sin(y * 0.27 + 2) * 1.3 + Math.sin(y * 0.55) * 0.7;

const g_zS = (x) => 62 + Math.round(Math.sin(x * 0.05) * 1.2 + Math.sin(x * 0.17) * 0.6);

// el color del corte en (x, y); d: 0 el corte de delante, 1 la pared del fondo de la zanja (más pequeña y con su aire)
function g_corte(L, x, y, d) {
  const w = (k, a, f = 0.045) => (g_vn(x * f, k, 41) - 0.5) * a, b1 = 73 + w(1, 5), b2 = 83 + w(2, 6), b3 = 136 + w(3, 5), q = h(x, y, 42), e = d ? 0.78 : 1;
  if (y < b1) { let v = 0.62 + Math.sin((y + w(5, 14, 0.03)) * 1.7) * 0.07 + (g_vn(x * 0.11, y * 0.4, 43) - 0.5) * 0.18; if (q > 0.985) v -= 0.3; return [L.arena, v]; }
  if (y < b2) { let v = 0.36 + (g_vn(x * 0.16, y * 0.5, 44) - 0.5) * 0.34; const f = Math.floor(y / 4), u = x / 9 + (f & 1) * 0.5, br = h(Math.floor(u), f, 45); if (br > 0.55) { v = 0.62 + (br - 0.75) * 0.5; if (y % 4 === 0 || u % 1 < 0.12) v = 0.2; } else if (br < 0.1 && q > 0.4) return [g_BARROS[0], 0.6]; else if (br < 0.2) v = 0.08; return [L.adobe, v]; }   // la capa de las casas: adobes caídos, tiestos y carbón
  if (y < b3) return [g_BLANCA, g_lasca(x / (8.6 * e), y / (5.8 * e), d * 9)];
  if (y < 151 + w(4, 2)) { let v = 0.5 + Math.sin((y + w(6, 10, 0.03)) * 2.1) * 0.1 + (g_vn(x * 0.13, y * 0.6, 46) - 0.5) * 0.22; if (q > 0.98) v += 0.24; return [L.arena, v]; }
  let v = 0.3 + (g_vn(x * 0.09, y * 0.2, 47) - 0.5) * 0.5 - (y - 150) * 0.006; const p = h(Math.floor(x / 6), Math.floor(y / 4), 48); if (p > 0.9) v += 0.3; if (q > 0.985) v += 0.25; return [[C.tierra2, z_mez(C.tierra1, C.tierra2, 0.5), C.tierra1, z_mez(C.tierra0, C.tierra1, 0.5), C.tierra0, z_mez(C.tierra0, L.arena[2], 0.4)], v];
}

function g_zanja(R, t, o) {
  const L = g_LUZ.zanja, k = L.k;
  R.copiar(g_fijo(R, 'zan-cielo', () => g_cielo(R, L, 66, 6)));
  g_nubes(R, t, 12, L, { y0: 18, alto: 24, sx: 40, sy: 8, um: 0.54, v: 2.4 }); g_nubes(R, t, 13, L, { y0: 38, alto: 20, sx: 28, sy: 4, um: 0.56, v: 1.1, f: 0.2 });
  for (let q = 0; q < 4; q++) g_milano(R, ((t * 9 + q * 11) % 380) - 30, 30 + (q % 2) * 4 + Math.sin(t * 0.8 + q) * 2, t + q * 0.7, g_x('#3a4a6a'), 0.5);
  g_pega(R, g_fijo(R, 'zan-suelo', () => {
    for (let x = 0; x < 320; x++) for (let y = 61 - Math.round(g_vn(x * 0.03, 7, 49) * 6); y < 66; y++) R.pset(x, y, z_mez(L.arena[4], L.bruma, 0.4));
    g_piramide(R, 150, 63, 104, 40, L, { luz: -1, hora: 'dia', aire: 0.18 });
    // la pared del fondo de la zanja: las mismas capas, con la sombra en diagonal de la pared izquierda y un borde de arena arriba
    for (let y = 64; y < 146; y++) for (let x = Math.floor(g_zL(y)); x <= g_zR(y); x++) { if (y < 67) { R.pset(x, y, g_tono(L.arena, y === 64 ? 0.95 : 0.72, x, y)); continue; }
      const [r, v] = g_corte(L, x * 1.02 + 40, y < 70 ? y : y - 2, 1), so = x < g_zL(y) + 7 + (y - 62) * 0.5 + Math.sin(y * 0.3) * 1.5, c = g_tono(r, v * (so ? 0.74 : 0.9), x, y, 0.1); const fo = z_mez(c, g_x('#6a6488'), so ? 0.56 : 0.34); R.pset(x, y, !so && (x + y) % 2 === 0 && x < g_zL(y) + 10 + (y - 62) * 0.5 ? z_mez(fo, g_x('#6a6488'), 0.2) : g_zR(y) - x < 4 ? z_mez(fo, k, 0.25) : fo); }
    // el suelo de la zanja, por donde se pisa
    for (let y = 141; y < 157; y++) for (let x = Math.floor(g_zL(y)); x <= g_zR(y); x++) { if (y < 144 && h(x >> 1, y, 50) > (y - 140) / 4) continue; let v = 0.62 + (g_vn(x * 0.1, y * 0.4, 51) - 0.5) * 0.26 - (x < 150 + (y - 141) * 1.4 ? 0.2 : 0); const c = g_tono(L.arena, v, x, y, 0.12); R.pset(x, y, h(x, y, 52) > 0.965 ? g_BLANCA[4] : c); }
    for (let x = Math.floor(g_zL(144)); x <= g_zR(144); x++) R.pset(x, 143, z_mez(R.pget(x, 143), k, 0.35));
    // los dos cortes de delante y la tierra de abajo: el canto iluminado de la zanja y la sombra pegada a la pared
    for (let x = 0; x < 320; x++) { const s = g_zS(x); for (let y = s; y < 180; y++) { const iz = x < g_zL(y), de = x > g_zR(y); if (!iz && !de && y < 157) continue; const [r, v] = g_corte(L, x, y, 0); let c = g_tono(r, v, x, y, 0.1); if (y === s) c = L.arena[5]; else if (y === s + 1) c = L.arena[4]; const bo = iz ? g_zL(y) - x : x - g_zR(y); if (y < 157) { if (iz && bo < 1.2) c = z_mez(c, k, 0.7); else if (de && bo < 1.1) c = z_mez(c, k, 0.7); else if (de && bo < 3.2) c = z_mez(c, y > 84 ? g_x('#fffaf0') : L.arena[5], y > 84 ? 0.65 : 0.35); } R.pset(x, y, c); } }
    for (let x = Math.floor(g_zL(157)); x <= g_zR(157); x++) { R.pset(x, 157, k); R.pset(x, 158, z_mez(R.pget(x, 158), L.arena[3], 0.5)); }
    // raíces y matas en el borde
    for (let q = 0; q < 9; q++) { const x = Math.round([4, 14, 104, 216, 232, 250, 298, 306, 316][q]), s = g_zS(x); for (let j = 1; j < 6 + (q % 3) * 3; j++) if (h(q, j, 53) > 0.15) R.pset(x + Math.round(Math.sin(j * 0.8 + q) * 1.5), s + j, g_x('#6a4a30')); }
    // LA CASITA cortada, encima: dos muros con sus cimientos, la pared de atrás con su nicho, el suelo apisonado, el hogar y las ollas
    { const muro = (x0, x1, y0, y1, luz) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const com = y0 + Math.floor(h(x >> 2, x0, 54) * 5); if (y < com) continue; const f = Math.floor((y - 78) / 4), u = (x - x0) / 7 + (f & 1) * 0.5; let v = luz + (h(Math.floor(u), f, 55) - 0.5) * 0.24; if (((y - 78) % 4 + 4) % 4 === 0) v -= 0.24; else if (u % 1 < 0.13) v -= 0.2; if (y === com) v = 0.96; R.pset(x, y, x === x0 || x === x1 ? k : g_tono(L.adobe, v, x, y, 0.1)); } };
      muro(35, 85, 40, 67, 0.42); for (let y = 47; y < 58; y++) for (let x = 56; x < 65; x++) if (y > 48 || (x > 57 && x < 63)) R.pset(x, y, x === 64 || y === 57 ? L.adobe[3] : g_x('#2a1a18')); R.rect(58, 55, 62, 56, g_x('#c06a36')); R.pset(63, 55, g_x('#f0a060'));
      for (let x = 34; x < 86; x++) for (let j = 0; j < 4; j++) R.pset(x, 67 + j, j === 0 ? L.arena[4] : g_tono(L.adobe, 0.66 - j * 0.14, x, 67 + j)); muro(24, 35, 33, 79, 0.72); muro(84, 95, 37, 79, 0.66);
      g_vasija(R, 44, 66, 9, 10, g_BARROS[4], { asas: 1, banda: g_x('#f0dcb0') }); g_vasija(R, 76, 66, 11, 13, g_BARROS[2], { boca: 0.6 }); for (const [i, j] of [[62, 0], [68, 0], [65, -1]]) g_piedra(R, i - 2, 66 + j, 5, 3, i, L.adobe); for (let x = 96; x < 104; x++) R.pset(x, g_zS(x) - 1, L.adobe[3]); g_piedra(R, 97, 62, 7, 4, 3, L.adobe, { k }); g_piedra(R, 14, 62, 9, 5, 4, L.adobe, { k }); }
    // las piedritas al pie de las dos paredes
    for (let q = 0; q < 44; q++) { const u = h(q, 1, 56), l = q % 2, x = l ? g_zR(150) - 3 - u * u * 24 : g_zL(150) + 1 + u * u * 20, y = 145 + q / 44 * 10 - (1 - u) * 3; g_piedra(R, x, y, 3 + Math.round(h(q, 2, 56) * 5), 2 + Math.round(h(q, 3, 56) * 3), q, g_BLANCA, { oscuro: k }); }
    // el montón de lo que ya han sacado, arriba a la derecha
    for (let q = 0; q < 120; q++) { const u = h(q, 1, 57) * 2 - 1, f = q / 120, al = (1 - u * u) * 19 * (1 - f), x = 288 + u * 26 * (0.5 + f * 0.5), y = 62 - al; g_piedra(R, x - 3, y + 1, 4 + Math.round(h(q, 2, 57) * 5), 3 + Math.round(h(q, 3, 57) * 2), q, g_BLANCA, { sombra: f > 0.8 }); }
  }));
  // EL PISO (o.piso 0–1): la losa lisa que aparece desde el centro, con su canto en el corte
  { const u = o.piso ?? 0; if (u > 0) for (let y = 145; y < 163; y++) for (let x = Math.floor(g_zL(y)) + 1; x < g_zR(y); x++) { const d = Math.abs(x - 160 + (y - 150) * 0.6) - u * 52 + (g_vn(x * 0.4, y * 0.6, 58) - 0.5) * 7; if (d > 0) continue; const ju = y < 157 && (y === 150 || Math.abs(((x - 160) * (1 - (y - 150) * 0.012) + 200) % 24) < 1); let v = y > 156 ? 0.36 + (y === 157 ? 0.24 : 0) - (Math.abs((x + 200) % 24) < 1 ? 0.3 : 0) : ju ? 0.36 : 0.84 + (g_vn(x * 0.2, y * 0.5, 59) - 0.5) * 0.12; R.pset(x, y, d > -2 && y < 157 ? L.arena[2] : g_tono(g_r('#5a4838', '#8a7456', '#b89c72', '#dcc498', '#f2e2bc', '#fff8e0'), v, x, y, 0.1)); } }
  // el brillo de la capa blanca: destellos que se encienden y se apagan
  for (let q = 0; q < 26; q++) { const v = Math.sin(t * (1.2 + h(q, 1, 60)) + q * 1.9); if (v < 0.72) continue; const l = q % 2, x = Math.round(l ? 214 + h(q, 2, 60) * 104 : h(q, 2, 60) * 108), y = Math.round(90 + h(q, 3, 60) * 42); R.pset(x, y, g_x('#ffffff')); if (v > 0.88) for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) R.pset(x + i, y + j, z_mez(R.pget(x + i, y + j), g_x('#ffffff'), 0.6)); if (v > 0.96) for (const [i, j] of [[2, 0], [-2, 0], [0, 2], [0, -2]]) R.pset(x + i, y + j, z_mez(R.pget(x + i, y + j), g_x('#ffffff'), 0.4)); }
  // la escalera de mano, apoyada en la pared izquierda
  { const M = g_r('#5a3820', '#8a5a34', '#c08a54'), A = [138, 152], B0 = [120, 52]; for (let q = 0; q < 12; q++) { const u = (q + 0.6) / 12, x = Math.round(lerp(A[0], B0[0], u)), y = Math.round(lerp(A[1], B0[1], u)); R.rect(x - 1, y - 1, x + 9, y + 1, k); R.rect(x, y - 1, x + 8, y - 1, M[2]); R.rect(x, y, x + 8, y, M[1]); } for (const i of [0, 8]) for (let y = B0[1]; y <= A[1]; y++) { const x = Math.round(lerp(B0[0], A[0], (y - B0[1]) / (A[1] - B0[1]))) + i; R.pset(x - 1, y, k); R.pset(x, y, M[2]); R.pset(x + 1, y, M[0]); R.pset(x + 2, y, k); } R.rect(126, 66, 130, 67, g_x('#e8d8b0')); }
  // la polea: el poste con su brazo, la rueda que gira y la cesta que sube llena y baja vacía
  const ci = (t * 0.16 + (o.cesta ?? 0.1)) % 1, sube = ci < 0.5, u = sube ? g_sua(ci / 0.42) : 1 - g_sua((ci - 0.5) / 0.42), cy = Math.round(lerp(150, 74, u)), cx = 186 + Math.round(Math.sin(t * 1.7) * (1 + (1 - Math.abs(u - 0.5) * 2)));
  { const M = g_r('#5a3820', '#8a5a34', '#c08a54'); R.rect(213, 22, 217, 63, k); R.rect(214, 23, 215, 63, M[2]); R.rect(216, 23, 216, 63, M[0]); R.linea(215, 60, 228, 63, k); R.linea(214, 41, 200, 28, k); R.linea(215, 41, 201, 28, M[1]); R.rect(180, 24, 220, 28, k); R.rect(181, 25, 219, 26, M[2]); R.rect(181, 27, 219, 27, M[0]); for (let j = 0; j < 4; j++) R.rect(212, 24 + j, 218, 24 + j, j % 2 ? g_x('#e8d8b0') : g_x('#b89c6a'));
    const g = (sube ? 1 : -1) * t * 4; R.disco(186.5, 31.5, 4.4, k); R.disco(186.5, 31.5, 3.4, M[1]); for (let q = 0; q < 3; q++) { const a = g + q * 2.094; R.pset(Math.round(186 + Math.cos(a) * 2.4), Math.round(31 + Math.sin(a) * 2.4), M[2]); } R.pset(186, 31, g_x('#f0c860'));
    R.linea(186, 35, cx, cy - 14, g_x('#e8d8b0')); R.linea(190, 32, 208, 60, g_x('#e8d8b0')); R.linea(cx - 7, cy - 7, cx, cy - 14, g_x('#b89c6a')); R.linea(cx + 7, cy - 7, cx, cy - 14, g_x('#b89c6a')); g_cesta(R, cx - 8, cy, 17, 8, sube ? 'astillas' : null, k); if (sube && u > 0.03 && u < 0.97) for (let q = 0; q < 3; q++) { const v = (t * 1.4 + q / 3) % 1; R.pset(cx - 6 + q * 6, Math.round(cy + 2 + v * v * (150 - cy)), g_BLANCA[5]); } }
  // las piedritas que caen de la capa blanca (o.caen: cuántas): saltan de la pared, rebotan y levantan polvo
  { const n = Math.round((o.caen ?? 0.5) * 22); for (let q = 0; q < n; q++) { const per = 1.5 + h(q, 1, 61) * 1.6, ti = t / per + h(q, 2, 61), v = ti % 1, w = Math.floor(ti), l = (q + w) % 3 === 0 ? 1 : 0, y0 = 88 + h(q, w, 62) * 44, sx = l ? -1 : 1, fin = 147 + h(q, w, 63) * 8, dur = Math.sqrt((fin - y0) / 62), a = v * per; let x, y;
      if (a < dur * 1) { y = y0 + 62 * a * a; x = (l ? g_zR(y0) : g_zL(y0)) + sx * (1 + a * (9 + h(q, w, 64) * 12)); } else { const b = a - dur; x = (l ? g_zR(y0) : g_zL(y0)) + sx * (1 + dur * (9 + h(q, w, 64) * 12) + Math.min(b, 0.5) * 10); y = fin - Math.max(0, Math.sin(Math.min(1, b / 0.32) * Math.PI)) * 5; if (b < 0.35) for (let m = -3; m <= 3; m++) if (z_bay(Math.round(x + m), Math.round(fin - Math.abs(m) % 2)) > b * 2.4 + 0.1) R.pset(Math.round(x + m), Math.round(fin - (Math.abs(m) % 2)), z_mez(L.arena[5], g_x('#ffffff'), 0.4)); }
      const s = 2 + Math.round(h(q, 5, 61) * 2); g_piedra(R, Math.round(x - s / 2), Math.round(y), s, s, q, g_BLANCA, { sombra: false }); } }
  g_viento(R, t, 58, 61, L.arena[5], 3, 50);
  return { suelo: 150, sueloArriba: 62, libre: [140, 176], arriba: [220, 262], capa: [84, 136], casa: [24, 33, 95, 79], escalera: [[138, 152], [120, 52]], cesta: { x: cx, y: cy, sube }, piramide: { cx: 150, base: 63, cima: 23 } };
}

function g_zanjaD(R, t) { const L = g_LUZ.zanja; g_piedra(R, 128, 160, 11, 7, 31, g_BLANCA, { k: L.k }); g_piedra(R, 121, 161, 8, 5, 33, g_BLANCA, { k: L.k }); g_piedra(R, 188, 160, 9, 6, 32, g_BLANCA, { k: L.k }); }

// EL BLANCO SIN FIN: las astillas a ras de suelo hasta el horizonte, con las filas de obreros que se llevan las cestas y la pirámide pequeña
function g_blanco(R, t, o) {
  const L = g_LUZ.blanco, hor = 88, F = 230, alt = 72 / 15.15, CAM = g_r('#6a5c58', '#94826e', '#bcaa8c', '#dccaa4', '#f2e4c0', '#fff4da'), H = (X, Z) => 0.5 * g_sua((Z - 18) / 16) * Math.sin(X * 0.21 + Z * 0.13) + 0.9 * g_sua((Z - 30) / 30) * Math.max(0, Math.sin(X * 0.09 - Z * 0.07 + 1)) + 0.05 * Math.sin(X * 1.1), G = g_guarda('bla-geo', () => ({}));
  R.copiar(g_fijo(R, 'bla-cielo', () => g_cielo(R, L, hor + 4, 7)));
  g_nubes(R, t, 14, L, { y0: 26, alto: 40, sx: 64, sy: 12, um: 0.56, v: 2 }); g_nubes(R, t, 15, L, { y0: 64, alto: 22, sx: 32, sy: 4, um: 0.56, v: 0.9, f: 0.15 });
  g_pega(R, g_fijo(R, 'bla-suelo', () => {
    for (let x = 0; x < 320; x++) for (let y = 89 - Math.round(g_vn(x * 0.03, 8, 65) * 4); y < 94; y++) R.pset(x, y, z_mez(g_x('#e8d0a0'), L.bruma, 0.4)); g_piramide(R, 236, 92, 66, 33, L, { luz: -1, hora: 'dia', aire: 0.28 });
    G.g = g_traza(R, { hor, F, alt, H, L, sol: [-0.6, 0.62, -0.3], lejos: 200, cerca: 5, b0: 60, b1: 220, bm: 0.45, color: (p) => { const lu = (0.5 + p.l * 0.62) * (p.som ? 0.7 : 1), cer = g_01((p.y - 108) / 22), ca = 1 - g_01((Math.abs(p.y - 159 - Math.sin(p.x * 0.03) * 1.5) - 5) / 4); let v = 0.86 + (g_vn(p.x * 0.09, p.y * 0.5, 94) - 0.5) * 0.26 - (h(p.x >> 1, p.y, 95) > 0.93 ? 0.26 : 0); if (cer > 0) { const q = 0.3 + 0.7 * g_lasca(p.X / 0.62 + 50, p.Z / 0.8 + 50, 3); v = v * (1 - cer) + q * cer; } if (ca > 0) v = v * (1 - ca) + ca * (0.76 + (g_vn(p.X * 1.2, p.Z * 1.6, 96) - 0.5) * 0.3 - (h(p.x, p.y, 97) > 0.96 ? 0.2 : 0)); return g_tono(ca > 0.5 && z_bay(p.x, p.y) < 0.5 ? CAM : g_BLANCA, v * lu, p.x, p.y, 0.14); } });
    // miles de astillas, de lejos a cerca, cada una con sus caras y su sombra; entre medias, un camino pisado por donde se anda (y 152–164)
    const P = []; for (let q = 0; q < 1500; q++) { const y = 91.5 + Math.pow(h(q, 1, 66), 1.35) * 92, x = h(q, 2, 66) * 330 - 5; P.push([y, x, q]); } P.sort((a, b) => a[0] - b[0]);
    for (const [y, x, q] of P) { const e = (y - hor) / 72, cam = Math.abs(y - 158) < 7, s = (3 + h(q, 3, 66) * 9 + (h(q, 4, 66) > 0.94 ? 8 : 0)) * e * (cam ? 0.45 : 1); if (y > 170 || (cam && q % 7)) continue; const a = s * (0.45 + h(q, 5, 66) * 0.4); if (s > 9.5) g_laja(R, Math.round(x), Math.round(y), Math.round(s * 1.15), Math.max(5, Math.round(a * 1.1)), q, g_BLANCA, { k: z_mez(L.k, g_BLANCA[1], 0.4) }); else g_piedra(R, x, y, Math.max(2, Math.round(s)), Math.max(1, Math.round(a)), q, g_BLANCA, { oscuro: L.k }); }
  }));
  // el aire que tiembla en el horizonte
  { const B = R.buf, fila = new Uint32Array(320); for (let y = 84; y < 100; y++) { const d = Math.round(Math.sin(t * 5.2 + y * 1.1) * 0.9 + Math.sin(t * 3.1 - y * 0.6) * 0.5); if (!d) continue; fila.set(B.subarray(y * 320, y * 320 + 320)); for (let x = 1; x < 319; x++) B[y * 320 + x] = fila[Math.max(0, Math.min(319, x + d))]; } }
  // las filas de obreros con cestas: una lejos, hacia la izquierda, y otra más cerca, hacia la derecha
  const fila = (y, n, v, d, sep, k0) => { const a = 25 * (y - hor) / 72, W = n * sep; for (let q = 0; q < n; q++) { const x = d > 0 ? ((q * sep + t * v) % W) - 20 : 340 - ((q * sep + t * v) % W), Y = y + Math.round(Math.sin(x * 0.05) * 1.2); g_sombra(R, x - a * 0.15, x + a * 0.15, Y, a * 0.7, 1, L.k, 0.35); g_gente(R, x, Y, a, t + q * 0.4, { dir: d, anda: 1, cesta: 1, blanca: 1, ropa: q + k0, k: a > 11 ? L.k : undefined, tn: a < 9 ? (c) => z_mez(c, L.bruma, 0.25) : undefined }); } };
  fila(103, 12, 3.2, -1, 31, 0); fila(124, 7, 6.4, 1, 56, 2);
  for (let q = 0; q < 30; q++) { const v = Math.sin(t * (1.4 + h(q, 1, 67)) + q * 2.3); if (v < 0.8) continue; const y = Math.round(96 + h(q, 2, 67) * 74), x = Math.round(h(q, 3, 67) * 318); R.pset(x, y, g_x('#ffffff')); if (y > 110) for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) R.pset(x + i, y + j, g_x('#ffffff')); }
  { const a = t * 0.33; g_milano(R, 96 + Math.cos(a) * 46, 44 + Math.sin(a) * 8, t, g_x('#33476a'), 1); }
  return { suelo: 160, libre: [30, 280], horizonte: hor, piramide: { cx: 236, base: 92, cima: 59 }, filas: [103, 124] };
}

// las astillas grandes del primer término, con sus marcas de cincel, y una cesta a medio llenar
function g_blancoD(R, t) { const L = g_LUZ.blanco; for (const [x, y, w, a, q] of [[-6, 176, 30, 19, 41], [262, 175, 24, 15, 45], [22, 181, 26, 14, 42], [50, 182, 20, 11, 43], [76, 184, 24, 13, 44], [104, 184, 14, 8, 50], [128, 185, 22, 11, 46], [158, 184, 16, 9, 51], [180, 186, 26, 13, 47], [212, 184, 18, 11, 48], [236, 185, 28, 15, 49], [284, 182, 30, 18, 52], [306, 172, 20, 13, 53]]) g_laja(R, x, y, w, a, q, g_BLANCA, { k: L.k }); for (let q = 0; q < 4; q++) { const v = Math.sin(t * 1.7 + q * 1.8); if (v > 0.75) { const [x, y] = [[2, 163], [272, 164], [34, 171], [298, 168]][q]; R.pset(x, y, g_x('#ffffff')); for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) R.pset(x + i, y + j, g_x('#ffffff')); } } }

// LAS VISITAS: el borde de la zanja al ponerse el sol, con la alfombra, la mesita del té, la sombrilla clavada y el burro con silla de montar de lado
function g_visitas(R, t, o) {
  const L = g_LUZ.ocaso, hor = 100, k = L.k;
  R.copiar(g_fijo(R, 'vis-cielo', () => g_cielo(R, L, hor + 4, 8, [206, 86, 11, 110])));
  g_nubes(R, t, 16, L, { y0: 18, alto: 34, sx: 60, sy: 7, um: 0.52, v: 1.6 }); g_nubes(R, t, 17, L, { y0: 50, alto: 30, sx: 36, sy: 5, um: 0.54, v: 2.8 }); g_nubes(R, t, 18, L, { y0: 82, alto: 16, sx: 44, sy: 3, um: 0.55, v: 0.8, f: 0.3 });
  g_pega(R, g_fijo(R, 'vis-lejos', () => { for (let x = 0; x < 320; x++) for (let y = 101 - Math.round(g_vn(x * 0.026 + 2, 9, 68) * 8); y < 112; y++) R.pset(x, y, z_mez(L.arena[2], L.bruma, 0.5)); const b = R.nuevo(), prev = R.usar(b); piramideAdobe(R, 78, 108, 132, 62, { luz: 1, hora: 'tarde' }); R.usar(prev); for (let i = 0; i < 57600; i++) if (b[i]) { const y = (i / 320) | 0; R.pset(i % 320, y, z_mez(z_mez(b[i], g_x('#4a2444'), 0.46), L.bruma, 0.1 + 0.26 * g_01((y - 60) / 48))); } const V = [z_mez(C.palmaS, g_x('#5a2a4a'), 0.62), z_mez(C.palma, g_x('#6a344a'), 0.62), z_mez(C.verde, g_x('#a0503e'), 0.6), z_mez(C.maderaS, g_x('#4a2444'), 0.6)]; g_palmar(R, 148, 319, 104, 8, V, 11); }));
  const zan = (X, Z) => { const c = -9.6 + (Z - 14) * 0.02, w = 3.9; return Z > 7 && Z < 58 ? g_01((w - Math.abs(X - c)) / 0.35) : 0; }, H = (X, Z) => 0.07 * Math.sin(X * 0.7 + Z * 0.3) + 0.8 * g_sua((Z - 28) / 26) * (0.5 + 0.5 * Math.sin(X * 0.12 + Z * 0.1)) - 4.6 * zan(X, Z) + 0.35 * Math.exp(-(((X + 5.1) / 0.6) ** 2)) * g_01((Z - 9) / 2) * (Z < 58 ? 1 : 0), G = g_guarda('vis-geo', () => ({}));
  g_pega(R, g_fijo(R, 'vis-suelo', () => {
    G.g = g_traza(R, { hor, F: 230, alt: 3.9, H, L, sol: [0.5, 0.3, 0.55], lejos: 170, cerca: 4, b0: 26, b1: 150, bm: 0.5, color: (p) => { if (!(zan(p.X, p.Z) > 0.02)) return null; const Y = p.Y; if (Y < -4.4) return g_tono(L.arena, 0.24 + g_vn(p.X * 2, p.Z * 2, 69) * 0.2, p.x, p.y); const u = p.ladera && Math.abs(p.X + 9.6) > 3 ? p.Z : p.X; if (Y > -0.55) return g_tono(L.arena, (p.som ? 0.34 : 0.62) + (g_vn(u * 2, Y * 6, 70) - 0.5) * 0.2, p.x, p.y); if (Y > -1.0) return g_tono(L.adobe, (p.som ? 0.24 : 0.5) + (g_vn(u * 3, Y * 7, 71) - 0.5) * 0.4, p.x, p.y); if (Y > -3.7) return g_tono(g_BLANCAO, g_lasca(u / 0.62, Y / 0.42, 5) * (p.som ? 0.74 : 1.02), p.x, p.y); return g_tono(L.arena, 0.3, p.x, p.y); } });
    const p = G.g.p; for (let q = 0; q < 34; q++) { const Z = 13 + h(q, 1, 72) * 16, X = -4.8 + h(q, 2, 72) * 15, [x, y, e] = p(X, H(X, Z), Z); if (y < 172) g_piedra(R, x, y, 2 + Math.round(h(q, 3, 72) * 0.4 * e), 2 + (q & 1), q, q % 2 ? g_BLANCAO : L.arena, { som: -1 }); }
    // la alfombra persa, extendida sobre la arena
    { const A = [[176, 151], [276, 151], [288, 167], [166, 167]]; R.poligono(A.map(([x, y]) => [x + (x < 230 ? -1 : 1), y + (y > 160 ? 2 : -1)]), k); R.poligono(A, (x, y) => { const v = (y - 151) / 16, x0 = lerp(176, 166, v), x1 = lerp(276, 288, v), u = (x - x0) / (x1 - x0), b = Math.min(u * 11, (1 - u) * 11, v * 4.4, (1 - v) * 4.4); if (b < 0.45) return g_x('#2c3a6a'); if (b < 0.8) return (Math.floor(u * 40) + Math.floor(v * 8)) % 2 ? g_x('#f0b860') : g_x('#b8452e'); if (b < 1.05) return g_x('#2c3a6a'); const m = Math.abs(((u * 5) % 1) - 0.5) * 2 + Math.abs(v - 0.5) * 2; if (m < 0.35) return g_x('#ffd27a'); if (m < 0.62) return g_x('#2c5a72'); if (m < 0.78) return g_x('#f0a050'); return (x + y * 2) % 5 === 0 ? g_x('#8a2a2c') : g_x('#c0402e'); }); for (let y = 151; y < 167; y += 2) { const v = (y - 151) / 16; R.pset(Math.round(lerp(174, 163, v)), y, g_x('#ffe0a0')); R.pset(Math.round(lerp(277, 290, v)), y, g_x('#ffe0a0')); } }
    // EL MONTÓN DE ASTILLAS, delante, entre Petrie y las visitas
    g_sombra(R, 132, 184, 166, -16, 4, L.arena[0], 0.45); for (let q = 0; q < 110; q++) { const f = q / 110, u = h(q, 1, 73) * 2 - 1, al = Math.pow(1 - Math.abs(u), 0.7) * 27 * (1 - f), x = 158 + u * 29 * (0.55 + f * 0.45), y = 165 - al; g_piedra(R, x - 4, y, 6 + Math.round(h(q, 2, 73) * 7), 4 + Math.round(h(q, 3, 73) * 4), q, g_BLANCAO, { som: -1, oscuro: L.arena[0], sombra: f > 0.85, k: f > 0.55 ? z_mez(k, g_BLANCAO[1], 0.4) : undefined }); }
  }));
  // la sombrilla clavada, que el viento mece, con su sombra larga; la mesita del té y el burro que espera
  { const bx = 296, by = 158, b = Math.sin(t * 1.3) * 1.6; g_sombra(R, 268, 292, 160, -10, 3, L.arena[0], 0.36); }
  const bu = g_burro(R, 268, 146, t, { dir: -1, carga: 'silla', masca: true, P: { k: '#26162a', a: '#8a6e6e', s: '#5c4454', l: '#d09a80', m: '#f0c8a0', n: '#3a2434', h: '#1e1222' } });
  { const x = 270, y = 160, M = g_r('#4a2434', '#8a4a34', '#d08a54', '#ffc884'); for (const i of [-9, 9]) { R.linea(x + i, y, x + i * 0.4, y - 12, k); R.linea(x + i - 1, y, x + i * 0.4 - 1, y - 12, M[1]); } R.rect(x - 12, y - 16, x + 12, y - 12, k); R.rect(x - 11, y - 15, x + 11, y - 14, g_x('#fff0d0')); R.rect(x - 11, y - 13, x + 11, y - 13, g_x('#d8a888')); for (let i = -11; i <= 11; i++) for (let j = 0; j < 3 + (((i + 33) % 4) < 2 ? 1 : 0); j++) R.pset(x + i, y - 12 + j, (i + 33) % 4 === 3 ? g_x('#d8a888') : g_x('#ffe8c4'));
    R.rect(x - 6, y - 22, x + 1, y - 16, k); R.rect(x - 5, y - 21, x, y - 17, g_x('#e8ecf8')); R.rect(x - 1, y - 21, x, y - 17, g_x('#ffc890')); R.rect(x - 5, y - 19, x, y - 19, g_x('#4a6ab0')); R.rect(x - 4, y - 24, x - 1, y - 22, k); R.pset(x - 3, y - 23, g_x('#ffe8c4')); R.linea(x - 8, y - 20, x - 7, y - 18, k); R.linea(x + 2, y - 21, x + 3, y - 18, k); for (const i of [6, 10]) { R.rect(x + i - 2, y - 18, x + i + 1, y - 16, k); R.rect(x + i - 1, y - 18, x + i, y - 17, g_x('#fff4e0')); }
    for (let q = 0; q < 6; q++) { const u = (t * 0.4 + q / 6) % 1, X = Math.round(x - 9 - u * 5 + Math.sin(u * 7 + q) * 1.6), Y = Math.round(y - 21 - u * 17); if (u < 0.85) { R.pset(X, Y, z_mez(R.pget(X, Y), g_x('#fff4e0'), 0.75 - u * 0.6)); R.pset(X + 1, Y, z_mez(R.pget(X + 1, Y), g_x('#fff4e0'), 0.45 - u * 0.4)); } } }
  { const bx = 302, by = 164, b = Math.sin(t * 1.3) * 1.4, tx = bx - 6 + b, ty = 106; R.linea(bx, by, tx, ty, k); R.linea(bx + 1, by, tx + 1, ty, g_x('#c88a54')); for (let i = -24; i <= 24; i++) { const u = i / 24, y0 = ty - Math.round(Math.sqrt(1 - u * u) * 14), y1 = ty + Math.round((Math.abs(Math.sin((u + 1) * Math.PI * 2.5)) * 2) - (1 - Math.abs(u)) * 1.5) + Math.round(Math.abs(u) * 3); for (let y = y0; y <= y1; y++) { const g = Math.floor((u + 1) * 2.5 + (y - y0) * u * 0.02), c = g % 2 ? g_x('#fff0d4') : g_x('#d8506a'); R.pset(Math.round(tx + i), y, y === y0 || y === y1 || Math.abs(i) === 24 ? k : u < -0.35 ? z_mez(c, g_x('#ffc070'), 0.4) : u > 0.5 ? z_mez(c, g_x('#5a2a5a'), 0.35) : c); } if (Math.abs(i) % 3 === 0 && Math.abs(i) < 23) R.pset(Math.round(tx + i), y1 + 1 + (Math.floor(t * 4 + i) & 1), g_x('#ffe0a0')); } R.rect(Math.round(tx) - 1, ty - 18, Math.round(tx) + 1, ty - 14, k); g_sombra(R, bx - 24, bx + 6, 166, -10, 3, L.arena[0], 0.3); }
  // al fondo, los obreros que se retiran con las cestas; y los pájaros que vuelven
  { const p = G.g.p, tn = (c) => z_mez(c, g_x('#6a344a'), 0.55); for (let q = 0; q < 4; q++) { const X = -3 + ((t * 0.5 + q * 2.6) % 14), [x, y, e] = p(X, H(X, 40), 40); g_gente(R, x, y, 1.65 * e, t + q * 0.3, { anda: 1, cesta: q % 2 === 0, dir: 1, ropa: q, tn }); } } for (let q = 0; q < 7; q++) { const x = 330 - ((t * 11 + Math.abs(q - 3) * 7) % 380), y = 52 + (q - 3) * 3 + Math.sin(t + q) * 1.2; g_milano(R, x, y, t + q * 0.3, g_x('#4a2444'), 0.5); }
  g_viento(R, t, 150, 178, L.arena[5], 5, 34);
  return { suelo: 159, libre: [88, 128], visitas: [190, 250], horizonte: hor, sol: [206, 86], monton: { x0: 130, x1: 188, cima: [158, 139], y1: 166 }, zanja: { borde: 86 }, piramide: { cx: 78, base: 108, cima: 46 }, te: [270, 144], burro: bu, sombrilla: [296, 106] };
}

function g_visitasD(R, t) { const L = g_LUZ.ocaso; g_mata(R, 310, 180, 11, t, [g_x('#38243e'), g_x('#7a4a3e'), g_x('#d08a50')], 14); g_piedra(R, 196, 178, 12, 7, 61, g_BLANCAO, { k: L.k, som: -1 }); g_piedra(R, 210, 180, 8, 5, 62, g_BLANCAO, { k: L.k, som: -1 }); g_tiesto(R, 236, 178, 7, 4, 0); }

// EL PISO LISO: el fondo de la zanja ancha, con las paredes de capa blanca alrededor; o.barrido 0–1 va descubriendo la losa de izquierda a derecha
const g_LOSA = g_r('#5e4c44', '#8c745a', '#b89a74', '#dcc298', '#f2deb4', '#fff4d6');

function g_frente(u, y, t) { return lerp(-26, 352, u) + (y - 150) * 0.55 + Math.sin(y * 0.5 + 1) * 3 + Math.sin(y * 0.21 + 2) * 5; }

function g_piso(R, t, o) {
  const L = g_LUZ.dia, hor = 86, F = 230, alt = 64 / 15.15, pozo = (X, Z) => { const w = 16.5 - (Z - 14) * 0.02; return Math.max(g_01((Math.abs(X - 1) - w) / 0.7), g_01((Z - 36) / 0.7)); }, H = (X, Z) => 8.4 * pozo(X, Z) + (pozo(X, Z) < 0.01 ? 0 : 0), G = g_guarda('pis-geo', () => ({}));
  const capas = (p) => { const Y = p.Y, u = p.Z > 35.6 ? p.X : p.Z, so = p.som ? 0.66 : 1.02; if (Y < 0.16) return g_x('#3a2a2a'); if (Y < 0.75) return g_tono(L.arena, 0.46 * so + (g_vn(u, Y * 5, 74) - 0.5) * 0.2, p.x, p.y); if (Y < 5.4 + (g_vn(u * 0.3, 1, 75) - 0.5) * 0.7) return g_tono(g_BLANCA, g_lasca(u / 0.95 + 90, Y / 0.66, 6) * so, p.x, p.y, 0.12); if (Y < 6.2 + (g_vn(u * 0.3, 2, 75) - 0.5) * 0.6) return g_tono(L.adobe, 0.42 * so + (g_vn(u * 2, Y * 4, 76) - 0.5) * 0.5, p.x, p.y); return g_tono(L.arena, 0.7 * so + (g_vn(u * 0.7, Y * 5, 77) - 0.5) * 0.24, p.x, p.y); };
  R.copiar(g_fijo(R, 'pis-cielo', () => g_cielo(R, L, 76, 9)));
  g_nubes(R, t, 19, L, { y0: 18, alto: 30, sx: 44, sy: 9, um: 0.54, v: 2.6 }); g_nubes(R, t, 20, L, { y0: 42, alto: 22, sx: 30, sy: 5, um: 0.56, v: 1.2, f: 0.2 });
  const traza = (limpio) => { G.g = g_traza(R, { hor, F, alt, H, L, sol: [0.42, 0.62, -0.42], lejos: 60, cerca: 4, b0: 60, b1: 90, bm: 0, color: (p) => { if (pozo(p.X, p.Z) > 0.01) return capas(p);
    if (!limpio) { let v = (p.som ? 0.3 : 0.6) + (g_vn(p.X * 0.5, p.Z * 0.5, 78) - 0.5) * 0.24 + (g_vn(p.X * 2.4, p.Z * 2.4, 79) - 0.5) * 0.14; const la = g_lasca(p.X / 0.5 + 20, p.Z / 0.7, 7); if (g_vn(p.X * 0.7, p.Z * 0.8, 80) > 0.52 && la > 0.4) return g_tono(g_BLANCA, la * (p.som ? 0.6 : 0.94), p.x, p.y); return g_tono(L.arena, v, p.x, p.y, 0.14); }
    // la losa: placas grandes y lisas, juntas finas, un brillo que corre y alguna grieta
    const f = Math.floor(p.Z / 3.1), w = p.X / 4.6 + (f & 1) * 0.5 + 40, a = p.Z / 3.1 - f, b = w - Math.floor(w), jz = p.Z * p.Z / (F * alt) / 3.1, jx = 1 / (p.e * 4.6); let v = (p.som ? 0.42 : 0.84) + (h(Math.floor(w), f, 81) - 0.5) * 0.1 + (g_vn(p.X * 1.5, p.Z * 0.4, 82) - 0.5) * 0.08; if (a < jz * 1.1 || b < jx) v -= 0.36; else if (a < jz * 2.2 || b < jx * 2) v += 0.1; if (!p.som && Math.abs(((p.X * 0.6 + p.Z) % 7) - 3) < 0.35) v += 0.09; const gr = Math.abs(p.X - 5.5 - Math.sin(p.Z * 1.3) * 0.7 - (p.Z - 14) * 0.4); if (gr < 0.05 && p.Z > 13 && p.Z < 19) v -= 0.3; return g_tono(g_LOSA, v, p.x, p.y, 0.1); } }); };
  const sucio = g_fijo(R, 'pis-sucio', () => { g_piramide(R, 214, 66, 92, 40, L, { luz: 1, hora: 'dia', aire: 0.16 }); traza(false);
    for (let q = 0; q < 70; q++) { const y = 119 + Math.pow(h(q, 1, 83), 1.2) * 60, x = h(q, 2, 83) * 320, e = (y - hor) / 64; g_piedra(R, x, y, Math.max(2, Math.round((2 + h(q, 3, 83) * 7) * e)), Math.max(2, Math.round((2 + h(q, 4, 83) * 3) * e)), q, g_BLANCA, { oscuro: L.k, som: -1 }); } });
  const limpio = g_fijo(R, 'pis-limpio', () => traza(true));
  { const B = R.buf, u = o.barrido ?? 0, P = G.que ?? (G.que = G.g.que); for (let y = 0; y < 180; y++) { const fr = g_frente(u, y); for (let x = 0; x < 320; x++) { const i = y * 320 + x; if (x < fr && y > 112) { const c = limpio[i]; if (c) { B[i] = x > fr - 2 ? L.arena[1] : x > fr - 5 && (x + y) & 1 ? L.arena[3] : c; continue; } } if (sucio[i]) { B[i] = sucio[i]; if (u > 0 && x < fr + 4 && y > 112 && x >= fr) B[i] = z_mez(B[i], L.arena[5], 0.6); } } } }
  // la arena que se acumula delante de las escobas y su polvo
  { const u = o.barrido ?? 0; if (u > 0 && u < 1) for (let q = 0; q < 34; q++) { const y = 122 + h(q, 1, 84) * 56, v = (t * (0.9 + h(q, 2, 84)) + h(q, 3, 84)) % 1, x = g_frente(u, y) + 2 + v * 15, r = (1 + v * 3.4) * (y - hor) / 64; for (let j = -Math.ceil(r); j <= r; j++) for (let i = -Math.ceil(r); i <= r; i++) if (i * i + j * j <= r * r && z_bay(Math.round(x + i), Math.round(y - v * 9 + j)) > v * 0.95 + 0.05) R.pset(Math.round(x + i), Math.round(y - v * 9 + j), z_mez(L.arena[4], g_x('#fff6e0'), 0.45)); } }
  // en el borde de arriba, los obreros que se llevan las cestas; una escalera de mano, y la arena que escurre
  { const y0 = Math.round(hor + (alt - 8.4) * F / 37); for (let q = 0; q < 5; q++) { const x = 330 - ((t * 4.6 + q * 52) % 260); if (x < 84 || x > 262) continue; g_gente(R, x, y0 + 1, 10, t + q * 0.4, { dir: -1, anda: 1, cesta: 1, blanca: 1, ropa: q }); }
    const M = g_r('#5a3820', '#8a5a34', '#c08a54'); for (const i of [0, 5]) R.linea(94 + i, 116, 89 + i, 56, i ? M[0] : M[2]); for (let y = 60; y < 116; y += 5) R.rect(Math.round(lerp(89, 94, (y - 56) / 60)) + 1, y, Math.round(lerp(89, 94, (y - 56) / 60)) + 4, y, M[1]);
    for (const [x, q] of [[132, 0], [246, 1], [180, 2]]) { const v = Math.sin(t * 0.6 + q * 2.1); if (v > -0.1) for (let j = 0; j < 9; j++) { const w = (t * 0.9 + j / 9 + q * 0.3) % 1; R.pset(x + Math.round(Math.sin(j * 3 + w * 4)), Math.round(lerp(y0 + 2, 114, w * w)), j % 3 ? L.arena[5] : g_x('#fffaf0')); } } }
  for (let q = 0; q < 16; q++) { const v = Math.sin(t * (1.1 + h(q, 1, 85)) + q * 2.7), y = Math.round(118 + h(q, 2, 85) * 58), x = Math.round(h(q, 3, 85) * 318); if (v > 0.8 && x < g_frente(o.barrido ?? 0, y) - 6) { R.pset(x, y, g_x('#ffffff')); R.pset(x + 1, y, g_x('#fff8e0')); R.pset(x - 1, y, g_x('#fff8e0')); if (v > 0.93) { R.pset(x, y - 1, g_x('#ffffff')); R.pset(x, y + 1, g_x('#ffffff')); } } }
  return { suelo: 150, libre: [24, 296], barrenderos: [90, 150, 210], horizonte: hor, frente: (y) => g_frente(o.barrido ?? 0, y), pared: [50, 115], piramide: { cx: 214, base: 66, cima: 26 } };
}

function g_pisoD(R, t) { const L = g_LUZ.dia; g_cesta(R, 12, 176, 26, 14, 'astillas', L.k); g_cesta(R, 40, 179, 20, 11, 'astillas', L.k); g_piedra(R, 64, 179, 9, 6, 71, g_BLANCA, { k: L.k, som: -1 }); g_piedra(R, 2, 179, 10, 6, 72, g_BLANCA, { k: L.k, som: -1 }); const M = g_r('#5a3820', '#8a5a34', '#c08a54'); for (const [d, c] of [[-1, L.k], [3, L.k], [0, M[2]], [1, M[1]], [2, M[0]]]) R.linea(272 + d, 181, 304 + d, 160, c); R.poligono([[290, 148], [300, 153], [309, 162], [315, 174], [317, 172], [313, 158], [303, 149], [292, 146]], L.k); R.poligono([[293, 148], [302, 152], [310, 160], [315, 171], [312, 159], [302, 150]], g_x('#a8b0bc')); R.linea(295, 148, 303, 151, g_x('#eef2f6')); R.linea(303, 151, 311, 159, g_x('#eef2f6')); }

// EL PISO DESDE ARRIBA: la losa inmensa con sus juntas, los cordeles con sus estacas, las cestas en el borde y la sombra de la pirámide; Petrie, pequeño, cuenta pasos (o.pasos 0–1)
const g_camino = (u) => [Math.round(lerp(286, 168, g_01(u))), Math.round(lerp(150, 104, g_sua(g_01(u))))];

function g_arriba(R, t, o) {
  const L = g_LUZ.dia, hor = -150, F = 400, alt = (104 + 150) / 15.15, ZL = 40.2, OR = g_r('#5e4238', '#8c6448', '#ba8c5c', '#dcb67c', '#f4d8a0', '#fff0c8'), LO = g_r('#6a4c48', '#96745e', '#c49e78', '#e6c698', '#f8e2b4', '#fff6d8'), G = g_guarda('arr-geo', () => ({})), sol = [0.72, 0.3, 0.12];
  const bor = (X, Z) => Math.max(g_01((Z - ZL - Math.sin(X * 0.3) * 0.5) / 1.2), g_01((-X - 12.2 - Math.sin(Z * 0.5) * 0.4) / 1.1)), H = (X, Z) => 4.4 * bor(X, Z);
  R.copiar(g_fijo(R, 'arr-suelo', () => {
    G.g = g_traza(R, { hor, F, alt, H, L, sol, lejos: 120, cerca: 12, bm: 0, color: (p) => { const b = bor(p.X, p.Z);
      if (b > 0.01) { if (b >= 1) return g_tono(OR, (p.som ? 0.3 : 0.56) + (g_vn(p.X * 0.6, p.Z * 0.6, 86) - 0.5) * 0.3 + (h(p.x, p.y, 87) > 0.97 ? -0.2 : 0), p.x, p.y); const u = p.Z > ZL - 0.4 ? p.X : p.Z, fo = p.Z > ZL - 0.4, so = p.som ? 0.68 : 0.98, c = p.Y > 3.6 ? g_tono(OR, 0.5 * so, p.x, p.y) : p.Y > 0.5 ? g_tono(g_BLANCA, g_lasca(u / 0.7 + 30, p.Y / 0.6, 8) * so, p.x, p.y) : g_tono(OR, 0.3, p.x, p.y); return fo ? z_mez(c, g_x('#4a3a62'), p.x < 190 ? 0.58 : 0.42) : c; }
      const f = Math.floor(p.Z / 2.7), w = p.X / 4.1 + (f % 3) * 0.37 + 40, a = p.Z / 2.7 - f, q = w - Math.floor(w), jz = p.Z * p.Z / (F * alt) / 2.7, jx = 1 / (p.e * 4.1);
      let v = (p.som ? 0.34 : 0.78) + (h(Math.floor(w), f, 88) - 0.5) * 0.13 + (g_vn(p.X * 1.2, p.Z * 0.9, 89) - 0.5) * 0.12; if (a < jz || q < jx) v -= 0.36; else if (a < jz * 2 || q < jx * 2) v += 0.1; const de = h(Math.floor(w), f, 90); if (de > 0.86 && a < 0.3 && q < 0.2) v -= 0.16;
      const pol = g_vn(p.X * 0.35 + 9, p.Z * 0.35, 91) + g_vn(p.X * 2, p.Z * 2, 92) * 0.25; if (pol > 0.8) return g_tono(OR, v - 0.06, p.x, p.y, 0.16); return g_tono(LO, v, p.x, p.y, 0.1); } });
    // la sombra larga de la pirámide, que entra por la derecha y llega hasta la mitad del piso
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const u = (x - 196) / 124, m = 34 + u * 6, w = u * 62; if (u < 0) continue; const d = Math.abs(y - m + Math.sin(x * 0.3) * 0.8) - w; if (d < 0 || (d < 1.5 && (x + y) & 1)) R.pset(x, y, z_mez(R.pget(x, y), g_x('#4a3a6a'), 0.4)); }
    // las cestas, los picos y los montoncitos de astillas por el borde
    for (let q = 0; q < 60; q++) { const l = q % 2, x = l ? 30 + h(q, 1, 93) * 250 : 26 + h(q, 1, 93) * 26, y = l ? 40 + h(q, 2, 93) * 5 : 44 + h(q, 2, 93) * 130; g_piedra(R, x, y, 3 + Math.round(h(q, 3, 93) * 5), 2 + Math.round(h(q, 4, 93) * 2), q, g_BLANCA, { som: -1, oscuro: g_x('#4a3040') }); }
    for (const [x, y, w] of [[42, 60, 15], [58, 54, 13], [34, 92, 16], [38, 128, 18], [36, 146, 17]]) { g_sombra(R, x, x + w, y + 1, -9, 3, g_x('#4a3040'), 0.4); g_cesta(R, x, y, w, 8, 'astillas', L.k); }
  }));
  // los cordeles tensos con sus estacas, que vibran con el viento
  { const E0 = [[84, 60], [250, 60], [270, 140], [66, 140]], cu = (a, b, q) => { const n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1])); for (let i = 0; i <= n; i++) { const u = i / n, x = Math.round(lerp(a[0], b[0], u)), y = Math.round(lerp(a[1], b[1], u) - 5 + Math.sin(t * 9 + i * 0.3 + q) * 0.55 * Math.sin(u * Math.PI)); R.pset(x - 3, y + 8, z_mez(R.pget(x - 3, y + 8), g_x('#4a3040'), 0.35)); R.pset(x, y, i % 4 === 0 ? g_x('#c8b090') : g_x('#fffaf0')); } }; E0.forEach((a, q) => cu(a, E0[(q + 1) % 4], q)); cu([167, 60], [168, 140], 5); for (const [x, y] of [...E0, [167, 60], [168, 140]]) { g_sombra(R, x - 1, x + 1, y + 1, -9, 3, g_x('#4a3040'), 0.45); R.rect(x - 1, y - 8, x + 1, y + 1, L.k); R.rect(x, y - 7, x, y, g_x('#c08a54')); R.rect(x - 1, y - 6, x + 1, y - 5, g_x('#d8483a')); } }
  // las huellas que va dejando y la sombra larga de quien está parado (o.petrie [x, suelo] la mueve; false la quita)
  const u = o.pasos ?? 0, pe = o.petrie === false ? null : o.petrie ?? g_camino(u); for (let q = 0; q < 26; q++) { const v = q / 26; if (v > u) break; const [x, y] = g_camino(v), l = q % 2 ? 1 : -1; R.rect(x - 1, y + l * 2, x + 1, y + l * 2, OR[1]); R.pset(x + 2, y + l * 2, OR[0]); R.pset(x - 2, y + l * 2, z_mez(R.pget(x - 2, y + l * 2), g_x('#ffffff'), 0.4)); }
  if (pe) { const [x, y] = pe; for (let j = 0; j < 46; j++) { const X = x - 3 - j, Y = y + 1 + Math.round(j * 0.26), w = j < 9 ? 3 : j < 26 ? 5 : j < 28 ? 3 : j < 35 ? 6 : j < 37 ? 9 : j < 43 ? 5 : 4; for (let i = -w; i <= w; i++) { if (j < 8 && i === 0) continue; const yy = Y + Math.round(i * 0.55); R.pset(X, yy, z_mez(R.pget(X, yy), g_x('#4a3040'), 0.5)); } } }
  // la sombra de un milano que da vueltas sobre el piso, y obreros vistos desde arriba en el borde de la zanja
  { const a = t * 0.5, x = Math.round(130 + Math.cos(a) * 74), y = Math.round(112 + Math.sin(a) * 34); for (let i = -7; i <= 7; i++) for (let j = 0; j <= (Math.abs(i) < 5 ? 1 : 0); j++) R.pset(x + i, y + j - Math.round(Math.abs(i) * 0.4), z_mez(R.pget(x + i, y + j - Math.round(Math.abs(i) * 0.4)), g_x('#4a3040'), 0.42)); for (let j = -2; j <= 4; j++) R.pset(x, y + j, z_mez(R.pget(x, y + j), g_x('#4a3040'), 0.42)); }
  for (const [x, y, q] of [[196, 20, { cava: 1, ropa: 1 }], [226, 21, { cava: 1, dir: -1, ropa: 0 }], [252, 22, { cesta: 1, blanca: 1, ropa: 3, dir: -1 }]]) { g_sombra(R, x - 2, x + 2, y + 1, -9, 2, g_x('#4a3040'), 0.35); g_gente(R, x, y, 15, t, { ...q, k: L.k }); }
  g_viento(R, t, 60, 176, OR[5], 6, 30);
  return { suelo: 104, libre: [70, 260], camino: g_camino, petrie: pe, estacas: [[84, 60], [250, 60], [270, 140], [66, 140]], borde: { izq: 50, fondo: 42 } };
}

function g_arribaD(R, t) { const L = g_LUZ.dia; g_cesta(R, 288, 178, 28, 15, 'astillas', L.k); g_piedra(R, 276, 179, 10, 6, 75, g_BLANCA, { k: L.k, som: -1 }); }

const g_DELANTE = { 'llegada general': g_llegadaD, 'lomas general': g_lomasD, 'lomas cerca': g_entreD, 'cuartito general': g_cuartitoD, 'campamento general': g_campamentoD, 'zanja general': g_zanjaD, 'zanja cerca': g_blancoD, 'visitas general': g_visitasD, 'piso general': g_pisoD, 'piso cerca': g_arribaD };

// lo que se apoya en el suelo de cada vista y junto a lo que alguien puede pasar: [x0, y0, x1, y1, nombre], con y1 donde pisa (R.base; la llegada, el blanco y el piso no tienen nada fijo así)
const g_BASES = {
  'llegada general': [], 'zanja cerca': [], 'piso general': [],
  'lomas general': [[226, 148, 319, 167, 'el muro de cerca']],
  'lomas cerca': [[0, 130, 56, 155, 'la pared de la izquierda'], [91, 123, 107, 154, 'el teodolito'], [224, 88, 302, 134, 'la tienda blanca'], [272, 133, 319, 147, 'el murito de la derecha']],
  'cuartito general': [[49, 138, 78, 158, 'el horno'], [94, 142, 113, 156, 'el molino'], [118, 134, 129, 163, 'el muro izquierdo'], [191, 134, 202, 167, 'el muro derecho'], [202, 133, 220, 157, 'la tinaja'], [226, 143, 239, 158, 'la vasija rota'], [276, 160, 296, 172, 'la cesta'], [163, 158, 181, 172, 'la olla']],
  'campamento general': [[12, 128, 86, 163, 'el montón'], [116, 122, 234, 155, 'la mesa'], [115, 87, 117, 146, 'el poste del cordel'], [204, 74, 292, 134, 'la tienda'], [295, 137, 313, 160, 'la lumbre'], [274, 160, 294, 176, 'el perro']],
  'zanja general': [[119, 52, 147, 153, 'la escalera'], [213, 22, 217, 63, 'el poste de la polea'], [262, 42, 314, 63, 'el montón de arriba']],
  'visitas general': [[129, 138, 188, 166, 'el montón de astillas'], [258, 136, 283, 160, 'la mesita del té'], [268, 119, 302, 146, 'el burro'], [295, 108, 303, 165, 'la sombrilla']],
  'piso cerca': [[42, 51, 57, 60, 'una cesta'], [58, 45, 71, 54, 'una cesta'], [34, 83, 50, 92, 'una cesta'], [38, 119, 56, 128, 'una cesta'], [36, 137, 53, 146, 'una cesta'], [83, 52, 85, 61, 'una estaca'], [166, 52, 168, 61, 'una estaca'], [249, 52, 251, 61, 'una estaca'], [65, 132, 67, 141, 'una estaca'], [167, 132, 169, 141, 'una estaca'], [269, 132, 271, 141, 'una estaca']],
};

// piramide(R, t, o). Todo lo de fuera es T.piramideAdobe (en grande, con más ladrillo encima: h_masa). o.encuadre:
//   'ladera': cámara 'general': LA PIRÁMIDE ENORME que no cabe en el cuadro (cima en 205, 7; se sale por la derecha), por la mañana, con el lado derecho en sombra: grietas, repisas con arena, dos cabras y dos obreros diminutos
//     trepando, milanos, nubes; quien la rodea va al pie, pequeño (suelo 166, x 20–300, por delante de todo), con tres montones de ladrillos caídos (x 37–89, 145–207 y 222–250), una escalera apoyada (x 112–143) y un burro (x 233–262, mira a la izquierda).
//     Cámara 'cerca': LOS LADRILLOS DE CERCA: la ladera llena el cuadro, en tres tramos con dos repisas de arena donde se pisa (120, x 96–260, y 154, x 36–264); ladrillos de 22 × 9 con paja, grietas, hilitos de arena, los agujeritos de las abejas,
//     un escarabajo con su bola, y la sombra de las nubes y de un milano que pasan. EL LADRILLO QUE SE SACA está a la altura de los ojos de un chibi de pie en la repisa de 120: x 178–200, y 94–103; quien lo saca, en x 160. o.saca 0–1 (0): 0–0,4 sale a tirones,
//     0,4–0,7 baja a las manos (devuelve ladrillo [x, y], para { sostiene }), 1 queda en la repisa (x 199–221), y deja el hueco oscuro; o.lagarto 0–1 (0, y solo con o.saca > 0,5): hasta 0,35 asoma con la lengua fuera y después sale y trepa hasta (250, 78).
//   'boca': cámara 'general': LA BOCA DEL TÚNEL recién abierta (el hueco, x 204–236, y 100–140, con su marco de tablas, un farol, y dentro un obrero agachado que acerca ladrillos), la cadena de obreros que los saca (sitios x 60, 100, 140 y 180, suelo 158,
//     mirando a la izquierda), el montón que crece a la izquierda (o.monton 0–1 (0,3): x 6–64, por detrás de los obreros), la carretilla, cestas, cántaro, tablones; al fondo a la izquierda, el campamento, el Fayún y un porteador; gorriones y una cabra.
//     Cámara 'cerca': LA BOCA DE FRENTE: el marco (x 100–220, y 50–158); entre sus postes, ladrillos sueltos que aguanta UNA TABLA (el techo, y 119: devuelve techo) y, debajo, lo oscuro con sus marcos y un farol. Atom de pie en el centro (x 160, suelo 158), con una tabla
//     de canto entre las manos y el techo (T.h_tabla(R, 157, g.techo, 163, 141)). o.arena 0–1 (0): 0,02–0,3 un hilito y la tabla que tiembla; 0,3–0,6 se vence, caen los ladrillos del centro y viene el chorro; 0,12–0,94 crece el montón (en piramideDelante: tapa a Atom del todo
//     hacia 0,45) hasta y 101; 0,84–1 se posa encima el sombrero (o.sombrero false: no se pinta; devuelve sombrero [x, y], el centro del ala; el mismo que lleva puesto: T.h_sombrero).
//   'tunel': cámara 'general': EL TÚNEL DE LADO, EN CORTE: un tubo estrecho (y 98–130, x 0–262: un chibi de pie casi da con el techo) que entra desde la izquierda, con la luz del día, por entre hiladas de ladrillo puestas sobre arena; tablas en el techo, tres faroles, hilitos, una cesta que va y
//     viene tirada de su cuerda (x 22–126; o.cesta false la quita) y, arriba a la izquierda, la ladera con un zorrito dormido en su madriguera. El que quita el ladrillo, en x 205, suelo 130; el ladrillo, en el techo (x 222–238, y 89–97). o.arena 0–1 (0): con más de 0 ya no está y la bolsa de arena de
//     encima se vacía a chorro y hace montón (x 206–254 al final, y 109); el zorrito levanta la cabeza. Cámara 'cerca': DE FRENTE, POR EL TÚNEL, hacia la boca del día (x 146–174, y 80–101): desde el hueco donde trabajan (farol grande a la izquierda, pila de tablas, pico, cestas, cajón con el
//     cuaderno) se ve el pasillo de ladrillo en perspectiva. o.tablas 0–5 (3): los marcos (dos puntales y su tabla) puestos, del fondo hacia aquí; la parte decimal es el último, que sube hasta encajar. Quien gatea viene hacia nosotros con T.h_gatea(…, { frente: true, s: g.escala(f) }) en
//     (160, g.sueloEn(f)), f 0–1 (del suelo 112, a escala 1, al 150, a escala 2); g.techoEn(f): la fila del techo sobre él.
//   'corte': LA PIRÁMIDE ENTERA EN CORTE. Cámara 'general': de noche, de frente: la silueta de adobe (x 29–291, y 24–140) con su LABERINTO DENTRO, forrado de piedra clara: la entrada por la derecha (288, 132), la rampa que baja, el cuarto sin salida con la trampilla en el techo, un pasillo, otro cuarto igual,
//     el pasillo largo relleno de piedra que no lleva a nada, la rampa, el cuarto de los dos pozos falsos y, en el centro, la cámara del faraón con su agua; luna, estrellas, palmeras, un chacal, murciélagos y ratones. o.antorchas: [[x, y, dir], …] (ninguna): en cada punto, un ladrón de 9 px con su
//     antorcha (x, y: los pies; dir −1 por omisión; o.ladrones false: solo la llama) que alumbra el hueco donde está; las trampillas se corren solas cuando se acerca una. Devuelve ruta [[x, y], …], en(u) (el punto a la fracción u de la ruta, para las antorchas) y los sitios (cuarto, cuarto2, trampillas, pozos, pasillo, camara).
//     Cámara 'cerca': SOLO EL LADO IZQUIERDO, más grande: la ladera y, dentro, o.tunel 0–1 (0): el túnel recto de Petrie (y 122–134) que avanza hacia la cámara (el hueco, x 236–300, y 96–140) con sus tablas, sus faroles, los obreros que van y vienen y el que pica en la punta (devuelve punta); al llegar (0,94–1) entra la
//     luz en la cámara; el montón de ladrillos de fuera crece con él. o.dias 0–1 (0,05): cuatro días: el sol, el ocaso, la luna y las estrellas cruzan el cielo; el campamento (tienda en x 7–33, suelo 143) enciende su hoguera de noche, y se va y vuelve otra temporada entre 0,4 y 0,6.
// piramideDelante(R, t, o), después de los actores y con LAS MISMAS opciones: 'ladera cerca', el ladrillo que se saca; 'boca cerca', el chorro, el montón y el sombrero; 'tunel general', el pie del montón de arena y dos puntales finos (x 18 y 58: que nadie se pare detrás). En las demás no pinta nada.
// Piezas para las escenas: h_gatea (un personaje a gatas, de lado o de frente), h_ladrillo (el que se pasan los obreros), h_tabla (una tabla o un puntal) y h_sombrero (el de Atom).
const h_VISTAS = { ladera: { general: h_laderaGeneral, cerca: h_laderaCerca }, boca: { general: h_bocaGeneral, cerca: h_bocaCerca }, tunel: { general: h_tunelGeneral, cerca: h_tunelCerca }, corte: { general: h_corteGeneral, cerca: h_corteCerca } };

const h_vista = (o) => { const enc = h_VISTAS[o.encuadre] ? o.encuadre : 'ladera'; return [enc, h_VISTAS[enc][o.camara] ? o.camara : 'general']; };

// h_BASES: lo que se apoya en el suelo de cada vista, [x0, y0, x1, y1 (donde pisa), nombre], para el aviso PIES de medir-planos --orden. No pinta nada
const h_BASES = {
  'ladera general': [[37, 138, 89, 161, 'el montón de ladrillos de la izquierda'], [112, 104, 143, 161, 'la escalera apoyada'], [145, 133, 207, 161, 'el montón de ladrillos grande'], [222, 142, 250, 158, 'el montón de ladrillos de la derecha'], [233, 143, 262, 163, 'el burro']],
  'ladera cerca': [[23, 104, 70, 127, 'los ladrillos caídos de la izquierda'], [98, 106, 110, 119, 'la cantimplora'], [236, 90, 262, 119, 'el pico'], [271, 115, 298, 127, 'el ladrillo caído de la derecha'], [8, 148, 34, 161, 'el ladrillo de la repisa de abajo'], [267, 146, 310, 161, 'los ladrillos de la repisa de abajo']],
  'boca general': [[6, 122, 64, 158, 'el montón de ladrillos'], [117, 142, 131, 151, 'la cesta'], [239, 110, 255, 152, 'el puntal inclinado'], [277, 130, 289, 153, 'el cántaro'], [294, 92, 319, 154, 'los tablones'], [257, 146, 297, 162, 'la carretilla'], [245, 155, 259, 166, 'la cesta de tierra']],
  'boca cerca': [[26, 91, 51, 158, 'el pico'], [64, 90, 80, 160, 'la pala'], [10, 151, 34, 168, 'la cesta grande'], [40, 158, 60, 172, 'la cesta chica'], [100, 50, 110, 158, 'el puntal izquierdo'], [210, 50, 220, 158, 'el puntal derecho'], [289, 66, 316, 150, 'los tablones'], [243, 138, 312, 170, 'la pila de tablas']],
  'tunel general': [], 'tunel cerca': [[82, 108, 102, 160, 'el pico'], [8, 147, 82, 169, 'la pila de tablas'], [233, 144, 259, 166, 'la cesta de ladrillos'], [217, 159, 235, 172, 'la cesta chica'], [280, 136, 313, 164, 'el cajón']],
  'corte general': [], 'corte cerca': [],
};

const h_DELANTE = {
  'ladera cerca': (R, t, o) => { if ((o.saca ?? 0) > 0) h_ladrilloSacado(R, o.saca); },
  'boca cerca': (R, t, o) => { h_chorroBC(R, t, o.arena ?? 0, 1); h_montonBC(R, t, o.arena ?? 0, o.sombrero !== false); },
  'tunel general': (R, t, o) => { h_montonTU(R, t, o.arena ?? 0, true); h_puntalesTU(R); },
};

// h_capa: pinta f una sola vez en un búfer (clave k) y lo copia en cada fotograma
const h_CAPAS = new Map();

const h_capa = (R, k, f) => { let b = h_CAPAS.get(k); if (!b) { b = R.nuevo(); const prev = R.usar(b); f(); R.usar(prev); h_CAPAS.set(k, b); } R.buf.set(b); return b; };

const h_ram = (...cs) => cs.map((c) => hex(c));

// h_tono: el color de la rampa para v (0 lo más oscuro, 1 lo más claro), tramado; d: cuánta trama
const h_tono = (ram, v, x, y, d = 0.8) => ram[Math.max(0, Math.min(ram.length - 1, Math.round(v * (ram.length - 1) + (z_bay(x, y) - 0.5) * d)))];

const h_lim = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), h_ri = Math.round;

const h_tr = (t, a, b) => h_lim((t - a) / (b - a)), h_sua = (u) => u * u * (3 - 2 * u);

// las rampas: el adobe, el adobe en corte, la arena, la madera, la piedra, lo oscuro
const H_AD = h_ram('#2a1b15', '#3d2a1f', '#523828', '#694a32', '#80603f', '#98744e', '#b08a60', '#c8a276', '#dcba8e', '#ecd0a6');

const H_AR = h_ram('#5a3f28', '#7a5734', '#9a7244', '#b88c56', '#cfa568', '#e2bd80', '#efd098', '#f9e4b6');

const H_MA = h_ram('#24150e', '#3a2316', '#523320', '#6e4629', '#8a5a34', '#a57042', '#be8a56', '#d8a870');

const H_PI = h_ram('#4e4438', '#6e6250', '#8c7e68', '#aa9b82', '#c8ba9e', '#e0d4ba', '#f0e8d2', '#fbf5e4');

const H_HO = h_ram('#0a0a12', '#12101a', '#1c1620', '#2a1f22', '#3a2a24', '#4c382a');

// h_osc / h_cla: oscurece (en pardo, no en gris) o aclara hacia c el píxel que ya hay
const H_SOM = hex('#1c110d');

const h_osc = (R, x, y, a) => { x = h_ri(x); y = h_ri(y); R.pset(x, y, z_mez(R.pget(x, y), H_SOM, a)); };

const h_cla = (R, x, y, c, a) => { x = h_ri(x); y = h_ri(y); R.pset(x, y, z_mez(R.pget(x, y), c, a)); };

// h_lad: el dibujo de un muro de adobe en (x, y) con ladrillos de w × a (junta de arena incluida): devuelve −1 en la junta y, si no, la luz 0–1 (canto de arriba
//   claro, de abajo en sombra, cada ladrillo de su tono, grano, pajas y alguno hundido); g 0–1: lo gastadas que están las esquinas
const h_lad = (x, y, w, a, k = 0, g = 0.5) => {
  const f = Math.floor(y / a), d = (h(f, 3, k) - 0.5) * w * 0.3 + (f & 1 ? w / 2 : 0), c = Math.floor((x + d) / w), u = x + d - c * w, v = y - f * a, r = h(c, f, k + 1);
  if (u < 1 || v < 1) return -1;
  const m = Math.min(u - 1, w - 1 - u), n = Math.min(v - 1, a - 1 - v);
  if (m < 1 && n < 1 && h(c * 2 + (u > w / 2), f * 2 + (v > a / 2), k + 5) < g) return -1;
  let q = 0.52 + (r - 0.5) * 0.24;
  if (v < 2) q += 0.15; else if (v >= a - 1) q -= 0.17;
  if (u < 2) q += 0.06; else if (u >= w - 1) q -= 0.12;
  q += (h(x, y, k + 2) - 0.5) * 0.1;
  if (h(x >> 1, y, k + 3) > 0.968) q += 0.17;   // la paja
  if (r > 0.94) q -= 0.24; else if (h(c, f, k + 6) > 0.9 && Math.abs(u - w * 0.4 - Math.sin(v * 1.7) * 1.2) < 0.7) q -= 0.26;   // hundido o rajado
  return q;
};

// h_arena: la luz 0–1 de un suelo de arena: ondas del viento, grano y alguna piedrita
const h_arena = (x, y, k = 0) => { const o = Math.sin(y * 1.25 + Math.sin(x * 0.045 + k) * 2.2 + x * 0.03) * 0.07 + Math.sin(x * 0.02 + y * 0.09 + k) * 0.05, g = h(x, y, 640 + k); return 0.6 + o + (g - 0.5) * 0.08 - (g > 0.985 ? 0.25 : 0); };

// h_grad: una rampa de n colores entre los de cs (para los cielos)
const h_grad = (cs, n) => { const c = cs.map((q) => hex(q)), s = []; for (let i = 0; i < n; i++) { const f = i / (n - 1) * (c.length - 1), k = Math.min(c.length - 2, Math.floor(f)); s.push(z_mez(c[k], c[k + 1], f - k)); } return s; };

const H_CIELOS = { dia: h_grad(['#3a88cc', '#5caade', '#94cfea', '#cfe8e4', '#f0e2c0'], 18), oro: h_grad(['#4a90c8', '#7cbcdc', '#bcdcd8', '#f2dca8', '#f8c884'], 18), noche: h_grad(['#0e1230', '#161c44', '#22305e', '#3a4a7c', '#5c6494'], 16), ocaso: h_grad(['#3a3a78', '#7a4a88', '#d0687a', '#f49a5a', '#f8cc7a'], 16) };

// h_cielo: el cielo tramado de una hora ('dia', 'oro', 'noche', 'ocaso') de la fila 0 a la hor
const h_cielo = (R, hora, hor) => { const s = H_CIELOS[hora]; for (let y = 0; y <= hor; y++) for (let x = 0; x < 320; x++) R.pset(x, y, h_tono(s, y / hor + Math.sin(x * 0.013 + y * 0.05) * 0.012, x, y, 1)); };

// h_nube: una nube de tres tonos (luz, cuerpo y sombra) hecha de bolas, con la panza plana, centrada en x y con la panza en y; w: ancho; k: cuál
const H_NUBES = new Map(), H_NB = { dia: h_ram('#a8c0d4', '#c4d6e2', '#e2ecf0', '#fbfcf8'), oro: h_ram('#c0a8a0', '#dcc4ae', '#f2e0c4', '#fdf4dc'), noche: h_ram('#1c2450', '#283260', '#364272', '#4a5788') };

const h_nube = (R, x, y, w, k, hora = 'dia', filtro) => {
  const id = `${w} ${k}`; let s = H_NUBES.get(id);
  if (!s) { s = []; const n = 3 + h_ri(w / 11), L = []; for (let i = 0; i < n; i++) { const u = (i + 0.5) / n; L.push([(u - 0.5) * w * 0.86, -h(i, k, 801) * w * 0.07 - Math.sin(u * Math.PI) * w * 0.07, (0.45 + 0.55 * Math.sin(u * Math.PI)) * w * 0.19 * (0.72 + h(i, k, 803) * 0.55)]); }
    for (let j = -h_ri(w * 0.4); j <= 1; j++) for (let i = -h_ri(w * 0.62); i <= w * 0.62; i++) { let v = -1; for (const [cx, cy, r] of L) { const dx = i - cx, dy = (j - cy) * 1.25, d = Math.hypot(dx, dy); if (d < r) v = Math.max(v, 0.5 + (-dy - dx * 0.55) / r * 0.42); }
      if (v < 0) continue; if (j > -2) v = Math.min(v, 0.22); else if (j > -4) v -= 0.14; s.push(i, j, v); } H_NUBES.set(id, s); }
  const X = h_ri(x), Y = h_ri(y), ram = H_NB[hora]; for (let i = 0; i < s.length; i += 3) { const xx = X + s[i], yy = Y + s[i + 1]; if (xx < 0 || xx > 319 || (filtro && !filtro(xx, yy))) continue; R.pset(xx, yy, h_tono(ram, s[i + 2], xx, yy, 0.7)); }
};

// h_milano: un milano que planea en círculos alrededor de (cx, cy), con dos aletazos de vez en cuando
const h_milano = (R, t, cx, cy, rx = 26, ry = 7, fase = 0, c = hex('#4a3226')) => { const a = t * 0.5 + fase, x = h_ri(cx + Math.cos(a) * rx), y = h_ri(cy + Math.sin(a) * ry), d = -Math.sin(a) > 0 ? 1 : -1, al = (t * 0.6 + fase) % 3 < 0.7 ? h_ri(Math.sin(t * 13) * 2) : 0;
  const cl = z_mez(c, C.arenaL, 0.35); for (let i = 1; i <= 6; i++) { const j = i < 3 ? -1 : i < 5 ? 0 : 1; R.pset(x - i, y + j - (i > 2 ? al : 0), i === 6 ? cl : c); R.pset(x + i, y + j - (i > 2 ? al : 0), i === 6 ? cl : c); } for (let i = -2; i <= 2; i++) R.pset(x + i * d, y, c); R.pset(x + 3 * d, y, cl); R.pset(x - 3 * d, y + 1, c); };

// h_alumbra: la luz de un farol o de una antorcha en (cx, cy), de radio r y fuerza u: aclara lo que ya está pintado según su propio color, tramada en anillos;
//   tc: el color de la luz [r, g, b] (cálida por omisión); vale(x, y): cuánto llega a cada punto (0–1 o sí/no)
const h_alumbra = (R, cx, cy, r, u, tc = [1.25, 0.85, 0.42], vale) => { cx = h_ri(cx); cy = h_ri(cy); for (let y = Math.max(0, Math.floor(cy - r)); y <= Math.min(179, cy + r); y++) for (let x = Math.max(0, Math.floor(cx - r)); x <= Math.min(319, cx + r); x++) {
  const d = Math.hypot(x - cx, y - cy) / r; if (d >= 1) continue; const q = vale ? +vale(x, y) : 1; if (!q) continue; const g = Math.floor(Math.pow(1 - d, 1.3) * u * q * 8 + z_bay(x, y)) / 8; if (g <= 0) continue;
  const c = R.pget(x, y), a = c & 255, b = (c >>> 8) & 255, e = (c >>> 16) & 255; R.pset(x, y, (0xff000000 | (Math.min(255, h_ri(e + (e + 5) * g * tc[2] * 1.5)) << 16) | (Math.min(255, h_ri(b + (b + 9) * g * tc[1] * 1.5)) << 8) | Math.min(255, h_ri(a + (a + 14) * g * tc[0] * 1.5))) >>> 0); } };

// h_alumbraTodas: varias luces a la vez, [[x, y, radio, fuerza], …], sin que se quemen donde se juntan (manda la más fuerte); tc y vale, como en h_alumbra
const h_alumbraTodas = (R, L, tc = [1.1, 0.82, 0.46], vale) => { if (!L.length) return; let x0 = 319, x1 = 0, y0 = 179, y1 = 0; for (const [x, y, r] of L) { x0 = Math.min(x0, x - r); x1 = Math.max(x1, x + r); y0 = Math.min(y0, y - r); y1 = Math.max(y1, y + r); }
  for (let y = Math.max(0, h_ri(y0)); y <= Math.min(179, y1); y++) for (let x = Math.max(0, h_ri(x0)); x <= Math.min(319, x1); x++) { let m = 0; for (const [a, b, r, u] of L) { const d = Math.hypot(x - a, y - b) / r; if (d < 1) m = Math.max(m, Math.pow(1 - d, 1.2) * u); } if (m <= 0) continue; const q = vale ? +vale(x, y) : 1; if (!q) continue; const g = Math.floor(m * q * 8 + z_bay(x, y)) / 8; if (g <= 0) continue;
    const c = R.pget(x, y), a = c & 255, b = (c >>> 8) & 255, e = (c >>> 16) & 255; R.pset(x, y, (0xff000000 | (Math.min(255, h_ri(e + (e + 5) * g * tc[2] * 1.5)) << 16) | (Math.min(255, h_ri(b + (b + 9) * g * tc[1] * 1.5)) << 8) | Math.min(255, h_ri(a + (a + 14) * g * tc[0] * 1.5))) >>> 0); } };

// h_llama: cuánto da una llama en t (0,85–1), con su parpadeo
const h_llama = (t, k = 0) => 0.92 + Math.sin(t * 9 + k * 3) * 0.045 + Math.sin(t * 23 + k * 7) * 0.035;

// h_farol: un farol de aceite colgado de (x, y), de 9 × 13 px, con la llama viva; devuelve el centro de su luz
const h_farol = (R, x, y, t, k = 0) => { x = h_ri(x); y = h_ri(y); const K = H_MA[0], m = hex('#6a7078'), ml = hex('#a8b0b4'), f = Math.floor(t * 9 + k * 2) % 3;
  R.linea(x - 2, y + 3, x, y, K); R.linea(x + 2, y + 3, x, y, K); R.rect(x - 2, y + 3, x + 2, y + 4, m); R.pset(x - 1, y + 3, ml); R.rect(x - 3, y + 5, x + 3, y + 10, K); R.rect(x - 2, y + 5, x + 2, y + 10, C.fuegoL); R.pset(x - 2, y + 5, C.fuego); R.pset(x + 2, y + 5, C.fuego); R.rect(x - 1, y + 8, x + 1, y + 10, C.fuego); R.pset(x + (f - 1), y + 6, hex('#fff8dc')); R.pset(x, y + 7, hex('#fff8dc')); R.pset(x, y + 8, hex('#fff8dc')); R.rect(x - 3, y + 11, x + 3, y + 12, m); R.pset(x - 2, y + 11, ml); return [x, y + 8]; };

// h_tabla: una tabla o un puntal con su veta, su luz, sus clavos y el filo oscuro
export const h_tabla = (R, x0, y0, x1, y1, k = 0, luz = 0) => { const lar = x1 - x0 > y1 - y0; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const a = lar ? y - y0 : x - x0, b = lar ? x - x0 : y - y0, n = lar ? y1 - y0 : x1 - x0, borde = x === x0 || x === x1 || y === y0 || y === y1;
  let v = 0.62 + luz - a / Math.max(1, n) * 0.3 + (h(a, b >> 3, 650 + k) - 0.5) * 0.16; if (Math.sin(b * 0.31 + a * 1.9 + k) > 0.86) v -= 0.16; if (borde) v = a === 0 ? v + 0.02 : 0.08; if (borde && (b === 0 || b === (lar ? x1 - x0 : y1 - y0))) v = 0.16; R.pset(x, y, h_tono(H_MA, v, x, y, 0.5)); }
  if (Math.max(x1 - x0, y1 - y0) > 12 && Math.min(x1 - x0, y1 - y0) >= 3) { const p = lar ? [[x0 + 2, (y0 + y1) >> 1], [x1 - 2, (y0 + y1) >> 1]] : [[(x0 + x1) >> 1, y0 + 2], [(x0 + x1) >> 1, y1 - 2]]; for (const [x, y] of p) { R.pset(x, y, hex('#3a3a42')); R.pset(x, y - 1, hex('#b8a890')); } } };

// h_ladrillo: UN LADRILLO DE ADOBE SUELTO, el mismo en los montones, en las manos y en el suelo: (x, y), el centro de su canto de abajo; o.w y o.a: ancho y alto (12 × 5);
//   o.luz: más claro o más oscuro. Exportado: es el que se pasan los obreros
export function h_ladrillo(R, x, y, o = {}) {
  const w = o.w ?? 12, a = o.a ?? 5, x0 = h_ri(x - w / 2), y0 = h_ri(y) - a + 1, l = o.luz ?? 0, t = Math.max(1, h_ri(a * 0.4)), k = o.k ?? 1;
  for (let j = -t - 1; j <= a; j++) for (let i = -1; i <= w + t; i++) { const s = Math.max(0, Math.min(t, j < 0 ? -j : 0)), cara = i >= 0 && i < w && j >= 0 && j < a, tapa = j < 0 && j >= -t && i >= s && i < w + s, lado = i >= w && i < w + t && j >= w - i && j < a - (i - w) - 1;
    if (!cara && !tapa && !lado) { const cerca = (i >= -1 && i <= w && j >= 0 && j <= a) || (j >= -t - 1 && j < 0 && i >= s - 1 && i <= w + s) || (i >= w && i <= w + t && j >= -t - 1 && j <= a - (i - w) - 1); if (cerca) R.pset(x0 + i, y0 + j, H_AD[0]); continue; }
    let v = (cara ? 0.5 : tapa ? 0.76 : 0.26) + l + (h(i, j, 660 + k) - 0.5) * 0.14; if (h(i >> 1, j, 661 + k) > 0.93) v += 0.18; if (cara && j === a - 1) v -= 0.1; if (cara && j === 0) v += 0.08; R.pset(x0 + i, y0 + j, h_tono(H_AD, v, x0 + i, y0 + j, 0.5)); }
}

// h_piedra: un pedazo de caliza metido entre las hiladas: (x, y) el centro; w y a, medio ancho y medio alto; k: cuál
const h_piedra = (R, x, y, w, a, k = 0) => { for (let j = -a - 2; j <= a + 2; j++) for (let i = -w - 2; i <= w + 2; i++) { const an = Math.atan2(j / a, i / w), d = Math.max(Math.abs(i / w) * 0.72 + Math.abs(j / a) * 0.6, Math.abs(i / w), Math.abs(j / a)) + Math.sin(an * 5 + k * 2) * 0.05 + Math.sin(an * 3 + k) * 0.04; if (d > 1.12) continue; R.pset(x + i, y + j, d > 0.98 ? H_AD[0] : h_tono(H_PI, 0.56 - j / a * 0.2 - i / w * 0.08 + (d > 0.8 && j < 0 ? 0.12 : 0) + (h(i, j, 795 + k) - 0.5) * 0.14 - (Math.abs(i - j * 0.7 - (k % 3)) < 0.7 && j > -2 ? 0.2 : 0), x + i, y + j)); } };

// h_monton: un montón de ladrillos caídos sobre el suelo base, con el centro en cx y w de ancho: filas que se estrechan, cada ladrillo un poco torcido de sitio; n 0–1: cuántos
const h_monton = (R, cx, base, w, filas, k = 0, n = 1, lw = 12, la = 5) => { for (let x = -w / 2 - 4; x <= w / 2 + 5; x++) { h_osc(R, cx + x, base + 1, 0.35); if (h(x, k, 670) > 0.4) h_osc(R, cx + x, base + 2, 0.2); }
  const L = []; for (let f = 0; f < filas; f++) { const an = w * (1 - f / filas), q = Math.max(1, h_ri(an / (lw + 1))); for (let i = 0; i < q; i++) L.push([cx - an / 2 + (i + 0.5) * an / q + (h(i, f, k + 671) - 0.5) * 5, base - f * (la + 1) - (h(i, f, k + 672) > 0.8 ? 1 : 0), (h(i, f, k + 673) - 0.5) * 0.22]); }
  const tot = h_ri(L.length * n); for (let i = 0; i < tot; i++) h_ladrillo(R, L[i][0], L[i][1], { w: lw, a: la, luz: L[i][2], k: i }); return tot ? L[tot - 1] : [cx, base]; };

// h_mata: una mata de hierba seca que mueve el viento
const h_mata = (R, x, y, t, k = 0, s = 1, verde = 0) => { const cs = verde ? [C.verdeS, C.verde, C.verdeL] : [hex('#7a6a34'), hex('#a89248'), hex('#d0bc6c')]; for (let i = 0; i < 9 * s; i++) { const a = -1.57 + (i / (9 * s - 1) - 0.5) * 1.9, l = (5 + h(i, k, 680) * 5) * s, m = Math.sin(t * 2.1 + k + i * 0.35) * 0.13; for (let j = 0; j < l; j++) R.pset(h_ri(x + Math.cos(a + m * j / l * 2) * j * 0.9 + (i - 4 * s) * 0.35), h_ri(y + Math.sin(a) * j), cs[(i + (j > l * 0.6 ? 1 : 0)) % 3]); } };

// h_hilito: un hilo de arena que cae de (x, y0) a y1, con el grano corriendo y un montoncito al pie; u 0–1: cuánta; ancho w
const h_hilito = (R, x, y0, y1, t, u = 1, w = 1, k = 0) => { if (u <= 0) return; for (let j = 0; j < w; j++) for (let y = y0; y <= y1; y++) { const q = h(j, Math.floor(y - t * 95), 690 + k); if (q < 0.25 + u * 0.7) R.pset(x + j + (q > 0.8 && w > 2 ? h_ri((h(j, y, k) - 0.5) * 1.5) : 0), y, q < 0.3 ? H_AR[7] : q < 0.6 ? H_AR[6] : H_AR[4]); }
  for (let i = -3; i <= 3 + w; i++) R.pset(x + i, y1, H_AR[5]); for (let i = -1; i <= 1 + w; i++) R.pset(x + i, y1 - 1, H_AR[6]); for (let i = 0; i < 3; i++) { const f = (t * 2.4 + i / 3) % 1; R.pset(h_ri(x + w / 2 + (h(i, Math.floor(t * 2.4 + i / 3), 695 + k) - 0.5) * 14 * f), h_ri(y1 - Math.sin(f * Math.PI) * 4), H_AR[6]); } };

// h_fig: gente lejana de 11 px: túnica o.c, turbante; o.anda, o.dir, o.cesta (en la cabeza), o.cava (da con el pico)
const h_fig = (R, x, suelo, t, o = {}) => { x = h_ri(x); suelo = h_ri(suelo); const d = o.dir ?? 1, c = o.c ?? hex('#e8e0cc'), cs = z_mez(c, C.hondo0, 0.35), pi = o.piel ?? hex('#a86e46'), k = H_MA[0], p = o.anda ? Math.floor(t * 5 + x * 0.1) % 2 : 0, b = o.anda && p ? 1 : 0;
  h_osc(R, x - 2, suelo + 1, 0.4); h_osc(R, x - 1, suelo + 1, 0.4); h_osc(R, x, suelo + 1, 0.4); h_osc(R, x + 1, suelo + 1, 0.4); h_osc(R, x + 2, suelo + 1, 0.4);
  R.rect(x - 1, suelo - 10 - b, x + 1, suelo - 9 - b, o.tur ?? hex('#f4eedc')); R.rect(x - 1, suelo - 8 - b, x + 1, suelo - 7 - b, pi); R.pset(x + d, suelo - 8 - b, k); R.rect(x - 1, suelo - 6 - b, x + 1, suelo - 5 - b, c); R.rect(x - 2, suelo - 4 - b, x + 2, suelo - 1, c); for (let y = suelo - 6 - b; y < suelo; y++) R.pset(x - d * (y > suelo - 5 ? 2 : 1), y, cs); R.pset(x - 1 + (p ? -1 : 0), suelo, k); R.pset(x + 1 + (p ? 1 : 0), suelo, k);
  if (o.cesta) { R.rect(x - 3, suelo - 13 - b, x + 3, suelo - 11 - b, C.maderaL); R.rect(x - 2, suelo - 11 - b, x + 2, suelo - 11 - b, C.maderaS); R.rect(x - 2, suelo - 14 - b, x + 2, suelo - 14 - b, H_AR[4]); R.pset(x + 2 * d, suelo - 7 - b, pi); R.pset(x + 2 * d, suelo - 9 - b, pi); }
  if (o.cava) { const a = Math.max(0, Math.sin(t * 4 + x)); R.linea(x + d * 2, suelo - 5, x + d * h_ri(3 + 3 * (1 - a)), suelo - h_ri(3 + a * 9), C.madera); R.pset(x + d * h_ri(3 + 3 * (1 - a)), suelo - h_ri(3 + a * 9), hex('#c0c8cc')); } };

// el burro de los obreros, 30 × 20 px, mirando a la derecha: manta y serones; las orejas y la cola se mueven; (x, suelo): su pata de atrás
const H_BURRO = ['.....................kk..kk...', '.....................kGk.kGk..', '.....................kGgkkGk..', '......................kgggggk.', '.....................kggkgggk.', '..kkkkkkkkkkkkkkkkk.kkggggggwk', '.kGGGGGGGGGGGGGGGGGkkgggggwwwk', 'kGggggggggggggggggggggggkkwwk.', 'kggggggggggggggggggggggk..kk..', 'kgggggggggggggggggggggk.......', 'kggggggggggggggggggggk........', 'kgggggggggggggggggggk.........', '.kgggwwwwwwwwwwgggggk.........', '.kggkkkkkkkkkkkkgggk..........', '.kggkgk......kgkkgk...........', '.kggkgk......kgkkgk...........', '.kgkkgk......kgkkgk...........', '.kgkkgk......kgkkgk...........', '.kkkkkk......kkkkkk...........', '.kkkkkk......kkkkkk...........'];

const h_burro = (R, x, suelo, t, o = {}) => { const d = o.dir ?? 1, P = { k: H_MA[0], g: hex('#8c7e78'), G: hex('#b0a298'), w: hex('#ddd2c4') }, x0 = d > 0 ? x : x - 29, y0 = suelo - 19; for (let i = 1; i < 23; i++) h_osc(R, x0 + (d > 0 ? i : 29 - i), suelo + 1, 0.4);
  R.dibujo(H_BURRO, x0, y0, d, P); const X = (i) => (d > 0 ? x0 + i : x0 + 29 - i);
  if ((t * 0.7 + x * 0.1) % 2.6 < 0.35) { for (const i of [21, 22, 23]) for (const j of [0, 1]) if (R.pget(X(i), y0 + j) === P.k || R.pget(X(i), y0 + j) === P.G) R.pset(X(i), y0 + j, R.pget(X(18), y0 + 1)); R.pset(X(19), y0 + 3, P.k); R.pset(X(20), y0 + 3, P.G); R.pset(X(20), y0 + 2, P.k); }   // sacude una oreja
  if ((t * 0.5) % 2 < 0.12) R.pset(X(24), y0 + 4, P.g);   // parpadea
  const c = Math.sin(t * 3.2) * 2; R.linea(X(0), y0 + 8, X(-2) + (d > 0 ? 1 : -1) * h_ri(c * 0.4), y0 + 13, P.k); R.pset(X(-2) + h_ri(c * 0.6), y0 + 14, P.k); R.pset(X(-2) + h_ri(c * 0.6), y0 + 15, P.k);
  if (o.carga !== false) { const r = C.rojoE, rl = hex('#e07a5a'); for (let i = 5; i <= 15; i++) for (let j = 5; j <= 7; j++) R.pset(X(i), y0 + j, (i + j) % 4 === 0 ? C.ocre : j === 5 ? rl : r); for (let i = 5; i <= 15; i++) R.pset(X(i), y0 + 4, H_MA[0]);
    for (let i = 5; i <= 15; i++) for (let j = 8; j <= 14; j++) R.pset(X(i), y0 + j, i === 5 || i === 15 || j === 14 ? H_MA[0] : (i + (j % 2)) % 3 === 0 ? H_MA[3] : j < 10 ? H_MA[7] : H_MA[5]); for (let i = 7; i <= 13; i++) R.pset(X(i), y0 + 7, i % 3 ? H_AD[6] : H_AD[4]); } };

// la cabra que trepa a la pirámide, 13 × 10 px; mordisquea y sacude la cola; (x, suelo): el centro de sus patas
const h_cabra = (R, x, suelo, t, dir = 1) => { const come = (t * 0.45) % 1 < 0.55, P = { k: H_MA[0], b: hex('#f0e8d8'), s: hex('#b8a894'), n: hex('#5a4030') }, G = come ? ['.............', '.............', '.kkkkkkk.....', 'kbbbnnbbkkk..', 'kbbbnnbbbbbk.', '.ksssssbkkbbk', '.kbk.kbk.knbk', '.kbk.kbk..kk.', '.kk..kk......'] : ['..........nn.', '.........nkk.', '.kkkkkkkkbbbk', 'kbbbnnbbbbkbk', 'kbbbnnbbbkkk.', '.ksssssbk....', '.kbk.kbk.....', '.kbk.kbk.....', '.kk..kk......']; R.dibujo(G, h_ri(x - 5), h_ri(suelo - 8), dir, P); const xc = dir > 0 ? h_ri(x - 5) : h_ri(x + 7); R.pset(xc, h_ri(suelo - 7 + (Math.sin(t * 14) > 0 ? 0 : 1)), P.k); };

// h_cesta: una cesta de esparto con tierra o ladrillos, de w × a; (x, y): el centro de su base
const h_cesta = (R, x, y, w = 14, a = 9, k = 0) => { x = h_ri(x); y = h_ri(y); for (let i = -w / 2 - 1; i <= w / 2 + 3; i++) h_osc(R, x + i, y + 1, 0.4); for (let j = 0; j < a; j++) { const m = h_ri(w / 2 - (j / a) * w * 0.14); for (let i = -m; i <= m; i++) { const b = i === -m || i === m || j === a - 1; R.pset(x + i, y - a + 1 + j, b ? H_MA[1] : h_tono(H_MA, 0.78 - (i + m) / (2 * m) * 0.36 + (((i + (j >> 1) * 2 + 40) % 4) < 2 ? 0.1 : -0.08) - (j % 2 ? 0.05 : 0), x + i, y + j, 0.4)); } }
  R.rect(x - h_ri(w / 2), y - a, x + h_ri(w / 2), y - a, H_MA[1]); for (let i = -h_ri(w / 2) + 1; i < w / 2; i++) { const q = Math.sin((i + w / 2) / w * Math.PI) * 3 + h(i, k, 699) * 1.4; for (let j = 1; j <= q; j++) R.pset(x + i, y - a - j, j >= q - 1 ? H_AR[5] : H_AR[3]); } };

// h_masa: LA PIRÁMIDE DE ADOBE EN GRANDE: T.piramideAdobe tal cual, pero con más detalle encima para cuando llena el cuadro: su luz y sus surcos se suavizan y sobre ellos van las
//   hiladas de ladrillo (o.lw × o.la), los escalones gastados cada o.paso px, con su canto claro y su sombra, los ladrillos que faltan y la arena en las repisas
const h_masa = (R, cx, base, w, alto, o = {}) => { const T0 = R.nuevo(), prev = R.usar(T0), pir = piramideAdobe(R, cx, base, w, alto, o); R.usar(prev); const lw = o.lw ?? 10, la = o.la ?? 5, paso = o.paso ?? 19, L = new Float32Array(57600), M = new Float32Array(57600); const lum = (c) => ((c & 255) * 0.3 + ((c >>> 8) & 255) * 0.59 + ((c >>> 16) & 255) * 0.11) / 255;
  for (let i = 0; i < 57600; i++) L[i] = T0[i] ? lum(T0[i]) : -1;
  const q = o.suave ?? 3; for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { if (L[y * 320 + x] < 0) continue; let s = 0, n = 0; for (let j = -q; j <= q; j++) for (let i = -q; i <= q; i++) { const X = x + i, Y = y + j; if (X < 0 || X > 319 || Y < 0 || Y > 179) continue; const l = L[Y * 320 + X]; if (l >= 0) { s += l; n++; } } M[y * 320 + x] = s / n; }
  const cal = o.calido ?? 0; for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x; if (L[i] < 0) continue; const m = M[i], te = y + Math.sin(x * 0.019 + 1) * 6 + Math.sin(x * 0.063) * 2.4 + (h(x >> 2, 1, 700) - 0.5) * 2.4, p = ((te % paso) + paso) % paso, tr = Math.floor(te / paso), sal = 0.55 + h(tr, Math.floor(x / 26 + tr * 0.4), 701) * 0.6;
    let v = 0.12 + (m - 0.27) * 1.62, b = h_lad(x, y, lw, la, 702 + (tr & 3), 0.6);
    if (b < 0) v -= 0.1; else v += (b - 0.52) * 0.72;
    if (p < 1.3) v += 0.2 * sal; else if (p < 2.4) v += 0.08 * sal; else if (p < 5.5) v -= 0.2 * sal * (1 - (p - 2.4) / 3.6);   // la repisa y su sombra
    const falta = h(Math.floor(x / (lw + 2)), Math.floor(y / (la + 1)), 706); if (falta > 0.985) v -= 0.24;
    let c = h_tono(H_AD, h_lim(v, 0.02, 1), x, y, 0.75); if (p < 2 && h(x >> 2, tr, 707) > 0.45) c = h_tono(H_AR, 0.35 + m * 0.7, x, y); if (cal) c = z_mez(c, hex('#ffb060'), cal); R.pset(x, y, c); }
  return { ...pir, mascara: T0 }; };

// h_granos: la arena que resbala por la ladera: n regueros de granos que bajan por los puntos de L [[x, y0, y1, dx], …]
const h_granos = (R, L, t, cl = H_AR[6], os = H_AR[4]) => { for (let k = 0; k < L.length; k++) { const [x, y0, y1, dx] = L[k], vive = Math.sin(t * 0.7 + k * 1.9) > -0.45; for (let i = 0; i < (y1 - y0) / 3; i++) { const f = (t * (0.35 + h(k, 1, 710) * 0.25) + i / ((y1 - y0) / 3)) % 1, xx = x + dx * f + Math.sin(f * 11 + k) * 1.6 + (h(i, k, 711) - 0.5) * 2; if (vive || f > 0.6) R.pset(h_ri(xx), h_ri(lerp(y0, y1, f)), i % 3 ? os : cl); } } };

// h_lejos: el desierto del fondo hasta la fila y1: dos lomas con su sombra y, a la izquierda, la franja verde del Fayún con el canal lejano; hor: el horizonte
const h_lejos = (R, hor, y1, o = {}) => { for (let x = 0; x < 320; x++) { const a = hor - 5 + Math.sin(x * 0.021 + 1) * 3 + Math.sin(x * 0.057) * 1.6, b = hor + 3 + Math.sin(x * 0.033 + 4) * 2.4 + Math.sin(x * 0.011) * 2;
  for (let y = h_ri(a); y <= y1; y++) { const p1 = Math.cos(x * 0.021 + 1), p2 = Math.cos(x * 0.033 + 4); let c = y < b ? z_mez(h_tono(H_AR, 0.6 + p1 * 0.12 + (h(x, y, 712) - 0.5) * 0.1, x, y), hex('#cfe0dc'), 0.42) : z_mez(h_tono(H_AR, 0.66 + p2 * 0.14 - (y - b) * 0.004 + (h(x, y, 713) - 0.5) * 0.08, x, y), hex('#cfe0dc'), 0.16); R.pset(x, y, c); } }
  if (o.verde) for (let x = o.verde[0]; x <= o.verde[1]; x++) { const y = hor + 1, a = 1 + h(x >> 1, 1, 714) * 2.4 * Math.sin((x - o.verde[0]) / (o.verde[1] - o.verde[0]) * Math.PI); for (let j = 0; j <= a; j++) R.pset(x, h_ri(y - j), z_mez(j > a - 1 ? C.verde : C.verdeS, hex('#cfe0dc'), 0.3)); R.pset(x, y + 1, z_mez(C.lago2, hex('#cfe0dc'), 0.25)); if (h(x, 3, 715) > 0.93) { R.rect(x, y - 5, x, y - 1, z_mez(C.maderaS, hex('#cfe0dc'), 0.3)); for (const [i, j] of [[-2, 0], [-1, -1], [0, -1], [1, -1], [2, 0]]) R.pset(x + i, y - 5 + j, z_mez(C.palmaS, hex('#cfe0dc'), 0.2)); } } };

// h_suelo: la arena del primer término desde la fila y0(x), con el polvo de adobe junto al muro, huellas y piedras
const h_suelo = (R, y0, o = {}) => { for (let x = 0; x < 320; x++) for (let y = h_ri(y0(x)); y < 180; y++) { const d = y - y0(x); let v = h_arena(x, y, o.k ?? 0) - (o.oscuro ?? 0) + (y - 160) * 0.002; if (d < 7) v -= (1 - d / 7) * 0.26; const c = h_tono(H_AR, v, x, y); R.pset(x, y, d < 12 && h(x >> 1, y, 716) > 0.4 + d * 0.05 ? z_mez(c, H_AD[5], 0.45) : c); }
  for (let k = 0; k < (o.piedras ?? 26); k++) { const x = h_ri(h(k, 1, 717) * 318), y = h_ri(y0(x) + 5 + h(k, 2, 717) * (174 - y0(x))), g = h(k, 3, 717) > 0.6 ? 2 : 1; R.rect(x, y - g + 1, x + g, y, H_AD[5]); R.pset(x, y - g + 1, H_AD[8]); R.rect(x, y + 1, x + g + 1, y + 1, H_AR[2]); } };

const h_LADERA = { cx: 205, base: 160, w: 410, alto: 153 };

function h_laderaGeneral(R, t, o) {
  const P = h_LADERA, sup = (x) => 157 + Math.sin(x * 0.05) * 1.5 + Math.sin(x * 0.017) * 1.5;
  h_capa(R, 'ladera', () => {
    h_cielo(R, 'dia', 146); h_lejos(R, 138, 164, { verde: [0, 46] });
    h_masa(R, P.cx, P.base, P.w, P.alto, { luz: -1, paso: 17 });
    // las grietas hondas que ha abierto la lluvia, con su filo de luz
    for (const [gx, g0, g1, an] of [[150, 58, 132, -26], [246, 74, 150, 22], [96, 104, 150, -12], [288, 96, 154, 14]]) for (let y = g0; y <= g1; y++) { const f = (y - g0) / (g1 - g0), x = gx + an * f + Math.sin(y * 0.21 + gx) * 2.2 + Math.sin(y * 0.6) * 0.8, w = 0.4 + Math.sin(f * Math.PI) * 1.9; for (let i = -w; i <= w; i++) h_osc(R, x + i, y, 0.62 - i / (w + 0.5) * 0.2); h_cla(R, x + w + 1, y, H_AD[9], 0.3); if (f > 0.7 && h(y, gx, 718) > 0.4) R.pset(h_ri(x), y, H_AR[4]); }
    // los derrubios y los montones de ladrillos caídos al pie
    h_suelo(R, sup);
    for (const [x, w, f, k] of [[62, 46, 4, 1], [176, 60, 5, 2], [236, 26, 3, 3]]) h_monton(R, x, h_ri(sup(x)) + 3, w, f, k, 1, 11, 4);
    // la escalera apoyada en la ladera, con su sombra a la derecha
    { const x0 = 112, y0 = 161, x1 = 129, y1 = 104; for (let i = 0; i <= 57; i++) { const f = i / 57, a = lerp(x0, x1, f), y = lerp(y0, y1, f); for (let q = 6; q < 20; q += 13) h_osc(R, a + q, y + 1, 0.35); } for (const q of [0, 12]) { R.linea(x0 + q - 1, y0, x1 + q - 1, y1, H_MA[0]); R.linea(x0 + q, y0, x1 + q, y1, H_MA[6]); R.linea(x0 + q + 1, y0, x1 + q + 1, y1, H_MA[3]); R.linea(x0 + q + 2, y0, x1 + q + 2, y1, H_MA[0]); }
      for (let i = 4; i < 56; i += 6) { const f = i / 57, a = h_ri(lerp(x0, x1, f)), y = h_ri(lerp(y0, y1, f)); R.rect(a + 1, y, a + 12, y, H_MA[7]); R.rect(a + 1, y + 1, a + 12, y + 1, H_MA[1]); } }
    // ladrillos caídos, grandes, en primer término y las huellas de quien ya ha dado la vuelta
    for (const [x, y, w, a, l] of [[16, 178, 15, 6, 0.05], [33, 180, 14, 5, -0.04], [45, 177, 13, 5, 0], [300, 178, 15, 6, 0], [284, 180, 13, 5, 0.06], [267, 178, 12, 5, -0.05], [150, 178, 10, 4, 0]]) { for (let i = -w / 2; i < w / 2 + 6; i++) h_osc(R, x + i, y + 1, 0.4); h_ladrillo(R, x, y, { w, a, luz: l, k: x }); }
    for (let x = 6; x < 316; x += 9) { const y = 170 + (Math.floor(x / 9) % 2) * 3 + h_ri(Math.sin(x * 0.04) * 1.4); R.rect(x, y, x + 2, y, H_AR[2]); R.rect(x, y + 1, x + 2, y + 1, H_AR[6]); }
  });
  const libre = (x, y) => { const f = (y - (P.base - P.alto)) / P.alto; return f < 0 || x < P.cx - (0.09 + 0.91 * Math.pow(f, 0.94)) * P.w / 2 - 4 || x > P.cx + (0.09 + 0.91 * Math.pow(f, 0.94)) * P.w / 2 + 4; };
  // las nubes, a tres velocidades, solo por el cielo; los milanos y una bandada lejana
  for (const [x, y, w, v, k] of [[30, 98, 30, 1.4, 1], [120, 118, 22, 0.9, 2], [70, 62, 62, 2.6, 3], [330, 78, 40, 1.8, 4], [250, 34, 26, 1.1, 5]]) h_nube(R, ((x + t * v + 60) % 440) - 60, y, w, k, 'dia', libre);
  h_milano(R, t, 92, 40, 30, 8, 0); h_milano(R, t * 0.8, 58, 66, 16, 5, 2.4, hex('#6a5040'));
  // la arena que resbala por los surcos, las cabras y dos obreros diminutos que suben con cestas
  h_granos(R, [[150, 62, 130, -24], [247, 78, 146, 20], [96, 108, 148, -11], [200, 40, 84, -4], [180, 96, 152, 6]], t);
  h_cabra(R, 222 + h_ri(Math.max(0, Math.sin(t * 0.4)) * 5), 72, t, 1); h_cabra(R, 165, 97, t + 1.3, -1);
  for (let k = 0; k < 2; k++) { const u = (t * 0.03 + k * 0.42 + 0.2) % 1, x = lerp(300, 236, u), y = lerp(132, 96, u) + Math.sin(u * 40) * 0.5; h_fig(R, x, y, t + k, { dir: -1, anda: true, cesta: true, c: k ? hex('#5a7aa8') : hex('#e4d8c0') }); }
  h_burro(R, 262, 163, t, { dir: -1 }); h_mata(R, 8, 176, t, 1); h_mata(R, 312, 171, t, 2); h_mata(R, 206, 178, t, 3, 0.8); h_mata(R, 84, 179, t, 5, 0.8);
  // un remolino de polvo que cruza el llano
  { const x = ((t * 9 + 20) % 360) - 20; for (let i = 0; i < 26; i++) { const f = i / 26, a = t * 7 + i * 1.1; if (x < 24) h_cla(R, x + Math.cos(a) * (1 + f * 5), 146 - f * 20, H_AR[6], 0.6); } }
  return { suelo: 166, libre: [20, 300], cima: [P.cx, P.base - P.alto], muro: (x) => h_ri(sup(x)), escalera: [112, 104, 143, 161], burro: [233, 143, 262, 163] };
}

// la ladera de cerca: las repisas (suelo 120 y 154) y la fila de ladrillos de cada tramo
const h_REP = [[(x) => 57 + Math.sin(x * 0.031) * 3 + (x > 236 ? 5 : 0) + (x < 70 ? -4 : 0), 5], [(x) => (x < 92 ? 126 : x > 262 ? 125 : 119), 8], [(x) => 153 + (x > 206 ? 0 : x < 60 ? 4 : 0), 9]];

const H_HUECO = [178, 94, 200, 103];   // el ladrillo que se saca

function h_laderaCerca(R, t, o) {
  const saca = o.saca ?? 0, lag = o.lagarto ?? 0, [hx0, hy0, hx1, hy1] = H_HUECO;
  h_capa(R, 'laderaCerca', () => {
    const reps = h_REP.map(([f, g]) => [Array.from({ length: 320 }, (_, x) => h_ri(f(x) + (h(x >> 3, 1, 720) - 0.5) * 1.6)), g]);
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
      let d = 99, rep = false, tr = 0; for (let k = 0; k < 3; k++) { const y0 = reps[k][0][x]; if (y >= y0 && y < y0 + reps[k][1]) { rep = true; d = y - y0; } else if (y >= y0 + reps[k][1]) { d = y - y0 - reps[k][1]; tr = k + 1; } }
      if (rep) { const v = 0.74 + (h(x, y, 721) - 0.5) * 0.12 - (d < 1.5 ? 0.24 : 0) + Math.sin(x * 0.13 + d) * 0.04; R.pset(x, y, h(x >> 2, y >> 1, 722) > 0.5 ? h_tono(H_AR, v, x, y) : h_tono(H_AD, v + 0.04, x, y)); continue; }
      // el tramo de ladrillos: 22 × 9 más la junta de arena
      const b = h_lad(x + tr * 7 - (tr === 1 ? 7 : 0) + 2, y - (tr === 1 ? 3 : tr === 2 ? 5 : 2), 23, 10, 730 + tr, 0.75);
      let v = 0.1 + b * 0.98 + Math.sin(x * 0.026 + tr * 2) * 0.05 + (h(x >> 3, y >> 3, 723) - 0.5) * 0.08; if (d < 9) v -= (1 - d / 9) * 0.34; v -= x > 230 ? (x - 230) * 0.0012 : 0;
      R.pset(x, y, b < 0 ? h_tono(H_AR, (d < 7 ? 0.08 : 0.3) + (h(x, y, 724) - 0.5) * 0.2, x, y) : h_tono(H_AD, h_lim(v, 0.02, 0.98), x, y, 0.7));
    }
    // un trozo comido por la lluvia, arriba a la izquierda, y en él los agujeritos de las abejas de barro: unos abiertos, otros sellados
    for (let y = 20; y < 55; y++) for (let x = 10; x < 112; x++) { const f = Math.floor((y - 2) / 10), a = Math.floor((x + (f & 1 ? 11 : 0)) / 23), d = ((x - 60) / 46) ** 2 + ((y - 38) / 16) ** 2 + (h(a, f, 719) - 0.5) * 0.55 + (h(x >> 1, y >> 1, 718) - 0.5) * 0.12; if (d < 0.78) h_osc(R, x, y, 0.2 + (0.78 - d) * 0.12 + (h(x >> 2, y >> 1, 717) > 0.7 ? 0.08 : 0)); else if (d < 0.86) h_cla(R, x, y, H_AD[9], y > 38 ? 0.4 : 0); }
    for (let k = 0; k < 26; k++) { const x = h_ri(30 + h(k, 1, 725) * 60 + (k % 3) * 2), y = h_ri(29 + h(k, 2, 725) * 19), r = h(k, 3, 725); if (r > 0.72) { R.rect(x - 1, y - 1, x + 1, y + 1, H_AD[7]); R.pset(x + 1, y + 1, H_AD[4]); R.pset(x - 1, y - 1, H_AD[9]); continue; } R.rect(x - 1, y - 1, x + 1, y + 1, H_AD[0]); R.pset(x - 1, y - 1, H_AD[2]); R.pset(x + 1, y - 1, H_AD[2]); R.rect(x - 1, y + 2, x + 1, y + 2, H_AD[8]); if (r > 0.4) { R.pset(x + 2, y, H_AD[7]); R.pset(x + 2, y + 1, H_AD[7]); } }
    // la grieta grande de la derecha y otra más fina a la izquierda
    for (const [x0, y0, x1, y1, g] of [[252, 66, 284, 118, 2.4], [128, 64, 112, 118, 1.2], [60, 134, 74, 153, 1.4], [226, 162, 240, 180, 1.6]]) for (let i = 0; i <= 60; i++) { const f = i / 60, x = lerp(x0, x1, f) + (h(Math.floor(i / 5), x0, 726) - 0.5) * 5, y = lerp(y0, y1, f), w = g * Math.sin(Math.min(1, f * 1.2 + 0.1) * Math.PI * 0.8); for (let j = -w; j <= w; j++) R.pset(h_ri(x + j), h_ri(y), H_AD[j > 0 ? 1 : 0]); h_cla(R, x + w + 1, y, H_AD[9], 0.45); }
    // arriba a la derecha (la zona de Atom, tranquila) la lluvia ha lavado la pared: casi no se ven las juntas, con los churretes de barro
    for (let y = 0; y < 62; y++) for (let x = 214; x < 320; x++) { const d = h_lim(Math.min((x - 222) / 26, (58 - y) / 12) + (h(x >> 2, y >> 2, 727) - 0.5) * 0.5); if (d <= 0) continue; const v = 0.6 + Math.sin(x * 0.42 + Math.sin(y * 0.06) * 1.2) * 0.035 + (h(x, y >> 3, 728) - 0.5) * 0.07 + (h(x >> 3, y >> 2, 729) - 0.5) * 0.04; R.pset(x, y, z_mez(R.pget(x, y), h_tono(H_AD, v, x, y, 0.8), d * 0.78)); }
    // las raíces secas, la estaca con su cordel de medir, el pico, la cantimplora y el farol apagado en la repisa
    for (let k = 0; k < 7; k++) { let x = 120 + k * 3, y = 63; for (let j = 0; j < 9 + h(k, 1, 728) * 12; j++) { R.pset(h_ri(x), y + j, H_MA[2]); x += (h(k, j, 729) - 0.5) * 1.8; } }
    R.linea(236, 119, 252, 92, H_MA[0]); R.linea(237, 119, 253, 92, H_MA[5]); R.linea(238, 119, 254, 92, H_MA[1]); R.linea(244, 90, 262, 97, hex('#2a2c34')); R.linea(244, 91, 262, 98, hex('#9aa4ac')); R.linea(243, 92, 261, 99, hex('#4a525a'));   // el pico
    R.disco(104, 114, 5.6, H_MA[0]); R.disco(104, 114, 4.8, (x, y) => h_tono(h_ram('#3a4a3a', '#5a6e54', '#7e9270', '#a8b890'), 0.8 - (x - 100 + y - 110) * 0.09, x, y)); R.rect(103, 106, 105, 108, H_MA[5]); R.linea(99, 112, 95, 119, H_MA[3]);   // la cantimplora
    for (const [x, y, w, a, l] of [[34, 125, 22, 9, 0.05], [58, 127, 16, 7, -0.08], [282, 127, 22, 9, 0], [48, 116, 20, 8, 0.02], [20, 161, 24, 10, 0.04], [296, 159, 24, 10, 0], [274, 161, 14, 6, -0.05]]) { for (let i = -w / 2; i < w / 2 + 6; i++) h_osc(R, x + i, y + 1, 0.4); h_ladrillo(R, x, y, { w, a, luz: l, k: x }); }
  });
  // la sombra de una nube que recorre la pared, la de un milano y la luz que tiembla del calor
  { const c = ((t * 17) % 460) - 70; for (let y = 0; y < 180; y++) for (let x = Math.max(0, h_ri(c - 46 + y * 0.35)); x < Math.min(320, c + 46 + y * 0.35); x++) { const d = Math.abs(x - c - y * 0.35) / 46 + Math.sin(y * 0.09 + x * 0.05) * 0.14; if (d < 1 && z_bay(x, y) < (1 - d) * 1.6) h_osc(R, x, y, 0.13); } }
  { const u = (t * 0.17 + 0.1) % 1, x = -20 + u * 370, y = 86 - u * 60 + Math.sin(t) * 4; for (let i = -9; i <= 9; i++) for (let j = 0; j < 3 - Math.abs(i) * 0.22; j++) h_osc(R, x + i, y + j + Math.abs(i) * 0.4, 0.28); }
  // la arena que resbala de las repisas
  h_hilito(R, 116, 62, 118, t, 0.55, 1, 1); h_hilito(R, 270, 66, 124, t + 2, 0.75, 2, 2); h_hilito(R, 30, 60, 118, t, 0.3, 1, 3); h_hilito(R, 150, 128, 153, t, 0.4, 1, 4); h_hilito(R, 244, 128, 152, t, 0.6, 1, 5);
  // las abejas alrededor de sus celdillas
  for (let k = 0; k < 6; k++) { const x = 60 + Math.sin(t * (1.6 + k * 0.23) + k * 2) * (16 + k * 5), y = 36 + Math.cos(t * (2.1 + k * 0.17) + k) * (7 + k * 1.6); R.pset(h_ri(x), h_ri(y), C.oro); R.pset(h_ri(x) + 1, h_ri(y), H_MA[0]); if (Math.sin(t * 40 + k) > 0) R.pset(h_ri(x), h_ri(y) - 1, hex('#e8f0f0')); }
  // el escarabajo que empuja su bolita por la repisa de abajo
  { const x = ((t * 7 + 40) % 300) + 10, y = h_ri(h_REP[2][0](x)) + 3, g = t * 4; R.disco(h_ri(x) + 6, y - 2, 3.4, H_MA[0]); R.disco(h_ri(x) + 6, y - 2, 2.6, (a, b) => ((a * 3 + b * 5 + Math.floor(g)) % 4 ? H_AD[4] : H_AD[2])); R.rect(h_ri(x) - 1, y - 2, h_ri(x) + 2, y, hex('#1c2430')); R.pset(h_ri(x), y - 2, hex('#5a7a90')); R.pset(h_ri(x) - 2 + (Math.floor(t * 8) % 2), y + 1, hex('#1c2430')); R.pset(h_ri(x) + 2 - (Math.floor(t * 8) % 2), y + 1, hex('#1c2430')); }
  h_mata(R, 160, 58, t, 1, 1.1); h_mata(R, 92, 55, t, 2, 0.9); h_mata(R, 108, 154, t, 3, 1); h_mata(R, 306, 124, t, 4, 1); h_mata(R, 252, 154, t, 6, 0.8);
  // EL LADRILLO QUE SE SACA y su hueco
  if (saca > 0) { R.rect(hx0 - 1, hy0 - 1, hx1, hy1, H_HO[0]); for (let y = hy0; y < hy1; y++) for (let x = hx0; x < hx1; x++) R.pset(x, y, h_tono(H_HO, 0.1 + (y > hy1 - 3 ? 0.5 : 0) + (x < hx0 + 2 ? 0.3 : 0) + (h(x, y, 731) - 0.5) * 0.2, x, y)); for (let x = hx0 - 1; x <= hx1; x++) { R.pset(x, hy1, H_AD[7]); if (h(x, 1, 732) > 0.5) R.pset(x, hy1 + 1, H_AR[5]); }
    for (let k = 0; k < 9; k++) { const f = (t * 1.3 + k / 9) % 1; if (saca < 0.98) R.pset(h_ri(hx0 + 2 + h(k, 1, 733) * 20), h_ri(hy1 + f * 15), H_AR[k % 2 ? 6 : 4]); } }
  else { for (let y = hy0 - 1; y <= hy1; y++) for (let x = hx0 - 1; x <= hx1; x++) if (x === hx0 - 1 || x === hx1 || y === hy0 - 1 || y === hy1) R.pset(x, y, H_AD[1]); h_ladrilloSacado(R, 0); }
  // EL LAGARTO: asoma, saca la lengua y sale pared arriba hasta tomar el sol
  if (saca > 0.5 && lag > 0) h_lagarto(R, t, lag);
  const l = h_sacado(saca);
  return { suelo: 120, libre: [96, 260], repisas: [120, 154], hueco: [hx0, hy0, hx1, hy1], ladrillo: [l[0], l[1]], lagarto: h_lagartoEn(lag) };
}

// h_sacado(u): dónde va el ladrillo (centro x, canto de abajo y, ancho, alto): sale hacia fuera a tirones (0–0,4), baja a las manos de quien lo saca (0,4–0,7) y queda en la repisa, bajo el hueco (1)
const h_sacado = (u) => { const a = h_sua(h_tr(u, 0, 0.4)), b = h_sua(h_tr(u, 0.4, 0.7)), c = h_sua(h_tr(u, 0.7, 1)); return [lerp(lerp(189, 181, a) + (u > 0 && u < 0.4 ? Math.sin(u * 60) * 1.2 : 0), 179, b) + c * 31, lerp(lerp(102.4, 105, a), 114, b) + c * 7, 22 - c * 1, 9]; };

const h_ladrilloSacado = (R, u) => { const [x, y, w, a] = h_sacado(u); if (u > 0.05) for (let i = -w / 2; i < w / 2 + 5; i++) h_osc(R, x + i + 1, y + 1, 0.4); if (u > 0) h_ladrillo(R, x, y, { w, a, luz: 0.06, k: 7 }); else for (let j = 0; j < 9; j++) for (let i = 0; i < 22; i++) R.pset(178 + i, 94 + j, h_tono(H_AD, 0.62 + (j < 1 ? 0.14 : j > 7 ? -0.2 : 0) + (i > 20 ? -0.12 : 0) + (h(i, j, 734) - 0.5) * 0.12 + (h(i >> 1, j, 735) > 0.94 ? 0.18 : 0), 178 + i, 94 + j, 0.5)); };

// h_lagartoEn(u): la cabeza del lagarto; h_lagarto: el lagarto entero, 27 px, visto desde arriba, pegado a la pared: la cola que culebrea y las cuatro patas abiertas, que corren en diagonal
const H_LAG = [[180, 99], [194, 98], [206, 93], [218, 86], [232, 80], [250, 78]];

const h_lagP = (s) => { s = h_lim(s) * (H_LAG.length - 1); const i = Math.min(H_LAG.length - 2, Math.floor(s)); return [lerp(H_LAG[i][0], H_LAG[i + 1][0], s - i), lerp(H_LAG[i][1], H_LAG[i + 1][1], s - i)]; };

const h_lagartoEn = (u) => h_lagP(u < 0.35 ? u / 0.35 * 0.17 : 0.17 + h_sua(h_tr(u, 0.35, 1)) * 0.83);

const h_lagarto = (R, t, u) => { const corre = u > 0.35 && u < 0.98, [x, y] = h_lagartoEn(u), X = h_ri(x), Y = h_ri(y), O = hex('#1e2a1c'), g = hex('#6f8a44'), G = hex('#a8bc62'), L = hex('#dce08e'), q = corre ? (Math.floor(t * 12) % 2 ? 1 : -1) : 0, inc = 0.22 * h_tr(u, 0.35, 0.6) * (1 - h_tr(u, 0.9, 1) * 0.6), P = new Map();
  // i: de la punta de la cola (0) al hocico (26); j: de lado a lado
  const eje = (i) => (i < 12 ? Math.sin(i * 0.5 - t * (corre ? 16 : 1.8)) * (12 - i) * 0.2 : 0) + (26 - i) * inc, pon = (i, j, c, e) => P.set((h_ri(eje(e ?? i) + j) + 40) * 64 + i, c);
  for (const [i0, s, d] of [[20, -1, q], [20, 1, -q], [14, -1, -q], [14, 1, q]]) { const v = i0 === 20 ? 1 : -1; for (const [a, b, c] of [[0, 2, G], [0, 3, G], [v, 4, G], [v * 2, 5, G], [v * 3, 5, g], [v * 2, 6, g], [-v, 3, O], [0, 5, O], [v, 6, O]]) pon(i0 + a + (b > 3 ? d : 0), s * b, c, i0); }
  for (let i = 0; i < 27; i++) { const m = i < 5 ? 0 : i < 12 ? 0.4 : i < 21 ? 1 : i === 21 ? 0.4 : i < 25 ? 1 : 0; for (const s of [-1, 1]) if (i > 4 && !((i === 14 || i === 20) && m === 1)) pon(i, s * (h_ri(m) + 1), O); for (let j = -h_ri(m); j <= h_ri(m); j++) pon(i, j, i < 5 ? (i % 2 ? O : g) : j === 0 && i > 8 && i < 22 ? (i % 3 === 0 ? O : L) : j < 0 ? G : g); }
  pon(24, -1, hex('#14100c')); pon(24, 1, hex('#14100c')); pon(26, 0, G);
  const ve = (xx, yy) => xx >= H_HUECO[0] && !(xx < H_HUECO[2] + 6 && u < 0.45 && (yy < H_HUECO[1] || yy > H_HUECO[3])); for (const k of P.keys()) { const xx = X - 26 + (k % 64) + 1, yy = Y + Math.floor(k / 64) - 40 + 2; if (ve(xx, yy)) h_osc(R, xx, yy, 0.3); } for (const [k, c] of P) { const xx = X - 26 + (k % 64), yy = Y + Math.floor(k / 64) - 40; if (ve(xx, yy)) R.pset(xx, yy, c); }
  if ((t * 1.7) % 1 < 0.3) { R.rect(X + 1, Y, X + 3, Y, C.rojoE); R.pset(X + 4, Y - 1, C.rojoE); } };

const h_BOCA = { cx: 296, base: 156, w: 500, alto: 226 };

// h_marcoBoca: el marco de tablas de la boca (hueco x0–x1, y0–y1): dos postes, el dintel que sobresale, las cuñas y los clavos
const h_marcoBoca = (R, x0, y0, x1, y1, g = 4) => { h_tabla(R, x0 - g, y0 - 1, x0 - 1, y1, 1); h_tabla(R, x1 + 1, y0 - 1, x1 + g, y1, 2, -0.08); h_tabla(R, x0 - g - 3, y0 - g - 1, x1 + g + 3, y0 - 1, 3, 0.06); for (let x = x0; x <= x1; x++) h_osc(R, x, y0, 0.5); for (const [a, s] of [[x0 - g - 1, 1], [x1 + g + 1, -1]]) for (let i = 0; i < 6; i++) R.pset(a - s * (i < 3 ? 0 : 1), y1 - i, H_MA[3 + (i & 1)]); };

// h_tienda: la tienda blanca de Petrie, lejos: (x, y) el centro de su base; w, ancho; el faldón se mueve con el viento
const h_tienda = (R, x, y, w, t, noche = 0) => { const a = h_ri(w * 0.62), P = h_ram('#8a7e6a', '#b4a88e', '#d8ccb0', '#f0e6cc'), osc = (c) => (noche ? z_mez(c, hex('#1c2650'), noche * 0.6) : c); for (let j = 0; j <= a; j++) { const m = w / 2 * (j / a) * (j > a * 0.55 ? 1 : 0.86 + j / a * 0.2) + 1, s = j > a - 3 ? Math.sin(t * 3 + j) * 0.7 : 0; for (let i = -m; i <= m; i++) R.pset(h_ri(x + i + s), y - a + j, osc(i < -m + 1 || i > m - 1 ? P[0] : h_tono(P, i < m * 0.1 ? 0.92 - Math.abs(Math.sin(i * 0.7)) * 0.16 : 0.42 - Math.abs(Math.sin(i * 0.6)) * 0.14, h_ri(x + i), j))); }
  for (let j = h_ri(a * 0.4); j <= a; j++) { const m = (j - a * 0.4) * 0.28; for (let i = -m; i <= m; i++) R.pset(h_ri(x + i - w * 0.04), y - a + j, noche ? z_mez(C.fuego, H_MA[1], 1 - noche) : H_MA[1]); } R.linea(x, y - a, x, y - a - 4, H_MA[1]); for (let i = 1; i < 6; i++) R.pset(x + i, y - a - 4 + h_ri(Math.sin(t * 6 + i) * 0.8), osc(C.rojoE)); R.linea(x - w / 2, y - 2, x - w / 2 - 5, y + 1, osc(P[1])); R.linea(x + w / 2, y - 2, x + w / 2 + 5, y + 1, osc(P[1])); };

function h_bocaGeneral(R, t, o) {
  const P = h_BOCA, n = o.monton ?? 0.3, sup = (x) => 150 + Math.sin(x * 0.04) * 1.6;
  h_capa(R, 'boca', () => {
    h_cielo(R, 'dia', 140); h_lejos(R, 132, 156, { verde: [0, 60] });
    h_masa(R, P.cx, P.base, P.w, P.alto, { luz: -1, lw: 14, la: 6, paso: 27, suave: 4 });
    // el corte en la ladera donde han abierto: las paredes de la zanja, de ladrillo recién cortado, y la cara plana donde está la boca
    const cara = (x, y) => { const m = (y - 70) * 0.09; return x > 188 - m && x < 252 + m && y > 74 + Math.sin(x * 0.4) * 1.5; };
    for (let y = 70; y < 156; y++) for (let x = 168; x < 276; x++) { if (!cara(x, y)) { if (cara(x + 7, y - 2) && x < 220) h_cla(R, x, y, H_AD[8], 0.5); else if (cara(x - 5, y) && x > 220) h_osc(R, x, y, 0.45); continue; }
      const b = h_lad(x + 3, y, 12, 6, 740, 0.4), izq = x - (188 - (y - 70) * 0.09), der = 252 + (y - 70) * 0.09 - x; let v = b < 0 ? 0 : 0.02 + b * 0.8; if (y < 82) v -= (82 - y) * 0.03; if (izq < 9) v -= (9 - izq) * 0.045; if (der < 6) v += 0.12; R.pset(x, y, b < 0 ? h_tono(H_AR, 0.3 - (izq < 9 ? 0.18 : 0), x, y) : h_tono(H_AD, h_lim(v, 0.03, 0.95), x, y, 0.6)); }
    for (let x = 184; x < 258; x++) { const y = 74 + h_ri(Math.sin(x * 0.4) * 1.5); R.pset(x, y, H_AD[9]); R.pset(x, y + 1, H_AD[1]); R.pset(x, y + 2, H_AD[2]); }
    h_suelo(R, sup, { k: 3, piedras: 22 });
    // el derrame de tierra y cascotes que baja desde la boca, y el rellano de tablas
    for (let x = 178; x < 262; x++) { const f = x < 200 ? h_sua(h_tr(x, 178, 200)) : x > 244 ? h_sua(1 - h_tr(x, 244, 262)) : 1, y0 = 152 - f * 9 + Math.sin(x * 0.7) * 0.8; for (let y = h_ri(y0); y < 158 - (1 - f) * 4; y++) { const c = h(x >> 1, y >> 1, 741); R.pset(x, y, c > 0.8 ? h_tono(H_AD, 0.62, x, y) : c > 0.7 ? H_AD[2] : h_tono(H_AR, 0.44 + (y0 + 3 > y ? 0.2 : 0) - (y - y0) * 0.012 + (h(x, y, 742) - 0.5) * 0.14, x, y)); } }
    h_tabla(R, 196, 141, 244, 144, 5, 0.08); h_osc(R, 196, 145, 0.5); for (let x = 196; x < 246; x++) h_osc(R, x, 145, 0.5);
    // la boca: lo oscuro, los marcos que se alejan y el suelo del túnel
    for (let y = 100; y <= 140; y++) for (let x = 204; x <= 236; x++) { const b = h_lad(x, y, 9, 5, 743), m = Math.min(x - 204, 236 - x, y - 100); R.pset(x, y, h_tono(H_HO, 0.62 - m * 0.05 + (b < 0 ? -0.12 : (b - 0.5) * 0.3), x, y)); }
    for (const [m, s] of [[4, 0.5], [8, 0.75]]) { for (let y = 100 + m; y <= 140 - m * 0.6; y++) for (const x of [204 + m, 205 + m, 236 - m, 235 - m]) R.pset(x, y, z_mez(H_MA[4], H_HO[0], s)); for (let x = 204 + m; x <= 236 - m; x++) for (const y of [100 + m, 101 + m]) R.pset(x, y, z_mez(H_MA[5], H_HO[0], s)); }
    for (let y = 134; y <= 140; y++) for (let x = 204 + (140 - y); x <= 236 - (140 - y); x++) R.pset(x, y, h_tono(H_AR, 0.16 + (y - 134) * 0.05 + (h(x, y, 744) - 0.5) * 0.1, x, y));
    h_marcoBoca(R, 204, 100, 236, 140);
    // puntales inclinados contra la cara, la cuerda enrollada, los tablones apoyados, el pico, la pala y el cántaro en su trébede
    for (const [x0, y0, x1, y1] of [[252, 152, 240, 110]]) for (let i = -1; i <= 2; i++) R.linea(x0 + i, y0, x1 + i, y1, i === -1 || i === 2 ? H_MA[0] : H_MA[i === 0 ? 6 : 4]);
    for (let k = 0; k < 4; k++) { for (let i = 0; i < 4; i++) R.linea(296 + k * 5 + i, 153, 304 + k * 4 + i, 104 - k * 3, i === 0 || i === 3 ? H_MA[1] : H_MA[4 + ((k + i) % 3)]); }
    for (let i = 0; i < 18; i++) h_osc(R, 294 + i * 1.4, 154, 0.4);
    { const x = 283, y = 152; for (const d of [-5, 5]) R.linea(x + d, y, x + d * 0.4, y - 9, H_MA[1]); R.linea(x, y + 1, x, y - 8, H_MA[2]); for (let j = -16; j <= 0; j++) { const m = j < -13 ? 2.4 : 5.4 * Math.sqrt(Math.max(0, 1 - ((j + 6) / 8.6) ** 2)); for (let i = -m - 0.6; i <= m + 0.6; i++) R.pset(h_ri(x + i), y - 5 + j, Math.abs(i) > m - 0.4 ? H_MA[1] : h_tono(h_ram('#7a4428', '#a8643c', '#cc8a58', '#e8b484'), 0.75 - i * 0.09, h_ri(x + i), j)); } R.rect(x - 3, y - 22, x + 3, y - 21, H_MA[1]); R.rect(x - 2, y - 22, x + 2, y - 22, hex('#e8b484')); }
    // cestas vacías apiladas, y las huellas de la cadena de obreros
    h_cesta(R, 124, 151, 13, 8, 2); for (let x = 60; x < 204; x += 7) R.rect(x, 160 + (x % 3), x + 2, 160 + (x % 3), H_AR[2]);
    for (let x = 50; x < 212; x++) for (let y = 156; y < 166; y++) if (h(x >> 1, y, 745) > 0.62) h_osc(R, x, y, 0.12);
    for (const [x, y, w, a] of [[208, 172, 13, 5], [222, 175, 12, 5], [96, 177, 12, 5], [310, 176, 15, 6], [6, 177, 14, 6]]) { for (let i = -w / 2; i < w / 2 + 5; i++) h_osc(R, x + i, y + 1, 0.4); h_ladrillo(R, x, y, { w, a, k: x }); }
  });
  const libre = (x, y) => { const f = (y - (P.base - P.alto)) / P.alto; return x < P.cx - (0.09 + 0.91 * Math.pow(f, 0.94)) * P.w / 2 - 6; };
  for (const [x, y, w, v, k] of [[20, 112, 26, 0.9, 7], [90, 96, 40, 1.6, 8], [30, 66, 70, 2.6, 9], [300, 80, 36, 1.9, 4]]) h_nube(R, ((x + t * v + 60) % 420) - 60, y, w, k, 'dia', libre);
  h_milano(R, t, 74, 44, 26, 7, 1);
  // el campamento, lejos: la tienda, el burro que espera y dos porteadores que van y vienen
  h_tienda(R, 20, 141, 22, t); for (let k = 0; k < 3; k++) { const u = (t * 0.045 + k * 0.33) % 1, v = u < 0.5 ? u * 2 : 2 - u * 2; h_fig(R, 34 + v * 30, 143 + (k % 2) * 2, t + k, { dir: u < 0.5 ? 1 : -1, anda: true, cesta: u >= 0.5, c: [hex('#5a7aa8'), hex('#e4d8c0'), hex('#b07a4a')][k] }); }
  h_cabra(R, 128, 84, t, 1);
  // EL MONTÓN DE LADRILLOS que crece a la izquierda
  { const f = 6, L = []; for (let j = 0; j < f; j++) { const q = 7 - j; for (let i = 0; i < q; i++) L.push([h_ri(34 + (i - (q - 1) / 2) * 7.4 + (h(i, j, 746) - 0.5) * 3), 158 - j * 6, (h(i, j, 747) - 0.5) * 0.2]); } const tot = Math.max(2, h_ri(L.length * (0.14 + n * 0.86))); for (let x = 6; x < 64; x++) h_osc(R, x, 159, 0.4); for (let i = 0; i < tot; i++) h_ladrillo(R, L[i][0], L[i][1], { w: 10, a: 4, luz: L[i][2], k: i }); }
  // dentro: la luz del farol del fondo, el obrero agachado que acerca ladrillos y el polvo que sale
  { const u = h_llama(t, 1), c = (t * 0.42) % 1, x = c < 0.5 ? lerp(222, 212, h_sua(c * 2)) : lerp(212, 222, h_sua(c * 2 - 1)); h_alumbra(R, 221, 122, 17, 1.5 * u, [1.6, 0.95, 0.4]); const S = H_HO[2], X = h_ri(x), Y = 138; R.disco(X, Y - 13, 3.4, S); R.rect(X - 3, Y - 16, X + 2, Y - 15, hex('#6a5a48')); R.rect(X - 3, Y - 10, X + 4, Y - 3, S); R.rect(X - 3, Y - 3, X - 1, Y, S); R.rect(X + 2, Y - 3, X + 4, Y, S); R.linea(X - 3, Y - 8, X - 7, Y - 7, S); R.pset(X + 3, Y - 12, C.fuego); R.pset(X + 4, Y - 9, C.fuego); R.pset(X + 4, Y - 8, C.fuego); if (c < 0.5) R.rect(X - 12, Y - 9, X - 6, Y - 6, H_AD[5]); }
  { const f = h_farol(R, 194, 107, t, 2); R.linea(190, 106, 201, 106, H_MA[1]); h_alumbra(R, f[0], f[1], 22, 0.42 * h_llama(t, 2)); }
  for (let k = 0; k < 16; k++) { const f = (t * 0.28 + k / 16) % 1, x = 216 - f * 44 + Math.sin(k * 5 + t) * 4, y = 126 - f * 26 + h(k, 1, 748) * 16, r = 1.6 + f * 3.4; for (let j = -4; j <= 4; j++) for (let i = -5; i <= 5; i++) if (i * i + j * j < r * r && z_bay(h_ri(x) + i, h_ri(y) + j) > 0.45 + f * 0.5) h_cla(R, x + i, y + j, H_AR[6], 0.4); }
  h_granos(R, [[150, 60, 144, -28], [268, 20, 92, 4], [184, 40, 78, -8], [300, 50, 118, 10]], t);
  h_mata(R, 78, 152, t, 2, 0.8); h_mata(R, 316, 170, t, 4, 1); h_mata(R, 150, 178, t, 5, 0.9);
  // los gorriones que picotean y saltan entre los cascotes
  for (let k = 0; k < 4; k++) { const f = Math.floor(t * 0.8 + k * 0.37), u = (t * 0.8 + k * 0.37) % 1, a = h(f, k, 750) * 26, b = h(f + 1, k, 750) * 26, x = h_ri(78 + k * 34 + lerp(a, b, h_lim(u * 5))), y = h_ri(170 + (k % 2) * 4 - Math.sin(h_lim(u * 5) * Math.PI) * 4), d = b > a ? 1 : -1, pica = u > 0.3 && Math.sin(t * 13 + k) > 0.2; h_osc(R, x, y + 1, 0.4); R.rect(x - 1, y - 2, x + 1, y - 1, hex('#8a6a4a')); R.pset(x - 2 * d, y - 2, hex('#5a4030')); R.pset(x + 2 * d, y - (pica ? 1 : 3), hex('#6a4a34')); R.pset(x + 3 * d, y - (pica ? 0 : 3), H_MA[0]); R.pset(x, y - 1, hex('#d8c8b0')); R.pset(x, y, H_MA[0]); }
  // LA CARRETILLA de madera, con su carga de ladrillos, y las cestas llenas a la derecha
  h_carretilla(R, 262, 162); h_cesta(R, 252, 166, 14, 9, 3); return { suelo: 158, libre: [58, 200], sitios: [60, 100, 140, 180], boca: [204, 100, 236, 140], rellano: [196, 141, 244, 144], monton: [34, 158 - h_ri(n * 34)], carretilla: [262, 146, 296, 162], farol: [194, 115] };
}

// h_carretilla: la carretilla cargada: (x, suelo), el pie de los mangos; la rueda, a la derecha
const h_carretilla = (R, x, suelo) => { for (let i = 0; i < 34; i++) h_osc(R, x + i, suelo + 1, 0.4); for (let k = 0; k < 6; k++) h_ladrillo(R, x + 11 + (k % 3) * 6 + (k > 2 ? 2 : 0), suelo - 11 - (k > 2 ? 5 : 0), { w: 9, a: 4, k }); for (let j = 0; j < 9; j++) for (let i = 4 + (j >> 2); i < 28 - (j >> 1); i++) { const b = j === 0 || j === 8 || i === 4 + (j >> 2) || i === 27 - (j >> 1); R.pset(x + i, suelo - 12 + j, b ? H_MA[0] : h_tono(H_MA, 0.74 - j * 0.04 + (j % 4 === 3 ? -0.2 : 0) + (h(i >> 2, j, 749) - 0.5) * 0.14, x + i, j, 0.5)); } for (const q of [0, 1, 2]) R.linea(x - 5, suelo - 9 + q, x + 28, suelo - 6 + q, q === 1 ? H_MA[6] : H_MA[0]); R.linea(x + 7, suelo - 4, x + 5, suelo, H_MA[0]); R.linea(x + 8, suelo - 4, x + 6, suelo, H_MA[4]); R.disco(x + 29, suelo - 4, 5, H_MA[0]); R.disco(x + 29, suelo - 4, 4, H_MA[4]); R.disco(x + 29, suelo - 4, 2.6, H_MA[1]); R.linea(x + 25, suelo - 4, x + 32, suelo - 4, H_MA[5]); R.linea(x + 28, suelo - 7, x + 28, suelo - 1, H_MA[5]); };

// la boca de cerca: el marco (x 100–220, y 50–158), los ladrillos sueltos que aguanta el techo (y 60–114) y lo oscuro (x 111–209, y 121–158)
const H_BC = { x0: 111, x1: 209, techo: 116, suelo: 158 };

// h_techoBC(u): la tabla del techo de la boca: cuánto se vence por la derecha
const h_techoBC = (u) => h_sua(h_tr(u, 0.28, 0.6)) * 20;

// h_cimaBC(u): la fila de la cima del montón de arena que llena la boca
const h_cimaBC = (u) => lerp(159, 101, Math.pow(h_tr(u, 0.12, 0.94), 0.8));

function h_bocaCerca(R, t, o) {
  const u = o.arena ?? 0, { x0, x1, techo } = H_BC;
  h_capa(R, 'bocaCerca', () => {
    const rep = (x) => 25 + Math.sin(x * 0.03) * 3 + (h(x >> 3, 1, 760) - 0.5) * 2, sup = (x) => 152 + Math.sin(x * 0.05) * 1.4;
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const r = rep(x), d = y - r, b = h_lad(x + (d > 0 ? 5 : 0), y + (d > 0 ? 2 : 0), 16, 8, d > 0 ? 761 : 765, 0.6); let v = 0.06 + b * 0.92 + Math.sin(x * 0.02 + 1) * 0.06 + (h(x >> 4, y >> 3, 762) - 0.5) * 0.09;
      if (d >= 0 && d < 5) { R.pset(x, y, h_tono(H_AR, 0.62 - (d < 1 ? 0.2 : 0) + (h(x, y, 763) - 0.5) * 0.1, x, y)); continue; } if (d >= 5 && d < 13) v -= (1 - (d - 5) / 8) * 0.3; v -= Math.max(0, x - 226) * 0.0016;
      const zan = Math.min(x - 84 + (y - 60) * 0.12, 236 + (y - 60) * 0.12 - x); if (y > 36 && zan > 0) v -= 0.1 + h_lim(1 - zan / 10) * (x < 160 ? 0.24 : 0.02);   // el rehundido donde está el marco
      R.pset(x, y, b < 0 ? h_tono(H_AR, (d > 5 && d < 11 ? 0.06 : 0.26) - (zan > 0 && y > 36 ? 0.1 : 0) + (h(x, y, 764) - 0.5) * 0.16, x, y) : h_tono(H_AD, h_lim(v, 0.02, 0.96), x, y, 0.7)); }
    for (let y = 37; y < 156; y++) { const xa = h_ri(84 - (y - 60) * 0.12), xb = h_ri(236 + (y - 60) * 0.12); R.pset(xa - 1, y, H_AD[8]); R.pset(xa, y, H_AD[1]); R.pset(xb, y, H_AD[7]); R.pset(xb + 1, y, H_AD[8]); } for (let x = 86; x < 235; x++) { R.pset(x, 36, H_AD[8]); for (let j = 0; j < 4; j++) h_osc(R, x, 37 + j, 0.5 - j * 0.1); }
    h_suelo(R, sup, { k: 5, piedras: 18 });
    // el camino de tablas que entra en la boca
    for (let k = 0; k < 5; k++) { const y = 159 + k * 4, m = 40 + k * 5; for (let j = 0; j < 3; j++) for (let x = 160 - m; x <= 160 + m; x++) R.pset(x, y + j, h_tono(H_MA, 0.6 - j * 0.14 - (k % 2) * 0.05 + (h(x >> 3, y + j, 766) - 0.5) * 0.18 - (Math.abs(x - 160) === m ? 0.3 : 0), x, y + j, 0.5)); for (let x = 160 - m; x <= 160 + m; x++) h_osc(R, x, y + 3, 0.45); }
    // lo oscuro de dentro: las paredes de ladrillo en perspectiva hasta el fondo (160, 138)
    for (let y = techo; y <= 158; y++) for (let x = x0; x <= x1; x++) { const s = Math.max(Math.abs(x - 160) / 49, y < 138 ? (138 - y) / 22 : (y - 138) / 20), z = 1 / Math.max(0.12, s), pared = Math.abs(x - 160) / 49 >= s - 0.001; const b = pared ? h_lad(z * 46, (y - 138) / s + 90, 14, 7, 767) : h_lad((x - 160) / s + 300, z * 46, 14, 7, 768), v = (s - 0.2) * 0.62 + (b < 0 ? -0.08 : (b - 0.5) * 0.34 * s); R.pset(x, y, y > 138 && !pared ? h_tono(H_AR, v * 0.62, x, y) : h_tono(H_AD, h_lim(v * 0.8, 0, 0.6), x, y, 0.7)); }
    for (const s of [0.34, 0.52, 0.74]) { const a = h_ri(49 * s), y0 = h_ri(138 - 22 * s), y1 = h_ri(138 + 20 * s), g = Math.max(1, h_ri(4 * s)); for (let q = 0; q <= g; q++) { for (let y = y0; y <= y1; y++) { R.pset(160 - a + q, y, z_mez(H_MA[q ? 5 : 1], H_HO[0], 0.92 - s)); R.pset(160 + a - q, y, z_mez(H_MA[q ? 3 : 1], H_HO[0], 0.92 - s)); } for (let x = 160 - a; x <= 160 + a; x++) R.pset(x, y0 + q, z_mez(H_MA[q ? 5 : 1], H_HO[0], 0.9 - s)); } }
    // a la izquierda: cestas, el pico y la pala apoyados; a la derecha: la pila de tablas, el cajón y el cántaro
    for (const [a, b, c, d] of [[30, 158, 42, 92], [78, 160, 70, 100]]) { for (let i = 0; i < 4; i++) h_osc(R, a + 4 + i, b, 0.4); for (let i = -1; i <= 1; i++) R.linea(a + i, b, c + i, d, i < 0 ? H_MA[6] : i ? H_MA[0] : H_MA[4]); }
    for (let i = -9; i <= 9; i++) { const y = 92 + Math.abs(i) * 0.5 - 2; R.rect(42 + i, h_ri(y), 42 + i, h_ri(y) + 2, hex('#5a626a')); R.pset(42 + i, h_ri(y), hex('#a8b2b8')); R.pset(42 + i, h_ri(y) + 3, H_MA[0]); }
    for (let j = 0; j < 13; j++) { const m = 5 - (j < 3 ? (3 - j) * 0.6 : 0); for (let i = -m; i <= m; i++) R.pset(h_ri(69 + i + j * 0.14), 90 + j, Math.abs(i) > m - 1 ? hex('#3c434a') : i < 0 ? hex('#9aa4aa') : hex('#6c767e')); }
    h_cesta(R, 22, 168, 24, 14, 1); h_cesta(R, 50, 172, 20, 12, 2);
    for (let k = 0; k < 6; k++) { const y = 166 - k * 5, d = [0, 4, -3, 2, 6, -2][k]; for (let x = 246; x < 306; x++) if (!k) h_osc(R, x + 2, y + 4, 0.45); h_tabla(R, 246 + d, y - 1, 304 + d, y + 3, k, (k % 3) * 0.05); }
    for (let k = 0; k < 3; k++) for (let i = 0; i < 4; i++) R.linea(290 + k * 7 + i, 150, 300 + k * 6 + i, 66 + k * 7, i === 0 || i === 3 ? H_MA[1] : H_MA[4 + ((k + i) % 3)]);
    // la cuerda enrollada en una estaca de la pared y el cordel de plomada
    R.rect(66, 62, 74, 63, H_MA[2]); for (let a = 0; a < 6.3; a += 0.08) for (const r of [7, 8, 9]) R.pset(h_ri(70 + Math.cos(a) * r * 0.72), h_ri(72 + Math.sin(a) * r), r === 8 ? hex('#d8b878') : (h_ri(a * 9) % 2 ? hex('#a8854a') : hex('#7a5c30')));
  });
  // los ladrillos sueltos sobre el techo (y 61–114): con o.arena se van soltando, del centro a las orillas, y queda el vacío por el que cae la arena
  const v = h_techoBC(u), CAEN = []; for (let y = 61; y < techo + 20; y++) for (let x = x0; x <= x1; x++) { const f = (x - x0) / (x1 - x0), sag = v * f * h_lim((y - 58) / 50), fila = techo - 2 + v * f; if (y >= fila) continue; const q = y - sag, fy = Math.floor((q - 61) / 9), cx = Math.floor((x - x0 + (fy & 1 ? 8 : 0)) / 17), en = q - 61 - fy * 9, ex = x - x0 + (fy & 1 ? 8 : 0) - cx * 17;
    const lado = Math.abs((cx * 17 + 8 - (fy & 1 ? 8 : 0)) / (x1 - x0) - 0.5) * 2, suelta = 0.36 + lado * lado * 0.42 + h(cx, fy, 769) * 0.12 - fy * 0.018;
    if (u > suelta) { if (en < 1 && ex < 1 && u < suelta + 0.09) CAEN.push([x + 8, q + 8 + ((u - suelta) / 0.09) ** 2 * 60]); const b = h_lad(x, y, 16, 8, 770); R.pset(x, y, h_tono(H_AD, 0.07 + (b < 0 ? 0 : b * 0.15) - (y < 66 ? 0.06 : 0), x, y)); continue; }
    const s = y < 66 ? 0.2 : 0, junta = en < 1.6 || ex < 2; let c = junta ? h_tono(H_AR, 0.5 - s * 1.2 + (h(x, h_ri(q), 773) - 0.5) * 0.2, x, y) : h_tono(H_AD, h_lim(0.44 + (h(cx, fy, 772) - 0.5) * 0.26 + (en < 3 ? 0.13 : en > 8 ? -0.18 : 0) + (ex < 3 ? 0.05 : ex > 15.5 ? -0.1 : 0) + (h(x, h_ri(q), 771) - 0.5) * 0.12 + (h(x >> 1, h_ri(q), 768) > 0.965 ? 0.16 : 0) - s, 0.02, 1), x, y, 0.6); R.pset(x, y, c); }
  for (const [x, y] of CAEN) if (y < 150) h_ladrillo(R, x, y, { w: 15, a: 7, k: x });
  // la tabla del techo, que se comba y se vence por la derecha; tiembla antes de soltarse
  { const tm = u > 0.05 && u < 0.5 ? Math.sin(t * 34) * 0.7 * (u + 0.3) : 0; for (let x = x0; x <= x1; x++) { const f = (x - x0) / (x1 - x0), y = h_ri(techo - 3 + v * f + Math.sin(f * Math.PI) * 1.6 + tm); for (let j = 0; j < 6; j++) R.pset(x, y + j, j === 0 || j === 5 ? H_MA[0] : h_tono(H_MA, 0.82 - j * 0.12 + (h(x >> 3, j, 774) - 0.5) * 0.2, x, y + j, 0.5)); for (let j = 6; j < 10; j++) h_osc(R, x, y + j, 0.5 - (j - 6) * 0.1); } }
  // el farol del fondo y el de fuera
  if (u < 0.6) { h_alumbra(R, 141, 135, 30, 1.3 * h_llama(t, 1), [1.5, 0.9, 0.36], (x, y) => y > techo + 3 + v * (x - x0) / (x1 - x0) && x > x0 && x < x1); R.rect(140, 130, 142, 131, hex('#6a7078')); R.rect(140, 132, 142, 135, C.fuegoL); R.pset(141, 133, hex('#fff8dc')); R.pset(141, 129, H_MA[0]); }
  // dos ratones que cruzan por dentro, y las motas de polvo en la luz
  { const c = (t * 0.23) % 1; if (c < 0.3 && u < 0.3) { const x = h_ri(118 + c / 0.3 * 84), y = 154; R.rect(x - 2, y - 2, x + 2, y, hex('#5a4a42')); R.pset(x + 3, y - 1, hex('#8a7468')); R.pset(x + 1, y - 3, hex('#8a7468')); for (let i = 3; i < 8; i++) R.pset(x - i, y + h_ri(Math.sin(i + t * 14) * 0.8), hex('#8a6a60')); } }
  // EL MARCO, por delante de la tabla
  h_tabla(R, 100, 58, 110, 158, 1, 0.02); h_tabla(R, 210, 58, 220, 158, 2, -0.08); h_tabla(R, 92, 50, 228, 60, 3, 0.05); for (let x = 111; x < 210; x++) { h_osc(R, x, 61, 0.5); h_osc(R, x, 62, 0.3); } for (let y = 62; y < 158; y++) { h_osc(R, 111, y, 0.4); h_osc(R, 112, y, 0.2); }
  R.linea(110, 72, 122, 60, H_MA[0]); R.linea(110, 73, 123, 60, H_MA[5]); R.linea(110, 74, 124, 60, H_MA[4]); R.linea(110, 75, 125, 60, H_MA[0]); R.linea(210, 72, 198, 60, H_MA[0]); R.linea(210, 73, 197, 60, H_MA[4]); R.linea(210, 74, 196, 60, H_MA[3]); R.linea(210, 75, 195, 60, H_MA[0]);
  { R.rect(92, 74, 99, 75, H_MA[1]); const f = h_farol(R, 94 + Math.sin(t * 1.1) * 0.6, 75, t, 2); h_alumbra(R, f[0], f[1], 34, 0.4 * h_llama(t, 2)); }
  // la arena: unos granos siempre; con o.arena, un hilito, un chorro y la cortina
  h_chorroBC(R, t, u, 0);
  { const c = ((t * 14) % 480) - 80; for (let y = 0; y < 50; y++) for (let x = Math.max(0, h_ri(c - 40 + y * 0.4)); x < Math.min(320, c + 40 + y * 0.4); x++) if (z_bay(x, y) < 0.8) h_osc(R, x, y, 0.1); }
  h_hilito(R, 262, 30, 146 - 20, t, 0.4, 1, 6); h_hilito(R, 24, 30, 150, t + 1, 0.45, 1, 7); h_mata(R, 48, 26, t, 1, 1); h_mata(R, 206, 24, t, 2, 1.1); h_mata(R, 6, 174, t, 3, 1.1); h_mata(R, 312, 177, t, 4, 1.1);
  const cima = h_ri(h_cimaBC(u)); return { suelo: 158, libre: [116, 204], boca: [x0, techo, x1, 158], techo: h_ri(techo + 3 + v * 0.5), marco: [100, 50, 220, 158], cima, sombrero: [160, Math.min(cima, 156)] };
}

// h_chorroBC: la arena que cae del techo de la boca; cerca 0: por detrás de quien está debajo; 1: por delante
const h_chorroBC = (R, t, u, cerca) => { const y0 = (x) => h_ri(H_BC.techo + 3 + h_techoBC(u) * (x - H_BC.x0) / (H_BC.x1 - H_BC.x0)), fin = h_cimaBC(u) + 4;
  if (!cerca) for (let k = 0; k < 5; k++) { const f = (t * 0.9 + k / 5) % 1, x = 126 + k * 17; R.pset(x, h_ri(lerp(118, 156, f * f)), H_AR[5]); }
  if (u <= 0) return; const w = u < 0.32 ? 1 + u * 8 : lerp(4, 40, h_tr(u, 0.32, 0.62)) * (1 - h_tr(u, 0.9, 1) * 0.92), cx = 176 - h_tr(u, 0.3, 0.7) * 12;
  for (let x = h_ri(cx - w / 2); x <= cx + w / 2; x++) { if (cerca && h(x, 1, 775) > 0.5) continue; const orilla = 1 - Math.abs(x - cx) / (w / 2 + 0.6); for (let y = y0(x); y <= fin; y++) { const q = h(x, Math.floor((y - t * 130) / 2), 776); if (q < 0.5 + orilla * 0.5) R.pset(x, y, H_AR[q < 0.2 ? 7 : q < 0.5 ? 6 : q < 0.8 ? 5 : 4]); } } };

// h_montonBC: el montón que llena la boca y se derrama por fuera, con sus ladrillos caídos, el polvo y, encima, el sombrero
const h_montonBC = (R, t, u, som) => { if (u < 0.1) return; const cima = h_cimaBC(u), m = h_tr(u, 0.12, 0.94), an = lerp(14, 78, Math.pow(m, 0.7)), pie = 160 + m * 7;
  for (let x = h_ri(160 - an - 4); x <= 160 + an + 4; x++) { const f = Math.abs(x - 160) / an, y0 = cima + (pie - cima) * (1 - Math.cos(Math.min(1, f) * Math.PI)) / 2 * 1.02 + (h(x >> 1, 1, 777) - 0.5) * 1.2; for (let y = h_ri(y0); y <= pie + Math.sin(x * 0.3) * 0.8; y++) { const l = 0.72 - (x - 160) / an * 0.2 - (y - y0) * 0.0035 + Math.sin(x * 0.22 + y * 0.3) * 0.03 + (h(x, y, 778) - 0.5) * 0.12 + (y - y0 < 1.5 ? 0.12 : 0), g = Math.floor(y - t * 26 * (u < 1 ? 1 : 0.25)), co = h(x, g, 779) > 0.95 ? 0.16 : 0; R.pset(x, y, h_tono(H_AR, l + co, x, y)); } if (f < 1) { h_osc(R, x + 3, pie + 1, 0.35); } }
  for (const [x, f, w, d] of [[118, 0.55, 14, 0.1], [196, 0.45, 15, -0.02], [140, 0.72, 12, 0], [216, 0.66, 13, 0.05], [172, 0.8, 13, 0.02]]) if (m > f) { const y = cima + (pie - cima) * (1 - Math.cos(Math.min(1, Math.abs(x - 160) / an) * Math.PI)) / 2 + 9; h_ladrillo(R, x, y, { w, a: 6, luz: d, k: x }); for (let i = -w / 2 - 1; i <= w / 2 + 3; i++) { R.pset(h_ri(x + i), h_ri(y) + 1, H_AR[4]); R.pset(h_ri(x + i), h_ri(y), h(i, x, 780) > 0.5 ? H_AR[5] : R.pget(h_ri(x + i), h_ri(y))); } }
  // el polvo que levanta
  const pol = Math.min(h_tr(u, 0.3, 0.5), 1 - h_tr(u, 0.985, 1) * 0.65); for (let k = 0; k < 18; k++) { const f = (t * 0.7 + k / 18) % 1, a = h(k, 1, 781) * 2 - 1, x = 160 + a * (an + f * 26), y = pie - 3 - f * 26 - h(k, 2, 781) * 8, r = 3 + f * 8; for (let j = -h_ri(r * 0.7); j <= r * 0.7; j++) for (let i = -h_ri(r); i <= r; i++) if (Math.hypot(i, j * 1.4) < r && z_bay(h_ri(x) + i, h_ri(y) + j) < (1 - f) * 0.62 * pol) h_cla(R, x + i, y + j, H_AR[6], 0.5); }
  if (som && u > 0.84) { const c = h_tr(u, 0.84, 1), y = cima + 1 - (1 - h_sua(c)) * 26, g = Math.sin(t * 7) * (1 - c) * 4; h_sombrero(R, 160 + g, y, c >= 1 ? Math.sin(t * 2.2) * 0.6 : g * 0.5); } };

// h_sombrero: EL SOMBRERO DE EXPLORADOR de Atom, 19 × 8 px, con su cinta: (x, y), el centro del ala; inc: cuánto se ladea. Exportado: es el mismo que lleva puesto antes del derrumbe
export const h_sombrero = (R, x, y, inc = 0) => { const P = h_ram('#5a4326', '#a07c44', '#cda864', '#eccf90'); for (let i = -9; i <= 9; i++) { const yy = h_ri(y + Math.abs(i) * 0.1 - inc * i * 0.16); R.pset(h_ri(x) + i, yy - 1, H_MA[0]); R.pset(h_ri(x) + i, yy, Math.abs(i) === 9 ? H_MA[0] : i < 2 ? P[3] : P[2]); R.pset(h_ri(x) + i, yy + 1, Math.abs(i) > 7 ? H_MA[0] : P[1]); R.pset(h_ri(x) + i, yy + 2, Math.abs(i) > 7 ? R.pget(h_ri(x) + i, yy + 2) : H_MA[0]); }
  for (let j = 1; j <= 7; j++) { const m = j > 5 ? 4 - (j - 5) : 5; for (let i = -m - 1; i <= m + 1; i++) { const yy = h_ri(y - j - inc * i * 0.16); R.pset(h_ri(x) + i, yy, Math.abs(i) > m || j === 7 ? H_MA[0] : j < 3 ? C.rojoE : i < -1 ? P[3] : i < 2 ? P[2] : P[1]); } } };

const H_TU = { y0: 98, y1: 130, hx0: 222, hx1: 238, fin: 262 };

const h_TU_TABLAS = [[30, 74], [92, 136], [154, 196]];   // las tablas del techo ya puestas (x0–x1)

// h_bolsaTU: ¿está (x, y) en la bolsa de arena de encima del agujero? (sigue el canto de los ladrillos)
const h_bolsaTU = (x, y) => { if (y < 6 || y > 89 || x < 180 || x > 282) return false; const f = Math.floor(y / 9), a = Math.floor((x + (f & 1 ? 9 : 0)) / 18) * 18 + (f & 1 ? 0 : 9), b = f * 9 + 5; return Math.abs((a - 231 + Math.sin(b * 0.11) * 12) / (30 + Math.sin(b * 0.09 + 1) * 15)) ** 2.4 + ((b - 48) / 47) ** 4 + (h(a, b, 789) - 0.5) * 0.5 < 1; };

// h_cimaTU(u): la cima del montón de arena bajo el agujero
const h_cimaTU = (u) => lerp(131, 109, Math.pow(h_tr(u, 0.12, 1), 0.75));

function h_tunelGeneral(R, t, o) {
  const u = o.arena ?? 0, { y0, y1, hx0, hx1, fin } = H_TU, ladX = (y) => (86 - y) * 1.02 + Math.sin(y * 0.3) * 1.4 + (h(y >> 2, 1, 790) - 0.5) * 3;   // la ladera, arriba a la izquierda
  h_capa(R, 'tunel', () => {
    h_cielo(R, 'dia', 92);
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const e = x - ladX(y); if (y < 86 && e < 0) continue;
      const roca = 160 + Math.sin(x * 0.035) * 3 + Math.sin(x * 0.13) * 1.4;
      let c; if (y > roca) { const v = 0.32 + Math.sin(y * 0.9 + Math.sin(x * 0.03) * 3) * 0.1 + (h(x >> 2, y >> 1, 791) - 0.5) * 0.2 - (y - roca < 2 ? -0.26 : 0) - (Math.abs(((x + (y >> 3) * 17) % 46) - 6 - Math.sin(y * 0.5) * 2) < 0.8 ? 0.2 : 0); c = z_mez(h_tono(H_PI, v, x, y), H_AD[3], 0.45); }
      else if (h_bolsaTU(x, y)) { const v = 0.56 + Math.sin(y * 0.62 + Math.sin(x * 0.07) * 2.4) * 0.08 + (h(x, y, 792) - 0.5) * 0.16 - (h(x >> 1, y >> 1, 788) > 0.95 ? 0.24 : 0) - (y < 12 ? 0.06 : 0); c = h_tono(H_AR, v, x, y); }
      else { // hiladas de 17 × 8 sobre su cama de arena
        const f = Math.floor(y / 9), en = y - f * 9, b = en > 6.5 ? -1 : h_lad(x + (f * 5) % 11, y - f * 1, 18, 8, 793, 0.7); if (b < 0) c = h_tono(H_AR, 0.36 + (h(x, y, 794) - 0.5) * 0.26 + (en > 7.5 ? 0.1 : 0), x, y); else c = h_tono(H_AD, h_lim(0.02 + b * 0.76 + Math.sin(x * 0.03 + y * 0.02) * 0.05, 0.03, 0.9), x, y, 0.6); }
      if (e < 9 && y < 90) c = z_mez(c, H_AD[8], h_lim(1 - e / 9) * 0.5); if (e < 1.4) c = H_AD[9];
      R.pset(x, y, c); }
    // lo que hay metido entre las hiladas: tres pedazos de piedra blanca, una estaca vieja, una vasija rota y raíces
    for (const [x, y, w, a, k] of [[156, 70, 11, 6, 1], [42, 150, 13, 6, 2], [294, 98, 12, 8, 3], [172, 24, 9, 5, 4], [226, 150, 10, 5, 5]]) h_piedra(R, x, y, w, a, k);
    // la madriguera del zorrito del desierto, que da a la ladera, con su cama de hierba
    for (let y = 34; y < 72; y++) for (let x = 34; x < 98; x++) { const g = 47 + Math.sin((x - 34) * 0.13) * 3, r = ((x - 74) / 16) ** 2 + ((y - 56) / 9.5) ** 2 + Math.sin(x * 0.7) * 0.05, en = r < 1 || (x < 64 && Math.abs(y - g) < 4.6 + Math.sin(x * 0.9) * 0.8); if (!en) { if (r < 1.2 && y > 56) R.pset(x, y, H_AR[4]); continue; } R.pset(x, y, h_tono(H_AD, 0.2 + (y - 46) * 0.008 + (h(x, y, 787) - 0.5) * 0.14 + (x < 48 ? (48 - x) * 0.02 : 0), x, y)); }
    for (let k = 0; k < 40; k++) { const x = 61 + h(k, 1, 785) * 26, y = 63 + h(k, 2, 785) * 2; R.linea(x, y, x + (h(k, 3, 785) - 0.5) * 7, y - 1, [hex('#8a7438'), hex('#b89c50'), hex('#6a5828')][k % 3]); }
    for (let i = 0; i < 26; i++) R.rect(270 + i, h_ri(152 - i * 0.22), 270 + i, h_ri(154 - i * 0.22), i === 0 || i === 25 ? H_MA[0] : H_MA[4 + (i % 3 === 0 ? 1 : 0)]);
    for (let a = 0.3; a < 5; a += 0.06) for (const r of [5, 6]) R.pset(h_ri(104 + Math.cos(a) * r), h_ri(152 + Math.sin(a) * r * 0.8), r === 6 ? hex('#c8744a') : hex('#8a4428'));
    // EL TUBO: la pared del fondo, el suelo, el techo y la cara de ladrillo donde pican
    for (let y = y0; y <= y1; y++) for (let x = 0; x <= fin; x++) { const b = h_lad(x, y + 3, 15, 7, 796, 0.6), borde = Math.min(y - y0, fin - x); let v = 0.2 + (b < 0 ? -0.09 : (b - 0.5) * 0.34) - (borde < 5 ? (5 - borde) * 0.03 : 0) - (y > 124 ? 0.05 : 0); R.pset(x, y, h_tono(H_AD, h_lim(v, 0, 0.6), x, y, 0.7)); }
    for (let x = 0; x <= fin; x++) for (let y = 127; y <= y1; y++) R.pset(x, y, h_tono(H_AR, 0.24 + (y - 127) * 0.07 + (h(x, y, 797) - 0.5) * 0.16, x, y));
    // la cara del fondo: los ladrillos a medio sacar, en dientes
    for (let y = y0; y <= y1; y++) { const d = h_ri(h(Math.floor((y - y0) / 8), 1, 798) * 10); for (let x = fin - 2 - d; x <= fin; x++) { const b = h_lad(x + (Math.floor((y - y0) / 8) % 2) * 6, y - y0, 14, 8, 799); R.pset(x, y, x === fin - 2 - d ? H_AD[7] : b < 0 ? H_AR[2] : h_tono(H_AD, 0.12 + b * 0.6, x, y)); } }
    // los puntales de atrás y las tablas del techo
    for (const [a, b] of h_TU_TABLAS) { h_tabla(R, a, y0, b, y0 + 3, a, 0.02); for (const x of [a + 4, b - 6]) { h_tabla(R, x, y0 + 4, x + 3, 128, x, -0.14); } for (let x = a; x <= b; x++) h_osc(R, x, y0 + 4, 0.5); }
    for (let x = 0; x <= fin; x++) { R.pset(x, y0 - 1, x > hx0 - 2 && x < hx1 + 2 ? R.pget(x, y0 - 1) : H_AD[1]); R.pset(x, y1 + 1, H_AR[5]); R.pset(x, y1 + 2, H_AD[7]); R.pset(x, y1 + 3, H_AD[1]); }
    // la penumbra: la piedra se apaga hacia la derecha y hacia el fondo
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) if (x > ladX(y) + 2 || y > 86) { const d = Math.max(0, Math.hypot((x - 170) / 190, (y - 112) / 100) - 0.35); h_osc(R, x, y, h_lim(0.12 + d * 0.5, 0, 0.55)); }
  });
  const cielo = (x, y) => x < ladX(y) - 1; for (const [x, y, w, v, k] of [[10, 60, 34, 2.2, 3], [70, 34, 30, 1.5, 1], [30, 26, 18, 0.9, 6]]) h_nube(R, ((x + t * v + 30) % 130) - 30, y, w, k, 'dia', cielo);
  h_milano(R, t, 26, 44, 9, 4, 1); h_mata(R, 24, 63, t, 1, 0.9); h_mata(R, 62, 26, t, 2, 0.8); h_granos(R, [[70, 16, 40, -26], [36, 50, 84, -34]], t);
  // la luz del día que entra por la izquierda, con sus motas
  for (let y = 99; y <= 126; y++) for (let x = 0; x < 92; x++) { const d = 1 - x / 92 - Math.abs(y - 108 - x * 0.12) / 26; if (d > 0 && z_bay(x, y) < d * 1.5) h_cla(R, x, y, hex('#f4dca0'), 0.28); }
  for (let k = 0; k < 22; k++) { const x = (h(k, 1, 800) * 84 + t * 2.4) % 84, y = 102 + h(k, 2, 800) * 22 + Math.sin(t * 0.9 + k) * 2; if (Math.sin(t * 2 + k * 2.2) > -0.2) R.pset(h_ri(x), h_ri(y), C.arenaL); }
  // el ladrillo de arriba (x 222–238): en su sitio; al quitarlo, la arena
  if (u <= 0) { for (let y = 89; y <= 97; y++) for (let x = hx0; x <= hx1; x++) { const b = x === hx0 || x === hx1 || y === 89 || y === 97; R.pset(x, y, b ? H_AD[0] : h_tono(H_AD, 0.66 - (y - 90) * 0.03 + (h(x, y, 801) - 0.5) * 0.14, x, y)); } if ((t * 0.8) % 1 < 0.6) { const f = ((t * 0.8) % 1) / 0.6; R.pset(hx0, h_ri(98 + f * f * 30), H_AR[6]); R.pset(hx1, h_ri(98 + (f * f) * 24), H_AR[5]); } }
  // más hilitos por el techo sin tablas, los faroles, el ratón y la cesta que va y viene tirada de su cuerda
  h_hilito(R, 78, 98, 129, t, 0.4, 1, 1); h_hilito(R, 139, 98, 129, t + 1, 0.5, 1, 2);
  if (o.cesta !== false) { const c = (t * 0.09 + 0.2) % 1, x = c < 0.5 ? lerp(126, 22, h_sua(c * 2)) : lerp(22, 126, h_sua(c * 2 - 1)); R.linea(0, 125, x - 6, 125, hex('#b8965a')); h_cesta(R, x, 129, 13, 6, 1); if (c < 0.5) for (const [i, j] of [[-3, -7], [3, -7], [0, -10]]) h_ladrillo(R, x + i, 129 + j + 1, { w: 6, a: 3, k: i + 4 }); }
  const LU = []; for (const [x, k] of [[86, 1], [148, 2], [204, 3]]) { R.rect(x - 1, 98, x + 1, 99, H_MA[0]); LU.push(h_farol(R, x + Math.sin(t * 1.3 + k) * 0.5, 99, t, k)); }
  h_alumbraTodas(R, LU.map(([x, y], i) => [x, y, i === 2 ? 64 : 50, (i === 2 ? 0.8 : 0.74) * h_llama(t, i + 1)]), [1, 0.8, 0.5], (a, b) => (b >= 97 && b <= 130 && a <= fin ? 1 : b < 97 && Math.abs(a - 230) < 34 ? 0.3 : 0.24));
  // la arena, ya encima de la luz de los faroles para que no se queme
  if (u > 0) {
    // el vacío que va quedando en la bolsa y los regueros que bajan hacia el agujero
    const baja = 4 + h_sua(h_tr(u, 0.12, 1)) * 46; for (let y = 6; y <= 97; y++) for (let x = 182; x <= 280; x++) { const d = Math.abs(x - 230), ci = baja + 16 * Math.exp(-d * d / 420) + Math.sin(x * 0.3) * 0.8; if (y > 88 ? x < hx0 || x > hx1 : !h_bolsaTU(x, y)) continue;
      if (y < ci) { const b = h_lad(x, y, 18, 9, 786), so = h_bolsaTU(x, y - 5) ? 0 : 0.07; R.pset(x, y, y > ci - 1.2 ? H_AR[5] : h_tono(H_AD, 0.2 - so + (b < 0 ? -0.06 : (b - 0.5) * 0.14), x, y)); continue; }
      const m = y > 60 ? lerp(34, 8, h_lim((y - 60) / 30)) : 34 + (60 - y) * 0.3; if (d > m) continue; const co = h_ri((x - 230) / m * 24), q = h(co, Math.floor((y - t * (34 + h(co, 2, 803) * 26)) / 4 + h(co, 1, 803) * 9), 803); if (q > 0.66) R.pset(x, y, H_AR[q > 0.93 ? 5 : q > 0.78 ? 4 : 2]); }
    for (let y = 89; y <= 97; y++) { R.pset(hx0 - 1, y, H_AD[0]); R.pset(hx1 + 1, y, H_AD[0]); }
    h_montonTU(R, t, u);
    const w = lerp(3, 15, h_tr(u, 0, 0.35)); for (let x = h_ri(230 - w / 2); x <= 230 + w / 2; x++) for (let y = 97; y <= h_cimaTU(u) + 3; y++) { const q = h(x, Math.floor((y - t * 120) / 2), 804), e = 1 - Math.abs(x - 230) / (w / 2 + 0.5); if (q < 0.5 + e * 0.5) R.pset(x, y, H_AR[q < 0.22 ? 7 : q < 0.55 ? 6 : q < 0.8 ? 5 : 4]); }
  }
  h_zorrito(R, 75, 64, t, u > 0.05);
  return { suelo: 130, libre: [16, 212], tubo: [0, y0, fin, y1], hueco: [hx0, 89, hx1, 97], monton: [230, h_ri(h_cimaTU(u))], faroles: LU };
}

// h_montonTU: el montón de arena del túnel (centro x 230, pie en 131)
const h_montonTU = (R, t, u, delante) => { const cima = h_cimaTU(u), an = 9 + (131 - cima) * 1.05; if (cima > 130) return; for (let x = h_ri(230 - an); x <= 230 + an; x++) { if (x > H_TU.fin) break; const f = Math.abs(x - 230) / an, y0 = cima + (131 - cima) * Math.pow(f, 1.25) + (h(x >> 1, 2, 805) - 0.5); for (let y = h_ri(delante ? Math.max(y0, 127) : y0); y <= 131; y++) R.pset(x, y, h_tono(H_AR, 0.7 - (y - y0) * 0.008 + (y - y0 < 1.4 ? 0.14 : 0) - (x - 230) / an * 0.1 + (h(x, Math.floor(y - t * 22), 806) - 0.5) * 0.24, x, y)); } };

// h_zorrito: el zorrito del desierto hecho un ovillo en su madriguera (22 × 12 px): respira, mueve las orejas y, con ruido, levanta la cabeza
const h_zorrito = (R, x, y, t, alerta) => { const P = { k: H_MA[0], a: hex('#e0b070'), A: hex('#f4d49c'), s: hex('#b07e48'), w: hex('#fff2dc'), r: hex('#e89a80') }, G = alerta ? ['.k...k..............', 'kak.kak.............', 'karkrak.............', 'kaaaaak...kkkkkk....', 'kakakak.kkaaaaaakk..', 'kawwwakkaaAAAAaaaak.', '.kkwkkaaaaaaaaaassk.', '..kkaaaaaaaaaaasskkk', '.kwwaaaakkkaaaassAwk', '.kkkkkkkk.kkkkkkkkk.'] : ['....................', '.........kkkkkk.....', '.k..k..kkaaaaaakk...', 'kakkakkaaAAAAaaaak..', 'karraaaaaaaaaaaassk.', 'kaaaakaaaaaaaaaassk.', 'kkkaaakaaaaaaasskkk.', 'kwwaakAAaaaasskAAwk.', '.kkkkkkkkkkkkkkkkk..']; const n = G.length, r = !alerta && Math.sin(t * 1.8) > 0.3 ? 1 : 0; R.dibujo(G, h_ri(x - 10), h_ri(y - n + 1), 1, P); if (r) for (let i = 9; i < 15; i++) R.pset(h_ri(x - 10) + i, h_ri(y - n + 1), P.s); if (Math.sin(t * 5.3) > 0.9) R.pset(h_ri(x - 10) + (alerta ? 5 : 4), h_ri(y - n + 1) + (alerta ? 0 : 2), P.a); };

// h_puntalesTU: los puntales de delante del túnel, que pasan por delante de la gente
const h_puntalesTU = (R) => { for (const x of [18, 58]) { h_tabla(R, x, 98, x + 3, 130, x, 0.02); for (let y = 98; y < 131; y++) h_osc(R, x + 4, y, 0.3); } };

// el túnel de frente: el punto de fuga (160, 88); un punto de escala s (0,28 en la boca del día, 1 en el borde de cerca) tiene la pared en 160 ± 52 s, el techo en 88 − 28 s y el suelo en 88 + 48 s
const H_TC = { x: 160, y: 88, w: 52, a: 28, b: 48, s0: 0.28 };

const h_TCs = (suelo) => (suelo - H_TC.y) / H_TC.b;

const H_TCT = [0.37, 0.47, 0.6, 0.76, 0.95];   // dónde van las cinco tablas

function h_tunelCerca(R, t, o) {
  const n = o.tablas ?? 3, { x: X, y: Y, w: W, a: A, b: B, s0 } = H_TC;
  h_capa(R, 'tunelCerca', () => {
    const boca = (x, y) => Math.max(Math.abs(x - X) / W, y < Y ? (Y - y) / A : (y - Y) / B);
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
      const irr = (h(Math.floor(x / 11), Math.floor(y / 8), 810) - 0.5) * 0.13, s = boca(x, y);
      if (s < s0) { R.pset(x, y, y < Y + 3 ? h_tono(H_CIELOS.dia, 0.55 + (y - Y) * 0.02, x, y) : h_tono(H_AR, 0.86, x, y)); continue; }
      if (s < 1 + irr) { // el pasillo: paredes, techo y suelo, con los ladrillos que se alejan
        const z = 1 / s, pared = Math.abs(x - X) / W >= s - 0.002, dia = Math.pow(h_lim((0.56 - s) / 0.28), 1.6) * 0.5, cer = Math.pow(h_lim(s), 2.2) * 0.34; let v;
        if (pared) { const b = h_lad(z * 52 + (x < X ? 0 : 200), (y - Y) / s + 140, 17, 8, 811, 0.6); v = 0.1 + dia + cer + (b < 0 ? -0.09 : (b - 0.5) * 0.42) * (0.4 + s * 0.7) - (x < X ? 0.03 : -0.03); }
        else if (y > Y) { v = 0.14 + dia * 1.1 + cer * 1.1 + (h(h_ri((x - X) / s * 0.8), h_ri(z * 60), 812) - 0.5) * 0.16 * s; const sr = Math.abs((x - X) / s); if (sr < 9) v -= 0.05; R.pset(x, y, h_tono(H_AR, h_lim(v, 0, 0.92), x, y)); continue; }
        else { const b = h_lad((x - X) / s + 300, z * 52, 17, 8, 813, 0.6); v = 0.03 + dia * 0.8 + cer * 0.7 + (b < 0 ? 0.04 : (b - 0.5) * 0.4) * (0.4 + s * 0.6); }
        R.pset(x, y, h_tono(H_AD, h_lim(v, 0, 0.92), x, y, 0.8)); continue; }
      // la cara de ladrillo del hueco donde estamos y su suelo
      const sy = 136 + Math.sin(x * 0.05) * 1.6; if (y > sy) { let v = h_arena(x, y, 7) - 0.24 - Math.hypot((x - 150) / 230, (y - 140) / 90) * 0.3; if (y - sy < 6 && Math.abs(x - X) > 50) v -= (6 - y + sy) * 0.04; R.pset(x, y, h(x >> 1, y, 814) > 0.93 ? h_tono(H_AD, v + 0.1, x, y) : h_tono(H_AR, v, x, y)); continue; }
      const f = Math.floor((y + 3) / 11), b = h_lad(x + (f % 3) * 4, y + 3, 25, 11, 815, 0.8), hun = h(Math.floor((x + (f & 1 ? 12 : 0)) / 25), f, 816), d = Math.hypot((x - 84) / 150, (y - 92) / 110); let v = 0.04 + b * 0.82 - d * 0.34 + (hun > 0.86 ? -0.16 : hun < 0.12 ? 0.1 : 0); if (s < 1.12 + irr) v = Math.max(v, 0.62) - (y < Y ? 0.3 : 0);
      R.pset(x, y, b < 0 ? h_tono(H_AR, 0.26 - d * 0.24 + (h(x, y, 817) - 0.5) * 0.18, x, y) : h_tono(H_AD, h_lim(v, 0.02, 0.92), x, y, 0.7));
    }
    // una viga vieja que asoma arriba, y la bolsa de arena reseca entre los ladrillos de la derecha
    h_tabla(R, 18, 24, 118, 33, 3, -0.1); for (let x = 18; x < 119; x++) for (let j = 0; j < 4; j++) h_osc(R, x, 34 + j, 0.44 - j * 0.1);
    for (let y = 52; y < 136; y++) for (let x = 246; x < 312; x++) { const f = Math.floor((y + 3) / 11), en = y + 3 - f * 11, m = [4, 7, 5, 9, 6, 11, 14, 19][Math.max(0, Math.min(7, f - 5))] + (en < 2 ? 5 : 0) + (h(y, 1, 818) - 0.5) * 2, c = 278 + [0, 5, -3, 4, -2, 3, 0, -1][Math.max(0, Math.min(7, f - 5))]; if (Math.abs(x - c) > m) continue; R.pset(x, y, h_tono(H_AR, 0.36 - (x < c - m + 2 ? 0.2 : 0) + Math.sin(y * 0.8 + x * 0.1) * 0.05 + (h(x, y, 819) - 0.5) * 0.14 - (en < 3 && Math.abs(x - c) > m - 5 ? 0.14 : 0), x, y)); }
    // el rincón de trabajo: la pila de tablas que esperan, cestas, el pico, el cántaro y el cuaderno de campo sobre un cajón
    for (let k = 0; k < 4; k++) h_tabla(R, 8 + [0, 5, 2, 7][k], 164 - k * 5, 76 + [0, 4, -3, 2][k], 168 - k * 5, k + 3, (k % 2) * 0.05); for (let x = 8; x < 80; x++) h_osc(R, x, 169, 0.5);
    h_cesta(R, 246, 166, 26, 14, 4); h_cesta(R, 226, 172, 18, 10, 5); for (const [x, y, w, a] of [[242, 150, 14, 6], [252, 152, 13, 6]]) h_ladrillo(R, x, y, { w, a, luz: -0.1, k: x });
    h_tabla(R, 280, 142, 312, 146, 4, 0.02); for (let y = 147; y < 164; y++) for (let x = 282; x < 311; x++) { const b = x === 282 || x === 310 || y === 163 || (x - 282) % 9 === 0; R.pset(x, y, b ? H_MA[1] : h_tono(H_MA, 0.46 + (h(x, y >> 2, 820) - 0.5) * 0.14, x, y)); } for (let x = 280; x < 314; x++) h_osc(R, x, 164, 0.5);
    R.rect(286, 139, 300, 141, H_MA[0]); R.rect(287, 138, 299, 140, hex('#e0d2ac')); R.linea(293, 138, 293, 140, hex('#8a7a54')); for (const x of [289, 291, 295, 297]) R.pset(x, 139, hex('#8a7a54')); R.linea(300, 137, 306, 141, hex('#c8a030'));
    for (let i = -1; i <= 1; i++) R.linea(100 + i, 160, 90 + i, 112, i < 0 ? H_MA[5] : i ? H_MA[0] : H_MA[4]); for (let i = -8; i <= 8; i++) { const y = h_ri(110 + Math.abs(i) * 0.5 + i * 0.2); R.rect(90 + i, y, 90 + i, y + 2, hex('#4a525a')); R.pset(90 + i, y, hex('#929ca4')); }
  });
  // el día al fondo: gente que pasa por delante de la boca, el palmeral lejano que se mece, y su resplandor
  R.recorte([X - h_ri(W * s0) + 1, Y - h_ri(A * s0) + 1, X + h_ri(W * s0) - 1, Y + h_ri(B * s0) - 1]);
  for (let x = 145; x < 176; x++) { R.pset(x, Y + 2, z_mez(C.verde, hex('#e0ece0'), 0.4)); R.pset(x, Y + 3, C.arenaL); } for (const x of [150, 168]) { R.rect(x, Y - 4, x, Y + 2, C.maderaS); for (const i of [-3, -2, -1, 0, 1, 2, 3]) R.pset(x + i, Y - 5 + (Math.abs(i) > 1 ? 1 : 0) + (Math.sin(t * 2 + x) > 0 && i > 1 ? 1 : 0), C.palmaS); }
  { const u = (t * 0.22) % 1, x = 140 + u * 42; h_fig(R, x, Y + 12, t, { dir: 1, anda: true, cesta: true, c: hex('#5a7aa8') }); h_fig(R, 182 - ((t * 0.17 + 0.5) % 1) * 46, Y + 11, t, { dir: -1, anda: true, c: hex('#e4d8c0') }); } R.recorte(null);
  h_alumbra(R, X, Y + 4, 46, 0.6 + Math.sin(t * 0.8) * 0.05, [1.1, 1, 0.8], (x, y) => Math.max(Math.abs(x - X) / W, y < Y ? (Y - y) / A : (y - Y) / B) >= s0); for (let y = 90; y < 134; y++) { const m = (y - Y) * 0.5; for (let x = h_ri(X - m); x <= X + m; x++) if (z_bay(x, y) < 0.62 - (y - 90) / 90) h_cla(R, x, y, hex('#fff0c8'), 0.22); }
  // LAS TABLAS puestas (o.tablas): cada una, dos puntales y la tabla del techo; la última sube hasta encajar
  for (let k = 0; k < Math.min(5, Math.ceil(n)); k++) h_marcoTC(R, H_TCT[k], h_lim(n - k), k);
  // la arena que gotea donde todavía no hay tabla, y los hilitos de la cara
  for (let k = 0; k < 5; k++) if (n - k < 1) { const s = H_TCT[k], x = h_ri(X + [-0.4, 0.5, -0.2, 0.45, -0.5][k] * W * s); h_hilito(R, x, h_ri(Y - A * s), h_ri(Y + B * s) - 1, t + k, 0.4 + (k % 2) * 0.25, 1, k); }
  h_hilito(R, 281, 54, 134, t, 0.4, 1, 7); h_hilito(R, 34, 34, 148, t + 1, 0.35, 1, 8);
  // el farol grande, colgado de la viga, que se balancea un poco; las motas y el escarabajo que cruza el suelo
  { const f = h_farolG(R, 84 + Math.sin(t * 1.2) * 1.4, 34, t), u = h_llama(t, 1); h_alumbra(R, f[0], f[1], 92, 0.72 * u); h_alumbra(R, f[0], f[1], 26, 0.5 * u); }
  for (let k = 0; k < 26; k++) { const x = X + (h(k, 1, 821) - 0.5) * 92 + Math.sin(t * 0.7 + k) * 4, y = 70 + (h(k, 2, 821) * 66 - t * 2.2 + 660) % 66; if (Math.sin(t * 1.9 + k * 2.3) > 0) h_cla(R, x, y, C.arenaL, 0.7); }
  { const x = h_ri(((t * 9 + 30) % 170) + 100), y = 176, p = Math.floor(t * 9) % 2; R.rect(x - 2, y - 2, x + 2, y, hex('#1a2028')); R.pset(x - 1, y - 2, hex('#6a8aa0')); R.pset(x + 3, y - 1, hex('#1a2028')); for (const i of [-2, 0, 2]) R.pset(x + i + (p ? 1 : 0), y + 1, hex('#1a2028')); }
  h_mata(R, 6, 137, t, 1, 0.7);
  const sueloEn = (f) => h_ri(lerp(112, 150, h_lim(f))), escala = (f) => h_lim(lerp(1, 2, h_lim(f) * 1.35), 1, 2);
  return { suelo: 150, libre: [120, 200], sueloEn, escala, boca: [X, Y], techoEn: (f) => h_ri(Y - A * Math.min(1, h_TCs(sueloEn(f)))), tablas: H_TCT.map((s) => [h_ri(X - W * s), h_ri(Y - A * s), h_ri(X + W * s), h_ri(Y + B * s)]), farol: [84, 60] };
}

// h_marcoTC: una de las tablas del túnel de frente, a la escala s: los dos puntales y la tabla del techo; u 0–1: sube de media altura hasta encajar
const h_marcoTC = (R, s, u, k) => { const { x: X, y: Y, w: W, a: A, b: B } = H_TC, x0 = h_ri(X - W * s), x1 = h_ri(X + W * s), y1 = h_ri(Y + B * s), e = h_sua(u), y0 = h_ri(lerp(Y + B * s * 0.2, Y - A * s, e)), g = Math.max(2, h_ri(7 * s)), l = s < 0.5 ? 0.12 : s > 0.9 ? 0.06 : -0.06; if (u <= 0) return;
  if (u > 0.55) { const p = h_ri(lerp(y1, y0, h_tr(u, 0.55, 1))); h_tabla(R, x0, p, x0 + g, y1, k, l); h_tabla(R, x1 - g, p, x1, y1, k + 1, l - 0.1); } h_tabla(R, x0 - (s > 0.7 ? 2 : 0), y0, x1 + (s > 0.7 ? 2 : 0), y0 + g, k + 2, l + 0.04); for (let x = x0; x <= x1; x++) for (let j = 1; j <= g * 0.7; j++) h_osc(R, x, y0 + g + j, 0.4 - j * 0.06); };

// h_farolG: el farol grande del rincón, 17 × 26 px, colgado de (x, y); devuelve el centro de su luz
const h_farolG = (R, x, y, t) => { x = h_ri(x); const K = H_MA[0], m = hex('#5a626c'), ml = hex('#a8b2b8'), ms = hex('#363c44'); R.linea(84, y, x, y + 4, K); R.linea(x - 5, y + 13, x, y + 4, m); R.linea(x + 5, y + 13, x, y + 4, m); R.rect(x - 3, y + 9, x + 3, y + 12, K); R.rect(x - 2, y + 10, x + 2, y + 12, m); R.pset(x - 1, y + 10, ml); R.rect(x - 7, y + 13, x + 7, y + 15, K); R.rect(x - 6, y + 13, x + 6, y + 14, m); R.rect(x - 6, y + 13, x - 2, y + 13, ml);
  for (let j = 16; j <= 28; j++) { const w = 5 + (j > 18 && j < 26 ? 1 : 0); R.rect(x - w - 1, y + j, x + w + 1, y + j, K); for (let i = -w; i <= w; i++) R.pset(x + i, y + j, h_tono(h_ram('#c86a20', '#f09a38', '#ffc860', '#ffe898', '#fff8dc'), 1 - Math.hypot(i / 6, (j - 24) / 9) * 0.8, x + i, y + j)); }
  const f = [0, 1, -1][Math.floor(t * 9) % 3]; R.rect(x - 1, y + 21, x + 1, y + 27, hex('#fffdf0')); R.pset(x + f, y + 19, hex('#fffdf0')); R.pset(x + f, y + 20, hex('#fffdf0')); R.linea(x - 5, y + 17, x - 5, y + 26, hex('#fff4c8')); for (const i of [-7, 7]) R.linea(x + i, y + 15, x + i, y + 29, ms); R.rect(x - 8, y + 29, x + 8, y + 32, K); R.rect(x - 7, y + 30, x + 7, y + 31, m); R.rect(x - 7, y + 30, x - 1, y + 30, ml); return [x, y + 23]; };

// h_gatea: UN PERSONAJE A GATAS, con su cabeza de siempre: R.actor no sabe agacharse. (x, suelo): el centro del cuerpo y donde apoya las manos; o.dir 1 | −1, hacia dónde va; o.anda (true): mueve
//   brazos y rodillas; o.frente: de frente, viene hacia nosotros; o.s 1–2 (1): su escala; o.tabla: lleva una tabla a la espalda (de lado, a lo largo; de frente, cruzada); o.cara: opciones de
//   la cara (sorpresa, habla…). De lado mide 30 × 21 px y de frente 20 × 21 (con s 1). Devuelve { cabeza, mano, espalda }. Exportada: la usan las escenas del túnel, de la cámara y del lodo
let h_TMP = null, h_TMP2 = null;

export function h_gatea(R, def, x, suelo, t, o = {}) {
  h_TMP ??= R.nuevo(); h_TMP2 ??= R.nuevo(); const s = o.s ?? 1, d = o.dir ?? 1, anda = o.anda !== false, fr = !!o.frente, p = { ...R.P, ...(def.pal ?? {}) }, tela = p.C ?? p.W, telaS = p.c ?? tela, pan = def.pal?.F ?? tela, panS = def.pal?.f ?? telaS, bota = p.n ?? p.L ?? H_MA[1], piel = p.S, K = H_MA[0], ph = anda ? Math.sin(t * 7) : 0, OX = 100, OY = 100;
  // la cabeza, recortada del personaje de pie
  h_TMP2.fill(0); let prev = R.usar(h_TMP2); R.actor(def, OX - 7, OY, t, { quieto: true, dir: 1, ...(o.cara ?? {}) }); R.usar(prev); const yc = OY - def.altoCuerpo, cab = []; for (let y = OY - 40; y <= yc; y++) for (let q = OX - 20; q < OX + 24; q++) { const c = h_TMP2[y * 320 + q]; if (c) cab.push([q - OX, y - yc, c]); }
  h_TMP.fill(0); prev = R.usar(h_TMP); const r = (x0, y0, x1, y1, c) => R.rect(OX + h_ri(x0), OY + h_ri(y0), OX + h_ri(x1), OY + h_ri(y1), c);
  if (fr) { const m = Math.max(0, h_ri(ph * 1.6)), n = Math.max(0, h_ri(-ph * 1.6)), M = z_mez(telaS, K, 0.28), pO = z_mez(panS, K, 0.35), piS = z_mez(piel, hex('#8a4a30'), 0.3);
    // la espalda redonda, en sombra bajo la barbilla, y las rodillas detrás de los brazos
    for (let y = -16; y <= -5; y++) { const a = y < -10 ? 8 * Math.sqrt(Math.max(0, 1 - ((y + 9) / 7.6) ** 2)) : 6.4; r(-a, y, a, y, y > -9 ? M : tela); if (y <= -9) r(a * 0.35, y, a, y, telaS); } r(-5, -5, 5, -2, H_HO[2]); for (const [q, l] of [[-1, n], [1, m]]) { r(q * 4 - 1.6, -6 - l, q * 4 + 1.6, -l, pan); r(q * 4 + 0.6, -6 - l, q * 4 + 1.6, -l, panS); r(q * 4 - 1, -7 - l, q * 4 + 1, -7 - l, pan); r(q * 4 - 1.6, -l, q * 4 + 1.6, -l, pO); }
    // los brazos: el hombro, la manga remangada, el antebrazo y la mano, con las yemas en el suelo
    for (const [q, l, c, cs] of [[-1, m, tela, telaS], [1, n, telaS, M]]) { r(q * 8 - 1, -13, q * 8 + 1, -13, c); r(q * 8 - 1.6, -12, q * 8 + 1.6, -7 - l, c); r(q * 8 + (q < 0 ? 1.6 : -1.6), -11, q * 8 + (q < 0 ? 1.6 : -1.6), -7 - l, cs); r(q * 8 - 1.6, -6 - l, q * 8 + 1.6, -6 - l, cs); r(q * 8.6 - 1, -5 - l, q * 8.6 + 1, -2 - l, piel); r(q * 8.6 + 1, -5 - l, q * 8.6 + 1, -2 - l, piS); r(q * 9 - 1.6, -1 - l, q * 9 + 1.6, -l, piel); R.pset(OX + q * 9 - (q > 0 ? 0 : 1), OY - l, piS); R.pset(OX + q * 9 + (q > 0 ? 1 : 0), OY - l, piS); } }
  else { const m = ph * 2, z = -ph * 2; r(8 + z, -8, 10 + z, -3, telaS); r(8 + z, -2, 11 + z, 0, p.s ?? piel); r(-7 - z, -8, -3 - z, 0, panS); r(-15 - z, -2, -7 - z, 0, panS); r(-17 - z, -3, -15 - z, 0, bota); for (let i = -9; i <= 10; i++) { const y0 = -13 + (i < -6 ? -6 - i : 0) + (i > 6 ? (i - 6) * 0.4 : 0); r(i, y0, i, -7, i < -3 ? pan : tela); r(i, -8, i, -7, i < -3 ? panS : telaS); } r(-7 - m, -8, -3 - m, 0, pan); r(-15 - m, -2, -6 - m, 0, pan); r(-17 - m, -3, -15 - m, 0, bota); r(5 + m, -9, 8 + m, -3, tela); r(5 + m, -2, 9 + m, 0, piel); }
  const filo = []; for (let y = OY - 24; y <= OY; y++) for (let q = OX - 22; q <= OX + 22; q++) { const i = y * 320 + q; if (!h_TMP[i] && (h_TMP[i - 1] || h_TMP[i + 1] || h_TMP[i + 320] || h_TMP[i - 320])) filo.push(i); } for (const i of filo) h_TMP[i] = K;
  if (o.tabla) { if (fr) h_tabla(R, OX - 15, OY - 17, OX + 15, OY - 14, 1, 0.08); else h_tabla(R, OX - 17, OY - 17, OX + 9, OY - 14, 1, 0.08); }
  const hx = fr ? 0 : 10, hy = fr ? -6 - (anda && Math.sin(t * 7) > 0.6 ? 1 : 0) : -7 - (anda && Math.sin(t * 14) > 0.5 ? 1 : 0); for (const [i, j, c] of cab) h_TMP[(OY + hy + j) * 320 + OX + hx + i] = c; R.usar(prev);
  // la sombra en el suelo y el pegado, a su escala
  for (let i = -h_ri((fr ? 11 : 18) * s); i <= (fr ? 11 : 16) * s; i++) { h_osc(R, x + i * d, suelo + 1, 0.45); if (s > 1.4) h_osc(R, x + i * d * 0.9, suelo + 2, 0.3); }
  const w = h_ri(32 * s), al = h_ri(34 * s); for (let j = -al; j <= 0; j++) for (let i = -w; i <= w; i++) { const c = h_TMP[(OY + h_ri(j / s)) * 320 + OX + h_ri(i / s) * d]; if (c) R.pset(h_ri(x) + i, h_ri(suelo) + j, c); }
  return { cabeza: [h_ri(x + hx * d * s), h_ri(suelo + (hy - 12) * s)], mano: [h_ri(x + (fr ? 8 : 8) * d * s), h_ri(suelo - 3 * s)], espalda: [h_ri(x), h_ri(suelo - 15 * s)] };
}

// EL LABERINTO DE DENTRO, el mapa de la escena de las trampas: los huecos [x0, y0, x1, y1, qué] y las rampas [x0, y0, x1, y1, medio alto]; los suelos, en y1
const H_CG = { cx: 160, base: 140, w: 262, alto: 116 };

const H_HUECOS = [[206, 144, 240, 162, 'cuarto'], [212, 126, 221, 144, 'subida'], [184, 116, 221, 126, 'pasillo'], [184, 104, 192, 116, 'subida'], [184, 89, 217, 106, 'cuarto'], [201, 78, 210, 89, 'subida'], [168, 69, 210, 80, 'pasillo'], [112, 69, 168, 80, 'relleno'], [86, 109, 127, 122, 'cuarto'], [92, 122, 100, 159, 'pozo'], [108, 122, 116, 159, 'pozo'], [138, 135, 182, 164, 'camara']];

const H_RAMPAS = [[288, 132, 238, 157, 5], [177, 77, 122, 116, 5], [125, 117, 142, 142, 4.6]];

const H_RUTA = [[284, 139], [240, 161], [217, 162], [217, 126], [188, 126], [188, 106], [205, 106], [205, 80], [176, 81], [124, 121], [120, 122], [138, 141], [143, 153]];

const h_huecoCG = (x, y) => { for (const [a, b, c, d, q] of H_HUECOS) if (x >= a && x <= c && y >= b && y <= d) return q; for (const [a, b, c, d, m] of H_RAMPAS) { const x0 = Math.min(a, c), x1 = Math.max(a, c); if (x >= x0 && x <= x1) { const yy = b + (d - b) * (x - a) / (c - a); if (Math.abs(y - yy) <= m) return 'rampa'; } } return null; };

// h_medidor: un punto a la fracción u de una línea de puntos, por su longitud
const h_porLinea = (P, u) => { const L = []; let s = 0; for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); L.push(d); s += d; } let q = h_lim(u) * s; for (let i = 0; i < L.length; i++) { if (q <= L[i]) return [lerp(P[i][0], P[i + 1][0], q / L[i]), lerp(P[i][1], P[i + 1][1], q / L[i])]; q -= L[i]; } return [...P[P.length - 1]]; };

// h_ladron: un ladrón (o un obrero) de 9 px en los cortes, con su antorcha por delante; (x, suelo); k: cuál de los tres; o.dir; o.antorcha false: sin ella
const H_LAD = ['.kkk.', 'kTTTk', 'kSSek', '.kSk.', 'kSSSk', 'kSSSk', '.WWW.', '.WWW.', '.S.S.'], h_LADC = [];

const h_ladron = (R, x, suelo, t, k = 0, o = {}) => { x = h_ri(x); suelo = h_ri(suelo); const d = o.dir ?? -1, p = Math.floor(t * 6 + k) % 2, P = (h_LADC[k % 3] ??= { k: hex('#24120e'), S: [hex('#a8683e'), hex('#c08450'), hex('#94583a')][k % 3], T: [hex('#e0563c'), hex('#5ab0d8'), hex('#f0c040')][k % 3], W: hex('#fbf4e0'), e: hex('#24120e') });
  R.dibujo(H_LAD, x - 2, suelo - 8, d, P); R.pset(x - 1, suelo, p ? P.S : P.k); R.pset(x + 1, suelo, p ? P.k : P.S); if (p) R.pset(x - 2 * d, suelo, P.S);
  if (o.antorcha !== false) { const f = Math.floor(t * 10 + k) % 3 - 1, X = x + 4 * d; R.pset(x + 3 * d, suelo - 4, P.S); R.pset(X, suelo - 4, P.S); R.pset(X, suelo - 5, P.k); R.pset(X, suelo - 6, P.k); for (const [i, j, c] of [[-1, 7, 0], [1, 7, 0], [0, 7, 1], [-1, 8, 1], [1, 8, 0], [0, 8, 2], [0, 9, 1], [f, 10, 0]]) R.pset(X + i, suelo - j, [hex('#e8502a'), hex('#ffc848'), hex('#fffdf0')][c]); } };

function h_corteGeneral(R, t, o) {
  const P = H_CG, A = o.antorchas ?? [];
  h_capa(R, 'corte', () => {
    h_cielo(R, 'noche', 142); { // la vía láctea y las estrellas quietas
      for (let k = 0; k < 420; k++) { const u = h(k, 1, 830), x = u * 330 - 5, y = 92 - u * 78 + (h(k, 2, 830) + h(k, 3, 830) - 1) * 26; if (x > 270 && y < 48 && k % 4) continue; h_cla(R, x, y, hex('#aab4e0'), 0.12 + h(k, 4, 830) * 0.2); } for (let k = 0; k < 70; k++) h_cla(R, h(k, 5, 830) * 319, h(k, 6, 830) * 126, C.luna, 0.35 + h(k, 7, 830) * 0.3); }
    R.disco(46, 40, 15, (x, y, d) => z_mez(R.pget(x, y), hex('#8a9ad0'), 0.22)); R.disco(46, 40, 10, (x, y, d) => h_tono(h_ram('#8e9cc4', '#b8c2e0', '#dce2f4', '#f4f6fc'), 0.95 - (x - 40 + y - 34) * 0.028, x, y)); for (const [x, y, r] of [[43, 37, 2.4], [50, 42, 1.8], [44, 45, 1.4], [51, 35, 1.2]]) { R.disco(x, y, r, hex('#aeb8dc')); R.disco(x - 0.6, y - 0.6, r * 0.6, hex('#98a4d0')); }
    // las dunas de noche a los lados
    for (let x = 0; x < 320; x++) { const a = 128 + Math.sin(x * 0.03 + 2) * 5 + Math.sin(x * 0.011) * 3, b = 135 + Math.sin(x * 0.045 + 1) * 3; for (let y = h_ri(a); y < 143; y++) R.pset(x, y, y < b ? h_tono(h_ram('#1c2448', '#28325c', '#3a4672'), 0.6 + Math.cos(x * 0.03 + 2) * 0.35 - (y - a) * 0.03, x, y) : h_tono(h_ram('#2a2a48', '#444060', '#625a78', '#8a7e90'), 0.6 + Math.cos(x * 0.045 + 1) * 0.25 - (y - b) * 0.05 + (h(x, y, 832) - 0.5) * 0.12, x, y)); }
    // la pirámide de siempre, de noche, y dentro el corte: hiladas de adobe con su arena
    const T0 = R.nuevo(), pv = R.usar(T0); piramideAdobe(R, P.cx, P.base, P.w, P.alto, { hora: 'noche', luz: -1 }); R.usar(pv); for (let i = 0; i < 57600; i++) if (T0[i]) R.buf[i] = T0[i];
    const dentro = (x, y) => { if (y > P.base) return false; const f = (y - 5 - P.base + P.alto) / P.alto; return f > 0.06 && Math.abs(x - P.cx) < (0.09 + 0.91 * Math.pow(f, 0.94)) * P.w / 2 - 5 + Math.sin(y * 0.9) * 0.8 + (h(y >> 2, x > 160 ? 1 : 0, 833) - 0.5) * 2; };
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const tie = y > 142 + Math.sin(x * 0.06) * 0.9; if (!tie && !dentro(x, y)) continue; let c;
      if (tie) { const d = y - 142, cap = d < 7 + Math.sin(x * 0.04) * 1.6; if (cap) c = z_mez(h_tono(H_AR, 0.4 + Math.sin(y * 1.1 + x * 0.05) * 0.06 + (h(x, y, 834) - 0.5) * 0.14 + (d < 1.6 ? 0.16 : 0), x, y), hex('#2a3060'), 0.42); else { const bl = Math.floor((y + Math.sin(x * 0.03) * 3) / 9), v = 0.3 + (h(bl, Math.floor((x + bl * 13) / 38), 835) - 0.5) * 0.2 + (h(x >> 1, y, 836) - 0.5) * 0.12 - (((y + Math.sin(x * 0.03) * 3) % 9) < 1 ? 0.2 : 0) - ((x + bl * 13) % 38 < 1 ? 0.16 : 0) - d * 0.003; c = z_mez(h_tono(H_PI, v, x, y), hex('#241c30'), 0.56); } }
      else { const f = Math.floor(y / 6), b = h_lad(x, y, 12, 6, 837, 0.5); c = z_mez(b < 0 ? h_tono(H_AR, 0.16 + (h(x, y, 838) - 0.5) * 0.12, x, y) : h_tono(H_AD, 0.1 + b * 0.5 + (h(f, 1, 839) - 0.5) * 0.06, x, y, 0.6), hex('#2c2444'), 0.24); }
      R.pset(x, y, c); }
    for (let y = 26; y < 141; y++) for (const s of [-1, 1]) { let x = P.cx + s * 140; while (x !== P.cx && !dentro(x, y)) x -= s; if (x !== P.cx) { R.pset(x, y, H_AD[1]); R.pset(x - s, y, z_mez(H_AD[7], hex('#2c2444'), 0.3)); } }
    // el tejado de losas en punta que descansa la cámara, y sus paredes de cuarcita
    for (let y = 114; y < 137; y++) for (let x = 126; x < 194; x++) { const d = Math.abs(x - 160), y0 = 116 + d * 0.62; if (y < y0 || y > y0 + 8 || y > 136) continue; R.pset(x, y, y < y0 + 1 || y > y0 + 7 || (d % 11 < 1 && d > 2) || d < 0.6 ? H_PI[1] : h_tono(H_PI, 0.62 - (y - y0) * 0.04 + (x < 160 ? 0.1 : -0.06) + (h(x, y, 840) - 0.5) * 0.1, x, y)); }
    for (let y = 131; y < 170; y++) for (let x = 132; x < 189; x++) if (x < 138 || x > 182 || y < 135 || y > 164) { const v = 0.6 - (x > 182 ? 0.12 : 0) - (y > 164 ? 0.2 : 0) + (h(x, y, 841) - 0.5) * 0.14 - (x === 132 || x === 188 || y === 131 || y === 169 ? 0.4 : 0); R.pset(x, y, h_tono(h_ram('#4a3018', '#7a5426', '#a87c3a', '#cca050', '#e8c678'), v, x, y)); }
    // los huecos: su forro de piedra clara alrededor y lo oscuro dentro, con el muro del fondo apenas insinuado
    for (let y = 60; y < 172; y++) for (let x = 80; x < 296; x++) { if (h_huecoCG(x, y) || (x < 189 && x > 131 && y > 130)) continue; let n = 0, abajo = false; for (let j = -2; j <= 2 && !abajo; j++) for (let i = -2; i <= 2; i++) if ((i || j) && Math.abs(i) + Math.abs(j) < 4 && h_huecoCG(x + i, y + j)) { n = Math.max(n, 3 - Math.max(Math.abs(i), Math.abs(j))); if (j < 0 && !i) abajo = true; } if (!n || (!tieneMasa(x, y))) continue; R.pset(x, y, n === 1 ? z_mez(H_PI[1], hex('#2c2444'), 0.3) : z_mez(h_tono(H_PI, (abajo ? 0.98 : 0.66) + (h(x >> 2, y >> 2, 842) - 0.5) * 0.2, x, y), hex('#2c2444'), 0.12)); }
    function tieneMasa(x, y) { return y > 142 || dentro(x, y) || Math.abs(x - 160) > 100; }
    for (let y = 60; y < 172; y++) for (let x = 80; x < 296; x++) { const q = h_huecoCG(x, y); if (!q || (q === 'rampa' && x > 278)) continue; if (q === 'relleno') { const f = Math.floor((y - 69) / 6), u = (x - 112 + (f & 1) * 5) % 11, e = (y - 69) % 6; R.pset(x, y, u < 1 || e < 1 ? H_PI[0] : h_tono(H_PI, 0.62 + (e < 2 ? 0.12 : e > 4 ? -0.14 : 0) + (h(Math.floor((x - 112 + (f & 1) * 5) / 11), f, 843) - 0.5) * 0.26 + (h(x, y, 844) - 0.5) * 0.08, x, y, 0.6)); continue; }
      const b = h_lad(x, y, 10, 5, 845, 0.3), v = (q === 'cuarto' ? 0.46 : q === 'pozo' ? 0.42 - (y - 122) * 0.012 : 0.36) + (b < 0 ? -0.12 : (b - 0.5) * 0.3); R.pset(x, y, h_tono(h_ram('#0c1024', '#141a38', '#20284e', '#303a66', '#46527e'), v, x, y)); }
    // la entrada, los peldaños de las rampas, las escalas de cuerda de las subidas, los cascotes del fondo de los pozos
    for (let i = 0; i < 50; i += 5) { const y = h_ri(132 + i * 0.5) + 4; R.rect(286 - i - 4, y, 286 - i, y, H_PI[5]); R.pset(286 - i - 4, y + 1, H_PI[4]); }
    for (const [x, y0, y1] of [[217, 127, 158], [188, 106, 124], [205, 80, 102]]) { for (let y = y0; y <= y1; y++) { R.pset(x - 2, y, hex('#8a6a3c')); R.pset(x + 2, y, hex('#8a6a3c')); } for (let y = y0 + 1; y <= y1; y += 3) R.rect(x - 1, y, x + 1, y, hex('#c8a060')); }
    for (const x0 of [92, 108]) for (let x = x0; x <= x0 + 8; x++) for (let y = 155 - h_ri(h(x, 1, 846) * 3); y <= 159; y++) R.pset(x, y, h_tono(H_PI, 0.3 + (h(x >> 1, y >> 1, 847) - 0.5) * 0.4, x, y));
    // los dos sarcófagos vacíos y los vasos junto a la puerta de los pozos
    for (const [x0, x1, y0] of [[143, 159, 153], [163, 178, 153]]) { R.rect(x0, y0, x1, 163, H_MA[0]); for (let y = y0 + 1; y < 163; y++) for (let x = x0 + 1; x < x1; x++) R.pset(x, y, h_tono(h_ram('#5a3a2c', '#8a5a40', '#b47c56', '#d8a478'), y === y0 + 1 ? 1 : 0.62 - (y - y0) * 0.03 + (h(x, y, 848) - 0.5) * 0.14, x, y)); R.rect(x0 + 2, y0, x1 - 2, y0, H_HO[0]); }
    R.rect(120, 118, 122, 121, C.ocre); R.pset(121, 117, C.rojoE); R.rect(210, 158, 213, 161, hex('#a8643c')); R.pset(211, 157, hex('#c88454')); R.rect(188, 103, 190, 105, hex('#a8643c'));
  });
  // el cielo: estrellas que titilan, una nube fina de noche, un búho que cruza y una fugaz de vez en cuando
  const fuera = (x, y) => { if (y > 126) return false; const f = (y - 24) / 116; return f < 0 || Math.abs(x - 160) > (0.09 + 0.91 * Math.pow(f, 0.94)) * 131 + 4; };
  for (let k = 0; k < 44; k++) { const x = h_ri(h(k, 1, 850) * 319), y = h_ri(h(k, 2, 850) * 118) + 2; if (!fuera(x, y) || Math.hypot(x - 46, y - 40) < 14 || (x > 274 && y < 48)) continue; const v = Math.sin(t * (1.4 + h(k, 3, 850) * 2) + k * 2); if (v > 0) R.pset(x, y, v > 0.6 ? C.luna : hex('#9aa8d8')); if (v > 0.9 && k % 3 === 0) for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) h_cla(R, x + i, y + j, C.luna, 0.4); }
  h_nube(R, ((t * 2 + 40) % 430) - 60, 66, 52, 2, 'noche', fuera); h_nube(R, ((t * 1.2 + 270) % 430) - 60, 88, 40, 5, 'noche', fuera); h_milano(R, t * 1.3, 74, 82, 24, 6, 1, hex('#0e1228'));
  { const u = (t * 0.19 + 0.35) % 1; if (u < 0.09) { const f = u / 0.09; for (let i = 0; i < 9; i++) { const x = 226 + f * 34 - i * 1.4, y = 14 + f * 20 - i * 0.8; if (fuera(h_ri(x), h_ri(y))) h_cla(R, x, y, C.luna, 0.9 - i * 0.1); } } }
  // las palmeras que se mecen, el chacal que mira la luna y mueve la cola, y la hierba
  h_palma(R, 14, 143, 30, t, 1, 1); h_palma(R, 24, 144, 20, t, 2, 1); h_palma(R, 307, 143, 26, t, 3, 1);
  { const x = 48, y = 142, K = hex('#0e1228'), a = Math.sin(t * 2.4); R.rect(x - 4, y - 7, x + 3, y - 4, K); R.rect(x - 4, y - 4, x - 3, y, K); R.rect(x + 2, y - 4, x + 3, y, K); R.linea(x + 3, y - 7, x + 5, y - 10, K); R.rect(x + 4, y - 12, x + 7, y - 10, K); R.pset(x + 8, y - 11, K); R.pset(x + 4, y - 14, K); R.pset(x + 4, y - 13, K); R.pset(x + 6, y - 13, K); R.linea(x - 5, y - 6, x - 8, y - 3 + h_ri(a), K); R.pset(x - 9, y - 2 + h_ri(a), K); h_cla(R, x - 1, y - 7, hex('#8a9ad0'), 0.6); h_cla(R, x + 5, y - 12, hex('#8a9ad0'), 0.6); }
  // el agua de la cámara, que brilla, y una gota que cae
  for (let y = 156; y <= 164; y++) for (let x = 138; x <= 182; x++) { const q = Math.sin(x * 0.42 + t * 2 + y * 1.3) + Math.sin(x * 0.17 - t * 1.3 + y); h_cla(R, x, y, y === 156 ? (q > 0.3 ? hex('#c8f4ec') : C.aguaL) : q > 1.1 ? C.aguaL : C.aguaM, y === 156 ? 0.95 : 0.62); }
  { const f = (t * 0.7) % 1; R.pset(161, h_ri(136 + f * f * 20), C.aguaL); if (f > 0.9) R.rect(158, 156, 164, 156, hex('#e8fffa')); }
  // las dos trampillas del techo: la losa se corre cuando se acerca una antorcha
  for (const [x0, x1, y] of [[211, 222, 143], [200, 211, 88]]) { let d = 99; for (const [ax, ay] of A) d = Math.min(d, Math.hypot(ax - (x0 + x1) / 2, (ay - y) * 0.7)); const ab = h_ri(h_sua(1 - h_tr(d, 14, 24)) * 11 + (d > 24 ? Math.max(0, Math.sin(t * 1.1 + x0)) * 1.4 : 0)); for (let j = 0; j < 4; j++) for (let x = x0; x <= x1; x++) R.pset(x + ab, y - 2 + j, j === 0 || j === 3 || x === x0 || x === x1 ? H_PI[0] : h_tono(H_PI, 1 - j * 0.12 - (x - x0) * 0.015, x + ab, y + j, 0.4)); if (ab < 2) for (let i = 0; i < 2; i++) { const f = (t * 0.9 + i * 0.5) % 1; R.pset(x0 + 2 + i * 6, h_ri(y + 2 + f * f * 14), H_AR[5]); } }
  // los ratones de los cuartos y dos ojillos en el fondo de los pozos
  { const x = h_ri(224 + Math.sin(t * 0.8) * 9), d = Math.cos(t * 0.8) > 0 ? 1 : -1; R.rect(x - 1, 161, x + 1, 162, hex('#6a5a5e')); R.pset(x + 2 * d, 162, hex('#9a868a')); R.pset(x - 2 * d, 161, hex('#9a868a')); R.pset(x - 3 * d, 162, hex('#9a868a')); }
  for (const [x, k] of [[95, 0], [111, 1.7]]) if ((t + k) % 3.1 > 0.25) { R.pset(x, 151, C.fuegoL); R.pset(x + 3, 151, C.fuegoL); }
  for (let k = 0; k < 2; k++) { const x = h_ri(196 - k * 14 + Math.sin(t * (1.1 + k * 0.3) + k * 2) * 8), y = 73 + h_ri(Math.sin(t * 2.3 + k) * 1.4), a = Math.sin(t * 18 + k) > 0 ? -1 : 1; R.pset(x, y, hex('#5a5478')); R.pset(x - 1, y + a, hex('#5a5478')); R.pset(x + 1, y + a, hex('#5a5478')); R.pset(x - 2, y, hex('#5a5478')); R.pset(x + 2, y, hex('#5a5478')); }
  // LAS ANTORCHAS: la luz solo corre por los huecos; el adobe de al lado se calienta un poco
  h_alumbraTodas(R, A.map(([x, y], k) => [x, y - 7, 34, 1.2 * h_llama(t, k)]), [1.5, 1, 0.45], (a, b) => (h_huecoCG(a, b) || fuera(a, b) ? 0 : 0.5));
  { const Fu = h_ram('#2a1a24', '#5a3420', '#94562a', '#c8803a', '#eab058', '#ffe09a'); if (A.length) for (let y = 60; y < 172; y++) for (let x = 80; x < 296; x++) { let m = 0; for (const [a, b] of A) m = Math.max(m, 1 - Math.hypot(x - a, y - b + 7) / 36); if (m <= 0) continue; const q = h_huecoCG(x, y); if (!q || q === 'relleno') continue; m = Math.min(1, m * 1.15) * h_llama(t); const g = Math.floor(m * 7 + z_bay(x, y)) / 7, c = R.pget(x, y), l = ((c >>> 8) & 255) / 255; R.pset(x, y, z_mez(c, h_tono(Fu, g * 0.72 + (l - 0.2) * 0.8, x, y, 0.4), Math.min(1, g * 1.5))); } }
  for (let k = A.length - 1; k >= 0; k--) { const [x, y] = A[k]; if (o.ladrones === false) { R.pset(h_ri(x), h_ri(y) - 6, C.fuego); R.pset(h_ri(x), h_ri(y) - 7, C.fuegoL); R.pset(h_ri(x), h_ri(y) - 8, Math.sin(t * 17 + k) > 0 ? C.fuegoL : C.fuego); } else h_ladron(R, x, y, t, k, { dir: A[k][2] ?? -1 }); }
  return { suelo: 180, libre: [80, 296], ruta: H_RUTA.map((p) => [...p]), en: (u) => h_porLinea(H_RUTA, u), falso: [[176, 80], [170, 80]], entrada: [288, 132], cuarto: [206, 144, 240, 162], cuarto2: [184, 89, 217, 106], trampillas: [[216, 143], [205, 88]], pozos: [[96, 122], [112, 122]], pasillo: [112, 69, 168, 80], camara: [138, 135, 182, 164] };
}

// h_palma: una palmera datilera cuyas hojas se mecen: (x, suelo), alto; noche 1: en azules
const h_palma = (R, x, suelo, alto, t, k = 0, noche = 0) => { const T = noche ? h_ram('#10142c', '#1a2140', '#2c3658') : h_ram('#4a3420', '#7a5a38', '#a8825a'), V = noche ? h_ram('#0e1a2c', '#16283a', '#284454') : h_ram('#235228', '#3c8040', '#6cb058'), xt = x + Math.sin(k * 2) * alto * 0.12; for (let j = 0; j <= alto; j++) { const f = j / alto, X = h_ri(lerp(x, xt, f * f)); R.rect(X - 1, suelo - j, X + 1, suelo - j, T[j % 3 === 0 ? 0 : 1]); R.pset(X - 1, suelo - j, T[2]); }
  for (let i = 0; i < 9; i++) { const a = -Math.PI * (0.02 + i / 8 * 0.96), l = alto * (0.46 + h(i, k, 860) * 0.14), m = Math.sin(t * 1.5 + i * 0.7 + k) * 1.3; for (let j = 0; j < l; j++) { const f = j / l, X = xt + Math.cos(a) * j, Y = suelo - alto + Math.sin(a) * j * 0.75 + f * f * l * 0.75 + m * f; R.pset(h_ri(X), h_ri(Y), V[1 + (i % 2)]); if (j % 2) { R.pset(h_ri(X), h_ri(Y) + 1, V[0]); if (f > 0.25) R.pset(h_ri(X), h_ri(Y) + 2, V[1]); } } } };

// la pirámide por un lado: el túnel recto (y 122–134) que avanza hacia la cámara (x 236–300, y 96–140)
const H_CC = { cx: 360, base: 143, w: 600, alto: 262 }, H_CCT = { y0: 122, y1: 134, x1: 237 };

let h_bordeCC = null;

const h_luzDia = (q) => { const f = q % 1; return f < 0.06 ? 0.5 + f / 0.12 : f < 0.52 ? 1 : f < 0.64 ? 1 - (f - 0.52) / 0.12 : f > 0.94 ? (f - 0.94) / 0.12 : 0; };

function h_corteCerca(R, t, o) {
  const tu = h_lim(o.tunel ?? 0), dias = o.dias ?? 0.05, q = dias * 4 + 0.16, f = q % 1, L = h_luzDia(q), oc = Math.exp(-(((f - 0.56) / 0.07) ** 2)) + Math.exp(-(((f - 0.02) / 0.06) ** 2)) + Math.exp(-(((f - 1.02) / 0.06) ** 2));
  h_capa(R, 'corteCerca', () => {
    const m = h_masa(R, H_CC.cx, H_CC.base, H_CC.w, H_CC.alto, { luz: -1, lw: 11, la: 5, paso: 23 }); h_bordeCC = Array.from({ length: 180 }, (_, y) => { for (let x = 0; x < 320; x++) if (m.mascara[y * 320 + x]) return x; return 320; });
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const e = x - h_bordeCC[y] - 9 - (h(y >> 2, 1, 870) - 0.5) * 4 - Math.sin(y * 0.2) * 1.5, tie = y > 142; if (!tie && e < 0) continue; let c;
      if (tie) { const d = y - 142 + Math.sin(x * 0.045) * 1.6, ag = 162 + Math.sin(x * 0.02) * 1.2; if (d < 8) c = h_tono(H_AR, 0.44 + Math.sin(y * 1.1 + x * 0.06) * 0.06 + (h(x, y, 871) - 0.5) * 0.16 + (d < 1.6 ? 0.2 : 0), x, y); else { const y2 = y + Math.sin(x * 0.03) * 3, bl = Math.floor(y2 / 9), v = 0.42 + (h(bl, Math.floor((x + bl * 17) / 42), 872) - 0.5) * 0.22 + (h(x >> 1, y, 873) - 0.5) * 0.12 - (y2 % 9 < 1 ? 0.2 : 0) - ((x + bl * 17) % 42 < 1 ? 0.18 : 0); c = z_mez(h_tono(H_PI, v, x, y), H_AD[3], 0.42); if (y > ag) c = z_mez(c, C.aguaO, 0.55); } }
      else { const b = h_lad(x, y, 14, 7, 874, 0.55), g = h(Math.floor(x / 40), Math.floor(y / 21), 875) - 0.5; c = b < 0 ? h_tono(H_AR, 0.24 + (h(x, y, 876) - 0.5) * 0.16, x, y) : h_tono(H_AD, h_lim(0.06 + b * 0.62 + g * 0.05 - Math.max(0, (x - 200) / 120) * 0.08, 0.04, 0.9), x, y, 0.6); if (e < 1.2) c = H_AD[1]; else if (e < 2.4) c = H_AD[8]; }
      R.pset(x, y, c); }
    // un pasillo antiguo del laberinto, arriba, tapado de piedra a medias, y piedras sueltas entre las hiladas
    for (let y = 58; y <= 74; y++) for (let x = 226; x < 320; x++) { const d = x - 226; if (y < 61 || y > 71 || d < 3) { R.pset(x, y, h_tono(H_PI, (y > 71 ? 0.8 : 0.56) + (h(x >> 2, y >> 1, 877) - 0.5) * 0.2 - (y === 58 || y === 74 || d === 0 ? 0.4 : 0), x, y)); continue; } const f2 = (y - 61) >> 2, u = (d + (f2 & 1) * 5) % 12; if (x < 276 - f2 * 5) R.pset(x, y, u < 1 || (y - 61) % 4 < 1 ? H_PI[0] : h_tono(H_PI, 0.5 + (h(Math.floor((d + (f2 & 1) * 5) / 12), f2, 878) - 0.5) * 0.3, x, y)); else R.pset(x, y, h_tono(H_HO, 0.4 + (h(x >> 1, y >> 1, 879) - 0.5) * 0.3, x, y)); }
    for (const [x, y, w, a, k] of [[196, 96, 10, 5, 1], [150, 157, 12, 5, 2], [40, 158, 11, 5, 4]]) h_piedra(R, x, y, w, a, k);
    // dos bolsas de arena, que siguen el canto de los ladrillos, un muro de contención de piedra y las vigas viejas
    for (let y = 14; y < 118; y++) for (let x = 120; x < 232; x++) { const f2 = Math.floor(y / 7), a2 = Math.floor((x + (f2 & 1 ? 7 : 0)) / 14) * 14 + (f2 & 1 ? 0 : 7), b2 = f2 * 7 + 4, d = Math.min(((a2 - 176) / 20) ** 2 + ((b2 - 62) / 26) ** 2, ((a2 - 218) / 13) ** 2 + ((b2 - 24) / 17) ** 2) + (h(a2, b2, 870) - 0.5) * 0.5; if (d < 1) R.pset(x, y, h_tono(H_AR, 0.33 + Math.sin(y * 0.7 + Math.sin(x * 0.08) * 2) * 0.07 + (h(x, y, 869) - 0.5) * 0.14, x, y)); }
    for (const [x, y, l] of [[140, 104, 30], [206, 110, 20], [238, 32, 26]]) h_tabla(R, x, y, x + l, y + 3, x, -0.16);
    // LA CÁMARA: el tejado de losas en punta, las paredes de cuarcita de una pieza, los dos sarcófagos y lo oscuro
    for (let y = 70; y < 98; y++) for (let x = 224; x < 314; x++) { const d = Math.abs(x - 268), y0 = 76 + d * 0.42; if (y < y0 || y > y0 + 11 || y > 95) continue; R.pset(x, y, y < y0 + 1 || y > y0 + 10 || (d % 15 < 1 && d > 2) || d < 0.6 ? H_PI[0] : h_tono(H_PI, 0.7 - (y - y0) * 0.03 + (x < 268 ? 0.08 : -0.06) + (h(x, y, 881) - 0.5) * 0.12, x, y)); }
    for (let y = 90; y <= 146; y++) for (let x = 230; x <= 306; x++) { if (x > 236 && x < 300 && y > 96 && y < 140) { R.pset(x, y, h_tono(h_ram('#0c0e18', '#161a28', '#242a3a', '#343a4a'), 0.46 - (y - 96) * 0.004 + Math.sin(x * 0.5 + y * 0.2) * 0.04 + (h(x, y, 883) - 0.5) * 0.14 - (x < 240 ? 0.14 : 0), x, y)); continue; } const bo = x === 230 || x === 306 || y === 90 || y === 146; R.pset(x, y, h_tono(h_ram('#4a3018', '#7a5426', '#a87c3a', '#cca050', '#e8c678'), bo ? 0.02 : 0.62 - (x > 299 ? 0.14 : 0) - (y > 139 ? 0.12 : 0) + (y === 91 || x === 231 ? 0.2 : 0) + (h(x, y, 884) - 0.5) * 0.14, x, y)); }
    for (const [x0, x1] of [[244, 268], [273, 294]]) { R.rect(x0, 124, x1, 139, H_MA[0]); for (let y = 125; y < 139; y++) for (let x = x0 + 1; x < x1; x++) R.pset(x, y, h_tono(h_ram('#4a2e26', '#74493a', '#9a6a50', '#c08e6a'), (y < 127 ? 0.94 : 0.58) - (y - 125) * 0.022 + ((x - x0) % 6 < 1 && y > 128 ? -0.2 : 0) + (h(x, y, 885) - 0.5) * 0.12, x, y)); R.rect(x0 + 3, 124, x1 - 3, 124, H_HO[0]); }
  });
  const B = h_bordeCC, cielo = (x, y) => y < 143 && x < B[y];
  // el cielo de cada momento: día, ocaso y noche, con su sol y su luna, que cruzan
  { const D = H_CIELOS.dia, N = H_CIELOS.noche, O = H_CIELOS.ocaso, ro = Math.min(1, oc) * 0.8; for (let y = 0; y < 143; y++) { const v = y / 142; for (let x = 0; x < B[y]; x++) { let c = L >= 1 ? h_tono(D, v, x, y, 1) : L <= 0 ? h_tono(N, v, x, y, 1) : z_mez(h_tono(N, v, x, y, 1), h_tono(D, v, x, y, 1), L); if (ro > 0.04) c = z_mez(c, h_tono(O, v, x, y, 1), ro * (0.35 + v * 0.65)); R.buf[y * 320 + x] = c; } } }
  if (L < 0.6) for (let k = 0; k < 46; k++) { const x = h_ri(h(k, 1, 886) * 220), y = h_ri(h(k, 2, 886) * 124), v = Math.sin(t * 3 + k * 2); if (cielo(x, y) && v > -0.3) h_cla(R, x, y, C.luna, (1 - L / 0.6) * (v > 0.5 ? 1 : 0.6)); }
  const arco = (u) => [104 - Math.cos(u * Math.PI) * 112, 138 - Math.sin(u * Math.PI) * 106]; if (f < 0.6 || f > 0.97) { const [x, y] = arco(h_lim((f > 0.9 ? f - 1 : f) / 0.58, -0.05, 1.05)); for (let j = -17; j <= 17; j++) for (let i = -17; i <= 17; i++) { const d = Math.hypot(i, j), X = h_ri(x) + i, Y = h_ri(y) + j; if (!cielo(X, Y) || Y < 0) continue; if (d < 8.4) R.pset(X, Y, d < 5.6 ? hex('#fff6cc') : hex('#ffdf80')); else if (d < 17 && z_bay(X, Y) < (17 - d) / 11) h_cla(R, X, Y, hex('#ffe8a0'), 0.4); } }
  if (f > 0.56) { const [x, y] = arco((f - 0.58) / 0.4); for (let j = -10; j <= 10; j++) for (let i = -10; i <= 10; i++) { const d = Math.hypot(i, j), X = h_ri(x) + i, Y = h_ri(y) + j; if (!cielo(X, Y) || Y < 0) continue; if (d < 6.5) R.pset(X, Y, h((i + 8) >> 2, (j + 8) >> 2, 887) > 0.7 ? hex('#b8c2e0') : C.luna); else if (d < 10 && z_bay(X, Y) < (10 - d) / 7) h_cla(R, X, Y, hex('#8a9ad0'), 0.35); } }
  const nh = L < 0.3 ? 'noche' : oc > 0.4 ? 'oro' : 'dia'; h_nube(R, ((t * 9 + dias * 420) % 330) - 60, 70, 44, 3, nh, cielo); h_nube(R, ((t * 5 + dias * 260 + 130) % 330) - 60, 104, 30, 1, nh, cielo); h_nube(R, ((t * 13 + dias * 560 + 210) % 330) - 60, 46, 26, 4, nh, cielo); if (L > 0.5) h_milano(R, t * 1.4, 84, 60, 22, 7, 0);
  // el llano: lomas, el Fayún lejos y el suelo del campamento; se apaga de noche
  for (let x = 0; x < 86; x++) { const a = 130 + Math.sin(x * 0.05 + 1) * 2; for (let y = h_ri(a); y <= 143; y++) if (x < B[Math.min(142, y)]) R.pset(x, y, z_mez(y < a + 2 && x < 40 ? z_mez(C.verde, C.arena, 0.3) : h_tono(H_AR, 0.7 + Math.cos(x * 0.05 + 1) * 0.08 - (y - a) * 0.008 + (h(x, y, 888) - 0.5) * 0.1, x, y), hex('#1c2650'), (1 - L) * 0.6)); }
  // EL CAMPAMENTO: la tienda, el burro y la gente; a mitad (o.dias 0,44–0,56) se van y vuelven la otra temporada
  const hay = 1 - h_tr(dias, 0.4, 0.45) + h_tr(dias, 0.55, 0.6), nn = 1 - L, qx = h_ri((1 - h_lim(hay)) * -60); if (hay > 0.02) { h_tienda(R, 20 + qx, 143, 26, t, nn); if (L < 0.5) { const p = [34 + qx, 142]; h_alumbra(R, p[0], p[1] - 3, 22, 0.62 * h_llama(t), [1.5, 0.85, 0.35], (x, y) => (cielo(x, y) ? 0.6 : y < 150)); R.rect(p[0] - 2, p[1], p[0] + 2, p[1], H_MA[1]); for (let i = -2; i <= 2; i++) R.linea(p[0] + i, p[1] - 1, p[0] + i, p[1] - 2 - h(i, Math.floor(t * 11), 889) * (5 - Math.abs(i) * 1.6), i % 2 ? C.fuegoL : C.fuego); }
    h_fig(R, (L < 0.5 ? 42 : 38 + Math.sin(t * 0.9) * 3) + qx, 143, t, { dir: L < 0.5 ? -1 : Math.cos(t * 0.9) > 0 ? 1 : -1, anda: L >= 0.5, c: hex('#5a7aa8'), cesta: L > 0.5 }); }
  else for (let k = 0; k < 30; k++) { const x = (h(k, 1, 890) * 80 + t * 44) % 80, y = 128 + h(k, 2, 890) * 14; h_cla(R, x, y, H_AR[6], 0.6); h_cla(R, x + 1, y, H_AR[6], 0.4); }
  // el montón de ladrillos de la boca, que crece con el túnel
  { const n = 2 + h_ri(tu * 8), Lm = []; for (let j = 0; j < 4; j++) for (let i = 0; i < 4 - j; i++) Lm.push([57 + (i - (3 - j) / 2) * 6, 143 - j * 4]); for (let i = 0; i < Math.min(n, Lm.length); i++) h_ladrillo(R, Lm[i][0], Lm[i][1], { w: 7, a: 3, k: i }); }
  // EL TÚNEL: avanza recto, con sus tablas, sus faroles y los hombres que van y vienen; la punta, con el que pica
  const { y0, y1, x1 } = H_CCT, xb = B[128] - 2, xp = lerp(xb + 16, x1, tu), pu = h_ri(xp);
  for (let y = y0; y <= y1; y++) for (let x = xb; x <= pu + (h(y >> 1, 1, 891) > 0.5 && tu < 1 ? 1 : 0); x++) { const b = h_lad(x, y, 9, 5, 892, 0.4); R.pset(x, y, y > y1 - 2 ? h_tono(H_AR, 0.3 + (h(x, y, 893) - 0.5) * 0.16, x, y) : h_tono(H_AD, 0.17 + (b < 0 ? -0.07 : (b - 0.5) * 0.24), x, y)); }
  for (let x = xb; x <= pu; x++) { R.pset(x, y0 - 1, H_AD[0]); R.pset(x, y1 + 1, H_AR[6]); R.pset(x, y1 + 2, H_AD[1]); } for (let y = y0; y <= y1; y++) R.pset(pu + 1, y, H_AD[8]); if (tu >= 0.98) { for (let y = y0; y <= y1; y++) for (let x = pu - 6; x < 240; x++) if (x > 229) R.pset(x, y, h_tono(H_HO, 0.3, x, y)); }
  for (let x = xb + 8; x < pu - 6; x += 14) { R.rect(x, y0, x + 1, y1 - 1, H_MA[4]); R.pset(x + 1, y0 + 2, H_MA[2]); R.rect(x - 4, y0, x + 6, y0 + 1, H_MA[5]); R.rect(x - 4, y0 + 1, x + 6, y0 + 1, H_MA[3]); }
  const lar = pu - xb, luces = []; for (let x = xb + 16; x < pu - 10; x += 28) { R.rect(x - 1, y0 + 2, x + 1, y0 + 4, C.fuegoL); R.pset(x, y0 + 2, H_MA[0]); luces.push([x, y0 + 4, 20, 0.8]); } luces.push([pu - 3, y0 + 4, 30, 1.25]);
  h_alumbraTodas(R, luces.map(([x, y, r, u], k) => [x, y, r, u * h_llama(t, k)]), [1.1, 0.86, 0.5], (a, b) => (b >= y0 && b <= y1 && a <= pu ? 1 : cielo(a, b) ? (1 - L) * 0.3 : 0.25));
  if (hay > 0.5) { for (let k = 0; k < Math.floor(lar / 40); k++) { const u = (t * 0.16 + k * 0.37) % 1, v = u < 0.5 ? u * 2 : 2 - u * 2; h_ladron(R, xb + 8 + v * (lar - 26), y1 - 1, t, k, { dir: u < 0.5 ? 1 : -1, antorcha: false }); if (u >= 0.5) h_ladrillo(R, xb + 8 + v * (lar - 26) - 3, y1 - 5, { w: 5, a: 2, k }); }
    if (tu < 1) { h_ladron(R, pu - 7, y1 - 1, t, 1, { dir: 1, antorcha: false }); const a = Math.max(0, Math.sin(t * 9)); R.linea(pu - 5, y1 - 7, pu - 1 - h_ri(2 * a), y1 - 6 - h_ri(4 * a), H_MA[5]); R.linea(pu - 1 - h_ri(2 * a), y1 - 9 - h_ri(3 * a), pu - h_ri(2 * a), y1 - 5 - h_ri(4 * a), hex('#c8d0d4')); for (let k = 0; k < 5; k++) { const g = (t * 2.6 + k / 5) % 1; R.pset(h_ri(pu - g * 6 - k), h_ri(y1 - 7 + g * g * 6), H_AR[k % 2 ? 6 : 4]); } } }
  R.rect(pu - 3, y0 + 1, pu - 2, y0 + 3, hex('#fff4c8'));
  // el agua de la cámara; cuando el túnel llega, entra la luz
  const lle = h_tr(tu, 0.94, 1); if (lle > 0) h_alumbra(R, 240, 128, 58, 1.7 * lle * h_llama(t, 5), [1.4, 0.95, 0.5], (a, b) => (a > 236 && a < 300 && b > 96 && b < 140 ? 1 : a > 229 && a < 307 && b > 89 && b < 147 ? 0.3 : 0));
  for (let y = 131; y < 140; y++) for (let x = 237; x < 300; x++) { const s = Math.sin(x * 0.34 + t * 1.8 + y * 1.2) + Math.sin(x * 0.13 - t * 1.2 + y); h_cla(R, x, y, y === 131 ? (s > 0.4 ? hex('#c8f4ec') : C.aguaL) : s > 1.2 ? C.aguaL : C.aguaM, y === 131 ? 0.55 + lle * 0.4 : 0.46 + lle * 0.14); }
  for (let k = 0; k < 34; k++) { const x = h(k, 1, 868) * 320, y = 164 + h(k, 2, 868) * 15, v = Math.sin(t * (0.9 + h(k, 3, 868)) + k * 2.1), l = 3 + h(k, 4, 868) * 9; if (v > 0) for (let i = 0; i < l; i++) h_cla(R, x + i + Math.sin(t * 0.5 + k) * 3, y, C.aguaL, 0.12 + v * 0.2); }
  { const g = (t * 0.6) % 1; R.pset(284, h_ri(98 + g * g * 33), C.aguaL); if (g > 0.92) R.rect(281, 131, 287, 131, hex('#e8fffa')); }
  // la piel de la pirámide se apaga de noche
  if (L < 1) for (let y = 0; y < 142; y++) for (let x = B[y]; x < Math.min(320, B[y] + 13); x++) if (!(y >= y0 && y <= y1)) h_cla(R, x, y, hex('#1c2650'), (1 - L) * 0.45 * (1 - (x - B[y]) / 15));
  return { suelo: 143, libre: [0, 56], boca: [xb, y0, xb + 10, y1], punta: [pu, 128], tunel: [xb, y0, x1, y1], camara: [236, 96, 300, 140], campamento: [20, 143], dia: L };
}

// i_vista: qué vista pide la escena (la general del encuadre si la cámara no existe; el encuadre def si no se dice): [encuadre, cámara, [pinta, delante]]
const i_vista = (V, o, def) => { const e = V[o.encuadre] ? o.encuadre : def, c = V[e][o.camara] ? o.camara : 'general'; return [e, c, V[e][c]]; };

// EL MOTOR DE LUZ de los interiores (i_): cada vista se pinta UNA vez en un «lienzo de materiales» (el color de la piedra a plena luz, hacia dónde mira cada píxel,
// cuánta luz recibe el rincón, cuánto brilla lo pulido, dónde hay agua) y en cada fotograma i_alumbra() lo enciende con las antorchas: cerca, dorado; lejos, azul con su textura.
const i_nuevo = () => ({ A: new Uint32Array(57600), nx: new Int8Array(57600), ny: new Int8Array(57600), k: new Float32Array(57600).fill(1), a: new Float32Array(57600), s: new Uint8Array(57600), w: new Uint8Array(57600), m: new Int16Array(57600) });

// los ocho tintes, de lo hondo (azul) a la llama (oro), y lo que se suma siempre para que nada llegue a negro
const I_TINTES = [[0.2, 0.27, 0.46], [0.27, 0.33, 0.5], [0.4, 0.41, 0.52], [0.58, 0.52, 0.5], [0.78, 0.67, 0.52], [0.95, 0.83, 0.62], [1.05, 0.96, 0.74], [1.16, 1.1, 0.9]], I_MIN = [[6, 10, 44], [8, 11, 42], [8, 10, 34], [8, 10, 26], [7, 9, 20], [6, 8, 14], [5, 7, 10], [4, 6, 8]];

const i_K = hex('#1c1422'), I_CAL = ['#dcbf86', '#d0b178', '#e6cd98', '#c6a56a', '#d8bc8e'].map(hex), I_CALO = hex('#8a6a3e'), I_CALL = hex('#fbeec4'), I_JUN = hex('#6a4e34'), I_CUA = ['#d8a64a', '#dfb058', '#cf9a40'].map(hex), I_CUAO = hex('#96642a'), I_CUAL = hex('#ffe49a'), I_CLA = ['#f0cf88', '#f6dc9e', '#e6c078'].map(hex);

// i_vn: ruido suave (0–1) de grano s; i_pon(G): el pincel de materiales (color, normal nx ny de −120 a 120, sombra del rincón k, brillo de lo pulido s, luz propia a)
const i_vn = (x, y, s, k) => { const gx = x / s, gy = y / s, ix = Math.floor(gx), iy = Math.floor(gy), f = gx - ix, g = gy - iy, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); return lerp(lerp(h(ix, iy, k), h(ix + 1, iy, k), u), lerp(h(ix, iy + 1, k), h(ix + 1, iy + 1, k), u), v); };

const i_pon = (G) => (x, y, c, nx = 0, ny = 0, k = 1, s = 0, a = 0) => { if (x < 0 || x > 319 || y < 0 || y > 179) return; const i = (y | 0) * 320 + (x | 0); G.A[i] = c; G.nx[i] = nx; G.ny[i] = ny; G.k[i] = k; G.s[i] = s; G.a[i] = a; G.w[i] = 0; };

// i_obj: pinta con R (rect, linea, disco…) sobre el lienzo de materiales; lo pintado queda plano de normal y con su sombra k. i_oscuro: la sombra de contacto de un objeto en el suelo
function i_obj(R, G, f, k = 1, a = 0) { const antes = G.A.slice(), p = R.usar(G.A); f(); R.usar(p); for (let i = 0; i < 57600; i++) if (antes[i] !== G.A[i]) { G.nx[i] = G.ny[i] = 0; G.k[i] = k; G.a[i] = a; G.s[i] = 0; G.w[i] = 0; } }

const i_oscuro = (G, cx, cy, rx, ry, f = 0.55) => { for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) { const d = Math.hypot((x - cx) / rx, (y - cy) / ry); if (d < 1 && x >= 0 && x < 320 && y >= 0 && y < 180) G.k[y * 320 + x] *= lerp(f, 1, d * d); } };

// i_copia: el lienzo de trabajo del fotograma, para añadirle lo que se mueve (bloques, losas) antes de encenderlo
const I_TRAB = i_nuevo();

const i_copia = (G) => { for (const c of ['A', 'nx', 'ny', 'k', 'a', 's', 'w', 'm']) I_TRAB[c].set(G[c]); return I_TRAB; };

// i_alumbra(R, G, focos, t, amb, o): enciende el lienzo G con los focos [[x, y, alcance, fuerza], …], que tiemblan un poco, con la trama ordenada entre un tinte y el siguiente; o.caja [x0, y0, x1, y1] y o.si(i): solo ese trozo
//   (para lo que va delante de los personajes)
function i_alumbra(R, G, focos, t, amb = 0.13, o = {}) {
  const [cx0, cy0, cx1, cy1] = o.caja ?? [0, 0, 319, 179], si = o.si;
  const B = R.buf, { A, nx, ny, k, a, s } = G, F = [];
  focos.forEach((f, i) => { if (!f) return; const q = Math.floor(t * 9 + i * 3.7), v = 1 + (h(q, i, 801) - 0.5) * 0.09 + Math.sin(t * 5 + i * 2) * 0.03, r = (f[2] ?? 90) * v; F.push([f[0] + (h(q, i, 802) - 0.5) * 1.6, f[1] + (h(q, i, 803) - 0.5) * 1.2, (f[3] ?? 0.8) * v, 2.4 / (r * r)]); });
  const n = F.length;
  for (let y = cy0; y <= cy1; y++) for (let x = cx0; x <= cx1; x++) {
    const i = y * 320 + x; if (si && !si(i)) continue; let L = amb;
    for (let j = 0; j < n; j++) { const f = F[j], dx = f[0] - x, dy = f[1] - y, d2 = dx * dx + dy * dy, e = f[2] / (1 + d2 * f[3]); L += e * (1 + (nx[i] * dx + ny[i] * dy) / ((Math.sqrt(d2) + 5) * 150));
      if (s[i]) { const b = Math.abs(dx + Math.sin(y * 0.19) * 2.4 + Math.sin(y * 0.071 + 1) * 3); if (b < 13) { const g = 1 - b / 13; L += e * g * g * s[i] * 0.007; } } }
    L = L * k[i] + a[i];
    let v = (L * 7.4 + (z_bay(x, y) - 0.5) * 0.8) | 0; v = v < 0 ? 0 : v > 7 ? 7 : v;
    const T = I_TINTES[v], N = I_MIN[v], c = A[i]; let r = (c & 255) * T[0] + N[0], g = ((c >>> 8) & 255) * T[1] + N[1], b = ((c >>> 16) & 255) * T[2] + N[2];
    B[i] = (0xff000000 | ((b > 255 ? 255 : b) << 16) | ((g > 255 ? 255 : g) << 8) | (r > 255 ? 255 : r)) >>> 0;
  }
}

// i_sil: UN PÍXEL DE SILLAR: (fu, fv) dónde cae dentro del bloque de wu × hv; id, su semilla. Pone el tono del bloque, sus manchas, el grano, los golpes del cincel, los cantos que miran a la luz, las
//   esquinas comidas y la junta. o: pal (tonos), O y L (sombra y luz), k (sombra del rincón), s (pulido), a (luz propia), j (grueso de la junta), liso (sin cincel)
function i_sil(P, x, y, fu, wu, fv, hv, id, o = {}) {
  const pal = o.pal ?? I_CAL, O = o.O ?? I_CALO, Lz = o.L ?? I_CALL, k0 = o.k ?? 1, j = o.j ?? 1, bu = Math.min(fu, wu - fu), bv = Math.min(fv, hv - fv);
  let c = pal[Math.floor(h(id, 1, 811) * pal.length)], nx = 0, ny = 0, k = k0;
  const esq = h(id, (fu < wu / 2 ? 0 : 1) + (fv < hv / 2 ? 0 : 2), 812);
  if (bu < j * 0.55 || bv < j * 0.55 || (esq > 0.62 && bu + bv * 1.3 < (esq - 0.55) * 11)) { P(x, y, o.J ?? I_JUN, 0, 0, k0 * (bu < j * 0.55 || bv < j * 0.55 ? 0.6 : 0.78), 0, o.a ?? 0); return; }
  const m = i_vn(x + id * 13, y, 12, 813), g = h(x, y, 814), d = i_vn(x, y + id * 7, 4, 815);
  if (m > 0.58) c = z_mez(c, O, Math.min(0.42, (m - 0.58) * 1.5)); else if (m < 0.3) c = z_mez(c, Lz, (0.3 - m) * 0.9);
  if (d > 0.74) c = z_mez(c, O, 0.16);
  if (!o.liso) { if (g > 0.95) c = z_mez(c, O, 0.38); else if (g < 0.04) c = z_mez(c, Lz, 0.45); const q = (fu * 0.9 + fv * 2.1 + id * 3.7) % 9; if (q < 1 && h(Math.floor(fu / 5), Math.floor(fv / 4), id % 97) > 0.7) c = z_mez(c, O, 0.26); }
  const e = j * 0.55 + 1.1; if (bv < e) { ny = fv < hv - fv ? -118 : 118; k *= ny < 0 ? 1.08 : 0.82; } else if (bu < e) { nx = fu < wu - fu ? -118 : 118; k *= nx < 0 ? 1.04 : 0.88; }
  P(x, y, c, nx, ny, k, o.s ?? 0, o.a ?? 0);
}

// i_hilada: el aparejo de un muro: a partir de (u, v) en el muro, qué bloque es (hiladas de alto H, bloques de ancho W con las juntas desiguales) y lo pinta con i_sil
function i_hilada(P, x, y, u, v, W, H, sem, o = {}) {
  const f = Math.floor(v / H), uu = u + (h(f, sem, 816) + (f & 1) * 0.5) * W, b = (l) => l * W + (h(l, f, sem + 40) - 0.5) * W * 0.42; let l = Math.floor(uu / W); if (uu < b(l)) l--; else if (uu >= b(l + 1)) l++;
  i_sil(P, x, y, uu - b(l), b(l + 1) - b(l), v - f * H, H, Math.floor(h(l, f, sem + 80) * 9999), o);
}

// i_rayo: una caja en perspectiva: vx, vy, el punto de fuga; planos [{ n: [a, b] hacia fuera, c: a qué distancia del punto de fuga corta el fondo }]. Da el plano que ve cada píxel, su fondo d (1, la pared del fondo) y u, lo que mide a lo ancho; e, lo cerca que está del rincón
const i_rayo = (vx, vy, planos) => (x, y) => { const dx = x + 0.5 - vx, dy = y + 0.5 - vy; let d = 1, d2 = 9, q = null; for (const p of planos) { const e = p.n[0] * dx + p.n[1] * dy; if (e <= 0) continue; const z = p.c / e; if (z < d) { d2 = d; d = z; q = p; } else if (z < d2) d2 = z; } return { p: q, d, u: q ? (dx * -q.n[1] + dy * q.n[0]) * d : dx, v: dy, e: d2 / d - 1 }; };

// i_grieta: una grieta que baja a tumbos desde (x, y) con su canto claro
function i_grieta(G, x, y, ang, n, sem) { let a = ang; for (let i = 0; i < n; i++) { a += (h(i, sem, 820) - 0.5) * 0.9; a = lerp(a, ang, 0.2); x += Math.cos(a); y += Math.sin(a); const q = Math.round(y) * 320 + Math.round(x); if (x < 1 || x > 318 || y < 1 || y > 178) return; G.A[q] = z_mez(G.A[q], i_K, 0.6); G.k[q] *= 0.75; G.A[q + 1] = z_mez(G.A[q + 1], I_CALL, 0.3); if (n > 14 && i === Math.floor(n / 2)) i_grieta(G, x, y, ang + (h(sem, 1, 821) > 0.5 ? 0.9 : -0.9), Math.floor(n / 2.4), sem + 1); } }

// i_llama: una llama (base en x, y) que baila, de alto 7·s; i_halo: el resplandor tramado alrededor; i_antorcha: la antorcha en su argolla de la pared; i_candil: el cuenco de aceite con su mecha
function i_llama(R, x, y, t, s = 1, k = 0) {
  const H = Math.round((6.8 + Math.sin(t * 11 + k * 3) * 1.1 + Math.sin(t * 17 + k) * 0.8) * s), col = [hex('#a8341c'), C.fuego, hex('#ffcf4a'), hex('#fffbe0')];
  for (let c = 0; c < 4; c++) for (let j = c === 0 ? -1 : 0; j <= H + (c === 0 ? 1 : 0); j++) { const u = Math.max(0, j / H), w = (u < 0.3 ? 0.6 + u * 1.7 : 1.12 * (1 - (u - 0.3) / 0.76)) * 2.6 * s * [1, 1, 0.66, 0.34][c] + (c === 0 ? 1 : 0), tope = [2, 1, 0.74, 0.5][c], dx = (Math.sin(t * 8.5 + k * 2 + u * 3) * 1.5 + Math.sin(t * 5.1 + k) * 0.7) * u * u * s; if (u > tope || w <= 0.2) continue; for (let i = -Math.round(w); i <= Math.round(w); i++) R.pset(Math.round(x + dx + i), y - j, col[c]); }
  const f = (t * 1.3 + k * 0.37) % 1; if (f < 0.7) R.pset(Math.round(x + Math.sin(t * 6 + k) * 2.4), Math.round(y - H - 2 - f * 8 * s), f < 0.35 ? C.fuegoL : C.brasa);
}

function i_halo(R, x, y, r, c, f, t) { const v = r * (1 + Math.sin(t * 9 + x) * 0.03); for (let j = -Math.ceil(v); j <= v; j++) for (let i = -Math.ceil(v); i <= v; i++) { const d = Math.hypot(i, j) / v; if (d >= 1) continue; const u = (1 - d) * (1 - d) * f, q = Math.floor(u * 9 + z_bay(x + i + 512, y + j + 512)) / 9; if (q > 0) R.pset(x + i, y + j, z_mez(R.pget(x + i, y + j), c, Math.min(0.8, q))); } }

function i_antorcha(R, x, y, t, k = 0) { R.rect(x - 2, y + 7, x + 2, y + 8, i_K); R.pset(x - 1, y + 7, hex('#8a8a96')); for (let j = 0; j < 13; j++) { R.pset(x - 1, y + j, i_K); R.pset(x, y + j, j < 3 ? C.maderaL : C.madera); R.pset(x + 1, y + j, C.maderaS); R.pset(x + 2, y + j, i_K); } R.rect(x - 2, y - 1, x + 3, y + 2, i_K); R.rect(x - 1, y - 1, x + 2, y + 1, C.maderaS); R.pset(x, y, C.brasa); R.pset(x + 1, y - 1, C.fuego); i_halo(R, x, y - 5, 17, C.fuego, 0.34, t); i_llama(R, x, y - 1, t, 1.25, k); }

function i_candil(R, x, y, t, k = 0) { i_halo(R, x, y - 7, 13, C.fuego, 0.3, t + k); for (const [j, a, b, c] of [[0, -4, 4, i_K], [-1, -5, 5, hex('#8a5030')], [-2, -6, 6, hex('#b87044')], [-3, -6, 6, hex('#d89a68')]]) { R.rect(x + a, y + j, x + b, y + j, c); R.pset(x + a, y + j, i_K); R.pset(x + b, y + j, i_K); } R.rect(x - 4, y - 4, x + 5, y - 4, i_K); R.pset(x + 7, y - 4, hex('#b87044')); i_llama(R, x + 4, y - 5, t, 0.95, k); }

// i_tinaja: una vasija de barro (centro x, base y, alto H) con su luz; rota 0–1: cuánto le falta por arriba, con el borde roto. i_tiestos: pedazos alrededor
function i_tinaja(R, x, y, H, o = {}) {
  const rota = o.rota ?? 0, W = o.w ?? H * 0.36, col = [hex('#e8b080'), hex('#c8804c'), hex('#9a5832'), hex('#6c3a24')], sem = o.sem ?? 1;
  for (let j = 0; j <= H * (1 - rota) + 2; j++) { const u = j / H, w = u < 0.62 ? W * (0.42 + 0.62 * Math.sin(Math.min(1, u / 0.5) * 1.5)) : u < 0.84 ? W * lerp(1, 0.46, (u - 0.62) / 0.22) : u < 0.94 ? W * 0.46 : W * 0.66;
    for (let i = -Math.round(w); i <= Math.round(w); i++) { const corte = H * (1 - rota) - (rota ? 1.5 + Math.abs(((i + sem * 3 + 40) % 7) - 3) * 1.1 : 0); if (rota && j > corte) continue; const b = Math.abs(i) >= Math.round(w) || j === 0 || (!rota && j >= H) || (rota && j > corte - 1), d = i / Math.max(1, w); R.pset(x + i, y - j, b ? i_K : u > 0.52 && u < 0.58 ? hex('#4a6a78') : d < -0.45 ? col[0] : d < 0.2 ? col[1] : d < 0.65 ? col[2] : col[3]); } }
}

function i_tiestos(R, x, y, w, n, sem) { for (let k = 0; k < n; k++) { const a = Math.round(x + (h(k, sem, 825) - 0.5) * w), b = Math.round(y - h(k, sem, 826) * 3), g = 2 + Math.floor(h(k, sem, 827) * 3); for (let i = 0; i < g + 2; i++) R.pset(a + i, b + 1, i_K); for (let i = 0; i < g; i++) { R.pset(a + i, b, hex('#c8804c')); if (i < g - 1) R.pset(a + i + (k & 1), b - 1, hex('#e8b080')); } } }

// i_cascotes: un montón de pedazos de piedra apoyados en y (x0–x1, alto H), cada uno con su luz y su sombra; i_piedra: UN BLOQUE SUELTO de w × H con la base en y (el que se pasa de mano en mano)
export function i_piedra(R, x, y, w = 12, H = 9, k = 1) { const c = I_CAL[k % 5]; for (let j = 0; j < H; j++) for (let i = 0; i < w; i++) { const b = i === 0 || j === 0 || i === w - 1 || j === H - 1; if ((i === 0 || i === w - 1) && (j === 0 || j === H - 1)) continue; R.pset(Math.round(x + i), Math.round(y - H + 1 + j), b ? i_K : j === 1 ? I_CALL : j === H - 2 || i === w - 2 ? I_CALO : h(i, j, k + 830) > 0.88 ? z_mez(c, I_CALO, 0.5) : c); } }

function i_cascotes(R, x0, x1, y, H, sem, o = {}) { const n = Math.round((x1 - x0) * H / (o.g ?? 22)); for (let k = 0; k < n; k++) { const u = h(k, sem, 831), f = k / n, x = lerp(x0, x1, 0.5 + (u - 0.5) * (1 - f * 0.75)), b = y - f * H * (1 - Math.abs(u - 0.5) * 0.6); i_piedra(R, Math.round(x - 4), Math.round(b), 5 + Math.floor(h(k, sem, 832) * 7), 4 + Math.floor(h(k, sem, 833) * 5), k + sem); } }

// i_cesto: el capazo de esparto; i_rollo: la soga enrollada; i_palo: una palanca o un puntal de (x0, y0) a (x1, y1) de grueso g; i_tela: la telaraña de un rincón (sx, sy: hacia dónde abre)
function i_cesto(R, x, y, w, H, o = {}) { const c = [hex('#d8b070'), hex('#b08848'), hex('#7c5a2c')]; for (let j = 0; j < H; j++) { const m = Math.round(w / 2 - (j < 2 ? 0 : (j / H) * 2.4)) - (j === H - 1 ? 1 : 0); for (let i = -m; i <= m; i++) R.pset(x + i, y - H + 1 + j, Math.abs(i) === m || j === H - 1 ? i_K : j === 0 ? c[0] : ((i + (j >> 1) * 2 + 40) % 4 < 2) === (j % 2 === 0) ? (i < m * 0.3 ? c[0] : c[1]) : (i < 0 ? c[1] : c[2])); } if (o.lleno) i_cascotes(R, x - w / 2 + 2, x + w / 2 - 2, y - H + 1, 5, o.lleno, { g: 14 }); }

function i_rollo(R, x, y, r) { for (let k = 0; k < 4; k++) for (let a = 0; a < 6.3; a += 0.12) { const X = Math.round(x + Math.cos(a) * r * (1 - (k & 1) * 0.08)), Y = Math.round(y - 2 - k * 2 + Math.sin(a) * r * 0.36); R.pset(X, Y + 1, i_K); R.pset(X, Y, Math.floor(a * 5) % 2 ? hex('#d8b878') : hex('#a07c44')); } R.linea(x + r - 1, y - 6, x + r + 9, y, hex('#c8a468')); R.linea(x + r - 1, y - 5, x + r + 9, y + 1, i_K); }

function i_palo(R, x0, y0, x1, y1, g = 2, col = [C.maderaL, C.madera, C.maderaS]) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0)), v = Math.abs(y1 - y0) > Math.abs(x1 - x0); for (const b of [1, 0]) for (let i = 0; i <= n; i++) { const x = Math.round(lerp(x0, x1, i / n)), y = Math.round(lerp(y0, y1, i / n)); for (let j = -b; j < g + b; j++) R.pset(v ? x + j : x, v ? y : y + j, b ? i_K : j === 0 ? col[0] : j === g - 1 && g > 1 ? col[2] : h(i >> 2, j, 834) > 0.8 ? col[2] : col[1]); } }

function i_tela(R, x, y, sx, sy, r) { const c = hex('#c8ccd8'); for (let k = 0; k < 4; k++) { const a = k / 3 * 1.57; for (let i = 0; i < r; i += 2) { const X = Math.round(x + sx * Math.cos(a) * i), Y = Math.round(y + sy * Math.sin(a) * i); R.pset(X, Y, z_mez(R.pget(X, Y), c, 0.4)); } } for (let q = 4; q < r; q += 4) for (let a = 0; a < 1.57; a += 0.8 / q) { const b = q * (1 - Math.sin((a * 3 / 1.57 % 1) * 3.14) * 0.16), X = Math.round(x + sx * Math.cos(a) * b), Y = Math.round(y + sy * Math.sin(a) * b); if ((X + Y) % 2) R.pset(X, Y, z_mez(R.pget(X, Y), c, 0.42)); } }

// i_polvo: polvo y piedrecitas que caen desde y0 hasta el suelo y1 por x0–x1 (u 0–1: cuánto); i_motas: motas que flotan en la luz
function i_polvo(R, x0, x1, y0, y1, t, u, sem = 1, n = 40) { for (let k = 0; k < n * u; k++) { const v = 0.55 + h(k, sem, 840) * 0.6, f = (t * v + h(k, sem, 841)) % 1, g = f * f, x = Math.round(lerp(x0, x1, h(k, sem, 842)) + Math.sin(f * 5 + k) * 1.5 + (h(k, sem, 843) - 0.5) * 10 * f), y = Math.round(lerp(y0, y1, g)); R.pset(x, y, k % 5 === 0 ? I_CALL : k % 3 ? I_CAL[3] : I_CAL[0]); if (k % 4 === 0) R.pset(x, y - 1, I_CAL[3]); if (k % 9 === 0) { R.pset(x + 1, y, I_CALO); R.pset(x + 1, y - 1, I_CAL[1]); } } }

function i_motas(R, x0, x1, y0, y1, t, n, sem = 1) { for (let k = 0; k < n; k++) { const x = Math.round(lerp(x0, x1, (h(k, sem, 845) + t * 0.012 * (k % 2 ? 1 : -1) + 1) % 1) + Math.sin(t * 0.8 + k) * 3), y = Math.round(lerp(y0, y1, (h(k, sem, 846) + t * 0.02 + 1) % 1)), v = Math.sin(t * 1.7 + k * 2.3); if (v > 0.1) R.pset(x, y, z_mez(R.pget(x, y), I_CALL, v > 0.7 ? 0.6 : 0.32)); } }

// la fábrica de vistas: cada lienzo se pinta la primera vez que se pide; I_FOTO guarda el fotograma sin personajes, de donde <x>Delante repone lo que los tapa
const I_LIENZOS = new Map(), I_FOTO = new Uint32Array(57600);

function i_lienzo(R, clave, hacer) { let G = I_LIENZOS.get(clave); if (!G) { G = i_nuevo(); R.recorte(null); hacer(R, G, i_pon(G)); for (let i = 0; i < 57600; i++) if (G.w[i]) G.m[i] = i >= 320 && G.w[i - 320] ? G.m[i - 320] : Math.floor(i / 320); I_LIENZOS.set(clave, G); } return G; }

const i_repone = (R, x0, y0, x1, y1, f) => { for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) if (!f || f(x, y)) R.pset(x, y, I_FOTO[y * 320 + x]); };

const i_apunta = (R, v) => { for (const b of i_BASES[v] ?? []) R.base(...b); };

// i_cuarto: el cuarto sin salida (la caja en perspectiva, con el fondo en x 70–250, y 40–124), y la losa del techo que se corre
const I_VC = [160, 84], i_rCuarto = i_rayo(160, 84, [{ id: 't', n: [0, -1], c: 44 }, { id: 's', n: [0, 1], c: 40 }, { id: 'i', n: [-1, 0], c: 90 }, { id: 'd', n: [1, 0], c: 90 }]);

const i_enTrampa = (r) => r.p?.id === 't' && r.d > 0.62 && r.d < 0.87 && Math.abs(r.u) < 21;

function i_cuartoFijo(R, G, P) {
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const r = i_rCuarto(x, y), ao = 0.6 + 0.4 * Math.min(1, r.e * 5.5), z = r.d * 200, id = r.p?.id;
    if (!id) i_hilada(P, x, y, r.u + 400, r.v + 44, 38, 21, 5, { k: ao, j: 1.1 });
    else if (id === 'i' || id === 'd') i_hilada(P, x, y, z + (id === 'i' ? 0 : 70), (id === 'i' ? -r.u : r.u) + 44, 40, 21, id === 'i' ? 6 : 7, { k: ao * 0.86, j: 0.8 });
    else if (id === 't') { // el techo: tres filas de losas inmensas; la del centro es la que se corre
      const f = r.d > 0.87 ? 0 : r.d > 0.62 ? 1 : 2, z0 = [1, 0.87, 0.62][f], z1 = [0.87, 0.62, 0.3][f], cortes = [[-200, -52, 4, 58, 200], [-200, -68, -21, 21, 66, 200], [-200, -30, 38, 200]][f]; let q = 0; while (r.u >= cortes[q + 1]) q++;
      i_sil(P, x, y, r.u - cortes[q], cortes[q + 1] - cortes[q], (z0 - r.d) * 150, (z0 - z1) * 150, 60 + f * 7 + q, { k: ao * 0.8, j: 0.8 }); }
    else { // el suelo: losas gastadas, arena en las juntas y huellas
      i_hilada(P, x, y, r.u + 500, z, 46, 26, 8, { k: ao * 0.95, j: 0.8 }); const a = i_vn(x, y * 2.4, 22, 850), i = y * 320 + x; if (a > 0.6 && h(x, y, 851) < (a - 0.55) * 4) { G.A[i] = h(x, y, 852) > 0.5 ? C.arena : C.arenaL; G.nx[i] = G.ny[i] = 0; } }
  }
  // lo que han dejado: el hollín, las grietas, las marcas rojas de los canteros (una raya con sus triángulos), los agujeros donde probaron la palanca
  for (const [cx, cy, rx, ry] of [[96, 78, 9, 22], [226, 74, 8, 24]]) for (let y = cy - ry; y <= cy + ry; y++) for (let x = cx - rx; x <= cx + rx; x++) { const d = Math.hypot((x - cx) / rx, (y - cy) / ry); if (d < 1 && z_bay(x, y) < (1 - d) * 0.9) G.A[y * 320 + x] = z_mez(G.A[y * 320 + x], hex('#3a2c2c'), 0.5); }
  i_grieta(G, 118, 42, 1.4, 30, 2); i_grieta(G, 243, 60, 2.2, 18, 9); i_grieta(G, 30, 44, 1.1, 34, 4); i_grieta(G, 296, 90, 1.9, 30, 6); i_grieta(G, 210, 8, 2.6, 26, 12);
  i_obj(R, G, () => {
    const ro = hex('#b04a30'), roS = hex('#8a3a2a'); for (let x = 128; x < 196; x++) if (h(x, 1, 855) > 0.18) R.pset(x, 97 + (h(x >> 4, 2, 855) > 0.6 ? 1 : 0), ro); for (const x of [140, 164, 186]) { R.linea(x - 4, 96, x, 89, ro); R.linea(x + 4, 96, x, 89, roS); }
    for (const [x, y] of [[86, 101], [89, 104], [206, 108], [210, 106], [240, 98]]) { R.rect(x, y, x + 2, y + 1, I_JUN); R.pset(x, y + 2, I_CALL); R.pset(x - 1, y - 1, I_CALO); }
  }, 1);
  const p = R.usar(G.A); i_tela(R, 71, 41, 1, 1, 15); i_tela(R, 249, 41, -1, 1, 12); R.usar(p);
  // las vasijas rotas, el capazo con las herramientas, la soga, una tabla y las palancas apoyadas en la pared
  i_oscuro(G, 84, 131, 24, 4); i_oscuro(G, 238, 133, 26, 5); i_oscuro(G, 48, 152, 26, 5); i_oscuro(G, 276, 156, 26, 5);
  i_obj(R, G, () => { i_palo(R, 232, 129, 244, 84, 2, [hex('#e0a070'), hex('#b87038'), hex('#7a4424')]); i_palo(R, 242, 131, 247, 90, 2);
    i_tinaja(R, 80, 130, 27, { w: 9 }); i_tinaja(R, 98, 131, 22, { rota: 0.4, w: 9, sem: 2 }); i_tiestos(R, 108, 134, 26, 9, 3); i_tinaja(R, 226, 131, 24, { rota: 0.3, w: 9, sem: 4 }); i_tiestos(R, 214, 134, 18, 6, 5);
    i_cesto(R, 258, 142, 21, 13, { lleno: 3 }); i_rollo(R, 44, 151, 11); i_tiestos(R, 66, 147, 20, 6, 9); i_cascotes(R, 262, 292, 160, 8, 7);
    i_palo(R, 20, 160, 74, 157, 3); }, 1);
}

function i_cuarto(R, t, o) {
  const G = i_copia(i_lienzo(R, 'cuarto general', i_cuartoFijo)), P = i_pon(G), u = Math.max(0, Math.min(1, o.trampilla ?? 0)), mov = u > 0.01 && u < 0.99, tq = Math.floor(t * 12), tem = mov ? (h(tq, 1, 860) - 0.5) * 0.9 : 0, corre = u * 40 + tem;
  // LA TRAMPILLA: el hueco (el canto de la losa del techo, la galería de arriba, azul) y la losa que se mete hacia la derecha
  for (let y = 9; y <= 37; y++) for (let x = 122; x <= 198; x++) {
    const r = i_rCuarto(x, y); if (!i_enTrampa(r)) continue;
    if (r.u >= -21 + corre) { const fu = r.u + 21 - corre; i_sil(P, x, y, fu, 60, (0.87 - r.d) * 150, 37.5, 71, { k: 0.8 + 0.12 * Math.min(1, u * 6), j: 0.8 }); if (u > 0.02 && fu < 2.4) P(x, y, fu < 1.2 ? I_CUAL : I_CUA[1], -118, 0, 1.25); continue; }
    if (u > 0.02 && r.u > -21 + corre - 2.4) { P(x, y, C.hondo1, 0, 0, 0.5); continue; }   // la sombra de la losa
    const alto = (32.5 - y), lado = Math.abs(r.u) > 18.6;   // por el hueco: el canto del fondo y, encima, el pasillo de arriba
    if (alto < 8 && !lado) i_sil(P, x, y, (x - 100) % 24, 24, alto, 8, 200 + Math.floor((x - 100) / 24), { k: 0.95, j: 0.8 });
    else if (lado) P(x, y, h(x, y >> 1, 861) > 0.7 ? I_CAL[3] : I_CALO, r.u < 0 ? 100 : -100, 0, 0.8);
    else { const v = i_vn(x, y, 7, 862), luz = 1 - Math.hypot((x - 157) / 20, (y - 15) / 12); P(x, y, luz > 0.5 + z_bay(x, y) * 0.5 ? hex('#b8d0e8') : luz > 0.2 + z_bay(x, y) * 0.6 ? C.hondo3 : (y + 2) % 7 === 0 || (x + (y > 18 ? 5 : 0)) % 15 === 0 ? C.hondo0 : v > 0.55 ? C.hondo1 : C.hondo2, 0, 0, 0.4, 0, 0.34); }
  }
  // el montoncito de polvo que se va formando debajo
  if (u > 0) for (let i = -12; i <= 12; i++) { const a = Math.round(5 * u * (1 - Math.abs(i) / 12.5) + h(i, 3, 863)); for (let j = 0; j < a; j++) P(160 + i, 151 - j, j === a - 1 ? I_CALL : h(i, j, 864) > 0.6 ? I_CAL[3] : I_CAL[0]); }
  const focos = [...(o.focos ?? [[92, 118, 84, 0.75], [226, 122, 76, 0.6]]), [120, 140, 60, 0.6]]; if (u > 0) focos.push([160, 34, 44, 0.35 * u]);
  i_alumbra(R, G, focos, t, 0.15);
  // el hilo de luz fría que baja por el hueco, con su mancha en el suelo
  if (u > 0.05) { const f = Math.min(1, (u - 0.05) * 1.6), x0 = 139, w = u * 32; for (let y = 33; y <= 153; y++) { const q = (y - 33) / 120, a = x0 - q * 4, b = x0 + w + q * 8; for (let x = Math.floor(a); x <= b; x++) { const m = Math.min(1, Math.min(x - a, b - x) / 5), v = m * f * (0.34 - q * 0.17) * (0.85 + 0.15 * Math.sin(x * 0.7 + t * 1.3)); if (v > z_bay(x, y) * 0.32) R.pset(x, y, z_mez(R.pget(x, y), hex('#cfe0f0'), 0.24)); } }
    for (let i = -20; i <= 26; i++) for (let j = -3; j <= 3; j++) if (Math.hypot(i / 22, j / 3.4) < 0.4 + 0.6 * f && z_bay(i + 40, j + 8) < 0.62 * f) R.pset(154 + i, 153 + j, z_mez(R.pget(154 + i, 153 + j), hex('#e8f0f0'), 0.3)); }
  i_candil(R, 118, 146, t, 2); i_humo(R, 122, 132, t, 3);
  // un ratoncito que corre por el pie de la pared del fondo
  { const c = (t * 0.13) % 1, a = c < 0.5 ? c * 2 : 2 - c * 2, x = Math.round(lerp(130, 206, Math.min(1, Math.max(0, a * 1.4 - 0.2)))), q = a * 1.4 - 0.2 > 0 && a * 1.4 - 0.2 < 1; i_raton(R, x, 127, t, c < 0.5 ? 1 : -1, q); }
  i_motas(R, 60, 260, 40, 150, t, 26, 3);
  if (u > 0) i_polvo(R, 137, 139 + 34 * u, 33, 150, t, mov ? 1 : 0.35, 2, 46);
  return { suelo: 154, sueloFondo: 130, libre: [84, 236], techo: 36, trampilla: [128, 12, 192, 33], hueco: [129, 12, Math.round(130 + corre * 1.4), 33], candil: [122, 139], sitios: [100, 153, 215], luz: [160, 152], paredes: { fondo: [70, 40, 250, 124], izquierda: 70, derecha: 250 } };
}

// i_humo: el hilo de humo de una llama; i_raton: un ratón de 7 px que corre (o se para y mueve el hocico); i_bicho: un escarabajo de 5 px
function i_humo(R, x, y, t, k = 0) { for (let j = 0; j < 26; j++) { const f = j / 26, X = Math.round(x + Math.sin(t * 2.2 + j * 0.28 + k) * (1 + f * 3)), Y = y - j; if (z_bay(X, Y + Math.floor(t * 6)) < 0.55 - f * 0.45) R.pset(X, Y, z_mez(R.pget(X, Y), hex('#9a94a8'), 0.38 * (1 - f) + 0.1)); } }

function i_raton(R, x, y, t, d = 1, corre = true) { const c = hex('#8a7a70'), l = hex('#b8a898'), b = corre ? Math.floor(t * 12) % 2 : 0; for (let i = 0; i < 6; i++) { R.pset(x + d * i, y - 2 - (i > 0 && i < 4 ? 1 : 0), l); R.pset(x + d * i, y - 1, c); if (i < 5) R.pset(x + d * i, y - 2, c); } R.pset(x + d * 4, y - 4, l); R.pset(x + d * 5, y - 2, i_K); R.pset(x + d * 6, y - 1, hex('#e8a0a0')); R.pset(x + d * (1 + b), y, i_K); R.pset(x + d * (4 - b), y, i_K); for (let i = 1; i < 6; i++) R.pset(x - d * i, y - 1 - Math.round(Math.sin(t * 9 + i) * 0.7), hex('#c89898')); }

function i_bicho(R, x, y, t, d = 1) { R.rect(x, y - 2, x + 3, y - 1, hex('#2a5a6a')); R.pset(x + 1, y - 2, hex('#6ac0c0')); R.pset(d > 0 ? x + 4 : x - 1, y - 1, i_K); const b = Math.floor(t * 10) % 2; R.pset(x + b, y, i_K); R.pset(x + 2 + b, y, i_K); }

// i_cuartoDelante: el primer término (dos sillares caídos en las esquinas de abajo) y, por encima de los personajes, el polvo que cae y la luz
function i_cuartoDelante(R, t, o) {
  const u = Math.max(0, Math.min(1, o.trampilla ?? 0)), mov = u > 0.01 && u < 0.99;
  i_primero(R, [[-6, 152, 34, 26], [24, 164, 22, 16], [288, 150, 36, 30], [270, 166, 22, 14]], o.focos?.[0] ?? [160, 130]);
  if (u > 0) i_polvo(R, 139, 141 + 30 * u, 40, 152, t + 0.37, mov ? 0.9 : 0.2, 7, 22);
}

// i_primero: bloques en sombra de primer término [[x, y, w, h], …], azules, con el canto de arriba y el que mira a la luz encendidos
function i_primero(R, L, foco) { L.forEach(([x0, y0, w, H], n) => { for (let j = 0; j < H; j++) for (let i = 0; i < w; i++) { const x = x0 + i, y = y0 + j; if (y > 179) continue; const izq = foco[0] < x0 + w / 2, q = izq ? i : w - 1 - i, mord = i + j < 2 + h(n, 1, 870) * 3 || w - 1 - i + j < 2 + h(n, 2, 870) * 4; if (mord) continue;
  const b = i === 0 || j === 0 || i === w - 1, v = i_vn(x, y, 6, 871), g = h(x, y, 872); R.pset(x, y, b ? i_K : j < 3 ? (g > 0.75 ? hex('#8a7058') : hex('#a88a62')) : q < 3 ? (z_bay(x, y) > 0.4 ? hex('#8a6c50') : hex('#5a4c50')) : j === 3 ? hex('#5a4c50') : v > 0.6 ? hex('#3c3a50') : g > 0.94 ? hex('#5a5468') : (i * 0.8 + j * 1.7 + n * 5) % 12 < 1 && v < 0.5 ? hex('#242840') : hex('#303248')); } }); }

// i_roca: la roca natural y los cimientos en corte: capas onduladas de caliza con sus conchas redondas y sus fisuras; i_adobes: el corazón de la pirámide en corte: ladrillos de barro puestos sobre arena
function i_roca(P, x, y, k = 1, a = 0.1) {
  const v = y + Math.sin(x * 0.031) * 4 + Math.sin(x * 0.09 + 2) * 1.6, f = Math.floor(v / 9), fv = v - f * 9, m = i_vn(x, y * 1.6, 9, 880), g = h(x, y, 881);
  let c = [hex('#a88a62'), hex('#94764e'), hex('#b49870'), hex('#8a6e4c')][Math.floor(h(f, 2, 882) * 4)], ny = 0; if (m > 0.6) c = z_mez(c, hex('#5e4632'), (m - 0.6) * 1.4); else if (m < 0.3) c = z_mez(c, hex('#e0c898'), 0.25);
  if (fv < 1) { c = z_mez(c, hex('#4a3628'), 0.55); ny = 90; } else if (fv < 2) { c = z_mez(c, hex('#ecd8ac'), 0.3); ny = -90; } if (g > 0.95) c = z_mez(c, hex('#4a3628'), 0.4); else if (g < 0.03) c = hex('#e0cca0');
  const cx = Math.floor(x / 13), cy = Math.floor(y / 9), qx = cx * 13 + 3 + h(cx, cy, 883) * 7, qy = cy * 9 + 3 + h(cx, cy, 884) * 4, d = Math.hypot((x - qx) / 1.6, y - qy); if (h(cx, cy, 885) > 0.62 && d < 1.9) c = d < 0.7 ? hex('#6a5038') : d < 1.3 ? hex('#e4d0a4') : hex('#7a5e40');   // las conchas (numulites)
  P(x, y, c, 0, ny, k, 0, a);
}

function i_adobes(P, x, y, k = 1, a = 0.1, dy = 0) {   // dy: cuánto se comban las hiladas (la bóveda)
  const yy = y + dy, f = Math.floor(yy / 5), fy = yy - f * 5, uu = x + (f & 1) * 5 + Math.floor(h(f, 1, 886) * 4), l = Math.floor(uu / 11), fx = uu - l * 11, z = h(l, f, 887), g = h(x, y, 888);
  if (fy === 0 || fx === 0) { P(x, y, g > 0.5 ? C.arenaS : C.arenaSS, 0, 0, k * 0.8, 0, a); return; }
  let c = z > 0.85 ? C.adobeS : z > 0.4 ? C.adobe : z > 0.12 ? z_mez(C.adobe, C.adobeS, 0.5) : C.adobeL; if (g > 0.9) c = z_mez(c, C.adobeSS, 0.5); else if (g < 0.06) c = hex('#d8bc80'); if (fy === 1) c = z_mez(c, C.adobeL, 0.4); else if (fy === 4) c = z_mez(c, C.adobeSS, 0.4);
  P(x, y, c, 0, fy === 1 ? -80 : fy === 4 ? 80 : 0, k, 0, a);
}

// i_canto: el borde de un corte: una raya clara de 2 px con su contorno oscuro (de x0 a x1, hacia abajo si d = 1, hacia arriba si d = −1)
const i_canto = (P, x0, x1, y, d = 1) => { for (let x = x0; x <= x1; x++) { P(x, y - d, i_K, 0, 0, 1, 0, 0.1); P(x, y, h(x >> 1, y, 890) > 0.2 ? I_CALL : I_CAL[1], 0, -d * 60, 1, 0, 0.3); P(x, y + d, I_CAL[h(x >> 3, y, 891) > 0.5 ? 0 : 3], 0, -d * 40, 1, 0, 0.2); } };

// i_pozos: la galería de los dos pozos falsos: la pared del fondo con el pasillo que sigue, el suelo visto desde arriba con las dos bocas y, por delante, el corte
const I_POZO = [[84, 124], [196, 236]], I_FP = 159;   // las bocas y dónde empieza su fondo

const i_xPozo = (n, y) => { const u = Math.max(0, Math.min(1, (y - 108) / 14)); return [lerp(I_POZO[n][0] + 5, I_POZO[n][0], u), lerp(I_POZO[n][1] - 5, I_POZO[n][1], u)]; };

function i_pozosFijo(R, G, P) {
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    if (y < 14) i_sil(P, x, y, (x + 30) % 74, 74, y + 12, 26, 300 + Math.floor((x + 30) / 74), { k: 0.75 - (13 - y) * 0.015, j: 1.2 });   // las losas del techo
    else if (y < 98) i_hilada(P, x, y, x + 300, y - 14, 42, 21, 15, { k: (0.62 + 0.38 * Math.min(1, (y - 14) / 16)) * (y > 92 ? 0.8 : 1) });
    else if (y < 124) { const z = (y - 98) / 26, u = (x - 160) * (1.16 - z * 0.16); i_hilada(P, x, y, u + 600, Math.pow(z, 0.8) * 60, 44, 20, 16, { k: 0.74 + 0.26 * Math.min(1, z * 4), j: 0.9 }); const a = i_vn(x, y * 3, 20, 892), i = y * 320 + x; if (a > 0.62 && h(x, y, 893) < (a - 0.58) * 4) { G.A[i] = h(x, y, 894) > 0.4 ? C.arena : C.arenaL; G.nx[i] = G.ny[i] = 0; } }
    else if (y < 145) i_hilada(P, x, y, x + 100, y - 126, 34, 19, 17, { k: 0.66, a: 0.07 });
    else i_roca(P, x, y, 0.8 - (y - 145) * 0.006, 0.07);
  }
  // los tres pilares adosados y, entre ellos, el pasillo que sigue hacia lo oscuro
  for (const x0 of [14, 146 - 16, 178, 292]) for (let y = 14; y < 99; y++) for (let i = 0; i < 12; i++) { const fv = (y - 14) % 28; i_sil(P, x0 + i, y, i, 12, fv, 28, 340 + x0 + Math.floor((y - 14) / 28), { k: i > 9 ? 0.75 : 1.06, j: 1 }); if (i === 11) G.k[y * 320 + x0 + i + 1] *= 0.5; if (y > 94) P(x0 + i, y, y === 95 ? I_CALL : I_CAL[3], 0, y === 95 ? -110 : 60); }
  const ry = i_rayo(160, 74, [{ id: 't', n: [0, -1], c: 8 }, { id: 's', n: [0, 1], c: 9 }, { id: 'i', n: [-1, 0], c: 6 }, { id: 'd', n: [1, 0], c: 6 }]);
  for (let y = 38; y < 98; y++) for (let x = 143; x < 178; x++) { const r = ry(x, y), id = r.p?.id, o = { k: 0.45 + 0.5 * (1 - r.d), j: 0.5, a: 0.02 }; if (!id) P(x, y, h(x, y, 895) > 0.6 ? C.hondo3 : C.hondo2, 0, 0, 0.6, 0, 0.2); else if (id === 's' || id === 't') i_sil(P, x, y, r.u + 6, 12, (r.d * 60) % 8, 8, 370 + Math.floor(r.d * 7.5), o); else i_hilada(P, x, y, r.d * 60, (id === 'i' ? -r.u : r.u) + 8, 10, 4.3, 18, o); }
  for (let y = 36; y < 98; y++) for (const x of [142, 178]) P(x, y, i_K, 0, 0, 0.8); for (let x = 128; x < 192; x++) for (let y = 30; y < 38; y++) i_sil(P, x, y, x - 128, 64, y - 30, 8, 377, { k: 1.05 });
  i_canto(P, 0, 319, 124);
  // los pozos: la pared del fondo de sillares, el costado en sombra, y el suelo de roca ¡a un metro!, con sus piedras
  for (const n of [0, 1]) { const [a, b] = I_POZO[n];
    for (let y = 108; y <= 167; y++) { const [xa, xb] = i_xPozo(n, Math.min(y, 122)), fa = a + 5, fb = b - 5; for (let x = Math.round(xa); x <= Math.round(xb); x++) { const pr = (y - 108) / 50;
      if (y > I_FP) { const z = (y - I_FP) / 8; P(x, y, h(x, y, 896) > 0.85 ? I_CAL[2] : h(x >> 1, y, 897) > 0.7 ? hex('#8a6c48') : hex('#b8986a'), 0, -70, 0.9 + z * 0.1, 0, 0.1); }
      else if (x < fa || x > fb) { const q = x < fa; if (y - 108 < (q ? fa - x : x - fb) * 2.8) continue; i_sil(P, x, y, 5, 10, (y - 108) % 13, 13, 380 + n * 9 + Math.floor((y - 108) / 13), { k: (q ? 0.42 : 0.8) * (n ? 0.6 : 1) * (1 - pr * 0.3), j: 1 }); }
      else i_hilada(P, x, y, x + n * 31, y - 108, 17, 13, 19 + n, { k: (n ? 0.5 : 0.82) - pr * (n ? 0.1 : 0.42), j: 1 }); } }
    for (let y = 108; y <= 122; y++) { const [xa, xb] = i_xPozo(n, y); for (const [x, d] of [[Math.round(xa) - 1, -1], [Math.round(xb) + 1, 1]]) { P(x, y, i_K); P(x + d, y, I_CALL, d * 60, -90, 1.1); P(x + d * 2, y, I_CAL[0], 0, -60, 1.05); } }
    for (let x = a + 3; x <= b - 3; x++) { P(x, 107, i_K); P(x, 106, I_CALL, 0, -100, 1.1); P(x, 105, I_CAL[2], 0, -60, 1.05); }
    for (let y = 124; y <= 168; y++) for (const [x, d] of [[a - 1, -1], [b + 1, 1]]) { P(x, y, i_K, 0, 0, 1, 0, 0.1); P(x + d, y, I_CALL, 0, 0, 1, 0, 0.22); P(x + d * 2, y, I_CAL[1], 0, 0, 1, 0, 0.12); } for (let x = a - 2; x <= b + 2; x++) { P(x, 168, i_K, 0, 0, 1, 0, 0.1); P(x, 169, I_CALL, 0, 0, 1, 0, 0.22); P(x, 170, I_CAL[3], 0, 0, 1, 0, 0.12); }
    for (let x = a + 1; x < b; x++) for (const y of [123, 124, 125, 126]) if (y > 122) { i_hilada(P, x, y, x + n * 31, y - 108, 17, 13, 19 + n, { k: n ? 0.42 : 0.72, j: 1 }); } }
  // los trastos: el capazo, la soga atada a un palo cruzado, las tinajas rotas, los cascotes del fondo de los pozos y el hollín
  i_oscuro(G, 30, 118, 26, 4); i_oscuro(G, 268, 110, 26, 4); i_oscuro(G, 166, 119, 20, 4);
  i_obj(R, G, () => { i_tinaja(R, 262, 109, 28, { w: 10, sem: 3 }); i_tinaja(R, 282, 111, 22, { rota: 0.42, w: 9, sem: 6 }); i_tiestos(R, 274, 115, 26, 8, 4); i_tinaja(R, 112, 104, 18, { rota: 0.25, w: 7, sem: 8 }); i_cesto(R, 28, 117, 22, 13, { lleno: 5 }); i_rollo(R, 158, 119, 9); i_palo(R, 46, 103, 52, 58, 2, [hex('#e0a070'), hex('#b87038'), hex('#7a4424')]);
    i_cascotes(R, 88, 101, 166, 5, 11, { g: 14 }); i_tiestos(R, 116, 164, 10, 4, 13); i_cascotes(R, 224, 235, 166, 6, 15, { g: 14 }); }, 1, 0.04);
  i_grieta(G, 60, 16, 1.5, 30, 21); i_grieta(G, 232, 34, 1.8, 26, 23); i_grieta(G, 150, 147, 1.2, 26, 25); i_grieta(G, 270, 130, 1.7, 34, 27); i_grieta(G, 30, 140, 1.4, 28, 29);
  const p = R.usar(G.A); i_tela(R, 27, 15, 1, 1, 13); i_tela(R, 291, 15, -1, 1, 13); i_tela(R, 235, 127, -1, 1, 9); R.usar(p);
}

function i_pozos(R, t, o) {
  const G = i_lienzo(R, 'pozos general', i_pozosFijo), focos = [...(o.focos ?? []), [70, 62, 78, 0.72], [240, 62, 74, 0.68]]; if (!o.focos) focos.push([98, 116, 46, 0.4]); focos.push([104, 158, 24, 0.4]);
  i_alumbra(R, G, focos, t, 0.17);
  i_antorcha(R, 70, 66, t, 1); i_antorcha(R, 240, 66, t, 5); i_humo(R, 70, 56, t, 1); i_humo(R, 240, 56, t, 4);
  // lejos, por el pasillo, una lucecita que se mueve: alguien más anda perdido
  { const f = (t * 0.06 + 0.3) % 1, x = Math.round(157 + Math.sin(t * 0.7) * 3), y = Math.round(76 - f); if (Math.sin(t * 0.5) > -0.5) { i_halo(R, x, y, 7, C.fuego, 0.6, t); R.pset(x, y, C.fuegoL); R.pset(x, y - 1, C.fuego); } }
  // la piedra: sale de la mano, da en el fondo enseguida, bota dos veces y se queda (o.piedra 0–1)
  let piedra = null; if (o.piedra != null) { const u = Math.max(0, Math.min(1, o.piedra)), q = Math.min(1, u / 0.5), b = Math.max(0, (u - 0.5) / 0.5), x = lerp(92, 103, q) + b * 9, y = q < 1 ? lerp(103, 163, q * q) : 163 - Math.abs(Math.sin(Math.min(1, b * 1.1) * Math.PI * 2)) * 11 * (1 - b); piedra = [Math.round(x), Math.round(y)]; i_piedra(R, piedra[0] - 2, piedra[1], 6, 5, 2);
    if (q >= 1 && b < 0.8) for (let k = 0; k < 14; k++) { const a = h(k, 1, 898) * 3.14, r = b * (8 + h(k, 2, 898) * 12), X = Math.round(103 + Math.cos(a) * r), Y = Math.round(163 - Math.sin(a) * r * 0.7); if (h(k, 3, 898) > b) { R.pset(X, Y, I_CALL); R.pset(X + 1, Y, I_CAL[0]); } } }
  // el escarabajo del fondo, que echa a correr cuando cae la piedra
  { const u = o.piedra ?? 0, x = u > 0.5 ? 112 + (u - 0.5) * 16 : 112 + Math.sin(t * 0.8) * 3; i_bicho(R, Math.round(x), 165, u > 0.5 || Math.cos(t * 0.8) > 0.3 ? t : 0, u > 0.5 || Math.cos(t * 0.8) > 0 ? 1 : -1); }
  i_motas(R, 40, 280, 20, 120, t, 26, 5);
  return { suelo: 120, sueloFondo: 103, libre: [40, 262], pozo1: [84, 108, 124, 166], pozo2: [196, 108, 236, 166], fondo: 166, borde: 122, manoPozo: [212, 112], asoma: [66, 120], dentro: [208, 163], piedra };
}

// i_manoPozo(R, t, def, o): EL BRAZO QUE SALE DEL SEGUNDO POZO y dice que no: se llama ENTRE trampas() y trampasDelante(), que le tapa el resto. def, el personaje de dentro (su piel); o.x (216, el centro),
//   o.sube 0–1 (1): cuánto asoma; o.no 0–1 (1): cuánto se menea. Devuelve la mano [x, y]
export function i_manoPozo(R, t, def, o = {}) {
  const S = z_mez(def?.pal?.S ?? hex('#c08050'), hex('#ffc890'), 0.35), s = def?.pal?.S ?? hex('#9a6440'), Lz = z_mez(S, hex('#ffe8c0'), 0.6), u = o.sube ?? 1, a = Math.sin(t * 8) * 0.5 * (o.no ?? 1), x0 = o.x ?? 216, y0 = 128 + (1 - u) * 30, L = 14, hx = x0 + Math.sin(a * 0.6) * L, hy = y0 - Math.cos(a * 0.6) * L;
  for (const b of [3, 2]) for (let i = 0; i <= 30; i++) { const f = i / 30, x = lerp(x0, hx, f), y = lerp(y0, hy, f); for (let j = -b; j <= b; j++) R.pset(Math.round(x + j), Math.round(y), b === 3 ? i_K : j > 0 ? s : j === -2 ? Lz : S); }
  for (let j = 0; j < 4; j++) { const f = 0.62 - j * 0.07, x = lerp(x0, hx, f), y = lerp(y0, hy, f); for (let i = -3; i <= 3; i++) R.pset(Math.round(x + i), Math.round(y), Math.abs(i) === 3 || j === 0 || j === 3 ? i_K : i > 0 ? hex('#1f7a76') : hex('#6ae0d4')); }   // la pulsera
  const ix = Math.sin(a), iy = -Math.cos(a); for (const b of [1, 0]) for (let i = 3; i <= 11; i++) { const X = Math.round(hx + 1 + ix * i), Y = Math.round(hy - 3 + iy * i); if (b) R.rect(X - 1, Y - 1, X + 2, Y + 1, i_K); else { R.pset(X, Y, S); R.pset(X + 1, Y, i > 9 ? Lz : s); } }   // el índice
  for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) { const d = Math.hypot(i, j * 1.08); if (d <= 5) R.pset(Math.round(hx + i), Math.round(hy - 3 + j), d > 3.9 ? i_K : i > 1 && j > 0 ? s : i < -1 && j < 0 ? Lz : S); }
  for (const q of [-1, 1, 3]) R.pset(Math.round(hx + q), Math.round(hy - 2), z_mez(s, i_K, 0.35));   // los dedos doblados
  if ((o.no ?? 1) > 0.3 && u > 0.9) for (const d of [-1, 1]) { const v = Math.sin(t * 8) * d; if (v < 0.2) continue; for (let k = -2; k <= 2; k++) R.pset(Math.round(x0 + d * (13 + (2 - Math.abs(k)))), Math.round(hy - 11 + k * 2), hex('#fff4d0')); }   // el aire que mueve
  return [Math.round(hx), Math.round(hy - 3)];
}

// i_pozosDelante: el segundo pozo no está cortado (o.tapa2 false lo enseña): la roca y el canto del suelo tapan a quien está dentro; y unos sillares de primer término
const I_TAPA2 = i_nuevo(); let i_tapaHecha = false;

function i_pozosDelante(R, t, o) {
  if (o.tapa2 !== false) { if (!i_tapaHecha) { const P = i_pon(I_TAPA2); for (let y = 120; y < 180; y++) for (let x = 190; x < 243; x++) if (y < 145) i_hilada(P, x, y, x + 100, y - 126, 34, 19, 17, { k: 0.66, a: 0.07 }); else i_roca(P, x, y, 0.8 - (y - 145) * 0.006, 0.07); i_canto(P, 190, 242, 124); for (let x = 190; x < 243; x++) P(x, 122, I_CAL[2], 0, -60, 1.05); i_grieta(I_TAPA2, 214, 128, 1.5, 24, 33); i_tapaHecha = true; }
    i_alumbra(R, I_TAPA2, [...(o.focos ?? []), [70, 62, 78, 0.72], [240, 62, 74, 0.68], ...(o.focos ? [] : [[98, 116, 46, 0.4]]), [104, 158, 24, 0.4]], t, 0.17, { caja: [192, 122, 240, 171], si: (i) => i > 123 * 320 || (i % 320 > 195 && i % 320 < 237) }); }
  i_primero(R, [[-5, 158, 28, 24], [302, 154, 24, 28]], [160, 90]);
}

// i_agua: enciende el agua del lienzo (los píxeles con w): refleja lo que tiene encima, ondulado, y bajo cada foco pone una columna de brillos. o: c0 y c1 (cerca de la pared y lejos), cL (cresta), esp (cuánto refleja), f (cuánto se estira el reflejo), brillo; ver 0–1: cuánto se ve el fondo a través
function i_agua(R, G, focos, t, o = {}) {
  const B = R.buf, c0 = o.c0 ?? C.hondo1, c1 = o.c1 ?? C.aguaO, cL = o.cL ?? C.aguaL, esp = o.esp ?? 0.5, ff = o.f ?? 1, br = o.brillo ?? 1, ver = o.ver ?? 0, F = focos.filter(Boolean);
  for (let i = 0; i < 57600; i++) { if (!G.w[i]) continue; const x = i % 320, y = (i - x) / 320, m = G.m[i], d = y - m;
    const r = Math.sin(x * 0.09 + d * 0.9 - t * 1.6) + Math.sin(x * 0.23 - d * 0.6 + t * 2.3) * 0.6 + Math.sin(d * 1.9 + t * 3 + x * 0.03) * 0.5, sx = Math.max(0, Math.min(319, x + Math.round(r * 1.3))), sy = Math.max(0, m - 1 - Math.round(d * ff + r * 0.4));
    let c = z_mez(z_mez(c0, c1, Math.min(1, d / (o.h ?? 34) + z_bay(x, y) * 0.25)), B[sy * 320 + sx], r > -1.2 ? esp : esp * 0.45); if (ver) c = z_mez(c, B[i], ver);
    for (const f of F) { const w = 3.5 + d * 0.2, dx = Math.abs(f[0] - x + r * 2); if (dx < w && r > 0.1 + dx / w) c = z_mez(c, dx < w * 0.5 ? hex('#fff0b8') : C.fuegoL, Math.min(0.85, 0.75 * (f[3] ?? 0.7) * br)); }
    if (r > 1.62) c = z_mez(c, cL, 0.4); B[i] = c; }
}

// i_pasillo: EL PASILLO RELLENO, de lado y en corte: arriba, la bóveda de ladrillos de barro y las vigas de caliza; el tubo (y 92–146) y, debajo, los cimientos y la roca
const I_BLOQUES = (() => { const L = []; for (let f = 0; f < 4; f++) { let x = 200 - h(f, 1, 900) * 9; for (let n = 0; x > -6; n++) { const w = 13 + Math.floor(h(n, f, 901) * 15); L.push({ x0: Math.round(x - w), x1: Math.round(x) - 1, f, id: 500 + n * 4 + f, orden: 200 - x + f * 8 + h(n, f, 902) * 5 }); x -= w; } } return L.sort((a, b) => a.orden - b.orden); })();

const I_MONTON = Array.from({ length: 34 }, (_, k) => { const f = k < 12 ? 0 : k < 21 ? 1 : k < 28 ? 2 : k < 32 ? 3 : 4, n = k - [0, 12, 21, 28, 32][f], w = 8 + Math.floor(h(k, 1, 905) * 5); return [Math.round(316 - n * (6.4 + f * 0.4) + (h(k, 2, 905) - 0.5) * 4 - f * 1.5), 144 - f * 6 - Math.floor(h(k, 3, 905) * 2), w, 7 + Math.floor(h(k, 4, 905) * 2)]; });

function i_pasilloFijo(R, G, P) {
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const cur = Math.round((x - 160) * (x - 160) / 1500);
    if (y < 62) i_adobes(P, x, y, 0.95, 0.1, 40 - cur);
    else if (y < 91) { const hv = 28, uu = x + 22, l = Math.floor(uu / 58); i_sil(P, x, y, uu - l * 58, 58, y - 62, hv, 520 + l, { k: 0.95, a: 0.07, j: 1.3 }); }
    else if (y < 138) i_hilada(P, x, y, x + 200, y - 92, 36, 15.5, 31, { k: (0.5 + 0.5 * Math.min(1, (y - 91) / 14)) * (y > 133 ? 0.8 : 1) });
    else if (y < 147) i_hilada(P, x, y, x * 1.02 + (y - 138) * 0.6, (y - 138) * 3, 34, 26, 32, { k: 0.75 + (y - 138) * 0.03, j: 0.8 });
    else if (y < 163) i_hilada(P, x, y, x + 60, y - 148, 46, 15, 33, { k: 0.92, a: 0.06, j: 1.2 });
    else i_roca(P, x, y, 0.92, 0.07);
  }
  i_canto(P, 0, 319, 90, -1); i_canto(P, 0, 319, 148);
  // el arco de descarga (dos roscas de ladrillos de canto), otra bolsa de arena y un madero viejo
  for (let y = 0; y < 61; y++) for (let x = 0; x < 320; x++) { const d = Math.hypot((x - 120) / 2.3, y - 128), an = Math.atan2(y - 128, (x - 120) / 2.3) * 44; for (const r of [108, 97]) if (d <= r && d > r - 10) { const q = Math.floor((an + r + 300) / 3.2), fu = an + r + 300 - q * 3.2, fv = r - d; P(x, y, fv < 1 || fu < 0.4 ? C.arenaSS : h(q, r, 919) > 0.7 ? C.adobeL : h(q, r, 919) > 0.3 ? C.adobe : C.adobeS, 0, fv < 2 ? -70 : fv > 9 ? 70 : 0, 1, 0, 0.13); if (h(x, y, 918) > 0.92) P(x, y, C.adobeS, 0, 0, 1, 0, 0.12); } }
  // una bolsa de arena en la bóveda, las cuñas entre las vigas, hollín, grietas y las marcas rojas de nivel
  for (let y = 18; y < 60; y++) for (let x = 196; x < 262; x++) { const d = Math.hypot((x - 228) / 30, (y - 44) / 15) + (i_vn(x, y, 6, 906) - 0.5) * 0.3; if (d < 1) P(x, y, d > 0.9 ? C.adobeSS : (Math.floor(y + Math.sin(x * 0.14) * 2) % 5 === 0) ? C.arenaS : h(x, y, 907) > 0.8 ? C.arenaL : C.arena, 0, d > 0.8 ? 80 : 0, 0.95, 0, 0.12); }
  i_grieta(G, 60, 62, 1.5, 27, 41); i_grieta(G, 170, 63, 1.7, 26, 43); i_grieta(G, 300, 62, 1.9, 24, 45); i_grieta(G, 40, 150, 1.3, 26, 47); i_grieta(G, 210, 164, 1.1, 16, 49);
  i_obj(R, G, () => { const ro = hex('#b04a30'); for (let x = 20; x < 190; x++) if (h(x, 1, 908) > 0.22 && x % 60 < 34) R.pset(x, 117, ro); for (const x of [34, 94, 154]) { R.linea(x - 4, 116, x, 110, ro); R.linea(x + 4, 116, x, 110, ro); } }, 0.95);
}

// i_tosco: un píxel de un bloque suelto, tosco y pálido (el relleno que metieron a la carrera), con el contorno oscuro, las esquinas comidas y la cara picada
const I_TOS = ['#efe0ba', '#e2d0a4', '#d6c08e', '#f4e8c8'].map(hex);

function i_tosco(P, x, y, i, w, j, H, id, k) { const e = h(id, (i < w / 2 ? 0 : 1) + (j < H / 2 ? 0 : 2), 918) * 4, bi = Math.min(i, w - i), bj = Math.min(j, H - j); if (bi + bj < e - 0.6) { P(x, y, hex('#3a2a30'), 0, 0, 0.5); return; } if (bi < 1 || bj < 1 || bi + bj < e + 0.4) { P(x, y, i_K, 0, 0, 0.8); return; }
  let c = I_TOS[id % 4]; const m = i_vn(x + id * 5, y, 5, 916), g = h(x, y, 917); if (m > 0.6) c = z_mez(c, I_CALO, (m - 0.5) * 1.1); if (g > 0.9) c = z_mez(c, I_CALO, 0.4); else if (g < 0.06) c = hex('#fffbe8'); P(x, y, bj === 1 && j < H / 2 ? hex('#fff8e0') : bj === 1 ? z_mez(c, I_CALO, 0.55) : c, bi === 1 ? (i < w / 2 ? -110 : 110) : 0, bj === 1 ? (j < H / 2 ? -110 : 110) : 0, k); }

function i_pasillo(R, t, o) {
  const u = Math.max(0, Math.min(1, o.vacio ?? 0)), G = i_copia(i_lienzo(R, 'pasillo general', i_pasilloFijo)), P = i_pon(G), quedan = I_BLOQUES.slice(Math.round(u * I_BLOQUES.length));
  let frente = 0; for (const b of quedan) if (b.f === 3) frente = Math.max(frente, b.x1);
  // los bloques que quedan (con la sombra que echan en la pared de al lado) y los cascotes que van dejando por el suelo
  for (const b of quedan) { const y0 = 92 + b.f * 13; for (let y = y0; y < y0 + 13 + (b.f === 3 ? 2 : 0); y++) { for (let x = b.x1 + 1; x < b.x1 + 9; x++) if (x < 320) G.k[y * 320 + x] *= 0.72; } }
  for (const b of quedan) { const y0 = 92 + b.f * 13, H = b.f === 3 ? 15 : 13; for (let y = y0; y < y0 + H; y++) for (let x = Math.max(0, b.x0); x <= b.x1; x++) i_tosco(P, x, y, x - b.x0, b.x1 - b.x0, y - y0, H - 1, b.id, 0.8 + 0.2 * Math.min(1, (y - 90) / 10)); }
  const nm = Math.round(9 + u * 25), A = R.usar(G.A), antes = I_FOTO; antes.set(G.A);
  for (let k = 0; k < 15; k++) { const x = Math.round(190 - Math.floor(k / 3) * 38 - h(k, 1, 909) * 14); if (x > frente + 6) { i_piedra(R, x, 139 + Math.floor(h(k, 2, 909) * 2), 4 + Math.floor(h(k, 3, 909) * 5), 3 + Math.floor(h(k, 4, 909) * 4), k); } }
  i_cascotes(R, 206, 246, 139, 3, 57, { g: 16 }); for (let k = 0; k < nm; k++) i_piedra(R, I_MONTON[k][0] - 4, I_MONTON[k][1] - 1, I_MONTON[k][2], I_MONTON[k][3], k); i_palo(R, 282, 141, 276, 100, 2, [hex('#e0a070'), hex('#b87038'), hex('#7a4424')]);
  R.usar(A); for (let i = 27200; i < 48000; i++) if (antes[i] !== G.A[i]) { G.nx[i] = G.ny[i] = 0; G.k[i] = 1; }
  // las antorchas de la pared: las que quedan detrás de la piedra se encienden cuando el pasillo llega a ellas
  const tea = [[250, 104], [176, 104], [100, 104], [26, 104]].filter(([x]) => x > frente + 14), focos = [...(o.focos ?? []), ...tea.map(([x, y]) => [x, y - 4, 74, 0.68]), [Math.min(214, frente + 20), 120, 60, 0.42]];
  i_alumbra(R, G, focos, t, 0.16);
  tea.forEach(([x, y], k) => { i_antorcha(R, x, y, t, k); i_humo(R, x, y - 10, t, k); });
  // la arena que se escurre entre las vigas, los murciélagos que se despiertan del techo y un ratón que se muda
  i_polvo(R, 233, 234, 60, 90, t, 0.6, 21, 26); i_polvo(R, frente + 1, frente + 4, 95, 144, t, u > 0.01 && u < 0.99 ? 0.7 : 0.15, 23, 26);
  { const c = (t * 0.11) % 1; if (c < 0.7) i_raton(R, Math.round(lerp(frente + 8, 300, c / 0.7)), 140, t, 1); }
  i_motas(R, frente, 320, 94, 140, t, 20, 9);
  return { suelo: 144, techo: 92, libre: [Math.min(200, frente + 10), 284], frente, sitios: [200, 235, 270], monton: [278, 112, 319, 144], antorchas: tea };
}

// i_pasilloDelante: el canto del suelo y, en primer término, en sombra, un capazo con piedra y unos bloques que ya han sacado
function i_pasilloDelante(R, t, o) { i_primero(R, [[272, 166, 28, 16], [294, 154, 32, 28], [252, 174, 24, 8]], [160, 110]); }

// i_final: EL FINAL DEL PASILLO, de frente: el techo a dos aguas, los sillares que se van hacia el fondo y la losa lisa (x 90–230, y 34–140)
const I_NG = Math.hypot(26, 70), i_rFinal = i_rayo(160, 100, [{ id: 's', n: [0, 1], c: 40 }, { id: 'i', n: [-1, 0], c: 70 }, { id: 'd', n: [1, 0], c: 70 }, { id: 'ti', n: [-26 / I_NG, -70 / I_NG], c: 66 * 70 / I_NG }, { id: 'td', n: [26 / I_NG, -70 / I_NG], c: 66 * 70 / I_NG }]);

function i_finalFijo(R, G, P) {
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const r = i_rFinal(x, y), id = r.p?.id, ao = 0.58 + 0.42 * Math.min(1, r.e * 6), z = r.d * 230;
    if (!id) { // la pared lisa: una sola losa pulida, sin una junta; el veteado apenas se nota
      const m = i_vn(x * 0.6, y * 0.22, 7, 910), g = h(x, y, 911), v = i_vn(x, y, 26, 912); let c = m > 0.6 ? hex('#e2cd98') : m < 0.32 ? hex('#f6e8c0') : hex('#ecdaaa'); if (v > 0.62) c = z_mez(c, I_CAL[3], (v - 0.62) * 1.2); if (g > 0.985) c = z_mez(c, I_CALO, 0.35); P(x, y, c, 0, 0, 0.62 + 0.36 * Math.min(1, r.e * 9), 34); }
    else if (id === 's') { i_hilada(P, x, y, r.u + 500, z, 40, 28, 51, { k: ao * 0.95, j: 0.8 }); const a = i_vn(x, y * 2.2, 18, 913), i = y * 320 + x; if (a > 0.58 && h(x, y, 914) < (a - 0.54) * 4) { G.A[i] = h(x, y, 915) > 0.5 ? I_CAL[2] : I_CAL[3]; G.nx[i] = G.ny[i] = 0; } }
    else if (id === 'i' || id === 'd') i_hilada(P, x, y, z + (id === 'i' ? 11 : 60), (id === 'i' ? -r.u : r.u) + 300 - 2, 38, 20, id === 'i' ? 52 : 53, { k: ao * 0.88, j: 0.8 });
    else i_hilada(P, x, y, z + (id === 'ti' ? 0 : 23), Math.abs(r.u) + 3, 46, 37, id === 'ti' ? 54 : 55, { k: ao * 0.74, j: 0.9 });
  }
  // las marcas de las palancas: golpes sueltos en la losa y mordiscos en el canto de abajo; nada más
  i_obj(R, G, () => { for (const [x, y, a, l] of [[118, 104, -1, 7], [124, 108, -1, 5], [150, 92, 1, 8], [155, 96, 1, 5], [188, 110, -1, 9], [194, 101, 1, 6], [206, 120, -1, 6], [104, 124, 1, 6], [170, 122, -1, 5], [136, 78, 1, 5], [178, 76, -1, 4]]) for (let i = 0; i < l; i++) { R.pset(x + i, y + a * Math.round(i * 0.7), hex('#8e7048')); R.pset(x + i, y + a * Math.round(i * 0.7) + 1, hex('#fffbe4')); }
    for (const x of [100, 128, 163, 201, 220]) { R.rect(x, 136, x + 4, 139, hex('#7a5a3a')); R.rect(x + 1, 135, x + 3, 135, hex('#a88658')); R.pset(x - 1, 138, hex('#fffbe4')); } }, 1);
  i_grieta(G, 40, 40, 1.2, 40, 61); i_grieta(G, 286, 70, 1.8, 36, 63); i_grieta(G, 250, 30, 2.5, 22, 65);
  // lo que queda de la faena: montones de piedra a los lados, el capazo, la soga, las palancas apoyadas y un cincel roto al pie de la losa
  i_oscuro(G, 58, 150, 30, 6); i_oscuro(G, 262, 150, 30, 6); i_oscuro(G, 240, 170, 24, 5);
  i_obj(R, G, () => { i_palo(R, 97, 146, 106, 88, 2, [hex('#e0a070'), hex('#b87038'), hex('#7a4424')]); i_palo(R, 88, 149, 93, 96, 2); i_cascotes(R, 36, 84, 154, 17, 67); i_cascotes(R, 238, 282, 152, 14, 69); i_cesto(R, 246, 169, 24, 14, { lleno: 9 }); i_rollo(R, 74, 168, 10);
    R.linea(181, 146, 187, 145, hex('#b87038')); R.linea(181, 147, 187, 146, i_K); R.linea(191, 147, 195, 146, hex('#e0a070')); R.linea(191, 148, 195, 147, i_K); i_tiestos(R, 128, 150, 18, 4, 71); }, 1);
  const p = R.usar(G.A); i_tela(R, 91, 61, 1, 1, 11); R.usar(p);
}

// i_sombraPared: la sombra de un personaje (su silueta de verdad) en una pared del fondo, agrandada s veces, con el pie en (cx, base), que tiembla con la llama; recortada a [x0, y0, x1]
function i_sombraPared(R, def, op, cx, base, s, t, k, f, [x0, y0, x1]) {
  I_CHIBI ??= R.nuevo(); I_CHIBI.fill(0); const p = R.usar(I_CHIBI); R.actor(def, 100, 100, t, op); R.usar(p); const v = Math.sin(t * 6.1 + k) * 0.9 + Math.sin(t * 9.7 + k * 2) * 0.6;
  for (let y = Math.max(y0, Math.round(base - 42 * s)); y < base; y++) for (let x = Math.max(x0, Math.round(cx - 18 * s)); x <= Math.min(x1, cx + 18 * s); x++) { const j = (base - y) / s, i = (x - cx) / s - v * j * 0.03; if (I_CHIBI[Math.round(100 - j) * 320 + Math.round(107 + i)]) R.pset(x, y, z_mez(R.pget(x, y), hex('#3c2c50'), f * (1 - j * 0.012) + (z_bay(x, y) - 0.5) * 0.1)); }
}

function i_final(R, t, o) {
  const G = i_lienzo(R, 'pasillo cerca', i_finalFijo), focos = [...(o.focos ?? [[138, 128, 92, 0.6]]), [272, 104, 60, 0.6], [48, 104, 60, 0.5]]; i_alumbra(R, G, focos, t, 0.17);
  (o.sombras ?? []).forEach(([def, x, op = {}, f = 1], k) => i_sombraPared(R, def, op, 160 + (x + 7 - 160) * 1.16, 146, 2.5, t, k, 0.4 * f, [91, 37, 229]));
  i_antorcha(R, 48, 96, t, 2); i_antorcha(R, 272, 96, t, 6); i_humo(R, 48, 86, t, 2); i_humo(R, 272, 86, t, 5);
  // una araña que baja y sube por su hilo delante de la losa: la única que ha encontrado algo que hacer aquí
  { const y = Math.round(66 + Math.sin(t * 0.9) * 14); for (let j = 49; j < y; j++) R.pset(214, j, z_mez(R.pget(214, j), hex('#fffbe4'), 0.5)); R.rect(213, y, 215, y + 2, i_K); for (const d of [-1, 1]) { R.pset(214 + d * 2, y - (Math.floor(t * 6) % 2), i_K); R.pset(214 + d * 3, y + 1, i_K); R.pset(214 + d * 2, y + 3, i_K); } }
  i_motas(R, 60, 260, 50, 150, t, 30, 11); i_polvo(R, 156, 164, 36, 142, t, 0.25, 25, 24);
  return { suelo: 156, sueloFondo: 143, libre: [100, 228], pared: [90, 34, 230, 140], sitios: [120, 160, 200], antorchas: [[48, 96], [272, 96]] };
}

function i_finalDelante(R, t, o) { i_primero(R, [[-6, 146, 30, 34], [20, 163, 20, 18], [298, 150, 28, 30], [276, 168, 24, 14]], [160, 120]); }

// i_lodo: EL PASILLO BAJO CON LODO, de lado y en corte: arriba, la bóveda de barro y una galería ya vaciada, a oscuras; las losas que pesan encima; el tubo (y 120–148), con el barro y su agua, que muere en la misma pared lisa (x 288)
const i_techoLodo = (x) => 119 + Math.round(Math.sin(x * 0.05) * 0.8 + (h(x >> 3, 1, 920) - 0.5) * 1.6);

function i_lodoFijo(R, G, P) {
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const cur = Math.round((x - 160) * (x - 160) / 1700), te = i_techoLodo(x), tubo = y >= te && y < 149 && x < 288 && x >= 0, gal = y >= 50 && y < 84 && x < 246, pozo = x >= 30 && x < 52 && y >= 84 && y < te + 2;
    if (tubo) { if (y < 137) i_hilada(P, x, y, x + 30, y - 118, 40, 19, 71, { k: 0.62 + 0.38 * Math.min(1, (y - te) / 8), j: 1 }); else { const m = i_vn(x, y * 3, 9, 921), g = h(x, y, 922); P(x, y, m > 0.62 ? hex('#8a6440') : g > 0.9 ? hex('#a88058') : hex('#6e4c30'), 0, m > 0.6 ? -60 : 0, 1); G.w[y * 320 + x] = m < 0.66 ? 1 : 0; } }
    else if (gal) i_hilada(P, x, y, x + 90, y - 50, 32, 17, 72, { k: (0.5 + 0.5 * Math.min(1, (y - 50) / 10)) * (y > 79 ? 0.85 : 1) * (x > 236 ? 0.7 : 1), j: 1 });
    else if (pozo) i_hilada(P, x, y, x, y - 84, 14, 12, 73, { k: 0.7, j: 1 });
    else if (y < 42) i_adobes(P, x, y, 0.95, 0.09, 45 - cur);
    else if (y < 50 || (y < 86 && x >= 246)) i_hilada(P, x, y, x + 11, y - 22, 52, 28, 74, { k: 0.92, a: 0.07, j: 1.2 });
    else if (y < te) { const uu = x + 34, l = Math.floor(uu / 82); i_sil(P, x, y, uu - l * 82, 82, y - 84, te - 84, 620 + l, { k: 0.95, a: 0.07, j: 1.3 }); }
    else if (x >= 288 && y < 160) { const m = i_vn(x * 0.6, y * 0.22, 7, 923); if (x < 308) P(x, y, m > 0.6 ? hex('#e2cd98') : m < 0.32 ? hex('#f6e8c0') : hex('#ecdaaa'), x < 290 ? -118 : 0, 0, 1, 40, 0.1); else i_hilada(P, x, y, x, y - 100, 30, 20, 75, { k: 0.9, a: 0.06 }); }
    else if (y < 160) { const g = h(x, y, 924), m = i_vn(x, y, 5, 925); P(x, y, g > 0.93 ? hex('#a88058') : m > 0.6 ? hex('#5c3e28') : hex('#6e4c30'), 0, 0, 0.95, 0, 0.09); }
    else i_roca(P, x, y, 0.92, 0.07);
  }
  // la bóveda: dos roscas de ladrillos de canto (el arco de descarga), una bolsa de arena que se escurre y una viga vieja
  for (let y = 0; y < 42; y++) for (let x = 0; x < 320; x++) { const d = Math.hypot((x - 150) / 1.5, y - 92), an = Math.atan2(y - 92, (x - 150) / 1.5) * 34; for (const [r, s0] of [[76, 0], [66, 3]]) if (d <= r && d > r - 9) { const q = Math.floor((an + s0 + 200) / 3), fu = an + s0 + 200 - q * 3, fv = r - d; P(x, y, fv < 1 || fu < 0.45 ? C.arenaSS : h(q, r, 926) > 0.7 ? C.adobeL : h(q, r, 926) > 0.3 ? C.adobe : C.adobeS, 0, fv < 2 ? -70 : fv > 8 ? 70 : 0, 1, 0, 0.13); if (h(x, y, 927) > 0.92) P(x, y, C.adobeS, 0, 0, 1, 0, 0.12); } }
  for (let y = 4; y < 38; y++) for (let x = 248; x < 312; x++) { const d = Math.hypot((x - 280) / 28, (y - 22) / 13) + (i_vn(x, y, 6, 928) - 0.5) * 0.3; if (d < 1) P(x, y, d > 0.9 ? C.adobeSS : Math.floor(y + Math.sin(x * 0.14) * 2) % 5 === 0 ? C.arenaS : h(x, y, 929) > 0.8 ? C.arenaL : C.arena, 0, 0, 0.95, 0, 0.08); }
  // los cantos del corte: el techo, el pozo por el que se baja, la galería y la pared lisa
  for (let x = 0; x < 288; x++) if (x < 30 || x > 51) { const y = i_techoLodo(x); P(x, y, i_K, 0, 0, 1, 0, 0.1); P(x, y - 1, I_CALL, 0, 60, 1, 0, 0.28); P(x, y - 2, I_CAL[1], 0, 40, 1, 0, 0.16); }
  for (let x = 0; x < 246; x++) { P(x, 50, i_K); P(x, 49, I_CAL[2], 0, 0, 1, 0, 0.2); if (x < 30 || x > 51) { P(x, 83, i_K); P(x, 84, I_CALL, 0, -60, 1, 0, 0.24); } } for (let y = 50; y < 84; y++) { P(246, y, i_K); P(247, y, I_CAL[2], 0, 0, 1, 0, 0.2); }
  for (let y = 84; y < 120; y++) { P(29, y, I_CALL, 0, 0, 1, 0, 0.2); P(30, y, i_K); P(51, y, i_K); P(52, y, I_CALL, 0, 0, 1, 0, 0.2); } for (let y = 118; y < 150; y++) { P(287, y, i_K); if (y > 119) P(288, y, hex('#fffbe4'), -118, 0, 1, 0, 0.2); }
  // la galería de arriba: los montones que dejaron los ladrones, su losa corrida y una tinaja; las marcas de palanca en la pared lisa; las huellas de manos en el barro seco de la pared
  i_grieta(G, 130, 86, 1.6, 32, 81); i_grieta(G, 216, 86, 1.3, 32, 83); i_grieta(G, 20, 162, 1, 16, 85); i_grieta(G, 270, 90, 1.8, 28, 87);
  i_obj(R, G, () => { i_cascotes(R, 70, 112, 82, 13, 91); i_cascotes(R, 196, 240, 82, 18, 93); i_tinaja(R, 140, 82, 20, { rota: 0.35, w: 8, sem: 5 }); i_tiestos(R, 152, 81, 16, 5, 95); i_cesto(R, 14, 82, 17, 10); for (let x = 54; x < 68; x += 1) { R.rect(x, 78, x, 82, x === 54 || x === 67 ? i_K : I_CUA[1]); R.pset(x, 78, i_K); R.pset(x, 79, I_CUAL); } }, 0.9, 0.02);
  i_obj(R, G, () => { for (const [x, y] of [[84, 128], [118, 126], [171, 129], [226, 127]]) { R.rect(x, y, x + 3, y + 3, hex('#7a5636')); for (let k = 0; k < 4; k++) R.linea(x + k, y - 1, x + k + (k === 0 ? -1 : k === 3 ? 1 : 0), y - 3 - (k % 3 ? 1 : 0), hex('#7a5636')); R.pset(x - 1, y + 2, hex('#7a5636')); } for (const y of [126, 131, 136]) { R.linea(290, y, 294, y - 2, hex('#8e7048')); R.linea(290, y + 1, 294, y - 1, hex('#fffbe4')); } }, 1, 0.05);
}

function i_lodo(R, t, o) {
  const foco = o.foco ?? [150, 134], G = i_lienzo(R, 'lodo general', i_lodoFijo), F = [[foco[0], foco[1], 66, 1.05], ...(o.focos ?? []), [41, 70, 34, 0.34]]; i_alumbra(R, G, F, t, 0.19);
  i_agua(R, G, [[foco[0], foco[1], 60, 0.9]], t, { c0: hex('#4a3224'), c1: hex('#5e4430'), cL: hex('#d8b080'), esp: 0.34, h: 10 });
  // la soga por la que se baja, que se mece, y la luz del día que casi no llega
  for (let y = 46; y < 138; y++) { const x = Math.round(41 + Math.sin(t * 1.1 + y * 0.03) * (y - 46) * 0.018); R.pset(x, y, (y >> 1) % 3 ? hex('#c8a468') : hex('#7c5a2c')); R.pset(x + 1, y, i_K); }
  // gotas que caen del techo y abren un anillo en el barro; burbujas que revientan
  for (let k = 0; k < 7; k++) { const x = 66 + k * 32 + Math.floor(h(k, 1, 930) * 14), T = 1.5 + h(k, 2, 930), f = ((t + h(k, 3, 930) * 5) % T) / T, y0 = i_techoLodo(x) + 1; if (f < 0.35) { R.pset(x, y0 + (f > 0.18 ? 1 : 0), C.aguaL); } else if (f < 0.6) { const y = Math.round(lerp(y0, 141, ((f - 0.35) / 0.25) ** 2)); R.pset(x, y, hex('#d8f0f0')); R.pset(x, y - 1, C.aguaL); } else { const r = (f - 0.6) * 15; for (let a = 0; a < 6.28; a += 0.4) { const X = Math.round(x + Math.cos(a) * r), Y = Math.round(142 + Math.sin(a) * r * 0.32); if (Y > 137 && Y < 149) R.pset(X, Y, z_mez(R.pget(X, Y), hex('#e8d0a0'), 0.55 * (1 - (f - 0.6) * 2))); } } }
  for (let k = 0; k < 9; k++) { const T = 1.9 + h(k, 4, 931), f = ((t + h(k, 5, 931) * 4) % T) / T, x = Math.round(24 + h(k, 6, 931) * 255), y = 141 + Math.floor(h(k, 7, 931) * 5), r = f < 0.8 ? 0.6 + f * 1.8 : 0; if (r) { R.disco(x, y, r + 1, hex('#4a3020')); R.disco(x, y, r, hex('#9a7248')); R.pset(x - 1, y - 1, hex('#f0dcb0')); } else for (const d of [-3, 3]) R.pset(x + d, y - 2, hex('#b89060')); }
  { const c = (t * 0.09 + 0.2) % 1; i_raton(R, Math.round(lerp(110, 200, c < 0.5 ? c * 2 : 2 - c * 2)), 82, t, c < 0.5 ? 1 : -1); }
  i_polvo(R, 268, 269, 35, 42, t, 0.4, 29, 14); i_polvo(R, foco[0] - 24, foco[0] + 24, 121, 138, t, 0.3, 27, 24); i_motas(R, foco[0] - 44, foco[0] + 44, 122, 138, t, 12, 13);
  return { suelo: 146, techo: 120, libre: [56, 262], pared: [288, 120, 307, 149], foco, bajada: [41, 138], de: 60, a: 240 };
}

// i_lodoDelante: el barro de delante, que tapa la barriga de quien se arrastra (con su onda si la escena da o.cuerpo [x0, x1]), y el canto del corte
function i_lodoDelante(R, t, o) {
  const f = o.foco ?? [150, 134], cu = o.cuerpo; for (let y = 144; y < 160; y++) for (let x = 0; x < 288; x++) { const on = 145 + Math.sin(x * 0.13 + t * 1.3) * 0.7 + Math.sin(x * 0.31 - t * 1.9) * 0.5 + (cu && x > cu[0] - 4 && x < cu[1] + 6 ? -1 : 0); if (y < on) continue; const d = Math.hypot(x - f[0], (y - f[1]) * 1.4), L = 1 / (1 + d * d * 2.4 / 4400), v = y - on, m = i_vn(x, y * 1.6, 6, 932), g = h(x, y, 933);
    let c = v < 1 ? hex('#f0d8a4') : v < 2 ? hex('#b08858') : y < 150 ? (m > 0.6 ? hex('#845e3c') : hex('#6e4c30')) : g > 0.93 ? hex('#9a7248') : m > 0.6 ? hex('#583c28') : hex('#674630'); const u = Math.max(0, Math.min(1, L * 1.15 + 0.12 + (z_bay(x, y) - 0.5) * 0.14)); c = z_mez(C.hondo1, c, 0.34 + u * 0.66); if (v < 1 && L > 0.55 && Math.sin(x * 0.7 + t * 3) > 0.2) c = hex('#fff0c0'); R.pset(x, y, c); }
  if (cu) for (let k = 0; k < 6; k++) { const q = (t * 1.1 + k / 6) % 1, x = Math.round(cu[0] - 2 - q * 14), y = 145 + (k % 2); if (h(k, Math.floor(t * 1.1 + k / 6), 934) > 0.4) R.pset(x, y, hex('#e8d0a0')); }
}

// i_arrastra(R, def, x, suelo, t, o): UN CHIBI PECHO A TIERRA que se arrastra: el cuerpo tumbado y la cabeza levantada mirando adelante; mide unos 32 × 15 px. (x) la punta de los pies si va a la derecha
//   (o.dir 1, por omisión; con −1 mira a la izquierda y x es la punta de la mano); o.anda: se encoge y se estira, empujándose con los dedos; o.alarga 0–1 (1): el brazo de delante, estirado, con la mano abierta; o.pinta(R, mano): lo que lleva en ella
//   (la lámpara); y las caras de R.actor (habla, sonrisa, sorpresa). Se llama ANTES de trampasDelante (con o.cuerpo). Devuelve { mano, cabeza, cuerpo: [x0, x1] }
let I_CHIBI = null;

export function i_arrastra(R, def, x, suelo, t, o = {}) {
  I_CHIBI ??= R.nuevo(); I_CHIBI.fill(0); const p = R.usar(I_CHIBI), { anda, alarga = 1, pinta, dir = 1, ...resto } = o; R.actor(def, 100, 100, t, { ...resto, dir: 1, quieto: true }); R.usar(p);
  const hc = def.altoCuerpo, hb = def.altoCab, yC = 100 - hc, yH = yC - hb, ph = t * 5, pas = anda ? Math.sin(ph) : 0, est = anda ? Math.round(1 + pas) : 1, W = 34, X = (i) => Math.round(dir > 0 ? x + i : x + W - i);
  const S = def.pal?.S ?? P_PIEL, K = i_K, cab0 = hc + est + 1;
  for (let i = -1; i < 27; i++) { const q = X(i); R.pset(q, suelo + 1, z_mez(R.pget(q, suelo + 1), i_K, 0.45)); }
  // el cuerpo, girado un cuarto (el pecho abajo): los pies, a la izquierda, empujan
  for (let j = 0; j < hc; j++) for (let i = 0; i < 15; i++) { const c = I_CHIBI[(yC + j) * 320 + 100 + i]; if (!c) continue; const lejos = hc - 1 - j, pie = j > hc - 4 ? (anda && ((i < 7) === (pas > 0)) ? -1 : 0) : 0; R.pset(X(lejos + (j < hc / 2 ? est : 0) + pie), suelo - 13 + i + 1, c); }
  // el brazo de delante, con su manga y la mano; el otro, encogido, apoyado
  const ax = cab0 + 9, L = Math.round(8 * alarga + (anda ? pas * 1.5 : 0)), man = I_CHIBI[(yC + 3) * 320 + 103] || S;
  for (const b of [1, 0]) for (let i = 0; i <= L; i++) for (let j = -b; j <= 1 + b; j++) R.pset(X(ax + i + (b && i === L ? 1 : 0)), suelo - 3 + j, b ? K : i < L * 0.4 ? man : S); for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) { const d = Math.hypot(i, j); if (d < 2.4) R.pset(X(ax + L + 1 + i), suelo - 3 + j, d > 1.5 ? K : S); }
  const sube = anda && pas > 0.3 ? 1 : 0; for (let j = 0; j < hb; j++) for (let i = -2; i < 19; i++) { const c = I_CHIBI[(yH + j) * 320 + 100 + i]; if (c) R.pset(X(cab0 - 3 + i), suelo - hb - 2 - sube + j, c); }
  const mano = [X(ax + L + 1), suelo - 3]; pinta?.(R, mano); return { mano, cabeza: [X(cab0 + 4), suelo - hb - 2], cuerpo: [Math.min(X(0), X(cab0 + 10)), Math.max(X(0), X(cab0 + 10))] };
}

const P_PIEL = hex('#f6c290');

// i_lampara: la lámpara de aceite de Petrie (de metal, con su asa y su llama) colgada o apoyada en la mano [x, y]
export function i_lampara(R, x, y, t, o = {}) { i_halo(R, x, y - 5, 16, C.fuego, 0.42, t); R.rect(x - 3, y - 2, x + 3, y + 2, i_K); R.rect(x - 2, y - 1, x + 2, y + 1, hex('#c89a3a')); R.pset(x - 2, y - 1, C.oroL); R.pset(x + 2, y + 1, C.oroS); R.rect(x - 2, y - 9, x + 2, y - 3, hex('#ffe8a0')); for (let j = 3; j < 10; j++) { R.pset(x - 3, y - j, i_K); R.pset(x + 3, y - j, i_K); } i_llama(R, x, y - 3, t, 0.5, 2); R.rect(x - 2, y - 11, x + 2, y - 10, i_K); R.rect(x - 1, y - 11, x + 1, y - 11, hex('#c89a3a')); R.pset(x, y - 12, i_K); }

// i_cuarcita: un píxel de la cuarcita amarilla pulida (un solo bloque, sin juntas; pal: I_CLA, la clara de los sarcófagos): vetas suaves, motas y el brillo de lo pulido; i_hiladaTecho: la hilada de sillares que corre bajo el techo
function i_cuarcita(P, x, y, u, v, k, s = 60, nx = 0, ny = 0, a = 0, pal = I_CUA) { const m = i_vn(u * 0.7, v * 0.5, 14, 940), q = i_vn(u + v * 0.6, v * 1.4, 6, 941), g = h(x, y, 942), ve = Math.abs(Math.sin(u * 0.05 + v * 0.11 + i_vn(u, v, 18, 943) * 5)); let c = m > 0.6 ? pal[2] : m < 0.36 ? pal[1] : pal[0]; if (q > 0.68) c = z_mez(c, I_CUAO, 0.22); else if (q < 0.26) c = z_mez(c, I_CUAL, 0.28); if (ve > 0.985) c = z_mez(c, I_CUAL, 0.45); else if (ve < 0.03) c = z_mez(c, I_CUAO, 0.35); if (g > 0.975) c = z_mez(c, I_CUAO, 0.5); P(x, y, c, nx, ny, k, s, a); }

// i_losaTumba: un sarcófago liso de cuarcita visto de frente y un poco desde arriba, abierto: x0–x1, la boca en y0, el pie en y1; la tapa corrida hacia d
function i_sarcoLado(G, P, x0, x1, y0, y1, d, k = 1) {
  const H = y1 - y0, zo = Math.max(3, Math.round(H * 0.14)), q = (x, y, u, v, kk, nx, ny) => i_cuarcita(P, x, y, u, v, kk, 50, nx, ny, 0, I_CLA);
  for (let y = y0; y <= y1; y++) for (let x = x0 - 2; x <= x1 + 2; x++) { const fv = y - y0, pie = y > y1 - zo, a = pie ? x0 - 2 : x0, b = pie ? x1 + 2 : x1; if (x < a || x > b) continue;   // con su zócalo
    if (x === a || x === b || y === y1) P(x, y, i_K, 0, 0, k); else if (fv < 6) { if (x > x0 + 4 && x < x1 - 4 && fv > 0 && fv < 5) P(x, y, fv < 3 ? hex('#2a2440') : hex('#8a6634'), 0, 0, k * 0.6); else q(x, y, x * 1.3, y, k * 1.06, 0, -110); } else if (fv === 6 || y === y1 - zo) P(x, y, I_CUAO, 0, 90, k * 0.8); else if (fv === 7 || y === y1 - zo + 1) P(x, y, I_CUAL, 0, -110, k * 1.1);
    else q(x, y, x, y * 1.2, k * (1.02 - (fv / H) * 0.26) * (x1 - x < 7 ? 0.8 : 1), x - a < 3 ? -110 : b - x < 3 ? 110 : 0, 0); }
  const w = Math.round((x1 - x0) * 0.86), a = d > 0 ? x1 - Math.round(w * 0.62) : x0 - Math.round(w * 0.38);   // la tapa, medio cruzada y vencida hacia un lado
  for (let i = 0; i < w; i++) { const X = a + i, cae = Math.round((d > 0 ? Math.max(0, X - x1) : Math.max(0, x0 - X)) * 0.34), Y = y0 - 7 + cae; for (let j = 0; j < 9; j++) { const b = i === 0 || i === w - 1 || j === 0 || j === 8; if (b) P(X, Y + j, i_K, 0, 0, k); else if (j < 3) P(X, Y + j, j === 1 ? hex('#fff4cc') : I_CUAL, 0, -120, k * 1.12, 30); else q(X, Y + j, X + 40, Y * 2 + j, k * (j > 5 ? 0.72 : 0.9), 0, j > 5 ? 90 : 0); } for (let j = 9; j < 13; j++) if (X > x0 && X < x1) G.k[(Y + j) * 320 + X] *= 0.55; }
}

// i_pato: UN CUENCO DE ALABASTRO con forma de pato: hueco por dentro, con sus bandas de color miel, que flota ladeado (centro x, y la línea de agua) y se mece; d, hacia dónde mira
export function i_pato(R, x, y, t, k = 0, d = 1) {
  const b = Math.round(Math.sin(t * 1.5 + k) * 0.8), Y = y + b, c = [hex('#fff8ea'), hex('#f0dfba'), hex('#d0a868'), hex('#a87c48')]; for (let i = -11; i <= 11; i++) if ((i + Math.floor(t * 3) + 30) % 3) { R.pset(x + i, y + 2, z_mez(R.pget(x + i, y + 2), C.aguaL, 0.5)); if (Math.abs(i) < 8) R.pset(x + i, y + 4, z_mez(R.pget(x + i, y + 4), c[1], 0.3)); }
  for (let j = -5; j <= 1; j++) { const w = [9, 9, 9, 8, 7, 6, 4][j + 5]; for (let i = -w; i <= w; i++) { const e = Math.abs(i) === w || j === 1; let q = e ? i_K : j === -5 ? c[0] : j === -4 ? (Math.abs(i) > 7 ? c[0] : hex('#5a4468')) : j === -3 ? (Math.abs(i) > 6 ? c[0] : hex('#8a6a70')) : (i * 0.5 + j * 1.6 + 40) % 5 < 1.3 ? c[2] : i * d > 3 ? c[3] : j > -1 ? c[2] : c[1]; R.pset(x + i, Y + j, q); } if (j === -5) for (let i = -8; i <= 8; i++) R.pset(x + i, Y - 6, i_K); }
  for (let j = 0; j < 6; j++) { const X = x + d * (j < 3 ? 9 : 8); R.pset(X - 1, Y - 5 - j, i_K); R.pset(X, Y - 5 - j, j > 3 ? c[0] : c[1]); R.pset(X + 1, Y - 5 - j, j > 3 ? c[1] : i_K); if (j > 3) R.pset(X + 2, Y - 5 - j, i_K); } for (let i = -1; i <= 2; i++) R.pset(x + d * 8 + (d > 0 ? i : i), Y - 11, i_K); for (let i = 0; i < 4; i++) { R.pset(x + d * (4 + i), Y - 9, i === 0 ? i_K : c[2]); R.pset(x + d * (4 + i), Y - 8, i_K); }   // la cabeza, vuelta hacia la espalda, como las de verdad
}

// i_escala: la escalera de cuerda por eje(y) → x, de y0 a y1, con peldaños de madera cada paso px y w de ancho
function i_escala(R, eje, y0, y1, w = 9, paso = 7) { for (let y = y0; y <= y1; y++) { const x = Math.round(eje(y)); for (const d of [0, w]) { R.pset(x - (w >> 1) + d, y, (y >> 1) % 2 ? hex('#e8c888') : hex('#a88448')); R.pset(x - (w >> 1) + d + 1, y, i_K); } if ((y - y0) % paso === 3) { R.rect(x - (w >> 1) - 1, y, x + w - (w >> 1) + 1, y, C.maderaL); R.rect(x - (w >> 1) - 1, y + 1, x + w - (w >> 1) + 1, y + 1, C.maderaS); } } }

// i_farol: el farol de Petrie (chapa, cristal y llama), colgado: (x, y) el asa
function i_farol(R, x, y, t, k = 0) { i_halo(R, x, y + 9, 20, C.fuego, 0.4, t + k); R.pset(x, y, i_K); R.rect(x - 2, y + 1, x + 2, y + 1, i_K); R.rect(x - 3, y + 2, x + 3, y + 4, i_K); R.rect(x - 2, y + 2, x + 2, y + 3, hex('#8a8e9a')); R.pset(x - 1, y + 2, hex('#d0d4dc')); R.rect(x - 4, y + 5, x + 4, y + 13, i_K); R.rect(x - 3, y + 5, x + 3, y + 12, hex('#ffcf6a')); R.rect(x - 2, y + 5, x - 2, y + 11, hex('#fff0b8')); i_llama(R, x, y + 12, t, 0.62, k); R.rect(x - 4, y + 13, x + 4, y + 15, i_K); R.rect(x - 3, y + 13, x + 3, y + 14, hex('#6a6e7a')); }

// i_hueco: LA CÁMARA DESDE DENTRO, mirando al techo: las losas inmensas, el boquete con la luz del farol y, abajo, el agua que lo refleja y los dos sarcófagos entre dos luces
const i_rHueco = i_rayo(160, 128, [{ id: 't', n: [0, -1], c: 44 }, { id: 's', n: [0, 1], c: 14 }, { id: 'i', n: [-1, 0], c: 68 }, { id: 'd', n: [1, 0], c: 68 }]), I_BOQ = [160, 49];

// i_boquete: en qué parte del boquete cae (x, y): 0 fuera, 1 el corte de la piedra (el embudo roto), 2 el agujero; y cuánto (r 0–1 en el corte)
const i_boquete = (x, y) => { const dx = x + 0.5 - I_BOQ[0], dy = y + 0.5 - I_BOQ[1], an = Math.atan2(dy, dx), q = Math.floor((an + 3.1416) / 0.483), f = (an + 3.1416) / 0.483 - q, n = (k, a) => lerp(h(q % 13, k, 945), h((q + 1) % 13, k, 945), f) * a, m = (k) => lerp(n(k, 1), h(q % 13, k, 945), 0.55), e = Math.hypot(dx / (22 + m(1) * 15), dy / (18 + m(1) * 11)), i = Math.hypot(dx / (11.6 + n(3, 2.4)), dy / (13 + n(4, 2))); return i < 1 ? [2, i, q] : e < 1 ? [1, Math.max(0, (e - 0.44) / 0.56), q] : [0, e, q]; };

function i_huecoFijo(R, G, P) {
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const r = i_rHueco(x, y), id = r.p?.id, ao = 0.6 + 0.4 * Math.min(1, r.e * 5);
    if (!id || id === 'i' || id === 'd') { const u = !id ? r.u + 200 : r.d * 170 + (id === 'i' ? 30 : 420), v = !id ? r.v : id === 'i' ? -r.u : r.u; if (v < -33) i_hilada(P, x, y, u, v + 44, 34, 11, 101, { k: ao * 0.95, j: 0.8 }); else i_cuarcita(P, x, y, u, v * 2, ao * (id ? 0.9 : 1) * (v < -31.6 ? 0.7 : 1), 70, 0, v < -30.4 && v >= -31.6 ? -110 : 0); }
    else if (id === 't') { const f = r.d > 0.8 ? 0 : r.d > 0.41 ? 1 : 2, z0 = [1, 0.8, 0.41][f], z1 = [0.8, 0.41, 0.2][f], cor = [[-200, -34, 38, 200], [-200, -46, 47, 200], [-200, -14, 200]][f]; let q = 0; while (r.u >= cor[q + 1]) q++; i_sil(P, x, y, r.u - cor[q], cor[q + 1] - cor[q], (z0 - r.d) * 170, (z0 - z1) * 170, 700 + f * 5 + q, { k: ao * 0.9, j: 0.9 }); }
    else { P(x, y, C.aguaO, 0, 0, 1); G.w[y * 320 + x] = 1; }
  }
  i_sarcoLado(G, P, 108, 158, 126, 146, -1, 0.95); i_sarcoLado(G, P, 178, 212, 131, 145, 1, 0.95); for (const [a, b, y] of [[108, 158, 146], [178, 212, 145]]) for (let x = a; x <= b; x++) P(x, y, hex('#d8e8d8'), 0, 0, 0.8);
  // el embudo roto: caras que miran al agujero, y las grietas que salen de él por la losa
  for (let k = 0; k < 7; k++) { const a = k * 0.9 + 0.3; i_grieta(G, 160 + Math.cos(a) * 27, 49 + Math.sin(a) * 23, a, 16 + h(k, 1, 946) * 22, 110 + k); }
  for (let y = 16; y < 84; y++) for (let x = 120; x < 200; x++) { const [z, v, q] = i_boquete(x, y); if (z === 1) { const c = I_CAL[Math.floor(h(q, 5, 945) * 5)], an = Math.atan2(y - 49, x - 160), cl = h(q, 6, 945), g = h(x, y, 947); const esc = 0.28 + cl * 0.5, fr = ((an + 3.1416) / 0.483) % 1, cara = v < esc ? 1.12 : 0.74 + h(q, 7, 945) * 0.3; P(x, y, v > 0.94 ? i_K : fr < 0.09 && h(q, 8, 945) > 0.35 ? I_CALO : Math.abs(v - esc) < 0.05 ? (cl > 0.5 ? I_CALL : I_CALO) : g > 0.93 ? I_CALO : g < 0.05 ? I_CALL : v < esc ? z_mez(c, I_CALL, 0.35) : c, -Math.cos(an) * 90, -Math.sin(an) * 90, cara * (0.98 - v * 0.42)); } else if (z === 2 && v > 0.86) P(x, y, i_K); }
}

function i_huecoP(R, t, o) {
  const luz = o.luz ?? 1, G = i_lienzo(R, 'hueco general', i_huecoFijo), te = 1 + Math.sin(t * 7) * 0.03 + Math.sin(t * 11.3) * 0.02;
  i_alumbra(R, G, [[160, 49, 40, 1.05 * luz], [160, 150, 62, 0.34 * luz], ...(o.focos ?? [])], t, 0.2);
  // el agujero: el túnel de ladrillo de arriba con el farol, que se balancea
  const fx = 160 + Math.sin(t * 1.3) * 3, col = [hex('#fff0b8'), hex('#ffd880'), hex('#f0a850'), hex('#b87038')]; for (let y = 32; y < 68; y++) for (let x = 144; x < 177; x++) { const [z, v] = i_boquete(x, y); if (z !== 2 || v > 0.86) continue; const d = Math.hypot(x - fx - 5, y - 42) / 15, f = Math.floor(y / 4), j = y % 4 === 0 || (x + (f & 1) * 4) % 8 === 0; let c = col[Math.min(3, Math.max(0, Math.floor(d * 3 + (z_bay(x, y) - 0.5) * 0.8 + (j ? 0.8 : 0))))]; R.pset(x, y, z_mez(C.hondo1, c, Math.min(1, luz * te))); }
  // el haz: baja hasta el agua, con su polvo
  for (let y = 60; y < 172; y++) { const q = (y - 60) / 112, w = 13 + q * 32, cx = 160 + Math.sin(t * 1.3) * q * 3; for (let x = Math.floor(cx - w); x <= cx + w; x++) { const m = 1 - Math.abs(x - cx) / w, v = Math.min(1, m * 2.4) * (0.42 - q * 0.26) * luz * (0.86 + 0.14 * Math.sin(x * 0.45 + t)); if (i_boquete(x, y)[0] === 1) continue; if (v > z_bay(x, y) * 0.36) R.pset(x, y, z_mez(R.pget(x, y), C.fuegoL, 0.2 + v * 0.22)); } }
  i_agua(R, G, [[160, 49, 0, 1 * luz]], t, { c0: C.hondo2, c1: C.hondo1, cL: hex('#8ab0c8'), esp: 0.62, f: 1.5, h: 36 });
  for (let k = 0; k < 4; k++) { const r = ((t * 0.5 + k / 4) % 1) * 46, a0 = 1 - r / 46; for (let a = 0; a < 6.28; a += 0.05) { const X = Math.round(160 + Math.cos(a) * r), Y = Math.round(162 + Math.sin(a) * r * 0.26); if (Y > 150 && Y < 180 && (X + Y) % 2) R.pset(X, Y, z_mez(R.pget(X, Y), C.fuegoL, 0.4 * a0 * luz)); } }
  i_pato(R, 88, 164, t, 1); i_pato(R, 236, 168, t, 3, -1);
  i_motas(R, 128, 192, 64, 160, t, 30, 15); i_polvo(R, 140, 180, 68, 158, t, 0.35, 31, 30);
  return { suelo: 180, libre: [150, 170], hueco: [148, 36, 172, 63], boquete: [133, 27, 188, 74], cara: [160, 50], actor: { x: 153, suelo: 64 }, agua: 142, haz: [160, 162] };
}

// i_huecoDelante: el borde roto de la losa tapa el cuerpo de quien se asoma: solo se ven la cabeza y los hombros, que tocan los dos lados; y el polvo que él mismo hace caer (o.empuja 0–1)
function i_huecoDelante(R, t, o) { i_repone(R, 124, 14, 196, 100, (x, y) => i_boquete(x, y)[0] !== 2); const e = o.empuja ?? 0.25; if (e > 0) i_polvo(R, 146, 174, 58, 158, t + 0.21, e, 33, 60); }

// i_tunelFin: ARRIBA, AL FINAL DEL TÚNEL: ladrillos de barro sobre arena, tablas y puntales, dos faroles, la viga de caliza de la izquierda (donde se apoya la frente) y, en el suelo, la losa del techo de la cámara con su agujero
const I_ADO = [C.adobe, C.adobeL, z_mez(C.adobe, C.adobeS, 0.5), z_mez(C.adobe, C.adobeL, 0.4)];

const i_agujero = (x, y) => { const dx = x + 0.5 - 170, dy = y + 0.5 - 147, an = Math.atan2(dy * 2.6, dx), q = Math.floor((an + 3.1416) / 0.524), f = (an + 3.1416) / 0.524 - q; return Math.hypot(dx / 21, dy / 7.6) + lerp(h(q % 12, 1, 950), h((q + 1) % 12, 1, 950), f) * 0.24 - 0.12; };

function i_tunelFinFijo(R, G, P) {
  const ad = (x, y, u, v, W, H, sem, k, a = 0) => i_hilada(P, x, y, u, v, W, H, sem, { pal: I_ADO, O: C.adobeSS, L: hex('#ecc898'), J: h(x, y, 951) > 0.5 ? C.arenaS : C.arena, j: 1.5, k, a, liso: true });
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    if (y < 22) i_adobes(P, x, y, 0.9, 0.1, 40);
    else if (y < 32) { const l = Math.floor((x + 20) / 72), fx = x + 20 - l * 72, fy = y - 22; P(x, y, fx < 1 || fy === 0 || fy === 9 ? i_K : fy < 3 ? C.maderaL : Math.sin(x * 0.09 + l * 2 + Math.sin(fy * 0.9 + l) * 1.6) > 0.72 ? C.maderaS : h(x >> 2, y, 952) > 0.9 ? C.maderaS : C.madera, 0, fy < 3 ? -60 : 70, 0.95, 0, 0.06); if (Math.abs(fx - 5) < 1 && fy === 5) P(x, y, hex('#c8c8d0')); }
    else if (y < 129) ad(x, y, x + 40, y - 32, 17, 8, 121, (0.55 + 0.45 * Math.min(1, (y - 31) / 14)) * (y > 123 ? 0.82 : 1) * (x > 286 ? 0.8 : 1));
    else { const z = (y - 129) / 51; ad(x, y, (x - 160) * (1.12 - z * 0.2) + 400, Math.pow(z, 0.85) * 60, 22, 11, 122, 1, 0.08); const a = i_vn(x, y * 2.2, 19, 953), i = y * 320 + x; if (a > 0.46 && h(x, y, 954) < (a - 0.42) * 5) { G.A[i] = h(x, y, 955) > 0.6 ? C.arenaL : h(x, y, 955) > 0.2 ? C.arena : C.arenaS; G.nx[i] = G.ny[i] = 0; } }
  }
  // huecos entre ladrillos, por donde se escurre la arena
  for (const [x0, y0, w] of [[112, 56, 16], [206, 72, 15], [150, 40, 17]]) for (let y = y0; y < y0 + 8; y++) for (let x = x0; x < x0 + w; x++) P(x, y, x === x0 || y === y0 ? i_K : y > y0 + 4 - ((x - x0) % 5) * 0.6 ? C.arena : hex('#4a3424'), 0, 0, 0.8);
  // el túnel que vuelve hacia la salida, con sus marcos de tablas
  const rt = i_rayo(299, 92, [{ id: 't', n: [0, -1], c: 6 }, { id: 's', n: [0, 1], c: 6 }, { id: 'i', n: [-1, 0], c: 4 }, { id: 'd', n: [1, 0], c: 4 }]);
  for (let y = 58; y < 132; y++) for (let x = 278; x < 320; x++) { const r = rt(x, y), z = r.d * 40, marco = z % 7 < 1.4, k = 0.35 + 0.6 * (1 - r.d); if (!r.p) P(x, y, hex('#cfe4f0'), 0, 0, 0.6, 0, 0.45); else if (marco && r.p.id !== 's') P(x, y, z % 7 < 0.5 ? C.maderaL : C.madera, 0, 0, k); else if (r.p.id === 's') P(x, y, h(x, y, 956) > 0.6 ? C.arenaS : C.arena, 0, 0, k); else ad(x, y, z, r.u + 20, 6, 3, 123, k); }
  for (let y = 56; y < 133; y++) for (let i = 0; i < 6; i++) P(273 + i, y, i === 0 || i === 5 ? i_K : i === 1 ? C.maderaL : (y * 0.3 + i * 2) % 7 < 1 ? C.maderaS : C.madera, i < 3 ? -60 : 60, 0, 1); for (let x = 270; x < 320; x++) for (let j = 0; j < 7; j++) P(x, 52 + j, j === 0 || j === 6 ? i_K : j === 1 ? C.maderaL : (x * 0.2 + j * 2) % 9 < 1 ? C.maderaS : C.madera, 0, j < 3 ? -60 : 60);
  // las vigas de caliza del techo de la cámara: la grande del fondo y la de delante, a la que se arrima Petrie
  for (let y = 44; y < 140; y++) for (let x = 0; x < 78; x++) i_sil(P, x, y, x + 60, 138, (y - 44) % 48, 48, 730 + Math.floor((y - 44) / 48), { k: 0.86, j: 1.4 }); for (let y = 44; y < 140; y++) { P(78, y, i_K); G.k[y * 320 + 79] *= 0.6; G.k[y * 320 + 80] *= 0.75; }
  for (let y = 86; y < 153; y++) for (let x = 40; x < 131; x++) { if (y < 94) { const m = 40 + (94 - y) * 0.9; if (x < m || x > 131 - (94 - y) * 0.6) continue; i_sil(P, x, y, x - 30, 110, y - 80, 30, 735, { k: 1.06, j: 0.5 }); G.ny[y * 320 + x] = -100; } else i_sil(P, x, y, x - 40, 91, y - 94, 59, 736, { k: 0.98 - (y - 94) * 0.003, j: 1.6 }); } for (let x = 40; x < 131; x++) { P(x, 153, i_K); if (x > 46) P(x, 94, I_CALL, 0, -110, 1.1); } for (let y = 94; y < 154; y++) { P(131, y, i_K); P(130, y, I_CALL, 118, 0, 1.05); }
  // la losa del techo de la cámara, de cuarcita pulida, limpia de ladrillos, y su agujero: el canto roto y lo hondo
  for (let y = 134; y < 168; y++) for (let x = 124; x < 268; x++) { const q = (y - 134) / 33, a = 142 - q * 16, b = 238 + q * 24; if (x < a || x > b || (x < 131 && y < 154)) continue; const bo = x - a < 1.5 || b - x < 1.5 || y > 164 || y < 135; if (y > 162) P(x, y, y > 166 ? i_K : I_CUAO, 0, 90, 0.95); else if (bo) P(x, y, i_K); else i_cuarcita(P, x, y, x, y * 2.4, 1, 26, 0, -70); }
  for (let y = 134; y < 160; y++) for (let x = 142; x < 200; x++) { const e = i_agujero(x, y); if (e < 1.16 && e >= 1) P(x, y, h(x >> 1, y, 957) > 0.4 ? I_CUAL : I_CUA[1], 0, y < 147 ? 60 : -100, 1.1); else if (e < 1) { const al = i_agujero(x, y - 7) >= 1; P(x, y, al ? (h(x >> 2, y, 958) > 0.5 ? I_CUA[0] : I_CUAO) : C.hondo1, 0, al ? 40 : 0, al ? 0.75 : 0.5, 0, al ? 0 : 0.1); if (al && (y & 3) === 1) P(x, y, I_CUAO, 0, 0, 0.6); } }
  for (let k = 0; k < 5; k++) { const a = k * 1.26 + 0.5; i_grieta(G, 170 + Math.cos(a) * 23, 147 + Math.sin(a) * 9, a, 9 + h(k, 1, 959) * 9, 130 + k); }
  // los trastos: el pico, el mazo y los cinceles; las tablas apiladas; el capazo de ladrillos; el sombrero y la chaqueta de Petrie colgados del puntal; la arena al pie de la pared
  i_oscuro(G, 250, 146, 22, 5); i_oscuro(G, 100, 158, 26, 4);
  i_obj(R, G, () => { for (const x of [184, 252]) { for (let y = 32; y < 134; y++) for (let i = 0; i < 7; i++) R.pset(x + i, y, i === 0 || i === 6 ? i_K : i === 1 ? C.maderaL : i === 5 ? C.maderaS : Math.sin(y * 0.17 + i * 1.4 + x) > 0.8 ? C.maderaS : C.madera); R.rect(x - 4, 32, x + 10, 36, i_K); R.rect(x - 3, 33, x + 9, 35, C.madera); R.rect(x - 3, 33, x + 9, 33, C.maderaL); R.rect(x - 2, 131, x + 8, 135, i_K); R.rect(x - 1, 132, x + 7, 134, C.maderaS); }
    for (let k = 0; k < 4; k++) { const y = 141 - k * 4, a = 230 + (k % 2) * 4; R.rect(a, y - 3, a + 40, y, i_K); R.rect(a + 1, y - 2, a + 39, y - 1, k % 2 ? C.madera : C.maderaL); R.rect(a + 1, y - 1, a + 39, y - 1, C.maderaS); }
    i_palo(R, 70, 151, 86, 98, 2); for (let a = -1; a <= 1; a += 0.05) { const X = Math.round(87 + a * 13), Y = Math.round(97 + a * a * 6 + a * 3); R.rect(X, Y - 2, X + 1, Y + 1, i_K); } for (let a = -0.95; a <= 0.95; a += 0.05) { const X = Math.round(87 + a * 13), Y = Math.round(97 + a * a * 6 + a * 3); R.pset(X, Y - 1, hex('#c8ccd8')); R.pset(X, Y, hex('#7a7e8c')); }
    i_cesto(R, 30, 158, 25, 15); for (let k = 0; k < 4; k++) { R.rect(20 + k * 5, 139 + (k & 1), 25 + k * 5, 144, i_K); R.rect(21 + k * 5, 140 + (k & 1), 24 + k * 5, 143, k & 1 ? C.adobe : C.adobeL); }
    R.rect(142, 160, 151, 163, i_K); R.rect(143, 160, 150, 162, C.maderaL); R.rect(151, 161, 160, 162, C.madera); R.linea(206, 160, 214, 157, hex('#c8ccd8')); R.linea(206, 161, 214, 158, i_K); R.linea(212, 162, 219, 161, hex('#9a9eaa')); R.linea(212, 163, 219, 162, i_K);
    R.rect(259, 60, 262, 61, hex('#c8c8d0')); R.rect(255, 62, 267, 82, i_K); for (let y = 62; y < 82; y++) for (let i = 1; i < 12; i++) R.pset(255 + i, y, i === 6 ? hex('#6a5230') : (y + i) % 7 === 0 ? hex('#8a6e40') : i < 4 ? hex('#d8b880') : i > 9 ? hex('#8a6e40') : hex('#b89860')); R.rect(253, 58, 270, 60, i_K); R.rect(254, 58, 269, 59, hex('#b89058')); R.rect(257, 52, 266, 58, i_K); R.rect(258, 53, 265, 57, hex('#d8b078')); R.rect(258, 56, 265, 57, hex('#5a3820'));
    for (let x = 200; x < 252; x++) { const H = Math.round(6 * Math.sin((x - 200) / 52 * 3.14) + h(x >> 1, 1, 960)); for (let j = 0; j < H; j++) R.pset(x, 133 - j, j === H - 1 ? C.arenaL : h(x, j, 961) > 0.7 ? C.arenaS : C.arena); } }, 1);
}

function i_tunelFin(R, t, o) {
  const G = i_lienzo(R, 'hueco cerca', i_tunelFinFijo), v = o.vela ?? 1, f1 = [108 + Math.sin(t * 1.2) * 2, 36], f2 = [222 + Math.sin(t * 1.35 + 1) * 2, 36];
  i_alumbra(R, G, [[f1[0], f1[1] + 9, 82, 0.8], [f2[0], f2[1] + 9, 82, 0.78], ...(o.focos ?? [])], t, 0.17);
  // en lo hondo del agujero, el temblor de la vela del muchacho y el agua
  if (v > 0) for (let y = 140; y < 156; y++) for (let x = 149; x < 192; x++) if (i_agujero(x, y) < 1 && i_agujero(x, y - 7) < 1) { const d = Math.hypot((x - 172 - Math.sin(t * 2) * 1.5) / 14, (y - 151) / 5); if (d + z_bay(x, y) * 0.5 < 1.05) R.pset(x, y, d + z_bay(x, y) * 0.3 < 0.42 ? hex('#f0b050') : d + z_bay(x, y) * 0.3 < 0.8 ? hex('#a8683a') : hex('#5e4450')); else if (Math.sin(x * 0.8 + t * 3 + y) > 0.75) R.pset(x, y, C.hondo3); }
  for (const f of [f1, f2]) { R.linea(222 * (f === f2) + 108 * (f === f1), 32, f[0], f[1], hex('#c8a468')); i_farol(R, Math.round(f[0]), f[1], t, f[1]); }
  // la escalera de cuerda, atada al puntal, que se mete por el agujero y tira
  for (const [a, b] of [[184, 167], [190, 175]]) R.linea(a, 126, b, 145, hex('#e8c888')); for (const k of [0.3, 0.55, 0.8]) R.linea(lerp(184, 167, k) - 1, lerp(126, 145, k), lerp(190, 175, k) + 1, lerp(126, 145, k), C.maderaL); R.rect(183, 123, 191, 126, i_K); for (let x = 184; x < 191; x++) R.pset(x, 124 + (x & 1), hex('#e8c888')); i_escala(R, (y) => 171 + Math.sin(t * 2.1) * (y - 145) * 0.12, 145, 151, 8, 5);
  i_polvo(R, 118, 120, 64, 86, t, 0.9, 35, 30); i_polvo(R, 212, 214, 80, 130, t, 0.9, 37, 34); i_polvo(R, 158, 160, 48, 133, t, 0.6, 39, 30);
  { const c = (t * 0.1) % 1, x = Math.round(lerp(196, 246, c)); i_bicho(R, x, 170, t, 1); }
  i_motas(R, 60, 270, 40, 140, t, 30, 17);
  return { suelo: 146, sueloAtom: 150, libre: [132, 148], libreAtom: [200, 232], frente: [131, 122], viga: [40, 86, 131, 153], agujero: [150, 140, 191, 154], faroles: [f1, f2], sombrero: [262, 55] };
}

// i_tunelFinDelante: el montón de arena y ladrillos de primer término, en sombra
function i_tunelFinDelante(R, t, o) { for (let x = 0; x < 320; x++) { const H = Math.round(4 + 11 * Math.pow(Math.abs(x - 160) / 160, 2.2) + Math.sin(x * 0.11) * 1.4 + h(x >> 1, 1, 962)); for (let j = 0; j < H; j++) { const y = 179 - j; R.pset(x, y, j === H - 1 ? hex('#d8ac6c') : j === H - 2 ? hex('#a07850') : h(x, y, 963) > 0.8 ? hex('#6a5450') : z_bay(x, y) < j / H - 0.3 ? hex('#7a5e4c') : hex('#54424a')); } }
  for (const [x, y, k] of [[14, 172, 1], [32, 177, 2], [286, 174, 3], [302, 168, 4]]) { R.rect(x, y - 6, x + 14, y, i_K); R.rect(x + 1, y - 5, x + 13, y - 1, k & 1 ? hex('#7a5c48') : hex('#6a5044')); R.rect(x + 1, y - 5, x + 13, y - 5, hex('#c09060')); } }

// i_bajada: LA CÁMARA EN CORTE, de lado: el túnel con su farol, las losas del techo con el boquete, la cámara de un solo bloque (x 34–286, y 46–158) con los sarcófagos y el agua (y 134–158)
const i_ejeEscala = (t) => (y) => 150 + Math.sin(t * 1.5 + y * 0.012) * Math.max(0, y - 34) * 0.045;

function i_bajadaFijo(R, G, P) {
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const dentro = x >= 34 && x <= 286 && y >= 46 && y <= 157, tunel = y >= 5 && y < 25 && x >= 70, bo = 11 + Math.round((h(y >> 1, x < 150 ? 1 : 2, 970) - 0.5) * 5) + (y > 38 ? 3 : 0), hueco = y >= 24 && y < 47 && Math.abs(x - 150) < bo;
    if (dentro) { const ao = (0.55 + 0.45 * Math.min(1, (y - 45) / 16)) * (0.62 + 0.38 * Math.min(1, Math.min(x - 33, 287 - x) / 14)); if (y < 60) i_hilada(P, x, y, x + 60, y - 46, 40, 14, 141, { k: ao, j: 1 }); else i_cuarcita(P, x, y, x, y, ao * (y < 62 ? 0.7 : 0.86), 80, 0, y === 62 ? -100 : 0); if (y >= 134 && y < 141) { P(x, y, C.aguaO); G.w[y * 320 + x] = 1; } }
    else if (tunel || hueco) { if (hueco && y >= 24) P(x, y, Math.abs(Math.abs(x - 150) - bo) < 3 ? I_CAL[3] : I_CALO, x < 150 ? 90 : -90, 0, 0.8); else if (y > 21) P(x, y, h(x, y, 971) > 0.5 ? C.arena : C.arenaS, 0, -60); else i_hilada(P, x, y, x, y - 5, 11, 5, 142, { pal: I_ADO, O: C.adobeSS, L: C.adobeL, J: C.arenaS, j: 1, liso: true, k: 0.9 }); }
    else if (y < 25) i_adobes(P, x, y, 0.9, 0.1);
    else if (y < 46) { const uu = x + 36, l = Math.floor(uu / 70); i_sil(P, x, y, uu - l * 70, 70, y - 25, 21, 750 + l, { k: 0.95, a: 0.08, j: 1.3 }); }
    else if (x >= 16 && x <= 304 && y < 172) i_cuarcita(P, x, y, x, y, 0.92, 0, 0, 0, 0.08);
    else { const g = h(x, y, 972), l = Math.floor(y + Math.sin(x * 0.06) * 3) % 7 === 0; P(x, y, l ? C.arenaSS : g > 0.8 ? C.arenaL : g < 0.2 ? C.arenaS : C.arena, 0, 0, 0.8, 0, 0.07); }
  }
  // los cantos del corte
  const li = (x0, y0, x1, y1) => { for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) P(x, y, i_K, 0, 0, 1, 0, 0.1); }; li(33, 46, 33, 158); li(287, 46, 287, 158); li(33, 158, 287, 158); li(16, 46, 16, 172); li(304, 46, 304, 172); li(16, 172, 304, 172); li(0, 46, 16, 46); li(304, 46, 319, 46);
  for (let x = 32; x < 288; x++) { P(x, 159, I_CUAL, 0, -80, 1, 0, 0.26); if (Math.abs(x - 150) > 14) { P(x, 46, i_K, 0, 0, 1, 0, 0.1); P(x, 45, I_CALL, 0, 80, 1, 0, 0.24); } } for (let y = 47; y < 159; y++) { P(32, y, I_CUAL, 80, 0, 1, 0, 0.26); P(288, y, I_CUAL, -80, 0, 1, 0, 0.26); }
  for (let x = 70; x < 320; x++) { P(x, 4, i_K); if (Math.abs(x - 150) > 12) { P(x, 25, i_K); P(x, 26, I_CALL, 0, -60, 1, 0, 0.2); } } for (let y = 4; y < 26; y++) P(69, y, i_K);
  i_grieta(G, 138, 28, 2.4, 15, 151); i_grieta(G, 166, 30, 0.7, 14, 153); i_grieta(G, 250, 26, 1.7, 18, 155); i_grieta(G, 60, 26, 1.4, 17, 157);
  // los sarcófagos, de pie en el suelo, con el agua a media altura, y las tablas del túnel
  i_oscuro(G, 224, 157, 46, 5); i_oscuro(G, 86, 157, 32, 4); i_sarcoLado(G, P, 186, 258, 106, 156, 1); i_sarcoLado(G, P, 64, 110, 118, 156, -1);
  i_obj(R, G, () => { for (const x of [92, 128, 186, 232, 280]) { R.rect(x, 5, x + 3, 22, i_K); R.rect(x + 1, 5, x + 2, 21, C.madera); R.pset(x + 1, 8, C.maderaL); } R.rect(72, 5, 319, 6, C.maderaS); R.rect(72, 5, 319, 5, C.madera); R.rect(136, 21, 164, 23, i_K); R.rect(137, 21, 163, 22, C.maderaL); }, 1);
  // lo que está bajo el agua se ve verdoso y apagado
  for (let y = 141; y < 158; y++) for (let x = 34; x <= 286; x++) { const i = y * 320 + x; G.A[i] = z_mez(G.A[i], C.aguaM, 0.5); G.k[i] *= 0.86; G.s[i] = 0; }
}

function i_bajadaP(R, t, o) {
  const u = Math.max(0, Math.min(1, o.baja ?? 0)), eje = i_ejeEscala(t), pie = Math.round(lerp(66, 149, u)), ex = eje(pie - 12), mx = Math.round(ex - 7), vela = o.vela ?? [mx + 19, pie - 15], G = i_lienzo(R, 'bajada general', i_bajadaFijo);
  const F = [[vela[0], vela[1] - 4, 74, 1], [172, 14, 34, 0.8], [150, 44, 26, 0.5], ...(o.focos ?? [])]; i_alumbra(R, G, F, t, 0.17);
  i_agua(R, G, [[vela[0], vela[1], 0, 0.9]], t, { c0: C.hondo2, c1: C.aguaO, esp: 0.6, f: 3.2, h: 8, brillo: 1.1 });
  // los reflejos del agua, que bailan en la piedra pulida, cerca de la vela
  for (let y = 78; y < 134; y++) for (let x = 36; x < 285; x++) { const d = Math.hypot(x - vela[0], (y - vela[1]) * 0.9), a = 0.42 * (1 - d / 92) * (0.35 + 0.65 * (y - 78) / 56); if (a > 0.05 && Math.sin(x * 0.17 + Math.sin(y * 0.24 + t * 1.7) * 2.2 + t * 1.1) + Math.sin(y * 0.36 - t * 1.3 + x * 0.05) > 1.35 + z_bay(x, y) * 0.3) R.pset(x, y, z_mez(R.pget(x, y), hex('#fff0b0'), a)); }
  i_farol(R, 172, 5, t, 3);
  // el haz del farol por el boquete y el polvo que se cuela
  for (let y = 26; y < 96; y++) { const q = (y - 26) / 70, w = 9 + q * 13; for (let x = Math.floor(150 - w); x <= 150 + w; x++) if ((0.34 - q * 0.32) * Math.min(1, (w - Math.abs(x - 150)) / 4) > z_bay(x, y) * 0.34) R.pset(x, y, z_mez(R.pget(x, y), C.fuegoL, 0.24)); }
  i_polvo(R, 141, 159, 46, 136, t, 0.45, 41, 30); i_motas(R, vela[0] - 60, vela[0] + 60, 60, 132, t, 22, 19);
  i_pato(R, 128, 139, t, 2);
  // una rana en la tapa del sarcófago pequeño, que parpadea y da un brinco cuando le llega la luz
  { const b = u > 0.62 && u < 0.72 ? Math.round(Math.sin((u - 0.62) * 31.4) * 6) : 0; i_rana(R, 92, 112 - b, t, vela[0] > 92 ? 1 : -1); }
  R.rect(140, 17, 160, 19, i_K); R.rect(141, 17, 159, 18, C.maderaL); i_escala(R, eje, 19, 154, 9, 7);
  return { suelo: pie, agua: 141, fondo: 157, muchacho: [mx, pie], vela, escala: Math.round(ex), libre: [118, 180], sarcofagos: [[186, 102, 280, 156], [46, 114, 110, 156]], hueco: [139, 25, 161, 46] };
}

// i_rana: una rana sentada, de 10 px, que parpadea y traga (x, el centro; y, donde se sienta)
const I_RANA = ['...kk.kk..', '..kGEkGEk.', '..kGKGGKGk', '.kGGGGGGGk', 'kGgGGkkkk.', 'kGgGGLLLk.', 'kggkGgLgk.', '.kkkkk.kkk'], I_RANA2 = I_RANA.map((f, j) => (j === 1 ? '..kGGkGGk.' : j === 2 ? '..kkkGkkkk' : f));

function i_rana(R, x, y, t, d = 1) { R.dibujo((t % 2.7) < 0.14 ? I_RANA2 : I_RANA, x - 5, y - 7, d, { k: i_K, K: i_K, G: hex('#8ac04a'), g: hex('#5a8a34'), E: hex('#fff0a0'), L: hex(Math.sin(t * 5) > 0.3 ? '#f0f4c0' : '#d8e8a0') }); }

// i_bajadaDelante: el agua en corte, que tapa las piernas de quien está dentro, con la línea de la superficie y las ondas alrededor de la escalera
function i_bajadaDelante(R, t, o) {
  const u = Math.max(0, Math.min(1, o.baja ?? 0)), vx = (o.vela ?? [i_ejeEscala(t)(137) + 12])[0];
  for (let x = 34; x <= 286; x++) { const s = 141 + Math.round(Math.sin(x * 0.12 + t * 1.6) * 0.6 + Math.sin(x * 0.31 - t * 2.1) * 0.4 + (u > 0.88 ? Math.sin(Math.abs(x - 150) * 0.5 - t * 7) * Math.max(0, 1 - Math.abs(x - 150) / 46) * 1.2 : 0)); for (let y = s; y < 158; y++) { const d = Math.abs(x - vx) / (110 * (0.4 + 0.6 * u)), c = y === s ? (Math.sin(x * 0.4 + t * 2) > d * 1.6 - 0.6 ? hex('#ffe8a8') : C.aguaL) : y === s + 1 ? C.aguaM : z_mez(C.aguaO, C.hondo1, (y - s) / 22); R.pset(x, y, z_mez(R.pget(x, y), c, y === s ? 0.85 : y === s + 1 ? 0.6 : 0.4)); } }
  for (let k = 0; k < 5; k++) { const f = (t * 0.45 + h(k, 1, 975)) % 1, x = Math.round(48 + h(k, 2, 975) * 226), y = Math.round(156 - f * 14); R.pset(x + Math.round(Math.sin(t * 5 + k)), y, C.aguaL); }
}

// i_sarcos: DESDE ARRIBA, POR EL HUECO: el agua que entra y sale, los dos sarcófagos abiertos y VACÍOS, la tapa grande corrida, la pequeña en el agua (el muchacho se sube a ella), los patos de alabastro
const i_rSarcos = i_rayo(160, -140, [{ id: 's', n: [0, 1], c: 182 }, { id: 'i', n: [-1, 0], c: 132 }, { id: 'd', n: [1, 0], c: 132 }]);

// i_cajon: un sarcófago visto desde arriba y de frente: la boca [xi, y0, xd, y1] (más ancha delante, ab px por lado), g el grueso, hondo cuánto baja por dentro, alto la cara de delante
function i_cajon(G, P, xi, xd, y0, y1, ab, g, hondo, alto) {
  for (let y = y0; y <= y1 + alto; y++) for (let x = xi - ab - 1; x <= xd + ab + 1; x++) { const q = Math.min(1, (y - y0) / (y1 - y0)), a = xi - ab * q, b = xd + ab * q; if (x < a || x > b) continue;
    if (x - a < 1 || b - x < 1 || y === y0 || y === y1 + alto) { P(x, y, i_K, 0, 0, 1); continue; } if (y > y1) { i_cuarcita(P, x, y, x, y * 1.2, 0.94 - (y - y1) / alto * 0.18, 60, x - a < 3 ? -90 : b - x < 3 ? 90 : 0, y < y1 + 3 ? -40 : 50, 0, I_CLA); continue; }
    const ia = a + g, ib = b - g, iy0 = y0 + g - 1, iy1 = y1 - g + 1; if (x < ia || x > ib || y < iy0 || y > iy1) { const canto = x > ia - 1.4 && x < ib + 1.4 && y > iy0 - 1.6 && y < iy1 + 1.6; if (canto) P(x, y, I_CUAL, 0, -100, 1.12, 40); else i_cuarcita(P, x, y, x + 90, y * 1.4, 1.14, 40, 0, -90, 0, I_CLA); continue; }
    const fy = iy0 + hondo, li = ia + 5 * Math.max(0, 1 - (y - iy0) / (iy1 - iy0)) + 2, ld = ib - 5 * Math.max(0, 1 - (y - iy0) / (iy1 - iy0)) - 2;
    if (y === iy0 || x < ia + 1 || x > ib - 1 || y === iy1) P(x, y, i_K, 0, 0, 0.9); else if (x < li || x > ld) i_cuarcita(P, x, y, y * 2, x, x < li ? 0.34 : 0.46, 0, x < li ? 80 : -80, 0); else if (y < fy) i_cuarcita(P, x, y, x + 200, y * 2, 0.3 + 0.3 * (y - iy0) / hondo, 30, 0, 70); else if (y === fy) P(x, y, i_K, 0, 0, 0.7); else { i_cuarcita(P, x, y, x + 300, y * 2.4, 0.8 + 0.2 * (y - fy) / (iy1 - fy), 70, 0, -80); }
  }
}

function i_sarcosFijo(R, G, P) {
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const r = i_rSarcos(x, y), id = r.p?.id, v = !id ? r.v - 182 : 0;
    if (!id) { if (y < 22) i_hilada(P, x, y, r.u + 300, y + 6, 40, 28, 161, { k: 0.7 + y * 0.008, j: 1.2 }); else i_cuarcita(P, x, y, r.u, y * 1.4, 0.72 + 0.28 * Math.min(1, (y - 21) / 10) * (y > 38 ? 0.9 : 1), 80, 0, y < 24 ? -100 : 0); }
    else if (id === 's') { const z = r.d * 230; i_cuarcita(P, x, y, r.u, z * 1.6, 0.6 + 0.3 * Math.min(1, r.e * 6), 0); const i = y * 320 + x; G.A[i] = z_mez(G.A[i], C.aguaM, 0.58); G.w[i] = 1; }
    else i_cuarcita(P, x, y, r.d * 200, y, 0.62, 40); }
  for (const [cx, cy, rx, ry] of [[136, 138, 56, 9], [220, 128, 38, 8], [214, 150, 26, 5], [74, 104, 30, 22]]) i_oscuro(G, cx, cy, rx, ry, 0.45);
  i_cajon(G, P, 96, 178, 66, 111, 5, 7, 17, 25); i_cajon(G, P, 198, 246, 74, 104, 3, 6, 11, 20);
  // la tapa grande, corrida: cruzada sobre la esquina izquierda, con su grueso y su sombra dentro del sarcófago
  const T4 = [[60, 74], [103, 58], [121, 97], [77, 116]], den = (x, y, dy = 0) => { let s = true; for (let k = 0; k < 4; k++) { const [ax, ay] = T4[k], [bx, by] = T4[(k + 1) % 4]; if ((bx - ax) * (y - dy - ay) - (by - ay) * (x - ax) < 0) s = false; } return s; };
  for (let y = 56; y < 128; y++) for (let x = 54; x < 132; x++) { if (den(x, y)) { const b = !den(x - 1, y) || !den(x + 1, y) || !den(x, y - 1), c = !b && (!den(x - 2, y) || !den(x, y - 2) || !den(x + 2, y)); if (b) P(x, y, i_K); else i_cuarcita(P, x, y, x * 0.9 + y * 0.4, y - x * 0.3, c ? 1.2 : 1.08, 55, 0, c ? -110 : -80); } else if (den(x, y, 7)) { if (!den(x - 1, y, 7) || !den(x + 1, y, 7) || !den(x, y + 1, 7)) P(x, y, i_K); else i_cuarcita(P, x, y, x, y, 0.74, 20, 0, 90); } else if (den(x - 6, y - 4, 7)) G.k[y * 320 + x] *= 0.58; }
  // la tapa pequeña, caída delante, que asoma del agua: ahí se sube el muchacho
  for (let y = 131; y < 151; y++) for (let x = 188; x < 244; x++) { const q = (y - 131) / 14, a = 195 - q * 4, b = 235 + q * 4; if (y > 145) { if (x >= 191 && x <= 239) { if (y > 148 || x === 191 || x === 239) P(x, y, i_K); else i_cuarcita(P, x, y, x, y, 0.72, 20, 0, 90); } continue; } if (x < a || x > b) continue; if (x - a < 1 || b - x < 1 || y === 131) P(x, y, i_K); else i_cuarcita(P, x, y, x * 1.1, y * 2, y === 145 ? 1.2 : 1.06, 40, 0, -90); }
  // la grieta del muro por donde entra el agua
  i_grieta(G, 246, 20, 1.9, 24, 171); i_grieta(G, 60, 24, 1.3, 20, 173); i_obj(R, G, () => { R.rect(239, 32, 245, 36, i_K); R.rect(240, 33, 244, 35, C.hondo1); }, 1);
}

function i_sarcosP(R, t, o) {
  const G = i_lienzo(R, 'sarcofagos general', i_sarcosFijo), rev = Math.max(0, Math.min(1, o.revela ?? 1)), v = o.vela === null ? null : o.vela ?? [222, 122], F = [v && [v[0], v[1] - 4, 24 + 100 * rev, 0.35 + 0.65 * rev], [160, 70, 70, 0.22 + 0.2 * rev], ...(o.focos ?? [])]; i_alumbra(R, G, F, t, 0.18);
  const fs = v ? [[v[0], v[1], 0, 0.8 * rev]] : []; i_agua(R, G, fs, t, { c0: C.aguaO, c1: C.hondo2, esp: 0.3, f: 0.3, h: 120, ver: 0.55, brillo: 0.9 });
  // la red de luz del agua en el suelo, en el muro y en las caras de los sarcófagos
  const lx = v?.[0] ?? 160, ly = v?.[1] ?? 80; for (let y = 22; y < 180; y++) for (let x = 6; x < 314; x++) { const i = y * 320 + x, muro = y < 44, cara = (y > 118 && y < 137 && x > 91 && x < 184) || (y > 110 && y < 125 && x > 195 && x < 250); if (!G.w[i] && !muro && !cara) continue; const d = Math.hypot(x - lx, (y - ly) * 1.2), a = (0.5 - d / 330) * (0.25 + 0.75 * rev) * (muro ? 0.7 : 1); if (a < 0.05) continue; const q = Math.sin(x * 0.16 + Math.sin(y * 0.19 + t * 1.2) * 2 + t * 0.7) + Math.sin(y * 0.24 - t * 0.9 + Math.sin(x * 0.11 + t * 0.6) * 2); if (Math.abs(q) < 0.13 + z_bay(x, y) * 0.1) R.pset(x, y, z_mez(R.pget(x, y), G.w[i] ? hex('#b8e8d0') : hex('#fff0b0'), a)); }
  // el agua que entra por la grieta (un chorrito con su espuma) y la corriente que sale por la izquierda
  for (let y = 35; y < 47; y++) for (let i = 0; i < 4; i++) R.pset(241 + i, y, (y * 2 - Math.floor(t * 22) + i * 3) % 7 < 3 ? hex('#e8fff8') : C.aguaL); for (let k = 0; k < 16; k++) { const f = (t * 0.9 + k / 16) % 1, a = h(k, 1, 980) * 3.14, X = Math.round(243 + Math.cos(a) * f * 20), Y = Math.round(47 + Math.sin(a) * f * 9); if (k / 16 > f * 0.5) R.pset(X, Y, f < 0.4 ? hex('#e8fff8') : C.aguaL); }
  for (let k = 0; k < 9; k++) { const f = (t * 0.1 + h(k, 2, 981)) % 1, y = Math.round(140 + h(k, 3, 981) * 24 + Math.sin(f * 9) * 2), x = Math.round(290 - f * 280), n = 4 + (k % 4) * 2; for (let i = 0; i < n; i++) if (x + i > 0 && G.w[y * 320 + x + i]) R.pset(x + i, y + (i > n / 2 ? 1 : 0), z_mez(R.pget(x + i, y), C.aguaL, 0.55)); }
  // dentro, nada: un charquito quieto con el reflejo de la vela
  for (const [cx, cy, rx, ry] of [[146, 100, 22, 3.6], [224, 95, 13, 2.4]]) for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = cx - rx; x <= cx + rx; x++) { const d = Math.hypot((x - cx) / rx, (y - cy) / ry) + Math.sin(x * 0.4) * 0.07; if (d >= 1) continue; const b = Math.abs(x - cx - rx * 0.35 - Math.sin(y * 1.7 + t * 1.6) * 1.6); R.pset(x, y, z_mez(R.pget(x, y), d > 0.84 ? C.aguaL : b < 2.2 ? hex('#fff0c0') : C.aguaO, d > 0.84 ? 0.55 : b < 2.2 ? 0.7 * rev : 0.62)); }
  i_pato(R, 60, 137, t, 1); i_pato(R, 156, 154, t, 3, -1); i_pato(R, 192, 60, t, 7);
  i_escala(R, (y) => 278 - (y - 4) * 0.08 + Math.sin(t * 1.4) * (y - 4) * 0.02, 4, 112, 8, 8); for (let a = 0; a < 6.28; a += 0.3) { const r = 5 + ((t * 5) % 5); R.pset(Math.round(270 + Math.cos(a) * r), Math.round(113 + Math.sin(a) * r * 0.4), C.aguaL); }
  i_motas(R, 60, 260, 30, 150, t, 26, 21);
  return { suelo: 140, libre: [198, 226], muchacho: [203, 140], vela: v, grande: [91, 66, 183, 136], pequeno: [195, 74, 249, 124], bocas: [[104, 73, 173, 105], [204, 80, 242, 99]], tapa: [60, 58, 121, 123], tapaPequena: [191, 131, 239, 149], patos: [[60, 137], [156, 154], [192, 60]], escala: 272 };
}

// i_sarcosDelante: EL BORDE ROTO DEL HUECO, que enmarca el cuadro: la cara de arriba de la losa, con la luz del farol, y el corte de la piedra (más ancho arriba, que es el lado que se ve)
const i_marco = (x, y) => { const dx = (x + 0.5 - 158) / 149, dy = (y + 0.5 - 92) / 84, an = Math.atan2(dy, dx), q = Math.floor((an + 3.1416) / 0.314), f = (an + 3.1416) / 0.314 - q, n = lerp(h(q % 20, 1, 985), h((q + 1) % 20, 1, 985), f); return Math.pow(Math.pow(Math.abs(dx), 3) + Math.pow(Math.abs(dy), 3), 1 / 3) + (n - 0.5) * 0.13 + (h(Math.floor(an * 40), 2, 985) - 0.5) * 0.012; };

function i_marcoFijo(R, G, P) {
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const e = i_marco(x, y), grueso = 0.045 + 0.075 * Math.max(0, (92 - y) / 92) + 0.02 * Math.abs(x - 158) / 160; if (e < 1) continue; const an = Math.atan2(y - 92, (x - 158) * 0.56);
    if (e < 1.012) P(x, y, i_K, 0, 0, 1, 0, 0.05); else if (e < 1 + grueso) { const q = Math.floor((an + 3.2) / 0.27), v = (e - 1) / grueso, g = h(x, y, 986); P(x, y, g > 0.9 ? I_CALO : (v * 3 + h(q, 2, 987)) % 1 < 0.2 ? I_CALL : z_mez(I_CAL[Math.floor(h(q, 3, 987) * 5)], I_CALO, 0.25), -Math.cos(an) * 90, -Math.sin(an) * 90, 0.62 + 0.25 * v + (h(q, 4, 987) - 0.5) * 0.2); }
    else if (e < 1.016 + grueso) P(x, y, I_CALL, 0, 0, 1.1, 0, 0.16); else { i_sil(P, x, y, (x + 100) % 170, 170, (y + 60) % 150, 150, 790, { k: 0.86 }); const a = i_vn(x, y, 15, 988), i = y * 320 + x; if (a > 0.55 && h(x, y, 989) < (a - 0.5) * 4) { G.A[i] = h(x, y, 990) > 0.5 ? C.arena : C.arenaS; G.nx[i] = G.ny[i] = 0; } } }
  for (const [x, y, a, s] of [[36, 20, -2.3, 181], [300, 150, 0.6, 183], [22, 150, 2.4, 185], [120, 6, -1.8, 187]]) i_grieta(G, x, y, a, 18, s);
}

const I_SARCO_SI = { m: null };   // la máscara del marco: 1 donde hay piedra

function i_sarcosDelante(R, t, o) {
  const G = i_lienzo(R, 'sarcofagos marco', i_marcoFijo); I_SARCO_SI.m ??= Uint8Array.from({ length: 57600 }, (_, i) => (i_marco(i % 320, Math.floor(i / 320)) >= 1 ? 1 : 0)); const m = I_SARCO_SI.m;
  i_alumbra(R, G, [[20, 196, 120, 0.62], [160, 92, 90, 0.2 * (o.revela ?? 1)]], t, 0.26, { si: (i) => m[i] });
  // la soga de la escalera, que pasa por encima del borde, y la arena que se escurre
  for (const d of [0, 8]) for (let y = 0; y < 12; y++) { R.pset(274 + d, y, (y >> 1) % 2 ? hex('#e8c888') : hex('#a88448')); R.pset(275 + d, y, i_K); }
  i_polvo(R, 96, 98, 15, 60, t, 0.8, 43, 26); i_polvo(R, 206, 207, 13, 52, t, 0.6, 45, 24);
}

// i_vela: LA VELA en la mano [x, y] del muchacho: la cera, la llama y su resplandor
export function i_vela(R, x, y, t) { i_halo(R, x, y - 9, 22, C.fuego, 0.45, t); for (let j = 0; j < 7; j++) { R.pset(x - 2, y - j, i_K); R.pset(x - 1, y - j, hex('#fffaf0')); R.pset(x, y - j, hex('#f4e4c0')); R.pset(x + 1, y - j, hex('#c8b088')); R.pset(x + 2, y - j, i_K); } R.pset(x - 2, y - 4, hex('#fffaf0')); i_llama(R, x, y - 8, t, 0.85, 4); }

// las vistas: [pinta, delante], y las bases de lo que se apoya en el suelo, [x0, y0, x1, y1 (donde pisa), nombre], para el aviso PIES de medir-planos --orden
const I_TRAMPAS = { cuarto: { general: [i_cuarto, i_cuartoDelante] }, pozos: { general: [i_pozos, i_pozosDelante] }, pasillo: { general: [i_pasillo, i_pasilloDelante], cerca: [i_final, i_finalDelante] }, lodo: { general: [i_lodo, i_lodoDelante] } };

const I_CAMARA = { hueco: { general: [i_huecoP, i_huecoDelante], cerca: [i_tunelFin, i_tunelFinDelante] }, bajada: { general: [i_bajadaP, i_bajadaDelante] }, sarcofagos: { general: [i_sarcosP, i_sarcosDelante] } };

const i_BASES = {
  'trampas cuarto general': [[71, 103, 89, 130, 'la tinaja'], [89, 117, 107, 131, 'la tinaja rota'], [217, 114, 235, 131, 'la tinaja rota de la derecha'], [236, 84, 249, 131, 'las palancas'], [248, 129, 268, 142, 'el capazo'], [112, 139, 126, 146, 'el candil'], [33, 141, 55, 151, 'la soga'], [262, 152, 292, 160, 'los cascotes']],
  'trampas pozos general': [[17, 104, 39, 117, 'el capazo'], [46, 58, 54, 103, 'la palanca'], [149, 110, 167, 119, 'la soga'], [105, 90, 119, 104, 'el cuenco roto'], [252, 81, 272, 109, 'la tinaja'], [273, 98, 291, 111, 'la tinaja rota']],
  'trampas pasillo general': [[288, 112, 319, 143, 'el montón de piedra'], [276, 100, 284, 141, 'la palanca']],
  'trampas pasillo cerca': [[88, 88, 108, 149, 'las palancas'], [36, 136, 84, 154, 'el montón de la izquierda'], [238, 138, 282, 152, 'el montón de la derecha'], [234, 155, 258, 169, 'el capazo'], [64, 156, 84, 168, 'la soga']],
  'trampas lodo general': [],
  'camara hueco general': [],
  'camara hueco cerca': [[40, 86, 130, 153, 'la viga de caliza'], [17, 139, 43, 158, 'el capazo'], [230, 126, 274, 141, 'las tablas'], [184, 32, 190, 135, 'el puntal'], [252, 32, 258, 135, 'el puntal de la derecha']],
  'camara bajada general': [[184, 99, 282, 156, 'el sarcófago grande'], [46, 111, 112, 156, 'el sarcófago pequeño']],
  'camara sarcofagos general': [[90, 66, 184, 136, 'el sarcófago grande'], [60, 56, 122, 124, 'la tapa'], [194, 74, 250, 124, 'el sarcófago pequeño']],
};
