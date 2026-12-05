// Fontanería y decorados del episodio 51 (Dune, resumen: todo lo que pasó antes de la Parte Tres), con el canon del 43
// (relato hablado, ATOM EN ESCENA con atom-personaje.js y PAUSAS «fíjate» en gris azulado), al nivel de
// episodios/ESTANDAR.md: el detalle de siempre. Reutiliza A el planeta de arena NUESTRO del 33 (du-comun.js: planeta),
// B la ciudadela de Arrakeen, C Caladan y D el sietch del 44 (pa-comun.js: ciudadela, caladan, sietch) y el estudio de las
// pausas del 43 (hm-comun.js: estudio), y añade: E Giedi Prime (giedi), F el campo imperial al pie de la Muralla Escudo
// (campo), G los interiores de la traición (interior) y H los sitios reales de las pausas (pausas).
// DERECHOS: NADA de las películas de Dune (ni actores, ni vestuario, ni naves, ni arquitectura, ni el diseño de sus
// gusanos, ni sus colores característicos): todo es NUESTRO, a partir de lo que dice el libro. Sin letras (solo números y
// símbolos). Personajes: ELENCO_PA (pixel-chibi.js), por sus atributos. LA VIOLENCIA NUNCA SE VE (la guerra santa, con
// mapas y luces; la quemapiedras, un destello de lejos; las muertes se cuentan; nada de armas en uso, cuerpos ni sangre).
// CADA ENCUADRE TRAE DOS CÁMARAS (o.camara: 'general' y la otra de su cabecera); lo que va delante de los personajes, en
// <x>Delante. Desde el 43 la esquina de Atom ya no hace falta dejarla vacía; la barra del tiempo (x 20–170, y 0–14), sí.
//
//   import * as T from '/atomo/plato/escenas/dr-comun.js';
//   const { E, R, M } = await T.preparar('dr-gancho');
//   T.rodar(E, R, [[0, (t) => T.giedi(R, t, { encuadre: 'mesa' })]], { año: 1 });
import { escena } from '/atomo/plato/escena.js';
import { crearRoma } from '/atomo/plato/kits/pixel-roma.js';
import { conChibi, ELENCO_CHIBI, tela } from '/atomo/plato/kits/pixel-chibi.js';
// el reparto del 44 y el del 51 por su nombre (ELENCO_CHIBI lo pisan las uniones posteriores: lo aprendido en el 43)
export { ELENCO_PA as PA, ELENCO_DR as DR } from '/atomo/plato/kits/pixel-chibi.js';
import { hex } from '/atomo/plato/kits/pixel-retro.js';
import { chincheta } from '/atomo/plato/escenas/ov-mapas.js';
import { mapa } from '/atomo/plato/escenas/fa-comun.js';
import { C as COV, rodar as rodarOv, primerT, cielo, arbol, bandada, viento, gato, mano, brazo, silla, visto, tinte, monitorGrande, halcon, fugaz, motas } from '/atomo/plato/escenas/ov-comun.js';
import { a_cifras } from '/atomo/plato/escenas/do-comun.js';
import * as AT from '/atomo/plato/escenas/atom-personaje.js';

export { primerT, cielo, arbol, bandada, viento, gato, mano, brazo, silla, visto, tinte, monitorGrande, halcon, fugaz, motas, chincheta, tela, mapa, ELENCO_CHIBI, a_cifras, AT };
// A · el planeta de arena NUESTRO (del 33), B · la ciudadela, C · Caladan y D · el sietch (del 44) y el estudio de las
// pausas (del 43): se usan tal cual, con sus cabeceras en du-comun.js, pa-comun.js y hm-comun.js
export { planeta, planetaDelante } from '/atomo/plato/escenas/du-comun.js';
export { ciudadela, ciudadelaDelante, caladan, caladanDelante, sietch, sietchDelante } from '/atomo/plato/escenas/pa-comun.js';
export { estudio, estudioDelante } from '/atomo/plato/escenas/hm-comun.js';

const pal = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, hex(v)]));
export const C = {
  ...COV,
  ...pal({
    // el desierto: arena, sombra de duna, roca
    arena: '#d8a868', arenaS: '#a8784a', roca: '#6a4a3a', rocaS: '#3e2a24',
    // la ciudadela: piedra de arenisca pulida, bronce, sombra fresca, los estandartes verde y negro
    piedra: '#c8b088', piedraS: '#8a7458', bronce: '#b88a3a', bronceL: '#e8c060', estandarte: '#2a4a3a', estandarteN: '#1a1620',
    // Caladan: el mar gris verdoso, la piedra húmeda, el verde de los Atreides
    mar: '#4a6a72', marL: '#8aaab0', piedraH: '#6a6e72', verdeAt: '#2e6a4a',
    // la especia: el azul de los ojos y el naranja del polvo
    especiaAzul: '#5a8ae8', especia: '#e88a3a',
    // Giedi Prime: negro, grises fríos y un sol pálido; el oro y el rojo oscuro del emperador; el verde de las pausas
    giediN: '#16141a', giediG: '#4a4a52', giediL: '#8a8a94', solPalido: '#e8e4d8', oroImp: '#c8a040', rojoImp: '#6a2a2a',
    pino: '#3a5a3a', azafranM: '#7a4a9a', azafranR: '#d84a3a', terraza: '#a8946a', verdeLoess: '#6a9a4a',
  }),
};

export async function preparar(id) {
  const E = await escena(id, 'ep51');
  const R = conChibi(await crearRoma(document.getElementById('lienzo')));
  // la barra del tiempo va en años desde la llegada a Arrakis (los libros cuentan el tiempo así): la duna (0–3, las dos
  // películas que resume el 51) y la corona (11–14, lo que viene en la Parte Tres, solo en el cierre)
  Object.assign(R.ICONOS, {
    duna: ['.......', '.......', '...##..', '..####.', '.######', '#######', '#######'],
    corona: ['#.#.#.#', '#######', '#.###.#', '#######', '.#####.', '.......', '.......'],
  });
  R.tramosTiempo([[0, 3, R.PALA.ORO, 'duna'], [11, 14, R.PALA.ROJO, 'corona']]);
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

// ── E · Giedi Prime, el planeta de los Harkonnen ─────────────────────────────────────────────────────────────────
// NUESTRO (nada de las películas: ni su arquitectura de bloques ni su blanco y negro): un mundo industrial de basalto
// negro pulido y acero frío, torres afiladas como agujas con retranqueos y ventanitas, chimeneas de fundición que echan
// humo, el resplandor naranja de los hornos y un sol pálido detrás de un cielo de humo ocre; geometría dura y simétrica y
// un único símbolo: el triángulo de bronce (sin letras). NADA MORBOSO (ni sangre ni torturas): el miedo se cuenta con
// sombras y silencio. Lo fijo de cada cámara va en un búfer; encima, lo vivo: el cielo con nubes de humo de tres tonos a
// tres velocidades, el humo de las chimeneas, las luces rojas de las agujas, naves pequeñas que cruzan, cuervos, las
// lámparas que se mecen, las velas, los braseros, los estandartes, el polvo en la luz y el público.
// o.encuadre:
//   'mesa' (por omisión), cámara 'general': LA SALA DEL BARÓN: salón alto de basalto pulido en paneles con vetas, cuatro
//     pilastras de arista (centros x 30, 110, 210, 290) con capitel de bronce, techo artesonado oscuro, tres ventanales
//     apuntados (x 57–83, 142–178, 237–263; y 20–94) por los que se ven las agujas de la ciudad, chimeneas con humo y el
//     sol pálido; dos estandartes negros con el triángulo (x 87–99 y 221–233), dos apliques de llama fría (x 47 y 273,
//     y 60), un brasero de bronce en el suelo (x 290, pies 134), tres lámparas frías colgadas sobre la mesa (x 90, 116,
//     141) que se mecen, haces de luz con polvo y un suelo de losas pulidas en perspectiva con el reflejo de los
//     ventanales. La MESA LARGA de piedra en perspectiva cruza el plano en diagonal: el extremo cercano abajo a la
//     izquierda (canto de x 30, y 150 a x 115, y 161) y el del fondo bajo el ventanal central (x 144–176, y 112); encima,
//     dos candelabros con velas que tiemblan, una bandeja con uvas y frutas, platos, una jarra y copas. Al fondo de la
//     mesa, de frente, LA SILLA de respaldo alto (x 148–172, punta en y 66) contra el ventanal: el duque, R.actor(x 153,
//     pies 120), de frente (la mesa le tapa las piernas: asoman cabeza y hombros). En primer término, la SILLA DEL BARÓN
//     vista por detrás (respaldo x 56–88, y 152–179): el barón, R.actor(x 65, pies 172) asoma por encima y la escena lo
//     levanta. De pie, delante de la mesa: suelo y 150, libre x 140–270.
//     cámara 'silla': la silla del fondo de cerca, de frente: el respaldo alto (x 149–185, punta en y 62) contra el gran
//     ventanal (x 112–216, y 18–116) con las agujas, el humo y el sol; pilastras, dos estandartes (x 54–72 y 256–274),
//     dos apliques (x 30 y 298, y 70); la mesa se pierde hacia nosotros (canto del fondo y 141, x 126–208; abajo,
//     x 62–272) con candelabros, copas, platos, la bandeja y la jarra. Quien se sienta: R.actor(x 160, pies 150) (asoman
//     cabeza y hombros). De pie a los lados: suelo y 150, x 24–96 y 222–290.
//   o.gas 0–1 (o una función de t), en las dos cámaras: la nube verde tramada nace en la silla del fondo y llena la sala,
//     más espesa abajo, con jirones claros que se mueven (sin cuerpos a la vista); se pinta en giediDelante, por encima de
//     todo (o.sinGas true la quita; T.e_gas(R, t, g, x, y) la pinta suelta).
//   'arena': EL ANFITEATRO DE GIEDI PRIME, de día bajo el sol pálido (x 226, y 22): cielo de humo con la ciudad de agujas
//     detrás; nueve gradas negras en cuenco (borde de arriba y 46 en el centro, y 38 en los lados) llenas de siluetas sin
//     cara, cuatro escaleras, el palco en el centro (x 132–188, y 30–74, con su dosel en punta y gente dentro) sobre una
//     torre con dos estandartes negros con el triángulo (x 141–153 y 167–179, hasta y 108), banderolas en el borde que
//     ondean (x 36, 96, 224, 262), el muro del ruedo (arriba y 106–114, abajo y 132) con la puerta de rastrillo central
//     (x 147–173) y dos laterales (x 54–72 y 248–266), braseros encima (x 96 y 224) y el ruedo de arena gris con rastrillado,
//     huellas, piedras, la sombra de las gradas a la izquierda, dos mozos pequeños que rastrillan junto al muro y
//     remolinos de polvo. o.multitud 0–1 (o función de t): la gente se levanta y agita los brazos. Suelo y 150, libre
//     x 40–280 (y 136–160). Delante: la barandilla de hierro del primer término (y 158–179).
//     Cámara 'palco': desde el ruedo, mirando arriba: el palco grande (x 80–240; dosel en punta hasta y 16, columnas,
//     tres sitiales al fondo y el triángulo de bronce en el muro), su antepecho (y 80–98) con el triángulo grande, tres
//     estandartes que cuelgan debajo (x 96–112, 150–170 y 208–224, hasta y 140), las gradas llenas a los dos lados, el
//     muro del ruedo (y 124–144) con una puerta a la izquierda y antorchas, y la arena (y 144–179). Quien está en el palco:
//     R.actor(x 120–196, pies 86) (el antepecho, en giediDelante, le tapa del pecho abajo). En el ruedo: suelo y 150,
//     libre x 30–290.
// Devuelve { encuadre, camara, suelo, libre, … } con la geometría: silla, baron, mesa (el polígono del tablero), gas
// (de dónde nace), palco, puerta, sol.
// Llama a giediDelante después de los actores, con las mismas opciones: en 'mesa' pinta la mesa (que tapa al duque y a
// quien esté detrás) y después la silla del barón y el gas; con o.pieza 'mesa' solo la mesa y con o.pieza 'primer' solo
// la silla del barón y el gas (orden: giedi → duque → giediDelante({pieza: 'mesa'}) → barón y los que están de pie
// delante de la mesa → giediDelante({pieza: 'primer'})). En 'arena', la barandilla del primer término; en 'palco', el
// antepecho del palco.
export function giedi(R, t, o = {}) {
  const enc = o.encuadre ?? 'mesa', cam = o.camara ?? 'general';
  if (enc === 'arena') return cam === 'palco' ? e_palco(R, t, o) : e_arena(R, t, o);
  return cam === 'silla' ? e_silla(R, t, o) : e_sala(R, t, o);
}
// lo que va por delante de los personajes en Giedi Prime (después de los actores, con las mismas opciones)
export function giediDelante(R, t, o = {}) {
  const enc = o.encuadre ?? 'mesa', cam = o.camara ?? 'general', pieza = o.pieza ?? 'todo';
  if (enc === 'arena') { if (cam === 'palco') e_antepecho(R, t, o); else e_barandilla(R, t, o); return {}; }
  const g = e_val(o.gas, t);
  if (cam === 'silla') {
    if (pieza !== 'primer') e_mesaSillaDelante(R, t);
    if (pieza !== 'mesa' && !o.sinGas) e_gas(R, t, g, 167, 130);
    return {};
  }
  if (pieza !== 'primer') e_mesaSalaDelante(R, t);
  if (pieza !== 'mesa') { e_sillaBaron(R); if (!o.sinGas) e_gas(R, t, g, 160, 104); }
  return {};
}
// ── F · El campo imperial al pie de la Muralla Escudo ─────────────────────────────────────────────────────────────
// NUESTRO (nada de las películas): la cordillera de roca que protege la capital (la Muralla Escudo), el campamento del
// emperador a sus pies (tiendas de lona gris con ribetes de oro y bajos rojo oscuro, el pabellón octogonal, estandartes
// con un LEÓN como símbolo, sin letras) y la tormenta de arena, tramada en TRES CAPAS (la pared alta del fondo, los
// rollos bajos y oscuros del medio y las rachas que corren por el llano). Sin muertos, sin armas en uso.
// Devuelve la geometría del encuadre: { encuadre, camara, suelo, libre: [x0, x1], … } (lo de cada uno, abajo).
// o.encuadre:
//   'muralla' (por omisión), cámara 'general': atardecer de tormenta. Cielo tramado de nueve tonos (violeta arriba,
//     naranja abajo) con franjas de polvo, el sol velado (236, 40; r 9) con bandas de polvo delante, nubes de polvo de
//     tres tonos a tres velocidades por detrás de la cresta y tres pájaros que planean. La MURALLA a lo ancho: una
//     cresta lejana y pálida detrás y el muro de roca dentado delante (cresta y ≈ 34–66, pie y ≈ 104) con contrafuertes
//     a la luz del sol (que viene de la derecha), estratos, cornisas, grietas, barrancos y canchales al pie. El CAMPAMENTO
//     a sus pies, a la derecha (x 150–300, y 100–140): tres filas de tiendas que crecen hacia nosotros, el pabellón
//     octogonal del emperador (224, 131) con dos mástiles con el león, banderolas en las cumbreras que ondean, puertas
//     con luz que parpadea, braseros con humo, la empalizada de estacas y cuerda y centinelas pequeños que hacen la
//     ronda. El llano con dunas bajas, rizaduras y peñas, y la loma de primer término (cresta y ≈ 146; los pies en 160)
//     con pisadas y cuatro matas secas que se mecen (x 12, 146, 214, 262).
//     o.tormenta 0–1 (0,35 por omisión): hasta dónde ha llegado la tormenta desde la izquierda (su frente en
//     x = −30 + 220·o.tormenta): la pared parda alta del fondo, los rollos oscuros del medio que giran y las rachas de
//     arena que corren por delante del frente por el llano; se mueve sola (bulle y rueda con t).
//     o.brecha 0–1: en la roca de x 118: un DESTELLO blanco (0–0,25, aclara toda la pantalla y se apaga), una NUBE DE LUZ
//     (un penacho con resplandor que sube por encima de la cresta y se tuerce con el viento: blanca, luego naranja, luego
//     polvo que se deshace hacia 1; nunca por encima de y 30) y un BOQUETE que se abre en el muro (0,12–0,6; al final,
//     de y ≈ 50 a ≈ 96 y 42 px de ancho) con sus paredes de roca, el filo al rojo que se enfría, piedras que caen, polvo
//     que sigue saliendo y el canchal que crece al pie. Sin muertos. Por él se ve el cielo encendido del otro lado.
//     o.gusanos 0–1: tres OLAS DE ARENA que salen del pie de la brecha y cruzan el llano hacia el campamento (una a la
//     izquierda y adelante, dos a la derecha): el lomo de arena con su proa que rompe, la espuma de arena, el surco
//     detrás y, encima de cada una, dos o tres SILUETAS DE JINETES con sus garfios y las capas al viento (del bicho no se
//     ve nada más que el lomo anillado asomando). Suelo y 160, libre x 20–300.
//     Devuelve además: hor (104, el pie de la muralla), brecha: [118, y del centro del boquete], nube: [x, y de la cima]
//     o null, frente (x del frente de la tormenta), campamento: [150, 300], pabellon: [224, 131], sol, gusanos: lista de
//     { x, y } (la proa de cada ola, o vacía).
//     cámara 'tiendas': entre las tiendas, a ras de suelo, con la misma luz: la muralla y la tormenta al fondo (la
//     tormenta asoma a la izquierda), filas de tiendas pequeñas con sus luces, una TIENDA GRANDE a la izquierda (x 0–96,
//     puerta abierta en x 40–66 con la luz de dentro: alfombra, cofre y lámpara, recortados a su hueco; la solapa ondea)
//     y otra a la derecha (x 250–320, por debajo de la esquina de Atom), el ESTANDARTE del león en su mástil (x 210,
//     pie en y 141; ondea), el brasero con su fuego y su humo (x 118, pie en y 136), cajas y tinajas (x 160–196,
//     y 124–140), la esterilla de la puerta (y 148–153), un remiendo en la lona, tres pellejos de agua colgados (x 255–275),
//     un rastro de pisadas, guijarros, montoncitos de arena; vientos de las tiendas a sus estacas (x 96, 112, 238); dos
//     centinelas pequeños que cruzan al fondo (y 120) y un criado con una tinaja; arena que corre. o.tormenta mueve el
//     frente, que aquí va 90 px más adelantado (x = 60 + 220·o.tormenta) y solo pasa por DETRÁS de las tiendas.
//     Suelo y 150, libre x 40–250 (puerta de la tienda en x 40–66, la alfombra en y 142–152).
//   'duelo': EL CLARO DEL DUELO, de noche, con la tormenta ya pasada: cielo de noche tramado con estrellas que titilan,
//     la luna grande (214, 36) y la pequeña, velos de polvo de tres tonos; la Muralla en silueta con el boquete abierto
//     (x ≈ 96) y un resplandor; tiendas oscuras con las puertas encendidas; el CÍRCULO de arena apisonada (centro
//     140, 154; de x 30 a 250) con rodadas de pies, la cuerda y sus estacas; ANTORCHAS en mástil (x 34, 92, 188, 246) con
//     su luz que tiembla en la arena; el CORRO de siluetas (8–12 px, sin caras) detrás del círculo (y 128–134), que se
//     mecen y alzan los brazos; al fondo a la derecha, el PABELLÓN del emperador abierto (x 236–318, techo por debajo de
//     y 52) con el telón de pliegues, dos lámparas colgadas que se mecen, alfombra, la tarima (y 146–152, x 238–306) con
//     dos braseros encendidos (x 244 y 300) y el TRONO DE CAMPAÑA (x 262; respaldo hasta y 110 con el león, asiento en
//     y 136) con dos estandartes. Estacas y cuerda por el borde de atrás del círculo. o.corro 0–1 (0,5): cuánto se agita
//     el corro (cuántos alzan los brazos).
//     Suelo y 150, libre x 40–240; en la tarima, los pies en y 146.
//     cámara 'cerca': los dos que se baten, de cerca y desde abajo: la LUNA GRANDE baja y enorme detrás (centro 156, 110;
//     r 42; de x 114 a 198) para que se lean las siluetas, el cielo de noche con estrellas y velos de polvo de tres tonos
//     que la cruzan, el horizonte en y 142 con la Muralla lejana, tiendas con la puerta encendida y el CORRO en contraluz
//     (siluetas de 8–11 px que se recortan contra la luna y alzan los brazos), dos antorchas en los lados (x 25 y 293,
//     llama en y ≈ 112) con su luz en la arena y el reflejo de la luna. Suelo y 150, libre x 60–260; los dos que se baten,
//     con R.actor en x 118 y 172 (centros 125 y 179): cabeza y tronco quedan delante de la luna.
// Llama a campoDelante después de los actores: estacas y cuerdas en primer término (y lo que se diga allí).
export function campo(R, t, o = {}) {
  const enc = o.encuadre === 'duelo' ? 'duelo' : 'muralla', cam = o.camara ?? 'general';
  if (enc === 'duelo') return cam === 'cerca' ? f_dueloCerca(R, t, o) : f_duelo(R, t, o);
  return cam === 'tiendas' ? f_tiendas(R, t, o) : f_muralla(R, t, o);
}
// lo de delante de los personajes en cada encuadre de campo(); se llama después de los actores, con las mismas opciones.
// Nada sube por encima de y 160 salvo en los bordes (x < 44, x > 280): no tapa caras.
//   'muralla' general: dos estacas con su cuerda en las esquinas de abajo, una peña a la derecha (x 284–320) y rachas de
//     arena a ras de suelo (más con la tormenta cerca).
//   'muralla' tiendas: las estacas de los vientos de las dos tiendas grandes (x 6–36 y 284–314) con sus cuerdas tensas
//     que suben a las lonas, un cesto volcado y rachas de arena por delante de los pies.
//   'duelo' general: la cuerda del círculo que cuelga entre estacas a lo largo del borde de abajo (y 168–176), la
//     antorcha de primer término a la izquierda (x 10) y las cabezas en silueta de los que miran (esquinas de abajo).
//   'duelo' cerca: la cuerda del círculo y sus estacas abajo, y chispas de las antorchas que suben.
export function campoDelante(R, t, o = {}) {
  const enc = o.encuadre === 'duelo' ? 'duelo' : 'muralla', cam = o.camara ?? 'general', P = f_P;
  if (enc === 'muralla') {
    const fr = f_frente(o, t);
    if (cam === 'tiendas') {
      // las estacas de los vientos y sus cuerdas tensas hacia las lonas
      f_estaca(R, 14, 178, 12, P.madera); f_estaca(R, 32, 176, 10, P.madera); f_estaca(R, 300, 178, 12, P.madera); f_estaca(R, 286, 175, 9, P.madera);
      f_cuerda(R, 14, 167, 0, 128, 0.2, t, P.cuerda); f_cuerda(R, 32, 167, 4, 112, 0.2, t, P.cuerda);
      f_cuerda(R, 300, 167, 319, 126, 0.2, t, P.cuerda); f_cuerda(R, 286, 167, 319, 112, 0.2, t, P.cuerda);
      // un cesto volcado con dátiles
      for (let j = 0; j < 7; j++) for (let i = 0; i < 12; i++) { const x = 52 + i, y = 172 + j; if ((i - 6) ** 2 / 36 + (j - 3.5) ** 2 / 12 > 1) continue; R.pset(x, y, f_tono(P.mimbre, 1.4 + (i + j) % 3 * 0.6 - j * 0.15, x, y)); }
      for (let k = 0; k < 5; k++) R.pset(64 + k * 2, 177 + (k % 2), P.rojo[2 + (k % 2)]);
      f_rachas(R, t, 0, 319, 158, 178, 7, P.arena[5], 91, 1);
      return {};
    }
    f_estaca(R, 10, 179, 14, P.madera); f_estaca(R, 34, 178, 11, P.madera); f_estaca(R, 296, 179, 13, P.madera);
    f_cuerda(R, -2, 168, 10, 166, 0.6, t, P.cuerda); f_cuerda(R, 10, 166, 34, 168, 1.2, t, P.cuerda); f_cuerda(R, 34, 168, 52, 172, 1, t, P.cuerda);
    f_cuerda(R, 296, 166, 320, 170, 1, t, P.cuerda);
    f_pena(R, 308, 182, 36, 20, 5, P.roca, P.arena);
    f_rachas(R, t, 0, 319, 162, 179, 4 + Math.round(8 * f_lim((140 - fr) / 120)), P.arena[6], 93, 1);
    return {};
  }
  if (cam === 'cerca') {
    for (const [x, b] of [[30, 179], [290, 179]]) f_estaca(R, x, b, 12, P.maderaN);
    f_cuerda(R, -2, 172, 30, 168, 2.5, t, P.cuerdaN); f_cuerda(R, 30, 168, 290, 168, 7, t, P.cuerdaN); f_cuerda(R, 290, 168, 322, 172, 2.5, t, P.cuerdaN);
    f_chispas(R, t, 26, 112, 10, 1); f_chispas(R, t, 294, 112, 10, 2);
    return {};
  }
  // el duelo: la cuerda del círculo, la antorcha de primer término y las cabezas del corro
  for (const x of [26, 160, 294]) f_estaca(R, x, 179, 10, P.maderaN);
  f_cuerda(R, -2, 172, 26, 170, 2, t, P.cuerdaN); f_cuerda(R, 26, 170, 160, 171, 5, t, P.cuerdaN); f_cuerda(R, 160, 171, 294, 170, 5, t, P.cuerdaN); f_cuerda(R, 294, 170, 322, 172, 2, t, P.cuerdaN);
  f_antorcha(R, t, 10, 179, 46, 7);
  for (const [x, k] of [[18, 1], [38, 2], [286, 3], [304, 4]]) f_cabeza(R, t, x, 180, k, P.siluetaN, (o.corro ?? 0.5));
  return {};
}
// ── G · Los interiores de la traición ────────────────────────────────────────────────────────────────────────────
// Tres sitios NUESTROS (nada de las películas), de noche dos y de mañana el tercero, con la piedra y la paleta de caladan()
// y ciudadela() de pa-comun.js. Sin sangre ni armas en uso: el miedo va en la luz, la lluvia, la alarma y los golpes.
// Cada encuadre pinta los 320 × 180 en cada fotograma: un fondo horneado en búferes (la luz de la vela en tres
// intensidades; el pasillo encendido y apagado) y encima, lo vivo. Suelo de los personajes y 150 salvo donde se dice.
// o.encuadre:
//   'prueba' (por omisión), cámara 'general': LA SALA DE LA PRUEBA en el castillo de Caladan, de noche: muros de sillares
//     cálidos con vigas, a la luz de UNA vela grande en su candelero de pie de hierro (llama en x 214, y 78; el candelero
//     ocupa x 205–223, y 84–150) que tiembla (la sala entera respira con ella), humo, motas y una polilla. A la
//     izquierda, la ventana en arco (hueco x 34–62, y 30–96) con la tormenta: nubes a tres velocidades, el mar, el faro
//     que parpadea, lluvia, gotas que resbalan, emplomado y un relámpago cada ~7 s que ilumina el suelo; bajo ella, el
//     arcón con flejes (x 26–68, y 124–150); la silla de respaldo alto con cojín verde (x 72–101, asiento y 122,
//     y 82–148); el tapiz verde del halcón (x 98–143, y 22–101; flecos que se mecen). En el centro, un ESCABEL de
//     piedra (x 149–171, y 146–150) con la CAJA NEGRA encima, a la altura de la mano (x 151–169, y 133–145; la boca, a
//     la izquierda, en x 151, y 139) y su sombra larga hacia la izquierda; una alfombra verde en elipse (x 81–241, y 148–176). A la
//     derecha, la puerta de madera en arco (hueco x 248–282, y 74–149, bisagras a la izquierda): o.puerta 0–1 la abre
//     (se ve el pasillo con su antorcha: por ahí sale la anciana); la repisa con pergaminos, un reloj de arena que corre
//     y tarros (x 290–319, y 94–127). Paul a la izquierda de la caja (x 128–144, mirando a la derecha) y la reverenda
//     madre a la derecha (x 172–190, mirando a la izquierda): suelo y 150, libre x 60–240.
//     Cámara 'caja': de cerca, LA CAJA sobre la losa del pedestal: cara frontal x 134–204, y 86–136 (laca negra con
//     grabados), tapa en perspectiva hasta y 74 y la cara izquierda (x 120–134) con la BOCA (hueco de x 122 a 132,
//     arriba y 98→107, 14 px de alto): la escena mete ahí el brazo (T.brazo desde abajo a la izquierda, mano en
//     ~x 124, y 108, dedos a la derecha) e interiorDelante vuelve a pintar la caja encima, así que los dedos se pierden
//     dentro. La vela grande a la derecha (llama en x 245, y 46; vela x 236–254, y 52–129, sobre su plato en la losa),
//     el tapiz a la izquierda (x 0–56, y 26–124), la losa (y 132–146) y el fuste estriado debajo. o.dolor 0–1: un brillo
//     naranja que late dentro de la boca y por las juntas de la caja (el dolor, sin heridas). La aguja la pone la
//     escena con g_aguja (en la mano de la anciana, que entra por arriba: libre x 60–220, y 20–70).
//   'pasillo', cámara 'general': EL PASILLO DEL ESCUDO en el palacio de Arrakeen, de noche: bóveda con nervios, muro de
//     sillares de arenisca, zócalo de azulejos, dos ventanas apuntadas (huecos x 29–59 y 93–123, y 34–118) por las que se
//     ve el cielo con estrellas, la luna, la ciudad con luces y EL ESCUDO: un velo azul que riela y el filo de la cúpula.
//     Tres globos flotantes (x 76, y 40; x 146, y 34; x 214, y 40) dan la luz cálida; un medallón de bronce con el halcón
//     (x 132–150, y 46–66); el PANEL del generador (x 156–206, y 66–142): pantalla con la cúpula y su onda
//     (x 162–200, y 74–96), dos relojes, una fila de luces azules (y 116) y la PALANCA (pomo en x 180, y 121 arriba →
//     136 abajo; devuelve .palanca = [x, y]); un banco de piedra bajo la primera ventana (x 22–68, y 130–142); a la
//     derecha, el arco a otro pasillo que se pierde al fondo (hueco x 230–278, y 37–142) con su globo lejano y una ventanita con el escudo al fondo. Suelo
//     de losas pulidas con el reflejo de las ventanas y una alfombra larga (y 152–170). o.apagado 0–1 (o una función
//     de t): las luces tiemblan y se apagan una a una (la sala se queda en azul de luna), el panel se vuelve rojo y el
//     escudo de fuera se desvanece. o.palanca 0–1: la palanca (por omisión, baja con el apagado). o.naves 0–1: naves
//     oscuras con luces rojas que bajan sobre la ciudad (solo por las ventanas). Yueh delante del panel: x 158–174
//     mirando a la derecha, la mano en el pomo. Suelo y 150, libre x 40–260.
//     Cámara 'panel': de cerca, el panel (marco de bronce x 64–256, y 18–170): la pantalla de la cúpula (x 84–190,
//     y 30–78), dos relojes (x 222, y 42 y 76), diez luces (y 92), interruptores (x 86–142, y 104–150), la cifra de la
//     carga del escudo (x 182–240, y 110–124; de 100 a 0 con el apagado) y la PALANCA en su ranura (x 156–164,
//     y 96–146; pomo en x 160, y 100 arriba → 140 abajo, .palanca). A la izquierda, un trozo de ventana con el escudo
//     (x 6–50); a la derecha, un globo flotante (x 292, y 70). Mismas o.apagado y o.palanca.
//   'estacion', cámara 'general': LA ESTACIÓN EN LA ROCA, a la mañana siguiente: una cueva trabajada en la roca con
//     estratos; a la izquierda la BOCA (x 0–72, y 34–150) que da al desierto (cielo de mañana con nubes de polvo a tres
//     velocidades, el sol bajo en x 44, y 92, mesetas y dunas, un halcón) y un haz de luz con motas que cruza el suelo;
//     un ratón del desierto salta junto a la boca. Atrás: el condensador de rocío (x 84–118, y 70–146) que gotea en
//     su pila de piedra, el banco de trabajo (x 134–196, tablero y 124) con una radio vieja de luces que parpadean,
//     herramientas y una jarra, un mapa sin letras clavado (x 138–186, y 58–92), una hornacina con tarros
//     (x 196–214, y 74–118), cables con una bombilla que se mece (x 164, y 44), cajas a la derecha (x 292–318,
//     y 110–150). La PUERTA REDONDA de acero (centro x 258, y 110, radio 32; marco hasta 39, bisagras a la izquierda)
//     con su volante, y encima la baliza (x 258, y 64). o.alarma 0–1: la baliza gira roja y su haz (una cuña limpia, sin manchas) barre los muros.
//     o.golpes 0–1: la puerta tiembla (el volante se sacude, cae polvo del marco, chispas en la junta). Suelo y 150,
//     libre x 40–250 (Paul y Jessica salen por la boca, a la izquierda).
//     Cámara 'puerta': de cerca, la puerta (centro x 166, y 98, radio 46; marco hasta 54) con su volante, pernos,
//     óxido y franjas de aviso; la baliza a la derecha (x 246, y 36), una caja de mandos (x 240–272, y 84–124), cajas
//     a la izquierda (x 18–72, y 108–150) con un farol encendido, una estantería con tarros, cuerdas y una mascarilla
//     (x 8–66, y 46–102), la tubería con su llave y un manómetro, una pala y dos bidones a la derecha (x 276–318), y la
//     luz de la boca por la izquierda. Mismas o.alarma y o.golpes. El que la
//     defiende, de espaldas: x ~158, pies y 172 (suelo de y 150 a 180).
// Devuelve { encuadre, camara, suelo, libre, … } con las piezas de cada encuadre (caja, boca, vela, puerta, palanca…).
// Llama a interiorDelante después de los actores: en 'prueba' la cortina verde del borde izquierdo (x 0–13) y, en
// 'caja', la caja otra vez (tapa a la mano que entra); en 'pasillo' la columna de la izquierda (x 0–15) y la tinaja de
// bronce con una planta (x 286–318, y 140–180); en 'estacion' una caja de primer término (x 4–42, y 158–180) y la roca
// del borde derecho (x 306–319); en 'puerta', el polvo que cae por delante.
export function interior(R, t, o = {}) {
  const enc = o.encuadre ?? 'prueba', cam = o.camara ?? 'general';
  if (enc === 'pasillo') return cam === 'panel' ? g_panel(R, t, o) : g_pasillo(R, t, o);
  if (enc === 'estacion') return cam === 'puerta' ? g_puertaCerca(R, t, o) : g_estacion(R, t, o);
  return cam === 'caja' ? g_cajaCerca(R, t, o) : g_prueba(R, t, o);
}
// lo que va por delante de los personajes en los interiores (después de los actores, con las mismas opciones)
export function interiorDelante(R, t, o = {}) {
  const enc = o.encuadre ?? 'prueba', cam = o.camara ?? 'general';
  if (enc === 'pasillo') { if (cam !== 'panel') g_pasilloDelante(R, t); return {}; }
  if (enc === 'estacion') { if (cam === 'puerta') g_polvo(R, t, g_val(o.golpes, t), 112, 220, 50, true); else g_estacionDelante(R, t); return {}; }
  if (cam === 'caja') { g_cajaGrande(R, t, o, true); return {}; }
  g_cortina(R, t); return {};
}
// ── H · Los sitios reales de las pausas (a color: la escena los pone grises con gris() o como inserto a color) ──────
// Cuatro sitios reales, a color y con detalle de documental. Cada encuadre trae dos cámaras (o.camara: 'general' y la
// suya). La función devuelve { encuadre, camara, suelo, libre, … } con las coordenadas de lo que la escena necesita.
// o.encuadre:
//   'pinos' (por omisión), cámara 'general': UN PINAR DE FLORIDA (Apalachicola, junto a Sopchoppy) por la mañana: el sol
//     bajo a la izquierda (50, 62) entre los troncos, con rayos de luz tramados y bruma; pinos de hoja larga con la
//     corteza en placas (dos troncos grandes en primer término, x 4–20 y x 264–278), pinos medios con sus copas de agujas,
//     el pinar lejano azulado, palmitos, matas de hierba de alambre, un tronco caído, pinas y agujas por el suelo de arena
//     gris; al fondo una camioneta vieja (x 226–270, ruedas en y 119) con cubos en la caja. Vida: nubes de tres tonos a
//     tres velocidades, pájaros, la bruma que se mueve, un pájaro carpintero que picotea un tronco (176, 64), una ardilla
//     que sube por el tronco de la derecha, mariposas, motas en los rayos y, a lo lejos, otro cazador de lombrices que
//     frota su estaca (88, 117). En primer término la ESTACA de madera (x 149–152, punta de arriba en y 131, clavada en
//     y 150; la parte de arriba, gastada de frotar) y una lata para las lombrices (x 162–167, y 144–150).
//     o.lombrices 0–1: salen decenas de lombrices rosadas alrededor de la estaca, primero las de cerca; pasado 0,35 las
//     primeras ya reptan por la arena. o.vibra 0–1: ondas que salen de la estaca por el suelo (cuando la frotan).
//     Suelo y 150, libre x 40–260.
//     Cámara 'suelo': a ras de tierra: la estaca grande (x 156–163, de y 114 a y 150) con su montoncito de tierra, el
//     suelo de agujas y pinas de cerca, troncos y palmitos grandes, y por debajo de la línea del suelo (y 153–180) un
//     CORTE DEL SUELO con capas, raíces, piedrecitas y las galerías por donde suben las lombrices (con o.lombrices) y
//     las ondas de la vibración (con o.vibra). Suelo y 150, libre x 40–250.
//   'estacion': DENTRO DE LA ESTACIÓN ESPACIAL: el módulo visto de frente en perspectiva (punto de fuga 160, 80): techo con
//     paneles de luz, paredes de bastidores con asas azules, bolsas blancas con cintas, velcro, cables y un ventilador; en
//     la pared del fondo, a la izquierda, EL RECICLADOR DE AGUA abierto (x 58–116: dos depósitos, tuberías, el tambor del
//     destilador que gira y un indicador verde con o.cifra, 98 por omisión, en x 95–109, y 97–103), en el centro el OJO DE
//     BUEY (centro 160, 72, radio 19) con la Tierra que gira despacio bajo su atmósfera, debajo un portátil con su
//     gráfica, y a la derecha la ESCOTILLA (x 200–260, y 40–128) abierta al módulo siguiente, por donde pasa flotando otra
//     astronauta pequeñita. Vida: luces, cintas en la rejilla, un boli y una libreta que flotan, una gota de agua que
//     tiembla. Suelo y 150 (los astronautas flotan: la escena los sube), libre x 40–260.
//     Cámara 'reciclador': de cerca, el armario del agua: dos depósitos grandes con su mirilla de nivel (o.agua 0–1, 1 por
//     omisión), el destilador redondo que centrifuga (centro 170, 58), tuberías con burbujas que corren, la bolsa del
//     procesador de salmuera que respira, el panel con la pantalla verde que marca o.cifra (98) en grande (x 220–262,
//     y 38–60), luces y relojes; y la BOLSA DE AGUA con su pajita flotando en (250, 136). Suelo y 150, libre x 40–230.
//   'loess': LA MESETA DE LOESS: colinas de tierra amarilla hasta el horizonte, barrancos, casas-cueva (yaodong) excavadas
//     en el cortado de la derecha (x 236–300, y 100–120) con humo, maíz colgado y un burro; el río abajo (y 124–136) y un
//     camino en primer término donde se pisa. o.verde 0–1: las terrazas aparecen ESCALÓN A ESCALÓN, de abajo arriba y de
//     cerca a lejos, con sus cultivos y árboles, y el río pasa de pardo a azul (con 1, todo verde; con un salto rápido de
//     0 a 1, «la colina se vuelve verde de golpe»); el polvo que levanta el viento se va con el verde. Vida: nubes,
//     milanos, campesinos pequeñitos que cavan en las laderas, el humo, el agua del río. Suelo y 150, libre x 40–260.
//     Cámara 'terraza': una terraza de cerca: el muro de tierra apisonada detrás (cara de y 108 a 148), las terrazas de
//     arriba que suben hacia el cielo con gente que planta y uno que acarrea agua con su balancín; en el suelo de delante,
//     surcos, hoyos y plantones. o.verde 0–1: los plantones crecen, las terrazas de arriba verdean (de abajo arriba) y
//     cuelga hierba del muro. Suelo y 150, libre x 40–260.
//   'azafran': UN CAMPO DE AZAFRÁN al amanecer de otoño: el sol que sale (64, 72) tras los montes violetas, nubes rosas,
//     un molino que gira (112, 66–80), una casa de piedra con la chimenea humeando y una ventana encendida (x 212–262,
//     y 68–94), y las hileras de flores moradas en perspectiva, cada una con sus tres hilillos rojos, con recolectoras
//     pequeñitas agachadas a lo lejos; bruma baja. o.cosecha 0–1: las flores van desapareciendo de las hileras.
//     Suelo y 150, libre x 40–260 (las flores de delante de los pies y dos cestas van en pausasDelante).
//     Cámara 'mesa': la cocina de piedra de la casa: la ventana con el campo al amanecer (x 24–92, y 20–84) y un gato en
//     el alféizar, una ristra de pimientos, la lámpara, la balda con tarros; y LA MESA (en pausasDelante, borde del fondo
//     y 114) con una cesta y un montón de flores, los pétalos ya separados, un platito con los hilillos rojos, un tarro, una taza
//     de café que humea (130, 134), y
//     LA BALANZA DE UN GRAMO (x 238–304; la pesa del «1» a la izquierda, el platillo de los hilillos a la derecha, el fiel
//     en su escala); además, un frasco de hilillos con etiqueta sin letras, la hoja de palotes, unas pinzas, un segundo
//     cesto delante a la derecha, los cajones del canto y un trapo de cuadros colgado.
//     o.gramo 0–1: los hilillos se amontonan en el platillo y la balanza se va nivelando (con 1, a nivel).
//     Quien separa los hilillos va DETRÁS de la mesa, pies en y 120 (asoman cabeza y hombros), x 120–220.
// Llama a pausasDelante después de los actores (con las mismas opciones): en 'pinos', los palmitos de las esquinas y las
// lombrices que salen por delante de los pies; en 'estacion', un asa y un mazo de cables en las esquinas de abajo; en
// 'loess', las matas del borde del camino; en 'azafran', las flores de delante y dos cestas ('general') o la mesa entera
// con todo lo que hay encima ('mesa').
export function pausas(R, t, o = {}) {
  const enc = h_ENC[o.encuadre] ? o.encuadre : 'pinos', cam = o.camara && o.camara !== 'general' ? o.camara : 'general';
  return h_ENC[enc].fondo(R, t, o, cam);
}
export function pausasDelante(R, t, o = {}) {
  const enc = h_ENC[o.encuadre] ? o.encuadre : 'pinos', cam = o.camara && o.camara !== 'general' ? o.camara : 'general';
  h_ENC[enc].delante(R, t, o, cam);
  return {};
}
// la paleta de Giedi Prime (NUESTRA, a color): basalto azul violáceo, pizarra fría, acero azulado, bronce dorado, la
// mesa de pórfido rojo, el cielo de humo herrumbre con el sol pálido, el naranja de los hornos, la luz fría (cian) de las
// lámparas, los paños carmesí oscuro, el verde ácido del gas, la arena de ceniza ocre y el público de muchos colores
const e_P = pal({
  k: '#0a0912', n: '#14121e', n2: '#1e1b2c', n3: '#2a2738',
  bL: '#6a6e94', bM: '#454a6c', bM2: '#3e4262', bS: '#2e3150', bJ: '#1a1b30', bV: '#6c72a0',
  pL: '#8a8aa8', pM: '#5e5e80', pS: '#2e2e48', pA: '#b0b2cc',
  ac: '#3a4660', acL: '#6c7ea0', bz: '#a2742e', bzL: '#e0b050', bzS: '#5e3e16',
  s0: '#22223a', s1: '#2c2b46', sJ: '#14131e', sL: '#4a4a70',
  mT: '#6a2e36', mTL: '#a65a5a', mTS: '#4a1e26', mF: '#3a1820', mFS: '#22101a',
  c0: '#4a2e3a', c1: '#6e3a3a', c2: '#94503a', c3: '#bc6e3e', c4: '#dc9450',
  sol: '#fff0c8', solH: '#f8cc80', solA: '#e0a060',
  nubL: '#d8a070', nubM: '#a8704e', nubS: '#7a4c3e', humoN: '#4a3036', humoM: '#6a4440', humoL: '#8a5a4a',
  cdL: '#a8705a', cdL2: '#946452', cdM: '#5e3e44', cdM2: '#4e343c', cdMS: '#3e2a34', cdN: '#22182a', cdN2: '#30223a', cdNS: '#160f1c',
  horno: '#f07a2a', hornoL: '#ffd060', hornoS: '#a2401a', ventana: '#f0b058', ventanaF: '#9ad8f0', rojo: '#ff3a2a',
  lamp: '#e8fbff', lampH: '#7ac8e8', vela: '#fff0b0', llama: '#f8a838', llamaS: '#c85a1a', cera: '#e8e0cc', ceraS: '#b4a890',
  tela: '#4a1220', telaL: '#7a2232', telaS: '#2a0a14', coj: '#3a1a4a', cojL: '#5e2e72', cojS: '#22102c',
  gas: '#6ab03a', gasL: '#c4f088', gasS: '#3a6a2a',
  ar: '#a08a6c', arL: '#c2aa84', arS: '#7e6a54', arS2: '#5e4e40', gr: '#2a2634', grL: '#5a5670', grS: '#17151f',
  g1: '#6a2830', g2: '#7a5a30', g3: '#3a4a72', g4: '#4a6a4a', g5: '#6a4a6a', gc: '#c8a088', gcL: '#e8c8a8',
  vino: '#5a1a2a', uva: '#4a2a5a', uvaL: '#7a4a8a', fruta: '#c8a858', frutaL: '#e8cc80', plata: '#c4c8d0', plataS: '#7a7e88',
  pan: '#1a2a2a', panL: '#3ad0a0', panA: '#ffc040', inlay: '#7a2a3a', inlayL: '#a84a50',
});
const e_K = e_P.k;

// el color de marca del cielo dentro de los búferes (lo sustituye el cielo vivo)
const e_CIELO = 0xff010203;

// una opción que puede ser un número o una función de t, entre 0 y 1
const e_val = (v, t) => Math.max(0, Math.min(1, typeof v === 'function' ? v(t) : v ?? 0));

// mezcla dos colores: a = 0 deja c, a = 1 da d
function e_mezcla(c, d, a) {
  const r = c & 255, g = (c >> 8) & 255, b = (c >> 16) & 255;
  return (0xff000000 | (Math.round(b + (((d >> 16) & 255) - b) * a) << 16) | (Math.round(g + (((d >> 8) & 255) - g) * a) << 8) | Math.round(r + ((d & 255) - r) * a)) >>> 0;
}

// tiñe el píxel (x, y) hacia el color c en la medida m
function e_tinte(R, x, y, m, c) { x |= 0; y |= 0; if (x < 0 || x > 319 || y < 0 || y > 179) return; R.pset(x, y, e_mezcla(R.pget(x, y), c, m)); }

// umbral de la trama ordenada 4×4 (0–1)
const e_B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

const e_b4 = (x, y) => (e_B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16;

// ruido de valor suave (0–1) sobre la rejilla entera, con la función h
function e_vn(x, y, k) {
  const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
  const a = h(xi, yi, k), b = h(xi + 1, yi, k), c = h(xi, yi + 1, k), d = h(xi + 1, yi + 1, k);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

// la capa fija de cada cámara: se pinta una vez en un búfer (dibuja devuelve los datos extra) y se copia entera
const e_capas = new Map();

function e_capa(R, clave, dibuja) {
  let c = e_capas.get(clave);
  if (!c) { const b = R.nuevo(), prev = R.usar(b); c = { b }; Object.assign(c, dibuja(b) || {}); R.usar(prev); e_capas.set(clave, c); }
  R.copiar(c.b);
  return c;
}

// una capa con huecos (lo que va DELANTE de los actores): solo copia lo pintado, dentro de la caja x0–x1, y0–y1
const e_VACIO = 0x01020304;

function e_capaEncima(R, clave, x0, y0, x1, y1, dibuja) {
  let b = e_capas.get(clave);
  if (!b) { b = R.nuevo(); b.fill(e_VACIO); const prev = R.usar(b); dibuja(); R.usar(prev); e_capas.set(clave, b); }
  const P = R.buf;
  for (let y = y0; y <= y1; y++) for (let i = y * 320 + x0, n = y * 320 + x1; i <= n; i++) { const c = b[i]; if (c !== e_VACIO) P[i] = c; }
}

// las máscaras de una vista (ventana o cielo abierto): los píxeles que siguen siendo cielo (índices) y los de la vista que
// nada ha tapado después (snap es el búfer justo tras pintar la vista)
function e_mascaras(b, snap, dentro) {
  const cielo = [], vista = new Uint8Array(320 * 180);
  for (let i = 0; i < 320 * 180; i++) {
    if (b[i] === e_CIELO) cielo.push(i);
    if (b[i] === snap[i] && dentro(i % 320, (i / 320) | 0)) vista[i] = 1;
  }
  return { cielo: Int32Array.from(cielo), vista };
}

// el color del cielo de humo en (x, y): degradado tramado, el sol pálido con su halo y tres capas de nubes de humo de tres
// tonos que corren a tres velocidades. S = { y0, y1, sol: [x, y, r], capas }
const e_TONOS = [e_P.c0, e_P.c1, e_P.c2, e_P.c3, e_P.c4];

const e_NUBES = [
  { v: 1.2, o: 0, ex: 34, ey: 9, yc: 0.25, hy: 0.32, um: 0.5, c: [e_P.nubM, e_P.nubL, e_P.solA], k: 61 },
  { v: 3.2, o: 90, ex: 26, ey: 6, yc: 0.55, hy: 0.3, um: 0.52, c: [e_P.nubS, e_P.nubM, e_P.nubL], k: 67 },
  { v: 6.5, o: 210, ex: 20, ey: 4, yc: 0.82, hy: 0.22, um: 0.54, c: [e_P.humoN, e_P.humoM, e_P.nubS], k: 73 },
];

function e_cieloPx(x, y, t, S) {
  const u = Math.max(0, Math.min(1, (y - S.y0) / (S.y1 - S.y0))), b = e_b4(x, y), q = u * 4, i = Math.floor(q);
  let c = e_TONOS[Math.min(4, q - i > b ? i + 1 : i)];
  if (S.sol) {
    const [sx, sy, sr] = S.sol, d = Math.hypot(x + 0.5 - sx, (y + 0.5 - sy) * 1.05);
    if (d < sr) c = d < sr - 1.6 ? e_P.sol : e_P.solH;
    else if (d < sr * 3.6) { const f = 1 - (d - sr) / (sr * 2.6); if (f * 0.8 > b) c = f > 0.6 ? e_P.solH : e_P.solA; }
  }
  for (const L of e_NUBES) {
    const bd = (u - L.yc) / L.hy; if (bd * bd >= 1) continue;
    const xs = x + t * L.v + L.o, d = (e_vn(xs / L.ex, y / L.ey, L.k) * 0.62 + e_vn(xs / (L.ex * 0.38), y / (L.ey * 0.45), L.k + 1) * 0.38) * (1 - bd * bd * 0.8);
    if (d > L.um - 0.04 + b * 0.08) { let j = d > L.um + 0.15 ? 2 : d > L.um + 0.06 ? 1 : 0; if (bd > 0.3 && j === 2) j = 1; c = L.c[j]; }
  }
  return c;
}

function e_cieloVivo(R, t, idx, S) {
  const B = R.buf;
  for (let n = 0; n < idx.length; n++) { const i = idx[n]; B[i] = e_cieloPx(i % 320, (i / 320) | 0, t, S); }
}

// una aguja de la ciudad: tres tramos con retranqueos y cornisa, la cara de la izquierda en sombra y la de la derecha a
// la luz, ventanitas (algunas encendidas) y el huso final que se afina hasta un hilo. T = [luz, medio, sombra, ventana];
// devuelve la punta
function e_torre(px, cx, yb, alto, w, T, k, ventanas = true) {
  const tramos = [[0, 0.44, 1], [0.44, 0.66, 0.7], [0.66, 0.8, 0.42]];
  for (const [a, b, f] of tramos) {
    const ww = Math.max(1, Math.round(w * f)), y0 = Math.round(yb - alto * b), y1 = Math.round(yb - alto * a);
    for (let y = y0; y <= y1; y++) for (let i = -ww; i <= ww; i++) {
      let c = i < -ww / 3 ? T[2] : i <= 0 ? T[1] : T[0];
      if (i === ww || i === -ww) c = T[2];
      if (ventanas && T[3] && (y - y0) % 3 === 2 && ((i + 64) & 1) && Math.abs(i) < ww && h(cx + i, y, k) < 0.32) c = h(cx + i, y, k + 1) < 0.75 ? T[3] : e_P.ventanaF;
      px(cx + i, y, c);
    }
    for (let i = -ww - 1; i <= ww + 1; i++) px(cx + i, y0, i > 0 ? T[0] : T[1]);
    px(cx - ww - 1, y0 + 1, T[2]); px(cx + ww + 1, y0 + 1, T[2]);
  }
  const ya = Math.round(yb - alto * 0.8), yt = Math.round(yb - alto);
  for (let y = yt; y < ya; y++) { const f = (y - yt) / Math.max(1, ya - yt), ww = Math.round(f * f * w * 0.36); for (let i = -ww; i <= ww; i++) px(cx + i, y, i < 0 ? T[2] : i === 0 ? T[1] : T[0]); }
  return [cx, yt];
}

// una chimenea de fundición: cilindro con anillos, labio arriba; devuelve la boca
function e_chimenea(px, cx, yb, alto, w, T) {
  const yt = yb - alto;
  for (let y = yt; y <= yb; y++) for (let i = -w; i <= w; i++) {
    const ww = y < yt + 2 ? w + 1 : w; if (Math.abs(i) > ww) continue;
    let c = i < -w / 2 ? T[2] : i > w / 3 ? T[0] : T[1];
    if ((y - yt) % 7 === 3 && y > yt + 2) c = T[2];
    px(cx + i, y, c);
  }
  for (let i = -w - 1; i <= w + 1; i++) { px(cx + i, yt - 1, T[2]); px(cx + i, yt, i > 0 ? T[0] : T[1]); }
  return [cx, yt - 1];
}

// la ciudad de agujas que se ve por una ventana o detrás de las gradas: tres términos (lejos en la bruma, en medio y
// cerca, oscuro), chimeneas y naves de fundición con bocas de horno. px pinta solo dentro de la vista; esc escala alturas.
// Devuelve las puntas (luces rojas), las bocas de las chimeneas (humo) y los hornos (resplandor)
function e_ciudad(px, x0, x1, hor, esc, k) {
  const P = e_P, puntas = [], chimeneas = [], hornos = [];
  // la bruma baja del horizonte
  for (let y = hor - Math.round(10 * esc); y <= hor + 2; y++) for (let x = x0; x <= x1; x++) { const f = (y - hor + 10 * esc) / (12 * esc); if (f > e_b4(x, y) * 1.1) px(x, y, f > 0.7 ? P.c4 : P.c3); }
  const n0 = Math.round((x1 - x0) / 9);
  for (let i = 0; i < n0; i++) {   // lejos
    const cx = Math.round(x0 + (i + h(i, 1, k) * 0.8) * (x1 - x0) / n0), alto = Math.round((26 + h(i, 2, k) * 34) * esc);
    e_torre(px, cx, hor, alto, Math.max(1, Math.round((2 + h(i, 3, k) * 2) * esc)), [P.cdL, P.cdL, P.cdL2], k + i, false);
  }
  const n1 = Math.round((x1 - x0) / 16);
  for (let i = 0; i < n1; i++) {   // en medio
    const cx = Math.round(x0 + (i + 0.2 + h(i, 4, k) * 0.6) * (x1 - x0) / n1), alto = Math.round((40 + h(i, 5, k) * 46) * esc);
    if (h(i, 6, k) < 0.3) chimeneas.push(e_chimenea(px, cx, hor + 2, Math.round((24 + h(i, 7, k) * 14) * esc), Math.max(2, Math.round(3 * esc + 1)), [P.cdM, P.cdM2, P.cdMS]));
    else puntas.push(e_torre(px, cx, hor + 2, alto, Math.max(2, Math.round((3 + h(i, 8, k) * 3) * esc)), [P.cdM, P.cdM2, P.cdMS, P.ventana], k + 20 + i));
  }
  // cerca: naves de fundición con tejado de dientes de sierra y bocas de horno, y dos agujas grandes
  const yb = hor + Math.round(6 * esc);
  for (let x = x0; x <= x1; x++) {
    const m = Math.floor((x - x0) / 22), hb = Math.round((7 + h(m, 9, k) * 6) * esc), dz = ((x - x0) % 7), top = yb - hb - (dz < 4 ? dz : 7 - dz) * 0.6 * esc;
    for (let y = Math.round(top); y <= yb + 8; y++) {
      let c = y === Math.round(top) ? P.cdN2 : P.cdN;
      if (y > yb - 3 && y < yb + 1 && ((x + m) % 9 < 3)) { c = (x + m) % 9 === 1 ? P.hornoL : P.horno; if (y === yb - 2) hornos.push([x, y]); }
      else if ((y - Math.round(top)) % 3 === 2 && (x % 4 === 1) && h(x, y, k + 5) < 0.18) c = P.ventana;
      px(x, y, c);
    }
  }
  for (const f of [0.22, 0.74]) {
    const cx = Math.round(x0 + (x1 - x0) * f + h(f * 10, 1, k) * 10), alto = Math.round(78 * esc);
    puntas.push(e_torre(px, cx, yb, alto, Math.max(3, Math.round(6 * esc)), [P.cdN2, P.cdN, P.cdNS, P.ventana], k + 40));
  }
  return { puntas, chimeneas, hornos };
}

// lo vivo de una vista: el humo de las chimeneas (bocanadas que suben y se tuercen con el viento), las luces rojas de las
// agujas que parpadean, los hornos que laten, dos naves pequeñas que cruzan con su luz y dos cuervos. Solo dentro de la
// vista (vista[i] = 1)
function e_vistaViva(R, t, vista, info, caja) {
  const P = e_P, pv = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && x < 320 && y >= 0 && y < 180 && vista[y * 320 + x]) R.pset(x, y, c); };
  info.chimeneas.forEach(([cx, cy], j) => {
    for (let p = 0; p < 9; p++) {
      const f = ((t * 0.16 + p / 9 + j * 0.37) % 1), r = 1.2 + f * 6, x = cx + f * 30 + Math.sin(t * 0.9 + p + j) * 1.5 * f, y = cy - 2 - f * 26;
      for (let dy = -Math.ceil(r); dy <= Math.ceil(r); dy++) for (let dx = -Math.ceil(r); dx <= Math.ceil(r); dx++) {
        const d = Math.hypot(dx, dy * 1.3) / r; if (d > 1) continue;
        const xx = Math.round(x + dx), yy = Math.round(y + dy); if (d > 0.7 && e_b4(xx, yy) < f * 0.8) continue;
        pv(xx, yy, dy < -r * 0.3 ? (f > 0.5 ? P.humoL : P.humoM) : f < 0.35 ? P.humoN : P.humoM);
      }
    }
  });
  info.puntas.forEach(([x, y], j) => { if (j % 2 === 0 && Math.sin(t * 2.4 + j * 1.7) > 0.2) { pv(x, y - 1, P.rojo); if (Math.sin(t * 2.4 + j * 1.7) > 0.8) { pv(x - 1, y - 1, P.llamaS); pv(x + 1, y - 1, P.llamaS); } } });
  info.hornos.forEach(([x, y], j) => { if (Math.sin(t * 5 + j * 2.1) > 0.4) pv(x, y - 1, P.horno); });
  // las naves de carga que cruzan despacio (una a cada altura) y los cuervos
  const [x0, x1, y0, y1] = caja;
  for (let j = 0; j < 2; j++) {
    const w = x1 - x0 + 40, x = x0 - 20 + ((t * (5 + j * 3) + j * 97) % w), y = y0 + (y1 - y0) * (0.25 + j * 0.3);
    for (let i = -3; i <= 3; i++) pv(x + i, y, P.cdN2); for (let i = -2; i <= 2; i++) pv(x + i, y + 1, P.cdN); pv(x - 4, y - 1, P.cdN);
    if (Math.sin(t * 6 + j) > 0) pv(x + 3, y + 1, j ? P.rojo : P.ventanaF);
  }
  for (let j = 0; j < 2; j++) {
    const w = x1 - x0 + 20, x = x1 + 10 - ((t * (9 + j * 4) + j * 60) % w), y = y0 + 6 + j * 7 + Math.sin(t * 1.3 + j) * 2, a = Math.floor(t * 6 + j * 3) % 2;
    pv(x, y, P.n); pv(x - 1, y - a, P.n); pv(x + 1, y - a, P.n); pv(x - 2, y - 1 + a, P.n); pv(x + 2, y - 1 + a, P.n);
  }
}

// dentro de un ventanal apuntado: centro cx, semiancho a, punta en ap, arranque del recto en ys, pie en yb
function e_enVentana(x, y, cx, a, ap, ys, yb) {
  if (y > yb || y < ap) return false;
  const dx = Math.abs(x + 0.5 - cx);
  if (y >= ys) return dx <= a;
  return dx <= a * (y + 0.5 - ap) / (ys - ap);
}

// el marco de piedra de un ventanal con su parteluz y sus travesaños de acero y el alféizar con brillo
function e_marcoVentana(R, cx, a, ap, ys, yb, trav) {
  const { pset, rect } = R, P = e_P, d = (x, y) => e_enVentana(x, y, cx, a, ap, ys, yb);
  for (let y = ap - 4; y <= yb + 3; y++) for (let x = Math.floor(cx - a - 4); x <= Math.ceil(cx + a + 4); x++) {
    if (d(x, y)) continue;
    const n1 = d(x - 1, y) || d(x + 1, y) || d(x, y - 1) || d(x, y + 1), n2 = d(x - 2, y) || d(x + 2, y) || d(x, y - 2) || d(x, y + 2), n3 = d(x - 3, y) || d(x + 3, y) || d(x, y - 3);
    if (n1) pset(x, y, x < cx ? P.pA : P.pL); else if (n2) pset(x, y, x < cx ? P.pL : P.pM); else if (n3) pset(x, y, e_K);
  }
  // parteluz y travesaños
  for (let y = ap + 2; y <= yb; y++) { if (d(cx, y)) { pset(Math.floor(cx) - 1, y, P.ac); pset(Math.floor(cx), y, P.acL); } }
  for (const ty of trav) for (let x = Math.floor(cx - a); x <= cx + a; x++) if (d(x, ty)) { pset(x, ty, P.ac); if (d(x, ty + 1)) pset(x, ty + 1, P.n); }
  // los rombos de plomo en la punta
  for (let y = ap + 3; y < ys; y++) for (let x = Math.floor(cx - a); x <= cx + a; x++) if (d(x, y) && Math.abs(((x - Math.floor(cx)) + (y - ys)) % 6) === 0 && Math.abs(x - cx) > 1) pset(x, y, P.ac);
  rect(Math.floor(cx - a - 3), yb + 1, Math.ceil(cx + a + 3), yb + 3, P.pM); rect(Math.floor(cx - a - 3), yb + 1, Math.ceil(cx + a + 3), yb + 1, P.pA); rect(Math.floor(cx - a - 3), yb + 3, Math.ceil(cx + a + 3), yb + 3, e_K);
}

// paneles de basalto pulido: juntas, bisel con luz arriba y a la izquierda, sombra abajo y a la derecha, vetas claras
// que serpentean y un brillo diagonal en algunos paneles. o.ancho, o.alto, o.k, o.dentro(x, y), o.desf (al tresbolillo)
function e_losas(R, x0, y0, x1, y1, o = {}) {
  const an = o.ancho ?? 22, al = o.alto ?? 26, k = o.k ?? 0, P = e_P, cols = o.cols ?? [P.bL, P.bM, P.bM2, P.bS, P.bJ, P.bV];
  const [L, M, M2, S, J, V] = cols;
  for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) {
    const fy = y - y0, fila = Math.floor(fy / al), ry = fy - fila * al, off = o.desf ? (fila % 2) * (an >> 1) : 0;
    for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) {
      if (o.dentro && !o.dentro(x, y)) continue;
      const fx = x - x0 + off + an * 8, col = Math.floor(fx / an), rx = fx - col * an, v = h(col, fila, k);
      let c;
      if (rx === 0 || ry === 0) c = J;
      else if (rx === 1 || ry === 1) c = L;
      else if (rx === an - 1 || ry === al - 1) c = S;
      else {
        c = v < 0.35 ? M2 : M;
        const nv = e_vn(x / 8 + col * 3.1, y / 5 + fila * 1.7, k + 5);
        if (Math.abs(nv - 0.5) < 0.016) c = V; else if (Math.abs(nv - 0.5) < 0.03 && ((x + y) & 1) && v >= 0.35) c = M2;
        if (v > 0.55 && ((rx - ry * 0.6 + 40) % 19) < 1.6) c = L;
      }
      R.pset(x, y, c);
    }
  }
}

// una pilastra de arista: cara de la izquierda a la luz, filo claro, cara de la derecha en sombra, capitel de bronce con
// el triángulo invertido y basa
function e_pilastra(R, cx, y0, y1) {
  const { rect, pset } = R, P = e_P;
  for (let y = y0; y <= y1; y++) for (let i = -7; i <= 7; i++) {
    let c = i < -5 ? P.pM : i < 0 ? P.pL : i === 0 ? P.pA : i < 5 ? P.pS : P.n3;
    if (i === -7 || i === 7) c = e_K;
    if (h(cx + i, y, 31) < 0.04 && Math.abs(i) > 1) c = i < 0 ? P.pM : P.n2;
    pset(cx + i, y, c);
  }
  rect(cx - 9, y0, cx + 9, y0 + 5, P.bzS); rect(cx - 9, y0, cx + 9, y0, P.bzL); rect(cx - 8, y0 + 1, cx + 8, y0 + 4, P.bz); rect(cx - 9, y0 + 5, cx + 9, y0 + 5, e_K);
  for (let j = 0; j < 4; j++) for (let i = -3 + j; i <= 3 - j; i++) pset(cx + i, y0 + 7 + j, j === 0 || Math.abs(i) === 3 - j ? P.bzL : P.bzS);
  rect(cx - 9, y1 - 5, cx + 9, y1, P.pM); rect(cx - 9, y1 - 5, cx + 9, y1 - 5, P.pA); rect(cx + 1, y1 - 4, cx + 9, y1, P.pS); rect(cx - 9, y1, cx + 9, y1, e_K);
}

// el triángulo de bronce de los Harkonnen de NUESTRO mundo (un símbolo, sin letras): hueco con un punto dentro
const e_TRI = ['....#....', '...#.#...', '...#.#...', '..#...#..', '..#.#.#..', '.#.....#.', '#########'];

// un estandarte negro que cuelga de su barra de bronce y se mece: pliegues que se mueven, orla de bronce, la punta
// partida en dos y el triángulo de bronce
function e_estandarte(R, x, y, w, alto, t, o = {}) {
  const { rect, pset, disco } = R, P = e_P, fase = o.fase ?? x * 0.13, amp = o.amp ?? 1;
  const dxf = (j) => Math.round((Math.sin(t * 1.1 + fase - j * 0.09) * amp + Math.sin(t * 2.1 + fase * 1.7) * 0.35 * amp) * (j / alto));
  rect(x - 2, y - 2, x + w + 1, y, e_K); rect(x - 1, y - 1, x + w, y - 1, P.bzL); disco(x - 2, y - 1, 1.5, P.bz); disco(x + w + 1, y - 1, 1.5, P.bz);
  const muesca = Math.max(3, w >> 1);
  for (let j = 0; j < alto + muesca; j++) {
    const d = dxf(j);
    for (let i = 0; i < w; i++) {
      if (j >= alto && Math.abs(i - (w - 1) / 2) < j - alto + 0.5) continue;   // la cola partida
      let c;
      if (i === 0 || i === w - 1 || j === alto + muesca - 1 || (j >= alto && Math.abs(i - (w - 1) / 2) < j - alto + 1.5)) c = e_K;
      else if (i === 1 || i === w - 2) c = P.bzS;
      else { const f = Math.sin(i * 0.9 + t * 1.1 + fase - j * 0.06); c = f > 0.6 ? P.telaL : f < -0.55 ? P.telaS : P.tela; }
      if (j === 2 && i > 1 && i < w - 2) c = P.bz;
      pset(x + i + d, y + 1 + j, c);
    }
  }
  const sy = y + Math.round(alto * 0.3), ds = dxf(sy - y), sw = e_TRI[0].length;
  if (w >= sw + 4) R.sprite(e_TRI, x + ((w - sw) >> 1) + ds, sy, { '#': P.bzL, '.': null });
  else { const cx = x + (w >> 1) + ds; pset(cx, sy, P.bzL); pset(cx - 1, sy + 1, P.bzL); pset(cx + 1, sy + 1, P.bzL); for (let i = -2; i <= 2; i++) pset(cx + i, sy + 2, P.bzL); }
}

// una lámpara fría colgada de su cadena: el cesto de acero en pirámide invertida con el núcleo encendido y el halo
// tramado que tiembla; se mece un poco. s: tamaño (3–5)
function e_lampara(R, cx, yb, s, t, k) {
  const { pset, linea } = R, P = e_P, ox = Math.round(Math.sin(t * 0.7 + k) * 0.8), x = cx + ox, fl = 1 + Math.sin(t * 9 + k * 3) * 0.06 + (Math.sin(t * 23 + k) > 0.92 ? -0.15 : 0);
  for (let y = 14; y < yb - 2 * s; y++) { const xx = cx + Math.round(ox * (y - 14) / (yb - 2 * s - 14)); pset(xx, y, y % 3 === 0 ? P.acL : P.ac); }
  const r = Math.round((4 * s + 4) * fl);
  for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) { const d = Math.hypot(dx, dy) / r; if (d < 1 && (1 - d) * 0.55 > e_b4(x + dx, yb - s + dy)) e_tinte(R, x + dx, yb - s + dy, 0.22 * (1 - d) + 0.05, P.lampH); }
  linea(x - s - 1, yb - 2 * s, x + s + 1, yb - 2 * s, P.bz); pset(x - s - 1, yb - 2 * s, P.bzL);
  for (let j = 0; j <= 2 * s; j++) { const w = Math.round((s + 1) * (1 - j / (2 * s + 1))); for (let i = -w; i <= w; i++) pset(x + i, yb - 2 * s + 1 + j, Math.abs(i) === w ? P.ac : j < s ? (i < 0 ? P.lamp : P.lampH) : P.lampH); }
  pset(x, yb + 2, P.bz);
}

// un aplique de pared de llama fría: ménsula de bronce, cuenco y la llama azulada que tiembla con su halo
function e_aplique(R, x, y, t, k) {
  const { pset, rect } = R, P = e_P;
  for (let dy = -10; dy <= 6; dy++) for (let dx = -8; dx <= 8; dx++) { const d = Math.hypot(dx, dy * 1.2) / 9; if (d < 1 && (1 - d) * 0.5 > e_b4(x + dx, y + dy)) e_tinte(R, x + dx, y + dy, 0.2, P.lampH); }
  rect(x - 1, y + 2, x + 1, y + 7, P.bzS); pset(x, y + 8, P.bz); rect(x - 3, y, x + 3, y + 1, P.bz); rect(x - 3, y, x + 3, y, P.bzL); rect(x - 2, y + 2, x + 2, y + 2, P.bzS);
  const a = Math.round(Math.sin(t * 7 + k) * 0.7), al = 4 + (Math.sin(t * 11 + k * 2) > 0.3 ? 1 : 0);
  for (let j = 0; j < al; j++) { const w = j < 2 ? 1 : 0, xx = x + (j > 1 ? a : 0); for (let i = -w; i <= w; i++) pset(xx + i, y - 1 - j, j === 0 ? P.lampH : j < 2 ? P.lamp : P.lampH); }
}

// un brasero de bronce en trípode con brasas, llamas que se mueven, chispas que suben y su luz cálida
function e_brasero(R, cx, yb, t, s = 1) {
  const { pset, linea, rect } = R, P = e_P, yt = yb - Math.round(18 * s);
  for (let dy = -16; dy <= 16; dy++) for (let dx = -16; dx <= 16; dx++) { const d = Math.hypot(dx, dy) / 16; if (d < 1 && (1 - d) * 0.6 > e_b4(cx + dx, yt - 3 + dy)) e_tinte(R, cx + dx, yt - 3 + dy, 0.2, P.llama); }
  linea(cx - 5, yb, cx - 2, yt + 3, P.bzS); linea(cx + 5, yb, cx + 2, yt + 3, P.bzS); linea(cx, yb, cx, yt + 3, P.bz); pset(cx - 5, yb, P.bzL); pset(cx + 5, yb, P.bzL);
  for (let j = 0; j < 5; j++) { const w = 6 - Math.floor(j / 2); for (let i = -w; i <= w; i++) pset(cx + i, yt + j, j === 0 ? P.bzL : i < -w + 2 ? P.bz : i > w - 2 ? P.bzS : P.bz); }
  for (let i = -5; i <= 5; i++) pset(cx + i, yt - 1, (i + Math.floor(t * 4)) % 3 === 0 ? P.hornoL : P.horno);
  for (let f = 0; f < 5; f++) {
    const fx = cx - 4 + f * 2, al = Math.round(4 + 4 * Math.abs(Math.sin(t * 6 + f * 1.9)) * s + (f === 2 ? 3 : 0));
    for (let j = 0; j < al; j++) { const xx = fx + Math.round(Math.sin(t * 8 + j * 0.7 + f) * j / 4); pset(xx, yt - 2 - j, j < al * 0.4 ? P.vela : j < al * 0.75 ? P.llama : P.llamaS); }
  }
  for (let p = 0; p < 4; p++) { const f = (t * 0.7 + p * 0.25) % 1; pset(cx - 3 + p * 2 + Math.round(Math.sin(t * 3 + p) * 2), yt - 8 - Math.round(f * 18), f < 0.6 ? P.hornoL : P.horno); }
}

// una copa de bronce (o.plata para la de plata) sobre la mesa: pie, tallo, cáliz con brillo y el vino oscuro; s 1 o menos
function e_copa(R, x, yb, s = 1, plata = false) {
  const { pset, rect } = R, P = e_P, L = plata ? P.plata : P.bzL, M = plata ? P.plataS : P.bz, S = plata ? P.ac : P.bzS;
  if (s < 0.8) { rect(x - 1, yb, x + 1, yb, M); pset(x, yb - 1, M); rect(x - 1, yb - 4, x + 1, yb - 2, M); pset(x - 1, yb - 4, L); pset(x, yb - 4, P.vino); pset(x + 1, yb - 3, S); return; }
  rect(x - 2, yb, x + 2, yb, S); rect(x - 1, yb, x + 1, yb, M); pset(x, yb - 1, M); pset(x, yb - 2, S);
  rect(x - 2, yb - 6, x + 2, yb - 3, M); rect(x - 1, yb - 3, x + 1, yb - 3, S); pset(x - 2, yb - 6, L); pset(x - 2, yb - 5, L); rect(x + 2, yb - 5, x + 2, yb - 3, S);
  rect(x - 1, yb - 6, x + 1, yb - 6, P.vino); pset(x - 3, yb - 7, e_K); pset(x + 3, yb - 7, e_K); rect(x - 2, yb - 7, x + 2, yb - 7, L);
}

// un candelabro de bronce de tres velas (pie, fuste, brazos) y, si vivo, sus llamas que tiemblan con su halo
function e_candelabro(R, x, yb, s, t, vivo, k = 0) {
  const { pset, rect, linea } = R, P = e_P, hA = Math.round(12 * s), br = Math.round(5 * s), vh = Math.max(2, Math.round(4 * s));
  const velas = [[x - br, yb - hA + 2], [x, yb - hA - 1], [x + br, yb - hA + 2]];
  if (!vivo) {
    rect(x - 3, yb, x + 3, yb, P.bzS); rect(x - 2, yb - 1, x + 2, yb - 1, P.bz); pset(x - 2, yb - 1, P.bzL);
    linea(x, yb - 2, x, yb - hA + 3, P.bz); pset(x + 1, yb - Math.round(hA / 2), P.bzS); pset(x - 1, yb - Math.round(hA / 2), P.bzL);
    linea(x - br, yb - hA + 3, x + br, yb - hA + 3, P.bz); pset(x - br, yb - hA + 3, P.bzL);
    for (const [vx, vy] of velas) { rect(vx - 1, vy + 1, vx + 1, vy + 1, P.bzL); rect(vx, vy - vh + 1, vx, vy, P.cera); if (s >= 1) pset(vx + 1, vy, P.ceraS); }
    return;
  }
  velas.forEach(([vx, vy], j) => {
    const ty = vy - vh, f = Math.sin(t * 10 + j * 2.3 + k) > 0.5 ? 1 : 0, a = Math.round(Math.sin(t * 6 + j + k) * 0.6);
    for (let dy = -6; dy <= 6; dy++) for (let dx = -6; dx <= 6; dx++) { const d = Math.hypot(dx, dy) / 6; if (d < 1 && (1 - d) * 0.45 > e_b4(vx + dx, ty - 2 + dy)) e_tinte(R, vx + dx, ty - 2 + dy, 0.18, P.llama); }
    pset(vx, ty, P.llama); pset(vx + a, ty - 1, P.vela); if (s >= 0.8) pset(vx + a, ty - 2 - f, f ? P.llama : P.vela); else if (f) pset(vx, ty - 2, P.llama);
  });
}

// una bandeja de bronce con un racimo de uvas y tres frutas pálidas
function e_bandeja(R, x, y, s) {
  const { pset } = R, P = e_P, w = Math.round(9 * s), hh = Math.max(2, Math.round(3 * s));
  for (let j = -hh; j <= hh; j++) for (let i = -w; i <= w; i++) { const d = (i / w) ** 2 + (j / hh) ** 2; if (d <= 1) pset(x + i, y + j, d > 0.7 ? (j < 0 ? P.bzL : P.bzS) : P.bz); }
  for (let g = 0; g < 9; g++) { const gx = x - 3 + (g % 3) + Math.floor(g / 3) * 0.5, gy = y - 2 + Math.floor(g / 3); pset(Math.round(gx * 1), gy, g % 4 === 0 ? P.uvaL : P.uva); }
  for (const [fx, fy] of [[x + 2, y - 1], [x + 4, y], [x + 3, y - 2]]) { pset(fx, fy, P.fruta); pset(fx, fy - 1, P.frutaL); }
}

// una jarra de bronce alta con asa y pico
function e_jarra(R, x, yb, s) {
  const { pset, rect } = R, P = e_P, al = Math.round(9 * s);
  for (let j = 0; j < al; j++) { const w = j < 2 ? 1 : j < al - 2 ? 2 : 1; for (let i = -w; i <= w; i++) pset(x + i, yb - j, i < 0 ? P.bzL : i > 0 ? P.bzS : P.bz); }
  pset(x - 2, yb - al + 1, P.bzL); pset(x - 3, yb - al, P.bz); pset(x + 3, yb - al + 3, P.bzS); pset(x + 3, yb - al + 4, P.bzS); pset(x + 3, yb - al + 5, P.bzS);
  rect(x - 1, yb - al, x + 1, yb - al, P.bzL);
}

// un plato de plata (óvalo) con su borde
function e_plato(R, x, y, w) {
  const { pset } = R, P = e_P, hh = Math.max(1, Math.round(w / 4));
  for (let j = -hh; j <= hh; j++) for (let i = -w; i <= w; i++) { const d = (i / w) ** 2 + (j / hh) ** 2; if (d <= 1) pset(x + i, y + j, d > 0.6 ? (j <= 0 ? P.plata : P.plataS) : P.mTL); }
}

// la nube de gas verde: nace en (cx, cy), crece con g hasta llenar la pantalla, más espesa abajo, con jirones claros
// que se mueven, tramada en cuatro niveles (una pasada sobre lo ya pintado: va por encima de todo)
export function e_gas(R, t, g, cx, cy) {
  if (!(g > 0)) return;
  const B = R.buf, P = e_P, rad = 10 + g * 440, gg = Math.min(1, g * 1.5), M = [0.1, 0.22, 0.34, 0.46, 0.58];
  const y0 = Math.max(0, Math.floor(cy - rad / 1.5)), x0 = Math.max(0, Math.floor(cx - rad)), x1 = Math.min(319, Math.ceil(cx + rad));
  for (let y = y0; y < 180; y++) {
    const dy = (y - cy) * 1.5, baja = 0.7 + 0.3 * Math.max(0, Math.min(1, (y - cy + 40) / 90));
    for (let x = x0; x <= x1; x++) {
      const dx = x - cx, d = Math.sqrt(dx * dx + dy * dy); if (d > rad + 30) continue;
      const w = e_vn(x / 40 + t * 0.05, y / 24 + t * 0.12, 43) * 2.2, n1 = e_vn(x / 22 + t * 0.22 + w, y / 12 - t * 0.08, 41), n2 = e_vn(x / 7 + t * 0.5, y / 4.5 - w, 47);
      const re = rad * (0.82 + 0.3 * n1); if (d > re) continue;
      const n = n1 * 0.72 + n2 * 0.28, f = Math.min(1, (re - d) / 44) * (0.38 + 0.62 * n) * gg * baja;
      const q = f * 4.4 + e_b4(x, y) - 0.5; if (q < 0.2) continue;
      const lv = Math.min(4, Math.floor(q)), i = y * 320 + x, u = Math.max(0, Math.min(1, (n - 0.28) * 1.7 + (n2 - 0.5) * 0.5));
      B[i] = e_mezcla(B[i], u < 0.5 ? e_mezcla(P.gasS, P.gas, u * 2) : e_mezcla(P.gas, P.gasL, (u - 0.5) * 2), M[lv]);
    }
  }
}
// la geometría: ventanales [cx, semiancho, punta, arranque, pie], pilastras, la mesa [lejos izq., lejos der., cerca der.,
// cerca izq.], las lámparas [x, y, tamaño] y los sitios
const e_SALA = {
  ven: [[70, 13, 27, 40, 94], [160, 18, 20, 38, 94], [250, 13, 27, 40, 94]], pil: [30, 110, 210, 290],
  mesa: [[144, 112], [176, 113], [115, 161], [30, 150]], lamparas: [[90, 66, 4], [116, 58, 3], [141, 51, 2]],
};

// un punto del tablero de la mesa de la sala: s 0 (cerca) – 1 (lejos), f 0 (izquierda) – 1 (derecha)
function e_enMesa(s, f) {
  const [FL, FR, NR, NL] = e_SALA.mesa, a = [lerp(NL[0], NR[0], f), lerp(NL[1], NR[1], f)], b = [lerp(FL[0], FR[0], f), lerp(FL[1], FR[1], f)];
  return [Math.round(lerp(a[0], b[0], s)), Math.round(lerp(a[1], b[1], s))];
}

// la mesa larga de la sala: pedestales, cantos con su filete de bronce, el tablero pulido con la orla de bronce, el reflejo
// de las lámparas y del ventanal y los objetos (si vivo, solo las llamas de las velas)
function e_mesaSala(R, t, vivo) {
  const { poligono, linea, pset, rect } = R, P = e_P, [FL, FR, NR, NL] = e_SALA.mesa;
  const cand = [[0.3, 0.5, 1, 0], [0.7, 0.5, 0.7, 2]];
  if (vivo) { for (const [s, f, e, k] of cand) { const [x, y] = e_enMesa(s, f); e_candelabro(R, x, y, e, t, true, k); } return; }
  // los pedestales
  for (const [s, w, al] of [[0.06, 14, 7], [0.5, 7, 5], [0.9, 4, 3]]) {
    const x = Math.round(lerp(NR[0], FR[0], s)) - Math.round(w * 0.7), y = Math.round(lerp(NR[1] + 8, FR[1] + 3, s));
    rect(x - w, y, x + w, y + al, P.mFS); rect(x - w, y, x - w + 1, y + al, P.mF); rect(x - w - 1, y + al - 1, x + w + 1, y + al, P.bzS);
  }
  rect(36, 158, 60, 166, P.mFS); rect(36, 158, 38, 166, P.mF); rect(35, 165, 61, 166, P.bzS);
  // el canto de la derecha y el canto de cerca
  poligono([[NR[0], NR[1]], [FR[0], FR[1]], [FR[0], FR[1] + 3], [NR[0], NR[1] + 8]], (x, y) => { const u = (x - NR[0]) / (FR[0] - NR[0]), yt = lerp(NR[1], FR[1], u), yy = y - yt, th = lerp(8, 3, u); return yy < 1 ? P.mTL : Math.abs(yy - th * 0.35) < 0.6 ? P.bz : (h(x, y, 5) < 0.06 ? P.mF : P.mFS); });
  poligono([[NL[0], NL[1]], [NR[0], NR[1]], [NR[0], NR[1] + 8], [NL[0], NL[1] + 8]], (x, y) => { const u = (x - NL[0]) / (NR[0] - NL[0]), yy = y - lerp(NL[1], NR[1], u); return yy < 1 ? P.mTL : Math.abs(yy - 3) < 0.6 ? P.bz : yy > 6.4 ? P.mFS : (h(x, y, 6) < 0.08 ? P.mFS : P.mF); });
  linea(NR[0], NR[1], NR[0], NR[1] + 8, P.mTL);
  // el tablero: orla de bronce y dentro la piedra pulida con vetas y reflejos
  poligono([FL, FR, NR, NL], P.bz);
  linea(NL[0], NL[1], FL[0], FL[1], P.bzS); linea(FL[0], FL[1], FR[0], FR[1], P.bzS); linea(NR[0], NR[1], NL[0], NL[1], P.bzL);
  const ins = (p, q) => [p[0] + (q[0] - p[0]) * 0.05, p[1] + (q[1] - p[1]) * 0.08];
  const cen = [(FL[0] + FR[0] + NR[0] + NL[0]) / 4, (FL[1] + FR[1] + NR[1] + NL[1]) / 4];
  const I = [FL, FR, NR, NL].map((p, i) => { const d = i < 2 ? 1.5 : 3.2, vx = cen[0] - p[0], vy = cen[1] - p[1], m = Math.hypot(vx, vy); return [p[0] + vx / m * d * 1.6, p[1] + vy / m * d]; });
  poligono(I, (x, y) => {
    const s = Math.max(0, Math.min(1, (155 - y) / 43)), ax = lerp(72, 160, s), d = Math.abs(x - ax + (y - lerp(155, 112, s)) * 0.3), b = e_b4(x, y);
    let c = P.mT;
    const nv = e_vn(x / 7, y / 3, 17); if (Math.abs(nv - 0.5) < 0.03) c = P.mTS;
    if (d < 4 + s * 2 && b < 0.5 - d * 0.08) c = P.mTL;   // el reflejo del ventanal a lo largo de la mesa
    if (Math.abs(y - (x - 40) * -0.42 - 168) < 1.2 && b < 0.4) c = P.mTL;
    return c;
  });
  // los reflejos de las lámparas en la piedra
  for (const [s, f, r] of [[0.2, 0.5, 3], [0.5, 0.5, 2], [0.78, 0.5, 1]]) { const [x, y] = e_enMesa(s, f); for (let i = -r - 1; i <= r + 1; i++) pset(x + i, y, Math.abs(i) > r ? P.mTL : P.lampH); pset(x, y - 1, P.mTL); }
  // los objetos
  for (const [s, f, e] of cand) { const [x, y] = e_enMesa(s, f); e_candelabro(R, x, y, e, t, false); }
  { const [x, y] = e_enMesa(0.5, 0.45); e_bandeja(R, x, y, 0.8); }
  { const [x, y] = e_enMesa(0.13, 0.3); e_plato(R, x, y, 4); const [x2, y2] = e_enMesa(0.12, 0.72); e_plato(R, x2, y2, 4); }
  { const [x, y] = e_enMesa(0.86, 0.55); e_plato(R, x, y, 2); }
  { const [x, y] = e_enMesa(0.2, 0.78); e_jarra(R, x, y, 0.9); }
  { const [x, y] = e_enMesa(0.06, 0.5); e_copa(R, x, y, 1); const [x2, y2] = e_enMesa(0.15, 0.15); e_copa(R, x2, y2, 1, true); }
  { const [x, y] = e_enMesa(0.03, 0.9); e_copa(R, x, y + 1, 1); }
  { const [x, y] = e_enMesa(0.93, 0.35); e_copa(R, x, y, 0.6); const [x2, y2] = e_enMesa(0.62, 0.2); e_copa(R, x2, y2, 0.7, true); }
}

// la silla del duque al fondo de la mesa: respaldo alto en punta de basalto con el marco de bronce, el cojín negro
// violáceo capitoneado, dos remates y el triángulo
function e_sillaAlta(R, cx, ap, yh, yb, a) {
  const { pset, rect, disco } = R, P = e_P;
  for (let y = ap; y <= yb; y++) {
    const w = y < yh ? Math.round(a * (y - ap) / (yh - ap)) : a;
    for (let i = -w; i <= w; i++) {
      const e = w - Math.abs(i);
      let c = e === 0 ? e_K : e === 1 ? (i < 0 ? P.bzL : P.bzS) : e === 2 ? P.n2 : P.coj;
      if (e > 2 && y > ap + 4) { const u = (i + 40 + (y - ap)) % 6, v = (i + 40 - (y - ap) + 60) % 6; if (u === 0 || v === 0) c = P.cojS; else if ((u === 3 && v === 3)) c = P.cojL; else if (i < -w + 4) c = P.cojL; }
      pset(cx + i, y, c);
    }
  }
  disco(cx - a, yh, 1.8, P.bz); disco(cx + a, yh, 1.8, P.bz); pset(cx - a - 1, yh - 1, P.bzL); pset(cx + a - 1, yh - 1, P.bzL);
  R.sprite(e_TRI, cx - 4, ap + 6, { '#': P.bzL, '.': null });
}

// la silla del barón en primer término, vista por detrás: respaldo de cuero negro con tachuelas de bronce, el marco y
// dos remates; su sombra
function e_sillaBaron(R) {
  const { pset, rect, disco } = R, P = e_P, x0 = 56, x1 = 88;
  for (let y = 152; y < 180; y++) for (let x = x0; x <= x1; x++) {
    const cx = (x0 + x1) / 2, top = 156 - Math.round(Math.max(0, 6 - Math.abs(x + 0.5 - cx) * 0.5)); if (y < top) continue;
    const e = Math.min(x - x0, x1 - x, y - top);
    let c = e === 0 ? e_K : e === 1 ? (x < cx ? P.bzL : P.bz) : e === 2 ? P.bzS : P.tela;
    if (e > 2) { if ((x - x0) % 5 === 3 && (y - top) % 5 === 3) c = P.bzL; else if (x < x0 + 6) c = P.telaL; else if (x > x1 - 5) c = P.telaS; else if (((x - x0) + (y - top)) % 10 === 0) c = P.telaS; }
    pset(x, y, c);
  }
  disco(x0 + 1, 155, 2.2, P.bz); disco(x1 - 1, 155, 2.2, P.bz); pset(x0, 154, P.bzL); pset(x1 - 2, 154, P.bzL);
}

function e_sala(R, t, o) {
  const S = e_SALA, P = e_P;
  const dentroV = (x, y) => S.ven.some(([cx, a, ap, ys, yb]) => e_enVentana(x, y, cx, a, ap, ys, yb));
  const capa = e_capa(R, 'sala', (b) => {
    const { rect, pset, linea, poligono } = R;
    rect(0, 0, 319, 179, P.n);
    // la vista por los ventanales: cielo (marca) y la ciudad
    for (let y = 18; y <= 95; y++) for (let x = 50; x <= 270; x++) if (dentroV(x, y)) pset(x, y, e_CIELO);
    const px = (x, y, c) => { if (dentroV(x, y)) pset(x, y, c); };
    const info = e_ciudad(px, 52, 268, 88, 0.62, 3);
    const snap = b.slice();
    // el techo artesonado y la cornisa
    for (let y = 0; y < 14; y++) for (let x = 0; x < 320; x++) { const m = (x + 8) % 32, v = y % 7; pset(x, y, m < 3 || v === 6 ? (m === 2 || v === 6 ? P.n3 : P.n2) : (m === 3 || v === 0 ? P.k : P.n2)); }
    rect(0, 14, 319, 19, P.n2); rect(0, 14, 319, 14, P.bzS); rect(0, 15, 319, 15, P.bz); for (let x = 0; x < 320; x += 4) rect(x, 16, x + 1, 18, P.n3); rect(0, 19, 319, 19, e_K);
    // el muro de basalto pulido, el zócalo y los ventanales con su marco
    e_losas(R, 0, 20, 319, 95, { ancho: 20, alto: 25, k: 3, dentro: (x, y) => !dentroV(x, y) });
    S.ven.forEach(([cx, a, ap, ys, yb]) => e_marcoVentana(R, cx, a, ap, ys, yb, [ys + 12, ys + 30, ys + 46]));
    rect(0, 96, 319, 104, P.n3); rect(0, 96, 319, 96, P.bz); rect(0, 97, 319, 97, P.bzS); for (let x = 0; x < 320; x++) { if (x % 40 === 0) rect(x, 98, x, 103, P.n); else if (h(x, 1, 7) < 0.15) pset(x, 100, P.bS); } rect(0, 104, 319, 104, e_K);
    S.pil.forEach((cx) => e_pilastra(R, cx, 20, 104));
    // los haces de luz en el aire (antes del suelo, que los pinta él)
    // el suelo de losas pulidas en perspectiva, con vetas y el reflejo de los ventanales
    const hy = 90, K = 260;
    for (let y = 105; y < 180; y++) {
      const dz = y - hy, fz = K / dz, fila = Math.floor(fz), jF = dz * dz / K >= 2.5 && Math.floor(K / (dz - 1)) !== fila;
      for (let x = 0; x < 320; x++) {
        const u = (x + 0.5 - 160) * 3.2 / dz, col = Math.floor(u), jC = dz > 26 && Math.floor((x - 0.5 - 160) * 3.2 / dz) !== col;
        let c = ((fila + col) & 1) ? P.s1 : P.s0;
        if (jF || jC) c = (jF && fila % 3 === 0) || (jC && ((col % 3) + 3) % 3 === 0) ? (dz > 40 && ((x + y) & 1) ? P.bz : P.bzS) : P.sJ;   // juntas, y cada tres losas una tira de bronce
        else { const nv = e_vn(x / 6 + col * 2.3, y / 2.5 + fila * 1.1, 12); if (Math.abs(nv - 0.5) < 0.025) c = P.sL; }
        const ym = 208 - y;
        if (dentroV(x, ym)) { const a = 0.3 * Math.max(0, 1 - (y - 104) / 46) * (0.55 + 0.45 * Math.sin(x * 1.7)); if (a > e_b4(x, y) * 0.3) c = e_mezcla(c, P.c3, a); if ((x % 3 === 0) && y < 140 && e_b4(x, y) < a) c = e_mezcla(c, P.solA, 0.3); }
        else if (S.pil.some((p) => Math.abs(x - p) <= 7) && y < 150) c = e_mezcla(c, e_K, 0.25);
        if (y === 105) c = e_mezcla(c, e_K, 0.5);
        pset(x, y, c);
      }
    }
    // la luz del sol pálido que entra por los ventanales y cae en el suelo (manchas tramadas, sesgadas a la izquierda)
    S.ven.forEach(([cx, a]) => { for (let y = 108; y < 160; y++) { const sh = (y - 104) * 0.9, f = 1 - (y - 108) / 52, w = a * (1 + (y - 108) / 60); for (let x = Math.round(cx - w - sh); x <= cx + w - sh; x++) { const e = 1 - Math.abs(x - (cx - sh)) / (w + 1); if (f * e * 0.9 > e_b4(x, y) * 0.6) e_tinte(R, x, y, 0.1 + 0.12 * f, P.solA); } } });
    // los reflejos fríos de las lámparas colgadas en las losas pulidas
    S.lamparas.forEach(([lx, ly, ls]) => { const ry = 208 - ly; for (let j = -2; j <= 2; j++) for (let i = -ls - 2; i <= ls + 2; i++) { const d = Math.hypot(i / (ls + 2), j / 2.5); if (d < 1 && e_b4(lx + i, ry + j) < (1 - d) * 0.9) e_tinte(R, lx + i, ry + j, 0.4 * (1 - d), P.lampH); } });
    // el reflejo cálido del brasero en las losas
    for (let y = 136; y < 166; y++) for (let x = 282; x <= 298; x++) { const f = (1 - (y - 136) / 30) * (1 - Math.abs(x - 290) / 9); if (e_b4(x, y) < f * 0.6) e_tinte(R, x, y, 0.16, P.llama); }
    // la luz cálida del brasero en el muro y el suelo
    for (let y = 80; y < 150; y++) for (let x = 250; x < 320; x++) { const d = Math.hypot(x - 290, (y - 112) * 1.2) / 38; if (d < 1 && (1 - d) * 0.6 > e_b4(x, y)) e_tinte(R, x, y, 0.12, P.llama); }
    // la sombra de la mesa en el suelo, la silla del duque, la mesa y la silla del barón
    // el medallón de pórfido con el triángulo, en el suelo de la derecha (los que entran lo pisan)
    e_medallon(R, 234, 165, 46, 9);
    poligono([[34, 168], [118, 172], [184, 121], [150, 119]], (x, y) => e_mezcla(R.pget(x, y), e_K, 0.45));
    e_sillaAlta(R, 160, 66, 78, 118, 12);
    rect(147, 118, 173, 121, P.mFS);
    e_mesaSala(R, 0, false);
    e_sillaBaron(R);
    return { ...e_mascaras(b, snap, dentroV), info };
  });
  const SC = { y0: 18, y1: 92, sol: [178, 46, 5] };
  e_cieloVivo(R, t, capa.cielo, SC);
  e_vistaViva(R, t, capa.vista, capa.info, [52, 268, 26, 70]);
  // el polvo que flota en los haces de luz
  S.ven.forEach(([cx, a], j) => { for (let p = 0; p < 7; p++) { const f = (t * 0.05 + h(p, j, 4)) % 1, y = Math.round(100 + f * 50 + Math.sin(t + p) * 2), x = Math.round(cx - a + h(p, j, 5) * 2 * a - (y - 104) * 0.7 + Math.sin(t * 0.6 + p * 2) * 2); if (y > 105 && (p + Math.floor(t * 2)) % 3) e_tinte(R, x, y, 0.45, P.solH); } });
  // las rejillas de los hornos en el zócalo, el panel de la pared y las tuberías de los rincones
  e_rejilla(R, 62, 98, 16, 5, t, 0); e_rejilla(R, 122, 98, 13, 5, t, 1); e_rejilla(R, 186, 98, 13, 5, t, 2); e_rejilla(R, 242, 98, 16, 5, t, 3);
  e_consola(R, 186, 50, 12, 18, t, 0);
  e_tuberia(R, 9, 20, 103, t, 0); e_tuberia(R, 306, 48, 103, t, 1);
  // los estandartes, los apliques, el brasero y las lámparas
  e_estandarte(R, 87, 24, 13, 44, t, { fase: 0.3, amp: 0.6 }); e_estandarte(R, 221, 24, 13, 44, t, { fase: 1.9, amp: 0.6 });
  e_aplique(R, 47, 60, t, 0); e_aplique(R, 273, 60, t, 3);
  e_brasero(R, 290, 134, t, 1);
  S.lamparas.forEach(([x, y, s], k) => e_lampara(R, x, y, s, t, k));
  return { encuadre: 'mesa', camara: 'general', suelo: 150, libre: [140, 270], silla: { x: 153, pies: 120 }, baron: { x: 65, pies: 172 },
    mesa: S.mesa, gas: { x: 160, y: 104 }, ventanas: S.ven.map(([cx, a, ap, , yb]) => [cx - a, ap, cx + a, yb]), brasero: { x: 290, pies: 134 } };
}
// la mesa de la sala por delante de los actores (tapa al duque de cintura abajo y a quien esté detrás) con sus velas
function e_mesaSalaDelante(R, t) {
  e_capaEncima(R, 'sala-mesa', 28, 104, 186, 172, () => e_mesaSala(R, 0, false));
  e_mesaSala(R, t, true);
}

// el tablero visto de frente: canto del fondo y 141 (x 126–208), abajo x 62–272; un punto: s 0 (abajo) – 1 (fondo), f 0–1
function e_enMesaSilla(s, f) {
  const y = Math.round(lerp(179, 141, s)), xl = lerp(62, 126, s), xr = lerp(272, 208, s);
  return [Math.round(lerp(xl, xr, f)), y];
}

function e_mesaSilla(R, t, vivo) {
  const { poligono, pset, rect, linea } = R, P = e_P;
  const cand = [[0.5, 0.1, 1, 0], [0.5, 0.9, 1, 3]];
  if (vivo) { for (const [s, f, e, k] of cand) { const [x, y] = e_enMesaSilla(s, f); e_candelabro(R, x, y, e, t, true, k); } return; }
  poligono([[126, 141], [208, 141], [272, 180], [62, 180]], P.bz);
  linea(126, 141, 208, 141, P.bzS);
  poligono([[128, 143], [206, 143], [266, 180], [68, 180]], (x, y) => {
    const s = (179 - y) / 38, b = e_b4(x, y), cx = 167, d = Math.abs(x - cx) / lerp(1.6, 1, s);
    let c = P.mT;
    const nv = e_vn(x / 9, y / 4, 19); if (Math.abs(nv - 0.5) < 0.025) c = P.mTS;
    if (d < 14 && b < 0.55 - d * 0.03) c = P.mTL;   // el reflejo del ventanal en la piedra
    if (d < 5 && s < 0.7 && b < 0.3) c = P.c3;
    if (Math.abs(x - 112 + (179 - y) * 0.2) < 2 && b < 0.4) c = P.mTL;
    if (Math.abs(x - 222 - (179 - y) * 0.2) < 2 && b < 0.4) c = P.mTL;
    return c;
  });
  linea(126, 141, 62, 179, P.bzL); linea(208, 141, 272, 179, P.bzS);
  for (const [s, f, e] of cand) { const [x, y] = e_enMesaSilla(s, f); e_candelabro(R, x, y, e * 1.4, t, false); }
  { const [x, y] = e_enMesaSilla(0.22, 0.5); e_bandeja(R, x, y, 1.6); }
  { const [x, y] = e_enMesaSilla(0.12, 0.25); e_plato(R, x, y, 9); const [x2, y2] = e_enMesaSilla(0.12, 0.75); e_plato(R, x2, y2, 9); }
  { const [x, y] = e_enMesaSilla(0.78, 0.38); e_plato(R, x, y, 5); }
  { const [x, y] = e_enMesaSilla(0.85, 0.62); e_copa(R, x, y, 1); const [x2, y2] = e_enMesaSilla(0.82, 0.28); e_copa(R, x2, y2, 1, true); }
  { const [x, y] = e_enMesaSilla(0.4, 0.72); e_jarra(R, x, y, 1.4); }
  { const [x, y] = e_enMesaSilla(0.08, 0.86); e_copa(R, x, y, 1); e_copa(R, x - 6, y - 2, 1, true); }
}

function e_mesaSillaDelante(R, t) {
  e_capaEncima(R, 'silla-mesa', 60, 118, 274, 179, () => e_mesaSilla(R, 0, false));
  e_mesaSilla(R, t, true);
}

function e_silla(R, t, o) {
  const P = e_P, V = [164, 52, 18, 52, 116];
  const dentroV = (x, y) => e_enVentana(x, y, V[0], V[1], V[2], V[3], V[4]);
  const capa = e_capa(R, 'silla', (b) => {
    const { rect, pset } = R;
    rect(0, 0, 319, 179, P.n);
    for (let y = 16; y <= 117; y++) for (let x = 110; x <= 218; x++) if (dentroV(x, y)) pset(x, y, e_CIELO);
    const px = (x, y, c) => { if (dentroV(x, y)) pset(x, y, c); };
    const info = e_ciudad(px, 112, 216, 108, 1.05, 11);
    const snap = b.slice();
    for (let y = 0; y < 10; y++) for (let x = 0; x < 320; x++) { const m = (x + 4) % 40; pset(x, y, m < 4 ? (m === 3 ? P.n3 : P.n2) : (y === 9 ? P.n3 : P.n2)); }
    rect(0, 10, 319, 15, P.n2); rect(0, 10, 319, 10, P.bzS); rect(0, 11, 319, 11, P.bz); for (let x = 0; x < 320; x += 4) rect(x, 12, x + 1, 14, P.n3); rect(0, 15, 319, 15, e_K);
    e_losas(R, 0, 16, 319, 115, { ancho: 26, alto: 32, k: 9, dentro: (x, y) => !dentroV(x, y) });
    e_marcoVentana(R, V[0], V[1], V[2], V[3], V[4], [66, 92]);
    for (const vx of [138, 190]) for (let y = 24; y <= 116; y++) if (dentroV(vx, y)) { pset(vx, y, P.ac); pset(vx + 1, y, P.acL); }
    rect(0, 116, 319, 124, P.n3); rect(0, 116, 319, 116, P.bz); rect(0, 117, 319, 117, P.bzS); rect(0, 124, 319, 124, e_K);
    for (const cx of [12, 100, 228, 316]) e_pilastra(R, cx, 16, 124);
    const hy = 104, K = 300;
    for (let y = 125; y < 180; y++) {
      const dz = y - hy, fz = K / dz, fila = Math.floor(fz), jF = Math.floor(K / (dz - 1)) !== fila;
      for (let x = 0; x < 320; x++) {
        const col = Math.floor((x + 0.5 - 164) * 2.4 / dz), jC = Math.floor((x - 0.5 - 164) * 2.4 / dz) !== col;
        let c = ((fila + col) & 1) ? P.s1 : P.s0;
        if (jF || jC) c = (jF && fila % 3 === 0) || (jC && ((col % 3) + 3) % 3 === 0) ? (dz > 40 && ((x + y) & 1) ? P.bz : P.bzS) : P.sJ; else { const nv = e_vn(x / 6 + col * 2.3, y / 2.5 + fila * 1.1, 13); if (Math.abs(nv - 0.5) < 0.025) c = P.sL; }
        if (dentroV(x, 248 - y)) { const a = 0.4 * (1 - (y - 124) / 70); c = e_mezcla(c, P.c3, a); }
        pset(x, y, c);
      }
    }
    for (let y = 125; y < 175; y++) { const sh = (y - 124) * 0.8, f = 1 - (y - 125) / 50; for (let x = Math.round(112 - sh); x <= 216 - sh; x++) if (f * 0.45 > e_b4(x, y)) e_tinte(R, x, y, 0.14, P.solA); }
    e_sillaAlta(R, 167, 62, 76, 142, 18);
    e_mesaSilla(R, 0, false);
    return { ...e_mascaras(b, snap, dentroV), info };
  });
  e_cieloVivo(R, t, capa.cielo, { y0: 18, y1: 108, sol: [196, 40, 7] });
  e_vistaViva(R, t, capa.vista, capa.info, [112, 216, 28, 80]);
  // las rejillas de los hornos en el zócalo y los dos paneles de la pared
  e_rejilla(R, 22, 118, 14, 5, t, 4); e_rejilla(R, 70, 118, 14, 5, t, 5); e_rejilla(R, 242, 118, 14, 5, t, 6); e_rejilla(R, 290, 118, 14, 5, t, 7);
  e_consola(R, 77, 38, 12, 20, t, 3); e_consola(R, 240, 38, 12, 20, t, 4);
  e_rejilla(R, 30, 164, 22, 4, t, 8); e_rejilla(R, 276, 164, 22, 4, t, 9);
  e_estandarte(R, 54, 22, 18, 62, t, { fase: 0.4, amp: 0.7 }); e_estandarte(R, 256, 22, 18, 62, t, { fase: 2.2, amp: 0.7 });
  e_aplique(R, 30, 70, t, 1); e_aplique(R, 298, 70, t, 4);
  for (let p = 0; p < 9; p++) { const f = (t * 0.05 + h(p, 9, 4)) % 1, y = Math.round(122 + f * 46), x = Math.round(112 + h(p, 9, 5) * 104 - (y - 124) * 0.8 + Math.sin(t * 0.6 + p * 2) * 2); if (y > 125 && (p + Math.floor(t * 2)) % 3) e_tinte(R, x, y, 0.45, P.solH); }
  return { encuadre: 'mesa', camara: 'silla', suelo: 150, libre: [24, 290], lados: [[24, 96], [222, 290]], silla: { x: 160, pies: 150 }, gas: { x: 167, y: 130 },
    ventana: [112, 18, 216, 116], mesa: [[126, 141], [208, 141], [272, 179], [62, 179]] };
}
// las gradas en cuenco: el borde de arriba y el muro del ruedo, en función de x; nueve filas; cuatro escaleras
const e_ARENA = {
  borde: (x) => 46 - 8 * ((x - 160) / 160) ** 2, muro: (x) => 114 - 8 * ((x - 160) / 160) ** 2, filas: 9,
  escaleras: [[56, 34], [110, 92], [210, 228], [264, 286]],
};

// dentro del palco y su torre (ahí no se sienta el público)
const e_enPalco = (x, y) => (x >= 128 && x <= 192 && y < 77) || (x >= 137 && x <= 183);

// una persona del público, de lejos (s 1) o de cerca (s 2): silueta sin cara, cabeza y hombros; de pie (alza 0–1) agita
// los brazos
function e_espectador(R, x, y, c, cab, t, k, alza, s = 1) {
  const { pset, rect } = R, P = e_P, bob = Math.sin(t * 1.3 + k * 2.1) > 0.93 ? 1 : 0, sube = alza > h(k, 3, 7) * 0.8 + 0.1 ? Math.round(2 * s) : 0;
  const yy = y - sube - bob;
  if (s === 1) {
    rect(x - 1, yy - 3, x + 2, yy, c); pset(x + 2, yy - 3, P.grS); rect(x, yy - 5, x + 1, yy - 4, cab); pset(x, yy - 5, P.gcL);
    if (sube) { const a = Math.sin(t * 7 + k) > 0; pset(x - 2, yy - 4 - (a ? 1 : 0), cab); pset(x - 2, yy - 3, c); pset(x + 3, yy - 5 + (a ? 1 : 0), cab); pset(x + 3, yy - 4, c); }
  } else {
    rect(x - 2, yy - 5, x + 3, yy, c); rect(x + 2, yy - 5, x + 3, yy, P.grS); rect(x - 2, yy - 5, x - 2, yy, P.gcL === cab ? c : c);
    rect(x - 1, yy - 9, x + 2, yy - 6, cab); pset(x - 1, yy - 9, P.gcL); pset(x + 2, yy - 6, P.g1);
    if (sube) { const a = Math.sin(t * 7 + k) > 0; rect(x - 3, yy - 9 - (a ? 2 : 0), x - 3, yy - 5, c); pset(x - 3, yy - 10 - (a ? 2 : 0), cab); rect(x + 4, yy - 9 + (a ? 0 : -2), x + 4, yy - 5, c); pset(x + 4, yy - 10 + (a ? 0 : -2), cab); }
  }
}

// una banderola en punta en lo alto de su mástil que ondea con el viento (hacia la derecha)
function e_banderola(R, x, yb, alto, t, k) {
  const { pset, linea } = R, P = e_P;
  linea(x, yb, x, yb - alto, P.n); pset(x, yb - alto - 1, P.bzL);
  for (let i = 1; i <= 12; i++) { const w = Math.round(3 * (1 - i / 13)) , d = Math.round(Math.sin(t * 4 - i * 0.5 + k) * i * 0.12); for (let j = -w; j <= w; j++) pset(x + i, yb - alto + 3 + j + d, j === -w ? P.telaL : j === w ? P.telaS : (i === 4 && j === 0 ? P.bz : P.tela)); }
}

// la arena del ruedo: grano con tres tonos, piedrecitas, rastrillado en arcos, el círculo marcado, huellas y la sombra
// de las gradas (sol a la derecha)
function e_arenaSuelo(R, y0, sombra, cx, cy) {
  const { pset } = R, P = e_P;
  for (let y = y0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const n = e_vn(x / 5, y / 2, 23), r = h(x, y, 24);
    let c = n > 0.64 ? P.arL : n < 0.34 ? P.arS : P.ar;
    if (r < 0.03) c = P.arS2; else if (r > 0.985) c = P.arL;
    const e = Math.hypot(x - 160, (y - (cy + 40)) * 4.2), em = e % 13; if (y > y0 + 3) { if (em < 1.1) c = (x + y) & 1 ? P.arS : P.arS2; else if (em > 11.9 && (x & 1)) c = P.arL; }
    const ec = Math.hypot((x - cx) / 74, (y - cy) / 13); if (Math.abs(ec - 1) < 0.03 && (x >> 1) % 3) c = P.arS2;
    if (y < y0 + 3) c = e_mezcla(c, e_K, 0.4 - (y - y0) * 0.1);
    if (sombra && x < sombra(y)) c = e_mezcla(c, P.grS, e_b4(x, y) < 0.7 ? 0.35 : 0.2);
    pset(x, y, c);
  }
  for (let i = 0; i < 26; i++) { const x = 70 + i * 6, y = Math.round(cy + Math.sin(x / 22) * 5 + (i & 1 ? 1 : -1)); pset(x, y, P.arS2); pset(x + 1, y, P.arS); }
  for (let i = 0; i < 14; i++) { const x = Math.round(h(i, 1, 26) * 320), y = Math.round(y0 + 8 + h(i, 2, 26) * (176 - y0 - 8)); pset(x, y, P.arS2); pset(x + 1, y, P.arL); pset(x, y - 1, P.arL); }
}

// el muro del ruedo: sillares oscuros con la albardilla de bronce viejo arriba
function e_muroRuedo(R, x0, x1, top, y1) {
  const { pset } = R, P = e_P;
  for (let x = x0; x <= x1; x++) { const yt = Math.round(top(x)); for (let y = yt; y <= y1; y++) {
    const ry = y - yt, fila = Math.floor((ry - 3) / 6), fx = x + (fila & 1) * 7, rx = fx % 14;
    let c;
    if (ry === 0) c = P.bzL; else if (ry === 1) c = P.bz; else if (ry === 2) c = P.bzS;
    else if ((ry - 3) % 6 === 0 || rx === 0) c = P.bJ; else if ((ry - 3) % 6 === 1 || rx === 1) c = P.bS; else c = h(Math.floor(fx / 14), fila, 27) < 0.4 ? P.n3 : P.bS;
    if (y === y1) c = e_K;
    pset(x, y, c);
  } }
}

// una puerta de rastrillo apuntada: el marco claro, la oscuridad de dentro y las rejas
function e_puertaRastrillo(R, cx, a, ap, yb) {
  const { pset } = R, P = e_P, ys = ap + a;
  for (let y = ap - 2; y <= yb; y++) for (let x = cx - a - 2; x <= cx + a + 2; x++) {
    const d = e_enVentana(x, y, cx, a, ap, ys, yb), d2 = e_enVentana(x, y, cx, a + 2, ap - 2, ys, yb);
    if (d) { let c = e_K; if ((x - cx + 60) % 3 === 0) c = P.ac; if ((y - ap) % 4 === 0) c = (x - cx + 60) % 3 === 0 ? P.acL : P.ac; if (y > yb - 2) c = P.n; pset(x, y, c); }
    else if (d2) pset(x, y, x < cx ? P.pL : P.pM);
  }
}

function e_arena(R, t, o) {
  const A = e_ARENA, P = e_P, N = A.filas, alza = e_val(o.multitud, t);
  const enCielo = (x, y) => y <= A.borde(x);
  const capa = e_capa(R, 'arena', (b) => {
    const { rect, pset, poligono, linea } = R;
    rect(0, 0, 319, 179, P.n);
    for (let y = 0; y < 60; y++) for (let x = 0; x < 320; x++) if (enCielo(x, y)) pset(x, y, e_CIELO);
    const px = (x, y, c) => { if (enCielo(x, y) && !(y < 16 && x >= 18 && x <= 172)) pset(x, y, c); };
    const info = e_ciudad(px, 0, 270, 52, 0.42, 21);   // baja: las agujas no suben a la barra del año
    const snap = b.slice();
    // las gradas: huella clara, tabica oscura con grano, sombra bajo cada huella, las escaleras
    for (let x = 0; x < 320; x++) { const y0 = A.borde(x), y1 = A.muro(x);
      for (let y = Math.ceil(y0); y <= Math.floor(y1); y++) {
        const u = (y - y0) / (y1 - y0), fi = u * N, i = Math.floor(fi), v = (fi - i) * (y1 - y0) / N;
        let c = v < 1 ? P.grL : v < 2 ? P.g1 : v < 3 ? P.grS : (h(x >> 2, y, 28) < 0.1 ? P.n3 : P.gr);
        if (y === Math.ceil(y0)) c = P.pL;
        for (const [ar, am] of A.escaleras) { const ax = lerp(ar, am, u); if (Math.abs(x - ax) < 3) c = ((y - Math.ceil(y0)) % 3 === 0) ? P.bS : (x < ax ? P.pM : P.bM); }
        pset(x, y, c);
      } }
    // el palco: el dosel en punta con sus pinchos, el interior, las columnas, el antepecho con el triángulo y la torre
    poligono([[124, 44], [160, 26], [196, 44]], e_K);
    poligono([[127, 43], [160, 28], [193, 43]], (x, y) => (x < 160 ? (h(x >> 1, y, 29) < 0.2 ? P.pM : P.pL) : P.pS));
    linea(127, 43, 160, 28, P.bzL); linea(160, 28, 193, 43, P.bz);
    for (let i = 0; i < 6; i++) { const x = 130 + i * 6, y = Math.round(42 - (x - 127) * 15 / 33); if (x < 160) { pset(x, y - 1, P.n); pset(x, y - 2, P.n); } }
    for (let i = 0; i < 6; i++) { const x = 190 - i * 6, y = Math.round(42 - (193 - x) * 15 / 33); if (x > 160) { pset(x, y - 1, P.n); pset(x, y - 2, P.n); } }
    R.sprite(e_TRI, 156, 34, { '#': P.bzL, '.': null });
    rect(128, 44, 192, 47, P.bz); rect(128, 44, 192, 44, P.bzL); rect(128, 47, 192, 47, e_K);
    rect(132, 48, 188, 64, P.n2); for (let x = 134; x < 188; x += 6) rect(x, 48, x, 64, P.n);
    for (const cx of [133, 187]) { rect(cx - 2, 48, cx + 2, 66, P.pM); rect(cx - 2, 48, cx - 1, 66, P.pA); rect(cx + 2, 48, cx + 2, 66, P.pS); }
    rect(128, 64, 192, 74, P.bM); rect(128, 64, 192, 65, P.pA); rect(128, 74, 192, 74, e_K); for (let x = 130; x < 192; x += 5) pset(x, 69, P.bzL);
    e_losas(R, 137, 75, 183, 112, { ancho: 9, alto: 6, k: 30, desf: true });
    for (let y = 75; y < 113; y++) { pset(137, y, P.pA); pset(183, y, e_K); }
    // el muro del ruedo, las puertas y la arena
    e_muroRuedo(R, 0, 319, (x) => A.muro(x) + 1, 132);
    e_puertaRastrillo(R, 160, 13, 113, 131); e_puertaRastrillo(R, 63, 9, 118, 131); e_puertaRastrillo(R, 257, 9, 118, 131);
    e_arenaSuelo(R, 133, (y) => 118 - (y - 133) * 1.9, 160, 152);
    // el triángulo de la casa rastrillado en la arena del centro (surcos oscuros con el filo claro)
    for (let j = 0; j <= 16; j++) { const w = Math.round(j * 2.6), y = 142 + j; for (const xx of [160 - w, 160 + w]) { pset(xx - 1, y, P.arS2); pset(xx, y, P.grS); pset(xx + 1, y, P.arL); } }
    for (let x = 118; x <= 202; x++) { pset(x, 157, P.arS2); pset(x, 158, P.grS); pset(x, 159, P.arL); }
    for (let x = 152; x <= 168; x++) if (x & 1) pset(x, 152, P.arS2);
    // la gente del público: los asientos, de una vez
    const asientos = [];
    for (let i = 0; i < N; i++) for (let x = 3 + (i % 2) * 2; x < 318; x += 5) {
      const y0 = A.borde(x), y1 = A.muro(x), y = Math.round(y0 + (i + 1) * (y1 - y0) / N) - 1;
      if (A.escaleras.some(([ar, am]) => Math.abs(x - lerp(ar, am, (y - y0) / (y1 - y0))) < 5) || e_enPalco(x, y) || e_enPalco(x + 2, y) || e_enPalco(x - 2, y)) continue;
      if (h(x, i, 32) < 0.1) continue;
      if (x >= 274 && y < 47) continue;   // la esquina de Atom, tranquila
      const k = asientos.length; asientos.push([x, y, [P.g1, P.g2, P.g3, P.g4, P.g5][Math.floor(h(k, 1, 33) * 5)], h(k, 2, 33) < 0.5 ? P.gc : P.g5, k]);
    }
    return { ...e_mascaras(b, snap, enCielo), info, asientos };
  });
  e_cieloVivo(R, t, capa.cielo, { y0: 0, y1: 52, sol: [226, 22, 6] });
  e_vistaViva(R, t, capa.vista, capa.info, [0, 272, 6, 30]);
  for (const [x, y, c, cab, k] of capa.asientos) e_espectador(R, x, y, c, cab, t, k, alza);
  // los de dentro del palco (siluetas que se inclinan), los estandartes de la torre, las banderolas y los braseros
  for (const [x, k] of [[147, 0], [160, 1], [173, 2]]) { const dy = Math.sin(t * 0.8 + k * 2) > 0.7 ? 1 : 0; R.rect(x - 2, 58 + dy, x + 2, 64, k === 1 ? P.n3 : P.g1); R.rect(x - 1, 55 + dy, x + 1, 57 + dy, P.gc); if (k === 1) { R.pset(x - 1, 54 + dy, P.bzL); R.pset(x + 1, 54 + dy, P.bzL); } }
  e_estandarte(R, 141, 76, 13, 26, t, { fase: 0.5, amp: 0.8 }); e_estandarte(R, 167, 76, 13, 26, t, { fase: 2.0, amp: 0.8 });
  for (const [x, k] of [[36, 0], [96, 1.3], [224, 2.6], [262, 3.9]]) e_banderola(R, x, Math.round(A.borde(x)), 18, t, k);
  e_brasero(R, 96, Math.round(A.muro(96)) + 1, t, 0.7); e_brasero(R, 224, Math.round(A.muro(224)) + 1, t, 0.7);
  // dos mozos pequeños que rastrillan la arena junto al muro
  for (const [x0, k] of [[86, 0], [214, 1]]) {
    const x = Math.round(x0 + Math.sin(t * 0.35 + k * 2) * 16), d = Math.cos(t * 0.35 + k * 2) > 0 ? 1 : -1, y = 141, p = Math.floor(t * 4 + k) % 2;
    R.rect(x - 1, y - 6, x + 1, y - 2, P.g1); R.rect(x - 1, y - 8, x, y - 7, P.gc); R.pset(x - 1, y - 1, P.n); R.pset(x + 1, y - 1 + p, P.n); R.pset(x - 1 + p, y, P.n);
    R.linea(x + d * 2, y - 4, x - d * 5, y, P.bzS); R.linea(x - d * 6, y - 1, x - d * 4, y + 1, P.ac);
    for (let i = 1; i < 5; i++) e_tinte(R, x - d * (5 + i * 3), y + 1, 0.2, P.arS2);
  }
  // remolinos de polvo que cruzan el ruedo
  for (let j = 0; j < 3; j++) { const f = (t * 0.06 + j * 0.33) % 1, cx = -20 + f * 360, cy = 160 + Math.sin(j * 2 + t * 0.5) * 8; for (let p = 0; p < 14; p++) { const a = t * 3 + p * 0.9, r = 2 + p * 0.5; e_tinte(R, cx + Math.cos(a) * r, cy - p * 0.7 + Math.sin(a) * r * 0.3, 0.35, P.arL); } }
  return { encuadre: 'arena', camara: 'general', suelo: 150, libre: [40, 280], palco: { x0: 132, x1: 188, pies: 64 }, puerta: { x0: 147, x1: 173, pies: 131 },
    sol: { x: 226, y: 22 }, muro: [106, 132] };
}
// la barandilla de hierro del primer término (delante de los actores del ruedo)
function e_barandilla(R, t, o) {
  const { rect, pset } = R, P = e_P;
  for (let x = 1; x < 320; x += 6) { rect(x, 164, x, 179, e_K); pset(x + 1, 166 + (x % 4), P.acL); rect(x + 1, 167, x + 1, 179, P.ac); }
  rect(0, 160, 319, 163, e_K); rect(0, 160, 319, 160, P.acL); rect(0, 161, 319, 162, P.ac); rect(0, 175, 319, 177, e_K); rect(0, 175, 319, 175, P.ac);
  for (const x of [10, 66, 122, 178, 234, 290]) {
    rect(x - 2, 159, x + 2, 179, e_K); rect(x - 1, 160, x, 179, P.ac); pset(x - 1, 161, P.acL);
    for (let j = 0; j < 4; j++) rect(x - j, 155 + j, x + j, 155 + j, j === 0 ? P.bzL : P.bz); pset(x - 3, 158, P.bzS); pset(x + 3, 158, P.bzS);
  }
}

function e_palco(R, t, o) {
  const P = e_P, alza = e_val(o.multitud, t);
  const topeGrada = (x) => (x < 80 ? 30 : x > 240 ? 46 : 999);
  const enCielo = (x, y) => (x < 80 || x > 240) ? y < topeGrada(x) : (y < 34 && !(y >= 16 + Math.abs(x - 160) * 18 / 84));
  const capa = e_capa(R, 'palco', (b) => {
    const { rect, pset, poligono, linea } = R;
    rect(0, 0, 319, 179, P.n);
    for (let y = 0; y < 48; y++) for (let x = 0; x < 320; x++) if (enCielo(x, y)) pset(x, y, e_CIELO);
    const px = (x, y, c) => { if (enCielo(x, y) && !(y < 16 && x >= 18 && x <= 172)) pset(x, y, c); };
    const info = e_ciudad(px, 0, 272, 48, 0.4, 31);
    const snap = b.slice();
    // las gradas a los dos lados
    for (const [x0, x1, y0] of [[0, 79, 30], [241, 319, 46]]) for (let y = y0; y < 124; y++) for (let x = x0; x <= x1; x++) {
      const v = (y - y0) % 9; let c = v < 2 ? P.grL : v < 3 ? P.g1 : v < 4 ? P.grS : (h(x >> 2, y, 34) < 0.1 ? P.n3 : P.gr);
      if (y === y0) c = P.pL; if (x === 79 || x === 241) c = e_K; if (x === 78 || x === 242) c = P.bS;
      pset(x, y, c);
    }
    // el dosel en punta, el friso, el interior con los tres sitiales y el triángulo, las columnas
    poligono([[74, 35], [160, 14], [246, 35]], e_K);
    poligono([[78, 34], [160, 17], [242, 34]], (x, y) => (x < 160 ? (h(x >> 1, y, 35) < 0.15 ? P.pM : P.pL) : (h(x >> 1, y, 35) < 0.15 ? P.n3 : P.pS)));
    linea(78, 34, 160, 17, P.bzL); linea(160, 17, 242, 34, P.bz);
    for (let i = 1; i < 12; i++) { for (const sx of [-1, 1]) { const x = 160 + sx * i * 7, y = Math.round(17 + i * 7 * 17 / 82); pset(x, y - 1, P.n); pset(x, y - 2, P.n); pset(x, y - 3, P.acL); } }
    { const T2 = e_TRI.map((f) => f.split('').map((c) => c + c).join('')); for (let j = 0; j < T2.length; j++) for (let i = 0; i < T2[j].length; i++) if (T2[j][i] === '#') { rect(142 + i, 21 + j * 2, 142 + i, 22 + j * 2, P.bzL); } }
    rect(76, 35, 244, 41, P.bz); rect(76, 35, 244, 35, P.bzL); rect(76, 41, 244, 41, e_K); for (let x = 78; x < 244; x += 4) rect(x, 37, x + 1, 39, P.bzS);
    rect(80, 42, 240, 80, P.n2); for (let x = 82; x < 240; x += 8) { rect(x, 42, x, 80, P.n); pset(x + 1, 44, P.n3); }
    for (let y = 42; y < 80; y++) for (let x = 80; x <= 240; x++) if (e_b4(x, y) < 0.25 - (y - 42) * 0.004) pset(x, y, P.n3);
    R.sprite(e_TRI, 156, 46, { '#': P.bz, '.': null });
    for (const cx of [124, 160, 196]) { e_sillaAlta(R, cx, 52, 60, 80, 7); }
    for (const [cx, w] of [[84, 4], [110, 3], [210, 3], [236, 4]]) { rect(cx - w, 42, cx + w, 80, P.pM); rect(cx - w, 42, cx - 1, 80, P.pL); rect(cx, 42, cx, 80, P.pA); rect(cx + w - 1, 42, cx + w, 80, P.pS); rect(cx - w - 1, 42, cx + w + 1, 44, P.bz); }
    // el antepecho (también en giediDelante), los canecillos, el muro de debajo, el muro del ruedo y la arena
    e_antepechoDibuja(R);
    for (let x = 80; x < 240; x += 8) { rect(x, 99, x + 4, 103, P.bS); rect(x, 99, x + 1, 103, P.pM); rect(x, 103, x + 4, 103, e_K); }
    e_losas(R, 80, 104, 240, 123, { ancho: 16, alto: 7, k: 36, desf: true });
    e_muroRuedo(R, 0, 319, () => 124, 144);
    e_puertaRastrillo(R, 32, 11, 126, 143);
    e_arenaSuelo(R, 145, (y) => 50 - (y - 145) * 0.8, 160, 166);
    const asientos = [];
    for (const [x0, x1, y0] of [[0, 77, 30], [243, 319, 46]]) for (let y = y0 + 8; y < 124; y += 9) for (let x = x0 + 4 + ((y / 9 | 0) % 2) * 4; x < x1 - 2; x += 8) {
      if (h(x, y, 37) < 0.1) continue;
      const k = asientos.length; asientos.push([x, y, [P.g1, P.g2, P.g3, P.g4, P.g5][Math.floor(h(k, 1, 38) * 5)], h(k, 2, 38) < 0.5 ? P.gc : P.g5, k]);
    }
    return { ...e_mascaras(b, snap, enCielo), info, asientos };
  });
  e_cieloVivo(R, t, capa.cielo, { y0: 0, y1: 48, sol: [252, 18, 6] });
  e_vistaViva(R, t, capa.vista, capa.info, [0, 272, 4, 26]);
  for (const [x, y, c, cab, k] of capa.asientos) e_espectador(R, x, y, c, cab, t, k, alza, 2);
  for (const [x, k] of [[142, 0], [178, 1]]) e_lampara(R, x, 52, 2, t, k + 5);
  e_estandarte(R, 96, 98, 16, 32, t, { fase: 0.2, amp: 1 }); e_estandarte(R, 150, 98, 20, 36, t, { fase: 1.1, amp: 1 }); e_estandarte(R, 208, 98, 16, 32, t, { fase: 2.3, amp: 1 });
  e_brasero(R, 66, 130, t, 0.8); e_brasero(R, 262, 130, t, 0.8);
  for (let j = 0; j < 2; j++) { const f = (t * 0.07 + j * 0.5) % 1, cx = -20 + f * 360, cy = 168 + Math.sin(j * 2 + t * 0.5) * 5; for (let p = 0; p < 14; p++) { const a = t * 3 + p * 0.9, r = 2 + p * 0.6; e_tinte(R, cx + Math.cos(a) * r, cy - p * 0.8 + Math.sin(a) * r * 0.3, 0.35, P.arL); } }
  return { encuadre: 'arena', camara: 'palco', suelo: 150, libre: [30, 290], palco: { x0: 120, x1: 196, pies: 86, antepecho: 80 }, sitiales: [124, 160, 196],
    puerta: { x0: 21, x1: 43, pies: 143 }, sol: { x: 252, y: 18 } };
}
// el antepecho del palco: albardilla clara, frente de basalto con el triángulo grande de bronce y tachuelas
function e_antepechoDibuja(R) {
  const { rect, pset } = R, P = e_P;
  e_losas(R, 78, 80, 242, 98, { ancho: 18, alto: 9, k: 39 });
  rect(76, 80, 244, 83, P.pL); rect(76, 80, 244, 80, P.pA); rect(76, 83, 244, 83, P.bS); rect(76, 98, 244, 98, e_K);
  const T2 = e_TRI.map((f) => f.split('').map((c) => c + c).join(''));
  rect(140, 84, 180, 97, P.n2); rect(140, 84, 180, 84, P.bzS);
  for (let j = 0; j < T2.length; j++) for (let i = 0; i < T2[j].length; i++) if (T2[j][i] === '#') rect(142 + i, 84 + Math.round(j * 1.8) + 1, 142 + i, 84 + Math.round(j * 1.8) + 2, P.bzL);
  for (let x = 84; x < 240; x += 10) if (x < 136 || x > 184) { pset(x, 90, P.bzL); pset(x, 91, P.bzS); }
}

function e_antepecho(R, t, o) { e_capaEncima(R, 'palco-antepecho', 76, 80, 244, 98, () => e_antepechoDibuja(R)); }

// la paleta del campo: cielo de atardecer de tormenta, roca, arena, polvo, lona, oro y rojo del emperador, fuego, noche
const f_ram = (...cs) => cs.map(hex);

const f_P = {
  cielo: f_ram('#2a1c34', '#3e2440', '#58304a', '#78404e', '#9a5250', '#bc6a4c', '#d88a50', '#eaae66', '#f4cc88'),
  roca: f_ram('#1c1222', '#2c1a2a', '#422632', '#5c3438', '#7a463e', '#9a5e48', '#ba7a56', '#d69a6c'),
  arena: f_ram('#4a2228', '#6e3428', '#94502c', '#b86e36', '#d48e48', '#e8b064', '#f6d08c'),
  polvo: f_ram('#3a2420', '#563424', '#764a30', '#96643e', '#b4804e', '#cc9e66', '#e0bc86'),
  lona: f_ram('#34303a', '#4e4a56', '#6e6a76', '#928e98', '#b6b2ba', '#d8d4da'),
  oro: f_ram('#5a3e14', '#94701e', '#c8a038', '#f0d470'),
  rojo: f_ram('#2e1014', '#4c1a1e', '#6e2828', '#94403a'),
  fuego: f_ram('#7a2410', '#c8501a', '#f09430', '#fcd870', '#fff6d0'),
  sol: f_ram('#f4c070', '#f8dc9c', '#fff2d4'),
  madera: f_ram('#2a1810', '#4a2c1a', '#6e4428', '#946038'), maderaN: f_ram('#0c0810', '#1a1218', '#2c1e20', '#4a3024'),
  cuerda: hex('#c8a678'), cuerdaN: hex('#6a4a3a'), mimbre: f_ram('#4a3018', '#7a5228', '#a8783a', '#d0a058'),
  noche: f_ram('#06071a', '#0a0d26', '#121634', '#1a1c44', '#262650', '#342e5a', '#45365e', '#583e62'),
  rocaN: f_ram('#07050c', '#0e0a16', '#181220', '#241a2c', '#342638', '#4a3444'),
  arenaN: f_ram('#18122a', '#261c36', '#3a283e', '#523646', '#6e4a4c', '#8c6250', '#b0804e'),
  lonaN: f_ram('#0c0a14', '#16121e', '#221c2a', '#302838', '#40364a'),
  estrella: f_ram('#6a6aa0', '#c0c8f0', '#ffffff'), luna: f_ram('#4a4a68', '#7c7c98', '#b0b0c4', '#dcdce4', '#f8f6ec'),
  velo: f_ram('#2a2654', '#3a3064', '#52406e'), siluetaN: hex('#0a0810'), k: hex('#140c12'),
};

const f_B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

// el umbral de la trama 4×4 en (x, y)
const f_b = (x, y) => (f_B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16;

// un tono de una rampa con trama entre escalones
const f_tono = (rampa, v, x, y) => { let l = Math.floor(v); if (v - l > f_b(x, y)) l++; return rampa[l < 0 ? 0 : l >= rampa.length ? rampa.length - 1 : l]; };

// la mezcla de dos colores (u de 0 a 1)
const f_mez = (a, b, u) => { u = u < 0 ? 0 : u > 1 ? 1 : u; const r = (a & 255) + ((b & 255) - (a & 255)) * u, g = ((a >> 8) & 255) + (((b >> 8) & 255) - ((a >> 8) & 255)) * u, bl = ((a >> 16) & 255) + (((b >> 16) & 255) - ((a >> 16) & 255)) * u; return (0xff000000 | (Math.round(bl) << 16) | (Math.round(g) << 8) | Math.round(r)) >>> 0; };

const f_lim = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

const f_sm = (a, b, v) => { const p = f_lim((v - a) / (b - a)); return p * p * (3 - 2 * p); };

// ¿(x, y) está en una zona tranquila (la barra del año o la esquina de Atom)?
const f_tranq = (x, y) => (y < 21 && x < 176) || (x > 274 && y < 48);

// el frente de la tormenta (x) según o.tormenta, con su vaivén
const f_frente = (o, t) => -30 + 220 * f_lim(o.tormenta ?? 0.35) + 4 * Math.sin(t * 0.35);

// los búferes fijos de cada encuadre, por lienzo: se pintan una vez y se copian en cada fotograma
const f_CACHE = new WeakMap();

function f_fijo(R, clave, dibuja) {
  let m = f_CACHE.get(R); if (!m) f_CACHE.set(R, (m = {}));
  if (!m[clave]) { const b = R.nuevo(), prev = R.usar(b), extra = {}; dibuja(extra); R.usar(prev); m[clave] = { b, extra }; }
  R.copiar(m[clave].b); return m[clave].extra;
}

// las crestas de la Muralla (la de delante, la lejana) y su pie, en la columna x; s escala y desplaza para otras cámaras
const f_crestaM = (R, x) => 52 + 8 * Math.sin(x * 0.027 + 0.5) + 6 * Math.sin(x * 0.071 + 2) + 12 * (R.vnoise(x * 0.06, 1.7) - 0.5) + 5 * (R.vnoise(x * 0.31, 4.2) - 0.5) + 16 * f_sm(232, 300, x) + 4 * f_sm(40, 0, x);

const f_crestaL = (R, x) => 42 + 9 * Math.sin(x * 0.018 + 2.4) + 8 * (R.vnoise(x * 0.035, 8.1) - 0.5) + 3 * (R.vnoise(x * 0.2, 6) - 0.5) + 22 * f_sm(222, 292, x);

const f_pieM = (x) => 104 + 3 * Math.sin(x * 0.045) + 2 * Math.sin(x * 0.13);

// el cielo de atardecer de tormenta, tramado, con franjas de polvo y el resplandor del sol (de y 0 a y1)
function f_cielo(R, y1, sol, P) {
  for (let y = 0; y <= y1; y++) for (let x = 0; x < 320; x++) {
    const q = f_tranq(x, y) ? 0.35 : 1;
    let v = (y / y1) ** 1.1 * 7.4 + ((R.vnoise(x * 0.012, y * 0.21) - 0.5) * 1.8 + (R.vnoise(x * 0.05 + 7, y * 0.09) - 0.5) * 0.7) * q;
    const ds = Math.hypot(x - sol[0], (y - sol[1]) * 1.6); v += 2.4 * Math.max(0, 1 - ds / 120) + 1.2 * Math.max(0, 1 - ds / 34);
    v -= 1.1 * f_sm(200, 0, x) * (1 - y / y1);   // la izquierda, del lado de la tormenta, más oscura
    R.pset(x, y, f_tono(P.cielo, Math.max(0, Math.min(8, v)), x, y));
  }
  // el sol velado: disco de tres tonos con bandas de polvo delante
  const [sx, sy, sr] = sol;
  for (let j = -sr; j <= sr; j++) for (let i = -sr; i <= sr; i++) { const d = Math.hypot(i, j); if (d > sr) continue; const x = sx + i, y = sy + j;
    const banda = R.vnoise(x * 0.06, y * 0.45 + 3) > 0.58; R.pset(x, y, banda ? f_tono(P.cielo, 7.6, x, y) : f_tono(P.sol, 2.4 - d / sr * 1.6, x, y)); }
}

// una nube de polvo de tres tonos (sombra abajo, media, luz arriba a la derecha) que solo pinta por encima de techo[x]
function f_nube(R, cx, cy, w, alto, tonos, techo, k) {
  for (let i = -w; i <= w; i++) { const x = Math.round(cx + i); if (x < 0 || x > 319) continue; const u = i / w;
    const top = cy - alto * Math.sqrt(Math.max(0, 1 - u * u)) * (0.55 + 0.45 * R.vnoise(i * 0.18 + k, k)), bot = cy + alto * 0.25 * (1 - u * u);
    for (let y = Math.round(top); y <= bot; y++) { if (y < 0 || y >= techo[x] || f_tranq(x, y)) continue;
      const fy = (y - top) / Math.max(1, bot - top), borde = Math.abs(u) > 0.82 || y - top < 1;
      if (borde && f_b(x, y) > 0.55) continue;
      const v = 2 - fy * 1.6 + u * 0.7 + (R.vnoise(x * 0.2 + k, y * 0.3) - 0.5) * 0.8;
      R.pset(x, y, f_tono(tonos, v, x, y)); } }
}

// las nubes de polvo del cielo, a tres velocidades (lejanas despacio, cercanas deprisa), que pasan por detrás de techo
function f_nubes(R, t, techo, y0, y1, P, noche) {
  const capas = [[0.9, 5, 9, 3], [2.2, 4, 7, 4], [4.5, 3, 5, 6]];
  capas.forEach(([vel, n, alto, a], c) => {
    const tonos = noche ? [P.velo[0], P.velo[c > 0 ? 1 : 0], P.velo[c > 1 ? 2 : 1]] : [P.cielo[2 + c], P.cielo[4 + c], P.cielo[6 + Math.min(2, c)]];
    for (let k = 0; k < n; k++) { const w = 16 + h(k, c, 50) * 20, cx = ((h(k, c, 51) * 420 + t * vel) % 420) - 50, cy = y0 + (y1 - y0) * ((k + h(k, c, 52) * 0.8) / n) * (0.4 + c * 0.3);
      f_nube(R, cx, cy, w, alto + a * h(k, c, 53), tonos, techo, k * 7 + c); } });
}

// pájaros que planean en círculo (una «v» que bate de vez en cuando)
function f_pajaros(R, t, cx, cy, n, col) {
  for (let k = 0; k < n; k++) { const a = t * (0.35 + k * 0.07) + k * 2.1, x = Math.round(cx + Math.cos(a) * (18 + k * 7)), y = Math.round(cy + Math.sin(a) * (5 + k * 2));
    if (f_tranq(x, y)) continue; const bate = Math.sin(t * 7 + k * 3) > 0.4 ? 1 : 0;
    R.pset(x, y, col); R.pset(x - 1, y - 1 + bate, col); R.pset(x + 1, y - 1 + bate, col); R.pset(x - 2, y - bate, col); R.pset(x + 2, y - bate, col); }
}

// una peña con su sombra a la izquierda (el sol viene de la derecha): (cx, base) = centro de abajo
function f_pena(R, cx, base, w, hh, k, rp, ar) {
  const m = w / 2;
  for (let i = -m - hh; i < -m + 2; i++) for (let j = 0; j < 3; j++) if ((i + j + k) % 2 === 0 || i > -m - hh * 0.5) R.pset(Math.round(cx + i), base - j, ar[1]);
  for (let i = -m; i <= m; i++) { const u = i / m, x = Math.round(cx + i), a = Math.max(1, Math.round(hh * (1 - Math.abs(u) ** 2.2) * (0.7 + 0.3 * h(Math.floor((i + m) / 3), k, 1))));
    for (let j = 0; j < a; j++) { const y = base - j; let v = 2.4 + u * 1.6 + (h(x, y, k) - 0.5) * 0.7 - (1 - j / a) * 0.4;
      if ((y + Math.floor(x * 0.3)) % 4 === 0) v -= 0.8; if (j === a - 1) v += 1.2;
      R.pset(x, y, f_tono(rp, v, x, y)); } }
}

// una tienda de lona de cumbrera vista de tres cuartos: el tejado a dos aguas (la cara de la izquierda en sombra), las
// paredes con costuras, el ribete de oro en los aleros, los bajos rojo oscuro, la puerta (con luz si luz), su sombra a
// la izquierda y los vientos a sus estacas. Devuelve la puerta [x, y] y la punta de la cumbrera [x, y]
function f_tienda(R, cx, base, w, alto, k, luz, P, noche) {
  const L = noche ? P.lonaN : P.lona, m = Math.round(w / 2), alero = base - Math.round(alto * 0.42), pico = base - alto, ar = noche ? P.arenaN : P.arena;
  for (let i = -m - Math.round(alto * 0.8); i < -m; i++) for (let j = 0; j < 2; j++) if ((i + j) & 1) R.pset(cx + i, base - j, ar[1]);   // la sombra
  // las paredes
  for (let i = -m; i <= m; i++) for (let y = alero; y <= base; y++) { const x = cx + i; let v = 2.6 + (i / m) * 1.1 + (h(x, y, k) - 0.5) * 0.4;
    if ((i + m) % 3 === 0) v -= 0.6; if (y >= base - 1) v = -1;
    R.pset(x, y, v < 0 ? (noche ? P.rojo[0] : P.rojo[y === base ? 1 : 2]) : f_tono(L, noche ? v - 1.2 : v, x, y)); }
  // el tejado
  for (let y = pico; y < alero; y++) { const f = (y - pico) / (alero - pico), hw = Math.round(f * (m + 1));
    for (let i = -hw; i <= hw; i++) { const x = cx + i; let v = i < 0 ? 1.6 + f * 0.6 : 3.6 - f * 0.5; if (i === 0) v = 4.3; if (((y - pico) % 3) === 0 && i !== 0) v -= 0.4;
      R.pset(x, y, f_tono(L, noche ? v - 1.6 : v, x, y)); } }
  for (let i = -m - 1; i <= m + 1; i++) R.pset(cx + i, alero, noche ? P.oro[0] : P.oro[(i & 1) ? 2 : 1]);   // el ribete del alero
  R.pset(cx, pico - 1, P.oro[noche ? 1 : 3]);
  // la puerta
  const pw = Math.max(1, Math.round(w * 0.12)), ph = Math.round(alto * 0.38);
  for (let y = base - ph; y < base - 1; y++) for (let i = -pw; i <= pw; i++) R.pset(cx + i, y, luz ? f_tono(P.fuego, 1.6 + (y - base + ph) / ph * 1.2, cx + i, y) : (noche ? P.lonaN[0] : L[0]));
  return { puerta: [cx, base - 2], pico: [cx, pico - 1] };
}

// una estaca clavada con su cabeza a la luz
function f_estaca(R, x, base, alto, rp) {
  for (let j = 0; j < alto; j++) { const y = base - j, ix = Math.round(j * 0.12); R.pset(x + ix, y, rp[1]); R.pset(x + ix + 1, y, rp[2]); R.pset(x + ix - 1, y, rp[0]); }
  R.pset(x + Math.round(alto * 0.12), base - alto, rp[3]); R.pset(x + Math.round(alto * 0.12) + 1, base - alto, rp[3]);
}

// una cuerda entre dos puntos, con su comba y un temblor del viento
function f_cuerda(R, x0, y0, x1, y1, comba, t, col) {
  const n = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0)));
  for (let i = 0; i <= n; i++) { const u = i / n, y = y0 + (y1 - y0) * u + comba * Math.sin(Math.PI * u) * (1 + 0.15 * Math.sin(t * 5 + x0)); R.pset(Math.round(x0 + (x1 - x0) * u), Math.round(y), col); }
}

// una banderola o estandarte que ondea: tela de w × alto colgada del mástil en (x, y), hacia dir; con el león si leon
function f_bandera(R, t, x, y, w, alto, dir, tonos, k, leon, oro) {
  for (let i = 0; i < w; i++) { const u = i / w, ond = Math.sin(t * 6 + i * 0.55 + k) * (0.6 + u * 1.6), cae = u * u * 1.5;
    for (let j = 0; j < alto - Math.round(u * (leon ? 0 : alto * 0.5)); j++) { const xx = x + dir * (i + 1), yy = Math.round(y + j + ond + cae);
      const v = 1.4 + Math.cos(t * 6 + i * 0.55 + k) * 0.7 + (j === 0 ? 0.6 : 0); R.pset(xx, yy, f_tono(tonos, v, xx, yy)); } }
  if (leon) { const ox = x + dir * Math.round(w / 2 + 1), oy = y + Math.round(alto / 2);
    for (let j = 0; j < f_LEON.length; j++) for (let i = 0; i < f_LEON[j].length; i++) { const c = f_LEON[j][i]; if (c === '.') continue;
      const ii = i - 4, xx = ox + dir * ii, yy = Math.round(oy - 4 + j + Math.sin(t * 6 + (Math.abs(ii) + w / 2) * 0.55 + k) * 1.2);
      R.pset(xx, yy, c === '#' ? oro[3] : oro[1]); } }
}

// el león del emperador (la cabeza con su melena, de frente): # oro claro, o oro oscuro
const f_LEON = ['..#####..', '.##ooo##.', '##o#o#o##', '#oooooo##', '##oo#oo##', '.##ooo##.', '..##o##..', '...###...'];

// una mata seca del desierto: tallos que salen en abanico y se mecen, con su sombra a la izquierda
function f_mata(R, t, x, y, a, k) {
  for (let i = -a - 3; i < 0; i++) if ((i + y) & 1) R.pset(x + i, y + 1, f_P.arena[2]);
  for (let s = 0; s < 7; s++) { const ang = (s / 6 - 0.5) * 2.2, m = Math.sin(t * 2.2 + k + s * 0.4) * 0.12, l = a * (0.6 + 0.4 * h(s, k, 3));
    for (let j = 0; j <= l; j++) { const f = j / l, px = Math.round(x + Math.sin(ang + m * f) * j * 0.9), py = Math.round(y - Math.cos(ang) * j);
      R.pset(px, py, f > 0.7 ? f_P.mimbre[3] : s % 2 ? f_P.mimbre[1] : f_P.mimbre[2]); } }
}

// fuego de brasero o antorcha: llamas que tiemblan, de 3 a 5 px de ancho, con su núcleo claro
function f_llama(R, t, x, y, ancho, alto, k) {
  const f = Math.floor(t * 12);
  for (let i = -ancho; i <= ancho; i++) { const a = Math.round(alto * (1 - Math.abs(i) / (ancho + 1)) * (0.65 + 0.35 * h(f, i, k)));
    for (let j = 0; j < a; j++) { const v = 4 - (j / a) * 3.2 - Math.abs(i) / (ancho + 1) * 1.4; R.pset(x + i + (j > a * 0.6 ? Math.round(Math.sin(t * 9 + k) * 0.8) : 0), y - j, f_tono(f_P.fuego, v, x + i, y - j)); } }
}

// humo que sube de (x, y) y se tuerce con el viento
function f_humo(R, t, x, y, n, k, col, viento = 0.5) {
  for (let q = 0; q < n; q++) { const e = (t * 0.35 + q / n + h(q, k, 1) * 0.3) % 1, px = x + e * 22 * viento + Math.sin(e * 6 + t + q) * 1.5 * (1 + e * 2), py = y - e * 26;
    const r = e < 0.3 ? 0 : 1; for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (f_b(Math.round(px + i), Math.round(py + j)) < 0.6 - e * 0.4) { const xx = Math.round(px + i), yy = Math.round(py + j); if (!f_tranq(xx, yy)) R.pset(xx, yy, col); } }
}

// chispas que suben de una llama
function f_chispas(R, t, x, y, n, k) {
  for (let q = 0; q < n; q++) { const e = (t * 0.6 + h(q, k, 2)) % 1, px = Math.round(x + Math.sin(e * 7 + q) * 3 + e * 6), py = Math.round(y - e * 30);
    if (e < 0.85 && !f_tranq(px, py)) R.pset(px, py, f_P.fuego[e < 0.4 ? 3 : 2]); }
}

// rachas de arena que corren por el suelo hacia la derecha
function f_rachas(R, t, x0, x1, y0, y1, n, col, k, fuerza = 1) {
  for (let q = 0; q < n; q++) { const L = 5 + h(q, k, 3) * 10, x = x0 + ((h(q, k, 4) * (x1 - x0 + 60) + t * (50 + h(q, k, 5) * 50) * fuerza) % (x1 - x0 + 60)) - 30, y = y0 + h(q, k, 6) * (y1 - y0);
    for (let i = 0; i < L; i++) { const xx = Math.round(x + i), yy = Math.round(y + Math.sin((x + i) * 0.2 + q) * 0.8); if (xx >= x0 && xx <= x1 && (i > 1 || f_b(xx, yy) < 0.5)) R.pset(xx, yy, col); } }
}

// la tormenta de arena en tres capas, tramada: la pared alta del fondo (A), los rollos bajos y oscuros del medio que
// ruedan (B) y, delante, las rachas y el velo que corren por el llano por delante del frente (C). fr = x del frente;
// mask (opcional, un byte por píxel): A y B solo pintan donde vale 1 (lo que queda detrás de las tiendas)
function f_tormenta(R, t, fr, techoAlto, P, capas = 'ABC', mask = null) {
  const T = P.polvo;
  if (capas.includes('A')) {
    // la pared alta: cúpulas que bullen (cada una un círculo; la cima de cada columna, la más alta de las que la cubren)
    const cup = [];
    for (let k = 0; k < 11; k++) cup.push([fr - 6 - k * 21 + 4 * Math.sin(t * 0.25 + k * 1.3), 68 - 16 * f_lim(k / 3) + 14 * h(k, 1, 80) + 2 * Math.sin(t * 0.4 + k), 15 + 13 * h(k, 2, 80)]);
    const y0 = cup[0][1];
    for (let x = 0; x < Math.min(320, fr + 40); x++) {
      let top = 999, ci = -1;
      for (let k = 0; k < cup.length; k++) { const dx = x - cup[k][0], r = cup[k][2]; if (dx * dx < r * r) { const yy = cup[k][1] - Math.sqrt(r * r - dx * dx); if (yy < top) { top = yy; ci = k; } } }
      if (ci < 0) continue;
      top = Math.max(techoAlto, top); const [cx, cy, r] = cup[ci];
      for (let y = Math.ceil(top); y < 180; y++) {
        if (mask && !mask[y * 320 + x]) continue;
        const e = fr + 10 * (R.vnoise(y * 0.05 + t * 0.18, 1) - 0.5) * 2 + 7 * Math.sin(y * 0.07 + t * 0.4);
        if ((y > y0 && x > e) || f_tranq(x, y)) continue;
        const d = f_lim(y > y0 ? (e - x) / 22 : 1) * f_lim((y - top) / 3 + 0.35);
        if (d < f_b(x, y) * 0.95) continue;
        const rueda = R.vnoise(x * 0.05 - t * 0.25, y * 0.06 + t * 0.05);
        let v;
        if (y < cy + r * 0.3) { const nx = (x - cx) / r, ny = (y - cy) / r; v = 2.9 + (nx * 0.8 - ny * 1.1) * 1.9 + (rueda - 0.5) * 1.5; if (Math.hypot(nx, ny) > 0.84 && nx < 0.3) v -= 1; }
        else v = 2.5 - (y - cy) / 110 * 1.4 + (rueda - 0.5) * 2.6 + (R.vnoise(x * 0.12 - t * 0.4, y * 0.12) > 0.66 ? 1 : 0);
        if (y > y0 && x > e - 6) v += 0.7;
        R.pset(x, y, f_tono(T, v, x, y));
      }
    }
  }
  if (capas.includes('B')) for (let y = 70; y < 180; y++) {
    const lomo = 10 * Math.abs(Math.sin(y * 0.11 + t * 0.9)) + 6 * R.vnoise(y * 0.08 - t * 0.3, 5), e = fr + 22 + lomo;
    for (let x = 0; x < Math.min(320, e + 1); x++) { if (mask && !mask[y * 320 + x]) continue; const d = f_lim((e - x) / 18) * f_lim((y - 70) / 14) * f_lim((178 - y) / 18);
      if (d < f_b(x, y)) continue;
      const rueda = R.vnoise(x * 0.07 - t * 0.9, y * 0.09 - t * 0.2), filo = x > e - 4 ? 1 : 0;
      R.pset(x, y, f_tono(T, 1.6 + rueda * 2 + filo * 1.2 - (y - 70) / 110 * 0.6, x, y)); } }
  if (capas.includes('C')) {
    // el velo bajo que se adelanta por el llano y las rachas
    for (let y = 120; y < 180; y++) for (let x = Math.max(0, Math.round(fr)); x < Math.min(320, fr + 70); x++) { const d = (1 - (x - fr) / 70) * 0.5 * R.vnoise(x * 0.05 - t * 1.4, y * 0.15);
      if (d > f_b(x, y)) R.pset(x, y, T[5]); }
    f_rachas(R, t, 0, Math.min(319, Math.round(fr + 110)), 112, 178, 22, T[6], 11, 1.6);
    f_rachas(R, t, 0, Math.min(319, Math.round(fr + 60)), 60, 150, 12, T[4], 12, 2.2);
  }
}

// una ola de arena de gusano: el lomo de arena (largo L, alto a) que avanza hacia dir, con su sombra, la proa que
// rompe en espuma de arena, el lomo anillado que asoma, el surco detrás y n jinetes en silueta (8 px) con el garfio
// clavado y la capa al viento. Devuelve la proa y los pies de los jinetes
function f_ola(R, t, x, y, L, a, dir, n, k, P) {
  const A = P.arena, perfil = (u) => (u <= 0 || u >= 1 ? 0 : u > 0.84 ? Math.sqrt(Math.max(0, 1 - ((u - 0.84) / 0.16) ** 2)) : Math.sin(Math.min(1, u / 0.84) * Math.PI / 2) ** 0.6);
  // la sombra a su pie (el sol viene de la derecha) y el surco que deja detrás
  for (let i = -L / 2 - 8; i <= L / 2; i++) for (let j = 0; j < 3; j++) { const xx = Math.round(x + i - 3); if (f_b(xx, y + j) < 0.6 - j * 0.15) R.pset(xx, y + j, A[1]); }
  for (let i = 0; i < L * 1.3; i++) { const xx = Math.round(x - dir * (L * 0.5 + i)), w = i < 14 ? 2 : 1, f = 1 - i / (L * 1.3);
    for (let j = -w; j <= w; j++) if (f_b(xx, y + j) < 0.85 * f) R.pset(xx, y + j, j < 0 ? A[1] : j === w ? A[6] : A[2]); }
  // el lomo
  for (let i = -L / 2; i <= L / 2; i++) { const u = (i * dir + L / 2) / L, xx = Math.round(x + i), alt = Math.round(a * perfil(u) * (0.94 + 0.06 * Math.sin(i * 0.5 + t * 3)));
    for (let j = 0; j <= alt; j++) { const yy = y - j, f = j / Math.max(1, alt); let v = 1.6 + f * 3 + (i > 0 ? 0.5 : -0.3) + (h(xx, yy, k) - 0.5) * 0.5;
      if (((xx + Math.round(t * 18 * dir) + j * 2) % 7) === 0 && f > 0.2 && f < 0.9) v -= 0.8;   // arena que corre por el lomo
      if (j >= alt - 1) v = j === alt ? 6 : 5;
      R.pset(xx, yy, f_tono(A, v, xx, yy)); }
    // el lomo anillado que asoma, oscuro, entre la cola y el centro
    if (u > 0.18 && u < 0.72 && alt > 3) { const an = ((xx * dir + Math.round(t * 10)) % 5 + 5) % 5; R.pset(xx, y - alt, an === 0 ? P.roca[1] : P.roca[an < 3 ? 3 : 4]); R.pset(xx, y - alt + 1, an === 0 ? P.roca[2] : P.roca[3]); if (an === 2) R.pset(xx, y - alt - 1, P.roca[5]); }
  }
  // la espuma de arena de la proa: un abanico que salta y cae
  const px = Math.round(x + dir * L / 2);
  for (let q = 0; q < 40; q++) { const e = (t * 1.4 + h(q, k, 7)) % 1, sx = Math.round(px + dir * (e * (8 + 12 * h(q, k, 8)) - 3)), sy = Math.round(y - a * 0.5 - Math.sin(e * Math.PI) * (4 + a * 0.6 * h(q, k, 9)) + e * a * 0.4);
    if (e < 0.92) R.pset(sx, sy, A[e < 0.45 ? 6 : 5]); }
  for (let j = 0; j < 4; j++) for (let i = -2; i < 9; i++) if (f_b(px + dir * i, y - j) < 0.7 - i * 0.07 - j * 0.1) R.pset(Math.round(px + dir * i), y - j, A[j ? 6 : 5]);
  // los jinetes
  const jin = [];
  for (let r = 0; r < n; r++) { const u = 0.5 + r * 0.13, jx = Math.round(x + dir * (u - 0.5) * L), yb = Math.round(y - a * perfil(u)) - 1, c = P.k, cap = P.rojo[1], filo = P.fuego[1];
    const paso = Math.sin(t * 5 + r) > 0 ? 1 : 0;
    R.pset(jx - 1, yb, c); R.pset(jx + 1, yb - paso, c); R.pset(jx - 1, yb - 1, c); R.pset(jx + 1, yb - 1, c);     // las piernas abiertas
    for (let j = 2; j < 7; j++) { R.pset(jx, yb - j, c); R.pset(jx - dir, yb - j, c); } R.pset(jx + dir, yb - 3, c);
    R.pset(jx, yb - 7, c); R.pset(jx - dir, yb - 7, c); R.pset(jx, yb - 8, c); R.pset(jx + dir, yb - 6, filo); R.pset(jx + dir, yb - 7, filo);   // la cabeza con su filo de luz
    const ond = Math.sin(t * 9 + r * 2) > 0 ? 1 : 0;                                                                    // la capa al viento
    for (let i = 2; i < 6; i++) R.pset(jx - dir * i, yb - 6 + Math.round(i * 0.5) + (i > 3 ? ond : 0), cap);
    R.pset(jx - dir * 3, yb - 4 + ond, cap);
    R.linea(jx + dir, yb - 5, jx + dir * 5, yb + 2, P.madera[2]); R.pset(jx + dir, yb - 6, P.madera[3]);                  // el garfio clavado
    jin.push([jx, yb]); }
  return { proa: [px, y], jinetes: jin };
}

// la Muralla, el campamento y el llano de la cámara general (fijo)
function f_murallaFijo(R, P, ex) {
  const sol = [236, 40, 9];
  ex.techo = new Array(320); ex.cresta = new Array(320);
  for (let x = 0; x < 320; x++) { ex.cresta[x] = f_crestaM(R, x); ex.techo[x] = Math.round(Math.min(ex.cresta[x], f_crestaL(R, x))); }
  f_cielo(R, 112, sol, P);
  // el cielo solo, para lo que se ve por el boquete
  ex.cielo = new Uint32Array(R.buf);
  const cieloEn = (y) => P.cielo[Math.min(8, Math.round((y / 112) * 7.4))];
  // la cresta lejana, pálida
  for (let x = 0; x < 320; x++) { const cl = Math.round(f_crestaL(R, x)), cm = Math.round(ex.cresta[x]);
    for (let y = cl; y < cm; y++) { const v = 3 + (R.vnoise(x * 0.09, y * 0.03 + 2) - R.vnoise(x * 0.09 - 0.12, y * 0.03 + 2)) * 18 + (y === cl ? 1.4 : 0);
      R.pset(x, y, f_mez(f_tono(P.roca, v, x, y), cieloEn(y), 0.55)); } }
  // el muro de delante: contrafuertes a la luz de la derecha, estratos, cornisas, grietas y barrancos
  for (let x = 0; x < 320; x++) { const cr = Math.round(ex.cresta[x]), pie = f_pieM(x);
    for (let y = cr; y < pie + 4; y++) { const u = (y - cr) / (pie - cr);
      const n1 = R.vnoise(x * 0.075, y * 0.018), n2 = R.vnoise((x + 1.4) * 0.075, y * 0.018), m1 = R.vnoise(x * 0.024, 3 + y * 0.006), m2 = R.vnoise((x + 2) * 0.024, 3 + y * 0.006);
      let v = 3.3 + (n2 - n1) * 22 + (m2 - m1) * 34 + (h(x, y, 2) - 0.5) * 0.5;
      const s = y + x * 0.18 + 4 * R.vnoise(x * 0.05, y * 0.05), fs = ((Math.floor(s) % 7) + 7) % 7;
      if (fs === 0) v -= 0.9; else if (fs === 1) v += 0.45;                                    // estratos y cornisas
      if (h(Math.floor(x / 2), Math.floor(y / 9), 4) < 0.06) v -= 1.3;                          // grietas
      if (R.vnoise(x * 0.21, 7) > 0.74 && u > 0.15) v -= 1;                                    // barrancos
      if (y - cr < 2) v = Math.max(v, (n2 - n1 + m2 - m1) > 0 ? 6 : 4.6);                       // el filo de la cresta
      v -= u * 0.6;
      let c = f_tono(P.roca, v, x, y);
      if (u > 0.78) c = f_mez(c, P.polvo[3], (u - 0.78) * 1.6 * (0.6 + 0.4 * f_b(x, y)));         // la calima del pie
      R.pset(x, y, f_mez(c, cieloEn(y), 0.14)); } }
  // los canchales al pie
  for (let x = 0; x < 320; x++) { const g = R.vnoise(x * 0.045, 11); if (g < 0.45) continue; const pie = f_pieM(x), top = pie - Math.round((g - 0.45) * 30);
    for (let y = top; y < pie + 5; y++) { const v = 4 + (y - top) / 12 + (h(x, y, 12) - 0.5) * 1.4; if (h(x, y, 13) < 0.08) { R.pset(x, y, P.roca[2]); R.pset(x + 1, y - 1, P.roca[5]); } else R.pset(x, y, f_tono(P.roca, v, x, y)); } }
  // el llano: dunas bajas a la luz de la derecha, rizaduras, rodadas de viento; la loma de delante (los pies en 160)
  const lomaY = (x) => 146 + 4 * Math.sin(x * 0.02 + 1) + 3 * Math.sin(x * 0.051);
  for (let x = 0; x < 320; x++) { const pie = Math.round(f_pieM(x)) + 3, ly = Math.round(lomaY(x));
    for (let y = pie; y < 180; y++) { let v;
      if (y < ly) { const f = (y - pie) / (ly - pie), q = y * 0.15 + 2.2 * Math.sin(x * 0.021 + y * 0.03) + 3 * R.vnoise(x * 0.015, y * 0.05), p = q - Math.floor(q); v = 2.2 + f * 1.4 + (p < 0.75 ? p / 0.75 * 1.2 - 0.2 : -0.8 + (1 - p) * 2.4);
        if (((y * 3 + Math.floor(x * 0.25 + 3 * Math.sin(x * 0.05 + y * 0.1))) % 7) === 0) v -= 0.6;
        v = v * (0.75 + 0.25 * f) + 0.5;
      } else { const d = y - ly; v = d === 0 ? 5.6 : d === 1 ? 5 : 4.1 + (R.vnoise(x * 0.04, y * 0.1) - 0.5) * 0.8;
        if (d > 2 && ((d + Math.round(2 * Math.sin(x * 0.13) + x * 0.08)) % 5) === 0) v -= 0.9;   // rizaduras de la loma
      }
      R.pset(x, y, f_tono(P.arena, v + (h(x, y, 21) - 0.5) * 0.4, x, y)); } }
  // pisadas en la loma y peñas por el llano
  for (let k = 0; k < 16; k++) { const x = Math.round(30 + k * 17 + h(k, 1, 22) * 6), y = Math.round(lomaY(x) + 8 + (k % 2) * 3 + h(k, 2, 22) * 8); R.pset(x, y, P.arena[2]); R.pset(x + 1, y, P.arena[3]); R.pset(x, y - 1, P.arena[6]); }
  f_pena(R, 66, 128, 18, 7, 1, P.roca, P.arena); f_pena(R, 136, 122, 10, 4, 2, P.roca, P.arena); f_pena(R, 30, 142, 24, 9, 3, P.roca, P.arena); f_pena(R, 292, 146, 22, 8, 4, P.roca, P.arena);
  // el campamento: tres filas de tiendas que crecen hacia nosotros y el pabellón del emperador
  ex.puertas = []; ex.picos = []; ex.braseros = [];
  const fila = (y, x0, x1, paso, w, a, kk) => { for (let x = x0, i = 0; x <= x1; x += paso, i++) { if (Math.abs(x - 224) < 22 && y > 118) continue; const r = f_tienda(R, x + Math.round((h(i, kk, 30) - 0.5) * 4), y, w, a, kk + i, h(i, kk, 31) < 0.55, P, false); if (h(i, kk, 31) < 0.55) ex.puertas.push([...r.puerta, w > 12 ? 1 : 0]); if (h(i, kk, 32) < 0.6) ex.picos.push(r.pico); } };
  fila(111, 160, 290, 11, 9, 6, 1); fila(121, 156, 296, 15, 13, 9, 2);
  // el pabellón octogonal: paredes a franjas, faldón festoneado, tejado cónico y los dos mástiles
  { const cx = 224, base = 131, m = 17, al = 22, alero = base - 10;
    for (let i = -m - 12; i < -m; i++) for (let j = 0; j < 2; j++) if ((i + j) & 1) R.pset(cx + i, base - j, P.arena[1]);
    for (let i = -m; i <= m; i++) for (let y = alero; y <= base; y++) { const x = cx + i, fr = Math.floor((i + m) / 5); let v = 2.6 + i / m * 1.2; if ((i + m) % 5 === 0) v -= 0.8;
      R.pset(x, y, y >= base - 1 ? P.rojo[1] : fr % 2 ? f_tono(P.lona, v, x, y) : f_tono(P.rojo, v * 0.7, x, y)); }
    for (let y = base - al; y < alero; y++) { const f = (y - base + al) / (alero - base + al), hw = Math.round(2 + f * (m - 1));
      for (let i = -hw; i <= hw; i++) { const x = cx + i; let v = i < -hw * 0.2 ? 1.8 + f * 0.6 : 3.4 + (i / hw) * 0.6; if (((i + 40) % 4) === 0) v -= 0.5; R.pset(x, y, f_tono(P.lona, v, x, y)); } }
    for (let i = -m - 1; i <= m + 1; i++) { R.pset(cx + i, alero, P.oro[2]); if (((i + 40) % 4) < 2) R.pset(cx + i, alero + 1, P.rojo[2]); }
    R.pset(cx, base - al - 1, P.oro[3]); R.pset(cx, base - al - 2, P.oro[2]);
    for (let y = base - 7; y < base - 1; y++) for (let i = -3; i <= 3; i++) R.pset(cx + i, y, f_tono(P.fuego, 2.2 + (y - base + 7) / 6, cx + i, y));
    ex.puertas.push([cx, base - 2, 2]);
    for (const mx of [cx - 24, cx + 24]) for (let y = base - 34; y <= base; y++) { R.pset(mx, y, P.madera[1]); R.pset(mx + 1, y, P.madera[3]); }
    ex.mastiles = [[cx - 24, base - 33], [cx + 24, base - 33]]; }
  fila(134, 172, 282, 26, 17, 11, 3);
  // la empalizada: estacas y cuerda de x 150 a 300
  for (let x = 150; x <= 304; x += 6) { const y = 139 + Math.round((x - 150) * 0.02); R.pset(x, y, P.madera[1]); R.pset(x, y - 1, P.madera[2]); R.pset(x, y - 2, P.madera[3]); if (x < 304) for (let i = 1; i < 6; i++) R.pset(x + i, y - 2 + (i > 1 && i < 5 ? 1 : 0), P.cuerda); }
  ex.braseros = [[188, 127], [252, 128], [168, 137], [276, 136]];
  for (const [x, y] of ex.braseros) { R.pset(x - 1, y, P.k); R.pset(x + 1, y, P.k); R.pset(x, y - 1, P.k); R.pset(x - 1, y - 1, P.roca[1]); R.pset(x + 1, y - 1, P.roca[1]); }
}

// el decorado de la cámara general de 'muralla'
function f_muralla(R, t, o) {
  const P = f_P, BX = 118, ex = f_fijo(R, 'muralla', (e) => f_murallaFijo(R, P, e));
  const fr = f_frente(o, t), b = f_lim(o.brecha ?? 0), g = f_lim(o.gusanos ?? 0);
  // el cielo de detrás de la cresta: nubes de polvo a tres velocidades y los pájaros
  f_nubes(R, t, ex.techo, 30, 74, P, false);
  f_pajaros(R, t, 250, 76, 3, P.roca[1]);
  // la vida del campamento: puertas que parpadean, banderolas, braseros con humo, estandartes y centinelas
  for (let k = 0; k < ex.puertas.length; k++) { const [x, y, s] = ex.puertas[k], f = Math.sin(t * (3 + k % 3) + k) > 0.6; R.pset(x, y - 1 - s, f ? P.fuego[4] : P.fuego[3]); }
  for (let k = 0; k < ex.picos.length; k++) { const [x, y] = ex.picos[k]; R.pset(x, y, P.madera[1]); R.pset(x, y - 1, P.madera[1]); const ond = Math.sin(t * 7 + k) > 0 ? 0 : 1; R.pset(x + 1, y - 1 + ond, P.rojo[3]); R.pset(x + 2, y - 1, P.rojo[2]); if (k % 2) R.pset(x + 3, y - 1 + ond, P.oro[2]); }
  for (let k = 0; k < ex.braseros.length; k++) { const [x, y] = ex.braseros[k]; f_llama(R, t, x, y - 2, 1, 3, k); f_humo(R, t, x, y - 5, 5, k, P.polvo[2], 0.7); }
  for (let k = 0; k < 2; k++) { const [x, y] = ex.mastiles[k]; f_bandera(R, t, x + 1, y, 9, 8, 1, P.rojo, k * 2, true, P.oro); }
  for (let k = 0; k < 5; k++) { const span = 150, x = Math.round(152 + ((h(k, 1, 40) * span + t * (4 + k) * (k % 2 ? 1 : -1)) % span + span) % span), y = 136 + (k % 3) * 2, dir = k % 2 ? 1 : -1, paso = Math.floor(t * 4 + k) % 2;
    R.pset(x, y - 5, P.oro[2]); R.pset(x, y - 4, P.k); R.pset(x, y - 3, P.rojo[1]); R.pset(x, y - 2, P.rojo[1]); R.pset(x + dir, y - 3, P.rojo[0]); R.pset(x - paso, y - 1, P.k); R.pset(x + paso, y, P.k); R.pset(x, y - 1, P.k); }
  // matas secas del llano de delante, que se mecen con el viento
  for (const [x, y, a] of [[12, 171, 7], [146, 176, 6], [214, 170, 8], [262, 177, 5]]) f_mata(R, t, x, y, a, x);
  // la brecha: el destello, la nube de luz y el boquete
  let boquete = null, nube = null;
  const cb = Math.round(ex.cresta[BX]), pie = Math.round(f_pieM(BX));
  if (b > 0) {
    const s = f_sm(0.12, 0.6, b), D = (pie - cb - 8) * s, hw = 4 + 17 * s, calor = 1 - f_sm(0.3, 1, b), luz = 0.35 * (1 - f_lim((b - 0.6) / 0.4)) + 0.12;
    if (s > 0) {
      // el boquete: por el centro, el cielo encendido del otro lado; a los lados, las paredes del corte (la de la
      // izquierda a la luz), con el filo al rojo que se enfría
      for (let x = Math.floor(BX - hw - 2); x <= BX + hw + 2; x++) { const cr = ex.cresta[x], u = (x - BX) / hw, corte = cb + D * Math.max(0, 1 - u * u) * (0.9 + 0.2 * h(x >> 1, 3, 60)) - 1;
        for (let y = Math.round(cr); y < corte; y++) { const f = (y - cb) / Math.max(1, D), pared = Math.abs(u) > 0.62 - f * 0.3;
          if (pared) { const v = (u < 0 ? 3.4 : 1.6) + (h(x, y, 63) - 0.5) * 0.8 - ((y + x) % 5 === 0 ? 0.7 : 0); R.pset(x, y, f_mez(f_tono(P.roca, v, x, y), P.fuego[1], calor * 0.5)); }
          else R.pset(x, y, f_mez(ex.cielo[y * 320 + x], P.fuego[3], luz)); }
        if (corte > cr) { const yy = Math.round(corte); R.pset(x, yy, f_mez(P.roca[5], P.fuego[2], calor)); R.pset(x, yy + 1, f_mez(P.roca[3], P.fuego[1], calor * 0.8)); } }
      // las piedras que caen y el canchal que crece al pie
      for (let q = 0; q < 16; q++) { const e = ((b - 0.15) * 3 + h(q, 1, 61)) % 1, px = Math.round(BX + (h(q, 2, 61) - 0.5) * hw * 2.4 + (h(q, 3, 61) - 0.5) * e * 20), py = Math.round(cb + D * 0.6 + e * e * (pie - cb));
        if (b < 0.85 && b > 0.14) { R.pset(px, py, P.roca[2]); R.pset(px + 1, py, P.roca[4]); R.pset(px, py - 1, P.roca[3]); } }
      for (let q = 0; q < 34 * s; q++) { const px = Math.round(BX + (h(q, 4, 62) - 0.5) * (10 + 26 * s)), py = Math.round(pie + 1 - h(q, 5, 62) * 8 * s * (1 - 2 * Math.abs(h(q, 4, 62) - 0.5))); R.pset(px, py, P.roca[q % 3 + 4]); R.pset(px + 1, py, P.roca[6]); R.pset(px, py + 1, P.roca[3]); }
      // el polvo que todavía sale por el boquete
      if (b > 0.45) for (let q = 0; q < 18; q++) { const e = (t * 0.25 + h(q, 6, 64)) % 1, px = Math.round(BX + (h(q, 7, 64) - 0.5) * hw * 1.4 + e * 10), py = Math.round(cb + D * 0.8 - e * 30); if (!f_tranq(px, py)) R.pset(px, py, P.polvo[e < 0.5 ? 5 : 4]); }
      boquete = { x: BX, y: Math.round(cb + D / 2), arriba: cb, abajo: Math.round(cb + D), ancho: Math.round(hw * 2) };
    }
    // la nube de luz que sube: un penacho de bolas que bullen, se abre hacia arriba y se tuerce con el viento (blanca,
    // naranja, luego polvo), nunca por encima de y 30
    const nb = f_sm(0.05, 0.5, b);
    if (nb > 0) { const top = Math.max(32, cb - 6 - 28 * nb), base = cb + 16, fade = 1 - f_sm(0.72, 1, b);
      const col = b < 0.28 ? [P.fuego[2], P.fuego[3], P.fuego[4], P.sol[2]] : b < 0.6 ? [P.fuego[0], P.fuego[1], P.fuego[2], P.fuego[3]] : [P.polvo[2], P.polvo[3], P.polvo[4], P.polvo[5]];
      // el resplandor alrededor, tramado, mientras está caliente
      const rg = 30 * nb, cyg = (top + base) / 2, cal = (1 - f_sm(0.3, 0.65, b)) * 0.4;
      if (cal > 0.01) for (let y = Math.max(24, Math.floor(cyg - rg)); y <= cyg + rg; y++) for (let x = Math.floor(BX - rg); x <= BX + rg; x++) { const d = Math.hypot(x - BX, y - cyg) / rg; if (d > 1 || f_tranq(x, y)) continue; if (f_b(x, y) < 1 - d) R.pset(x, y, f_mez(R.pget(x, y), P.fuego[3], cal * (1 - d))); }
      // el penacho: un solo volumen que se abre hacia arriba y se tuerce con el viento, con el borde a bultos y la cima
      // redonda; por dentro, cúmulos que bullen (la luz viene de arriba a la derecha)
      for (let y = Math.round(top); y <= base; y++) { const f = (base - y) / (base - top), cx = BX + f * f * 12 * nb, cima = f > 0.82 ? Math.sqrt(Math.max(0, 1 - ((f - 0.82) / 0.18) ** 2)) : 1;
        const w = (3 + 5 * f + 9 * f * nb) * (0.8 + 0.4 * R.vnoise(y * 0.18 - t * 1.5, 4)) * cima + (f < 0.1 ? 6 * s * (1 - f / 0.1) : 0);
        for (let x = Math.floor(cx - w - 1); x <= cx + w + 1; x++) { const u = (x - cx) / Math.max(1, w), bulto = (R.vnoise(x * 0.3 + 3, y * 0.3 - t * 1.1) - 0.5) * 0.5;
          if (Math.abs(u) > 1 + bulto || f_tranq(x, y) || y < 30 || f_b(x, y) > fade) continue;
          if (Math.abs(u) > 0.8 + bulto && f_b(x, y) > 0.55) continue;
          const v = 1.7 + u * 0.7 + f * 0.4 + (R.vnoise(x * 0.24, y * 0.24 - t * 1.2) - 0.5) * 1.9 - (u < -0.7 ? 0.6 : 0);
          R.pset(x, y, f_tono(col, v, x, y)); } }
      nube = [BX, Math.round(top)]; }
  }
  // la tormenta (las tres capas); las olas de los gusanos van entre los rollos y las rachas
  f_tormenta(R, t, fr, 26, P, 'AB');
  const gus = [];
  if (g > 0) {
    const rutas = [[BX - 6, pie + 8, 52, 142, -1, 0], [BX + 6, pie + 8, 190, 126, 1, 0.12], [BX + 10, pie + 10, 246, 150, 1, 0.24]];
    rutas.forEach(([x0, y0, x1, y1, dir, d0], i) => { const s = f_sm(d0, d0 + 0.7, g); if (s <= 0.02) return; const x = x0 + (x1 - x0) * s, y = y0 + (y1 - y0) * s, esc = (0.7 + 0.6 * (y - 110) / 40) * Math.min(1, s * 3);
      gus.push(f_ola(R, t, Math.round(x), Math.round(y), Math.round(Math.max(10, 58 * esc)), Math.max(3, Math.round(12 * esc)), dir, 3 - (i % 2), 70 + i, P).proa); });
  }
  f_tormenta(R, t, fr, 26, P, 'C');
  // el destello: un disco blanco en la roca y toda la pantalla aclarada, que se apaga
  const I = b <= 0 ? 0 : b < 0.03 ? b / 0.03 : Math.max(0, 1 - (b - 0.03) / 0.2);
  if (I > 0.01) { const blanco = hex('#fff6e0');
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const d = Math.hypot(x - BX, (y - cb - 10) * 1.3), a = I * (0.25 + 0.75 * Math.max(0, 1 - d / 150)); if (a > 0.04) R.pset(x, y, f_mez(R.pget(x, y), blanco, a)); }
    R.disco(BX, cb + 10, 3 + 10 * I, blanco); }
  return { encuadre: 'muralla', camara: 'general', suelo: 160, libre: [20, 300], hor: 104, brecha: boquete ? [BX, boquete.y] : [BX, cb + 18], boquete, nube, frente: Math.round(fr), campamento: [150, 300], pabellon: [224, 131], sol: [236, 40, 9], gusanos: gus };
}

// entre las tiendas (fijo): el cielo, la muralla lejana, las filas del fondo, las dos tiendas grandes, el mástil, el
// brasero, las cajas y tinajas y el suelo
function f_tiendasFijo(R, P, ex) {
  const sol = [236, 34, 8];
  ex.techo = new Array(320);
  f_cielo(R, 96, sol, P);
  // la muralla lejana: la misma roca, más pálida y más pequeña
  for (let x = 0; x < 320; x++) { const cr = Math.round(36 + 0.55 * (f_crestaM(R, x * 0.8 + 30) - 40) + 10 * f_sm(240, 300, x)), pie = 92; ex.techo[x] = cr;
    for (let y = cr; y < pie; y++) { const n1 = R.vnoise(x * 0.09, y * 0.022), n2 = R.vnoise((x + 1.4) * 0.09, y * 0.022), m1 = R.vnoise(x * 0.03, 3 + y * 0.008), m2 = R.vnoise((x + 2) * 0.03, 3 + y * 0.008);
      let v = 3.3 + (n2 - n1) * 20 + (m2 - m1) * 30 + (h(x, y, 2) - 0.5) * 0.5; const fs = ((Math.floor(y + x * 0.18 + 3 * R.vnoise(x * 0.05, y * 0.05)) % 6) + 6) % 6; if (fs === 0) v -= 0.8; else if (fs === 1) v += 0.4;
      if (h(Math.floor(x / 2), Math.floor(y / 7), 4) < 0.05) v -= 1.1; if (y - cr < 2) v = Math.max(v, 5);
      R.pset(x, y, f_mez(f_tono(P.roca, v, x, y), P.cielo[6], 0.26 + (y - cr) / (pie - cr) * 0.24)); } }
  // el suelo: arena apisonada con pisadas, rodadas y la alfombra de la puerta
  for (let y = 92; y < 180; y++) for (let x = 0; x < 320; x++) { const f = (y - 92) / 88; let v = 2.6 + f * 1.8 + (R.vnoise(x * 0.06, y * 0.14) - 0.5) * 1.1 + (h(x, y, 5) - 0.5) * 0.5;
    if (((y * 2 + Math.floor(x * 0.18 + 2 * Math.sin(x * 0.04 + y * 0.2))) % 9) === 0) v -= 0.6;
    R.pset(x, y, f_tono(P.arena, v, x, y)); }
  for (let k = 0; k < 30; k++) { const x = Math.round(h(k, 1, 6) * 310 + 4), y = Math.round(128 + h(k, 2, 6) * 50); R.pset(x, y, P.arena[2]); R.pset(x + 1, y, P.arena[2]); R.pset(x, y + 1, P.arena[5]); }
  // el rastro de pisadas de la puerta hacia la derecha, guijarros con su brillo y montoncitos de arena que el viento arrima
  for (let k = 0; k < 22; k++) { const x = 70 + k * 9 + (k % 2) * 2, y = 156 + Math.round(6 * Math.sin(k * 0.3)) + (k % 2) * 3; R.rect(x, y, x + 2, y, P.arena[2]); R.pset(x + 1, y + 1, P.arena[3]); R.pset(x, y - 1, P.arena[6]); }
  for (let k = 0; k < 26; k++) { const x = Math.round(h(k, 3, 6) * 316), y = Math.round(140 + h(k, 4, 6) * 38); R.pset(x, y, P.roca[3]); R.pset(x + 1, y, P.roca[5]); R.pset(x, y + 1, P.arena[1]); }
  for (const [x0, y0, w] of [[100, 170, 30], [196, 176, 40], [280, 166, 26]]) for (let i = 0; i < w; i++) { const a = Math.round(2.2 * Math.sin(i / w * Math.PI)); for (let j = 0; j <= a; j++) R.pset(x0 + i, y0 - j, j === a ? P.arena[6] : P.arena[5]); R.pset(x0 + i - 1, y0 + 1, P.arena[2]); }
  // lo pintado hasta aquí es el fondo: la tormenta solo pasa por ahí (por detrás de las tiendas)
  const antes = new Uint32Array(R.buf);
  // las filas de tiendas del fondo
  ex.puertas = []; ex.picos = [];
  const fila = (y, x0, x1, paso, w, a, kk) => { for (let x = x0, i = 0; x <= x1; x += paso, i++) { const r = f_tienda(R, x + Math.round((h(i, kk, 30) - 0.5) * 5), y, w, a, kk + i, h(i, kk, 31) < 0.6, P, false); if (h(i, kk, 31) < 0.6) ex.puertas.push([...r.puerta, 1]); ex.picos.push(r.pico); } };
  fila(100, 70, 300, 16, 13, 9, 4); fila(112, 96, 250, 30, 22, 15, 5);
  // las cajas y las tinajas
  const caja = (x, y, w, hh) => { for (let j = 0; j < hh; j++) for (let i = 0; i < w; i++) { let v = 2 + (i / w) * 1.2 + (j === 0 ? 1 : 0); if (i === 0 || i === w - 1 || j === hh - 1) v = 0.6; if (j % 4 === 3) v -= 0.5; R.pset(x + i, y + j, f_tono(P.madera, v, x + i, y + j)); } R.rect(x + 2, y + Math.round(hh / 2), x + w - 3, y + Math.round(hh / 2), P.oro[1]); };
  caja(164, 128, 14, 12); caja(178, 131, 12, 9); caja(168, 120, 10, 8);
  const tinaja = (cx, base, r) => { for (let j = -r * 1.4; j <= r; j++) for (let i = -r; i <= r; i++) { const d = i * i / (r * r) + (j * j) / (r * r * 1.6); if (d > 1) continue; const x = cx + i, y = Math.round(base - r + j); R.pset(x, y, f_tono(P.arena, 1 + (i / r + 1) * 1.6 - (j > r * 0.6 ? 0.8 : 0), x, y)); } R.rect(cx - 2, Math.round(base - r - r * 1.4) - 1, cx + 2, Math.round(base - r - r * 1.4), P.arena[1]); };
  tinaja(196, 140, 5); tinaja(206, 141, 4);
  // la tienda grande de la izquierda (x 0–96): tejado, paredes de lona con costuras, ribete de oro, bajos rojos
  { const base = 148, alero = 78, pico = 46;
    for (let y = alero; y <= base; y++) for (let x = 0; x <= 96; x++) { let v = 2.3 + (x / 96) * 1.6 + (R.vnoise(x * 0.3, y * 0.05) - 0.5) * 0.6; if (x % 8 === 0) v -= 0.7; if (x % 8 === 1) v += 0.3; if (((y - alero) + Math.round(3 * Math.sin(x * 0.39 + Math.floor(x / 8)))) % 11 === 0) v -= 0.45; v -= f_sm(base - 26, base - 6, y) * 0.7; if (y > base - 6) v = -1;
      R.pset(x, y, v < 0 ? (y === base - 5 ? P.oro[2] : P.rojo[y > base - 2 ? 1 : 2]) : f_tono(P.lona, v, x, y)); }
    for (let y = pico; y < alero; y++) { const f = (y - pico) / (alero - pico), x1 = Math.round(48 + f * 52);
      for (let x = 0; x <= x1; x++) { let v = 3.4 + f * 0.8 - (x < 48 ? (48 - x) / 48 * 1.6 : 0) + (((x + y) % 6) === 0 ? -0.5 : 0); if (x >= x1 - 1) v = 4.6; R.pset(x, y, f_tono(P.lona, v, x, y)); } }
    for (let x = 0; x <= 100; x++) { R.pset(x, alero, P.oro[(x & 1) ? 3 : 2]); R.pset(x, alero + 1, P.rojo[2]); if (x % 6 < 3) R.pset(x, alero + 2, P.rojo[2]); if (x % 6 === 1) R.pset(x, alero + 3, P.oro[2]); }
    // la sombra que la tienda echa a su pie, a la izquierda
    for (let y = base + 1; y < base + 4; y++) for (let x = 0; x < 96; x++) if ((x + y) & 1) R.pset(x, y, P.arena[2]);
    ex.puerta = [40, 96, 66, 147]; }
  // la tienda grande de la derecha (x 250–320), por debajo de la esquina de Atom
  { const base = 146, alero = 84, x0 = 250;
    for (let y = alero; y <= base; y++) for (let x = x0; x < 320; x++) { let v = 2.2 + ((x - x0) / 70) * 1 + (R.vnoise(x * 0.3, y * 0.05) - 0.5) * 0.6; if ((x - x0) % 8 === 0) v -= 0.7; if (((y - alero) + Math.round(3 * Math.sin(x * 0.41))) % 10 === 0) v -= 0.4; v -= f_sm(base - 22, base - 5, y) * 0.6; if (y > base - 5) v = -1;
      R.pset(x, y, v < 0 ? P.rojo[y > base - 2 ? 1 : 2] : f_tono(P.lona, v, x, y)); }
    for (let y = 54; y < alero; y++) { const f = (y - 54) / (alero - 54), xa = Math.round(300 - f * 54);
      for (let x = xa; x < 320; x++) { let v = 2 + f * 0.6 + (x - xa < 2 ? 2.4 : 0) + (((x - y) % 6) === 0 ? -0.4 : 0); R.pset(x, y, f_tono(P.lona, v, x, y)); } }
    for (let x = 246; x < 320; x++) { R.pset(x, alero, P.oro[(x & 1) ? 3 : 2]); if (x % 6 < 3) R.pset(x, alero + 1, P.rojo[2]); }
    // la puerta cerrada con sus lazos
    for (let y = 108; y < base - 4; y++) { R.pset(284, y, P.lona[1]); R.pset(285, y, P.lona[0]); } R.rect(281, 120, 288, 120, P.oro[2]); R.rect(281, 132, 288, 132, P.oro[2]); }
  // el mástil del estandarte y el brasero (su trípode de hierro)
  for (let y = 54; y <= 141; y++) { R.pset(210, y, P.madera[1]); R.pset(211, y, P.madera[3]); } R.rect(208, 53, 213, 53, P.oro[2]); R.pset(210, 51, P.oro[3]); R.pset(211, 52, P.oro[3]);
  for (let i = 0; i < 3; i++) { R.pset(205 + i * 3, 141, P.roca[1]); }
  for (let j = 0; j < 10; j++) { R.pset(114 + Math.round(j * 0.3), 136 - j, P.roca[1]); R.pset(122 - Math.round(j * 0.3), 136 - j, P.roca[1]); R.pset(118, 136 - j, P.roca[2]); }
  R.rect(112, 124, 124, 126, P.roca[2]); R.rect(113, 127, 123, 127, P.roca[1]); R.rect(112, 124, 124, 124, P.roca[4]);
  for (let i = 0; i < 9; i++) for (let j = 0; j < 3; j++) if ((i + j) & 1) R.pset(110 + i - j, 137 + j, P.arena[2]);
  // los vientos de las tiendas grandes a sus estacas
  f_cuerda(R, 100, 79, 112, 149, 0, 0, P.cuerda); f_estaca(R, 112, 151, 5, P.madera); f_cuerda(R, 70, 79, 96, 150, 0, 0, P.cuerda); f_estaca(R, 96, 152, 5, P.madera);
  f_cuerda(R, 247, 85, 238, 148, 0, 0, P.cuerda); f_estaca(R, 238, 150, 5, P.madera);
  // un remiendo en la lona, con sus puntadas
  for (let y = 98; y < 110; y++) for (let x = 12; x < 24; x++) { const borde = y === 98 || y === 109 || x === 12 || x === 23; R.pset(x, y, borde ? ((x + y) & 1 ? P.lona[1] : P.lona[4]) : f_tono(P.lona, 3.6 + (h(x, y, 7) - 0.5) * 0.4, x, y)); }
  // tres pellejos de agua colgados de las estaquillas de la tienda de la derecha
  for (let k = 0; k < 3; k++) { const cx = 258 + k * 7, cy = 118 + (k % 2) * 2; R.pset(cx, cy - 6, P.madera[1]); R.pset(cx, cy - 5, P.cuerda);
    for (let j = -4; j <= 5; j++) for (let i = -3; i <= 3; i++) { if ((i * i) / 9 + (j * j) / (j < 0 ? 16 : 25) > 1) continue; R.pset(cx + i, cy + j, f_tono(P.madera, 1.4 + (i + 3) / 6 * 1.6 - (j > 3 ? 0.6 : 0), cx + i, cy + j)); }
    R.pset(cx + 1, cy - 2, P.madera[3]); }
  // la esterilla de la puerta: rojo con cenefa de oro y rombos
  for (let y = 148; y <= 153; y++) for (let x = 32 - (y - 148); x <= 74 + (y - 148); x++) { const borde = y === 148 || y === 153 || x === 32 - (y - 148) || x === 74 + (y - 148), rombo = (Math.abs(((x - 53) % 8 + 8) % 8 - 4) + Math.abs(y - 150.5)) < 2.6;
    R.pset(x, y, borde ? P.oro[2] : rombo ? P.oro[1] : P.rojo[2]); }
  // la máscara de la tormenta: lo que sigue siendo fondo (por encima de y 130)
  ex.mask = new Uint8Array(320 * 180); for (let i = 0; i < 320 * 130; i++) ex.mask[i] = R.buf[i] === antes[i] ? 1 : 0;
}

// el decorado de la cámara 'tiendas'
function f_tiendas(R, t, o) {
  const P = f_P, ex = f_fijo(R, 'tiendas', (e) => f_tiendasFijo(R, P, e));
  const fr = f_frente(o, t);
  f_nubes(R, t, ex.techo, 26, 70, P, false);
  f_pajaros(R, t, 150, 60, 3, P.roca[1]);
  // la tormenta al fondo, solo por detrás de las tiendas (rollos y pared)
  f_tormenta(R, t, fr + 90, 30, P, 'AB', ex.mask);
  for (let k = 0; k < ex.puertas.length; k++) { const [x, y] = ex.puertas[k], f = Math.sin(t * (3 + k % 3) + k) > 0.5; R.pset(x, y - 2, f ? P.fuego[4] : P.fuego[3]); }
  for (let k = 0; k < ex.picos.length; k++) { const [x, y] = ex.picos[k]; R.pset(x, y, P.madera[1]); R.pset(x, y - 1, P.madera[1]); R.pset(x, y - 2, P.madera[1]); const ond = Math.sin(t * 7 + k) > 0 ? 0 : 1; R.pset(x + 1, y - 2 + ond, P.rojo[3]); R.pset(x + 2, y - 2, P.rojo[2]); R.pset(x + 3, y - 2 + ond, P.oro[2]); }
  // los centinelas del fondo y el criado con la tinaja
  for (let k = 0; k < 2; k++) { const x = Math.round(80 + ((h(k, 1, 41) * 200 + t * 6 * (k ? -1 : 1)) % 200 + 200) % 200), y = 120 + k * 3, paso = Math.floor(t * 4 + k) % 2;
    R.rect(x - 1, y - 8, x + 1, y - 7, P.oro[2]); R.pset(x, y - 6, P.k); R.rect(x - 1, y - 5, x + 1, y - 2, P.rojo[1]); R.pset(x + 1, y - 4, P.rojo[2]); R.pset(x - paso, y - 1, P.k); R.pset(x + paso, y, P.k); R.pset(x, y - 1, P.k); }
  { const x = Math.round(140 + 30 * Math.sin(t * 0.25)), y = 126, paso = Math.floor(t * 5) % 2;
    R.rect(x - 1, y - 7, x + 1, y - 6, P.arena[2]); R.rect(x - 1, y - 5, x + 1, y - 2, P.lona[4]); R.pset(x - paso, y - 1, P.k); R.pset(x + paso, y, P.k);
    R.rect(x - 1, y - 11, x + 1, y - 8, P.arena[3]); R.pset(x, y - 12, P.arena[2]); }
  // la puerta de la tienda grande: dentro, la luz de la lámpara, la alfombra y un cofre (recortado a su hueco)
  const [px0, py0, px1, py1] = ex.puerta, sol = Math.cos(t * 1.1) * 3;
  R.recorte(ex.puerta);
  R.poligono([[px0, py0 + 8], [px1, py0 + 2], [px1, py1], [px0, py1]], (x, y) => f_tono(P.fuego, 1 + (y - py0) / (py1 - py0) * 0.8 + (x - px0) / 26 * 0.6, x, y));
  R.poligono([[px0, 138], [px1, 136], [px1, py1], [px0, py1]], (x, y) => ((x + y) % 4 ? P.rojo[2] : P.oro[1]));
  R.poligono([[px0 + 3, 128], [px0 + 13, 128], [px0 + 13, 137], [px0 + 3, 137]], (x, y) => (y === 128 ? P.oro[2] : f_tono(P.madera, 1.6, x, y)));
  R.disco(px0 + 19, 108, 2, P.fuego[4]); R.linea(px0 + 19, py0 + 4, px0 + 19, 106, P.k); R.disco(px0 + 19, 108, 4, (x, y) => (f_b(x, y) < 0.3 ? P.fuego[3] : R.pget(x, y)));
  R.recorte(null);
  // las solapas recogidas, que ondean
  for (let y = py0; y <= py1; y++) { const f = (y - py0) / (py1 - py0), w = Math.round(3 + f * 4 + Math.sin(t * 3 + y * 0.2) * f * 2);
    for (let i = 0; i < w; i++) { R.pset(px0 - 1 + i, y, f_tono(P.lona, 1.6 + i * 0.3, px0 + i, y)); R.pset(px1 + 1 - i, y, f_tono(P.lona, 3.4 - i * 0.2, px1 - i, y)); } }
  R.rect(px0 - 1, py0 - 1, px1 + 1, py0, P.oro[2]);
  // el estandarte del león y el brasero con su humo
  f_bandera(R, t, 211, 56, 20, 26, 1, P.rojo, 1, true, P.oro);
  for (let i = 0; i < 20; i++) if (i % 3 === 0) R.pset(212 + i, 56 + 26 + Math.round(Math.sin(t * 6 + i * 0.55 + 1) * (0.6 + i / 20 * 1.6) + (i / 20) ** 2 * 1.5), P.oro[2]);
  f_llama(R, t, 118, 123, 4, 8, 3); f_humo(R, t, 118, 112, 10, 3, P.polvo[3], 0.8); f_chispas(R, t, 118, 116, 6, 4);
  f_tormenta(R, t, fr + 90, 30, P, 'C');
  return { encuadre: 'muralla', camara: 'tiendas', suelo: 150, libre: [40, 250], puerta: [53, 147], alfombra: [40, 142, 66, 152], estandarte: [210, 141], brasero: [118, 136], cajas: [164, 120, 196, 140], frente: Math.round(fr + 90) };
}

// el cielo de noche, tramado, con sus estrellas (devuelve la lista, para que titilen)
function f_cieloNoche(R, y1, P, estrellas) {
  for (let y = 0; y <= y1; y++) for (let x = 0; x < 320; x++) { const q = f_tranq(x, y) ? 0.3 : 1;
    let v = (y / y1) ** 1.4 * 7 + ((R.vnoise(x * 0.015, y * 0.18) - 0.5) * 1.4 + (R.vnoise(x * 0.06, y * 0.07 + 4) - 0.5) * 0.6) * q;
    R.pset(x, y, f_tono(P.noche, Math.max(0, Math.min(7, v)), x, y));
    const e = h(x, y, 17); if (v < 5 && e < 0.012 * (1 - 0.7 * (1 - q))) { const br = q === 1 && e < 0.003 ? 2 : e < 0.006 ? 1 : 0; R.pset(x, y, P.estrella[br]); if (br) estrellas.push([x, y, br]); } }
}

// las estrellas titilan
function f_titilar(R, t, P, estrellas) {
  for (let k = 0; k < estrellas.length; k++) { const [x, y, br] = estrellas[k], f = Math.sin(t * (2 + h(k, 0, 30) * 3) + k * 1.7);
    if (f < -0.55) R.pset(x, y, P.estrella[0]); else if (f > 0.85 && br === 2) { R.pset(x - 1, y, P.estrella[1]); R.pset(x + 1, y, P.estrella[1]); R.pset(x, y - 1, P.estrella[1]); R.pset(x, y + 1, P.estrella[1]); } }
}

// una luna con sus cráteres, iluminada desde la izquierda, con halo tramado
function f_luna(R, cx, cy, r, P, k) {
  for (let j = -r - 4; j <= r + 4; j++) for (let i = -r - 4; i <= r + 4; i++) { const x = cx + i, y = cy + j, d = Math.hypot(i, j);
    if (d > r) { if (d < r + 4 && f_b(x, y) < 0.45 - (d - r) * 0.1) R.pset(x, y, P.noche[6]); continue; }
    let v = 3.6 - (i / r) * 0.8 - (d / r) ** 3 * 1.2 + (R.vnoise(i * 0.15 + k, j * 0.15) > 0.62 ? -0.9 : 0);
    const cs = Math.max(3, r / 3.5), ci = Math.floor((i + 60) / cs), cj = Math.floor((j + 60) / cs), dc = Math.hypot(i + 60 - (ci + 0.5) * cs, j + 60 - (cj + 0.5) * cs);
    if (h(ci, cj, k) < 0.4 && dc < cs * 0.3) v -= 0.8;
    R.pset(x, y, f_tono(P.luna, v, x, y)); }
}

// la luz de una antorcha en el suelo: un charco cálido tramado que tiembla
function f_charco(R, t, x, y, rx, ry, k) {
  const f = 0.85 + 0.15 * Math.sin(t * 13 + k) * Math.sin(t * 7.3 + k * 2);
  for (let j = -ry; j <= ry; j++) for (let i = -rx; i <= rx; i++) { const d = (i * i) / (rx * rx) + (j * j) / (ry * ry); if (d > 1) continue; const xx = x + i, yy = y + j; if (yy < 0 || yy > 179) continue;
    R.pset(xx, yy, f_mez(R.pget(xx, yy), f_P.fuego[2], (1 - d) * 0.42 * f * (0.8 + 0.4 * f_b(xx, yy)))); }
}

// una antorcha en su mástil: el palo, la copa de hierro, la llama y las chispas
function f_antorcha(R, t, x, base, alto, k) {
  for (let j = 0; j < alto; j++) { R.pset(x, base - j, f_P.maderaN[1]); R.pset(x + 1, base - j, f_P.maderaN[2 + (j % 9 === 0 ? 1 : 0)]); }
  const y = base - alto; R.rect(x - 2, y - 1, x + 3, y, f_P.rocaN[3]); R.pset(x - 2, y - 2, f_P.rocaN[4]); R.pset(x + 3, y - 2, f_P.rocaN[4]);
  f_llama(R, t, x + 1, y - 2, 2, 7, k); f_chispas(R, t, x + 1, y - 6, 4, k);
}

// una silueta pequeña del corro (8–12 px, sin cara) con el filo de luz cálida; alza los brazos si se agita
function f_silueta(R, t, x, base, alto, k, agita, luzDer) {
  const c = f_P.siluetaN, luz = f_mez(f_P.fuego[1], c, 0.35), mece = Math.round(Math.sin(t * 1.6 + k) * 0.7), brazos = Math.sin(t * 3 + k * 2.3) > 1 - agita * 0.9 && h(k, 1, 44) < 0.6;
  const cab = 3, hom = Math.round(alto * 0.32);
  for (let j = 0; j < alto - cab; j++) { const w = j < hom ? 2 : j < alto - cab - 3 ? 2 : 1; const xx = x + (j > alto - cab - 4 ? 0 : mece);
    for (let i = -w; i <= w; i++) R.pset(xx + i, base - j, (luzDer ? i === w : i === -w) && j > 2 ? luz : c); }
  const hy = base - alto + cab, hx = x + mece; R.rect(hx - 1, hy - 2, hx + 1, hy, c); R.pset(hx + (luzDer ? 1 : -1), hy - 1, luz);
  if (brazos) { R.linea(hx - 2, hy + 2, hx - 3, hy - 3, c); R.linea(hx + 2, hy + 2, hx + 3, hy - 3, c); }
}

// la cabeza y los hombros de alguien del corro, de espaldas, en primer término
function f_cabeza(R, t, x, base, k, c, agita) {
  const m = Math.round(Math.sin(t * 1.3 + k) * 1 + (Math.sin(t * 3 + k) > 1 - agita * 0.6 ? -2 : 0));
  for (let j = 0; j < 12; j++) { const w = j < 7 ? 9 - Math.round(j * 0.2) : 4; for (let i = -w; i <= w; i++) R.pset(x + i, base - j + m, c); }
  R.disco(x, base - 16 + m, 5, c); R.pset(x + 4, base - 18 + m, f_mez(f_P.fuego[1], c, 0.5)); R.pset(x + 5, base - 16 + m, f_mez(f_P.fuego[1], c, 0.5));
}

// el claro del duelo (fijo): cielo de noche, luna, muralla en silueta con el boquete, tiendas, pabellón y el círculo
function f_dueloFijo(R, P, ex) {
  ex.estrellas = []; f_cieloNoche(R, 96, P, ex.estrellas);
  f_luna(R, 214, 36, 13, P, 3);
  ex.estrellas = ex.estrellas.filter(([x, y]) => Math.hypot(x - 214, y - 36) > 18);
  // la Muralla en silueta, con el boquete abierto (x ≈ 96) y un resplandor detrás
  ex.techo = new Array(320);
  for (let x = 0; x < 320; x++) { let cr = 60 + 0.6 * (f_crestaM(R, x * 1.1 + 20) - 50) + 6 * f_sm(250, 300, x); const u = (x - 96) / 14; if (Math.abs(u) < 1) cr = Math.max(cr, 60 + 24 * (1 - u * u));
    cr = Math.round(cr); ex.techo[x] = cr;
    if (Math.abs(u) < 1.6) for (let y = cr - 12; y < cr; y++) if (f_b(x, y) < (1 - Math.abs(u) / 1.6) * (1 - (cr - y) / 12) * 0.6) R.pset(x, y, P.velo[2]);
    for (let y = cr; y < 96; y++) { const n1 = R.vnoise(x * 0.1, y * 0.03), n2 = R.vnoise((x + 1.2) * 0.1, y * 0.03), d = n2 - n1; let v = 2 + d * 16 + (y === cr ? 1.6 : y === cr + 1 ? 0.8 : 0) - (y - cr) / 40; if ((((y + Math.floor(x * 0.2)) % 6) + 6) % 6 === 0) v -= 0.5;
      if (d > 0.012) v += 0.9 * (1 - (y - cr) / 44);   // las caras de los barrancos que miran a la luna
      if ((y - cr) % 9 === 4 && R.vnoise(x * 0.08, y) > 0.45) v += 0.9; else if ((y - cr) % 9 === 5 && R.vnoise(x * 0.08, y - 1) > 0.45) v -= 0.7;   // cornisas
      if (y > 88) v += (R.vnoise(x * 0.3, y * 0.4) - 0.5) * 1.6;   // el canchal del pie
      R.pset(x, y, f_tono(P.rocaN, v, x, y)); } }
  // el suelo de noche: arena con rizaduras y la luz de la luna
  for (let y = 96; y < 180; y++) for (let x = 0; x < 320; x++) { let v = 1.8 + (y - 96) / 84 * 1.6 + (R.vnoise(x * 0.05, y * 0.12) - 0.5) * 1 + (h(x, y, 8) - 0.5) * 0.4; if (((y * 3 + Math.floor(x * 0.2)) % 8) === 0) v -= 0.5;
    for (const [b, a, f, k] of [[101, 3, 0.034, 1], [119, 4, 0.021, 2]]) { const dc = b + a * Math.sin(x * f + k) + 2 * Math.sin(x * f * 3.1 + k * 2); if (y >= dc && y < dc + 1.5) v += 1.5; else if (y >= dc + 1.5 && y < dc + 6) v -= 0.6 * (1 - (y - dc - 1.5) / 4.5); }   // las crestas de dos dunas a la luz de la luna
    R.pset(x, y, f_tono(P.arenaN, v, x, y)); }
  // piedras sueltas con su brillo de luna y su sombra
  for (let k = 0; k < 22; k++) { const x = Math.round(h(k, 1, 70) * 318), y = Math.round(100 + h(k, 2, 70) * 78), r = 1 + Math.round(h(k, 3, 70) * 1.4); if (((x - 140) / 112) ** 2 + ((y - 154) / 22) ** 2 < 1.1) continue;
    R.rect(x - r, y - r + 1, x + r, y, P.rocaN[2]); R.pset(x + r, y - r + 1, P.rocaN[5]); R.pset(x + r - 1, y - r, P.rocaN[4]); R.linea(x - r - 2, y + 1, x + r - 1, y + 1, P.arenaN[0]); }
  // una fila de tiendas más lejana, pequeña, con sus puertas encendidas (más profundidad)
  ex.puertasL = [];
  for (let i = 0; i < 11; i++) { const x = 10 + i * 21 + Math.round(h(i, 4, 9) * 5); if (x > 226) continue; const r = f_tienda(R, x, 104, 9 + (i % 2) * 2, 6, i + 40, h(i, 5, 9) < 0.6, P, true); if (h(i, 5, 9) < 0.6) ex.puertasL.push(r.puerta); }
  // el círculo de arena apisonada (centro 140, 154; de x 30 a 250), más claro, con rodadas de pies y su borde
  for (let y = 132; y < 180; y++) for (let x = 20; x < 262; x++) { const d = ((x - 140) / 112) ** 2 + ((y - 154) / 22) ** 2; if (d > 1) continue;
    let v = 4.1 + (1 - d) * 0.8 + (R.vnoise(x * 0.09, y * 0.2) - 0.5) * 0.8; if (h(Math.floor(x / 3), Math.floor(y / 2), 9) < 0.08) v -= 0.9; if (d > 0.9) v -= 0.8; else if (d > 0.8) v += 0.5;
    R.pset(x, y, f_tono(P.arenaN, v, x, y)); }
  // las estacas del borde de atrás del círculo, con su cuerda
  let ant = null;
  for (let a = 0.12; a <= 0.89; a += 0.077) { const x = Math.round(140 + 116 * Math.cos(a * Math.PI)), y = Math.round(155 - 23 * Math.sin(a * Math.PI)); f_estaca(R, x, y, 5, P.maderaN); if (ant) f_cuerda(R, ant[0], ant[1] - 4, x, y - 4, 1.2, 0, P.cuerdaN); ant = [x, y]; }
  // tiendas oscuras con las puertas encendidas, al fondo
  ex.puertas = [];
  for (let i = 0; i < 9; i++) { const x = 18 + i * 26 + Math.round(h(i, 1, 9) * 6), y = 110 + (i % 2) * 3; if (x > 226) continue; const r = f_tienda(R, x, y, 16 + (i % 3) * 3, 11 + (i % 2) * 3, i, h(i, 2, 9) < 0.7, P, true); if (h(i, 2, 9) < 0.7) ex.puertas.push(r.puerta); }
  // el pabellón del emperador, abierto (x 236–318): el techo, las cortinas recogidas, lámparas, alfombra, tarima, trono
  { const x0 = 236, x1 = 318, techo = 52, alero = 72;
    for (let y = techo; y < alero; y++) { const f = (y - techo) / (alero - techo), xa = Math.round(277 - f * 43), xb = Math.round(277 + f * 43);
      for (let x = xa; x <= xb; x++) { let v = 1.6 + f * 1.4 + ((x - 277) / 43) * 0.6 + ((x + y) % 5 === 0 ? -0.5 : 0); R.pset(x, y, f_tono(P.lonaN, v, x, y)); } }
    for (let x = 233; x <= 321; x++) { R.pset(x, alero, P.oro[(x & 1) ? 2 : 1]); if (x % 6 < 3) { R.pset(x, alero + 1, P.rojo[2]); R.pset(x, alero + 2, P.rojo[1]); } }
    R.pset(277, techo - 1, P.oro[3]); R.pset(277, techo - 2, P.oro[2]);
    // el fondo de dentro, cálido
    for (let y = alero + 3; y < 146; y++) for (let x = x0 + 4; x < x1; x++) { let v = 1.3 + (y - alero) / 74 * 0.5 + 0.8 * Math.sin((x - x0) * 0.55) + (((x - x0) % 10) === 0 ? -0.3 : 0); const l = Math.max(0, 1 - Math.min(Math.hypot(x - 254, y - 86), Math.hypot(x - 300, y - 86)) / 26); R.pset(x, y, f_mez(f_tono(P.rojo, v + l * 1.2, x, y), P.fuego[2], 0.14 + l * 0.25)); }
    // las cortinas recogidas a los lados y los postes de oro
    for (let y = alero + 1; y < 152; y++) { const f = (y - alero) / 80, w = Math.round(3 + Math.sin(f * Math.PI) * 4);
      for (let i = 0; i < w; i++) { R.pset(x0 + i, y, f_tono(P.lonaN, 2 + i * 0.4, x0 + i, y)); R.pset(x1 - i, y, f_tono(P.lonaN, 3.4 - i * 0.3, x1 - i, y)); } }
    for (let y = alero; y < 152; y++) { R.pset(x0 + 7, y, P.oro[1]); R.pset(x1 - 7, y, P.oro[1]); }
    // la tarima y la alfombra
    R.rect(238, 146, 306, 152, P.madera[1]); R.rect(238, 146, 306, 146, P.madera[3]); for (let x = 240; x < 306; x += 9) R.pset(x, 149, P.madera[0]);
    for (let y = 140; y < 146; y++) for (let x = 246; x < 300; x++) R.pset(x, y, (x + y) % 5 === 0 ? P.oro[1] : y === 140 || y === 145 ? P.oro[0] : P.rojo[2]);
    // el trono de campaña (x 262): respaldo alto con remate, asiento, patas en aspa
    const tx = 262;
    for (let y = 110; y < 136; y++) for (let x = tx - 7; x <= tx + 7; x++) { const borde = x === tx - 7 || x === tx + 7 || y === 110; R.pset(x, y, borde ? P.oro[2] : f_tono(P.rojo, 2 + (x - tx) / 7 * 0.6 + (y % 4 === 0 ? -0.4 : 0), x, y)); }
    R.rect(tx - 2, 106, tx + 2, 109, P.oro[2]); R.pset(tx, 105, P.oro[3]); R.pset(tx - 8, 110, P.oro[3]); R.pset(tx + 8, 110, P.oro[3]);
    for (let x = tx - 2; x <= tx + 2; x++) for (let y = 116; y < 121; y++) if (f_LEON[Math.min(7, (y - 116) * 2)][x - tx + 4] !== '.') R.pset(x, y, P.oro[3]);
    R.rect(tx - 9, 134, tx + 9, 137, P.oro[1]); R.rect(tx - 9, 134, tx + 9, 134, P.oro[3]);
    R.linea(tx - 8, 138, tx + 6, 145, P.oro[1]); R.linea(tx + 8, 138, tx - 6, 145, P.oro[1]);
    for (const bx of [244, 300]) { R.rect(bx - 3, 142, bx + 3, 143, P.rocaN[4]); R.pset(bx - 2, 144, P.rocaN[3]); R.pset(bx + 2, 144, P.rocaN[3]); R.pset(bx, 145, P.rocaN[3]); }
    ex.lamparas = [[254, 80], [300, 80]];
    for (const [x, y] of ex.lamparas) R.linea(x, alero + 1, x, y - 2, P.oro[0]); }
  ex.antorchas = [[34, 134, 30], [92, 130, 32], [188, 130, 32], [246, 134, 30]];
}
// el claro del duelo, cámara general
function f_duelo(R, t, o) {
  const P = f_P, ex = f_fijo(R, 'duelo', (e) => f_dueloFijo(R, P, e)), ag = f_lim(o.corro ?? 0.5);
  f_titilar(R, t, P, ex.estrellas);
  f_nubes(R, t, ex.techo, 30, 62, P, true);
  for (let k = 0; k < ex.puertas.length; k++) { const [x, y] = ex.puertas[k]; if (Math.sin(t * 2.4 + k * 1.3) > 0.7) R.pset(x, y - 2, P.fuego[4]); }
  for (let k = 0; k < ex.puertasL.length; k++) { const [x, y] = ex.puertasL[k]; R.pset(x, y - 1, Math.sin(t * 1.9 + k * 2.1) > 0.2 ? P.fuego[3] : P.fuego[1]); }
  // las hogueras de los centinelas en la Muralla, junto al boquete, que tiemblan
  for (const [x, k] of [[70, 0], [124, 1], [178, 2]]) { const y = ex.techo[x] + 3, f = Math.sin(t * 9 + k * 2) > 0 ? 1 : 0; R.pset(x, y, P.fuego[2 + f]); R.pset(x, y - 1, P.fuego[1 + f]); if (f) R.pset(x + 1, y - 2, P.fuego[1]); }
  // dos murciélagos que cruzan el cielo, cada uno a su velocidad
  for (let k = 0; k < 2; k++) { const x = Math.round(((t * (14 + k * 9) + k * 170) % 380) - 30), y = Math.round(58 + k * 14 + Math.sin(t * 2.1 + k) * 4), a = Math.sin(t * 14 + k * 3) > 0 ? 1 : 0;
    if (x < 0 || x > 319 || f_tranq(x, y)) continue; R.pset(x, y, P.siluetaN); R.pset(x - 1, y - a, P.siluetaN); R.pset(x + 1, y - a, P.siluetaN); R.pset(x - 2, y - 1 + a * 2, P.siluetaN); R.pset(x + 2, y - 1 + a * 2, P.siluetaN); }
  // la ronda: un centinela con su farol que va y viene entre las tiendas del fondo (por detrás del corro)
  { const u = (t * 0.045) % 2, ida = u < 1, x = Math.round(ida ? 24 + u * 196 : 220 - (u - 1) * 196), paso = Math.floor(t * 5) % 2, c = P.siluetaN;
    R.rect(x - 1, 112, x + 1, 117, c); R.rect(x - 1, 109, x, 111, c); R.pset(x - 1 + paso, 118, c); R.pset(x + 1 - paso, 118, c);
    const fx = x + (ida ? 2 : -2); R.pset(fx, 115, P.fuego[3]); R.pset(fx, 114, P.oro[2]); f_charco(R, t, fx, 118, 7, 2, 9); }
  // el humo de los braseros del pabellón, que sube y se tuerce
  f_humo(R, t, 244, 136, 6, 30, P.lonaN[3], 0.4); f_humo(R, t, 300, 136, 6, 31, P.lonaN[3], 0.4);
  // las lámparas del pabellón, que se mecen y tiemblan
  for (let k = 0; k < ex.lamparas.length; k++) { const [x, y] = ex.lamparas[k], m = Math.round(Math.sin(t * 1.2 + k) * 1); R.rect(x - 1 + m, y - 1, x + 1 + m, y + 2, P.oro[1]); R.pset(x + m, y, Math.sin(t * 11 + k) > 0 ? P.fuego[4] : P.fuego[3]); R.pset(x + m, y + 1, P.fuego[2]); }
  // los braseros de la tarima y los estandartes del pabellón
  f_llama(R, t, 244, 141, 2, 5, 20); f_llama(R, t, 300, 141, 2, 5, 21);
  f_bandera(R, t, 241, 74, 8, 14, 1, P.rojo, 2, true, P.oro); f_bandera(R, t, 312, 74, 8, 14, -1, P.rojo, 5, true, P.oro);
  // la luz de las antorchas en la arena y el corro de siluetas detrás del círculo
  for (let k = 0; k < ex.antorchas.length; k++) { const [x, b] = ex.antorchas[k]; f_charco(R, t, x, b + 2, 34, 9, k); }
  for (let k = 0; k < 26; k++) { const x = 26 + k * 8 + Math.round(h(k, 1, 45) * 4), base = 131 + Math.round(h(k, 2, 45) * 3) + (k % 2), alto = 9 + Math.round(h(k, 3, 45) * 3);
    if (ex.antorchas.some(([ax]) => Math.abs(ax - x) < 4)) continue; f_silueta(R, t, x, base, alto, k, ag, x < 140); }
  for (let k = 0; k < ex.antorchas.length; k++) { const [x, b, a] = ex.antorchas[k]; f_antorcha(R, t, x, b, a, k + 10); }
  return { encuadre: 'duelo', camara: 'general', suelo: 150, libre: [40, 240], circulo: [140, 154, 112, 22], trono: [262, 136], tarima: [238, 146, 306], pabellon: [236, 52, 318, 152], antorchas: ex.antorchas.map(([x, b, a]) => [x, b - a - 6]), luna: [214, 36, 13] };
}
// la cámara 'cerca' del duelo (fijo): la luna grande y baja, el cielo, tiendas lejanas en el horizonte y la arena
function f_cercaFijo(R, P, ex) {
  ex.estrellas = []; f_cieloNoche(R, 142, P, ex.estrellas);
  ex.estrellas = ex.estrellas.filter(([x, y]) => Math.hypot(x - 156, y - 110) > 48);
  f_luna(R, 156, 110, 42, P, 7);
  // la Muralla, muy lejos, en una raya oscura a los lados de la luna
  for (let x = 0; x < 320; x++) { const cr = Math.round(132 + 4 * Math.sin(x * 0.05) + 3 * (R.vnoise(x * 0.1, 3) - 0.5) * 2); if (Math.abs(x - 156) < 46) continue;
    for (let y = cr; y < 142; y++) R.pset(x, y, f_tono(P.rocaN, 2.4 - (y - cr) * 0.2 + (y === cr ? 1 : 0), x, y)); }
  // tiendas lejanas en el horizonte, con una puerta encendida
  ex.puertas = [];
  for (const [x, w, a] of [[16, 22, 11], [44, 14, 8], [270, 18, 9], [302, 26, 13]]) ex.puertas.push(f_tienda(R, x, 142, w, a, x, true, P, true).puerta);
  // la arena del círculo: rodadas de pies, rizaduras, el reflejo de la luna
  for (let y = 142; y < 180; y++) for (let x = 0; x < 320; x++) { let v = 2.2 + (y - 142) / 38 * 2 + (R.vnoise(x * 0.06, y * 0.15) - 0.5) * 1 + (h(x, y, 3) - 0.5) * 0.4;
    if (h(Math.floor(x / 4), Math.floor(y / 2), 5) < 0.08) v -= 0.9; if (((y * 2 + Math.floor(x * 0.15)) % 9) === 0) v -= 0.4;
    v += 1.6 * Math.max(0, 1 - Math.abs(x - 156) / 70) * Math.max(0, 1 - (y - 142) / 12);
    { const dc = 147 + 2 * Math.sin(x * 0.045 + 1) + 1.5 * Math.sin(x * 0.13); if (y >= dc && y < dc + 1.2) v += 1.3; else if (y >= dc + 1.2 && y < dc + 4) v -= 0.5; }   // la cresta de una duna baja a la luz de la luna
    R.pset(x, y, f_tono(P.arenaN, v, x, y)); }
  // las rodadas del duelo: pisadas hondas con su borde de luna, más apretadas en el centro
  for (let k = 0; k < 40; k++) { const x = Math.round(100 + h(k, 5, 4) * 120 + Math.sin(k) * 6), y = Math.round(152 + h(k, 6, 4) * 22), w = 2 + (k % 2);
    R.linea(x - w, y, x + w, y, P.arenaN[1]); R.linea(x - w + 1, y - 1, x + w - 1, y - 1, P.arenaN[5]); }
  // piedras con su brillo de luna y su sombra larga hacia nosotros
  for (const [x, y, r] of [[48, 158, 3], [62, 172, 2], [262, 160, 3], [244, 174, 2], [96, 148, 1], [224, 150, 1]]) {
    R.disco(x, y, r, P.rocaN[2]); R.pset(x - 1, y - r, P.rocaN[5]); R.pset(x, y - r, P.rocaN[4]); R.linea(x - r, y + r, x + r, y + r + 1, P.arenaN[0]); }
  for (let k = 0; k < 24; k++) { const x = Math.round(70 + h(k, 1, 4) * 180), y = Math.round(152 + h(k, 2, 4) * 24); R.pset(x, y, P.arenaN[1]); R.pset(x + 1, y, P.arenaN[1]); R.pset(x, y - 1, P.arenaN[5]); }
}
// la cámara 'cerca' del duelo
function f_dueloCerca(R, t, o) {
  const P = f_P, ex = f_fijo(R, 'cerca', (e) => f_cercaFijo(R, P, e)), ag = f_lim(o.corro ?? 0.5);
  f_titilar(R, t, P, ex.estrellas);
  // velos de polvo que cruzan por delante de la luna, a tres velocidades (tramados, finos)
  for (let c = 0; c < 3; c++) { const y0 = 52 + c * 22, vel = [3, 6, 10][c];
    for (let k = 0; k < 2; k++) { const cx = ((h(k, c, 60) * 420 + t * vel) % 420) - 50, L = 30 + c * 10;
      for (let i = -L; i <= L; i++) for (let j = -1; j <= 1; j++) { const x = Math.round(cx + i + j * 3), y = y0 + j + Math.round(Math.sin(i * 0.05 + k) * 2); if (x < 0 || x > 319 || f_tranq(x, y)) continue;
        if (f_b(x, y) < (Math.abs(i) > L - 6 ? 0.25 : 0.5)) R.pset(x, y, f_mez(R.pget(x, y), P.velo[c], 0.55)); } } }
  for (let k = 0; k < ex.puertas.length; k++) { const [x, y] = ex.puertas[k]; R.pset(x, y - 2, Math.sin(t * 3 + k) > 0.3 ? P.fuego[4] : P.fuego[2]); }
  // nubes de polvo de tres tonos que pasan por arriba a distinta velocidad (detrás de nada: el cielo alto)
  if (!ex.techo) ex.techo = new Array(320).fill(64);
  f_nubes(R, t, ex.techo, 22, 56, P, true);
  // una bandada de aves de la noche, en cuña, que cruza delante de la luna
  for (let k = 0; k < 5; k++) { const fila = Math.ceil(k / 2), lado = k % 2 ? -1 : 1, x = Math.round(((t * 16) % 420) - 50 - fila * 6), y = Math.round(78 + Math.sin(t * 0.7) * 6 + fila * 4 * lado + Math.sin(t * 1.3 + k) * 1), a = Math.sin(t * 9 + k * 2) > 0 ? 1 : 0;
    if (x < 1 || x > 318) continue; R.pset(x, y, P.siluetaN); R.pset(x - 1, y - a, P.siluetaN); R.pset(x + 1, y - a, P.siluetaN); R.pset(x - 2, y - 1 + a, P.siluetaN); R.pset(x + 2, y - 1 + a, P.siluetaN); }
  // la arena que el aire arrastra a ras de suelo
  f_rachas(R, t, 0, 319, 150, 178, 8, P.arenaN[5], 77, 0.5);
  // el corro en contraluz, lejos, en el horizonte: siluetas que se recortan contra la luna y alzan los brazos
  for (let k = 0; k < 44; k++) { const x = 3 + Math.round(k * 7.3 + h(k, 1, 61) * 3), base = 143 + (k % 2), alto = 8 + Math.round(h(k, 2, 61) * 3);
    f_silueta(R, t, x, base, alto, k + 30, ag, x < 156); }
  // las dos antorchas de los lados con su luz
  f_charco(R, t, 26, 168, 52, 12, 1); f_charco(R, t, 294, 168, 52, 12, 2);
  f_antorcha(R, t, 25, 176, 58, 3); f_antorcha(R, t, 293, 176, 58, 4);
  return { encuadre: 'duelo', camara: 'cerca', suelo: 150, libre: [60, 260], hor: 142, luna: [156, 110, 42], antorchas: [[26, 112], [294, 112]], duelistas: [118, 172] };
}
// la paleta de los interiores: Caladan de noche (la piedra y la madera de caladan()), Arrakeen de noche (la arenisca, el
// bronce y la alfombra de ciudadela()) y la estación de roca de mañana
const g_P = pal({
  s00: '#16100e', s0: '#2a201c', s1: '#463830', s2: '#5e4c40', s3: '#78644f', s4: '#94805f', s5: '#ae9a76',
  viga: '#2a1c16', vigaL: '#4a3224', vigaS: '#1a120e',
  t0: '#2e2018', t1: '#4a3424', t2: '#634632', t3: '#7c5a40', t4: '#946e4e',
  tapiz: '#2e6a4a', tapizS: '#1e4a34', tapizL: '#4a8a62', oro: '#e8c060', oroS: '#a8803a',
  alf: '#2a5a40', alfS: '#1e4430', alfB: '#8a3a2a',
  hierro: '#24262c', hierroL: '#4a4e58', hierroS: '#16181c',
  cera: '#efe6cc', ceraL: '#fffaf0', ceraS: '#c8bc9c', mecha: '#2a1a10',
  fuego1: '#fff2a8', fuego2: '#ffc040', fuego3: '#f07820', fuego4: '#b83a18', llamaA: '#7a9ae8', humo: '#8a8078',
  nocheC: '#0c0a10', calido: '#ffb050',
  cn0: '#0e1218', cn1: '#161c24', cn2: '#1e2630', cn3: '#28323e', cn4: '#36424e', cn5: '#4a5864', mar0: '#14222a', mar1: '#1e3038', espuma: '#8a9ea4',
  gota: '#7a8c98', gotaL: '#aebcc6', rayo: '#e8f0ff', laca: '#0e0c10', lacaL: '#2a2630', lacaB: '#4a4450', lacaW: '#8a7a6a',
  arena: '#d8c49a',
  pL: '#ecd8b2', p: '#d6bc90', pM: '#c4a67c', pS: '#a28460', pD: '#7a6046', pK: '#3e3024',
  sL: '#b89e7e', s: '#9c8064', sM: '#8a6e56', sS: '#725c48', sD: '#54443a', sJ: '#62503e',
  bz: '#b88a3a', bzL: '#f0cc70', bzS: '#7a5422', bzD: '#4a3214',
  vd: '#2a4a3a', vdL: '#3e6a52', al: '#8a3a22', alL: '#b0542e', alS: '#5e2416', alO: '#d89a40',
  tap2: '#d0a040', tap3: '#2e3e6a', tap4: '#e0d0b0',
  n0: '#0a0e20', n1: '#141a36', n2: '#20284a', n3: '#2e3660', luna: '#f2eee2', lunaS: '#cfcac6', luz: '#fff2cc', luzS: '#f8dc98',
  e0: '#1a3a6a', e1: '#2a5ab0', e2: '#5a9ae8', e3: '#a8d4ff', e4: '#e4f4ff', nocheA: '#060812',
  roja: '#ff4a3a', rojaS: '#a02418', k: '#16100c', vidrio: '#0a1420', vidrioL: '#16283a',
  r0: '#24180f', r1: '#3a2a20', r2: '#54402f', r3: '#6e553e', r4: '#8a6a4c', r5: '#a8845e', r6: '#c4a074',
  du: '#e0b47a', duL: '#f0cc94', duS: '#c09062', duD: '#9a7450', mesa: '#b88a6a', mesaS: '#9a6e56',
  ci0: '#9ab4cc', ci1: '#b8c8d4', ci2: '#d8d4c8', ci3: '#ecd8b4', ci4: '#f8e2b0', sol: '#fff6d8',
  nu0: '#fbf0dc', nu1: '#e4d2bc', nu2: '#c4b4a8',
  m0: '#16191c', m1: '#262b30', m2: '#3a4148', m3: '#56606a', m4: '#7a8590', m5: '#a8b2ba',
  ox: '#7a3e22', oxL: '#a8603a', amar: '#e8b830', amarS: '#8a6a18', papel: '#d8c8a0', papelS: '#b0a07a',
  alarma: '#ff3424', alarmaL: '#ffb0a0', alarmaS: '#8a1410', verde: '#5ae08a', ambar: '#ffb030', agua: '#4a7a8a', aguaL: '#8ac0c8',
  nocheR: '#140c08', calidoR: '#fff0c8',
});

// umbral de la trama ordenada 4 × 4 en (x, y), entre 0 y 1
const g_BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

const g_u = (x, y) => g_BAY[((y & 3) << 2) | (x & 3)];

// un valor 0–1 de una opción que puede ser número o función de t
const g_val = (v, t) => Math.max(0, Math.min(1, typeof v === 'function' ? v(t) : v ?? 0));

// mezcla dos colores del lienzo (0xAABBGGRR): a = 0 deja c1, a = 1 da c2
function g_mez(c1, c2, a) {
  const r1 = c1 & 255, g1 = (c1 >>> 8) & 255, b1 = (c1 >>> 16) & 255;
  return (0xff000000 | (Math.round(b1 + (((c2 >>> 16) & 255) - b1) * a) << 16) | (Math.round(g1 + (((c2 >>> 8) & 255) - g1) * a) << 8) | Math.round(r1 + ((c2 & 255) - r1) * a)) >>> 0;
}

// tiñe un píxel ya pintado hacia c en la medida a (respeta el recorte)
function g_tin(R, x, y, c, a) { if (x < 0 || x > 319 || y < 0 || y > 179) return; R.pset(x, y, g_mez(R.pget(x, y), c, a)); }

// las capas fijas: se pintan una vez en un búfer de R.nuevo() y se copian en cada fotograma. dibuja(foto): foto() guarda
// lo pintado hasta ese momento, y la máscara m vale 1 donde aquello (el cielo de una ventana) sigue a la vista
const g_CAPAS = new Map();

function g_capa(R, clave, dibuja) {
  let c = g_CAPAS.get(clave);
  if (!c) {
    const b = R.nuevo(), prev = R.usar(b), m = new Uint8Array(320 * 180);
    let foto = null;
    dibuja(() => (foto = b.slice()));
    if (foto) for (let i = 0; i < m.length; i++) m[i] = b[i] === foto[i] ? 1 : 0;
    R.usar(prev); c = { b, m: foto ? m : null }; g_CAPAS.set(clave, c);
  }
  return c;
}

// la luz de un sitio sobre lo ya pintado: L(x, y) (1 = el color tal cual, 0 = noche cerrada): oscurece hacia noche y
// calienta lo que pasa de 1, a escalones de 1/8 con trama ordenada (el aspecto de pixel art); fuera(x, y) no se toca
function g_iluminar(R, L, noche, calido, fuera) {
  const B = R.buf;
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    if (fuera && fuera(x, y)) continue;
    const l = L(x, y), i = y * 320 + x, s = Math.max(0, Math.min(0.88, 1 - l)), q = Math.floor(s * 8 + g_u(x, y)) / 8;
    let c = B[i];
    if (q > 0) c = g_mez(c, noche, q);
    const w = Math.max(0, Math.min(0.4, (l - 1) * 0.55));
    if (w > 0) c = g_mez(c, calido, Math.floor(w * 8 + g_u(x, y)) / 8);
    B[i] = c;
  }
}

// sillares: hiladas de piedra con juntas, cada bloque con su tono, canto de luz arriba y sombra abajo, grano y alguna
// grieta; P = [junta, del más oscuro al más claro…]; o.base (tono medio), o.luz(x, y), o.alto, o.ancho, o.k, o.dentro
function g_sillares(R, x0, y0, x1, y1, P, o = {}) {
  const hb = o.alto ?? 8, wb = o.ancho ?? 16, k = o.k ?? 0, top = P.length - 1;
  for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) { const fila = Math.floor((y - y0) / hb), yy = (y - y0) % hb, des = (fila % 2) * (wb >> 1) + Math.floor(h(fila, k, 5) * 5);
    for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) { if (o.dentro && !o.dentro(x, y)) continue;
      const col = Math.floor((x - x0 + des) / wb), xx = (x - x0 + des) % wb, w = wb - 1 - Math.floor(h(col, fila, k + 2) * 3);
      if (yy === hb - 1 || xx >= w) { R.pset(x, y, P[0]); continue; }
      let n = (o.base ?? 2.1) + (h(col, fila, k) - 0.5) * 1.1 + (yy === 0 ? 0.9 : 0) + (xx === 0 ? 0.5 : 0) - (yy === hb - 2 ? 0.8 : 0) - (xx === w - 1 ? 0.5 : 0) + (h(x, y, k + 9) - 0.5) * 0.5 + (h(x >> 2, y >> 2, k + 11) - 0.5) * 0.4;
      if (h(col, fila, k + 7) > 0.9 && Math.abs(xx - wb * 0.5 - (yy - hb * 0.5)) < 0.8 && yy > 1 && yy < hb - 2) n -= 1.3;   // una grieta fina
      if (o.luz) n += o.luz(x, y);
      R.pset(x, y, P[Math.max(1, Math.min(top, Math.floor(n + g_u(x, y) - 0.5)))]); } }
}

// la llama de una vela: (x, y) = su base; s = escala; tiembla y se inclina con t (pie azul, corazón blanco, filo naranja)
function g_llama(R, x, y, t, s = 1, k = 0) {
  const P = g_P, f = Math.sin(t * 11 + k) + Math.sin(t * 17.3 + k * 2) * 0.6, alto = (7 + Math.sin(t * 7.1 + k) * 1.3 + f * 0.5) * s;
  for (let j = 0; j < alto; j++) { const u = j / alto, w = (u < 0.35 ? 1.3 + u * 3 : (1 - u) * 3.6) * s * 0.85, cx = x + f * 0.45 * s * u * u * 2;
    for (let i = -Math.ceil(w); i <= Math.ceil(w); i++) { if (Math.abs(i) > w + 0.2) continue; const borde = Math.abs(i) > w - 0.9;
      R.pset(Math.round(cx + i), Math.round(y - j), u < 0.16 * (2 - s * 0.5) && !borde ? P.llamaA : borde ? (u > 0.7 ? P.fuego4 : P.fuego3) : u > 0.72 ? P.fuego2 : P.fuego1); } }
  R.linea(Math.round(x), y + 1, Math.round(x), y + Math.max(1, Math.round(s)), P.mecha);
}

// un halo tramado de luz alrededor de (cx, cy), radio r, hacia c con fuerza a
function g_halo(R, cx, cy, r, c, a) {
  for (let y = Math.floor(cy - r); y <= cy + r; y++) for (let x = Math.floor(cx - r); x <= cx + r; x++) { const d = Math.hypot(x - cx, y - cy) / r; if (d >= 1) continue;
    const q = Math.floor((1 - d) * (1 - d) * a * 8 + g_u(x, y)) / 8; if (q > 0) g_tin(R, x, y, c, Math.min(0.8, q)); }
}

// la vela viva: llama, halo, humo que sube y se enrosca, motas que flotan en la luz y una polilla que ronda; s = escala
function g_vela(R, t, x, y, s = 1) {
  const P = g_P;
  g_halo(R, x, y - 4 * s, 15 * s, P.fuego2, 0.55); g_halo(R, x, y - 3 * s, 6 * s, P.fuego1, 0.7);
  for (let j = 0; j < 22 * s; j++) { const u = j / (22 * s), px = Math.round(x + Math.sin(t * 1.7 + j * 0.35) * u * 5 * s + u * 3), py = Math.round(y - 9 * s - j * 1.1);
    if (h(j, Math.floor(t * 6), 70) < 0.75) g_tin(R, px, py, P.humo, 0.45 * (1 - u)); }
  g_llama(R, x, y, t, s);
  for (let k = 0; k < 7; k++) { const a = t * (0.15 + h(k, 1, 71) * 0.2) + h(k, 2, 71) * 6.28, r = (10 + h(k, 3, 71) * 18) * s;
    const px = Math.round(x + Math.cos(a) * r), py = Math.round(y - 4 * s + Math.sin(a * 1.3) * r * 0.7); if (Math.sin(t * 2 + k) > -0.3) g_tin(R, px, py, P.fuego1, 0.55); }
  const a = t * 3.1, px = Math.round(x + Math.cos(a) * 9 * s + Math.sin(t * 7) * 2), py = Math.round(y - 6 * s + Math.sin(a * 1.4) * 6 * s), ala = Math.floor(t * 18) % 2;
  R.pset(px, py, P.hierroL); R.pset(px - 1, py - ala, P.ceraS); R.pset(px + 1, py - ala, P.ceraS);
}

// LA AGUJA DEL GOM JABBAR (exportada, para las escenas: en la mano de la reverenda madre, después de los actores): una
// aguja fina de metal de o.largo px (9 por omisión) desde (x, y) hacia dir (1 derecha, −1 izquierda), algo inclinada
// (o.caida px hacia abajo en la punta), con un destello que corre por ella y brilla en la punta (sin sangre)
export function g_aguja(R, x, y, t, dir = 1, o = {}) {
  const P = g_P, L = o.largo ?? 9, cae = o.caida ?? 2;
  for (let i = 0; i <= L; i++) { const px = Math.round(x + dir * i), py = Math.round(y + cae * i / L); R.pset(px, py, i < 2 ? P.bzS : i === Math.floor(((t * 6) % 1) * L) ? P.e4 : P.m5); if (i < L - 1) R.pset(px, py + 1, P.m2); }
  const px = Math.round(x + dir * L), py = Math.round(y + cae);
  if (Math.sin(t * 5) > 0.2) { R.pset(px + dir, py, P.e4); R.pset(px, py - 1, P.e3); R.pset(px, py + 1, P.e3); R.pset(px + dir * 2, py, P.e3); }
}
// el halcón de los Atreides (11 × 8)
const G_HALCON = ['....#.#....', '...#####...', '.#########.', '###########', '#.#######.#', '...#.#.#...', '....###....', '...#...#...'];

// las cifras de 3 × 5 de los indicadores
const G_DIG = ['111101101101111', '010110010010111', '111001111100111', '111001111001111', '101101111001001', '111100111001111', '111100111101111', '111001001001001', '111101111101111', '111101111001111'];

function g_cifras(R, s, x, y, c, e = 1, c2 = null) {
  for (let n = 0; n < s.length; n++) { const d = G_DIG[+s[n]]; if (!d) continue; for (let j = 0; j < 5; j++) for (let i = 0; i < 3; i++) if (d[j * 3 + i] === '1') { R.rect(x + n * 4 * e + i * e, y + j * e, x + n * 4 * e + i * e + e - 1, y + j * e + e - 1, c); if (c2 && e > 1) R.pset(x + n * 4 * e + i * e, y + j * e, c2); } }
}

const g_LV = [214, 78];   // la llama de la vela grande

const g_enVen = (x, y) => x >= 34 && x <= 62 && y <= 96 && (y >= 44 || Math.hypot(x + 0.5 - 48.5, y + 0.5 - 44) <= 14.5);

const g_enPuerta = (x, y) => x >= 248 && x <= 282 && y <= 149 && (y >= 92 || Math.hypot(x + 0.5 - 265.5, y + 0.5 - 92) <= 17.5);

const g_luzPrueba = (x, y, k) => k * 1.62 * Math.exp(-Math.hypot(x - g_LV[0], (y - g_LV[1]) * 1.2) / 95) + 0.24 - (y < 13 ? 0.12 : 0);

function g_pruebaFijo(R, k) {
  const { pset, rect, linea, poligono, disco } = R, P = g_P, ST = [P.s00, P.s0, P.s1, P.s2, P.s3, P.s4, P.s5], osc = (a) => (x, y) => g_mez(R.pget(x, y), P.s00, a);
  // el muro de sillares (la luz de la vela se pone al final, para toda la sala a la vez)
  g_sillares(R, 0, 12, 319, 136, ST, { alto: 9, ancho: 19, k: 510, base: 3.1 });
  // manchas de humedad que bajan de la ventana y el hollín de siglos sobre la vela
  for (let y = 98; y < 136; y++) for (let x = 28; x < 70; x++) if (h(x >> 1, 3, 511) < 0.4 && h(x, y >> 2, 512) < 0.6 - (y - 98) / 70) pset(x, y, g_mez(R.pget(x, y), P.s00, 0.3));
  for (let y = 12; y < 66; y++) for (let x = 186; x < 244; x++) { const d = Math.hypot(x - 214, (y - 14) * 1.3); if (d < 32 && g_u(x, y) < (1 - d / 32) * 0.8) pset(x, y, g_mez(R.pget(x, y), P.s00, 0.4)); }
  // las vigas del techo, con sus cabezas que asoman del muro
  for (let y = 0; y < 11; y++) for (let x = 0; x < 320; x++) pset(x, y, h(x >> 2, y, 513) < 0.22 ? P.vigaS : (y === 1 || h(x >> 3, y, 514) > 0.93) ? P.vigaL : P.viga);
  rect(0, 11, 319, 12, P.vigaS);
  for (let x = 4; x < 320; x += 46) { rect(x, 0, x + 8, 17, P.vigaS); rect(x + 1, 0, x + 7, 15, P.viga); rect(x + 1, 0, x + 1, 15, P.vigaL); rect(x + 2, 14, x + 6, 15, P.vigaS); for (let y = 2; y < 14; y += 4) pset(x + 4, y, P.vigaS); }
  // el zócalo
  rect(0, 136, 319, 141, P.s2); rect(0, 136, 319, 136, P.s5); rect(0, 137, 319, 137, P.s3); rect(0, 141, 319, 141, P.s00); for (let x = 0; x < 320; x += 23) linea(x, 138, x, 140, P.s0);
  // el suelo de losas en perspectiva (hiladas al tresbolillo), con su desgaste
  for (let y = 142; y < 180; y++) { const zz = 1400 / (y - 40), fila = Math.floor(zz), junta = Math.floor(1400 / (y - 41)) !== fila;
    for (let x = 0; x < 320; x++) { const X = (x - 160) * zz / 230 + (fila % 2) * 0.5, col = Math.floor(X), fx = X - col;
      if (junta || fx < zz / 230) { pset(x, y, P.s00); continue; }
      const n = 3.1 + (h(col, fila, 515) - 0.5) * 1.3 + (h(x, y, 516) - 0.5) * 0.9 + (fx < 2 * zz / 230 ? 0.7 : 0) - (h(x >> 2, y >> 1, 517) > 0.9 ? 1 : 0);
      pset(x, y, ST[Math.max(1, Math.min(5, Math.floor(n + g_u(x, y) - 0.5)))]); } }
  // la alfombra verde de cenefa roja y oro, en perspectiva, con flecos a los lados
  for (let y = 147; y < 178; y++) for (let x = 78; x < 245; x++) { const ex = (x - 161) / 80, ey = (y - 162) / 14, e = ex * ex + ey * ey; if (e > 1) continue;
    const c = e > 0.88 ? (e > 0.96 ? P.alfB : ((x + y) % 4 < 2 ? P.oro : P.alfB)) : e > 0.8 ? P.alfS : Math.abs(e - 0.42) < 0.035 ? P.oroS : e < 0.1 ? (((x + y) & 1) ? P.alfB : P.oroS) : ((x >> 2) + (y >> 1)) % 7 === 0 ? P.tapizL : P.alf;
    pset(x, y, c); }
  for (let y = 158; y < 167; y++) { pset(80 - (y & 1), y, P.oroS); pset(242 + (y & 1), y, P.oroS); }
  // la ventana: jamba honda (la cara que mira a la vela, más clara), el cielo de tormenta y el mar (lo vivo va encima)
  for (let y = 24; y <= 100; y++) for (let x = 26; x <= 70; x++) { if (g_enVen(x, y)) { const u = (y - 30) / 52;
      pset(x, y, y >= 84 ? (g_u(x, y) < 0.5 ? P.mar0 : P.mar1) : [P.cn0, P.cn1, P.cn2, P.cn3][Math.max(0, Math.min(3, Math.floor(u * 3.6 + g_u(x, y) - 0.3)))]); continue; }
    const d = Math.hypot(x + 0.5 - 48.5, y + 0.5 - 44); if ((y >= 44 && x >= 29 && x <= 67) || (y < 44 && d <= 19.5)) {
      const dov = y < 44 ? Math.floor((Math.atan2(y + 0.5 - 44, x + 0.5 - 48.5) + Math.PI) / (Math.PI / 7)) : Math.floor((y - 44) / 8);
      const borde = (y < 44 ? Math.abs(((Math.atan2(y + 0.5 - 44, x + 0.5 - 48.5) + Math.PI) / (Math.PI / 7)) % 1) < 0.08 : (y - 44) % 8 === 7) || d > 18.8 && y < 44 || (y >= 44 && (x === 29 || x === 67));
      pset(x, y, borde ? P.s0 : x < 49 ? (dov % 2 ? P.s5 : P.s4) : (dov % 2 ? P.s2 : P.s1)); } }
  rect(26, 96, 70, 100, P.s3); rect(26, 96, 70, 96, P.s5); rect(26, 101, 70, 102, P.s00); for (let x = 27; x < 70; x += 3) if (h(x, 1, 518) < 0.4) pset(x, 98, P.s2);
  // el arcón de madera con flejes de hierro bajo la ventana, y encima un paño doblado y un cuenco de peltre
  rect(26, 124, 68, 149, P.t1); rect(26, 124, 68, 128, P.t3); rect(26, 124, 68, 124, P.t4); rect(26, 129, 68, 129, P.t0);
  for (let y = 130; y < 149; y++) for (let x = 27; x < 68; x++) if (Math.sin(x * 0.9 + y * 0.15 + Math.sin(y * 0.3)) > 0.9) pset(x, y, P.t0); else if (h(x, y, 519) > 0.94) pset(x, y, P.t2);
  for (const x of [30, 46, 62]) { rect(x, 124, x + 2, 149, P.hierro); rect(x, 124, x, 149, P.hierroL); pset(x + 1, 127, P.hierroL); pset(x + 1, 145, P.hierroL); }
  rect(44, 132, 50, 137, P.hierro); rect(45, 133, 49, 136, P.hierroL); pset(47, 135, P.k); rect(26, 149, 68, 150, P.s00);
  rect(30, 119, 42, 123, P.tapizS); rect(30, 119, 42, 119, P.tapizL); rect(31, 121, 41, 121, P.oroS);
  disco(56, 121, 4, P.hierroL); rect(52, 117, 60, 120, P.hierroS); rect(53, 117, 59, 117, P.gotaL); pset(53, 121, P.gotaL);
  // la sombra de la silla en el muro (la vela queda a la derecha) y la silla de respaldo alto, de roble tallado
  poligono([[58, 84], [80, 84], [86, 148], [52, 148]], osc(0.45));
  const SX = 74;
  for (const x of [SX, SX + 22]) { rect(x, 84, x + 3, 148, P.t1); rect(x, 84, x, 148, P.t3); rect(x + 3, 84, x + 3, 148, P.t0); disco(x + 1.5, 82, 2.6, P.t2); pset(x + 1, 81, P.t4); pset(x + 1, 79, P.t3); }
  rect(SX + 3, 85, SX + 22, 90, P.t2); rect(SX + 3, 85, SX + 22, 85, P.t4); rect(SX + 3, 90, SX + 22, 90, P.t0); for (let x = SX + 4; x < SX + 22; x += 3) { pset(x, 87, P.t0); pset(x + 1, 88, P.t3); }
  rect(SX + 4, 92, SX + 21, 122, P.tapizS); rect(SX + 5, 93, SX + 20, 121, P.tapiz); rect(SX + 5, 93, SX + 6, 121, P.tapizS); rect(SX + 18, 93, SX + 20, 121, P.tapizL);
  for (let y = 95; y < 121; y += 5) for (let x = SX + 7; x < SX + 20; x += 5) pset(x + ((y / 5) % 2) * 2, y, P.oroS);
  rect(SX - 2, 122, SX + 27, 126, P.t2); rect(SX - 2, 122, SX + 27, 122, P.t4); rect(SX - 1, 123, SX + 26, 124, P.tapizL); rect(SX - 2, 127, SX + 27, 127, P.t0);
  rect(SX - 1, 128, SX + 26, 131, P.t1); for (let x = SX; x < SX + 26; x += 4) { pset(x, 129, P.t3); pset(x + 1, 130, P.t0); }
  for (const x of [SX - 2, SX + 25]) { rect(x, 128, x + 2, 148, P.t1); rect(x + 2, 128, x + 2, 148, P.t3); rect(x - 1, 147, x + 3, 148, P.t0); }
  rect(SX, 140, SX + 24, 141, P.t0); rect(SX, 140, SX + 24, 140, P.t2);
  // el tapiz del halcón: barra de hierro con remates, verde de los Atreides con cenefa de oro, pliegues
  rect(97, 21, 143, 23, P.hierro); rect(97, 21, 143, 21, P.hierroL); disco(96, 22, 2, P.oroS); disco(144, 22, 2, P.oroS);
  for (let y = 24; y < 98; y++) for (let x = 101; x <= 139; x++) { const borde = x < 104 || x > 136 || y < 27 || y > 94, pl = Math.sin((x - 101) * 0.8) * 0.35, sh = 0.2 + (x - 101) / 50 + pl;
    let c = borde ? ((x + y) % 3 === 0 ? P.oroS : P.oro) : sh > 0.78 ? P.tapizL : sh < 0.3 ? P.tapizS : P.tapiz;
    const fx = (x - 109) >> 1, fy = (y - 46) >> 1; if (!borde && x >= 109 && y >= 46 && fx < 11 && fy < 8 && G_HALCON[fy][fx] === '#') c = sh < 0.3 ? P.oroS : P.oro;
    if (!borde && (y === 35 || y === 85) && x % 2) c = P.oroS;
    pset(x, y, c); }
  // el pedestal de piedra (capitel, fuste estriado, basa) con su sombra larga hacia la izquierda, y la caja negra
  poligono([[150, 148], [170, 148], [136, 158], [104, 158]], osc(0.5)); poligono([[152, 146], [168, 146], [150, 152], [126, 152]], osc(0.3));
  rect(149, 146, 171, 150, P.s3); rect(149, 146, 171, 146, P.s5); rect(149, 150, 171, 150, P.s00); rect(149, 147, 150, 150, P.s1); rect(169, 147, 171, 149, P.s4);
  for (let x = 152; x < 170; x += 4) { pset(x, 148, P.s2); pset(x + 1, 148, P.s4); }
  g_cajaChica(R);
  // el candelero de pie de hierro forjado (trípode, nudos, plato) y la vela grande, con chorreones y su charco de cera
  const VX = g_LV[0];
  linea(VX - 9, 150, VX - 1, 141, P.hierro); linea(VX + 9, 150, VX + 1, 141, P.hierro); linea(VX - 8, 150, VX, 142, P.hierroL); linea(VX, 150, VX, 141, P.hierro);
  for (const x of [VX - 10, VX + 9]) rect(x, 150, x + 1, 150, P.hierroS);
  rect(VX - 1, 104, VX + 1, 141, P.hierro); rect(VX - 1, 104, VX - 1, 141, P.hierroL);
  for (const y of [114, 128]) { disco(VX, y, 2.4, P.hierro); pset(VX - 1, y - 1, P.hierroL); }
  rect(VX - 9, 102, VX + 9, 104, P.hierro); rect(VX - 9, 102, VX + 9, 102, P.hierroL); pset(VX - 10, 101, P.hierroL); pset(VX + 10, 101, P.hierroL);
  rect(VX - 7, 101, VX + 7, 101, P.ceraS);
  rect(VX - 5, 84, VX + 5, 100, P.cera); rect(VX - 5, 84, VX - 4, 100, P.ceraS); rect(VX + 4, 84, VX + 5, 100, P.ceraS); rect(VX - 3, 84, VX + 3, 85, P.ceraL); rect(VX - 2, 85, VX + 2, 85, P.fuego2);
  for (const [dx, L] of [[-5, 7], [-2, 4], [3, 10], [5, 5]]) { linea(VX + dx, 85, VX + dx, 85 + L, P.ceraL); pset(VX + dx, 86 + L, P.cera); }
  disco(VX - 8, 101, 1.2, P.cera);
  // la puerta del fondo: jamba de dovelas claras y, detrás, el pasillo con su antorcha (la hoja va en cada fotograma)
  g_sillares(R, 248, 70, 282, 133, [P.s00, P.s0, P.s1, P.s2, P.s3], { alto: 7, ancho: 13, k: 520, base: 2.2, dentro: g_enPuerta, luz: (x, y) => 1.3 * Math.exp(-Math.hypot(x - 270, y - 100) / 14) });
  for (let y = 134; y < 150; y++) for (let x = 248; x <= 282; x++) pset(x, y, (y - 134) % 5 === 4 ? P.s00 : y < 140 ? P.s1 : P.s2);
  rect(268, 100, 271, 108, P.t1); rect(267, 98, 272, 99, P.hierro);
  for (let y = 66; y <= 150; y++) for (let x = 242; x <= 288; x++) { if (g_enPuerta(x, y)) continue; const d = Math.hypot(x + 0.5 - 265.5, y + 0.5 - 92);
    if ((y >= 92 && x >= 243 && x <= 287) || (y < 92 && d <= 22.5)) { const an = Math.atan2(y + 0.5 - 92, x + 0.5 - 265.5), dv = y < 92 ? (an + Math.PI) / (Math.PI / 6) : (y - 92) / 9;
      const borde = (dv % 1) < (y < 92 ? 0.06 : 0.12) || (y < 92 && d > 21.8) || (y >= 92 && (x === 243 || x === 287));
      pset(x, y, borde ? P.s0 : x < 266 ? (Math.floor(dv) % 2 ? P.s5 : P.s4) : (Math.floor(dv) % 2 ? P.s3 : P.s2)); } }
  rect(244, 149, 286, 150, P.s1);
  // a la derecha, la repisa con rollos de pergamino, el reloj de arena (corre en cada fotograma) y tarros
  for (const y of [100, 124]) { rect(290, y, 319, y + 2, P.t2); rect(290, y, 319, y, P.t4); rect(290, y + 3, 319, y + 3, P.s00); linea(292, y + 3, 296, y + 7, P.hierro); linea(316, y + 3, 312, y + 7, P.hierro); }
  for (const [x, y, w] of [[292, 95, 12], [293, 91, 10], [305, 96, 8]]) { rect(x, y, x + w, y + 4, P.ceraS); rect(x, y, x + w, y, P.cera); rect(x, y + 4, x + w, y + 4, P.papelS); disco(x, y + 2, 2.2, P.cera); pset(x, y + 2, P.papelS); rect(x + 4, y, x + 5, y + 4, P.alfB); }
  rect(310, 86, 318, 87, P.t3); rect(310, 99, 318, 99, P.t3); linea(311, 88, 311, 98, P.t2); linea(317, 88, 317, 98, P.t2);
  for (const [x, w, c] of [[292, 6, P.alfB], [300, 5, P.tapiz], [307, 7, P.t3], [315, 4, P.hierroL]]) { rect(x, 114, x + w - 1, 123, c); rect(x + 1, 112, x + w - 2, 113, c); rect(x, 114, x, 123, g_mez(c, P.ceraL, 0.3)); rect(x + 1, 111, x + w - 2, 111, P.ceraS); }
  // las anillas de hierro del muro y un aplique apagado
  for (const [x, y] of [[178, 92], [236, 92]]) { rect(x - 1, y, x + 1, y + 1, P.hierro); for (let a = 0; a < 6.28; a += 0.5) pset(Math.round(x + Math.cos(a) * 3), Math.round(y + 5 + Math.sin(a) * 3), P.hierro); }
  // la luz de la vela sobre toda la sala (menos la ventana, que es de fuera)
  g_iluminar(R, (x, y) => g_luzPrueba(x, y, k), P.nocheC, P.calido, g_enVen);
}

// la caja negra pequeña sobre el pedestal (plano general): laca con grabados, la boca a la izquierda, filo de luz de la vela
function g_cajaChica(R) {
  const { rect, pset, poligono } = R, P = g_P;
  poligono([[152, 133], [167, 133], [169, 136], [154, 136]], (x, y) => (y === 133 ? P.lacaB : x > 162 ? P.lacaW : P.lacaL));
  poligono([[151, 133], [154, 136], [154, 146], [151, 143]], P.laca);
  rect(154, 136, 168, 145, P.laca); rect(154, 136, 168, 136, P.lacaB); rect(168, 136, 168, 145, P.lacaW); rect(167, 137, 167, 145, P.lacaB);
  rect(156, 138, 166, 143, P.lacaL); rect(157, 139, 165, 142, P.laca); rect(160, 140, 162, 141, P.lacaL);
  rect(151, 137, 153, 141, P.k); pset(152, 139, P.fuego4);
}

function g_prueba(R, t, o) {
  const P = g_P, fl = Math.sin(t * 9.3) * 0.5 + Math.sin(t * 15.1) * 0.3 + Math.sin(t * 3.7) * 0.4;
  const i = fl > 0.32 ? 2 : fl < -0.32 ? 0 : 1, K = [0.88, 1, 1.12];
  R.copiar(g_capa(R, 'g-prueba-' + i, () => g_pruebaFijo(R, K[i])).b);
  const rayo = g_ventanaTormenta(R, t, o.lluvia ?? 1);
  // con el relámpago, la luz fría entra por la ventana y cae sobre el suelo
  if (rayo) for (let y = 97; y < 180; y++) { const x0 = Math.round(34 + (y - 97) * 0.55), x1 = Math.round(64 + (y - 97) * 0.95); for (let x = x0; x <= x1; x++) if (g_u(x, y) < 0.55) g_tin(R, x, y, P.rayo, 0.22); }
  // los flecos del tapiz que se mecen con la corriente de la ventana
  for (let x = 102; x <= 138; x += 2) { const sw = Math.round(Math.sin(t * 1.4 + x * 0.25) * 0.9); R.linea(x, 98, x + sw, 100 + (x % 3), g_mez(P.oroS, P.nocheC, 0.4)); }
  // el reloj de arena: el chorrito que cae, la arena que baja arriba y crece abajo
  { const u = (t * 0.05) % 1; for (let j = 0; j < 4; j++) { const w = 3 - j; R.rect(314 - w, 89 + j, 314 + w, 89 + j, j < 4 - Math.round(u * 4) ? P.vidrio : g_mez(P.arena, P.nocheC, 0.35)); R.rect(314 - j, 98 - j, 314 + j, 98 - j, j < Math.round(u * 4) + 1 ? g_mez(P.arena, P.nocheC, 0.35) : P.vidrio); }
    R.pset(314, 93 + (Math.floor(t * 8) % 2), g_mez(P.arena, P.nocheC, 0.2)); R.pset(314, 94, g_mez(P.arena, P.nocheC, 0.35)); }
  const ab = g_val(o.puerta, t);
  g_hojaPuerta(R, t, ab);
  // la cera que cae despacio por la vela
  { const u = (t * 0.12) % 1; R.pset(g_LV[0] - 3, Math.round(86 + u * 13), P.ceraL); }
  g_vela(R, t, g_LV[0], g_LV[1], 1.3);
  return { encuadre: 'prueba', camara: 'general', suelo: 150, libre: [60, 240], caja: [151, 133, 169, 145], boca: [151, 139], escabel: [149, 146, 171, 150],
    vela: g_LV, candelero: [205, 84, 223, 150], silla: [72, 79, 101, 148], asiento: 122, ventana: [34, 30, 62, 96], tapiz: [97, 21, 144, 101], arcon: [26, 124, 68, 150],
    puerta: { hueco: [248, 74, 282, 149], suelo: 150, abierta: ab }, repisa: [290, 86, 319, 127], alfombra: [81, 148, 241, 176] };
}

// la tormenta que se ve por la ventana de la sala de la prueba (nubes a tres velocidades, el mar con espuma, el faro,
// la lluvia, el relámpago, el emplomado y las gotas que resbalan); devuelve true mientras brilla el relámpago
function g_ventanaTormenta(R, t, ll) {
  const P = g_P, { pset } = R;
  R.recorte([34, 29, 62, 96]);
  for (let c = 0; c < 3; c++) for (let k = 0; k < 3; k++) { const cx = 14 + ((h(k, c, 520) * 70 + t * (1.5 + c * 2.2)) % 70), cy = 36 + c * 10 + h(k, c, 521) * 8, rx = 9 + c * 4, ry = 3 + c;
    for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.max(34, Math.floor(cx - rx)); x <= Math.min(62, cx + rx); x++) { const e = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 + (h(x, y, 522) - 0.5) * 0.3;
      if (e < 1 && y < 84 && g_enVen(x, y)) pset(x, y, y < cy - ry * 0.35 ? [P.cn3, P.cn4, P.cn5][c] : [P.cn1, P.cn2, P.cn3][c]); } }
  for (let k = 0; k < 7; k++) { const x = 34 + Math.floor((h(k, 1, 523) * 40 + t * (4 + k % 3)) % 30), y = 85 + (k % 5) * 2; if (Math.sin(t * 2 + k * 1.7) > 0.2) { pset(x, y, P.espuma); pset(x + 1, y, P.cn5); } }
  if ((t % 3.2) < 0.5) { pset(58, 81, P.fuego1); pset(57, 81, P.fuego2); pset(59, 81, P.fuego2); } pset(58, 82, P.hierroL); pset(58, 83, P.hierroL);
  const u = t % 7.3, rayo = u < 0.09 || (u > 0.2 && u < 0.27);
  if (rayo) { for (let y = 29; y < 97; y++) for (let x = 34; x <= 62; x++) if (g_enVen(x, y) && g_u(x, y) < 0.6) pset(x, y, g_mez(R.pget(x, y), P.rayo, 0.45));
    let x = 44 + Math.floor(h(Math.floor(t / 7.3), 1, 524) * 12); for (let y = 30; y < 82; y++) { x += h(y, Math.floor(t / 7.3), 525) < 0.33 ? -1 : h(y, 3, 525) > 0.7 ? 1 : 0; pset(x, y, P.rayo); if (y % 9 === 0) { pset(x + 1, y + 1, P.e3); pset(x + 2, y + 2, P.e3); } } }
  const n = Math.round(30 * ll); for (let k = 0; k < n; k++) { const y = 29 + ((h(k, 2, 526) * 80 + t * (90 + h(k, 3, 526) * 40)) % 70), x = 34 + ((h(k, 1, 526) * 40 + (y - 29) * 0.3) % 30);
    for (let j = 0; j < 4; j++) { const px = Math.round(x - j * 0.3), py = Math.round(y - j); if (g_enVen(px, py)) pset(px, py, j < 1 ? P.gotaL : P.cn5); } }
  for (let y = 29; y < 97; y++) for (let x = 34; x <= 62; x++) if (g_enVen(x, y) && (((x - 48 + y) % 7 === 0) || ((x - 48 - y + 700) % 7 === 0))) pset(x, y, P.hierroS);
  R.rect(48, 30, 49, 96, P.hierro); R.rect(48, 30, 48, 96, P.hierroL); R.rect(34, 63, 62, 64, P.hierro); R.rect(34, 63, 62, 63, P.hierroL);
  for (let k = 0; k < 5; k++) { const per = 4 + h(k, 4, 527) * 3, v = ((t + k * 1.3) % per) / per, x = 36 + Math.round(h(k, 3, 527) * 24), y = Math.round(40 + h(k, 5, 527) * 20 + (v < 0.4 ? v * 15 : 6 + (v - 0.4) * 80));
    if (y < 95 && g_enVen(x, y)) { pset(x, y, P.gotaL); pset(x, y + 1, P.gota); if (g_enVen(x, y - 1)) pset(x, y - 1, P.cn4); } }
  R.recorte(null);
  return rayo;
}

// la hoja de la puerta de la sala (tablas, flejes y la argolla): ab 0 cerrada, 1 abierta hacia dentro (se estrecha y
// deja ver el pasillo, con la antorcha que tiembla al fondo)
function g_hojaPuerta(R, t, ab) {
  const P = g_P;
  if (ab > 0.02) { R.recorte([248, 74, 282, 149]); g_llama(R, 269.5, 97, t, 0.9, 3); g_halo(R, 269.5, 94, 12, P.fuego2, 0.4); R.recorte(null); }
  const w = Math.max(3, Math.round(34 * (1 - ab * 0.85)));
  for (let x = 248; x <= 248 + w; x++) { const sx = (x - 248) / w * 34, cae = Math.round(ab * 5 * (x - 248) / w);
    for (let y = 74 + cae; y <= 149 - Math.round(cae * 0.4); y++) { const ys = y - cae; if (!g_enPuerta(248 + Math.min(34, Math.round(sx)), Math.min(149, ys))) continue;
      const tabla = Math.floor(sx / 6.8), bt = sx - tabla * 6.8; let c = bt < 0.9 ? P.t0 : (h(tabla, ys >> 3, 530) < 0.5 ? P.t2 : P.t1);
      if (bt > 1 && bt < 2.1 && ab < 0.3) c = P.t3; if (Math.sin(ys * 0.7 + tabla * 3) > 0.92) c = P.t0;
      if ([90, 116, 140].some((f) => ys >= f && ys <= f + 2)) c = ys === 90 || ys === 116 || ys === 140 ? P.hierroL : P.hierro;
      if (ab > 0.02) c = g_mez(c, P.nocheC, 0.25 + ab * 0.2);
      R.pset(x, y, c); } }
  if (ab < 0.3) { R.pset(276, 113, P.hierroL); for (let a = 0; a < 6.28; a += 0.45) R.pset(Math.round(276 + Math.cos(a) * 3), Math.round(118 + Math.sin(a) * 3), P.hierro); R.pset(277, 121, P.hierroL); }
}

// la cortina verde de terciopelo del borde izquierdo (por delante de los personajes), con su alzapaño de oro; se mece
function g_cortina(R, t) {
  const P = g_P;
  for (let y = 0; y < 180; y++) { const sw = Math.sin(t * 0.9 + y * 0.03) * 1.2, ancho = y < 96 ? 12 : y < 110 ? 8 + Math.abs(y - 103) * 0.5 : 11 + Math.min(3, (y - 110) * 0.05);
    for (let x = 0; x <= ancho + sw; x++) { const pl = Math.sin(x * 1.1 + y * 0.02 + t * 0.6), luz = 0.55 - (y < 20 ? 0.2 : 0);
      R.pset(x, y, x >= ancho + sw - 1 ? P.k : pl > 0.5 ? g_mez(P.tapizL, P.nocheC, 1 - luz) : pl < -0.4 ? g_mez(P.tapizS, P.nocheC, 0.6) : g_mez(P.tapiz, P.nocheC, 1 - luz)); } }
  for (let x = 0; x < 13; x++) { R.pset(x, 101 + (x & 1), P.oroS); R.pset(x, 103, g_mez(P.oro, P.nocheC, 0.3)); R.pset(x, 104, P.oroS); }
  R.linea(12, 104, 14, 112, P.oroS); R.pset(14, 113, P.oro);
}

const g_LC = [245, 46];   // la llama de la vela, de cerca

const g_luzCaja = (x, y, k) => k * 1.75 * Math.exp(-Math.hypot(x - g_LC[0], (y - g_LC[1]) * 1.1) / 120) + 0.16;

// la boca de la caja, en su cara izquierda: x 122–132, arriba 98 + 0,857·(x − 122), 14 px de alto
const g_enBoca = (x, y) => x >= 122 && x <= 132 && y >= 98 + (x - 122) * 0.857 && y <= 112 + (x - 122) * 0.857;

function g_cajaCercaFijo(R, k) {
  const { pset, rect, linea, poligono, disco } = R, P = g_P, ST = [P.s00, P.s0, P.s1, P.s2, P.s3, P.s4, P.s5];
  g_sillares(R, 0, 0, 319, 131, ST, { alto: 14, ancho: 30, k: 540, base: 3.1 });
  for (let y = 0; y < 60; y++) for (let x = 210; x < 280; x++) { const d = Math.hypot(x - 245, (y - 8) * 1.2); if (d < 40 && g_u(x, y) < (1 - d / 40) * 0.8) pset(x, y, g_mez(R.pget(x, y), P.s00, 0.35)); }
  // el zócalo de piedra al pie del muro (de la pared al suelo, detrás de la losa): moldura con su canto de luz, losetas
  // con juntas y desconchones, y la sombra del rincón; así no queda ningún hueco entre el muro y el suelo
  for (let y = 124; y < 146; y++) for (let x = 0; x < 320; x++) { const f = (x + (y > 133 ? 20 : 0)) % 40, q = h(x >> 1, y >> 1, 543);
    let c = y < 126 ? (y === 124 ? P.s5 : P.s4) : y < 128 ? P.s1 : y < 134 ? (q < 0.2 ? P.s2 : P.s3) : y === 134 ? P.s1 : (q < 0.25 ? P.s1 : P.s2);
    if (y >= 128 && y !== 134 && (f === 0)) c = P.s00; if (y >= 128 && y !== 134 && f === 1) c = P.s4;
    if (q > 0.97 && y > 128) c = P.s0; if (y > 141) c = g_mez(c, P.s00, (y - 141) * 0.15); pset(x, y, c); }
  // el tapiz del halcón a la izquierda (se ve un ala y la cenefa), con su barra
  rect(0, 23, 60, 25, P.hierro); rect(0, 23, 60, 23, P.hierroL); disco(61, 24, 2.5, P.oroS);
  for (let y = 26; y < 122; y++) for (let x = 0; x <= 56; x++) { const borde = x > 50 || y > 116 || y < 30, pl = Math.sin(x * 0.45) * 0.35, sh = 0.3 + x / 70 + pl;
    let c = borde ? ((x + y) % 3 === 0 ? P.oroS : P.oro) : sh > 0.8 ? P.tapizL : sh < 0.32 ? P.tapizS : P.tapiz;
    const fx = Math.floor((x + 8) / 3), fy = Math.floor((y - 52) / 3); if (!borde && y >= 52 && fx < 11 && fy < 8 && G_HALCON[fy][fx] === '#') c = sh < 0.32 ? P.oroS : P.oro;
    if (!borde && (y === 42 || y === 104) && x % 2) c = P.oroS;
    pset(x, y, c); }
  // una hornacina a la derecha de la vela con un reloj de arena (la arena corre en cada fotograma) y una llave de hierro
  for (let y = 66; y <= 108; y++) for (let x = 278; x <= 310; x++) { const den = y > 78 || Math.hypot(x - 294, y - 78) < 16.5; if (!den) continue; const ar = Math.hypot(x - 294, y - 78) > 15.5 && y <= 78;
    pset(x, y, y >= 106 ? (y === 106 ? P.s5 : P.s2) : x < 281 || ar ? P.s4 : x > 307 ? P.s1 : P.s00); }
  rect(286, 82, 302, 84, P.bzD); rect(286, 82, 302, 82, P.bz); rect(286, 102, 302, 105, P.bzD); rect(286, 102, 302, 102, P.bz); for (const x of [287, 301]) rect(x, 85, x + 1, 101, P.bzS);
  for (let y = 85; y <= 101; y++) { const w = Math.max(1, Math.round(Math.abs(y - 93) * 0.6)); for (let x = 294 - w; x <= 294 + w; x++) pset(x, y, x === 294 - w ? P.ceraL : P.vidrioL); }
  linea(282, 104, 285, 99, P.hierroL); disco(285, 98, 1.5, P.hierro);
  // la losa del pedestal (cara de arriba en perspectiva, moldura y canto) y el fuste estriado; abajo, el suelo
  for (let y = 146; y < 180; y++) for (let x = 0; x < 320; x++) { const X = (x - 160) * (1400 / (y - 40)) / 230, c = Math.floor(X), f = X - c; pset(x, y, f < 0.05 || (y - 146) % 11 === 10 ? P.s00 : h(c, Math.floor((y - 146) / 11), 541) < 0.5 ? P.s1 : P.s2); }
  for (let y = 146; y < 180; y++) for (let x = 112; x <= 208; x++) { const f = (x - 112) % 12; pset(x, y, f === 0 ? P.s0 : f < 3 ? P.s2 : f > 9 ? P.s4 : P.s3); }
  rect(112, 146, 208, 148, P.s1);
  poligono([[96, 132], [268, 132], [276, 140], [86, 140]], (x, y) => (y === 132 ? P.s5 : h(x >> 1, y, 542) > 0.9 ? P.s2 : x > 200 ? P.s5 : P.s4));
  rect(86, 140, 276, 143, P.s3); rect(86, 140, 276, 140, P.s5); rect(88, 144, 274, 146, P.s2); rect(86, 143, 276, 143, P.s1); rect(88, 146, 274, 146, P.s0);
  // la sombra de la caja sobre la losa (hacia la izquierda: la vela está a la derecha)
  poligono([[118, 133], [134, 136], [128, 139], [96, 139]], (x, y) => g_mez(R.pget(x, y), P.s00, 0.5));
  // un cuenco de bronce con agua en la losa (el rito) y un paño negro doblado
  for (let y = 128; y <= 135; y++) for (let x = 94; x <= 112; x++) { const e = ((x - 103) / 9) ** 2 + ((y - 131) / 4) ** 2; if (e > 1) continue; pset(x, y, y < 130 ? (e > 0.7 ? P.bzL : (x + Math.floor(y / 2)) % 4 ? P.agua : P.aguaL) : x < 103 ? P.bzS : P.bz); }
  rect(212, 130, 226, 134, P.laca); rect(212, 130, 226, 130, P.lacaB); rect(214, 132, 224, 132, P.lacaL);
  // el plato de hierro de la vela, la vela grande con chorreones y su charco
  rect(228, 128, 262, 131, P.hierro); rect(228, 128, 262, 128, P.hierroL); for (const x of [231, 259]) rect(x, 132, x + 1, 133, P.hierro);
  rect(232, 127, 258, 127, P.ceraS);
  for (let y = 52; y <= 126; y++) for (let x = 236; x <= 254; x++) { const u = (x - 236) / 18; pset(x, y, u < 0.12 || u > 0.9 ? P.ceraS : u > 0.7 ? P.ceraL : P.cera); }
  rect(238, 52, 252, 54, P.ceraL); rect(241, 53, 249, 53, P.fuego2);
  for (const [dx, L] of [[0, 14], [3, 7], [9, 22], [14, 10], [18, 30]]) { rect(236 + dx, 55, 236 + dx + 1, 55 + L, P.ceraL); disco(236.5 + dx + 0.5, 56 + L, 1.4, P.cera); }
  disco(233, 127, 2, P.cera); disco(257, 127, 1.6, P.cera);
  g_iluminar(R, (x, y) => g_luzCaja(x, y, k), P.nocheC, P.calido, null);
  // la caja va con su luz ya puesta (es lo que más se tiene que leer)
  g_cajaGrande(R, 0, {}, false);
}
// LA CAJA NEGRA de cerca: cara frontal x 134–204, y 86–136; tapa hasta y 74; cara izquierda x 120–134 con la boca.
// delante = true: se repinta por encima de la mano que entra (la boca se oscurece por dentro para tragarse los dedos)
function g_cajaGrande(R, t, o, delante) {
  const { pset, rect, poligono } = R, P = g_P, dol = g_val(o.dolor, t), late = dol * (0.55 + 0.45 * Math.sin(t * 6.5));
  // la tapa: laca con el reflejo cálido de la vela hacia la derecha
  poligono([[120, 74], [190, 74], [204, 86], [134, 86]], (x, y) => { const u = (x - 120 - (y - 74)) / 70; return y === 74 ? P.lacaB : u > 0.78 && (x + y) % 3 ? P.lacaW : u > 0.5 ? P.lacaB : P.lacaL; });
  for (let x = 136; x < 196; x++) if ((x - 136) % 20 < 14) pset(x - 6, 80, g_mez(P.lacaL, P.laca, 0.5));
  // la cara izquierda (en sombra) y la cara frontal con su marco grabado y el dibujo de rombos concéntricos
  poligono([[120, 74], [134, 86], [134, 137], [120, 125]], (x, y) => (g_enBoca(x, y) && delante ? R.pget(x, y) : (x + y) % 5 === 0 ? P.lacaL : P.laca));
  for (let y = 86; y <= 136; y++) for (let x = 134; x <= 204; x++) { const fx = x - 134, fy = y - 86, borde = fx < 4 || fx > 66 || fy < 4 || fy > 46, d = Math.abs(x - 169) + Math.abs(y - 111);
    let c = borde ? ((fx === 3 || fx === 67 || fy === 3 || fy === 47) ? P.lacaB : P.laca) : (d % 9 === 0 && d < 30) ? P.lacaL : (d === 4) ? P.lacaB : P.laca;
    if (x >= 202) c = x === 204 ? P.lacaW : P.lacaB; if (y === 86) c = P.lacaW; if (y === 136) c = P.k;
    if (dol > 0.05 && !borde && d % 9 === 0 && d < 30 && g_u(x, y) < late) c = g_mez(c, P.fuego3, 0.6);
    pset(x, y, c); }
  // los herrajes de las esquinas (bronce oscuro) y un brillo que tiembla en la arista de la tapa
  for (const [x, y] of [[134, 86], [200, 86], [134, 132], [200, 132]]) { rect(x, y, x + 4, y + 4, P.bzD); rect(x, y, x + 4, y, P.bzS); pset(x + 2, y + 2, P.bz); }
  const br = Math.sin(t * 9) > 0 ? 1 : 0; rect(186 + br, 75, 188 + br, 75, P.ceraL); pset(203, 87 + br, P.ceraL);
  // la boca: negra por dentro (en la base), o un velo de oscuridad por encima de la mano (delante); y el dolor
  for (let x = 122; x <= 132; x++) for (let y = 97; y <= 122; y++) { if (!g_enBoca(x, y)) continue; const u = (x - 122) / 10;
    if (!delante) pset(x, y, u < 0.15 ? P.lacaL : P.k); else if (u > 0.45 && g_u(x, y) < (u - 0.35) * 1.6) pset(x, y, P.k);
    if (dol > 0.05 && g_u(x, y) < late * (0.9 - u * 0.5)) g_tin(R, x, y, u > 0.5 ? P.fuego3 : P.fuego4, 0.5); }
  for (let x = 121; x <= 133; x++) { const y0 = Math.round(97 + (x - 122) * 0.857), y1 = Math.round(113 + (x - 122) * 0.857); pset(x, y0, P.lacaB); pset(x, y1, dol > 0.05 && late > 0.4 ? P.fuego3 : P.lacaL); }
}

function g_cajaCerca(R, t, o) {
  const P = g_P, fl = Math.sin(t * 9.3) * 0.5 + Math.sin(t * 15.1) * 0.3 + Math.sin(t * 3.7) * 0.4, i = fl > 0.32 ? 2 : fl < -0.32 ? 0 : 1;
  R.copiar(g_capa(R, 'g-caja-' + i, () => g_cajaCercaFijo(R, [0.88, 1, 1.12][i])).b);
  g_cajaGrande(R, t, o, false);
  for (let x = 1; x <= 50; x += 2) { const sw = Math.round(Math.sin(t * 1.3 + x * 0.2) * 0.9); R.linea(x, 122, x + sw, 125 + (x % 3), g_mez(P.oroS, P.nocheC, 0.45)); }
  { const u = (t * 0.1) % 1; R.pset(240, Math.round(56 + u * 40), P.ceraL); R.pset(240, Math.round(57 + u * 40), P.cera); }
  // el reloj de arena: la de arriba baja, la de abajo sube y un hilillo cae por el cuello
  { const u = (t / 20) % 1, P2 = g_P; for (let y = 86; y <= 100; y++) { const w = Math.max(0, Math.round(Math.abs(y - 93) * 0.6) - 1); if (y < 93 ? y >= 86 + Math.round(u * 6) + 1 : y >= 101 - Math.round(u * 6)) for (let x = 294 - w; x <= 294 + w; x++) R.pset(x, y, (x + y) % 3 ? P2.du : P2.duS); }
    R.linea(294, 93, 294, 100 - Math.round(u * 6), P2.duL); }
  g_vela(R, t, g_LC[0], g_LC[1], 2);
  return { encuadre: 'prueba', camara: 'caja', suelo: 180, libre: [60, 220], caja: [120, 74, 204, 137], frente: [134, 86, 204, 136], boca: [122, 98, 132, 121],
    mano: [124, 108], vela: g_LC, losa: 132, tapiz: [0, 23, 61, 125], dolor: g_val(o.dolor, t) };
}
// dentro de un arco apuntado de semiancho a, centro cx, arranque en ys y pie en yb (la clave, 1,48·a por encima de ys)
function g_enArco(x, y, cx, ys, a, yb) {
  const dx = x + 0.5 - cx; if (Math.abs(dx) > a || y > yb) return false; if (y >= ys) return true;
  const r = a * 1.6, dy = y + 0.5 - ys; return Math.hypot(dx + a - r, dy) <= r && Math.hypot(dx - a + r, dy) <= r;
}

const g_VENS = [44, 108];   // los centros de las dos ventanas (semiancho 15, arranque y 56, alféizar y 118)

const g_enVenP = (x, y) => g_enArco(x, y, 44, 56, 15, 118) || g_enArco(x, y, 108, 56, 15, 118);

const g_enArcoD = (x, y) => g_enArco(x, y, 254, 72, 24, 142);

const g_GLOBOS = [[76, 40, 0.22], [146, 34, 0.48], [214, 40, 0.72]];   // los globos flotantes: x, y y cuándo se apagan

// la ciudad de arenisca de noche entre x0 y x1 sobre la línea yb (azoteas, cúpulas, torres de viento, ventanas
// encendidas), solo donde dentro(x, y)
function g_ciudad(R, x0, x1, yb, k, dentro) {
  const P = g_P, ps = (x, y, c) => { if (dentro(x, y)) R.pset(x, y, c); };
  for (let x = x0; x < x1;) { const w = 5 + Math.floor(h(x, 1, k) * 9), al = 4 + Math.floor(h(x, 2, k) * 11), top = yb - al, tipo = h(x, 3, k);
    for (let y = top; y <= yb + 30; y++) for (let i = 0; i <= w; i++) ps(x + i, y, i === w ? P.n0 : y === top ? P.n3 : P.n1);
    if (tipo < 0.25) for (let j = 0; j < 4; j++) for (let i = -j; i <= j; i++) ps(x + (w >> 1) + i, top - 4 + j, j === 0 ? P.n3 : P.n2);
    else if (tipo < 0.45) for (let y = top - 7; y < top; y++) { ps(x + 1, y, P.n2); ps(x + 2, y, P.n1); ps(x + 3, y, P.n1); if (y === top - 6) ps(x + 2, y, P.n0); }
    for (let wy = top + 2; wy < yb + 20; wy += 3) for (let wx = x + 1; wx < x + w; wx += 3) if (h(wx, wy, k) > 0.62) ps(wx, wy, h(wx, wy, k + 1) > 0.5 ? P.luzS : P.alO);
    x += w + 1; }
}

function g_pasilloFijo(R, on) {
  const { pset, rect, linea, poligono, disco } = R, P = g_P, AR = [P.sJ, P.sD, P.sS, P.sM, P.s, P.sL, P.pM];
  // la bóveda: hiladas de dovelas, más oscura arriba, con nervios transversales y la cornisa con su fleje de bronce
  g_sillares(R, 0, 0, 319, 25, AR, { alto: 5, ancho: 14, k: 560, base: 1.6, luz: (x, y) => y / 14 });
  for (const rx of [12, 76, 140, 204, 268]) for (let y = 0; y < 26; y++) for (let x = rx; x < rx + 8; x++) pset(x, y, x === rx ? P.sL : x > rx + 5 ? P.sJ : (y % 6 === 5) ? P.sS : P.sM);
  rect(0, 26, 319, 26, P.sL); rect(0, 27, 319, 27, P.pM); rect(0, 28, 319, 29, P.bz); rect(0, 28, 319, 28, P.bzL); rect(0, 30, 319, 30, P.sJ); for (let x = 3; x < 320; x += 8) pset(x, 29, P.bzS);
  // el muro de sillares de arenisca, con manchas del tiempo
  g_sillares(R, 0, 31, 319, 124, AR, { alto: 8, ancho: 18, k: 561, base: 3.4 });
  for (let y = 31; y < 124; y++) for (let x = 0; x < 320; x++) { const n = Math.sin(x * 0.04 + Math.sin(y * 0.06) * 1.5) + Math.sin(x * 0.1 - y * 0.03); if (n > 1.2 && g_u(x, y) < (n - 1.2) * 1.3) pset(x, y, g_mez(R.pget(x, y), P.sJ, 0.25)); }
  // el zócalo: moldura de madera y azulejos de estrellas azul y oro
  rect(0, 124, 319, 127, P.k); rect(0, 125, 319, 125, P.p); rect(0, 126, 319, 126, P.pD);
  for (let y = 128; y <= 141; y++) for (let x = 0; x < 320; x++) { const u = (x % 10) - 4.5, v = ((y - 128) % 7) - 3, d = Math.abs(u) + Math.abs(v), m = Math.max(Math.abs(u), Math.abs(v));
    pset(x, y, x % 10 === 0 || (y - 128) % 7 === 6 ? P.sJ : d < 2 ? P.tap2 : (d < 4.3 && m < 3.2) ? P.tap3 : h(x, y, 562) > 0.9 ? P.sM : g_mez(P.tap4, P.sM, 0.4)); }
  rect(0, 142, 319, 142, P.k);
  // las ventanas: fuera, el cielo de noche con estrellas y la luna (máscara para el escudo y las naves) y la ciudad
  const B = R.buf;
  for (let y = 30; y <= 118; y++) for (let x = 25; x <= 127; x++) if (g_enVenP(x, y)) { const u = (y - 34) / 70; pset(x, y, [P.n0, P.n1, P.n2, P.n3][Math.max(0, Math.min(3, Math.floor(u * 3.7 + g_u(x, y) - 0.3)))]); }
  for (let k = 0; k < 40; k++) { const x = 28 + Math.floor(h(k, 1, 563) * 98), y = 36 + Math.floor(h(k, 2, 563) * 54); if (g_enVenP(x, y)) pset(x, y, k % 5 ? P.n3 : P.lunaS); }
  for (let j = -9; j <= 9; j++) for (let i = -9; i <= 9; i++) { const d = Math.hypot(i, j); if (d > 5 && d < 9 && (i + j) % 2 === 0 && g_enVenP(114 + i, 50 + j)) pset(114 + i, 50 + j, g_mez(R.pget(114 + i, 50 + j), P.luna, 0.15)); }
  disco(114, 50, 5, (x, y) => (x - 114 + (y - 50) > 3 ? P.lunaS : P.luna)); pset(112, 49, P.lunaS); pset(113, 49, P.lunaS); pset(115, 52, P.lunaS);
  const capa = g_CAPA_ACTUAL; capa.foto();
  g_ciudad(R, 26, 64, 104, 564, g_enVenP); g_ciudad(R, 90, 128, 101, 565, g_enVenP);
  for (const cx of g_VENS) {
    for (let y = 30; y <= 122; y++) for (let x = cx - 20; x <= cx + 20; x++) { if (g_enArco(x, y, cx, 56, 15, 118)) continue; if (g_enArco(x, y, cx, 56, 19, 120)) pset(x, y, x < cx ? P.sL : P.sS); else if (g_enArco(x, y, cx, 56, 20, 121)) pset(x, y, P.sJ); }
    rect(cx - 20, 118, cx + 20, 122, P.k); rect(cx - 19, 118, cx + 19, 119, P.pM); rect(cx - 19, 120, cx + 19, 121, P.sS); for (let x = cx - 18; x < cx + 19; x += 4) pset(x, 119, P.sL);
    rect(cx, 34, cx, 117, P.bzD); rect(cx - 15, 86, cx + 15, 86, P.bzD);   // el parteluz y el travesaño de bronce
  }
  // el medallón de bronce con el halcón entre la ventana y el panel
  disco(141, 56, 10, P.k); disco(141, 56, 9, (x, y) => (x + y < 197 ? P.bzL : P.bzS)); disco(141, 56, 7, P.bz);
  G_HALCON.forEach((f, j) => { for (let i = 0; i < 11; i++) if (f[i] === '#') pset(136 + i, 52 + j, P.bzD); });
  for (let a = 0; a < 6.28; a += 0.52) pset(Math.round(141 + Math.cos(a) * 8), Math.round(56 + Math.sin(a) * 8), P.bzS);
  // el conducto de bronce que baja del techo al panel y el armario del generador (marco, pantalla, relojes, rejillas)
  rect(178, 30, 184, 66, P.bzS); rect(179, 30, 182, 66, P.bz); rect(179, 30, 179, 66, P.bzL); for (const y of [38, 52]) { rect(176, y, 186, y + 2, P.bzD); rect(176, y, 186, y, P.bzS); }
  rect(155, 65, 207, 143, P.k); rect(156, 66, 206, 142, P.bz); rect(156, 66, 206, 66, P.bzL); rect(156, 66, 156, 142, P.bzL); rect(206, 67, 206, 142, P.bzS); rect(157, 142, 206, 142, P.bzS);
  for (let y = 69; y <= 139; y++) for (let x = 159; x <= 203; x++) pset(x, y, h(x >> 2, y, 566) < 0.12 ? P.bzS : (y % 23 === 0) ? P.k : P.bzD);
  for (const [x, y] of [[158, 68], [204, 68], [158, 140], [204, 140], [181, 68]]) { pset(x, y, P.bzL); pset(x + 1, y + 1, P.bzS); }
  rect(160, 72, 202, 98, P.k); rect(161, 73, 201, 97, P.bzS); rect(162, 74, 200, 96, P.vidrio);
  for (const gx of [169, 193]) { disco(gx, 107, 6.5, P.k); disco(gx, 107, 5.5, P.bzS); disco(gx, 107, 4.5, P.tap4); for (let a = -2.4; a <= 0.8; a += 0.4) pset(Math.round(gx + Math.cos(a) * 4), Math.round(107 + Math.sin(a) * 4), a > 0.3 ? P.al : P.sD); }
  for (let j = 0; j < 8; j++) { disco(163.5 + j * 5, 116.5, 2, P.k); }
  rect(177, 119, 183, 141, P.k); rect(178, 120, 182, 140, P.nocheA); rect(176, 119, 176, 141, P.bzL); rect(184, 119, 184, 141, P.bzS);
  for (const x0 of [160, 188]) for (let y = 126; y < 140; y += 3) { rect(x0, y, x0 + 14, y, P.k); rect(x0, y + 1, x0 + 14, y + 1, P.bzS); }
  disco(181, 70, 1.6, P.k);
  // el banco de piedra bajo la primera ventana, con su cojín verde y borlas
  rect(20, 133, 70, 142, P.k); rect(21, 133, 69, 136, P.pM); rect(21, 133, 69, 133, P.pL); rect(24, 137, 31, 142, P.sM); rect(59, 137, 66, 142, P.sM); rect(32, 137, 58, 138, P.sJ);
  rect(25, 128, 65, 132, P.vd); rect(25, 128, 65, 128, P.vdL); rect(25, 132, 65, 132, P.k); for (let x = 28; x < 64; x += 6) pset(x, 130, P.bz); pset(24, 133, P.bzL); pset(66, 133, P.bzL);
  // el arco de la derecha: el otro pasillo, en perspectiva hacia el fondo (pared del fondo, suelo con su alfombra,
  // techo con nervios y muros con hiladas)
  for (let y = 34; y <= 142; y++) for (let x = 228; x <= 280; x++) { if (!g_enArcoD(x, y)) continue; const dx = x - 254, dy = y - 104, ax = Math.abs(dx);
    let c;
    if (ax <= 8 && dy >= -16 && dy <= 14) c = ((dy + 16) % 5 === 4 || (x + (Math.floor((dy + 16) / 5) % 2) * 3) % 6 === 0) ? P.sJ : P.sS;
    else if (dy > 0 && dy * 8 >= ax * 14) { const z = 14 / dy, f = Math.floor(z * 6); c = ax < dy * 0.2 ? ((f % 2) ? P.alS : P.al) : (Math.floor(12 / dy * 6) !== Math.floor(12 / (dy - 1) * 6) ? P.sJ : f % 2 ? P.pS : P.pD); }
    else if (dy < 0 && -dy * 8 >= ax * 16) c = Math.floor(16 / -dy * 4) % 3 === 0 ? P.sS : P.sJ;
    else { const z = 8 / ax, f = Math.floor(z * 5); c = f % 3 === 0 ? P.sJ : (Math.round(dy / ax * 6) % 2 === 0 ? P.sD : P.sS); if (f % 3 === 0 && ax < 14 && dy > -12 && dy < 8) c = P.sD; }
    pset(x, y, c); }
  for (let y = 30; y <= 142; y++) for (let x = 224; x <= 284; x++) { if (g_enArcoD(x, y)) continue; if (g_enArco(x, y, 254, 72, 29, 142)) { const an = Math.atan2(y - 72, x - 254), dv = y < 72 ? (an + Math.PI) / (Math.PI / 9) : (y - 72) / 8;
      pset(x, y, (dv % 1) < 0.12 ? P.sJ : x < 254 ? (Math.floor(dv) % 2 ? P.pL : P.pM) : (Math.floor(dv) % 2 ? P.sM : P.sS)); } else if (g_enArco(x, y, 254, 72, 30, 142)) pset(x, y, P.k); }
  for (const x of [226, 277]) { rect(x - 1, 70, x + 5, 74, P.bz); rect(x - 1, 70, x + 5, 70, P.bzL); }
  // la hornacina de la derecha con un jarrón de bronce
  for (let y = 84; y <= 126; y++) for (let x = 290; x <= 314; x++) { if (g_enArco(x, y, 302, 100, 9, 126)) pset(x, y, x < 302 ? P.sJ : P.sD); else if (g_enArco(x, y, 302, 100, 11, 127)) pset(x, y, x < 302 ? P.sL : P.sS); }
  disco(302, 119, 5, (x, y) => (x < 301 ? P.bzL : x > 304 ? P.bzS : P.bz)); rect(300, 110, 304, 114, P.bz); rect(299, 109, 305, 109, P.bzL); rect(296, 125, 308, 126, P.sL);
  // el suelo de losas pulidas en perspectiva y la alfombra larga de especia (cenefas y rombos)
  for (let y = 143; y < 180; y++) { const zz = 1400 / (y - 40), fila = Math.floor(zz), junta = Math.floor(1400 / (y - 41)) !== fila;
    for (let x = 0; x < 320; x++) { const X = (x - 160) * zz / 260 + (fila % 2) * 0.5, col = Math.floor(X), fx = X - col;
      if (junta || fx < zz / 260) { pset(x, y, P.pD); continue; }
      const n = 2.6 + (h(col, fila, 567) - 0.5) * 1.1 + (h(x, y, 568) - 0.5) * 0.6 + (fx < 2 * zz / 260 ? 0.7 : 0);
      pset(x, y, [P.pK, P.pD, P.pS, P.pM, P.p, P.pL][Math.max(1, Math.min(5, Math.floor(n + g_u(x, y) - 0.5)))]); } }
  for (let y = 153; y <= 170; y++) for (let x = 0; x < 320; x++) { const v = y - 153, d = Math.abs(((x + 6) % 12) - 6) + Math.abs(v - 8.5);
    pset(x, y, v === 0 || v === 17 ? P.alS : v < 3 || v > 14 ? (((x >> 1) + v) % 3 === 0 ? P.alO : P.al) : d < 2 ? P.alO : d < 4 ? P.alL : d === 4 ? P.alS : P.al); }
  for (let x = 0; x < 320; x += 3) pset(x, 171, P.alS);
  // la luz: los globos (encendido) o solo la luna (apagado); las ventanas, que son de fuera, no se tocan
  const L = on
    ? (x, y) => 0.3 + g_GLOBOS.reduce((s, [gx, gy]) => s + 0.85 * Math.exp(-Math.hypot(x - gx, (y - gy) * 0.9) / 78), 0) + 0.12 * Math.exp(-Math.hypot(x - 254, y - 100) / 20)
    : (x, y) => 0.2 + 0.3 * Math.exp(-Math.min(Math.hypot(x - 44, y - 80), Math.hypot(x - 108, y - 80)) / 46);
  g_iluminar(R, L, P.nocheA, P.luz, g_enVenP);
  // la luz de las ventanas sobre el suelo y las jambas (azul del escudo si está encendido; si no, la luna)
  for (const cx of g_VENS) for (let y = 143; y < 180; y++) { const x0 = Math.round(cx - 15 + (y - 142) * 0.95), x1 = Math.round(cx + 15 + (y - 142) * 1.25);
    for (let x = x0; x <= x1; x++) if (g_u(x, y) < (on ? 0.55 : 0.35) && !(x === x0 || x === x1)) pset(x, y, g_mez(R.pget(x, y), on ? P.e2 : P.luna, on ? 0.3 : 0.18)); }
  if (on) for (const cx of g_VENS) for (let y = 36; y < 118; y++) for (let x = cx - 19; x < cx - 14; x++) if (!g_enVenP(x, y) && g_enArco(x, y, cx, 56, 19, 120) && g_u(x, y) < 0.5) pset(x, y, g_mez(R.pget(x, y), P.e2, 0.3));
  // al fondo del otro pasillo, una puerta con luz
  for (let y = 92; y <= 116; y++) for (let x = 248; x <= 260; x++) if (g_enArco(x, y, 254, 100, 5, 116)) pset(x, y, x === 254 || y === 106 ? P.bzD : on ? (g_u(x, y) < 0.4 ? P.e2 : P.n2) : (g_u(x, y) < 0.3 ? P.n3 : P.n1));
}

// la capa que se está horneando (para que g_pasilloFijo y los demás puedan llamar a foto())
let g_CAPA_ACTUAL = null;

function g_capaF(R, clave, dibuja) { return g_capa(R, clave, (foto) => { g_CAPA_ACTUAL = { foto }; dibuja(); g_CAPA_ACTUAL = null; }); }

// funde dos capas fijas: a = 0 la primera, a = 1 la segunda (una sola pasada, mezcla color a color)
function g_fundir(R, A, Bc, a) {
  if (a <= 0) { R.copiar(A); return; } if (a >= 1) { R.copiar(Bc); return; }
  const B = R.buf, n = A.length; for (let i = 0; i < n; i++) { const c1 = A[i], c2 = Bc[i]; B[i] = c1 === c2 ? c1 : g_mez(c1, c2, a); }
}

// el apagado con su temblor: mientras va de 0 a 1, las luces fallan
function g_apagado(o, t) { const ap = g_val(o.apagado, t); if (ap <= 0 || ap >= 1) return { ap, a: ap }; const tb = h(Math.floor(t * 14), 1, 569); return { ap, a: Math.max(0, Math.min(1, ap + (tb > 0.7 ? 0.35 : tb < 0.15 ? -0.3 : 0) * (1 - ap))) }; }

// lo vivo de las ventanas de noche: estrellas que titilan, el ESCUDO (un velo azul que riela y el filo de la cúpula), las
// naves con luces rojas que bajan y las luces de la ciudad; m = máscara del cielo; caja = [x0, y0, x1, y1]
function g_ventanaEscudo(R, t, m, dentro, caja, esc, nv, domo) {
  const P = g_P, [x0, y0, x1, y1] = caja;
  R.recorte(caja);
  for (let k = 0; k < 16; k++) { const x = x0 + Math.floor(h(k, 1, 570) * (x1 - x0)), y = y0 + Math.floor(h(k, 2, 570) * (y1 - y0) * 0.6); if (m[y * 320 + x] && Math.sin(t * 3 + k * 1.7) > 0.6) R.pset(x, y, P.luna); }
  if (esc > 0.02) for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const i = y * 320 + x; if (!m[i]) continue;
    const v = Math.sin(x * 0.32 + y * 0.85 + t * 2.3) + Math.sin(x * 0.55 - y * 0.4 - t * 1.6) + Math.sin((x + y) * 0.12 + t * 0.7), dd = Math.abs(y - domo(x));
    if (dd < 1.2) R.pset(x, y, g_mez(R.pget(x, y), P.e4, 0.8 * esc)); else if (dd < 3.5 && g_u(x, y) < 0.6 * esc) R.pset(x, y, g_mez(R.pget(x, y), P.e3, 0.5));
    else if (y > domo(x) && v > 1.5 && g_u(x, y) < (v - 1.5) * esc) R.pset(x, y, g_mez(R.pget(x, y), P.e3, 0.45 * esc));
    else if (y > domo(x) && g_u(x, y) < 0.35 * esc) R.pset(x, y, g_mez(R.pget(x, y), P.e1, 0.35)); }
  for (let k = 0; k < 10; k++) { const x = x0 + Math.floor(h(k, 3, 571) * (x1 - x0)), y = y1 - 2 - Math.floor(h(k, 4, 571) * 22); if (!m[y * 320 + x] && dentro(x, y) && Math.sin(t * 1.3 + k * 2.1) > 0.4) R.pset(x, y, P.luzS); }
  if (nv > 0.01) for (let k = 0; k < 5; k++) { const x = Math.round(x0 + 4 + h(k, 5, 572) * (x1 - x0 - 8) + Math.sin(t * 0.4 + k) * 2), y = Math.round(y0 - 10 + Math.min(1, nv * (1.2 + h(k, 6, 572))) * (y1 - y0 - 18) * (0.4 + h(k, 7, 572) * 0.6));
    for (let i = -3; i <= 3; i++) for (let j = 0; j < 2; j++) if (dentro(x + i, y + j) && Math.abs(i) < 4 - j * 2) R.pset(x + i, y + j, P.m1);
    if (dentro(x, y - 1)) R.pset(x, y - 1, P.m2);
    if (Math.sin(t * 6 + k) > -0.2) for (const dx of [-3, 3]) if (dentro(x + dx, y + 1)) R.pset(x + dx, y + 1, P.roja);
    for (let j = 2; j < 6; j++) if (dentro(x, y + j) && g_u(x, y + j) < 0.5 - j * 0.08) R.pset(x, y + j, g_mez(R.pget(x, y + j), P.roja, 0.3)); }
  R.recorte(null);
}

// un globo flotante (de luz cálida): sube y baja; encendido o apagado (vidrio oscuro con su brillo)
function g_globo(R, t, x, y, on, k = 0) {
  const P = g_P, yy = Math.round(y + Math.sin(t * 1.1 + k * 2) * 1.2);
  if (on) { g_halo(R, x, yy, 13, P.luz, 0.6); R.disco(x, yy, 3.2, P.luzS); R.disco(x - 0.5, yy - 0.5, 2.2, P.luz); R.pset(x - 1, yy - 1, hex('#ffffff')); }
  else { R.disco(x, yy, 3.2, P.sD); R.disco(x, yy, 2.4, P.sJ); R.pset(x - 1, yy - 1, P.sL); }
  R.pset(x - 1, yy + 4, on ? P.bzL : P.bzS); R.pset(x, yy + 4, P.bzS); R.pset(x + 1, yy + 4, P.bzS);
}

function g_pasillo(R, t, o) {
  const P = g_P, { ap, a } = g_apagado(o, t), nv = g_val(o.naves, t), pal = o.palanca == null ? Math.min(1, ap * 4) : g_val(o.palanca, t);
  const ON = g_capaF(R, 'g-pas-on', () => g_pasilloFijo(R, true)), OFF = g_capaF(R, 'g-pas-off', () => g_pasilloFijo(R, false));
  g_fundir(R, ON.b, OFF.b, a);
  const esc = (1 - a) * (ap > 0 && ap < 1 ? 0.6 + 0.4 * Math.sin(t * 40) : 1);
  for (const cx of g_VENS) g_ventanaEscudo(R, t, ON.m, g_enVenP, [cx - 15, 34, cx + 15, 118], esc, nv, (x) => 74 + ((x - 150) / 110) ** 2 * 30);
  // las motas que flotan en la luz de las ventanas
  for (let k = 0; k < 8; k++) { const x = Math.round(40 + h(k, 1, 573) * 100 + Math.sin(t * 0.3 + k) * 6), y = Math.round(146 + ((h(k, 2, 573) * 30 + t * 2) % 30)); if (Math.sin(t + k) > -0.3) g_tin(R, x, y, P.e3, 0.4); }
  g_GLOBOS.forEach(([x, y, th], k) => g_globo(R, t, x, y, a < th || (Math.abs(ap - th) < 0.05 && Math.sin(t * 50 + k) > 0), k));
  if (a < 0.85) { R.disco(254, 92 + Math.round(Math.sin(t * 1.3)), 1.4, P.luz); g_halo(R, 254, 92, 6, P.luz, 0.5); }
  // el panel: pantalla con la cúpula y su onda, relojes, luces azules (se apagan de derecha a izquierda), aviso y palanca
  R.recorte([162, 74, 200, 96]);
  const on = 1 - a;
  for (let x = 162; x <= 200; x++) { const yy = Math.round(94 - Math.sqrt(Math.max(0, 1 - ((x - 181) / 16) ** 2)) * 15); if (Math.abs(x - 181) <= 16 && g_u(x, yy) < on + 0.05) R.pset(x, yy, on > 0.5 ? P.e3 : P.e1);
    const w = Math.round(80 + Math.sin(x * 0.6 - t * 6) * 2.5 * on + (on < 0.5 ? 0 : 0)); R.pset(x, w, on > 0.3 ? P.e2 : P.rojaS); }
  for (let x = 166; x < 197; x += 3) R.pset(x, 94, on > 0.5 ? P.e1 : P.rojaS);
  if (ap > 0.02 && Math.sin(t * 8) > 0) R.rect(164, 76, 166, 78, P.roja);
  R.recorte(null);
  for (const [k, gx] of [[0, 169], [1, 193]]) { const an = -2.4 + (0.3 + on * 2.4) + Math.sin(t * (3 + k) + k) * 0.06 * on; R.linea(gx, 107, Math.round(gx + Math.cos(an) * 4), Math.round(107 + Math.sin(an) * 4), P.k); R.pset(gx, 107, P.al); }
  for (let j = 0; j < 8; j++) { const vivo = ap < 0.98 - j * 0.11 ? 1 : 0, parp = Math.sin(t * (2 + j * 0.7) + j * 1.9) > -0.6;
    R.disco(163.5 + j * 5, 116.5, 1.5, vivo ? (parp ? P.e3 : P.e2) : P.sJ); if (vivo && parp) R.pset(163 + j * 5, 116, P.e4); }
  R.disco(181, 70, 1.2, ap > 0.02 ? (Math.sin(t * 9) > 0 ? P.roja : P.rojaS) : P.e2);
  const py = Math.round(121 + pal * 15);
  R.rect(179, 122, 181, py, P.bzS); R.rect(174, py - 1, 186, py + 1, P.k); R.rect(175, py - 1, 185, py, P.bz); R.rect(175, py - 1, 185, py - 1, P.bzL); R.disco(186, py, 1.8, P.alS); R.pset(185, py - 1, P.alL);
  if (ap > 0.02 && ap < 0.2) for (let k = 0; k < 4; k++) { const u = ((t * 3 + k * 0.25) % 1); R.pset(Math.round(178 + (h(k, 1, 574) - 0.5) * 8 * u), Math.round(120 - u * 6 + u * u * 10), u < 0.5 ? P.e4 : P.e2); }
  return { encuadre: 'pasillo', camara: 'general', suelo: 150, libre: [40, 260], panel: [156, 66, 206, 142], palanca: [180, py], pantalla: [162, 74, 200, 96],
    ventanas: [[29, 34, 59, 118], [93, 34, 123, 118]], arco: [230, 37, 278, 142], banco: [20, 128, 70, 142], medallon: [141, 56], globos: g_GLOBOS.map(([x, y]) => [x, y]), apagado: ap };
}

// lo que va por delante en el pasillo: la columna de arenisca de la izquierda y la tinaja de bronce con una planta
function g_pasilloDelante(R, t) {
  const P = g_P, { rect, pset, disco } = R;
  for (let y = 0; y < 180; y++) for (let x = 0; x <= 15; x++) { const u = x / 15; pset(x, y, x === 15 ? P.k : u < 0.25 ? P.pM : u < 0.55 ? P.sS : u < 0.8 ? P.sD : P.sJ); }
  for (let y = 4; y < 180; y += 3) pset(5, y, P.sD);
  for (const y of [24, 150]) { rect(0, y, 17, y + 5, P.k); rect(0, y + 1, 16, y + 4, P.bzS); rect(0, y + 1, 16, y + 1, P.bzL); rect(0, y + 2, 10, y + 2, P.bz); }
  for (let y = 152; y < 180; y++) for (let x = 286; x <= 318; x++) { const cx = 302, w = y < 156 ? 11 : 14 - Math.abs(y - 166) * 0.2; if (Math.abs(x - cx) > w) continue; const u = (x - cx + w) / (2 * w);
    pset(x, y, Math.abs(x - cx) > w - 1 ? P.k : y < 156 ? (y === 152 ? P.bzL : P.bz) : u < 0.3 ? P.bzL : u > 0.75 ? P.bzD : (y % 9 === 0 ? P.bzS : P.bz)); }
  for (let k = 0; k < 7; k++) { const a = -1.9 + k * 0.42 + Math.sin(t * 1.2 + k) * 0.05, L = 16 + (k % 3) * 5; for (let i = 0; i < L; i++) { const x = Math.round(302 + Math.cos(a) * i * 0.9), y = Math.round(152 + Math.sin(a) * i - i * i * 0.012 * (k % 2 ? 1 : -1)); pset(x, y, i > L - 4 ? P.vdL : P.vd); if (i % 3 === 0) pset(x + 1, y, P.vdL); } }
  disco(302, 152, 2, P.vd);
}

const g_enVenC = (x, y) => g_enArco(x, y, 28, 70, 18, 150);

function g_panelFijo(R, on) {
  const { pset, rect, linea, disco } = R, P = g_P, AR = [P.sJ, P.sD, P.sS, P.sM, P.s, P.sL, P.pM];
  g_sillares(R, 0, 0, 319, 179, AR, { alto: 12, ancho: 26, k: 580, base: 3.4 });
  // el trozo de ventana de la izquierda: cielo, luna baja, ciudad (lo vivo encima) y su jamba
  for (let y = 40; y <= 150; y++) for (let x = 8; x <= 48; x++) if (g_enVenC(x, y)) pset(x, y, [P.n0, P.n1, P.n2, P.n3][Math.max(0, Math.min(3, Math.floor((y - 44) / 80 * 3.7 + g_u(x, y) - 0.3)))]);
  for (let k = 0; k < 14; k++) { const x = 12 + Math.floor(h(k, 1, 581) * 32), y = 48 + Math.floor(h(k, 2, 581) * 60); if (g_enVenC(x, y)) pset(x, y, k % 4 ? P.n3 : P.lunaS); }
  g_CAPA_ACTUAL.foto();
  g_ciudad(R, 8, 50, 132, 582, g_enVenC);
  for (let y = 36; y <= 152; y++) for (let x = 4; x <= 54; x++) { if (g_enVenC(x, y)) continue; if (g_enArco(x, y, 28, 70, 23, 152)) pset(x, y, x < 28 ? P.sL : P.sS); else if (g_enArco(x, y, 28, 70, 24, 153)) pset(x, y, P.sJ); }
  rect(4, 150, 54, 156, P.k); rect(5, 150, 53, 152, P.pM); rect(5, 150, 53, 150, P.pL); rect(28, 44, 28, 149, P.bzD); rect(10, 100, 46, 100, P.bzD);
  // el marco de bronce con remaches, la chapa cepillada con sus juntas
  rect(62, 16, 258, 172, P.k); rect(63, 17, 257, 171, P.bz); rect(63, 17, 257, 18, P.bzL); rect(63, 17, 64, 171, P.bzL); rect(256, 18, 257, 171, P.bzS); rect(64, 170, 257, 171, P.bzS);
  for (let x = 68; x < 256; x += 12) { pset(x, 20, P.bzL); pset(x + 1, 21, P.bzS); pset(x, 167, P.bzL); pset(x + 1, 168, P.bzS); }
  for (let y = 30; y < 168; y += 12) { pset(66, y, P.bzL); pset(67, y + 1, P.bzS); pset(253, y, P.bzL); pset(254, y + 1, P.bzS); }
  rect(68, 23, 252, 165, P.k);
  for (let y = 24; y <= 164; y++) for (let x = 69; x <= 251; x++) pset(x, y, (y === 88 || y === 100 || x === 148 || x === 172) ? P.k : h(x >> 3, y, 583) < 0.15 ? P.bzS : h(x, y, 584) > 0.97 ? P.bz : P.bzD);
  // la pantalla de la cúpula con su bisel
  rect(80, 26, 194, 82, P.k); rect(81, 27, 193, 81, P.bzS); rect(82, 28, 192, 80, P.k); rect(84, 30, 190, 78, P.vidrio);
  for (let y = 30; y <= 78; y++) for (let x = 84; x <= 190; x++) if ((x - 84) % 12 === 0 || (y - 30) % 12 === 0) pset(x, y, P.vidrioL);
  // los dos relojes, con su zona roja
  for (const gy of [44, 74]) { disco(222, gy, 14, P.k); disco(222, gy, 13, (x, y) => (x + y < 222 + gy ? P.bzL : P.bzS)); disco(222, gy, 11, P.tap4);
    for (let a = -2.5; a <= 0.9; a += 0.3) { const r0 = 8, r1 = (Math.round((a + 2.5) / 0.3) % 3 === 0) ? 11 : 10; linea(Math.round(222 + Math.cos(a) * r0), Math.round(gy + Math.sin(a) * r0), Math.round(222 + Math.cos(a) * r1), Math.round(gy + Math.sin(a) * r1), a > 0.3 ? P.al : P.pD); }
    rect(216, gy + 5, 228, gy + 7, P.pM); }
  // la fila de diez luces y la luz grande de aviso
  for (let j = 0; j < 10; j++) { disco(91 + j * 10, 94, 3.6, P.k); disco(91 + j * 10, 94, 2.8, P.bzS); }
  disco(204, 94, 5, P.k); disco(204, 94, 4, P.bzS);
  // los interruptores (cuatro columnas, tres filas), con su placa y su palanquita
  for (let c = 0; c < 4; c++) for (let f = 0; f < 3; f++) { const x = 88 + c * 14, y = 106 + f * 15; rect(x, y, x + 9, y + 11, P.k); rect(x + 1, y + 1, x + 8, y + 10, P.m2); rect(x + 1, y + 1, x + 8, y + 1, P.m3);
    rect(x + 3, y + 3, x + 6, y + 8, P.k); const arriba = h(c, f, 585) > 0.35; rect(x + 4, arriba ? y + 2 : y + 6, x + 5, arriba ? y + 5 : y + 9, P.m5); pset(x + 4, arriba ? y + 2 : y + 9, P.hierroL); }
  // la ranura de la palanca con sus labios de bronce y las marcas de arriba y abajo
  rect(154, 94, 166, 148, P.k); rect(156, 96, 164, 146, P.nocheA); rect(153, 94, 153, 148, P.bzL); rect(167, 94, 167, 148, P.bzS);
  for (const y of [100, 140]) { rect(168, y - 1, 174, y + 1, y === 100 ? P.e2 : P.al); rect(168, y - 1, 174, y - 1, P.bzL); }
  // la cifra (cristal oscuro) y la rejilla con el halcón en relieve
  rect(180, 106, 242, 128, P.k); rect(182, 108, 240, 126, P.vidrio);
  for (let y = 136; y < 162; y += 3) { rect(182, y, 242, y, P.k); rect(182, y + 1, 242, y + 1, P.bzS); }
  G_HALCON.forEach((f, j) => { for (let i = 0; i < 11; i++) if (f[i] === '#') { rect(206 + i * 2, 142 + j * 2, 207 + i * 2, 143 + j * 2, P.bz); pset(206 + i * 2, 142 + j * 2, P.bzL); } });
  // a la derecha, el tubo de bronce que sube del panel al techo con sus abrazaderas y un cable que cuelga en curva
  rect(262, 0, 268, 179, P.k); rect(263, 0, 267, 179, P.bz); rect(263, 0, 263, 179, P.bzL); rect(267, 0, 267, 179, P.bzS); for (let y = 6; y < 180; y += 28) { rect(260, y, 270, y + 3, P.bzD); rect(260, y, 270, y, P.bzS); pset(265, y + 1, P.bzL); }
  rect(256, 120, 262, 124, P.bzS); for (let x = 270; x < 320; x++) { const y = Math.round(128 + Math.sin((x - 270) / 50 * Math.PI) * 14); pset(x, y, P.k); pset(x, y - 1, P.sD); }
  // la luz: el globo de la derecha y el resplandor azul de la pantalla (encendido), o la luna (apagado)
  const L = on ? (x, y) => 0.45 + 0.8 * Math.exp(-Math.hypot(x - 292, y - 70) / 80) + 0.4 * Math.exp(-Math.hypot(x - 137, y - 54) / 60) : (x, y) => 0.28 + 0.35 * Math.exp(-Math.hypot(x - 28, y - 100) / 50);
  g_iluminar(R, L, P.nocheA, P.luz, g_enVenC);
  if (on) for (let y = 40; y < 156; y++) for (let x = 4; x < 12; x++) if (!g_enVenC(x, y) && g_enArco(x, y, 28, 70, 23, 152) && g_u(x, y) < 0.5) pset(x, y, g_mez(R.pget(x, y), P.e2, 0.3));
}

function g_panel(R, t, o) {
  const P = g_P, { ap, a } = g_apagado(o, t), pal = o.palanca == null ? Math.min(1, ap * 4) : g_val(o.palanca, t), on = 1 - a;
  const ON = g_capaF(R, 'g-panel-on', () => g_panelFijo(R, true)), OFF = g_capaF(R, 'g-panel-off', () => g_panelFijo(R, false));
  g_fundir(R, ON.b, OFF.b, a);
  const esc = on * (ap > 0 && ap < 1 ? 0.6 + 0.4 * Math.sin(t * 40) : 1);
  g_ventanaEscudo(R, t, ON.m, g_enVenC, [10, 44, 46, 150], esc, g_val(o.naves, t), (x) => 92 - x * 0.3);
  g_globo(R, t, 292, 70, a < 0.6, 2);
  // la pantalla: la ciudad, la cúpula del escudo que se deshace desde arriba al apagarse, el barrido y la onda
  R.recorte([84, 30, 190, 78]);
  for (let x = 84; x <= 190; x++) { const al = 4 + Math.floor(h(x >> 2, 1, 586) * 8); for (let y = 78 - al; y <= 78; y++) R.pset(x, y, on > 0.3 ? P.e0 : P.rojaS); if (h(x, 2, 586) > 0.85) R.pset(x, 78 - al + 2, on > 0.3 ? P.e2 : P.roja); }
  for (let an = Math.PI; an <= Math.PI * 2; an += 0.01) { const x = Math.round(137 + Math.cos(an) * 46), y = Math.round(80 + Math.sin(an) * 42), vis = (y - 38) / 42 + 0.15 > a * 1.3;
    if (vis) { R.pset(x, y, on > 0.4 ? P.e3 : P.roja); if (on > 0.4 && g_u(x, y + 1) < 0.5) R.pset(x, y + 1, P.e1); } }
  for (let y = 36; y < 78; y++) for (let x = 92; x < 182; x++) { const d = Math.hypot(x - 137, (y - 80) * 46 / 42); if (d < 45 && (y - 38) / 42 + 0.15 > a * 1.3 && Math.sin(x * 0.5 + y * 0.9 + t * 3) > 1.6 - on * 0.5) R.pset(x, y, P.e1); }
  const sx = 84 + Math.floor((t * 30) % 107); for (let y = 30; y <= 78; y++) if (g_u(sx, y) < 0.6) R.pset(sx, y, on > 0.4 ? P.e2 : P.rojaS);
  for (let x = 86; x < 140; x++) R.pset(x, Math.round(38 + Math.sin(x * 0.45 - t * 7) * 3 * on), on > 0.4 ? P.e3 : P.roja);
  R.recorte(null);
  // los relojes: las agujas caen con el apagado
  for (const [k, gy] of [[0, 44], [1, 74]]) { const an = -2.5 + 0.2 + on * (2.7 - k * 0.5) + Math.sin(t * (3 + k)) * 0.05 * on; R.linea(222, gy, Math.round(222 + Math.cos(an) * 9), Math.round(gy + Math.sin(an) * 9), P.k); R.disco(222, gy, 1.6, P.al); }
  // las luces (de derecha a izquierda se apagan) y el aviso
  for (let j = 0; j < 10; j++) { const vivo = ap < 0.98 - (9 - j) * 0.09, parp = Math.sin(t * (2 + j * 0.6) + j * 1.7) > -0.5;
    R.disco(91 + j * 10, 94, 2.4, vivo ? (parp ? P.e3 : P.e2) : P.sJ); if (vivo) { R.pset(90 + j * 10, 93, P.e4); if (parp) g_halo(R, 91 + j * 10, 94, 5, P.e2, 0.4); } }
  { const enc = ap > 0.02 && Math.sin(t * 8) > 0; R.disco(204, 94, 3.4, enc ? P.roja : ap > 0.02 ? P.rojaS : P.e1); if (enc) { R.pset(203, 93, P.alarmaL); g_halo(R, 204, 94, 10, P.roja, 0.6); } }
  // un interruptor que salta solo cuando cae el escudo
  { const x = 88 + 3 * 14, y = 106 + 2 * 15, ab = ap > 0.3; R.rect(x + 3, y + 3, x + 6, y + 8, P.k); R.rect(x + 4, ab ? y + 6 : y + 2, x + 5, ab ? y + 9 : y + 5, P.m5); }
  // la cifra de la carga del escudo: de 100 a 0
  { const v = String(Math.max(0, Math.round(100 * (1 - ap)))); g_cifras(R, v, 236 - v.length * 12 + 2, 110, on > 0.4 ? P.e3 : P.roja, 3, on > 0.4 ? P.e4 : P.alarmaL); }
  // la palanca: el vástago, la empuñadura de bronce con su puño rojo oscuro; chispas al bajarla
  const py = Math.round(100 + pal * 40);
  R.rect(158, 96, 162, py, P.bzS); R.rect(158, 96, 158, py, P.bz); R.rect(146, py - 3, 178, py + 3, P.k); R.rect(147, py - 2, 177, py + 2, P.bz); R.rect(147, py - 2, 177, py - 2, P.bzL); R.rect(147, py + 2, 177, py + 2, P.bzS);
  R.rect(170, py - 3, 180, py + 3, P.k); R.rect(171, py - 2, 179, py + 2, P.alS); R.rect(171, py - 2, 179, py - 2, P.alL);
  if (ap > 0.02 && ap < 0.22) for (let k = 0; k < 7; k++) { const u = ((t * 2.5 + k * 0.14) % 1); R.pset(Math.round(160 + (h(k, 1, 587) - 0.5) * 22 * u), Math.round(py - 4 - u * 10 + u * u * 22), u < 0.4 ? P.e4 : P.e2); }
  return { encuadre: 'pasillo', camara: 'panel', suelo: 180, libre: [0, 320], palanca: [160, py], pantalla: [84, 30, 190, 78], ranura: [156, 96, 164, 146], cifra: [182, 108, 240, 126], ventana: [10, 44, 46, 150], apagado: ap };
}

// la boca de la cueva (lo que da al desierto) y el techo de roca de la estación
const g_enBocaE = (x, y) => y < 150 && ((x - 14) / 58) ** 2 + ((y - 104) / 70) ** 2 + (h(x >> 2, y >> 2, 600) - 0.5) * 0.16 < 1;

const g_techoE = (x) => 24 + Math.sin(x * 0.05) * 4 + Math.sin(x * 0.13 + 1) * 2 + h(x >> 2, 1, 601) * 3;

const g_PUE = [258, 110, 32];   // la puerta redonda: centro y radio

// roca con estratos: P = [del más oscuro al más claro]; o.luz(x, y), o.k, o.labrada (marcas de cincel), o.dentro
function g_roca(R, x0, y0, x1, y1, P, o = {}) {
  const k = o.k ?? 0, top = P.length - 1;
  for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) { if (o.dentro && !o.dentro(x, y)) continue;
    const s = Math.sin((y + Math.sin(x * 0.045 + k) * 7 + h(x >> 4, 1, k) * 3) * 0.42), n0 = h(x >> 2, y >> 1, k + 1), n1 = h(x, y, k + 2);
    let n = (o.base ?? 2.6) + s * 0.55 + (n0 - 0.5) * 1.1 + (n1 - 0.5) * 0.6 + (Math.abs(s) < 0.08 ? -0.9 : 0);
    if (o.labrada && ((x * 2 + y * 3) % 11 === 0) && h(x >> 3, y >> 3, k + 3) < 0.5) n -= 0.7;
    if (o.luz) n += o.luz(x, y);
    R.pset(x, y, P[Math.max(0, Math.min(top, Math.floor(n + g_u(x, y) - 0.5)))]); }
}

function g_estacionFijo(R) {
  const { pset, rect, linea, poligono, disco } = R, P = g_P, RO = [P.r0, P.r1, P.r2, P.r3, P.r4, P.r5, P.r6];
  // fuera, por la boca: el cielo de la mañana, el sol bajo con su halo, las mesetas lejanas y las dunas
  for (let y = 30; y < 150; y++) for (let x = 0; x < 76; x++) { if (!g_enBocaE(x, y)) continue; const u = (y - 34) / 78;
    pset(x, y, [P.ci0, P.ci1, P.ci2, P.ci3, P.ci4][Math.max(0, Math.min(4, Math.floor(u * 4.6 + g_u(x, y) - 0.3)))]); }
  for (let y = 70; y < 112; y++) for (let x = 20; x < 70; x++) { const d = Math.hypot(x - 44, y - 92); if (g_enBocaE(x, y) && d > 7 && d < 20 && g_u(x, y) < (1 - d / 20) * 0.8) pset(x, y, g_mez(R.pget(x, y), P.sol, 0.5)); }
  disco(44, 92, 7, (x, y) => (g_enBocaE(x, y) ? P.sol : R.pget(x, y)));
  g_CAPA_ACTUAL.foto();
  for (let x = 0; x < 76; x++) { const top = 104 + Math.round(Math.sin(x * 0.09) * 2 + (x > 30 && x < 54 ? -6 + Math.abs(x - 42) * 0.4 : 0)); for (let y = top; y < 112; y++) if (g_enBocaE(x, y)) pset(x, y, y === top ? P.mesaS : (x + y) % 5 ? P.mesa : P.mesaS); }
  for (let y = 108; y < 150; y++) for (let x = 0; x < 76; x++) { if (!g_enBocaE(x, y)) continue; const cr = Math.sin(x * 0.07 + 1.5) * 5 + Math.sin(x * 0.19) * 2, v = y - 108 - cr;
    const lado = Math.cos(x * 0.07 + 1.5) * 0.35 + Math.cos(x * 0.19) * 0.38; let c = v < 0 ? (y < 112 ? P.mesa : P.duL) : v < 14 ? (lado > 0 ? P.duS : P.du) : P.du;
    if (v >= 14 && (Math.floor(y * 0.9 + Math.sin(x * 0.3) * 1.5) % 4 === 0)) c = P.duS; if (v >= 0 && v < 1) c = P.duL; pset(x, y, c); }
  // la roca: techo, muros (labrado al fondo, en bruto junto a la boca) y el canto de la boca, encendido por el sol
  g_roca(R, 0, 0, 319, 149, RO, { k: 602, base: 2.6, labrada: true, dentro: (x, y) => !g_enBocaE(x, y) });
  for (let x = 0; x < 320; x++) { const tc = g_techoE(x); for (let y = 0; y < tc; y++) if (!g_enBocaE(x, y)) pset(x, y, g_mez(R.pget(x, y), P.r0, y > tc - 3 ? 0.15 : 0.45)); pset(x, Math.round(tc), P.r1); }
  for (let y = 30; y < 150; y++) for (let x = 0; x < 82; x++) { if (g_enBocaE(x, y)) continue; let d = 99; for (let i = 1; i < 6; i++) if (g_enBocaE(x - i, y) || g_enBocaE(x, y + i) || g_enBocaE(x, y - i)) { d = i; break; }
    if (d < 6) pset(x, y, d < 2 ? P.r6 : d < 4 ? P.r5 : g_mez(R.pget(x, y), P.r5, 0.5)); }
  // el suelo: roca con la arena que ha entrado por la boca, ondas, guijarros y las huellas de la noche
  for (let y = 146; y < 180; y++) for (let x = 0; x < 320; x++) { if (g_enBocaE(x, y)) continue; const ar = 1.2 - x / 190 + (h(x >> 3, y >> 2, 603) - 0.5) * 0.5 + (y - 146) / 60;
    let c; if (ar > 0.5) c = (Math.floor(y * 0.8 + Math.sin(x * 0.12) * 2) % 5 === 0) ? P.duS : ar > 0.85 ? P.du : P.duD;
    else { const n = 3 + (h(x >> 1, y, 604) - 0.5) * 1.2 + (h(x >> 3, y >> 2, 605) - 0.5) * 1.4; c = RO[Math.max(1, Math.min(5, Math.floor(n + g_u(x, y) - 0.5)))]; }
    pset(x, y, c); }
  for (let y = 146; y < 150; y++) for (let x = 70; x < 320; x++) if (!g_enBocaE(x, y)) pset(x, y, g_mez(R.pget(x, y), P.r0, 0.35 - (y - 146) * 0.07));
  for (let k = 0; k < 12; k++) { const x = 78 + k * 13 + (k % 2) * 3, y = 160 + (k % 2) * 5 + Math.round(Math.sin(k) * 2); rect(x, y, x + 2, y + 1, P.duD); pset(x + 1, y + 2, P.r2); }
  for (let k = 0; k < 18; k++) { const x = 90 + Math.floor(h(k, 1, 606) * 220), y = 152 + Math.floor(h(k, 2, 606) * 26); rect(x, y, x + 1, y, P.r5); pset(x, y + 1, P.r1); }
  // los cables del techo, con sus grapas (la bombilla se mece en cada fotograma)
  for (let x = 78; x < 320; x++) { const y = Math.round(34 + Math.sin((x - 78) / 242 * Math.PI * 3) * 2.5 + (x - 78) * -0.02); pset(x, y, P.k); pset(x, y + 1, P.r1); if ((x - 78) % 60 === 0) { rect(x - 1, y - 2, x + 1, y, P.m3); } }
  // el condensador de rocío: el tanque con sus flejes y remaches, el tubo que sube, el reloj, la llave y la pila de piedra
  rect(98, 30, 101, 70, P.m2); rect(98, 30, 98, 70, P.m4); rect(96, 30, 103, 32, P.m3);
  for (let y = 70; y <= 140; y++) for (let x = 86; x <= 114; x++) { const u = (x - 86) / 28, top = 76 - Math.round(Math.sqrt(Math.max(0, 1 - ((x - 100) / 14) ** 2)) * 6); if (y < top) continue;
    let c = u < 0.12 ? P.m4 : u < 0.3 ? P.m5 : u < 0.55 ? P.m4 : u < 0.8 ? P.m3 : P.m2; if ([88, 110, 132].includes(y)) c = P.m1; if ([89, 111, 133].includes(y) && x % 4 === 0) c = P.m5;
    if (h(x, y >> 2, 607) > 0.9 && y > 90) c = P.ox; if (x === 86 || x === 114) c = P.m1; pset(x, y, c); }
  for (let x = 86; x <= 114; x++) if (h(x, 1, 608) < 0.35) for (let j = 0; j < 4 + h(x, 2, 608) * 10; j++) pset(x, 112 + j, g_mez(R.pget(x, 112 + j), P.ox, 0.5));
  disco(100, 99, 5, P.m1); disco(100, 99, 4, P.tap4); linea(100, 99, 102, 96, P.k); pset(100, 99, P.alS);
  disco(92, 122, 3.5, P.ox); disco(92, 122, 2.2, P.r1); linea(89, 122, 95, 122, P.oxL); linea(92, 119, 92, 125, P.oxL);
  rect(114, 126, 120, 129, P.m3); rect(114, 126, 120, 126, P.m5); rect(119, 129, 121, 132, P.m2);
  rect(110, 136, 132, 147, P.r1); rect(111, 136, 131, 138, P.r5); rect(112, 139, 130, 141, P.agua); rect(112, 139, 130, 139, P.aguaL); rect(111, 142, 131, 146, P.r3); rect(110, 147, 132, 148, P.r0);
  // el mapa clavado (sin letras: curvas de nivel, una cuadrícula y unos puntos)
  rect(138, 58, 186, 92, P.papel); rect(138, 58, 186, 58, P.papelS); rect(186, 58, 186, 92, P.papelS); rect(139, 92, 186, 93, P.r1);
  for (let y = 60; y < 92; y++) for (let x = 140; x < 186; x++) { const d = Math.hypot(x - 158, (y - 74) * 1.3) + Math.sin(x * 0.3) * 1.5 + Math.sin(y * 0.4); if (Math.abs(d % 6 - 3) < 0.45) pset(x, y, P.papelS); if ((x - 140) % 12 === 0 && y % 2) pset(x, y, P.papelS); }
  for (const [x, y] of [[150, 68], [172, 80], [162, 74]]) { pset(x, y, P.alS); pset(x + 1, y, P.alS); } linea(150, 68, 162, 74, P.al); linea(162, 74, 172, 80, P.al);
  for (const [x, y] of [[139, 59], [185, 59], [139, 91], [185, 91]]) pset(x, y, P.m5);
  // el banco de trabajo: tablero, patas, la radio vieja con su antena, herramientas, una jarra y una caja debajo
  rect(134, 124, 196, 129, P.t2); rect(134, 124, 196, 124, P.t4); rect(134, 129, 196, 129, P.t0); for (let x = 136; x < 196; x += 7) pset(x, 126, P.t1);
  for (const x of [136, 192]) { rect(x, 130, x + 3, 150, P.t1); rect(x, 130, x, 150, P.t3); }
  rect(138, 140, 194, 141, P.t0);
  rect(140, 106, 164, 123, P.m1); rect(141, 107, 163, 122, P.m3); rect(141, 107, 163, 107, P.m5); rect(143, 109, 153, 116, P.k); for (let y = 110; y < 116; y += 2) rect(144, y, 152, y, P.m2);
  disco(158, 113, 3, P.m1); disco(158, 113, 2, P.m4); pset(158, 112, P.k); for (let x = 143; x < 162; x += 3) pset(x, 120, P.m2);
  linea(162, 106, 172, 70, P.m4); pset(172, 69, P.alS);
  linea(168, 122, 180, 121, P.m4); rect(166, 121, 169, 123, P.m3); disco(181, 121, 1.5, P.m3);
  rect(184, 114, 191, 123, P.ox); rect(185, 114, 186, 123, P.oxL); rect(185, 112, 190, 113, P.ox); rect(191, 116, 193, 119, P.ox);
  rect(146, 143, 172, 150, P.t1); rect(146, 143, 172, 144, P.t3); for (let x = 148; x < 172; x += 6) linea(x, 145, x, 150, P.t0);
  for (let a = 0; a < 6.28; a += 0.3) { pset(Math.round(182 + Math.cos(a) * 5), Math.round(147 + Math.sin(a) * 2), P.du); pset(Math.round(182 + Math.cos(a) * 3), Math.round(147 + Math.sin(a) * 1.2), P.duS); }
  // la hornacina labrada con tarros y un rollo de cuerda
  for (let y = 74; y <= 118; y++) for (let x = 196; x <= 214; x++) { const den = y > 80 || Math.hypot(x - 205, y - 80) < 9; if (den) pset(x, y, y === 96 || y === 97 ? P.r4 : x < 199 ? P.r0 : P.r1); }
  for (const [x, w, c] of [[198, 5, P.ox], [204, 4, P.agua], [209, 4, P.du]]) { rect(x, 89, x + w - 1, 95, c); rect(x + 1, 87, x + w - 2, 88, c); rect(x, 89, x, 95, P.r5); }
  for (let a = 0; a < 6.28; a += 0.25) { pset(Math.round(205 + Math.cos(a) * 6), Math.round(110 + Math.sin(a) * 4), P.duD); pset(Math.round(205 + Math.cos(a) * 4), Math.round(110 + Math.sin(a) * 2.5), P.du); }
  // la puerta redonda de acero: el marco en la roca con franjas de aviso, la hoja con pernos y óxido, las bisagras
  const [cx, cy, r] = g_PUE;
  for (let y = cy - r - 8; y <= Math.min(149, cy + r + 8); y++) for (let x = cx - r - 12; x <= cx + r + 8; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy), an = Math.atan2(dy, dx);
    if (d > r + 8) continue; let c;
    if (d > r + 4.5) c = ((Math.floor((an + Math.PI) / (Math.PI / 14)) % 2) ? P.amar : P.k); else if (d > r + 0.5) c = d > r + 3.5 ? P.m4 : dx + dy < 0 ? P.m3 : P.m2;
    else { const u = d / r; c = u > 0.93 ? P.m1 : u > 0.62 && u < 0.66 ? P.m1 : (dx * -0.6 + dy * -0.8) / r > 0.35 + u * 0.1 ? P.m4 : u < 0.62 ? (dx + dy < 0 ? P.m3 : P.m2) : P.m3;
      if (h(x >> 1, y >> 2, 609) > 0.93 || (h(x, 1, 610) < 0.12 && dy > 0 && (y - cy) % 3 < 2)) c = P.ox; }
    pset(x, y, c); }
  for (let k = 0; k < 12; k++) { const an = k / 12 * Math.PI * 2, x = Math.round(cx + Math.cos(an) * (r - 5)), y = Math.round(cy + Math.sin(an) * (r - 5)); rect(x - 1, y - 1, x + 1, y + 1, P.m1); pset(x - 1, y - 1, P.m5); for (let j = 2; j < 6; j++) pset(x, y + j, g_mez(R.pget(x, y + j), P.ox, 0.4)); }
  for (const y of [cy - 16, cy + 10]) { rect(cx - r - 10, y, cx - r + 4, y + 8, P.m1); rect(cx - r - 9, y + 1, cx - r + 3, y + 7, P.m3); rect(cx - r - 9, y + 1, cx - r + 3, y + 1, P.m5); rect(cx - r - 6, y - 2, cx - r - 4, y + 10, P.m2); }
  rect(cx - r - 8, 148, cx + r + 8, 150, P.m2); rect(cx - r - 8, 148, cx + r + 8, 148, P.m4);
  // la baliza de alarma encima de la puerta, en su ménsula (la luz se pinta en cada fotograma)
  rect(cx - 6, 69, cx + 6, 71, P.m2); rect(cx - 6, 69, cx + 6, 69, P.m4); rect(cx - 1, 66, cx + 1, 68, P.m1);
  // las cajas de la derecha (madera con flejes y números de lote) y un rollo de manguera
  for (const [x0, y0, x1, y1] of [[292, 126, 318, 150], [296, 108, 314, 126]]) { rect(x0, y0, x1, y1, P.t2); rect(x0, y0, x1, y0 + 1, P.t4); rect(x0, y0, x0, y1, P.t3); rect(x1, y0, x1, y1, P.t0);
    for (let y = y0 + 3; y < y1; y += 4) linea(x0 + 1, y, x1 - 1, y, P.t1); rect(x0 + 2, y0 + 1, x0 + 3, y1, P.m3); rect(x1 - 3, y0 + 1, x1 - 2, y1, P.m3); }
  b_gota(R, 303, 132, P.amar, 1); b_flechas(R, 302, 113, P.amar);
  // la luz: la mañana que entra por la boca (con su haz), y una bombilla débil en el techo; la boca no se toca
  const haz = (x, y) => { const a0 = 0.55 * (x - 40), a1 = 1.1 * (x - 64); return y > a0 + 70 && y > a1 - 10 && y < (x - 40) * 1.6 + 120 ? 1 : 0; };
  g_iluminar(R, (x, y) => 0.42 + 1.05 * Math.exp(-Math.hypot(x - 30, (y - 104) * 0.8) / 72) + 0.4 * Math.exp(-Math.hypot(x - 164, y - 46) / 46) + haz(x, y) * 0.25, P.nocheR, P.calidoR, g_enBocaE);
  for (let y = 40; y < 180; y++) for (let x = 40; x < 240; x++) if (!g_enBocaE(x, y) && haz(x, y) && y > 60 && g_u(x, y) < 0.4) pset(x, y, g_mez(R.pget(x, y), P.calidoR, 0.14));
}
function g_estacion(R, t, o) {
  const P = g_P, al = g_val(o.alarma, t), gp = g_val(o.golpes, t), [cx, cy, r] = g_PUE;
  const capa = g_capaF(R, 'g-estacion', () => g_estacionFijo(R)); R.copiar(capa.b);
  const m = capa.m;
  // fuera: nubes de polvo de tres tonos a tres velocidades, un halcón que planea y la arena que vuela sobre la duna
  R.recorte([0, 30, 74, 112]);
  [[0.8, P.nu2, 8], [1.6, P.nu1, 11], [2.6, P.nu0, 9]].forEach(([v, col, w], c) => { for (let k = 0; k < 2; k++) { const x0 = ((h(k, c, 611) * 140 + t * v * 2) % 140) - 30, y0 = 44 + c * 10 + h(k, c, 612) * 10;
    for (let j = -2; j <= 2; j++) for (let i = -w; i <= w; i++) { const x = Math.round(x0 + i), y = Math.round(y0 + j); if ((i / w) ** 2 + (j / 2.4) ** 2 > 1 || x < 0 || y < 0 || !m[y * 320 + x]) continue; R.pset(x, y, j < 0 ? P.nu0 : col); } } });
  { const a = t * 0.5, x = Math.round(36 + Math.cos(a) * 16), y = Math.round(58 + Math.sin(a) * 5), f = Math.floor(t * 5) % 2; if (m[y * 320 + x]) { R.pset(x, y, P.r1); R.pset(x - 1, y - f, P.r1); R.pset(x + 1, y - f, P.r1); R.pset(x - 2, y - 2 * f + 1, P.r1); R.pset(x + 2, y - 2 * f + 1, P.r1); } }
  R.recorte(null);
  for (let k = 0; k < 10; k++) { const u = ((t * 0.6 + h(k, 1, 613)) % 1), x = Math.round(u * 120), y = Math.round(112 + h(k, 2, 613) * 38 + Math.sin(t * 3 + k) * 1); if (g_enBocaE(x, y) || (y > 145 && x < 110)) { R.pset(x, y, P.duL); if (g_u(x, y) < 0.5) R.pset(x - 1, y, P.du); } }
  // las motas de polvo en el haz de luz
  for (let k = 0; k < 16; k++) { const x = Math.round(70 + h(k, 1, 614) * 140 + Math.sin(t * 0.4 + k) * 5), y = Math.round(70 + ((h(k, 2, 614) * 100 + t * (1 + k % 3)) % 100)); if (y > (x - 40) * 0.55 + 70 && !g_enBocaE(x, y)) g_tin(R, x, y, P.calidoR, 0.5); }
  // el ratón del desierto que da saltitos junto a la boca
  { const c = (t % 5) / 5, x = Math.round(26 + c * 34), salto = Math.abs(Math.sin(c * Math.PI * 6)) * 4, y = Math.round(149 - salto), d = 1;
    R.rect(x, y - 3, x + 3, y - 1, P.duS); R.pset(x + 4, y - 3, P.duS); R.pset(x + 4, y - 4, P.duD); R.pset(x + 5, y - 3, P.r0); R.pset(x + 1, y, P.duD); R.pset(x + 3, y, P.duD); R.linea(x - 1, y - 2, x - 5, y - 1 - Math.round(salto * 0.3), P.duD); R.pset(x - 6, y - 2, P.r2); }
  // la gota del condensador que cae a la pila, y sus anillos
  { const u = (t % 1.6) / 1.6; if (u < 0.6) R.pset(120, Math.round(132 + u * u * 20), P.aguaL); else { const rr = (u - 0.6) * 12; for (let a = 0; a < 6.28; a += 0.6) R.pset(Math.round(120 + Math.cos(a) * rr), Math.round(139 + Math.sin(a) * rr * 0.3), P.aguaL); } }
  // la radio: dos luces que parpadean y el dial que oscila
  R.pset(146, 119, Math.sin(t * 5) > 0 ? P.verde : P.m2); R.pset(150, 119, Math.sin(t * 2.3 + 1) > 0.3 ? P.ambar : P.m2);
  R.pset(Math.round(158 + Math.cos(t * 0.8) * 1.5), Math.round(113 + Math.sin(t * 0.8) * 1.5), P.k);
  // la bombilla enjaulada que se mece en su cable
  { const sw = Math.sin(t * 1.1) * 2.5, bx = Math.round(164 + sw), by = 46; R.linea(164, 34, bx, by - 3, P.k); R.rect(bx - 2, by - 3, bx + 2, by - 2, P.m2); R.disco(bx, by, 2.4, P.ambar); R.pset(bx - 1, by - 1, P.luz);
    for (const dx of [-3, 0, 3]) R.linea(bx + dx * 0.7, by - 2, bx + dx, by + 2, P.m1); g_halo(R, bx, by, 10, P.ambar, 0.45); }
  // el volante de la puerta (se sacude con los golpes) y lo que suelta el marco
  g_volante(R, t, cx, cy, 12, gp);
  if (gp > 0.02) g_polvo(R, t, gp, cx - r, cx + r, cy - r - 6, false);
  // la baliza: gira roja, su haz barre los muros y, cuando mira hacia aquí, destella
  g_baliza(R, t, cx, 64, al, [0, 0, 319, 149], g_enBocaE);
  return { encuadre: 'estacion', camara: 'general', suelo: 150, libre: [40, 250], boca: [0, 34, 72, 150], salida: [10, 150], puerta: { centro: [cx, cy], radio: r, marco: r + 8, bisagras: cx - r - 6 },
    baliza: [cx, 64], banco: [134, 124, 196, 150], condensador: [84, 70, 118, 146], radio: [140, 106, 164, 123], mapa: [138, 58, 186, 92], cajas: [292, 108, 318, 150], bombilla: [164, 46], sol: [44, 92], horizonte: 112, alarma: al };
}

// el volante de una puerta estanca: aro, cuatro radios y el cubo; con golpes, se sacude a tirones
function g_volante(R, t, cx, cy, r, gp) {
  const P = g_P, an = 0.3 + (gp > 0.02 ? Math.sin(t * 23) * 0.06 * gp + (Math.sin(t * 2.1) > 0.7 ? 0.15 * gp : 0) : 0);
  for (let a = 0; a < 6.28; a += 0.6 / r) { const x = Math.round(cx + Math.cos(a) * r), y = Math.round(cy + Math.sin(a) * r); R.pset(x, y, P.k); R.pset(x, y + 1, P.k); R.pset(x, y - 1, Math.sin(a) < 0 ? P.ox : P.oxL); }
  for (let k = 0; k < 4; k++) { const a = an + k * Math.PI / 2; R.linea(cx, cy, Math.round(cx + Math.cos(a) * r), Math.round(cy + Math.sin(a) * r), P.k); R.linea(cx, cy - 1, Math.round(cx + Math.cos(a) * r), Math.round(cy - 1 + Math.sin(a) * r), P.oxL); }
  R.disco(cx, cy, r * 0.28 + 1, P.k); R.disco(cx, cy, r * 0.28, P.m4); R.pset(cx - 1, cy - 1, P.m5);
}

// el polvo y las chispas que suelta el marco de la puerta con cada golpe; delante = true: más grueso y más cerca
function g_polvo(R, t, gp, x0, x1, y0, delante) {
  if (gp <= 0.02) return;
  const P = g_P, golpe = (t * 1.3) % 1;
  for (let k = 0; k < (delante ? 10 : 14) * gp; k++) { const u = (t * (0.5 + h(k, 1, 615) * 0.4) + h(k, 2, 615)) % 1, x = Math.round(x0 + h(k, 3, 615) * (x1 - x0) + Math.sin(t * 2 + k) * 2), y = Math.round(y0 + u * (delante ? 130 : 90));
    R.pset(x, y, delante ? P.r4 : P.r5); if (delante && k % 2) R.pset(x + 1, y, P.r3); }
  if (golpe < 0.15) for (let k = 0; k < 6; k++) { const a = h(k, Math.floor(t * 1.3), 616) * 6.28, d = golpe * 60; R.pset(Math.round((x0 + x1) / 2 + 4 + Math.cos(a) * d), Math.round(y0 + 30 + Math.sin(a) * d * 0.5), golpe < 0.07 ? P.ambar : P.fuego3); }
}

// la baliza de alarma en (bx, by): domo rojo con su reflector que gira. Su luz es un HAZ LIMPIO: una cuña estrecha que
// sale del domo y barre a izquierda y derecha (se acorta cuando apunta hacia nosotros o hacia la pared), que se apaga
// con la distancia y deja en el muro una manchita pequeña; cuando apunta hacia aquí, el domo destella. Solo pinta dentro
// de zona [x0, y0, x1, y1] y fuera de fuera(x, y)
function g_baliza(R, t, bx, by, al, zona, fuera, s = 1) {
  const P = g_P;
  R.disco(bx, by, 4 * s, P.alarmaS); R.disco(bx, by - 0.5, 3.2 * s, al > 0.02 ? P.alarma : P.rojaS); R.pset(bx - Math.round(s), by - Math.round(2 * s), P.alarmaL);
  if (al <= 0.02) return;
  const a = t * 3.4, xs = Math.sin(a), mira = Math.cos(a);
  // el reflector que gira dentro del domo
  R.pset(Math.round(bx + xs * 2.5 * s), by, hex('#ffffff')); R.pset(Math.round(bx + xs * 2.5 * s), by - 1, P.alarmaL);
  if (mira > 0.55) { const f = (mira - 0.55) / 0.45; g_halo(R, bx, by, 14 * s, P.alarma, 0.55 * al * f); g_halo(R, bx, by, 6 * s, P.alarmaL, 0.85 * al * f); }
  // el haz: de lado se ve largo; de frente o de espaldas, corto (perspectiva). Borde nítido, sin trama
  const ax = Math.abs(xs); if (ax < 0.12) return;
  const dir = xs > 0 ? 1 : -1, L = (40 + 150 * ax) * s, pend = 0.3, w0 = 1.2 * s, ab = 0.075 + 0.05 * (1 - ax);
  for (let d = 3; d <= L; d++) { const x = Math.round(bx + dir * d); if (x < zona[0] || x > zona[2]) break;
    const yc = by + d * pend, w = w0 + d * ab, u = d / L, fuerza = al * 0.5 * (1 - u) ** 1.3 * (0.55 + 0.45 * ax);
    for (let y = Math.max(zona[1], Math.ceil(yc - w)); y <= Math.min(zona[3], Math.floor(yc + w)); y++) { if (fuera && fuera(x, y)) continue;
      if (x > 272 && y < 50) continue;   // la zona de Atom queda tranquila
      const q = 1 - Math.abs(y - yc) / w, aa = fuerza * (q > 0.55 ? 1 : 0.55); if (aa > 0.03) g_tin(R, x, y, q > 0.75 && u < 0.45 ? P.alarmaL : P.alarma, aa); } }
  // la manchita donde el haz da en el muro (pequeña y sin trama)
  const mx = bx + dir * L * 0.92, my = by + L * 0.92 * pend, rw = (5 + 4 * ax) * s, rh = 3.4 * s;
  for (let y = Math.round(my - rh); y <= Math.round(my + rh); y++) for (let x = Math.round(mx - rw); x <= Math.round(mx + rw); x++) {
    if (x < zona[0] || x > zona[2] || y < zona[1] || y > zona[3] || (x > 272 && y < 50) || (fuera && fuera(x, y))) continue; const q = 1 - ((x - mx) / rw) ** 2 - ((y - my) / rh) ** 2; if (q > 0) g_tin(R, x, y, P.alarma, al * 0.22 * q); }
}
// lo que va por delante en la estación: una caja de primer término a la izquierda y la roca del borde derecho
function g_estacionDelante(R, t) {
  const P = g_P, { rect, linea, pset } = R;
  rect(4, 158, 42, 180, P.k); rect(5, 159, 41, 179, P.t2); rect(5, 159, 41, 161, P.t4); rect(5, 159, 6, 179, P.t3); rect(40, 159, 41, 179, P.t0);
  for (let y = 165; y < 180; y += 5) linea(6, y, 39, y, P.t1); rect(10, 160, 12, 179, P.m3); rect(34, 160, 36, 179, P.m3); b_flechas(R, 17, 165, P.amarS);
  for (let y = 0; y < 180; y++) { const w = 12 + Math.round(Math.sin(y * 0.07) * 3 + h(y >> 3, 1, 617) * 3); for (let x = 319 - w; x < 320; x++) pset(x, y, x === 319 - w ? P.k : (Math.sin((y + x * 0.3) * 0.42) > 0.6 ? P.r2 : h(x >> 1, y >> 1, 618) < 0.3 ? P.r0 : P.r1)); }
}
function g_puertaFijo(R) {
  const { pset, rect, linea, disco } = R, P = g_P, RO = [P.r0, P.r1, P.r2, P.r3, P.r4, P.r5, P.r6], cx = 166, cy = 98, r = 46;
  g_roca(R, 0, 0, 319, 179, RO, { k: 620, base: 2.5, labrada: true });
  // el suelo de roca con arena, guijarros y las huellas de la huida hacia la izquierda
  for (let y = 150; y < 180; y++) for (let x = 0; x < 320; x++) { const ar = 0.9 - x / 400 + (h(x >> 3, y >> 2, 621) - 0.5) * 0.6; const n = 3 + (h(x >> 1, y, 622) - 0.5) * 1.2;
    pset(x, y, ar > 0.55 ? ((Math.floor(y * 0.7 + Math.sin(x * 0.1) * 2) % 4 === 0) ? P.duS : P.duD) : RO[Math.max(1, Math.min(5, Math.floor(n + g_u(x, y) - 0.5)))]); }
  rect(0, 150, 319, 151, P.r1);
  for (let k = 0; k < 8; k++) { const x = 150 - k * 19, y = 162 + (k % 2) * 7; rect(x, y, x + 3, y + 1, P.r1); pset(x + 1, y + 2, P.r0); }
  // la hoja: marco en la roca con franjas de aviso, hoja abombada con pernos, óxido y arañazos; bisagras a la izquierda
  for (let y = cy - r - 10; y <= 151; y++) for (let x = cx - r - 16; x <= cx + r + 10; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy), an = Math.atan2(dy, dx);
    if (d > r + 9) continue; let c;
    if (d > r + 5.5) c = ((Math.floor((an + Math.PI) / (Math.PI / 16)) % 2) ? P.amar : P.k); else if (d > r + 0.5) c = d > r + 4.5 ? P.m4 : dx + dy < 0 ? P.m3 : P.m2;
    else { const u = d / r; c = u > 0.94 ? P.m1 : (u > 0.66 && u < 0.7) || (u > 0.36 && u < 0.39) ? P.m1 : (dx * -0.6 + dy * -0.8) / r > 0.3 + u * 0.15 ? P.m4 : u < 0.66 ? (dx + dy < 0 ? P.m3 : P.m2) : P.m3;
      if (h(x >> 1, y >> 2, 623) > 0.94 || (h(x, 1, 624) < 0.1 && dy > 0 && (y - cy) % 3 < 2)) c = P.ox; if (h(x, y, 625) > 0.985) c = P.m5; }
    pset(x, y, c); }
  for (let k = 0; k < 16; k++) { const an = k / 16 * Math.PI * 2, x = Math.round(cx + Math.cos(an) * (r - 7)), y = Math.round(cy + Math.sin(an) * (r - 7)); rect(x - 2, y - 2, x + 1, y + 1, P.m1); rect(x - 2, y - 2, x, y - 2, P.m5); for (let j = 2; j < 9; j++) pset(x, y + j, g_mez(R.pget(x, y + j), P.ox, 0.4 - j * 0.03)); }
  for (const [x0, y0, x1, y1] of [[140, 70, 152, 84], [178, 112, 196, 118], [150, 120, 154, 134]]) linea(x0, y0, x1, y1, P.m5);
  for (const y of [cy - 32, cy + 16]) { rect(cx - r - 16, y, cx - r + 6, y + 14, P.m1); rect(cx - r - 15, y + 1, cx - r + 5, y + 13, P.m3); rect(cx - r - 15, y + 1, cx - r + 5, y + 2, P.m5); rect(cx - r - 10, y - 3, cx - r - 6, y + 17, P.m2); rect(cx - r - 10, y - 3, cx - r - 10, y + 17, P.m4); for (const yy of [y + 4, y + 10]) pset(cx - r - 1, yy, P.m5); }
  // la caja de mandos de la derecha con su tubo, y las cajas de la izquierda con un farol apagado
  rect(240, 84, 272, 124, P.k); rect(241, 85, 271, 123, P.m3); rect(241, 85, 271, 86, P.m5); rect(244, 90, 268, 102, P.m1); for (let k = 0; k < 4; k++) { disco(248 + k * 6, 112, 2.2, P.m1); disco(248 + k * 6, 112, 1.4, [P.alarmaS, P.amarS, P.m2, P.m2][k]); } rect(250, 118, 262, 120, P.m2);
  rect(262, 30, 266, 84, P.m2); rect(262, 30, 262, 84, P.m4); rect(260, 50, 268, 52, P.m1);
  rect(236, 40, 256, 42, P.m2); rect(236, 40, 256, 40, P.m4); rect(244, 42, 248, 44, P.m1);
  for (const [x0, y0, x1, y1] of [[18, 124, 72, 150], [26, 106, 60, 124]]) { rect(x0, y0, x1, y1, P.t2); rect(x0, y0, x1, y0 + 1, P.t4); rect(x0, y0, x0, y1, P.t3); rect(x1, y0, x1, y1, P.t0);
    for (let y = y0 + 4; y < y1; y += 5) linea(x0 + 1, y, x1 - 1, y, P.t1); rect(x0 + 3, y0 + 1, x0 + 5, y1, P.m3); rect(x1 - 5, y0 + 1, x1 - 3, y1, P.m3); }
  b_gota(R, 41, 129, P.amar, 2); for (const x of [30, 62]) for (let y = 131; y < 145; y++) if ((y + x) % 6 < 3) R.rect(x, y, x + 3, y, P.amar); rect(38, 96, 46, 105, P.m1); rect(39, 97, 45, 104, P.m3); rect(40, 98, 44, 103, P.ambar); rect(41, 94, 43, 95, P.m2);
  // grietas de la roca, salientes con su canto de luz, un cable con grapas y un bidón de agua colgado en su gancho
  for (const [gx, gy, L] of [[30, 20, 40], [222, 10, 30], [300, 60, 50], [96, 30, 26], [284, 140, 24]]) { let x = gx; for (let j = 0; j < L; j++) { const q = h(j, gx, 627); x += q > 0.65 ? 1 : q < 0.3 ? -1 : 0; pset(x, gy + j, P.r0); if (q > 0.88) pset(x + 1, gy + j, P.r0); if (j % 5 === 0) pset(x - 1, gy + j, P.r5); } }
  for (const [bx, by, w] of [[60, 52, 18], [290, 100, 14], [200, 22, 16]]) { for (let i = 0; i < w; i++) { const al = Math.round(Math.sin(i / w * Math.PI) * 4); for (let j = 0; j <= al; j++) pset(bx + i, by - j, j === al ? P.r6 : P.r4); pset(bx + i, by + 1, P.r1); } }
  for (let x = 0; x < 240; x++) { const y = Math.round(16 + Math.sin(x / 240 * Math.PI) * 6); pset(x, y, P.k); pset(x, y + 1, P.r1); if (x % 48 === 10) rect(x - 1, y - 2, x + 1, y, P.m3); }
  linea(240, 22, 262, 30, P.k);
  rect(82, 36, 84, 40, P.m2); rect(76, 40, 92, 72, P.k); rect(77, 41, 91, 71, P.ox); rect(77, 41, 79, 71, P.oxL); rect(89, 41, 91, 71, P.r1); for (const y of [48, 64]) rect(77, y, 91, y + 1, P.r1); rect(81, 37, 87, 40, P.m3); rect(82, 72, 86, 74, P.m2);
  // la estantería de la izquierda: dos baldas de madera sobre escuadras de hierro, con tarros de barro, un rollo de
  // cuerda, una caja de filtros, la tienda de destilación enrollada y, colgadas de sus clavos, una mascarilla y otra cuerda
  for (const yb of [62, 82]) { rect(8, yb, 66, yb + 2, P.t2); rect(8, yb, 66, yb, P.t4); rect(8, yb + 2, 66, yb + 2, P.t0); for (const x of [12, 60]) { linea(x, yb + 3, x + 4, yb + 3, P.m2); linea(x + 4, yb + 3, x, yb + 8, P.m2); pset(x, yb + 3, P.m4); }
    for (let x = 8; x <= 66; x++) pset(x, yb + 3, g_mez(R.pget(x, yb + 3), P.r0, 0.6)); }
  for (const [x, w, al] of [[10, 7, 11], [19, 6, 9], [27, 8, 12]]) { for (let y = 62 - al; y < 62; y++) { const e = Math.round(Math.sin((y - 62 + al) / al * Math.PI) * 1.4); rect(x - e, y, x + w + e, y, P.ox); pset(x - e, y, P.oxL); pset(x + w + e, y, P.r1); } rect(x + 1, 61 - al, x + w - 1, 62 - al, P.r1); rect(x + 1, 58 - Math.round(al / 2), x + w - 1, 58 - Math.round(al / 2), P.oxL); }
  for (let a = 0; a < 6.28; a += 0.2) for (const rr of [6, 4, 2]) pset(Math.round(48 + Math.cos(a) * rr), Math.round(56 + Math.sin(a) * rr * 0.8), rr === 4 ? P.duS : P.du);
  rect(12, 72, 30, 81, P.m1); rect(13, 73, 29, 80, P.m3); rect(13, 73, 29, 73, P.m5); for (let x = 15; x < 28; x += 3) rect(x, 75, x + 1, 79, P.m2);
  for (let x = 34; x <= 62; x++) { const r0 = 4.2; for (let y = 73; y <= 81; y++) { const v = (y - 77) / r0; if (Math.abs(v) <= 1) pset(x, y, Math.abs(v) > 0.8 ? P.t0 : v < -0.3 ? P.duL : (x % 5 === 0 ? P.duD : P.du)); } }
  for (const x of [40, 56]) rect(x, 72, x + 1, 82, P.ox);
  for (const [x, tipo] of [[14, 'mascara'], [30, 'cuerda']]) { pset(x, 86, P.m5); pset(x, 87, P.m1);
    if (tipo === 'mascara') { rect(x - 4, 89, x + 4, 95, P.k); rect(x - 3, 90, x + 3, 94, P.m2); disco(x - 2, 92, 1.5, P.m4); disco(x + 2, 92, 1.5, P.m4); linea(x, 88, x - 4, 89, P.k); linea(x, 88, x + 4, 89, P.k); linea(x, 95, x + 1, 102, P.ox); }
    else for (let a = 0; a < 6.28; a += 0.25) { pset(Math.round(x + Math.cos(a) * 4), Math.round(93 + Math.sin(a) * 5), P.du); pset(Math.round(x + Math.cos(a) * 3), Math.round(93 + Math.sin(a) * 4), P.duD); } }
  // la pared de la derecha: la tubería que baja con su llave de volante y un manómetro, la pala apoyada y dos bidones
  rect(278, 48, 281, 150, P.m2); rect(278, 48, 278, 150, P.m4); rect(281, 48, 281, 150, P.m1); for (const y of [60, 104, 136]) { rect(276, y, 283, y + 2, P.m1); rect(276, y, 283, y, P.m5); pset(284, y + 1, P.k); }
  disco(279, 86, 6, P.k); disco(279, 86, 5, P.alarmaS); disco(279, 86, 3.6, P.k); linea(274, 86, 284, 86, P.alarmaS); linea(279, 81, 279, 91, P.alarmaS); disco(279, 86, 1.5, P.m4);
  linea(282, 70, 296, 70, P.m2); disco(300, 70, 7, P.k); disco(300, 70, 6, P.m3); disco(300, 70, 5, P.papel); for (let a = 0; a < 7; a++) { const an = 2.5 + a * 0.73; pset(Math.round(300 + Math.cos(an) * 4), Math.round(70 + Math.sin(an) * 4), P.k); } pset(304, 72, P.alarmaS); pset(303, 73, P.alarmaS);
  linea(306, 104, 312, 146, P.t1); linea(307, 104, 313, 146, P.t3); rect(305, 100, 309, 103, P.t1); R.poligono([[309, 144], [317, 143], [318, 152], [311, 154]], P.m3); linea(309, 144, 317, 143, P.m5); linea(311, 154, 318, 152, P.m1);
  for (const [x0, h0] of [[284, 18], [296, 14]]) { const y0 = 150 - h0; rect(x0, y0, x0 + 10, 149, P.k); rect(x0 + 1, y0 + 1, x0 + 9, 149, P.ox); rect(x0 + 1, y0 + 1, x0 + 2, 149, P.oxL); rect(x0 + 8, y0 + 1, x0 + 9, 149, P.r1); rect(x0 + 3, y0 - 2, x0 + 6, y0, P.m2); for (const y of [y0 + 5, y0 + h0 - 5]) rect(x0 + 1, y, x0 + 9, y, P.r1); b_gota(R, x0 + 5, y0 + 7, P.amarS, 1); }
  // en el suelo: arena acumulada al pie de la puerta, una manguera enrollada bajo los mandos y una llave inglesa caída
  for (let x = cx - r - 4; x <= cx + r + 4; x++) { const hgt = Math.round(3 + Math.sin((x - cx) * 0.09) * 1.5 + h(x >> 2, 3, 628) * 2); for (let j = 0; j < hgt; j++) pset(x, 152 + j, j === 0 ? P.duL : P.du); }
  for (let a = 0; a < 6.28; a += 0.12) for (const [rx, ry, c] of [[14, 5, P.m1], [11, 4, P.m3], [8, 3, P.m1], [5, 2, P.m3]]) pset(Math.round(250 + Math.cos(a) * rx), Math.round(160 + Math.sin(a) * ry), c);
  linea(200, 168, 214, 164, P.m4); linea(200, 169, 214, 165, P.m2); rect(213, 162, 216, 166, P.m3); rect(198, 167, 201, 170, P.m3); pset(214, 163, P.m5);
  // la luz de la mañana que entra por la izquierda (la boca queda fuera del cuadro)
  const haz = (x, y) => (y > x * 0.9 + 10 && y < x * 0.9 + 110 ? 1 : 0);
  g_iluminar(R, (x, y) => 0.45 + 0.9 * Math.exp(-Math.hypot(x + 10, (y - 110) * 0.7) / 110) + haz(x, y) * 0.22, P.nocheR, P.calidoR, null);
  for (let y = 0; y < 180; y++) for (let x = 0; x < 200; x++) if (haz(x, y) && g_u(x, y) < 0.35) pset(x, y, g_mez(R.pget(x, y), P.calidoR, 0.12));
}
function g_puertaCerca(R, t, o) {
  const P = g_P, al = g_val(o.alarma, t), gp = g_val(o.golpes, t), cx = 166, cy = 98, r = 46;
  R.copiar(g_capaF(R, 'g-puerta', () => g_puertaFijo(R)).b);
  for (let k = 0; k < 14; k++) { const x = Math.round(10 + h(k, 1, 626) * 150 + Math.sin(t * 0.4 + k) * 6), y = Math.round(20 + ((h(k, 2, 626) * 150 + t * (1 + k % 3)) % 150)); if (y > x * 0.9 + 10 && y < x * 0.9 + 110) g_tin(R, x, y, P.calidoR, 0.5); }
  g_volante(R, t, cx, cy, 18, gp);
  // las luces de la caja de mandos
  for (let k = 0; k < 4; k++) { const on = k === 0 ? al > 0.02 && Math.sin(t * 8) > 0 : Math.sin(t * (1.5 + k) + k) > 0.2; if (on) R.disco(248 + k * 6, 112, 1.4, [P.alarma, P.ambar, P.verde, P.verde][k]); }
  { const v = Math.sin(t * 3) * 4; for (let x = 245; x < 268; x++) R.pset(x, Math.round(96 + Math.sin(x * 0.8 + t * 5) * (al > 0.02 ? 4 : 1.5)), al > 0.02 ? P.alarma : P.verde); void v; }
  if (gp > 0.02) g_polvo(R, t, gp, cx - r, cx + r, cy - r - 8, false);
  // el farol de la caja, encendido: la llama tiembla y su halo respira
  { const fl = 0.75 + Math.sin(t * 11) * 0.12 + Math.sin(t * 4.3) * 0.13; g_halo(R, 42, 100, 16, P.ambar, 0.55 * fl); R.rect(40, 98, 44, 103, P.ambar); R.rect(41, 100 - Math.round(fl), 43, 102, P.luz); R.pset(42, 99 - Math.round(fl * 1.5), P.luz); }
  // la gota que cae del grifo del bidón y salpica en el charquito del suelo
  { const u = (t % 1.9) / 1.9, yg = 75 + u * u * 82; if (yg < 152) { R.pset(84, Math.round(yg), P.aguaL); R.pset(84, Math.round(yg) - 1, P.agua); } else { const rr = (u - 0.98) * 200; for (let a = 0; a < 6.28; a += 0.8) R.pset(Math.round(84 + Math.cos(a) * (2 + rr)), Math.round(155 + Math.sin(a) * 1), P.aguaL); }
    for (let x = 78; x <= 90; x++) R.pset(x, 155 + (x % 3 === 0 ? 1 : 0), x % 4 ? P.agua : P.aguaL); }
  // la aguja del manómetro, que tiembla (y se dispara con la alarma)
  { const an = 3.6 + al * 1.6 + Math.sin(t * (al > 0.02 ? 17 : 3)) * (0.08 + al * 0.15); R.linea(300, 70, Math.round(300 + Math.cos(an) * 4), Math.round(70 + Math.sin(an) * 4), P.alarmaS); R.pset(300, 70, P.k); }
  g_baliza(R, t, 246, 36, al, [0, 0, 319, 149], null, 1.6);
  return { encuadre: 'estacion', camara: 'puerta', suelo: 172, libre: [60, 240], puerta: { centro: [cx, cy], radio: r, marco: r + 9 }, defensor: [158, 172], baliza: [246, 36], mandos: [240, 84, 272, 124], cajas: [18, 106, 72, 150], alarma: al };
}
// los colores de las pausas
const h_C = pal({
  // el pinar: corteza, agujas, arena, palmito, hierba de alambre, lombrices
  fis: '#2e1c18', corS: '#5a3426', cor: '#7e4c34', corL: '#a8684a', corB: '#cc8c64',
  agD: '#24402a', ag: '#3a6234', agL: '#64904a', arena: '#c2b69e', arenaL: '#d8ccb2', arenaLL: '#e8dcc0', arenaS: '#a09482', arenaD: '#7a6e5e',
  hoja: '#a8703a', hojaL: '#c88e4c', hojaS: '#7a4e2a', palD: '#335a32', pal: '#4e8240', palL: '#86b05a', palT: '#6a5a3a',
  alambre: '#b4a868', alambreL: '#d4c888', alambreS: '#84804c', estaca: '#a8845a', estacaL: '#d0aa78', estacaS: '#6e5236',
  lom: '#e08a8c', lomL: '#f6b8b0', lomS: '#a85a6c', lomA: '#f0a070', agujero: '#3a2a22',
  // la estación espacial
  pan: '#d6dad6', panL: '#eceee8', panS: '#b0b6b4', panD: '#868e92', lin: '#5e666e', asa: '#5a7a9e', asaL: '#8eaccc', asaS: '#3e5674',
  bolsa: '#ece6d4', bolsaS: '#c4bca6', correa: '#7e7e74', velcro: '#d6cca4', neg: '#2a2e36', amar: '#d8b440', rojoE: '#c8483a',
  led: '#5ae05a', ledS: '#2a6a2a', lcd: '#16301e', tanq: '#a6b0ba', tanqL: '#e2e8ee', tanqS: '#68727e', cobre: '#c8884a', cobreS: '#8a5a32',
  luz: '#fbf8e8', luzS: '#e6e0c4', espacio: '#0a0e1c', mar: '#2a5c9c', marL: '#3e78b8', tierra: '#8a7a4a', selva: '#4e7a3a', nubeT: '#eef4fa', atmo: '#8ec4f0',
  agua: '#5aa0e0', aguaL: '#a8d8f8', aguaS: '#2e68a8',
  // la meseta de Loess
  lo: '#d8b47a', loL: '#ecd2a0', loS: '#b8905a', loD: '#8a6840', loDD: '#6a4c30', loCam: '#c8a46c',
  cul1: '#7aa84a', cul2: '#5a8a3a', cul3: '#9ab85a', cul4: '#c8b85a', cul5: '#6a9a42', arbD: '#2e5a2e', arb: '#4a7a36', arbL: '#6e9e48', murete: '#a88658', mureteS: '#86663e',
  rioN: '#a8804a', rioNL: '#c49c62', rioNS: '#86643a', rioV: '#4a8aaa', rioVL: '#8ac0d4', rioVS: '#326a8a',
  // el azafrán
  flor: '#8a5ab8', florL: '#b88ad8', florS: '#5e3a86', hilo: '#d8382a', hiloL: '#f06a3a', polen: '#f0c040',
  surco: '#4e3026', cama: '#7e5240', camaL: '#a06a4a', camaS: '#5e3a2e', tallo: '#5a7a3a', talloL: '#7a9a4a',
  piedraA: '#a89478', piedraAL: '#c4b090', piedraAS: '#7e6a52', mortero: '#cebca0', teja: '#b4583a', tejaL: '#d4784a', tejaS: '#7e3a2a',
  mimbre: '#c8a060', mimbreL: '#e4c080', mimbreS: '#8a6a3a', madera: '#a8784a', maderaL: '#c8945a', maderaS: '#7a5232', maderaD: '#563820',
  ventana: '#f8c070', pimiento: '#b8281e', pimientoL: '#e04a30', laton: '#c8a040', latonL: '#f0d070', latonS: '#8a6a24',
  persona: '#4a3a5a', personaL: '#6a5a7a', pielP: '#e0aa80', pielPS: '#a8784e',
});

// nubes de tres tonos: [sombra, cuerpo, luz]
const h_NUBE = { dia: [hex('#b8cce0'), hex('#e6eff6'), hex('#ffffff')], polvo: [hex('#c8bca4'), hex('#ece2cc'), hex('#fbf6ea')], alba: [hex('#8a5a8a'), hex('#d4889a'), hex('#f8c4a4')] };

// la matriz de Bayer 4 × 4 (umbral 0–1 de cada píxel, para tramar degradados y mezclas)
const h_BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

const h_um = (x, y) => h_BY[((y & 3) << 2) | (x & 3)];

const h_lim = (u) => (u < 0 ? 0 : u > 1 ? 1 : u);

// mezcla de dos colores (k 0–1)
function h_mez(a, b, k) {
  const r = ((a & 255) * (1 - k) + (b & 255) * k) | 0, g = (((a >>> 8) & 255) * (1 - k) + ((b >>> 8) & 255) * k) | 0, z = (((a >>> 16) & 255) * (1 - k) + ((b >>> 16) & 255) * k) | 0;
  return (0xff000000 | (z << 16) | (g << 8) | r) >>> 0;
}

// los fondos fijos: cada clave se pinta una sola vez en un búfer de R.nuevo() (con su máscara de cielo, que dibuja
// puede rellenar) y luego se copia cada fotograma
const h_CACHE = new WeakMap();

function h_capa(R, clave, dibuja) {
  let m = h_CACHE.get(R); if (!m) h_CACHE.set(R, (m = {}));
  if (!m[clave]) { const F = { b: R.nuevo(), mask: new Uint8Array(57600) }, prev = R.usar(F.b); dibuja(F.b, F); R.usar(prev); m[clave] = F; }
  return m[clave];
}

// pega una capa de delante (búfer con 0 donde no hay nada) desde la fila y0
function h_pegar(R, D, y0 = 0) { const P = R.buf; for (let i = y0 * 320; i < 57600; i++) { const v = D[i]; if (v) P[i] = v; } }

// degradado vertical tramado entre y0 e y1 con la lista de colores
function h_degradado(B, y0, y1, cols, x0 = 0, x1 = 319) {
  const n = cols.length - 1;
  for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) { const u = ((y - y0) / Math.max(1, y1 - y0)) * n, i = Math.min(n - 1, u | 0), f = u - i;
    for (let x = x0; x <= x1; x++) B[y * 320 + x] = f > h_um(x, y) ? cols[i + 1] : cols[i]; }
}

// un halo de luz (el sol, una lámpara): mezcla hacia col con fuerza a en el centro, que se apaga hasta el radio r
function h_halo(R, cx, cy, r, col, a) {
  const P = R.buf;
  for (let y = Math.max(0, Math.floor(cy - r)); y <= Math.min(179, Math.ceil(cy + r)); y++) for (let x = Math.max(0, Math.floor(cx - r)); x <= Math.min(319, Math.ceil(cx + r)); x++) {
    const d = Math.hypot(x - cx, y - cy) / r; if (d >= 1) continue; const k = a * (1 - d) * (1 - d); if (k > 0.02) P[y * 320 + x] = h_mez(P[y * 320 + x], col, k);
  }
}

// marca como cielo (máscara 1) los píxeles que siguen igual que en la foto del cielo
function h_mascara(B, F, foto, y1) { for (let i = 0; i < (y1 + 1) * 320; i++) F.mask[i] = B[i] === foto[i] ? 1 : 0; }

// una nube de tres tonos (sombra abajo, cuerpo con la base plana, luz arriba a la izquierda) que solo se pinta donde la
// máscara es cielo (así pasa por detrás de los árboles y los montes)
const h_BOLAS = [[-0.36, 0.06, 0.24], [0, -0.06, 0.32], [0.34, 0.05, 0.25], [-0.13, -0.2, 0.22], [0.17, -0.17, 0.2], [0.56, 0.12, 0.13], [-0.56, 0.12, 0.12]];

function h_nube(R, cx, cy, w, cols, mask) {
  const P = R.buf, base = cy + w * 0.16;
  for (let pas = 0; pas < 3; pas++) for (const [dx, dy, f] of h_BOLAS) {
    const r = f * w * (pas === 2 ? 0.55 : pas === 1 ? 0.92 : 1), ox = cx + dx * w - (pas === 2 ? w * 0.06 : 0), oy = cy + dy * w + (pas === 0 ? 1.6 : pas === 2 ? -w * 0.07 : 0);
    for (let y = Math.floor(oy - r); y <= Math.ceil(oy + r); y++) { if (y < 0 || y > 179 || (pas > 0 && y > base)) continue;
      for (let x = Math.floor(ox - r); x <= Math.ceil(ox + r); x++) { if (x < 0 || x > 319) continue; const d = (x + 0.5 - ox) ** 2 + (y + 0.5 - oy) ** 2, i = y * 320 + x;
        if (d > r * r || (mask && !mask[i])) continue; if (pas === 1 && d > (r - 1.2) ** 2 && h_um(x, y) < 0.5) continue; P[i] = cols[pas]; } }
  }
}

// las nubes de un cielo: [x0, y, ancho, velocidad] (tres velocidades distintas = tres alturas)
function h_nubes(R, t, mask, lista, cols) { for (const [x0, y, w, v] of lista) h_nube(R, (((x0 + t * v) % 440) + 440) % 440 - 60, y, w, cols, mask); }

// una bandada pequeña que cruza (alas arriba y abajo); con máscara, solo por el cielo
function h_pajaros(R, t, mask, y0, n, v, col, sem = 0) {
  const x0 = ((t * v + sem * 131) % 520) - 70;
  for (let k = 0; k < n; k++) { const x = Math.round(x0 - k * 8 - (k % 2) * 3), y = Math.round(y0 + (k % 2 ? 3 : -1) * Math.ceil(k / 2) + Math.sin(t * 2 + k) * 1.5), a = Math.sin(t * 11 + k * 1.7) > 0 ? -1 : 1;
    for (const [dx, dy] of [[-2, a], [-1, 0], [0, 0], [1, 0], [2, a]]) { const xx = x + dx, yy = y + dy; if (xx < 0 || xx > 319 || yy < 0 || yy > 179) continue; if (!mask || mask[yy * 320 + xx]) R.pset(xx, yy, col); } }
}

// bruma que se mueve en una franja (y0–y1): tramada, más espesa en el centro de la franja
function h_bruma(R, t, y0, y1, col, a, v = 4) {
  const P = R.buf, yc = (y0 + y1) / 2, hh = (y1 - y0) / 2;
  for (let y = y0; y <= y1; y++) { const fy = 1 - Math.abs(y - yc) / hh;
    for (let x = 0; x < 320; x++) { const u = x - t * v, d = (0.55 + 0.3 * Math.sin(u * 0.043 + y * 0.09) + 0.25 * Math.sin(u * 0.11 - y * 0.05)) * fy;
      if (d > h_um(x, y) + 0.15) { const i = y * 320 + x; P[i] = h_mez(P[i], col, a); } } }
}

// cifras diminutas de 3 × 5 (para pantallitas e indicadores): solo dígitos
const h_DIG = ['111101101101111', '010110010010111', '111001111100111', '111001111001111', '101101111001001', '111100111001111', '111100111101111', '111001001001001', '111101111101111', '111101111001111'];

function h_cifras(R, txt, x, y, c) { for (const ch of String(txt)) { const g = h_DIG[ch.charCodeAt(0) - 48]; if (g) for (let j = 0; j < 5; j++) for (let i = 0; i < 3; i++) if (g[j * 3 + i] === '1') R.pset(x + i, y + j, c); x += 4; } }

// gente pequeña de fondo (~9 px de alto): pose 'cava' (con azada), 'agacha' (coge del suelo, con su cesta), 'frota' (frota
// una estaca con una barra), 'planta' (de rodillas, mete un plantón), 'carga' (anda con un balancín y dos cubos), 'anda';
// cols = [camisa, pantalón, piel, sombrero o null]; dir ±1; k desfasa la animación
function h_figura(R, x, y, t, pose, cols, dir = 1, k = 0) {
  const [cam, pan, piel, som] = cols, f = t * 2.4 + k * 1.37; x = Math.round(x); y = Math.round(y);
  const P = (dx, dy, c) => R.pset(x + dx * dir, y + dy, c), V = (dx, y0, y1, c) => { for (let j = y0; j <= y1; j++) P(dx, j, c); };
  const cabeza = (dx, dy) => { P(dx, dy, piel); P(dx + 1, dy, piel); P(dx, dy - 1, piel); P(dx + 1, dy - 1, piel); if (som) { for (let i = -1; i <= 2; i++) P(dx + i, dy - 2, som); P(dx, dy - 3, som); P(dx + 1, dy - 3, som); } else { P(dx, dy - 2, cols[4] || pan); P(dx + 1, dy - 2, cols[4] || pan); } };
  if (pose === 'agacha') {
    const b = Math.sin(f) > 0.2 ? 1 : 0;
    V(-1, -2, 0, pan); V(1, -2, 0, pan); for (let i = -1; i <= 2; i++) { P(i, -3, cam); P(i, -4, cam); } cabeza(3, -3 + b);
    const m = Math.round(Math.sin(f * 1.7) * 1); V(2 + m, -2, -1 + b, cam); P(2 + m, b, piel);
    V(-3, -2, 0, h_C.mimbreS); P(-4, -2, h_C.mimbre); P(-2, -2, h_C.mimbre); P(-3, -3, h_C.flor);
    return;
  }
  if (pose === 'planta') {
    V(-1, -1, 0, pan); P(0, 0, pan); P(1, 0, pan); for (let j = -4; j <= -2; j++) for (let i = -1; i <= 1; i++) P(i, j, cam); cabeza(0, -5);
    const m = Math.sin(f * 1.3) > 0 ? 1 : 0; P(2, -2, cam); P(3, -1 + m, piel); V(4, -3, 0, h_C.arb); P(4, -4, h_C.arbL); P(5, -3, h_C.arbL);
    return;
  }
  const anda = pose === 'anda' || pose === 'carga', p = anda ? Math.floor(t * 5 + k) % 2 : 0, bob = anda && p ? -1 : 0;
  V(-1, -2 + p, 0, pan); V(1, -2 + (1 - p) * (anda ? 1 : 0), 0, pan);
  for (let j = -6; j <= -3; j++) for (let i = -1; i <= 1; i++) P(i, j + bob, cam);
  cabeza(0, -7 + bob);
  if (pose === 'cava') {
    const u = (Math.sin(f * 1.5) + 1) / 2, tx = Math.round(3 + u * 3), ty = Math.round(-11 + u * 11);
    P(2, -5, piel); R.linea(x + 2 * dir, y - 5, x + tx * dir, y + ty, h_C.maderaS); P(tx, ty, h_C.neg); P(tx + 1, ty, h_C.neg);
    if (u > 0.9) { P(tx + 1, -1, h_C.loL); P(tx + 2, -2, h_C.loL); }
  } else if (pose === 'frota') {
    const m = Math.round(Math.sin(t * 13 + k) * 1.4); V(4, -4, 0, h_C.estaca); P(4, -5, h_C.estacaL);
    P(2, -4, piel); R.linea(x + (1 + m) * dir, y - 5, x + (6 + m) * dir, y - 5, h_C.neg); P(-2, -5, h_C.mimbreS);
  } else if (pose === 'carga') {
    R.linea(x - 6 * dir, y - 7 + bob, x + 6 * dir, y - 7 + bob, h_C.maderaS);
    for (const s of [-6, 6]) { V(s, -6 + bob, -5 + bob, h_C.correa); for (let i = -1; i <= 1; i++) { P(s + i, -4 + bob, h_C.panD); P(s + i, -3 + bob, h_C.panS); } P(s, -4 + bob, h_C.agua); }
  } else { P(-2, -5 + bob, cam); P(2, -5 + bob, cam); P(-2, -4 + bob, piel); P(2, -4 + bob, piel); }
}

// ═════════════════════════════ 'pinos': el pinar de Florida ═════════════════════════════
// la corteza en placas de un pino de hoja larga: placas irregulares con grietas oscuras, luz a la izquierda (el sol de la
// mañana) y sombra a la derecha; cols = [grieta, sombra, base, luz, brillo]; ensancha la base (la raíz) junto al suelo
function h_tronco(B, cx, w, y0, y1, k, cols, pie = 0) {
  const [fis, sS, s0, sL, sB] = cols;
  for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) {
    const ww = w + (pie && y > y1 - pie ? ((y - (y1 - pie)) / pie) ** 2 * w * 0.9 : 0), xa = Math.round(cx - ww / 2), xb = Math.round(cx + ww / 2);
    for (let x = Math.max(0, xa); x <= Math.min(319, xb); x++) {
      const lx = x - xa, u = lx / Math.max(1, xb - xa), ci = Math.floor((lx + k * 3) / 3.4), py = y + h(ci, k, 903) * 11, fila = Math.floor(py / 8), fy = py - fila * 8, fx = (lx + k * 3) - ci * 3.4;
      let c = u < 0.22 ? sL : u < 0.62 ? s0 : sS;
      const q = h(ci, fila, 904); if (q < 0.18) c = u < 0.5 ? s0 : sS; else if (q > 0.86 && u < 0.6) c = sL;
      if (fy < 1.6 && u < 0.55) c = u < 0.3 ? sB : sL;   // el canto de arriba de la placa, con luz
      if (fy > 7.1 || (fx < 0.8 && h(ci, fila, 905) > 0.25)) c = fis;
      if (x === xa || x === xb) c = fis; else if (u > 0.86 && ((x + y) & 1)) c = fis;
      B[y * 320 + x] = c;
    }
  }
}

// un mechón de agujas de pino (la copa se hace con muchos): bola oscura, cuerpo y agujas que salen en abanico
function h_mechon(R, x, y, r, cols) {
  const [d, m, l] = cols; R.disco(x, y + 1, r, d); R.disco(x - 0.6, y, r * 0.78, m);
  for (let a = 0; a < 12; a++) { const an = -Math.PI + (a / 11) * Math.PI * 1.1 - 0.05, L = r + 1.8 + (a % 3); R.linea(x, y, Math.round(x + Math.cos(an) * L), Math.round(y + Math.sin(an) * L * 0.8), a < 5 ? l : a % 2 ? m : d); }
  R.pset(Math.round(x - r * 0.4), Math.round(y - r * 0.4), l); R.pset(Math.round(x - r * 0.2), Math.round(y - r * 0.6), l);
}

// un palmito (palmito sierra): varias hojas en abanico sobre sus tallos; s tamaño, t para que se mezan
function h_palmito(R, x, y, s, t, k, cols = [h_C.palD, h_C.pal, h_C.palL]) {
  const [d, m, l] = cols;
  for (let f = 0; f < 4; f++) {
    const an = -Math.PI / 2 + (f - 1.5) * 0.55 + (h(k, f, 911) - 0.5) * 0.3, L = s * (0.55 + h(k, f, 912) * 0.4), mv = Math.sin(t * 1.4 + k + f) * s * 0.04;
    const fx = x + Math.cos(an) * L + mv, fy = y + Math.sin(an) * L * 0.8; R.linea(x, y, Math.round(fx), Math.round(fy), h_C.palT);
    for (let i = 0; i < 11; i++) { const a2 = an - 1.3 + (i / 10) * 2.6, L2 = s * (0.42 + 0.12 * Math.sin(i * 1.7 + k)), ex = Math.round(fx + Math.cos(a2) * L2), ey = Math.round(fy + Math.sin(a2) * L2 * 0.85);
      R.linea(Math.round(fx), Math.round(fy), ex, ey, i < 4 ? l : i % 2 ? m : d); R.pset(ex, ey, i < 6 ? l : m); }
  }
}

// una mata de hierba de alambre: hojas finas en abanico, pajizas con la punta clara
function h_mata(R, x, y, s, k, t = 0) {
  for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.28 + Math.sin(t * 1.8 + k + i) * 0.06, L = s * (0.6 + h(k, i, 913) * 0.5);
    R.linea(x, y, Math.round(x + Math.cos(a) * L), Math.round(y + Math.sin(a) * L), i % 3 === 0 ? h_C.alambreS : h_C.alambre); R.pset(Math.round(x + Math.cos(a) * L), Math.round(y + Math.sin(a) * L), h_C.alambreL); }
}

// la sombra larga de un tronco sobre el suelo (el sol está a la izquierda): se oscurece hacia la derecha
function h_sombraTronco(B, x0, y0, len, w, pend, a) {
  const c = hex('#4a4a5e');
  for (let i = 0; i < len; i++) { const yy = Math.round(y0 + i * pend), ww = w * (1 + i / len * 0.6); for (let j = 0; j < ww; j++) { const xx = Math.round(x0 + i + j * 0.3), y = yy + Math.round(j * 0.35); if (xx < 0 || xx > 319 || y < 0 || y > 179) continue; const q = y * 320 + xx; B[q] = h_mez(B[q], c, a * (1 - i / len * 0.5)); } }
}

// la camioneta vieja de los cazadores de lombrices (mira a la izquierda), con óxido y cubos en la caja; gy: ruedas
function h_camioneta(R, x, gy) {
  const { rect, pset, disco, linea } = R, c = hex('#7a9a86'), cL = hex('#9ab8a2'), cS = hex('#58766a'), o = hex('#9a5a36'), k = h_C.neg;
  rect(x + 1, gy - 13, x + 44, gy - 5, k); rect(x + 2, gy - 12, x + 43, gy - 6, c); rect(x + 2, gy - 12, x + 43, gy - 11, cL); rect(x + 2, gy - 7, x + 43, gy - 6, cS);
  rect(x + 13, gy - 21, x + 26, gy - 12, k); rect(x + 14, gy - 20, x + 25, gy - 12, c); rect(x + 14, gy - 20, x + 25, gy - 20, cL);
  rect(x + 15, gy - 19, x + 21, gy - 14, hex('#a8c4cc')); pset(x + 16, gy - 18, hex('#e8f4f4')); pset(x + 17, gy - 17, hex('#e8f4f4')); rect(x + 22, gy - 19, x + 24, gy - 14, hex('#86a4ac'));
  rect(x, gy - 12, x + 2, gy - 9, hex('#c8ccd0')); rect(x, gy - 7, x + 4, gy - 5, hex('#b8bcc0')); pset(x + 1, gy - 10, hex('#f6eaa0'));
  linea(x + 13, gy - 11, x + 13, gy - 6, cS); linea(x + 26, gy - 11, x + 26, gy - 6, cS); pset(x + 23, gy - 10, k); rect(x + 44, gy - 11, x + 45, gy - 6, cS);
  for (const [ox, oy] of [[4, -7], [30, -8], [33, -11], [41, -7], [19, -12]]) { pset(x + ox, gy + oy, o); pset(x + ox + 1, gy + oy, o); pset(x + ox, gy + oy + 1, hex('#7a4228')); }
  rect(x + 30, gy - 17, x + 33, gy - 13, hex('#e8e8e0')); rect(x + 30, gy - 17, x + 33, gy - 17, hex('#a8a8a0')); rect(x + 36, gy - 16, x + 39, gy - 13, hex('#d06a3a')); linea(x + 41, gy - 22, x + 38, gy - 13, h_C.maderaS);
  for (const wx of [x + 8, x + 36]) { disco(wx, gy - 3, 4, k); disco(wx, gy - 3, 2, hex('#8a8e92')); pset(wx, gy - 3, k); rect(wx - 5, gy - 8, wx + 5, gy - 8, k); }
}

// las lombrices del pinar: la lista fija (ángulo, distancia a la estaca, umbral de salida…)
const h_LOMB = Array.from({ length: 74 }, (_, k) => { const a = h(k, 1, 914) * Math.PI * 2, r = 4 + Math.pow(h(k, 2, 914), 0.8) * 62; return { k, a, r, th: (r / 66) * 0.55 + h(k, 3, 914) * 0.3, dir: h(k, 4, 914) < 0.5 ? -1 : 1, v: 2 + h(k, 5, 914) * 4 }; });

// una lombriz que asoma por su agujero (hx, hy): e 0–1 cuánto ha salido; fuera 0–1 tumbada y reptando; g grosor 1 o 2
function h_lombriz(R, hx, hy, t, k, e, fuera, g, dir) {
  hx = Math.round(hx); hy = Math.round(hy);
  R.pset(hx, hy, h_C.agujero); R.pset(hx + 1, hy, h_C.agujero); if (g > 1) { R.pset(hx - 1, hy, h_C.agujero); R.pset(hx + 2, hy, h_C.agujero); R.pset(hx, hy + 1, h_C.agujero); }
  if (e <= 0) return;
  const L = Math.max(2, Math.round((g > 1 ? 13 : 7) * e)), cr = fuera * ((t * 3 + k * 2) % 12) * dir;
  for (let i = L; i >= 0; i--) {
    const w = Math.sin(t * 7 + k * 1.7 - i * 0.8) * (0.3 + i * 0.13) * g, up = 1 - fuera;
    const x = Math.round(hx + cr + dir * i * 0.75 * fuera * g + w * up), y = Math.round(hy - i * (g > 1 ? 0.95 : 0.8) * up + fuera * Math.sin(i * 0.9 + t * 6 + k) * 0.6 * g);
    const c = i === L ? h_C.lomL : (i === 3 || i === 4) ? h_C.lomA : i % 2 ? h_C.lom : h_C.lomL;
    R.pset(x, y, c); if (g > 1) { R.pset(x + 1, y, i % 2 ? h_C.lomS : h_C.lom); R.pset(x + 1, y + 1, h_C.lomS); } else R.pset(x + 1, y + 1, h_C.lomS);
  }
}

// cuántas lombrices han salido y cuánto: la lombriz k con o.lombrices = L
const h_salida = (L, th) => [h_lim((L - th) * 5), h_lim((L - th - 0.35) * 2.5)];

// las ondas de la vibración en el suelo: elipses tramadas que salen de (cx, cy)
function h_ondas(R, t, cx, cy, rmax, aplana, v, col) {
  if (v <= 0) return;
  for (let n = 0; n < 3; n++) { const u = ((t * 0.9 + n / 3) % 1), r = 4 + u * rmax; if (u > v + 0.2) continue;
    for (let a = 0; a < Math.PI * 2; a += 1.2 / r) { const x = Math.round(cx + Math.cos(a) * r), y = Math.round(cy + Math.sin(a) * r * aplana); if ((x + y) & 1 && h(x, y, 915) < 1 - u * 0.7) R.pset(x, y, col); } }
}

function h_pinosFijo(R, B, F) {
  const { rect, pset, disco, linea } = R, HZ = hex('#c4d4d4');
  // el cielo de la mañana con el sol bajo entre los troncos y su halo
  h_degradado(B, 0, 112, ['#6ea6d6', '#8ebde0', '#b2d3e6', '#d6e4e2', '#eee4c8', '#f6e0b4'].map(hex));
  h_halo(R, 50, 62, 46, hex('#fff2cc'), 0.75); disco(50, 62, 7, hex('#fff6dc')); disco(50, 62, 5, hex('#fffcf0'));
  const foto = B.slice();
  // el pinar lejano, azulado por la bruma: el sotobosque y los pinitos con sus copas
  for (let y = 98; y <= 112; y++) for (let x = 0; x < 320; x++) { const top = 101 + Math.sin(x * 0.21) * 1.5 + h(x >> 1, 0, 916) * 3; if (y >= top) B[y * 320 + x] = h(x, y, 917) < 0.3 ? hex('#a6b8a4') : hex('#98ae9a'); }
  for (let k = 0; k < 80; k++) { const x = Math.round(h(k, 1, 920) * 330) - 5, alto = 12 + Math.round(h(k, 2, 920) * 20), base = 104 + Math.round(h(k, 3, 920) * 4);
    linea(x, base, x, base - alto, hex('#8c9e98'));
    for (let j = 0; j < 3; j++) disco(x + Math.round((h(k, j, 921) - 0.5) * 6), base - alto + 1 + j * 2, 1.6 + h(k, j, 922) * 1.4, j ? hex('#7e9a8c') : hex('#92aa9c')); }
  // el suelo de arena gris con su moteado y las manchas de sol
  for (let y = 106; y < 180; y++) { const p = (y - 106) / 74, sh = p > 0.45 ? 1 : 0;
    for (let x = 0; x < 320; x++) { const n = h(x >> sh, y >> sh, 930), m = Math.sin(x * 0.045 + y * 0.11) + Math.sin(x * 0.013 - y * 0.07 + 1);
      let c = n < 0.12 ? h_C.arenaS : n > 0.92 ? h_C.arenaL : h_C.arena; if (m > 1.05) c = n < 0.5 ? h_C.arenaL : h_C.arenaLL; else if (m < -1.2 && n < 0.5) c = h_C.arenaS;
      if (p < 0.18) c = h_mez(c, HZ, 0.4 * (1 - p / 0.18)); B[y * 320 + x] = c; } }
  // la pinaza: miles de agujas caídas, más largas cuanto más cerca
  for (let i = 0; i < 1800; i++) { const y = 107 + Math.round(Math.pow(h(i, 1, 931), 0.75) * 72), L = 1 + ((y - 106) / 74) * 5, a = h(i, 2, 931) * Math.PI, x = Math.round(h(i, 3, 931) * 324) - 2;
    linea(x, y, Math.round(x + Math.cos(a) * L), Math.round(y + Math.sin(a) * L * 0.4), [h_C.hoja, h_C.hojaL, h_C.hojaS, h_C.arenaD][i % 4]); }
  // los pinos medios: tronco fino, ramas y la copa de agujas arriba
  const medios = [[58, 116, 3, 26], [84, 112, 2, 38], [118, 118, 3, 20], [140, 110, 2, 44], [176, 114, 3, 30], [196, 121, 4, 14], [226, 113, 2, 32], [248, 118, 3, 22]];
  const CM = [hex('#3a2a26'), hex('#6a4a3c'), hex('#865e48'), hex('#a47a5c'), hex('#c09474')], AM = [hex('#2e4a36'), hex('#46704a'), hex('#76a05e')];
  for (const [x, gy, w, top] of medios) { h_tronco(B, x, w, top, gy, x, CM, 3);
    for (let j = 0; j < 6; j++) { const by = top + 2 + j * 3, bx = x + (j % 2 ? 1 : -1) * (5 + h(x, j, 932) * 7); linea(x, by + 3, Math.round(bx), by, CM[1]); }
    for (let j = 0; j < 9; j++) h_mechon(R, Math.round(x + (h(x, j, 933) - 0.5) * 20), Math.round(top - 4 + h(x, j, 934) * 18), 2.4 + h(x, j, 935) * 1.6, AM); }
  // la camioneta al fondo y los palmitos y matas del término medio
  h_camioneta(R, 226, 119);
  h_tronco(B, 248, 3, 22, 118, 248, CM, 3);
  for (const [x, y, s] of [[70, 125, 10], [110, 129, 12], [192, 127, 11], [236, 131, 13], [30, 134, 12], [268, 126, 9], [160, 123, 8]]) h_palmito(R, x, y, s, 0, x);
  for (let i = 0; i < 46; i++) { const x = Math.round(h(i, 1, 936) * 320), y = 112 + Math.round(h(i, 2, 936) * 34); if (Math.abs(x - 150) < 14 && y > 136) continue; h_mata(R, x, y, 3 + (y - 110) * 0.12, i); }
  // un tronco caído, con su corteza y el corte claro
  { const y0 = 133; for (let x = 178; x <= 214; x++) { const yy = y0 + Math.round((x - 178) * 0.08); rect(x, yy - 3, x, yy + 2, x % 5 === 0 ? h_C.fis : h_C.cor); pset(x, yy - 3, h_C.corL); pset(x, yy + 2, h_C.corS); pset(x, yy + 3, h_C.arenaD); }
    disco(214, 136, 3, h_C.fis); disco(214, 136, 2, h_C.estacaL); pset(214, 136, h_C.estaca); h_mata(R, 190, 131, 4, 77); }
  // las pinas
  for (let i = 0; i < 22; i++) { const x = Math.round(h(i, 1, 937) * 300) + 10, y = 116 + Math.round(h(i, 2, 937) * 60), s = y > 150 ? 2 : 1; disco(x, y, s, h_C.corS); pset(x - 1, y - 1, h_C.corL); if (s > 1) { pset(x + 1, y, h_C.fis); pset(x - 1, y + 1, h_C.corL); } }
  // los rayos de sol que entran en diagonal desde el sol bajo, tramados
  for (let y = 16; y < 150; y++) for (let x = 0; x < 320; x++) { const a = Math.atan2(y - 62, x - 50); if (a < -0.25 || a > 1.15) continue; const s = Math.sin(a * 37 + 1.3) + Math.sin(a * 13) * 0.6, d = Math.hypot(x - 50, y - 62);
    if (s > 0.7 && d > 9 && h_um(x, y) < 0.5) { const q = y * 320 + x; B[q] = h_mez(B[q], hex('#fff2cc'), 0.38 * Math.max(0, 1 - d / 320)); } }
  // las sombras largas de los troncos grandes sobre el suelo (hacia la derecha)
  h_sombraTronco(B, 12, 177, 120, 9, 0.02, 0.32); h_sombraTronco(B, 271, 170, 60, 8, 0.05, 0.3); h_sombraTronco(B, 150, 150, 26, 2, 0.04, 0.3);
  for (const [x, gy] of medios) h_sombraTronco(B, x, gy, 40, 2, 0.03, 0.18);
  // los dos troncos grandes de primer término, con su pie ancho y una rama rota
  const CG = [h_C.fis, h_C.corS, h_C.cor, h_C.corL, h_C.corB];
  h_tronco(B, 12, 16, 0, 178, 3, CG, 16); h_tronco(B, 271, 14, 0, 170, 7, CG, 14);
  rect(19, 40, 26, 42, h_C.fis); rect(20, 40, 25, 40, h_C.corL); rect(262, 58, 264, 60, h_C.fis);
  // la estaca clavada, gastada arriba de tanto frotarla, con su montoncito de tierra, y la lata de las lombrices
  rect(148, 131, 153, 150, h_C.fis); rect(149, 132, 152, 150, h_C.estaca); rect(149, 132, 149, 150, h_C.estacaL); rect(152, 132, 152, 150, h_C.estacaS);
  for (let y = 133; y < 150; y += 3) pset(150 + (y % 2), y, h_C.estacaS); rect(149, 131, 152, 133, hex('#e8c898')); pset(151, 134, hex('#e8c898'));
  for (let i = -6; i <= 6; i++) { const hh = Math.round(2 - Math.abs(i) * 0.3); if (hh > 0) rect(150 + i, 151 - hh, 150 + i, 150, i < 0 ? h_C.arenaD : h_C.arenaS); }
  rect(161, 143, 168, 150, h_C.neg); rect(162, 144, 167, 150, hex('#a8acb0')); rect(162, 144, 163, 150, hex('#d8dce0')); rect(162, 146, 167, 147, hex('#c84a3a')); rect(161, 143, 168, 143, hex('#6a6e72')); pset(165, 145, hex('#e8eaec'));
  h_mascara(B, F, foto, 112);
}

function h_pinosSueloFijo(R, B, F) {
  const { rect, pset, disco, linea } = R, HZ = hex('#c4d4d4');
  h_degradado(B, 0, 104, ['#78acd8', '#9cc6e4', '#c4dce8', '#e6e8dc', '#f6e2b8'].map(hex));
  h_halo(R, 44, 74, 40, hex('#fff2cc'), 0.7); disco(44, 74, 6, hex('#fffcf0'));
  const foto = B.slice();
  // el pinar lejano bajito (la cámara está a ras de suelo) y los pies de los pinos de detrás
  for (let k = 0; k < 60; k++) { const x = Math.round(h(k, 1, 940) * 330) - 5, base = 98, alto = 16 + Math.round(h(k, 2, 940) * 30); linea(x, base, x, base - alto, hex('#8c9e98')); for (let j = 0; j < 3; j++) disco(x + Math.round((h(k, j, 941) - 0.5) * 7), base - alto + 2 + j * 3, 2 + h(k, j, 942) * 1.5, j ? hex('#7e9a8c') : hex('#92aa9c')); }
  for (let y = 92; y <= 104; y++) for (let x = 0; x < 320; x++) if (y >= 95 + Math.sin(x * 0.19) * 2 + h(x >> 1, 1, 943) * 2) B[y * 320 + x] = h(x, y, 944) < 0.3 ? hex('#a6b8a4') : hex('#98ae9a');
  const CM = [hex('#3a2a26'), hex('#6a4a3c'), hex('#865e48'), hex('#a47a5c'), hex('#c09474')];
  for (const [x, w, gy] of [[66, 5, 104], [104, 3, 101], [212, 6, 105], [238, 4, 102], [130, 2, 99], [190, 3, 100]]) { h_tronco(B, x, w, 0, gy, x, CM, 4); }
  // el suelo de cerca: arena, pinaza grande y pinas, con las manchas de sol
  for (let y = 100; y <= 152; y++) { const p = (y - 100) / 52, sh = p > 0.5 ? 2 : p > 0.2 ? 1 : 0;
    for (let x = 0; x < 320; x++) { const n = h(x >> sh, y >> sh, 945), m = Math.sin(x * 0.03 + y * 0.12) + Math.sin(x * 0.011 - y * 0.06 + 2);
      let c = n < 0.14 ? h_C.arenaS : n > 0.9 ? h_C.arenaL : h_C.arena; if (m > 1) c = n < 0.5 ? h_C.arenaL : h_C.arenaLL; if (p < 0.12) c = h_mez(c, HZ, 0.35 * (1 - p / 0.12)); B[y * 320 + x] = c; } }
  for (let i = 0; i < 1500; i++) { const y = 101 + Math.round(Math.pow(h(i, 1, 946), 0.7) * 51), L = 1 + ((y - 100) / 52) * 11, a = h(i, 2, 946) * Math.PI, x = Math.round(h(i, 3, 946) * 330) - 5;
    const c = [h_C.hoja, h_C.hojaL, h_C.hojaS, h_C.arenaD][i % 4]; linea(x, y, Math.round(x + Math.cos(a) * L), Math.round(y + Math.sin(a) * L * 0.3), c); if (L > 7) linea(x, y + 1, Math.round(x + Math.cos(a) * L), Math.round(y + 1 + Math.sin(a) * L * 0.3), h_C.hojaS); }
  for (const [x, y, s] of [[92, 140, 4], [214, 146, 5], [262, 136, 3], [120, 120, 2], [196, 116, 2]]) { disco(x, y, s, h_C.fis); disco(x, y, s - 0.6, h_C.corS);
    for (let j = -s; j <= s; j += 2) for (let i = -s + 1; i < s; i += 2) pset(x + i + (j & 1), y + j, h_C.corL); pset(x - 1, y - s + 1, h_C.corB); }
  for (let i = 0; i < 18; i++) { const x = Math.round(h(i, 1, 947) * 320), y = 104 + Math.round(h(i, 2, 947) * 44); if (Math.abs(x - 160) < 26) continue; h_mata(R, x, y, 5 + (y - 100) * 0.3, i); }
  // el corte del suelo: la capa oscura de mantillo con raíces, la arena gris y amarilla con piedrecitas, y las galerías
  for (let y = 153; y < 180; y++) for (let x = 0; x < 320; x++) { const n = h(x >> 1, y >> 1, 948), cap = y < 158 + Math.sin(x * 0.07) * 1.5 ? 0 : y < 168 + Math.sin(x * 0.05 + 1) * 2 ? 1 : 2;
    const cols = [[hex('#4a3a2e'), hex('#3a2c24'), hex('#5e4a3a')], [hex('#8a7a62'), hex('#766a56'), hex('#9a8a70')], [hex('#a88e62'), hex('#94784e'), hex('#bca274')]][cap];
    B[y * 320 + x] = n < 0.2 ? cols[1] : n > 0.88 ? cols[2] : cols[0]; }
  rect(0, 152, 319, 152, h_C.arenaD); rect(0, 153, 319, 153, hex('#2e2420'));
  for (let i = 0; i < 70; i++) { const x = Math.round(h(i, 1, 949) * 320), y = 158 + Math.round(h(i, 2, 949) * 20), s = h(i, 3, 949) < 0.3 ? 1 : 0; disco(x, y, s + 0.6, hex('#b8b0a0')); pset(x, y, hex('#d8d0c0')); }
  for (let i = 0; i < 16; i++) { let x = h(i, 1, 950) * 320, y = 154; const dx = (h(i, 2, 950) - 0.5) * 0.8; for (let j = 0; j < 10 + h(i, 3, 950) * 16; j++) { x += dx + Math.sin(j * 0.7 + i) * 0.6; y += 0.8; pset(Math.round(x), Math.round(y), hex('#c8b090')); if (j % 4 === 3) pset(Math.round(x) + 1, Math.round(y) + 1, hex('#a89070')); } }
  for (const g of h_GAL) { for (let j = 0; j <= 24; j++) { const [x, y] = h_galeria(g, j / 24); disco(x, y, 1.2, hex('#5a4434')); } for (let j = 0; j <= 24; j++) { const [x, y] = h_galeria(g, j / 24); pset(x, y, hex('#2e2018')); pset(x - 1, y + 1, hex('#8a7458')); } }
  // los troncos grandes de primer término y los palmitos grandes de cerca
  const CG = [h_C.fis, h_C.corS, h_C.cor, h_C.corL, h_C.corB];
  h_tronco(B, 12, 22, 0, 152, 5, CG, 20); h_tronco(B, 268, 14, 0, 150, 9, CG, 14);
  h_palmito(R, 40, 150, 34, 0, 3); h_palmito(R, 240, 152, 30, 0, 8);
  // la estaca grande con su tierra removida
  rect(155, 113, 164, 151, h_C.fis); rect(156, 114, 163, 151, h_C.estaca); rect(156, 114, 157, 151, h_C.estacaL); rect(162, 114, 163, 151, h_C.estacaS);
  for (let y = 118; y < 150; y += 4) { linea(158 + (y % 3), y, 159 + (y % 3), y + 3, h_C.estacaS); pset(161, y + 2, h_C.estacaL); }
  rect(156, 114, 163, 117, hex('#ecd0a0')); rect(157, 118, 162, 118, hex('#e0c090')); for (let i = 0; i < 4; i++) pset(157 + i * 2, 114, h_C.estacaS);
  for (let i = -12; i <= 12; i++) { const hh = Math.round(4 - Math.abs(i) * 0.3); if (hh > 0) for (let j = 0; j < hh; j++) pset(160 + i, 152 - j, j === hh - 1 ? h_C.arenaL : h(i, j, 951) < 0.5 ? h_C.arenaS : h_C.arenaD); }
  // la estaca sigue bajo tierra en el corte
  rect(156, 153, 163, 168, hex('#6a5236')); rect(156, 153, 157, 168, hex('#8a6a46')); for (let j = 0; j < 4; j++) rect(157 + j, 169 + j, 162 - j, 169 + j, hex('#6a5236'));
  h_mascara(B, F, foto, 104);
}

// las galerías de las lombrices en el corte del suelo: [x de abajo, x de arriba, umbral]
const h_GAL = Array.from({ length: 14 }, (_, k) => { const xb = 40 + h(k, 1, 952) * 240; return { k, xb: Math.abs(xb - 160) < 10 ? xb + 22 : xb, xt: xb + (h(k, 2, 952) - 0.5) * 30, th: Math.abs(xb - 160) / 140 * 0.5 + h(k, 3, 952) * 0.25 }; });

function h_galeria(g, u) { return [Math.round(g.xb + (g.xt - g.xb) * u + Math.sin(u * 7 + g.k) * 4), Math.round(178 - u * 24)]; }

function h_pinos(R, t, o, cam) {
  const L = h_lim(o.lombrices ?? 0), V = h_lim(o.vibra ?? 0);
  if (cam === 'suelo') {
    const F = h_capa(R, 'pinosSuelo', (B, F) => h_pinosSueloFijo(R, B, F)); R.copiar(F.b);
    h_nubes(R, t, F.mask, [[20, 30, 34, 1.0], [200, 18, 44, 0.55], [130, 52, 22, 1.7]], h_NUBE.dia);
    h_pajaros(R, t, F.mask, 40, 3, 13, hex('#3a3a4a'), 2);
    h_bruma(R, t, 90, 106, hex('#e8ecdc'), 0.3, 5);
    // la mariposa y las motas en la luz
    { const mx = Math.round(120 + Math.sin(t * 0.7) * 50), my = Math.round(118 + Math.sin(t * 1.9) * 8), a = Math.sin(t * 16) > 0; R.pset(mx, my, h_C.neg); R.pset(mx - 1, my - (a ? 1 : 0), hex('#f0a030')); R.pset(mx + 1, my - (a ? 1 : 0), hex('#f0a030')); if (a) { R.pset(mx - 2, my - 2, hex('#f8c050')); R.pset(mx + 2, my - 2, hex('#f8c050')); } }
    for (let k = 0; k < 12; k++) { const x = Math.round(60 + ((k * 37 + t * (3 + k % 3)) % 200)), y = Math.round(70 + ((k * 23 + t * 2) % 60) + Math.sin(t + k) * 3); R.pset(x, y, hex('#fff4d0')); }
    // la vibración: ondas por la superficie y arcos por el corte
    h_ondas(R, t, 160, 150, 80, 0.16, V, hex('#efe4c8'));
    if (V > 0) for (let n = 0; n < 3; n++) { const u = (t * 0.9 + n / 3) % 1, r = 6 + u * 70; if (u > V + 0.2) continue; for (let a = 0.05; a < Math.PI - 0.05; a += 1.2 / r) { const x = Math.round(160 + Math.cos(a) * r), y = Math.round(160 + Math.sin(a) * r * 0.45); if (y > 154 && y < 180 && (x + y) & 1) R.pset(x, y, hex('#d8c8a8')); } }
    // las lombrices que suben por sus galerías y las que asoman alrededor de la estaca
    for (const g of h_GAL) { const u = h_lim((L - g.th) * 2.2); if (u <= 0) continue; for (let i = 0; i < 9; i++) { const [x, y] = h_galeria(g, Math.min(1, u - i * 0.025 + Math.sin(t * 6 + g.k) * 0.01)); R.pset(x, y, i === 0 ? h_C.lomL : i === 3 ? h_C.lomA : i % 2 ? h_C.lom : h_C.lomL); R.pset(x + 1, y, h_C.lomS); } }
    for (const w of h_LOMB) { if (w.k > 50) break; const x = 160 + Math.cos(w.a) * w.r * 2.1, y = 150 - Math.abs(Math.sin(w.a)) * w.r * 0.5; if (Math.abs(x - 160) < 7 || y > 150) continue; const [e, f] = h_salida(L, w.th); if (e > 0) h_lombriz(R, x, y, t, w.k, e, f, 2, w.dir); }
    return { encuadre: 'pinos', camara: 'suelo', suelo: 150, libre: [40, 250], estaca: [160, 114], pieEstaca: [160, 150], corte: [153, 180] };
  }
  const F = h_capa(R, 'pinos', (B, F) => h_pinosFijo(R, B, F)); R.copiar(F.b);
  h_nubes(R, t, F.mask, [[10, 24, 30, 1.1], [190, 14, 40, 0.6], [120, 42, 20, 1.9], [300, 34, 22, 1.4]], h_NUBE.dia);
  h_pajaros(R, t, F.mask, 30, 4, 12, hex('#3a3a4a'));
  h_bruma(R, t, 96, 118, hex('#eef0e0'), 0.32, 4);
  // las motas de polen que brillan en los rayos
  for (let k = 0; k < 16; k++) { const x = Math.round(40 + ((k * 41 + t * (2 + k % 3)) % 220)), y = Math.round(50 + ((k * 29 + t * (1 + k % 2)) % 80) + Math.sin(t * 1.3 + k) * 3); if (Math.sin(t * 2 + k) > -0.3) R.pset(x, y, hex('#fff6d8')); }
  // el pájaro carpintero (de cara blanca y lomo listado) que picotea un pino medio
  { const x = 178, y = 64, p = (t % 1.7) < 0.6 && Math.sin(t * 40) > 0 ? 1 : 0; R.rect(x, y, x + 1, y + 4, h_C.neg); R.pset(x, y + 1, h_C.panL); R.pset(x + 1, y + 3, h_C.panL); R.pset(x - 1 + p, y - 1, h_C.neg); R.pset(x + p, y - 1, h_C.panL); R.pset(x - 2 + p, y - 1, hex('#8a8a8a')); R.pset(x, y + 5, h_C.neg); }
  // la ardilla que sube y baja por el tronco grande de la derecha
  { const u = (t % 9) / 9, y = Math.round(u < 0.5 ? 160 - u * 2 * 90 : 70 + (u - 0.5) * 2 * 90), x = 263, cs = hex('#8a7a6a'), cS = hex('#5e5044'), m = Math.floor(t * 8) % 2;
    R.rect(x, y, x + 1, y + 4, cs); R.pset(x - 1, y + (u < 0.5 ? 0 : 4), cS); R.pset(x + 2, y + 1 + m, cS); R.pset(x + 2, y + 3 - m, cS); R.rect(x - 1, y + (u < 0.5 ? 5 : -3), x, y + (u < 0.5 ? 8 : -1), hex('#a8988a')); R.pset(x, y + (u < 0.5 ? 0 : 4), h_C.neg); }
  // dos mariposas
  for (let k = 0; k < 2; k++) { const mx = Math.round(90 + k * 120 + Math.sin(t * 0.6 + k * 2) * 30), my = Math.round(124 + Math.sin(t * 1.7 + k) * 6), a = Math.sin(t * 15 + k) > 0, c = k ? hex('#f0a030') : hex('#f4f0e0'); R.pset(mx, my, h_C.neg); R.pset(mx - 1, my - (a ? 1 : 0), c); R.pset(mx + 1, my - (a ? 1 : 0), c); }
  // a lo lejos, otro cazador de lombrices frota su estaca
  h_figura(R, 88, 117, t, 'frota', [hex('#5a6a8a'), hex('#4a4a52'), h_C.pielP, hex('#c8b070')], 1, 2);
  // la vibración y las lombrices que asoman por detrás de los pies
  h_ondas(R, t, 150, 150, 60, 0.28, V, hex('#efe6cc'));
  for (const w of h_LOMB) { const x = 150 + Math.cos(w.a) * w.r, y = 150 + Math.sin(w.a) * w.r * 0.28; if (y > 150 || (Math.abs(x - 150) < 4 && y > 146)) continue; const [e, f] = h_salida(L, w.th); h_lombriz(R, x, y, t, w.k, e, f, 1, w.dir); }
  return { encuadre: 'pinos', camara: 'general', suelo: 150, libre: [40, 260], estaca: [150, 131], pieEstaca: [150, 150], lata: [164, 144] };
}

function h_pinosDelante(R, t, o, cam) {
  const L = h_lim(o.lombrices ?? 0);
  if (cam === 'suelo') {
    for (const w of h_LOMB) { if (w.k > 50) break; const x = 160 + Math.cos(w.a) * w.r * 2.1, y = 150 - Math.abs(Math.sin(w.a)) * w.r * 0.5; if (Math.abs(x - 160) < 7 || y <= 150) continue; const [e, f] = h_salida(L, w.th); if (e > 0) h_lombriz(R, x, y, t, w.k, e, f, 2, w.dir); }
    h_palmito(R, 6, 182, 30, t, 21); h_palmito(R, 318, 180, 28, t, 22);
    return;
  }
  for (const w of h_LOMB) { const x = 150 + Math.cos(w.a) * w.r, y = 150 + Math.sin(w.a) * w.r * 0.28; if (y <= 150 || (Math.abs(x - 150) < 4 && y > 146)) continue; const [e, f] = h_salida(L, w.th); h_lombriz(R, x, y, t, w.k, e, f, 1, w.dir); }
  h_palmito(R, 28, 184, 26, t, 31); h_palmito(R, 300, 186, 28, t, 32); h_mata(R, 62, 178, 10, 5, t); h_mata(R, 250, 179, 9, 6, t);
}

// ═════════════════════════════ 'estacion': dentro de la Estación Espacial ═════════════════════════════
// el módulo en perspectiva: punto de fuga (160, 80); la pared del fondo a escala 0,66 (x 54–266, y 27–146)
const h_VF = [160, 80], h_KF = 0.515;

// la textura de las paredes de bastidores (d: profundidad 0–1, Y: altura 0–180 en el marco de delante, lado ±1)
function h_texPared(d, Y, lado) {
  const C = h_C, rk = d < 0.34 ? 0 : d < 0.67 ? 1 : 2, dr = d - [0, 0.34, 0.67][rk];
  if (dr < 0.012) return C.lin; if (dr < 0.024) return C.panL;
  if (Y > 56 && Y < 64) return Y < 58 ? C.asaL : Y > 62 ? C.asaS : C.asa;   // el asa corrida
  const fila = Y < 40 ? 0 : Y < 56 ? 1 : Y < 110 ? 2 : Y < 150 ? 3 : 4, yr = Y - [0, 40, 64, 110, 150][fila];
  if (yr < 1.2) return C.lin;
  const q = h(rk + lado * 5, fila, 960);
  if (q < 0.28) { const sx = dr * 60; return ((sx | 0) % 9 === 0 || Math.abs(yr - 10) < 1) ? C.correa : yr < 2.5 ? C.bolsa : (yr > 20 ? C.bolsaS : C.bolsa); }   // bolsas blancas con cintas
  if (q < 0.4) return ((Y | 0) % 3 === 0) ? C.panD : C.panS;   // una rejilla de ventilación
  if (q < 0.48) return yr < 2 ? C.panL : hex('#c8c094');
  if (q > 0.9 && yr > 6 && yr < 14 && dr > 0.08 && dr < 0.2) return C.velcro;
  return yr < 2.2 ? C.panL : Y > 120 ? C.panS : C.pan;
}

function h_texTecho(d, X) {
  const C = h_C; for (const [a, b] of [[0.08, 0.22], [0.42, 0.56], [0.76, 0.9]]) if (d > a && d < b && X > 116 && X < 204) return (d - a < 0.012 || b - d < 0.012 || X < 119 || X > 201) ? C.luzS : C.luz;
  if (X > 80 && X < 92) return ((X | 0) % 3 === 0) ? C.neg : X < 86 ? C.amar : C.asa;   // la bandeja de cables
  const sx = Math.abs(X - 160); if (sx > 116 && sx < 119) return C.lin;
  if ((d * 30 | 0) % 6 === 0 && d * 30 % 1 < 0.2) return C.panS;
  return sx > 150 ? C.panS : C.panL;
}

function h_texSuelo(d, X) {
  const C = h_C, rk = d < 0.34 ? 0 : d < 0.67 ? 1 : 2, dr = d - [0, 0.34, 0.67][rk];
  if (dr < 0.015) return C.lin; const sx = Math.abs(X - 160);
  if (sx < 50 && dr > 0.1 && dr < 0.16) return ((X | 0) % 8 < 2) ? C.asaS : C.asa;   // las presillas para los pies
  if (sx > 70 && sx < 74) return C.lin;
  if (h(rk, X > 160 ? 1 : 0, 961) < 0.4 && sx > 80) return (dr * 50 | 0) % 7 === 0 ? C.correa : C.bolsaS;
  return sx < 70 ? C.panS : C.panD;
}

function h_estacionFijo(R, B) {
  const { rect, pset, disco, linea } = R, C = h_C, [vx, vy] = h_VF;
  // las cuatro caras del módulo, píxel a píxel, con su perspectiva
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const sL = (vx - x) / 160, sR = (x - vx) / 160, sT = (vy - y) / 80, sB = (y - vy) / 100, s = Math.max(sL, sR, sT, sB);
    if (s < 0.66) continue;
    const d = (1 / s - 1) / h_KF; let c;
    if (s === sT) c = h_texTecho(d, vx + (x - vx) / s); else if (s === sB) c = h_texSuelo(d, vx + (x - vx) / s); else c = h_texPared(d, vy + (y - vy) / s, s === sL ? -1 : 1);
    const segundo = s === sT || s === sB ? Math.max(sL, sR) : Math.max(sT, sB); if (s - segundo < 0.012) c = C.panD;   // la arista entre caras
    if (s === sL || s === sR) c = h_mez(c, C.neg, 0.06 + (1 - d) * 0.08); if (s === sB) c = h_mez(c, C.neg, 0.1);
    B[y * 320 + x] = c;
  }
  // la pared del fondo: paneles con juntas
  for (let y = 27; y <= 146; y++) for (let x = 54; x <= 266; x++) { const jy = y === 60 || y === 112 || y === 27, jx = x === 120 || x === 196 || x === 54 || x === 266; B[y * 320 + x] = jy || jx ? C.lin : (y === 61 || y === 113 || x === 121 || x === 197) ? C.panL : y > 120 ? C.panS : C.pan; }
  // el reciclador de agua abierto: el hueco, dos depósitos, las tuberías, el tambor y la caja del indicador
  rect(57, 30, 117, 143, C.lin); rect(58, 31, 116, 142, hex('#7a848c')); rect(58, 31, 116, 33, C.panL);
  for (let y = 36; y < 140; y += 5) rect(59, y, 61, y, hex('#6a727a'));
  for (const tx of [64, 78]) { for (let x = tx; x <= tx + 10; x++) { const u = (x - tx) / 10, c = u < 0.15 ? C.tanqS : u < 0.35 ? C.tanqL : u < 0.75 ? C.tanq : C.tanqS; rect(x, 44, x, 102, c); }
    rect(tx + 1, 42, tx + 9, 43, C.tanqS); rect(tx + 1, 103, tx + 9, 104, C.tanqS); rect(tx, 60, tx + 10, 61, C.panD); rect(tx, 86, tx + 10, 87, C.panD); rect(tx + 3, 66, tx + 6, 82, C.aguaS); rect(tx + 4, 66, tx + 5, 82, C.agua); }
  linea(69, 42, 69, 38, C.cobre); linea(69, 38, 96, 38, C.cobre); linea(83, 42, 83, 40, C.cobre); linea(83, 40, 96, 40, C.cobreS); linea(96, 38, 96, 44, C.cobre);
  linea(69, 105, 69, 116, C.tanqS); linea(83, 105, 83, 112, C.tanqS); linea(69, 116, 92, 116, C.tanqS); linea(83, 112, 92, 112, C.tanqL);
  disco(103, 52, 10, C.lin); disco(103, 52, 9, C.tanq); disco(103, 52, 6, C.neg); for (let a = 0; a < 6; a++) pset(Math.round(103 + Math.cos(a) * 8), Math.round(52 + Math.sin(a) * 8), C.tanqS); pset(99, 45, C.tanqL); pset(100, 44, C.tanqL);
  rect(91, 92, 113, 126, C.lin); rect(92, 93, 112, 125, C.pan); rect(92, 93, 112, 93, C.panL); rect(94, 96, 110, 104, C.neg); rect(95, 97, 109, 103, C.lcd);
  for (const [lx, c] of [[95, C.amar], [99, C.rojoE], [103, C.asa]]) { rect(lx, 108, lx + 2, 110, C.neg); pset(lx + 1, 109, c); }
  for (const [vx2, c] of [[70, C.rojoE], [86, C.asa]]) { disco(vx2, 122, 4, C.neg); disco(vx2, 122, 3, c); pset(vx2 - 1, 120, C.panL); pset(vx2, 122, C.neg); linea(vx2 - 3, 122, vx2 + 3, 122, C.neg); }
  for (let i = 0; i < 18; i++) { const y = 128 + i, x = 72 + Math.round(Math.sin(i * 0.4) * 3); pset(x, y, i % 3 ? C.panL : C.panD); pset(x + 1, y, C.panS); }
  for (const [x, c] of [[62, C.amar], [80, C.asa], [92, C.rojoE]]) rect(x, 134, x + 8, 136, c);
  // el ojo de buey: el aro grueso con sus tornillos (la Tierra se pinta en cada fotograma)
  disco(160, 72, 25, C.lin); disco(160, 72, 24, C.panL); disco(160, 72, 22, C.panS); disco(160, 72, 20, C.neg);
  for (let a = 0; a < 12; a++) { const x = Math.round(160 + Math.cos(a * 0.5236) * 23), y = Math.round(72 + Math.sin(a * 0.5236) * 23); pset(x, y, C.panD); }
  for (let a = 0; a < 20; a++) { const an = -2.6 + a * 0.06; pset(Math.round(160 + Math.cos(an) * 24), Math.round(72 + Math.sin(an) * 24), C.blanco ?? C.panL); }
  // el portátil en su brazo, bajo la ventana
  linea(160, 96, 160, 104, C.lin); rect(150, 104, 170, 117, C.neg); rect(151, 105, 169, 116, hex('#1e2a3a')); rect(148, 117, 172, 120, C.lin); rect(149, 118, 171, 119, C.panD);
  // la escotilla abierta al módulo siguiente: el túnel en perspectiva y el marco
  rect(200, 40, 260, 128, hex('#c6ccc8'));
  for (let y = 44; y <= 124; y++) for (let x = 204; x <= 256; x++) { const sx = Math.abs(x - 230) / 26, sy = Math.abs(y - 84) / 40, s = Math.max(sx, sy), d = 1 / Math.max(0.3, s);
    const c = s < 0.32 ? (((x + y) & 3) === 0 ? C.panS : C.pan) : (Math.floor(d * 3) % 2 ? C.panS : C.pan); B[y * 320 + x] = sy > sx ? (y < 84 ? h_mez(c, C.luz, 0.3) : h_mez(c, C.neg, 0.2)) : c; }
  rect(221, 78, 239, 90, hex('#a8b0b0')); rect(223, 80, 237, 88, C.panL);
  for (let y = 40; y <= 128; y++) for (let x = 200; x <= 260; x++) { const ix = Math.max(0, Math.abs(x - 230) - 22), iy = Math.max(0, Math.abs(y - 84) - 36); const r = Math.hypot(ix, iy); if (r > 8) B[y * 320 + x] = C.pan; else if (r > 6.5) B[y * 320 + x] = C.lin; else if (r > 5) B[y * 320 + x] = (x + y) % 5 === 0 ? C.panD : C.panL; }
  for (const [x, y] of [[198, 60], [198, 104], [262, 60], [262, 104]]) { rect(x - 1, y, x + 1, y + 10, C.lin); rect(x, y + 1, x, y + 9, C.asaL); }
  // bolsas, cables en guirnalda y asas por la pared del fondo
  for (const [x0, y0, x1, y1] of [[124, 30, 152, 44], [170, 30, 194, 46], [124, 100, 144, 128], [176, 122, 194, 140]]) { rect(x0, y0, x1, y1, C.bolsaS); rect(x0 + 1, y0 + 1, x1 - 1, y1 - 1, C.bolsa); rect(x0 + 1, y0 + 1, x1 - 1, y0 + 1, C.panL); for (let x = x0 + 5; x < x1; x += 9) rect(x, y0, x + 1, y1, C.correa); rect(x0 + 3, y1 - 4, x0 + 8, y1 - 2, C.velcro); }
  for (const [x0, x1, y0, cae, c] of [[56, 124, 34, 10, C.neg], [110, 200, 36, 7, C.amar], [196, 266, 32, 9, C.asa], [118, 200, 142, 6, C.neg]]) for (let x = x0; x <= x1; x++) { const u = (x - x0) / (x1 - x0), y = Math.round(y0 + Math.sin(u * Math.PI) * cae); pset(x, y, c); }
  rect(124, 92, 144, 94, C.lin); rect(125, 93, 143, 93, C.asaL); rect(176, 95, 196, 97, C.lin); rect(177, 96, 195, 96, C.asaL);
  // las asas y el ventilador de las paredes, el armarito del techo y los cables de las esquinas
  for (const [x0, y0, x1, y1] of [[18, 70, 34, 77], [286, 70, 302, 77]]) { linea(x0, y0, x1, y1, C.lin); linea(x0, y0 + 1, x1, y1 + 1, C.asaL); linea(x0, y0 + 2, x1, y1 + 2, C.asaS); }
  disco(24, 112, 9, C.lin); disco(24, 112, 8, C.panD); disco(24, 112, 2, C.neg);
  for (let i = 0; i < 40; i++) { const u = i / 40; pset(Math.round(40 + u * 14), Math.round(26 - u * 1), C.neg); pset(Math.round(266 + u * 14), Math.round(26 + u * 6), C.amar); }
}

// la Tierra por el ojo de buey: el limbo curvo con su atmósfera, océano, tierras y nubes que pasan despacio
function h_tierra(R, cx, cy, r, t) {
  const P = R.buf, ex = cx + 8, ey = cy + 96, RT = 100, C = h_C;
  for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) {
    if ((x - cx) ** 2 + (y - cy) ** 2 > r * r) continue; const dx = x - ex, dy = y - ey, d = Math.hypot(dx, dy); let c;
    if (d > RT + 4) c = h(x, y, 962) < 0.03 && Math.sin(t * 3 + x * y) > 0 ? C.panL : C.espacio;
    else if (d > RT) c = d > RT + 2.5 ? hex('#2a4a8a') : d > RT + 1.2 ? C.atmo : hex('#d8ecfa');
    else { const lon = Math.atan2(dy, dx) * 110 + t * 1.6, lat = (RT - d) * 1.4, s = Math.sin(lon * 0.08 + Math.sin(lat * 0.07) * 2.3) + Math.sin(lat * 0.11 - lon * 0.05);
      c = s > 1.05 ? (s > 1.4 ? C.selva : C.tierra) : (h(x, y, 963) < 0.3 ? C.mar : C.marL);
      const lc = lon + t * 0.9, n = Math.sin(lc * 0.21 + lat * 0.11 + Math.sin(lc * 0.05) * 3) * Math.sin(lat * 0.19 - lc * 0.03);
      if (n > 0.32 + h_um(x, y) * 0.25) c = C.nubeT; if (d > RT - 3) c = h_mez(c, C.atmo, 0.5); }
    const g = (x - cx) + (y - cy); if (g > -16 && g < -11 && h_um(x, y) < 0.5) c = h_mez(c, 0xffffffff, 0.35);
    P[y * 320 + x] = c;
  }
}

function h_estacion(R, t, o, cam) {
  const C = h_C, cifra = String(o.cifra ?? 98);
  if (cam === 'reciclador') return h_reciclador(R, t, o);
  const F = h_capa(R, 'estacion', (B) => h_estacionFijo(R, B)); R.copiar(F.b);
  h_tierra(R, 160, 72, 19, t);
  // el tambor del destilador que gira, el indicador y las lucecitas
  for (let a = 0; a < 3; a++) { const an = t * 5 + a * 2.094; R.linea(103, 52, Math.round(103 + Math.cos(an) * 5), Math.round(52 + Math.sin(an) * 5), C.tanqL); }
  h_cifras(R, cifra.slice(-2), 97, 98, C.led); if (Math.sin(t * 6) > 0) R.pset(108, 98, C.led);
  for (const [x, y, p] of [[96, 109, 1.3], [100, 109, 0.7], [104, 109, 2.1], [62, 32, 0.9], [204, 36, 1.7], [130, 52, 1.1]]) if (Math.sin(t * p * 4 + x) > 0) R.pset(x, y, x % 2 ? C.led : C.amar);
  // la pantalla del portátil: una gráfica que avanza
  for (let i = 0; i < 17; i++) { const v = Math.round(111 - 3 - Math.sin((i + t * 4) * 0.6) * 2 - (i % 4 === 0 ? 1 : 0)); R.pset(152 + i, v, C.led); R.pset(152 + i, 115, i < (t * 3) % 17 ? C.asaL : C.lin); }
  // la astronauta pequeñita que pasa flotando por el módulo de al lado (recortada a la escotilla)
  { R.recorte([206, 46, 254, 122]); const u = ((t * 0.07) % 1), x = Math.round(196 + u * 70), y = Math.round(80 + Math.sin(t * 0.8) * 4);
    for (let i = 0; i < 6; i++) { R.pset(x + i, y, C.asa); R.pset(x + i, y + 1, C.asa); } for (let i = 6; i < 9; i++) { R.pset(x + i, y, hex('#3a3a4a')); R.pset(x + i, y + 1, hex('#3a3a4a')); } R.pset(x - 1, y, h_C.pielP); R.pset(x - 2, y, h_C.pielP); R.pset(x - 1, y - 1, hex('#5a3a20')); R.pset(x + 2, y - 1 - (Math.sin(t * 3) > 0 ? 1 : 0), h_C.pielP); R.recorte(null); }
  // la cinta de la rejilla del techo que ondea, el boli y la libreta que flotan, y una gota que tiembla
  for (let i = 0; i < 7; i++) R.pset(150 + i, Math.round(8 + Math.sin(t * 9 - i * 0.9) * (i * 0.3)), C.rojoE);
  { const x = 128 + Math.sin(t * 0.3) * 30, y = 60 + Math.sin(t * 0.47) * 6, a = t * 0.6; R.linea(Math.round(x - Math.cos(a) * 4), Math.round(y - Math.sin(a) * 4), Math.round(x + Math.cos(a) * 4), Math.round(y + Math.sin(a) * 4), C.asaS); R.pset(Math.round(x + Math.cos(a) * 4), Math.round(y + Math.sin(a) * 4), C.neg); }
  { const x = Math.round(236 + Math.sin(t * 0.25) * 10), y = Math.round(142 + Math.sin(t * 0.4) * 4); R.rect(x, y, x + 7, y + 5, C.lin); R.rect(x + 1, y + 1, x + 6, y + 4, C.bolsa); R.rect(x + 1, y + 2, x + 5, y + 2, C.panD); R.rect(x + 1, y + 4, x + 4, y + 4, C.panD); }
  { const x = 124, y = 82 + Math.round(Math.sin(t * 0.9) * 2), w = 2 + Math.round(Math.sin(t * 5) * 0.6); R.disco(x, y, w + 0.4, C.aguaS); R.disco(x, y, w - 0.4, C.agua); R.pset(x - 1, y - 1, C.aguaL); }
  for (let a = 0; a < 4; a++) { const an = t * 12 + a * 1.571; R.linea(24, 112, Math.round(24 + Math.cos(an) * 7), Math.round(112 + Math.sin(an) * 7), C.panS); }
  return { encuadre: 'estacion', camara: 'general', suelo: 150, libre: [40, 260], reciclador: [58, 31, 116, 142], indicador: [95, 97], ojo: [160, 72, 19], portatil: [150, 104, 170, 117], escotilla: [200, 40, 260, 128] };
}

function h_recicladorFijo(R, B) {
  const { rect, pset, disco, linea } = R, C = h_C;
  // el techo y las paredes de alrededor, tranquilos
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) B[y * 320 + x] = y < 14 ? (y % 7 === 0 ? C.panS : C.panL) : y > 150 ? (y === 151 ? C.lin : (x % 40 < 2 ? C.lin : y < 158 ? C.panS : C.panD)) : x > 274 ? ((y % 30 === 0 || x === 275) ? C.lin : y > 100 ? C.panS : C.pan) : C.pan;
  for (let x = 0; x < 320; x += 4) pset(x + 1, 160, C.asaS);
  // el armario: el marco con tornillos y el interior en penumbra
  rect(20, 14, 274, 150, C.lin); rect(22, 16, 272, 148, C.panL); rect(28, 22, 266, 144, C.lin); rect(29, 23, 265, 143, hex('#7a848c'));
  for (let y = 24; y < 143; y += 2) for (let x = 30; x < 265; x += 6) pset(x + (y % 4 === 0 ? 3 : 0), y, hex('#727c84'));
  for (const [x, y] of [[24, 18], [270, 18], [24, 146], [270, 146], [147, 18], [147, 146]]) { pset(x, y, C.panD); pset(x + 1, y, C.lin); }
  // los dos depósitos grandes, con su mirilla
  for (const tx of [38, 84]) {
    for (let x = tx; x <= tx + 36; x++) { const u = (x - tx) / 36, c = u < 0.08 ? C.tanqS : u < 0.2 ? C.tanq : u < 0.32 ? C.tanqL : u < 0.7 ? C.tanq : u < 0.88 ? hex('#8a949e') : C.tanqS; rect(x, 34, x, 124, c); }
    for (let x = tx + 2; x <= tx + 34; x++) { const e = Math.round(Math.sqrt(1 - ((x - tx - 18) / 17) ** 2) * 4); rect(x, 34 - e, x, 34, C.tanqL); rect(x, 124, x, 124 + e, C.tanqS); }
    rect(tx, 56, tx + 36, 58, C.panD); rect(tx, 100, tx + 36, 102, C.panD); for (let x = tx + 2; x < tx + 36; x += 5) { pset(x, 57, C.tanqL); pset(x, 101, C.tanqL); }
    rect(tx + 12, 62, tx + 22, 96, C.lin); rect(tx + 13, 63, tx + 21, 95, hex('#1e2a36')); for (let y = 66; y < 96; y += 6) { pset(tx + 13, y, C.panL); pset(tx + 14, y, C.panL); }
  }
  // las tuberías que lo unen todo
  for (const [x0, y0, x1, y1, c] of [[56, 28, 56, 24, C.cobre], [56, 24, 150, 24, C.cobre], [102, 28, 102, 26, C.cobre], [102, 26, 150, 26, C.cobreS], [150, 24, 150, 40, C.cobre],
    [56, 128, 56, 136, C.tanqS], [102, 128, 102, 132, C.tanqS], [56, 136, 140, 136, C.tanqS], [102, 132, 140, 132, C.tanqL], [196, 58, 208, 58, C.cobre], [208, 58, 208, 134, C.cobre], [208, 134, 140, 134, C.cobreS]]) { linea(x0, y0, x1, y1, c); linea(x0 + (x0 === x1 ? 1 : 0), y0 + (y0 === y1 ? 1 : 0), x1 + (x0 === x1 ? 1 : 0), y1 + (y0 === y1 ? 1 : 0), C.cobreS); }
  for (const [x, y] of [[56, 24], [150, 24], [208, 58], [208, 134], [56, 136]]) { rect(x - 2, y - 2, x + 2, y + 2, C.lin); rect(x - 1, y - 1, x + 1, y + 1, C.tanq); }
  // el tubo transparente por donde corre el agua (las burbujas se pintan en cada fotograma)
  rect(124, 40, 126, 92, C.panS); rect(125, 40, 125, 92, hex('#9ac4e0'));
  // el destilador redondo: el aro con tornillos y el cristal (el rotor gira en cada fotograma)
  disco(170, 58, 27, C.lin); disco(170, 58, 26, C.tanq); disco(170, 58, 23, C.tanqS); disco(170, 58, 21, C.lin); disco(170, 58, 20, hex('#2a3a48'));
  for (let a = 0; a < 10; a++) { const x = Math.round(170 + Math.cos(a * 0.628) * 24.5), y = Math.round(58 + Math.sin(a * 0.628) * 24.5); disco(x, y, 1, C.panD); pset(x, y, C.panL); }
  for (let a = 0; a < 16; a++) { const an = -2.5 + a * 0.06; pset(Math.round(170 + Math.cos(an) * 25), Math.round(58 + Math.sin(an) * 25), C.tanqL); }
  // la bolsa del procesador de salmuera (la que respira) va en cada fotograma; su soporte
  rect(136, 92, 202, 130, C.lin); rect(137, 93, 201, 129, hex('#6a7480'));
  // el panel de control: la pantalla, luces, interruptores con su guarda y dos relojes
  rect(214, 28, 268, 132, C.lin); rect(215, 29, 267, 131, C.pan); rect(215, 29, 267, 30, C.panL);
  rect(218, 36, 264, 62, C.neg); rect(220, 38, 262, 60, C.lcd); for (let y = 39; y < 60; y += 2) rect(220, y, 262, y, hex('#1a3622'));
  for (let i = 0; i < 4; i++) { const x = 222 + i * 11; rect(x, 70, x + 6, 76, C.lin); rect(x + 1, 71, x + 5, 75, C.panD); rect(x + 2, 66, x + 4, 72, C.panS); rect(x + 3, 67, x + 3, 71, C.panL); rect(x, 78, x + 6, 79, [C.amar, C.asa, C.rojoE, C.amar][i]); }
  for (const gx of [228, 252]) { disco(gx, 98, 9, C.lin); disco(gx, 98, 8, C.panL); disco(gx, 98, 7, hex('#f4f2e8')); for (let a = 0; a < 8; a++) { const an = 2.4 + a * 0.6; pset(Math.round(gx + Math.cos(an) * 6), Math.round(98 + Math.sin(an) * 6), C.lin); } for (let a = 0; a < 4; a++) { const an = 5.2 + a * 0.15; pset(Math.round(gx + Math.cos(an) * 6), Math.round(98 + Math.sin(an) * 6), C.rojoE); } }
  for (let i = 0; i < 6; i++) { rect(220 + i * 7, 114, 224 + i * 7, 118, C.lin); }
  rect(220, 122, 262, 126, C.panS); for (const [x, c] of [[222, C.amar], [236, C.asa], [250, C.rojoE]]) rect(x, 123, x + 10, 125, c);
  // las llaves de paso con su volante
  for (const [vx2, c] of [[56, C.rojoE], [102, C.asa]]) { disco(vx2, 140, 5, C.neg); disco(vx2, 140, 4, c); linea(vx2 - 4, 140, vx2 + 4, 140, C.neg); linea(vx2, 136, vx2, 144, C.neg); pset(vx2 - 2, 138, C.panL); }
  // la pared de la derecha: una bolsa blanca con su cinta y el asa
  rect(280, 96, 312, 140, C.bolsaS); rect(281, 97, 311, 139, C.bolsa); rect(281, 97, 311, 97, C.panL); rect(294, 96, 296, 140, C.correa); rect(284, 130, 290, 134, C.velcro);
  rect(276, 76, 316, 80, C.lin); rect(277, 77, 315, 78, C.asaL); rect(277, 79, 315, 79, C.asaS);
  // la rejilla de ventilación de la derecha (la cinta que se mece va en cada fotograma)
  rect(282, 50, 312, 70, C.lin); rect(283, 51, 311, 69, C.panD); for (let y = 53; y < 69; y += 3) { rect(284, y, 310, y, C.neg); rect(284, y + 1, 310, y + 1, C.panS); } for (const [x, y] of [[283, 51], [311, 51], [283, 69], [311, 69]]) pset(x, y, C.panL);
  // la pared de la izquierda: el pasamanos azul con sus soportes y un extintor sujeto con dos cinchas
  rect(6, 24, 10, 146, C.asaS); rect(7, 24, 9, 146, C.asa); rect(7, 24, 7, 146, C.asaL); for (const y of [30, 88, 140]) { rect(10, y, 19, y + 3, C.lin); rect(10, y, 19, y, C.panL); }
  rect(10, 98, 18, 128, C.neg); rect(11, 100, 17, 127, C.rojoE); rect(11, 100, 12, 127, hex('#e87a6a')); rect(12, 94, 16, 99, C.lin); rect(16, 95, 19, 96, C.neg); for (const y of [104, 120]) rect(9, y, 19, y + 1, C.correa); rect(13, 110, 15, 113, C.panL);
  // el suelo: paneles atornillados, la barra azul para meter los pies, parches de velcro y una caja de herramientas sujeta
  for (let x = 0; x < 320; x += 40) for (const y of [155, 176]) { pset(x + 4, y, C.lin); pset(x + 35, y, C.lin); }
  rect(0, 163, 319, 165, C.lin); rect(0, 163, 319, 163, C.asaL); rect(0, 164, 319, 164, C.asa); for (let x = 12; x < 320; x += 28) { rect(x, 162, x + 3, 167, C.lin); rect(x + 1, 162, x + 2, 162, C.panL); }
  for (const [x, y] of [[30, 154], [118, 172], [176, 154], [262, 172], [300, 156]]) { rect(x, y, x + 9, y + 3, C.velcro); for (let i = 0; i < 9; i += 2) pset(x + i, y + 1, C.bolsaS); }
  rect(214, 168, 246, 179, C.neg); rect(215, 169, 245, 178, C.rojoE); rect(215, 169, 245, 170, hex('#e87a6a')); rect(226, 165, 234, 168, C.neg); rect(227, 166, 233, 166, C.panD); rect(215, 173, 245, 173, hex('#8a2a22')); for (const x of [220, 240]) rect(x, 168, x + 1, 179, C.correa);

}
function h_reciclador(R, t, o) {
  const C = h_C, cifra = String(o.cifra ?? 98), agua = h_lim(o.agua ?? 1);
  const F = h_capa(R, 'reciclador', (B) => h_recicladorFijo(R, B)); R.copiar(F.b);
  // el agua de las mirillas, con su nivel y su onda
  for (const tx of [38, 84]) { const top = Math.round(95 - agua * 30 + (tx === 84 ? 4 : 0)); for (let y = Math.max(63, top); y <= 95; y++) for (let x = tx + 13; x <= tx + 21; x++) { const w = y === top || (y === top + 1 && Math.sin(t * 4 + x) > 0.4); R.pset(x, y, w ? C.aguaL : (x === tx + 14 ? C.agua : y > 88 ? C.aguaS : C.agua)); } }
  // las burbujas que suben por el tubo y la gota que corre por las tuberías
  for (let k = 0; k < 6; k++) { const y = 92 - ((t * 14 + k * 9) % 52); R.pset(125, Math.round(y), C.aguaL); }
  { const u = (t * 0.25) % 1, p = u < 0.5 ? [56 + u * 2 * 94, 24] : [150, 24 + (u - 0.5) * 2 * 16]; R.disco(Math.round(p[0]), Math.round(p[1]) + 1, 1, C.aguaL); }
  // el rotor del destilador que centrifuga, con gotas que salen despedidas
  { const a0 = t * 7; R.disco(170, 58, 6, C.tanqS); R.disco(170, 58, 3, C.tanqL);
    for (let a = 0; a < 6; a++) { const an = a0 + a * 1.047; for (let r = 7; r < 19; r++) { const x = Math.round(170 + Math.cos(an + r * 0.06) * r), y = Math.round(58 + Math.sin(an + r * 0.06) * r); R.pset(x, y, a % 2 ? C.tanq : C.tanqL); } }
    for (let k = 0; k < 5; k++) { const u = (t * 1.4 + k / 5) % 1, an = k * 1.3 + t, r = 8 + u * 11; R.pset(Math.round(170 + Math.cos(an) * r), Math.round(58 + Math.sin(an) * r), C.aguaL); }
    R.pset(160, 46, 0xffffffff); R.pset(161, 45, 0xffffffff); R.pset(162, 45, C.tanqL); }
  // la bolsa de la salmuera, acolchada, que se hincha y se deshincha
  { const s = 1 + Math.sin(t * 1.1) * 0.06, cx = 169, cy = 111;
    for (let y = 94; y <= 128; y++) for (let x = 138; x <= 200; x++) { const u = (x - cx) / (30 * s), v = (y - cy) / (16 * s), d = u * u + v * v; if (d > 1) continue;
      const q = ((x - 138) % 10 === 0 || (y - 94) % 9 === 0) ? C.bolsaS : d > 0.75 ? C.bolsaS : (u < -0.2 && v < -0.2) ? C.panL : C.bolsa; R.pset(x, y, q); } }
  // la pantalla verde con la cifra, una barrita que se llena y las luces
  R.numero(cifra, 224, 56, { color: C.led, sombra: false });
  { const w = Math.round(agua * 18); R.rect(244, 42, 244 + 18, 45, C.ledS); if (w > 0) R.rect(244, 42, 244 + w - 1, 45, C.led); R.rect(244, 50, 262, 50, C.ledS); for (let i = 0; i < 19; i++) if (Math.sin(t * 3 - i * 0.7) > 0.3) R.pset(244 + i, 50, C.led); }
  for (let i = 0; i < 6; i++) { const on = Math.sin(t * (1 + i * 0.37) * 3 + i) > -0.2; R.rect(221 + i * 7, 115, 223 + i * 7, 117, on ? [C.led, C.amar, C.led, C.rojoE, C.led, C.asaL][i] : C.panD); }
  for (const [gx, k] of [[228, 0], [252, 1]]) { const an = 3.6 + k * 0.9 + Math.sin(t * 2.3 + k) * 0.15; R.linea(gx, 98, Math.round(gx + Math.cos(an) * 6), Math.round(98 + Math.sin(an) * 6), C.neg); R.pset(gx, 98, C.rojoE); }
  // la cinta de la rejilla, que se mece con el aire del ventilador
  for (let i = 0; i < 14; i++) { const y = 70 + i, x = Math.round(297 + Math.sin(t * 5 - i * 0.5) * i * 0.35); R.pset(x, y, i % 4 < 2 ? C.amar : hex('#f0d870')); }
  // un boli que flota despacio y gira por delante del suelo
  { const x = 186 + Math.sin(t * 0.35) * 14, y = 157 + Math.sin(t * 0.5) * 3, an = t * 0.6; R.linea(Math.round(x - Math.cos(an) * 5), Math.round(y - Math.sin(an) * 5), Math.round(x + Math.cos(an) * 5), Math.round(y + Math.sin(an) * 5), C.asaS); R.pset(Math.round(x + Math.cos(an) * 5), Math.round(y + Math.sin(an) * 5), C.neg); R.pset(Math.round(x - Math.cos(an) * 5), Math.round(y - Math.sin(an) * 5), C.panL); }
  // la bolsa de agua con su pajita, que flota
  { const x = 250, y = Math.round(136 + Math.sin(t * 0.9) * 2), a = Math.sin(t * 0.6) * 0.1;
    for (let j = -8; j <= 8; j++) for (let i = -6; i <= 6; i++) { const ii = Math.round(i + j * a); if (Math.abs(i) + Math.max(0, Math.abs(j) - 5) > 6.5) continue; const borde = Math.abs(i) > 5 || Math.abs(j) > 7; R.pset(x + ii, y + j, borde ? C.panS : j > -2 + Math.sin(t * 3 + i) * 0.8 ? (i < -2 ? C.aguaL : C.agua) : hex('#dfe8ee')); }
    R.linea(x + 2, y - 8, x + 4, y - 16, C.panL); R.linea(x + 3, y - 8, x + 5, y - 16, C.panS); R.rect(x + 1, y - 10, x + 5, y - 9, C.neg); R.pset(x - 3, y - 4, 0xffffffff); }
  return { encuadre: 'estacion', camara: 'reciclador', suelo: 150, libre: [40, 230], pantalla: [220, 38, 262, 60], destilador: [170, 58, 26], depositos: [[38, 34, 74, 124], [84, 34, 120, 124]], bolsaAgua: [250, 136], pajita: [254, 120] };
}
function h_estacionDelante(R, t, o, cam) {
  const C = h_C;
  if (cam === 'reciclador') { R.linea(0, 166, 70, 180, C.lin); R.linea(0, 165, 70, 179, C.asaL); R.linea(0, 167, 70, 181, C.asaS); return; }
  for (let i = 0; i < 3; i++) R.linea(0, 160 + i, 46, 180 + i, [C.lin, C.asaL, C.asaS][i]);
  for (let k = 0; k < 3; k++) for (let x = 262; x < 320; x++) { const u = (x - 262) / 58, y = Math.round(178 - Math.sin(u * Math.PI) * (8 + k * 3) + k * 2 + Math.sin(t * 1.2 + k) * 0.6); R.pset(x, y, [C.neg, C.amar, C.asa][k]); }
}

// ═════════════════════════════ 'loess': la meseta de Loess ═════════════════════════════
const h_gau = (x, c, w) => Math.exp(-(((x - c) / w) ** 2));

// las cimas de las capas de lejos a cerca (y de la cima en la columna x)
const h_LCAPAS = [
  (x) => 56 - 9 * h_gau(x, 40, 50) - 7 * h_gau(x, 150, 60) - 10 * h_gau(x, 262, 55) - Math.sin(x * 0.09) * 1.5,
  (x) => 72 - 12 * h_gau(x, 96, 45) - 9 * h_gau(x, 205, 40) - 14 * h_gau(x, 300, 50) - Math.sin(x * 0.07 + 1) * 1.5,
  (x) => 138 - 64 * h_gau(x, 58, 64) - 22 * h_gau(x, 150, 42) - Math.sin(x * 0.11) * 1.2,
  (x) => 134 - 44 * h_gau(x, 284, 54) - 24 * h_gau(x, 214, 30) - Math.sin(x * 0.13 + 2) * 1.2,
  (x) => 123 + Math.sin(x * 0.03) * 2,
  (x) => 140 + Math.sin(x * 0.04 + 1) * 2.5 + Math.sin(x * 0.11) * 1.2,
];

const h_LGAL = [[], [], [[28, 0], [112, 1]], [[246, 2], [308, 3]], [], []];

const h_rioY = (x) => 129 + Math.sin(x * 0.035 + 0.5) * 3;

function h_loessFijo(R, F) {
  const C = h_C, N = F.b, G = R.nuevo(), th = new Float32Array(57600).fill(2), rio = new Uint8Array(57600); F.g = G; F.th = th; F.rio = rio;
  const cielo = ['#86b4d8', '#a4c6dc', '#c4d6da', '#e2dcc4', '#eadab4'].map(hex), HZ = hex('#dcd2b8');
  h_degradado(N, 0, 80, cielo);
  const foto = N.slice();
  const top = h_LCAPAS.map((f) => Float32Array.from({ length: 322 }, (_, i) => f(i - 1)));
  for (let x = 0; x < 320; x++) {
    const yF = 162 + Math.round(Math.sin(x * 0.07) * 1.5 + h(x >> 2, 0, 970) * 1.5);
    for (let y = 0; y < 180; y++) {
      const i = y * 320 + x; let k = -1; for (let q = 5; q >= 0; q--) if (y >= top[q][x + 1]) { k = q; break; }
      if (k < 0) { G[i] = N[i]; continue; }
      const yt = top[k][x + 1], dd = y - yt, sl = top[k][x + 2] - top[k][x];
      let n, g, tt;
      if (k === 5) {   // el camino de delante y su cara de tierra
        if (y < yF) { const q = h(x >> 1, y >> 1, 971); n = q < 0.15 ? C.loS : q > 0.9 ? C.loL : (((x * 3 + y * 7) % 23) === 0 ? C.loD : C.loCam); if (dd < 1.5) n = C.loL;
          g = q < 0.3 ? C.cul2 : q < 0.55 ? C.cul1 : q > 0.93 ? C.cul4 : C.cul5; if (dd < 1.5) g = C.cul3; if (y > yF - 4 && h(x, 3, 972) < 0.4) g = C.cul2; tt = 0.03 + h(x >> 3, 0, 973) * 0.06; }
        else { const e = y - yF, ra = h(x, (e / 6) | 0, 974) < 0.3, st = (e % 5 === 0); n = y === yF ? C.loL : ra ? C.loD : st ? C.loS : (x % 7 < 3 ? C.lo : C.loS);
          g = y <= yF + 1 ? C.arb : st ? C.mureteS : C.murete; if (y > yF + 1 && y < yF + 5 && h(x, y, 975) < 0.35) g = C.cul2; tt = 0.04 + h(x >> 3, 1, 973) * 0.05; }
      } else if (k === 4) {   // el fondo del valle, con el río
        const q = h(x >> 1, y, 976), dr = Math.abs(y - h_rioY(x)), wr = 2.2 + x * 0.008;
        n = q < 0.2 ? C.loS : q > 0.85 ? C.loL : C.lo; const seg = h((x / 22) | 0, (y / 4) | 0, 977); g = seg < 0.3 ? C.cul1 : seg < 0.55 ? C.cul4 : seg < 0.8 ? C.cul5 : C.cul3; if ((y | 0) % 4 === 0) g = C.cul2;
        if (dr < wr && x > 60 && x < 262) rio[i] = 1; else if (dr < wr + 1.2 && x > 60 && x < 262) { n = C.loD; g = C.arbD; }
        tt = 0.1 + h((x / 22) | 0, 2, 978) * 0.08;
      } else {   // las colinas: barrancos, regueros, luz y sombra; en la versión verde, terrazas con sus cultivos
        const c = k < 2 ? 2.2 : 1.25, b = Math.floor(Math.sqrt(dd) * c), fb = Math.sqrt(dd) * c - b, maxB = Math.floor(Math.sqrt(Math.max(1, 180 - yt)) * c);
        const lado = sl > 0.6 ? 1 : sl < -0.6 ? -1 : 0;
        let gal = 0; for (const [gx, gk] of h_LGAL[k]) { const cxg = gx + Math.sin(dd * 0.2 + gk) * 3, gw = 1 + dd * 0.16; if (Math.abs(x - cxg) < gw && dd > 3) gal = x < cxg ? 1 : 2; }
        const q = h(x, (dd / 7) | 0, 979 + k);
        n = gal === 2 ? C.loDD : gal === 1 ? C.loS : lado > 0 ? (q < 0.4 ? C.loD : C.loS) : lado < 0 ? (q < 0.3 ? C.lo : C.loL) : (q < 0.25 ? C.loS : C.lo);
        if (!gal && h(x, 0, 980 + k) < 0.22 && dd > 4 && h(x, (dd / 9) | 0, 981) < 0.7) n = lado > 0 ? C.loDD : C.loS;   // los regueros de la erosión
        if (dd < 1) n = C.loL;
        const sg = h(Math.floor((x + b * 13 + h(b, k, 982) * 30) / (16 + h(b, k, 983) * 22)), b, 984 + k);
        g = fb > 0.72 ? (lado > 0 ? C.mureteS : C.murete) : sg < 0.25 ? C.cul1 : sg < 0.45 ? C.cul2 : sg < 0.62 ? C.cul3 : sg < 0.78 ? C.cul4 : C.cul5;
        if (fb <= 0.72 && lado > 0) g = h_mez(g, C.arbD, 0.25); if (fb > 0.6 && fb <= 0.72) g = h_mez(g, 0xffffffff, 0.15);
        if (gal) g = (h(x, y, 985) < 0.5) ? C.arbD : C.arb; if (dd < 1) g = C.arbL;
        tt = k >= 2 ? 0.16 + 0.62 * (b / Math.max(1, maxB) < 1 ? 1 - b / Math.max(1, maxB) : 0) * 0.9 + h(b, k, 986) * 0.05 + (k === 3 ? 0.04 : 0) : 0.82 + k * 0.05 - (b / 40) * 0.05;
        if (k < 2) { const a = k === 0 ? 0.5 : 0.3; n = h_mez(n, HZ, a); g = h_mez(g, HZ, a); }
      }
      N[i] = n; G[i] = g; th[i] = tt;
    }
  }
  // árboles en la versión verde: por las crestas, los barrancos y las lindes
  const prev = R.usar(G);
  for (let j = 0; j < 260; j++) { const k = 2 + (j % 2), x = Math.round(h(j, 1, 987) * 320), yt = top[k][x + 1], dd = Math.pow(h(j, 2, 987), 1.6) * 40, y = Math.round(yt + dd); if (y > 140 || y < 40) continue;
    let ok = false; for (let q = 5; q >= 0; q--) if (y >= top[q][x + 1]) { ok = q === k; break; } if (!ok) continue; const r = 1.4 + h(j, 3, 987) * 1.3;
    R.disco(x, y, r, C.arbD); R.disco(x - 0.5, y - 0.6, r * 0.7, C.arb); R.pset(x - 1, y - 1, C.arbL); }
  for (let j = 0; j < 50; j++) { const x = Math.round(h(j, 4, 987) * 320), y = Math.round(top[1][x + 1] + 1 + h(j, 5, 987) * 4); R.disco(x, y, 1, h_mez(C.arb, HZ, 0.3)); }
  R.usar(prev);
  // las casas-cueva en el cortado (en las dos versiones): fachada de tierra, arcos con celosía, maíz colgado, el patio
  for (const B of [N, G]) { const pv = R.usar(B), { rect, pset, disco } = R;
    for (let y = 100; y <= 120; y++) for (let x = 236; x <= 300; x++) { const q = h(x >> 1, y, 988); B[y * 320 + x] = y === 100 ? C.loL : y > 118 ? C.loD : q < 0.15 ? C.loS : (y % 6 === 0 ? C.loS : C.loL); }
    for (const ax of [242, 256, 270, 284]) { for (let y = 104; y <= 118; y++) for (let x = ax; x <= ax + 9; x++) { const dx = x - ax - 4.5, dy = y - 108; if (dy < 0 && dx * dx + dy * dy * 1.1 > 22) continue; const borde = dy < 0 ? dx * dx + dy * dy * 1.1 > 14 : Math.abs(dx) > 3.6;
        B[y * 320 + x] = borde ? C.loDD : y > 113 ? (x === ax + 4 || x === ax + 5 ? C.maderaD : C.maderaS) : ((x + y) % 2 === 0 ? hex('#e8dcc0') : hex('#c8b898')); }
      rect(ax + 4, 114, ax + 5, 118, C.maderaS); pset(ax + 3, 116, C.laton); }
    for (const cx of [252, 279]) { for (let j = 0; j < 6; j++) { pset(cx, 103 + j, C.cul4); pset(cx + 1, 103 + j, j % 2 ? C.amar : C.cul4); } }
    rect(234, 120, 302, 123, C.loS); rect(234, 120, 302, 120, C.loL); for (let x = 234; x < 302; x += 3) pset(x, 121, C.loD);
    rect(298, 92, 299, 100, C.neg);
    { const x = 232, y = 122; rect(x - 4, y - 4, x + 2, y - 2, hex('#6a5a4e')); rect(x - 5, y - 6, x - 4, y - 3, hex('#6a5a4e')); pset(x - 6, y - 7, hex('#6a5a4e')); pset(x - 4, y - 7, hex('#6a5a4e')); for (const lx of [x - 4, x - 3, x + 1, x + 2]) rect(lx, y - 1, lx, y, hex('#4a3e36')); pset(x - 5, y - 5, h_C.neg); }
    R.usar(pv); }
  // el camino de delante (en las dos versiones): las rodadas de los carros, piedras con su sombra, un mojón de piedra
  // y una carretilla de madera con un saco, a la izquierda
  for (const B of [N, G]) { const pv = R.usar(B), { rect, pset, linea, disco } = R;
    for (const [y0, k] of [[143, 0], [153, 1]]) for (let x = 0; x < 320; x++) { const y = Math.round(y0 + Math.sin(x * 0.012 + k) * 2.5); pset(x, y, C.loD); if (h(x >> 1, k, 1018) < 0.6) pset(x, y + 1, C.loS); if (h(x, k, 1019) < 0.15) pset(x, y - 1, C.loL); }
    for (let i = 0; i < 34; i++) { const x = Math.round(h(i, 1, 1020) * 318), y = 140 + Math.round(h(i, 2, 1020) * 20), w = 1 + (i % 3); rect(x, y, x + w, y + 1, i % 2 ? C.loS : C.murete); pset(x, y, C.loL); linea(x + 1, y + 2, x + w + 1, y + 2, C.loD); }
    rect(272, 128, 280, 146, C.mureteS); rect(273, 128, 279, 145, C.murete); rect(273, 128, 279, 129, C.loL); rect(272, 146, 282, 147, C.loD); for (const y of [133, 139]) linea(273, y, 279, y, C.mureteS);
    linea(8, 146, 34, 138, C.maderaD); linea(8, 145, 34, 137, C.maderaS); rect(14, 128, 36, 138, C.maderaS); rect(15, 129, 35, 137, C.madera); for (let x = 17; x < 35; x += 5) linea(x, 129, x, 137, C.maderaS); rect(15, 129, 35, 129, C.maderaL);
    disco(30, 141, 5, C.maderaD); disco(30, 141, 4, C.madera); disco(30, 141, 1.5, C.maderaD); for (let a = 0; a < 6.28; a += 1.05) pset(Math.round(30 + Math.cos(a) * 3), Math.round(141 + Math.sin(a) * 3), C.maderaS);
    disco(24, 125, 6, hex('#c8b48a')); disco(23, 124, 4, hex('#e0cca0')); rect(21, 119, 26, 120, hex('#a8946a')); linea(38, 136, 44, 138, C.maderaS);
    R.usar(pv); }
  h_mascara(N, F, foto, 80);
}
function h_loess(R, t, o, cam) {
  const v = h_lim(o.verde ?? 0), C = h_C;
  if (cam === 'terraza') return h_terraza(R, t, o, v);
  const F = h_capa(R, 'loess', (B, F) => h_loessFijo(R, F)), P = R.buf;
  if (v <= 0) R.copiar(F.b); else if (v >= 1) R.copiar(F.g); else { const N = F.b, G = F.g, th = F.th; for (let i = 0; i < 57600; i++) P[i] = th[i] < v ? G[i] : N[i]; }
  h_nubes(R, t, F.mask, [[30, 22, 32, 1.0], [200, 14, 42, 0.55], [120, 40, 18, 1.8], [330, 30, 24, 1.3]], h_NUBE.polvo);
  h_pajaros(R, t, F.mask, 26, 2, 9, hex('#4a3a32'), 1); h_pajaros(R, t, null, 60, 1, 6, hex('#5a4434'), 3);
  // el río: pardo y turbio sin verde, azul con él; las ondas corren aguas abajo
  { const a = [h_mez(C.rioNS, C.rioVS, v), h_mez(C.rioN, C.rioV, v), h_mez(C.rioNL, C.rioVL, v)], rio = F.rio;
    for (let y = 120; y < 140; y++) for (let x = 60; x < 262; x++) { const i = y * 320 + x; if (!rio[i]) continue; const s = Math.sin(x * 0.35 - t * 3 + y * 1.7) + Math.sin(x * 0.13 + t * 1.3); P[i] = s > 1.3 ? a[2] : s < -1.2 ? a[0] : a[1]; } }
  // el humo de las casas-cueva y el burro que mueve la cola
  for (let k = 0; k < 5; k++) { const u = (t * 0.35 + k / 5) % 1, x = Math.round(298 + Math.sin(u * 6 + k) * 2 + u * 8), y = Math.round(91 - u * 26); if (y > 0 && !(x > 278 && y < 44)) R.disco(x, y, u < 0.3 ? 1 : 2, u > 0.7 ? hex('#ece6dc') : hex('#c8c0b4')); }
  R.pset(234 + (Math.sin(t * 3) > 0 ? 1 : 0), 119, hex('#4a3e36'));
  // campesinos pequeñitos que cavan y plantan por las laderas
  const ropa = [[hex('#4a6a8a'), hex('#2a3a4a'), C.pielP, hex('#d8c070')], [hex('#8a4a3a'), hex('#3a3a42'), C.pielP, null, hex('#1c1424')], [hex('#5a7a5a'), hex('#3a3a42'), C.pielP, hex('#d8c070')]];
  h_figura(R, 62, 100, t, v > 0.5 ? 'planta' : 'cava', ropa[0], 1, 0); h_figura(R, 96, 112, t, 'cava', ropa[1], -1, 1); h_figura(R, 34, 116, t, 'cava', ropa[2], 1, 2); h_figura(R, 262, 98, t, v > 0.3 ? 'planta' : 'cava', ropa[0], -1, 3);
  h_figura(R, (t * 3) % 60 + 150, 126, t, 'carga', ropa[2], 1, 4);
  // el polvo que levanta el viento sobre la tierra pelada (se va con el verde)
  if (v < 0.9) for (let k = 0; k < 40; k++) { const x = Math.round(((k * 53 + t * (14 + k % 5 * 3)) % 340) - 10), y = Math.round(90 + (k * 37) % 60 + Math.sin(t + k) * 4); if (h(k, 1, 989) > 1 - (1 - v) * 0.9) R.pset(x, y, hex('#e8d4a8')); }
  return { encuadre: 'loess', camara: 'general', suelo: 150, libre: [40, 260], rio: [60, 262, 124, 136], cuevas: [236, 100, 300, 120], ladera: [10, 74, 160, 138] };
}

// la terraza de cerca: muro de tierra apisonada, terrazas que suben y gente que planta
const h_TER = [[28, 36], [44, 54], [66, 80], [94, 108]];

// la ondulación de cada terraza (siguen la curva de la ladera)
const h_ond = (x, k) => (Math.sin(x * 0.02 + k * 1.3) * 4.5 + Math.sin(x * 0.07 + k) * 1.2) * (k < 3 ? 1 : 0.35);

// la loma lejana por encima de las terrazas
const h_lomaT = (x) => 19 + Math.sin(x * 0.03 + 1) * 3 + Math.sin(x * 0.11) * 1.2;

// la cara de un muro de terraza de tierra apisonada (e: píxeles bajo su borde; cara: su alto): tongadas onduladas,
// marcas verticales de la pala, piedrecitas y agujeritos, luz en el borde de arriba y sombra al pie
function h_muro(x, e, cara, k) {
  const C = h_C, u = e / cara, ly = e + Math.sin(x * 0.13 + k) * 0.9 + Math.sin(x * 0.041 + k * 2) * 1.2, capa = Math.floor(ly / 5), fl = ly - capa * 5, q = h(x, capa, 993 + k);
  let c = h(capa, k, 994) < 0.4 ? C.lo : C.loCam;
  if (fl < 0.9 && q < 0.8) c = C.loS; else if (fl < 1.8 && q < 0.45) c = C.loL;
  const tr = Math.floor(e / 11), m = (x + tr * 4) % 13; if (m === 0 && h(Math.floor((x + tr * 4) / 13), tr, 995) < 0.5) c = C.loS; else if (m === 1 && h(Math.floor((x + tr * 4) / 13), tr, 995) < 0.5 && q < 0.5) c = C.loL;
  if (q > 0.975) c = hex('#ece2cc'); else if (q < 0.02) c = C.loDD;
  if (u < 0.05) c = C.loL; if (u > 0.78) c = h_mez(c, C.loDD, Math.min(0.55, (u - 0.78) * 2.2));
  if (x % 160 > 120) c = h_mez(c, C.loD, 0.12);
  return c;
}   // [cima de la terraza, pie de su muro], de arriba abajo

function h_terrazaFijo(R, F) {
  const C = h_C, N = F.b, G = R.nuevo(), th = new Float32Array(57600).fill(2); F.g = G; F.th = th;
  h_degradado(N, 0, 44, ['#86b4d8', '#a4c6dc', '#c8d8d8', '#e6dcc0'].map(hex)); const foto = N.slice();
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x; let n = N[i], g = n, tt = 2;
    // de abajo arriba: el suelo de delante, el muro grande y las terrazas de arriba
    if (y < 44 && y >= h_lomaT(x)) { const q = h(x >> 1, y, 1016), HZ = hex('#d8d2bc'); n = h_mez(q < 0.3 ? C.loS : C.lo, HZ, 0.55); g = h_mez(q < 0.4 ? C.arb : C.cul5, HZ, 0.5); if (y < h_lomaT(x) + 1) { n = h_mez(C.loL, HZ, 0.4); g = h_mez(C.arbL, HZ, 0.4); } tt = 0.9; }
    if (y >= 148) { const p = (y - 148) / 32, u = (x - 160) / (0.4 + p), sur = Math.abs(((u / 12) % 1 + 1) % 1 - 0.5) < 0.18; const q = h(x >> 1, y >> 1, 990);
      n = sur ? (q < 0.5 ? C.loD : C.loS) : q < 0.2 ? C.loS : q > 0.9 ? C.loL : C.lo; g = sur ? C.loD : q < 0.15 ? C.cul2 : n; if (y < 151) { n = h_mez(n, C.neg, 0.2); g = h_mez(g, C.neg, 0.2); } tt = 0.05; }
    else { let k = -1; for (let q = 3; q >= 0; q--) { const yt = h_TER[q][0] + h_ond(x, q); if (y >= yt) { k = q; break; } }
      if (k >= 0) { const yt = h_TER[k][0] + h_ond(x, k), ym = h_TER[k][1] + h_ond(x, k), haz = [0.35, 0.22, 0.1, 0][k], HZ = hex('#d8d2bc');
        if (y < ym) { const q = h(x >> 1, y, 991 + k); n = q < 0.2 ? C.loS : q > 0.88 ? C.loL : C.loCam; const sg = h(Math.floor((x + k * 37) / (20 + k * 6)), k, 992);
          g = sg < 0.3 ? C.cul1 : sg < 0.5 ? C.cul3 : sg < 0.7 ? C.cul5 : C.cul4; const pl = (x + (y & 1) * 2) % 4 === 0; if (pl) { g = (y & 1) ? C.cul2 : C.arbL; n = (y & 1) ? C.loS : n; } if (y - yt < 1) { n = C.loL; g = C.arbL; } }
        else { const e = y - ym, cara = k === 3 ? 40 : [8, 12, 14][k]; n = h_muro(x, e, cara, k); g = n; if (e < 2 && h(x, e, 995) < 0.6) g = C.arb; }
        tt = [0.75, 0.55, 0.35, 0.18][k] + h(Math.floor(x / 30), k, 996) * 0.08; n = h_mez(n, HZ, haz); g = h_mez(g, HZ, haz); } }
    N[i] = n; G[i] = g; th[i] = tt; }
  // los cortes verticales del muro grande (marcas de la pala) y las raíces que asoman
  for (const B of [N, G]) { const pv = R.usar(B); for (let i = 0; i < 40; i++) { const x = Math.round(h(i, 1, 997) * 320), y = 112 + Math.round(h(i, 2, 997) * 30); R.linea(x, y, x + 1, y + 4 + (i % 4), C.loS); } for (let i = 0; i < 14; i++) { const x = Math.round(h(i, 3, 997) * 320), y = 109 + (i % 3); R.linea(x, y, x + (i % 2 ? 2 : -2), y + 4 + (i % 3), C.loDD); }
    // la hornacina cavada en el muro con un cántaro de barro y un cuenco, y las piedras que asoman de la tierra
    for (let y = 114; y <= 134; y++) for (let x = 98; x <= 116; x++) { const den = y > 120 || Math.hypot(x - 107, y - 120) < 9.5; if (!den) continue; const sh = x < 101 || y < 117 ? C.loDD : C.loD; R.pset(x, y, y === 134 ? C.loS : sh); }
    for (let y = 119; y <= 133; y++) { const w = Math.round(4 * Math.sin((y - 118) / 16 * Math.PI) + 1); R.rect(108 - w, y, 108 + w, y, C.tejaS); R.pset(108 - w, y, C.teja); R.pset(108 - w + 1, y, C.tejaL); } R.rect(106, 117, 110, 118, C.tejaS); R.rect(100, 131, 104, 133, C.teja); R.rect(100, 131, 104, 131, C.tejaL);
    for (let i = 0; i < 26; i++) { const x = Math.round(h(i, 7, 997) * 316), y = 112 + Math.round(h(i, 8, 997) * 32); if (x > 96 && x < 118 && y < 135) continue; R.rect(x, y, x + 1 + (i % 2), y + 1, i % 3 ? C.loS : C.murete); R.pset(x, y, C.loL); R.pset(x + 1, y + 2, C.loDD); }
    // el caño de piedra por donde baja el agua de riego de la terraza de arriba (el chorrito se pinta en cada fotograma)
    R.rect(197, 108, 205, 111, C.mureteS); R.rect(197, 108, 205, 108, C.murete); R.rect(199, 110, 203, 110, C.loDD); for (let y = 112; y < 148; y++) R.pset(201 + (y % 7 === 0 ? 1 : 0), y, h_mez(C.loD, C.loDD, 0.4)); R.rect(196, 147, 206, 149, C.loD); R.rect(197, 147, 205, 147, C.loDD);
    // la escalera de mano apoyada en el muro, para subir a la terraza de arriba
    for (const dx of [0, 10]) { R.linea(172 + dx, 149, 178 + dx, 100, C.maderaS); R.linea(173 + dx, 149, 179 + dx, 100, C.madera); }
    for (let k = 0; k < 7; k++) { const y = 143 - k * 7, xo = Math.round((149 - y) * 6 / 49); R.linea(173 + xo, y, 182 + xo, y, C.madera); R.linea(173 + xo, y + 1, 182 + xo, y + 1, C.maderaS); }
    // la azada apoyada en el muro, la cesta de plantones y el cubo de agua
    R.linea(288, 148, 296, 112, C.maderaS); R.linea(289, 148, 297, 112, C.madera); R.rect(293, 110, 300, 113, C.neg); R.pset(294, 111, C.panS);
    R.rect(22, 140, 40, 151, C.mimbreS); for (let y = 141; y < 151; y++) for (let x = 23; x < 40; x++) R.pset(x, y, ((x + (y >> 1)) % 3) ? C.mimbre : C.mimbreL); R.rect(22, 139, 40, 140, C.mimbreS);
    for (let k = 0; k < 6; k++) { const x = 25 + k * 3; R.linea(x, 139, x - 1, 132, C.arb); R.pset(x - 2, 132, C.arbL); R.pset(x, 133, C.arbL); }
    R.rect(266, 142, 276, 151, C.lin); R.rect(267, 143, 275, 150, C.panD); R.rect(267, 143, 275, 144, C.agua); R.pset(268, 145, C.panL); R.linea(266, 142, 271, 137, C.lin); R.linea(271, 137, 276, 142, C.lin);
    R.usar(pv); }
  h_mascara(N, F, foto, 44);
}
// los plantones del suelo de delante (crecen con el verde)
const h_PLANT = Array.from({ length: 11 }, (_, k) => [52 + k * 20 + Math.round(h(k, 1, 998) * 6), k % 2 ? 146 : 158]);

function h_plantones(R, t, v, desde, hasta) {
  const C = h_C;
  for (const [x, y] of h_PLANT) { if (y < desde || y > hasta) continue; R.rect(x - 2, y, x + 2, y + 1, C.loD); R.pset(x - 3, y, C.loS); const alto = Math.round(3 + v * 9), m = Math.round(Math.sin(t * 1.5 + x) * v);
    R.linea(x, y, x + m, y - alto, C.maderaS); for (let j = 0; j < 2 + Math.round(v * 3); j++) { const yy = y - alto + j * 2, s = 1 + Math.round(v * (2 - j * 0.3)); R.linea(x + m, yy, x + m - s, yy - 1, C.arb); R.linea(x + m, yy, x + m + s, yy - 1, v > 0.5 ? C.arbL : C.arb); } R.pset(x + m, y - alto - 1, C.arbL); }
}

function h_terraza(R, t, o, v) {
  const C = h_C, F = h_capa(R, 'terraza', (B, F) => h_terrazaFijo(R, F)), P = R.buf;
  if (v <= 0) R.copiar(F.b); else if (v >= 1) R.copiar(F.g); else { const N = F.b, G = F.g, th = F.th; for (let i = 0; i < 57600; i++) P[i] = th[i] < v ? G[i] : N[i]; }
  h_nubes(R, t, F.mask, [[40, 14, 30, 1.0], [220, 22, 40, 0.55], [140, 34, 18, 1.8]], h_NUBE.polvo);
  h_pajaros(R, t, F.mask, 20, 3, 10, hex('#4a3a32'), 1);
  // la gente de las terrazas de arriba: cavan, plantan y uno acarrea agua por el borde
  const ropa = [[hex('#4a6a8a'), hex('#2a3a4a'), C.pielP, hex('#d8c070')], [hex('#8a4a3a'), hex('#3a3a42'), C.pielP, null, hex('#1c1424')], [hex('#5a7a5a'), hex('#3a3a42'), C.pielP, hex('#d8c070')]];
  h_figura(R, 70, Math.round(77 + h_ond(70, 2)), t, 'planta', ropa[0], 1, 0); h_figura(R, 120, Math.round(77 + h_ond(120, 2)), t, 'cava', ropa[1], -1, 1); h_figura(R, 214, Math.round(77 + h_ond(214, 2)), t, 'planta', ropa[2], 1, 2);
  { const x = (t * 6) % 360 - 20; h_figura(R, x, Math.round(52 + h_ond(x, 1)), t, 'carga', ropa[1], 1, 3); } h_figura(R, 196, Math.round(34 + h_ond(196, 0)), t, 'cava', ropa[0], -1, 4);
  // los arbolitos recién plantados en el borde de las terrazas de arriba, que crecen con el verde
  for (let k = 0; k < 9; k++) { const x = 30 + k * 34, y = Math.round(79 + h_ond(x, 2)), a = Math.round(2 + v * 6); R.linea(x, y, x, y - a, C.maderaS); if (v > 0.15) { R.disco(x, y - a - 1, 1 + v * 2, C.arb); R.pset(x - 1, y - a - 2, C.arbL); } }
  // el chorrito del caño de riego que cae al pie del muro y salpica
  for (let y = 112; y < 147; y++) { const ph = (y * 0.5 - t * 18) % 4; R.pset(201 + (Math.sin(y * 0.5 + t * 6) > 0.7 ? 1 : 0), y, ph < 1.2 ? h_C.aguaL : h_C.agua); }
  for (let k = 0; k < 4; k++) { const u = (t * 2.2 + k / 4) % 1; R.pset(Math.round(201 + (k - 1.5) * 3 * u), Math.round(146 - Math.sin(u * Math.PI) * 3), h_C.aguaL); }
  // la hierba que cuelga del muro grande cuando verdea y los plantones de detrás de los pies
  if (v > 0.2) for (let x = 0; x < 320; x += 3) { const L = Math.round((h(x, 1, 999) * 5 + 1) * v), y0 = 108 + Math.round(Math.sin(x * 0.02 + 3 * 1.3) * 1.2); for (let j = 0; j < L; j++) R.pset(x + Math.round(Math.sin(t + x) * 0.4 * j / 3), y0 + j, j < 2 ? C.arb : C.arbL); }
  h_plantones(R, t, v, 0, 150);
  return { encuadre: 'loess', camara: 'terraza', suelo: 150, libre: [40, 260], muro: [0, 108, 320, 148], plantones: h_PLANT.map((p) => p.slice()), cesta: [31, 140], cubo: [271, 142], azada: [292, 112] };
}
function h_loessDelante(R, t, o, cam) {
  const v = h_lim(o.verde ?? 0);
  if (cam === 'terraza') { h_plantones(R, t, v, 151, 180); return; }
  for (const [x, y, s] of [[22, 176, 8], [44, 170, 6], [282, 174, 8], [304, 168, 6]]) { h_mata(R, x, y, s, x, t); if (v > 0.3) { R.disco(x + 3, y - 2, 2, h_C.arb); R.pset(x + 2, y - 3, h_C.arbL); } }
}

// ═════════════════════════════ 'azafran': el campo de azafrán ═════════════════════════════
const h_AVP = [160, 80];

function h_azafranFijo(R, B, F) {
  const { rect, pset, disco, linea } = R, C = h_C, HZ = hex('#d8a0a0');
  h_degradado(B, 0, 86, ['#3e4a8a', '#5a5a9a', '#8a6aa4', '#c47a9c', '#ec9a88', '#f8be8a', '#fad8a0'].map(hex));
  h_halo(R, 64, 74, 60, hex('#ffe0a0'), 0.8); disco(64, 74, 9, hex('#fff0c0')); disco(64, 74, 7, hex('#fffae0'));
  const foto = B.slice();
  // los montes en dos términos, violetas, con la luz del alba en las crestas de la izquierda
  for (let x = 0; x < 320; x++) { const m1 = 62 + Math.sin(x * 0.02) * 6 + Math.sin(x * 0.05 + 1) * 3 + Math.sin(x * 0.17) * 0.8, m2 = 72 + Math.sin(x * 0.03 + 2) * 4 + Math.sin(x * 0.09) * 1.5;
    for (let y = Math.round(m1); y < 86; y++) { const i = y * 320 + x, f = (y - m1) / 20; let c = f > h_um(x, y) + 0.2 ? hex('#a890b8') : hex('#8a7aa8'); if (y < m1 + 1.2 && x < 150) c = hex('#e0a8a8'); B[i] = y < m2 ? c : B[i]; }
    for (let y = Math.round(m2); y < 86; y++) { const i = y * 320 + x; let c = (y - m2) / 10 > h_um(x, y) ? hex('#7a5a8a') : hex('#6a5080'); if (y < m2 + 1 && x < 170) c = hex('#c88a98'); B[i] = c; } }
  h_halo(R, 64, 76, 34, hex('#ffd0a0'), 0.45);
  // la linde del horizonte con olivos y almendros oscuros
  for (let x = 0; x < 320; x++) { const y0 = 80 + Math.round(Math.sin(x * 0.1) * 0.8); for (let y = y0; y < 84; y++) B[y * 320 + x] = hex('#5a3a4a'); }
  for (let k = 0; k < 34; k++) { const x = Math.round(h(k, 1, 1000) * 320), r = 2 + h(k, 2, 1000) * 2.5; disco(x, 80 - r * 0.6, r, hex('#4a3446')); disco(x - 1, 79 - r * 0.8, r * 0.6, hex('#6a4a5a')); }
  // el molino en la loma (las aspas giran en cada fotograma)
  rect(108, 66, 116, 80, hex('#3e2e3e')); rect(109, 67, 115, 80, hex('#e8d8d0')); rect(113, 67, 115, 80, hex('#b8a0a8')); R.poligono([[107, 67], [112, 61], [117, 67]], hex('#4a3446')); rect(111, 74, 112, 79, hex('#4a3446'));
  // el campo: los caballones de tierra y los surcos en perspectiva, con la luz rasante de la izquierda
  for (let y = 84; y < 180; y++) { const zf = (y - h_AVP[1]) / 100;
    for (let x = 0; x < 320; x++) { const X = h_AVP[0] + (x - h_AVP[0]) / zf, u = (X + 3000) / 30, fr = u - Math.floor(u), q = h(x >> (zf > 0.5 ? 1 : 0), y >> (zf > 0.5 ? 1 : 0), 1001);
      let c = fr < 0.16 || fr > 0.84 ? C.surco : fr < 0.34 ? C.camaL : fr < 0.62 ? C.cama : C.camaS; if (q < 0.12) c = C.surco; else if (q > 0.93) c = C.camaL;
      const sh = Math.sin(x * 0.04 + y * 0.2) + Math.sin(x * 0.011 - y * 0.05); if (sh > 1.2 && c !== C.surco) c = h_mez(c, hex('#f0a878'), 0.25);
      c = h_mez(c, HZ, Math.max(0, 1 - zf * 2.2) * 0.75); B[y * 320 + x] = c; } }
  // las hojas finas del azafrán en los caballones
  for (let j = 0; j < 60; j++) { const zf = 1 / (1 + j * 0.22), y = Math.round(h_AVP[1] + 100 * zf); if (zf < 0.12) break;
    for (let r = -75; r <= 85; r++) { const X = (r + 0.5) * 30 + (h(r, j, 1002) - 0.5) * 12, x = Math.round(h_AVP[0] + (X - h_AVP[0]) * zf); if (x < -4 || x > 324) continue; const L = Math.max(1, Math.round(7 * zf));
      linea(x - 1, y, x - 1 - Math.round(zf * 2), y - L, C.tallo); linea(x + 1, y, x + 1 + Math.round(zf * 2), y - L, C.talloL); } }
  // la casa de piedra: muros de mampostería, tejado de teja, puerta, ventanas y cestas apiladas
  for (let y = 76; y <= 94; y++) for (let x = 212; x <= 262; x++) { const fila = ((y - 76) / 4) | 0, off = (fila % 2) * 3, cx2 = ((x + off) / 6) | 0, fx = (x + off) % 6, fy = (y - 76) % 4, q = h(cx2, fila, 1003);
    let c = fy === 3 || fx === 5 ? C.mortero : q < 0.3 ? C.piedraAS : q > 0.75 ? C.piedraAL : C.piedraA; if (fy === 0 && fx < 3 && c !== C.mortero) c = C.piedraAL; if (x > 250) c = h_mez(c, hex('#5a4a6a'), 0.35); B[y * 320 + x] = c; }
  R.poligono([[208, 77], [214, 68], [260, 68], [266, 77]], C.tejaS);
  for (let y = 69; y <= 76; y++) for (let x = 210; x <= 264; x++) { const ok = x >= 214 - (y - 68) * 0.7 && x <= 260 + (y - 68) * 0.7; if (!ok) continue; B[y * 320 + x] = (y - 69) % 3 === 2 ? C.tejaS : (x % 4 === 0 ? C.tejaS : x < 240 ? C.tejaL : C.teja); }
  rect(248, 60, 253, 69, hex('#6a5a5a')); rect(249, 61, 251, 69, C.piedraAL); rect(247, 59, 254, 60, hex('#5a4a4a'));
  rect(226, 83, 233, 94, C.maderaD); rect(227, 84, 232, 94, C.maderaS); rect(229, 84, 229, 94, C.maderaD); pset(231, 89, C.laton);
  for (const wx of [216, 240]) { rect(wx, 80, wx + 5, 85, C.maderaD); rect(wx + 1, 81, wx + 4, 84, C.ventana); pset(wx + 2, 81, C.maderaD); pset(wx + 2, 82, C.maderaD); pset(wx + 2, 83, C.maderaD); pset(wx + 2, 84, C.maderaD); }
  for (let k = 0; k < 3; k++) { const x = 202 + k * 2, y = 94 - k * 3; rect(x, y - 2, x + 6, y, C.mimbreS); rect(x + 1, y - 2, x + 5, y - 1, C.mimbre); }
  for (const [x, y, r] of [[200, 86, 5], [272, 84, 6], [190, 90, 3]]) { linea(x, y + r, x, y + r + 4, hex('#3a2a2a')); disco(x, y, r, hex('#4a3a4a')); disco(x - 1, y - 1, r * 0.7, hex('#6a5a5a')); pset(x - 2, y - 2, hex('#d89a9a')); }
  h_mascara(B, F, foto, 86);
}

// las flores del campo: hilera r, profundidad j; dibuja las que caen entre las filas y0 e y1
function h_flores(R, t, cosecha, y0, y1) {
  const C = h_C, { pset, linea } = R;
  for (let j = 0; j < 62; j++) { const zf = 1 / (1 + j * 0.2), y = Math.round(h_AVP[1] + 100 * zf); if (zf < 0.07) break; if (y < y0 || y > y1) continue;
    for (let r = -75; r <= 85; r++) { for (let m = 0; m < (zf > 0.5 ? 2 : 1); m++) {
      const X = (r + 0.5) * 30 + (h(r, j * 2 + m, 1004) - 0.5) * 14, x0 = h_AVP[0] + (X - h_AVP[0]) * zf; if (x0 < -6 || x0 > 326) continue;
      if (h(r, j * 2 + m, 1005) < cosecha * 1.05) continue;
      const x = Math.round(x0 + Math.sin(t * 1.6 + x0 * 0.08 + j) * zf * 0.9), yy = y + m * Math.round(zf * 3);
      if (zf > 0.72) {   // de cerca: la copa morada con sus venas y los tres hilillos rojos
        linea(x, yy, x, yy - 2, C.tallo); for (const [dx, dy, c] of [[-2, -3, C.flor], [-1, -3, C.florL], [0, -3, C.flor], [1, -3, C.florL], [2, -3, C.florS], [-2, -4, C.florL], [2, -4, C.flor], [-1, -5, C.florL], [1, -5, C.flor], [-1, -4, C.florS], [0, -4, C.florS], [1, -4, C.florS], [-1, -2, C.florS], [0, -2, C.flor], [1, -2, C.florS]]) pset(x + dx, yy + dy, c);
        linea(x, yy - 4, x - 2, yy - 8, C.hilo); linea(x, yy - 4, x, yy - 9, C.hilo); linea(x, yy - 4, x + 2, yy - 8, C.hilo); pset(x - 2, yy - 8, C.hiloL); pset(x, yy - 9, C.hiloL); pset(x + 2, yy - 8, C.hiloL); pset(x + 1, yy - 5, C.polen);
      } else if (zf > 0.42) { for (const [dx, dy, c] of [[-1, -1, C.florS], [0, -1, C.flor], [1, -1, C.florS], [-1, -2, C.flor], [0, -2, C.florL], [1, -2, C.flor], [-1, -3, C.florL], [1, -3, C.florL]]) pset(x + dx, yy + dy, c); pset(x, yy - 3, C.hilo); pset(x, yy - 4, C.hilo); pset(x - 1, yy - 4, C.hilo); pset(x + 1, yy - 4, C.hiloL); }
      else if (zf > 0.2) { pset(x, yy - 1, C.flor); pset(x + 1, yy - 1, C.florS); pset(x, yy - 2, C.florL); if ((r + j) % 2 === 0) pset(x, yy - 3, C.hilo); }
      else if (zf > 0.11) { pset(x, yy - 1, (r + j) % 3 ? C.flor : C.florL); if ((r + j) % 4 === 0) pset(x + 1, yy - 1, C.hilo); }
      else if ((r + j) % 2 === 0) pset(x, yy - 1, h_mez(C.flor, hex('#d8a0a0'), 0.4));
    } }
  }
}

function h_azafran(R, t, o, cam) {
  const C = h_C, cos = h_lim(o.cosecha ?? 0);
  if (cam === 'mesa') return h_cocina(R, t, o);
  const F = h_capa(R, 'azafran', (B, F) => h_azafranFijo(R, B, F)); R.copiar(F.b);
  h_nubes(R, t, F.mask, [[20, 22, 34, 1.0], [200, 14, 44, 0.5], [120, 46, 20, 1.7], [300, 34, 26, 1.3]], h_NUBE.alba);
  h_pajaros(R, t, F.mask, 34, 6, 10, hex('#3a2a3a'), 1);
  // las aspas del molino, el humo de la chimenea y la ventana que parpadea (dentro hay alguien)
  for (let a = 0; a < 4; a++) { const an = t * 0.9 + a * 1.571; for (let r = 1; r <= 11; r++) { const x = Math.round(112 + Math.cos(an) * r), y = Math.round(66 + Math.sin(an) * r); R.pset(x, y, hex('#3e2e3e')); if (r > 3) R.pset(Math.round(112 + Math.cos(an + 0.12) * r), Math.round(66 + Math.sin(an + 0.12) * r), r % 2 ? hex('#e8d8d0') : hex('#b8a0a8')); } }
  R.disco(112, 66, 1, hex('#3e2e3e'));
  for (let k = 0; k < 5; k++) { const u = (t * 0.3 + k / 5) % 1, x = Math.round(251 + Math.sin(u * 5 + k) * 2 + u * 12), y = Math.round(58 - u * 30); if (!(x > 276 && y < 46)) R.disco(x, y, u < 0.3 ? 1 : 2, u > 0.6 ? hex('#d8b8c0') : hex('#b898a8')); }
  if (Math.sin(t * 7) + Math.sin(t * 3.1) > 1.2) { R.rect(241, 81, 244, 84, hex('#ffd890')); }
  h_bruma(R, t, 82, 100, hex('#f0c8c0'), 0.3, 3);
  // las flores del fondo hasta los pies (las de delante, en pausasDelante)
  h_flores(R, t, cos, 0, 150);
  // las recolectoras pequeñitas, agachadas en las hileras, a contraluz
  const ropa = [[C.persona, hex('#3a2a4a'), C.pielPS, null, hex('#8a3a4a')], [hex('#5a4a6a'), hex('#3a2a4a'), C.pielPS, null, hex('#c8a060')], [hex('#6a3a4a'), hex('#3a2a4a'), C.pielPS, null, hex('#3a3a6a')]];
  h_figura(R, 96 + Math.sin(t * 0.1) * 2, 102, t, 'agacha', ropa[0], 1, 0); h_figura(R, 138, 108, t, 'agacha', ropa[1], -1, 1); h_figura(R, 196, 104, t, 'agacha', ropa[2], 1, 2); h_figura(R, 230, 114, t, 'agacha', ropa[0], -1, 3);
  return { encuadre: 'azafran', camara: 'general', suelo: 150, libre: [40, 260], sol: [64, 74], casa: [212, 68, 262, 94], molino: [112, 66], fuga: h_AVP.slice() };
}

// una cesta de mimbre llena de flores (x centro, y base)
function h_cesta(R, x, y, w, alto) {
  const C = h_C;
  for (let j = 0; j < alto; j++) for (let i = -w; i <= w; i++) { const ww = w - Math.round((j / alto) * 1.5); if (Math.abs(i) > ww) continue; R.pset(x + i, y - j, Math.abs(i) === ww ? C.mimbreS : ((i + (j >> 1) * 2) % 4 < 2) ? C.mimbre : (j % 2 ? C.mimbreL : C.mimbreS)); }
  for (let i = -w; i <= w; i++) { R.pset(x + i, y - alto, C.mimbreS); R.pset(x + i, y - alto - 1, C.mimbreL); }
  for (let k = 0; k < w * 2; k++) { const fx = x - w + 1 + Math.round(h(k, x, 1006) * (w * 2 - 2)), fy = y - alto - 2 - Math.round(h(k, 2, 1006) * 3); R.pset(fx, fy, C.flor); R.pset(fx + 1, fy, C.florL); R.pset(fx, fy - 1, k % 2 ? C.hilo : C.florS); }
  for (let i = -w + 2; i <= w - 2; i++) R.pset(x + i, Math.round(y - alto - 5 - Math.sqrt(Math.max(0, 1 - (i / (w - 1)) ** 2)) * 6), C.mimbreS);
}

function h_azafranDelante(R, t, o, cam) {
  if (cam === 'mesa') return h_mesaDelante(R, t, o);
  h_flores(R, t, h_lim(o.cosecha ?? 0), 151, 190);
  h_cesta(R, 22, 178, 11, 9); h_cesta(R, 300, 176, 10, 8);
}

// la cocina de piedra de la casa (detrás de la mesa)
function h_cocinaFijo(R, B, F) {
  const { rect, pset, disco, linea } = R, C = h_C;
  // la pared de mampostería, con la luz de la ventana a la izquierda y penumbra a la derecha
  for (let y = 0; y < 180; y++) { const fila = (y / 8) | 0, hy = y % 8; for (let x = 0; x < 320; x++) { const off = h(fila, 0, 1007) * 12, cx2 = ((x + off) / 13) | 0, fx = (x + off) % 13, q = h(cx2, fila, 1009);
      let c = hy === 7 || fx >= 12 ? C.mortero : q < 0.25 ? C.piedraAS : q > 0.7 ? C.piedraAL : C.piedraA; if (c !== C.mortero && (hy === 0 || fx === 0)) c = C.piedraAL; if (c !== C.mortero && (hy === 6 || fx === 11)) c = C.piedraAS; if (h(x, y, 1010) < 0.06) c = C.piedraAS;
      const luz = Math.max(0, 1 - Math.hypot(x - 70, y - 70) / 160), som = Math.min(1, Math.max(0, (x - 150) / 200)) * 0.45 + (y < 20 ? 0.1 : 0); c = h_mez(c, hex('#3a2a2e'), som); if (luz > 0.3) c = h_mez(c, hex('#ffe0b0'), (luz - 0.3) * 0.4); B[y * 320 + x] = c; } }
  // la ventana honda con el campo al amanecer (las nubes se pintan en cada fotograma)
  rect(18, 14, 98, 90, hex('#d8c8b0')); rect(20, 16, 96, 88, hex('#c0ae94'));
  h_degradado(B, 20, 62, ['#5a5a9a', '#a87aa4', '#ec9a88', '#fad0a0'].map(hex), 24, 92);
  disco(42, 60, 5, hex('#fff2c8')); for (let x = 24; x <= 92; x++) { const m = 56 + Math.sin(x * 0.08) * 3; for (let y = Math.round(m); y <= 62; y++) B[y * 320 + x] = hex('#7a5a8a'); }
  for (let y = 63; y <= 84; y++) for (let x = 24; x <= 92; x++) { const zf = (y - 60) / 30, X = 58 + (x - 58) / zf, u = (X + 300) / 10, fr = u - Math.floor(u); B[y * 320 + x] = fr < 0.3 ? C.surco : fr < 0.5 ? (y > 70 && (x + y) % 3 === 0 ? C.flor : C.cama) : (y > 66 && (x * 7 + y) % 5 === 0 ? C.florL : C.camaS); }
  F.foto = B.slice();
  rect(57, 18, 59, 86, C.maderaS); rect(22, 50, 94, 52, C.maderaS); rect(20, 16, 96, 18, C.madera); rect(20, 84, 96, 86, C.madera); rect(20, 16, 22, 86, C.madera); rect(94, 16, 96, 86, C.madera); rect(58, 18, 58, 86, C.maderaL);
  for (const [x0, x1] of [[6, 18], [98, 110]]) { rect(x0, 16, x1, 88, C.maderaD); for (let y = 18; y < 88; y += 3) rect(x0 + 1, y, x1 - 1, y, C.madera); rect(x0 + 1, 16, x0 + 1, 88, C.maderaL); }
  rect(14, 88, 102, 92, C.piedraAL); rect(14, 92, 102, 93, C.piedraAS);
  rect(80, 80, 90, 88, C.tejaS); rect(81, 81, 89, 87, C.teja); for (const [dx, dy] of [[-3, -4], [0, -6], [3, -4], [1, -3], [-2, -2]]) { disco(85 + dx, 80 + dy, 2, C.arb); } for (const [dx, dy] of [[-3, -6], [1, -8], [3, -5]]) pset(85 + dx, 80 + dy, hex('#e83a3a'));
  // la ristra de pimientos secos colgada de un clavo
  pset(122, 8, C.neg); linea(122, 8, 122, 52, hex('#c8b070'));
  for (let j = 0; j < 14; j++) { const y = 12 + j * 3, s = j % 2 ? 1 : -1; for (const dd of [0, 1]) { R.linea(122, y + dd, 122 + s * 4, y + 3 + dd, dd ? C.pimiento : C.pimientoL); } pset(122 + s * 4, y + 4, C.pimiento); }
  // la lámpara de cocina con su pantalla de chapa
  linea(178, 0, 178, 24, C.neg); R.poligono([[170, 31], [174, 24], [182, 24], [186, 31]], hex('#3a5a4a')); rect(170, 31, 186, 31, hex('#2a3a32')); rect(175, 25, 180, 25, hex('#6a8a7a'));
  // la balda con tarros de azafrán, latas y un almirez de latón
  rect(190, 60, 272, 62, C.maderaD); rect(190, 60, 272, 60, C.maderaL); for (const bx of [196, 264]) { rect(bx, 63, bx + 2, 68, C.maderaD); }
  for (const [x, w, al, c] of [[194, 7, 12, 'tarro'], [204, 7, 10, 'tarro'], [214, 9, 13, 'lata'], [226, 9, 11, 'lata2'], [240, 10, 8, 'almirez'], [254, 7, 14, 'tarro']]) {
    if (c === 'almirez') { R.poligono([[x, 59], [x + 1, 52], [x + w, 52], [x + w + 1, 59]], C.latonS); rect(x + 1, 52, x + w, 53, C.latonL); rect(x + 2, 54, x + 3, 58, C.laton); linea(x + 7, 51, x + 11, 44, C.latonS); continue; }
    rect(x, 60 - al, x + w, 59, C.neg);
    if (c === 'tarro') { rect(x + 1, 61 - al, x + w - 1, 59, hex('#c8d8d8')); rect(x + 1, 61 - al + 4, x + w - 1, 59, hex('#d84a2a')); rect(x + 1, 61 - al + 4, x + 1, 59, hex('#f07a4a')); rect(x, 60 - al, x + w, 61 - al, C.latonS); pset(x + 2, 62 - al, 0xffffffff); }
    else { rect(x + 1, 61 - al, x + w - 1, 59, c === 'lata' ? hex('#c83a2a') : hex('#e8c040')); rect(x + 1, 61 - al + 3, x + w - 1, 61 - al + 5, c === 'lata' ? hex('#e8c040') : hex('#2a5a8a')); rect(x + 1, 61 - al, x + 1, 59, hex('#f8e0a0')); }
  }
  // el reloj de pared, el trapo colgado y el banco de detrás
  disco(146, 30, 8, C.maderaD); disco(146, 30, 7, hex('#f4ecd8')); for (let a = 0; a < 12; a++) pset(Math.round(146 + Math.cos(a * 0.5236) * 6), Math.round(30 + Math.sin(a * 0.5236) * 6), C.maderaS);
  pset(298, 50, C.neg); linea(298, 50, 298, 54, C.neg); rect(296, 54, 300, 66, C.cobreS); rect(297, 55, 299, 66, C.cobre); rect(297, 55, 297, 66, hex('#e8a870')); disco(298, 74, 9, C.cobreS); disco(298, 74, 8, C.cobre); disco(295, 71, 3, hex('#e8a870')); pset(294, 70, 0xffffffff);
  rect(0, 100, 319, 113, hex('#4a3426')); rect(0, 100, 319, 101, hex('#6a4a34'));
  h_mascara(B, F, F.foto, 62);
  for (let i = 0; i < 57600; i++) { const x = i % 320, y = (i / 320) | 0; if (x < 24 || x > 92 || y < 20) F.mask[i] = 0; }
}

// la mesa de la cocina y todo lo que hay encima (va delante de quien está detrás): fijo, en su capa
function h_mesaFija(R, D) {
  const { rect, pset, disco, linea } = R, C = h_C;
  // el tablero en perspectiva: tablas con sus juntas, vetas y nudos; el canto de delante y el faldón
  const juntas = [114, 121, 129, 138, 148, 160];
  for (let y = 114; y < 180; y++) { const tb = juntas.findIndex((v) => y < v), en = y >= 160;
    for (let x = 0; x < 320; x++) { let c;
      if (en) { c = y < 163 ? (y === 160 ? C.maderaL : C.madera) : y === 163 ? C.maderaD : ((x % 64) < 2 ? C.maderaD : h(x >> 2, y, 1011) < 0.2 ? C.maderaS : hex('#8a6038')); if (y > 166 && y < 176 && x % 64 > 28 && x % 64 < 36) c = y === 167 || y === 175 ? C.maderaD : C.maderaS; }
      else { const g = Math.sin(x * 0.05 + tb * 3 + Math.sin(x * 0.013 + tb) * 3) * Math.sin(y * 1.7 + tb); c = juntas.includes(y) ? C.maderaD : g > 0.6 ? C.maderaS : g < -0.7 ? C.maderaL : C.madera; if (y === 114) c = C.maderaD; else if (y === 115) c = C.maderaL;
        const nx = 40 + tb * 53, ny = (juntas[tb - 1] ?? 114) + 3; if (tb > 0 && Math.hypot((x - nx) * 0.4, y - ny) < 1.6) c = C.maderaD; }
      const luz = (x - 20) - (y - 114) * 0.9; if (!en && luz > 0 && luz < 70 && h_um(x, y) < 0.5) c = h_mez(c, hex('#ffe0b0'), 0.25);   // el rayo de la ventana sobre la mesa
      D[y * 320 + x] = c; } }
  // la cesta con flores recién cogidas y el montón de flores enteras
  h_cesta(R, 36, 146, 20, 18);
  for (let k = 0; k < 140; k++) { const a = h(k, 1, 1012) * Math.PI, r = Math.sqrt(h(k, 2, 1012)), x = Math.round(98 + Math.cos(a) * r * 26), y = Math.round(144 - Math.sin(a) * r * 14);
    pset(x, y, C.florS); pset(x + 1, y, C.flor); pset(x, y - 1, C.florL); pset(x - 1, y, C.flor); if (k % 2 === 0) { pset(x, y - 2, C.hilo); pset(x + 1, y - 3, C.hilo); pset(x - 1, y - 3, C.hiloL); } if (k % 5 === 0) pset(x + 1, y - 1, C.polen); }
  for (let x = 72; x <= 124; x++) pset(x, 145, h_mez(C.maderaS, C.neg, 0.3));
  // los pétalos ya separados, en un montón suelto
  for (let k = 0; k < 120; k++) { const a = h(k, 1, 1013) * Math.PI, r = Math.sqrt(h(k, 2, 1013)), x = Math.round(214 + Math.cos(a) * r * 20), y = Math.round(150 - Math.sin(a) * r * 9); pset(x, y, k % 3 ? C.flor : C.florL); pset(x + 1, y, C.florS); }
  for (let k = 0; k < 10; k++) { const x = 190 + Math.round(h(k, 3, 1013) * 50), y = 152 + Math.round(h(k, 4, 1013) * 6); pset(x, y, C.flor); pset(x + 1, y + 1, C.florL); }
  // el platito blanco con los hilillos rojos y un tarro de cristal con tapa
  for (let j = -6; j <= 6; j++) for (let i = -17; i <= 17; i++) { const d = (i / 17) ** 2 + (j / 6) ** 2; if (d > 1) continue; pset(155 + i, 148 + j, d > 0.75 ? hex('#c8c0b4') : d > 0.6 ? hex('#f4f0e8') : hex('#e8e2d8')); }
  for (let k = 0; k < 40; k++) { const x = 147 + Math.round(h(k, 1, 1014) * 16), y = 146 + Math.round(h(k, 2, 1014) * 4); linea(x, y, x + 2, y - 1 + (k % 2), k % 3 ? C.hilo : C.hiloL); }
  rect(178, 120, 192, 138, C.neg); rect(179, 122, 191, 138, hex('#c8dce0')); rect(179, 128, 191, 138, C.hilo); for (let y = 128; y < 138; y += 2) for (let x = 180; x < 191; x += 3) pset(x + (y % 4 ? 1 : 0), y, C.hiloL); rect(180, 122, 180, 137, 0xffffffff); rect(177, 118, 193, 121, C.latonS); rect(178, 118, 192, 118, C.latonL);
  // unos hilillos sueltos por la mesa
  for (let k = 0; k < 14; k++) { const x = 128 + Math.round(h(k, 5, 1014) * 60), y = 132 + Math.round(h(k, 6, 1014) * 24); linea(x, y, x + 2, y + (k % 2 ? 1 : -1), C.hilo); }
  // el canto de delante: dos cajones con su tirador de latón, las molduras y un trapo de cuadros colgado
  for (const [x0, x1] of [[34, 122], [196, 284]]) { rect(x0, 165, x1, 177, C.maderaD); rect(x0 + 1, 166, x1 - 1, 176, hex('#8a6038')); rect(x0 + 1, 166, x1 - 1, 166, C.maderaL); rect(x0 + 1, 176, x1 - 1, 176, C.maderaS);
    for (let x = x0 + 4; x < x1 - 3; x += 9) pset(x, 171, C.maderaS); const mx = (x0 + x1) >> 1; rect(mx - 4, 169, mx + 4, 172, C.latonS); rect(mx - 3, 169, mx + 3, 170, C.laton); pset(mx - 2, 169, C.latonL); }
  for (let y = 161; y < 180; y++) for (let x = 140; x < 158; x++) { const sw = Math.round(Math.sin(y * 0.4) * 1); const xx = x + sw; if (y > 162 && (x === 140 || x === 157)) continue; pset(xx, y, ((x - 140) >> 2) % 2 === ((y - 161) >> 2) % 2 ? hex('#c84a3a') : hex('#f0e6d8')); }
  // el segundo cesto de flores, delante a la derecha, con flores que se han caído al tablero
  h_cesta(R, 304, 159, 12, 10);
  for (let k = 0; k < 7; k++) { const x = 270 + Math.round(h(k, 1, 1017) * 24), y = 153 + Math.round(h(k, 2, 1017) * 5); pset(x, y, C.flor); pset(x + 1, y, C.florL); pset(x, y - 1, C.hilo); pset(x - 1, y, C.florS); }
  // el frasco de cristal con los hilillos ya secos: tapón de corcho y una etiqueta sin letras (una flor y dos rayas)
  for (let y = 130; y <= 148; y++) for (let x = 226; x <= 238; x++) { const e = y < 133 ? 3 : 0; if (x < 226 + e || x > 238 - e) continue; const borde = x === 226 + e || x === 238 - e || y === 148;
    pset(x, y, borde ? hex('#7a8a90') : y > 137 ? ((x + y) % 3 ? C.hilo : C.hiloL) : (x === 228 ? 0xffffffff : hex('#c8dce0'))); }
  rect(229, 126, 235, 129, hex('#b88a5a')); rect(229, 126, 235, 126, hex('#d8aa78')); rect(228, 141, 236, 146, hex('#f4ecd8')); rect(228, 141, 236, 141, hex('#c8bca4')); pset(230, 143, C.flor); pset(231, 143, C.florL); pset(230, 142, C.hilo); rect(233, 143, 235, 143, C.maderaS); rect(233, 145, 235, 145, C.maderaS);
  // la etiqueta del tarro grande (sin letras) y la hoja donde se apuntan las flores con palotes (solo símbolos)
  rect(180, 128, 190, 134, hex('#f4ecd8')); rect(180, 128, 190, 128, hex('#c8bca4')); pset(182, 131, C.flor); pset(183, 130, C.hilo); rect(185, 130, 189, 130, C.maderaS); rect(185, 132, 188, 132, C.maderaS);
  rect(102, 149, 126, 158, hex('#c8bca4')); rect(102, 148, 125, 157, hex('#f4ecd8')); for (let g = 0; g < 4; g++) { const gx = 104 + g * 6; for (let i = 0; i < 4; i++) linea(gx + i, 150, gx + i, 155, hex('#4a3a5a')); linea(gx - 1, 155, gx + 4, 150, C.hilo); }
  linea(118, 158, 130, 152, hex('#3a2a1a')); pset(130, 151, C.latonL);
  // las pinzas de latón con las que se separan los hilillos
  linea(166, 155, 182, 157, C.latonS); linea(166, 156, 182, 158, C.laton); linea(166, 157, 181, 159, C.latonL); pset(165, 156, C.latonS);
  // la base de la balanza (el brazo, los platillos y la pesa se pintan en cada fotograma)
  rect(250, 140, 292, 146, C.maderaD); rect(251, 140, 291, 144, hex('#3a2418')); rect(251, 140, 291, 140, C.maderaS); for (const x of [252, 288]) rect(x, 146, x + 2, 147, C.maderaD); rect(262, 136, 279, 140, C.latonS); rect(263, 136, 278, 137, C.laton); rect(263, 136, 278, 136, C.latonL);
}
function h_cocina(R, t, o) {
  const C = h_C, F = h_capa(R, 'cocina', (B, F) => h_cocinaFijo(R, B, F)); R.copiar(F.b);
  // por la ventana: las nubes del alba y unos pájaros (recortados al hueco)
  h_nubes(R, t, F.mask, [[30, 30, 16, 0.8], [80, 40, 12, 1.4]], h_NUBE.alba); h_pajaros(R, t, F.mask, 38, 3, 7, hex('#3a2a3a'), 2);
  // el gato dormido en el alféizar, que mueve la cola, y la luz de la lámpara que tiembla un poco
  { const x = 30, y = 87, cg = hex('#c8823a'), cS = hex('#8a5426'); R.rect(x, y - 4, x + 12, y, cg); R.rect(x, y - 1, x + 12, y, cS); R.rect(x + 9, y - 6, x + 14, y - 2, cg); R.pset(x + 10, y - 7, cg); R.pset(x + 13, y - 7, cg); R.pset(x + 12, y - 4, C.neg); R.pset(x + 11, y - 4, C.neg);
    for (let i = 0; i < 4; i += 1) for (let i2 = 1; i2 < 3; i2++) R.pset(x + 2 + i * 3, y - 3 + i2 - 1 - (i % 2), cS); const c = Math.round(Math.sin(t * 2.2) * 2); R.linea(x, y - 2, x - 4, y - 3 + c, cg); R.pset(x - 5, y - 3 + c, cS); }
  { const f = 0.85 + Math.sin(t * 13) * 0.05 + Math.sin(t * 5.3) * 0.05; h_halo(R, 178, 34, 26, hex('#ffd890'), 0.35 * f); R.rect(174, 31, 182, 33, hex('#fff4c8')); R.pset(178, 34, 0xffffffff); }
  // las motas en el rayo de la ventana
  for (let k = 0; k < 14; k++) { const x = Math.round(30 + ((k * 31 + t * (3 + k % 3)) % 110)), y = Math.round(60 + ((k * 19 + t * 2) % 50) + Math.sin(t + k) * 2); if (Math.sin(t * 2 + k) > -0.2) R.pset(x, y, hex('#fff0c8')); }
  // la manecilla del reloj
  { const an = t * 0.4 - 1.57; R.linea(146, 30, Math.round(146 + Math.cos(an) * 5), Math.round(30 + Math.sin(an) * 5), C.neg); R.linea(146, 30, 146, 26, C.neg); }
  return { encuadre: 'azafran', camara: 'mesa', suelo: 120, libre: [120, 220], mesa: [0, 114, 320, 160], platito: [155, 148], monton: [98, 140], petalos: [214, 148], tarro: [185, 120], balanza: [238, 104, 304, 146], platilloHilos: h_platillos(h_lim(o.gramo ?? 0), t)[1], ventana: [24, 20, 92, 84] };
}

// dónde quedan los platillos de la balanza: [izquierdo (la pesa), derecho (los hilillos)], con la inclinación del brazo
function h_platillos(g, t) {
  const a = (1 - g) * 0.2 + Math.sin(t * 2.6) * 0.012, cx = 270, cy = 104;
  return [[Math.round(cx - Math.cos(a) * 24), Math.round(cy + Math.sin(a) * 24 + 18)], [Math.round(cx + Math.cos(a) * 24), Math.round(cy - Math.sin(a) * 24 + 18)], a];
}

function h_mesaDelante(R, t, o) {
  const C = h_C, D = h_capa(R, 'mesa', (B) => h_mesaFija(R, B)).b, g = h_lim(o.gramo ?? 0);
  h_pegar(R, D, 114);
  // la taza de café humeante junto al platito (el vapor sube y se mece)
  { const x = 130, y = 134; R.rect(x - 4, y - 6, x + 4, y, C.neg); R.rect(x - 3, y - 5, x + 3, y - 1, hex('#f0ece4')); R.rect(x - 3, y - 5, x + 3, y - 5, hex('#5a3a22')); R.pset(x - 2, y - 4, 0xffffffff); R.rect(x + 5, y - 4, x + 6, y - 2, C.neg); R.rect(x - 5, y, x + 5, y + 1, hex('#c8c0b4'));
    for (let k = 0; k < 6; k++) { const u = (t * 0.6 + k / 6) % 1, sx = Math.round(x + Math.sin(u * 7 + t + k) * 2 * u), sy = Math.round(y - 7 - u * 16); if (u < 0.85 && h_um(sx, sy) < 0.6 - u * 0.4) { R.pset(sx, sy, hex('#f4f0ea')); if (u < 0.5) R.pset(sx + 1, sy, hex('#e0dcd6')); } } }
  // la balanza: el brazo que se nivela, los hilos de los platillos, la pesa del «1» y el montoncito de hilillos
  const [pl, pr, a] = h_platillos(g, t), cx = 270, cy = 104, bx = Math.cos(a) * 24, by = Math.sin(a) * 24;
  R.linea(Math.round(cx - bx), Math.round(cy + by), Math.round(cx + bx), Math.round(cy - by), C.latonS); R.linea(Math.round(cx - bx), Math.round(cy + by) - 1, Math.round(cx + bx), Math.round(cy - by) - 1, C.latonL);
  R.rect(cx - 3, cy + 2, cx + 2, 136, C.latonS); R.rect(cx - 2, cy + 2, cx + 1, 135, C.laton); R.rect(cx - 2, cy + 2, cx - 2, 135, C.latonL); for (const y of [cy + 8, 128]) R.rect(cx - 4, y, cx + 3, y + 1, C.latonS);
  // la escala del fiel (un arco con rayitas) y el fiel, que cuelga del eje y marca la inclinación
  for (let k = -3; k <= 3; k++) { const an = Math.PI / 2 + k * 0.12, x = Math.round(cx + Math.cos(an) * 16), y = Math.round(cy + Math.sin(an) * 16); R.pset(x, y, k === 0 ? C.hilo : C.maderaD); }
  R.linea(cx, cy, Math.round(cx - Math.sin(a) * 14), Math.round(cy + Math.cos(a) * 14), C.neg);
  R.disco(cx, cy, 2, C.latonS); R.pset(cx, cy, C.latonL); R.rect(cx - 1, cy - 6, cx + 1, cy - 2, C.laton); R.pset(cx, cy - 7, C.latonL);
  for (const [px, py] of [pl, pr]) { const tx = px, ty = py - 18; R.linea(tx, ty, px - 8, py, C.latonS); R.linea(tx, ty, px + 8, py, C.latonS); R.linea(tx, ty, px, py, C.latonS);
    for (let i = -9; i <= 9; i++) { R.pset(px + i, py, C.latonL); if (Math.abs(i) < 8) R.pset(px + i, py + 1, C.laton); if (Math.abs(i) < 6) R.pset(px + i, py + 2, C.latonS); } }
  R.rect(pl[0] - 4, pl[1] - 7, pl[0] + 4, pl[1] - 1, C.latonS); R.rect(pl[0] - 3, pl[1] - 7, pl[0] + 3, pl[1] - 2, C.laton); R.rect(pl[0] - 3, pl[1] - 7, pl[0] + 3, pl[1] - 7, C.latonL); R.rect(pl[0] - 1, pl[1] - 9, pl[0] + 1, pl[1] - 8, C.latonS);
  h_cifras(R, '1', pl[0] - 1, pl[1] - 6, C.maderaD);
  const n = 3 + Math.round(g * 36); for (let k = 0; k < n; k++) { const x = pr[0] - 6 + Math.round(h(k, 1, 1015) * 12), y = pr[1] - 1 - Math.round(h(k, 2, 1015) * (1 + g * 3)); R.linea(x, y, x + 2, y - (k % 2), k % 3 ? C.hilo : C.hiloL); }
}
const h_ENC = {
  pinos: { fondo: h_pinos, delante: h_pinosDelante },
  estacion: { fondo: h_estacion, delante: h_estacionDelante },
  loess: { fondo: h_loess, delante: h_loessDelante },
  azafran: { fondo: h_azafran, delante: h_azafranDelante },
};

// una rejilla de calefacción en el zócalo: marco de bronce, barrotes y detrás el resplandor de los hornos que late (con
// su luz en la piedra de alrededor); w × al píxeles, k desfasa el latido
function e_rejilla(R, x, y, w, al, t, k) {
  const P = e_P, f = 0.6 + 0.4 * Math.sin(t * 1.7 + k * 2.3) * Math.sin(t * 0.63 + k);
  for (let dy = -5; dy <= al + 4; dy++) for (let dx = -6; dx <= w + 5; dx++) { const d = Math.hypot(Math.max(0, -dx, dx - w + 1) / 6, Math.max(0, -dy, dy - al + 1) / 5); if (d > 0 && d < 1 && (1 - d) * f * 0.7 > e_b4(x + dx, y + dy)) e_tinte(R, x + dx, y + dy, 0.18, P.horno); }
  R.rect(x - 1, y - 1, x + w, y + al, e_K);
  for (let j = 0; j < al; j++) for (let i = 0; i < w; i++) {
    const v = f * (0.55 + 0.45 * Math.sin(i * 0.7 + t * 3 + k)) * (1 - j / al * 0.4);
    R.pset(x + i, y + j, i % 3 === 0 ? (j === 0 ? P.bzL : P.bzS) : v > 0.72 ? P.hornoL : v > 0.42 ? P.horno : P.hornoS);
  }
  R.rect(x - 1, y - 1, x + w, y - 1, P.bz); R.pset(x - 1, y - 1, P.bzL);
}

// un panel de pared de NUESTRO Giedi: marco de bronce con remaches, cristal verde oscuro con una onda que corre, tres
// barras que suben y bajan y dos pilotos (ámbar y rojo) que parpadean; sin letras
function e_consola(R, x, y, w, al, t, k) {
  const { rect, pset } = R, P = e_P;
  rect(x - 2, y - 2, x + w + 1, y + al + 1, e_K); rect(x - 1, y - 1, x + w, y + al, P.bz); rect(x - 1, y - 1, x + w, y - 1, P.bzL); rect(x + w, y, x + w, y + al, P.bzS);
  for (const [rx, ry] of [[x - 1, y - 1], [x + w, y - 1], [x - 1, y + al], [x + w, y + al]]) pset(rx, ry, P.bzL);
  rect(x + 1, y + 1, x + w - 2, y + al - 2, P.pan);
  const hy = y + 2 + Math.round((al - 10) * 0.4);
  for (let i = 1; i < w - 2; i++) { const v = Math.sin(i * 0.9 - t * 4 + k) * Math.sin(i * 0.31 + t * 1.3 + k * 2), yy = hy + Math.round(v * 2.4); pset(x + i, yy, P.panL); if ((i + Math.floor(t * 8)) % 7 === 0) pset(x + i, yy - 1, P.lamp); }
  for (let i = 1; i < w - 2; i++) if ((i & 1) && ((y + 2) & 1)) pset(x + i, y + 2, P.n3);
  const by = y + al - 3;
  for (let b = 0; b < 3; b++) { const bx = x + 2 + b * 3, hb = 1 + Math.round(3.5 * (0.5 + 0.5 * Math.sin(t * (1.1 + b * 0.7) + k + b * 2))); if (bx + 1 > x + w - 3) break; rect(bx, by - hb, bx + 1, by, b === 2 ? P.panA : P.panL); }
  if (Math.sin(t * 3.1 + k) > 0) pset(x + w - 3, by - 4, P.panA); if (Math.sin(t * 1.7 + k * 2) > 0.5) pset(x + w - 3, by - 1, P.rojo);
  for (let j = y + 1; j < y + al - 1; j += 2) if (e_b4(x + 1, j) < 0.5) pset(x + 1, j, P.n3);   // el reflejo del cristal
  pset(x + 2, y + 1, P.acL); pset(x + 3, y + 1, P.acL); pset(x + 2, y + 2, P.acL);
}

// una tubería de acero que baja por la pared con anillos de bronce, un manómetro redondo con la aguja que tiembla, una
// llave de rueda y, de vez en cuando, un soplo de vapor por la junta
function e_tuberia(R, x, y0, y1, t, k) {
  const { pset, rect, disco, linea } = R, P = e_P;
  for (let y = y0; y <= y1; y++) for (let i = -2; i <= 2; i++) pset(x + i, y, i === -2 ? e_K : i === -1 ? P.acL : i === 2 ? P.n : i === 1 ? P.ac : (y % 9 === 0 ? P.acL : P.ac));
  for (let y = y0 + 6; y < y1; y += 18) { rect(x - 3, y, x + 3, y + 1, P.bz); pset(x - 3, y, P.bzL); pset(x + 3, y + 1, P.bzS); }
  const gy = Math.round((y0 + y1) / 2), gx = x + 6;
  linea(x + 2, gy, gx - 3, gy, P.ac); disco(gx, gy, 4, e_K); disco(gx, gy, 3, P.bz); disco(gx, gy, 2, P.cera); pset(gx - 2, gy - 1, P.lamp);
  const a = -0.6 + Math.sin(t * 2.3 + k) * 0.25 + (Math.sin(t * 13 + k) > 0.8 ? 0.15 : 0); pset(gx, gy, e_K); pset(gx + Math.round(Math.cos(a) * 2), gy + Math.round(Math.sin(a) * 2), P.rojo);
  const wy = gy + 16; disco(x, wy, 3, P.rojo); disco(x, wy, 1, P.ac); pset(x - 2, wy - 2, P.inlayL); pset(x, wy - 3, P.inlayL);
  const ph = (t * 0.35 + k * 0.37) % 1;
  if (ph < 0.45) { const u = ph / 0.45; for (let p = 0; p < 10; p++) { const r = 1 + u * 5 * (p / 10 + 0.4), xx = x + 3 + u * 10 * (p / 10 + 0.3) + Math.sin(p * 2 + t * 3) * 1.5, yy = y0 + 30 - u * 8 * (p / 10) - p * 0.5; for (let q = 0; q < 6; q++) e_tinte(R, xx + Math.cos(q + p) * r, yy + Math.sin(q * 1.3 + p) * r * 0.6, 0.4 * (1 - u), P.cera); } }
}

// el medallón de pórfido del suelo de la sala, en perspectiva: anillos de bronce y piedra roja con vetas, el triángulo de
// bronce aplastado en el centro y el brillo de los ventanales (centro cx, cy; semiejes rx, ry)
function e_medallon(R, cx, cy, rx, ry) {
  const { pset } = R, P = e_P;
  for (let y = cy - ry - 1; y <= cy + ry + 1; y++) for (let x = cx - rx - 1; x <= cx + rx + 1; x++) {
    const d = Math.hypot((x + 0.5 - cx) / rx, (y + 0.5 - cy) / ry); if (d > 1) continue;
    let c = d > 0.93 ? P.bzS : d > 0.86 ? (y < cy ? P.bzL : P.bz) : d > 0.8 ? P.inlay : d > 0.74 ? P.bz : d > 0.4 ? P.mT : d > 0.34 ? P.bz : P.inlay;
    if (c === P.mT || c === P.inlay) { const nv = e_vn(x / 6, y / 2, 51); if (Math.abs(nv - 0.5) < 0.04) c = P.mTL; else if (Math.abs(nv - 0.5) < 0.07 && ((x + y) & 1)) c = P.mTS; }
    if (d > 0.4 && d < 0.74 && Math.abs(((Math.atan2((y - cy) * rx / ry, x - cx) + 3.1416) / 6.2832 * 24) % 1 - 0.5) < 0.06) c = P.bzS;   // los radios
    if (y < cy - ry * 0.2 && Math.abs(x - cx + (y - cy) * 2) < 6 && e_b4(x, y) < 0.4) c = e_mezcla(c, P.solH, 0.35);
    pset(x, y, c);
  }
  const ty = cy - Math.round(ry * 0.3), tw = Math.round(rx * 0.28);
  for (let j = 0; j <= Math.round(ry * 0.55); j++) { const w = Math.round(tw * j / (ry * 0.55)); pset(cx - w, ty + j, P.bzL); pset(cx + w, ty + j, P.bz); }
  for (let i = -tw; i <= tw; i++) pset(cx + i, ty + Math.round(ry * 0.55), P.bzL); pset(cx, ty + Math.round(ry * 0.32), P.bzL);
}

// una gota de agua de estarcido (pictograma, sin letras) con la punta en (x, y); e = escala
function b_gota(R, x, y, c, e = 1) {
  const G = ['..#..', '..#..', '.###.', '.###.', '#####', '#####', '#####', '.###.'];
  for (let j = 0; j < G.length; j++) for (let i = 0; i < 5; i++) if (G[j][i] === '#') R.rect(x + (i - 2) * e, y + j * e, x + (i - 2) * e + e - 1, y + j * e + e - 1, c);
}

// dos flechas de «este lado arriba», de estarcido, desde (x, y)
function b_flechas(R, x, y, c) {
  for (const dx of [0, 7]) { R.pset(x + dx + 2, y, c); R.rect(x + dx + 1, y + 1, x + dx + 3, y + 1, c); R.rect(x + dx, y + 2, x + dx + 4, y + 2, c); R.rect(x + dx + 2, y + 3, x + dx + 2, y + 6, c); }
  R.rect(x, y + 8, x + 11, y + 8, c);
}
