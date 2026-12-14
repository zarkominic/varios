// Fontanería y decorados del episodio 54 (El galeón San José: el naufragio de 20.000 millones y la pelea por su oro),
// con el canon del 43 (relato hablado, ATOM EN ESCENA con atom-personaje.js y PAUSAS «fíjate» en el estudio del 43), al
// nivel de episodios/ESTANDAR.md: el detalle de siempre. Reutiliza, tal cual y con su cabecera, el estudio de las pausas
// del 43 (hm-comun.js: estudio, estudioDelante, c_lupa, c_relojArena) y añade los decorados de la tabla del guion:
//   B la carta náutica, el ancla visual (carta, con c_ficha y c_cofre); A Cádiz y Cartagena de 1706–1708 (cadiz,
//   cartagena) y Portobelo (portobelo, con c_balanza); C el mar de Barú (baru) y los barcos (c_galeon, c_navio, c_bote);
//   D el galeón por dentro (galeon, con c_maqueta y los objetos de los gags c_gag); E el fondo a 600 m (pecio, fondoMar,
//   c_canon); F los barcos de búsqueda (buque, con c_robot, c_pezLinterna y c_pecera); G los tribunales (tribunal, con
//   c_monton) y la mesa de las partes y la oficina de 1982 (partes, con c_banderita y c_libro); H Cartagena hoy
//   (cartagenaHoy, con c_moneda y c_taza); I las pausas (el estudio del 43).
// NADA MORBOSO (lo exige el guion): murieron casi seiscientas personas. El hundimiento se ve SIEMPRE DE LEJOS, como un
// resplandor naranja que baja y se apaga en la noche; nunca gente en el agua de cerca ni cuerpos; los del trinquete son
// siluetas pequeñas de lejos. El pecio se enseña como lo que es, UNA TUMBA, con respeto: sin restos humanos. Los cañonazos
// son fogonazos y humo de lejos, sin nadie herido. Sin letras (solo números y símbolos): las banderas son símbolos (la
// Cruz de Borgoña, la de Colombia, la enseña inglesa) y valen; escudos simplificados, sin leyendas.
// FALLO 9 (apoyo, profundidad y escala; desde el 53): todo lo que está en el suelo apoya en él con su sombra (pies,
// ruedas, patas, cascos de mula, la quilla en la arena); lo que está más cerca va más abajo y es más grande; nada flota
// sin querer ni se pisa con otra cosa en la misma línea de suelo. ESCALA: el San José es ENORME junto a los chibis (de
// cerca, el casco solo ya es cuatro o cinco chibis de alto); el robot torpedo, tres o cuatro chibis de largo; un bote de
// remos, lo justo para cuatro remeros sentados; una puerta, 1,3 chibis.
// Personajes: ELENCO_SJ (atomo/plato/kits/pixel-chibi.js) por su clave en ELENCO_CHIBI (o T.SJ).
// CADA ENCUADRE TRAE DOS CÁMARAS, 'general' y 'cerca' (algunos, una tercera que dice su cabecera), y LA 'cerca' ES OTRA
// COMPOSICIÓN DESDE EL PRINCIPIO, no un zoom de la general: otro punto de vista, otro primer plano y otros objetos (lo
// pendiente del 53: varios grupos rehicieron la cerca en la pasada de decorados). Lo que va delante de los personajes,
// en <x>Delante, que la escena llama DESPUÉS de los actores. La barra del año (x 20–170, y 0–14; las cifras bajan hasta
// y ≈ 20 bajo x 20–45) y la zona de Atom (x 278–318, y 4–44) quedan tranquilas: ni mástiles, ni cofas, ni torres, ni
// lámparas, ni rosas de los vientos, ni banderas ahí; si un mástil sube, que sea a la izquierda de x 270 o se corte antes.
// ESQUELETOS: cada función de abajo es todavía un relleno provisional con la geometría que devolverá (las escenas pueden
// escribirse contra ella); su cabecera es el ENCARGO del decorado de verdad (hacer-video-borrador, un grupo por bloque).
//
//   import * as T from '/atomo/plato/escenas/sj-comun.js';
//   const { E, R, M } = await T.preparar('sj-gancho');
//   T.rodar(E, R, [[0, (t) => T.pecio(R, t, { encuadre: 'corte' })]], { año: 2026 });
import { escena } from '/atomo/plato/escena.js';
import { crearRoma } from '/atomo/plato/kits/pixel-roma.js';
import * as CHIBI from '/atomo/plato/kits/pixel-chibi.js';
import { hex } from '/atomo/plato/kits/pixel-retro.js';
import { C as COV, rodar as rodarOv, primerT, cielo, arbol, bandada, viento, gato, mano, brazo, silla, visto, tinte, motas, fugaz, halcon } from '/atomo/plato/escenas/ov-comun.js';
import * as AT from '/atomo/plato/escenas/atom-personaje.js';

const { conChibi, ELENCO_CHIBI, tela } = CHIBI;
// el reparto por su nombre (ELENCO_CHIBI lo pisan las uniones posteriores: lo aprendido en el 43); por el espacio de
// nombres, para que este archivo cargue también mientras ELENCO_SJ no está escrito en pixel-chibi.js
export const SJ = CHIBI.ELENCO_SJ ?? {};
export { primerT, cielo, arbol, bandada, viento, gato, mano, brazo, silla, visto, tinte, motas, fugaz, halcon, tela, ELENCO_CHIBI, AT };
// I · el estudio de las pausas (del 43)
export { estudio, estudioDelante, c_relojArena, c_lupa } from '/atomo/plato/escenas/hm-comun.js';

const pal = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, hex(v)]));
export const C = {
  ...COV,
  ...pal({
    // Cádiz y Cartagena de 1706: la cal de las casas, la piedra ostionera de Cádiz (ocre con agujeros), la piedra coralina
    // de las murallas de Cartagena, la teja, el azulejo azul y blanco, el hierro de las rejas
    cal: '#f0ead8', calS: '#c8bfa6', ostionera: '#c8b48a', ostioneraS: '#8e7a56', coralina: '#d4c49a', coralinaS: '#9a8a64',
    teja: '#b0583a', tejaS: '#74361e', azulejo: '#2a5aa0', azulejoL: '#9ab8e0', hierro: '#3a3a42',
    // el barco: la madera oscura del casco, la brea, la lona de las velas, el cáñamo, la cinta ocre, la Cruz de Borgoña
    casco: '#6a4a2e', cascoS: '#3e2a1a', cascoL: '#9a7048', brea: '#2a221e', lona: '#e8dcc0', lonaS: '#b8a888',
    canamo: '#b89a68', cintaOcre: '#c8902e', borgona: '#c02a2a', ingles: '#c8a040', inglesS: '#8a6a24',
    // el mar: el Caribe somero, el mar abierto, lo hondo y el abismo a 600 m, el sedimento gris del fondo
    caribe: '#2aa0b8', caribeL: '#7ad8e0', caribeS: '#1a6a8a', mar: '#2a6a9a', marS: '#1a4a72', espuma: '#e8f4f8',
    hondo: '#12304a', abismo: '#060e1c', abismoL: '#0e2236', sedimento: '#5a6470', sedimentoS: '#3a424c', sedimentoL: '#7a8490',
    // el tesoro: el oro que brilla, el bronce y su pátina verde, la plata limpia y la negra, la porcelana azul y blanca
    oro: '#e0b440', oroS: '#a8822a', oroL: '#f8e08a', bronce: '#b8823a', bronceS: '#7a5424', patina: '#4a8a7a', patinaS: '#2e5a52',
    plata: '#c8ccd4', plataNegra: '#2e2e34', porcelana: '#f4f6fa', cobalto: '#2a4aa8',
    // el cielo: el atardecer de Barú, la noche, el fuego de lejos; la selva, el manglar y la arena del trópico
    atardecer: '#f08a3a', atardecerL: '#f8c870', noche: '#141a36', nocheL: '#2a3462', fuego: '#ff8a2a', fuegoL: '#ffd070',
    selva: '#2e6a3a', selvaS: '#1a4426', manglar: '#3a5a2a', arena: '#e8d49a', arenaS: '#b89e64',
    // hoy: el gris de la Armada, el acero y el azulejo del laboratorio, las pantallas; el nogal y el cuero de los tribunales
    armada: '#7a8490', armadaS: '#4a525c', acero: '#b8c0c8', aceroS: '#7a828c', azulejoLab: '#e8eef0', pantalla: '#1a2a3a', pantallaL: '#4ab8d8',
    nogal: '#5a3a24', nogalS: '#3a2414', nogalL: '#8a5e3a', cuero: '#5a2a22', tapete: '#2e5a3a',
    // la carta: el pergamino, la tinta y la tinta roja de la ruta; las banderas (Colombia, España)
    pergamino: '#e8d8b0', pergaminoS: '#c0a878', tinta: '#3a2a1e', tintaRoja: '#a8302a',
    colAmarillo: '#f4c81a', colAzul: '#1a3a8a', colRojo: '#c8202a', espRojo: '#c0202a', espAmarillo: '#f0c020',
  }),
};

export async function preparar(id) {
  const E = await escena(id, 'ep54');
  const R = conChibi(await crearRoma(document.getElementById('lienzo')));
  // la barra del año: la guerra por la corona y la flota (1700–1708), el barco a oscuras en el fondo (1708–1980), la
  // búsqueda con sonar (1980–2015) y el hallazgo y la pelea (2015 a hoy)
  Object.assign(R.ICONOS, {
    corona: ['#..#..#', '#.###.#', '#######', '#######', '.#####.', '.......', '.......'],
    ancla: ['...#...', '..###..', '...#...', '...#...', '#..#..#', '##.#.##', '.#####.'],
    sonar: ['#......', '.#..#..', '..#..#.', '#.##..#', '..#..#.', '.#..#..', '#......'],
  });
  R.tramosTiempo([[1700, 1708, R.PALA.ROJO, 'corona'], [1708, 1980, R.PALA.AZUL ?? R.PALA.ROJO, 'ancla'], [1980, 2015, R.PALA.TURQUESA ?? R.PALA.AZUL ?? R.PALA.ROJO, 'sonar'], [2015, 2027, R.PALA.ORO, 'balanza']]);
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
// un barco provisional (casco, tres palos y velas) a escala s: lo usan los esqueletos de c_galeon, c_navio y c_maqueta
function barcoProvisional(R, x, agua, s, dir, cCasco, cVela, alto = 1) {
  const L = 120 * s, hc = 22 * s, d = dir < 0 ? -1 : 1, X = (u) => x + u * d;
  R.poligono([[X(-L / 2), agua - hc * 1.4], [X(L / 2), agua - hc * 0.8], [X(L / 2 - 10 * s), agua + 4 * s], [X(-L / 2 + 8 * s), agua + 4 * s]], cCasco);
  const palos = [[-0.3, 80], [0.02, 100], [0.3, 88]].map(([u, a]) => [X(u * L), agua - hc - a * s * alto]);
  for (const [px, top] of palos) { R.linea(px, agua - hc, px, top, cCasco); R.poligono([[px - 12 * s, top + 8 * s], [px + 12 * s, top + 8 * s], [px + 14 * s, top + 40 * s * alto], [px - 14 * s, top + 40 * s * alto]], cVela); }
  R.linea(X(L / 2), agua - hc * 0.8, X(L / 2 + 26 * s), agua - hc * 1.6, cCasco);
  return { proa: [X(L / 2 + 26 * s), agua - hc * 1.6], popa: [X(-L / 2), agua - hc * 1.4], tope: palos[1], centro: [x, agua - hc], alcazar: [X(-L / 2 + 14 * s), agua - hc * 1.4], porta: [X(L / 4), agua - hc * 0.5], escoben: [X(L / 2 - 6 * s), agua - hc * 0.7] };
}

// ── B · La carta náutica (el ancla visual) ───────────────────────────────────────────────────────────────────────
// carta(R, t, o): LA CARTA NÁUTICA DEL ATLÁNTICO Y DEL CARIBE extendida sobre la mesa grande del estudio de Atom (la de
// las pausas: nogal con vetas, la lámpara de latón y su cono de luz cálida, tinteros, un compás de puntas, una regla de
// paralelas, un catalejo de latón, la lupa, pesas de plomo en las esquinas, una vela con su gota de cera). Es una carta
// NUESTRA de pergamino de principios del XVIII, SIN LETRAS: las costas con su sombreado de rayitas (la Península y
// Europa del oeste, el norte de África, las Antillas, el Caribe, la costa de Tierra Firme de Panamá a Venezuela y, por el
// istmo, la del Pacífico hasta el Perú, con los Andes en relieve de montañitas y el cerro de Potosí), rosas de los
// vientos con sus rumbos (líneas finas que cruzan el mar), una escala de leguas (barras y números), sondas (numeritos)
// junto a las costas, olas pintadas, un monstruo marino pequeño y un barquito decorativo en mitad del Atlántico,
// castillitos de tinta en las ciudades. La textura del pergamino (manchas, pliegues, bordes gastados y enrollados).
// LUGARES en coordenadas fijas, devueltos en r.lugares (en la cámara pedida): cadiz, madrid, paris, londres, holanda
// (Ámsterdam), habana, cartagena, portobelo, baru, pecio (el punto del naufragio, junto a Barú), bogota, lima, potosi.
// o.ruta 0–1: la LÍNEA DE LA RUTA DE LA FLOTA en tinta roja punteada que se va dibujando: Cádiz → Cartagena (1706) →
// Portobelo → hacia Cartagena, y se corta en Barú (con o.ruta 1, una crucecita negra en el pecio). o.rutaPrevista 0–1:
// lo que no se navegó, en tinta gris clara: Barú → La Habana → Cádiz. o.punto 0–1: un PUNTO DE LUZ que se enciende
// sobre el pecio y se queda encendido, latiendo (sj-robot, el anuncio). o.sello 0–1: un SELLO DE LACRE rojo con un
// escudo simplificado de Colombia (sin letras) cae sobre el pecio y se queda (sj-oro). o.aguas 0–1: la LÍNEA DE LAS
// AGUAS DE COLOMBIA, punteada, que se dibuja siguiendo la costa y rodea el pecio (sj-ley). o.luz 'lampara' (por
// omisión: la luz cálida de la lámpara en el centro, las esquinas en sombra) o 'dia'.
// Vida: la llama de la vela y el cono de la lámpara que tiemblan, polvo en el haz, la tinta fresca de la ruta que brilla.
// o.encuadre:
//   'carta' (por omisión): cámara 'general': LA CARTA ENTERA vista desde arriba, un poco inclinada: el pergamino ocupa
//     x 14–306, y 34–174 (el Caribe a la izquierda, Europa a la derecha, el Atlántico en medio para la ruta y las
//     fichas); arriba (y 0–34) el borde de la mesa y la pared oscura del estudio, tranquilos para la barra del año y la
//     zona de Atom (nada de Europa del norte, rosas ni pesas en x ≥ 270, y ≤ 46). CONVENCIÓN DEL ANCLA: Atom y los
//     chibis (la historiadora de sj-cuanto) pueden estar DE PIE SOBRE LA CARTA, a su escala, con su sombra en el papel:
//     cualquier y dentro del pergamino es suelo. La escena pone las fichas (c_ficha), los cofres (c_cofre) y el montón
//     (c_monton) en r.lugares. Cámara 'cerca': EL CARIBE AL DOBLE Y RASANTE (otra composición): la carta vista más baja,
//     con la lámpara a la izquierda (su luz en el papel), la costa de Tierra Firme grande de Portobelo (izquierda) a
//     Cartagena (derecha) con sus castillos de tinta, la bahía de Cartagena, Barú y las islas del Rosario, sondas y
//     rumbos, y en primer plano, abajo (cartaDelante), el canto de la mesa con el compás, la regla de paralelas y el
//     catalejo. Aquí van o.punto, o.sello y o.aguas con más detalle; las fichas, con c_ficha a o.escala 2; suelo y 150
//     para Atom de pie sobre el papel.
//   'corte': LA CARTA SE ABRE EN CORTE (sj-tribunal): o.abre 0–1: el pergamino se dobla hacia abajo por una línea y
//     debajo aparece el PERFIL DEL FONDO DEL MAR en corte, dibujado como una lámina antigua coloreada: la superficie
//     arriba (y ≈ 52) con olitas, el talud que baja de la costa, el PUNTO POCO HONDO de las coordenadas de 1982 (a unos
//     200 m) con una roca y la CESTA DE DRAGADO oxidada, y mucho más abajo y lejos el PUNTO HONDO (a más de 600 m) con
//     el galeón partido; a la izquierda una ESCALA de profundidad con números (0, 200, 400, 600); el azul que se apaga
//     con la profundidad, peces de tinta. Cámara 'general': el corte entero (la escena tiende la cinta métrica de Atom,
//     c_gag 'cinta', de r.poco a r.hondo). Cámara 'cerca': EL PUNTO POCO HONDO AL TAMAÑO DE UN CHIBI (otra composición,
//     ya no lámina: el fondo de roca a 200 m pintado de verdad, con la cesta de dragado de unos 40 × 30 px medio
//     enterrada, la marca de 200 en la escala del borde y, a lo lejos y abajo, la pendiente que se hunde hacia lo
//     oscuro); suelo y 150 para Atom con la cinta.
// cartaDelante(R, t, o): en 'carta' general, la esquina de la mesa con una pesa de plomo y el compás abajo a la
// izquierda; en cerca, el canto de la mesa con la regla de paralelas y el catalejo; en 'corte', el borde doblado del
// pergamino. LLAMA A cartaDelante DESPUÉS DE LOS ACTORES.
// Devuelve { encuadre, camara, suelo, libre, papel [x0, y0, x1, y1], lugares: { cadiz: [x, y], … }, poco [x, y] y hondo
// [x, y] (en 'corte'), superficie (y del agua en 'corte') }.
// Modelos: mapa() de ak-comun.js y mar() 'bancos' cámara 'mapa' de rk-comun.js (cartas de época), mapaRuta() de am-comun.js.
const V_CARTA = {
  carta: { general: { col: ['#e8d8b0', '#5a3a24'], geo: { suelo: 170, libre: [20, 270], papel: [14, 34, 306, 174] } },
    cerca: { col: ['#e8d8b0', '#c0a878'], geo: { suelo: 150, libre: [40, 260], papel: [0, 20, 320, 168] } } },
  corte: { general: { col: ['#e8d8b0', '#1a4a72'], geo: { suelo: 170, libre: [20, 270], superficie: 52, poco: [92, 96], hondo: [228, 160] } },
    cerca: { col: ['#2a6a9a', '#12304a'], geo: { suelo: 150, libre: [40, 250], superficie: 0, poco: [180, 148] } } },
};
const LUGARES_CARTA = {
  general: { cadiz: [243, 78], madrid: [251, 72], paris: [268, 58], londres: [261, 54], holanda: [270, 52], habana: [24, 99],
    cartagena: [44, 119], portobelo: [32, 120], baru: [43, 121], pecio: [41, 122], bogota: [48, 128], lima: [40, 154], potosi: [72, 166] },
  cerca: { portobelo: [70, 112], cartagena: [204, 92], baru: [198, 106], pecio: [182, 116], rosario: [172, 110], bocachica: [196, 100] },
};
export function carta(R, t, o = {}) {
  const g = esqueleto(R, t, V_CARTA, o, 'carta');
  return { ...g, lugares: g.encuadre === 'carta' ? LUGARES_CARTA[g.camara === 'cerca' ? 'cerca' : 'general'] : {} };
}
export function cartaDelante(R, t, o = {}) {}

// c_ficha(R, x, y, t, o): una FICHA DE MADERA para la carta (un barquito torneado de unos 12 px de eslora sobre su peana
// redonda, con su canto, su brillo y su sombra en el papel): o.tipo 'galeon' (por omisión: panzuda, cargada de fardos en
// cubierta, con la bandera de la Cruz de Borgoña, aspa roja sobre blanco; la flota española), 'ingles' (esbelta, con dos
// filas de cañoncitos y la enseña roja con el cantón de la Unión), 'incendiario' (más pequeña, oscura, sin cañones, con
// una llamita pintada), 'holanda' (la de Holanda, con la bandera de tres franjas), 'corona' (una corona de madera
// dorada; o.reino 'espana' — roja y oro — o 'francia' — azul con lises —: las dos que se juntan sobre Madrid), 'cruz'
// (una crucecita negra: el lugar del naufragio). o.escala 1 | 2 (en la cámara cerca); o.cae 0–1 (se vuelca y rueda);
// o.brillo 0–1 (un destello encima); o.dir 1 | -1.
export function c_ficha(R, x, y, t, o = {}) {
  const s = o.escala ?? 1, c = { ingles: C.ingles, incendiario: C.brea, corona: C.oro, cruz: C.tinta, holanda: C.colAzul }[o.tipo] ?? C.borgona;
  R.disco(x, y, Math.round(4 * s), c);
}

// c_cofre(R, x, y, t, o): un COFRE de madera con flejes y esquinas de hierro, cerradura y asas, apoyado con su sombra
// (x = el centro, y = la base): o.tam 'chico' (unos 14 px: el del rey) | 'grande' (unos 26 px: el de los comerciantes);
// o.n 1–8: una PILA de cofres que crece (la plata que se amontona en Lima y Cartagena, sj-guerra), cada uno un poco
// distinto; o.abierto 0–1: la tapa se abre y asoman monedas de plata y oro con brillo; o.escala. Devuelve { x0, x1, tapa
// (la y de arriba de la pila) }.
export function c_cofre(R, x, y, t, o = {}) {
  const w = (o.tam === 'grande' ? 13 : 7) * (o.escala ?? 1), hh = w * 0.8, n = o.n ?? 1;
  for (let i = 0; i < n; i++) R.rect(x - w, y - hh * (i + 1), x + w, y - hh * i - 1, i % 2 ? C.cascoL : C.casco);
  return { x0: x - w, x1: x + w, tapa: y - hh * n };
}

// ── A · Cádiz y Cartagena (1706–1708) ─────────────────────────────────────────────────────────────────────────────
// cadiz(R, t, o): CÁDIZ entre 1706 y 1709. o.luz 'dia' (por omisión) o 'tarde'.
// o.encuadre:
//   'puerto' (por omisión): EL MUELLE DE CÁDIZ EL DÍA QUE ZARPA LA FLOTA (marzo de 1706): la muralla de piedra
//     ostionera (ocre, picada de agujeros) con sus garitas, las casas blancas de cal con azoteas, torres miradores y
//     cúpulas de iglesia, palmeras; el muelle de piedra con norays, fardos, toneles, cajas, cabos adujados, una grúa de
//     madera de rueda, gente pequeña de fondo que despide con pañuelos, un aguador, gaviotas; en la bahía, LA FLOTA: el
//     SAN JOSÉ al frente (c_galeon, grande, con su reflejo que tiembla en el agua) y detrás otros galeones y mercantes
//     más pequeños y más velados. o.zarpa 0–1: se despliegan las velas y la flota se va hacia la izquierda, mar afuera.
//     Cámara 'general': el muelle en primer término (suelo y 156, gente que despide en x 20–150), el San José en
//     x ≈ 150–270 con la flotación en y ≈ 128 y los topes de los palos a la izquierda de x 270 (no en la zona de Atom).
//     Cámara 'cerca': EL ALCÁZAR DEL SAN JOSÉ DESDE EL MUELLE (otra composición): la popa alta del galeón de cerca y
//     desde abajo, con sus galerías talladas y doradas, los tres faroles de popa, el escudo real tallado (sin letras),
//     la Cruz de Borgoña que ondea, y arriba la baranda del alcázar donde está SANTILLÁN (pies en y ≈ 96, x 140–220: la
//     baranda calada le tapa hasta la rodilla), marineros pequeños en la jarcia; abajo el agua con el reflejo de la popa,
//     una barca y el canto del muelle (cadizDelante).
//   'casa': UNA CASA DE CÁDIZ en 1708–1709, de tarde (sj-trinquete, la viuda de Xijón): la sala con las paredes de cal,
//     el zócalo de AZULEJOS azules y blancos, vigas de madera, el suelo de losas de barro, el balcón de reja abierto con
//     visillos que se mecen y, recortadas en su hueco, las azoteas blancas, una torre mirador y el mar; la MESA con su
//     paño, el candelero con la vela (la llama que tiembla), tintero y pluma, una silla de anea, un arcón, una jaula con
//     un canario que salta, un mantón en el respaldo. Cámara 'general' (suelo y 156; la mesa en x 120–200, tablero
//     y 132; la mujer de pie en x ≈ 100 o sentada en la silla en x ≈ 206). Cámara 'cerca': EL TABLERO DE LA MESA (otra
//     composición, el inserto sobre su mesa): EL RETRATO pequeño de un padre con su hijo en su marco ovalado de pie (dos
//     figuritas con casaca roja, sin cara detallada), la CARTA que se dobla en tres (o.carta 0–1), la barra de LACRE que
//     se derrite en la llama, el sello que cae y deja el lacre rojo (o.lacre 0–1), la pluma, una flor seca; sitio para
//     T.mano de la mujer (manga negra de luto) entrando desde abajo a la derecha.
// cadizDelante(R, t, o): en 'puerto' general, un noray con su cabo y dos toneles abajo a la izquierda (sin tapar a la
// gente que despide); en 'puerto' cerca, el canto de piedra del muelle abajo; en 'casa' general, el respaldo de una silla
// abajo a la derecha. LLAMA A cadizDelante DESPUÉS DE LOS ACTORES.
// Devuelve { suelo, libre, galeon [x, agua] (dónde va el San José), alcazar [x0, x1, y] (cerca), mesa [x0, x1, tablero],
// retrato [x, y], carta [x, y], mano [x, y] (casa cerca), balcon [x0, y0, x1, y1] }.
const V_CADIZ = {
  puerto: { general: { col: ['#9ad0f0', '#c8b48a'], geo: { suelo: 156, libre: [20, 150], galeon: [210, 128] } },
    cerca: { col: ['#6a4a2e', '#2a6a9a'], geo: { suelo: 96, libre: [140, 220], alcazar: [140, 220, 96] } } },
  casa: { general: { col: ['#f0ead8', '#2a5aa0'], geo: { suelo: 156, libre: [30, 250], mesa: [120, 200, 132], balcon: [214, 40, 270, 128] } },
    cerca: { col: ['#c8bfa6', '#6a4a2e'], geo: { suelo: 180, libre: [0, 0], retrato: [120, 100], carta: [180, 120], mano: [250, 150] } } },
};
export function cadiz(R, t, o = {}) { return esqueleto(R, t, V_CADIZ, o, 'puerto'); }
export function cadizDelante(R, t, o = {}) {}

// cartagena(R, t, o): CARTAGENA DE INDIAS en 1706–1708 (todo NUESTRO, por atributos): las murallas de piedra coralina
// con sus baluartes y garitas, el castillo de San Felipe en su cerro, el convento de La Popa en lo alto del monte, las
// casas con balcones de madera, palmeras, manglar, pelícanos y fragatas (aves). o.luz 'dia' (por omisión) o 'tarde'.
// o.calor 0–1: EL AIRE QUE TIEMBLA DE CALOR (una ondulación que deforma lo lejano; sj-guerra).
// o.encuadre:
//   'carena' (por omisión): LA PLAYA DE CARENA (1707): EL SAN JOSÉ TUMBADO SOBRE UN COSTADO en la playa para limpiarle y
//     repararle el casco (c_galeon con o.carena y o.escora: se ve la obra viva con algas, broma y lapas), con calzos y
//     puntales, los aparejos que tiran de los palos, carpinteros y calafates pequeños que trabajan (mazos que suben y
//     bajan, la caldera de BREA que humea con su fuego, tablones apilados, estopa), las murallas y el castillo al fondo.
//     Cámara 'general' (suelo y 154; el casco en x ≈ 110–270, y 70–150; sitio para dos carpinteros chibi en x 40–110).
//     Cámara 'cerca': EL COSTADO DEL CASCO A LA ALTURA DE LOS CARPINTEROS (otra composición): el casco llena la mitad
//     derecha en diagonal, las tracas de madera con sus clavos y las algas, LA GRIETA (x ≈ 200, y 118) que tapan
//     deprisa con estopa y una tabla clavada encima (o.parche 0–1), un andamio bajo, la caldera de brea en primer plano
//     a la izquierda (cartagenaDelante); suelo y 160, los carpinteros en x 140–240.
//   'bahia': LA BAHÍA DE CARTAGENA AL SALIR (1708): el San José bajo vela (c_galeon) cruza la bahía hacia la boca, con
//     las murallas de la ciudad a la izquierda, el fuerte de la boca y el BAJO DE ARENA a ras de agua (el agua turquesa
//     clara encima, con su línea de espuma). o.varada 0–1: la quilla roza el bajo y el barco entero se sacude (los palos
//     cabecean, una nube de arena aclara el agua, las gaviotas salen volando). Cámara 'general': la bahía desde lo alto
//     de la muralla (horizonte y ≈ 70; el barco en x 140–260; el bajo en x 170–250, y ≈ 132). Cámara 'cerca': A RAS DE
//     AGUA Y EN CORTE (otra composición): la línea del agua corta el cuadro en y ≈ 92: arriba, el casco del galeón de
//     cerca y desde abajo (la proa, el mascarón, las portas); abajo, bajo el agua turquesa, la quilla y el bajo de arena
//     que roza (o.varada: el arañazo, la nube de arena, peces que huyen).
// cartagenaDelante(R, t, o): en 'carena' general, tablones y un tonel de brea abajo a la izquierda; en 'carena' cerca, la
// caldera de brea con su fuego y su humo; en 'bahia' general, el parapeto de la muralla abajo (con un cañón y su garita
// a la izquierda). LLAMA A cartagenaDelante DESPUÉS DE LOS ACTORES.
// Devuelve { suelo, libre, casco [x0, y0, x1, y1], grieta [x, y], galeon [x, agua], bajo [x0, x1, y], agua (y de la
// línea del agua en 'bahia' cerca) }.
const V_CARTAGENA = {
  carena: { general: { col: ['#9ad0f0', '#e8d49a'], geo: { suelo: 154, libre: [40, 110], casco: [110, 70, 270, 150] } },
    cerca: { col: ['#6a4a2e', '#e8d49a'], geo: { suelo: 160, libre: [140, 240], grieta: [200, 118] } } },
  bahia: { general: { col: ['#9ad0f0', '#2aa0b8'], geo: { suelo: 180, libre: [0, 0], galeon: [200, 120], bajo: [170, 250, 132] } },
    cerca: { col: ['#6a4a2e', '#2aa0b8'], geo: { suelo: 180, libre: [0, 0], agua: 92, bajo: [80, 260, 160] } } },
};
export function cartagena(R, t, o = {}) { return esqueleto(R, t, V_CARTAGENA, o, 'carena'); }
export function cartagenaDelante(R, t, o = {}) {}

// ── A · Portobelo (1708) ─────────────────────────────────────────────────────────────────────────────────────────
// portobelo(R, t, o): PORTOBELO (Panamá) en la primavera de 1708: la bahía honda rodeada de colinas de SELVA verde, los
// castillos de piedra con sus baterías, la casa de la ADUANA de piedra con soportales y teja, casas de madera con
// balcones, la lluvia del trópico a ratos, fragatas (aves), pelícanos y monos aulladores en los árboles. o.luz 'dia'
// (por omisión) o 'manana' (más fresca, con bruma en la selva).
// o.encuadre:
//   'feria' (por omisión): LA FERIA junto al muelle: tenderetes con toldos de colores que se mecen, las RECUAS DE MULAS
//     que bajan por el camino de la selva cargadas con barras de plata (sin marcas legibles) y sacos, MERCADERES DE LIMA
//     pequeños (sombreros, capas), cajas de porcelana con paja, sacos de cacao, panes de añil, balanzas, la Aduana al
//     fondo, y a la derecha el costado del SAN JOSÉ atracado (c_galeon cortado por el cuadro) con la RAMPA que sube a la
//     porta de carga, por la que suben fardos con poleas (o.carga 0–1: van subiendo uno tras otro). Cámara 'general'
//     (suelo y 154; la gente en x 20–200; la rampa x 200–270, de y 154 a y 112; un comerciante con las manos juntas
//     puede ponerse en x ≈ 180). Cámara 'cerca': EL PUESTO DEL MERCADER CON LA BALANZA (otra composición: dentro de los
//     soportales de la Aduana, en sombra, con la luz que entra entre los arcos): la gran BALANZA de cruz colgada de una
//     viga (c_balanza, eje en x 160, y 60; los platillos a y ≈ 118), barras de plata apiladas, cajas de porcelana
//     abiertas, la mesa del mercader con monedas y el libro de cuentas con números; suelo y 158 (el gag: Atom sobre el
//     platillo izquierdo, el lingote en el derecho, y sale disparado hacia arriba: espacio libre encima hasta y 20, lejos
//     de la zona de Atom).
//   'castillo': LA BAHÍA DESDE EL CASTILLO, en calma chicha (el agua lisa como un espejo con el reflejo de las colinas):
//     cámara 'general': el castillo de piedra con su batería en primer término a la izquierda (cañones en sus troneras,
//     una garita, la bandera), y EL SAN JOSÉ SOLO, FONDEADO JUNTO AL CASTILLO, apartado del resto de la flota (los otros
//     barcos al fondo a la derecha, fondeados juntos; el San José en x ≈ 150, flotación y 120). Cámara 'cerca': EL
//     REMOLQUE (otra composición, a ras de agua): un BOTE DE REMOS de cerca (c_bote) con sus remeros (la escena) y los
//     remos que entran y salen con su goteo, la CUERDA TENSA que sube en diagonal hasta la proa del galeón (el bauprés y
//     el mascarón arriba, sin entrar en la zona de Atom) y, detrás, los otros dos galeones grandes remolcados y las
//     demás velas que salen despacio, flojas, casi sin viento; anillos en el agua lisa. o.remolque 0–1: avanzan hacia la
//     boca de la bahía (en las dos cámaras).
//   'aduana': LA SALA DE LA JUNTA en la Aduana (mayo de 1708): paredes encaladas, vigas oscuras, una MESA LARGA con
//     paño verde y una carta extendida, sillas de cuero, candelabros, un escudo real sin letras, y una VENTANA grande
//     con las contraventanas abiertas a la bahía (los barcos fondeados, recortados al hueco). Cámara 'general' (suelo
//     y 156; la mesa en x 70–230, tablero y 128: los capitanes van DETRÁS de la mesa, pies en y 140, asoman de cintura
//     para arriba con las manos levantadas; la ventana en x 236–274, y 48–120, fuera de la zona de Atom). Cámara 'cerca':
//     LA VENTANA (otra composición): SANTILLÁN de pie junto a la ventana, de perfil, mirando la bahía: el marco grande
//     con las contraventanas, el alféizar con un catalejo y un tintero, la bahía con la flota y el castillo recortada al
//     hueco (x 150–300, y 40–140), un cortinón; suelo y 158, Santillán en x ≈ 120.
// portobeloDelante(R, t, o): en 'feria' general, cajas, un saco de cacao y el poste de un toldo abajo a la izquierda; en
// 'feria' cerca, la esquina de la mesa del mercader; en 'aduana' general, EL CANTO DE DELANTE DE LA MESA (los capitanes
// detrás: asoman cabeza, hombros y manos); en 'castillo' general, el parapeto de la batería. LLAMA A portobeloDelante
// DESPUÉS DE LOS ACTORES.
// Devuelve { suelo, libre, balanza [x, y] (el eje), rampa [x0, y0, x1, y1], galeon [x, agua], galeones [[x, agua] ×3],
// mesa [x0, x1, tablero], detras (pies tras la mesa), ventana [x0, y0, x1, y1], cuerda [x0, y0, x1, y1], boca [x, y] }.
const V_PORTOBELO = {
  feria: { general: { col: ['#9ad0f0', '#c89a6a'], geo: { suelo: 154, libre: [20, 200], rampa: [200, 154, 270, 112], galeon: [300, 140] } },
    cerca: { col: ['#c8bfa6', '#6a4a2e'], geo: { suelo: 158, libre: [40, 280], balanza: [160, 60] } } },
  castillo: { general: { col: ['#9ad0f0', '#2e6a3a'], geo: { suelo: 180, libre: [0, 0], galeon: [150, 120], galeones: [[220, 112], [250, 110], [280, 112]], boca: [20, 110] } },
    cerca: { col: ['#9ad0f0', '#2a6a9a'], geo: { suelo: 180, libre: [0, 0], cuerda: [130, 140, 250, 60], boca: [0, 90] } } },
  aduana: { general: { col: ['#f0ead8', '#2e5a3a'], geo: { suelo: 156, libre: [30, 230], mesa: [70, 230, 128], detras: 140, ventana: [236, 48, 274, 120] } },
    cerca: { col: ['#f0ead8', '#2a6a9a'], geo: { suelo: 158, libre: [60, 140], ventana: [150, 40, 300, 140] } } },
};
export function portobelo(R, t, o = {}) { return esqueleto(R, t, V_PORTOBELO, o, 'feria'); }
export function portobeloDelante(R, t, o = {}) {}

// c_balanza(R, x, y, t, o): una BALANZA DE CRUZ de mercader colgada de su gancho (o.pie true: de pie sobre su columna,
// para la mesa del estudio): el astil de hierro de unos 70 px con su fiel y su aguja, las cadenas y los dos platillos de
// cobre de 26 px con su brillo; x, y = el eje. o.inclina −1..1 (cuánto baja el platillo derecho; la escena lo anima con
// el peso: con Atom en un platillo y un lingote en el otro, salta), o.vibra 0–1 (tras el golpe, oscila y se calma),
// o.escala (1 | 0,6 en la mesa del estudio | 2 de cerca). Devuelve { izq: [x, y], der: [x, y] } (dónde se apoya lo que va
// en cada platillo, ya inclinado).
export function c_balanza(R, x, y, t, o = {}) {
  const s = o.escala ?? 1, i = (o.inclina ?? 0) * 8 * s, a = 35 * s, b = 50 * s;
  R.linea(x - a, y - i, x + a, y + i, C.hierro); R.linea(x - a, y - i, x - a, y + b - i, C.hierro); R.linea(x + a, y + i, x + a, y + b + i, C.hierro);
  R.rect(x - a - 13 * s, y + b - i, x - a + 13 * s, y + b - i + 2, C.bronce); R.rect(x + a - 13 * s, y + b + i, x + a + 13 * s, y + b + i + 2, C.bronce);
  return { izq: [x - a, y + b - i], der: [x + a, y + b + i] };
}

// ── C · El mar de Barú y los barcos ──────────────────────────────────────────────────────────────────────────────
// baru(R, t, o): EL MAR DE BARÚ, frente a Cartagena, en junio de 1708: el mar abierto del Caribe, la ISLA DE BARÚ baja y
// verde (manglar, palmeras) y las ISLAS DEL ROSARIO al fondo, el cielo tramado con nubes de tres tonos a tres
// velocidades. o.luz 'dia' | 'atardecer' (naranja, el sol bajo con su reguero en el agua) | 'noche' (estrellas que
// titilan, la luna con su reflejo, el mar negro azulado) | 'amanecer' (rosa y oro, el mar como un espejo) | 'tarde' |
// 'anochecer' (morado, las primeras estrellas). Vida: olas y su espuma, el reflejo que tiembla, gaviotas y fragatas de
// día, peces voladores, a veces un delfín que salta lejos; los barcos cabecean (c_galeon, c_navio, c_bote).
// o.encuadre:
//   'combate' (por omisión): cámara 'general': EL COMBATE, SIEMPRE DE LEJOS: el horizonte en y ≈ 72; la flota española
//     en línea (siete velas, c_galeon pequeños y velados) y las cuatro velas inglesas (c_navio) que se acercan con el
//     viento a favor (o.ingleses 0–1: del horizonte a media distancia); el EXPEDITION y el SAN JOSÉ de costado (en
//     x 120–230, de 30 a 50 px) con o.fogonazos 0–1 (destellos en las portas y humo que se arrastra y vela el cielo),
//     o.fuego 0–1 (DOS DESTELLOS naranjas en el San José y un resplandor entre cubiertas, de lejos), o.hunde 0–1 (el
//     resplandor baja y se apaga sobre el agua oscura; el agua se cierra; nada de gente). Cámara 'cerca': DESDE LA
//     CUBIERTA DE OTRO GALEÓN (otra composición): en primer plano, en silueta oscura, la borda y la jarcia de otro barco
//     español (obenques con sus vigotas, un farol que se balancea, la boca de un cañón en su porta) y, entre los obenques,
//     lejos, el San José y el Expedition con sus fogonazos y su humo (las mismas opciones); suelo de esa cubierta y 168:
//     los marineros chibi que miran asoman detrás de la borda (baruDelante).
//   'trinquete': EL MAR EN CALMA: cámara 'general': lejos, el horizonte en y ≈ 80, y el PALO TRINQUETE que flota (un
//     palo largo de unos 50 px con un trozo de verga y la jarcia enredada) con SIETE FIGURAS PEQUEÑAS AGARRADAS
//     (siluetas de 6–7 px, NUNCA de cerca) en x ≈ 150, y ≈ 124. o.palo 0–1 (0: solo el mar, el amanecer en calma del
//     gancho y del cierre); o.luz 'noche' (bajo las estrellas, el gancho), 'amanecer', 'tarde' (el sol que cruza el
//     cielo: o.sol 0–1 su recorrido de la mañana a la tarde) o 'anochecer'; o.bote 0–1: un bote inglés (c_bote) llega
//     remando desde la derecha y recoge a los siete. Cámara 'cerca': LA BORDA DEL EXPEDITION AL ANOCHECER (otra
//     composición): en primer plano la borda del navío inglés con un farol, un cabo y una escala de gato que baja, y
//     abajo el bote que vuelve remando con los RESCATADOS SENTADOS DENTRO, envueltos en mantas (figuras de 6–8 px); a lo
//     lejos el palo trinquete, ya vacío, en el agua oscura; suelo de la cubierta y 170 (marineros chibi que ayudan).
//   'presa': LA MADRUGADA DEL 9 DE JUNIO, con la luna alta: cámara 'general': el Expedition (c_navio) y el SANTA CRUZ
//     (c_galeon o.tipo 'galeon', más pequeño) abarloados, de costado, con faroles, el mar negro con el reguero de la luna
//     (los dos barcos en x 80–260); o.bandera 0–1: la bandera del Santa Cruz baja por su driza; o.cofre 0–1: un cofre
//     pasa de un barco a otro. Cámara 'cerca': LA PASARELA ENTRE LOS DOS CASCOS (otra composición): los dos costados
//     llenan los lados del cuadro, una tabla con barandilla de cabo entre dos portas, faroles, el agua negra abajo con
//     reflejos; dos marineros chibi pasan el cofre (la escena; suelo de la pasarela y 120, x 100–220).
// baruDelante(R, t, o): en 'combate' cerca, la borda y los obenques de delante (tapan a los chibis de cintura para abajo);
// en 'trinquete' cerca, la borda del Expedition; en 'presa' cerca, las barandillas de cabo de la pasarela. LLAMA A
// baruDelante DESPUÉS DE LOS ACTORES.
// Devuelve { horizonte, suelo, libre, sanJose [x, agua], expedition [x, agua], flota [[x, agua]…], palo [x, y], bote
// [x, agua], pasarela [x0, x1, y], borda (y de la borda en las cámaras cerca) }.
// Modelos: mar() de rk-comun.js (travesía, tormenta, cámara 'ancla'), mar() de mc-comun.js y mar() de ak-comun.js.
const V_BARU = {
  combate: { general: { col: ['#f8c870', '#2a6a9a'], geo: { suelo: 180, libre: [0, 0], horizonte: 72, sanJose: [150, 104], expedition: [200, 102], flota: [[40, 80], [70, 80], [100, 82], [240, 80], [260, 79], [90, 84]] } },
    cerca: { col: ['#141a36', '#3e2a1a'], geo: { suelo: 168, libre: [40, 240], horizonte: 96, sanJose: [170, 100], expedition: [210, 99], borda: 150 } } },
  trinquete: { general: { col: ['#f8c870', '#2a6a9a'], geo: { suelo: 180, libre: [0, 0], horizonte: 80, palo: [150, 124], bote: [270, 128] } },
    cerca: { col: ['#2a3462', '#3e2a1a'], geo: { suelo: 170, libre: [40, 240], horizonte: 90, palo: [80, 100], bote: [170, 140], borda: 150 } } },
  presa: { general: { col: ['#141a36', '#1a4a72'], geo: { suelo: 180, libre: [0, 0], horizonte: 86, expedition: [120, 130], santaCruz: [210, 132] } },
    cerca: { col: ['#141a36', '#3e2a1a'], geo: { suelo: 120, libre: [100, 220], pasarela: [90, 230, 120] } } },
};
export function baru(R, t, o = {}) { return esqueleto(R, t, V_BARU, o, 'combate'); }
export function baruDelante(R, t, o = {}) {}

// c_galeon(R, x, agua, t, o): EL GALEÓN SAN JOSÉ (botado en 1698, hundido en 1708), el del canon del episodio, para
// cualquier decorado (Cádiz, Cartagena, Portobelo, Barú, sobre la carta, por una ventana): un galeón de guerra español
// de 64 cañones, de casco oscuro con las cintas ocre y negras, DOS BATERÍAS DE PORTAS con los cañones de bronce, el
// castillo de popa con galerías, balcones tallados y los tres faroles, el escudo real tallado (sin letras), el mascarón
// de proa (un león), el bauprés con la cebadera, TRES PALOS (trinquete, mayor y mesana) con sus cofas, la jarcia y los
// flechastes, y la bandera de la CRUZ DE BORGOÑA (aspa roja sobre blanco) y gallardetes. x el centro, agua la línea de
// flotación. o.escala (1 = unos 120 px de eslora y 120 de alto hasta el tope del mayor, más de cuatro chibis; 0,15–0,4
// para uno lejano), o.dir (1: proa a la derecha), o.velas 'llenas' | 'recogidas' | 'flojas' (casi sin viento: cuelgan),
// o.luz (la del decorado: 'dia' | 'tarde' | 'atardecer' | 'noche' | 'amanecer'), o.lejos 0–1 (lo vela hacia el color del
// mar lejano), o.cabecea (sube, baja y cabecea solo con t), o.espuma (la flotación con su espuma; o.marcha 0–1, la ola de
// proa y la estela), o.reflejo (su reflejo que tiembla en el agua lisa), o.escora (grados: tumbado de costado, para la
// carena), o.carena (true: en tierra, se ve la obra viva con algas, broma y lapas), o.faroles (encendidos), o.fogonazos
// 0–1 (destellos en las portas y humo), o.fuego 0–1 (el resplandor naranja entre cubiertas: solo de lejos), o.hunde 0–1
// (baja y el agua se cierra: solo de lejos), o.tipo 'sanJose' (por omisión) | 'galeon' (otro de la flota: sin el escudo,
// otros colores de cintas) | 'mercante' (más pequeño y panzudo). Solo pset, linea, poligono y disco (respeta R.recorte).
// Devuelve { proa, popa, tope, centro, alcazar, porta (la de carga), escoben } como [x, y].
// Modelo: galeon() y b_galeon() de rk-comun.js (un galeón de 1587): cópialo como auxiliar y ponlo en 1708 (castillos
// más bajos, dos baterías de portas, la popa con galerías, más velas).
export function c_galeon(R, x, agua, t, o = {}) {
  return barcoProvisional(R, x, agua, o.escala ?? 1, o.dir ?? 1, o.tipo === 'mercante' ? C.cascoL : C.casco, C.lona);
}

// c_navio(R, x, agua, t, o): EL NAVÍO INGLÉS de 1708 (el Expedition, de 70 cañones, y los otros dos de guerra): más largo
// y más bajo que el galeón, el casco ocre con cintas negras, dos baterías de portas con las tapas rojas por dentro, la
// popa más sencilla con su galería, la ENSEÑA ROJA con el cantón de la Unión y gallardetes. o.tipo 'navio' (por omisión)
// | 'incendiario' (el BRULOTE: pequeño, oscuro, sin cañones, con su bote a remolque). Las mismas opciones que c_galeon
// (escala, dir, velas, luz, lejos, cabecea, espuma, reflejo, faroles, fogonazos). Devuelve lo mismo que c_galeon.
export function c_navio(R, x, agua, t, o = {}) {
  return barcoProvisional(R, x, agua, (o.escala ?? 1) * (o.tipo === 'incendiario' ? 0.6 : 1.05), o.dir ?? 1, o.tipo === 'incendiario' ? C.brea : C.ingles, C.lona, 0.9);
}

// c_bote(R, x, agua, t, o): UN BOTE DE REMOS a escala de los chibis (unos 44 px de eslora: caben cuatro remeros sentados
// en sus bancadas). o.epoca 1708 (por omisión: una lancha de madera con 4–6 remos y la regala oscura) | 'hoy' (una barca
// de fibra blanca con motor fuera borda: las cuatro del gancho). o.remos 0–1 (bogan: los remos suben, entran en el agua y
// gotean), o.cuerda [x, y] (una cuerda tensa desde la proa hasta ese punto: el remolque de Portobelo, las cuerdas que
// bajan al pecio en el gancho), o.bandera ('colombia' | 'espana' | 'empresa' | 'andino': c_banderita en un mástil corto
// a popa), o.dir, o.cabecea, o.escala. o.capa 'casco' (por omisión: todo) | 'borda' (solo la regala de delante): la
// escena pinta el casco, luego a los remeros sentados en r.bancadas y luego la borda, para que queden DENTRO del bote.
// Devuelve { bancadas: [[x, y]…] (dónde se sientan), proa, popa }.
export function c_bote(R, x, agua, t, o = {}) {
  const s = o.escala ?? 1, L = 22 * s;
  if (o.capa !== 'borda') R.poligono([[x - L, agua - 6 * s], [x + L, agua - 7 * s], [x + L - 5 * s, agua + 2], [x - L + 4 * s, agua + 2]], o.epoca === 'hoy' ? C.porcelana : C.cascoL);
  return { bancadas: [-12, -4, 4, 12].map((u) => [x + u * s, agua - 4 * s]), proa: [x + L, agua - 7 * s], popa: [x - L, agua - 6 * s] };
}

// ── D · El galeón por dentro ─────────────────────────────────────────────────────────────────────────────────────
// galeon(R, t, o): EL SAN JOSÉ POR DENTRO Y POR ARRIBA en 1708. o.luz 'dia' (por omisión) | 'atardecer' | 'noche'.
// o.encuadre:
//   'cubierta' (por omisión): LA CUBIERTA DEL COMBÉS: las tablas calafateadas en perspectiva con sus juntas de brea, la
//     base del palo mayor con las bitas y los cabos adujados, los CAÑONES DE BRONCE en sus cureñas junto a la borda con
//     sus bragueros, barriles, el cabrestante, la escotilla enrejada de la bodega, los obenques con sus flechastes que
//     suben, las velas arriba hinchadas por el viento, al otro lado de la borda el mar y el horizonte, marineros pequeños
//     que trabajan (halan de un cabo, baldean), un jaulón con gallinas y una cabra (vida y gags con animales); arriba, la
//     COFA del mayor con el VIGÍA (o.vigia true: una figurita que señala; en x ≤ 250, por debajo de y 44). o.velasInglesas
//     0–1: cuatro velas diminutas que asoman en el horizonte. Cámara 'general' (suelo y 158, libre x 30–250; el BARRIL
//     grande detrás del que se esconde Atom en el gag del catalejo, en galeonDelante, x ≈ 236, suelo 158). Cámara 'cerca':
//     EL CASTILLO DE PROA (otra composición): la borda del castillo en primer plano contra el horizonte (y ≈ 100), el
//     bauprés que sale en diagonal hacia la derecha y abajo (no hacia la zona de Atom), los obenques del trinquete, la
//     campana, un ancla en su serviola; el sitio de Atom con el catalejo (c_gag 'catalejo'; suelo y 156, x 100–200) y las
//     cuatro velas en el horizonte (o.velasInglesas, o.tamVelas 0,3–3: diminutas o enormes, para el gag).
//   'gavias': DE NOCHE, EN LO ALTO DE LAS GAVIAS (el gancho): cámara 'general': mirando hacia abajo desde la verga de la
//     gavia: la VERGA cruza el cuadro en primer plano (y ≈ 74) con su vela y el marchapié (y ≈ 96) donde apoya los pies el
//     marinero chibi agarrado (x 100–200), los obenques que convergen hacia abajo y, muy abajo en perspectiva, la
//     cubierta pequeña con sus faroles; los FOGONAZOS de los cañones (o.fogonazos 0–1) que iluminan el humo que sube, y
//     entre las cubiertas un RESPLANDOR NARANJA que crece por las portas y la escotilla (o.fuego 0–1); alrededor el mar
//     negro con los destellos del Expedition; estrellas arriba. Cámara 'cerca': EL TOPE DEL TRINQUETE (otra composición:
//     mirando hacia arriba y de lado): la cofa desde abajo, el mastelero, la verga con la vela iluminada desde abajo en
//     naranja por los fogonazos, la bandera que restalla, el humo que cruza las estrellas; el marinero chibi en la verga
//     (suelo y 120, x 80–180).
//   'bodega': LA BODEGA DEL SAN JOSÉ: las cuadernas curvas y las tracas del casco en perspectiva, los baos bajos, un
//     FAROL colgado que se balancea con su luz (las sombras se mueven), FARDOS atados, CAJAS DE PORCELANA con paja, cofres
//     con flejes, sacos de cacao, toneles, barras de plata apiladas, una rata que corre; o.carga 0–1 (las bodegas se
//     llenan: por la escotilla iluminada bajan fardos colgados de un cabo, sj-guerra); o.agua 0–1: un HILO DE AGUA que
//     entra por una costura del casco (costura x ≈ 232, y 112) y crece, y el agua de la sentina que brilla y sube
//     (o.nivel 0–1). Cámara 'general' (suelo y 160, libre x 30–200). Cámara 'cerca': LA COSTURA QUE HACE AGUA (otra
//     composición): las tracas llenan la derecha, el CHORRO sale en arco de la costura y cae en r.chorro, donde la escena
//     pone el cubito de Atom (o.chorro 0–1 su fuerza; el gag del cubo), un charco que crece, un tonel y el farol; suelo
//     y 162.
// galeonDelante(R, t, o): en 'cubierta' general, un BARRIL grande y un rollo de cabo abajo a la derecha (Atom se esconde
// detrás: r.barril); en 'cubierta' cerca, la borda del castillo; en 'gavias' general, la verga de delante; en 'bodega'
// general, un fardo y una caja abajo a la izquierda. LLAMA A galeonDelante DESPUÉS DE LOS ACTORES.
// Devuelve { suelo, libre, horizonte, cofa [x, y], barril [x, y], verga [x0, x1, y], marchapie (y), costura [x, y],
// chorro [x, y], escotilla [x0, x1, y] }.
// Modelo: mar() de rk-comun.js, encuadre 'travesia' cámara 'cubierta' (la cubierta de un galeón de 1587).
const V_GALEON = {
  cubierta: { general: { col: ['#9ad0f0', '#9a7048'], geo: { suelo: 158, libre: [30, 250], horizonte: 96, cofa: [150, 50], barril: [236, 158], escotilla: [120, 180, 150] } },
    cerca: { col: ['#9ad0f0', '#6a4a2e'], geo: { suelo: 156, libre: [100, 200], horizonte: 100 } } },
  gavias: { general: { col: ['#141a36', '#3e2a1a'], geo: { suelo: 96, libre: [100, 200], verga: [20, 300, 74], marchapie: 96 } },
    cerca: { col: ['#141a36', '#f08a3a'], geo: { suelo: 120, libre: [80, 180], verga: [40, 260, 112], marchapie: 120 } } },
  bodega: { general: { col: ['#3e2a1a', '#9a7048'], geo: { suelo: 160, libre: [30, 200], costura: [232, 112], escotilla: [100, 150, 20] } },
    cerca: { col: ['#3e2a1a', '#6a4a2e'], geo: { suelo: 162, libre: [60, 200], costura: [250, 96], chorro: [176, 156] } } },
};
export function galeon(R, t, o = {}) { return esqueleto(R, t, V_GALEON, o, 'cubierta'); }
export function galeonDelante(R, t, o = {}) {}

// c_maqueta(R, x, y, t, o): LA MAQUETA DEL SAN JOSÉ para las pausas (unos 80 px de eslora a escala 1, sobre su peana de
// madera torneada en la mesa del estudio; o.escala 2 en la cámara 'mesa'): el mismo barco que c_galeon en pequeño, de
// madera barnizada con su brillo, velas de tela, cañoncitos, la banderita. x = el centro, y = la base de la peana.
// o.estado 'entero' (por omisión) | 'estallido' (encima, una NUBE DE HUMO de algodón con forma de estallido, la versión
// inglesa: o.humo 0–1 crece) | 'partido' (la maqueta del pecio: el casco PARTIDO EN DOS junto al palo mayor, con los
// BARRILITOS DE PÓLVORA negros con aros en el hueco: o.parte 0–1 se separa) | 'costura' (el casco se abre por una COSTURA
// VIEJA con un hilillo de agua: o.costura 0–1). o.corte true: medio casco cortado para ver dentro (las cubiertas y la
// santabárbara con la pólvora junto al palo mayor). Devuelve { mayor [x, y] (el pie del palo mayor), polvora [x, y],
// costura [x, y] }.
export function c_maqueta(R, x, y, t, o = {}) {
  const s = (o.escala ?? 1) * 0.66, r = barcoProvisional(R, x, y - 8 * s, s, o.dir ?? 1, C.cascoL, C.lona);
  R.rect(x - 10 * s, y - 8 * s, x + 10 * s, y, C.nogal);
  return { mayor: r.centro, polvora: [x, y - 14 * s], costura: [x + 20 * s, y - 10 * s] };
}

// c_gag(R, x, y, t, o): LOS OBJETOS DE LOS GAGS DE ATOM, a la escala de Atom chibi (x, y = donde lo coge la mano, o la
// base si está en el suelo): o.que 'catalejo' (de latón, tres tramos, unos 16 px; o.ang, o.alreves true: la lente
// pequeña hacia fuera; o.brillo) | 'cubo' (un cubito de playa de plástico rojo con su asa y una palita amarilla; o.lleno
// 0–1, rebosa y salpica) | 'cortacesped' (un cortacésped de empuje de los de antes, con manillar y cuchillas que giran
// si o.anda, unos 22 px; deja detrás la arena más clara en franja) | 'tarta' (una tarta con forma de galeón, unos 40 px,
// de bizcocho con nata, velas de oblea y una guinda; o.porciones n: cuántas porciones cortadas y repartidas, o.falta true:
// siempre queda un hueco sin porción; o.cuchillo [x, y]) | 'cinta' (una cinta métrica de costurera amarilla con números,
// de o.de [x, y] a o.a [x, y]; o.enreda 0–1: se enreda en bucles) | 'trapo' (un trapo que frota; o.negro 0–1 se ennegrece)
// | 'linterna' (una linterna de mano; o.luz 0–1, o.parpadea true: se apaga y se enciende; su haz, que se apaga a pocos
// pasos en el agua) | 'caracola' (una caracola rosada con su brillo). o.dir, o.escala. Devuelve { mano: [x, y] }.
export function c_gag(R, x, y, t, o = {}) {
  const s = o.escala ?? 1;
  R.rect(x - 6 * s, y - 6 * s, x + 6 * s, y, { cubo: C.colRojo, tarta: C.lona, cinta: C.colAmarillo, trapo: C.calS }[o.que] ?? C.bronce);
  return { mano: [x, y - 3 * s] };
}

// ── E · El fondo a seiscientos metros ────────────────────────────────────────────────────────────────────────────
// pecio(R, t, o): EL PECIO DEL SAN JOSÉ, a unos 600 m, hoy. ES UNA TUMBA: con respeto, sin restos humanos ni nada
// morboso; el barco se ve como lo que es. Vida: la nieve marina que cae despacio, partículas a tres profundidades en los
// haces, peces de profundidad (un granadero que pasa, una medusa roja que late, camarones, un calamar), la gorgonia que se
// mece, el sedimento que se levanta al pasar el robot. o.luz 'focos' (por omisión: dos conos de luz blanca del robot que
// barren el pecio desde arriba a la izquierda, con partículas en el haz y sombras que se mueven) | 'tenue' (el cierre:
// azul muy bajo y quieto, solo se adivinan las formas y brillan las monedas) | 'oscuro' (el gag del pez linterna: casi
// negro; lo alumbran la linterna de Atom y el farolito de c_pezLinterna, que pinta la escena). o.robot 'torpedo' (2015)
// | 'rov' (2022) | null: el decorado pinta el robot (c_robot) con sus focos en r.robot. o.flores 0–1: FLORES BLANCAS que
// bajan despacio desde arriba y se posan junto al cañón (el cierre).
// o.encuadre:
//   'pecio' (por omisión): cámara 'general': EL PECIO EN EL FONDO: el casco de madera medio enterrado en el SEDIMENTO gris
//     y fino, PARTIDO EN DOS cerca del palo mayor (el hueco en x ≈ 150–175), las cuadernas como costillas oscuras, la
//     regala comida, LOS CAÑONES DE BRONCE esparcidos (c_canon 'pecio'), montones de MONEDAS DE ORO que brillan entre el
//     sedimento, TERRONES DE PLATA NEGRA, TAZAS Y PLATOS de porcelana azul y blanca casi nuevos, botijas, un ancla, cabos
//     podridos; corales blandos, una gorgonia blanca, esponjas de cristal y anémonas; arriba el agua casi negra. Suelo
//     y 158; libre x 20–260 (Atom, luciérnaga, flota por encima en y 100–130). Cámara 'cerca': EL CAÑÓN CON SU DELFÍN
//     (otra composición, la de la miniatura de cerca): un cañón grande (c_canon 'pecio' a escala 2) que cruza el cuadro
//     en x 50–250, y 110–140 con su DELFÍN bien legible, alrededor MONEDAS DE ORO que brillan (pintadas aquí, o con
//     c_moneda), una TAZA CHINA entera de pie en el sedimento, un terrón negro de plata, ondas en el sedimento; el haz del
//     foco entra desde arriba a la izquierda; suelo y 150 (Atom con su linterna; el pez linterna llega por la derecha).
//   'corte': EL PRIMER PLANO DEL VÍDEO Y LA MINIATURA: un CORTE VERTICAL del mar. Cámara 'general': arriba, la
//     SUPERFICIE (cielo de mañana con nubes; la línea del agua en y ≈ 40) con CUATRO BARCAS (c_bote o.epoca 'hoy', con
//     o.bandera 'colombia', 'espana', 'empresa' y 'andino', en x ≈ 60, 120, 180 y 240, lejos de la barra del año y de la
//     zona de Atom) y, de cada barca, una CUERDA tensa que baja hasta el pecio; el agua que se oscurece hacia abajo por
//     capas (turquesa, azul, azul noche, casi negro) con los rayos de sol que se apagan y vida a cada profundidad (atunes
//     arriba, un calamar en medio, peces linterna abajo); abajo (y 110–180, MÁS DE LA MITAD DEL CUADRO), EL PECIO a oscuras
//     bajo los focos de un robot: las monedas de oro que brillan, un cañón con su delfín y una taza china entera bien
//     legibles. o.tiran 0–1 (las barcas tiran de sus cuerdas y cabecean); o.siglos 0–1 (sj-presa: sin las barcas, por la
//     superficie pasan deprisa veleros, vapores con su humo y por fin un barco moderno, y el pecio se va cubriendo de
//     sedimento). Cámara 'cerca': LA SUPERFICIE DE CERCA (otra composición): las cuatro barcas grandes a ras de agua,
//     con sus banderitas y sus cuerdas tensas que se hunden; bajo la línea del agua (y ≈ 96), el azul que se oscurece y
//     las cuerdas que se pierden hacia abajo; gaviotas; suelo de las barcas (agua) y 96. Cámara 'bajada': EL CORTE EN
//     ALTO, para el plano que BAJA por el agua (el gancho): o.bajada 0–1 recorre de la superficie (0, en calma, al
//     amanecer) al pecio (1, un cañón y unas monedas a la luz de un foco), con el agua que se va oscureciendo.
// pecioDelante(R, t, o): en 'pecio', montículos de sedimento, una esponja de cristal y una gorgonia en las esquinas de
// abajo y partículas grandes cerca de la cámara; en 'corte', nada. LLAMA A pecioDelante DESPUÉS DE LOS ACTORES.
// Devuelve { suelo, libre, delfin [x, y], canones [[x, y]…], monedas [[x, y]…], taza [x, y], hueco [x0, x1], robot
// [x, y], barcas [[x, agua] ×4], agua (y de la superficie), fondo (y del pecio en el corte) }.
// Modelo: fondo() de ak-comun.js (el pecio de Anticitera a 50 m: aquí, más hondo y más oscuro, sin posidonia).
const V_PECIO = {
  pecio: { general: { col: ['#060e1c', '#5a6470'], geo: { suelo: 158, libre: [20, 260], hueco: [150, 175], robot: [60, 60], monedas: [[110, 152], [190, 154], [230, 150]], taza: [210, 150], canones: [[80, 150], [200, 152]] } },
    cerca: { col: ['#0e2236', '#5a6470'], geo: { suelo: 150, libre: [30, 120], delfin: [150, 112], monedas: [[90, 146], [120, 150], [210, 148]], taza: [236, 146] } } },
  corte: { general: { col: ['#7ad8e0', '#060e1c'], geo: { suelo: 158, libre: [20, 260], agua: 40, fondo: 150, barcas: [[60, 40], [120, 40], [180, 40], [240, 40]] } },
    cerca: { col: ['#9ad0f0', '#1a4a72'], geo: { suelo: 96, libre: [20, 260], agua: 96, barcas: [[50, 96], [125, 96], [195, 96], [262, 96]] } },
    bajada: { col: ['#2aa0b8', '#060e1c'], geo: { suelo: 158, libre: [20, 260] } } },
};
export function pecio(R, t, o = {}) { return esqueleto(R, t, V_PECIO, o, 'pecio'); }
export function pecioDelante(R, t, o = {}) {}

// fondoMar(R, t, o): EL FONDO DEL CARIBE PROFUNDO SIN EL PECIO (la búsqueda). Vida: la nieve marina, partículas, peces de
// fondo, cangrejos, una estrella quebradiza que mueve los brazos. o.luz 'foco' (por omisión: el foco del robot) | 'tenue'.
// o.encuadre:
//   'franjas' (por omisión): A 600 m, LA LLANURA DE SEDIMENTO que el robot barre con su sonar (la pausa del sonar):
//     cámara 'general': vista en oblicuo desde arriba (la bruma azul del fondo en y ≈ 60, el sedimento gris azulado con
//     ondas hasta abajo), rocas sueltas, una red vieja enganchada, montículos con agujeros de gusanos; o.franjas 0–1: el
//     fondo queda marcado en FRANJAS paralelas alternas claras y oscuras, como un césped recién cortado, que se van
//     completando en perspectiva; o.robot 0–1: el ROBOT TORPEDO (c_robot) va y viene franja a franja; o.sonar true: los
//     pulsos (arcos finos) que salen hacia los dos lados y vuelven; detrás de una ROCA GRANDE (x ≈ 200, y 138) una SOMBRA
//     ACÚSTICA negra y larga en el sentido contrario al robot, como un árbol al atardecer. Suelo y 150 (Atom con el
//     cortacésped, c_gag 'cortacesped', deja su franja). Cámara 'cerca': A RAS DEL FONDO (otra composición): la roca
//     grande en primer plano a la izquierda con su SOMBRA LARGA que cruza el cuadro hacia la derecha, las ondas de arena
//     muy de cerca, una estrella quebradiza, un pepino de mar, una gamba; las franjas que se pierden al fondo; suelo y 160.
//   'somero': A UNOS 200 m, LAS COORDENADAS DE 1982 (lo que Colombia dice que hay allí): cámara 'general': un fondo de
//     roca más claro (todavía baja una luz azul débil, en rayos), rocas con algas rojas, esponjas de barril, gorgonias,
//     un mero y peces de arrecife profundo, y LA CESTA DE DRAGADO de 1981 abandonada (una cesta metálica oxidada de unos
//     40 × 28 px, medio volcada, con la cadena rota, cangrejos y una esponja que crece dentro; x ≈ 170, y 150); NADA DE
//     GALEÓN; o.rov true: un ROV de la Armada pasa con su foco (c_robot 'rov'). Suelo y 156. Cámara 'cerca': LA CESTA DE
//     CERCA (otra composición): la cesta llena el centro con su óxido y sus eslabones, un cangrejo que sale, un pez que
//     asoma, la roca detrás y el azul que sube; suelo y 160.
// fondoMar no tiene Delante en el esqueleto: si un encuadre lo necesita, el grupo crea fondoMarDelante con su cabecera.
// Devuelve { suelo, libre, roca [x, y], sombra [x0, x1, y], robot [x, y] (dónde está ahora), cesta [x, y] }.
const V_FONDO = {
  franjas: { general: { col: ['#0e2236', '#5a6470'], geo: { suelo: 150, libre: [20, 260], roca: [200, 138], sombra: [210, 300, 140], robot: [100, 100] } },
    cerca: { col: ['#0e2236', '#7a8490'], geo: { suelo: 160, libre: [120, 280], roca: [60, 140], sombra: [80, 300, 150] } } },
  somero: { general: { col: ['#1a6a8a', '#5a6470'], geo: { suelo: 156, libre: [20, 140], cesta: [170, 150] } },
    cerca: { col: ['#1a6a8a', '#7a5424'], geo: { suelo: 160, libre: [20, 90], cesta: [160, 130] } } },
};
export function fondoMar(R, t, o = {}) { return esqueleto(R, t, V_FONDO, o, 'franjas'); }

// c_canon(R, x, y, t, o): EL CAÑÓN DE BRONCE ESPAÑOL (unos 70 px de largo a escala 1, unas 2,5 t; x, y = el centro del
// tubo): el tubo con sus molduras y refuerzos, el brocal de la boca, los muñones, y LOS DELFINES: según la tabla de
// decorados del guion van en el CASCABEL, el remate de atrás [Probable: SM2]: un delfín arqueado bien legible (cabeza,
// aleta y cola) en el remate, y el botón; que se lea a 320 × 180 (es lo que identificó el barco). o.estado 'nuevo' (bronce
// dorado brillante, sobre su cureña de madera con ruedas: en el galeón) | 'pecio' (verde de PÁTINA y gris de sedimento,
// con concreciones y una anémona; o.enterrado 0–1; el delfín se sigue leyendo) | 'tanque' (limpio a medias, en el agua
// del tanque del laboratorio, con burbujas). o.escala (1 | 2 en la cámara cerca del pecio), o.ang (radianes), o.dir,
// o.brillo 0–1 (cuando la luz le da: un destello recorre el bronce), o.fogonazo 0–1 (en cubierta: destello y humo por la
// boca). Devuelve { delfin [x, y], boca [x, y], cascabel [x, y] }.
export function c_canon(R, x, y, t, o = {}) {
  const s = o.escala ?? 1, d = o.dir ?? 1, L = 35 * s;
  R.rect(Math.min(x - L * d, x + L * d), y - 4 * s, Math.max(x - L * d, x + L * d), y + 4 * s, o.estado === 'pecio' ? C.patina : C.bronce);
  return { delfin: [x - (L - 4 * s) * d, y - 7 * s], boca: [x + L * d, y], cascabel: [x - L * d, y] };
}

// ── F · Los barcos de búsqueda ───────────────────────────────────────────────────────────────────────────────────
// buque(R, t, o): LOS BARCOS DE LA BÚSQUEDA (1981 y 2015), en el Caribe frente a Cartagena. o.luz 'dia' | 'atardecer' |
// 'noche'. Vida: el mar con olas y espuma, gaviotas y pelícanos, el radar que gira, las banderas que ondean, humo de la
// chimenea, gente pequeña en cubierta.
// o.encuadre:
//   'sumergible' (por omisión): 1981, UN BARCO DE INVESTIGACIÓN de los ochenta (casco blanco con una franja azul, la
//     grúa grande de popa con su pluma y el cable, el chigre, contenedores, antenas, el radar que gira), de día, que BAJA
//     AL AGUA UN SUMERGIBLE BLANCO (pequeño y redondeado, con su torreta naranja, focos y un ojo de buey delante:
//     c_robot o.tipo 'sub1981'); o.baja 0–1: de colgando de la grúa a entrar en el agua con su espuma. Cámara 'general':
//     el barco de costado desde el agua (flotación y 130; la cubierta en y 112 con tripulantes pequeños; el sumergible en
//     x ≈ 220). Cámara 'cerca': EL SUMERGIBLE BAJO EL AGUA (otra composición): en el azul con burbujas y rayos de luz,
//     el sumergible grande en el centro con su OJO DE BUEY (r.ojo: [cx, cy, radio], unos 22 px de radio) por el que miran
//     dos chibis (la escena los pinta dentro, recortados al ojo con R.recorte), el cable que sube, peces alrededor.
//   'cubierta': 27 DE NOVIEMBRE DE 2015, LA CUBIERTA DE POPA DEL BUQUE DE LA ARMADA COLOMBIANA al atardecer: casco
//     gris con su número (solo cifras), el PÓRTICO de popa con el chigre, el SOPORTE del robot sobre la cubierta,
//     contenedores-laboratorio, cables, salvavidas naranjas, el mar naranja del atardecer y la costa de Cartagena en
//     silueta a lo lejos (los rascacielos diminutos); o.robot 0–1: la grúa saca del agua el ROBOT TORPEDO (c_robot, a su
//     escala: tres o cuatro chibis de largo) chorreando y lo posa en su soporte. Cámara 'general' (suelo y 156, el soporte
//     en x 120–220, y 140; libre x 30–120 y 220–270). Cámara 'cerca': EL ROBOT EN SU SOPORTE (otra composición): el
//     robot llena el centro, con la luz del atardecer en su lomo amarillo, los paneles del sonar, las antenas, el agua que
//     gotea y su sombra en la cubierta, un portátil sobre una caja con su cable, termos de café; técnicos chibi alrededor
//     (suelo y 162, x 30–100 y 220–290).
//   'pantallas': LA SALA DE PANTALLAS (2015, de noche): una sala oscura con una fila de monitores (imágenes del sonar en
//     cascada, el mapa del fondo con las franjas, cámaras), consolas con botones que parpadean, cables, sillas, TAZAS DE
//     CAFÉ QUE HUMEAN, un ojo de buey con el mar de noche; la luz azul de las pantallas en las caras. o.foto 0–1:
//     en la PANTALLA GRANDE pasan, foto tras foto, imágenes del fondo (rocas, arena, una red vieja) y al final (o.foto 1)
//     el CAÑÓN DE BRONCE CON SU DELFÍN. Cámara 'general' (suelo y 160; los técnicos sentados delante de la consola, que
//     va en buqueDelante: asoman cabeza y hombros; libre x 40–260). Cámara 'cerca': LA PANTALLA GRANDE (otra composición,
//     el inserto sobre su consola): la pantalla llena casi todo el cuadro con su marco (la foto de o.foto, una franja de
//     datos con números a un lado: la profundidad, 600), el canto de la consola con botones abajo y una taza que humea
//     en la esquina; los técnicos pueden asomar de pie a los lados (suelo y 176, x 10–60 y 260–310).
// buqueDelante(R, t, o): en 'cubierta' general, un bolardo y un rollo de cabo abajo a la izquierda; en 'pantallas'
// general, LAS CONSOLAS de delante (los técnicos, detrás); en 'pantallas' cerca, la taza y el borde del teclado. LLAMA A
// buqueDelante DESPUÉS DE LOS ACTORES.
// Devuelve { suelo, libre, soporte [x0, x1, y], gancho [x, y] (de la grúa), sub [x, y], ojo [cx, cy, r], pantalla [x0, y0,
// x1, y1], consola [x0, x1, tablero], detras, robot [x, y] }.
const V_BUQUE = {
  sumergible: { general: { col: ['#9ad0f0', '#2a6a9a'], geo: { suelo: 112, libre: [40, 180], sub: [220, 110], gancho: [220, 60] } },
    cerca: { col: ['#2aa0b8', '#1a4a72'], geo: { suelo: 180, libre: [0, 0], sub: [160, 100], ojo: [150, 96, 22] } } },
  cubierta: { general: { col: ['#f08a3a', '#7a8490'], geo: { suelo: 156, libre: [30, 120], soporte: [120, 220, 140], gancho: [250, 50], robot: [170, 132] } },
    cerca: { col: ['#f8c870', '#7a8490'], geo: { suelo: 162, libre: [30, 100], soporte: [90, 240, 140], robot: [165, 120] } } },
  pantallas: { general: { col: ['#1a2a3a', '#4ab8d8'], geo: { suelo: 160, libre: [40, 260], consola: [30, 290, 134], detras: 150, pantalla: [110, 40, 210, 100] } },
    cerca: { col: ['#1a2a3a', '#4ab8d8'], geo: { suelo: 176, libre: [10, 60], pantalla: [50, 24, 270, 150] } } },
};
export function buque(R, t, o = {}) { return esqueleto(R, t, V_BUQUE, o, 'sumergible'); }
export function buqueDelante(R, t, o = {}) {}

// c_robot(R, x, y, t, o): LOS ROBOTS DE LA BÚSQUEDA (x, y = el centro). o.tipo 'torpedo' (por omisión): EL ROBOT
// AUTÓNOMO DE 2015 con forma de torpedo, unos 90 px de largo a escala 1 (tres o cuatro chibis), amarillo con el morro
// redondeado, las aletas y la hélice atrás que gira, los PANELES DEL SONAR lateral a los costados, antenas y una luz que
// parpadea; o.sonar 0–1 (pulsos en arco que salen hacia los dos lados y vuelven), o.focos (dos conos de luz hacia abajo y
// adelante), o.soporte (en su soporte de cubierta, con su sombra), o.gotea (recién sacado del agua) | 'rov' (EL ROV de
// 2022: un armazón cúbico blanco y naranja con la flotación amarilla arriba, hélices, dos brazos, cuatro focos potentes y
// el cable umbilical que sube) | 'sub1981' (el SUMERGIBLE BLANCO de 1981: redondeado, torreta naranja, ojo de buey).
// o.dir, o.escala, o.ang. Devuelve { focos: [[x, y]…], morro [x, y], cola [x, y] }.
export function c_robot(R, x, y, t, o = {}) {
  const s = o.escala ?? 1, d = o.dir ?? 1, L = (o.tipo === 'rov' ? 16 : 45) * s, A = (o.tipo === 'rov' ? 12 : 6) * s;
  R.rect(x - L, y - A, x + L, y + A, o.tipo === 'rov' ? C.acero : o.tipo === 'sub1981' ? C.porcelana : C.colAmarillo);
  return { focos: [[x + L * d, y]], morro: [x + L * d, y], cola: [x - L * d, y] };
}

// c_pezLinterna(R, x, y, t, o): EL PEZ DE PROFUNDIDAD CON SU FAROLITO (un rape abisal SIMPÁTICO, no feo: unos 24 px, cuerpo
// oscuro y redondo con brillos azulados, ojos grandes, dientecitos finos en una sonrisa amable, aletas que se mueven, y la
// CAÑA con su farolito de luz azul verdosa que se balancea y alumbra a su alrededor con un halo). o.luz 0–1 (el farolito
// se enciende), o.nada 0–1 (aletea y se acerca), o.dir, o.escala. Devuelve { luz [x, y] }.
export function c_pezLinterna(R, x, y, t, o = {}) {
  const s = o.escala ?? 1, d = o.dir ?? 1;
  R.disco(x, y, Math.round(8 * s), C.abismoL); R.linea(x + 4 * s * d, y - 6 * s, x + 12 * s * d, y - 14 * s, C.sedimentoL);
  R.disco(x + 12 * s * d, y - 14 * s, 2, C.caribeL);
  return { luz: [x + 12 * s * d, y - 14 * s] };
}

// c_pecera(R, x, y, t, o): LA PECERA DE LA PAUSA DE LA LEY (unos 64 × 48 px de cristal sobre la mesa del estudio, con sus
// reflejos y el canto verdoso): agua con burbujas, arena, un alga, una piedra y un pececito que pasa; o.barco true: dentro,
// una MAQUETA DE NAVÍO DE GUERRA hundida (madera con cañoncitos) con su BANDERITA en un mástil que SIGUE ONDEANDO dentro
// del agua (o.bandera 'espana' por omisión); o.entra 0–1: la maqueta baja desde arriba y se posa en la arena con una nube.
// x, y = el centro de la base. Devuelve { fondo [x, y] (dónde se posa), borde [x0, y0, x1, y1] }.
export function c_pecera(R, x, y, t, o = {}) {
  R.rect(x - 32, y - 48, x + 32, y, C.caribe);
  return { fondo: [x, y - 6], borde: [x - 32, y - 48, x + 32, y] };
}

// ── G · Los tribunales, la mesa de las partes y la oficina de 1982 ───────────────────────────────────────────────
// tribunal(R, t, o): LAS SALAS DONDE SE DISCUTE EL SAN JOSÉ. o.luz 'dia' (por omisión) o 'noche'.
// o.encuadre:
//   'corte' (por omisión): LA SALA DE LA CORTE SUPREMA EN BOGOTÁ (2007): paneles de madera oscura, el ESTRADO alto con
//     las sillas de respaldo alto de los magistrados detrás de la mesa larga, el escudo de Colombia simplificado (el cóndor
//     y el escudo, sin letras) y la bandera en su asta, lámparas, ventanales altos con la luz de la sabana y los cerros
//     recortados, el público en bancos de madera (cabezas pequeñas), la mesa de las partes. Cámara 'general' (suelo y
//     160; el estrado en x 60–260, tablero y 104; libre x 40–270). Cámara 'cerca': LA MESA CON EL MAZO (otra composición,
//     el inserto sobre su mesa): el tablero de madera del estrado de cerca, el MAZO con su base, un expediente con su
//     cinta, una lámpara verde de banquero, una placa con un número; el centro libre (r.moneda) para la MONEDA DE ORO que
//     se parte en dos mitades iguales (c_moneda o.tipo 'mitad'); sitio para T.mano con el mazo.
//   'arbitraje': LA SALA DEL ARBITRAJE INTERNACIONAL (hoy): madera clara y paneles grises, ventanales con rascacielos
//     (recortados), el estrado con TRES SILLAS ALTAS DE ESPALDAS (respaldos de cuero que ocultan a los árbitros: como
//     mucho un codo o un papel), mesas largas para las dos partes llenas de CARPETAS que crecen (o.carpetas 0–1: las
//     pilas suben), micrófonos, pantallas, botellas y vasos de agua, un CABALLETE con el dibujo del montón (c_monton) y la
//     PUERTA doble de la sala (x 14–56). Cámara 'general' (suelo y 160, libre x 70–250; las sillas en x ≈ 130, 160, 190,
//     de espaldas, arriba en el estrado; el abogado con maletín junto al caballete x ≈ 240). Cámara 'cerca': LA MESA DE
//     LOS ABOGADOS Y EL CABALLETE (otra composición, desde un lado): la mesa en primer plano con las pilas de carpetas
//     (o.carpetas), un maletín abierto y los vasos, y el caballete con el dibujo (o.monton 0–1, que se encoge en
//     escalones); las tres sillas al fondo, de espaldas. Cámara 'sillas': LAS TRES SILLAS QUE ESPERAN (otra composición,
//     desde abajo y detrás): los tres respaldos altos llenan el cuadro contra la luz del ventanal, quietos, la mesa
//     vacía del estrado, un reloj de pared que avanza. Cámara 'puerta': LA PUERTA DE LA SALA desde dentro (otra
//     composición): la puerta doble de madera con sus herrajes, la última fila de sillas de espaldas, una planta;
//     o.puerta 0–1: entreabierta (la luz del pasillo y las SOMBRAS de dos visitantes que llaman) y se cierra con
//     suavidad. Cámara 'dos': DOS SALAS UNA JUNTO A OTRA (el cierre, los dos tribunales que deciden): dos salas cortadas
//     como una casa de muñecas (x 18–152 y 168–302, y 50–160), cada una con sus sillas altas de espaldas y las luces
//     encendidas (o.luces 0–1), de noche alrededor; nada en la zona de Atom.
// tribunalDelante(R, t, o): en 'corte' general, la barandilla de madera que separa al público, abajo; en 'arbitraje'
// general, el canto de la mesa de una parte (los abogados detrás asoman cabeza y hombros); en 'arbitraje' cerca, una
// carpeta y un vaso en la esquina. LLAMA A tribunalDelante DESPUÉS DE LOS ACTORES.
// Devuelve { suelo, libre, estrado [x0, x1, tablero], sillas [[x, y] ×3], mesa [x0, x1, tablero], detras, caballete
// [x, y] (el centro del dibujo), puerta [x0, x1, y], moneda [x, y], salas [[x0, y0, x1, y1] ×2] }.
// Modelos: tribunal() de th-comun.js (el juicio del 11) y tribunal() de te-comun.js.
const V_TRIBUNAL = {
  corte: { general: { col: ['#5a3a24', '#8a5e3a'], geo: { suelo: 160, libre: [40, 270], estrado: [60, 260, 104] } },
    cerca: { col: ['#5a3a24', '#2e5a3a'], geo: { suelo: 180, libre: [0, 0], moneda: [160, 110] } } },
  arbitraje: { general: { col: ['#c8bfa6', '#7a828c'], geo: { suelo: 160, libre: [70, 250], sillas: [[130, 84], [160, 84], [190, 84]], mesa: [60, 200, 136], detras: 148, caballete: [240, 100], puerta: [14, 56, 160] } },
    cerca: { col: ['#c8bfa6', '#5a3a24'], geo: { suelo: 170, libre: [20, 120], caballete: [210, 80], mesa: [0, 320, 140] } },
    sillas: { col: ['#e8eef0', '#5a2a22'], geo: { suelo: 180, libre: [0, 0], sillas: [[90, 120], [160, 116], [230, 120]] } },
    puerta: { col: ['#c8bfa6', '#5a3a24'], geo: { suelo: 160, libre: [30, 280], puerta: [120, 200, 160] } },
    dos: { col: ['#141a36', '#c8bfa6'], geo: { suelo: 156, libre: [0, 0], salas: [[18, 50, 152, 160], [168, 50, 302, 160]] } } },
};
export function tribunal(R, t, o = {}) { return esqueleto(R, t, V_TRIBUNAL, o, 'corte'); }
export function tribunalDelante(R, t, o = {}) {}

// c_monton(R, x, y, t, o): EL DIBUJO DEL MONTÓN DE MONEDAS ENORME (los veinte mil millones; SIN CIFRAS): en una hoja grande
// de papel (o.hoja, por omisión true; en el caballete del arbitraje), un montón de monedas de oro dibujado con su brillo y
// sus sombras; x, y = el centro de abajo del montón. o.tam 0–1 (se encoge: 1 = toda la hoja, 0,1 = unas pocas; la escena
// lo baja en escalones), o.globo 0–1 (sj-cuanto, sobre la carta y sin hoja: se DESINFLA COMO UN GLOBO, con arrugas y un
// silbido visual, hasta quedarse en o.cofres cofres de verdad, c_cofre). Devuelve { cima [x, y] }.
export function c_monton(R, x, y, t, o = {}) {
  const s = 40 * (o.tam ?? 1) * (1 - 0.8 * (o.globo ?? 0));
  if (o.hoja !== false) R.rect(x - 44, y - 64, x + 44, y + 6, C.porcelana);
  R.poligono([[x - s, y], [x + s, y], [x, y - s * 1.2]], C.oro);
  return { cima: [x, y - s * 1.2] };
}

// partes(R, t, o): DONDE SE SIENTAN LAS PARTES. o.encuadre:
//   'mesa' (por omisión): LA MESA LARGA DE LAS PARTES, en una sala neutra y elegante (paneles, una lámpara de araña, un
//     ventanal con el mar y el cielo, un mapa antiguo enmarcado en la pared, alfombra): una mesa larga de madera noble con
//     tapete verde, carpetas y vasos, y las CUATRO BANDERITAS de las partes repartidas a lo largo (c_banderita 'colombia',
//     'espana', 'empresa' — el maletín — y 'andino', en r.banderas). o.objetos true: junto a la de España, UN ANCLA y UNA
//     CORONA DE FLORES sobre un cuenco de agua; junto al tejido andino, una roca con una VETA DE PLATA y un pico de minero
//     (sj-tribunal). Cámara 'general' (la mesa de frente: tablero y 128 en x 30–290; Atom de pie EN MEDIO DE LA MESA, sobre
//     el tablero, como en la carta; no hay nadie sentado: las partes son las banderitas). Cámara 'cerca': LA MESA DESDE UN
//     EXTREMO (otra composición, en perspectiva a lo largo): la mesa fuga hacia el fondo con las banderitas en fila, el
//     centro libre (r.tarta) para la tarta del gag (c_gag 'tarta') y la moneda que gira; tablero y 140.
//   'oficina': UNA OFICINA DE INVERSORES DE ESTADOS UNIDOS a principios de los ochenta (1982–1983): moqueta, paneles de
//     madera, un ventanal con rascacielos y cielo (recortado), un escritorio grande con lámpara, teléfono de teclas y
//     máquina de escribir, archivadores, una planta, un perchero, y un caballete con una GRÁFICA DE TARTA (o.tarta 0–1: la
//     porción pasa de la mitad a una rebanada fina; sin letras, con «%» y números si acaso). Cámara 'general' (suelo y
//     158; el escritorio en x 120–220 en partesDelante: el dueño detrás asoma cabeza y hombros, pies en y 146; la gráfica
//     en x ≈ 60, y 90). Cámara 'cerca': EL ESCRITORIO DE CERCA (otra composición, el inserto sobre su mesa): el tablero
//     con la CARPETA con su SELLO DE LACRE (o.abierta 0–1: se abre y dentro hay un mapa con una cruz y NINGÚN GALEÓN
//     dibujado), un portaminas, una taza, el teléfono; sitio para T.mano (la carpeta pasa de mano en mano) y para Atom de
//     pie sobre el tablero; a los lados, la banderita de Colombia y el maletín (c_banderita a escala 2) que señalan.
// partesDelante(R, t, o): en 'mesa' general, el canto de delante de la mesa; en 'oficina' general, EL ESCRITORIO (el
// dueño, detrás). LLAMA A partesDelante DESPUÉS DE LOS ACTORES.
// Devuelve { suelo, libre, mesa [x0, x1, tablero], banderas [[x, y] ×4] (colombia, espana, empresa, andino), tarta
// [x, y], escritorio [x0, x1, tablero], detras, carpeta [x, y], grafica [x, y] }.
const V_PARTES = {
  mesa: { general: { col: ['#c8bfa6', '#2e5a3a'], geo: { suelo: 128, libre: [130, 190], mesa: [30, 290, 128], banderas: [[60, 126], [110, 126], [210, 126], [260, 126]] } },
    cerca: { col: ['#c8bfa6', '#2e5a3a'], geo: { suelo: 140, libre: [120, 200], mesa: [0, 320, 140], tarta: [160, 138], banderas: [[40, 150], [90, 128], [230, 128], [280, 150]] } } },
  oficina: { general: { col: ['#c8bfa6', '#7a5424'], geo: { suelo: 158, libre: [30, 110], escritorio: [120, 220, 128], detras: 146, grafica: [60, 90] } },
    cerca: { col: ['#8a5e3a', '#5a3a24'], geo: { suelo: 150, libre: [200, 280], carpeta: [150, 120] } } },
};
export function partes(R, t, o = {}) { return esqueleto(R, t, V_PARTES, o, 'mesa'); }
export function partesDelante(R, t, o = {}) {}

// c_banderita(R, x, y, t, o): UNA BANDERITA DE MESA en su mástil con peana (unos 14 px de alto; la tela de 9 × 6 que
// ondea con t; x, y = la base de la peana, con su sombra). o.parte 'colombia' (amarilla, azul y roja, la amarilla el
// doble de ancha) | 'espana' (roja, amarilla y roja, con un escudito simplificado sin letras) | 'empresa' (NO es una
// bandera: un MALETÍN de cuero marrón con su asa y sus cierres dorados, en su peana) | 'andino' (un TEJIDO ANDINO, un
// aguayo de rayas y rombos de colores: rojo, verde, amarillo, morado y blanco). o.escala (1 | 2), o.inclina −1..1 (se
// estira hacia un lado, las partes que alargan la mano hacia la moneda del gancho), o.cae 0–1, o.llama 0–1 (golpecitos:
// llama a la puerta). Devuelve { punta [x, y] }.
export function c_banderita(R, x, y, t, o = {}) {
  const s = o.escala ?? 1;
  R.linea(x, y, x, y - 14 * s, C.hierro);
  R.rect(x + 1, y - 14 * s, x + 9 * s, y - 8 * s, { colombia: C.colAmarillo, espana: C.espRojo, empresa: C.nogal, andino: C.borgona }[o.parte] ?? C.colAmarillo);
  return { punta: [x, y - 14 * s] };
}

// c_libro(R, x, y, t, o): EL LIBRO GRUESO DE LA PAUSA DE LA LEY (unos 50 × 36 px abierto sobre la mesa del estudio; x, y =
// el centro del lomo abajo): tapas de tela azul con el SÍMBOLO DE LA UNESCO dorado (el templo de columnas, SIN LETRAS),
// los cantos de las páginas, renglones sin letras, un marcapáginas de cinta roja; o.cierra 0–1: la tapa gira y se cierra
// SUAVEMENTE (la mano que intentaba coger la moneda, que pinta la escena debajo, queda tapada sin golpe: un gag amable).
// Devuelve { tapa [x0, y0, x1, y1] (lo que tapa al cerrarse) }.
export function c_libro(R, x, y, t, o = {}) {
  R.rect(x - 25, y - 18, x + 25, y, C.colAzul);
  return { tapa: [x - 25, y - 18, x + 25, y] };
}

// ── H · Cartagena hoy ────────────────────────────────────────────────────────────────────────────────────────────
// cartagenaHoy(R, t, o): CARTAGENA DE INDIAS HOY (2015–2025). o.luz 'dia' (por omisión) o 'tarde'.
// o.encuadre:
//   'anuncio' (por omisión): LA BASE NAVAL, diciembre de 2015: el muelle con un BUQUE GRIS de la Armada atracado detrás
//     (solo números en el casco), banderas de Colombia en sus mástiles, una carpa blanca, el ATRIL con su ramillete de
//     MICRÓFONOS (x ≈ 160, suelo 152), filas de sillas con gente pequeña, trípodes con CÁMARAS de televisión y fotógrafos
//     (o.flashes 0–1: destellos que saltan), y al fondo, al otro lado de la bahía, LOS RASCACIELOS DE BOCAGRANDE, palmeras,
//     pelícanos, un velero, el cielo con nubes de tres tonos. Cámara 'general' (suelo y 152; libre x 40–260). Cámara
//     'cerca': DESDE DETRÁS DE LAS CÁMARAS (otra composición): en primer plano las cámaras de televisión y las cabezas y
//     manos de los fotógrafos con sus flashes (cartagenaHoyDelante, abajo y a los lados, sin tapar el atril), y en el
//     centro el atril con los micrófonos y la bandera detrás; el presidente de perfil (la escena; suelo y 150, x ≈ 160).
//   'lab': EL LABORATORIO DE CONSERVACIÓN (2025): azulejos blancos con juntas, mesas de acero con brillos, EL TANQUE de
//     agua con el CAÑÓN DE BRONCE dentro (c_canon 'tanque'; burbujas, los reflejos del agua que bailan en el techo y la
//     pared), una BANDEJA con LA TAZA CHINA, FRAGMENTOS de porcelana, TRES MONEDAS y UN TROZO DE CUERDA, lupas de brazo
//     con su luz, un microscopio, estanterías con frascos, una PANTALLA grande en la pared (o.pantalla 'pecio': el vídeo
//     del ROV sobre el pecio, 2022, con unos chibis que lo miran; 'nada': apagada), una ventana con la bahía. Cámara
//     'general' (suelo y 158; el tanque en x 30–150, y 100–156; la bandeja en x 180–260, tablero y 132; la técnica con la
//     lupa en x ≈ 210; la pantalla en x 170–262, y 46–100). Cámara 'cerca': LA BANDEJA DE CERCA (otra composición, el
//     inserto sobre la mesa de acero): la taza, los fragmentos, las tres monedas (c_moneda) y la cuerda, cada uno con su
//     etiqueta con NÚMERO, la lupa de brazo con su luz (o.lupa [x, y]: sobre una moneda de oro de Lima, la del final de
//     sj-robot: el reborde, la cruz, SIN LETRAS legibles), guantes de nitrilo; sitio para T.mano con guante.
// cartagenaHoyDelante(R, t, o): en 'anuncio' cerca, las cámaras y los fotógrafos en primer plano; en 'anuncio' general,
// un trípode y un cable abajo a un lado; en 'lab' general, el canto de la mesa de acero de delante. LLAMA A
// cartagenaHoyDelante DESPUÉS DE LOS ACTORES.
// Devuelve { suelo, libre, atril [x, y], camaras [[x, y]…], tanque [x0, y0, x1, y1], bandeja [x0, y0, x1, y1], pantalla
// [x0, y0, x1, y1], lupa [x, y], monedas [[x, y] ×3], taza [x, y] }.
// Modelos: laboratorio() de mc-comun.js y de vm-comun.js; la base naval, por la cubierta de buque (grupo F).
const V_HOY = {
  anuncio: { general: { col: ['#9ad0f0', '#7a8490'], geo: { suelo: 152, libre: [40, 260], atril: [160, 152] } },
    cerca: { col: ['#9ad0f0', '#4a525c'], geo: { suelo: 150, libre: [120, 200], atril: [160, 150], camaras: [[40, 170], [280, 170]] } } },
  lab: { general: { col: ['#e8eef0', '#b8c0c8'], geo: { suelo: 158, libre: [150, 280], tanque: [30, 100, 150, 156], bandeja: [180, 128, 260, 134], pantalla: [170, 46, 262, 100] } },
    cerca: { col: ['#e8eef0', '#7a828c'], geo: { suelo: 180, libre: [0, 0], bandeja: [40, 70, 280, 160], monedas: [[150, 120], [175, 124], [200, 118]], taza: [90, 110], lupa: [175, 110] } } },
};
export function cartagenaHoy(R, t, o = {}) { return esqueleto(R, t, V_HOY, o, 'anuncio'); }
export function cartagenaHoyDelante(R, t, o = {}) {}

// c_moneda(R, x, y, t, o): UNA MONEDA DEL SAN JOSÉ (unos 8 px a escala 1; o.escala 3–6 para los insertos y las pausas;
// x, y = el centro). o.tipo 'oro' (por omisión: un ESCUDO DE ORO de Lima de 1707, macuquina de borde irregular, con la
// cruz de Jerusalén y los castillos y leones simplificados en relieve, SIN LETRAS legibles; un brillo que la recorre:
// o.brillo 0–1; el oro que brilla solo, sin que nadie lo frote) | 'plata' (un peso de plata limpio) | 'negra' (plata
// ENNEGRECIDA, negra gris con manchas) | 'terron' (varias monedas de plata negras pegadas en un terrón de concreción) |
// 'mitad' (o.parte 0–1: se parte en dos mitades iguales que se separan). o.gira true: gira sobre sí misma (se estrecha y
// se ensancha con su destello), la del gancho y el cierre que orbita a Atom como un electrón dorado (la órbita la pone la
// escena). o.sombra (su sombra en la mesa). Devuelve { r } (el radio a la escala pedida).
export function c_moneda(R, x, y, t, o = {}) {
  const r = Math.max(1, Math.round(4 * (o.escala ?? 1)));
  R.disco(x, y, r, { plata: C.plata, negra: C.plataNegra, terron: C.plataNegra }[o.tipo] ?? C.oro);
  return { r };
}

// c_taza(R, x, y, t, o): UNA TAZA CHINA de porcelana azul y blanca del siglo XVIII (blanca brillante con flores y ramas
// en azul cobalto, el borde fino; unos 10 px a escala 1, o.escala 3–4 en las pausas; x, y = la base). o.estado 'entera'
// (por omisión: casi nueva, con su brillo) | 'pecio' (con un poco de sedimento a un lado) | 'fragmentos' (tres o cuatro
// trozos con el dibujo azul). o.trasluz 0–1 (sj-oro: levantada al trasluz, deja pasar la luz por el borde y las GOTAS DE
// AGUA le resbalan por fuera sin entrar). Devuelve { asa [x, y], borde (y de la boca) }.
export function c_taza(R, x, y, t, o = {}) {
  const s = o.escala ?? 1;
  R.rect(x - 5 * s, y - 7 * s, x + 5 * s, y, C.porcelana); R.linea(x - 4 * s, y - 4 * s, x + 4 * s, y - 4 * s, C.cobalto);
  return { asa: [x + 6 * s, y - 4 * s], borde: y - 7 * s };
}
