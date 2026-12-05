// Fontanería y decorados del episodio 50 (El Libro de Enoc: el libro que solo Etiopía conservó entero durante mil años),
// con el canon del 43 (relato hablado, ATOM EN ESCENA con atom-personaje.js y PAUSAS «fíjate» en gris azulado), al nivel
// de episodios/ESTANDAR.md: el detalle de siempre. Reutiliza F el estudio de las pausas del 43 (hm-comun.js: estudio) y
// añade: A Gondar en 1770 (gondar), B la Judea antigua y el cielo de Enoc (judea), C los Vigilantes: el Hermón, la aldea,
// la forja, los gigantes, el río y el palacio del sueño (vigilantes), D Etiopía de los monasterios: Aksum, Debre Damo, el
// taller del monje y la iglesia de hoy (etiopia), E Qumrán y las bibliotecas: la cueva 4, la sala del museo de
// Jerusalén, Oxford en 1821 y Ajmim junto al Nilo (qumran), y las piezas (d_* y pausa).
// RESPETO: nada se ridiculiza. Los ángeles y Dios NO son personajes: los ángeles (los Vigilantes) son siluetas de luz con
// alas, sin cara, y Dios no se dibuja (luz, el palacio). Enoc sí sale, como un anciano (EN.enocEN).
// SIN LETRAS en pantalla (solo números y símbolos): el ge'ez, el arameo y el griego son trazos y renglones que no se
// leen (bloques de signos inventados, nunca letras reales legibles). NADA MORBOSO: los gigantes, siempre de lejos, de
// espaldas o en silueta, se comen las cosechas; ninguna violencia; la espada de Asael no se usa contra nadie.
// CADA ENCUADRE TRAE DOS CÁMARAS (o.camara: 'general' y la otra de su cabecera); lo que va delante de los personajes, en
// <x>Delante. La barra del tiempo (x 20–170, y 0–14) y la zona de Atom (x 278–318, y 4–44) se dejan tranquilas.
//
//   import * as T from '/atomo/plato/escenas/en-comun.js';
//   const { E, R, M } = await T.preparar('en-gancho');
//   T.rodar(E, R, [[0, (t) => T.gondar(R, t, { encuadre: 'corte' })]], { año: 1770 });
import { escena } from '/atomo/plato/escena.js';
import { crearRoma } from '/atomo/plato/kits/pixel-roma.js';
import { conChibi, ELENCO_CHIBI, tela } from '/atomo/plato/kits/pixel-chibi.js';
// el reparto del 50 por su nombre (ELENCO_CHIBI lo pisan las uniones posteriores)
export { ELENCO_EN as EN } from '/atomo/plato/kits/pixel-chibi.js';
import { hex } from '/atomo/plato/kits/pixel-retro.js';
import { chincheta } from '/atomo/plato/escenas/ov-mapas.js';
import { mapa } from '/atomo/plato/escenas/fa-comun.js';
import { C as COV, rodar as rodarOv, primerT, cielo, arbol, bandada, viento, gato, mano, brazo, silla, visto, tinte, monitorGrande, halcon, fugaz, motas } from '/atomo/plato/escenas/ov-comun.js';
import { a_cifras } from '/atomo/plato/escenas/do-comun.js';
import * as AT from '/atomo/plato/escenas/atom-personaje.js';

export { primerT, cielo, arbol, bandada, viento, gato, mano, brazo, silla, visto, tinte, monitorGrande, halcon, fugaz, motas, chincheta, tela, mapa, ELENCO_CHIBI, a_cifras, AT };
// F · el estudio de las pausas (del 43): se usa tal cual
export { estudio, estudioDelante } from '/atomo/plato/escenas/hm-comun.js';

const pal = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, hex(v)]));
export const C = {
  ...COV,
  ...pal({
    // el pergamino, la piel de cabra y la tinta (negra y roja, la de los manuscritos etíopes); el cuero de las tapas
    pergamino: '#ecdcb0', pergaminoS: '#c8b080', tinta: '#2a1e18', tintaR: '#b02a24', tapa: '#6a3a1e', tapaS: '#4a2812',
    // la piedra de Gondar (basalto oscuro con argamasa clara), la caliza de Judea y Qumrán, el ocre de la tierra etíope
    basalto: '#4a4448', basaltoL: '#6a6268', argamasa: '#c8bca0', caliza: '#e0d0aa', calizaS: '#b09c74', ocre: '#b87a3e',
    // el oro y el fuego de las lámparas y las velas; la luz de los ángeles (blanca azulada) y la del palacio del sueño
    oro: '#e8b830', fuego: '#ffb040', fuegoL: '#fff0a0', luzAngel: '#e8f0ff', luzAngelS: '#a8b8e8', cristal: '#b8e0f0',
    // el Hermón nevado, el río Dan, los campos de trigo de la aldea, el desierto de Judea y el mar Muerto
    nieve: '#f4f6fa', nieveS: '#b8c4d8', rio: '#4a8ab0', trigo: '#e0c070', trigoS: '#b0904a', mar: '#5aa0b0',
    // el museo (cristales de las mesas), Oxford (madera y libros), el móvil
    vidrio: '#cfe4e8', madera: '#7a5232', maderaS: '#5a3a20', pantalla: '#4a8ac8',
  }),
};

export async function preparar(id) {
  const E = await escena(id, 'ep50');
  const R = conChibi(await crearRoma(document.getElementById('lienzo')));
  // la barra del tiempo: el rollo (hace 2.300 años, Judea), la cruz etíope (los siglos de Aksum, Judas, Agustín y los
  // monjes), el códice (1770–1886: Bruce, Laurence, Ajmim) y la lupa (1952–hoy: Qumrán, Milik y la Etiopía de hoy)
  Object.assign(R.ICONOS, {
    rollo: ['.#####.', '#.....#', '.#####.', '.#...#.', '.#####.', '#.....#', '.#####.'],
    cruz: ['...#...', '..###..', '...#...', '#######', '...#...', '..###..', '...#...'],
    codice: ['######.', '#....##', '#.##.##', '#....##', '#.##.##', '#....##', '######.'],
    lupa: ['.###...', '#...#..', '#...#..', '#...#..', '.###...', '....##.', '.....##'],
  });
  R.tramosTiempo([[-350, 0, R.PALA.ORO, 'rollo'], [0, 1000, R.PALA.MORADO ?? R.PALA.ROJO, 'cruz'], [1000, 1900, R.PALA.VERDE ?? R.PALA.ROJO, 'codice'], [1900, 2027, R.PALA.ROJO, 'lupa']]);
  R.companero = () => {};   // canon del 43: Atom no vive en la esquina, actúa en la escena (T.AT)
  return { E, R, M: (k, d) => E.marca(k, d) };
}
export const rodar = rodarOv;

const h = (x, y, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
export function lerp(a, b, u) { return a + (b - a) * u; }
// un instante dentro de la frase de la marca k: f = 0 su comienzo, f = 1 su final
export const momento = (M, k, f) => { const a = M(k, 0), b = M(k + '_fin', a + 12); return a + (b - a) * f; };

// relleno provisional (lo sustituye el decorado de verdad): un degradado tramado, para que la página pinte
const provisional = (R, t, c0, c1) => { for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, (y / 180 + h(x >> 2, y >> 2) * 0.15) > 0.55 ? c1 : c0); };

// ── A · Gondar, 1770 ────────────────────────────────────────────────────────────────────────────────────────────────
// La capital del emperador de Etiopía en las tierras altas, bajo la luz de la tarde (el sol bajo a la izquierda, x 58,
// y 42: las caras de la izquierda en luz, las de la derecha en sombra, las sombras hacia la derecha). Cada encuadre pinta
// los 320 × 180 en cada fotograma: el cielo tramado (siete tonos, cirros y cúmulos de tres tonos a tres velocidades) y lo
// fijo en búferes de R.nuevo() que se pintan una vez; encima la vida con t. Sin letras: el ge'ez del códice son renglones
// de trazos negros y rojos que no se leen.
// o.encuadre:
//   'corte' (por omisión), o.camara 'general': EL PATIO DEL CASTILLO DE FASILIDES. Al fondo, montes lilas y colinas con
//     eucaliptos, chozas redondas (tukul) que echan humo y una iglesia redonda con techo cónico (x ~284); la muralla del
//     recinto con almenas (y 98–116), una torre de guardia redonda (x 70) y una puerta en arco (x ~304) con su guardia.
//     EL CASTILLO (basalto pardo con argamasa clara, hiladas, luz y sombra): cuerpo principal x 108–236 (base y 116),
//     torres redondas con cúpula en x 98 y x 242, torre alta cuadrada x 172–209 (hasta y 18 con sus torrecillas), dos
//     pisos de ventanas en arco, balcón de madera (x 178–206, y 78), la gran puerta (x 150–170) con escalones y dos
//     guardias con lanza, palomas en las almenas y un banderín rojo que ondea. El patio de tierra batida (pisadas, piedras,
//     matas, la sombra del castillo hacia la derecha), el SICÓMORO grande a la izquierda (tronco x ~32, copa x 0–76, y
//     48–112) que se mece y suelta hojas, un perro que duerme a su pie (x 46), milanos que planean, gente pequeña con
//     shammas que pasa por el fondo (y 122: un sacerdote con sombrilla de flecos, un mulero con su mula cargada, una mujer
//     con un cántaro), gallinas que picotean (x ~214), y EL TOLDO DE LOS ESCRIBAS a la derecha (x 220–300, y 114–150):
//     tela con franjas y faldón que ondea, alfombra, tres escribas que copian (cabeceo y mano que escribe), pilas de libros,
//     un tintero de cuerno y una bolsa de cuero colgada. Suelo y 150 (pies en y 150), libre x 30–210.
//     o.camara 'sala': DENTRO DE UNA SALA DEL CASTILLO: techo de vigas, muro de basalto de sillares grandes con restos de
//     encalado, la ventana en arco (hueco x 202–240, y 40–100, con el derrame y las contraventanas) por la que se ve la
//     ciudad (colinas, chozas con humo, una iglesia, una torre del castillo, nubes y un milano, todo recortado al hueco), el
//     haz de luz que entra hacia abajo a la izquierda con sus motas y cae sobre el atril; un TAPIZ etíope (x 120–160, y
//     20–90: bandas de colores y cruces, flecos que se mecen), otro paño rojo con cruz a la derecha (x 262–300, y 52–110),
//     las BOLSAS DE CUERO de los manuscritos colgadas de clavijas (x 14–84, y 46–86), una lámpara de bronce colgada (x 100,
//     y 52) con tres llamas que tiemblan, el BAÚL (x 252–306, y 124–150) con libros envueltos en telas de colores, el
//     suelo de losas con una gran alfombra, y el ATRIL de madera con el CÓDICE abierto (x 148–188, y 116–137; páginas de
//     pergamino a dos columnas con renglones negros y rojos y la cabecera de lacería): Devuelve .codice [168, 126].
//     o.brilla 0–1 enciende el códice (halo cálido tramado, rayos que giran, chispas y los renglones en oro).
//     o.escriba (true por omisión): un escriba (EN.escribaEtEN) copia sentado tras su mesita baja en la esquina (x ~44–74,
//     solo asoma de la cintura arriba; la pluma se mueve); false lo quita (si la escena lo pone ella).
//     Suelo y 150, libre x 86–250 (el atril ocupa x 143–193: quien lee se planta con R.actor en x 196, dir −1, o en x 126,
//     dir 1, de cara al libro, que le queda a la altura de la cara).
//   'puerto': LA SALIDA: Massawa, en el mar Rojo. Montes lilas al fondo, la ciudad de piedra de coral encalada al otro
//     lado del agua (x 0–150: casas de azotea, ventanas en arco, balcones de celosía, una cúpula y un alminar, palmeras),
//     el mar con oleaje que se mueve, destellos del sol y una barca de pesca que cruza, gaviotas, y el BARCO de vela
//     (casco de tablazón con franja clara, castillo de popa con ventanas, dos palos con vergas latinas, marineros, banderín)
//     amarrado al muelle con su cabo y su plancha (x ~200–306, flotación y 132, palos hasta y ~50). El muelle de sillares de
//     coral en perspectiva (y 136–180) con norays, argollas, charcos, fardos y tinajas al fondo (x 54–98) y porteadores
//     pequeños que pasan con fardos en la cabeza (y 141). o.zarpa 0–1: suelta amarras, despliega las velas y se aleja hacia
//     el horizonte (se hace pequeño). Suelo y 150 (el muelle), libre x 20–180.
// Llama a gondarDelante(R, t, o) con las mismas opciones después de los actores: matas, piedras y un ágave en las esquinas
// de abajo ('corte'), el fleco de la alfombra y un cojín ('sala'), cajas y un rollo de cuerda ('puerto').
export function gondar(R, t, o = {}) {
  const enc = o.encuadre ?? 'corte';
  if (enc === 'puerto') return a_puertoG(R, t, o);
  if (o.camara === 'sala') return a_salaG(R, t, o);
  return a_corteG(R, t, o);
}
// Lo que va por delante de los actores (pintarlo después de ellos, con las mismas opciones que gondar): solo en las
// esquinas de abajo (y > 156), nunca tapa caras.
export function gondarDelante(R, t, o = {}) {
  const enc = o.encuadre ?? 'corte', { rect, pset, disco, linea } = R;
  if (enc === 'puerto') {
    // cajas de madera apiladas (abajo a la izquierda) con sus flejes y una marca pintada (un rombo)
    for (const [x0, y0, w, hh] of [[-2, 160, 30, 20], [4, 146, 22, 15]]) {
      rect(x0, y0, x0 + w, y0 + hh, C.k); rect(x0 + 1, y0 + 1, x0 + w - 1, y0 + hh, GC.made); rect(x0 + 1, y0 + 1, x0 + w - 1, y0 + 2, GC.madeL);
      for (let yy = y0 + 5; yy < y0 + hh; yy += 5) rect(x0 + 1, yy, x0 + w - 1, yy, GC.madeS);
      rect(x0 + w - 3, y0 + 1, x0 + w - 1, y0 + hh, GC.madeS); rect(x0 + 4, y0 + 1, x0 + 5, y0 + hh, GC.flejeS);
      const cx = x0 + Math.round(w / 2) + 2, cy = y0 + Math.round(hh / 2) + 1; for (let i = -2; i <= 2; i++) { pset(cx + i, cy - 2 + Math.abs(i), GC.marca); pset(cx + i, cy + 2 - Math.abs(i), GC.marca); }
    }
    // el rollo de cuerda (abajo a la derecha): espiras de cuerda con su luz
    { const cx = 300, cy = 172; disco(cx, cy + 2, 17, a_mezG(GC.cor, C.k, 0.35));
      for (let r = 15; r >= 3; r -= 3) { disco(cx, cy, r + 1, GC.cuerdaS); disco(cx, cy, r, GC.cuerda); for (let a = 0; a < 6.28; a += 0.5) pset(Math.round(cx + Math.cos(a + r) * r), Math.round(cy + Math.sin(a + r) * r * 0.6), GC.cuerdaS); pset(cx - Math.round(r * 0.6), cy - Math.round(r * 0.45), GC.cuerdaL); }
      disco(cx, cy, 2, GC.cuerdaS); linea(cx - 15, cy + 2, cx - 30, cy + 8, GC.cuerda); linea(cx - 15, cy + 3, cx - 30, cy + 9, GC.cuerdaS); }
    return;
  }
  if (o.camara === 'sala' && enc === 'corte') {
    // el borde de la alfombra con su cenefa y el fleco que asoma abajo
    for (let x = 56; x <= 276; x++) { const g = (x >> 2) % 4; rect(x, 174, x, 177, g === 0 ? GC.oro : g === 2 ? GC.azul : GC.rojoS); pset(x, 173, GC.rojo); if (x % 2 === 0) { pset(x, 178, GC.shama); pset(x + (Math.sin(t * 2 + x) > 0.6 ? 1 : 0), 179, GC.shamaS); } }
    // el cojín bordado (abajo a la izquierda), con sus borlas
    { const x0 = 4, y0 = 162; rect(x0, y0 + 1, x0 + 40, y0 + 17, C.k); rect(x0 + 1, y0, x0 + 39, y0 + 16, GC.rojo); rect(x0 + 1, y0 + 12, x0 + 39, y0 + 16, GC.rojoS); rect(x0 + 1, y0, x0 + 39, y0 + 1, GC.rojoL);
      for (let i = 0; i < 8; i++) { const cx = x0 + 5 + i * 4.5; pset(Math.round(cx), y0 + 6, GC.oro); pset(Math.round(cx) - 1, y0 + 7, GC.oro); pset(Math.round(cx) + 1, y0 + 7, GC.oro); pset(Math.round(cx), y0 + 8, GC.oroS); }
      rect(x0 + 1, y0 + 4, x0 + 39, y0 + 4, GC.oroS); rect(x0 + 1, y0 + 10, x0 + 39, y0 + 10, GC.oroS);
      for (const bx of [x0, x0 + 40]) { const s = Math.round(Math.sin(t * 2.4 + bx) * 0.6); pset(bx + s, y0 + 17, GC.oro); pset(bx + s, y0 + 18, GC.oroS); } }
    // el MESOB (abajo a la derecha, x 284–316, y 158–180): el cesto alto de mimbre con su tapa cónica, en espiral de colores
    { const cx = 300;
      for (let y = 158; y < 180; y++) { const tapa = y < 168, w = tapa ? 4 + (y - 158) * 1.3 : y < 172 ? 14 - (y - 168) : 11 + (y - 172) * 0.6;
        for (let x = Math.round(cx - w); x <= Math.round(cx + w); x++) { const e = x === Math.round(cx - w) || x === Math.round(cx + w), b = (y + ((x - cx) >> 2)) % 6;
          let c = e ? C.k : b < 2 ? GC.paja : b === 2 ? (tapa ? GC.rojo : GC.verde) : b === 3 ? GC.pajaL : b === 4 ? (tapa ? GC.azul : GC.rojo) : GC.pajaS;
          if (!e && x > cx + w * 0.5) c = a_mezG(c, C.k, 0.3); else if (!e && x < cx - w * 0.4) c = a_mezG(c, C.blanco, 0.12); pset(x, y, c); } }
      rect(cx - 15, 167, cx + 15, 167, C.k); pset(cx, 157, GC.oro); pset(cx, 156, GC.oroS); }
    return;
  }
  // 'corte': matas de hierba alta que se mecen y piedras (abajo a la izquierda); piedras y un ágave (abajo a la derecha)
  for (const [px, py, r] of [[6, 176, 7], [22, 178, 5], [306, 177, 8], [292, 179, 4]]) { disco(px, py, r, GC.pie); disco(px - 1, py - 1, r - 2, GC.pieL); pset(px - 2, py - r + 2, GC.blanco); disco(px + 2, py + 2, r - 3, a_mezG(GC.pie, C.k, 0.3)); }
  for (let k = 0; k < 16; k++) { const x0 = 2 + k * 2.2, base = 180, alto = 10 + Math.round(h(k, 1, 640) * 12), m = Math.sin(t * 1.8 + k * 0.6) * 2.5;
    for (let j = 0; j < alto; j++) { const u = j / alto; pset(Math.round(x0 + m * u * u + (k % 3 - 1) * u * 3), base - j, j > alto - 3 ? GC.hierL : k % 2 ? GC.hier : GC.hierS); } }
  { const ax = 300, ay = 170; for (let k = 0; k < 9; k++) { const a = -Math.PI / 2 + (k - 4) * 0.32, l = 16 - Math.abs(k - 4) * 1.6; for (let d = 0; d < l; d++) { const xx = Math.round(ax + Math.cos(a) * d), yy = Math.round(ay + Math.sin(a) * d * 1.1 + (d * d) / 60 * Math.abs(k - 4)); pset(xx, yy, d > l - 3 ? GC.agaveL : GC.agave); pset(xx + 1, yy, GC.agaveS); } } }
}
// ── B · La Judea antigua y el cielo de Enoc ─────────────────────────────────────────────────────────────────────────
// Dos lugares: la habitación de un escriba judío de noche, hace unos 2.300 años, y el cielo por el que el ángel lleva a
// Enoc. Cada encuadre pinta los 320 × 180 en cada fotograma: lo fijo en un búfer (b_jCapa) y encima la vida.
// o.encuadre:
//   'escriba' (por omisión), o.camara 'general': LA HABITACIÓN DEL ESCRIBA de noche: muros de caliza con el enlucido
//     gastado (manchas, grietas, piedra vista donde se ha caído, un zócalo de ocre rojo), techo de vigas y cañizo, el
//     hollín de la lámpara en la pared; a la izquierda una tinaja grande, una cesta de rollos y una HORNACINA (x 18–64,
//     y 40–100) con jarras, rollos atados, un jarro de rollos y un vaso de cálamos; un manto de lana a rayas colgado
//     de un clavo (x 86–106) y un zurrón; en el centro una VENTANA honda (hueco x 152–188, y 40–82) con la calle de
//     noche: la luna creciente, estrellas que titilan, la torre de la ciudadela, la casa de enfrente con un ventanuco
//     que parpadea y una palmera; por la calle pasan dos SOLDADOS GRIEGOS pequeños (casco con penacho rojo, escudo
//     redondo, lanza), recortados al hueco (o.soldados, por omisión true; o.soldadosT: el instante en que empiezan a
//     cruzar, por omisión 0,6 s, y cruzan de derecha a izquierda en ~6 s); un estante con cuencos y una balanza; a la
//     derecha una PUERTA (hueco x 258–300, y 56–150) con una cortina de lana a rayas que se mece; una tinaja de agua.
//     En el suelo de tierra batida, una estera de junco con un cojín (x 108–140) donde se pone el escriba, y la MESA
//     BAJA (x 142–238, tablero y 136–145, faldón hasta y 151, patas hasta y 158) con la PIEL extendida (x 154–206),
//     el tintero de barro delante (x 192–201), el cuchillo, el vaso de cálamos y la LÁMPARA DE ACEITE de barro con su
//     llama (x 211, y 128) que tiembla: tiñe de naranja todo el cuarto (la luz cae con la distancia y parpadea), echa
//     un hilo de humo y una polilla le da vueltas; una salamanquesa corre a ratos por la pared (x 196–246, y 20–60).
//     o.sombra: x del centro del escriba (por omisión 126) para su SOMBRA GRANDE en la pared, que tiembla con la llama
//     (false: sin sombra). o.escribe 0–1: los renglones (de derecha a izquierda) van apareciendo en la piel (0,55).
//     Suelo y 150. Devuelve { suelo, lampara, mesa, piel, pluma, ventana, puerta, nicho }.
//     Cámara 'rollo': DE CERCA, SOBRE LA MESA: el tablero de madera con vetas, la lámpara a la izquierda (llama x 16,
//     y 34) con su luz que tiembla, a la derecha el tintero, un vaso con cálamos y un trapo, a la izquierda la regla, el
//     cuchillo y la piedra pómez; en medio la PIEL (x 44–276) que sale de un rollo de arriba (y ~22–32), cosida, con las
//     rayas secas y los renglones en tres columnas de signos inventados (trazos que no se leen). o.escribe 0–1: se
//     escribe el renglón de abajo (y 142), de derecha a izquierda, y la piel sube un renglón cada vez que se acaba uno;
//     la tinta fresca brilla. La MANO del escriba con el cálamo (T.brazo desde abajo a la derecha, manga de lana
//     parda) sigue la punta (o.mano, por omisión true; false: sin mano). Devuelve { pluma, piel }.
//     o.genealogia true (en 'rollo'): la piel quieta con dos renglones arriba y abajo y en medio una FILA DE SIETE
//     SILUETAS de antepasados dibujadas a tinta (Adán, Set, Enós, Cainán, Mahalalel, Jared y Enoc, como en Génesis 5),
//     sobre una raya de suelo (y 118), cada una con sus años encima (930 … 962, y 365 en oro para Enoc; o.edades false
//     las quita). o.fila 0–1 avanza la lista: cada figura nace (crece, con un brillo de oro), tiene a su hijo al lado y
//     se apaga (queda en un trazo pálido); Enoc, el último, no se apaga: camina hacia una LUZ al final del rollo
//     (x 266, y 98) y se deshace en ella. Sin mano por omisión. Devuelve { pluma, piel, luz, enoc, figuras }.
//   'cielo', o.camara 'general': EL VIAJE DE ENOC POR LOS CIELOS: un cielo nocturno tramado (añil al azul) con la Vía
//     Láctea en diagonal, estrellas en tres tamaños que titilan, nubes de nebulosa de tres tonos a tres velocidades y
//     una estrella fugaz de vez en cuando; abajo el arco de la tierra (y 160–180) con montañas nevadas, el mar con el
//     reflejo de la luna y luces de pueblos que titilan; el CAMINO DE LUZ (y 146–154, x 0–206, chispas que corren) que
//     lleva a las SEIS PUERTAS DEL SOL al este (arcos x 204–318, base y 146, arriba y 96), una encendida (o.puerta 0–5,
//     por omisión 2; −1 ninguna) con el sol que asoma y los rayos que giran; los ALMACENES DE LOS VIENTOS: cuatro
//     tinajas enormes de nube (centros (28, 58), (70, 102), (250, 58) y (212, 34)) de cuya boca salen remolinos
//     (o.vientos 0–1, por omisión 0,6) y se les levanta la tapa; y los CAMINOS DE LA LUNA: una órbita punteada (centro
//     (140, 62), radios 74 × 20) con las fases pintadas en pálido y la luna que la recorre (o.luna 0–1, por omisión
//     avanza sola con t) con su fase. o.angel: x del ÁNGEL GUÍA (por omisión 150; false: sin él), una silueta de luz
//     con alas, SIN CARA, que flota sobre el camino y señala hacia las puertas (o.angelDir 1 / −1). Suelo y 150 (el
//     camino de luz), libre x 20–200. Devuelve { suelo, angel, puertas: [[x, y] del centro de cada arco], sol, luna }.
//     Cámara 'puertas': LAS PUERTAS DEL SOL DE CERCA: seis arcos grandes de piedra clara (x 14–316, arcos de y 70 a 150)
//     bajo un entablamento con estrellas (y 46–62), cada una con su número (1–6) en la clave (o.numeros false los
//     quita); detrás de los huecos el cielo de la noche, y en la puerta o.puerta el amanecer: el SOL asoma desde las
//     nubes (o.sale 0–1, por omisión sube despacio con t) y sus rayos salen en abanico y doran el suelo de nubes (tres
//     capas que se mueven). o.angel x opcional (por omisión sin ángel). Suelo y 164, libre x 20–300. Devuelve
//     { suelo, puertas, sol }.
// judeaDelante(R, t, o) después de los actores: en 'escriba' general, la mesa baja entera con todo lo de encima (la
// piel, el tintero delante, el cuchillo, la lámpara con su llama, el humo y la polilla), para que quien se ponga detrás
// de la mesa (x 142–238) quede tapado de cintura para abajo y asome de pecho para arriba (y 125–136); en 'cielo',
// jirones de bruma muy bajos (y > 168) que pasan por delante. En 'rollo' no pinta nada.
// b_angelLuz(R, x, suelo, t, o) (exportada): el ángel de luz suelto, para otras escenas (o.dir, o.senala, o.alas 0–1).
export function judea(R, t, o = {}) {
  if ((o.encuadre ?? 'escriba') === 'cielo') return o.camara === 'puertas' ? b_jPuertas(R, t, o) : b_jCielo(R, t, o);
  return o.camara === 'rollo' ? b_jRollo(R, t, o) : b_jCuarto(R, t, o);
}
export function judeaDelante(R, t, o = {}) {
  const enc = o.encuadre ?? 'escriba';
  if (enc === 'escriba' && o.camara !== 'rollo') { b_jMesa(R, t, o); return; }
  if (enc === 'cielo') {
    // bruma baja que pasa por delante (no sube de y 168: nunca tapa una cara)
    for (let k = 0; k < 5; k++) { const w = 30 + k * 7, x = Math.round(((k * 83 + t * (6 + k * 2)) % (320 + w * 2)) - w), y = 176 - (k % 2) * 3;
      for (let i = -w; i <= w; i++) { const hh = Math.round(Math.sqrt(Math.max(0, 1 - (i / w) ** 2)) * 6); for (let j = 0; j < hh; j++) if (((x + i + y - j) & 1) === 0 || j < hh - 3) R.pset(x + i, y - j + 4, j < hh - 3 ? hex('#3a4a7e') : hex('#5a6aa0')); } }
  }
}
// ── C · Los Vigilantes ──────────────────────────────────────────────────────────────────────────────────────────────
// El monte Hermón (un macizo ancho, nevado arriba, con aristas y canales, roca y encinas abajo) sobre una llanura con una
// aldea antigua de adobe, campos de trigo, olivos y el río Dan. Cada encuadre pinta los 320 × 180 en cada fotograma: lo
// fijo en un búfer de R.nuevo() (c_capa) y encima el cielo tramado con nubes de tres tonos a varias velocidades, pájaros,
// humo, agua y la gente pequeña de fondo. Los ángeles son siluetas de luz con alas, sin cara (c_angel); a Dios no se le
// dibuja. Los gigantes, siempre muy lejos, de espaldas y en silueta, solo recogen mies.
// o.encuadre:
//   'hermon' (por omisión), o.camara 'general': EL HERMÓN AL ATARDECER desde la llanura: el macizo llena el fondo (cima
//     x 182, y 40; cimas segundas x 140 y 226), nieve rosada y sombra violeta, el sol que se pone tras la ladera izquierda
//     (x 38, y 108), cirros y nubes rosadas, la aldea pequeña al pie (x 62–122, y 118–129) con humo y ventanas encendidas,
//     las parcelas y el río en la llanura (y 124–142), un bancal de piedra seca a la izquierda y un olivo grande a la
//     derecha (x 280–320, y 96–146); en primer término la loma de hierba con una senda (y 145–160). o.angeles 0–1: las
//     DOSCIENTAS LUCES ALADAS aparecen arriba como estrellas y bajan en espiral hasta la cima, donde giran en corona;
//     o.corro 0–1 enciende la cima (halo y una columna de luz). Suelo y 150, libre x 20–270.
//     Cámara 'cima': LA CIMA DE CERCA, con el mar de nubes por debajo (y ~104, lomos que ruedan) y tres picos lejanos que
//     asoman; suelo de nieve con ondas del viento, piedras y guijarros, nieve que barre el suelo. De noche (por omisión):
//     cielo estrellado, luna (x 70, y 44) y EL CORRO: siete siluetas de luz en anillo (x 120–220, pies y 140–152) y otras
//     46 luces aladas detrás en arco; o.angeles 0–1 (por omisión 1) su brillo; o.corro 0–1 tiende los brazos hasta unir
//     las manos de luz, enciende un anillo en el suelo y suelta chispas que suben. Un mojón de piedras en x 242–256.
//     o.dia true: el cielo azul con sol (x 236, y 46), las RUINAS DEL TEMPLO ROMANO (muro bajo de sillares x 22–158, y
//     116–141; fuste roto de columna x 120–131, y 100–141; tambores y sillares caídos en x 130–170 y 205–270, y 150–164)
//     y LA PIEDRA CON INSCRIPCIÓN (estela de caliza x 178–214, y 112–146, ocho renglones de trazos que no se leen);
//     o.piedra 0–1 (por omisión 1) baja el ventisquero que la tapa. Suelo y 150, libre x 20–100 y 225–300.
//   'aldea': LA ALDEA ANTIGUA de día: el Hermón lejano y azulado a la izquierda, colinas en bancales con olivos, dos filas
//     de casas de adobe con azoteas (pretiles, vigas, escaleras, cántaros, esteras), un horno de pan con humo (x 52), el
//     pozo (x 110–126, y 119–143) con su soga que sube y baja, una mujer que trabaja, un aguador y un segador que pasan
//     (y 136–141), cabras; LA FORJA DE ASAEL a la derecha (x 196–320): muro de mampostería con hollín, cobertizo de
//     cañas (y 88–98) con postes en x 198 y 316, herramientas colgadas, estante con lingotes, EL HORNO (cúpula x 266–306,
//     y 108–150, boca x 278–294, y 134–146, chimenea x 280–292 hasta y 73 con humo), el fuelle de piel que respira
//     (x 304–318), el YUNQUE sobre su tocón (x 238–254, cara y 139), la MESA (x 204–233, tablero y 132), una artesa y una
//     cesta de mineral. Cielo en tres términos (cirros, nubes lejanas tras el monte, medias y cercanas a tres velocidades)
//     con dos bandadas en uve; en el suelo, el camino de tierra con rodadas (y ~149–161), el huerto con surcos y brotes
//     (x 84–190, y 165–179) tras su murete, piedras con sombra, cántaros (x 180–190, y 162), la leña (x 258–292, y
//     164–179), la cesta de panes (x 224–238, y 167–175), cuatro gallinas que picotean y matas al viento. o.forja 0–1: el fuego se aviva, el hierro al rojo en el yunque echa chispas y en la mesa salen
//     la ESPADA (0.35), las PULSERAS (0.6) y el TARRITO de pintura de ojos (0.8); o.espada false quita la espada de la
//     mesa (cuando alguien la tiene en la mano). o.asael true: la silueta alada de luz de Asael junto al horno (x 256,
//     pies y 150). Suelo y 150, libre x 20–190.
//     Cámara 'campos': LOS CAMPOS: trigo en hileras hasta el horizonte (y 103) con olas de viento y alguna amapola,
//     olivos, el río que baja por la izquierda, el Hermón pequeño a lo lejos, una senda en primer término (y 142–160);
//     o.comidos 0–1: el trigo se queda en rastrojo y tierra surcada de izquierda a derecha; o.gigantes 0–1 (por omisión,
//     1 si hay algo comido): TRES GIGANTES en silueta, de espaldas, sobre el horizonte (x ~78, 168 y 244 + 22 × comidos,
//     40–54 px de alto): uno se agacha a recoger, otro lleva un haz al hombro; o.grieta 0–1: grietas que se abren por el
//     campo y la senda, el cielo se tiñe de polvo y sube un rumor de polvo. Suelo y 150, libre x 20–300.
//   'rio': EL RÍO AL PIE DEL HERMÓN al anochecer: el monte a la derecha (cima x 246, y 56) con la nieve azul, la otra
//     orilla con chopos, el agua (y 118–146) que refleja lo de arriba con ondas y brillos, piedras con espuma, el sauce de
//     la izquierda (tronco x ~22, ramas que se mecen), juncos y luciérnagas; LA PIEDRA PLANA donde se sienta Enoc
//     (x 118–142, cara y 146). o.sueno 0–1: anochece del todo, salen las estrellas y aparece arriba EL PALACIO DEL SUEÑO
//     (x 84–176, y 24–80: cristal con juntas de fuego, almenas de llamas, la puerta de luz y su haz, sin figura);
//     o.puerta 0–1 cierra sus hojas (la respuesta: no). o.lluvia 0–1: nubes de lluvia a lo lejos, a la izquierda, con sus
//     cortinas. Suelo y 150, libre x 40–220.
//     Cámara 'palacio': EL PALACIO DE CERCA: un salón en perspectiva (fuga x 160, y 92), muros de granizo con juntas de
//     fuego, carámbanos que gotean, lenguas de fuego por los zócalos, techo de estrellas con relámpagos, suelo de cristal
//     que refleja la luz y, al fondo, la puerta (x 136–184, y 70–124) de luz cegadora, sin figura; o.puerta igual. Suelo
//     y 150, libre x 110–210.
// Llama a vigilantesDelante(R, t, o) después de los actores, con las mismas opciones.
export function vigilantes(R, t, o = {}) {
  const enc = o.encuadre === 'aldea' || o.encuadre === 'rio' ? o.encuadre : 'hermon';
  if (enc === 'hermon') return o.camara === 'cima' ? c_cima(R, t, o) : c_hermon(R, t, o);
  if (enc === 'aldea') return o.camara === 'campos' ? c_campos(R, t, o) : c_aldea(R, t, o);
  return o.camara === 'palacio' ? c_palacio(R, t, o) : c_rio(R, t, o);
}
// lo que va por delante de los actores (se llama después de ellos, con las mismas opciones): matas y piedras en las
// esquinas ('hermon'), montones de nieve y nieve que vuela ('cima'), una tinaja y piedras ('aldea'), espigas que se mecen
// ('campos'), juncos y eneas con luciérnagas ('rio') y lenguas de fuego en las esquinas ('palacio'). Nunca pasa del
// tercio de abajo ni tapa el centro (x 70–250).
export function vigilantesDelante(R, t, o = {}) {
  const enc = o.encuadre === 'aldea' || o.encuadre === 'rio' ? o.encuadre : 'hermon', cam = o.camara;
  const B = R.buf;
  if (enc === 'hermon' && cam !== 'cima') {
    // matas de hierba seca con la luz de la tarde y dos piedras
    c_piedra(R, 6, 176, 13, 7, c_P.piedraT, 1); c_piedra(R, 300, 178, 15, 8, c_P.piedraT, 2);
    for (let k = 0; k < 26; k++) { const iz = k < 13, x = iz ? 2 + (k * 5.3) % 52 : 268 + (k * 4.7) % 52, y = 180 - (k % 3) * 2;
      c_brizna(R, x, y, 10 + (k * 7) % 9, Math.sin(t * 1.6 + k * 0.7) * 2.2 + 1, k % 3 === 0 ? c_P.hierbaL : k % 3 === 1 ? c_P.hierba : c_P.hierbaS); }
    return;
  }
  if (enc === 'hermon') {
    // montones de nieve en las esquinas (con su sombra azul) y la nieve que el viento levanta por delante
    const N = o.dia ? c_P.nieveD : c_P.nieveN;
    c_monton(R, -6, 180, 54, 13, N, 3); c_monton(R, 282, 180, 50, 11, N, 4);
    c_piedra(R, 30, 177, 11, 7, o.dia ? c_P.rocaD : c_P.rocaN, 5);
    for (let k = 0; k < 40; k++) { const v = 30 + h(k, 1, 77) * 50, x = ((h(k, 2, 77) * 380 + t * v) % 380) - 30, y = 150 + h(k, 3, 77) * 30 + Math.sin(t * 3 + k) * 2;
      if (x > 70 && x < 250 && y < 166) continue; const c = h(k, 4, 77) < 0.5 ? N[0] : N[1];
      c_ps(B, x, y, c); if (k % 3 === 0) c_ps(B, x - 1, y, c_mezcla(c, B[Math.max(0, Math.min(57599, Math.round(y) * 320 + Math.round(x) - 2))] ?? c, 0.5)); }
    return;
  }
  if (enc === 'aldea' && cam !== 'campos') {
    // una tinaja de barro con su asa y piedras, a la izquierda; piedras y paja a la derecha
    c_piedra(R, 4, 178, 14, 8, c_P.piedraD, 6); c_piedra(R, 306, 179, 14, 7, c_P.piedraD, 7);
    c_tinaja(R, 22, 179, 1.25);
    for (let k = 0; k < 10; k++) { const x = 286 + k * 3, y = 179 - (k % 2); c_brizna(R, x, y, 5 + (k % 3) * 2, Math.sin(t * 1.4 + k) * 1.2 + 2, k % 2 ? c_P.trigo[2] : c_P.trigo[1]); }
    return;
  }
  if (enc === 'aldea') {
    // espigas de trigo de cerca en las dos esquinas, que se mecen con el viento (si el campo está comido, rastrojo)
    const com = c_lim(o.comidos ?? 0);
    c_piedra(R, 46, 179, 12, 6, c_P.piedraD, 8);
    for (let k = 0; k < 34; k++) { const iz = k < 17, x = iz ? (k * 3.7) % 62 - 2 : 262 + ((k - 17) * 3.5) % 62, alto = 16 + (k * 7) % 12;
      const pelado = (x / 320) < com * 1.1 - 0.05; const sw = Math.sin(t * 1.5 + x * 0.05) * 3 + 1;
      if (pelado) { c_brizna(R, x, 180, 4 + (k % 3), 0.3, c_P.rastrojo[2]); continue; }
      c_espiga(R, x, 180, alto, sw, k); }
    return;
  }
  if (cam === 'palacio') {
    // lenguas de fuego en las esquinas de abajo
    c_fuego(R, 14, 180, 14, 26, t, 1, 1); c_fuego(R, 306, 180, 14, 24, t, 2, 1);
    return;
  }
  // 'rio': juncos y eneas en las esquinas, que se mecen, y luciérnagas
  for (let k = 0; k < 30; k++) { const iz = k < 15, x = iz ? (k * 3.9) % 56 - 2 : 266 + ((k - 15) * 3.7) % 56, alto = 18 + (k * 5) % 14;
    const sw = Math.sin(t * 1.2 + k * 0.6) * 2 + (iz ? 1 : -1);
    c_brizna(R, x, 180, alto, sw, k % 3 === 0 ? c_P.juncoL : c_P.junco);
    if (k % 4 === 1) { const ex = Math.round(x + sw), ey = 180 - alto; for (let j = 0; j < 5; j++) { c_ps(B, ex, ey + j, c_P.enea); c_ps(B, ex + 1, ey + j, j < 2 ? c_P.eneaL : c_P.enea); } c_ps(B, ex, ey - 1, c_P.juncoL); } }
  const sueno = c_lim(o.sueno ?? 0);
  for (let k = 0; k < 6; k++) { const x = (k < 3 ? 10 : 270) + h(k, 1, 91) * 40 + Math.sin(t * 0.8 + k) * 6, y = 150 + h(k, 2, 91) * 20 + Math.sin(t * 1.3 + k * 2) * 4, on = Math.sin(t * 2.2 + k * 1.9) > 0.1 - sueno * 0.3;
    if (on) { c_ps(B, x, y, c_P.luciernaga); c_aclara(R, x + 1, y, c_P.luciernaga, 0.4); c_aclara(R, x - 1, y, c_P.luciernaga, 0.4); c_aclara(R, x, y - 1, c_P.luciernaga, 0.4); } }
}
// ── D · Etiopía de los monasterios ──────────────────────────────────────────────────────────────────────────────────
// Cada encuadre pinta los 320 × 180 en cada fotograma: lo fijo (cielo tramado, montes, muros, suelos) va en un búfer
// R.nuevo() que se pinta una vez y se copia; encima, la vida (nubes de tres tonos a tres velocidades, pájaros, lluvia,
// humo, gente pequeña, llamas). Luz de la izquierda. Suelo de los personajes en y 150 en todos los encuadres.
// o.encuadre:
//   'aksum' (por omisión), o.camara 'general': AKSUM en el siglo IV, a media mañana: cielo tramado con nubes y el sol
//     (x 92, y 34), los picos volcánicos de Adwa en la bruma, colinas; a la izquierda el PALACIO (x 8–98, y 74–120: muro
//     aksumita de hiladas con vigas y «cabezas de mono», torre de tres pisos con ventanas de madera), una acacia (x 104)
//     y la IGLESIA de piedra (x 124–164, cruz en x 144, y 86); en el centro las ESTELAS de granito sobre su plataforma
//     (y 146–153): una tallada de cuatro pisos (x 168–182, cima y 70), LA GRANDE (x 200–230, y 20–148, nueve pisos de
//     ventanas falsas, puerta falsa abajo y cabeza redonda) y una basta (x 240–252, cima y 60); a la derecha un TOLDO
//     (x 262–314, y 114–140) con monjes pequeños de hábito ocre que leen y pasan hojas. Vida: nubes, un milano que
//     planea, golondrinas, humo del palacio, gente pequeña con shammas por el camino del fondo (y 128), un hombre con
//     su burro, cabras que pacen, el toldo que ondea, hierba al viento. El camino de tierra de delante (y 140–164).
//     Suelo y 150 (pies en y 150), libre x 20–180.
//     Cámara 'traductores': DENTRO DE UNA SALA DE AKSUM: muro aksumita con vigas, techo de vigas, una ventana (x 228–262,
//     y 46–96) por la que se ve la gran estela y nubes que pasan (recortado), una paloma en el alféizar y su haz de luz
//     con motas; estantes con códices y rollos (x 12–72, y 46–124); un tapiz de rombos (x 86–136, y 26–80); la puerta del
//     fondo (x 278–316, y 70–140) por cuyo pasillo pasa de vez en cuando un monje pequeño (recortado); una lámpara de
//     bronce de tres mechas colgada (x 154, y 56–75) que parpadea; suelo de losas en perspectiva con una estera; DOS ATRILES: el libro
//     GRIEGO (una columna de trazos de bloque) en x 122 y el libro en GE'EZ (dos columnas de trazos menudos con renglones
//     rojos) en x 190, los dos con la página a la altura del pecho (y ~124–134); entre ellos una mesita con tinteros y
//     rollos. Monjes en x ~100 (dir 1) y x ~212 (dir −1), pies y 150. Devuelve .griego y .geez [x, y] (centro de cada libro).
//   'debredamo': DEBRE DAMO en la estación de lluvias: cielo gris tramado con nubarrones de tres tonos, LLUVIA que va y
//     viene (o.lluvia 0–1 la fija), la AMBA (meseta de paredes verticales de arenisca con estratos, grietas, matas y
//     regueros mojados; x 98–320, cima y 42) con el MONASTERIO arriba (iglesia aksumita x 176–228, y 18–42, con su cruz;
//     casitas y olivos), la garita del borde (x 154–170) de la que cuelga LA CUERDA DE CUERO hasta el suelo (x ~162, de
//     y 46 a 150, se mece con el viento), cascadas finas que bajan por la pared, jirones de niebla, el valle de terrazas
//     verdes con chozas redondas que humean, un milano, charcos con gotas y un vecino con paraguas. o.sube 0–1 sube a un
//     monje pequeño (11 px, shamma clara con contorno) por la cuerda, de y 146 a y 54 (por omisión 0.35; o.monje false lo
//     quita). Suelo y 150, libre x 20–150. Devuelve .cuerda [x, yArriba, yAbajo].
//     Cámara 'taller': EL TALLER DEL MONJE: muro de piedra basta con vigas, techo de rollizos, una ventana (x 214–254,
//     y 46–92) con la lluvia y la amba gris (recortadas), DOS PIELES DE CABRA tensadas en bastidores (x 16–104), bolsas
//     de cuero colgadas con libros (x 112–166, y 36–70), una hornacina con códices (x 262–302, y 62–112), un candil en su
//     nicho (x 123, y 92) que parpadea, un taburete bajo (x 132–150), los TINTEROS DE CUERNO negro y rojo (x 168 y 176,
//     boca en y 138) con los cálamos en un cuenco (x 188), la tabla de pigmentos (x 196–228: mortero, rojo, carbón), una
//     gotera que cae a una olla (x 246), un incensario que humea y un gato que duerme (x 284–302, cola que se mueve).
//     El monje en x ~140 (pies y 150); el códice de las rodillas lo pinta etiopiaDelante. También: recortes de piel y
//     paja por el suelo y un cántaro (x 258). Libre x 110–240.
//   'iglesia': HOY, UNA IGLESIA DE MONTAÑA: cielo de altura con nubes y el sol (x 52, y 40), montes escarpados en la bruma,
//     eucaliptos altos (x 0–120 y detrás de la iglesia), LA IGLESIA REDONDA (centro x 222: tambor pintado y = 74–118 con
//     su puerta y ventanas, galería de postes, techo cónico de paja hasta y 42 y la CRUZ dorada hasta y 26), el muro del
//     recinto (y 120–130, puerta con arco en x 132–154 y la campana de piedra), un PÓRTICO de paja (x 20–106, tejado
//     y 90–108, postes x 24 y 102, bastones de oración apoyados) donde el alumno lee en x ~62 (pies y 150); procesión de
//     sacerdotes con sombrillas de flecos que rodean la iglesia, niños con shammas, una campana que suena, pájaros, flores
//     amarillas (adey abeba) al viento. o.camaras true pone el EQUIPO etíope: mesa plegable (x 222–258, tablero y 136)
//     con un atril de libros y un soporte con la cámara mirando abajo (cabeza x 240, y 112), un portátil (x 248–258), y
//     una caja de luz en su pie (x 270); flashes cada poco. o.fotos 0–1 hace volar las fotos (rectangulitos de luz) desde
//     la mesa hacia el cielo (x 40–260, y 24–70). Suelo y 150, libre x 20–210 (con equipo; sin él, x 20–260).
//     Devuelve .mesa [x, y] y .camara [x, y].
//     Cámara 'pagina': DE CERCA sobre una alfombra tejida: un CÓDICE ETÍOPE abierto (x 58–262, y 26–152) sobre un cojín
//     rojo bordado con borlas, tapas de madera forradas de cuero; a la izquierda dos columnas de renglones de trazos
//     (negros y rojos, que no se leen); a la derecha una MINIATURA: un ángel de colores planos (aureola, alas verdes y
//     azules, manto rojo, una cruz), con su orla de cinta; una vela (x 26) con su luz que tiembla, una cruz de mano
//     (x 272–310), motas de polvo, la esquina de la hoja que se levanta. o.flash true: el destello de la cámara cada poco.
//     Las manos del alumno las pinta etiopiaDelante. Devuelve .renglon(k) → [x, y] del renglón k (0–17) de la 1.ª columna.
// Llama a etiopiaDelante(R, t, o) con las mismas opciones después de los actores: matas y piedras ('aksum', 'debredamo',
// 'iglesia', con flores al viento), el cesto y la tinaja ('traductores'), el bastidor de delante con su piel y, si
// o.rodillas no es false, el CÓDICE A MEDIO COPIAR en el regazo del monje (o.rodillas [x, y]: centro de la base, por omisión [141, 157], para que asomen la cabeza y los hombros del monje;
// o.copia 0–1 hace avanzar los renglones) ('taller'), y LAS MANOS DEL ALUMNO ('pagina': la izquierda sujeta la hoja y
// el índice derecho sigue los cinco últimos renglones de la 1.ª columna, y 115–135; o.lee 0–1 lo mueve, por omisión con t;
// o.manos false las quita).
export function etiopia(R, t, o = {}) {
  const enc = o.encuadre ?? 'aksum', cam = o.camara ?? 'general';
  if (enc === 'debredamo') return cam === 'taller' ? d_eTaller(R, t, o) : d_eDebreDamo(R, t, o);
  if (enc === 'iglesia') return cam === 'pagina' ? d_ePagina(R, t, o) : d_eIglesia(R, t, o);
  return cam === 'traductores' ? d_eTraductores(R, t, o) : d_eAksum(R, t, o);
}
export function etiopiaDelante(R, t, o = {}) {
  const enc = o.encuadre ?? 'aksum', cam = o.camara ?? 'general', P = d_eP;
  if (enc === 'debredamo' && cam === 'taller') {
    // el bastidor de delante, a la izquierda, con una piel a medio raspar
    d_eBastidor(R, -6, 104, 30, 186, true);
    if (o.rodillas !== false) { const [x, y] = o.rodillas ?? [141, 157]; d_eCodiceAbierto(R, x, y, t, o.copia ?? Math.min(1, (t % 20) / 20)); }
    return;
  }
  if (enc === 'iglesia' && cam === 'pagina') {
    if (o.manos === false) return;
    const u = o.lee ?? ((t * 0.12) % 1), k = 13 + Math.floor(u * 5), f = (u * 5) % 1, [rx, ry] = d_eRenglon(k);
    // los dos brazos canónicos del alumno (shamma de algodón, con codo y la mano de 14 px): la izquierda sujeta la
    // esquina de la hoja; la derecha entra en diagonal desde abajo y el índice sigue el renglón
    const manga = '#ece4d0';
    brazo(R, -6, 188, 50, 151, manga, 1, { codo: [20, 180] });
    const fx = Math.round(rx + 4 + f * 30), fy = ry + 2;
    brazo(R, fx + 34, 200, fx + 12, fy + 3, manga, -1, { codo: [fx + 54, 166] });   // el codo, fuera, sobre el cojín
    return;
  }
  if (enc === 'aksum' && cam === 'traductores') {
    d_eCesto(R, 18, 180, t); d_eTinaja(R, 302, 180);
    return;
  }
  // exteriores: piedras y matas en las esquinas de abajo, que se mecen
  const iglesia = enc === 'iglesia', db = enc === 'debredamo';
  const roca = db ? [P.arenisca, P.areniscaL, P.areniscaS] : [P.granitoS, P.granito, P.granitoD];
  for (const [x, y, r] of [[8, 178, 10], [24, 180, 7], [312, 176, 11], [296, 180, 6]]) {
    R.disco(x, y + 1, r + 1, P.k); R.disco(x, y, r, roca[0]); R.disco(x - Math.round(r / 3), y - Math.round(r / 3), Math.round(r * 0.55), roca[1]);
    R.pset(x + Math.round(r / 2), y - 1, roca[2]); R.pset(x + Math.round(r / 2) - 1, y, roca[2]);
  }
  const hierba = db ? [P.verde, P.verdeL, P.verdeS] : iglesia ? [P.verde, P.verdeL, P.verdeS] : [P.seca, P.secaL, P.secaS];
  for (let k = 0; k < 26; k++) {
    const izq = k < 13, x = izq ? 2 + (k * 3) % 38 : 284 + (k * 3) % 36, base = 180, alto = 6 + Math.round(h(k, 3, 61) * 9), sw = Math.sin(t * 2.2 + k * 0.7) * (alto / 5);
    for (let j = 0; j < alto; j++) { const px = Math.round(x + sw * (j / alto) ** 2 + (k % 2 ? j * 0.15 : -j * 0.15)); R.pset(px, base - j, j > alto * 0.6 ? hierba[1] : k % 3 ? hierba[0] : hierba[2]); }
    if (iglesia && k % 3 === 0) { const fx = Math.round(x + sw), fy = base - alto - 1; R.pset(fx, fy, P.amarIg); R.pset(fx - 1, fy, P.amarIg); R.pset(fx + 1, fy, P.amarIg); R.pset(fx, fy - 1, P.amarIg); R.pset(fx, fy + 1, P.amarIg); R.pset(fx, fy, P.oroS); }
  }
}
// ── E · Qumrán y las bibliotecas ────────────────────────────────────────────────────────────────────────────────────
// Cinco lugares, cada uno con su luz, en pixel art con textura, sombreado, tres términos y vida animada con t. Lo fijo
// de cada encuadre se pinta una vez en un búfer (R.nuevo) y se copia; encima va la vida de cada fotograma.
// o.encuadre:
//   'qumran' (por omisión), o.camara 'general': LOS ACANTILADOS DE QUMRÁN al mediodía. Cielo tramado con cirros y
//     cúmulos de tres tonos a tres velocidades, el sol en (236, 20), cuervos y un milano; las montañas de Moab en la
//     bruma (y 46–68), el MAR MUERTO llano (y 66–98) con destellos que se mueven y su orilla blanca de sal; la llanura
//     con las ruinas de Qumrán (x 62–116, y 96–112), tamariscos y un remolino de polvo que cruza; a la derecha el
//     acantilado alto de caliza (x 150–320, techo y 34–48) y delante el ESPOLÓN DE MARGA blanda (x 120–320, techo
//     y ~56–62, cara hasta y 142) con sus estrías de erosión y la boca de la CUEVA 4 (óvalo x 171–199, y 72–94; centro
//     [185, 83]) y su ventanuco (160, 97). Una estaca arriba (192, 57) con la CUERDA que cuelga por la pared. A la
//     izquierda, la terraza de marga con cabras negras que pastan (x 14–112, y 116–136) y, delante, la meseta de
//     piedra donde se pisa: SUELO y 150, libre x 20–150 (también x 200–280 al pie del espolón).
//     o.baja 0–1: un beduino PEQUEÑO (figura de fondo de ~11 px, kufiya blanca) baja por la cuerda desde la estaca
//     (y 60) hasta la boca (y 84), con piedrecitas que caen mientras se mueve; sin o.baja, la cuerda sola.
//     o.cuerda false: sin cuerda. Devuelve { cueva: [185, 83], cuerda: [x, y] (dónde va el beduino), suelo: 150 }.
//   Cámara 'cueva': DENTRO DE LA CUEVA 4: la roca de marga con marcas de pico y nichos, en penumbra que se aclara hacia
//     la BOCA (óvalo deslumbrante x 192–262, y 18–62, con el mar y Moab quemados de luz) y su CHORRO DE LUZ con motas
//     hasta el suelo; el suelo (y 108–180) cubierto de MILES DE PEDACITOS DE PERGAMINO (claros y oscuros, algunos con
//     trazos), una tinaja de Qumrán con su tapa (x 278–296, base y 152), otra rota en cascos (x 240–272) y la cuerda
//     que cuelga de la boca (x ~238). Vida: un salamanquesa que recorre la pared, una polilla que ronda la linterna,
//     granos que caen de la boca, polvo en el aire.
//     El HAZ DE LA LINTERNA sale de o.desde (por omisión [76, 134]: la mano del beduino, que la escena pone en x ~60,
//     pies y 150) y BARRE el suelo: o.haz 0–1 lleva el foco de x 104 a x 296 (sin o.haz, barre solo, despacio); el
//     foco descubre los pedacitos a todo color y hace brillar alguno. o.linterna false: sin haz. SUELO y 150, libre
//     x 20–230. Devuelve { foco: [x, y], boca: [226, 40], suelo: 150 }.
//   'museo': LA SALA LARGA DEL MUSEO DE JERUSALÉN (años 50): sillares de piedra de Jerusalén, tres VENTANALES en arco
//     (x 34–66, 104–136, 174–206; y 20–76) con cipreses, cúpulas, nubes y palomas, y su luz de la tarde en haces con
//     motas hasta el suelo; un reloj de pared con las agujas en marcha (86, 40), un ventilador de techo que gira
//     (232, 20), fotos de fragmentos enmarcadas, una puerta en arco al fondo (x 238–270, y 54–104) por la que pasa
//     alguien; al fondo la MESA LARGA (x 16–304, tablero y 104–112) cubierta de PLACAS DE CRISTAL con fragmentos y
//     tres investigadores pequeños que se inclinan, uno que pasa con una caja; suelo de losas con reflejos (y 104–180).
//     La MESA DE MILIK va delante (qumranDelante): tablero x 92–232, y 136–148 (placas de cristal, caja de puros con
//     fragmentos, pinzas, lupa, flexo, taza con vapor), faldón y 148–154 y patas hasta y 172. Milik se inclina detrás en
//     x ~140 (pies y 150: asoman cabeza y hombros). SUELO y 150, libres x 16–88 y x 238–304.
//     Devuelve { mesa: [92, 136, 232, 148], suelo: 150 }.
//     Cámara 'mesa': DE CERCA sobre la mesa de roble: dos PLACAS DE CRISTAL con su cinta (x 12–150, y 22–98 y
//     x 160–266, y 22–92) con fragmentos debajo y sus números (201, 209…); abajo, sobre papel secante (x 30–262,
//     y 104–172), el FRAGMENTO EN CUATRO TROZOS (centro [150, 138], ~70 × 44) con trazos arameos que no se leen;
//     a la derecha la caja de puros con más pedazos y abajo a la izquierda una lupa. o.encaja 0–1: los trozos se
//     mueven uno a uno hasta su sitio y al final el conjunto BRILLA (renglones dorados que laten y chispas). Las
//     PINZAS en la mano canónica (brazo de sotana desde abajo a la derecha) cogen el trozo que se mueve; o.pinzas
//     false: sin mano. Devuelve { centro: [150, 138], pinzas: [x, y] }.
//   'oxford': LA BIBLIOTECA DE OXFORD (1821): techo de vigas, estanterías de roble hasta arriba con libros de colores
//     (lomos con nervios dorados, sin letras) y libros encadenados (x 0–118 y x 202–320), una escalera apoyada, la
//     VENTANA GÓTICA (x 128–192, y 21–106) con parteluz, tracería y vidrios en rombo: fuera, las agujas, la cúpula y
//     los tejados de la ciudad y un árbol; o.estacion 0–1 pasa las estaciones con un fundido tramado (0 nieve, 0,25
//     flores, 0,5 sol, 0,75 hojas que caen); sin o.estacion, llueve (gotas por el cristal). El haz de la ventana con
//     motas; el ESCRITORIO (x 168–262, tablero y 128–136, patas hasta y 152) con el CÓDICE ETÍOPE de Bruce cerrado
//     (centro [192, 128]), dos velas que tiemblan, tintero con pluma y cuaderno; una silla (x 140–158); la alfombra
//     con un gato que duerme y mueve la cola; un ratón que cruza de vez en cuando. o.polvo 0–1: capa gris de polvo
//     sobre el códice, una telaraña que lo une a la vela y más motas. Laurence en x ~150 (pies y 150), junto al
//     códice. SUELO y 150, libre x 40–160 y x 262–300. Devuelve { codice: [192, 128], suelo: 150 }.
//     Cámara 'estante': DE CERCA en la estantería (libros a escala 3): el CÓDICE ETÍOPE tumbado (x 126–198,
//     y 98–128; tapas de madera, cantos de pergamino, correas) entre libros altos, la luz de la ventana en diagonal
//     teñida por o.estacion, la telaraña que tiembla, una araña que sube y baja, y el polvo que cae (o.polvo 0–1).
//     Devuelve { codice: [162, 112] }.
//   'ajmim': AJMIM JUNTO AL NILO (1886), de tarde: cielo tramado, el sol (232, 26), los cerros del desierto con las
//     bocas de las tumbas (y 42–74), la orilla de enfrente con palmeras, aldea de adobe y palomares; el NILO
//     (y 80–112) con reflejos, ondas y tres FALUCHOS de vela latina que navegan; la orilla de barro con cañas, palmeras
//     que se mecen, un cigoñal (shaduf) que sube agua (x 118–140) y un burro; delante la arena de la necrópolis con
//     cascos y, a la derecha, la EXCAVACIÓN: la zanja (x 236–306, y 142–172) con un obrero que cava, el trípode con su
//     polea y un cesto que sube y baja, la escombrera (x 280–320) y obreros pequeños que acarrean cestos.
//     o.codice 0–1: el pequeño CÓDICE DE PERGAMINO sale de la tierra en x 206 (de y 156 a y 146) con polvo y un
//     destello. SUELO y 150, libre x 20–220. Devuelve { codice: [206, y], zanja: [271, 157], suelo: 150 }.
// Llama a qumranDelante(R, t, o) con las mismas opciones después de los actores: rocas y una mata ('qumran'),
// cascotes y un candil apagado en el borde ('cueva'), la MESA DE MILIK ('museo'), el borde de la mesa con su sombra
// ('mesa'), el sillón de orejas y una pila de libros ('oxford'), el borde del estante ('estante'), cestos y una
// azada ('ajmim').
export function qumran(R, t, o = {}) {
  const enc = o.encuadre ?? 'qumran', cam = o.camara ?? 'general';
  if (enc === 'museo') return cam === 'mesa' ? e_mesaCristal(R, t, o) : e_museo(R, t, o);
  if (enc === 'oxford') return cam === 'estante' ? e_estante(R, t, o) : e_oxford(R, t, o);
  if (enc === 'ajmim') return e_ajmim(R, t, o);
  return cam === 'cueva' ? e_cueva(R, t, o) : e_acantilados(R, t, o);
}
export function qumranDelante(R, t, o = {}) {
  const enc = o.encuadre ?? 'qumran', cam = o.camara ?? 'general';
  if (enc === 'museo') return cam === 'mesa' ? e_mesaCristalDelante(R, t, o) : e_museoDelante(R, t, o);
  if (enc === 'oxford') return cam === 'estante' ? e_estanteDelante(R, t, o) : e_oxfordDelante(R, t, o);
  if (enc === 'ajmim') return e_ajmimDelante(R, t, o);
  return cam === 'cueva' ? e_cuevaDelante(R, t, o) : e_acantiladosDelante(R, t, o);
}
// ── Piezas ──────────────────────────────────────────────────────────────────────────────────────────────────────────
// Todas en pixel art limpio sobre una rejilla de casillas de o.escala (o.s en las pausas) píxeles, con contorno oscuro,
// luz de la izquierda y arriba, sombra a la derecha y abajo, y su sombra tramada en el suelo. Pintan con pset (a través
// de f_pzRR), así que respetan R.recorte: se pueden recortar a una vitrina, una ventana o una pantalla.
//
// d_codice(R, x, y, o): UN CÓDICE ETÍOPE (x, y: el centro de la base, donde se apoya). Cerrado (16 × 20 casillas): la
//   tapa de madera forrada de cuero oscuro con su marco gofrado de puntos y la cruz etíope gofrada con remates, los
//   cordones de la costura que asoman por el lomo (izquierda), el canto de las hojas (derecha) y la correa de cuero que
//   cuelga del canto y se mece (con o.t). Abierto (34 × 22): dos hojas de pergamino curvadas hacia el pliegue, con dos
//   columnas de renglones por hoja, dibujados en px y no en casillas (trazos de 1 px, con algún px de grueso a escala 2 o
//   más, partidos en palabras menudas; el primero y el quinto en rojo): escritura que no se lee ni forma letras sueltas, la banda de colores
//   (harag) arriba de la hoja derecha, la tapa que asoma por debajo y la cinta roja de registro que cuelga del pliegue.
//   o.abierto 0–1: la tapa gira sobre el lomo (de 0 a 0,5 se estrecha sobre la hoja derecha; de 0,5 a 1 aparece la hoja
//     izquierda), y el libro se desplaza para que el pliegue acabe en x;
//   o.escala 1–4 (casillas de 1 a 4 px; a escala 1, cerrado 16 × 20 px y abierto 34 × 22 px);
//   o.brillo 0–1: halo cálido tramado con rayos que giran, hojas que se aclaran y destellos (el golpe del hallazgo);
//   o.t: el tiempo (la correa, la cinta, los rayos y los destellos se mueven; sin o.t, quietos);
//   o.harag false: sin la banda de colores; o.semilla: cambia los renglones; o.sombra false: sin sombra en el suelo.
//   Devuelve { centro: [x, y] (el centro del libro), arriba: [x, y], lomo: [x, y] (lo alto del pliegue) }.
export function d_codice(R, x, y, o = {}) {
  R = f_pzRR(R);
  const s = Math.max(1, Math.min(4, Math.round(o.escala ?? 1))), X0 = Math.round(x), Y0 = Math.round(y), G = f_pzGrilla(R, X0, Y0, s), P = F_PZ;
  const t = o.t ?? 0, ab = f_pzCl(o.abierto ?? 0), br = f_pzCl(o.brillo ?? 0), k = o.semilla ?? 0;
  const abre = ab > 0.004, g = abre ? Math.round(-8 * (1 - ab)) : 0;   // g: el pliegue, en casillas
  if (br > 0) f_pzHalo(R, X0 + g * s, Y0 - 11 * s, 22 * s, br, t);
  if (o.sombra !== false) G.sombra(g + (abre ? 0 : -1), abre ? Math.round(9 + 9 * ab) : 10, 1);
  if (!abre) {
    f_pzTapaCodice(G, -8, 7, t, k, true);
  } else {
    // la tapa de atrás bajo la hoja derecha (asoma una casilla abajo y a la derecha) y la hoja derecha con su texto
    G.r(g, -22, g + 17, -1, P.k);
    for (let b = -21; b <= -2; b++) for (let a = g; a <= g + 16; a++) G.P(a, b, b === -2 || a === g + 16 ? P.cueroS : P.cuero);
    f_pzHoja(G, g, g + 15, -21, -3, 1, k, br, o.harag !== false && ab > 0.95, R);
    if (ab < 0.5) {
      // la tapa de delante, que gira sobre el lomo y se estrecha
      const w = Math.round(17 * Math.cos(Math.PI * ab));
      if (w >= 1) f_pzTapaCodice(G, g, g + w, t, k, w > 9);
    } else {
      const wl = Math.round(17 * -Math.cos(Math.PI * ab));
      if (wl >= 1) {
        G.r(g - wl - 1, -22, g, -1, P.k);
        for (let b = -21; b <= -2; b++) for (let a = g - wl; a <= g - 1; a++) G.P(a, b, b === -2 || a === g - wl ? P.cueroS : P.cuero);
        if (wl >= 2) f_pzHoja(G, g - wl + 1, g - 1, -21, -3, -1, k + 3, br, false, R);
      }
      // el pliegue, y la cinta roja de registro que cuelga y se mece
      for (let b = -20; b <= -3; b++) G.P(g, b, f_pzMez(P.pergS, P.pergD, 0.4));
      const sw = Math.round(Math.sin(t * 2.4 + k) * 0.9);
      G.P(g, -21, P.rojoS); G.P(g, -3, P.rojo); G.P(g + sw, -2, P.rojo); G.P(g + sw, -1, P.rojoS);
    }
  }
  if (br > 0.15) for (let q = 0; q < 4; q++) f_pzDestello(G, g + Math.round((h(q, 1, 77) - 0.5) * 30), -4 - Math.round(h(q, 2, 77) * 22), t, q, P.oroL, P.blanco);
  return { centro: [X0 + g * s, Y0 - 11 * s], arriba: [X0 + g * s, Y0 - 22 * s], lomo: [X0 + g * s, Y0 - 21 * s] };
}
// d_rollo(R, x, y, o): UN ROLLO de piel (x, y: el centro de la base, bajo los pomos): dos rollos de pergamino de pie
//   (cilindros con su luz y su sombra, las vueltas de la piel arriba) atravesados por dos varas de madera torneada con sus
//   pomos; entre ellos, la hoja desplegada, con su borde mordido, manchas, las costuras entre pieles y columnas de
//   renglones (trazos que no se leen).
//   o.abierto 0–1 lo despliega (cerrado: los dos rollos juntos atados con una correa de cuero cuyo cabo se mece);
//   o.ancho: casillas de hoja con el rollo abierto del todo (40 por omisión); o.alto: casillas de alto del rollo (14);
//   o.escala 1–4; o.brillo 0–1 (halo y hoja que se aclara); o.t: el tiempo (el cabo de la correa, los rayos);
//   o.contenido 'vacio': la hoja sin renglones (para que la escena pinte encima, p. ej. la fila de antepasados);
//   o.mini true: un rollo pequeño cerrado y tumbado (11 × 4 casillas) para llevarlo en la mano (x, y: su centro).
//   Devuelve { hoja: [x0, y0, x1, y1] (el hueco de la hoja, en px), izq: [x, y], der: [x, y] (lo alto de los pomos),
//   arriba: [x, y], centro: [x, y] }.
export function d_rollo(R, x, y, o = {}) {
  R = f_pzRR(R);
  const s = Math.max(1, Math.min(4, Math.round(o.escala ?? 1))), X0 = Math.round(x), Y0 = Math.round(y), G = f_pzGrilla(R, X0, Y0, s), P = F_PZ;
  const t = o.t ?? 0, ab = f_pzCl(o.abierto ?? 0), br = f_pzCl(o.brillo ?? 0), k = o.semilla ?? 0;
  if (o.mini) return f_pzRolloMini(G, X0, Y0, s, t);
  const H = Math.max(8, Math.round(o.alto ?? 14)), W = Math.round(ab * (o.ancho ?? 40));
  const L = -(Math.ceil(W / 2) + 3), D = Math.floor(W / 2) + 3, rb0 = -H - 2, rb1 = -3, sb0 = -H - 1, sb1 = -4;
  if (br > 0) f_pzHalo(R, X0, Y0 - Math.round((H / 2 + 3) * s), Math.round((W / 2 + 16) * s), br, t);
  if (o.sombra !== false) G.sombra(0, Math.round(W / 2 + 7), 1);
  // la hoja: borde de tinta arriba y abajo, mordido; manchas; costuras; sombra junto a los rollos; renglones
  const ha0 = L + 3, ha1 = D - 3;
  for (let a = ha0; a <= ha1; a++) {
    const mt = h(a >> 1, 1, k + 40) > 0.78, mb = h(a >> 1, 2, k + 40) > 0.8;
    G.P(a, sb0 - 1 + (mt ? 1 : 0), P.k); G.P(a, sb1 + 1 - (mb ? 1 : 0), P.k);
    for (let b = sb0 + (mt ? 1 : 0); b <= sb1 - (mb ? 1 : 0); b++) {
      let c = h(a, b, k + 41) > 0.9 ? P.pergL : P.perg;
      if (h(a >> 2, b >> 2, k + 42) > 0.84) c = ((a + b) & 1) ? P.pergS : c;
      if (b === sb0 + (mt ? 1 : 0)) c = P.pergL; else if (b === sb1 - (mb ? 1 : 0)) c = P.pergS;
      if ((a - ha0) % 23 === 22 && (b & 1)) c = P.pergD;
      const dr = Math.min(a - ha0, ha1 - a); if (dr === 0) c = P.pergS; else if (dr === 1 && ((a + b) & 1)) c = P.pergS;
      if (br > 0) c = f_pzMez(c, P.pergL, br * 0.5);
      G.P(a, b, c);
    }
  }
  if (o.contenido !== 'vacio' && W > 8) for (let c0 = ha0 + 3; c0 + 6 <= ha1 - 2; c0 += 11) for (let b = sb0 + 2, r = 0; b <= sb1 - 2; b += 2, r++)
    for (let a = c0; a <= c0 + 7; a++) if (h(a, b, k + 43) > 0.22 && h((a + r * 2) >> 2, b, k + 44) > 0.1 && !(b === sb1 - 2 && a > c0 + 3)) G.tinta(a, b, r === 0 && (c0 - ha0) % 22 === 3 ? P.tintaR : P.tinta, k);
  // los dos rollos con sus varas
  for (const [c, lado] of [[L, -1], [D, 1]]) f_pzRolloPie(G, c, rb0, rb1, lado);
  // cerrado: la correa que los ata y su cabo
  if (ab < 0.04) {
    const bm = Math.round((rb0 + rb1) / 2), sw = Math.round(Math.sin(t * 2.2 + k) * 1.1);
    G.r(L - 3, bm - 1, D + 3, bm + 1, P.k); G.r(L - 2, bm, D + 2, bm, P.cuero); G.P(L - 2, bm, P.cueroL); G.P(D + 2, bm, P.cueroS);
    G.P(0, bm, P.cueroD); G.l(0, bm + 1, 1 + sw, bm + 4, P.cueroS); G.P(1 + sw, bm + 5, P.cuero);
  }
  return { hoja: [X0 + ha0 * s, Y0 + sb0 * s, X0 + ha1 * s + s - 1, Y0 + sb1 * s + s - 1], izq: [X0 + L * s, Y0 + (rb0 - 3) * s], der: [X0 + D * s, Y0 + (rb0 - 3) * s], arriba: [X0, Y0 + (rb0 - 3) * s], centro: [X0, Y0 + Math.round((rb0 + rb1) / 2) * s] };
}
// d_fragmento(R, x, y, o): UN FRAGMENTO DE PERGAMINO (x, y: el centro de la base): un trozo de borde mordido y algún
//   agujero de polilla, con contorno oscuro, la luz en el borde de arriba a la izquierda, el canto oscuro abajo a la
//   derecha, la piel moteada y renglones de trazos (finos a escala 2 o más) cortados por el borde; su sombra cae abajo a
//   la derecha (sobre el cristal de una mesa).
//   o.semilla cambia la forma y los renglones; o.escala 1–4; o.ancho / o.alto en casillas (10 × 8 por omisión);
//   o.tono 'oscuro' (por omisión: el pardo de los de Qumrán) o 'claro' (pergamino nuevo);
//   o.brillo 0–1: halo cálido y el borde que se enciende (cuando encajan); o.t: el tiempo (rayos del halo);
//   o.trozo [i, n]: pinta solo el trozo i de los n en que se rompió (cortes casi verticales mordidos). Los n trozos con
//     el mismo x, y y la misma semilla forman el fragmento entero: la escena los separa y los junta (encajan);
//   o.sombra false: sin sombra.
//   Devuelve { centro: [x, y] (del trozo que se pinta), arriba: [x, y], ancho: px }.
export function d_fragmento(R, x, y, o = {}) {
  R = f_pzRR(R);
  const s = Math.max(1, Math.min(4, Math.round(o.escala ?? 1))), X0 = Math.round(x), Y0 = Math.round(y), G = f_pzGrilla(R, X0, Y0, s), P = F_PZ;
  const t = o.t ?? 0, br = f_pzCl(o.brillo ?? 0), k = (o.semilla ?? 1) * 7.3;
  const W = Math.max(4, Math.round(o.ancho ?? 10)), H = Math.max(3, Math.round(o.alto ?? 8));
  const TO = o.tono === 'claro' ? [P.pergL, P.perg, P.pergS, P.pergD, P.tinta] : [P.fragL, P.frag, P.fragS, P.fragD, P.fragT];
  const a0 = -Math.floor(W / 2), a1 = a0 + W - 1, b0 = -H, b1 = -1, cx = (a0 + a1) / 2, cy = (b0 + b1) / 2;
  const dentro0 = (a, b) => {
    if (a < a0 || a > a1 || b < b0 || b > b1) return false;
    const u = (a - cx) / (W / 2 + 0.3), v = (b - cy) / (H / 2 + 0.3), an = Math.atan2(v, u), sec = (an + Math.PI) / (Math.PI * 2) * 9, i0 = Math.floor(sec), f = sec - i0;
    const rr = 0.84 + 0.2 * ((1 - f) * h(i0 % 9, 3, k) + f * h((i0 + 1) % 9, 3, k)) + (h(a, b, k + 5) - 0.5) * 0.07;
    if (Math.max(Math.abs(u), Math.abs(v)) * 0.65 + Math.hypot(u, v) * 0.4 > rr) return false;
    return true;
  };
  const tr = o.trozo, n = tr ? Math.max(1, tr[1]) : 1, i = tr ? tr[0] : 0;
  const corte = (j, b) => (j <= 0 ? -1e9 : j >= n ? 1e9 : Math.round(a0 + j * W / n + (h(j, b >> 1, k + 21) - 0.5) * 3));
  const dentro = (a, b) => dentro0(a, b) && (!tr || (a >= corte(i, b) && a < corte(i + 1, b)));
  if (br > 0) f_pzHalo(R, X0 + Math.round(cx * s), Y0 + Math.round(cy * s), Math.round((W / 2 + 5) * s), br * 0.55, t);
  if (o.sombra !== false) for (let b = b0; b <= b1 + 1; b++) for (let a = a0; a <= a1 + 1; a++) if (dentro(a - 1, b - 1) && !dentro(a, b)) G.tine(a, b, P.k, 0.35);
  let sx = 0, sy = 0, nn = 0;
  // el contorno oscuro por fuera del fragmento entero (los cortes del trozo no lo llevan: al encajar no se ven)
  for (let b = b0 - 1; b <= b1 + 1; b++) for (let a = a0 - 1; a <= a1 + 1; a++) if (!dentro0(a, b) && (dentro(a - 1, b) || dentro(a + 1, b) || dentro(a, b - 1) || dentro(a, b + 1))) G.P(a, b, br > 0.6 ? f_pzMez(P.k, P.oroS, (br - 0.6) * 2) : P.k);
  for (let b = b0; b <= b1; b++) for (let a = a0; a <= a1; a++) {
    if (!dentro(a, b)) continue;
    sx += a; sy += b; nn++;
    // fuera: el borde de la piel; corte: el borde del trozo (fibras claras), que al encajar se lee como una grieta fina
    const fu = (i, j) => !dentro0(a + i, b + j), iz = fu(-1, 0), de = fu(1, 0), ar = fu(0, -1), ab = fu(0, 1), cor = !iz && !de && (!dentro(a - 1, b) || !dentro(a + 1, b));
    let c = h(a, b, k + 3) > 0.85 ? TO[0] : h(a, b, k + 4) > 0.86 ? TO[2] : TO[1];
    if (h(a >> 1, b >> 1, k + 6) > 0.8) c = ((a + b) & 1) ? TO[2] : c;
    const borde = iz || de || ar || ab;
    if (de || ab) c = TO[3]; else if (iz || ar) c = TO[0]; else if (cor) c = TO[0];
    const agujero = !borde && !cor && h(a, b, k + 9) > 0.985;
    if (agujero) c = TO[3];
    const tin = !borde && !cor && !agujero && (b - b0) % 2 === 1 && h(a, b, k + 13) > 0.28 && h((a + b) >> 2, b, k + 14) > 0.15;
    if (br > 0.4 && (iz || ar)) c = f_pzMez(c, P.oroL, (br - 0.4) * 1.2); else if (br > 0.4 && (de || ab)) c = f_pzMez(c, P.oro, (br - 0.4) * 0.9);
    G.P(a, b, c); if (tin) G.tinta(a, b, TO[4], k);
  }
  if (br > 0.5) f_pzDestello(G, Math.round(a1 - 1), b0 + 1, t, k, P.oroL, P.blanco);
  const mx = nn ? sx / nn : cx, my = nn ? sy / nn : cy;
  return { centro: [X0 + Math.round(mx * s), Y0 + Math.round(my * s)], arriba: [X0 + Math.round(mx * s), Y0 + b0 * s], ancho: W * s };
}
// pausa(R, x, y, t, o): los objetos de las pausas (los saca Atom a color en el mundo congelado), en pixel art limpio a
//   escala 2 (o.s: px por casilla), con contorno, luz y sombra, vida con t y su sombra tramada en el suelo. x, y: el CENTRO
//   DE LA BASE (donde se apoya en el suelo). Respetan R.recorte. o.cual:
//   'calendario' (~112 × 124 px): un CALENDARIO REDONDO en su pie de madera: el anillo de 52 casillas de semana en los 7
//     colores de los días (la semana 0 dorada) que gira como un reloj (o.giro 0–1: una vuelta), la esfera con las cuatro
//     estaciones (sol, hoja, copo y flor sobre sus cuartos de color), el buje de latón y la aguja fija que marca arriba;
//     alrededor, la órbita punteada del SOL, un poco más grande, por la que el sol se queda atrás un poco en cada vuelta;
//     «364» arriba a la izquierda. o.tarta 0–1 (si se pone): la TARTA de cumpleaños con su vela encendida sobre lo alto
//     del anillo; al subir, año tras año (seis saltos con su tambaleo), las estaciones resbalan bajo ella del verano a la
//     primavera, y al final llega una nube gris con lluvia que cae sobre la tarta. Devuelve además tarta, centro, sol.
//   'versiculos' (~120 × 110): a la izquierda, un PERGAMINO en su atril con CUATRO RENGLONES que brillan («4» encima al
//     principio); o.crece 0–1: chispas que viajan del pergamino a la derecha, donde crece un LIBRO GORDO de tapas rojas
//     con el marco y los cuatro renglones de oro, cada vez más alto y más grueso; o.nube 0–1: una NUBE NEGRA de tres tonos
//     entra desde la derecha y se para sobre el libro, con relámpagos y sombra en el suelo. Devuelve libro, pergamino, nube.
//   'biblias' (~130 × 64): en una tabla, cinco BIBLIAS de lomo de distinto grosor, alto y color (negra, granate, azul,
//     verde, marrón; cruces y filetes dorados, nervios, cintas de registro que se mecen) y la ETÍOPE, más gruesa, con
//     tapas de madera, cuero gofrado, cruz de latón calada y correa; o.gruesa 0–1 la levanta y la enciende. o.numeros
//     [n1…n6]: un número encima de cada libro (sin poner, ninguno). o.recetas true: en su lugar, dos LIBROS DE RECETAS
//     iguales, abiertos en sus atriles: en el de la izquierda la receta con su dibujo de un pastel (y una estrella que
//     brilla), en el de la derecha la misma página tapada por una mancha (y una esquina doblada). Devuelve gruesa, recetas.
//   'letras' (~124 × 96): un PERCHERO de tienda con cinco perchas de las que cuelgan cinco «letras» (trazos inventados en
//     tarjetas de pergamino) vestidas a la moda de su época (o.epoca 0–4: antigua de palotes, cuadrada con trazos gruesos,
//     redonda, cursiva inclinada y formal con remates y punto rojo; cada tarjeta lleva el ribete de color de su época y
//     al cambiar da la vuelta, una detrás de otra); se mecen. o.foto 0–1: cae una FOTO de los años 80 con marco blanco,
//     colores desvaídos y Atom de pequeño con chaqueta de HOMBRERAS delante de un fondo de rejilla láser; o.red 0–1: una
//     PANTALLA de pie con una RED DE PUNTOS que compara dos letras (los puntos y las líneas se encienden por capas) y
//     marca el acierto; con o.red ≥ 0,95 sale «2025» encima (o.numero). Devuelve foto, pantalla, perchas.
//   'prohibido' (~110 × 96, más la cola): una LIBRERÍA (estantería con lomos de colores) y delante una mesa con un LIBRO
//     cualquiera en su atril y la etiqueta del precio «10» colgando; o.pegatina 0–1: la PEGATINA de prohibido (círculo
//     rojo tachado, sin letras) cae y se pega con un golpe; o.vuelta 0–1 le da la vuelta (se ve el dorso blanco);
//     o.cola 0–1: una COLA de hasta nueve figuritas que llegan andando por la izquierda y esperan inquietas; o.seVa 0–1:
//     se dan la vuelta y se van por la izquierda. Devuelve libro, pegatina, cola (los pies del último).
//   'movil' (~64 × 120, y las capas a la derecha): un MÓVIL en su soporte, con la isla de la cámara, los botones y el
//     brillo del cristal; en la pantalla, vídeos verticales que se deslizan (o.desliza 0–1: un ángel de luz en silueta, un
//     gigante de espaldas al atardecer, un candado con cadenas y un esqueleto enorme en una excavación con gente diminuta),
//     con el corazón que late y suelta corazones, los contadores que suben, la barra de progreso y la de estado.
//     o.capas 0–1 (fuerza el vídeo del esqueleto): la foto se desmonta en TRES CAPAS que salen de la pantalla y se ponen
//     en fila a la derecha, a media escala, con un «+» entre ellas (el fondo de la excavación; el esqueleto sobre
//     cuadros de transparencia; la gente y la escalera), con su borde de hormigas que corre, y «2002» encima.
//     Devuelve pantalla, capas.
//   o.numero: sin poner, el número sale en su momento; true, siempre; false, nunca. Todas devuelven { arriba: [x, y] }.
export function pausa(R, x, y, t, o = {}) {
  R = f_pzRR(R);
  const s = o.s ?? 2, X = Math.round(x), Y = Math.round(y), G = f_pzGrilla(R, X, Y, s);
  const fn = { calendario: f_pzCalendario, versiculos: f_pzVersiculos, biblias: f_pzBiblias, letras: f_pzLetras, prohibido: f_pzProhibido, movil: f_pzMovil }[o.cual] || f_pzCalendario;
  return fn(R, G, t, o, X, Y, s);
}
// la paleta propia de Gondar: el cielo de la tarde de las tierras altas, el basalto pardo con argamasa clara, la tierra
// del patio, la madera, las telas (shammas blancas con borde rojo, alfombras, tapices) y el puerto de coral de Massawa
const GC = pal({
  c0: '#3a64b0', c1: '#4c7cc4', c2: '#6c98d2', c3: '#92b4de', c4: '#b8cade', c5: '#e0d4c0', c6: '#f2dab0',
  nS: '#a49cb8', nM: '#e8e0e0', nL: '#fff8e6', halo: '#fff0c8', sol: '#fff6dc', solB: '#ffe4a0', ave: '#2e2430', humo: '#d8d4d0', humoS: '#b8b4bc',
  lej: '#9a9cc0', lejS: '#8286ac', lejL: '#b4b4cc', bruma: '#c4c2d0', med: '#8a9460', medS: '#6a764a', medL: '#a8ac70', cerca: '#6e7c3e', cercaS: '#54622e', cercaL: '#98a452',
  euca: '#4a6040', eucaL: '#6a8454', eucaS: '#34462e', eucaT: '#c8c0b0', barro: '#a8784a', barroS: '#805a36', paja: '#c8a868', pajaS: '#987a44', pajaL: '#e0c888',
  ba: '#6a5450', baL: '#866a5e', baLL: '#a4826c', baS: '#4c3c3c', baSS: '#38292c', arg: '#bca88a', argS: '#8e7c66', argL: '#d8c6a4',
  cup: '#7e4c3c', cupL: '#a46a50', cupLL: '#c08a64', cupS: '#583428', vent: '#1e1618', ventL: '#3a2a28', ventC: '#5a3e30',
  made: '#7a5232', madeS: '#52341e', madeL: '#a07040', madeD: '#3a2414',
  ti: '#b48a5a', tiS: '#9c7450', tiL: '#c8a070', tiLL: '#dab888', tiD: '#7e5a3a', pie: '#8a7a6a', pieL: '#b0a08c', hier: '#7a8a3a', hierL: '#a8b44e', hierS: '#56652a',
  tr: '#5e4634', trL: '#86684c', trS: '#3a2a20', ho: '#3e6a2e', hoS: '#2a4a22', hoL: '#5e8a3a', hoLL: '#8cae4c', hoD: '#1e3418',
  shama: '#f4f0e4', shamaS: '#cfc8b4', borde: '#b8283a', piel: '#5a3a26', pielS: '#3e281a', pelo: '#1c1424',
  toldo: '#efe6cc', toldoS: '#c8bc9a', rojo: '#a82a2a', rojoS: '#7a1e22', rojoL: '#c8443a', azul: '#2a4a8a', azulL: '#4a6ab0', oro: '#d8a830', oroS: '#a87a20', oroL: '#f8e080', verde: '#2e6a3a', verdeL: '#4a8a4a',
  mula: '#6a5a50', mulaS: '#4a3e38', mulaL: '#8a7a6c', gallina: '#c87a3a', gallinaS: '#8a4a22', cresta: '#d02a2a', perro: '#b08a5a', perroS: '#7a5a3a',
  inSS: '#231a1c', inS: '#32272a', inA: '#463836', inL: '#62504a', inLL: '#80685a', inArg: '#7e6c5c', inArgS: '#56483e', enc: '#a89a84', encS: '#8a7c6a',
  viga: '#3a2618', vigaS: '#26180e', vigaL: '#5a3c24', losa: '#5c4e46', losaS: '#463a34', losaL: '#76665a', losaJ: '#2e2622',
  pergamino: '#ecdcb0', pergaminoS: '#c8b080', pergaminoL: '#f8ecc8', tinta: '#2a1e18', tintaR: '#b02a24', tapa: '#6a3a1e', tapaS: '#4a2812', cuero: '#8a5a32', cueroS: '#5e3a1e', cueroL: '#aa7444',
  bronce: '#b08a3a', bronceS: '#7a5a24', bronceL: '#e0c070', llama: '#ffb040', llamaL: '#fff0a0', calido: '#ffd080', hierro: '#3a3a40', hierroL: '#6a6a72',
  mar0: '#235a7c', mar1: '#2e7092', mar2: '#4a8eaa', mar3: '#7ab0c0', mar4: '#a8c8cc', esp: '#eef8f4', cor: '#ddd0b6', corS: '#b4a486', corL: '#f2e8d2', corJ: '#9a8a70', corH: '#8a7c64',
  cal: '#f2eee2', calS: '#cac2ae', calSS: '#a49a86', celo: '#6a4a2e', palma: '#3a6a2e', palmaS: '#2a4e24', palmaL: '#6a9a3e', tronco: '#8a7258', troncoS: '#62503c',
  casco: '#5a3a22', cascoS: '#3e2614', cascoL: '#7e5636', franja: '#d8c8a0', vela: '#efe4c8', velaS: '#c8b894', cuerda: '#c8a870', cuerdaS: '#8a6e44', cuerdaL: '#e8d098',
  fleje: '#6a6a70', flejeS: '#4a4a52', marca: '#2a2a3a', tinaja: '#b0683a', tinajaS: '#7a4422', tinajaL: '#d08a54', fardo: '#d8c8a4', fardoS: '#a8987a', agave: '#5a8a6a', agaveS: '#3e6a50', agaveL: '#8ab89a',
});

const a_VACIOG = 0x01020304;

const a_capasG = new Map();

// búfer fijo que se pinta una sola vez (con a_VACIOG donde no hay nada si vacio) y se guarda por su clave
function a_capaG(R, clave, dibuja, vacio = true) {
  let b = a_capasG.get(clave);
  if (!b) { b = R.nuevo(); if (vacio) b.fill(a_VACIOG); const prev = R.usar(b); dibuja(); R.usar(prev); a_capasG.set(clave, b); }
  return b;
}

// pega un búfer fijo sobre lo que haya (salta lo vacío): un recorrido de la pantalla
function a_pegarG(R, b) { const B = R.buf; for (let i = 0; i < 57600; i++) { const c = b[i]; if (c !== a_VACIOG) B[i] = c; } }

// umbral del tramado ordenado 4 × 4 (transiciones tramadas limpias)
const a_BAYG = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

const a_umbralG = (x, y) => a_BAYG[((y & 3) << 2) | (x & 3)];

// mezcla dos colores del lienzo en la proporción a (0–1)
function a_mezG(c1, c2, a) {
  const r1 = c1 & 255, g1 = (c1 >>> 8) & 255, b1 = (c1 >>> 16) & 255;
  return (0xff000000 | (Math.round(b1 + (((c2 >>> 16) & 255) - b1) * a) << 16) | (Math.round(g1 + (((c2 >>> 8) & 255) - g1) * a) << 8) | Math.round(r1 + ((c2 & 255) - r1) * a)) >>> 0;
}

// tiñe el píxel (x, y) hacia el color c en la proporción a
const a_tinteG = (R, x, y, c, a) => { const p = R.pget(x, y); if (p) R.pset(x, y, a_mezG(p, c, a)); };

// un cúmulo de tres tonos (sombra abajo, cuerpo, luz arriba a la izquierda, del lado del sol) con la base plana
function a_nubeG(R, cx, cy, w, sem) {
  const n = 4 + Math.round(w / 14), bolas = [];
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n - 0.5, r = w * (0.14 + 0.16 * Math.cos(u * Math.PI) + 0.07 * h(i, sem, 611)); bolas.push([cx + u * w * 0.86, cy - r * 0.45 + (h(i, sem, 612) - 0.5) * w * 0.06, r]); }
  for (const [x, y, r] of bolas) R.disco(Math.round(x), Math.round(y + 1), Math.round(r), GC.nS);
  for (const [x, y, r] of bolas) R.disco(Math.round(x), Math.round(y), Math.round(r), GC.nM);
  for (const [x, y, r] of bolas) R.disco(Math.round(x - 2), Math.round(y - 2), Math.round(r * 0.62), GC.nL);
  const y0 = Math.round(cy + w * 0.08); R.linea(Math.round(cx - w * 0.47), y0, Math.round(cx + w * 0.47), y0, GC.nS); R.linea(Math.round(cx - w * 0.47), y0 + 1, Math.round(cx + w * 0.47), y0 + 1, GC.nS);
}

// el cielo de la tarde en las tierras altas: siete bandas con transición tramada (fijas en un búfer, con el sol y su
// halo), cirros finos casi quietos, cúmulos lejanos lentos y cercanos más rápidos; la esquina de Atom y la barra del año
// quedan tranquilas. o.hor (y del horizonte), o.sol [x, y, r] o null, o.nubes (número de cúmulos), o.nubeY (y mínima)
function a_cieloG(R, t, o = {}) {
  const hor = o.hor ?? 80, sol = o.sol === undefined ? [58, 42, 7] : o.sol;
  const base = a_capaG(R, 'cielo' + hor + ':' + (sol ? sol.join(',') : '-'), () => {
    const B = R.buf, P = [[0, GC.c0], [0.16, GC.c1], [0.36, GC.c2], [0.56, GC.c3], [0.74, GC.c4], [0.87, GC.c5], [0.97, GC.c6]];
    for (let y = 0; y < 180; y++) {
      const f = y / hor; let i = 0; while (i + 1 < P.length && f >= P[i + 1][0]) i++;
      const a = P[i][1], b = i + 1 < P.length ? P[i + 1][1] : a, u = i + 1 < P.length ? (f - P[i][0]) / (P[i + 1][0] - P[i][0]) : 0, p = (u - 0.5) / 0.5;
      for (let x = 0; x < 320; x++) B[y * 320 + x] = p > 0 && a_umbralG(x, y) < p ? b : a;
    }
    if (sol) { const [sx, sy, sr] = sol, R2 = sr + 20;
      for (let y = Math.max(0, sy - R2); y <= sy + R2; y++) for (let x = Math.max(0, sx - R2); x <= Math.min(319, sx + R2); x++) { const d = Math.hypot(x - sx, y - sy); if (d <= sr || d > R2) continue; const q = 1 - (d - sr) / (R2 - sr); if (a_umbralG(x, y) < q * q * 0.95) B[y * 320 + x] = a_mezG(B[y * 320 + x], GC.halo, 0.55); }
      R.disco(sx, sy, sr + 1, GC.solB); R.disco(sx, sy, sr, GC.sol); R.disco(sx - 2, sy - 2, 2, C.blanco); }
  }, false);
  R.buf.set(base);
  const atom = (x, y) => x > 270 && y < 48;
  // cirros: velos finos y lejanos
  for (let k = 0; k < 4; k++) { const w = 40 + Math.round(h(k, 5, 601) * 44), x0 = ((h(k, 6, 601) * 440 + t * (0.6 + k * 0.3)) % 480) - 90, y = Math.round(23 + k * 6 + h(k, 7, 601) * 3);
    if (y >= hor - 4) continue;
    for (let i = 0; i < w; i++) { const x = Math.round(x0 + i); if (x < 0 || x > 319 || atom(x, y) || h(i >> 3, k, 602) < 0.1) continue; const e = Math.sin(i / w * Math.PI);
      if (e > 0.25) R.pset(x, y, e > 0.55 ? GC.nM : a_mezG(GC.nM, GC.c2, 0.5)); if (e > 0.6 && i % 4 && !atom(x + 3, y - 1)) R.pset(x + 3, y - 1, a_mezG(GC.nL, GC.c2, 0.3)); if (e > 0.5 && i % 5 === 0) R.pset(x - 4, y + 1, a_mezG(GC.nS, GC.c3, 0.4)); } }
  // cúmulos: los lejanos pequeños y lentos, los cercanos grandes y más rápidos
  const n = o.nubes ?? 5, y0 = o.nubeY ?? 46;
  for (let k = n - 1; k >= 0; k--) { const cerca = k < 2, w = cerca ? 30 + k * 10 : 13 + ((k * 7) % 9), v = cerca ? 2.6 + k * 1.1 : 0.9 + k * 0.3, y = Math.round(Math.max(y0, cerca ? hor * 0.62 + k * 4 : hor * 0.5 + (k - 2) * 4)), x = ((h(k, 7, 603) * 470 + t * v) % 520) - 100;
    a_nubeG(R, Math.round(x), y, w, k); }
}

// una sierra o colina: la cresta (suma de senos con la semilla sem) entre y0 − amp e y0, rellena hasta yb con c y fundida
// abajo con la bruma; la ladera lleva tramado de luz (o.luz) del lado del sol y un filo claro. Devuelve la cresta
function a_sierraG(R, y0, amp, yb, c, bruma, sem, o = {}) {
  const B = R.buf, cresta = new Int16Array(320);
  for (let x = 0; x < 320; x++) {
    const yc = Math.round(y0 - amp * (0.55 + 0.3 * Math.sin(x * 0.019 + sem) + 0.14 * Math.sin(x * 0.051 + sem * 2.3) + 0.06 * Math.sin(x * 0.13 + sem * 4.1))); cresta[x] = yc;
    const pend = Math.sin(x * 0.019 + sem) - Math.sin((x + 3) * 0.019 + sem) + (Math.sin(x * 0.051 + sem * 2.3) - Math.sin((x + 3) * 0.051 + sem * 2.3)) * 0.5;
    for (let y = Math.max(0, yc); y <= yb; y++) { const p = (y - yb + 7) / 8; let col = p > 0 && a_umbralG(x, y) < p ? bruma : c;
      if (o.luz != null && pend < -0.004 && a_umbralG(x, y) < Math.min(0.7, -pend * 60) && y < yc + 10) col = o.luz;   // las laderas que miran al sol
      if (o.sombra != null && pend > 0.004 && a_umbralG(x, y) < Math.min(0.6, pend * 50)) col = o.sombra;
      if (o.textura && h(x, y, 620 + sem) < 0.05) col = o.textura;
      B[y * 320 + x] = col; }
    if (o.filo != null && yc >= 0 && (x * 7 + sem * 3) % 5) B[yc * 320 + x] = o.filo;
  }
  return cresta;
}

// un eucalipto lejano: tronco claro y copa alta y estrecha en tres tonos (luz a la izquierda)
function a_eucaliptoG(R, x, s, alto) {
  R.linea(x, s, x, s - alto * 0.5, GC.eucaT); R.pset(x + 1, s - 1, GC.eucaS);
  for (let j = 0; j < alto * 0.8; j++) { const u = j / (alto * 0.8), w = Math.max(1, Math.round(Math.sin(u * Math.PI) * alto * 0.16 + (h(j, x, 630) - 0.5) * 1.6)), y = s - alto * 0.25 - j;
    R.linea(x - w, Math.round(y), x + w, Math.round(y), GC.euca); R.pset(x - w, Math.round(y), GC.eucaL); if (w > 1) R.pset(x + w, Math.round(y), GC.eucaS); if (h(j, x, 631) < 0.3 && w > 1) R.pset(x - w + 1, Math.round(y), GC.eucaL); }
}

// una choza redonda (tukul): pared de barro y techo cónico de paja con su remate; s = base, r = radio
function a_tukulG(R, x, s, r) {
  const { rect, pset } = R, alto = Math.round(r * 0.7);
  rect(x - r, s - alto, x + r, s, GC.barro); rect(x + Math.round(r * 0.3), s - alto, x + r, s, GC.barroS); rect(x - r, s - alto, x - r, s, a_mezG(GC.barro, C.blanco, 0.2));
  if (r > 3) rect(x - 1, s - Math.min(alto - 1, 3), x, s, GC.vent);
  const th = Math.round(r * 1.2);
  for (let j = 0; j <= th; j++) { const w = Math.round((r + 1) * (j / th)), y = s - alto - th + j; for (let i = -w; i <= w; i++) pset(x + i, y, i > w * 0.35 ? GC.pajaS : (j + i) % 3 === 0 ? GC.pajaS : i < -w * 0.4 ? GC.pajaL : GC.paja); }
  pset(x, s - alto - th - 1, GC.madeD); pset(x, s - alto - th - 2, GC.madeD);
}

// la iglesia redonda de las tierras altas: el muro con su galería de postes, el gran techo cónico de paja en dos cuerpos
// y la cruz de remate (sin letras); s = base
function a_iglesiaG(R, x, s, r) {
  const { rect, pset, linea } = R, alto = Math.round(r * 0.55);
  rect(x - r, s - alto, x + r, s, GC.cal); rect(x + Math.round(r * 0.35), s - alto, x + r, s, GC.calS);
  for (let i = -r + 1; i < r; i += 3) linea(x + i, s - alto + 1, x + i, s, i > r * 0.35 ? GC.calSS : GC.calS);
  rect(x - 2, s - alto + 2, x + 1, s, GC.ventC);
  const th = Math.round(r * 0.9);
  for (let j = 0; j <= th; j++) { const w = Math.round((r + 2) * (0.35 + 0.65 * j / th)), y = s - alto - th + j; for (let i = -w; i <= w; i++) pset(x + i, y, i > w * 0.4 ? GC.pajaS : (i + j * 2) % 4 === 0 ? GC.pajaS : i < -w * 0.3 ? GC.pajaL : GC.paja); }
  const top = s - alto - th; rect(x - 3, top - 4, x + 3, top, GC.paja); rect(x + 1, top - 4, x + 3, top, GC.pajaS);
  linea(x, top - 5, x, top - 11, GC.oro); linea(x - 2, top - 9, x + 2, top - 9, GC.oro); pset(x - 1, top - 11, GC.oroL); pset(x + 1, top - 7, GC.oroL); pset(x, top - 12, GC.oroL);
}

// sillería de basalto de Gondar en el píxel (x, y): hiladas de 4 px con sillares irregulares, argamasa clara y tres
// tonos de piedra; luz 0 (sombra) – 2 (luz). k cambia el aparejo
function a_basaltoG(x, y, luz, k = 0) {
  const fila = Math.floor(y / 4), w = 5 + Math.floor(h(fila, 1, 501 + k) * 5), dx = Math.floor(h(fila, 0, 501 + k) * 9), xb = x + dx, bx = Math.floor(xb / w);
  if (y % 4 === 3) return luz === 0 ? GC.argS : h(x >> 1, fila, 509) < 0.2 ? GC.argS : GC.arg;
  if (xb % w === 0) return luz === 0 ? GC.argS : GC.arg;
  const v = h(bx, fila, 502 + k), T = [[GC.baSS, GC.baSS, GC.baS], [GC.baS, GC.ba, GC.baL], [GC.ba, GC.baL, GC.baLL]][luz];
  let c = T[v < 0.22 ? 0 : v < 0.8 ? 1 : 2];
  if (y % 4 === 0 && luz > 0 && h(bx, fila, 503) < 0.6) c = T[2];   // el canto de arriba de cada sillar, con luz
  if (h(x, y, 504 + k) < 0.05) c = luz === 2 ? GC.ba : GC.baSS;    // poros
  return c;
}

// una ventana en arco: el marco de dovelas claras, el hueco oscuro con el derrame de la derecha en luz, el alféizar y su
// sombra; (x, y) esquina de arriba del hueco, w × hh
function a_arcoG(R, x, y, w, hh, o = {}) {
  const { rect, disco } = R, r = w / 2, cx = x + r - 0.5 + 0.5;
  disco(cx, y + r, r + 1.2, o.marco ?? GC.argS); rect(x - 1, y + Math.round(r), x + w, y + hh, o.marco ?? GC.argS);
  disco(cx, y + r, r, o.fondo ?? GC.vent); rect(x, y + Math.round(r), x + w - 1, y + hh - 1, o.fondo ?? GC.vent);
  rect(x + w - 2, y + Math.round(r), x + w - 1, y + hh - 1, o.derrame ?? GC.ventL); if (o.luz) rect(x + 1, y + Math.round(r) + 1, x + 1, y + hh - 2, o.luz);
  rect(x - 2, y + hh, x + w + 1, y + hh, GC.argL); rect(x - 1, y + hh + 1, x + w + 1, y + hh + 1, GC.baSS);
}

// una cúpula de piedra rojiza: media elipse con la luz a la izquierda, nervios, la moldura de la base y el remate
function a_cupulaG(R, cx, base, rx, ry) {
  const { pset, rect } = R;
  for (let j = 0; j <= ry; j++) { const w = Math.round(rx * Math.sqrt(1 - (j / (ry + 0.3)) ** 2)), y = base - j;
    for (let i = -w; i <= w; i++) { const u = i / (rx + 0.01), v = j / ry, l = -u * 0.9 + v * 0.35 + (h(i, j, 520) - 0.5) * 0.15; let c = l > 0.55 ? GC.cupLL : l > 0.05 ? GC.cupL : l > -0.45 ? GC.cup : GC.cupS;
      if ((i + rx * 3) % Math.max(3, Math.round(rx / 2)) === 0 && j < ry - 1) c = l > 0.05 ? GC.cup : GC.cupS;   // los nervios
      if (i === -w || i === w) c = C.k; pset(cx + i, y, c); } }
  pset(cx, base - ry - 1, C.k); pset(cx, base - ry - 2, GC.oroS); pset(cx, base - ry - 3, GC.oro);
  rect(cx - rx - 1, base + 1, cx + rx + 1, base + 2, GC.argS); rect(cx - rx - 1, base + 1, cx - 1, base + 1, GC.argL);
}

// una torre redonda de basalto entre ytop y base (luz a la izquierda, juntas que se curvan con el cilindro), con su
// cornisa, las almenas, aspilleras y la cúpula
function a_torreRedondaG(R, cx, r, ytop, base, k) {
  const { pset, rect } = R;
  for (let y = ytop; y <= base; y++) for (let x = cx - r; x <= cx + r; x++) { const u = (x - cx) / (r + 0.5), luz = u < -0.35 ? 2 : u < 0.4 ? 1 : 0, xm = Math.round(cx + Math.asin(Math.max(-1, Math.min(1, u))) * r * 1.25);
    pset(x, y, Math.abs(x - cx) === r ? GC.baSS : a_basaltoG(xm + 40, y, luz, k)); }
  rect(cx - r - 1, ytop - 1, cx + r + 1, ytop + 1, GC.argS); rect(cx - r - 1, ytop - 1, cx, ytop - 1, GC.argL);
  for (let x = cx - r; x <= cx + r; x += 4) { rect(x, ytop - 4, x + 1, ytop - 2, x < cx ? GC.baL : x < cx + r * 0.4 ? GC.ba : GC.baS); pset(x, ytop - 4, x < cx ? GC.baLL : GC.baL); }
  for (const yy of [ytop + 10, ytop + 28]) if (yy + 8 < base) a_arcoG(R, cx - 2, yy, 4, 8);
  a_cupulaG(R, cx, ytop - 5, r - 1, Math.round(r * 0.95));
}

// una figurita de fondo (8–11 px) con shamma: o.dir, o.anda, o.alto, o.ropa / o.ropaS, o.borde (la franja de la shamma),
// o.tocado (color del pelo o turbante), o.carga: 'sombrilla' (de flecos, la del sacerdote), 'cantaro' (en la cabeza),
// 'fardo' (en la cabeza), 'lanza' (el guardia), 'vara'
function a_genteG(R, x, s, t, o = {}) {
  const { rect, pset, linea } = R, d = o.dir ?? 1, a = o.alto ?? 10, paso = o.anda ? Math.floor(t * 5 + x * 0.13) % 2 : 0, piel = o.piel ?? GC.piel, ropa = o.ropa ?? GC.shama, ropaS = o.ropaS ?? GC.shamaS;
  pset(x - 1 + paso, s, piel); pset(x + 1 - paso, s, piel);
  rect(x - 2, s - a + 4, x + 2, s - 1, ropa); rect(d > 0 ? x - 2 : x + 2, s - a + 5, d > 0 ? x - 2 : x + 2, s - 1, ropaS); pset(x + 2 * d, s - a + 4, ropaS);
  if (o.borde) { rect(x - 2, s - 2, x + 2, s - 2, o.borde); pset(x - d, s - a + 5, o.borde); }
  rect(x - 1, s - a + 1, x + 1, s - a + 3, piel); pset(x + 2 * d, s - a + 2, piel); rect(x - 1, s - a, x + 1, s - a, o.tocado ?? GC.pelo); pset(x - d, s - a + 1, o.tocado ?? GC.pelo);
  const c = o.carga, top = s - a - 1;
  if (c === 'cantaro') { rect(x - 2, top - 3, x + 2, top, GC.tinaja); rect(x - 1, top - 4, x + 1, top - 4, GC.tinajaS); pset(x - 2, top - 2, GC.tinajaL); linea(x + 2 * d, s - a + 4, x + 2 * d, top, piel); }
  else if (c === 'fardo') { rect(x - 3, top - 3, x + 3, top, GC.fardo); rect(x - 3, top - 1, x + 3, top, GC.fardoS); pset(x, top - 3, GC.cuerdaS); pset(x, top - 2, GC.cuerdaS); pset(x - 2 * d, s - a + 3, piel); }
  else if (c === 'sombrilla') { const sx = x + 3 * d; linea(sx, s - a + 5, sx, top - 4, GC.madeD); for (let i = -5; i <= 5; i++) { const yy = top - 5 + Math.round((i * i) / 12); pset(sx + i, yy - 1, GC.rojo); pset(sx + i, yy, i % 2 ? GC.rojoS : GC.rojo); if (i % 2 === 0) pset(sx + i, yy + 1, GC.oro); } pset(sx, top - 7, GC.oro); pset(sx - 2, top - 6, GC.rojoL); }
  else if (c === 'lanza') { linea(x + 3 * d, s, x + 3 * d, top - 5, GC.madeS); pset(x + 3 * d, top - 6, GC.hierroL); pset(x + 3 * d, top - 7, GC.hierroL); rect(x - 3 * d - 1, s - a + 4, x - 3 * d, s - a + 7, GC.cuero); }
  else if (c === 'vara') linea(x + 3 * d, s, x + 3 * d + d, top + 1, GC.made);
}

// una mula cargada con sus fardos, de lado (x: el centro; d: hacia dónde va), que anda moviendo las patas y las orejas
function a_mulaG(R, x, s, t, d) {
  const { rect, pset } = R, p = Math.floor(t * 5 + x) % 2;
  for (const [lx, f] of [[-5, p], [-3, 1 - p], [3, p], [5, 1 - p]]) { rect(x + lx * d, s - 4, x + lx * d, s - f, GC.mulaS); pset(x + lx * d + (f ? d : 0), s, GC.mulaS); }
  rect(x - 6, s - 9, x + 6, s - 5, GC.mula); rect(x - 6, s - 9, x + 6, s - 9, GC.mulaL); rect(x - 6, s - 5, x + 6, s - 5, GC.mulaS);
  rect(x + 6 * d, s - 11, x + 7 * d + (d > 0 ? 2 : -2), s - 9, GC.mula); pset(x + 9 * d, s - 9, GC.mulaS); pset(x + 9 * d, s - 8, GC.mulaS);
  const o = Math.sin(t * 3 + x) > 0.7 ? 1 : 0; pset(x + 6 * d, s - 13 + o, GC.mulaS); pset(x + 7 * d, s - 13, GC.mulaS); pset(x + 6 * d, s - 12, GC.mula);
  pset(x - 7 * d, s - 8, GC.mulaS); pset(x - 7 * d, s - 7 + (Math.sin(t * 4) > 0 ? 1 : 0), GC.mulaS);
  rect(x - 5, s - 14, x + 3, s - 10, GC.fardo); rect(x - 5, s - 11, x + 3, s - 10, GC.fardoS); rect(x - 1, s - 14, x - 1, s - 10, GC.cuerdaS); rect(x - 4, s - 16, x + 1, s - 15, GC.rojo); rect(x - 4, s - 15, x + 1, s - 15, GC.rojoS);
}

// las sombras de las nubes que corren por el suelo entre y0 e y1 (dos manchas tramadas que van a la derecha)
function a_sombraNubesG(R, t, y0, y1) {
  for (let k = 0; k < 2; k++) { const cx = ((t * 6 + k * 230) % 520) - 100, cy = y0 + (y1 - y0) * (0.35 + k * 0.4), rx = 58 - k * 12, ry = 5 + k * 3;
    for (let y = Math.max(y0, Math.round(cy - ry)); y <= Math.min(y1 - 1, cy + ry); y++) for (let x = Math.max(0, Math.round(cx - rx)); x <= Math.min(319, cx + rx); x++) { const e = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 + (h(x >> 2, y >> 1, 760 + k) - 0.5) * 0.3; if (e < 1 && a_umbralG(x, y) < (e < 0.7 ? 0.75 : 0.4)) a_tinteG(R, x, y, GC.tiD, 0.18); } }
}

// un milano que planea (alas que se flexionan, cola en horquilla)
function a_milanoG(R, x, y, t, k = 0) {
  x = Math.round(x); y = Math.round(y); const b = Math.round(Math.sin(t * 2 + k) * 1.2), c = GC.ave;
  for (let i = -6; i <= 6; i++) R.pset(x + i, y - (Math.abs(i) > 2 ? b : 0) + (Math.abs(i) > 5 ? 1 : 0), c);
  R.pset(x - 1, y + 1, c); R.pset(x, y + 1, c); R.pset(x + 1, y + 1, c); R.pset(x, y + 2, c); R.pset(x - 1, y + 3, c); R.pset(x + 1, y + 3, c);
  R.pset(x - 3, y - b + 1, a_mezG(c, GC.c3, 0.4)); R.pset(x + 3, y - b + 1, a_mezG(c, GC.c3, 0.4));
}

// humo que sube de una chimenea o de una choza, deshaciéndose y torciéndose con el viento
function a_humoG(R, x, y, t, n = 10, k = 0) {
  for (let i = 0; i < n; i++) { const u = ((t * 0.32 + i / n + k * 0.37) % 1), yy = Math.round(y - u * n * 2.4), xx = Math.round(x + Math.sin(t * 0.9 + u * 5 + k) * u * 2.5 + u * u * 9), r = 0.8 + u * 2.2;
    if (h(i, k, 641) < 0.92 - u * 0.5) R.disco(xx, yy, r, u > 0.55 ? a_mezG(GC.humoS, GC.c4, 0.35) : GC.humo); }
}

// una paloma posada (cabecea) o en vuelo
function a_palomaG(R, x, y, t, k) {
  const { pset } = R, c = hex('#8a8a96'), cS = hex('#5e5e6a'), pic = Math.sin(t * 3.4 + k * 2.1) > 0.55 ? 1 : 0;
  pset(x, y, c); pset(x + 1, y, c); pset(x + 2, y, c); pset(x, y + 1, cS); pset(x + 1, y + 1, c); pset(x - 1, y, cS); pset(x + 3, y - 1 + pic, c); pset(x + 3 + pic, y - 1 + pic, hex('#6a7a8a')); pset(x + 4 + pic, y - 1 + pic, GC.oro);
}

function a_corteG(R, t, o) {
  const { rect, pset, disco, linea, poligono } = R;
  a_cieloG(R, t, { hor: 74, nubeY: 46 });
  // los milanos que planean en círculos sobre el castillo
  for (let k = 0; k < 2; k++) { const a = t * (0.32 + k * 0.1) + k * 2.6; a_milanoG(R, 150 + k * 60 + Math.cos(a) * (26 + k * 8), 30 + k * 8 + Math.sin(a) * 6, t, k); }
  a_pegarG(R, a_capaG(R, 'corte', () => a_corteFijoG(R)));
  a_sombraNubesG(R, t, 120, 180);
  // el humo de las chozas de las colinas y de la cocina del castillo
  a_humoG(R, 252, 83, t, 9, 1); a_humoG(R, 18, 86, t, 8, 2); a_humoG(R, 116, 51, t, 10, 3);
  // el banderín rojo de la torre alta, que ondea
  { const mx = 190; linea(mx, 6, mx, 17, C.k); pset(mx, 5, GC.oro);
    for (let i = 1; i <= 12; i++) { const ond = Math.round(Math.sin(t * 6 - i * 0.7) * (i / 7)), alto = Math.max(1, 4 - Math.floor(i / 4)); for (let j = 0; j < alto; j++) pset(mx + i, 7 + j + ond + Math.floor((4 - alto) / 2), j === 0 ? GC.rojoL : GC.rojo); } }
  // palomas en las almenas: cabecean; de vez en cuando una alza el vuelo, da una vuelta y vuelve
  for (const [px, py, k] of [[118, 54, 0], [140, 54, 1], [222, 54, 2], [184, 13, 3]]) {
    const ciclo = (t + k * 4.3) % 14;
    if (k === 1 && ciclo > 9) { const u = (ciclo - 9) / 5, a = u * Math.PI * 2; const fx = Math.round(px + Math.sin(a) * 28), fy = Math.round(py - Math.sin(u * Math.PI) * 18), al = Math.floor(t * 10) % 2;
      pset(fx, fy, hex('#8a8a96')); pset(fx + 1, fy, hex('#8a8a96')); pset(fx - 1, fy - al, hex('#5e5e6a')); pset(fx + 2, fy - al, hex('#5e5e6a')); }
    else a_palomaG(R, px, py, t, k); }
  // la gente de la corte que pasa por el fondo, delante del castillo (y 122): sacerdote con sombrilla, cortesanos,
  // el mulero con su mula, una mujer con su cántaro; el guardia de la puerta del recinto y los dos de la gran puerta
  const pasa = (v, fase, x0, x1) => { const L = x1 - x0, u = ((t * v + fase) % (2 * L) + 2 * L) % (2 * L); return u < L ? [x0 + u, 1] : [x1 - (u - L), -1]; };
  { const [x, d] = pasa(6, 30, 10, 214); a_genteG(R, Math.round(x), 122, t, { dir: d, anda: true, carga: 'sombrilla', borde: GC.oro, ropa: hex('#f6f2e8'), tocado: GC.shama }); }
  { const [x, d] = pasa(4.5, 170, 0, 214); a_mulaG(R, Math.round(x), 123, t, d); a_genteG(R, Math.round(x - 12 * d), 123, t, { dir: d, anda: true, carga: 'vara', borde: GC.borde }); }
  { const [x, d] = pasa(7, 300, 20, 214); a_genteG(R, Math.round(x), 121, t, { dir: d, anda: true, carga: 'cantaro', borde: GC.azulL, ropa: hex('#ece4d4'), tocado: GC.pelo }); }
  { const [x, d] = pasa(5.2, 90, 40, 214); a_genteG(R, Math.round(x), 120, t, { dir: d, anda: true, borde: GC.borde, tocado: GC.shama, alto: 11 }); a_genteG(R, Math.round(x - 6 * d), 120, t, { dir: d, anda: true, borde: GC.verdeL, alto: 10 }); }
  a_genteG(R, 145, 117, t, { dir: 1, carga: 'lanza', borde: GC.borde, alto: 10 }); a_genteG(R, 175, 117, t, { dir: -1, carga: 'lanza', borde: GC.borde, alto: 10 });
  a_genteG(R, 312, 114, t, { dir: -1, carga: 'lanza', borde: GC.borde, alto: 9 });
  // el sicómoro grande de la izquierda (se mece y suelta hojas) y el perro que duerme a su sombra
  a_sicomoroG(R, 32, 152, t);
  { const px = 48, py = 152, r = Math.sin(t * 1.6) > 0 ? 1 : 0, cola = Math.round(Math.sin(t * 5) * 1.5) * (Math.sin(t * 0.7) > 0.3 ? 1 : 0);
    rect(px, py - 3 - r, px + 9, py, GC.perro); rect(px, py - 3 - r, px + 9, py - 3 - r, a_mezG(GC.perro, C.blanco, 0.25)); rect(px + 2, py, px + 9, py, GC.perroS); rect(px + 9, py - 4, px + 12, py - 1, GC.perro); pset(px + 12, py - 2, C.k); pset(px + 10, py - 5, GC.perroS); pset(px + 11, py - 3, GC.perroS);
    linea(px, py - 2, px - 3, py - 3 + cola, GC.perroS); }
  // las gallinas que picotean
  for (const [gx, k] of [[212, 0], [222, 1]]) { const pic = Math.sin(t * 4 + k * 2) > 0.3, x = gx + Math.round(Math.sin(t * 0.4 + k) * 4), y = 158 + k * 3;
    rect(x, y - 4, x + 4, y - 1, GC.gallina); rect(x, y - 2, x + 4, y - 1, GC.gallinaS); pset(x - 1, y - 4, GC.gallinaS); pset(x - 1, y - 5, GC.gallinaS);
    const hx = x + 5, hy = pic ? y - 2 : y - 5; rect(hx, hy, hx + 1, hy + 1, GC.gallina); pset(hx, hy - 1, GC.cresta); pset(hx + 2, hy + 1, GC.oro); pset(x + 1, y, GC.oro); pset(x + 3, y, GC.oro); if (pic) pset(hx + 1, y - 1, GC.oro); }
  // los destellos del agua del abrevadero y una gota que cae del caño
  for (let k = 0; k < 4; k++) { const x = 72 + Math.round(((t * 3 + k * 7) % 27)); if (Math.sin(t * 3 + k * 2) > 0.2) pset(x, 130 + (k & 1), hex('#c8e0e8')); }
  // el toldo de los escribas (por delante de la gente del fondo)
  a_toldoG(R, t);
  // la CABRA que pace delante del toldo: baja la cabeza a la hierba, mastica, avanza un paso y mueve el rabo
  { const c = t % 8, paso = Math.floor(t / 8) % 4, x = 238 + [0, 3, 6, 3][paso] + (c > 7 ? Math.round((c - 7) * 3) * ([1, 1, -1, -1][paso]) : 0), y = 172, baja = c < 4.5;
    const B0 = hex('#e8e0d0'), BS = hex('#b8ac98'), BD = hex('#7a6e60'), N = hex('#3a302a');
    rect(x, y - 9, x + 12, y - 4, B0); rect(x, y - 5, x + 12, y - 4, BS); rect(x + 4, y - 8, x + 9, y - 7, hex('#f6f2ea')); for (let i = 0; i < 12; i += 3) pset(x + i, y - 9, BS);
    for (const lx of [x + 1, x + 3, x + 9, x + 11]) { const a = c > 7 && (lx & 2) ? 1 : 0; rect(lx, y - 3, lx, y - 1 + a, BS); pset(lx, y + a, N); }
    const rb = Math.sin(t * 9) > 0 ? -1 : 0; pset(x - 1, y - 10 + rb, B0); pset(x - 2, y - 11 + rb, BS);
    if (baja) { const m = Math.sin(t * 8) > 0 ? 1 : 0; rect(x + 12, y - 7, x + 14, y - 3, B0); rect(x + 14, y - 3, x + 16, y - 1 + m, B0); pset(x + 16, y + m, N); pset(x + 14, y - 4, N); pset(x + 13, y - 8, BD); pset(x + 17, y + 1, GC.hier); pset(x + 18, y, GC.hierL); }
    else { rect(x + 12, y - 12, x + 14, y - 8, B0); rect(x + 14, y - 13, x + 17, y - 10, B0); pset(x + 17, y - 10, N); pset(x + 15, y - 12, C.k); pset(x + 13, y - 15, BD); pset(x + 12, y - 16, BD); pset(x + 13, y - 14, BD); pset(x + 15, y - 9, BS); pset(x + 16, y - 9, BS); }
    for (let i = -1; i <= 14; i++) if ((i + y) & 1) a_tinteG(R, x + i + 1, y + 1, GC.tiD, 0.5); }
  return { codice: null };
}
// lo fijo del patio: montes, colinas con eucaliptos, chozas e iglesia, la muralla, el castillo y la tierra del patio
function a_corteFijoG(R) {
  const { rect, pset, disco, linea, poligono } = R, B = R.buf;
  a_sierraG(R, 70, 16, 96, GC.lej, GC.bruma, 1.7, { filo: GC.lejL, luz: GC.lejL, sombra: GC.lejS });
  const cm = a_sierraG(R, 86, 13, 104, GC.med, GC.bruma, 4.2, { filo: GC.medL, luz: GC.medL, sombra: GC.medS, textura: GC.medS });
  for (let k = 0; k < 26; k++) { const x = Math.round(h(k, 1, 650) * 319); a_eucaliptoG(R, x, cm[x] + 4 + Math.round(h(k, 2, 650) * 6), 10 + Math.round(h(k, 3, 650) * 9)); }
  a_tukulG(R, 252, 92, 5); a_tukulG(R, 264, 94, 4); a_tukulG(R, 18, 95, 5); a_tukulG(R, 8, 96, 3); a_tukulG(R, 236, 95, 3);
  a_iglesiaG(R, 286, 96, 13);
  for (const x of [270, 300, 310]) a_eucaliptoG(R, x, 99, 18 + (x % 7));
  // la muralla del recinto (y 98–116) con almenas, la torre de guardia redonda y la puerta en arco de la derecha
  for (let y = 100; y <= 116; y++) for (let x = 0; x < 320; x++) B[y * 320 + x] = y === 100 ? GC.argS : a_basaltoG(x, y, y < 103 ? 2 : 1, 7);
  for (let x = 0; x < 320; x += 6) { rect(x, 96, x + 3, 99, GC.baL); rect(x, 96, x + 3, 96, GC.baLL); rect(x + 3, 97, x + 3, 99, GC.baS); }
  for (let x = 0; x < 320; x++) if (h(x, 3, 655) < 0.35) pset(x, 115, GC.hierS);   // hierba al pie
  a_torreRedondaG(R, 70, 7, 86, 116, 3);
  { const gx = 304; rect(gx - 9, 92, gx + 9, 116, GC.argS); for (let y = 93; y <= 116; y++) for (let x = gx - 8; x <= gx + 8; x++) pset(x, y, a_basaltoG(x, y, x < gx ? 2 : 1, 9));
    a_arcoG(R, gx - 5, 100, 10, 16, { fondo: GC.ventC, derrame: GC.vent }); for (let x = gx - 8; x <= gx + 8; x += 4) rect(x, 89, x + 1, 91, GC.baL); }
  // EL CASTILLO: cuerpo principal (x 108–232, y 62–116) con su cara de la derecha en sombra
  for (let y = 62; y <= 116; y++) for (let x = 108; x <= 236; x++) pset(x, y, x > 232 ? a_basaltoG(x, y, 0, 1) : x < 111 ? a_basaltoG(x, y, 2, 1) : a_basaltoG(x, y, 1, 1));
  rect(108, 61, 236, 62, GC.argS); rect(108, 61, 232, 61, GC.argL);
  for (let x = 108; x <= 232; x += 6) { rect(x, 56, x + 3, 60, GC.ba); rect(x, 56, x + 3, 56, GC.baLL); rect(x, 57, x, 60, GC.baL); rect(x + 3, 57, x + 3, 60, GC.baS); }
  rect(108, 86, 236, 87, GC.argL); rect(108, 88, 236, 88, GC.baSS);   // la cornisa entre los dos pisos
  // la torre alta cuadrada (x 172–204, y 26–62) con su cara derecha (204–209) en sombra, almenas y torrecillas
  for (let y = 26; y <= 62; y++) for (let x = 172; x <= 209; x++) pset(x, y, x > 204 ? a_basaltoG(x, y, 0, 2) : x < 175 ? a_basaltoG(x, y, 2, 2) : a_basaltoG(x, y, 1, 2));
  rect(172, 25, 209, 26, GC.argS); rect(172, 25, 204, 25, GC.argL); rect(172, 44, 209, 45, GC.argS); rect(172, 44, 204, 44, GC.argL);
  for (let x = 176; x <= 200; x += 6) { rect(x, 20, x + 3, 24, GC.ba); rect(x, 20, x + 3, 20, GC.baLL); rect(x + 3, 21, x + 3, 24, GC.baS); }
  for (const tx of [176, 206]) { for (let y = 16; y <= 25; y++) for (let x = tx - 3; x <= tx + 3; x++) pset(x, y, Math.abs(x - tx) === 3 ? GC.baSS : a_basaltoG(x + 50, y, x < tx ? 2 : x === tx ? 1 : 0, 4)); a_cupulaG(R, tx, 14, 3, 4); }
  a_arcoG(R, 180, 30, 5, 10); a_arcoG(R, 194, 30, 5, 10); a_arcoG(R, 180, 49, 5, 10); a_arcoG(R, 194, 49, 5, 10);
  // la cúpula pequeña de la azotea y la chimenea de la cocina
  a_cupulaG(R, 126, 55, 6, 6); rect(112, 52, 118, 60, GC.ba); rect(112, 52, 114, 60, GC.baL); rect(117, 52, 118, 60, GC.baS); rect(111, 51, 119, 52, GC.argS);
  // las torres redondas de las esquinas
  a_torreRedondaG(R, 98, 11, 52, 116, 5); a_torreRedondaG(R, 242, 10, 56, 116, 6);
  // las ventanas en arco de los dos pisos
  for (const x of [116, 133, 150, 216]) a_arcoG(R, x, 67, 6, 13);
  for (const x of [116, 133, 205, 220]) a_arcoG(R, x, 93, 6, 12);
  // la gran puerta en arco (x 150–170) con las hojas de madera claveteadas y los escalones
  { const x0 = 150, x1 = 170; disco(160, 98, 11.5, GC.argL); rect(x0 - 2, 98, x1 + 1, 116, GC.argL); disco(160, 98, 10, GC.vent); rect(x0, 98, x1 - 1, 116, GC.vent);
    for (let a = 0; a < Math.PI; a += 0.26) { const xx = Math.round(160 - Math.cos(a) * 11), yy = Math.round(98 - Math.sin(a) * 11); pset(xx, yy, GC.argS); }
    for (let y = 92; y <= 112; y++) for (let x = 152; x <= 168; x++) { if ((x - 160) ** 2 + (y - 98) ** 2 > 64 && y < 98) continue; const c = x === 160 ? GC.madeD : (x % 3 === 0 ? GC.madeS : x < 160 ? GC.madeL : GC.made); pset(x, y, c); }
    for (let y = 96; y <= 110; y += 5) for (let x = 154; x <= 166; x += 4) pset(x, y, GC.hierroL);
    pset(158, 104, GC.oro); pset(162, 104, GC.oro);
    for (let k = 0; k < 3; k++) { rect(x0 - 4 - k * 3, 113 + k, x1 + 3 + k * 3, 113 + k, GC.argL); rect(x0 - 4 - k * 3, 114 + k, x1 + 3 + k * 3, 114 + k, GC.argS); } }
  // el balcón de madera bajo la torre alta (x 178–206, y 76–86): suelo, barandilla de celosía, postes y su sombra
  { rect(176, 84, 208, 85, GC.madeS); rect(176, 84, 208, 84, GC.madeL); for (let x = 178; x <= 206; x += 4) linea(x, 86, x + 2, 90, GC.madeD);
    rect(176, 76, 208, 76, GC.madeL); for (let x = 177; x <= 207; x++) for (let y = 77; y <= 83; y++) if ((x + y) % 3 === 0 || (x - y + 99) % 3 === 0) pset(x, y, GC.made);
    for (const x of [176, 192, 208]) rect(x, 66, x, 84, GC.madeD); rect(176, 65, 208, 66, GC.madeS);
    for (let x = 177; x <= 208; x++) for (let y = 86; y <= 89; y++) if (a_umbralG(x, y) < 0.5) a_tinteG(R, x, y, C.k, 0.3); }
  // EL PATIO: tierra batida con la sombra del castillo hacia la derecha, el camino gastado hacia la puerta, piedras y matas
  for (let y = 117; y < 180; y++) { const f = y * 320, prof = (y - 117) / 63;
    const LOS = [117, 120, 123, 127, 131, 136, 142, 149, 157, 166, 176], sx0 = 110 + (y - 117) * 2.6, sx1 = 254 + (y - 117) * 4.2, enSombra = y < 128;
    for (let x = 0; x < 320; x++) {
      const camino = Math.abs(x - 160 + (y - 117) * 0.2) < 12 + (y - 117) * 0.62, n = h(x >> 1, y >> 1, 660), luzT = 0.25 + prof * 0.55 + (x < 120 ? 0.1 : 0);
      let c = a_umbralG(x, y) < luzT ? GC.ti : GC.tiS;
      if (n < 0.08) c = GC.tiD; else if (n > 0.94) c = GC.tiLL;
      if (h(x, y, 661) < 0.025) c = GC.pie; else if (h(x, y, 662) < 0.012) c = GC.pieL;
      // manchas grandes de tierra más clara (pisada y seca) y más oscura (húmeda), tramadas en el borde
      { const pm = Math.sin(x * 0.045 + y * 0.13) + Math.sin(x * 0.021 - y * 0.31 + 2) + Math.sin(x * 0.11 + 1.3) * 0.4;
        if (pm > 1.15 + a_umbralG(x, y) * 0.5) c = c === GC.tiS ? GC.ti : c === GC.ti ? GC.tiL : c; else if (pm < -1.25 - a_umbralG(x, y) * 0.5) c = c === GC.ti ? GC.tiS : c === GC.tiS ? GC.tiD : c; }
      if (camino) {   // el camino de losas irregulares de la puerta, en perspectiva, con juntas de tierra y losas gastadas
        let ri = 0; while (ri + 1 < LOS.length && y >= LOS[ri + 1]) ri++;
        const u = (x - 160) / (y - 92) * 3.2 + ri * 0.47 + h(ri, 0, 664) * 0.3, fu = ((u % 1) + 1) % 1, nl = h(Math.floor(u), ri, 668), borde = Math.abs(x - 160 + (y - 117) * 0.2) > 10.5 + (y - 117) * 0.62;
        if (y === LOS[ri] || fu < 0.07 + (y - 117) * 0.0006 || (borde && h(x, y, 669) < 0.5)) c = (y === LOS[ri] && a_umbralG(x, y) < 0.5) || fu < 0.04 ? GC.tiD : GC.tiS;
        else { c = nl < 0.3 ? hex('#9a8670') : nl < 0.75 ? hex('#ae9a7e') : hex('#c2ae90'); if (y === LOS[ri] + 1 || fu < 0.13) c = a_mezG(c, C.blanco, 0.2); if (h(x, y, 666) < 0.06) c = a_mezG(c, C.k, 0.2); if (fu > 0.9) c = a_mezG(c, C.k, 0.15); }
      }
      if (enSombra && x > sx0 && x < sx1 && a_umbralG(x, y) < 0.85 - (y - 117) * 0.05) c = a_mezG(c, GC.baSS, 0.4);
      B[f + x] = c;
    } }
  for (let k = 0; k < 18; k++) { const x = Math.round(h(k, 1, 665) * 319), y = 124 + Math.round(h(k, 2, 665) ** 0.8 * 50); if (x > 70 && x < 210 && y > 134) continue; disco(x, y, 1.5 + h(k, 3, 665) * 1.5, GC.pie); pset(x - 1, y - 1, GC.pieL); pset(x + 1, y + 1, GC.tiD); }
  for (let k = 0; k < 22; k++) { const x = Math.round(h(k, 4, 665) * 319), y = 119 + Math.round(h(k, 5, 665) * 58); if (x > 60 && x < 214) continue; for (let i = -2; i <= 2; i++) { linea(x + i, y, x + i + (i > 0 ? 1 : i < 0 ? -1 : 0), y - 3 + Math.abs(i), i < 0 ? GC.hierL : GC.hier); } }
  // las huellas del patio: pisadas de pies descalzos y de cascos que van y vienen de la puerta, roderas de la mula
  for (let k = 0; k < 46; k++) { const v = h(k, 1, 740), y = 126 + Math.round(v * 50), lado = k % 2 ? 1 : -1, x = Math.round(160 - (y - 117) * 0.2 + lado * (16 + (y - 117) * 0.66 + h(k, 2, 740) * 26));
    if (x < 52 || x > 226) continue; pset(x, y, GC.tiD); pset(x + 1, y, GC.tiS); if (k % 3 === 0) { pset(x + 2, y + 1, GC.tiD); pset(x + 3, y + 1, GC.tiS); } else pset(x, y - 1, GC.tiS); }
  // paja suelta y ramitas
  for (let k = 0; k < 40; k++) { const x = Math.round(h(k, 3, 741) * 300 + 10), y = 128 + Math.round(h(k, 4, 741) * 48); if (Math.abs(x - 160 + (y - 117) * 0.2) < 14 + (y - 117) * 0.62) continue; const d = h(k, 5, 741) < 0.5 ? 1 : -1;
    for (let i = 0; i < 3 + (k % 3); i++) pset(x + i, y - Math.round(i * 0.4 * d), k % 4 === 0 ? GC.trS : k % 2 ? GC.pajaL : GC.paja); }
  // el ABREVADERO de piedra (x 66–104, y 128–138) con su agua y el musgo del borde
  { rect(66, 129, 104, 138, C.k); for (let y = 130; y <= 137; y++) for (let x = 67; x <= 103; x++) pset(x, y, a_basaltoG(x, y + 3, x < 72 ? 2 : x > 99 ? 0 : 1, 6));
    rect(67, 129, 103, 129, GC.baLL); rect(70, 130, 100, 132, hex('#6c98c0')); rect(70, 130, 100, 130, hex('#3e5e7a')); for (let x = 71; x < 100; x += 4) pset(x, 131, hex('#92b4de'));
    for (let x = 67; x <= 103; x += 2) if (h(x, 1, 742) < 0.5) pset(x, 133 + (x & 1), GC.hoS);
    for (let y = 139; y <= 141; y++) for (let x = 64; x <= 108; x++) if (a_umbralG(x, y) < 0.6 - (y - 139) * 0.15) a_tinteG(R, x, y, GC.tiD, 0.5);
    for (let x = 60; x <= 112; x++) for (let y = 139; y <= 144; y++) if (Math.hypot((x - 86) / 24, (y - 141) / 3) < 1 && a_umbralG(x, y) < 0.25) pset(x, y, GC.tiD); }   // la tierra mojada
  // la sombra moteada del sicómoro en el patio (hacia la derecha)
  for (let y = 146; y <= 160; y++) for (let x = 6; x <= 120; x++) { const e = ((x - 64) / 58) ** 2 + ((y - 153) / 7) ** 2; if (e < 1 && h(x >> 2, y >> 1, 667) > 0.22) a_tinteG(R, x, y, GC.tiD, 0.45); }
}
// el sicómoro: tronco ancho con raíces de contrafuerte, ramas y la copa de bolas en cuatro tonos (luz a la izquierda),
// que se mece; motas de sol que parpadean entre las hojas y hojas que caen girando
function a_sicomoroG(R, x, s, t) {
  const { poligono, linea, disco, pset } = R;
  poligono([[x - 14, s + 1], [x + 14, s + 1], [x + 6, s - 8], [x + 5, s - 46], [x - 5, s - 46], [x - 6, s - 8]], (xx, yy) => { const u = xx - x; return u < -3 ? GC.trL : u > 3 ? GC.trS : (xx + (yy >> 2)) % 5 === 0 ? GC.trS : GC.tr; });
  for (let i = -5; i <= 5; i += 2) linea(x + i, s - 44, x + i + (i > 0 ? 1 : -1), s - 4, (i < 0) ? GC.tr : GC.trS);
  linea(x - 4, s - 42, x - 20, s - 64, GC.tr); linea(x - 3, s - 42, x - 19, s - 64, GC.trL); linea(x + 4, s - 42, x + 22, s - 62, GC.trS); linea(x + 3, s - 42, x + 21, s - 62, GC.tr); linea(x, s - 46, x + 2, s - 80, GC.tr);
  const m = Math.sin(t * 1.1) * 1.3, Bo = [[-20, -60, 15], [2, -72, 17], [22, -62, 15], [-8, -50, 13], [18, -48, 12], [-26, -44, 10], [34, -50, 9], [6, -90, 11], [-14, -82, 12], [24, -80, 11], [-30, -66, 9]];
  const mv = (i) => Math.round(m * (0.6 + (i % 3) * 0.3));
  // la copa: cada píxel de la caja busca su bola más cercana (con el borde mordido por el ruido, como hojas) y se sombrea
  // por su sitio en la bola (luz arriba a la izquierda) con racimos de hojas de 2 × 2
  const cs = Bo.map(([dx, dy, r], i) => [x + dx + mv(i), s + dy, r]);
  for (let yy = s - 104; yy <= s - 32; yy++) for (let xx = Math.max(0, x - 42); xx <= x + 46; xx++) {
    let best = 9, bi = 0;
    for (let i = 0; i < cs.length; i++) { const d = Math.hypot(xx - cs[i][0], yy - cs[i][1]) / cs[i][2]; if (d < best) { best = d; bi = i; } }
    const n = h(xx >> 1, yy >> 1, 671), lim = 0.84 + n * 0.24; if (best > lim) continue;
    const [cx, cy, r] = cs[bi], l = -(xx - cx) / r * 0.6 - (yy - cy) / r * 0.8 + (n - 0.5) * 0.8 - (best > lim - 0.12 ? 0.35 : 0), racimo = ((xx >> 1) + (yy >> 1) * 3) % 4 === 0 && n > 0.45;
    pset(xx, yy, l > 0.8 ? GC.hoLL : l > 0.25 ? (racimo ? GC.ho : GC.hoL) : l > -0.3 ? (racimo ? GC.hoS : GC.ho) : l > -0.75 ? GC.hoS : GC.hoD);
  }
  for (let k = 0; k < 8; k++) if (Math.sin(t * 2.5 + k * 1.9) > 0.6) pset(Math.round(x - 28 + h(k, 3, 670) * 30), Math.round(s - 86 + h(k, 4, 670) * 40), GC.oroL);
  for (let k = 0; k < 3; k++) { const u = (t * 0.12 + k / 3) % 1, yy = Math.round(s - 40 + u * 46), xx = Math.round(x + 10 + k * 14 + Math.sin(t * 2 + k) * 4 + u * 12); if (yy < s) { pset(xx, yy, k % 2 ? GC.hoL : GC.oro); pset(xx + (Math.sin(t * 6 + k) > 0 ? 1 : -1), yy, GC.hoS); } }
}

// el toldo de los escribas (x 218–302, y 114–150): postes, tela de franjas con faldón que ondea, la sombra, la alfombra,
// tres escribas sentados que copian, pilas de libros, el tintero de cuerno y una bolsa de cuero colgada
function a_toldoG(R, t) {
  const { rect, pset, linea, poligono } = R;
  for (let y = 124; y <= 150; y++) for (let x = 220; x <= 304; x++) if (a_umbralG(x, y) < 0.7) a_tinteG(R, x, y, GC.baSS, 0.32);
  for (const px of [226, 294]) { rect(px, 116, px + 1, 140, GC.madeS); }
  // la alfombra con su cenefa
  rect(226, 140, 298, 150, GC.rojoS); rect(228, 141, 296, 149, GC.rojo);
  for (let x = 228; x <= 296; x++) { if (x % 4 === 0) pset(x, 141, GC.oro); if (x % 4 === 2) pset(x, 149, GC.oro); }
  for (let x = 234; x <= 290; x += 10) { pset(x, 145, GC.azulL); pset(x - 1, 144, GC.oro); pset(x + 1, 146, GC.oro); pset(x + 1, 144, GC.oro); pset(x - 1, 146, GC.oro); }
  // los escribas, sentados con el libro en las rodillas: cabecean, la mano escribe
  for (const [ex, k] of [[240, 0], [262, 1], [284, 2]]) {
    const cab = Math.sin(t * 0.9 + k * 2) > 0.2 ? 1 : 0, mano = Math.round(Math.sin(t * 5 + k) * 1.5), y = 148;
    rect(ex - 5, y - 2, ex + 5, y, GC.shamaS); rect(ex - 4, y - 9, ex + 3, y - 2, GC.shama); rect(ex + 2, y - 9, ex + 3, y - 2, GC.shamaS); rect(ex - 4, y - 3, ex + 3, y - 3, GC.borde);
    rect(ex - 2, y - 13 + cab, ex + 1, y - 10 + cab, GC.piel); pset(ex + 2, y - 11 + cab, GC.piel); rect(ex - 2, y - 14 + cab, ex + 1, y - 13 + cab, GC.shama); pset(ex - 3, y - 13 + cab, GC.shamaS);
    rect(ex + 3, y - 6, ex + 8, y - 4, GC.pergamino); rect(ex + 3, y - 4, ex + 8, y - 4, GC.pergaminoS); pset(ex + 4, y - 6, GC.tintaR); pset(ex + 6, y - 6, GC.tinta); pset(ex + 5, y - 5, GC.tinta);
    pset(ex + 5 + mano, y - 7, GC.piel); linea(ex + 5 + mano, y - 8, ex + 6 + mano, y - 10, GC.madeD);
    pset(ex - 6, y - 1, GC.tapa); pset(ex - 6, y - 2, GC.tapaS); }
  // pilas de libros envueltos en tela y el tintero de cuerno clavado en el suelo
  for (const [bx, n] of [[250, 3], [272, 2]]) for (let i = 0; i < n; i++) { const y = 149 - i * 3, c = [GC.tapa, GC.verde, GC.azul][i]; rect(bx, y - 2, bx + 6, y, c); rect(bx, y, bx + 6, y, GC.pergaminoS); pset(bx + 6, y - 1, GC.pergamino); }
  rect(293, 144, 294, 149, hex('#d8c8a8')); pset(293, 143, C.k); pset(294, 143, C.k);
  // la bolsa de cuero del libro colgada del poste
  { const s = Math.round(Math.sin(t * 1.4) * 0.6); linea(294, 122, 296 + s, 126, GC.cueroS); rect(295 + s, 126, 300 + s, 134, GC.cuero); rect(299 + s, 126, 300 + s, 134, GC.cueroS); rect(295 + s, 126, 300 + s, 127, GC.cueroL); }
  // la tela del toldo: franjas, la caída y el faldón rojo de picos que ondea
  poligono([[218, 116], [302, 116], [306, 124], [214, 124]], (x, y) => { const f = Math.floor((x - 214 + (y - 116) * 0.5) / 7) % 3; const c = f === 1 ? GC.rojo : GC.toldo; return y > 121 ? (c === GC.rojo ? GC.rojoS : GC.toldoS) : c; });
  linea(218, 116, 302, 116, GC.toldoS); linea(218, 115, 302, 115, GC.made);
  for (let x = 214; x <= 306; x++) { const ond = Math.round(Math.sin(t * 4 - x * 0.18) * 1.1), pico = (x % 6) < 3 ? 1 : 0; for (let j = 0; j <= 2 + pico + ond; j++) pset(x, 125 + j, j === 0 ? GC.oro : GC.rojo); pset(x, 126 + 2 + pico + ond, GC.rojoS); }
  for (const px of [214, 306]) { rect(px - 1, 114, px, 150, GC.made); rect(px - 1, 114, px - 1, 150, GC.madeL); rect(px - 2, 150, px + 1, 150, GC.madeD); pset(px - 1, 113, GC.oro); }
}

function a_salaG(R, t, o) {
  const { rect, pset, disco, linea } = R, br = Math.max(0, Math.min(1, o.brilla ?? 0));
  // lo de fuera de la ventana (fijo): cielo, colinas, chozas, la iglesia y una torre del castillo
  R.buf.set(a_capaG(R, 'salaFuera', () => {
    a_cieloG(R, 0, { hor: 86, sol: null, nubes: 0 });
    a_sierraG(R, 80, 12, 104, GC.lej, GC.bruma, 2.4, { filo: GC.lejL, luz: GC.lejL, sombra: GC.lejS });
    const cm = a_sierraG(R, 92, 10, 120, GC.med, GC.bruma, 5.1, { filo: GC.medL, luz: GC.medL, sombra: GC.medS, textura: GC.medS });
    for (let k = 0; k < 10; k++) { const x = 198 + Math.round(h(k, 1, 680) * 48); a_eucaliptoG(R, x, cm[x] + 6, 9 + Math.round(h(k, 2, 680) * 7)); }
    a_tukulG(R, 210, 96, 4); a_tukulG(R, 230, 98, 3); a_iglesiaG(R, 224, 92, 7);
    for (let y = 72; y <= 104; y++) for (let x = 232; x <= 241; x++) pset(x, y, a_basaltoG(x, y, x < 234 ? 2 : x > 239 ? 0 : 1, 8));
    a_cupulaG(R, 236, 70, 5, 5); a_arcoG(R, 235, 80, 3, 6);
    a_sierraG(R, 104, 4, 120, GC.cerca, GC.cercaS, 7.3, { filo: GC.cercaL, luz: GC.cercaL, textura: GC.cercaS });
  }, false));
  // la vida de fuera: nubes que pasan, un milano, humo de las chozas (lo tapa el muro salvo en el hueco)
  for (let k = 0; k < 3; k++) { const x = ((h(k, 1, 681) * 200 + t * (1.2 + k * 0.7)) % 120) + 170; a_nubeG(R, Math.round(x), 50 + k * 9, 14 + k * 4, k + 3); }
  { const a = t * 0.4; a_milanoG(R, 222 + Math.cos(a) * 12, 58 + Math.sin(a) * 4, t, 2); }
  a_humoG(R, 211, 85, t, 8, 4); a_humoG(R, 230, 89, t, 6, 5);
  // la sala (fija, con el hueco de la ventana vacío)
  a_pegarG(R, a_capaG(R, 'sala', () => a_salaFijaG(R)));
  // las motas de polvo que flotan en el haz de luz
  for (let k = 0; k < 26; k++) { const u = (h(k, 1, 690) + t * (0.012 + h(k, 2, 690) * 0.02)) % 1, y = Math.round(44 + u * 120), w = Math.round(lerp(203, 140, u) + h(k, 3, 690) * lerp(36, 46, u) + Math.sin(t * 0.8 + k) * 2);
    if (Math.sin(t * 2 + k * 1.3) > -0.3) pset(w, y, k % 3 ? GC.calido : GC.pergaminoL); }
  // la lámpara de bronce colgada, con tres llamas que tiemblan y su halo
  { const lx = 100, ly = 52, sw = Math.round(Math.sin(t * 0.9) * 0.6);
    linea(lx, 14, lx + sw, ly - 6, GC.hierroL); for (let y = 16; y < ly - 6; y += 3) pset(lx + Math.round(sw * (y - 14) / (ly - 20)), y, GC.hierro);
    for (let y = ly - 26; y <= ly + 22; y++) for (let x = lx - 24; x <= lx + 24; x++) { const d = Math.hypot(x - lx, (y - ly) * 1.1); if (d > 6 && d < 24 && a_umbralG(x, y) < (1 - d / 24) * 0.9 * (0.85 + Math.sin(t * 9) * 0.08)) a_tinteG(R, x, y, GC.calido, 0.22); }
    rect(lx - 8 + sw, ly - 2, lx + 8 + sw, ly, GC.bronce); rect(lx - 6 + sw, ly + 1, lx + 6 + sw, ly + 2, GC.bronceS); rect(lx - 3 + sw, ly + 3, lx + 3 + sw, ly + 3, GC.bronceS); pset(lx + sw, ly + 4, GC.bronceS);
    rect(lx - 8 + sw, ly - 2, lx - 2 + sw, ly - 2, GC.bronceL); linea(lx - 8 + sw, ly - 3, lx + sw, ly - 6, GC.hierro); linea(lx + 8 + sw, ly - 3, lx + sw, ly - 6, GC.hierro);
    for (const fx of [-8, 0, 8]) { const tb = Math.sin(t * 11 + fx) > 0.3 ? 1 : 0, x = lx + fx + sw; pset(x, ly - 3, GC.llama); pset(x, ly - 4 - tb, GC.llama); pset(x, ly - 5 - tb, GC.llamaL); pset(x + (Math.sin(t * 7 + fx) > 0 ? 1 : -1), ly - 6 - tb, GC.llama); } }
  // la vela de la hornacina (la llama tiembla) y el hilo de humo del incensario, que sube ondulando
  { const tb = Math.sin(t * 13) > 0.2 ? 1 : 0, fx = 104 + (Math.sin(t * 5.3) > 0.5 ? 1 : 0); pset(104, 98, C.k); pset(fx, 97 - tb, GC.llama); pset(104, 96 - tb, GC.llamaL); pset(fx, 95 - tb, GC.llama);
    for (let y = 92; y <= 101; y++) for (let x = 100; x <= 108; x++) if (Math.hypot(x - 104, y - 96) < 5 && a_umbralG(x, y) < 0.3) a_tinteG(R, x, y, GC.calido, 0.3);
    for (let i = 0; i < 22; i++) { const u = (i / 22 + t * 0.08) % 1, y = Math.round(97 - u * 30), x = Math.round(93 + Math.sin(u * 9 - t * 1.4) * (1 + u * 4) + u * 3); if (u < 0.95 && (i + Math.floor(t * 3)) % 4) pset(x, y, u < 0.5 ? GC.humo : GC.humoS); } }
  // el ratón que asoma por su agujero de vez en cuando, mira y se esconde
  { const c = t % 6, f = c < 0.6 ? c / 0.6 : c < 2.6 ? 1 : c < 3.2 ? 1 - (c - 2.6) / 0.6 : 0;
    if (f > 0) { const x = 238 + Math.round(f * 5), mira = Math.sin(t * 3) > 0 ? 0 : 1; rect(x - 3, 123, x, 126, hex('#6a6060')); pset(x + 1, 125 - mira, hex('#6a6060')); pset(x, 124 - mira, hex('#8a8080')); pset(x - 1, 122, hex('#b09090')); pset(x, 124, C.k); pset(x + 1, 126, hex('#c09090')); rect(238, 121, 238, 126, C.k); } }
  // el tapiz: los flecos de abajo se mecen
  for (let x = 121; x <= 159; x += 2) { const s = Math.round(Math.sin(t * 1.5 + x * 0.3) * 0.7); linea(x, 91, x + s, 94, GC.oroS); pset(x + s, 95, GC.oro); }
  // el escriba que copia sentado tras su mesita baja (asoma de la cintura arriba) y su pluma
  if (o.escriba !== false) {
    R.actor(ELENCO_CHIBI.escribaEtEN, 48, 146, t, { dir: 1, quieto: true });
    a_mesitaG(R, t);
  }
  // el códice y su brillo (o.brilla)
  if (br > 0) a_brilloCodiceG(R, t, br);
  return { codice: [168, 126] };
}
// la mesita baja del escriba con el libro abierto, el tintero de cuerno y la pluma que escribe
function a_mesitaG(R, t) {
  const { rect, pset, linea } = R;
  rect(40, 140, 82, 142, GC.madeL); rect(40, 143, 82, 144, GC.madeS); rect(42, 145, 44, 150, GC.madeS); rect(78, 145, 80, 150, GC.madeS); rect(43, 145, 43, 150, GC.made); rect(40, 140, 82, 140, a_mezG(GC.madeL, C.blanco, 0.25));
  rect(52, 136, 70, 139, GC.pergamino); rect(52, 139, 70, 139, GC.pergaminoS); rect(61, 136, 61, 139, GC.pergaminoS);
  for (let j = 0; j < 2; j++) for (let i = 0; i < 7; i++) { if (h(i, j, 695) < 0.2) continue; pset(53 + i + (i > 3 ? 5 : 0), 137 + j, j === 0 && i < 2 ? GC.tintaR : GC.tinta); }
  rect(74, 134, 76, 139, hex('#d8c8a8')); rect(74, 134, 76, 134, C.k); pset(76, 136, hex('#b0a080'));
  const u = (t * 0.6) % 1, px = Math.round(54 + u * 14), py = 136 - (Math.floor(t * 6) % 2);
  rect(px - 1, py - 1, px + 1, py, GC.piel); linea(px, py - 1, px + 3, py - 6, GC.madeD); pset(px + 3, py - 7, GC.shama);
}

// lo fijo de la sala: techo de vigas, muro de basalto con restos de encalado y la luz de la ventana, la ventana con su
// derrame y contraventanas, el tapiz, el paño rojo, las bolsas de cuero colgadas, el baúl con libros, el suelo de losas con
// la alfombra, el atril con el códice y el haz de luz
function a_salaFijaG(R) {
  const { rect, pset, disco, linea, poligono } = R, B = R.buf;
  // el muro (y 14–128): sillares grandes; la luz de la ventana y la penumbra de las esquinas
  for (let y = 14; y < 128; y++) for (let x = 0; x < 320; x++) {
    const fila = Math.floor(y / 7), w = 10 + Math.floor(h(fila, 1, 700) * 7), dx = Math.floor(h(fila, 0, 700) * 13), xb = x + dx, bx = Math.floor(xb / w);
    const L = Math.max(0, 1 - Math.hypot((x - 221) / 1.1, (y - 72) * 1.3) / 175) * 2.2 + Math.max(0, 1 - Math.hypot(x - 100, y - 54) / 70) * 0.8, q = Math.min(3, Math.floor(L + a_umbralG(x, y)));
    let c;
    if (y % 7 === 6 || xb % w === 0) c = q >= 2 ? GC.inArg : GC.inArgS;
    else { const v = h(bx, fila, 701), T = [GC.inSS, GC.inS, GC.inA, GC.inL, GC.inLL]; c = T[Math.min(4, q + (v < 0.25 ? 0 : v < 0.85 ? 1 : 2) - (q === 0 ? 0 : 1))];
      if (y % 7 === 0 && q > 0) c = T[Math.min(4, q + 1)]; else if (y % 7 === 5 || (xb + 1) % w === 0) c = T[Math.max(0, q - 1)];   // el canto de luz arriba y la sombra abajo y a la derecha de cada sillar
      if ((xb - 1) % w === 0 && q > 0) c = T[Math.min(4, q + 1)]; if (h(x, y, 702) < 0.04) c = GC.inSS; if (h(bx, fila, 709) < 0.12 && h(x >> 1, y >> 1, 711) < 0.4) c = T[Math.max(0, q - 1)];   // desconchones
      if (L > 1.3 && a_umbralG(x, y) < (L - 1.3) * 0.6) c = a_mezG(c, GC.calido, 0.22);
      if (h(x >> 3, y >> 2, 703) > 0.86 && h(x, y, 704) < 0.7) c = q >= 2 ? GC.enc : GC.encS; }   // restos del encalado
    B[y * 320 + x] = c;
  }
  // el zócalo encalado (y 112–126): cal gastada con manchas de humedad y roces, una franja de ocre rojo arriba y la
  // sombra en el pie; más claro cerca de la ventana
  for (let y = 112; y < 127; y++) for (let x = 0; x < 320; x++) {
    const L = Math.max(0, 1 - Math.hypot((x - 221) / 1.3, (y - 72) * 1.1) / 190) * 1.8 + 0.35, q = L + a_umbralG(x, y) * 0.9 + (h(x >> 2, y >> 1, 730) - 0.5) * 0.5;
    let c = q > 1.6 ? GC.argL : q > 1.05 ? GC.arg : q > 0.6 ? GC.argS : GC.inArgS;
    if (y === 112) c = GC.inSS; else if (y === 113) c = q > 1 ? GC.rojoL : GC.rojo; else if (y === 114) c = GC.rojoS; else if (y === 115) c = a_mezG(c, C.k, 0.2);
    else if (y >= 124) c = a_mezG(c, C.k, y === 126 ? 0.55 : 0.35);
    else { if (h(x >> 3, (y >> 2) + 9, 731) > 0.8 && h(x, y, 732) < 0.6) c = a_mezG(c, GC.inS, 0.35);   // desconchones
      if (h(x >> 4, 1, 733) > 0.7 && y > 117 && a_umbralG(x, y) < (y - 117) / 9) c = a_mezG(c, GC.cueroS, 0.25);   // la humedad que sube
      if (h(x, y, 734) < 0.03) c = GC.inArgS; }
    B[y * 320 + x] = c; }
  // el techo de vigas (y 0–14), oscuro y tranquilo
  for (let y = 0; y < 14; y++) for (let x = 0; x < 320; x++) { const viga = y >= 9; let c = viga ? (y === 9 ? GC.vigaL : y === 13 ? GC.vigaS : GC.viga) : ((x % 22) < 5 ? (y === 8 ? GC.vigaS : GC.viga) : (x + y * 3) % 9 === 0 ? GC.vigaS : GC.inSS);
    if (viga && h(x >> 3, y, 705) < 0.25) c = GC.vigaS; B[y * 320 + x] = c; }
  // el suelo de losas en perspectiva (y 128–180)
  const filas = [128, 131, 135, 140, 146, 153, 161, 170, 180];
  for (let y = 128; y < 180; y++) { const fi = filas.findIndex((v) => y < v) - 1, junta = filas.includes(y);
    for (let x = 0; x < 320; x++) { const u = (x - 160) / (y - 60) * 6 + (fi % 2) * 0.5, ju = ((u % 1) + 1) % 1 < 0.08, n = h(Math.floor(u), fi, 706);
      let c = junta || ju ? GC.losaJ : n < 0.3 ? GC.losaS : n > 0.8 ? GC.losaL : GC.losa; if (!junta && !ju && h(x, y, 707) < 0.05) c = GC.losaS;
      const L = Math.max(0, 1 - Math.hypot(x - 160, (y - 150) * 2) / 190); if (a_umbralG(x, y) > L + 0.25) c = a_mezG(c, GC.inSS, 0.4);
      B[y * 320 + x] = c; } }
  rect(0, 126, 319, 127, GC.inArgS); rect(0, 128, 319, 128, GC.losaJ);
  // la gran alfombra roja en perspectiva, con cenefa, medallones y flecos
  poligono([[96, 134], [236, 134], [276, 176], [56, 176]], (x, y) => { const b = y < 137 || y > 172 || x < 96 - (y - 134) * 0.95 + 4 || x > 236 + (y - 134) * 0.95 - 4;
    if (b) return ((x >> 1) + (y >> 1)) % 3 === 0 ? GC.oro : GC.azul;
    const k = 1 + (y - 134) / 42, mx = (((x - 166) / k) % 30 + 45) % 30 - 15, md = Math.abs(mx) + Math.abs(y - 155) * 1.4; if (md < 9) return md < 3 ? GC.azul : md < 5 ? GC.oro : md < 7 ? GC.rojoS : GC.oroS;
    return h(x >> 1, y >> 1, 708) < 0.1 ? GC.rojoS : (x + y) % 6 === 0 ? GC.rojoL : GC.rojo; });
  // la hierba fresca esparcida por las losas (fuera de la alfombra), briznas verdes y amarillas, y alguna hoja de eucalipto
  for (let k = 0; k < 140; k++) { const y = 131 + Math.round(h(k, 1, 735) * 44), x = Math.round(h(k, 2, 735) * 319), mx = 96 - (y - 134) * 0.95, Mx = 236 + (y - 134) * 0.95;
    if (x > mx - 3 && x < Mx + 3 && y > 132) continue; if (x > 250 && y < 152) continue; const l = 2 + Math.round(h(k, 3, 735) * 3), d = h(k, 4, 735) < 0.5 ? 1 : -1, c = h(k, 5, 735) < 0.6 ? GC.hier : h(k, 5, 735) < 0.85 ? GC.hierL : GC.paja;
    for (let i = 0; i < l; i++) pset(x + i * d, y - (i >> 1), c); pset(x + l * d, y + 1, a_mezG(GC.losa, C.k, 0.3)); }
  // la ventana en arco: el derrame (izquierda en luz, derecha en sombra), el alféizar y el hueco (VACÍO: ahí se ve fuera)
  { const cx = 221, r = 19, y0 = 40;
    for (let y = 28; y <= 108; y++) for (let x = 190; x <= 252; x++) { const dy = y - (y0 + r), dE = Math.hypot(x - cx, Math.min(0, dy)) ; if (dE > r + 11 || y > 106) continue;
      const dentro = dy >= 0 ? Math.abs(x - cx) <= r : Math.hypot(x - cx, dy) <= r;
      if (dentro && y >= y0 && y <= 100) { B[y * 320 + x] = a_VACIOG; continue; }
      if (dE > r + 9) { B[y * 320 + x] = GC.inArg; continue; }
      const izq = x < cx; B[y * 320 + x] = y > 100 ? (y === 101 ? GC.argL : GC.enc) : izq ? (h(x, y >> 1, 710) < 0.15 ? GC.enc : a_mezG(GC.enc, GC.calido, 0.25)) : (h(x, y >> 1, 710) < 0.15 ? GC.inS : GC.encS); }
    for (let x = 192; x <= 250; x++) { pset(x, 106, GC.inSS); pset(x, 107, GC.inS); }
    // las contraventanas de madera abiertas, con su talla de rombos
    for (const [x0, x1] of [[178, 189], [253, 264]]) { rect(x0, 34, x1, 104, C.k); for (let y = 35; y <= 103; y++) for (let x = x0 + 1; x <= x1 - 1; x++) { const m = Math.abs(((x - x0) % 10) - 5) + Math.abs(((y - 35) % 10) - 5); pset(x, y, m === 4 ? GC.madeD : x === x0 + 1 ? GC.madeL : x0 > 200 ? GC.madeS : GC.made); } rect(x0, 34, x1, 35, GC.madeL); } }
  // el tapiz etíope (x 120–160, y 20–90): la barra, bandas de colores con rombos y cruces, pliegues en sombra
  { linea(116, 19, 164, 19, GC.madeD); pset(116, 18, GC.oro); pset(164, 18, GC.oro);
    for (let y = 20; y <= 90; y++) for (let x = 120; x <= 160; x++) { const b = Math.floor((y - 20) / 7) % 5, pl = (x - 120) % 8; let c = [GC.rojo, GC.oro, GC.azul, GC.verde, GC.rojoS][b];
      if ((y - 20) % 7 === 0) c = GC.shama; else if (b === 0 || b === 2) { const m = Math.abs(((x - 120) % 8) - 4) + Math.abs(((y - 20) % 7) - 3); if (m === 2) c = b === 0 ? GC.oro : GC.shama; }
      if (x >= 133 && x <= 147 && y >= 46 && y <= 64) { const cx = Math.abs(x - 140), cy = Math.abs(y - 55); c = (cx <= 1 || cy <= 1) && cx + cy < 9 ? GC.oroL : cx + cy === 9 || (cx <= 2 && cy <= 2 && cx + cy === 4) ? GC.oro : GC.rojoS; }
      if (pl === 7) c = a_mezG(c, C.k, 0.35); else if (pl === 0) c = a_mezG(c, C.blanco, 0.15); B[y * 320 + x] = c; } }
  // el paño rojo con la cruz (x 262–300, y 52–110)
  { linea(260, 51, 302, 51, GC.madeD);
    for (let y = 52; y <= 110; y++) for (let x = 262; x <= 300; x++) { const pl = (x - 262) % 9; let c = y > 104 ? (x % 2 ? GC.oro : GC.rojo) : GC.rojo; const cx = Math.abs(x - 281), cy = Math.abs(y - 78);
      if ((cx <= 1 && cy <= 14) || (cy <= 1 && cx <= 10)) c = GC.oro; if ((cx === 3 || cx === 2) && (cy === 3 || cy === 2)) c = GC.oroS; if (y === 56 || y === 100) c = GC.oroS;
      if (pl === 8) c = a_mezG(c, C.k, 0.4); else if (pl < 2) c = a_mezG(c, C.blanco, 0.1); B[y * 320 + x] = c; } }
  // las bolsas de cuero de los manuscritos colgadas de clavijas (x 14–84, y 46–86)
  for (const [bx, by, w, hh, k] of [[16, 50, 12, 18, 0], [34, 46, 14, 22, 1], [54, 52, 11, 16, 2], [70, 48, 13, 20, 3]]) {
    rect(bx + Math.round(w / 2) - 1, by - 6, bx + Math.round(w / 2) + 1, by - 5, GC.madeD); linea(bx + 2, by, bx + Math.round(w / 2), by - 5, GC.cueroS); linea(bx + w - 2, by, bx + Math.round(w / 2), by - 5, GC.cueroS);
    rect(bx, by, bx + w, by + hh, C.k); rect(bx + 1, by + 1, bx + w - 1, by + hh - 1, GC.cuero); rect(bx + w - 3, by + 1, bx + w - 1, by + hh - 1, GC.cueroS); rect(bx + 1, by + 1, bx + 2, by + hh - 1, GC.cueroL);
    rect(bx + 1, by + 4, bx + w - 1, by + 5, GC.cueroS); for (let x = bx + 2; x < bx + w - 1; x += 3) pset(x, by + 10 + (k % 2), GC.oroS); rect(bx + 2, by + hh - 1, bx + w - 2, by + hh, GC.cueroS);
    for (let y = by + hh + 1; y < by + hh + 6; y++) if (y % 2) for (let i = 0; i < 3; i++) R.pset(bx + 2 + i * 3, y, GC.cueroS);
    for (let y = by + hh + 2; y < by + hh + 10; y++) for (let x = bx + 2; x < bx + w + 2; x++) if (a_umbralG(x, y) < 0.4) a_tinteG(R, x, y, C.k, 0.25); }
  // la HORNACINA bajo la lámpara (x 88–112, y 70–106): arco de piedra clara, el fondo en penumbra, el ICONO en díptico
  // (la Virgen con el Niño y un santo a caballo, a la manera etíope: fondos rojo y amarillo, mantos azules, halos de oro),
  // el repecho de la vela y del incensario (las llamas y el humo, en a_salaG)
  { const x0 = 88, x1 = 112, cx = 100, yA = 82, y1 = 104;
    for (let y = 68; y <= y1 + 2; y++) for (let x = x0 - 3; x <= x1 + 3; x++) { const dy = y - yA, rr = Math.hypot(x - cx, Math.min(0, dy)), dentro = dy >= 0 ? x >= x0 && x <= x1 : rr <= 12;
      const marco = dy >= 0 ? (x >= x0 - 3 && x <= x1 + 3) : rr <= 15; if (!marco) continue;
      if (y > y1) { B[y * 320 + x] = y === y1 + 1 ? GC.argL : GC.argS; continue; }
      if (!dentro) { B[y * 320 + x] = (dy < 0 && Math.round(Math.atan2(dy, x - cx) * 4) % 2 === 0) || (dy >= 0 && (y - yA) % 7 === 6) ? GC.argS : x < cx ? GC.argL : GC.arg; continue; }
      const prof = Math.min(1, (x - x0) / 6) ; B[y * 320 + x] = a_umbralG(x, y) < prof * 0.6 ? GC.inS : GC.inSS; }
    // el díptico: marco de madera dorada y las dos tablas
    rect(91, 80, 109, 98, C.k); rect(92, 81, 108, 97, GC.oroS); rect(92, 81, 108, 81, GC.oroL); rect(100, 81, 100, 97, GC.madeD);
    for (const [px, fondo] of [[93, GC.rojo], [101, hex('#d8b040')]]) { rect(px, 82, px + 6, 96, fondo); rect(px, 82, px + 6, 83, a_mezG(fondo, C.k, 0.2)); }
    // la Virgen con el Niño (izquierda): halo, cara, manto azul que la envuelve, el Niño en el brazo
    disco(96, 86, 2, GC.oroL); rect(95, 85, 97, 87, GC.piel); pset(95, 86, C.k); pset(97, 86, C.k); rect(94, 88, 98, 96, GC.azul); rect(94, 88, 94, 96, GC.azulL); rect(95, 92, 97, 93, hex('#e8e0cc')); pset(96, 91, GC.piel); pset(97, 90, GC.oroL);
    // el santo a caballo (derecha): el caballo blanco, el jinete de rojo con su lanza y su halo
    rect(102, 92, 107, 94, hex('#f0ece0')); pset(107, 91, hex('#f0ece0')); pset(108, 90, hex('#f0ece0')); pset(102, 95, hex('#c8c0b0')); pset(106, 95, hex('#c8c0b0')); pset(103, 95, hex('#c8c0b0')); pset(107, 95, hex('#c8c0b0'));
    rect(104, 88, 105, 91, GC.rojoS); pset(104, 87, GC.piel); disco(104, 86, 1, GC.oroL); pset(104, 86, GC.piel); linea(102, 85, 108, 93, GC.hierro);
    // el repecho: una vela de cera y el incensario de bronce con sus cadenitas recogidas
    rect(103, 99, 105, 103, hex('#f4ecd0')); pset(103, 99, hex('#fffbe8')); rect(105, 100, 105, 103, hex('#c8bc98')); rect(102, 104, 106, 104, GC.bronceS);
    rect(91, 100, 96, 102, GC.bronce); rect(91, 100, 96, 100, GC.bronceL); rect(92, 103, 95, 104, GC.bronceS); pset(93, 99, GC.bronceS); pset(94, 98, GC.bronceS); pset(96, 101, GC.bronceS); }
  // el BÁCULO DE ORACIÓN (makwamiya, con su muleta en T de plata) y el SISTRO colgados a la izquierda (x 2–14)
  { rect(6, 64, 7, 126, GC.madeD); rect(6, 64, 6, 126, GC.madeL); for (let y = 70; y < 126; y += 9) pset(7, y, GC.madeS);
    rect(1, 61, 12, 63, C.k); rect(2, 61, 11, 62, hex('#c8c8d0')); rect(2, 61, 11, 61, hex('#f0f0f4')); pset(1, 60, hex('#c8c8d0')); pset(12, 60, hex('#c8c8d0')); rect(5, 64, 8, 65, hex('#a0a0ac'));
    pset(12, 44, GC.madeD); linea(12, 45, 10, 49, GC.bronceS); linea(12, 45, 14, 49, GC.bronceS);
    for (let y = 49; y <= 58; y++) { pset(9, y, GC.bronceL); pset(15, y, GC.bronce); } linea(9, 49, 12, 47, GC.bronceL); linea(15, 49, 12, 47, GC.bronce); rect(11, 59, 13, 66, GC.madeS); rect(11, 59, 11, 66, GC.madeL);
    for (const y of [51, 54, 57]) { linea(9, y, 15, y, GC.hierroL); pset(11, y, GC.bronceL); pset(13, y, GC.bronceL); } }
  // el agujero del ratón en el zócalo (x 238–244, y 120–126)
  { rect(238, 121, 244, 126, C.k); rect(239, 120, 243, 120, C.k); rect(237, 121, 237, 126, GC.argS); rect(239, 119, 243, 119, GC.argS); }
  // el baúl de madera con flejes de hierro y los libros envueltos en tela encima (x 252–306, y 118–150)
  { rect(252, 128, 306, 150, C.k); rect(253, 129, 305, 149, GC.made); rect(253, 129, 305, 131, GC.madeL); rect(300, 129, 305, 149, GC.madeS); for (let y = 135; y < 149; y += 5) rect(253, y, 305, y, GC.madeS);
    for (const x of [258, 279, 298]) { rect(x, 129, x + 2, 149, GC.hierro); pset(x, 130, GC.hierroL); pset(x + 1, 140, GC.hierroL); } rect(276, 136, 282, 141, GC.hierro); pset(279, 138, GC.oro);
    for (let y = 151; y <= 154; y++) for (let x = 256; x <= 312; x++) if (a_umbralG(x, y) < 0.6) a_tinteG(R, x, y, C.k, 0.35);
    for (const [x0, y0, w, c, cS] of [[256, 122, 16, GC.verde, hex('#1e4a28')], [274, 120, 14, GC.azul, hex('#1c3466')], [289, 123, 14, GC.oro, GC.oroS], [260, 116, 12, GC.rojo, GC.rojoS]]) {
      rect(x0, y0, x0 + w, y0 + 6, C.k); rect(x0 + 1, y0 + 1, x0 + w - 1, y0 + 5, c); rect(x0 + 1, y0 + 4, x0 + w - 1, y0 + 5, cS); rect(x0 + 1, y0 + 1, x0 + w - 1, y0 + 1, a_mezG(c, C.blanco, 0.3));
      pset(x0 + w, y0 + 3, GC.shama); pset(x0 + w + 1, y0 + 4, GC.shama); linea(x0 + Math.round(w / 2), y0 + 1, x0 + Math.round(w / 2), y0 + 5, GC.cuerdaS); } }
  // el atril de madera (x 146–190): pie en cruz, fuste torneado y el tablero inclinado con el códice abierto
  { rect(154, 147, 182, 150, C.k); rect(155, 147, 181, 149, GC.madeS); rect(155, 147, 181, 147, GC.madeL);
    rect(165, 136, 171, 147, C.k); rect(166, 136, 170, 147, GC.made); rect(166, 136, 167, 147, GC.madeL); rect(170, 136, 170, 147, GC.madeD); for (const y of [141]) { rect(164, y, 172, y + 1, GC.madeS); rect(164, y, 168, y, GC.madeL); }
    for (let y = 151; y <= 154; y++) for (let x = 158; x <= 196; x++) if (a_umbralG(x, y) < 0.55) a_tinteG(R, x, y, C.k, 0.3);
    poligono([[146, 115], [190, 115], [193, 137], [143, 137]], (x, y) => y > 134 ? GC.madeD : x < 150 ? GC.madeL : GC.made); linea(143, 137, 193, 137, C.k); linea(146, 115, 190, 115, GC.madeD);
    a_codiceG(R, 168, 126); }
  // el haz de la tarde que entra por la ventana hacia abajo a la izquierda: el aire más claro y la mancha en el suelo
  poligono([[203, 42], [240, 50], [188, 168], [128, 168]], (x, y) => { const c = B[y * 320 + x]; if (c === a_VACIOG) return c; return ((x + y) & 1) === 0 ? a_mezG(c, GC.calido, 0.14) : c; });
  poligono([[130, 146], [184, 146], [196, 172], [116, 174]], (x, y) => { const c = B[y * 320 + x]; return a_umbralG(x, y) < 0.7 ? a_mezG(c, GC.calido, 0.3) : a_mezG(c, GC.calido, 0.12); });
}
// el códice etíope abierto (centro x, y; 36 × 18): tapas de cuero, páginas de pergamino curvadas hacia el lomo, a dos
// columnas por página, la cabecera de lacería en rojo, azul y oro, y renglones de trazos negros con alguno rojo (no se leen)
function a_codiceG(R, x, y, oro = 0) {
  const { rect, pset } = R, x0 = x - 18, x1 = x + 18, y0 = y - 9, y1 = y + 9;
  rect(x0 - 1, y0, x1 + 1, y1 + 2, GC.tapaS); rect(x0 - 1, y1 + 1, x1 + 1, y1 + 2, GC.tapa);
  for (let yy = y0; yy <= y1; yy++) for (let xx = x0; xx <= x1; xx++) { const u = Math.abs(xx - x) / 18, borde = xx === x0 || xx === x1 || yy === y1;
    let c = borde ? GC.pergaminoS : u < 0.08 ? GC.pergaminoS : u < 0.2 ? GC.pergamino : u > 0.9 ? GC.pergamino : GC.pergaminoL; if (h(xx, yy, 720) < 0.03 && !borde) c = GC.pergaminoS; pset(xx, yy - (u > 0.1 && u < 0.6 ? 1 : 0), c); }
  pset(x, y0 - 1, GC.tapaS); rect(x, y0, x, y1, GC.pergaminoS);
  // la cabecera de lacería (harag) de la página izquierda
  for (let xx = x0 + 2; xx <= x - 3; xx++) { pset(xx, y0 + 1, (xx % 3 === 0) ? GC.azul : GC.tintaR); pset(xx, y0 + 2, (xx % 2) ? GC.oro : GC.tintaR); pset(xx, y0 + 3, (xx % 3 === 1) ? GC.azul : GC.tintaR); }
  // los renglones: dos columnas por página, trazos que no se leen; los dos primeros y alguna palabra, en rojo
  for (const [px, pr] of [[x0 + 2, true], [x + 3, false]]) for (const cx of [px, px + 8]) for (let r = 0; r < (pr ? 6 : 8); r++) { const yy = y0 + (pr ? 6 : 2) + r * 2 - (Math.abs(cx + 3 - x) < 11 ? 1 : 0);
    let xx = cx; while (xx < cx + 6) { const L = 1 + Math.floor(h(xx, r * 7 + cx, 721) * 3); const roja = (!pr && r < 2) || h(xx, r + cx, 722) < 0.12; for (let i = 0; i < L && xx + i < cx + 6; i++) pset(xx + i, yy, oro > 0 && a_umbralG(xx + i, yy) < oro ? GC.oro : roja ? GC.tintaR : GC.tinta); xx += L + 1; } }
  rect(x - 1, y1 + 1, x + 1, y1 + 4, GC.tintaR); pset(x, y1 + 5, GC.tintaR);   // la cinta del registro
}

// el brillo del códice (o.brilla, f 0–1): halo cálido tramado, rayos que giran despacio, chispas y los renglones en oro
function a_brilloCodiceG(R, t, f) {
  const { pset, linea } = R, cx = 168, cy = 124, rad = 18 + f * 26;
  for (let y = Math.round(cy - rad); y <= cy + rad; y++) for (let x = Math.round(cx - rad * 1.3); x <= cx + rad * 1.3; x++) { const d = Math.hypot((x - cx) / 1.3, y - cy) / rad; if (d < 1 && a_umbralG(x, y) < (1 - d) * f * 1.1) a_tinteG(R, x, y, GC.oroL, 0.35 + 0.25 * f); }
  for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2 + t * 0.35, l = (16 + 10 * Math.sin(t * 2 + k)) * f + 10; linea(Math.round(cx + Math.cos(a) * 22), Math.round(cy + Math.sin(a) * 12), Math.round(cx + Math.cos(a) * (22 + l)), Math.round(cy + Math.sin(a) * (12 + l * 0.6)), (x, y, i) => (i % 2 === 0 ? GC.oroL : null)); }
  a_codiceG(R, 168, 126, f);
  for (let k = 0; k < 10; k++) { const u = (t * 0.5 + k / 10) % 1, a = h(k, 1, 725) * 6.28, x = Math.round(cx + Math.cos(a) * (14 + u * 30)), y = Math.round(cy + Math.sin(a) * (8 + u * 16) - u * 10); if (u < 0.85) { pset(x, y, GC.oroL); if (u < 0.4) { pset(x - 1, y, GC.oro); pset(x + 1, y, GC.oro); pset(x, y - 1, GC.oro); pset(x, y + 1, GC.oro); } } }
}

function a_puertoG(R, t, o) {
  const { rect, pset, disco, linea } = R, z = Math.max(0, Math.min(1, o.zarpa ?? 0));
  a_cieloG(R, t, { hor: 86, nubeY: 50 });
  // gaviotas que planean lejos
  for (let k = 0; k < 3; k++) { const x = ((t * (9 + k * 3) + k * 110) % 380) - 30, y = 44 + k * 9 + Math.sin(t * 1.5 + k) * 3, b = Math.round(Math.sin(t * 5 + k * 2)); pset(Math.round(x), Math.round(y), C.blanco); pset(Math.round(x) - 1, Math.round(y) - b, C.blanco); pset(Math.round(x) + 1, Math.round(y) - b, C.blanco); pset(Math.round(x) - 2, Math.round(y) - b, GC.calS); pset(Math.round(x) + 2, Math.round(y) - b, GC.calS); }
  // el mar (y 86–138): bandas que se oscurecen hacia el muelle, oleaje que corre, destellos del sol
  { const B = R.buf;
    for (let y = 86; y < 140; y++) { const prof = (y - 86) / 52, f = y * 320, fr = 0.12 + prof * 0.25, sp = 1.2 + prof * 2.4;
      for (let x = 0; x < 320; x++) { const w = Math.sin(x * fr + t * sp + Math.sin(y * 1.7) * 3) + Math.sin(x * fr * 0.37 - t * sp * 0.6 + y), base = prof < 0.08 ? GC.mar4 : prof < 0.22 ? GC.mar3 : prof < 0.45 ? GC.mar2 : prof < 0.75 ? GC.mar1 : GC.mar0;
        let c = base; if (w > 1.45) c = prof < 0.3 ? GC.esp : GC.mar3; else if (w > 1.1) c = prof < 0.45 ? GC.mar4 : GC.mar2; else if (w < -1.4) c = prof < 0.45 ? GC.mar1 : GC.mar0;
        if (x < 120 && y < 100 && Math.abs(x - 60 + (y - 86) * 0.3) < 10 + (y - 86) && h(x, y, Math.floor(t * 5)) < 0.08) c = GC.esp;   // el reguero del sol
        B[f + x] = c; } } }
  // la barca de pesca que cruza a lo lejos
  { const u = (t * 0.03) % 1, x = Math.round(lerp(-20, 340, u)), y = 108, rem = Math.sin(t * 4) > 0 ? 1 : -1;
    rect(x - 7, y - 1, x + 7, y, GC.casco); rect(x - 8, y - 2, x + 8, y - 2, GC.cascoL); rect(x - 5, y + 1, x + 5, y + 1, a_mezG(GC.mar1, C.k, 0.3)); a_genteG(R, x, y - 2, t, { dir: 1, alto: 7, ropa: GC.shama, tocado: GC.shama }); linea(x + 2, y - 5, x + 6 + rem, y + 1, GC.madeL); }
  // el barco (se aleja y despliega las velas con o.zarpa)
  a_barcoG(R, lerp(250, 296, z), lerp(132, 98, z), lerp(1.2, 0.4, z), t, Math.min(1, z * 4), z);
  // lo fijo: montes, la ciudad de coral al otro lado del agua y el muelle (con huecos para el mar y el cielo)
  a_pegarG(R, a_capaG(R, 'puerto', () => a_puertoFijoG(R)));
  a_sombraNubesG(R, t, 141, 180);
  // las salpicaduras de las olas contra el borde del muelle
  for (let k = 0; k < 5; k++) { const ph = (t * 0.7 + k * 0.37) % 1, x = Math.round(h(k, Math.floor(t * 0.7 + k * 0.37), 750) * 300 + 10); if (ph < 0.35 && (x < 186 || x > 214 || z > 0.05)) { const u = ph / 0.35; for (let i = 0; i < 5; i++) { const dx = (i - 2) * (1 + u * 2), dy = -Math.sin(u * Math.PI) * (3 + (2 - Math.abs(i - 2)) * 2); pset(Math.round(x + dx), Math.round(133 + dy), i % 2 ? GC.esp : C.blanco); } } }
  // el cabo de amarre y la plancha (solo con el barco amarrado)
  if (z < 0.05) { const tens = Math.sin(t * 1.3) * 1.2; for (let i = 0; i <= 24; i++) pset(184 + Math.round(i * 0.4), Math.round(128 - i + Math.sin(i / 24 * Math.PI) * (2 + tens)), GC.cuerda);
    for (let i = 0; i <= 22; i++) { const x = 186 + i, y = 140 - Math.round(i * 1.05); pset(x, y, GC.madeL); pset(x, y + 1, GC.made); pset(x, y + 2, GC.madeS); pset(x, y + 3, GC.madeD); if (i % 3 === 0) pset(x, y - 1, GC.madeD); } }
  // los porteadores que llevan fardos por el fondo del muelle; uno descansa sentado sobre una tinaja
  const pasa = (v, fase, x0, x1) => { const L = x1 - x0, u = ((t * v + fase) % (2 * L) + 2 * L) % (2 * L); return u < L ? [x0 + u, 1] : [x1 - (u - L), -1]; };
  { const [x, d] = pasa(9, 40, 0, 190); a_genteG(R, Math.round(x), 142, t, { dir: d, anda: true, carga: 'fardo', alto: 12, ropa: GC.shama, borde: GC.borde }); }
  { const [x, d] = pasa(7, 220, 10, 190); a_genteG(R, Math.round(x), 141, t, { dir: d, anda: true, carga: 'fardo', alto: 11, ropa: hex('#e8dcc4'), tocado: GC.shama }); }
  // la gaviota posada en el noray, que mira a un lado y a otro
  { const gx = 30, gy = 128, m = Math.sin(t * 0.8) > 0 ? 1 : -1; rect(gx - 2, gy - 3, gx + 2, gy, C.blanco); rect(gx - 2, gy - 1, gx + 1, gy - 1, GC.calS); pset(gx - 3 * m, gy - 2, GC.calSS); pset(gx + 2 * m, gy - 4, C.blanco); pset(gx + 3 * m, gy - 4, GC.oro); pset(gx - 1, gy + 1, GC.oro); pset(gx + 1, gy + 1, GC.oro); }
  // las palmeras que se mecen
  a_palmaG(R, 6, 141, 74, t); a_palmaG(R, 128, 104, 40, t + 2, 0.6);
  return { barco: [Math.round(lerp(250, 296, z)), Math.round(lerp(132, 98, z))] };
}

// el barco de vela (x: el centro; ya: la línea de flotación; s: escala; velas 0–1 desplegadas; z: o.zarpa): casco de
// tablazón con la franja clara, castillo de popa a la izquierda con ventanas, roda alta a la derecha, dos palos con vergas
// latinas, jarcia, marineros que faenan, el banderín y su reflejo que tiembla en el agua
function a_barcoG(R, x, ya, s, t, velas, z) {
  const { poligono, linea, pset } = R, bob = Math.sin(t * 1.4) * 0.8 * s, P = ([u, v]) => [x + u * s, ya + v * s + bob];
  // el reflejo
  for (let j = 1; j < 9 * s + 2; j++) { const w = Math.round(48 * s * (1 - j / (12 * s + 3))); for (let i = -w; i <= w; i += 1) if ((i + j + Math.floor(t * 4)) % 3 !== 0) pset(Math.round(x + i + Math.sin(t * 3 + j) * 1.5), Math.round(ya + j + 1), a_mezG(GC.mar0, GC.casco, 0.5)); }
  // el casco
  poligono([P([-50, -26]), P([-36, -26]), P([-34, -14]), P([40, -14]), P([54, -24]), P([50, -6]), P([40, 0]), P([-42, 0]), P([-48, -10])], (xx, yy) => { const v = (yy - ya - bob) / s; return v > -2 ? GC.cascoS : Math.round(v) % 3 === 0 ? GC.cascoS : v < -17 ? GC.cascoL : GC.casco; });
  linea(...P([-48, -12]), ...P([50, -11]), GC.franja); linea(...P([-48, -11]), ...P([50, -10]), GC.franja);
  linea(...P([-50, -27]), ...P([-36, -27]), GC.madeL); linea(...P([-34, -15]), ...P([40, -15]), GC.madeL); linea(...P([40, -15]), ...P([54, -25]), GC.madeL);
  for (const u of [-46, -42]) { const [a, b] = P([u, -21]); R.rect(Math.round(a), Math.round(b), Math.round(a + 2 * s), Math.round(b + 2 * s), GC.oroL); }
  for (let u = -30; u < 38; u += 6) { const [a, b] = P([u, -13]); pset(Math.round(a), Math.round(b), GC.cascoS); }
  // los palos y las vergas latinas (velas 0: aferradas en la verga; 1: desplegadas y llenas de viento)
  for (const [mu, alto, yl] of [[-6, 82, 0], [26, 64, 1]]) {
    linea(...P([mu, -14]), ...P([mu + 2, -alto]), GC.madeD);
    const va = P([mu - 34 + yl * 8, -alto * 0.42]), vb = P([mu + 26 - yl * 4, -alto - 2]);
    if (velas > 0.02) { const pie = P([mu + 18 - yl * 2, -18]), bolsa = 6 * velas * s; poligono([va, vb, [lerp(va[0], pie[0], velas), lerp(va[1], pie[1], velas)]], (xx, yy) => { const d = (xx - va[0]) * 0.7 + (yy - va[1]) * 0.3; return Math.abs(d % 7) < 1 ? GC.velaS : (xx + yy) % 9 === 0 ? GC.velaS : GC.vela; });
      linea(...vb, pie[0] + bolsa, pie[1], GC.velaS); }
    linea(...va, ...vb, GC.madeS); if (velas < 0.98) { const n = 60, g = Math.max(1, Math.round(2 * s * (1 - velas))); for (let i = 0; i <= n; i++) { const xx = Math.round(lerp(va[0], vb[0], i / n)), yy = Math.round(lerp(va[1], vb[1], i / n)); for (let j = 0; j <= g; j++) pset(xx, yy + 1 + j, j === g ? GC.velaS : i % 9 === 0 ? GC.cuerdaS : GC.vela); } }   // la vela aferrada a la verga, con sus tomadores
    linea(...P([mu + 2, -alto]), ...P([54, -24]), a_mezG(GC.madeD, GC.c4, 0.4)); linea(...P([mu + 2, -alto]), ...P([-48, -26]), a_mezG(GC.madeD, GC.c4, 0.4));
  }
  // el banderín del palo mayor
  { const [mx, my] = P([-4, -82]); for (let i = 1; i <= Math.round(10 * s); i++) pset(Math.round(mx + i), Math.round(my + Math.sin(t * 6 - i * 0.8) * 1.2), i < 4 * s ? GC.rojoL : GC.rojo); }
  // los marineros en cubierta: uno tira de un cabo, otro va y viene
  if (s > 0.6) { const ti = Math.round(Math.sin(t * 3) * 1.5); const [m1, y1] = P([10 + ti, -15]); a_genteG(R, Math.round(m1), Math.round(y1), t, { dir: -1, alto: 9, ropa: GC.shama, tocado: GC.shama });
    const u = (Math.sin(t * 0.6) + 1) / 2, [m2, y2] = P([-28 + u * 20, -15]); a_genteG(R, Math.round(m2), Math.round(y2), t, { dir: Math.cos(t * 0.6) > 0 ? 1 : -1, anda: true, alto: 9, ropa: hex('#d8c8a8'), tocado: GC.pelo }); }
  // la espuma de la estela al zarpar
  if (z > 0.02) for (let i = 0; i < 14; i++) { const xx = Math.round(x - 44 * s - i * 3 - Math.sin(t * 2 + i) * 2), yy = Math.round(ya + 1 + Math.sin(i + t * 3)); if (h(i, Math.floor(t * 6), 730) < 0.7) pset(xx, yy, GC.esp); }
}

// una palmera datilera que se mece: tronco anillado y curvo (luz a la izquierda), palmas en arco en tres tonos y dátiles
function a_palmaG(R, x, base, alto, t, s = 1) {
  const { pset, disco, linea } = R, m = Math.sin(t * 1.2 + x) * 1.5, top = base - alto, lean = (u) => Math.round(u * u * (8 * s + m));
  for (let y = base; y >= top; y--) { const u = (base - y) / alto, xx = x + lean(u), w = Math.max(1, Math.round(2.5 * s)); for (let i = -w; i <= w; i++) pset(xx + i, y, i < 0 ? GC.tronco : (y % 3 === 0 ? GC.troncoS : i > w - 1 ? GC.troncoS : GC.tronco)); if (y % 3 === 0) pset(xx - w, y, GC.troncoS); }
  const cx = x + lean(1), cy = top;
  disco(cx, cy + 2, 2.5 * s, GC.tinajaS); for (let k = 0; k < 4; k++) pset(cx - 2 + k, cy + 3, GC.oroS);
  const sw = (k) => Math.sin(t * 1.7 + k * 0.9 + x) * 0.06;
  for (let k = 0; k < 11; k++) { const a = -Math.PI + k * (Math.PI / 10) + sw(k), l = (16 + (k % 3) * 4) * s, c = k % 2 ? GC.palma : GC.palmaL;
    for (let d = 1; d <= l; d++) { const f = d / l, xx = Math.round(cx + Math.cos(a) * d), yy = Math.round(cy + Math.sin(a) * d * 0.55 + f * f * l * 0.6); pset(xx, yy, c); pset(xx, yy + 1, f > 0.3 ? GC.palmaS : c); if (d % 2 === 0 && f > 0.2) { pset(xx, yy + 2, GC.palmaS); pset(xx + (Math.cos(a) > 0 ? -1 : 1), yy - 1, c); } } }
}

// lo fijo del puerto: los montes del fondo, la ciudad de coral encalada con su orilla y el muelle de sillares
function a_puertoFijoG(R) {
  const { rect, pset, disco, linea, poligono } = R, B = R.buf;
  // los montes lilas de tierra firme (solo a la izquierda; a la derecha, el horizonte del mar)
  for (let x = 0; x < 200; x++) { const yc = Math.round(80 - 9 * (0.5 + 0.3 * Math.sin(x * 0.03 + 1) + 0.2 * Math.sin(x * 0.09)) + Math.max(0, x - 140) * 0.15); for (let y = yc; y < 86; y++) pset(x, y, (y - yc) < 2 && x % 3 ? GC.lejL : a_umbralG(x, y) < (y - 80) / 8 ? GC.bruma : GC.lej); }
  // la orilla de la ciudad (y 100–106) y su reflejo en el agua
  for (let x = 0; x <= 150; x++) { for (let y = 100; y <= 104; y++) pset(x, y, y === 100 ? GC.corL : a_umbralG(x, y) < 0.5 ? GC.corS : GC.corJ); pset(x, 105, GC.corH); }
  // las casas de coral encaladas: azoteas con pretil, ventanas en arco, balcones de celosía; la cúpula y el alminar
  const casas = [[0, 26, 70], [24, 22, 62], [44, 30, 74], [72, 20, 58], [90, 26, 68], [114, 22, 76], [134, 18, 82]];
  for (const [x0, w, yt] of casas) {
    for (let y = yt; y < 100; y++) for (let x = x0; x < x0 + w; x++) { let c = x > x0 + w - 4 ? GC.calS : x === x0 ? GC.calSS : GC.cal; if (h(x >> 1, y >> 1, 740 + x0) > 0.9) c = GC.cor; if (h(x, y, 741) < 0.03) c = GC.calS; pset(x, y, c); }
    rect(x0, yt - 2, x0 + w - 1, yt - 1, GC.calS); rect(x0, yt - 2, x0 + w - 1, yt - 2, C.blanco);
    for (let wy = yt + 5; wy < 94; wy += 11) for (let wx = x0 + 3; wx < x0 + w - 5; wx += 7) { rect(wx, wy + 1, wx + 2, wy + 5, GC.vent); pset(wx + 1, wy, GC.vent); pset(wx + 2, wy + 2, GC.ventL); }
    if (w > 21) { const by = yt + 14, bx0 = x0 + 4, bx1 = x0 + w - 6; rect(bx0, by, bx1, by + 7, GC.celo); for (let x = bx0; x <= bx1; x++) for (let y = by; y <= by + 7; y++) if ((x + y) % 2 === 0) pset(x, y, GC.madeD); rect(bx0, by - 1, bx1, by - 1, GC.madeL); rect(bx0, by + 8, bx1, by + 8, GC.calSS); }
    rect(x0 + Math.round(w / 2) - 2, 93, x0 + Math.round(w / 2) + 1, 99, GC.celo);
  }
  // la cúpula blanca y el alminar
  for (let j = 0; j <= 10; j++) { const w = Math.round(12 * Math.sqrt(1 - (j / 10.5) ** 2)); for (let i = -w; i <= w; i++) pset(66 + i, 58 - j, i < -w * 0.3 ? C.blanco : i > w * 0.4 ? GC.calS : GC.cal); }
  pset(66, 47, GC.oro); pset(66, 46, GC.oro);
  { const mx = 104; for (let y = 34; y < 100; y++) for (let x = mx - 3; x <= mx + 3; x++) pset(x, y, x === mx + 3 ? GC.calSS : x > mx ? GC.calS : GC.cal); rect(mx - 5, 50, mx + 5, 51, GC.calS); rect(mx - 5, 50, mx + 5, 50, C.blanco); for (let x = mx - 4; x <= mx + 4; x += 2) pset(x, 52, GC.calSS);
    for (let j = 0; j < 7; j++) { const w = Math.max(0, 3 - Math.floor(j / 2)); rect(mx - w, 33 - j, mx + w, 33 - j, j > 4 ? GC.calS : GC.cal); } pset(mx, 25, GC.oro); rect(mx - 1, 40, mx, 44, GC.vent); rect(mx - 1, 60, mx, 64, GC.vent); }
  // el reflejo de la ciudad (tramado, en el agua bajo la orilla): se pinta en el muelle fijo como franjas claras tenues
  // EL MUELLE (y 136–180): el borde de sillares con su cara mojada, las losas en perspectiva, norays y argollas, charcos
  rect(0, 133, 319, 135, GC.corL); rect(0, 136, 319, 139, GC.corJ); for (let x = 0; x < 320; x += 9) rect(x, 136, x, 139, GC.corH); rect(0, 139, 319, 139, hex('#4a6a5a'));
  for (let x = 0; x < 320; x++) if (h(x >> 1, 1, 745) < 0.4) pset(x, 138, hex('#5a7a5a'));
  const filas = [140, 143, 147, 152, 158, 165, 172, 180];
  for (let y = 140; y < 180; y++) { const fi = filas.findIndex((v) => y < v), junta = filas.includes(y);
    for (let x = 0; x < 320; x++) { const u = (x - 150) / (y - 70) * 5 + (fi % 2) * 0.5, ju = ((u % 1) + 1) % 1 < 0.07, n = h(Math.floor(u), fi, 746);
      let c = junta || ju ? GC.corJ : n < 0.25 ? GC.corS : n > 0.85 ? GC.corL : GC.cor; if (!junta && !ju && h(x, y, 747) < 0.06) c = GC.corS; if (!junta && !ju && h(x, y, 748) < 0.015) c = GC.corH;
      B[y * 320 + x] = c; } }
  rect(0, 133, 319, 133, C.blanco);
  // la franja mojada junto al borde, manchas de aceite y cuerda, una cesta de pescado y un cabo adujado junto al noray
  for (let y = 140; y <= 143; y++) for (let x = 0; x < 320; x++) if (a_umbralG(x, y) < (144 - y) * 0.2) a_tinteG(R, x, y, GC.corH, 0.45);
  for (let k = 0; k < 9; k++) { const mx = Math.round(h(k, 1, 752) * 300 + 10), my = 146 + Math.round(h(k, 2, 752) * 30), rx = 4 + Math.round(h(k, 3, 752) * 7); for (let y = my - 1; y <= my + 1; y++) for (let x = mx - rx; x <= mx + rx; x++) if (h(x >> 1, y, 753) < 0.6 && ((x - mx) / rx) ** 2 + (y - my) ** 2 / 2.5 < 1) a_tinteG(R, x, y, GC.corH, 0.25); }
  { const cx = 42, cy = 144; disco(cx, cy, 5, C.k); disco(cx, cy, 4, GC.paja); for (let a = 0; a < 6.28; a += 0.8) pset(Math.round(cx + Math.cos(a) * 3), Math.round(cy + Math.sin(a) * 2), GC.pajaS); rect(cx - 3, cy - 3, cx + 3, cy - 2, GC.mar3); pset(cx - 1, cy - 3, C.blanco); pset(cx + 2, cy - 2, GC.calS); }
  for (let r = 6; r >= 2; r -= 2) { R.anillo(170, 145, r, GC.cuerda); R.anillo(170, 146, r, GC.cuerdaS); } linea(176, 145, 184, 136, GC.cuerda);
  // los charcos que reflejan el cielo
  for (const [px, py, rx] of [[70, 168, 14], [150, 158, 9]]) for (let y = py - 2; y <= py + 2; y++) for (let x = px - rx; x <= px + rx; x++) if (((x - px) / rx) ** 2 + ((y - py) / 2.6) ** 2 < 1) pset(x, y, y === py - 2 ? GC.c4 : (x + y) % 5 === 0 ? C.blanco : GC.c3);
  // los norays de piedra con su argolla
  for (const nx of [30, 184]) { rect(nx - 3, 128, nx + 3, 136, C.k); rect(nx - 2, 129, nx + 2, 136, GC.calS); rect(nx - 2, 129, nx - 1, 136, GC.cal); rect(nx - 4, 127, nx + 4, 129, GC.calSS); rect(nx - 4, 127, nx + 2, 127, GC.cal); }
  for (const ax of [90, 250]) { R.anillo(ax, 137, 2, GC.hierro); }
  // fardos, tinajas y sacos al fondo del muelle (x 54–98, y 126–140)
  for (const [fx, fy] of [[56, 140], [68, 140], [62, 133]]) { rect(fx - 6, fy - 7, fx + 6, fy, C.k); rect(fx - 5, fy - 6, fx + 5, fy - 1, GC.fardo); rect(fx - 5, fy - 3, fx + 5, fy - 1, GC.fardoS); rect(fx - 1, fy - 6, fx, fy - 1, GC.cuerdaS); rect(fx - 5, fy - 4, fx + 5, fy - 4, GC.cuerdaS); rect(fx - 5, fy - 6, fx + 5, fy - 6, a_mezG(GC.fardo, C.blanco, 0.3)); }
  for (const [tx, ty] of [[82, 141], [92, 140]]) { disco(tx, ty - 5, 5, C.k); disco(tx, ty - 5, 4, GC.tinaja); disco(tx - 1, ty - 6, 2, GC.tinajaL); R.rect(tx - 2, ty - 11, tx + 2, ty - 9, GC.tinajaS); R.rect(tx - 2, ty - 1, tx + 3, ty, GC.tinajaS); }
  for (let y = 141; y <= 143; y++) for (let x = 48; x <= 100; x++) if (a_umbralG(x, y) < 0.6) a_tinteG(R, x, y, C.k, 0.25);
  // el cielo y el mar quedan vacíos (VACÍO): por ahí se ven el cielo, el mar y el barco de cada fotograma
}

// tramado de Bayer 4 × 4 y un tono de una rampa con tramado (v: el índice con decimales)
const b_jB4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

const b_jBay = (x, y) => (b_jB4[(y & 3) * 4 + (x & 3)] + 0.5) / 16;

function b_jTono(rampa, v, x, y) { const i = Math.floor(v), f = v - i; return rampa[Math.max(0, Math.min(rampa.length - 1, i + (f > b_jBay(x, y) ? 1 : 0)))]; }

// mezcla dos colores: a = 0 deja c, a = 1 da d
function b_jMez(c, d, a) {
  const r = c & 255, g = (c >> 8) & 255, b = (c >> 16) & 255;
  return (0xff000000 | (Math.round(b + (((d >> 16) & 255) - b) * a) << 16) | (Math.round(g + (((d >> 8) & 255) - g) * a) << 8) | Math.round(r + ((d & 255) - r) * a)) >>> 0;
}

// ruido suave (de valor, interpolado) con celdas de s píxeles
function b_jRuido(x, y, s, k) {
  const gx = x / s, gy = y / s, x0 = Math.floor(gx), y0 = Math.floor(gy), fx = gx - x0, fy = gy - y0, ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
  const a = h(x0, y0, k), b = h(x0 + 1, y0, k), c = h(x0, y0 + 1, k), d = h(x0 + 1, y0 + 1, k);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

// la capa fija de un encuadre: se pinta una vez en un búfer y se guarda por su clave
const b_jCapas = new Map();

function b_jCapa(R, clave, dibuja) {
  let b = b_jCapas.get(clave);
  if (!b) { b = R.nuevo(); const prev = R.usar(b); dibuja(); R.usar(prev); b_jCapas.set(clave, b); }
  return b;
}

const b_jVACIO = 0x01020304;

// copia encima una capa con huecos (los píxeles b_jVACIO no se copian): una pasada de pantalla
function b_jEncima(R, b) { const B = R.buf; for (let i = 0; i < B.length; i++) { const c = b[i]; if (c !== b_jVACIO) B[i] = c; } }

// las rampas (de la sombra a la luz)
const b_jR = (...a) => a.map((c) => hex(c));

const JR = {
  muro: b_jR('#110b14', '#20141c', '#362226', '#57362e', '#80503a', '#ab7048', '#d4955e', '#efbd7e'),
  piedra: b_jR('#0e0a10', '#1c161c', '#2e2428', '#463632', '#644c40', '#86664e', '#a8845e', '#c8a676'),
  tierra: b_jR('#0c080c', '#1a1014', '#2c1c1c', '#462c22', '#64402c', '#865836', '#a87444'),
  madera: b_jR('#100806', '#22140c', '#3a2212', '#56341a', '#764a24', '#966230', '#ba8244'),
  barro: b_jR('#180c0a', '#30170e', '#542816', '#7c3a1e', '#a0522a', '#c4703a', '#e09456'),
  junco: b_jR('#140e08', '#2a1c10', '#463018', '#664622', '#8a5e2e', '#ae7c40', '#cc9c58'),
  crema: b_jR('#18120e', '#2e241a', '#4a3c2c', '#6c5a42', '#907a5a', '#b49c76', '#d4be96'),
  lana: b_jR('#12080a', '#260c10', '#421418', '#621e1e', '#862a24', '#a8402c', '#c85e38'),
  ocre: b_jR('#140a06', '#28140a', '#44220e', '#663414', '#88481c', '#aa6026', '#c87e34'),
  azul: b_jR('#06081a', '#0c1230', '#141c44', '#1e2a5a', '#2c3c70', '#3e5088', '#5a6ea4'),
  perg: b_jR('#4a3624', '#6a5034', '#8c6e48', '#ac8c5e', '#c8a874', '#dec290', '#eed8aa', '#f8ead0'),
  cielo: b_jR('#03030a', '#060714', '#0a0c20', '#10142e', '#161e40', '#1e2a54', '#283868', '#34487c'),
  nube: b_jR('#1a2244', '#2a3660', '#40507e', '#5c6e9c', '#8494bc', '#b0bcd8', '#dce4f2', '#f6f8ff'),
  oro: b_jR('#5a2a10', '#8a4418', '#c06a20', '#e8962c', '#f8c050', '#ffe08a', '#fff4c8', '#ffffff'),
  luz: b_jR('#3a4a8a', '#5a6aa8', '#8494c8', '#a8b8e8', '#cad6f6', '#e8f0ff', '#ffffff'),
};

const JK = hex('#0a0608');

// ─ la habitación del escriba ─
const JL = [211, 128];   // la llama de la lámpara

const b_jLuz = (x, y) => { const d = Math.hypot(x - JL[0], (y - JL[1]) * 1.15), l = Math.max(0, 1 - d / 235); return l * Math.sqrt(l); };

let b_jMuro = null;      // qué píxeles son pared (para la sombra del escriba)

// una vasija de barro (jarra, tinaja o cántaro) iluminada desde la lámpara: cuerpo ovalado, cuello, borde y asas
function b_jVasija(R, cx, base, rx, alto, rampa, luz, o = {}) {
  const cy = base - alto * 0.45, ry = alto * 0.45, lado = Math.sign(JL[0] - cx) || 1;
  // la sombra en el suelo
  if (o.suelo !== false) for (let i = -rx - 2; i <= rx + 4; i++) for (let j = -1; j <= 1; j++) { const x = cx + i + 2, y = base + j; if (Math.abs(i) < rx + 2 - Math.abs(j) * 2) R.pset(x, y, b_jMez(R.pget(x, y), JK, 0.5)); }
  for (let j = -Math.ceil(ry); j <= Math.ceil(ry); j++) for (let i = -rx; i <= rx; i++) {
    const nx = i / rx, ny = j / ry, d = nx * nx + ny * ny; if (d > 1) continue;
    const x = Math.round(cx + i), y = Math.round(cy + j), L = luz(x, y);
    let v = 0.6 + L * (rampa.length - 1.6) + nx * lado * 1.3 - ny * 0.5 + (h(x, y, 21) - 0.5) * 0.5;
    if (d > 0.86) v -= 1.1;
    if (Math.abs(nx * lado - 0.45) < 0.12 && ny < -0.1 && ny > -0.6) v += 1.4;   // el brillo
    if (o.franja && Math.abs(ny - 0.15) < 0.08) v -= 0.9;                            // la franja pintada
    R.pset(x, y, b_jTono(rampa, v, x, y));
  }
  const cw = Math.max(2, Math.round(rx * (o.cuello ?? 0.45))), cTop = Math.round(cy - ry - alto * 0.12);
  for (let y = cTop; y <= Math.round(cy - ry + 1); y++) for (let x = cx - cw; x <= cx + cw; x++) { const L = luz(x, y); R.pset(x, y, b_jTono(rampa, 0.4 + L * (rampa.length - 2) + (x - cx) / cw * lado * 0.9 - (x === cx - cw || x === cx + cw ? 0.8 : 0), x, y)); }
  for (let x = cx - cw - 1; x <= cx + cw + 1; x++) { R.pset(x, cTop - 1, b_jTono(rampa, 1 + luz(x, cTop) * (rampa.length - 1.5), x, cTop)); R.pset(x, cTop, JK); }
  R.rect(cx - cw + 1, cTop, cx + cw - 1, cTop, b_jMez(rampa[0], JK, 0.5));
  if (o.asas) for (const s of [-1, 1]) { const ax = cx + s * (cw + 1); R.linea(ax, cTop + 1, ax + s * 3, cTop + 3, rampa[2]); R.linea(ax + s * 3, cTop + 3, ax + s * 3, Math.round(cy - ry * 0.4), rampa[2]); R.pset(ax + s * 3, cTop + 3, rampa[3]); }
}

// un rollo atado, tumbado (x0–x1, centrado en y), con su cordel
function b_jRolloTumbado(R, x0, x1, y, luz, cordel = hex('#a83a28')) {
  for (let x = x0; x <= x1; x++) for (let j = -2; j <= 2; j++) { const L = luz(x, y); R.pset(x, y + j, b_jTono(JR.perg, 0.5 + L * 5.5 - j * 0.7 - (Math.abs(j) === 2 ? 0.8 : 0), x, y + j)); }
  for (let j = -2; j <= 2; j++) { R.pset(x0, y + j, JR.perg[1]); R.pset(x1, y + j, JR.perg[3]); }
  R.pset(x1, y, JR.perg[1]); R.pset(x1 - 1, y - 1, JR.perg[2]);
  const xc = Math.round((x0 + x1) / 2); R.linea(xc, y - 2, xc, y + 2, cordel); R.pset(xc + 1, y + 3, cordel); R.pset(xc + 2, y + 4, cordel);
}

function b_jCuarto(R, t, o) {
  const b = b_jCapa(R, 'escriba', () => b_jCuartoFijo(R));
  R.copiar(b);
  const { pset, linea, disco, poligono } = R;
  // ── la ventana: lo de fuera, recortado al hueco
  R.recorte([152, 40, 188, 82]);
  for (let k = 0; k < 14; k++) { const x = 153 + Math.round(h(k, 1, 41) * 34), y = 41 + Math.round(h(k, 2, 41) * 14), v = Math.sin(t * (1.5 + h(k, 3, 41) * 3) + k * 2);
    if (v > 0.2) pset(x, y, v > 0.8 ? hex('#fff8e0') : hex('#8a92c0')); if (v > 0.93 && k % 3 === 0) { pset(x - 1, y, hex('#5a6290')); pset(x + 1, y, hex('#5a6290')); } }
  // el ventanuco de enfrente, con su luz que parpadea, y la hoja de la palmera que se mueve
  const lv = 0.6 + 0.4 * Math.sin(t * 7.1) * Math.sin(t * 3.3 + 1); R.rect(170, 66, 172, 69, lv > 0.5 ? hex('#f0a040') : hex('#b86a28')); pset(171, 66, hex('#ffd27a'));
  for (let k = 0; k < 5; k++) { const a = -2.6 + k * 0.55 + Math.sin(t * 1.4 + k) * 0.08; linea(184, 56, Math.round(184 + Math.cos(a) * 8), Math.round(56 + Math.sin(a) * 5 + 2), k % 2 ? hex('#142a20') : hex('#1c3a2a')); }
  if (o.soldados !== false) {
    const t0 = o.soldadosT ?? 0.6, u = ((t - t0) % 11 + 11) % 11;
    if (t >= t0 && u < 6.4) for (const [k, d] of [[0, 0], [1, 13]]) b_jSoldado(R, Math.round(196 + d - u * 9.5), 80, t, k);
  }
  R.recorte(null);
  // ── la cortina de la puerta, que se mece con la corriente
  for (let y = 57; y <= 150; y++) { const f = (y - 57) / 93, dx = Math.sin(t * 1.3 + y * 0.045) * 1.6 * f + Math.sin(t * 2.9 + y * 0.11) * 0.6 * f, xr = Math.round(284 + f * f * 4 + dx);
    const banda = ((y - 57) % 22 < 3) ? JR.ocre : ((y - 57) % 22 < 5 ? JR.azul : JR.lana);
    for (let x = 258; x <= xr; x++) { const pl = Math.sin((x - 258 - dx) * 0.75 + f * 1.5), L = b_jLuz(x, y); const v = 0.8 + L * 5 + pl * 0.9 - (x >= xr - 1 ? 1.2 : 0) + (h(x, y, 61) - 0.5) * 0.5;
      pset(x, y, b_jTono(banda, v, x, y)); }
    if (y > 146 && ((y + Math.round(t * 3)) & 1)) pset(xr + 1, y, JR.lana[2]);
  }
  for (let x = 258; x <= 288; x += 4) { pset(x, 56, hex('#c8a040')); pset(x + 1, 57, hex('#8a6a2a')); }   // las anillas
  // ── la sombra grande del escriba en la pared, que tiembla con la llama
  if (o.sombra !== false) b_jSombra(R, t, o.sombra ?? 126);
  // ── la salamanquesa: corre a ratos por la pared
  { const c = Math.floor(t / 4.5), u = t / 4.5 - c, x0 = 200 + h(c, 1, 71) * 40, y0 = 24 + h(c, 2, 71) * 30, x1 = 200 + h(c + 1, 1, 71) * 40, y1 = 24 + h(c + 1, 2, 71) * 30;
    const m = u < 0.75 ? 0 : (u - 0.75) / 0.25, x = Math.round(x0 + (x1 - x0) * m), y = Math.round(y0 + (y1 - y0) * m), a = Math.atan2(y1 - y0, x1 - x0) + (m === 0 ? Math.sin(t * 0.7) * 0.3 : 0);
    const ca = Math.cos(a), sa = Math.sin(a), P = (i, j) => [Math.round(x + ca * i - sa * j), Math.round(y + sa * i + ca * j)], col = hex('#b0a080'), colS = hex('#5a4e3e');
    for (let i = -6; i <= 3; i++) { const [px, py] = P(i, i < -2 ? Math.round(Math.sin(i * 0.8 + t * 2) * 0.8) : 0); pset(px, py, i > 1 ? hex('#a8967a') : col); }
    const pata = m > 0 && m < 1 ? (Math.floor(t * 12) & 1) : 0;
    for (const [i, s] of [[1, 1], [1, -1], [-2, 1], [-2, -1]]) { const [px, py] = P(i + (pata ? s : -s) * 0.6, s * 2); pset(px, py, colS); }
    const [ox, oy] = P(3, 0); pset(ox, oy, colS);
  }
  // ── el gato que duerme hecho un ovillo junto a la tinaja: respira y mueve la punta de la cola
  { const gx = 40, gy = 170, r = Math.sin(t * 2.2) > 0.4 ? 1 : 0, gris = [hex('#2a2024'), hex('#5a4a44'), hex('#8a7462'), hex('#b09a82')];
    for (let j = -5 - r; j <= 0; j++) for (let i = -9; i <= 9; i++) { if ((i / 9) ** 2 + (j / (5.5 + r)) ** 2 > 1) continue; const x = gx + i, y = gy + j, raya = ((i + 20) % 4) === 0 && j < -1; pset(x, y, b_jTono(gris, 1.6 + b_jLuz(x, y) * 3.4 + i * 0.07 - j * -0.05 + (raya ? -1 : 0) + (j === -5 - r ? 0.6 : 0), x, y)); }
    disco(gx + 8, gy - 3, 3.2, gris[2]); disco(gx + 9, gy - 3, 2.2, gris[3]); pset(gx + 7, gy - 6, gris[1]); pset(gx + 10, gy - 6, gris[1]); pset(gx + 7, gy - 7, gris[2]); pset(gx + 10, gy - 7, gris[2]);
    linea(gx + 8, gy - 3, gx + 9, gy - 3, gris[0]);
    const cola = Math.round(Math.sin(t * 1.3) * 1.5); linea(gx - 8, gy, gx + 2, gy + 1, gris[1]); linea(gx + 2, gy + 1, gx + 5, gy - 1 + cola, gris[1]);
    for (let i = -9; i <= 11; i++) pset(gx + i, gy + 1, b_jMez(R.pget(gx + i, gy + 1), JK, 0.4)); }
  // ── la luz de la lámpara que tiembla: un velo cálido alrededor de la llama
  b_jParpadeo(R, t, JL[0], JL[1] - 2, 64, hex('#ffb060'));
  b_jMesa(R, t, o);
  return { suelo: 150, lampara: [JL[0], JL[1]], mesa: [142, 136, 238, 151], piel: [154, 137, 206, 144], pluma: b_jPluma(o.escribe ?? 0.55), ventana: [152, 40, 188, 82], puerta: [258, 56, 300, 150], nicho: [18, 40, 64, 100], escriba: [118, 150] };
}

// el velo de la luz que tiembla alrededor de una llama (x, y), de radio r
function b_jParpadeo(R, t, x0, y0, r, col) {
  const fl = 0.5 + 0.32 * Math.sin(t * 11.3) + 0.18 * Math.sin(t * 23.7 + 1.3), rr = r * (0.88 + 0.12 * fl);
  for (let y = Math.max(0, y0 - r); y <= Math.min(179, y0 + r); y++) for (let x = Math.max(0, x0 - r); x <= Math.min(319, x0 + r); x++) {
    const g = 1 - Math.hypot(x - x0, (y - y0) * 1.1) / rr; if (g <= 0) continue;
    if (g * (0.55 + 0.45 * fl) > b_jBay(x, y) * 0.9 + 0.12) R.pset(x, y, b_jMez(R.pget(x, y), col, 0.1 + g * 0.1));
  }
}

// la sombra del escriba sentado proyectada en la pared (solo sobre la pared): capucha, espalda y el brazo que escribe
function b_jSombra(R, t, sx) {
  const k = 2.35 * (1 + 0.025 * Math.sin(t * 11.3) + 0.015 * Math.sin(t * 23.7)), cx = sx - (JL[0] - sx) * 0.55 + Math.sin(t * 7) * 0.8, cy = 96;
  const den = (x, y) => {   // 1 dentro de la silueta (coordenadas locales, en «píxeles de escriba»)
    const u = (x - cx) / k, v = (y - cy) / k;
    if ((u - 1) ** 2 + (v + 9) ** 2 < 22) return 1;                                     // cabeza con capucha
    if (v > -6 && v < 12 && u > -7 - v * 0.25 && u < 6 + v * 0.1) return 1;              // espalda y túnica
    if (v > 0 && v < 3.2 && u > 0 && u < 12 + Math.sin(t * 2.2) * 0.8) return 1;        // el brazo que escribe
    return 0;
  };
  const x0 = Math.max(0, Math.floor(cx - 20 * k)), x1 = Math.min(319, Math.ceil(cx + 16 * k)), y0 = Math.max(10, Math.floor(cy - 16 * k)), y1 = Math.min(115, Math.ceil(cy + 13 * k));
  const ink = hex('#0c0610');
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    if (!b_jMuro[y * 320 + x]) continue;
    const d = den(x, y); if (d) { R.pset(x, y, b_jMez(R.pget(x, y), ink, 0.62)); continue; }
    if ((den(x - 2, y) || den(x + 2, y) || den(x, y - 2) || den(x, y + 2)) && ((x + y) & 1)) R.pset(x, y, b_jMez(R.pget(x, y), ink, 0.22));   // la penumbra
  }
}

// un soldado griego pequeño (11 px) que camina hacia la izquierda: casco con penacho, escudo redondo, lanza
function b_jSoldado(R, x, suelo, t, k) {
  const { pset, linea, disco } = R, rect = (x0, y0, x1, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) pset(x, y, c); }, p = Math.floor(t * 6 + k * 1.7) & 1, bronce = hex('#c8a040'), bronceS = hex('#8a6a24'), rojo = hex('#b8283a'), piel = hex('#c88a5a');
  rect(x + 1, suelo - 3, x + 1, suelo - 1, piel); rect(x + 3 + (p ? 1 : 0), suelo - 3, x + 3 + (p ? 1 : 0), suelo - 1, piel); pset(x + (p ? 0 : 1), suelo - 1, hex('#3a2414')); pset(x + 4, suelo - 1, hex('#3a2414'));
  rect(x, suelo - 6, x + 4, suelo - 4, rojo); pset(x, suelo - 4, hex('#8a1c2a'));
  rect(x + 1, suelo - 8, x + 4, suelo - 6, hex('#d8c890'));
  disco(x + 1, suelo - 9, 1.6, piel); rect(x, suelo - 11, x + 3, suelo - 10, bronce); pset(x + 3, suelo - 9, bronceS);
  linea(x + 1, suelo - 12, x + 4, suelo - 12, rojo); pset(x + 5, suelo - 11, rojo); pset(x, suelo - 12, rojo);   // el penacho
  linea(x - 1, suelo - 15, x - 1, suelo, hex('#6a4a2a')); pset(x - 1, suelo - 16, hex('#d8dce4')); pset(x - 1, suelo - 15, hex('#a8acb4'));
  disco(x + 4, suelo - 6, 2.4, bronceS); disco(x + 4, suelo - 6, 1.6, bronce); pset(x + 4, suelo - 6, hex('#f0d070'));
}

// dónde está la punta del cálamo en la piel de la vista general (escribe 0–1)
function b_jPluma(e) { const n = 3 * 22, k = Math.min(n - 1, Math.floor(e * n)), fila = Math.floor(k / 22), col = k % 22; return [202 - col * 2, 138 + fila * 2]; }

// la mesa baja con la piel, el tintero, el cuchillo, los cálamos y la lámpara (se pinta en judea y otra vez delante)
function b_jMesa(R, t, o) {
  const { pset, rect, linea, disco, poligono } = R, e = o.escribe ?? 0.55;
  // las patas de delante y su sombra
  for (const lx of [145, 231]) for (let y = 151; y <= 158; y++) for (let x = lx; x <= lx + 4; x++) pset(x, y, b_jTono(JR.madera, 0.6 + b_jLuz(x, y) * 4 + (x === lx ? 0.8 : 0) - (x === lx + 4 ? 0.8 : 0), x, y));
  // el tablero (visto un poco desde arriba): tablas a lo largo, vetas, nudos y la luz de la lámpara
  poligono([[144, 136], [237, 136], [239, 146], [142, 146]], (x, y) => {
    const L = b_jLuz(x, y), junta = y === 139 || y === 142, veta = h(Math.floor(x / 7) + y * 13, y, 81) < 0.25;
    return b_jTono(JR.madera, 1.2 + L * 5 + (junta ? -1.3 : 0) + (veta ? -0.6 : 0) + (y === 136 ? 0.8 : 0) + (h(x, y, 82) - 0.5) * 0.5, x, y);
  });
  // el faldón, en sombra, con una moldura y los clavos
  for (let y = 146; y <= 151; y++) for (let x = 142; x <= 239; x++) pset(x, y, b_jTono(JR.madera, 0.4 + b_jLuz(x, y) * 3.2 + (y === 146 ? 1.1 : 0) + (y === 148 ? -0.7 : 0) + (h(x >> 2, y, 83) - 0.5) * 0.6, x, y));
  for (let x = 148; x < 236; x += 12) pset(x, 149, hex('#a08a5a'));
  rect(142, 152, 239, 152, b_jMez(JR.madera[0], JK, 0.4));
  // la piel extendida, con el borde enrollado a la derecha
  poligono([[155, 137], [205, 137], [207, 144], [153, 144]], (x, y) => b_jTono(JR.perg, 2 + b_jLuz(x, y) * 4.8 + (h(x, y, 84) - 0.5) * 0.8 - (y === 144 ? 0.8 : 0), x, y));
  for (let y = 136; y <= 145; y++) for (let x = 205; x <= 209; x++) pset(x, y, b_jTono(JR.perg, 1.4 + b_jLuz(x, y) * 4.6 + (x === 207 ? 1.2 : 0) - (x === 209 ? 1.2 : 0), x, y));
  // los renglones (de derecha a izquierda); el último signo, con la tinta fresca que brilla
  const n = Math.floor(e * 66);
  for (let k = 0; k < n; k++) { const fila = Math.floor(k / 22), col = k % 22, x = 202 - col * 2, y = 138 + fila * 2; if (h(k, 1, 85) < 0.82) pset(x, y, hex('#2a1e18')); if (h(k, 2, 85) < 0.35) pset(x - 1, y, hex('#2a1e18')); }
  if (n > 0 && n < 66) { const [px, py] = b_jPluma(e); if (Math.sin(t * 9) > 0) pset(px + 2, py, hex('#6a5a7a')); }
  // el cuchillo de afilar los cálamos, la regla
  linea(164, 145, 172, 143, hex('#b8bcc4')); pset(166, 145, hex('#eef0f4')); linea(173, 143, 177, 142, hex('#5a3a1a'));
  linea(157, 140, 157, 140, hex('#2a1e18'));
  // el tintero de barro, delante
  b_jVasija(R, 196, 149, 4, 8, JR.barro, b_jLuz, { suelo: false, cuello: 0.6 });
  rect(194, 140, 198, 140, hex('#0c0808')); pset(197, 140, hex('#6a6a8a'));
  linea(197, 140, 202, 131, hex('#c8b070')); pset(202, 131, hex('#e8d8a0')); pset(198, 139, hex('#2a1e18'));
  // el vaso con cálamos, detrás de la lámpara
  for (const [dx, dy] of [[-1, -9], [1, -10], [2, -8]]) linea(229, 136, 229 + dx, 136 + dy, hex('#b89a58'));
  for (let y = 133; y <= 138; y++) for (let x = 226; x <= 232; x++) pset(x, y, b_jTono(JR.barro, 1.4 + b_jLuz(x, y) * 4 - (x - 226) * 0.25, x, y));
  // la lámpara de aceite: cuerpo ovalado, el agujero de llenado y el pico a la izquierda
  for (let j = -3; j <= 2; j++) for (let i = -8; i <= 8; i++) { if ((i / 8) ** 2 + (j / 3) ** 2 > 1) continue; const x = 219 + i, y = 136 + j; pset(x, y, b_jTono(JR.barro, 2.4 + (-j) * 0.5 - i * 0.08 + (i < -3 && j < 0 ? 1.4 : 0) + (h(x, y, 86) - 0.5) * 0.4, x, y)); }
  disco(221, 134.5, 1.6, hex('#1a0c08')); pset(220, 134, hex('#6a3a1a'));
  poligono([[209, 132], [213, 133], [213, 136], [210, 135]], (x, y) => b_jTono(JR.barro, 3.4 + (y < 134 ? 1.2 : 0), x, y));
  linea(219, 139, 228, 139, b_jMez(JR.madera[1], JK, 0.4));
  // la llama, que tiembla y se inclina, con su humo y la polilla
  b_jLlama(R, t, JL[0], JL[1] + 3, 1);
  b_jHumo(R, t, JL[0], JL[1] - 5, 26);
  const mx = Math.round(JL[0] + Math.sin(t * 2.3) * 10 + Math.sin(t * 5.1) * 3), my = Math.round(JL[1] - 12 + Math.cos(t * 1.7) * 6 + Math.sin(t * 6.3) * 2), al = Math.floor(t * 18) & 1;
  pset(mx, my, hex('#5a4a3a')); pset(mx + 1, my, hex('#5a4a3a'));
  if (al) { pset(mx - 1, my - 1, hex('#c8b090')); pset(mx + 2, my - 1, hex('#c8b090')); } else { pset(mx - 1, my + 1, hex('#a89070')); pset(mx + 2, my + 1, hex('#a89070')); }
}

// la llama de una lámpara de aceite (base en x, y), que tiembla; s: escala
function b_jLlama(R, t, x, y, s = 1) {
  const fl = Math.sin(t * 13) * 0.5 + Math.sin(t * 29 + 1) * 0.3, alto = Math.round((6 + fl * 1.4) * s), incl = Math.sin(t * 3.1) * 0.8 + Math.sin(t * 8.3) * 0.4;
  R.halo(x, y - alto * 0.5, 9 * s, [hex('#7a3a18'), hex('#c8641e'), hex('#f0a040')], 0.9);
  for (let j = 0; j <= alto; j++) { const f = j / alto, w = (j < 2 ? 1 + j * 0.5 : (1 - f) * 2.4 + 0.2) * s, cx = x + incl * f * f * 2;
    for (let i = -Math.ceil(w); i <= Math.ceil(w); i++) { if (Math.abs(i) > w) continue; const d = Math.abs(i) / Math.max(0.5, w); R.pset(Math.round(cx + i), y - j, d > 0.7 ? hex('#e8601c') : f > 0.55 ? hex('#ffb040') : d > 0.35 ? hex('#ffd86a') : hex('#fff6d0')); } }
  R.pset(x, y, hex('#5a6ad0'));   // el azul de la base
}

// el hilo de humo que sube de una llama (hasta alto px), en volutas
function b_jHumo(R, t, x, y, alto) {
  for (let k = 0; k < 18; k++) { const u = ((t * 0.5 + k / 18) % 1), yy = Math.round(y - u * alto), xx = Math.round(x + Math.sin(u * 7 + t * 1.3) * (1 + u * 4));
    if (h(k, Math.floor(t * 0.5 + k / 18), 87) < 0.75) R.pset(xx, yy, u < 0.5 ? hex('#6a5a54') : hex('#4e403e')); }
}

// lo fijo de la habitación: techo, muros, suelo, hornacina, ventana (con lo de fuera), puerta, manto y muebles
function b_jCuartoFijo(R) {
  const { pset, rect, linea, disco, poligono } = R;
  b_jMuro = new Uint8Array(320 * 180);
  // el techo: vigas rollizas (sus cabezas) y cañizo entre ellas, en penumbra
  for (let y = 0; y <= 11; y++) for (let x = 0; x < 320; x++) {
    const L = b_jLuz(x, y), bx = ((x + 7) % 23) - 11, d = Math.hypot(bx, (y - 5) * 1.2);
    let c; if (d < 5) c = b_jTono(JR.madera, 0.4 + L * 3 + (Math.floor(d) === 3 ? -0.6 : 0.3) - (bx > 2 ? 0.5 : 0), x, y);
    else c = b_jTono(JR.junco, 0.2 + L * 2.6 + (((x + (y >> 1)) % 3) === 0 ? -0.5 : 0) + (y > 9 ? -0.6 : 0), x, y);
    pset(x, y, c);
  }
  // los muros de caliza: enlucido gastado, manchas de humedad, piedra vista donde se ha caído, zócalo de ocre
  for (let y = 12; y <= 115; y++) for (let x = 0; x < 320; x++) {
    const L = b_jLuz(x, y); let v = 0.9 + L * 6.4;
    const caida = b_jRuido(x, y, 21, 5) + b_jRuido(x, y, 6, 6) * 0.22 - (y > 100 ? 0.2 : 0) - ((x > 258 && y < 52) || (x < 180 && y < 26) ? 0.3 : 0);   // la esquina de Atom y la barra del año, tranquilas
    if (y >= 105) {   // el zócalo pintado de ocre rojo, con una cenefa de dientes de sierra y desconchones
      const desc = b_jRuido(x, y, 8, 9) > 0.7, diente = y >= 106 && y <= 108 && (y - 106) <= Math.abs((x % 6) - 3) - 1; v += (h(x >> 1, y >> 1, 10) - 0.5) * 0.7 + (y === 105 ? -0.9 : 0) + (diente ? -1 : 0);
      pset(x, y, desc ? b_jTono(JR.muro, v - 0.3, x, y) : b_jTono(JR.ocre, v - 0.3, x, y));
    } else if (caida > 0.83) {   // piedra vista: sillarejo con juntas
      const fila = Math.floor((y - 12) / 8), off = (fila & 1) ? 9 : 0, w = 17, col = Math.floor((x + off) / w), lx = (x + off) % w, ly = (y - 12) % 8;
      const junta = ly === 7 || lx === w - 1;
      pset(x, y, junta ? b_jTono(JR.piedra, v - 2.6, x, y) : b_jTono(JR.piedra, v - 0.8 + h(col, fila, 8) * 0.9 + (ly === 0 || lx === 0 ? 0.7 : 0) + (ly === 6 ? -0.5 : 0) + (h(x, y, 12) - 0.5) * 0.6, x, y));
    } else if (caida > 0.8) pset(x, y, b_jTono(JR.muro, v - 1.6, x, y));          // el canto en sombra del desconchón
    else if (caida > 0.78) pset(x, y, b_jTono(JR.muro, v + 0.7, x, y));            // el labio de cal
    else {
      const mancha = b_jRuido(x, y * 0.5, 14, 13) > 0.72 ? -0.5 : 0, chorr = h(x >> 1, 0, 14) < 0.12 && y > 30 ? -0.35 : 0;
      pset(x, y, b_jTono(JR.muro, v + (h(x >> 1, y >> 1, 3) - 0.5) * 0.5 + (b_jRuido(x, y, 5, 4) - 0.5) * 0.6 + mancha + chorr, x, y));
    }
    b_jMuro[y * 320 + x] = 1;
  }
  // grietas finas en el enlucido
  for (let g = 0; g < 6; g++) { let x = 10 + h(g, 1, 15) * 300, y = 14 + h(g, 2, 15) * 40; for (let s = 0; s < 34; s++) { x += (h(g, s, 16) - 0.45) * 2; y += 0.8 + h(g, s, 17) * 0.6; if (y > 100) break; pset(Math.round(x), Math.round(y), b_jMez(R.pget(Math.round(x), Math.round(y)), JK, 0.45)); } }
  // el hollín sobre la lámpara
  for (let y = 60; y <= 118; y++) for (let x = 196; x <= 226; x++) { const f = (y - 60) / 58, w = 4 + (1 - f) * 10, d = Math.abs(x - JL[0] + (1 - f) * 2) / w; if (d < 1 && b_jMuro[y * 320 + x] && (1 - d) * (1 - f * 0.3) * 0.7 > b_jBay(x, y)) pset(x, y, b_jMez(R.pget(x, y), hex('#1a1012'), 0.3)); }
  // el suelo de tierra batida: guijas, paja y la luz que cae con la distancia
  for (let y = 116; y < 180; y++) for (let x = 0; x < 320; x++) {
    const L = b_jLuz(x, y); let v = 0.3 + L * 6 + (h(x >> 1, y, 18) - 0.5) * 0.6 + (b_jRuido(x, y, 11, 19) - 0.5) * 0.8;
    if (y < 118) v -= 1.6;
    const g = h(x, y, 20); if (g > 0.988) v += 1.3; else if (g > 0.975 && y > 118) v -= 1;
    pset(x, y, b_jTono(JR.tierra, v, x, y));
  }
  for (let k = 0; k < 40; k++) { const x = Math.round(h(k, 1, 22) * 318), y = 120 + Math.round(h(k, 2, 22) * 58), L = b_jLuz(x, y); if (x > 96 && x < 250 && y > 144) continue; linea(x, y, x + 2 + Math.round(h(k, 3, 22) * 3), y + (k & 1), b_jTono(JR.junco, 1 + L * 4, x, y)); }
  // la estera de junco, en perspectiva, con su orla
  poligono([[100, 146], [250, 146], [264, 174], [86, 174]], (x, y) => {
    const w = (y - 146) / 28, xl = 100 - w * 14, xr = 250 + w * 14, u = (x - xl) / (xr - xl), cu = Math.floor(u * 52), cv = Math.floor(w * 9), L = b_jLuz(x, y);
    const borde = y < 148 || y > 171 || u < 0.015 || u > 0.985, cruz = ((cu + cv) & 1), sub = cruz ? (Math.floor(u * 52 * 3) % 3 === 0) : ((Math.floor(w * 9 * 3)) % 3 === 0);
    return b_jTono(JR.junco, 0.6 + L * 5 + (borde ? -0.8 : 0) + (cruz ? 0.4 : -0.2) + (sub ? -0.7 : 0), x, y);
  });
  for (let x = 88; x <= 262; x += 3) pset(x, 175, b_jTono(JR.junco, 1.5 + b_jLuz(x, 175) * 3, x, 175));
  // la sombra de la mesa en la estera
  for (let y = 151; y <= 162; y++) for (let x = 138 + (y - 151); x <= 246 - (y - 151) * 0.3; x++) pset(x, y, b_jMez(R.pget(x, y), JK, 0.55 - (y - 151) * 0.03));
  // el cojín del escriba (lana a rayas)
  for (let y = 145; y <= 153; y++) for (let x = 108; x <= 140; x++) { const dy = (y - 149) / 4.5, dx = (x - 124) / 16.5; if (dx * dx * dx * dx + dy * dy > 1) continue; const banda = (x - 108) % 10 < 2 ? JR.ocre : JR.lana; pset(x, y, b_jTono(banda, 1 + b_jLuz(x, y) * 4.6 - dy * 1.1 + dx * 0.6, x, y)); }
  // ── la hornacina, con sus cosas
  const enNicho = (x, y) => x >= 18 && x <= 64 && y <= 100 && (y >= 63 || (x - 41) ** 2 + (y - 63) ** 2 <= 23 * 23);
  for (let y = 38; y <= 102; y++) for (let x = 16; x <= 66; x++) {
    if (enNicho(x, y)) { const L = b_jLuz(x, y), jamba = x < 21 ? 0.9 : x > 61 ? -1 : 0, arco = y < 63 && (x - 41) ** 2 + (y - 63) ** 2 > 20 * 20 ? -0.9 : 0;
      pset(x, y, b_jTono(JR.muro, -0.2 + L * 4.6 + jamba + arco + (h(x >> 1, y >> 1, 23) - 0.5) * 0.6, x, y)); b_jMuro[y * 320 + x] = 0; }
    else if (enNicho(x - 1, y) || enNicho(x + 1, y) || enNicho(x, y + 1) || enNicho(x, y - 1)) pset(x, y, b_jTono(JR.muro, 1.4 + b_jLuz(x, y) * 6, x, y));
  }
  rect(18, 100, 64, 101, b_jTono(JR.muro, 4, 40, 100));
  for (let y = 73; y <= 75; y++) for (let x = 18; x <= 64; x++) pset(x, y, b_jTono(JR.madera, 1.5 + b_jLuz(x, y) * 4 + (y === 73 ? 1 : 0) - (y === 75 ? 1 : 0) + (h(x >> 2, y, 24) - 0.5), x, y));
  for (let x = 19; x <= 63; x++) pset(x, 76, b_jMez(R.pget(x, 76), JK, 0.5));
  b_jVasija(R, 26, 72, 4, 12, JR.barro, b_jLuz, { asas: true, suelo: false });
  b_jVasija(R, 35, 72, 3, 8, JR.barro, b_jLuz, { suelo: false, franja: true });
  b_jRolloTumbado(R, 42, 60, 70, b_jLuz); b_jRolloTumbado(R, 44, 58, 66, b_jLuz, hex('#3a5ab0')); b_jRolloTumbado(R, 41, 57, 62, b_jLuz);
  // el jarro de rollos (cilindro con tapa), un jarrito, el vaso de cálamos y un paño doblado
  for (let y = 82; y <= 99; y++) for (let x = 22; x <= 31; x++) pset(x, y, b_jTono(JR.barro, 0.6 + b_jLuz(x, y) * 4.6 + (x - 22) * 0.2 - (x === 22 || x === 31 ? 0.8 : 0) + (y === 90 ? -0.8 : 0), x, y));
  for (let x = 21; x <= 32; x++) { pset(x, 81, b_jTono(JR.barro, 3.5, x, 81)); pset(x, 80, b_jTono(JR.barro, 2.2, x, 80)); } disco(26.5, 78.6, 1.4, JR.barro[3]);
  b_jVasija(R, 38, 99, 3, 9, JR.barro, b_jLuz, { suelo: false, asas: true });
  for (let y = 92; y <= 99; y++) for (let x = 45; x <= 50; x++) pset(x, y, b_jTono(JR.barro, 1 + b_jLuz(x, y) * 4 + (x - 45) * 0.2, x, y));
  for (const [dx, dy] of [[0, -9], [2, -11], [4, -8], [1, -12]]) linea(46 + dx, 92, 46 + dx + (dx >> 1), 92 + dy, b_jTono(JR.junco, 3.5, 46, 90));
  for (let y = 95; y <= 99; y++) for (let x = 53; x <= 62; x++) pset(x, y, b_jTono((y - 95) % 2 ? JR.azul : JR.junco, 1.5 + b_jLuz(x, y) * 3.6 - (y === 99 ? 0.6 : 0), x, y));
  // ── el manto de lana a rayas, colgado de un clavo, y un zurrón de cuero
  // un palo con dos clavos del que cuelga, doblado por la mitad, el manto de lana con rayas oscuras en los bordes
  linea(84, 47, 108, 47, hex('#3a2414')); linea(84, 48, 108, 48, hex('#1e120a')); for (const px of [86, 106]) { pset(px, 46, hex('#8a7a5a')); }
  poligono([[85, 48], [107, 48], [109, 98], [104, 96], [98, 99], [92, 96], [83, 98]], (x, y) => { const L = b_jLuz(x, y), u = (x - 96) / 13, pl = Math.sin(x * 0.9 + (y - 48) * 0.05) * (0.3 + (y - 48) / 60);
    const raya = (x - 83 + Math.round((y - 48) * 0.04)) % 13, oscura = raya === 2 || raya === 3 || raya === 10, doblez = y < 56 && y > 51 ? -0.6 : 0;
    return b_jTono(oscura ? JR.lana : JR.crema, 1 + L * 4.6 + pl * 1.1 + u * 0.6 + doblez - (y < 50 ? -0.8 : 0) - (Math.abs(u) > 0.95 ? 0.9 : 0), x, y); });
  for (let x = 84; x <= 108; x += 2) linea(x, 98 + ((x >> 1) & 1), x, 100 + ((x >> 1) & 1), b_jTono(JR.crema, 1.6 + b_jLuz(x, 99) * 3, x, 99));
  disco(128, 50, 1, hex('#2a1810')); linea(128, 51, 122, 62, hex('#4a2a14')); linea(128, 51, 134, 62, hex('#4a2a14'));
  for (let y = 62; y <= 74; y++) for (let x = 120; x <= 136; x++) { const dy = (y - 68) / 7, dx = (x - 128) / 8.5; if (dx * dx + dy * dy * dy * dy > 1) continue; pset(x, y, b_jTono(JR.ocre, 0.8 + b_jLuz(x, y) * 4.6 + dx * 0.8 - dy * 0.6 + (y === 66 ? -1 : 0), x, y)); }
  pset(128, 67, hex('#c8a040'));
  // ── la ventana honda: el dintel de madera, el derrame de la jamba y el alféizar; fuera, la noche
  for (let y = 33; y <= 38; y++) for (let x = 142; x <= 198; x++) pset(x, y, b_jTono(JR.madera, 0.6 + b_jLuz(x, y) * 4.6 + (y === 33 ? 1 : 0) - (y === 38 ? 1 : 0) + (h(x >> 3, y, 25) < 0.2 ? -0.6 : 0), x, y));
  for (const bx of [146, 196]) disco(bx, 35.5, 1, hex('#1a0c08'));
  for (let y = 39; y <= 86; y++) { for (let x = 146; x <= 151; x++) { pset(x, y, b_jTono(JR.muro, 2.2 + b_jLuz(x, y) * 5.4 + (x - 146) * 0.15, x, y)); b_jMuro[y * 320 + x] = 0; }
    for (let x = 189; x <= 192; x++) { pset(x, y, b_jTono(JR.muro, 0.2 + b_jLuz(x, y) * 3, x, y)); b_jMuro[y * 320 + x] = 0; } }
  for (let y = 83; y <= 87; y++) for (let x = 144; x <= 194; x++) { pset(x, y, b_jTono(JR.piedra, 1 + b_jLuz(x, y) * 6 + (y === 83 ? 1.2 : 0) - (y === 87 ? 1.4 : 0), x, y)); b_jMuro[y * 320 + x] = 0; }
  b_jVasija(R, 180, 83, 2, 6, JR.barro, b_jLuz, { suelo: false });   // una alcuza en el alféizar
  // lo de fuera (recortado al hueco): cielo de noche, la luna creciente, la ciudadela, la casa de enfrente y la calle
  R.recorte([152, 40, 188, 82]);
  for (let y = 40; y <= 82; y++) for (let x = 152; x <= 188; x++) { pset(x, y, b_jTono(JR.azul, 0.6 + (y - 40) / 22 * 2.2, x, y)); b_jMuro[y * 320 + x] = 0; }
  disco(159, 47, 3.6, hex('#f4ecc8')); disco(160.6, 46, 3.2, JR.azul[1]); pset(156, 47, hex('#fffbe8'));
  poligono([[152, 64], [158, 64], [158, 58], [160, 57], [162, 58], [162, 64], [175, 64], [175, 60], [182, 60], [182, 64], [189, 64], [189, 70], [152, 70]], hex('#1a2240'));
  for (const [x, y] of [[159, 60], [177, 62], [168, 66]]) pset(x, y, hex('#c87a30'));
  poligono([[183, 56], [185, 56], [186, 70], [182, 70]], hex('#1c1820'));
  for (let y = 62; y <= 80; y++) for (let x = 152; x <= 188; x++) { if (y < 64 && x > 178) continue; const jx = (x + ((y >> 2) & 1) * 4) % 8, jy = y % 4; pset(x, y, b_jTono(JR.azul, 2.6 + (jx === 0 || jy === 0 ? -0.8 : 0) + (h(x, y, 26) - 0.5) * 0.5 - (y - 62) * 0.03, x, y)); }
  rect(152, 62, 178, 62, JR.azul[5]); for (let x = 152; x <= 178; x += 5) pset(x, 61, JR.azul[4]);
  rect(158, 70, 163, 80, hex('#0c1020')); rect(158, 70, 163, 70, JR.azul[1]);
  rect(169, 65, 173, 70, JR.azul[1]);
  for (let x = 152; x <= 188; x++) { pset(x, 81, b_jTono(JR.azul, 1.4 + h(x, 81, 27), x, 81)); pset(x, 82, JR.azul[1]); }
  R.recorte(null);
  // ── el estante con cuencos y una balanza de platillos
  for (let y = 78; y <= 80; y++) for (let x = 226; x <= 252; x++) pset(x, y, b_jTono(JR.madera, 1 + b_jLuz(x, y) * 4.4 + (y === 78 ? 1 : 0) - (y === 80 ? 1 : 0), x, y));
  for (const bx of [229, 249]) { linea(bx, 81, bx + 2, 84, hex('#2a1810')); }
  for (const [cx, w] of [[231, 4], [240, 3]]) for (let j = 0; j <= 3; j++) for (let i = -w + j; i <= w - j; i++) pset(cx + i, 77 - 3 + j, b_jTono(JR.barro, 1.6 + b_jLuz(cx, 76) * 4 - i * 0.2 + (j === 0 ? 1 : 0), cx + i, 74 + j));
  linea(248, 77, 248, 66, hex('#8a6a2a')); linea(243, 67, 253, 67, hex('#c8a040')); for (const px of [243, 253]) { linea(px, 68, px, 72, hex('#6a5a3a')); linea(px - 2, 73, px + 2, 73, hex('#c8a040')); }
  // ── la puerta: jambas de sillar, dintel de madera, umbral; dentro, el patio a oscuras
  for (let y = 50; y <= 150; y++) for (let x = 252; x <= 306; x++) {
    const hueco = x >= 258 && x <= 300 && y >= 56; if (!hueco && !(x < 258 || x > 300 || y < 56)) continue;
    if (hueco) { const pat = y > 128 ? 0.6 + (b_jRuido(x, y, 6, 28) - 0.5) : 0; pset(x, y, b_jTono(JR.azul, 0.2 + pat + (x > 292 ? 0.2 : 0), x, y)); b_jMuro[y * 320 + x] = 0; continue; }
    if (y < 56) { pset(x, y, b_jTono(JR.madera, 0.6 + b_jLuz(x, y) * 4 + (y === 50 ? 1 : 0) - (y === 55 ? 1.2 : 0) + (h(x >> 2, y, 29) < 0.2 ? -0.6 : 0), x, y)); continue; }
    const fila = Math.floor((y - 56) / 10), lx = x < 258 ? x - 252 : x - 301, junta = (y - 56) % 10 === 9 || (fila & 1 ? lx === 2 : false);
    pset(x, y, b_jTono(JR.piedra, junta ? 0.4 + b_jLuz(x, y) * 3 : 1.4 + b_jLuz(x, y) * 5.2 + h(fila, x > 280 ? 1 : 0, 30) * 0.8 + ((y - 56) % 10 === 0 ? 0.6 : 0) + (x === 257 || x === 301 ? -0.8 : 0), x, y));
  }
  for (let x = 254; x <= 304; x++) for (let y = 150; y <= 153; y++) pset(x, y, b_jTono(JR.piedra, 1.6 + b_jLuz(x, y) * 4.4 + (y === 150 ? 1 : 0) - (y === 153 ? 1 : 0), x, y));
  for (let x = 258; x <= 300; x++) pset(x, 56, hex('#2a1a10'));
  linea(256, 56, 302, 56, hex('#6a4a24'));
  // ── en el suelo: la tinaja grande y una cesta de rollos a la izquierda, la tinaja del agua a la derecha
  b_jVasija(R, 17, 162, 14, 46, JR.barro, b_jLuz, { asas: true, franja: true, cuello: 0.5 });
  for (let y = 147; y <= 162; y++) for (let x = 32; x <= 50; x++) { const dx = (x - 41) / 9.5; if (Math.abs(dx) > 1 - (y - 147) * 0.004) continue; const trenza = ((x + (y >> 1)) % 3 === 0) || (y % 4 === 0); pset(x, y, b_jTono(JR.junco, 0.8 + b_jLuz(x, y) * 4.6 + dx * 0.7 + (trenza ? -0.7 : 0.2) - (y === 147 ? -0.8 : 0), x, y)); }
  for (const [rx, ry] of [[35, 145], [39, 143], [44, 144], [47, 146]]) { for (let j = 0; j < 5; j++) pset(rx, ry + j, b_jTono(JR.perg, 2.5 + b_jLuz(rx, ry) * 4 + (j === 0 ? 1 : 0), rx, ry + j)); pset(rx + 1, ry, JR.perg[4]); pset(rx - 1, ry + 1, JR.perg[2]); }
  b_jVasija(R, 309, 166, 10, 30, JR.barro, b_jLuz, { asas: true, cuello: 0.55 });
}

// ─ el rollo de cerca ─
const JL2 = [16, 34];   // la llama de la lámpara en el rollo

const b_jLuz2 = (x, y) => { const d = Math.hypot(x - JL2[0], (y - JL2[1]) * 1.1), l = Math.max(0, 1 - d / 380); return l * Math.sqrt(l); };

const b_jPX0 = 44, b_jPX1 = 276, b_jPASO = 9, b_jPREV = 12, b_jN = 12;   // la piel: x, el paso de renglón, renglones ya escritos y por escribir

// los bordes irregulares de la piel (v: coordenada de la piel)
const b_jBordeI = (v) => b_jPX0 + Math.round(b_jRuido(3, v, 9, 31) * 5);

const b_jBordeD = (v) => b_jPX1 - Math.round(b_jRuido(5, v, 9, 32) * 5);

// un signo inventado (no es una letra): un trazo de arriba y uno que baja, a veces un pie o un punto
function b_jSigno(R, x, y, k, col) {
  const w = 2 + (h(k, 1, 33) * 2.2 | 0), tipo = h(k, 2, 33) * 5 | 0;
  if (tipo !== 4) R.linea(x - w, y, x, y, col);
  if (tipo === 0 || tipo === 2) R.linea(x, y, x, y + 4, col);
  if (tipo === 1 || tipo === 2) R.linea(x - w, y + 1, x - w, y + 4, col);
  if (tipo === 3) { R.linea(x - 1, y + 1, x - w + 1, y + 4, col); }
  if (tipo === 4) { R.linea(x - 1, y - 1, x - 1, y + 5, col); R.pset(x, y - 1, col); }
  if (h(k, 3, 33) < 0.3) R.linea(x - w, y + 4, x, y + 4, col);
  return w + 2;
}

// las columnas de los renglones: [x derecha, x izquierda]
const b_jCols = [[262, 200], [190, 128], [118, 58]];

function b_jRollo(R, t, o) {
  const gen = !!o.genealogia, e = gen ? 0 : (o.escribe ?? 0.55);
  R.copiar(b_jCapa(R, 'rollo', () => b_jRolloFijo(R)));
  const { pset, linea, disco, poligono } = R;
  // cuánto ha subido la piel: un renglón por cada uno acabado (deprisa, al final del renglón)
  const p = e * b_jN, li = Math.min(b_jN - 1, Math.floor(p)), fr = p - li, ps = gen ? 6 : li + Math.max(0, Math.min(1, (fr - 0.88) / 0.12));
  const yAct = 142, vOff = Math.round(ps * b_jPASO);   // y = v - vOff
  const vTop = 0, vBot = (b_jPREV + b_jN) * b_jPASO + 14, top = Math.max(32, vTop - vOff + 34), bot = Math.min(179, vBot - vOff + 34);
  // la piel, píxel a píxel (solo su rectángulo)
  for (let y = top; y <= bot; y++) { const v = y + vOff, xl = b_jBordeI(v), xr = b_jBordeD(v);
    for (let x = xl; x <= xr; x++) { const L = b_jLuz2(x, y), mancha = b_jRuido(x, v, 15, 34), borde = Math.min(x - xl, xr - x);
      let val = 2 + L * 4.6 + (mancha - 0.5) * 1.2 + (h(x >> 1, v >> 1, 35) - 0.5) * 0.5 - (borde < 2 ? 1.2 : borde < 5 ? 0.4 : 0);
      if (h(x, v, 36) > 0.985) val -= 1.4;                       // los poros de la piel
      if (((v - 34) % b_jPASO) === 0 && x > 52 && x < 268 && (x & 1)) val -= 0.55;   // las rayas secas
      pset(x, y, b_jTono(JR.perg, val, x, y)); }
    // la costura entre dos pieles, con sus puntadas de tendón
    const cx = 123 + Math.round(b_jRuido(0, v, 20, 37) * 2); pset(cx, y, b_jTono(JR.perg, 1.2 + b_jLuz2(cx, y) * 3, cx, y)); if ((v % 5) < 2) { pset(cx - 1, y, hex('#8a6a44')); pset(cx + 1, y, hex('#8a6a44')); }
  }
  if (bot < 179) for (let x = b_jPX0; x <= b_jPX1; x++) { pset(x, bot + 1, b_jMez(R.pget(x, bot + 1), JK, 0.5)); pset(x + 1, bot + 2, b_jMez(R.pget(x + 1, bot + 2), JK, 0.3)); }
  // el rollo de arriba: lo ya escrito se enrolla ahí (un cilindro de piel)
  for (let y = 22; y <= 33; y++) for (let x = b_jPX0 - 4; x <= b_jPX1 + 4; x++) { const j = (y - 27.5) / 5.5; pset(x, y, b_jTono(JR.perg, 2.2 + b_jLuz2(x, y) * 4.4 - j * 1.6 - (Math.abs(j) > 0.85 ? 1.2 : 0) + (h(x >> 2, 0, 38) - 0.5) * 0.6 + (((x + Math.round(ps * 3)) % 23) === 0 ? -0.8 : 0), x, y)); }
  for (let y = 22; y <= 33; y++) { pset(b_jPX0 - 5, y, JR.perg[1]); pset(b_jPX1 + 5, y, JR.perg[1]); } for (let x = b_jPX0 - 4; x <= b_jPX1 + 4; x++) pset(x, 34, b_jMez(R.pget(x, 34), JK, 0.5));
  for (let x = 40; x <= 280; x++) pset(x, 21, b_jMez(R.pget(x, 21), JK, 0.35));
  let pluma = null;
  if (!gen) {
    // los renglones: los de antes, enteros; el de ahora, hasta donde va la pluma (de derecha a izquierda)
    const tinta = hex('#2a1e18');
    for (let r = 0; r < b_jPREV + b_jN; r++) { const y = 34 + r * b_jPASO - vOff + 1; if (y < 36 || y > 178) continue; const act = r - b_jPREV, hasta = act < li ? 1 : act === li ? fr : 0; if (act > li) continue;
      for (let c = 0; c < 3; c++) { const [x0, x1] = b_jCols[c], largo = x0 - x1, lim = act < 0 ? 1 : c < Math.floor(hasta * 3) ? 1 : c === Math.floor(hasta * 3) ? (hasta * 3) % 1 : 0;
        let x = x0, k = 0; while (x > x1 && (x0 - x) < largo * lim - 2) { if (h(r, k, 39) < 0.12 && k > 0) { x -= 3; k++; continue; } x -= b_jSigno(R, x, y, r * 97 + c * 31 + k, tinta); k++; }
        if (act === li && c === Math.floor(hasta * 3) && lim < 1) { pluma = [x, y + 2]; } } }
    if (!pluma) pluma = e >= 1 ? [b_jCols[2][1], yAct - 2] : [b_jCols[0][0], yAct];
    if (pluma) { if (Math.sin(t * 8) > -0.2) pset(pluma[0] + 2, pluma[1] - 2, hex('#7a6a9a')); pset(pluma[0] + 4, pluma[1] - 2, hex('#4a3a5a')); }
  } else {
    // la genealogía: dos renglones arriba y dos abajo, la raya del suelo y la fila de siete figuras
    const tinta = hex('#2a1e18');
    for (const y of [44, 53, 136, 145]) for (const [x0, x1] of b_jCols) { let x = x0, k = 0; while (x > x1 + 2) { x -= b_jSigno(R, x, y, y * 13 + x0 + k, tinta); k++; } }
    pluma = b_jGenealogia(R, t, o);
  }
  // la mano del escriba con el cálamo (desde abajo a la derecha), con su sombra en la piel
  let px = pluma[0], py = pluma[1];
  if (!gen && o.mano !== false) {
    const tx = px + 1 + Math.round(Math.sin(t * 14) * 0.6), ty = py - 1, hx = tx + 15, hy = ty + 12;
    for (let j = -4; j <= 4; j++) for (let i = -9; i <= 9; i++) if ((i / 9) ** 2 + (j / 4) ** 2 < 1 && ((i + j) & 1) === 0) { const x = hx + 2 + i, y = hy + 8 + j; pset(x, y, b_jMez(R.pget(x, y), JK, 0.35)); }
    linea(tx, ty, hx + 6, hy - 8, hex('#c8b070')); linea(tx + 1, ty, hx + 7, hy - 8, hex('#8a7040')); pset(tx, ty, hex('#2a1e18'));
    brazo(R, Math.min(360, hx + 60), 205, hx, hy, '#8a6a44', -1, { codo: [hx + 36, hy + 34] });
    linea(hx - 2, hy - 2, hx + 6, hy - 8, hex('#c8b070'));
  }
  b_jParpadeo(R, t, JL2[0], JL2[1], 70, hex('#ffb060'));
  b_jLlama(R, t, JL2[0], JL2[1] + 5, 1.5);
  b_jHumo(R, t, JL2[0], JL2[1] - 6, 30);
  return gen ? pluma : { pluma: [px, py], piel: [b_jPX0, top, b_jPX1, bot] };
}

// la fila de antepasados de Génesis 5 en la piel; o.fila 0–1 la recorre (ver la cabecera de judea)
function b_jGenealogia(R, t, o) {
  const s = (o.fila ?? 0.5) * 7, EDADES = ['930', '912', '905', '910', '895', '962', '365'], suelo = 118, tinta = hex('#2a1e18'), palido = hex('#9a7a54'), oro = hex('#e8a020');
  const { pset, linea, disco, poligono } = R;
  // la raya del suelo, con hierbas a trazos
  for (let x = 54; x <= 270; x++) { pset(x, suelo + 1, (x % 9) < 7 ? tinta : JR.perg[3]); if (h(x, 1, 40) < 0.08) { pset(x, suelo, tinta); pset(x + 1, suelo - 1, tinta); } }
  // la luz al final del rollo
  const lz = Math.max(0, Math.min(1, (s - 5.3) / 0.8)), LX = 262, LY = 98;
  if (lz > 0) { R.halo(LX, LY, 6 + lz * 20, [hex('#e8c070'), hex('#f4d890'), hex('#fff0c0'), hex('#fffbe8')], 1 + lz * 0.4);
    for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2 + t * 0.4, r0 = 7, r1 = 10 + lz * 12 + Math.sin(t * 3 + k) * 2; if (k % 2) linea(Math.round(LX + Math.cos(a) * r0), Math.round(LY + Math.sin(a) * r0), Math.round(LX + Math.cos(a) * r1), Math.round(LY + Math.sin(a) * r1), hex('#e8b850')); }
    disco(LX, LY, 3 + lz * 2, hex('#fffbe8')); }
  const fig = [], dib = (x, k, col, esc, oroBorde) => {   // una figura de pie, de perfil hacia la derecha (cabeza, manto, bastón)
    esc *= 1.35; const H = Math.round(22 * esc), yh = suelo - H, r = 3.2 * esc;
    if (oroBorde) { R.halo(x, yh + H * 0.45, 14 * esc, [hex('#d8b070'), hex('#e8c888'), hex('#f4dca0')], 0.9); }
    poligono([[x - 2 * esc, yh + 6 * esc], [x + 3 * esc, yh + 6 * esc], [x + 5 * esc, suelo], [x - 5 * esc, suelo]], col);
    disco(x, yh + r, r, col); if (k % 2 === 0) linea(Math.round(x - 1), Math.round(yh + 2 * r), Math.round(x + 3 * esc), Math.round(yh + 2.8 * r), col);   // la barba
    linea(Math.round(x + 5 * esc), Math.round(yh + 6 * esc), Math.round(x + 5 * esc), suelo, col); linea(Math.round(x + 2 * esc), Math.round(yh + 9 * esc), Math.round(x + 5 * esc), Math.round(yh + 8 * esc), col);   // el bastón
    if (oroBorde) { pset(Math.round(x - 1), Math.round(yh + r - 1), hex('#f8e8c0')); }
  };
  for (let i = 0; i < 7; i++) { let x = 64 + i * 28; if (s < i) break;
    const nace = Math.min(1, (s - i) / 0.45), esc = 0.45 + 0.55 * nace, vivo = s < i + 1.6, apaga = Math.max(0, Math.min(1, (s - i - 1.6) / 0.4));
    if (i === 6) {   // Enoc: no se apaga; camina hacia la luz y se deshace en ella
      const va = Math.max(0, Math.min(1, (s - 6.35) / 0.5)), sale = Math.max(0, Math.min(1, (s - 6.8) / 0.2)); x = Math.round(x + (LX - 6 - x) * va);
      if (sale < 1) { dib(x, i, tinta, esc, true); if (sale > 0) for (let y = suelo - 32; y <= suelo; y++) for (let xx = x - 8; xx <= x + 8; xx++) if (h(xx, y, 41) < sale) { const c = R.pget(xx, y); if (c === tinta) pset(xx, y, hex('#fff0c0')); } }
      if (va > 0 && va < 1) for (let k = 0; k < 3; k++) pset(x - 7 - k * 3, suelo - (Math.floor(t * 8 + k) & 1), JR.perg[2]);
      for (let k = 0; k < 6 && sale > 0; k++) pset(Math.round(LX - 8 + h(k, Math.floor(t * 6), 42) * 12), Math.round(suelo - 32 + h(k, Math.floor(t * 6), 43) * 32), hex('#fff6d0'));
      fig.push([x, suelo]);
    } else {
      if (apaga >= 1) b_jFantasma(R, x, suelo, palido);
      else dib(x, i, apaga > 0 && (h(x, Math.floor(t * 10), 44) < apaga) ? palido : tinta, esc, vivo && s >= i && s < i + 1.6);
      fig.push([x, suelo]);
    }
    if (o.edades !== false && nace >= 1) R.numero(EDADES[i], x, suelo - 35, { centro: true, fina: true, color: i === 6 ? oro : apaga >= 1 ? palido : tinta, sombra: false });
  }
  return { pluma: [0, 0], piel: [b_jPX0, 34, b_jPX1, 179], luz: [LX, LY], enoc: fig[6] ?? [232, suelo], figuras: fig };
}

// la figura ya apagada: solo su contorno pálido a trazos
function b_jFantasma(R, x, suelo, col) {
  for (let y = suelo - 30; y <= suelo; y += 2) { const f = (y - suelo + 30) / 30, w = y < suelo - 21 ? 4 : 2.5 + f * 4; R.pset(Math.round(x - w), y, col); R.pset(Math.round(x + w), y, col); }
  R.anillo(x, suelo - 26, 4.4, col, 2);
}

// lo fijo del rollo: el tablero de madera con vetas, la lámpara, el tintero, los cálamos, el trapo, la regla, el cuchillo y la pómez
function b_jRolloFijo(R) {
  const { pset, rect, linea, disco, poligono } = R;
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const L = b_jLuz2(x, y), tabla = Math.floor((y + 4) / 26), ly = (y + 4) % 26, junta = ly === 0, veta = Math.sin(x * 0.05 + tabla * 3 + Math.sin(x * 0.013 + tabla) * 4 + ly * 0.55) > 0.7;
    let v = 0.4 + L * 5.6 + (veta ? -0.6 : 0) + (h(x >> 2, y, 50) - 0.5) * 0.4 + (ly === 1 ? 0.8 : 0) + (junta ? -2 : 0) + (b_jRuido(x, y, 24, 51 + tabla) - 0.5) * 0.6;
    const nudo = Math.hypot((x - 40 - tabla * 97 % 280) * 0.6, ly - 13); if (nudo < 4) v += (Math.floor(nudo) % 2 ? -0.8 : -0.3);
    pset(x, y, b_jTono(JR.madera, v, x, y));
  }
  // la sombra de la piel en el tablero
  for (let y = 22; y < 180; y++) { for (let x = b_jPX0 - 6; x < b_jPX0; x++) pset(x, y, b_jMez(R.pget(x, y), JK, 0.3)); for (let x = b_jPX1 + 1; x < b_jPX1 + 9; x++) pset(x, y, b_jMez(R.pget(x, y), JK, 0.45 - (x - b_jPX1) * 0.04)); }
  // la lámpara (cuerpo de barro de cerca, el pico con la llama a la izquierda)
  for (let j = -7; j <= 6; j++) for (let i = -16; i <= 14; i++) { if ((i / 15) ** 2 + (j / 7) ** 2 > 1) continue; const x = 24 + i, y = 46 + j; pset(x, y, b_jTono(JR.barro, 2.6 - j * 0.35 + (i < -6 && j < 0 ? 1.4 : 0) + (h(x, y, 52) - 0.5) * 0.5 + ((i * i + j * j * 4) < 30 && (i * i + j * j * 4) > 18 ? -0.8 : 0), x, y)); }
  disco(26, 45, 3, hex('#1a0c08')); disco(26, 45, 1.6, hex('#3a2010'));
  poligono([[6, 38], [14, 40], [14, 46], [8, 44]], (x, y) => b_jTono(JR.barro, 3.6 + (y < 41 ? 1 : 0), x, y));
  for (let i = -15; i <= 15; i++) pset(24 + i, 54, b_jMez(R.pget(24 + i, 54), JK, 0.5));
  // la regla, el cuchillo y la piedra pómez, a la izquierda
  for (let y = 70; y <= 160; y++) for (let x = 22; x <= 27; x++) pset(x, y, b_jTono(JR.madera, 3 + b_jLuz2(x, y) * 3 + (x === 22 ? 1 : 0) - (x === 27 ? 1.4 : 0) + ((y % 10) === 0 && x < 25 ? -1.2 : 0), x, y));
  for (let y = 71; y <= 161; y++) pset(28, y, b_jMez(R.pget(28, y), JK, 0.5));
  linea(8, 120, 14, 150, hex('#b8bcc4')); linea(9, 120, 15, 150, hex('#7a808a')); pset(9, 122, hex('#f0f2f6'));
  for (let k = 0; k < 10; k++) linea(14 + (k >> 2), 151 + k, 16 + (k >> 2), 151 + k, k % 3 ? hex('#5a3a1a') : hex('#7a5228'));
  for (let j = -4; j <= 4; j++) for (let i = -7; i <= 7; i++) { if ((i / 7) ** 2 + (j / 4.5) ** 2 > 1) continue; const x = 15 + i, y = 170 + j; pset(x, y, b_jTono(JR.piedra, 3.4 - j * 0.3 + (h(x, y, 53) > 0.7 ? -1.2 : 0), x, y)); }
  // a la derecha: el tintero de barro, el vaso con cálamos, un trapo con manchas de tinta
  b_jVasija(R, 296, 132, 11, 22, JR.barro, (x, y) => b_jLuz2(x, y) + 0.35, { cuello: 0.62, franja: true });
  disco(296, 112.5, 5, hex('#0c0808')); for (let i = -3; i <= 2; i++) pset(296 + i, 111, hex('#2a2a40')); pset(294, 111, hex('#8a8aaa'));
  for (let y = 60; y <= 84; y++) for (let x = 288; x <= 304; x++) pset(x, y, b_jTono(JR.barro, 1.6 + (b_jLuz2(x, y) + 0.3) * 3 + (x - 288) * -0.12 + (y === 60 ? 1.2 : 0) - (x === 288 || x === 304 ? 0.8 : 0), x, y));
  for (const [dx, dy, c] of [[-3, -22, '#c8b070'], [1, -26, '#b89a58'], [4, -19, '#d8c080'], [-1, -14, '#a88a48']]) { linea(296 + dx, 60, 296 + dx * 2, 60 + dy, hex(c)); pset(296 + dx * 2, 60 + dy, hex('#2a1e18')); }
  for (let y = 146; y <= 176; y++) for (let x = 282; x <= 318; x++) { const d = Math.hypot((x - 300) / 18, (y - 161) / 15) + (h(x >> 2, y >> 2, 54) - 0.5) * 0.2; if (d > 1) continue; const pl = Math.sin(x * 0.4 + y * 0.25); pset(x, y, b_jTono(JR.junco, 2 + (b_jLuz2(x, y) + 0.3) * 3 + pl * 0.9 - (d > 0.9 ? 1 : 0), x, y)); }
  for (const [x, y] of [[296, 158], [304, 164], [292, 168]]) { disco(x, y, 1.6, hex('#2a1e18')); }
}

// ─ el cielo de Enoc ─
// la estructura de las seis puertas del sol (vista general): x de la izquierda de cada arco
const b_jPuX = (i) => 205 + i * 19;

// una tinaja enorme de nube (los almacenes de los vientos): cuerpo, cuello, borde y una orla de borlones de nube
function b_jTinaja(R, cx, cy, w, alto) {
  const ry = alto * 0.4, rx = w / 2, cuelloY = cy - ry - alto * 0.12, cw = rx * 0.45;
  const forma = (x, y) => { const nx = (x - cx) / rx, ny = (y - cy) / ry; if (nx * nx + ny * ny <= 1) return [nx, ny]; if (y >= cuelloY && y <= cy - ry * 0.7 && Math.abs(x - cx) <= cw) return [(x - cx) / rx, -1]; return null; };
  for (let y = Math.floor(cuelloY - 3); y <= Math.ceil(cy + ry + 3); y++) for (let x = Math.floor(cx - rx - 3); x <= Math.ceil(cx + rx + 3); x++) {
    const f = forma(x, y), borla = !f && (forma(x - 2, y) || forma(x + 2, y) || forma(x, y - 2) || forma(x, y + 2)) && b_jRuido(x, y, 3, 60) > 0.5;
    if (!f && !borla) continue;
    const [nx, ny] = f ?? [(x - cx) / rx, (y - cy) / ry];
    let v = 3 - nx * 1.3 - ny * 1.4 + (b_jRuido(x, y, 4, 61) - 0.5) * 1.6 + (borla ? -0.6 : 0);
    if (f && nx * nx + ny * ny > 0.82 && nx * nx + ny * ny <= 1) v -= 0.8;
    if (f && Math.abs(ny - 0.2) < 0.07) v -= 1;   // el cordón que la ciñe
    R.pset(x, y, b_jTono(JR.nube, v, x, y));
  }
  for (let x = Math.round(cx - cw - 2); x <= Math.round(cx + cw + 2); x++) { R.pset(x, Math.round(cuelloY) - 1, JR.nube[6]); R.pset(x, Math.round(cuelloY), JR.nube[4]); }
  R.rect(Math.round(cx - cw + 1), Math.round(cuelloY) + 1, Math.round(cx + cw - 1), Math.round(cuelloY) + 2, JR.nube[0]);
  return [cx, Math.round(cuelloY)];
}

const b_jTinajas = [[28, 58, 40, 54], [70, 104, 26, 34], [250, 58, 36, 50], [212, 32, 24, 30]];

// el ángel guía: una silueta de luz con alas, SIN CARA, que flota (x: su centro, suelo: donde estaría el pie).
// o.dir 1 / −1 hacia dónde señala; o.senala false baja el brazo; o.alas 0–1 cuánto baten; o.halo: el resplandor que lo
// rodea, que se adapta al fondo (sobre la noche, un azul frío que aclara; sobre un muro, un atardecer o el alba, una luz
// cálida y suave, nunca un recuadro oscuro); false lo quita; un color hex('#…') lo fuerza. Devuelve [x, y] de la cabeza
export function b_angelLuz(R, x, suelo, t, o = {}) {
  const dir = o.dir ?? 1, al = o.alas ?? 1, y0 = Math.round(suelo - 4 + Math.sin(t * 2) * 1.5), aleteo = Math.sin(t * 2.6) * 0.18;
  const { pset, poligono, disco, linea } = R, L = JR.luz;
  if (o.halo !== false) c_haloLuz(R, x, y0 - 16, 26, t, typeof o.halo === 'number' ? o.halo : null);
  // las alas: dos alas llenas, con tres hileras de plumas (cobijas, secundarias y remeras), que se abren y baten
  for (const sd of [-1, 1]) { const fl = aleteo * 10 * al, sx = x + sd * 2, sy = y0 - 20;
    const P = [[sx, sy], [sx + sd * 6, sy - 9 - fl * 0.5], [sx + sd * 13, sy - 15 - fl], [sx + sd * 17, sy - 13 - fl], [sx + sd * 16, sy - 6 - fl * 0.6], [sx + sd * 13, sy + 2], [sx + sd * 9, sy + 8], [sx + sd * 4, sy + 9], [sx, sy + 4]];
    poligono(P, (xx, yy) => { const u = Math.abs(xx - sx) / 17, w = (yy - (sy - 15 - fl * u)) / 24, fila = w < 0.35 ? 5 : w < 0.6 ? 4 : 3, pluma = ((Math.abs(xx - sx) + Math.round(yy * 0.5)) % 4) === 0 ? -0.8 : 0; return b_jTono(L, fila + pluma + (b_jBay(xx, yy) > 0.85 ? 0.6 : 0), xx, yy); });
    for (let k = 0; k < 6; k++) { const ax = Math.round(sx + sd * (5 + k * 2.2)), ay = Math.round(sy + 8 - k * 1.6 - fl * k / 6); linea(ax, ay, ax + sd, ay + 3, L[2]); pset(ax + sd, ay + 4, L[3]); }
    linea(sx, sy, Math.round(sx + sd * 13), Math.round(sy - 15 - fl), L[6]);
  }
  // la túnica larga que se deshace abajo en luz, y la cabeza ovalada lisa (sin cara)
  poligono([[x - 3, y0 - 20], [x + 3, y0 - 20], [x + 6, y0 - 2], [x - 6, y0 - 2]], (xx, yy) => b_jTono(L, 4.6 - (yy - y0 + 20) * 0.08 + (xx - x) * -0.12 + (b_jBay(xx, yy) > 0.5 && Math.abs(xx - x) > 3 ? -0.8 : 0), xx, yy));
  for (let k = 0; k < 8; k++) pset(Math.round(x - 5 + h(k, Math.floor(t * 8), 70) * 10), y0 - 1 + Math.round(h(k, Math.floor(t * 8), 71) * 4), L[4]);
  disco(x, y0 - 24, 3.3, L[5]); disco(x - dir * 0.6, y0 - 24.6, 2.2, L[6]);
  linea(x - 2, y0 - 19, x + 2, y0 - 19, L[3]);
  // el brazo que señala el camino
  if (o.senala !== false) { const bx = x + dir * 2, by = y0 - 17; linea(bx, by, bx + dir * 8, by - 3, L[5]); linea(bx, by + 1, bx + dir * 8, by - 2, L[3]); pset(bx + dir * 9, by - 3, L[6]); }
  return [x, y0 - 24];
}
function b_jCielo(R, t, o) {
  const fondo = b_jCapa(R, 'cieloF', () => b_jCieloFondo(R)), frente = b_jCapa(R, 'cieloD', () => { R.llenar(b_jVACIO); b_jCieloFrente(R); });
  R.copiar(fondo);
  const { pset, linea, disco } = R;
  // las estrellas que titilan, en tres tamaños
  for (let k = 0; k < 170; k++) { const x = Math.round(h(k, 1, 80) * 319), y = Math.round(h(k, 2, 80) * 140); if (x > 276 && y < 46) continue; const tw = Math.sin(t * (1 + h(k, 3, 80) * 3) + k), tam = h(k, 4, 80);
    if (tam > 0.94) { const c = tw > 0 ? hex('#fff8e8') : hex('#c8d4ff'); pset(x, y, c); if (tw > -0.4) { pset(x - 1, y, hex('#8a98d0')); pset(x + 1, y, hex('#8a98d0')); pset(x, y - 1, hex('#8a98d0')); pset(x, y + 1, hex('#8a98d0')); } if (tw > 0.7) { pset(x - 2, y, hex('#4a5a9a')); pset(x + 2, y, hex('#4a5a9a')); pset(x, y - 2, hex('#4a5a9a')); pset(x, y + 2, hex('#4a5a9a')); } }
    else if (tam > 0.75) { pset(x, y, tw > -0.3 ? hex('#e8ecff') : hex('#7a88c0')); if (tw > 0.6) pset(x + 1, y, hex('#6a78b0')); }
    else if (tw > -0.5) pset(x, y, tam > 0.4 ? hex('#a8b4e0') : hex('#5a68a0')); }
  // las nubes de nebulosa: tres tonos, tres capas a tres velocidades
  for (let capa = 0; capa < 3; capa++) for (let k = 0; k < 3; k++) { const w = 22 + capa * 8 + k * 4, vel = 1.2 + capa * 1.8, x = Math.round(((h(k, capa, 81) * 400 + t * vel) % (320 + 2 * w)) - w), y = 20 + Math.round(h(k, capa + 7, 81) * 100);
    const cols = capa === 0 ? [hex('#141a3a'), hex('#1c2448'), hex('#242e58')] : capa === 1 ? [hex('#1a2048'), hex('#262e5c'), hex('#343e72')] : [hex('#22285a'), hex('#323c76'), hex('#48548e')];
    for (const [dx, dy, r, c] of [[-w * 0.4, 2, w * 0.3, 0], [0, 0, w * 0.38, 0], [w * 0.38, 2, w * 0.28, 0], [-w * 0.1, -1, w * 0.26, 1], [w * 0.2, 0, w * 0.2, 1], [-w * 0.05, -3, w * 0.14, 2]]) {
      const cx = x + dx, cy = y + dy; for (let j = -Math.ceil(r * 0.45); j <= Math.ceil(r * 0.45); j++) for (let i = -Math.ceil(r); i <= Math.ceil(r); i++) { if ((i / r) ** 2 + (j / (r * 0.45)) ** 2 > 1) continue; const px = Math.round(cx + i), py = Math.round(cy + j); if (px > 274 && py < 48) continue; if (((px + py) & 1) || c > 0) pset(px, py, cols[c]); } } }
  // una estrella fugaz de vez en cuando
  { const c = Math.floor(t / 5), u = (t / 5 - c) * 5; if (u < 0.6) { const x0 = 60 + h(c, 1, 82) * 160, y0 = 24 + h(c, 2, 82) * 30, x = x0 - u * 80, y = y0 + u * 30; for (let k = 0; k < 10; k++) pset(Math.round(x + k * 2), Math.round(y - k * 0.75), k < 2 ? hex('#ffffff') : k < 5 ? hex('#b8c8ff') : hex('#5a6aa8')); } }
  // los caminos de la luna: la órbita punteada, las fases en pálido y la luna que la recorre
  const lu = o.luna ?? ((t * 0.04) % 1), OC = [140, 62], ORX = 74, ORY = 20;
  for (let k = 0; k < 120; k++) { if (k % 3) continue; const a = k / 120 * Math.PI * 2; pset(Math.round(OC[0] + Math.cos(a) * ORX), Math.round(OC[1] + Math.sin(a) * ORY), hex('#5a6aa8')); }
  for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2 + Math.PI / 8; b_jLunaFase(R, Math.round(OC[0] + Math.cos(a) * ORX), Math.round(OC[1] + Math.sin(a) * ORY), 2.4, k / 8, true); }
  const al = lu * Math.PI * 2, lx = Math.round(OC[0] + Math.cos(al) * ORX), ly = Math.round(OC[1] + Math.sin(al) * ORY);
  R.halo(lx, ly, 13, [hex('#1e2a5c'), hex('#2c3c78'), hex('#3e5292')], 1); b_jLunaFase(R, lx, ly, 6, lu, false);
  // lo de delante: la tierra, el camino, las puertas y las tinajas
  b_jEncima(R, frente);
  // la puerta encendida: el sol que asoma por el arco y los rayos que giran
  const pu = o.puerta ?? 2; let sol = null;
  if (pu >= 0 && pu <= 5) { const x0 = b_jPuX(pu), sx = x0 + 9, sy = 136 + Math.round(Math.sin(t * 0.8) * 1);
    for (let k = 0; k < 14; k++) { const a = -Math.PI / 2 + (k - 6.5) * 0.2 + Math.sin(t * 0.6) * 0.08, r0 = 14, r1 = 30 + (k % 3) * 10 + Math.sin(t * 2 + k) * 4; if (k % 2) continue;
      for (let r = r0; r < r1; r++) { const px = Math.round(sx + Math.cos(a) * r), py = Math.round(sy + Math.sin(a) * r * 0.9); if (px > 274 && py < 48) continue; if (((px + py) & 1) || r < r0 + 6) pset(px, py, b_jMez(R.pget(px, py), hex('#ffd070'), 0.45 - (r - r0) / (r1 - r0) * 0.35)); } }
    R.recorte([x0 + 2, 103, x0 + 16, 145]);
    for (let y = 103; y <= 145; y++) for (let x = x0 + 2; x <= x0 + 16; x++) if (b_jEnArco(x - x0, y)) pset(x, y, b_jTono(JR.oro, 2 + (y - 100) / 45 * 2.6 + Math.sin(t * 2 + y * 0.3) * 0.2, x, y));
    disco(sx, sy, 7.5, hex('#ffb040')); disco(sx, sy, 6.5, hex('#ffe08a')); disco(sx - 1, sy - 1, 4, hex('#fff8d8'));
    for (let x = x0 + 2; x <= x0 + 16; x++) for (let y = 140; y <= 145; y++) if (((x + y + Math.floor(t * 3)) % 3) !== 0) pset(x, y, b_jTono(JR.nube, 5.2 + (y - 140) * 0.2, x, y));
    R.recorte(null); sol = [sx, sy];
    for (const xx of [x0, x0 + 1, x0 + 17, x0 + 18]) for (let y = 103; y <= 146; y++) pset(xx, y, b_jMez(R.pget(xx, y), hex('#ffd070'), 0.35));
  }
  // los almacenes de los vientos: la tapa que se levanta y los remolinos que salen de la boca
  const vi = o.vientos ?? 0.6;
  b_jTinajas.forEach(([cx, cy, w, alto], j) => { const bocaY = Math.round(cy - alto * 0.4 - alto * 0.12), cw = w * 0.225, sube = Math.round(vi * 4 + Math.sin(t * 5 + j) * vi * 1.5);
    { const ty = bocaY - 3 - sube, tx = cx + Math.round(Math.sin(t * 3 + j) * vi); for (const [dx, dy, r, c] of [[-cw * 0.6, 1, cw * 0.55, 3], [cw * 0.6, 1, cw * 0.5, 3], [0, 0, cw * 0.75, 4], [-cw * 0.2, -1, cw * 0.45, 5], [-cw * 0.35, -2, cw * 0.2, 6]]) disco(tx + dx, ty + dy, Math.max(1.2, r), JR.nube[c]); }
    if (vi > 0) for (let k = 0; k < 34; k++) { const u = ((t * (0.35 + vi * 0.3) + k / 34) % 1), dirx = cx < 160 ? 1 : -1, r = u * (18 + vi * 26), a = u * 7 + j + k * 0.7;
      const px = Math.round(cx + dirx * u * (30 + vi * 30) + Math.cos(a) * r * 0.35), py = Math.round(bocaY - 3 - u * 16 + Math.sin(a) * r * 0.3); if (px > 274 && py < 48) continue; if (py < 23 && px < 178) continue; if (u > vi + 0.15) continue;
      const cc = u < 0.4 ? hex('#f0f6ff') : u < 0.7 ? hex('#b8c8ec') : hex('#7a8ac0'); pset(px, py, cc); pset(px + Math.round(Math.cos(a + 1.6) * 1.4), py + Math.round(Math.sin(a + 1.6)), cc); if (k % 2 === 0) pset(px - dirx, py + 1, hex('#8494c8')); } });
  // el camino de luz: chispas que corren hacia las puertas; las luces de los pueblos de la tierra
  for (let k = 0; k < 40; k++) { const x = Math.round(((h(k, 1, 83) * 210 + t * (18 + h(k, 2, 83) * 16)) % 212)), y = 147 + Math.round(h(k, 3, 83) * 6); pset(x, y, k % 4 ? hex('#fff4c8') : hex('#ffffff')); if (k % 5 === 0) pset(x - 1, y, hex('#f0d890')); }
  for (let k = 0; k < 16; k++) { const x = Math.round(h(k, 1, 84) * 300 + 8), y = b_jTierraY(x) + 4 + Math.round(h(k, 2, 84) * 10); if (y > 179) continue; if (Math.sin(t * (2 + h(k, 3, 84) * 3) + k) > -0.3) pset(x, y, k % 3 ? hex('#f0a040') : hex('#ffd27a')); }
  // el ángel guía
  let angel = null; if (o.angel !== false) angel = b_angelLuz(R, o.angel ?? 150, 150, t, { dir: o.angelDir ?? 1 });
  return { suelo: 150, angel, puertas: [0, 1, 2, 3, 4, 5].map((i) => [b_jPuX(i) + 9, 124]), sol, luna: [lx, ly] };
}

// el hueco de un arco de puerta (vista general; i: x dentro de la puerta 0–18)
const b_jEnArco = (i, y) => i >= 2 && i <= 16 && y <= 146 && (y >= 110 || (i - 9) ** 2 + (y - 110) ** 2 <= 7.5 * 7.5);

// la curva de la tierra
const b_jTierraY = (x) => Math.round(160 + ((x - 120) / 210) ** 2 * 26);

// la luna con su fase (f 0–1: nueva, creciente, llena, menguante); palida: el fantasma de la órbita
function b_jLunaFase(R, cx, cy, r, f, palida) {
  const luz = palida ? hex('#6a78b0') : hex('#f4f0d8'), luzS = palida ? hex('#4a5890') : hex('#c8c4b0'), osc = palida ? hex('#2a3466') : hex('#2a3060');
  const k = Math.cos(f * Math.PI * 2);   // 1 nueva, −1 llena
  for (let j = -Math.ceil(r); j <= Math.ceil(r); j++) for (let i = -Math.ceil(r); i <= Math.ceil(r); i++) {
    const d = i * i + j * j; if (d > r * r) continue; const xr = Math.sqrt(Math.max(0, r * r - j * j)), lim = k * xr;
    const lado = f < 0.5 ? i > lim : i < -lim;   // la parte iluminada
    R.pset(cx + i, cy + j, lado ? (palida || (i + j) % 5 ? luz : luzS) : osc);
  }
  if (!palida) { R.pset(cx - 1, cy - 2, hex('#d8d4bc')); R.pset(cx + 2, cy + 1, hex('#d8d4bc')); }
}

// el fondo del cielo: degradado tramado, la Vía Láctea y su polvo, el resplandor del alba por el este y la tierra
function b_jCieloFondo(R) {
  const { pset, poligono } = R;
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const d = (x * 0.447 + y * 0.894 - 107) / 1;   // distancia a la diagonal de la Vía Láctea
    const banda = Math.max(0, 1 - Math.abs(d) / 26) * (x > 260 && y < 50 ? 0.3 : 1), polvo = b_jRuido(x, y, 7, 90) > 0.62 && Math.abs(d) < 10 ? 1 : 0;
    let v = 0.6 + (y / 160) * 4.2 + banda * 1.6 - polvo * 1.4 + (b_jRuido(x, y, 18, 91) - 0.5) * 0.8;
    let c = b_jTono(JR.cielo, v, x, y);
    if (banda > 0.3 && h(x, y, 92) > 0.93) c = hex('#8a96c8');
    const alba = Math.max(0, 1 - Math.hypot(x - 262, (y - 140) * 1.6) / 120); if (alba > 0) c = b_jMez(c, hex('#6a3a6a'), alba * 0.6);
    pset(x, y, c);
  }
  // la tierra: el arco con el borde de aire, montañas nevadas, el mar con el reflejo de la luna
  for (let x = 0; x < 320; x++) { const yt = b_jTierraY(x);
    for (let y = yt - 3; y < 180; y++) { if (y < yt) { pset(x, y, b_jMez(R.pget(x, y), hex('#5a8ad0'), 0.5 - (yt - y) * 0.13)); continue; }
      const mar = b_jRuido(x, y * 2, 26, 93) > 0.55, d = y - yt;
      pset(x, y, mar ? b_jTono(JR.azul, 1.6 - d * 0.08 + (((x + y * 3) % 11) === 0 ? 1.2 : 0), x, y) : b_jTono(JR.tierra, 1.6 - d * 0.1 + (b_jRuido(x, y, 5, 94) - 0.5) * 1, x, y)); } }
  for (let k = 0; k < 14; k++) { const mx = 8 + k * 23 + Math.round(h(k, 1, 95) * 10), yt = b_jTierraY(mx), mh = 4 + Math.round(h(k, 2, 95) * 6), mw = 6 + Math.round(h(k, 3, 95) * 6);
    poligono([[mx - mw, yt + 1], [mx, yt - mh], [mx + mw, yt + 1]], (x, y) => y < yt - mh + 3 ? hex('#c8d4ec') : x < mx ? hex('#2a3448') : hex('#1a2032')); }
}

// lo de delante del cielo (sobre b_jVACIO): el camino de luz, las seis puertas sobre su banco de nubes y las tinajas
function b_jCieloFrente(R) {
  const { pset, rect } = R;
  // el camino de luz: una cinta de nube luminosa (arriba y ~147, abajo ~154) con borlones, vetas y su resplandor
  for (let x = 0; x <= 214; x++) { const top = 147 - Math.round(b_jRuido(x, 0, 5, 96) * 2.4), bot = 153 + Math.round(b_jRuido(x, 9, 6, 97) * 3);
    for (let y = 138; y <= 166; y++) {
      if (y >= top && y <= bot) { const f = (y - top) / Math.max(1, bot - top), v = 6.4 - Math.abs(f - 0.3) * 4.2 + (b_jRuido(x * 0.6, y * 2, 4, 98) - 0.5) * 1.8 - (y === bot ? 1.4 : 0) + (y === top ? 0.6 : 0);
        pset(x, y, b_jTono(JR.oro, Math.max(2.6, v), x, y)); continue; }
      const d = y < top ? top - y : y - bot; if (d <= 7 && (1 - d / 8) * (y < top ? 0.7 : 1) > b_jBay(x, y) + 0.25) pset(x, y, d > 4 ? hex('#3a4a8a') : d > 2 ? hex('#7a7aa8') : hex('#c8a870'));
    } }
  // el banco de nubes de las puertas
  for (let x = 196; x < 320; x++) for (let y = 138; y <= 160; y++) { const top = 144 - Math.round(b_jRuido(x, 0, 7, 100) * 6 + (x - 196) * 0.02); if (y < top) continue; pset(x, y, b_jTono(JR.nube, 5 - (y - top) * 0.35 + (b_jRuido(x, y, 4, 101) - 0.5) * 1.6, x, y)); }
  // las seis puertas: pilares de piedra clara, arcos, un entablamento con estrellas
  for (let y = 94; y <= 146; y++) for (let x = 203; x <= 318; x++) {
    const i = Math.floor((x - 205) / 19), lx = x - b_jPuX(Math.max(0, Math.min(5, i)));
    if (y < 103) { const v = 3.4 + (y === 94 ? 1.2 : 0) + (y === 102 ? -1.4 : 0) + (y === 96 ? -1 : 0) + ((y === 99) && (x % 6 === 0) ? 2 : 0); pset(x, y, b_jTono(JR.luz, v + (h(x >> 1, y, 102) - 0.5) * 0.6 - (x - 203) * 0.006, x, y)); continue; }
    if (i >= 0 && i <= 5 && b_jEnArco(lx, y)) { pset(x, y, b_jTono(JR.azul, 1.2 + (y - 103) * 0.03 + (h(x, y, 103) > 0.97 ? 3 : 0), x, y)); continue; }
    const cerca = i >= 0 && i <= 5 && (b_jEnArco(lx - 1, y) || b_jEnArco(lx + 1, y) || b_jEnArco(lx, y - 1)), sil = (y - 103) % 6 === 5;
    pset(x, y, b_jTono(JR.luz, 2.6 + (cerca ? -1.2 : 0) + (sil ? -0.8 : 0) + (h(x >> 1, y >> 1, 104) - 0.5) * 0.7 - (x - 203) * 0.006, x, y));
  }
  for (let x = 202; x <= 319; x++) { pset(x, 93, JR.luz[6]); pset(x, 92, JR.luz[2]); }
  // las tinajas de los vientos
  for (const [cx, cy, w, alto] of b_jTinajas) b_jTinaja(R, cx, cy, w, alto);
}

// las puertas de cerca: seis arcos de y 70 a 150 (x de la izquierda de cada puerta)
const b_jPgX = (i) => 14 + i * 49;

const b_jEnArcoG = (i, y) => i >= 6 && i <= 42 && y <= 152 && (y >= 88 || (i - 24) ** 2 + (y - 88) ** 2 <= 18.5 * 18.5);

function b_jPuertas(R, t, o) {
  R.copiar(b_jCapa(R, 'puertasF', () => b_jPuertasFijo(R)));
  const { pset, disco } = R, pu = o.puerta ?? 2;
  // el cielo de encima del entablamento (y 15–45): la Vía Láctea en diagonal, jirones de nebulosa de tres tonos a tres
  // velocidades, estrellas de tres tamaños y una estrella fugaz de vez en cuando (la esquina de Atom y la barra del año,
  // tranquilas)
  a_cieloPuertasG(R, t);
  // las estrellas de arriba y de los huecos
  for (let k = 0; k < 90; k++) { const x = Math.round(h(k, 1, 110) * 319), y = Math.round(h(k, 2, 110) * 150); if (x > 274 && y < 48) continue; const c = R.pget(x, y); if (!(y < 44 || b_jEnArcoG(x - b_jPgX(Math.floor((x - 14) / 49)), y))) continue; if (Math.sin(t * (1 + h(k, 3, 110) * 3) + k) > -0.2) pset(x, y, h(k, 4, 110) > 0.8 ? hex('#fff8e8') : hex('#8a98d0')); }
  let sol = null;
  if (pu >= 0 && pu <= 5) {
    const x0 = b_jPgX(pu), sx = x0 + 24, sale = o.sale ?? Math.min(1, 0.35 + t * 0.06), sy = Math.round(170 - sale * 52);
    // dentro del arco: el alba dorada y el sol que sube
    for (let y = 68; y <= 152; y++) for (let x = x0 + 6; x <= x0 + 42; x++) { if (!b_jEnArcoG(x - x0, y)) continue; const g = Math.hypot(x - sx, (y - sy) * 0.8);
      let c = b_jTono(JR.oro, 1.2 + (y - 68) / 84 * 3 + Math.max(0, 1 - g / 40) * 2.4, x, y);
      if (g < 16) c = g < 12 ? (g < 7 ? hex('#fffbe8') : hex('#fff0b0')) : hex('#ffd060');
      pset(x, y, c); }
    for (let x = x0 + 6; x <= x0 + 42; x++) { const top = 140 + Math.round(b_jRuido(x, 1, 6, 111) * 5 + Math.sin(t + x * 0.2)); for (let y = top; y <= 152; y++) pset(x, y, b_jTono(JR.oro, 5.6 - (y - top) * 0.3, x, y)); }
    // los rayos en abanico hacia delante, que doran las nubes y los pilares
    for (let k = 0; k < 7; k++) { const a = Math.PI * 0.5 + (k - 3) * 0.36 + Math.sin(t * 0.7 + k) * 0.03, ancho = 0.1 + (k % 2) * 0.05;
      for (let r = 20; r < 150; r++) for (let s = -ancho; s <= ancho; s += 0.6 / r) { const px = Math.round(sx + Math.cos(a + s) * r * 1.6), py = Math.round(118 + Math.sin(a + s) * r * 0.5); if (py > 179 || px < 0 || px > 319) continue; if (((px + py + Math.floor(t * 4)) & 1)) continue;
        pset(px, py, b_jMez(R.pget(px, py), hex('#ffd070'), 0.32 * (1 - r / 150))); } }
    for (let y = 70; y <= 152; y++) for (const xx of [x0 + 2, x0 + 3, x0 + 4, x0 + 44, x0 + 45, x0 + 46]) pset(xx, y, b_jMez(R.pget(xx, y), hex('#ffd070'), 0.3));
    sol = [sx, sy];
  }
  // los números de las puertas, en la clave
  if (o.numeros !== false) for (let i = 0; i < 6; i++) { const x = b_jPgX(i) + 24; R.numero(String(i + 1), x + 1, 80, { centro: true, color: i === pu ? hex('#7a3a10') : hex('#3a4470'), sombra: false }); }
  // el suelo de nubes: tres capas a tres velocidades
  for (let capa = 0; capa < 3; capa++) { const y0 = 148 + capa * 9, vel = 3 + capa * 4;
    for (let x = 0; x < 320; x++) { const xx = x + t * vel, top = y0 + Math.round(b_jRuido(xx, capa, 9 - capa * 2, 112 + capa) * 7);
      for (let y = top; y < 180; y++) { if (capa < 2 && y > y0 + 14) break; const v = 5.4 - capa * 0.7 - (y - top) * 0.28 + (b_jRuido(xx, y, 4, 115) - 0.5) * 1.2; pset(x, y, b_jTono(JR.nube, v, x, y)); } } }
  if (sol) for (let x = sol[0] - 50; x <= sol[0] + 50; x++) for (let y = 150; y < 180; y++) { const g = 1 - Math.hypot((x - sol[0]) / 50, (y - 152) / 30); if (g > 0 && g > b_jBay(x, y) * 0.8) pset(x, y, b_jMez(R.pget(x, y), hex('#ffc860'), 0.3 * g + 0.1)); }
  if (o.angel != null && o.angel !== false) b_angelLuz(R, o.angel, 164, t, { dir: o.angelDir ?? 1 });
  return { suelo: 164, puertas: [0, 1, 2, 3, 4, 5].map((i) => [b_jPgX(i) + 24, 110]), sol };
}
// lo fijo de las puertas de cerca: el cielo de la noche al alba, el entablamento, los pilares y los huecos
function b_jPuertasFijo(R) {
  const { pset } = R;
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const i = Math.max(0, Math.min(5, Math.floor((x - 14) / 49))), lx = x - b_jPgX(i);
    if (y < 46 || y > 152 || x < 14 || x > 316) { const v = 0.6 + y / 150 * 4.4 + (b_jRuido(x, y, 16, 120) - 0.5) * 0.9; pset(x, y, b_jMez(b_jTono(JR.cielo, v, x, y), hex('#6a3a6a'), Math.max(0, (y - 20) / 160) * 0.5)); continue; }
    if (y < 64) {   // el entablamento: cornisa, friso con estrellas de ocho puntas en relieve, arquitrabe
      let v = 3.4 + (y === 46 ? 1.6 : 0) + (y === 47 ? 0.6 : 0) + (y === 50 ? -1.6 : 0) + (y === 62 ? -1.4 : 0) + (y === 63 ? -2 : 0);
      if (y > 51 && y < 60) { const sx = ((x - 14) % 24) - 12, sy = y - 55.5, d = Math.abs(sx) + Math.abs(sy), d2 = Math.max(Math.abs(sx), Math.abs(sy)); if (d < 5 || d2 < 3) v += (sx + sy < 0 ? 1.4 : -0.8); }
      pset(x, y, b_jTono(JR.luz, v + (h(x >> 1, y, 121) - 0.5) * 0.5, x, y)); continue; }
    if (b_jEnArcoG(lx, y)) { const v = 0.8 + (y - 64) / 90 * 2.6 + (b_jRuido(x, y, 10, 122) - 0.5) * 0.9; pset(x, y, b_jTono(JR.azul, v, x, y)); continue; }
    // los pilares: sillares de piedra clara, el intradós del arco en sombra, la clave más clara
    const cerca = b_jEnArcoG(lx - 1, y) || b_jEnArcoG(lx + 1, y) || b_jEnArcoG(lx, y - 1) || b_jEnArcoG(lx - 2, y) || b_jEnArcoG(lx + 2, y), fila = Math.floor((y - 64) / 9), junta = (y - 64) % 9 === 8 || ((lx + (fila & 1) * 6) % 12 === 0 && (lx < 6 || lx > 42));
    const clave = lx > 18 && lx < 30 && y < 72, pilar = lx < 6 || lx > 42, imposta = pilar && y >= 84 && y <= 89, estria = pilar && y > 89 && y < 146 && (lx === 2 || lx === 46);
    let v = 3.4 + (cerca ? (lx < 24 ? 0.8 : -1.4) : 0) + (junta && !imposta ? -1.4 : 0) + (clave ? 1 : 0) + (imposta ? (y === 84 ? 1.6 : y === 89 ? -1.8 : 0.7) : 0) + (estria ? -1 : 0) + (h(fila, lx >> 3, 123) - 0.5) * 0.8 + (h(x, y, 124) - 0.5) * 0.5 + (lx === 0 || lx === 48 ? -1 : 0);
    pset(x, y, b_jTono(JR.luz, v, x, y));
  }
}

// la paleta propia de C: la tarde rosada del Hermón, la noche azul de la cima, el día de la cima con las ruinas, la aldea
// de adobe, la forja, el trigo y el rastrojo, el río al anochecer y el palacio de cristal y fuego
const c_r = (a) => a.map(hex);

const c_P = {
  cieloTarde: c_r(['#262248', '#30285a', '#423068', '#5c3a72', '#7e4676', '#a45474', '#c86a6e', '#e2866a', '#f2a46c', '#f8c27c']),
  nubeTarde: c_r(['#6a3e6a', '#b05e78', '#f0a088']), nubeTardeAlta: c_r(['#80507a', '#c0708a', '#f8b890']),
  rocaT: c_r(['#3a2e4c', '#4c3a58', '#644866', '#7e5a6c', '#9c6e72', '#b88478']), nieveT: c_r(['#7a7aa8', '#9c96bc', '#c4b0cc', '#ecc8cc', '#fbe0da', '#fff2ea']),
  monteT: c_r(['#2e2c3c', '#3c3844', '#4a4448', '#5c5448', '#706448']), colinaT: c_r(['#2a2a30', '#36342e', '#454030', '#5a5034', '#74643a']),
  campoT: c_r(['#6a5a3a', '#8a7444', '#a88a50', '#c8a25e', '#e0b870']), verdeT: c_r(['#3c4430', '#4c5634', '#5e683a']),
  sendaT: c_r(['#5a4232', '#6e543c', '#86684a', '#a07e58', '#b89468']), hierba: hex('#6e7a3a'), hierbaS: hex('#4a5430'), hierbaL: hex('#b0a050'),
  piedraT: c_r(['#3e3440', '#5a4a4c', '#7a6458', '#a08470']), adobeT: c_r(['#6a4a3e', '#8a6248', '#a87a56', '#c89668']),
  rioT: c_r(['#5a4a72', '#8a6a86', '#c08a8a', '#f0b496']),
  cieloNoche: c_r(['#06081a', '#0a0e26', '#0e1432', '#131a3e', '#1a224c', '#222a5a', '#2c3468', '#3a4074']),
  nubeNoche: c_r(['#2e3462', '#4a5286', '#6e78a8', '#9aa4cc', '#c4cce6']), nieveN: c_r(['#b8c4ee', '#8e9ad0', '#6c78b2', '#4e588e', '#363e6c']),
  rocaN: c_r(['#1e1e34', '#2c2c46', '#3c3c58', '#545470']), picoN: c_r(['#1c2244', '#283058', '#3a4470', '#8a96c8', '#b8c4e8']),
  cieloDia: c_r(['#2e74c8', '#3a84d6', '#4a96e0', '#5ea8e8', '#74b8ee', '#8ec8f0', '#a8d6f2', '#c4e2f2']),
  nubeDia: c_r(['#a8c8e6', '#d8eaf8', '#ffffff']), nieveD: c_r(['#ffffff', '#e4ecf6', '#c4d0e4', '#98a8c8', '#7484aa']),
  rocaD: c_r(['#4a4440', '#6a605a', '#8a7e72', '#aa9e8c']), calizaT: c_r(['#6e5e48', '#8e7a5c', '#b09c74', '#d0bc92', '#e8d8b0', '#f6ecd0']),
  picoD: c_r(['#6a7ea4', '#8a9cbe', '#b0bed6', '#dce4f0', '#ffffff']),
  monteD: c_r(['#6a7a9c', '#7c8cac', '#94a2be', '#b4c0d6', '#e2e8f2', '#ffffff']), colinaD: c_r(['#5a6a48', '#6e7e52', '#86925e', '#a0a670', '#bab884']),
  adobe: c_r(['#7a5638', '#966c46', '#b08454', '#c89e68', '#dcb67e', '#ecd09a']), tierra: c_r(['#6a5038', '#82644a', '#9a7a58', '#b49270', '#c8a884']),
  piedraD: c_r(['#4a4038', '#665a4c', '#867862', '#a6967c']), madera: c_r(['#3a2818', '#543a22', '#6e4e2e', '#8a6640']), junco: hex('#5a6a3a'), juncoL: hex('#8a9a52'),
  paja: c_r(['#7a6436', '#9a804a', '#b89c5c', '#d4ba78']), muroF: c_r(['#3e3632', '#544a42', '#6a5e52', '#827462', '#9a8a74']),
  trigo: c_r(['#8a6a34', '#b08a42', '#d0a852', '#e8c468', '#f6dc8e']), rastrojo: c_r(['#5e4430', '#7a5a3e', '#98774e', '#b89a68']),
  gigante: c_r(['#44486a', '#525674', '#626680', '#8a8aa4']), polvo: c_r(['#a08868', '#b8a07c', '#d0bc98']),
  olivo: c_r(['#3a4a3a', '#4e6048', '#687a5a', '#8a9a74', '#a8b48e']), tronco: c_r(['#3a2e26', '#54443a', '#6e5c4c']),
  cieloRio: c_r(['#10142e', '#161c3c', '#20264c', '#2e305a', '#443a66', '#5e446e', '#7e4e72', '#a45a70', '#c8706c', '#e08e6c']),
  monteR: c_r(['#1a1e38', '#242a48', '#30385a', '#44506e', '#6a7aa4', '#9aaad0', '#c4d0ee']), orillaR: c_r(['#141a24', '#1c2430', '#26302e', '#323e34', '#465238']),
  piedraR: c_r(['#24283a', '#383c52', '#525670', '#747890']),
  cristal: c_r(['#3a5a7a', '#5a86a8', '#8ab8d4', '#b8e0f0', '#e4f6ff']), hielo: c_r(['#4a5a86', '#6a80aa', '#90a8cc', '#bcd0ea', '#e6f0ff']),
  fuego: c_r(['#6a1a14', '#a8301c', '#e0601e', '#ffa030', '#ffd860', '#fff6c0']), luzP: c_r(['#fff0c0', '#fff8e6', '#ffffff']),
  techoP: c_r(['#0a0a1e', '#121430', '#1c1e44', '#282a58']), oro: c_r(['#7a5014', '#b07a1e', '#e0b030', '#fae080']),
  piel: hex('#c08a5a'), pielS: hex('#8a5e3a'), pelo: hex('#2a1e18'), luciernaga: hex('#e8f070'), enea: hex('#5a3a22'), eneaL: hex('#7a5232'),
  humo: c_r(['#8a8494', '#aaa4b0', '#cac6cc']),
};
c_P.ropa = c_r(['#e8e0cc', '#c8a060', '#8a5a3a', '#6a7a9a', '#a85a40', '#5a7a5a', '#d8c8a0']);

const c_B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

// umbral de trama ordenada 4 × 4 (0–1)
const c_u = (x, y) => c_B4[((y & 3) << 2) | (x & 3)];

const c_lim = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

const c_suave = (v) => { v = c_lim(v); return v * v * (3 - 2 * v); };

// mezcla de dos colores (a = 0, el primero; a = 1, el segundo)
function c_mezcla(c1, c2, a) {
  const r1 = c1 & 255, g1 = (c1 >>> 8) & 255, b1 = (c1 >>> 16) & 255;
  return (0xff000000 | (Math.round(b1 + (((c2 >>> 16) & 255) - b1) * a) << 16) | (Math.round(g1 + (((c2 >>> 8) & 255) - g1) * a) << 8) | Math.round(r1 + ((c2 & 255) - r1) * a)) >>> 0;
}

// píxel directo en el búfer (redondea y descarta lo de fuera)
const c_ps = (B, x, y, c) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && x < 320 && y >= 0 && y < 180) B[y * 320 + x] = c; };

// aclara (o tiñe) el píxel que ya hay con el color c en proporción a
function c_aclara(R, x, y, c, a) { x = Math.round(x); y = Math.round(y); if (x < 0 || x > 319 || y < 0 || y > 179) return; const B = R.buf, i = y * 320 + x; B[i] = c_mezcla(B[i], c, a); }

// un color de una rampa con trama: f de 0 a 1
const c_rampa = (P, f, x, y) => P[Math.max(0, Math.min(P.length - 1, Math.floor(f * (P.length - 1) + c_u(x, y))))];

const c_calma = (x, y) => (x >= 16 && x <= 174 && y <= 22) || (x >= 272 && y <= 48);
// las capas fijas de C: lo que no se mueve se pinta una vez en un búfer de R.nuevo() y se copia en cada fotograma.
// Mientras se dibuja, los colores centinela marcan lo que se pinta en cada fotograma: c_CIELO (cat 1), c_CAMPO (2),
// c_AGUA (3); dibuja(marca) puede llamar a marca(n) para que lo que no cambie desde ese momento quede con la cat n (lo
// lejano: colinas por detrás de los gigantes). Devuelve { b, cat, info }
const c_CIELO = 0x01020301, c_CAMPO = 0x01020302, c_AGUA = 0x01020303;

const c_capas = new Map();

function c_capa(R, clave, dibuja) {
  let c = c_capas.get(clave);
  if (!c) {
    const b = R.nuevo(), prev = R.usar(b), cat = new Uint8Array(57600), fotos = [];
    b.fill(c_CIELO);
    const info = dibuja((n) => fotos.push([n, b.slice()]));
    for (let k = fotos.length - 1; k >= 0; k--) { const [n, f] = fotos[k]; for (let i = 0; i < 57600; i++) if (b[i] === f[i]) cat[i] = n; }
    for (let i = 0; i < 57600; i++) { const v = b[i]; if (v === c_CIELO) cat[i] = 1; else if (v === c_CAMPO) cat[i] = 2; else if (v === c_AGUA) cat[i] = 3; else continue; b[i] = 0xff000000; }
    R.usar(prev); c = { b, cat, info }; c_capas.set(clave, c);
  }
  R.copiar(c.b);
  return c;
}

// el cielo de cada fotograma en los píxeles de cat 1 por encima de ymax: degradado tramado de la rampa P (de arriba al
// horizonte) con el resplandor de un sol (sol [x, y, radio, fuerza]) que sube los tonos a su alrededor
function c_cielo(R, cat, ymax, P, sol = null) {
  const B = R.buf, n = P.length - 1;
  for (let y = 0; y < ymax; y++) { const f0 = y / (ymax - 1), fila = y * 320;
    for (let x = 0; x < 320; x++) { const i = fila + x; if (cat[i] !== 1) continue; let f = f0;
      if (sol) { const d = Math.hypot(x - sol[0], (y - sol[1]) * 1.5); if (d < sol[2]) f += (1 - d / sol[2]) ** 2 * sol[3]; }
      B[i] = P[Math.max(0, Math.min(n, Math.floor(f * n + c_u(x, y))))]; } }
}

// disco que solo pinta en el cielo (cat 1) y fuera de las zonas tranquilas
function c_discoC(B, cat, cx, cy, r, c, libre = false) {
  const y0 = Math.max(0, Math.floor(cy - r)), y1 = Math.min(179, Math.ceil(cy + r)), x0 = Math.max(0, Math.floor(cx - r)), x1 = Math.min(319, Math.ceil(cx + r)), r2 = r * r;
  for (let y = y0; y <= y1; y++) { const dy = y + 0.5 - cy, f = y * 320; for (let x = x0; x <= x1; x++) { const dx = x + 0.5 - cx; if (dx * dx + dy * dy <= r2 && cat[f + x] === 1 && (libre || !c_calma(x, y))) B[f + x] = c; } }
}

// nube de tres tonos (sombra, cuerpo, luz) con la base plana, solo en el cielo; ap < 1 la aplasta; luzIz: la luz viene de
// la izquierda (el sol de la tarde)
function c_nube(B, cat, cx, cy, w, sem, c, ap = 1, luzIz = true) {
  const n = 4 + Math.round(w / 12), bolas = [];
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n - 0.5, r = w * (0.14 + 0.16 * Math.cos(u * Math.PI) + 0.07 * h(i, sem, 611)) * ap; bolas.push([cx + u * w * 0.86, cy - r * 0.45 + (h(i, sem, 612) - 0.5) * w * 0.06 * ap, r]); }
  const lx = luzIz ? -1 : 1;
  for (const [x, y, r] of bolas) c_discoC(B, cat, x, y + 1, r, c[0]);
  for (const [x, y, r] of bolas) c_discoC(B, cat, x, y, r * 0.95, c[1]);
  for (const [x, y, r] of bolas) c_discoC(B, cat, x + lx * r * 0.3, y - r * 0.35, r * 0.6, c[2]);
  const y0 = Math.round(cy + w * 0.08 * ap); if (y0 > 0 && y0 < 180) for (let x = Math.max(0, Math.round(cx - w * 0.45)); x <= Math.min(319, Math.round(cx + w * 0.45)); x++) { const i = y0 * 320 + x; if (cat[i] === 1 && !c_calma(x, y0) && (B[i - 320] === c[1] || B[i - 320] === c[0])) B[i] = c[0]; }
}

// una banda de nubes alargadas (estratos, cirros) que derivan: tiras tramadas de tres tonos
function c_jirones(B, cat, t, lista, c) {
  lista.forEach(([lar, y0, gr, vel, sem], k) => { const xc = ((h(k, sem, 905) * 380 + t * vel) % 400) - 40;
    for (let x = Math.max(0, Math.round(xc - lar / 2)); x <= Math.min(319, Math.round(xc + lar / 2)); x++) { const e = 1 - Math.abs(2 * (x - xc) / lar), g = gr * Math.sqrt(Math.max(0, e)) + 0.4, yc = y0 + Math.sin((x + k * 13) * 0.09) * 1.2;
      for (let y = Math.floor(yc - g); y <= Math.ceil(yc + g); y++) { if (y < 0 || y > 179) continue; const i = y * 320 + x; if (cat[i] !== 1 || c_calma(x, y)) continue; const d = (y - yc) / g; if (Math.abs(d) > 1.05) continue;
        if (c_u(x + Math.floor(t * vel), y) > e * 1.6 + Math.sin(x * 0.7 + y * 2.1 + k) * 0.25 - 0.1) continue;
        B[i] = d < -0.3 ? c[2] : d > 0.4 ? c[0] : c[1]; } } });
}

// estrellas que titilan en el cielo (cat 1) por encima de ymax; vis 0–1 cuántas se ven
function c_estrellas(B, cat, t, n, ymax, vis = 1, cols = [hex('#ffffff'), hex('#aab4e0'), hex('#6a74a8')]) {
  for (let k = 0; k < n; k++) { if (h(k, 9, 621) > vis) continue; const x = Math.round(h(k, 1, 620) * 319), y = Math.round(h(k, 2, 620) ** 1.2 * (ymax - 2)), i = y * 320 + x; if (cat[i] !== 1 || c_calma(x, y)) continue;
    const tw = Math.sin(t * (1.1 + h(k, 3, 620) * 2.4) + k * 1.7); if (tw < -0.5) continue; B[i] = tw > 0.55 ? cols[0] : tw > 0 ? cols[1] : cols[2];
    if (k % 11 === 0 && tw > 0.75) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const j = (y + b) * 320 + x + a; if (j >= 0 && j < 57600 && cat[j] === 1) B[j] = cols[2]; } }
}

// un pájaro lejano en uve que aletea
function c_pajaro(B, x, y, t, k, c) {
  x = Math.round(x); y = Math.round(y); if (c_calma(x, y)) return; const a = Math.sin(t * 9 + k * 2.1) > 0;
  c_ps(B, x, y, c); c_ps(B, x - 1, y - (a ? 1 : 0), c); c_ps(B, x + 1, y - (a ? 1 : 0), c); c_ps(B, x - 2, y - (a ? 1 : -1), c); c_ps(B, x + 2, y - (a ? 1 : -1), c);
}

// humo que sube, se ensancha y se deshace, tramado; hasta: la altura a la que se ha ido del todo
function c_humo(R, x, y, t, k, alto, cols, viento = 0.25) {
  const B = R.buf;
  for (let i = 0; i < 22; i++) { const u = ((t * 0.22 + i / 22 + h(k, i, 41) * 0.05) % 1), yy = y - u * alto, xx = x + Math.sin(u * 5 + t * 0.7 + k) * (1 + u * 3) + u * alto * viento, r = 1.4 + u * 3.4;
    for (let j = -r; j <= r; j++) for (let a = -r; a <= r; a++) { if (a * a + j * j > r * r) continue; const px = Math.round(xx + a), py = Math.round(yy + j); if (px < 0 || px > 319 || py < 0 || py > 179 || c_calma(px, py)) continue;
      if (c_u(px, py) > (1 - u) * 1.05) continue; B[py * 320 + px] = c_mezcla(B[py * 320 + px], cols[j < 0 ? 2 : a > 0 ? 0 : 1], 0.55 + (1 - u) * 0.35); } }
}

// una brizna o tallo que sale del suelo (x, y) con altura alto y se dobla sw píxeles arriba
function c_brizna(R, x, y, alto, sw, c) { const B = R.buf; for (let j = 0; j < alto; j++) { const u = j / alto; c_ps(B, x + sw * u * u, y - j, c); } }

// una espiga de trigo de cerca: tallo, hojas y la espiga con sus granos y las barbas
function c_espiga(R, x, y, alto, sw, k) {
  const B = R.buf, T = c_P.trigo;
  for (let j = 0; j < alto; j++) { const u = j / alto; c_ps(B, x + sw * u * u, y - j, j % 5 === 0 ? T[1] : T[2]); }
  const ex = x + sw, ey = y - alto;
  for (let j = 0; j < 7; j++) { const xx = ex + sw * 0.08 * j; c_ps(B, xx - 1, ey - j, j % 2 ? T[2] : T[1]); c_ps(B, xx, ey - j, j % 2 ? T[4] : T[3]); c_ps(B, xx + 1, ey - j + 1, T[2]); }
  for (let j = 0; j < 4; j++) { c_ps(B, ex - 2 - (j >> 1), ey - 7 - j, T[3]); c_ps(B, ex + 2 + (j >> 1), ey - 7 - j, T[3]); }
  if (k % 2) for (let j = 0; j < 4; j++) c_ps(B, x + 1 + j, y - alto * 0.4 - j * 0.7, T[1]);
}

// una piedra redondeada con luz por la izquierda y su sombra en el suelo (P: oscuro → claro)
function c_piedra(R, x, y, w, alto, P, sem) {
  const B = R.buf, cx = x + w / 2;
  for (let i = -1; i <= w + 2; i++) c_ps(B, x + i, y, c_mezcla(B[Math.min(179, Math.max(0, y)) * 320 + Math.max(0, Math.min(319, x + i))] ?? 0, P[0], 0.6));
  for (let j = 0; j < alto; j++) { const v = j / alto, mw = w / 2 * Math.sqrt(1 - v * v * 0.9);
    for (let i = Math.round(cx - mw); i <= Math.round(cx + mw); i++) { const s = (i - cx) / Math.max(1, mw), l = 0.62 - s * 0.32 + v * 0.35 + (h(i >> 1, (y - j) >> 1, sem) - 0.5) * 0.25 - (j === 0 ? 0.3 : 0);
      c_ps(B, i, y - j, c_rampa(P, l, i, y - j)); } }
}

// un montón de nieve redondeado (P: claro → oscuro), con la sombra azul por la derecha y la cresta clara
function c_monton(R, x, y, w, alto, P, sem) {
  const B = R.buf, cx = x + w / 2;
  for (let i = 0; i <= w; i++) { const s = (i - w / 2) / (w / 2), top = Math.round(y - alto * Math.sqrt(Math.max(0, 1 - s * s)) - (h(i >> 2, sem, 81) - 0.5) * 2);
    for (let yy = top; yy < y; yy++) { const v = (yy - top) / Math.max(1, y - top), l = 0.15 + s * 0.3 + v * 0.3 + (yy === top ? -0.2 : 0); c_ps(B, x + i, yy, c_rampa(P, l, x + i, yy)); } }
  void cx;
}

// una tinaja de barro con su asa (s: escala)
function c_tinaja(R, x, y, s = 1) {
  const B = R.buf, P = c_P.adobe, hgt = Math.round(14 * s), w = 6 * s;
  for (let j = 0; j < hgt; j++) { const v = j / hgt, mw = w * Math.sin(Math.PI * (0.2 + v * 0.75)) + 1; for (let i = -Math.round(mw); i <= Math.round(mw); i++) { const sx = i / mw; c_ps(B, x + i, y - j, c_rampa(P, 0.55 - sx * 0.4 + (j % 4 === 0 ? -0.1 : 0), x + i, y - j)); } }
  for (let i = -3; i <= 3; i++) c_ps(B, x + i * s, y - hgt, P[1]); c_ps(B, x - 3 * s, y - hgt - 1, P[4]); c_ps(B, x + 3 * s, y - hgt - 1, P[2]);
  for (let j = 0; j < 4; j++) c_ps(B, x + w + 1 + (j === 0 || j === 3 ? 0 : 1), y - hgt + 3 + j, P[1]);
  for (let i = -Math.round(w); i <= Math.round(w); i++) c_ps(B, x + i, y + 1, P[0]);
}

// fuego: lenguas que suben y bailan, de la base (x, y) con medio ancho w y altura alto; f 0–1 la fuerza
function c_fuego(R, x, y, w, alto, t, k, f = 1) {
  const B = R.buf, F = c_P.fuego;
  for (let i = -w; i <= w; i++) { const e = 1 - Math.abs(i) / (w + 1), lam = Math.sin(t * 9 + i * 1.3 + k) * 0.25 + Math.sin(t * 13.7 - i * 0.7 + k * 2) * 0.15, hh = alto * f * e * (0.7 + lam) * (0.75 + 0.5 * h(i, k, 51));
    for (let j = 0; j < hh; j++) { const v = j / hh, xx = x + i + Math.sin(t * 7 + j * 0.4 + k) * v * 1.5, l = 1 - v * 0.9 - Math.abs(i) / w * 0.25 + 0.05;
      if (v > 0.75 && c_u(Math.round(xx), y - j) > (1 - v) * 4) continue; c_ps(B, xx, y - j, c_rampa(F, l, Math.round(xx), y - j)); } }
}

// gente pequeña de fondo (9 px): cabeza, túnica de color, piernas que andan; s: 1 de cerca, 0.8 más lejos; carga: una
// tinaja en la cabeza ('tinaja') o un haz al hombro ('haz'); trabaja: se agacha a ratos
function c_gente(R, x, y, t, k, o = {}) {
  const B = R.buf, ropa = c_P.ropa[k % c_P.ropa.length], ropaS = c_mezcla(ropa, hex('#201820'), 0.35), anda = o.anda ?? false, dir = o.dir ?? 1;
  const ag = o.trabaja && Math.sin(t * 1.6 + k) > 0.2 ? 2 : 0, p = anda ? Math.floor(t * 6 + k) % 2 : 0;
  x = Math.round(x); y = Math.round(y);
  // piernas
  c_ps(B, x - 1, y, c_P.pielS); c_ps(B, x + 1, y, c_P.pielS); if (!p) c_ps(B, x - 1, y - 1, c_P.pielS); else c_ps(B, x + 1, y - 1, c_P.pielS);
  // túnica
  for (let j = 1; j <= 5; j++) for (let i = -1 - (j < 3 ? 1 : 0); i <= 1 + (j < 3 ? 1 : 0); i++) { if (j === 5 && Math.abs(i) > 1) continue; c_ps(B, x + i + (j > 3 ? dir * ag * 0.5 : 0), y - j - (j > 3 ? 0 : 0), i * dir > 0 ? ropaS : ropa); }
  // cabeza
  const hx = x + dir * ag, hy = y - 7 + ag;
  c_ps(B, hx, hy, c_P.piel); c_ps(B, hx + dir, hy, c_P.pielS); c_ps(B, hx, hy - 1, c_P.pelo); c_ps(B, hx + dir, hy - 1, c_P.pelo); c_ps(B, hx - dir, hy, c_P.pelo);
  if (o.carga === 'tinaja') { c_ps(B, hx, hy - 2, c_P.adobe[3]); c_ps(B, hx + 1, hy - 2, c_P.adobe[2]); c_ps(B, hx - 1, hy - 2, c_P.adobe[2]); c_ps(B, hx, hy - 3, c_P.adobe[4]); }
  if (o.carga === 'haz') for (let i = 0; i < 4; i++) { c_ps(B, x - dir * (1 + i), y - 6 - i, c_P.trigo[3]); c_ps(B, x - dir * (1 + i), y - 7 - i, c_P.trigo[2]); }
}

// una cabra pequeña que pace (levanta y baja la cabeza) o anda
function c_cabra(R, x, y, t, k, dir = 1) {
  const B = R.buf, c = k % 2 ? hex('#e8e0d0') : hex('#5a4434'), cs = k % 2 ? hex('#b0a490') : hex('#3a2c22'), baja = Math.sin(t * 0.9 + k * 2) > 0;
  x = Math.round(x); y = Math.round(y);
  for (let i = -2; i <= 2; i++) { c_ps(B, x + i, y - 3, c); c_ps(B, x + i, y - 2, i * dir > 0 ? c : cs); }
  c_ps(B, x - 2, y - 1, cs); c_ps(B, x - 2, y, cs); c_ps(B, x + 2, y - 1, cs); c_ps(B, x + 2, y, cs); c_ps(B, x - 3 * dir, y - 4, cs);
  const hx = x + 3 * dir, hy = baja ? y - 1 : y - 4; c_ps(B, hx, hy, c); c_ps(B, hx + dir, hy + (baja ? 1 : 0), c); c_ps(B, hx, hy - 1, cs); c_ps(B, hx - dir, hy - 2, cs);
  if (baja) c_ps(B, hx + dir, hy, c); c_ps(B, x + 2 * dir, y - 3 + (baja ? 1 : 0), c);
}

// un olivo: tronco retorcido y copa plateada hecha de bolas (luz por la izquierda); s escala
function c_olivo(R, x, y, s, sem, P = c_P.olivo, T = c_P.tronco) {
  const B = R.buf;
  for (let j = 0; j < 10 * s; j++) { const xx = x + Math.sin(j * 0.5 + sem) * 1.5 * s; for (let i = -Math.round(1.6 * s - j * 0.06); i <= Math.round(1.6 * s - j * 0.06); i++) c_ps(B, xx + i, y - j, T[i < 0 ? 2 : i > 0 ? 0 : 1]); }
  const bolas = []; for (let k = 0; k < 7; k++) bolas.push([x + (h(k, sem, 31) - 0.5) * 18 * s, y - 12 * s - h(k, sem, 32) * 8 * s, (3 + h(k, sem, 33) * 3) * s]);
  for (const [bx, by, r] of bolas) for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { if (i * i + j * j > r * r) continue; const xx = Math.round(bx + i), yy = Math.round(by + j); const l = 0.5 - (i + j) / r * 0.25 + (h(xx >> 1, yy >> 1, sem) - 0.5) * 0.5;
    if (h(xx, yy, sem + 3) < 0.08) continue; c_ps(B, xx, yy, c_rampa(P, l, xx, yy)); }
}

// casa de adobe de techo plano, en tres cuartos: fachada (x0–x1), el costado en sombra a la derecha (lado px), el pretil,
// las vigas que asoman, la puerta y una ventanita; P la rampa del adobe (oscuro → claro); luz: ventanas encendidas
function c_casa(R, x0, base, w, alto, lado, P, sem, o = {}) {
  const B = R.buf, x1 = x0 + w, top = base - alto;
  for (let y = top; y <= base; y++) for (let x = x0; x <= x1 + lado; x++) { const cara = x > x1, l = (cara ? 0.22 : 0.62) + (h(x >> 1, y >> 1, sem) - 0.5) * 0.22 + (h(x >> 3, y >> 2, sem + 1) - 0.5) * 0.14 - (y > base - 2 ? 0.12 : 0);
    if (cara && y < top + (x - x1)) continue; c_ps(B, x, y, c_rampa(P, l, x, y)); }
  // pretil y tejado (una franja clara arriba, la sombra de la junta debajo)
  for (let x = x0 - 1; x <= x1 + 1; x++) { c_ps(B, x, top - 1, P[Math.min(P.length - 1, 4)] ?? P[P.length - 1]); c_ps(B, x, top, P[P.length - 1]); c_ps(B, x, top + 1, P[1]); }
  if (w > 7) for (let x = x0 + 2; x < x1 - 1; x += 4) { c_ps(B, x, top + 2, c_P.madera[1]); }
  // puerta y ventana
  if (o.puerta !== false && w >= 6) { const px = x0 + Math.round(w * (o.px ?? 0.3)), ph = Math.min(alto - 3, w > 12 ? 7 : 5); for (let y = base - ph; y <= base; y++) for (let x = px; x <= px + (w > 12 ? 3 : 2); x++) c_ps(B, x, y, y === base - ph ? c_P.madera[2] : c_P.madera[0]); }
  if (w >= 9 && alto >= 8) { const vx = x0 + Math.round(w * 0.7), vy = top + 3; c_ps(B, vx, vy, o.luz ? c_P.fuego[4] : P[0]); c_ps(B, vx + 1, vy, o.luz ? c_P.fuego[3] : P[0]); c_ps(B, vx, vy + 1, o.luz ? c_P.fuego[3] : P[0]); c_ps(B, vx + 1, vy + 1, P[0]); }
  // escalera exterior por el costado izquierdo
  if (o.escalera) for (let k = 0; k < Math.min(alto - 2, 8); k++) for (let i = 0; i < 2; i++) c_ps(B, x0 - 2 - (k >> 1) + i, base - k, k % 2 ? P[1] : P[3]);
}

// una silueta de luz con alas (un Vigilante): sin cara, túnica de luz y alas de plumas que se mueven despacio. (x, y) es
// el suelo; s la escala (1: unos 28 px); br 0–1 el brillo; manos [[x, y], …] a donde tiende los brazos (el corro)
function c_angel(R, x, y, t, k, s = 1, br = 1, manos = null) {
  const B = R.buf, LZ = [hex('#6a7ad0'), hex('#a0b2ec'), hex('#d0dcfa'), hex('#eef4ff'), hex('#ffffff')];
  const pix = (px, py, l) => { px = Math.round(px); py = Math.round(py); if (px < 0 || px > 319 || py < 0 || py > 179) return; const c = c_rampa(LZ, l, px, py); B[py * 320 + px] = br >= 1 ? c : c_mezcla(B[py * 320 + px], c, br); };
  const fl = Math.sin(t * 1.7 + k * 1.3) * 1.6 * s, by = Math.round(y - 18 * s);
  // el resplandor alrededor
  for (let j = -30 * s; j <= 2; j++) for (let i = -17 * s; i <= 17 * s; i++) { const d = Math.hypot(i / (17 * s), (j + 13 * s) / (16 * s)); if (d > 1) continue; const px = Math.round(x + i), py = Math.round(y + j); if (c_u(px, py) > (1 - d) * 0.8 * br) continue; c_aclara(R, px, py, LZ[2], 0.22); }
  // las alas: el borde de arriba sube en curva hasta la punta; por debajo, las plumas en columnas con las puntas festoneadas
  for (const lado of [-1, 1]) { const sx = x + lado * 2 * s, sy = by + 2 * s, span = Math.round(13 * s);
    for (let i = 0; i <= span; i++) { const u = i / span, yt = sy - 14 * s * Math.pow(u, 0.75) + fl * u * u, yb = yt + 10 * s * Math.pow(1 - u, 0.8) + 2 + (i % 3 === 0 && u < 0.92 ? 1 : 0) + (u > 0.3 && u < 0.7 ? 2 * s : 0);
      for (let yy = Math.round(yt); yy <= Math.round(yb); yy++) { const v = (yy - yt) / Math.max(1, yb - yt); pix(sx + lado * i, yy, yy === Math.round(yb) ? 0.1 : yy === Math.round(yt) ? 0.98 : 0.85 - v * 0.5 - (i % 3 === 2 ? 0.15 : 0) + (lado < 0 ? 0.06 : -0.06)); } } }
  // la túnica: se ensancha hacia abajo, con pliegues y el borde azulado; luz a la izquierda
  for (let j = 0; j <= 16 * s; j++) { const v = j / (16 * s), mw = (2 + v * 3.8) * s, a = Math.round(mw); for (let i = -a; i <= a; i++) { const sx = i / mw; pix(x + i, by + j, Math.abs(i) === a ? 0.15 : 0.9 - sx * 0.3 - (Math.abs(i % 3) === 2 && v > 0.35 ? 0.22 : 0) - (j === Math.round(16 * s) ? 0.35 : 0)); } }
  // la cabeza: un óvalo de luz con su borde, sin cara
  const r = 3 * s; for (let j = -r - 1; j <= r + 1; j++) for (let i = -r - 1; i <= r + 1; i++) { const d = Math.hypot(i, j * 1.05); if (d > r + 0.5) continue; pix(x + i, by - 4 * s + j, d > r - 0.6 ? 0.3 : 0.98 - i * 0.05 - j * 0.03); }
  // los brazos: a los lados o tendidos hacia las manos de los de al lado (la mano, un punto de luz más fuerte)
  const hombro = [[x - 3 * s, by + 3 * s], [x + 3 * s, by + 3 * s]];
  (manos ?? [[x - 5 * s, by + 10 * s], [x + 5 * s, by + 10 * s]]).forEach(([mx, my], i) => { const [hx, hy] = hombro[i], n = Math.ceil(Math.hypot(mx - hx, my - hy)); for (let q = 0; q <= n; q++) { const u = q / Math.max(1, n); pix(hx + (mx - hx) * u, hy + (my - hy) * u, 0.75 - i * 0.2); pix(hx + (mx - hx) * u, hy + (my - hy) * u + 1, 0.2); } pix(mx, my, 1); });
}

// una luz alada pequeña (de las doscientas): un punto blanco con dos alitas que baten y un brillo alrededor
function c_luzAlada(R, x, y, t, k, a = 1) {
  const B = R.buf; x = Math.round(x); y = Math.round(y); if (x < 2 || x > 317 || y < 2 || y > 177 || c_calma(x, y) || a <= 0) return;
  const up = Math.sin(t * 10 + k * 1.7) > 0, W = hex('#ffffff'), S = hex('#b8c8f8');
  c_aclara(R, x - 1, y + 1, S, 0.35 * a); c_aclara(R, x + 1, y + 1, S, 0.35 * a); c_aclara(R, x, y + 1, S, 0.5 * a); c_aclara(R, x, y - 1, S, 0.3 * a);
  B[y * 320 + x] = a >= 1 ? W : c_mezcla(B[y * 320 + x], W, a);
  c_aclara(R, x - 1, y - (up ? 1 : 0), S, 0.85 * a); c_aclara(R, x + 1, y - (up ? 1 : 0), S, 0.85 * a); if (k % 3 === 0) { c_aclara(R, x - 2, y - (up ? 2 : 0), S, 0.6 * a); c_aclara(R, x + 2, y - (up ? 2 : 0), S, 0.6 * a); }
}

// un monte grande en la capa: perfil (cresta) como mínimo de varios conos con ruido, aristas que bajan en abanico desde la
// cima, nieve arriba con lenguas por las canales, roca debajo y monte bajo (encinas) al pie; luz por la izquierda.
// e: { cimas: [[x, y, anchoIz, anchoDer], …], base, nieve (y de la línea de nieve), roca, nieveP, monte (rampas oscuro →
// claro), velo: [color, fuerza] (la bruma de abajo), luz: cuánto más clara es la cara izquierda, sem }
function c_monte(R, e) {
  const B = R.buf, cres = new Int16Array(320);
  for (let x = 0; x < 320; x++) { let y = 999; for (const [cx, cy, wl, wr] of e.cimas) { const d = Math.abs(x - cx) / (x < cx ? wl : wr); y = Math.min(y, cy + (e.base - cy) * Math.pow(d, e.exp ?? 0.85)); }
    y += (h(x >> 3, 1, e.sem) - 0.5) * 2.6 + (h(x >> 1, 2, e.sem) - 0.5) * 1.2 + Math.sin(x * 0.21 + e.sem) * 0.8; cres[x] = Math.round(Math.min(e.base, y)); }
  const [px, py] = e.cimas[0];
  for (let x = 0; x < 320; x++) for (let y = cres[x]; y <= e.base; y++) { const v = (y - cres[x]) / Math.max(1, e.base - cres[x]);
    const rad = (x - px) / (y - py + 14), arista = Math.sin(rad * (e.aristas ?? 8) + Math.sin(rad * 23 + e.sem) * 0.7 + y * 0.03) * (e.fAr ?? 1) + Math.sin(rad * 4 + 1 + y * 0.02) * (1 - (e.fAr ?? 1)) + (h(x >> 1, y >> 1, e.sem + 5) - 0.5) * 0.3;
    let l = 0.48 + arista * 0.26 + (x < px ? e.luz : -e.luz) * (1 - Math.abs(arista) * 0.3) - (y === cres[x] ? -0.15 : 0);
    const nv = e.nieve + Math.sin(x * 0.15 + e.sem) * 2.2 + Math.sin(x * 0.37) * 1.4 + (arista < -0.2 ? (-arista - 0.2) * 22 : 0) - (y - py) * 0.02;
    let c;
    if (y < nv && !(arista > 0.9 && y > cres[x] + 5)) c = c_rampa(e.nieveP, l + 0.1, x, y);
    else if (v < 0.72 || !e.monte) c = c_rampa(e.roca, l - 0.05 + (h(x >> 1, y, e.sem + 2) - 0.5) * 0.3, x, y);
    else { const bosque = h(x >> 1, y >> 1, e.sem + 4); c = bosque < 0.5 ? c_rampa(e.monte, l * 0.7 + (bosque < 0.25 ? 0.25 : 0) - 0.1, x, y) : c_rampa(e.roca, l - 0.15, x, y); }
    if (e.velo) { const a = e.velo[1] * c_lim((v - 0.45) / 0.55); if (a > 0) c = c_mezcla(c, e.velo[0], a); }
    B[y * 320 + x] = c; }
  return cres;
}

const c_GEO_H = { suelo: 150, cima: [180, 40], aldea: [62, 122, 126], horizonte: 124 };

function c_hermonFijo(R) {
  const B = R.buf, P = c_P;
  // la sierra lejana de la derecha y la de la izquierda (el Antilíbano), velada de violeta
  for (let x = 0; x < 320; x++) { const top = Math.round(108 + Math.sin(x * 0.04 + 1) * 4 + Math.sin(x * 0.11) * 2 + (h(x >> 2, 0, 3) - 0.5) * 2); for (let y = top; y < 126; y++) B[y * 320 + x] = c_rampa([hex('#5a3e66'), hex('#6a4870'), hex('#7a5276')], 0.8 - (y - top) * 0.05 + (x < 100 ? 0.2 : 0), x, y); }
  c_monte(R, { cimas: [[182, 40, 210, 200], [140, 48, 170, 170], [226, 47, 170, 150]], exp: 1.55, aristas: 15, fAr: 0.55, base: 124, nieve: 70, roca: P.rocaT, nieveP: P.nieveT, monte: P.monteT, velo: [hex('#7a5276'), 0.45], luz: 0.22, sem: 11 });
  // las estribaciones: colinas más cerca con encinas y lomas iluminadas por la izquierda
  for (let x = 0; x < 320; x++) { const top = Math.round(114 + Math.sin(x * 0.032) * 5 + Math.sin(x * 0.083 + 1) * 3 + (h(x >> 2, 4, 5) - 0.5) * 3);
    for (let y = top; y < 132; y++) { const bos = h(x >> 1, y >> 1, 6), tr = h(x, y, 7), l = 0.55 - (y - top) * 0.03 + (Math.sin(x * 0.083 + 1) > 0 ? 0.12 : -0.08) + (bos < 0.35 ? -0.3 : 0) + (tr - 0.5) * 0.2;
      B[y * 320 + x] = c_rampa(P.colinaT, l, x, y); }
    if (h(x, 8, 9) < 0.25) { B[(top - 1) * 320 + x] = P.colinaT[0]; if (h(x, 9, 9) < 0.5) B[(top - 2) * 320 + x] = P.colinaT[1]; } }
  // la llanura: parcelas en perspectiva (trigo, verde, barbecho) con lindes de matas, hasta y 140
  for (let y = 126; y < 142; y++) { const v = (y - 126) / 16, banda = Math.floor(Math.pow(v, 0.7) * 5);
    for (let x = 0; x < 320; x++) { const ancho = 26 + v * 40, col = Math.floor((x - 160 + (x - 160) * v * 0.3 + banda * 17) / ancho), id = h(col, banda, 13);
      const surco = ((x + y * (id < 0.5 ? 1 : -1)) % 3) === 0, l = 0.45 + (surco ? -0.15 : 0.05) + (h(x >> 1, y, 14) - 0.5) * 0.2 + (y % 4 === 0 ? -0.08 : 0);
      let c = id < 0.45 ? c_rampa(P.campoT, l + 0.15, x, y) : id < 0.75 ? c_rampa(P.verdeT, l, x, y) : c_rampa(P.sendaT, l - 0.15, x, y);
      if (Math.abs(((x - 160 + (x - 160) * v * 0.3 + banda * 17) / ancho) - col) < 0.04 || Math.abs(Math.pow(v, 0.7) * 5 - banda) < 0.08) c = P.verdeT[0];
      B[y * 320 + x] = c; } }
  // olivos dispersos en la llanura
  for (let k = 0; k < 18; k++) { const x = h(k, 1, 15) * 320, y = 128 + h(k, 2, 15) * 12; c_olivo(R, x, y, 0.32 + (y - 128) / 60, k + 40); }
  // el río Dan: sale del pie del monte y serpentea por la llanura hacia la izquierda (centinela: se pinta cada fotograma)
  const rio = []; for (let k = 0; k <= 60; k++) { const u = k / 60; rio.push([206 - u * 216 + Math.sin(u * 9) * 10, 124 + u * 14 + Math.sin(u * 13) * 1.5, 1 + u * 2.4]); }
  for (const [x, y, w] of rio) for (let i = -w; i <= w; i++) for (let j = 0; j <= 1; j++) c_ps(B, x + i, y + j, c_AGUA);
  for (const [x, y, w] of rio) { c_ps(B, x - w - 1, y, P.verdeT[0]); c_ps(B, x + w + 1, y + 1, P.verdeT[1]); }
  // la aldea al pie: casitas de adobe apiñadas en una loma, con terrazas y una tapia
  for (let k = 0; k < 16; k++) { const x = 62 + (k * 37 % 56), base = 124 + (k % 3) * 2 + Math.floor(k / 6), w = 5 + (k * 7 % 5), al = 4 + (k * 5 % 4);
    c_casa(R, x, base, w, al, 2, P.adobeT, 20 + k, { luz: k % 4 === 1, puerta: w > 6 }); }
  for (let x = 58; x < 124; x++) c_ps(B, x, 129 + Math.round(Math.sin(x * 0.2)), P.adobeT[1]);
  // el primer término: una loma con un bancal de piedra seca, un olivo grande a la derecha y la senda de tierra
  for (let y = 136; y < 180; y++) for (let x = 0; x < 320; x++) { const borde = 138 + Math.sin(x * 0.05) * 2 + Math.sin(x * 0.17) * 0.8; if (y < borde) continue;
    const enSenda = y > 145 + Math.sin(x * 0.03) * 2 && y < 160 + Math.sin(x * 0.025 + 1) * 3, n = h(x >> 1, y >> 1, 16), n2 = h(x, y, 17);
    let c;
    if (enSenda) { const rod = Math.abs(y - (151 + Math.sin(x * 0.03) * 2)) < 1 || Math.abs(y - (156 + Math.sin(x * 0.03) * 2)) < 1; c = c_rampa(P.sendaT, 0.62 + (n - 0.5) * 0.35 - (rod ? 0.3 : 0) + (n2 < 0.06 ? 0.35 : 0) - (y - 145) * 0.008, x, y); }
    else { const pr = (y - 136) / 44, l = 0.5 + (n - 0.5) * 0.5 + (n2 < 0.12 ? 0.35 : 0) - pr * 0.2; c = l > 0.72 ? P.hierbaL : l > 0.42 ? P.hierba : l > 0.2 ? P.hierbaS : P.sendaT[0];
      if (n2 > 0.985) c = hex('#e8d070'); else if (n2 > 0.975) c = hex('#c86a8a'); }
    B[y * 320 + x] = c; }
  // el bancal de piedra seca a la izquierda (x 0–70, y 130–140), con sus piedras y luz arriba
  for (let x = 0; x < 72; x++) for (let y = 129 + Math.round(x * 0.04); y < 140; y++) { const fila = (y - 129) >> 2, bloque = Math.floor((x + fila * 3) / (5 + (fila % 2))), jun = (x + fila * 3) % (5 + (fila % 2)) === 0 || (y - 129) % 4 === 0;
    B[y * 320 + x] = jun ? P.piedraT[0] : c_rampa(P.piedraT, 0.55 + (h(bloque, fila, 18) - 0.5) * 0.5 - ((y - 129) % 4 === 3 ? 0.25 : 0), x, y); }
  // piedras sueltas por la loma
  for (let k = 0; k < 14; k++) { const x = 80 + h(k, 1, 19) * 220, y = 140 + h(k, 2, 19) * 6 + (h(k, 3, 19) < 0.5 ? 20 + h(k, 4, 19) * 16 : 0); c_piedra(R, Math.round(x), Math.round(y), 3 + Math.round(h(k, 5, 19) * 4), 2 + Math.round(h(k, 6, 19) * 2), P.piedraT, 60 + k); }
  // el olivo grande de la derecha (tronco y copa; la copa no sube de y 96)
  c_olivo(R, 300, 146, 2.2, 7);
  return { rio };
}

function c_hermon(R, t, o) {
  const { cat, info } = c_capa(R, 'vig|hermon', () => c_hermonFijo(R)), B = R.buf, P = c_P;
  const ang = c_lim(o.angeles ?? 0), corro = c_lim(o.corro ?? 0);
  c_cielo(R, cat, 126, P.cieloTarde, [38, 106, 120, 0.35]);
  // el sol que se pone por detrás de la ladera izquierda, con su halo
  c_discoC(B, cat, 38, 108, 9, hex('#fbd890'), true); c_discoC(B, cat, 38, 108, 7, hex('#fff0c0'), true); c_discoC(B, cat, 37, 107, 4, hex('#ffffff'), true);
  // cirros altos que cogen el oro y nubes que derivan a tres velocidades (las bajas, más deprisa)
  c_jirones(B, cat, t, [[90, 34, 1.4, 0.8, 1], [70, 48, 1.6, 1.2, 2], [110, 60, 1.8, 1.5, 3], [60, 72, 1.3, 2.1, 4], [80, 28, 1.2, 0.6, 5]], P.nubeTardeAlta);
  for (let k = 0; k < 4; k++) { const w = [34, 24, 18, 28][k], y = [62, 80, 90, 70][k], x = ((h(k, 1, 660) * 400 + t * (1.2 + k * 0.7)) % 420) - 50; c_nube(B, cat, x, y, w, k + 3, P.nubeTarde, 0.6); }
  // pájaros que vuelven al monte
  for (let k = 0; k < 5; k++) { const x = ((h(k, 1, 44) * 340 + t * (6 + k)) % 360) - 20, y = 70 + h(k, 2, 44) * 30 + Math.sin(t * 0.8 + k) * 3; c_pajaro(B, x, y, t, k, hex('#3a2840')); }
  // el río: el cielo rosado reflejado, con brillos que corren
  for (const [x, y, w] of info.rio) for (let i = -w; i <= w; i++) for (let j = 0; j <= 1; j++) { const px = Math.round(x + i), py = Math.round(y + j); if (px < 0 || px > 319) continue; const q = py * 320 + px; if (cat[q] !== 3) continue;
    const br = Math.sin(px * 0.7 - t * 3 + j * 2) > 0.7; B[q] = br ? P.rioT[3] : c_rampa(P.rioT, 0.45 + (i / Math.max(1, w)) * -0.2 + j * -0.15, px, py); }
  // el humo de los hornos de la aldea y las ventanas que se encienden
  for (let k = 0; k < 3; k++) c_humo(R, 70 + k * 18, 118 + k, t, k, 26, P.humo, 0.35);
  for (let k = 0; k < 4; k++) { if (Math.sin(t * 1.3 + k * 2.3) > 0.85) continue; c_ps(B, 66 + k * 14, 125 - (k % 2), P.fuego[4]); }
  // las matas de la loma que se mecen
  for (let k = 0; k < 22; k++) { const x = 6 + h(k, 1, 45) * 300, y = 140 + h(k, 2, 45) * 5; if (x > 274) continue; c_brizna(R, x, y, 4 + (k % 3), Math.sin(t * 1.7 + k) * 1.3, k % 2 ? P.hierbaL : P.hierba); c_brizna(R, x + 1, y, 3, Math.sin(t * 1.7 + k + 1) * 1.1, P.hierbaS); }
  // ── las doscientas luces aladas: aparecen arriba como estrellas, miran, y bajan en espiral hasta la cima
  if (ang > 0) { const [cx, cy] = c_GEO_H.cima;
    for (let k = 0; k < 200; k++) { const d = h(k, 1, 70) * 0.45, u = c_suave((ang - d) / 0.55), sx = 30 + h(k, 2, 70) * 250, sy = 26 + h(k, 3, 70) * 34;
      const fin = k / 200 * Math.PI * 2 + t * 0.35, rx = 10 + (k % 3) * 3, ex = cx + Math.cos(fin) * rx, ey = cy - 3 + Math.sin(fin) * 2.5 - (k % 3);
      const giro = h(k, 4, 70) * 6 + u * 7, r = 26 * (1 - u) * Math.sin(u * Math.PI);
      const x = sx + (ex - sx) * u + Math.cos(giro) * r, y = sy + (ey - sy) * u + Math.sin(giro) * r * 0.4 + Math.sin(t * 2 + k) * (1 - u);
      c_luzAlada(R, x, y, t, k, c_lim(ang * 4 - d * 2) * (0.6 + 0.4 * Math.sin(t * 3 + k))); }
    // el corro: brilla la cima (halo y una columna de luz)
    const g = corro * (0.85 + 0.15 * Math.sin(t * 4)), cg = hex('#e8f0ff');
    if (g > 0) { for (let j = -16; j <= 10; j++) for (let i = -22; i <= 22; i++) { const dd = Math.hypot(i / 22, j / 10); if (dd > 1) continue; const px = cx + i, py = cy + j; if (c_u(px, py) < (1 - dd) * g * 0.8) c_aclara(R, px, py, cg, 0.25 + (1 - dd) * 0.45); }
      for (let y = 22; y < cy; y++) for (let i = -2; i <= 2; i++) if (c_u(cx + i, y) < g * (1 - Math.abs(i) / 3) * (0.4 + (y - 22) / (cy - 22) * 0.6)) c_aclara(R, cx + i, y, cg, 0.6); } }
}

const c_GEO_C = { suelo: 150, mar: 104, estela: [178, 210, 112, 146] };

const c_bordeCima = (x) => Math.round(128 - 7 * Math.exp(-(((x - 26) / 30) ** 2)) - 9 * Math.exp(-(((x - 300) / 26) ** 2)) + Math.sin(x * 0.13) * 1.2 + (h(x >> 2, 1, 31) - 0.5) * 2);

function c_cimaFijo(R, dia) {
  const B = R.buf, P = c_P, N = dia ? P.nieveD : P.nieveN, RC = dia ? P.rocaD : P.rocaN;
  // el suelo de la cima: nieve con ondas del viento (sastrugi), roca que asoma, sombras azules detrás de las piedras
  for (let x = 0; x < 320; x++) { const top = c_bordeCima(x);
    for (let y = top; y < 180; y++) { const v = (y - top) / (180 - top), z = 0.4 + v * 1.6, grano = h(x, y, 32);
      const onda = Math.sin(x * 0.06 / z + y * 0.55 + Math.sin(x * 0.021 + y * 0.05) * 2.2);
      const l = 0.22 + v * 0.22 + (onda > 0.7 ? -0.16 : onda < -0.8 ? 0.16 : 0) + (grano - 0.5) * 0.12 + (y < top + 2 ? -0.18 : 0);
      let c = c_rampa(N, l, x, y);
      if (dia) { const g = Math.sin(x * 0.045 + Math.sin(y * 0.13) * 2) * Math.sin(y * 0.19 + x * 0.012) + (h(x >> 1, y >> 1, 35) - 0.5) * 0.35;   // la grava que asoma entre la nieve
        if (g > 0.3 + (1 - v) * 0.25) c = c_rampa(RC, 0.55 + (grano - 0.5) * 0.7 + (g > 0.6 ? 0.1 : 0), x, y);
        else if (g > 0.22 + (1 - v) * 0.25) c = c_rampa(N, l + 0.3, x, y); }
      B[y * 320 + x] = c; } }
  // guijarros y piedras pequeñas (más grandes cuanto más cerca)
  for (let k = 0; k < 50; k++) { const x = h(k, 1, 36) * 320, y = 132 + Math.pow(h(k, 2, 36), 0.8) * 46; c_piedra(R, Math.round(x), Math.round(y), 2 + Math.round(h(k, 3, 36) * 3 * (y - 120) / 40), 1 + Math.round(h(k, 4, 36) * 2), RC, 200 + k); }
  // piedras grandes con su lado de nieve y su sombra
  for (const [x, y, w, al, s] of [[6, 136, 22, 12, 1], [44, 132, 12, 7, 2], [262, 130, 16, 9, 3], [292, 126, 24, 14, 4], [96, 166, 10, 5, 5], [238, 170, 12, 6, 6]]) {
    c_piedra(R, x, y, w, al, dia ? P.rocaD : P.rocaN, 90 + s); for (let i = 2; i < w - 2; i++) if (h(i, s, 37) < 0.7) c_ps(B, x + i, y - al + 1 + (i % 3 === 0 ? 1 : 0), N[1]); }
  if (!dia) {
    // un mojón de piedras en la cima (de los pastores)
    for (let k = 0; k < 4; k++) c_piedra(R, 246 - k, 140 - k * 4, 10 - k * 2, 4, P.rocaN, 120 + k);
    return {};
  }
  // ── de día: las ruinas del templo romano. Un muro bajo de sillares de caliza (x 22–158), con huecos y bloques caídos,
  // una columna rota y tambores por el suelo
  const K = P.calizaT;
  for (let x = 22; x <= 158; x++) { const alto = 122 + Math.round(Math.max(0, Math.sin(x * 0.07) * 6 + (x > 100 ? (x - 100) * 0.14 : 0) + (h(x >> 3, 0, 38) - 0.5) * 6)), base = 141;
    for (let y = alto; y <= base; y++) { const fila = Math.floor((y - 116) / 5), off = (fila % 2) * 7, bx = Math.floor((x + off) / 14), jv = (x + off) % 14 === 0, jh = (y - 116) % 5 === 0;
      const sill = h(bx, fila, 39), l = 0.62 + (sill - 0.5) * 0.3 + ((y - 116) % 5 === 1 ? 0.15 : 0) + ((x + off) % 14 === 13 ? -0.25 : 0) + (h(x, y, 40) < 0.1 ? -0.2 : 0);
      B[y * 320 + x] = jv || jh ? K[1] : c_rampa(K, l, x, y);
      if (y === alto) B[y * 320 + x] = c_rampa(N, 0.1, x, y); }
    for (let y = base + 1; y <= base + 2; y++) B[y * 320 + x] = c_mezcla(B[y * 320 + x], N[3], 0.6); }
  // la basa y el fuste roto de una columna (x 120–130, de y 100 a 141), estriada, con nieve arriba
  for (let y = 98; y <= 141; y++) { const top = 98 + Math.round(Math.abs(Math.sin(y)) * 0); void top; for (let x = 120; x <= 131; x++) { const s = (x - 125.5) / 6, estr = (x - 120) % 3 === 0;
    if (y < 101 + (x > 126 ? (x - 126) : 0)) continue; B[y * 320 + x] = c_rampa(K, 0.72 - s * 0.35 - (estr ? 0.18 : 0), x, y); } }
  for (let x = 120; x <= 131; x++) B[(101 + (x > 126 ? x - 126 : 0)) * 320 + x] = N[0];
  for (let x = 116; x <= 135; x++) for (let y = 138; y <= 141; y++) B[y * 320 + x] = c_rampa(K, y === 138 ? 0.9 : 0.45, x, y);
  // tambores de columna caídos (de canto: elipses) y un capitel roto, fuera de la zona libre
  for (const [cx, cy, rx, ry, s] of [[142, 156, 9, 5, 1], [160, 160, 7, 4, 2], [258, 160, 8, 5, 3]]) {
    for (let x = cx - rx - 8; x <= cx; x++) for (let y = cy - ry; y <= cy + ry; y++) { if (((y - cy) / ry) ** 2 > 1) continue; B[y * 320 + x] = c_rampa(K, 0.45 - (y - cy) / ry * 0.25 + ((x - cx) % 3 === 0 ? -0.15 : 0), x, y); }
    for (let x = cx - rx; x <= cx + rx; x++) for (let y = cy - ry; y <= cy + ry; y++) { const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2; if (d > 1) continue; B[y * 320 + x] = c_rampa(K, 0.85 - d * 0.3 + (h(x, y, 41 + s) - 0.5) * 0.2, x, y); }
    for (let x = cx - rx - 8; x <= cx + rx; x++) c_ps(B, x, cy + ry + 1, N[3]); }
  // sillares sueltos con nieve encima
  for (const [x, y, w, al] of [[176, 150, 12, 6], [214, 156, 10, 5], [12, 164, 14, 7]]) {
    for (let i = 0; i <= w; i++) for (let j = 0; j <= al; j++) B[(y - j) * 320 + x + i] = c_rampa(K, j === al ? 0.95 : i > w - 3 ? 0.25 : 0.6 + (h(i, j, 42) - 0.5) * 0.25, x + i, y - j);
    for (let i = 0; i <= w; i++) { c_ps(B, x + i, y - al - 1, N[0]); c_ps(B, x + i + 1, y + 1, N[3]); } }
  return {};
}

// la piedra de la inscripción (una estela de caliza inclinada, con renglones de trazos que no se leen) y el ventisquero que
// la tapa: p 0 (tapada) – 1 (destapada)
function c_estela(R, p, t) {
  const B = R.buf, K = c_P.calizaT, N = c_P.nieveD, [x0, x1, y0, y1] = c_GEO_C.estela;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const inc = Math.round((y1 - y) * 0.12), xx = x + inc, top = y0 + Math.round(Math.abs(x - (x0 + x1) / 2) * 0.25 + (h(x >> 1, 0, 43) - 0.5) * 2);
    if (y < top) continue; const borde = x === x0 || y === top, sombra = x >= x1 - 2;
    c_ps(B, xx, y, c_rampa(K, borde ? 0.95 : sombra ? 0.3 : 0.66 + (h(x >> 1, y >> 1, 44) - 0.5) * 0.25, xx, y)); }
  // la inscripción: seis renglones de trazos menudos (signos inventados, no se leen)
  for (let r = 0; r < 8; r++) { const yy = y0 + 7 + r * 3; for (let x = x0 + 4; x < x1 - 4; x++) { const sg = h(x, r, 45); if (sg < 0.35) continue; const xx = x + Math.round((y1 - yy) * 0.12); c_ps(B, xx, yy, K[1]); if (sg > 0.75) c_ps(B, xx, yy + 1, K[1]); if (sg > 0.9) c_ps(B, xx, yy - 1, K[0]); } }
  // la sombra de la estela sobre la nieve
  for (let x = x1 + 1; x < x1 + 10; x++) for (let y = y1 - 2; y <= y1 + 1; y++) c_aclara(R, x, y, N[3], 0.5);
  // el ventisquero: baja con p, con su cresta y las motas de nieve que se van
  const nv = y0 - 4 + Math.round(c_suave(p) * (y1 - y0 - 3));
  for (let x = x0 - 8; x <= x1 + 12; x++) { const s = (x - (x0 + x1) / 2) / 22, cima = nv + Math.round(s * s * 10 + Math.sin(x * 0.5) * 1.2);
    for (let y = cima; y <= y1 + 2; y++) c_ps(B, x, y, c_rampa(N, 0.1 + (y - cima) * 0.02 + (s > 0.3 ? 0.3 : 0) + (y === cima ? -0.2 : 0), x, y)); }
  if (p > 0.02 && p < 0.98) for (let k = 0; k < 18; k++) { const u = (t * 0.8 + k / 18) % 1; c_ps(B, x0 + h(k, 1, 46) * 30 + u * 20, nv - u * 12 + Math.sin(k + t * 4), N[1]); }
}

function c_cima(R, t, o) {
  const dia = !!o.dia, { cat } = c_capa(R, 'vig|cima|' + (dia ? 'dia' : 'noche'), () => c_cimaFijo(R, dia)), B = R.buf, P = c_P;
  const corro = c_lim(o.corro ?? 0);
  // el cielo y el mar de nubes por debajo de la cima (en cat 1, todo lo que no es suelo)
  c_cielo(R, cat, 132, dia ? P.cieloDia : P.cieloNoche, dia ? [236, 46, 70, 0.25] : [70, 44, 50, 0.3]);
  if (dia) { c_discoC(B, cat, 236, 46, 8, hex('#fff8d8'), true); c_discoC(B, cat, 236, 46, 6, hex('#ffffff'), true); }
  else { c_estrellas(B, cat, t, 170, 100, 1); c_discoC(B, cat, 70, 44, 7, hex('#e8ecff'), true); c_discoC(B, cat, 72, 43, 6, P.cieloNoche[3], true); c_discoC(B, cat, 69, 45, 1.5, hex('#c8d0f0'), true); }
  if (dia) { for (let k = 0; k < 4; k++) { const w = [40, 26, 30, 20][k], y = [52, 66, 40, 76][k], x = ((h(k, 1, 661) * 400 + t * (1.4 + k * 0.8)) % 430) - 60; c_nube(B, cat, x, y, w, k + 11, P.nubeDia, 0.65, false); } }
  else c_jirones(B, cat, t, [[120, 60, 1.4, 1, 1], [90, 74, 1.2, 1.6, 2], [70, 52, 1, 0.7, 3]], [P.nubeNoche[0], P.nubeNoche[1], P.nubeNoche[2]]);
  // los picos lejanos que asoman sobre el mar de nubes
  const mar = (x) => c_GEO_C.mar + Math.sin(x * 0.045 + t * 0.12) * 3 + Math.sin(x * 0.13 - t * 0.2) * 1.5;
  const PK = dia ? P.picoD : P.picoN;
  for (const [cx, cy, w] of [[60, 88, 40], [118, 96, 26], [262, 84, 44]]) for (let x = Math.max(0, cx - w); x <= Math.min(319, cx + w); x++) { const top = Math.round(cy + Math.abs(x - cx) * 0.55 + (h(x >> 1, cx, 47) - 0.5) * 2);
    for (let y = top; y < mar(x) + 2; y++) { const i = y * 320 + x; if (cat[i] !== 1 || c_calma(x, y)) continue; const nev = y < cy + 6 + (x % 5); B[i] = c_rampa(PK, nev ? 0.85 - (x > cx ? 0.3 : 0) : (x < cx ? 0.45 : 0.15) + (h(x, y >> 1, 48) - 0.5) * 0.3, x, y); } }
  // el mar de nubes: lomos que ruedan despacio, con la luz arriba (de la luna o del sol) y la sombra debajo
  const NM = dia ? [hex('#a8bcd6'), hex('#c8d6e8'), hex('#e8f0f8'), hex('#ffffff')] : P.nubeNoche;
  for (let x = 0; x < 320; x++) { const m = mar(x), cel = (x + t * 2.2) / 22, fr = cel - Math.floor(cel), lomo = Math.sqrt(Math.max(0, 1 - (fr * 2 - 1) ** 2)) * 4;
    for (let y = Math.floor(m - lomo); y < 140; y++) { const i = y * 320 + x; if (y < 0 || cat[i] !== 1) continue; const v = (y - (m - lomo)) / 14, l = 0.85 - v * 0.6 - (fr > 0.85 ? 0.2 : 0) + (h(x >> 2, (y + Math.floor(t)) >> 1, 49) - 0.5) * 0.15;
      B[i] = c_rampa(NM, l, x, y); } }
  if (dia) { c_estela(R, c_lim(o.piedra ?? 1), t);
    // un cuervo que planea y la nieve que el viento barre por el suelo
    c_pajaro(B, ((t * 9) % 380) - 30, 70 + Math.sin(t * 0.6) * 6, t, 1, hex('#2a2a34'));
  }
  // la nieve que el viento barre por el suelo
  const N = dia ? P.nieveD : P.nieveN;
  for (let k = 0; k < 50; k++) { const v = 25 + h(k, 1, 50) * 40, x = ((h(k, 2, 50) * 360 + t * v) % 360) - 20, y = 128 + h(k, 3, 50) * 50; c_ps(B, x, y, N[0]); c_ps(B, x - 1, y, N[1]); if (k % 4 === 0) c_ps(B, x - 2, y, N[2]); }
  if (dia) return;
  // ── el corro de los Vigilantes (de noche): siete siluetas de luz en anillo, x 120–220, y las demás luces detrás, en
  // arco; o.corro une las manos y enciende el anillo
  const ang = c_lim(o.angeles ?? 1);
  for (let k = 0; k < 46; k++) { const a = Math.PI + k / 45 * Math.PI, x = 170 + Math.cos(a) * (96 + (k % 3) * 6), y = 126 + Math.sin(a) * 18 + Math.sin(t * 1.5 + k) * 1.5 - (k % 2) * 3; c_luzAlada(R, x, y, t, k, ang * (0.5 + 0.3 * Math.sin(t * 2 + k))); }
  const fig = []; for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k + 0.5) / 7 * Math.PI * 2, sn = Math.sin(a); fig.push({ k, x: 170 + Math.cos(a) * 46, y: 146 + sn * 6, s: 0.84 + 0.16 * (sn + 1) / 2, sn }); }
  fig.sort((a, b) => a.sn - b.sn);
  const orden = fig.map((f) => f.k), porK = {}; fig.forEach((f) => (porK[f.k] = f));
  const g = corro * (0.8 + 0.2 * Math.sin(t * 5));
  // el anillo de luz en el suelo
  if (corro > 0) for (let i = 0; i < 360; i += 1) { const a = i / 360 * Math.PI * 2, x = 170 + Math.cos(a) * 48, y = 147 + Math.sin(a) * 7; if (c_u(Math.round(x), Math.round(y)) < g) c_aclara(R, x, y, hex('#e8f0ff'), 0.7); }
  for (const kk of orden) { const f = porK[kk], prev = porK[(kk + 6) % 7], next = porK[(kk + 1) % 7], by = f.y - 18 * f.s + 10 * f.s;
    const mano = (o2) => { const mx = (f.x + o2.x) / 2, my = (by + (o2.y - 18 * o2.s + 10 * o2.s)) / 2; return [f.x + (mx - f.x) * (0.3 + corro * 0.7), by + (my - by) * (0.3 + corro * 0.7) - corro * 3]; };
    const manos = corro > 0.05 ? (prev.x < next.x ? [mano(prev), mano(next)] : [mano(next), mano(prev)]) : null;
    c_angel(R, f.x, f.y, t, f.k, f.s, ang * (0.75 + 0.25 * f.s), manos); }
  // las manos de luz unidas: chispas que suben del corro
  if (corro > 0) for (let k = 0; k < 24; k++) { const u = (t * 0.5 + k / 24) % 1, a = k / 24 * Math.PI * 2 + t * 0.3; c_luzAlada(R, 170 + Math.cos(a) * 40 * (1 - u * 0.5), 136 - u * 70 + Math.sin(a) * 5, t, k, corro * (1 - u)); }
}

const c_GEO_A = { suelo: 150, mesa: [204, 233, 132], yunque: [238, 254, 139], horno: [266, 306, 108], boca: [278, 294, 134, 146], fuelle: [304, 318, 133, 149], asael: 256 };

function c_aldeaFijo(R) {
  const B = R.buf, P = c_P;
  // el Hermón lejano a la izquierda (azulado, nevado) y las colinas en bancales
  c_monte(R, { cimas: [[92, 44, 92, 80], [126, 52, 60, 60]], base: 98, nieve: 64, roca: [hex('#5a6888'), hex('#6a7898'), hex('#8090ae'), hex('#98a6c0')], nieveP: P.monteD, monte: null, velo: [hex('#a8bcd8'), 0.5], luz: 0.2, sem: 23 });
  for (let x = 0; x < 320; x++) { const top = Math.round(90 + Math.sin(x * 0.025 + 2) * 6 + Math.sin(x * 0.07) * 2 + (h(x >> 2, 1, 51) - 0.5) * 2);
    for (let y = top; y < 137; y++) { const banc = (y - top) % 5 === 0, l = 0.55 - (y - top) * 0.012 + (banc ? -0.25 : 0) + (h(x >> 1, y >> 1, 52) < 0.25 ? -0.25 : 0) + (x < 160 ? 0.05 : 0); B[y * 320 + x] = c_rampa(P.colinaD, l, x, y); } }
  for (let k = 0; k < 24; k++) { const x = h(k, 1, 53) * 320, y = 96 + h(k, 2, 53) * 18; c_olivo(R, x, y, 0.35 + (y - 96) / 70, k + 70); }
  // la aldea: dos filas de casas de adobe escalonadas por la ladera (techos planos con pretil, vigas, escaleras)
  const casas = [[2, 112, 16, 12], [20, 108, 12, 10], [36, 113, 18, 13], [58, 107, 14, 11], [76, 112, 20, 12], [100, 108, 12, 9], [116, 114, 18, 12], [138, 109, 14, 10], [156, 113, 16, 11], [176, 110, 14, 10]];
  casas.forEach(([x, b, w, al], k) => c_casa(R, x, b, w, al, 3, P.adobe, 100 + k, { escalera: k % 3 === 1, px: 0.2 + (k % 3) * 0.2 }));
  const casas2 = [[-4, 132, 26, 18], [30, 128, 22, 15], [62, 133, 24, 17], [98, 129, 20, 14], [126, 133, 26, 18], [162, 130, 22, 15]];
  casas2.forEach(([x, b, w, al], k) => c_casa(R, x, b, w, al, 4, P.adobe, 120 + k, { escalera: k % 2 === 0, px: 0.25 + (k % 2) * 0.35 }));
  // cántaros y esteras en las azoteas
  for (const [x, y] of [[8, 113], [70, 115], [140, 114], [176, 114]]) c_tinaja(R, x, y, 0.4);
  for (const [x, y] of [[40, 112], [104, 113]]) for (let i = 0; i < 8; i++) { c_ps(B, x + i, y, i % 2 ? P.paja[2] : P.paja[3]); c_ps(B, x + i, y - 1, P.paja[1]); }
  // el suelo de tierra batida: pisadas, piedrecillas, paja, rodadas
  for (let y = 133; y < 180; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x; if (B[i] !== c_CIELO && y < 134) continue; const n = h(x >> 1, y >> 1, 54), n2 = h(x, y, 55), pr = (y - 133) / 47;
    let l = 0.55 + (n - 0.5) * 0.3 + pr * 0.1 + (n2 < 0.05 ? 0.3 : n2 > 0.96 ? -0.3 : 0) + (Math.abs(((x * 0.6 + y * 1.3) % 23) - 11) < 0.6 && y > 150 ? -0.15 : 0);
    let c = c_rampa(P.tierra, l, x, y); if (n2 > 0.993) c = P.paja[3]; B[i] = c; }
  // el camino de tierra pisada que cruza la aldea (y ~149–161): más claro, con dos rodadas, pisadas y piedrecillas
  const camY = (x) => 155 + Math.sin(x * 0.018 + 0.6) * 3 + Math.sin(x * 0.05) * 1;
  for (let x = 0; x < 320; x++) { const yc = camY(x);
    for (let y = Math.floor(yc - 6); y <= Math.ceil(yc + 6); y++) { const dy = y - yc, d = Math.abs(dy) / 6; if (d > 1 || c_u(x, y) < (d - 0.7) * 3.4) continue;
      const rod = Math.abs(Math.abs(dy) - 2.6) < 0.55 && h(x >> 3, dy > 0 ? 1 : 2, 66) > 0.15;
      B[y * 320 + x] = c_rampa(P.tierra, 0.98 - d * 0.2 + (h(x >> 1, y, 67) - 0.5) * 0.22 + (rod ? -0.42 : 0) + (dy > 4.6 ? -0.4 : dy < -5 ? -0.2 : 0), x, y); } }
  for (let k = 0; k < 34; k++) { const x = Math.round(k * 9.4 + h(k, 1, 68) * 5), y = Math.round(camY(x) + (k % 2 ? 1 : -1) * (h(k, 2, 68) * 2)); c_ps(B, x, y, P.tierra[2]); c_ps(B, x + 1, y, P.tierra[1]); if (k % 3 === 0) { c_ps(B, x + 3, y - 1, P.piedraD[3]); c_ps(B, x + 4, y - 1, P.piedraD[1]); } }
  // el huerto de delante (x 84–190, y 166–179): surcos en perspectiva, tierra removida oscura, brotes de lenteja y el
  // murete de piedras que lo cierra por arriba
  for (let y = 166; y < 180; y++) for (let x = 84; x <= 190; x++) { const v = (y - 166) / 13, fx = (x - 137) / (0.55 + v * 0.9), s = ((fx % 7) + 7) % 7, i = y * 320 + x;
    if ((x < 86 || x > 188) && c_u(x, y) < 0.5) continue;
    const lomo = s >= 3, l = lomo ? 0.42 + (s === 3 ? 0.22 : 0) + (h(x >> 1, y, 69) - 0.5) * 0.2 : 0.08 + (h(x, y, 69) - 0.5) * 0.12;
    B[i] = c_rampa(P.tierra, l, x, y);
    if (lomo && s >= 4.4 && s < 5.4 && h(x >> 1, y >> 1, 70) > 0.45) { B[i] = h(x, y, 71) > 0.5 ? P.hierbaL : P.hierba; if (y > 166) B[i - 320] = h(x, y, 72) > 0.6 ? P.hierba : B[i - 320]; } }
  for (let x = 82; x <= 192; x += 4) { const w = 3 + Math.round(h(x, 1, 73) * 2); for (let i = 0; i < w; i++) { c_ps(B, x + i, 165, c_rampa(P.piedraD, 0.75 - i / w * 0.5, x + i, 165)); c_ps(B, x + i, 166, P.piedraD[0]); } c_ps(B, x + 1, 164, P.piedraD[3]); }
  // piedras sueltas por el suelo, con su sombra a la derecha (el sol de la izquierda)
  for (const [x, y, w] of [[8, 166, 6], [62, 175, 5], [70, 163, 4], [200, 172, 7], [222, 166, 4], [272, 174, 6], [44, 160, 3], [176, 148, 3]]) {
    for (let i = 0; i <= w + 2; i++) c_ps(B, x + i + 1, y + 1, c_mezcla(B[(y + 1) * 320 + x + i + 1], P.tierra[0], 0.55));
    for (let j = 0; j < Math.ceil(w / 2); j++) for (let i = j; i <= w - j; i++) c_ps(B, x + i, y - j, c_rampa(P.piedraD, 0.85 - i / w * 0.55 + j * 0.1, x + i, y - j)); }
  // cántaros apoyados junto al camino, con su sombra
  for (const [x, y, s] of [[180, 162, 0.55], [188, 163, 0.45], [12, 152, 0.5]]) { for (let i = -3; i <= 6; i++) c_ps(B, x + i, y + 1, c_mezcla(B[(y + 1) * 320 + x + i], P.tierra[0], 0.5)); c_tinaja(R, x, y, s); }
  // un montón de leña delante de la forja (troncos con sus cortes claros) y una cesta de panes junto al camino
  for (let r = 0; r < 3; r++) for (let q = 0; q < 4 - r; q++) { const cx = Math.round(264 + q * 7 + r * 3.5), cy = 175 - r * 6;
    for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) { const e = Math.hypot(i, j); if (e > 3.3) continue;
      c_ps(B, cx + i, cy + j, e > 2.5 ? (i + j > 0 ? P.madera[0] : P.madera[2]) : e > 1.4 ? (i + j < 0 ? P.paja[3] : P.paja[2]) : e > 0.5 ? P.paja[1] : P.madera[2]); } }
  for (let i = 258; i <= 292; i++) c_ps(B, i, 179, c_mezcla(B[179 * 320 + i], P.tierra[0], 0.5));
  for (let j = 0; j < 6; j++) for (let i = -6 + (j > 3 ? 1 : 0); i <= 6 - (j > 3 ? 1 : 0); i++) c_ps(B, 230 + i, 174 - j, j === 5 ? P.paja[1] : c_rampa(P.paja, 0.65 - i / 14 + ((i + j) & 1 ? -0.2 : 0), 230 + i, 174 - j));
  for (const [i, c] of [[-4, hex('#c88a44')], [-1, hex('#d89a50')], [2, hex('#b87a3a')], [5, hex('#c88a44')]]) { c_ps(B, 230 + i, 168, c); c_ps(B, 231 + i, 168, c); c_ps(B, 230 + i, 167, hex('#e8b870')); }
  for (let i = -5; i <= 8; i++) c_ps(B, 230 + i, 175, c_mezcla(B[175 * 320 + 230 + i], P.tierra[0], 0.55));
  // la sombra de las casas sobre el suelo
  for (let x = 0; x < 196; x++) for (let y = 134; y < 137; y++) B[y * 320 + x] = c_mezcla(B[y * 320 + x], P.tierra[0], 0.5 - (y - 134) * 0.15);
  // el pozo (x 110–126, y 128–142): brocal de piedra, dos postes y el travesaño con la polea
  for (let x = 110; x <= 126; x++) for (let y = 134; y <= 143; y++) { const fila = (y - 134) >> 1, jun = (x + fila * 2) % 5 === 0 || (y - 134) % 2 === 0; B[y * 320 + x] = y === 134 ? P.piedraD[3] : jun ? P.piedraD[0] : c_rampa(P.piedraD, 0.6 - (x - 110) / 16 * 0.4, x, y); }
  for (let x = 112; x <= 124; x++) B[135 * 320 + x] = P.piedraD[0];
  for (let y = 120; y < 134; y++) { B[y * 320 + 111] = P.madera[2]; B[y * 320 + 112] = P.madera[1]; B[y * 320 + 124] = P.madera[2]; B[y * 320 + 125] = P.madera[1]; }
  for (let x = 109; x <= 127; x++) { B[119 * 320 + x] = P.madera[3]; B[120 * 320 + x] = P.madera[1]; }
  // un horno de barro (tannur) delante de las casas, a la izquierda
  for (let j = 0; j < 9; j++) { const mw = 6 - j * 0.45; for (let i = -Math.round(mw); i <= Math.round(mw); i++) c_ps(B, 52 + i, 140 - j, c_rampa(P.adobe, 0.55 - i / mw * 0.35 + (j === 8 ? 0.2 : 0), 52 + i, 140 - j)); }
  c_ps(B, 51, 131, P.madera[0]); c_ps(B, 52, 131, P.madera[0]); c_ps(B, 53, 131, P.madera[0]);
  // ── la forja de Asael (x 196–319): muro de mampostería al fondo, cobertizo de cañas sobre vigas, el horno
  const M = P.muroF;
  for (let x = 196; x < 320; x++) for (let y = 98; y <= 150; y++) { const fila = Math.floor((y - 98) / 4), bx = Math.floor((x + (fila % 2) * 4 + h(fila, 0, 56) * 6) / (7 + (fila % 3))), jun = (y - 98) % 4 === 0 || (x + (fila % 2) * 4 + Math.floor(h(fila, 0, 56) * 6)) % (7 + (fila % 3)) === 0;
    B[y * 320 + x] = jun ? M[0] : c_rampa(M, 0.5 + (h(bx, fila, 57) - 0.5) * 0.5 - (y - 98) * 0.006 + ((y - 98) % 4 === 1 ? 0.15 : 0), x, y); }
  // el hollín sobre la pared, por encima del horno
  for (let x = 262; x < 312; x++) for (let y = 98; y < 120; y++) { const a = c_lim(1 - Math.abs(x - 286) / 26) * c_lim((120 - y) / 22); if (c_u(x, y) < a) B[y * 320 + x] = c_mezcla(B[y * 320 + x], hex('#1a1414'), 0.55); }
  // las herramientas colgadas: tenazas, martillos, una sierra; un estante con lingotes y crisoles
  for (const [x, l] of [[206, 14], [212, 12], [218, 16]]) for (let j = 0; j < l; j++) { c_ps(B, x, 104 + j, hex('#3a3a40')); if (j > l - 4) c_ps(B, x + 1, 104 + j, hex('#5a5a64')); }
  for (const x of [226, 232]) { for (let j = 0; j < 10; j++) c_ps(B, x, 104 + j, P.madera[2]); for (let i = -2; i <= 2; i++) { c_ps(B, x + i, 114, hex('#4a4a52')); c_ps(B, x + i, 115, hex('#2e2e34')); } }
  for (let x = 236; x <= 258; x++) { B[112 * 320 + x] = P.madera[3]; B[113 * 320 + x] = P.madera[1]; }
  for (const [x, c] of [[238, P.oro[2]], [243, hex('#b06a3a')], [248, hex('#8a8a94')], [253, P.oro[1]]]) for (let i = 0; i < 4; i++) { c_ps(B, x + i, 111, c); c_ps(B, x + i, 110, c_mezcla(c, hex('#ffffff'), 0.3)); }
  // las vigas y el techo de cañas (y 90–98), con sus postes en x 198 y 316
  for (let x = 192; x < 320; x++) for (let y = 88; y < 98; y++) { const top = 88 + Math.round((x - 192) * 0.02); if (y < top) continue; const caña = (x + (y % 2)) % 3 === 0; B[y * 320 + x] = y === 97 ? P.madera[0] : c_rampa(P.paja, 0.55 + (caña ? -0.25 : 0.1) - (y - 88) * 0.03 + (h(x >> 1, y, 58) - 0.5) * 0.3, x, y); }
  for (let x = 192; x < 320; x++) if (h(x, 0, 59) < 0.5) c_ps(B, x, 98 + (x % 3 === 0 ? 1 : 0), P.paja[1]);
  for (const px of [198, 316]) for (let y = 97; y <= 150; y++) for (let i = -1; i <= 1; i++) B[y * 320 + px + i] = c_rampa(P.madera, 0.6 - i * 0.35 + (y % 7 === 0 ? -0.2 : 0), px + i, y);
  // el horno: cúpula de piedra y barro con la boca abajo y la chimenea
  const [hx0, hx1, hy] = c_GEO_A.horno, hc = (hx0 + hx1) / 2;
  for (let x = hx0; x <= hx1; x++) for (let y = hy; y <= 150; y++) { const s = (x - hc) / ((hx1 - hx0) / 2), top = hy + Math.round((1 - Math.sqrt(Math.max(0, 1 - s * s))) * 18); if (y < top) continue;
    const fila = (y - hy) >> 2, jun = (y - hy) % 4 === 0 && h(x >> 2, fila, 60) < 0.7, l = 0.62 - s * 0.35 - (y - top < 2 ? -0.1 : 0) + (h(x >> 1, y >> 1, 61) - 0.5) * 0.25;
    B[y * 320 + x] = jun ? P.adobe[0] : c_rampa(P.adobe, l, x, y); }
  for (let x = 280; x <= 292; x++) for (let y = 74; y < hy + 2; y++) { const l = 0.6 - (x - 286) / 6 * 0.4 + (y % 4 === 0 ? -0.2 : 0); B[y * 320 + x] = c_rampa(P.adobe, l, x, y); }
  for (let x = 279; x <= 293; x++) { B[73 * 320 + x] = P.adobe[4]; B[74 * 320 + x] = P.adobe[1]; }
  // la boca (se enciende en cada fotograma) con su arco de piedras
  const [bx0, bx1, by0, by1] = c_GEO_A.boca;
  for (let x = bx0 - 2; x <= bx1 + 2; x++) for (let y = by0 - 2; y <= by1; y++) { const s = (x - (bx0 + bx1) / 2) / ((bx1 - bx0) / 2 + 2), top = by0 - 2 + Math.round((1 - Math.sqrt(Math.max(0, 1 - s * s))) * 5); if (y < top) continue; B[y * 320 + x] = (y - top) < 2 || Math.abs(s) > 0.86 ? P.piedraD[(x + y) % 2 ? 1 : 2] : hex('#1a0e0a'); }
  // el yunque sobre su tocón
  const [yx0, yx1, yt] = c_GEO_A.yunque;
  for (let x = yx0 + 3; x <= yx1 - 3; x++) for (let y = yt + 4; y <= 150; y++) B[y * 320 + x] = c_rampa(P.madera, 0.65 - (x - yx0 - 3) / (yx1 - yx0 - 6) * 0.5 + (y % 3 === 0 ? -0.15 : 0), x, y);
  for (let x = yx0; x <= yx1; x++) for (let y = yt; y <= yt + 4; y++) { if (y === yt + 4 && (x < yx0 + 4 || x > yx1 - 4)) continue; if (y > yt + 1 && x < yx0 + 3) continue; B[y * 320 + x] = y === yt ? hex('#a8a8b4') : c_rampa([hex('#26262c'), hex('#3a3a44'), hex('#585864')], 0.7 - (x - yx0) / (yx1 - yx0) * 0.6, x, y); }
  // la mesa de trabajo (tablero de madera con vetas y patas)
  const [mx0, mx1, my] = c_GEO_A.mesa;
  for (let x = mx0; x <= mx1; x++) { for (let y = my; y <= my + 2; y++) B[y * 320 + x] = y === my ? P.madera[3] : c_rampa(P.madera, 0.5 + (h(x >> 2, y, 62) - 0.5) * 0.4, x, y); }
  for (const lx of [mx0 + 2, mx1 - 2]) for (let y = my + 3; y <= 150; y++) { B[y * 320 + lx] = P.madera[1]; B[y * 320 + lx + 1] = P.madera[0]; }
  for (let x = mx0 + 2; x <= mx1 - 1; x++) B[(my + 10) * 320 + x] = P.madera[1];
  // la cesta de mineral y una artesa con agua para templar
  for (let x = 300; x <= 318; x++) for (let y = 152; y <= 162; y++) { const tr = (x + y) % 2; B[y * 320 + x] = y === 152 ? P.paja[3] : c_rampa(P.paja, tr ? 0.6 : 0.3, x, y); }
  for (let k = 0; k < 12; k++) c_ps(B, 302 + h(k, 1, 63) * 14, 151 - h(k, 2, 63) * 2, k % 2 ? hex('#6a3a2a') : hex('#4a3a3a'));
  for (let x = 236; x <= 258; x++) for (let y = 152; y <= 158; y++) B[y * 320 + x] = y === 152 ? P.madera[3] : y === 153 ? hex('#2a3a48') : c_rampa(P.madera, 0.5 - (y - 152) * 0.05, x, y);
  // el fuelle: odre de piel (su bolsa se pinta en cada fotograma) con su tobera de barro hacia el horno
  for (let x = 300; x <= 306; x++) { B[143 * 320 + x] = P.adobe[1]; B[144 * 320 + x] = P.adobe[0]; }
  return {};
}

// los tonos de los cirros y de las nubes lejanas (más pálidas, casi del color del cielo)
const A_CIRRO = c_r(['#9cc2e8', '#c4def4', '#eef6fc']), A_NUBEL = c_r(['#8eb6de', '#b6d4ee', '#dcecf8']);
// una gallina (5 × 6 px) que anda despacio y picotea a ratos, con su cresta, su pico y su sombra
function a_gallina(B, x, y, t, k, dir) {
  x = Math.round(x); y = Math.round(y);
  const blanca = k % 2 === 0, c = blanca ? hex('#f0ece0') : hex('#a8643a'), cs = blanca ? hex('#bcb4a4') : hex('#6e3c22'), pica = Math.sin(t * 3.1 + k * 2.3) > 0.55;
  for (let i = -3; i <= 3; i++) c_ps(B, x + i, y + 1, c_mezcla(B[Math.min(179, y + 1) * 320 + Math.max(0, Math.min(319, x + i))], c_P.tierra[0], 0.5));
  for (const [i, j, q] of [[-2, -1, 1], [-1, -1, 0], [0, -1, 0], [1, -1, 1], [-3, -2, 1], [-2, -2, 0], [-1, -2, 0], [0, -2, 0], [1, -2, 0], [-2, -3, 0], [-1, -3, 0], [0, -3, 2], [-3, -3, 1], [-3, -4, 1]]) c_ps(B, x + i * dir, y + j, q === 1 ? cs : q === 2 ? c_mezcla(c, hex('#ffffff'), 0.4) : c);
  c_ps(B, x - dir, y, hex('#e0a030')); c_ps(B, x + dir, y, hex('#e0a030'));
  const hx = x + (pica ? 3 : 2) * dir, hy = y + (pica ? -1 : -4);
  c_ps(B, hx, hy, c); c_ps(B, hx, hy - 1, c); c_ps(B, hx, hy - 2, hex('#d02a20')); c_ps(B, hx + dir, hy, hex('#e8a020')); c_ps(B, hx - dir * 0, hy - 1, c); c_ps(B, hx + dir, hy - 1, hex('#201818'));
  if (!pica) c_ps(B, x + dir, y - 3, c);
}

function c_aldea(R, t, o) {
  const { cat } = c_capa(R, 'vig|aldea', () => c_aldeaFijo(R)), B = R.buf, P = c_P;
  const forja = c_lim(o.forja ?? 0);
  c_cielo(R, cat, 100, P.cieloDia, [30, 40, 90, 0.25]);
  // el cielo en tres términos: cirros altos que apenas se mueven, nubes lejanas pálidas sobre el horizonte (se esconden
  // tras el monte), nubes medias y nubes cercanas más grandes y más rápidas; cada una con sombra, cuerpo y luz
  c_jirones(B, cat, t, [[96, 27, 1.5, 0.8, 1], [70, 33, 1.1, 1.2, 2], [120, 25, 1.3, 0.6, 3], [64, 30, 1.0, 1.0, 4], [84, 35, 1.2, 0.9, 5]], A_CIRRO);
  for (const [n, yb, w0, w1, vel, ap, pal, sem] of [[5, 76, 14, 22, 0.5, 0.55, A_NUBEL, 31], [4, 58, 22, 30, 1.3, 0.65, P.nubeDia, 41], [3, 42, 34, 44, 2.6, 0.6, P.nubeDia, 51]])
    for (let k = 0; k < n; k++) { const w = w0 + h(k, sem, 663) * (w1 - w0), y = yb + (h(k, sem, 664) - 0.5) * 8, x = ((k / n * 440 + h(k, sem, 662) * 50 + t * vel) % 440) - 60; c_nube(B, cat, x, y, w, k + sem, pal, ap); }
  // dos bandadas en uve a distinta altura y velocidad, y algún pájaro suelto que planea
  for (let f = 0; f < 2; f++) { const n = [7, 5][f], fx = ((h(f, 1, 47) * 400 + t * [9, 6][f]) % 440) - 60, fy = [56, 70][f] + Math.sin(t * 0.5 + f * 2) * 3, c = f ? hex('#5a6884') : hex('#323442');
    for (let j = 0; j < n; j++) { const fila = Math.ceil(j / 2), lado = j % 2 ? 1 : -1; c_pajaro(B, fx - fila * (5 - f), fy + lado * fila * (3 - f) + Math.sin(t * 2 + j) * 0.6, t, j + f * 7, c); } }
  for (let k = 0; k < 2; k++) { const x = ((h(k, 1, 46) * 340 + t * (4 + k * 3)) % 360) - 20, y = 48 + h(k, 2, 46) * 24 + Math.sin(t * 0.7 + k) * 4; c_pajaro(B, x, y, t * 0.3, k, hex('#3a3a48')); }
  // los humos: el horno de pan, una casa y la chimenea de la forja (más negro y más fuerte con la forja)
  c_humo(R, 52, 129, t, 1, 30, P.humo, 0.3); c_humo(R, 92, 113, t, 2, 22, P.humo, 0.3);
  c_humo(R, 286, 72, t, 3, 26 + forja * 6, [hex('#3a3436'), hex('#5a5458'), hex('#7a7478')], -0.3);
  // la vida de la aldea: una mujer saca agua del pozo (la soga sube y baja), un aguador pasa con su tinaja, uno trabaja en
  // una azotea, cabras que pacen y un perro
  const cubo = 134 + Math.round((Math.sin(t * 1.2) * 0.5 + 0.5) * 6);
  for (let y = 121; y < cubo; y++) c_ps(B, 118, y, hex('#8a7a5a')); c_ps(B, 117, cubo, P.madera[1]); c_ps(B, 118, cubo, P.madera[2]); c_ps(B, 119, cubo, P.madera[1]);
  c_gente(R, 130, 141, t, 1, { dir: -1, trabaja: true });
  const ax = ((t * 9) % 260) - 30; c_gente(R, ax, 136, t, 3, { anda: true, carga: 'tinaja' });
  const bx = 200 - ((t * 6 + 90) % 260); c_gente(R, bx, 138, t, 5, { anda: true, dir: -1, carga: 'haz' });
  c_gente(R, 41, 113, t, 4, { trabaja: true }); c_gente(R, 168, 112, t, 6, { trabaja: true, dir: -1 });
  // gallinas que picotean por el suelo de delante y matas que se mecen al viento
  for (let k = 0; k < 4; k++) { const bx0 = [30, 52, 208, 70][k], by = [170, 175, 178, 168][k], mv = Math.sin(t * 0.35 + k * 1.9), x = bx0 + mv * [10, 7, 8, 5][k], dir = Math.cos(t * 0.35 + k * 1.9) >= 0 ? 1 : -1; a_gallina(B, x, by, t, k, dir); }
  for (const [x, y, n] of [[2, 170, 7], [78, 179, 6], [196, 168, 5], [258, 166, 6], [160, 152, 4], [100, 162, 4]]) for (let i = 0; i < n; i++) c_brizna(R, x + i * 1.6, y, 4 + (i * 5) % 5, Math.sin(t * 1.5 + x * 0.1 + i) * 1.2 + (i - n / 2) * 0.5, i % 3 === 0 ? P.hierbaL : i % 3 === 1 ? P.hierba : P.hierbaS);
  c_cabra(R, 74 + Math.sin(t * 0.3) * 4, 145, t, 1, 1); c_cabra(R, 92, 147, t, 2, -1); c_cabra(R, 160 + Math.sin(t * 0.25 + 1) * 3, 143, t, 3, 1);
  // ── la forja: el fuego de la boca (más vivo con o.forja), el resplandor en el suelo y la pared, el fuelle que respira
  const [bx0, bx1, by0, by1] = c_GEO_A.boca, bc = (bx0 + bx1) / 2, viva = 0.45 + forja * 0.55, bomba = Math.sin(t * 2.4) * 0.5 + 0.5;
  for (let r = 1; r <= 42 * viva + 6; r++) for (let k = 0; k < r * 5; k++) { const a = k / (r * 5) * Math.PI * 2, x = Math.round(bc + Math.cos(a) * r * 1.4), y = Math.round(by1 - 4 + Math.sin(a) * r * 0.7); if (x < 196 || y > 179 || y < 96) continue; if (c_u(x, y) < (1 - r / (42 * viva + 6)) * 0.55) c_aclara(R, x, y, P.fuego[3], 0.22); }
  c_fuego(R, bc, by1, 6, 11 * viva + 2 + bomba * 2 * viva, t, 3, 1);
  for (let x = bx0; x <= bx1; x++) c_ps(B, x, by1, P.fuego[5]);
  // el fuelle: la bolsa de piel se hincha y se vacía
  const [fx0, fx1, fy0, fy1] = c_GEO_A.fuelle, fh = 4 + bomba * 5;
  for (let x = fx0 + 3; x <= fx1; x++) { const s = (x - (fx0 + fx1 + 3) / 2) / ((fx1 - fx0 - 3) / 2), top = Math.round(fy1 - 3 - fh * Math.sqrt(Math.max(0, 1 - s * s))); for (let y = top; y <= fy1; y++) c_ps(B, x, y, c_rampa([hex('#4a2e1c'), hex('#6e4628'), hex('#8e6038'), hex('#aa7a4a')], 0.6 - s * 0.3 - (y - top) * 0.04 + (y === top ? 0.25 : 0), x, y)); }
  for (let x = fx0 + 2; x <= fx1 + 1; x++) c_ps(B, x, fy1, P.madera[0]);
  // el hierro al rojo sobre el yunque y las chispas de cada martillazo
  const [yx0, yx1, yt] = c_GEO_A.yunque;
  if (forja > 0.15) { for (let x = yx0 + 2; x <= yx1 - 4; x++) { c_ps(B, x, yt - 1, c_rampa(P.fuego, 0.75 + Math.sin(t * 5 + x) * 0.1, x, yt - 1)); }
    const golpe = (t * 1.6) % 1; if (golpe < 0.35) for (let k = 0; k < 14 * forja; k++) { const a = -Math.PI / 2 + (h(k, Math.floor(t * 1.6), 64) - 0.5) * 2.6, r = golpe * (14 + h(k, 2, 64) * 16); c_ps(B, (yx0 + yx1) / 2 + Math.cos(a) * r, yt - 2 + Math.sin(a) * r + golpe * golpe * 30, k % 3 ? P.fuego[4] : P.fuego[5]); } }
  // chispas que suben de la boca del horno
  for (let k = 0; k < 6 + forja * 10; k++) { const u = (t * (0.6 + h(k, 1, 65) * 0.5) + h(k, 2, 65)) % 1; c_ps(B, bc + Math.sin(u * 7 + k) * 4 + (h(k, 3, 65) - 0.5) * 10, by0 - 2 - u * 26, u < 0.5 ? P.fuego[4] : P.fuego[2]); }
  // sobre la mesa: tenazas y martillo siempre; con o.forja salen la espada (0.35), las pulseras (0.6) y el tarrito de
  // pintura de ojos con su palillo (0.8); o.espada false la quita (la tiene alguien en la mano)
  const [mx0, mx1, my] = c_GEO_A.mesa;
  for (let i = 0; i < 7; i++) c_ps(B, mx1 - 8 + i, my - 1, hex('#3a3a40')); c_ps(B, mx1 - 2, my - 2, hex('#3a3a40')); c_ps(B, mx1 - 1, my - 2, P.madera[2]);
  if (forja > 0.35 && o.espada !== false) { const br = forja > 0.35 && forja < 0.5 ? 1 : 0;
    for (let i = 0; i < 18; i++) { c_ps(B, mx0 + 2 + i, my - 2, i > 13 ? P.madera[1] : br ? P.fuego[4] : hex('#c8ccd8')); c_ps(B, mx0 + 2 + i, my - 1, i > 13 ? P.madera[0] : hex('#7a7e8a')); }
    c_ps(B, mx0 + 15, my - 3, P.oro[2]); c_ps(B, mx0 + 15, my, P.oro[1]); c_ps(B, mx0 + 2, my - 2, hex('#e8ecf4'));
    if (Math.sin(t * 3) > 0.7) { c_ps(B, mx0 + 8, my - 3, hex('#ffffff')); c_ps(B, mx0 + 8, my - 4, hex('#e0e8ff')); } }
  if (forja > 0.6) for (const [x, c] of [[mx0 + 3, P.oro[3]], [mx0 + 8, P.oro[2]]]) { c_ps(B, x, my - 4, c); c_ps(B, x + 1, my - 4, c); c_ps(B, x - 1, my - 3, c); c_ps(B, x + 2, my - 3, P.oro[1]); c_ps(B, x, my - 2 - (x > mx0 + 5 ? 0 : 0), P.oro[1]); c_ps(B, x + 1, my - 3, P.oro[0]); }
  if (forja > 0.8) { const jx = mx0 + 22; for (let j = 0; j < 4; j++) { c_ps(B, jx, my - 1 - j, hex('#2a2a3a')); c_ps(B, jx + 1, my - 1 - j, hex('#4a4a6a')); c_ps(B, jx + 2, my - 1 - j, hex('#2a2a3a')); } c_ps(B, jx + 1, my - 5, P.oro[2]); c_ps(B, jx + 2, my - 6, P.madera[2]); c_ps(B, jx + 3, my - 7, P.madera[2]); }
  // Asael: una silueta de luz con alas junto al horno (sin cara)
  if (o.asael) c_angel(R, c_GEO_A.asael, 150, t, 9, 1.05, 1);
}

const c_GEO_K = { horizonte: 103, suelo: 150 };

function c_camposFijo(R, marca) {
  const B = R.buf, P = c_P, H = c_GEO_K.horizonte;
  // las colinas lejanas (veladas) y, muy lejos a la izquierda, el Hermón con nieve
  c_monte(R, { cimas: [[44, 64, 60, 50]], base: 98, nieve: 76, roca: [hex('#7a88a8'), hex('#8a98b6'), hex('#9eaac4')], nieveP: P.monteD, monte: null, velo: [hex('#b8c8de'), 0.55], luz: 0.15, sem: 29 });
  for (let x = 0; x < 320; x++) { const top = Math.round(94 + Math.sin(x * 0.03 + 1) * 4 + Math.sin(x * 0.09) * 1.5); for (let y = top; y <= H; y++) B[y * 320 + x] = c_rampa([hex('#7a8a7a'), hex('#8a9a84'), hex('#9caa90')], 0.6 - (y - top) * 0.05 + (h(x >> 1, y, 71) < 0.3 ? -0.3 : 0), x, y); }
  marca(4);   // lo de aquí arriba (cielo y colinas) queda por detrás de los gigantes
  // el campo: centinela (el trigo se pinta en cada fotograma, con el viento y lo comido)
  for (let y = H + 1; y < 142; y++) for (let x = 0; x < 320; x++) B[y * 320 + x] = c_CAMPO;
  // el río: baja del horizonte por la izquierda
  const rio = []; for (let k = 0; k <= 40; k++) { const u = k / 40; rio.push([70 - u * 76 + Math.sin(u * 6) * 8, H + 1 + u * 38, 1 + u * 6]); }
  for (const [x, y, w] of rio) for (let i = -w - 1; i <= w + 1; i++) c_ps(B, x + i, y, Math.abs(i) > w ? P.verdeT[1] : c_AGUA);
  // la senda de tierra en primer término (y 142–160) y la cuneta con piedras y hierba (160–180)
  for (let y = 140; y < 180; y++) for (let x = 0; x < 320; x++) { const b0 = 142 + Math.sin(x * 0.04) * 1.5, b1 = 160 + Math.sin(x * 0.03 + 2) * 2; if (y < b0) { if (y >= 141) B[y * 320 + x] = P.tierra[1]; continue; }
    const n = h(x >> 1, y >> 1, 72), n2 = h(x, y, 73);
    if (y < b1) { const rod = Math.abs(y - (147 + Math.sin(x * 0.04))) < 0.8 || Math.abs(y - (154 + Math.sin(x * 0.04))) < 0.8; B[y * 320 + x] = c_rampa(P.tierra, 0.62 + (n - 0.5) * 0.3 - (rod ? 0.3 : 0) + (n2 < 0.05 ? 0.3 : 0), x, y); }
    else { const l = 0.5 + (n - 0.5) * 0.6 + (n2 < 0.1 ? 0.3 : 0); B[y * 320 + x] = l > 0.7 ? hex('#a8a450') : l > 0.45 ? hex('#7a8440') : l > 0.25 ? hex('#5a6430') : P.tierra[1]; } }
  for (let k = 0; k < 10; k++) c_piedra(R, Math.round(h(k, 1, 74) * 310), 166 + Math.round(h(k, 2, 74) * 12), 4 + Math.round(h(k, 3, 74) * 5), 2 + Math.round(h(k, 4, 74) * 3), P.piedraD, 130 + k);
  // las grietas (se abren en cada fotograma): caminos al azar por el campo y la senda
  const grietas = []; for (let k = 0; k < 7; k++) { let x = 40 + k * 40 + h(k, 1, 75) * 20, y = 112 + h(k, 2, 75) * 40; const pts = [[x, y]]; for (let s = 0; s < 18; s++) { x += (h(k, s, 76) - 0.5) * 8 + (k % 2 ? 2 : -2); y += (h(k, s, 77) - 0.4) * 3; pts.push([x, y]); } grietas.push(pts); }
  return { rio, grietas };
}

// un gigante lejano, VIVO, de espaldas y en silueta azulada (nada de cara ni de violencia), con LUZ DE BORDE dorada del
// sol de la derecha: encorvado, se come la cosecha. k % 3 elige la postura: 0 se agacha, arranca un puñado de mies y se
// lo lleva a la boca; 1 de pie y cargado de hombros, con un haz bajo el brazo del que va comiendo; 2 en cuclillas, con
// las dos manos a la boca por turnos. Respira, mastica (la cabeza cabecea), suelta granza que cae y polvo a los pies.
// (x, y) los pies, alto en px, k su fase, a 0–1 su aparición (trama). Solo pinta sobre lo lejano (cat 1 y 4)
function c_gigante(R, cat, x, y, alto, t, k, a) {
  const B = R.buf, G = c_P.gigante, s = alto / 50, pose = k % 3, resp = Math.sin(t * 1.3 + k) * 0.6 * s;
  const BORDE = [hex('#c8a878'), hex('#f0d49a'), hex('#fff0c8')], PIEL = hex('#5a5068'), PELO = [hex('#2c2c44'), hex('#3a3a54')];
  const cap = (px, py, ax, ay, bx, by, r) => { const dx = bx - ax, dy = by - ay, L2 = dx * dx + dy * dy || 1; let u = ((px - ax) * dx + (py - ay) * dy) / L2; u = u < 0 ? 0 : u > 1 ? 1 : u; const qx = ax + dx * u - px, qy = ay + dy * u - py; return qx * qx + qy * qy <= r * r; };
  const lerp = (p, q, u) => p + (q - p) * u, sube = (u, a0, a1) => c_suave((u - a0) / (a1 - a0));
  // el ciclo de comer: 0–0,35 baja (o tiende la mano), 0,35–0,5 arranca, 0,5–0,75 sube a la boca, 0,75–1 mastica
  const ci = (t * (0.32 + pose * 0.05) + k * 0.37) % 1, baja = ci < 0.5 ? sube(ci, 0, 0.35) : 1 - sube(ci, 0.5, 0.75), boca = sube(ci, 0.55, 0.75) * (ci < 0.95 ? 1 : 1 - sube(ci, 0.95, 1)), masca = ci > 0.7 ? Math.abs(Math.sin(t * 7 + k)) : 0;
  let hip, sh, hx, hy, mI, mD, haz = null, cabDetras;
  if (pose === 0) { const b = 0.25 + baja * 0.75;   // se dobla por la cintura: la espalda se vuelve una joroba y la cabeza se esconde
    hip = y - 21 * s; sh = y - (38 - b * 13) * s + resp; hx = x + 0.5 * s; hy = sh - (6.5 - b * 9) * s + masca * 0.6 * s; cabDetras = b > 0.55;
    mI = [x - lerp(10, 6, b) * s, lerp(sh + 16 * s, y - 2 * s, b)]; mD = boca > 0 ? [lerp(x + 9 * s, hx + 4.5 * s, boca), lerp(sh + 15 * s, hy + 2 * s, boca)] : [x + lerp(10, 6, b) * s, lerp(sh + 16 * s, y - 2 * s, b)]; }
  else if (pose === 1) {   // de pie, cargado de hombros; el haz bajo el brazo izquierdo; la derecha va del haz a la boca
    hip = y - 21 * s; sh = y - 36 * s + resp; hx = x + 1.5 * s + masca * 0.5 * s; hy = sh - 4.5 * s + masca * 0.8 * s; cabDetras = false;
    haz = [x - 13 * s, sh + 1 * s, x - 6 * s, sh + 16 * s]; mI = [x - 10 * s, sh + 12 * s];
    const pr = ci < 0.5 ? sube(ci, 0.1, 0.4) : 1 - sube(ci, 0.5, 0.7); mD = boca > 0 ? [lerp(x + 9 * s, hx + 4.5 * s, boca), lerp(sh + 15 * s, hy + 2 * s, boca)] : [lerp(x + 9 * s, x - 6 * s, pr), lerp(sh + 15 * s, sh + 8 * s, pr)]; }
  else {   // en cuclillas: caderas bajas, rodillas abiertas, manos a la boca por turnos
    hip = y - 11 * s; sh = y - 27 * s + resp; hx = x; hy = sh - 4 * s + masca * 0.7 * s; cabDetras = false;
    const iz = Math.sin(t * 1.6 + k) > 0, lado = sube(Math.abs(Math.sin(t * 1.6 + k)), 0.2, 0.8);
    mI = iz ? [lerp(x - 12 * s, hx - 3.5 * s, lado), lerp(y - 2 * s, hy + 2 * s, lado)] : [x - 12 * s, y - 2 * s]; mD = !iz ? [lerp(x + 12 * s, hx + 3.5 * s, lado), lerp(y - 2 * s, hy + 2 * s, lado)] : [x + 12 * s, y - 2 * s]; }
  // los brazos: del hombro al codo (que sale hacia fuera) y a la mano (un puño)
  const codo = (hx0, m, sd) => { const mx = (hx0 + m[0]) / 2, my = (sh + 2 * s + m[1]) / 2; return [mx + sd * 3 * s, my + 1 * s]; };
  const brazos = [[x - 7.5 * s, mI, codo(x - 7.5 * s, mI, -1)], [x + 7.5 * s, mD, codo(x + 7.5 * s, mD, 1)]];
  const pelo = (px, py) => { const dx = px - hx, dy = py - hy, an = Math.atan2(dy, dx), r = 4.6 * s * (1 + (h(Math.floor(an * 3 + 9), k, 690) - 0.5) * 0.25); return dx * dx + dy * dy * 1.1 <= r * r; };
  // las partes: 6 la mies (haz o puñado), 3 la cabeza (pelo), 4 los brazos, 2 la espalda, 7 el taparrabos, 1 las piernas
  const dentro = (px, py) => {
    if (haz) { const dx = haz[0] - haz[2], dy = haz[1] - haz[3], L2 = dx * dx + dy * dy, u = ((px - haz[2]) * dx + (py - haz[3]) * dy) / L2; if (u >= -0.05 && u <= 1.15) { const qx = haz[2] + dx * u - px, qy = haz[3] + dy * u - py, w = (1.5 + u * u * 3.4) * s * (u > 0.9 ? 1 + (h(Math.round(px + py), 3, 695) - 0.5) * 0.8 : 1); if (qx * qx + qy * qy <= w * w) return Math.abs(u - 0.42) < 0.05 ? 8 : 6; } }
    if ((boca > 0.3 || pose === 2) && (cap(px, py, mD[0], mD[1], mD[0] + 2.5 * s, mD[1] - 3 * s, 1.1 * s) || (pose === 2 && cap(px, py, mI[0], mI[1], mI[0] - 2.5 * s, mI[1] - 3 * s, 1.1 * s)))) return 6;
    if (!cabDetras && pelo(px, py)) return 3;
    for (const [hx0, m, cd] of brazos) if (cap(px, py, hx0, sh + 2 * s, cd[0], cd[1], 2.4 * s) || cap(px, py, cd[0], cd[1], m[0], m[1], 1.9 * s) || (px - m[0]) ** 2 + (py - m[1]) ** 2 <= 5.5 * s * s) return 4;
    if (((px - x) / (9 * s)) ** 2 + ((py - sh - 2.4 * s) / (3.4 * s)) ** 2 <= 1) return 2;   // los hombros, redondos
    if (cap(px, py, x - 3 * s, sh - 1 * s, x + 3 * s, sh - 1 * s, 2.6 * s)) return 2;       // el cuello cargado
    if (py >= sh + 2 * s && py <= hip) { const v = (py - sh) / (hip - sh); if (Math.abs(px - x) <= (8.4 - v * 3) * s) return 2; }   // la espalda en uve
    if (cabDetras && pelo(px, py)) return 3;
    if (py >= hip - 1 && py <= hip + 6 * s && Math.abs(px - x) <= 7 * s - (py - hip) * 0.1 && py <= hip + 4 * s + (h(px, 1, 691) * 2.2) * s) return 7;
    if (py >= hip) { if (pose === 2) { if (cap(px, py, x - 4 * s, hip, x - 10 * s, y - 6 * s, 3 * s) || cap(px, py, x - 10 * s, y - 6 * s, x - 7 * s, y, 2.4 * s) || cap(px, py, x + 4 * s, hip, x + 10 * s, y - 6 * s, 3 * s) || cap(px, py, x + 10 * s, y - 6 * s, x + 7 * s, y, 2.4 * s)) return 1; }
      else if (cap(px, py, x - 3.5 * s, hip, x - 4.5 * s, y - 1, 2.6 * s) || cap(px, py, x + 3.5 * s, hip, x + 4.5 * s, y - 1, 2.6 * s)) return 1; }
    return 0; };
  const x0 = Math.floor(x - 22 * s), x1 = Math.ceil(x + 22 * s), y0 = Math.floor(y - 50 * s);
  for (let py = y0; py <= y + 1; py++) for (let px = x0; px <= x1; px++) {
    if (px < 0 || px > 319 || py < 0 || py > 179 || c_calma(px, py)) continue; const i = py * 320 + px; if (cat[i] !== 1 && cat[i] !== 4) continue; if (a < 1 && c_u(px, py) > a) continue;
    const q = dentro(px, py); if (!q) continue;
    // la luz: de la derecha y de arriba; el borde que da al sol se enciende, el de la izquierda se hunde
    const der = !dentro(px + 1, py), der2 = !dentro(px + 2, py), arr = !dentro(px, py - 1), izq = !dentro(px - 1, py), fx = (px - x) / (10 * s);
    let c;
    if (q === 8) c = hex('#5a4024');   // la atadura de la gavilla
    else if (q === 6) c = c_rampa(c_P.trigo, 0.45 + fx * 0.3 + (((px - py) & 1) ? 0.15 : -0.15) + (h(px, py, 692) - 0.5) * 0.4, px, py);
    else if (q === 3) c = (Math.round(px - hx + py * 0.5) % 3 === 0) ? PELO[0] : (fx > 0.1 ? G[1] : PELO[1]);
    else if (q === 7) c = c_mezcla(G[0], hex('#6a5040'), 0.45 + ((px + py) % 4 === 0 ? 0.15 : 0));
    else { let l = 0.38 + fx * 0.45 + (q === 4 ? 0.1 : 0) - (q === 1 ? 0.15 : 0);
      if (q === 2) { const sp = Math.abs(px - x) < 0.8 && py > sh + 3 * s; if (sp) l -= 0.3;   // la columna
        for (const sd of [-1, 1]) { const ex = (px - (x + sd * 4 * s)) / (2.8 * s), ey = (py - (sh + 6 * s)) / (3.4 * s); if (ex * ex + ey * ey < 1) l += sd > 0 ? 0.2 : 0.1; }   // los omóplatos
        if (py > hip - 3 * s) l -= 0.12; }
      c = c_rampa(G, l, px, py); c = c_mezcla(c, PIEL, 0.2); }
    if (q !== 6 && q !== 8) { if (der) c = arr ? BORDE[2] : BORDE[1]; else if (der2 && fx > -0.2) c = c_mezcla(c, BORDE[0], 0.55); else if (arr && fx > -0.5) c = c_mezcla(c, BORDE[1], 0.4 + fx * 0.3); else if (izq) c = G[0]; }
    else if (der || arr) c = c_P.trigo[4];
    B[i] = c; }
  // la granza que se le cae de la boca y de las manos, el polvo a los pies y las espigas que arranca
  const caen = (bx, by, n, sem) => { for (let j = 0; j < n; j++) { const u = (t * 0.9 + h(j, sem, 693)) % 1, px = Math.round(bx + (h(j, sem, 694) - 0.5) * 6 * s + Math.sin(t * 3 + j) * u * 2), py = Math.round(by + u * 22 * s); if (px < 0 || px > 319 || py < 0 || py > 179 || c_calma(px, py)) continue; const ii = py * 320 + px; if ((cat[ii] === 1 || cat[ii] === 4) && (a >= 1 || c_u(px, py) < a)) B[ii] = j % 3 ? c_P.trigo[3] : c_P.trigo[4]; } };
  if (masca > 0 || boca > 0.5) caen(hx + 3 * s, hy + 4 * s, 7, 1 + k);
  if (pose === 1) caen(haz[2] - 2 * s, haz[3], 4, 5 + k);
  for (let j = 0; j < 10; j++) { const u = (t * 0.25 + j / 10) % 1, px = Math.round(x + (j - 4.5) * 2.6 * s + Math.sin(t + j) * 2), py = Math.round(y - 1 - u * 6 * s); if (px < 0 || px > 319 || py < 0 || py > 179) continue; const ii = py * 320 + px; if ((cat[ii] === 1 || cat[ii] === 4) && c_u(px, py) < (1 - u) * 0.7 * a) B[ii] = c_mezcla(B[ii], c_P.polvo[2], 0.6); }
}
function c_campos(R, t, o) {
  const { cat, info } = c_capa(R, 'vig|campos', (marca) => c_camposFijo(R, marca)), B = R.buf, P = c_P, H = c_GEO_K.horizonte;
  const com = c_lim(o.comidos ?? 0), gr = c_lim(o.grieta ?? 0), gig = c_lim(o.gigantes ?? (com > 0 ? 1 : 0));
  // el cielo: con la grieta se tiñe de polvo cerca del horizonte
  c_cielo(R, cat, H + 1, P.cieloDia, [250, 60, 100, 0.2]);
  if (gr > 0) for (let y = 30; y <= H; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x; if (cat[i] !== 1) continue; const a = gr * 0.55 * ((y - 30) / (H - 30)); if (c_u(x, y) < a * 1.4) B[i] = c_mezcla(B[i], P.polvo[1], 0.5); }
  for (let k = 0; k < 5; k++) { const w = [40, 26, 32, 20, 28][k], y = [40, 56, 30, 72, 64][k], x = ((h(k, 1, 663) * 420 + t * (1 + k * 0.7)) % 440) - 60; c_nube(B, cat, x, y, w, k + 31, gr > 0.5 ? [hex('#a8a098'), hex('#c8c0b0'), hex('#e8e0d0')] : P.nubeDia, 0.7, false); }
  // los gigantes, muy lejos, de espaldas, sobre el horizonte: se llevan las mieses hacia la derecha
  if (gig > 0) [[78, 50, 0], [168, 58, 1], [244, 52, 2]].forEach(([x, al, k]) => c_gigante(R, cat, x + com * 22, H + 2, al, t, k, gig));
  // cuervos que bajan al rastrojo
  for (let k = 0; k < 6; k++) { const x = ((h(k, 1, 47) * 340 + t * (8 + k)) % 360) - 20, y = 60 + h(k, 2, 47) * 30 + Math.sin(t * 1.1 + k) * 4; c_pajaro(B, x, y, t, k, hex('#26222c')); }
  // el trigo: hileras en perspectiva, espigas con trama, las olas del viento; lo comido (de izquierda a derecha) se queda
  // en rastrojo y tierra con surcos
  const T = P.trigo, Q = P.rastrojo;
  for (let y = H + 1; y < 142; y++) { const v = (y - H) / (142 - H), esc = 1 + v * 3, fila = y * 320, frente = com * 380 - 30;
    for (let x = 0; x < 320; x++) { const i = fila + x; if (cat[i] !== 2) continue;
      const borde = frente + (h(y >> 1, 0, 78) - 0.5) * 16 + Math.sin(y * 0.3) * 4;
      if (x < borde) { const surco = ((y - H) % Math.max(2, Math.round(esc * 1.6))) === 0, l = 0.5 + (h(x >> 1, y, 79) - 0.5) * 0.4 - (surco ? 0.3 : 0) + (h(x, y, 80) < 0.08 + v * 0.06 ? 0.35 : 0) - (x > borde - 3 ? -0.2 : 0);
        B[i] = c_rampa(Q, l, x, y); continue; }
      // las hileras (más separadas cerca), las espigas como motas claras con su sombra, la ola del viento que las dobla
      const fh = Math.max(1, Math.round(1 + v * 4)), enFila = (y - H) % (fh + 1), w = Math.sin(x * 0.035 - t * 1.4 + y * 0.12) * 0.5 + 0.5, w2 = Math.sin(x * 0.09 + t * 0.9 - y * 0.05);
      const dobla = Math.round(w * v * 2), n = h(Math.floor((x + dobla) / esc), Math.floor(y / (esc * 0.7)), 81), es = h(Math.floor((x + dobla) / Math.max(1, esc * 0.8)), y, 84);
      let l = 0.32 + n * 0.3 + w * 0.32 * (0.4 + v) + w2 * 0.06 - (v < 0.08 ? 0.12 : 0) + (x - borde < 4 ? -0.25 : 0) + (enFila === 0 ? -0.3 : 0) + (es > 0.8 ? 0.25 : es < 0.12 ? -0.22 : 0);
      let c = c_rampa(T, l, x, y); if (h(x >> 1, y >> 1, 85) > 0.996) c = hex('#c8302a');   // alguna amapola
      B[i] = c; } }
  // los olivos del campo (encima del trigo)
  for (const [x, y, s, k] of [[22, 122, 1.0, 1], [140, 112, 0.6, 2], [212, 116, 0.75, 3], [296, 128, 1.2, 4], [104, 108, 0.45, 5]]) c_olivo(R, x, y, s, 80 + k);
  // el río: agua que corre, con brillos y el cielo reflejado
  for (const [x, y, w] of info.rio) for (let i = -w; i <= w; i++) { const px = Math.round(x + i), py = Math.round(y); if (px < 0 || px > 319) continue; const q = py * 320 + px; if (cat[q] !== 3) continue;
    const br = Math.sin(px * 0.8 + py * 0.3 - t * 4) > 0.75; B[q] = br ? hex('#e8f4ff') : c_rampa([hex('#3a6a90'), hex('#4a8ab0'), hex('#7ab4d4'), hex('#a8d4ec')], 0.5 - i / Math.max(1, w) * 0.25 + (h(px >> 1, py + Math.floor(t * 3), 82) - 0.5) * 0.3, px, py); }
  // la gente del campo: un segador agachado y uno con un haz, al otro lado (pequeños, lejos)
  if (com < 0.5) { c_gente(R, 250, 120, t, 2, { trabaja: true }); c_gente(R, 270 - ((t * 4) % 40), 124, t, 6, { anda: true, dir: -1, carga: 'haz' }); }
  // la grieta: se abre por el campo y la senda, oscura con el labio de luz; el polvo sube hacia el cielo
  if (gr > 0) {
    for (const pts of info.grietas) { const n = Math.floor((pts.length - 1) * gr); for (let s = 0; s < n; s++) { const [x0, y0] = pts[s], [x1, y1] = pts[s + 1]; R.linea(Math.round(x0), Math.round(y0), Math.round(x1), Math.round(y1), hex('#2a1a12')); R.linea(Math.round(x0), Math.round(y0) - 1, Math.round(x1), Math.round(y1) - 1, P.polvo[2]); } }
    for (let k = 0; k < 70 * gr; k++) { const u = (t * (0.15 + h(k, 1, 83) * 0.1) + h(k, 2, 83)) % 1, bx0 = 30 + h(k, 3, 83) * 260, yy = 140 - u * 110, xx = bx0 + Math.sin(u * 6 + k) * 8 * u, r = 1 + u * 4;
      for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { if (i * i + j * j > r * r) continue; const px = Math.round(xx + i), py = Math.round(yy + j); if (py < 0 || py > 179 || px < 0 || px > 319 || c_calma(px, py)) continue; if (c_u(px, py) > (1 - u) * 0.7 * gr) continue; c_aclara(R, px, py, P.polvo[(i + j) < 0 ? 2 : 1], 0.45); } } }
}
const c_GEO_R = { suelo: 150, agua: [118, 146], piedra: [118, 142, 146], palacio: [84, 176, 24, 80], sauce: 22 };

function c_rioFijo(R) {
  const B = R.buf, P = c_P, [a0, a1] = c_GEO_R.agua;
  c_monte(R, { cimas: [[246, 56, 120, 110], [212, 66, 80, 80]], base: 112, nieve: 82, roca: P.monteR.slice(0, 4), nieveP: P.monteR.slice(3), monte: P.orillaR, velo: [hex('#2a2a50'), 0.5], luz: 0.12, sem: 37 });
  // las lomas lejanas a la izquierda, oscuras
  for (let x = 0; x < 320; x++) { const top = Math.round(102 + Math.sin(x * 0.05) * 3 + Math.sin(x * 0.13 + 1) * 1.5); for (let y = top; y < 114; y++) if (B[y * 320 + x] === c_CIELO || y > 108) B[y * 320 + x] = c_rampa(P.orillaR, 0.4 - (y - top) * 0.04, x, y); }
  // la otra orilla: chopos y matas oscuras contra el agua
  for (let k = 0; k < 15; k++) { const x = 64 + k * 17 + h(k, 1, 84) * 14 + (k % 4 === 3 ? 6 : 0), al = 6 + h(k, 2, 84) * 16 * (k % 3 === 1 ? 1.3 : 0.8); for (let j = 0; j < al; j++) { const mw = Math.sin((j + 1) / al * Math.PI) * (2 + al * 0.12); for (let i = -mw; i <= mw; i++) c_ps(B, x + i, 116 - j, c_rampa(P.orillaR, 0.3 + (i < 0 ? 0.25 : 0) + (h(Math.round(x + i), j, 85) - 0.5) * 0.4, Math.round(x + i), 116 - j)); } }
  for (let x = 0; x < 320; x++) for (let y = 114; y < a0; y++) B[y * 320 + x] = c_rampa(P.orillaR, 0.35 + (h(x >> 1, y, 86) - 0.5) * 0.5, x, y);
  // el agua (centinela: refleja lo de arriba en cada fotograma)
  for (let y = a0; y < a1; y++) for (let x = 0; x < 320; x++) B[y * 320 + x] = c_AGUA;
  // piedras en el río
  for (const [x, y, w, al, s] of [[46, 134, 10, 4, 1], [182, 128, 7, 3, 2], [236, 138, 12, 5, 3], [290, 126, 8, 3, 4]]) c_piedra(R, x, y, w, al, P.piedraR, 140 + s);
  // la orilla de aquí: hierba oscura, guijarros, y la piedra plana donde se sienta Enoc
  for (let y = a1; y < 180; y++) for (let x = 0; x < 320; x++) { const n = h(x >> 1, y >> 1, 87), n2 = h(x, y, 88), borde = y < a1 + 2 + Math.sin(x * 0.2) * 1.5;
    let c = borde ? P.piedraR[1] : c_rampa([hex('#1e2a26'), hex('#28362e'), hex('#344434'), hex('#44543c')], 0.45 + (n - 0.5) * 0.6 + (n2 < 0.07 ? 0.35 : 0) + (y - a1) * 0.006, x, y);
    if (!borde && n2 > 0.97) c = P.piedraR[2 + (n2 > 0.985 ? 1 : 0)]; B[y * 320 + x] = c; }
  const [px0, px1, pt] = c_GEO_R.piedra;
  for (let x = px0; x <= px1; x++) for (let y = pt; y <= pt + 8; y++) { const s = (x - (px0 + px1) / 2) / ((px1 - px0) / 2), top = pt + Math.round(s * s * 3); if (y < top) continue; B[y * 320 + x] = c_rampa(P.piedraR, y === top ? 0.95 : 0.6 - s * 0.3 - (y - top) * 0.06, x, y); }
  for (let x = px0 - 1; x <= px1 + 3; x++) B[(pt + 9) * 320 + x] = hex('#141a18');
  // el sauce de la izquierda: tronco grueso y nudoso (las ramas que cuelgan se mueven en cada fotograma)
  const sx = c_GEO_R.sauce;
  for (let y = 70; y < 152; y++) { const v = (152 - y) / 82, xc = sx + Math.sin(v * 3) * 4 + v * 6, mw = 4.5 - v * 2.2; for (let i = -mw; i <= mw; i++) c_ps(B, xc + i, y, c_rampa([hex('#1a1614'), hex('#2a2420'), hex('#3e3430'), hex('#54483e')], 0.5 - i / mw * 0.4 + (Math.round(y + i * 2) % 6 === 0 ? -0.25 : 0), Math.round(xc + i), y)); }
  for (const [x0, y0, x1, y1] of [[28, 84, 58, 66], [26, 96, 2, 74], [30, 78, 44, 56]]) for (let q = 0; q <= 1; q++) R.linea(x0, y0 + q, x1, y1 + q, q ? hex('#1a1614') : hex('#3e3430'));
  // juncos de la orilla
  for (let k = 0; k < 40; k++) { const x = h(k, 1, 89) * 320, y = a1 + 1 + h(k, 2, 89) * 3; if (x > 110 && x < 150) continue; c_brizna(R, x, y, 6 + h(k, 3, 89) * 8, (h(k, 4, 89) - 0.5) * 3, k % 3 ? hex('#3a4a2e') : hex('#56663a')); }
  return {};
}

// el palacio del sueño, flotando: muros de cristal y granizo con fuego en las juntas, almenas de llamas, la puerta de luz
// (sin ninguna figura); a 0–1 aparece (trama); pu 0–1 cierra sus puertas
function c_palacioSueno(R, t, a, pu) {
  const B = R.buf, P = c_P, [x0, x1, y0, y1] = c_GEO_R.palacio, cx = (x0 + x1) / 2;
  const ps = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x < 0 || x > 319 || y < 0 || y > 179 || c_calma(x, y)) return; if (c_u(x, y) > a) return; B[y * 320 + x] = c; };
  // el resplandor alrededor
  for (let y = y0 - 14; y < y1 + 20; y++) for (let x = x0 - 30; x <= x1 + 30; x++) { const d = Math.hypot((x - cx) / ((x1 - x0) / 2 + 30), (y - (y0 + y1) / 2) / ((y1 - y0) / 2 + 18)); if (d > 1 || c_calma(x, y)) continue; if (c_u(x, y) < (1 - d) * a * (0.9 - pu * 0.3)) c_aclara(R, x, y, hex('#c8d8ff'), 0.3); }
  // la nube de luz sobre la que se asienta
  for (let x = x0 - 12; x <= x1 + 12; x++) { const s = (x - cx) / ((x1 - x0) / 2 + 12), al = Math.round(6 * Math.sqrt(Math.max(0, 1 - s * s)) + Math.sin(x * 0.4 + t) * 1.2); for (let j = 0; j <= al; j++) ps(x, y1 + 2 - j + al, c_rampa(P.nieveN, 0.2 + j / Math.max(1, al) * 0.3 + (s > 0 ? 0.2 : 0), x, y1 + 2 - j + al)); }
  // el cuerpo: torres a los lados y el muro central con la puerta grande; bloques de cristal (hielo) con juntas de fuego
  const cuerpos = [[x0, x0 + 18, y0 + 10], [x1 - 18, x1, y0 + 10], [x0 + 18, x1 - 18, y0 + 20]];
  for (const [ax, bx, top] of cuerpos) for (let x = ax; x <= bx; x++) for (let y = top; y <= y1; y++) {
    const fila = Math.floor((y - top) / 8), col = Math.floor((x + (fila % 2) * 6) / 12), jun = (y - top) % 8 === 0 || (x + (fila % 2) * 6) % 12 === 0, s = (x - ax) / (bx - ax);
    if (jun) { const f = Math.sin(t * 6 + x * 0.6 + y * 0.9) * 0.5 + 0.5; ps(x, y, h(col, fila, 109) < 0.55 ? c_rampa(P.fuego, 0.4 + f * 0.5, x, y) : P.hielo[1]); continue; }
    const fac = Math.sin((x * 0.8 - y * 1.2) * (0.45 + h(col, fila, 110) * 0.5) + col) > 0.5;
    ps(x, y, c_rampa(P.cristal, 0.6 - s * 0.35 + (fac ? 0.25 : 0) + (h(col, fila, 111) - 0.5) * 0.2 + (Math.sin((x - y) * 0.5 + t * 0.8) > 0.93 ? 0.35 : 0), x, y)); }
  // las almenas de llamas sobre cada cuerpo
  for (const [ax, bx, top] of cuerpos) for (let x = ax + 2; x < bx; x += 5) { const al = 4 + Math.sin(t * 8 + x) * 2 + h(x, 0, 90) * 3; for (let j = 0; j < al; j++) ps(x + Math.sin(t * 9 + j + x) * 0.6, top - 1 - j, c_rampa(P.fuego, 0.9 - j / al * 0.7, x, top - j)); ps(x + 1, top - 1, P.fuego[3]); }
  // la puerta: un arco de luz blanca; o.puerta cierra las dos hojas (cristal con bordes de oro) hasta dejar una raya
  const dx0 = cx - 9, dx1 = cx + 9, dy0 = y0 + 34, dy1 = y1, ab = (1 - c_suave(pu)) * 9;
  for (let x = dx0; x <= dx1; x++) for (let y = dy0; y <= dy1; y++) { const s = (x - cx) / 9, top = dy0 + Math.round((1 - Math.sqrt(Math.max(0, 1 - s * s))) * 6); if (y < top) continue;
    const dentro = Math.abs(x - cx) <= ab; ps(x, y, dentro ? (Math.abs(x - cx) < ab * 0.5 ? hex('#ffffff') : P.luzP[0]) : c_rampa(P.oro, Math.abs(Math.abs(x - cx) - ab) < 1.2 ? 0.95 : 0.4 + (x < cx ? 0.2 : 0) + ((y - top) % 4 === 0 ? -0.2 : 0), x, y)); }
  // el haz de luz que sale de la puerta y se apaga al cerrarla
  if (ab > 0.5) for (let y = dy1 + 1; y < dy1 + 30; y++) { const w = ab * (1 + (y - dy1) * 0.15); for (let x = cx - w; x <= cx + w; x++) if (c_u(Math.round(x), y) < (1 - (y - dy1) / 30) * 0.6 * (ab / 9) * a) c_aclara(R, x, y, hex('#fff8e0'), 0.4); }
}

function c_rio(R, t, o) {
  const { cat } = c_capa(R, 'vig|rio', () => c_rioFijo(R)), B = R.buf, P = c_P, [a0, a1] = c_GEO_R.agua;
  const sueno = c_lim(o.sueno ?? 0), pu = c_lim(o.puerta ?? 0), llu = c_lim(o.lluvia ?? 0);
  // el cielo del anochecer, que se hace noche cerrada con el sueño (la rampa se mezcla con la de la noche)
  const nq = Math.round(sueno * 6) / 6, RP = nq > 0 ? P.cieloRio.map((c, i) => c_mezcla(c, P.cieloNoche[Math.min(7, Math.round(i * 0.75))], nq * 0.85)) : P.cieloRio;
  c_cielo(R, cat, 116, RP, [300, 108, 110, 0.15 * (1 - sueno)]);
  c_estrellas(B, cat, t, 200, 108, 0.12 + sueno * 0.88);
  c_jirones(B, cat, t, [[110, 70, 1.4, 0.9, 1], [80, 86, 1.2, 1.4, 2], [90, 56, 1.1, 0.6, 3]], [c_mezcla(hex('#3a3060'), hex('#141838'), sueno), c_mezcla(hex('#7a5076'), hex('#2a3058'), sueno), c_mezcla(hex('#e08a78'), hex('#4a5490'), sueno)]);
  // a lo lejos, a la izquierda, nubes de lluvia con sus cortinas (o.lluvia)
  if (llu > 0) { const NL = [c_mezcla(hex('#262a44'), hex('#101430'), sueno), c_mezcla(hex('#3a3e5c'), hex('#1a2040'), sueno), c_mezcla(hex('#8a6a7a'), hex('#323a60'), sueno)]; for (let k = 0; k < 5; k++) c_nube(B, cat, 6 + k * 24 + Math.sin(t * 0.2 + k) * 4, 80 + (k % 2) * 5, 30 + (k % 3) * 8, 50 + k, NL, 0.85);
    for (let y = 86; y < 104; y++) for (let x = 0; x < 110; x++) { const i = y * 320 + x; if (cat[i] !== 1) continue; if (h(x, Math.floor((y - t * 30) / 3), 92) < 0.25 * llu && (x + y) % 2 === 0) B[i] = c_mezcla(B[i], hex('#5a6488'), 0.6); } }
  // el palacio del sueño
  if (sueno > 0) c_palacioSueno(R, t, c_suave(sueno * 1.4 - 0.2), pu);
  // el agua: refleja lo de arriba (con ondas que la desplazan), oscurecida; brillos que corren río abajo y espuma junto a
  // las piedras
  for (let y = a0; y < a1; y++) { const my = 2 * a0 - y - 2, v = (y - a0) / (a1 - a0);
    for (let x = 0; x < 320; x++) { const i = y * 320 + x; if (cat[i] !== 3) continue; const ond = Math.round(Math.sin(y * 0.7 + t * 1.6 + x * 0.03) * (0.6 + v * 1.4)), sx = Math.max(0, Math.min(319, x + ond));
      let c = my >= 0 ? B[my * 320 + sx] : P.cieloRio[0]; c = c_mezcla(c, hex('#141c38'), 0.35 + v * 0.25);
      if (h(Math.floor((x - t * 9) / 3), y, 97) > 0.965 - v * 0.02) c = c_mezcla(c, hex('#c8d4f0'), 0.45); else if ((y - a0) % 5 === 2 && Math.sin(x * 0.11 - t * 2 + y) > 0.6) c = c_mezcla(c, hex('#0c1028'), 0.3);
      B[i] = c; } }
  for (const [x, y, w] of [[46, 134, 10], [182, 128, 7], [236, 138, 12], [290, 126, 8]]) for (let k = 0; k < 6; k++) { const u = (t * 0.9 + k / 6) % 1; c_ps(B, x + w + 1 + u * 10, y - 1 + Math.sin(k * 2) * 1.5, c_mezcla(hex('#a8b8e0'), hex('#2a3458'), u)); }
  // las ramas del sauce, que cuelgan hasta el agua y se mecen
  const sx = c_GEO_R.sauce;
  for (let k = 0; k < 26; k++) { const rx = sx - 18 + k * 2.6 + h(k, 1, 93) * 3, ry = 58 + h(k, 2, 93) * 16 + Math.abs(k - 10) * 0.6, lar = 40 + h(k, 3, 93) * 34;
    for (let j = 0; j < lar; j++) { const u = j / lar, xx = rx + Math.sin(t * 0.9 + k * 0.5 + u * 2) * u * u * 4 + u * 3; if (ry + j > 150) break; c_ps(B, xx, ry + j, (j + k) % 4 === 0 ? hex('#5a6a3a') : (k % 3 ? hex('#2e3a26') : hex('#3e4c2c'))); if (j % 3 === 0) c_ps(B, xx + 1, ry + j, hex('#46562e')); } }
  for (let j = 0; j < 40; j++) for (let i = 0; i < 46; i++) { const x = sx - 22 + i, y = 52 + j, d = Math.hypot((i - 23) / 23, (j - 14) / 16); if (d > 1 || h(x >> 1, y >> 1, 94) < 0.35) continue; c_ps(B, x, y, c_rampa([hex('#1e2a1e'), hex('#2e3a26'), hex('#3e4c2c'), hex('#56663a')], 0.6 - d * 0.4 + (i < 18 ? 0.15 : -0.1) + (h(x, y, 95) - 0.5) * 0.3, x, y)); }
  // luciérnagas y polillas sobre el agua
  for (let k = 0; k < 10; k++) { const x = 60 + h(k, 1, 96) * 220 + Math.sin(t * 0.6 + k) * 8, y = 108 + h(k, 2, 96) * 36 + Math.sin(t * 1.1 + k * 2) * 3; if (Math.sin(t * 2 + k * 1.3) > 0) { c_ps(B, x, y, P.luciernaga); c_aclara(R, x + 1, y, P.luciernaga, 0.35); c_aclara(R, x, y + 1, P.luciernaga, 0.35); } }
}

// el palacio de cerca: un salón en perspectiva con el suelo de cristal, muros de granizo con fuego en las juntas, lenguas
// de fuego que suben por los zócalos, un techo de estrellas con relámpagos y, al fondo, la puerta de luz cegadora (sin
// figura); o.puerta 0–1 cierra sus hojas
const c_GEO_P = { suelo: 150, fuga: [160, 92], fondo: [112, 208, 58, 124], puerta: [136, 184, 70, 124] };

function c_palacioFijo(R) {
  const B = R.buf, P = c_P, [vx, vy] = c_GEO_P.fuga, [fx0, fx1, fy0, fy1] = c_GEO_P.fondo;
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const i = y * 320 + x;
    // el techo (por encima de las líneas que van de las esquinas al fondo)
    const tIz = fy0 * (x / fx0), tDe = fy0 * ((319 - x) / (319 - fx1));
    if ((x < fx0 && y < tIz) || (x > fx1 && y < tDe) || (x >= fx0 && x <= fx1 && y < fy0)) { const d = Math.hypot(x - vx, (y - vy) * 1.5) / 200; B[i] = c_rampa(P.techoP, 0.7 - d * 0.8 + (h(x >> 1, y >> 1, 97) - 0.5) * 0.2, x, y); continue; }
    // el suelo (por debajo de las líneas del fondo a las esquinas de abajo)
    const sIz = fy1 + (180 - fy1) * ((fx0 - x) / (fx0 + 40)), sDe = fy1 + (180 - fy1) * ((x - fx1) / (360 - fx1));
    if ((x < fx0 && y > sIz) || (x > fx1 && y > sDe) || (x >= fx0 && x <= fx1 && y > fy1)) { B[i] = c_CAMPO; continue; }
    // el fondo con la puerta y los muros de los lados (se pintan en cada fotograma: las juntas de fuego laten)
    B[i] = c_AGUA; }
  return {};
}

function c_palacio(R, t, o) {
  const { cat } = c_capa(R, 'vig|palacio', () => c_palacioFijo(R)), B = R.buf, P = c_P, [vx, vy] = c_GEO_P.fuga, [fx0, fx1, fy0, fy1] = c_GEO_P.fondo, [dx0, dx1, dy0, dy1] = c_GEO_P.puerta;
  const pu = c_lim(o.puerta ?? 0), ab = (1 - c_suave(pu)), luz = 0.25 + ab * 0.75, cxp = (dx0 + dx1) / 2, mw = (dx1 - dx0) / 2;
  // los muros (cat 3) y el fondo: bloques de hielo en perspectiva, juntas de fuego que laten
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x; if (cat[i] !== 3) continue;
    if (x >= fx0 && x <= fx1) { // el muro del fondo
      const enP = x >= dx0 && x <= dx1 && y >= dy0 + Math.round((1 - Math.sqrt(Math.max(0, 1 - ((x - cxp) / mw) ** 2))) * 12);
      if (enP) { const dd = Math.abs(x - cxp); B[i] = dd <= ab * mw ? (dd < ab * mw * 0.6 ? hex('#ffffff') : P.luzP[0]) : c_rampa(P.oro, Math.abs(dd - ab * mw) < 1.5 ? 0.95 : 0.45 + (x < cxp ? 0.2 : -0.1) + ((y - dy0) % 6 === 0 ? -0.25 : 0), x, y); continue; }
      const fila = Math.floor((y - fy0) / 6), jun = (y - fy0) % 6 === 0 || (x + (fila % 2) * 6) % 12 === 0;
      if (jun) { const f = Math.sin(t * 5 + x * 0.4 + y * 0.7) * 0.5 + 0.5; B[i] = h(Math.floor((x + (fila % 2) * 6) / 12), fila, 108) < 0.5 ? c_rampa(P.fuego, 0.25 + f * 0.55, x, y) : c_rampa(P.hielo, 0.08, x, y); continue; }
      B[i] = c_rampa(P.hielo, 0.55 + (h(x >> 1, y >> 1, 98) - 0.5) * 0.3 + ((x + y) % 9 === 0 ? 0.3 : 0) - Math.abs(x - cxp) / 60 * 0.2, x, y); continue; }
    const iz = x < fx0, d = iz ? (fx0 - x) / fx0 : (x - fx1) / (319 - fx1);   // 0 al fondo, 1 en el borde
    const yt = iz ? fy0 * (x / fx0) : fy0 * ((319 - x) / (319 - fx1)), yb = iz ? fy1 + (180 - fy1) * ((fx0 - x) / (fx0 + 40)) : fy1 + (180 - fy1) * ((x - fx1) / (360 - fx1));
    const v = (y - yt) / Math.max(1, yb - yt), hil = Math.floor(v * 9), col = Math.floor(Math.log(1 + d * 6) * 5 + (hil % 2) * 0.5), jun = Math.abs(v * 9 - Math.round(v * 9)) < 0.06 / (0.3 + d) || Math.abs(Math.log(1 + d * 6) * 5 + (hil % 2) * 0.5 - Math.round(Math.log(1 + d * 6) * 5 + (hil % 2) * 0.5)) < 0.05;
    if (jun) { const f = Math.sin(t * 5 + col * 1.3 + hil * 0.9) * 0.5 + 0.5; B[i] = h(col, hil, 106) < 0.45 ? c_rampa(P.fuego, 0.2 + f * 0.6, x, y) : c_rampa(P.hielo, 0.08, x, y); continue; }
    if (h(x, y, 107) > 0.985) { B[i] = hex('#ffffff'); continue; }
    const gz = ((x >> 1) + (y >> 1)) % 2 === 0 && d > 0.25 ? 0.08 : 0;
    const bl = h(col, hil, 99) + gz, fac = Math.sin((x * 0.7 - y * 1.1) * (0.4 + bl * 0.5) + col * 2) > 0.55, l = 0.45 + (bl - 0.5) * 0.35 + (iz ? 0.12 : -0.08) - d * 0.15 + (fac ? 0.18 : 0) + (((x + y * 2) % 11) === 0 ? 0.25 : 0) + (1 - d) * luz * 0.2;
    B[i] = c_rampa(P.hielo, l, x, y); }
  // el suelo de cristal (cat 2): baldosas en perspectiva que reflejan la luz de la puerta y el fuego de los muros
  for (let y = fy1; y < 180; y++) { const z = (y - vy) / (180 - vy);
    for (let x = 0; x < 320; x++) { const i = y * 320 + x; if (cat[i] !== 2) continue; const u = (x - vx) / Math.max(1, y - vy), lu = u * 7, fl = Math.log(y - vy + 1) * 7;
      const jun = Math.abs(lu - Math.round(lu)) < 0.05 / z || Math.abs(fl - Math.round(fl)) < 0.08, haz = Math.max(0, 1 - Math.abs(x - vx) / (8 + (y - fy1) * 0.9 * ab + 2)) * luz;
      let l = 0.35 + (h(Math.round(lu), Math.round(fl), 100) - 0.5) * 0.2 + haz * 0.6 + z * 0.1;
      const fuegoR = Math.max(0, 1 - Math.min(x, 319 - x) / 40) * (0.5 + 0.5 * Math.sin(t * 7 + y * 0.5));
      let c = jun ? c_rampa(P.cristal, l - 0.25, x, y) : c_rampa(P.cristal, l, x, y);
      if (fuegoR > 0.4 && c_u(x, y) < fuegoR - 0.3) c = c_mezcla(c, P.fuego[3], 0.4);
      if (Math.sin((x - y * 0.4) * 0.25 - t * 1.5) > 0.96) c = c_mezcla(c, hex('#ffffff'), 0.5);
      B[i] = c; } }
  // carámbanos que cuelgan del borde del techo, con la gota de luz que gotea
  for (let x = 2; x < 318; x += 3) { const iz = x < fx0, yt = x < fx0 ? fy0 * (x / fx0) : x > fx1 ? fy0 * ((319 - x) / (319 - fx1)) : fy0; if (c_calma(x, Math.round(yt))) continue; const lar = Math.round((2 + h(x, 0, 112) * 5) * (x < fx0 || x > fx1 ? 1 + Math.abs(x - 160) / 80 : 0.6));
    for (let j = 0; j < lar; j++) { c_ps(B, x, yt + j + 1, c_rampa(P.hielo, 0.95 - j / lar * 0.5, x, Math.round(yt) + j)); if (j < lar - 2) c_ps(B, x + (iz ? 1 : -1), yt + j + 1, P.hielo[2]); }
    const go = (t * 0.7 + h(x, 1, 112)) % 1; if (h(x, 2, 112) < 0.3 && go < 0.5) c_ps(B, x, yt + lar + 1 + go * 30, hex('#e6f0ff')); }
  // el techo: estrellas y relámpagos (lejos de las zonas tranquilas)
  for (let k = 0; k < 90; k++) { const x = Math.round(h(k, 1, 101) * 319), y = Math.round(h(k, 2, 101) * 56); const i = y * 320 + x; if (cat[i] === 2 || cat[i] === 3 || c_calma(x, y) || B[i] === 0) continue; if (Math.sin(t * (1 + h(k, 3, 101) * 2) + k) > -0.3) B[i] = k % 4 ? hex('#8a90c8') : hex('#ffffff'); }
  const per = 2.7, kr = Math.floor(t / per), ur = t % per;
  if (ur < 0.25 && Math.floor(ur * 20) % 2 === 0) { let x = 190 + h(kr, 1, 102) * 70, y = 24; while (y < 52) { const nx = x + (h(kr, y, 103) - 0.5) * 10, ny = y + 3 + h(kr, y, 104) * 3; if (!c_calma(Math.round(x), Math.round(y))) { R.linea(Math.round(x), Math.round(y), Math.round(nx), Math.round(ny), hex('#ffffff')); R.linea(Math.round(x) + 1, Math.round(y), Math.round(nx) + 1, Math.round(ny), hex('#a8b8f8')); } x = nx; y = ny; } }
  // las lenguas de fuego que suben por los zócalos de los dos muros
  for (let k = 0; k < 14; k++) { const iz = k < 7, d = (k % 7 + 0.5) / 7, x = iz ? fx0 * (1 - d) : fx1 + (319 - fx1) * d, yb = iz ? fy1 + (180 - fy1) * ((fx0 - x) / (fx0 + 40)) : fy1 + (180 - fy1) * ((x - fx1) / (360 - fx1));
    c_fuego(R, x, Math.round(yb), Math.round(2 + d * 4), 6 + d * 18, t, k, 0.9); }
  // el resplandor de la puerta: un halo cegador que se apaga al cerrarla
  for (let y = 40; y < 150; y++) for (let x = 80; x < 240; x++) { const dd = Math.hypot((x - cxp) / 80, (y - 98) / 56); if (dd > 1) continue; const a = (1 - dd) * (1 - dd) * luz; if (c_u(x, y) < a * 1.6) c_aclara(R, x, y, hex('#fff8e8'), 0.25 + a * 0.4); }
  // motas de luz (granizo que brilla) que flotan hacia la puerta
  for (let k = 0; k < 30; k++) { const u = (t * 0.12 + h(k, 1, 105)) % 1, sx = h(k, 2, 105) * 320, sy = 40 + h(k, 3, 105) * 130, x = sx + (cxp - sx) * u, y = sy + (98 - sy) * u; if (c_calma(Math.round(x), Math.round(y))) continue; c_ps(B, x, y, k % 3 ? hex('#e6f0ff') : P.fuego[4]); }
}

// la paleta del grupo: granito de las estelas, piedra y madera aksumitas, hierba seca y verde, arenisca de la amba,
// pieles, tintas, la iglesia pintada, el códice y la miniatura
const d_eP = pal({
  k: '#1c1222', blanco: '#ffffff',
  granito: '#a2928a', granitoL: '#c8b8ac', granitoS: '#7a6a66', granitoD: '#52464a',
  piedra: '#a88e70', piedraL: '#ccb08c', piedraS: '#7a6450', piedraD: '#54443a', junta: '#6a5644',
  viga: '#5a3a22', vigaL: '#8e5e34', vigaS: '#3e2816',
  seca: '#b0a058', secaL: '#cfc07a', secaS: '#8a7a3e', secaD: '#6a5e2e',
  tierra: '#a8784a', tierraL: '#c89a68', tierraS: '#7e5634', tierraD: '#5a3c24',
  acacia: '#5a8236', acaciaL: '#86aa4a', acaciaS: '#3a5a28', tronco: '#5a3e2a',
  montL: '#9aaccc', montM: '#8496bc', montS: '#6e80a8', bruma: '#c8d6e6',
  colina: '#8c925e', colinaS: '#6e7648', colinaL: '#a8aa6e',
  paja: '#c8a050', pajaL: '#e6c676', pajaS: '#946e30', pajaD: '#6a4c22',
  shamma: '#f6f2e8', shammaS: '#d0c8b4', pielP: '#5a3624', pelo: '#1c1424', ocre: '#c8902e', ocreS: '#a06e20',
  lona: '#ece2c8', lonaS: '#c4b490', lonaR: '#b8283a',
  verde: '#5e9440', verdeL: '#86b858', verdeS: '#3e6e30', verdeD: '#2a4e24',
  gris0: '#5a6272', gris1: '#7c8494', gris2: '#a2a8b4', gris3: '#c4c8d0', lluvia: '#d4dde8', lluviaS: '#a4b2c4',
  arenisca: '#b8865a', areniscaL: '#d4a678', areniscaS: '#8a5e3c', areniscaD: '#5e3e28',
  muro: '#8a7462', muroL: '#a89078', muroS: '#62523e', muroD: '#3e3228',
  suelo: '#6e5238', sueloL: '#8a6a48', sueloS: '#4e3a28', estera: '#c8a868', esteraS: '#9a7e46',
  piel: '#ecdcb6', pielS: '#cbb48a', pielD: '#a08a62', marco: '#7a5232', marcoS: '#4e341e', marcoL: '#a07448',
  cuerno: '#3a2a1e', cuernoL: '#7a5a3e', llama: '#ffd060', llamaL: '#fff4b0', llamaR: '#ff8a30',
  eucal: '#6e8e6e', eucalL: '#9cb89a', eucalS: '#4a6a50', eucalT: '#d8ccb8', eucalTS: '#a89a86',
  muroIg: '#e6d4a8', muroIgS: '#bca878', muroIgL: '#f4e8c8', azulIg: '#3a6ab0', verdeIg: '#3a8a5a', rojoIg: '#b8283a', amarIg: '#f0c040',
  oro: '#e8b830', oroL: '#fff0a0', oroS: '#a87a18',
  cojin: '#a82a2a', cojinL: '#d04a3a', cojinS: '#6e1a1e', alfom: '#7a2a2a', alfomL: '#c8a040', alfomS: '#4a1a1e', alfomA: '#2a4a7a',
  perg: '#ecdcb0', pergS: '#c8b080', pergL: '#f8ecc8', tinta: '#2a1e18', tintaR: '#b02a24', tapa: '#6a3a1e', tapaS: '#4a2812', tapaL: '#8a5230',
  bronce: '#b8863a', bronceL: '#e8c070', bronceS: '#7a5420', cuerda: '#7a5634', cuerdaL: '#a07848',
});

const d_eBAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

// umbral del tramado ordenado 4 × 4 (0–1) para el píxel (x, y)
const d_eUmbral = (x, y) => d_eBAYER[((y & 3) << 2) | (x & 3)];

// mezcla dos colores (0xAABBGGRR) en la proporción a
function d_eMez(c1, c2, a) {
  const r1 = c1 & 255, g1 = (c1 >>> 8) & 255, b1 = (c1 >>> 16) & 255;
  return (0xff000000 | (Math.round(b1 + (((c2 >>> 16) & 255) - b1) * a) << 16) | (Math.round(g1 + (((c2 >>> 8) & 255) - g1) * a) << 8) | Math.round(r1 + ((c2 & 255) - r1) * a)) >>> 0;
}

// el fondo fijo de cada encuadre: se pinta una vez en un búfer R.nuevo() y se copia entero en cada fotograma. dibuja
// recibe marca(): llamada justo después de pintar el cielo, deja en .cielo la máscara de lo que sigue siendo cielo
const d_eCACHE = new WeakMap();

function d_eFijo(R, clave, dibuja) {
  let m = d_eCACHE.get(R); if (!m) d_eCACHE.set(R, (m = {}));
  let F = m[clave];
  if (!F) {
    const b = R.nuevo(), prev = R.usar(b), cielo = new Uint8Array(320 * 180); let snap = null;
    dibuja(() => { snap = b.slice(); });
    if (snap) for (let i = 0; i < b.length; i++) cielo[i] = b[i] === snap[i] ? 1 : 0;
    R.usar(prev); m[clave] = F = { b, cielo };
  }
  R.copiar(F.b); return F;
}

// la zona de Atom (x 272–319, y 0–48) queda tranquila: cada píxel se acerca al color medio de la zona en la proporción a
function d_eCalma(R, a) {
  let r = 0, g = 0, b = 0, n = 0; for (let y = 0; y <= 48; y++) for (let x = 272; x < 320; x++) { const c = R.pget(x, y); r += c & 255; g += (c >>> 8) & 255; b += (c >>> 16) & 255; n++; }
  const m = (0xff000000 | (Math.round(b / n) << 16) | (Math.round(g / n) << 8) | Math.round(r / n)) >>> 0;
  for (let y = 0; y <= 48; y++) for (let x = 272; x < 320; x++) { const f = a * Math.min(1, (x - 268) / 10, (52 - y) / 8); R.pset(x, y, d_eMez(R.pget(x, y), m, f)); }
}

// cielo tramado en bandas (cols de arriba abajo) entre y 0 y hor
function d_eCieloFijo(R, hor, cols) {
  const n = cols.length - 1;
  for (let y = 0; y < hor; y++) { const u = Math.min(n - 0.001, y / hor * n), i = Math.floor(u), p = u - i;
    for (let x = 0; x < 320; x++) R.pset(x, y, d_eUmbral(x, y) < p ? cols[i + 1] : cols[i]); }
}

// cirros fijos: velos finos de dos tonos
function d_eCirros(R, hor, c0, c1, sem) {
  for (let k = 0; k < 5; k++) { const w = 30 + Math.round(h(k, 5, sem) * 50), x0 = Math.round(h(k, 6, sem) * 300) - 10, y = 22 + Math.round(h(k, 7, sem) * (hor * 0.45));
    if (x0 + w > 268 && y < 50) continue;
    for (let i = 0; i < w; i++) { if (h(i >> 2, k, sem + 1) < 0.25) continue; const e = Math.sin(i / w * Math.PI); R.pset(x0 + i, y, e > 0.4 ? c1 : c0); if (e > 0.6 && i % 3) R.pset(x0 + i + 2, y - 1, c0); } }
}

// un cúmulo de tres tonos (sombra abajo, cuerpo, luz arriba) con la base plana, pintado solo donde M (máscara) es cielo
function d_eNube(R, M, cx, cy, w, sem, c) {
  const ps = (x, y, col) => { if (x < 0 || x > 319 || y < 0 || y > 179 || (M && !M[y * 320 + x])) return; R.pset(x, y, col); };
  const disco = (x0, y0, r, col) => { for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j <= r * r + r * 0.6) ps(x0 + i, y0 + j, col); };
  const n = 4 + Math.round(w / 14), bolas = [];
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n - 0.5, r = w * (0.14 + 0.16 * Math.cos(u * Math.PI) + 0.07 * h(i, sem, 311)); bolas.push([Math.round(cx + u * w * 0.86), Math.round(cy - r * 0.45 + (h(i, sem, 312) - 0.5) * w * 0.06), Math.round(r)]); }
  for (const [x, y, r] of bolas) disco(x, y + 1, r, c[0]);
  for (const [x, y, r] of bolas) disco(x, y, r, c[1]);
  for (const [x, y, r] of bolas) disco(x - 1, y - 2, Math.round(r * 0.7), c[2]);
  for (const [x, y, r] of bolas) if (r > 4) { ps(x - 2, y - r + 1, c[2]); ps(x + 1, y + Math.round(r * 0.3), c[0]); }
  const y0 = Math.round(cy + w * 0.08); for (let x = Math.round(cx - w * 0.47); x <= Math.round(cx + w * 0.47); x++) { ps(x, y0, c[0]); ps(x, y0 + 1, c[0]); }
}

// las nubes de un cielo: n cúmulos, los lejanos pequeños y lentos, los cercanos grandes y más rápidos (de izquierda a derecha)
function d_eNubes(R, M, t, hor, c, n = 5, sem = 0, g = 1) {
  for (let k = n - 1; k >= 0; k--) { const cerca = k < 2, w = Math.round((cerca ? 30 + k * 10 : 14 + ((k * 7) % 11)) * g), v = cerca ? 3.2 + k * 1.1 : 1.1 + k * 0.3,
    y = Math.round(cerca ? hor * 0.36 + k * hor * 0.12 : hor * (0.2 + (k - 2) * 0.13)), x = ((h(k, 7, 302 + sem) * 470 + t * v) % 520) - 100;
    d_eNube(R, M, Math.round(x), Math.max(20, y), w, k + sem, c); }
}

// un pájaro pequeño que aletea
function d_eAve(R, x, y, t, c, k = 0) {
  const a = Math.sin(t * 9 + k * 1.7) > 0; x = Math.round(x); y = Math.round(y);
  R.pset(x, y, c); R.pset(x - 1, y - (a ? 1 : 0), c); R.pset(x + 1, y - (a ? 1 : 0), c); R.pset(x - 2, y + (a ? -1 : 1), c); R.pset(x + 2, y + (a ? -1 : 1), c);
}

// un ave grande que planea en círculos (un milano): alas abiertas de 9 px que se inclinan
function d_eMilano(R, cx, cy, rx, ry, t, v, c) {
  const a = t * v, x = Math.round(cx + Math.cos(a) * rx), y = Math.round(cy + Math.sin(a) * ry), b = Math.round(Math.sin(t * 1.7));
  for (let i = -4; i <= 4; i++) R.pset(x + i, y - (Math.abs(i) > 2 ? b : 0) + (Math.abs(i) === 1 ? 0 : 0), c);
  R.pset(x, y + 1, c); R.pset(x + (Math.cos(a) > 0 ? -1 : 1), y + 2, c);
}

// una figurita lejana (alto 7–11 px): piernas que andan, shamma o hábito con su sombra, cabeza; o.dir, o.anda (fase o
// null), o.ropa/o.ropaS, o.alto, o.carga ('cantaro' | 'paraguas' | 'libro'), o.cc (color de la carga), o.ps (pset propio)
function d_eFig(R, x, y, t, o = {}) {
  if (o.contorno) {   // primero se recogen los píxeles, luego el contorno oscuro alrededor y encima la figura
    const px = new Map(); d_eFig(R, x, y, t, { ...o, contorno: false, ps: (a, b, c) => px.set(a + ',' + b, [a, b, c]) });
    for (const [a, b] of px.values()) for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!px.has((a + i) + ',' + (b + j))) R.pset(a + i, b + j, d_eP.k);
    for (const [a, b, c] of px.values()) R.pset(a, b, c); return;
  }
  const ps = o.ps ?? ((a, b, c) => R.pset(a, b, c)), P = d_eP, a = o.alto ?? 9, dir = o.dir ?? 1, ropa = o.ropa ?? P.shamma, ropaS = o.ropaS ?? P.shammaS;
  x = Math.round(x); y = Math.round(y);
  const paso = o.anda != null ? Math.floor(t * 5 + o.anda) % 2 : 0, rebote = o.anda != null && paso ? 0 : 0;
  ps(x - 1 + paso, y, P.pielP); ps(x + 1 - paso, y, P.pielP); ps(x - 1 + paso, y - 1, P.pielP); ps(x + 1 - paso, y - 1, P.pielP);
  const top = y - a + 3;
  for (let j = top; j <= y - 2; j++) for (let i = -1; i <= 1; i++) ps(x + i, j - rebote, i === -dir ? ropaS : ropa);
  if (a >= 9) { ps(x - 2, y - 3, ropaS); ps(x + 2, y - 3, ropaS); }
  ps(x, top - 1, P.pielP); ps(x + dir, top - 1, P.pielP); ps(x, top - 2, o.cabeza ?? P.pelo); ps(x + dir, top - 2, o.cabeza ?? P.pelo); ps(x - dir, top - 1, o.cabeza ?? P.pelo);
  if (o.carga === 'cantaro') { ps(x, top - 3, P.tierraS); ps(x + 1, top - 3, P.tierraS); ps(x - 1, top - 3, P.tierraS); ps(x, top - 4, P.tierra); ps(x, top - 5, P.tierraD); }
  else if (o.carga === 'paraguas') { const c = o.cc ?? P.rojoIg; for (let i = -3; i <= 3; i++) ps(x + i, top - 4 + (Math.abs(i) === 3 ? 1 : 0), c); for (let i = -2; i <= 2; i++) ps(x + i, top - 5, c); ps(x, top - 6, P.oro); ps(x + 2 * dir, top - 3, P.k); ps(x + 2 * dir, top - 2, P.k); if (Math.floor(t * 3) % 2) { ps(x - 3, top - 2, P.oro); ps(x + 3, top - 2, P.oro); } }
  else if (o.carga === 'libro') { ps(x + dir * 2, top + 1, o.cc ?? P.tapa); ps(x + dir * 2, top + 2, o.cc ?? P.tapa); }
}

// un textura de ruido en un rectángulo: c base, cl motas de luz, cs de sombra (k: semilla, d: proporción)
function d_eTex(R, x0, y0, x1, y1, c, cl, cs, k = 0, d = 0.12) {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const q = h(x, y, k); R.pset(x, y, q < d ? cs : q > 1 - d ? cl : c); }
}

// un muro aksumita (x0–x1, y0–y1): hiladas de piedra con juntas, cada «cada» px una viga de madera con las «cabezas de
// mono» (los extremos redondos de los rollizos) y entrantes verticales en sombra; o.luz (0–1) aclara; o.sem
function d_eMuroAks(R, x0, y0, x1, y1, o = {}) {
  const P = d_eP, cada = o.cada ?? 14, ent = o.ent ?? 12, sem = o.sem ?? 90;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const ry = (y - y0) % cada, fila = ((y - y0) / 4) | 0, col = Math.floor((x - x0) / ent), entrante = col % 3 === 1;
    let c;
    if (ry === 0) c = P.vigaS;
    else if (ry === 1 || ry === 2) c = (x - x0) % 5 === 2 ? (ry === 1 ? P.vigaL : P.viga) : (ry === 1 ? P.viga : P.vigaS);
    else if (ry === 3) c = (x - x0) % 5 === 2 ? P.vigaS : d_eMez(P.piedra, P.piedraD, 0.45);
    else { const junta = (y - y0) % 4 === 3 || (x + fila * 5) % 9 === 0; c = junta ? P.junta : h(x, y, sem) < 0.1 ? P.piedraS : h(x, y, sem + 1) < 0.07 ? P.piedraL : P.piedra; }
    if (entrante && ry > 3) c = d_eMez(c, P.piedraD, 0.28);
    if (entrante && (x - x0) % ent === 0 && ry > 3) c = P.piedraD;
    if (!entrante && col % 3 === 2 && (x - x0) % ent === 0 && ry > 3) c = P.piedraL;
    if (o.luz) c = d_eMez(c, P.piedraL, o.luz);
    R.pset(x, y, c);
  }
}

// una ventana de madera aksumita (x0–x1, y0–y1): hueco oscuro, marco con sus esquinas salientes y el travesaño en cruz
function d_eVentanaAks(R, x0, y0, x1, y1) {
  const P = d_eP; R.rect(x0 - 1, y0 - 1, x1 + 1, y1 + 1, P.vigaS); R.rect(x0, y0, x1, y1, P.viga); R.rect(x0 + 1, y0 + 1, x1 - 1, y1 - 1, P.k);
  R.rect(x0 + 1, y0 + 1, x0 + 1, y1 - 1, P.vigaS); const cx = (x0 + x1) >> 1, cy = (y0 + y1) >> 1;
  if (x1 - x0 >= 4) R.rect(cx, y0 + 1, cx, y1 - 1, P.vigaL); if (y1 - y0 >= 5) R.rect(x0 + 1, cy, x1 - 1, cy, P.vigaL);
  R.pset(x0 - 1, y0 - 1, P.vigaL); R.pset(x1 + 1, y0 - 1, P.vigaL); R.pset(x0 - 1, y1 + 1, P.vigaL); R.pset(x1 + 1, y1 + 1, P.vigaL);
}

// una estela de Aksum (cara x0–x1, de la cima yt a la base yb): granito moteado, cara de luz, lado en sombra a la derecha,
// cabeza redonda; o.pisos: pisos de ventanas falsas con la banda de «cabezas de mono»; o.puerta: la puerta falsa abajo;
// o.lisa: losa basta sin tallar
function d_eEstela(R, x0, x1, yt, yb, o = {}) {
  const P = d_eP, w = x1 - x0, lado = Math.max(2, Math.round(w / 6)), ta = o.lisa ? 0.25 : 0.14;
  const fila = (y) => { const u = (y - yt) / (yb - yt), enc = Math.round((1 - u) * w * ta / 2); let a = x0 + enc, b = x1 - enc; const rc = (b - a) / 2, cab = yt + rc * 0.6;
    if (!o.lisa && y < cab) { const dy = (cab - y) / (rc * 0.6), dx = Math.sqrt(Math.max(0, 1 - dy * dy)) * rc; a = Math.round((a + b) / 2 - dx); b = Math.round((a + b) / 2 + dx); }
    if (o.lisa) { a += Math.round((h(y >> 2, 3, 95) - 0.5) * 2); if (y < yt + 8) { const d = Math.round((yt + 8 - y) * 0.9); a += d; } }
    return [a, b]; };
  for (let y = yt - 1; y <= yb; y++) { const [a, b] = fila(Math.min(yb, y + 1)); if (b < a) continue; R.rect(a - 1, y, b + lado + 1, y, P.granitoD); }
  for (let y = yt; y <= yb; y++) { const [a, b] = fila(y); if (b < a) continue;
    for (let x = a; x <= b + lado; x++) { let c; if (x > b) c = h(x, y, 96) < 0.18 ? P.granitoD : P.granitoS; else { const q = h(x, y, 97); c = q < 0.1 ? P.granitoS : q > 0.92 ? P.granitoL : x < a + 2 ? P.granitoL : P.granito; } R.pset(x, y, c); }
    if (o.lisa && h(3, y, 98) < 0.12) R.pset(a + 2 + Math.round(h(y, 1, 99) * (b - a - 3)), y, P.granitoS); }
  if (o.lisa) return;
  const doorH = o.puerta ? Math.round((yb - yt) * 0.16) : 0, n = o.pisos ?? 0, top = yt + Math.round(w * 0.7), sh = (yb - doorH - top) / Math.max(1, n);
  for (let s = 0; s < n; s++) { const yB = Math.round(yb - doorH - s * sh), [a, b] = fila(yB - 2), aa = a + 2, bb = b - 2;
    // la banda de vigas: la sombra y las cabezas redondas
    for (let x = aa; x <= bb; x++) { R.pset(x, yB, P.granitoD); R.pset(x, yB - 1, (x - aa) % 3 === 1 ? P.granitoL : P.granitoS); }
    // las ventanas falsas de ese piso
    const nv = bb - aa > 16 ? 3 : bb - aa > 9 ? 2 : 1, ww = 3, hh = Math.max(3, Math.round(sh) - 5);
    for (let v = 0; v < nv; v++) { const vx = Math.round(aa + (bb - aa) * (v + 0.5) / nv) - 1, vy = yB - 3 - hh;
      R.rect(vx - 1, vy - 1, vx + ww, vy + hh, P.granitoL); R.rect(vx, vy, vx + ww - 1, vy + hh - 1, P.hueco ?? P.k); R.rect(vx, vy, vx + ww - 1, vy, P.granitoD);
      R.rect(vx + 1, vy + 1, vx + 1, vy + hh - 1, P.granitoS); R.pset(vx + ww, vy + hh, P.granitoD); } }
  if (o.puerta) { const [a, b] = fila(yb - 4), cx = (a + b) >> 1, dw = Math.max(3, Math.round((b - a) * 0.22)), dy0 = yb - doorH + 2;
    R.rect(cx - dw - 1, dy0 - 1, cx + dw + 1, yb - 1, P.granitoL); R.rect(cx - dw, dy0, cx + dw, yb - 1, P.granitoS); R.rect(cx - dw, dy0, cx - dw, yb - 1, P.granitoD);
    for (let y = dy0 + 2; y < yb - 1; y += 3) R.rect(cx - dw + 1, y, cx + dw, y, P.granitoD); R.pset(cx + dw - 2, (dy0 + yb) >> 1, P.granitoL); R.pset(cx + dw - 2, ((dy0 + yb) >> 1) + 1, P.granitoD); }
  // la cabeza: el disco tallado arriba (un emblema redondo, sin letras)
  const [a, b] = fila(yt + 6), cx = (a + b) >> 1; R.disco(cx, yt + 7, Math.max(2, Math.round(w / 9)), P.granitoS); R.disco(cx - 1, yt + 6, Math.max(1, Math.round(w / 14)), P.granitoL);
}

// una acacia de copa plana (tronco en x, base yb, copa de ancho w a la altura yc): tres tonos y ramas en abanico
function d_eAcacia(R, x, yb, yc, w, sem) {
  const P = d_eP;
  for (let y = yc + 2; y <= yb; y++) { const off = Math.round(Math.sin((y - yc) * 0.25 + sem) * 1.5); R.rect(x + off - 1, y, x + off + 1, y, P.tronco); R.pset(x + off - 1, y, P.troncoL ?? P.tierraS); }
  for (let i = -3; i <= 3; i += 2) R.linea(x, yc + 8, x + i * w / 8, yc + 2, P.tronco);
  for (let j = 0; j < 7; j++) for (let i = -w / 2; i <= w / 2; i++) { const e = Math.abs(i) / (w / 2), yy = yc - 3 + j; if (j < 2 && e > 0.8 - j * 0.15) continue; if (j > 4 && e > 0.9) continue;
    const q = h(Math.round(x + i), yy, sem); if (q < 0.12) continue; R.pset(Math.round(x + i), yy, j < 2 ? (q > 0.5 ? P.acaciaL : P.acacia) : j > 4 ? P.acaciaS : q > 0.75 ? P.acaciaL : q < 0.3 ? P.acaciaS : P.acacia); }
}

// un bastidor de madera con una piel de cabra tensada con cordones (x0–x1, y0–y1); raspada: media piel más oscura
function d_eBastidor(R, x0, y0, x1, y1, raspada = false) {
  const P = d_eP;
  for (const [a, b] of [[x0, x0 + 3], [x1 - 3, x1]]) { R.rect(a, y0, b, y1, P.marcoS); R.rect(a + 1, y0, b - 1, y1, P.marco); R.rect(a + 1, y0, a + 1, y1, P.marcoL); }
  for (const yy of [y0, y1 - 4]) { R.rect(x0 - 2, yy, x1 + 2, yy + 3, P.marcoS); R.rect(x0 - 2, yy + 1, x1 + 2, yy + 2, P.marco); R.rect(x0 - 2, yy + 1, x1 + 2, yy + 1, P.marcoL); }
  const ix0 = x0 + 7, ix1 = x1 - 7, iy0 = y0 + 8, iy1 = y1 - 11, cx = (ix0 + ix1) / 2, cy = (iy0 + iy1) / 2;
  for (let y = iy0; y <= iy1; y++) for (let x = ix0; x <= ix1; x++) {
    // la forma de la piel: casi rectangular, con las cuatro patas en las esquinas y los costados entrantes
    const dx = (x - cx) / ((ix1 - ix0) / 2), dy = (y - cy) / ((iy1 - iy0) / 2), e = Math.cbrt(Math.abs(dx) ** 3 + Math.abs(dy) ** 3),
      lim = 1.02 - 0.2 * Math.exp(-dy * dy * 5) - 0.14 * Math.exp(-dx * dx * 5) + (h(x >> 1, y >> 1, 120) - 0.5) * 0.06;
    if (e > lim) continue; let c = e > lim - 0.07 ? P.pielD : h(x, y, 121) < 0.08 ? P.pielS : P.piel; if (dx < -0.4 && e < lim - 0.07) c = d_eMez(c, P.pergL, 0.35);
    if (e < lim - 0.07 && Math.abs(dx) < 0.15 && dy < 0.6) c = d_eMez(c, P.pielS, 0.3);   // la raya del lomo
    if (raspada && y > cy + (x - cx) * 0.4) c = d_eMez(c, P.pielD, 0.35);
    R.pset(x, y, c);
  }
  // los cordones que la tensan hasta el marco
  for (let k = 0; k < 6; k++) { const y = Math.round(iy0 + 3 + k * (iy1 - iy0 - 6) / 5), dy = (y - cy) / ((iy1 - iy0) / 2), m = Math.round(0.2 * Math.exp(-dy * dy * 5) * (ix1 - ix0) / 2) + 2; R.linea(x0 + 3, y - 1, ix0 + m, y, P.tierraD); R.linea(x1 - 3, y + 1, ix1 - m, y, P.tierraD); }
  for (let k = 0; k < 4; k++) { const x = Math.round(ix0 + 4 + k * (ix1 - ix0 - 8) / 3); R.linea(x - 1, y0 + 3, x, iy0 + 2, P.tierraD); R.linea(x + 1, y1 - 4, x, iy1 - 2, P.tierraD); }
}

// renglones de trazos que no se leen (signos inventados de 3 × 4) en una línea de x0 a x1 sobre la base y; geez: con
// los dos puntos separadores; c: color; sem: semilla; hasta: fracción escrita (0–1)
function d_eTrazos(R, x0, x1, y, c, sem, geez = true, hasta = 1) {
  const fin = x0 + (x1 - x0) * hasta;
  for (let x = x0, k = 0; x + 2 <= fin; k++) {
    if (geez && h(k, sem, 130) < 0.16) { R.pset(x, y - 3, c); R.pset(x, y - 1, c); x += 2; continue; }
    const g = Math.floor(h(k, sem, 131) * 8);
    if (geez) { R.pset(x, y, c); R.pset(x, y - 1, c); R.pset(x, y - 2, c); if (g & 1) R.pset(x + 1, y - 3, c); else R.pset(x + 1, y, c); if (g & 2) { R.pset(x + 2, y, c); R.pset(x + 2, y - 1, c); } if (g & 4) R.pset(x + 2, y - 2, c); x += 4; }
    else { R.rect(x, y - 3, x + 2, y - 3, c); R.rect(x + (g & 1 ? 0 : 2), y - 3, x + (g & 1 ? 0 : 2), y, c); if (g & 2) R.rect(x, y, x + 2, y, c); if (g & 4) R.pset(x + 1, y - 1, c); x += 4 + (h(k, sem, 132) < 0.2 ? 2 : 0); }
  }
}

// el códice abierto que sostiene el monje en el taller (centro de la base en x, y): tapas de madera, dos páginas con
// renglones negros y rojos; copia 0–1: hasta dónde llega lo escrito en la página derecha (y el cálamo que la sigue)
function d_eCodiceAbierto(R, x, y, t, copia) {
  const P = d_eP; x = Math.round(x); y = Math.round(y);
  R.rect(x - 15, y - 10, x + 15, y + 1, P.k); R.rect(x - 14, y - 9, x + 14, y, P.tapa); R.rect(x - 14, y, x + 14, y, P.tapaS);
  R.rect(x - 13, y - 11, x - 1, y - 1, P.k); R.rect(x + 1, y - 11, x + 13, y - 1, P.k);
  R.rect(x - 12, y - 10, x - 1, y - 2, P.perg); R.rect(x + 1, y - 10, x + 12, y - 2, P.pergL); R.rect(x - 1, y - 10, x - 1, y - 2, P.pergS); R.rect(x - 12, y - 2, x + 12, y - 2, P.pergS);
  for (let k = 0; k < 4; k++) d_eTrazos(R, x - 11, x - 3, y - 8 + k * 2, k === 0 ? P.tintaR : P.tinta, 40 + k, true);
  const n = copia * 4;
  for (let k = 0; k < 4; k++) { const f = Math.max(0, Math.min(1, n - k)); if (f > 0) d_eTrazos(R, x + 3, x + 11, y - 8 + k * 2, k === 0 ? P.tintaR : P.tinta, 50 + k, true, f); }
  if (copia < 1) { const k = Math.min(3, Math.floor(n)), f = n - k, px = Math.round(x + 3 + f * 8), py = y - 8 + k * 2; R.linea(px, py, px + 5, py - 7, P.paja); R.pset(px, py, P.tinta); R.pset(px + 5, py - 7, P.pajaS); }
}

// un cesto de mimbre con rollos (centro de la base en x, y), para el primer término
function d_eCesto(R, x, y, t) {
  const P = d_eP;
  for (let j = 0; j < 4; j++) { const rx = x - 10 + j * 6; R.rect(rx - 1, y - 28 - (j % 2) * 3, rx + 2, y - 16, P.k); R.rect(rx, y - 27 - (j % 2) * 3, rx + 1, y - 16, j % 2 ? P.perg : P.pergS); R.pset(rx, y - 27 - (j % 2) * 3, P.tapa); }
  for (let yy = y - 18; yy <= y; yy++) { const w = 15 - Math.round((y - yy) * 0.1); for (let i = -w; i <= w; i++) R.pset(x + i, yy, Math.abs(i) === w ? P.k : ((i + yy * 2) % 4 < 2) ? P.paja : ((yy % 3) ? P.pajaS : P.pajaD)); }
  R.rect(x - 16, y - 19, x + 16, y - 18, P.pajaS); R.rect(x - 16, y - 19, x + 16, y - 19, P.pajaL);
}

// una tinaja de barro (centro de la base en x, y)
function d_eTinaja(R, x, y) {
  const P = d_eP; for (let yy = y - 30; yy <= y; yy++) { const u = (yy - (y - 30)) / 30, w = Math.round(u < 0.15 ? 5 : 5 + Math.sin((u - 0.15) / 0.85 * Math.PI) * 9);
    for (let i = -w - 1; i <= w + 1; i++) R.pset(x + i, yy, Math.abs(i) > w ? P.k : i < -w * 0.4 ? P.tierraL : i > w * 0.5 ? P.tierraS : P.tierra); }
  R.rect(x - 7, y - 32, x + 7, y - 30, P.tierraD); R.rect(x - 6, y - 31, x + 6, y - 31, P.tierraL); for (let i = -8; i <= 8; i += 4) R.pset(x + i, y - 16, P.tierraD);
}

// el haz de luz de una ventana: aclara tramando un paralelogramo de (x0–x1, y0) que baja con pendiente dx por fila hasta y1
function d_eHaz(R, x0, x1, y0, y1, dx, col, a, t) {
  for (let y = y0; y <= y1; y++) { const s = (y - y0) * dx; for (let x = Math.round(x0 + s); x <= Math.round(x1 + s); x++) if (x >= 0 && x < 320 && d_eUmbral(x, y) < a) R.pset(x, y, d_eMez(R.pget(x, y), col, 0.35)); }
  for (let k = 0; k < 12; k++) { const u = (h(k, 1, 140) + t * 0.02 * (1 + k % 3)) % 1, yy = Math.round(y0 + u * (y1 - y0)), xx = Math.round(x0 + (yy - y0) * dx + h(k, 2, 140) * (x1 - x0) + Math.sin(t + k) * 2);
    if (Math.sin(t * 2 + k) > -0.3) R.pset(xx, yy, col); }
}

// el resplandor de una llama: aclara tramado alrededor de (x, y) con radio r
function d_eResplandor(R, x, y, r, col, f) {
  for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i, j); if (d > r || d < 2) continue; const q = (1 - d / r) * f; if (d_eUmbral(x + i, y + j) < q) R.pset(x + i, y + j, d_eMez(R.pget(x + i, y + j), col, 0.4)); }
}

// la llama de una lámpara o una vela (base en x, y), que tiembla
function d_eLlama(R, x, y, t, s = 1) {
  const P = d_eP, f = Math.sin(t * 13) * 0.5 + Math.sin(t * 7.3) * 0.5, hgt = Math.round((4 + f) * s), sw = Math.round(Math.sin(t * 5) * 0.8);
  for (let j = 0; j < hgt; j++) { const w = j < hgt * 0.4 ? 1 : 0; for (let i = -w; i <= w; i++) R.pset(x + i + (j > hgt / 2 ? sw : 0), y - j, j < 1 ? P.llamaR : j < hgt - 1 ? (i === 0 ? P.llamaL : P.llama) : P.llama); }
  return 0.85 + f * 0.15;
}

// la lluvia: trazos diagonales que caen dentro de [x0, y0, x1, y1]; dens 0–1; dentro(x, y) opcional para recortar
function d_eLluvia(R, t, x0, y0, x1, y1, dens, c1, c2, dentro) {
  const W = x1 - x0, H = y1 - y0, n = Math.round(dens * W * H / 55);
  for (let k = 0; k < n; k++) { const v = 150 + h(k, 1, 77) * 70, L = 3 + (k % 3), hh = H + 12, yy = y0 - 6 + ((h(k, 2, 77) * hh + t * v) % hh), xx = x0 + (((h(k, 3, 77) * W - (yy - y0) * 0.25) % W) + W) % W;
    for (let i = 0; i < L; i++) { const px = Math.round(xx + i * 0.25), py = Math.round(yy - i); if (py < y0 || py > y1 || px < x0 || px > x1 || (dentro && !dentro(px, py))) continue; R.pset(px, py, i === 0 ? c1 : c2); } }
}

// humo que sube de (x, y) y se lo lleva el viento a la derecha; n bocanadas; col, colS
function d_eHumo(R, x, y, t, n, col, colS, alto = 30) {
  for (let k = 0; k < n; k++) { const u = ((t * 0.25 + k / n) % 1), px = Math.round(x + u * u * 14 + Math.sin(t * 1.3 + k * 2) * 1.5), py = Math.round(y - u * alto), r = Math.round(1 + u * 3);
    for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j <= r * r && d_eUmbral(px + i, py + j) < 0.75 - u * 0.6) R.pset(px + i, py + j, j > 0 ? colS : col); }
}

function d_eAksum(R, t, o) {
  const P = d_eP, hor = 100;
  const F = d_eFijo(R, 'aksum', (marca) => {
    d_eCieloFijo(R, hor, ['#2a62bc', '#3478cc', '#4a8ed8', '#6aa6e0', '#90bee6', '#b8d2e6', '#d4e0e2'].map(hex));
    // el sol de la mañana con su halo tramado
    for (let j = -22; j <= 22; j++) for (let i = -22; i <= 22; i++) { const d = Math.hypot(i, j); if (d > 8 && d < 22 && d_eUmbral(92 + i, 34 + j) < ((22 - d) / 14) ** 2) R.pset(92 + i, 34 + j, d_eMez(R.pget(92 + i, 34 + j), hex('#fff8dc'), 0.45)); }
    R.disco(92, 34, 8, hex('#fff0b0')); R.disco(92, 34, 7, hex('#ffe070')); R.disco(90, 32, 3, hex('#fffcec'));
    d_eCirros(R, hor, hex('#a8c8ea'), hex('#d8e8f6'), 160);
    marca();
    // los picos volcánicos de Adwa en la bruma
    const picos = [[22, 54, 1.1], [60, 62, 1.4], [138, 70, 1.6], [252, 64, 1.2], [300, 70, 1.5]];
    for (let x = 0; x < 320; x++) { let yc = 86 - 4 * Math.sin(x * 0.03) - 2 * Math.sin(x * 0.09 + 1); for (const [px, py, s] of picos) yc = Math.min(yc, py + Math.abs(x - px) * s + (Math.abs(x - px) < 3 ? 0 : 0));
      yc = Math.round(yc); for (let y = yc; y < 98; y++) { const lado = picos.some(([px, py, s]) => x > px && x < px + 12 && y < py + (x - px) * s + 14); let c = lado ? P.montS : (h(x, y, 150) < 0.06 ? P.montL : P.montM); if (y === yc) c = P.montL; const p = (y - 84) / 14; if (p > 0 && d_eUmbral(x, y) < p) c = P.bruma; R.pset(x, y, c); } }
    // las colinas medias con matorrales
    for (let x = 0; x < 320; x++) { const yc = Math.round(96 - 3 * Math.sin(x * 0.045 + 2) - 2 * Math.sin(x * 0.11)); for (let y = yc; y < 108; y++) { const q = h(x, y, 151); R.pset(x, y, y === yc ? P.colinaL : q < 0.1 ? P.colinaS : q > 0.94 ? P.colinaL : P.colina); }
      if (h(x, 1, 152) < 0.12) { R.pset(x, yc + 2, P.acaciaS); R.pset(x + 1, yc + 2, P.acaciaS); R.pset(x, yc + 1, P.acacia); } }
    // el llano de hierba seca, con campos arados al fondo y el camino de tierra de delante
    for (let y = 104; y < 180; y++) for (let x = 0; x < 320; x++) { const q = h(x, y, 153), lej = y < 126; let c = q < 0.09 ? P.secaS : q > 0.93 ? P.secaL : lej && q < 0.2 ? P.colina : P.seca;
      if (lej && y > 106 && y < 118 && x > 130 && x < 260 && h(x >> 4, 1, 154) < 0.6) c = ((y + (x >> 4)) % 3 === 0) ? P.tierraS : (q < 0.3 ? P.tierraD : P.tierra);   // surcos
      const cam = 140 + Math.sin(x * 0.02) * 2; if (y > cam && y < cam + 24) { c = q < 0.1 ? P.tierraS : q > 0.9 ? P.tierraL : P.tierra; if (Math.abs(y - cam - 8) < 1 || Math.abs(y - cam - 16) < 1) c = P.tierraS; if (y < cam + 1.5 || y > cam + 22.5) c = P.secaS; }
      if (!lej && h(x >> 1, y >> 1, 155) < 0.03 && !(y > cam && y < cam + 24)) c = P.secaD;
      R.pset(x, y, c); }
    for (let k = 0; k < 120; k++) { const x = Math.round(h(k, 1, 161) * 319), y = 166 + Math.round(h(k, 2, 161) * 13), l = 2 + (k % 4); for (let j = 0; j < l; j++) R.pset(x + (j === l - 1 && k % 2 ? 1 : 0), y - j, j === l - 1 ? P.secaL : k % 3 ? P.secaS : P.secaD); }
    for (let k = 0; k < 14; k++) { const x = Math.round(h(k, 3, 161) * 310) + 5, y = 143 + Math.round(h(k, 4, 161) * 34), r = 1 + (k % 3); R.disco(x, y, r, P.granitoS); R.pset(x - 1, y - r + 1, P.granitoL); R.pset(x + r, y, P.secaD); }
    // el camino de detrás (y 126–130) por el que pasa la gente
    for (let x = 0; x < 320; x++) for (let y = 126; y <= 130; y++) R.pset(x, y, y === 126 || y === 130 ? P.tierraS : h(x, y, 156) < 0.2 ? P.tierraL : P.tierra);
    // el palacio: dos alas y la torre de tres pisos, con su sombra a la derecha
    d_eMuroAks(R, 8, 96, 36, 120, { cada: 8, ent: 6 }); d_eMuroAks(R, 74, 98, 98, 120, { cada: 8, ent: 6 }); d_eMuroAks(R, 36, 74, 74, 120, { cada: 9, ent: 7, sem: 93 });
    R.rect(70, 74, 74, 120, d_eMez(P.piedra, P.piedraD, 0.5)); R.rect(95, 98, 98, 120, d_eMez(P.piedra, P.piedraD, 0.5)); R.rect(33, 96, 36, 120, d_eMez(P.piedra, P.piedraD, 0.45));
    for (const [a, b, y] of [[7, 37, 95], [35, 75, 73], [73, 99, 97]]) { R.rect(a, y - 1, b, y, P.piedraD); R.rect(a, y - 1, b, y - 1, P.piedraL); for (let x = a; x <= b; x += 4) { R.rect(x, y - 3, x + 1, y - 2, P.piedraD); R.pset(x, y - 3, P.piedraL); } }
    for (let s = 0; s < 3; s++) for (const vx of [41, 52, 63]) d_eVentanaAks(R, vx, 79 + s * 13, vx + 4, 84 + s * 13);
    for (const vx of [14, 26, 80, 90]) d_eVentanaAks(R, vx, 103, vx + 3, 108);
    R.rect(51, 108, 59, 120, P.vigaS); R.rect(52, 109, 58, 120, P.k); R.rect(52, 109, 52, 120, P.viga); for (let k = 0; k < 3; k++) R.rect(48 - k * 2, 120 + k, 62 + k * 2, 120 + k, k % 2 ? P.piedraS : P.piedraL);
    for (let x = 6; x < 100; x++) R.pset(x, 121, P.secaD);
    // la acacia entre el palacio y la iglesia
    d_eAcacia(R, 110, 124, 84, 34, 157);
    // la iglesia de piedra con su tejado de paja a dos aguas y la cruz
    d_eMuroAks(R, 126, 100, 162, 122, { cada: 7, ent: 5, sem: 94 }); R.rect(159, 100, 162, 122, d_eMez(P.piedra, P.piedraD, 0.5));
    for (let j = 0; j < 12; j++) { const a = 124 + j * 1.6, b = 164 - j * 1.6; for (let x = Math.round(a); x <= Math.round(b); x++) R.pset(x, 99 - j, j === 0 ? P.pajaD : (x + j) % 3 === 0 ? P.pajaS : x > 144 ? P.paja : P.pajaL); R.pset(Math.round(a), 99 - j, P.pajaD); R.pset(Math.round(b), 99 - j, P.pajaD); }
    R.rect(143, 80, 145, 88, P.k); R.rect(141, 82, 147, 84, P.k); R.rect(144, 81, 144, 87, P.oro); R.rect(142, 83, 146, 83, P.oro); R.pset(144, 80, P.oroL);
    d_eVentanaAks(R, 131, 106, 135, 112); d_eVentanaAks(R, 152, 106, 156, 112); R.rect(140, 110, 148, 122, P.vigaS); R.rect(141, 111, 147, 122, P.viga); R.rect(144, 111, 144, 122, P.vigaS); R.pset(146, 116, P.oro);
    // la plataforma de las estelas: losas con sus juntas y un altar de ofrendas
    for (let y = 146; y <= 154; y++) for (let x = 160; x <= 262; x++) { const top = y < 149; R.pset(x, y, y === 146 ? P.granitoL : y === 154 ? P.granitoD : top ? ((x % 14 === 0) ? P.granitoS : P.granito) : ((x % 14 === 7 || y === 151) ? P.granitoD : h(x, y, 158) < 0.12 ? P.granitoD : P.granitoS)); }
    // las estelas: la tallada de cuatro pisos, la grande y la basta
    d_eEstela(R, 168, 180, 70, 146, { pisos: 4, puerta: true });
    d_eEstela(R, 240, 250, 60, 146, { lisa: true });
    d_eEstela(R, 200, 226, 20, 146, { pisos: 9, puerta: true });
    // la sombra de la grande sobre la plataforma
    for (let y = 147; y <= 153; y++) for (let x = 231; x <= 239 + (y - 147); x++) R.pset(x, y, d_eMez(R.pget(x, y), P.k, 0.3));
    R.rect(206, 150, 222, 152, P.granitoD); R.rect(207, 150, 221, 150, P.granitoL); R.disco(210, 151, 1, P.k); R.disco(216, 151, 1, P.k);   // el altar con sus cazoletas
    // el toldo con sus postes, las alfombras y los atriles de los monjes
    for (const px of [264, 288, 312]) { R.rect(px, 118, px + 1, 141, P.vigaS); R.pset(px, 118, P.vigaL); }
    R.rect(262, 136, 314, 141, P.alfom); for (let x = 262; x <= 314; x++) { R.pset(x, 136, P.alfomL); if (x % 4 === 0) R.pset(x, 138, P.alfomL); R.pset(x, 141, P.alfomS); }
    for (const ax of [272, 296]) { R.rect(ax, 131, ax + 6, 133, P.viga); R.linea(ax + 1, 134, ax + 5, 140, P.vigaS); R.linea(ax + 5, 134, ax + 1, 140, P.vigaS); R.rect(ax - 1, 129, ax + 7, 131, P.perg); R.rect(ax + 3, 129, ax + 3, 131, P.pergS); }
    d_eAcacia(R, 312, 112, 96, 22, 159);
  });
  // ── la vida
  d_eNubes(R, F.cielo, t, hor, [hex('#a6c4e4'), hex('#dceaf6'), hex('#ffffff')], 5, 0);
  d_eMilano(R, 140, 46, 26, 7, t, 0.4, hex('#3a2c26'));
  for (let k = 0; k < 3; k++) d_eAve(R, ((t * 22 + k * 40) % 380) - 30, 58 + k * 5 + Math.sin(t * 2 + k) * 2, t, hex('#2a2436'), k);
  d_eHumo(R, 22, 92, t, 7, hex('#e4e4e4'), hex('#b8b8c0'), 32);
  // el toldo que ondea (la lona, sus flecos y la sombra que echa)
  { const on = (x) => Math.round(Math.sin(t * 3 + x * 0.25) * 1); for (let x = 260; x <= 316; x++) { const y0 = 114 + Math.round(Math.abs(x - 288) * 0.06) + on(x);
      for (let y = y0; y <= y0 + 5; y++) R.pset(x, y, y === y0 ? P.k : (x >> 3) % 2 ? P.lona : P.lonaS); R.pset(x, y0 + 6, (x % 3) ? P.lonaR : P.k); if (x % 2) R.pset(x, y0 + 7, P.lonaR); } }
  // los monjes pequeños bajo el toldo: dos leen inclinados, uno pasa hojas, otro trae un libro
  for (const [mx, k] of [[269, 0], [282, 1], [302, 2]]) { const inc = Math.sin(t * 1.2 + k * 2) > 0.2 ? 1 : 0; d_eFig(R, mx + inc, 140, t, { ropa: P.ocre, ropaS: P.ocreS, alto: 10, dir: k === 2 ? -1 : 1, cabeza: P.shamma });
    if (k === 1 && Math.floor(t * 0.8) % 3 === 0) { R.pset(mx + 4, 128, P.pergL); R.pset(mx + 5, 127, P.pergL); } }
  { const mx = 250 + ((t * 6) % 30); if (mx < 262) d_eFig(R, mx, 140, t, { ropa: P.ocre, ropaS: P.ocreS, alto: 10, anda: 0, carga: 'libro' }); }
  // la gente del camino del fondo, el hombre con su burro y las cabras
  for (let k = 0; k < 4; k++) { const d = k % 2 ? -1 : 1, v = 5 + k * 1.3, x = d > 0 ? ((t * v + k * 90) % 380) - 30 : 350 - ((t * v + k * 70) % 380);
    if (x > 196 && x < 236) continue; d_eFig(R, x, 129, t, { dir: d, anda: k, alto: k === 3 ? 7 : 9, carga: k === 0 ? 'cantaro' : null, ropa: k === 2 ? hex('#e8d8b0') : P.shamma }); }
  { const x = Math.round(((t * 7) % 420) - 60), y = 136, p = Math.floor(t * 5) % 2;
    if (x > -20 && x < 340) { R.rect(x, y - 6, x + 8, y - 3, hex('#7a7068')); R.rect(x + 1, y - 6, x + 7, y - 6, hex('#9a9088')); R.rect(x + 8, y - 8, x + 10, y - 5, hex('#7a7068')); R.pset(x + 9, y - 9, hex('#5a5048')); R.pset(x + 11, y - 6, hex('#5a5048'));
      R.rect(x + 2, y - 8, x + 6, y - 7, hex('#c8a060')); for (const lx of [1, 3, 6, 8]) R.rect(x + lx + ((lx + p) % 2), y - 2, x + lx + ((lx + p) % 2), y, hex('#5a5048')); R.pset(x - 1, y - 5, hex('#5a5048'));
      d_eFig(R, x - 6, y, t, { dir: 1, anda: 3, ropa: hex('#e8dcc4') }); } }
  for (const [gx, gy, k] of [[54, 138, 0], [72, 136, 1], [120, 137, 2], [92, 139, 3]]) { const pace = Math.sin(t * 0.9 + k) > 0.5 ? 1 : 0, cab = Math.sin(t * 1.7 + k * 2) > 0 ? 1 : 0, c = k % 2 ? hex('#3a2a22') : hex('#e8e0d0'), cs = k % 2 ? hex('#22180f') : hex('#b8ac98');
    R.rect(gx + pace, gy - 4, gx + 5 + pace, gy - 2, c); R.rect(gx + pace, gy - 2, gx + 5 + pace, gy - 2, cs); R.pset(gx + 6 + pace, gy - 4 + cab * 2, c); R.pset(gx + 7 + pace, gy - 3 + cab * 2, c); R.pset(gx + 6 + pace, gy - 5 + cab * 2, cs);
    for (const lx of [0, 2, 4, 5]) R.pset(gx + lx + pace, gy - 1, cs); for (const lx of [0, 5]) R.pset(gx + lx + pace, gy, cs); R.pset(gx - 1 + pace, gy - 4, cs); }
  // la hierba del llano que se mece con el viento
  for (let k = 0; k < 40; k++) { const x = Math.round(h(k, 1, 160) * 318), y = 150 + Math.round(h(k, 2, 160) * 28); if (y > 138 && y < 166 && x < 320) { if (y < 165) continue; }
    const s = Math.round(Math.sin(t * 2 + x * 0.05) * 1.2); R.pset(x, y, P.secaS); R.pset(x + (s > 0 ? 1 : 0), y - 1, P.seca); R.pset(x + s, y - 2, P.secaL); R.pset(x + 2, y, P.secaS); R.pset(x + 2 + s, y - 1, P.seca); }
  return { suelo: 150, estela: [213, 20], toldo: [288, 140] };
}

function d_eTraductores(R, t, o) {
  const P = d_eP;
  const F = d_eFijo(R, 'traductores', () => {
    // el muro aksumita del fondo y el techo de vigas
    d_eMuroAks(R, 0, 12, 319, 140, { cada: 32, ent: 26, sem: 170 });
    d_eCalma(R, 0.45);
    d_eTechoTranquilo(R, 11, 171);
    // la ventana (lo de fuera: el cielo, la meseta y la gran estela; las nubes, en la vida)
    const [W0, V0, W1, V1] = [228, 46, 262, 96];
    for (let y = V0; y <= V1; y++) for (let x = W0; x <= W1; x++) { let c = y < 82 ? (d_eUmbral(x, y) < (y - V0) / 36 ? hex('#8ab8e6') : hex('#5a96d8')) : y < 88 ? P.colina : P.seca;
      if (y >= 82 && y < 84 && h(x, 1, 172) < 0.3) c = P.acaciaS; R.pset(x, y, c); }
    d_eEstela(R, 238, 248, 52, 90, { pisos: 3, puerta: false }); d_eEstela(R, 254, 258, 72, 90, { lisa: true });
    R.rect(W0 - 4, V0 - 4, W1 + 4, V0 - 1, P.vigaS); R.rect(W0 - 4, V0 - 3, W1 + 4, V0 - 2, P.viga); R.rect(W0 - 4, V1 + 1, W1 + 4, V1 + 5, P.viga); R.rect(W0 - 4, V1 + 1, W1 + 4, V1 + 1, P.vigaL); R.rect(W0 - 4, V1 + 5, W1 + 4, V1 + 5, P.vigaS);
    for (const x of [W0 - 4, W1 + 1]) { R.rect(x, V0 - 4, x + 3, V1 + 5, P.viga); R.rect(x, V0 - 4, x, V1 + 5, P.vigaL); R.rect(x + 3, V0 - 4, x + 3, V1 + 5, P.vigaS); }
    R.rect(W0, 70, W1, 71, P.viga); R.rect(244, V0, 245, V1, P.viga); for (const [x, y] of [[W0 - 6, V0 - 6], [W1 + 3, V0 - 6], [W0 - 6, V1 + 4], [W1 + 3, V1 + 4]]) { R.rect(x, y, x + 3, y + 3, P.vigaS); R.rect(x, y, x + 2, y + 2, P.vigaL); }
    // los estantes con códices, rollos y paquetes envueltos en tela
    R.rect(10, 44, 74, 126, P.vigaS); R.rect(12, 46, 72, 124, hex('#2e2218'));
    for (const sy of [66, 88, 110, 124]) { R.rect(10, sy, 74, sy + 2, P.viga); R.rect(10, sy, 74, sy, P.vigaL); }
    for (let s = 0; s < 4; s++) { const base = [65, 87, 109, 123][s]; let x = 14;
      while (x < 70) { const q = h(x, s, 173), w = 3 + Math.round(q * 4), hh = s === 3 ? 10 : 12 + Math.round(h(x, s, 174) * 6); if (x + w > 71) break;
        if (q < 0.25 && s < 3) { R.rect(x, base - 4, x + 9, base, P.k); R.rect(x, base - 3, x + 9, base - 1, P.perg); R.rect(x, base - 3, x, base - 1, P.pergS); R.rect(x + 9, base - 3, x + 9, base - 1, P.pergS); R.pset(x + 4, base - 2, P.tintaR); x += 11; continue; }
        if (q > 0.85) { R.rect(x, base - 8, x + 7, base, P.k); R.rect(x, base - 7, x + 7, base, s % 2 ? hex('#3a6ab0') : hex('#b8283a')); R.rect(x + 1, base - 5, x + 6, base - 5, P.oro); x += 9; continue; }
        const c = [P.tapa, P.tapaL, P.tapaS, hex('#5a4a2a')][Math.floor(h(x, s, 175) * 4)]; R.rect(x, base - hh, x + w, base, P.k); R.rect(x + 1, base - hh + 1, x + w - 1, base, c); R.rect(x + 1, base - hh + 1, x + 1, base, P.tapaL);
        R.rect(x + 1, base - hh + 3, x + w - 1, base - hh + 3, P.oroS); x += w + 1; } }
    // el suelo de losas y la estera de en medio
    // el suelo de losas en perspectiva (las juntas huyen hacia x 160) y el zócalo en sombra
    const filas = [141, 145, 150, 156, 163, 171, 180];
    for (let y = 141; y < 180; y++) { const f = filas.findIndex((v) => y < v) - 1, z = (y - 100) / 41;
      for (let x = 0; x < 320; x++) { const u = (x - 160) / z / 22 + (f % 2) * 0.5, junta = filas.includes(y) || ((u % 1) + 1) % 1 < 0.06 * z;
        let c = junta ? P.piedraD : h(Math.floor(u), f, 176) < 0.3 ? d_eMez(P.piedra, P.piedraS, 0.4) : h(Math.floor(u), f, 178) < 0.2 ? P.piedraL : d_eMez(P.piedra, P.piedraS, 0.15);
        if (!junta && h(x, y, 177) < 0.06) c = P.piedraS; if (y < 144) c = d_eMez(c, P.k, (144 - y) / 6); R.pset(x, y, c); } }
    for (let x = 0; x < 320; x++) { R.pset(x, 139, P.piedraD); R.pset(x, 140, P.k); }
    for (let y = 150; y <= 172; y++) for (let x = 84 + Math.round((172 - y) * 0.3); x <= 236 - Math.round((172 - y) * 0.3); x++) { const b = y === 150 || y === 172; R.pset(x, y, b ? P.esteraS : ((x + y) % 4 < 2) ? P.estera : P.esteraS); if (!b && (y === 153 || y === 169)) R.pset(x, y, P.lonaR); }
    // los dos atriles con sus libros: el griego (una columna de trazos de bloque) y el de ge'ez (dos columnas y rúbricas)
    for (const [ax, geez] of [[122, false], [190, true]]) {
      R.linea(ax - 7, 150, ax + 1, 134, P.k); R.linea(ax + 7, 150, ax - 1, 134, P.k); R.linea(ax - 6, 150, ax + 1, 135, P.viga); R.linea(ax + 6, 150, ax - 1, 135, P.vigaL); R.rect(ax - 2, 140, ax + 2, 141, P.vigaS);
      R.poligono([[ax - 19, 133], [ax + 19, 133], [ax + 17, 122], [ax - 17, 122]], P.k); R.poligono([[ax - 18, 132], [ax + 18, 132], [ax + 16, 123], [ax - 16, 123]], P.tapa);
      R.poligono([[ax - 16, 131], [ax, 131], [ax, 120], [ax - 15, 121]], P.k); R.poligono([[ax, 131], [ax + 16, 131], [ax + 15, 121], [ax, 120]], P.k);
      R.poligono([[ax - 15, 130], [ax - 1, 130], [ax - 1, 121], [ax - 14, 122]], P.perg); R.poligono([[ax + 1, 130], [ax + 15, 130], [ax + 14, 122], [ax + 1, 121]], P.pergL); R.rect(ax, 121, ax, 130, P.pergS);
      if (geez) for (const cx of [ax - 13, ax + 3]) for (let k = 0; k < 4; k++) d_eTrazos(R, cx, cx + 10, 124 + k * 2, k === 0 || k === 3 && cx > ax ? P.tintaR : P.tinta, 180 + k + cx, true);
      else for (const cx of [ax - 13, ax + 3]) for (let k = 0; k < 3; k++) d_eTrazos(R, cx, cx + 10, 125 + k * 2.4 | 0, P.tinta, 190 + k + cx, false);
    }
    // la mesita de en medio: tinteros, rollos y una jarrita
    R.rect(140, 138, 172, 140, P.k); R.rect(141, 138, 171, 139, P.viga); R.rect(141, 138, 171, 138, P.vigaL); for (const lx of [143, 169]) R.rect(lx, 141, lx + 1, 150, P.vigaS);
    R.rect(146, 133, 148, 137, P.k); R.pset(147, 134, P.tinta); R.rect(151, 133, 153, 137, P.k); R.pset(152, 134, P.tintaR); R.linea(154, 128, 152, 135, P.paja);
    R.rect(157, 134, 167, 137, P.k); R.rect(158, 135, 166, 136, P.perg); R.rect(158, 135, 158, 136, P.tapa); R.rect(166, 135, 166, 136, P.tapa);
    // un tapiz de lana con rombos y franjas, colgado de su vara
    R.rect(86, 26, 136, 27, P.vigaS); R.pset(85, 26, P.vigaL); R.pset(137, 26, P.vigaL);
    for (let y = 28; y <= 78; y++) for (let x = 88; x <= 134; x++) { const dx = Math.abs(x - 111), dy = Math.abs(((y - 28) % 25) - 12), d = dx * 0.6 + dy;
      let c = x < 90 || x > 132 ? P.rojoIg : d < 3 ? P.amarIg : d < 5 ? P.verdeIg : d < 7 ? P.alfomL : (y % 6 < 1 ? P.alfomS : P.alfom); if (y === 78) c = P.alfomS; if (x > 128) c = d_eMez(c, P.k, 0.25); R.pset(x, y, c); }
    for (let x = 88; x <= 134; x += 2) { R.pset(x, 79, P.amarIg); R.pset(x, 80, P.oroS); }
    // la puerta del fondo (x 282–312, y 74–140): el pasillo en penumbra con la luz al final
    R.rect(278, 70, 316, 140, P.vigaS); R.rect(280, 72, 314, 140, P.viga); R.rect(280, 72, 281, 140, P.vigaL);
    for (let y = 75; y <= 140; y++) for (let x = 283; x <= 311; x++) { const u = (x - 283) / 28; R.pset(x, y, y > 128 ? (d_eUmbral(x, y) < 0.3 ? P.piedraS : P.piedraD) : (u > 0.55 && u < 0.85 && y > 90 ? (d_eUmbral(x, y) < 0.5 ? hex('#7a6a50') : hex('#5a4a38')) : hex('#2e241c'))); }
    for (const [x, y] of [[278, 68], [314, 68]]) { R.rect(x, y, x + 2, y + 2, P.vigaL); }
    // la cadena de la lámpara
    for (let y = 12; y < 57; y++) R.pset(154, y, y % 3 === 0 ? P.bronceL : y % 3 === 1 ? P.bronce : P.bronceS);
  });
  // ── la vida: las nubes por la ventana, una paloma en el alféizar, el haz con motas y la lámpara que parpadea
  R.recorte([228, 46, 262, 81]);
  for (let k = 0; k < 3; k++) { const x = ((h(k, 1, 178) * 80 + t * (2 + k)) % 90) + 200; d_eNube(R, null, Math.round(x), 54 + k * 8, 12 + k * 4, k + 5, [hex('#a8c4e4'), hex('#dceaf6'), hex('#ffffff')]); }
  R.recorte(null);
  { const p = Math.floor(t * 1.5) % 5 === 0 ? 1 : 0, px = 252; R.rect(px, 97 - 3, px + 3, 97 - 1, hex('#8a8e9a')); R.pset(px + 4, 94 + p, hex('#6a6e7a')); R.pset(px + 5, 94 + p, hex('#e8a040')); R.pset(px, 95, hex('#b0b4c0')); R.pset(px + 1, 97, hex('#c8603a')); R.pset(px + 2, 97, hex('#c8603a')); }
  d_eHaz(R, 230, 262, 98, 150, -1.1, hex('#fff0c8'), 0.22, t);
  // alguien que pasa por el pasillo del fondo (recortado al hueco de la puerta)
  { const u = (t * 0.09) % 1, x = 274 + u * 60; if (x > 280 && x < 316) d_eFig(R, x, 128, t, { anda: 1, ropa: P.ocre, ropaS: P.ocreS, alto: 11, carga: 'libro', ps: (a, b, c) => { if (a >= 283 && a <= 311 && b >= 75) R.pset(a, b, c); } }); }
  const sw = Math.round(Math.sin(t * 0.9) * 1.2), lx = 154 + sw, f = d_eLlama(R, lx + 1, 64, t, 1.2);
  for (const s of [-1, 1]) R.linea(154, 56, lx + s * 8, 65, P.bronceS);
  R.rect(lx - 10, 65, lx + 10, 69, P.k); R.rect(lx - 9, 65, lx + 9, 68, P.bronce); R.rect(lx - 9, 65, lx + 9, 65, P.bronceL); R.rect(lx + 4, 66, lx + 9, 68, P.bronceS);
  R.rect(lx - 6, 70, lx + 6, 71, P.k); R.rect(lx - 5, 70, lx + 5, 70, P.bronceS); R.rect(lx - 1, 72, lx + 1, 74, P.bronceS); R.pset(lx, 75, P.bronce);
  for (const s of [-1, 1]) { R.rect(lx + s * 11, 64, lx + s * 12, 65, P.k); d_eLlama(R, lx + s * 11 + (s > 0 ? 1 : 0), 63, t + s, 0.8); }
  d_eResplandor(R, lx, 60, 30, hex('#ffd890'), f * 0.6);
  return { suelo: 150, griego: [122, 126], geez: [190, 126], lampara: [154, 66], ventana: [228, 46, 262, 96] };
}
function d_eDebreDamo(R, t, o) {
  const P = d_eP, hor = 140;
  const filo = (y) => 98 + Math.round(Math.sin(y * 0.21) * 2 + Math.sin(y * 0.07 + 1) * 3 - (y - 42) * 0.05);   // borde izquierdo de la amba
  const F = d_eFijo(R, 'debredamo', (marca) => {
    d_eCieloFijo(R, hor, ['#5e6878', '#6c7686', '#7c8696', '#8c96a4', '#9ca4b0', '#acb2bc', '#bcc0c6'].map(hex));
    for (let k = 0; k < 8; k++) { const y = 16 + k * 14, x0 = Math.round(h(k, 1, 200) * 200) - 40, w = 60 + Math.round(h(k, 2, 200) * 120); for (let x = x0; x < x0 + w; x++) if (x >= 0 && x < 320 && !(x > 268 && y < 50)) { R.pset(x, y, hex('#8a92a0')); if (x % 3) R.pset(x + 1, y + 1, hex('#727a8a')); } }
    marca();
    // ambas lejanas en la bruma: mesetas de techo plano, unas detrás de otras
    for (const [x0, x1, yt, c, cs] of [[-10, 70, 96, '#8890a4', '#7a8298'], [40, 120, 104, '#7c869a', '#6e788e'], [-20, 50, 112, '#6e7a8c', '#606c80']]) {
      for (let x = x0; x <= x1; x++) { const e = Math.min(x - x0, x1 - x) , yc = yt + Math.max(0, 6 - e) * 2 + Math.round(h(x >> 2, yt, 201) * 1.5); for (let y = yc; y < 124; y++) if (x >= 0 && x < 320) { const p = (y - yc) / 26; R.pset(x, y, d_eUmbral(x, y) < p ? hex('#b4bac4') : x > (x0 + x1) / 2 + 10 ? hex(cs) : hex(c)); } } }
    // el valle de terrazas verdes con sus chozas redondas
    for (let y = 118; y < 180; y++) for (let x = 0; x < 320; x++) { const curva = y + Math.sin(x * 0.045 + y * 0.02) * 3, banda = Math.floor(curva / 4), q = h(x, y, 202);
      let c = y < 150 ? ((banda % 2) ? P.verde : hex('#6aa048')) : (q < 0.1 ? P.verdeS : q > 0.92 ? P.verdeL : P.verde);
      if (y < 150 && Math.abs(curva - banda * 4) < 0.6) c = P.verdeS; if (y < 150 && h(x >> 3, banda, 203) < 0.18) c = hex('#8a7a3a');
      if (y >= 150) { const cam = 158 + Math.sin(x * 0.03) * 2; if (y > cam && y < cam + 12) c = q < 0.15 ? P.tierraD : q > 0.9 ? P.tierra : P.tierraS; }
      R.pset(x, y, c); }
    for (const [cx, cy] of [[22, 132], [48, 138], [76, 128], [8, 144]]) { R.rect(cx - 5, cy - 5, cx + 5, cy, P.k); R.rect(cx - 4, cy - 4, cx + 4, cy, P.tierra); R.rect(cx + 2, cy - 4, cx + 4, cy, P.tierraS); R.rect(cx - 1, cy - 3, cx + 1, cy, P.tierraD);
      for (let j = 0; j < 7; j++) R.rect(cx - 6 + j, cy - 6 - j, cx + 6 - j, cy - 6 - j, j % 2 ? P.paja : P.pajaS); R.pset(cx, cy - 13, P.pajaD); }
    // la amba: pared vertical de arenisca en columnas redondeadas (luz a la izquierda de cada una, sombra a la derecha),
    // estratos finos, grietas, la cornisa que sobresale arriba, salientes con matas y regueros mojados
    const colAncho = (k) => 13 + Math.round(h(k, 1, 214) * 9), cols = []; for (let x = 98, k = 0; x < 330; k++) { const w = colAncho(k); cols.push([x, w]); x += w; }
    for (let y = 42; y < 152; y++) { const xa = filo(y);
      for (let x = xa; x < 320; x++) { const [c0, w] = cols.find(([a, ww]) => x >= a && x < a + ww) ?? [x, 14], u = (x - c0) / w, q = h(x, y, 204);
        const estrato = Math.floor((y + Math.sin(x * 0.04) * 2) / 7);
        let c = u < 0.22 ? P.areniscaL : u > 0.78 ? P.areniscaS : P.arenisca;
        if (u > 0.93 || u < 0.04) c = P.areniscaD;
        if (((y + Math.sin(x * 0.04) * 2) % 7) < 0.9 && u > 0.1 && u < 0.9) c = d_eMez(c, P.areniscaS, 0.6);
        if (estrato % 4 === 2) c = d_eMez(c, hex('#c49470'), 0.35);
        if (q < 0.06) c = P.areniscaS; else if (q > 0.95) c = P.areniscaL;
        if (y < 50) c = y < 46 ? (y === 42 ? P.areniscaL : d_eMez(P.arenisca, P.areniscaL, 0.3)) : P.areniscaD;   // la cornisa y su sombra
        if (x < xa + 2) c = x === xa ? P.areniscaD : P.areniscaL;
        const reg = [[128, 2], [196, 2], [236, 2], [286, 2]].some(([rx, ww]) => Math.abs(x - rx - Math.sin(y * 0.1) * 1.5) < ww && y > 46);
        if (reg) c = d_eMez(c, P.areniscaD, 0.45);
        if (x > 250) c = d_eMez(c, P.areniscaS, 0.2);
        if (y > 120) c = d_eMez(c, P.areniscaS, (y - 120) / 90);
        R.pset(x, y, c); }
      if (y % 14 === 8) for (let x = xa + 4; x < 320; x++) if (h(x >> 1, y, 206) < 0.1) { R.pset(x, y, P.verdeD); R.pset(x, y - 1, P.verdeS); if (h(x, y, 207) < 0.5) R.pset(x, y - 2, P.verde); } }
    // el pie de la pared: pedregal
    for (let k = 0; k < 40; k++) { const x = 100 + Math.round(h(k, 1, 208) * 220), y = 146 + Math.round(h(k, 2, 208) * 6), r = 1 + Math.round(h(k, 3, 208) * 3); R.disco(x, y, r, P.areniscaS); R.pset(x - 1, y - r + 1, P.areniscaL); }
    // la cima: el borde con hierba, olivos, la tapia, las casitas y la iglesia aksumita con su cruz
    for (let x = filo(42); x < 320; x++) { R.pset(x, 42, P.verdeS); R.pset(x, 41, h(x, 1, 209) < 0.6 ? P.verde : P.verdeL); }
    for (const [ox, r] of [[112, 5], [136, 6], [258, 5], [268, 4]]) { R.rect(ox, 34, ox + 1, 41, P.tronco); R.disco(ox, 32 - r + 4, r, P.verdeD); R.disco(ox - 1, 31 - r + 4, r - 2, P.verdeS); R.pset(ox - 2, 30 - r + 4, P.verde); }
    for (let x = 118; x < 172; x++) { R.pset(x, 36, P.piedraL); for (let y = 37; y <= 40; y++) R.pset(x, y, (x + y * 3) % 7 === 0 ? P.junta : P.piedra); }
    d_eMuroAks(R, 176, 24, 228, 41, { cada: 6, ent: 6, sem: 210 }); R.rect(224, 24, 228, 41, d_eMez(P.piedra, P.piedraD, 0.5));
    for (let j = 0; j < 8; j++) R.rect(174 + j * 2, 23 - j, 230 - j * 2, 23 - j, j === 0 ? P.pajaD : j % 2 ? P.paja : P.pajaS);
    R.rect(201, 8, 203, 16, P.k); R.rect(199, 10, 205, 12, P.k); R.rect(202, 9, 202, 15, P.oro); R.rect(200, 11, 204, 11, P.oro);
    for (const vx of [184, 196, 210]) d_eVentanaAks(R, vx, 28, vx + 3, 33); R.rect(216, 31, 221, 41, P.vigaS); R.rect(217, 32, 220, 41, P.viga);
    d_eMuroAks(R, 234, 30, 252, 41, { cada: 6, ent: 5, sem: 211 }); for (let j = 0; j < 5; j++) R.rect(232 + j * 2, 29 - j, 254 - j * 2, 29 - j, j % 2 ? P.paja : P.pajaS);
    // la garita del borde, de la que sale la cuerda
    d_eMuroAks(R, 154, 32, 170, 46, { cada: 5, ent: 4, sem: 212 }); R.rect(152, 30, 172, 31, P.vigaS); R.rect(152, 30, 172, 30, P.vigaL); R.rect(159, 39, 165, 46, P.k); R.rect(158, 38, 166, 38, P.viga);
  });
  // ── la vida
  const ll = o.lluvia ?? Math.max(0, 0.5 + 0.5 * Math.sin(t * 0.55 + 1));
  d_eNubes(R, F.cielo, t * 0.8, 120, [hex('#6a7282'), hex('#8a92a0'), hex('#aab0ba')], 6, 20, 1.4);
  d_eMilano(R, 230, 62, 30, 6, t, 0.35, hex('#2a2228'));
  for (let k = 0; k < 2; k++) d_eAve(R, ((t * 16 + k * 70) % 360) - 20, 80 + k * 6, t, hex('#2a2436'), k);
  d_eHumo(R, 22, 118, t, 6, hex('#c8ccd2'), hex('#a0a6b0'), 26); d_eHumo(R, 76, 114, t + 2, 6, hex('#c8ccd2'), hex('#a0a6b0'), 22);
  // la cascada fina que baja de la cima cuando llueve, y el jirón de niebla que cruza la pared
  for (const cx of [196, 286]) for (let y = 43; y < 148; y++) { const x = Math.round(cx + Math.sin(y * 0.1) * 1.5); if ((y + Math.floor(t * 30)) % 5 < 3 * Math.min(1, ll + 0.3)) R.pset(x, y, y % 2 ? hex('#d8e4ee') : hex('#b0c4d8')); }
  for (let y = 60; y < 76; y++) { const off = (t * 6) % 420 - 120, a = 1 - Math.abs(y - 68) / 8; for (let x = Math.max(0, Math.round(off)); x < Math.min(320, Math.round(off + 160)); x++) { const e = Math.sin((x - off) / 160 * Math.PI) * a; if (d_eUmbral(x, y) < e * 0.55) R.pset(x, y, d_eMez(R.pget(x, y), hex('#dce2ea'), 0.5)); } }
  // la cuerda de cuero, que se mece, y el monje que sube por ella
  const cx = 162, sway = (y) => Math.round(Math.sin(t * 1.1) * 2.5 * ((y - 46) / 104) ** 1.5);
  for (let y = 46; y <= 150; y++) { const x = cx + sway(y); R.pset(x - 1, y, P.k); R.pset(x + 2, y, P.k); R.pset(x, y, (y >> 1) % 2 ? P.cuerdaL : hex('#c89a5a')); R.pset(x + 1, y, (y + 1) % 3 ? P.cuerda : P.tierraD); }
  R.pset(cx + sway(150) + 1, 150, P.cuerda); R.pset(cx + sway(150) - 1, 151, P.cuerdaL);
  if (o.monje !== false) { const s = o.sube ?? 0.35, my = Math.round(146 - s * 92), mx = cx + sway(my), tir = Math.floor(t * 3) % 2;
    d_eFig(R, mx - 2, my, t, { ropa: P.shamma, ropaS: P.shammaS, alto: 11, cabeza: P.ocre, contorno: true });
    R.pset(mx - 1, my - 11 - tir, P.pielP); R.pset(mx + 1, my - 10 + tir, P.pielP); R.pset(mx - 1, my - 10 - tir, P.shamma); R.pset(mx + 1, my - 9 + tir, P.shamma); }
  // un vecino del valle que pasa con su paraguas, y los charcos donde caen gotas
  { const x = ((t * 5) % 140) - 20; d_eFig(R, x, 146, t, { anda: 0, carga: 'paraguas', cc: hex('#3a6ab0'), alto: 9 }); }
  for (const [px, py, w] of [[40, 166, 10], [122, 172, 8], [210, 168, 12]]) { for (let i = -w; i <= w; i++) { R.pset(px + i, py, hex('#8a98a8')); if (Math.abs(i) < w - 2) R.pset(px + i, py + 1, hex('#6a7888')); }
    const k = Math.floor(t * 2 + px) , u = (t * 2 + px) % 1, rx = px + Math.round((h(k, px, 213) - 0.5) * w); if (ll > 0.25) { const r = Math.round(u * 3); R.pset(rx - r, py, hex('#d4e0ea')); R.pset(rx + r, py, hex('#d4e0ea')); } }
  if (ll > 0.02) d_eLluvia(R, t, 0, 0, 319, 179, ll * 0.6, P.lluvia, P.lluviaS);
  return { suelo: 150, cuerda: [cx, 46, 150], garita: [162, 46], iglesia: [202, 24] };
}

function d_eTaller(R, t, o) {
  const P = d_eP, [W0, V0, W1, V1] = [214, 46, 254, 92];
  const F = d_eFijo(R, 'taller', () => {
    // el muro de piedra basta con sus vigas y el techo de rollizos
    for (let y = 10; y < 140; y++) for (let x = 0; x < 320; x++) { const fila = Math.floor((y - 10) / 7), off = (fila * 13) % 17, bloque = Math.floor((x + off) / (12 + (fila % 3) * 3)), q = h(bloque, fila, 220);
      const junta = (y - 10) % 7 === 6 || (x + off) % (12 + (fila % 3) * 3) === 0; let c = junta ? P.muroD : q < 0.3 ? P.muroS : q > 0.8 ? P.muroL : P.muro;
      if (!junta && h(x, y, 221) < 0.08) c = P.muroS; if (!junta && (x + off) % (12 + (fila % 3) * 3) === 1) c = d_eMez(c, P.muroL, 0.4);
      if (y >= 100 && y <= 102) c = y === 100 ? P.vigaL : y === 101 ? P.viga : P.vigaS;
      R.pset(x, y, c); }
    d_eTechoTranquilo(R, 9, 222);
    d_eCalma(R, 0.5);
    // la ventana con la lluvia (el fondo gris y la amba; las gotas, en la vida)
    for (let y = V0; y <= V1; y++) for (let x = W0; x <= W1; x++) { let c = d_eUmbral(x, y) < (y - V0) / 40 ? hex('#a4acb8') : hex('#848e9e');
      const amba = x > 226 && y > 62 + (x > 248 ? (x - 248) * 2 : 0) + (x < 230 ? (230 - x) * 3 : 0); if (amba) c = y < 64 ? hex('#7a8a6a') : (x > 242 ? hex('#6a6e7c') : hex('#7a7e8c'));
      if (amba && y > 64 && (y % 5 === 0)) c = hex('#646876'); if (x < 226 && y > 76) c = d_eUmbral(x, y) < 0.5 ? hex('#6a8a5a') : hex('#7a9a68');
      if (y > 86) c = (x + (y >> 1)) % 4 ? hex('#5e8a44') : hex('#4e7a3a'); R.pset(x, y, c); }
    R.rect(W0 - 5, V0 - 5, W1 + 5, V0 - 1, P.viga); R.rect(W0 - 5, V0 - 5, W1 + 5, V0 - 5, P.vigaL); R.rect(W0 - 5, V1 + 1, W1 + 5, V1 + 5, P.viga); R.rect(W0 - 5, V1 + 1, W1 + 5, V1 + 1, P.vigaL); R.rect(W0 - 5, V1 + 5, W1 + 5, V1 + 5, P.vigaS);
    for (const x of [W0 - 5, W1 + 1]) { R.rect(x, V0 - 5, x + 3, V1 + 5, P.viga); R.rect(x, V0 - 5, x, V1 + 5, P.vigaL); R.rect(x + 3, V0 - 5, x + 3, V1 + 5, P.vigaS); }
    R.rect(233, V0, 234, V1, P.viga); R.rect(W0, 68, W1, 69, P.viga);
    // la luz gris que entra por la ventana y cae en el suelo
    for (let y = V1 + 6; y < 180; y++) { const s = (y - V1) * -0.55; for (let x = Math.round(W0 + s); x <= Math.round(W1 + s); x++) if (x >= 0 && d_eUmbral(x, y) < 0.2) R.pset(x, y, d_eMez(R.pget(x, y), hex('#c8d0dc'), 0.25)); }
    // las bolsas de cuero colgadas con sus libros, en sus clavijas
    for (const [bx, w, hh, c] of [[118, 14, 22, '#6a3a1e'], [138, 12, 18, '#7a4a28'], [156, 12, 24, '#5a3418']]) { const cc = hex(c); R.rect(bx + (w >> 1) - 1, 34, bx + (w >> 1) + 1, 36, P.vigaS); R.linea(bx + 1, 46, bx + (w >> 1), 36, P.k); R.linea(bx + w - 1, 46, bx + (w >> 1), 36, P.k);
      R.rect(bx, 46, bx + w, 46 + hh, P.k); R.rect(bx + 1, 47, bx + w - 1, 45 + hh, cc); R.rect(bx + 1, 47, bx + 2, 45 + hh, d_eMez(cc, P.piel, 0.25)); R.rect(bx + w - 2, 47, bx + w - 1, 45 + hh, d_eMez(cc, P.k, 0.35));
      R.rect(bx, 46, bx + w, 52, d_eMez(cc, P.k, 0.25)); R.rect(bx, 52, bx + w, 52, P.k); R.pset(bx + (w >> 1), 54, P.oro); for (let y = 58; y < 44 + hh; y += 4) R.pset(bx + 3 + (y % 8 ? 0 : w - 6), y, P.pielD); }
    // la hornacina con códices y uno envuelto en tela
    R.rect(260, 60, 304, 114, P.muroD); R.rect(262, 62, 302, 112, hex('#2a2018')); R.rect(262, 62, 302, 64, P.muroS); R.rect(260, 112, 304, 114, P.muroL); R.rect(260, 86, 304, 88, P.viga); R.rect(260, 86, 304, 86, P.vigaL);
    for (const [base, n] of [[85, 5], [111, 4]]) for (let i = 0; i < n; i++) { const x = 265 + i * 7, hh = 14 + Math.round(h(i, base, 223) * 6), c = [P.tapa, P.tapaL, P.tapaS, hex('#5a4a2a')][i % 4]; R.rect(x, base - hh, x + 5, base, P.k); R.rect(x + 1, base - hh + 1, x + 4, base, c); R.rect(x + 1, base - hh + 1, x + 1, base, P.tapaL); R.rect(x + 1, base - hh + 4, x + 4, base - hh + 4, P.oroS); }
    R.rect(294, 98, 302, 111, P.k); R.rect(295, 99, 301, 111, hex('#c8a040')); R.rect(295, 103, 301, 104, P.rojoIg); R.rect(295, 99, 295, 111, hex('#e8c870'));
    // el nicho del candil
    R.rect(114, 82, 132, 99, P.muroD); R.rect(116, 84, 130, 99, hex('#2e241c')); R.rect(114, 99, 132, 100, P.muroL);
    R.rect(119, 95, 127, 98, P.k); R.rect(120, 95, 126, 97, P.tierra); R.rect(120, 95, 126, 95, P.tierraL); R.rect(126, 94, 128, 95, P.tierraS);
    // las dos pieles en sus bastidores, apoyadas en el muro
    d_eBastidor(R, 14, 54, 64, 140); d_eBastidor(R, 68, 72, 104, 142, true);
    // el suelo de tierra batida con la estera de paja
    for (let y = 140; y < 180; y++) for (let x = 0; x < 320; x++) { const q = h(x, y, 224); R.pset(x, y, y === 140 ? P.muroD : q < 0.1 ? P.sueloS : q > 0.92 ? P.sueloL : P.suelo); }
    for (let y = 150; y <= 174; y++) for (let x = 102 + Math.round((174 - y) * 0.4); x <= 238 - Math.round((174 - y) * 0.4); x++) { const b = y === 150 || y === 174; R.pset(x, y, b ? P.esteraS : ((x >> 1) + (y >> 1)) % 2 ? P.estera : P.esteraS); }
    // el taburete bajo
    R.rect(130, 141, 152, 144, P.k); R.rect(131, 141, 151, 143, P.marco); R.rect(131, 141, 151, 141, P.marcoL); for (const lx of [133, 148]) { R.rect(lx, 145, lx + 1, 150, P.marcoS); }
    // los tinteros de cuerno (negro y rojo) clavados en su soporte, los cálamos en un cuenco y la tabla de pigmentos
    R.rect(164, 146, 182, 150, P.k); R.rect(165, 146, 181, 149, P.viga); R.rect(165, 146, 181, 146, P.vigaL);
    for (const [ix, tin] of [[168, P.tinta], [177, P.tintaR]]) { for (let j = 0; j < 9; j++) { const w = j < 2 ? 2 : 1; R.rect(ix - w + Math.round(j * 0.2), 146 - j, ix + w + Math.round(j * 0.2), 146 - j, j < 2 ? P.cuerno : (j % 3 ? P.cuerno : P.cuernoL)); } R.rect(ix, 137, ix + 3, 138, P.k); R.rect(ix + 1, 137, ix + 2, 137, tin); }
    R.rect(185, 144, 193, 150, P.k); R.rect(186, 145, 192, 149, P.tierra); R.rect(186, 145, 192, 145, P.tierraL); for (const [dx, dy] of [[0, -10], [3, -12], [5, -9]]) R.linea(188 + (dx >> 1), 144, 188 + dx, 144 + dy, P.paja);
    R.rect(196, 147, 230, 150, P.k); R.rect(197, 147, 229, 149, P.marco); R.rect(197, 147, 229, 147, P.marcoL);
    R.rect(200, 141, 208, 146, P.k); R.rect(201, 142, 207, 146, P.granitoS); R.rect(201, 142, 207, 142, P.granitoL); R.linea(206, 136, 203, 143, P.granitoD); R.disco(214, 145, 2, P.tintaR); R.pset(213, 144, hex('#e05a40')); R.rect(220, 144, 224, 146, P.k); R.pset(221, 144, hex('#3a3a3a')); R.rect(226, 145, 228, 146, hex('#e8e0d0'));
    // la olla de la gotera y el incensario
    R.rect(240, 140, 252, 151, P.k); R.rect(241, 141, 251, 150, P.tierra); R.rect(241, 141, 251, 142, P.tierraD); R.rect(242, 141, 250, 141, hex('#6a8098')); R.rect(248, 143, 251, 150, P.tierraS);
    R.rect(266, 144, 274, 150, P.k); R.rect(267, 145, 273, 149, P.bronce); R.rect(267, 145, 273, 145, P.bronceL); R.rect(269, 150, 271, 151, P.bronceS);
    // la estera del gato
    R.rect(278, 160, 310, 166, P.esteraS); for (let x = 278; x <= 310; x += 2) R.rect(x, 161, x, 165, P.estera);
    // recortes de piel por el suelo, paja suelta y el cántaro del agua
    for (let k = 0; k < 7; k++) { const x = 40 + Math.round(h(k, 1, 225) * 60), y = 150 + Math.round(h(k, 2, 225) * 10); R.poligono([[x, y], [x + 4, y - 1], [x + 5, y + 2], [x + 1, y + 3]], k % 2 ? P.piel : P.pielS); R.pset(x + 1, y + 3, P.pielD); }
    for (let k = 0; k < 40; k++) { const x = Math.round(h(k, 3, 226) * 318), y = 142 + Math.round(h(k, 4, 226) * 36); R.linea(x, y, x + 2 + (k % 3), y - (k % 2), k % 2 ? P.estera : P.esteraS); }
    d_eTinaja(R, 258, 178);
  });
  // ── la vida: la lluvia por la ventana, el agua que chorrea del dintel, el candil, la gotera, el humo y el gato
  const dentro = (x, y) => x >= W0 && x <= W1 && y >= V0 && y <= V1;
  d_eLluvia(R, t, W0, V0, W1, V1, 1.1, P.lluvia, P.lluviaS, dentro);
  for (let k = 0; k < 4; k++) { const x = W0 + 4 + k * 11, u = (t * 1.6 + k * 0.37) % 1, y = Math.round(V1 + 6 + u * 40); if (u < 0.6) R.pset(x, y, P.lluvia); }
  const f = d_eLlama(R, 123, 94, t); d_eResplandor(R, 123, 92, 30, hex('#ffcc80'), f * 0.6);
  { const u = (t * 0.7) % 1, y = Math.round(10 + u * u * 132); if (u < 0.96) { R.pset(246, y, hex('#b8d0e4')); R.pset(246, y - 1, hex('#8aa4bc')); } else { R.pset(244, 140, hex('#b8d0e4')); R.pset(248, 140, hex('#b8d0e4')); } }
  d_eHumo(R, 270, 142, t, 8, hex('#b8b0a8'), hex('#8a8078'), 40);
  { const gx = 284, gy = 160, c = hex('#c8823a'), cs = hex('#8a5424'), resp = Math.sin(t * 2) > 0.6 ? 1 : 0;   // el gato que duerme
    R.rect(gx, gy - 5 - resp, gx + 12, gy - 1, P.k); R.rect(gx + 1, gy - 4 - resp, gx + 11, gy - 1, c); for (let x = gx + 2; x < gx + 11; x += 3) R.pset(x, gy - 4 - resp, cs);
    R.rect(gx + 11, gy - 6, gx + 16, gy - 1, P.k); R.rect(gx + 12, gy - 5, gx + 15, gy - 1, c); R.pset(gx + 12, gy - 7, P.k); R.pset(gx + 15, gy - 7, P.k); R.pset(gx + 13, gy - 3, P.k); R.pset(gx + 14, gy - 3, P.k);
    const cola = Math.sin(t * 1.4); R.linea(gx, gy - 2, gx - 4, gy - 2 - Math.round(cola * 2), c); R.pset(gx - 5, gy - 2 - Math.round(cola * 3), cs); }
  return { suelo: 150, rodillas: [141, 157], tinteros: [[169, 137], [178, 137]], ventana: [W0, V0, W1, V1] };
}
function d_eIglesia(R, t, o) {
  const P = d_eP, hor = 104, cx = 222;
  const F = d_eFijo(R, 'iglesia', (marca) => {
    d_eCieloFijo(R, hor, ['#2c6ac8', '#3a80d8', '#529ae2', '#76b2ea', '#9cc8ee', '#c4dcec'].map(hex));
    for (let j = -20; j <= 20; j++) for (let i = -20; i <= 20; i++) { const d = Math.hypot(i, j); if (d > 7 && d < 20 && d_eUmbral(52 + i, 40 + j) < ((20 - d) / 13) ** 2) R.pset(52 + i, 40 + j, d_eMez(R.pget(52 + i, 40 + j), hex('#fff8dc'), 0.45)); }
    R.disco(52, 40, 7, hex('#fff0b0')); R.disco(52, 40, 6, hex('#ffe070')); R.disco(50, 38, 2, hex('#fffcec'));
    d_eCirros(R, hor, hex('#a8c8ea'), hex('#d8e8f6'), 230);
    marca();
    // los montes escarpados en la bruma (dos términos)
    for (const [y0, amp, c, cs, sem] of [[74, 18, '#8a9cc0', '#7486ae', 1], [88, 12, '#6e8a8a', '#5a7474', 2]]) for (let x = 0; x < 320; x++) {
      const yc = Math.round(y0 - amp * (0.5 + 0.3 * Math.sin(x * 0.023 + sem) + 0.2 * Math.abs(Math.sin(x * 0.07 + sem * 2)))); for (let y = yc; y < 108; y++) { const p = (y - yc) / 22; R.pset(x, y, y === yc ? hex('#a8b8d0') : d_eUmbral(x, y) < p * 0.6 ? hex('#b8c8d4') : (Math.sin(x * 0.07 + sem * 2) > 0.3 ? hex(cs) : hex(c))); } }
    // las lomas cultivadas (tercer término): bancales en franjas de teff, cebada y tierra arada con sus lindes de seto,
    // la bruma arriba; chozas redondas (tukul) de barro con techo cónico y una iglesita lejana en la cresta
    const CAMPO = ['#8aa458', '#b4a862', '#7a9a4e', '#9a7a52', '#a2b06a', '#c0a66a'].map(hex), BR = hex('#b8c8d4');
    for (let x = 0; x < 320; x++) { const yc = d_eLomaY(x), off = Math.round(Math.sin(x * 0.04) * 2) + ((x >> 5) & 1);
      for (let y = yc; y < 110; y++) { const fr = Math.floor((y - yc + off) / 3), seg = Math.floor((x + fr * 17) / 26); let c = CAMPO[Math.floor(h(seg, fr, 260) * 6)];
        if ((y - yc + off) % 3 === 0 && h(x, y, 261) < 0.75) c = d_eMez(c, hex('#4e6a3a'), 0.45);
        else if (c === CAMPO[3] && (x + y) % 3 === 0) c = d_eMez(c, hex('#6a5038'), 0.4);
        if (h(x >> 1, y, 262) < 0.05) c = hex('#4e6a3a');
        c = d_eMez(c, BR, Math.max(0, 0.3 * (1 - (y - yc) / 10))); if (y === yc) c = d_eMez(c, hex('#d0dce4'), 0.5); R.pset(x, y, c); } }
    for (const x of [44, 58, 70, 96, 140, 152, 160]) { const y = d_eLomaY(x) + 7;
      R.rect(x - 2, y - 2, x + 2, y, d_eMez(P.tierra, BR, 0.3)); R.pset(x + 2, y - 1, d_eMez(P.tierraS, BR, 0.3)); R.pset(x, y, d_eMez(P.tierraD, BR, 0.2));
      for (let j = 0; j < 3; j++) R.rect(x - 3 + j, y - 3 - j, x + 3 - j, y - 3 - j, d_eMez(j ? P.paja : P.pajaS, BR, 0.3)); R.pset(x, y - 6, d_eMez(P.pajaD, BR, 0.2)); }
    { const x = 86, y = 82; R.rect(x - 3, y - 3, x + 3, y, d_eMez(P.muroIg, BR, 0.4)); R.pset(x + 2, y - 1, d_eMez(P.muroIgS, BR, 0.4));
      for (let j = 0; j < 4; j++) R.rect(x - 4 + j, y - 4 - j, x + 4 - j, y - 4 - j, d_eMez(P.paja, BR, 0.35)); R.pset(x, y - 8, d_eMez(P.oro, BR, 0.2)); R.pset(x, y - 9, d_eMez(P.oro, BR, 0.2)); R.pset(x - 1, y - 9, d_eMez(P.oro, BR, 0.3)); R.pset(x + 1, y - 9, d_eMez(P.oro, BR, 0.3)); R.pset(x, y - 10, d_eMez(P.oro, BR, 0.2)); }
    // lo que queda a la vista del fondo (y 40–111) se guarda para que la vida lejana (vacas, pastor, humo) solo pinte ahí
    const lejos = new Uint32Array(320 * 72); for (let y = 40; y < 112; y++) for (let x = 0; x < 320; x++) lejos[(y - 40) * 320 + x] = R.pget(x, y);
    // el prado del recinto: más claro y con bruma lejos, matas de hierba de varios verdes, más oscuro y jugoso delante
    for (let y = 104; y < 180; y++) for (let x = 0; x < 320; x++) { if (y < 110 && y >= d_eLomaY(x)) continue;
      const q = h(x, y, 231), mata = h(x >> 3, y >> 2, 247), lej = Math.max(0, (124 - y) / 20); let c = q < 0.1 ? P.verdeS : q > 0.93 ? P.verdeL : y < 120 ? hex('#6a9a48') : P.verde;
      if (y > 112 && y < 124) c = q < 0.4 ? hex('#6a9a48') : P.verde;
      if (mata < 0.22 && d_eUmbral(x, y) < 0.6) c = P.verdeS; else if (mata > 0.8 && d_eUmbral(x, y) < 0.5) c = hex('#78a854');
      if (y > 160 && d_eUmbral(x, y) < (y - 160) / 40) c = d_eMez(c, P.verdeD, 0.35);
      if (lej > 0) c = d_eMez(c, BR, lej * 0.3); R.pset(x, y, c); }
    // las sombras largas de los troncos de los eucaliptos (el sol bajo, arriba a la izquierda)
    for (const [ex, ey] of [[8, 124], [30, 122], [118, 120], [170, 116], [276, 116], [300, 118]]) for (let i = 0; i < 26; i++) { const x = ex + 1 + i, y = ey + 1 + Math.round(i * 0.25);
      for (const dy of [0, 1]) if (d_eUmbral(x, y + dy) < 0.75 - i / 40) R.pset(x, y + dy, d_eMez(R.pget(x, y + dy), P.verdeD, 0.45)); }
    for (let k = 0; k < 260; k++) { const x = Math.round(h(k, 1, 244) * 319), y = 126 + Math.round(h(k, 2, 244) ** 0.8 * 53), l = 1 + Math.round((y - 120) / 18);
      for (let j = 0; j < l; j++) R.pset(x + (k % 2 && j === l - 1 ? 1 : 0), y - j, j === l - 1 ? P.verdeL : P.verdeS); }
    for (let k = 0; k < 18; k++) { const fx = Math.round(h(k, 3, 244) * 300) + 10, fy = 132 + Math.round(h(k, 4, 244) * 44); for (let m = 0; m < 5; m++) { const x = fx + Math.round((h(k, m, 245) - 0.5) * 12), y = fy + Math.round((h(k, m, 246) - 0.5) * 5); R.pset(x, y, P.amarIg); if (y > 150) { R.pset(x + 1, y, P.amarIg); R.pset(x, y - 1, P.amarIg); R.pset(x, y, P.oroS); } } }
    for (let k = 0; k < 8; k++) { const x = Math.round(h(k, 5, 244) * 300) + 10, y = 140 + Math.round(h(k, 6, 244) * 36), r = 1 + (k % 3); R.disco(x, y, r, P.granitoS); R.pset(x - 1, y - r + 1, P.granitoL); }
    // el sendero de piedras hasta la puerta
    for (let y = 130; y < 180; y++) { const a = 138 - (y - 130) * 0.5, b = 150 + (y - 130) * 0.7; for (let x = Math.round(a); x <= Math.round(b); x++) { const fila = Math.floor((y - 130) / 5), junta = (y - 130) % 5 === 0 || (x + fila * 4) % 9 === 0; R.pset(x, y, junta ? P.granitoS : h(x >> 2, fila, 232) < 0.3 ? P.granitoL : P.granito); } }
    // el borde del sendero: tierra pisada y piedras de canto que lo marcan
    for (let y = 131; y < 180; y += 1) { const a = Math.round(138 - (y - 130) * 0.5), b = Math.round(150 + (y - 130) * 0.7);
      for (const [x, d] of [[a - 1, -1], [b + 1, 1]]) { R.pset(x, y, P.tierraS); if (h(x, y, 248) < 0.6) R.pset(x + d, y, d_eMez(P.tierra, P.verde, 0.4)); if (y % 6 === 0) { R.disco(x + d, y, 1, P.granitoD); R.pset(x + d - 1, y - 1, P.granitoL); } } }
    // los eucaliptos: troncos claros que se pelan y copas plateadas, a la izquierda y detrás de la iglesia
    for (const [ex, ey, hgt, w] of [[8, 124, 92, 16], [30, 122, 84, 14], [118, 120, 88, 14], [170, 116, 72, 12], [276, 116, 70, 12], [300, 118, 66, 12]]) {
      const top = ey - hgt; for (let y = top + 10; y <= ey; y++) { const off = Math.round(Math.sin(y * 0.05 + ex) * 1.5); R.rect(ex + off - 1, y, ex + off + 1, y, P.eucalT); R.pset(ex + off + 1, y, P.eucalTS); if (h(ex, y >> 2, 233) < 0.3) R.pset(ex + off, y, P.eucalTS); }
      // la copa: racimos de hojas colgantes alrededor de ramas que suben en diagonal, con huecos de cielo
      for (let k = 0; k < 6; k++) { const by = top + 10 + k * hgt * 0.1, s = k % 2 ? 1 : -1; R.linea(ex, Math.round(by + 6), ex + s * Math.round(w * 0.35), Math.round(by), P.eucalTS); }
      for (let k = 0; k < 150; k++) { const v = h(k, ex, 240), yy = Math.round(top + v * hgt * 0.68), ancho = w * (0.25 + 0.5 * Math.sin(Math.min(1, v * 1.3) * Math.PI)), xx = Math.round(ex + (h(k, ex, 241) - 0.5) * 2 * ancho);
        if (xx < 175 && yy < 26) continue; const c = h(k, ex, 242), l = 2 + Math.round(h(k, ex, 243) * 3);
        for (let j = 0; j < l; j++) { R.pset(xx, yy + j, c < 0.35 ? P.eucalS : P.eucal); R.pset(xx + 1, yy + j, j === 0 ? P.eucalL : P.eucalS); } if (c > 0.7) R.pset(xx - 1, yy, P.eucalL); } }
    // la iglesia redonda: el tambor pintado, la galería de postes, el techo cónico de paja y la cruz
    const rT = 30, rG = 46;
    for (let y = 74; y <= 118; y++) for (let x = cx - rT; x <= cx + rT; x++) { const u = (x - cx) / rT; let c = u < -0.55 ? P.muroIgL : u > 0.55 ? P.muroIgS : P.muroIg; if (y > 108) c = u > 0.4 ? hex('#2a5a90') : P.azulIg; if (y === 108) c = P.rojoIg; if (y === 80) c = P.verdeIg; if (Math.abs(u) > 0.97) c = P.k; R.pset(x, y, c); }
    for (const u of [-0.7, 0, 0.7]) { const wx = Math.round(cx + Math.sin(u) * rT), w = u === 0 ? 5 : 3; if (u === 0) { R.rect(wx - w - 1, 90, wx + w + 1, 118, P.k); R.rect(wx - w, 91, wx + w, 118, P.rojoIg); R.rect(wx - w, 91, wx - w + 1, 118, hex('#d84a4a')); R.rect(wx, 91, wx, 118, P.k); R.rect(wx - w - 1, 89, wx + w + 1, 89, P.amarIg); R.pset(wx - 2, 104, P.amarIg); R.pset(wx + 2, 104, P.amarIg); for (let k = 0; k < 4; k++) R.pset(wx - 3 + k * 2, 95, P.amarIg); }
      else { R.rect(wx - w, 86, wx + w, 96, P.k); R.rect(wx - w + 1, 87, wx + w - 1, 95, P.azulIg); R.rect(wx, 87, wx, 95, P.amarIg); R.rect(wx - w + 1, 91, wx + w - 1, 91, P.amarIg); } }
    for (let y = 74; y <= 118; y++) for (let x = cx - rG; x <= cx + rG; x++) { if (Math.abs(x - cx) <= rT && y > 74) continue; const u = (x - cx) / rG; if (y > 84) { const sombra = d_eMez(P.verdeD, P.k, 0.3); if (Math.abs(u) < 0.98) R.pset(x, y, y > 114 ? P.granitoS : sombra); } }
    for (let k = -4; k <= 4; k++) { const px = Math.round(cx + Math.sin(k * 0.33) * rG * 0.98); if (Math.abs(px - cx) < rT - 2 && Math.abs(k) < 3) continue; R.rect(px - 1, 86, px + 1, 118, P.k); R.pset(px, 86, P.muroIgL); R.rect(px, 87, px, 117, k < 0 ? P.muroIgL : P.muroIgS); }
    R.rect(cx - rG - 2, 118, cx + rG + 2, 121, P.granitoD); R.rect(cx - rG - 2, 118, cx + rG + 2, 118, P.granitoL); R.rect(cx - rG, 119, cx + rG, 120, P.granito);
    for (let y = 76; y <= 86; y++) { const w = rG + 4 - (86 - y) * 1.4; for (let x = Math.round(cx - w); x <= Math.round(cx + w); x++) { const u = (x - cx) / w; R.pset(x, y, y === 86 ? P.pajaD : (y % 3 === 0) ? P.pajaS : u > 0.4 ? P.pajaS : u < -0.5 ? P.pajaL : P.paja); } }
    for (let y = 42; y <= 76; y++) { const w = 3 + (y - 42) * 1.1; for (let x = Math.round(cx - w); x <= Math.round(cx + w); x++) { const u = (x - cx) / w; let c = u > 0.45 ? P.pajaS : u < -0.45 ? P.pajaL : P.paja; if ((y - 42) % 5 === 4) c = P.pajaD; if (h(x, y, 234) < 0.08) c = P.pajaS; if (Math.abs(x - Math.round(cx - w)) < 1 || Math.abs(x - Math.round(cx + w)) < 1) c = P.pajaD; R.pset(x, y, c); } }
    // el tambor pintado: una franja de rombos (tibeb) y paneles de colores entre las ventanas, con la curva en sombra
    for (let y = 98; y <= 102; y++) for (let x = cx - rT + 2; x <= cx + rT - 2; x++) { if (Math.abs(x - cx) <= 6) continue; const d = Math.abs(((x - cx + 60) % 6) - 3) + Math.abs(y - 100);
      R.pset(x, y, y === 98 || y === 102 ? P.k : d <= 1 ? P.amarIg : d === 2 ? P.rojoIg : P.verdeIg); }
    for (let x = cx - rT + 2; x <= cx + rT - 2; x++) { if (Math.abs(x - cx) <= 6) continue; const q = ((x - cx + 60) >> 1) % 3; R.pset(x, 82, q === 0 ? P.rojoIg : q === 1 ? P.azulIg : P.amarIg); R.pset(x, 83, P.muroIgS); }
    for (let y = 81; y <= 107; y++) for (let x = cx - rT + 1; x < cx + rT; x++) { const u = (x - cx) / rT; if (u > 0.3 && d_eUmbral(x, y) < (u - 0.3) * 1.2) R.pset(x, y, d_eMez(R.pget(x, y), P.k, 0.22)); }
    for (let k = 0; k < 40; k++) { const a = -1.3 + k * 0.065; for (let y = 46; y <= 74; y++) { const w = 3 + (y - 42) * 1.1, x = Math.round(cx + Math.sin(a) * w); if (h(k, y >> 1, 249) < 0.5) R.pset(x, y, Math.sin(a) > 0.3 ? P.pajaD : P.pajaS); } }
    for (let k = 0; k < 26; k++) { const x = cx - rG - 3 + Math.round(k * (rG * 2 + 6) / 25), l = 1 + Math.round(h(k, 1, 250) * 2); for (let j = 1; j <= l; j++) R.pset(x, 86 + j, P.pajaD); }
    R.rect(cx - 2, 38, cx + 2, 43, P.oroS); R.rect(cx - 1, 37, cx + 1, 37, P.oro);
    for (const ey of [40, 44]) { R.rect(cx - 2, ey - 1, cx + 2, ey + 1, P.k); R.rect(cx - 1, ey - 1, cx + 1, ey + 1, hex('#f4eee0')); R.pset(cx - 1, ey - 1, P.blanco); R.pset(cx + 1, ey + 1, hex('#c8c0ac')); }
    { const ox = cx, oy = 30, pts = [[0, -5], [0, 5], [-5, 0], [5, 0]]; R.rect(ox - 1, oy - 6, ox + 1, oy + 7, P.k); R.rect(ox - 6, oy - 1, ox + 6, oy + 1, P.k); R.rect(ox, oy - 5, ox, oy + 6, P.oro); R.rect(ox - 5, oy, ox + 5, oy, P.oro);
      for (const [dx, dy] of pts) { R.disco(ox + dx, oy + dy, 1, P.oro); R.pset(ox + dx, oy + dy, P.oroL); } R.disco(ox, oy, 2, P.oro); R.pset(ox, oy, P.oroL); for (let k = 0; k < 5; k++) R.pset(ox - 4 + k * 2, oy + 9, P.oroS); }
    // el muro del recinto con su puerta de arco y la campana de piedra
    // piedras desiguales en tres hiladas con su mortero, la albardilla clara con musgo y la sombra al pie
    const PIE = [P.granito, P.granitoL, P.granitoS, P.piedra, d_eMez(P.granito, P.piedraL, 0.4)];
    for (let y = 120; y <= 130; y++) for (let x = 108; x < 320; x++) { if (x >= 132 && x <= 154 && y > 118) continue;
      if (y === 120) { R.pset(x, y, h(x, 7, 235) < 0.2 ? P.verdeS : P.granitoL); continue; } if (y === 130) { R.pset(x, y, P.granitoD); continue; }
      const fila = Math.floor((y - 121) / 3), yy = (y - 121) % 3, id = Math.floor((x + fila * 4 + Math.floor(h(fila, x >> 3, 262) * 3)) / 7), id0 = Math.floor((x - 1 + fila * 4 + Math.floor(h(fila, (x - 1) >> 3, 262) * 3)) / 7);
      const c = PIE[Math.floor(h(id, fila, 263) * 5)]; R.pset(x, y, id !== id0 ? P.granitoD : yy === 0 ? d_eMez(c, P.blanco, 0.15) : yy === 2 ? d_eMez(c, P.k, 0.2) : c); }
    for (let x = 108; x < 320; x++) { if (h(x, 1, 236) < 0.2) R.pset(x, 119, P.verdeS); if (x < 132 || x > 154) for (const y of [131, 132]) if (d_eUmbral(x, y) < (y === 131 ? 0.7 : 0.35)) R.pset(x, y, d_eMez(R.pget(x, y), P.verdeD, 0.5)); }
    // matas de enebro al pie del muro
    for (const [bx, by, r] of [[166, 128, 5], [176, 130, 4], [298, 128, 5], [312, 129, 6]]) { R.disco(bx, by, r + 1, P.verdeD); R.disco(bx, by, r, P.verdeS); R.disco(bx - 1, by - 1, r - 2, P.verde); for (let k = 0; k < 5; k++) R.pset(bx - r + 2 + Math.round(h(k, bx, 264) * (r * 2 - 3)), by - r + 2 + Math.round(h(k, bx, 265) * (r - 1)), P.verdeL); }
    d_eMuroAks(R, 128, 104, 158, 132, { cada: 7, ent: 5, sem: 237 }); R.rect(155, 104, 158, 132, d_eMez(P.piedra, P.piedraD, 0.45));
    for (let y = 112; y <= 132; y++) { const dy = y - 118; for (let x = 136; x <= 150; x++) { const dx = x - 143; if (dy > 0 || dx * dx + dy * dy * 1.6 <= 49) R.pset(x, y, Math.abs(dx) > 5.5 ? P.piedraD : hex('#3a5a2a')); } }
    for (let j = 0; j < 7; j++) R.rect(126 + j * 2, 103 - j, 160 - j * 2, 103 - j, j % 2 ? P.paja : P.pajaS); R.rect(142, 92, 144, 97, P.oro);
    R.rect(100, 96, 102, 124, P.vigaS); R.rect(112, 96, 114, 124, P.vigaS); R.rect(98, 94, 116, 96, P.viga); R.rect(98, 94, 116, 94, P.vigaL);
    // el pórtico de paja con sus postes, el banco, el arca de libros y los bastones de oración apoyados
    for (let y = 108; y <= 150; y++) for (let x = 22; x <= 104; x++) { if (d_eUmbral(x, y) < 0.35) R.pset(x, y, d_eMez(R.pget(x, y), P.k, 0.25)); }
    R.rect(28, 134, 70, 136, P.marcoS); R.rect(28, 134, 70, 134, P.marcoL); for (const lx of [30, 68]) R.rect(lx, 137, lx + 1, 142, P.marcoS);
    R.rect(76, 128, 98, 142, P.k); R.rect(77, 129, 97, 141, P.tapa); R.rect(77, 129, 97, 130, P.tapaL); R.rect(86, 133, 88, 136, P.oro); for (let x = 79; x < 97; x += 5) R.pset(x, 138, P.tapaS);
    for (let j = 0; j < 18; j++) { const y = 90 + j, a = 18 - j * 0.3 + (j > 14 ? 4 : 0), b = 108 + j * 0.3 - (j > 14 ? 4 : 0); for (let x = Math.round(a); x <= Math.round(b); x++) R.pset(x, y, j === 17 ? P.pajaD : (x + (j >> 1)) % 4 === 0 ? P.pajaS : j < 3 ? P.pajaL : P.paja); }
    for (let x = 18; x <= 108; x++) if (x % 3) { R.pset(x, 108, P.pajaS); if (x % 2) R.pset(x, 109, P.pajaD); }
    for (let x = 19; x <= 107; x += 2) { const l = 1 + Math.round(h(x, 2, 251) * 3); for (let j = 0; j < l; j++) R.pset(x, 110 + j, j === l - 1 ? P.pajaS : P.pajaD); }
    for (let x = 30; x <= 96; x += 22) { R.rect(x, 104, x + 1, 108, P.vigaS); }
    for (const px of [24, 102]) { R.rect(px - 1, 108, px + 1, 150, P.k); R.rect(px, 108, px, 150, P.marco); R.pset(px - 1, 150, P.marcoS); }
    for (const [bx, k] of [[106, 0], [109, 1]]) { R.linea(bx, 150, bx - 3 + k, 118, P.marcoS); R.rect(bx - 6 + k, 116, bx + k, 117, P.oroS); R.pset(bx - 6 + k, 115, P.oro); R.pset(bx + k, 115, P.oro); }
    const M = new Uint8Array(320 * 72); for (let y = 40; y < 112; y++) for (let x = 0; x < 320; x++) M[(y - 40) * 320 + x] = R.pget(x, y) === lejos[(y - 40) * 320 + x] ? 1 : 0;
    d_eIgLejos.set(R, M);
  });
  const ML = d_eIgLejos.get(R), lj = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (y >= 40 && y < 112 && x >= 0 && x < 320 && ML[(y - 40) * 320 + x]) R.pset(x, y, c); };
  // ── la vida
  d_eNubes(R, F.cielo, t, hor, [hex('#a6c4e4'), hex('#dceaf6'), hex('#ffffff')], 5, 40);
  for (let k = 0; k < 4; k++) d_eAve(R, ((t * 18 + k * 60) % 380) - 30, 50 + (k % 2) * 8 + Math.sin(t * 1.5 + k) * 3, t, hex('#2a2436'), k);
  d_eMilano(R, 110, 54, 20, 5, t, 0.5, hex('#3a2c26'));
  // en las lomas: el humo de dos chozas, un pastor con sus vacas que pacen y avanzan despacio, y dos mujeres con
  // cántaros por la linde (solo donde se ve el fondo)
  for (const x0 of [70, 152]) for (let k = 0; k < 7; k++) { const u = ((t * 0.25 + k / 7) % 1), y = d_eLomaY(x0) + 1 - u * 22, x = x0 + Math.sin(u * 5 + k + t * 0.6) * 2 + u * 6;
    lj(x, y, d_eMez(hex('#e8eaee'), hex('#a8b4c4'), u)); if (u < 0.6) lj(x + 1, y, hex('#dfe2e8')); }
  for (let k = 0; k < 4; k++) { const x = 48 + ((t * 0.8 + k * 7) % 60) + (k % 2) * 2, y = d_eLomaY(x) + 9 + (k % 2), pace = Math.sin(t * 1.3 + k) > 0.4 ? 1 : 0, c = [hex('#3a2a22'), hex('#e8e0d0'), hex('#8a5a3a'), hex('#2a2224')][k];
    for (let i = 0; i < 4; i++) lj(x + i, y - 2, c); for (let i = 0; i < 4; i++) lj(x + i, y - 1, c); lj(x + 4, y - 2 + pace, c); lj(x, y, c); lj(x + 3, y, c); }
  { const x = 46 + ((t * 0.8) % 60) - 6, y = d_eLomaY(46) + 9; lj(x, y - 4, P.pelo); lj(x, y - 3, P.shamma); lj(x, y - 2, P.shamma); lj(x, y - 1, P.shamma); lj(x, y, P.pelo); lj(x + 1, y - 5, P.viga); lj(x + 1, y - 4, P.viga); }
  for (let k = 0; k < 2; k++) { const x = 176 - ((t * 2.2 + k * 9) % 140), y = d_eLomaY(x) + 4 + k, p = Math.floor(t * 4 + k) % 2;
    lj(x, y - 5, hex('#c8603a')); lj(x, y - 4, P.pelo); lj(x, y - 3, P.shamma); lj(x, y - 2, P.shamma); lj(x + (p ? 1 : -1), y - 1, P.shammaS); lj(x - (p ? 1 : 0), y, P.pelo); }
  // la bandera en su mástil junto a la puerta, al viento
  { const bx = 164; R.rect(bx, 90, bx, 120, P.granitoD); R.pset(bx, 89, P.oro);
    for (let i = 1; i <= 13; i++) { const dy = Math.round(Math.sin(t * 5 - i * 0.5) * (i / 7)); for (let j = 0; j < 7; j++) { const c = j < 2 ? P.verdeIg : j < 4 ? P.amarIg : j < 5 && i > 4 && i < 9 ? P.azulIg : j < 5 ? P.amarIg : P.rojoIg; R.pset(bx + i, 91 + j + dy, Math.sin(t * 5 - i * 0.5) > 0.6 ? d_eMez(c, P.blanco, 0.2) : c); } } }
  // el incienso que sale por la puerta de la iglesia
  for (let k = 0; k < 6; k++) { const u = ((t * 0.3 + k / 6) % 1), x = Math.round(cx + 6 + Math.sin(u * 6 + k) * 3 + u * 10), y = Math.round(100 - u * 30); if (u > 0.1) R.pset(x, y, d_eMez(hex('#f0eee8'), hex('#c0c4cc'), u)); }
  // dos palomas en la albardilla del muro, que picotean y saltan
  for (let k = 0; k < 2; k++) { const x = 250 + k * 22 + Math.round(((t * 0.7 + k) % 4) < 0.3 ? Math.sin(t * 9) * 2 : 0), pica = Math.sin(t * 3 + k * 2) > 0.6 ? 1 : 0, y = 119;
    R.rect(x - 2, y - 2, x + 1, y - 1, hex('#8a8c98')); R.pset(x + 2, y - 3 + pica, hex('#6a6c78')); R.pset(x + 3, y - 3 + pica, P.k); R.pset(x - 3, y - 2, hex('#5a5c66')); R.pset(x - 1, y - 2, hex('#b8bac4')); R.pset(x, y, P.cojinL); }
  // la procesión que rodea la iglesia (aparece por un lado y se esconde por el otro), con sus sombrillas de flecos
  for (let k = 0; k < 3; k++) { const a = ((t * 0.18 + k * 0.12) % 1) * Math.PI * 2, s = Math.sin(a); if (Math.cos(a) < 0.1) continue; const x = cx + Math.round(s * 50), y = 119;
    d_eFig(R, x, y, t, { anda: k, dir: 1, carga: k === 1 ? null : 'paraguas', cc: k === 0 ? hex('#c8283a') : hex('#e8b830'), ropa: k === 1 ? hex('#f0e0a0') : P.shamma, alto: 10 }); }
  // niños con shammas que cruzan el prado y la campana de piedra que suena
  for (let k = 0; k < 3; k++) { const d = k % 2 ? -1 : 1, x = d > 0 ? ((t * (6 + k) + k * 60) % 220) + 110 : 330 - ((t * (5 + k) + k * 40) % 220); if (x < 108 || (x > 160 && x < 270)) continue; d_eFig(R, x, 140, t, { dir: d, anda: k, alto: 7 }); }
  { const g = Math.floor(t * 0.5) % 3 === 0, sw = g ? Math.round(Math.sin(t * 12)) : 0; R.linea(107, 97, 107 + sw, 104, P.k); R.rect(103 + sw, 104, 111 + sw, 106, P.granitoS); R.rect(103 + sw, 104, 111 + sw, 104, P.granitoL); if (g) { R.pset(100, 100, P.oroL); R.pset(114, 100, P.oroL); R.pset(98, 104, P.oroL); R.pset(116, 104, P.oroL); } }
  // las hojas de los eucaliptos que brillan con el viento
  for (let k = 0; k < 24; k++) { const x = [8, 30, 118, 170, 276, 300][k % 6] + Math.round((h(k, 1, 238) - 0.5) * 12), y = [40, 46, 42, 52, 54, 60][k % 6] + Math.round(h(k, 2, 238) * 40); if (Math.sin(t * 3 + k * 1.3) > 0.5 && !(x < 175 && y < 24)) R.pset(x, y, P.eucalL); }
  const ret = { suelo: 150, portico: [62, 150], cruz: [cx, 30] };
  if (o.camaras) {
    // el equipo: la mesa plegable, el atril con el libro abierto, el soporte con la cámara, el portátil y la caja de luz
    R.rect(222, 136, 258, 138, P.k); R.rect(223, 136, 257, 137, hex('#c8ccd4')); R.rect(223, 136, 257, 136, hex('#e8ecf0')); R.linea(225, 139, 237, 150, hex('#4a5262')); R.linea(237, 139, 225, 150, hex('#4a5262')); R.linea(243, 139, 255, 150, hex('#4a5262')); R.linea(255, 139, 243, 150, hex('#4a5262'));
    R.poligono([[226, 135], [244, 135], [242, 130], [228, 130]], P.k); R.rect(229, 131, 234, 134, P.perg); R.rect(236, 131, 241, 134, P.pergL); R.rect(235, 131, 235, 134, P.pergS); R.pset(230, 132, P.tintaR); R.pset(237, 133, P.tinta);
    R.rect(244, 100, 245, 135, hex('#2a2e36')); R.rect(236, 108, 246, 109, hex('#2a2e36')); R.rect(234, 110, 242, 116, P.k); R.rect(235, 111, 241, 115, hex('#3a3e48')); R.rect(236, 116, 239, 118, P.k); R.pset(240, 112, hex('#e83a3a'));
    R.rect(248, 130, 258, 135, P.k); R.rect(249, 131, 257, 134, hex(['#4a8ac8', '#3a7ab8', '#5a9ad8'][Math.floor(t * 2) % 3])); R.rect(247, 135, 259, 135, hex('#8a8e98'));
    for (let k = 0; k < 3; k++) { const px = 250 + k * 2; if (Math.floor(t * 3 + k) % 4) R.pset(px, 132, hex('#d8e8f8')); }
    R.linea(270, 150, 274, 118, hex('#2a2e36')); R.linea(278, 150, 274, 118, hex('#2a2e36')); R.linea(274, 150, 274, 118, hex('#2a2e36')); R.rect(266, 106, 282, 120, P.k); R.rect(267, 107, 281, 119, hex('#f0f2f6')); R.rect(267, 107, 268, 119, hex('#c8ccd4'));
    const fl = (t % 2.2) < 0.12; if (fl) { R.rect(232, 118, 242, 120, P.blanco); d_eResplandor(R, 236, 126, 16, P.blanco, 0.9); }
    ret.mesa = [240, 136]; ret.camara = [238, 113];
  }
  if (o.fotos != null && o.fotos > 0) {
    // las fotos: rectangulitos de luz que salen de la mesa y suben al cielo, cada una a su sitio
    const n = 12; for (let k = 0; k < n; k++) { const u = Math.max(0, Math.min(1, o.fotos * 1.6 - k / n * 0.6)); if (u <= 0) continue;
      const tx = 40 + h(k, 1, 239) * 220, ty = 24 + h(k, 2, 239) * 46, x = Math.round(240 + (tx - 240) * u), y = Math.round(128 + (ty - 128) * u - Math.sin(u * Math.PI) * 20), b = Math.sin(t * 6 + k) > 0;
      R.rect(x - 3, y - 2, x + 3, y + 2, P.k); R.rect(x - 2, y - 1, x + 2, y + 1, b ? P.pergL : P.perg); R.pset(x - 1, y, P.tintaR); R.pset(x + 1, y, P.tinta); if (u < 1) R.pset(x - Math.round((tx - 240) * 0.02), y + 3, P.oroL); }
  }
  return ret;
}
// el renglón k (0–17) de la primera columna del códice de cerca: [x, y] del principio del renglón (base)
function d_eRenglon(k) { return [76, 50 + k * 5]; }

function d_ePagina(R, t, o) {
  const P = d_eP, dos = o.pagina === 2;
  d_eFijo(R, dos ? 'pagina2' : 'pagina', () => {
    // la alfombra tejida: rombos y franjas
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const dx = Math.abs(((x + 12) % 24) - 12), dy = Math.abs(((y + 12) % 24) - 12), d = dx + dy; let c = d < 3 ? P.alfomL : d < 5 ? P.alfomS : d === 8 ? P.alfomA : d > 10 ? P.alfomS : P.alfom;
      if (y % 24 === 0) c = P.alfomS; if (h(x, y, 250) < 0.05) c = d_eMez(c, P.k, 0.2); if ((x + y) % 2 && d > 5 && d < 8) c = d_eMez(c, P.alfomS, 0.3); R.pset(x, y, c); }
    d_eCalma(R, 0.6);
    // el cojín rojo con bordado y borlas
    for (let y = 132; y <= 166; y++) for (let x = 46; x <= 274; x++) { const e = Math.max(Math.abs(x - 160) / 114, Math.abs(y - 149) / 17); if (e > 1) continue; let c = e > 0.95 ? P.k : y > 158 ? P.cojinS : y < 138 ? P.cojinL : P.cojin; if (e > 0.82 && e < 0.88) c = P.oro; R.pset(x, y, c); }
    for (const [bx, by] of [[48, 150], [272, 150]]) { R.rect(bx - 2, by, bx + 2, by + 3, P.oroS); for (let i = -2; i <= 2; i++) R.linea(bx + i, by + 4, bx + i * 2, by + 12, P.oro); }
    // las tapas de madera forradas de cuero, y el canto de las hojas
    R.rect(56, 28, 264, 154, P.k); R.rect(57, 29, 263, 153, P.tapa); for (let x = 57; x <= 263; x += 2) { R.pset(x, 30, P.tapaL); R.pset(x, 152, P.tapaS); } for (let y = 32; y < 152; y += 6) { R.pset(58, y, P.tapaL); R.pset(262, y, P.tapaS); }
    for (let k = 0; k < 4; k++) { R.rect(60 + k, 146 + k, 158, 146 + k, k % 2 ? P.pergS : P.perg); R.rect(162, 146 + k, 260 - k, 146 + k, k % 2 ? P.pergS : P.perg); }
    // las dos páginas: pergamino con manchas, el pliegue en sombra y el cosido
    for (let y = 32; y <= 145; y++) for (let x = 62; x <= 258; x++) { const q = h(x >> 1, y >> 1, 251); let c = q < 0.06 ? P.pergS : q > 0.96 ? P.pergL : P.perg; const dc = Math.abs(x - 160);
      if (dc < 8 && d_eUmbral(x, y) < (8 - dc) / 9) c = P.pergS; if (dc < 2) c = d_eMez(P.pergS, P.k, 0.25); if (x < 66 || x > 254) c = d_eMez(c, P.pergS, 0.5); if (y < 35) c = d_eMez(c, P.pergS, 0.3);
      if (h(x >> 3, y >> 3, 252) < 0.04) c = d_eMez(c, P.pielD, 0.25); R.pset(x, y, c); }
    for (let y = 40; y < 140; y += 12) { R.pset(160, y, P.tintaR); R.pset(160, y + 1, P.tintaR); }
    for (const [x, y] of [[96, 120], [204, 40], [226, 136]]) R.pset(x, y, P.pielD);   // agujeritos del pergamino
    // la página izquierda: dos columnas de renglones (los rojos, las rúbricas), con su pautado
    for (const cx of [72, 116]) for (let k = 0; k < 18; k++) { const y = 50 + k * 5; R.rect(cx, y + 1, cx + 38, y + 1, d_eMez(P.perg, P.pergS, 0.4));
      const rojo = k < 2 || k === 9 || (k === 15 && cx > 100); d_eTrazos(R, cx, cx + 38, y, rojo ? P.tintaR : P.tinta, 260 + k * 3 + cx, true); }
    R.rect(72, 36, 154, 42, P.k); for (let x = 73; x < 154; x++) { R.pset(x, 37, (x >> 1) % 2 ? P.rojoIg : P.amarIg); R.pset(x, 39, P.verdeIg); R.pset(x, 41, (x >> 1) % 2 ? P.amarIg : P.rojoIg); R.pset(x, 38, P.pergL); R.pset(x, 40, P.pergL); }
    if (dos) {
      // o.pagina 2: la página derecha también de texto: la banda de lacería y dos columnas de renglones (con rúbricas)
      R.rect(168, 36, 250, 42, P.k); for (let x = 169; x < 250; x++) { R.pset(x, 37, (x >> 1) % 2 ? P.verdeIg : P.amarIg); R.pset(x, 39, P.rojoIg); R.pset(x, 41, (x >> 1) % 2 ? P.amarIg : P.verdeIg); R.pset(x, 38, P.pergL); R.pset(x, 40, P.pergL); }
      for (const cx of [168, 212]) for (let k = 0; k < 18; k++) { const y = 50 + k * 5; R.rect(cx, y + 1, cx + 38, y + 1, d_eMez(P.perg, P.pergS, 0.4));
        const rojo = k === 0 || k === 6 || (k === 12 && cx < 200); d_eTrazos(R, cx, cx + 38, y, rojo ? P.tintaR : P.tinta, 410 + k * 5 + cx, true, k === 17 && cx > 200 ? 0.55 : 1); }
      // la cruz pintada al margen y el signo de párrafo en rojo
      for (const [dx, dy] of [[0, -3], [0, 3], [-3, 0], [3, 0], [0, 0]]) { R.disco(255 + dx, 92 + dy, 1, dx || dy ? P.tintaR : P.amarIg); }
      for (const [x, y] of [[164, 80], [164, 110]]) { R.pset(x, y, P.tintaR); R.pset(x + 1, y + 1, P.tintaR); R.pset(x, y + 2, P.tintaR); }
    } else {
    // la página derecha: la miniatura de un ángel con su orla de cinta
    const [m0, n0, m1, n1] = [170, 38, 250, 138];
    for (let y = n0; y <= n1; y++) for (let x = m0; x <= m1; x++) { const borde = x < m0 + 4 || x > m1 - 4 || y < n0 + 4 || y > n1 - 4; let c;
      if (borde) { const s = ((x + y) >> 1) % 4; c = (x === m0 || x === m1 || y === n0 || y === n1 || x === m0 + 4 || x === m1 - 4 || y === n0 + 4 || y === n1 - 4) ? P.k : s === 0 ? P.rojoIg : s === 1 ? P.amarIg : s === 2 ? P.verdeIg : P.azulIg; }
      else c = y < 92 ? P.amarIg : d_eMez(P.amarIg, P.rojoIg, 0.15); R.pset(x, y, c); }
    // el fondo de la miniatura: rosetas rojas y verdes de cuatro puntos y una franja de estrellas abajo
    for (const [x, y] of [[180, 48], [240, 48], [178, 100], [242, 100], [184, 122], [236, 122]]) { R.pset(x, y, P.rojoIg); R.pset(x - 1, y, P.verdeIg); R.pset(x + 1, y, P.verdeIg); R.pset(x, y - 1, P.verdeIg); R.pset(x, y + 1, P.verdeIg); }
    const ax = 210;
    // las alas (verde por fuera, azul por dentro, plumas en filas con su contorno)
    for (const s of [-1, 1]) { R.poligono([[ax + s * 6, 66], [ax + s * 34, 50], [ax + s * 36, 58], [ax + s * 30, 92], [ax + s * 20, 116], [ax + s * 8, 98]], P.k);
      R.poligono([[ax + s * 7, 67], [ax + s * 33, 52], [ax + s * 34, 58], [ax + s * 28, 91], [ax + s * 19, 113], [ax + s * 9, 97]], P.verdeIg);
      R.poligono([[ax + s * 8, 70], [ax + s * 24, 62], [ax + s * 22, 88], [ax + s * 12, 96]], P.azulIg);
      for (let k = 0; k < 6; k++) { const yy = 60 + k * 9; R.linea(ax + s * 10, yy + 8, ax + s * (30 - k * 2), yy, P.k); } }
    // el manto rojo con sus pliegues y la orla amarilla
    R.poligono([[ax - 10, 76], [ax + 10, 76], [ax + 16, 128], [ax - 16, 128]], P.k); R.poligono([[ax - 9, 77], [ax + 9, 77], [ax + 15, 127], [ax - 15, 127]], P.rojoIg);
    for (const dx of [-6, 0, 6]) R.linea(ax + dx, 84, ax + dx * 1.8, 126, P.k); R.rect(ax - 15, 124, ax + 15, 126, P.amarIg); R.rect(ax - 15, 127, ax + 15, 127, P.k);
    R.rect(ax - 10, 76, ax + 10, 78, P.amarIg); for (let k = -8; k <= 8; k += 4) R.pset(ax + k, 77, P.verdeIg);
    R.rect(ax - 8, 128, ax - 4, 131, P.k); R.rect(ax + 4, 128, ax + 8, 131, P.k); R.rect(ax - 7, 129, ax - 5, 130, P.oroS); R.rect(ax + 5, 129, ax + 7, 130, P.oroS);
    // la cabeza es SOLO LUZ (el canon: ángeles sin cara): la aureola roja y, dentro, un disco de luz blanca y oro con
    // rayos cortos, sin ojos ni boca
    R.disco(ax, 62, 13, P.k); R.disco(ax, 62, 12, P.amarIg); for (let a = 0; a < Math.PI * 2; a += 0.3) R.pset(Math.round(ax + Math.cos(a) * 10), Math.round(62 + Math.sin(a) * 10), P.rojoIg);
    for (let j = -8; j <= 8; j++) for (let i = -8; i <= 8; i++) { const d = Math.hypot(i, j); if (d > 8.5) continue; R.pset(ax + i, 63 + j, d < 3 ? P.blanco : d < 5.5 ? P.oroL : d_eUmbral(ax + i, 63 + j) < (8.5 - d) / 3.5 ? P.oroL : P.amarIg); }
    for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + 0.39; R.pset(Math.round(ax + Math.cos(a) * 7), Math.round(63 + Math.sin(a) * 7), P.blanco); }
    // la cruz que sostiene, con las manos también de luz
    R.rect(ax - 2, 92, ax + 2, 95, P.oroL); R.rect(ax - 1, 84, ax + 1, 106, P.k); R.rect(ax, 85, ax, 105, P.oro); R.rect(ax - 4, 88, ax + 4, 90, P.k); R.rect(ax - 3, 89, ax + 3, 89, P.oro); R.pset(ax, 84, P.oroL);
    }
    // la vela en su palmatoria y la cruz de mano
    R.rect(20, 116, 34, 120, P.k); R.rect(21, 116, 33, 119, P.bronce); R.rect(21, 116, 33, 116, P.bronceL); R.rect(24, 72, 30, 116, P.k); R.rect(25, 73, 29, 115, hex('#f0e6c8')); R.rect(25, 73, 25, 115, P.blanco); R.rect(29, 73, 29, 115, hex('#c8bc9a'));
    R.rect(28, 74, 30, 86, hex('#f0e6c8')); R.rect(30, 80, 30, 90, hex('#e0d4b0'));
    { // la cruz de mano: la cabeza calada (una cruz con los brazos acabados en bolitas, dentro de un rombo de celosía) y el mango
      const qx = 292, qy = 118, celda = (i, j) => { const a = Math.abs(i), b = Math.abs(j); return (a <= 1 && b <= 9) || (b <= 1 && a <= 9) || (a + b === 9) || (a + b === 6 && (a === b)) ; };
      for (let j = -11; j <= 11; j++) for (let i = -11; i <= 11; i++) { if (celda(i, j)) { R.pset(qx + i + 1, qy + j + 1, P.k); } }
      for (let j = -11; j <= 11; j++) for (let i = -11; i <= 11; i++) if (celda(i, j)) R.pset(qx + i, qy + j, (i + j) % 3 === 0 ? P.oroL : (i > 0 ? P.oroS : P.oro));
      for (const [dx, dy] of [[0, -10], [0, 10], [-10, 0], [10, 0]]) { R.disco(qx + dx, qy + dy, 2, P.k); R.disco(qx + dx, qy + dy, 1, P.oro); R.pset(qx + dx - 1, qy + dy - 1, P.oroL); }
      R.rect(qx - 2, qy + 12, qx + 2, qy + 14, P.k); R.rect(qx - 1, qy + 12, qx + 1, qy + 13, P.oro); R.rect(qx - 2, qy + 15, qx + 2, qy + 34, P.k); R.rect(qx - 1, qy + 15, qx + 1, qy + 33, P.viga); R.rect(qx - 1, qy + 15, qx - 1, qy + 33, P.vigaL);
      for (let y = qy + 18; y < qy + 33; y += 4) R.rect(qx - 1, y, qx + 1, y, P.oroS); }
  });
  // ── la vida: la llama de la vela y su luz, la esquina de la hoja que se levanta, motas y el destello de la cámara
  const f = d_eLlama(R, 27, 72, t, 1.4); d_eResplandor(R, 27, 66, 34, hex('#ffd890'), f * 0.6);
  { const lev = Math.max(0, Math.sin(t * 0.8)) * 4; if (lev > 0.5) { const l = Math.round(lev); R.poligono([[258 - 10, 145], [258, 145 - 10], [258 - l, 145 - l]], P.pergS); R.linea(258 - 10, 145, 258 - l, 145 - l, P.k); R.linea(258 - l, 145 - l, 258, 135, P.k); } }
  for (let k = 0; k < 10; k++) { const x = Math.round(70 + h(k, 1, 253) * 180 + Math.sin(t * 0.5 + k) * 6), y = Math.round(((h(k, 2, 253) * 140 - t * (2 + k % 3)) % 140 + 140) % 140 + 20); if (Math.sin(t * 2 + k) > 0) R.pset(x, y, P.pergL); }
  if (o.flash && (t % 2.4) < 0.1) for (let y = 0; y < 180; y += 1) for (let x = 0; x < 320; x++) if (d_eUmbral(x, y) < 0.35) R.pset(x, y, d_eMez(R.pget(x, y), P.blanco, 0.6));
  return { renglon: d_eRenglon, angel: [210, 62], vela: [27, 72] };
}
// los colores propios del grupo E (marga, caliza, mar Muerto, museo, Oxford, el Nilo)
const e_P = pal({
  marga: '#ecdcb4', margaL: '#f8ecd0', margaM: '#d8c49a', margaS: '#b49c74', margaD: '#8a7454',
  roca: '#c89c6a', rocaL: '#e2bc88', rocaS: '#9a7048', rocaD: '#6e4c30',
  moab: '#b8a6c0', moabL: '#cabcd2', moabS: '#9a88a8', bruma: '#dcd4dc',
  mar0: '#86bcc8', mar1: '#5c9cb4', mar2: '#3e80a0', marL: '#b4dce0', sal: '#f4f0e4', salS: '#cfc8b4', salV: '#8ccab8',
  tamar: '#6a7a4a', tamarS: '#4a5634', tamarL: '#8e9c62',
  cab: '#2a2226', cabL: '#4a3e42',
  cueva0: '#140e0a', cueva1: '#22180f', cueva2: '#342518', cueva3: '#4c3824', cueva4: '#6c5236', cueva5: '#927452', cueva6: '#b89a72',
  perg0: '#e8d4a4', perg1: '#c8ac7c', perg2: '#9a7a52', perg3: '#6a4c30', perg4: '#3e2a1a',
  jarra: '#c4a07a', jarraS: '#8e6a4a', jarraL: '#e0c49c',
  sillar: '#dccaa2', sillarL: '#ecdcb8', sillarS: '#c2ae86', junta: '#a8946e',
  losa: '#c8b48e', losaL: '#dccaa6', losaS: '#a8946e',
  roble: '#6a4626', robleL: '#8a6236', robleS: '#4a2e18', robleD: '#30200e',
  secante: '#e4dccb', secanteS: '#c8bea8', cinta: '#b8945a', cintaS: '#8a6a3a',
  hierro: '#3a3a40',
  libRojo: '#8a2e26', libVerde: '#3e5e3a', libAzul: '#2e3e62', libPardo: '#7a4e2a', libVit: '#e0d0a8', libNegro: '#2a2224', libOcre: '#a87a34',
  dorado: '#e8c060', alfR: '#8a2a2a', alfA: '#2a3a6a', alfC: '#d8b070',
  nilo0: '#7aa8b8', nilo1: '#5a8ea4', nilo2: '#467690', niloL: '#b8d8dc', barro: '#7a5a3a', barroS: '#5a4028', barroL: '#9a7650',
  arena: '#dcbc8c', arenaL: '#ecd4a4', arenaS: '#b8966a', arenaD: '#8e7050',
  palma: '#3e6a2e', palmaL: '#6a9a3e', palmaS: '#264a1e', tronco: '#7a5a3a', troncoS: '#54402a',
  vela: '#f4ecd8', velaS: '#cfc2a4', adobe: '#c89c6c', adobeS: '#9a7450',
});

// un fondo fijo: se pinta una vez en un búfer de R.nuevo() y después se copia entero en cada fotograma
const e_capas = new Map();

function e_capa(R, clave, dibuja) {
  let b = e_capas.get(clave);
  if (!b) { b = R.nuevo(); const prev = R.usar(b); dibuja(); R.usar(prev); e_capas.set(clave, b); }
  return b;
}

function e_fijo(R, clave, dibuja) { const b = e_capa(R, clave, dibuja); R.copiar(b); return b; }

// la trama de Bayer 4 × 4 (umbral 0–1 de cada píxel) para los degradados y las luces tramadas
const e_BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

const e_um = (x, y) => (e_BAY[((y & 3) << 2) | (x & 3)] + 0.5) / 16;

// mezcla dos colores (k = 0: el primero; 1: el segundo)
function e_mez(a, b, k) { let r = 0; for (const s of [0, 8, 16]) r |= Math.round(((a >>> s) & 255) * (1 - k) + ((b >>> s) & 255) * k) << s; return (r | 0xff000000) >>> 0; }

// ruido de valor suave (para vetas, estratos y manchas)
function e_vn(x, y, k = 0) {
  const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
  const a = h(xi, yi, k), b = h(xi + 1, yi, k), c = h(xi, yi + 1, k), d = h(xi + 1, yi + 1, k);
  return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
}

// un degradado tramado de arriba abajo entre varios colores, en las filas y0–y1 (para cielos y paredes)
function e_degradado(R, y0, y1, cols, x0 = 0, x1 = 319) {
  const B = R.buf, n = cols.length - 1;
  for (let y = y0; y <= y1; y++) { const u = (y - y0) / Math.max(1, y1 - y0) * n, i = Math.min(n - 1, Math.floor(u)), f = u - i, row = y * 320;
    for (let x = x0; x <= x1; x++) B[row + x] = e_um(x, y) < f ? cols[i + 1] : cols[i]; }
}

// el sol con su halo tramado
function e_sol(R, sx, sy, sr, nucleo, halo, alto = 180) {
  for (let y = sy - sr - 12; y <= sy + sr + 12; y++) for (let x = sx - sr - 12; x <= sx + sr + 12; x++) {
    if (y < 0 || y >= alto) continue; const d = Math.hypot(x - sx, y - sy);
    if (d <= sr) R.pset(x, y, d > sr - 1.2 ? halo : nucleo); else if (d < sr + 12 && e_um(x, y) < ((sr + 12 - d) / 12) ** 2 * 0.8) R.pset(x, y, e_mez(R.pget(x, y), halo, 0.5)); }
}

// una nube de cuatro lóbulos y tres tonos (luz arriba a la izquierda, cuerpo, sombra tramada abajo), solo por encima de
// techo[x] (así no pisa montañas ni acantilados)
function e_nube(R, cx, cy, w, cols, techo) {
  cx = Math.round(cx); cy = Math.round(cy); const r = w * 0.2, [cl, cc, cs] = cols;
  const L = [[-w * 0.3, r * 0.2, r * 0.8], [-w * 0.08, -r * 0.5, r * 1.1], [w * 0.16, -r * 0.2, r * 0.95], [w * 0.36, r * 0.25, r * 0.7]], base = cy + r * 0.7;
  for (let y = Math.floor(cy - r * 1.7); y <= base; y++) for (let x = Math.floor(cx - w * 0.6); x <= cx + w * 0.6; x++) {
    if (x < 0 || x > 319 || y < 0 || y >= techo[x]) continue;
    let dentro = false, luz = false;
    for (const [dx, dy, rr] of L) { const ex = x - cx - dx, ey = y - cy - dy; if (ex * ex + ey * ey <= rr * rr) { dentro = true; if ((ex + rr * 0.3) ** 2 + (ey + rr * 0.45) ** 2 < (rr * 0.6) ** 2) luz = true; } }
    if (!dentro) continue;
    const s = (y - cy) / (r * 0.9);
    R.pset(x, y, s > 0.2 && e_um(x, y) < s ? cs : luz ? cl : cc);
  }
}

// las nubes de un cielo en tres capas: cirros finos y lentos, cúmulos lejanos pequeños, cúmulos cercanos grandes y
// más rápidos (o.v multiplica las velocidades; o.y0, o.y1: la franja donde van)
function e_nubes(R, t, techo, cols, o = {}) {
  const v = o.v ?? 1, y0 = o.y0 ?? 18, y1 = o.y1 ?? 44, k0 = o.k ?? 0;
  for (let k = 0; k < 3; k++) { const w = 40 + Math.round(h(k, 5, 700 + k0) * 40), x0 = ((h(k, 6, 700 + k0) * 440 + t * 0.6 * v) % 480) - 80, y = Math.round(y0 + 2 + k * 5);
    for (let i = 0; i < w; i++) { const x = Math.round(x0 + i); if (x < 0 || x > 319 || y >= techo[x] || h(i >> 2, k, 701 + k0) < 0.25) continue; const e = Math.sin(i / w * Math.PI); R.pset(x, y, e > 0.4 ? cols[1] : cols[2]); if (e > 0.6 && i % 3 && y - 1 < techo[x]) R.pset(x + 2, y - 1, cols[0]); } }
  const capas = [[3, 1.2, 16], [3, 2.6, 26], [2, 4.6, 40]];
  capas.forEach(([n, vel, w0], c) => { for (let k = 0; k < n; k++) {
    const w = w0 + h(k, c, 702 + k0) * w0 * 0.5, x = ((h(k, c, 703 + k0) * 420 + t * vel * v) % (400 + w)) - w * 0.6, y = y0 + (y1 - y0) * (c === 0 ? 0.2 : c === 1 ? 0.55 : 0.95) + h(k, c, 704 + k0) * 6;
    e_nube(R, x, y, w, cols, techo); } });
}

// un pájaro en «v» que bate las alas
function e_ave(R, x, y, t, c, k = 0) {
  x = Math.round(x); y = Math.round(y); const ar = Math.sin(t * 10 + k * 2.3) > 0;
  R.pset(x, y, c); R.pset(x - 1, y - (ar ? 1 : 0), c); R.pset(x + 1, y - (ar ? 1 : 0), c); R.pset(x - 2, y + (ar ? -2 : 1), c); R.pset(x + 2, y + (ar ? -2 : 1), c);
}

// aclara (k > 0) u oscurece (k < 0) un píxel ya pintado
function e_luz(R, x, y, col, k) { const c = R.pget(x, y); if (c) R.pset(x, y, e_mez(c, col, k)); }

function e_acantilados(R, t, o) {
  const P = e_P, { pset, rect, linea } = R;
  // el techo de cada columna (dónde acaba el cielo) y los perfiles: Moab, el acantilado alto y el espolón de marga
  const moab = (x) => 52 + Math.round(e_vn(x / 34, 1, 710) * 9 - e_vn(x / 11, 2, 711) * 3);
  const alto = (x) => x < 150 ? 999 : Math.round(Math.max(34, 70 - (x - 150) * 0.55) + e_vn(x / 9, 3, 712) * 4 + (x > 262 ? 5 : 0));
  const espolon = (x) => x < 118 ? 999 : x < 150 ? Math.round(142 - (x - 118) * 2.6) : Math.round(57 + Math.sin(x / 13) * 2.4 + e_vn(x / 6, 4, 713) * 3);
  const techo = []; for (let x = 0; x < 320; x++) techo[x] = Math.min(moab(x), alto(x), espolon(x));
  e_fijo(R, 'qumran', () => {
    const B = R.buf;
    e_degradado(R, 0, 70, [hex('#5e9ccc'), hex('#78aed6'), hex('#94c0de'), hex('#b4d2e2'), hex('#d4e2e2'), hex('#e6e6da')]);
    e_sol(R, 236, 20, 7, hex('#fffbea'), hex('#fff0b8'), 70);
    // Moab: dos cordilleras en la bruma, con barrancos verticales y el pie que se funde con el mar
    for (let x = 0; x < 320; x++) { const m = moab(x), m2 = 60 + Math.round(e_vn(x / 20, 7, 714) * 5);
      for (let y = m; y < 70; y++) { const bar = e_vn(x / 3, y / 14, 715); let c = bar > 0.66 ? P.moabS : bar < 0.2 ? P.moabL : P.moab;
        if (y >= m2) c = bar > 0.7 ? P.moab : e_um(x, y) < (y - m2) / 10 ? P.bruma : P.moabL; if (y === m && h(x, 1, 716) < 0.6) c = P.moabL; B[y * 320 + x] = c; } }
    // el mar Muerto: liso, más claro a lo lejos, con rizos claros horizontales y la orilla de sal
    for (let y = 66; y < 100; y++) for (let x = 0; x < 320; x++) { const u = (y - 66) / 34; let c = e_um(x, y) < u * 1.6 - 0.2 ? (e_um(x + 2, y) < u - 0.3 ? P.mar2 : P.mar1) : P.mar0;
      if (h(x >> 3, y, 717) < 0.08 + u * 0.05 && (x & 7) < 5) c = P.marL; if (y < 68) c = e_um(x, y) < 0.5 ? P.bruma : P.mar0; B[y * 320 + x] = c; }
    // la orilla de sal y la llanura de marga, con un camino y tamariscos
    for (let y = 92; y < 120; y++) for (let x = 0; x < 320; x++) { const orilla = 96 + Math.round(e_vn(x / 18, 8, 718) * 5);
      if (y < orilla - 2) continue; let c;
      if (y < orilla) c = P.salV; else if (y < orilla + 3) c = h(x, y, 719) < 0.2 ? P.salS : P.sal; else { const n = e_vn(x / 7, y / 3, 720); c = n > 0.62 ? P.margaS : n < 0.25 ? P.marga : P.margaM; if (h(x, y, 721) < 0.04) c = P.margaD; }
      if (Math.abs(y - 108 + (x - 160) * 0.06) < 0.8 && x < 150) c = P.margaL;   // el camino
      B[y * 320 + x] = c; }
    for (let k = 0; k < 26; k++) { const x = Math.round(h(k, 1, 722) * 150), y = 101 + Math.round(h(k, 2, 722) * 14), r = 1 + (k % 3 === 0 ? 1 : 0);
      R.disco(x, y, r + 1, P.tamarS); R.disco(x - 1, y - 1, r, P.tamar); pset(x - 1, y - 2, P.tamarL); pset(x + r + 1, y + 1, P.margaS); }
    // las ruinas de Qumrán: muros bajos, la torre y una cisterna, con su sombra
    { const W = (x0, y0, x1, y1) => { rect(x0, y0, x1, y1, P.margaD); rect(x0, y0, x1, y0, P.marga); rect(x0, y1 + 1, x1 + 1, y1 + 1, P.margaS); };
      W(62, 104, 116, 105); W(62, 104, 63, 112); W(115, 104, 116, 112); W(62, 111, 116, 112); W(84, 104, 85, 112); W(96, 107, 116, 108);
      rect(70, 96, 80, 104, P.margaS); rect(70, 96, 74, 104, P.marga); rect(70, 96, 80, 96, P.margaL); for (const [wx, wy] of [[72, 99], [77, 99]]) pset(wx, wy, P.margaD);
      rect(100, 109, 110, 110, P.mar1); rect(100, 109, 110, 109, P.margaD); }
    // la terraza de marga de la izquierda: lomas redondeadas con regueros
    for (let x = 0; x < 150; x++) { const top = 116 + Math.round(e_vn(x / 14, 9, 723) * 6 - Math.max(0, x - 100) * 0.1);
      for (let y = top; y < 180; y++) { if (y >= espolon(x) && x >= 118) break; const sh = Math.sin(x / 5 + e_vn(x / 9, y / 9, 724) * 3);
        let c = y === top ? P.margaL : sh > 0.55 ? P.margaS : sh < -0.5 ? P.margaL : P.marga; if (y > top + 3 && h(x, y, 725) < 0.03) c = P.margaD; B[y * 320 + x] = c; } }
    // el acantilado alto de caliza: estratos con repisas, grietas y canchales
    for (let x = 150; x < 320; x++) { const a = alto(x);
      for (let y = a; y < 140; y++) { const est = (y + Math.round(e_vn(x / 20, 1, 726) * 4)) % 9, gr = e_vn(x / 2.5, y / 18, 727);
        let c = est === 0 ? P.rocaS : est === 1 ? P.rocaL : gr > 0.72 ? P.rocaS : gr < 0.15 ? P.rocaL : P.roca; if (gr > 0.86) c = P.rocaD; if (y === a) c = P.rocaL; if (y < a + 3 && x > 272 && y < 48) c = P.roca;
        B[y * 320 + x] = c; } }
    // el espolón de marga: blanco, estriado por la lluvia (columnas de luz y sombra), con laminillas y su cara en sombra
    for (let x = 118; x < 320; x++) { const e0 = espolon(x);
      for (let y = e0; y < 144; y++) { const g = Math.sin(x / 7.5 + e_vn(x / 20, y / 40, 728) * 2.2), ri = e_vn(x / 1.3, y / 22, 737), fl = g > 0.55 ? 0.7 : g < -0.45 ? -0.8 : ri > 0.74 ? 0.7 : 0, lam = (y + Math.round(e_vn(x / 15, 2, 729) * 3)) % 6 === 0;
        let c = fl > 0.6 ? (g > 0.85 && e_um(x, y) < 0.5 ? P.margaD : P.margaS) : fl < -0.7 ? P.margaL : (g > 0.3 && e_um(x, y) < (g - 0.3) * 3 ? P.margaS : P.marga);
        if (lam && fl === 0 && g < 0.3) c = P.margaM; if (y === e0 || y === e0 + 1) c = P.margaL; if (x < 150 && x - 118 > (142 - y) / 2.6 - 3) c = fl > 0 ? P.margaS : P.margaM;
        if (y > 128) c = e_um(x, y) < (y - 128) / 20 ? P.margaS : c; B[y * 320 + x] = c; } }
    // la boca de la cueva 4 y su ventanuco: la sombra de dentro, el labio de abajo con luz y el borde de arriba
    const boca = (cx, cy, rx, ry) => { for (let y = cy - ry - 2; y <= cy + ry + 2; y++) for (let x = cx - rx - 2; x <= cx + rx + 2; x++) {
      const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2;
      if (d <= 1) { const g = (y - cy) / ry, i = (x - cx) / rx; pset(x, y, d > 0.8 && g > 0.3 ? P.margaD : g < -0.4 || i < -0.6 ? P.cueva0 : d < 0.45 ? P.cueva1 : P.cueva2); }
      else if (d < 1.35) pset(x, y, y > cy ? P.margaL : P.margaS); } };
    boca(185, 83, 14, 11); boca(160, 97, 6, 5);
    for (const [x, y] of [[226, 76], [252, 100], [300, 88], [212, 120]]) { R.disco(x, y, 2, P.cueva1); pset(x - 1, y + 2, P.margaL); pset(x + 1, y + 2, P.margaL); }
    for (let x = 170; x < 200; x++) for (let y = 95; y < 104; y++) if (h(x, y, 730) < 0.18) pset(x, y, P.margaS);   // el canchal bajo la boca
    // la meseta de delante: piedra y tierra con guijarros, grietas y una senda clara
    for (let y = 140; y < 180; y++) for (let x = 0; x < 320; x++) { if (y < 144 && x >= 118) continue; const n = e_vn(x / 9, y / 4, 731), p = (y - 140) / 40;
      let c = n > 0.66 ? P.margaS : n < 0.3 ? P.marga : P.margaM; if (Math.abs(y - 152 - Math.sin(x / 30) * 2) < 2 + p * 2 && x < 240) c = e_um(x, y) < 0.7 ? P.margaL : P.marga;
      if (y < 143 + Math.round(e_vn(x / 8, 0, 732) * 3)) c = P.margaS; B[y * 320 + x] = c; }
    for (let k = 0; k < 170; k++) { const x = Math.round(h(k, 1, 733) * 319), y = 144 + Math.round(h(k, 2, 733) ** 0.8 * 35), s = y > 165 ? 2 : 1;
      rect(x, y, x + s, y + s - 1, h(k, 3, 733) < 0.5 ? P.rocaS : P.margaD); rect(x, y - 1, x + s - 1, y - 1, P.margaL); pset(x + s + 1, y + s - 1, P.margaS); }
    for (let k = 0; k < 6; k++) { let x = 10 + h(k, 4, 734) * 300, y = 158 + h(k, 5, 734) * 18; for (let i = 0; i < 14; i++) { pset(Math.round(x), Math.round(y), P.margaD); x += 1; y += h(k, i, 735) < 0.5 ? 0 : (h(k, i, 736) < 0.5 ? 1 : -1); } }
    // matas del desierto (zygophyllum) en la meseta
    for (const [x, y] of [[156, 147], [216, 156], [262, 148], [12, 146], [300, 166]]) { for (let i = -4; i <= 4; i++) { const hgt = 4 - Math.abs(i) + (i & 1); linea(x + i, y, x + i + Math.sign(i), y - hgt, i & 1 ? P.tamar : P.tamarS); pset(x + i + Math.sign(i), y - hgt - 1, P.tamarL); } rect(x - 5, y + 1, x + 5, y + 1, P.margaS); }
  });
  // ── la vida: nubes, aves, el mar que destella, el remolino, las cabras, la cuerda y el beduino
  e_nubes(R, t, techo, [hex('#ffffff'), hex('#eef2f2'), hex('#c4d2dc')], { y0: 16, y1: 42 });
  for (let k = 0; k < 3; k++) { const a = t * 0.5 + k * 2.1, x = 214 + Math.cos(a) * (30 + k * 8), y = 50 + Math.sin(a) * 8 + k * 4; e_ave(R, x, y, t, hex('#1e1a1e'), k); }   // cuervos sobre el acantilado
  { const a = t * 0.3, x = 96 + Math.cos(a) * 40, y = 34 + Math.sin(a) * 6; e_ave(R, x, y, t * 0.4, hex('#5a4030'), 9); pset(Math.round(x), Math.round(y) + 1, hex('#8a6a4a')); }   // el milano, que planea
  for (let k = 0; k < 40; k++) { const x = Math.round(h(k, 1, 740) * 316), y = 70 + Math.round(h(k, 2, 740) * 26); if (x >= techo[x] && x > 150) continue; const f = Math.sin(t * (2 + h(k, 3, 740) * 3) + k);
    if (f > 0.6 && y < (x > 118 ? espolon(x) : 999)) { pset(x, y, P.sal); if (f > 0.9) { pset(x - 1, y, P.marL); pset(x + 1, y, P.marL); } } }
  { const u = (t * 0.045) % 1, rx = Math.round(-10 + u * 160), ry = 112;   // el remolino de polvo que cruza la llanura
    if (rx < 116) for (let j = 0; j < 16; j++) { const w = 1 + j * 0.25, cx = rx + Math.sin(t * 6 + j * 0.7) * (1 + j * 0.15); for (let i = -w; i <= w; i++) if (e_um(Math.round(cx + i), ry - j) < 0.45 - j * 0.015) e_luz(R, Math.round(cx + i), ry - j, P.margaL, 0.6); } }
  for (let k = 0; k < 4; k++) {   // las cabras negras que pastan en la terraza (y su pastor diminuto)
    const base = [14, 30, 98, 110][k] + Math.sin(t * 0.13 + k) * 5, x = Math.round(base), y = 120 + (k % 2) * 3, come = Math.sin(t * 1.1 + k * 1.7) > 0.2, dir = Math.cos(t * 0.13 + k) > 0 ? 1 : -1;
    R.disco(x + 1, y + 1, 3, e_mez(P.marga, P.margaD, 0.5)); rect(x - 3, y - 5, x + 3, y - 2, P.cab); rect(x - 2, y - 5, x + 2, y - 5, P.cabL);   // la sombra y el cuerpo
    const pa = Math.floor(t * 2 + k) % 2 && !come ? 1 : 0; for (const lx of [-3, -2, 2, 3]) rect(x + lx, y - 1, x + lx, y - ((lx > 0) === !!pa ? 1 : 0), P.cab);
    const hx = x + 4 * dir, hy = come ? y - 2 : y - 7; rect(x + 3 * dir, hy + 1, x + 3 * dir, y - 4, P.cab); rect(Math.min(hx, hx + dir), hy, Math.max(hx, hx + dir), hy + 1, P.cab); pset(hx, hy - 1, P.cabL); pset(hx - dir, hy - 1, P.cabL); pset(x - 4 * dir, y - 6, P.cab); }
  { const x = 108 + Math.round(Math.sin(t * 0.13) * 6), y = 122; rect(x, y - 6, x + 1, y, hex('#6a4a30')); pset(x, y - 7, P.sal); pset(x + 1, y - 7, P.sal); linea(x + 2, y - 7, x + 3, y, P.margaD); }   // el pastor con su cayado
  // la cuerda de la estaca hasta el pie de la boca, que se mece; el beduino pequeño que baja
  const baja = o.baja, yb = baja == null ? null : 60 + Math.max(0, Math.min(1, baja)) * 24, cuerdaX = (y) => 192 - (y - 57) * 0.12 + Math.sin(t * 1.4) * (y - 57) * 0.03 * (baja == null ? 1 : 0.4);
  if (o.cuerda !== false) {
    rect(191, 53, 193, 57, P.rocaD); pset(191, 53, P.margaD); linea(186, 56, 191, 55, hex('#8a6a40'));
    for (let y = 57; y < 100; y++) { const x = Math.round(cuerdaX(y)); pset(x, y, y % 3 ? hex('#8a6a40') : hex('#5a4024')); }
    for (let i = 0; i < 4; i++) pset(Math.round(cuerdaX(100)) + (i & 1), 100 + i, hex('#8a6a40'));
  }
  let fig = null;
  if (yb != null) {
    const x = Math.round(cuerdaX(yb)), y = Math.round(yb), mov = Math.abs(Math.sin(t * 4)) > 0.3;
    rect(x - 1, y - 2, x + 2, y + 4, hex('#7a5232')); rect(x + 2, y - 1, x + 2, y + 3, hex('#5a3a22'));   // la túnica
    rect(x - 1, y - 6, x + 2, y - 3, P.sal); pset(x - 1, y - 3, P.salS); pset(x + 1, y - 4, hex('#c08a5a')); pset(x + 2, y - 4, hex('#a8704a'));   // la kufiya y la cara
    pset(x - 1, y - 7 + (mov ? 0 : 1), hex('#d8a070')); pset(x + 1, y - 7, hex('#d8a070'));   // las manos en la cuerda
    linea(x + 2, y + 5, x + 5, y + 7 + (mov ? 1 : 0), hex('#4a3020')); linea(x, y + 5, x + 3, y + 9, hex('#4a3020'));   // las piernas contra la pared
    if (baja > 0 && baja < 1) for (let k = 0; k < 4; k++) { const u = ((t * 1.6 + k * 0.25) % 1); pset(x + 3 + (k % 2), Math.round(y + 9 + u * 40), u < 0.6 ? P.margaD : P.margaS); }
    fig = [x, y];
  }
  return { cueva: [185, 83], cuerda: fig ?? [Math.round(cuerdaX(70)), 70], suelo: 150 };
}

// delante en los acantilados: dos rocas en las esquinas de abajo y una mata que se mueve con el viento
function e_acantiladosDelante(R, t, o) {
  const P = e_P, roca = (cx, cy, rx, ry) => { for (let y = cy - ry; y <= cy + ry; y++) for (let x = cx - rx; x <= cx + rx; x++) { const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 + e_vn(x / 4, y / 4, 750) * 0.3; if (d > 1.05) continue;
    const l = (x - cx) / rx + (y - cy) / ry; R.pset(x, y, d > 0.9 ? P.rocaD : l < -0.6 ? P.rocaL : l > 0.5 ? P.rocaS : h(x, y, 751) < 0.1 ? P.rocaS : P.roca); } };
  roca(10, 176, 22, 12); roca(30, 180, 12, 6); roca(312, 172, 20, 14);
  for (let i = -5; i <= 5; i++) { const s = Math.round(Math.sin(t * 2.2 + i * 0.4) * 1.2), hgt = 7 - Math.abs(i); R.linea(296 + i, 160, 296 + i + Math.sign(i) + s, 160 - hgt, i & 1 ? P.tamar : P.tamarS); R.pset(296 + i + Math.sign(i) + s, 159 - hgt, P.tamarL); }
}

// el suelo de pedacitos se pinta dos veces: en penumbra (la escena) y a plena luz (lo que descubre la linterna)
function e_cuevaSuelo(R, luz) {
  const P = e_P, B = R.buf, suelo = (x) => 108 + Math.round(Math.sin(x / 40) * 4 + e_vn(x / 12, 0, 760) * 4);
  const os = [P.cueva1, P.cueva2, P.cueva3, P.cueva4], cl = [P.cueva4, P.cueva5, P.cueva6, hex('#d0b48a')];
  for (let x = 0; x < 320; x++) for (let y = suelo(x); y < 180; y++) {
    const p = (y - 108) / 72, chorro = Math.abs(x - (196 - (y - 108) * 0.55)) < 26 + p * 10, n = e_vn(x / 6, y / 3, 761);
    let i = (n > 0.6 ? 2 : n < 0.3 ? 0 : 1) + (luz ? 0 : (chorro ? 1 : 0) - 1);
    i = Math.max(0, Math.min(3, i)); B[y * 320 + x] = luz ? cl[i] : os[i];
    if (!luz && chorro && e_um(x, y) < 0.3) B[y * 320 + x] = os[Math.min(3, i + 1)];
  }
  // los miles de pedacitos: más pequeños al fondo, de pergamino claro y oscuro, algunos con un trazo
  const N = 2200;
  for (let k = 0; k < N; k++) {
    const x = Math.round(h(k, 1, 762) * 319), y0 = suelo(x), y = Math.round(y0 + 2 + h(k, 2, 762) ** 0.85 * (176 - y0)), p = (y - 108) / 72;
    const w = 1 + Math.round(p * 3 + h(k, 3, 762)), hh = Math.max(1, Math.round(w * 0.6)), tipo = h(k, 4, 762);
    const chorro = Math.abs(x - (196 - (y - 108) * 0.55)) < 26 + p * 10;
    let c = tipo < 0.35 ? P.perg1 : tipo < 0.6 ? P.perg2 : tipo < 0.82 ? P.perg3 : tipo < 0.92 ? P.perg0 : P.perg4;
    if (!luz) c = e_mez(c, P.cueva0, chorro ? 0.25 : 0.5);
    for (let j = 0; j < hh; j++) for (let i = 0; i < w; i++) if (!((i === 0 || i === w - 1) && (j === 0 || j === hh - 1) && w > 2)) R.pset(x + i, y + j, c);
    if (w > 1) R.pset(x, y + hh, luz ? P.cueva3 : P.cueva0);
    if (luz && w > 2 && tipo < 0.82) for (let i = 1; i < w - 1; i += 2) R.pset(x + i, y + (hh > 1 ? 1 : 0), P.perg4);   // un trazo de letra que no se lee
  }
}

function e_cueva(R, t, o) {
  const P = e_P, { pset, rect, linea } = R, BX = 226, BY = 40;
  const enBoca = (x, y) => ((x - BX) / 34) ** 2 + ((y - BY) / 22) ** 2 + (e_vn(x / 5, y / 5, 763) - 0.5) * 0.35 < 1;
  const luzB = e_capa(R, 'cuevaLuz', () => { R.llenar(P.cueva0); e_cuevaSuelo(R, true); });
  e_fijo(R, 'cueva', () => {
    const B = R.buf, ram = [P.cueva0, P.cueva1, P.cueva2, P.cueva3, P.cueva4, P.cueva5, P.cueva6];
    // la roca: penumbra que se aclara hacia la boca, con vetas de marga y marcas de pico
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
      const d = Math.hypot(x - BX, (y - BY) * 1.3), n = e_vn(x / 9, y / 5, 764), pico = Math.sin(x * 0.9 + y * 1.7) > 0.86 && h(x >> 3, y >> 3, 765) < 0.5;
      let L = 5.6 - d / 34 + (n - 0.5) * 1.4 - (pico ? 0.8 : 0); if (y > 96) L -= (y - 96) / 30;
      const i = Math.max(0, Math.min(6, Math.floor(L + e_um(x, y) * 0.9))); B[y * 320 + x] = ram[i];
    }
    // el techo, más oscuro arriba a la izquierda (la zona del año queda tranquila)
    for (let y = 0; y < 22; y++) for (let x = 0; x < 180; x++) if (e_um(x, y) < (22 - y) / 26) B[y * 320 + x] = P.cueva0;
    // la boca: fuera, todo quemado de luz (cielo, Moab y el mar), y el canto de la roca iluminado
    for (let y = BY - 26; y <= BY + 26; y++) for (let x = BX - 38; x <= BX + 38; x++) {
      if (enBoca(x, y)) { const c = y < 48 ? (e_um(x, y) < (y - 14) / 34 ? hex('#f4f4ea') : hex('#dcecf2')) : y < 53 ? (h(x >> 2, 1, 766) < 0.5 ? hex('#d4ccd8') : hex('#e4dce4')) : (e_um(x, y) < 0.4 ? hex('#bcdee4') : hex('#a4d0dc')); pset(x, y, c); }
      else { let cerca = false; for (const [dx, dy] of [[0, -2], [0, 2], [-2, 0], [2, 0], [0, 3]]) if (enBoca(x + dx, y + dy)) cerca = true; if (cerca) pset(x, y, y > BY ? P.cueva6 : P.cueva5); } }
    // el chorro de luz de la boca hasta el suelo (tramado)
    for (let y = 56; y < 150; y++) { const cx = 222 - (y - 56) * 0.7, w = 22 + (y - 56) * 0.18; for (let x = Math.round(cx - w); x <= cx + w; x++) if (!enBoca(x, y) && e_um(x, y) < 0.22 * (1 - (y - 56) / 120)) e_luz(R, x, y, hex('#f0dcb0'), 0.3); }
    // nichos excavados en la pared del fondo
    for (const [x, y, w, hh] of [[34, 60, 16, 9], [64, 70, 12, 8], [128, 58, 14, 10], [108, 84, 9, 7]]) for (let j = 0; j <= hh; j++) for (let i = 0; i <= w; i++) { const d = ((i - w / 2) / (w / 2)) ** 2 + ((j - hh / 2) / (hh / 2)) ** 2 + (e_vn((x + i) / 3, (y + j) / 3, 738) - 0.5) * 0.6; if (d < 1) pset(x + i, y + j, j > hh * 0.7 && d > 0.5 ? P.cueva4 : d > 0.7 ? P.cueva1 : P.cueva0); }
    // el suelo de pedacitos en penumbra
    e_cuevaSuelo(R, false);
    // la tinaja de Qumrán entera, con su tapa en cuenco, y otra rota en cascos
    { const x0 = 278, x1 = 296, y0 = 122, y1 = 152;
      for (let y = y0; y <= y1; y++) { const w = y < y0 + 4 ? 6 + (y - y0) * 1.2 : y > y1 - 3 ? 8 - (y - y1 + 3) : 9.5; for (let x = Math.round(287 - w); x <= 287 + w; x++) { const l = (x - 287) / w; pset(x, y, Math.abs(l) > 0.92 ? P.cueva1 : l < -0.4 ? P.jarraS : l > 0.45 ? e_mez(P.jarraL, P.cueva0, 0.2) : P.jarra); } }
      for (let y = y0 + 8; y < y1 - 2; y += 5) linea(x0 + 2, y, x1 - 2, y, P.jarraS);
      for (let y = y0 - 5; y < y0; y++) { const w = 4 + (y - y0 + 5) * 1.1; rect(Math.round(287 - w), y, Math.round(287 + w), y, y === y0 - 5 ? P.jarraL : P.jarra); } rect(285, y0 - 7, 289, y0 - 6, P.jarraS);
      rect(x0 - 2, y1 + 1, x1 + 6, y1 + 2, P.cueva0); }
    for (const [x, y, w, a] of [[244, 150, 12, 0.3], [258, 156, 10, -0.4], [266, 147, 7, 0.8], [250, 162, 8, 0.1]]) {   // los cascos curvos de la otra
      for (let i = 0; i < w; i++) { const yy = y + Math.round(i * a * 0.3), hh = Math.round(Math.sin((i + 0.5) / w * Math.PI) * 4); for (let j = 0; j <= hh; j++) pset(x + i, yy - j, j === hh ? P.jarraL : j < 2 ? P.jarraS : P.jarra); pset(x + i, yy + 1, P.cueva0); } }
    // el polvo en la roca de la boca: la cuerda está atada fuera y cuelga hasta el suelo
  });
  // ── la vida
  // la cuerda que cuelga de la boca
  for (let y = 60; y < 150; y++) { const x = Math.round(238 - (y - 60) * 0.06 + Math.sin(t * 1.2) * (y - 60) * 0.012); pset(x, y, y % 3 ? hex('#7a5a36') : hex('#4a3420')); }
  for (let i = 0; i < 6; i++) pset(236 + i, 150 + (i & 1), hex('#7a5a36'));
  // granos que caen de la boca y motas en el chorro de luz
  for (let k = 0; k < 6; k++) { const u = (t * 0.7 + k * 0.17) % 1, x = 214 + k * 5 + Math.round(Math.sin(k * 3) * 3); pset(x - Math.round(u * 8), Math.round(62 + u * 80), u < 0.5 ? P.cueva6 : P.cueva5); }
  for (let k = 0; k < 26; k++) { const y = 60 + ((h(k, 1, 767) * 90 + t * (2 + h(k, 2, 767) * 3)) % 90), x = 222 - (y - 56) * 0.7 + (h(k, 3, 767) - 0.5) * 40 + Math.sin(t * 0.8 + k) * 3;
    if (Math.sin(t * 1.5 + k * 2) > -0.2) pset(Math.round(x), Math.round(y), k % 3 ? hex('#e8d4a8') : hex('#fff4d8')); }
  // la salamanquesa que recorre la pared de la izquierda, a tirones
  { const u = (t * 0.06) % 1, x = Math.round(20 + u * 120 + Math.floor(t * 2) % 2), y = Math.round(92 - Math.sin(u * Math.PI) * 30), g = hex('#a89470'), gS = hex('#6a5a42');
    rect(x, y, x + 4, y + 1, g); pset(x + 5, y, g); pset(x + 6, y, gS); linea(x - 1, y + 1, x - 5, y + 2 + (Math.floor(t * 4) % 2), gS); pset(x + 1, y - 1, gS); pset(x + 3, y + 2, gS); pset(x + 1, y + 2, gS); pset(x + 4, y - 1, gS); pset(x + 5, y - 1, hex('#1a1210')); }
  // el haz de la linterna: el cono en el aire (tramado) y el foco, que copia el suelo a plena luz
  let foco = null;
  if (o.linterna !== false) {
    const hz = o.haz == null ? 0.5 + 0.42 * Math.sin(t * 0.5) : Math.max(0, Math.min(1, o.haz)), [ox, oy] = o.desde ?? [76, 134];
    const cx = Math.round(104 + hz * 192 + Math.sin(t * 3.1) * 1.5), cy = Math.round(156 - Math.sin(hz * Math.PI) * 6 + Math.cos(t * 2.3)), rx = 38, ry = 13;
    const B = R.buf, L = luzB;
    // el cono: del foco de la linterna a los dos bordes del foco
    const ax = cx, ay0 = cy - ry, ay1 = cy + ry, x0 = Math.min(ox, ax - rx), x1 = Math.max(ox, ax + rx);
    for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) { const u = (x - ox) / (ax - ox || 1); if (u < 0 || u > 1) continue;
      const ya = oy + (ay0 - oy) * u, yb = oy + (ay1 - oy) * u;
      for (let y = Math.round(ya); y <= yb; y++) if (e_um(x, y) < 0.5 - u * 0.15) { const i = y * 320 + x; B[i] = e_mez(B[i], hex('#fff0c0'), 0.3); } }
    for (let y = cy - ry - 4; y <= cy + ry + 4; y++) for (let x = cx - rx - 8; x <= cx + rx + 8; x++) { if (x < 0 || x > 319 || y < 0 || y > 179) continue;
      const d = Math.hypot((x - cx) / rx, (y - cy) / ry), i = y * 320 + x;
      if (d < 1) { if (d < 0.6 || e_um(x, y) < (1 - d) * 2.5) B[i] = d < 0.35 ? e_mez(L[i], hex('#fff4d8'), 0.15) : L[i]; } else if (d < 1.3 && e_um(x, y) < 0.4) B[i] = e_mez(B[i], hex('#fff0c0'), 0.25); }
    for (let k = 0; k < 5; k++) { const a = h(k, 1, 768) * 6.28, r = h(k, 2, 768) * 0.8, x = Math.round(cx + Math.cos(a) * r * rx), y = Math.round(cy + Math.sin(a) * r * ry); if (Math.sin(t * 5 + k * 2.4) > 0.8) { pset(x, y, hex('#fffbe8')); pset(x - 1, y, hex('#f0dcb0')); pset(x + 1, y, hex('#f0dcb0')); } }   // brillos
    for (let k = 0; k < 14; k++) { const u = 0.15 + ((h(k, 1, 769) + t * 0.05) % 0.85), x = ox + (cx - ox) * u, y = oy + (cy - oy) * u + (h(k, 2, 769) - 0.5) * 2 * ry * u + Math.sin(t + k) * 2; if (Math.sin(t * 2 + k) > -0.3) pset(Math.round(x), Math.round(y), hex('#fff6dc')); }   // polvo en el haz
    { const a = t * 3.3, mx = Math.round(ox + (cx - ox) * 0.62 + Math.cos(a) * 9), my = Math.round(oy + (cy - oy) * 0.62 - 8 + Math.sin(a * 1.7) * 5), al = Math.floor(t * 14) % 2;   // la polilla que ronda la luz
      pset(mx, my, hex('#c8b490')); pset(mx - 1, my - al, hex('#e8dcc0')); pset(mx + 1, my - al, hex('#e8dcc0')); pset(mx - 1, my + 1 - al, hex('#b8a480')); pset(mx + 1, my + 1 - al, hex('#b8a480')); }
    foco = [cx, cy];
  }
  return { foco: foco ?? [200, 154], boca: [BX, BY], suelo: 150 };
}

// delante en la cueva: cascotes en las esquinas de abajo y un candil de barro apagado
function e_cuevaDelante(R, t, o) {
  const P = e_P;
  for (const [cx, cy, rx, ry] of [[6, 178, 20, 10], [24, 182, 10, 6], [314, 176, 18, 12]]) for (let y = cy - ry; y <= Math.min(179, cy + ry); y++) for (let x = cx - rx; x <= cx + rx; x++) {
    const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 + e_vn(x / 3, y / 3, 770) * 0.3; if (d > 1.05) continue; const l = (x - cx) / rx + (y - cy) / ry; R.pset(x, y, d > 0.9 ? P.cueva0 : l < -0.6 ? P.cueva4 : l > 0.4 ? P.cueva1 : P.cueva2); }
  R.rect(292, 160, 304, 163, P.jarraS); R.rect(293, 159, 303, 159, e_mez(P.jarra, P.cueva0, 0.4)); R.rect(303, 158, 306, 160, P.jarraS); R.pset(304, 157, P.cueva0);
}

// un fragmento de pergamino irregular visto desde arriba (x, y: esquina; w × hh), oscuro, con su borde roído, un
// canto claro y renglones de trazos que no se leen (los signos son ganchos y palotes inventados)
function e_trozo(R, x, y, w, hh, k, o = {}) {
  const P = e_P, c0 = o.c ?? (h(k, 9, 780) < 0.5 ? P.perg2 : P.perg3), cS = e_mez(c0, P.perg4, 0.45), cL = e_mez(c0, P.perg0, 0.35), tinta = o.tinta ?? P.perg4;
  const borde = (i, j) => { const u = i / w, v = j / hh, r = 0.5 - Math.max(Math.abs(u - 0.5), Math.abs(v - 0.5)); return r > 0.04 + h(Math.round(i / 2), Math.round(j / 2), 781 + k) * 0.09; };
  for (let j = 0; j < hh; j++) for (let i = 0; i < w; i++) if (borde(i, j)) {
    const fuera = !borde(i + 1, j + 1) || !borde(i - 1, j - 1);
    R.pset(x + i, y + j, fuera ? (borde(i + 1, j + 1) ? cL : cS) : (h(i, j, 782 + k) < 0.08 ? cS : c0));
  }
  const paso = o.renglon ?? 4;
  for (let j = 2; j < hh - 2; j += paso) for (let i = 2; i < w - 2; i++) {
    if (!borde(i, j) || !borde(i, j + 1)) continue; const g = h(i >> 1, j, 783 + k);
    if (g < 0.55) { R.pset(x + i, y + j, o.brillo ? o.brillo : tinta); if (g < 0.2) R.pset(x + i, y + j + 1, o.brillo ? o.brillo : tinta); if (g > 0.45 && i + 1 < w) R.pset(x + i + 1, y + j - 1, o.brillo ? o.brillo : tinta); }
    else if (g > 0.8) i++;
  }
}

// una placa de cristal (x0, y0)–(x1, y1) con su cinta de papel y los reflejos en diagonal, sobre lo ya pintado debajo
function e_cristal(R, x0, y0, x1, y1, k = 0) {
  const P = e_P;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    if (x - x0 < 2 || x1 - x < 2 || y - y0 < 2 || y1 - y < 2) { R.pset(x, y, (x + y) % 5 === 0 ? P.cintaS : P.cinta); continue; }
    const d = (x - x0 + (y - y0) * 0.9 + k * 30) % 90;
    if (d < 4 || (d > 9 && d < 11)) e_luz(R, x, y, hex('#f4fbff'), d < 4 ? 0.45 : 0.3); else if (e_um(x, y) < 0.12) e_luz(R, x, y, P.vidrio ?? hex('#cfe4e8'), 0.25);
  }
  R.rect(x0, y1 + 1, x1 + 1, y1 + 1, e_mez(P.cintaS, hex('#000000'), 0.4));
}

// una mesa de investigador vista de frente un poco desde arriba: tablero con placas, faldón y patas
function e_mesaLarga(R, x0, x1, yT, prof, o = {}) {
  const P = e_P, { rect, pset } = R, yF = yT + prof;
  rect(x0, yT, x1, yF, P.roble); for (let x = x0; x <= x1; x++) if (h(x >> 2, 1, 784) < 0.3) pset(x, yT + 1 + (x % prof), P.robleL);
  rect(x0, yT, x1, yT, P.robleS);
  const n = Math.floor((x1 - x0 - 4) / (o.placa ?? 22));
  for (let i = 0; i < n; i++) { const a = x0 + 3 + i * (o.placa ?? 22), b = a + (o.placa ?? 22) - 3;
    rect(a, yT + 1, b, yF - 1, P.secante); for (let j = 0; j < 3; j++) { const fx = a + 2 + Math.round(h(i, j, 785) * (b - a - 6)), fy = yT + 2 + Math.round(h(i, j + 5, 785) * Math.max(0, prof - 5)); rect(fx, fy, fx + 2 + (j & 1), fy + 1, j === 1 ? P.perg2 : P.perg3); }
    for (let x = a; x <= b; x++) for (let y = yT + 1; y < yF; y++) if ((x - a + (y - yT) * 2) % 17 < 2) e_luz(R, x, y, hex('#ffffff'), 0.4);
    rect(a, yT + 1, b, yT + 1, P.cinta); rect(a, yF - 1, b, yF - 1, P.cintaS); }
  rect(x0, yF + 1, x1, yF + (o.faldon ?? 4), P.robleS); rect(x0, yF + 1, x1, yF + 1, P.robleL);
  for (const lx of o.patas ?? [x0 + 2, x1 - 4]) { rect(lx, yF + (o.faldon ?? 4), lx + 2, yF + (o.alto ?? 14), P.robleD); pset(lx, yF + (o.faldon ?? 4) + 1, P.robleS); }
}

function e_museo(R, t, o) {
  const P = e_P, { pset, rect, linea } = R;
  const VENT = [[34, 66], [104, 136], [174, 206]], VY0 = 20, VY1 = 76, arcoY = 32;
  const enVent = (x, y, [a, b]) => { if (x < a + 3 || x > b - 3 || y > VY1 - 3) return false; if (y >= arcoY) return y >= VY0; const cx = (a + b) / 2, r = (b - a) / 2 - 3; return Math.hypot(x - cx, y - arcoY) <= r; };
  e_fijo(R, 'museo', () => {
    const B = R.buf;
    // el techo de yeso con sus casetones suaves
    for (let y = 0; y < 16; y++) for (let x = 0; x < 320; x++) B[y * 320 + x] = (x % 40 === 0 || y === 15) ? hex('#c4b8a0') : y < 3 ? hex('#cec2aa') : e_um(x, y) < 0.15 ? hex('#ccc0a6') : hex('#d8ccb4');
    rect(0, 16, 319, 17, hex('#b0a080'));
    // la pared de sillares de piedra de Jerusalén: hiladas, juntas, piezas más claras y oscuras, picado de cincel
    for (let y = 18; y < 104; y++) for (let x = 0; x < 320; x++) { const f = (y - 18) / 9 | 0, xs = x + (f & 1) * 11, bloque = (xs / 22 | 0) * 31 + f * 7;
      const junta = (y - 18) % 9 === 8 || xs % 22 === 0, v = h(bloque, 1, 786);
      let c = junta ? P.junta : v < 0.2 ? P.sillarS : v > 0.85 ? P.sillarL : P.sillar; if (!junta && h(x, y, 787) < 0.06) c = P.sillarS; if (!junta && (y - 18) % 9 === 0) c = e_mez(c, P.sillarL, 0.5);
      if (x > 272 && y < 50) c = junta ? e_mez(P.junta, P.sillar, 0.5) : P.sillar;   // la esquina de Atom, tranquila
      B[y * 320 + x] = c; }
    // los ventanales: el derrame en sombra, el alféizar y la reja de hierro
    for (const v of VENT) { const [a, b] = v, cx = (a + b) / 2;
      for (let y = VY0 - 3; y <= VY1 + 2; y++) for (let x = a - 2; x <= b + 2; x++) { const r = (b - a) / 2 + 1, dentro = y >= arcoY ? (x >= a && x <= b) : Math.hypot(x - cx, y - arcoY) <= r; if (dentro && !enVent(x, y, v)) pset(x, y, x < cx ? P.sillarS : P.junta); }
      rect(a - 3, VY1, b + 3, VY1 + 2, P.sillarL); rect(a - 3, VY1 + 3, b + 3, VY1 + 3, P.junta); }
    // un reloj de pared, fotos de fragmentos enmarcadas y la puerta en arco al fondo
    R.disco(86, 40, 8, hex('#3a2a1a')); R.disco(86, 40, 7, hex('#f2ecdc')); for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283; pset(Math.round(86 + Math.cos(a) * 6), Math.round(40 + Math.sin(a) * 6), hex('#5a4a3a')); }
    for (const [x, y] of [[74, 58], [146, 56], [150, 80], [8, 60], [216, 58]]) { rect(x - 1, y - 1, x + 15, y + 12, hex('#3a2a1a')); rect(x, y, x + 14, y + 11, hex('#d8d0bc')); rect(x + 1, y + 1, x + 13, y + 10, hex('#4a4440'));
      for (let k = 0; k < 4; k++) { const fx = x + 2 + Math.round(h(x, k, 788) * 9), fy = y + 2 + Math.round(h(y, k, 788) * 6); rect(fx, fy, fx + 2, fy + 1, hex('#a89a80')); } pset(x + 7, y - 3, hex('#3a2a1a')); linea(x + 7, y - 3, x + 1, y - 1, hex('#5a4a3a')); linea(x + 7, y - 3, x + 13, y - 1, hex('#5a4a3a')); }
    { const a = 238, b = 270, cy = 70; for (let y = 52; y <= 104; y++) for (let x = a - 3; x <= b + 3; x++) { const r = (b - a) / 2, cx = (a + b) / 2, dentro = y >= cy ? x >= a && x <= b : Math.hypot(x - cx, y - cy) <= r, marco = y >= cy ? x >= a - 3 && x <= b + 3 : Math.hypot(x - cx, y - cy) <= r + 3;
      if (dentro) pset(x, y, y > 96 ? hex('#5a4a3a') : e_um(x, y) < (y - 52) / 70 ? hex('#4a3e30') : hex('#6a5a46')); else if (marco) pset(x, y, x < cx ? P.sillarL : P.sillarS); } }
    // los armarios de cajones planos bajo las ventanas, con cajas de puros encima
    rect(0, 90, 228, 104, P.robleS); rect(0, 90, 228, 90, P.robleL); for (let x = 4; x < 228; x += 19) { rect(x, 93, x + 16, 96, P.roble); rect(x, 99, x + 16, 102, P.roble); rect(x + 7, 94, x + 9, 94, P.dorado); rect(x + 7, 100, x + 9, 100, P.dorado); }
    for (const [x, c] of [[12, hex('#a8402a')], [40, hex('#c89a3a')], [58, hex('#5a7a4a')], [120, hex('#a8402a')], [150, hex('#3a5a8a')], [196, hex('#c89a3a')]]) { rect(x, 85, x + 12, 89, c); rect(x, 85, x + 12, 85, e_mez(c, hex('#ffffff'), 0.35)); rect(x + 3, 87, x + 9, 87, hex('#f0e0b0')); }
    // el suelo de losas en perspectiva, con juntas que convergen y el brillo de las ventanas
    for (let y = 104; y < 180; y++) for (let x = 0; x < 320; x++) { const p = (y - 100) / 80, u = (x - 160) / (y - 92), fila = Math.floor(Math.log(y - 96) * 7);
      const ju = Math.abs(((u * 4) % 1 + 1) % 1 - 0.5) > 0.47 || Math.floor(Math.log(y - 95) * 7) !== fila; let c = ju ? P.losaS : ((Math.floor(u * 4) + fila) & 1) ? P.losa : P.losaL;
      if (!ju && h(x >> 1, y >> 1, 789) < 0.05) c = P.losaS; B[y * 320 + x] = c; }
    // la luz de cada ventanal que cae en diagonal hasta el suelo
    for (const [a, b] of VENT) for (let y = VY1 + 4; y < 180; y++) { const d = (y - VY1) * 0.75; for (let x = Math.round(a + d); x <= b + d; x++) if (x < 320 && e_um(x, y) < (y < 104 ? 0.18 : 0.42) * (1 - (y - VY1) / 140)) e_luz(R, x, y, hex('#fff4d0'), 0.35); }
    // la mesa larga del fondo con sus placas de cristal
    e_mesaLarga(R, 16, 304, 104, 8, { placa: 24, alto: 22, patas: [18, 100, 200, 300] });
  });
  // ── la vida: fuera de los ventanales (cielo, nubes, cipreses, cúpula, palomas), recortada a cada hueco
  for (const v of VENT) { const [a, b] = v;
    for (let y = VY0; y < VY1; y++) for (let x = a + 3; x <= b - 3; x++) { if (!enVent(x, y, v)) continue; let c = e_um(x, y) < (y - 18) / 70 ? hex('#cfe0ea') : hex('#9cc6e2');
      const nub = Math.sin((x + t * 3) / 9) + Math.sin((x * 0.7 - t * 2) / 6) + (y - 30) / 8; if (y < 46 && nub > 1.6) c = nub > 2.1 ? hex('#ffffff') : hex('#e8eef2');
      const casa = 60 + Math.round(e_vn(x / 6, 1, 790) * 6); if (y > casa) c = (x % 7 === 0 || y === casa + 1) ? hex('#b8a888') : y > 70 ? hex('#a89470') : hex('#d8c8a4');
      if (a === 104 && Math.hypot(x - 122, y - 58) < 8 && y < 60) c = x < 120 ? hex('#e8c050') : hex('#c89a30');   // una cúpula dorada lejos
      if (Math.abs(x - (a + 9)) < 2 + (y - 40) * 0.08 && y > 40) c = hex('#2e4a2a');   // el ciprés
      pset(x, y, c); }
    for (let x = a + 3; x <= b - 3; x++) for (let y = VY0; y < VY1; y++) if (enVent(x, y, v) && ((x - a) % 8 === 0 || (y - VY0) % 11 === 0)) pset(x, y, hex('#2a2a2e')); }
  { const k = Math.floor(t / 6) % 3, [a] = VENT[k], u = (t % 6) / 6, px = Math.round(a + 6 + u * 22), py = VY1 - 4 - Math.round(Math.abs(Math.sin(u * 9)) * 2);   // la paloma en el alféizar de fuera
    if (u < 0.9) { rect(px, py - 2, px + 3, py, hex('#8a8e9e')); pset(px + 4, py - 3, hex('#6a6e7e')); pset(px + 5, py - 3, hex('#d8a040')); pset(px - 1, py - 1, hex('#5a5e6e')); } }
  // el reloj en marcha
  { const a1 = t * 0.6 - 1.57, a2 = t * 0.05 + 0.6; linea(86, 40, Math.round(86 + Math.cos(a1) * 5), Math.round(40 + Math.sin(a1) * 5), hex('#2a1a10')); linea(86, 40, Math.round(86 + Math.cos(a2) * 3), Math.round(40 + Math.sin(a2) * 3), hex('#2a1a10')); pset(86, 40, hex('#a02020')); }
  // el ventilador de techo que gira
  { linea(232, 0, 232, 16, hex('#4a3a2a')); rect(229, 17, 235, 20, hex('#4a3a2a')); rect(230, 17, 234, 17, hex('#7a6a52'));
    for (let k = 0; k < 3; k++) { const a = t * 7 + k * 2.094, ex = Math.cos(a) * 18, ey = Math.sin(a) * 2.5; for (let i = 3; i <= 18; i++) { const x = Math.round(232 + ex * i / 18), y = Math.round(20 + ey * i / 18); pset(x, y, hex('#5a4228')); if (i > 6) pset(x, y + 1, hex('#3a2818')); } } }
  // alguien que pasa por el pasillo del fondo (recortado al hueco de la puerta)
  { const u = (t * 0.11) % 1, x = Math.round(220 + u * 70), ok = (xx) => xx > 239 && xx < 269; for (let j = 0; j < 12; j++) for (let i = 0; i < 4; i++) { const xx = x + i, yy = 92 + j; if (!ok(xx)) continue; pset(xx, yy, j < 3 ? hex('#d8a070') : j < 9 ? hex('#3a4a6a') : (i === 1 || i === 2) ? hex('#4a3a2a') : hex('#4a3e30')); } }
  // los investigadores pequeños que se inclinan sobre la mesa del fondo, y uno que pasa con una caja de puros
  for (let k = 0; k < 3; k++) { const x = [44, 168, 270][k], incl = Math.round((Math.sin(t * 0.9 + k * 2) + 1) * 1.2), y = 103;
    const ropa = [hex('#e8e8e0'), hex('#3a3a40'), hex('#6a7a8a')][k];
    rect(x, y - 9 + incl, x + 5, y, ropa); rect(x + 1, y - 14 + incl, x + 4, y - 10 + incl, hex('#e0a878')); rect(x + 1, y - 15 + incl, x + 4, y - 14 + incl, [hex('#3a2a1a'), hex('#8a8a8a'), hex('#c89a4a')][k]);
    pset(x + (k === 1 ? 0 : 5), y - 12 + incl, hex('#2a2a2a')); if (Math.sin(t * 2 + k) > 0) pset(x + 6, y - 2, hex('#c0c0c8')); }
  { const u = (t * 0.07 + 0.3) % 1, x = Math.round(330 - u * 360), y = 118, p = Math.floor(t * 5) % 2;
    rect(x, y - 13, x + 4, y - 4, hex('#f0eee8')); rect(x + 1, y - 17, x + 3, y - 14, hex('#c88a60')); rect(x + 1, y - 18, x + 3, y - 18, hex('#2a2018')); rect(x - 3, y - 11, x + 1, y - 8, hex('#a8402a')); rect(x - 3, y - 11, x + 1, y - 11, hex('#d06a4a'));
    rect(x + p, y - 3, x + 1 + p, y, hex('#3a3a40')); rect(x + 3 - p, y - 3, x + 4 - p, y, hex('#3a3a40')); }
  // motas en los haces de luz
  for (let k = 0; k < 30; k++) { const v = VENT[k % 3], y = 80 + ((h(k, 1, 791) * 90 + t * (1.5 + h(k, 2, 791) * 2)) % 90), x = v[0] + (y - 76) * 0.75 + h(k, 3, 791) * 32 + Math.sin(t * 0.7 + k) * 2;
    if (Math.sin(t * 1.3 + k) > -0.1) pset(Math.round(x), Math.round(y), hex('#fff8e0')); }
  return { mesa: [92, 140, 232, 151], suelo: 150 };
}

// delante en el museo: la mesa de Milik (tablero con placas, caja de puros, pinzas, lupa, flexo y taza con vapor)
function e_museoDelante(R, t, o) {
  const P = e_P, { rect, pset, linea } = R, x0 = 92, x1 = 232, yT = 140, yF = 151;
  for (let y = 150; y < 176; y++) for (let x = x0 + 4; x <= x1 + 6; x++) if (e_um(x, y) < 0.5 * (1 - (y - 150) / 26)) e_luz(R, x, y, hex('#3a2a1a'), 0.3);   // la sombra en el suelo
  rect(x0, yT, x1, yF, P.roble); for (let y = yT + 1; y < yF; y++) for (let x = x0; x <= x1; x++) if (e_vn(x / 14, y, 792) > 0.62) pset(x, y, P.robleL); else if (h(x, y, 793) < 0.04) pset(x, y, P.robleS);
  rect(x0, yT, x1, yT, P.robleS);
  rect(x0 + 6, yT + 2, x0 + 82, yF - 2, P.secante);   // el secante con fragmentos bajo dos placas
  for (let k = 0; k < 9; k++) e_trozo(R, x0 + 8 + (k % 5) * 15 + Math.round(h(k, 1, 794) * 3), yT + 3 + (k > 4 ? 4 : 0), 6 + (k % 3), 4, k, { renglon: 3 });
  e_cristal(R, x0 + 5, yT + 1, x0 + 43, yF - 1, 1); e_cristal(R, x0 + 45, yT + 1, x0 + 83, yF - 1, 2);
  { const bx = x0 + 104; rect(bx, yT - 1, bx + 20, yF - 2, hex('#a8402a')); rect(bx + 1, yT, bx + 19, yF - 3, hex('#6a2a1a'));   // la caja de puros abierta con pedazos
    for (let k = 0; k < 7; k++) rect(bx + 2 + (k * 3) % 16, yT + 1 + (k % 3) * 2, bx + 4 + (k * 3) % 16, yT + 2 + (k % 3) * 2, k & 1 ? P.perg2 : P.perg1);
    rect(bx, yT - 7, bx + 20, yT - 2, hex('#c89a3a')); rect(bx + 1, yT - 6, bx + 19, yT - 6, hex('#e8c060')); rect(bx + 6, yT - 5, bx + 14, yT - 3, hex('#f0e0b0')); rect(bx + 9, yT - 4, bx + 11, yT - 4, hex('#a8402a')); }
  linea(x0 + 88, yT + 7, x0 + 100, yT + 4, P.hierro); linea(x0 + 88, yT + 8, x0 + 100, yT + 6, hex('#9aa4b4'));   // las pinzas
  { const lx = x0 + 128, ly = yT + 6; R.disco(lx, ly, 4, hex('#3a2a1a')); R.disco(lx, ly, 3, hex('#cfe4f0')); pset(lx - 1, ly - 1, hex('#ffffff')); linea(lx + 3, ly + 3, lx + 8, ly + 6, hex('#3a2a1a')); }   // la lupa
  { const fx = x1 - 6; rect(fx - 4, yT + 2, fx + 4, yT + 4, hex('#2a3a2a')); linea(fx, yT + 2, fx - 4, yT - 14, hex('#2a3a2a')); linea(fx - 4, yT - 14, fx - 14, yT - 18, hex('#2a3a2a'));   // el flexo y su luz
    rect(fx - 20, yT - 20, fx - 12, yT - 16, hex('#3a5a3a')); rect(fx - 19, yT - 16, fx - 13, yT - 15, hex('#fff4c0'));
    for (let y = yT - 14; y < yT; y++) for (let x = fx - 26 - (y - yT + 14); x <= fx - 8 + (y - yT + 14) * 0.3; x++) if (e_um(x, y) < 0.18) e_luz(R, x, y, hex('#fff4c0'), 0.35);
    for (let y = yT + 1; y < yF; y++) for (let x = fx - 34; x < fx - 6; x++) if (e_um(x, y) < 0.35) e_luz(R, x, y, hex('#fff4c0'), 0.3); }
  { const cx = x0 + 96, cy = yT - 2; rect(cx - 3, cy - 3, cx + 3, cy + 1, hex('#f4f0e8')); rect(cx - 3, cy - 3, cx + 3, cy - 3, hex('#c8a070')); pset(cx + 4, cy - 2, hex('#f4f0e8')); pset(cx + 5, cy - 1, hex('#f4f0e8')); rect(cx - 5, cy + 2, cx + 5, cy + 2, hex('#d8d0c0'));   // la taza de té con vapor
    for (let k = 0; k < 3; k++) { const u = (t * 0.6 + k / 3) % 1; pset(Math.round(cx - 1 + Math.sin(t * 2 + k * 2) * 1.5 + k), Math.round(cy - 5 - u * 12), u < 0.5 ? hex('#ffffff') : hex('#d8d4cc')); } }
  rect(x0 - 1, yF, x1 + 1, yF + 6, P.robleS); rect(x0 - 1, yF, x1 + 1, yF, P.robleL); for (let x = x0 + 30; x < x1; x += 40) { rect(x, yF + 2, x + 12, yF + 4, P.roble); rect(x + 5, yF + 3, x + 7, yF + 3, P.dorado); }
  for (const lx of [x0 + 2, x1 - 4]) { rect(lx, yF + 6, lx + 3, 172, P.robleD); rect(lx, yF + 6, lx, 172, P.robleS); }
}

const e_TROZOS = [[[-34, -21, 34, 22], [-76, -5]], [[0, -21, 34, 22], [64, -7]], [[-34, 1, 34, 21], [-70, 7]], [[0, 1, 36, 21], [56, 7]]];

function e_mesaCristal(R, t, o) {
  const P = e_P, { rect, pset } = R, CX = 150, CY = 138;
  e_fijo(R, 'mesaCristal', () => {
    const B = R.buf;
    // el tablero de roble: tablas con vetas, más oscuro y tranquilo arriba a la derecha
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const tabla = (y / 30 | 0), v = e_vn(x / 26 + tabla * 7, y / 2.2, 795), junta = y % 30 === 29;
      let c = junta ? P.robleD : v > 0.68 ? P.robleL : v < 0.22 ? P.robleS : P.roble; if (x > 268 && y < 50) c = junta ? P.robleS : v > 0.75 ? P.roble : P.robleS; B[y * 320 + x] = c; }
    // las dos placas de cristal con sus fragmentos y los números de placa
    const placa = (x0, y0, x1, y1, k, num) => { rect(x0 + 2, y0 + 2, x1 - 2, y1 - 2, P.secante); for (let y = y0 + 2; y < y1 - 2; y++) for (let x = x0 + 2; x < x1 - 2; x++) if (h(x, y, 796) < 0.05) pset(x, y, P.secanteS);
      let n = 0; for (let fy = y0 + 6; fy < y1 - 14; fy += 17) for (let fx = x0 + 6; fx < x1 - 16; fx += 22) { const w = 12 + Math.round(h(n, 1, 797 + k) * 8), hh = 9 + Math.round(h(n, 2, 797 + k) * 5); e_trozo(R, fx + Math.round(h(n, 3, 797 + k) * 3), fy, w, hh, n + k * 20); n++; }
      rect(x1 - 22, y1 - 12, x1 - 6, y1 - 5, hex('#f4efe2')); R.numero(num, x1 - 20, y1 - 6, { color: hex('#3a2a1a'), sombra: false, fina: true });
      e_cristal(R, x0, y0, x1, y1, k); };
    placa(12, 22, 150, 98, 0, '201'); placa(160, 22, 266, 92, 3, '209');
    // el papel secante donde se componen los trozos, con su sombra
    rect(32, 106, 264, 174, hex('#3a2010')); rect(30, 104, 262, 172, P.secante); for (let y = 104; y <= 172; y++) for (let x = 30; x <= 262; x++) if (h(x, y, 798) < 0.06) pset(x, y, P.secanteS);
    rect(30, 104, 262, 104, hex('#f4f0e4')); for (let k = 0; k < 4; k++) { const [[dx, dy, w, hh]] = e_TROZOS[k]; for (let x = CX + dx; x < CX + dx + w; x += 3) pset(x, CY + dy + hh / 2 | 0, P.secanteS); }   // la silueta a lápiz donde va cada trozo
    // la caja de puros con pedazos (cortada por el borde) y la lupa abajo a la izquierda
    rect(276, 60, 319, 156, hex('#4a1e10')); rect(279, 63, 319, 153, hex('#7a3418')); for (let k = 0; k < 16; k++) { const fx = 282 + Math.round(h(k, 1, 799) * 30), fy = 66 + Math.round(h(k, 2, 799) * 80); e_trozo(R, fx, fy, 7 + k % 4, 5 + k % 3, k + 60); }
    rect(276, 60, 319, 61, hex('#c89a3a')); rect(276, 157, 319, 158, hex('#2a1008'));
    R.disco(14, 160, 13, hex('#2a1a10')); R.disco(14, 160, 11, hex('#cfe4f0')); R.disco(17, 163, 6, hex('#b8d0e0')); rect(8, 153, 11, 154, hex('#ffffff')); R.linea(25, 168, 34, 176, hex('#2a1a10')); R.linea(26, 168, 35, 176, hex('#5a3a20'));
  });
  // el reflejo que se pasea despacio por las placas
  { const d0 = (t * 9) % 260 - 40; for (const [x0, y0, x1, y1] of [[14, 24, 148, 96], [162, 24, 264, 90]]) for (let y = y0; y <= y1; y++) for (let x = Math.max(x0, Math.round(d0 - (y - y0) * 0.6)); x <= Math.min(x1, d0 + 6 - (y - y0) * 0.6); x++) if (e_um(x, y) < 0.5) e_luz(R, x, y, hex('#ffffff'), 0.3); }
  // los cuatro trozos: cada uno viaja a su sitio en su cuarto de o.encaja
  const enc = o.encaja == null ? 0 : Math.max(0, Math.min(1, o.encaja)), fin = enc >= 0.999, brillo = fin ? (Math.sin(t * 5) > 0 ? P.dorado : hex('#fff0a0')) : null;
  let pinza = null;
  e_TROZOS.forEach(([[dx, dy, w, hh], [ox, oy]], k) => { const u = Math.max(0, Math.min(1, enc * 4 - k)), e = u * u * (3 - 2 * u), x = Math.round(CX + dx + ox * (1 - e)), y = Math.round(CY + dy + oy * (1 - e) - (u > 0 && u < 1 ? 2 : 0));
    if (u > 0 && u < 1) for (let j = 4; j < hh + 3; j++) for (let i = 3; i < w + 2; i++) if (e_um(x + i, y + j) < 0.5) e_luz(R, x + i, y + j, hex('#6a5a40'), 0.35);   // su sombra, levantado
    e_trozo(R, x, y, w, hh, 40 + k, { c: P.perg2, renglon: 4, brillo });
    if ((u > 0 && u < 1) || (!fin && k === Math.min(3, Math.floor(enc * 4)) && enc > 0)) pinza = [x + w - 6, y + 4]; });
  if (fin) { for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283 + t, r = 42 + Math.sin(t * 3 + k) * 4, x = Math.round(CX + Math.cos(a) * r), y = Math.round(CY + Math.sin(a) * r * 0.62); if (Math.sin(t * 6 + k * 1.7) > 0) { pset(x, y, hex('#fff6c0')); pset(x - 1, y, P.dorado); pset(x + 1, y, P.dorado); pset(x, y - 1, P.dorado); pset(x, y + 1, P.dorado); } }
    for (let y = CY - 25; y <= CY + 25; y++) for (let x = CX - 40; x <= CX + 40; x++) { const d = Math.hypot((x - CX) / 40, (y - CY) / 25); if (d > 0.9 && d < 1.1 && e_um(x, y) < 0.5) e_luz(R, x, y, hex('#fff0a0'), 0.5); } }
  if (!pinza) pinza = [CX + 40, CY - 26];
  // las pinzas, cogidas con la mano canónica (brazo de sotana que entra por abajo a la derecha)
  if (o.pinzas !== false) {
    const [px, py] = pinza, hx = px + 26, hy = py + 18;
    R.linea(px, py, hx - 4, hy - 4, hex('#5a6270')); R.linea(px + 1, py + 1, hx - 3, hy - 4, hex('#c8d0dc')); R.linea(px + 2, py, hx - 2, hy - 5, hex('#8a94a4')); R.pset(px, py, hex('#2a2a30'));
    brazo(R, Math.min(330, hx + 60), 196, hx, hy, '#26262c', -1, { codo: [hx + 34, hy + 34] });
  }
  return { centro: [CX, CY], pinzas: pinza };
}

// delante en la mesa de cerca: la sombra del borde de abajo (da profundidad) y nada más
function e_mesaCristalDelante(R, t, o) { for (let y = 174; y < 180; y++) for (let x = 0; x < 320; x++) if (e_um(x, y) < (y - 172) / 8) e_luz(R, x, y, hex('#1a0e06'), 0.4); }

// una fila de libros de pie entre x0 y x1 con la base en yb (alto máximo a): lomos de colores con nervios dorados (sin
// letras), luz a la izquierda, sombra a la derecha; alguno inclinado, alguno de vitela, algún hueco. s: escala
const e_LIB = ['libRojo', 'libVerde', 'libAzul', 'libPardo', 'libVit', 'libNegro', 'libOcre', 'libPardo', 'libRojo'];

function e_libros(R, x0, x1, yb, a, k = 0, s = 1) {
  const P = e_P, { rect, pset } = R; let x = x0, n = 0;
  while (x < x1) {
    const w = Math.round((3 + Math.floor(h(n, 1, 800 + k) * 4)) * s), alto = Math.round(a - h(n, 2, 800 + k) * a * 0.3), c = P[e_LIB[Math.floor(h(n, 3, 800 + k) * e_LIB.length)]];
    if (h(n, 4, 800 + k) < 0.06) { x += 2 * s; n++; continue; }
    const xa = x, xb = Math.min(x1, x + w - 1), y0 = yb - alto, cL = e_mez(c, hex('#fff4dc'), 0.3), cS = e_mez(c, hex('#000000'), 0.35);
    rect(xa, y0, xb, yb, c); rect(xa, y0, xa + Math.max(0, s - 1), yb, cL); rect(xb - Math.max(0, s - 1), y0, xb, yb, cS); rect(xa, y0, xb, y0 + Math.max(0, s - 1), cS);
    const banda = c === P.libVit ? P.libPardo : P.dorado;
    for (const f of [0.12, 0.22, 0.8]) { const yy = Math.round(y0 + alto * f); rect(xa + s, yy, xb - s, yy + Math.max(0, s - 2), banda); }
    if (w >= 5 * s) rect(xa + s + 1, Math.round(y0 + alto * 0.4), xb - s - 1, Math.round(y0 + alto * 0.55), cS);   // el tejuelo (sin letras)
    x = xb + 1 + (h(n, 5, 800 + k) < 0.15 ? s : 0); n++;
  }
}

// el escudo de las estaciones: la ventana gótica (x 128–192, arranque del arco y 76, pie y 106)
const e_VX0 = 128, e_VX1 = 192, e_VSP = 76, e_VY1 = 106;

const e_enVentana = (x, y) => { if (x < e_VX0 + 4 || x > e_VX1 - 4 || y > e_VY1 - 4) return false; if (y >= e_VSP) return true; const w = e_VX1 - e_VX0 - 8; return (x - (e_VX1 - 4)) ** 2 + (y - e_VSP) ** 2 <= w * w && (x - (e_VX0 + 4)) ** 2 + (y - e_VSP) ** 2 <= w * w; };

// las cuatro estaciones de fuera: cielo, tejados y el árbol
const e_ESTAC = [
  { cielo: ['#c8ccd4', '#e0e2e6'], copa: null, nieve: true, hoja: '#ffffff' },
  { cielo: ['#9cc8e8', '#d4e8f0'], copa: ['#f0b8c8', '#e090a8', '#9ac868'], hoja: '#f8d0dc' },
  { cielo: ['#5ea0dc', '#a8d0ec'], copa: ['#4a8a3a', '#2e6a2a', '#6aa848'], hoja: null },
  { cielo: ['#b8b4a8', '#e0d0b0'], copa: ['#d8782a', '#a84a1e', '#e8a840'], hoja: '#d8782a' },
];

function e_fuera(R, t, est) {
  const { pset } = R;
  // la estación de cada píxel, con un fundido tramado en el último tercio de cada una
  const s4 = est == null ? null : Math.max(0, Math.min(0.999, est)) * 4, i0 = s4 == null ? 0 : Math.floor(s4), f = s4 == null ? 0 : Math.max(0, (s4 - i0 - 0.6) / 0.4);
  for (let y = 20; y < e_VY1; y++) for (let x = e_VX0; x <= e_VX1; x++) {
    if (!e_enVentana(x, y)) continue;
    const S = s4 == null ? { cielo: ['#8a929c', '#aab0b8'], copa: ['#3a5a3a', '#2a442a', '#4a6a44'], lluvia: true } : e_ESTAC[(e_um(x, y) < f ? i0 + 1 : i0) % 4];
    let c = hex(e_um(x, y) < (y - 22) / 70 ? S.cielo[1] : S.cielo[0]);
    // las agujas y la cúpula de la ciudad, los tejados de pizarra y piedra
    const aguja = (ax, top) => Math.abs(x - ax) <= (y - top) * 0.12 && y > top;
    if (aguja(140, 40) || aguja(176, 48) || (Math.hypot(x - 158, y - 70) < 10 && y < 72) || (x >= 148 && x <= 168 && y >= 70)) c = x < 158 ? hex('#c8b890') : hex('#a8987a');
    if (Math.hypot(x - 158, y - 70) < 10 && y < 72 && Math.hypot(x - 155, y - 66) < 4) c = hex('#e0d0a8');
    const tej = 84 + Math.round(e_vn(x / 7, 1, 801) * 4); if (y > tej) c = (y - tej) % 4 === 0 ? hex('#4a5060') : x % 9 === 0 ? hex('#7a6a5a') : hex('#6a7080');
    if (S.nieve && (y === tej + 1 || (aguja(140, 40) && y < 46))) c = hex('#f4f6fa');
    // el árbol de delante (copa según la estación)
    const dc = Math.hypot(x - 180, (y - 66) * 1.1), tr = Math.abs(x - 182 - (y > 80 ? 0 : (80 - y) * 0.1)) < 2 && y > 66;
    if (tr) c = hex('#4a3a2a');
    if (dc < 17) { if (S.copa) { const n = e_vn(x / 3, y / 3, 802); if (n > 0.25 || dc < 10) c = hex(n > 0.66 ? S.copa[2] : n > 0.45 ? S.copa[0] : S.copa[1]); }
      else if (((x * 3 + y * 5) % 11 === 0 || Math.abs(x - 182 + (66 - y) * 0.6) < 0.7) && dc > 4) c = hex('#4a3a2a'); if (S.nieve && dc < 17 && ((x + y) % 7 === 0)) c = hex('#ffffff'); }
    pset(x, y, c);
  }
  // lo que cae: lluvia, nieve, pétalos u hojas (recortado al hueco)
  const S = s4 == null ? null : e_ESTAC[i0 % 4];
  R.recorte([e_VX0 + 4, 20, e_VX1 - 4, e_VY1 - 4]);
  for (let k = 0; k < 22; k++) { const sp = S == null ? 60 : S.hoja === '#ffffff' ? 8 : 12, y = 20 + ((h(k, 1, 803) * 90 + t * sp) % 86), x = e_VX0 + 4 + ((h(k, 2, 803) * 60 + (S == null ? t * 8 : Math.sin(t + k) * 4 + t * 3)) % 58);
    if (!e_enVentana(Math.round(x), Math.round(y))) continue;
    if (S == null) R.linea(Math.round(x), Math.round(y), Math.round(x - 1), Math.round(y + 3), hex('#c8d4e0'));
    else if (S.hoja) { pset(Math.round(x), Math.round(y), hex(S.hoja)); if (k % 3 === 0) pset(Math.round(x) + 1, Math.round(y), hex(S.hoja)); }
    else if (k < 3) { pset(Math.round(x), Math.round(y), hex('#2a2a30')); }   // en verano, un vencejo
  }
  R.recorte(null);
  if (S && !S.hoja && !S.nieve) for (let k = 0; k < 2; k++) e_ave(R, e_VX0 + 10 + ((t * 9 + k * 30) % 50), 34 + k * 8, t, hex('#2a2a30'), k);
  // la lluvia en el cristal: gotas que resbalan
  if (s4 == null) for (let k = 0; k < 9; k++) { const x = e_VX0 + 6 + Math.round(h(k, 1, 804) * 54), y = Math.round(34 + ((h(k, 2, 804) * 70 + t * (4 + k % 3 * 3)) % 70)); if (e_enVentana(x, y) && e_enVentana(x, y + 2)) { pset(x, y, hex('#e8f0f8')); pset(x, y + 1, hex('#b8c8d8')); pset(x, y - 1, hex('#9aa8b8')); } }
}

// el códice etíope de Bruce, cerrado (x, y: el centro de la base; s: escala): tapas de madera con cuero, cantos de
// pergamino en capas, las correas cosidas; o.polvo 0–1 lo cubre de una capa gris
function e_codiceEt(R, x, y, s, polvo = 0) {
  const P = e_P, { rect, pset } = R, w = 14 * s, a = 7 * s, x0 = Math.round(x - w / 2), y0 = y - a;
  rect(x0, y - 2 * s, x0 + w, y, P.robleS); rect(x0, y - 2 * s, x0 + w, y - 2 * s, P.roble);   // la tapa de abajo
  for (let j = y0 + 2 * s; j < y - 2 * s; j++) for (let i = x0 + s; i <= x0 + w - s; i++) pset(i, j, (j - y0) % 2 === 0 ? P.perg1 : (h(i, j, 805) < 0.1 ? P.perg2 : P.perg0));   // los cantos de las hojas
  rect(x0, y0, x0 + w, y0 + 2 * s - 1, P.tapa ?? hex('#6a3a1e')); rect(x0, y0, x0 + w, y0, hex('#8a5a32')); rect(x0 + 2 * s, y0 + s - 1 > y0 ? y0 + 1 : y0, x0 + w - 2 * s, y0 + 1, hex('#8a5a32'));
  for (const cx of [x0 + 3 * s, x0 + w - 3 * s]) rect(cx, y0, cx + Math.max(0, s - 1), y, hex('#3a2010'));   // las correas
  rect(x0 + w - s, y0 + 2 * s, x0 + w, y - 2 * s, hex('#4a2812'));   // el lomo de cuero
  if (polvo > 0) for (let j = y0 - 1; j < y0 + 2 * s; j++) for (let i = x0; i <= x0 + w; i++) if (e_um(i, j) < polvo * 0.75) pset(i, j, h(i, j, 806) < 0.5 ? hex('#a8a49a') : hex('#c8c4b8'));
}

function e_oxford(R, t, o) {
  const P = e_P, { rect, pset, linea } = R, polvo = o.polvo == null ? 0 : Math.max(0, Math.min(1, o.polvo));
  e_fijo(R, 'oxford', () => {
    const B = R.buf;
    // el techo de vigas oscuras (tranquilo bajo el año) y la pared de yeso viejo
    for (let y = 0; y < 22; y++) for (let x = 0; x < 320; x++) B[y * 320 + x] = y > 17 ? (y === 18 ? hex('#5a3e24') : hex('#3a2614')) : (x % 32 < 5 ? hex('#3a2614') : e_um(x, y) < 0.2 ? hex('#4a3420') : hex('#523a24'));
    for (let y = 22; y < 146; y++) for (let x = 118; x < 202; x++) B[y * 320 + x] = h(x >> 1, y >> 1, 807) < 0.06 ? hex('#b0a080') : e_um(x, y) < 0.15 ? hex('#c0b090') : hex('#c8b898');
    for (let y = 22; y < 48; y++) for (let x = 202; x < 320; x++) B[y * 320 + x] = e_um(x, y) < 0.18 ? hex('#a89878') : hex('#b0a080');   // encima de la estantería de la derecha, pared tranquila (Atom)
    // las dos estanterías de roble hasta arriba, con sus baldas, libros y libros encadenados
    const estanteria = (x0, x1, top, k) => { rect(x0, top, x1, 146, P.robleS); rect(x0, top, x1, top + 4, P.roble); rect(x0, top, x1, top, P.robleL); rect(x0, top + 5, x1, top + 5, P.robleD);
      for (let y = top + 6; y < 128; y += 18) { rect(x0 + 3, y, x1 - 3, y + 15, hex('#24160a')); e_libros(R, x0 + 4, x1 - 4, y + 15, 14, k + y); rect(x0 + 2, y + 15, x1 - 2, y + 17, P.roble); rect(x0 + 2, y + 15, x1 - 2, y + 15, P.robleL);
        if ((y / 18 | 0) % 2 === k % 2) for (let cx = x0 + 10; cx < x1 - 8; cx += 13) for (let j = 0; j < 4; j++) pset(cx + (j & 1), y + 16 + j, hex('#8a8a92')); }
      rect(x0, 128, x1, 146, P.roble); for (let cx = x0 + 3; cx < x1 - 12; cx += 24) { rect(cx, 131, cx + 20, 143, P.robleS); rect(cx + 1, 132, cx + 19, 142, P.roble); rect(cx + 1, 132, cx + 19, 132, P.robleL); pset(cx + 10, 137, P.dorado); }
      rect(x0, top, x0 + 2, 146, P.robleL); rect(x1 - 2, top, x1, 146, P.robleD); };
    estanteria(0, 118, 22, 0); estanteria(202, 320, 48, 1);
    // la escalera apoyada en la estantería de la izquierda
    linea(86, 28, 96, 146, P.robleL); linea(87, 28, 97, 146, P.robleS); linea(104, 28, 112, 146, P.robleL); linea(105, 28, 113, 146, P.robleS);
    for (let y = 36; y < 144; y += 12) { const u = (y - 28) / 118; linea(Math.round(86 + 10 * u), y, Math.round(104 + 8 * u), y, P.robleL); }
    // el marco de piedra de la ventana gótica, el parteluz, el travesaño y el trébol de la tracería
    for (let y = 16; y <= e_VY1 + 3; y++) for (let x = e_VX0 - 4; x <= e_VX1 + 4; x++) { if (e_enVentana(x, y)) continue; const w = e_VX1 - e_VX0, dentro = y >= e_VSP ? x >= e_VX0 - 3 && x <= e_VX1 + 3 : (x - e_VX1 - 3) ** 2 + (y - e_VSP) ** 2 <= (w + 6) ** 2 && (x - e_VX0 + 3) ** 2 + (y - e_VSP) ** 2 <= (w + 6) ** 2; if (dentro) pset(x, y, x < 160 ? hex('#d8ccae') : hex('#a89878')); }
    rect(e_VX0 - 6, e_VY1, e_VX1 + 6, e_VY1 + 4, hex('#d8ccae')); rect(e_VX0 - 6, e_VY1 + 4, e_VX1 + 6, e_VY1 + 5, hex('#8a7a5e'));
    // el suelo de tablas en perspectiva y la alfombra
    for (let y = 146; y < 180; y++) for (let x = 0; x < 320; x++) { const u = (x - 160) / (y - 120) * 3, ju = Math.abs(((u % 1) + 1) % 1 - 0.5) > 0.45; B[y * 320 + x] = ju ? P.robleD : e_vn(u * 3, y / 2, 808) > 0.6 ? P.robleL : P.roble; }
    for (let y = 154; y < 178; y++) { const m = Math.round((y - 154) * 0.6); for (let x = 96 - m; x <= 288 + m; x++) { const bx = x - 96 + m, by = y - 154, bw = 192 + 2 * m, borde = by < 3 || by > 21 || bx < 6 || bx > bw - 6;
      let c = borde ? (((bx + by) >> 1) % 3 === 0 ? P.alfC : P.alfA) : ((Math.abs(bx - bw / 2) / 6 + Math.abs(by - 12) / 3) | 0) % 3 === 0 ? P.alfA : ((bx >> 2) + (by >> 1)) % 7 === 0 ? P.alfC : P.alfR; if (by === 23 || (by > 21 && h(x, 1, 809) < 0.3)) c = P.alfC; pset(x, y, c); } }
    // el haz de la ventana sobre el suelo (tramado)
    for (let y = e_VY1 + 6; y < 180; y++) { const d = (y - e_VY1) * 0.55; for (let x = Math.round(e_VX0 - d); x <= e_VX1 - d; x++) if (e_um(x, y) < 0.3 * (1 - (y - e_VY1) / 100)) e_luz(R, x, y, hex('#fff4d8'), 0.3); }
    // la silla de Laurence y el escritorio con su faldón, el cajón y las patas torneadas
    { rect(140, 118, 142, 152, P.robleS); rect(156, 118, 158, 152, P.robleS); rect(140, 118, 158, 121, P.roble); for (let x = 144; x < 156; x += 4) rect(x, 122, x + 1, 138, P.robleS); rect(138, 138, 160, 141, P.roble); rect(138, 138, 160, 138, P.robleL); }
    rect(166, 128, 264, 136, P.roble); for (let x = 166; x <= 264; x++) if (e_vn(x / 12, 1, 810) > 0.6) pset(x, 130 + (x % 4), P.robleL); rect(166, 128, 264, 128, P.robleL); rect(166, 136, 264, 136, P.robleS);
    rect(168, 137, 262, 143, P.robleS); rect(196, 138, 234, 142, P.roble); rect(214, 140, 216, 140, P.dorado);
    for (const lx of [170, 258]) { rect(lx, 143, lx + 3, 154, P.robleD); rect(lx - 1, 146, lx + 4, 147, P.roble); rect(lx - 1, 152, lx + 4, 154, P.robleS); }
    // en el escritorio: papeles, el cuaderno de Laurence, el tintero con su pluma
    rect(214, 124, 234, 129, hex('#f0e8d4')); rect(214, 124, 234, 124, hex('#ffffff')); for (let y = 125; y < 129; y += 2) R.linea(216, y, 232, y, hex('#9a9080'), 2);
    rect(240, 122, 246, 128, hex('#2a2a3a')); rect(241, 121, 245, 121, hex('#4a4a5a')); R.linea(243, 121, 250, 108, hex('#f4f0e8')); R.linea(244, 120, 251, 109, hex('#c8c0b0'));
  });
  // ── la vida: lo de fuera, las velas, el códice con su polvo, las motas, el gato y el ratón
  e_fuera(R, t, o.estacion);
  // los plomos en rombo, el parteluz, el travesaño y el trébol
  for (let y = 20; y < e_VY1; y++) for (let x = e_VX0; x <= e_VX1; x++) if (e_enVentana(x, y) && ((x + y) % 7 === 0 || (x - y + 700) % 7 === 0)) e_luz(R, x, y, hex('#3a3a40'), 0.55);
  rect(159, 30, 161, e_VY1 - 4, hex('#c8bc9e')); rect(161, 30, 161, e_VY1 - 4, hex('#9a8a6e')); rect(e_VX0 + 4, e_VSP, e_VX1 - 4, e_VSP + 2, hex('#c8bc9e'));
  R.anillo ? R.anillo(160, 40, 7, hex('#c8bc9e')) : null; R.disco(160, 40, 2, hex('#c8bc9e'));
  for (let a = 0; a < 6.283; a += 0.15) { pset(Math.round(160 + Math.cos(a) * 8), Math.round(42 + Math.sin(a) * 8), hex('#c8bc9e')); pset(Math.round(160 + Math.cos(a) * 9), Math.round(42 + Math.sin(a) * 9), hex('#9a8a6e')); }
  // el códice de Bruce en el escritorio, y su polvo
  e_codiceEt(R, 194, 129, 2, polvo);
  // las velas que tiemblan, con su halo cálido
  for (const [vx, k] of [[176, 0], [256, 1]]) { rect(vx - 2, 124, vx + 2, 127, hex('#c8a040')); rect(vx - 3, 127, vx + 3, 127, hex('#9a7020')); rect(vx - 1, 114, vx + 1, 123, hex('#f4ecd8')); pset(vx - 1, 114, hex('#ffffff'));
    const fl = Math.sin(t * 13 + k * 3) + Math.sin(t * 7.3 + k), fx = vx + (fl > 1 ? 1 : 0); pset(fx, 113, hex('#ffb040')); pset(fx, 112, hex('#fff0a0')); pset(fx, 111, hex('#fff0a0')); pset(fx + (fl > 0 ? 0 : -1), 110, hex('#ffb040')); pset(vx, 113, hex('#2a2018'));
    const r = 12 + Math.round(fl); for (let y = 112 - r; y <= 112 + r; y++) for (let x = vx - r; x <= vx + r; x++) { const d = Math.hypot(x - vx, y - 112); if (d > 3 && d < r && e_um(x, y) < (1 - d / r) * 0.6) e_luz(R, x, y, hex('#ffe0a0'), 0.25); } }
  // la telaraña del códice a la vela (con el polvo)
  if (polvo > 0.3) { const a = Math.min(1, (polvo - 0.3) / 0.4); for (let k = 0; k < 4; k++) R.linea(186 + k * 3, 121, 178, 116 + k * 2 + Math.round(Math.sin(t * 2) * 0.5 * a), e_mez(hex('#5a4a3a'), hex('#e8e4dc'), 0.5 * a), 2); }
  // las motas en el haz de la ventana (más con el polvo)
  for (let k = 0; k < 20 + Math.round(polvo * 30); k++) { const y = e_VY1 + ((h(k, 1, 811) * 70 + t * (2 + h(k, 2, 811) * 2)) % 72), x = e_VX0 - (y - e_VY1) * 0.55 + h(k, 3, 811) * 60 + Math.sin(t * 0.6 + k) * 3;
    if (Math.sin(t * 1.4 + k) > -0.2) pset(Math.round(x), Math.round(y), hex('#fff8e4')); }
  // el gato que duerme en la alfombra y mueve la cola
  { const gx = 270, gy = 168, g = hex('#6a6a72'), gS = hex('#4a4a52'), gL = hex('#9a9aa2'), resp = Math.sin(t * 1.6) > 0.5 ? 1 : 0;
    for (let j = -4 - resp; j <= 0; j++) { const w = Math.round(Math.sqrt(1 - ((j + 2) / 5) ** 2) * 9); rect(gx - w, gy + j, gx + w, gy + j, j < -2 ? gL : j > -1 ? gS : g); }
    R.disco(gx - 9, gy - 3, 3, g); pset(gx - 11, gy - 6, g); pset(gx - 8, gy - 6, g); pset(gx - 10, gy - 3, gS); pset(gx - 8, gy - 3, gS);
    const c = Math.sin(t * 2.2); for (let i = 0; i < 8; i++) pset(gx + 8 + i, gy - Math.round(Math.max(0, c) * i * 0.6), gS); }
  // el ratón que cruza junto a la estantería de vez en cuando
  { const u = (t % 14) / 3; if (u < 1) { const mx = Math.round(122 + u * 70), my = 149; rect(mx, my - 2, mx + 3, my, hex('#7a6a5a')); pset(mx + 4, my - 1, hex('#7a6a5a')); pset(mx + 5, my - 1, hex('#2a2020')); pset(mx + 1, my - 3, hex('#9a8a7a')); R.linea(mx - 1, my, mx - 5, my - 1, hex('#9a8a7a')); } }
  return { codice: [194, 122], suelo: 150 };
}

// delante en Oxford: el sillón de orejas de cuero rojo en la esquina de abajo a la izquierda y una pila de libros a la
// derecha
function e_oxfordDelante(R, t, o) {
  const P = e_P, { rect, pset } = R, c = hex('#8a2a22'), cL = hex('#b04a3a'), cS = hex('#5a1a14');
  // el respaldo redondeado con capitoné, la oreja, el brazo enrollado y el faldón, con luz de la ventana a la derecha
  const forma = (x, y) => { if (y >= 152) return x <= 52 ? 3 : 0; if (y >= 146) return x <= 50 - (y < 149 ? 1 : 0) ? 2 : 0; const top = 126 + Math.round(((x - 18) / 26) ** 2 * 8); if (x <= 36 && y >= top) return 1; if (x > 30 && x <= 44 && y >= 132 + (x - 30) * 0.4 && y < 146) return 4; return 0; };
  for (let y = 120; y < 180; y++) for (let x = 0; x < 54; x++) { const f = forma(x, y); if (!f) continue; const borde = !forma(x + 1, y) || !forma(x, y - 1);
    let cc = f === 1 ? (x > 28 ? cL : x < 8 ? cS : c) : f === 4 ? (x > 40 ? cL : c) : f === 2 ? (y === 146 ? cL : y > 150 ? cS : c) : (x > 44 ? cS : c);
    if (f === 1 && (x % 9 === 4) && (y % 8 === 2)) { cc = cS; pset(x + 1, y + 1, cL); } if (f === 1 && ((x + y) % 9 === 0) && y % 8 < 3) cc = cS;
    if (f === 3 && y > 170) cc = cS; if (f === 3 && (y === 158 || y === 159) && x % 3 === 0) cc = P.dorado;   // los clavos de latón del faldón
    if (borde) cc = f === 3 ? cS : cL; if (!forma(x - 1, y) && x > 0) cc = cS; pset(x, y, cc); }
  rect(44, 174, 49, 179, hex('#3a1a10')); rect(45, 174, 46, 179, hex('#5a2a1a'));
  for (let k = 0; k < 4; k++) { const y = 176 - k * 6, x = 290 + (k & 1) * 3, cc = [P.libRojo, P.libVerde, P.libPardo, P.libAzul][k]; rect(x, y - 5, x + 30, y, cc); rect(x, y - 5, x + 30, y - 5, e_mez(cc, hex('#ffffff'), 0.3)); rect(x + 26, y - 4, x + 30, y - 1, P.libVit); for (let i = x + 27; i < x + 30; i += 1) pset(i, y - 3, P.perg1); }
}

function e_estante(R, t, o) {
  const P = e_P, { rect, pset } = R, polvo = o.polvo == null ? 0.6 : Math.max(0, Math.min(1, o.polvo));
  e_fijo(R, 'estante', () => {
    const B = R.buf;
    // el fondo de la estantería (oscuro, con vetas)
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) B[y * 320 + x] = e_vn(x / 30, y / 3, 812) > 0.6 ? hex('#2e1c0c') : hex('#24160a');
    // la balda de arriba, en la sombra de la de encima (cuyo canto asoma en y 0–3): pocos lomos bajos y apagados, y detrás
    // de las cifras del año solo una pila de libros tumbados por debajo (y 34–46)
    for (let y = 0; y < 4; y++) for (let x = 64; x < 320; x++) B[y * 320 + x] = y === 3 ? hex('#1a0e06') : e_vn(x / 18, y, 813) > 0.6 ? P.robleS : hex('#3a2412');
    e_libros(R, 72, 132, 46, 24, 3, 3); e_libros(R, 176, 262, 46, 22, 7, 3);
    for (let j = 0; j < 3; j++) { const y1 = 46 - j * 4, c = [P.libPardo, P.libVerde, P.libRojo][j], x0 = 138 + (j & 1) * 3; rect(x0, y1 - 3, x0 + 28, y1, c); rect(x0, y1 - 3, x0 + 28, y1 - 3, e_mez(c, hex('#fff4dc'), 0.25)); rect(x0 + 25, y1 - 2, x0 + 28, y1 - 1, P.libVit); }
    for (let y = 4; y < 46; y++) for (let x = 64; x < 264; x++) { const i = y * 320 + x; B[i] = e_mez(B[i], hex('#140a04'), 0.42 + (46 - y) / 46 * 0.3); }
    // el costado derecho de la estantería (tras Atom): madera tranquila
    for (let y = 0; y < 52; y++) for (let x = 264; x < 320; x++) B[y * 320 + x] = x < 270 ? P.robleS : e_vn(x / 20, y / 6, 813) > 0.72 ? hex('#64422a') : hex('#5a3a20');
    // el muro de piedra de la izquierda, en sillares, más claro junto a la ventana
    for (let y = 0; y < 128; y++) for (let x = 0; x < 64; x++) { const fila = Math.floor(y / 9), jx = (x + (fila & 1) * 9) % 18, junta = y % 9 === 8 || jx === 17;
      const cerca = Math.max(0, 1 - Math.hypot(x - 33, y - 70) / 70), v = e_vn(x / 5, y / 4, 855);
      let c = e_mez(hex('#7a6c54'), hex('#b0a080'), Math.min(1, cerca * 0.9 + v * 0.25)); if (junta) c = e_mez(c, hex('#3a3020'), 0.55); else if (y % 9 === 0 || jx === 0) c = e_mez(c, hex('#e0d4b4'), 0.25);
      if (!junta && h(x, y, 856) < 0.05) c = e_mez(c, hex('#4a4030'), 0.4); B[y * 320 + x] = c; }
    // el derrame de piedra de la ventana (claro arriba y a la izquierda, en sombra a la derecha)
    for (let y = 18; y <= e_EVY1; y++) for (let x = e_EV0 - 6; x <= e_EV1 + 6; x++) if (e_enVentEst(x, y, 5) && !e_enVentEst(x, y)) { const d = !e_enVentEst(x, y, 2);
      B[y * 320 + x] = d ? hex('#5a4e3a') : x < 33 ? (y & 3 ? hex('#d8ccae') : hex('#c8bc9e')) : (y & 3 ? hex('#a89878') : hex('#988868')); }
    // el alféizar de dentro, hondo, con su canto
    rect(2, 120, 62, 122, hex('#d8ccae')); rect(2, 120, 62, 120, hex('#ece2c8')); rect(2, 123, 62, 127, hex('#9a8a6e')); rect(2, 127, 62, 127, hex('#5a4e3a'));
    for (let x = 4; x < 62; x += 7) pset(x, 125, hex('#887a5e'));
    // el montante de la estantería, de roble
    rect(64, 0, 71, 137, P.roble); rect(64, 0, 65, 137, P.robleL); rect(70, 0, 71, 137, P.robleD); for (let y = 6; y < 137; y += 11) pset(67, y, P.robleS);
    const balda = (y0, y1, x0) => { for (let y = y0; y <= y1; y++) for (let x = x0; x < 320; x++) { const v = e_vn(x / 22, y / 1.5, 814); B[y * 320 + x] = y === y0 ? P.robleL : y === y1 ? P.robleD : v > 0.65 ? P.robleL : v < 0.25 ? P.robleS : P.roble; } };
    balda(46, 54, 64); e_libros(R, 72, 120, 128, 70, 4, 3); e_libros(R, 204, 320, 128, 70, 5, 3); balda(128, 137, 0); e_libros(R, 0, 320, 180, 40, 6, 3);
    // un libro inclinado contra el códice, a la derecha
    for (let j = 0; j < 64; j++) { const x = 202 - Math.round(j * 0.28), y = 127 - j; rect(x, y, x + 12, y, j < 3 || j > 60 ? P.libPardo : P.libVerde); pset(x, y, e_mez(P.libVerde, hex('#ffffff'), 0.3)); if (j === 10 || j === 14 || j === 52) rect(x + 1, y, x + 11, y, P.dorado); }
    // el códice tumbado, grande
    e_codiceGrande(R, 162, 127);
  });
  // lo de fuera de la ventana (las estaciones) y el reloj de arena del alféizar
  const S = e_ventanaEst(R, t, o.estacion), tinte = hex(S.luz);
  e_relojArena(R, 22, 119, t);
  // dos libros tumbados en el alféizar, delante del cristal
  rect(40, 115, 60, 119, P.libAzul); rect(40, 115, 60, 115, e_mez(P.libAzul, hex('#ffffff'), 0.3)); rect(57, 116, 60, 118, P.libVit); rect(40, 119, 60, 119, e_mez(P.libAzul, hex('#000000'), 0.4));
  rect(42, 111, 58, 114, P.libPardo); rect(42, 111, 58, 111, e_mez(P.libPardo, hex('#ffffff'), 0.3)); rect(43, 113, 57, 113, P.dorado);
  // la luz de la ventana en diagonal, con el color de la estación (y su mancha en el alféizar)
  for (let y = 30; y < 180; y++) { const a = 14 + (y - 30) * 0.95; for (let x = Math.round(a); x < a + 62; x++) if (x < 320 && !e_enVentEst(x, y, 6) && e_um(x, y) < 0.3) e_luz(R, x, y, tinte, 0.3); }
  for (let x = 4; x < 38; x++) for (let y = 120; y < 123; y++) if (e_um(x, y) < 0.5) e_luz(R, x, y, tinte, 0.35);
  // el polvo sobre el códice (o.polvo)
  for (let j = 92; j < 98; j++) for (let i = 127; i <= 197; i++) if (e_um(i, j) < polvo * (1 - (97 - j) / 7) * 1.2) pset(i, j, h(i, j, 815) < 0.5 ? hex('#a8a49a') : hex('#c8c4b8'));
  // la telaraña del rincón (tiembla con el aire) y la araña que sube y baja por su hilo
  { const ax = 232, ay = 55, sw = Math.sin(t * 1.7) * 1.2;
    for (let k = 0; k < 5; k++) { const a = k / 4 * 1.5708, ex = ax - Math.cos(a) * 44, ey = ay + Math.sin(a) * 42; R.linea(ax, ay, Math.round(ex + sw * k * 0.3), Math.round(ey), hex('#b8b4ac'), 0); }
    for (let r = 8; r < 44; r += 8) for (let k = 0; k < 4; k++) { const a0 = k / 4 * 1.5708, a1 = (k + 1) / 4 * 1.5708; R.linea(Math.round(ax - Math.cos(a0) * r + sw), Math.round(ay + Math.sin(a0) * r), Math.round(ax - Math.cos(a1) * r + sw), Math.round(ay + Math.sin(a1) * r * 0.96), hex('#8a8680'), 0); }
    const sy = Math.round(70 + (Math.sin(t * 0.7) * 0.5 + 0.5) * 20), sx = 250; R.linea(sx, 55, sx, sy - 2, hex('#c8c4bc'));
    R.disco(sx, sy, 2, hex('#1a1210')); for (let i = -1; i <= 1; i += 2) for (let l = 0; l < 3; l++) { R.pset(sx + i * 3, sy - 1 + l, hex('#1a1210')); R.pset(sx + i * 4, sy - 2 + l * 2, hex('#1a1210')); } R.pset(sx - 1, sy - 1, hex('#5a4a3a')); }
  // el polvo que cae en la luz
  for (let k = 0; k < 18 + Math.round(polvo * 40); k++) { const y = 30 + (h(k, 1, 816) * 150 + t * (3 + h(k, 2, 816) * 3)) % 150, x = 14 + (y - 30) * 0.95 + h(k, 3, 816) * 62 + Math.sin(t * 0.8 + k) * 3; if (Math.sin(t * 1.2 + k) > -0.3 && !e_enVentEst(Math.round(x), Math.round(y), 6)) pset(Math.round(x), Math.round(y), k % 4 ? hex('#e8e0d0') : hex('#ffffff')); }
  return { codice: [162, 112] };
}
// el códice etíope grande, tumbado, para el plano de cerca (x, y: el centro de la base): la tapa de madera de arriba con
// su cuero repujado (una cruz etíope en relieve, sin letras), el bloque de hojas de pergamino ondulado por los siglos con
// sus capas, la tapa de abajo, el cosido del lomo a la derecha y la correa que lo ciñe
function e_codiceGrande(R, x, y) {
  const P = e_P, { rect, pset } = R, x0 = x - 36, x1 = x + 36, tapa = hex('#6a3a1e'), tapaL = hex('#9a5e32'), tapaS = hex('#4a2812'), tapaD = hex('#2e180a');
  rect(x0 - 1, y + 1, x1 + 3, y + 2, hex('#120a04'));   // la sombra en la balda
  rect(x0, y - 5, x1, y, tapaS); rect(x0, y - 5, x1, y - 5, tapa); rect(x0, y, x1, y, tapaD);   // la tapa de abajo
  for (let j = y - 21; j < y - 5; j++) for (let i = x0 + 2; i <= x1 - 3; i++) { const ond = Math.round(Math.sin(i / 9 + j * 0.3) * 0.6), cap = (j + ond) % 3;   // las hojas onduladas
    pset(i, j, cap === 0 ? P.perg2 : cap === 1 ? (h(i, j, 839) < 0.15 ? P.perg1 : P.perg0) : P.perg1); }
  for (let j = y - 21; j < y - 5; j++) { pset(x0 + 2, j, P.perg2); pset(x1 - 3, j, P.perg3); }
  for (let j = y - 31; j < y - 21; j++) for (let i = x0 - 1; i <= x1 + 1; i++) { const top = j === y - 31, frente = j >= y - 24;   // la tapa de arriba
    pset(i, j, top ? tapaL : frente ? (j === y - 22 ? tapaD : tapaS) : (e_vn(i / 4, j, 840) > 0.6 ? tapaL : tapa)); }
  for (let i = x0 + 8; i <= x1 - 8; i++) { pset(i, y - 29, tapaS); pset(i, y - 25, tapaL); }   // el marco repujado
  for (const [dx, dy] of [[0, 0], [-1, 0], [1, 0], [0, -1], [0, 1], [-2, 0], [2, 0], [-3, -1], [-3, 1], [3, -1], [3, 1]]) pset(x + dx * 2, y - 27 + dy, dx === 0 || Math.abs(dx) === 3 ? hex('#c89a4a') : tapaL);   // la cruz
  for (const cx of [x0 + 10, x1 - 12]) { rect(cx, y - 32, cx + 3, y + 1, hex('#3a2010')); rect(cx, y - 32, cx, y + 1, hex('#5a3a20')); rect(cx - 1, y - 14, cx + 4, y - 12, hex('#3a2010')); }   // la correa que lo ciñe
  for (let j = y - 30; j < y; j += 3) { pset(x1 + 1, j, hex('#e0c890')); pset(x1 + 2, j + 1, hex('#8a6a40')); }   // el cosido del lomo
}

// delante en la estantería: el canto de la balda de abajo un poco desenfocado (más oscuro) y nada que tape el códice
function e_estanteDelante(R, t, o) { for (let y = 174; y < 180; y++) for (let x = 0; x < 320; x++) if (e_um(x, y) < 0.6) e_luz(R, x, y, hex('#1a0e06'), 0.4); }

// una palmera datilera (x, suelo; a: alto) con el tronco anillado y las hojas que se mecen
function e_palmera(R, x, suelo, a, t, k = 0) {
  const P = e_P, { pset } = R, top = suelo - a, cur = (y) => Math.round(Math.sin((suelo - y) / a * 1.6) * a * 0.08);
  for (let y = top; y <= suelo; y++) { const xx = x + cur(y); pset(xx - 1, y, P.troncoS); pset(xx, y, (y - top) % 3 === 0 ? P.troncoS : P.tronco); pset(xx + 1, y, (y - top) % 3 === 0 ? P.tronco : hex('#9a7a52')); }
  const cx = x + cur(top), sw = Math.sin(t * 1.3 + k) * 1.5;
  for (let f = 0; f < 9; f++) { const a0 = -Math.PI + f / 8 * Math.PI + (f % 2) * 0.15, L = 13 + (f % 3) * 3;
    for (let i = 0; i < L; i++) { const u = i / L, xx = Math.round(cx + Math.cos(a0) * i + sw * u), yy = Math.round(top + Math.sin(a0) * i * 0.6 + u * u * 8);
      pset(xx, yy, u < 0.2 ? P.palmaS : P.palma); if (i % 2 === 0 && u > 0.2) { pset(xx, yy + 1, P.palmaS); pset(xx + (Math.cos(a0) > 0 ? -1 : 1), yy + 2, P.palma); } if (u > 0.3 && u < 0.7 && i % 3 === 0) pset(xx, yy - 1, P.palmaL); } }
  pset(cx - 1, top + 2, hex('#c86a2a')); pset(cx + 1, top + 2, hex('#a84a1a')); pset(cx, top + 3, hex('#c86a2a'));
}

// un falucho con su vela latina (x, y: la línea de flotación; d: hacia dónde va; s: escala) y su reflejo
function e_falucho(R, x, y, d, s, t) {
  const P = e_P, { pset, linea } = R; x = Math.round(x);
  for (let i = -10 * s; i <= 10 * s; i++) { const yy = y - Math.round((1 - (i / (10 * s)) ** 2) * 0) ; pset(x + i, yy, hex('#4a2e1a')); pset(x + i, yy - 1, Math.abs(i) < 9 * s ? hex('#7a4a2a') : hex('#4a2e1a')); if (Math.abs(i) < 8 * s) pset(x + i, yy + 1, hex('#3a2414')); }
  linea(x, y - 1, x, y - 16 * s, hex('#3a2414'));
  const bx = x - 8 * s * d, by = y - 3, tx = x + 6 * s * d, ty = y - 26 * s;   // la verga larga y la vela triangular
  for (let j = 0; j <= 20 * s; j++) { const u = j / (20 * s), x0 = Math.round(bx + (tx - bx) * u), y0 = Math.round(by + (ty - by) * u), x1 = x + Math.round(2 * d * s);
    linea(Math.min(x0, x1), y0, Math.max(x0, x1), y0, (Math.abs(x0 - x1) < 3 || u > 0.85) ? P.velaS : P.vela); }
  linea(Math.round(bx), by, Math.round(tx), ty, hex('#5a3a20'));
  pset(x - 4 * d, y - 3, hex('#3a3a6a')); pset(x - 4 * d, y - 4, hex('#c08060')); pset(x - 4 * d, y - 5, hex('#f0f0f0'));
  for (let j = 2; j < 8 * s; j++) for (let i = -6 * s; i <= 6 * s; i += 2) if (e_um(x + i, y + j) < 0.5 - j * 0.05) pset(x + i + Math.round(Math.sin(t * 3 + j) * 1), y + j, j < 4 ? hex('#3a4a5a') : hex('#c8c8c0'));
}

function e_ajmim(R, t, o) {
  const P = e_P, { pset, rect, linea } = R;
  const cerro = (x) => 46 + Math.round(e_vn(x / 40, 1, 820) * 10 + (x > 200 ? 4 : 0) + (x > 262 ? 6 : 0));
  const techo = []; for (let x = 0; x < 320; x++) techo[x] = cerro(x);
  e_fijo(R, 'ajmim', () => {
    const B = R.buf;
    e_degradado(R, 0, 74, [hex('#6aa2d2'), hex('#88b6da'), hex('#a8c8de'), hex('#d0d8d4'), hex('#ecdcbc'), hex('#f2d4a4')]);
    e_sol(R, 232, 26, 8, hex('#fff6d8'), hex('#ffe0a0'), 74);
    // los cerros del desierto con sus estratos, las bocas de las tumbas y los canchales
    for (let x = 0; x < 320; x++) { const c0 = cerro(x); for (let y = c0; y < 78; y++) { const est = (y + Math.round(e_vn(x / 25, 2, 821) * 3)) % 7, n = e_vn(x / 4, y / 10, 822), tal = y > 62 + e_vn(x / 9, 3, 823) * 6;
      let c = tal ? (n > 0.5 ? P.arenaL : P.arena) : est === 0 ? hex('#b88a60') : n > 0.7 ? hex('#c09468') : n < 0.25 ? hex('#ecc898') : hex('#dcb284'); if (y === c0) c = hex('#f0d0a0'); if (y < c0 + 3 && x > 272 && y < 48) c = hex('#dcb284'); B[y * 320 + x] = c; } }
    for (let k = 0; k < 16; k++) { const x = 10 + Math.round(h(k, 1, 824) * 300), y = cerro(x) + 6 + Math.round(h(k, 2, 824) * 8); rect(x, y, x + 2, y + 3, hex('#4a3020')); rect(x, y + 4, x + 2, y + 4, hex('#f0d0a0')); }
    // la orilla de enfrente: campos verdes, palmeras pequeñas, la aldea de adobe con palomares
    for (let y = 72; y < 82; y++) for (let x = 0; x < 320; x++) B[y * 320 + x] = y < 74 ? (e_um(x, y) < 0.5 ? hex('#c8b080') : hex('#8a9a5a')) : (h(x >> 2, y, 825) < 0.3 ? hex('#5a7a3a') : hex('#6a8a42'));
    for (let k = 0; k < 22; k++) { const x = Math.round(h(k, 1, 826) * 318), y = 76; rect(x, y - 6, x, y, hex('#5a4a30')); for (let i = -3; i <= 3; i++) pset(x + i, y - 6 + Math.abs(i) * 0.5, hex('#3e5a2a')); pset(x, y - 7, hex('#3e5a2a')); }
    for (let k = 0; k < 8; k++) { const x = 14 + k * 9, y = 80, a = 4 + (k % 3) * 2; rect(x, y - a, x + 7, y, P.adobe); rect(x + 5, y - a, x + 7, y, P.adobeS); rect(x, y - a, x + 7, y - a, hex('#e0b888')); pset(x + 2, y - 2, hex('#3a2a1a'));
      if (k % 3 === 1) { rect(x + 1, y - a - 6, x + 5, y - a, hex('#e8dcc0')); pset(x + 3, y - a - 7, hex('#e8dcc0')); for (let j = 0; j < 3; j++) pset(x + 2 + (j & 1), y - a - 5 + j * 2, hex('#6a5a4a')); } }
    // el Nilo: el reflejo de la orilla, el agua más clara a lo lejos, rizos fijos
    for (let y = 82; y < 114; y++) for (let x = 0; x < 320; x++) { const u = (y - 82) / 32; let c = e_um(x, y) < u ? P.nilo2 : e_um(x, y) < u + 0.4 ? P.nilo1 : P.nilo0;
      if (y < 85) c = e_um(x, y) < 0.5 ? hex('#4a6a4a') : P.nilo1; if (h(x >> 2, y, 827) < 0.06) c = P.niloL; B[y * 320 + x] = c; }
    // la orilla de barro con su borde mojado
    for (let x = 0; x < 320; x++) { const b = 112 + Math.round(e_vn(x / 15, 4, 828) * 4); for (let y = b; y < 126; y++) B[y * 320 + x] = y < b + 2 ? P.barroS : e_vn(x / 4, y / 2, 829) > 0.6 ? P.barroL : P.barro; }
    // la arena de la necrópolis: ondas, guijarros, cascos rojizos de cerámica, huellas
    for (let y = 124; y < 180; y++) for (let x = 0; x < 320; x++) { const n = e_vn(x / 10, y / 3, 830), ond = Math.sin(x / 6 + y * 0.9 + n * 4); B[y * 320 + x] = y < 126 ? P.arenaS : ond > 0.75 ? P.arenaL : ond < -0.8 ? P.arenaS : n > 0.68 ? P.arenaS : P.arena; }
    for (let k = 0; k < 90; k++) { const x = Math.round(h(k, 1, 831) * 319), y = 128 + Math.round(h(k, 2, 831) * 50), c = h(k, 3, 831) < 0.35 ? hex('#a8583a') : h(k, 3, 831) < 0.7 ? P.arenaD : hex('#f0e4c8'); rect(x, y, x + 1 + (y > 160 ? 1 : 0), y, c); pset(x, y + 1, P.arenaS); }
    // la escombrera y la zanja con sus paredes (la de la izquierda en sombra), la tierra del fondo
    for (let y = 112; y < 146; y++) for (let x = 270; x < 320; x++) { const top = 146 - Math.round(Math.sin(Math.min(1, (x - 270) / 46) * 1.57) * 30 + e_vn(x / 5, 1, 832) * 3); if (y >= top) B[y * 320 + x] = (x + y * 2) % 9 === 0 ? P.arenaS : y === top ? hex('#f4e0b8') : e_um(x, y) < 0.3 ? P.arenaS : P.arenaL; }
    rect(236, 142, 306, 172, P.arenaD); for (let y = 144; y < 156; y++) for (let x = 238; x < 305; x++) B[y * 320 + x] = (y + Math.round(e_vn(x / 9, 5, 835) * 2)) % 4 === 0 ? P.arenaD : e_um(x, y) < 0.3 ? P.arena : P.arenaS; rect(236, 141, 306, 142, P.arenaL); rect(236, 143, 306, 143, hex('#6a5038')); for (let y = 144; y < 172; y++) { const w = Math.round((172 - y) * 0.2); rect(238, y, 238 + w, y, hex('#5a4030')); rect(304 - w, y, 304, y, P.arenaS); }
    for (let y = 160; y < 172; y += 5) linea(244, y, 298, y, hex("#7a6046"), 3);
    rect(236, 172, 306, 173, P.arenaS);
    // el trípode de madera con su polea sobre la zanja
    linea(258, 146, 271, 108, hex('#6a4a2a')); linea(284, 146, 271, 108, hex('#6a4a2a')); linea(271, 108, 271, 140, hex('#5a3a20')); R.disco(271, 110, 2, hex('#3a2a1a')); pset(271, 110, hex('#9a8a6a'));
  });
  // ── la vida: nubes, aves, el agua, los faluchos, el cigoñal, las cañas, las palmeras, los obreros y el cesto
  e_nubes(R, t, techo, [hex('#fffaf0'), hex('#f4e8d8'), hex('#d4c4b8')], { y0: 16, y1: 38, k: 3, v: 0.8 });
  for (let k = 0; k < 4; k++) { const x = ((t * 14 + k * 9) % 380) - 30, y = 40 + k * 3 + Math.sin(t + k) * 2; e_ave(R, x, y, t, hex('#f4f0e8'), k); }   // garcetas
  { const a = t * 0.4, x = 150 + Math.cos(a) * 50, y = 30 + Math.sin(a) * 6; e_ave(R, x, y, t * 0.4, hex('#4a3020'), 7); }   // un milano
  for (let k = 0; k < 50; k++) { const y = 86 + Math.round(h(k, 1, 833) * 26), x = Math.round((h(k, 2, 833) * 320 + t * (3 + (y - 86) * 0.2)) % 320); if (Math.sin(t * 2 + k) > 0.2) { pset(x, y, P.niloL); pset(x + 1, y, P.niloL); if (k % 4 === 0) pset(x + 2, y, hex('#f0f4f0')); } }
  e_falucho(R, ((t * 6) % 420) - 50, 92, 1, 1, t); e_falucho(R, 370 - ((t * 4 + 200) % 420), 88, -1, 1, t); e_falucho(R, ((t * 9 + 260) % 460) - 70, 104, 1, 1.4, t);
  for (let x = 0; x < 320; x++) { const b = 112 + Math.round(e_vn(x / 15, 4, 828) * 4); if (Math.sin(x * 0.5 + t * 2) > 0.85) pset(x, b - 1, hex('#e0ecec')); }   // la espuma en la orilla
  // las palmeras y las cañas de la orilla
  e_palmera(R, 26, 124, 62, t, 0); e_palmera(R, 58, 122, 48, t, 1); e_palmera(R, 214, 124, 70, t, 2); e_palmera(R, 246, 120, 52, t, 3);
  for (let k = 0; k < 30; k++) { const x = 70 + Math.round(h(k, 1, 834) * 150), b = 116 + Math.round(e_vn(x / 15, 4, 828) * 4), hh = 5 + Math.round(h(k, 2, 834) * 6), s = Math.sin(t * 2 + x * 0.3) * 1.2;
    R.linea(x, b, Math.round(x + s), b - hh, k % 2 ? hex('#6a8a3a') : hex('#4a6a2a')); if (k % 3 === 0) pset(Math.round(x + s), b - hh - 1, hex('#c8a860')); }
  // el cigoñal (shaduf): la pértiga que bascula, el cubo que baja al agua y el hombre que tira
  { const px = 128, py = 104, a = Math.sin(t * 0.9) * 0.35, L1 = 18, L2 = 10, ex = px + Math.cos(Math.PI * 0.85 + a) * L1, ey = py + Math.sin(Math.PI * 0.85 + a) * L1 * -1;
    linea(px - 3, 122, px, py, hex('#5a3a20')); linea(px + 3, 122, px, py, hex('#5a3a20'));
    const bx = px - Math.cos(Math.PI * 0.85 + a) * L2, by = py + Math.sin(Math.PI * 0.85 + a) * L2; linea(Math.round(ex), Math.round(ey), Math.round(bx), Math.round(by), hex('#7a5a36'));
    R.disco(Math.round(bx), Math.round(by), 2, hex('#7a5a3a'));   // el contrapeso de barro
    const cy = Math.round(ey + 14); linea(Math.round(ex), Math.round(ey), Math.round(ex), cy, hex('#3a2a1a')); rect(Math.round(ex) - 1, cy, Math.round(ex) + 1, cy + 2, hex('#4a3020'));
    const hx = Math.round(ex) + 4, hy = 122; rect(hx, hy - 8, hx + 2, hy - 2, hex('#e8e4dc')); rect(hx, hy - 11, hx + 2, hy - 9, hex('#9a6a44')); pset(hx + 1, hy - 12, hex('#f0f0f0')); linea(hx, hy - 7, Math.round(ex) + 1, cy - 2, hex('#9a6a44')); rect(hx, hy - 1, hx, hy, hex('#6a4a30')); rect(hx + 2, hy - 1, hx + 2, hy, hex('#6a4a30')); }
  // el burro con alforjas junto a la palmera, que mueve la cola y la oreja
  { const bx = 84, by = 128, g = hex('#8a8078'), gS = hex('#6a6058'); rect(bx, by - 8, bx + 12, by - 4, g); rect(bx, by - 8, bx + 12, by - 8, hex('#aaa098')); rect(bx + 12, by - 11, bx + 15, by - 7, g); pset(bx + 15, by - 7, gS); pset(bx + 13, by - 12 - (Math.sin(t * 1.3) > 0.7 ? 1 : 0), gS); pset(bx + 12, by - 12, gS);
    for (const lx of [bx + 1, bx + 3, bx + 9, bx + 11]) rect(lx, by - 3, lx, by, gS); rect(bx + 3, by - 9, bx + 9, by - 3, hex('#a87a3a')); rect(bx + 3, by - 9, bx + 9, by - 9, hex('#c89a4a'));
    const c = Math.sin(t * 3) > 0 ? 1 : -1; pset(bx - 1, by - 7, gS); pset(bx - 1 - (c > 0 ? 1 : 0), by - 6, gS); pset(bx - 2, by - 5, gS); }
  // la excavación: el obrero que cava al fondo de la zanja, el cesto que sube y baja, los que acarrean a la escombrera
  { const pico = Math.sin(t * 4) > 0, x = 252, y = 168; rect(x, y - 8, x + 3, y, hex('#e8e4dc')); rect(x, y - 11, x + 3, y - 9, hex('#8a5a3a')); rect(x, y - 12, x + 3, y - 12, hex('#f4f4f4'));
    if (pico) { linea(x + 3, y - 8, x + 8, y - 14, hex('#6a4a2a')); linea(x + 6, y - 15, x + 10, y - 13, hex('#5a5a62')); } else { linea(x + 3, y - 6, x + 9, y - 2, hex('#6a4a2a')); linea(x + 8, y - 1, x + 10, y - 4, hex('#5a5a62')); }
    if (!pico) for (let k = 0; k < 3; k++) pset(x + 9 + k, y - 3 - k, P.arenaL); }
  { const u = (Math.sin(t * 0.8) + 1) / 2, cy = Math.round(160 - u * 28); linea(271, 112, 271, cy - 3, hex('#3a2a1a')); rect(268, cy - 2, 274, cy + 3, hex('#b08a4a')); rect(268, cy - 2, 274, cy - 2, hex('#d0aa60')); for (let x = 268; x <= 274; x += 2) pset(x, cy + 1, hex('#8a6a3a')); pset(271, cy - 3, P.arenaL); }
  for (let k = 0; k < 2; k++) { const u = (t * 0.06 + k * 0.5) % 1, ida = u < 0.5, v = ida ? u * 2 : (1 - u) * 2, x = Math.round(lerp(232, 300, v)), y = Math.round(lerp(140, 128, v)), p = Math.floor(t * 5 + k) % 2, dir = ida ? 1 : -1;
    rect(x, y - 8, x + 3, y - 2, k ? hex('#4a6a9a') : hex('#e8e4dc')); rect(x, y - 11, x + 3, y - 9, hex('#8a5a3a')); rect(x + p, y - 1, x + p, y, hex('#6a4a30')); rect(x + 3 - p, y - 1, x + 3 - p, y, hex('#6a4a30'));
    if (ida) { rect(x - 1, y - 15, x + 4, y - 12, hex('#b08a4a')); rect(x - 1, y - 15, x + 4, y - 15, P.arenaL); pset(x + (dir > 0 ? 3 : 0), y - 9, hex('#6a3a22')); } else pset(x + (dir > 0 ? 3 : 0), y - 10, hex('#f4f4f4')); }
  // un francés pequeño con salacot que anota junto a la escombrera, bajo su sombrilla
  { const x = 300, y = 128; rect(x, y - 9, x + 3, y, hex('#d8d0b8')); rect(x, y - 12, x + 3, y - 10, hex('#e0aa80')); rect(x - 1, y - 14, x + 4, y - 13, hex('#f0e8d0')); pset(x - 1, y - 6 + (Math.sin(t * 3) > 0 ? 1 : 0), hex('#3a2a1a')); }
  // el pequeño códice que sale de la tierra
  let cy = null;
  if (o.codice != null) { const u = Math.max(0, Math.min(1, o.codice)), x = 206; cy = Math.round(168 - u * 14);
    rect(x - 11, 152, x + 11, 157, P.arenaD); rect(x - 10, 152, x + 10, 152, hex('#6a5038')); rect(x - 12, 151, x + 12, 151, P.arenaL); rect(x - 11, 158, x + 11, 158, P.arenaL);   // el hoyo
    // el códice de pergamino, de pie y un poco ladeado: la tapa de piel clara con su marco, el canto de las hojas y el lomo
    R.recorte([0, 0, 319, u >= 1 ? 179 : 156]);
    for (let j = -1; j < 14; j++) for (let i = -8; i <= 8; i++) pset(x + i + (j < 7 ? 1 : 0), cy - 14 + j, P.perg4);   // el contorno oscuro
    for (let j = 0; j < 14; j++) for (let i = -7; i <= 7; i++) { const xx = x + i + (j < 7 ? 1 : 0), yy = cy - 14 + j;
      pset(xx, yy, i === -7 ? P.perg3 : i >= 5 ? ((yy & 1) ? P.perg0 : P.perg2) : j === 0 ? P.perg0 : (i === -5 || i === 3 || j === 2 || j === 11) ? P.perg2 : h(xx, yy, 841) < 0.12 ? P.perg2 : P.perg1); }
    pset(x - 1, cy - 8, C.tintaR); pset(x, cy - 8, P.perg3); pset(x - 1, cy - 7, P.perg3);
    R.recorte(null); if (u >= 1) rect(x - 7, cy, x + 8, cy, P.arenaD);
    if (u > 0 && u < 1) for (let k = 0; k < 6; k++) { const a = t * 3 + k, r = 4 + ((t * 6 + k * 3) % 8); pset(Math.round(x + Math.cos(a) * r), Math.round(154 - Math.abs(Math.sin(a)) * r * 0.5), P.arenaL); }
    if (u > 0.6) for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283 + t, r = 10 + Math.sin(t * 4 + k) * 2; if (Math.sin(t * 5 + k * 1.3) > 0.2) pset(Math.round(x + Math.cos(a) * r * 1.3), Math.round(cy - 6 + Math.sin(a) * r * 0.8), k & 1 ? hex('#fff6c0') : hex('#e8c060')); } }
  return { codice: [206, cy ?? 156], zanja: [271, 157], suelo: 150 };
}

// delante en Ajmim: cestos de palma y una azada clavada en las esquinas de abajo
function e_ajmimDelante(R, t, o) {
  const { rect, pset, linea } = R, cesto = (x, y, w, a) => { for (let j = 0; j < a; j++) { const ww = Math.round(w / 2 - j * 0.15); for (let i = -ww; i <= ww; i++) pset(x + i, y - j, (i + j * 2) % 4 === 0 ? hex('#8a6a3a') : j === a - 1 ? hex('#d8b870') : Math.abs(i) > ww - 2 ? hex('#9a7a42') : hex('#b8944e')); } rect(x - w / 2 + 2, y + 1, x + w / 2 - 2, y + 1, hex('#5a4028')); };
  cesto(14, 178, 22, 12); cesto(34, 179, 16, 9); cesto(306, 177, 22, 13);
  for (let k = 0; k < 5; k++) pset(10 + k * 2, 165, hex('#f0e4c8'));
  linea(286, 179, 296, 150, hex('#7a5a36')); linea(287, 179, 297, 150, hex('#5a3a20')); rect(293, 146, 301, 150, hex('#6a6a72')); rect(293, 146, 301, 146, hex('#9a9aa2'));
}

// la paleta de las piezas y de las pausas (pergamino, tinta, cuero, madera, oro, el calendario, la tarta, las nubes, las
// biblias, los trajes de las letras, la librería, el móvil)
const F_PZ = pal({
  k: '#1a1424', blanco: '#fffaf0', negro: '#000000',
  perg: '#ecdcb0', pergL: '#faf0d0', pergS: '#cdb488', pergD: '#9a8058', tinta: '#2a1e18', tintaR: '#b02a24', tintaRL: '#e05a40',
  cuero: '#6e3c1e', cueroL: '#93562e', cueroS: '#4c2913', cueroD: '#2e170a', cordon: '#d8b47a', cordonS: '#8a6a40',
  mad: '#9a6a3a', madL: '#c48c52', madS: '#6a4424', madD: '#3e2814',
  oro: '#e8b830', oroL: '#fff0a0', oroS: '#a87a18', fuego: '#ffb040',
  frag: '#a8845a', fragL: '#c8a676', fragS: '#7a5a3a', fragD: '#4e3624', fragT: '#2a1a10',
  rojo: '#d23c30', rojoL: '#f47058', rojoS: '#8a2420', azul: '#3a6ec0', azulL: '#6a9ae0', azulS: '#2a4a8a',
  verde: '#3a8a5a', verdeL: '#6ab47a', verdeS: '#24603c', morado: '#7a4aa8', moradoL: '#a87ad0', moradoS: '#4e2e72',
  plata: '#c8ccd8', plataL: '#f4f6fa', plataS: '#868a98', plataD: '#565a68',
  sol: '#ffd84a', solL: '#fff6c0', solS: '#f09a2a',
  bizc: '#e8b860', bizcS: '#b8843a', nata: '#fff6e8', nataS: '#e6d6c0', rosa: '#f4a8bc', rosaL: '#ffd0dc', rosaS: '#c8708a', cereza: '#d02838', vela: '#e8eeff', velaS: '#a8b0d8',
  nubeG: '#9aa4b8', nubeGL: '#d4dce8', nubeGS: '#6a7488', gota: '#8ad0f4', gotaL: '#d8f2ff',
  negra: '#3c3848', negraL: '#5e5a70', negraS: '#24202e', negraD: '#141218', rayo: '#fff4a0',
  hoja: '#e07a2a', hojaS: '#a84a1a', copo: '#eef8ff', copoS: '#8ab4dc', flor: '#f070a8', florS: '#b04070', tallo: '#4a9a3a',
  // las seis tapas de las biblias (negra, granate, azul, verde, marrón) y el cuero etíope
  tN: '#2e2a36', tNL: '#4a4656', tNS: '#1c1a22', tG: '#8a2630', tGL: '#b0404a', tGS: '#5a1620',
  tA: '#2a4a8a', tAL: '#4a6ab0', tAS: '#1a305e', tV: '#2a6a4a', tVL: '#4a8a66', tVS: '#1a4a32', tM: '#7a4a2a', tML: '#a06a40', tMS: '#4e2e18',
  // el libro de recetas (tela verde agua) y la mancha
  rec: '#4aa0a0', recL: '#7ac8c0', recS: '#2a7070', mancha: '#8a5a2e', manchaS: '#6a3e1a', manchaL: '#aa7a48',
  // los años 80: la foto desvaída, el fondo de láser, la chaqueta de hombreras
  ochenta: '#e8c8a0', laserR: '#f06ab0', laserA: '#40c8d8', laserM: '#6a3a9a', chaq: '#3ab8c0', chaqL: '#7ae0e0', chaqS: '#1e7a88',
  // la pantalla (la red de puntos) y el móvil
  scr: '#0e1a2e', scrL: '#1e3a5a', nodo: '#6af0c0', nodoS: '#2a8a6a', carc: '#2a2a34', carcL: '#4a4a5a', carcS: '#16161e',
  angel: '#e8f0ff', angelS: '#a8b8e8', noche: '#141a3e', noche2: '#2e2460', noche3: '#4a2e6a',
  hueso: '#f0ead8', huesoS: '#c8bc9e', arena: '#e0b47a', arenaS: '#b88a52', arenaL: '#f0cc94', cielo: '#8ac0e8', cieloL: '#c0e0f4',
  ocaso: '#f08a4a', ocasoL: '#f8c070', ocasoR: '#c05a7a', silueta: '#2a2234', siluetaL: '#5a3a4a',
  cuadro: '#c4c8d4', cuadroL: '#eef0f4',
  // la gente pequeña de la cola (ropa, pelo, piel)
  piel: '#e8b088', pielS: '#b87a58', pielB: '#a8724a', pelo: '#3a2618', peloR: '#a8502a', peloG: '#8a8a8a',
});

// limita a 0–1
const f_pzCl = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

// suaviza 0–1 (entra y sale despacio)
const f_pzSuave = (u) => { u = f_pzCl(u); return u * u * (3 - 2 * u); };

// mezcla dos colores empaquetados (a = 0: c; a = 1: d)
const f_pzMez = (c, d, a) => { a = f_pzCl(a); const ch = (q) => Math.round(((c >>> q) & 255) * (1 - a) + ((d >>> q) & 255) * a); return ((255 << 24) | (ch(16) << 16) | (ch(8) << 8) | ch(0)) >>> 0; };

// la trama ordenada 4 × 4 (umbral 0–1)
const F_PZB = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

const f_pzU = (x, y) => (F_PZB[(y & 3) * 4 + (x & 3)] + 0.5) / 16;

// f_pzRR: una vista de R en la que R.rect pinta con pset y respeta R.recorte (todo lo demás es el mismo R)
const F_PZRR = new WeakMap();

function f_pzRR(R) {
  if (R.__pzRR) return R;
  let q = F_PZRR.get(R);
  if (!q) { q = Object.create(R); q.__pzRR = true; q.rect = (x0, y0, x1, y1, c) => { for (let yy = Math.round(Math.min(y0, y1)); yy <= Math.round(Math.max(y0, y1)); yy++) for (let xx = Math.round(Math.min(x0, x1)); xx <= Math.round(Math.max(x0, x1)); xx++) R.pset(xx, yy, c); }; F_PZRR.set(R, q); }
  return q;
}

// la rejilla de casillas de s px con origen en (x0, y0): P casilla, r rectángulo, d disco, l línea, sombra en el suelo
// (tramada, centrada en la casilla cx, de semiancho w), tine (oscurece o tiñe una casilla mezclando con lo que hay)
function f_pzGrilla(R, x0, y0, s) {
  const P = (a, b, c) => R.rect(x0 + Math.round(a) * s, y0 + Math.round(b) * s, x0 + Math.round(a) * s + s - 1, y0 + Math.round(b) * s + s - 1, c);
  const r = (a0, b0, a1, b1, c) => { for (let b = Math.round(Math.min(b0, b1)); b <= Math.round(Math.max(b0, b1)); b++) for (let a = Math.round(Math.min(a0, a1)); a <= Math.round(Math.max(a0, a1)); a++) P(a, b, c); };
  const d = (cx, cy, rr, c) => { for (let j = Math.floor(-rr); j <= rr; j++) for (let i = Math.floor(-rr); i <= rr; i++) if (i * i + j * j <= rr * rr + rr * 0.6) P(Math.round(cx) + i, Math.round(cy) + j, c); };
  const l = (a0, b0, a1, b1, c) => { a0 = Math.round(a0); b0 = Math.round(b0); a1 = Math.round(a1); b1 = Math.round(b1); const dx = Math.abs(a1 - a0), dy = -Math.abs(b1 - b0), sx = a0 < a1 ? 1 : -1, sy = b0 < b1 ? 1 : -1; let e = dx + dy; for (;;) { P(a0, b0, c); if (a0 === a1 && b0 === b1) break; const e2 = 2 * e; if (e2 >= dy) { e += dy; a0 += sx; } if (e2 <= dx) { e += dx; b0 += sy; } } };
  const tine = (a, b, c, al) => { for (let q = 0; q < s * s; q++) { const px = x0 + Math.round(a) * s + (q % s), py = y0 + Math.round(b) * s + Math.floor(q / s); R.pset(px, py, f_pzMez(R.pget(px, py), c, al)); } };
  const sombra = (cx, w, hh = 2) => { for (let j = 0; j <= hh; j++) for (let i = -w; i <= w; i++) if ((i / w) ** 2 + (j / (hh + 0.5)) ** 2 <= 1) for (let q = 0; q < s * s; q++) { const px = x0 + (cx + i) * s + (q % s), py = y0 + j * s + Math.floor(q / s) - s; if (((px + py) & 1) === 0) R.pset(px, py, f_pzMez(R.pget(px, py), F_PZ.k, 0.45)); } };
  // la tinta de una casilla: a escala 1, la casilla entera; a escala 2 o más, trazos finos (letras que no se leen)
  const tinta = (a, b, c, k = 0) => { if (s === 1) return P(a, b, c); for (let q = 0; q < s * s; q++) { const i = q % s, j = Math.floor(q / s), px = x0 + Math.round(a) * s + i, py = y0 + Math.round(b) * s + j; if ((px & 3) === 3) continue; if (h(px, py, 900 + k) > (j === 0 ? 0.12 : j === s - 1 ? 0.62 : 0.3)) R.pset(px, py, c); } };
  return { P, r, d, l, tine, sombra, tinta, s, x0, y0, X: (a) => x0 + a * s, Y: (b) => y0 + b * s };
}

// un dibujo pequeño de filas de caracteres (cada carácter, un color del mapa; '.' transparente), con su esquina en (a, b)
function f_pzSprite(G, a, b, filas, mapa) { for (let j = 0; j < filas.length; j++) for (let i = 0; i < filas[j].length; i++) { const c = mapa[filas[j][i]]; if (c !== undefined) G.P(a + i, b + j, c); } }

// el halo cálido tramado con rayos que giran (detrás de lo que brilla): radio r en px, b 0–1
function f_pzHalo(R, cx, cy, r, b, t) {
  const P = F_PZ;
  for (let y = Math.max(0, cy - r); y <= Math.min(179, cy + r); y++) for (let x = Math.max(0, cx - r); x <= Math.min(319, cx + r); x++) {
    const d = Math.hypot(x - cx, y - cy) / r; if (d >= 1) continue;
    const an = Math.atan2(y - cy, x - cx), ray = 0.55 + 0.45 * Math.cos(an * 8 + t * 0.9);
    const a = (1 - d) * (1 - d) * b * (0.6 + 0.5 * ray) * 3 + (f_pzU(x, y) - 0.5) * 0.5, n = Math.floor(a);
    if (n >= 1) R.pset(x, y, f_pzMez(R.pget(x, y), n >= 3 ? P.oroL : P.fuego, Math.min(3, n) * 0.15));
  }
}

// un destello de cuatro puntas que parpadea
function f_pzDestello(G, a, b, t, k, c, cL) { const f = Math.sin(t * 5 + k * 2.3); if (f < 0) return; G.P(a, b, cL); if (f > 0.5) { G.P(a - 1, b, c); G.P(a + 1, b, c); G.P(a, b - 1, c); G.P(a, b + 1, c); } }

// la tapa de un códice de a0 a a1 (filas -22/-20 a -1): cuero con marco gofrado y la cruz etíope si cabe (det), los
// cordones del lomo y la correa que cuelga; cerrado: con el canto de las hojas a la derecha (filas -20 a -1)
function f_pzTapaCodice(G, a0, a1, t, k, det) {
  const P = F_PZ, cerr = a0 === -8 && a1 === 7, b0 = cerr ? -20 : -22;
  G.r(a0, b0, a1, -1, P.k);
  const ca = cerr ? a1 - 2 : a1 - 1;   // el último a de cuero
  if (cerr) for (let b = b0 + 1; b <= -2; b++) { G.P(a1 - 1, b, (b & 1) ? P.perg : P.pergS); G.P(a1, b, P.cueroS); }
  for (let b = b0 + 1; b <= -2; b++) for (let a = a0 + 1; a <= ca; a++) {
    let c = h(a, b, 31 + k) > 0.82 ? P.cueroS : h(a, b, 37 + k) > 0.9 ? P.cueroL : P.cuero;
    if (a === a0 + 1 || b === b0 + 1) c = P.cueroL; else if (a === ca || b === -2) c = P.cueroS;
    if (det) {
      const fa = a0 + 3, fb = ca - 2, fy0 = b0 + 3, fy1 = -4;
      if ((a === fa || a === fb) && b >= fy0 && b <= fy1 && (b & 1)) c = P.cueroD;
      if ((b === fy0 || b === fy1) && a >= fa && a <= fb && (a & 1)) c = P.cueroD;
    }
    G.P(a, b, c);
  }
  if (det) {
    // la cruz etíope gofrada (hundida, con su luz abajo a la derecha) y sus remates de tres puntos
    const ac = Math.round((a0 + 1 + ca) / 2), bc = Math.round((b0 - 2) / 2);
    for (let d = -2; d <= 2; d++) { G.P(ac + 1, bc + d + 1, P.cueroL); G.P(ac + d + 1, bc + 1, P.cueroL); }
    for (let d = -2; d <= 2; d++) { G.P(ac, bc + d, P.cueroD); G.P(ac + d, bc, P.cueroD); }
    for (const [i, j] of [[0, -3], [0, 3], [-3, 0], [3, 0]]) { G.P(ac + i, bc + j, P.cueroD); if (i) { G.P(ac + i, bc - 1, P.cueroD); G.P(ac + i, bc + 1, P.cueroD); } else { G.P(ac - 1, bc + j, P.cueroD); G.P(ac + 1, bc + j, P.cueroD); } }
    G.P(ac - 1, bc - 1, P.cueroD); G.P(ac + 1, bc + 1, P.cueroD); G.P(ac - 1, bc + 1, P.cueroD); G.P(ac + 1, bc - 1, P.cueroD);
  }
  if (cerr) {
    // los cordones de la costura que asoman por el lomo y la correa de cuero que cuelga del canto y se mece
    for (const b of [-17, -13, -8, -4]) { G.P(a0, b, P.cordon); G.P(a0 - 1, b, P.cordonS); }
    const sw = Math.round(Math.sin(t * 2.2 + k) * 1.1);
    G.l(a1, -11, a1 + 2, -9, P.cueroS); G.l(a1 + 2, -9, a1 + 2 + sw, -5, P.cueroS); G.P(a1 + 2 + sw, -4, P.cordon);
  }
}

// una hoja de pergamino (a0–a1, b0–b1) del códice abierto; lado 1: el pliegue a la izquierda (hoja derecha), -1: a la
// derecha. Curvada hacia el pliegue, con el canto de las hojas fuera, manchas de la piel, dos columnas de renglones
// (rojos el primero y el quinto) y, con harag, la banda de colores arriba
function f_pzHoja(G, a0, a1, b0, b1, lado, k, br, harag, R = null) {
  const P = F_PZ, W = a1 - a0 + 1;
  for (let b = b0; b <= b1; b++) for (let a = a0; a <= a1; a++) {
    const dg = lado > 0 ? a - a0 : a1 - a, dout = lado > 0 ? a1 - a : a - a0;
    if (b === b0 && (dg < 2 || dout === 0)) continue;   // la hoja se curva: las esquinas de arriba bajan
    let c = h(a, b, k + 7) > 0.88 ? P.pergL : h(a, b, k + 8) > 0.93 ? P.pergS : P.perg;
    if (b === b0 || (b === b0 + 1 && dg < 2)) c = P.pergL;
    if (dg === 0) c = P.pergD; else if (dg === 1) c = ((a + b) & 1) ? P.pergS : c;
    if (dout === 0) c = (b & 1) ? P.pergS : P.perg;
    if (b === b1) c = f_pzMez(c, P.pergS, 0.6);
    if (br > 0) c = f_pzMez(c, P.pergL, br * 0.55);
    G.P(a, b, c);
  }
  if (W < 8) return;
  const x0 = lado > 0 ? a0 + 3 : a0 + 2, x1 = lado > 0 ? a1 - 2 : a1 - 3, dos = x1 - x0 >= 9, mid = Math.round((x0 + x1) / 2);
  let r0 = b0 + 2;
  if (harag) { for (let a = x0; a <= x1; a++) { G.P(a, b0 + 2, [P.rojo, P.oro, P.verde, P.azul][(a - x0) & 3]); G.P(a, b0 + 3, ((a - x0) & 1) ? P.tinta : P.oro); } r0 = b0 + 5; }
  // los renglones, en px y no en casillas: trazos de 1 px de alto (a escala 2 o más, con algún px de grueso debajo y algún
  // rasgo que sube), en tinta algo desvaída sobre el pergamino, partidos en palabras de 2–6 px con huecos de 1–2 px; rojos
  // el primero y el quinto. Así se leen como escritura menuda y nunca como letras sueltas
  if (!R) return;
  const s = G.s, paso = s === 1 ? 2 : s + 1, py0 = G.Y(r0), py1 = G.Y(b1 - 1) + s - 1;
  for (let py = py0, r = 0; py <= py1 - (s > 1 ? 1 : 0); py += paso, r++) {
    const ink = f_pzMez((r === 0 || r === 4) ? P.tintaR : P.tinta, P.perg, (r === 0 || r === 4) ? 0.15 : 0.3 + br * 0.3), fino = f_pzMez(ink, P.perg, 0.5);
    for (const [c0, c1] of dos ? [[x0, mid - 1], [mid + 1, x1]] : [[x0, x1]]) {
      const qx0 = G.X(c0), qx1 = G.X(c1) + s - 1, fin = py + paso > py1 - (s > 1 ? 1 : 0) ? qx0 + Math.round((qx1 - qx0) * (0.35 + h(c0, r, k + 3) * 0.4)) : qx1;
      let x = qx0 + (h(r, c0, k + 13) > 0.7 ? 1 : 0), pal = 0;
      while (x <= fin) {
        const lar = 2 + Math.floor(h(x, py, k + 11 + pal) * (s === 1 ? 4 : 5)), hueco = s === 1 ? 1 : 1 + (h(pal, py, k + 12) > 0.6 ? 1 : 0);
        for (let q = 0; q < lar && x + q <= fin; q++) { const px = x + q;
          R.pset(px, py, ink);
          if (s > 1 && h(px, py, k + 14) > 0.62) R.pset(px, py + 1, fino);
          else if (s > 1 && h(px, py, k + 15) > 0.93) R.pset(px, py - 1, fino); }
        x += lar + hueco; pal++;
      }
    }
  }
}

// un rollo de pie (centro c, cuerpo de rb0 a rb1) con la vara que lo atraviesa y sus pomos torneados
function f_pzRolloPie(G, c, rb0, rb1, lado) {
  const P = F_PZ, CO = [P.pergS, P.pergL, P.perg, P.perg, P.pergS];
  G.r(c - 3, rb0, c + 3, rb1, P.k);
  for (let b = rb0 + 1; b <= rb1 - 1; b++) for (let i = -2; i <= 2; i++) { let col = CO[i + 2]; if (((b - rb0) % 4 === 0) && Math.abs(i) === 2) col = P.pergD; if (i === -lado * 2 && (b & 1)) col = P.pergD; G.P(c + i, b, col); }
  // las vueltas de la piel en la boca de arriba y de abajo
  [P.pergS, P.perg, P.pergD, P.perg, P.pergS].forEach((col, i) => { G.P(c - 2 + i, rb0 + 1, col); });
  // la vara: el eje y los pomos (arriba dos filas, abajo una), con su luz
  G.P(c, rb0 - 1, P.madS); G.P(c - 1, rb0 - 1, P.k); G.P(c + 1, rb0 - 1, P.k);
  G.r(c - 2, rb0 - 4, c + 2, rb0 - 2, P.k); G.P(c - 1, rb0 - 3, P.madL); G.P(c, rb0 - 3, P.mad); G.P(c + 1, rb0 - 3, P.madS); G.P(c, rb0 - 4, P.k); G.P(c, rb0 - 5, P.k); G.P(c, rb0 - 4, P.madL);
  G.P(c, rb1 + 1, P.madS); G.P(c - 1, rb1 + 1, P.k); G.P(c + 1, rb1 + 1, P.k);
  G.r(c - 2, rb1 + 2, c + 2, rb1 + 2, P.k); G.P(c - 1, rb1 + 2, P.madL); G.P(c, rb1 + 2, P.mad); G.P(c + 1, rb1 + 2, P.madS);
}

// el rollo pequeño, cerrado y tumbado, para la mano (11 × 4 casillas, centrado en x, y)
function f_pzRolloMini(G, X0, Y0, s, t) {
  const P = F_PZ;
  G.r(-5, -2, 5, 1, P.k);
  for (let a = -4; a <= 4; a++) { G.P(a, -1, P.pergL); G.P(a, 0, P.pergS); }
  G.P(-5, -1, P.perg); G.P(-5, 0, P.pergD); G.P(5, -1, P.perg); G.P(5, 0, P.pergD);
  G.P(0, -1, P.cuero); G.P(0, 0, P.cueroS); G.P(Math.round(Math.sin(t * 3) * 0.6), 1, P.cueroS);
  return { centro: [X0, Y0], arriba: [X0, Y0 - 2 * s] };
}

// el número grande de la pausa (o.numero: sin poner, cuando llega su momento —auto—; true, siempre; false, nunca)
const f_pzNumero = (R, o, auto, txt, x, y, tam = 16) => { if (o.numero === false || (o.numero !== true && !auto)) return false; R.numero(txt, Math.round(x), Math.round(y), { centro: true, tam }); return true; };

// un bloque de madera en la rejilla (contorno, veta ondulada, canto de arriba con luz, abajo y derecha en sombra)
function f_pzMadera(G, a0, b0, a1, b1, k = 0) {
  const P = F_PZ;
  G.r(a0, b0, a1, b1, P.k);
  for (let b = b0 + 1; b <= b1 - 1; b++) for (let a = a0 + 1; a <= a1 - 1; a++) {
    const v = Math.sin(a * 0.42 + b * 1.9 + Math.sin(a * 0.15 + k) * 2.4 + k * 1.3);
    let c = v > 0.84 ? P.madS : v < -0.92 ? P.madL : P.mad;
    if (h(a, b, 600 + k) > 0.965) c = P.madD;
    if (b === b0 + 1) c = P.madL; else if (b === b1 - 1) c = P.madS;
    if (a === a1 - 1 && b > b0 + 1) c = P.madS;
    G.P(a, b, c);
  }
}

// los 7 colores de los días [sombra, cuerpo, luz]
const F_PZDIAS = [['#a83a2e', '#e05a48', '#f88a74'], ['#b8641e', '#f0963a', '#ffc070'], ['#b89a1e', '#f0d040', '#fff08a'], ['#2e7a3a', '#5ab45a', '#90da80'], ['#2a6a9a', '#48a6d8', '#8ad0f0'], ['#3a3a8a', '#5a66c8', '#8a96e8'], ['#6a2e7a', '#a05ab8', '#cc8ae0']].map((v) => v.map(hex));

// los cuatro iconos de las estaciones (5 × 5): sol, hoja, copo, flor
const F_PZEST = [
  [['.o.o.', 'ooooo', '.ooo.', 'ooooo', '.o.o.'], { o: F_PZ.solS }],
  [['...hh', '..hhh', '.hhh.', 'hhs..', 's....'], { h: F_PZ.hoja, s: F_PZ.hojaS }],
  [['c.c.c', '.ccc.', 'ccccc', '.ccc.', 'c.c.c'], { c: F_PZ.copoS }],
  [['.f.f.', 'ffoff', '.fff.', '..v..', '.vv..'], { f: F_PZ.flor, o: F_PZ.sol, v: F_PZ.tallo }],
];

// CALENDARIO · el anillo de 52 semanas, las estaciones, el sol que se queda atrás y la tarta que resbala
function f_pzCalendario(R, G, t, o, x, y, s) {
  const P = F_PZ, cy = -24, Ro = 18, Ri = 13, Rs = 22, giro = o.giro ?? 0, rot = giro * Math.PI * 2;
  const conTarta = o.tarta != null, tar = f_pzCl(o.tarta ?? 0), NA = 6, uu = tar * NA, ia = Math.min(NA, Math.floor(uu)), fa = tar >= 1 ? 0 : uu - ia;
  const est = ((ia + f_pzSuave(fa * 1.6)) / NA) * (Math.PI / 2);   // cuánto han resbalado las estaciones
  G.sombra(0, 15, 2);
  // el pie: la peana y el mástil
  f_pzMadera(G, -12, -4, 12, -1, 3); f_pzMadera(G, -2, cy + Ro - 1, 2, -4, 5);
  G.P(-11, -2, P.oroS); G.P(11, -2, P.oroS);
  // la órbita del sol (punteada) y el sol, que se queda atrás un poco en cada vuelta
  for (let q = 0; q < 120; q += 3) { const an = q / 120 * Math.PI * 2; G.P(Math.round(Math.cos(an) * Rs), Math.round(cy + Math.sin(an) * Rs), (q % 6) ? P.oroS : P.oro); }
  const aSol = -Math.PI / 2 + rot - giro * 0.6, sx = Math.round(Math.cos(aSol) * Rs), sy = Math.round(cy + Math.sin(aSol) * Rs);
  for (let q = 0; q < 8; q++) { const an = q / 8 * Math.PI * 2 + t * 0.8, L = 4.4 + (q & 1) * 0.8 + Math.sin(t * 4 + q) * 0.4; G.P(sx + Math.round(Math.cos(an) * L), sy + Math.round(Math.sin(an) * L), P.solS); }
  G.d(sx, sy, 3, P.solS); G.d(sx, sy, 2, P.sol); G.P(sx - 1, sy - 1, P.solL); G.P(sx, sy - 1, P.solL); G.P(sx - 1, sy, P.solL);
  // el anillo de las semanas, la esfera de las estaciones y el buje
  const TIN = [hex('#fbefb8'), hex('#f8d8b8'), hex('#dceaf8'), hex('#d8f0c8')];
  for (let b = cy - Ro - 1; b <= cy + Ro + 1; b++) for (let a = -Ro - 1; a <= Ro + 1; a++) {
    const dy = b - cy, r = Math.hypot(a, dy); if (r > Ro + 0.5) continue;
    const th = Math.atan2(dy, a);
    if (r > Ro - 0.5 || (r >= Ri - 0.5 && r < Ri + 0.5)) { G.P(a, b, P.k); continue; }
    if (r >= Ri + 0.5) {
      const pos = ((((th + Math.PI / 2 - rot) / (Math.PI * 2)) % 1) + 1) % 1 * 52, w = Math.floor(pos), fr = pos - w;
      const D = w === 0 ? [P.oroS, P.oro, P.oroL] : F_PZDIAS[w % 7];
      let c = fr < 0.16 ? D[0] : D[1];
      if (fr >= 0.16 && r > Ro - 1.6 && a + dy < -4) c = D[2]; else if (fr >= 0.16 && r > Ro - 1.6 && a + dy > 6) c = D[0];
      if (r < Ri + 1.4 && fr >= 0.16 && ((a + b) & 1)) c = D[0];
      G.P(a, b, c); continue;
    }
    if (r > 4.5) {
      const ts = th + Math.PI / 2 - est, q = ((Math.round(ts / (Math.PI / 2)) % 4) + 4) % 4, fq = Math.abs(ts / (Math.PI / 2) - Math.round(ts / (Math.PI / 2)));
      let c = TIN[q];
      if (fq > 0.46) c = f_pzMez(c, P.pergD, 0.35);
      else if (h(a, b, 50) > 0.8) c = f_pzMez(c, P.blanco, 0.5);
      if (r > Ri - 1.5) c = f_pzMez(c, P.pergD, 0.4);
      G.P(a, b, c); continue;
    }
    G.P(a, b, r > 3.5 ? P.k : a + dy < -1 ? P.oroL : a + dy > 1 ? P.oroS : P.oro);
  }
  // los iconos de las estaciones (giran con la esfera)
  for (let q = 0; q < 4; q++) { const an = -Math.PI / 2 + q * Math.PI / 2 + est, ix = Math.round(Math.cos(an) * 8.6), iy = Math.round(cy + Math.sin(an) * 8.6); const [f, m] = F_PZEST[q]; f_pzSprite(G, ix - 2, iy - 2, f, m); }
  // la aguja fija: del buje hacia arriba, con la punta roja
  G.l(0, cy - 4, 0, cy - Ri + 2, P.k); G.P(0, cy - Ri + 1, P.rojo); G.P(-1, cy - Ri + 2, P.rojo); G.P(1, cy - Ri + 2, P.rojo);
  G.P(0, cy, P.oroL);
  // la tarta sobre lo alto del anillo: tambalea en cada salto de año
  let tarta = null;
  if (conTarta) {
    const mueve = tar < 1 && fa > 0 && fa < 0.7, dx = mueve ? Math.round(Math.sin(fa / 0.7 * Math.PI * 2) * 1.6) : 0, cb = cy - Ro - 1;
    if (mueve) for (let q = 0; q < 3; q++) G.P(dx - 8 - q, cb - 3 - q * 2, P.plata);
    f_pzTarta(G, dx, cb, t);
    tarta = [x + dx * s, y + (cb - 6) * s];
    if (tar > 0.82) {
      const ll = f_pzSuave((tar - 0.82) / 0.18), nb = cb - 19, nx = Math.round(dx + (1 - ll) * 14);
      for (let q = 0; q < 7; q++) { const u = ((t * 1.6 + q * 0.37) % 1), gx = nx - 6 + Math.round(h(q, 1, 91) * 12), gy = nb + 4 + Math.round(u * 10); if (ll > 0.5) { G.P(gx, gy, P.gota); if (u > 0.85) { G.P(gx - 1, cb - 7, P.gotaL); G.P(gx + 1, cb - 7, P.gotaL); } } }
      f_pzNube(G, nx, nb, 9, [P.nubeGS, P.nubeG, P.nubeGL], t);
    }
  }
  f_pzNumero(R, o, true, '364', x - 28 * s, y + (cy - Ro - 3) * s);
  return { arriba: [x, y + (cy - Ro - (conTarta ? 14 : 4)) * s], tarta, centro: [x, y + cy * s], sol: [x + sx * s, y + sy * s] };
}

// la tarta de cumpleaños con su vela (base en la fila cb, centrada en dx): plato, bizcocho glaseado de rosa, nata,
// cerezas y la llama que tiembla
function f_pzTarta(G, dx, cb, t) {
  const P = F_PZ;
  G.r(dx - 7, cb, dx + 7, cb, P.k); G.r(dx - 6, cb - 1, dx + 6, cb - 1, P.k);
  for (let a = -5; a <= 5; a++) G.P(dx + a, cb - 1, a < -2 ? P.blanco : P.plata);
  G.r(dx - 6, cb - 7, dx + 6, cb - 2, P.k);
  for (let b = cb - 6; b <= cb - 2; b++) for (let a = -5; a <= 5; a++) {
    let c = a < -3 ? P.rosaL : a > 3 ? P.rosaS : P.rosa;
    if (b === cb - 4) c = a < -3 ? P.bizc : a > 3 ? P.bizcS : P.nata;
    if (b === cb - 6) c = a < -2 ? P.blanco : P.nata;
    if (b === cb - 5 && (a & 1)) c = P.nata;
    G.P(dx + a, b, c);
  }
  for (const a of [-4, 4]) { G.P(dx + a, cb - 7, P.cereza); G.P(dx + a - 1, cb - 7, P.k); }
  G.r(dx - 1, cb - 11, dx + 1, cb - 7, P.k); G.P(dx, cb - 8, P.vela); G.P(dx, cb - 9, P.rojo); G.P(dx, cb - 10, P.vela);
  const fl = Math.sin(t * 13) > 0 ? 0 : 1;
  G.P(dx, cb - 11, P.sol); G.P(dx, cb - 12, P.fuego); G.P(dx + (fl ? 1 : 0), cb - 13, P.solL);
}

// una nube de tres tonos (centro a, b, semiancho w) que se infla despacio
function f_pzNube(G, a, b, w, T, t) {
  const P = F_PZ, bol = [[-w + 2, 1, 2.6], [-w / 3, -1, 3.4], [w / 3, -1.5, 3.6], [w - 2, 0.5, 2.8], [0, 1.5, 3]];
  const inf = Math.sin(t * 1.2) * 0.25;
  for (const [i, j, r] of bol) G.d(a + i, b + j, r + 1 + inf, P.k);
  for (const [i, j, r] of bol) G.d(a + i, b + j, r + inf, T[1]);
  for (const [i, j, r] of bol) { G.d(a + i - 0.5, b + j - 1, r * 0.55, T[2]); }
  for (let i = -w + 1; i <= w - 1; i++) G.P(a + i, b + 3, T[0]);
  for (let i = -w + 2; i <= w - 2; i += 2) G.P(a + i, b + 2, T[0]);
}

// VERSÍCULOS · el pergamino de cuatro renglones, el libro gordo que crece y la nube negra
function f_pzVersiculos(R, G, t, o, x, y, s) {
  const P = F_PZ, cr = f_pzSuave(o.crece ?? 0), nu = f_pzCl(o.nube ?? 0);
  G.sombra(-20, 10, 1);
  // el atril del pergamino
  G.l(-27, -1, -23, -12, P.k); G.l(-13, -1, -17, -12, P.k); G.l(-26, -1, -22, -12, P.madS); G.l(-14, -1, -18, -12, P.mad);
  f_pzMadera(G, -29, -14, -11, -12, 2);
  // el pergamino, apoyado, con sus cuatro renglones que brillan
  const p0 = -28, p1 = -12, q0 = -30, q1 = -15;
  G.r(p0, q0, p1, q1, P.k);
  for (let b = q0 + 1; b <= q1 - 1; b++) for (let a = p0 + 1; a <= p1 - 1; a++) {
    let c = h(a, b, 70) > 0.88 ? P.pergL : P.perg; if (a === p0 + 1 || b === q0 + 1) c = P.pergL; if (a === p1 - 1 || b === q1 - 1) c = P.pergS; G.P(a, b, c); }
  G.P(p1, q1, P.pergS);
  const pul = 0.5 + 0.5 * Math.sin(t * 3);
  for (let r = 0; r < 4; r++) { const b = q0 + 3 + r * 3; for (let a = p0 + 3; a <= p1 - 3 - (r === 3 ? 4 : 0); a++) if (h(a, b, 71) > 0.18) { G.P(a, b, pul > 0.5 ? P.oro : P.tintaR); if ((a + r) % 3 === 0) G.tine(a, b - 1, P.oroL, 0.35 * pul); } }
  f_pzNumero(R, o, cr < 0.25, '4', x - 20 * s, y + (q0 - 3) * s);
  // las chispas que viajan del pergamino al libro
  if (cr > 0.02 && cr < 0.98) for (let q = 0; q < 6; q++) { const u = (t * 0.7 + q / 6) % 1, a = Math.round(-14 + u * 22), b = Math.round(-22 - Math.sin(u * Math.PI) * 12); f_pzDestello(G, a, b, t, q, P.oro, P.oroL); }
  // el libro gordo que crece (de pie, en tres cuartos: tapa, lomo de hojas a la derecha y canto de arriba)
  if (cr > 0.01) {
    const hb = Math.round(10 + 24 * cr), wb = Math.round(9 + 9 * cr), th = Math.round(1 + 9 * cr), a0 = 4, a1 = a0 + wb, b0 = -hb - 1, b1 = -1, inc = Math.ceil(th / 2);
    G.sombra(a0 + Math.round((wb + th) / 2), Math.round((wb + th) / 2 + 3), 1);
    // el canto de las hojas a la derecha (paralelogramo) y el de arriba
    for (let i = 1; i <= th; i++) { const up = Math.round(i / 2); for (let b = b0 - up; b <= b1 - up; b++) G.P(a1 + i, b, i === th || b === b0 - up || b === b1 - up ? P.k : ((i + b) & 1) ? P.perg : P.pergS); }
    for (let i = 0; i <= th; i++) { const up = Math.round(i / 2); for (let a = a0 + i; a <= a1 + i; a++) G.P(a, b0 - up, i === th || i === 0 ? P.k : (a & 1) ? P.pergL : P.perg); }
    G.r(a0, b0, a1, b1, P.k);
    for (let b = b0 + 1; b <= b1 - 1; b++) for (let a = a0 + 1; a <= a1 - 1; a++) {
      let c = h(a, b, 72) > 0.85 ? P.tGS : P.tG; if (a === a0 + 1 || b === b0 + 1) c = P.tGL; if (a === a1 - 1 || b === b1 - 1) c = P.tGS;
      if ((a === a0 + 3 || a === a1 - 3) && b >= b0 + 3 && b <= b1 - 3) c = P.oroS; if ((b === b0 + 3 || b === b1 - 3) && a >= a0 + 3 && a <= a1 - 3) c = P.oroS;
      G.P(a, b, c); }
    const mb = Math.round((b0 + b1) / 2);
    for (let r = 0; r < 4; r++) for (let a = a0 + 5; a <= a1 - 5; a++) if (wb > 11 || (a & 1)) G.P(a, mb - 4 + r * 2 + (r > 1 ? 1 : 0), pul > 0.5 && r === Math.floor(t * 2) % 4 ? P.oroL : P.oro);
    f_pzDestello(G, a1 - 2, b0 + 2, t, 3, P.oroL, P.blanco);
    if (nu > 0) {
      // la nube negra que llega de fuera: se mueve con estelas y se para sobre el libro, con relámpagos
      const nx = Math.round(a0 + wb / 2 + (1 - f_pzSuave(nu)) * 46), nb = b0 - 14;
      if (nu < 0.98) for (let q = 0; q < 4; q++) G.l(nx + 11 + q * 2, nb - 2 + q * 2, nx + 15 + q * 3, nb - 2 + q * 2, P.negraL);
      for (let b = -1; b <= 0; b++) for (let a = nx - 8; a <= nx + 8; a++) if (((a + b) & 1) === 0) G.tine(a, b, P.k, 0.4 * nu);
      const ry = Math.sin(t * 2.3) > 0.82 && nu > 0.9;
      if (ry) { G.l(nx - 1, nb + 3, nx - 3, nb + 7, P.rayo); G.l(nx - 3, nb + 7, nx, nb + 9, P.rayo); G.l(nx, nb + 9, nx - 2, nb + 12, P.rayo); }
      f_pzNube(G, nx, nb, 10, [P.negraD, P.negra, P.negraL], t);
      for (let q = 0; q < 5; q++) { const u = (t * 1.3 + q * 0.2) % 1; G.P(nx - 7 + q * 3, nb + 4 + Math.round(u * 5), P.negraS); }
      return { arriba: [x + nx * s, y + (nb - 6) * s], libro: [x + (a0 + wb / 2) * s, y + mb * s], pergamino: [x - 20 * s, y + (q0 + q1) / 2 * s], nube: [x + nx * s, y + nb * s] };
    }
    return { arriba: [x + (a0 + wb / 2) * s, y + (b0 - inc - 2) * s], libro: [x + (a0 + wb / 2) * s, y + mb * s], pergamino: [x - 20 * s, y + (q0 + q1) / 2 * s] };
  }
  return { arriba: [x - 20 * s, y + (q0 - 4) * s], pergamino: [x - 20 * s, y + (q0 + q1) / 2 * s] };
}

// BIBLIAS · la fila de lomos y la etíope gruesa; o los dos libros de recetas
function f_pzBiblias(R, G, t, o, x, y, s) {
  const P = F_PZ;
  if (o.recetas) return f_pzRecetas(R, G, t, o, x, y, s);
  const gr = f_pzSuave(o.gruesa ?? 0);
  G.sombra(0, 33, 2);
  f_pzMadera(G, -33, -4, 33, -1, 8);
  // [grueso, alto, tapa (sombra, cuerpo, luz), símbolo]
  const L = [[5, 21, [P.tNS, P.tN, P.tNL], 'cruz'], [7, 24, [P.tGS, P.tG, P.tGL], 'nada'], [6, 22, [P.tAS, P.tA, P.tAL], 'cruz'], [8, 25, [P.tVS, P.tV, P.tVL], 'filete'], [7, 23, [P.tMS, P.tM, P.tML], 'cruz']];
  let a = -31; const pos = [];
  for (let i = 0; i < L.length; i++) {
    const [w, hb, T, sim] = L[i], a0 = a, a1 = a + w + 1, b0 = -4 - hb, b1 = -5;
    G.r(a0, b0, a1, b1, P.k);
    for (let b = b0 + 1; b <= b1 - 1; b++) for (let q = a0 + 1; q <= a1 - 1; q++) { let c = q === a0 + 1 ? T[2] : q === a1 - 1 ? T[0] : T[1]; if (h(q, b, 80 + i) > 0.9) c = T[0]; G.P(q, b, c); }
    // los nervios del lomo, los filetes dorados y el símbolo
    for (const b of [b0 + 3, b1 - 3]) for (let q = a0 + 1; q <= a1 - 1; q++) { G.P(q, b, T[2]); G.P(q, b + 1, T[0]); }
    for (let q = a0 + 2; q <= a1 - 2; q++) { G.P(q, b0 + 2, P.oroS); G.P(q, b1 - 1, P.oroS); }
    const mc = Math.round((a0 + a1) / 2), mb = Math.round((b0 + b1) / 2) - 2;
    if (sim === 'cruz') { G.l(mc, mb - 2, mc, mb + 2, P.oro); G.l(mc - 1, mb - 1, mc + 1, mb - 1, P.oro); G.P(mc, mb - 2, P.oroL); }
    if (sim === 'filete') for (let b = mb - 3; b <= mb + 3; b += 2) G.l(a0 + 2, b, a1 - 2, b, P.oro);
    if (sim === 'nada') { G.P(mc, mb, P.oro); G.P(mc, mb + 3, P.oroS); G.P(mc, mb - 3, P.oroS); }
    // la cinta de registro que asoma por arriba y se mece
    const sw = Math.round(Math.sin(t * 2 + i * 1.7) * 0.7);
    G.P(a0 + 2, b0, [P.rojo, P.oro, P.rojo, P.blanco, P.verdeL][i]); G.P(a0 + 2 + sw, b0 - 1, [P.rojoS, P.oroS, P.rojoS, P.plata, P.verde][i]);
    if (o.numeros && o.numeros[i] != null) R.numero(String(o.numeros[i]), Math.round(G.X(mc) + s / 2), G.Y(b0 - 3), { centro: true });
    pos.push([G.X(mc), G.Y(b0)]); a = a1;
  }
  // la etíope gruesa: tapas de madera, cuero gofrado, cruz de latón calada y la correa; se levanta y brilla
  const lev = Math.round(gr * 4), a0 = a + 3, a1 = a0 + 16, b0 = -32 - lev, b1 = -5 - lev, mc = Math.round((a0 + a1) / 2), mb = Math.round((b0 + b1) / 2);
  if (gr > 0) f_pzHalo(R, G.X(mc), G.Y(mb), 34 * s, gr * 0.9, t);
  G.r(a0, b0, a1, b1, P.k);
  for (let b = b0 + 1; b <= b1 - 1; b++) for (let q = a0 + 1; q <= a1 - 1; q++) {
    let c;
    if (q <= a0 + 2 || q >= a1 - 2) { const v = Math.sin(b * 0.9 + q * 0.3); c = q === a0 + 1 ? P.madL : q === a1 - 1 ? P.madS : v > 0.7 ? P.madS : P.mad; }
    else { c = h(q, b, 90) > 0.84 ? P.cueroS : P.cuero; if (q === a0 + 3) c = P.cueroL; if (q === a1 - 3) c = P.cueroS; if (((b - b0) % 4 === 0) && (q & 1)) c = P.cueroD; }
    G.P(q, b, c);
  }
  // la cruz calada de latón
  const cx = mc, cyy = mb - 3;
  for (let d = -4; d <= 4; d++) { G.P(cx, cyy + d, P.oro); G.P(cx + d, cyy, P.oro); }
  for (const [i, j] of [[-1, -3], [1, -3], [-1, 3], [1, 3], [-3, -1], [-3, 1], [3, -1], [3, 1], [-2, -2], [2, -2], [-2, 2], [2, 2]]) G.P(cx + i, cyy + j, P.oroS);
  G.P(cx, cyy, P.k); G.P(cx - 1, cyy - 4, P.oroL); G.P(cx - 4, cyy - 1, P.oroL);
  // la correa con su nudo
  for (let q = a0; q <= a1; q++) { G.P(q, b1 - 6, P.k); G.P(q, b1 - 5, P.cueroL); G.P(q, b1 - 4, P.k); }
  G.r(mc - 1, b1 - 7, mc + 1, b1 - 3, P.k); G.P(mc, b1 - 5, P.cordon); const sw = Math.round(Math.sin(t * 2.2) * 0.8); G.l(mc + 1, b1 - 3, mc + 2 + sw, b1 + 1 - lev * 0, P.cueroS);
  if (gr > 0.2) for (let q = 0; q < 3; q++) f_pzDestello(G, a0 - 2 + Math.round(h(q, 5, 81) * 20), b0 - 2 + Math.round(h(q, 6, 81) * 24), t, q + 2, P.oroL, P.blanco);
  if (lev > 0) for (let q = a0 + 1; q < a1; q += 2) G.tine(q, -5, P.k, 0.3);
  if (o.numeros && o.numeros[5] != null) R.numero(String(o.numeros[5]), Math.round(G.X(mc) + s / 2), G.Y(b0 - 3), { centro: true });
  pos.push([G.X(mc), G.Y(b0)]);
  return { arriba: [G.X(mc), G.Y(b0 - 3)], gruesa: [G.X(mc), G.Y(mb)], lomos: pos };
}

// los dos libros de recetas iguales en sus atriles: la receta con el pastel, y la mancha
function f_pzRecetas(R, G, t, o, x, y, s) {
  const P = F_PZ, res = [];
  for (const [cx, mancha] of [[-17, false], [17, true]]) {
    G.sombra(cx, 15, 1);
    // el atril: la tabla inclinada vista de frente, el borde de apoyo y las patas
    G.l(cx - 10, -1, cx - 7, -6, P.k); G.l(cx + 10, -1, cx + 7, -6, P.k); G.l(cx - 9, -1, cx - 7, -5, P.madS); G.l(cx + 9, -1, cx + 7, -5, P.madS);
    f_pzMadera(G, cx - 15, -8, cx + 15, -5, mancha ? 4 : 1);
    // el libro abierto: tapas de tela verde agua por debajo, dos hojas
    const b0 = -28, b1 = -8;
    G.r(cx - 15, b0, cx + 15, b1, P.k);
    for (let b = b0 + 1; b <= b1 - 1; b++) for (let a = cx - 14; a <= cx + 14; a++) G.P(a, b, (a === cx - 14 || a === cx + 14 || b === b1 - 1) ? P.recS : P.rec);
    f_pzHojaRecetas(G, cx - 13, cx - 1, b0 + 1, b1 - 2, -1, mancha);
    f_pzHojaRecetas(G, cx + 1, cx + 13, b0 + 1, b1 - 2, 1, mancha);
    G.l(cx, b0 + 2, cx, b1 - 2, P.pergD);
    // la página izquierda: el dibujo del pastel (en las dos); la derecha: la receta, o la mancha que la tapa
    const pa = cx - 7, pb = -15;
    G.r(pa - 4, pb - 3, pa + 4, pb, P.k); for (let a = pa - 3; a <= pa + 3; a++) { G.P(a, pb - 2, P.rosa); G.P(a, pb - 1, a < pa ? P.bizc : P.bizcS); }
    G.P(pa, pb - 4, P.rojo); G.P(pa, pb - 5, P.fuego); G.l(pa - 5, pb + 1, pa + 5, pb + 1, P.pergD);
    for (let r = 0; r < 3; r++) G.l(cx - 12, b0 + 3 + r * 2, cx - 4 - (r === 2 ? 3 : 0), b0 + 3 + r * 2, r === 0 ? P.tintaR : P.tinta);
    if (!mancha) {
      for (let r = 0; r < 7; r++) for (let a = cx + 3; a <= cx + 12 - (r % 3 === 2 ? 3 : 0); a++) if (h(a, r, 85) > 0.2) G.P(a, b0 + 3 + r * 2, r === 0 ? P.tintaR : P.tinta);
      f_pzSprite(G, cx + 9, b0 + 15, ['.r.r.', 'rrrrr', '.rrr.', '..r..'], { r: P.rojo });
      f_pzDestello(G, cx + 5, b0 + 16, t, 1, P.oro, P.oroL);
    } else {
      for (let r = 0; r < 2; r++) for (let a = cx + 3; a <= cx + 12; a++) if (h(a, r, 85) > 0.2) G.P(a, b0 + 3 + r * 2, r === 0 ? P.tintaR : P.tinta);
      const mx = cx + 7, my = b0 + 11;
      for (let b = -6; b <= 6; b++) for (let a = -6; a <= 6; a++) { const d = Math.hypot(a, b * 1.1) + (h(a + 9, b, 86) - 0.5) * 2.2; if (d < 5.6) G.P(mx + a, my + b, d > 4.6 ? P.manchaS : d < 2 && a < 0 ? P.manchaL : P.mancha); }
      G.P(mx + 6, my - 5, P.mancha); G.P(mx - 6, my + 6, P.mancha); G.P(mx + 4, my + 7, P.manchaS);
      // la esquina doblada de la hoja
      G.P(cx + 13, b0 + 1, P.rec); G.P(cx + 12, b0 + 1, P.pergD); G.P(cx + 13, b0 + 2, P.pergD); G.P(cx + 12, b0 + 2, P.pergS);
    }
    res.push([G.X(cx), G.Y(b0)]);
  }
  // la esquina de la hoja que se levanta de vez en cuando (en el bueno)
  if (Math.sin(t * 1.3) > 0.6) { G.P(-30, -27, P.pergL); G.P(-29, -28, P.pergL); }
  return { arriba: [x, G.Y(-31)], recetas: res };
}

// una hoja del libro de recetas: papel crema con el canto de las hojas fuera y la sombra hacia el pliegue
function f_pzHojaRecetas(G, a0, a1, b0, b1, lado, vieja) {
  const P = F_PZ;
  for (let b = b0; b <= b1; b++) for (let a = a0; a <= a1; a++) {
    const dg = lado > 0 ? a - a0 : a1 - a;
    let c = h(a, b, 84) > 0.9 ? P.pergS : P.pergL;
    if (vieja && h(a >> 1, b >> 1, 87) > 0.82) c = ((a + b) & 1) ? P.pergS : P.perg;
    if (dg === 0) c = P.pergS; if (b === b1) c = P.pergS;
    G.P(a, b, c);
  }
}

// LETRAS · el perchero con las letras vestidas a la moda de su época, la foto de los 80 y la red de puntos
// cinco letras inventadas de aire arameo (caja de 7 × 9 casillas), de la familia de la escritura cuadrada: una barra
// de arriba con su remate a la izquierda que cae por la derecha y vuelve por abajo; un tejado con la pata de la izquierda
// suelta; una onda con su rabo y dos puntos; un tejado sobre dos patas con un pie que sale a la izquierda; una caja abierta
// cruzada por una pata en diagonal. Trazos suavizados (Catmull-Rom), sin ángulos rectos de L, J, K, T o E. Cada letra:
// { t: [trazos, cada uno una lista de puntos [u, v]], p: [puntos sueltos] }
const F_PZGLIFOS = [
  {t: [[[0, 2.2], [0.4, 1], [2.6, 1.2], [5, 0.8]], [[5, 0.8], [5.6, 3.6], [5.2, 6.4], [5.6, 7.6]], [[6, 7.8], [3.4, 7.4], [0.8, 7.6], [0.2, 6.6]]], p: []},
  {t: [[[0, 0.6], [0.6, 1.4], [3, 1], [5.6, 1.4]], [[5.2, 1.4], [5.8, 4.6], [5.4, 8]], [[1.8, 3.4], [1, 4.2], [1.2, 6.4], [0.8, 8]]], p: []},
  {t: [[[0, 4], [1.6, 2.6], [3.2, 4.2], [4.8, 2.6], [6, 3.4], [5.6, 6], [3.8, 7.4]]], p: [[1.2, 7], [3, 0.6]]},
  {t: [[[0.4, 0.8], [2, 1.4], [4.6, 0.6], [6, 1.6]], [[5.4, 1.4], [5.6, 4.2], [5, 8]], [[2.2, 1.4], [2, 4.4], [1.2, 7.8], [0, 8]]], p: []},
  {t: [[[0, 1.8], [0.4, 0.6], [1.4, 0.8]], [[1.4, 0.8], [3.4, 1.4], [5.4, 0.8], [6, 3.2], [5.2, 5.6], [5.8, 7.8]], [[3, 1.4], [1.4, 4.4], [1.8, 6.6], [0.4, 7.8]], [[2.6, 7.8], [4.4, 7.6], [6, 8]]], p: []},
];
// los puntos de un trazo suavizado (Catmull-Rom, 4 pasos por tramo)
function f_pzCurva(pts) {
  const out = [pts[0]];
  for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let q = 1; q <= 4; q++) { const u = q / 4, u2 = u * u, u3 = u2 * u, f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * u + (2 * a - 5 * b + 4 * c - d) * u2 + (-a + 3 * b - 3 * c + d) * u3);
      out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]); } }
  return out;
}

// el color de la tarjeta, la tinta y el ribete de cada época
const F_PZEPOCAS = [[F_PZ.pergS, F_PZ.tinta, F_PZ.mad], [F_PZ.perg, F_PZ.tinta, F_PZ.azul], [F_PZ.pergL, F_PZ.tinta, F_PZ.verde], [F_PZ.perg, F_PZ.cueroS, F_PZ.morado], [F_PZ.blanco, F_PZ.k, F_PZ.rojo]];

function f_pzLetras(R, G, t, o, x, y, s) {
  const P = F_PZ, ep = Math.max(0, Math.min(4, o.epoca ?? 0)), fo = f_pzCl(o.foto ?? 0), rd = f_pzCl(o.red ?? 0);
  G.sombra(0, 32, 1);
  // el perchero: dos pies con ruedas, los dos postes y la barra de metal
  for (const pa of [-30, 30]) {
    G.r(pa - 5, -3, pa + 5, -2, P.k); G.r(pa - 4, -3, pa + 4, -3, P.plataS); G.P(pa - 4, -3, P.plataL);
    for (const ra of [pa - 4, pa + 4]) { G.P(ra, -1, P.k); }
    G.r(pa - 1, -46, pa + 1, -3, P.k); for (let b = -45; b <= -4; b++) G.P(pa, b, (b & 7) === 0 ? P.plataL : P.plata);
  }
  G.r(-31, -47, 31, -45, P.k); for (let a = -30; a <= 30; a++) G.P(a, -46, ((a + Math.floor(t * 10)) % 17 === 0) ? P.plataL : P.plata);
  // las perchas y las tarjetas con las letras
  const perchas = [];
  for (let i = 0; i < 5; i++) {
    const ca = -22 + i * 11;
    const fi = ep - Math.floor(ep), stag = f_pzCl(fi * 1.8 - i * 0.18), eA = Math.floor(ep), eB = Math.min(4, eA + 1);
    const flip = stag > 0 && stag < 1 ? Math.abs(Math.cos(stag * Math.PI)) : 1, e = stag >= 0.5 ? eB : eA;
    const sw = Math.round(Math.sin(t * 1.4 + i * 1.3) * 0.7);
    // el gancho y el triángulo de la percha
    G.P(ca, -48, P.k); G.P(ca + 1, -49, P.k); G.P(ca + 1, -48, P.plataS); G.P(ca, -47, P.plataS); G.P(ca, -44, P.k);
    G.l(ca + sw, -44, ca - 5 + sw, -40, P.madS); G.l(ca + sw, -44, ca + 5 + sw, -40, P.mad); G.l(ca - 5 + sw, -40, ca + 5 + sw, -40, P.madS);
    // la tarjeta: ribete de su época, papel y la letra; al cambiar se estrecha (da la vuelta)
    const hw = Math.max(0, Math.round(5 * flip)), [cp, ct, cr] = F_PZEPOCAS[e], b0 = -39, b1 = -25, cc = ca + sw;
    if (hw >= 1) {
      G.r(cc - hw, b0, cc + hw, b1, P.k);
      for (let b = b0 + 1; b <= b1 - 1; b++) for (let a = cc - hw + 1; a <= cc + hw - 1; a++) {
        let c = (b === b0 + 1 || b === b1 - 1 || a === cc - hw + 1 || a === cc + hw - 1) ? cr : h(a, b, 120 + e) > 0.88 ? f_pzMez(cp, P.pergD, 0.3) : cp;
        if (b === b1 - 1 && (a & 1)) c = f_pzMez(cr, P.k, 0.3);
        G.P(a, b, c);
      }
      if (hw >= 4) f_pzGlifo(G, cc - 3, b0 + 2, F_PZGLIFOS[i], e, ct, cr);
    }
    perchas.push([G.X(cc), G.Y(b0)]);
  }
  // la foto de los 80 que cae delante, a la izquierda
  let foto = null;
  if (fo > 0) {
    const cae = Math.round((1 - f_pzSuave(fo)) * -26), fa0 = -29, fa1 = -5, fb0 = -31 + cae, fb1 = -2 + cae;
    if (fo > 0.9) G.sombra(-17, 13, 1);
    G.r(fa0, fb0, fa1, fb1, P.k); G.r(fa0 + 1, fb0 + 1, fa1 - 1, fb1 - 1, P.blanco);
    for (let a = fa0 + 1; a <= fa1 - 1; a++) { G.P(a, fb1 - 1, P.cuadro); if (h(a, 1, 125) > 0.6) G.P(a, fb1 - 3, P.cuadroL); }
    for (let b = fb0 + 1; b <= fb1 - 1; b++) G.P(fa1 - 1, b, P.cuadroL);
    const ia0 = fa0 + 2, ia1 = fa1 - 2, ib0 = fb0 + 2, ib1 = fb1 - 7;
    // el fondo de estudio de fotos: degradado morado y rosa, un sol a rayas y la rejilla láser del suelo
    for (let b = ib0; b <= ib1; b++) for (let a = ia0; a <= ia1; a++) {
      const v = (b - ib0) / (ib1 - ib0);
      let c = v < 0.2 ? P.laserM : v < 0.55 ? (f_pzU(a, b) < (v - 0.2) / 0.35 ? P.laserR : P.laserM) : P.laserR;
      if (v >= 0.62) c = ((b - ib0) % 2 === 0 || (a - Math.round((ia0 + ia1) / 2)) % Math.max(1, Math.round(5 - (v - 0.62) * 8)) === 0) ? P.laserA : P.noche2;
      const sx = ia0 + 4, sy = ib0 + 5; if (Math.hypot(a - sx, b - sy) < 3.4 && v < 0.62 && (b & 1) === 0) c = P.sol;
      G.P(a, b, c);
    }
    // el retrato: Atom de pequeño, de cara (la bola con sus ojos, la sonrisa, los mofletes y su órbita), con la
    // chaqueta de HOMBRERAS enormes y la camiseta rosa; pintado en px y recortado a la foto
    const px0 = G.X(ia0), py0 = G.Y(ib0), px1 = G.X(ia1) + s - 1, py1 = G.Y(ib1) + s - 1, cxp = Math.round((px0 + px1) / 2) + 2, cyp = py0 + 19;
    R.recorte([px0, py0, px1, py1]);
    const jy = cyp + 8;
    R.poligono([[cxp - 19, jy + 2], [cxp - 15, jy - 2], [cxp + 15, jy - 2], [cxp + 19, jy + 2], [cxp + 19, py1 + 2], [cxp - 19, py1 + 2]], P.k);
    R.poligono([[cxp - 18, jy + 2], [cxp - 14, jy - 1], [cxp + 14, jy - 1], [cxp + 18, jy + 2], [cxp + 18, py1 + 2], [cxp - 18, py1 + 2]], P.chaq);
    for (let yy = jy; yy <= py1; yy++) { R.pset(cxp - 17, yy, P.chaqL); R.pset(cxp - 16, yy, P.chaqL); R.pset(cxp + 17, yy, P.chaqS); R.pset(cxp + 16, yy, P.chaqS); }
    // las hombreras: dos almohadillas que sobresalen por los hombros, con su luz
    for (const l of [-1, 1]) { const hx = cxp + l * 14; R.disco(hx, jy, 6, P.k); R.disco(hx, jy, 5, l < 0 ? P.chaqL : P.chaq); R.linea(hx - 3, jy - 3, hx + 2, jy - 4, P.blanco); R.linea(hx - 4, jy + 4, hx + 4, jy + 4, P.chaqS); }
    R.poligono([[cxp - 5, jy], [cxp + 5, jy], [cxp + 2, py1 + 2], [cxp - 2, py1 + 2]], P.laserR); R.linea(cxp - 5, jy, cxp - 1, jy + 9, P.chaqS); R.linea(cxp + 5, jy, cxp + 1, jy + 9, P.chaqS);
    // la cabeza
    R.disco(cxp, cyp, 9, P.k); R.disco(cxp, cyp, 8, hex('#f0a830')); R.disco(cxp - 1, cyp - 1, 7, hex('#ffd34a')); R.disco(cxp - 3, cyp - 4, 2, hex('#fff0a0'));
    R.rect(cxp - 4, cyp - 1, cxp - 3, cyp + 1, P.k); R.rect(cxp + 2, cyp - 1, cxp + 3, cyp + 1, P.k); R.pset(cxp - 4, cyp - 1, P.blanco); R.pset(cxp + 2, cyp - 1, P.blanco);
    R.linea(cxp - 2, cyp + 4, cxp + 1, cyp + 4, P.k); R.pset(cxp - 3, cyp + 3, P.k); R.pset(cxp + 2, cyp + 3, P.k);
    R.rect(cxp - 7, cyp + 2, cxp - 6, cyp + 3, P.rosa); R.rect(cxp + 5, cyp + 2, cxp + 6, cyp + 3, P.rosa);
    for (let q = 0; q < 40; q++) { const an = q / 40 * Math.PI * 2, ox = Math.cos(an) * 13, oy = Math.sin(an) * 4, rx = Math.round(cxp + ox * 0.94 - oy * 0.34), ry = Math.round(cyp - 2 + oy * 0.94 + ox * 0.34); if (Math.sin(an) < 0 || Math.abs(ox) > 8.5) R.pset(rx, ry, P.laserA); }
    R.recorte(null);
    // los colores desvaídos de la foto vieja (velo cálido y negros levantados)
    for (let py = py0; py <= py1; py++) for (let px = px0; px <= px1; px++) R.pset(px, py, f_pzMez(R.pget(px, py), P.ochenta, 0.36));
    // la cinta adhesiva de la esquina y el brillo del papel
    G.r(fa0 - 1, fb0 - 1, fa0 + 3, fb0 + 1, f_pzMez(P.blanco, P.pergS, 0.4)); G.P(fa0 + 3, fb0 + 1, f_pzMez(P.blanco, P.pergS, 0.6));
    foto = [G.X(-17), G.Y(Math.round((fb0 + fb1) / 2))];
  }
  // la pantalla de pie con la red de puntos que compara dos letras
  let pant = null;
  if (rd > 0) {
    const sa0 = 1, sa1 = 31, sb0 = -28, sb1 = -6, ap = f_pzSuave(rd / 0.25), cap = f_pzCl((rd - 0.2) / 0.75);
    G.sombra(16, 10, 1);
    G.r(14, -5, 18, -3, P.k); G.r(15, -5, 17, -3, P.plataS); G.r(10, -2, 22, -1, P.k); G.r(11, -2, 21, -2, P.plata);
    G.r(sa0, sb0, sa1, sb1, P.k); G.r(sa0 + 1, sb0 + 1, sa1 - 1, sb1 - 1, P.carcL); G.r(sa0 + 1, sb1 - 1, sa1 - 1, sb1 - 1, P.carcS);
    const ia0 = sa0 + 2, ia1 = sa1 - 2, ib0 = sb0 + 2, ib1 = sb1 - 2;
    for (let b = ib0; b <= ib1; b++) for (let a = ia0; a <= ia1; a++) G.P(a, b, ap < 1 && h(a, b, Math.floor(t * 12)) > ap ? P.scrL : P.scr);
    const qx0 = G.X(ia0), qy0 = G.Y(ib0), qx1 = G.X(ia1) + s - 1, qy1 = G.Y(ib1) + s - 1, QW = qx1 - qx0, QH = qy1 - qy0;
    R.recorte([qx0, qy0, qx1, qy1]);
    for (let py = qy0; py <= qy1; py += 4) R.linea(qx0, py, qx1, py, P.scrL);
    if (ap >= 1) {
      // las dos letras que se comparan (la de la tarjeta y una desconocida), en px
      const ly = qy0 + Math.round(QH / 2) - 6, gl = F_PZGLIFOS[1];
      f_pzGlifoPx(R, qx0 + 4, ly, gl, 1.4, 0, P.pergL); f_pzGlifoPx(R, qx1 - 13, ly, gl, 1.4, 3, P.pergL);
      R.rect(qx0 + 2, ly - 3, qx0 + 15, ly - 3, P.nodoS); R.rect(qx1 - 15, ly - 3, qx1 - 2, ly - 3, P.nodoS);
      // la red: tres capas de puntos unidos que se encienden de izquierda a derecha
      const capas = [[0.36, 3], [0.5, 4], [0.64, 3]], nod = capas.map(([fx, n]) => Array.from({ length: n }, (_, j) => [Math.round(qx0 + fx * QW), Math.round(qy0 + 5 + (j + 0.5) * (QH - 10) / n)]));
      const entra = [qx0 + 16, qy0 + Math.round(QH / 2)], sale = [qx1 - 16, qy0 + Math.round(QH / 2)];
      for (const p of nod[0]) R.linea(entra[0], entra[1], p[0], p[1], cap > 0.05 ? P.nodoS : P.scrL);
      for (const p of nod[2]) R.linea(p[0], p[1], sale[0], sale[1], cap > 0.95 ? P.nodoS : P.scrL);
      for (let c = 0; c < 2; c++) for (const p of nod[c]) for (const q of nod[c + 1]) R.linea(p[0], p[1], q[0], q[1], cap > (c + 1) / 3 ? P.nodoS : P.scrL);
      // el pulso que corre por la red
      if (cap > 0.2) { const u = (t * 1.4) % 1, c = Math.min(1, Math.floor(u * 2)), f = (u * 2) % 1, p = nod[c][Math.floor(t * 3) % nod[c].length], q = nod[c + 1][Math.floor(t * 2) % nod[c + 1].length];
        R.disco(Math.round(p[0] + (q[0] - p[0]) * f), Math.round(p[1] + (q[1] - p[1]) * f), 1, P.oroL); }
      for (let c = 0; c < 3; c++) for (const [j, p] of nod[c].entries()) { const on = cap > c / 3 + 0.05, late = on && Math.sin(t * 6 + j * 1.7 + c) > 0.2; R.disco(p[0], p[1], 2, P.k); R.disco(p[0], p[1], 1, on ? (late ? P.blanco : P.nodo) : P.nodoS); }
      // el acierto: una marca de verificación
      if (cap >= 1) { const vx = Math.round((qx0 + qx1) / 2), vy = qy1 - 4; R.linea(vx - 4, vy - 2, vx - 1, vy + 1, P.nodo); R.linea(vx - 1, vy + 1, vx + 5, vy - 5, P.nodo); R.linea(vx - 4, vy - 1, vx - 1, vy + 2, P.nodo); R.linea(vx - 1, vy + 2, vx + 5, vy - 4, P.nodo); }
    }
    R.recorte(null);
    G.P(sa0 + 1, sb0 + 1, P.plataL); G.P(sa0 + 2, sb0 + 1, P.plataL); G.P(sa1 - 2, sb1 - 1, Math.sin(t * 4) > 0 ? P.verdeL : P.verde);
    pant = [G.X(16), G.Y(-17)];
    f_pzNumero(R, o, rd >= 0.95, '2025', G.X(16) + s, G.Y(sb0 - 2));
  }
  return { arriba: [x, G.Y(-50)], foto, pantalla: pant, perchas };
}

// una letra inventada (F_PZGLIFOS) a la moda de la época e en una caja de 7 × 9 casillas con esquina en (a, b); el
// trazo es siempre el mismo y la época cambia su grosor y sus remates: 0 trazo fino con un punto de arranque, 1 trazo
// grueso (doble, con la letra al 80 % para que no se coma la tarjeta), 2 trazo con los cabos redondeados (bolitas), 3 cursiva inclinada con un lazo al final, 4 formal con
// remates en los cabos y un punto del color del ribete arriba a la derecha; mini 1: más pequeña (5 × 6) para la pantalla
function f_pzGlifo(G, a, b, gl, e, ct, cr, mini = 0) {
  const k = mini ? 0.62 : e === 1 ? 0.8 : 1, map = ([u, v]) => { let px = u * k, py = v * k + (e === 1 && !mini ? 0.8 : 0); if (e === 3 && !mini) px += (8 - v) * 0.25 - 1; return [a + px, b + py]; };
  for (const tr of gl.t) {
    const c = f_pzCurva(tr.map(map));
    for (let i = 1; i < c.length; i++) { const [x0, y0] = c[i - 1], [x1, y1] = c[i]; G.l(x0, y0, x1, y1, ct); if (e === 1 && !mini) G.l(x0 + 1, y0, x1 + 1, y1, ct); }
    const [sx, sy] = c[0], [ex, ey] = c[c.length - 1];
    if (mini) continue;
    if (e === 0) G.P(Math.round(sx) - 1, Math.round(sy), ct);
    if (e === 2) { G.d(sx, sy, 0.8, ct); G.d(ex, ey, 0.8, ct); }
    if (e === 4) { G.P(Math.round(sx), Math.round(sy) - 1, ct); G.P(Math.round(sx), Math.round(sy) + 1, ct); G.P(Math.round(ex) + 1, Math.round(ey), ct); G.P(Math.round(ex) - 1, Math.round(ey), ct); }
  }
  for (const pt of gl.p) { const [x, y] = map(pt); G.P(Math.round(x), Math.round(y), ct); if (e === 1 && !mini) G.P(Math.round(x) + 1, Math.round(y), ct); }
  if (e === 4 && !mini) G.P(a + 6, b, cr);
  if (e === 3 && !mini) { const ul = gl.t[gl.t.length - 1], [lx, ly] = map(ul[ul.length - 1]); G.P(Math.round(lx) + 1, Math.round(ly) - 1, ct); G.P(Math.round(lx) + 2, Math.round(ly), ct); G.P(Math.round(lx) + 1, Math.round(ly) + 1, ct); }
}

// una letra inventada en px (para la pantalla de la red): sus trazos suavizados con R.linea a escala sc px por unidad,
// de dos px de grueso; e 3 la inclina
function f_pzGlifoPx(R, px, py, gl, sc, e, c) {
  const m = ([u, v]) => [px + u * sc + (e === 3 ? (8 - v) * 0.35 * sc : 0), py + v * sc];
  for (const tr of gl.t) { const cv = f_pzCurva(tr.map(m)); for (let i = 1; i < cv.length; i++) { const [x0, y0] = cv[i - 1].map(Math.round), [x1, y1] = cv[i].map(Math.round); R.linea(x0, y0, x1, y1, c); R.linea(x0 + 1, y0, x1 + 1, y1, c); } }
  for (const pt of gl.p) { const [x, y] = m(pt).map(Math.round); R.rect(x, y, x + 1, y + 1, c); }
}

// PROHIBIDO · la librería, el libro con su precio, la pegatina y la cola
function f_pzProhibido(R, G, t, o, x, y, s) {
  const P = F_PZ, pg = f_pzCl(o.pegatina ?? 0), vu = f_pzCl(o.vuelta ?? 0), co = f_pzCl(o.cola ?? 0), va = f_pzCl(o.seVa ?? 0);
  G.sombra(0, 26, 2);
  // la estantería de la librería: costados, baldas y lomos de colores de alturas distintas, alguno inclinado
  const e0 = -24, e1 = 24, eb0 = -48;
  G.r(e0, eb0, e1, -1, P.k);
  for (let b = eb0 + 1; b <= -2; b++) for (let a = e0 + 1; a <= e1 - 1; a++) G.P(a, b, a <= e0 + 2 ? P.madL : a >= e1 - 2 ? P.madS : f_pzMez(P.madD, P.k, (a + b) & 1 ? 0.2 : 0));
  const LOM = [[P.tGS, P.tG], [P.tAS, P.tA], [P.tVS, P.tV], [P.oroS, P.oro], [P.tMS, P.tM], [P.moradoS, P.morado], [P.plataS, P.plata], [P.rojoS, P.rojo]];
  for (const bb of [eb0 + 15, eb0 + 30, -2]) {
    f_pzMadera(G, e0 + 1, bb - 1, e1 - 1, bb + (bb === -2 ? 0 : 1), bb);
    let a = e0 + 3;
    while (a < e1 - 4) {
      const w = 2 + Math.floor(h(a, bb, 130) * 2), hb = 9 + Math.floor(h(a, bb, 131) * 4), [c0, c1] = LOM[Math.floor(h(a, bb, 132) * 8)];
      if (h(a, bb, 133) > 0.9) { a += 2; continue; }
      G.r(a, bb - 1 - hb, a + w, bb - 2, P.k);
      for (let b = bb - hb; b <= bb - 3; b++) for (let q = a + 1; q <= a + w - 1; q++) G.P(q, b, q === a + w - 1 ? c0 : c1);
      if (w >= 2) { G.P(a + 1, bb - hb + 2, P.oroL); G.P(a + 1, bb - 5, P.oroS); }
      a += w + 1;
    }
  }
  // la mesa de delante y el atril con el libro
  f_pzMadera(G, -16, -13, 16, -10, 6);
  for (const pa of [-14, 14]) { G.r(pa - 1, -10, pa + 1, -1, P.k); G.r(pa, -10, pa, -2, pa < 0 ? P.madL : P.madS); }
  G.r(-15, -10, 15, -10, P.madS);
  G.l(-3, -14, 3, -14, P.k); G.r(-2, -16, 2, -14, P.madS);
  const la0 = -8, la1 = 7, lb0 = -36, lb1 = -14;
  G.r(la0 - 2, lb0 + 1, la0, lb1, P.k); for (let b = lb0 + 2; b <= lb1 - 1; b++) G.P(la0 - 1, b, P.azulS);
  G.r(la0, lb0, la1, lb1, P.k);
  for (let b = lb0 + 1; b <= lb1 - 1; b++) for (let a = la0 + 1; a <= la1 - 1; a++) {
    let c = h(a, b, 140) > 0.9 ? P.azulS : P.azul; if (a === la0 + 1 || b === lb0 + 1) c = P.azulL; if (a === la1 - 1 || b === lb1 - 1) c = P.azulS;
    if ((a === la0 + 2 || a === la1 - 2) && b > lb0 + 1 && b < lb1 - 1) c = P.oro; if ((b === lb0 + 2 || b === lb1 - 2) && a > la0 + 1 && a < la1 - 1) c = P.oro;
    G.P(a, b, c);
  }
  // la cubierta: una montaña con su estrella y barras de título (sin letras)
  for (let i = 0; i <= 5; i++) G.l(-1 - i, -22 + i, -1 + i, -22 + i, i === 0 ? P.plataL : P.azulL);
  G.l(la0 + 3, -17, la1 - 3, -17, P.azulS);
  G.r(-5, lb0 + 4, 4, lb0 + 5, P.oro); G.r(-3, lb0 + 7, 2, lb0 + 7, P.oroS); f_pzDestello(G, 2, -28, t, 2, P.oroL, P.blanco);
  // la etiqueta del precio colgando de la esquina, que se mece
  const sw = Math.round(Math.sin(t * 1.8) * 0.8), ta = 9 + sw, tb = -15;
  G.l(la1, lb1 - 3, ta, tb - 1, P.k);
  G.r(ta, tb - 1, ta + 12, tb + 5, P.k); G.r(ta + 1, tb, ta + 11, tb + 4, P.blanco); G.r(ta + 1, tb + 4, ta + 11, tb + 4, P.cuadro); G.P(ta + 1, tb, P.cuadro);
  if (o.numero !== false) R.numero('10', G.X(ta + 6) + s, G.Y(tb + 4), { centro: true, color: P.rojoS, sombra: false });
  // la pegatina de prohibido: cae desde arriba más grande, se pega con un golpe; o.vuelta le da la vuelta
  if (pg > 0) {
    const cae = f_pzCl(pg / 0.6), pc = -1, pcb = -25, ry = Math.round(pcb - (1 - f_pzSuave(cae)) * 22), rr = 5 + (1 - cae) * 2.5;
    const fx = vu > 0 && vu < 1 ? Math.abs(Math.cos(vu * Math.PI)) : 1, dorso = vu >= 0.5;
    for (let j = -Math.ceil(rr) - 1; j <= Math.ceil(rr) + 1; j++) for (let i = -Math.ceil(rr) - 1; i <= Math.ceil(rr) + 1; i++) {
      const ii = i / Math.max(0.15, fx), d = Math.hypot(ii, j); if (d > rr + 1) continue;
      let c;
      if (d > rr) c = P.k; else if (dorso) c = d > rr - 1 ? P.cuadro : ((i + j) & 1) ? P.cuadroL : P.blanco;
      else if (d > rr - 1.8) c = (i + j < -3) ? P.rojoL : P.rojo; else c = Math.abs(ii - j) < 1.2 ? P.rojo : (i < -1 && j < -1 ? P.blanco : P.cuadroL);
      G.P(pc + i, ry + j, c);
    }
    if (cae >= 1 && pg < 0.85) for (const [i, j] of [[-9, -6], [9, -6], [-10, 1], [10, 1], [-7, 7], [7, 7]]) G.P(pc + i, pcb + j, P.oroL);
  }
  // la cola de figuritas: llegan andando por la izquierda, esperan inquietas; con o.seVa se van
  const N = 9, n = co * N; let ult = null;
  for (let j = 0; j < N; j++) {
    const pj = f_pzCl(n - j); if (pj <= 0) continue;
    const meta = -30 - j * 7, vj = f_pzCl(va * 1.6 - j * 0.06), andaIn = pj < 1, a = Math.round(meta - (1 - f_pzSuave(pj)) * 26 - f_pzSuave(vj) * 70);
    const dir = vj > 0 ? -1 : 1, anda = andaIn || (vj > 0 && vj < 1), salto = !anda && Math.sin(t * 5 + j * 1.9) > 0.92 ? 1 : 0;
    f_pzFigurita(G, a, -1 - salto, t, j, dir, anda, !anda && Math.sin(t * 1.3 + j * 2.1) > 0.4);
    ult = [G.X(a), G.Y(-1)];
  }
  return { arriba: [x, G.Y(eb0 - 2)], libro: [G.X(-1), G.Y(-25)], pegatina: [G.X(-1), G.Y(-25)], cola: ult };
}

// una figurita de la cola (8 casillas de alto, con su contorno): pelo, cara con su ojo, ropa con su sombra, pantalón y
// zapatos; mira hacia dir, anda (las piernas se alternan) o espera (mira: gira la cabeza hacia atrás un momento)
const F_PZFIG = ['.hh.', 'hhhh', 'hffe', '.ff.', 'ccss', 'ccss', 'p..p', 'z..z'];

const F_PZFIGP = ['.hh.', 'hhhh', 'hffe', '.ff.', 'ccss', 'ccss', '.pp.', '.zz.'];

function f_pzFigurita(G, a, b, t, j, dir, anda, mira) {
  const P = F_PZ, ROPA = [[P.rojo, P.rojoS], [P.azul, P.azulS], [P.verde, P.verdeS], [P.oro, P.oroS], [P.morado, P.moradoS], [P.laserA, P.chaqS], [P.rosa, P.rosaS], [P.plata, P.plataS]];
  const [c, cS] = ROPA[Math.floor(h(j, 1, 150) * 8)], pelo = [P.pelo, P.peloR, P.peloG, P.k, P.pelo][Math.floor(h(j, 2, 150) * 5)], piel = h(j, 3, 150) > 0.5 ? P.piel : P.pielB;
  const map = { h: pelo, f: piel, e: P.k, c, s: cS, p: P.tN, z: P.k };
  const filas = anda && (Math.floor(t * 8 + j) & 1) ? F_PZFIGP : F_PZFIG, d = mira ? -dir : dir, W = 4;
  const celda = (i, jj) => { if (jj < 0 || jj >= filas.length || i < 0 || i >= W) return '.'; const ch = filas[jj][d > 0 ? i : W - 1 - i]; return ch === 'e' && jj === 2 && mira ? 'f' : ch; };
  const a0 = a - 2, b0 = b - filas.length + 1;
  for (let jj = -1; jj <= filas.length; jj++) for (let i = -1; i <= W; i++) {
    const ch = celda(i, jj);
    if (ch !== '.') { G.P(a0 + i, b0 + jj, ch === 'f' && jj === 2 && ((d > 0 && i === 0) || (d < 0 && i === W - 1)) ? pelo : map[ch]); continue; }
    if (celda(i - 1, jj) !== '.' || celda(i + 1, jj) !== '.' || celda(i, jj - 1) !== '.' || celda(i, jj + 1) !== '.') G.P(a0 + i, b0 + jj, P.k);
  }
}

// MÓVIL · el teléfono con los vídeos que se deslizan y la foto que se desmonta en capas
function f_pzMovil(R, G, t, o, x, y, s) {
  const P = F_PZ, ca = f_pzCl(o.capas ?? 0), ds = ca > 0 ? 1 : f_pzCl(o.desliza ?? 0);
  G.sombra(0, 14, 2);
  // el soporte
  G.r(-10, -3, 10, -1, P.k); G.r(-9, -3, 9, -2, P.plataS); G.r(-9, -3, 9, -3, P.plata); G.r(-12, -6, 12, -4, P.k); G.r(-11, -5, 11, -5, P.plataD);
  // la carcasa con sus esquinas redondeadas, los botones y la isla de la cámara
  const a0 = -14, a1 = 14, b0 = -60, b1 = -5;
  G.r(a0, b0 + 1, a1, b1 - 1, P.k); G.r(a0 + 1, b0, a1 - 1, b1, P.k);
  for (let b = b0 + 1; b <= b1 - 1; b++) for (let a = a0 + 1; a <= a1 - 1; a++) G.P(a, b, a === a0 + 1 ? P.carcL : a === a1 - 1 ? P.carcS : P.carc);
  G.r(a1 + 1, b0 + 10, a1 + 1, b0 + 14, P.k); G.r(a1 + 1, b0 + 17, a1 + 1, b0 + 19, P.k); G.r(a0 - 1, b0 + 12, a0 - 1, b0 + 16, P.k);
  const sa0 = a0 + 2, sa1 = a1 - 2, sb0 = b0 + 2, sb1 = b1 - 2, SW = sa1 - sa0 + 1, SH = sb1 - sb0 + 1;
  // la pantalla: el feed de vídeos que se desliza hacia arriba
  const pos = ds * 3;
  for (let v = 0; v < SH; v++) {
    const vv = v + pos * SH, i = Math.min(3, Math.floor(vv / SH)), lv = vv - i * SH;
    for (let u = 0; u < SW; u++) { const c = f_pzVideo(i, u, lv, SW, SH, t, -1); G.P(sa0 + u, sb0 + v, c); }
  }
  // lo que no se mueve: la barra de estado, el corazón que late, los contadores, la barra de progreso
  G.r(sa0 + 1, sb0 + 1, sa0 + 1, sb0 + 1, P.blanco); G.P(sa0 + 2, sb0, P.blanco); G.r(sa1 - 3, sb0 + 1, sa1 - 1, sb0 + 1, P.blanco); G.P(sa1 - 1, sb0 + 1, P.verdeL);
  G.r(-3, b0 + 1, 3, b0 + 3, P.k); G.P(2, b0 + 2, P.azulS);
  const late = Math.sin(t * 7) > 0.4 ? 1 : 0, ha = sa1 - 3, hb = sb0 + 28;
  f_pzSprite(G, ha - 2 - late * 0, hb - 2, late ? ['krkrk', 'rrrrr', 'rlrrr', '.rrr.', '..r..'] : ['.k.k.', 'krkrk', 'krrrk', '.krk.', '..k..'], { r: P.rojo, l: P.rojoL, k: P.k });
  for (let q = 0; q < 3; q++) { const u = (t * 0.8 + q / 3) % 1; G.P(ha - 1 - Math.round(Math.sin(u * 6 + q) * 1.5), hb - 4 - Math.round(u * 16), u < 0.7 ? P.rojoL : P.rosa); }
  f_pzSprite(G, ha - 2, hb + 6, ['.www.', 'wwwww', 'wwwww', '.w...'], { w: P.blanco });
  f_pzSprite(G, ha - 2, hb + 13, ['..w..', '...w.', 'wwwww', '...w.', '..w..'], { w: P.blanco });
  const CNT = [[312, 41], [904, 77], [256, 63], [998, 120]][Math.round(pos) % 4], sube = Math.floor(t * 3);
  R.numero(String(CNT[0] + sube), G.X(ha) + s, G.Y(hb + 5), { centro: true, fina: true, color: P.blanco, sombra: false });
  R.numero(String(CNT[1] + Math.floor(t)), G.X(ha) + s, G.Y(hb + 12), { centro: true, fina: true, color: P.blanco, sombra: false });
  G.r(sa0 + 1, sb1 - 2, sa1 - 1, sb1 - 2, P.plataD); G.r(sa0 + 1, sb1 - 2, sa0 + 1 + Math.round(((t / 6) % 1) * (SW - 3)), sb1 - 2, P.rojo);
  G.r(-4, sb1, 4, sb1, P.plataL);
  // el brillo del cristal en diagonal
  for (let q = 0; q < 6; q++) G.tine(sa0 + 3 + q, sb0 + 9 - q, P.blanco, 0.25); for (let q = 0; q < 4; q++) G.tine(sa0 + 3 + q, sb0 + 12 - q, P.blanco, 0.18);
  // las tres capas del retoque: salen de la pantalla y se ponen en fila a la derecha, a media escala (el fondo de la
  // excavación; el esqueleto sobre cuadros de transparencia; la gente y la escalera), con su borde de hormigas que corre
  // y un «+» entre ellas
  let capas = null;
  if (ca > 0) {
    capas = [];
    const PW = Math.ceil(SW / 2), PH = Math.ceil(SH / 2);
    for (let k = 2; k >= 0; k--) {
      const ek = f_pzSuave(ca * 1.6 - k * 0.3); if (ek <= 0) continue;
      const q0 = Math.round(sa0 + 6 + (a1 + 5 + k * 17 - sa0 - 6) * ek), r0 = Math.round(sb0 + 12 + (sb0 + 8 + (k & 1) * 3 - sb0 - 12) * ek), q1 = q0 + PW - 1, r1 = r0 + PH - 1;
      G.r(q0 - 2, r0 - 2, q1 + 2, r1 + 2, P.k);
      for (let v = 0; v < PH; v++) for (let u = 0; u < PW; u++) { let c = f_pzVideo(3, u * 2, v * 2, SW, SH, t, k); if (k > 0) for (const [i, j] of [[1, 0], [0, 1], [1, 1]]) c = c ?? f_pzVideo(3, u * 2 + i, v * 2 + j, SW, SH, t, k); if (c === null) c = ((u + v) & 1) ? P.cuadro : P.cuadroL; G.P(q0 + u, r0 + v, c); }
      const per = 2 * (PW + PH) + 4; for (let p = 0; p < per; p++) { const on = ((p + Math.floor(t * 8)) >> 1) & 1; let a, b; if (p < PW + 2) { a = q0 - 1 + p; b = r0 - 1; } else if (p < PW + PH + 4) { a = q1 + 1; b = r0 - 1 + p - PW - 2; } else if (p < 2 * PW + PH + 4) { a = q1 + 1 - (p - PW - PH - 4); b = r1 + 1; } else { a = q0 - 1; b = r1 + 1 - (p - 2 * PW - PH - 4); } G.P(a, b, on ? P.blanco : P.k); }
      if (ek > 0.95 && k > 0) { const pa = q0 - 3, pb = r0 + Math.round(PH / 2); G.r(pa - 2, pb - 1, pa + 1, pb + 1, P.k); G.P(pa - 1, pb, P.blanco); G.P(pa, pb, P.blanco); G.P(pa - 1, pb - 1, P.blanco); G.P(pa - 1, pb + 1, P.blanco); }
      capas[k] = [G.X(Math.round((q0 + q1) / 2)), G.Y(r0)];
    }
    f_pzNumero(R, o, ca > 0.6, '2002', G.X(a1 + 5 + 17 + Math.round(PW / 2)), G.Y(sb0 + 2));
  }
  return { arriba: [x, G.Y(b0 - 2)], pantalla: [G.X(0), G.Y(Math.round((sb0 + sb1) / 2))], capas };
}

// el color de la casilla (u, v) del vídeo i (0 ángel, 1 gigante, 2 candado, 3 esqueleto) en una pantalla de SW × SH;
// capa (solo en el 3): -1 todo; 0 el fondo; 1 solo el esqueleto; 2 solo la gente y la escalera (null: transparente)
function f_pzVideo(i, u, v, SW, SH, t, capa) {
  const P = F_PZ, cx = (SW - 1) / 2;
  if (i === 0) {
    // el ángel de luz en silueta, con alas, en una noche estrellada con rayos que bajan
    const g = v / SH;
    let c = g < 0.35 ? P.noche : g < 0.7 ? (f_pzU(u, v) < (g - 0.35) / 0.35 ? P.noche2 : P.noche) : (f_pzU(u, v) < (g - 0.7) / 0.3 ? P.noche3 : P.noche2);
    if (h(u, v, 160) > 0.965 && g < 0.6 && Math.sin(t * 3 + u * 7 + v) > -0.3) c = P.blanco;
    const dx = u - cx, ray = Math.abs(dx) < v * 0.22 + 1 && Math.sin(Math.atan2(dx, v + 4) * 18 + t) > 0.3; if (ray && v < 34) c = f_pzMez(c, P.angelS, 0.45);
    const hy = 17, ala = (lado) => { const du = lado * (u - cx); if (du < 1.5) return false; const ex = (du - 6) / 4.6, ey = (v - (hy + 7) + (du - 2) * 0.55) / 6; return ex * ex + ey * ey < 1; };
    const cabeza = Math.hypot(u - cx, v - hy) < 2.3, tunica = v > hy + 2 && v < hy + 18 && Math.abs(u - cx) < 1 + (v - hy - 2) * 0.3;
    if (ala(-1) || ala(1)) c = ((v + Math.abs(Math.round(u - cx))) % 3 === 0) ? P.angel : P.angelS;
    if (tunica) c = u < cx ? P.blanco : P.angel; if (cabeza) c = P.blanco;
    if (v > SH - 9 && v > SH - 9 + Math.sin(u * 0.5) * 2) c = P.k;
    return c;
  }
  if (i === 1) {
    // el gigante de espaldas, enorme, entre árboles diminutos, al atardecer
    const g = v / SH;
    let c = g < 0.3 ? (f_pzU(u, v) < g / 0.3 ? P.ocasoR : P.noche3) : g < 0.55 ? (f_pzU(u, v) < (g - 0.3) / 0.25 ? P.ocaso : P.ocasoR) : P.ocasoL;
    if (Math.hypot(u - 6, v - 27) < 3) c = P.solL;
    const hz = 34 + Math.round(Math.sin(u * 0.6) * 1.5); if (v > hz) c = v > 40 ? P.k : P.siluetaL;
    if (v > 36 && v < 41 && (u % 5 === 1) && v > 40 - (u % 3)) c = P.k;
    const gx = cx + 2, step = Math.sin(t * 2) > 0 ? 1 : -1;
    const cabeza = Math.hypot(u - gx, v - 10) < 2.6, torso = v >= 13 && v <= 26 && Math.abs(u - gx) < 4.5 - (v - 13) * 0.08, pierna = v > 26 && v < 41 && (Math.abs(u - (gx - 2 - (v - 26) * 0.08 * step)) < 1.4 || Math.abs(u - (gx + 2 + (v - 26) * 0.08 * step)) < 1.4);
    const brazo = v > 14 && v < 27 && (Math.abs(u - (gx - 5.4)) < 1 || Math.abs(u - (gx + 5.4)) < 1);
    if (cabeza || torso || pierna || brazo) c = (u < gx - 3 && v < 30) ? P.siluetaL : P.silueta;
    if (v >= 38 && v <= 40 && u >= 17 && u <= 19) c = v === 38 ? P.rojoS : P.pergS;
    if (v === 33 || v === 34) c = f_pzMez(c, P.blanco, 0.25);
    return c;
  }
  if (i === 2) {
    // el candado dorado con dos cadenas cruzadas sobre rojo oscuro
    const dr = Math.hypot(u - cx, (v - SH / 2) * 0.7) / (SH * 0.45);
    let c = f_pzU(u, v) < dr ? P.rojoS : P.tGS; if (dr > 1) c = P.k;
    for (const sg of [1, -1]) { const d = (u - cx) * sg - (v - SH / 2) * 0.55; if (Math.abs(d) < 1.6) c = ((v >> 1) & 1) ? P.plata : P.plataS; }
    const sc = Math.hypot(u - cx, v - 19), cuerpo = u >= cx - 6 && u <= cx + 6 && v >= 20 && v <= 32;
    if (sc < 5.6 && sc > 3.6 && v < 21) c = u < cx ? P.plataL : P.plata;
    if (cuerpo) { c = u === cx - 6 || v === 20 ? P.oroL : u === cx + 6 || v === 32 ? P.oroS : P.oro; if (Math.hypot(u - cx, v - 25) < 1.5 || (Math.abs(u - cx) < 0.6 && v >= 25 && v <= 28)) c = P.k; }
    return c;
  }
  // 3: el esqueleto enorme tumbado en la excavación, con gente diminuta y una escalera
  const g = v / SH;
  let fondo = g < 0.28 ? (f_pzU(u, v) < g / 0.28 ? P.cieloL : P.cielo) : (h(u, v, 170) > 0.85 ? P.arenaS : P.arena);
  if (g >= 0.28 && g < 0.31) fondo = P.arenaL;
  const fosa = ((u - cx) / (SW * 0.46)) ** 2 + ((v - 30) / 11) ** 2 < 1; if (fosa) fondo = h(u, v, 171) > 0.8 ? P.arenaS : f_pzMez(P.arena, P.arenaS, 0.6);
  // el esqueleto enorme (de dibujo, sin nada morboso): el cráneo con sus cuencas, la columna gruesa, las costillas, los
  // brazos, la pelvis y las piernas, con la luz arriba y la sombra abajo
  const seg = (x0, y0, x1, y1) => { const dx = x1 - x0, dy = y1 - y0, l2 = dx * dx + dy * dy, q = Math.max(0, Math.min(1, ((u - x0) * dx + (v - y0) * dy) / l2)); return Math.hypot(u - x0 - q * dx, v - y0 - q * dy); };
  let hueso = null;
  const cr = Math.hypot(u - 6, (v - 22) * 1.1);
  if (cr < 4.6) hueso = (Math.hypot(u - 4.4, v - 21.6) < 1.1 || Math.hypot(u - 7.6, v - 21.6) < 1.1 || (v > 25.2 && (u & 1))) ? P.k : (u > 7 && v > 23) || v > 25 ? P.huesoS : P.hueso;
  const sp = seg(10, 26, 22, 36); if (sp < 1) hueso = v > 26 + (u - 10) * 0.83 ? P.huesoS : P.hueso;
  for (let q = 0; q < 5; q++) { const pu = 11 + q * 2, pv = 26.8 + q * 1.66; if (Math.abs(u - pu) < 0.6 && Math.abs(v - pv) <= 4.4 - q * 0.3 && Math.abs(v - pv) >= 1) hueso = v < pv ? P.hueso : P.huesoS; }
  if (seg(11, 27, 13, 33) < 0.7 || seg(13, 33, 16, 35) < 0.7) hueso = P.hueso;
  if (Math.hypot((u - 22) / 2.6, (v - 36) / 2) < 1) hueso = Math.hypot(u - 22, v - 36) < 0.8 ? P.huesoS : P.hueso;
  if (seg(22, 37, 23, 42) < 0.8 || seg(20, 37, 19, 42) < 0.8) hueso = P.huesoS;
  if (Math.hypot(u - 23, v - 42) < 1.1 || Math.hypot(u - 19, v - 42) < 1.1) hueso = P.hueso;
  // la gente diminuta (con casco) y la escalera
  let gente = null;
  for (const [px, py] of [[17, 19], [6, 39], [14, 41]]) { if (u === px && v === py - 3) gente = P.oro; else if (u === px && v === py - 2) gente = P.piel; else if (u === px && (v === py - 1 || v === py)) gente = v === py ? P.tN : P.azul; }
  if ((u === 2 || u === 4) && v >= 28 && v <= 38) gente = P.madS; if (u === 3 && v >= 28 && v <= 38 && v % 2 === 0) gente = P.mad;
  if (capa === 0) return fondo; if (capa === 1) return hueso; if (capa === 2) return gente;
  return gente ?? hueso ?? fondo;
}

// el cielo de la noche encima de las puertas de cerca (y < 46, fuera de la esquina de Atom y de la barra del año): la
// Vía Láctea (un polvo de estrellas tramado en diagonal), tres capas de nebulosa a tres velocidades, estrellas grandes en
// cruz que titilan y una estrella fugaz cada ~9 s
function a_cieloPuertasG(R, t) {
  const { pset } = R, libre = (x, y) => y >= 0 && y < 46 && x >= 0 && x < 320 && !(x > 270 && y < 48) && !(y < 17 && x < 176);
  // la Vía Láctea: de (0, 44) a (270, 14), un polvo claro tramado con su franja oscura en medio
  for (let y = 15; y < 46; y++) for (let x = 0; x < 272; x++) { const d = (y - (44 - x * 0.11)), a = Math.exp(-(d * d) / 60), osc = Math.abs(d + 1 + Math.sin(x * 0.05) * 2) < 1.2;
    if (!libre(x, y) || osc) continue; const n = b_jRuido(x, y, 7, 130); if (a * (0.4 + n) > b_jBay(x, y) + 0.25) pset(x, y, b_jMez(R.pget(x, y), hex('#3a4a86'), 0.35 + a * 0.3));
    if (a > 0.3 && h(x, y, 131) < 0.06 * a) pset(x, y, h(x, y, 132) > 0.5 ? hex('#c8d0f0') : hex('#8a98d0')); }
  // tres capas de nebulosa (la de atrás, lenta y oscura; la de delante, más clara y rápida)
  for (let capa = 0; capa < 3; capa++) { const vel = 1.2 + capa * 2.2, col = [hex('#2a2c5e'), hex('#4a3a70'), hex('#7a6a9e')][capa], umbral = 0.62 + capa * 0.05;
    for (let y = 17 + capa * 4; y < 44; y += 1) for (let x = 0; x < 272; x++) { if (!libre(x, y)) continue; const xx = x + t * vel + capa * 97, v = b_jRuido(xx, y * 2.2, 22 - capa * 4, 133 + capa) * (1 - Math.abs(y - 30 - capa * 3) / 18);
      if (v > umbral + b_jBay(x, y) * 0.12) pset(x, y, v > umbral + 0.09 ? b_jMez(col, hex('#c8c4e8'), 0.25) : b_jMez(R.pget(x, y), col, 0.6)); } }
  // estrellas grandes en cruz que titilan (tres tamaños con las pequeñas de b_jPuertas)
  for (let k = 0; k < 7; k++) { const x = 8 + Math.round(h(k, 1, 134) * 256), y = 19 + Math.round(h(k, 2, 134) * 24); if (!libre(x, y)) continue; const b = Math.sin(t * (1.3 + h(k, 3, 134)) + k * 2);
    pset(x, y, hex('#fffbe8')); if (b > 0) { pset(x - 1, y, hex('#a8b4e8')); pset(x + 1, y, hex('#a8b4e8')); pset(x, y - 1, hex('#a8b4e8')); pset(x, y + 1, hex('#a8b4e8')); }
    if (b > 0.75) { pset(x - 2, y, hex('#5a6aa8')); pset(x + 2, y, hex('#5a6aa8')); pset(x, y - 2, hex('#5a6aa8')); pset(x, y + 2, hex('#5a6aa8')); } }
  // la estrella fugaz
  { const c = t % 9, n = Math.floor(t / 9); if (c < 0.8) { const u = c / 0.8, x0 = 30 + h(n, 1, 135) * 180, y0 = 20 + h(n, 2, 135) * 6;
    for (let i = 0; i < 14; i++) { const x = Math.round(x0 + u * 60 - i * 1.6), y = Math.round(y0 + u * 16 - i * 0.45); if (libre(x, y)) pset(x, y, i < 2 ? hex('#ffffff') : i < 6 ? hex('#c8d4f8') : hex('#6a7ab8')); } } }
}

// las zonas tranquilas: la barra del año (con sus cifras) y la de Atom
// el resplandor de un ángel de luz que se adapta a lo que tiene detrás: mira el brillo del fondo y aclara hacia un azul
// frío (noche) o hacia un blanco cálido (muro, atardecer, alba), en trama suave y con un latido; motas de luz que giran
// alrededor. col fuerza el color. Nunca oscurece ni pinta un fondo propio
function c_haloLuz(R, cx, cy, r, t, col = null) {
  const B = R.buf, lat = 0.85 + Math.sin(t * 3.1) * 0.15, FRIO = hex('#8ea2e8'), CALIDO = hex('#fff4dc');
  for (let y = Math.max(0, Math.floor(cy - r)); y <= Math.min(179, Math.ceil(cy + r)); y++) for (let x = Math.max(0, Math.floor(cx - r)); x <= Math.min(319, Math.ceil(cx + r)); x++) {
    const d = Math.hypot(x - cx, (y - cy) * 1.1) / r; if (d >= 1 || c_calma(x, y)) continue; const g = (1 - d) * (1 - d) * lat, i = y * 320 + x, p = B[i];
    const lu = ((p & 255) * 0.3 + ((p >>> 8) & 255) * 0.55 + ((p >>> 16) & 255) * 0.15) / 255, c = col ?? c_mezcla(FRIO, CALIDO, c_suave((lu - 0.25) / 0.35));
    const a = g * (lu > 0.5 ? 0.42 : 0.6) + (c_u(x, y) < g * 0.9 ? 0.08 : 0); if (a > 0.02) B[i] = c_mezcla(p, c, Math.min(0.75, a)); }
  for (let k = 0; k < 7; k++) { const an = t * (0.8 + (k % 3) * 0.3) + k * 0.9, rr = r * (0.55 + 0.3 * Math.sin(t * 1.3 + k)), px = Math.round(cx + Math.cos(an) * rr), py = Math.round(cy + Math.sin(an) * rr * 0.8);
    if (px < 0 || px > 319 || py < 0 || py > 179 || c_calma(px, py)) continue; if (Math.sin(t * 5 + k * 2) > -0.2) B[py * 320 + px] = c_mezcla(B[py * 320 + px], hex('#ffffff'), 0.8); }
}

// el techo de un interior: una viga maestra ahumada de punta a punta (y 0 – y1), con vetas largas y suaves y el hollín
// más oscuro arriba; las cabezas de los rollizos (con sus anillos) asoman debajo solo en x 178–268 y en el borde
// izquierdo: encima de la barra del año (x 20–170) y de la zona de Atom (x 272–319) la viga queda tranquila
function d_eTechoTranquilo(R, y1, sem) {
  const P = d_eP, base = d_eMez(P.viga, P.vigaS, 0.25);
  for (let y = 0; y <= y1; y++) for (let x = 0; x < 320; x++) {
    let c = base; const g = h(Math.floor((x + y * 29) / 26), y, sem);
    if (g < 0.22) c = d_eMez(base, P.vigaS, 0.55); else if (g > 0.86) c = d_eMez(base, P.vigaL, 0.3);
    if (y === y1 - 1) c = d_eMez(base, P.vigaL, 0.25); if (y === y1) c = P.k;
    R.pset(x, y, d_eMez(c, P.k, 0.3 * (1 - y / y1)));
  }
  for (const x of [6, 188, 208, 228, 248, 265]) {
    R.disco(x, y1 + 2, 3, P.k); R.disco(x, y1 + 2, 2, P.vigaS); R.pset(x, y1 + 2, P.viga); R.pset(x - 1, y1 + 1, P.vigaL);
    R.rect(x - 3, y1 + 5, x + 3, y1 + 5, d_eMez(P.muroD, P.k, 0.3));
  }
}

// la máscara de lo que se ve del fondo lejano en la iglesia (y 40–111), por lienzo, y la cresta de las lomas de
// bancales (tercer término) en cada x
const d_eIgLejos = new WeakMap();

const d_eLomaY = (x) => Math.round(95 - 5 * Math.sin(x * 0.018 + 0.6) - 3 * Math.sin(x * 0.051 + 2));

// la ventana gótica del plano de la balda (a la izquierda, en el muro de piedra junto a la estantería): el hueco de
// cristal va de x 12 a 54, del arco (punta en y ~27, arranque en y 52) al alféizar (y 120)
const e_EV0 = 12, e_EV1 = 54, e_EVS = 52, e_EVR = 26, e_EVY1 = 120;

const e_enVentEst = (x, y, m = 0) => {
  if (x < e_EV0 - m || x > e_EV1 + m || y > e_EVY1 + m) return false; if (y >= e_EVS) return true; const R2 = (e_EVR + m) ** 2;
  return (x - (e_EV1 - e_EVR)) ** 2 + (y - e_EVS) ** 2 <= R2 && (x - (e_EV0 + e_EVR)) ** 2 + (y - e_EVS) ** 2 <= R2;
};

// cada estación vista por la ventana de la balda: cielo (dos tonos), copa del árbol (tres tonos o null: ramas desnudas),
// lo que cae, y la luz que entra (tinte)
const e_ESTB = [
  { cielo: ['#b8c0cc', '#dfe3ea'], copa: null, nieve: true, cae: '#ffffff', luz: '#dce8f8' },
  { cielo: ['#8ec0e8', '#cce4f2'], copa: ['#f4c0d0', '#e08aa6', '#fbe0ea'], cae: '#f8d0dc', luz: '#fbe0ea' },
  { cielo: ['#3e88d4', '#94c4ec'], copa: ['#4e9a3a', '#2c6a26', '#7cbc50'], cae: null, luz: '#fff0b0' },
  { cielo: ['#c8a878', '#ecd4a8'], copa: ['#e07a26', '#a8441a', '#f4b03c'], cae: '#d8702a', luz: '#ffc878' },
];

// lo de fuera de la ventana de la balda (est 0–1 recorre invierno, primavera, verano y otoño con un fundido tramado en el
// último tercio de cada una; null: lluvia gris): cielo tramado, una nube que pasa, la aguja y los tejados de la ciudad,
// la rama del árbol de delante con la copa de la estación, y lo que cae (nieve, pétalos, hojas; vencejos en verano)
function e_ventanaEst(R, t, est) {
  const { pset } = R, s4 = est == null ? null : Math.max(0, Math.min(0.999, est)) * 4, i0 = s4 == null ? 0 : Math.floor(s4), f = s4 == null ? 0 : Math.max(0, (s4 - i0 - 0.62) / 0.38);
  const LL = { cielo: ['#7a828e', '#9aa2ac'], copa: ['#3a5a3a', '#2a442a', '#4a6a44'], cae: null, luz: '#c8d0dc', lluvia: true };
  const nx = 12 + ((t * 3) % 70) - 20;   // la nube que cruza
  for (let y = 24; y <= e_EVY1; y++) for (let x = e_EV0; x <= e_EV1; x++) {
    if (!e_enVentEst(x, y)) continue;
    const S = s4 == null ? LL : e_ESTB[(e_um(x, y) < f ? i0 + 1 : i0) % 4];
    let c = hex(e_um(x, y) < (y - 24) / 80 ? S.cielo[1] : S.cielo[0]);
    // la nube (dos tonos)
    const dn = Math.hypot((x - nx) / 2.2, y - 40); if (dn < 5 || Math.hypot((x - nx - 6) / 2, y - 38) < 4) c = hex(S.lluvia ? '#b0b6be' : y < 39 ? '#ffffff' : '#e4e6ec');
    // la aguja, la torre almenada y los tejados de pizarra
    const ag = Math.abs(x - 22) <= (y - 66) * 0.14 && y > 66, torre = x >= 40 && x <= 50 && y >= 86 && !(y < 89 && (x & 2));
    if (ag || torre || (x >= 18 && x <= 26 && y >= 82)) c = x < 22 || (torre && x < 44) ? hex('#d0c09a') : hex('#a8987a');
    if (ag && y > 74 && y < 78 && x === 22) c = hex('#5a5040');
    const tej = 102 + Math.round(e_vn(x / 6, 1, 851) * 3); if (y > tej) c = (y - tej) % 4 === 0 ? hex('#4a5060') : x % 8 === 0 ? hex('#7a6a5a') : hex('#626a7a');
    if (S.nieve && (y === tej + 1 || y === tej + 2 || (ag && y < 72) || (torre && y < 90))) c = hex('#f4f6fa');
    // la rama que entra por la derecha con sus ramitas
    const rama = Math.abs(y - (58 - (54 - x) * 0.45)) < (x > 44 ? 2 : 1.2) && x > 24 || Math.abs(x - (36 + (y - 50) * 0.5)) < 1 && y > 40 && y < 50;
    // la copa: tres masas de hojas (o de flor) alrededor de la rama
    const dc = Math.min(Math.hypot(x - 46, (y - 44) * 1.1) / 15, Math.hypot(x - 30, (y - 44) * 1.2) / 10, Math.hypot(x - 44, (y - 62) * 1.3) / 9);
    if (S.copa && dc < 1) { const n = e_vn(x / 3, y / 3, 852); if (n > 0.3 || dc < 0.6) c = hex(n > 0.68 ? S.copa[2] : n > 0.46 ? S.copa[0] : S.copa[1]); }
    else if (rama) c = hex('#3a2a1e');
    else if (!S.copa && dc < 1 && ((x * 3 + y * 5) % 13 === 0 || Math.abs(x - 44 + (62 - y) * 0.7) < 0.6 && y > 40)) c = hex('#4a3a2a');
    if (S.nieve && (rama || dc < 1) && ((x + y) % 3 === 0) && (y & 1)) c = hex('#ffffff');
    if (S.nieve && y >= e_EVY1 - 1) c = hex('#f4f6fa');   // la nieve en el alféizar de fuera
    pset(x, y, c);
  }
  // lo que cae, recortado al hueco
  const S = s4 == null ? LL : e_ESTB[i0 % 4];
  R.recorte([e_EV0, 24, e_EV1, e_EVY1]);
  for (let k = 0; k < 18; k++) {
    const sp = S.lluvia ? 70 : S.nieve ? 9 : 14, y = 24 + ((h(k, 1, 853) * 96 + t * sp) % 98), x = e_EV0 + ((h(k, 2, 853) * 42 + (S.lluvia ? t * 10 : Math.sin(t * 1.3 + k) * 3 + t * 4)) % 43);
    const X = Math.round(x), Y = Math.round(y); if (!e_enVentEst(X, Y)) continue;
    if (S.lluvia) R.linea(X, Y, X - 1, Y + 3, hex('#c8d4e0'));
    else if (S.cae) { pset(X, Y, hex(S.cae)); if (!S.nieve && k % 2 === 0) pset(X + 1, Y + (Math.sin(t * 4 + k) > 0 ? 0 : 1), e_mez(hex(S.cae), hex('#000000'), 0.25)); }
  }
  if (!S.lluvia && !S.cae) for (let k = 0; k < 2; k++) { const bx = e_EV0 + ((t * 16 + k * 23) % 48) - 2, by = 34 + k * 9 + Math.sin(t * 2 + k) * 2; if (e_enVentEst(Math.round(bx), Math.round(by), -2)) e_ave(R, bx, by, t, hex('#2a2a30'), k); }
  R.recorte(null);
  // la lluvia que resbala por el cristal
  if (S.lluvia) for (let k = 0; k < 7; k++) { const x = e_EV0 + 3 + Math.round(h(k, 1, 854) * 36), y = Math.round(40 + ((h(k, 2, 854) * 70 + t * (4 + k % 3 * 3)) % 76)); if (e_enVentEst(x, y + 2)) { pset(x, y, hex('#e8f0f8')); pset(x, y + 1, hex('#b8c8d8')); } }
  // los plomos en rombo, el parteluz y el travesaño de piedra
  for (let y = 24; y < e_EVY1; y++) for (let x = e_EV0; x <= e_EV1; x++) if (e_enVentEst(x, y) && ((x + y) % 9 === 0 || (x - y + 900) % 9 === 0)) e_luz(R, x, y, hex('#2a2a30'), 0.4);
  R.rect(32, 28, 34, e_EVY1, hex('#b8aa8a')); R.rect(32, 28, 32, e_EVY1, hex('#d8ccae')); R.rect(34, 28, 34, e_EVY1, hex('#7a6c54'));
  R.rect(e_EV0, 76, e_EV1, 78, hex('#b8aa8a')); R.rect(e_EV0, 76, e_EV1, 76, hex('#d8ccae')); R.rect(e_EV0, 78, e_EV1, 78, hex('#7a6c54'));
  // el brillo del cristal, que corre despacio
  const bx = e_EV0 + ((t * 5) % 70) - 10; for (let y = 54; y < 118; y++) { const x = Math.round(bx + (118 - y) * 0.35); if (e_enVentEst(x, y) && x !== 33 && (y & 1)) e_luz(R, x, y, hex('#ffffff'), 0.35); }
  return S;
}

// el reloj de arena del alféizar (x, y: el centro de la base): la arena cae y la de arriba mengua; da la vuelta cada 8 s
function e_relojArena(R, x, y, t) {
  const { rect, pset } = R, u = (t % 8) / 8, ma = hex('#8a5a2a'), maL = hex('#b88a4a'), vi = hex('#cfd8de'), ar = hex('#e8c878'), arS = hex('#b8984a');
  rect(x - 5, y - 1, x + 5, y, ma); rect(x - 5, y - 1, x + 5, y - 1, maL); rect(x - 5, y - 16, x + 5, y - 15, ma); rect(x - 5, y - 16, x + 5, y - 16, maL);
  for (const cx of [x - 4, x + 4]) rect(cx, y - 14, cx, y - 2, hex('#6a4220'));
  for (let j = 0; j < 12; j++) { const w = Math.round(Math.abs(j - 5.5) * 0.55) + 1, yy = y - 14 + j; pset(x - w, yy, vi); pset(x + w, yy, vi);
    const arriba = j < 6, lleno = arriba ? j >= Math.round(1 + u * 5) : j >= 12 - Math.round(1 + u * 5); if (lleno) for (let i = -w + 1; i <= w - 1; i++) pset(x + i, yy, (i + j) & 1 ? ar : arS); }
  if (u < 0.97) for (let j = 6; j < 12; j++) if ((j + Math.floor(t * 12)) % 2) pset(x, y - 14 + j, ar);
  pset(x - 2, y - 12, hex('#ffffff'));
}
