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
// tribunal(R, t, o): LAS SALAS DONDE SE DISCUTE EL SAN JOSÉ, con el detalle del juicio del 11 (th-comun.js). o.luz 'dia'
// (por omisión) o 'noche' (en 'corte' general y en 'arbitraje' general: el ventanal de noche con la ciudad encendida, la
// sala más oscura y las lámparas con su halo; 'dos' es siempre de noche; las demás vistas, de día).
// o.encuadre:
//   'corte' (por omisión): LA SALA DE LA CORTE SUPREMA EN BOGOTÁ (2007). Cámara 'general': techo de casetones, la pared de
//     cuarterones de nogal oscuro con su moldura y su zócalo, el gran respaldo tallado con pilastras acanaladas, el
//     ESCUDO DE COLOMBIA simplificado y sin letras (el cóndor, los tres cuarteles con la granada, el gorro frigio y el mar
//     con dos barcos, y las banderas plegadas), cinco SILLONES de cuero granate capitoné con su copete tallado, el ESTRADO
//     (tablero en y 100, cuarterones y el medallón de la balanza; micrófonos, carpetas, un libro y la jarra) sobre su
//     tarima de dos escalones, la BANDERA de Colombia en su asta, que ondea, el ventanal de arco a la izquierda con los
//     CERROS de Bogotá y la iglesia blanca de Monserrate en lo alto, el teleférico, la ciudad de ladrillo al pie y las
//     nubes que pasan (de noche, estrellas y las luces de la ciudad), cortinas de terciopelo recogidas con su borla, dos
//     apliques con su halo, la puerta de los magistrados con el reloj encima, el parqué en espiga con la alfombra roja
//     y su greca de oro, las dos mesas de las partes, la luz del ventanal en el suelo con sus motas de polvo y el
//     PÚBLICO en dos filas de bancos a cada lado (uno se abanica, otro lee el periódico, otro da cabezadas).
//     o.detras(R, t): lo que asoma por encima del estrado (los magistrados, con los pies en r.detras = 110 y x en
//     r.asientos); el estrado se vuelve a pintar por delante. Cámara 'cerca': LA MESA CON EL MAZO (el inserto sobre su
//     mesa): la sala desenfocada detrás (el ventanal, el escudo, la bandera que ondea, los sillones con dos magistrados
//     en penumbra que se mueven, luces que brillan y alguien que cruza), el tablero de nogal pulido con sus vetas y el
//     reflejo de la ventana, la lámpara verde de banquero con su cadenita y su charco de luz, el expediente atado con su
//     cinta, una placa con un número (o.placa, por omisión '7'), el portaplumas y el tintero, un vaso de agua, el vade
//     de cuero verde con su filete de oro en el centro (r.moneda, libre para la MONEDA que se parte) y el TACO del mazo.
//     El mazo: o.golpe (segundos) lo levanta la mano del magistrado (la canónica, por el borde derecho) y da en el taco
//     justo en o.golpe (onda en la madera, líneas de golpe, el taco se hunde); sin o.golpe, el mazo descansa junto al
//     taco; o.mano false: sin la mano; o.mazo false: sin mazo (lo pinta la escena).
//   'arbitraje': LA SALA DEL ARBITRAJE INTERNACIONAL (hoy). Cámara 'general': techo de placas con la tira de luz, paredes
//     de listones de fresno y paneles grises, el VENTANAL con las torres de la ciudad (recortadas a su hueco), estores,
//     nubes de tres tonos, pájaros y algún avión; el estrado de fresno con el medallón de la balanza y TRES SILLAS ALTAS
//     DE ESPALDAS (cuero negro, en contraluz: no dejan ver a nadie; de vez en cuando asoma un codo, una hoja o un hombro),
//     micrófonos, dos pantallas (la videollamada con su recuadro que salta y un documento que corre), un reloj, la
//     PUERTA doble con su pictograma de salida, un ficus, la moqueta de losetas en perspectiva con el sol del ventanal,
//     las sillas de malla de los abogados, CAJAS DE ARCHIVO que se amontonan (o.carpetas 0–1) y el CABALLETE con el
//     dibujo del montón (c_monton: o.monton 0–1 es su tamaño, por omisión 1; o.despliega 0–1, el pliego que se
//     desenrolla, por omisión 1); o.carpetas 0–1 (por omisión 0,3) hace crecer las cajas y las pilas de las mesas.
//     Cámara 'cerca': LA MESA DE LOS ABOGADOS Y EL CABALLETE (desde un lado): el ventanal a la izquierda, el estrado y
//     las tres sillas al fondo, pequeñas y de espaldas, la mesa en primer plano en diagonal con las pilas de carpetas
//     (o.carpetas), el MALETÍN abierto con sus papeles, la botella y los vasos, y el caballete detrás con el dibujo
//     grande (o.monton, o.despliega); una secretaria cruza al fondo. Cámara 'sillas': LAS TRES SILLAS QUE ESPERAN (desde
//     abajo y detrás): los tres respaldos enormes, quietos, en contraluz delante del ventanal (rayos de sol y motas), las
//     torres, las nubes, un limpiacristales en su góndola que baja, palomas en el alféizar, el convector bajo la ventana,
//     un reloj que avanza deprisa en el pilar y la mesa del estrado vacía y pulida, con el reflejo de las sillas (es un
//     inserto: no hay suelo para los chibis). Cámara 'puerta': LA PUERTA DE LA SALA
//     desde dentro: la puerta doble de fresno con sus tiradores de acero, sus mirillas esmeriladas y su marco, los
//     apliques, los festones de luz de los focos en los listones, la rejilla del aire, un cuadro abstracto, el reloj, el
//     pictograma de la balanza, un banco, el perchero con un abrigo y un paraguas, el extintor, una planta y la fuente de
//     agua con sus burbujas. o.puerta 0–1 (por omisión 0): la hoja derecha se abre hacia dentro (1 = entreabierta): en el
//     hueco, a contraluz, las SILUETAS de los dos que llaman (uno con sombrero de ala ancha) y la luz del pasillo que entra
//     en cuña por la moqueta con sus SOMBRAS; cerrada, sus siluetas borrosas tras las mirillas esmeriladas y la sombra de
//     sus pies bajo la puerta (con o.llama o o.visitas). o.llama 0–1: llaman (la hoja tiembla, salen los arcos del golpe y,
//     abierta, la mano del segundo golpea). La escena cierra la puerta bajando o.puerta de 1 a 0. Cámara 'dos': DOS SALAS UNA JUNTO A OTRA, el cierre: un edificio cortado como
//     una casa de muñecas, de noche (cielo tramado, luna, estrellas que titilan, nubes, un avión, las torres de la ciudad
//     encendidas, la antena con su luz); la sala del arbitraje (fresno claro) y la otra (nogal y sillas de cuero verde),
//     cada una con su estrado, sus TRES SILLAS ALTAS DE ESPALDAS, sus mesas con carpetas, su ventana, su reloj y su
//     lámpara, y una pantalla con la balanza o el cuadro de un galeón; o.luces 0–1 (por omisión 1) las enciende (la
//     primera hacia 0,3 y la segunda hacia 0,6, con un parpadeo); abajo, alguien limpia en el piso de abajo.
// tribunalDelante(R, t, o): en 'corte' general, la barandilla torneada con su portillo, abajo; en 'arbitraje' general, las
// dos mesas de las partes (tablero en y 134, frente de fresno, patas) con las PILAS DE CARPETAS que crecen (o.carpetas),
// micrófonos, botellas, vasos y las tarjetas de cada parte (una franja amarilla, azul y roja, la de Colombia, y otra
// dorada, la de la empresa): los abogados detrás asoman cabeza y hombros (pies en r.detras); en 'arbitraje' cerca, la
// carpeta y el vaso de la esquina de la mesa; en 'arbitraje' puerta, la última fila de butacas de espaldas (una con un
// abrigo). LLAMA A tribunalDelante DESPUÉS DE LOS ACTORES, con las mismas opciones que tribunal.
// Devuelve { encuadre, camara, suelo, libre, … } con la geometría de cada vista (estrado [x0, x1, tablero], asientos,
// detras, mesas, sillas [[x, y] ×3] (el centro de cada respaldo), mesa [x0, x1, tablero], abogados (las x detrás de las
// mesas), caballete [x, y] (el centro del dibujo), monton [x, y] (la base del montón), puerta [x0, x1, y], moneda [x, y],
// taco, mazo, mano, salas [[x0, y0, x1, y1] ×2], luna…).
export function tribunal(R, t, o = {}) {
  const enc = o.encuadre === 'arbitraje' ? 'arbitraje' : 'corte', cam = o.camara ?? 'general';
  const f = enc === 'corte' ? (cam === 'cerca' ? h_corteCerca : h_corteGeneral)
    : ({ cerca: h_arbCerca, sillas: h_arbSillas, puerta: h_arbPuerta, dos: h_arbDos }[cam] ?? h_arbGeneral);
  const g = f(R, t, o);
  return { encuadre: enc, camara: enc === 'corte' ? (cam === 'cerca' ? 'cerca' : 'general') : (g.camara ?? cam), ...g };
}
// tribunalDelante(R, t, o): lo que va por delante de los personajes en cada sala (ver la cabecera de tribunal)
export function tribunalDelante(R, t, o = {}) {
  const enc = o.encuadre === 'arbitraje' ? 'arbitraje' : 'corte', cam = o.camara ?? 'general';
  if (enc === 'corte') { if (cam !== 'cerca') { if (o.luz === 'noche') h_aparteJ(R, [0, 159, 319, 179], () => h_barandillaCorte(R)); else h_barandillaCorte(R); } return; }
  if (cam === 'general') { if (o.luz === 'noche') h_aparteJ(R, [26, 96, 220, 162], () => h_mesasArbJ(R, t, o)); else h_mesasArbJ(R, t, o); }
  else if (cam === 'cerca') h_esquinaArbJ(R);
  else if (cam === 'puerta') h_filaArbJ(R);
}
// c_monton(R, x, y, t, o): EL DIBUJO DEL MONTÓN DE MONEDAS ENORME (los veinte mil millones; SIN CIFRAS); x, y = el centro de
// abajo del montón. o.hoja (por omisión true, salvo con o.globo): el pliego del rotafolios donde está dibujado (crema, con
// su rejilla azul tenue, la tira de arriba con sus agujeros, la sombra y la esquina doblada). El montón: monedas en filas
// alternas con su filo de luz, sombreado con luz por la izquierda y sombra a la derecha, el contorno de tinta, su sombra
// en el papel, unas monedas sueltas al pie, una de canto que rueda de un lado a otro y destellos que saltan. o.tam 0–1
// (se encoge: 1 = llena el pliego, 0 = unas pocas monedas; la escena lo baja en escalones): con o.tam < 1 queda en el
// papel el contorno borrado a lápiz del montón de antes (o.rastro false lo quita). o.escala (1 por omisión: pliego de
// 85 × 69 px). o.globo 0–1 (sj-cuanto, sobre la carta y sin pliego): SE DESINFLA COMO UN GLOBO: se redondea y brilla, tiembla,
// se arruga, silba (el aire que se escapa en rizos) y baja hasta quedarse en o.cofres (2) cofres de verdad (c_cofre),
// con la piel dorada arrugada a un lado. Todo con pset, linea, poligono y disco, así que respeta R.recorte (el caballete
// lo desenrolla así). Devuelve { cima [x, y], hoja [x0, y0, x1, y1] | null }.
export function c_monton(R, x, y, t, o = {}) {
  const e = o.escala ?? 1, tam = Math.max(0, Math.min(1, o.tam ?? 1)), g = Math.max(0, Math.min(1, o.globo ?? 0)), conHoja = o.hoja ?? !('globo' in o);
  const hoja = conHoja ? h_hojaJ(R, x, y, e) : null;
  if (g > 0) return { ...h_globoJ(R, x, y, t, e, g, o), hoja };
  const s = 0.12 + 0.88 * tam;
  if (conHoja && tam < 0.995 && o.rastro !== false) h_rastroJ(R, x, y, 34 * e, 46 * e);
  const top = h_pilaJ(R, x, y, 34 * e * s, 46 * e * s, t, e);
  return { cima: [x, top], hoja };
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
// partes(R, t, o): DONDE SE SIENTAN LAS PARTES. Cada fotograma pinta los 320 × 180. o.encuadre:
//   'mesa' (por omisión): LA SALA DE LAS PARTES, neutra y elegante: techo artesonado oscuro, cornisa con dentículos,
//     boiserie gris cálido pintada a brocha con paneles de filete dorado, un VENTANAL DE MEDIO PUNTO con clave y
//     parteluces (el mar Caribe: cielo tramado con nubes de tres tonos a tres velocidades, el sol, un cabo con su faro que
//     destella, una isla, un velero que cruza, gaviotas, el brillo del sol en el agua), cortinas azul pizarra con
//     alzapaños dorado que se mecen, una LÁMPARA DE ARAÑA con velas que tiemblan y cristales que destellan, un MAPA ANTIGUO
//     enmarcado (costas, rosa de los vientos, un barquito y una cartela, sin letras) con su lamparita, la puerta de nogal
//     de dos hojas con frontón, un cuadro de la cordillera nevada con su lamparita, una consola con jarrón de flores, una
//     palmera de interior en maceta de latón que se mece, parquet, alfombra granate con cenefa dorada y motas de polvo en
//     la luz del ventanal.
//     Cámara 'general' (la mesa de frente): la MESA LARGA de nogal con tapete verde (tablero de y 113, atrás, a y 127,
//     delante; x 30–290), filete de latón, faldón con cuarterones y patas torneadas; detrás, cuatro sillones de cuero
//     VACÍOS (las partes son las banderitas); en cada sitio un cartapacio, un vaso y un micrófono de cuello de cisne con su
//     piloto (se enciende por turnos); dos licoreras de cristal en sus posavasos de plata en los extremos. LAS CUATRO
//     BANDERITAS (c_banderita a o.escalaBanderas, 1,5 por omisión) en r.banderas. Atom va DE PIE SOBRE EL TABLERO en el
//     centro (suelo y 127, libre x 130–190: detrás le queda el mar del ventanal). o.objetos true (se pintan después de las
//     banderitas, en el canto de delante): junto a la de España (a su izquierda), UN ANCLA de hierro y UN CUENCO DE AGUA
//     con una CORONA DE FLORES (con su lazo rojo y amarillo) que flota y se mece con sus ondas; junto al tejido andino (a
//     su izquierda), una ROCA CON UNA VETA DE PLATA que destella y un PICO de minero apoyado.
//     Cámara 'cerca': LA MESA DESDE UN EXTREMO, en fuga (punto de fuga x 160, y 58): el tapete en perspectiva con su
//     filete de latón y el canto de nogal, al fondo la pared con el ventanal y la araña, las paredes laterales con
//     boiserie (el mapa antiguo en la izquierda, apliques), techo de casetones, alfombra con cenefa en fuga; seis sillones
//     vacíos en capitoné a los lados (los de cerca cortados por el borde); cartapacios y vasos en perspectiva, una
//     licorera al fondo y, en la cabecera de delante, el cartapacio de la presidencia, una pluma y una campanilla; las
//     cuatro banderitas (las de cerca a escala 2, las del fondo a 1,5, las telas hacia el centro); el centro LIBRE
//     (r.tarta) para la tarta del gag (c_gag 'tarta') y la moneda; tablero y 140 en el centro.
//   'oficina': UNA OFICINA DE INVERSORES DE ESTADOS UNIDOS, 1982–1983: techo de placas con un fluorescente que parpadea
//     de vez en cuando, paneles de nogal con ranuras, moqueta tostada, un VENTANAL con rascacielos (dos términos, ventanas
//     que se encienden, depósito de agua, antena con piloto rojo, un avión con su estela, pájaros, nubes de tres tonos) con
//     la persiana recogida y su cordón que se mece, un aparador debajo (globo terráqueo, archivadores de anillas, la
//     maqueta de un galeón), la puerta de cristal esmerilado del pasillo (pasa la sombra de alguien), un cuadro de un
//     galeón, un reloj de pared, la mesita con la MÁQUINA DE ESCRIBIR, archivadores metálicos con un potos, un perchero
//     con gabardina y paraguas, la papelera de rejilla con bolas de papel, el sillón de las visitas (tweed y patín
//     cromado) en primer plano a la derecha, y el CABALLETE con la GRÁFICA DE TARTA (o.tarta 0–1: la porción de la
//     empresa pasa de la mitad, 50 %, a una rebanada fina, 5 %; el número baja con ella; sin letras).
//     Cámara 'general': suelo y 158 (libre x 24–110, delante del caballete); el ESCRITORIO en x 116–224 va en
//     partesDelante (tablero de y 136, atrás, a 143; frente hasta y 160): el dueño detrás, pies en y 146 (asoman cabeza y
//     hombros); la gráfica en r.grafica (centro de la tarta x 61, y 84).
//     Cámara 'cerca': EL TABLERO DEL ESCRITORIO DE CERCA (otra composición, el inserto): la vade de piel verde, la CARPETA
//     con su cinta y su SELLO DE LACRE (o.abierta 0–1: la tapa gira hacia la izquierda, el lacre se parte, y dentro hay
//     UN MAPA CON UNA CRUZ y NINGÚN GALEÓN; en el revés de la tapa, el permiso con «1980»), el teléfono de teclas (un
//     piloto parpadea), el fichero giratorio que pasa fichas, la taza con vapor, el cenicero con su humo, el portaminas,
//     papeles; al fondo, desenfocados, los paneles, la lámpara y el ventanal. Sitio para T.mano delante de la carpeta y
//     para Atom de pie sobre el tablero (suelo y 150, libre x 212–268); a los lados, la banderita de Colombia y el
//     maletín (c_banderita a escala 2, con las telas hacia dentro).
// Banderitas (los dos encuadres): o.banderas false: no las pinta (las pone la escena en r.banderas); o.banderas
// { colombia: {…}, espana: {…}, empresa: {…}, andino: {…} }: opciones de c_banderita para cada una (inclina, cae,
// llama…; false quita esa). En 'oficina' cerca solo van colombia y empresa.
// partesDelante(R, t, o): en 'mesa' general, el canto de delante (filete de latón con un brillo que lo recorre, faldón y
// patas); en 'oficina' general, EL ESCRITORIO con la lámpara de banquero, el cenicero con su humo, el teléfono con su
// piloto, papeles y la placa (el dueño, detrás). En las 'cerca', nada. LLAMA A partesDelante DESPUÉS DE LOS ACTORES.
// Devuelve { encuadre, camara, suelo, libre, … }: mesa general { mesa [x0, x1, tablero], banderas [[x, y] ×4]
// (colombia, espana, empresa, andino), ventana [x0, y0, x1, y1], horizonte, sol, lampara, puerta, mapa, objetos { ancla,
// corona, veta, pico }, delante (y del suelo delante de la mesa) }; mesa cerca { mesa, tarta [x, y], banderas, ventana,
// lampara }; oficina general { escritorio [x0, x1, tablero], detras, grafica [x, y], tablon [x0, y0, x1, y1], ventana,
// puerta, maquina, caballete, papelera, sillon [x0, y0, x1, y1] (no poner a nadie ahí) }; oficina cerca { carpeta [x, y], carpetaRect [x0, y0, x1, y1], cruz [x, y] (el hueco
// sin galeón), permiso [x, y], banderas [[x, y] colombia, [x, y] empresa], telefono, taza }.
export function partes(R, t, o = {}) {
  const enc = o.encuadre === 'oficina' ? 'oficina' : 'mesa', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  if (enc === 'mesa') return cam === 'cerca' ? j_mesaCerca(R, t, o) : j_mesaGeneral(R, t, o);
  return cam === 'cerca' ? j_oficinaCerca(R, t, o) : j_oficinaGeneral(R, t, o);
}
export function partesDelante(R, t, o = {}) {
  const enc = o.encuadre === 'oficina' ? 'oficina' : 'mesa', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  if (cam !== 'general') return;
  if (enc === 'mesa') j_cantoMesaG(R, t);
  else j_escritorio(R, t);
}
// c_banderita(R, x, y, t, o): UNA BANDERITA DE MESA en su mástil de latón con remate de bola y peana de nogal (x, y = la
// base de la peana, con su sombra en la mesa). A escala 1 el mástil mide 16 px y la tela 11 × 8, que ondea con t (pliegues
// con luz y sombra). o.parte 'colombia' (amarilla, azul y roja: la amarilla, la mitad de alto) | 'espana' (roja,
// amarilla y roja, la amarilla el doble, con un escudito simplificado sin letras junto al mástil) | 'empresa' (NO es una
// bandera: un MALETÍN de cuero marrón con su asa, su solapa, sus costuras y sus cierres dorados, que lleva el mástil en
// lugar de la tela y destella de vez en cuando) | 'andino' (un AGUAYO, el tejido andino: franjas rojas, verdes,
// amarillas, moradas y blancas con rombos, y un fleco). o.escala (1 por omisión; 1,5 en la mesa general, 2 en las cerca
// y en las barcas; vale cualquier número), o.dir (1: la tela a la derecha del mástil; −1: a la izquierda), o.inclina
// −1..1 (el mástil se ladea hacia un lado: las partes que alargan la mano hacia la moneda del gancho), o.cae 0–1 (se cae
// hacia o.dir hasta quedar tumbada), o.llama 0–1 (golpecitos rápidos hacia o.dir: llama a la puerta).
// Devuelve { punta [x, y] (el remate), tela [x, y] (el centro de la tela) }.
export function c_banderita(R, x, y, t, o = {}) {
  const s = o.escala ?? 1, d = o.dir ?? 1, parte = o.parte ?? 'colombia', K = C.k;
  const L = Math.round(16 * s), W = Math.round(11 * s), H = Math.round(8 * s), base = Math.max(1, Math.round(2 * s)), extra = parte === 'empresa' ? Math.round(3 * s) : 0;
  const cae = o.cae ?? 0, llama = o.llama ?? 0, ce = cae <= 0 ? 0 : cae >= 1 ? 1 : cae * cae * (3 - 2 * cae);
  const th = (o.inclina ?? 0) * 0.5 + ce * (Math.PI / 2 - (o.inclina ?? 0) * 0.5 * d) * d + llama * 0.32 * Math.pow(Math.max(0, Math.sin(t * 13)), 3) * d;
  const ux = Math.sin(th), uy = -Math.cos(th), px = Math.cos(th), py = Math.sin(th);   // arriba por el mástil y a un lado
  const ox = x, oy = y - base;
  // la sombra en la mesa y la peana de nogal con su brillo
  const sl = Math.round(ce * L * d); for (let i = -Math.round(5 * s) + Math.min(0, sl); i <= Math.round(5 * s) + Math.max(0, sl); i++) j_velo(R, x + i, y + 1, K, 0.3);
  const pw = Math.max(2, Math.round(3.5 * s));
  R.rect(x - pw, y - base, x + pw, y, K); R.rect(x - pw + 1, y - base, x + pw - 1, y - 1, C.nogal); R.rect(x - pw + 1, y - base, x + pw - 1, y - base, C.nogalL); R.pset(x - pw + 1, y - 1, C.nogalL);
  // el dibujo de la tela (i: desde el mástil hacia fuera; j: desde arriba hacia abajo; −extra..0: el asa del maletín)
  const ola = (i) => (parte === 'empresa' ? Math.sin(t * 1.6) * 0.35 * i / W : Math.sin(t * 3.2 - i * 0.55 / s) * Math.min(1.3 * s, i * 0.16));
  const luzDe = (i) => (parte === 'empresa' ? 0 : Math.cos(t * 3.2 - i * 0.55 / s));
  const R0 = Math.ceil(L + W + 4 * s);
  for (let yy = Math.floor(oy - R0); yy <= Math.ceil(oy + R0); yy++) for (let xx = Math.floor(ox - R0); xx <= Math.ceil(ox + R0); xx++) {
    const rx = xx + 0.5 - ox, ry = yy + 0.5 - oy, u = rx * ux + ry * uy, v = (rx * px + ry * py) * d;
    // el mástil
    if (Math.abs(v) < Math.max(0.55, 0.5 * s) && u >= 0 && u <= L) { R.pset(xx, yy, v < 0 ? C.oroL : C.oroS); continue; }
    if (v < 0.5 || v > W + 0.5) continue;
    const i = Math.min(W - 1, Math.floor(v - 0.5)), top = L - 0.5 * s + ola(i), j = Math.floor(top - u);
    if (j < -extra || j >= H) continue;
    const c = j_tela(parte, i, j, W, H, s, t); if (c == null) continue;
    const l = luzDe(i); R.pset(xx, yy, l < -0.55 ? j_mez(c, K, 0.22) : l > 0.75 ? j_mez(c, C.blanco, 0.16) : c);
  }
  // el remate de bola
  const tx = ox + ux * (L + 0.8 * s), ty = oy + uy * (L + 0.8 * s); R.disco(tx, ty, Math.max(1, 1.2 * s), C.oro); R.pset(Math.round(tx - 0.5), Math.round(ty - 0.5), C.oroL);
  return { punta: [Math.round(tx), Math.round(ty)], tela: [Math.round(ox + ux * (L - H / 2) + px * d * W / 2), Math.round(oy + uy * (L - H / 2) + py * d * W / 2)] };
}
// c_libro(R, x, y, t, o): EL LIBRO GRUESO DE LA PAUSA DE LA LEY, abierto sobre la mesa (x, y = el centro del lomo, en el
// canto de delante, sobre la mesa; unos 56 × 36 px a escala 1). Abierto: tapas de tela azul con su trama que asoman
// alrededor, dos bloques de páginas color marfil que se curvan hacia el lomo (con su sombra), renglones sin letras y un
// recuadro con un dibujo, el grueso de las hojas en el canto de delante, la cabezada roja y dorada, el marcapáginas de
// cinta roja que cuelga y se mece, y la esquina de una hoja que tiembla con el aire. o.cierra 0–1: la mitad izquierda
// (tapa y hojas) se levanta, gira sobre el lomo y se posa SUAVEMENTE sobre la derecha (sin golpe): al pasar la
// vertical se ve la TAPA de fuera, azul con un filete dorado y el SÍMBOLO DE LA UNESCO en oro (el templo: frontón,
// arquitrabe, columnas y gradas; SIN LETRAS), que al quedar cerrada recorre un brillo. o.capa 'fondo' (solo la sombra
// y la mitad derecha, que no se mueve) | 'tapa' (solo la mitad que gira): la escena pinta la moneda y la mano entre
// las dos, y la tapa, al cerrarse, la tapa. o.escala (1 por omisión). Devuelve { tapa [x0, y0, x1, y1] (lo que cubre
// cerrado: la mitad derecha), pagina [x, y] (el centro de la página derecha, donde se posa la moneda), lomo [x, y] }.
export function c_libro(R, x, y, t, o = {}) {
  const s = o.escala ?? 1, W = Math.round(26 * s), D = Math.round(30 * s), th = Math.max(2, Math.round(3 * s)), K = C.k, capa = o.capa;
  const u = Math.max(0, Math.min(1, o.cierra ?? 0)), e = u * u * (3 - 2 * u), phi = e * Math.PI;
  const yF = y - th;   // el canto de delante de las hojas (la cara de arriba)
  const tela = [hex('#1e3a7a'), hex('#2a4a92'), hex('#162c5e')];
  const paginas = (lado) => (a, b) => {   // la cara de las hojas: marfil, renglones, el recuadro, la sombra del lomo
    const px = a * W, py = (1 - b) * D;
    if (px > W - 1.2 || py < 1 || py > D - 1.2) return hex('#d8ccae');
    if (px < 2.2) return px < 1.1 ? hex('#a89878') : hex('#c8bc9c');
    let c = px < 5 ? hex('#e8dcc0') : hex('#f4ecd8');
    const fila = Math.floor((py - 4) / (2.4 * s)), enR = py > 4 && py < D - 4 && ((py - 4) % (2.4 * s)) < 0.9 * Math.max(1, s * 0.8);
    if (lado < 0 && py > D * 0.5 && py < D * 0.82 && px > W * 0.3 && px < W * 0.78) { const bx = px > W * 0.31 && px < W * 0.77 && py > D * 0.51 && py < D * 0.81; return bx ? (Math.abs(py - D * 0.7 - Math.sin(px * 0.6) * 1.5) < 0.7 ? hex('#4a6a9a') : hex('#e4dcc4')) : hex('#8a7a5a'); }
    if (enR && px > 5 && px < W - 3 - (fila % 4 === 3 ? W * 0.4 : 0) && h(Math.floor(px / 3), fila, 596 + lado) > 0.08) c = hex('#a8a08c');
    return c;
  };
  const tapaFuera = (a, b) => {   // la tapa de fuera: tela azul con trama, filete dorado y el templo de la UNESCO
    const px = a * W, py = b * D;
    if (px > W - 1 || py < 0.8 || py > D - 0.8) return tela[2];
    let c = (Math.floor(px) + Math.floor(py)) % 3 === 0 ? tela[1] : tela[0];
    const bx = Math.min(px - 2, W - 2 - px, py - 2, D - 2 - py); if (bx > 0 && bx < 0.9) return hex('#c8a040');
    // el templo (de abajo arriba: gradas, columnas, arquitrabe y frontón)
    const cx = W * 0.52, qx = (px - cx) / W, qy = py / D;
    const oro = hex('#e0b440'), oroS = hex('#a8822a');
    if (qy > 0.22 && qy < 0.27 && Math.abs(qx) < 0.34) return qy < 0.245 ? oro : oroS;
    if (qy > 0.27 && qy < 0.31 && Math.abs(qx) < 0.3) return oroS;
    if (qy > 0.31 && qy < 0.6 && Math.abs(qx) < 0.27) { const col = ((qx + 0.27) / 0.54) * 5, f = col % 1; if (f < 0.55) return f < 0.2 ? hex('#f8e08a') : oro; return c; }
    if (qy > 0.6 && qy < 0.67 && Math.abs(qx) < 0.31) return qy > 0.635 ? oro : oroS;
    if (qy > 0.67 && qy < 0.84 && Math.abs(qx) < 0.31 * (1 - (qy - 0.67) / 0.17)) return Math.abs(qx) < 0.31 * (1 - (qy - 0.67) / 0.17) - 0.06 ? ((qy - 0.67) / 0.17 < 0.6 && Math.abs(qx) < 0.12 ? c : oroS) : oro;
    return c;
  };
  const tapaDentro = (a, b) => { const px = a * W, py = b * D; return px > W - 1 || py < 0.8 || py > D - 0.8 ? tela[2] : hex('#e8d8b0'); };
  // ── la mitad derecha (no se mueve) y la sombra ──
  if (capa !== 'tapa') {
    for (let i = -W - 3; i <= W + 4; i++) for (let j = 0; j <= Math.round(2 * s); j++) j_velo(R, x + i + 1, y + 1 + j, K, 0.32 - j * 0.08);
    // la tapa de atrás (asoma alrededor) y el grueso de las hojas en el canto de delante
    R.rect(x - 1, yF - D - 1, x + W + 1, y, K); R.rect(x, yF - D, x + W, y - 1, tela[0]); R.rect(x, y - 1, x + W, y - 1, tela[2]);
    for (let j = 0; j < th; j++) R.rect(x + 1, yF + j - 1, x + W - 1, yF + j - 1, j % 2 ? hex('#d8ccae') : hex('#f0e6d0'));
    j_volteo(R, x, yF - 1, W - 1, D - 2, 0, 1, 0.6, paginas(1), paginas(1), hex('#d8ccae'));
    // la esquina de una hoja que tiembla con el aire
    const tq = Math.max(0, Math.sin(t * 1.7)) * 2.5 * s; if (tq > 0.6) R.poligono([[x + W - 1, yF - D + 2], [x + W - 1 - Math.round(3 * s), yF - D + 2], [x + W - 1, yF - D + 2 + Math.round(3 * s) + Math.round(tq * 0.3)]], hex('#e4dcc4'));
    // la cabezada del lomo
    R.rect(x - 1, yF - D - 2, x + 1, yF - D - 1, hex('#c02a2a')); R.pset(x, yF - D - 2, hex('#e0b440'));
    R.rect(x - 1, y - 1, x + 1, y, hex('#c02a2a')); R.pset(x, y, hex('#e0b440'));
  }
  // ── la mitad que gira: abierta, a la izquierda; cerrada, encima de la derecha ──
  if (capa !== 'fondo') {
    const sube = Math.round(th * e);
    if (e === 0) { R.rect(x - W - 1, yF - D - 1, x, y, K); R.rect(x - W, yF - D, x, y - 1, tela[0]); R.rect(x - W, y - 1, x, y - 1, tela[2]); for (let j = 0; j < th; j++) R.rect(x - W + 1, yF + j - 1, x - 1, yF + j - 1, j % 2 ? hex('#d8ccae') : hex('#f0e6d0')); }
    j_volteo(R, x, yF - 1 - sube, W - 1, D - 2, phi, -1, 0.6, paginas(-1), tapaFuera, hex('#e8dcc0'));
    if (e >= 1) { R.rect(x - 1, yF - 1 - sube, x + W, yF - 1 - sube + th, K); for (let j = 1; j < th; j++) R.rect(x + 1, yF - 1 - sube + j, x + W - 1, yF - 1 - sube + j, j % 2 ? hex('#d8ccae') : hex('#f0e6d0')); R.rect(x, yF - 1 - sube, x + W, yF - 1 - sube, tela[2]);
      // el brillo que recorre el templo dorado
      const g = ((t * 0.5) % 2.2) * W * 1.4 - W * 0.3; for (let j = 0; j < D; j++) { const gx = Math.round(x + g - j * 0.5); for (let i = 0; i < 2; i++) { const X = gx + i, Y = yF - 2 - sube - j; if (X > x && X < x + W - 1) { const c = R.pget(X, Y); if (((c & 255) + ((c >> 8) & 255)) > 300) R.pset(X, Y, hex('#fff6d0')); } } } }
    // el marcapáginas de cinta roja que cuelga del lomo y se mece (con el libro abierto)
    if (e < 0.25) { const m = Math.sin(t * 1.4) * 1.5; for (let j = 0; j < Math.round(10 * s); j++) R.pset(Math.round(x - 1 + m * j / (10 * s)), y - Math.round(4 * s) + j, j % 3 ? hex('#c02a2a') : hex('#8e1a1a')); }
  }
  return { tapa: [x, Math.round(yF - D - th), x + W, y], pagina: [Math.round(x + W / 2), Math.round(yF - D / 2)], lomo: [x, y] };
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
// cartagenaHoy(R, t, o): CARTAGENA DE INDIAS HOY (2015–2025). o.luz 'dia' (por omisión) o 'tarde' (cielo de atardecer
// tramado de malva a naranja, sol bajo con su halo, el agua naranja y una luz cálida sobre todo lo fijo).
// o.encuadre:
//   'anuncio' (por omisión): LA BASE NAVAL, diciembre de 2015. Cámara 'general' (suelo y 152): de fondo, el cielo
//     tramado con nubes de tres tonos en tres alturas y a tres velocidades, una fila de PELÍCANOS que cruza planeando y
//     batiendo a ratos, y al otro lado de la bahía LOS RASCACIELOS DE BOCAGRANDE (dos filas de torres blancas, crema y de
//     cristal, con balcones, ventanas, azoteas y una grúa de obra; la playa, palmeritas y coches diminutos por la
//     avenida), el cerro de la Popa con su convento; la bahía con olas que corren, el reflejo de las torres que tiembla,
//     destellos, un VELERO y una LANCHA con su estela que cruzan; a la izquierda, atracado, EL BUQUE GRIS de la Armada
//     (casco con chapas, portillos, el ancla, el número 54 en blanco —solo cifras—, el cañón de proa, el puente con sus
//     cristales, la chimenea que humea, el mástil con el RADAR QUE GIRA, la neumática naranja, las balsas), empavesado
//     con banderitas de señales que aletean, la bandera de Colombia en el pico y en el asta de proa, MARINEROS DE BLANCO
//     cubriendo la borda (uno saluda a ratos) y la pasarela al muelle; el muelle con bolardos, estachas y la raya
//     amarilla; un pilote con un pelícano posado que gira la cabeza y abre el buche; la plaza de losas de hormigón en
//     fuga, con manchas y juntas; LA CARPA blanca de picos con su faldón de festones, los mástiles con sacos de arena, dos
//     focos, el panel azul marino del fondo con el ANCLA dorada entre laureles y la franja tricolor, DOS BANDERAS DE
//     COLOMBIA que ondean, la alfombra azul; a la derecha, la tarima de prensa con dos cámaras de televisión en trípode
//     (el piloto rojo parpadea) y una palmera que se mece. Libre para los personajes: x 30–112 y 186–262 (suelo 152); el
//     orador, de perfil junto al atril (a su izquierda, mirando a los micrófonos): R.actor(…, geo.orador[0], 152, t,
//     { dir: 1, habla: true }) (x 140; el atril, en x 158–178). Cámara 'cerca' (suelo y
//     150): DESDE DETRÁS DE LAS CÁMARAS, dentro de la carpa: el techo de lona con sus costuras y la cercha de aluminio
//     con dos focos (sus haces con polvo que flota), el panel azul marino grande con el ancla dorada entre laureles y la
//     franja tricolor detrás de la cabeza del orador, dos banderas de Colombia en sus mástiles de punta dorada, a la
//     izquierda el costado gris del buque muy cerca (chapas soldadas, portillos, el 54 grande, un salvavidas, la
//     barandilla) con el agua que se mueve, y a la derecha la bahía con los rascacielos, nubes, pelícanos, la palmera y un
//     pelícano en el bolardo; la alfombra azul con cables y cinta. El orador: R.actor(…, geo.orador[0], 150, …) (x 142).
//     o.flashes 0–1 (los dos): destellos de los fotógrafos que saltan (más cuanto más alto), en geo.flashes o en
//     o.flashPos [[x, y]…]; los pinta cartagenaHoyDelante (van por encima de todo).
//   'lab': EL LABORATORIO DE CONSERVACIÓN (2025). Cámara 'general' (suelo y 158): techo de placas con paneles de luz;
//     pared de AZULEJO blanco con juntas y una cenefa de azulejo azul; LOS REFLEJOS DEL AGUA DEL TANQUE QUE BAILAN en el
//     techo y en la pared; a la izquierda una ventana con persiana a la bahía (cielo con nubes, las torres de Bocagrande,
//     el agua con destellos, una lancha, pelícanos); el carril del polipasto con su cadena y el gancho con la eslinga
//     amarilla que se mecen sobre EL TANQUE (x 30–150, y 108–156: marco de acero con tornillos, cristal con reflejos,
//     agua turquesa con su superficie que ondea, burbujas del difusor, la red de luz en el fondo, el sensor con su
//     pantallita de cifras y la etiqueta) con EL CAÑÓN DE BRONCE dentro (c_canon 'tanque' en geo.canon) sobre dos calzos;
//     un plano técnico del cañón enmarcado (dibujo y cotas, solo números), el reloj, el extintor con su pictograma, la
//     PANTALLA grande (x 170–262, y 46–100) con o.pantalla 'pecio' (por omisión: el vídeo del ROV de 2022: el fondo con
//     el cañón, las monedas que brillan y una taza, los focos que barren, la nieve marina, cifras de profundidad y el
//     punto rojo que parpadea) o 'nada' (apagada, con su reflejo y el piloto); la estantería de acero con frascos, cajas,
//     guantes y un registrador que parpadea; el suelo de resina brillante en fuga con reflejos, un charco y la raya
//     amarilla alrededor del tanque. LA MESA DE ACERO va en cartagenaHoyDelante (o.mesa false: sin mesa, para que la gente
//     se ponga delante de la pantalla): el tablero (x 176–268, y 138–144) con la BANDEJA (la taza, los fragmentos, las tres
//     monedas, la cuerda y sus etiquetitas), el microscopio, la LUPA DE BRAZO con su luz y la conservadora DETRÁS (pies en
//     geo.detras 146, x 196–228: asoman cabeza y hombros). Cámara 'cerca': LA BANDEJA DE CERCA, a vista de pájaro (el
//     inserto sobre la mesa de acero cepillado, con los reflejos del agua que pasan por el metal): la bandeja esmaltada
//     (x 40–280, y 64–162) con LA TAZA china (1), los FRAGMENTOS (2), TRES MONEDAS (3, 4, 5: oro, plata negra, oro) y LA
//     CUERDA mojada (6), cada uno con su etiqueta con NÚMERO; fuera, los guantes de nitrilo azules, la escala de medir, el
//     pincel, las pinzas, bolsitas de muestras y el cuaderno; LA LUPA DE BRAZO con su aro de luces encendido y su lente que
//     AUMENTA LA MONEDA DE ORO DE LIMA de debajo (la cruz y los cuarteles, sin letras), su charco de luz y su sombra
//     (o.lupa [x, y] mueve la lupa; o.lupaDelante true: la pinta cartagenaHoyDelante, por encima de la mano). Sitio para
//     T.mano con guante: geo.mano (entra por la derecha).
// cartagenaHoyDelante(R, t, o): en 'anuncio' general, EL ATRIL con su ramillete de micrófonos, la cámara grande en su
// trípode con el cable abajo a la izquierda y la primera fila del público de espaldas abajo (o.publico false la quita;
// uno gira la cabeza, otro levanta el móvil); en 'anuncio' cerca, el atril, las dos cámaras de televisión en sus trípodes
// en las esquinas de abajo y dos fotógrafos de espaldas que levantan la cámara con su flash (sin tapar el atril ni al
// orador); en los dos, los flashes (o.flashes); en 'lab' general, LA MESA DE ACERO con todo lo de encima. LLAMA A
// cartagenaHoyDelante DESPUÉS DE LOS ACTORES.
// Devuelve { encuadre, camara, suelo, libre, … }: en 'anuncio', atril [x, suelo] (su centro), orador [x, suelo] (la x de
// R.actor), camaras [[x, suelo]…], flashes [[x, y]…], horizonte, publico y carpa [x0, y0, x1, y1] (general); en 'lab'
// general, libre2, tanque [x0, y0, x1, y1], canon [x, y] (el centro del tubo), pantalla y ventana [x0, y0, x1, y1], mesa
// [x0, tablero, x1, suelo], bandeja, detras (146: los pies de quien está detrás de la mesa), conservadora [x, suelo] (la x
// de R.actor), lupa, monedas, taza; en 'lab' cerca, bandeja, taza [x, base], fragmentos, monedas [[x, y] ×3], cuerda, lupa,
// etiquetas [[x, y, número]…] y mano [x, y] (el sitio para T.mano con guante, que entra por la derecha).
export function cartagenaHoy(R, t, o = {}) {
  const enc = o.encuadre === 'lab' ? 'lab' : 'anuncio', cam = o.camara === 'cerca' ? 'cerca' : 'general', luz = o.luz === 'tarde' ? 'tarde' : 'dia';
  const L = I_LUZ[luz];
  let g;
  if (enc === 'anuncio') g = cam === 'cerca' ? i_anuncioCerca(R, t, o, L, luz) : i_anuncioGeneral(R, t, o, L, luz);
  else g = cam === 'cerca' ? i_labCerca(R, t, o, L, luz) : i_labGeneral(R, t, o, L, luz);
  return { encuadre: enc, camara: cam, ...g };
}
export function cartagenaHoyDelante(R, t, o = {}) {
  const enc = o.encuadre === 'lab' ? 'lab' : 'anuncio', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  if (enc === 'anuncio') {
    if (cam === 'general') { if (o.publico !== false) i_publico(R, t, 52, 330, 167); i_atril(R, t, 168, 152); i_camaraTV(R, 14, 1, t, 179); }
    else { i_atril(R, t, 170, 150); i_prensaCerca(R, t); }
    i_flashes(R, t, o.flashes ?? 0, o.flashPos ?? (cam === 'cerca' ? I_FLASH_CERCA : I_FLASH_GENERAL));
  } else if (cam === 'general') { if (o.mesa !== false) i_mesaLab(R, t, o); }
  else if (o.lupaDelante) i_lupaBrazo(R, t, ...(o.lupa ?? I_LC.lupa), i_monedasLC(t));
}
// c_moneda(R, x, y, t, o): UNA MONEDA DEL SAN JOSÉ (unos 8 px a escala 1; o.escala 3–6 para los insertos y las pausas;
// x, y = el centro). Pintada píxel a píxel con la luz de arriba a la izquierda: el cospel de MACUQUINA de borde irregular
// (cada o.semilla, otro recorte), el canto oscuro, la gráfila de puntos, una leyenda de rayitas y puntos (NO son letras)
// y el relieve con su luz y su sombra: o.cara 0 (por omisión) LA CRUZ DE JERUSALÉN potenzada con CASTILLOS y LEONES en
// los cuarteles; o.cara 1 el ESCUDO CORONADO. o.tipo 'oro' (por omisión: un escudo de oro de Lima de 1707 que BRILLA
// SOLO: una chispa de cuatro puntas salta en su borde cada pocos segundos y su mancha de luz) | 'plata' (un peso limpio)
// | 'negra' (plata ENNEGRECIDA: negro y gris con manchas verdosas y pardas, el dibujo apenas se ve) | 'terron' (un TERRÓN:
// un rollo de seis monedas negras soldadas de canto y una suelta de plano, sobre su costra gris parda con granos y
// conchitas que las une y les tapa algún trozo; unos 20 px de ancho a escala 1) | 'mitad'
// (o.parte 0–1: se parte por un corte en zigzag en DOS MITADES IGUALES que se separan; el corte, de metal nuevo y claro;
// o.metal 'oro' por omisión o 'plata'). o.brillo 0–1: un destello en diagonal la recorre. o.gira true: GIRA sobre sí misma
// (se estrecha hasta el canto estriado, cambia de cara y se ensancha, con su chispa de frente; o.vel en rad/s, por
// omisión 3,2, y o.fase): la del gancho y el cierre que orbita a Atom como un electrón dorado (la órbita la pone la
// escena). o.inclina 0–1: tumbada en la mesa y vista en escorzo (la altura se aplasta y asoma el canto por debajo).
// o.ancho 0–1: estrechada de lado (sin girar). o.sombra: su sombra en la mesa. o.chispa false: sin la chispa del oro.
// Devuelve { r, rx, ry } (el radio a la escala pedida y los semiejes que se ven).
export function c_moneda(R, x, y, t, o = {}) {
  const s = o.escala ?? 1, r = Math.max(2, 4 * s), tipo = o.tipo ?? 'oro';
  if (tipo === 'terron') return i_terron(R, x, y, t, s, o);
  let an = o.ancho ?? 1, cara = o.cara ?? 0;
  if (o.gira) { const c = Math.cos(t * (o.vel ?? 3.2) + (o.fase ?? 0)); an = Math.abs(c); cara = c < 0 ? 1 - cara : cara; }
  const P = I_METAL[tipo === 'mitad' ? (o.metal ?? 'oro') : tipo] ?? I_METAL.oro, inc = o.inclina ?? 1, sem = o.semilla ?? 3;
  const rx = Math.max(0.8, r * an), ry = r * inc, br = o.brillo ?? -1, parte = tipo === 'mitad' ? Math.max(0, Math.min(1, o.parte ?? 0)) : 0;
  if (o.sombra) i_sombra(R, x + r * 0.3, y + ry * 0.4 + s * 0.6, rx * 1.02, ry * 0.95, 0.32);
  // el canto que asoma por debajo cuando está tumbada (o al girar, de lado)
  const grosor = inc < 0.98 ? Math.max(1, Math.round(s * 0.7 * (1 - inc) * 2.2)) : 0;
  const corte = (v) => 0.05 * Math.sin(v * 9 + sem) + 0.035 * Math.sin(v * 23);
  for (const lado of parte > 0 ? [-1, 1] : [0]) {
    const off = lado * parte * r * 0.95, caida = parte * s * 0.8 * Math.abs(lado) * (lado < 0 ? 1 : 0.6);
    for (let py = Math.floor(y - ry - 2); py <= Math.ceil(y + ry + grosor + 2 + caida); py++) for (let px = Math.floor(x - rx - 2 + off); px <= Math.ceil(x + rx + 2 + off); px++) {
      let u = (px + 0.5 - x - off) / rx, v = (py + 0.5 - y - caida) / ry, canto = false;
      if (grosor && !i_dentroMoneda(u, v, sem)) { v = (py + 0.5 - y - caida - grosor) / ry; if (!i_dentroMoneda(u, v, sem) || v < 0) continue; canto = true; }
      if (lado && (lado < 0 ? u > corte(v) : u <= corte(v))) continue;
      let c;
      if (canto) c = (Math.floor((u + 2) * r * 1.2) % 2) ? P.c[1] : P.c[0];
      else c = i_monedaPix(u, v, P, cara, r * Math.max(an, 0.3), an, sem, br, py, px);
      if (c == null) continue;
      if (lado && Math.abs(u - corte(v)) * rx < 1.2) c = P.c[5];
      R.pset(px, py, c);
    }
  }
  // la chispa: el oro brilla solo (cada pocos segundos una estrella de cuatro puntas en su borde)
  if (P.chispa && o.chispa !== false && parte === 0) { const per = 2.6, f = ((t + x * 0.013 + sem * 0.4) % per) / 0.55; const fr = o.gira ? (an > 0.93 ? 1 - Math.abs(an - 0.965) / 0.035 : 0) : f < 1 ? Math.sin(f * Math.PI) : 0;
    if (fr > 0.05) { const cx = Math.round(x - rx * 0.45), cy = Math.round(y - ry * 0.5), Lr = Math.round((1 + s * 0.9) * fr);
      for (let i = -Lr; i <= Lr; i++) { R.pset(cx + i, cy, Math.abs(i) <= Lr / 2 ? C.blanco : P.c[5]); R.pset(cx, cy + i, Math.abs(i) <= Lr / 2 ? C.blanco : P.c[5]); }
      if (s >= 2) for (let i = -1; i <= 1; i++) { R.pset(cx + i, cy + i, P.c[5]); R.pset(cx + i, cy - i, P.c[5]); } } }
  return { r, rx, ry };
}
// c_taza(R, x, y, t, o): UNA TAZA CHINA de porcelana azul y blanca de época Kangxi (unos 10 px de ancho a escala 1,
// o.escala 3–4 en las pausas; x, y = la base): un cuenco de té sin asa (o.asa true le pone una), el pie anillado de
// bizcocho, la porcelana blanca con luz a la izquierda, sombra azulada a la derecha y la raya de brillo; la decoración en
// AZUL COBALTO pintada alrededor (doble filete bajo el borde y sobre el pie, flores de peonía con su contorno y su aguada,
// ramas y hojas), que gira con o.giro (radianes); la boca en elipse con la pared de dentro y su filete. o.estado 'entera'
// (por omisión: casi nueva, con su brillo) | 'pecio' (sedimento gris a un lado y unos tubitos de gusano, el brillo
// apagado) | 'fragmentos' (cuatro trozos planos con el dibujo azul, el canto de bizcocho y su sombra; uno es del borde).
// o.trasluz 0–1 (sj-oro: levantada al trasluz: un halo cálido detrás, la luz pasa por el borde fino y por la pared, el
// azul se aclara, y las GOTAS DE AGUA LE RESBALAN por fuera con su reguero brillante y caen por el pie, sin entrar);
// o.gotas true: las gotas sin el trasluz (o.fase las desfasa). o.sombra false: sin sombra en la mesa. Devuelve { asa [x, y] (por dónde se
// coge: el costado derecho), borde (y de la boca), ancho (el semiancho de la boca), piezas (en 'fragmentos') }.
export function c_taza(R, x, y, t, o = {}) {
  const s = o.escala ?? 1, est = o.estado ?? 'entera';
  if (est === 'fragmentos') return i_fragmentos(R, x, y, s, o);
  const W = 5.2 * s, H = 7 * s, F = 2.6 * s, tr = Math.max(0, Math.min(1, o.trasluz ?? 0)), gir = o.giro ?? 0, pecio = est === 'pecio';
  const yb = Math.round(y), yt = Math.round(y - H), ry = Math.max(1, W * 0.3);
  const hw = (f) => f < 0.12 ? F : F + (W - F) * Math.pow((f - 0.12) / 0.88, 0.6);
  if (tr > 0) { i_aclara(R, x, y - H * 0.55, W * 2.7, tr * 0.85, hex('#fff2c8'), H * 1.5); i_aclara(R, x, y - H * 0.7, W * 1.4, tr * 0.6, hex('#fffbe8'), H * 0.8); }
  if (o.sombra !== false && tr === 0) i_sombra(R, x + s * 1.2, y + 0.5, W * 0.95, Math.max(1, s * 1.1), 0.3);
  // el asa (si la lleva), por detrás del cuerpo
  if (o.asa) for (let a = 0; a < Math.PI * 2; a += 0.08) { const px = Math.round(x + W * 0.95 + Math.cos(a) * 1.6 * s), py = Math.round(y - H * 0.55 + Math.sin(a) * 1.9 * s); R.pset(px, py, a > Math.PI ? hex('#f4f6fa') : hex('#c4d0e0')); }
  for (let py = yt; py <= yb; py++) {
    const f = (yb - py) / H, w = hw(f);
    for (let px = Math.round(x - w); px <= Math.round(x + w); px++) { const sx = (px + 0.5 - x) / w; if (Math.abs(sx) > 1) continue;
      const phi = Math.asin(sx); let c = i_porcelana(phi, f, s, gir, tr, pecio, px, py, f < 0.06); if (tr > 0 && Math.abs(sx) > 0.84) c = i_mez(c, hex('#ffeab0'), tr * 0.65); R.pset(px, py, c); }
  }
  // la boca: la pared de dentro (clara arriba, en sombra abajo), su filete azul y el borde fino
  for (let py = Math.floor(yt - ry); py <= Math.ceil(yt + ry); py++) for (let px = Math.floor(x - W); px <= Math.ceil(x + W); px++) {
    const e = ((px + 0.5 - x) / W) ** 2 + ((py + 0.5 - yt) / ry) ** 2; if (e > 1) continue; let c;
    if (e > 0.78) c = py < yt ? (px < x ? hex('#ffffff') : hex('#e8eef6')) : hex('#f4f6fa');
    else if (e > 0.55 && py < yt) c = i_mez(hex('#2a4aa8'), hex('#f4f6fa'), 0.2);
    else c = py < yt - ry * 0.2 ? hex('#eef2f8') : py < yt + ry * 0.3 ? hex('#dfe6f0') : hex('#c8d2e2');
    if (tr > 0) c = i_mez(c, hex('#fff2c8'), tr * (e > 0.78 ? 0.85 : 0.35));
    R.pset(px, py, c); }
  // las gotas que resbalan por fuera y caen por el pie (sin entrar)
  if (tr > 0 || o.gotas) for (let i = 0; i < 3; i++) {
    const u = (t * 0.3 + i * 0.37 + (o.fase ?? 0)) % 1, ph = -0.95 + i * 0.72, f = 0.9 - u * 1.25;
    let px, py; if (f >= 0) { px = x + Math.sin(ph) * hw(f) * 0.92; py = yb - f * H; } else { px = x + Math.sin(ph) * F * 0.9; py = yb + (-f) * (-f) * H * 6; if (py > yb + H) continue; }
    const rd = Math.max(0.8, 0.55 * s), lt = Math.round(H * 0.4);
    if (f >= 0) for (let k = 1; k <= lt; k++) { const ff = f + k / H; if (ff > 0.95) break; const qx = Math.round(x + Math.sin(ph) * hw(ff) * 0.92), qy = Math.round(yb - ff * H); const c = R.pget(qx, qy); R.pset(qx, qy, i_mez(c, hex('#a8d0f0'), 0.5 * (1 - k / lt))); if (s >= 3) R.pset(qx + 1, qy, i_mez(R.pget(qx + 1, qy), hex('#ffffff'), 0.4 * (1 - k / lt))); }
    R.disco(px + 0.3, py + rd * 0.4, rd, hex('#5a86b8')); R.disco(px, py, rd, hex('#c4e2fa')); R.pset(Math.round(px - rd * 0.35), Math.round(py - rd * 0.35), C.blanco); if (rd > 1.5) R.pset(Math.round(px - rd * 0.35) + 1, Math.round(py - rd * 0.35), hex('#eef8ff'));
  }
  return { asa: [Math.round(x + W + 1), Math.round(y - H * 0.55)], borde: yt, ancho: W };
}
// la paleta de las salas: el nogal oscuro de Bogotá, el terciopelo y el cuero granate, el parqué y la alfombra; el fresno
// claro, los paneles grises, el cuero negro de las sillas altas (con el filo del contraluz), la moqueta y el techo del
// arbitraje; el cielo, las torres, los cerros y el ladrillo de Bogotá; la noche, la luz de las bombillas y el papel
const h_TJ = pal({
  nL: '#7e5436', n: '#5c3b24', nS: '#43291a', nD: '#2c1b10', nV: '#4e321f',
  terc: '#7a1e2a', tercL: '#a0303e', tercS: '#4c1018', cuR: '#6e2228', cuRL: '#8e3438', cuRS: '#48141a',
  parq: '#6e4628', parqL: '#84583a', parqS: '#57371f', alf: '#701e26', alfL: '#8a2a30', alfS: '#4a1218',
  f: '#d8b88a', fL: '#ecd2a8', fS: '#b8966a', fD: '#95744f', fV: '#c8a678',
  gp: '#a6aab4', gpL: '#c4c8d0', gpS: '#888c98', gpD: '#5e6270',
  cu: '#2e2c34', cuL: '#4a4654', cuS: '#1a181e', cuB: '#a8a2b4', cuV: '#2a4a3a', cuVL: '#3e6650', cuVS: '#1a3226',
  mq: '#56606e', mqL: '#5f6977', mqS: '#4a535f', mqD: '#3c444e',
  te: '#ecebe6', teS: '#d2d0c8', teL: '#ffffff', al: '#c8ccd4', alS: '#8a8e98',
  c1: '#6aa4dc', c2: '#8cbce8', c3: '#bcd8f0', nb: '#fbfbf7', nbM: '#dce3ec', nbS: '#adbacb',
  to: '#8496ae', toL: '#a8bad0', toS: '#64768e', toD: '#4c5c72', toV: '#d4e4f2', pi: '#b8ae9e', piS: '#948a7a',
  ce: '#4e7a4e', ceL: '#6c985e', ceS: '#3a5e3e', ceD: '#284430', lad: '#a8503a', ladS: '#7a3626', ladL: '#c46a4e',
  no1: '#0c1230', no2: '#141c44', no3: '#222c5a', luzV: '#ffd986', luzVS: '#d0a050',
  papel: '#f6f2e6', papelS: '#dcd4c0', rejilla: '#dde4ec', lapiz: '#8a8a96', tinta: '#3a2a1e', borra: '#eadcd8',
  vidrio: '#c8dce4', agua: '#8ab8d8', piel: '#e8b48a',
});

const h_CARP = ['#c8a050', '#4a6aa8', '#a84a4a', '#5a8a5a', '#e0d4b0', '#6a5a8a', '#d87a3a'].map(hex);

const h_NOCHE = hex('#141a3c'), h_FN = 0.62, h_LUZ = hex('#fff4d6'), h_CALIDA = hex('#ffd890');

// el tramado ordenado de 4 × 4 (degradados y fundidos sin bandas)
const h_BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

const h_bay = (x, y) => h_BAYER[((y & 3) << 2) | (x & 3)];

const h_sv = (u) => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };

// la capa fija de una vista: se pinta una vez en un búfer de R.nuevo() y cada fotograma se copia o se pega (vacio: el
// búfer empieza transparente, h_VACIO, para pegar encima solo lo pintado con h_pegaJ)
const h_VACIO = 0x01020304;

const h_capasJ = new WeakMap();

function h_capaJ(R, clave, dibuja, vacio = false) {
  let m = h_capasJ.get(R); if (!m) { m = new Map(); h_capasJ.set(R, m); }
  let b = m.get(clave);
  if (!b) { b = R.nuevo(); if (vacio) b.fill(h_VACIO); const prev = R.usar(b); dibuja(); R.usar(prev); m.set(clave, b); }
  return b;
}

// pega lo pintado de un búfer transparente dentro del rectángulo [x0, y0, x1, y1]
function h_pegaJ(R, b, x0, y0, x1, y1) {
  for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) { const c = b[y * 320 + x]; if (c !== h_VACIO) R.pset(x, y, c); }
}

// la capa de delante de una ventana, sacada de la capa fija: la misma, pero transparente donde se ve el cielo (los colores
// cols dentro de r); se pintan las nubes encima del fondo y luego se pega esta, que devuelve por delante los marcos, las
// torres, los cerros, las sillas y todo lo demás
function h_frenteJ(R, clave, fondo, r, cols) {
  const S = new Set(cols);
  return h_capaJ(R, clave, () => { R.copiar(fondo); for (let y = r[1]; y <= r[3]; y++) for (let x = r[0]; x <= r[2]; x++) if (S.has(R.pget(x, y))) R.pset(x, y, h_VACIO); });
}

// de noche: pinta lo de fuera de la ventana (dibuja, en un búfer aparte) solo donde la capa quedó transparente (el hueco),
// después de oscurecer la sala, para que el cielo y la ciudad de noche no se oscurezcan dos veces
function h_fueraJ(R, r, dibuja) {
  const W = R.nuevo(), prev = R.usar(W); dibuja(); R.usar(prev);
  for (let y = r[1]; y <= r[3]; y++) for (let x = r[0]; x <= r[2]; x++) if (R.pget(x, y) === h_VACIO) R.pset(x, y, W[y * 320 + x]);
}

// mezcla dos colores: a = 0 deja c1, a = 1 da c2
const h_mezJ = (c1, c2, a) => { const r1 = c1 & 255, g1 = (c1 >>> 8) & 255, b1 = (c1 >>> 16) & 255;
  return (0xff000000 | (Math.round(b1 + (((c2 >>> 16) & 255) - b1) * a) << 16) | (Math.round(g1 + (((c2 >>> 8) & 255) - g1) * a) << 8) | Math.round(r1 + ((c2 & 255) - r1) * a)) >>> 0; };

// aclara (o tiñe) el píxel (x, y) hacia un color: luces, reflejos, rayos de sol y penumbras sobre lo ya pintado
function h_aclaraJ(R, x, y, m, col = h_LUZ) { if (x < 0 || x > 319 || y < 0 || y > 179) return; const c = R.pget(x, y); if (c === h_VACIO) return; R.pset(x, y, h_mezJ(c, col, m)); }

// la noche sobre un rectángulo: oscurece y tiñe de azul lo ya pintado (sin tocar lo transparente)
function h_nocheJ(R, x0, y0, x1, y1, f = h_FN) {
  for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) { const c = R.pget(x, y); if (c !== h_VACIO) R.pset(x, y, h_mezJ(c, h_NOCHE, 1 - f)); }
}

// de noche, lo que se pinta cada fotograma (el público, la bandera, las mesas de delante) se pinta aparte, se oscurece solo
// eso y se pega dentro de r: así el fondo, ya oscuro, no se oscurece dos veces
const h_tmpJ = new WeakMap();

function h_aparteJ(R, r, dibuja, f = h_FN) {
  let b = h_tmpJ.get(R); if (!b) { b = R.nuevo(); h_tmpJ.set(R, b); }
  for (let y = r[1]; y <= r[3]; y++) b.fill(h_VACIO, y * 320 + r[0], y * 320 + r[2] + 1);
  const prev = R.usar(b); dibuja(); h_nocheJ(R, r[0], r[1], r[2], r[3], f); R.usar(prev); h_pegaJ(R, b, r[0], r[1], r[2], r[3]);
}

// un rectángulo recortado a cl = [x0, y0, x1, y1] (R.rect no respeta R.recorte)
const h_rr = (R, cl, a, b, c, d, col) => R.rect(Math.max(cl[0], a), Math.max(cl[1], b), Math.min(cl[2], c), Math.min(cl[3], d), col);

// un cuarterón de madera en relieve: bisel con luz arriba y a la izquierda, sombra abajo y a la derecha, y dos vetas
function h_cuarteronJ(R, x0, y0, x1, y1, base, luz, sombra, veta, k = 0) {
  R.rect(x0, y0, x1, y1, sombra); R.rect(x0, y0, x1 - 1, y1 - 1, luz); R.rect(x0 + 1, y0 + 1, x1 - 1, y1 - 1, base);
  if (x1 - x0 < 6 || y1 - y0 < 6) return;
  for (let i = 0; i < 2; i++) { const vx = x0 + 3 + Math.floor(h(k, i, 120) * (x1 - x0 - 6)), ya = i ? Math.round(y0 + (y1 - y0) * 0.35) : y0 + 2;
    for (let y = ya; y < y1 - 1; y++) if (h(vx, y, 121 + i) > 0.07) R.pset(Math.min(x1 - 2, Math.max(x0 + 2, vx + Math.round(Math.sin(y * 0.06 + k * 1.7 + i * 2) * 1.4))), y, veta); }
}

// una nube de tres tonos (luz arriba a la izquierda, medio y sombra abajo) de ancho w, centrada en (cx, cy)
function h_nubeJ(R, cx, cy, w, [cL, cM, cS], k = 0) {
  const n = Math.max(3, Math.round(w / 5)), bol = [];
  for (let i = 0; i < n; i++) { const u = i / (n - 1), r = 1.4 + Math.sin(u * Math.PI) * w * 0.17 * (0.7 + h(k, i, 201) * 0.6); bol.push([cx - w / 2 + u * w, cy - r * 0.3, r]); }
  for (const [x, y, r] of bol) R.disco(x, y + 1.3, r, cS);
  for (const [x, y, r] of bol) R.disco(x, y, r - 0.3, cM);
  for (const [x, y, r] of bol) if (r > 2) R.disco(x - r * 0.25, y - r * 0.35, r * 0.6, cL);
}

// el cielo que se ve por un hueco [x0, y0, x1, y1]: con o.fondo, el degradado tramado de tres tonos; las nubes de tres
// tonos en tres capas que pasan a tres velocidades (las de lejos, pequeñas y lentas); los pájaros (o.pajaros) y un
// avión (o.avion); de noche (o.noche), estrellas que titilan y nubes oscuras. Todo recortado al hueco
function h_cieloJ(R, t, x0, y0, x1, y1, o = {}) {
  const J = h_TJ, w = x1 - x0 + 1, hh = y1 - y0 + 1, noche = !!o.noche, e = o.escala ?? 1, K = C.k;
  R.recorte([x0, y0, x1, y1]);
  if (o.fondo) { const cs = noche ? [J.no1, J.no2, J.no3] : [J.c1, J.c2, J.c3];
    for (let y = y0; y <= y1; y++) { const v = (y - y0) / hh * 2.6; for (let x = x0; x <= x1; x++) R.pset(x, y, cs[Math.max(0, Math.min(2, Math.floor(v + h_bay(x, y) - 0.5)))]); } }
  if (noche) for (let k = 0; k < Math.round(w * hh / 160); k++) { const sx = x0 + Math.floor(h(k, 1, 205) * w), sy = y0 + Math.floor(h(k, 2, 205) * hh * 0.7), b = Math.sin(t * (1.1 + h(k, 3, 205) * 2) + k * 2.3);
    if (b > -0.4) R.pset(sx, sy, b > 0.6 ? hex('#f4f0dc') : hex('#8a90b8')); if (b > 0.93 && k % 3 === 0) { R.pset(sx + 1, sy, hex('#6a7098')); R.pset(sx - 1, sy, hex('#6a7098')); R.pset(sx, sy - 1, hex('#6a7098')); R.pset(sx, sy + 1, hex('#6a7098')); } }
  const tonos = noche ? [[hex('#3a4470'), hex('#2a3462'), hex('#1e2852')], [hex('#46507c'), hex('#323c6a'), hex('#242c58')], [hex('#525c88'), hex('#3a4472'), hex('#2a3260')]]
    : [[hex('#e4eaf2'), hex('#cdd8e6'), hex('#b0c0d4')], [J.nb, J.nbM, J.nbS], [J.nb, J.nbM, J.nbS]];
  [[0.7, 3, 9], [1.7, 2, 15], [3.1, 1, 24]].forEach(([v, n, cw], capa) => { cw *= e; const span = w + cw * 2;
    for (let k = 0; k < n; k++) { const x = x0 - cw + ((h(k, capa, 210) * span + t * v * e) % span), y = y0 + hh * (0.08 + h(k, capa, 211) * (capa === 2 ? 0.3 : 0.45)) + capa * 2;
      h_nubeJ(R, x, y, cw * (0.8 + h(k, capa, 212) * 0.4), tonos[capa], k + capa * 7); } });
  if (o.pajaros && !noche) { const u = (t % 11) / 6; if (u < 1) for (let k = 0; k < 3; k++) { const bx = Math.round(x1 + 4 - u * (w + 12) + k * 5), by = Math.round(y0 + hh * 0.3 + k * 2 + Math.sin(u * 9 + k) * 1.5), al = Math.floor(t * 8 + k) % 2;
    R.pset(bx, by, K); R.pset(bx - 1, by - al, K); R.pset(bx + 1, by - al, K); if (!al) { R.pset(bx - 2, by - 1, K); R.pset(bx + 2, by - 1, K); } } }
  if (o.avion) { const u = ((t + 6) % 19) / 13; if (u < 1) { const ax = Math.round(x0 - 6 + u * (w + 12)), ay = Math.round(y0 + hh * 0.18);
    if (noche) { if (Math.floor(t * 3) % 2) R.pset(ax, ay, C.rojo); R.pset(ax - 2, ay, hex('#f4f0dc')); }
    else { R.linea(ax - 3, ay, ax + 2, ay, hex('#f4f4f8')); R.pset(ax - 1, ay - 1, hex('#f4f4f8')); R.pset(ax - 3, ay - 1, hex('#c8ccd8')); for (let i = 1; i < 10; i++) if (i % 3) R.pset(ax - 3 - i, ay, hex('#e8eef6')); } } }
  R.recorte(null);
}

// las torres de la ciudad por una ventana, hasta la línea base, recortadas a cl: una fila lejana, desvaída, y otra cerca,
// de cristal azul (con el cielo reflejado en franjas), de piedra con sus filas de ventanas y de cristal oscuro; una grúa;
// de noche, oscuras y con ventanas encendidas
function h_torresJ(R, cl, base, k, noche, e = 1) {
  const J = h_TJ, rr = (a, b, c, d, col) => h_rr(R, cl, a, b, c, d, col), lit = J.luzV;
  for (const capa of [0, 1]) { let x = cl[0] - 4 - capa * 6, i = 0;
    while (x <= cl[2]) {
      const w = Math.round((6 + h(k + capa, i, 270) * 10) * e), alt = Math.round(((capa ? 12 : 22) + h(k + capa, i, 271) * (capa ? 26 : 28)) * e), top = base - alt, tipo = Math.floor(h(k + capa, i, 272) * 3);
      if (capa === 0) { const c = noche ? hex('#262e58') : h_mezJ(J.toL, J.c3, 0.45); rr(x, top, x + w, base, c);
        for (let y = top + 2; y < base; y += 3) for (let xx = x + 1; xx < x + w; xx += 2) if (noche ? h(xx, y, 273) < 0.18 : h(xx, y, 273) < 0.5) rr(xx, y, xx, y, noche ? h_mezJ(lit, hex('#262e58'), 0.4) : h_mezJ(J.toS, J.c3, 0.5)); }
      else {
        const [cb, cL, cS] = tipo === 0 ? [J.to, J.toL, J.toS] : tipo === 1 ? [J.pi, h_mezJ(J.pi, hex('#ffffff'), 0.3), J.piS] : [J.toD, J.toS, hex('#3a4858')];
        const B = noche ? h_mezJ(cb, J.no1, 0.72) : cb;
        rr(x, top, x + w, base, B); rr(x, top, x, base, noche ? h_mezJ(cL, J.no1, 0.7) : cL); rr(x + w, top, x + w, base, noche ? J.no1 : cS);
        if (tipo === 0 && !noche) for (let xx = x + 2; xx < x + w; xx += 3) rr(xx, top + 1, xx, base, J.toV);
        for (let y = top + 2; y < base; y += tipo === 1 ? 3 : 2) for (let xx = x + 1 + (tipo === 1 ? 1 : 0); xx < x + w; xx += 2) {
          if (noche) { if (h(xx, y, 274) < 0.34) rr(xx, y, xx, y, h(xx, y, 275) < 0.5 ? lit : J.luzVS); }
          else if (tipo === 1) rr(xx, y, xx, y, cS); else if ((y >> 1) % 2) rr(xx, y, xx, y, cS); }
        rr(x + 1, top - 1, x + w - 1, top - 1, noche ? J.no1 : cS);
        if (h(k, i, 276) < 0.3 && w > 7) { rr(x + w / 2, top - 4, x + w / 2, top - 1, noche ? J.no1 : cS); if (noche) rr(x + w / 2, top - 5, x + w / 2, top - 5, C.rojo); }
        if (capa === 1 && i === 2 && !noche) { R.recorte(cl); const gx = x + Math.round(w / 2), gy = top - Math.round(18 * e); R.linea(gx, top, gx, gy, hex('#d8a030')); R.linea(gx - Math.round(10 * e), gy, gx + Math.round(22 * e), gy, hex('#d8a030')); R.linea(gx + Math.round(16 * e), gy, gx + Math.round(16 * e), gy + Math.round(7 * e), hex('#5a5a66')); R.recorte(null); }
      }
      x += w + (capa ? 1 : 3); i++;
    } }
}

// una silla alta de despacho VISTA DE ESPALDAS (el respaldo tapa del todo a quien se sienta): el reposacabezas con sus
// dos varillas de aluminio, el respaldo de hombros anchos que se estrecha en los riñones con la costura del centro, los
// brazos con su soporte y el filo de luz del ventanal que tiene delante (contraluz); cx el centro, y0 el borde de arriba,
// w la media anchura (12 = la del estrado del arbitraje), y1 hasta dónde se pinta; cols [cuero, luz, sombra, filo]
function h_sillaEspaldas(R, cx, y0, w, y1, cols = [h_TJ.cu, h_TJ.cuL, h_TJ.cuS, h_TJ.cuB]) {
  const [cM, cL, cS, cB] = cols, K = C.k, J = h_TJ, s = w / 12, hr = Math.max(3, Math.round(9 * s)), gap = Math.max(1, Math.round(2 * s)), yb = y0 + hr + gap, ya = Math.round(y0 + 30 * s);
  const cojin = (ya0, ya1, ancho, costura) => { const r = Math.max(2, Math.round(4 * s)), alto = Math.max(1, ya1 - ya0);
    for (let y = ya0; y <= Math.min(ya1, y1); y++) { const dy = y - ya0, hw = Math.round(ancho(y)), ins = dy < r ? Math.round(r - Math.sqrt(Math.max(0, r * r - (r - dy) ** 2))) : 0, a = cx - hw + ins, b = cx + hw - ins;
      R.rect(a, y, b, y, K); if (y === ya1 && ya1 < y1) continue;
      for (let x = a + 1; x < b; x++) { const u = (x - a) / Math.max(1, b - a); let c = cM;
        if (dy === 1 || (dy <= r && (x === a + 1 || x === b - 1))) c = cB;
        else if (u < 0.16) c = cL; else if (u > 0.86) c = cS; else if (u < 0.3 && (x + y) % 2 === 0) c = cL; else if (u > 0.7 && (x + y) % 2 === 0) c = cS;
        if (costura && x === cx && dy > 2) c = cS; if (costura && w > 9 && Math.abs(x - cx) === Math.round(w * 0.55) && y % 2 === 0 && dy > 3) c = cS;
        if (dy > alto * 0.78 && h_bay(x, y) < (dy / alto - 0.78) * 2.2) c = cS;
        R.pset(x, y, c); } } };
  for (const sg of [-1, 1]) { const px = cx + sg * Math.round(w * 0.3); R.rect(px - (w > 8 ? 1 : 0), y0 + hr, px, yb, J.alS); if (w > 8) R.pset(px - 1, y0 + hr + 1, J.al); }
  cojin(y0, y0 + hr, () => w * 0.74, false);
  cojin(yb, y1 + 1, (y) => { const u = (y - yb) / Math.max(1, ya - yb); return w * (u < 0.45 ? 1 : 1 - 0.13 * Math.min(1, (u - 0.45) * 2)); }, w > 5);
  if (ya + 1 < y1) for (const sg of [-1, 1]) { const a0 = cx + sg * Math.round(w * 0.8), a1 = cx + sg * Math.round(w * 1.16 + 1), ah = Math.max(2, Math.round(3 * s)), xa = Math.min(a0, a1), xb = Math.max(a0, a1);
    const sx = cx + sg * Math.round(w * 1.0); R.rect(sx - (w > 8 ? 1 : 0), ya + ah, sx, y1, K); if (w > 8) R.rect(sx - (sg > 0 ? 1 : 0), ya + ah, sx - (sg > 0 ? 1 : 0), y1, J.alS);
    R.rect(xa, ya - 1, xb, ya + ah, K); R.rect(xa + 1, ya, xb - 1, ya + ah - 1, cM); R.rect(xa + 1, ya, xb - 1, ya, cB); R.rect(xa + 1, ya + ah - 1, xb - 1, ya + ah - 1, cS); }
}

// el papel que asoma por encima de una silla (alguien lo lee y pasa la hoja), el codo de un traje gris que sale por un
// lado o el hombro de quien se recoloca: la vida de las sillas de espaldas, cada una a su ritmo (k)
function h_vidaSillaJ(R, cx, y0, w, t, k) {
  const K = C.k, f = (t + k * 3.7) % 9;
  if (k % 3 === 0 && f < 3.2) { const s = Math.min(1, f / 0.4, (3.2 - f) / 0.4), x = cx + w - 1 + Math.round(3 * s), y = y0 + Math.round(w * 1.4);
    R.rect(cx + w - 1, y - 3, x + 1, y + 3, K); R.rect(cx + w, y - 2, x, y + 2, hex('#5a5e6a')); R.rect(cx + w, y - 2, x, y - 2, hex('#7a7e8a')); }
  else if (k % 3 === 1 && f > 3.5 && f < 7) { const s = Math.min(1, (f - 3.5) / 0.4, (7 - f) / 0.4), alto = Math.round(8 * s), x = cx - 4 + Math.round(Math.sin(t * 0.8) * 1);
    if (alto > 1) { R.rect(x - 1, y0 - alto - 1, x + 8, y0, K); R.rect(x, y0 - alto, x + 7, y0, C.blanco); for (let j = y0 - alto + 2; j < y0; j += 2) R.rect(x + 1, j, x + 5 - (j % 3), j, h_TJ.lapiz);
      const p = (f - 4.6) / 0.5; if (p > 0 && p < 1) { const fx = Math.round(x + 7 - p * 7); R.linea(fx, y0 - alto, fx, y0 - 1, h_TJ.papelS); } } }
  else if (k % 3 === 2 && f > 6 && f < 8.4) { const s = Math.min(1, (f - 6) / 0.5, (8.4 - f) / 0.5), x = cx - w + 1 - Math.round(2 * s), y = y0 + 4;
    R.rect(x - 1, y - 1, cx - w + 1, y + 5, K); R.rect(x, y, cx - w + 1, y + 4, hex('#2a3048')); }
}

// el reloj de pared (cx, cy, radio r): el aro, la esfera con sus marcas y las agujas; hora la de partida y vel cuántos
// minutos avanza por segundo (el segundero da un salto cada segundo)
function h_relojJ(R, cx, cy, r, t, hora = 10.2, vel = 1 / 60, aro = C.oroS) {
  const K = C.k; R.disco(cx, cy, r + 1, K); R.disco(cx, cy, r, aro); R.disco(cx, cy, r - 1, hex('#f4f0e4'));
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; R.pset(Math.round(cx + Math.cos(a) * (r - 2)), Math.round(cy + Math.sin(a) * (r - 2)), k % 3 ? hex('#a8a49a') : K); }
  const min = (hora % 1) * 60 + t * vel, ah = ((Math.floor(hora) % 12) + min / 60) / 12 * Math.PI * 2 - Math.PI / 2, am = (min % 60) / 60 * Math.PI * 2 - Math.PI / 2, as = Math.floor(t) / 60 * Math.PI * 2 - Math.PI / 2;
  R.linea(cx, cy, Math.round(cx + Math.cos(ah) * r * 0.5), Math.round(cy + Math.sin(ah) * r * 0.5), K);
  R.linea(cx, cy, Math.round(cx + Math.cos(am) * (r - 2)), Math.round(cy + Math.sin(am) * (r - 2)), K);
  if (r > 5) R.linea(cx, cy, Math.round(cx + Math.cos(as) * (r - 2)), Math.round(cy + Math.sin(as) * (r - 2)), C.rojo);
  R.pset(cx, cy, C.oro);
}

// la bandera de Colombia en su asta (x0, y0: la esquina de arriba junto al asta; dir: hacia dónde cae), amarilla la mitad
// de arriba, azul y roja, que ondea despacio con el aire (los pliegues de luz y sombra corren por la tela)
function h_banderaColJ(R, x0, y0, dir, t, W = 20, H = 26) {
  const B = [[hex('#f4c81a'), hex('#fde27a'), hex('#c49610')], [hex('#1a3a8a'), hex('#3a5ab4'), hex('#10266a')], [hex('#c8202a'), hex('#ec5052'), hex('#8e1420')]];
  for (let i = 0; i <= W; i++) {
    const f = Math.sin(i * 0.5 - t * 2.1 + x0 * 0.1) * Math.min(1, i / 6), luz = f > 0.45 ? 1 : f < -0.45 ? 2 : 0, x = x0 + i * dir, ya = y0 + Math.round(f * 1.3 + i * 0.12), alto = H - Math.round(i * 0.1);
    R.pset(x, ya - 1, C.k); R.pset(x, ya + alto, C.k);
    for (let j = 0; j < alto; j++) { const v = j / alto; R.pset(x, ya + j, i === W ? C.k : B[v < 0.5 ? 0 : v < 0.75 ? 1 : 2][luz]); }
  }
}

// el escudo de Colombia, simplificado y SIN LETRAS (cx, cy: el centro del escudo): el cóndor con las alas abiertas, el
// escudo de tres cuarteles (arriba, azul con la granada y las cornucopias de oro; en medio, el gorro frigio rojo en su
// lanza sobre la plata; abajo, el mar con dos barquitos), el filete de oro y las banderas plegadas detrás
function h_escudoColJ(R, cx, cy) {
  const { pset, poligono, linea, disco, rect } = R, K = C.k;
  const AM = [hex('#f4c81a'), hex('#c49610')], AZ = [hex('#1a3a8a'), hex('#10266a')], RO = [hex('#c8202a'), hex('#8e1420')];
  for (const s of [-1, 1]) {
    const xi = cx + s * 8, xo = cx + s * 21, top = (x) => lerp(cy - 9, cy - 15, (x - xi) / (xo - xi)), bot = (x) => lerp(cy + 6, cy + 9, (x - xi) / (xo - xi));
    for (let x = Math.min(xi, xo); x <= Math.max(xi, xo); x++) { const a = Math.round(top(x)), b = Math.round(bot(x));
      for (let y = a; y <= b; y++) { const v = (y - a) / Math.max(1, b - a), P = v < 0.5 ? AM : v < 0.75 ? AZ : RO; pset(x, y, y === a || y === b || x === xo ? K : P[((x - xi) * s) % 4 === 3 ? 1 : 0]); } }
    linea(xo, cy - 16, xo + s * 2, cy - 19, K); pset(xo + s * 2, cy - 20, C.oro); pset(xo + s * 3, cy - 20, C.oroS);
  }
  const E = [[-10, -11], [10, -11], [10, 6], [6, 11], [0, 13], [-6, 11], [-10, 6]];
  poligono(E.map(([x, y]) => [cx + x * 1.2, cy + 0.5 + y * 1.18]), K);
  poligono(E.map(([x, y]) => [cx + x * 1.1, cy + 0.5 + y * 1.09]), C.oro);
  poligono(E.map(([x, y]) => [cx + x, cy + 0.5 + y]), (x, y) => (y < cy - 4 ? AZ[0] : y < cy + 3 ? hex('#dce0e8') : hex('#3a7ac8')));
  rect(cx - 9, cy - 4, cx + 9, cy - 4, C.oroS); rect(cx - 9, cy + 3, cx + 9, cy + 3, C.oroS);
  disco(cx, cy - 7.5, 1.7, C.oro); pset(cx, cy - 7, C.rojo); pset(cx, cy - 10, C.oroS);
  for (const s of [-1, 1]) { pset(cx + s * 6, cy - 9, C.oro); pset(cx + s * 5, cy - 8, C.oro); pset(cx + s * 4, cy - 7, C.oroL); pset(cx + s * 7, cy - 8, C.oroS); }
  linea(cx, cy + 2, cx, cy - 2, K); rect(cx - 1, cy - 3, cx + 1, cy - 2, C.rojo); pset(cx + 2, cy - 2, C.rojo); pset(cx - 1, cy - 3, hex('#ec5052'));
  for (let x = cx - 9; x <= cx + 9; x++) pset(x, cy + 7 + ((x >> 1) & 1), hex('#bfe0f8'));
  for (const [bx, by] of [[cx - 5, cy + 6], [cx + 4, cy + 7]]) { pset(bx, by - 2, C.blanco); pset(bx, by - 1, C.blanco); pset(bx + 1, by - 1, C.blanco); rect(bx - 1, by, bx + 2, by, K); }
  // el cóndor: las alas abiertas con su banda blanca y las plumas de la punta, el cuerpo, el collar blanco y la cabeza
  const N = hex('#26242c'), NL = hex('#4e4a58'), B = hex('#f0ece4');
  for (const s of [-1, 1]) {
    poligono([[cx + s * 1, cy - 13], [cx + s * 9, cy - 21], [cx + s * 19, cy - 26], [cx + s * 22, cy - 23], [cx + s * 19, cy - 18], [cx + s * 12, cy - 14], [cx + s * 5, cy - 11]], (x, y) => (((x * s + y) % 3 === 0) ? NL : N));
    linea(cx + s * 6, cy - 15, cx + s * 17, cy - 21, B); linea(cx + s * 7, cy - 14, cx + s * 16, cy - 19, hex('#c8c4bc'));
    for (let i = 0; i < 3; i++) { pset(cx + s * (20 + i), cy - 25 + i * 2, N); pset(cx + s * (21 + i), cy - 25 + i * 2, N); }
  }
  disco(cx, cy - 14, 3, N); rect(cx - 2, cy - 19, cx + 2, cy - 18, B); rect(cx - 3, cy - 22, cx, cy - 20, hex('#9a7472')); pset(cx - 4, cy - 21, hex('#e8d8b0')); pset(cx - 4, cy - 20, K); pset(cx - 2, cy - 21, K);
  pset(cx - 2, cy - 11, C.oroS); pset(cx + 2, cy - 11, C.oroS);
}

// el sillón alto de un magistrado, DE FRENTE (cx, y0: el remate de arriba; w: la media anchura; hasta y1): el copete de
// nogal tallado en arco con su remate dorado, el marco y el cuero granate capitoné con sus botones y la fila de tachuelas
function h_sillonCorte(R, cx, y0, w, y1, k) {
  const { rect, pset, poligono } = R, J = h_TJ, K = C.k;
  poligono([[cx - w - 1, y0 + 7], [cx - w + 1, y0 + 2], [cx - 4, y0], [cx, y0 - 3], [cx + 4, y0], [cx + w - 1, y0 + 2], [cx + w + 2, y0 + 7]], K);
  poligono([[cx - w, y0 + 7], [cx - w + 2, y0 + 3], [cx - 4, y0 + 1], [cx, y0 - 2], [cx + 4, y0 + 1], [cx + w - 2, y0 + 3], [cx + w + 1, y0 + 7]], (x, y) => (y < y0 + 3 ? J.nL : J.n));
  for (let x = cx - w + 3; x <= cx + w - 3; x++) if (x % 2) pset(x, y0 + 5, J.nS); pset(cx, y0 - 1, C.oro); pset(cx, y0, C.oroS);
  rect(cx - w - 1, y0 + 6, cx + w + 1, y1, K); rect(cx - w, y0 + 7, cx + w, y1, J.n); rect(cx - w, y0 + 7, cx - w, y1, J.nL); rect(cx + w, y0 + 7, cx + w, y1, J.nS);
  rect(cx - w + 2, y0 + 8, cx + w - 2, y1, J.cuR);
  for (let y = y0 + 9; y <= y1; y++) for (let x = cx - w + 3; x <= cx + w - 3; x++) {
    const u = ((x - cx + y - y0) % 6 + 6) % 6, v = ((x - cx - y + y0) % 6 + 6) % 6;
    if (u === 0 && v === 0) { pset(x, y, J.cuRS); pset(x - 1, y - 1, J.cuRL); }
    else if (u === 0 || v === 0) pset(x, y, (x + y) % 2 ? J.cuRS : J.cuR);
    else if (x < cx - w * 0.2 && y < y0 + 20 && (x + y) % 2 === 0) pset(x, y, J.cuRL);
  }
  for (let y = y0 + 9; y <= y1; y += 2) { pset(cx - w + 2, y, C.oro); pset(cx + w - 2, y, C.oroS); }
  for (let x = cx - w + 3; x <= cx + w - 3; x += 2) pset(x, y0 + 8, C.oro);
}

// un aplique de pared (x, y: la pantalla): la placa de bronce, el brazo, la pantalla de tela crema y su halo en la pared
function h_apliqueJ(R, x, y, fuerza = 1) {
  const K = C.k;
  for (let j = -20; j <= 20; j++) for (let i = -20; i <= 20; i++) { const d = Math.hypot(i, j * 1.2) / (16 * fuerza); if (d < 1 && h_bay(x + i, y + j) < (1 - d) * 0.9) h_aclaraJ(R, x + i, y + j, 0.12 * fuerza, h_CALIDA); }
  R.rect(x - 2, y + 6, x + 2, y + 10, K); R.rect(x - 1, y + 7, x + 1, y + 9, C.oroS); R.pset(x - 1, y + 7, C.oro);
  R.rect(x, y + 3, x, y + 6, C.oroS);
  R.poligono([[x - 3, y - 3], [x + 4, y - 3], [x + 5, y + 3], [x - 4, y + 3]], K); R.poligono([[x - 2, y - 2], [x + 3, y - 2], [x + 4, y + 2], [x - 3, y + 2]], (px) => (px < x ? hex('#fff0c8') : hex('#e8d0a0')));
  R.rect(x - 3, y + 3, x + 4, y + 3, h_TJ.luzV);
}

// un micrófono de cuello de cisne sobre una mesa (x, y la base): la peana, el cuello que se curva hacia dir y la cabeza
// con su anillo (rojo si está encendido)
function h_microJ(R, x, y, dir = -1, alto = 9, on = false) {
  const K = C.k; R.rect(x - 2, y - 1, x + 2, y, K); R.rect(x - 1, y - 1, x + 1, y - 1, hex('#5a5a66'));
  for (let j = 1; j < alto; j++) R.pset(x + Math.round(dir * Math.max(0, j - alto + 4) * 0.6), y - 1 - j, K);
  const hx = x + Math.round(dir * 2.4), hy = y - alto - 1; R.rect(hx - 1, hy - 1, hx + 1, hy, hex('#3a3a46')); R.pset(hx, hy + 1, on ? C.rojo : hex('#6a6a76'));
}

// un vaso de agua (x el centro, y la base) y una botella de agua con su tapón azul
function h_vasoJ(R, x, y) { const J = h_TJ; R.rect(x - 2, y - 6, x + 2, y, C.k); R.rect(x - 1, y - 5, x + 1, y - 1, J.vidrio); R.rect(x - 1, y - 3, x + 1, y - 1, J.agua); R.pset(x - 1, y - 5, C.blanco); }

function h_botellaJ(R, x, y) { const J = h_TJ; R.rect(x - 2, y - 11, x + 2, y, C.k); R.rect(x - 1, y - 10, x + 1, y - 1, J.vidrio); R.rect(x - 1, y - 7, x + 1, y - 1, J.agua); R.rect(x - 1, y - 13, x + 1, y - 11, C.k); R.pset(x, y - 12, hex('#3a7ad8')); R.pset(x - 1, y - 9, C.blanco); R.rect(x - 1, y - 6, x + 1, y - 5, hex('#e8eef6')); }

// una pila de n carpetas de colores sobre la base (x0..x1, yb), cada una un poco movida, con el canto blanco de los
// papeles y alguna pestaña adhesiva; devuelve la y de arriba
function h_pilaCarpetasJ(R, x0, x1, yb, n, k = 0) {
  let y = yb;
  for (let i = 0; i < n; i++) { const off = Math.round((h(k, i, 230) - 0.5) * 3), c = h_CARP[Math.floor(h(k, i, 231) * h_CARP.length)], th = h(k, i, 232) > 0.7 ? 3 : 2;
    R.rect(x0 + off, y - th, x1 + off, y, C.k); R.rect(x0 + off + 1, y - th + 1, x1 + off - 1, y - 1, c); R.rect(x0 + off + 2, y - 1, x1 + off - 2, y - 1, C.blanco);
    if (h(k, i, 233) < 0.25) R.rect(x1 + off, y - th + 1, x1 + off + 1, y - th + 1, h(k, i, 234) < 0.5 ? hex('#f0e060') : hex('#f08aa8'));
    y -= th; }
  return y;
}

// una figurita de fondo (unos 11 px: una secretaria, un limpiacristales): piernas que andan, cuerpo, cabeza con su pelo
function h_figuritaJ(R, x, y, t, ropa, pelo, o = {}) {
  const K = C.k, a = o.anda ? Math.floor(t * 6) % 2 : 0, piel = o.piel ?? h_TJ.piel;
  R.rect(x - 1, y - 3, x - 1, y - (a ? 1 : 0), K); R.rect(x + 1, y - 3, x + 1, y - (a ? 0 : 1), K);
  R.rect(x - 2, y - 8, x + 2, y - 3, ropa); R.pset(x + 2 * (o.dir ?? 1), y - 6, piel);
  R.rect(x - 1, y - 11, x + 1, y - 9, piel); R.rect(x - 1, y - 11, x + 1, y - 11, pelo); R.pset(x - (o.dir ?? 1), y - 10, pelo);
}

function h_corteGeneral(R, t, o) {
  const noche = o.luz === 'noche', J = h_TJ, K = C.k, { pset } = R;
  const fondo = h_capaJ(R, 'cg' + noche, () => h_corteFijo(R, noche)); R.copiar(fondo);
  // por el ventanal: las nubes que pasan sobre los cerros (de noche, las estrellas) y los pájaros; los cerros, la ciudad,
  // el marco y las cortinas vuelven a ir por delante
  h_cieloJ(R, t, 11, 23, 45, 97, { noche, pajaros: !noche, escala: 0.62 });
  h_pegaJ(R, h_frenteJ(R, 'cgv' + noche, fondo, [11, 23, 45, 97], h_cieloBog(noche)), 11, 23, 45, 97);
  if (noche) { const b = 0.5 + 0.5 * Math.sin(t * 1.7); if (b > 0.5) { pset(19, 53, J.luzV); pset(22, 53, J.luzV); } }
  // la bandera de Colombia, que ondea con el aire de la sala, y el reloj sobre la puerta de los magistrados
  if (noche) { h_aparteJ(R, [246, 46, 272, 84], () => h_banderaColJ(R, 271, 52, -1, t, 20, 26)); h_aparteJ(R, [290, 47, 306, 63], () => h_relojJ(R, 298, 55, 6, t, 21.3), 0.8); }
  else { h_banderaColJ(R, 271, 52, -1, t, 20, 26); h_relojJ(R, 298, 55, 6, t, 10.4); }
  // los magistrados (o.detras), que asoman por encima del estrado: el estrado se vuelve a pintar por delante
  if (o.detras) { o.detras(R, t); h_pegaJ(R, h_capaJ(R, 'cge' + noche, () => { h_estradoCorte(R); if (noche) h_nocheJ(R, 0, 0, 319, 179); }, true), 40, 86, 280, 142); }
  // el micrófono del magistrado que habla, con su luz
  if (Math.floor(t / 4) % 2) pset(158, 93, C.rojo);
  // el público en sus bancos, a los dos lados
  if (noche) h_aparteJ(R, [0, 108, 319, 160], () => h_publicoCorte(R, t)); else h_publicoCorte(R, t);
  // las motas de polvo que flotan en la luz del ventanal (de día)
  if (!noche) for (let k = 0; k < 14; k++) { const fy = (h(k, 3, 280) * 70 + t * (2 + h(k, 4, 280) * 3)) % 70, x = Math.round(30 + fy * 0.6 + h(k, 5, 280) * 30 + Math.sin(t * 0.6 + k) * 2), y = Math.round(84 + fy); if (Math.sin(t * 1.4 + k * 2) > -0.2) pset(x, y, hex('#fff4d8')); }
  return { suelo: 160, libre: [40, 270], estrado: [56, 264, 100], detras: 110, asientos: [[96, 110], [128, 110], [160, 110], [192, 110], [224, 110]],
    mesas: [[72, 122, 141], [198, 248, 141]], ventana: [8, 18, 48, 100], puerta: [282, 314, 116], bandera: [271, 52], publico: [[0, 58], [262, 319]] };
}

// lo fijo de la sala de la Corte (un búfer por luz)
function h_corteFijo(R, noche) {
  const { rect, pset, disco, linea, poligono } = R, J = h_TJ, K = C.k;
  // el techo de casetones de nogal, con dos focos empotrados fuera de la barra del año
  rect(0, 0, 319, 9, J.nD);
  for (let c = 0; c < 10; c++) { const x0 = c * 32; rect(x0 + 2, 1, x0 + 29, 7, J.nS); rect(x0 + 4, 2, x0 + 27, 6, J.nV); rect(x0 + 4, 6, x0 + 27, 6, J.n); }
  for (const fx of [208, 240]) { rect(fx - 4, 3, fx + 4, 5, K); rect(fx - 3, 3, fx + 3, 4, hex('#f4e8c8')); }
  // la cornisa con sus dentículos
  rect(0, 9, 319, 9, J.nL); rect(0, 10, 319, 13, J.n); for (let x = 0; x < 320; x += 3) rect(x, 11, x + 1, 13, J.nS); rect(0, 14, 319, 14, J.nD);
  // la pared de cuarterones de nogal: dos alturas, la moldura de en medio con su friso y el zócalo
  rect(0, 15, 319, 116, J.n);
  for (let c = 0; c < 13; c++) { const x0 = -6 + c * 26, x1 = x0 + 24; rect(x0, 15, x0 + 1, 112, J.nS); rect(x0 + 2, 15, x0 + 2, 112, J.nL);
    h_cuarteronJ(R, x0 + 5, 18, x1 - 1, 57, J.n, J.nL, J.nS, J.nV, c); h_cuarteronJ(R, x0 + 5, 68, x1 - 1, 106, J.n, J.nL, J.nS, J.nV, c + 30); }
  rect(0, 59, 319, 59, J.nL); rect(0, 60, 319, 63, J.nS); for (let x = 0; x < 320; x += 4) rect(x, 61, x + 1, 62, J.nV); rect(0, 64, 319, 64, J.nD);
  rect(0, 108, 319, 108, J.nL); rect(0, 109, 319, 115, J.nS); rect(0, 116, 319, 116, J.nD);
  // el ventanal de arco con los cerros de Bogotá (de noche, el hueco queda transparente y se pinta al final) y los apliques
  if (noche) { for (let y = 23; y <= 97; y++) for (let x = 11; x <= 45; x++) if (h_huecoBog(x, y)) pset(x, y, h_VACIO); } else h_ventanaBog(R, false, 'fuera');
  h_ventanaBog(R, false, 'marco');
  h_apliqueJ(R, 70, 36); h_apliqueJ(R, 256, 33);
  // el gran respaldo tallado de detrás del estrado: el marco, las pilastras acanaladas y el medallón oscuro del escudo
  rect(72, 15, 248, 100, K); rect(73, 16, 247, 100, J.nS); rect(76, 22, 244, 100, J.n);
  for (let k = 0; k < 6; k++) h_cuarteronJ(R, 84 + k * 26, 64, 104 + k * 26, 98, J.n, J.nL, J.nS, J.nV, 60 + k);
  for (const px of [73, 240]) { rect(px, 16, px + 7, 100, J.nL); rect(px + 1, 22, px + 6, 96, J.n); for (let i = 0; i < 3; i++) rect(px + 2 + i * 2, 24, px + 2 + i * 2, 94, J.nS); rect(px - 1, 16, px + 8, 21, J.nS); rect(px - 1, 16, px + 8, 16, J.nL); rect(px - 1, 95, px + 8, 100, J.nS); rect(px - 1, 95, px + 8, 95, J.nL); }
  rect(73, 16, 247, 17, J.nL); for (let x = 82; x < 240; x += 3) pset(x, 19, J.nD);
  for (let y = 22; y < 68; y++) for (let x = 132; x < 189; x++) { const d = ((x - 160) / 28) ** 2 + ((y - 45) / 22) ** 2; if (d < 1) pset(x, y, d > 0.9 ? (d > 0.96 ? C.oroS : C.oro) : (x + y) % 2 ? J.nD : J.nS); }
  for (let y = 16; y < 60; y++) for (let x = 124; x < 197; x++) if ((x + y) % 2 === 0 && ((x - 160) / 36) ** 2 + ((y - 16) / 44) ** 2 < 1) h_aclaraJ(R, x, y, 0.07, h_CALIDA);
  h_escudoColJ(R, 160, 47);
  // los cinco sillones de los magistrados (el del presidente, más alto)
  [96, 128, 160, 192, 224].forEach((cx, k) => h_sillonCorte(R, cx, cx === 160 ? 64 : 69, 11, 104, k));
  // el asta de la bandera, con su punta de lanza y su peana sobre la tarima (la tela, cada fotograma)
  rect(271, 50, 272, 136, C.oroS); rect(271, 50, 271, 136, C.oro); poligono([[269, 50], [271.5, 43], [274, 50]], K); poligono([[270, 49], [271.5, 45], [273, 49]], C.oro); disco(271.5, 51, 1.6, C.oro);
  rect(267, 134, 276, 140, K); rect(268, 135, 275, 139, C.oroS); rect(268, 135, 275, 135, C.oro);
  // la puerta de los magistrados, con su pomo, y la esfera del reloj encima
  rect(281, 66, 315, 116, K); rect(282, 67, 314, 116, J.nL); rect(284, 69, 312, 116, J.n); h_cuarteronJ(R, 287, 72, 309, 90, J.n, J.nL, J.nS, J.nV, 90); h_cuarteronJ(R, 287, 94, 309, 114, J.n, J.nL, J.nS, J.nV, 91);
  disco(288, 98, 1.6, C.oro); pset(287, 97, C.oroL);
  h_relojJ(R, 298, 55, 6, 0, 10.4); rect(296, 63, 300, 64, J.nS);
  // el estrado sobre su tarima
  h_estradoCorte(R);
  // el parqué en espiga: hileras que se ensanchan hacia delante, tablas de tres tonos con sus juntas y su veta
  let yr = 141, fila = 0;
  while (yr < 180) { const hr = Math.round(5 + fila * 1.5), pw = hr * 1.7, d = fila % 2 ? 1 : -1;
    for (let y = yr; y < Math.min(180, yr + hr); y++) for (let x = 0; x < 320; x++) { const u = x + d * (y - yr) * 1.2, idx = Math.floor(u / pw), fu = u - idx * pw;
      pset(x, y, y === yr || fu < 1 ? J.nD : h(x >> 1, y, 241 + (idx & 7)) < 0.12 ? J.parqS : [J.parq, J.parqL, J.parqS][Math.floor(h(idx, fila, 240) * 3)]); }
    yr += hr; fila++; }
  // la alfombra roja hasta el estrado, con su borde, la greca de oro y los rombos
  for (let y = 141; y < 180; y++) { const u = (y - 141) / 39, xa = Math.round(lerp(132, 112, u)), xb = Math.round(lerp(188, 208, u));
    for (let x = xa; x <= xb; x++) { const a = x - xa, b = xb - x; let c = J.alf;
      if (a < 1 || b < 1) c = J.alfS; else if (a === 2 || b === 2) c = C.oroS; else if (Math.abs(((x - 160 + 400) % 10) - 5) + Math.abs(((y - 141) % 8) - 4) === 3) c = J.alfL;
      pset(x, y, c); } }
  for (let x = 132; x <= 188; x++) pset(x, 141, J.alfS);
  // las dos mesas de las partes, con sus carpetas y su micrófono
  for (const [a, b] of [[72, 122], [198, 248]]) {
    rect(a, 141, b, 145, K); rect(a + 1, 142, b - 1, 143, J.nL); rect(a + 1, 144, b - 1, 144, J.n);
    rect(a + 2, 146, b - 2, 156, K); rect(a + 3, 146, b - 3, 156, J.n); rect(a + 3, 146, b - 3, 147, J.nS);
    for (let x = a + 6; x + 12 < b - 3; x += 16) h_cuarteronJ(R, x, 149, x + 12, 155, J.n, J.nL, J.nS, J.nV, x);
    for (const px of [a + 3, b - 5]) rect(px, 156, px + 2, 158, K);
    h_pilaCarpetasJ(R, a + 4, a + 16, 141, 3, a); h_microJ(R, a + 26, 141, -1, 6); h_vasoJ(R, b - 10, 141);
  }
  // la luz del ventanal que cae en el suelo, con la cruz del parteluz
  if (!noche) for (let y = 141; y < 178; y++) { const d = (y - 141) * 1.1, xa = Math.round(18 + d), xb = Math.round(62 + d), xm = (xa + xb) >> 1;
    for (let x = xa; x <= xb; x++) { if (Math.abs(x - xm) < 2 || Math.abs(y - 156) < 2) continue; if ((x + y) % 2 === 0 || (x - xa > 2 && xb - x > 2)) h_aclaraJ(R, x, y, 0.16, hex('#ffecc0')); } }
  // de noche: la sala más oscura, el ventanal de noche y las luces encendidas con su halo
  if (noche) { h_nocheJ(R, 0, 0, 319, 179); h_fueraJ(R, [11, 23, 45, 97], () => h_ventanaBog(R, true, 'fuera')); h_apliqueJ(R, 70, 36, 1.25); h_apliqueJ(R, 256, 33, 1.6);
    for (const fx of [208, 240]) { rect(fx - 3, 3, fx + 3, 4, J.luzV); for (let y = 6; y < 40; y++) for (let x = fx - y; x <= fx + y; x++) if ((x + y) % 2 === 0) h_aclaraJ(R, x, y, 0.06, h_CALIDA); } }
}

// el hueco del ventanal de arco de la Corte (x 11–45, y 23–97) y los tres tonos de su cielo (de día, el de la sabana,
// algo blanquecino abajo; de noche, el azul de la noche)
const h_huecoBog = (x, y) => x >= 11 && x <= 45 && y <= 97 && (y >= 40 || Math.hypot(x - 28, y - 40) <= 17);

const h_cieloBog = (noche) => (noche ? [h_TJ.no1, h_TJ.no2, h_TJ.no3] : [h_TJ.c1, h_TJ.c2, h_mezJ(h_TJ.c3, hex('#e8e4d8'), 0.4)]);

// el ventanal de arco de la sala (x 8–48, y 18–101). parte 'fuera': lo que se ve por él, el cielo tramado, los cerros
// orientales de Bogotá con la iglesia blanca de Monserrate en lo alto y su teleférico, y la ciudad de ladrillo al pie
// con alguna torre (de noche, oscuro y con sus luces). parte 'marco': el arco de nogal, los parteluces, la imposta y el
// abanico, el alféizar y las cortinas de terciopelo granate recogidas con su borla dorada, con su cenefa y su fleco
function h_ventanaBog(R, noche, parte) {
  const { rect, pset, linea } = R, J = h_TJ, K = C.k;
  if (parte === 'fuera') {
    const cs = h_cieloBog(noche);
    for (let y = 23; y <= 97; y++) for (let x = 11; x <= 45; x++) if (h_huecoBog(x, y)) pset(x, y, cs[Math.max(0, Math.min(2, Math.floor((y - 23) / 75 * 2.6 + h_bay(x, y) - 0.5)))]);
    const P = [[10, 73], [14, 66], [19, 59], [21, 58], [24, 62], [30, 68], [35, 62], [39, 57], [41, 56], [46, 61]];
    const cresta = (x) => { for (let i = 0; i + 1 < P.length; i++) if (x <= P[i + 1][0]) { const [a, ya] = P[i], [b, yb] = P[i + 1]; return ya + (yb - ya) * (x - a) / (b - a); } return 61; };
    for (let x = 11; x <= 45; x++) { const yc = Math.round(cresta(x) + (h(x, 3, 252) - 0.5) * 1.4), sube = cresta(x + 1) < cresta(x - 1);
      for (let y = yc; y <= 97; y++) { if (!h_huecoBog(x, y)) continue;
        let c = noche ? (y === yc ? hex('#2e4048') : h(x, y, 253) < 0.3 ? hex('#141e22') : hex('#1a282c')) : y === yc ? J.ceL : h(x, y, 253) < 0.28 ? J.ceS : sube && y < yc + 8 ? J.ceL : J.ce;
        if (!noche && y > yc + 16 && h(x, y, 254) < 0.4) c = J.ceS; if (noche && y > 70 && h(x, y, 255) < 0.05) c = J.luzV; pset(x, y, c); } }
    for (let i = 0; i < 9; i++) pset(20 - i, 59 + i * 2, noche ? hex('#3a4a52') : J.ceD);
    rect(18, 54, 23, 57, hex('#f4f2ea')); rect(22, 54, 23, 57, hex('#c8c4b8')); rect(18, 52, 18, 54, hex('#f4f2ea')); rect(23, 52, 23, 54, hex('#c8c4b8')); pset(20, 53, C.rojoS); pset(21, 53, C.rojoS); pset(20, 56, K);
    let bx = 11, k = 0;
    while (bx <= 45) { const w = 3 + Math.floor(h(k, 1, 256) * 4), torre = k === 4 || k === 7, alt = (torre ? 14 : 4) + Math.floor(h(k, 2, 256) * 8), top = 97 - alt;
      const [cb, cL, cS] = torre ? [hex('#c8c4bc'), hex('#e4e0d8'), hex('#9a968e')] : [J.lad, J.ladL, J.ladS];
      for (let x = bx; x < bx + w && x <= 45; x++) for (let y = top; y <= 97; y++) { if (!h_huecoBog(x, y)) continue;
        let c = noche ? hex('#2a2024') : x === bx ? cL : x === bx + w - 1 ? cS : cb; if (y === top) c = noche ? hex('#3a2e30') : cL;
        if ((y - top) % 3 === 2 && (x - bx) % 2 === 1 && y < 96) c = noche ? (h(x, y, 257) < 0.4 ? J.luzV : hex('#1a1416')) : cS; pset(x, y, c); }
      bx += w; k++; }
    return;
  }
  for (let y = 18; y <= 97; y++) for (let x = 6; x <= 50; x++) { const e = y >= 40 ? Math.abs(x - 28) - 17 : Math.hypot(x - 28, y - 40) - 17; if (e <= 0 || e > 3.3) continue; pset(x, y, e > 2.5 ? K : e > 1.6 ? J.nS : e < 0.9 ? J.nL : J.n); }
  rect(27, 23, 28, 97, J.nS); rect(27, 23, 27, 97, J.nL); for (const y of [40, 59, 78]) { rect(11, y, 45, y + 1, J.nS); rect(11, y, 45, y, J.nL); }
  for (let a = Math.PI; a <= Math.PI * 2; a += 0.05) pset(Math.round(28 + Math.cos(a) * 6), Math.round(40 + Math.sin(a) * 6), J.nS);
  for (const a of [-2.6, -2.05, -1.1, -0.55]) linea(Math.round(28 + Math.cos(a) * 6), Math.round(40 + Math.sin(a) * 6), Math.round(28 + Math.cos(a) * 16.5), Math.round(40 + Math.sin(a) * 16.5), J.nS);
  rect(4, 98, 52, 101, K); rect(5, 98, 51, 99, J.nL); rect(5, 100, 51, 101, J.nS);
  for (const [a, b, lado] of [[1, 14, -1], [42, 55, 1]]) for (let y = 22; y <= 106; y++) {
    const ancho = y < 70 ? lerp(13, 4, ((y - 22) / 48) ** 1.6) : lerp(4, 9, Math.sqrt((y - 70) / 36)), xi = Math.round(lado < 0 ? a : b - ancho), xf = Math.round(lado < 0 ? a + ancho : b);
    for (let x = xi; x <= xf; x++) { const f = Math.sin((x - xi) * 1.25 + y * 0.025 * lado); pset(x, y, x === xi || x === xf ? K : f > 0.5 ? J.tercL : f < -0.45 ? J.tercS : J.terc); } }
  for (const bx2 of [5, 49]) { rect(bx2 - 2, 69, bx2 + 2, 71, C.oroS); rect(bx2 - 1, 70, bx2 + 1, 70, C.oro); rect(bx2, 72, bx2, 76, C.oroS); rect(bx2 - 1, 76, bx2 + 1, 79, C.oro); pset(bx2 - 1, 79, C.oroS); pset(bx2 + 1, 79, C.oroS); }
  rect(0, 16, 57, 22, K); rect(0, 17, 57, 21, J.terc); rect(0, 17, 57, 17, J.tercL);
  for (let x = 0; x <= 57; x++) { const f = (x % 10) / 10, yy = 22 + Math.round(Math.sin(f * Math.PI) * 3); for (let y = 22; y <= yy; y++) pset(x, y, y === yy ? K : J.tercS); if (x % 2 === 0) pset(x, yy + 1, C.oro); }
}

// el estrado de la Corte: el tablero (y 100) con su canto, el frente de cuarterones con el medallón dorado de la balanza
// y el zócalo; la tarima de dos escalones; encima, los micrófonos, las carpetas, un libro y la jarra de agua
function h_estradoCorte(R) {
  const { rect, pset, disco } = R, J = h_TJ, K = C.k;
  rect(42, 135, 278, 141, K); rect(43, 136, 277, 137, J.nL); rect(43, 138, 277, 140, J.nS);
  rect(48, 130, 272, 135, K); rect(49, 131, 271, 132, J.nL); rect(49, 133, 271, 134, J.nS);
  rect(56, 104, 264, 130, K); rect(57, 105, 263, 129, J.n); rect(57, 105, 263, 106, J.nS); rect(57, 127, 263, 129, J.nS); rect(57, 127, 263, 127, J.nL);
  for (let k = 0; k < 7; k++) { const x = 61 + k * 29; if (k === 3) continue; h_cuarteronJ(R, x, 109, x + 23, 124, J.n, J.nL, J.nS, J.nV, 70 + k); }
  for (let k = 0; k < 8; k++) { const x = 58 + k * 29; rect(x, 107, x, 126, J.nL); }
  disco(160, 116, 8, K); disco(160, 116, 7, C.oroS); disco(160, 116, 6, C.oro); disco(160, 116, 5, J.nD); R.icono('balanza', 157, 113, C.oro, K, 1); pset(155, 111, C.oroL);
  rect(52, 99, 268, 104, K); rect(53, 100, 267, 101, J.nL); rect(53, 102, 267, 103, J.n); for (let x = 60; x < 262; x += 7) pset(x, 100, hex('#a8784e'));
  for (const mx of [112, 144, 176, 208]) h_microJ(R, mx, 100, mx < 160 ? 1 : -1, 6);
  h_pilaCarpetasJ(R, 62, 78, 99, 3, 11); rect(236, 95, 247, 99, K); rect(237, 96, 246, 98, hex('#8a2a2a')); rect(237, 96, 246, 96, hex('#b84a3a')); rect(245, 96, 246, 98, C.papel);
  rect(250, 89, 256, 99, K); rect(251, 90, 255, 98, J.vidrio); rect(251, 93, 255, 98, J.agua); pset(251, 90, C.blanco); rect(257, 92, 258, 95, K);
}

// el público de la sala: dos filas de bancos de nogal a cada lado, con sus bustos (uno se abanica, otra lee el periódico,
// otro da cabezadas) y el respaldo con su remate
const h_PUBJ = [
  ['rizos', tela('#4a5a8a', '#34406a', { H: '#1c1424', h: '#3a3046', S: '#c8906a', s: '#9a6444' })], ['mujer', tela('#a84a5a', '#7a3440', { V: '#2a1a14', H: '#3a2418', S: '#e0b090', s: '#b8805a' })],
  ['calvo', tela('#5a6a5a', '#3e4e3e', { W: '#8c8ca0', S: '#a8704a', s: '#7e4e30' })], ['mujer', tela('#d8c8a0', '#b0a078', { V: '#8a5a2a', H: '#a8743c', S: '#f0c8a0', s: '#c8946a' })],
  ['rizos', tela('#6a4a3a', '#4e3428', { H: '#5a3a24', h: '#7a5434', S: '#e8b48a', s: '#c08458' })], ['calvo', tela('#2a3a5a', '#1c2a44', { W: '#d8d8e0', S: '#f0c8a0', s: '#c8946a' })],
  ['mujer', tela('#3a6a6a', '#2a4e4e', { V: '#1c1424', H: '#2a2030', S: '#8a5a3a', s: '#6a4028' })], ['rizos', tela('#8a8a92', '#6a6a72', { H: '#c8c8d0', h: '#a8a8b0', S: '#e8b48a', s: '#c08458' })],
  ['calvo', tela('#7a3a2a', '#5a2a1e', { W: '#3a2418', S: '#c8906a', s: '#9a6444' })], ['mujer', tela('#4a4a7a', '#34345a', { V: '#b8943a', H: '#d8b860', S: '#f0c8a0', s: '#c8946a' })],
  ['rizos', tela('#5a7a4a', '#425a36', { H: '#1c1424', h: '#3a3046', S: '#a8704a', s: '#7e4e30' })], ['mujer', tela('#c87a4a', '#9a5a34', { V: '#3a2418', H: '#5a3a24', S: '#e0b090', s: '#b8805a' })],
];

function h_publicoCorte(R, t) {
  const { rect, pset } = R, J = h_TJ, K = C.k;
  const banco = (x0, x1, y, xin) => { rect(x0, y, x1, y + 5, K); rect(x0, y + 1, x1, y + 4, J.n); rect(x0, y + 1, x1, y + 1, J.nL); rect(x0, y + 4, x1, y + 4, J.nS);
    rect(xin - 2, y - 3, xin + 2, y + 9, K); rect(xin - 1, y - 2, xin + 1, y + 8, J.nL); rect(xin + 1, y - 2, xin + 1, y + 8, J.nS); pset(xin, y - 3, C.oroS); };
  [[[5, 21, 37], 113, 0, 50, 52], [[1, 17, 33], 129, 0, 54, 56], [[274, 290, 306], 113, 268, 319, 266], [[270, 286, 302], 129, 264, 319, 262]].forEach(([xs, y, x0, x1, xin], fila) => {
    xs.forEach((x, i) => { const k = fila * 3 + i, [tipo, tl] = h_PUBJ[k], fase = (t + k * 2.3) % 11, duerme = k === 7 && fase > 6 && fase < 9.5;
      R.busto(tipo, tl, x, y + (duerme && fase > 6.6 ? 1 : 0), duerme ? 400.05 - x * 0.03 : t + k * 1.1);
      if (k === 1) { const ab = Math.round(Math.sin(t * 9) * 1.5); rect(x + 9, y + 3 + ab, x + 12, y + 8 + ab, K); rect(x + 10, y + 4 + ab, x + 11, y + 7 + ab, C.blanco); pset(x + 9, y + 9, hex('#f0c8a0')); }
      if (k === 10) { const p = Math.floor(t / 3.1) % 2; rect(x - 1, y + 6, x + 9, y + 12, K); rect(x, y + 7, x + 8, y + 12, hex('#ecead8')); for (let j = 0; j < 3; j++) rect(x + 1, y + 8 + j * 2, x + 7 - (j + p) % 3, y + 8 + j * 2, hex('#8a8a96')); rect(x + 4, y + 7, x + 4, y + 12, hex('#c8c4b4')); } });
    banco(x0, x1, y + 10, xin); if (fila % 2) { rect(x0, y + 16, x1, y + 22, K); rect(x0, y + 17, x1, y + 21, J.nS); rect(x0, y + 17, x1, y + 17, J.n); for (let lx = x0 + 6; lx < x1; lx += 18) rect(lx, y + 22, lx + 1, y + 25, K); } });
}

function h_corteCerca(R, t, o) {
  const { rect, pset, disco, poligono, linea } = R, J = h_TJ, K = C.k;
  R.copiar(h_capaJ(R, 'cc', () => h_corteCercaFijo(R, o.placa ?? '7')));
  // las luces de la sala, desenfocadas, que brillan despacio
  for (const [x, y, r, k] of [[96, 30, 4, 0], [206, 18, 3, 1], [252, 40, 3, 2], [70, 74, 3, 3], [190, 66, 4, 4], [300, 82, 5, 5]]) { const v = 0.5 + 0.5 * Math.sin(t * 0.9 + k * 1.7);
    for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const e = Math.hypot(i, j) / r; if (e <= 1 && (e < 0.7 || (i + j) % 2 === 0)) pset(x + i, y + j, e >= 0.7 ? hex('#8a6a40') : v > 0.5 ? hex('#ecc890') : hex('#c8a870')); } }
  // la bandera de Colombia, desenfocada, que ondea despacio
  for (let x = 232; x <= 262; x++) { const off = Math.round(Math.sin(x * 0.18 - t * 1.6) * 1.6);
    for (let y = 22 + off; y <= 94 + off; y++) { const v = (y - 22 - off) / 72, borde = x < 234 || x > 260 || y < 24 + off || y > 92 + off; if (borde && (x + y) % 2) continue;
      const c = v < 0.5 ? hex('#c8a42a') : v < 0.75 ? hex('#2a3a7a') : hex('#9a2a2e'); pset(x, y, Math.sin(x * 0.18 - t * 1.6) > 0.5 ? h_mezJ(c, hex('#ffffff'), 0.12) : c); } }
  // dos magistrados en penumbra en sus sillones, que se mueven, y alguien que cruza al fondo de vez en cuando
  for (const [x, k] of [[96, 0], [224, 1]]) { const dx = Math.round(Math.sin(t * 0.7 + k * 2) * 2), c = hex('#24160e'); disco(x + dx, 92, 9, c); disco(x + dx, 76 + (Math.sin(t * 0.9 + k) > 0.85 ? 1 : 0), 5, c); }
  { const u = (t % 9) / 4; if (u < 1) { const x = Math.round(lerp(-16, 330, u)), y = 84 + Math.round(Math.abs(Math.sin(u * 22)) * 2); disco(x, y + 12, 9, hex('#1e140c')); disco(x, y - 2, 5, hex('#1e140c')); } }
  // la cadenita de la lámpara, que se mece
  { const b = Math.round(Math.sin(t * 1.3) * 1.2); for (let j = 0; j < 8; j++) pset(58 + (j > 4 ? b : 0), 101 + j, j % 2 ? C.oroS : C.oro); pset(58 + b, 109, C.oroL); }
  // el mazo: descansa junto al taco o, con o.golpe, la mano del magistrado lo levanta y da en el taco
  const g = o.golpe, d = g == null ? 1e9 : t - g;
  let th = 0.16, alza = 0;
  if (d >= -1.3 && d < -0.12) { const s = h_sv((d + 1.3) / 1.18); th = lerp(0.16, 1.1, s); alza = 12 * s; }
  else if (d >= -0.12 && d < 0) { const s = (d + 0.12) / 0.12; th = 1.1 * (1 - s * s); alza = 12 * (1 - s); }
  else if (d >= 0 && d < 0.26) th = 0.12 * Math.sin(d / 0.26 * Math.PI);
  else if (d >= 0.26) th = 0;
  const hunde = d >= 0 && d < 0.1 ? 1 : 0;
  if (d >= 0 && d < 0.5) { const rx = 30 + d * 110, ry = rx / 6; for (let a = 0; a < Math.PI * 2; a += 0.02) { const x = Math.round(240 + Math.cos(a) * rx), y = Math.round(144 + Math.sin(a) * ry); if (y > 101 && y < 167 && Math.round(a * 50) % 3) h_aclaraJ(R, x, y, 0.32 * (1 - d / 0.5), hex('#ffe6aa')); } }
  h_tacoJ(R, 240, 143 + hunde);
  if (o.mazo !== false) {
    if (g == null) h_mazoJ(R, 290, 159, -0.06, 54);
    else { h_mazoJ(R, 298, 133 - Math.round(alza), th, 58); if (o.mano !== false) mano(R, 304, 133 - Math.round(alza), -1, '#1c1c24'); }
  }
  if (d >= 0 && d < 0.36) for (let k = 0; k < 7; k++) { const a = -Math.PI + 0.25 + k / 6 * (Math.PI - 0.5), r = 22 + d * 70; linea(Math.round(240 + Math.cos(a) * r * 0.8), Math.round(132 + Math.sin(a) * r * 0.45), Math.round(240 + Math.cos(a) * (r + 7) * 0.8), Math.round(132 + Math.sin(a) * (r + 7) * 0.45), C.oroL); }
  return { suelo: 180, libre: [0, 0], moneda: [160, 120], tapete: [104, 102, 216, 140], taco: [240, 140], mazo: [240, 133], mano: [304, 133], lampara: [40, 96], expediente: [58, 150], placa: [262, 108] };
}

// el taco del mazo (cx, y la cara de arriba): sombra, cuerpo torneado con sus surcos y los anillos de la veta
function h_tacoJ(R, cx, y0) {
  const { rect, pset } = R, K = C.k, M = [hex('#6a3a1e'), hex('#8e5430'), hex('#46220e'), hex('#b07040')];
  for (let j = 0; j <= 4; j++) for (let i = -28; i <= 28; i++) if ((i / 28) ** 2 + (j / 4) ** 2 < 1 && (i + j) % 2 === 0) pset(cx + 4 + i, y0 + 8 + j, hex('#24140a'));
  rect(cx - 21, y0, cx + 21, y0 + 7, K); for (let x = cx - 20; x <= cx + 20; x++) rect(x, y0, x, y0 + 6, x < cx - 14 ? M[3] : x > cx + 12 ? M[2] : M[1]); rect(cx - 20, y0 + 3, cx + 20, y0 + 3, M[2]); rect(cx - 20, y0 + 5, cx + 20, y0 + 5, M[3]);
  for (let j = -4; j <= 4; j++) for (let i = -21; i <= 21; i++) { const e = (i / 21) ** 2 + (j / 4) ** 2; if (e >= 1) continue; const r = Math.sqrt(e); pset(cx + i, y0 + j, r > 0.88 ? K : r > 0.78 ? M[0] : Math.floor(r * 5 + h(i >> 2, 0, 126) * 0.6) % 2 ? M[3] : M[1]); }
  for (let i = -12; i <= -3; i++) pset(cx + i, y0 - 2, hex('#d89058'));
}

// el mazo, girado sobre el extremo de su mango (px, py; th: la inclinación sobre la horizontal; L: el largo): la cabeza
// torneada con sus dos aros dorados y las testas claras, el mango con su empuñadura
function h_mazoJ(R, px, py, th, L) {
  const K = C.k, M = [hex('#6a3a1e'), hex('#8e5430'), hex('#46220e'), hex('#b07040')], c = Math.cos(th), s = Math.sin(th), hx = px - L * c, hy = py - L * s;
  const q = (u, w) => [Math.round(hx - s * u + c * w), Math.round(hy + c * u + s * w)], pol = (pts, col) => R.poligono(pts.map(([u, w]) => q(u, w)), col);
  pol([[-2, 9], [2, 9], [2, L - 10], [-2, L - 10]], K); pol([[-1, 9], [1, 9], [1, L - 10], [-1, L - 10]], M[1]); pol([[-1, 11], [0, 11], [0, L - 11], [-1, L - 11]], M[3]);
  pol([[-3, L - 11], [3, L - 11], [3, L + 3], [-3, L + 3]], K); pol([[-2, L - 10], [2, L - 10], [2, L + 2], [-2, L + 2]], M[0]); for (const w of [L - 7, L - 3]) pol([[-2, w], [2, w], [2, w + 1], [-2, w + 1]], M[2]);
  pol([[-12, -6], [-10, -8], [10, -8], [12, -6], [12, 6], [10, 8], [-10, 8], [-12, 6]], K);
  pol([[-11, -5], [-9, -7], [9, -7], [11, -5], [11, 5], [9, 7], [-9, 7], [-11, 5]], M[0]);
  pol([[-10, -6], [10, -6], [10, -3], [-10, -3]], M[1]); pol([[-9, -5], [9, -5], [9, -4], [-9, -4]], M[3]); pol([[-10, 4], [10, 4], [10, 6], [-10, 6]], M[2]);
  for (const u0 of [-8, 6]) { pol([[u0, -7], [u0 + 2, -7], [u0 + 2, 7], [u0, 7]], C.oroS); pol([[u0, -7], [u0 + 1, -7], [u0 + 1, 7], [u0, 7]], C.oro); }
  for (const u0 of [-11, 10]) pol([[u0, -5], [u0 + 1, -5], [u0 + 1, 5], [u0, 5]], M[3]);
}

// lo fijo de la mesa del mazo: la sala desenfocada detrás y el tablero con sus objetos
function h_corteCercaFijo(R, placa) {
  const { rect, pset, disco, linea, poligono } = R, J = h_TJ, K = C.k, F = [hex('#2e1f14'), hex('#38261a'), hex('#432e1f'), hex('#4e3624')];
  // la pared de nogal desenfocada: paneles en bandas suaves con la moldura borrosa
  for (let y = 0; y < 101; y++) for (let x = 0; x < 320; x++) { const p = ((x + 9) % 44) / 44, panel = p > 0.14 && p < 0.88, v = y < 46 ? 1 : y < 54 ? 3 : 2; pset(x, y, F[Math.max(0, Math.min(3, (panel ? v : v - 1) + (h_bay(x, y) < 0.3 ? -1 : 0)))]); }
  // el ventanal brillante, arriba a la izquierda, con la cruz borrosa y su luz que se derrama
  for (let y = 16; y < 84; y++) for (let x = 4; x < 64; x++) { const e = Math.max(Math.abs(x - 34) / 30, Math.abs(y - 50) / 34); if (e > 1) continue; const bd = e > 0.9 ? 2 : e > 0.8 ? 1 : 0; if (bd === 2 && (x + y) % 2) continue;
    pset(x, y, bd === 2 ? hex('#6a5038') : bd === 1 ? hex('#a8906c') : Math.abs(x - 34) < 2 || Math.abs(y - 46) < 2 ? hex('#d8ccb0') : y < 40 ? hex('#eef0ec') : hex('#e4e8dc')); }
  for (let y = 10; y < 100; y++) for (let x = 0; x < 90; x++) { const e = Math.hypot(x - 34, (y - 50) * 1.2) / 58; if (e < 1 && e > 0.55 && h_bay(x, y) < (1 - e) * 0.8) h_aclaraJ(R, x, y, 0.18, hex('#f0e0c0')); }
  // el escudo, desenfocado: el cóndor oscuro y el aro de oro con el campo azul
  disco(186, 54, 18, (x, y, d) => (d > 0.84 ? ((x + y) % 2 ? hex('#7a6030') : hex('#5a4424')) : d > 0.62 ? hex('#a8863a') : y < 52 ? hex('#2e3a6e') : hex('#cfd2d8')));
  disco(186, 36, 5, hex('#221c1c')); for (const s of [-1, 1]) for (let i = 0; i < 14; i++) disco(186 + s * (5 + i), 34 - i * 0.4, 2.6 - i * 0.1, hex('#221c1c'));
  // los sillones granates de los magistrados, desenfocados
  for (const cx of [96, 128, 160, 192, 224]) for (let y = cx === 160 ? 54 : 62; y < 101; y++) for (let x = cx - 13; x <= cx + 13; x++) { const borde = Math.abs(x - cx) > 11 || y < (cx === 160 ? 56 : 64); if (borde && (x + y) % 2) continue; pset(x, y, borde ? hex('#3a1a18') : x < cx - 4 ? hex('#5e2024') : hex('#4a181c')); }
  // el tablero de nogal pulido: vetas que se abren hacia delante, el filo de atrás y el reflejo del ventanal y de la bandera
  for (let y = 101; y < 168; y++) { const u = (y - 101) / 67; for (let x = 0; x < 320; x++) pset(x, y, u < 0.3 ? J.nS : J.n); }
  for (let k = 0; k < 26; k++) { const y0 = 103 + Math.round((k / 26) ** 1.4 * 64); for (let x = 0; x < 320; x++) if (h(x >> 4, k, 124) < 0.75 && (x + k * 13) % 47 < 34) pset(x, y0 + Math.round(Math.sin(x * 0.035 + k) * 1.3), k % 3 ? J.nV : J.nD); }
  rect(0, 101, 319, 101, J.nL); rect(0, 102, 319, 102, J.nV);
  for (let y = 103; y < 160; y++) { const m = 0.32 * (1 - (y - 103) / 57); for (let x = 12 + Math.round((y - 103) * 0.1); x < 58 - Math.round((y - 103) * 0.1); x++) if (h_bay(x, y) < 0.6) h_aclaraJ(R, x, y, m, hex('#f4ead8')); }
  for (let y = 103; y < 120; y++) for (let x = 234; x < 260; x++) if (h_bay(x, y) < 0.5) h_aclaraJ(R, x, y, 0.1 * (1 - (y - 103) / 17), y < 108 ? hex('#e8c040') : y < 114 ? hex('#3a4a9a') : hex('#c83a3a'));
  // el canto de delante con su filete dorado
  rect(0, 168, 319, 168, K); rect(0, 169, 319, 170, J.nL); rect(0, 171, 319, 179, J.n); rect(0, 173, 319, 173, C.oroS); rect(0, 176, 319, 179, J.nS); for (let x = 0; x < 320; x += 9) pset(x, 173, C.oro);
  // la luz de la lámpara en la mesa
  for (let j = -12; j <= 12; j++) for (let i = -40; i <= 40; i++) { const e = (i / 40) ** 2 + (j / 12) ** 2; if (e < 1 && h_bay(40 + i, 126 + j) < (1 - e) * 0.9) h_aclaraJ(R, 40 + i, 126 + j, 0.16, h_CALIDA); }
  // el vade de cuero verde con su filete de oro y sus cantoneras, en el centro (donde cae la moneda)
  const vade = [[110, 103], [210, 103], [220, 140], [100, 140]]; poligono(vade.map(([x, y]) => [x + (x < 160 ? -1 : 1), y + (y < 120 ? -1 : 1)]), K); poligono(vade, J.cuV);
  poligono([[113, 105], [207, 105], [215, 137], [105, 137]], C.oroS); poligono([[114, 106], [206, 106], [214, 136], [106, 136]], J.cuV);
  for (let y = 107; y < 136; y++) for (let x = 106; x < 215; x++) if (h(x >> 1, y, 128) < 0.1) pset(x, y, J.cuVS);
  for (let y = 106; y < 114; y++) for (let x = 120; x < 200; x++) if ((x + y) % 2 === 0) h_aclaraJ(R, x, y, 0.08, hex('#d8f0e0'));
  for (const [x, y, s] of [[100, 140, 1], [220, 140, -1], [110, 103, 1], [210, 103, -1]]) { poligono([[x, y], [x + s * 9, y], [x + s * 2, y + (y < 120 ? 6 : -6)]], hex('#2a1a10')); pset(x + s * 2, y + (y < 120 ? 1 : -1), C.oroS); }
  // la lámpara verde de banquero: la peana de latón, la varilla y la pantalla de cristal verde con su luz de dentro
  for (let j = -4; j <= 4; j++) for (let i = -14; i <= 14; i++) if ((i / 14) ** 2 + (j / 4) ** 2 < 1) pset(40 + i, 132 + j, j < -1 ? C.oroL : j < 2 ? C.oro : C.oroS);
  rect(26, 131, 54, 131, K); rect(39, 101, 41, 129, K); rect(40, 101, 40, 129, C.oro);
  poligono([[16, 102], [20, 92], [60, 92], [64, 102]], K); poligono([[17, 101], [21, 93], [59, 93], [63, 101]], (x, y) => (y < 95 ? hex('#4aa868') : x < 30 ? hex('#3a8a54') : hex('#1e6a3a')));
  for (let x = 24; x < 56; x += 3) pset(x, 95, hex('#6ac888')); rect(17, 101, 63, 102, hex('#fff0b0')); rect(15, 100, 17, 103, C.oroS); rect(63, 100, 65, 103, C.oroS); disco(40, 91, 1.6, C.oro);
  // el expediente: el legajo grueso de tapas de cartón, los cantos de las hojas y la cinta roja con su lazo
  poligono([[16, 160], [26, 140], [94, 140], [90, 160]], K); poligono([[18, 158], [27, 141], [93, 141], [89, 158]], hex('#d8c08a'));
  rect(17, 159, 90, 166, K); for (let y = 160; y < 166; y++) rect(18, y, 89, y, y % 2 ? hex('#f0e8d4') : hex('#c8b898')); rect(18, 165, 89, 165, hex('#a89878'));
  for (let k = 0; k < 4; k++) linea(30 + k * 12, 144, 28 + k * 12, 156, hex('#b89e6a'));
  linea(56, 141, 52, 166, C.rojo); linea(57, 141, 53, 166, C.rojoS); linea(18, 151, 91, 149, C.rojo); linea(18, 152, 91, 150, C.rojoS);
  poligono([[54, 150], [46, 146], [47, 154]], C.rojo); poligono([[54, 150], [62, 146], [61, 154]], C.rojo); pset(54, 150, C.rojoS); linea(53, 151, 48, 160, C.rojo); linea(55, 151, 60, 160, C.rojo);
  // la placa con su número en el bloque de madera
  poligono([[244, 117], [248, 104], [284, 104], [288, 117]], K); poligono([[245, 116], [249, 105], [283, 105], [287, 116]], J.nL); rect(250, 106, 282, 114, C.oroS); rect(251, 107, 281, 113, C.oro); rect(251, 107, 281, 107, C.oroL);
  R.numero(String(placa), 266, 114, { centro: true, color: J.nD, sombra: false });
  // el portaplumas con dos plumas y el tintero, y el vaso de agua
  rect(292, 108, 306, 120, K); rect(293, 109, 305, 119, C.oroS); rect(293, 109, 305, 110, C.oro); linea(296, 108, 293, 94, K); linea(297, 108, 294, 94, hex('#2a3a7a')); linea(302, 108, 306, 96, K); linea(303, 108, 307, 96, hex('#1c1c24')); pset(294, 94, C.oroL); pset(307, 96, C.oroL);
  rect(308, 112, 318, 120, K); rect(309, 113, 317, 119, hex('#2a2a3a')); rect(309, 113, 317, 113, hex('#5a5a6a')); disco(313, 112, 2, hex('#1a1a26'));
  rect(222, 100, 230, 116, K); rect(223, 101, 229, 115, J.vidrio); rect(223, 106, 229, 115, J.agua); rect(223, 101, 223, 114, C.blanco); rect(228, 107, 228, 114, hex('#6a98c0'));
}

function h_arbGeneral(R, t, o) {
  const noche = o.luz === 'noche', J = h_TJ, K = C.k, { pset, rect } = R;
  const fondo = h_capaJ(R, 'ag' + noche, () => h_arbFijo(R, noche)); R.copiar(fondo);
  // por el ventanal: las nubes a tres velocidades, los pájaros y algún avión; las torres, los parteluces y los estores
  // por delante, y las tres sillas de espaldas recortadas contra la luz
  h_cieloJ(R, t, 101, 19, 219, 89, { noche, pajaros: true, avion: true, escala: 0.9 });
  h_pegaJ(R, h_frenteJ(R, 'agv' + noche, fondo, [101, 19, 219, 89], noche ? [J.no1, J.no2, J.no3] : [J.c1, J.c2, J.c3]), 101, 19, 219, 89);
  // la vida de las sillas (un codo, una hoja, un hombro) y el micrófono de la presidenta, encendido
  [130, 160, 190].forEach((cx, k) => h_vidaSillaJ(R, cx, 54, 12, t, k));
  if (Math.floor(t / 3) % 3) pset(158, 80, C.rojo);
  // las dos pantallas: la videollamada con el recuadro de quien habla y el documento que corre; y el reloj
  h_pantallaVideoJ(R, 66, 36, 94, 54, t); h_pantallaDocJ(R, 228, 42, 252, 58, t);
  h_relojJ(R, 240, 27, 6, t, noche ? 20.6 : 11.2, 1 / 60, J.alS);
  // las cajas de archivo que se amontonan junto a la mesa
  h_cajasJ(R, 4, 158, o.carpetas ?? 0.3, t);
  // el caballete con el dibujo del montón (que se encoge con o.monton y se desenrolla con o.despliega)
  h_caballeteJ(R, t, 252, 118, 0.7, o.monton ?? 1, o.despliega ?? 1, 160);
  // de día, las motas de polvo en la luz del ventanal
  if (!noche) for (let k = 0; k < 12; k++) { const fy = (h(k, 3, 281) * 50 + t * (2 + h(k, 4, 281) * 2)) % 50, x = Math.round(104 + h(k, 5, 281) * 112 + Math.sin(t * 0.5 + k) * 3), y = Math.round(90 + fy); if (Math.sin(t * 1.3 + k * 2) > -0.1) pset(x, y, hex('#fff8e0')); }
  return { suelo: 160, libre: [70, 250], sillas: [[130, 70], [160, 68], [190, 70]], estrado: [98, 222, 86], mesa: [36, 212, 134], mesas: [[36, 124, 134], [136, 212, 134]], detras: 144, abogados: [60, 100, 174],
    caballete: [252, 97], monton: [252, 118], puerta: [14, 56, 116], ventana: [100, 18, 220, 90], cajas: [4, 34, 158] };
}

// lo fijo de la sala del arbitraje (un búfer por luz)
function h_arbFijo(R, noche) {
  const { rect, pset, disco, linea, poligono } = R, J = h_TJ, K = C.k;
  // el techo de placas blancas con su rejilla, la tira de luz y el detector de humo
  rect(0, 0, 319, 12, J.te); for (let x = 0; x < 320; x += 20) rect(x, 0, x, 12, J.teS); rect(0, 6, 319, 6, J.teS);
  rect(186, 2, 266, 4, J.teS); rect(187, 2, 265, 3, J.teL); for (let x = 184; x < 268; x++) for (let y = 5; y < 12; y++) if ((x + y) % 2 === 0) h_aclaraJ(R, x, y, 0.05, J.teL);
  disco(226, 9, 2, J.teS); disco(226, 9, 1, J.teL); pset(226, 9, C.rojo);
  rect(0, 12, 319, 13, J.gpS);
  // las paredes de listones de fresno (con sus juntas, su veta y la luz que baja) y los paneles grises con sus juntas
  rect(0, 14, 319, 116, J.f);
  for (let x = 0; x < 320; x += 4) { rect(x + 3, 14, x + 3, 116, J.fD); if (x % 12 === 0) rect(x, 14, x, 116, J.fL); for (let y = 14; y < 116; y++) if (h(x, y >> 2, 282) < 0.12) pset(x + 1 + (y % 2), y, J.fV); }
  for (let y = 14; y < 116; y++) for (let x = 0; x < 320; x++) if (y > 90 && h_bay(x, y) < (y - 90) / 60) pset(x, y, h_mezJ(R.pget(x, y), J.fD, 0.35));
  for (const [a, b] of [[60, 100], [220, 258]]) { rect(a, 14, b, 116, J.gp); rect(a, 14, a, 116, J.gpD); rect(b, 14, b, 116, J.gpD); rect(a + 1, 14, a + 1, 116, J.gpL); rect(a, 66, b, 66, J.gpS); rect(a, 67, b, 67, J.gpL);
    for (let y = 14; y < 116; y++) for (let x = a + 2; x < b; x++) if (h(x, y, 283) < 0.06) pset(x, y, J.gpS); }
  // el ventanal: el marco de aluminio oscuro (el cielo, las torres y lo de delante van en h_ventanaArb)
  rect(98, 16, 222, 92, J.gpD); rect(99, 17, 221, 91, J.alS);
  if (noche) rect(101, 19, 219, 89, h_VACIO); else h_ventanaArb(R, false, [101, 19, 219, 89], 'fuera');
  h_ventanaArb(R, false, [101, 19, 219, 89], 'marco');
  rect(96, 90, 224, 93, K); rect(97, 90, 223, 91, J.gpL); rect(97, 92, 223, 92, J.gpS);
  // la puerta doble con sus tiradores de acero, sus mirillas, el marco y el pictograma de salida encima
  h_puertaArbJ(R, 14, 56, 72, 116);
  rect(28, 63, 42, 69, K); rect(29, 64, 41, 68, hex('#2a9a5a')); rect(31, 65, 31, 67, C.blanco); pset(32, 65, C.blanco); pset(33, 66, C.blanco); rect(36, 66, 39, 66, C.blanco); pset(38, 65, C.blanco); pset(38, 67, C.blanco);
  // las dos pantallas (los marcos) y la esfera del reloj
  rect(63, 33, 97, 57, K); rect(64, 34, 96, 56, hex('#2a2e38')); rect(78, 58, 82, 60, J.gpD);
  rect(225, 39, 255, 61, K); rect(226, 40, 254, 60, hex('#2a2e38'));
  h_relojJ(R, 240, 27, 6, 0, 11.2, 1 / 60, J.alS);
  // el ficus en su maceta blanca
  h_plantaJ(R, 302, 118, 0);
  // el zócalo
  rect(0, 114, 319, 116, J.gpS); rect(0, 114, 319, 114, J.gpL);
  // la moqueta de losetas en perspectiva y el sol del ventanal en ella, partido por los parteluces y las sillas
  h_moquetaJ(R, 0, 117, 319, 179, 160, 20);
  for (let y = 123; y < 152; y++) { const u = (y - 123) / 29, xa = lerp(100, 72, u), xb = lerp(220, 248, u);
    for (let x = Math.round(xa); x <= Math.round(xb); x++) { const p = (x - xa) / (xb - xa); if (Math.abs(p - 0.33) < 0.012 || Math.abs(p - 0.67) < 0.012) continue; if ([0.25, 0.5, 0.75].some((c) => Math.abs(p - c) < 0.05 && u < 0.5)) continue;
      if (h_bay(x, y) < 0.55 - u * 0.25) h_aclaraJ(R, x, y, 0.16, hex('#fff2d0')); } }
  // el estrado: la tarima, la mesa de fresno con sus ranuras y el medallón de la balanza
  rect(88, 112, 232, 122, K); rect(89, 112, 231, 113, J.fL); rect(89, 114, 231, 121, J.fS); rect(89, 114, 231, 114, J.f); for (let x = 92; x < 230; x += 9) rect(x, 115, x, 121, J.fD);
  for (let x = 86; x < 234; x++) if (x % 2) pset(x, 123, J.mqD);
  h_sillasEstrado(R);
  rect(96, 85, 224, 111, K); rect(97, 86, 223, 87, J.fL); rect(97, 88, 223, 89, J.f); rect(97, 90, 223, 110, J.f); rect(97, 90, 223, 90, J.fS);
  for (const y of [96, 104]) { rect(97, y, 223, y, J.fD); rect(97, y + 1, 223, y + 1, J.fL); } for (let y = 91; y < 110; y++) for (let x = 97; x < 223; x++) if (h(x >> 3, y, 284) < 0.08) pset(x, y, J.fV);
  disco(160, 100, 6, K); disco(160, 100, 5, C.oroS); disco(160, 100, 4, hex('#24304e')); R.icono('balanza', 157, 97, C.oro, K, 1);
  for (const [mx, dd] of [[146, 1], [158, -1], [174, -1]]) h_microJ(R, mx, 86, dd, 6);
  rect(110, 82, 122, 85, K); rect(111, 83, 121, 84, C.blanco); rect(196, 80, 200, 85, K); rect(197, 81, 199, 84, J.vidrio);
  // las sillas de malla de los abogados, detrás de las mesas
  for (const cx of [60, 100, 174]) { rect(cx - 8, 117, cx + 8, 138, K); rect(cx - 7, 118, cx + 7, 138, hex('#3a3e48')); for (let y = 119; y < 138; y++) for (let x = cx - 6; x <= cx + 6; x++) if ((x + y) % 2) pset(x, y, hex('#2a2e36')); rect(cx - 7, 118, cx + 7, 119, hex('#5a5e6a')); }
  // el caballete (las patas de atrás)
  h_caballeteJ(R, 0, 252, 118, 0.7, -1, 1, 160);
  if (noche) { h_nocheJ(R, 0, 0, 319, 179); h_fueraJ(R, [101, 19, 219, 89], () => h_ventanaArb(R, true, [101, 19, 219, 89], 'fuera'));
    rect(187, 2, 265, 3, J.luzV); for (let y = 5; y < 70; y++) for (let x = 186 - y; x <= 266 + y; x++) if ((x + y) % 2 === 0 && !(x >= 98 && x <= 222 && y >= 16 && y <= 92) && h(x >> 2, y >> 2, 285) < 0.7) h_aclaraJ(R, x, y, 0.08 * (1 - y / 70), h_CALIDA); }
}

// el ventanal del arbitraje (cl el hueco). parte 'fuera': el cielo tramado y las torres de la ciudad; parte 'marco': los
// parteluces, el travesaño y los estores a medio subir
function h_ventanaArb(R, noche, cl, parte) {
  const J = h_TJ, [x0, y0, x1, y1] = cl, w = x1 - x0;
  if (parte === 'fuera') { const cs = noche ? [J.no1, J.no2, J.no3] : [J.c1, J.c2, J.c3]; for (let y = y0; y <= y1; y++) { const v = (y - y0) / (y1 - y0) * 2.6; for (let x = x0; x <= x1; x++) R.pset(x, y, cs[Math.max(0, Math.min(2, Math.floor(v + h_bay(x, y) - 0.5)))]); }
    h_torresJ(R, cl, y1, 7, noche, 1); return; }
  const mx = [x0 + Math.round(w / 3), x0 + Math.round(w * 2 / 3)];
  for (const x of mx) { R.rect(x - 1, y0, x + 1, y1, J.alS); R.rect(x - 1, y0, x - 1, y1, J.al); }
  R.rect(x0, y0 + 14, x1, y0 + 15, J.alS); R.rect(x0, y0 + 14, x1, y0 + 14, J.al);
  for (const [a, b] of [[x0, mx[0] - 2], [mx[0] + 2, mx[1] - 2], [mx[1] + 2, x1]]) { const baja = y0 + 5 + ((a * 7) % 5);
    for (let y = y0; y <= baja; y++) R.rect(a, y, b, y, (y - y0) % 3 === 2 ? hex('#cfcac0') : hex('#e6e2d8')); R.rect(a, baja + 1, b, baja + 1, J.gpS); R.pset(Math.round((a + b) / 2), baja + 2, J.gpD); }
}

// las tres sillas altas de espaldas del estrado del arbitraje (los respaldos, de y 54 a la mesa)
function h_sillasEstrado(R) { [130, 160, 190].forEach((cx) => h_sillaEspaldas(R, cx, cx === 160 ? 52 : 54, 12, 88)); }

// la puerta doble del arbitraje (x0–x1, y0–y1): el marco gris, las dos hojas de fresno con veta, la junta, los tiradores
// largos de acero, las mirillas esmeriladas y las placas de abajo
function h_puertaArbJ(R, x0, x1, y0, y1) {
  const { rect, pset } = R, J = h_TJ, K = C.k, xm = Math.round((x0 + x1) / 2);
  rect(x0 - 2, y0 - 3, x1 + 2, y1, K); rect(x0 - 1, y0 - 2, x1 + 1, y1, J.gpS); rect(x0 - 1, y0 - 2, x1 + 1, y0 - 2, J.gpL);
  rect(x0 + 1, y0, x1 - 1, y1, K);
  for (const [a, b] of [[x0 + 2, xm - 1], [xm + 1, x1 - 2]]) { rect(a, y0 + 1, b, y1, J.f); rect(a, y0 + 1, a, y1, J.fL); rect(b, y0 + 1, b, y1, J.fS);
    for (let y = y0 + 2; y < y1; y++) if (h(a, y >> 1, 286) < 0.3) pset(a + 2 + Math.floor(h(a, y, 287) * (b - a - 3)), y, J.fV);
    const mx = a + 3; rect(mx, y0 + 5, mx + 2, y0 + 20, K); rect(mx + 1, y0 + 6, mx + 1, y0 + 19, hex('#dfe6e8'));
    rect(a + 1, y1 - 5, b - 1, y1 - 1, J.alS); rect(a + 1, y1 - 5, b - 1, y1 - 5, J.al); }
  rect(xm - 4, y0 + 16, xm - 3, y0 + 30, K); rect(xm + 3, y0 + 16, xm + 4, y0 + 30, K); rect(xm - 4, y0 + 17, xm - 4, y0 + 29, J.al); rect(xm + 3, y0 + 17, xm + 3, y0 + 29, J.al);
}

// la moqueta de losetas en perspectiva (fuga en vx, vy) sobre [x0, y0, x1, y1]: cada loseta con el pelo en otra dirección
// (dos tonos en damero), las juntas finas y el grano
function h_moquetaJ(R, x0, y0, x1, y1, vx, vy, cols = [h_TJ.mq, h_TJ.mqL, h_TJ.mqS, h_TJ.mqD]) {
  for (let y = y0; y <= y1; y++) { const dy = y - vy, jv = Math.floor(1500 / dy), jvA = Math.floor(1500 / (dy - 1));
    for (let x = x0; x <= x1; x++) { const ju = Math.floor((x - vx) / dy * 10), juA = Math.floor((x - 1 - vx) / dy * 10);
      let c = (ju + jv) & 1 ? cols[0] : cols[1]; if (ju !== juA || jv !== jvA) c = cols[3]; else if (h(x, y, 260) < 0.1) c = cols[2]; R.pset(x, y, c); } }
}

// un ficus en su maceta blanca (x el centro, y la base): el tronco, las hojas en racimos de tres verdes que se mecen
function h_plantaJ(R, x, y, t, alto = 56) {
  const { rect, pset, disco } = R, K = C.k;
  rect(x - 9, y - 14, x + 9, y, K); rect(x - 8, y - 13, x + 8, y, hex('#ecebe6')); rect(x - 8, y - 13, x - 6, y, hex('#ffffff')); rect(x + 6, y - 13, x + 8, y, hex('#c8c6c0')); rect(x - 8, y - 13, x + 8, y - 12, hex('#5a4a3a'));
  R.linea(x, y - 13, x - 2, y - alto + 10, hex('#6a5038')); R.linea(x + 1, y - 13, x + 4, y - alto + 16, hex('#6a5038'));
  for (let k = 0; k < 16; k++) { const a = h(k, 1, 288) * Math.PI * 2, rr = h(k, 2, 288), bx = Math.round(x + Math.cos(a) * 12 * rr + Math.sin(t * 0.8 + k) * 0.6), by = Math.round(y - alto * 0.55 - Math.sin(a) * 14 * rr - (k % 4) * 4);
    disco(bx, by, 3.2, hex('#2a5a32')); disco(bx - 1, by - 1, 2, hex('#3e7a44')); pset(bx - 1, by - 2, hex('#6aa868')); }
}

// las pantallas del arbitraje: la videollamada (cuatro recuadros con su gente y el marco amarillo que salta a quien habla)
// y el documento que corre hacia arriba con su barra de desplazamiento
function h_pantallaVideoJ(R, x0, y0, x1, y1, t) {
  const { rect, pset } = R, w = Math.floor((x1 - x0 - 1) / 2), hh = Math.floor((y1 - y0 - 1) / 2), habla = Math.floor(t / 2.4) % 4;
  const caras = [['#2a3a5a', '#e8b48a', '#3a2418'], ['#5a2a3a', '#a8704a', '#1c1424'], ['#3a4a3a', '#f0c8a0', '#c8c8d0'], ['#4a3a2a', '#c8906a', '#5a3a24']];
  for (let k = 0; k < 4; k++) { const a = x0 + (k % 2) * (w + 1), b = y0 + Math.floor(k / 2) * (hh + 1), [ropa, piel, pelo] = caras[k].map(hex);
    rect(a, b, a + w - 1, b + hh - 1, hex(k % 2 ? '#c8ccd4' : '#d8d4c8')); const cx = a + Math.floor(w / 2), mov = k === habla ? Math.round(Math.sin(t * 6) * 0.6) : 0;
    rect(cx - 4, b + hh - 3, cx + 4, b + hh - 1, ropa); rect(cx - 2, b + 2 + mov, cx + 2, b + hh - 4 + mov, piel); rect(cx - 2, b + 2 + mov, cx + 2, b + 2 + mov, pelo); pset(cx - 1, b + 4 + mov, C.k); pset(cx + 1, b + 4 + mov, C.k);
    if (k === habla) { rect(a, b, a + w - 1, b, C.amarillo); rect(a, b + hh - 1, a + w - 1, b + hh - 1, C.amarillo); rect(a, b, a, b + hh - 1, C.amarillo); rect(a + w - 1, b, a + w - 1, b + hh - 1, C.amarillo); } }
  for (let k = 0; k < 6; k++) h_aclaraJ(R, x0 + 14 + k, y0 + k, 0.2, hex('#ffffff'));
}

function h_pantallaDocJ(R, x0, y0, x1, y1, t) {
  const { rect } = R, off = Math.floor(t * 3) % 6;
  rect(x0, y0, x1, y1, hex('#f4f4f0'));
  for (let y = y0 + 1 - off; y < y1; y += 3) if (y > y0) rect(x0 + 2, y, x1 - 4 - ((y * 7) & 7), y, (y * 13) % 5 ? hex('#8a8e9a') : hex('#4a6aa8'));
  rect(x1 - 1, y0, x1, y1, hex('#d0d0d8')); const p = y0 + Math.floor((t * 0.6) % 1 * (y1 - y0 - 4)); rect(x1 - 1, p, x1, p + 3, hex('#8a8e9a'));
}

// las cajas de archivo de cartón que se amontonan junto a la mesa (x0 la izquierda, y la base): o.carpetas 0–1, de una a
// cinco cajas, con sus asas, su etiqueta en blanco y su número; la de arriba llega con un saltito
function h_cajasJ(R, x0, y, c, t) {
  const { rect, pset } = R, K = C.k, n = 1 + Math.floor(Math.max(0, Math.min(1, c)) * 4.99), pos = [[0, 0], [15, 0], [7, -11], [0, -22], [15, -22]];
  for (let i = 0; i < n; i++) { const [dx, dy] = pos[i], x = x0 + dx, yb = y + dy - (i === n - 1 && c * 5 % 1 < 0.08 && c < 1 ? 1 : 0);
    rect(x, yb - 11, x + 15, yb, K); rect(x + 1, yb - 10, x + 14, yb - 1, hex('#c8a46a')); rect(x + 1, yb - 10, x + 14, yb - 9, hex('#dcbc84')); rect(x + 13, yb - 8, x + 14, yb - 1, hex('#a8844a'));
    rect(x + 5, yb - 7, x + 10, yb - 4, hex('#f4f0e4')); rect(x + 6, yb - 6, x + 8, yb - 6, hex('#8a8a96')); rect(x + 6, yb - 5, x + 9, yb - 5, hex('#8a8a96')); rect(x + 3, yb - 9, x + 5, yb - 9, K); }
  for (let i = -8; i <= 26; i++) if (i % 2 === 0) pset(x0 + i + 4, y + 1, h_TJ.mqD);
}

// el caballete del arbitraje (cx el centro, yb la base del montón, e la escala del dibujo): con m < 0 solo las patas de
// atrás (en la capa fija); si no, el pliego con el dibujo (c_monton, de tamaño m, desenrollado hasta des), la repisa,
// las patas de delante, la pinza de arriba y el rollo del pliego mientras se despliega
function h_caballeteJ(R, t, cx, yb, e, m, des, ys) {
  const { rect, linea, pset } = R, J = h_TJ, K = C.k, hw = Math.round(42 * e), yh = yb - Math.round(60 * e), ybot = yb + Math.round(8 * e);
  const pata = (xa, ya, xb, yb2, c) => { linea(xa, ya, xb, yb2, K); linea(xa + 1, ya, xb + 1, yb2, c); linea(xa + 2, ya, xb + 2, yb2, K); };
  if (m < 0) { pata(cx - 1, yh - 5, cx - 1, ys - 8, J.fD); for (let i = -10; i <= 10; i++) if (i % 2 === 0) pset(cx + i, ys - 7, J.mqD); return; }
  pata(cx - hw + 4, yh - 3, cx - hw - 6, ys, J.fS); pata(cx + hw - 6, yh - 3, cx + hw + 4, ys, J.fS);
  for (const x of [cx - hw - 6, cx + hw + 4]) { pset(x, ys + 1, J.mqD); pset(x + 1, ys + 1, J.mqD); pset(x + 2, ys + 1, J.mqD); }
  const yv = yh + Math.round((ybot + 2 - yh) * Math.max(0, Math.min(1, des)));
  if (des > 0.02) { R.recorte([0, yh - 1, 319, yv]); c_monton(R, cx, yb, t, { escala: e, tam: m }); R.recorte(null); }
  if (des < 0.98) { rect(cx - hw - 1, yv - 2, cx + hw + 1, yv + 3, K); rect(cx - hw, yv - 1, cx + hw, yv + 2, J.papel); rect(cx - hw, yv + 1, cx + hw, yv + 2, J.papelS); rect(cx - hw, yv - 1, cx + hw, yv - 1, C.blanco); }
  rect(cx - hw - 3, ybot + 2, cx + hw + 3, ybot + 5, K); rect(cx - hw - 2, ybot + 3, cx + hw + 2, ybot + 3, J.fL); rect(cx - hw - 2, ybot + 4, cx + hw + 2, ybot + 4, J.fS);
  rect(cx - 10, yh - 2, cx + 10, yh + 2, K); rect(cx - 9, yh - 1, cx + 9, yh + 1, J.fS); rect(cx - 9, yh - 1, cx + 9, yh - 1, J.fL); rect(cx - 1, yh - 4, cx + 1, yh - 2, K); pset(cx, yh - 3, J.al);
}

function h_arbCerca(R, t, o) {
  const J = h_TJ, K = C.k, { pset } = R;
  const fondo = h_capaJ(R, 'ac', () => h_arbCercaFijo(R)); R.copiar(fondo);
  h_cieloJ(R, t, 2, 18, 146, 88, { pajaros: true, avion: true, escala: 1 });
  h_pegaJ(R, h_frenteJ(R, 'acv', fondo, [2, 18, 146, 88], [J.c1, J.c2, J.c3]), 2, 18, 146, 88);
  [46, 75, 104].forEach((cx, k) => h_vidaSillaJ(R, cx, 64, 7, t + 2, k));
  // la secretaria que cruza al fondo con sus carpetas
  { const u = ((t + 3) % 13) / 7; if (u < 1) { const x = Math.round(lerp(150, 8, u)); h_figuritaJ(R, x, 102, t, hex('#4a6a8a'), hex('#3a2418'), { anda: true, dir: -1 }); R.rect(x - 4, 95, x - 2, 97, h_CARP[1]); } }
  // el caballete con el dibujo grande (o.monton, o.despliega), detrás de la mesa
  h_caballeteJ(R, t, 214, 108, 1, o.monton ?? 1, o.despliega ?? 1, 150);
  // la mesa, por delante del caballete: el tablero, sus cosas fijas y las pilas de carpetas que crecen
  h_pegaJ(R, h_capaJ(R, 'acm', () => h_mesaCercaJ(R), true), 110, 112, 319, 179);
  const c = Math.max(0, Math.min(1, o.carpetas ?? 0.3));
  h_pilaCarpetasJ(R, 154, 172, 140, 2 + Math.round(c * 7), 21); h_pilaCarpetasJ(R, 180, 200, 141, 1 + Math.round(c * 8), 22); h_pilaCarpetasJ(R, 290, 314, 168, 1 + Math.round(c * 4), 23);
  // las motas en la luz del ventanal
  for (let k = 0; k < 10; k++) { const fy = (h(k, 3, 289) * 50 + t * (2 + h(k, 4, 289) * 2)) % 50, x = Math.round(14 + h(k, 5, 289) * 100 + fy * 0.4), y = Math.round(96 + fy); if (Math.sin(t * 1.2 + k * 2) > -0.1) pset(x, y, hex('#fff8e0')); }
  return { suelo: 170, libre: [20, 110], caballete: [214, 79], monton: [214, 108], mesa: [118, 320, 134], sillas: [[46, 72], [75, 70], [104, 72]], ventana: [0, 16, 148, 90], maletin: [256, 150] };
}

// el estrado del fondo, pequeño, con sus tres sillas de espaldas recortadas contra el ventanal
function h_estradoCercaJ(R) {
  const { rect } = R, J = h_TJ, K = C.k;
  [46, 75, 104].forEach((cx) => h_sillaEspaldas(R, cx, cx === 75 ? 62 : 64, 7, 84));
  rect(14, 83, 136, 100, K); rect(15, 84, 135, 84, J.fL); rect(15, 85, 135, 99, J.f); rect(15, 85, 135, 85, J.fS); rect(15, 92, 135, 92, J.fD); R.disco(75, 92, 3, C.oroS);
}

// lo fijo de la vista de cerca: techo, ventanal, paredes, planta, suelo con el sol
function h_arbCercaFijo(R) {
  const { rect, pset } = R, J = h_TJ, K = C.k;
  rect(0, 0, 319, 8, J.te); for (let x = 0; x < 320; x += 24) rect(x, 0, x, 8, J.teS); rect(178, 2, 262, 3, J.teL); rect(0, 9, 319, 10, J.gpS);
  rect(0, 11, 319, 112, J.f); for (let x = 150; x < 320; x += 4) { rect(x + 3, 11, x + 3, 112, J.fD); if (x % 12 === 2) rect(x, 11, x, 112, J.fL); for (let y = 11; y < 112; y++) if (h(x, y >> 2, 290) < 0.12) pset(x + 1 + (y % 2), y, J.fV); }
  rect(232, 11, 319, 112, J.gp); rect(232, 11, 232, 112, J.gpD); rect(233, 11, 233, 112, J.gpL); rect(232, 60, 319, 60, J.gpS); rect(232, 61, 319, 61, J.gpL); for (let y = 11; y < 112; y++) for (let x = 234; x < 320; x++) if (h(x, y, 291) < 0.05) pset(x, y, J.gpS);
  rect(0, 14, 149, 92, J.gpD); rect(0, 15, 148, 91, J.alS); h_ventanaArb(R, false, [2, 18, 146, 88], 'fuera'); h_ventanaArb(R, false, [2, 18, 146, 88], 'marco'); h_estradoCercaJ(R);
  rect(0, 90, 150, 93, K); rect(0, 90, 149, 91, J.gpL);
  h_plantaJ(R, 300, 134, 0, 76);
  rect(0, 110, 319, 112, J.gpS);
  h_moquetaJ(R, 0, 101, 319, 179, 60, 0);
  rect(0, 99, 150, 100, J.fS);
  for (let y = 104; y < 160; y++) { const u = (y - 104) / 56, xa = lerp(6, 30, u), xb = lerp(140, 170, u); for (let x = Math.round(xa); x <= Math.round(xb); x++) { const p = (x - xa) / (xb - xa); if (Math.abs(p - 0.33) < 0.015 || Math.abs(p - 0.67) < 0.015) continue; if (h_bay(x, y) < 0.5 - u * 0.3) h_aclaraJ(R, x, y, 0.15, hex('#fff2d0')); } }
  h_caballeteJ(R, 0, 214, 108, 1, -1, 1, 150);
  // la papelera de rejilla junto al estrado, con un papel arrugado, y la caja del enchufe del suelo con su cable
  rect(6, 100, 18, 114, K); rect(7, 101, 17, 114, hex('#5a5e6a')); for (let y = 102; y < 114; y += 2) for (let x = 8; x < 17; x += 2) pset(x + (y % 4 ? 1 : 0), y, hex('#3a3e48')); rect(7, 101, 17, 101, hex('#8a8e9a')); R.disco(11, 100, 2.4, C.blanco); pset(10, 99, hex('#c8c8d0'));
  rect(120, 120, 130, 124, K); rect(121, 121, 129, 123, J.alS); R.linea(125, 120, 140, 116, K);
}

// la mesa de los abogados en diagonal, de cerca: el tablero de fresno con su veta y el reflejo del ventanal, el canto, el
// maletín de cuero abierto con sus papeles y sus cierres dorados, la botella y dos vasos, un bolígrafo y una nota
function h_mesaCercaJ(R) {
  const { rect, pset, poligono, linea } = R, J = h_TJ, K = C.k;
  poligono([[145, 133], [320, 133], [320, 171], [117, 171]], K);
  poligono([[146, 134], [320, 134], [320, 170], [119, 170]], (x, y) => (h(x >> 3, y, 292) < 0.1 ? J.fV : y < 140 ? J.f : J.fL));
  for (let k = 0; k < 9; k++) { const y = 136 + k * 4; for (let x = 120; x < 320; x++) if (h(x >> 3, k, 293) < 0.6 && x > 146 - (y - 134) * 0.78) pset(x, y + Math.round(Math.sin(x * 0.05 + k) * 0.8), J.fV); }
  for (let y = 135; y < 168; y++) for (let x = 150; x < 200; x++) if (x > 146 - (y - 134) * 0.78 && h_bay(x, y) < 0.35 * (1 - (y - 135) / 33)) h_aclaraJ(R, x, y, 0.18, hex('#ffffff'));
  rect(116, 171, 319, 176, K); rect(117, 171, 319, 172, J.fS); rect(117, 173, 319, 175, J.fD); rect(116, 177, 319, 179, hex('#2a2e36'));
  // el maletín de cuero abierto: la tapa de pie, los papeles, el fondo y los cierres dorados
  const cu = hex('#6a3a24'), cuL = hex('#8a5232'), cuS = hex('#46241a');
  rect(234, 124, 280, 146, K); rect(235, 125, 279, 145, cu); rect(235, 125, 279, 126, cuL); rect(237, 128, 277, 143, cuS); rect(253, 122, 261, 124, K); rect(254, 122, 260, 123, cuL);
  rect(232, 146, 284, 162, K); rect(233, 147, 283, 161, cu); rect(233, 147, 283, 148, cuL); rect(233, 159, 283, 161, cuS);
  rect(238, 140, 266, 151, K); rect(239, 141, 265, 150, C.blanco); for (let j = 0; j < 4; j++) rect(241, 143 + j * 2, 258 - (j % 2) * 5, 143 + j * 2, hex('#9a9aa8')); rect(262, 138, 276, 150, K); rect(263, 139, 275, 150, hex('#e8d8a8'));
  for (const x of [240, 274]) { rect(x - 2, 152, x + 2, 155, K); rect(x - 1, 153, x + 1, 154, C.oro); pset(x - 1, 153, C.oroL); }
  // la botella y los dos vasos, el bolígrafo y la nota adhesiva
  h_botellaJ(R, 296, 150); h_vasoJ(R, 306, 156); h_vasoJ(R, 286, 158);
  linea(206, 160, 222, 154, K); linea(206, 159, 222, 153, hex('#2a3a7a')); pset(222, 153, C.oro);
  rect(208, 144, 218, 151, hex('#f0e060')); rect(208, 151, 218, 151, hex('#c8b840')); rect(210, 146, 215, 146, hex('#8a8a40')); rect(210, 148, 214, 148, hex('#8a8a40'));
}

const h_cieloSillas = () => [h_TJ.c1, h_TJ.c2, h_TJ.c3, hex('#e8f0f4'), hex('#fffef0'), hex('#fff4c8')];

function h_arbSillas(R, t, o) {
  const J = h_TJ, K = C.k, { pset } = R;
  const fondo = h_capaJ(R, 'as', () => h_arbSillasFijo(R)); R.copiar(fondo);
  h_cieloJ(R, t, 0, 19, 279, 128, { pajaros: true, avion: true, escala: 1.5 });
  h_pegaJ(R, h_frenteJ(R, 'asf', fondo, [0, 19, 279, 128], h_cieloSillas()), 0, 19, 279, 128);
  // el limpiacristales que baja en su góndola por fuera, a la izquierda (por detrás del travesaño)
  { const u = (t * 0.03) % 1, gy = Math.round(lerp(34, 124, u));
    R.recorte([4, 19, 60, 128]); R.linea(14, 19, 14, gy - 6, hex('#5a5a66')); R.linea(50, 19, 50, gy - 6, hex('#5a5a66')); R.recorte(null);
    if (gy < 128) { h_figuritaJ(R, 30, gy - 6, t, hex('#e8a030'), hex('#2a2a3a'), { dir: 1 }); const br = Math.round(Math.sin(t * 5) * 3); R.linea(33, gy - 12, 36 + br, gy - 16, hex('#e8b48a')); R.rect(35 + br, gy - 18, 37 + br, gy - 16, hex('#3a7ad8'));
      R.rect(12, gy - 6, 52, Math.min(128, gy), K); R.rect(13, gy - 5, 51, Math.min(128, gy - 1), hex('#c8ccd4')); R.rect(13, gy - 5, 51, gy - 5, hex('#e8ecf0')); }
    R.rect(4, 40, 60, 42, J.alS); R.rect(4, 40, 60, 40, J.al); }
  // las palomas en el alféizar de fuera, en los huecos entre las sillas
  for (const [x, k] of [[196, 0], [266, 1]]) { const b = Math.sin(t * 3 + k * 2) > 0.6 ? 1 : 0, y = 128;
    R.rect(x - 3, y - 4, x + 2, y, hex('#7a7e8a')); R.rect(x - 2, y - 4, x + 1, y - 3, hex('#9a9eaa')); R.rect(x + 2, y - 6 + b, x + 4, y - 4 + b, hex('#8a8e9a')); pset(x + 5, y - 5 + b, hex('#e8a030')); pset(x + 3, y - 5 + b, K); pset(x - 4, y - 2, hex('#5a5e6a')); }
  // el reloj del pilar, que avanza, y las motas de polvo en los rayos de sol
  h_relojJ(R, 300, 66, 10, t, 15.25, 1, J.alS);
  for (let k = 0; k < 22; k++) { const fy = (h(k, 3, 294) * 120 + t * (2 + h(k, 4, 294) * 3)) % 120, x = Math.round(60 + fy * 0.9 + h(k, 5, 294) * 120 + Math.sin(t * 0.5 + k) * 3), y = Math.round(30 + fy); if (Math.sin(t * 1.3 + k * 2) > -0.2) pset(x, y, hex('#fff8e0')); }
  return { suelo: 180, libre: [0, 0], sillas: [[90, 92], [160, 88], [230, 92]], ventana: [0, 6, 279, 133], reloj: [300, 66], mesa: [0, 320, 146], sol: [44, 28], camara: 'sillas' };
}

// lo fijo de las tres sillas: el cielo con el sol, el pilar con su panel, las torres, los parteluces, los estores, el
// alféizar, las sillas enormes en contraluz, los rayos de sol en abanico y la mesa vacía y pulida con sus reflejos
function h_arbSillasFijo(R) {
  const { rect, pset } = R, J = h_TJ, K = C.k, cl = [0, 19, 279, 128], cielo = new Set(h_cieloSillas());
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const d = Math.hypot(x - 44, (y - 28) * 1.1), v = (y - 6) / 127 * 2.4 - (d < 90 ? (1 - d / 90) * 1.3 : 0); pset(x, y, [J.c1, J.c2, J.c3, hex('#e8f0f4')][Math.max(0, Math.min(3, Math.floor(v + h_bay(x, y) + 0.2)))]); }
  for (let j = -8; j <= 8; j++) for (let i = -8; i <= 8; i++) { const d = Math.hypot(i, j); if (d <= 7) pset(44 + i, 28 + j, d < 5 ? hex('#fffef0') : hex('#fff4c8')); }
  rect(0, 0, 319, 5, J.te); rect(0, 5, 319, 5, J.teS);
  rect(280, 0, 319, 147, J.gp); rect(280, 0, 280, 147, J.gpD); rect(281, 0, 281, 147, J.gpL); for (let y = 6; y < 147; y++) for (let x = 282; x < 320; x++) if (h(x, y, 295) < 0.05) pset(x, y, J.gpS); rect(280, 96, 319, 96, J.gpS);
  h_torresJ(R, cl, 128, 13, false, 1.6);
  for (const x of [92, 186]) { rect(x - 2, 6, x + 2, 133, J.alS); rect(x - 2, 6, x - 2, 133, J.al); }
  rect(0, 40, 279, 42, J.alS); rect(0, 40, 279, 40, J.al);
  for (const [a, b] of [[0, 89], [95, 183], [189, 279]]) { for (let y = 6; y <= 16; y++) rect(a, y, b, y, (y - 6) % 3 === 2 ? hex('#d8d4ca') : hex('#eeeae2')); rect(a, 17, b, 18, J.gpS); }
  rect(0, 129, 279, 133, K); rect(0, 130, 279, 131, J.gpL); rect(0, 132, 279, 133, J.gpS);
  rect(0, 134, 279, 147, J.gp); rect(0, 134, 279, 134, J.gpL);
  // el convector bajo la ventana, con sus rendijas
  rect(4, 136, 276, 145, K); rect(5, 137, 275, 144, J.gpL); for (let x = 7; x < 274; x += 3) rect(x, 138, x, 143, J.gpS); rect(5, 144, 275, 144, J.gpS);
  // los tres respaldos enormes, en contraluz
  [[90, 44], [160, 38], [230, 44]].forEach(([cx, y0]) => h_sillaEspaldas(R, cx, y0, 26, 150));
  // los rayos de sol que entran en abanico desde arriba a la izquierda (sobre todo menos el cielo, que pasa por detrás)
  for (let y = 19; y < 180; y++) for (let x = 0; x < 320; x++) { const a = Math.atan2(y - 28, x - 44); if (a < 0.1 || a > 1.3) continue; if (Math.sin(a * 14 + 0.6) < 0.55) continue;
    if (h_bay(x, y) < 0.4 && !cielo.has(R.pget(x, y))) h_aclaraJ(R, x, y, 0.13 * (1 - Math.hypot(x - 44, y - 28) / 320), hex('#fff6dc')); }
  // la mesa vacía del estrado: el tablero de fresno pulido con el reflejo del ventanal y de las sillas, y su canto
  rect(0, 146, 319, 147, K);
  for (let y = 148; y < 172; y++) for (let x = 0; x < 320; x++) { let c = h(x >> 3, y, 296) < 0.08 ? J.fV : J.f; const u = (y - 148) / 24, ch = [[90, 44], [160, 38], [230, 44]].find(([cx]) => Math.abs(x - cx) < 22 - u * 6);
    if (ch) c = h_mezJ(c, J.cu, 0.62 * (1 - u) ** 1.4 + (Math.abs(x - ch[0]) > 18 - u * 6 ? -0.15 : 0));
    else if (x < 280) c = h_mezJ(c, hex('#ffffff'), 0.32 * (1 - u) ** 2); pset(x, y, c); }
  rect(0, 148, 319, 148, J.fL); rect(0, 172, 319, 179, J.fS); rect(0, 172, 319, 172, J.fL); rect(0, 177, 319, 179, J.fD);
}

function h_arbPuerta(R, t, o) {
  const J = h_TJ, K = C.k, { rect, pset, poligono } = R, a = Math.max(0, Math.min(1, o.puerta ?? 0)), ll = Math.max(0, Math.min(1, o.llama ?? 0));
  R.copiar(h_capaJ(R, 'ap', () => h_arbPuertaFijo(R)));
  h_relojJ(R, 262, 66, 6, t, 16.4, 1 / 60, J.alS);
  // las burbujas de la fuente de agua
  { const f = (t % 6) / 1.2; if (f < 1) for (let k = 0; k < 3; k++) { const y = Math.round(lerp(126, 112, (f + k * 0.3) % 1)); pset(281 + (k % 2) * 2, y, hex('#e8f4ff')); } }
  // las sombras de los dos visitantes (el de la izquierda, con sombrero de ala ancha) y el temblor de la llamada
  const tiembla = ll > 0 && (t * 4) % 1 < 0.18 ? 1 : 0, visitas = a > 0.01 || ll > 0 || o.visitas;
  if (a <= 0.01) { rect(161 + tiembla, 105, 183, 153, J.f); h_hojaPuerta(R, 161 + tiembla, 182); }
  if (visitas && a < 0.05) { // cerrada: sus siluetas borrosas tras las mirillas esmeriladas y la sombra de los pies bajo la puerta
    for (const [gx, sombrero] of [[143, true], [173 + tiembla, false]]) { const b = Math.round(Math.sin(t * 1.1 + gx) * 0.6), cx = gx + 2 + b; R.recorte([gx, 111, gx + 4, 135]);
      R.poligono([[cx - 4, 124], [cx + 4, 124], [cx + 5, 136], [cx - 5, 136]], hex('#9aa09e')); R.disco(cx, 119, 2.6, hex('#8e9492'));
      if (sombrero) { R.poligono([[cx - 5, 116], [cx + 5, 116], [cx + 5, 117], [cx - 5, 117]], hex('#848a88')); R.disco(cx, 115, 2, hex('#848a88')); } R.recorte(null); }
    for (const x of [146, 150, 170, 174]) rect(x, 153, x + 2, 153, hex('#5a5040')); }
  // la cuña de luz del pasillo y la hoja derecha, que se abre hacia dentro
  const th = a * 1.32, xf = Math.round(183 - 22 * Math.cos(th)), dy = Math.round(7 * Math.sin(th));
  if (a > 0.01) {
    for (let y = 104; y <= 153; y++) for (let x = 161; x < xf; x++) pset(x, y, y > 146 ? hex('#e8dcc0') : (x + y) % 7 === 0 ? hex('#f0e6cc') : hex('#f8f0dc'));
    const gw = xf - 161;
    for (let y = 155; y < 180; y++) { const u = (y - 155) / 24, xa = Math.round(161 - u * 14), xb = Math.round(xf + gw * u * 1.4 + u * 10);
      for (let x = xa; x <= xb; x++) { let sombra = false;
        if (gw > 5) for (const [f, gorra] of [[0.28, true], [0.74, false]]) { const bx = 161 + gw * f, sx = bx + (bx - 156) * u * 1.1, an = 1.2 + u * 3;
          if (y <= 162 ? Math.abs(x - sx) < an : Math.hypot((x - sx) / (an + 0.8), (y - 164.5) / 2.6) < 1) sombra = true;
          if (gorra && y === 162 && Math.abs(x - sx) < an + 4) sombra = true; }
        const c = R.pget(x, y); pset(x, y, sombra ? h_mezJ(c, K, 0.5) : h_mezJ(c, hex('#fff0c8'), 0.42 * (1 - u * 0.5))); } }
    // en el hueco, a contraluz, las siluetas de los dos que llaman (el de la izquierda, con su sombrero de ala ancha)
    for (const [sx, gorra, k] of [[166, true, 0], [174, false, 1]]) if (sx < xf + 2) { const b = Math.round(Math.sin(t * 1.3 + k * 2) * 0.6), c = hex('#7a7264'); R.recorte([161, 104, xf - 1, 153]);
      R.poligono([[sx - 4 + b, 124], [sx + 4 + b, 124], [sx + 5, 153], [sx - 5, 153]], c); R.disco(sx + b, 118.5, 3, c); R.poligono([[sx - 3, 138], [sx - 1, 138], [sx - 1, 153], [sx - 3, 153]], hex('#6a6256'));
      if (gorra) { R.poligono([[sx - 6 + b, 115], [sx + 6 + b, 115], [sx + 6 + b, 116], [sx - 6 + b, 116]], c); R.disco(sx + b, 114, 2.4, c); }
      if (k === 1 && ll > 0) { const kk = (t * 4) % 1 < 0.3 ? 1 : 0; R.disco(sx - 5 - kk, 126, 1.8, c); }
      R.recorte(null); }
    poligono([[xf, 104 - dy], [183, 104], [183, 154], [xf, 154 + dy]], K); poligono([[xf + 1, 105 - dy], [182, 105], [182, 153], [xf + 1, 153 + dy]], (x) => (x < xf + 3 ? J.fL : J.fS));
    R.linea(xf + 2, 120, xf + 2, 136, J.al);
  }
  if (ll > 0 && a < 0.6) { const f = (t * 4) % 1; if (f < 0.3) for (let k = 0; k < 3; k++) { const r = 3 + f * 10 + k * 2; R.pset(Math.round(186 + r), 126 - k * 2, h_mezJ(J.f, hex('#ffffff'), 0.7)); R.pset(Math.round(186 + r * 0.8), 120 - k * 2, h_mezJ(J.f, hex('#ffffff'), 0.7)); } }
  return { suelo: 160, libre: [30, 280], puerta: [136, 184, 154], tirador: [[157, 128], [163, 128]], banco: [16, 54, 140], perchero: [76, 154], fuente: [282, 154], camara: 'puerta' };
}

// una hoja de la puerta (de xa a xb): el fresno con su veta, la mirilla esmerilada, el tirador largo y la placa de abajo
function h_hojaPuerta(R, xa, xb) {
  const { rect, pset } = R, J = h_TJ, K = C.k, izq = xa < 160;
  rect(xa, 105, xb, 153, J.f); rect(xa, 105, xa, 153, J.fL); rect(xb, 105, xb, 153, J.fS);
  for (let y = 106; y < 153; y++) if (h(xa, y >> 1, 297) < 0.35) pset(xa + 2 + Math.floor(h(xa, y, 298) * (xb - xa - 3)), y, J.fV);
  const mx = izq ? xa + 5 : xb - 10; rect(mx, 110, mx + 6, 136, K); rect(mx + 1, 111, mx + 5, 135, hex('#dfe4e2')); rect(mx + 1, 111, mx + 1, 135, hex('#eef2f0')); for (let y = 112; y < 135; y += 3) R.pset(mx + 3 + (y % 2), y, hex('#d0d6d4'));
  const tx = izq ? xb - 3 : xa + 2; rect(tx, 118, tx + 1, 138, K); rect(tx, 119, tx, 137, J.al); rect(tx - (izq ? 1 : -2), 118, tx - (izq ? 1 : -2), 119, K); rect(tx - (izq ? 1 : -2), 137, tx - (izq ? 1 : -2), 138, K);
  rect(xa + 1, 146, xb - 1, 152, J.alS); rect(xa + 1, 146, xb - 1, 146, J.al);
}

// lo fijo de la vista de la puerta: techo, paredes, el marco, la hoja izquierda, el banco, el perchero, el extintor, la
// planta, la fuente de agua, los apliques y la moqueta
function h_arbPuertaFijo(R) {
  const { rect, pset, disco, linea, poligono } = R, J = h_TJ, K = C.k;
  rect(0, 0, 319, 10, J.te); for (let x = 0; x < 320; x += 22) rect(x, 0, x, 10, J.teS); for (const fx of [196, 252]) { disco(fx, 6, 3, J.teS); disco(fx, 6, 2, J.teL); } rect(0, 10, 319, 11, J.gpS);
  rect(0, 12, 319, 154, J.f);
  for (let x = 0; x < 320; x += 4) { rect(x + 3, 12, x + 3, 154, J.fD); if (x % 12 === 0) rect(x, 12, x, 154, J.fL); for (let y = 12; y < 154; y++) if (h(x, y >> 2, 299) < 0.12) pset(x + 1 + (y % 2), y, J.fV); }
  for (let y = 12; y < 154; y++) for (let x = 0; x < 320; x++) if (y > 120 && h_bay(x, y) < (y - 120) / 70) pset(x, y, h_mezJ(R.pget(x, y), J.fD, 0.3));
  // los festones de luz de los focos del techo en los listones, la rejilla del aire y el cuadro abstracto sobre el banco
  for (const sx of [40, 96, 232]) { R.disco(sx, 9, 2.5, J.teS); R.disco(sx, 9, 1.5, J.teL);
    for (let y = 12; y < 92; y++) for (let x = sx - 24; x <= sx + 24; x++) { const dx = x - sx, yt = 13 + dx * dx / 13; if (y < yt) continue; const m = 0.3 * Math.exp(-(y - yt) / 26) * (1 - Math.abs(dx) / 25); if (m > 0.02 && h_bay(x, y) < m * 3.2) h_aclaraJ(R, x, y, Math.min(0.3, m * 1.4), hex('#fff6e0')); } }
  rect(240, 16, 266, 24, K); rect(241, 17, 265, 23, J.gpL); for (let y = 18; y < 23; y += 2) rect(242, y, 264, y, J.gpS);
  rect(14, 66, 58, 104, K); rect(15, 67, 57, 103, C.oroS); rect(15, 67, 57, 67, C.oroL); rect(18, 70, 54, 100, hex('#f4f0e6'));
  rect(21, 73, 51, 80, hex('#d89a4a')); rect(21, 81, 51, 89, hex('#3a7a7a')); rect(21, 90, 51, 97, hex('#24304e')); for (let x = 21; x <= 51; x++) { if (h(x, 1, 315) < 0.4) pset(x, 80, hex('#e8b870')); if (h(x, 2, 315) < 0.4) pset(x, 89, hex('#5a9a96')); }
  rect(31, 106, 41, 108, K); rect(32, 107, 40, 107, C.oro);
  // el gran marco gris de la puerta, con su dintel, y las luces de los apliques en la pared
  rect(122, 78, 198, 154, J.gp); rect(122, 78, 198, 78, J.gpL); rect(122, 78, 122, 154, J.gpD); rect(198, 78, 198, 154, J.gpD); for (let y = 79; y < 154; y++) for (let x = 123; x < 198; x++) if (h(x, y, 300) < 0.05) pset(x, y, J.gpS);
  rect(128, 84, 192, 98, K); rect(129, 85, 191, 97, hex('#eae6da')); for (let x = 131; x < 190; x += 4) rect(x, 85, x, 97, hex('#d4d0c2'));
  for (const sx of [112, 208]) { rect(sx - 2, 86, sx + 2, 106, K); rect(sx - 1, 87, sx + 1, 105, hex('#fff0c8')); for (let y = 66; y < 128; y++) for (let x = sx - 14; x <= sx + 14; x++) { const e = Math.abs(x - sx) / 14 + Math.abs(y - 96) / 32; if (e < 1 && h_bay(x, y) < (1 - e)) h_aclaraJ(R, x, y, 0.1, h_CALIDA); } }
  rect(134, 102, 186, 154, K); rect(135, 103, 185, 154, J.gpS);
  rect(160, 104, 160, 153, K); rect(137, 104, 159, 153, J.f); h_hojaPuerta(R, 137, 159);
  // el pictograma de la balanza en su placa
  rect(203, 114, 215, 126, K); rect(204, 115, 214, 125, J.al); R.icono('balanza', 206, 117, hex('#2a3a5a'), J.alS, 1);
  // el banco de espera, el perchero con un abrigo y un paraguas, y el extintor en su soporte
  rect(14, 136, 56, 140, K); rect(15, 137, 55, 138, J.fS); rect(15, 137, 55, 137, J.fL); for (const x of [17, 52]) rect(x, 140, x + 1, 154, K); rect(14, 128, 56, 131, K); rect(15, 129, 55, 130, J.fD);
  rect(75, 104, 77, 154, K); rect(76, 104, 76, 154, J.gpD); for (const s of [-1, 1]) { linea(76, 106, 76 + s * 6, 102, K); linea(76, 154, 76 + s * 7, 154, K); } disco(76, 103, 1.5, J.gpD);
  poligono([[70, 106], [83, 106], [86, 134], [67, 134]], K); poligono([[71, 107], [82, 107], [85, 133], [68, 133]], (x) => (x < 74 ? hex('#5a6a7a') : hex('#3e4c5a'))); rect(75, 107, 77, 112, hex('#2e3a46')); for (let y = 112; y < 132; y += 5) pset(77, y, hex('#1e2a36'));
  linea(86, 132, 88, 152, K); linea(87, 132, 89, 152, hex('#8a2a3a')); pset(86, 131, K);
  rect(96, 122, 103, 146, K); rect(97, 124, 102, 145, C.rojo); rect(97, 124, 98, 145, hex('#e86a5a')); rect(98, 119, 101, 123, K); rect(99, 120, 100, 122, hex('#3a3a46')); linea(101, 121, 105, 128, K); rect(95, 136, 104, 137, J.gpD);
  // la planta alta y la fuente de agua con su garrafa azul
  h_plantaJ(R, 236, 154, 0, 60);
  rect(274, 128, 292, 154, K); rect(275, 129, 291, 154, hex('#e8eaee')); rect(275, 129, 277, 154, hex('#ffffff')); rect(289, 129, 291, 154, hex('#c4c8d0')); rect(278, 134, 288, 140, hex('#3a3e48')); pset(280, 137, C.rojo); pset(285, 137, hex('#3a7ad8'));
  rect(276, 106, 290, 128, K); rect(277, 107, 289, 127, hex('#8ac0e8')); rect(277, 107, 279, 127, hex('#c8e4f8')); rect(277, 110, 289, 110, hex('#5a9ad0')); rect(281, 104, 285, 106, K);
  // el reloj de la pared (las agujas, cada fotograma) y el interruptor
  h_relojJ(R, 262, 66, 6, 0, 16.4, 1 / 60, J.alS);
  rect(114, 122, 118, 128, K); rect(115, 123, 117, 127, J.te); pset(116, 124, J.teS);
  // la moqueta, con la sombra del zócalo
  rect(0, 152, 319, 154, J.gpS); rect(0, 152, 319, 152, J.gpL);
  h_moquetaJ(R, 0, 155, 319, 179, 160, 40);
  for (let x = 0; x < 320; x++) if (x % 2) pset(x, 155, J.mqD);
}

function h_arbDos(R, t, o) {
  const J = h_TJ, K = C.k, { pset, rect } = R, lz = o.luces ?? 1;
  const off = h_capaJ(R, 'adOff', () => h_dosFijo(R, false)), on = h_capaJ(R, 'adOn', () => h_dosFijo(R, true));
  R.copiar(off);
  const nivel = [[0.3, 18, 152], [0.6, 168, 302]].map(([u, a, b]) => { const l = h_sv((lz - u) / 0.12), parp = lz > u && lz < u + 0.06 && (t * 12) % 1 < 0.5 ? 0 : 1; return [l * parp, a, b]; });
  for (const [l, a, b] of nivel) if (l > 0) for (let y = 52; y <= 159; y++) for (let x = a; x <= b; x++) if (h_bay(x, y) < l) pset(x, y, on[y * 320 + x]);
  // las estrellas que titilan, las nubes que pasan (solo sobre el cielo), el avión y la luz de la antena
  const cielo = new Set([J.no1, J.no2, J.no3]), sobre = (x, y, c) => { if (cielo.has(off[y * 320 + x]) || off[y * 320 + x] === hex('#2a3260')) pset(x, y, c); };
  for (let k = 0; k < 26; k++) { const sx = Math.floor(h(k, 1, 301) * 320), sy = 2 + Math.floor(h(k, 2, 301) * 40), b = Math.sin(t * (1 + h(k, 3, 301) * 2) + k * 2.3); if (b > 0.2 && !(sx > 276 && sy < 46)) sobre(sx, sy, b > 0.75 ? hex('#fffbe8') : hex('#9aa0c8')); }
  for (const [v, y, w, k] of [[1.2, 18, 40, 0], [2.4, 32, 56, 1], [0.7, 8, 30, 2]]) { const x0 = ((h(k, 1, 302) * 400 + t * v) % 400) - 60;
    for (let i = 0; i < w; i++) { const hh = Math.round(Math.sin(i / w * Math.PI) * (3 + k)); for (let j = -hh; j <= 1; j++) { const x = Math.round(x0 + i), yy = y + j; if (x < 0 || x > 319 || yy < 0) continue; sobre(x, yy, j === -hh ? hex('#3e4a7a') : j === 1 ? hex('#1a2048') : hex('#2a3462')); } } }
  { const u = ((t + 4) % 21) / 15; if (u < 1) { const ax = Math.round(lerp(-6, 326, u)), ay = 26; if (Math.floor(t * 3) % 2) sobre(ax, ay, C.rojo); sobre(ax - 2, ay, hex('#f4f0dc')); sobre(ax + 2, ay, hex('#8a90b8')); } }
  if (Math.floor(t * 1.4) % 2) { pset(100, 29, C.rojo); pset(99, 29, hex('#ff8a7a')); }
  // los relojes de las dos salas, la vida de las sillas encendidas y alguien que limpia en el piso de abajo
  h_relojJ(R, 136, 72, 5, t, 21.4, 1 / 60, J.alS); h_relojJ(R, 286, 72, 5, t, 21.4, 1 / 60, C.oroS);
  if (nivel[0][0] > 0.9) h_vidaSillaJ(R, 85, 78, 8, t, 1); if (nivel[1][0] > 0.9) h_vidaSillaJ(R, 260, 80, 8, t, 0);
  { const u = (t % 16) / 16, x = Math.round(lerp(212, 250, Math.abs(u * 2 - 1))); R.recorte([206, 172, 254, 179]); h_figuritaJ(R, x, 180, t, hex('#3a6a8a'), hex('#2a2030'), { anda: true, dir: u < 0.5 ? 1 : -1 }); R.recorte(null); }
  return { suelo: 158, libre: [[50, 118], [200, 270]], salas: [[18, 52, 152, 160], [168, 52, 302, 160]], sillas: [[[66, 90], [85, 88], [104, 90]], [[210, 90], [235, 88], [260, 90]]], luna: [236, 24], camara: 'dos' };
}

// lo fijo del edificio de noche cortado como una casa de muñecas, con las salas apagadas o encendidas
function h_dosFijo(R, encendido) {
  const { rect, pset, disco, linea } = R, J = h_TJ, K = C.k;
  for (let y = 0; y < 180; y++) { const v = y / 180 * 2.6; for (let x = 0; x < 320; x++) pset(x, y, [J.no1, J.no2, J.no3][Math.max(0, Math.min(2, Math.floor(v + h_bay(x, y) - 0.5)))]); }
  for (let k = 0; k < 40; k++) { const x = Math.floor(h(k, 1, 303) * 320), y = Math.floor(h(k, 2, 303) * 44); if (!(x > 276 && y < 46)) pset(x, y, hex('#5a6090')); }
  // la luna con su halo
  for (let j = -18; j <= 18; j++) for (let i = -18; i <= 18; i++) { const d = Math.hypot(i, j); if (d > 7 && d < 18 && h_bay(236 + i, 24 + j) < (1 - d / 18) * 0.8) h_aclaraJ(R, 236 + i, 24 + j, 0.2, hex('#c8d0f0')); }
  disco(236, 24, 7, hex('#f4f0dc')); disco(238, 22, 5, hex('#fffbe8')); disco(233, 26, 1.5, hex('#d8d2bc')); disco(238, 27, 1, hex('#d8d2bc')); disco(234, 21, 1, hex('#e4dec8'));
  // la ciudad de detrás: torres oscuras con ventanas encendidas (bajas bajo la zona de Atom)
  h_torresJ(R, [0, 24, 319, 179], 100, 31, true, 1.6);
  rect(0, 101, 319, 179, hex('#161c3a')); for (let y = 103; y < 180; y += 3) for (let x = 1; x < 320; x += 3) if (h(x, y, 313) < 0.2) pset(x, y, h(x, y, 314) < 0.5 ? J.luzV : J.luzVS);
  for (let y = 0; y < 46; y++) for (let x = 268; x < 320; x++) { const c = R.pget(x, y); if (![J.no1, J.no2, J.no3].includes(c)) pset(x, y, [J.no1, J.no2, J.no3][Math.max(0, Math.min(2, Math.floor(y / 180 * 2.6 + h_bay(x, y) - 0.5)))]); }
  // el edificio: el pretil de la azotea, la antena, los forjados y los muros cortados (con su rayado) y el piso de abajo
  const corte = (x0, y0, x1, y1) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) pset(x, y, (x + y) % 4 === 0 ? J.gpS : J.gpL); };
  rect(6, 44, 314, 48, K); rect(7, 45, 313, 47, J.gp); rect(7, 45, 313, 45, J.gpL);
  rect(92, 36, 108, 44, K); rect(93, 37, 107, 43, J.gpS); for (let x = 95; x < 106; x += 2) rect(x, 38, x, 42, J.gpD); linea(100, 36, 100, 30, J.gpD); linea(98, 32, 102, 32, J.gpD);
  rect(8, 48, 312, 52, K); corte(9, 49, 311, 51);
  rect(8, 52, 17, 168, K); corte(9, 52, 16, 168); rect(153, 52, 167, 168, K); corte(154, 52, 166, 168); rect(303, 52, 312, 168, K); corte(304, 52, 311, 168);
  rect(8, 160, 312, 168, K); corte(9, 161, 311, 167);
  rect(8, 168, 312, 179, hex('#1a1e30')); for (let x = 14; x < 306; x += 20) { rect(x, 171, x + 12, 179, K); rect(x + 1, 172, x + 11, 179, x > 200 && x < 250 ? hex('#e8d890') : h(x, 1, 304) < 0.3 ? hex('#c8b870') : hex('#2a3050')); }
  // las dos salas
  h_salaDos(R, 18, 152, 0, encendido); h_salaDos(R, 168, 302, 1, encendido);
}

// una de las dos salas del cierre (de x0 a x1, y 52–160): techo, pared (fresno o nogal), la ventana con la ciudad, el
// estrado con sus tres sillas altas de espaldas, dos mesas con carpetas, la moqueta o el parqué y la lámpara; apagada,
// a oscuras con la luz de la luna en el suelo; encendida, con la lámpara y su cono de luz cálida
function h_salaDos(R, x0, x1, k, on) {
  const { rect, pset, disco } = R, J = h_TJ, K = C.k, cx = Math.round((x0 + x1) / 2);
  rect(x0, 52, x1, 57, J.te); rect(x0, 57, x1, 57, J.teS);
  if (k === 0) { rect(x0, 58, x1, 131, J.f); for (let x = x0; x <= x1; x += 4) { rect(x + 3, 58, x + 3, 131, J.fD); for (let y = 58; y < 131; y++) if (h(x, y >> 2, 305) < 0.12) pset(x + 1 + (y % 2), y, J.fV); } }
  else { rect(x0, 58, x1, 131, J.n); for (let c = 0; c < 6; c++) { const a = x0 + 2 + c * 23; h_cuarteronJ(R, a, 61, a + 19, 92, J.n, J.nL, J.nS, J.nV, 310 + c); h_cuarteronJ(R, a, 96, a + 19, 128, J.n, J.nL, J.nS, J.nV, 320 + c); } }
  // la ventana con la ciudad de noche
  const wx0 = cx - 22, wx1 = cx + 22; rect(wx0 - 2, 62, wx1 + 2, 100, K); rect(wx0 - 1, 63, wx1 + 1, 99, J.gpS);
  for (let y = 64; y <= 98; y++) for (let x = wx0; x <= wx1; x++) pset(x, y, [J.no1, J.no2, J.no3][Math.max(0, Math.min(2, Math.floor((y - 64) / 34 * 2.6 + h_bay(x, y) - 0.5)))]);
  h_torresJ(R, [wx0, 64, wx1, 98], 98, 40 + k * 9, true, 1);
  rect(cx - 1, 64, cx, 98, J.gpS); rect(wx0, 80, wx1, 81, J.gpS);
  // en la pared: la pantalla apagada con la balanza (la sala del arbitraje) o el cuadro de un galeón en el mar (la otra)
  if (k === 0) { rect(x0 + 6, 66, x0 + 34, 84, K); rect(x0 + 7, 67, x0 + 33, 83, hex('#1e2430')); R.icono('balanza', x0 + 17, 72, hex('#4a6a9a'), hex('#1e2430'), 1); rect(x0 + 19, 85, x0 + 21, 87, J.gpD); }
  else { rect(x0 + 6, 64, x0 + 34, 84, K); rect(x0 + 7, 65, x0 + 33, 83, C.oroS); rect(x0 + 9, 67, x0 + 31, 81, hex('#9ac0d8')); rect(x0 + 9, 75, x0 + 31, 81, hex('#2a5a8a')); for (let x = x0 + 9; x <= x0 + 31; x += 3) pset(x, 75, hex('#c8e0f0'));
    rect(x0 + 16, 72, x0 + 26, 75, hex('#4a2e1a')); rect(x0 + 18, 68, x0 + 18, 72, hex('#3a2418')); rect(x0 + 23, 69, x0 + 23, 72, hex('#3a2418')); rect(x0 + 16, 68, x0 + 20, 70, hex('#f0e8d0')); rect(x0 + 21, 69, x0 + 25, 71, hex('#f0e8d0')); }
  // el estrado con sus tres sillas de espaldas
  const cols = k === 0 ? undefined : [J.cuV, J.cuVL, J.cuVS, hex('#8ab8a0')];
  [cx - 19, cx, cx + 19].forEach((sx) => h_sillaEspaldas(R, sx, sx === cx ? 78 : 80, 8, 104, cols));
  rect(cx - 42, 102, cx + 42, 126, K); rect(cx - 41, 103, cx + 41, 104, k === 0 ? J.fL : J.nL); rect(cx - 41, 105, cx + 41, 125, k === 0 ? J.f : J.n); rect(cx - 41, 114, cx + 41, 114, k === 0 ? J.fD : J.nS); disco(cx, 112, 3, C.oroS); disco(cx, 112, 2, C.oro);
  rect(cx - 46, 126, cx + 46, 131, K); rect(cx - 45, 127, cx + 45, 127, k === 0 ? J.fL : J.nL); rect(cx - 45, 128, cx + 45, 130, k === 0 ? J.fS : J.nS);
  // el suelo y las dos mesas con sus carpetas
  if (k === 0) h_moquetaJ(R, x0, 132, x1, 159, cx, 90); else for (let y = 132; y < 160; y++) for (let x = x0; x <= x1; x++) pset(x, y, (y - 132) % 5 === 0 || (x + (Math.floor((y - 132) / 5) % 2) * 6) % 12 === 0 ? J.nD : h(x >> 1, y, 306) < 0.15 ? J.parqS : J.parq);
  for (const [a, b] of [[x0 + 4, x0 + 34], [x1 - 34, x1 - 4]]) { rect(a, 138, b, 141, K); rect(a + 1, 139, b - 1, 139, k === 0 ? J.fL : J.nL); rect(a + 1, 140, b - 1, 141, k === 0 ? J.f : J.n); rect(a + 2, 142, b - 2, 151, K); rect(a + 3, 142, b - 3, 151, k === 0 ? J.fS : J.nS); h_pilaCarpetasJ(R, a + 3, a + 12, 138, 3, a + k); h_vasoJ(R, b - 6, 138); }
  // la lámpara del techo
  const lx = cx; rect(lx, 57, lx, 61, K); rect(lx - 9, 61, lx + 9, 66, K); rect(lx - 8, 62, lx + 8, 65, on ? hex('#fff0c0') : hex('#5a5a66')); rect(lx - 8, 65, lx + 8, 65, on ? J.luzV : hex('#3a3a46'));
  if (on) { for (let y = 66; y < 160; y++) { const w = 10 + (y - 66) * 0.55; for (let x = Math.round(lx - w); x <= Math.round(lx + w); x++) if (x > x0 && x < x1 && h_bay(x, y) < 0.6 * (1 - Math.abs(x - lx) / w)) h_aclaraJ(R, x, y, 0.16, h_CALIDA); }
    for (let j = -10; j <= 10; j++) for (let i = -16; i <= 16; i++) if (Math.hypot(i, j * 1.6) < 16 && h_bay(lx + i, 62 + j) < 0.5) h_aclaraJ(R, lx + i, 62 + j, 0.2, h_CALIDA); }
  else { h_nocheJ(R, x0, 52, x1, 159, 0.32); for (let y = 132; y < 160; y++) for (let x = wx0 - 6 + Math.round((y - 132) * 0.6); x <= wx1 - 6 + Math.round((y - 132) * 0.9); x++) if (x > x0 && x < x1 && h_bay(x, y) < 0.35) h_aclaraJ(R, x, y, 0.16, hex('#8a9ad8')); }
}

// la barandilla de nogal de la Corte, en primer término: el pasamanos redondeado, los balaustres torneados y el portillo
function h_barandillaCorte(R) {
  const { rect, pset } = R, J = h_TJ, K = C.k;
  rect(0, 172, 319, 179, K); rect(0, 173, 319, 179, J.nS); rect(0, 173, 319, 173, J.n);
  for (let x = 4; x < 320; x += 10) { if (x > 140 && x < 176) continue; rect(x, 166, x + 2, 172, K); rect(x + 1, 166, x + 1, 172, J.nL); rect(x - 1, 168, x + 3, 170, K); rect(x, 168, x + 2, 169, J.n); }
  rect(146, 166, 170, 172, K); rect(147, 167, 169, 171, J.n); rect(147, 167, 169, 167, J.nL); pset(148, 169, C.oro); pset(168, 169, C.oro);
  for (const x of [142, 172]) { rect(x, 161, x + 4, 172, K); rect(x + 1, 162, x + 3, 172, J.n); rect(x + 1, 162, x + 1, 172, J.nL); rect(x, 160, x + 4, 161, K); pset(x + 2, 160, C.oro); }
  rect(0, 163, 319, 166, K); rect(0, 164, 319, 164, J.nL); rect(0, 165, 319, 165, J.n); for (let x = 0; x < 320; x += 6) pset(x, 164, hex('#a07048'));
}

// las dos mesas de las partes del arbitraje, por delante de los abogados: el tablero (y 134), el frente de fresno, las
// patas de acero, las pilas de carpetas que crecen (o.carpetas), los micrófonos, el agua y las tarjetas de cada parte
function h_mesasArbJ(R, t, o) {
  const { rect, pset } = R, J = h_TJ, K = C.k, c = Math.max(0, Math.min(1, o.carpetas ?? 0.3));
  for (const [a, b, k] of [[36, 124, 0], [136, 212, 1]]) {
    rect(a, 133, b, 138, K); rect(a + 1, 134, b - 1, 135, J.fL); rect(a + 1, 136, b - 1, 137, J.fS);
    rect(a + 3, 139, b - 3, 154, K); rect(a + 4, 139, b - 4, 154, J.f); rect(a + 4, 139, b - 4, 140, J.fD); rect(a + 8, 143, b - 8, 152, J.fS); rect(a + 8, 143, b - 8, 143, J.fD); rect(a + 8, 152, b - 8, 152, J.fL);
    for (let y = 141; y < 154; y++) if (h(a, y, 307) < 0.4) pset(a + 5 + Math.floor(h(a, y, 308) * (b - a - 10)), y, J.fV);
    for (const px of [a + 4, b - 6]) { rect(px, 154, px + 2, 159, K); rect(px + 1, 154, px + 1, 158, J.al); }
    for (let x = a + 2; x < b; x++) if (x % 2) pset(x, 160, J.mqD);
    // la tarjeta de la parte: la de Colombia con su franja amarilla, azul y roja; la de la empresa, dorada
    const tx = k === 0 ? a + 70 : a + 4; rect(tx, 128, tx + 10, 133, K); rect(tx + 1, 129, tx + 9, 132, C.blanco);
    if (k === 1) { rect(tx + 1, 131, tx + 4, 132, hex('#f4c81a')); rect(tx + 5, 131, tx + 7, 132, hex('#1a3a8a')); rect(tx + 8, 131, tx + 9, 132, hex('#c8202a')); } else rect(tx + 1, 131, tx + 9, 132, C.oro);
  }
  // las pilas de carpetas, que crecen con o.carpetas
  [[40, 54, 0.9, 31], [78, 90, 1, 32], [110, 122, 0.8, 33], [140, 152, 1, 34], [196, 210, 0.9, 35]].forEach(([x0, x1, f, k]) => h_pilaCarpetasJ(R, x0, x1, 133, 1 + Math.round(c * 9 * f), k));
  // los micrófonos (el de quien habla, encendido), la botella y los vasos
  h_microJ(R, 70, 133, -1, 6, Math.floor(t / 3) % 2 === 0); h_microJ(R, 112 - 4, 133, -1, 6); h_microJ(R, 186, 133, -1, 6, Math.floor(t / 3) % 2 === 1);
  h_vasoJ(R, 94, 133); h_botellaJ(R, 157, 133); h_vasoJ(R, 162, 133);
}

// la esquina de la mesa de cerca: una carpeta azul cruzada y un vaso de agua
function h_esquinaArbJ(R) {
  const { rect, poligono, pset } = R, K = C.k;
  poligono([[122, 164], [150, 158], [158, 168], [128, 175]], K); poligono([[123, 164], [150, 159], [157, 167], [128, 174]], hex('#4a6aa8')); R.linea(126, 166, 152, 160, hex('#6a8ac8'));
  for (let i = 0; i < 18; i++) pset(130 + i, 171 - Math.round(i * 0.22), C.blanco);
  h_vasoJ(R, 164, 170); R.pset(163, 165, C.blanco);
}

// la última fila de butacas de la sala, de espaldas, en primer término (una con un abrigo echado por encima)
function h_filaArbJ(R) {
  const { rect, pset } = R, K = C.k, T = [hex('#3a4458'), hex('#4c5670'), hex('#2a3242')];
  for (let k = 0; k < 9; k++) { const x0 = -6 + k * 37, x1 = x0 + 32;
    rect(x0, 168, x1, 179, K); rect(x0 + 1, 170, x1 - 1, 179, T[0]); rect(x0 + 2, 169, x1 - 2, 169, K); rect(x0 + 2, 170, x1 - 2, 171, T[1]); rect(x1 - 3, 171, x1 - 1, 179, T[2]);
    for (let y = 173; y < 180; y++) for (let x = x0 + 2; x < x1 - 3; x++) if (h(x, y, 309) < 0.08) pset(x, y, T[2]);
    if (k === 2) { rect(x0 + 4, 166, x0 + 20, 179, K); rect(x0 + 5, 167, x0 + 19, 179, hex('#8a6a3a')); rect(x0 + 5, 167, x0 + 19, 168, hex('#a8844a')); rect(x0 + 11, 169, x0 + 12, 179, hex('#6a4e2a')); }
    if (k === 6) { rect(x0 + 20, 163, x0 + 24, 170, K); rect(x0 + 21, 164, x0 + 23, 169, h_TJ.vidrio); pset(x0 + 22, 163, hex('#3a7ad8')); } }
}

// el pliego del rotafolios (x, y la base del montón; e la escala): sombra, papel crema con su rejilla, la tira de arriba
// con sus agujeros y la esquina de abajo doblada; devuelve [x0, y0, x1, y1]
function h_hojaJ(R, x, y, e) {
  const J = h_TJ, K = C.k, x0 = Math.round(x - 42 * e), x1 = Math.round(x + 42 * e), y0 = Math.round(y - 60 * e), y1 = Math.round(y + 8 * e), p = (a, b, c, d, col) => R.poligono([[a, b], [c + 1, b], [c + 1, d + 1], [a, d + 1]], col);
  p(x0 + 2, y0 + 2, x1 + 2, y1 + 2, hex('#2a2430')); p(x0 - 1, y0 - 1, x1 + 1, y1 + 1, K); p(x0, y0, x1, y1, J.papel);
  const paso = Math.max(4, Math.round(7 * e)); for (let yy = y0 + paso; yy < y1; yy += paso) for (let xx = x0 + 1; xx < x1; xx += 2) R.pset(xx, yy, J.rejilla);
  for (let xx = x0 + paso; xx < x1; xx += paso) for (let yy = y0 + 1; yy < y1; yy += 2) R.pset(xx, yy, J.rejilla);
  p(x0, y0, x1, y0 + Math.max(2, Math.round(3 * e)), J.papelS); for (let xx = x0 + 4; xx < x1 - 2; xx += Math.max(4, Math.round(8 * e))) R.pset(xx, y0 + 1, K);
  const dob = Math.max(3, Math.round(7 * e)); R.poligono([[x1 - dob, y1 + 1], [x1 + 1, y1 - dob], [x1 + 1, y1 + 1]], hex('#2a2430')); R.poligono([[x1 - dob, y1], [x1, y1 - dob], [x1 - dob, y1 - dob]], J.papelS); R.linea(x1 - dob, y1, x1, y1 - dob, K);
  return [x0, y0, x1, y1];
}

// el contorno a lápiz del montón de antes (borrado: una raya discontinua gris y la mancha rosada de la goma)
function h_rastroJ(R, cx, by, W, H) {
  const J = h_TJ, perfil = (dx) => H * Math.pow(Math.max(0, 1 - (dx / W) ** 2), 0.75);
  for (let x = Math.round(cx - W); x <= Math.round(cx + W); x++) { const yy = Math.round(by - perfil(x - cx));
    for (let j = -2; j <= 2; j++) if (h(x, yy + j, 310) < 0.35) R.pset(x, yy + j, J.borra);
    if (Math.floor((x - cx + 200) / 3) % 2 === 0) R.pset(x, yy, J.lapiz); }
}

// el montón de monedas (cx, by la base; W la media anchura, H el alto): devuelve la y de la cima
function h_pilaJ(R, cx, by, W, H, t, e) {
  const J = h_TJ, ink = J.tinta, O = [C.oroL, C.oro, C.oroS, hex('#7a5414')];
  W = Math.max(3, W); H = Math.max(2, H);
  const perfil = (dx) => H * Math.pow(Math.max(0, 1 - (dx / W) ** 2), 0.75);
  // su sombra en el papel, a la derecha
  for (let j = -2; j <= 2; j++) for (let i = -W - 4; i <= W + 8; i++) if (((i - 2) / (W + 6)) ** 2 + (j / 2.5) ** 2 < 1 && (i + j) % 2 === 0) R.pset(Math.round(cx + i), Math.round(by + 1 + j), hex('#b8a888'));
  for (let x = Math.floor(cx - W); x <= Math.ceil(cx + W); x++) {
    const dx = x - cx, ph = perfil(dx); if (ph < 0.5) continue; const yt = Math.round(by - ph);
    for (let y = yt; y <= by; y++) {
      const fy = by - y, fila = Math.floor(fy / 3), u = (((x + (fila & 1) * 2.5) % 5) + 5) % 5, v = fy % 3;
      let n = v === 2 ? 0 : v === 1 ? 1 : 2; if (u >= 4) n = 2;
      const lado = dx / W; if (lado > 0.3) n++; if (lado > 0.7 && n < 3 && (x + y) % 2) n++; if (lado < -0.35 && n > 0 && fy > H * 0.3) n--; if (fy < 2) n = Math.max(n, 2);
      R.pset(x, y, y === yt || Math.abs(dx) >= W - 0.7 || y === by ? ink : O[Math.min(3, n)]);
    }
  }
  // las monedas sueltas al pie y la de canto que rueda
  for (const [dx, k] of [[-W - 3, 0], [W + 2, 1], [-W * 0.4, 2]]) { const mx = Math.round(cx + dx), my = Math.round(by + (k === 2 ? 2 : 0)); R.linea(mx - 2, my, mx + 2, my, ink); R.linea(mx - 2, my - 1, mx + 2, my - 1, C.oro); R.pset(mx - 1, my - 1, C.oroL); R.linea(mx - 1, my - 2, mx + 1, my - 2, ink); }
  if (W > 8) { const rx = Math.round(cx + W + 7 * e + Math.sin(t * 1.4) * 4 * e), an = Math.max(1, Math.round(Math.abs(Math.cos(t * 4)) * 2)), r = Math.max(2, Math.round(3 * e));
    for (let j = -r; j <= r; j++) for (let i = -an; i <= an; i++) R.pset(rx + i, by - r + j, Math.abs(i) === an || Math.abs(j) === r ? ink : i < 0 ? C.oroL : C.oro); }
  // los destellos que saltan por el montón
  for (let k = 0; k < 3; k++) { const f = (t * 0.7 + k * 0.37) % 1; if (f > 0.35) continue; const sx = Math.round(cx + (h(k, Math.floor(t * 0.7 + k * 0.37), 311) - 0.6) * W * 1.2), sy = Math.round(by - perfil(sx - cx) * (0.4 + h(k, 2, 311) * 0.5)), r = f < 0.17 ? 1 : 2;
    R.pset(sx, sy, C.blanco); for (let i = 1; i <= r; i++) { R.pset(sx + i, sy, C.oroL); R.pset(sx - i, sy, C.oroL); R.pset(sx, sy + i, C.oroL); R.pset(sx, sy - i, C.oroL); } }
  return Math.round(by - H);
}

// el montón que se desinfla como un globo (g 0–1) hasta quedarse en los cofres de verdad
function h_globoJ(R, cx, by, t, e, g, o) {
  const J = h_TJ, ink = J.tinta, K = C.k, n = o.cofres ?? 2;
  if (g > 0.5) for (let i = 0; i < n; i++) c_cofre(R, Math.round(cx + (i - (n - 1) / 2) * 30 * e), by, t, { tam: 'grande', escala: e });
  const d = h_sv(g / 0.9), vib = Math.sin(t * 31) * 0.06 * Math.sin(Math.PI * Math.min(1, g * 1.15)), sw = Math.max(0.2, 1 - 0.72 * d) * (1 + vib), sh = Math.max(0.06, 1 - 0.94 * d) * (1 - vib);
  const W = 36 * e * sw, H = 46 * e * sh; let cima = by - H;
  if (g < 0.9) {
    const ex = lerp(1.5, 0.6, h_sv(g / 0.3)), O = [C.oroL, C.oro, C.oroS, hex('#7a5414')];
    for (let x = Math.floor(cx - W); x <= Math.ceil(cx + W); x++) { const dx = x - cx, base = Math.sqrt(Math.max(0, 1 - (dx / W) ** 2)), ph = H * Math.pow(base, ex) + Math.sin(dx * 0.8 + t * 9) * Math.min(1, g * 3) * g * 1.4 * e; if (ph < 0.5) continue; const yt = Math.round(by - ph);
      for (let y = yt; y <= by; y++) { if (g > 0.5 && h_bay(x, y) < (g - 0.5) * 2.4 && y > yt + 1) continue;
        const fy = by - y, lado = dx / W, alto = fy / Math.max(1, ph); let c;
        if (h(x, y, 312) > g * 2.6) { const u = (((x + (Math.floor(fy / 3) & 1) * 2.5) % 5) + 5) % 5, v = fy % 3; let n = v === 2 ? 0 : v === 1 ? 1 : 2; if (u >= 4) n = 2; if (lado > 0.3) n++; if (lado < -0.35 && n > 0 && fy > ph * 0.3) n--; c = O[Math.min(3, n)]; }
        else c = lado > 0.35 ? C.oroS : lado < -0.2 && alto > 0.4 ? C.oroL : C.oro;
        const ar = Math.sin(Math.atan2(fy, dx) * 9 + g * 6); if (g > 0.15 && ar > 0.92 - g * 0.2 && alto < 0.9) c = hex('#8a6418');
        R.pset(x, y, y === yt || Math.abs(dx) >= W - 0.7 || y === by ? ink : c); } }
    // el brillo de globo, arriba a la izquierda
    const bx = Math.round(cx - W * 0.38), byy = Math.round(by - H * 0.66), rb = Math.max(1, W * 0.16 * h_sv(g / 0.2));
    if (g > 0.03) for (let j = -rb; j <= rb; j++) for (let i = -rb * 1.4; i <= rb * 1.4; i++) if ((i / (rb * 1.4)) ** 2 + (j / rb) ** 2 < 1) R.pset(bx + Math.round(i), byy + Math.round(j), (i + j) % 2 ? C.blanco : C.oroL);
  } else {
    // la piel arrugada que queda a un lado
    const px = Math.round(cx + n * 15 * e + 8 * e), w = Math.round(9 * e); for (let i = -w; i <= w; i++) { const hh = Math.round((1 - Math.abs(i) / w) * 3 * e + Math.sin(i * 1.7) * 1); for (let j = 0; j <= hh; j++) R.pset(px + i, by - j, j === hh ? ink : (i + j) % 3 ? C.oro : C.oroS); }
    cima = by - 22 * e;
  }
  // el silbido: el aire que se escapa en rizos por un lado, y alguna moneda que salta
  if (g > 0.04 && g < 0.95) { const lx = cx + W * 0.85, ly = by - H * 0.3;
    for (let k = 0; k < 5; k++) { const u = (t * 2.4 + k / 5) % 1, px = lx + u * 26 * e, py = ly - u * 8 * e + Math.sin(u * 14 + k) * 2 * e; if (u > 0.85) continue;
      for (let i = 0; i < 3; i++) R.pset(Math.round(px + i), Math.round(py + Math.sin((px + i) * 1.6) * 1.2), u < 0.5 ? C.blanco : hex('#c8dcec')); }
    const s = (t * 1.3) % 1; if (s < 0.6) { const mx = Math.round(lx + s * 18 * e), my = Math.round(ly - Math.sin(s / 0.6 * Math.PI) * 10 * e); R.disco(mx, my, 1.6 * e, C.oro); R.pset(mx - 1, my - 1, C.oroL); } }
  return { cima: [cx, Math.round(cima)] };
}

// las dos luces: el cielo (de arriba al horizonte), las nubes (sombra, cuerpo, luz), la bruma de lejos, el agua (de lejos
// a cerca), la espuma, el sol y el tinte cálido que la tarde pone a lo fijo
const I_LUZ = {
  dia: { cielo: ['#3c7ccc', '#4a8cd6', '#5e9ee0', '#76b2e8', '#94c6ee', '#b4d8f0', '#d2e8f2'].map(hex), nube: ['#a2b6d2', '#d6e2ef', '#fbfdff'].map(hex),
    bruma: hex('#b8cfe0'), mar: ['#8ec4dc', '#6aaccc', '#4e96bc', '#3a82aa', '#2c7096'].map(hex), espuma: hex('#eef8ff'), sol: null, tinte: null, vent: hex('#5e7894') },
  tarde: { cielo: ['#2a3070', '#3c3a7c', '#5a4486', '#865086', '#b66276', '#dc8462', '#f2ac68'].map(hex), nube: ['#6a4a7a', '#c67a88', '#ffd0a0'].map(hex),
    bruma: hex('#d09a92'), mar: ['#f0ae78', '#cc8a80', '#946a88', '#62527e', '#42426c'].map(hex), espuma: hex('#ffe2b0'), sol: [134, 60], tinte: hex('#ff9a5a'), vent: hex('#6a5874') },
};

// los fondos fijos ya pintados, por clave (encuadre, cámara y luz)
const I_CACHE = new Map();

// un fondo fijo: se pinta una vez en un búfer propio (const prev = R.usar(b) … R.usar(prev)) y se guarda con sus máscaras
function i_fijo(R, clave, pinta) {
  if (!I_CACHE.has(clave)) { const b = R.nuevo(), prev = R.usar(b); const extra = pinta(b) ?? {}; R.usar(prev); I_CACHE.set(clave, { b, ...extra }); }
  return I_CACHE.get(clave);
}

// mezcla dos colores (a = cuánto del segundo)
const i_mez = (c, d, a) => { const ch = (s) => Math.round(((c >>> s) & 255) * (1 - a) + ((d >>> s) & 255) * a); return ((255 << 24) | (ch(16) << 16) | (ch(8) << 8) | ch(0)) >>> 0; };

// un degradado tramado por filas (y0–y1) con los colores de cols, de arriba abajo, en todo el ancho
function i_degradado(R, y0, y1, cols, x0 = 0, x1 = 319) {
  const B = R.buf, n = cols.length - 1;
  for (let y = Math.max(0, y0); y < Math.min(180, y1); y++) { const f = (y - y0) / Math.max(1, y1 - y0 - 1) * n, i = Math.min(n - 1, Math.floor(f)), p = f - i;
    for (let x = x0; x <= x1; x++) B[y * 320 + x] = p > R.b4(x, y) ? cols[i + 1] : cols[i]; }
}

// cifras de 3 × 5 (s: tamaño del píxel), con dos puntos y punto decimal; respeta R.recorte
const I_DIG = ['111101101101111', '010110010010111', '111001111100111', '111001111001111', '101101111001001', '111100111001111', '111100111101111', '111001001001001', '111101111101111', '111101111001111'];

// pinta las cifras de txt desde (x, y) con el color c
function i_cifras(R, txt, x, y, c, s = 1) {
  const px = (i, j) => { for (let a = 0; a < s; a++) for (let b = 0; b < s; b++) R.pset(x + i * s + a, y + j * s + b, c); };
  for (const ch of String(txt)) {
    if (ch === ':') { px(0, 1); px(0, 3); x += 2 * s; continue; }
    if (ch === '.') { px(0, 4); x += 2 * s; continue; }
    const g = I_DIG[ch.charCodeAt(0) - 48]; if (g) for (let j = 0; j < 5; j++) for (let i = 0; i < 3; i++) if (g[j * 3 + i] === '1') px(i, j);
    x += 4 * s;
  }
  return x;
}

// oscurece una elipse (la sombra de algo en la mesa o en el suelo); a: cuánto
function i_sombra(R, cx, cy, rx, ry, a = 0.3) {
  for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
    const d = ((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2; if (d > 1) continue; const c = R.pget(x, y); if (c) R.pset(x, y, i_mez(c, C.k, a * (d > 0.7 ? 0.6 : 1))); }
}

// aclara un círculo hacia un color (la luz de una lámpara, un flash, un halo): a en el centro, que se apaga hacia el borde
function i_aclara(R, cx, cy, r, a, col, ry = r) {
  for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) {
    const g = 1 - Math.hypot((x + 0.5 - cx) / r, (y + 0.5 - cy) / ry); if (g <= 0) continue; const c = R.pget(x, y); if (c) R.pset(x, y, i_mez(c, col, Math.min(1, a * g * (0.75 + R.b4(x, y) * 0.5)))); }
}

// un disco y una nube de tres tonos que solo pintan donde la máscara m vale 1 (las nubes, en el cielo)
function i_discoM(B, m, cx, cy, r, c) {
  const y0 = Math.max(0, Math.floor(cy - r)), y1 = Math.min(179, Math.ceil(cy + r)), x0 = Math.max(0, Math.floor(cx - r)), x1 = Math.min(319, Math.ceil(cx + r)), r2 = r * r;
  for (let y = y0; y <= y1; y++) { const dy = y + 0.5 - cy, f = y * 320; for (let x = x0; x <= x1; x++) { const dx = x + 0.5 - cx; if (dx * dx + dy * dy <= r2 && m[f + x]) B[f + x] = c; } }
}

// un cúmulo de tres tonos con la base plana, solo donde m = 1 (ap < 1 lo aplasta)
function i_nubeM(B, m, cx, cy, w, sem, c, ap = 1) {
  const n = 4 + Math.round(w / 14), bolas = [];
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n - 0.5, r = w * (0.14 + 0.16 * Math.cos(u * Math.PI) + 0.07 * h(i, sem, 611)) * ap; bolas.push([cx + u * w * 0.86, cy - r * 0.45 + (h(i, sem, 612) - 0.5) * w * 0.06 * ap, r]); }
  for (const [x, y, r] of bolas) i_discoM(B, m, x, y + 1, r, c[0]);
  for (const [x, y, r] of bolas) i_discoM(B, m, x, y, r, c[1]);
  for (const [x, y, r] of bolas) i_discoM(B, m, x - 1, y - 2, r * 0.66, c[2]);
  const y0 = Math.round(cy + w * 0.08 * ap); for (let x = Math.round(cx - w * 0.47); x <= Math.round(cx + w * 0.47); x++) { const i = y0 * 320 + x; if (x >= 0 && x < 320 && y0 >= 0 && y0 < 179 && m[i]) { B[i] = c[0]; if (m[i + 320]) B[i + 320] = c[0]; } }
}

// las nubes en capas: capas = [[y, ancho, velocidad, cuántas]…] (la primera, lejos y aplastada); x0–x1: el tramo del cielo
function i_nubes(R, t, m, pal, capas, sem = 0, x0 = 0, x1 = 320) {
  const B = R.buf;
  capas.forEach(([y, w, v, n], c) => { const span = x1 - x0 + w * 2 + 40; for (let k = 0; k < n; k++) { const ww = w * (0.7 + 0.5 * h(k, c, 702 + sem)), x = x0 - w - 20 + (((h(k, c, 700 + sem) * span + t * v) % span) + span) % span;
    i_nubeM(B, m, x, y + Math.round((h(k, c, 701 + sem) - 0.5) * 6), ww, k + c * 7 + sem, pal, c === 0 ? 0.55 : 1); } });
}

// pinta un píxel solo donde la máscara lo deja
const i_psM = (R, m, x, y, c) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && x < 320 && y >= 0 && y < 180 && (!m || m[y * 320 + x])) R.buf[y * 320 + x] = c; };

// el sol bajo de la tarde con su halo tramado (el halo, solo donde la máscara m deja: el cielo y sus nubes)
function i_sol(R, x, y, r, m) {
  for (let j = -r * 3; j <= r * 3; j++) for (let i = -r * 3; i <= r * 3; i++) { const d = Math.hypot(i, j); if (d > r * 3) continue; const c = R.pget(x + i, y + j); if (m && !m[(y + j) * 320 + x + i] && d > r) continue;
    if (d <= r) R.pset(x + i, y + j, d > r - 1.2 ? hex('#ffd890') : d < r * 0.5 && i + j < 0 ? hex('#fffbe8') : hex('#fff0b8'));
    else { const a = (1 - (d - r) / (r * 2)) * 0.55; if (a > R.b4(x + i, y + j) * 0.6) R.pset(x + i, y + j, i_mez(c, hex('#ffd8a0'), a)); } }
}

// UNA TORRE DE BOCAGRANDE (x0, ancho, arriba, base): tipo 0 blanca con balcones, 1 crema, 2 de cristal azul, 3 de cristal
// verde; la luz por la izquierda (canto claro, cara en sombra a la derecha), filas de ventanas y losas de balcón, el
// remate de la azotea; k: cuánta bruma (lejos, más), con la tarde algunas ventanas encendidas
const I_TORRES = [['#ffffff', '#eeeae2', '#c2c4ca', '#6a8098', '#fbfaf6'], ['#fcf2dc', '#ead8b6', '#bcac92', '#7a7882', '#f8ecd6'], ['#b4d8ee', '#80b2d8', '#527ea6', '#3e6890', '#d0e8f6'], ['#b0e0d4', '#7cb8aa', '#4e8a80', '#3c6e68', '#cff0e6']].map((p) => p.map(hex));

function i_torre(R, x0, w, top, base, tipo, bruma, k, L, sem = 0) {
  const P = I_TORRES[tipo], sh = Math.max(2, Math.round(w * 0.3)), tarde = !!L.tinte;
  for (let y = top; y < base; y++) for (let x = x0; x < x0 + w; x++) {
    const i = x - x0, j = y - top, lado = i >= w - sh ? 2 : i === 0 ? 0 : 1; let col = P[lado];
    if (j >= 2 && i > 0 && i < w - 1) {
      if (tipo < 2) { const f = j % 3; if (f === 0) col = lado === 2 ? P[2] : P[4]; else if (f === 1 && (i % 3) !== 0) col = i_mez(P[3], lado === 2 ? C.k : P[1], lado === 2 ? 0.2 : 0.1); }
      else { if (i % 3 === 0) col = P[1]; else col = (i + j * 2 + sem) % 13 < 3 ? P[4] : i_mez(P[3], P[lado], 0.25); if (j % 4 === 0) col = P[lado]; }
      if (tarde && (tipo < 2 ? j % 3 === 1 : i % 3) && h(x, y, 640 + sem) < 0.08) col = hex('#ffd890');
    }
    R.pset(x, y, i_mez(col, bruma, k));
  }
  // el remate: el antepecho claro, la caseta y la antena
  R.rect(x0, top, x0 + w - 1, top, i_mez(P[0], bruma, k));
  if (w > 9) { const cx = x0 + 2 + Math.floor(h(sem, 3, 641) * (w - 6)); R.rect(cx, top - 2, cx + 2, top - 1, i_mez(P[2], bruma, k)); if (h(sem, 4, 641) < 0.5) R.rect(cx + 1, top - 5, cx + 1, top - 3, i_mez(P[2], bruma, k)); }
}

// LA OTRA ORILLA DE LA BAHÍA: el cerro de la Popa con su convento (si cabe), barrios bajos, las dos filas de torres de
// Bocagrande entre xa y xb (escala e), la playa con palmeritas en la base (y base)
const I_FILA1 = [[0.00, 10, 30, 1], [0.06, 12, 36, 0], [0.13, 9, 26, 2], [0.19, 14, 40, 0], [0.28, 10, 32, 3], [0.34, 12, 42, 1], [0.42, 8, 28, 0], [0.47, 13, 38, 2], [0.55, 11, 34, 0], [0.62, 9, 26, 1], [0.68, 14, 33, 0], [0.76, 10, 37, 2], [0.83, 14, 31, 1], [0.91, 11, 35, 0]];

const I_FILA2 = [[0.03, 8, 22, 0], [0.10, 7, 28, 1], [0.16, 9, 20, 0], [0.24, 8, 30, 2], [0.31, 7, 24, 0], [0.39, 9, 34, 1], [0.45, 7, 22, 0], [0.52, 8, 30, 3], [0.59, 9, 26, 0], [0.65, 7, 20, 1], [0.72, 9, 28, 0], [0.80, 8, 24, 2], [0.87, 9, 30, 0], [0.95, 8, 22, 1]];

function i_orilla(R, L, xa, xb, base, e = 1, popa = false) {
  const { rect, pset, poligono } = R, br = L.bruma, sp = xb - xa;
  if (popa) { poligono([[20, base], [62, base - 13], [92, base - 18], [116, base - 17], [158, base]], (x, y) => i_mez(y < base - 12 && x > 70 ? hex('#6e9a78') : hex('#5e8a6c'), br, 0.55));
    rect(96, base - 23, 106, base - 18, i_mez(C.blanco, br, 0.35)); rect(99, base - 26, 101, base - 24, i_mez(C.blanco, br, 0.35)); rect(96, base - 18, 106, base - 18, i_mez(hex('#b0583a'), br, 0.4)); }
  // los barrios bajos de la orilla (bloques, tejados y árboles)
  for (let x = 0; x < 320; x += 5 + Math.floor(h(x, 1, 650) * 7)) { const hh = Math.round((3 + h(x, 2, 650) * 6) * e), w = 4 + Math.floor(h(x, 3, 650) * 6);
    rect(x, base - hh, x + w, base - 1, i_mez(h(x, 4, 650) < 0.5 ? hex('#e6dcc8') : hex('#d8c8a8'), br, 0.5)); rect(x + w - 1, base - hh, x + w, base - 1, i_mez(hex('#a8a08c'), br, 0.5)); }
  for (let x = 2; x < 320; x += 7 + Math.floor(h(x, 5, 651) * 6)) R.disco(x, base - 2 * e, 2 * e + h(x, 6, 651) * 1.5, i_mez(hex('#3e7a48'), br, 0.45));
  // las torres: la fila de atrás, más pálida, y la de delante
  I_FILA2.forEach(([u, w, hh, tp], k) => i_torre(R, Math.round(xa + u * sp), Math.max(3, Math.round(w * e)), Math.round(base - hh * e - 6 * e), base, tp, br, 0.5, L, k + 20));
  I_FILA1.forEach(([u, w, hh, tp], k) => i_torre(R, Math.round(xa + 4 * e + u * sp), Math.max(4, Math.round(w * e)), Math.round(base - hh * e), base, tp, br, 0.26, L, k));
  // la grúa de obra en lo alto de una torre
  { const gx = Math.round(xa + 4 * e + 0.34 * sp + 5 * e), gy = Math.round(base - 42 * e); const c = i_mez(hex('#e0a030'), br, 0.3);
    if (e >= 0.9) { rect(gx, gy - 10, gx, gy - 1, c); rect(gx - 8, gy - 10, gx + 8, gy - 10, c); pset(gx + 6, gy - 9, c); pset(gx + 6, gy - 8, c); rect(gx - 8, gy - 9, gx - 6, gy - 8, i_mez(hex('#8a8a8a'), br, 0.3)); } }
  // la playa, el paseo y las palmeritas
  rect(xa - 10, base - 1, 319, base, i_mez(hex('#ecdcae'), br, 0.3));
  for (let x = Math.round(xa - 6); x < 320; x += 6 + Math.floor(h(x, 7, 652) * 5)) { const hh = Math.round((3 + h(x, 8, 652) * 3) * e); rect(x, base - hh, x, base - 1, i_mez(hex('#8a7058'), br, 0.35));
    const cc = i_mez(hex('#3a7a3a'), br, 0.35); pset(x - 1, base - hh, cc); pset(x + 1, base - hh, cc); pset(x, base - hh - 1, cc); pset(x - 2, base - hh + 1, cc); pset(x + 2, base - hh + 1, cc); }
}

// el agua de la bahía por fotograma (y0–y1, donde m = 1): el color tramado de lejos a cerca, el reflejo de lo de la
// orilla que tiembla, las olas que corren (rayitas claras y senos oscuros) y destellos sueltos
function i_aguaBahia(R, t, F, y0, y1, L, horiz, x0 = 0, x1 = 319) {
  const B = R.buf, Fb = F.b, m = F.agua, n = L.mar.length - 1;
  for (let y = y0; y < y1; y++) { const prof = (y - y0) / Math.max(1, y1 - y0), fr = prof * n, ci = Math.min(n - 1, Math.floor(fr)), cp = fr - ci;
    const wob = Math.sin(y * 1.3 + t * 2.1) * (0.6 + prof * 1.4), ys = Math.round(horiz - (y - horiz) * 1.2 - 1);
    for (let x = x0; x <= x1; x++) { const i = y * 320 + x; if (!m[i]) continue;
      let c = cp > R.b4(x, y) ? L.mar[ci + 1] : L.mar[ci];
      const xs = Math.round(x + wob), j = ys * 320 + xs;
      if (ys >= 0 && ys < horiz && xs >= 0 && xs < 320 && F.lejos[j] && !F.cielo[j]) c = i_mez(c, Fb[j], 0.4 - prof * 0.25);
      const w = Math.sin(x * (0.2 + prof * 0.12) + Math.sin(x * 0.031 + y * 0.7) * 2.4 - t * (1.1 + prof * 1.4) + y * 2.3);
      if (w > 0.8 && ((x + y) & 1)) c = i_mez(c, L.espuma, 0.3 + prof * 0.25); else if (w < -0.85) c = i_mez(c, C.k, 0.1 + prof * 0.06);
      B[i] = c; } }
  for (let k = 0; k < 26; k++) { const x = x0 + Math.round(h(k, 1, 660) * (x1 - x0)), y = y0 + 1 + Math.round(h(k, 2, 660) * (y1 - y0 - 2)), s = Math.sin(t * (2 + h(k, 3, 660) * 3) + k * 2.1);
    if (s > 0.7) { i_psM(R, m, x, y, L.espuma); if (s > 0.92) { i_psM(R, m, x - 1, y, L.espuma); i_psM(R, m, x + 1, y, L.espuma); } } }
}

// un PELÍCANO en vuelo (unos 13 px de punta a punta): planea con las alas abiertas y a ratos bate; dir −1 vuela a la
// izquierda; m: máscara (solo pinta donde vale 1) o null
function i_pelicano(R, x, y, t, dir, k, m) {
  const ps = (i, j, c) => i_psM(R, m, x + i * dir, y + j, c);
  const f = (t * 0.6 + k * 0.37) % 3, a = f < 0.8 ? Math.round(Math.sin(f / 0.8 * Math.PI * 3) * 2.4) : 0;
  const ALA = hex('#5e5650'), ALAL = hex('#9a9084'), CU = hex('#8a8276'), BL = hex('#f2ead6'), PI = hex('#e0a040');
  for (const s of [-1, 1]) { for (let i = 1; i <= 7; i++) { const yy = i <= 3 ? Math.round(-i * 0.2 + a * i / 3) : Math.round(a + (i - 3) * (a > 0 ? 0.4 : -0.15)); ps(s * i - 1, yy, i > 5 ? ALA : ALAL); if (i > 1 && i < 6) ps(s * i - 1, yy + 1, ALA); } }
  ps(-1, 0, CU); ps(0, 0, CU); ps(1, 0, CU); ps(-2, 1, CU); ps(0, 1, ALA); ps(2, -1, BL); ps(3, -1, BL); ps(4, -1, PI); ps(5, -1, PI); ps(6, 0, PI); ps(4, 0, hex('#c87a40')); ps(-3, 1, ALA);
}

// un pelícano posado en lo alto de un pilote o un bolardo (x, y: donde apoya las patas; dir −1 mira a la izquierda):
// cuerpo pardo, la cabeza blanca, el pico largo sobre el pecho; a ratos gira la cabeza y a ratos estira el buche
function i_pelicanoPosado(R, x, y, t, dir = -1) {
  const gira = Math.sin(t * 0.7) > 0.6 ? -dir : dir, abre = (t % 6) > 5.2, X = (i) => x + i * gira, { pset } = R;
  const CU = hex('#8a8070'), CUL = hex('#b0a690'), CUS = hex('#5e564c'), BL = hex('#f4ecd8'), PI = hex('#e0a040'), PIS = hex('#b87a38');
  for (let j = 0; j < 6; j++) for (let i = -3; i <= 3; i++) { if ((i / 3.4) ** 2 + ((j - 3) / 3.2) ** 2 > 1) continue; pset(x + i * dir, y - 2 - j, j > 3 ? CUL : i * dir > 1 ? CUS : CU); }
  pset(x + 4 * -dir, y - 4, CUS); pset(x + 5 * -dir, y - 4, CUS); pset(x + 4 * -dir, y - 3, CUS);
  for (let j = 0; j < 4; j++) pset(x + gira, y - 8 - j, BL); pset(x + 2 * gira, y - 11, BL); pset(x, y - 12, BL); pset(x + gira, y - 12, hex('#e8d8a0'));
  for (let i = 1; i <= 5; i++) { pset(X(1 + i), y - 11 + Math.round(i * 0.6), PI); if (abre && i > 1) pset(X(1 + i), y - 10 + Math.round(i * 0.6) + 1, PIS); }
  if (abre) for (let i = 2; i <= 4; i++) pset(X(1 + i), y - 9 + Math.round(i * 0.6) + 1, hex('#d89a5a'));
  pset(X(1), y - 11, C.k); pset(x - 1, y - 1, hex('#5a4a3a')); pset(x + 1, y - 1, hex('#5a4a3a')); pset(x - 1, y, hex('#3a3028')); pset(x + 1, y, hex('#3a3028'));
}

// UNA BANDERA DE COLOMBIA que ondea (x, y: el puño, arriba junto al mástil; w × alto; dir 1 hacia la derecha): amarillo la
// mitad de arriba, azul y rojo un cuarto cada uno; la onda corre del mástil a la punta y sombrea los pliegues; cae un
// poco hacia la punta
function i_bandera(R, x, y, w, alto, t, dir = 1, viento = 1) {
  const cols = [C.colAmarillo, C.colAzul, C.colRojo];
  for (let i = 0; i < w; i++) { const f = i / w, fase = t * 4.2 * viento - i * 0.55, dy = Math.round(Math.sin(fase) * 1.3 * f * viento + f * f * (2.4 - viento)), sh = Math.cos(fase);
    for (let j = 0; j < alto; j++) { const g = j / alto, ci = g < 0.5 ? 0 : g < 0.75 ? 1 : 2; let col = cols[ci]; if (sh > 0.5 && f > 0.1) col = i_mez(col, C.blanco, 0.24); else if (sh < -0.55 && f > 0.1) col = i_mez(col, C.k, 0.25); R.pset(x + (i + 1) * dir, y + j + dy, col); }
    if (i === w - 1 || (i % 5 === 4 && sh < -0.6)) R.pset(x + (i + 1) * dir, y + alto + dy, i_mez(C.colRojo, C.k, 0.4)); }
}

// un marinero de blanco de lejos (3 × 7 px, de frente; x, y: los pies): a ratos saluda
function i_marinero(R, x, y, t, k) {
  const { pset, rect } = R, W = hex('#f6f6f2'), WS = hex('#c8ccd4'), S = hex('#e0a878'), N = hex('#2a3a6a');
  rect(x, y - 6, x + 2, y - 6, W); pset(x + 1, y - 7, W); pset(x + 1, y - 5, S); pset(x, y - 5, k % 3 ? S : hex('#8a5a3a'));
  rect(x, y - 4, x + 2, y - 2, W); pset(x + 1, y - 4, N); pset(x + 2, y - 3, WS); pset(x, y - 1, W); pset(x + 2, y - 1, WS); pset(x, y, hex('#1c1c22')); pset(x + 2, y, hex('#1c1c22'));
  if ((t + k * 1.7) % 7 < 1.2) { pset(x + 3, y - 5, W); pset(x + 3, y - 4, W); }
}

// una cámara de televisión pequeña en su trípode (para el fondo, a la escala de los chibis): x, suelo: el pie; dir hacia
// donde mira; piloto rojo que parpadea (en el fijo se pinta apagado; la escena del fotograma lo enciende)
function i_camaraPeq(R, x, suelo, dir) {
  const { rect, linea, pset } = R, K = C.k, X = (u) => x + u * dir, r = (a, b, y0, y1, c) => rect(Math.min(X(a), X(b)), y0, Math.max(X(a), X(b)), y1, c);
  linea(X(0), suelo - 13, X(-5), suelo, K); linea(X(0), suelo - 13, X(5), suelo, K); linea(X(0), suelo - 13, X(1), suelo, hex('#3a3e48'));
  r(-1, 1, suelo - 15, suelo - 13, hex('#3a3e48'));
  r(-5, 5, suelo - 22, suelo - 15, K); r(-4, 4, suelo - 21, suelo - 16, hex('#4a4e5a')); r(-4, 4, suelo - 21, suelo - 21, hex('#6a6e7a')); r(-4, -2, suelo - 19, suelo - 17, hex('#2a2e36'));
  r(5, 8, suelo - 21, suelo - 16, K); r(6, 7, suelo - 20, suelo - 17, hex('#2a3a5a')); pset(X(7), suelo - 20, hex('#8ab0e0'));
  r(-3, 2, suelo - 24, suelo - 23, K); linea(X(-5), suelo - 17, X(-10), suelo - 13, K);
}

// el piloto rojo de una cámara pequeña (parpadea)
const i_piloto = (R, x, suelo, dir, t, k = 0) => { R.pset(x + 2 * dir, suelo - 22, Math.floor(t * 2 + k) % 2 ? C.rojo : C.rojoS); };

// LA BASE NAVAL, CÁMARA GENERAL: lo fijo (cielo, orilla, buque, muelle, plaza, carpa, tarima de prensa) en su búfer con
// tres máscaras (cielo: donde van las nubes; lejos: la orilla y el cielo, donde van los pájaros y el velero; agua)
function i_anuncioGeneral(R, t, o, L, luz) {
  const F = i_fijo(R, 'hoyAG|' + luz, () => i_agFijo(R, L));
  R.copiar(F.b);
  const { pset, rect } = R;
  // el agua de la bahía con el reflejo de las torres, y las nubes en tres alturas a tres velocidades
  i_aguaBahia(R, t, F, 89, 111, L, 88, 0, 319);
  i_nubes(R, t, F.cielo, L.nube, [[60, 52, 1.1, 4], [42, 40, 2.4, 3], [24, 34, 4.2, 2]], 3);
  // los coches diminutos por la avenida de Bocagrande
  for (let k = 0; k < 9; k++) { const d = k % 2 ? 1 : -1, x = ((h(k, 1, 670) * 420 + t * (9 + k * 2) * d) % 420 + 420) % 420 - 50, c = [C.rojo, C.blanco, hex('#2a4a8a'), hex('#e8c040'), hex('#3a3a42')][k % 5];
    i_psM(R, F.lejos, x, 86, c); i_psM(R, F.lejos, x + d, 86, c); i_psM(R, F.lejos, x + 2 * d, 86, i_mez(c, C.blanco, 0.5)); }
  // el velero y la lancha que cruzan la bahía (por detrás del buque y de la carpa)
  { const x = 340 - ((t * 5 + 40) % 260); i_velero(R, x, 99, t, -1, F.lejos, L); }
  { const x = ((t * 16 + 30) % 330) + 120; i_lancha(R, x, 105, t, 1, F.lejos, L); }
  // los pelícanos: una fila que cruza planeando y uno suelto más alto
  { const x0 = 360 - ((t * 13 + 90) % 520); for (let k = 0; k < 4; k++) i_pelicano(R, x0 + k * 14, 54 + k * 2 + Math.round(Math.sin(t * 0.8 + k) * 1.2), t, -1, k, F.lejos); }
  { const x = ((t * 9 + 200) % 460) - 60; i_pelicano(R, x, 30 + Math.round(Math.sin(t * 0.5) * 3), t + 1.3, 1, 7, F.lejos); }
  // el humo de la chimenea del buque
  for (let k = 0; k < 4; k++) { const u = ((t * 0.35 + k / 4) % 1), x = 27 + u * 22, y = 56 - u * 16, r = 1.5 + u * 3; i_aclara(R, x, y, r + 1, 0.45 * (1 - u), hex('#d8dce4')); }
  // el radar que gira, las banderas del buque (la de Colombia en el pico y en el asta de proa) y el empavesado
  { const w = Math.round(4 * Math.abs(Math.cos(t * 3.1))) + 1; rect(63 - w, 49, 64 + w, 49, hex('#3a424c')); rect(63 - w, 48, 64 + w, 48, hex('#7c8692')); pset(63, 50, hex('#2a3038')); }
  i_bandera(R, 63, 33, 9, 6, t, -1, 1.1); i_bandera(R, 126, 75, 5, 4, t + 0.7, 1, 1.1);
  i_empavesado(R, t, [[126, 75], [63, 30], [0, 70]]);
  // los marineros de blanco cubriendo la borda (y la barandilla, que les tapa las piernas)
  [6, 12, 18, 24, 30, 36, 86, 92].forEach((x, k) => i_marinero(R, x, 86, t, k));
  rect(0, 84, 98, 84, hex('#c8ccd2')); for (let x = 1; x < 99; x += 4) rect(x, 85, x, 87, hex('#9aa2ac'));
  // el pelícano del pilote
  i_pelicanoPosado(R, 275, 96, t, -1);
  // las banderas de la carpa, la luz de los focos y los pilotos de las cámaras de la tarima
  i_bandera(R, 138, 97, 14, 10, t, 1, 0.9); i_bandera(R, 224, 97, 14, 10, t + 1.1, -1, 0.9);
  for (const x of [148, 214]) { const g = 0.3 + 0.1 * Math.sin(t * 7 + x); i_aclara(R, x, 100, 5, g, hex('#fff4c8')); }
  i_palmera(R, 306, 120, 62, t, 0.3);
  i_camaraPeq(R, 280, 140, -1); i_camaraPeq(R, 302, 140, -1); i_piloto(R, 280, 140, -1, t); i_piloto(R, 302, 140, -1, t, 0.5);
  return { suelo: 152, libre: [30, 262], horizonte: 88, atril: [168, 152], orador: [140, 152], camaras: [[16, 179], [280, 146], [304, 146]], flashes: I_FLASH_GENERAL, publico: [52, 167], carpa: [108, 64, 254, 158] };
}

// lo fijo de la base naval (vista general)
function i_agFijo(R, L) {
  const B = R.buf, { rect, pset, linea, poligono } = R;
  i_degradado(R, 0, 92, L.cielo);
  if (L.sol) i_sol(R, L.sol[0], L.sol[1], 8);
  const ref = B.slice(0, 92 * 320);
  i_orilla(R, L, 140, 330, 88, 1, true);
  i_degradado(R, 88, 112, L.mar);
  const lejosRef = B.slice();
  i_buqueGris(R, L);
  i_muelle(R, L);
  i_pasarela(R);
  i_carpa(R, L);
  // la tarima de prensa a la derecha (negra, con su faldón; las cámaras y la palmera, por fotograma)
  rect(262, 140, 319, 141, hex('#3a3a44')); rect(262, 142, 319, 150, hex('#1e1e26')); rect(262, 142, 319, 142, hex('#4a4a56'));
  for (let x = 264; x < 320; x += 3) pset(x, 146 + (x % 2), hex('#2a2a34'));
  const cielo = new Uint8Array(57600), lejos = new Uint8Array(57600), agua = new Uint8Array(57600);
  for (let i = 0; i < 57600; i++) { const y = (i / 320) | 0, l = B[i] === lejosRef[i]; lejos[i] = l && y < 112 ? 1 : 0; cielo[i] = l && y < 88 && B[i] === ref[i] ? 1 : 0; agua[i] = l && y >= 88 && y < 112 ? 1 : 0; }
  if (L.tinte) for (let i = 88 * 320; i < 57600; i++) if (!agua[i]) B[i] = i_mez(B[i], L.tinte, 0.12);
  return { cielo, lejos, agua };
}

// EL BUQUE GRIS DE LA ARMADA atracado (la popa fuera del cuadro a la izquierda, la proa en x ≈ 128, flotación y 110):
// casco de chapas con la línea de agua oscura, portillos, el ancla y su churrete de óxido, el número 54 (solo cifras), la
// borda con su barandilla, el cañón de proa, la superestructura con puertas y ventanas, el puente con sus cristales, la
// chimenea, el mástil con la plataforma del radar, las vergas y las antenas, la neumática naranja en su pescante, las
// balsas salvavidas, la pasarela al muelle y las estachas
function i_buqueGris(R, L) {
  const { rect, pset, linea, poligono, disco } = R;
  const G = hex('#7c8692'), GL = hex('#9aa4b0'), GS = hex('#5e6874'), GD = hex('#424a54'), K = C.k, W = hex('#f2f2ee');
  const proa = (y) => 129 - (y - 83) * 11 / 28;
  poligono([[-4, 89], [100, 88], [129, 83], [118, 111], [-4, 111]], (x, y) => y < 92 ? GL : y > 103 ? GS : G);
  for (let y = 106; y <= 110; y++) rect(-4, y, Math.round(proa(y)), y, y === 106 ? hex('#8a2a2a') : hex('#24282e'));
  for (let x = 8; x < 112; x += 15) for (let y = 92; y < 105; y += 2) pset(x, y, GS);
  for (let x = 0; x < 114; x += 2) pset(x, 99, GS);
  linea(-4, 90, 100, 89, GD); linea(100, 89, 127, 85, GD);
  for (let x = 6; x < 86; x += 9) { pset(x, 95, hex('#1e2a3a')); pset(x + 1, 95, hex('#1e2a3a')); pset(x, 94, GL); }
  i_cifras(R, '54', 95, 92, W, 2);
  rect(113, 91, 114, 92, K); linea(114, 93, 114, 97, GD); linea(111, 97, 117, 97, GD); pset(110, 96, GD); pset(118, 96, GD);
  for (let y = 98; y < 106; y++) if (h(y, 1, 680) < 0.7) pset(114 + (y % 3 === 0 ? 1 : 0), y, i_mez(G, hex('#8a5a3a'), 0.5));
  // la superestructura: el bloque de popa, el del centro, el puente, la chimenea
  rect(2, 73, 46, 87, G); rect(2, 73, 46, 73, GL); rect(46, 73, 46, 87, GS); rect(11, 77, 15, 86, GD); pset(14, 82, GL);
  for (const x of [22, 30, 38]) { pset(x, 77, hex('#1e2a3a')); pset(x + 1, 77, hex('#1e2a3a')); }
  rect(42, 67, 94, 87, G); rect(42, 67, 94, 67, GL); rect(90, 67, 94, 87, GS);
  for (let x = 48; x < 88; x += 6) { rect(x, 71, x + 2, 73, hex('#1e2a3a')); pset(x, 71, hex('#5a7894')); }
  rect(72, 78, 76, 86, GD); pset(75, 82, GL);
  poligono([[50, 57], [86, 57], [95, 66], [50, 66]], G); rect(50, 57, 86, 57, GL);
  for (let x = 53; x < 92; x++) { const top = 59 + (x > 86 ? Math.round((x - 86) * 0.9) : 0); if (top > 63) continue; rect(x, top, x, 63, (x - 53) % 4 === 3 ? G : hex('#1c2a3e')); if ((x - 53) % 4 === 0) pset(x, top, hex('#8ab0d0')); }
  rect(46, 64, 50, 65, GS); rect(48, 55, 88, 56, GS); for (let x = 48; x < 89; x += 3) pset(x, 54, GL);
  poligono([[19, 73], [35, 73], [33, 60], [22, 60]], G); rect(22, 58, 33, 60, K); rect(20, 66, 34, 67, GS); linea(33, 60, 35, 73, GS);
  // el mástil, la plataforma del radar, las vergas, las antenas y la luz de tope
  rect(63, 31, 64, 57, GD); rect(64, 31, 64, 57, GS); rect(57, 46, 70, 47, GS); rect(57, 46, 70, 46, GL); rect(54, 40, 73, 40, GD); rect(60, 50, 67, 51, GS);
  linea(70, 46, 72, 35, GD); linea(57, 46, 56, 37, GD); pset(63, 30, hex('#f8f8f0')); pset(64, 30, hex('#f8f8f0'));
  for (const x of [55, 72]) { pset(x, 41, GD); pset(x, 42, GD); }
  // el cañón de proa
  poligono([[99, 88], [99, 82], [102, 79], [110, 79], [113, 82], [113, 88]], (x) => x > 109 ? GS : GL); rect(113, 81, 124, 82, GD); rect(113, 81, 124, 81, GS); rect(123, 80, 124, 83, K);
  // la neumática naranja en su pescante y las balsas salvavidas
  linea(24, 73, 26, 64, GD); linea(26, 64, 30, 64, GD); rect(5, 69, 21, 72, hex('#e8783a')); rect(5, 69, 21, 69, hex('#f8a060')); rect(5, 72, 21, 72, hex('#b04a20')); rect(7, 67, 19, 68, hex('#3a3e48'));
  for (const x of [32, 40]) { rect(x, 70, x + 5, 72, W); rect(x, 72, x + 5, 72, hex('#c8ccd2')); pset(x, 70, G); pset(x + 5, 70, G); }
}

// la pasarela del buque al muelle (rampa con peldaños y pasamanos) y las estachas a los bolardos
function i_pasarela(R) {
  const { pset, linea, poligono, rect } = R;
  poligono([[57, 88], [63, 88], [74, 114], [66, 114]], hex('#b8bcc2')); for (let y = 90; y < 114; y += 3) linea(58 + (y - 88) * 0.35, y, 63 + (y - 88) * 0.42, y, hex('#8a9098'));
  linea(57, 84, 66, 110, hex('#d8dce0')); linea(63, 84, 74, 110, hex('#d8dce0')); for (const u of [0.3, 0.7]) { linea(57 + 9 * u, 84 + 26 * u, 57 + 9 * u, 88 + 26 * u, hex('#9aa0a8')); linea(63 + 11 * u, 84 + 26 * u, 63 + 11 * u, 88 + 26 * u, hex('#9aa0a8')); }
  rect(64, 114, 76, 115, hex('#8a9098'));
  for (const [ax, ay, bx, by] of [[122, 89, 146, 112], [6, 92, 26, 112]]) for (let i = 0; i <= 24; i++) { const u = i / 24, x = ax + (bx - ax) * u, y = ay + (by - ay) * u + Math.sin(u * Math.PI) * 4; pset(Math.round(x), Math.round(y), hex('#d8c8a0')); }
}

// el empavesado: la cuerda con banderitas de señales de colores que aletean (puntos: de la proa al tope y del tope a popa)
function i_empavesado(R, t, pts) {
  const cols = [C.rojo, C.colAmarillo, hex('#2a4aa8'), C.blanco, hex('#2a8a4a'), hex('#e8783a')];
  for (let s = 0; s + 1 < pts.length; s++) { const [ax, ay] = pts[s], [bx, by] = pts[s + 1], n = Math.round(Math.hypot(bx - ax, by - ay));
    for (let i = 0; i <= n; i++) { const u = i / n, x = Math.round(ax + (bx - ax) * u), y = Math.round(ay + (by - ay) * u + Math.sin(u * Math.PI) * 3);
      R.pset(x, y, hex('#3a3a3a')); if (i % 4 === 2 && i > 1 && i < n - 1) { const c = cols[(i / 4 + s * 3) % 6 | 0], d = Math.sin(t * 6 + i) > 0 ? 1 : 0; R.rect(x + d, y + 1, x + 1 + d, y + 3, c); if (c === C.blanco) R.pset(x + d, y + 2, C.rojo); } } }
}

// EL MUELLE Y LA PLAZA: la arista de hormigón con su raya amarilla gastada, defensas de neumático, bolardos negros, el
// pilote de madera del pelícano; la plaza de losas grandes en fuga con juntas, manchas, una rejilla y la sombra de la carpa
function i_muelle(R, L) {
  const { rect, pset, linea, disco } = R;
  rect(0, 111, 319, 111, hex('#3a3e44'));
  for (let y = 112; y <= 117; y++) rect(0, y, 319, y, y === 112 ? hex('#e6e0d2') : y === 117 ? hex('#9a948a') : hex('#c8c2b4'));
  for (let x = 0; x < 320; x++) { if (h(x, 1, 690) < 0.25) pset(x, 113 + (x % 3), hex('#b0aa9c')); if ((x >> 3) % 2 === 0 && h(x >> 3, 2, 690) < 0.8) pset(x, 115, hex('#e8c040')); }
  for (const x of [40, 72]) { disco(x, 110, 3, C.k); disco(x, 110, 1.5, hex('#3a3a40')); }
  for (const x of [26, 146, 214]) { rect(x - 3, 110, x + 3, 113, C.k); rect(x - 2, 108, x + 2, 110, C.k); rect(x - 2, 108, x - 1, 112, hex('#4a4e58')); rect(x - 3, 114, x + 3, 114, hex('#5a5650')); }
  rect(273, 96, 277, 111, hex('#6a5034')); rect(273, 96, 273, 111, hex('#8a6a48')); rect(277, 96, 277, 111, hex('#4a3624')); for (const y of [100, 104, 108]) rect(273, y, 277, y, hex('#4a3624')); rect(273, 96, 277, 96, hex('#9a7a54'));
  // la plaza
  const pl = (y) => (y - 118) / 62;
  for (let y = 118; y < 180; y++) { const f = pl(y); for (let x = 0; x < 320; x++) { const n = h(x >> 1, y >> 1, 691); let c = f < 0.3 ? hex('#cec8ba') : hex('#c8c2b2'); if (n < 0.12) c = hex('#bcb6a8'); else if (n > 0.95) c = hex('#dcd6c8'); pset(x, y, c); } }
  for (const y of [121, 125, 130, 137, 146, 158, 173]) rect(0, y, 319, y, hex('#aaa496'));
  for (let k = -9; k <= 9; k++) linea(160 + k * 46 * 0.3, 118, 160 + k * 46, 179, hex('#aaa496'));
  for (let k = 0; k < 18; k++) { const cx = h(k, 1, 692) * 320, cy = 122 + h(k, 2, 692) * 56, rx = 3 + h(k, 3, 692) * 8; for (let j = -2; j <= 2; j++) for (let i = -rx; i <= rx; i++) if ((i / rx) ** 2 + (j / 2.2) ** 2 < 1 && (i + j) % 2 === 0) pset(cx + i, cy + j, hex('#b8b2a2')); }
  rect(84, 168, 96, 172, hex('#5a5650')); for (let x = 85; x < 96; x += 2) rect(x, 169, x, 171, hex('#2a2824'));
}

// LA CARPA BLANCA DE PICOS del acto: los mástiles de aluminio con sacos de arena, el tejado de lona con costuras, luz y
// sombra, el faldón con festones y ribete azul, el remate con su banderita, dos focos, el panel azul marino del fondo con el
// ancla dorada entre laureles y la franja tricolor, los mástiles de las banderas con su punta dorada y la alfombra azul
function i_carpa(R, L) {
  const { rect, pset, linea, poligono, disco } = R;
  const AL = hex('#d4d8de'), ALS = hex('#9aa0a8'), LO = hex('#f6f6f2'), LOS = hex('#dcdcd6'), LOD = hex('#c4c4be'), AZ = hex('#1c2c5c'), AZL = hex('#2a3c74'), AZS = hex('#141f44'), ORO = C.oro;
  // la sombra de la carpa en la plaza y la alfombra azul
  for (let y = 140; y < 160; y++) for (let x = 104; x < 262; x++) if ((x + y) % 2 === 0) { const c = R.pget(x, y); R.pset(x, y, i_mez(c, C.k, 0.12)); }
  poligono([[120, 141], [242, 141], [256, 158], [106, 158]], (x, y) => (y + (x >> 1)) % 5 === 0 ? hex('#33467e') : y === 141 || y > 156 ? hex('#3c5290') : hex('#2a3c70'));
  linea(120, 141, 106, 158, hex('#4a62a4')); linea(242, 141, 256, 158, hex('#1e2c56'));
  // los mástiles de atrás y el panel del fondo con sus paños
  rect(123, 88, 124, 141, ALS); rect(237, 88, 238, 141, ALS);
  rect(128, 92, 234, 142, AZ); for (let x = 128; x <= 234; x++) { if ((x - 128) % 27 === 0) rect(x, 92, x, 140, AZS); if ((x - 129) % 27 === 0) rect(x, 92, x, 140, AZL); }
  rect(128, 92, 234, 94, AZL); rect(128, 141, 234, 142, AZS);
  rect(128, 132, 234, 135, C.colAmarillo); rect(128, 136, 234, 137, C.colAzul); rect(128, 138, 234, 139, C.colRojo); rect(128, 132, 234, 132, hex('#fae080'));
  // el ancla dorada entre laureles
  { const cx = 181, cy = 112, O = ORO, OS = C.oroS, OL = C.oroL;
    for (let k = 0; k < 7; k++) { const a = Math.PI * (0.62 + k * 0.1); for (const s of [-1, 1]) { const x = Math.round(cx + Math.cos(a) * 15 * s), y = Math.round(cy - Math.sin(a) * 15 + 6); pset(x, y, hex('#4a8a3a')); pset(x + s, y - 1, hex('#6aaa4a')); pset(x - s, y, hex('#2e6a2a')); } }
    R.anillo(cx + 0.5, cy - 11.5, 2.5, O); rect(cx - 7, cy - 7, cx + 7, cy - 6, O); rect(cx - 7, cy - 7, cx + 7, cy - 7, OL); rect(cx, cy - 9, cx + 1, cy + 9, O); rect(cx, cy - 9, cx, cy + 9, OL);
    for (let i = -9; i <= 9; i++) { const y = Math.round(cy + 9 - Math.sqrt(Math.max(0, 81 - i * i)) * 0.55); pset(cx + i, y, O); pset(cx + i, y + 1, i > 0 ? OS : O); }
    for (const s of [-1, 1]) { poligono([[cx + 9 * s, cy + 3], [cx + 11 * s, cy + 6], [cx + 7 * s, cy + 6]], O); pset(cx + 9 * s, cy + 4, OL); }
    for (let k = 0; k < 6; k++) pset(cx + (k % 2 ? 1 : -1) * (1 + (k % 3 === 0)), cy - 4 + k * 2, OS); }
  // los mástiles de las banderas (los paños los pinta el fotograma)
  for (const x of [138, 224]) { rect(x, 97, x, 144, hex('#c8a040')); pset(x, 96, C.oroL); pset(x, 95, ORO); rect(x - 2, 144, x + 2, 145, hex('#3a3a40')); }
  // los mástiles de delante con sus sacos de arena
  for (const x of [112, 249]) { rect(x, 88, x + 1, 157, AL); rect(x + 1, 88, x + 1, 157, ALS); rect(x - 4, 154, x + 5, 158, hex('#b8a888')); rect(x - 4, 154, x + 5, 154, hex('#d4c4a4')); for (let i = x - 3; i < x + 5; i += 3) pset(i, 156, hex('#8a7a5a')); }
  // el tejado de lona: dos aguas al pico, con costuras, luz a la izquierda y el remate
  poligono([[106, 88], [181, 64], [256, 88]], (x, y) => { const k = Math.floor((x - 181) / Math.max(1, y - 63) * 25 / 15), par = (k & 1) === 0, izq = x < 181;
    const c = izq ? (par ? LO : hex('#ececE6')) : (par ? LOS : LOD); return y > 85 ? i_mez(c, LOD, 0.5) : (x + y) % 9 === 0 ? i_mez(c, LOD, 0.4) : c; });
  for (let k = -5; k <= 5; k++) linea(181, 64, 181 + k * 15, 88, k < 0 ? LOS : LOD);
  linea(106, 88, 181, 64, hex('#e8e8e2')); linea(181, 64, 256, 88, LOD); rect(181, 58, 181, 64, ALS); R.rect(182, 58, 186, 60, C.colAmarillo); R.rect(182, 61, 186, 61, C.colAzul); R.rect(182, 62, 186, 62, C.colRojo);
  // el faldón con festones y ribete azul marino
  rect(106, 88, 256, 93, LO); rect(106, 89, 256, 89, AZ); rect(106, 93, 256, 93, LOS);
  for (let x = 106; x < 256; x += 8) for (let i = 0; i < 8; i++) { const d = Math.round(Math.sqrt(Math.max(0, 16 - (i - 3.5) ** 2)) * 0.8); rect(x + i, 94, x + i, 94 + d, i > 5 ? LOS : LO); pset(x + i, 95 + d, LOD); }
  // los dos focos colgados de la cercha
  for (const [x, d] of [[146, 1], [216, -1]]) { rect(x - 2, 96, x + 2, 100, C.k); rect(x - 1, 97, x + 1, 99, hex('#3a3e48')); pset(x + d * 2, 100, hex('#fff4c8')); rect(x, 94, x, 95, ALS); }
}

// una palmera del muelle que se mece (x, base: el pie; alto; viento 0–1)
function i_palmera(R, x, base, alto, t, viento = 0.3) {
  const { pset } = R, m = Math.sin(t * 1.3 + x * 0.7) * 1.4, top = base - alto, lean = (u) => Math.round(u * (2 + m * 0.5) - viento * 7 * u * u);
  const tr = hex('#9a8a72'), trS = hex('#6e604c'), trL = hex('#bcaa8e'), trD = hex('#7e6e58');
  for (let y = base; y >= top; y--) { const u = (base - y) / alto, xx = x + lean(u), r = (y + (xx & 1)) % 4; for (let i = -2; i <= 2; i++) pset(xx + i, y, i === -2 ? trL : i === 2 ? trS : r === 0 ? trD : tr); pset(xx - 3, y, C.k); pset(xx + 3, y, C.k); }
  const cx = x + lean(1), cy = top;
  const palma = (a, l, c, cS, cL) => { for (let d = 1; d <= l; d++) { const f = d / l, xx = Math.round(cx + Math.cos(a) * d - viento * f * f * l * 0.5), yy = Math.round(cy + Math.sin(a) * d * 0.6 + f * f * l * 0.5);
    pset(xx, yy, f > 0.82 ? cL : c); pset(xx, yy + 1, c); if (d > 2) { const fl = Math.max(1, Math.round((1 - f) * 4 + 0.5)); for (let j = 1; j <= fl; j++) pset(xx, yy + j, j === fl ? cS : c); if (d % 2 === 0) pset(xx, yy - 1, cS); } } };
  const sw = (j) => Math.sin(t * 1.9 + j * 0.9 + x) * 0.07 + m * 0.02;
  for (let j = 0; j < 11; j++) palma(-Math.PI - 0.15 + j * ((Math.PI + 0.3) / 10) + sw(j), 14 + (j % 3) * 3, hex('#2e6a2a'), hex('#245a24'), C.hierbaS);
  R.disco(cx, cy + 1, 3, hex('#6a5a3a')); for (let j = 0; j < 5; j++) pset(cx - 2 + j, cy + 3 + (j % 2), C.naranja);
  for (let j = 0; j < 12; j++) palma(-Math.PI - 0.35 + j * ((Math.PI + 0.7) / 11) + sw(j + 9), 11 + ((j * 5) % 4) * 2, j % 2 ? C.hierba : C.verdeL, C.hierbaS, C.hierbaL);
}

// un velero blanco que cruza la bahía de lejos (x, flotación y; dir −1 a la izquierda), con su reflejo y su estela
function i_velero(R, x, y, t, dir, m, L) {
  const ps = (i, j, c) => i_psM(R, m, x + i * dir, y + j, c), B = C.blanco, S = hex('#c8d0dc'), K = hex('#3a3e48');
  for (let i = -4; i <= 4; i++) { ps(i, 0, B); ps(i, 1, i > -3 && i < 4 ? K : B); }
  for (let j = 1; j <= 11; j++) ps(0, -j, K);
  for (let j = 2; j <= 10; j++) for (let i = 1; i <= Math.round((10 - j) * 0.55) + 1; i++) ps(-i, -j, i > 3 ? S : B);
  for (let j = 3; j <= 9; j++) for (let i = 1; i <= Math.round((j - 2) * 0.45); i++) ps(i, -j, S);
  for (let i = 1; i < 6; i++) if ((i + Math.floor(t * 4)) % 2) ps(i + 4, 1, L.espuma);
  ps(-1, 3, i_mez(B, L.mar[1], 0.5)); ps(1, 4, i_mez(B, L.mar[1], 0.6));
}

// una lancha de la Armada con su estela en V (x, flotación y; dir 1 a la derecha)
function i_lancha(R, x, y, t, dir, m, L) {
  const ps = (i, j, c) => i_psM(R, m, x + i * dir, y + j, c), G = hex('#8a949e'), K = hex('#2a2e36');
  for (let i = -5; i <= 5; i++) { ps(i, 0, i > 3 ? hex('#c8ccd2') : G); ps(i, 1, K); }
  ps(-2, -1, G); ps(-1, -1, hex('#2a3a5a')); ps(0, -1, hex('#2a3a5a')); ps(1, -1, G); ps(-1, -2, G); ps(0, -2, G); ps(-3, -1, C.colAmarillo);
  for (let i = 1; i < 14; i++) { if (((i + Math.floor(t * 8)) % 3) === 0) continue; ps(-5 - i, Math.round(i * 0.25), L.espuma); ps(-5 - i, -Math.round(i * 0.12) + 1, i_mez(L.espuma, L.mar[2], 0.4)); }
}

// LA BASE NAVAL, CÁMARA CERCA: desde detrás de las cámaras, dentro de la carpa
function i_anuncioCerca(R, t, o, L, luz) {
  const F = i_fijo(R, 'hoyAC|' + luz, () => i_acFijo(R, L));
  R.copiar(F.b);
  i_aguaBahia(R, t, F, 97, 124, L, 96, 250, 319);
  i_aguaBahia(R, t, F, 128, 136, L, 0, 0, 72);
  i_nubes(R, t, F.cielo, L.nube, [[86, 30, 1.0, 2], [70, 26, 2.2, 2], [54, 22, 3.6, 2]], 11, 250, 320);
  { const x0 = 340 - ((t * 11 + 40) % 200); for (let k = 0; k < 3; k++) i_pelicano(R, x0 + k * 13, 62 + k * 2 + Math.round(Math.sin(t + k) * 1.2), t, -1, k, F.lejos); }
  i_pelicanoPosado(R, 270, 124, t + 2, 1);
  i_palmera(R, 300, 142, 72, t, 0.35);
  // los haces de los focos con el polvo que flota en ellos
  for (const [x0, d] of [[104, 1], [236, -1]]) { for (let k = 0; k < 9; k++) { const u = ((h(k, 1, 720 + x0) + t * 0.05 * (1 + k % 3)) % 1), x = x0 + d * (u * 58 + Math.sin(t + k) * 3), y = 46 + u * 72 + Math.sin(t * 0.7 + k) * 2; if ((t * 2 + k) % 3 < 2) R.pset(Math.round(x), Math.round(y), hex('#fff6d8')); } }
  i_bandera(R, 80, 44, 22, 15, t, 1, 0.8); i_bandera(R, 240, 44, 22, 15, t + 0.9, -1, 0.8);
  return { suelo: 150, libre: [96, 224], atril: [170, 150], orador: [142, 150], camaras: [[40, 177], [282, 177]], flashes: I_FLASH_CERCA, horizonte: 96 };
}

// lo fijo de la vista cerca de la base naval
function i_acFijo(R, L) {
  const B = R.buf, { rect, pset, linea, poligono, disco } = R;
  // la derecha: el cielo, la otra orilla y el agua
  i_degradado(R, 36, 98, L.cielo, 240, 319);
  const ref = B.slice();
  i_orilla(R, L, 248, 340, 96, 0.62, false);
  i_degradado(R, 96, 125, L.mar, 240, 319);
  // la izquierda: el agua al pie del buque
  i_degradado(R, 126, 138, L.mar.slice(2), 0, 80);
  const lejosRef = B.slice();
  // el costado gris del buque, muy cerca
  { const G = hex('#7c8692'), GL = hex('#98a2ae'), GS = hex('#5e6874'), GD = hex('#424a54');
    rect(0, 37, 72, 127, G); for (let y = 37; y < 128; y++) { if (y < 46) rect(0, y, 72, y, GL); if (y > 116) rect(0, y, 72, y, y > 122 ? hex('#24282e') : y === 117 ? hex('#8a2a2a') : GS); }
    for (let x = 4; x < 72; x += 22) for (let y = 48; y < 116; y++) if (y % 2) pset(x, y, GS);
    for (let x = 0; x < 72; x++) { if (x % 2) pset(x, 82, GS); pset(x, 47, GD); }
    rect(0, 40, 72, 40, hex('#d4d8dc')); for (let x = 2; x < 72; x += 6) rect(x, 41, x, 45, hex('#b8bec6'));
    for (const x of [14, 36, 58]) { disco(x, 62, 4.2, GD); disco(x, 62, 3, hex('#1e2a3a')); pset(x - 1, 60, hex('#8ab0d0')); pset(x - 2, 61, hex('#5a7894')); R.anillo(x + 0.5, 62.5, 4, GL); }
    i_cifras(R, '54', 8, 88, C.blanco, 4); for (let y = 88; y < 108; y++) if (h(y, 3, 730) < 0.3) pset(9 + (y % 5), y, GS);
    for (let y = 66; y < 80; y++) if (h(y, 2, 730) < 0.6) pset(27, y, i_mez(G, hex('#8a5a3a'), 0.45));
    disco(60, 96, 6.5, hex('#f2f2ee')); disco(60, 96, 3.2, G); for (let a = 0; a < 4; a++) { const an = a * Math.PI / 2 + 0.6; for (let r = 3.6; r < 6.4; r += 0.5) pset(Math.round(60 + Math.cos(an) * r), Math.round(96 + Math.sin(an) * r), hex('#e8783a')); for (let r = 3.6; r < 6.4; r += 0.5) pset(Math.round(60 + Math.cos(an + 0.3) * r), Math.round(96 + Math.sin(an + 0.3) * r), hex('#e8783a')); }
    linea(60, 89, 60, 84, hex('#c8c0a8')); }
  // el muelle de los dos lados
  rect(0, 138, 72, 142, hex('#c8c2b4')); rect(0, 138, 72, 138, hex('#e6e0d2')); for (let x = 0; x < 72; x += 2) pset(x, 140, hex('#e8c040'));
  rect(240, 125, 319, 142, hex('#c8c2b4')); rect(240, 125, 319, 125, hex('#e6e0d2')); for (let x = 240; x < 320; x += 2) pset(x, 127, hex('#e8c040'));
  for (let x = 240; x < 320; x++) for (let y = 129; y < 142; y++) if (h(x, y, 731) < 0.1) pset(x, y, hex('#b4ae9e'));
  rect(266, 124, 274, 128, C.k); rect(267, 122, 273, 124, C.k); rect(267, 122, 268, 127, hex('#4a4e58'));
  // el techo de lona por dentro, con costuras en abanico, y la cercha de aluminio con los focos
  for (let y = 0; y < 37; y++) for (let x = 0; x < 320; x++) { const a = (x - 160) / (y + 60), f = a * 3.2 - Math.floor(a * 3.2), k = Math.floor(a * 3.2 + 10), par = k % 2 === 0;
    let c = f < 0.04 || f > 0.96 ? hex('#c8c8c0') : par ? (f < 0.5 ? hex('#f0f0ea') : hex('#e8e8e2')) : (f < 0.5 ? hex('#e0e0da') : hex('#d8d8d2'));
    if (y > 22 && Math.sin(f * Math.PI) * (y - 22) > 6 && (x + y) % 2) c = i_mez(c, C.k, 0.07);
    if ((f > 0.47 && f < 0.53) && k % 3 === 0) c = hex('#bcc0c8');
    pset(x, y, c); }
  for (const y of [12, 24]) { rect(0, y, 319, y, hex('#c8ccd2')); rect(0, y + 1, 319, y + 1, hex('#a8aeb6')); }
  rect(0, 31, 319, 31, hex('#b8bcc4')); rect(0, 37, 319, 37, hex('#9aa0a8')); rect(0, 32, 319, 32, hex('#d8dce2'));
  for (let x = 0; x < 320; x += 6) { linea(x, 32, x + 3, 36, hex('#a8aeb6')); linea(x + 3, 36, x + 6, 32, hex('#a8aeb6')); }
  // el panel azul marino del fondo con sus paños, el ancla dorada entre laureles y la franja tricolor
  const AZ = hex('#1c2c5c'), AZL = hex('#2a3c74'), AZS = hex('#141f44');
  rect(72, 38, 248, 142, AZ); for (let x = 72; x <= 248; x++) { if ((x - 72) % 30 === 0) rect(x, 38, x, 120, AZS); if ((x - 73) % 30 === 0) rect(x, 38, x, 120, AZL); }
  for (let y = 38; y < 120; y++) for (let x = 73; x < 248; x++) if (h(x >> 1, y >> 1, 733) < 0.05) pset(x, y, AZL);
  rect(72, 38, 248, 41, AZL);
  // el fondo de prensa: anclitas y franjitas tricolores repetidas en filas (sin letras), lejos del ancla grande
  for (let f = 0; f < 5; f++) for (let c = 0; c < 8; c++) { const x = 82 + c * 22 + (f % 2) * 11, y = 46 + f * 16; if (Math.hypot(x - 160, y - 74) < 36 || x > 240) continue;
    if ((c + f) % 2) R.icono('ancla', x - 3, y - 3, hex('#3a4e8e'), AZS, 1);
    else { rect(x - 3, y - 2, x + 3, y - 1, hex('#8a7a3a')); rect(x - 3, y, x + 3, y, hex('#2c3c80')); rect(x - 3, y + 1, x + 3, y + 1, hex('#7a2a3a')); } }
  // los charcos de luz de los focos en el panel
  for (const [lx, ly] of [[120, 92], [204, 92]]) for (let y = ly - 30; y <= ly + 30; y++) for (let x = lx - 38; x <= lx + 38; x++) { const e = ((x - lx) / 38) ** 2 + ((y - ly) / 30) ** 2; if (e < 1 && x >= 72 && x <= 248 && y < 120 && (1 - e) * 0.9 > R.b4(x, y)) { const i = y * 320 + x; B[i] = i_mez(B[i], hex('#6a7ab8'), 0.18); } }
  rect(72, 120, 248, 130, C.colAmarillo); rect(72, 120, 248, 120, hex('#fae080')); rect(72, 131, 248, 136, C.colAzul); rect(72, 137, 248, 142, C.colRojo);
  { const cx = 160, cy = 74, O = C.oro, OS = C.oroS, OL = C.oroL;
    for (let k = 0; k < 11; k++) { const a = Math.PI * (0.58 + k * 0.068); for (const s of [-1, 1]) { const x = Math.round(cx + Math.cos(a) * 26 * s), y = Math.round(cy - Math.sin(a) * 26 + 10); disco(x, y, 1.6, hex('#4a8a3a')); pset(x - s, y - 1, hex('#7ab85a')); pset(x + s, y + 1, hex('#2e6a2a')); } }
    R.anillo(cx + 0.5, cy - 19.5, 4, O); R.anillo(cx + 0.5, cy - 19.5, 3, OS); rect(cx - 12, cy - 13, cx + 12, cy - 11, O); rect(cx - 12, cy - 13, cx + 12, cy - 13, OL); rect(cx - 13, cy - 13, cx - 13, cy - 11, OS); rect(cx + 13, cy - 13, cx + 13, cy - 11, OS);
    rect(cx - 1, cy - 16, cx + 1, cy + 16, O); rect(cx - 1, cy - 16, cx - 1, cy + 16, OL); rect(cx + 1, cy - 16, cx + 1, cy + 16, OS);
    for (let i = -16; i <= 16; i++) { const y = Math.round(cy + 16 - Math.sqrt(Math.max(0, 256 - i * i)) * 0.6); rect(cx + i, y, cx + i, y + 1, O); pset(cx + i, y + 2, OS); pset(cx + i, y, i < 0 ? OL : O); }
    for (const s of [-1, 1]) { poligono([[cx + 16 * s, cy + 4], [cx + 20 * s, cy + 10], [cx + 12 * s, cy + 9]], O); pset(cx + 16 * s, cy + 6, OL); }
    for (let k = 0; k < 9; k++) { const y = cy - 9 + k * 3; pset(cx + (k % 2 ? 2 : -2), y, hex('#c8a870')); pset(cx + (k % 2 ? 2 : -2), y + 1, hex('#a88850')); } }
  // los mástiles de las banderas (los paños, por fotograma) y los de la carpa con sus sacos
  for (const x of [80, 240]) { rect(x, 42, x, 146, hex('#c8a040')); rect(x + 1, 42, x + 1, 146, hex('#8a6a24')); disco(x + 0.5, 40, 1.8, C.oro); pset(x, 39, C.oroL); rect(x - 3, 146, x + 4, 148, hex('#3a3a40')); }
  for (const x of [64, 252]) { rect(x, 37, x + 2, 146, hex('#d4d8de')); rect(x + 2, 37, x + 2, 146, hex('#9aa0a8')); rect(x - 5, 142, x + 7, 148, hex('#b8a888')); rect(x - 5, 142, x + 7, 142, hex('#d4c4a4')); }
  // la alfombra azul con su ribete, los cables con cinta
  for (let y = 143; y < 180; y++) for (let x = 0; x < 320; x++) pset(x, y, (y + (x >> 1)) % 5 === 0 ? hex('#33467e') : y < 146 ? hex('#3c5290') : hex('#2a3c70'));
  rect(0, 143, 319, 143, hex('#4a62a4'));
  for (const [a, b, c] of [[10, 300, 162], [30, 210, 171]]) { for (let x = a; x < b; x++) pset(x, c + Math.round(Math.sin(x * 0.05) * 1.5), hex('#141418')); for (let x = a + 20; x < b; x += 46) R.rect(x, c - 1, x + 5, c + 2, hex('#a8a8a0')); }
  // los focos colgados de la cercha
  for (const [x, d] of [[104, 1], [236, -1]]) { rect(x - 3, 38, x + 3, 45, C.k); rect(x - 2, 39, x + 2, 44, hex('#3a3e48')); rect(x - 2, 39, x + 2, 39, hex('#5a5e6a')); rect(x + d * 3, 43, x + d * 4, 46, hex('#fff4c8')); rect(x, 36, x, 37, hex('#9aa0a8')); }
  const cielo = new Uint8Array(57600), lejos = new Uint8Array(57600), agua = new Uint8Array(57600);
  for (let i = 0; i < 57600; i++) { const y = (i / 320) | 0, x = i % 320, l = B[i] === lejosRef[i]; lejos[i] = l && x >= 240 && y < 125 ? 1 : 0; cielo[i] = l && x >= 240 && y < 97 && B[i] === ref[i] ? 1 : 0; agua[i] = l && ((x >= 240 && y >= 96 && y < 125) || (x < 80 && y >= 126 && y < 138)) ? 1 : 0; }
  if (L.tinte) for (let i = 0; i < 57600; i++) if (!agua[i] && !cielo[i]) B[i] = i_mez(B[i], L.tinte, 0.1);
  return { cielo, lejos, agua };
}

// EL ATRIL de madera oscura (cx: el centro; suelo): el frontal en trapecio con su canto claro y su sombra, el ancla dorada,
// el tablero inclinado y EL RAMILLETE DE MICRÓFONOS con sus cuellos de cisne y sus cubitos de colores (sin letras), que
// apuntan a la boca del orador (de pie a su izquierda, mirando a la derecha)
function i_atril(R, t, cx, sy) {
  const { rect, pset, linea, poligono } = R, M = hex('#5a3a24'), ML = hex('#8a5e3a'), MS = hex('#3a2414'), K = C.k;
  i_sombra(R, cx + 3, sy, 11, 2, 0.3);
  poligono([[cx - 9, sy - 15], [cx + 9, sy - 15], [cx + 6, sy - 2], [cx - 6, sy - 2]], (x) => x > cx + 3 ? MS : x < cx - 5 ? ML : M);
  linea(cx - 9, sy - 15, cx - 6, sy - 2, K); linea(cx + 9, sy - 15, cx + 6, sy - 2, K);
  for (let y = sy - 13; y < sy - 3; y += 3) for (let x = cx - 5; x < cx + 3; x++) if (h(x, y, 740) < 0.5) pset(x, y, MS);
  rect(cx - 8, sy - 2, cx + 8, sy, K); rect(cx - 7, sy - 2, cx + 7, sy - 1, hex('#2a1a10'));
  poligono([[cx - 10, sy - 15], [cx + 10, sy - 15], [cx + 8, sy - 18], [cx - 8, sy - 18]], ML); rect(cx - 8, sy - 18, cx + 8, sy - 18, hex('#a87a4e')); rect(cx - 10, sy - 15, cx + 10, sy - 15, K);
  R.icono('ancla', cx - 3, sy - 12, C.oro, MS, 1);
  // los micrófonos: cabezas negras con su brillo, cubitos de colores detrás (sin letras) y los cuellos al tablero
  const cols = [C.rojo, hex('#2a4aa8'), C.colAmarillo, C.blanco, hex('#2a8a4a'), hex('#e8783a')];
  for (let k = 0; k < 6; k++) { const bx = cx - 6 + k * 2, by = sy - 18, hx = cx - 13 + (k % 3) * 2, hy = sy - 25 + Math.floor(k / 3) * 4 + (k % 3);
    linea(bx, by, hx + 4, hy + 1, hex('#2a2a30')); rect(hx + 3, hy - 1, hx + 5, hy + 2, cols[k]); pset(hx + 3, hy - 1, i_mez(cols[k], C.blanco, 0.45)); pset(hx + 5, hy + 2, i_mez(cols[k], C.k, 0.35));
    rect(hx, hy, hx + 2, hy + 1, hex('#1e1e24')); pset(hx, hy, hex('#6a6e7a')); pset(hx + 1, hy, hex('#4a4e58')); }
}

// la cámara de televisión grande en su trípode con ruedas (la de th-comun platoCamaras, para el primer plano): x, dir
// (hacia dónde mira), suelo (las ruedas); el piloto rojo parpadea y un brillo corre por el cristal; el cable por el suelo
function i_camaraTV(R, x, d, t, suelo) {
  const { rect, disco, linea, pset } = R, oy = suelo - 177, X = (u) => x + u * d, r = (a, b, y0, y1, c) => rect(Math.min(X(a), X(b)), y0 + oy, Math.max(X(a), X(b)), y1 + oy, c);
  for (let i = 0; i <= 70; i++) pset(X(-i * 0.4 + i), 174 + oy + Math.round(Math.sin(i * 0.2) * 2 + i * 0.05), hex('#141828'));
  linea(X(0), 166 + oy, X(-15), 175 + oy, C.k); linea(X(0), 166 + oy, X(15), 175 + oy, C.k); linea(X(0), 166 + oy, X(2), 177 + oy, C.k);
  for (const u of [-15, 15, 2]) { disco(X(u), 176 + oy + (u === 2 ? 1 : 0), 2, C.k); pset(X(u), 176 + oy + (u === 2 ? 1 : 0), C.metalS); }
  r(-3, 3, 150, 167, C.k); r(-2, 2, 150, 166, C.metalD); r(-1, -1, 150, 166, C.metalL);
  linea(X(-14), 141 + oy, X(-28), 151 + oy, C.k); linea(X(-14), 142 + oy, X(-28), 152 + oy, C.metalS); r(-31, -27, 150, 153, C.k);
  r(-16, 16, 130, 150, C.k); r(-15, 15, 131, 149, hex('#3a3e48')); r(-15, 15, 131, 131, hex('#5e626e')); r(-15, 15, 148, 149, hex('#2a2e36')); r(0, 0, 132, 147, hex('#2a2e36'));
  for (let y = 136; y < 146; y += 2) r(-12, -4, y, y, hex('#2a2e36')); r(4, 12, 136, 138, hex('#8a8e9a')); r(5, 10, 137, 137, hex('#c8ccd8'));
  r(-16, -4, 123, 130, C.k); r(-15, -5, 124, 129, hex('#1e2a44')); r(-14, -6, 125, 128, hex('#3a6ab0')); r(-14, -6, 125, 125, hex('#8ab0e8'));
  r(15, 26, 134, 146, C.k); r(16, 25, 135, 145, hex('#2a2c34')); for (const u of [18, 21, 24]) r(u, u, 135, 145, hex('#4a4e5a')); r(16, 25, 135, 135, hex('#5a5e6a'));
  r(26, 29, 131, 149, C.k); r(27, 28, 132, 148, hex('#22242c'));
  disco(X(28), 140 + oy, 5, C.k); disco(X(28), 140 + oy, 4, hex('#2a3a5a')); disco(X(28), 140 + oy, 2, hex('#4a6a9a')); { const g = (t * 0.7) % 1; if (g < 0.3) pset(X(28) + Math.round((g / 0.3 - 0.5) * 6) * d, 138 + oy, C.blanco); else pset(X(27), 138 + oy, hex('#8ab0e0')); }
  r(6, 10, 127, 129, C.k); r(7, 9, 128, 128, Math.floor(t * 2) % 2 ? C.rojo : C.rojoS); disco(X(-10), 134 + oy, 1, Math.floor(t * 2) % 2 ? C.rojo : C.rojoS);
}

// LA PRIMERA FILA DEL PÚBLICO DE ESPALDAS (abajo, de x0 a x1; y: el centro de las cabezas): respaldos blancos con funda,
// hombros (trajes oscuros, uniformes blancos, un vestido) y cabezas con pelo de colores, gorras blancas de oficial con su
// visera, un moño; uno gira la cabeza a ratos y enseña la oreja y el perfil, otro levanta el móvil con la pantalla encendida
function i_publico(R, t, x0, x1, y) {
  const { rect, pset, disco } = R;
  const pelos = [hex('#2a1c14'), hex('#5a3a24'), hex('#c8c8c8'), hex('#1c1424'), hex('#8a5a2a'), hex('#e8e8e8')], ropas = [hex('#2a2e3a'), hex('#f2f2ee'), hex('#3a2a4a'), hex('#4a4e5a'), hex('#8a2a3a')];
  for (let k = 0, x = x0; x < x1; k++, x += 17 + Math.round(h(k, 3, 760) * 4)) {
    const ropa = ropas[k % 5], pelo = pelos[(k * 3) % 6], oficial = k % 4 === 1, gira = Math.sin(t * 0.9 + k * 2.3) > 0.82 ? (k % 2 ? 1 : -1) : 0;
    rect(x - 9, y + 4, x + 9, 179, hex('#e8e8e2')); rect(x - 9, y + 4, x + 9, y + 5, C.blanco); rect(x + 7, y + 6, x + 9, 179, hex('#c8c8c0'));
    for (let j = y + 6; j < 180; j++) { const w = Math.min(9, 5 + (j - y - 6)); rect(x - w, j, x + w, j, ropa); pset(x + w, j, i_mez(ropa, C.k, 0.3)); }
    if (oficial) { rect(x - 1, y + 6, x + 1, y + 9, hex('#c8a040')); }
    rect(x - 2, y + 3, x + 2, y + 5, hex('#e0a878'));
    disco(x, y, 5.2, pelo); pset(x - 5 + gira * 2, y + 1, hex('#e8b080')); pset(x + 5 + gira * 2, y + 1, hex('#e8b080'));
    if (gira) { rect(x + gira * 4, y - 1, x + gira * 5, y + 3, hex('#f0b888')); pset(x + gira * 5, y + 1, hex('#2a1c14')); }
    if (oficial) { disco(x, y - 3, 5.5, hex('#f6f6f2')); rect(x - 5, y - 2, x + 5, y - 1, hex('#f6f6f2')); rect(x - 4, y - 1, x + 4, y - 1, hex('#1c1c22')); rect(x - 1, y - 6, x + 1, y - 5, C.oro); }
    else if (k % 5 === 2) { disco(x, y - 5, 2.5, pelo); pset(x - 1, y - 6, i_mez(pelo, C.blanco, 0.3)); }
    else { pset(x - 2, y - 3, i_mez(pelo, C.blanco, 0.25)); pset(x - 1, y - 4, i_mez(pelo, C.blanco, 0.25)); }
    if (k % 6 === 3) { const u = Math.sin(t * 0.6 + k), sube = u > 0.2; if (sube) { const mx = x + 7, my = y - 8; rect(mx - 2, my - 4, mx + 2, my + 4, C.k); rect(mx - 1, my - 3, mx + 1, my + 2, Math.floor(t * 3) % 2 ? hex('#8ad0f0') : hex('#a8e0f8')); rect(mx - 1, my + 5, mx + 1, my + 8, hex('#e0a878')); } }
  }
}

// en la vista cerca del anuncio: las dos cámaras de televisión en las esquinas y dos fotógrafos de espaldas que levantan
// la cámara (cuerpo negro, objetivo y el flash encima) con el brazo canónico; nada tapa el atril ni al orador
function i_prensaCerca(R, t) {
  i_camaraTV(R, 40, 1, t, 182); i_camaraTV(R, 282, -1, t + 0.5, 182);
  for (const [x, hx, hy, d, pelo, manga] of [[96, 116, 150, 1, hex('#2a1c14'), '#3a3e4a'], [232, 210, 152, -1, hex('#5a3a24'), '#5a4a3a']]) {
    for (let j = 172; j < 180; j++) { const w = Math.min(14, 8 + (j - 172) * 2); R.rect(x - w, j, x + w, j, hex(manga)); R.pset(x + w, j, i_mez(hex(manga), C.k, 0.3)); }
    R.rect(x - 3, 170, x + 3, 173, hex('#e0a878')); R.disco(x, 166, 8.5, pelo); R.pset(x - 9, 167, hex('#e8b080')); R.pset(x + 9, 167, hex('#e8b080')); R.pset(x - 9, 168, hex('#d89a70')); R.pset(x + 9, 168, hex('#d89a70'));
    R.pset(x - 3, 160, i_mez(pelo, C.blanco, 0.22)); R.pset(x - 2, 159, i_mez(pelo, C.blanco, 0.22)); R.pset(x - 4, 161, i_mez(pelo, C.blanco, 0.15));
    // la cámara de fotos: cuerpo, objetivo hacia el atril y el flash encima
    const cx = hx + d * 5; R.rect(cx - 7, hy - 6, cx + 7, hy + 3, C.k); R.rect(cx - 6, hy - 5, cx + 6, hy + 2, hex('#2a2c34')); R.rect(cx - 6, hy - 5, cx + 6, hy - 5, hex('#4a4e5a'));
    R.rect(cx + d * 7, hy - 4, cx + d * 11, hy + 1, C.k); R.rect(Math.min(cx + d * 8, cx + d * 10), hy - 3, Math.max(cx + d * 8, cx + d * 10), hy, hex('#3a4a6a')); R.pset(cx + d * 9, hy - 3, hex('#8ab0e0'));
    R.rect(cx - 3, hy - 13, cx + 3, hy - 7, C.k); R.rect(cx - 2, hy - 12, cx + 2, hy - 9, hex('#e8e8e0')); R.rect(cx - 2, hy - 12, cx + 2, hy - 12, C.blanco); R.rect(cx - 1, hy - 8, cx + 1, hy - 7, hex('#3a3e48'));
    brazo(R, x + d * 7, 176, hx, hy + 1, manga, d, { sombra: false });
  }
}

// los flashes de los fotógrafos: en cada sitio de pos salta un destello cuando toca (más a menudo cuanto mayor es f):
// la estrella blanca de cuatro puntas con sus diagonales y una luz que aclara alrededor
const I_FLASH_GENERAL = [[50, 134], [76, 136], [100, 133], [198, 134], [226, 136], [252, 133], [280, 121], [304, 121]];

const I_FLASH_CERCA = [[121, 140], [205, 142], [58, 128], [266, 126], [150, 172], [186, 174]];

function i_flashes(R, t, f, pos) {
  if (f <= 0) return;
  const s = Math.floor(t * 7), fase = t * 7 - s;
  pos.forEach(([x, y], k) => { if (h(s, k, 777) >= f * 0.2) return; const I = 1 - fase;
    i_aclara(R, x, y, 10 + 14 * I, 0.5 * I, hex('#ffffff'));
    const L = Math.round(2 + 6 * I), D = Math.round(1 + 3 * I);
    for (let i = -L; i <= L; i++) { R.pset(x + i, y, Math.abs(i) < L * 0.5 ? C.blanco : hex('#fff4c8')); R.pset(x, y + i, Math.abs(i) < L * 0.5 ? C.blanco : hex('#fff4c8')); }
    for (let i = -D; i <= D; i++) { R.pset(x + i, y + i, hex('#fffbe8')); R.pset(x + i, y - i, hex('#fffbe8')); }
    R.rect(x - 1, y - 1, x + 1, y + 1, C.blanco); });
}

// EL LABORATORIO, CÁMARA GENERAL: lo fijo en su búfer; por fotograma, los reflejos del agua que bailan en el techo y la
// pared, la ventana (nubes, lancha, pelícanos), la cadena y el gancho que se mecen, el cañón dentro del agua del tanque
// (con su tinte, la red de luz, las burbujas, la superficie que ondea y los reflejos del cristal), la pantalla, el reloj y
// los pilotos
const I_LG = { tanque: [30, 108, 150, 156], canon: [90, 135], pantalla: [170, 46, 262, 100], ventana: [10, 28, 70, 80] };

function i_labGeneral(R, t, o, L, luz) {
  const F = i_fijo(R, 'hoyLG|' + luz, () => i_lgFijo(R, L));
  R.copiar(F.b);
  const B = R.buf, { rect, pset, linea, disco } = R;
  // la ventana: las nubes y la bahía de Bocagrande, recortadas a su hueco
  i_nubes(R, t, F.cielo, L.nube, [[44, 18, 0.8, 2], [36, 14, 1.6, 2]], 21, 12, 70);
  for (let k = 0; k < 8; k++) { const x = 13 + Math.round(h(k, 1, 800) * 54), y = 66 + Math.round(h(k, 2, 800) * 12); if (Math.sin(t * 3 + k * 1.9) > 0.75) i_psM(R, F.vidrio, x, y, L.espuma); }
  { const x = ((t * 6) % 90) + 2; for (let i = 0; i < 4; i++) i_psM(R, F.vidrio, x + i, 70, i === 3 ? hex('#c8ccd2') : hex('#8a949e')); i_psM(R, F.vidrio, x + 1, 69, hex('#2a3a5a')); for (let i = 1; i < 6; i++) if ((i + Math.floor(t * 6)) % 2) i_psM(R, F.vidrio, x - i, 71, L.espuma); }
  { const x0 = 90 - ((t * 7) % 140); for (let k = 0; k < 3; k++) i_pelicano(R, x0 + k * 11, 40 + k, t, -1, k, F.vidrio); }
  // los reflejos del agua del tanque que bailan en el techo y en la pared (flojos bajo la barra del año)
  { const cR = hex('#f2feff'), cA = hex('#9ad8e4');
    for (let y = 0; y < 108; y++) for (let x = 0; x < 186; x++) { const i = y * 320 + x; if (!F.refl[i]) continue;
      const d = Math.hypot((x - 90) / 120, (y - 110) / 115), fu = 1 - d; if (fu <= 0) continue;
      const v = Math.sin(x * 0.19 + Math.sin(y * 0.23 + t * 1.4) * 2.2 + t * 0.8) + Math.sin(y * 0.29 - x * 0.07 + Math.sin(x * 0.13 - t * 1.2) * 1.9 - t * 1.1);
      const tranq = y < 21 && x >= 18;
      if (v > 1.5 - fu * 0.3) B[i] = i_mez(B[i], tranq ? cR : hex('#d4f8fc'), (tranq ? 0.18 : 0.7) * Math.min(1, fu * 1.6));
      else if (v > 1.0 - fu * 0.2 && !tranq) B[i] = i_mez(B[i], cA, 0.3 * Math.min(1, fu * 1.6)); } }
  // la cadena del polipasto y el gancho con la eslinga amarilla, que se mecen
  { const sw = Math.sin(t * 0.9) * 1.6, hx = 93 + sw;
    for (let y = 33; y < 90; y++) { const x = Math.round(93 + sw * (y - 33) / 57); pset(x, y, (y >> 1) % 2 ? hex('#5a5e66') : hex('#9aa0aa')); if (y % 4 === 0) pset(x + 1, y, hex('#3a3e46')); }
    const gx = Math.round(hx); rect(gx - 2, 90, gx + 2, 93, hex('#e0b030')); rect(gx - 2, 90, gx + 2, 90, hex('#f8d870')); pset(gx + 2, 93, hex('#a07a18'));
    for (let i = 0; i < 6; i++) { pset(gx + Math.round(Math.sin(i * 0.6) * 3), 94 + i, C.k); pset(gx + Math.round(Math.sin(i * 0.6) * 3) + 1, 94 + i, hex('#6a6e76')); }
    for (let i = 0; i < 9; i++) { pset(gx - 3 - Math.round(i * 0.3), 95 + i, hex('#e8c030')); pset(gx - 4 - Math.round(i * 0.3), 95 + i, hex('#b8901c')); pset(gx + 4 + Math.round(i * 0.2), 97 + i, hex('#e8c030')); }
    rect(gx - 6, 104, gx + 5, 105, hex('#e8c030')); rect(gx - 6, 105, gx + 5, 105, hex('#b8901c')); }
  // EL TANQUE: el cañón dentro del agua, con su tinte; la red de luz, las burbujas, la superficie y el cristal
  const [tx0, ty0, tx1, ty1] = I_LG.tanque, cn = c_canon(R, I_LG.canon[0], I_LG.canon[1], t, { estado: 'tanque', escala: 1 });
  const agua = hex('#3aa0b0');
  for (let y = 119; y < 149; y++) for (let x = 33; x < 148; x++) { const i = y * 320 + x; if (B[i] !== F.b[i]) B[i] = i_mez(B[i], agua, 0.2 + (y - 119) * 0.004); }
  for (let y = 120; y < 149; y++) for (let x = 33; x < 148; x++) { const i = y * 320 + x;
    const v = Math.sin(x * 0.42 + Math.sin(y * 0.6 + t * 1.6) * 1.6 + t) * Math.sin(y * 0.55 - x * 0.12 + t * 1.3);
    if (v > (y > 141 ? 0.55 : 0.8)) B[i] = i_mez(B[i], hex('#d8fbff'), y > 141 ? 0.35 : 0.22); }
  for (let k = 0; k < 16; k++) { const u = (t * (0.32 + (k % 4) * 0.06) + h(k, 1, 810)) % 1, sx = k < 10 ? 42 : 60 + (k % 6) * 12, x = Math.round(sx + Math.sin(u * 9 + k) * 1.5 + (k < 10 ? (k % 3) - 1 : 0)), y = Math.round(146 - u * 27);
    if (y < 120) continue; const r = k % 3 === 0 && k < 10 ? 1 : 0; if (r) { pset(x, y, hex('#e8fcff')); pset(x + 1, y, hex('#a8e0e8')); pset(x, y + 1, hex('#a8e0e8')); } else pset(x, y, hex('#d8f6fa')); }
  for (let x = 35; x < 146; x++) { const y = 109 + Math.round(((x - 35) / 111) * 0) + 0; for (let yy = 109; yy <= 114; yy++) { const v = Math.sin(x * 0.5 + yy * 2.1 - t * 2.4) + Math.sin(x * 0.17 - t * 1.3 + yy); if (v > 1.2) pset(x, yy, hex('#e8fcff')); else if (v < -1.3) pset(x, yy, hex('#4ab0c0')); } }
  for (let x = 33; x < 148; x++) pset(x, 119, (x + Math.floor(t * 8)) % 6 < 3 ? hex('#c8f4f8') : hex('#8ad8e0'));
  for (const [a, b] of [[44, 7], [112, 4]]) for (let y = 117; y < 149; y++) for (let w = 0; w < b; w++) { const x = a + w + Math.round((y - 117) * 0.35); if (x < 147 && (x + y) % 2 === 0) B[y * 320 + x] = i_mez(B[y * 320 + x], C.blanco, 0.22); }
  // el sensor: la pantallita con la temperatura que cambia
  i_cifras(R, Math.sin(t * 0.4) > 0 ? '22' : '23', 153, 120, hex('#7aff9a'));
  // la pantalla de la pared
  const [px0, py0, px1, py1] = I_LG.pantalla;
  if ((o.pantalla ?? 'pecio') === 'pecio') i_videoROV(R, t, px0 + 2, py0 + 2, px1 - 2, py1 - 2);
  else { pset(px1 - 4, py1 + 2, Math.floor(t) % 3 ? C.rojo : C.rojoS); }
  // el segundero del reloj y los pilotos de la estantería
  { const cx = 214, cy = 30, a = Math.floor(t) / 60 * Math.PI * 2 - Math.PI / 2; linea(cx, cy, Math.round(cx + Math.cos(a) * 5), Math.round(cy + Math.sin(a) * 5), C.rojo); }
  pset(296, 104, Math.floor(t * 1.5) % 2 ? hex('#5aff7a') : hex('#2a5a3a')); pset(300, 104, (t % 2.4) < 0.3 ? C.amarillo : hex('#5a4a2a'));
  return { suelo: 158, libre: [152, 176], libre2: [270, 314], tanque: I_LG.tanque, canon: I_LG.canon, pantalla: I_LG.pantalla, ventana: I_LG.ventana,
    bandeja: [188, 137, 250, 144], mesa: [176, 138, 268, 156], detras: 146, conservadora: [203, 146], lupa: [230, 127], monedas: [[222, 141], [229, 142], [236, 141]], taza: [199, 142] };
}

// lo fijo del laboratorio (vista general)
function i_lgFijo(R, L) {
  const B = R.buf, { rect, pset, linea, poligono, disco } = R, K = C.k;
  // el techo de placas con su rejilla en fuga y dos paneles de luz
  rect(0, 0, 319, 15, hex('#dde4e8'));
  for (const y of [4, 9, 13]) rect(0, y, 319, y, hex('#d0d8dc'));
  for (let k = -7; k <= 7; k++) linea(160 + k * 26 * 0.8, 0, 160 + k * 26, 15, hex('#d0d8dc'));
  for (let k = 0; k < 160; k++) pset(Math.round(h(k, 1, 820) * 319), Math.round(h(k, 2, 820) * 15), hex('#d6dde2'));
  for (const [a, b] of [[184, 222], [234, 266]]) { rect(a - 1, 4, b + 1, 9, hex('#c4ccd2')); rect(a, 5, b, 8, hex('#f6fbfd')); rect(a, 8, b, 8, hex('#e4eef2')); }
  rect(0, 15, 319, 15, hex('#c8d0d6')); rect(0, 16, 319, 16, hex('#f2f6f8'));
  // la pared de azulejo blanco, con una cenefa de azulejo azul
  i_azulejos(R, 0, 17, 319, 121, 10, 8, hex('#eaf0f2'), hex('#dfe6ea'), hex('#c6d0d6'), hex('#f8fbfc'), 0);
  i_azulejos(R, 0, 97, 319, 103, 10, 8, hex('#6a8ec8'), hex('#4a6aa8'), hex('#c6d0d6'), hex('#9ab6e0'), 1);
  for (let x = 5; x < 320; x += 10) { pset(x, 100, C.blanco); pset(x - 1, 100, hex('#d8e4f4')); pset(x + 1, 100, hex('#d8e4f4')); pset(x, 99, hex('#d8e4f4')); pset(x, 101, hex('#d8e4f4')); }
  rect(0, 122, 319, 125, hex('#8a949c')); rect(0, 122, 319, 122, hex('#a8b2ba')); rect(0, 125, 319, 125, hex('#6a747c'));
  // el suelo de resina brillante en fuga, con juntas, reflejos, un charco y la rejilla del desagüe
  for (let y = 126; y < 180; y++) { const f = (y - 126) / 54; for (let x = 0; x < 320; x++) pset(x, y, f + (h(x >> 1, y, 821) - 0.5) * 0.12 < 0.4 ? hex('#ccd4d8') : f < 0.75 ? hex('#c2cace') : hex('#b8c0c4')); }
  for (const y of [129, 134, 141, 151, 166]) rect(0, y, 319, y, hex('#aab4ba'));
  for (let k = -8; k <= 8; k++) linea(160 + k * 40 * 0.45, 126, 160 + k * 40, 179, hex('#aab4ba'));
  rect(160, 168, 174, 172, hex('#6a747c')); for (let x = 161; x < 174; x += 2) rect(x, 169, x, 171, hex('#3a4248'));
  // la ventana a la bahía (x 10–70, y 28–80): el cielo, las torres de Bocagrande, el agua; el marco, el parteluz, la
  // persiana medio bajada y el alféizar
  const [vx0, vy0, vx1, vy1] = I_LG.ventana;
  i_degradado(R, vy0, 64, L.cielo.slice(1), vx0, vx1);
  const ref = B.slice();
  { R.recorte([vx0, vy0, vx1, vy1]); i_orillaPeq(R, L, vx0, vx1, 64); R.recorte(null); }
  i_degradado(R, 64, vy1 + 1, L.mar, vx0, vx1);
  const vidRef = B.slice();
  rect(vx0 - 3, vy0 - 3, vx1 + 3, vy0 - 1, hex('#c8d0d6')); rect(vx0 - 3, vy1 + 1, vx1 + 3, vy1 + 2, hex('#c8d0d6')); rect(vx0 - 3, vy0 - 3, vx0 - 1, vy1, hex('#d8e0e4')); rect(vx1 + 1, vy0 - 3, vx1 + 3, vy1, hex('#b0bac0'));
  rect(39, vy0, 41, vy1, hex('#d8e0e4')); rect(41, vy0, 41, vy1, hex('#b0bac0'));
  for (let y = vy0; y < vy0 + 12; y++) { rect(vx0, y, vx1, y, y % 2 ? hex('#f2f4f4') : hex('#d4d8da')); }
  rect(vx0, vy0 + 12, vx1, vy0 + 13, hex('#c8ccce')); linea(64, vy0 + 13, 64, vy0 + 30, hex('#b8bcbe')); rect(63, vy0 + 30, 65, vy0 + 32, hex('#d8dcde'));
  rect(vx0 - 5, vy1 + 3, vx1 + 5, vy1 + 5, hex('#f4f8f9')); rect(vx0 - 5, vy1 + 5, vx1 + 5, vy1 + 5, hex('#b8c2c8'));
  // un cactus en el alféizar y una caja de muestras
  rect(16, vy1 - 3, 22, vy1 + 2, hex('#b8583a')); rect(16, vy1 - 3, 22, vy1 - 3, hex('#d87a5a')); rect(18, vy1 - 10, 20, vy1 - 4, hex('#4a8a4a')); rect(18, vy1 - 10, 18, vy1 - 4, hex('#6aaa5a')); rect(21, vy1 - 8, 22, vy1 - 7, hex('#4a8a4a'));
  // el carril del polipasto con sus soportes y el polipasto amarillo en su carro
  rect(52, 22, 152, 25, hex('#6a747c')); rect(52, 22, 152, 22, hex('#9aa4ac')); rect(52, 25, 152, 25, hex('#4a5258')); for (const x of [60, 104, 146]) rect(x, 16, x + 1, 21, hex('#7a848c'));
  rect(87, 26, 99, 33, hex('#e0b030')); rect(87, 26, 99, 26, hex('#f8d870')); rect(97, 27, 99, 33, hex('#a87a18')); rect(86, 25, 100, 25, hex('#3a3e46')); disco(90, 30, 1.5, hex('#3a3e46')); rect(91, 33, 95, 34, hex('#5a5e66'));
  // el plano técnico del cañón, enmarcado: el perfil, los delfines, las cotas y una escala (solo números)
  rect(105, 31, 161, 73, K); rect(106, 32, 160, 72, hex('#eef4fa'));
  for (let x = 108; x < 160; x += 6) for (let y = 34; y < 71; y++) if (y % 2) pset(x, y, hex('#dbe6f2'));
  { const az = hex('#2a5aa8'); linea(112, 52, 152, 49, az); linea(112, 58, 152, 55, az); linea(112, 52, 112, 58, az); linea(152, 49, 152, 55, az); R.anillo(109.5, 55.5, 2.5, az); linea(152, 50, 156, 50, az); linea(152, 54, 156, 54, az); linea(156, 50, 156, 54, az);
    for (const x of [122, 134, 144]) linea(x, 51 - (x - 112) * 0.07, x, 57 - (x - 112) * 0.07, az);
    for (const x of [126, 132]) { pset(x, 47, az); pset(x + 1, 46, az); pset(x + 2, 46, az); pset(x + 3, 47, az); pset(x + 3, 48, az); }
    linea(112, 64, 152, 64, hex('#a83a3a')); pset(113, 63, hex('#a83a3a')); pset(113, 65, hex('#a83a3a')); pset(151, 63, hex('#a83a3a')); pset(151, 65, hex('#a83a3a'));
    i_cifras(R, '250', 126, 66, hex('#a83a3a')); i_cifras(R, '2.5', 112, 36, az); for (let i = 0; i < 5; i++) rect(140 + i * 3, 37, 142 + i * 3, 38, i % 2 ? az : hex('#eef4fa')); rect(140, 37, 154, 37, az); }
  rect(105, 74, 161, 74, hex('#c8d2d8'));
  // el reloj de pared
  { const cx = 214, cy = 30; disco(cx, cy, 7.5, K); disco(cx, cy, 6.5, hex('#f8f8f4')); for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; pset(Math.round(cx + Math.cos(a) * 5), Math.round(cy + Math.sin(a) * 5), k % 3 ? hex('#9aa4ac') : K); } linea(cx, cy, cx + 3, cy - 2, K); linea(cx, cy, cx - 1, cy - 4, K); }
  // la pantalla grande en la pared (el marco, el soporte y la barra de sonido)
  const [px0, py0, px1, py1] = I_LG.pantalla;
  rect(px0 + 2, py1 + 1, px1 + 2, py1 + 2, hex('#c6d0d6'));
  rect(px0, py0, px1, py1, hex('#16181c')); rect(px0, py0, px1, py0, hex('#3a3e46')); rect(px0 + 2, py0 + 2, px1 - 2, py1 - 2, hex('#1a1e26'));
  for (let i = 0; i < 30; i++) { const x = px0 + 10 + i, y = py0 + 4 + Math.round(i * 0.5); if (y < py1 - 3) pset(x, y, hex('#262c36')); }
  rect(px0 + 30, py1 + 3, px1 - 30, py1 + 5, hex('#2a2e36')); rect(px0 + 30, py1 + 3, px1 - 30, py1 + 3, hex('#4a4e58'));
  // la estantería de acero con frascos, cajas, guantes, bandejas y el registrador
  { const P = hex('#9aa4ac'), PL = hex('#c8d0d6'), PS = hex('#6a747c');
    for (const x of [268, 316]) { rect(x, 50, x + 2, 150, P); rect(x, 50, x, 150, PL); rect(x + 2, 50, x + 2, 150, PS); for (let y = 54; y < 150; y += 4) pset(x + 1, y, PS); }
    for (const y of [66, 88, 110, 132]) { rect(268, y, 318, y + 2, P); rect(268, y, 318, y, PL); rect(268, y + 2, 318, y + 2, PS); }
    const frasco = (x, yb, w, hh, c, tapa) => { rect(x, yb - hh, x + w, yb - 1, hex('#d4ecf2')); rect(x + 1, yb - Math.round(hh * 0.6), x + w - 1, yb - 1, c); rect(x, yb - hh - 2, x + w, yb - hh - 1, tapa); pset(x + 1, yb - hh + 1, C.blanco); rect(x + w, yb - hh, x + w, yb - 1, hex('#a8c0c8')); };
    [[271, 7, 10, hex('#c8a86a'), hex('#2a4a8a')], [280, 6, 8, hex('#7ab88a'), C.k], [288, 8, 12, hex('#e8e0c8'), hex('#c83a3a')], [298, 6, 9, hex('#8ab0d8'), C.k], [306, 8, 11, hex('#d8c070'), hex('#2a8a4a')]].forEach(([x, w, hh, c, tp]) => frasco(x, 66, w, hh, c, tp));
    for (const [x, w, c] of [[271, 14, hex('#4a7ac8')], [287, 12, hex('#e8e8e4')], [301, 13, hex('#5a6470')]]) { rect(x, 76, x + w, 87, c); rect(x, 76, x + w, 76, i_mez(c, C.blanco, 0.35)); rect(x + 2, 79, x + w - 2, 80, i_mez(c, C.blanco, 0.6)); rect(x + w, 77, x + w, 87, i_mez(c, C.k, 0.3)); }
    rect(271, 98, 287, 109, hex('#2a5ab8')); rect(272, 99, 286, 99, hex('#5a8ae0')); rect(275, 102, 283, 105, hex('#8ab8f0')); for (let i = 0; i < 4; i++) pset(276 + i * 2, 103, hex('#3a6ad0'));
    rect(290, 101, 306, 109, hex('#e4e8ea')); rect(290, 101, 306, 101, C.blanco); rect(293, 103, 303, 106, hex('#1a2a2a')); rect(294, 104, 302, 105, hex('#3a7a5a'));
    for (let k = 0; k < 4; k++) { rect(271, 129 - k * 3, 300, 130 - k * 3, k % 2 ? hex('#f4f6f6') : hex('#dde2e4')); }
    disco(308, 124, 6, hex('#e8eef0')); disco(308, 124, 2.5, hex('#a8b4ba')); for (let a = 0; a < 6; a++) pset(Math.round(308 + Math.cos(a) * 4.5), Math.round(124 + Math.sin(a) * 4.5), hex('#c8d4da'));
    for (let x = 271; x < 314; x += 9) { rect(x, 136, x + 7, 149, hex('#d8c8a0')); rect(x, 136, x + 7, 136, hex('#ecdcb8')); rect(x + 2, 140, x + 5, 141, C.blanco); i_cifras(R, String((x / 9 | 0) % 10), x + 2, 143, hex('#5a4a2a')); }
    rect(266, 150, 319, 152, hex('#7a848c')); }
  // el extintor con su pictograma (sin letras) y la toma de aire con la manguera al tanque
  rect(156, 89, 163, 96, hex('#c82a2a')); rect(158, 91, 161, 95, C.blanco); rect(159, 90, 160, 90, C.blanco);
  rect(157, 104, 162, 119, hex('#c82a2a')); rect(157, 104, 157, 119, hex('#e85a4a')); rect(162, 104, 162, 119, hex('#8a1a1a')); rect(158, 101, 161, 103, K); linea(162, 103, 165, 110, K); rect(157, 109, 162, 112, hex('#e8e8e8')); rect(155, 120, 164, 121, hex('#6a747c'));
  rect(22, 98, 26, 101, hex('#8a949c')); pset(24, 97, hex('#2a8a4a')); for (let i = 0; i <= 12; i++) { const x = 24 + i, y = 101 + Math.round(Math.sin(i / 12 * Math.PI) * -3 + i * 0.6); pset(x, y, hex('#e8eef0')); pset(x, y + 1, hex('#a8b4ba')); }
  // EL TANQUE (x 30–150): el aire de dentro, el agua, el fondo claro, los calzos, el marco de acero, el zócalo y la etiqueta
  const [tx0, ty0, tx1, ty1] = I_LG.tanque;
  i_sombra(R, 92, 157, 66, 2.5, 0.35);
  for (let y = 116; y < 149; y++) for (let x = 32; x < 149; x++) pset(x, y, y < 119 ? hex('#cfe4e8') : y > 141 ? ((x + y) % 7 === 0 ? hex('#6ac0cc') : hex('#78c8d2')) : i_mez(hex('#5ab4c2'), hex('#2e8496'), (y - 119) / 22 + (R.b4(x, y) - 0.5) * 0.15));
  for (let x = 32; x < 149; x++) pset(x, 141, hex('#5aaab8'));
  for (const x of [64, 110]) { rect(x - 5, 139, x + 5, 147, hex('#5a7a5a')); rect(x - 5, 139, x + 5, 139, hex('#7a9a6a')); rect(x + 3, 140, x + 5, 147, hex('#3e5a42')); }
  poligono([[34, 108], [146, 108], [150, 115], [30, 115]], hex('#7ac8d4')); for (let x = 36; x < 146; x += 3) pset(x, 111 + (x % 2), hex('#9ad8e0'));
  { const A = hex('#a8b2ba'), AL = hex('#dfe6ea'), AS = hex('#6a747c');
    linea(34, 108, 146, 108, AS); linea(30, 115, 34, 108, A); linea(150, 115, 146, 108, AS);
    rect(30, 115, 150, 117, A); rect(30, 115, 150, 115, AL); rect(30, 117, 150, 117, AS);
    for (const x of [30, 149]) { rect(x, 115, x + 1, 150, A); rect(x, 115, x, 150, x < 100 ? AL : AS); }
    rect(30, 149, 150, 150, A); rect(28, 151, 152, 155, hex('#4a5258')); rect(28, 151, 152, 151, hex('#7a848c')); for (let x = 34; x < 150; x += 14) pset(x, 153, hex('#9aa4ac'));
    for (const x of [33, 90, 147]) { rect(x - 1, 156, x + 1, 156, K); }
    for (let x = 36; x < 146; x += 18) { pset(x, 116, AS); }
    rect(38, 151, 41, 152, C.rojo); }
  rect(44, 118, 50, 124, C.blanco); rect(44, 118, 50, 118, hex('#e8e8e0')); i_cifras(R, '1', 46, 119, C.k); linea(47, 117, 47, 116, hex('#6a6a6a'));
  rect(151, 118, 162, 127, K); rect(152, 119, 161, 126, hex('#1a2a22'));
  linea(140, 108, 140, 132, hex('#3a3e46')); rect(139, 132, 141, 135, hex('#e8eef0')); linea(141, 108, 151, 118, hex('#3a3e46'));
  linea(36, 106, 40, 112, hex('#e8eef0')); linea(40, 112, 42, 146, hex('#c8d4da')); rect(40, 145, 44, 147, hex('#d8d0c0'));
  // la raya amarilla y negra en el suelo alrededor del tanque, el charco y los reflejos en el suelo brillante
  for (let x = 24; x < 158; x++) { pset(x, 160, (x >> 2) % 2 ? C.amarillo : C.k); }
  for (let y = 152; y < 160; y++) { pset(24 - Math.round((y - 152) * 0.2), y, (y >> 1) % 2 ? C.amarillo : C.k); pset(157 + Math.round((y - 152) * 0.2), y, (y >> 1) % 2 ? C.amarillo : C.k); }
  for (let y = 161; y < 172; y++) for (let x = 34; x < 146; x++) if ((x + y) % 2 === 0 && h(x >> 2, y, 830) < 0.5 - (y - 161) * 0.04) { const c = R.pget(x, y); pset(x, y, i_mez(c, hex('#5ab4c2'), 0.25)); }
  for (let j = -3; j <= 3; j++) for (let i = -10; i <= 10; i++) if ((i / 10) ** 2 + (j / 3) ** 2 < 1) { const c = R.pget(150 + i, 166 + j); pset(150 + i, 166 + j, i_mez(c, hex('#e8f4f8'), j < 0 ? 0.45 : 0.25)); }
  pset(146, 165, C.blanco); pset(147, 165, C.blanco);
  for (let y = 153; y < 166; y++) for (let x = 268; x < 318; x++) if ((x + y) % 3 === 0) { const c = R.pget(x, y); pset(x, y, i_mez(c, hex('#8a949c'), 0.2)); }
  // las máscaras: el vidrio de la ventana (y su cielo) y lo que recibe los reflejos del agua
  const vidrio = new Uint8Array(57600), cielo = new Uint8Array(57600), refl = new Uint8Array(57600);
  for (let i = 0; i < 57600; i++) { const y = (i / 320) | 0, x = i % 320; const v = x >= vx0 && x <= vx1 && y >= vy0 && y <= vy1 && B[i] === vidRef[i]; vidrio[i] = v ? 1 : 0; cielo[i] = v && B[i] === ref[i] && y < 64 ? 1 : 0;
    refl[i] = !v && y < 108 && x < 186 && !(x >= 105 && x <= 161 && y >= 31 && y <= 73) && !(x >= 86 && x <= 100 && y >= 22 && y <= 34) ? 1 : 0; }
  if (L.tinte) for (let i = 0; i < 57600; i++) if (!vidrio[i]) B[i] = i_mez(B[i], L.tinte, 0.06);
  return { vidrio, cielo, refl };
}

// azulejos de w × a en la rejilla de la pantalla, recortados a (x0, y0)–(x1, y1): la junta, el canto de luz de cada pieza,
// su esquina en sombra y alguna pieza algo más oscura (como b_azulejos de th-comun)
function i_azulejos(R, x0, y0, x1, y1, w, a, c, cS, cJ, cL, k = 0) {
  R.rect(x0, y0, x1, y1, cJ);
  for (let f = Math.floor(y0 / a); f * a <= y1; f++) { const y = f * a;
    for (let x = Math.floor(x0 / w) * w; x <= x1; x += w) { const xa = Math.max(x0, x + 1), xb = Math.min(x1, x + w - 1), ya = Math.max(y0, y + 1), yb = Math.min(y1, y + a - 1); if (xb < xa || yb < ya) continue;
      R.rect(xa, ya, xb, yb, h(x, y, 850 + k) < 0.14 ? cS : c); if (y + 1 >= y0) R.rect(xa, y + 1, xb, y + 1, cL); if (xb === x + w - 1 && yb === y + a - 1) R.pset(xb, yb, cS); } }
}

// la otra orilla en pequeño (por la ventana del laboratorio): una fila de torres de Bocagrande, la playa y el agua
function i_orillaPeq(R, L, x0, x1, base) {
  for (let x = x0, k = 0; x < x1; k++) { const w = 3 + Math.floor(h(k, 1, 860) * 4), hh = 6 + Math.floor(h(k, 2, 860) * 12); i_torre(R, x, w, base - hh, base, k % 4 === 2 ? 2 : k % 2, L.bruma, 0.3, L, k + 40); x += w + (h(k, 3, 860) < 0.4 ? 1 : 0); }
  R.rect(x0, base - 1, x1, base - 1, i_mez(hex('#ecdcae'), L.bruma, 0.3));
}

// EL VÍDEO DEL ROV DE 2022 en la pantalla (x0–x1, y0–y1): el azul de lo hondo, el sedimento, la madera del pecio, el cañón
// de bronce, las monedas de oro que brillan y una taza; los dos focos que barren despacio, la nieve marina, las cifras de
// la profundidad y el reloj de la grabación, el punto rojo que parpadea, las esquinas del encuadre y las líneas de barrido
function i_videoROV(R, t, x0, y0, x1, y1) {
  const { pset, linea, disco } = R, B = R.buf, W = x1 - x0, H = y1 - y0;
  R.recorte([x0, y0, x1, y1]);
  for (let y = y0; y <= y1; y++) { const f = (y - y0) / H; for (let x = x0; x <= x1; x++) pset(x, y, f < 0.62 ? (f + (R.b4(x, y) - 0.5) * 0.12 < 0.3 ? hex('#0c2440') : hex('#14324e')) : h(x >> 1, y, 870) < 0.3 ? hex('#4a5868') : hex('#3c4a5a')); }
  const sb = y0 + Math.round(H * 0.62);
  for (let x = x0; x <= x1; x++) { const yy = sb + Math.round(Math.sin(x * 0.15) * 1.5); pset(x, yy, hex('#4a5664')); pset(x, yy - 1, hex('#22303e')); }
  linea(x0 + 8, sb + 10, x0 + 34, sb + 2, hex('#3a2a1e')); linea(x0 + 8, sb + 11, x0 + 34, sb + 3, hex('#2a1e16')); linea(x0 + 52, sb + 1, x0 + 80, sb + 9, hex('#3a2a1e'));
  { const cx = x0 + 30, cy = sb + 5; linea(cx - 14, cy + 1, cx + 12, cy - 2, hex('#4a7a6a')); linea(cx - 14, cy + 2, cx + 12, cy - 1, hex('#2e5a52')); linea(cx - 14, cy, cx + 12, cy - 3, hex('#6a9a7a')); disco(cx - 15, cy + 1, 2, hex('#3e6a5a')); pset(cx + 13, cy - 2, hex('#1a2a2a')); }
  for (let k = 0; k < 12; k++) { const x = x0 + 46 + Math.round(h(k, 1, 871) * 26), y = sb + 3 + Math.round(h(k, 2, 871) * 8), on = Math.sin(t * 4 + k * 1.7) > 0.3; pset(x, y, on ? hex('#ffe070') : hex('#c89a30')); if (on && k % 3 === 0) { pset(x + 1, y, hex('#a87a20')); } }
  { const cx = x0 + 74, cy = sb + 6; for (let i = -2; i <= 2; i++) pset(cx + i, cy, hex('#e8eef4')); for (let i = -2; i <= 2; i++) pset(cx + i, cy - 1, i % 2 ? hex('#3a5ab0') : hex('#e8eef4')); pset(cx - 2, cy - 2, hex('#f4f8fa')); pset(cx + 2, cy - 2, hex('#f4f8fa')); }
  // los focos que barren
  for (const [k, d] of [[0, 1], [1, -1]]) { const fx = x0 + W * 0.5 + Math.sin(t * 0.5 + k * 2) * W * 0.3, fy = sb + 5;
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const e = ((x - fx) / 24) ** 2 + ((y - fy) / 11) ** 2; if (e < 1) { const i = y * 320 + x; B[i] = i_mez(B[i], hex('#b8d8e4'), (1 - e) * 0.5); } } }
  for (let k = 0; k < 22; k++) { const u = (t * 0.08 + h(k, 1, 872)) % 1, x = x0 + Math.round((h(k, 2, 872) * W + u * 14) % W), y = y0 + Math.round(u * H * 0.9); pset(x, y, k % 3 ? hex('#8a9aa8') : hex('#c8d4dc')); }
  // la información: la profundidad, el reloj y el punto rojo
  const cl = hex('#e8f0f4');
  i_cifras(R, '600', x0 + 3, y0 + 3, cl); pset(x0 + 16, y0 + 7, cl);
  { const s = Math.floor(t + 12), txt = '00:' + String(s % 60).padStart(2, '0'); i_cifras(R, txt, x0 + 3, y1 - 7, cl); }
  if (Math.floor(t * 1.5) % 2) disco(x1 - 5, y0 + 5, 1.6, hex('#ff3a3a'));
  for (const [ax, ay, dx, dy] of [[x0 + 1, y0 + 1, 1, 1], [x1 - 1, y0 + 1, -1, 1], [x0 + 1, y1 - 1, 1, -1], [x1 - 1, y1 - 1, -1, -1]]) { linea(ax, ay, ax + 4 * dx, ay, cl); linea(ax, ay, ax, ay + 3 * dy, cl); }
  linea(x0 + W / 2 - 3, y0 + H / 2, x0 + W / 2 + 3, y0 + H / 2, hex('#6a8a9a')); linea(x0 + W / 2, y0 + H / 2 - 2, x0 + W / 2, y0 + H / 2 + 2, hex('#6a8a9a'));
  for (let y = y0; y <= y1; y += 2) for (let x = x0; x <= x1; x++) { const i = y * 320 + x; B[i] = i_mez(B[i], C.k, 0.1); }
  for (let i = 0; i < 26; i++) { const x = x0 + 50 + i, y = y0 + 2 + Math.round(i * 0.6); if (y < y1) { const j = y * 320 + x; B[j] = i_mez(B[j], C.blanco, 0.08); } }
  R.recorte(null);
}

// LA MESA DE ACERO del laboratorio (vista general; va por delante de la conservadora, que asoma por detrás): las patas
// con sus tacos, la balda con una caja azul y una de cartón, el tablero cepillado con su canto y el cajón; encima, el
// microscopio con su luz, la bandeja con la taza, los fragmentos, las tres monedas, la cuerda y sus etiquetitas, y LA
// LUPA DE BRAZO con su muelle y su luz que cae sobre la moneda de oro
function i_mesaLab(R, t, o) {
  const { rect, pset, linea, poligono, disco } = R, A = hex('#c4ccd2'), AL = hex('#eef2f4'), AS = hex('#9aa4ac'), AD = hex('#6a747c'), K = C.k;
  i_sombra(R, 222, 157, 50, 2.5, 0.28);
  for (const x of [184, 258]) rect(x, 147, x + 1, 153, AS);
  rect(180, 152, 264, 153, AS); rect(180, 152, 264, 152, AL);
  rect(196, 148, 214, 151, hex('#2a5ab8')); rect(196, 148, 214, 148, hex('#5a8ae0')); rect(232, 147, 250, 151, hex('#c8a870')); rect(232, 147, 250, 147, hex('#e0c490')); rect(238, 149, 244, 149, C.blanco);
  for (const x of [177, 265]) { rect(x, 145, x + 2, 155, AD); rect(x, 145, x, 155, AS); rect(x - 1, 156, x + 3, 156, K); }
  poligono([[181, 138], [263, 138], [268, 144], [176, 144]], A);
  for (let k = 0; k < 40; k++) { const y = 139 + Math.floor(h(k, 1, 880) * 5), x = 182 + Math.floor(h(k, 2, 880) * 78), w = 4 + Math.floor(h(k, 3, 880) * 12); rect(x, y, x + w, y, k % 3 ? hex('#d0d8dc') : hex('#b8c0c6')); }
  rect(181, 138, 263, 138, AL); rect(176, 144, 268, 144, AL); rect(176, 145, 268, 147, AS); rect(176, 147, 268, 147, AD); rect(210, 145, 234, 147, A); rect(218, 146, 226, 146, AD);
  // el microscopio
  rect(181, 138, 193, 140, K); rect(182, 138, 192, 139, hex('#e8ecf0')); rect(190, 124, 192, 138, K); rect(190, 125, 191, 137, hex('#f2f4f6'));
  rect(182, 125, 191, 130, K); rect(183, 126, 190, 129, hex('#f2f4f6')); rect(184, 121, 186, 125, K); rect(185, 122, 185, 124, hex('#6a6e76')); rect(184, 131, 186, 134, K); rect(181, 134, 189, 135, K);
  pset(185, 136, Math.sin(t * 1.7) > -0.2 ? hex('#fff4c0') : hex('#f0e0a0'));
  // la bandeja con lo que subió del pecio
  poligono([[190, 139], [248, 139], [251, 143], [187, 143]], hex('#f4f4f0')); linea(190, 139, 248, 139, hex('#c8ccc8')); linea(187, 143, 251, 143, hex('#b8bcb8'));
  c_taza(R, 199, 142, t, { escala: 1, sombra: false });
  c_taza(R, 211, 142, t, { estado: 'fragmentos', escala: 0.55 });
  c_moneda(R, 222, 141, t, { tipo: 'oro', escala: 0.6, inclina: 0.5, brillo: ((t * 0.4) % 1.6) - 0.3 });
  c_moneda(R, 229, 142, t, { tipo: 'negra', escala: 0.6, inclina: 0.5 });
  c_moneda(R, 236, 141, t, { tipo: 'oro', escala: 0.6, inclina: 0.5, semilla: 7 });
  for (let i = 0; i < 9; i++) pset(240 + i, 141 + Math.round(Math.sin(i * 0.8)), i % 2 ? hex('#8a6a3a') : hex('#a8844a'));
  for (const x of [194, 207, 218, 233, 245]) { pset(x, 143, C.blanco); pset(x + 1, 143, C.blanco); }
  // la lupa de brazo: el taco, la columna, los dos brazos con su muelle, la cabeza redonda y su luz sobre la bandeja
  { const LU = hex('#e8eaec'), LS = hex('#9aa0a8'); rect(256, 136, 261, 139, K); rect(257, 136, 260, 138, LS); rect(258, 118, 259, 136, LS); rect(258, 118, 258, 136, LU);
    linea(258, 118, 249, 104, LS); linea(259, 118, 250, 104, LU); for (let i = 0; i < 5; i++) pset(253 - Math.round(i * 0.6), 110 - i, hex('#c8a040'));
    linea(249, 104, 234, 123, LS); linea(250, 105, 235, 124, LU); disco(249.5, 104.5, 1.6, K);
    i_aclara(R, 230, 140, 12, 0.45, hex('#fffbe0'), 4);
    for (let y = 129; y < 139; y++) for (let x = 224 - (y - 129) * 0.4; x < 236 + (y - 129) * 0.4; x++) if ((Math.round(x) + y) % 2 === 0) { const c = R.pget(Math.round(x), y); pset(Math.round(x), y, i_mez(c, hex('#fffbe0'), 0.25)); }
    for (let j = -3; j <= 3; j++) for (let i = -7; i <= 7; i++) { const e = (i / 7) ** 2 + (j / 3) ** 2; if (e > 1) continue; pset(230 + i, 126 + j, e > 0.55 ? (j < 0 ? LU : LS) : e > 0.3 ? (Math.floor(t * 3 + i) % 4 ? hex('#fffbe0') : hex('#fff2b8')) : hex('#bfe0ec')); }
    pset(227, 125, C.blanco); }
}

// LA BANDEJA DE CERCA: la mesa de acero cepillado a vista de pájaro con todo lo de encima (fijo); por fotograma, los
// reflejos del agua del tanque que pasan por el metal, las monedas (con su brillo) y la lupa con su aro de luces
const I_LC = { bandeja: [40, 64, 280, 162], taza: [92, 128], fragmentos: [142, 142], monedas: [[176, 96], [214, 110], [250, 92]], cuerda: [228, 146], lupa: [176, 96], mano: [300, 124],
  etiquetas: [[112, 118, '1'], [118, 150, '2'], [170, 118, '3'], [227, 122, '4'], [262, 104, '5'], [268, 150, '6']] };

function i_labCerca(R, t, o, L, luz) {
  const F = i_fijo(R, 'hoyLC|' + luz, () => i_lcFijo(R, L));
  R.copiar(F.b);
  const B = R.buf;
  // los reflejos del agua sobre el acero (fuera de la bandeja)
  for (let y = 19; y < 170; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x; if (!F.acero[i]) continue;
    const v = Math.sin(x * 0.11 + Math.sin(y * 0.13 + t * 1.1) * 2 + t * 0.6) + Math.sin(y * 0.17 - x * 0.05 + Math.sin(x * 0.09 - t) * 1.7 - t * 0.9);
    if (v > 1.55) B[i] = i_mez(B[i], hex('#e8fbff'), 0.3); else if (v > 1.25 && (x + y) % 2) B[i] = i_mez(B[i], hex('#cfeef4'), 0.18); }
  // las tres monedas: la de oro de Lima (3), la de plata negra (4) y otra de oro (5)
  const mon = i_monedasLC(t);
  for (const [x, y, mo] of mon) c_moneda(R, x, y, t, mo);
  // el polvo que flota en la luz de la lupa
  { const [lx, ly] = o.lupa ?? I_LC.lupa; for (let k = 0; k < 10; k++) { const u = (t * 0.06 + h(k, 1, 895)) % 1, x = lx - 24 + ((h(k, 2, 895) * 48 + Math.sin(t * 0.7 + k) * 4) | 0), y = ly + 24 - u * 48; if ((t * 1.5 + k) % 3 < 2.2 && Math.hypot(x - lx, y - ly) > 23) R.pset(Math.round(x), Math.round(y), hex('#fffbe8')); } }
  if (!o.lupaDelante) i_lupaBrazo(R, t, ...(o.lupa ?? I_LC.lupa), mon);
  return { suelo: 180, libre: [0, 0], bandeja: I_LC.bandeja, taza: I_LC.taza, fragmentos: I_LC.fragmentos, monedas: I_LC.monedas, cuerda: I_LC.cuerda, lupa: o.lupa ?? I_LC.lupa, etiquetas: I_LC.etiquetas, mano: I_LC.mano };
}

// las tres monedas de la bandeja con sus opciones (la de oro de Lima, la de plata negra y otra de oro, de la otra cara)
const i_monedasLC = (t) => { const [m1, m2, m3] = I_LC.monedas; return [[m1[0], m1[1], { tipo: 'oro', escala: 2.5, inclina: 0.82, sombra: true, brillo: ((t * 0.35) % 1.5) - 0.2 }],
  [m2[0], m2[1], { tipo: 'negra', escala: 2.4, inclina: 0.82, sombra: true, semilla: 5 }], [m3[0], m3[1], { tipo: 'oro', escala: 2.2, inclina: 0.82, sombra: true, semilla: 9, cara: 1, brillo: ((t * 0.35 + 0.7) % 1.5) - 0.2 }]]; };

// lo fijo de la bandeja de cerca
function i_lcFijo(R, L) {
  const B = R.buf, { rect, pset, linea, poligono, disco } = R, K = C.k;
  // la pared de azulejo tranquila arriba y el canto de atrás de la mesa
  i_azulejos(R, 0, 0, 319, 14, 12, 8, hex('#e6ecef'), hex('#dde4e8'), hex('#ccd5da'), hex('#f2f6f8'), 3);
  rect(0, 15, 319, 18, hex('#9aa4ac')); rect(0, 15, 319, 15, hex('#dfe6ea')); rect(0, 18, 319, 18, hex('#6a747c'));
  // el acero cepillado: vetas largas claras y oscuras, más claro arriba, y los reflejos de los paneles de luz
  for (let y = 19; y < 170; y++) { const f = (y - 19) / 151; for (let x = 0; x < 320; x++) pset(x, y, f + (R.b4(x, y) - 0.5) * 0.18 < 0.35 ? hex('#c8d0d6') : f < 0.72 ? hex('#bcc4ca') : hex('#b0b8be')); }
  for (let k = 0; k < 260; k++) { const y = 19 + Math.floor(h(k, 1, 890) * 151), x = Math.floor(h(k, 2, 890) * 320), w = 8 + Math.floor(h(k, 3, 890) * 40); rect(x, y, Math.min(319, x + w), y, k % 3 ? hex('#d2dadf') : hex('#a8b0b6')); }
  for (const [x0, w] of [[30, 26], [210, 34]]) for (let y = 19; y < 170; y++) for (let i = 0; i < w; i++) { const x = x0 + i + Math.round((y - 19) * 0.5); if (x < 320 && (x + y) % 2 === 0) { const j = y * 320 + x; B[j] = i_mez(B[j], hex('#eef4f8'), 0.22 * Math.sin(i / w * Math.PI)); } }
  rect(0, 170, 319, 170, hex('#f2f6f8')); rect(0, 171, 319, 174, hex('#9aa4ac')); rect(0, 174, 319, 174, hex('#6a747c')); rect(0, 175, 319, 179, hex('#4a5258'));
  for (let x = 0; x < 320; x += 3) pset(x, 177, hex('#3a4248'));
  const aceroRef = B.slice();
  // la bandeja esmaltada: su sombra, el borde con las esquinas redondeadas, la pared de dentro, el fondo de papel secante
  const [bx0, by0, bx1, by1] = I_LC.bandeja;
  for (let y = by0 + 3; y <= by1 + 4; y++) for (let x = bx0 + 4; x <= bx1 + 5; x++) { const c = R.pget(x, y); pset(x, y, i_mez(c, K, 0.25)); }
  const dentro = (x, y, m) => { const r = 6, xa = Math.max(bx0 + m + r, Math.min(bx1 - m - r, x)), ya = Math.max(by0 + m + r, Math.min(by1 - m - r, y)); return Math.hypot(x - xa, y - ya) <= r; };
  for (let y = by0; y <= by1; y++) for (let x = bx0; x <= bx1; x++) { if (!dentro(x, y, 0)) continue; let c;
    if (!dentro(x, y, 4)) c = y < by0 + 2 || x < bx0 + 2 ? hex('#ffffff') : y > by1 - 2 ? hex('#c8ccc8') : hex('#eef0ee');
    else if (y < by0 + 9) c = hex('#d6dcdc');
    else { const gx = (x - bx0) % 8 === 0, gy = (y - by0) % 8 === 0, gm = (x - bx0) % 40 === 0 || (y - by0) % 40 === 0; c = gm && (gx || gy) ? hex('#c4d4e2') : gx || gy ? hex('#dde6ee') : h(x >> 1, y >> 1, 891) < 0.1 ? hex('#eaece6') : hex('#f4f5f0'); }
    pset(x, y, c); }
  for (let x = bx0 + 6; x < bx1 - 5; x++) { pset(x, by0 + 9, hex('#e2e6e4')); pset(x, by1 + 1, hex('#a8aca8')); }
  for (let y = by0 + 10; y < by1 - 4; y++) pset(bx0 + 5, y, hex('#e0e4e2'));
  // la taza (1), los fragmentos (2) y la cuerda mojada (6)
  c_taza(R, I_LC.taza[0], I_LC.taza[1], 0, { escala: 3 });
  c_taza(R, I_LC.fragmentos[0], I_LC.fragmentos[1], 0, { estado: 'fragmentos', escala: 2.8 });
  i_cuerda(R, I_LC.cuerda[0], I_LC.cuerda[1]);
  // las etiquetas con su número (cartulina blanca con su hilo)
  for (const [x, y, n] of I_LC.etiquetas) { rect(x + 1, y + 1, x + 11, y + 9, hex('#c8ccc6')); rect(x, y, x + 10, y + 8, C.blanco); rect(x, y, x + 10, y, hex('#e8e8e2')); rect(x + 10, y, x + 10, y + 8, hex('#d8dcd6')); i_cifras(R, n, x + 4, y + 2, K); pset(x - 1, y + 2, hex('#8a8a7a')); pset(x - 2, y + 3, hex('#8a8a7a')); }
  // fuera de la bandeja: los guantes azules, la escala de medir, el pincel, las pinzas, las bolsitas y el cuaderno
  for (const [gx, gy, k] of [[16, 150, 0], [30, 160, 1]]) i_guante(R, gx, gy, k);
  for (let i = 0; i < 6; i++) { rect(46 + i * 8, 36, 53 + i * 8, 40, i % 2 ? C.blanco : K); } rect(46, 36, 93, 36, K); rect(46, 40, 93, 40, K); i_cifras(R, '0', 45, 42, K); i_cifras(R, '5', 91, 42, K);
  linea(8, 64, 30, 96, hex('#c8a060')); linea(9, 64, 31, 96, hex('#a8803a')); rect(28, 94, 33, 100, hex('#c8c8c0')); for (let i = 0; i < 6; i++) linea(31 + (i % 3) - 1, 100, 30 + i - 1, 106, hex('#3a2a1e'));
  linea(288, 60, 306, 92, hex('#d8dce0')); linea(290, 60, 308, 92, hex('#9aa0a8')); linea(289, 60, 307, 92, hex('#eef2f4')); rect(287, 58, 290, 61, hex('#8a9098'));
  for (const [x, y, n] of [[104, 26, '7'], [130, 30, '8']]) { rect(x, y, x + 18, y + 14, hex('#e8eef2')); rect(x, y, x + 18, y + 2, hex('#c83a3a')); rect(x + 2, y + 5, x + 16, y + 12, hex('#dde6ec')); i_cifras(R, n, x + 7, y + 6, hex('#4a5a6a')); for (let i = 0; i < 6; i++) pset(x + 3 + i * 2, y + 12, hex('#b8c8d4')); }
  { poligono([[284, 132], [320, 128], [320, 172], [290, 172]], hex('#f4efe0')); for (let y = 138; y < 172; y += 5) linea(286 + (y - 132) * 0.15, y, 319, y - 1, hex('#b8c8e0')); linea(296, 130, 300, 172, hex('#e8a0a0')); linea(284, 132, 290, 172, hex('#d8d2c0')); rect(270, 160, 296, 161, hex('#e8c040')); rect(296, 160, 298, 161, hex('#f0c0a0')); pset(269, 160, K); }
  // la máscara del acero que recibe los reflejos del agua
  const acero = new Uint8Array(57600); for (let i = 19 * 320; i < 170 * 320; i++) acero[i] = B[i] === aceroRef[i] ? 1 : 0;
  if (L.tinte) for (let i = 0; i < 57600; i++) B[i] = i_mez(B[i], L.tinte, 0.05);
  return { acero };
}

// un trozo de cuerda vieja de cáñamo, mojada, en curva sobre la bandeja (x, y: el centro): tres cordones trenzados en
// diagonal con luz arriba y sombra abajo, los cabos deshilachados y el cerco de agua debajo
function i_cuerda(R, x, y) {
  const n = 60, pts = []; for (let i = 0; i <= n; i++) { const u = i / n; pts.push([x - 36 + u * 72, y + Math.sin(u * Math.PI * 1.4 + 0.3) * 8 - u * 4]); }
  for (let i = 0; i <= n; i += 3) i_aclara(R, pts[i][0] + 1, pts[i][1] + 4, 5, 0.22, hex('#c0ccc8'));
  for (let i = 0; i <= n; i++) i_sombra(R, pts[i][0] + 2, pts[i][1] + 4, 1.5, 1.5, 0.1);
  const T = ['#4a361e', '#6a4e2a', '#86663a', '#a8844a', '#c4a060'].map(hex);
  pts.forEach(([px, py], i) => { for (let j = -3; j <= 3; j++) { const fase = ((i * 0.9 + j * 1.3) % 4.2 + 4.2) % 4.2, cord = fase < 3.6 ? 1 : 0;
    let l = 2 + (j < 0 ? 1 : j > 1 ? -1 : 0) + (cord ? (fase < 1 ? 1 : fase > 2.8 ? -1 : 0) : -2); if (Math.abs(j) === 3) l -= 1;
    R.pset(Math.round(px), Math.round(py + j), T[Math.max(0, Math.min(4, l))]); } });
  for (const [px, py, d] of [[pts[0][0], pts[0][1], -1], [pts[n][0], pts[n][1], 1]]) for (let k = 0; k < 7; k++) { const L = 3 + (k * 5) % 4; R.linea(px, py - 3 + k, px + d * L, py - 4 + k * 1.4, k % 2 ? T[3] : T[2]); }
  for (let k = 0; k < 4; k++) { const [px, py] = pts[8 + k * 13]; R.pset(Math.round(px), Math.round(py - 2), hex('#e8f4f4')); }
}

// un guante de nitrilo azul tirado en la mesa (x, y: la palma; k: cuál de los dos, otro giro): la palma, cuatro dedos y
// el pulgar con su luz y su sombra, el puño enrollado
function i_guante(R, x, y, k) {
  const G = hex('#4a7ad8'), GL = hex('#86acf4'), GS = hex('#2e58b0'), GD = hex('#1e3e88'), d = k ? -1 : 1;
  i_sombra(R, x + 2, y + 3, 9, 5, 0.25);
  for (let j = -5; j <= 5; j++) for (let i = -7; i <= 7; i++) { const e = (i / 7) ** 2 + (j / 5) ** 2; if (e > 1) continue; R.pset(x + i, y + j, e > 0.75 ? (j < 0 ? GL : GS) : j < -1 ? GL : G); }
  for (let f = 0; f < 4; f++) { const bx = x + (-4 + f * 3) * d, by = y - 4, L = 7 + (f === 1 || f === 2 ? 2 : 0), ang = (-0.35 + f * 0.22) * d;
    for (let i = 0; i < L; i++) { const px = Math.round(bx + Math.sin(ang) * i), py = Math.round(by - Math.cos(ang) * i); R.pset(px, py, G); R.pset(px + 1, py, GS); R.pset(px - 1, py, GL); } }
  for (let i = 0; i < 6; i++) { R.pset(x + (7 + i) * d, y - 1 - Math.round(i * 0.5), G); R.pset(x + (7 + i) * d, y - Math.round(i * 0.5), GS); }
  for (let i = -6; i <= 6; i++) { R.pset(x + i, y + 5, GD); R.pset(x + i, y + 6, i % 2 ? G : GL); R.pset(x + i, y + 7, GS); }
}

// LA LUPA DE BRAZO de cerca (cx, cy: el centro de la lente): su sombra y su charco de luz en la bandeja, la lente que
// AUMENTA 1,7 veces lo de debajo (el fondo, ampliado; y las monedas que caen debajo, repintadas a su escala, nítidas: la
// cruz y los cuarteles se leen), con su brillo en media luna; el aro blanco con las luces que se encienden en corro, y el
// brazo articulado con su muelle que sube y sale por arriba (lejos de la esquina de Atom). monedas: [[x, y, o]…] (las
// que la escena ha pintado en la bandeja, con sus opciones de c_moneda)
function i_lupaBrazo(R, t, cx, cy, monedas = []) {
  const { pset, linea, disco } = R, B = R.buf, r = 17, mag = 1.7, Q = r + 34;
  i_sombra(R, cx + 13, cy + 12, r + 4, (r + 4) * 0.8, 0.22);
  i_aclara(R, cx, cy, r + 9, 0.3, hex('#fffbe6'));
  const x0 = Math.max(0, cx - Q), x1 = Math.min(319, cx + Q), y0 = Math.max(0, cy - Q), y1 = Math.min(179, cy + Q), guarda = () => { const g = []; for (let y = y0; y <= y1; y++) g.push(B.slice(y * 320 + x0, y * 320 + x1 + 1)); return g; };
  const antes = guarda();
  const px0 = (x, y) => antes[Math.max(0, Math.min(y1 - y0, y - y0))][Math.max(0, Math.min(x1 - x0, x - x0))];
  for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j <= r * r) pset(cx + i, cy + j, px0(Math.round(cx + i / mag), Math.round(cy + j / mag)));
  const fondo = guarda();
  for (const [mx, my, mo] of monedas) { if (Math.hypot(mx - cx, my - cy) > r + 4 * (mo.escala ?? 1) + 2) continue; c_moneda(R, cx + (mx - cx) * mag, cy + (my - cy) * mag, t, { ...mo, escala: (mo.escala ?? 1) * mag, sombra: false, chispa: false }); }
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const d = Math.hypot(x - cx, y - cy), i = y * 320 + x; if (d > r) B[i] = fondo[y - y0][x - x0]; else B[i] = i_mez(B[i], hex('#dff2ff'), 0.06 + (d / r) ** 3 * 0.25); }
  for (let a = -2.6; a < -1.2; a += 0.04) { pset(Math.round(cx + Math.cos(a) * (r - 3)), Math.round(cy + Math.sin(a) * (r - 3)), hex('#ffffff')); pset(Math.round(cx + Math.cos(a) * (r - 4)), Math.round(cy + Math.sin(a) * (r - 4)), hex('#eaf6ff')); }
  // el aro con las luces
  for (let j = -(r + 5); j <= r + 5; j++) for (let i = -(r + 5); i <= r + 5; i++) { const d = Math.hypot(i, j); if (d <= r || d > r + 5) continue; const lit = (i + j) < 0;
    pset(cx + i, cy + j, d > r + 4 ? C.k : d > r + 3 ? (lit ? hex('#ffffff') : hex('#b8bec4')) : d < r + 1 ? hex('#3a3e46') : lit ? hex('#e8ecf0') : hex('#c8ced4')); }
  for (let k = 0; k < 20; k++) { const a = k / 20 * Math.PI * 2, x = Math.round(cx + Math.cos(a) * (r + 2)), y = Math.round(cy + Math.sin(a) * (r + 2)), on = (Math.floor(t * 5) + k) % 20 !== 0; pset(x, y, on ? hex('#fffbe0') : hex('#f0d890')); }
  // el brazo con el muelle
  const ax = cx + r + 3, ay = cy - r + 2, bx = cx + 36, by = cy - 48, ex = cx + 52;
  for (const [xa, ya, xb, yb] of [[ax, ay, bx, by], [bx, by, ex, -2]]) { linea(xa, ya, xb, yb, C.k); linea(xa + 1, ya, xb + 1, yb, hex('#e8eaec')); linea(xa + 2, ya, xb + 2, yb, hex('#9aa0a8')); linea(xa + 3, ya, xb + 3, yb, C.k); }
  for (let i = 0; i < 9; i++) { const u = 0.25 + i * 0.05, x = Math.round(ax + (bx - ax) * u) + 5, y = Math.round(ay + (by - ay) * u); pset(x, y, hex('#c8a040')); pset(x + 1, y, hex('#8a6a24')); }
  disco(bx + 1.5, by, 3, C.k); disco(bx + 1.5, by, 2, hex('#9aa0a8')); pset(bx + 1, by - 1, C.blanco);
  disco(ax, ay, 2.5, C.k); disco(ax, ay, 1.5, hex('#c8ced4'));
}

// los metales: los seis tonos de la luz (de la sombra al brillo) y sus manías
const I_METAL = {
  oro: { c: ['#6a4610', '#9a7020', '#c8962a', '#e0b440', '#f4d474', '#fff2b8'].map(hex), brilla: true, chispa: true },
  plata: { c: ['#4a4e58', '#7a7e88', '#a6aab4', '#c8ccd4', '#e6eaf0', '#ffffff'].map(hex), brilla: true },
  negra: { c: ['#0e0e12', '#18181e', '#24242a', '#303038', '#40404a', '#5a5a64'].map(hex), manchas: [hex('#2e3e34'), hex('#4a3e30'), hex('#5a5e58')] },
};

// si (u, v) cae dentro del cospel recortado de la macuquina
const i_dentroMoneda = (u, v, sem) => { const th = Math.atan2(v, u), e = 0.93 + 0.045 * Math.sin(3 * th + sem) + 0.03 * Math.sin(5 * th + sem * 2.3) + 0.02 * Math.sin(8 * th + sem); return Math.hypot(u, v) <= e; };

// el color de un píxel de la moneda en (u, v) (−1…1): el canto, el relieve con su luz y su sombra, el destello y las manchas
function i_monedaPix(u, v, P, cara, r, an, sem, br, py, px) {
  const th = Math.atan2(v, u), e = 0.93 + 0.045 * Math.sin(3 * th + sem) + 0.03 * Math.sin(5 * th + sem * 2.3) + 0.02 * Math.sin(8 * th + sem), d = Math.hypot(u, v) / e;
  if (d > 1) return null;
  let lum;
  if (an < 0.3) { lum = 0.5 - u * 0.3 + (Math.floor((v + 1) * r * 1.4) % 2 ? 0.12 : -0.08); if (Math.abs(u) > 0.7) lum -= 0.2; }
  else {
    const k = 1.3 / r, R0 = i_rel(u, v, cara), RL = i_rel(u - k, v - k, cara), RS = i_rel(u + k, v + k, cara);
    lum = 0.44 - (u + v) * 0.16 + (1 - d) * 0.06;
    if (d > 0.88) lum = 0.5 - (u + v) * 0.36 + (d > 0.96 ? -0.14 : 0);
    else if (R0) lum += !RL ? 0.48 : !RS ? -0.16 : 0.24;
    else if (RL) lum -= 0.2;
    if (P.brilla) { const g = Math.hypot(u + 0.38, v + 0.42); if (g < 0.24) lum += 0.22 * (1 - g / 0.24); }
  }
  if (br >= 0) { const q = (u + v) * 0.7071 - (-1.6 + br * 3.2); if (Math.abs(q) < 0.17) lum += 0.55 * (1 - Math.abs(q) / 0.17); }
  if (P.manchas) { const n = h(Math.floor((u + 2) * r * 0.45), Math.floor((v + 2) * r * 0.45), sem + 90); if (n < 0.22) return P.manchas[n < 0.08 ? 0 : n < 0.15 ? 1 : 2]; }
  return P.c[Math.max(0, Math.min(5, Math.floor(lum * 6)))];
}

// el relieve de las dos caras (1 lo que sobresale): la gráfila de puntos, la leyenda de rayitas (no son letras), la cruz
// potenzada con castillos y leones (cara 0) o el escudo partido y cortado con su corona de tres puntas (cara 1)
function i_rel(u, v, cara) {
  const d = Math.hypot(u, v);
  if (d > 0.86) return 0;
  if (d > 0.77) return Math.cos(Math.atan2(v, u) * 22) > 0.35 ? 1 : 0;
  if (d > 0.6 && d < 0.72) { const a = (Math.atan2(v, u) + Math.PI) / (2 * Math.PI) * 24, k = Math.floor(a), f = a - k; return h(k, 1, 880) < 0.78 && f > 0.25 && f < (h(k, 2, 880) < 0.5 ? 0.5 : 0.72) ? 1 : 0; }
  const au = Math.abs(u), av = Math.abs(v);
  if (cara === 0) {
    if ((au < 0.09 && av < 0.5) || (av < 0.09 && au < 0.5)) return 1;
    if ((av > 0.4 && av < 0.5 && au < 0.19) || (au > 0.4 && au < 0.5 && av < 0.19)) return 1;
    const lu = u - Math.sign(u) * 0.29, lv = v - Math.sign(v) * 0.29;
    if ((u < 0) === (v < 0)) { if (Math.abs(lu) < 0.1 && lv > -0.05 && lv < 0.12) return 1; if (lv >= -0.11 && lv <= -0.05 && (Math.abs(lu) > 0.055 || Math.abs(lu) < 0.02) && Math.abs(lu) < 0.1) return 1; return 0; }
    if (((lu + 0.01) / 0.12) ** 2 + ((lv - 0.03) / 0.07) ** 2 < 1) return 1; if (((lu - 0.07) / 0.05) ** 2 + ((lv + 0.05) / 0.05) ** 2 < 1) return 1; return 0;
  }
  if (v > -0.26 && v < 0.48 && au < 0.32 * (v > 0.24 ? Math.sqrt(Math.max(0, 1 - ((v - 0.24) / 0.24) ** 2)) : 1)) { if (au < 0.03 || Math.abs(v - 0.1) < 0.03) return 0; if (Math.hypot(au - 0.16, v + 0.08) < 0.05 || Math.hypot(au - 0.16, v - 0.28) < 0.05) return 0; return 1; }
  if (v > -0.5 && v < -0.3 && au < 0.27) { if (v < -0.41 && Math.abs(au - 0.14) > 0.05 && au > 0.05) return 0; return 1; }
  return 0;
}

// EL TERRÓN: un rollo de monedas de plata NEGRAS soldadas entre sí por la concreción, caído de lado (seis monedas en
// escorzo, una detrás de otra, con su canto), sobre una costra gris parda de borde irregular con granos, conchitas y poros
// que las une por abajo y les cubre algún trozo; una séptima moneda suelta pegada de plano al lado
function i_terron(R, x, y, t, s, o) {
  const rr = 10 * s, ry = rr * 0.55, sem = o.semilla ?? 2, T = ['#5a5246', '#746a5a', '#8e8470', '#a89e88', '#c6bca4'].map(hex);
  const dentro = (u, v) => { const th = Math.atan2(v, u); return Math.hypot(u, v) <= 0.84 + 0.1 * Math.sin(3 * th + sem) + 0.06 * Math.sin(7 * th + 2 * sem) + 0.04 * Math.sin(11 * th); };
  const costra = (cx, cy, ax, ay) => { for (let py = Math.floor(cy - ay - 1); py <= Math.ceil(cy + ay + 1); py++) for (let px = Math.floor(cx - ax - 1); px <= Math.ceil(cx + ax + 1); px++) {
    const u = (px + 0.5 - cx) / ax, v = (py + 0.5 - cy) / ay; if (!dentro(u, v)) continue; const n = h(px, py, 900 + sem);
    let lum = 0.55 - (u + v) * 0.28 + (h(px >> 1, py >> 1, 901 + sem) - 0.5) * 0.3; if (!dentro(u - 0.14, v - 0.14)) lum += 0.25; if (!dentro(u + 0.12, v + 0.14)) lum -= 0.25;
    R.pset(px, py, n < 0.04 ? hex('#ece6d6') : n < 0.08 ? hex('#3a342c') : n < 0.11 ? hex('#8a6a4a') : T[Math.max(0, Math.min(4, Math.floor(lum * 5)))]); } };
  if (o.sombra !== false) i_sombra(R, x + rr * 0.1, y + ry * 1.1, rr * 1.05, ry * 0.45, 0.35);
  costra(x, y + ry * 0.45, rr, ry * 0.85);
  // el rollo: seis monedas de canto en escorzo, de atrás (arriba a la izquierda) adelante
  const mr = 4 * s * 0.95;
  for (let k = 0; k < 6; k++) { const mx = x - rr * 0.6 + k * mr * 0.52, my = y - ry * 0.35 + k * mr * 0.12;
    c_moneda(R, mx, my, t, { tipo: 'negra', escala: s * 0.95, ancho: 0.42, inclina: 1, semilla: k + 3, sombra: false });
    for (let a = -2.7; a < -0.8; a += 0.12) R.pset(Math.round(mx + Math.cos(a) * mr * 0.42 * 0.92), Math.round(my + Math.sin(a) * mr * 0.94), hex('#8a8a96'));
    for (let a = 0.2; a < 1.6; a += 0.12) R.pset(Math.round(mx + Math.cos(a) * mr * 0.42 * 0.95), Math.round(my + Math.sin(a) * mr * 0.96), hex('#060608')); }
  // la moneda suelta, pegada de plano
  { const mx = x + rr * 0.55, my = y + ry * 0.45; c_moneda(R, mx, my, t, { tipo: 'negra', escala: s * 0.95, inclina: 0.5, semilla: 8, sombra: false }); for (let a = -2.8; a < -0.5; a += 0.12) R.pset(Math.round(mx + Math.cos(a) * mr * 0.92), Math.round(my + Math.sin(a) * mr * 0.46), hex('#74747e')); }
  // la costra que las une y les tapa trozos
  for (let k = 0; k < 5; k++) { const u = (h(k, 1, 902 + sem) - 0.5) * 1.4, v = 0.1 + h(k, 2, 902 + sem) * 0.7, r = (0.9 + h(k, 3, 902 + sem) * 1.3) * s; R.disco(x + u * rr, y + v * ry, r, T[2 + (k % 2)]); R.pset(Math.round(x + u * rr - r * 0.4), Math.round(y + v * ry - r * 0.4), T[4]); }
  for (let k = 0; k < 3; k++) { const cx = Math.round(x + (h(k, 4, 903) - 0.5) * rr * 1.4), cy = Math.round(y + ry * (0.3 + h(k, 5, 903) * 0.6)); R.pset(cx, cy, hex('#ece4d2')); if (s >= 2) { R.pset(cx + 1, cy, hex('#c8bca8')); R.pset(cx, cy + 1, hex('#c8bca8')); } }
  return { r: rr, rx: rr, ry };
}

// el color de un punto de la taza: phi (−π/2 a la izquierda … π/2), f (0 el pie … 1 la boca): la luz de la porcelana,
// el pie de bizcocho, los filetes, las peonías con contorno y aguada, las ramas y hojas; el sedimento del pecio; el trasluz
function i_porcelana(phi, f, s, gir, tr, pecio, px, py, pie) {
  let lum = 0.62 + 0.38 * Math.cos(phi + 0.75) - (phi > 1.15 ? 0.18 : 0);
  if (pie) return lum > 0.7 ? hex('#e6dcc8') : hex('#b8ae98');
  const A = (gir + phi) * 2.4, B2 = f * 3.2;
  let azul = 0;
  if ((f > 0.83 && f < 0.88) || (f > 0.91 && f < 0.94) || (f > 0.13 && f < 0.19)) azul = 2;
  else if (f > 0.22 && f < 0.8) {
    const k = Math.floor(A / 1.9), ca = k * 1.9 + 0.95, cb = (0.52 + 0.14 * (k % 2 ? 1 : -1)) * 3.2, dx = A - ca, dy = B2 - cb, dd = Math.hypot(dx, dy * 1.1);
    if (dd < 0.46) { const an = Math.atan2(dy, dx), pet = Math.cos(an * 5) * 0.06; azul = dd < 0.1 ? 2 : dd > 0.4 + pet ? 2 : dd > 0.36 + pet ? 0 : Math.cos(an * 5) > 0.3 ? 1 : 2; if (dd > 0.43 + pet) azul = 0; }
    else { const rama = 1.6 + 0.42 * Math.sin(A * 1.7 + 0.5); if (Math.abs(B2 - rama) < 0.07 * Math.max(1, 3 / s)) azul = 2; else if (Math.sin(A * 4.3) > 0.8 && Math.abs(B2 - rama - 0.16) < 0.12) azul = 1; else if (Math.sin(A * 3.1 + 1) > 0.88 && Math.abs(B2 - rama + 0.15) < 0.1) azul = 1; }
  }
  let c;
  if (azul) { const b = azul === 2 ? hex('#1e3c9a') : hex('#5a7ad0'); c = lum > 0.85 ? i_mez(b, C.blanco, 0.12) : lum < 0.5 ? i_mez(b, C.k, 0.3) : b; if (tr > 0) c = i_mez(c, hex('#a8c0f4'), tr * 0.55); }
  else { c = lum > 0.96 ? hex('#ffffff') : lum > 0.8 ? hex('#f4f6fa') : lum > 0.62 ? hex('#e2e8f2') : lum > 0.45 ? hex('#c6d2e2') : hex('#a0b0c6'); if (!pecio && phi > -0.82 && phi < -0.6 && f > 0.25 && f < 0.85) c = hex('#ffffff');
    if (tr > 0) c = i_mez(c, hex('#fff2c8'), tr * (0.4 + Math.max(0, f - 0.55) * 1.3)); }
  if (pecio) { const n = h(px, py, 910); if (phi > 0.05 && f < 0.7 && n < 0.35 + phi * 0.25) c = i_mez(c, n < 0.12 ? hex('#5a6470') : hex('#7a8490'), 0.65); else if (n > 0.985) c = hex('#e8e2d4'); }
  return c;
}

// LOS FRAGMENTOS de porcelana: cuatro trozos planos e irregulares, cada uno con su sombra, su canto de bizcocho y el dibujo
// azul (ramas, una flor, el doble filete del borde en el trozo de la boca) y su brillo de vidriado
function i_fragmentos(R, x, y, s, o) {
  const piezas = [[-9, -1, 0, 4.2], [2, 2, 1, 3.6], [11, -2, 2, 3.2], [3, -7, 3, 2.8]], pecio = o.estado === 'pecio', out = [];
  for (const [dx, dy, k, rr] of piezas) {
    const cx = x + dx * s, cy = y + dy * s * 0.8, n = 6, pts = [];
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + h(k, i, 920) * 0.6, r = rr * s * (0.7 + h(k, i, 921) * 0.5); pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.7]); }
    if (k === 0) { pts[4] = [cx - rr * s * 0.9, cy - rr * s * 0.75]; pts[5] = [cx + rr * s * 0.9, cy - rr * s * 0.8]; }
    if (o.sombra !== false) R.poligono(pts.map(([a, b]) => [a + s * 0.8, b + s * 1.2]), (px, py) => i_mez(R.pget(px, py), C.k, 0.3));
    R.poligono(pts.map(([a, b]) => [a, b + Math.max(1, s * 0.45)]), hex('#d8cfbc'));
    R.poligono(pts, (px, py) => { const u = (px - x) / s, v = (py - y) / s; let c = (u + v) % 7 === 0 ? hex('#ffffff') : hex('#f2f5fa');
      if (k === 0 && py < cy - rr * s * 0.75 + 1.2 * s && py > cy - rr * s * 0.75 + 0.4 * s) c = hex('#1e3c9a');
      const r1 = Math.abs(v - (Math.sin(u * 0.5 + k) * 2.4)) < 0.55, fl = Math.hypot(u - 3, v + 1) < 1.6;
      if (r1) c = hex('#1e3c9a'); else if (fl) c = Math.hypot(u - 3, v + 1) < 0.6 ? hex('#1e3c9a') : hex('#5a7ad0'); else if (Math.sin(u * 1.7 + v) > 0.9 && Math.abs(v - Math.sin(u * 0.5 + k) * 2.4 - 1) < 1) c = hex('#5a7ad0');
      if (pecio && h(px, py, 922) < 0.3) c = i_mez(c, hex('#7a8490'), 0.6); return c; });
    R.pset(Math.round(pts[3][0] + s), Math.round(pts[3][1] + s * 0.5), C.blanco);
    out.push([Math.round(cx), Math.round(cy)]);
  }
  return { asa: [x, y], borde: y, ancho: 14 * s, piezas: out };
}

// los colores de la sala de las partes y de la oficina de 1982
const J = pal({
  techo: '#2c2824', techoL: '#38332d', techoS: '#221f1b',
  pared: '#d0c6b0', paredL: '#e2d9c6', paredS: '#b3a78e', paredD: '#8c8068', paredT: '#c7bca5', moldura: '#efe7d4',
  cortina: '#35505f', cortinaL: '#4f6d7e', cortinaS: '#253c4c', cortinaD: '#182a36',
  piel: '#5c2a2e', pielL: '#7c4044', pielS: '#3c1a1e',
  fieltro: '#2e5a3a', fieltroL: '#3d7049', fieltroS: '#24482e', fieltroD: '#183420', fieltroB: '#4e8458',
  parquet: '#a47646', parquetL: '#ba8a54', parquetS: '#845c34',
  alfombra: '#6a2c32', alfombraL: '#86424a', alfombraS: '#4c1c22', alfombraO: '#c8a050',
  vidrio: '#cfe8f0', agua: '#8cc4dc', aguaL: '#c4e4f0',
  placa: '#e4ddca', placaS: '#cdc4ac', placaD: '#aaa28c', panel: '#7a5232', panelL: '#926444', panelS: '#5c3c24', panelD: '#3e2818',
  moqueta: '#9c5e2c', moquetaL: '#b4743a', moquetaS: '#7a4620', moquetaD: '#5a3218',
  beige: '#d8ccae', beigeL: '#ece2c8', beigeS: '#a8987a', archivo: '#8e8a76', archivoL: '#aca894', archivoS: '#66634f',
  manila: '#d9b878', manilaL: '#ead098', manilaS: '#b0904e', manilaD: '#8a6c34',
  lacre: '#b0242a', lacreL: '#de5048', lacreS: '#6e1418',
  porcion: '#e8a83a', porcionS: '#b87a1e', porcionL: '#f8d07a', resto: '#3a6aa8', restoS: '#284c80', restoL: '#5a8ac8',
  edif1: '#a6b4c6', edif2: '#8292aa', edif3: '#64748e', edif4: '#4e5c74', ventana: '#c4d4e4', ventanaL: '#f4e8b0',
  vade: '#2e4a3a', vadeL: '#3e5e4a', vadeS: '#1e3428', papel: '#f4f0e4', papelS: '#d8d2c0', lineaP: '#a8a294',
});

const J_ORDEN = ['colombia', 'espana', 'empresa', 'andino'];

// dónde va cada cosa (lo devuelve partes)
const J_MG = { suelo: 127, libre: [130, 190], mesa: [30, 290, 127], banderas: [[60, 126], [110, 126], [210, 126], [260, 126]],
  ventana: [127, 25, 193, 106], horizonte: 80, sol: [180, 42], lampara: [160, 30], puerta: [222, 38, 262, 112], mapa: [22, 30, 92, 76],
  objetos: { ancla: [99, 127], corona: [84, 122], veta: [239, 126], pico: [225, 127] }, delante: 172 };

function j_mesaGeneral(R, t, o) {
  const G = J_MG, buf = j_fijo(R, 'mesaG', () => j_mesaGeneralFija(R));
  // lo que pasa al otro lado del ventanal; por delante, el arco, los parteluces y el marco (del búfer)
  j_vistaMarViva(R, t, G.ventana, G.horizonte, 0, true);
  j_restaura(R, buf, 'mesaG', [120, 18, 200, 110], (x, y) => !j_cristalG(x, y));
  // motas de polvo que flotan en la luz del ventanal
  j_motas(R, t, 128, 192, 60, 112, 14, 1);
  // las cortinas (la parte de abajo, quieta, está en el búfer, detrás de los sillones)
  j_cortina(R, t, 104, 124, -1, 21, 83, 66, 1, 84); j_cortina(R, t, 196, 216, 1, 21, 83, 66, 1, 84);
  j_arana(R, t, 160, 11, 27, 1, 17, J.paredS);
  j_palmera(R, t, 13, 152);
  j_mesaGViva(R, t);
  j_banderas(R, t, o, G.banderas, o.escalaBanderas ?? 1.5, [1, 1, 1, 1]);
  if (o.objetos) j_objetos(R, t, G.objetos);
  return { encuadre: 'mesa', camara: 'general', ...G };
}

// el cristal del ventanal de medio punto (sin los parteluces): lo que no es cristal se repone del búfer
function j_cristalG(x, y) {
  if (x < 127 || x > 193 || y < 25 || y > 106) return false;
  const dx = x - 160, dy = y - 58;
  if (y < 58 && dx * dx + dy * dy > 33 * 33) return false;
  if (x === 160 || y === 58 || y === 59 || y === 82) return false;
  if (y < 58 && (Math.abs(dx + dy) < 0.8 || Math.abs(dx - dy) < 0.8)) return false;
  return true;
}

// lo fijo de la sala, cámara general (se pinta una vez)
function j_mesaGeneralFija(R) {
  const { rect, pset, linea, poligono, disco } = R, K = C.k;
  // el techo artesonado, oscuro y tranquilo (debajo va la barra del año)
  rect(0, 0, 319, 10, J.techo);
  for (let x = 4; x < 320; x += 52) { rect(x, 1, x + 46, 8, J.techoS); rect(x + 1, 2, x + 45, 7, J.techo); rect(x + 1, 8, x + 46, 8, J.techoL); for (let i = x + 4; i < x + 44; i += 7) pset(i, 4 + (i % 3), J.techoL); }
  // la cornisa con sus dentículos
  rect(0, 11, 319, 11, J.paredD); rect(0, 12, 319, 12, J.moldura); rect(0, 13, 319, 13, J.paredS);
  for (let x = 0; x < 320; x += 4) { rect(x, 14, x + 1, 15, J.paredL); rect(x + 2, 14, x + 2, 15, J.paredS); rect(x + 3, 14, x + 3, 15, J.paredD); }
  rect(0, 16, 319, 16, J.moldura); rect(0, 17, 319, 17, J.paredS);
  // la pared pintada a brocha: vetas de pincel muy suaves
  for (let y = 18; y < 110; y++) for (let x = 0; x < 320; x++) { const n = h(x, y >> 2, 541); pset(x, y, n < 0.09 ? J.paredT : n > 0.94 ? J.paredL : J.pared); }
  // el zócalo de abajo y el pasamanos
  rect(0, 87, 319, 87, J.paredL); rect(0, 88, 319, 89, J.moldura); rect(0, 90, 319, 90, J.paredD);
  // los paneles de la boiserie: moldura con luz y sombra, filete dorado y rosetas en las esquinas
  j_panelB(R, 6, 22, 108, 84); j_panelB(R, 6, 93, 108, 108); j_panelB(R, 268, 48, 314, 84); j_panelB(R, 268, 93, 314, 108); j_panelB(R, 212, 93, 218, 108);
  rect(0, 109, 319, 109, J.paredD); rect(0, 110, 319, 114, J.paredS); rect(0, 110, 319, 110, J.pared); rect(0, 115, 319, 115, K);
  // el parquet de tablas a la inglesa, con sus juntas y nudos
  for (let y = 116; y < 180; y++) { const fila = (y - 116) / 3 | 0, off = (fila * 9) % 17;
    for (let x = 0; x < 320; x++) { const tabla = ((x + off) / 17) | 0, q = h(tabla, fila, 542); let c = q < 0.3 ? J.parquetS : q > 0.75 ? J.parquetL : J.parquet;
      if ((y - 116) % 3 === 0 || (x + off) % 17 === 0) c = J.parquetS; else if (h(x, y, 543) < 0.08) c = j_mez(c, J.parquetS, 0.6); pset(x, y, c); } }
  // la alfombra granate con su cenefa dorada y medallones
  for (let y = 138; y < 180; y++) for (let x = 22; x <= 298; x++) {
    const bx = Math.min(x - 22, 298 - x), by = y - 138; let c;
    if (bx === 0 || by === 0) c = J.alfombraS; else if (bx < 7 || by < 7) c = (bx === 2 || by === 2 || bx === 5 || by === 5) ? J.alfombraO : ((x + y) % 4 === 0 ? J.alfombraL : J.alfombraS);
    else { const u = (x - 30) % 18, v = (y - 146) % 12, d = Math.abs(u - 9) / 9 + Math.abs(v - 6) / 6; c = d < 0.25 ? J.alfombraO : d < 0.45 ? J.alfombraL : (h(x, y, 544) < 0.1 ? J.alfombraS : J.alfombra); }
    pset(x, y, c); }
  for (let y = 139; y < 180; y += 2) { pset(21, y, C.blanco); pset(299, y, C.blanco); pset(20, y, J.paredL); pset(300, y, J.paredL); }   // los flecos
  // el ventanal de medio punto: el marco de moldura con su clave, el alféizar y, en el cristal, la vista quieta
  j_vistaMarFija(R, J_MG.ventana, J_MG.horizonte, J_MG.sol, true);
  for (let y = 17; y <= 110; y++) for (let x = 118; x <= 202; x++) { const dx = x - 160, dy = y - 58, d = Math.hypot(dx, dy);
    const dentro = y >= 58 ? (x >= 120 && x <= 200) : d <= 40; if (!dentro || j_cristalG(x, y)) continue;
    const hueco = y <= 106 && (y >= 58 ? (x >= 127 && x <= 193) : d <= 33);
    if (hueco) { pset(x, y, J.moldura); if (j_cristalG(x + 1, y + 1)) pset(x + 1, y + 1, j_mez(R.pget(x + 1, y + 1), K, 0.25)); continue; }
    const borde = y >= 58 ? (x === 120 || x === 200) : d > 39; pset(x, y, borde ? J.paredD : (y < 58 ? (dx < -dy * 0.3 ? J.paredL : J.moldura) : x < 124 ? J.paredL : x > 196 ? J.paredS : J.moldura)); }
  for (let a = Math.PI; a <= Math.PI * 2; a += 0.02) { pset(Math.round(160 + Math.cos(a) * 34), Math.round(58 + Math.sin(a) * 34), J.paredS); }
  poligono([[155, 16], [165, 16], [163, 25], [157, 25]], J.paredD); poligono([[156, 17], [164, 17], [162, 24], [158, 24]], J.moldura); rect(158, 18, 159, 23, J.paredL);   // la clave
  rect(114, 107, 206, 107, J.paredL); rect(114, 108, 206, 109, J.moldura); rect(114, 110, 206, 110, J.paredD); rect(116, 111, 204, 111, j_mez(J.paredS, K, 0.2));   // el alféizar
  // la barra de las cortinas con sus remates y, abajo, lo que no se mece de las cortinas
  rect(100, 20, 220, 21, C.oroS); rect(100, 20, 220, 20, C.oro); disco(99, 20.5, 2, C.oroL); disco(221, 20.5, 2, C.oroL); pset(98, 19, C.blanco); pset(220, 19, C.blanco);
  j_cortina(R, 0, 104, 124, -1, 84, 112, 66, 1, 84); j_cortina(R, 0, 196, 216, 1, 84, 112, 66, 1, 84);
  // el mapa antiguo enmarcado, con su lamparita de latón y la luz que echa
  j_mapaAntiguo(R, 22, 30, 92, 76);
  rect(46, 26, 68, 28, K); rect(47, 26, 67, 27, C.oroS); rect(47, 26, 67, 26, C.oro); rect(56, 29, 57, 30, C.oroS);
  for (let y = 31; y < 52; y++) for (let x = 30; x < 85; x++) { const d = Math.hypot((x - 57) / 26, (y - 31) / 20); if (d < 1 && j_bay(x, y) > d) j_velo(R, x, y, hex('#fff2c8'), 0.22); }
  // la puerta de nogal de dos hojas, con su marco, su frontón y los pomos dorados
  rect(214, 29, 270, 29, J.paredD); rect(214, 30, 270, 31, J.moldura); for (let x = 216; x < 269; x += 3) pset(x, 32, J.paredS); rect(216, 33, 268, 33, J.paredD);
  rect(218, 34, 266, 112, J.paredD); rect(219, 34, 265, 112, J.moldura); rect(219, 34, 219, 112, J.paredL); rect(265, 34, 265, 112, J.paredS);
  rect(222, 37, 262, 112, K);
  for (const [a, b] of [[223, 241], [243, 261]]) { rect(a, 38, b, 112, C.nogal);
    for (let x = a; x <= b; x++) for (let y = 38; y < 112; y++) if (h(x, y >> 3, 545) < 0.18) pset(x, y, C.nogalS);
    j_cuarteron(R, a + 3, 42, b - 3, 72); j_cuarteron(R, a + 3, 77, b - 3, 106); }
  rect(242, 38, 242, 112, K); for (const x of [239, 245]) { disco(x + 0.5, 81.5, 1.6, C.oroS); pset(x, 80, C.oroL); }
  pset(240, 86, K); pset(244, 86, K);
  // el cuadro de la cordillera (marco dorado, cielo, picos nevados, un valle con su lago) con su lamparita y su luz
  for (let y = 52; y < 84; y++) for (let x = 268; x < 314; x++) { const d = Math.hypot((x - 291) / 24, (y - 54) / 24); if (d < 1 && j_bay(x, y) > d) j_velo(R, x, y, hex('#fff2c8'), 0.2); }
  rect(274, 56, 308, 78, K); rect(275, 57, 307, 77, C.oroS); rect(275, 57, 307, 57, C.oroL); rect(275, 57, 275, 77, C.oro); for (let x = 277; x < 306; x += 2) pset(x, 77, C.oro); rect(277, 59, 305, 75, K);
  for (let y = 60; y <= 74; y++) for (let x = 278; x <= 304; x++) pset(x, y, j_bay(x, y) < (y - 60) / 9 ? hex('#c8e0ec') : hex('#8ab8d8'));
  poligono([[278, 71], [284, 63], [288, 67], [294, 61], [300, 66], [304, 64], [304, 71]], hex('#6a7a8e')); poligono([[282, 65], [284, 63], [286, 65]], C.blanco); poligono([[292, 63], [294, 61], [296, 63]], C.blanco); poligono([[302, 65], [304, 64], [304, 66]], C.blanco);
  for (let x = 278; x <= 304; x++) { const yv = 70 + Math.round(Math.sin(x * 0.4) * 0.8); rect(x, yv, x, 74, (x + yv) % 3 ? hex('#5a8a3e') : hex('#7aa84a')); }
  rect(287, 72, 295, 73, hex('#7ab8d8')); pset(288, 72, C.blanco);
  rect(282, 51, 300, 53, K); rect(283, 51, 299, 52, C.oroS); rect(283, 51, 299, 51, C.oro); rect(290, 54, 291, 55, C.oroS);
  rect(270, 96, 314, 98, K); rect(271, 96, 313, 97, C.nogalL); rect(272, 99, 312, 103, C.nogal); rect(272, 99, 312, 99, C.nogalS); disco(292, 101, 1, C.oro); rect(274, 104, 275, 114, C.nogalS); rect(309, 104, 310, 114, C.nogalS);
  rect(287, 87, 297, 95, K); rect(288, 88, 296, 95, C.porcelana); rect(288, 90, 296, 91, C.cobalto); for (let x = 289; x < 296; x += 2) pset(x, 93, C.cobalto); rect(289, 88, 290, 94, C.blanco);
  for (const [a, b] of [[283, 82], [301, 81], [292, 79], [287, 84], [297, 85]]) linea(292, 88, a, b, hex('#3a7a3a'));
  for (const [fx, fy, c] of [[283, 81, C.rojo], [301, 80, C.blanco], [292, 79, hex('#e8c040')], [287, 84, C.blanco], [297, 84, C.rojo], [292, 83, C.rojo]]) { disco(fx, fy, 1.6, c); pset(fx, fy, hex('#f8e8a0')); }
  // los sillones vacíos de las partes, detrás de la mesa
  for (const [x] of J_MG.banderas) j_sillonG(R, x);
  // las jarras y la sombra de la mesa en el suelo
  for (let y = 144; y < 168; y++) for (let x = 26; x < 296; x++) if (j_bay(x, y) > (y - 144) / 30) j_velo(R, x, y, K, 0.35);
  // la mesa larga: el tablero con el tapete (luz del ventanal en el centro), el filete de latón de dentro, el borde de atrás
  rect(36, 112, 284, 112, C.nogalS); rect(36, 111, 284, 111, j_mez(C.nogalL, J.pared, 0.3));
  for (let y = 113; y <= 127; y++) { const f = (y - 113) / 15, xa = Math.round(36 - f * 6), xb = Math.round(284 + f * 6);
    rect(xa, y, xa + 1, y, C.nogal); rect(xb - 1, y, xb, y, C.nogalS);
    for (let x = xa + 2; x <= xb - 2; x++) { const q = h(x, y, 546), luz = Math.max(0, 1 - Math.abs(x - 160) / 70) * (0.5 + f * 0.3);
      let c = q < 0.12 ? J.fieltroS : q > 0.93 ? J.fieltroL : J.fieltro; if (j_bay(x, y) < luz * 0.8) c = j_bay(x, y) < luz * 0.3 ? J.fieltroB : J.fieltroL; pset(x, y, c); }
    pset(xa + 4, y, C.oroS); pset(xb - 4, y, C.oroS); }
  rect(40, 115, 280, 115, C.oroS); for (let x = 41; x < 280; x += 4) pset(x, 115, C.oro);
  j_cantoMesaG(R, 0);
  // en cada sitio: el cartapacio de piel con su hoja, el vaso de agua y el micrófono de cuello de cisne
  for (const [x] of J_MG.banderas) {
    rect(x + 4, 116, x + 20, 121, K); rect(x + 5, 117, x + 19, 120, hex('#3a2a22')); rect(x + 5, 117, x + 19, 117, hex('#5a4234')); rect(x + 7, 117, x + 17, 119, J.papel); rect(x + 7, 119, x + 17, 119, J.papelS); for (let i = x + 8; i < x + 16; i += 3) pset(i, 118, J.lineaP); pset(x + 18, 120, C.oro);
    rect(x - 13, 113, x - 9, 121, K); rect(x - 12, 114, x - 10, 120, J.vidrio); rect(x - 12, 117, x - 10, 120, J.agua); pset(x - 12, 114, C.blanco); rect(x - 13, 121, x - 9, 121, j_mez(J.fieltroS, K, 0.4));
    rect(x - 5, 119, x - 1, 120, K); rect(x - 4, 119, x - 2, 119, hex('#4a4a52'));
    for (const [dx, dy] of [[-3, 118], [-3, 117], [-3, 116], [-4, 115], [-4, 114], [-5, 113], [-6, 112]]) pset(x + dx, dy, hex('#6a6a74'));
    rect(x - 8, 111, x - 6, 112, K); }
  for (const x of [41, 279]) { for (let i = -6; i <= 6; i++) { R.pset(x + i, 122, i * i < 30 ? C.plata : J.fieltroS); } rect(x - 5, 123, x + 5, 123, j_mez(J.fieltroS, K, 0.4));
    disco(x + 0.5, 116, 5.6, K); disco(x + 0.5, 116, 4.6, J.vidrio); rect(x - 1, 104, x + 2, 111, K); rect(x, 105, x + 1, 111, J.vidrio); disco(x + 0.5, 102.5, 2.2, K); disco(x + 0.5, 102.5, 1.3, J.vidrio);
    for (let y = 115; y <= 120; y++) for (let i = -5; i <= 5; i++) if ((i + 0.5) ** 2 + ((y - 116) * 1.1) ** 2 < 21) R.pset(x + i, y, y === 115 ? J.aguaL : J.agua);
    rect(x - 3, 113, x - 2, 117, C.blanco); pset(x + 3, 118, hex('#6aa8c4')); pset(x, 106, C.blanco); }
}

// un panel de boiserie: moldura con luz arriba a la izquierda y sombra abajo a la derecha, filete dorado y rosetas
function j_panelB(R, x0, y0, x1, y1) {
  const { rect, pset } = R;
  rect(x0, y0, x1, y0, J.paredS); rect(x0, y0, x0, y1, J.paredS); rect(x0 + 1, y1, x1, y1, J.paredL); rect(x1, y0 + 1, x1, y1, J.paredL);
  rect(x0 + 1, y0 + 1, x1 - 1, y0 + 1, J.paredL); rect(x0 + 1, y0 + 1, x0 + 1, y1 - 1, J.paredL); rect(x0 + 2, y1 - 1, x1 - 1, y1 - 1, J.paredD); rect(x1 - 1, y0 + 2, x1 - 1, y1 - 1, J.paredD);
  if (x1 - x0 < 12 || y1 - y0 < 12) return;
  for (let x = x0 + 4; x <= x1 - 4; x++) { pset(x, y0 + 4, x % 5 ? C.oroS : C.oro); pset(x, y1 - 4, x % 5 ? C.oroS : C.oro); }
  for (let y = y0 + 4; y <= y1 - 4; y++) { pset(x0 + 4, y, y % 5 ? C.oroS : C.oro); pset(x1 - 4, y, y % 5 ? C.oroS : C.oro); }
  for (const [x, y] of [[x0 + 4, y0 + 4], [x1 - 4, y0 + 4], [x0 + 4, y1 - 4], [x1 - 4, y1 - 4]]) { pset(x, y, C.oroL); pset(x + 1, y + 1, C.oro); pset(x - 1, y - 1, C.oro); pset(x + 1, y - 1, C.oroS); pset(x - 1, y + 1, C.oroS); }
}

// un cuarterón de nogal en relieve, con su veta
function j_cuarteron(R, x0, y0, x1, y1) {
  const { rect, pset } = R;
  rect(x0, y0, x1, y1, C.nogalS); rect(x0, y0, x1 - 1, y1 - 1, C.nogalL); rect(x0 + 1, y0 + 1, x1 - 1, y1 - 1, C.nogal);
  for (let i = 0; i < 2; i++) { const vx = x0 + 3 + Math.floor(h(x0, i, 547) * Math.max(1, x1 - x0 - 6)); for (let y = y0 + 2; y < y1 - 1; y++) if (h(vx, y, 548 + i) > 0.1) pset(Math.min(x1 - 2, Math.max(x0 + 2, vx + Math.round(Math.sin(y * 0.15 + i * 2 + x0) * 1.3))), y, C.nogalS); }
}

// un sillón de respaldo alto, vacío, detrás de la mesa (x: el centro; el respaldo de y 89 a 112): cuero granate en
// capitoné con sus botones, marco de nogal con remates y tachuelas doradas
function j_sillonG(R, x) {
  const { rect, pset, disco } = R, K = C.k;
  rect(x - 9, 91, x + 9, 112, K); rect(x - 8, 90, x + 8, 90, K); disco(x, 91, 6, K);
  rect(x - 8, 92, x + 8, 112, C.nogal); rect(x - 7, 91, x + 7, 91, C.nogalL); disco(x, 92, 5, C.nogalL);
  rect(x - 6, 94, x + 6, 112, J.piel); disco(x, 94, 3.5, J.piel); rect(x - 6, 94, x - 6, 112, J.pielL); rect(x + 6, 94, x + 6, 112, J.pielS);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) { const bx = x - 4 + i * 4 + (j % 2 ? 2 : 0), by = 97 + j * 4; if (bx > x + 5) continue; pset(bx, by, J.pielS); pset(bx - 1, by - 1, J.pielL); }
  for (let y = 94; y < 112; y += 2) { pset(x - 7, y, C.oroS); pset(x + 7, y, C.oroS); }
  for (const dx of [-8, 8]) { disco(x + dx, 90, 1.4, C.nogalL); pset(x + dx, 89, C.oroL); }
}

// el canto de delante de la mesa larga: el filete de latón (con un brillo que lo recorre), el canto de nogal, el faldón
// con cuarterones y una roseta dorada, y las tres patas torneadas con su anillo dorado y su sombra
function j_cantoMesaG(R, t) {
  const { rect, pset, disco } = R, K = C.k;
  rect(30, 128, 290, 128, C.oroS); for (let x = 31; x < 290; x += 3) pset(x, 128, C.oro);
  const b = Math.round(20 + ((t * 30) % 420)); for (let i = -3; i <= 3; i++) if (b + i >= 30 && b + i <= 290) pset(b + i, 128, Math.abs(i) < 2 ? C.blanco : C.oroL);
  rect(29, 129, 291, 129, C.nogalL); rect(29, 130, 291, 130, C.nogal); rect(29, 131, 291, 131, C.nogalS); rect(29, 132, 291, 132, K);
  for (let x = 29; x <= 291; x += 7) pset(x + (x % 3), 130, j_mez(C.nogal, C.nogalL, 0.5));
  rect(31, 133, 289, 143, C.nogal); rect(31, 143, 289, 143, C.nogalS); rect(31, 144, 289, 144, K);
  for (const [a, b2] of [[45, 96], [100, 152], [168, 220], [224, 275]]) { j_cuarteron(R, a, 134, b2, 142); disco((a + b2) / 2 + 0.5, 138.5, 1.5, C.oroS); pset(Math.round((a + b2) / 2), 138, C.oroL); }
  for (const c of [36, 160, 284]) {
    rect(c - 5, 133, c + 5, 143, C.nogalS); rect(c - 4, 134, c + 4, 142, C.nogal); rect(c - 4, 134, c - 4, 142, C.nogalL); rect(c - 4, 137, c + 4, 137, C.oroS);
    const perfil = [2, 2, 3, 4, 4.5, 4.5, 4, 3, 2.5, 2, 2, 2.5, 3.5, 3.5, 3, 2.5];
    perfil.forEach((w, j) => { const y = 145 + j, a = Math.round(c - w), b2 = Math.round(c + w); rect(a - 1, y, b2 + 1, y, K); rect(a, y, b2, y, C.nogal); pset(a, y, C.nogalL); if (b2 - a > 3) pset(a + 1, y, C.nogalL); pset(b2, y, C.nogalS); });
    rect(c - 2, 146, c + 2, 146, C.oroS); pset(c - 1, 146, C.oroL);
    rect(c - 4, 161, c + 4, 161, K); for (let i = -5; i <= 5; i++) j_velo(R, c + i, 162, K, 0.4); }
}

// lo que se mueve en la mesa: el piloto del micrófono del que «habla», los brillos de los vasos y de las jarras
function j_mesaGViva(R, t) {
  const habla = Math.floor(t / 2.7) % 4;
  J_MG.banderas.forEach(([x], k) => { R.pset(x - 7, 111, k === habla ? (Math.sin(t * 8) > -0.4 ? C.rojo : C.rojoS) : hex('#3a6a3a'));
    if (Math.sin(t * 1.3 + k * 1.9) > 0.9) { R.pset(x - 10, 115, C.blanco); R.pset(x - 11, 116, C.blanco); } });
  for (const [x, k] of [[41, 0], [279, 1]]) { const y = 113 + Math.round(Math.sin(t * 0.7 + k * 2) * 2); R.pset(x + 1, y, J.aguaL); R.pset(x + 2, y, C.blanco); }
}

// los objetos de las partes que no son estados: el ancla y la corona de flores que flota en un cuenco de agua (junto a
// España) y la roca con su veta de plata y el pico de minero (junto al tejido andino)
function j_objetos(R, t, ob) {
  const { rect, pset, linea, disco, poligono } = R, K = C.k, hie = C.hierro, hieL = hex('#6e6e7a'), hieS = hex('#22222a');
  // el cuenco de cristal con su agua que se mueve, sus ondas y la corona de flores que flota y se mece
  const [cx, cy] = ob.corona;
  for (let i = -11; i <= 11; i++) j_velo(R, cx + i, cy + 5, K, 0.4);
  poligono([[cx - 12, cy - 2], [cx + 12, cy - 2], [cx + 8, cy + 5], [cx - 8, cy + 5]], K); poligono([[cx - 11, cy - 1], [cx + 11, cy - 1], [cx + 7, cy + 4], [cx - 7, cy + 4]], J.vidrio);
  poligono([[cx - 10, cy + 1], [cx + 10, cy + 1], [cx + 7, cy + 4], [cx - 7, cy + 4]], J.agua); rect(cx - 9, cy + 3, cx - 8, cy + 3, C.blanco); pset(cx - 10, cy, C.blanco); pset(cx + 9, cy + 2, hex('#6aa8c4'));
  for (let x = cx - 11; x <= cx + 11; x++) for (let y = cy - 5; y <= cy; y++) { const q = ((x - cx) / 11.5) ** 2 + ((y - cy + 2.5) / 2.6) ** 2; if (q <= 1) pset(x, y, q > 0.8 ? J.vidrio : (x * 3 + y * 5 + Math.floor(t * 4)) % 7 ? J.agua : J.aguaL); }
  const r = ((t * 0.55) % 1) * 10; for (let a = 0; a < 6.28; a += 0.25) { const x = Math.round(cx + Math.cos(a) * r), y = Math.round(cy - 2.5 + Math.sin(a) * r * 0.24); if (Math.abs(x - cx) < 10) pset(x, y, J.aguaL); }
  const bo = Math.sin(t * 1.4) * 0.7, wy = cy - 4 + Math.round(bo), wx = cx + Math.round(Math.sin(t * 0.6) * 1.2);
  for (let a = 0; a < 6.28; a += 0.12) { const x = Math.round(wx + Math.cos(a) * 7), y = Math.round(wy + Math.sin(a) * 2.6); pset(x, y + 1, hex('#1e4a22')); pset(x, y, (a * 4 | 0) % 2 ? hex('#2e6a32') : hex('#4a8a3e')); }
  for (let k = 0; k < 10; k++) { const a = k / 10 * 6.28 + 0.2, x = Math.round(wx + Math.cos(a) * 7), y = Math.round(wy + Math.sin(a) * 2.6) - 1; pset(x, y, k % 3 === 0 ? hex('#f0f0f0') : k % 3 === 1 ? C.rojo : hex('#f0c040')); if (k % 2) pset(x + 1, y, k % 3 ? C.rojo : C.blanco); }
  // el lazo con los colores de España que cuelga de la corona
  rect(wx - 1, wy + 2, wx + 1, wy + 2, C.rojo); pset(wx - 2, wy + 3, C.rojo); pset(wx - 2, wy + 4, hex('#f0c020')); pset(wx + 2, wy + 3, C.rojo); pset(wx + 2, wy + 4, hex('#f0c020'));
  // el ancla de hierro, de pie junto al cuenco: la argolla, el cepo, la caña y los brazos con sus uñas
  const [ax, ay] = ob.ancla;
  for (let i = -7; i <= 8; i++) j_velo(R, ax + i + 1, ay + 1, K, 0.4);
  disco(ax + 0.5, ay - 17.5, 2.6, K); disco(ax + 0.5, ay - 17.5, 1.6, hieL); disco(ax + 0.5, ay - 17.5, 0.8, J.pared);
  rect(ax - 1, ay - 15, ax + 2, ay - 1, K); rect(ax, ay - 15, ax + 1, ay - 2, hie); rect(ax, ay - 15, ax, ay - 2, hieL);
  rect(ax - 5, ay - 14, ax + 6, ay - 12, K); rect(ax - 4, ay - 13, ax + 5, ay - 13, hieL); disco(ax - 5, ay - 13, 1.2, K); disco(ax + 6, ay - 13, 1.2, K);
  for (let i = -6; i <= 7; i++) { const dd = Math.abs(i - 0.5), y = Math.round(ay - 1 - Math.max(0, dd - 3) * 1.6); pset(ax + i, y, K); pset(ax + i, y - 1, dd < 4 ? hie : hieL); pset(ax + i, y - 2, K); }
  for (const sd of [-1, 1]) { const ux = ax + 0.5 + sd * 6.5; poligono([[ux, ay - 9], [ux - sd * 2.5, ay - 4], [ux + sd * 1.5, ay - 4]], K); poligono([[ux, ay - 8], [ux - sd * 1.5, ay - 5], [ux + sd * 0.8, ay - 5]], hieL); }
  pset(ax, ay, hieS); pset(ax + 1, ay, hieS);
  // la roca con la veta de plata que destella
  const [rx, ry] = ob.veta;
  for (let i = -12; i <= 12; i++) j_velo(R, rx + i, ry + 2, K, 0.4);
  const P = [[-12, 1], [-11, -6], [-6, -12], [1, -14], [7, -11], [12, -5], [12, 1]];
  poligono(P.map(([a, b]) => [rx + a, ry + b]), K); poligono(P.map(([a, b]) => [rx + a * 0.9, ry + b * 0.9 - 0.5]), hex('#7a6a5a'));
  poligono([[rx - 10, ry - 6], [rx - 6, ry - 11], [rx + 1, ry - 12], [rx - 2, ry - 7], [rx - 8, ry - 3]], hex('#9a8a76')); poligono([[rx + 2, ry - 4], [rx + 10, ry - 5], [rx + 10, ry], [rx + 1, ry]], hex('#5a4c40'));
  for (let k = 0; k < 12; k++) pset(rx - 9 + Math.floor(h(k, 1, 597) * 18), ry - 10 + Math.floor(h(k, 2, 597) * 10), hex('#6a5a4a'));
  const veta = [[-9, -3], [-7, -4], [-5, -3], [-3, -5], [-1, -6], [1, -5], [3, -7], [5, -8], [7, -6], [9, -5]];
  veta.forEach(([dx, dy]) => { pset(rx + dx, ry + dy, C.plata); pset(rx + dx + 1, ry + dy, hex('#e8ecf4')); pset(rx + dx, ry + dy + 1, hex('#9aa0aa')); pset(rx + dx + 1, ry + dy - 1, C.plata); });
  const g = Math.floor(t * 1.3) % veta.length, [gx, gy] = veta[g]; if ((t * 1.3) % 1 < 0.5) { const X = rx + gx, Y = ry + gy - 1; pset(X, Y, C.blanco); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [2, 0], [-2, 0], [0, -2]]) pset(X + a, Y + b, (Math.abs(a) + Math.abs(b)) > 1 ? hex('#e8ecf4') : C.blanco); }
  // el pico de minero apoyado en la roca: el mango de madera y la cabeza de hierro de dos puntas
  const [px, py] = ob.pico;
  for (let i = -2; i <= 6; i++) j_velo(R, px + i, py + 1, K, 0.35);
  linea(px, py, px + 6, py - 17, K); linea(px + 1, py, px + 7, py - 17, K); linea(px + 1, py - 1, px + 6, py - 16, C.maderaL); linea(px + 2, py - 1, px + 7, py - 16, C.madera);
  const hx = px + 7, hy = py - 18;
  poligono([[hx - 9, hy + 3], [hx - 4, hy - 1], [hx, hy - 2], [hx + 4, hy - 1], [hx + 9, hy + 3], [hx + 4, hy + 1], [hx, hy + 1], [hx - 4, hy + 1]], K);
  linea(hx - 8, hy + 2, hx - 4, hy, hieL); linea(hx - 3, hy - 1, hx + 3, hy - 1, hieL); linea(hx + 4, hy, hx + 8, hy + 2, hie); rect(hx - 1, hy - 2, hx + 1, hy + 1, K); pset(hx, hy - 1, hieL);
}

// las cuatro banderitas de las partes (o.banderas: false las quita; { parte: { opciones } } las ajusta)
function j_banderas(R, t, o, pos, esc, dirs, partes = J_ORDEN) {
  if (o.banderas === false) return;
  partes.forEach((p, i) => { if (!pos[i]) return; const v = o.banderas && typeof o.banderas === 'object' ? o.banderas[p] : undefined; if (v === false) return;
    c_banderita(R, pos[i][0], pos[i][1], t + i * 0.73, { parte: p, escala: Array.isArray(esc) ? esc[i] : esc, dir: dirs[i], ...(v && typeof v === 'object' ? v : {}) }); });
}

// la perspectiva: punto de fuga (160, 58); 120 px por metro a 1 m; los ojos a 1,5 m; el tablero a 0,66 m del suelo
const J_FX = 160, J_FY = 58, J_F = 120, J_OJO = 1.5;

const j_px = (X, Z) => J_FX + X * J_F / Z, j_py = (alt, Z) => J_FY + (J_OJO - alt) * J_F / Z;

const J_MC = { suelo: 140, libre: [120, 200], mesa: [41, 279, 140], tarta: [160, 138], banderas: [[57, 150], [85, 128], [235, 128], [263, 150]],
  ventana: [137, 27, 183, 86], horizonte: 66, lampara: [160, 30] };

function j_mesaCerca(R, t, o) {
  const G = J_MC, buf = j_fijo(R, 'mesaC', () => j_mesaCercaFija(R));
  j_vistaMarViva(R, t, G.ventana, G.horizonte, 1, false);
  j_restaura(R, buf, 'mesaC', [134, 22, 186, 90], (x, y) => !j_cristalC(x, y));
  j_motas(R, t, 120, 200, 40, 118, 16, 2);
  j_cortina(R, t, 126, 138, -1, 25, 92, 60, 0.7); j_cortina(R, t, 182, 194, 1, 25, 92, 60, 0.7);
  j_arana(R, t, 160, 8, 28, 0.8, 22, J.techoL);
  // los apliques de las paredes, que tiemblan
  for (const x of [70, 250]) { const f = Math.sin(t * 8 + x) > 0.2; R.pset(x, 45, f ? C.sol : C.oroL); R.pset(x + (x < 160 ? 4 : -4), 47, f ? C.oroL : C.sol); }
  // los brillos de los vasos
  [[1.1, -1], [1.1, 1], [1.55, -1], [1.55, 1], [2.05, -1], [2.05, 1]].forEach(([Z, s], k) => { if (Math.sin(t * 1.1 + k * 1.7) > 0.85) { const x = Math.round(j_px(s * 0.5, Z)), y = Math.round(j_py(0.66, Z)) - Math.round(9 / Z); R.pset(x, y, C.blanco); R.pset(x, y + 1, C.blanco); } });
  j_banderas(R, t, o, G.banderas, [2, 1.5, 1.5, 2], [1, 1, -1, -1]);
  return { encuadre: 'mesa', camara: 'cerca', ...G };
}

// el cristal del ventanal del fondo (más pequeño, de medio punto)
function j_cristalC(x, y) {
  if (x < 137 || x > 183 || y < 27 || y > 86) return false;
  const dx = x - 160, dy = y - 50;
  if (y < 50 && dx * dx + dy * dy > 23 * 23) return false;
  if (x === 160 || y === 50 || y === 68) return false;
  return true;
}

// lo fijo de la sala en fuga (se pinta una vez)
function j_mesaCercaFija(R) {
  const { rect, pset, linea, poligono, disco } = R, K = C.k;
  const ZB = 5, XW = 2.5;   // la pared del fondo a 5 m; las paredes a 2,5 m del eje
  // el techo de casetones en fuga (oscuro, debajo de la barra del año)
  for (let y = 0; y <= 22; y++) for (let x = 0; x < 320; x++) { const Z = J_F * J_OJO / Math.max(0.01, J_FY - y), X = (x - J_FX) * Z / J_F;
    if (Math.abs(X) > XW) continue; const u = ((X + 10) * 2.2) % 1, v = (Z * 1.6) % 1; pset(x, y, (u < 0.12 || v < 0.1) ? J.techoS : (u < 0.2 || v < 0.16) ? J.techoL : J.techo); }
  // las paredes de los lados: boiserie en fuga (pasamanos, zócalo, paneles con filete), y la del fondo
  for (let x = 0; x < 320; x++) { const lado = x < J_FX ? -1 : 1, Zw = XW * J_F / Math.max(0.01, Math.abs(x - J_FX)); if (Zw > ZB) continue;
    for (let y = 0; y < 180; y++) { const alt = J_OJO - (y - J_FY) * Zw / J_F; if (alt > 3 || alt < 0) continue;
      let c = h(x, y >> 2, 550) < 0.09 ? J.paredT : J.pared;
      if (alt > 2.86) c = alt > 2.93 ? J.moldura : J.paredS;
      else if (alt < 0.12) c = alt < 0.02 ? K : J.paredS;
      else if (Math.abs(alt - 0.95) < 0.025) c = J.moldura; else if (Math.abs(alt - 0.92) < 0.012) c = J.paredD;
      else { const zs = [1.4, 1.9, 2.6, 3.5, 4.6], enPanel = (alt > 1.1 && alt < 2.6) || (alt > 0.22 && alt < 0.82);
        for (let i = 0; i < zs.length - 1; i++) { const a = zs[i] + 0.12, b = zs[i + 1] - 0.12; if (!enPanel || Zw < a || Zw > b) continue;
          const bordeZ = Math.min(Zw - a, b - Zw) * J_F / Zw / Zw * XW, bordeA = Math.min(alt > 1 ? alt - 1.1 : alt - 0.22, alt > 1 ? 2.6 - alt : 0.82 - alt) * J_F / Zw;
          if (bordeZ < 1 || bordeA < 1) c = lado < 0 ? J.paredL : J.paredS; else if (bordeZ < 2.2 || bordeA < 2.2) c = (x + y) % 3 ? C.oroS : J.pared; }
      }
      if (((x >= 266 && y <= 52) || (x >= 16 && x <= 176 && y <= 22)) && c !== J.pared && c !== J.paredT) c = j_mez(c, J.pared, 0.75);
      pset(x, y, c); } }
  for (let y = 22; y <= 94; y++) for (let x = 100; x <= 220; x++) { let c = h(x, y >> 2, 551) < 0.09 ? J.paredT : J.pared;
    if (y < 26) c = y === 22 ? J.paredS : y === 23 ? J.moldura : y === 24 ? J.paredS : J.moldura; else if (y > 90) c = y > 93 ? K : J.paredS; else if (y === 71 || y === 72) c = J.moldura; else if (y === 73) c = J.paredD;
    pset(x, y, c); }
  for (const [a, b] of [[103, 122], [198, 217]]) { j_panelB(R, a, 30, b, 68); j_panelB(R, a, 76, b, 88); }
  // el ventanal del fondo con la vista quieta, el marco, los parteluces y el alféizar
  for (let y = 21; y <= 90; y++) for (let x = 131; x <= 189; x++) { const d = Math.hypot(x - 160, y - 50), dentro = y >= 50 ? (x >= 132 && x <= 188) : d <= 28; if (!dentro) continue; pset(x, y, (y >= 50 ? (x === 132 || x === 188) : d > 27) ? J.paredD : x < 160 ? J.paredL : J.moldura); }
  j_vistaMarFija(R, J_MC.ventana, J_MC.horizonte, [174, 38], false);
  for (let y = 27; y <= 86; y++) for (let x = 137; x <= 183; x++) if (!j_cristalC(x, y)) { const dx = x - 160, dy = y - 50; if (y < 50 && dx * dx + dy * dy > 23 * 23) continue; pset(x, y, J.moldura); }
  rect(129, 87, 191, 87, J.paredL); rect(129, 88, 191, 89, J.moldura); rect(129, 90, 191, 90, J.paredD);
  rect(122, 25, 198, 25, C.oroS); disco(121, 25, 1.5, C.oroL); disco(199, 25, 1.5, C.oroL);
  // el mapa antiguo, colgado en la pared de la izquierda (en fuga), y los apliques de las dos paredes
  { const Z0 = 1.95, Z1 = 2.9, A0 = 1.35, A1 = 2.05, xa = Math.round(j_px(-XW, Z0)), xb = Math.round(j_px(-XW, Z1));
    for (let x = xa; x <= xb; x++) { const Z = XW * J_F / (J_FX - x), u = (Z - Z0) / (Z1 - Z0), ya = j_py(A1, Z), yb = j_py(A0, Z);
      for (let y = Math.floor(ya); y <= Math.ceil(yb); y++) { const v = (y - ya) / (yb - ya); if (v < 0 || v > 1) continue;
        const borde = Math.min(u * (xb - xa), (1 - u) * (xb - xa), v * (yb - ya), (1 - v) * (yb - ya));
        pset(x, y, borde < 1 ? K : borde < 2.5 ? (v < 0.1 || u < 0.1 ? C.oroL : C.oro) : borde < 3.2 ? C.oroS : j_mapaPunto(u, v, x, y)); } } }
  for (const s of [-1, 1]) { const Z = 1.6, x = Math.round(j_px(s * XW, Z)), y = Math.round(j_py(1.85, Z));
    for (let j = -14; j <= 14; j++) for (let i = -14; i <= 14; i++) { const d = Math.hypot(i, j) / 14; if (d < 1 && j_bay(x + i, y + j) > d * 0.95) j_velo(R, x + i, y + j, hex('#fff0c8'), 0.28); }
    disco(x, y + 2, 2, C.oroS); linea(x, y + 3, x - s * 4, y + 1, C.oroS); poligono([[x - s * 7, y - 3], [x - s * 1, y - 3], [x - s * 2, y - 7], [x - s * 6, y - 7]], hex('#f4e4c0')); rect(Math.min(x - s * 6, x - s * 2), y - 3, Math.max(x - s * 6, x - s * 2), y - 3, hex('#fff6dc')); }
  // el suelo: parquet en fuga y la alfombra con su cenefa dorada debajo de la mesa
  for (let y = 59; y < 180; y++) { const Z = J_F * J_OJO / (y - J_FY); if (Z > ZB) continue;
    for (let x = 0; x < 320; x++) { const X = (x - J_FX) * Z / J_F; if (Math.abs(X) > XW) continue; let c;
      if (Math.abs(X) < 1.75 && Z > 0.6 && Z < 4.4) { const bx = 1.75 - Math.abs(X), bz = Math.min(Z - 0.6, 4.4 - Z);
        if (bx < 0.04 || bz < 0.04) c = J.alfombraS; else if (bx < 0.28 || bz < 0.28) c = (Math.abs(bx - 0.1) < 0.025 || Math.abs(bx - 0.2) < 0.025 || Math.abs(bz - 0.1) < 0.025 || Math.abs(bz - 0.2) < 0.025) ? J.alfombraO : ((x + y) % 3 ? J.alfombra : J.alfombraS);
        else { const u = ((X + 4) * 2.4) % 1, v = (Z * 2.4) % 1, d = Math.abs(u - 0.5) + Math.abs(v - 0.5); c = d < 0.1 ? J.alfombraO : d < 0.2 ? J.alfombraL : (h(x, y, 552) < 0.1 ? J.alfombraS : J.alfombra); } }
      else { const tabla = Math.floor((X + 10) * 7), fz = (Z * 1.3 + h(tabla, 0, 553)) % 1, q = h(tabla, Math.floor(Z * 1.3 + h(tabla, 0, 553)), 554);
        c = ((X + 10) * 7) % 1 < 0.08 * Z || fz < 0.03 ? J.parquetS : q < 0.3 ? J.parquetS : q > 0.72 ? J.parquetL : J.parquet; }
      pset(x, y, c); } }
  // la sombra de la mesa en el suelo
  for (let y = 100; y < 180; y++) { const Z = J_F * J_OJO / (y - J_FY), w = 1.3 * J_F / Z; for (let x = Math.round(J_FX - w); x <= J_FX + w; x++) if (j_bay(x, y) < 0.55) j_velo(R, x, y, K, 0.35); }
  // los sillones vacíos a los dos lados (respaldos en fuga), antes que la mesa
  for (const Zc of [2.05, 1.55, 1.1]) for (const s of [-1, 1]) j_sillonC(R, s, Zc);
  // las patas de la mesa que asoman bajo el tablero, con su sombra
  for (const s of [-1, 1]) for (const Z of [2.3, 1.45]) { const X = s * 1.0, x = Math.round(j_px(X, Z)), y0 = Math.round(j_py(0.62, Z)), y1 = Math.round(j_py(0, Z)), w = Math.max(1, Math.round(5 / Z));
    rect(x - w - 1, y0, x + w + 1, y1, K); rect(x - w, y0, x + w, y1 - 1, C.nogal); rect(x - w, y0, x - w, y1 - 1, C.nogalL); rect(x - w, Math.round((y0 + y1) / 2), x + w, Math.round((y0 + y1) / 2), C.oroS); }
  // el tablero en fuga: el borde de nogal, el filete de latón y el tapete con su pelo y la luz del ventanal
  const Zf = 2.4;
  for (let y = Math.floor(j_py(0.66, Zf)); y < 180; y++) { const Z = J_F * (J_OJO - 0.66) / (y - J_FY), w = 1.088 * J_F / Z;
    for (let x = Math.max(0, Math.floor(J_FX - w)); x <= Math.min(319, Math.ceil(J_FX + w)); x++) { const X = (x - J_FX) * Z / J_F, ax = Math.abs(X), bz = (Zf - Z) * J_F / Z / Z;
      let c;
      if (ax > 1.03 || bz < 1.2) c = (ax > 1.06 && X > 0) || bz < 0.6 ? C.nogalS : C.nogal;
      else if (ax > 0.97 || bz < 2.8) c = (x + y) % 3 ? C.oroS : C.oro;
      else { const q = h(x, y, 555), nap = ((X + 4) * 24) % 1 < 0.5, luz = Math.max(0, 1 - ax / 0.35) * Math.min(1, (Zf - Z) / 0.9 + 0.2) * 0.55;
        c = q < 0.1 ? J.fieltroS : q > 0.94 ? J.fieltroL : nap ? J.fieltro : j_mez(J.fieltro, J.fieltroS, 0.35); if (j_bay(x, y) < luz) c = j_bay(x, y) < luz * 0.35 ? J.fieltroB : J.fieltroL; }
      pset(x, y, c); } }
  // en cada sitio, en fuga: el cartapacio con su hoja y el vaso; al fondo, la jarra
  for (const Zc of [2.05, 1.55, 1.1]) for (const s of [-1, 1]) { const k = 1 / Zc;
    const P = (X, Z) => [j_px(X, Z), j_py(0.66, Z)];
    poligono([P(s * 0.58, Zc - 0.12), P(s * 0.86, Zc - 0.12), P(s * 0.86, Zc + 0.12), P(s * 0.58, Zc + 0.12)], hex('#2a1e18'));
    poligono([P(s * 0.61, Zc - 0.09), P(s * 0.83, Zc - 0.09), P(s * 0.83, Zc + 0.09), P(s * 0.61, Zc + 0.09)], hex('#4a3428'));
    poligono([P(s * 0.64, Zc - 0.07), P(s * 0.8, Zc - 0.07), P(s * 0.8, Zc + 0.07), P(s * 0.64, Zc + 0.07)], J.papel);
    for (let i = 1; i < 4; i++) { const [a, b] = P(s * 0.66, Zc + 0.07 - i * 0.035), [c2] = P(s * (0.72 + (i % 2) * 0.05), Zc); linea(a, b, c2, b, J.lineaP); }
    const [gx, gy] = P(s * 0.5, Zc), gw = Math.max(1, Math.round(2.2 * k)), gh = Math.round(9 * k);
    rect(gx - gw - 1, gy - gh, gx + gw + 1, gy, K); rect(gx - gw, gy - gh + 1, gx + gw, gy - 1, J.vidrio); rect(gx - gw, gy - Math.round(gh * 0.55), gx + gw, gy - 1, J.agua); pset(gx - gw, gy - gh + 1, C.blanco);
    for (let i = -gw - 1; i <= gw + 2; i++) j_velo(R, gx + i + 1, gy + 1, K, 0.3); }
  { const Z = 2.28, x = Math.round(j_px(0, Z)), y = Math.round(j_py(0.66, Z));
    disco(x + 0.5, y - 4, 4.2, K); disco(x + 0.5, y - 4, 3.3, J.vidrio); disco(x + 0.5, y - 3, 2.6, J.agua); rect(x - 1, y - 12, x + 2, y - 7, K); rect(x, y - 12, x + 1, y - 7, J.vidrio); disco(x + 0.5, y - 13, 1.6, K); pset(x, y - 13, J.vidrio); pset(x - 2, y - 6, C.blanco); pset(x - 2, y - 5, C.blanco);
    for (const d of [-9, 9]) { rect(x + d - 1, y - 5, x + d + 1, y, K); pset(x + d, y - 4, J.vidrio); pset(x + d, y - 2, J.agua); pset(x + d, y - 1, J.agua); } }
  // en la cabecera, junto a la cámara: el cartapacio grande de la presidencia (cortado por el borde), la pluma y la campanilla
  { const P = (X, Z) => [j_px(X, Z), j_py(0.66, Z)];
    poligono([P(-0.3, 0.84), P(0.3, 0.84), P(0.3, 0.99), P(-0.3, 0.99)], K); poligono([P(-0.28, 0.84), P(0.28, 0.84), P(0.28, 0.975), P(-0.28, 0.975)], hex('#5a2026'));
    poligono([P(-0.24, 0.84), P(0.22, 0.84), P(0.22, 0.95), P(-0.24, 0.95)], J.papel); for (let i = 0; i < 4; i++) { const [a, b] = P(-0.2, 0.935 - i * 0.022), [c2] = P(0.05 + (i % 2) * 0.1, 0.9); linea(a, b, c2, b, J.lineaP); }
    for (const sx of [-1, 1]) { const [a, b] = P(sx * 0.28, 0.975); poligono([[a, b], [a - sx * 6, b], [a, b - 4]], C.oroS); }
    const [px1, py1] = P(0.27, 0.86), [px2, py2] = P(0.36, 0.95); linea(px1, py1, px2, py2, K); linea(px1 + 1, py1, px2 + 1, py2, hex('#1e1e2a')); pset(Math.round(px1), Math.round(py1), C.oroL); pset(Math.round(px2), Math.round(py2), C.oro);
    const [bx, by] = P(-0.42, 0.95); for (let i = -6; i <= 7; i++) j_velo(R, bx + i, by + 1, K, 0.35);
    poligono([[bx - 6, by], [bx + 6, by], [bx + 4, by - 7], [bx - 4, by - 7]], K); poligono([[bx - 5, by - 1], [bx + 5, by - 1], [bx + 3, by - 6], [bx - 3, by - 6]], C.oro); rect(bx - 4, by - 2, bx - 3, by - 5, C.oroL); disco(bx, by - 8, 2.2, K); disco(bx, by - 8, 1.4, C.nogalL); rect(bx - 1, by - 7, bx + 1, by - 7, C.oroS); }
}

// un sillón vacío al lado de la mesa en fuga (s −1 izquierda, 1 derecha; Zc: su profundidad): el respaldo de cuero
// granate en capitoné, vuelto hacia la mesa, con su marco de nogal, sus tachuelas y el copete curvo
function j_sillonC(R, s, Zc) {
  const X = s * 1.5, Xs = s * 1.16, Z0 = Zc - 0.21, Z1 = Zc + 0.21, K = C.k;
  // el asiento (su cara de arriba, en fuga) y las patas de delante
  const P = (Xx, Z, a) => [j_px(Xx, Z), j_py(a, Z)];
  R.poligono([P(X, Z0, 0.47), P(Xs, Z0, 0.47), P(Xs, Z1, 0.47), P(X, Z1, 0.47)], K);
  R.poligono([P(X - s * 0.02, Z0 + 0.02, 0.48), P(Xs + s * 0.02, Z0 + 0.02, 0.48), P(Xs + s * 0.02, Z1 - 0.02, 0.48), P(X - s * 0.02, Z1 - 0.02, 0.48)], J.piel);
  { const [a, b] = P(Xs + s * 0.03, Z0 + 0.03, 0.48), [c, d] = P(Xs + s * 0.03, Z1 - 0.03, 0.48); R.linea(a, b, c, d, J.pielL); }
  for (const Z of [Z0 + 0.02, Z1 - 0.02]) { const [a, b] = P(Xs, Z, 0.46), [, d] = P(Xs, Z, 0.02), w = Math.max(1, Math.round(2.2 / Z)); R.rect(Math.round(a) - w, Math.round(b), Math.round(a) + w, Math.round(d), K); R.rect(Math.round(a) - w + 1, Math.round(b), Math.round(a) + w - 1, Math.round(d) - 1, C.nogal); }
  // el respaldo: marco de nogal con su luz, tachuelas doradas y cuero granate en capitoné (pliegues en rombo y botones)
  const xa = j_px(X, Z0), xb = j_px(X, Z1), x0 = Math.floor(Math.min(xa, xb)), x1 = Math.ceil(Math.max(xa, xb));
  for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) { const Z = X * J_F / (x + 0.5 - J_FX); if (Z < Z0 || Z > Z1) continue; const u = (Z - Z0) / (Z1 - Z0);
    const arriba = 1.04 + Math.sin(u * Math.PI) * 0.07, ya = j_py(arriba, Z), yb = j_py(0.47, Z), esc = J_F / Z;
    for (let y = Math.max(0, Math.floor(ya)); y <= Math.min(179, Math.ceil(yb)); y++) { const alt = J_OJO - (y + 0.5 - J_FY) * Z / J_F; if (alt > arriba || alt < 0.47) continue;
      const bu = Math.min(Math.abs(x + 0.5 - xa), Math.abs(x + 0.5 - xb)), ba = (arriba - alt) * esc, bb = (alt - 0.47) * esc;
      let c;
      if (bu < 1 || ba < 1 || bb < 1) c = K;
      else if (bu < 3 || ba < 3 || bb < 2.4) c = ba < 2 && ba >= 1 ? C.nogalL : (Math.abs(x + 0.5 - xa) < Math.abs(x + 0.5 - xb)) === (s < 0) ? C.nogal : C.nogalL;
      else if (bu < 4 || ba < 4) c = (x + y) % 2 ? C.oroS : J.pielS;
      else { const vn = (alt - 0.47) / (arriba - 0.47), A = u * 3 + vn * 4, B = u * 3 - vn * 4, fa = Math.abs(A - Math.round(A)), fb = Math.abs(B - Math.round(B));
        c = fa < 0.09 && fb < 0.09 ? K : (fa < 0.06 || fb < 0.06) ? J.pielS : (fa < 0.16 && fb < 0.16) ? J.pielL : (vn > 0.8 ? J.pielL : u < 0.25 ? J.pielL : J.piel); }
      R.pset(x, y, c); } }
}

const J_OG = { suelo: 158, libre: [24, 110], escritorio: [116, 224, 136], detras: 146, grafica: [61, 84], tablon: [38, 62, 84, 108], caballete: [61, 158],
  ventana: [116, 26, 228, 98], puerta: [4, 24, 32, 140], maquina: [247, 118], papelera: [236, 170], sillon: [250, 136, 294, 177] };

function j_oficinaGeneral(R, t, o) {
  const G = J_OG, buf = j_fijo(R, 'oficinaG', () => j_oficinaGeneralFija(R)), { pset } = R, K = C.k;
  // la ciudad al otro lado del ventanal y, por delante, los parteluces y la persiana recogida (del búfer)
  j_vistaCiudadViva(R, t, G.ventana);
  j_restaura(R, buf, 'oficinaG', [112, 22, 232, 100], (x, y) => !(x >= 116 && x <= 228 && y >= 33 && y <= 98 && x !== 153 && x !== 154 && x !== 191 && x !== 192));
  // el cordón de la persiana, que se mece con el aire acondicionado
  { const m = Math.sin(t * 1.1) * 1.6; for (let j = 0; j < 34; j++) pset(Math.round(222 + m * j / 34), 34 + j, J.beigeS); R.rect(Math.round(221 + m), 68, Math.round(223 + m), 71, J.beige); pset(Math.round(222 + m), 72, J.beigeS); }
  // el fluorescente, que parpadea de vez en cuando
  if (j_parpadeo(t, 7.3)) R.rect(198, 4, 242, 9, hex('#b8c0bc'));
  // la sombra de alguien que pasa por el pasillo, detrás del cristal esmerilado
  { const u = (t * 0.075 + 0.2) % 1; if (u < 0.45) { const sx = Math.round(-6 + u / 0.45 * 46); R.recorte([7, 28, 29, 136]);
      for (let y = 60; y <= 136; y++) for (let x = sx - 6; x <= sx + 6; x++) { const d = y < 74 ? Math.hypot(x - sx, y - 66) / 6 : Math.abs(x - sx) / (y < 112 ? 6 : 4); if (d < 1 && j_bay(x, y) > d * 0.6) pset(x, y, j_mez(R.pget(x, y), hex('#6a7480'), 0.45)); }
      R.recorte(null); } }
  // el reloj de pared, con su segundero
  j_agujas(R, 98, 46, 6, t);
  // la gráfica de tarta del caballete
  j_tarta(R, t, G.grafica[0], G.grafica[1], o.tarta ?? 0);
  // el potos de los archivadores y la hoja de la máquina de escribir, que se mueven con el aire
  for (let k = 0; k < 4; k++) { const x0 = 276 + k * 6, m = Math.sin(t * 1.2 + k * 1.7) * 1.2; for (let j = 0; j < 8 + k * 3; j++) { const x = Math.round(x0 + Math.sin(j * 0.5 + k) * 1.5 + m * j / 12), y = 90 + j; pset(x, y, j % 3 ? hex('#3a7a3a') : hex('#5aa04a')); if (j % 4 === 2) pset(x + 1, y, hex('#6ab85a')); } }
  { const m = Math.round(Math.sin(t * 1.6) * 0.8); R.rect(243 + m, 103, 251 + m, 109, J.papel); R.rect(244 + m, 104, 250 + m, 104, J.lineaP); R.rect(244 + m, 106, 249 + m, 106, J.lineaP); pset(251 + m, 103, J.papelS); }
  return { encuadre: 'oficina', camara: 'general', ...G };
}

// el fluorescente que falla: se apaga dos instantes seguidos, una vez por periodo (p, en segundos)
const j_parpadeo = (t, p) => { const u = t % p; return u < 0.08 || (u > 0.16 && u < 0.22); };

// las agujas de un reloj de pared: el minutero da la vuelta despacio y el segundero salta cada segundo
function j_agujas(R, cx, cy, r, t, hora = 3) {
  const m = (t / 60 + 0.2) * Math.PI * 2 - Math.PI / 2, hh = (hora / 12 + t / 43200) * Math.PI * 2 - Math.PI / 2, s = Math.floor(t) * Math.PI / 30 - Math.PI / 2;
  R.linea(cx, cy, Math.round(cx + Math.cos(hh) * r * 0.5), Math.round(cy + Math.sin(hh) * r * 0.5), C.k);
  R.linea(cx, cy, Math.round(cx + Math.cos(m) * r * 0.8), Math.round(cy + Math.sin(m) * r * 0.8), C.k);
  R.linea(cx, cy, Math.round(cx + Math.cos(s) * r * 0.85), Math.round(cy + Math.sin(s) * r * 0.85), C.rojo);
}

// la gráfica de tarta en su tablón: la porción de la empresa (dorada, separada un poco) pasa de la mitad a una rebanada
// fina (u 0–1) y el número de debajo baja de 50 a 5 con su «%»; la leyenda son dos cuadritos y rayas, sin letras
function j_tarta(R, t, cx, cy, u) {
  const { pset, disco } = R, K = C.k, e = u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u), frac = 0.5 + (0.05 - 0.5) * e, r = 14;
  const a1 = frac * Math.PI * 2, bis = -Math.PI / 2 + a1 / 2, ox = Math.cos(bis) * 2, oy = Math.sin(bis) * 2;
  // la sombra de la tarta en el tablón
  disco(cx + 1.5, cy + 2, r + 0.5, hex('#cfc8b6'));
  for (let y = -r - 3; y <= r + 3; y++) for (let x = -r - 3; x <= r + 3; x++) {
    let a = Math.atan2(y + 0.5, x + 0.5) + Math.PI / 2; if (a < 0) a += Math.PI * 2;
    const enP = a < a1, dx = x + 0.5 - (enP ? ox : 0), dy = y + 0.5 - (enP ? oy : 0), d = Math.hypot(dx, dy);
    let ap = Math.atan2(dy, dx) + Math.PI / 2; if (ap < 0) ap += Math.PI * 2; if (enP !== (ap < a1)) continue;
    if (d > r + 0.5) continue;
    const luz = (dx + dy) / r < -0.5, sombra = (dx + dy) / r > 0.75;
    pset(cx + x, cy + y, d > r - 0.6 ? K : enP ? (luz ? J.porcionL : sombra ? J.porcionS : J.porcion) : (luz ? J.restoL : sombra ? J.restoS : J.resto));
  }
  // las líneas del corte
  for (let i = 0; i <= r; i++) { pset(Math.round(cx + ox), Math.round(cy - i + oy), K); pset(Math.round(cx + Math.cos(a1 - Math.PI / 2) * i + ox), Math.round(cy + Math.sin(a1 - Math.PI / 2) * i + oy), K); }
  pset(cx - 4, cy - 6, C.blanco); pset(cx - 5, cy - 5, C.blanco);
  // el número, que baja con la porción
  const n = Math.round(50 + (5 - 50) * e), txt = n + '%';
  R.numero(txt, cx - (n >= 10 ? 12 : 8), cy + 23, { color: e > 0.98 ? hex('#b82a2a') : hex('#2a3a5a'), sombra: false });
}

// lo fijo de la oficina, cámara general (se pinta una vez)
function j_oficinaGeneralFija(R) {
  const { rect, pset, linea, poligono, disco } = R, K = C.k;
  // el techo de placas con su retícula y su textura de agujeritos; el fluorescente con su rejilla
  rect(0, 0, 319, 15, J.placa);
  for (let y = 0; y < 16; y++) for (let x = 0; x < 320; x++) if (h(x, y, 560) < 0.12) pset(x, y, J.placaS);
  for (let x = 6; x < 320; x += 26) rect(x, 0, x, 15, J.placaD); rect(0, 7, 319, 7, J.placaD); rect(0, 15, 319, 15, J.placaD);
  rect(196, 2, 244, 11, J.placaD); rect(197, 3, 243, 10, hex('#f4f6f2')); for (let x = 199; x < 243; x += 3) rect(x, 4, x, 9, hex('#dce4e0')); rect(197, 6, 243, 6, hex('#dce4e0'));
  for (let y = 12; y < 22; y++) for (let x = 190; x < 250; x++) if (j_bay(x, y) > (y - 12) / 10 + 0.3) j_velo(R, x, y, C.blanco, 0.15);
  // la moldura de nogal y los paneles con sus ranuras y su veta (más tranquilos arriba a la derecha, donde va Atom)
  rect(0, 16, 319, 16, J.panelD); rect(0, 17, 319, 17, J.panelL); rect(0, 18, 319, 18, J.panelS);
  for (let x = 0; x < 320; x++) { const tabla = Math.floor((x + 3) / 9), q = h(tabla, 1, 561), base = q < 0.33 ? J.panelS : q > 0.7 ? J.panelL : J.panel, ranura = (x + 3) % 9 === 0;
    for (let y = 19; y < 136; y++) { const calma = x > 268 && y < 52; let c = base;
      if (ranura) c = calma ? J.panelS : J.panelD; else if ((x + 3) % 9 === 1) c = calma ? base : j_mez(base, J.panelL, 0.4);
      else if (!calma && h(tabla, (y + Math.round(Math.sin(x * 0.7) * 3)) >> 2, 562) < 0.16) c = j_mez(base, J.panelD, 0.4);
      pset(x, y, c); } }
  rect(0, 132, 319, 135, J.panelD); rect(0, 132, 319, 132, J.panelS); rect(0, 136, 319, 136, K);
  // la moqueta tostada de pelo, con su textura y las sombras
  for (let y = 137; y < 180; y++) for (let x = 0; x < 320; x++) { const q = h(x, y, 563), q2 = h(x >> 1, y >> 1, 564); pset(x, y, q < 0.14 ? J.moquetaS : q > 0.88 ? J.moquetaL : q2 < 0.2 ? j_mez(J.moqueta, J.moquetaS, 0.5) : J.moqueta); }
  for (let y = 137; y < 142; y++) for (let x = 0; x < 320; x++) if (j_bay(x, y) > (y - 137) / 5) j_velo(R, x, y, J.moquetaD, 0.5);
  // la puerta de cristal esmerilado del pasillo, con su marco de aluminio y su tirador
  rect(3, 22, 33, 136, hex('#8a8c90')); rect(4, 23, 32, 136, hex('#c4c8cc')); rect(6, 26, 30, 136, hex('#8a8c90'));
  for (let y = 27; y <= 136; y++) for (let x = 7; x <= 29; x++) pset(x, y, j_bay(x, y) < 0.35 ? hex('#d8e2e6') : j_bay(x, y) < 0.8 ? hex('#c8d4da') : hex('#b8c6ce'));
  for (let y = 27; y < 60; y++) for (let x = 7; x <= 29; x++) if (j_bay(x, y) > (y - 27) / 33) pset(x, y, hex('#e6eef0'));
  for (let y = 64; y <= 69; y++) for (let x = 7; x <= 29; x++) pset(x, y, y === 64 || y === 69 ? hex('#a8b4bc') : (x + y) % 5 ? hex('#e8d8b8') : hex('#c8b898'));   // la franja de cristal claro: el pasillo
  rect(9, 65, 12, 68, hex('#5a8a4a')); pset(10, 65, hex('#7aa85a')); rect(20, 66, 26, 66, hex('#a89878'));
  rect(7, 86, 29, 88, hex('#8a8c90')); rect(7, 86, 29, 86, hex('#e8eaee')); rect(24, 76, 27, 98, hex('#7a7c82')); rect(25, 77, 26, 97, hex('#d0d4d8')); rect(25, 77, 25, 97, C.blanco);
  rect(7, 124, 29, 135, hex('#8a8c90')); rect(8, 125, 28, 134, hex('#b8bcc2')); rect(8, 125, 28, 125, hex('#e0e2e6')); for (let x = 10; x < 28; x += 4) pset(x, 130, hex('#8a8c90'));
  for (let y = 30; y < 122; y += 13) { pset(8, y, C.blanco); pset(9, y + 1, C.blanco); }
  rect(36, 74, 39, 80, K); rect(37, 75, 38, 79, J.beigeL); pset(37, 76, J.beigeS);   // el interruptor
  // el cuadro del galeón, con su marco dorado (un barco cualquiera, no el San José), y el reloj de pared
  rect(40, 26, 84, 56, K); rect(41, 27, 83, 55, C.oroS); rect(41, 27, 83, 27, C.oroL); rect(41, 27, 41, 55, C.oro); rect(43, 29, 81, 53, K);
  for (let y = 30; y <= 52; y++) for (let x = 44; x <= 80; x++) pset(x, y, y < 44 ? (j_bay(x, y) < (y - 30) / 14 ? hex('#d8a868') : hex('#a86a48')) : (h(x >> 1, y, 565) < 0.3 ? hex('#2a4a5a') : hex('#3a5a6a')));
  disco(70, 40, 2.5, hex('#f8d890'));
  poligono([[52, 46], [72, 46], [69, 50], [55, 50]], hex('#3a2418')); rect(56, 47, 68, 47, hex('#8a5a2a'));
  for (const [mx, top] of [[57, 33], [62, 31], [67, 34]]) { linea(mx, 46, mx, top, hex('#2a1a12')); poligono([[mx - 3, top + 2], [mx + 3, top + 2], [mx + 3, top + 9], [mx - 3, top + 9]], hex('#e8dcc0')); rect(mx - 3, top + 5, mx + 3, top + 5, hex('#c8b898')); }
  linea(72, 46, 76, 42, hex('#2a1a12'));
  for (let x = 44; x <= 80; x += 3) pset(x + (x % 2), 51, hex('#8aaab8'));
  disco(98, 46, 8, K); disco(98, 46, 7, C.nogalL); disco(98, 46, 6, C.blanco); for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; pset(Math.round(98 + Math.cos(a) * 5), Math.round(46 + Math.sin(a) * 5), k % 3 ? C.grisL : K); }
  // el ventanal: el marco de aluminio, la vista quieta de la ciudad, los parteluces, la persiana recogida y el alféizar
  rect(112, 22, 232, 101, hex('#6a6c70')); rect(113, 23, 231, 100, hex('#b4b8bc')); rect(115, 25, 229, 99, hex('#6a6c70'));
  j_vistaCiudadFija(R, J_OG.ventana);
  for (const x of [153, 191]) { rect(x, 26, x + 1, 98, hex('#b4b8bc')); pset(x + 1, 60, hex('#6a6c70')); }
  for (let y = 26; y <= 32; y++) rect(116, y, 228, y, y % 2 ? J.beige : J.beigeS); rect(116, 33, 228, 33, J.beigeS); rect(116, 26, 228, 26, J.beigeL);
  rect(110, 101, 234, 103, K); rect(111, 101, 233, 102, J.beigeL); rect(111, 103, 233, 103, J.beigeS);
  // el aparador bajo el ventanal: puertas correderas de nogal con sus tiradores; encima, el globo, los archivadores de
  // anillas (lomos de colores, sin letras) y la maqueta de un galeón
  rect(112, 104, 232, 135, K); rect(113, 105, 231, 134, J.panelS); rect(113, 105, 231, 106, J.panelL);
  for (const [a, b] of [[115, 143], [145, 173], [175, 203], [205, 229]]) { rect(a, 108, b, 132, J.panel); rect(a, 108, b, 108, J.panelL); rect(b, 108, b, 132, J.panelD);
    for (let i = 0; i < 3; i++) { const vx = a + 4 + i * 9; for (let y = 110; y < 131; y++) if (h(vx, y, 566) > 0.15) pset(vx + Math.round(Math.sin(y * 0.3 + i) * 1.2), y, J.panelS); }
    rect(Math.round((a + b) / 2) - 2, 118, Math.round((a + b) / 2) + 2, 119, C.oroS); }
  // el globo terráqueo en su pie
  disco(130, 90, 7, K); disco(130, 90, 6, hex('#5a8ab8')); for (const [a, b, c] of [[127, 87, 2], [133, 92, 2.5], [129, 94, 1.5]]) disco(a, b, c, hex('#8ab05a')); pset(127, 86, C.blanco); pset(126, 87, C.blanco);
  linea(122, 90, 130, 82, C.oroS); linea(130, 98, 138, 90, C.oroS); rect(128, 98, 132, 99, C.oroS); rect(126, 100, 134, 100, K);
  for (const [x, c] of [[160, hex('#2a4a8a')], [164, hex('#8a2a2a')], [168, hex('#2a6a3a')], [172, hex('#d8c8a0')], [176, hex('#2a4a8a')]]) { rect(x, 86, x + 3, 100, K); rect(x + 1, 87, x + 2, 99, c); pset(x + 1, 92, C.blanco); pset(x + 2, 92, C.blanco); }
  // la maqueta del galeón en su peana
  rect(196, 98, 222, 100, K); rect(197, 98, 221, 99, C.nogalL);
  poligono([[198, 92], [220, 91], [217, 97], [201, 97]], hex('#3a2418')); rect(201, 93, 216, 93, hex('#c8902e'));
  for (const [mx, top] of [[203, 78], [209, 75], [215, 79]]) { linea(mx, 92, mx, top, hex('#2a1a12')); rect(mx - 3, top + 3, mx + 3, top + 6, J.papel); rect(mx - 2, top + 8, mx + 2, top + 11, J.papel); }
  linea(220, 91, 225, 86, hex('#2a1a12')); pset(209, 74, hex('#c02a2a'));
  // la mesita de la máquina de escribir: la máquina con su teclado, su carro y su rodillo
  rect(234, 124, 262, 126, K); rect(235, 124, 261, 125, J.archivoL); rect(236, 127, 237, 150, J.archivoS); rect(259, 127, 260, 150, J.archivoS); rect(236, 140, 260, 140, J.archivoS);
  for (let i = 0; i < 8; i++) j_velo(R, 236 + i * 3, 151, K, 0.3);
  rect(237, 110, 258, 123, K); rect(238, 111, 257, 122, hex('#3e5a6e')); rect(238, 111, 257, 112, hex('#5a7a90')); rect(238, 121, 257, 122, hex('#2c4252'));
  rect(236, 109, 259, 110, K); rect(237, 109, 258, 109, C.grisL); disco(235, 109.5, 1.5, K); disco(260, 109.5, 1.5, K);
  for (let j = 0; j < 3; j++) for (let i = 0; i < 8; i++) pset(240 + i * 2 + (j % 2), 115 + j * 2, j === 2 && i > 1 && i < 6 ? hex('#d8d8d0') : hex('#e8e8e0'));
  // los archivadores metálicos de cuatro cajones con sus tiradores y portaetiquetas, y el potos de encima
  rect(266, 92, 300, 136, K); rect(267, 93, 299, 135, J.archivo); rect(267, 93, 299, 94, J.archivoL); rect(299, 93, 299, 135, J.archivoS);
  for (let k = 0; k < 4; k++) { const y = 96 + k * 10; rect(269, y, 297, y + 8, J.archivoS); rect(269, y, 296, y + 7, J.archivoL); rect(270, y + 1, 296, y + 7, J.archivo);
    rect(279, y + 2, 287, y + 3, hex('#e8e8e0')); rect(279, y + 2, 287, y + 2, J.archivoS); rect(280, y + 5, 286, y + 5, K); rect(280, y + 4, 286, y + 4, C.grisL); }
  rect(272, 86, 284, 92, K); rect(273, 87, 283, 91, hex('#b8683a')); rect(273, 87, 283, 87, hex('#d8884a'));
  for (const [a, b] of [[270, 80], [276, 76], [283, 79], [287, 84]]) { linea(278, 87, a, b, hex('#3a7a3a')); disco(a, b, 1.5, hex('#5aa04a')); }
  // el perchero con la gabardina y el paraguas
  rect(309, 62, 310, 134, C.nogalS); rect(309, 62, 309, 134, C.nogalL); disco(309.5, 61, 1.5, C.nogalL); for (const d of [-4, 4]) linea(309, 66, 309 + d, 63, C.nogalS);
  for (const d of [-5, 5]) linea(309, 130, 309 + d, 136, C.nogalS);
  poligono([[305, 66], [313, 66], [315, 104], [303, 104]], K); poligono([[306, 67], [312, 67], [314, 103], [304, 103]], hex('#c8b48a')); linea(309, 68, 309, 102, hex('#a8946a')); rect(304, 84, 314, 85, hex('#a8946a')); pset(307, 88, hex('#6a5a3a')); pset(307, 94, hex('#6a5a3a'));
  linea(302, 70, 300, 128, K); linea(301, 70, 299, 128, hex('#2a2a3a')); poligono([[299, 104], [303, 104], [301, 126]], hex('#2a2a3a')); disco(302, 69, 1.5, K);
  // la papelera de rejilla con bolas de papel, y el sillón de las visitas (tapizado de tweed, patín cromado) en primer plano
  for (let i = -7; i <= 7; i++) j_velo(R, 236 + i, 171, K, 0.4);
  rect(229, 156, 243, 170, K); for (let y = 157; y <= 169; y++) for (let x = 230; x <= 242; x++) pset(x, y, (x + y) % 3 === 0 ? hex('#5a5e66') : (x - y + 300) % 3 === 0 ? hex('#3a3e46') : hex('#7a7e86'));
  rect(229, 156, 243, 157, hex('#a8acb4')); rect(229, 169, 243, 170, hex('#4a4e56'));
  for (const [bx, by] of [[233, 154], [238, 153], [236, 151]]) { disco(bx, by, 2.6, K); disco(bx, by, 2, J.papel); pset(bx - 1, by - 1, C.blanco); pset(bx + 1, by, J.papelS); }
  for (let i = -20; i <= 20; i++) j_velo(R, 272 + i, 177, K, 0.4);
  const tw = (x, y) => ((x * 7 + y * 3) % 5 === 0 ? hex('#8a4a22') : (x + y) % 2 ? hex('#b4622e') : hex('#a4582a'));
  for (let y = 136; y <= 160; y++) for (let x = 256; x <= 288; x++) { const borde = Math.min(x - 256, 288 - x, y - 136); if (borde < 1) pset(x, y, K); else pset(x, y, borde < 2 ? hex('#c87a40') : tw(x, y)); }
  for (let x = 258; x < 288; x += 6) rect(x, 140, x, 158, hex('#8a4a22'));
  for (let y = 158; y <= 168; y++) for (let x = 252; x <= 292; x++) { const borde = Math.min(x - 252, 292 - x, y - 158, 168 - y); pset(x, y, borde < 1 ? K : y < 160 ? hex('#cc844a') : tw(x, y)); }
  for (const ax of [250, 290]) { rect(ax, 150, ax + 2, 170, K); rect(ax, 150, ax + 2, 150, C.metalL); rect(ax + 1, 151, ax + 1, 169, C.metalL); }
  rect(250, 170, 294, 172, K); rect(251, 170, 293, 171, C.metalL); rect(251, 171, 293, 171, C.metalS); rect(254, 172, 256, 176, C.metalS); rect(288, 172, 290, 176, C.metalS); rect(252, 176, 292, 177, K); rect(253, 176, 291, 176, C.metalL);
  // el caballete de madera con el tablón blanco de la gráfica (la tarta la pinta cada fotograma) y su bandeja
  linea(61, 58, 44, 158, K); linea(62, 58, 45, 158, C.madera); linea(61, 58, 78, 158, K); linea(62, 58, 79, 158, C.maderaL); linea(61, 60, 61, 150, C.maderaS);
  for (const x of [44, 78, 61]) for (let i = -3; i <= 3; i++) j_velo(R, x + i, x === 61 ? 151 : 159, K, 0.35);
  rect(36, 60, 86, 110, K); rect(37, 61, 85, 109, hex('#f6f4ec')); rect(37, 61, 85, 61, C.blanco); rect(85, 62, 85, 109, hex('#d8d4c8'));
  rect(42, 64, 72, 66, hex('#2a3a5a')); rect(42, 68, 64, 68, J.lineaP);
  rect(73, 68, 77, 72, J.porcion); rect(73, 75, 77, 79, J.resto); rect(79, 70, 83, 70, J.lineaP); rect(79, 77, 83, 77, J.lineaP);
  rect(58, 57, 64, 61, K); rect(59, 58, 63, 60, C.grisL);
  rect(33, 110, 89, 112, K); rect(34, 110, 88, 111, C.maderaL);
}

// la vista quieta del ventanal de la oficina: el cielo tramado, la ciudad lejana en la bruma, los rascacielos de en medio
// con sus filas de ventanas, un depósito de agua, una antena; abajo, las azoteas cercanas
function j_vistaCiudadFija(R, [x0, y0, x1, y1]) {
  const { pset, rect } = R, cielo = [hex('#4a8ad0'), C.cielo1, C.cielo2, C.cielo3, hex('#d8ecf0')], n = cielo.length;
  for (let y = y0; y <= y1; y++) { const f = (y - y0) / (y1 - y0) * (n - 1); for (let x = x0; x <= x1; x++) pset(x, y, cielo[Math.min(n - 1, Math.floor(f + j_bay(x, y)))]); }
  const R2 = (a, b, c, d, col) => rect(Math.max(x0, a), Math.max(y0, b), Math.min(x1, c), Math.min(y1, d), col);
  // las torres lejanas, en la bruma
  for (let k = 0; k * 7 < x1 - x0 + 7; k++) { const bx = x0 + k * 7 - 2, alto = 18 + Math.round(h(k, 1, 570) * 22); R2(bx, y1 - alto, bx + 5, y1, J.edif1); R2(bx, y1 - alto, bx, y1, hex('#bcc8d6')); if (h(k, 2, 570) < 0.3) R2(bx + 2, y1 - alto - 4, bx + 3, y1 - alto, J.edif1); }
  // los rascacielos de en medio: una torre alta con su remate escalonado y su antena, y bloques con filas de ventanas
  const torres = [[118, 22, 44, J.edif2], [142, 16, 50, J.edif3], [160, 26, 30, J.edif2], [188, 18, 46, J.edif3], [207, 23, 36, J.edif2]];
  for (const [bx, w, alto, c] of torres) { const top = y1 - alto;
    R2(bx, top, bx + w, y1, c); R2(bx, top, bx + 1, y1, j_mez(c, C.blanco, 0.25)); R2(bx + w - 2, top, bx + w, y1, j_mez(c, C.k, 0.25)); R2(bx - 1, top - 1, bx + w + 1, top, j_mez(c, C.k, 0.35));
    for (let y = top + 3; y < y1 - 1; y += 4) for (let x = bx + 3; x < bx + w - 3; x += 3) { const luz = h(x, y, 571) < 0.18; R2(x, y, x + 1, y + 1, luz ? J.ventanaL : J.ventana); pset(x + 1, y + 1, j_mez(c, C.k, 0.2)); } }
  // el remate escalonado de la torre alta y su antena (el piloto rojo lo enciende cada fotograma)
  R2(146, y1 - 55, 154, y1 - 50, J.edif3); R2(148, y1 - 59, 152, y1 - 55, J.edif3); R2(150, y1 - 62, 150, y1 - 59, J.edif4);
  // el depósito de agua de madera en la azotea del bloque bajo
  R2(166, y1 - 40, 174, y1 - 33, hex('#8a6a4a')); R2(165, y1 - 42, 175, y1 - 41, hex('#5a4030')); pset(170, y1 - 43, hex('#5a4030')); for (const x of [167, 173]) R2(x, y1 - 33, x, y1 - 30, hex('#3a2a20'));
  for (let x = 167; x < 174; x += 2) R2(x, y1 - 39, x, y1 - 34, hex('#7a5a3a'));
  // las azoteas cercanas, oscuras, con chimeneas
  for (let x = x0; x <= x1; x++) { const yt = y1 - 6 - Math.round(Math.abs(Math.sin(x * 0.07)) * 3) - (x > 200 && x < 214 ? 4 : 0); R2(x, yt, x, y1, J.edif4); }
  for (const x of [130, 176, 222]) R2(x, y1 - 12, x + 3, y1 - 6, hex('#5a4a44'));
  // el reflejo del cristal
  for (const sx of [x0 + 20, x0 + 70]) for (let j = 0; j <= y1 - y0; j++) { const x = sx + Math.round((y1 - y0 - j) * 0.4); for (let i = 0; i < 3; i++) if (x + i <= x1 && ((x + i + j) & 1) === 0) j_velo(R, x + i, y0 + j, C.blanco, 0.18); }
}

// lo que se mueve al otro lado del ventanal de la oficina: nubes de tres tonos a tres velocidades, un avión con su
// estela, una bandada, el piloto rojo de la antena y ventanas que se encienden y se apagan
function j_vistaCiudadViva(R, t, [x0, y0, x1, y1]) {
  const { pset } = R, W = x1 - x0 + 1;
  R.recorte([x0, y0, x1, y1]);
  for (const [i, yy, w, v] of [[0, 14, 14, 0.8], [1, 24, 9, 1.5], [2, 9, 7, 0.45], [3, 30, 11, 1.1]]) { const span = W + w * 2 + 24; j_nube(R, Math.round(x0 - w - 12 + ((i * 53 + t * v) % span)), y0 + yy, w); }
  { const u = (t % 26) / 26, ax = Math.round(x1 + 10 - u * (W + 50)), ay = y0 + 12 + Math.round(u * 4);
    for (let i = 3; i < 40; i++) if ((i + Math.floor(t * 2)) % 8) pset(ax + i, ay - Math.round(i * 0.1), i < 18 ? C.blanco : hex('#d4e8f6'));
    for (let i = -2; i <= 2; i++) pset(ax + i, ay, C.metalL); pset(ax + 1, ay - 1, C.metalS); pset(ax, ay + 1, C.metalS); if (Math.sin(t * 7) > 0.3) pset(ax + 2, ay - 1, C.rojo); }
  for (let k = 0; k < 5; k++) { const x = Math.round(x0 - 10 + ((t * 8 + k * 6) % (W + 30))), y = y0 + 34 + (k % 3) * 3 + Math.round(Math.sin(t * 2 + k) * 1.5), a = Math.sin(t * 11 + k * 2) > 0 ? 1 : 0; pset(x, y, C.k); pset(x - 1, y - a, C.k); pset(x + 1, y - a, C.k); }
  if (Math.sin(t * 3) > 0) { pset(150, y1 - 63, C.rojo); pset(149, y1 - 63, hex('#ff8a7a')); }
  for (let k = 0; k < 6; k++) { const x = 121 + Math.floor(h(k, 1, 572) * 100), y = y1 - 6 - Math.floor(h(k, 2, 572) * 40); if (Math.floor(t * 0.4 + h(k, 3, 572) * 9) % 3 === 0 && y > y0 + 40) { pset(x, y, J.ventanaL); pset(x + 1, y, J.ventanaL); } }
  R.recorte(null);
}

// EL ESCRITORIO de la oficina (partesDelante, cámara general): tablero de nogal con su brillo, frente con cuarterones y
// zócalo, la lámpara de banquero encendida, el cenicero con el humo que sube, los papeles, el portaplumas, la placa sin
// letras y el teléfono de teclas con el piloto de la línea en espera que parpadea
function j_escritorio(R, t) {
  const { rect, pset, linea, disco, poligono } = R, K = C.k;
  // la sombra en la moqueta
  for (let y = 160; y < 166; y++) for (let x = 112; x < 230; x++) if (j_bay(x, y) > (y - 160) / 6) j_velo(R, x, y, J.moquetaD, 0.5);
  // el tablero (de y 136, atrás, a y 143, delante), con su canto y el reflejo del ventanal
  poligono([[120, 136], [220, 136], [224, 143], [116, 143]], K); poligono([[121, 137], [219, 137], [222, 142], [118, 142]], C.nogalL);
  for (let y = 137; y <= 142; y++) for (let x = 118; x <= 222; x++) { if (R.pget(x, y) !== C.nogalL) continue; const q = h(x >> 2, y, 573); if (q < 0.25) pset(x, y, C.nogal); else if (((x - 150 + (142 - y) * 0.6) | 0) % 37 < 5 && j_bay(x, y) < 0.5) pset(x, y, hex('#b08458')); }
  rect(115, 143, 225, 144, C.nogal); rect(115, 143, 225, 143, hex('#a8784a')); rect(115, 145, 225, 145, K);
  // el frente con sus cuarterones y el zócalo
  rect(117, 146, 223, 159, C.nogal); rect(117, 146, 117, 159, C.nogalL); rect(223, 146, 223, 159, C.nogalS);
  for (const [a, b] of [[120, 152], [155, 185], [188, 220]]) j_cuarteron(R, a, 148, b, 157);
  rect(116, 158, 224, 160, C.nogalS); rect(116, 160, 224, 160, K);
  // los papeles, el portaplumas y la placa
  rect(172, 138, 186, 141, J.papelS); rect(173, 137, 187, 140, J.papel); for (let x = 175; x < 185; x += 3) pset(x, 138, J.lineaP);
  rect(158, 139, 166, 141, K); rect(159, 139, 165, 140, C.oroS); linea(160, 139, 157, 133, K); linea(164, 139, 167, 133, K); pset(157, 133, C.oroL); pset(167, 133, C.oroL);
  rect(141, 141, 153, 143, K); rect(142, 141, 152, 142, C.oro); rect(143, 142, 151, 142, C.oroS);
  // la lámpara de banquero con su pantalla verde y su luz en el tablero
  for (let y = 132; y <= 144; y++) for (let x = 118; x <= 148; x++) { const d = Math.hypot((x - 132) / 16, (y - 137) / 6); if (d < 1 && j_bay(x, y) > d) j_velo(R, x, y, hex('#fff0c0'), 0.3); }
  rect(129, 138, 135, 139, K); rect(130, 138, 134, 138, C.oro); rect(131, 128, 132, 137, C.oroS); rect(131, 128, 131, 137, C.oroL);
  poligono([[123, 127], [141, 127], [138, 121], [126, 121]], K); poligono([[124, 126], [140, 126], [137, 122], [127, 122]], hex('#2e7a4a')); rect(127, 122, 136, 122, hex('#5aaa6a')); rect(124, 126, 140, 126, hex('#1e5a34'));
  rect(126, 127, 138, 127, hex('#fff6d0')); pset(132, 129, C.oroL); linea(132, 128, 132, 131, C.oroS);
  // el cenicero con su humo que sube y se deshace
  rect(144, 135, 152, 137, K); rect(145, 135, 151, 136, hex('#a8c8d0')); rect(150, 134, 154, 134, J.papel); pset(154, 134, hex('#e86a2a'));
  for (let k = 0; k < 9; k++) { const u = ((t * 0.32 + k / 9) % 1), x = Math.round(154 + Math.sin(u * 7 + k) * (1 + u * 3) - u * 4), y = Math.round(133 - u * 22); if (j_BAYER[k % 16] < 1.05 - u) { pset(x, y, u < 0.4 ? hex('#d8dce0') : hex('#b8bcc4')); if (u > 0.3) pset(x + 1, y, hex('#c8ccd2')); } }
  // el teléfono de teclas con su auricular, su cordón rizado y los pilotos de las líneas
  rect(194, 129, 216, 139, K); rect(195, 130, 215, 138, J.beige); rect(195, 130, 215, 130, J.beigeL); rect(195, 137, 215, 138, J.beigeS);
  poligono([[195, 129], [215, 129], [214, 126], [196, 126]], K); poligono([[196, 128], [214, 128], [213, 127], [197, 127]], J.beigeS);
  rect(192, 122, 199, 127, K); rect(193, 123, 198, 126, J.beige); rect(193, 123, 198, 123, J.beigeL); rect(211, 122, 218, 127, K); rect(212, 123, 217, 126, J.beige); rect(212, 123, 217, 123, J.beigeL); rect(198, 121, 212, 123, K); rect(199, 121, 211, 122, J.beigeL);
  for (let j = 0; j < 2; j++) for (let i = 0; i < 4; i++) pset(205 + i * 2, 132 + j * 2, hex('#f4f0e6'));
  for (let i = 0; i < 4; i++) pset(197 + i * 2, 132, i === 1 ? (Math.floor(t * 2) % 2 ? C.rojo : hex('#f4f0e6')) : hex('#f4f0e6'));
  for (let i = 0; i < 6; i++) pset(214 + (i % 2), 139 + i, K);
}

const J_OC = { suelo: 150, libre: [212, 268], carpeta: [168, 122], carpetaRect: [136, 100, 200, 144], cruz: [178, 116], permiso: [104, 120],
  banderas: [[30, 170], [298, 170]], telefono: [36, 74], taza: [258, 76] };

function j_oficinaCerca(R, t, o) {
  const G = J_OC, { pset, rect, disco } = R, K = C.k;
  j_fijo(R, 'oficinaC', () => j_oficinaCercaFija(R));
  // al fondo, la ciudad desenfocada: ventanitas que titilan
  for (let k = 0; k < 8; k++) { const x = 186 + Math.floor(h(k, 1, 580) * 76), y = 20 + Math.floor(h(k, 2, 580) * 26); if (Math.floor(t * 0.5 + h(k, 3, 580) * 7) % 3 === 0) { pset(x, y, hex('#e8e4c0')); pset(x + 1, y, hex('#d8d8c0')); } }
  // el piloto de la línea en espera del teléfono
  if (Math.floor(t * 2) % 2) { pset(31, 69, C.rojo); pset(32, 69, hex('#ff8a7a')); }
  // el fichero giratorio: pasa una ficha de vez en cuando
  { const u = (t % 3.4) / 0.5; if (u < 1) { const a = u * Math.PI, x = Math.round(83 + Math.cos(a) * 8), y = Math.round(62 - Math.sin(a) * 6); R.linea(83, 68, x, y, J.papelS); rect(Math.min(x, 83), y - 1, Math.max(x, 83), y, J.papel); } }
  // el vapor de la taza y el humo del cenicero
  for (let k = 0; k < 10; k++) { const u = ((t * 0.4 + k / 10) % 1), x = Math.round(258 + Math.sin(u * 6 + k * 1.3) * (1 + u * 3)), y = Math.round(66 - u * 26); if (j_BAYER[k] < 1 - u) pset(x, y, u < 0.5 ? hex('#f0f0f0') : hex('#d8dcdc')); }
  for (let k = 0; k < 8; k++) { const u = ((t * 0.28 + k / 8) % 1), x = Math.round(242 + Math.sin(u * 7 + k) * (1 + u * 4) + u * 3), y = Math.round(90 - u * 30); if (j_BAYER[k + 3] < 1.05 - u) pset(x, y, u < 0.4 ? hex('#cfd4da') : hex('#b0b6be')); }
  // la carpeta lacrada, que se abre
  j_carpeta(R, t, o.abierta ?? 0);
  // motas de polvo en la luz de la lámpara
  j_motas(R, t, 20, 140, 60, 150, 10, 3);
  j_banderas(R, t, o, G.banderas, 2, [1, -1], ['colombia', 'empresa']);
  return { encuadre: 'oficina', camara: 'cerca', ...G };
}

// lo fijo del tablero de cerca (se pinta una vez)
function j_oficinaCercaFija(R) {
  const { rect, pset, linea, poligono, disco } = R, K = C.k;
  // al fondo, desenfocado: los paneles de nogal, un cuadro, la lámpara encendida y el ventanal con la ciudad
  for (let y = 0; y < 58; y++) for (let x = 0; x < 320; x++) { const tabla = Math.floor((x + 3) / 12), q = h(tabla, 1, 581); let c = q < 0.4 ? J.panelS : q > 0.7 ? J.panel : j_mez(J.panel, J.panelS, 0.5);
    if ((x + 3) % 12 < 2) c = j_mez(c, J.panelD, 0.5); pset(x, y, c); }
  for (let y = 0; y < 58; y++) for (let x = 0; x < 320; x++) if (j_bay(x, y) < 0.18) j_velo(R, x, y, J.panelD, 0.25);
  for (let y = 18; y < 44; y++) for (let x = 64; x < 112; x++) { const borde = Math.min(x - 64, 111 - x, y - 18, 43 - y); pset(x, y, borde < 3 ? j_mez(C.oroS, J.panel, 0.3) : y < 34 ? j_mez(hex('#c89a68'), hex('#a86a48'), j_bay(x, y)) : hex('#3a5a6a')); }
  for (let y = 24; y < 40; y++) for (let x = 78; x < 98; x++) if (Math.abs(x - 88) < (y - 24) * 0.5 && y < 36 && (x + y) % 2 === 0) pset(x, y, hex('#e8dcc0'));
  // el ventanal (borroso): cielo, la ciudad en manchas y la persiana
  for (let y = 4; y < 52; y++) for (let x = 180; x < 272; x++) { const borde = Math.min(x - 180, 271 - x, y - 4, 51 - y); let c;
    if (borde < 3) c = hex('#8a8c90'); else { const f = (y - 7) / 44; c = j_bay(x, y) < f ? hex('#b8d8ec') : hex('#8ac0e8');
      const bx = Math.floor((x - 183) / 11), top = 22 + Math.round(h(bx, 1, 582) * 16); if (y > top) c = j_bay(x, y) < 0.5 ? (bx % 2 ? hex('#8a98ac') : hex('#9aa6b8')) : hex('#7a8aa0');
      if (y > top && (x % 4 === 1) && (y % 4 === 1) && h(x, y, 583) < 0.4) c = hex('#d0dae4'); }
    pset(x, y, c); }
  for (let y = 7; y < 14; y++) for (let x = 183; x < 269; x++) pset(x, y, y % 2 ? J.beige : J.beigeS);
  rect(224, 7, 225, 51, hex('#9a9ca0'));
  // la lámpara de banquero desenfocada, con su luz
  for (let y = 0; y < 120; y++) for (let x = 0; x < 150; x++) { const d = Math.hypot((x - 34) / 110, (y - 50) / 70); if (d < 1 && j_bay(x, y) > d * 0.85 + 0.1) j_velo(R, x, y, hex('#fff2c8'), 0.22 * (1 - d)); }
  poligono([[8, 44], [56, 44], [48, 30], [16, 30]], hex('#24603a')); rect(16, 30, 48, 32, hex('#4a9a5a')); rect(10, 43, 54, 44, hex('#fff2c8')); rect(30, 45, 33, 58, C.oroS);
  // el canto de atrás del escritorio
  rect(0, 56, 319, 56, J.panelD); rect(0, 57, 319, 57, hex('#b08458')); rect(0, 58, 319, 58, C.nogalL);
  // el tablero de nogal: veta en fuga, el reflejo del ventanal en el barniz y la luz de la lámpara
  for (let y = 59; y < 180; y++) { const z = (y - 40) / 140; for (let x = 0; x < 320; x++) { const xv = 160 + (x - 160) / (0.55 + z * 0.6), f = (xv * 0.11 + Math.sin(y * 0.04 + xv * 0.013) * 0.9 + Math.sin(y * 0.11 + xv * 0.05) * 0.25) % 1, tabla = Math.floor((xv + 400) / 46);
    let c = (f + 1) % 1 < 0.1 ? C.nogalS : Math.abs(((f + 1) % 1) - 0.55) < 0.04 ? j_mez(C.nogal, C.nogalL, 0.6) : (h(tabla, 0, 598) < 0.4 ? C.nogal : j_mez(C.nogal, C.nogalS, 0.25));
    if ((xv + 400) % 46 < 0.9) c = hex('#2e1c10'); else if (h(x, y, 584) < 0.05) c = C.nogalS;
    pset(x, y, c); } }
  for (let y = 59; y < 100; y++) for (let x = 0; x < 320; x++) { const xr = 226 - (x - 226) * 0.1 + (y - 59) * 0.25; if (x > 170 && x < 280 && Math.abs(x - 226 - (y - 59) * 0.9) < 40 && j_bay(x, y) < 0.35 * (1 - (y - 59) / 41) && Math.abs(x - xr) % 22 > 2) j_velo(R, x, y, hex('#d8e8f0'), 0.35); }
  for (let y = 59; y < 180; y++) for (let x = 0; x < 200; x++) { const d = Math.hypot((x - 40) / 150, (y - 70) / 90); if (d < 1 && j_bay(x, y) > d * 0.9 + 0.05) j_velo(R, x, y, hex('#ffd890'), 0.18); }
  // la vade de piel verde con sus esquineras de cuero y su pespunte
  poligono([[64, 84], [256, 84], [282, 178], [38, 178]], K);
  poligono([[66, 85], [254, 85], [280, 178], [40, 178]], J.vade);
  for (let y = 86; y < 178; y++) for (let x = 40; x < 282; x++) if (R.pget(x, y) === J.vade && h(x, y, 585) < 0.1) pset(x, y, J.vadeS);
  for (let y = 86; y < 178; y++) for (let x = 40; x < 282; x++) if (R.pget(x, y) === J.vade && j_bay(x, y) < 0.25 && x < 160) pset(x, y, J.vadeL);
  for (const s of [-1, 1]) { const xs = (y) => 160 + s * (94 + (y - 85) * 0.28); poligono([[xs(85), 85], [xs(85) - s * 18, 85], [xs(178) - s * 20, 178], [xs(178), 178]].map(([a, b]) => [a, b]), K);
    poligono([[xs(86) - s * 1, 86], [xs(86) - s * 17, 86], [xs(177) - s * 19, 177], [xs(177) - s * 1, 177]], hex('#6a3a22'));
    for (let y = 88; y < 176; y += 3) pset(Math.round(xs(y) - s * 16), y, hex('#c8a070')); }
  for (let x = 74; x < 248; x += 3) pset(x, 88, hex('#5a7a62'));
  // el teléfono de teclas, el cordón rizado y el auricular
  rect(14, 64, 58, 88, K); rect(15, 65, 57, 87, J.beige); rect(15, 65, 57, 66, J.beigeL); rect(15, 85, 57, 87, J.beigeS);
  rect(14, 62, 58, 65, K); rect(15, 63, 57, 64, J.beigeS);
  rect(8, 55, 20, 64, K); rect(9, 56, 19, 63, J.beige); rect(9, 56, 19, 57, J.beigeL); rect(9, 62, 19, 63, J.beigeS); rect(52, 55, 64, 64, K); rect(53, 56, 63, 63, J.beige); rect(53, 56, 63, 57, J.beigeL); rect(53, 62, 63, 63, J.beigeS);
  rect(18, 54, 54, 58, K); rect(19, 55, 53, 57, J.beige); rect(19, 55, 53, 55, J.beigeL); for (let x = 11; x < 18; x += 2) pset(x, 59, J.beigeS); for (let x = 55; x < 62; x += 2) pset(x, 59, J.beigeS);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) { rect(36 + i * 6, 70 + j * 4, 40 + i * 6, 72 + j * 4, J.beigeS); rect(36 + i * 6, 70 + j * 4, 39 + i * 6, 71 + j * 4, hex('#f6f2e6')); }
  for (let i = 0; i < 4; i++) { rect(19 + i * 4, 68, 21 + i * 4, 70, K); rect(20 + i * 4, 69, 21 + i * 4, 69, hex('#f4f0e6')); }
  for (let i = 0; i < 16; i++) { const x = 58 + i * 2, y = 82 + Math.round(Math.sin(i * 1.6) * 2) + Math.round(i * 0.4); pset(x, y, J.beigeS); pset(x + 1, y + 1, J.beige); }
  // el fichero giratorio de fichas
  for (let i = -12; i <= 12; i++) j_velo(R, 84 + i, 84, K, 0.35);
  rect(72, 76, 96, 83, K); rect(73, 77, 95, 82, hex('#3a3a42')); rect(73, 77, 95, 77, hex('#5a5a64')); for (const x of [72, 96]) { disco(x, 74, 3, K); disco(x, 74, 2, C.metalL); pset(x - 1, 73, C.blanco); }
  rect(72, 74, 96, 74, C.metalS);
  for (let i = 0; i < 12; i++) { const a = -Math.PI * 0.94 + i * 0.235, x = 84 + Math.cos(a) * 11, y = 74 + Math.sin(a) * 9; R.linea(84 + Math.cos(a) * 3, 74 + Math.sin(a) * 2.4, x, y, i % 3 ? J.papel : hex('#e8eef4')); R.pset(Math.round(x), Math.round(y), J.lineaP); }
  // la taza con su asa y su raya, el cenicero de cristal con el cigarrillo
  rect(250, 70, 266, 86, K); rect(251, 71, 265, 85, C.blanco); rect(251, 76, 265, 78, hex('#8a4a2a')); rect(251, 71, 265, 72, hex('#5a3a22')); rect(252, 73, 253, 84, hex('#f8f8f4')); rect(263, 73, 264, 84, hex('#d8d8d4'));
  rect(266, 74, 270, 82, K); rect(267, 75, 269, 81, C.blanco); rect(267, 77, 268, 79, K);
  for (let i = -8; i <= 9; i++) j_velo(R, 258 + i, 87, K, 0.3);
  disco(240, 92, 8, K); disco(240, 92, 7, hex('#a8c8d0')); disco(240, 92, 4, hex('#7a8a90')); pset(236, 88, C.blanco); pset(237, 88, C.blanco);
  rect(236, 90, 244, 91, J.papel); rect(243, 90, 244, 91, hex('#e8a060')); pset(244, 90, hex('#e86a2a'));
  // los papeles con su clip, el portaminas y el abrecartas
  poligono([[14, 118], [52, 114], [56, 154], [18, 158]], K); poligono([[15, 119], [51, 115], [55, 153], [19, 157]], J.papelS);
  poligono([[18, 116], [54, 116], [54, 152], [18, 152]], K); poligono([[19, 117], [53, 117], [53, 151], [19, 151]], J.papel);
  for (let k = 0; k < 9; k++) rect(23, 122 + k * 3, 23 + 18 + Math.floor(h(k, 1, 586) * 10), 122 + k * 3, J.lineaP);
  rect(46, 114, 48, 122, K); rect(47, 115, 47, 121, C.grisL);
  linea(96, 160, 126, 152, K); linea(96, 159, 126, 151, hex('#2a4a8a')); linea(97, 159, 125, 151, hex('#4a6aaa')); pset(126, 151, C.oroL); pset(95, 160, C.grisL); pset(94, 160, C.k);
  // las gafas de leer, unos clips, el cerco de una taza en la vade y el abrecartas de latón
  for (const gx of [64, 76]) { disco(gx, 160, 4.4, K); disco(gx, 160, 3.4, hex('#5a7a6a')); disco(gx, 160, 3.4, (x, y) => ((x + y) % 4 ? hex('#4a6a5a') : hex('#7a9a8a'))); pset(gx - 2, 158, C.blanco); }
  rect(68, 159, 72, 159, K); linea(60, 159, 55, 156, K); linea(80, 159, 86, 155, K);
  for (const [cx, cy] of [[120, 170], [128, 172], [196, 168]]) { rect(cx, cy, cx + 4, cy + 1, C.grisL); pset(cx, cy + 1, C.plata); pset(cx + 4, cy, hex('#8a8e96')); pset(cx + 1, cy + 1, J.vade); }
  for (let a = 0; a < 6.28; a += 0.12) { const x = Math.round(236 + Math.cos(a) * 9), y = Math.round(171 + Math.sin(a) * 3.4); if (Math.sin(a * 3) > -0.6) pset(x, y, hex('#3a3022')); }
  linea(150, 176, 178, 168, K); linea(150, 175, 170, 169, C.oro); linea(171, 169, 178, 167, C.oroS); pset(151, 175, C.oroL);
}

// LA CARPETA LACRADA del tablero de cerca (u 0–1: se abre): cartón de color manila con su pestaña, la etiqueta sin
// letras, la cinta roja y el sello de lacre; al abrirse, la tapa gira hacia la izquierda sobre su lomo (se ve el revés,
// con el permiso de 1980), el lacre se parte en dos y dentro aparece el mapa: mar, costa, una rosa de los vientos y
// UNA CRUZ… y ningún galeón
function j_carpeta(R, t, u) {
  const { rect, pset, disco, linea } = R, K = C.k, [x0, y0, x1, y1] = J_OC.carpetaRect, W = x1 - x0, D = y1 - y0, e = u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u);
  // la sombra y el cartón de atrás (más grueso por los papeles)
  for (let y = y0 + 3; y <= y1 + 3; y++) for (let x = x0 + 3; x <= x1 + 3; x++) j_velo(R, x, y, K, 0.25);
  rect(x0 - 1, y0 - 1, x1 + 1, y1 + 1, K); rect(x0, y0, x1, y1, J.manilaS); rect(x0, y1 - 1, x1, y1, J.manilaD);
  // dentro: el mapa (solo se ve con la tapa levantada)
  if (e > 0) { const mx0 = x0 + 4, my0 = y0 + 3, mx1 = x1 - 4, my1 = y1 - 4;
    rect(mx0 - 1, my0 - 1, mx1 + 1, my1 + 1, J.manilaD);
    for (let y = my0; y <= my1; y++) for (let x = mx0; x <= mx1; x++) { const costa = mx0 + 14 + Math.round(Math.sin(y * 0.25) * 3 + Math.sin(y * 0.09) * 4);
      let c = x < costa ? (h(x >> 1, y >> 1, 587) < 0.3 ? hex('#c8b47a') : hex('#d8c48a')) : ((x + y * 2) % 7 === 0 ? hex('#a8c4c8') : hex('#e4dcc4'));
      if (x === costa) c = hex('#5a4a3a'); if (x > costa && x < costa + 3 && (x + y) % 2 === 0) c = hex('#8aa8b0'); pset(x, y, c); }
    // la rosa de los vientos y las sondas (puntitos)
    const rx = x1 - 12, ry = y0 + 10; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, l = k % 2 ? 3 : 5; linea(rx, ry, Math.round(rx + Math.cos(a) * l), Math.round(ry + Math.sin(a) * l), hex('#6a5a4a')); } pset(rx, ry - 5, J.lacre);
    for (let k = 0; k < 7; k++) pset(x0 + 26 + Math.floor(h(k, 1, 588) * 30), y0 + 22 + Math.floor(h(k, 2, 588) * 16), hex('#6a7a80'));
    // la cruz (el hueco: ningún galeón)
    const [cx, cy] = J_OC.cruz; for (let i = -3; i <= 3; i++) { pset(cx + i, cy + i, J.lacreS); pset(cx + i, cy - i, J.lacreS); pset(cx + i + 1, cy + i, J.lacre); pset(cx + i + 1, cy - i, J.lacre); }
    if (e > 0.95 && Math.sin(t * 4) > 0) for (let a = 0; a < 6.28; a += 0.5) pset(Math.round(cx + Math.cos(a) * 7), Math.round(cy + Math.sin(a) * 7), hex('#b8b0a0'));
    // media gota de lacre que se queda en el borde
    disco(x1 - 1, y0 + D / 2, 3.5, J.lacreS); disco(x1, y0 + D / 2, 2.6, J.lacre); pset(x1 + 1, y0 + D / 2 - 1, J.lacreL);
  }
  // la tapa, que gira sobre el lomo izquierdo
  const phi = e * Math.PI, cara = (a, b) => {   // la cara de fuera: manila, la etiqueta, la cinta roja y el lacre
    const px = a * W, py = (1 - b) * D;
    if (px < 1.2 || px > W - 1.2 || py < 1.2 || py > D - 1.2) return J.manilaD;
    if (py < 3 && px > W * 0.62 && px < W * 0.88) return J.manilaL;
    if (Math.abs(py - D * 0.5) < 1.6) return (px | 0) % 4 ? J.lacre : J.lacreS;
    if (px > W * 0.18 && px < W * 0.6 && py > D * 0.16 && py < D * 0.34) return py > D * 0.2 && py < D * 0.3 && px > W * 0.22 && px < W * 0.55 && ((py | 0) % 3 === 1) ? J.lineaP : J.papel;
    if (h(Math.floor(px / 2), Math.floor(py / 2), 589) < 0.12) return J.manilaS;
    return px < W * 0.1 ? J.manilaL : J.manila;
  }, reves = (a, b) => {   // el revés: el permiso mecanografiado, con su sello y su firma
    const px = (1 - a) * W, py = (1 - b) * D;
    if (px < 1.2 || px > W - 1.2 || py < 1.2 || py > D - 1.2) return J.manilaD;
    if (px > W * 0.12 && px < W * 0.88 && py > D * 0.08 && py < D * 0.92) {
      if (py > D * 0.3 && py < D * 0.75 && ((py | 0) % 3 === 0) && px > W * 0.18 && px < W * (0.82 - ((py | 0) % 2) * 0.12)) return J.lineaP;
      const sx = px - W * 0.72, sy = py - D * 0.82; if (sx * sx + sy * sy < 9) return sx * sx + sy * sy > 5 ? hex('#7a4aa0') : J.papel;
      if (py > D * 0.84 && py < D * 0.88 && px > W * 0.2 && px < W * 0.5) return Math.sin(px * 1.3) > 0 ? hex('#2a3a7a') : J.papel;
      return J.papel; }
    return J.manilaL;
  };
  j_volteo(R, x0, y1, W, D, phi, 1, 0.55, cara, reves, J.manilaD);
  // el sello de lacre entero (con la tapa cerrada) o la mitad que se va con la tapa
  const ex = x0 + Math.cos(phi) * W, ey = y0 + D / 2 - Math.sin(phi) * W * 0.55;
  if (e === 0) { disco(x1, y0 + D / 2, 4.6, J.lacreS); disco(x1 - 0.5, y0 + D / 2 - 0.5, 3.8, J.lacre); pset(x1 - 2, y0 + D / 2 - 2, J.lacreL); pset(x1 - 1, y0 + D / 2 - 2, J.lacreL); for (const [dx, dy] of [[0, -2], [0, 2], [-2, 0], [2, 0], [0, 0]]) pset(x1 + dx, y0 + D / 2 + dy, J.lacreS); }
  else if (Math.cos(phi) > -0.95 || e < 1) { disco(ex, ey, 2.6, J.lacreS); disco(ex - 0.5, ey - 0.5, 1.8, J.lacre); }
  if (e >= 1) { disco(x0 - W + 1, y0 + D / 2, 2.6, J.lacreS); disco(x0 - W + 0.5, y0 + D / 2 - 0.5, 1.8, J.lacre);
    R.numero('1980', x0 - W + 13, y0 + 11, { color: hex('#2a3a5a'), sombra: false }); }
  // las migas de lacre que saltan al partirse
  if (e > 0 && e < 0.6) for (let k = 0; k < 5; k++) { const q = e / 0.6; pset(Math.round(x1 + (k - 2) * q * 4), Math.round(y0 + D / 2 - Math.sin(q * Math.PI) * (4 + k)), J.lacre); }
}

// una hoja rígida (la tapa de una carpeta, media tapa de un libro) que gira sobre un lomo que va de delante a atrás. En
// reposo (φ = 0) yace en la mesa hacia el lado `lado` (1 derecha, −1 izquierda) desde el lomo x = sx, con el canto de
// delante en y = yF y el de atrás en yF − D; al girar se levanta (kh: cuánto sube en pantalla por píxel de giro) y con
// φ = π queda tumbada del otro lado. caraA(a, b) pinta la cara de arriba y caraB la otra (a 0–1 desde el lomo, b 0–1 de
// delante a atrás; devuelven un color o null); canto: el color de la hoja de perfil, cuando pasa por la vertical
function j_volteo(R, sx, yF, W, D, phi, lado, kh, caraA, caraB, canto) {
  const c = Math.cos(phi), s = Math.sin(phi);
  if (Math.abs(c) < 0.06) { const top = Math.round(yF - D - W * s * kh); for (let y = top; y <= yF; y++) { R.pset(sx, y, canto); R.pset(sx - lado, y, C.k); } return; }
  const ext = lado * W * c, xa = Math.floor(Math.min(sx, sx + ext)), xb = Math.ceil(Math.max(sx, sx + ext));
  for (let X = xa; X <= xb; X++) { const r = (X + 0.5 - sx) / (lado * c); if (r < 0 || r > W) continue; const lift = r * s * kh;
    for (let Y = Math.floor(yF - D - lift); Y <= Math.ceil(yF - lift); Y++) { const v = (yF - lift - (Y + 0.5)) / D; if (v < 0 || v > 1) continue;
      const col = c > 0 ? caraA(r / W, v) : caraB(r / W, v); if (col != null) R.pset(X, Y, col); } }
  // el canto de la hoja levantada (una línea oscura en el borde de fuera)
  const fx = Math.round(sx + ext), lift = W * s * kh; if (s > 0.15) for (let Y = Math.round(yF - D - lift); Y <= Math.round(yF - lift); Y++) R.pset(fx, Y, C.k);
}

const j_CACHE = new WeakMap();

// un fondo fijo: se pinta una vez en un búfer propio (por lienzo y por clave), se copia en cada fotograma y se devuelve
function j_fijo(R, clave, dibuja) {
  let m = j_CACHE.get(R); if (!m) j_CACHE.set(R, (m = {}));
  if (!m[clave]) { const b = R.nuevo(), prev = R.usar(b); dibuja(); R.usar(prev); m[clave] = b; }
  R.copiar(m[clave]); return m[clave];
}

// repone del búfer los píxeles de un rectángulo que cumplen fuera(x, y) (parteluces, arcos, marcos: lo que va delante
// de lo que se mueve al otro lado de una ventana); la lista se calcula una vez
function j_restaura(R, buf, clave, [x0, y0, x1, y1], fuera) {
  let m = j_CACHE.get(R); if (!m) j_CACHE.set(R, (m = {}));
  let l = m['r|' + clave];
  if (!l) { l = []; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (fuera(x, y)) l.push(y * 320 + x); m['r|' + clave] = l; }
  for (const i of l) R.pset(i % 320, (i / 320) | 0, buf[i]);
}

// mezcla dos colores (a = 0: el primero; a = 1: el segundo) y vela un píxel con un color
const j_mez = (c, d, a) => { const r = c & 255, g = (c >> 8) & 255, b = (c >> 16) & 255; return (0xff000000 | (Math.round(b + (((d >> 16) & 255) - b) * a) << 16) | (Math.round(g + (((d >> 8) & 255) - g) * a) << 8) | Math.round(r + ((d & 255) - r) * a)) >>> 0; };

function j_velo(R, x, y, col, a) { x = Math.round(x); y = Math.round(y); if (x < 0 || x > 319 || y < 0 || y > 179) return; R.pset(x, y, j_mez(R.pget(x, y), col, a)); }

// la trama ordenada (Bayer 4 × 4) para degradados y halos
const j_BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

const j_bay = (x, y) => j_BAYER[(y & 3) * 4 + (x & 3)];

// una nube de tres tonos (sombra, cuerpo y luz), solo con discos: respeta R.recorte
function j_nube(R, cx, cy, w) {
  const bolas = [[0, 0, 0.32], [-0.32, 0.06, 0.24], [0.3, 0.05, 0.26], [-0.1, -0.12, 0.26], [0.14, -0.08, 0.22]];
  for (const [dx, dy, r] of bolas) R.disco(Math.round(cx + dx * w), Math.round(cy + dy * w + 1), Math.max(1, Math.round(r * w)), hex('#c4d2e2'));
  for (const [dx, dy, r] of bolas) R.disco(Math.round(cx + dx * w), Math.round(cy + dy * w), Math.max(1, Math.round(r * w)), hex('#e2eaf4'));
  for (const [dx, dy, r] of bolas) R.disco(Math.round(cx + dx * w - 1), Math.round(cy + dy * w - 1), Math.max(1, Math.round(r * w * 0.7)), C.blanco);
}

// motas de polvo que flotan despacio en una luz (x0–x1, y0–y1) y titilan
function j_motas(R, t, x0, x1, y0, y1, n, k = 0) {
  for (let i = 0; i < n; i++) { const y = Math.round(y1 - ((h(i, 2, 590 + k) * (y1 - y0) + t * (1.2 + h(i, 3, 590 + k) * 2)) % (y1 - y0))), x = Math.round(x0 + h(i, 1, 590 + k) * (x1 - x0) + Math.sin(t * 0.5 + i) * 4);
    if (Math.sin(t * 1.7 + i * 1.9) > 0.15) j_velo(R, x, y, hex('#fff4d8'), 0.55); }
}

// la vista quieta del mar por un ventanal: el cielo tramado, el sol con su halo, un cabo con su faro (cabo true), una
// isla lejana y el mar que se oscurece hacia abajo, con rayas de oleaje
function j_vistaMarFija(R, [x0, y0, x1, y1], hor, sol, cabo) {
  const { pset, disco, rect } = R, cielo = [hex('#3c86cc'), C.cielo1, C.cielo2, C.cielo3, hex('#d4ecf4')], n = cielo.length;
  for (let y = y0; y <= hor; y++) { const f = (y - y0) / Math.max(1, hor - y0) * (n - 1); for (let x = x0; x <= x1; x++) pset(x, y, cielo[Math.min(n - 1, Math.floor(f + j_bay(x, y)))]); }
  if (sol) { const [sx, sy] = sol; for (let j = -10; j <= 10; j++) for (let i = -10; i <= 10; i++) { const d = Math.hypot(i, j) / 10; if (d < 1 && j_bay(sx + i, sy + j) > d && sy + j <= hor && sx + i >= x0 && sx + i <= x1) pset(sx + i, sy + j, hex('#fbe9b0')); }
    disco(sx, sy, 4, hex('#fff6d0')); disco(sx, sy, 3, C.sol); pset(sx - 1, sy - 1, C.blanco); }
  const mar = [hex('#5a9cc4'), C.mar, hex('#24608e'), C.marS];
  for (let y = hor + 1; y <= y1; y++) { const f = (y - hor) / Math.max(1, y1 - hor) * 3; for (let x = x0; x <= x1; x++) { let c = mar[Math.min(3, Math.floor(f + j_bay(x, y) * 0.9))]; if (h(x >> 2, y, 591) < 0.1) c = hex('#7ab8d8'); pset(x, y, c); } }
  for (let x = x0; x <= x1; x++) pset(x, hor, hex('#9acde0'));
  // la isla lejana a la derecha
  for (let x = x1 - 18; x <= x1 - 4; x++) { const a = Math.round(3 - Math.abs(x - (x1 - 11)) * 0.4); for (let y = hor - a; y < hor; y++) pset(x, y, hex('#6a8aa0')); }
  if (cabo) { // el cabo con su faro, a la izquierda
    for (let x = x0; x <= x0 + 22; x++) { const a = Math.round(8 - (x - x0) * 0.33 + Math.sin(x * 0.7) * 0.6); for (let y = hor - a; y <= hor + 1; y++) pset(x, y, y < hor - a + 2 ? hex('#5a8a5a') : hex('#4a6a4a')); }
    rect(x0 + 8, hor - 17, x0 + 10, hor - 7, C.blanco); rect(x0 + 10, hor - 17, x0 + 10, hor - 7, hex('#c8c8c0')); rect(x0 + 8, hor - 14, x0 + 10, hor - 13, C.rojo); rect(x0 + 8, hor - 10, x0 + 10, hor - 9, C.rojo);
    rect(x0 + 7, hor - 19, x0 + 11, hor - 18, C.k); pset(x0 + 9, hor - 20, C.rojo); }
}

// lo que se mueve en la vista del mar: nubes de tres tonos a tres velocidades, gaviotas, un velero que cruza, el destello
// del faro (cabo) y las rayas de espuma y los brillos del agua que corren
function j_vistaMarViva(R, t, [x0, y0, x1, y1], hor, k = 0, cabo = false) {
  const { pset, poligono, linea } = R, W = x1 - x0 + 1, s = W / 67;
  R.recorte([x0, y0, x1, y1]);
  for (const [i, yy, w, v] of [[0, 0.3, 12, 0.7], [1, 0.55, 8, 1.4], [2, 0.12, 6, 0.4]]) { const ww = w * s, span = W + ww * 2 + 20; j_nube(R, Math.round(x0 - ww - 10 + ((i * 41 + k * 23 + t * v) % span)), Math.round(y0 + (hor - y0) * yy + 4), ww); }
  for (let g = 0; g < 2; g++) { const span = W + 40, x = Math.round(x1 + 15 - ((t * (5 + g * 2) + g * 30 + k * 11) % span)), y = Math.round(y0 + (hor - y0) * (0.42 + g * 0.15) + Math.sin(t * 1.5 + g) * 2), a = Math.sin(t * 7 + g * 2) > 0 ? 1 : 0;
    pset(x, y, C.k); pset(x - 1, y - a, C.k); pset(x + 1, y - a, C.k); pset(x - 2, y - a, C.k); pset(x + 2, y - a, C.k); }
  { const span = W + 30, bx = Math.round(x0 - 14 + ((t * 1.4 + k * 17) % span)), by = hor + Math.round(5 * s);
    poligono([[bx - 4, by], [bx + 4, by], [bx + 3, by + 2], [bx - 3, by + 2]], hex('#5a3a2a')); linea(bx, by, bx, by - 8, C.k);
    poligono([[bx + 1, by - 8], [bx + 1, by - 1], [bx + 5, by - 1]], C.blanco); poligono([[bx - 1, by - 7], [bx - 1, by - 1], [bx - 4, by - 1]], hex('#e8e4d8'));
    for (let i = 1; i < 6; i++) pset(bx - 4 - i * 2, by + 2, hex('#9acde0')); }
  for (let i = 0; i < 16; i++) { const wy = hor + 2 + Math.floor(h(i, k, 592) * (y1 - hor - 3)), wx = x0 + Math.floor(((h(i, 1, 592) * W) + t * (1.5 + (wy - hor) * 0.15)) % W); pset(wx, wy, C.espuma); pset(wx + 1, wy, hex('#b8e0ee')); }
  if (cabo && Math.sin(t * 2.2) > 0.55) { const fx = x0 + 9, fy = hor - 16; pset(fx, fy, C.oroL); for (const [dx, dy] of [[1, 0], [-1, 0], [2, 0], [-2, 0], [0, -1]]) pset(fx + dx, fy + dy, hex('#fff2a0')); }
  R.recorte(null);
}

// una cortina azul pizarra con sus pliegues, de y0 a y1, recogida con un alzapaños dorado en `ata`; se mece entre el
// alzapaños y unos píxeles antes de y1 (lo de abajo se queda quieto, para casar con el búfer). xa–xb: su ancho; lado −1:
// a la izquierda del cristal, 1: a la derecha; s: escala del alzapaños
function j_cortina(R, t, xa, xb, lado, y0, y1, ata, s = 1, yq = y1) {
  const pl = [J.cortinaL, J.cortina, J.cortinaS, J.cortina], w0 = xb - xa + 1;
  for (let y = y0; y <= y1; y++) {
    const g = Math.max(0, 1 - Math.abs(y - ata) / 14), w = Math.round(w0 - g * 5 * s), amp = y > ata ? Math.min(1.6, (y - ata) / 12) * Math.min(1, Math.max(0, (yq - 2 - y) / 8)) : 0, sw = Math.round(Math.sin(t * 0.8 + xa * 0.13 + y * 0.05) * amp);
    const x0 = lado < 0 ? xa + sw : xb - w + 1 + sw, x1 = x0 + w - 1;
    for (let x = x0; x <= x1; x++) R.pset(x, y, pl[Math.floor((lado < 0 ? x - x0 : x1 - x) / 2) % 4]);
    R.pset(lado < 0 ? x1 : x0, y, J.cortinaD);
    if (y === y0 && y0 < ata) for (let x = x0; x <= x1; x += 3) R.pset(x, y, C.oroS);
  }
  if (ata < y0 || ata > y1) return;
  const ai = lado < 0 ? xa : xb - w0 + Math.round(5 * s); R.rect(ai, ata, ai + w0 - Math.round(5 * s), ata + 1, C.oro); R.rect(ai, ata, ai + w0 - Math.round(5 * s), ata, C.oroL);
  const bx = lado < 0 ? ai + w0 - Math.round(4 * s) : ai - 1; R.rect(bx, ata + 1, bx, ata + 4, C.oroS); R.pset(bx, ata + 5, C.oro);
}

// la lámpara de araña: la cadena (oscura mientras cruza la franja de la barra del año), el balaustre dorado, seis brazos
// con sus velas (la llama tiembla y echa un halo), las lágrimas de cristal que destellan y la piña de abajo. cx: el eje;
// y0: el techo; y1: donde acaba la cadena; s: escala
function j_arana(R, t, cx, y0, y1, s = 1, calma = 15, cCalma = J.techoL) {
  const { pset, disco, linea, rect } = R, K = C.k;
  for (let y = y0; y < y1; y++) { pset(cx, y, y <= calma ? cCalma : (y & 1 ? C.oroS : C.oro)); if (y > calma && (y & 1)) pset(cx + 1, y, C.oroS); }
  const yb = y1, S = (v) => Math.round(v * s);
  // el halo de las velas en lo de detrás
  for (let j = -S(14); j <= S(10); j++) for (let i = -S(22); i <= S(22); i++) { const d = Math.hypot(i / S(22), j / S(13)); if (d < 1 && j_bay(cx + i, yb + S(8) + j) > d * 0.95 + Math.sin(t * 5) * 0.03) j_velo(R, cx + i, yb + S(8) + j, hex('#fff2c8'), 0.25); }
  // el balaustre
  rect(cx - 1, yb, cx + 1, yb + S(14), K); rect(cx, yb, cx, yb + S(14), C.oroL); disco(cx + 0.5, yb + S(4), S(2.5), C.oroS); disco(cx + 0.5, yb + S(4), S(1.5), C.oro);
  disco(cx + 0.5, yb + S(11), S(3.5), K); disco(cx + 0.5, yb + S(11), S(2.8), C.oroS); disco(cx, yb + S(10.5), S(1.6), C.oro); pset(cx - 1, yb + S(10), C.oroL);
  // los brazos con sus velas y sus lágrimas
  const brazos = [-1, -0.62, -0.25, 0.25, 0.62, 1];
  brazos.forEach((u, k) => { const ex = cx + Math.round(u * S(18)), ey = yb + S(6) - Math.round(Math.abs(u) * S(1)), my = yb + S(13);
    for (let i = 0; i <= 10; i++) { const q = i / 10, x = Math.round(cx + (ex - cx) * q), y = Math.round(my + (ey - my) * q + Math.sin(q * Math.PI) * S(3)); pset(x, y, K); pset(x, y - 1, Math.abs(u) > 0.5 ? C.oro : C.oroS); }
    rect(ex - 1, ey - 1, ex + 1, ey, C.oroS); rect(ex, ey - S(4), ex, ey - 1, hex('#f8f4ec')); pset(ex, ey - S(4) - 1, Math.sin(t * 9 + k * 1.7) > 0 ? C.sol : C.oroL);
    for (let i = 1; i <= 3; i++) { const lx = Math.round(cx + (ex - cx) * i / 4), ly = Math.round(my + (ey - my) * i / 4 + Math.sin(i / 4 * Math.PI) * S(3)) + 2;
      pset(lx, ly, hex('#cfe8f4')); pset(lx, ly + 1, hex('#a8d0e4')); if (Math.sin(t * 3.1 + k * 2.3 + i * 1.7) > 0.86) { pset(lx, ly, C.blanco); pset(lx - 1, ly, C.blanco); pset(lx + 1, ly, C.blanco); pset(lx, ly - 1, C.blanco); } } });
  // la piña de cristal de abajo
  for (let i = 0; i < 4; i++) pset(cx, yb + S(15) + i, i % 2 ? hex('#a8d0e4') : hex('#e4f4fa')); if (Math.sin(t * 2.3) > 0.8) pset(cx, yb + S(15) + 1, C.blanco);
}

// una palmera de interior (kentia) en su maceta de latón: las palmas se mecen con el aire
function j_palmera(R, t, x, suelo) {
  const { rect, pset, disco, linea } = R, K = C.k, v = [hex('#2e6a3a'), hex('#3e8a48'), hex('#5aa85a')];
  for (let i = -7; i <= 8; i++) j_velo(R, x + i, suelo + 1, K, 0.35);
  for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k - 3) * 0.42 + Math.sin(t * 0.9 + k * 1.3) * 0.05, L = 30 - Math.abs(k - 3) * 3, bx = x, by = suelo - 16;
    for (let i = 0; i <= L; i++) { const q = i / L, px = Math.round(bx + Math.cos(a) * i), py = Math.round(by + Math.sin(a) * i + q * q * L * 0.55); pset(px, py, v[0]);
      if (i > 4 && i % 2 === 0) for (const sd of [-1, 1]) { const ll = Math.round(5 * Math.sin(q * Math.PI)) + 1; for (let j = 1; j <= ll; j++) pset(px + sd * Math.round(j * 0.7), py + j, j < 2 ? v[1] : (k + j) % 3 ? v[1] : v[2]); } } }
  rect(x - 7, suelo - 16, x + 7, suelo, K); rect(x - 6, suelo - 15, x + 6, suelo - 1, C.oroS); rect(x - 6, suelo - 15, x + 6, suelo - 14, C.oroL); rect(x - 6, suelo - 13, x - 4, suelo - 1, C.oro); rect(x + 4, suelo - 13, x + 6, suelo - 1, hex('#8a6a20'));
  rect(x - 5, suelo - 8, x + 5, suelo - 8, hex('#8a6a20')); for (const dx of [-4, 4]) disco(x + dx, suelo - 11, 1, C.oroL);
}

// el mapa antiguo enmarcado de la pared (x0, y0)–(x1, y1): el marco dorado con su bisel, el pergamino con sus manchas y,
// sin letras, las costas con su sombreado de rayitas, las islas, una rosa de los vientos con sus rumbos, un barquito y
// una cartela con una voluta
function j_mapaAntiguo(R, x0, y0, x1, y1) {
  const { rect, pset } = R, K = C.k;
  rect(x0, y0, x1, y1, K); rect(x0 + 1, y0 + 1, x1 - 1, y1 - 1, C.oroS); rect(x0 + 1, y0 + 1, x1 - 1, y0 + 1, C.oroL); rect(x0 + 1, y0 + 1, x0 + 1, y1 - 1, C.oro); rect(x0 + 2, y0 + 2, x1 - 2, y0 + 2, C.oro);
  for (let x = x0 + 3; x < x1 - 2; x += 2) { pset(x, y0 + 1, C.oroL); pset(x, y1 - 1, C.oro); }
  rect(x0 + 4, y0 + 4, x1 - 4, y1 - 4, K);
  for (let y = y0 + 5; y <= y1 - 5; y++) for (let x = x0 + 5; x <= x1 - 5; x++) pset(x, y, j_mapaPunto((x - x0 - 5) / (x1 - x0 - 10), (y - y0 - 5) / (y1 - y0 - 10), x, y));
}

// el color de un punto (u, v 0–1) del mapa antiguo: el mismo dibujo en la pared de frente y en la de la cámara cerca
function j_mapaPunto(u, v, x, y) {
  const perg = h(x >> 1, y >> 1, 593) < 0.12 ? hex('#d8c494') : h(x, y, 594) < 0.05 ? hex('#c8b07a') : hex('#e8d8ae');
  // la costa de abajo (Tierra Firme), las islas de arriba y la península de la izquierda
  const costa = 0.72 + Math.sin(u * 7) * 0.05 + Math.sin(u * 17) * 0.02, tierra = v > costa || (u < 0.16 && v > 0.32 + Math.sin(v * 9) * 0.04);
  const isla = (cu, cv, r) => ((u - cu) / r) ** 2 + ((v - cv) / (r * 0.5)) ** 2 < 1;
  const islas = isla(0.45, 0.2, 0.13) || isla(0.66, 0.3, 0.07) || isla(0.78, 0.25, 0.05);
  if (tierra || islas) { const borde = (v > costa && v < costa + 0.05) || (islas && !isla(0.45, 0.2, 0.1) && !isla(0.66, 0.3, 0.05) && !isla(0.78, 0.25, 0.035));
    if (borde) return hex('#5a4030'); if (v > 0.84 && ((x + y) % 3 === 0)) return hex('#9a8a5a'); return h(x >> 1, y, 595) < 0.2 ? hex('#c8b47a') : hex('#d8c48e'); }
  // el sombreado de rayitas junto a las costas
  if ((v > costa - 0.06 || (u < 0.2)) && (x + y) % 3 === 0) return hex('#a8987a');
  // la rosa de los vientos y sus rumbos
  const ru = (u - 0.74) * 1.6, rv = (v - 0.55), dr = Math.hypot(ru, rv);
  if (dr < 0.07) { const a = Math.atan2(rv, ru), pico = Math.abs(Math.cos(a * 4)); return dr < 0.025 + pico * 0.045 ? ((a * 4 / Math.PI | 0) % 2 ? hex('#a8302a') : hex('#3a2a1e')) : perg; }
  for (let k = 0; k < 8; k++) { const a = k * Math.PI / 8, d = Math.abs(ru * Math.sin(a) - rv * Math.cos(a)); if (d < 0.006 && (x + y) % 2 === 0) return hex('#b8a47a'); }
  // el barquito
  const bu = (u - 0.3) * 40, bv = (v - 0.48) * 30; if (bv > 0 && bv < 1.5 && Math.abs(bu) < 2.5) return hex('#3a2a1e'); if (bv < 0 && bv > -4 && bu > 0 && bu < 1 - bv * 0.4) return hex('#f4ecd4');
  // la cartela con su voluta
  if (u > 0.04 && u < 0.3 && v > 0.04 && v < 0.2) return (u < 0.06 || u > 0.28 || v < 0.06 || v > 0.18) ? hex('#8a6a3a') : (v > 0.1 && v < 0.12 && u > 0.08 && u < 0.26 ? hex('#a8302a') : hex('#f0e4c4'));
  return perg;
}

// el color del punto (i, j) de cada tela (W × H, escala s); null: transparente (el contorno del maletín)
function j_tela(parte, i, j, W, H, s, t) {
  if (parte === 'colombia') return j < H / 2 ? hex('#f4c81a') : j < H * 3 / 4 ? hex('#1a3a8a') : hex('#c8202a');
  if (parte === 'espana') {
    const ey = Math.round(H * 0.3), eh = Math.max(3, Math.round(H * 0.42)), ex = Math.max(1, Math.round(W * 0.18)), ew = Math.max(2, Math.round(2 * s));
    if (j >= ey && j < ey + eh && i >= ex && i < ex + ew) { const a = i - ex, b = j - ey; if (b === 0) return hex('#a87a14'); if (s < 1.5) return a === 0 ? hex('#8a1a1a') : hex('#c8901e'); return (a < ew / 2) === (b < eh / 2 + 0.5) ? hex('#a0181e') : hex('#e0b030'); }
    return j < H / 4 || j >= H * 3 / 4 ? hex('#c0202a') : hex('#f0c020');
  }
  if (parte === 'andino') {
    if (j >= H - Math.max(1, Math.round(s * 0.7))) return i % 2 ? hex('#e8dcc0') : null;   // el fleco de abajo
    if (i === W - 1) return j % 2 ? hex('#e8dcc0') : null;   // y el del borde suelto
    const fila = Math.floor(j / Math.max(1, s * 0.999)), cols = [hex('#b81c3a'), hex('#2a8a3a'), 'r', hex('#b81c3a'), 'r2', hex('#b81c3a'), hex('#f0c020'), hex('#b81c3a')];
    const c = cols[Math.min(cols.length - 1, fila)];
    if (c === 'r' || c === 'r2') { const p = Math.round(3 * s), q = (i + (c === 'r2' ? p : 0)) % (2 * p), jj = j - fila * s; const dd = Math.abs(q - p + 0.5) / p + Math.abs(jj - s / 2 + 0.5) / Math.max(1, s); return dd < 0.6 ? (c === 'r' ? hex('#f0c020') : hex('#f4f0e6')) : (c === 'r' ? hex('#6a2a8a') : hex('#2a8a3a')); }
    return c;
  }
  // el maletín: cuero color coñac con su solapa, sus costuras y su contorno oscuro, los cierres dorados y el asa arriba
  const m = Math.max(1, Math.round(s));
  if (j < 0) { const ax0 = Math.round(W * 0.3), ax1 = W - 1 - Math.round(W * 0.3), ex = Math.round(3 * s); if (i < ax0 || i > ax1) return null; return j < -ex + m || i < ax0 + m || i > ax1 - m ? hex('#3a200e') : null; }
  if (i === 0 || i === W - 1 || j === H - 1) return hex('#3a200e');
  if (j === 0) return i === 1 ? hex('#3a200e') : hex('#e0a464');
  const sol = Math.max(2, Math.round(H * 0.4));
  if (j === sol) return hex('#6a3a18');
  const cx = [Math.round(W * 0.26), W - 1 - Math.round(W * 0.26)];
  if ((j === sol || j === sol + 1 || (s >= 1.5 && j === sol - 1)) && (i === cx[0] || i === cx[1] || (s >= 1.5 && (i === cx[0] + 1 || i === cx[1] - 1)))) return Math.sin(t * 1.3) > 0.9 ? hex('#fff6c0') : (j === sol - 1 ? hex('#f8d870') : hex('#d8a830'));
  if (s >= 1.5 && (j === 1 || j === H - 2) && i % 2 === 0 && i > 1 && i < W - 2) return hex('#f0c488');
  if (j === H - 2) return hex('#7a4420');
  return j < sol ? (i < 2 ? hex('#d08a4a') : hex('#c07a3e')) : (i < 2 ? hex('#b8703a') : hex('#a4622e'));
}
