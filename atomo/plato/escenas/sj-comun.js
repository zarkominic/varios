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
// galeon(R, t, o): EL SAN JOSÉ POR DENTRO Y POR ARRIBA en 1708. o.luz 'dia' (por omisión) | 'atardecer' | 'noche' (tiñe
// la cubierta y la luz de la escotilla de la bodega; las gavias son siempre de noche). Todas las vistas devuelven
// { encuadre, camara, luz, suelo, libre, … } con lo de cada una (abajo).
// o.encuadre:
//   'cubierta' (por omisión): cámara 'general': EL COMBÉS de banda a banda: cielo tramado con nubes de tres tonos a tres
//     velocidades y gaviotas; el mar que sube y baja por encima de la borda (el barco balancea: r.horizonte cambia) con
//     dos galeones de la flota a lo lejos; la borda de la otra banda (regala, barraganetes, imbornales) con tres portas
//     abiertas al mar y sus CAÑONES DE BRONCE en las cureñas (caña larga con brillo, refuerzos, delfines, cascabel,
//     braguero y percha de balas), el jaulón con las gallinas que picotean y el gallo, la cabra atada que rumia, los
//     baldes de incendio; a la izquierda el frente del ALCÁZAR (friso de rombos, balaustrada por la que pasea un oficial,
//     portillas con reja, la puerta claveteada, el farol que tiembla y la escala); el PALO MAYOR con zunchos y trincas, el
//     cabillero con sus cabillas y adujas, la COFA con su pavesada roja y EL VIGÍA (o.vigia true: señala hacia las velas
//     inglesas; si no, mira con la mano en la frente), la verga mayor con el papahígo aferrado y un marinero que lo aferra,
//     la GAVIA hinchada que late arriba (x 176–272, nunca en la esquina de Atom), la jarcia con vigotas y flechastes y
//     otro marinero que trepa, el cabrestante con sus barras, la escotilla enrejada, un balde con el lampazo; de día,
//     sombras de nubes que cruzan la cubierta. o.velasInglesas 0–1: las cuatro velas inglesas que suben sobre el
//     horizonte (x 96–141: r.ingleses [x0, x1, y]). Geo: suelo 158, libre [30, 250], cofa [226, 57] (el vigía en x ≈ 213,
//     cabeza en y ≈ 47), barril [236, 158] (galeonDelante), escotilla [120, 180, 150], cabrestante [70, 154], canones
//     [[92, 130], [146, 130], [286, 130]], jaula [166, 198, 136], palo [226, 146], verga [170, 282, 65], horizonte ≈ 96 ± 3.
//     Cámara 'cerca': EL CASTILLO DE PROA (otra composición): el pie del trinquete con su jarcia en el borde izquierdo (un
//     marinero trepa), el CAMPANARIO con la campana de bronce que se mece y a ratos tañe, la borda de la otra banda contra
//     el horizonte (y 100), la chimenea del fogón que humea, las bitas con la gúmena que va al escobén, una rejilla, la
//     curva de la proa con su cara de dentro en sombra, el BAUPRÉS que sale a la derecha y abajo con sus trincas y la
//     cebadera aferrada, el torrotito de Borgoña que restalla en su asta, la SERVIOLA con el ANCLA colgada, la ola de proa
//     y los rociones al picar. o.velasInglesas 0–1 y o.tamVelas 0,3–3 (las cuatro velas, centradas en x ≈ 206: diminutas
//     en el horizonte o enormes, con el casco a la vista; r.velas [[x, y]…]). Geo: suelo 156, libre [100, 200], horizonte
//     100 ± 3, campana [88, 99], ancla [289, 146], bitas [204, 224, 144], regala 116.
//   'gavias': DE NOCHE, EN LO ALTO (el gancho). Cámara 'general': MIRANDO HACIA ABAJO Y A POPA DESDE LA VERGA DE GAVIA:
//     estrellas y humo arriba (horizonte y 30), la mar negra; a la izquierda el Expedition con sus dos baterías encendidas
//     y sus fogonazos; muy abajo el San José visto desde arriba (la tablazón que fuga, la toldilla y el alcázar con sus
//     balaustradas, los tres FAROLES de popa, la mesana con su entena, la escotilla mayor, los cañones de la cubierta alta,
//     un bote, la gente diminuta), la verga mayor aferrada por debajo y los cabos que convergen hacia la cubierta; nuestra
//     gavia aferrada detrás del marinero y el MARCHAPIÉ (y 96) con sus estribos. o.fogonazos 0–1: las portas disparan
//     (destello y bocanadas de humo que suben, iluminadas desde abajo); o.fuego 0–1: el RESPLANDOR NARANJA entre cubiertas
//     (las portas que se encienden, la escotilla con llamas, el halo que crece, pavesas, el reflejo en la mar y la luz en
//     los paños de delante). Geo: suelo 96 (los pies del marinero en el marchapié, x 100–200), libre [100, 200], verga
//     [20, 300, 90] (la pinta galeonDelante: le tapa la cintura), cubierta [160, 150], escotilla [160, 160], faroles
//     [160, 102], expedition [58, 64].
//     Cámara 'cerca': EL TOPE DEL TRINQUETE, mirando hacia arriba: el cielo que se calienta hacia abajo, estrellas y humo
//     iluminado que cruza por detrás, la cofa vista desde abajo (tablazón en abanico, crucetas, arraigadas), el mastelero,
//     la verga de velacho y el velacho, la bandera de Borgoña que restalla en el tope (x 176–206, y 12–26), el estay, la
//     verga del trinquete con estrobos y motones, el TRINQUETE (la vela) hinchado y encendido de naranja por debajo, los
//     obenques con flechastes por delante de la vela y las pavesas; cada fogonazo lo ilumina de golpe. Geo: suelo 120
//     (marchapié), libre [80, 180], verga [40, 260, 112], cofa [209, 64], palo 209, bandera [209, 12].
//   'bodega': LA BODEGA (un trazador de rayos pinta una vez el casco por dentro; el farol lo ilumina en cada fotograma en
//     seis niveles, con el borde de la luz tramado). Cámara 'general': mirando a proa por la bodega baja: el plan de tablas
//     con juntas de brea y testas, las CUADERNAS que sobresalen de los costados curvos, los BAOS bajos con sus curvatones,
//     el mamparo del fondo con su puerta; a babor FARDOS de lona atados con la marca del mercader (un símbolo) y SACOS DE
//     CACAO con granos caídos, a estribor CAJAS DE PORCELANA con paja (abiertas: cuencos azules y blancos), un cofre con
//     flejes y toneles tumbados, al fondo las BARRAS DE PLATA apiladas y el palo mayor con la bomba; colgados cerca, un
//     motón con su gancho y una red; el FAROL que se mece (la luz y las sombras de la carga se mueven), el haz de la
//     escotilla con polvo que flota (de día y al atardecer) y la rata que cruza a ratos. o.agua 0–1: el HILO DE AGUA de la
//     costura del costado de estribor (r.costura) que baja por las tracas hasta el plan (r.chorro); con más fuerza, salta
//     en arco. o.nivel 0–1: la sentina, que asoma en las juntas de estribor y va cubriendo el plan, con el reflejo del
//     farol. o.carga 0–1: por la escotilla bajan fardos colgados de un cabo y la pila de debajo crece (r.pila). Geo: suelo
//     160, libre [64, 230], costura [236, 104], chorro [216, 139], escotilla [x0, x1, y] (el hueco del techo, ≈ [156, 182,
//     83]), farol [x, y] (léase en cada fotograma, ≈ [139, 98]), plata [x, y], pila [x, y].
//     Cámara 'cerca': LA COSTURA QUE HACE AGUA (la cámara girada hacia estribor: el costado llena la derecha): las tracas y
//     las cuadernas de cerca, la junta abierta con la estopa deshilachada (r.costura [250, 96]) y la mancha mojada que baja,
//     el CHORRO en arco que cae en r.chorro (o.chorro 0–1, su fuerza: con 1 llega a [172, 160]; donde la escena pone el
//     cubo de Atom), el charco que crece (o.charco 0–1, por omisión 0,5), el tonel de pie, sacos y fardos que se pierden en
//     la penumbra, el farol que se mece, una aduja y un balde colgados del costado, las marcas del carpintero (palotes) y
//     la rata. Geo: suelo 162, libre [40, 176], tonel [x, y], farol [x, y].
// galeonDelante(R, t, o) (con las mismas o.encuadre, o.camara, o.luz, o.fogonazos, o.fuego y o.nivel): en 'cubierta'
// general, EL BARRIL grande (x 225–247, base y 167: tapa a Atom en r.barril) y una aduja en la esquina; en 'cubierta'
// cerca, la borda de esta banda abajo a la izquierda (x 0–85, y 160–180); en 'gavias' general, NUESTRA VERGA a la cintura
// del marinero (y 87–93) y los paños de la gavia que cuelgan en los bordes (x 0–30 y 290–320), encendidos por el fuego; en
// 'gavias' cerca, nada; en 'bodega' general, un fardo y una caja abajo a la izquierda (x 0–56, y 158–180) y, con o.nivel >
// 0,6, el agua que lame los pies (y ≈ 159); en 'bodega' cerca, el borde de un saco abajo a la izquierda. LLAMA A
// galeonDelante DESPUÉS DE LOS ACTORES.
export function galeon(R, t, o = {}) {
  const enc = ['cubierta', 'gavias', 'bodega'].includes(o.encuadre) ? o.encuadre : 'cubierta', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  const luz = enc === 'gavias' ? 'noche' : ['dia', 'atardecer', 'noche'].includes(o.luz) ? o.luz : 'dia';
  const f = { cubierta: [e_combes, e_castillo], gavias: [e_gavias, e_tope], bodega: [e_bodega, e_costura] }[enc][cam === 'cerca' ? 1 : 0];
  return { encuadre: enc, camara: cam, luz, ...f(R, t, o, luz) };
}
export function galeonDelante(R, t, o = {}) {
  const enc = ['cubierta', 'gavias', 'bodega'].includes(o.encuadre) ? o.encuadre : 'cubierta', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  const luz = enc === 'gavias' ? 'noche' : ['dia', 'atardecer', 'noche'].includes(o.luz) ? o.luz : 'dia';
  const f = { cubierta: [e_combesDelante, e_castilloDelante], gavias: [e_gaviasDelante, null], bodega: [e_bodegaDelante, e_costuraDelante] }[enc][cam === 'cerca' ? 1 : 0];
  return f ? f(R, t, o, luz) : {};
}
// c_maqueta(R, x, y, t, o): LA MAQUETA DEL SAN JOSÉ para las pausas, sobre su peana de nogal torneada con dos cunas y
// una placa de latón sin letras (unos 85 px de eslora con el bauprés y 80 de alto a escala 1; o.escala 1,5–2 en la cámara
// 'mesa'); x = el centro, y = la base de la peana (deja su sombra en la mesa). El mismo galeón que c_galeon en pequeño:
// obra viva blanca, casco barnizado con el brillo que corre, cintas ocres, dos baterías de portas con sus cañoncitos y
// tapas rojas, galerías de popa con las ventanas encendidas, tres faroles, el león del mascarón, tres palos con cofas,
// velas de tela hinchadas (la cruz de Borgoña en la mayor), la latina de mesana, el bauprés con la cebadera, la jarcia,
// gallardetes que ondean y la bandera de Borgoña en el asta de popa. o.dir (−1: proa a la izquierda).
// o.estado 'entero' (por omisión) | 'estallido' (encima, la NUBE DE ALGODÓN con forma de estallido, la versión inglesa:
// o.humo 0–1 crece) | 'partido' (el casco PARTIDO EN DOS junto al palo mayor, que queda en un muñón astillado; las
// mitades se separan y se inclinan con o.parte 0–1 y en el hueco asoman los BARRILITOS DE PÓLVORA negros con aros) |
// 'costura' (una COSTURA VIEJA bajo la flotación que se abre con o.costura 0–1, con la estopa que asoma y un hilillo de
// agua que gotea a la peana). o.corte true: medio casco cortado para ver dentro (las tres cubiertas, las cuadernas, los
// cañoncitos, la carga y la SANTABÁRBARA con los barrilitos de pólvora junto al palo mayor). Devuelve { mayor [x, y] (el
// pie del palo mayor), polvora [x, y], costura [x, y], proa, popa, tope }.
export function c_maqueta(R, x, y, t, o = {}) {
  const s = o.escala ?? 1, d = (o.dir ?? 1) < 0 ? -1 : 1, est = o.estado ?? 'entero', corte = !!o.corte;
  const parte = est === 'partido' ? e_lim(o.parte ?? 1) : 0, cost = est === 'costura' ? e_lim(o.costura ?? 1) : 0;
  const G = e_MQ, sep = parte * 6, ang = parte * 0.09;
  // de la maqueta (u a lo largo, popa −, proa +; v hacia arriba desde la quilla) a la pantalla, para cada mitad (0 popa,
  // 1 proa; −1 entera) y al revés
  const T = (u, v, m = -1) => { let uu = u, vv = v; if (parte > 0 && m >= 0) { const a = m === 0 ? -ang : ang, du = u - G.ub, c = Math.cos(a), sn = Math.sin(a); uu = G.ub + du * c - v * sn + (m === 0 ? -sep : sep); vv = du * sn + v * c; } return [x + uu * s * d, y - (vv + 9) * s]; };
  const Ti = (X, Y, m = -1) => { const uu = (X + 0.5 - x) / (s * d), vv = (y - Y - 0.5) / s - 9; if (parte > 0 && m >= 0) { const a = m === 0 ? -ang : ang, c = Math.cos(a), sn = Math.sin(a), du0 = uu - G.ub - (m === 0 ? -sep : sep); return [G.ub + du0 * c + vv * sn, -du0 * sn + vv * c]; } return [uu, vv]; };
  const mitadDe = (u) => (parte > 0 ? (u < G.ub ? 0 : 1) : -1);
  // la peana de nogal torneada con su placa de latón (sin letras) y la sombra en la mesa
  const x0 = Math.floor(x - 50 * s), x1 = Math.ceil(x + 52 * s), yTop = Math.floor(y - 40 * s);
  for (let X = Math.round(x - 30 * s); X <= Math.round(x + 30 * s); X++) if (e_bay(X, y) < 0.55) R.pset(X, y, e_mezcla(R.pget(X, y), hex('#140c08'), 0.4));
  for (let Y = Math.round(y - 9 * s); Y < y; Y++) for (let X = Math.round(x - 26 * s); X <= Math.round(x + 26 * s); X++) { const [u, v] = Ti(X, Y); if (Math.abs(u) > 26 - (v > -6 ? 1.2 : 0)) continue;
    R.pset(X, Y, v < -8.2 ? C.nogalS : v > -6 ? (v > -5.6 ? C.nogalL : C.nogal) : Math.abs(u) < 5 && v > -7.7 && v < -6.3 ? (v > -6.9 && Math.abs(u) < 4 && (Math.round(u * s) & 1) ? hex('#a8822a') : hex('#e0b440')) : h(Math.round(u * 1.5), Math.round(v * 2), 951) > 0.86 ? C.nogalS : C.nogal); }
  for (const cu of [-13, 13]) for (let Y = Math.round(y - 12.4 * s); Y < Math.round(y - 9 * s); Y++) for (let X = Math.round(x + (cu - 1.4) * s * d); d > 0 ? X <= Math.round(x + (cu + 1.4) * s) : X >= Math.round(x + (cu + 1.4) * s * d); X += d) { const [u] = Ti(X, Y); R.pset(X, Y, Math.abs(u - cu) > 0.9 ? C.nogalS : C.nogal); }
  // EL CASCO (cada píxel se pregunta qué parte del barco le cae: e_mqCasco)
  for (let Y = yTop; Y < Math.round(y - 8 * s); Y++) for (let X = x0; X <= x1; X++) {
    for (const m of parte > 0 ? [0, 1] : [-1]) { const [u, v] = Ti(X, Y, m); if (m >= 0 && (u < e_mqBorde(v) ? 0 : 1) !== m) continue; const c = e_mqCasco(u, v, t, s, corte, cost, parte); if (c != null) { R.pset(X, Y, c); break; } } }
  // las cunas de la peana, por delante del pantoque
  for (const cu of [-13, 13]) { const m = mitadDe(cu); for (let k = -2.2; k <= 2.2; k += 0.5 / s) { const [px, py] = T(cu + k, -0.6 + k * k * 0.12, m); R.pset(Math.round(px), Math.round(py), C.nogalL); const [qx, qy] = T(cu + k, -1.6 + k * k * 0.12, m); R.pset(Math.round(qx), Math.round(qy), C.nogal); } }
  // la arboladura: palos, cofas, vergas, velas de tela, el bauprés, la jarcia, faroles, gallardetes y la bandera
  e_mqArboladura(R, t, T, s, d, parte, mitadDe, est === 'partido');
  // en el hueco de la rotura, los barrilitos de pólvora negros con sus aros
  const pol = T(-2.2, 3.6, parte > 0 ? 1 : -1);
  if (parte > 0) { const [gx, gy] = [(T(G.ub, 0, 0)[0] + T(G.ub, 0, 1)[0]) / 2, y - 9 * s];
    for (const [k, dx, dy] of [[0, -3.2, 0], [1, 0, 0], [2, 3.2, 0], [3, -1.6, -3.4], [4, 1.6, -3.4]]) { const bx = gx + dx * s * Math.min(1, parte * 1.6), by = gy + dy * s; e_barrilito(R, bx, by, s, k); }
    // astillas y polvo negro que caen del hueco
    for (let k = 0; k < 6; k++) { const u = ((t * 0.6 + k / 6) % 1); R.pset(Math.round(gx + (h(k, 1, 952) - 0.5) * 6 * s), Math.round(y - (20 - u * 11) * s), hex('#2a2018')); } }
  else if (corte) for (const [k, uu, vv] of [[0, -6, 1.6], [1, -3.5, 1.6], [2, -1, 1.6], [3, -4.7, 3.6], [4, -2.2, 3.6]]) { const [bx, by] = T(uu, vv); e_barrilito(R, bx, by, s * 0.8, k); }
  // la costura vieja que se abre y el hilillo de agua que gotea
  const cs = T(-1, 3.4, -1);
  if (cost > 0) { const n = 1 + Math.round(cost * 3);
    for (let k = 0; k < n; k++) { const u = ((t * (1.1 + cost) + k / n) % 1), yy = cs[1] + 1 + u * u * ((y - 9 * s) - cs[1] + 6 * s); R.pset(Math.round(cs[0]), Math.round(yy), hex('#8ad8f0')); if (cost > 0.5) R.pset(Math.round(cs[0]), Math.round(yy) - 1, hex('#4aa0c8')); }
    if (cost > 0.6) R.linea(Math.round(cs[0]), Math.round(cs[1]) + 1, Math.round(cs[0]), Math.round(y - 9 * s), hex('#4aa0c8'));
    const ch = 2 + cost * 6 * s; for (let X = Math.round(cs[0] - ch); X <= Math.round(cs[0] + ch); X++) { const yy = Math.round(y - 9 * s) - 1; if (h(X, Math.floor(t * 3), 953) > 0.3) R.pset(X, yy, hex(Math.abs(X - cs[0]) < ch * 0.5 ? '#8ad8f0' : '#4aa0c8')); } }
  // el estallido de algodón: una nube de humo con forma de explosión (la versión inglesa), que crece con o.humo
  if (est === 'estallido') e_mqEstallido(R, t, T(0, 40), s, e_lim(o.humo ?? 1));
  return { mayor: T(0, 17.2, parte > 0 ? 1 : -1).map(Math.round), polvora: (parte > 0 ? [(T(G.ub, 2, 0)[0] + T(G.ub, 2, 1)[0]) / 2, y - 11 * s] : pol).map(Math.round), costura: cs.map(Math.round), proa: T(48, 29, parte > 0 ? 1 : -1).map(Math.round), popa: T(-34, 27, parte > 0 ? 0 : -1).map(Math.round), tope: T(0, 62, parte > 0 ? 1 : -1).map(Math.round) };
}
// c_gag(R, x, y, t, o): LOS OBJETOS DE LOS GAGS DE ATOM, a la escala de Atom chibi (o.escala 2 para Atom al doble;
// o.dir 1 | −1). x, y = donde lo coge la mano (o la base, si está en el suelo o en la mesa). o.que:
//   'catalejo': de latón, tres tramos (unos 17 px) y la lente con su brillo; o.ang (radianes, + levanta la punta),
//     o.alreves true (la lente pequeña hacia fuera), o.brillo (destello). Devuelve también ojo y punta.
//   'cubo': el cubito de playa de plástico rojo con nervios, el asa amarilla y la palita clavada (x, y la base; o.enMano:
//     la mano en el asa); o.lleno 0–1 (el agua asoma por la boca; lleno, rebosa por los costados, salpica y deja un
//     charquito). Devuelve mano (el asa), boca, base.
//   'cortacesped': el de empuje de los de antes (unos 26 px): rueda grande con radios, molinete de cuchillas, rodillo,
//     bastidor verde y manillar con empuñadura en T; o.anda (giran y saltan briznas), o.desde x (la franja más clara de
//     arena cortada que deja detrás). x, y = el suelo bajo la rueda; devuelve mano (la empuñadura) y rueda.
//   'tarta': la tarta-galeón (unos 40 px) en su plato: bizcocho con capas de nata y mermelada, ojos de buey de chocolate,
//     ribete de rosetas, velas de oblea en palillos y la guinda en la cofa; o.porciones n (cortadas desde proa, cada una a
//     un platito de o.platos [[x, y]…], o en fila delante), o.falta true (el último plato se queda siempre vacío, con
//     migas: r.hueco), o.cuchillo [x, y] (la punta; r.mano en el mango). x, y = el centro del plato; devuelve platos.
//   'cinta': la cinta métrica de costurera amarilla con rayitas y marcas rojas cada diez, de o.de [x, y] a o.a [x, y];
//     o.enreda 0–1 (bucles, con la cara de atrás más oscura). r.mano = o.de.
//   'trapo': el trapo arrugado (unos 13 px) con sus pliegues; o.frota (va y viene), o.negro 0–1 (se ennegrece a manchas
//     y suelta polvillo negro).
//   'linterna': la linterna de mano (cuerpo de goma, cabeza cromada, botón) y su haz con motas, que se apaga a pocos
//     pasos; o.luz 0–1, o.ang, o.alcance (px, unos 38), o.parpadea (se apaga y se enciende a trompicones), o.agua (haz
//     azulado). Devuelve haz (el final del haz) y encendida.
//   'caracola': la caracola rosada con su espira de nudos, las bandas, la boca de labio claro y el brillo que se pasea.
// Devuelve siempre { mano: [x, y], … }.
export function c_gag(R, x, y, t, o = {}) {
  const s = o.escala ?? 1, d = (o.dir ?? 1) < 0 ? -1 : 1, f = e_GAGS[o.que] ?? e_GAGS.catalejo;
  return f(R, x, y, t, o, s, d);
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
// pecio(R, t, o): EL PECIO DEL SAN JOSÉ, a unos 600 m, hoy. ES UNA TUMBA: con respeto, sin restos humanos ni nada
// morboso; el barco se ve como lo que es. LA LUZ: cada encuadre del fondo se pinta una vez «al foco» y cada fotograma se
// ilumina en seis niveles tramados según la luz que llega a cada píxel, así que lo que no alumbra un haz se adivina en la
// oscuridad y el agua honda nunca queda lisa (turbidez, partículas, la bruma que aclara junto al fondo). Los haces nunca
// entran en la barra del año ni en la esquina de Atom. Vida: la nieve marina que cae a tres velocidades y se enciende en
// los haces, una medusa roja que late, un calamar que pasa a chorros, un granadero junto al fondo, gambas rojas que saltan,
// gorgonias que se mecen y anémonas que mueven los tentáculos, y los DESTELLOS DEL ORO (cruces de luz que se encienden
// y se apagan en las monedas, también en lo oscuro); con robot, el sedimento que levanta al pasar.
// o.luz 'focos' (por omisión: los dos conos de luz blanca del robot, desde arriba a la izquierda, que barren despacio el
// pecio) | 'tenue' (el cierre: azul muy bajo y quieto, con una claridad que baja de arriba; se adivinan las formas y
// brillan las monedas) | 'oscuro' (el gag del pez linterna: casi negro). o.luces [[x, y, r, I?]…]: charcos de luz que pone
// la escena y que alumbran el pecio de verdad (la linterna de Atom, el farolito de c_pezLinterna, que pinta la escena; I
// por omisión 1). o.robot 'torpedo' (2015) | 'rov' (2022) | null: el decorado pinta el robot (c_robot) en r.robot y los
// conos salen de él. o.flores 0–1: siete FLORES BLANCAS que bajan despacio desde arriba, girando y meciéndose, y se posan
// junto al cañón en r.flores (el cierre).
// o.encuadre:
//   'pecio' (por omisión): cámara 'general': EL PECIO EN EL FONDO: la bruma del fondo en y ≈ 100 con bultos lejanos; el
//     CASCO de madera negra de perfil (x 22–300, enterrado hasta y 147, lo alto en y ≈ 96–112), con la popa y su GALERÍA
//     de ventanas a la izquierda (x 24–56) y la proa con su espolón roto a la derecha, el arrufo, las tracas, las dos
//     cintas, las dos baterías de PORTAS (alguna con su cañón asomando o la tapa colgando), los tocones de la mesana
//     (x ≈ 69) y del trinquete (x ≈ 244) con jarcia podrida, la regala comida con el polvo de sedimento en lo alto, las
//     CUADERNAS como costillas donde faltan tablas; PARTIDO EN DOS junto al palo mayor (el hueco en x 146–178, con
//     astillas, maderos, dos botijas y un montoncito de oro) y EL PALO MAYOR CAÍDO de través, con sus zunchos y la cofa
//     (de 132, 115 a 200, 154). Delante, en el sedimento con ondas: DOS CAÑONES DE BRONCE con pátina (c_canon 'pecio'),
//     uno con el delfín a la izquierda (x 50–122, y 146–162) y otro con el delfín a la derecha (x 198–282, y 150–168),
//     MONTONES DE MONEDAS DE ORO (126, 167; 186, 171; 258, 152) y monedas sueltas, dos TERRONES DE PLATA NEGRA, la TAZA
//     CHINA entera (160, 174) y otra pequeña (72, 174), tres platos, botijas, el ANCLA apoyada en la proa (de 294, 110 a
//     278, 150), cabos podridos, esponjas de cristal, corales blandos, una gorgonia blanca y otra rosada. Suelo y 158;
//     libre x 20–260 (Atom, luciérnaga, flota por encima en y 100–130); el robot en r.robot ≈ (66, 58).
//     Cámara 'cerca': EL CAÑÓN CON SU DELFÍN (otra composición, la de la miniatura de cerca): EL CAÑÓN a escala 2 con la
//     boca a la izquierda (r.boca ≈ 94, 136, junto a Atom) y EL DELFÍN DEL CASCABEL a la derecha (r.delfin ≈ 227, 119),
//     medio enterrado en el sedimento con ondas grandes (x 92–246, y 112–146); detrás, el costado roto del casco que se
//     alza a la derecha (x 134–320, y 52–128) con sus cuadernas al aire, sus portas y una gorgonia; a la derecha un COFRE
//     podrido reventado que derrama MONEDAS DE ORO hacia delante (x 250–310, y 120–178); la TAZA CHINA a escala 2,4 de pie
//     bajo el delfín (196, 166), un terrón de plata negra (128, 164), un plato de canto (224, 158), maderos y una botija.
//     Los focos entran de arriba a la izquierda sobre el cañón; suelo y 150 (Atom con su linterna, libre x 20–90; el pez
//     linterna llega por la derecha, x 250–300, y 100–120; con o.luz 'oscuro' y o.luces, lo que alumbran se ve).
//   'corte': EL PRIMER PLANO DEL VÍDEO Y LA MINIATURA: un CORTE VERTICAL del mar. Cámara 'general': arriba, el CIELO DE LA
//     MAÑANA tramado con su sol (232, 20), nubes de tres tonos a tres velocidades, gaviotas y la costa de Barú con
//     palmeras a la izquierda; la SUPERFICIE en y 36 con olitas, espuma y el envés que espejea; CUATRO BARCAS (c_bote
//     o.epoca 'hoy', escala 0.9, con o.bandera 'colombia', 'espana', 'empresa' y 'andino', en x 60, 120, 190 y 250, las
//     dos de la izquierda mirando a la izquierda y las otras a la derecha: tiran hacia fuera) y, desde la popa de cada una,
//     una CUERDA tensa que baja oscureciéndose hasta el pecio (al cañón 100, 156; al hueco 146, 142; al oro 178, 164; al
//     oro 222, 154), con su nudo y su gancho; la COLUMNA DE AGUA de y 36 a y 90 que se oscurece por capas (turquesa,
//     azul, azul noche, casi negro) con los rayos de sol que se apagan y su vida (un banco de atunes arriba, un calamar
//     en medio, peces linterna con sus puntos de luz abajo); y abajo, de y 90 a 180, EL PECIO a oscuras bajo los focos
//     del robot (con la proa a la izquierda: otra cara que la de 'pecio'): el casco partido (x 16–304, hueco 136–166, palo
//     mayor caído de 186, 118 a 122, 156), EL CAÑÓN con su delfín a escala 1,25 (r.canon 104, 163; r.delfin ≈ 55, 152), EL
//     ORO (178, 170 el montón grande; 222, 158; 146, 146), LA TAZA CHINA a escala 2 (240, 174), plata negra, platos,
//     botijas, el ancla en la proa; una medusa roja. o.robot: 'torpedo' por omisión (sin cable: no se confunde con las
//     cuerdas), 'rov' o null (sin robot, los focos vienen de fuera, por la izquierda). o.tiran 0–1: las barcas se apartan
//     hacia fuera, cabecean, dejan estela, y las cuerdas pasan de colgar un poco a tensas y vibrando. o.cotas true: una
//     regla de profundidad a la izquierda con 200, 400 y 600. o.siglos 0–1 (sj-presa): sin barcas ni robot ni cuerdas;
//     las nubes corren (el tiempo pasa deprisa), por la superficie pasan dos veleros, dos vapores con su humo y por fin un
//     barco de hoy (que se queda hacia x 190), y el pecio, en luz tenue, se va cubriendo de sedimento fino de abajo arriba
//     hasta quedar casi enterrado; el oro deja de brillar pasado 0,6. Suelo y 158; libre x 20–260 (no es encuadre de
//     chibis de pie: Atom, luciérnaga, junto al pecio en y 110–140).
//     Cámara 'cerca': LA SUPERFICIE DE CERCA (otra composición): el cielo de la mañana hasta el horizonte (sol en 210, 34;
//     nubes; gaviotas), la costa de Barú con su manglar y sus palmeras a la izquierda y, muy lejos, las torres de
//     Cartagena (x 206–250) en la bruma; la línea del agua en y 96 con las CUATRO BARCAS grandes (c_bote escala 1,4 en
//     x 50, 125, 195 y 262, con sus banderitas), la sombra de cada casco bajo el agua y su CUERDA tensa que baja desde la
//     popa y se pierde hacia el fondo (convergen fuera de cuadro, abajo); bajo el agua, el azul que se oscurece con rayos
//     de luz, un banco de pececillos plateados, una medusa clara y burbujas. o.tiran como en la general. Suelo de las
//     barcas (el agua) y 96: los chibis van de pie o sentados en r.bancadas de c_bote.
//     Cámara 'bajada': EL CORTE EN ALTO, para el plano que BAJA por el agua (el gancho): un plano de 720 filas del que se
//     ve una ventana de 180; o.bajada 0–1 la baja de la superficie (0: el cielo del alba con el sol que asoma, la costa en
//     silueta y la superficie en calma en y 80, con dos matas de sargazo con sus pececillos) al pecio (1). Por el camino,
//     el agua del turquesa al negro con su vida a cada profundidad: rayos de sol, atunes, aguavivas, un banco de sardinas
//     que gira, una tortuga marina, un calamar, un sifonóforo con su cadena de luces, la medusa roja, peces hacha y peces
//     linterna, y la nieve marina. Con o.bajada 1: el fondo en y 110 y EL CAÑÓN con su delfín (r.canon ≈ 128, 146; el
//     delfín hacia 73, 138), el oro (186, 156 y 214, 160), un terrón, una botija y un plato bajo EL HAZ DE UN FOCO que
//     entra por arriba a la izquierda; suelo y 158 (en pantalla: r.suelo, r.agua y r.fondo se mueven con la bajada).
// pecioDelante(R, t, o): ver su cabecera, debajo de pecio.
// Devuelve { encuadre, camara, suelo, libre, y según el encuadre: delfin [x, y], delfines, canones [[x, y]…] (los centros),
// canon [x, y], boca [x, y], cascabel [x, y], monedas [[x, y]…], taza [x, y], terron [x, y], hueco [x0, x1], robot [x, y],
// flores [[x, y]…] (dónde se posan), barcas [[x, agua]…], botes [{ x, agua, dir, bandera, escala }…] (para repintar la
// borda de c_bote encima de quien se siente dentro), cuerdas [[x, y]…] (dónde acaban), agua (y de la superficie), fondo
// (y del fondo), zona (y donde empieza el pecio en el corte general), bajada }.
// Modelo: fondo() de ak-comun.js (el pecio de Anticitera a 50 m: aquí, más hondo y más oscuro, sin posidonia).
export function pecio(R, t, o = {}) {
  const cam = o.camara ?? 'general';
  if (o.encuadre === 'corte') return cam === 'cerca' ? f_corteCerca(R, t, o) : cam === 'bajada' ? f_bajada(R, t, o) : f_corteGeneral(R, t, o);
  return cam === 'cerca' ? f_pecioCerca(R, t, o) : f_pecioGeneral(R, t, o);
}
// pecioDelante(R, t, o): en 'pecio' general, un montículo de sedimento con una esponja de cristal abajo a la izquierda
// (x 0–46, y 163–180) y una roca con su gorgonia blanca que se mece y dos anémonas abajo a la derecha (x 284–320,
// y 140–180), y partículas grandes y desenfocadas cerca de la cámara; en 'pecio' cerca, un madero del casco caído abajo a
// la izquierda (x 0–28, y 160–180) y partículas grandes; en 'corte' general, partículas grandes en la zona del pecio; en
// 'corte' cerca y bajada, nada. Con la misma o.luz (y o.siglos) que pecio: se oscurece igual. LLAMA A pecioDelante
// DESPUÉS DE LOS ACTORES.
export function pecioDelante(R, t, o = {}) {
  const modo = f_modo(o), cam = o.camara ?? 'general', dk = (c, k = 0.25) => f_dk(c, k, modo);
  if (o.encuadre === 'corte') { if (cam === 'general') f_motasGrandes(R, t, 5, 100, 180, dk); return {}; }
  if (cam === 'cerca') {
    R.poligono([[0, 160], [22, 168], [28, 180], [0, 180]], (x, y) => dk(f_tono(F_.MAD, 3 - (y - 160) / 8 + (f_ruido(x / 6, y, 7) - 0.5), x, y), 0.3));
    R.linea(0, 160, 22, 168, dk(F_.SED[3], 0.4)); R.linea(0, 161, 22, 169, dk(F_.MAD[4], 0.3));
    f_motasGrandes(R, t, 7, 0, 180, dk); return {};
  }
  R.poligono([[0, 166], [10, 163], [24, 165], [40, 172], [46, 180], [0, 180]], (x, y) => dk(f_tono(F_.SED, 2.6 - (y - 163) / 9 + (f_ruido(x / 4, y / 2, 8) - 0.5) * 0.9, x, y), 0.35));
  R.linea(10, 163, 24, 165, dk(F_.SED[4], 0.4));
  f_cristal(R, 16, 167, 1.3, (c) => dk(c, 0.3));
  R.poligono([[284, 180], [288, 160], [300, 152], [314, 154], [320, 158], [320, 180]], (x, y) => dk(f_tono(F_.ROCA, 3 - (y - 152) / 10 + (f_ruido(x / 4, y / 3, 9) - 0.5) * 1.2, x, y), 0.3));
  R.linea(288, 160, 300, 152, dk(F_.ROCA[5], 0.4)); R.linea(300, 152, 314, 154, dk(F_.ROCA[5], 0.4));
  f_gorgonia(R, 304, 154, t, 14, (c) => dk(c, 0.35), F_.gorg);
  for (const [x, y] of [[292, 162], [312, 160]]) f_anemona(R, x, y, t, (c) => dk(c, 0.35));
  f_motasGrandes(R, t, 7, 0, 180, dk);
  return {};
}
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
// fondoMar(R, t, o): EL FONDO DEL CARIBE PROFUNDO SIN EL PECIO (la búsqueda). Vida en todos: la nieve marina que cae a
// tres velocidades, peces de fondo, cangrejitos, estrellas quebradizas que mueven los brazos.
// o.encuadre:
//   'franjas' (por omisión): A 600 m, LA LLANURA DE SEDIMENTO que el robot barre con su sonar (la pausa del sonar).
//     Cámara 'general': vista en oblicuo desde arriba: el agua casi negra con la BRUMA azul del fondo en y ≈ 62 y unos
//     bultos lejanos; el sedimento gris azulado con ONDAS en perspectiva (más anchas cuanto más cerca) hasta abajo,
//     montículos con agujeros de gusanos y rastros, piedras sueltas, una RED VIEJA enganchada en una piedra (x 76–110,
//     y 110–126) con su flotador, la ROCA GRANDE (x 186–214, y 126–145, su pie en 200, 143), dos pepinos de mar, un pez
//     trípode de pie sobre sus aletas (x ≈ 96, y 136), un granadero que pasa, gambas y estrellas quebradizas.
//     o.franjas 0–1: el fondo se marca en SIETE FRANJAS horizontales alternas claras y oscuras (con su rayado fino, como un
//     césped recién cortado) que se completan de la del fondo (y 95–98) a la de delante (y 151–180), cada una en un
//     sentido; la franja de la roca (y 131–151) va de izquierda a derecha. o.robot (true o 0–1; true sigue a o.franjas):
//     EL ROBOT TORPEDO (c_robot, más pequeño cuanto más lejos) va y viene franja a franja, a unos metros del fondo, con su
//     CHARCO DE LUZ en el sedimento y sus dos haces (con o.luz 'foco'). o.sonar true: los pulsos (arcos finos) que salen
//     hacia los dos lados y vuelven, en perspectiva. Detrás de la roca, LA SOMBRA ACÚSTICA: una cuña negra y larga hacia la
//     derecha (x 210–306, y 135–145), como la de un árbol al atardecer, que el robot «pinta» al pasar por la franja de la
//     roca (o.sombra 0–1 o true la fuerza). o.franjaAtom [x0, x1]: la franja clara que deja el cortacésped de Atom en su
//     suelo (y 146–155). Suelo y 150 (Atom con el cortacésped, c_gag 'cortacesped'); libre x 20–180 y 230–270.
//     Cámara 'cerca': A RAS DEL FONDO: la bruma baja (y ≈ 84) con las franjas que se pierden al fondo (y 86–118), las
//     ondas de arena muy de cerca, la ROCA GRANDE en primer término a la izquierda (x 12–112, y 92–160) con su esponja, su
//     anémona y su cangrejito, iluminada por un haz bajo que entra por la izquierda, y su SOMBRA LARGA y negra que cruza
//     el cuadro hacia la derecha (x 100–320, y 142–162; o.sombra 0–1 la alarga); una estrella quebradiza (x ≈ 236,
//     y 168), un pepino de mar que repta (x ≈ 150–190, y 174) y una gamba que salta (x ≈ 284, y 152); suelo y 160 (Atom,
//     libre x 120–280; o.franjaAtom, la franja del cortacésped en y 155–166).
//   'somero': A UNOS 200 m, LAS COORDENADAS DE 1982 (lo que Colombia dice que hay allí). Cámara 'general': un fondo de roca
//     más claro con manchas de arena, todavía con una luz azul débil que baja en rayos; rocas con algas rojas, esponjas de
//     barril, gorgonias moradas y amarillas que se mecen, un mero que vigila, un banco de tres colas rosadas, un pez león,
//     y LA CESTA DE DRAGADO de 1981 abandonada (una jaula de acero oxidado con su malla de anillas, unos 44 × 30 px,
//     medio volcada y medio enterrada, la boca a la derecha con sus brazos y la argolla, la CADENA ROTA que se arrastra
//     por el fondo, una esponja amarilla que crece dentro y dos cangrejos; su centro en 170, 140, su pie en y 152); NADA
//     DE GALEÓN. o.rov true (o 0–1: dónde va, de izquierda a derecha): UN ROV de la Armada pasa con su foco (c_robot
//     'rov', con su charco de luz). Suelo y 156; libre x 20–140. Cámara 'cerca': LA CESTA DE CERCA (otra composición):
//     la cesta a escala 3 llena el centro (x 96–250, y 66–164) con su óxido, las anillas y la boca, la cadena rota en
//     primer plano, un cangrejo que sale por la malla y vuelve a entrar, un pez que asoma por detrás, algas rojas en los
//     barrotes, la roca detrás a la derecha y el azul que sube hacia la luz; suelo y 160 (libre x 20–90).
// o.luz 'foco' (por omisión: el foco del robot donde lo hay; el fondo, en penumbra azul) | 'tenue' (todo más oscuro).
// fondoMarDelante(R, t, o): lo de delante de los actores: en 'franjas' general, un montículo de sedimento con una
// estrella abajo a la izquierda (x 0–34, y 168–180) y partículas grandes; en 'franjas' cerca, granos y partículas grandes;
// en 'somero' general, una gorgonia y unas algas rojas en las esquinas de abajo (x 0–26 y 296–320); en 'somero' cerca, el
// último eslabón de la cadena rota abajo a la izquierda (x 0–40, y 166–180). LLAMA A fondoMarDelante DESPUÉS DE LOS ACTORES.
// Devuelve { encuadre, camara, suelo, libre, roca [x, y] (el pie de la roca), sombra [x0, x1, y], robot [x, y] (dónde
// está ahora), franjas [[y0, y1]…] (las siete, de la del fondo a la de delante), cesta [x, y] (el centro de la cesta),
// cestaCaja [x0, y0, x1, y1], cadena [x, y] (el eslabón roto), rov [x, y] }.
export function fondoMar(R, t, o = {}) {
  const cam = o.camara === 'cerca' ? 'cerca' : 'general';
  if (o.encuadre === 'somero') return cam === 'cerca' ? f_cestaCerca(R, t, o) : f_somero(R, t, o);
  return cam === 'cerca' ? f_rasFondo(R, t, o) : f_franjas(R, t, o);
}
// c_canon(R, x, y, t, o): EL CAÑÓN DE BRONCE ESPAÑOL del San José (unos 70 px de largo a escala 1, unas 2,5 t; x, y = el
// centro del tubo, sin el cascabel). De perfil: el tubo con su culata y sus tres cuerpos (primer refuerzo, segundo refuerzo
// y caña) separados por molduras de anillos, el brocal de la boca con su ánima oscura, el fogón arriba junto a la culata,
// el muñón (un disco con su cara) y, desde la escala 1,5, el escudo en relieve (sin letras). Y EL DELFÍN DEL CASCABEL
// (la tabla de decorados del guion: los delfines van en el cascabel, el remate de atrás [Probable: SM2]): tras el cuello
// del cascabel, un delfín arqueado con su hocico, el ojo, la aleta dorsal, la pectoral y la cola con sus dos lóbulos,
// con su contorno propio para que se lea a 320 × 180 (es lo que identificó el barco).
// o.estado 'nuevo' (por omisión: bronce dorado y brillante, sobre su CUREÑA de madera roja de cuatro ruedas, con la
// gualdera de delante que tapa la mitad baja del tubo, la sobremuñonera de hierro, pernos y la cuña bajo la culata; en el
// galeón) | 'pecio' (verde de PÁTINA con polvo de sedimento gris en lo alto, concreciones que asoman del perfil y una
// anémona encima; o.enterrado 0–1 lo hunde en un montón de sedimento con ondas; el delfín, algo más limpio, se sigue
// leyendo) | 'tanque' (limpio a medias: de la boca a la mitad, bronce; el resto, pátina con la línea irregular de la
// limpieza; burbujitas que suben del lomo). o.escala (1 | 2 en la cámara cerca del pecio), o.ang (radianes, el tubo
// girado alrededor de x, y; la cureña solo con ang ≈ 0), o.dir (1: la boca a la derecha; −1: a la izquierda),
// o.brillo 0–1 (cuando la luz le da: un destello en diagonal recorre el bronce del cascabel a la boca), o.fogonazo 0–1
// (en cubierta: el destello en la boca y las bocanadas de humo que salen hacia delante y se abren). Se puede pintar en un
// búfer fijo con t = 0 (así lo pinta pecio). Devuelve { delfin [x, y] (el lomo del delfín), boca [x, y], cascabel [x, y],
// muñon [x, y], lomo (y de lo alto del tubo en el centro) }.
export function c_canon(R, x, y, t, o = {}) {
  const s = o.escala ?? 1, d = (o.dir ?? 1) < 0 ? -1 : 1, ang = o.ang ?? 0, est = o.estado ?? 'nuevo', ent = Math.max(0, Math.min(1, o.enterrado ?? 0));
  const Lt = 56 * s, cs = Math.cos(ang), sn = Math.sin(ang), sem = Math.round(x * 7 + y * 13) % 97;
  // de local (u a lo largo del tubo desde la culata hacia la boca, v hacia abajo) a la pantalla, y al revés
  const P = (u, v) => { const lx = (u - Lt / 2) * d; return [x + lx * cs - v * sn, y + lx * sn + v * cs]; };
  const loc = (X, Y) => { const dx = X - x, dy = Y - y; return [(dx * cs + dy * sn) * d + Lt / 2, -dx * sn + dy * cs]; };
  // la paleta del estado: la rampa del metal (6 tonos) y la del delfín
  const RM = est === 'nuevo' ? F_.BRO : F_.PAT, cont = est === 'nuevo' ? F_.broK : F_.patK;
  // el radio del tubo a lo largo (escala 1) y las molduras (ranura oscura y canto claro)
  const rad = (u) => { u /= s; let r;
    if (u < 1.6) r = 4.9; else if (u < 19) r = 4.5 - (u - 1.6) * 0.012; else if (u < 20.6) r = 4.85; else if (u < 33) r = 4.05 - (u - 20.6) * 0.014;
    else if (u < 34.3) r = 4.35; else if (u < 50.4) r = 3.65 - (u - 34.3) * 0.031; else if (u < 53.4) r = 3.15 + (u - 50.4) * 0.25; else r = 4.35;
    return r * s; };
  const ANI = [1.6, 2.5, 19, 20.6, 33, 34.3, 50.4, 53.4, 54.6];
  // el delfín (escala 1, a la izquierda de la culata: u < 0): la espina del hocico a la cola, su grosor y las aletas
  const sd = s * (s < 1.5 ? 1.2 : 1);   // el delfín, algo mayor a escala pequeña para que se lea
  const ESP = [[-2.6, -1.9], [-4.3, -4.5], [-7.0, -7.0], [-10.4, -7.6], [-13.4, -5.6], [-14.8, -2.4], [-14.4, 0.6]].map(([a, b]) => [a * sd, b * sd]);
  const GR = [0.8, 1.7, 2.3, 2.2, 1.7, 1.1, 0.8].map((w) => w * sd);
  const aleta = [[-7.6 * sd, -8.6 * sd], [-10.4 * sd, -8.9 * sd], [-11.6 * sd, -11.8 * sd]];   // la dorsal, barrida hacia la cola
  const pect = [[-5.4 * sd, -3.6 * sd], [-6.8 * sd, -3.0 * sd], [-7.6 * sd, -0.9 * sd]];        // la pectoral, hacia abajo
  const lob = [[[-14.4 * sd, 0.2 * sd], [-17.4 * sd, 0.6 * sd], [-15.6 * sd, 2.3 * sd]], [[-14.4 * sd, 0.2 * sd], [-11.6 * sd, 1.0 * sd], [-13.2 * sd, 2.6 * sd]]];
  const enTri = (u, v, [[ax, ay], [bx, by], [cx2, cy2]]) => { const d1 = (u - bx) * (ay - by) - (ax - bx) * (v - by), d2 = (u - cx2) * (by - cy2) - (bx - cx2) * (v - cy2), d3 = (u - ax) * (cy2 - ay) - (cx2 - ax) * (v - ay); return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0)); };
  const delfin = (u, v) => {   // [distancia relativa al borde (0 centro, 1 borde), lado (−1 lomo, 1 vientre), parte 0–1] o null
    let best = null;
    for (let i = 0; i + 1 < ESP.length; i++) { const [ax, ay] = ESP[i], [bx, by] = ESP[i + 1], vx = bx - ax, vy = by - ay, q = Math.max(0, Math.min(1, ((u - ax) * vx + (v - ay) * vy) / (vx * vx + vy * vy)));
      const px = ax + vx * q, py = ay + vy * q, dd = Math.hypot(u - px, v - py), w = GR[i] + (GR[i + 1] - GR[i]) * q;
      if (dd <= w && (!best || dd / w < best[0])) best = [dd / w, Math.sign((u - px) * vy - (v - py) * vx) || 1, (i + q) / (ESP.length - 1)]; }
    return best;
  };
  // la caja local y la máscara (parte, tono) píxel a píxel
  const U0 = -19 * sd, U1 = Lt + 2 * s, V0 = -13 * sd, V1 = 6.5 * s + ent * 3 * s;
  const W = [P(U0, V0), P(U1, V0), P(U0, V1), P(U1, V1)];
  const X0 = Math.floor(Math.min(...W.map((p) => p[0])) - 6 * s), X1 = Math.ceil(Math.max(...W.map((p) => p[0])) + 6 * s), Y0 = Math.floor(Math.min(...W.map((p) => p[1]))) - 1, Y1 = Math.ceil(Math.max(...W.map((p) => p[1]))) + 2;
  const ww = X1 - X0 + 1, hh = Y1 - Y0 + 1, M = new Int32Array(ww * hh), PT = new Uint8Array(ww * hh);   // M: color + 1 (0 vacío)
  const ponM = (X, Y, c, p) => { const i = (Y - Y0) * ww + (X - X0); M[i] = c + 1; PT[i] = p; };
  const BS = est === 'nuevo' ? 0 : 1;
  const brillo = o.brillo > 0 && o.brillo < 1 ? -10 * s + o.brillo * (Lt + 22 * s) : null;
  const vEnt = (u) => (1 - 2 * ent) * 4.6 * s + (f_ruido(u / (5 * s), 3, sem) - 0.5) * 2.2 * s;   // la línea del sedimento
  for (let Y = Y0; Y <= Y1; Y++) for (let X = X0; X <= X1; X++) {
    const [u, v] = loc(X + 0.5, Y + 0.5), hv = h(X, Y, sem);
    let f = null, parte = 0, metal = true;
    const r = u >= 0 && u <= Lt ? rad(u) : 0;
    if (u >= 0 && u <= Lt && Math.abs(v) <= r) {
      // el tubo: luz de arriba (y algo hacia nosotros), el reflejo alto y el rebote abajo; las molduras
      const n = v / r; parte = 1; f = 3.0 - 2.1 * n + (n > -0.66 && n < -0.36 ? 1.2 : 0) + (n > 0.82 ? 0.35 : 0);
      for (const a of ANI) { const du = u - a * s; if (du > -0.55 * s && du < 0.45 * s) f -= 1.5; else if (du >= 0.45 * s && du < 1.25 * s) f += 0.7; }
      if (u > Lt - 0.9 * s) { f = Math.abs(v) < 2.1 * s ? -1 : f + 0.6; if (Math.abs(v) < 2.1 * s) parte = 7; }   // la boca: el ánima oscura
      if (Math.abs(u - 4.2 * s) < 0.8 * s && n < -0.78) f = -0.5;                                         // el fogón
      if (s >= 1.5 && Math.abs(u - 27 * s) < 2.4 * s && v > -3.4 * s && v < -0.6 * s) f += ((u - 27 * s) / (2.4 * s)) ** 2 + ((v + 2 * s) / (1.4 * s)) ** 2 < 1 ? (v < -2 * s ? 1.0 : -0.6) : 0;   // el escudo
    } else if (u < 0 && u > -2.6 * s && Math.abs(v) <= 1.8 * s) { parte = 2; f = 2.6 - 1.6 * (v / (1.8 * s)); }   // el cuello del cascabel
    else if (u < 0) {
      const dl = delfin(u, v);
      if (dl) { parte = 3; f = 3.3 - dl[1] * dl[0] * 1.5 + (dl[0] > 0.72 && dl[1] < 0 ? 0.9 : 0); }
      else if (enTri(u, v, aleta)) { parte = 3; f = 2.6 + (v < -10 * s ? 0.8 : 0); }
      else if (enTri(u, v, pect)) { parte = 3; f = 1.8; }
      else if (enTri(u, v, lob[0]) || enTri(u, v, lob[1])) { parte = 3; f = 2.2 + (v < 1.2 * s ? 0.8 : 0); }
      // el ojo y la comisura de la boca
      if (parte === 3 && Math.hypot(u + 4.2 * sd, v + 5.0 * sd) < 0.75 * sd) f = -1;
      if (parte === 3 && s >= 1.5 && Math.abs(u + 3.4 * s) < 0.5 * s && Math.abs(v + 2.4 * s) < 0.4 * s) f = 0.4;
    }
    // el muñón: un disco de cara (con su borde) un poco por debajo del eje
    if (Math.hypot(u - 24.5 * s, v - 0.8 * s) <= 2.3 * s) { const q = Math.hypot(u - 24.5 * s, v - 0.8 * s) / (2.3 * s); parte = 4; f = q > 0.72 ? 1.2 : 3.6 - (v - 0.8 * s) / (2.3 * s) * 1.2; }
    // el sedimento que lo entierra (pecio): por debajo de la línea, y un montón a los lados
    if (BS && ent > 0) { const ve = vEnt(u), ancho = u > -16 * s && u < Lt + 2 * s;
      if (ancho && v > ve) { parte = 5; metal = false; } else if (!parte && v > ve - 1.5 * s && u > -22 * s && u < Lt + 6 * s && v < 5.5 * s + ent * 3 * s) { const m = Math.min(u + 22 * s, Lt + 6 * s - u) / (6 * s); if (v > ve + (1 - Math.min(1, m)) * 4 * s) { parte = 5; metal = false; } } }
    if (!parte) continue;
    if (!metal) { const fa = (Y + 1.6 * Math.sin(X * 0.4)) / (2.2 * s), fr = fa - Math.floor(fa); ponM(X, Y, f_tono(F_.SED, 2.6 + (fr < 0.3 ? -0.7 : fr < 0.55 ? 0.6 : 0) + (hv - 0.5) * 0.8, X, Y), 5); continue; }
    // el destello que recorre el bronce
    if (brillo != null && Math.abs(u - brillo + v * 0.5) < 0.9 * s) f += 2;
    let c;
    if (est === 'pecio') {
      // la pátina con su moteado; el polvo de sedimento en lo alto; concreciones claras; el delfín, más limpio
      f += (f_ruido(X / 3, Y / 3, sem + 4) - 0.5) * 1.1 + (parte === 3 ? 0.5 : 0);
      c = f_tono(RM, f, X, Y);
      const alto = parte === 1 ? v / rad(Math.max(0, Math.min(Lt, u))) : (parte === 3 ? -0.2 : 0);
      if (parte !== 7 && alto < -0.45 && f_ruido(X / 2.5, Y / 2, sem + 5) > (parte === 3 ? 0.62 : 0.42)) c = f_tono(F_.SED, 3.4 + (hv - 0.5), X, Y);
      if (parte !== 7 && hv > 0.965) c = F_.concL;
    } else if (est === 'tanque') {
      const limpio = u > Lt * 0.46 + (f_ruido(v / (2 * s), u / (12 * s), sem + 6) - 0.5) * 10 * s;
      f += (f_ruido(X / 3, Y / 3, sem + 4) - 0.5) * (limpio ? 0.4 : 1.0);
      c = f_tono(limpio ? F_.BRO : RM, f, X, Y);
    } else c = f_tono(RM, f, X, Y);
    if (parte === 7) c = est === 'nuevo' ? F_.broK : F_.patK;
    ponM(X, Y, c, parte);
  }
  // las concreciones que asoman del perfil (pecio): bultitos claros por encima del lomo
  if (est === 'pecio') for (let k = 0; k < 6 + 3 * s; k++) { const u = (h(k, sem, 41) * 1.05 - 0.02) * Lt, [X, Y] = P(u, -rad(Math.max(0, Math.min(Lt, u))) - 0.6 * s).map(Math.round); if (X >= X0 && X <= X1 && Y >= Y0 && Y <= Y1) { ponM(X, Y, h(k, 2, 41) > 0.5 ? F_.concL : F_.SED[3], 6); if (s >= 1.5 && X + 1 <= X1) ponM(X + 1, Y, F_.SED[2], 6); } }
  // a la pantalla: el contorno oscuro de un píxel alrededor y la raya que separa el delfín del metal de al lado
  const B = R.buf, CL = (X, Y) => (X < X0 || X > X1 || Y < Y0 || Y > Y1 ? 0 : M[(Y - Y0) * ww + (X - X0)]), PA = (X, Y) => (X < X0 || X > X1 || Y < Y0 || Y > Y1 ? 0 : PT[(Y - Y0) * ww + (X - X0)]);
  for (let Y = Y0; Y <= Y1; Y++) for (let X = X0; X <= X1; X++) {
    const c = CL(X, Y), p = PA(X, Y);
    if (c) { let col = c - 1; if (p === 3 && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([i, j]) => { const q = PA(X + i, Y + j); return q === 1 || q === 2 || q === 4; })) col = cont; R.pset(X, Y, col); continue; }
    if (CL(X + 1, Y) || CL(X - 1, Y) || CL(X, Y + 1) || CL(X, Y - 1)) { const q = PA(X + 1, Y) || PA(X - 1, Y) || PA(X, Y + 1) || PA(X, Y - 1); R.pset(X, Y, q === 5 ? F_.SED[0] : cont); }
  }
  // la anémona del pecio, encima de la caña (blanca y naranja, con los tentáculos que se mueven)
  if (est === 'pecio') { const [ax, ay] = P(41 * s, -rad(41 * s) - 0.8 * s).map(Math.round), n = s >= 1.5 ? 7 : 5;
    R.pset(ax, ay, F_.anem); R.pset(ax + 1, ay, F_.anemS); if (s >= 1.5) { R.pset(ax - 1, ay, F_.anemS); R.pset(ax, ay - 1, F_.anem); }
    for (let k = 0; k < n; k++) { const a = -Math.PI / 2 + (k - (n - 1) / 2) * 0.42 + Math.sin(t * 1.6 + k) * 0.18, L = (2 + (k & 1)) * (s >= 1.5 ? 1.6 : 1); R.pset(Math.round(ax + Math.cos(a) * L), Math.round(ay - 1 + Math.sin(a) * L), k % 2 ? F_.anemL : F_.anem); } }
  // la cureña (nuevo): la gualdera de delante con sus escalones, la cuña, las dos ruedas, pernos y la sobremuñonera
  if (est === 'nuevo' && Math.abs(ang) < 0.2 && o.cureña !== false) {
    const Q = (u, v) => P(u, v).map(Math.round), MR = F_.ROJO;
    const gu = [[-5, 4.6], [5, 4.6], [5, 2.6], [13, 2.6], [13, 0.4], [21.6, 0.4], [22.5, -1.3], [26.5, -1.3], [27.4, 0.4], [31, 0.4], [32.5, 9.2], [-5, 9.2]];
    R.poligono(gu.map(([u, v]) => P(u * s, v * s)), (X, Y) => { const [u, v] = loc(X + 0.5, Y + 0.5); return f_tono(MR, 2.4 - (v / s - 4) * 0.16 + (Math.abs(((v / s) * 3.1 + f_ruido(u / (6 * s), 0, 9) * 2) % 2) < 0.2 ? -0.8 : 0) + (h(X, Y, 3) - 0.5) * 0.5, X, Y); });
    for (let i = 0; i < gu.length; i++) { const a = P(gu[i][0] * s, gu[i][1] * s), b = P(gu[(i + 1) % gu.length][0] * s, gu[(i + 1) % gu.length][1] * s); R.linea(a[0], a[1], b[0], b[1], i < 10 && gu[i][1] < 9 && gu[(i + 1) % gu.length][1] < 9 ? MR[4] : F_.rojoK); }
    const [cx0, cy0] = Q(-6.5 * s, 3.4 * s), [cx1, cy1] = Q(-1 * s, 4.3 * s); R.poligono([[cx0, cy0], [cx1, cy0 - s], [cx1, cy1 + s], [cx0, cy1 + s]], MR[2]); R.linea(cx0, cy0, cx1, cy0 - s, MR[4]);   // la cuña
    for (const [u, rr] of [[1.8, 3.1], [26, 3.4]]) { const [wx, wy] = Q(u * s, 10.2 * s), r = rr * s;
      R.disco(wx, wy, r + 0.6, F_.rojoK); R.disco(wx, wy, r, (X, Y) => f_tono(MR, 2.6 - (Y - wy) / r * 0.9, X, Y)); R.anillo(wx, wy, r * 0.62, MR[1]); R.disco(wx, wy, Math.max(1, r * 0.28), F_.hierro); R.pset(wx - 1, wy - 1, F_.hierroL); }
    for (const [u, v] of [[0, 6.6], [8, 6.6], [16, 4.6], [29, 3.2], [29, 6.8]]) { const [px, py] = Q(u * s, v * s); R.pset(px, py, F_.hierro); if (s >= 1.5) R.pset(px + 1, py, F_.hierroL); }
    // el muñón en su muesca y la sobremuñonera de hierro que lo sujeta
    const [mx, my] = Q(24.5 * s, 0.8 * s), r = 2.3 * s; R.disco(mx, my, r + 0.5, F_.broK); R.disco(mx, my, r, (X, Y) => f_tono(F_.BRO, 3.6 - (Y - my) / r * 1.4, X, Y)); R.pset(mx - 1, my - 1, F_.BRO[5]);
    const [sa, sb] = [Q(22 * s, -2.6 * s), Q(27 * s, -2.6 * s)]; R.linea(sa[0], sa[1], sb[0], sb[1], F_.hierro); R.linea(sa[0], sa[1] + 1, sa[0], my, F_.hierro); R.linea(sb[0], sb[1] + 1, sb[0], my, F_.hierro); R.linea(sa[0], sa[1] - 1, sb[0], sb[1] - 1, F_.hierroL);
  }
  // las burbujas del tanque: suben del lomo, se mecen y revientan arriba
  if (est === 'tanque') for (let k = 0; k < 7 + 4 * s; k++) { const u = h(k, sem, 42) * Lt, ph = (t * (0.5 + h(k, 1, 42) * 0.4) + h(k, 2, 42)) % 1, [bx, by] = P(u, -rad(Math.max(0, Math.min(Lt, u))) - 1);
    const yy = Math.round(by - ph * 26 * s), xx = Math.round(bx + Math.sin(t * 3 + k) * 1.2 * ph * s), r = ph < 0.9 ? (k % 3 === 0 ? 1.4 : 0.8) * Math.max(1, s * 0.8) : 0;
    if (r > 1) { R.anillo(xx, yy, r, F_.burbuja); R.pset(xx - 1, yy - 1, F_.blanco); } else if (r > 0) R.pset(xx, yy, F_.burbuja); }
  // el fogonazo: el destello en la boca y las bocanadas de humo que salen hacia delante, se abren y se van
  if (o.fogonazo > 0 && o.fogonazo < 1) { const fg = o.fogonazo, [bx, by] = P(Lt + 1.5 * s, 0);
    if (fg < 0.35) { const r = (4 + fg * 22) * s * (1 - fg); R.disco(bx + d * r * 0.5, by, r, F_.fuegoL); R.disco(bx + d * r * 0.4, by, r * 0.6, F_.blanco);
      for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2 + 0.3, L = r * 1.7; R.linea(bx + d * r * 0.5, by, bx + d * r * 0.5 + Math.cos(a) * L, by + Math.sin(a) * L * 0.7, F_.fuego); } }
    for (let k = 0; k < 6; k++) { const q = Math.max(0, Math.min(1, (fg - 0.05 - k * 0.04) / 0.8)); if (q <= 0) continue; const [px, py] = P(Lt + (4 + q * 34 + k * 4) * s, (Math.sin(k * 2.1) * 3 - q * 6) * s), r = (2 + q * 6 + (k % 3)) * s * (1 - q * 0.3);
      R.disco(Math.round(px), Math.round(py) + 1, r, q > 0.6 ? F_.humoS : F_.humoS); R.disco(Math.round(px), Math.round(py), r * 0.9, q > 0.7 ? F_.humoS : F_.humo); R.disco(Math.round(px - r * 0.3), Math.round(py - r * 0.3), r * 0.45, F_.humoL); } }
  const rd = (p) => p.map(Math.round);
  return { delfin: rd(P(-9.5 * sd, -6.2 * sd)), boca: rd(P(Lt + s, 0)), cascabel: rd(P(-3 * s, 0)), muñon: rd(P(24.5 * s, 0.8 * s)), lomo: Math.round(P(Lt / 2, -rad(Lt / 2))[1]) };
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
export function buque(R, t, o = {}) {
  const enc = G_BUQUE[o.encuadre] ? o.encuadre : 'sumergible', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  const luz = g_LUZ[o.luz] ? o.luz : enc === 'cubierta' ? 'atardecer' : enc === 'pantallas' ? 'noche' : 'dia';
  let extra = {};
  if (enc === 'sumergible') extra = cam === 'cerca' ? g_subCerca(R, t, o) : g_subGeneral(R, t, o, luz);
  else if (enc === 'cubierta') extra = cam === 'cerca' ? g_cubiertaCerca(R, t, o, luz) : g_cubierta(R, t, o, luz);
  else extra = cam === 'cerca' ? g_pantallaCerca(R, t, o) : g_sala(R, t, o);
  return { encuadre: enc, camara: cam, luz, ...G_BUQUE[enc][cam], ...extra };
}
export function buqueDelante(R, t, o = {}) {
  const enc = G_BUQUE[o.encuadre] ? o.encuadre : 'sumergible', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  const luz = g_LUZ[o.luz] ? o.luz : enc === 'cubierta' ? 'atardecer' : enc === 'pantallas' ? 'noche' : 'dia';
  if (enc === 'sumergible') { if (cam === 'cerca') g_ojoDelante(R, t); else g_bordaPopa(R, g_tn(luz)); }
  else if (enc === 'cubierta') { if (cam === 'general') g_bolardo(R, t, g_tn(luz)); }
  else if (cam === 'general') g_consola(R, t); else g_consolaCerca(R, t);
}
// c_robot(R, x, y, t, o): LOS ROBOTS DE LA BÚSQUEDA (x, y = el centro). o.dir (1 mira a la derecha), o.escala, o.luz
// ('dia' por omisión | 'atardecer': lomo cálido y sombras moradas | 'noche' | 'agua': azulado, bajo el mar con luz |
// 'fondo': casi a oscuras, a 600 m, solo brillan sus propias luces). Todo con pset, linea, poligono y disco: respeta
// R.recorte (la escena puede recortarlo a una ventana o a la superficie del agua).
// o.tipo:
//   'torpedo' (por omisión): EL ROBOT AUTÓNOMO DE 2015 con forma de torpedo, 90 px de largo a escala 1 (tres chibis y
//     medio) y 14 de grueso: amarillo con el morro redondeado de tapa gris y su faja negra, juntas, el PANEL DEL SONAR
//     lateral (gris oscuro, a tramos), la cola que se estrecha con sus cuatro aletas y la hélice que gira (o.helice 0–1:
//     quieta, despacio o emborronada en un disco), la antena con su luz que parpadea, la argolla de izar arriba en medio,
//     el brillo del barniz. o.ang (radianes, gira en el sentido de las agujas del reloj). o.vista 'lado' (por omisión) |
//     'arriba' (desde arriba: los dos paneles del sonar a los costados, las aletas en cruz; para el «corta el césped»).
//     o.sonar 0–1: los pulsos del sonar, arcos de luz cian que salen hacia los dos lados (de lado, en abanico hacia abajo
//     a proa y a popa; desde arriba, a los dos costados) y los ecos ámbar que vuelven; 0,5 tenue, 1 lleno. o.focos: dos
//     haces de luz hacia abajo y adelante desde la panza. o.soporte: posado en su soporte de cubierta (cunas de goma,
//     bastidor amarillo, patas y sombra). o.gotea: recién sacado del agua: gotas que caen de la panza (o.caida, en px,
//     cuánto caen: hasta la cubierta o el mar) y el brillo mojado del lomo.
//   'rov': EL ROV DE 2022 (unos 44 × 36 px a escala 1): el bloque de flotación amarillo con sus juntas y las toberas de
//     las hélices verticales, el armazón de tubos blancos y naranjas con el equipo dentro (el depósito, la caja de
//     conexiones), los patines, dos hélices horizontales que giran atrás, la cámara en su cabeza giratoria, CUATRO FOCOS
//     delante con sus haces potentes (o.focos, por omisión true) y DOS BRAZOS que se mueven con sus pinzas; el cable
//     umbilical que sube hasta arriba y se mece (o.cable false lo quita).
//   'sub1981': EL SUMERGIBLE BLANCO DE 1981 (unos 60 × 36 px a escala 1): casco blanco redondeado con la franja azul, la
//     torreta naranja con su escotilla y la argolla del cable, el ojo de buey delante (cálido por dentro), dos focos bajo
//     el morro (o.focos: sus haces), los patines amarillos, el brazo plegado y la hélice en tobera que gira (o.helice).
// Devuelve { focos: [[x, y]…], morro [x, y], cola [x, y], tope [x, y] (la argolla o el cable), y según el tipo panel
// [x, y] (el centro del sonar), base (y de la cubierta bajo el soporte), ojo [cx, cy, r] (el del sub1981) }.
export function c_robot(R, x, y, t, o = {}) {
  if (o.tipo === 'rov') return g_rov(R, x, y, t, o);
  if (o.tipo === 'sub1981') return g_sub81(R, x, y, t, o);
  return g_torpedo(R, x, y, t, o);
}
// c_pezLinterna(R, x, y, t, o): EL PEZ DE LAS PROFUNDIDADES CON SU FAROLITO, el del gag (unos 24 px a escala 1; x, y = el
// centro del cuerpo): un rape abisal SIMPÁTICO, redondo y azul marino, con brillos azulados donde le da su luz, la tripa
// más clara, OJOS GRANDES con su chispa (parpadea de vez en cuando), un colorete, una sonrisa ancha con tres
// dientecitos, la aleta del lado que rema, la dorsal de tres espinas, la cola en abanico que ondea, puntitos de luz en el
// costado que titilan y LA CAÑA con su FAROLITO verde azulado que se balancea y alumbra alrededor con un halo tramado
// (aclara lo que haya detrás, así que alumbra de verdad el delfín, la arena o a Atom). o.luz 0–1 (el farolito se
// enciende: 0 apagado y mate, 1 con todo su halo; por omisión 1), o.nada 0–1 (rema más deprisa, se mece más y sube y
// baja), o.dir (1 mira a la derecha), o.escala. Devuelve { luz [x, y] (el farolito), ojo [x, y], boca [x, y] }.
export function c_pezLinterna(R, x, y, t, o = {}) {
  const s = o.escala ?? 1, d = (o.dir ?? 1) < 0 ? -1 : 1, l = Math.max(0, Math.min(1, o.luz ?? 1)), nada = o.nada ?? 0;
  const cy = y + Math.sin(t * (1.6 + nada * 2.4)) * (0.5 + nada) * s, cx = x, X = (u) => cx + u * s * d, Y = (v) => cy + v * s;
  const sway = Math.sin(t * 2.2) * 1.6, bxL = X(13 + sway * 0.4), byL = Y(-14 + Math.abs(sway) * 0.3), luzC = hex('#8afce0'), luzL = hex('#e8fff6');
  // el halo del farolito: aclara lo que hay alrededor (antes del cuerpo, que queda encima)
  if (l > 0) { const rH = 18 * s * (0.6 + 0.4 * l) * (1 + Math.sin(t * 5) * 0.04);
    for (let j = -rH; j <= rH; j++) for (let i = -rH; i <= rH; i++) { const dd = Math.hypot(i, j) / rH; if (dd > 1) continue; const Xp = Math.round(bxL + i), Yp = Math.round(byL + j), f = (1 - dd) ** 1.4 * l; if (f * 1.1 > g_bay(Xp, Yp) * 0.9 + 0.05) g_tine(R, Xp, Yp, luzC, 0.45 * f + 0.05); } }
  const T = ['#6a7cc0', '#46549a', '#323e78', '#232c58', '#151a38'].map(hex), tripa = hex('#5a6aa8'), tripaL = hex('#7a8ac4');
  // la cola en abanico que ondea y la dorsal de tres espinas
  const cola = Math.sin(t * (3 + nada * 4)) * 2.2;
  R.poligono([[X(-7), Y(-1)], [X(-14), Y(-6 + cola)], [X(-12), Y(cola * 0.5)], [X(-14), Y(6 + cola)], [X(-7), Y(2)]], T[4]);
  R.poligono([[X(-7.5), Y(-0.5)], [X(-13), Y(-5 + cola)], [X(-11.5), Y(cola * 0.5)], [X(-13), Y(5 + cola)], [X(-7.5), Y(1.5)]], T[2]);
  for (const v of [-3, 0, 3]) R.linea(X(-8), Y(0.5), X(-12.5), Y(v * 1.3 + cola), T[1]);
  for (const [u, h0] of [[-4, 4], [-1.5, 5], [1, 3.5]]) { R.linea(X(u), Y(-6.5), X(u - 1), Y(-6.5 - h0), T[4]); R.pset(Math.round(X(u - 1)), Math.round(Y(-6.5 - h0)), T[1]); }
  // el cuerpo redondo: azul marino, con la luz del farolito arriba y delante, la tripa clara y el contorno oscuro
  g_elipse(R, cx, cy, 9 * s, 8 * s, (nx, ny, px, py) => { const e = nx * nx + ny * ny; if (e > 0.82) return T[4]; let b = -nx * d * 0.45 - ny * 0.65 + (l * 0.25); if (ny > 0.35) return e > 0.6 ? T[3] : (ny > 0.62 ? tripa : tripaL);
    let c = T[Math.max(0, Math.min(3, Math.floor((0.6 - b) * 2.6 + g_bay(px, py) - 0.5)))]; if (l > 0 && nx * d > 0.1 && ny < -0.1 && (0.6 * l) > g_bay(px, py) + 0.2) c = g_mez(c, luzC, 0.3); return c; });
  // la boca: una sonrisa ancha con tres dientecitos
  const mx = X(5.5), my = Y(2.5);
  for (let i = 0; i <= 6; i++) { const u = i / 6, px = X(3 + u * 5.5), py = Y(2.2 + Math.sin(u * Math.PI) * 1.8 - u * 1.4); R.pset(Math.round(px), Math.round(py), hex('#0a0c1a')); if (i > 0 && i < 6) R.pset(Math.round(px), Math.round(py) - 1, hex('#5a2a4a')); }
  for (const [u, v] of [[4.5, 2.4], [6.5, 2.3], [8, 0.6]]) R.pset(Math.round(X(u)), Math.round(Y(v)), hex('#f4f8ff'));
  // el ojo grande con su chispa (y el parpadeo), el colorete y los puntitos de luz del costado
  const ex = X(3.2), ey = Y(-2.6), parp = (t % 3.7) < 0.12;
  if (parp) { R.linea(ex - 2.5 * s, ey, ex + 2.5 * s, ey, hex('#0a0c1a')); }
  else { R.disco(ex, ey, 2.9 * s, hex('#0a0c1a')); R.disco(ex, ey, 2.4 * s, hex('#f0f4ff')); R.disco(ex + 0.6 * s * d, ey + 0.2 * s, 1.6 * s, hex('#0a0c1a')); R.pset(Math.round(ex + 0.2 * s * d), Math.round(ey - 0.8 * s), hex('#ffffff')); if (s >= 1.5) R.pset(Math.round(ex + 1.2 * s * d), Math.round(ey + 0.8 * s), hex('#8a9ad0')); }
  R.pset(Math.round(X(1.2)), Math.round(Y(0.8)), hex('#c87aa8')); R.pset(Math.round(X(0.4)), Math.round(Y(0.8)), hex('#a86a98'));
  for (let k = 0; k < 5; k++) { const on = Math.sin(t * 3 + k * 1.7) > -0.2; R.pset(Math.round(X(-5 + k * 2.2)), Math.round(Y(4.4 - Math.abs(k - 2) * 0.4)), on ? luzC : T[2]); }
  // la aleta del costado, que rema
  const ar = Math.sin(t * (4 + nada * 6)) * 0.6; for (let k = -1; k <= 1; k++) { const a = Math.PI * 0.75 + k * 0.35 + ar; R.linea(X(-1), Y(2), X(-1) + Math.cos(a) * 4.5 * s * d, Y(2) + Math.sin(a) * 4.5 * s, k === 0 ? T[0] : T[1]); }
  // la caña y el farolito
  let px = X(3), py = Y(-7); for (let i = 1; i <= 10; i++) { const u = i / 10, qx = (1 - u) * (1 - u) * X(3) + 2 * u * (1 - u) * X(6) + u * u * bxL, qy = (1 - u) * (1 - u) * Y(-7) + 2 * u * (1 - u) * Y(-19) + u * u * byL; R.linea(px, py, qx, qy, T[1]); px = qx; py = qy; }
  const fl = 0.85 + Math.sin(t * 9) * 0.15 * l;
  R.disco(bxL, byL + 0.5 * s, 2.5 * s, l > 0 ? g_mez(luzC, hex('#2a8a7a'), 0.3) : hex('#24403e')); R.disco(bxL, byL, 1.7 * s, l > 0 ? (fl > 0.9 ? luzL : luzC) : hex('#3a5a56')); if (l > 0.3) R.pset(Math.round(bxL - 0.6 * s), Math.round(byL - 0.6 * s), hex('#ffffff'));
  return { luz: [Math.round(bxL), Math.round(byL)], ojo: [Math.round(ex), Math.round(ey)], boca: [Math.round(mx), Math.round(my)] };
}
// c_pecera(R, x, y, t, o): LA PECERA DE LA PAUSA DE LA LEY (x, y = el centro de la base, sobre la mesa; 64 × 48 px a
// escala 1, o.escala 1,5 o 2 en la cámara 'mesa' del estudio): una pecera de cristal con el canto verdoso, el marco negro
// arriba y abajo, dos reflejos en el cristal y otro que corre; dentro, el agua (por la que se ve, teñido, lo que hay
// detrás), la superficie con su menisco que tiembla, luces de agua (cáusticas) en la arena y en el agua, arena con
// guijarros de colores, un alga de tres tiras que se mece, una piedra, el difusor con su hilo de burbujas que suben y
// revientan, y un pececito naranja que va y viene; en la mesa, su sombra y la mancha de luz que tira el agua. o.barco
// true: dentro, LA MAQUETA DE NAVÍO DE GUERRA (casco de madera con la cinta ocre, dos filas de portas con sus cañoncitos,
// el castillo de popa con su farol, tres palos con las vergas y las velas aferradas, el bauprés y la jarcia) con su
// BANDERITA en el tope del mayor que SIGUE ONDEANDO dentro del agua como si hiciera viento (el gag); o.bandera 'espana'
// (por omisión) | 'borgona' | 'colombia'. o.entra 0–1: la maqueta baja desde encima de la pecera (de 0 a 0,3 por el
// aire), rompe la superficie con salpicaduras y anillos, se hunde soltando burbujas y se posa en la arena levantando una
// nube (de 0,85 a 1); sin o.entra, ya está posada. Devuelve { fondo [x, y] (dónde se posa), borde [x0, y0, x1, y1],
// superficie (y del agua), barco [x, y] (centro de la quilla), bandera [x, y] }.
export function c_pecera(R, x, y, t, o = {}) {
  const s = o.escala ?? 1, B = R.buf, X = (u) => Math.round(x + u * s), Y = (v) => Math.round(y - v * s), K = hex('#0c0e10');
  const x0 = X(-32), x1 = X(32), yTop = Y(48), ySup = Y(42), yFon = Y(4), yAre = Y(10);
  // la sombra en la mesa y la mancha de luz que tira el agua
  for (let yy = y + 1; yy <= y + Math.round(3 * s); yy++) for (let xx = X(-34); xx <= X(36); xx++) if ((xx + yy) & 1 || yy === y + 1) g_tine(R, xx, yy, hex('#1a100a'), 0.45);
  for (let yy = y - 1; yy <= y + Math.round(3 * s); yy++) for (let xx = X(33); xx <= X(48); xx++) { const w = Math.sin(xx * 0.7 / s + t * 2.4) + Math.sin(yy * 1.3 / s - t * 1.7); if (w > 0.9) g_tine(R, xx, yy, hex('#bff0e0'), 0.35); }
  // la arena con sus ondas y guijarros de colores, la piedra y el alga
  for (let yy = yAre; yy <= yFon; yy++) for (let xx = x0 + 1; xx < x1; xx++) { const top = yAre + Math.round((Math.sin(xx * 0.25 / s) + 1) * s * 0.8); if (yy < top) continue; const r = h(xx, yy, 5); R.pset(xx, yy, r > 0.92 ? [hex('#c85a4a'), hex('#4a7ac8'), hex('#f0f0e8'), hex('#5aa85a')][Math.floor(r * 100) % 4] : yy === top ? hex('#f4e0a8') : r > 0.5 ? hex('#d8c08a') : hex('#c4aa74')); }
  g_elipse(R, X(18), Y(9), 6 * s, 4 * s, (nx, ny) => (nx * nx + ny * ny > 0.75 ? hex('#3a3a40') : ny < -0.3 && nx < 0.2 ? hex('#9a9aa4') : ny > 0.3 ? hex('#4e4e58') : hex('#6e6e78')));
  for (let k = 0; k < 3; k++) { const bx = X(-24 + k * 3); let px = bx, py = Y(9); for (let j = 1; j <= 22 + k * 4; j++) { const qx = bx + Math.sin(t * 1.4 + j * 0.22 + k) * (j / 24) * 3 * s, qy = Y(9 + j); R.linea(px, py, qx, qy, k === 1 ? hex('#3a9a4a') : hex('#2a7a3a')); if (j % 4 === 0) R.pset(Math.round(qx) + 1, Math.round(qy), hex('#6aca6a')); px = qx; py = qy; } }
  // la maqueta del navío (antes del agua: lo que está dentro queda teñido)
  let barco = null, bandera = null; const ent = o.barco ? (o.entra == null ? 1 : Math.max(0, Math.min(1, o.entra))) : null;
  // el agua: tiñe lo que hay detrás (más azul cuanto más hondo), con luces de agua que se mueven
  for (let yy = ySup; yy < yFon; yy++) { const v = (yy - ySup) / (yFon - ySup), cA = g_mez(hex('#9adce8'), hex('#2a8aa8'), v);
    for (let xx = x0 + 1; xx < x1; xx++) { const i = yy * 320 + xx; if (xx < 0 || xx > 319 || yy < 0 || yy > 179) continue; let c = g_mez(B[i], cA, 0.42 + v * 0.1);
      const w = Math.sin((xx - x) * 0.35 / s + t * 2 + Math.sin((yy - y) * 0.3 / s + t)) + Math.sin((xx - x) * 0.13 / s - t * 1.3 + (yy - y) * 0.2 / s); if (w > 1.5) c = g_mez(c, hex('#ffffff'), 0.25); B[i] = c; } }
  for (let yy = yTop; yy < ySup; yy++) for (let xx = x0 + 1; xx < x1; xx++) if (xx >= 0 && xx < 320 && yy >= 0 && yy < 180) B[yy * 320 + xx] = g_mez(B[yy * 320 + xx], hex('#e8f8f8'), 0.1);
  // la maqueta del navío, encima del agua teñida y con un tinte suave en lo sumergido (así se lee)
  if (o.barco) { const e = ent < 0.85 ? ent / 0.85 : 1, ease = e * e * (3 - 2 * e), bx = x + Math.sin(ent * 9) * (1 - ent) * 2 * s, yb = lerp(y - 62 * s, y - 9.5 * s, ease); barco = [Math.round(bx), Math.round(yb)];
    const gx0 = Math.max(0, Math.round(bx - 20 * s)), gx1 = Math.min(319, Math.round(bx + 27 * s)), gy0 = Math.max(0, ySup + 1), gy1 = Math.min(179, Math.max(gy0, Math.round(yFon))), g = gy1 > gy0 ? g_guarda(R, gx0, gy0, gx1, gy1) : null;
    bandera = g_maqueta(R, bx, yb, s, t, o.bandera ?? 'espana', true); if (g) g_bajoAgua(R, g, hex('#5ab0c8'), 0.18, 0.004); }
  // la superficie: el menisco claro que tiembla y su sombra
  for (let xx = x0 + 1; xx < x1; xx++) { const w = Math.round(Math.sin(xx * 0.4 / s + t * 3) * 0.6 * s); R.pset(xx, ySup + w, hex('#e8fcff')); R.pset(xx, ySup + w + 1, hex('#7ac8dc')); }
  // la banderita, que sigue ondeando (encima del tinte: se lee clara)
  if (bandera && o.barco) g_banderaMaqueta(R, bandera[0], bandera[1], s, t, o.bandera ?? 'espana', bandera[1] > ySup ? 0.12 : 0);
  // el pececito naranja que va y viene
  { const fase = (t * 0.18) % 2, ida = fase < 1, u = ida ? fase : 2 - fase, fx = x + lerp(-24, 24, u) * s, fy = Y(26 + Math.sin(t * 1.7) * 3), dd = ida ? 1 : -1, c = hex('#f08a2a'), cS = hex('#b85a14');
    R.disco(fx, fy, 2 * s, c); R.disco(fx - dd * 0.6 * s, fy + 0.8 * s, 1.2 * s, cS); R.poligono([[fx - dd * 1.5 * s, fy], [fx - dd * 4.5 * s, fy - 2 * s], [fx - dd * 4.5 * s, fy + 2 * s]], c); R.pset(Math.round(fx + dd * 1 * s), Math.round(fy - 0.6 * s), hex('#0a0a0a')); }
  // el difusor y su hilo de burbujas
  R.poligono([[X(23), Y(6)], [X(27), Y(6)], [X(27), Y(8)], [X(23), Y(8)]], hex('#5a6a7a'));
  for (let k = 0; k < 7; k++) { const u = (t * 0.7 + k / 7) % 1, bx = X(25) + Math.sin(u * 12 + k) * 1.2 * s, by = lerp(Y(8), ySup + 1, u), r = (0.7 + u * 0.8) * s; R.anillo(bx, by, r + 0.5, hex('#e8fcff')); if (s > 1.2) R.pset(Math.round(bx - 0.4 * s), Math.round(by - 0.4 * s), hex('#ffffff')); }
  // la maqueta que entra: salpicaduras y anillos al romper la superficie, burbujas al hundirse y la nube al posarse
  if (o.barco && ent < 1) {
    const cruce = 0.3; if (ent > cruce - 0.02 && ent < cruce + 0.18) { const k = (ent - cruce + 0.02) / 0.2; for (let i = 0; i < 12; i++) { const a = Math.PI * (0.1 + 0.8 * h(i, 1, 63)), v = (8 + 10 * h(i, 2, 63)) * s; R.pset(Math.round(barco[0] + Math.cos(a) * v * k * 1.4), Math.round(ySup - Math.sin(a) * v * k + k * k * 14 * s), hex('#e8fcff')); }
      for (let a = 0; a < 6.3; a += 0.12) { const rr = (6 + k * 20) * s; R.pset(Math.round(barco[0] + Math.cos(a) * rr), Math.round(ySup + Math.sin(a) * rr * 0.12), hex('#ffffff')); } }
    if (ent > 0.35 && ent < 0.95) for (let i = 0; i < 6; i++) { const u = ((t * 0.9 + i / 6) % 1), bx = barco[0] + (h(i, 3, 63) - 0.5) * 30 * s, by = lerp(barco[1] - 6 * s, ySup + 1, u); if (by > ySup) R.anillo(bx, by, (0.8 + u) * s, hex('#e8fcff')); }
  }
  if (o.barco && ent >= 0.82 && ent < 1) { const k = Math.min(1, (ent - 0.82) / 0.18), q = 1 - k * 0.4;
    for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI, rr = (4 + k * 14) * s, px = barco[0] + Math.cos(a) * rr * (i % 2 ? 1 : -1) * 1.2, py = barco[1] - Math.sin(a) * rr * 0.35 - 1 * s;
      for (let j = -2; j <= 2; j++) for (let ii = -3; ii <= 3; ii++) { const Xp = Math.round(px + ii * s * 0.8), Yp = Math.round(py + j * s * 0.8); if ((1 - k) * 0.9 * q > g_bay(Xp, Yp) && Yp < yFon && Yp > ySup) g_tine(R, Xp, Yp, hex('#e8d8a8'), 0.6); } } }
  // el cristal: el canto verdoso de los lados, el marco negro arriba y abajo, y los reflejos
  for (let yy = yTop; yy <= y; yy++) { for (const [xx, c] of [[x0, hex('#2a5a4a')], [x0 + 1, hex('#7ac0a0')], [x1, hex('#2a5a4a')], [x1 - 1, hex('#5aa088')]]) if (xx >= 0 && xx < 320) R.pset(xx, yy, c); }
  R.poligono([[x0 - 1, yTop - 1], [x1 + 1, yTop - 1], [x1 + 1, yTop + Math.round(1.5 * s)], [x0 - 1, yTop + Math.round(1.5 * s)]], K); R.linea(x0, yTop - 1, x1, yTop - 1, hex('#3a3e44'));
  R.poligono([[x0 - 1, y - Math.round(3.5 * s)], [x1 + 1, y - Math.round(3.5 * s)], [x1 + 1, y + 0.5], [x0 - 1, y + 0.5]], K); R.linea(x0, y - Math.round(3.5 * s), x1, y - Math.round(3.5 * s), hex('#3a3e44'));
  for (const [u0, l0] of [[-27, 20], [-23, 12]]) for (let i = 0; i < l0 * s; i++) { const xx = X(u0) + Math.round(i * 0.5), yy = Y(44) + i; if (((i + (u0 & 1)) % 3) !== 2) g_tine(R, xx, yy, hex('#ffffff'), 0.55); }
  { const g = ((t * 0.25) % 1.6); if (g < 1) { const u = lerp(-28, 26, g); for (let i = 0; i < 10 * s; i++) g_tine(R, X(u) + Math.round(i * 0.4), Y(40) + i, hex('#ffffff'), 0.35); } }
  for (let yy = yTop + 2; yy < y - 4 * s; yy += 3) g_tine(R, x1 - 2, yy, hex('#ffffff'), 0.4);
  return { fondo: [x, Math.round(y - 9.5 * s)], borde: [x0, yTop, x1, y], superficie: ySup, barco, bandera };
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

// la trama de Bayer 4×4 (umbral 0–1 de cada píxel), el recorte a 0–1 y la curva suave
const e_B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

const e_bay = (x, y) => (e_B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16;

const e_lim = (u) => (u < 0 ? 0 : u > 1 ? 1 : u);

const e_suave = (u) => { u = e_lim(u); return u * u * (3 - 2 * u); };

// mezcla dos colores: a = 0 deja c, a = 1 da d
function e_mezcla(c, d, a) {
  const r = c & 255, g = (c >> 8) & 255, b = (c >> 16) & 255;
  return (0xff000000 | (Math.round(b + (((d >> 16) & 255) - b) * a) << 16) | (Math.round(g + (((d >> 8) & 255) - g) * a) << 8) | Math.round(r + ((d & 255) - r) * a)) >>> 0;
}

// oscurece o aclara el píxel que ya hay (con trama: solo donde el umbral de Bayer lo deja), para sombras y luces
function e_tine(R, x, y, c, a) { if (x < 0 || x > 319 || y < 0 || y > 179) return; R.pset(x, y, e_mezcla(R.pget(x, y), c, a)); }

// la capa fija de un decorado: se pinta una sola vez en un búfer aparte (lo transparente queda a 0) y se reutiliza
const e_capas = new Map();

function e_capa(R, clave, dibuja) {
  let b = e_capas.get(clave);
  if (!b) { b = R.nuevo(); const prev = R.usar(b); dibuja(); R.usar(prev); e_capas.set(clave, b); }
  return b;
}

// copia un búfer con huecos (0 = transparente) sobre lo que hay: una sola pasada
function e_calco(R, b) { const B = R.buf; for (let i = 0; i < 57600; i++) { const c = b[i]; if (c) B[i] = c; } }

// el tinte de la luz del día: 'dia' deja el color, 'atardecer' lo calienta y lo baja un poco, 'noche' lo hunde en azul
const e_TINTES = { atardecer: ['#ff8a3a', 0.22, '#2a1838', 0.14], noche: ['#0c1230', 0.64, null, 0] };

const e_tns = {};

function e_tn(luz) {
  if (e_tns[luz]) return e_tns[luz];
  const T = e_TINTES[luz], m = new Map();
  const f = !T ? (c) => c : (c) => { let r = m.get(c); if (r === undefined) { r = e_mezcla(c, hex(T[0]), T[1]); if (T[2]) r = e_mezcla(r, hex(T[2]), T[3]); m.set(c, r); } return r; };
  return (e_tns[luz] = f);
}

// los colores de a bordo: la obra (borda, castillo, cureñas) y la cubierta de tablas lavadas, [luz, cuerpo, sombra,
// junta]; los cabos, el hierro, el bronce, la lona y la ropa de los marineros
const e_P = pal({
  obraL: '#a8805a', obra: '#7e5838', obraS: '#5a3a22', obraJ: '#36220f',
  cubL: '#d6b892', cub: '#b2946c', cubS: '#8e7250', cubJ: '#5c4630',
  cab: '#9a7a4e', cabS: '#62482a', cabL: '#c8a676', jarcia: '#2e241c',
  hierro: '#34343c', hierroL: '#7a7a86', negro: '#16120e',
  bronceL: '#f0c470', bronce: '#c08a3c', bronceS: '#82582a', bronceD: '#4a3218',
  lonaL: '#f6eedc', lona: '#e6d8bc', lonaS: '#c4b494', lonaD: '#9a8a6c',
  pave: '#a8302a', paveS: '#6a1a18', paveL: '#d8584a',
  piel: '#e8b890', pielS: '#b07a58', pelo: '#2a1c14',
  gallina: '#f2eee2', gallinaS: '#c4bcac', gallo: '#c8762e', galloS: '#8a4a20', cresta: '#d8342a', pico: '#e8a830',
  cabra: '#ece4d4', cabraS: '#ab9f8a', cabraO: '#3a3026',
  farolL: '#fff2b0', farol: '#ffc860', farolS: '#e08a30',
});

const e_ROPAS = [['#b8302a', '#ece6d4', '#b8b0a0', '#6a5a44'], ['#2a4a8a', '#d8d0bc', '#a8a08e', '#4a4a5a'], ['#6a5a3a', '#c8b8a0', '#98887a', '#3a3a4a'], ['#3a3a42', '#e8dcc0', '#b8ac90', '#7a4a2a']].map((r) => r.map(hex));

// unas tablas horizontales con sus juntas de brea, testas escalonadas, cabillas y vetas: x0–x1, y0–y1, alto de cada
// tabla (o función de la fila, para la perspectiva), P = [luz, cuerpo, sombra, junta], sem
function e_tablas(R, x0, y0, x1, y1, alto, P, sem) {
  let y = y0, fila = 0;
  while (y <= y1) { const a = typeof alto === 'function' ? alto(y) : alto, yb = Math.min(y1, y + Math.max(1, Math.round(a)) - 1), off = Math.round(h(fila, 1, sem) * 60), largo = 46 + Math.round(h(fila, 2, sem) * 30);
    for (let yy = y; yy <= yb; yy++) for (let x = x0; x <= x1; x++) {
      const junta = yy === yb, testa = ((x - x0 + off) % largo) === 0, n = h(x >> 2, yy, sem + fila);
      let c = junta || testa ? P[3] : yy === y && a > 2 ? P[0] : n > 0.9 ? P[2] : n < 0.06 ? P[0] : P[1];
      if (!junta && !testa && Math.sin((x + off * 7) * 0.09 + yy * 1.7 + fila) > 0.93) c = P[2];
      if (((x - x0 + off) % largo) === 3 && yy === y + 1 && a > 2) c = P[3];
      R.pset(x, yy, c); }
    y = yb + 1; fila++; }
}

// el cielo tramado hasta el horizonte hor: bandas lisas con la transición en trama de Bayer (6 px), del cenit al
// horizonte; por debajo, el color del mar lejano (lo pisa el mar de cada fotograma)
const e_CIELO = {
  dia: ['#3a78c6', '#4c88d2', '#62a0de', '#82b6e6', '#a6caea', '#cadeea'],
  atardecer: ['#2a2c66', '#4a3a7c', '#8a4a7e', '#cc6478', '#ee8a5a', '#f8c070'],
  noche: ['#050818', '#080d22', '#0c132c', '#111a38', '#172244', '#1e2a50'],
};

function e_cieloFijo(R, luz, hor, y0 = 0) {
  const P = e_CIELO[luz].map(hex), n = P.length, hb = (hor - y0) / n;
  for (let y = 0; y < 180; y++) { const p = (y - y0) / hb, i = Math.max(0, Math.min(n - 1, Math.floor(p))), q = (p - i) * hb;
    for (let x = 0; x < 320; x++) { let c = P[i]; const b = e_bay(x, y);
      if (i + 1 < n && q > hb - 3 && b < e_lim((q - hb + 3) / 6)) c = P[i + 1]; else if (i > 0 && q < 3 && b < e_lim((3 - q) / 6)) c = P[i - 1];
      R.pset(x, y, c); } }
}

// una nube de tres tonos (sombra, cuerpo, luz) hecha de bolas: cx, cy el centro de la base, w el ancho
function e_nube(R, cx, cy, w, sem, c) {
  const n = 3 + Math.round(w / 12), bolas = [];
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n - 0.5, r = w * (0.13 + 0.17 * Math.cos(u * Math.PI) + 0.06 * h(i, sem, 311)); bolas.push([cx + u * w * 0.86, cy - r * 0.45 + (h(i, sem, 312) - 0.5) * w * 0.06, r]); }
  for (const [x, y, r] of bolas) R.disco(Math.round(x), Math.round(y + 1), Math.round(r), c[0]);
  for (const [x, y, r] of bolas) R.disco(Math.round(x), Math.round(y), Math.round(r), c[1]);
  for (const [x, y, r] of bolas) R.disco(Math.round(x - 1), Math.round(y - 2), Math.round(r * 0.66), c[2]);
  const yb = Math.round(cy + w * 0.08); R.linea(Math.round(cx - w * 0.46), yb, Math.round(cx + w * 0.46), yb, c[0]);
}

// las nubes en tres capas: las lejanas, pequeñas y lentas, junto al horizonte; las de en medio; las cercanas, grandes y
// más deprisa, arriba (por debajo de la barra del año); dy las sube y baja con el cabeceo
const e_NUBE = { dia: ['#a4bcda', '#dfe9f4', '#ffffff'], atardecer: ['#7a4472', '#e08070', '#ffc88a'], noche: ['#0e1430', '#1a2244', '#2a3458'] };

function e_nubes(R, t, hor, luz, dy = 0, viento = 1, ymin = 24) {
  const c = e_NUBE[luz].map(hex);
  for (let k = 0; k < 9; k++) {
    const capa = k < 4 ? 0 : k < 7 ? 1 : 2, w = [12, 24, 40][capa] + Math.round(h(k, 3, 701) * [8, 10, 16][capa]), v = [0.5, 1.3, 2.8][capa] * viento;
    const span = 360 + w * 2, x = ((h(k, 1, 701) * span - t * v) % span + span) % span - w - 20;
    const y = Math.round([hor - 5 - h(k, 2, 701) * 7, ymin + (hor - ymin) * (0.45 + h(k, 2, 701) * 0.2), ymin + 6 + h(k, 2, 701) * (hor - ymin) * 0.2][capa]) + dy;
    e_nube(R, Math.round(x), y, w, k, c);
  }
}

// el mar entre el horizonte hor y y1: la bruma del horizonte, el azul que se oscurece hacia nosotros por bandas
// tramadas, las crestas y los valles que corren con el viento y el camino de brillos del sol (o de la luna) en sx
const e_MAR = { dia: ['#bcd6e6', '#6a9cc6', '#3e78aa', '#285c90', '#e4f2fa', '#ffffff'], atardecer: ['#f0b484', '#8a6a8c', '#5c4a7a', '#3a3462', '#f4c08c', '#fff0c0'], noche: ['#26304e', '#121a36', '#0d142c', '#090e22', '#2c3862', '#b8c4e0'] };

function e_mar(R, t, hor, y1, luz, sx = null, x0 = 0, x1 = 319) {
  const P = e_MAR[luz].map(hex), B = R.buf;
  for (let y = Math.max(0, Math.round(hor)); y <= Math.min(179, y1); y++) {
    const d = (y - hor) / 40, f = y * 320, ph = y * 2.37, k = 0.16 + d * 0.05, g = Math.floor(t * 5);
    for (let x = x0; x <= x1; x++) {
      const b = e_bay(x, y);
      let c = y - hor < 1 ? P[0] : b < e_lim(d * 2.2) ? (b < e_lim(d * 1.2 - 0.25) ? P[3] : P[2]) : P[1];
      const w = Math.sin(x * k + t * 1.7 + ph) + 0.8 * Math.sin(x * 0.043 - t * 0.6 + ph * 0.4);
      if (w > 1.6 - d * 0.2) c = P[4]; else if (w < -1.62) c = P[3];
      if (sx != null) { const a = Math.abs(x - sx), an = 5 + (y - hor) * 1.3; if (a < an && h(x >> 1, y, g) > 0.62 + 0.3 * a / an) c = P[5]; }
      B[f + x] = c;
    }
  }
}

// un velero lejano: casco, tres palos con dos velas cuadras cada uno y la banderita; x el centro, yw la línea del agua,
// s la escala (1 = unos 16 px de alto), col = [casco, vela, velaS, bandera], hunde 0–1 (casco bajo el horizonte: solo
// asoman las velas, de arriba abajo), dir la proa
function e_velero(R, x, yw, s, t, col, dir = 1, k = 0, hunde = 0) {
  const b = Math.round(Math.sin(t * 1.3 + k) * 0.6 * s), L = 9 * s, hc = 2.6 * s, top0 = yw - hc - 13 * s;
  const tapa = Math.round(yw - (yw - top0) * hunde * 0.999);   // por debajo de tapa no se ve (el horizonte lo tapa)
  const pr = (px, py, c) => { if (py <= tapa || hunde === 0) R.pset(px, py, c); };
  if (hunde === 0) R.poligono([[x - L * dir, yw - hc * 1.3 + b], [x + L * 1.05 * dir, yw - hc + b], [x + L * 0.8 * dir, yw + b], [x - L * 0.85 * dir, yw + b]], col[0]);
  for (const [u, a] of [[-0.55, 0.78], [0, 1], [0.55, 0.85]]) {
    const px = Math.round(x + u * L * dir), top = Math.round(yw - hc - 13 * s * a + b);
    for (let y = top; y <= yw - hc + b; y++) pr(px, y, col[0]);
    for (const [y0, hh, ww] of [[2, 4.2, 3.4], [7.4, 4.6, 4.2]]) { const w = Math.max(1, Math.round(ww * s * a)), ya = Math.round(top + y0 * s * a), yb = Math.round(ya + Math.max(1, hh * s * a));
      for (let y = ya; y <= yb; y++) for (let xx = px - w; xx <= px + w; xx++) pr(xx, y, (xx - px) * dir > w * 0.2 ? col[2] : col[1]); }
    if (u === 0 && col[3] != null) { pr(px + dir, top, col[3]); pr(px + 2 * dir, top + (Math.sin(t * 6 + k) > 0 ? 0 : 1), col[3]); }
  }
}

// las gaviotas que planean y baten las alas (por debajo de y0 y por encima de y1)
function e_gaviotas(R, t, n, y0, y1, c, k = 0, x0 = -40, x1 = 360) {
  for (let i = 0; i < n; i++) { const v = (8 + h(i, 1, 703 + k) * 10) * (i % 2 ? 1 : -1), span = x1 - x0, x = ((h(i, 2, 703 + k) * span + t * v) % span + span) % span + x0;
    const y = Math.round(y0 + h(i, 3, 703 + k) * (y1 - y0) + Math.sin(t * 0.9 + i * 2) * 3), al = Math.sin(t * 7 + i * 1.7) > 0, X = Math.round(x);
    R.pset(X, y, c); R.pset(X - 1, y + (al ? -1 : 0), c); R.pset(X + 1, y + (al ? -1 : 0), c); R.pset(X - 2, y + (al ? -1 : 1), c); R.pset(X + 2, y + (al ? -1 : 1), c); }
}

// un marinero de fondo (unos 11 px): gorro, cabeza, camisa, calzón y piernas descalzas. pose 'hala' (tira de un cabo
// hacia atrás: devuelve la mano), 'baldea' (friega con el lampazo), 'sube' (trepa), 'mira' (la mano en la frente),
// 'senala' (señala con el brazo hacia dir) o 'anda' (camina hacia dir). Devuelve [x, y] de la mano de delante
function e_marinero(R, x, yb, t, k, pose = 'anda', dir = 1, tn = (c) => c) {
  const P = e_ROPAS[k % e_ROPAS.length].map(tn), piel = tn(e_P.piel), pielS = tn(e_P.pielS), pelo = tn(e_P.pelo), d = dir < 0 ? -1 : 1;
  const ps = (i, j, c) => R.pset(x + i * d, yb + j, c);
  const fase = t * (pose === 'anda' ? 7 : pose === 'sube' ? 3 : 2.4) + k * 1.9, pa = Math.sin(fase) > 0 ? 1 : 0;
  const incl = pose === 'hala' ? (Math.sin(fase) > 0 ? -1 : 0) : pose === 'baldea' ? 1 : 0;   // se echa atrás o se agacha
  // las piernas (calzón arriba y la pierna desnuda abajo)
  const pl = pose === 'anda' || pose === 'sube' ? pa : 0;
  ps(-1, -3, P[3]); ps(1, -3, P[3]); ps(-1, -2, P[3]); ps(1, -2, P[3]);
  ps(-1 - pl, -1, piel); ps(1 + (pose === 'hala' ? 1 : pl ? 0 : 0), -1, pielS); if (pose === 'hala') ps(2, -1, pielS);
  // el cuerpo (camisa con su lado en sombra y el fajín)
  for (let j = -7; j <= -4; j++) { ps(-1 + incl, j, P[1]); ps(0 + incl, j, P[1]); ps(1 + incl, j, P[2]); }
  ps(-1 + incl, -4, P[0]); ps(0 + incl, -4, P[0]); ps(1 + incl, -4, P[0]);
  // la cabeza: cara, pelo y gorro
  const hx = incl + (pose === 'baldea' ? 1 : 0);
  for (let j = -10; j <= -8; j++) for (let i = -1; i <= 1; i++) ps(i + hx, j, i === 1 ? pielS : piel);
  ps(-1 + hx, -10, pelo); ps(-1 + hx, -11, P[0]); ps(0 + hx, -11, P[0]); ps(1 + hx, -11, P[0]); ps(2 + hx, -9, piel);
  // los brazos según la pose
  let m = [x + 2 * d, yb - 5];
  if (pose === 'hala') { const a = Math.sin(fase) > 0 ? 1 : 0; ps(2 + incl, -6, P[1]); ps(3 + incl - a, -6, piel); m = [x + (3 + incl - a) * d, yb - 6]; }
  else if (pose === 'baldea') { const a = Math.round(Math.sin(t * 3 + k) * 2); ps(2, -5, P[1]); ps(3, -4, piel); m = [x + (3 + a) * d, yb - 1];
    R.linea(x + 3 * d, yb - 5, m[0] + 2 * d, yb, tn(e_P.cab)); for (let i = -2; i <= 2; i++) R.pset(m[0] + (2 + i) * d, yb, tn(e_P.cabL)); }
  else if (pose === 'sube') { ps(-2, -8 - pa, piel); ps(2, -9 + pa, piel); ps(-2, -7, P[1]); ps(2, -7, P[1]); m = [x + 2 * d, yb - 9]; }
  else if (pose === 'mira') { ps(2, -7, P[1]); ps(2, -8, piel); ps(1, -9, piel); m = [x + d, yb - 9]; }
  else if (pose === 'senala') { const b = Math.sin(t * 5 + k) > 0.6 ? 1 : 0; ps(2, -7, P[1]); ps(3, -8, P[1]); ps(4, -9 - b, piel); ps(5, -9 - b, piel); ps(-2, -5, piel); m = [x + 5 * d, yb - 9 - b]; }
  else { ps(-2 + pa, -5, piel); ps(2 - pa, -5, piel); }
  return m;
}

// la geometría: el horizonte, la regala de la otra banda, el pie de la borda, el palo mayor, la cofa, la verga mayor,
// las portas con sus cañones, el jaulón, la escotilla, el cabrestante y el barril de delante
const e_CB = { hor: 96, regala: 108, pie: 136, palo: 226, cofa: [226, 57], verga: 65, canones: [92, 146, 286], jaula: [166, 198], escotilla: [120, 180, 150], cabrestante: [70, 154], barril: [236, 158], cabra: [118, 140] };

// las maderas de a bordo según la luz: [luz, cuerpo, sombra, junta]
const e_mad = (tn, cual) => (cual === 'obra' ? [e_P.obraL, e_P.obra, e_P.obraS, e_P.obraJ] : [e_P.cubL, e_P.cub, e_P.cubS, e_P.cubJ]).map(tn);

// un tramo grueso que se estrecha (una caña, un palo): de (x0, y0) a (x1, y1), anchos w0 y w1, y col(v, u) el color
// según la posición de través (v −1 … 1, −1 el lado de la luz) y a lo largo (u 0–1)
function e_tramo(R, x0, y0, x1, y1, w0, w1, col) {
  const L = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / L, ny = (x1 - x0) / L, sg = ny > 0 ? -1 : 1;
  for (let s = 0; s <= L; s += 0.5) { const u = s / L, w = w0 + (w1 - w0) * u, cx = x0 + (x1 - x0) * u, cy = y0 + (y1 - y0) * u;
    for (let k = -w; k <= w; k += 0.5) { const c = col((k / w) * sg, u); if (c != null) R.pset(Math.round(cx + nx * k), Math.round(cy + ny * k), c); } }
}

// un cañón de bronce en su cureña, apuntado a su porta de la otra banda y algo de sesgo (así se lee la caña larga): x la
// porta, yb el pie de la cureña, s el lado hacia el que queda la culata (−1 izquierda, 1 derecha). La cureña con sus
// gualderas escalonadas y sus ruedas, la caña con el brillo a lo largo, los refuerzos, la boca acampanada y el cascabel,
// la pátina, el braguero a las argollas y la percha de balas
function e_canonCurena(R, x, yb, tn, s = -1) {
  const O = e_mad(tn, 'obra'), Bz = ['#e2b468', '#b07a3c', '#7a522a', '#3e2a16'].map((c) => tn(hex(c))), pat = tn(hex('#5a8a6a')), hi = tn(e_P.hierro), hiL = tn(e_P.hierroL), cab = tn(e_P.cab), cabS = tn(e_P.cabS), ne = tn(e_P.negro);
  const { pset, rect, linea, disco, poligono } = R, yp = yb - 13, bx = x + s * 13, by = yb - 2, mx = x, my = yp;   // culata (bx, by) y boca (mx, my)
  // la sombra en la cubierta
  for (let y = yb + 2; y <= yb + 5; y++) for (let i = -16; i <= 16; i++) if (e_bay(x + i, y) < 0.6 - Math.abs(i - s * 6) / 34) pset(x + s * 6 + i, y, O[3]);
  // la cureña: las dos gualderas (la de atrás asoma), el eje y las ruedas
  poligono([[bx - s * 2, yb + 3], [bx + s * 3, yb + 1], [mx + s * 3, yp + 7], [mx - s * 2, yp + 9]], (px, py) => ((px + py) % 5 === 0 ? O[0] : O[2]));
  poligono([[bx - s * 3, yb + 4], [bx + s * 2, yb + 3], [mx + s * 2, yp + 9], [mx - s * 3, yp + 10]], (px, py) => { const st = Math.floor((py - yp) / 4); return (py - yp) % 4 === 0 ? O[0] : (px * s) > (mx + (bx - mx) * (py - yp) / (yb - yp)) * s ? O[2] : O[1]; });
  for (const [wx, wy, r] of [[bx - s * 1, yb + 3, 3], [mx - s * 1, yp + 9, 2.4]]) { disco(wx, wy, r, O[3]); disco(wx, wy, r - 1, O[2]); pset(wx, wy, hi); pset(Math.round(wx - 1), Math.round(wy - r + 1), O[1]); }
  // la caña de bronce, larga, de la culata a la boca
  e_tramo(R, bx, by, mx, my, 3.6, 2.4, (v, u) => { const anillo = Math.abs(u - 0.18) < 0.05 || Math.abs(u - 0.5) < 0.04 || Math.abs(u - 0.82) < 0.04;
    if (anillo) return v < -0.3 ? Bz[0] : Bz[3]; return v < -0.55 ? Bz[0] : v < 0.1 ? Bz[1] : v < 0.65 ? Bz[2] : Bz[3]; });
  e_tramo(R, mx + (bx - mx) * 0.06, my + (by - my) * 0.06, mx - (bx - mx) * 0.02, my - (by - my) * 0.02, 3.2, 3.2, (v) => (v < -0.4 ? Bz[0] : v < 0.5 ? Bz[2] : Bz[3]));
  disco(mx, my, 1.4, ne);
  for (const u of [0.38, 0.62]) { const px = Math.round(bx + (mx - bx) * u), py = Math.round(by + (my - by) * u) - 3; pset(px, py, Bz[0]); pset(px + s, py, Bz[2]); }
  pset(Math.round(bx + (mx - bx) * 0.3), Math.round(by + (my - by) * 0.3), pat); pset(Math.round(bx + (mx - bx) * 0.7) + 1, Math.round(by + (my - by) * 0.7) + 1, pat);
  // el cascabel detrás de la culata y la cuña
  disco(bx + s * 3, by + 1, 1.6, Bz[2]); pset(bx + s * 3, by, Bz[0]); pset(bx + s * 5, by + 1, Bz[3]);
  rect(Math.min(bx, bx + s * 4), by + 3, Math.max(bx, bx + s * 4), by + 4, O[0]);
  // el braguero, del cascabel a las argollas de los lados de la porta
  for (const k of [-1, 1]) { const ax = x + k * 12, ay = yp - 2; disco(ax, ay, 1, hi); pset(ax, ay, hiL);
    for (let i = 0; i <= 12; i++) { const u = i / 12, px = Math.round(bx + s * 3 + (ax - bx - s * 3) * u), py = Math.round(by + 1 + (ay - by - 1) * u + Math.sin(u * Math.PI) * 3); pset(px, py, i % 2 ? cab : cabS); } }
  // la percha de balas al lado
  for (let i = 0; i < 3; i++) { const qx = x - s * (14 + i * 4); disco(qx, yb + 1, 1.6, ne); pset(qx - 1, yb, hiL); }
  rect(Math.min(x - s * 12, x - s * 24), yb + 3, Math.max(x - s * 12, x - s * 24), yb + 3, O[2]);
}

// el combés fijo: la borda de la otra banda (regala, tablas, barraganetes, imbornales, las portas abiertas al mar),
// los cañones, el jaulón por detrás, los baldes de incendio colgados, el frente del alcázar a la izquierda (tablas,
// friso de rombos, balaustrada, portillas con reja, la puerta claveteada, el farol y la escala), el palo mayor con sus
// zunchos y trincas, el cabillero, la cofa con su pavesada roja, la verga mayor con el papahígo aferrado, la jarcia con
// sus vigotas y flechastes, el cabrestante, la escotilla enrejada, adujas, y la cubierta de tablas en perspectiva
function e_combesFijo(R, luz) {
  const tn = e_tn(luz), O = e_mad(tn, 'obra'), Cb = e_mad(tn, 'cub'), cab = tn(e_P.cab), cabS = tn(e_P.cabS), cabL = tn(e_P.cabL), jar = tn(e_P.jarcia);
  const hi = tn(e_P.hierro), hiL = tn(e_P.hierroL), ne = tn(e_P.negro), pv = [e_P.paveL, e_P.pave, e_P.paveS].map(tn), ocre = tn(C.cintaOcre), ocreS = tn(hex('#8a5a1c'));
  const { pset, rect, linea, disco, poligono } = R, G = e_CB, ry = G.regala, pie = G.pie;
  // la cubierta: tablas a lo largo, cada vez más anchas hacia nosotros, y la sombra de la borda
  e_tablas(R, 0, pie, 319, 179, (y) => 2 + (y - pie) * 0.1, Cb, 540);
  for (let y = pie; y < pie + 6; y++) for (let x = 56; x < 320; x++) if (e_bay(x, y) < (pie + 6 - y) / 7) pset(x, y, Cb[3]);
  for (let k = 0; k < 46; k++) { const x = Math.round(h(k, 1, 541) * 310), y = 142 + Math.round(h(k, 2, 541) * 36); rect(x, y, x + 2 + (k % 4), y, Cb[0]); if (k % 3 === 0) pset(x + 5, y, Cb[2]); }
  // LA BORDA de la otra banda: las tablas, la regala, los barraganetes y los imbornales
  e_tablas(R, 56, ry + 4, 319, pie - 1, 3, O, 542);
  for (let x = 56; x < 320; x++) { pset(x, ry, O[0]); pset(x, ry + 1, O[0]); pset(x, ry + 2, O[1]); pset(x, ry + 3, O[3]); for (let y = ry + 4; y < ry + 7; y++) if (e_bay(x, y) < 0.6 - (y - ry - 4) * 0.2) pset(x, y, O[3]); }
  for (let x = 70; x < 320; x += 24) { if (G.canones.some((c) => Math.abs(c - x) < 12) || (x > G.jaula[0] - 4 && x < G.jaula[1] + 2)) continue; rect(x, ry + 4, x + 3, pie - 1, O[1]); rect(x, ry + 4, x, pie - 1, O[0]); rect(x + 3, ry + 4, x + 3, pie - 1, O[3]); pset(x + 1, ry + 9, hi); pset(x + 2, ry + 20, hi); }
  for (let x = 64; x < 320; x += 40) { rect(x, pie - 3, x + 4, pie - 1, ne); pset(x + 2, pie - 1, tn(hex('#6a8aa0'))); }
  // las portas abiertas (huecos transparentes: por ellas se ve el mar) con su marco y su umbral
  for (const cx of G.canones) { rect(cx - 9, ry + 7, cx + 9, ry + 19, O[3]); rect(cx - 8, ry + 8, cx + 8, ry + 18, 0); rect(cx - 9, ry + 19, cx + 9, ry + 20, O[0]); rect(cx - 10, ry + 6, cx + 10, ry + 6, O[0]); }
  // el jaulón de las gallinas: el fondo oscuro (las gallinas y los barrotes se pintan en cada fotograma)
  { const [j0, j1] = G.jaula; rect(j0, ry + 12, j1, pie + 2, cabS); rect(j0 + 1, ry + 13, j1 - 1, pie + 1, tn(hex('#2e2418'))); for (let x = j0 + 1; x < j1; x++) if (h(x, 1, 545) > 0.5) pset(x, pie + 1, tn(hex('#d8c890'))); rect(j0 - 1, ry + 10, j1 + 1, ry + 11, cabL); rect(j0 - 1, ry + 12, j1 + 1, ry + 12, O[3]); }
  // los baldes de incendio de cuero, colgados de sus cáncamos bajo la regala
  for (let i = 0; i < 3; i++) { const bx = 203 + i * 7; pset(bx + 2, ry + 5, hi); linea(bx, ry + 8, bx + 2, ry + 6, cabS); linea(bx + 4, ry + 8, bx + 2, ry + 6, cabS);
    for (let y = ry + 8; y < ry + 15; y++) for (let x = bx; x <= bx + 4 - (y > ry + 12 ? 0 : 0); x++) pset(x, y, x === bx ? tn(hex('#9a5a2a')) : x === bx + 4 ? tn(hex('#4a2410')) : tn(hex('#6e3a1a'))); rect(bx, ry + 9, bx + 4, ry + 9, ocreS); }
  // los cañones
  for (const cx of G.canones) e_canonCurena(R, cx, pie - 6, tn, cx < 160 ? -1 : 1);
  // EL FRENTE DEL ALCÁZAR a la izquierda
  e_tablas(R, 0, 64, 52, pie - 1, 4, O, 543);
  for (let y = 48; y < pie; y++) { pset(53, y, O[1]); pset(54, y, O[2]); pset(55, y, O[3]); pset(52, y, O[0]); }
  for (let y = 64; y < 74; y++) for (let x = 0; x <= 51; x++) { const u = Math.abs(((x + 4) % 8) - 4) + Math.abs(((y - 64) % 10) - 5) * 0.8; pset(x, y, y === 64 || y === 73 ? ocreS : u < 3 ? pv[1] : u < 3.7 ? pv[2] : ocre); }
  rect(0, 60, 55, 63, O[2]); rect(0, 60, 55, 60, O[0]); rect(0, 63, 55, 63, O[3]);
  // la balaustrada del alcázar y su pasamanos (entre los balaústres se ve el cielo)
  rect(0, 46, 57, 48, O[0]); rect(0, 49, 57, 49, O[3]); rect(0, 58, 57, 59, O[1]); rect(0, 59, 57, 59, O[3]);
  for (let x = 2; x < 56; x += 5) { rect(x, 50, x + 1, 57, O[1]); pset(x, 52, O[0]); pset(x + 1, 55, O[2]); pset(x, 54, O[0]); pset(x + 1, 57, O[3]); }
  // dos portillas con su reja
  for (const vx of [6, 32]) { rect(vx - 1, 78, vx + 11, 89, O[3]); rect(vx, 79, vx + 10, 88, tn(hex('#1a1a22'))); for (let x = vx + 2; x < vx + 10; x += 3) rect(x, 79, x, 88, hi); rect(vx, 83, vx + 10, 83, hi); pset(vx + 1, 80, tn(hex('#5a6a7a'))); rect(vx - 2, 90, vx + 12, 90, O[0]); }
  // la puerta claveteada con su arco, los goznes y la argolla
  rect(13, 98, 41, pie - 1, O[3]); for (let y = 100; y < pie; y++) for (let x = 15; x <= 39; x++) { const arco = y < 108 && Math.hypot(x - 27, y - 108) > 12.5; if (!arco) pset(x, y, (x - 15) % 5 === 0 ? O[3] : x < 18 ? O[0] : (x - 15) % 5 === 4 ? O[2] : O[1]); }
  for (const yy of [112, 128]) { rect(15, yy, 28, yy + 1, hi); pset(16, yy, hiL); }
  for (let y = 110; y < pie - 2; y += 6) for (let x = 19; x < 39; x += 5) pset(x, y, hiL);
  disco(35, 120, 2, hi); pset(35, 120, O[1]); pset(34, 118, hiL);
  // el farol en su pescante junto a la puerta (la llama se pinta en cada fotograma)
  rect(44, 94, 50, 95, hi); rect(47, 95, 47, 98, hi); rect(44, 98, 50, 99, tn(hex('#5a4a2a'))); rect(45, 100, 49, 107, tn(hex('#e8c878'))); rect(44, 108, 50, 109, tn(hex('#5a4a2a'))); for (const x of [45, 47, 49]) rect(x, 100, x, 107, tn(hex('#5a4a2a'))); pset(47, 110, hi);
  // una aduja colgada y un balde junto a la puerta
  for (let a = 0; a < 6.3; a += 0.1) for (const r of [3, 5]) pset(Math.round(8 + Math.cos(a) * r * 0.6), Math.round(104 + Math.sin(a) * r), (Math.floor(a * 3 + r) & 1) ? cab : cabS);
  // la escala que sube al alcázar
  for (const [xa, xb] of [[62, 56], [74, 66]]) { linea(xa, pie, xb, 50, O[3]); linea(xa + 1, pie, xb + 1, 50, O[1]); }
  for (let y = 56; y < pie; y += 7) { const u = (y - 50) / (pie - 50), xa = 56 + u * 6; linea(Math.round(xa + 1), y, Math.round(xa + 11), y, O[0]); linea(Math.round(xa + 1), y + 1, Math.round(xa + 11), y + 1, O[3]); }
  // EL PALO MAYOR con sus zunchos y trincas
  const px = G.palo, [cfx, cfy] = G.cofa;
  for (let y = cfy + 3; y < 148; y++) for (let x = px - 6; x <= px + 6; x++) { const u = (x - px + 6) / 12; pset(x, y, u < 0.18 ? O[0] : u < 0.55 ? O[1] : u < 0.85 ? O[2] : O[3]); }
  for (let y = 80; y < 132; y += 18) { rect(px - 6, y, px + 6, y + 1, hi); pset(px - 5, y, hiL); }
  for (const y0 of [70, 98]) for (let y = y0; y < y0 + 6; y++) for (let x = px - 6; x <= px + 6; x++) pset(x, y, ((x + y * 2) & 3) === 0 ? cabS : x < px - 2 ? cabL : cab);
  // el mastelero por encima de la cofa
  for (let y = 0; y < cfy; y++) for (let x = px - 4; x <= px + 4; x++) { const u = (x - px + 4) / 8; pset(x, y, u < 0.2 ? O[0] : u < 0.6 ? O[1] : u < 0.85 ? O[2] : O[3]); }
  rect(px - 6, 30, px + 6, 33, O[3]); rect(px - 6, 30, px + 6, 30, O[1]);
  // la verga mayor con el papahígo aferrado, sus tomadores y los amantillos
  const vy = G.verga;
  for (let x = 170; x <= 282; x++) { const w = 2 + Math.round(1.6 * (1 - Math.abs(x - px) / 60)); for (let y = vy - w; y <= vy + 1; y++) pset(x, y, y === vy - w ? O[0] : y === vy + 1 ? O[3] : O[1]); }
  for (let x = 174; x <= 278; x++) { const g = Math.round(4 + 2.5 * Math.sin((x - 174) / 104 * Math.PI) + Math.sin(x * 0.7) * 0.8); for (let y = vy + 2; y <= vy + 1 + g; y++) { const u = (y - vy - 2) / g; pset(x, y, u < 0.3 ? tn(e_P.lonaL) : u < 0.75 ? tn(e_P.lona) : tn(e_P.lonaS)); } pset(x, vy + 2 + g, tn(e_P.lonaD)); }
  for (let x = 182; x < 278; x += 11) { if (Math.abs(x - px) < 8) continue; for (let y = vy + 1; y < vy + 9; y++) pset(x, y, cabS); }
  linea(px, 34, 172, vy - 2, jar); linea(px, 34, 280, vy - 2, jar);
  // la cofa: la plataforma, las crucetas y las arraigadas por debajo, y la pavesada roja con su ribete (el vigía se pinta
  // antes de este búfer: la pavesada le tapa de la cintura abajo)
  for (let x = cfx - 22; x <= cfx + 22; x++) { const c = Math.round(Math.sqrt(Math.max(0, 1 - ((x - cfx) / 22) ** 2)) * 2); for (let y = cfy + 1; y <= cfy + 3 + c; y++) pset(x, y, y === cfy + 1 ? O[0] : y >= cfy + 2 + c ? O[3] : O[2]); }
  for (let x = cfx - 21; x <= cfx + 21; x++) for (let y = cfy - 3; y <= cfy; y++) { const u = (x - cfx + 21) / 42; let c = u < 0.12 ? pv[0] : u > 0.85 ? pv[2] : pv[1]; if ((x - cfx + 21) % 7 === 0) c = pv[2]; if (y === cfy - 3) c = ocre; if (y === cfy && (x & 1)) c = ocre; pset(x, y, c); }
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) linea(cfx + s * (20 - i * 5), cfy + 4, px + s * 5, cfy + 15, jar);
  // LA JARCIA: los obenques de la otra banda que suben al tope, sus vigotas sobre la regala y los flechastes
  const vig = [250, 263, 276, 289, 302];
  vig.forEach((vx, i) => { linea(vx, ry - 2, px + 5, cfy + 6 + i, jar); disco(vx, ry - 2, 2, O[3]); pset(vx, ry - 2, O[1]); pset(vx - 1, ry - 3, O[0]); rect(vx, ry - 1, vx, ry + 8, hi); });
  for (let y = cfy + 12; y < ry - 4; y += 5) for (let i = 0; i < vig.length - 1; i++) { const xa = (vx) => Math.round(px + 5 + (vx - px - 5) * (y - cfy - 6) / (ry - 2 - cfy - 6)); linea(xa(vig[i]), y, xa(vig[i + 1]), y, cabS); }
  // el cabillero al pie del palo, con las cabillas, los cabos que bajan de arriba y las adujas
  rect(200, 126, 252, 129, O[1]); rect(200, 126, 252, 126, O[0]); rect(200, 130, 252, 130, O[3]); rect(202, 131, 204, 146, O[2]); rect(248, 131, 250, 146, O[2]); rect(202, 131, 202, 146, O[1]);
  for (let x = 206; x < 250; x += 5) { if (Math.abs(x - px) < 8) continue; rect(x, 121, x, 131, cabL); pset(x, 121, O[0]); linea(x, 121, px + (x < px ? -7 : 7), cfy + 6, tn(hex('#4a3a2a'))); }
  for (const cx of [212, 242]) for (let a = 0; a < 6.3; a += 0.08) for (const r of [2, 4, 6]) pset(Math.round(cx + Math.cos(a) * r), Math.round(149 + Math.sin(a) * r * 0.35), (Math.floor(a * 4 + r) & 1) ? cab : cabS);
  // el cabrestante: la madre con sus guardines, el sombrero con las bocabarras y dos barras metidas
  { const [kx, kb] = G.cabrestante;
    for (let y = kb - 3; y <= kb + 1; y++) for (let i = -10; i <= 10; i++) if (e_bay(kx + i, y) < 0.55) pset(kx + i + 3, y, Cb[3]);
    for (let y = kb - 18; y <= kb; y++) { const w = 6 - (y < kb - 10 ? 1 : 0); for (let i = -w; i <= w; i++) pset(kx + i, y, ((i + w) % 3 === 0) ? O[3] : i < -w + 2 ? O[0] : i > w - 2 ? O[2] : O[1]); }
    for (let i = -9; i <= 9; i++) { pset(kx + i, kb - 21, O[0]); pset(kx + i, kb - 20, O[1]); pset(kx + i, kb - 19, O[3]); }
    for (let i = -7; i <= 7; i += 4) rect(kx + i, kb - 20, kx + i + 1, kb - 20, ne);
    linea(kx - 22, kb - 22, kx + 22, kb - 18, O[1]); linea(kx - 22, kb - 23, kx + 22, kb - 19, O[0]); linea(kx - 22, kb - 21, kx + 22, kb - 17, O[3]);
    for (let y = kb - 9; y <= kb - 4; y++) for (let i = -6; i <= 6; i++) if (((i + y) & 1) === 0) pset(kx + i, y, (i < 0 ? cabL : cab)); }
  // la escotilla: la brazola con su canto y el enrejado que deja ver lo oscuro de abajo
  { const [e0, e1, ey] = G.escotilla;
    poligono([[e0 + 4, ey - 9], [e1 - 4, ey - 9], [e1 + 2, ey + 1], [e0 - 2, ey + 1]], O[1]);
    poligono([[e0 + 6, ey - 8], [e1 - 6, ey - 8], [e1, ey - 1], [e0, ey - 1]], (x, y) => { const u = (y - ey + 8) / 7, xa = e0 + 6 - 6 * u, gx = (x - xa) / ((e1 - e0 - 12 + 12 * u) / 12); return Math.abs(gx - Math.round(gx)) < 0.2 || (y - ey) % 2 === 0 ? O[y < ey - 5 ? 2 : 1] : ne; });
    rect(e0 - 2, ey + 1, e1 + 2, ey + 3, O[2]); rect(e0 - 2, ey + 1, e1 + 2, ey + 1, O[0]); rect(e0 - 2, ey + 4, e1 + 2, ey + 4, Cb[3]); }
  // un balde con el lampazo apoyado y una aduja suelta en primer término
  rect(26, 150, 33, 157, O[1]); rect(26, 150, 33, 150, O[0]); rect(26, 153, 33, 153, hi); rect(26, 157, 33, 157, O[3]); rect(27, 151, 32, 151, tn(hex('#5a8ab0')));
  for (let r = 7; r >= 2; r -= 1.5) for (let a = 0; a < 6.3; a += 0.06) pset(Math.round(296 + Math.cos(a) * r), Math.round(160 + Math.sin(a) * r * 0.4), (Math.floor(a * 5 + r) & 1) ? cab : cabS);
}

// la gavia mayor por encima de todo, hinchada (la panza late con el viento): de la verga de gavia (fuera de cuadro) a
// los penoles de la verga mayor (vy); con sus costuras, las fajas de rizos, la relinga y la sombra a la derecha
function e_gaviaArriba(R, t, tn, vy) {
  const L = [e_P.lonaL, e_P.lona, e_P.lonaS, e_P.lonaD].map(tn), panza = Math.sin(t * 1.3) * 1.6 + Math.sin(t * 2.9) * 0.7;
  for (let y = 0; y <= vy + 8; y++) { const xl = Math.round(182 - 6 * y / vy), xr = Math.round(266 + 6 * y / vy);
    for (let x = xl; x <= xr; x++) { const u = (x - xl) / (xr - xl), fondo = vy - 3 + Math.sin(u * Math.PI) * (4 + panza); if (y > fondo) continue;
      const sombra = u + Math.sin(y * 0.11 + t * 1.3) * 0.05;
      let c = sombra < 0.2 ? L[0] : sombra < 0.6 ? L[1] : sombra < 0.86 ? L[2] : L[3];
      if ((x - 182) % 8 === 0) c = sombra < 0.6 ? L[2] : L[3];
      if ((y === 16 || y === 28) && (x & 3) === 1) c = L[3];
      if (y > fondo - 1.2 || x === xl || x === xr) c = L[3];
      R.pset(x, y, c); } }
}

// la gente del combés y los animales (después del búfer): las gallinas en su jaulón, la cabra atada junto al cañón,
// el marinero que baldea, el que hala de un cabo junto al cabillero y el que trepa por los flechastes
function e_combesVida(R, t, o, tn) {
  const G = e_CB, ry = G.regala, pie = G.pie, cabS = tn(e_P.cabS), cabL = tn(e_P.cabL);
  // las gallinas que picotean y el gallo que se asoma, y los barrotes del jaulón por delante
  const [j0, j1] = G.jaula;
  for (let k = 0; k < 4; k++) { const gx = j0 + 6 + k * 7 + Math.round(Math.sin(t * 0.7 + k * 3) * 1.5), pica = Math.sin(t * 3.2 + k * 2) > 0.55, gy = pie - (k % 2 ? 2 : 6);
    const bl = tn(k === 2 ? e_P.gallo : e_P.gallina), sb = tn(k === 2 ? e_P.galloS : e_P.gallinaS), dd = k % 2 ? -1 : 1;
    R.rect(gx - 2, gy - 2, gx + 2, gy, bl); R.rect(gx - 2, gy, gx + 2, gy, sb); R.pset(gx - 3 * dd, gy - 3, sb);
    const hx = gx + 3 * dd, hy = gy - 3 + (pica ? 2 : 0); R.pset(hx, hy, bl); R.pset(hx, hy - 1, tn(e_P.cresta)); R.pset(hx + dd, hy, tn(e_P.pico)); }
  for (let x = j0 + 2; x < j1; x += 3) R.rect(x, ry + 13, x, pie + 1, cabL);
  R.rect(j0, ry + 22, j1, ry + 22, cabS);
  // la cabra atada a la argolla del cañón: rumia, mueve la cabeza y el rabo
  { const [cx, cb] = G.cabra, c = tn(e_P.cabra), cS = tn(e_P.cabraS), cO = tn(e_P.cabraO), m = Math.sin(t * 6) > 0 ? 1 : 0, cab = Math.sin(t * 0.6) > 0.4 ? 1 : 0;
    for (const lx of [cx - 5, cx - 3, cx + 3, cx + 5]) R.rect(lx, cb - 4, lx, cb, lx < cx ? cS : c);
    R.rect(cx - 6, cb - 9, cx + 5, cb - 4, c); R.rect(cx - 6, cb - 5, cx + 5, cb - 4, cS); R.rect(cx - 6, cb - 9, cx + 5, cb - 9, tn(e_P.gallina));
    R.pset(cx - 7, cb - 9 + (Math.sin(t * 4) > 0.5 ? 0 : 1), c);
    const hx = cx + 6, hy = cb - 12 + cab; R.rect(hx, hy, hx + 3, hy + 3, c); R.pset(hx + 4, hy + 2 + m, cS); R.pset(hx + 3, hy + 1, cO); R.pset(hx, hy - 1, cO); R.pset(hx + 1, hy - 2, cO); R.pset(hx + 2, hy + 4 + m, c);
    for (let i = 0; i <= 10; i++) R.pset(Math.round(hx + 1 + (G.canones[1] - 14 - hx - 1) * i / 10), Math.round(hy + 3 + (ry + 6 - hy - 3) * i / 10 + Math.sin(i / 10 * Math.PI) * 2), cabS); }
  // el que trabaja tumbado sobre la verga mayor, aferrando el papahígo (va y viene por el marchapié)
  { const x = Math.round(196 + Math.sin(t * 0.21) * 10); e_marinero(R, x, G.verga + 9, t, 0, 'hala', Math.cos(t * 0.21) > 0 ? 1 : -1, tn); R.linea(x - 14, G.verga + 9, x + 14, G.verga + 9, tn(e_P.jarcia)); }
  // el que trepa por los flechastes y vuelve a bajar
  { const u = (Math.sin(t * 0.25) + 1) / 2, y = Math.round(104 - u * 34), x = Math.round(278 + (226 + 5 - 278) * (104 - y) / (104 - 63) * 0.55); e_marinero(R, x, y, t, 3, 'sube', 1, tn); }
}

// la gente de arriba que va por detrás de las barandillas (antes del búfer): el vigía de la cofa (o.vigia: señala hacia
// las velas inglesas) y un oficial que pasea por el alcázar
function e_combesArriba(R, t, o, tn) {
  const [cx, cy] = e_CB.cofa;
  e_marinero(R, cx - 13, cy + 1, t, 2, o.vigia ? 'senala' : 'mira', -1, tn);
  const ox = Math.round(28 + Math.sin(t * 0.3) * 18); e_marinero(R, ox, 58, t, 1, 'anda', Math.cos(t * 0.3) > 0 ? 1 : -1, tn);
}

// 'cubierta' general: EL COMBÉS
function e_combes(R, t, o, luz) {
  const tn = e_tn(luz), G = e_CB, bob = Math.round(2.5 * Math.sin(t * 0.8)), hor = G.hor + bob;
  R.copiar(e_capa(R, 'sj-cielo:' + luz, () => e_cieloFijo(R, luz, G.hor)));
  // el sol de la tarde (o la luna de noche) y las estrellas
  const sx = luz === 'atardecer' ? 112 : luz === 'noche' ? 132 : 150;
  if (luz === 'atardecer') { R.halo(sx, hor - 9, 26, [hex('#f8b070'), hex('#fcd090'), hex('#ffe8b0')], 0.9); R.disco(sx, hor - 9, 7, hex('#fff0c8')); R.disco(sx - 2, hor - 11, 3, hex('#ffffff')); }
  if (luz === 'noche') { for (let k = 0; k < 70; k++) { const x = Math.round(h(k, 1, 561) * 319), y = Math.round(22 + h(k, 2, 561) * (G.hor - 30)); if (Math.sin(t * (1 + h(k, 3, 561) * 3) + k) > -0.3) R.pset(x, y, hex(k % 5 ? '#8a94c0' : '#e8ecff')); }
    R.disco(sx, 40, 5, hex('#f4f0dc')); R.disco(sx + 2, 39, 4, hex('#1a2244')); }
  e_nubes(R, t, hor, luz, Math.round(bob * 0.4), 1, 36);
  // la mar, que sube y baja por encima de la borda (el barco balancea), y la que se ve por las portas
  e_mar(R, t, hor, G.pie - 8, luz, luz === 'noche' ? sx : luz === 'atardecer' ? sx : null);
  // la flota alrededor (dos galeones de la escuadra) y, si las hay, las cuatro velas inglesas que asoman en el horizonte
  const lej = (c) => e_mezcla(tn(c), hex(e_MAR[luz][0]), 0.45);
  e_velero(R, 186, hor + 3, 0.95, t, [lej(e_P.obraS), lej(e_P.lona), lej(e_P.lonaS), lej(C.borgona)], -1, 1);
  e_velero(R, 306, hor + 2, 0.7, t, [lej(e_P.obraS), lej(e_P.lona), lej(e_P.lonaS), lej(C.borgona)], 1, 2);
  const vi = o.velasInglesas ?? 0;
  if (vi > 0) for (let k = 0; k < 4; k++) { const u = e_lim(vi * 4 - k * 0.6); if (u <= 0) continue; e_velero(R, 96 + k * 15, hor + 1, 0.42 + (k === 3 ? -0.08 : 0), t, [tn(hex('#5a4a3a')), tn(hex('#f4ecdc')), tn(hex('#c8bca4')), tn(hex('#c82a2a'))], -1, 5 + k, 1 - u * 0.75); }
  if (luz !== 'noche') e_gaviotas(R, t, 4, 70, 90, tn(hex(luz === 'dia' ? '#f8f8f8' : '#ffe0c0')), 0, -20, 170);
  // la gavia hinchada, la gente de detrás de las barandillas y el combés entero (búfer)
  e_gaviaArriba(R, t, tn, G.verga - 1);
  e_combesArriba(R, t, o, tn);
  e_calco(R, e_capa(R, 'sj-combes:' + luz, () => e_combesFijo(R, luz)));
  // las sombras de las nubes que cruzan la cubierta y la de la gavia, que se mece
  if (luz === 'dia') for (let k = 0; k < 2; k++) { const cx = ((h(k, 1, 571) * 500 - t * 9) % 500 + 500) % 500 - 90, w = 50 + k * 20;
    R.poligono([[cx - w, G.pie + 2], [cx + w, G.pie + 2], [cx + w + 24, 180], [cx - w + 24, 180]], (x, y) => { const p = R.pget(x, y); return e_bay(x, y) < 0.4 * Math.sin(Math.PI * e_lim((x - cx + w - (y - G.pie) * 0.55) / (2 * w))) ? e_mezcla(p, hex('#3a3040'), 0.22) : p; }); }
  // el farol del alcázar: la llama tiembla (de noche y al atardecer, con su halo)
  { const fl = Math.sin(t * 9) + Math.sin(t * 13.7) > 0; if (luz !== 'dia') R.halo(47, 104, luz === 'noche' ? 22 : 14, [hex('#5a3a2a'), hex('#a0703a'), hex('#e0a050')], 0.8); R.pset(47, 104, fl ? hex('#ffb040') : hex('#fff0a0')); R.pset(47, 103, fl ? hex('#fff0a0') : hex('#ffb040')); R.pset(47, 105, hex('#e88030')); }
  e_combesVida(R, t, o, tn);
  return { suelo: 158, libre: [30, 250], horizonte: hor, cofa: G.cofa, barril: G.barril, escotilla: G.escotilla, verga: [170, 282, G.verga], cabrestante: G.cabrestante, canones: G.canones.map((x) => [x, G.pie - 6]), jaula: [G.jaula[0], G.jaula[1], G.pie], palo: [G.palo, 146], ingleses: [96, 141, hor] };
}

// lo de delante en el combés: EL BARRIL grande con sus aros (detrás se esconde Atom: r.barril) y una aduja de cabo
function e_combesDelante(R, t, o, luz) {
  const tn = e_tn(luz), O = e_mad(tn, 'obra'), hi = tn(e_P.hierro), hiL = tn(e_P.hierroL), cab = tn(e_P.cab), cabS = tn(e_P.cabS), cabL = tn(e_P.cabL), Cb = e_mad(tn, 'cub');
  const [bx] = e_CB.barril, yb = 167, alto = 27;
  for (let y = yb - 2; y <= yb + 3; y++) for (let i = -15; i <= 18; i++) if (e_bay(bx + i, y) < 0.7 - Math.abs(i - 2) / 30) R.pset(bx + i + 2, y, Cb[3]);
  for (let y = yb - alto; y <= yb; y++) { const u = (y - yb + alto) / alto, w = 10 + Math.sin(u * Math.PI) * 2.5;
    for (let x = Math.round(bx - w); x <= Math.round(bx + w); x++) { const v = (x - bx + w) / (2 * w), aro = Math.abs(u - 0.14) < 0.04 || Math.abs(u - 0.86) < 0.04 || Math.abs(u - 0.38) < 0.03 || Math.abs(u - 0.62) < 0.03;
      let c = aro ? (v < 0.3 ? hiL : hi) : v < 0.16 ? O[0] : v < 0.6 ? O[1] : v < 0.86 ? O[2] : O[3]; if (!aro && Math.abs(((x - bx + 30) % 4)) === 0 && v > 0.1 && v < 0.92) c = O[3]; if (!aro && h(x, y >> 2, 581) > 0.93) c = O[0]; R.pset(x, y, c); } }
  for (let x = bx - 10; x <= bx + 10; x++) { R.pset(x, yb - alto - 1, O[0]); R.pset(x, yb - alto - 2, (x & 3) ? O[1] : O[3]); R.pset(x, yb - alto - 3, O[0]); }
  R.rect(bx - 3, yb - alto - 4, bx + 3, yb - alto - 4, O[2]); R.pset(bx + 6, yb - alto + 5, O[3]); R.pset(bx + 6, yb - alto + 6, hi);
  // la aduja de cabo grueso en la esquina, con el chicote suelto
  for (let r = 13; r >= 2; r -= 1.5) for (let a = 0; a < 6.3; a += 0.04) R.pset(Math.round(276 + Math.cos(a) * r), Math.round(173 + Math.sin(a) * r * 0.42), (Math.floor(a * 5 + r) & 1) ? (a > 3.4 && a < 6 ? cabL : cab) : cabS);
  for (let i = 0; i < 18; i++) R.pset(289 + i, 172 + Math.round(Math.sin(i * 0.5) * 1.5), i % 2 ? cab : cabS);
  return { barril: e_CB.barril, tapa: [bx, yb - alto - 2] };
}

// la geometría: el horizonte, la regala de la otra banda, el pie de la borda, el trinquete (a la izquierda), el
// campanario, las bitas, la curva de la proa, el bauprés, la serviola con el ancla y el asta del torrotito
const e_CA = { hor: 100, regala: 116, pie: 132, trinquete: 12, campana: [88, 99], bitas: [204, 224], proa: [[226, 116], [242, 117], [254, 120], [262, 126], [267, 134], [268, 146], [265, 160], [259, 180]], baupres: [[264, 126], [320, 139]], serviola: [[262, 138], [290, 143]], ancla: [289, 146], asta: 313, chimenea: 170 };

// x de la curva de la proa a la altura y (por dentro de ella está el barco)
function e_xProa(y) { const P = e_CA.proa; for (let i = 0; i + 1 < P.length; i++) { const [xa, ya] = P[i], [xb, yb] = P[i + 1]; if (y >= ya && y <= yb) return xa + (xb - xa) * (y - ya) / Math.max(1e-6, yb - ya); } return y < P[0][1] ? 999 : P[P.length - 1][0]; }

// el castillo fijo: la cubierta del castillo en perspectiva, la borda de la otra banda con su regala y la curva de la
// proa (el canto de luz por arriba y la cara de dentro en sombra), el pie del trinquete con sus zunchos, la jarcia con
// sus vigotas y flechastes, el campanario con su tejadillo, las bitas con la gúmena adujada que va al escobén, la
// chimenea del fogón, una rejilla, el bauprés con sus trincas, la cebadera aferrada y la serviola con el ancla colgada
function e_castilloFijo(R, luz) {
  const tn = e_tn(luz), O = e_mad(tn, 'obra'), Cb = e_mad(tn, 'cub'), cab = tn(e_P.cab), cabS = tn(e_P.cabS), cabL = tn(e_P.cabL), jar = tn(e_P.jarcia);
  const hi = tn(e_P.hierro), hiL = tn(e_P.hierroL), ne = tn(e_P.negro), ocre = tn(C.cintaOcre), ocreS = tn(hex('#8a5a1c')), Bz = [e_P.bronceL, e_P.bronce, e_P.bronceS, e_P.bronceD].map(tn);
  const { pset, rect, linea, disco, poligono } = R, G = e_CA, ry = G.regala, pie = G.pie;
  // la cubierta del castillo (solo por dentro de la proa)
  e_tablas(R, 0, pie, 300, 179, (y) => 2 + (y - pie) * 0.1, Cb, 640);
  for (let y = pie; y < 180; y++) for (let x = Math.floor(e_xProa(y)) - 1; x < 320; x++) pset(x, y, 0);
  for (let y = pie; y < pie + 6; y++) for (let x = 0; x < e_xProa(y) - 8; x++) if (e_bay(x, y) < (pie + 6 - y) / 7) pset(x, y, Cb[3]);
  for (let k = 0; k < 34; k++) { const x = Math.round(h(k, 1, 641) * 240), y = 138 + Math.round(h(k, 2, 641) * 40); if (x < e_xProa(y) - 12) rect(x, y, x + 2 + (k % 4), y, Cb[0]); }
  // la borda de la otra banda hasta la proa, con la regala y los barraganetes
  e_tablas(R, 14, ry + 4, 232, pie - 1, 3, O, 642);
  for (let x = 14; x <= 232; x++) { pset(x, ry, O[0]); pset(x, ry + 1, O[0]); pset(x, ry + 2, O[1]); pset(x, ry + 3, O[3]); for (let y = ry + 4; y < ry + 7; y++) if (e_bay(x, y) < 0.6 - (y - ry - 4) * 0.2) pset(x, y, O[3]); }
  for (let x = 30; x < 232; x += 22) { rect(x, ry + 4, x + 3, pie - 1, O[1]); rect(x, ry + 4, x, pie - 1, O[0]); rect(x + 3, ry + 4, x + 3, pie - 1, O[3]); pset(x + 1, ry + 10, hi); }
  for (let x = 40; x < 232; x += 44) { rect(x, pie - 3, x + 4, pie - 1, ne); pset(x + 2, pie - 1, tn(hex('#6a8aa0'))); }
  // la curva de la proa: la cara de dentro de la amura (en sombra, con sus tablas) y el canto de la regala que la remata
  for (let y = ry; y < 180; y++) { const xp = e_xProa(y), anc = Math.round(4 + Math.max(0, y - ry) * 0.16); for (let x = Math.round(xp) - anc; x < Math.round(xp); x++) { if (x < 228 && y < pie) continue; const v = (Math.round(xp) - x) / anc; pset(x, y, ((y + Math.round(x * 0.3)) % 4 === 0) ? O[3] : v < 0.35 ? O[2] : O[1]); } }
  for (let y = ry; y < 180; y++) { const xp = Math.round(e_xProa(y)); pset(xp, y, O[0]); pset(xp + 1, y, O[0]); pset(xp + 2, y, O[1]); pset(xp + 3, y, O[3]); }
  for (const [y, x] of [[124, 0], [142, 0], [160, 0]]) { const xp = Math.round(e_xProa(y)); rect(xp - 6, y, xp - 1, y + 2, O[1]); rect(xp - 6, y, xp - 1, y, O[0]); }
  // el escobén (el agujero por donde sale la gúmena) en la amura
  { const ey = 154, xp = Math.round(e_xProa(ey)); disco(xp - 4, ey, 3, ne); pset(xp - 5, ey - 2, hiL); }
  // EL TRINQUETE en el borde izquierdo, con sus zunchos y trincas, y el cabillero a su pie
  const tx = G.trinquete;
  for (let y = 0; y < 154; y++) for (let x = 0; x <= tx; x++) { const u = x / tx; pset(x, y, u < 0.25 ? O[1] : u < 0.6 ? O[2] : O[3]); if (x === tx - 3 && y % 9 < 3) pset(x, y, O[0]); }
  for (let y = 46; y < 150; y += 20) { rect(0, y, tx, y + 1, hi); pset(tx - 2, y, hiL); }
  for (let y = 58; y < 66; y++) for (let x = 0; x <= tx; x++) pset(x, y, ((x + y * 2) & 3) === 0 ? cabS : cab);
  rect(0, 140, 24, 143, O[1]); rect(0, 140, 24, 140, O[0]); rect(0, 144, 24, 144, O[3]); rect(21, 145, 23, 156, O[2]);
  for (let x = 15; x < 24; x += 4) { rect(x, 135, x, 145, cabL); linea(x, 135, x - 10, 0, tn(hex('#4a3a2a'))); }
  // la jarcia del trinquete: los obenques que bajan a las vigotas de la regala y los flechastes
  const vig = [30, 44, 58, 72];
  vig.forEach((vx, i) => { linea(tx + 1, 24 + i * 4, vx, ry - 2, jar); disco(vx, ry - 2, 2, O[3]); pset(vx, ry - 2, O[1]); pset(vx - 1, ry - 3, O[0]); rect(vx, ry - 1, vx, ry + 8, hi); });
  for (let y = 40; y < ry - 4; y += 5) for (let i = 0; i < vig.length - 1; i++) { const xa = (k) => Math.round(tx + 1 + (vig[k] - tx - 1) * (y - 24 - k * 4) / (ry - 2 - 24 - k * 4)); linea(xa(i), y, xa(i + 1), y, cabS); }
  // EL CAMPANARIO: dos pies derechos con su tornapunta, el yugo y el tejadillo de tablas (la campana se pinta en cada
  // fotograma, porque se mece)
  { const [bx] = G.campana;
    for (const s of [-1, 1]) { rect(bx + s * 9 - 1, 90, bx + s * 9 + 1, pie + 2, O[1]); rect(bx + s * 9 - 1, 90, bx + s * 9 - 1, pie + 2, O[0]); rect(bx + s * 9 + 1, 90, bx + s * 9 + 1, pie + 2, O[3]); linea(bx + s * 9, 118, bx + s * 16, pie + 2, O[2]); }
    rect(bx - 12, 93, bx + 12, 95, O[0]); rect(bx - 12, 96, bx + 12, 96, O[3]);
    poligono([[bx - 15, 92], [bx, 84], [bx + 15, 92]], (x, y) => ((x - bx + 20) % 4 === 0 ? O[3] : y < 88 ? O[0] : O[1]));
    linea(bx - 15, 92, bx, 84, O[3]); linea(bx, 84, bx + 15, 92, O[3]); disco(bx, 83, 1, ocre);
    rect(bx - 10, pie + 3, bx + 10, pie + 4, Cb[3]); }
  // LAS BITAS con la gúmena: dos postes con su travesaño, y el cable grueso adujado que va por la cubierta al escobén
  { const [b0, b1] = G.bitas;
    for (const bx of [b0, b1]) { rect(bx - 3, 122, bx + 3, 144, O[1]); rect(bx - 3, 122, bx - 2, 144, O[0]); rect(bx + 2, 122, bx + 3, 144, O[3]); rect(bx - 4, 120, bx + 4, 122, O[0]); rect(bx - 3, 145, bx + 5, 146, Cb[3]); }
    rect(b0 - 2, 128, b1 + 2, 132, O[1]); rect(b0 - 2, 128, b1 + 2, 128, O[0]); rect(b0 - 2, 132, b1 + 2, 132, O[3]);
    for (let i = 0; i <= 40; i++) { const u = i / 40, x = Math.round(b1 + 2 + (Math.round(e_xProa(154)) - 6 - b1 - 2) * u), y = Math.round(140 + 14 * u + Math.sin(u * Math.PI) * 3); for (let k = 0; k < 3; k++) pset(x, y + k, ((x + k) & 1) ? cab : k === 0 ? cabL : cabS); }
    for (let r = 10; r >= 3; r -= 2) for (let a = 0; a < 6.3; a += 0.05) pset(Math.round(b0 - 16 + Math.cos(a) * r), Math.round(152 + Math.sin(a) * r * 0.38), (Math.floor(a * 4 + r) & 1) ? cab : cabS); }
  // la chimenea del fogón (de hierro, con su sombrerete) y una rejilla
  { const cx = G.chimenea; rect(cx - 2, 110, cx + 2, pie + 1, hi); rect(cx - 2, 110, cx - 2, pie + 1, hiL); rect(cx - 4, 107, cx + 4, 109, hi); rect(cx - 4, 107, cx + 4, 107, hiL); rect(cx - 3, pie + 2, cx + 4, pie + 3, Cb[3]); }
  poligono([[116, 138], [150, 138], [153, 146], [113, 146]], (x, y) => ((x & 3) === 0 || (y & 1) === 0 ? O[1] : ne)); rect(112, 146, 154, 147, O[2]); rect(112, 146, 154, 146, O[0]);
  // EL BAUPRÉS: sale de la roda en diagonal, a la derecha y abajo, con sus trincas, la cebadera aferrada y el asta
  { const [[x0, y0], [x1, y1]] = G.baupres;
    for (let x = x0; x <= x1; x++) { const u = (x - x0) / (x1 - x0), y = y0 + (y1 - y0) * u, w = 3.4 - u * 1.2; for (let yy = Math.round(y - w); yy <= Math.round(y + w); yy++) { const v = (yy - y + w) / (2 * w); pset(x, yy, v < 0.25 ? O[0] : v < 0.6 ? O[1] : v < 0.85 ? O[2] : O[3]); } }
    for (let x = x0 + 6; x < x0 + 16; x += 2) { const y = y0 + (y1 - y0) * (x - x0) / (x1 - x0); linea(x, Math.round(y - 4), x + 1, Math.round(y + 6), (x & 2) ? cab : cabS); }
    const sx = 298, sy = Math.round(y0 + (y1 - y0) * (sx - x0) / (x1 - x0)); rect(sx - 1, sy - 2, sx + 1, sy + 14, O[2]); rect(sx - 1, sy - 2, sx - 1, sy + 14, O[0]);
    for (let y = sy + 3; y < sy + 13; y++) for (let x = sx - 4; x <= sx + 4; x++) { const u = (x - sx + 4) / 8; if (Math.abs(x - sx) > 3 - (y > sy + 10 ? 1 : 0)) continue; pset(x, y, u < 0.3 ? tn(e_P.lonaL) : u < 0.7 ? tn(e_P.lona) : tn(e_P.lonaS)); }
    for (let y = sy + 5; y < sy + 13; y += 3) rect(sx - 3, y, sx + 3, y, cabS);
    const ax = G.asta, ay = Math.round(y0 + (y1 - y0) * (ax - x0) / (x1 - x0)); rect(ax, 108, ax + 1, ay, O[2]); rect(ax, 108, ax, ay, O[0]); disco(ax, 107, 1, ocre);
    linea(x1, y1 + 2, 270, 150, jar); linea(x1 - 30, y1 - 1, 268, 152, jar); }
  // LA SERVIOLA con el ancla colgada: la cabeza de gato, el arganeo, el cepo de madera con sus zunchos, la caña, los
  // brazos y las uñas
  { const [[s0, sy0], [s1, sy1]] = G.serviola;
    for (let x = s0; x <= s1; x++) { const y = Math.round(sy0 + (sy1 - sy0) * (x - s0) / (s1 - s0)); rect(x, y - 2, x, y + 2, O[1]); pset(x, y - 2, O[0]); pset(x, y + 2, O[3]); }
    rect(s1 - 3, sy1 - 3, s1 + 1, sy1 + 3, O[2]); disco(s1 - 1, sy1, 1, ocre);
    const [ax, ay] = G.ancla;
    R.anillo(ax, ay + 1, 2.5, hi); linea(ax, ay - 2, s1 - 1, sy1 + 2, cabS);
    rect(ax - 10, ay + 5, ax + 10, ay + 7, O[1]); rect(ax - 10, ay + 5, ax + 10, ay + 5, O[0]); rect(ax - 10, ay + 7, ax + 10, ay + 7, O[3]); rect(ax - 4, ay + 5, ax - 3, ay + 7, hi); rect(ax + 3, ay + 5, ax + 4, ay + 7, hi);
    rect(ax - 1, ay + 3, ax + 1, ay + 28, hi); rect(ax - 1, ay + 3, ax - 1, ay + 28, hiL);
    for (const s of [-1, 1]) { for (let i = 0; i <= 10; i++) { const a = i / 10 * 1.2, px = Math.round(ax + s * Math.sin(a) * 10), py = Math.round(ay + 29 - (1 - Math.cos(a)) * 9); rect(px - 1, py - 1, px + 1, py, hi); pset(px, py - 1, hiL); }
      poligono([[ax + s * 8, ay + 22], [ax + s * 13, ay + 18], [ax + s * 12, ay + 25]], hi); pset(ax + s * 11, ay + 20, hiL); }
    disco(ax, ay + 29, 2, hi); }
}

// la campana que se mece con el balance (y a ratos tañe: el badajo golpea), el cabo del badajo que cuelga
function e_campana(R, t, tn, x, y) {
  const Bz = [e_P.bronceL, e_P.bronce, e_P.bronceS, e_P.bronceD].map(tn), a = Math.sin(t * 0.8) * 0.12 + (Math.sin(t * 0.37) > 0.92 ? Math.sin(t * 14) * 0.1 : 0);
  const ca = Math.cos(a), sa = Math.sin(a), P = (u, v) => [Math.round(x + u * ca - v * sa), Math.round(y + u * sa + v * ca)];
  R.rect(x - 1, y - 4, x + 1, y - 2, tn(e_P.hierro));
  for (let v = 0; v <= 12; v++) { const w = 2.5 + v * 0.38 + (v > 10 ? 1 : 0); for (let u = -w; u <= w; u += 0.5) { const [px, py] = P(u, v); const k = (u + w) / (2 * w); R.pset(px, py, v === 12 ? Bz[3] : v === 10 ? Bz[0] : k < 0.25 ? Bz[0] : k < 0.6 ? Bz[1] : k < 0.85 ? Bz[2] : Bz[3]); } }
  const [bx, by] = P(Math.sin(t * 0.8 + 0.6) * 1.2, 14); R.disco(bx, by, 1, Bz[3]);
  for (let i = 0; i < 12; i++) { const [rx, ry2] = P(Math.sin(t * 0.8 + 1 + i * 0.1) * i * 0.25, 15 + i); R.pset(rx, ry2, i % 2 ? tn(e_P.cab) : tn(e_P.cabS)); }
}

// el torrotito (la banderita de proa) que restalla: blanca con la cruz de Borgoña (aspa roja de troncos)
function e_borgona(R, t, x, y, w, hh, dir, tn, k = 0) {
  const bl = tn(hex('#f4f0e6')), blS = tn(hex('#c8c0b0')), rj = tn(C.borgona), rjS = tn(hex('#7a1a1a'));
  for (let i = 0; i < w; i++) { const u = i / w, ond = Math.sin(t * 7 + k - i * 0.6) * (0.6 + u * 1.6), sh = Math.cos(t * 7 + k - i * 0.6) > 0.3;
    for (let j = 0; j < hh; j++) { const v = j / hh, X = x + dir * i, Y = Math.round(y + j + ond);
      const aspa = Math.abs(u - v) < 0.14 || Math.abs(u - (1 - v)) < 0.14; R.pset(X, Y, aspa ? (sh ? rjS : rj) : sh ? blS : bl); } }
}

// las cuatro velas inglesas en el horizonte, a tamaño tam (0,3 diminutas … 3 enormes, con el casco a la vista): x0 el
// centro del grupo, vi 0–1 cuánto han subido sobre el horizonte; devuelve dónde están
function e_ingleses(R, t, hor, x0, vi, tam, tn) {
  const s = 0.48 * Math.pow(tam, 1.25), sep = 10 + 14 * tam, out = [];
  for (let k = 0; k < 4; k++) { const u = e_lim(vi * 4 - k * 0.6); if (u <= 0) continue; const x = Math.round(x0 + (k - 1.5) * sep + (k === 3 ? sep * 0.25 : 0)), sc = s * (k === 3 ? 0.72 : 1);
    e_velero(R, x, hor + 1 + Math.round(sc * 2), sc, t, [tn(hex('#5a4630')), tn(hex('#f4ecdc')), tn(hex('#c8bca4')), tn(hex('#c82a2a'))], -1, 5 + k, tam < 1.5 ? 1 - u * 0.75 : 1 - u);
    out.push([x, hor]); }
  return out;
}

// 'cubierta' cerca: EL CASTILLO DE PROA
function e_castillo(R, t, o, luz) {
  const tn = e_tn(luz), G = e_CA, bob = Math.round(3 * Math.sin(t * 0.8)), hor = G.hor + bob;
  R.copiar(e_capa(R, 'sj-cielo:' + luz + ':' + G.hor, () => e_cieloFijo(R, luz, G.hor)));
  const sx = luz === 'atardecer' ? 186 : 120;
  if (luz === 'atardecer') { R.halo(sx, hor - 10, 24, [hex('#f8b070'), hex('#fcd090'), hex('#ffe8b0')], 0.9); R.disco(sx, hor - 10, 6, hex('#fff0c8')); }
  if (luz === 'noche') for (let k = 0; k < 60; k++) { const x = Math.round(h(k, 1, 661) * 319), y = Math.round(24 + h(k, 2, 661) * (G.hor - 34)); if (Math.sin(t * (1 + h(k, 3, 661) * 3) + k) > -0.3) R.pset(x, y, hex(k % 5 ? '#8a94c0' : '#e8ecff')); }
  e_nubes(R, t, hor, luz, Math.round(bob * 0.4), 1.2, 36);
  e_mar(R, t, hor, 179, luz, luz === 'dia' ? null : sx);
  const vel = (o.velasInglesas ?? 0) > 0 ? e_ingleses(R, t, hor, 206, o.velasInglesas, o.tamVelas ?? 1, tn) : [];
  if (luz !== 'noche') e_gaviotas(R, t, 5, 50, 92, tn(hex(luz === 'dia' ? '#f8f8f8' : '#ffe0c0')), 3, -20, 280);
  // la ola de proa: espuma que nace de la roda y se abre, y los rociones cuando la proa cabecea y pica
  const ox = 262, pica = Math.max(0, -Math.sin(t * 0.8 - 0.4));
  for (let k = 0; k < 40; k++) { const u = (k / 40 + t * 0.15) % 1, x = Math.round(ox + 8 + u * 60 + Math.sin(k) * 3), y = Math.round(170 + u * 8 + Math.sin(t * 2 + k) * 1.5); if (x < 320) { R.pset(x, y, hex('#f4fbff')); if (k % 3 === 0) R.pset(x + 1, y + 1, hex('#bcd8ee')); } }
  if (pica > 0.6) for (let k = 0; k < 26; k++) { const a = (pica - 0.6) / 0.4, x = Math.round(ox + 10 + h(k, 1, 671) * 40), y = Math.round(176 - a * (14 + h(k, 2, 671) * 22) + (k % 3)); R.pset(x, y, hex(k % 4 ? '#e8f4fa' : '#ffffff')); }
  e_calco(R, e_capa(R, 'sj-castillo:' + luz, () => e_castilloFijo(R, luz)));
  // la campana, el torrotito, el humo del fogón y el marinero que trepa por la jarcia del trinquete
  e_campana(R, t, tn, G.campana[0], G.campana[1]);
  e_borgona(R, t, G.asta + 2, 108, 14, 9, -1, tn, 1);
  for (let k = 0; k < 7; k++) { const u = ((t * 0.22 + k / 7) % 1), x = Math.round(G.chimenea + u * 26 + Math.sin(t + k) * 2), y = Math.round(105 - u * 46), r = 1 + u * 4; R.disco(x, y, r, e_mezcla(tn(hex('#b8b4ac')), hex(e_CIELO[luz][4]), u * 0.8)); }
  { const u = (Math.sin(t * 0.3) + 1) / 2, y = Math.round(108 - u * 46); e_marinero(R, Math.round(16 + 36 * (y - 30) / 84), y, t, 1, 'sube', 1, tn); }
  return { suelo: 156, libre: [100, 200], horizonte: hor, velas: vel, campana: G.campana, ancla: G.ancla, bitas: [G.bitas[0], G.bitas[1], 144], baupres: G.baupres, regala: G.regala };
}

// lo de delante en el castillo: la borda de esta banda en la esquina de abajo a la izquierda (regala, cabillero con sus
// cabillas y una aduja colgada)
function e_castilloDelante(R, t, o, luz) {
  const tn = e_tn(luz), O = e_mad(tn, 'obra'), cab = tn(e_P.cab), cabS = tn(e_P.cabS), cabL = tn(e_P.cabL), hi = tn(e_P.hierro);
  for (let x = 0; x <= 84; x++) { const top = Math.round(160 + x * 0.12); for (let y = top; y < 180; y++) { const v = y - top; R.pset(x, y, v < 2 ? O[0] : v < 4 ? O[1] : v === 4 ? O[3] : ((y + (x >> 4)) % 3 === 0 ? O[3] : x > 80 ? O[2] : O[1])); } }
  for (let y = 162; y < 180; y++) { R.pset(85, y, O[3]); R.pset(84, y, O[2]); }
  for (let x = 14; x < 80; x += 12) { const top = Math.round(160 + x * 0.12); R.rect(x, top - 7, x, top, cabL); R.pset(x, top - 7, O[0]); }
  for (let a = 0; a < 6.3; a += 0.06) for (const r of [4, 6]) R.pset(Math.round(38 + Math.cos(a) * r * 0.6), Math.round(172 + Math.sin(a) * r), (Math.floor(a * 3 + r) & 1) ? cab : cabS);
  R.rect(62, 167, 66, 170, hi);
  return {};
}

// la geometría de 'gavias' general (mirando hacia abajo y hacia popa desde la verga de gavia): el horizonte, el casco
// del San José muy abajo (la popa arriba, en y 102; el costado más cercano abajo), la mesana, los faroles de popa, la
// escotilla mayor, la verga mayor por debajo de nosotros, nuestra verga (delante) y el marchapié; el Expedition a la
// izquierda
const e_GV = { hor: 30, popa: 102, cx: 160, escotilla: [160, 160], mesana: [160, 128, 94], verga: 90, marchapie: 96, vergaMayor: 170, expedition: [58, 64] };

// el medio ancho del casco a la altura y (la popa redonda arriba, más ancho hacia nosotros)
const e_gvAncho = (y) => (y < e_GV.popa ? 0 : (40 + (y - e_GV.popa) * 0.34) * Math.min(1, Math.sqrt((y - e_GV.popa + 2) / 8)));

// las doce portas del San José que se ven desde arriba (seis por banda), cada una con su ritmo de disparo
const e_GV_PORTAS = Array.from({ length: 12 }, (_, i) => { const lado = i < 6 ? -1 : 1, y = 120 + (i % 6) * 10; return { lado, y, x: Math.round(e_GV.cx + lado * (e_gvAncho(y) + 2)), per: 2.3 + h(i, 1, 801) * 1.9, fase: h(i, 2, 801) * 4 }; });

// una bocanada de humo: cinco bolas alrededor del centro (fijas por sem), con su sombra y su luz; abajo true: la luz
// viene de abajo (el fuego), si no, de arriba. cols = [sombra, cuerpo, luz]
function e_humo(R, x, y, r, sem, cols, abajo = false) {
  const B = [[0, 0, 1], [-0.72, 0.22, 0.74], [0.7, 0.18, 0.7], [-0.32, -0.56, 0.72], [0.42, -0.5, 0.6]].map(([dx, dy, k], i) => [dx + (h(i, sem, 891) - 0.5) * 0.3, dy + (h(i, sem, 892) - 0.5) * 0.3, k]);
  for (const [dx, dy, k] of B) R.disco(x + dx * r + 1, y + dy * r + 1, r * k, cols[0]);
  for (const [dx, dy, k] of B) R.disco(x + dx * r, y + dy * r, r * k * 0.9, cols[1]);
  if (r > 2) for (const [dx, dy, k] of B) R.disco(x + dx * r - r * 0.2, y + dy * r + (abajo ? r * 0.32 : -r * 0.32), r * k * 0.42, cols[2]);
}

// ¿dispara la porta p en el instante t? devuelve la edad del fogonazo (0 … per) del ciclo en curso y si ese ciclo dispara
function e_disparo(p, t, k, fog) { const c = Math.floor((t + p.fase) / p.per) + k, edad = t + p.fase - c * p.per; return { edad, sale: fog > 0 && h(c, p.y + p.lado * 7, 802) < fog }; }

// el fondo fijo de 'gavias' general: el cielo de noche y la mar negra, el casco del San José visto desde arriba (la
// tablazón que fuga hacia popa, la regala con su canto, el alcázar y la toldilla con sus balaustradas, los cañones de
// la cubierta alta, la escotilla, los botes en el combés), la mesana con su entena y su cofa, la verga mayor aferrada
// por debajo de nosotros, y el marchapié con sus estribos y los cabos que bajan y convergen hacia la cubierta
function e_gaviasFijo(R) {
  const tn = e_tn('noche'), tc = (c) => e_mezcla(c, hex('#1c1a30'), 0.5), G = e_GV, cx = G.cx, O = e_mad(tc, 'obra'), Cb = e_mad(tc, 'cub'), jar = hex('#0a0806'), cab = tn(e_P.cab), cabS = tn(e_P.cabS), hi = tn(e_P.hierro), ne = hex('#06060a');
  const { pset, rect, linea, disco, poligono } = R;
  e_cieloFijo(R, 'noche', G.hor);
  // la mar de noche desde arriba: casi negra, con mar de fondo en bandas tramadas
  const M = ['#141c38', '#0e1530', '#0a1026', '#070b1c', '#05081a'].map(hex);
  for (let y = G.hor; y < 180; y++) for (let x = 0; x < 320; x++) { const d = (y - G.hor) / 150 * 4, i = Math.min(3, Math.floor(d)), f = d - i; let c = e_bay(x, y) < f ? M[i + 1] : M[i];
    if (Math.sin(x * 0.09 + y * 0.55 + Math.sin(y * 0.2) * 2) > 0.92 - (y - G.hor) * 0.0008) c = M[0]; pset(x, y, c); }
  pset(0, G.hor, M[0]); for (let x = 0; x < 320; x++) pset(x, G.hor, hex('#1e2848'));
  // EL SAN JOSÉ VISTO DESDE ARRIBA: el costado (franja oscura) y la regala
  for (let y = G.popa - 2; y < 180; y++) { const w = e_gvAncho(y); if (w <= 0) continue;
    for (let x = Math.round(cx - w - 4); x <= Math.round(cx + w + 4); x++) { const d = Math.abs(x - cx), borde = w - d;
      let c; if (borde < -1) c = d > w + 3 ? O[3] : tn(hex('#3a2416')); else if (borde < 1.5) c = O[0]; else if (borde < 3) c = O[2];
      else { const k = (x - cx) / Math.max(4, (y - 70) * 0.11), j = Math.abs(k - Math.round(k)); c = j < 0.09 ? Cb[3] : h(Math.round(k), y >> 3, 803) > 0.7 ? Cb[2] : Cb[1]; if ((y + Math.round(k) * 7) % 23 === 0) c = Cb[3]; }
      pset(x, y, c); } }
  // las cintas ocres del costado y las portas (cerradas: cuadritos oscuros; en cada fotograma se encienden)
  for (const p of e_GV_PORTAS) rect(p.x - 1, p.y - 1, p.x + 1, p.y + 1, ne);
  // la toldilla (popa) y el alcázar: dos escalones con su balaustrada a lo ancho
  for (const [yb, k] of [[116, 0.8], [138, 1]]) { const w = e_gvAncho(yb) - 2; rect(Math.round(cx - w), yb, Math.round(cx + w), yb + 1, O[3]); rect(Math.round(cx - w), yb - 2, Math.round(cx + w), yb - 1, O[0]);
    for (let x = Math.round(cx - w); x <= cx + w; x += 3) pset(x, yb - 1, O[2]); for (let x = Math.round(cx - w); x <= cx + w; x++) pset(x, yb + 2, Cb[3]); }
  // los cañones de la cubierta alta: las cañas que asoman hacia las bandas
  for (let y = 146; y < 180; y += 11) for (const s of [-1, 1]) { const x0 = Math.round(cx + s * (e_gvAncho(y) - 12)); linea(x0, y, x0 + s * 9, y, tn(C.bronceS)); linea(x0, y - 1, x0 + s * 9, y - 1, tn(C.bronce)); rect(Math.min(x0, x0 - s * 3), y - 1, Math.max(x0, x0 - s * 3), y + 1, O[2]); }
  // la escotilla mayor (la boca: en cada fotograma se ilumina con el fuego de abajo) y el enjaretado
  { const [ex, ey] = G.escotilla; rect(ex - 12, ey - 6, ex + 12, ey + 6, O[0]); rect(ex - 11, ey - 5, ex + 11, ey + 5, ne); for (let x = ex - 11; x <= ex + 11; x += 3) rect(x, ey - 5, x, ey + 5, O[3]); }
  // el bote del combés, boca abajo sobre sus calzos
  poligono([[cx - 30, 150], [cx - 20, 145], [cx - 14, 150], [cx - 20, 156]], O[1]); linea(cx - 30, 150, cx - 14, 150, O[0]);
  // la mesana: el palo que sube hacia nosotros, su cofa y la entena cruzada con la vela aferrada
  { const [mx, my0, my1] = G.mesana; for (let y = my1; y <= my0; y++) { const w = 1 + Math.round((my0 - y) / 26); for (let x = mx - w; x <= mx + w; x++) pset(x, y, x === mx - w ? O[0] : x === mx + w ? O[3] : O[1]); }
    R.disco(mx, my0 + 1, 3, Cb[3]); for (let x = mx - 9; x <= mx + 9; x++) { pset(x, 104, O[0]); pset(x, 105, O[2]); } rect(mx - 9, 103, mx + 9, 103, hex('#6a2a22'));
    linea(mx - 30, 118, mx + 30, 92, O[2]); linea(mx - 30, 117, mx + 30, 91, O[0]);
    for (let i = 0; i <= 54; i++) { const u = i / 54, x = Math.round(mx - 27 + 54 * u), y = Math.round(116 - 24 * u); for (let k = 1; k <= 2 + Math.round(Math.sin(u * Math.PI) * 2); k++) pset(x, y + k, k === 1 ? tn(e_P.lonaS) : tn(e_P.lonaD)); }
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) linea(mx, my1 + 4, Math.round(cx + s * (e_gvAncho(128) - 1)), 124 + i * 6, jar); }
  // los faroles de popa (los fanales: el cristal se enciende en cada fotograma) con su pescante
  for (const [fx, fy] of [[cx - 11, G.popa + 2], [cx, G.popa - 1], [cx + 11, G.popa + 2]]) { rect(fx - 2, fy - 3, fx + 2, fy + 2, hex('#3a2a14')); }
  // LA VERGA MAYOR por debajo de nosotros, cruzada, con el papahígo aferrado y sus brazas
  { const vy = G.vergaMayor; for (let x = 36; x <= 284; x++) { const w = 2 + Math.round(1.4 * (1 - Math.abs(x - cx) / 124)); for (let y = vy - w; y <= vy + 1; y++) pset(x, y, y === vy - w ? O[0] : y === vy + 1 ? O[3] : O[1]); }
    for (let x = 42; x <= 278; x++) { const g = Math.round(3 + 2 * Math.sin((x - 42) / 236 * Math.PI) + Math.sin(x * 0.7) * 0.7); for (let y = vy + 2; y <= vy + 1 + g; y++) pset(x, y, y === vy + 2 ? tn(e_P.lona) : tn(e_P.lonaS)); pset(x, vy + 2 + g, tn(e_P.lonaD)); }
    for (let x = 52; x < 278; x += 13) rect(x, vy + 1, x, vy + 6, cabS); }
  // los cabos que bajan de nuestra verga hacia la verga mayor y la cubierta (escotas, chafaldetes y brazas) y convergen
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) linea(Math.round(cx + s * (150 - i * 18)), G.verga + 3, Math.round(cx + s * (70 + i * 16)), G.vergaMayor - 3, jar);
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) linea(Math.round(cx + s * (6 + i * 4)), G.verga + 4, Math.round(cx + s * (40 + i * 10)), G.vergaMayor - 2, hex('#14100c'));
  // el marchapié (el cabo donde apoya los pies el marinero) en catenaria bajo la verga, con sus estribos
  for (let x = 14; x <= 306; x++) { const y = Math.round(G.marchapie - 5 + 5 * (1 - ((x - cx) / 146) ** 2)); pset(x, y, cab); pset(x, y + 1, cabS); }
  for (const ex of [52, 112, 208, 268]) { const y = Math.round(G.marchapie - 5 + 5 * (1 - ((ex - cx) / 146) ** 2)); linea(ex, G.verga + 2, ex, y, cabS); }
}

// el Expedition a la izquierda, a tiro de pistola: el casco oscuro con sus dos baterías de portas encendidas, las velas
// apenas iluminadas, los faroles de popa y sus fogonazos hacia nosotros (fog 0–1), con el humo que sube
function e_expedition(R, t, fog) {
  const [ex, ey] = e_GV.expedition, tn = e_tn('noche');
  e_velero(R, ex, ey, 2.7, t * 0.4, [hex('#120e0c'), tn(hex('#8a8070')), tn(hex('#5a5248')), tn(hex('#c82a2a'))], 1, 9);
  for (let i = 0; i < 9; i++) for (const yy of [ey - 5, ey - 2]) { const x = ex - 18 + i * 5; R.pset(x, yy, hex(Math.sin(t * 3 + i) > 0.7 ? '#ffd070' : '#c87a30')); }
  R.halo(ex - 24, ey - 8, 7, [hex('#3a2a20'), hex('#8a6a3a')], 0.8); R.pset(ex - 24, ey - 8, hex('#fff0a0'));
  for (let i = 0; i < 5; i++) { const per = 2.1 + i * 0.37, c = Math.floor((t + i) / per), edad = t + i - c * per; if (fog <= 0 || h(c, i, 811) > fog) continue;
    const x = ex - 14 + i * 9, y = ey - 4;
    if (edad < 0.22) { const r = 3 + (0.22 - edad) * 14; R.disco(x + 4, y, r, hex('#ffb850')); R.disco(x + 4, y, r * 0.55, hex('#fff4c0')); R.linea(x, y, x + 10 + r, y, hex('#ffffff')); }
    const u = edad / per; if (u < 0.95) { const k = u * 0.7; e_humo(R, Math.round(x + 8 + u * 22), Math.round(y - 2 - u * 22), 2 + u * 6, i + c * 7, [e_mezcla(hex('#3a3438'), hex('#0e1430'), k), e_mezcla(hex('#5a5458'), hex('#0e1430'), k), e_mezcla(hex('#7a7276'), hex('#0e1430'), k)]); } }
}

// los fogonazos de las portas del San José, el humo que sube iluminado y el fuego entre cubiertas (portas y escotilla
// que se encienden de naranja, el halo que crece, llamas y pavesas, el reflejo en la mar), según o.fogonazos y o.fuego
function e_gaviasVida(R, t, o) {
  const G = e_GV, fog = e_lim(o.fogonazos ?? 0), fu = e_lim(o.fuego ?? 0), cx = G.cx;
  // el reflejo naranja en la mar a los dos costados (rielan)
  if (fu > 0.05 || fog > 0) for (let y = 112; y < 180; y += 2) for (const s of [-1, 1]) { const w = e_gvAncho(y) + 5; for (let k = 0; k < 4; k++) { const x = Math.round(cx + s * (w + 2 + k * 5 + h(k, y, Math.floor(t * 4)) * 6)); if (h(x, y, Math.floor(t * 6) + 3) < 0.25 + fu * 0.6) R.pset(x, y, hex(fu > 0.5 && k < 2 ? '#e8782a' : '#8a4a2a')); } }
  // el fuego entre cubiertas: las portas que se encienden y la escotilla
  for (const p of e_GV_PORTAS) { const v = fu * (0.6 + 0.4 * Math.sin(t * 9 + p.y)); if (v > 0.15) { R.rect(p.x - 1, p.y - 1, p.x + 1, p.y + 1, hex(v > 0.6 ? '#ffc860' : '#e0702a')); if (v > 0.5) R.pset(p.x + p.lado * 2, p.y, hex('#ff9a3a')); } }
  { const [ex, ey] = G.escotilla; if (fu > 0) { R.halo(ex, ey, 18 + fu * 26, [hex('#3a1e1a'), hex('#7a3a1e'), hex('#c8642a'), hex('#f0a040')], 0.5 + fu * 0.9);
      for (let y = ey - 5; y <= ey + 5; y++) for (let x = ex - 11; x <= ex + 11; x++) if ((x - ex + 11) % 3 && h(x, y, Math.floor(t * 8)) < 0.3 + fu * 0.7) R.pset(x, y, hex(h(x, y, Math.floor(t * 10) + 1) > 0.6 ? '#ffe08a' : '#ff8a2a'));
      if (fu > 0.35) for (let k = 0; k < 10; k++) { const u = ((t * 1.3 + k / 10) % 1), x = Math.round(ex - 9 + h(k, 1, 821) * 18 + Math.sin(t * 5 + k) * 2), y = Math.round(ey - 4 - u * (8 + fu * 16)); R.pset(x, y, hex(u < 0.4 ? '#fff0a0' : u < 0.7 ? '#ffa040' : '#c84a1a')); if (u < 0.5) R.pset(x + 1, y, hex('#ff8a2a')); } } }
  // los faroles de popa
  for (const [fx, fy] of [[cx - 11, G.popa + 2], [cx, G.popa - 1], [cx + 11, G.popa + 2]]) { R.halo(fx, fy, 9, [hex('#2a2030'), hex('#6a5038'), hex('#c89048')], 0.9); R.rect(fx - 1, fy - 2, fx + 1, fy + 1, hex(Math.sin(t * 8 + fx) > 0 ? '#fff0a0' : '#ffd070')); }
  // la gente diminuta en cubierta (las dotaciones que van y vienen)
  for (let k = 0; k < 9; k++) { const y = 122 + Math.round(h(k, 1, 831) * 52), w = e_gvAncho(y) - 8, x = Math.round(cx + Math.sin(t * (0.5 + h(k, 2, 831)) + k * 2) * w * 0.8); R.pset(x, y, hex('#d8c8a8')); R.pset(x, y + 1, hex(k % 2 ? '#6a2a22' : '#2a3a5a')); }
  // los fogonazos y el humo (los dos últimos ciclos de cada porta)
  for (const p of e_GV_PORTAS) for (const k of [0, -1]) { const { edad, sale } = e_disparo(p, t, k, fog); if (!sale) continue;
    if (k === 0 && edad < 0.25) { const r = 3 + (0.25 - edad) * 22, fx = p.x + p.lado * (3 + r * 0.6); R.halo(fx, p.y, r * 2.2, [hex('#3a2a2a'), hex('#a06a3a'), hex('#f0b050')], 1); R.disco(fx, p.y, r, hex('#ffc860')); R.disco(fx, p.y, r * 0.5, hex('#fffbe0')); }
    const u = edad / p.per; if (u > 0.98) continue;
    const px = Math.round(p.x + p.lado * (7 + u * 18)), py = Math.round(p.y - u * 44), r = 2.5 + u * 8, lit = e_lim(1 - u * 1.5) * 0.7 + fu * 0.3, fade = e_lim((u - 0.55) / 0.45) * 0.7;
    const cl = (c, l) => e_mezcla(e_mezcla(hex(c), hex('#e08a40'), lit * l), hex('#0a1026'), fade);
    e_humo(R, px, py, r, p.y + p.lado * 3 + k, [cl('#2e2a30', 0.3), cl('#4a4448', 0.45), cl('#6a6266', 0.75)], true); }
  // las pavesas que suben del fuego
  if (fu > 0.2) for (let k = 0; k < 18 * fu; k++) { const u = ((t * 0.35 + h(k, 1, 841)) % 1), x = Math.round(G.escotilla[0] + (h(k, 2, 841) - 0.5) * 40 + Math.sin(t * 2 + k) * 6), y = Math.round(G.escotilla[1] - u * 120); if (y > 2) R.pset(x, y, hex(u < 0.5 ? '#ffd070' : '#c8582a')); }
}

// 'gavias' general: MIRANDO HACIA ABAJO DESDE LA VERGA DE GAVIA
function e_gavias(R, t, o) {
  const G = e_GV;
  R.copiar(e_capa(R, 'sj-gavias', () => e_gaviasFijo(R)));
  // las estrellas que titilan y el humo que cruza el cielo
  for (let k = 0; k < 50; k++) { const x = Math.round(h(k, 1, 851) * 319), y = Math.round(h(k, 2, 851) * (G.hor - 3)); if (y > 20 || x < 16 || x > 176) { if (Math.sin(t * (1.2 + h(k, 3, 851) * 3) + k) > -0.2) R.pset(x, y, hex(k % 6 ? '#7a84b0' : '#e8ecff')); } }
  for (let k = 0; k < 4; k++) { const x = ((h(k, 1, 852) * 420 - t * (3 + k)) % 420 + 420) % 420 - 50, y = 16 + k * 5; e_nube(R, Math.round(x), y, 34 + k * 6, k + 20, [hex('#0c0e1c'), hex('#1a1a28'), hex('#2a2632')]); }
  e_expedition(R, t, e_lim(o.fogonazos ?? 0));
  e_gaviasVida(R, t, o);
  e_gaviaAferrada(R, t, e_lim((o.fuego ?? 0) * 0.6 + 0.15));
  return { suelo: G.marchapie, libre: [100, 200], horizonte: G.hor, verga: [20, 300, G.verga], marchapie: G.marchapie, cubierta: [G.cx, 150], escotilla: G.escotilla, faroles: [G.cx, G.popa], expedition: G.expedition };
}

// la gavia aferrada sobre nuestra verga, por detrás del marinero (se pinta en cada fotograma, después del humo): el
// rollo de lona con sus pliegues y los tomadores, encendido por debajo
function e_gaviaAferrada(R, t, luz) {
  const G = e_GV, tn = e_tn('noche'), L = [e_P.lonaL, e_P.lona, e_P.lonaS, e_P.lonaD].map((c) => e_mezcla(tn(c), c, 0.25)), na = hex('#e07a34');
  for (let x = 8; x <= 312; x++) { const g = 6 + 2.2 * Math.sin((x - 8) / 304 * Math.PI) + Math.sin(x * 0.21) * 1.1 + Math.sin(x * 0.067 + 1) * 0.9, y0 = Math.round(G.verga - 3 - g);
    const pl = Math.sin(x * 0.21 + 0.6), toma = ((x - 16) % 23 + 23) % 23;
    for (let y = y0; y <= G.verga - 2; y++) { const v = (y - y0) / g, k = v + pl * 0.18;
      let c = y === y0 ? L[1] : k < 0.3 ? L[0] : k < 0.62 ? L[1] : k < 0.86 ? L[2] : L[3]; if (toma === Math.round(v * 3) || toma === Math.round(v * 3) + 1) c = tn(e_P.cabS);
      R.pset(x, y, e_mezcla(c, na, luz * v * 0.55)); } }
}

// lo de delante en 'gavias' general: NUESTRA VERGA cruzada a la altura de la cintura del marinero (la cara queda libre)
// y, en los dos bordes, los paños de la gavia que cuelgan, iluminados por debajo con el naranja de los fogonazos y del
// fuego
function e_gaviasDelante(R, t, o) {
  const G = e_GV, tn = e_tn('noche'), fu = e_lim(o.fuego ?? 0), fog = e_lim(o.fogonazos ?? 0);
  let fl = 0; for (const p of e_GV_PORTAS) { const { edad, sale } = e_disparo(p, t, 0, fog); if (sale && edad < 0.3) fl = Math.max(fl, 1 - edad / 0.3); }
  const luz = e_lim(fu * 0.6 + fl * 0.5), naranja = hex('#e07a34'), L = [e_P.lonaL, e_P.lona, e_P.lonaS, e_P.lonaD].map(tn), O = e_mad(tn, 'obra');
  const lit = (c, k) => e_mezcla(c, naranja, k);
  // los paños que cuelgan a los lados con sus costuras y los pliegues que se mecen
  for (const s of [-1, 1]) for (let y = G.verga; y < 180; y++) { const u = (y - G.verga) / (180 - G.verga), w = 14 + u * 16 + Math.sin(t * 1.1 + y * 0.05) * 2;
    for (let i = 0; i <= w; i++) { const x = s < 0 ? i : 319 - i, pl = Math.sin(i * 0.5 + y * 0.03 + t * 0.9 + s), v = i / w;
      let c = pl > 0.5 ? L[2] : L[3]; if (v > 0.9 || (i % 9 === 4)) c = L[3]; R.pset(x, y, lit(c, luz * (0.3 + u * 0.6) + 0.1 * u)); } }
  // la verga, redonda (luz de arriba, el naranja de abajo), con sus zunchos y los penoles
  for (let x = 4; x <= 316; x++) { const w = 2 + Math.round(1.2 * (1 - Math.abs(x - G.cx) / 156)); for (let y = G.verga - w; y <= G.verga + w; y++) { const v = (y - G.verga + w) / (2 * w); R.pset(x, y, v < 0.2 ? O[0] : v < 0.6 ? O[1] : v < 0.85 ? lit(O[2], luz * 0.8 + 0.15) : O[3]); } }
  for (let x = 30; x < 300; x += 46) { R.rect(x, G.verga - 3, x + 1, G.verga + 3, tn(e_P.hierro)); R.pset(x, G.verga - 2, tn(e_P.hierroL)); }
  return { verga: [20, 300, G.verga] };
}

// la geometría: el trinquete, la cofa vista desde abajo, el mastelero, la verga de velacho, la verga del trinquete
// (verga, marchapié) y la bandera del tope
const e_TP = { palo: 209, cofa: [209, 64], verga: 112, marchapie: 120, velacho: 28, bandera: [209, 6] };

// el cielo del tope: la noche que se calienta hacia abajo (el resplandor del fuego), en bandas tramadas
function e_topeCielo(R) {
  const P = ['#04071a', '#070b22', '#0c0f2a', '#151330', '#211834', '#321e34', '#4a2632'].map(hex), n = P.length, hb = 180 / n;
  for (let y = 0; y < 180; y++) { const p = y / hb, i = Math.min(n - 1, Math.floor(p)), q = (p - i) * hb; for (let x = 0; x < 320; x++) { let c = P[i]; if (i + 1 < n && q > hb - 4 && e_bay(x, y) < (q - hb + 4) / 8) c = P[i + 1]; R.pset(x, y, c); } }
}

// la arboladura del tope (búfer con huecos): la jarcia de los masteleros con sus flechastes, el trinquete grueso con
// zunchos y una trinca, el mastelero con su tamborete, la verga de velacho con sus motones, la cofa vista desde abajo
// (la tablazón en abanico, el canto, las crucetas, el agujero de loro y las arraigadas que bajan al palo), la verga del
// trinquete con sus estrobos, la cadena de la boza, los motones y el marchapié con sus estribos
function e_topeJarcia(R) {
  const tn = e_tn('noche'), G = e_TP, O = e_mad(tn, 'obra'), jar = hex('#0c0a08'), cab = tn(e_P.cab), cabS = tn(e_P.cabS), hi = tn(e_P.hierro), ne = hex('#06060a');
  const { pset, rect, linea, disco } = R, px = G.palo, [cx, cy] = G.cofa;
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) linea(px + s * 2, G.velacho + 4, cx + s * (18 + i * 5), cy - 1, jar);
  for (let y = 40; y < cy - 2; y += 5) for (const s of [-1, 1]) { const u = (y - G.velacho - 4) / (cy - 1 - G.velacho - 4); linea(Math.round(px + s * (2 + 16 * u)), y, Math.round(px + s * (2 + 31 * u)), y, cabS); }
  // el estay que baja del tope hacia proa (a la derecha)
  for (let i = 0; i < 2; i++) linea(px + 3, G.velacho + 6 + i, 320, 74 + i * 3, jar);
  for (let y = cy + 2; y < 180; y++) { const w = 7; for (let x = px - w; x <= px + w; x++) { const u = (x - px + w) / (2 * w); pset(x, y, u < 0.2 ? O[3] : u < 0.55 ? O[2] : u < 0.85 ? O[1] : O[0]); } }
  for (let y = 92; y < 180; y += 22) { rect(px - 7, y, px + 7, y + 1, hi); pset(px + 5, y, tn(e_P.hierroL)); }
  for (let y = 140; y < 150; y++) for (let x = px - 7; x <= px + 7; x++) pset(x, y, ((x + y * 2) & 3) === 0 ? cabS : cab);
  for (let y = 0; y < cy; y++) { const w = y < G.velacho ? 3 : 4; for (let x = px - w; x <= px + w; x++) { const u = (x - px + w) / (2 * w); pset(x, y, u < 0.25 ? O[3] : u < 0.6 ? O[2] : O[1]); } }
  rect(px - 6, cy - 10, px + 6, cy - 6, O[3]); rect(px - 6, cy - 10, px + 6, cy - 10, O[1]);
  for (let x = 156; x <= 264; x++) { const w = 1 + Math.round(1.2 * (1 - Math.abs(x - px) / 54)); for (let y = G.velacho - w; y <= G.velacho + w; y++) pset(x, y, y === G.velacho + w ? O[1] : O[3]); }
  for (const bx of [170, 248]) { disco(bx, G.velacho + 3, 1.5, O[3]); pset(bx, G.velacho + 3, O[1]); }
  for (let y = cy - 7; y <= cy + 7; y++) for (let x = cx - 36; x <= cx + 36; x++) { const d = ((x - cx) / 36) ** 2 + ((y - cy) / 7) ** 2; if (d > 1) continue;
    const a = Math.atan2((y - cy) * 5, x - cx), rad = Math.abs(Math.sin(a * 6)) < 0.18; pset(x, y, d > 0.8 ? O[1] : rad ? O[3] : d < 0.12 ? ne : O[2]); }
  rect(cx - 36, cy - 1, cx + 36, cy + 1, O[3]); rect(px - 2, cy - 7, px + 2, cy + 7, O[3]);
  for (let i = 0; i < 5; i++) for (const s of [-1, 1]) linea(cx + s * (34 - i * 6), cy + 3, px + s * 7, cy + 22, jar);
  for (let x = 30; x <= 272; x++) { const w = 2 + Math.round(1.6 * (1 - Math.abs(x - px) / 120)); for (let y = G.verga - w; y <= G.verga + w; y++) { const v = (y - G.verga + w) / (2 * w); pset(x, y, v < 0.25 ? O[3] : v < 0.6 ? O[2] : v < 0.85 ? O[1] : O[0]); } }
  for (const s of [-1, 1]) { disco(px + s * 124, G.verga, 3, O[3]); linea(px, G.verga - 26, px + s * 124, G.verga - 2, jar); }
  for (const bx of [70, 120, 250]) { disco(bx, G.verga + 4, 1.5, O[3]); pset(bx, G.verga + 4, O[1]); }
  for (let y = G.verga - 14; y < G.verga - 3; y += 2) { pset(px - 8, y, hi); pset(px + 8, y + 1, hi); }
  for (let x = 34; x <= 270; x++) { const y = Math.round(G.marchapie - 4 + 4 * (1 - ((x - px) / 124) ** 2)); pset(x, y, cab); pset(x, y + 1, cabS); }
  for (const ex of [60, 110, 170, 250]) { const y = Math.round(G.marchapie - 4 + 4 * (1 - ((ex - px) / 124) ** 2)); linea(ex, G.verga + 2, ex, y, cabS); }
}

// el trinquete (la vela) que cuelga de su verga y el velacho de arriba, iluminados por debajo con el naranja del fuego
// y los fogonazos (luz 0–1), hinchados por el viento: paños con sus costuras, fajas de rizos con sus puntos, la relinga,
// las bolinas y la panza que late
function e_topeVelas(R, t, luz) {
  const G = e_TP, tn = e_tn('noche'), L = [e_P.lonaL, e_P.lona, e_P.lonaS, e_P.lonaD].map(tn), na = hex('#ff9440'), naL = hex('#ffd08a'), rel = hex('#1a120c');
  const panza = Math.sin(t * 1.2) * 1.5 + Math.sin(t * 2.7) * 0.6;
  for (let y = G.verga + 3; y < 180; y++) { const v = (y - G.verga) / (180 - G.verga), xl = 34 - v * 12, xr = 270 + v * 12;
    for (let x = Math.round(xl); x <= Math.round(xr); x++) { const u = (x - xl) / (xr - xl), fondo = 175 + Math.sin(u * Math.PI) * (3 + panza); if (y > fondo + 1) continue;
      const curva = Math.sin(u * Math.PI), sh = (1 - curva) * 0.55 + Math.sin(u * 13 + t * 0.5) * 0.06 + (v < 0.12 ? 0.25 : 0);
      let c = sh < 0.14 ? L[0] : sh < 0.3 ? L[1] : sh < 0.5 ? L[2] : L[3];
      if (Math.abs(((x - G.palo) / (xr - xl) * 22) % 1) < 0.08) c = L[3];
      if ((y === G.verga + 16 || y === G.verga + 30) && (x & 3) === 1) c = L[3];
      if (y >= fondo || x === Math.round(xl) || x === Math.round(xr)) c = rel;
      const k = e_lim(v * 1.25) * (0.3 + luz * 0.7); c = e_mezcla(c, v > 0.72 && luz > 0.55 ? naL : na, k * 0.8); R.pset(x, y, c); } }
  // las bolinas y los brioles que cruzan la vela
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) R.linea(Math.round(G.palo + s * (40 + i * 34)), G.verga + 3, Math.round(G.palo + s * (60 + i * 30)), 180, e_mezcla(hex('#1a140e'), na, luz * 0.2));
  // el velacho, entre su verga y la cofa, con su panza
  for (let y = G.velacho + 2; y < G.cofa[1] - 4; y++) { const v = (y - G.velacho) / (G.cofa[1] - G.velacho), xl = 158 + v * 4, xr = 262 - v * 4;
    for (let x = Math.round(xl); x <= Math.round(xr); x++) { const u = (x - xl) / (xr - xl), fondo = G.cofa[1] - 6 + Math.sin(u * Math.PI) * 3; if (y > fondo) continue;
      let c = u < 0.25 ? L[1] : u < 0.6 ? L[2] : L[3]; if ((x - 158) % 9 === 0) c = L[3]; if (y >= fondo - 1) c = rel; R.pset(x, y, e_mezcla(c, na, v * (0.15 + luz * 0.5))); } }
}

// 'gavias' cerca: EL TOPE DEL TRINQUETE
function e_tope(R, t, o) {
  const G = e_TP, fog = e_lim(o.fogonazos ?? 0), fu = e_lim(o.fuego ?? 0), tn = e_tn('noche');
  let fl = 0; for (let i = 0; i < 6; i++) { const per = 1.9 + h(i, 1, 861) * 1.6, c = Math.floor((t + i * 0.7) / per), edad = t + i * 0.7 - c * per; if (fog > 0 && h(c, i, 862) < fog && edad < 0.3) fl = Math.max(fl, 1 - edad / 0.3); }
  const luz = e_lim(0.25 + fu * 0.5 + fl * 0.6);
  R.copiar(e_capa(R, 'sj-tope-cielo', () => e_topeCielo(R)));
  // las estrellas que titilan y el humo lejano que cruza por detrás de la arboladura, iluminado por debajo
  for (let k = 0; k < 70; k++) { const x = Math.round(h(k, 1, 871) * 319), y = Math.round(h(k, 2, 871) * 110); if ((y > 22 || x < 16 || x > 176) && Math.sin(t * (1.1 + h(k, 3, 871) * 3) + k) > -0.2) R.pset(x, y, hex(k % 6 ? '#8a90b8' : '#f0f0ff')); }
  for (let k = 0; k < 5; k++) { const x = ((h(k, 1, 872) * 460 - t * (5 + k * 2)) % 460 + 460) % 460 - 70, y = 50 + k * 12, w = 26 + k * 7;
    e_humo(R, Math.round(x), y, w * 0.32, k + 30, [e_mezcla(hex('#14121e'), hex('#b8582a'), luz * 0.3), e_mezcla(hex('#221e2a'), hex('#d0783a'), luz * 0.3), e_mezcla(hex('#2e2834'), hex('#f0a050'), luz * 0.4)], true); }
  // el fogonazo de abajo que lo ilumina todo un instante
  if (fl > 0.2) R.halo(150, 186, 90 * fl, [hex('#3a1e22'), hex('#6a3428')], 0.7);
  e_topeVelas(R, t, luz);
  e_calco(R, e_capa(R, 'sj-tope-jarcia', () => e_topeJarcia(R)));
  // los obenques del trinquete que bajan por delante de la vela hacia las bandas, con sus flechastes
  const px = G.palo, [cx, cy] = G.cofa, ob = e_mezcla(hex('#120e0a'), hex('#ff9440'), luz * 0.15), fle = e_mezcla(tn(e_P.cabS), hex('#ff9440'), luz * 0.3);
  const pie = (i, s) => [Math.round(px + s * (64 + i * 28)), 180], cab0 = (i, s) => [cx + s * (28 - i * 3), cy + 4];
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { const [a0, b0] = cab0(i, s), [a1, b1] = pie(i, s); R.linea(a0, b0, a1, b1, ob); }
  for (let y = 82; y < 180; y += 6) for (const s of [-1, 1]) { const xa = (i) => { const [a0, b0] = cab0(i, s), [a1, b1] = pie(i, s); return Math.round(a0 + (a1 - a0) * (y - b0) / (b1 - b0)); }; R.linea(xa(0), y, xa(3), y, fle); }
  // la bandera del tope que restalla hacia la izquierda (la cruz de Borgoña), un poco por debajo de la barra del año
  e_borgona(R, t * 1.6, G.bandera[0] - 4, G.bandera[1] + 6, 30, 14, -1, (c) => e_mezcla(tn(c), hex('#ff9a48'), luz * 0.3), 2);
  R.rect(G.bandera[0] - 1, 0, G.bandera[0] + 1, 28, hex('#2a1e16'));
  // las pavesas que suben
  for (let k = 0; k < 10 + fu * 30; k++) { const u = ((t * (0.2 + h(k, 3, 873) * 0.2) + h(k, 1, 873)) % 1), x = Math.round(h(k, 2, 873) * 320 + Math.sin(t * 2 + k) * 5), y = Math.round(180 - u * 170); if (y > 22 || x > 176) R.pset(x, y, hex(u < 0.5 ? '#ffd070' : '#c8582a')); }
  return { suelo: G.marchapie, libre: [80, 180], verga: [40, 260, G.verga], marchapie: G.marchapie, cofa: G.cofa, bandera: [G.bandera[0], G.bandera[1] + 6], palo: G.palo };
}

// El casco por dentro se pinta una sola vez con un trazador de rayos sencillo: el plan (suelo) en Y = 1, la cubierta de
// arriba en Y = −0,55, los costados curvos en |X| = 3 − 0,9·(Y − 0,2)² (se cierran hacia el pantoque) y el mamparo del
// fondo en Z = 5,5; el ojo en (ex, ey, ez), girado yaw hacia estribor. De cada píxel se guarda el punto del casco que
// ve, para iluminarlo en cada fotograma con el farol que se mece (una pasada) y para la luz de la escotilla.
const e_W = (Y, C) => C.ancho - C.pantoque * Math.max(0, Y - 0.2) ** 2;

const e_CAMS = {
  bodega: { clave: 'bodega', vx: 150, vy: 100, f: 56, ex: 0, ey: 0, ez: 0, yaw: 0, suelo: 1, techo: -0.5, zf: 5.5, ancho: 2.2, pantoque: 0.8, baos: 0.45, escotilla: [0.2, 0.9, 1.5, 2.0], sol: [-0.15, 1, 0.12] },
  costura: { clave: 'costura', vx: 80, vy: 98, f: 60, ex: 0.8, ey: 0.1, ez: 0, yaw: 0.4, suelo: 1, techo: -0.55, zf: 5.5, ancho: 3.0, pantoque: 0.9, baos: 0.3, escotilla: null, sol: [-0.15, 1, 0.12] },
};

// el rayo del píxel (x, y): [superficie (1 suelo, 2 techo, 3 estribor, 4 babor, 5 mamparo), X, Y, Z, profundidad]
function e_rayo(x, y, C) {
  let dx = (x + 0.5 - C.vx) / C.f, dy = (y + 0.5 - C.vy) / C.f, dz = 1;
  if (C.yaw) { const c = Math.cos(C.yaw), s = Math.sin(C.yaw), a = dx * c + dz * s, b = -dx * s + dz * c; dx = a; dz = b; }
  const { ex, ey, ez } = C;
  let tc = Infinity, sc = 0;
  if (dy > 1e-6) { tc = (C.suelo - ey) / dy; sc = 1; } else if (dy < -1e-6) { tc = (C.techo - ey) / dy; sc = 2; }
  const tb = dz > 1e-6 ? (C.zf - ez) / dz : Infinity, lim = Math.min(tc, tb, 30);
  const g = (t) => Math.abs(ex + dx * t) - e_W(ey + dy * t, C);
  let tw = Infinity;
  for (let k = 1; k <= 48; k++) { const tt = lim * k / 48; if (g(tt) >= 0) { let lo = lim * (k - 1) / 48, hi = tt; for (let i = 0; i < 14; i++) { const m = (lo + hi) / 2; if (g(m) >= 0) hi = m; else lo = m; } tw = hi; break; } }
  if (tw < lim) return [ex + dx * tw > 0 ? 3 : 4, ex + dx * tw, ey + dy * tw, ez + dz * tw, tw];
  if (tc <= tb) return [sc, ex + dx * tc, ey + dy * tc, ez + dz * tc, tc];
  return [5, ex + dx * tb, ey + dy * tb, ez + dz * tb, tb];
}

// proyecta un punto del casco a la pantalla: [x, y, profundidad]
function e_p3(C, X, Y, Z) { const c = Math.cos(C.yaw), s = Math.sin(C.yaw), Xw = X - C.ex, Yw = Y - C.ey, Zw = Z - C.ez, xc = Xw * c - Zw * s, zc = Xw * s + Zw * c; return [C.vx + C.f * xc / zc, C.vy + C.f * Yw / zc, zc]; }

// los colores de la bodega a plena luz (luego se oscurecen por niveles)
const e_BOD = pal({ sueloL: '#c8a272', suelo: '#a47e52', sueloS: '#80603a', junta: '#2a1c10', paredL: '#9e744a', pared: '#7e5836', paredS: '#5e3e24', paredJ: '#24160a',
  cuadL: '#b88c5c', cuad: '#8e6842', cuadS: '#4a3018', techo: '#7a5636', techoJ: '#2a1a0c', bao: '#5e3e24', baoL: '#a07a50', mampara: '#6e4c30', puerta: '#100a06',
  lona: '#c8b48c', lonaL: '#e4d4ac', lonaS: '#968260', cuerda: '#5a4428', cacao: '#7a4a2a', cacaoS: '#4e2c16', cacaoL: '#9a6a42', grano: '#3a1e10',
  caja: '#a07a4a', cajaL: '#c89c64', cajaS: '#6a4c2c', paja: '#e0c070', pajaS: '#b0903a', porcelana: '#eef2f8', cobalto: '#2a4aa8',
  plata: '#c8ccd4', plataL: '#f4f6fa', plataS: '#7a808c', hierro: '#34343c', hierroL: '#7a7a86', agua: '#1e4048', aguaL: '#4a8a90', aguaB: '#c8f0f0' });

// el color de un punto del casco (s, X, Y, Z) visto a la profundidad t: tablas con sus juntas de brea y sus testas, las
// cuadernas que sobresalen de los costados, los baos del techo con la cara de abajo en luz, el mamparo con su puerta
function e_bodegaColor(s, X, Y, Z, t, C) {
  const px = t / C.f, P = e_BOD;
  if (s === 1) { const i = Math.floor((X + 10) / 0.2), fx = ((X + 10) / 0.2 - i) * 0.2, L = 1.8, jz = (((Z + h(i, 1, 901) * L) % L) + L) % L;
    if (fx < px * 0.9 || jz < t * t / (C.f * 1.1)) return P.junta;
    const k = h(i, 2, 902); if (h(i, Math.floor(Z * 12), 903) > 0.93) return P.sueloS; if (jz < t * t / (C.f * 0.5) + 0.05 && fx > 0.08 && fx < 0.1 + px) return P.junta;
    return k < 0.22 ? P.sueloS : k > 0.78 ? P.sueloL : fx < px * 2 ? P.sueloL : P.suelo; }
  if (s === 3 || s === 4) { const zr = ((Z % 0.6) + 0.6) % 0.6, zk = (((Z - C.baos) % 0.55) + 0.55) % 0.55;
    if (Y < C.techo + 0.32 && zk < 0.14 + (C.techo + 0.32 - Y) * 0.5) return zk < px * 1.2 ? P.techoJ : Y < C.techo + 0.06 ? P.bao : P.cuad;
    if (zr < 0.15 && Y > -0.5) { if (zr < 0.025 + px * 0.5) return P.cuadS; if (zr > 0.13) return P.cuadL; return h(Math.floor(Y * 9), Math.floor(Z / 0.6), 905) > 0.85 ? P.cuadS : P.cuad; }
    const j = Math.floor((Y + 5) / 0.16), fy = ((Y + 5) / 0.16 - j) * 0.16; if (fy < px * 0.9) return P.paredJ;
    if (zr > 0.15 && zr < 0.15 + px * 1.5) return P.paredJ;
    if (px < 0.03 && fy > 0.05 && fy < 0.11 && Math.sin(Z * 23 + j * 1.3) > 0.93) return P.paredS;
    if (px < 0.03 && zr > 0.17 && zr < 0.17 + px * 1.4 && Math.abs(fy - 0.08) < px * 0.8) return P.cuadS;
    const k = h(j, Math.floor(Z / 1.2), 904); return k < 0.25 ? P.paredS : k > 0.8 ? P.paredL : fy > 0.16 - px * 1.5 ? P.paredS : P.pared; }
  if (s === 2) { const zb = (((Z - C.baos) % 0.55) + 0.55) % 0.55;
    if (zb < 0.14) return zb > 0.12 - px ? P.baoL : zb < px * 1.2 ? P.techoJ : h(Math.floor(X * 6), Math.floor(Z / 0.55), 908) > 0.9 ? P.techoJ : P.bao;
    const i = Math.floor((X + 10) / 0.24), fx = ((X + 10) / 0.24 - i) * 0.24; if (fx < px * 0.9) return P.techoJ; if (zb > 0.14 && zb < 0.14 + px * 1.5) return P.techoJ;
    if (((zb * 50) | 0) % 9 === 0 && fx > 0.1 && fx < 0.1 + px * 1.2) return P.techoJ; const k = h(i, Math.floor(Z / 1.1), 906); return k > 0.75 ? P.bao : k < 0.2 ? P.paredS : P.techo; }
  const i = Math.floor((X + 10) / 0.26), fx = ((X + 10) / 0.26 - i) * 0.26;
  if (Math.abs(X + 0.2) < 0.32 && Y > 0.1) return Math.abs(X + 0.2) > 0.27 || Y < 0.15 ? P.cuad : P.puerta;
  return fx < px * 0.9 ? P.paredJ : h(i, 4, 907) > 0.6 ? P.paredS : P.mampara;
}

// marca como objeto (s = 6) los píxeles que pinta dibuja(): les da el punto del casco del pie del objeto (X, Z) y la
// altura según su fila, para que la luz del farol los ilumine como a lo demás
function e_objeto(R, B, C, X, Z, dibuja) {
  const antes = R.buf.slice(); dibuja(); const now = R.buf, [, , zc] = e_p3(C, X, C.suelo, Z);
  for (let i = 0; i < 57600; i++) if (now[i] !== antes[i]) { const y = (i / 320) | 0; B.S[i] = 6; B.X[i] = X; B.Z[i] = Z; B.Y[i] = C.ey + (y + 0.5 - C.vy) * zc / C.f; }
}

// un fardo de lona atado (x, y la base en pantalla, w × a): el bulto con sus bollos, las cuerdas cruzadas y la marca del
// mercader (un símbolo, sin letras)
function e_fardo(R, x, y, w, a, k) {
  const P = e_BOD, x0 = Math.round(x - w / 2), y0 = Math.round(y - a);
  for (let j = 0; j < a; j++) for (let i = 0; i < w; i++) { const u = i / (w - 1), v = j / (a - 1), esq = (u < 0.08 || u > 0.92) && (v < 0.1 || v > 0.9); if (esq) continue;
    const n = h(x0 + i, y0 + j, 911); let c = u < 0.2 || v < 0.15 ? P.lonaL : u > 0.78 || v > 0.85 ? P.lonaS : P.lona; if (n > 0.9) c = P.lonaS; R.pset(x0 + i, y0 + j, c); }
  for (const u of [0.3, 0.7]) { const xx = Math.round(x0 + u * w); R.linea(xx, y0, xx, y0 + a - 1, P.cuerda); }
  const ym = Math.round(y0 + a * 0.5); R.linea(x0, ym, x0 + w - 1, ym, P.cuerda);
  if (w > 9 && k % 3 !== 2) { const mx = Math.round(x0 + w * 0.5), my = Math.round(y0 + a * 0.28); R.pset(mx, my, P.cobalto); R.pset(mx - 1, my + 1, P.cobalto); R.pset(mx + 1, my + 1, P.cobalto); R.pset(mx, my + 2, P.cobalto); }
}

// un saco de cacao, panzudo, atado arriba, y unos granos caídos
function e_saco(R, x, y, w, a, k) {
  const P = e_BOD;
  for (let j = 0; j < a; j++) { const v = j / a, ww = (w / 2) * (v < 0.25 ? 0.45 + v * 2 : 0.95 + Math.sin(v * Math.PI) * 0.05); for (let i = -ww; i <= ww; i++) { const u = (i + ww) / (2 * ww); R.pset(Math.round(x + i), Math.round(y - a + j), u < 0.25 ? P.cacaoL : u > 0.72 ? P.cacaoS : h(Math.round(x + i), y - a + j, 912) > 0.88 ? P.cacaoS : P.cacao); } }
  R.linea(Math.round(x - w * 0.2), Math.round(y - a * 0.78), Math.round(x + w * 0.2), Math.round(y - a * 0.78), P.cuerda);
  R.pset(Math.round(x), Math.round(y - a - 1), P.cacaoL); R.pset(Math.round(x - 1), Math.round(y - a - 2), P.cacaoL);
  if (k % 2 === 0) for (let i = 0; i < 6; i++) R.pset(Math.round(x + w * 0.6 + h(i, k, 913) * 6), Math.round(y - h(i, k, 914) * 2), P.grano);
}

// una caja de porcelana de tablas con su paja (abierta: asoman cuencos y platos azules y blancos)
function e_cajaPorcelana(R, x, y, w, a, abierta, k) {
  const P = e_BOD, x0 = Math.round(x - w / 2), y0 = Math.round(y - a);
  for (let j = 0; j < a; j++) for (let i = 0; i < w; i++) { const tabla = (j % 5 === 4), c = i === 0 || i === w - 1 || j === 0 ? P.cajaS : tabla ? P.cajaS : i < 2 ? P.cajaL : h(x0 + i, j >> 1, 915) > 0.9 ? P.cajaS : P.caja; R.pset(x0 + i, y0 + j, c); }
  for (const xx of [x0 + 1, x0 + w - 2]) R.linea(xx, y0, xx, y0 + a - 1, P.cajaL);
  R.linea(x0, y0 + a - 1, x0 + w - 1, y0, P.cajaS);
  for (let i = 0; i < w; i += 2) R.pset(x0 + i + (k % 2), y0 - 1 - (h(i, k, 916) > 0.5 ? 1 : 0), h(i, k, 917) > 0.4 ? P.paja : P.pajaS);
  if (abierta) { const cx = x0 + Math.round(w / 2); for (let i = -4; i <= 4; i++) { R.pset(cx + i, y0 - 2, P.porcelana); R.pset(cx + i, y0 - 3, Math.abs(i) < 4 ? P.porcelana : P.cobalto); }
    R.linea(cx - 3, y0 - 2, cx + 3, y0 - 2, P.cobalto); R.pset(cx - 6, y0 - 4, P.porcelana); R.pset(cx - 6, y0 - 5, P.cobalto); R.pset(cx - 5, y0 - 5, P.porcelana); R.pset(cx + 2, y0 - 4, P.plataL); }
}

// un cofre con flejes de hierro y su cerradura
function e_cofre(R, x, y, w, a) {
  const P = e_BOD, x0 = Math.round(x - w / 2), y0 = Math.round(y - a);
  for (let j = 0; j < a; j++) for (let i = 0; i < w; i++) { const tapa = j < a * 0.35; R.pset(x0 + i, y0 + j, i < 2 ? (tapa ? P.cajaL : P.caja) : i > w - 3 ? P.cajaS : tapa ? P.caja : h(i, j, 918) > 0.85 ? P.cajaS : P.caja); }
  R.linea(x0, Math.round(y0 + a * 0.35), x0 + w - 1, Math.round(y0 + a * 0.35), P.cajaS);
  for (const u of [0.15, 0.85]) { const xx = Math.round(x0 + u * w); R.linea(xx, y0, xx, y0 + a - 1, P.hierro); R.pset(xx, y0 + 1, P.hierroL); }
  R.rect(Math.round(x0 + w / 2 - 1), Math.round(y0 + a * 0.35), Math.round(x0 + w / 2 + 1), Math.round(y0 + a * 0.35) + 2, P.hierro); R.pset(Math.round(x0 + w / 2), Math.round(y0 + a * 0.35) + 1, hex('#d8b050'));
}

// un tonel tumbado (de frente: los aros y la tapa con sus duelas) o de pie
function e_tonel(R, x, y, r, dePie) {
  const P = e_BOD;
  if (dePie) { for (let j = 0; j < r * 2.4; j++) { const v = j / (r * 2.4), w = r * (0.82 + Math.sin(v * Math.PI) * 0.18); for (let i = -w; i <= w; i++) { const u = (i + w) / (2 * w), aro = Math.abs(v - 0.15) < 0.04 || Math.abs(v - 0.85) < 0.04 || Math.abs(v - 0.4) < 0.03;
      R.pset(Math.round(x + i), Math.round(y - j), aro ? (u < 0.3 ? P.hierroL : P.hierro) : u < 0.2 ? P.cajaL : u > 0.78 ? P.cajaS : (Math.round(x + i) & 3) === 0 ? P.cajaS : P.caja); } } return; }
  R.disco(x, y - r, r, P.hierro); R.disco(x, y - r, r - 1, P.cajaS); R.disco(x - 0.5, y - r - 0.5, r - 2, P.caja);
  for (let i = -r + 2; i < r - 1; i += 3) R.linea(Math.round(x + i), Math.round(y - r - Math.sqrt(Math.max(0, (r - 2) ** 2 - i * i))), Math.round(x + i), Math.round(y - r + Math.sqrt(Math.max(0, (r - 2) ** 2 - i * i))), P.cajaS);
  R.pset(Math.round(x - r * 0.4), Math.round(y - r * 1.5), P.cajaL); R.disco(x, y - r, 1, P.cajaS);
}

// una pila de barras de plata (lingotes en hileras cruzadas), con su brillo
function e_plata(R, x, y, n) {
  const P = e_BOD;
  for (let f = 0; f < n; f++) { const k = n - f, yy = y - f * 3; for (let i = 0; i < k; i++) { const bx = Math.round(x - k * 3.5 + i * 7 + (f % 2) * 0); R.rect(bx, yy - 2, bx + 5, yy, P.plata); R.rect(bx, yy - 2, bx + 5, yy - 2, P.plataL); R.pset(bx + 5, yy, P.plataS); R.pset(bx, yy, P.plataS); R.pset(bx + 1, yy - 2, hex('#ffffff')); } }
}

// los niveles de luz de una vista: del búfer a plena luz salen seis (de casi negro a la luz caliente del farol)
const e_NIV = 6;

function e_niveles(base) {
  const N = Array.from({ length: e_NIV }, () => new Uint32Array(57600)), osc = hex('#08050a'), pen = hex('#140c0a'), cal = hex('#ffd08a'), K = [[osc, 0.86], [pen, 0.68], [pen, 0.48], [pen, 0.28], [pen, 0.08], [cal, 0.16]];
  const cache = new Map();
  for (let i = 0; i < 57600; i++) { const c = base[i]; let v = cache.get(c); if (!v) { v = K.map(([d, a]) => e_mezcla(c, d, a)); cache.set(c, v); } for (let k = 0; k < e_NIV; k++) N[k][i] = v[k]; }
  return N;
}

// prepara una vista de la bodega (una vez por cámara y luz): los rayos, el búfer a plena luz con la carga, los niveles,
// la luz de la escotilla en las superficies (sol) y el haz en el aire (vol)
const e_BODEGAS = new Map();

function e_bodegaPrep(R, C, luz, carga) {
  const clave = C.clave + ':' + luz; let B = e_BODEGAS.get(clave); if (B) return B;
  B = { S: new Uint8Array(57600), X: new Float32Array(57600), Y: new Float32Array(57600), Z: new Float32Array(57600), T: new Float32Array(57600), sol: new Float32Array(57600), vol: [], luz: new Float32Array(57600) };
  const base = R.nuevo(), prev = R.usar(base);
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const r = e_rayo(x, y, C), i = y * 320 + x; B.S[i] = r[0]; B.X[i] = r[1]; B.Y[i] = r[2]; B.Z[i] = r[3]; B.T[i] = r[4]; base[i] = e_bodegaColor(r[0], r[1], r[2], r[3], r[4], C); }
  carga(B);
  R.usar(prev);
  B.N = e_niveles(base);
  // la escotilla: lo que la luz de arriba alcanza (el sol entra inclinado por el hueco) y el haz en el aire
  const [hx0, hx1, hz0, hz1] = C.escotilla ?? [0, 0, 0, 0], D = C.sol, dentro = (X, Y, Z) => { if (Y <= C.techo) return false; const s = (Y - C.techo) / D[1], qx = X - s * D[0], qz = Z - s * D[2]; return qx > hx0 && qx < hx1 && qz > hz0 && qz < hz1; };
  if (luz !== 'noche' && C.escotilla) for (let i = 0; i < 57600; i++) {
    if (B.S[i] === 2) { const X = B.X[i], Z = B.Z[i]; if (X > hx0 && X < hx1 && Z > hz0 && Z < hz1) B.sol[i] = 9; continue; }
    if (dentro(B.X[i], Math.min(B.Y[i], C.suelo - 0.001), B.Z[i])) B.sol[i] = 1.3;
    const x = i % 320, y = (i / 320) | 0; let n = 0; const T = B.T[i];
    for (let k = 1; k <= 12; k++) { const tt = T * k / 13; let dx = (x + 0.5 - C.vx) / C.f, dy = (y + 0.5 - C.vy) / C.f, dz = 1; if (C.yaw) { const c = Math.cos(C.yaw), s = Math.sin(C.yaw), a = dx * c + dz * s, b = -dx * s + dz * c; dx = a; dz = b; }
      if (dentro(C.ex + dx * tt, C.ey + dy * tt, C.ez + dz * tt)) n++; }
    if (n > 0) B.vol.push(i, n * T / 13);
  }
  e_BODEGAS.set(clave, B);
  return B;
}

// ilumina la vista: cada píxel toma el nivel que le da su distancia al farol (y la luz de la escotilla); entre dos
// niveles, una franja estrecha de trama (las manchas de luz quedan limpias, con el borde tramado)
function e_iluminar(R, B, L, amb = 0.55) {
  const out = R.buf, { X, Y, Z, N, sol, luz } = B, top = e_NIV - 1;
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x, dx = X[i] - L[0], dy = Y[i] - L[1], dz = Z[i] - L[2];
    const v = amb + 4.6 / (1 + (dx * dx + dy * dy + dz * dz) * 1.15) + sol[i] * 1.6; luz[i] = v * 0.6;
    if (v >= top) { out[i] = N[top][i]; continue; } const n = Math.floor(v), f = (v - n - 0.5) * 2.6 + 0.5; out[i] = N[e_bay(x, y) < f ? n + 1 : n][i]; }
}

// el haz de la escotilla en el aire (polvo iluminado) con motas que flotan
function e_haz(R, B, t, luz) {
  if (luz === 'noche') return;
  const c = hex(luz === 'atardecer' ? '#ffb070' : '#fff0c8'), V = B.vol;
  for (let k = 0; k < V.length; k += 2) { const i = V[k], a = Math.min(0.45, V[k + 1] * 0.5), x = i % 320, y = (i / 320) | 0; if (e_bay(x, y) < a * 1.4) R.pset(x, y, e_mezcla(R.pget(x, y), c, a)); }
  for (let k = 0; k < 24; k++) { const j = Math.floor(h(k, 1, 921) * (V.length / 2)) * 2; if (j >= V.length) continue; const i = V[j], x = (i % 320) + Math.round(Math.sin(t * 0.7 + k) * 3), y = ((i / 320) | 0) + Math.round(Math.sin(t * 0.5 + k * 2) * 4); R.pset(x, y, c); }
}

// el farol de la bodega colgado de su cadena (cristales emplomados, la llama que tiembla y el halo)
function e_farol(R, t, x, y, cx, cy) {
  const P = e_P, fl = Math.sin(t * 9) + Math.sin(t * 13.7) > 0, mx = hex('#2a2018'), ml = hex('#6a5a3a');
  for (let i = 0; i <= 10; i++) { const u = i / 10, px = Math.round(cx + (x - cx) * u), py = Math.round(cy + (y - 6 - cy) * u); R.pset(px, py, i % 2 ? hex('#4a4a52') : hex('#22222a')); }
  R.halo(x, y, 20, [hex('#4a3420'), hex('#8a6434'), hex('#d0a050')], 0.55);
  R.rect(x - 4, y - 6, x + 4, y - 5, mx); R.rect(x - 2, y - 8, x + 2, y - 7, mx); R.pset(x, y - 9, ml);
  R.rect(x - 3, y - 4, x + 3, y + 3, P.farol); R.rect(x - 2, y - 3, x + 2, y + 2, P.farolL); for (const xx of [x - 3, x, x + 3]) R.linea(xx, y - 4, xx, y + 3, mx); R.linea(x - 3, y, x + 3, y, mx);
  R.pset(x, y - 1, fl ? hex('#ffffff') : hex('#ffe070')); R.pset(x, y, hex('#ffb040'));
  R.rect(x - 4, y + 4, x + 4, y + 5, mx); R.pset(x - 4, y + 4, ml);
}

// la carga de la bodega general (se pinta una vez, ya iluminada luego por el farol): a babor los fardos de lona y los
// sacos de cacao, a estribor las cajas de porcelana, el cofre con flejes y los toneles tumbados, al fondo las barras de
// plata, el palo mayor con la bomba de achique y más carga junto al mamparo; una aduja y un motón con su gancho
const e_BG = { suelo: 160, costura: [2.2, 0.1, 1.43], farol: [-0.25, -0.12, 1.3] };

function e_bodegaCarga(R, B, C) {
  const P = (X, Y, Z) => e_p3(C, X, Y, Z), o = (X, Z, f) => e_objeto(R, B, C, X, Z, f), px = (w, zc) => Math.max(2, Math.round(w * C.f / zc));
  // al fondo: carga junto al mamparo, el palo mayor con sus zunchos y la bomba de achique
  for (const [X, Z, k] of [[-1.7, 4.6, 0], [-1.2, 4.7, 1], [1.6, 4.6, 2], [1.1, 4.8, 3], [-1.45, 4.6, 4]]) { const [x, y, zc] = P(X, 1, Z); o(X, Z, () => e_fardo(R, x, y - (k === 4 ? px(0.28, zc) : 0), px(0.5, zc), px(0.3, zc), k)); }
  { const [x, y0] = P(0.3, 1, 3.6), [, y1] = P(0.3, C.techo, 3.6); o(0.3, 3.6, () => { for (let y = Math.round(y1); y <= Math.round(y0); y++) for (let i = -3; i <= 3; i++) R.pset(Math.round(x) + i, y, i < -1 ? e_BOD.cuadL : i > 1 ? e_BOD.cuadS : e_BOD.cuad); for (let y = Math.round(y1) + 3; y < y0; y += 5) R.linea(Math.round(x) - 3, y, Math.round(x) + 3, y, e_BOD.hierro); });
    const [bx, by] = P(0.7, 1, 3.5); o(0.7, 3.5, () => { R.rect(Math.round(bx) - 1, Math.round(by) - 13, Math.round(bx) + 1, Math.round(by), e_BOD.cajaS); R.linea(Math.round(bx), Math.round(by) - 13, Math.round(bx) + 5, Math.round(by) - 16, e_BOD.hierro); R.rect(Math.round(bx) - 2, Math.round(by) - 14, Math.round(bx) + 2, Math.round(by) - 13, e_BOD.hierro); }); }
  // a estribor, lejos: los toneles tumbados en pirámide y las cajas de porcelana
  for (const [X, Z, dy] of [[1.35, 2.9, 0], [1.8, 2.9, 0], [1.57, 2.9, 1]]) { const [x, y, zc] = P(X, 1, Z), r = px(0.22, zc); o(X, Z, () => e_tonel(R, Math.round(x), Math.round(y - dy * r * 1.7), r, false)); }
  for (const [X, Z, a, ab, k] of [[1.75, 2.2, 0, false, 0], [1.3, 2.0, 0, true, 1], [1.7, 2.15, 1, false, 2], [1.75, 1.7, 0, false, 3], [1.75, 1.7, 1, true, 4]]) { const [x, y, zc] = P(X, 1, Z), w = px(0.42, zc), hh = px(0.32, zc); o(X, Z, () => e_cajaPorcelana(R, x, y - a * hh, w, hh, ab, k)); }
  // las barras de plata apiladas, en medio, al fondo; y un cofre abierto de monedas junto a ellas
  { const [x, y] = P(-0.5, 1, 2.6); o(-0.5, 2.6, () => { e_plata(R, x, y, 4); e_plata(R, x + 26, y + 1, 3); }); }
  // a babor: los fardos en pila contra el costado (dos fondos) y los sacos de cacao delante
  for (const [X, Z, a, k] of [[-1.7, 2.3, 0, 0], [-1.25, 2.35, 0, 1], [-1.5, 2.3, 1, 2], [-1.75, 1.75, 0, 3], [-1.3, 1.7, 0, 4], [-0.85, 1.75, 0, 5], [-1.55, 1.72, 1, 6], [-1.1, 1.72, 1, 7], [-1.35, 1.72, 2, 8]]) {
    const [x, y, zc] = P(X, 1, Z), w = px(0.46, zc), hh = px(0.3, zc); o(X, Z, () => e_fardo(R, x, y - a * (hh - 1), w, hh, k)); }
  for (const [X, Z, k] of [[-1.5, 1.32, 0], [-1.15, 1.28, 1], [-0.8, 1.35, 2], [-1.3, 1.45, 3]]) { const [x, y, zc] = P(X, 1, Z); o(X, Z, () => e_saco(R, x, y, px(0.32, zc), px(0.34, zc), k)); }
  // el cofre con flejes a estribor, junto a la costura
  { const [x, y, zc] = P(0.95, 1, 1.25); o(0.95, 1.25, () => e_cofre(R, x, y, px(0.36, zc), px(0.22, zc))); }
  // CERCA, en las esquinas: fardos grandes a babor y cajas a estribor (enmarcan; fuera de la zona de los personajes)
  for (const [X, Z, a, k] of [[-1.65, 0.78, 0, 1], [-1.65, 0.78, 1, 2], [-1.62, 0.95, 2, 5], [-1.95, 1.05, 0, 3]]) { const [x, y, zc] = P(X, 1, Z), w = px(0.5, zc), hh = px(0.3, zc); o(X, Z, () => e_fardo(R, x, y - a * (hh - 1), w, hh, k)); }
  for (const [X, Z, a, ab, k] of [[1.62, 0.8, 0, false, 5], [1.62, 0.8, 1, true, 6], [1.9, 1.05, 0, false, 7]]) { const [x, y, zc] = P(X, 1, Z), w = px(0.4, zc), hh = px(0.3, zc); o(X, Z, () => e_cajaPorcelana(R, x, y - a * hh, w, hh, ab, k)); }
  // una aduja en el suelo y, colgados de los baos cercanos, un motón con su gancho y una red con cocos y ajos
  { const [x, y] = P(0.6, 1, 1.8); o(0.6, 1.8, () => { for (let r = 5; r >= 2; r -= 1.5) for (let a = 0; a < 6.3; a += 0.08) R.pset(Math.round(x + Math.cos(a) * r), Math.round(y - 1 + Math.sin(a) * r * 0.35), (Math.floor(a * 4 + r) & 1) ? e_BOD.cuerda : e_BOD.lonaS); }); }
  { const [x, y0] = P(1.15, C.techo, 0.56), [, y1] = P(1.15, -0.12, 0.56); o(1.15, 0.56, () => { const X = Math.round(x); R.linea(X, Math.round(y0), X, Math.round(y1) - 6, e_BOD.cuerda); R.linea(X + 1, Math.round(y0), X + 1, Math.round(y1) - 6, e_BOD.lonaS); R.rect(X - 3, Math.round(y1) - 6, X + 3, Math.round(y1), e_BOD.cajaS); R.rect(X - 2, Math.round(y1) - 5, X - 1, Math.round(y1) - 1, e_BOD.cajaL); R.disco(X, Math.round(y1) - 3, 1, e_BOD.hierro);
    for (let j = 1; j <= 6; j++) R.pset(X, Math.round(y1) + j, e_BOD.hierro); R.pset(X - 1, Math.round(y1) + 7, e_BOD.hierro); R.pset(X - 2, Math.round(y1) + 6, e_BOD.hierro); R.pset(X - 2, Math.round(y1) + 5, e_BOD.hierroL); }); }
  { const [x, y0] = P(-1.25, C.techo, 0.62), [, y1] = P(-1.25, -0.2, 0.62); o(-1.25, 0.62, () => { const X = Math.round(x); R.linea(X, Math.round(y0), X, Math.round(y1) - 8, e_BOD.cuerda);
    for (let j = 0; j < 12; j++) for (let i = -5 + Math.abs(j - 6) * 0.4; i <= 5 - Math.abs(j - 6) * 0.4; i++) { const xx = Math.round(X + i), yy = Math.round(y1) - 8 + j; R.pset(xx, yy, (xx + yy) % 3 === 0 ? e_BOD.cuerda : ((xx * 7 + yy * 3) % 5 < 2 ? e_BOD.lonaL : h(xx, yy, 919) > 0.5 ? e_BOD.cacaoL : e_BOD.cacao)); } }); }
}

// el agua que entra por la costura del costado de estribor (s): o.agua 0–1 (gotas que bajan por las tracas; con más
// fuerza, un chorrillo en arco que salta al plan) y el agua de la sentina que brilla en el suelo y sube (o.nivel 0–1)
function e_aguaBodega(R, t, B, C, o, seam, lampX) {
  const ag = e_lim(o.agua ?? 0), niv = e_lim(o.nivel ?? 0), P = e_BOD;
  // la sentina: el agua aparece primero en las juntas y del lado de estribor (el barco escora) y va cubriendo el plan
  if (niv > 0) for (let y = 100; y < 180; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x; if (B.S[i] !== 1) continue;
    const X = B.X[i], Z = B.Z[i], prof = niv * 1.6 - 0.55 + X * 0.22 + Math.sin(X * 2.3 + Z * 1.7) * 0.12;
    const junta = ((X + 10) / 0.2 % 1) < 0.12 && Math.sin(Z * 5 + X * 3) > 0.1;
    if (prof < 0 && !(junta && niv > 0.05 && prof > -0.3)) continue;
    const l = Math.min(1, B.luz[i] / 3), ond = Math.sin(x * 0.4 + t * 2.4 + y * 1.3) + Math.sin(x * 0.13 - t * 1.6 + y * 0.7);
    let c = e_mezcla(P.agua, P.aguaL, l * 0.7); if (ond > 1.55) c = e_mezcla(P.aguaL, P.aguaB, l); if (prof > 0 && Math.abs(x - lampX + Math.sin(y * 0.9 + t * 3) * 1.6) < 0.8 + (y - 100) * 0.02 && Math.sin(y * 1.7 - t * 4) > -0.2) c = hex('#ffd890');
    R.pset(x, y, c); }
  if (ag <= 0) return;
  // la costura: la junta abierta con la estopa que asoma
  const [sx, sy] = seam; R.linea(sx - 6, sy, sx + 5, sy - 1, hex('#0a0604')); R.pset(sx - 2, sy + 1, P.paja); R.pset(sx + 2, sy - 1, P.pajaS);
  // el hilo: baja pegado a las tracas hasta el plan, con gotas que resbalan
  const fondo = B.pieCostura;
  for (let y = sy; y <= fondo[1]; y++) { const u = (y - sy) / Math.max(1, fondo[1] - sy), x = Math.round(sx + (fondo[0] - sx) * u + Math.sin(y * 0.7 + t * 6) * 0.6); R.pset(x, y, P.aguaL); if (ag > 0.3) R.pset(x + 1, y, (y + Math.floor(t * 12)) % 4 === 0 ? P.aguaB : P.agua); }
  for (let k = 0; k < 3; k++) { const u = (t * 0.9 + k / 3) % 1, y = Math.round(sy + (fondo[1] - sy) * u); R.pset(Math.round(sx + (fondo[0] - sx) * u), y, P.aguaB); }
  // con más fuerza, el chorrillo que salta en arco y salpica en el plan
  if (ag > 0.45) { const k = (ag - 0.45) / 0.55, alc = 6 + k * 26;
    for (let i = 0; i <= 30; i++) { const u = i / 30, x = Math.round(sx - 2 - alc * u), y = Math.round(sy + 1 + (fondo[1] + 6 - sy) * u * u + Math.sin(t * 20 + i) * 0.4); R.pset(x, y, i % 3 ? P.aguaL : P.aguaB); if (k > 0.5) R.pset(x, y + 1, P.agua); }
    const lx = Math.round(sx - 2 - alc), ly = fondo[1] + 7; for (let j = 0; j < 6; j++) { const a = t * 8 + j * 1.1, r = (Math.sin(a) + 1) * 2; R.pset(Math.round(lx + Math.cos(j * 1.3) * r * 1.5), Math.round(ly - Math.abs(Math.sin(a)) * 3), P.aguaB); } }
}

// la rata que corre por el pie del costado (Xr, de Z0 a Z1), se para, olisquea y sigue (cada nueve segundos)
function e_rata(R, t, C, Xr = -2.3, Z0 = 3.4, Z1 = 1.2) {
  const u = (t % 9) / 9; if (u > 0.7) return;
  const v = u < 0.3 ? u / 0.3 * 0.5 : u < 0.42 ? 0.5 : 0.5 + (u - 0.42) / 0.28 * 0.5, Z = Z0 + (Z1 - Z0) * v, [x, y] = e_p3(C, Xr, 1, Z), X = Math.round(x), Y = Math.round(y), par = u >= 0.3 && u < 0.42;
  const g = hex('#3a3236'), gS = hex('#24202a'), r = hex('#c87a7a'), pa = !par && Math.sin(t * 30) > 0;
  R.rect(X - 2, Y - 3, X + 2, Y - 1, g); R.rect(X - 2, Y - 1, X + 2, Y - 1, gS); R.pset(X + 3, Y - 2 - (par && Math.sin(t * 12) > 0 ? 1 : 0), g); R.pset(X + 4, Y - 2, r); R.pset(X + 2, Y - 4, g);
  R.pset(X - 1, Y, pa ? gS : g); R.pset(X + 1, Y, pa ? g : gS); for (let i = 0; i < 5; i++) R.pset(X - 3 - i, Y - 2 + (i > 2 ? 1 : 0) + (i === 4 && Math.sin(t * 5) > 0 ? -1 : 0), r);
}

// las sombras de la carga en el suelo, que se mueven al mecerse el farol (en la trama del nivel más oscuro)
function e_sombrasCarga(R, B, C, L, grupos) {
  for (const [X0, X1, Z, alto] of grupos) { const cx = (X0 + X1) / 2, dx = cx - L[0], dz = Z - L[2], d = Math.hypot(dx, dz) || 1, k = alto * 0.8 / Math.max(0.3, -L[1] + 1 - alto * 0.3);
    const pts = [[X0, Z], [X1, Z], [X1 + dx / d * k, Z + dz / d * k], [X0 + dx / d * k, Z + dz / d * k]].map(([X, ZZ]) => { const [x, y] = e_p3(C, X, C.suelo, Math.max(0.3, ZZ)); return [x, y]; });
    R.poligono(pts, (x, y) => { const i = y * 320 + x; return B.S[i] === 1 && e_bay(x, y) < 0.6 ? B.N[1][i] : R.pget(x, y); }); }
}

// 'bodega' general: LA BODEGA
function e_bodega(R, t, o, luz) {
  const C = e_CAMS.bodega, B = e_bodegaPrep(R, C, luz, (B) => e_bodegaCarga(R, B, C));
  if (!B.pieCostura) { const [cX, cY, cZ] = e_BG.costura, [sx, sy] = e_p3(C, e_W(cY, C), cY, cZ), [fx, fy] = e_p3(C, e_W(1, C) - 0.02, 1, cZ); B.seam = [Math.round(sx), Math.round(sy)]; B.pieCostura = [Math.round(fx), Math.round(fy)]; }
  const L = [e_BG.farol[0] + 0.24 * Math.sin(t * 1.1), e_BG.farol[1], e_BG.farol[2] + 0.06 * Math.cos(t * 1.1)];
  e_iluminar(R, B, L);
  e_sombrasCarga(R, B, C, L, [[-1.95, -0.65, 1.72, 0.75], [1.5, 2.0, 1.7, 0.6], [-1.65, -0.65, 1.3, 0.35], [-0.75, 0.2, 2.6, 0.2], [0.8, 1.1, 1.25, 0.22]]);
  const [lx, ly] = e_p3(C, L[0], L[1], L[2]), [cx, cy] = e_p3(C, e_BG.farol[0], C.techo, e_BG.farol[2]);
  e_aguaBodega(R, t, B, C, o, B.seam, Math.round(lx));
  e_haz(R, B, t, luz);
  e_rata(R, t, C, -0.15, 2.3, 1.2);
  // o.carga: por la escotilla bajan fardos colgados de un cabo, y la pila de abajo crece
  const cg = e_lim(o.carga ?? 0), [ex0] = e_p3(C, C.escotilla[0], C.techo, 1.6), [ex1] = e_p3(C, C.escotilla[1], C.techo, 1.6), [, ey] = e_p3(C, 0.5, C.techo, 1.6), [pxs, pys] = e_p3(C, 0.25, 1, 1.85);
  if (cg > 0) { for (let k = 0; k < Math.round(cg * 6); k++) { const fx = Math.round(pxs - 12 + (k % 3) * 9 + (k >= 3 ? 4 : 0)), fy = Math.round(pys - (k >= 3 ? 6 : 0)); e_fardo(R, fx, fy, 10, 7, k); }
    const u = (t % 4) / 4, bx = Math.round((ex0 + ex1) / 2 + Math.sin(t * 2) * 1.5), by = Math.round(ey + 8 + u * (pys - ey - 16));
    R.linea(Math.round((ex0 + ex1) / 2), Math.round(ey), bx, by - 7, e_BOD.cuerda); e_fardo(R, bx, by, 11, 8, 9); R.pset(bx, by - 8, e_BOD.hierro); }
  e_farol(R, t, Math.round(lx), Math.round(ly), Math.round(cx), Math.round(cy));
  return { suelo: e_BG.suelo, libre: [64, 230], costura: B.seam, escotilla: [Math.round(ex0), Math.round(ex1), Math.round(ey)], farol: [Math.round(lx), Math.round(ly)], plata: e_p3(C, -0.5, 1, 2.6).slice(0, 2).map(Math.round), pila: [Math.round(pxs), Math.round(pys)], chorro: B.pieCostura };
}

// lo de delante en la bodega general: un fardo y una caja abajo a la izquierda (fuera de la zona de los pies), y con la
// sentina alta, el agua que lame los pies
function e_bodegaDelante(R, t, o, luz) {
  const C = e_CAMS.bodega, B = e_BODEGAS.get(C.clave + ':' + luz), sombra = (c) => e_mezcla(c, hex('#0a0604'), 0.55);
  { const x0 = 0, y0 = 158; for (let j = 0; j < 22; j++) for (let i = 0; i < 34; i++) { const u = i / 33, v = j / 21; if ((u > 0.94 && v < 0.12)) continue; R.pset(x0 + i, y0 + j, sombra(u < 0.15 || v < 0.12 ? e_BOD.lonaL : u > 0.8 ? e_BOD.lonaS : e_BOD.lona)); }
    R.linea(12, 158, 12, 179, sombra(e_BOD.cuerda)); R.linea(0, 168, 33, 168, sombra(e_BOD.cuerda)); }
  { const x0 = 30, y0 = 166; for (let j = 0; j < 14; j++) for (let i = 0; i < 26; i++) R.pset(x0 + i, y0 + j, sombra(j === 0 || i === 0 ? e_BOD.cajaL : j % 5 === 4 ? e_BOD.cajaS : e_BOD.caja)); R.linea(30, 179, 55, 166, sombra(e_BOD.cajaS)); }
  if ((o.nivel ?? 0) > 0.6 && B) for (let x = 0; x < 320; x++) { const y = 159 + Math.round(Math.sin(x * 0.3 + t * 3) * 0.8); if (h(x, Math.floor(t * 6), 931) > 0.55) R.pset(x, y, e_BOD.aguaL); }
  return {};
}

// la carga de la bodega de cerca: el tonel de pie a la izquierda, sacos de cacao, una caja de porcelana y fardos que se
// pierden hacia proa en la penumbra
function e_costuraCarga(R, B, C) {
  const P = (X, Y, Z) => e_p3(C, X, Y, Z), o = (X, Z, f) => e_objeto(R, B, C, X, Z, f);
  for (const [X, Z, k] of [[-0.9, 4.2, 0], [-0.4, 4.4, 1], [-1.3, 3.5, 2]]) { const [x, y, zc] = P(X, 1, Z); o(X, Z, () => e_fardo(R, x, y, Math.round(0.5 * C.f / zc), Math.round(0.3 * C.f / zc), k)); }
  { const [x, y, zc] = P(-0.6, 1, 2.6); o(-0.6, 2.6, () => e_cajaPorcelana(R, x, y, Math.round(0.44 * C.f / zc), Math.round(0.34 * C.f / zc), true, 1)); }
  for (const [X, Z, k] of [[-0.3, 2.2, 0], [0.05, 1.95, 1], [0.35, 1.65, 2]]) { const [x, y, zc] = P(X, 1, Z); o(X, Z, () => e_saco(R, x, y, Math.round(0.34 * C.f / zc), Math.round(0.36 * C.f / zc), k)); }
  { const [x, y, zc] = P(1.4, 1, 0.75); o(1.4, 0.75, () => e_tonel(R, Math.round(x), Math.round(y), Math.round(0.2 * C.f / zc), true)); }
  // en el costado: una aduja colgada de su cabilla, un balde de madera en su clavo y las marcas del carpintero (palotes)
  const enPared = (x, y, f) => { const i = y * 320 + x; e_objeto(R, B, C, B.X[i], B.Z[i], f); }, cu = e_BOD.cuerda, cuL = e_BOD.lonaS;
  enPared(292, 68, () => { R.rect(290, 55, 294, 57, e_BOD.cajaS); R.pset(290, 55, e_BOD.cajaL); for (let a = 0; a < 6.3; a += 0.05) for (const r of [5, 7, 9]) R.pset(Math.round(292 + Math.cos(a) * r * 0.55), Math.round(68 + Math.sin(a) * r), (Math.floor(a * 3 + r) & 1) ? cu : cuL); for (let j = 0; j < 9; j++) R.pset(289 + (j & 1), 77 + j, cu); });
  enPared(300, 118, () => { R.pset(300, 106, e_BOD.hierroL); R.linea(295, 112, 300, 107, e_BOD.hierro); R.linea(305, 112, 300, 107, e_BOD.hierro);
    for (let j = 0; j < 14; j++) { const w = 6 - j * 0.12; for (let i = -w; i <= w; i++) R.pset(Math.round(300 + i), 112 + j, j % 5 === 2 ? e_BOD.hierro : i < -w + 2 ? e_BOD.cajaL : i > w - 2 ? e_BOD.cajaS : e_BOD.caja); } });
  enPared(266, 142, () => { const ti = hex('#d8d0bc'); for (let k = 0; k < 4; k++) R.linea(262 + k * 3, 136, 262 + k * 3, 143, ti); R.linea(260, 141, 273, 137, ti); for (let k = 0; k < 2; k++) R.linea(278 + k * 3, 135, 278 + k * 3, 142, ti); });
}

// 'bodega' cerca: LA COSTURA QUE HACE AGUA. o.chorro 0–1 (la fuerza del chorro: con 1 cae en r.chorro, donde la escena
// pone el cubo de Atom), o.charco 0–1 (el charco que crece bajo el chorro)
function e_costura(R, t, o, luz) {
  const C = e_CAMS.costura, B = e_bodegaPrep(R, C, luz, (B) => e_costuraCarga(R, B, C));
  const L = [0.9 + 0.2 * Math.sin(t * 1.1), -0.25, 1.6 + 0.05 * Math.cos(t * 1.1)];
  e_iluminar(R, B, L);
  e_sombrasCarga(R, B, C, L, [[1.2, 1.6, 0.75, 0.55], [-0.4, 0.5, 1.9, 0.35]]);
  const [lx, ly] = e_p3(C, L[0], L[1], L[2]), [cx, cy] = e_p3(C, 0.9, C.techo, 1.6);
  e_haz(R, B, t, luz);
  // la costura: la junta abierta entre dos tracas, la estopa que cuelga deshilachada y el agua que rezuma
  const P = e_BOD, sx = 250, sy = 96, ch = e_lim(o.chorro ?? 1), cr = e_lim(o.charco ?? 0.5), lx2 = Math.round(236 - (236 - 172) * ch), ly2 = 160;
  for (let i = -26; i <= 26; i++) for (let j = -5; j <= 7; j++) { const x = sx + i, y = sy + j + Math.round(i * 0.12); if (e_bay(x, y) < 0.5 * (1 - Math.hypot(i / 26, j / 7))) R.pset(x, y, e_mezcla(R.pget(x, y), hex('#0a1418'), 0.45)); }
  for (let i = -18; i <= 16; i++) { const y = Math.round(sy + i * 0.12); R.pset(sx + i, y - 1, hex('#0a0604')); R.pset(sx + i, y, hex('#0a0604')); if (Math.abs(i) < 11) R.pset(sx + i, y + 1, hex('#1a0e08')); if (i % 3 === 0) R.pset(sx + i, y + 1, P.aguaL); }
  for (const [dx, l] of [[-8, 4], [-3, 6], [4, 3], [9, 5]]) for (let j = 1; j <= l; j++) R.pset(sx + dx + (j > 2 ? 1 : 0), sy + 1 + j, j % 2 ? P.paja : P.pajaS);
  for (let k = 0; k < 4; k++) { const u = (t * 0.8 + k / 4) % 1; R.pset(sx - 12 + k * 7, Math.round(sy + 2 + u * 14), P.aguaB); R.linea(sx - 12 + k * 7, sy + 1, sx - 12 + k * 7, Math.round(sy + 1 + u * 12), P.aguaL); }
  // la mancha mojada que baja de la costura por las tracas, con brillos que resbalan
  for (let y = sy + 2; y < 180; y++) { const w = 5 + (y - sy) * 0.08; for (let x = Math.round(sx - 8 - w); x <= Math.round(sx - 8 + w); x++) { const i = y * 320 + x; if (B.S[i] !== 3 || e_bay(x, y) > 0.45) continue; R.pset(x, y, e_mezcla(R.pget(x, y), hex('#0a1418'), 0.35)); }
    if ((y + Math.floor(t * 20)) % 13 === 0) R.pset(Math.round(sx - 8 + Math.sin(y * 0.3) * 3), y, P.aguaL); }
  // el charco que crece bajo el chorro (solo en el plan), con los anillos de las salpicaduras
  if (cr > 0) { const rx = 6 + cr * 34, ry = rx * 0.28;
    for (let y = Math.round(ly2 - ry); y <= Math.round(ly2 + ry); y++) for (let x = Math.round(lx2 - rx); x <= Math.round(lx2 + rx); x++) { if (x < 0 || x > 319 || y > 179) continue; const i = y * 320 + x; if (B.S[i] !== 1) continue;
      const d = ((x - lx2) / rx) ** 2 + ((y - ly2) / ry) ** 2 + Math.sin(x * 0.7 + y) * 0.08; if (d > 1) continue; const l = Math.min(1, B.luz[i] / 3), ond = Math.sin(Math.hypot(x - lx2, (y - ly2) * 3) * 0.9 - t * 7);
      R.pset(x, y, ond > 0.75 ? e_mezcla(P.aguaL, P.aguaB, l) : d > 0.8 ? P.agua : e_mezcla(P.agua, P.aguaL, l * 0.6)); } }
  // el chorro en arco, de la costura a r.chorro: un cordón de agua que tiembla, con su brillo, y las salpicaduras
  if (ch > 0) { const n = 90;
    for (let i = 0; i <= n; i++) { const u = i / n, x = sx - 2 + (lx2 - sx + 2) * Math.sqrt(u) , y = sy + 1 + (ly2 - sy - 1) * u + Math.sin(t * 25 + i * 0.6) * 0.5 * u;
      const w = 2 + Math.round(ch * 1.2 + u * 1.5); for (let k = 0; k < w; k++) R.pset(Math.round(x) + (k > 1 ? 1 : 0), Math.round(y) + k - 1, k === 0 ? ((i + Math.floor(t * 30)) % 7 < 2 ? P.aguaB : P.aguaL) : k === w - 1 ? P.agua : hex('#2e7a88')); }
    for (let j = 0; j < 9; j++) { const a = t * 6 + j * 1.7, r = ((t * 2 + j * 0.37) % 1); R.pset(Math.round(lx2 + Math.cos(j * 2.1) * (2 + r * 8)), Math.round(ly2 - 1 - Math.sin(r * Math.PI) * (3 + ch * 5)), P.aguaB); } }
  e_farol(R, t, Math.round(lx), Math.round(ly), Math.round(cx), Math.round(cy));
  e_rata(R, t + 4, C, 2.1, 2.6, 0.7);
  return { suelo: 162, libre: [40, 176], costura: [sx, sy], chorro: [lx2, ly2], farol: [Math.round(lx), Math.round(ly)], tonel: e_p3(C, 1.4, 1, 0.75).slice(0, 2).map(Math.round) };
}

// lo de delante en la costura: el borde de un saco abajo a la izquierda
function e_costuraDelante(R, t, o, luz) {
  for (let j = 0; j < 20; j++) for (let i = 0; i < 26 - j * 0.3; i++) { const u = i / 26; R.pset(i, 160 + j, e_mezcla(u > 0.75 ? e_BOD.cacaoS : u < 0.2 ? e_BOD.cacaoL : e_BOD.cacao, hex('#0a0604'), 0.5)); }
  R.linea(4, 162, 20, 160, e_mezcla(e_BOD.cuerda, hex('#0a0604'), 0.5));
  return {};
}

// la geometría de la maqueta en sus unidades (1 = 1 px a escala 1): dónde se parte (ub), los palos, las alturas
const e_MQ = { ub: -5, palos: [[18, 54, 36], [0, 62, 38], [-18, 46, 33]] };

// el borde dentado de la rotura a la altura v
const e_mqBorde = (v) => e_MQ.ub + (h(Math.round(v * 1.5), 0, 941) - 0.5) * 2.6;

// la regala del casco a lo largo: la toldilla y el alcázar a popa, el combés y el castillo a proa
function e_mqTope(u) { if (u < -25) return 27; if (u < -23) return 22.5 + (-23 - u) * 2.25; if (u < -11) return 22.5; if (u < -9) return 17.6 + (-9 - u) * 2.45; if (u < 19) return 17.2 + 0.0016 * (u - 5) ** 2; if (u < 21) return 17.6 + (u - 19) * 1.7; return 21 + (u - 21) * 0.05; }

// la quilla y la roda (por debajo no hay barco), y el codaste inclinado
const e_mqQuilla = (u) => (u > 22 ? ((u - 22) / 14) ** 2 * 16 : 0);

// el color del casco en (u, v), o null si ahí no hay barco: obra viva blanca de albayalde, la flotación negra, el casco
// oscuro barnizado con su tablazón, las cintas ocres, las dos baterías de portas con sus cañoncitos y sus tapas rojas,
// la regala dorada, las galerías de popa con las ventanas encendidas, el brillo del barniz que corre; con o.corte, el
// interior (cubiertas, cuadernas, la santabárbara y la carga) y el canto de la madera cortada; con o.costura, la junta
// que se abre; con la rotura, las astillas del borde
function e_mqCasco(u, v, t, s, corte, cost, parte) {
  const top = e_mqTope(u), kb = e_mqQuilla(u);
  if (v < kb || v > top || u < -30 - v * 0.14 || u > 38) return null;
  if (u > 36 && v < 16) return null;
  if (v > 16 && u > 36 + (v - 16) * 0.4) return null;
  // el canto astillado de la rotura
  if (parte > 0 && Math.abs(u - e_mqBorde(v)) < 0.9) return h(Math.round(u * 3), Math.round(v * 3), 942) > 0.5 ? hex('#d8b480') : hex('#8a5a30');
  const borde = Math.min(v - kb, top - v, u + 30 + v * 0.14) * s;
  // la costura que se abre, con la estopa que asoma
  if (cost > 0 && u > -14 && u < 12) { const yc = 3.4 + Math.sin(u * 0.7) * 0.25, a = Math.abs(v - yc); if (a < 0.25 + cost * 0.55) return a < cost * 0.5 ? hex('#100a06') : h(Math.round(u * 4), 1, 943) > 0.55 ? hex('#d8c08a') : hex('#3a2a1a'); }
  // el interior, si está cortado
  if (corte && u > -24 && u < 24 && v > 1.4 && v < top - 1.4) {
    const cub = [[4.6, 5.3], [9.2, 9.9], [13.6, 14.3]], canto = Math.min(u + 24, 24 - u, v - 1.4, top - 1.4 - v);
    if (canto < 0.7) return hex('#e0c08a');
    for (const [a, b] of cub) if (v > a && v < b) return v > b - 0.25 ? hex('#5a3a22') : hex('#b08a5a');
    if (v < 4.6 && u > -8 && u < 1) return Math.abs(u + 3.5) < 0.2 ? hex('#3a2414') : hex('#5a3420');
    if (v < 4.6) { const k = Math.floor((u + 30) / 3.2); return (Math.round(u * 2) % 7 === 0) ? hex('#3a2414') : k % 3 === 0 ? hex('#c8b48c') : k % 3 === 1 ? hex('#8a6440') : hex('#a07a4a'); }
    if (((Math.round(u * 1.2)) % 4) === 0) return hex('#3a2414');
    for (const [a, b] of cub) if (v > b && v < b + 1.6 && ((Math.round(u) + 40) % 6 === 2)) return v > b + 1.1 ? hex('#e0b060') : hex('#a8743a');
    return hex('#2a1a10');
  }
  let c;
  if (v < 5.2) c = (Math.round(v * 1.4) % 2 === 0 && h(Math.round(u / 4), Math.round(v), 944) > 0.5) ? hex('#d0c4a8') : v < 1.3 || u > 30 ? hex('#b4a88c') : hex('#e6dcc4');
  else if (v < 6) c = hex('#1e1812');
  else if (v > top - 1.1) c = v > top - 0.45 ? hex('#f0c870') : hex('#c8902e');
  else {
    const tabla = (v * 1.3) % 1 < 0.22 / Math.max(1, s * 0.6);
    c = tabla ? hex('#2e1a0c') : h(Math.round(u / 5), Math.round(v * 1.3), 945) > 0.75 ? hex('#5a3820') : hex('#4a2e1a');
    if (v > 7.4 && v < 8.4) c = v > 8.0 ? hex('#f0c060') : hex('#c8902e');
    if (v > 12.2 && v < 13.2) c = v > 12.8 ? hex('#f0c060') : hex('#c8902e');
    if (v > 10.9 && v < 11.4) c = hex('#1e1812');
    for (const [v0, v1, us] of [[8.8, 10.6, [-21, -15, -9, -3, 3, 9, 15]], [13.7, 15.4, [-18, -12, -6, 0, 6, 12, 18]]]) if (v > v0 && v < v1) for (const pu of us) { const du = u - pu; if (Math.abs(du) < 0.95) return Math.abs(du) < 0.4 && Math.abs(v - (v0 + v1) / 2) < 0.4 ? hex('#d8a040') : hex('#140c08'); if (Math.abs(du) < 1.3 && v > v1 - 0.4) return hex('#a8302a'); }
    if (v > top - 2.6 && v < top - 2.0) c = e_mezcla(c, hex('#ffffff'), 0.18);
  }
  // las galerías de popa con sus balaustres y las ventanas encendidas, y el adorno dorado de la aleta
  if (u < -26.5 && v > 15.5) { const w = (v - 15.5) % 5; c = w < 1.4 ? (Math.round(u * 2) % 2 ? hex('#c8902e') : hex('#5a3a1c')) : w < 4.4 ? ((Math.round(u * 1.6) % 3 === 0) ? hex('#3a2414') : hex('#f0d890')) : hex('#8a5a1c'); }
  if (u > -27 && u < -24.5 && v > 22.5 && v < 26) c = h(Math.round(u * 3), Math.round(v * 3), 946) > 0.4 ? hex('#f0c870') : hex('#a8822a');
  // el brillo del barniz que corre a lo largo del casco
  const g = -34 + ((t * 7) % 80); if (Math.abs(u - g + (v - 10) * 0.3) < 1.1 && v > 6) c = e_mezcla(c, hex('#fff6dc'), 0.35);
  if (borde < 0.8) c = e_mezcla(c, hex('#140c08'), 0.5);
  return c;
}

// un barrilito de pólvora negro con sus aros (x, y la base), a escala s
function e_barrilito(R, x, y, s, k) {
  const a = Math.max(3, Math.round(3.2 * s)), w = Math.max(2, Math.round(1.5 * s));
  for (let j = 0; j < a; j++) { const ww = w + (j > 0 && j < a - 1 ? 0.6 : 0); for (let i = -ww; i <= ww; i += 0.5) { const aro = j === 1 || j === a - 2; R.pset(Math.round(x + i), Math.round(y - j - 1), aro ? (i < 0 ? hex('#8a8a92') : hex('#5a5a62')) : i < -ww + 1 ? hex('#3a3436') : hex('#1a1618')); } }
  R.pset(Math.round(x), Math.round(y - a - 1), hex('#3a3436')); if (k % 2 === 0) R.pset(Math.round(x + w), Math.round(y - a), hex('#2a2426'));
}

// la arboladura de la maqueta: los tres palos con sus cofas y masteleros, las vergas, las velas de tela hinchadas (la
// cruz de Borgoña en la mayor), la mesana latina, el bauprés con la cebadera, la jarcia, los tres faroles de popa, el
// león del mascarón, los gallardetes y la bandera de Borgoña en el asta de popa
function e_mqArboladura(R, t, T, s, d, parte, mitadDe, partido) {
  const mad = hex('#4a2e1a'), madL = hex('#7a5232'), jar = hex('#2a1e14'), L = [hex('#f6eedc'), hex('#e2d4b4'), hex('#bcaa88')];
  const lin = (u0, v0, u1, v1, c, m) => { const [a, b] = T(u0, v0, m), [e, f] = T(u1, v1, m); R.linea(Math.round(a), Math.round(b), Math.round(e), Math.round(f), c); };
  const palo = (u, v0, v1, m, w = 0.7) => { const n = Math.max(1, Math.round(w * s)); for (let k = -n + 1; k <= 0; k++) lin(u + k / s * 0.9, v0, u + k / s * 0.9, v1, k === 0 ? madL : mad, m); if (n === 1) lin(u, v0, u, v1, mad, m); };
  // la vela entre su verga (u0..u1 en va) y su pie (vb), hinchada
  const vela = (u0, u1, va, vb, m, cruz = false) => { const pts = [T(u0, va, m), T(u1, va, m)]; for (let k = 6; k >= 0; k--) { const f = k / 6; pts.push(T(u0 - 0.6 + (u1 - u0 + 1.2) * f, vb - Math.sin(f * Math.PI) * 1.4, m)); }
    const xa = Math.min(...pts.map((p) => p[0])), xb = Math.max(...pts.map((p) => p[0]));
    R.poligono(pts, (X, Y) => { const f = (X - xa) / Math.max(1, xb - xa), fd = d > 0 ? f : 1 - f; let c = fd < 0.3 ? L[0] : fd < 0.72 ? L[1] : L[2]; if (s >= 1.4 && Math.round(X - xa) % Math.max(2, Math.round(2.2 * s)) === 0) c = L[2]; return c; });
    if (cruz) { const [ax, ay] = T(u0 + 1, va - 1, m), [bx, by] = T(u1 - 1, vb, m), [cx, cy] = T(u1 - 1, va - 1, m), [ex, ey] = T(u0 + 1, vb, m), r = hex('#c02a2a'); R.linea(Math.round(ax), Math.round(ay), Math.round(bx), Math.round(by), r); R.linea(Math.round(cx), Math.round(cy), Math.round(ex), Math.round(ey), r); if (s >= 1.4) { R.linea(Math.round(ax) + 1, Math.round(ay), Math.round(bx) + 1, Math.round(by), r); R.linea(Math.round(cx) + 1, Math.round(cy), Math.round(ex) + 1, Math.round(ey), r); } } };
  const verga = (u0, u1, v, m) => { lin(u0, v, u1, v, mad, m); lin(u0 + 0.5, v + 0.4, u1 - 0.5, v + 0.4, madL, m); };
  const panza = Math.sin(t * 1.4) * 0.3;
  // la mesana latina (a popa), el mayor y el trinquete, con sus masteleros y cofas
  for (const [pu, alto, cofa] of e_MQ.palos) { const m = mitadDe(pu), base = e_mqTope(pu) - 1; if (partido && pu === 0) { palo(pu, base, 27, m, 0.9); const [sx, sy] = T(pu, 27, m); for (let k = 0; k < 4; k++) R.pset(Math.round(sx + (k - 1.5)), Math.round(sy - 1 - (k % 2) * s), hex('#d8b480')); continue; }
    palo(pu, base, alto, m, 0.9); const [cx, cy] = T(pu, cofa, m); R.rect(Math.round(cx - 2.2 * s), Math.round(cy), Math.round(cx + 2.2 * s), Math.round(cy + Math.max(1, 0.8 * s)), mad); R.pset(Math.round(cx - 2.2 * s), Math.round(cy), madL);
    // gallardete en el tope, que ondea
    for (let k = 0; k < 6 * s; k++) { const [gx, gy] = T(pu - k / s * 0.9, alto + 0.5 - k * 0.05 + Math.sin(t * 6 - k * 0.6) * 0.4, m); R.pset(Math.round(gx), Math.round(gy), k % 3 === 2 ? hex('#f0c020') : hex('#c02a2a')); } }
  const mm = mitadDe(-18), mt = mitadDe(0), mf = mitadDe(18);
  // la latina de la mesana
  { const pts = [T(-27, 27, mm), T(-11, 45, mm), T(-17.4, 26, mm)]; R.poligono(pts, (X) => { const fx = (X - pts[0][0]) / Math.max(1, pts[1][0] - pts[0][0]); return fx * d < 0.4 ? L[0] : L[1]; }); lin(-27.5, 26.5, -10.5, 45.5, mad, mm); }
  // el mayor: papahígo con la cruz, gavia y juanete
  if (!partido) { vela(-11.5, 11.5, 33, 21.5 + panza, mt, true); verga(-13, 13, 33, mt); vela(-8.5, 8.5, 50, 34.5 + panza, mt); verga(-9.5, 9.5, 50, mt); vela(-4.5, 4.5, 58, 51, mt); verga(-5.2, 5.2, 58, mt); }
  // el trinquete: velas y vergas
  vela(8.5, 27.5, 31, 22.5 + panza, mf); verga(7, 29, 31, mf); vela(11, 25, 45, 32.5 + panza, mf); verga(10, 26, 45, mf); vela(14.5, 21.5, 52, 46.5, mf); verga(14, 22, 52, mf);
  // el bauprés con la cebadera
  lin(33, 18.5, 49, 29, mad, mf); lin(33, 19.3, 49, 29.8, madL, mf); vela(40.5, 47.5, 25.5, 20, mf); verga(40, 48, 25.5, mf);
  // la jarcia: obenques a las mesas de guarnición y los estays de proa a popa
  for (const [pu, alto, cofa] of e_MQ.palos) { const m = mitadDe(pu); if (partido && pu === 0) continue; for (const k of [-3.5, -2, 2, 3.5]) lin(pu, cofa, pu + k, e_mqTope(pu + k) - 0.6, jar, m); }
  if (!partido) { lin(0, 38, 17, 21, jar, mt); lin(0, 60, 18, 46, jar, mt); }
  lin(18, 36, 40, 25, jar, mf); lin(18, 52, 48, 29, jar, mf);
  // los tres faroles de popa, el león del mascarón y el asta con la bandera de Borgoña
  const mp = mitadDe(-30);
  for (const fu of [-32, -29.5, -27]) { const [fx, fy] = T(fu, 29.2, mp); R.rect(Math.round(fx - 0.6 * s), Math.round(fy), Math.round(fx + 0.6 * s), Math.round(fy + 1.6 * s), hex('#ffd860')); R.pset(Math.round(fx), Math.round(fy - 1), hex('#a8822a')); }
  { const [lx, ly] = T(37, 19.5, mf); R.disco(lx, ly, Math.max(1, 1.4 * s), hex('#e0b440')); R.pset(Math.round(lx + d * s), Math.round(ly), hex('#a8822a')); R.pset(Math.round(lx - d), Math.round(ly - 1.2 * s), hex('#f8e08a')); }
  lin(-33, 27, -35.5, 37.5, madL, mp); lin(-33.6, 27, -36.1, 37.5, mad, mp); { const [ax, ay] = T(-35.5, 38, mp); R.disco(ax, ay, Math.max(0.8, 0.6 * s), hex('#e0b440')); }
  { const w = 7, a = 5; for (let i = 0; i < w * s; i++) for (let j = 0; j < a * s; j++) { const u = i / (w * s), v = j / (a * s), ond = Math.sin(t * 5 - i / s * 0.9) * 0.5; const [bx, by] = T(-35.5 - i / s, 37 - j / s + ond, mp);
      const aspa = Math.abs(u - v) < 0.16 || Math.abs(u - (1 - v)) < 0.16; R.pset(Math.round(bx), Math.round(by), aspa ? hex('#c02a2a') : Math.sin(t * 5 - i / s * 0.9) > 0.5 ? hex('#d8d2c4') : hex('#f6f2e8')); } }
}

// el estallido de algodón sobre la maqueta: una nube con forma de explosión (nueve puntas de bolas que se achican hacia
// fuera, cuerpo de bolas grandes, sombra abajo a la derecha, luz arriba a la izquierda y hebras sueltas), que crece con u
function e_mqEstallido(R, t, c, s, u) {
  if (u <= 0) return;
  const [cx, cy] = c, Rr = (8 + 22 * e_suave(u)) * s, bolas = [];
  for (let k = 0; k < 9; k++) { const a = k / 9 * Math.PI * 2 + h(k, 1, 961) * 0.4, L = Rr * (1.05 + 0.4 * h(k, 2, 961)) * (1 + Math.sin(t * 2 + k) * 0.03);
    for (let j = 0; j < 4; j++) { const f = 0.35 + j * 0.22; bolas.push([cx + Math.cos(a) * L * f, cy + Math.sin(a) * L * f * 0.82, Rr * (0.34 - j * 0.07)]); } }
  bolas.push([cx, cy, Rr * 0.62], [cx - Rr * 0.3, cy - Rr * 0.2, Rr * 0.45], [cx + Rr * 0.3, cy + Rr * 0.12, Rr * 0.45]);
  const cs = [hex('#8a8680'), hex('#c8c4bc'), hex('#ecebe6'), hex('#ffffff')];
  for (const [x, y, r] of bolas) R.disco(x + 1.2 * s, y + 1.2 * s, r, cs[0]);
  for (const [x, y, r] of bolas) R.disco(x, y, r, cs[1]);
  for (const [x, y, r] of bolas) R.disco(x - r * 0.18, y - r * 0.2, r * 0.75, cs[2]);
  for (const [x, y, r] of bolas) if (r > 2) R.disco(x - r * 0.35, y - r * 0.4, r * 0.32, cs[3]);
  for (let k = 0; k < 18; k++) { const a = h(k, 3, 962) * 6.28, r0 = Rr * (1.2 + h(k, 4, 962) * 0.4), x = cx + Math.cos(a) * r0, y = cy + Math.sin(a) * r0 * 0.82; R.linea(Math.round(x), Math.round(y), Math.round(x + Math.cos(a + 1) * 3 * s), Math.round(y + Math.sin(a + 1) * 2 * s), cs[1]); }
}

const e_GP = pal({ latonL: '#fff0a8', laton: '#e8b848', latonS: '#a8782a', latonD: '#5a3a14', vidrio: '#8ac8e8', vidrioL: '#e8f8ff',
  rojoL: '#ff7a5a', rojo: '#e03a2a', rojoS: '#a01c14', rojoD: '#6a0e0a', amarilloL: '#fff27a', amarillo: '#f4cc20', amarilloS: '#c09410',
  aguaL: '#bff0ff', agua: '#5ab8e8', aguaS: '#2a78b0', verdeL: '#7ad04a', verde: '#3a9a3a', verdeS: '#226a26', goma: '#1a1a20', gomaL: '#4a4a54',
  mangoL: '#e0a868', mango: '#b07840', mangoS: '#6e4420', acero: '#d8dce4', aceroS: '#8a909c', plato: '#f8f8fc', platoS: '#c8ccd8', platoA: '#3a6ac8',
  bizcocho: '#eab860', bizcochoS: '#b88438', nata: '#fff8ec', nataS: '#e0d4c0', mermelada: '#d0303a', choco: '#5a3018', oblea: '#ecc890', obleaS: '#c8a060', guinda: '#d81830', guindaL: '#ff8090',
  cinta: '#f4d020', cintaS: '#c8a010', trapo: '#f2ede2', trapoS: '#c8c0b0', tizne: '#1a1818', cuerpo: '#34343c', cuerpoL: '#5a5a66', cromo: '#d8dce4', luzL: '#fff8d8',
  nacar: '#f6e8d4', nacarS: '#d8b898', banda: '#c48a68', rosa: '#f6a8b4', rosaS: '#e07890', rosaL: '#fff0f2' });

// el tramo grueso con brillo de arriba (para catalejos y linternas), recortado a la pantalla
const e_gTramo = (R, x0, y0, x1, y1, w0, w1, P) => e_tramo(R, x0, y0, x1, y1, w0, w1, (v) => (v < -0.45 ? P[0] : v < 0.3 ? P[1] : v < 0.75 ? P[2] : P[3]));

const e_GAGS = {
  // EL CATALEJO de latón de tres tramos (unos 16 px): o.ang (radianes, + levanta la punta), o.alreves (la lente pequeña
  // hacia fuera), o.brillo (destello en la lente). x, y = la mano (en el tramo de en medio)
  catalejo(R, x, y, t, o, s, d) {
    const a = o.ang ?? 0, ux = d * Math.cos(a), uy = -Math.sin(a), P = (k) => [x + ux * k * s, y + uy * k * s], L = [e_GP.latonL, e_GP.laton, e_GP.latonS, e_GP.latonD];
    const tramos = o.alreves ? [[-7, -1, 2.3], [-1, 4, 1.8], [4, 9, 1.3]] : [[-7, -2, 1.2], [-2, 3, 1.7], [3, 10, 2.3]];
    for (const [k0, k1, w] of tramos) { const [ax, ay] = P(k0), [bx, by] = P(k1); e_gTramo(R, ax, ay, bx, by, w * s, w * s, L); }
    for (const [k0, , w] of tramos.slice(1)) { const [ax, ay] = P(k0); e_tramo(R, ax, ay, ax + ux * 0.8 * s, ay + uy * 0.8 * s, (w + 0.5) * s, (w + 0.5) * s, (v) => (v < -0.3 ? e_GP.latonL : e_GP.latonD)); }
    const [ex, ey] = P(-7), [fx, fy] = P(o.alreves ? 9 : 10), wf = (o.alreves ? 1.3 : 2.3) * s;
    R.disco(fx, fy, wf, e_GP.latonD); R.disco(fx, fy, Math.max(0.8, wf - 0.8), e_GP.vidrio); R.pset(Math.round(fx - ux), Math.round(fy - 1), e_GP.vidrioL);
    R.disco(ex, ey, (o.alreves ? 2.3 : 1.2) * s, e_GP.latonD);
    if (o.brillo && Math.sin(t * 5) > 0.2) { const r = 2 + Math.round(Math.sin(t * 5) * 2); for (let k = -r; k <= r; k++) { R.pset(Math.round(fx + k), Math.round(fy), e_GP.vidrioL); R.pset(Math.round(fx), Math.round(fy + k), e_GP.vidrioL); } R.pset(Math.round(fx), Math.round(fy), hex('#ffffff')); }
    return { mano: [Math.round(x), Math.round(y)], ojo: [Math.round(ex), Math.round(ey)], punta: [Math.round(fx), Math.round(fy)] };
  },
  // EL CUBITO DE PLAYA de plástico rojo con su asa amarilla y la palita: x, y = la base en el suelo (o.enMano: la mano en
  // el asa); o.lleno 0–1 (el agua se ve por la boca; lleno, rebosa por los lados y salpica)
  cubo(R, x, y, t, o, s, d) {
    const a = Math.round(11 * s), yb = o.enMano ? y + a + Math.round(6 * s) : y, P = e_GP, ll = e_lim(o.lleno ?? 0);
    // la sombra y, si rebosa, el charquito
    for (let i = -8 * s; i <= 8 * s; i++) if (e_bay(Math.round(x + i), yb) < 0.6) R.pset(Math.round(x + i), yb, e_mezcla(R.pget(Math.round(x + i), yb), hex('#140c08'), 0.4));
    if (ll > 0.95) for (let i = -10 * s; i <= 10 * s; i++) if (h(Math.round(i), Math.floor(t * 6), 971) > 0.35) R.pset(Math.round(x + i), yb - (Math.abs(i) < 6 * s ? 0 : 0), Math.abs(i) > 7 * s ? P.aguaS : P.agua);
    // el cuerpo, más ancho arriba, con sus nervios
    for (let j = 0; j < a; j++) { const v = j / a, w = (4.6 + 1.6 * v) * s; for (let i = -w; i <= w; i++) { const u = (i + w) / (2 * w); let c = u < 0.18 ? P.rojoL : u < 0.62 ? P.rojo : u < 0.86 ? P.rojoS : P.rojoD; if (j % Math.max(3, Math.round(3.5 * s)) === 1 && u > 0.1 && u < 0.9) c = u < 0.5 ? P.rojoL : P.rojo; R.pset(Math.round(x + i), yb - j - 1, c); } }
    // el borde de arriba y la boca (con agua si la hay)
    const yt = yb - a - 1, rx = 6.4 * s, ry = Math.max(1.2, 1.6 * s);
    for (let i = -rx - 0.6; i <= rx + 0.6; i++) { R.pset(Math.round(x + i), yt, P.rojoL); R.pset(Math.round(x + i), yt + 1, P.rojo); }
    for (let j = -ry; j <= ry; j++) for (let i = -rx; i <= rx; i++) { if ((i / rx) ** 2 + (j / ry) ** 2 > 1) continue; R.pset(Math.round(x + i), Math.round(yt - 1 + j), ll > 0.55 ? ((i + j + Math.floor(t * 4)) % 5 === 0 ? P.aguaL : P.agua) : j > 0 && ll > 0.1 ? P.aguaS : P.rojoD); }
    // la palita amarilla clavada y el asa
    R.linea(Math.round(x + 2 * s), Math.round(yt - 1), Math.round(x + 6 * s), Math.round(yt - 8 * s), P.amarillo); R.linea(Math.round(x + 2 * s) + 1, Math.round(yt - 1), Math.round(x + 6 * s) + 1, Math.round(yt - 8 * s), P.amarilloS);
    R.rect(Math.round(x + 4.5 * s), Math.round(yt - 9 * s), Math.round(x + 7.5 * s), Math.round(yt - 8 * s), P.amarillo);
    const ha = 6 * s; for (let k = 0; k <= 24; k++) { const an = Math.PI * k / 24, px = Math.round(x - Math.cos(an) * rx), py = Math.round(yt - Math.sin(an) * ha); R.pset(px, py, P.amarillo); R.pset(px, py + 1, k > 4 && k < 20 ? P.amarilloS : P.amarillo); }
    // rebosa: regueros por los costados y gotas que saltan
    if (ll > 0.95) { for (const sx of [-1, 1]) for (let j = 0; j < a; j++) { const w = (4.6 + 1.6 * (1 - j / a)) * s; if ((j + Math.floor(t * 10)) % 6 < 4) R.pset(Math.round(x + sx * (w + 0.5)), yt + 1 + j, P.agua); }
      for (let k = 0; k < 6; k++) { const u = ((t * 1.6 + k / 6) % 1), dx = (k % 2 ? 1 : -1) * (3 + k) * s * u; R.pset(Math.round(x + dx * 2), Math.round(yt - 2 - Math.sin(u * Math.PI) * 5 * s), P.aguaL); } }
    return { mano: [Math.round(x), Math.round(yt - ha)], boca: [Math.round(x), yt - 1], base: [Math.round(x), yb] };
  },
  // EL CORTACÉSPED DE EMPUJE de los de antes (unos 22 px): la rueda grande con su cubierta y los radios, el molinete de
  // cuchillas, el rodillo de atrás y el manillar con su empuñadura; o.anda (las ruedas y las cuchillas giran y saltan
  // briznas), o.desde (x donde empezó a cortar: la franja más clara que deja detrás). x, y = el suelo bajo la rueda
  cortacesped(R, x, y, t, o, s0, d) {
    const s = s0 * 1.2, P = e_GP, rw = 5.6 * s, hx = x, hy = y - rw, an = o.anda ? t * 9 * d : 0.3;
    // la franja más clara que deja detrás, con su rayado
    if (o.desde != null) { const xa = Math.min(o.desde, x - 10 * s * d), xb = Math.max(o.desde, x - 10 * s * d); for (let X = Math.round(xa); X <= Math.round(xb); X++) for (let Y = y - 1; Y <= y + 2; Y++) if (e_bay(X, Y) < (Y === y - 1 || Y === y + 2 ? 0.4 : 0.85)) R.pset(X, Y, e_mezcla(R.pget(X, Y), hex('#fffaf0'), (X & 4) ? 0.3 : 0.18)); }
    for (let i = -14 * s; i <= 9 * s; i++) if (e_bay(Math.round(x + i * d), y) < 0.6) R.pset(Math.round(x + i * d), y, e_mezcla(R.pget(Math.round(x + i * d), y), hex('#140c08'), 0.4));
    // el manillar: dos varas de madera que suben hacia atrás hasta la empuñadura en T de goma, con su travesaño
    const gx = x - 13 * s * d, gy = y - 19 * s;
    e_tramo(R, hx, hy, gx, gy, 0.9 * s, 0.7 * s, (v) => (v < 0 ? P.mangoL : P.mangoS));
    const [tx, ty] = [hx + (gx - hx) * 0.55, hy + (gy - hy) * 0.55]; R.linea(Math.round(tx - 2 * s), Math.round(ty), Math.round(tx + 2 * s), Math.round(ty), P.mango);
    R.rect(Math.round(gx - 1.2 * s), Math.round(gy - 3.4 * s), Math.round(gx + 1.2 * s), Math.round(gy + 3.4 * s), P.goma); R.rect(Math.round(gx - 1.2 * s), Math.round(gy - 3.4 * s), Math.round(gx - 0.2 * s), Math.round(gy + 3.4 * s), P.gomaL);
    // la chapa verde del bastidor, del eje al rodillo de atrás, con su canto en luz y el tornillo
    const rx = x - 10 * s * d, ry = y - 2 * s;
    R.poligono([[hx - 1.5 * s * d, hy - 3 * s], [hx + 4 * s * d, hy + 0.5 * s], [hx + 3 * s * d, y - 1], [rx, y - 1], [rx - 1.5 * s * d, ry - 2.6 * s]], (X, Y) => (Y < hy - 1.5 * s ? P.verdeL : (X + Y) % 7 === 0 ? P.verdeS : P.verde));
    R.linea(Math.round(hx - 1.5 * s * d), Math.round(hy - 3 * s), Math.round(rx - 1.5 * s * d), Math.round(ry - 2.6 * s), P.verdeL);
    R.disco(rx, ry, 2 * s, P.goma); R.disco(rx, ry, 1 * s, P.gomaL); R.pset(Math.round(rx), Math.round(ry), P.acero);
    // el molinete: el cilindro de cuchillas helicoidales que gira, delante y abajo, y la cuchilla fija a ras de suelo
    const mx = x + 5 * s * d, my = y - 3.6 * s, mr = 3.4 * s; R.disco(mx, my, mr, P.verdeS);
    for (let k = 0; k < 5; k++) { const a2 = an * 1.6 + k * 1.2566, c = Math.cos(a2), sn = Math.sin(a2); R.linea(Math.round(mx + c * mr * 0.3), Math.round(my + sn * mr * 0.3), Math.round(mx + c * mr), Math.round(my + sn * mr), sn < 0 ? P.acero : P.aceroS); }
    R.disco(mx, my, 0.9 * s, P.aceroS);
    R.linea(Math.round(mx - 3 * s * d), y - 1, Math.round(mx + 4 * s * d), y - 1, P.acero); R.linea(Math.round(mx - 3 * s * d), y, Math.round(mx + 4 * s * d), y, P.aceroS);
    // la rueda grande: cubierta de goma con su dibujo, llanta roja, los radios que giran y el buje
    R.disco(hx, hy, rw, P.goma); for (let k = 0; k < 12; k++) { const a2 = an + k * 0.5236; R.pset(Math.round(hx + Math.cos(a2) * (rw - 0.5)), Math.round(hy + Math.sin(a2) * (rw - 0.5)), P.gomaL); }
    R.disco(hx, hy, rw - 1.3 * s, P.rojoS); R.disco(hx - 0.5, hy - 0.5, rw - 2 * s, P.rojo);
    for (let k = 0; k < 5; k++) { const a2 = an + k * 1.2566; R.linea(Math.round(hx), Math.round(hy), Math.round(hx + Math.cos(a2) * (rw - 1.6 * s)), Math.round(hy + Math.sin(a2) * (rw - 1.6 * s)), P.rojoD); }
    R.disco(hx, hy, 1.2 * s, P.acero); R.pset(Math.round(hx - 0.5), Math.round(hy - 0.5), hex('#ffffff')); R.pset(Math.round(hx - rw * 0.55), Math.round(hy - rw * 0.6), P.rojoL);
    // las briznas que saltan del molinete al andar
    if (o.anda) for (let k = 0; k < 9; k++) { const u = ((t * 2.2 + k / 9) % 1), px = mx - d * u * 12 * s, py = my - Math.sin(u * Math.PI) * 9 * s; R.pset(Math.round(px), Math.round(py), k % 2 ? hex('#e8d49a') : hex('#c8b070')); }
    return { mano: [Math.round(gx), Math.round(gy)], rueda: [Math.round(hx), Math.round(y)] };
  },
  // LA TARTA CON FORMA DE GALEÓN (unos 40 px) en su plato: bizcocho con capas de nata y mermelada, el glaseado con su
  // ribete de rosetas, ojos de buey de chocolate, velas de oblea en palillos y la guinda en la cofa. o.porciones n:
  // porciones cortadas (desde proa) que van a o.platos [[x, y]…] (platitos; si no se dan, en fila delante); o.falta: el
  // último plato se queda siempre vacío, con migas (el hueco que falta); o.cuchillo [x, y]: la punta del cuchillo (la mano
  // en el mango). x, y = el centro del plato en la mesa
  tarta(R, x, y, t, o, s, d) {
    const P = e_GP, L = 20 * s, n = Math.max(0, Math.min(6, Math.floor(o.porciones ?? 0))), slot = (2 * L) / 6;
    const plato = (px, py, w) => { for (let j = -2 * s; j <= 2 * s; j++) for (let i = -w; i <= w; i++) { const e = (i / w) ** 2 + (j / (2.2 * s)) ** 2; if (e > 1) continue; R.pset(Math.round(px + i), Math.round(py + j), e > 0.72 ? P.platoA : j > 0.5 ? P.platoS : P.plato); } };
    plato(x, y, 25 * s);
    // el bizcocho: el perfil del casco (alto en la popa, el castillo a proa), cortado por las porciones que faltan
    const xMax = x + (L - n * slot) * d, perfil = (u) => (u < -0.6 ? 16 : u < -0.3 ? 13.5 : u > 0.62 ? 13 : 11) * s, fondo = (u) => Math.max(0, (Math.abs(u) - 0.75) * 14 * s);
    for (let X = Math.round(x - L); X <= Math.round(x + L); X++) { const u = ((X - x) / L) * d; if ((d > 0 && X > xMax) || (d < 0 && X < xMax)) continue;
      const top = perfil(u), bot = fondo(u); for (let j = Math.round(bot); j < top; j++) { const Y = y - 1 - j, v = j / top; let c;
        if (v > 0.78) c = j >= top - 1 ? P.nata : P.nataS; else if (v > 0.6) c = P.bizcocho; else if (v > 0.52) c = P.mermelada; else if (v > 0.44) c = P.nata; else c = h(X, Y, 972) > 0.85 ? P.bizcochoS : P.bizcocho;
        if (v > 0.62 && v < 0.74 && Math.round(X - x) % Math.round(6 * s) === 0) c = P.choco;
        const corte = Math.abs(X - xMax) < 1 && n > 0; if (corte) c = e_mezcla(c, hex('#ffffff'), 0.25); R.pset(X, Y, c); } }
    // el ribete de rosetas de nata a lo largo de arriba
    for (let X = Math.round(x - L) + 1; X <= Math.round(x + L) - 1; X += Math.max(2, Math.round(3 * s))) { const u = ((X - x) / L) * d; if ((d > 0 && X > xMax - 1) || (d < 0 && X < xMax + 1)) continue; const Y = y - 1 - perfil(u); R.disco(X, Y, Math.max(1, 1.2 * s), P.nata); R.pset(X + 1, Y + 1, P.nataS); }
    // los palillos con las velas de oblea y la guinda en la cofa del mayor
    for (const [u, alto, w] of [[-0.55, 13, 4], [0, 16, 5.5], [0.5, 13, 4.5]]) { const X = Math.round(x + u * L * d); if ((d > 0 && X > xMax) || (d < 0 && X < xMax)) continue; const yb = y - 1 - perfil(u * d > 0 ? u : u), yt = yb - alto * s;
      R.linea(X, Math.round(yb), X, Math.round(yt), hex('#e8d8b0'));
      for (const [y0, hh, ww] of [[2, 4, w], [7, 4.5, w + 1]]) for (let j = 0; j < hh * s; j++) for (let i = -ww * s; i <= ww * s; i++) { const YY = Math.round(yt + y0 * s + j), XX = Math.round(X + i); R.pset(XX, YY, (XX - X + 20) % 3 === 0 || (YY % 3 === 0) ? P.obleaS : P.oblea); }
      if (u === 0) { R.disco(X, Math.round(yt - 1.5 * s), 1.8 * s, P.guinda); R.pset(X - 1, Math.round(yt - 2.4 * s), P.guindaL); R.linea(X, Math.round(yt - 3 * s), X + 2, Math.round(yt - 5.5 * s), hex('#3a7a2a')); } }
    // migas en el plato donde faltan porciones
    for (let k = 0; k < n * 3; k++) R.pset(Math.round(xMax + d * (2 + h(k, 1, 973) * n * slot)), Math.round(y - 1 + h(k, 2, 973) * 2), P.bizcochoS);
    // las porciones en sus platitos
    const platos = o.platos ?? Array.from({ length: Math.max(n + (o.falta ? 1 : 0), 1) }, (_, k) => [x - 30 * s + k * 16 * s, y + 10 * s]);
    const reparte = o.falta ? Math.min(n, platos.length - 1) : Math.min(n, platos.length);
    platos.forEach(([px, py], k) => { plato(px, py, 7 * s);
      if (k < reparte) { const w = 3 * s; for (let j = 0; j < 11 * s; j++) for (let i = -w; i <= w; i++) { const v = j / (11 * s); R.pset(Math.round(px + i), Math.round(py - 1 - j), v > 0.8 ? P.nata : v > 0.62 ? P.bizcocho : v > 0.54 ? P.mermelada : v > 0.46 ? P.nata : P.bizcocho); } R.pset(Math.round(px), Math.round(py - 2 - 11 * s), P.nata); }
      else for (let q = 0; q < 4; q++) R.pset(Math.round(px - 3 * s + h(q, k, 974) * 6 * s), Math.round(py + (q % 2 ? 0 : -1)), P.bizcochoS); });
    // el cuchillo
    let mano = [Math.round(x + L * 0.6 * d), Math.round(y - 18 * s)];
    if (o.cuchillo) { const [kx, ky] = o.cuchillo, ex = kx + 7 * s, ey = ky - 9 * s; e_tramo(R, kx, ky, ex, ey, 0.6 * s, 1.6 * s, (v) => (v < 0 ? P.acero : P.aceroS)); e_tramo(R, ex, ey, ex + 3.5 * s, ey - 4.5 * s, 1.2 * s, 1.2 * s, (v) => (v < 0 ? P.mangoL : P.mango)); mano = [Math.round(ex + 2 * s), Math.round(ey - 2.5 * s)]; }
    return { mano, platos: platos.map((p) => p.map(Math.round)), hueco: o.falta && platos.length ? platos[platos.length - 1].map(Math.round) : null, guinda: [Math.round(x), Math.round(y - 1 - 16 * s - 16 * s)] };
  },
  // LA CINTA MÉTRICA DE COSTURERA, amarilla, con sus rayitas y las marcas rojas de cada diez, de o.de [x, y] a o.a [x, y];
  // o.enreda 0–1: se enreda en bucles (la cara de atrás, más oscura). Devuelve la mano en o.de
  cinta(R, x, y, t, o, s, d) {
    const P = e_GP, [x0, y0] = o.de ?? [x, y], [x1, y1] = o.a ?? [x + 40 * s, y], e = e_lim(o.enreda ?? 0), L = Math.hypot(x1 - x0, y1 - y0) || 1, ux = (x1 - x0) / L, uy = (y1 - y0) / L, nx = -uy, ny = ux;
    const N = Math.round(L * 2 + e * 160), r = (4 + e * 5) * s, vueltas = 2 + e * 3;
    let prev = null, arco = 0;
    for (let i = 0; i <= N; i++) { const u = i / N, env = Math.sin(u * Math.PI), ph = u * vueltas * Math.PI * 2 + t * 0.6;
      const al = (Math.cos(ph) - 1) * r * e * env * 0.9, pe = Math.sin(ph) * r * e * env + Math.sin(u * 7 + t) * 1.2 * (1 - e);
      const px = x0 + ux * (L * u + al) + nx * pe, py = y0 + uy * (L * u + al) + ny * pe;
      if (prev) arco += Math.hypot(px - prev[0], py - prev[1]);
      const atras = e > 0 && -Math.sin(ph) * r * e * env * 0.9 * vueltas * Math.PI * 2 / N + L / N < 0;
      for (let k = 0; k <= Math.max(1, Math.round(1.6 * s)); k++) R.pset(Math.round(px + nx * k * 0.8), Math.round(py + ny * k * 0.8), atras ? P.cintaS : k === 0 ? P.cinta : e_mezcla(P.cinta, P.cintaS, 0.3));
      const marca = Math.round(arco) % 10 === 0, rayita = Math.round(arco) % 2 === 0; if (!atras && (rayita || marca)) R.pset(Math.round(px), Math.round(py), marca ? hex('#c82020') : hex('#3a3020'));
      prev = [px, py]; }
    for (const [px, py] of [[x0, y0], [x1, y1]]) R.rect(Math.round(px) - 1, Math.round(py) - 1, Math.round(px) + 1, Math.round(py), hex('#a8acb4'));
    return { mano: [Math.round(x0), Math.round(y0)], punta: [Math.round(x1), Math.round(y1)] };
  },
  // EL TRAPO que frota (o.frota: va y viene), arrugado, con sus pliegues; o.negro 0–1: se ennegrece a manchas y suelta
  // polvillo negro. x, y = la mano
  trapo(R, x, y, t, o, s, d) {
    const s1 = s * 1.3, P = e_GP, ng = e_lim(o.negro ?? 0), fx = x + (o.frota ? Math.round(Math.sin(t * 12) * 2 * s) : 0), fy = y + (o.frota ? Math.round(Math.cos(t * 12) * 0.6) : 0);
    const pts = [[-5, -2], [-2, -4], [2, -3.5], [5, -1.5], [4.5, 2.5], [1, 4], [-3, 3.5], [-5.5, 1]].map(([a, b]) => [fx + a * s1 * d, fy + b * s1]);
    R.poligono(pts, (X, Y) => { const n = h(X - fx, Y - fy, 975), pl = Math.sin((X - fx) * 0.9 + (Y - fy) * 0.6) > 0.7; let c = pl ? P.trapoS : (Y - fy) < -1 ? hex('#ffffff') : P.trapo; if (n < ng * 1.15 - 0.08 || (ng > 0.6 && n < ng)) c = n < ng * 0.6 ? P.tizne : hex('#4a4644'); return c; });
    R.linea(Math.round(fx - 4 * s1 * d), Math.round(fy + 3 * s1), Math.round(fx - 6 * s1 * d), Math.round(fy + 7 * s1), ng > 0.5 ? hex('#4a4644') : P.trapoS); R.linea(Math.round(fx - 3 * s1 * d), Math.round(fy + 3 * s1), Math.round(fx - 4 * s1 * d), Math.round(fy + 7 * s1), ng > 0.5 ? P.tizne : P.trapo);
    if (o.frota && ng > 0.25) for (let k = 0; k < 5; k++) { const u = ((t * 1.3 + k / 5) % 1); R.pset(Math.round(fx + (h(k, 1, 976) - 0.5) * 10 * s), Math.round(fy + 3 * s + u * 12 * s), P.tizne); }
    return { mano: [Math.round(x), Math.round(y)] };
  },
  // LA LINTERNA DE MANO: cuerpo de goma con su botón, la cabeza cromada y el haz (o.luz 0–1, o.ang radianes, o.alcance
  // px, unos 38: el haz se apaga a pocos pasos), con motas que flotan en él; o.parpadea: se apaga y se enciende a trompicones;
  // o.agua true: el haz azulado del fondo. x, y = la mano
  linterna(R, x, y, t, o, s, d) {
    const P = e_GP, a = o.ang ?? 0, ux = d * Math.cos(a), uy = -Math.sin(a), nx = -uy, ny = ux, lz = e_lim(o.luz ?? 1);
    const enc = lz > 0 && !(o.parpadea && Math.sin(t * 23) + Math.sin(t * 7.3) + Math.sin(t * 3.1) < 0.6), al = (o.alcance ?? 38) * s;
    const hx = x + ux * 6 * s, hy = y + uy * 6 * s;
    if (enc) { const col = o.agua ? hex('#c8f0ff') : P.luzL, ha = 0.34;
      for (let k = 2; k < al; k++) { const w = k * Math.tan(ha), f = Math.pow(1 - k / al, 1.4) * lz * 0.6; for (let q = -w; q <= w; q += 0.7) { const X = Math.round(hx + ux * k + nx * q), Y = Math.round(hy + uy * k + ny * q); if (X < 0 || X > 319 || Y < 0 || Y > 179) continue; const g = f * (1 - Math.abs(q) / (w + 1) * 0.6); if (e_bay(X, Y) < g * 1.5) R.pset(X, Y, e_mezcla(R.pget(X, Y), col, Math.min(0.75, g + 0.15))); } }
      for (let k = 0; k < 10; k++) { const u = (h(k, 1, 977) + t * 0.08) % 1, q = (h(k, 2, 977) - 0.5) * 2, dd = 4 + u * al * 0.8, w = dd * Math.tan(ha); R.pset(Math.round(hx + ux * dd + nx * q * w + Math.sin(t + k) * 1), Math.round(hy + uy * dd + ny * q * w), col); } }
    e_gTramo(R, x - ux * 5 * s, y - uy * 5 * s, x + ux * 4 * s, y + uy * 4 * s, 1.6 * s, 1.6 * s, [P.cuerpoL, P.cuerpo, P.goma, P.goma]);
    e_gTramo(R, x + ux * 3.5 * s, y + uy * 3.5 * s, hx, hy, 1.8 * s, 2.6 * s, [hex('#ffffff'), P.cromo, P.aceroS, P.cuerpo]);
    R.disco(hx + ux * 0.5, hy + uy * 0.5, 2 * s, enc ? P.luzL : hex('#5a6270')); R.pset(Math.round(x - ux * s + nx * 1.6 * s), Math.round(y - uy * s + ny * 1.6 * s), hex('#e86a2a'));
    for (let k = -4; k < 3; k += 2) R.pset(Math.round(x + ux * k * s - nx * 1.4 * s), Math.round(y + uy * k * s - ny * 1.4 * s), P.cuerpoL);
    return { mano: [Math.round(x), Math.round(y)], haz: [Math.round(hx + ux * al), Math.round(hy + uy * al)], encendida: enc };
  },
  // LA CARACOLA rosada (unos 13 px): la espira con sus nudos hacia atrás, las bandas pardas, la boca rosa de labio claro y
  // el brillo que se pasea. x, y = la mano (o la base, si está en la mesa)
  caracola(R, x, y, t, o, s, d) {
    const P = e_GP, cx = x + 1 * s * d, cy = y - 1 * s;
    for (let k = 3; k >= 1; k--) { const ex = cx - d * (3 + k * 1.8) * s, ey = cy - (1.5 + k * 0.4) * s, r = (1.2 + k * 0.5) * s; R.disco(ex, ey, r, P.nacarS); R.disco(ex - 0.3, ey - 0.4, r * 0.75, P.nacar); R.pset(Math.round(ex), Math.round(ey + r * 0.5), P.banda); }
    R.pset(Math.round(cx - d * 10 * s), Math.round(cy - 3.6 * s), P.banda);
    for (let j = -4 * s; j <= 4 * s; j++) for (let i = -6 * s; i <= 6 * s; i++) { const e = (i / (6 * s)) ** 2 + (j / (4 * s)) ** 2; if (e > 1) continue; const X = Math.round(cx + i * d), Y = Math.round(cy + j);
      R.pset(X, Y, Math.sin(i * 0.9 / s + j * 0.4) > 0.75 ? P.banda : j < -1.5 * s ? P.nacar : e > 0.7 ? P.nacarS : P.nacar); }
    for (const k of [-3, 0, 3]) R.pset(Math.round(cx + k * s * d), Math.round(cy - 4.6 * s), P.nacarS);
    for (let j = -2.4 * s; j <= 3.6 * s; j++) for (let i = -2.5 * s; i <= 3 * s; i++) { const e = (i / (3 * s)) ** 2 + ((j - 0.6 * s) / (3 * s)) ** 2; if (e > 1) continue; R.pset(Math.round(cx + (2 * s + i) * d), Math.round(cy + j), e > 0.65 ? P.rosaL : e > 0.3 ? P.rosa : P.rosaS); }
    const g = (Math.sin(t * 2.2) + 1) / 2, gx = Math.round(cx + (-5 + g * 8) * s * d), gy = Math.round(cy - 2 * s); R.pset(gx, gy, hex('#ffffff')); if (Math.sin(t * 4.4) > 0.6) { R.pset(gx + 1, gy, P.rosaL); R.pset(gx - 1, gy, P.rosaL); R.pset(gx, gy - 1, P.rosaL); }
    return { mano: [Math.round(x), Math.round(y)] };
  },
};

// el modo de luz de pecio: focos, tenue u oscuro (con o.siglos, tenue)
const f_modo = (o) => (o.siglos > 0 ? 'tenue' : o.luz === 'tenue' ? 'tenue' : o.luz === 'oscuro' ? 'oscuro' : 'focos');

// la luz de fondo por píxel (el agua honda nunca es lisa): el agua a oscuras con la bruma que aclara junto al fondo (hor)
// y el fondo un escalón más claro, para que se lea el pecio; en tenue, todo un poco más y una claridad que baja de arriba
function f_ambiente(hor, tenue, cx = 160, mask = null, banda = 16) {
  const A = new Float32Array(57600);
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const g = Math.max(0, Math.min(1, 1 - (hor - y) / banda));
    A[y * 320 + x] = tenue ? 0.2 + g * 0.2 + 0.16 * Math.exp(-(((x - cx) / 60) ** 2)) * Math.max(0, 1 - y / 150) : g * 0.2 + (mask && mask[y * 320 + x] ? 0.2 : 0);
  }
  return A;
}

// las luces del pecio: los dos conos del robot (o de arriba a la izquierda, sin robot) que barren despacio; y los charcos
// de luz que pasa la escena (o.luces: [[x, y, r, I?]…]: la linterna de Atom, el farolito del pez)
function f_lucesPecio(modo, t, ap, angs, extra, alc = 245) {
  const L = [];
  if (modo === 'focos') { L.push({ x: ap[0], y: ap[1], a: angs[0] + Math.sin(t * 0.37) * 0.12, ap: 0.3, L: alc, I: 1.1 }); L.push({ x: ap[0] + 3, y: ap[1] + 2, a: angs[1] + Math.sin(t * 0.29 + 1.4) * 0.1, ap: 0.25, L: alc + 10, I: 0.95 }); }
  for (const [x, y, r, I] of extra ?? []) L.push({ x, y, r, I: I ?? 1 });
  return L;
}

// EL PECIO GENERAL: el búfer fijo al foco, la luz del momento, la vida y el robot
function f_pecioGeneral(R, t, o) {
  const modo = f_modo(o), F = f_capa(R, 'sj-pecio-gen', () => f_pecioGenFijo(R)), lv = f_niveles(R, 'sj-pecio-gen', F.b, modo), G = F.extra;
  const tipo = o.robot === 'rov' ? 'rov' : o.robot ? 'torpedo' : null;
  const rob = tipo ? [Math.round(66 + Math.sin(t * 0.21) * 10), Math.round(58 + Math.sin(t * 0.7) * 2)] : null;
  const luces = f_lucesPecio(modo, t, rob ? [rob[0] + 12, rob[1] + 8] : [-20, 30], rob ? [1.12, 0.62] : [0.8, 0.5], o.luces);
  const base = modo === 'focos' ? G.amb : modo === 'tenue' ? G.ambT : 0;
  f_iluminar(R, lv, luces, base);
  const kEn = (x, y) => f_k(luces, base, x, y), dk = (x, y) => (c) => f_dk(c, kEn(x, y), modo);
  // la vida: la medusa roja que late, el calamar que pasa, el granadero junto al fondo, las gambas, las gorgonias
  { const x = 236 + Math.sin(t * 0.17) * 10, y = 80 + Math.sin(t * 0.31) * 6; f_medusa(R, x, y, t, dk(x, y)); }
  { const u = (t * 0.045 + 0.55) % 1, x = 340 - u * 400, y = 66 + Math.sin(t * 0.8) * 3; if (x > -30 && x < 340) f_calamar(R, x, y, t, -1, dk(x, y)); }
  { const u = (t * 0.035 + 0.2) % 1, x = -40 + u * 400, y = 152 + Math.sin(t * 0.5) * 2; if (x > -30 && x < 350) f_granadero(R, x, y, 1, t, dk(x, y)); }
  for (let k = 0; k < 4; k++) { const x = [58, 120, 196, 262][k] + Math.round(Math.sin(t * 0.6 + k * 2) * 6), y = [162, 170, 174, 166][k] - (((t * 0.7 + k * 0.37) % 1) < 0.12 ? 2 : 0); f_gamba(R, x, y, k % 2 ? 1 : -1, dk(x, y)); }
  f_gorgonia(R, 182, 126, t, 12, dk(182, 118), F_.gorg); f_gorgonia(R, 54, 101, t + 2, 9, dk(54, 96), F_.gorgR);
  for (const [x, y] of G.anemonas) f_anemona(R, x, y, t, dk(x, y));
  f_nieve(R, t, 70, 0, 180, kEn, modo);
  f_destellos(R, t, G.brillos, modo, kEn);
  // el robot con sus focos y el sedimento que levanta al pasar
  if (rob) { for (let k = 0; k < 5; k++) { const u = (t * 0.4 + k * 0.2) % 1, px = rob[0] - 20 + k * 7 + u * 10, py = 150 - u * 12; R.disco(Math.round(px), Math.round(py), 2 + u * 4, f_dk(F_.SED[4], kEn(px, py) * (1 - u), modo)); }
    c_robot(R, rob[0], rob[1], t, { tipo, dir: 1, escala: tipo === 'rov' ? 0.9 : 0.5 }); }
  if (o.flores > 0) f_flores(R, t, o.flores, G.flores, modo, kEn);
  return { encuadre: 'pecio', camara: 'general', suelo: 158, libre: [20, 260], hueco: [146, 178], robot: rob ?? [66, 58], delfin: G.delfin, delfines: G.delfines, canones: G.canones, monedas: G.monedas, taza: G.taza, flores: G.flores };
}

// el búfer fijo del pecio general, pintado al foco: el agua, la bruma, el fondo de sedimento con ondas, el casco partido
// con el palo mayor caído en el hueco, los cañones, el oro, la plata negra, las tazas y los platos, las botijas, el ancla,
// los cabos, los corales; y la luz de fondo de los dos modos
function f_pecioGenFijo(R) {
  const HOR = 100;
  f_aguaHonda(R, 0, 180, HOR);
  const B = R.buf;
  for (let x = 0; x < 320; x++) { const y0 = Math.round(HOR - 3 - 6 * f_ruido(x / 26, 0, 51) - 4 * f_ruido(x / 9, 1, 52)); for (let y = y0; y < HOR + 4; y++) R.pset(x, y, f_mez(B[y * 320 + x], F_.SED[1], 0.35 + (y - y0) * 0.04)); }
  const { mask } = f_casco(R, 22, 300, 147, 46, 146, 178, 1, 3, false);
  f_sedimento(R, HOR, mask, (x) => 145 - 3 * f_ruido(x / 11, 2, 53) - (x > 140 && x < 184 ? 7 * Math.sin((x - 140) / 44 * Math.PI) : 0), 54);
  // los escombros del hueco y el palo mayor caído de través
  for (const [x0, y0, x1, y1] of [[150, 142, 172, 134], [158, 146, 182, 140]]) f_madero(R, x0, y0, x1, y1, 2);
  for (const [x, y, a, s] of [[154, 140, 1.2, 0.8], [172, 146, 0.3, 0.8]]) f_botija(R, x, y, a, s);
  f_monedas(R, 164, 147, 10, 9);
  f_mayor(R, 132, 115, 200, 154, 2.8, 1);
  // los dos cañones de delante: uno con el delfín a la izquierda y otro con el delfín a la derecha, a la vista
  const c1 = c_canon(R, 94, 157, 0, { estado: 'pecio', dir: 1, ang: 0.05, enterrado: 0.3 });
  const c2 = c_canon(R, 228, 164, 0, { estado: 'pecio', dir: -1, ang: -0.05, enterrado: 0.22 });
  for (const [x, y, a, s] of [[34, 158, 0.4, 1], [44, 162, -0.2, 0.9], [276, 154, -0.5, 1], [192, 148, 0.2, 0.8]]) f_botija(R, x, y, a, s);
  f_ancla(R, 294, 110, 278, 150, 1);
  for (const [x, y, w] of [[146, 168, 8], [252, 173, 7]]) f_terron(R, x, y, w, 61 + x);
  const brillos = [];
  for (const [x, y, w] of [[126, 167, 18], [186, 171, 14], [258, 152, 10]]) brillos.push(...f_monedas(R, x, y, w, x));
  for (let k = 0; k < 14; k++) { const x = 100 + Math.round(h(k, 1, 62) * 170), y = 160 + Math.round(h(k, 2, 62) * 16); f_moneda(R, x, y, h(k, 3, 62) > 0.6); if (k % 3 === 0) brillos.push([x, y]); }
  brillos.push([164, 144], [160, 146]);
  f_plato(R, 52, 167, 1, true); f_plato(R, 206, 177, 1, false); f_plato(R, 108, 175, 0.9, false);
  f_taza(R, 160, 174, 1.6, 'pecio'); f_taza(R, 72, 174, 1, 'pecio');
  for (const [x, y, L] of [[70, 108, 14], [236, 116, 12], [116, 112, 9]]) f_cabo(R, x, y, L);
  for (const [x, y, s] of [[30, 104, 1], [262, 114, 0.8], [198, 122, 0.7]]) f_cristal(R, x, y, s);
  for (const [x, y] of [[96, 110], [214, 122], [288, 124], [58, 142]]) f_coralBlando(R, x, y);
  return { amb: f_ambiente(HOR, false), ambT: f_ambiente(HOR, true, 210), brillos, anemonas: [[84, 116], [130, 124], [250, 128], [76, 152], [226, 156]],
    delfin: c2.delfin, delfines: [c1.delfin, c2.delfin], canones: [[94, 157], [228, 164]], monedas: [[126, 167], [186, 171], [258, 152]], taza: [160, 174],
    flores: [[200, 160], [212, 162], [220, 158], [206, 166], [236, 168], [194, 164], [226, 172]] };
}

// el agua honda pintada al foco, de y0 a y1, con su turbidez y partículas finas, más clara cerca del fondo (hor); osc la apaga
function f_aguaHonda(R, y0, y1, hor, osc = 0) {
  for (let y = y0; y < y1; y++) for (let x = 0; x < 320; x++) {
    const n = f_ruido(x / 30, y / 14, 50), f = 1.4 - osc + (y - y0) / Math.max(1, hor - y0) * 1.8 + (n - 0.5) * 1.6 + (f_ruido(x / 6, y / 5, 49) - 0.5) * 0.6;
    R.pset(x, y, h(x, y, 48) > 0.993 ? F_.nieve : f_tono(F_.AGUA, f, x, y));
  }
}

// EL CAÑÓN CON SU DELFÍN DE CERCA: el búfer fijo, la luz (los focos entran de arriba a la izquierda), la vida
function f_pecioCerca(R, t, o) {
  const modo = f_modo(o), F = f_capa(R, 'sj-pecio-cer', () => f_pecioCercaFijo(R)), lv = f_niveles(R, 'sj-pecio-cer', F.b, modo), G = F.extra;
  const tipo = o.robot === 'rov' ? 'rov' : o.robot ? 'torpedo' : null, rob = tipo ? [Math.round(40 + Math.sin(t * 0.3) * 6), 36] : null;
  const luces = f_lucesPecio(modo, t, rob ? [rob[0] + 14, rob[1] + 8] : [-20, -12], rob ? [0.92, 0.66] : [0.7, 0.55], o.luces, rob ? 260 : 400);
  const base = modo === 'focos' ? G.amb : modo === 'tenue' ? G.ambT : 0;
  f_iluminar(R, lv, luces, base);
  const kEn = (x, y) => f_k(luces, base, x, y), dk = (x, y) => (c) => f_dk(c, kEn(x, y), modo);
  { const u = (t * 0.03 + 0.6) % 1, x = 360 - u * 420, y = 104 + Math.sin(t * 0.4) * 2; if (x > -30 && x < 350) f_granadero(R, x, y, -1, t, dk(x, y)); }
  for (let k = 0; k < 3; k++) { const x = [112, 236, 300][k] + Math.round(Math.sin(t * 0.7 + k * 2) * 5), y = [172, 176, 166][k] - (((t * 0.8 + k * 0.41) % 1) < 0.12 ? 2 : 0); f_gamba(R, x, y, k % 2 ? 1 : -1, dk(x, y)); }
  f_gorgonia(R, 158, 106, t, 16, dk(158, 96), F_.gorg); f_gorgonia(R, 292, 128, t + 1, 12, dk(292, 120), F_.gorgR);
  for (const [x, y] of G.anemonas) f_anemona(R, x, y, t, dk(x, y));
  f_nieve(R, t, 80, 0, 180, kEn, modo);
  f_destellos(R, t, G.brillos, modo, kEn);
  if (rob) c_robot(R, rob[0], rob[1], t, { tipo, dir: 1, escala: tipo === 'rov' ? 0.8 : 0.45 });
  if (o.flores > 0) f_flores(R, t, o.flores, G.flores, modo, kEn);
  return { encuadre: 'pecio', camara: 'cerca', suelo: 150, libre: [20, 90], delfin: G.delfin, boca: G.boca, cascabel: G.cascabel, monedas: G.monedas, taza: G.taza, terron: G.terron, robot: rob ?? [40, 36], flores: G.flores };
}

// el búfer fijo de la cámara cerca: el agua, el costado roto del casco que se alza detrás a la derecha (en la bruma),
// el sedimento de cerca con ondas grandes, EL CAÑÓN a escala 2 con su delfín, el cofre podrido que derrama monedas,
// la taza china de pie, el terrón de plata negra, un plato, maderos y botijas
function f_pecioCercaFijo(R) {
  const HOR = 114, B = R.buf;
  f_aguaHonda(R, 0, 180, HOR, 1.2);
  for (let x = 0; x < 320; x++) { const y0 = Math.round(HOR - 2 - 5 * f_ruido(x / 22, 0, 91)); for (let y = y0; y < HOR + 4; y++) R.pset(x, y, f_mez(B[y * 320 + x], F_.SED[1], 0.3 + (y - y0) * 0.05)); }
  // el costado del casco, roto a la izquierda (las cuadernas al aire), un poco velado por el agua
  const { mask } = f_casco(R, 110, 430, 130, 78, 60, 134, 2, 7, false, { galeria: false, espolon: false, palos: false });
  for (let i = 0; i < 57600; i++) if (mask[i]) B[i] = f_mez(B[i], F_.AGUA[1], 0.12);
  f_sedimento(R, HOR, mask, (x) => 127 - 2 * f_ruido(x / 9, 2, 92), 93, { amp: 1.3, agujeros: 24 });
  for (const [x0, y0, x1, y1, w] of [[14, 138, 58, 145, 2], [228, 174, 276, 178, 2], [300, 140, 318, 152, 3]]) f_madero(R, x0, y0, x1, y1, w);
  f_botija(R, 306, 128, -0.3, 1.6); f_cristal(R, 40, 120, 1.1); f_coralBlando(R, 318, 124);
  // el cofre podrido a la derecha, que derrama monedas hacia delante
  f_cofreRoto(R, 290, 150);
  const brillos = [...f_monedas(R, 274, 160, 26, 5), ...f_monedas(R, 246, 168, 14, 6)];
  for (let k = 0; k < 16; k++) { const x = 214 + Math.round(h(k, 1, 94) * 96), y = 160 + Math.round(h(k, 2, 94) * 17); f_moneda2(R, x, y); if (k % 3 === 0) brillos.push([x, y - 1]); }
  // EL CAÑÓN, con la boca a la izquierda (junto a Atom) y el delfín a la derecha
  const c = c_canon(R, 152, 134, 0, { estado: 'pecio', dir: -1, ang: -0.03, escala: 2, enterrado: 0.28 });
  f_terron(R, 128, 164, 12, 95); f_plato(R, 224, 158, 1.6, true);
  f_taza(R, 196, 166, 2.4, 'pecio');
  return { amb: f_ambiente(HOR, false, 160, mask), ambT: f_ambiente(HOR, true, 200, mask), brillos, anemonas: [[176, 140], [310, 150]],
    delfin: c.delfin, boca: c.boca, cascabel: c.cascabel, monedas: [[274, 160], [246, 168], [232, 172]], taza: [196, 166], terron: [128, 164],
    flores: [[110, 150], [124, 154], [136, 151], [104, 156], [146, 157], [118, 160], [132, 162]] };
}

// un cofre de madera podrida, reventado (x, y = el pie del frente): las tablas negras con sus flejes de hierro, la
// tapa caída hacia atrás, el oro dentro
function f_cofreRoto(R, x, y) {
  R.poligono([[x - 14, y], [x + 14, y], [x + 16, y - 14], [x - 12, y - 16]], (X, Y) => f_tono(F_.MAD, 2.2 - (Y - y + 16) * 0.05 + ((X - x) % 5 === 0 ? -1 : 0) + (h(X, Y, 96) - 0.5), X, Y));
  R.poligono([[x - 10, y - 15], [x + 13, y - 13], [x + 11, y - 9], [x - 9, y - 10]], (X, Y) => f_tono(F_.ORO, 2.3 + (h(X, Y, 97) - 0.4) * 1.6, X, Y));   // el oro dentro
  R.poligono([[x - 12, y - 16], [x + 16, y - 14], [x + 20, y - 26], [x - 6, y - 30]], (X, Y) => f_tono(F_.MAD, 1.6 + ((Y + X) % 4 === 0 ? -0.8 : 0) + (h(X, Y, 98) - 0.5), X, Y));   // la tapa caída
  for (const xx of [x - 8, x + 9]) R.linea(xx, y, xx + 1, y - 15, F_.OXI[1]);
  R.linea(x - 14, y, x + 14, y, F_.MAD[0]); R.linea(x - 12, y - 16, x + 16, y - 14, F_.SED[4]); R.linea(x - 6, y - 30, x + 20, y - 26, F_.SED[4]);
  R.rect(x - 15, y + 1, x + 15, y + 2, F_.SED[1]);
}

// una moneda grande (la cámara cerca): un óvalo de 5 × 3 con el canto, la luz y una marca del cuño
function f_moneda2(R, x, y) {
  R.rect(x - 2, y - 1, x + 2, y + 1, F_.ORO[2]); R.rect(x - 1, y - 2, x + 1, y - 2, F_.ORO[3]); R.rect(x - 1, y + 2, x + 1, y + 2, F_.ORO[0]);
  R.pset(x - 1, y - 1, F_.ORO[4]); R.pset(x + 1, y, F_.ORO[1]); R.pset(x, y, F_.ORO[3]); R.rect(x - 2, y + 3, x + 2, y + 3, F_.SED[1]);
}

// los cielos (de arriba al horizonte) y sus nubes (sombra, cuerpo, luz); la columna de agua de la superficie al abismo
const F_CIELO = {
  mañana: { c: ['#3a7cc4', '#4a8ed0', '#5ea0da', '#78b4e2', '#96c8ea', '#b8dcf0', '#d8ecf4'].map(hex), n: ['#9eb4cc', '#e2eaf4', '#ffffff'].map(hex), sol: hex('#fff6d8') },
  alba: { c: ['#1c2858', '#2e3a74', '#4c4c8c', '#7a5c94', '#b07490', '#e0907e', '#f4b886', '#fadca4'].map(hex), n: ['#5e5084', '#c88290', '#ffd2a4'].map(hex), sol: hex('#fff0c0') },
};

const F_COLUMNA = ['#5ac6d2', '#40b2c6', '#2c9eba', '#2486ae', '#1e709e', '#195c8a', '#154a74', '#113a5e', '#0d2c4a', '#0a213a', '#08192e', '#061221'].map(hex);

// el cielo tramado de y0 a y1 (el horizonte) con el sol y su halo, las nubes en tres capas a tres velocidades (las lejanas
// pequeñas, lentas y desvaídas) y gaviotas; nada en la esquina de Atom ni bajo la barra del año
function f_cielo(R, t, y0, y1, P, o = {}) {
  const B = R.buf, n = P.c.length - 1, H = y1 - y0;
  for (let y = Math.max(0, y0); y < Math.min(180, y1); y++) { const f = Math.max(0, Math.min(n - 0.001, (y - y0) / H * n)), i = f | 0, p = f - i, r = y * 320;
    for (let x = 0; x < 320; x++) B[r + x] = f_bay(x, y) < p ? P.c[i + 1] : P.c[i]; }
  if (o.sol) { const [sx, sy, sr] = o.sol; for (let y = Math.max(0, sy - sr - 14); y < Math.min(y1, 180, sy + sr + 14); y++) for (let x = sx - sr - 14; x <= sx + sr + 14; x++) { const d = Math.hypot(x - sx, y - sy); if (d > sr && d < sr + 14 && f_bay(x, y) < (1 - (d - sr) / 14) ** 2 * 0.8) R.pset(x, y, f_mez(B[y * 320 + x], P.sol, 0.5)); }
    R.disco(sx, sy, sr + 1, f_mez(P.sol, P.c[n], 0.4)); R.disco(sx, sy, sr, P.sol); }
  const vel = o.prisa ?? 0;
  for (let k = 0; k < (o.nubes ?? 7); k++) { const capa = k % 3, w = [14, 22, 34][capa] + h(k, 3, 84) * [8, 10, 16][capa], v = [0.8, 1.8, 3.2][capa], span = 360 + w * 2;
    const cx = (((h(k, 4, 84) * span + t * v + vel * (60 + capa * 40)) % span) + span) % span - w - 20; let cy = Math.round(y0 + H * [0.66, 0.44, 0.2][capa] + (h(k, 5, 84) - 0.5) * H * 0.18);
    if (cx + w * 0.5 > 262) cy = Math.max(cy, 50 + Math.round(w * 0.56)); if (cx - w * 0.5 < 195) cy = Math.max(cy, 22 + Math.round(w * 0.56));
    if (cy + w * 0.1 > y1 - 1) continue;
    const col = capa === 0 ? P.n.map((c) => f_mez(c, P.c[n - 1], 0.5)) : capa === 1 ? P.n.map((c) => f_mez(c, P.c[n - 2], 0.2)) : P.n;
    f_nube(R, Math.round(cx), cy, Math.round(w), k + 3, col, y1); }
  for (let k = 0; k < (o.gaviotas ?? 3); k++) { const W = 300, v = (5 + h(k, 1, 85) * 6) * (k % 2 ? 1 : -1), x = 10 + ((((h(k, 2, 85) * W + t * v) % W) + W) % W), y = y0 + H * (0.45 + 0.35 * h(k, 3, 85)) + Math.sin(t * 0.9 + k * 1.7) * 3;
    if ((x > 266 && y < 50) || (x < 180 && y < 24) || y > y1 - 4) continue; f_gaviota(R, x, y, t, k, k % 3 === 2); }
}

// un cúmulo de tres tonos (sombra abajo, cuerpo, luz arriba) con la base plana; no baja del horizonte yMax
function f_nube(R, cx, cy, w, sem, c, yMax = 180) {
  const n = 4 + Math.round(w / 12), bolas = [];
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n - 0.5, r = w * (0.14 + 0.16 * Math.cos(u * Math.PI) + 0.07 * h(i, sem, 86)); bolas.push([cx + u * w * 0.86, cy - r * 0.45, r]); }
  const clip = (y) => y <= yMax;
  for (const [x, y, r] of bolas) R.disco(Math.round(x), Math.round(y + 1), Math.round(r), (X, Y) => (clip(Y) ? c[0] : R.pget(X, Y)));
  for (const [x, y, r] of bolas) R.disco(Math.round(x), Math.round(y), Math.round(r), (X, Y) => (clip(Y) ? c[1] : R.pget(X, Y)));
  for (const [x, y, r] of bolas) R.disco(Math.round(x - 1), Math.round(y - 2), Math.round(r * 0.66), (X, Y) => (clip(Y) ? c[2] : R.pget(X, Y)));
  const y0 = Math.round(cy + w * 0.08); if (y0 + 1 <= yMax) R.rect(Math.round(cx - w * 0.47), y0, Math.round(cx + w * 0.47), y0 + 1, c[0]);
}

// una gaviota en vuelo (alas que baten) en (x, y); lejos: tres puntos
function f_gaviota(R, x, y, t, k, lejos) {
  x = Math.round(x); y = Math.round(y); const a = Math.sin(t * (lejos ? 7 : 9) + k * 2.1), d = a > 0.3 ? -2 : a < -0.3 ? 1 : 0, G = F_.gav;
  if (lejos) { R.pset(x, y, G[1]); R.pset(x - 1, y + Math.sign(d), G[2]); R.pset(x + 1, y + Math.sign(d), G[2]); return; }
  R.linea(x - 1, y, x - 4, y + d, G[1]); R.linea(x + 1, y, x + 4, y + d, G[1]); R.pset(x - 4, y + d, G[2]); R.pset(x + 4, y + d, G[2]);
  R.rect(x - 1, y, x + 1, y, G[0]); R.pset(x, y + 1, G[0]); R.pset(x + 2, y, F_.florC);
}

// la superficie vista de canto en la línea y (el agua sube y baja en olitas, con espuma y brillos) y, por debajo, el
// envés de la superficie que espejea; calma 0–1 baja las olas
function f_superficie(R, t, y, calma = 0, col = F_.supL) {
  const B = R.buf;
  for (let x = 0; x < 320; x++) { const w = Math.sin(x * 0.21 + t * 1.8) + 0.7 * Math.sin(x * 0.07 - t * 0.9 + 1.3), cresta = w * (1 - calma) > 1.2 ? 1 : 0, yy = y - cresta;
    if (yy >= 0 && yy < 180) { R.pset(x, yy, w > 1.45 && (x + Math.floor(t * 4)) % 3 ? F_.espuma : col); }
    for (let j = 1; j <= 3; j++) { const yj = y + j; if (yj < 0 || yj > 179) continue; const v = Math.sin(x * 0.33 + t * 2.2 + j * 1.7) + Math.sin(x * 0.11 - t * 1.4 + j); if (v > 1.1 - j * 0.15) B[yj * 320 + x] = f_mez(B[yj * 320 + x], F_.espuma, 0.45 - j * 0.1); } }
}

// los rayos de sol que bajan inclinados desde la superficie (y0) y se apagan hacia y1, moviéndose despacio
function f_rayos(R, t, y0, y1, n, fuerza = 0.22, x0 = 0) {
  const B = R.buf;
  for (let k = 0; k < n; k++) { const xa = x0 + (k + 0.5) * 320 / n + Math.sin(t * 0.21 + k * 1.9) * 14, w = 4 + (k % 3) * 2 + Math.sin(t * 0.5 + k) * 1.5;
    for (let y = Math.max(0, y0); y < Math.min(180, y1); y++) { const u = (y - y0) / (y1 - y0), cx = xa + (y - y0) * 0.28, a = fuerza * (1 - u) * (0.6 + 0.4 * Math.sin(t * 0.7 + k * 2.3));
      for (let x = Math.max(0, Math.floor(cx - w)); x <= Math.min(319, Math.ceil(cx + w)); x++) { const d = 1 - Math.abs(x - cx) / w; if (d > 0 && a * d > f_bay(x, y) * 0.12) B[y * 320 + x] = f_mez(B[y * 320 + x], F_.espuma, Math.min(0.5, a * d)); } } }
}

// un atún (lomo azul oscuro, flanco plateado, las pínulas amarillas y la cola en media luna que bate)
function f_atun(R, x, y, dir, t, k) {
  x = Math.round(x); y = Math.round(y); const F = (i) => x + dir * i, b = Math.sin(t * 10 + k) > 0 ? 1 : 0;
  for (let i = -5; i <= 5; i++) { const w = Math.abs(i) > 3 ? 1 : 2; for (let j = -w; j <= w; j++) R.pset(F(i), y + j, j < 0 ? F_.atunS : j > 0 ? F_.atunL : F_.atun); }
  R.pset(F(-6), y, F_.atunS); R.pset(F(-7), y - 1 - b, F_.atunS); R.pset(F(-7), y + 1 - b, F_.atunS); R.pset(F(-8), y - 2 - b, F_.atunS); R.pset(F(-8), y + 2 - b, F_.atunS);
  R.pset(F(-3), y - 2, F_.florC); R.pset(F(-4), y + 2, F_.florC); R.pset(F(4), y - 1, F_.blanco); R.pset(F(0), y - 3, F_.atunS);
}

// un pez linterna de lo hondo: el cuerpo oscuro y sus puntos de luz azul verdosa que parpadean
function f_pezLuz(R, x, y, dir, t, k) {
  x = Math.round(x); y = Math.round(y); const F = (i) => x + dir * i;
  for (let i = -3; i <= 3; i++) { R.pset(F(i), y, F_.pezN); if (Math.abs(i) < 3) R.pset(F(i), y - 1, F_.pezN); }
  R.pset(F(-4), y - 1, F_.pezN); R.pset(F(-4), y + 1, F_.pezN); R.pset(F(3), y - 1, F_.ojo);
  for (let i = -2; i <= 2; i += 2) if (Math.sin(t * 3 + k + i) > -0.5) R.pset(F(i), y + 1, F_.linterna);
}

// un velero, un vapor o un barco de hoy que pasan por la superficie (o.siglos): x, y = el centro de la flotación
function f_barcoPasa(R, x, y, tipo, t, dir = 1) {
  x = Math.round(x); const F = (i) => x + dir * i;
  if (tipo === 'velero') {
    R.poligono([[F(-14), y - 4], [F(14), y - 3], [F(10), y + 1], [F(-11), y + 1]].map(([a, b]) => [a, b]), (X, Y) => f_tono(F_.MAD, 3 - (Y - y + 4) * 0.4, X, Y)); R.linea(F(-14), y - 4, F(14), y - 3, F_.cintaO);
    for (const [i, a] of [[-7, 18], [1, 22], [8, 16]]) { R.linea(F(i), y - 4, F(i), y - 4 - a, F_.MAD[1]); for (let v = 0; v < 3; v++) { const yv = y - 6 - a + 4 + v * Math.round(a / 3.3), w = 5 - v; R.rect(F(i) - w + (dir < 0 ? 0 : 0), yv, F(i) + w, yv + Math.round(a / 4), v === 0 ? F_.lonaB : F_.lonaB); R.linea(F(i) + w * dir, yv, F(i) + w * dir, yv + Math.round(a / 4), F_.lonaS); } }
    R.linea(F(14), y - 3, F(22), y - 9, F_.MAD[1]); R.rect(F(1), y - 28, F(1) + dir * 3, y - 27, F_.bandR);
  } else if (tipo === 'vapor') {
    R.poligono([[F(-17), y - 5], [F(17), y - 5], [F(13), y + 1], [F(-15), y + 1]], F_.casN); R.linea(F(-16), y, F(14), y, F_.cascoR); R.rect(Math.min(F(-8), F(6)), y - 9, Math.max(F(-8), F(6)), y - 6, F_.blanco); R.linea(F(-8), y - 9, F(6), y - 9, F_.supL);
    for (let i = -6; i <= 4; i += 3) R.pset(F(i), y - 7, F_.casN);
    R.rect(Math.min(F(-2), F(1)), y - 17, Math.max(F(-2), F(1)), y - 10, F_.chimenea); R.rect(Math.min(F(-2), F(1)), y - 17, Math.max(F(-2), F(1)), y - 16, F_.casN);
    R.linea(F(-12), y - 5, F(-12), y - 20, F_.casN); R.linea(F(11), y - 5, F(11), y - 18, F_.casN);
    for (let k = 0; k < 6; k++) { const u = ((t * 1.5 + k / 6) % 1), px = F(-1) - dir * (4 + u * 26), py = y - 19 - u * 6 - Math.sin(u * 5 + k) * 1.5; R.disco(Math.round(px), Math.round(py), 1.5 + u * 3, u > 0.6 ? F_.humoS : F_.humo); }
  } else {
    R.poligono([[F(-26), y - 7], [F(24), y - 7], [F(28), y - 9], [F(25), y + 1], [F(-24), y + 1]], F_.modN); R.linea(F(-25), y - 1, F(25), y - 1, F_.cascoR); R.linea(F(-25), y, F(24), y, F_.cascoR);
    const cs = [F_.contR, F_.contA, F_.contV, F_.contB, F_.contR, F_.contA]; for (let k = 0; k < 6; k++) { const cx = F(-12 + k * 6); R.rect(Math.min(cx, cx + dir * 5), y - 11 - (k % 2) * 3, Math.max(cx, cx + dir * 5), y - 8, cs[k]); R.linea(Math.min(cx, cx + dir * 5), y - 11 - (k % 2) * 3, Math.max(cx, cx + dir * 5), y - 11 - (k % 2) * 3, F_.blanco); }
    R.rect(Math.min(F(-23), F(-16)), y - 17, Math.max(F(-23), F(-16)), y - 8, F_.blanco); R.rect(Math.min(F(-23), F(-16)), y - 15, Math.max(F(-23), F(-16)), y - 15, F_.vidrio); R.rect(Math.min(F(-21), F(-19)), y - 21, Math.max(F(-21), F(-19)), y - 18, F_.cascoR);
  }
  for (let i = -16; i <= 16; i += 2) R.pset(x + i, y + 2, f_mez(F_.espuma, F_.supL, 0.4));   // la estela y el reflejo
}

// una cuerda tensa de a a b (cuelga sag px en el medio; vibra) que cruza el agua: más oscura cuanto más honda y
// encendida por la luz del pecio (kEn); el nudo y el gancho del extremo
function f_cuerda(R, t, a, b, sag, agua, kEn, modo, vibra = 0) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(L * 1.2), nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L;
  for (let i = 0; i <= n; i++) { const p = i / n, s = Math.sin(Math.PI * p) * (sag + Math.sin(t * 13 + p * 9) * vibra), x = a[0] + (b[0] - a[0]) * p + nx * s, y = a[1] + (b[1] - a[1]) * p + ny * s;
    let c = (i >> 1) % 2 ? F_.cuerda : F_.cuerdaS;
    if (y > agua) { const hd = Math.min(1, (y - agua) / 110); c = f_mez(c, F_COLUMNA[Math.min(11, Math.round(hd * 11))], 0.25 + hd * 0.5); if (kEn) c = f_dk(c, Math.max(kEn(x, y), 0.6 - hd * 0.6), modo); }
    R.pset(Math.round(x), Math.round(y), c); }
  if (a[1] < agua && b[1] > agua) { const p = (agua - a[1]) / (b[1] - a[1]), x = Math.round(a[0] + (b[0] - a[0]) * p); R.pset(x - 2, agua, F_.espuma); R.pset(x + 2, agua, F_.espuma); if (Math.sin(t * 3 + x) > 0) { R.pset(x - 3, agua + 1, F_.espuma); R.pset(x + 3, agua + 1, F_.espuma); } }
  const g = (c) => (kEn ? f_dk(c, kEn(b[0], b[1]), modo) : c); R.pset(b[0], b[1], g(F_.hierroL)); R.pset(b[0] - 1, b[1] + 1, g(F_.hierro)); R.pset(b[0] + 1, b[1] + 1, g(F_.hierro)); R.pset(b[0], b[1] - 1, g(F_.cuerda));
}

// LA GENERAL DEL CORTE (la promesa y la miniatura): arriba el cielo de la mañana y la superficie con las cuatro barcas,
// sus banderitas y sus cuerdas tensas; la columna de agua que se oscurece por capas con su vida; abajo, más de la mitad
// del cuadro, el pecio a oscuras bajo los focos del robot
const F_CG = { agua: 36, zona: 90, barcas: [[60, -1, 'colombia'], [120, -1, 'espana'], [190, 1, 'empresa'], [250, 1, 'andino']], dest: [[100, 156], [146, 142], [178, 164], [222, 154]] };

function f_corteGeneral(R, t, o) {
  const sig = Math.max(0, Math.min(1, o.siglos ?? 0)), modo = sig > 0 ? 'tenue' : f_modo(o), F = f_capa(R, 'sj-corte-gen', () => f_corteGenFijo(R)), G = F.extra, A = F_CG.agua, Z = F_CG.zona;
  const lv = f_niveles(R, 'sj-corte-gen', F.b, modo), B = R.buf;
  B.set(F.b.subarray(0, Z * 320));
  // el cielo (con o.siglos, las nubes corren: el tiempo pasa deprisa) y la superficie
  f_cielo(R, t, 0, A, F_CIELO.mañana, { sol: [232, 20, 5], prisa: sig * 8, nubes: 7, gaviotas: sig > 0 ? 0 : 3 });
  for (let x = 0; x < 58; x++) { const y0 = Math.round(A - 2 - 2 * f_ruido(x / 9, 0, 87)); for (let y = y0; y < A; y++) R.pset(x, y, F_.costa); }
  for (const [px, ph] of [[12, 7], [22, 9], [40, 6]]) { R.linea(px, A - 3, px + 1, A - 3 - ph, F_.costa); for (const dx of [-3, -2, 2, 3]) R.pset(px + 1 + dx, A - 3 - ph + (Math.abs(dx) > 2 ? 1 : 0), F_.costa); }
  f_superficie(R, t, A, 0.2);
  f_rayos(R, t, A + 1, Z - 14, 6, 0.2);
  // la vida de cada profundidad: atunes arriba, un calamar en medio, peces linterna y una medusa abajo
  { const cx = ((t * 9) % 420) - 50; for (let k = 0; k < 5; k++) f_atun(R, cx - k * 12 - (k % 2) * 4, 48 + (k % 3) * 3 + Math.sin(t * 2 + k) * 1.2, 1, t, k); }
  { const x = 300 - ((t * 6 + 90) % 380), y = 68 + Math.sin(t * 0.8) * 2; f_calamar(R, x, y, t, -1, (c) => f_mez(c, F_COLUMNA[7], 0.35)); }
  for (let k = 0; k < 5; k++) { const x = (((h(k, 1, 88) * 340 + t * (4 + k)) % 340) + 340) % 340 - 10, y = 82 + Math.round(h(k, 2, 88) * 8 + Math.sin(t + k) * 2); if (!(x > 270 && y < 50)) f_pezLuz(R, x, y, k % 2 ? 1 : -1, t, k); }
  // abajo: el pecio con la luz del robot (o tenue y cubriéndose de sedimento con o.siglos)
  const tipo = sig > 0 || o.robot === null ? null : o.robot === 'rov' ? 'rov' : 'torpedo';
  const rob = tipo ? [Math.round(44 + Math.sin(t * 0.25) * 5), Math.round(102 + Math.sin(t * 0.8) * 1.5)] : null;
  const luces = f_lucesPecio(modo, t, rob ? [rob[0] + 14, rob[1] + 5] : [-10, 90], rob ? [0.9, 0.42] : [0.62, 0.36], o.luces);
  const base = modo === 'focos' ? G.amb : G.ambT;
  if (sig > 0) { const C = f_niveles(R, 'sj-corte-sed', G.cubierto, 'tenue'), thr = G.umbral;
    for (let y = Z; y < 180; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x, f = base[i] * 5 + f_bay(x, y), lvl = f >= 5 ? 5 : f | 0; B[i] = (sig > thr[i] ? C : lv)[lvl][i]; } }
  else f_iluminar(R, lv, luces, base, Z, 180);
  const kEn = (x, y) => (y < Z ? 1.2 : f_k(luces, base, x, y));
  f_medusa(R, 262 + Math.sin(t * 0.2) * 8, 104 + Math.sin(t * 0.37) * 4, t, (c) => f_dk(c, 0.15, modo));
  f_nieve(R, t, 60, 58, 180, kEn, modo);
  if (sig < 0.6) f_destellos(R, t, G.brillos, modo, kEn);
  // las barcas y sus cuerdas (o, con o.siglos, los barcos que pasan: veleros, vapores y por fin uno de hoy)
  const barcas = [];
  if (sig > 0) {
    for (const [s0, tipo2, y2, d2] of [[0.02, 'velero', 0, 1], [0.16, 'velero', 0, -1], [0.38, 'vapor', 0, 1], [0.55, 'vapor', 0, -1]]) { const q = (sig - s0) / 0.24; if (q > 0 && q < 1) f_barcoPasa(R, d2 > 0 ? -40 + q * 400 : 360 - q * 400, A + y2, tipo2, t, d2); }
    if (sig > 0.74) f_barcoPasa(R, -60 + Math.min(1, (sig - 0.74) / 0.24) * 250, A, 'moderno', t, 1);
  } else {
    const ti = Math.max(0, Math.min(1, o.tiran ?? 0));
    for (const [k, [bx, d, band]] of F_CG.barcas.entries()) {
      const x = bx + d * ti * 4 + Math.sin(t * 0.9 + k) * 1.2, ag = A + Math.round(Math.sin(t * 1.3 + k * 1.7) * 0.6);
      const r = c_bote(R, x, ag, t, { epoca: 'hoy', bandera: band, dir: d, cabecea: 0.3 + ti * 0.7, escala: 0.9 });
      const pp = r.popa ?? [x - d * 18, ag - 5], a = [Math.round(pp[0]), Math.round(pp[1])];
      f_cuerda(R, t, a, F_CG.dest[k], (1 - ti) * 7 * -d, A, kEn, modo, ti * 0.6);
      barcas.push([Math.round(x), ag]);
      if (ti > 0.2) for (let j = 0; j < 3; j++) { const u = (t * 2 + j / 3) % 1; R.pset(Math.round(x - d * (22 + u * 14)), A + (u > 0.5 ? 1 : 0), F_.espuma); }   // la estela del motor
    }
  }
  if (rob) c_robot(R, rob[0], rob[1], t, { tipo, dir: 1, escala: tipo === 'rov' ? 0.7 : 0.42 });
  if (o.cotas) f_cotas(R, A, Z, G.fondo);
  const botes = sig > 0 ? [] : F_CG.barcas.map(([x, d, band], k) => ({ x: barcas[k][0], agua: barcas[k][1], dir: d, bandera: band, escala: 0.9 }));
  return { encuadre: 'corte', camara: 'general', suelo: 158, libre: [20, 260], agua: A, fondo: G.fondo, barcas: barcas.length ? barcas : F_CG.barcas.map(([x]) => [x, A]), botes, cuerdas: sig > 0 ? [] : F_CG.dest, delfin: G.delfin, canon: G.canon, monedas: G.monedas, taza: G.taza, robot: rob ?? [44, 102], zona: Z };
}

// la escala de profundidad (o.cotas): una regla a la izquierda con 0, 200, 400 y 600
function f_cotas(R, A, Z, fondo) {
  const ys = [A, A + (fondo - A) / 3, A + (fondo - A) * 2 / 3, fondo];
  R.linea(5, A, 5, fondo, F_.supL, 2);
  for (const [k, y] of ys.entries()) { R.linea(3, Math.round(y), 8, Math.round(y), F_.blanco); if (k) R.numero(String(k * 200), 10, Math.round(y) + 3, { fina: true, color: F_.blanco }); }
}

// el búfer fijo del corte general: el cielo (se repinta), la columna de agua por capas y el pecio al foco (con la proa a
// la izquierda: otra cara que la de pecio general), y lo que necesita o.siglos: el pecio cubierto y el umbral de cada píxel
function f_corteGenFijo(R) {
  const A = F_CG.agua, Z = F_CG.zona, HOR = 108, B = R.buf;
  for (let y = A; y < Z; y++) for (let x = 0; x < 320; x++) { const c = f_tono(F_COLUMNA, Math.min(11, (y - A) / (Z - 6 - A) * 11) + (f_ruido(x / 30, y / 6, 89) - 0.5) * 0.9, x, y); R.pset(x, y, y > Z - 12 ? f_mez(c, F_.amb, (y - Z + 12) / 14) : c); }
  f_aguaHonda(R, Z, 180, HOR);
  for (let x = 0; x < 320; x++) { const y0 = Math.round(HOR - 3 - 5 * f_ruido(x / 24, 0, 57)); for (let y = y0; y < HOR + 4; y++) R.pset(x, y, f_mez(B[y * 320 + x], F_.SED[1], 0.35 + (y - y0) * 0.04)); }
  const { mask } = f_casco(R, 16, 304, 150, 44, 136, 166, 1, 5, true);
  const deriva = (x) => 148 - 3 * f_ruido(x / 11, 2, 58) - (x > 128 && x < 174 ? 6 * Math.sin((x - 128) / 46 * Math.PI) : 0);
  f_sedimento(R, HOR, mask, deriva, 59);
  for (const [x0, y0, x1, y1] of [[140, 146, 162, 138], [146, 150, 170, 144]]) f_madero(R, x0, y0, x1, y1, 2);
  f_botija(R, 150, 144, 0.9, 0.8);
  f_mayor(R, 186, 118, 122, 156, 2.2, 1);
  const c = c_canon(R, 104, 163, 0, { estado: 'pecio', dir: 1, ang: 0.03, escala: 1.25, enterrado: 0.22 });
  for (const [x, y, a, s] of [[24, 160, 0.5, 1], [290, 160, -0.4, 1], [204, 150, 0.2, 0.8]]) f_botija(R, x, y, a, s);
  f_ancla(R, 30, 116, 44, 152, 1);
  f_terron(R, 152, 174, 9, 60); f_terron(R, 268, 172, 7, 61);
  const brillos = [...f_monedas(R, 178, 170, 24, 1), ...f_monedas(R, 222, 158, 12, 2), ...f_monedas(R, 146, 146, 8, 3)];
  for (let k = 0; k < 14; k++) { const x = 140 + Math.round(h(k, 1, 63) * 110), y = 164 + Math.round(h(k, 2, 63) * 14); f_moneda(R, x, y, h(k, 3, 63) > 0.65); if (k % 3 === 0) brillos.push([x, y]); }
  f_plato(R, 266, 166, 1.1, true); f_plato(R, 72, 176, 0.9, false);
  f_taza(R, 240, 174, 2, 'pecio');
  for (const [x, y, L] of [[250, 112, 12], [92, 118, 10]]) f_cabo(R, x, y, L);
  for (const [x, y, s] of [[286, 110, 1], [60, 120, 0.8]]) f_cristal(R, x, y, s);
  for (const [x, y] of [[214, 122], [104, 124], [40, 140]]) f_coralBlando(R, x, y);
  // o.siglos: el pecio cubierto de sedimento fino y el umbral de cada píxel (abajo y en lo alto se cubre antes)
  const cubierto = R.nuevo(), umbral = new Float32Array(57600);
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x, n = f_ruido(x / 6, y / 4, 64), suelo = y >= deriva(x) || !mask[i];
    const fa = (y + 2 * Math.sin(x * 0.06 + y * 0.12)) / (2.4 + (y - HOR) / 18), fr = fa - Math.floor(fa);
    cubierto[i] = y < HOR ? B[i] : f_tono(F_.SED, 2.2 + (y - HOR) / 40 + (fr < 0.25 ? -0.6 : fr < 0.45 ? 0.5 : 0) + (n - 0.5) * 0.6, x, y);
    umbral[i] = y < HOR - 30 ? 2 : suelo && y >= deriva(x) ? 0.04 + n * 0.25 : 0.2 + Math.max(0, deriva(x) - y) / 46 + n * 0.3; }
  const amb = f_ambiente(HOR, false, 160, null, 10), ambT = f_ambiente(HOR, true, 150);
  return { amb, ambT, brillos, cubierto, umbral, fondo: HOR + 38, delfin: c.delfin, canon: [104, 163], monedas: [[178, 170], [222, 158], [146, 146]], taza: [240, 174] };
}

// LA SUPERFICIE DE CERCA: las cuatro barcas grandes a ras de agua con sus banderitas y sus cuerdas tensas que se hunden;
// arriba el cielo de la mañana con la costa de Barú y, muy lejos, las torres de Cartagena; abajo el azul que se oscurece
const F_CC = { agua: 96, barcas: [[50, -1, 'colombia'], [125, -1, 'espana'], [195, 1, 'empresa'], [262, 1, 'andino']] };

function f_corteCerca(R, t, o) {
  const A = F_CC.agua, F = f_capa(R, 'sj-corte-cer', () => f_corteCercaFijo(R)), B = R.buf;
  B.set(F.b);
  f_cielo(R, t, 0, A - 10, F_CIELO.mañana, { sol: [210, 34, 7], nubes: 8, gaviotas: 4 });
  B.set(F.b.subarray((A - 12) * 320, (A + 1) * 320), (A - 12) * 320);   // la costa y el horizonte, por delante del cielo
  f_superficie(R, t, A, 0);
  f_rayos(R, t, A + 2, 180, 7, 0.26);
  // un banco de pececillos plateados y una medusa clara a media agua
  { const cx = 160 + 120 * Math.sin(t * 0.12), cy = 140 + 8 * Math.sin(t * 0.2), d = Math.cos(t * 0.12) >= 0 ? 1 : -1;
    for (let k = 0; k < 14; k++) { const x = Math.round(cx + (h(k, 1, 90) - 0.5) * 50 + Math.sin(t * 1.7 + k) * 2), y = Math.round(cy + (h(k, 2, 90) - 0.5) * 16 + Math.sin(t * 2.1 + k) * 1.5); R.pset(x, y, F_.pezP); R.pset(x - d, y, F_.pezP); R.pset(x - 2 * d, y, F_.atunS); if (Math.sin(t * 3 + k) > 0.9) R.pset(x, y, F_.blanco); } }
  { const x = 70 + Math.sin(t * 0.2) * 10, y = 160 + Math.sin(t * 0.33) * 4, ph = (t * 0.8) % 1, c = ph < 0.3 ? Math.sin(ph / 0.3 * Math.PI) : 0;
    for (let k = 0; k < 6; k++) for (let i = 1; i < 8; i++) R.pset(Math.round(x - 4 + k * 1.6 + Math.sin(t + i * 0.6 + k) * 0.7), Math.round(y + i), f_mez(F_.medusaC, F_COLUMNA[4], 0.4));
    for (let j = 0; j <= 4; j++) { const w = Math.round((6 - c) * Math.sqrt(1 - (1 - j / 4) ** 2)); for (let i = -w; i <= w; i++) R.pset(Math.round(x + i), Math.round(y - 4 + j), j === 0 || Math.abs(i) === w ? F_.medusaC : f_mez(F_.medusaC, F_COLUMNA[3], 0.5)); } }
  // las burbujas que suben junto a las cuerdas
  for (let k = 0; k < 10; k++) { const u = (t * 0.35 + h(k, 1, 91)) % 1, x = Math.round(40 + h(k, 2, 91) * 240 + Math.sin(t * 2 + k) * 1.5), y = Math.round(178 - u * 80); R.pset(x, y, F_.burbuja); if (k % 3 === 0) R.pset(x + 1, y - 1, F_.blanco); }
  const ti = Math.max(0, Math.min(1, o.tiran ?? 0)), barcas = [];
  for (const [k, [bx, d, band]] of F_CC.barcas.entries()) {
    const x = bx + d * ti * 5 + Math.sin(t * 0.8 + k) * 1.5, ag = A + Math.round(Math.sin(t * 1.2 + k * 1.7));
    // la sombra del casco bajo el agua y la cuerda que baja desde la popa hacia el pecio
    for (let j = 1; j < 9; j++) for (let i = -24 + j * 2; i <= 24 - j * 2; i++) { const xx = Math.round(x + i), yy = A + j; if (xx >= 0 && xx < 320) B[yy * 320 + xx] = f_mez(B[yy * 320 + xx], F_COLUMNA[8], 0.32 - j * 0.03); }
    const r = c_bote(R, x, ag, t, { epoca: 'hoy', bandera: band, dir: d, cabecea: 0.3 + ti * 0.7, escala: 1.4 });
    const pp = r.popa ?? [x - d * 28, ag - 8];
    f_cuerda(R, t, [Math.round(pp[0]), Math.round(pp[1])], [Math.round(160 + (bx - 160) * 0.35), 196], (1 - ti) * 5 * -d, A, null, 'focos', ti * 0.6);
    barcas.push([Math.round(x), ag]);
    if (ti > 0.2) for (let j = 0; j < 4; j++) { const u = (t * 2 + j / 4) % 1; R.pset(Math.round(x - d * (32 + u * 18)), A - (u < 0.3 ? 1 : 0), F_.espuma); R.pset(Math.round(x - d * (32 + u * 18)), A + 2 + Math.round(u * 3), F_.burbuja); }
  }
  return { encuadre: 'corte', camara: 'cerca', suelo: A, agua: A, libre: [20, 300], barcas, botes: F_CC.barcas.map(([x, d, band], k) => ({ x: barcas[k][0], agua: barcas[k][1], dir: d, bandera: band, escala: 1.4 })) };
}

// el búfer fijo de la superficie de cerca: el agua de abajo por capas y el horizonte con la costa de Barú (manglar y
// palmeras) y las torres diminutas de Cartagena en la bruma
function f_corteCercaFijo(R) {
  const A = F_CC.agua;
  for (let y = A; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, f_tono(F_COLUMNA, 0.6 + (y - A) / (180 - A) * 6.4 + (f_ruido(x / 26, y / 8, 92) - 0.5) * 1.0, x, y));
  // el cielo bajo (para que el horizonte tenga su fondo; f_cielo pinta encima de lo demás)
  const P = F_CIELO.mañana.c; for (let y = A - 12; y < A; y++) for (let x = 0; x < 320; x++) R.pset(x, y, f_bay(x, y) < 0.5 ? P[6] : P[5]);
  // las torres de Cartagena en la bruma y la costa de Barú con su manglar y sus palmeras
  for (const [x, w, hh] of [[206, 3, 8], [211, 4, 11], [217, 3, 7], [222, 5, 13], [229, 3, 9], [234, 4, 6], [240, 3, 10], [246, 4, 7]]) { R.rect(x, A - 1 - hh, x + w, A - 1, F_.torre); R.linea(x, A - 1 - hh, x + w, A - 1 - hh, F_.torreL); for (let y = A - hh + 1; y < A - 1; y += 2) R.pset(x + 1, y, F_.torreL); }
  for (let x = 0; x < 120; x++) { const y0 = Math.round(A - 3 - 3 * f_ruido(x / 10, 0, 93) - (x < 70 ? 2 : 0) * Math.max(0, 1 - x / 70)); for (let y = y0; y < A; y++) R.pset(x, y, y === y0 ? F_.costaL : f_bay(x, y) < 0.3 ? F_.costaL : F_.costa); }
  for (const [px, ph, d] of [[10, 12, 1], [24, 15, -1], [38, 11, 1], [58, 13, 1], [86, 9, -1]]) { for (let j = 0; j < ph; j++) R.pset(px + Math.round(Math.sin(j / ph * 1.4) * 2 * d), A - 4 - j, F_.costa);
    const tx = px + Math.round(Math.sin(1.4) * 2 * d), ty = A - 4 - ph; for (const [dx, dy] of [[-4, 2], [-3, 1], [-2, 0], [-1, 0], [1, 0], [2, 0], [3, 1], [4, 2], [-2, -1], [2, -1], [0, -1]]) R.pset(tx + dx, ty + dy, F_.costa); }
  for (let x = 0; x < 320; x++) R.pset(x, A - 1, f_bay(x, A) < 0.5 ? F_.costaL : P[6]);
  return {};
}

// EL PLANO QUE BAJA (o.bajada 0–1): de la superficie en calma al amanecer al pecio a 600 m; cuatro páginas fijas de
// 180 filas (el cielo y el agua por capas, la vida fija y el fondo con su foco) que se copian según la bajada, y encima
// lo que se mueve en cada profundidad
const F_BJ = { agua: 80, suelo: 698, fondo: 650, canon: [128, 686], H: 720 };

function f_bajada(R, t, o) {
  const b = Math.max(0, Math.min(1, o.bajada ?? 0)), off = Math.round(b * (F_BJ.H - 180)), B = R.buf;
  const pag = [0, 1, 2, 3].map((k) => f_capa(R, 'sj-bajada-' + k, () => f_bajadaPagina(R, k * 180)).b);
  for (let y = 0; y < 180; y++) { const Y = y + off, k = Math.min(3, Math.floor(Y / 180)), r = (Y - k * 180) * 320; B.set(pag[k].subarray(r, r + 320), y * 320); }
  const V = (Y) => Y - off, ve = (Y) => Y - off > -20 && Y - off < 200;
  if (ve(F_BJ.agua)) { f_cielo(R, t, V(0), V(F_BJ.agua - 6), F_CIELO.alba, { nubes: 6, gaviotas: 2, sol: [214, V(F_BJ.agua - 2), 9] });
    for (let Y = F_BJ.agua - 6; Y <= F_BJ.agua; Y++) { const y = V(Y); if (y >= 0 && y < 180) B.set(pag[0].subarray(Y * 320, Y * 320 + 320), y * 320); }
    f_superficie(R, t, V(F_BJ.agua), 0.7, F_.supA); f_rayos(R, t, V(F_BJ.agua) + 2, V(F_BJ.agua + 150), 6, 0.24); }
  // la vida a cada profundidad, en coordenadas del plano entero: el sargazo que flota con sus pececillos, las aguavivas
  for (const [x0, k] of [[46, 0], [238, 1]]) if (ve(F_BJ.agua)) f_sargazo(R, x0 + Math.sin(t * 0.4 + k) * 3, V(F_BJ.agua), t, k);
  for (const [x0, Y0, k] of [[272, 128, 0], [60, 176, 1], [170, 236, 2]]) { const Y = Y0 + Math.sin(t * 0.3 + k) * 4; if (ve(Y)) f_aguaViva(R, x0 + Math.sin(t * 0.2 + k) * 6, V(Y), t + k * 0.7); }
  { const cx = ((t * 10) % 420) - 50; for (let k = 0; k < 6; k++) { const Y = 140 + (k % 3) * 4 + Math.sin(t * 2 + k) * 1.2; if (ve(Y)) f_atun(R, cx - k * 12 - (k % 2) * 4, V(Y), 1, t, k); } }
  { const cx = 160 + 130 * Math.sin(t * 0.11), cy = 205 + 10 * Math.sin(t * 0.23), d = Math.cos(t * 0.11) >= 0 ? 1 : -1;   // el banco de sardinas que gira
    for (let k = 0; k < 26; k++) { const Y = cy + (h(k, 2, 105) - 0.5) * 26 + Math.sin(t * 2.1 + k * 1.3) * 1.5, x = Math.round(cx + (h(k, 1, 105) - 0.5) * 70 + Math.sin(t * 1.7 + k) * 2); if (!ve(Y)) continue; const y = Math.round(V(Y)); R.pset(x, y, F_.pezP); R.pset(x - d, y, F_.pezP); R.pset(x - 2 * d, y, F_.atunS); if (Math.sin(t * 3 + k) > 0.9) R.pset(x, y, F_.blanco); } }
  { const Y = 262 + Math.sin(t * 0.5) * 3, x = ((t * 5 + 40) % 400) - 40; if (ve(Y)) f_tortuga(R, x, V(Y), t); }
  { const Y = 318 + Math.sin(t * 0.8) * 2, x = 300 - ((t * 7 + 60) % 380); if (ve(Y)) f_calamar(R, x, V(Y), t, -1, (c) => f_mez(c, F_COLUMNA[8], 0.3)); }
  for (let k = 0; k < 12; k++) { const Y = 346 + k * 2.2 + Math.sin(t * 0.7 + k * 0.5) * 1.2, x = 60 + k * 1.6 + Math.sin(t * 0.5 + k * 0.4) * 4; if (ve(Y)) { const y = Math.round(V(Y)); R.pset(Math.round(x), y, Math.sin(t * 2 + k) > 0 ? F_.linterna : F_.medusaC); } }   // un sifonóforo: la cadena de cuentas de luz
  for (let k = 0; k < 7; k++) { const Y = 452 + (k % 3) * 5 + Math.sin(t + k) * 2, x = (((h(k, 3, 106) * 340 - t * 3) % 340) + 340) % 340 - 10; if (ve(Y)) f_hacha(R, x, V(Y), t, k); }
  { const Y = 380 + Math.sin(t * 0.37) * 4; if (ve(Y)) f_medusa(R, 230 + Math.sin(t * 0.2) * 8, V(Y), t, (c) => f_mez(c, F_.amb, 0.25)); }
  for (let k = 0; k < 9; k++) { const Y = 430 + Math.round(h(k, 2, 95) * 160), x = (((h(k, 1, 95) * 340 + t * (4 + k % 4)) % 340) + 340) % 340 - 10; if (ve(Y) && !(x > 270 && V(Y) < 50)) f_pezLuz(R, x, V(Y), k % 2 ? 1 : -1, t, k); }
  // la nieve marina (de los 250 para abajo, más cuanto más hondo) y los destellos del oro bajo el foco
  const kF = (x, Y) => f_k(F_BJ_LUZ, 0, x, Y);
  for (let k = 0; k < 90; k++) { const Y = 160 + ((h(k, 2, 96) * 560 + t * (1.4 + (k % 3))) % 560), x = Math.round(((h(k, 1, 96) * 330 + Math.sin(t * 0.3 + k) * 5) % 330) - 5); if (!ve(Y)) continue;
    const kk = Y > 560 ? kF(x, Y) : Y < 300 ? 0.9 : 0.4, y = Math.round(V(Y)); if (y < 0 || y > 179 || (x > 274 && y < 48)) continue; R.pset(x, y, f_dk(k % 3 === 2 ? F_.nieveL : F_.nieve, kk, 'focos')); }
  for (let k = 0; k < F_BJ_BRILLOS.length; k++) { const [x, Y] = F_BJ_BRILLOS[k]; if (!ve(Y)) continue; const ph = (t * (0.5 + h(k, 1, 97) * 0.3) + h(k, 2, 97)) % 1; if (ph > 0.22) continue; const y = V(Y), a = Math.sin(ph / 0.22 * Math.PI), L = Math.round(a * 2);
    R.pset(x, y, F_.blanco); for (let i = 1; i <= L; i++) { R.pset(x + i, y, F_.ORO[4]); R.pset(x - i, y, F_.ORO[4]); R.pset(x, y + i, F_.ORO[3]); R.pset(x, y - i, F_.ORO[3]); } }
  return { encuadre: 'corte', camara: 'bajada', bajada: b, suelo: V(F_BJ.suelo), agua: V(F_BJ.agua), fondo: V(F_BJ.fondo), canon: [F_BJ.canon[0], V(F_BJ.canon[1])], monedas: F_BJ_MONEDAS.map(([x, Y]) => [x, V(Y)]), libre: [20, 260] };
}

const F_BJ_LUZ = [{ x: -30, y: 560, a: 0.6, ap: 0.32, L: 270, I: 1.1 }];

const F_BJ_BRILLOS = [[176, 694], [182, 690], [190, 696], [200, 692], [168, 698], [214, 697]];

const F_BJ_MONEDAS = [[186, 696], [214, 700]];

// una página fija del plano que baja (de la fila Y0 del plano entero a Y0 + 179): el cielo del alba, la costa en
// silueta, el agua por capas del turquesa al negro, y abajo el fondo con el cañón y las monedas bajo el foco (la luz ya
// pintada: fuera del cono, casi negro)
function f_bajadaPagina(R, Y0) {
  const A = F_BJ.agua, Hf = F_BJ.fondo, B = R.buf;
  const P = F_CIELO.alba.c; for (let y = 0; y < 180; y++) { const Y = y + Y0; if (Y >= A) break; const f = Math.min(P.length - 1.001, Y / A * (P.length - 1)), i = f | 0; for (let x = 0; x < 320; x++) B[y * 320 + x] = f_bay(x, y) < f - i ? P[i + 1] : P[i]; }
  // el sol que asoma en el horizonte y la costa en silueta
  if (Y0 === 0) { R.disco(214, A - 2, 9, F_CIELO.alba.sol); for (let x = 0; x < 110; x++) { const y0 = Math.round(A - 2 - 3 * f_ruido(x / 10, 0, 98) - 2 * Math.max(0, 1 - x / 60)); for (let y = y0; y < A; y++) R.pset(x, y, F_.costaA); }
    for (const [px, ph] of [[14, 10], [30, 13], [52, 9], [80, 8]]) { for (let j = 0; j < ph; j++) R.pset(px + Math.round(Math.sin(j / ph * 1.4) * 2), A - 3 - j, F_.costaA); for (const [dx, dy] of [[-3, 1], [-2, 0], [-1, 0], [1, 0], [2, 0], [3, 1], [0, -1]]) R.pset(px + 2 + dx, A - 3 - ph + dy, F_.costaA); }
    for (let x = 160; x < 270; x++) if (f_bay(x, A) < 0.6) R.pset(x, A - 1, F_.supA); }
  // el agua: del turquesa del alba al negro de los 600 m
  for (let y = 0; y < 180; y++) { const Y = y + Y0; if (Y < A) continue; for (let x = 0; x < 320; x++) { const f = Math.min(11, Math.pow((Y - A) / (Hf - A), 0.75) * 11 + (f_ruido(x / 30, Y / 10, 99) - 0.5) * 0.8); B[y * 320 + x] = f_tono(F_COLUMNA, f, x, y); } }
  if (Y0 + 180 <= 540) return {};
  // el fondo: la bruma, el sedimento con ondas, unas rocas, el cañón con su delfín, las monedas y una taza rota
  const yF = Hf - Y0;
  for (let x = 0; x < 320; x++) { const y0 = Math.round(yF - 2 - 4 * f_ruido(x / 20, 0, 100)); for (let y = Math.max(0, y0); y < Math.min(180, yF + 4); y++) R.pset(x, y, f_mez(B[y * 320 + x], F_.SED[1], 0.35 + (y - y0) * 0.05)); }
  f_sedimento(R, yF, null, null, 101);
  for (const [x, y, r] of [[40, 660, 9], [292, 664, 12], [70, 668, 5]]) { const yy = y - Y0; R.poligono([[x - r, yy + 3], [x - r * 0.6, yy - r * 0.6], [x + r * 0.3, yy - r * 0.8], [x + r, yy - r * 0.2], [x + r * 1.1, yy + 3]], (X, Y) => f_tono(F_.ROCA, 3 - (Y - yy + r) / (r * 1.4) * 1.5 + (f_ruido(X / 3, Y / 3, 102) - 0.5), X, Y)); }
  c_canon(R, F_BJ.canon[0], F_BJ.canon[1] - Y0, 0, { estado: 'pecio', dir: 1, ang: -0.04, escala: 1.4, enterrado: 0.25 });
  f_monedas(R, 186, 696 - Y0, 22, 7); f_monedas(R, 214, 700 - Y0, 10, 8); for (let k = 0; k < 10; k++) f_moneda(R, 160 + Math.round(h(k, 1, 103) * 80), 700 - Y0 + Math.round(h(k, 2, 103) * 8), h(k, 3, 103) > 0.6);
  f_terron(R, 240, 694 - Y0, 7, 104); f_botija(R, 70, 690 - Y0, 0.3, 1.1); f_plato(R, 262, 698 - Y0, 1, true);
  for (const [x, y, L] of [[24, 676, 6], [100, 700, 4]]) f_madero(R, x, y - Y0, x + 30, y - Y0 + L, 2);
  // la luz del foco, pintada ya: dentro del cono, al foco; fuera, casi negro
  const lv = f_MODOS.focos;
  for (let y = 0; y < 180; y++) { const Y = y + Y0; if (Y < 540) continue; const fade = Math.min(1, (Y - 540) / 70); for (let x = 0; x < 320; x++) { const k = f_k(F_BJ_LUZ, Y > Hf - 16 ? 0.2 : 0, x, Y), f = k * 5 + f_bay(x, y), l = f >= 5 ? 5 : f | 0, [c, a] = lv[l]; B[y * 320 + x] = f_mez(B[y * 320 + x], F_[c], c === 'luz' ? a : a * fade); } }
  return {};
}

// una tortuga marina que nada despacio (el caparazón con sus placas, la cabeza y las aletas que reman)
function f_tortuga(R, x, y, t) {
  x = Math.round(x); y = Math.round(y); const a = Math.sin(t * 2.2);
  for (let j = -4; j <= 3; j++) { const w = Math.round(8 * Math.sqrt(1 - ((j + 0.5) / 4.5) ** 2)); for (let i = -w; i <= w; i++) R.pset(x + i, y + j, j < -2 ? F_.tortL : (i + j * 2) % 5 === 0 || j === 0 ? F_.tortS : F_.tort); }
  R.rect(x + 9, y - 2, x + 11, y, F_.tortP); R.pset(x + 11, y - 2, F_.pezN);
  R.linea(x + 4, y + 2, x + 9, y + 5 + Math.round(a * 3), F_.tortP); R.linea(x + 4, y + 3, x + 8, y + 6 + Math.round(a * 3), F_.tortS);
  R.linea(x - 6, y + 2, x - 9, y + 4 - Math.round(a * 2), F_.tortP);
}

// un pez hacha (plateado, alto y aplanado, con sus puntos de luz en el vientre) de lo hondo
function f_hacha(R, x, y, t, k) {
  x = Math.round(x); y = Math.round(y);
  for (let i = -2; i <= 2; i++) for (let j = -2 + Math.max(0, i); j <= 2; j++) R.pset(x + i, y + j, j < 0 ? F_.pezP : F_.atunL);
  R.pset(x - 3, y, F_.pezP); R.pset(x + 1, y - 1, F_.pezN); if (Math.sin(t * 2 + k) > -0.3) { R.pset(x - 1, y + 3, F_.linterna); R.pset(x + 1, y + 3, F_.linterna); }
}

// una mata de sargazo que flota en la superficie (y): las hojas pardas con sus vejigas amarillas, lo que cuelga bajo el
// agua y unos pececillos que se esconden debajo
function f_sargazo(R, x, y, t, k) {
  x = Math.round(x); y = Math.round(y);
  for (let i = -9; i <= 9; i++) { const hh = Math.round(2 + 2 * Math.sin(i * 0.9 + k)); for (let j = -1; j <= hh; j++) { const yy = y + j + Math.round(Math.sin(t * 1.5 + i * 0.4) * 0.6 * (j > 0 ? 1 : 0)); R.pset(x + i, yy, (i + j) % 3 === 0 ? F_.sargL : j < 0 ? F_.sargL : F_.sarg); } if (i % 3 === 0) R.pset(x + i, y - 1, F_.florC); }
  for (let k2 = 0; k2 < 4; k2++) { const fx = Math.round(x - 6 + k2 * 4 + Math.sin(t * 2 + k2) * 2), fy = y + 7 + (k2 % 2); R.pset(fx, fy, F_.pezP); R.pset(fx + 1, fy, F_.atunS); }
}

// una aguaviva: la campana translúcida con sus cuatro anillos, que late, y los flecos
function f_aguaViva(R, x, y, t) {
  x = Math.round(x); y = Math.round(y); const ph = (t * 0.8) % 1, c = ph < 0.3 ? Math.sin(ph / 0.3 * Math.PI) : 0, w = Math.round(7 - c * 1.5), B = R.buf;
  for (let j = 0; j <= 4; j++) { const ww = Math.round(w * Math.sqrt(1 - (1 - j / 4) ** 2)); for (let i = -ww; i <= ww; i++) { const X = x + i, Y = y - 4 + j; if (X < 0 || X > 319 || Y < 0 || Y > 179) continue; B[Y * 320 + X] = f_mez(B[Y * 320 + X], j === 0 || Math.abs(i) === ww ? F_.blanco : F_.medusaC, j === 0 || Math.abs(i) === ww ? 0.55 : 0.3); } }
  for (const i of [-3, -1, 1, 3]) R.pset(x + i, y - 2, F_.aguaV);
  for (let i = -w + 1; i < w; i += 2) R.pset(x + i + (Math.sin(t * 3 + i) > 0 ? 1 : 0), y + 1, F_.medusaC);
}

// EL CASCO PARTIDO de perfil, de xa a xb, hundido hasta yb, de alto H, partido de g0 a g1 (o sin partir si g0 es null):
// el arrufo que sube hacia la popa (con el alcázar) y hacia la proa (con el castillo), la tablazón con sus juntas y vetas
// que siguen el arrufo, las dos cintas, las dos baterías de portas (alguna con su cañón asomando o la tapa colgando), la
// galería de popa con sus ventanas, el espolón de proa roto, el codaste que se echa atrás y la roda que se echa adelante,
// los tocones del palo de mesana y del trinquete con sus zunchos y jarcia podrida, la regala comida con el polvo de
// sedimento en lo alto, las cuadernas y la bodega a oscuras donde faltan tablas (más junto al corte) y las astillas del
// corte; s = la escala del detalle; esp: la proa a la izquierda; op.galeria, op.espolon, op.palos false: sin ellos.
// Devuelve { mask, alto(x) }
function f_casco(R, xa, xb, yb, H, g0, g1, s, sem, esp, op = {}) {
  const mask = new Uint8Array(57600), Lc = xb - xa, U = (x) => (esp ? 1 - (x - xa) / Lc : (x - xa) / Lc), X = (u) => (esp ? xb - u * Lc : xa + u * Lc);
  const dir = esp ? -1 : 1, popa = esp ? xb : xa, proa = esp ? xa : xb;
  const cub = (u) => H * (0.7 + 0.55 * (u - 0.48) ** 2 + (u < 0.2 ? 0.2 * (1 - u / 0.2) : 0) + (u > 0.84 ? 0.1 * (u - 0.84) / 0.16 : 0));
  const arr = (u) => 0.6 * (cub(u) - H * 0.7);   // cuánto suben las tracas hacia los extremos
  const come = (x) => { const u = U(x); return H * (0.04 + 0.2 * Math.sin(Math.PI * Math.min(1, u * 1.08))) * f_ruido(x / (10 * s), 0, sem) + (f_ruido(x / (4 * s), 1, sem) > 0.74 ? H * 0.05 : 0); };
  const alto = (x) => { let hh = cub(U(x)) - come(x);
    if (g0 != null) { if (x > g0 - 26 * s && x <= g0) hh *= 0.26 + 0.74 * ((g0 - x) / (26 * s)) ** 0.8; if (x >= g1 && x < g1 + 22 * s) hh *= 0.3 + 0.7 * ((x - g1) / (22 * s)) ** 0.8; }
    return yb - hh; };
  const cinta = [yb - H * 0.5, yb - H * 0.22], portas = [yb - H * 0.66, yb - H * 0.38];
  for (let x = Math.max(0, Math.floor(Math.min(xa, xb) - 2)); x <= Math.min(319, Math.ceil(Math.max(xa, xb) + 2)); x++) {
    const yt = alto(x), u = U(x), ar = arr(u);
    for (let y = Math.max(0, Math.floor(yt)); y <= Math.min(179, yb + 3); y++) {
      // los extremos: el codaste que se echa atrás al subir y la roda que se curva hacia delante
      const q = Math.max(0, (yb - y) / cub(u)), xs = popa + dir * (4 - q * 4) * s, xp = proa - dir * 18 * Math.max(0, 1 - q) ** 1.6 * s;
      if (dir > 0 ? x < xs || x > xp : x > xs || x < xp) continue;
      const ys = y + ar, fila = Math.floor(ys / (3 * s));
      // las astillas del corte: cada traca acaba en un sitio
      if (g0 != null && x > g0 - 9 * s && x < g1 + 9 * s && ((x > g0 - h(fila, 1, sem) * 9 * s && x < (g0 + g1) / 2) || (x < g1 + h(fila, 2, sem) * 9 * s && x >= (g0 + g1) / 2))) continue;
      const d = y - yt, rel = Math.min(1, d / Math.max(1, yb - yt)), i = y * 320 + x, hv = h(x, y, sem + 11), n = f_ruido(x / (8 * s), ys / (5 * s), sem + 3);
      mask[i] = 1;
      const cerca = g0 != null && (Math.abs(x - g0) < 30 * s || Math.abs(x - g1) < 26 * s);
      const falta = y < yb - 5 * s && ((rel < 0.34 && n > 0.56) || (cerca && n > 0.42) || n > 0.84);
      let c;
      if (falta) {   // las cuadernas (costillas, con su luz a la izquierda) y la bodega a oscuras entre ellas
        const P7 = Math.round(6 * s), xr = ((x - xa) % P7 + P7) % P7;
        c = xr < 2 * s ? f_tono(F_.MAD, (xr < s ? 3.8 : 2.6) - rel * 0.7 + (hv - 0.5) * 0.6, x, y) : f_tono(F_.MAD, 0.15 + (hv > 0.93 ? 0.9 : 0) + (xr === 2 * s ? 0.6 : 0), x, y);
      } else {
        const fy = ys % (3 * s), junta = fy < 0.9, veta = f_ruido(x / (16 * s), ys * 1.3, sem + 4);
        let f = 3.3 - rel * 1.4 + (veta - 0.5) * 1.1 + (junta ? -1.5 : fy < 1.9 ? 0.25 : 0) + (hv > 0.975 ? 0.8 : 0);
        for (const yc of cinta) { const e = ys - yc; if (e > -1.6 * s && e < 0) f = 3.6 + (hv - 0.5); else if (e >= 0 && e < 1.4 * s) f = 1.1; else if (e >= 1.4 * s && e < 2.2 * s) f = 0.2; }
        c = f_tono(F_.MAD, f, x, y);
        if (f_ruido(x / (5 * s), y / (4 * s), sem + 5) > 0.76) c = f_mez(c, F_.SED[3], 0.4);   // manchas de sedimento
        if (hv > 0.988) c = F_.concL;                                                             // concreciones
      }
      if (d < 1.4 * s) c = f_tono(F_.SED, 3.7 + hv, x, y); else if (d < 2.6 * s && hv > 0.4) c = f_tono(F_.SED, 2.7, x, y);   // el polvo de lo alto
      R.pset(x, y, c);
    }
  }
  const dentro = (x, y) => x >= 0 && x < 320 && y >= 0 && y < 180 && mask[y * 320 + x];
  // las portas de las dos baterías: el hueco oscuro, el umbral claro, alguna tapa colgando y algún cañón que asoma
  for (const [k0, yp0] of portas.entries()) for (let x = xa + (10 + k0 * 7) * s; x < xb - 12 * s; x += 14 * s) {
    const Xp = Math.round(x), w = Math.round(4 * s), Y = Math.round(yp0 - arr(U(Xp))), k = Math.round(x * 3 + yp0);
    if (g0 != null && Xp > g0 - 12 * s && Xp < g1 + 10 * s) continue;
    if (Y - 2 < alto(Xp) + 2 * s || Y - 2 < alto(Xp + w) + 2 * s || !dentro(Xp, Y) || !dentro(Xp + w, Y + w) || !dentro(Xp, Y + w)) continue;
    R.rect(Xp, Y, Xp + w, Y + w, F_.MAD[0]); R.rect(Xp, Y + w + 1, Xp + w, Y + w + 1, F_.MAD[5]); R.rect(Xp - 1, Y - 1, Xp + w + 1, Y - 1, F_.MAD[1]);
    if (h(k, 1, sem) > 0.66) { const cx = Xp + w / 2 + 0.5, cy = Y + w / 2 + 0.5; R.disco(cx, cy, w / 2 - 0.1, F_.PAT[3]); R.disco(cx, cy, Math.max(0.8, w / 4), F_.patK); R.pset(Xp + 1, Y + 1, F_.PAT[5]); }
    else if (h(k, 2, sem) > 0.7) R.poligono([[Xp, Y + w + 1], [Xp + w + 1, Y + w + 1], [Xp + w + 2, Y + w + 1 + w * 0.8], [Xp + 1, Y + w + 1 + w * 0.9]], (px, py) => f_tono(F_.MAD, 2.8 - (py - Y - w) * 0.3, px, py));
  }
  // la galería de popa: una garita de madera tallada con tres ventanas y su remate
  if (op.galeria !== false) { const u0 = 0.025, u1 = 0.12, xg0 = Math.round(Math.min(X(u0), X(u1))), xg1 = Math.round(Math.max(X(u0), X(u1))), yg0 = Math.round(yb - cub(0.06) * 0.93), yg1 = Math.round(yb - cub(0.06) * 0.62);
    for (let y = yg0; y <= yg1 + 4 * s; y++) for (let x = xg0; x <= xg1; x++) { const tap = y > yg1 ? (y - yg1) * 2 : 0; if (x < xg0 + tap || x > xg1 - tap || alto(x) > y + 1) continue;
      R.pset(x, y, y === yg0 || y === yg1 ? F_.MAD[5] : x === xg0 || x === xg1 ? F_.MAD[1] : f_tono(F_.MAD, 3 - (y - yg0) / (yg1 - yg0 + 4) + (h(x, y, 79) - 0.5) * 0.5, x, y)); }
    const nv = 3, wv = Math.max(1, Math.round(1.6 * s)); for (let k = 0; k < nv; k++) { const vx = Math.round(xg0 + 2 * s + k * (xg1 - xg0 - 4 * s) / (nv - 1) - wv / 2), vy = Math.round(yg0 + 2.5 * s);
      if (alto(vx) > vy) continue; R.rect(vx, vy, vx + wv, vy + Math.round(3 * s), F_.MAD[0]); R.pset(vx, vy, F_.MAD[2]); R.rect(vx, vy + Math.round(3 * s) + 1, vx + wv, vy + Math.round(3 * s) + 1, F_.MAD[5]); } }
  // el espolón de proa, roto: una punta que sale hacia delante a la altura de la cubierta, con su enjaretado
  if (op.espolon !== false) { const yE = Math.round(yb - cub(0.97) * 0.78), L = 13 * s; R.poligono([[proa, yE - 2 * s], [proa + dir * L, yE + 1 * s], [proa + dir * (L - 3 * s), yE + 3 * s], [proa, yE + 4 * s]], (x, y) => f_tono(F_.MAD, 3 - (y - yE) * 0.25 + ((x + y) % 3 === 0 ? -1 : 0), x, y));
    R.linea(proa, yE - 2 * s, proa + dir * L, yE + s, F_.SED[4]); }
  // los tocones de la mesana (popa) y del trinquete (proa): rotos arriba, con sus zunchos y dos obenques podridos
  if (op.palos !== false) for (const [u, alt, w] of [[0.17, 15, 2.6], [0.8, 22, 3.2]]) { const xm = Math.round(X(u)), base = Math.round(alto(xm)) + 3, top = base - Math.round(alt * s), ww = Math.round(w * s);
    for (let x = xm - ww; x <= xm + ww; x++) { const tp = top + Math.round(h(x, 1, 80) * 3 * s); for (let y = tp; y < base; y++) { const q = (x - xm) / ww; R.pset(x, y, (y - top) % Math.round(7 * s) < 1 ? F_.hierroL : f_tono(F_.MAD, 3.4 - q * 1.6 - (Math.abs(q) > 0.8 ? 0.8 : 0) + (h(x, y, 81) - 0.5) * 0.6, x, y)); } R.pset(x, tp, F_.SED[4]); }
    for (const lado of [-1, 1]) { const xo = xm + lado * 12 * s, yo = alto(Math.round(xo)) + 1, yt = top + 4 * s; for (let k = 0; k <= 10; k++) { if (k > 5 && lado < 0) break; const px = Math.round(xm + lado * ww + (xo - xm - lado * ww) * k / 10), py = Math.round(yt + (yo - yt) * k / 10 + Math.sin(k / 10 * Math.PI) * 2); R.pset(px, py, F_.CER[1]); } } }
  return { mask, alto };
}

// EL PALO MAYOR CAÍDO, del pie roto (x0, y0) a la punta (x1, y1) sobre el sedimento: un tronco de grosor w con su luz,
// los zunchos de hierro, la cofa caída cerca de la punta y la astilla del pie
function f_mayor(R, x0, y0, x1, y1, w, s) {
  const L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, nx = -uy, ny = ux;
  f_forma(R, (x0 + x1) / 2, (y0 + y1) / 2, Math.atan2(uy, ux), [-L / 2, -w, L / 2, w], (a, b, X, Y) => {
    const q = (a + L / 2) / L, r = w * (1 - q * 0.3); if (Math.abs(b) > r) return null;
    if (q < 0.03 && Math.abs(b) > r * (0.3 + h(Math.round(b), 1, 82) * 0.6)) return null;   // la astilla del pie
    const zun = ((a + L / 2) % (9 * s)) < 1.1 * s;
    return zun ? (b < 0 ? F_.hierroL : F_.hierro) : f_tono(F_.MAD, 3.2 - (b / r) * 1.7 + (h(X, Y, 83) - 0.5) * 0.6 + (b < -r * 0.6 ? 0.5 : 0), X, Y);
  }, F_.MAD[0]);
  // la cofa: una plataforma de tablas caída de canto junto a la punta
  const cx = x0 + ux * L * 0.8, cy = y0 + uy * L * 0.8;
  R.poligono([[cx - nx * 7 * s - ux * 2 * s, cy - ny * 7 * s - uy * 2 * s], [cx + nx * 6 * s - ux * 2 * s, cy + ny * 6 * s - uy * 2 * s], [cx + nx * 6 * s + ux * 2 * s, cy + ny * 6 * s + uy * 2 * s], [cx - nx * 7 * s + ux * 2 * s, cy - ny * 7 * s + uy * 2 * s]], (X, Y) => f_tono(F_.MAD, 2.4 + ((X + Y) % 3 === 0 ? -1 : 0.4), X, Y));
  R.linea(Math.round(cx - nx * 7 * s), Math.round(cy - ny * 7 * s), Math.round(cx + nx * 6 * s), Math.round(cy + ny * 6 * s), F_.SED[4]);
  for (let i = -4; i <= 4; i++) R.pset(Math.round(x1 + i * 1.4), Math.round(y1 + w + 1), F_.SED[4]);
}

// el fondo de sedimento desde hor: la bruma lejos, las ondas que se abren y se ensanchan con la cercanía, montículos y
// agujeros de gusanos, piedrecitas y huellas; no pinta encima del casco (mask) por encima de su línea de entierro deriva(x)
function f_sedimento(R, hor, mask, deriva, sem, o = {}) {
  const yF = o.y1 ?? 180, amp = o.amp ?? 1;
  for (let x = 0; x < 320; x++) { const yd = deriva ? deriva(x) : 0;
    for (let y = hor; y < yF; y++) {
      const i = y * 320 + x; if (mask && mask[i] && y < yd) continue;
      const dd = (y - hor) / (yF - hor), n = f_ruido(x / 9, y / 4, sem), p = 2.2 + dd * 5, fa = (y + 2.4 * Math.sin(x * 0.05 + y * 0.13) + 2 * f_ruido(x / 20, y / 10, sem + 1)) / p, fr = fa - Math.floor(fa);
      let f = 1.2 + dd * 2.2 + (n - 0.5) * 0.9; if (fr < 0.2) f -= 0.8 * amp; else if (fr < 0.38) f += 0.65 * amp;
      let c = f_tono(F_.SED, f, x, y); const hv = h(x, y, sem + 2);
      if (hv > 0.991) c = F_.SED[5]; else if (hv > 0.984) c = F_.SED[0];
      if (mask && mask[i] && y < yd + 2) c = f_tono(F_.SED, f + 0.6, x, y);   // el sedimento amontonado contra el casco
      if (dd < 0.18) c = f_mez(c, F_.AGUA[2], 0.6 * (1 - dd / 0.18));
      R.pset(x, y, c);
    }
  }
  // los agujeros de gusanos (con su borde claro) y unos montoncitos
  for (let k = 0; k < (o.agujeros ?? 30); k++) { const x = Math.round(h(k, 1, sem + 3) * 318), y = Math.round(hor + 6 + h(k, 2, sem + 3) * (yF - hor - 8)); if (mask && mask[y * 320 + x]) continue;
    const g = (y - hor) / (yF - hor) > 0.5; R.pset(x, y, F_.SED[0]); if (g) R.pset(x + 1, y, F_.SED[0]); R.pset(x, y - 1, F_.SED[4]); if (g) R.pset(x + 1, y - 1, F_.SED[4]); }
}

// un madero caído (de x0, y0 a x1, y1), grueso w, con su veta y su sombra
function f_madero(R, x0, y0, x1, y1, w) {
  for (let j = 0; j <= w; j++) R.linea(x0, y0 + j, x1, y1 + j, j === 0 ? F_.MAD[4] : j === w ? F_.MAD[0] : (x, y) => f_tono(F_.MAD, 2.4 + (h(x, y, 63) - 0.5), x, y));
  R.pset(x1, y1, F_.SED[3]); R.pset(x0, y0, F_.MAD[5]);
}

// un montón de monedas de oro (de ancho w, la base en y): ovalitos apilados con su luz, alguna de canto, polvo de
// sedimento; devuelve dónde van los destellos
function f_monedas(R, cx, cy, w, sem) {
  const alto = Math.max(3, Math.round(w * 0.34)), br = [];
  R.poligono([[cx - w / 2 - 1, cy + 1], [cx + w / 2 + 1, cy + 1], [cx + w / 2 - 2, cy - 1], [cx - w / 2 + 2, cy - 1]], F_.SED[1]);   // su sombra
  for (let j = 0; j < alto; j++) { const ww = (w / 2) * Math.sqrt(1 - (j / alto) ** 2), y = cy - j;
    for (let x = Math.round(cx - ww); x <= Math.round(cx + ww); x += 2) { const xx = x + (j & 1), hv = h(xx, y, sem);
      R.pset(xx, y, hv > 0.7 ? F_.ORO[3] : F_.ORO[2]); R.pset(xx + 1, y, hv > 0.5 ? F_.ORO[2] : F_.ORO[1]); R.pset(xx, y + 1, F_.ORO[0]);
      if (hv > 0.93) R.pset(xx, y, F_.ORO[4]); if (hv < 0.06) R.pset(xx + 1, y, F_.SED[3]);
      if (hv > 0.86) br.push([xx, y]); } }
  // dos monedas de canto, de pie, y unas sueltas alrededor
  for (let k = 0; k < 2; k++) { const x = Math.round(cx - w * 0.3 + k * w * 0.5), y = cy - alto - 1 + k; R.rect(x, y - 2, x, y + 1, F_.ORO[2]); R.pset(x, y - 2, F_.ORO[4]); R.pset(x + 1, y, F_.ORO[0]); }
  for (let k = 0; k < 4; k++) { const x = Math.round(cx + (h(k, sem, 64) - 0.5) * w * 1.6), y = cy + 1 + Math.round(h(k, sem, 65) * 3); f_moneda(R, x, y, false); }
  return br.slice(0, 6);
}

// una moneda suelta (un ovalito de 3 × 2 con su brillo; de canto si canto)
function f_moneda(R, x, y, canto) {
  if (canto) { R.rect(x, y - 2, x, y, F_.ORO[2]); R.pset(x, y - 2, F_.ORO[4]); R.pset(x + 1, y, F_.SED[1]); return; }
  R.pset(x - 1, y, F_.ORO[2]); R.pset(x, y, F_.ORO[3]); R.pset(x + 1, y, F_.ORO[2]); R.pset(x, y + 1, F_.ORO[1]); R.pset(x - 1, y + 1, F_.ORO[0]); R.pset(x + 1, y + 1, F_.ORO[0]); R.pset(x, y - 1, F_.ORO[4]);
}

// LA TAZA CHINA entera, de pie (x, y = la base): porcelana blanca con la boca oscura, la luz a la izquierda, la cenefa
// de cobalto bajo el borde, flores y ramas azules en la panza, la línea del pie; en 'pecio', algo de sedimento a un lado
function f_taza(R, x, y, s, estado) {
  const W = 5 * s, H = 8 * s, prof = (q) => W * (q < 0.12 ? 1 : 1 - (q - 0.12) * 0.42 - Math.max(0, q - 0.7) * 0.9);   // q 0 boca, 1 pie
  for (let j = 0; j <= H; j++) { const q = j / H, w = j > H - 1.2 * s ? W * 0.5 : prof(q), yy = Math.round(y - H + j);
    for (let i = -Math.round(w); i <= Math.round(w); i++) { const xx = x + i, u = i / Math.max(1, w);
      let c = f_tono(F_.POR, 2.5 - u * 1.2 - q * 0.6 + (u < -0.5 && q > 0.15 && q < 0.6 ? 0.8 : 0), xx, yy);
      if (Math.abs(q - 0.16) < 0.06 || (j > H - 1.6 * s && j < H - 0.6 * s)) c = F_.COB[1];                 // la cenefa y el pie
      else if (q > 0.28 && q < 0.78) { const fl = h(Math.round((i + W) / (2.2 * s)), Math.round(j / (2.2 * s)), 66); if (fl > 0.52 && h(xx, yy, 67) > 0.35) c = fl > 0.8 ? F_.COB[0] : F_.COB[2]; }   // flores y ramas
      if (Math.abs(u) > 0.9) c = F_.POR[0];
      if (estado === 'pecio' && u > 0.35 && h(xx, yy, 68) > 0.45 - q * 0.3) c = f_tono(F_.SED, 3 + q, xx, yy);
      R.pset(xx, yy, c); } }
  // la boca: una elipse oscura con el borde claro
  const yb = Math.round(y - H); for (let i = -Math.round(W) + 1; i < Math.round(W); i++) { R.pset(x + i, yb - 1, F_.POR[3]); if (Math.abs(i) < W - 1.5) R.pset(x + i, yb, F_.POR[0]); }
  if (s >= 1.4) for (let i = -Math.round(W) + 2; i < Math.round(W) - 1; i++) R.pset(x + i, yb + 1 - (Math.abs(i) > W * 0.6 ? 1 : 0), i < 0 ? F_.POR[1] : F_.POR[0]);
  R.pset(x - Math.round(W) + 1, yb - 1, F_.blanco); R.rect(x - Math.round(W * 0.5), y + 1, x + Math.round(W * 0.7), y + 1, F_.SED[1]);
  return [x, y];
}

// un plato de porcelana: de canto, medio enterrado y apoyado (canto: la cara con sus anillos azules y una flor) o tumbado
function f_plato(R, x, y, s, canto) {
  if (canto) { const r = 5 * s; R.disco(x, y, r + 0.5, F_.POR[0]); R.disco(x, y, r, (X, Y) => f_tono(F_.POR, 2.6 - (X - x) / r * 0.6 - (Y - y) / r * 0.4, X, Y)); R.anillo(x, y, r - 1, F_.COB[1]); R.anillo(x, y, r * 0.45, F_.COB[2]);
    R.pset(x, y, F_.COB[0]); R.pset(x - 1, y - 1, F_.COB[1]); R.pset(x + 1, y + 1, F_.COB[1]); R.rect(x - r - 1, y + r * 0.45, x + r + 1, y + r + 1, F_.SED[3]); R.linea(x - r - 1, y + r * 0.45, x + r + 1, y + r * 0.45, F_.SED[4]); return; }
  const w = Math.round(6 * s); R.rect(x - w, y, x + w, y + 1, F_.POR[2]); R.rect(x - w + 1, y - 1, x + w - 1, y - 1, F_.POR[3]); R.rect(x - w + 2, y, x + w - 2, y, F_.COB[1]); R.rect(x - 1, y, x + 1, y, F_.POR[1]); R.rect(x - w, y + 2, x + w, y + 2, F_.SED[1]);
}

// una botija (la tinaja de barro del aceite y del vino), tumbada o inclinada ang, con su boca, concreciones y sombra
function f_botija(R, x, y, ang, s) {
  f_forma(R, x, y, ang, [-7 * s, -4 * s, 7 * s, 4 * s], (u, v, X, Y) => {
    const q = (u / s + 7) / 14, w = (q < 0.12 ? 1.4 : q < 0.2 ? 1.1 : 3.6 * Math.sin(Math.PI * Math.min(1, (q - 0.12) / 0.92)) + 0.6) * s;
    if (q < 0 || q > 1 || Math.abs(v) > w) return null;
    if (q < 0.1 && Math.abs(v) < 0.7 * s) return F_.CER[0];
    const hv = h(X, Y, 69); if (hv > 0.93) return F_.concL; if (hv > 0.88) return F_.SED[3];
    return f_tono(F_.CER, 2.4 - (v / w) * 1.4 * Math.cos(ang) + (f_ruido(X / 3, Y / 3, 70) - 0.5) * 0.8, X, Y);
  }, F_.CER[0]);
}

// el ancla de hierro apoyada contra el casco: la caña de (x0, y0) a la cruz (x1, y1), los brazos con sus uñas, la arganeo
function f_ancla(R, x0, y0, x1, y1, s) {
  const c = (X, Y) => f_tono(F_.OXI, 1.6 + (h(X, Y, 71) - 0.5) * 1.2, X, Y);
  for (let j = -1; j <= 1; j++) R.linea(x0 + j, y0, x1 + j, y1, j < 0 ? F_.OXI[3] : j > 0 ? F_.OXI[0] : c);
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, px = -uy, py = ux;
  for (const lado of [-1, 1]) { let ax = x1, ay = y1; for (let k = 1; k <= 10 * s; k++) { const a = k / (10 * s), bx = x1 + px * lado * k * 1.1 - ux * a * a * 9 * s, by = y1 + py * lado * k * 1.1 - uy * a * a * 9 * s; R.linea(Math.round(ax), Math.round(ay), Math.round(bx), Math.round(by), c); R.linea(Math.round(ax), Math.round(ay) + 1, Math.round(bx), Math.round(by) + 1, F_.OXI[0]); ax = bx; ay = by; }
    R.poligono([[ax, ay], [ax - ux * 5 + px * lado * 2, ay - uy * 5 + py * lado * 2], [ax + px * lado * 3, ay + py * lado * 3]], F_.OXI[2]); }
  R.anillo(x0 - ux * 3, y0 - uy * 3, 3 * s, F_.OXI[1]); R.anillo(x0 - ux * 3, y0 - uy * 3 - 1, 3 * s, F_.OXI[3]);
  R.linea(x0 - px * 7 + ux * 5, y0 - py * 7 + uy * 5, x0 + px * 7 + ux * 5, y0 + py * 7 + uy * 5, F_.OXI[2]);   // el cepo de hierro
  for (let i = -4; i <= 4; i++) R.pset(Math.round(x1 + i * 1.5), Math.round(y1 + 4 + Math.abs(i) * 0.3), F_.SED[3]);
}

// un terrón de plata negra (las monedas de plata pegadas por la corrosión): un bulto negro con cantos de monedas
function f_terron(R, x, y, w, sem) {
  for (let j = -Math.round(w * 0.6); j <= 0; j++) for (let i = -w; i <= w; i++) { const q = (i / w) ** 2 + (j / (w * 0.6)) ** 2 + (f_ruido(i / 2 + sem, j / 2, 72) - 0.5) * 0.7; if (q > 1) continue;
    let c = f_tono(F_.PLN, 2.2 - (j / (w * 0.6)) * -1.2 - i / w * 0.5 + (h(x + i, y + j, 73) - 0.5) * 0.8, x + i, y + j); if ((i * 3 + j * 5 + sem) % 7 === 0 && q < 0.7) c = F_.PLN[4]; R.pset(x + i, y + j, c); }
  for (let k = 0; k < 3; k++) { const ax = x - w * 0.5 + k * w * 0.5, ay = y - w * 0.3 - (k & 1); R.pset(Math.round(ax), Math.round(ay), F_.PLN[4]); R.pset(Math.round(ax) + 1, Math.round(ay), F_.PLN[3]); }
  R.rect(x - w, y + 1, x + w, y + 1, F_.SED[1]);
}

// un cabo podrido que cuelga de (x, y), de largo L, deshilachado
function f_cabo(R, x, y, L) { for (let k = 0; k < L; k++) { const xx = Math.round(x + Math.sin(k * 0.5) * 1.5 + k * 0.15); R.pset(xx, y + k, k % 3 ? F_.CER[2] : F_.CER[1]); if (k > L - 3) R.pset(xx + 1, y + k, F_.CER[1]); } }

// una esponja de cristal (un jarrón blanco y translúcido con su celosía), de pie en (x, y)
function f_cristal(R, x, y, s, dk = (c) => c) {
  const H = Math.round(12 * s);
  for (let j = 0; j < H; j++) { const w = Math.round((1.4 + j / H * 1.6 + (j > H - 3 ? 0.6 : 0)) * s); for (let i = -w; i <= w; i++) R.pset(x + i, y - j, dk(Math.abs(i) === w ? F_.cristalS : (i + j) % 3 === 0 ? F_.cristalS : i < 0 ? F_.cristal : f_mez(F_.cristal, F_.cristalS, 0.4))); }
  for (let i = -Math.round(3.4 * s); i <= Math.round(3.4 * s); i++) R.pset(x + i, y - H, dk(F_.blanco));
}

// un coral blando (una mata de pólipos rojos y naranjas con puntitos blancos) en (x, y)
function f_coralBlando(R, x, y) {
  for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + (k - 2) * 0.45, L = 3 + (k % 2) * 2; for (let i = 0; i <= L; i++) R.pset(Math.round(x + Math.cos(a) * i), Math.round(y + Math.sin(a) * i), i === L ? F_.coralL : F_.coral); R.pset(Math.round(x + Math.cos(a) * L), Math.round(y + Math.sin(a) * L) - 1, F_.coralB); }
}

// una anémona que mueve los tentáculos (en x, y = su pie)
function f_anemona(R, x, y, t, dk) {
  R.pset(x, y, dk(F_.anemS)); R.pset(x, y - 1, dk(F_.anem));
  for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + (k - 2) * 0.5 + Math.sin(t * 1.5 + k + x) * 0.2; for (let i = 1; i <= 3; i++) R.pset(Math.round(x + Math.cos(a) * i), Math.round(y - 1 + Math.sin(a) * i), dk(i === 3 ? F_.anemL : F_.anem)); }
}

// una gorgonia (un abanico de ramas finas que se mece) de alto s en (x, y); col: blanca o rosada
function f_gorgonia(R, x, y, t, s, dk, col) {
  for (let k = 0; k < 7; k++) {
    const a0 = -1.1 + k * 0.36, L = s * (0.7 + h(k, 1, 74) * 0.4); let px = x, py = y;
    for (let i = 1; i <= L; i++) { const u = i / L, nx = x + Math.sin(a0 + u * 0.25) * i * 0.8 + Math.sin(t * 0.9 + k * 0.6) * 1.3 * u * u, ny = y - Math.cos(a0 * 0.7) * i;
      R.linea(Math.round(px), Math.round(py), Math.round(nx), Math.round(ny), dk(u > 0.8 ? F_.blanco : u < 0.3 ? F_.gorgS : col));
      if (i === Math.round(L * 0.55)) R.linea(Math.round(nx), Math.round(ny), Math.round(nx + Math.sin(a0 + 0.6) * L * 0.3 + Math.sin(t * 0.9 + k) * u), Math.round(ny - L * 0.25), dk(col));
      px = nx; py = ny; }
  }
}

// la medusa roja de lo hondo: la campana que se cierra y se abre (y sube un poco con cada latido) y los tentáculos
function f_medusa(R, x, y, t, dk) {
  const ph = (t * 0.9) % 1, cierra = ph < 0.3 ? Math.sin(ph / 0.3 * Math.PI) : 0, w = 6 - cierra * 1.6, hh = 4 + cierra * 1.4; x = Math.round(x); y = Math.round(y - cierra * 1.5);
  for (let k = 0; k < 8; k++) { const tx = x - 5 + k * 1.4; for (let i = 1; i < 9 + (k % 3) * 2; i++) R.pset(Math.round(tx + Math.sin(t * 1.2 + i * 0.5 + k) * 0.8 * (i / 6)), y + i, dk(i % 3 ? F_.medusaS : F_.medusa)); }
  for (let j = 0; j <= hh; j++) { const ww = Math.round(w * Math.sqrt(1 - (1 - j / hh) ** 2)); for (let i = -ww; i <= ww; i++) R.pset(x + i, y - hh + j, dk(j === 0 || Math.abs(i) === ww ? F_.medusaS : j < 2 && i < 0 ? F_.medusaL : (i + j) % 4 === 0 ? F_.medusaL : F_.medusa)); }
  R.rect(x - 2, y - 1, x + 2, y - 1, dk(F_.medusaL));
}

// un calamar que nada a chorros (el manto con las aletas, los ojos y los brazos que se cierran y se abren)
function f_calamar(R, x, y, t, dir, dk) {
  const ph = (t * 1.3) % 1, abre = ph < 0.4 ? ph / 0.4 : 1 - (ph - 0.4) / 0.6; x = Math.round(x + dir * abre * 2); y = Math.round(y); const F = (i) => x + dir * i;
  for (let i = 0; i < 9; i++) { const w = i < 2 ? 1 : i > 7 ? 1 : 2; for (let j = -w; j <= w; j++) R.pset(F(-i), y + j, dk(j < 0 ? F_.calamarL : j > 0 ? F_.calamarS : F_.calamar)); }
  R.pset(F(-9), y - 2, dk(F_.calamar)); R.pset(F(-9), y + 2, dk(F_.calamar)); R.pset(F(-8), y - 3, dk(F_.calamarL)); R.pset(F(-8), y + 3, dk(F_.calamarS));   // las aletas
  R.pset(F(1), y - 1, dk(F_.ojo)); R.pset(F(1), y, dk(F_.medusaS));
  for (let k = -2; k <= 2; k++) for (let i = 2; i < 7 + (k === 0 ? 3 : 0); i++) R.pset(F(i), Math.round(y + k * (0.4 + abre * 0.5) * (i / 4)), dk(i % 2 ? F_.calamar : F_.calamarS));
}

// un granadero (el pez de lo hondo con cabeza grande, ojo enorme y cola larga y fina) que nada junto al fondo
function f_granadero(R, x, y, dir, t, dk) {
  x = Math.round(x); y = Math.round(y); const F = (i) => x + dir * i;
  for (let i = 0; i < 22; i++) { const w = i < 6 ? 2 + (i > 1 ? 1 : 0) : Math.max(0, Math.round(3 - (i - 6) * 0.2)), ond = Math.round(Math.sin(t * 4 - i * 0.4) * (i / 22) * 1.2);
    for (let j = -w; j <= w; j++) R.pset(F(-i), y + j + ond, dk(j < 0 ? F_.pezGL : j > 0 ? F_.pezGS : F_.pezG)); }
  R.pset(F(1), y, dk(F_.pezG)); R.pset(F(1), y + 1, dk(F_.pezGS)); R.pset(F(-1), y - 1, dk(F_.ojo)); R.pset(F(-2), y - 1, dk(F_.ojo)); R.pset(F(-1), y, dk(F_.amb));
  for (let i = 4; i < 9; i++) R.pset(F(-i), y - 4 + (i > 6 ? 1 : 0), dk(F_.pezGS));   // la primera aleta dorsal
  R.pset(F(0), y + 3, dk(F_.pezGS));   // la barbilla
}

// una gamba roja de lo hondo, pequeñita, en (x, y)
function f_gamba(R, x, y, dir, dk) { R.pset(x, y, dk(F_.gamba)); R.pset(x - dir, y, dk(F_.gamba)); R.pset(x - 2 * dir, y + 1, dk(F_.gambaL)); R.pset(x + dir, y - 1, dk(F_.gambaL)); R.pset(x + 2 * dir, y - 2, dk(F_.gamba)); }

// la nieve marina: copos que caen despacio a tres profundidades y derivan; se encienden dentro de los haces
function f_nieve(R, t, n, y0, y1, kEn, modo) {
  for (let k = 0; k < n; k++) {
    const z = k % 3, v = 1.2 + z * 1.4, x = Math.round(((h(k, 1, 75) * 330 + Math.sin(t * 0.3 + k) * 6 + t * (z - 1) * 0.6) % 330 + 330) % 330 - 5), y = Math.round(y0 + ((h(k, 2, 75) * (y1 - y0) + t * v) % (y1 - y0)));
    if (x > 274 && y < 48) continue;
    const kk = kEn(x, y); if (kk < 0.16 && h(k, 3, 75) > 0.35) continue;
    const c = f_dk(z === 2 ? F_.nieveL : F_.nieve, kk * (0.7 + z * 0.3) + 0.15, modo);
    R.pset(x, y, c); if (z === 2 && kk > 0.5) R.pset(x + 1, y, c);
  }
}

// las partículas grandes y desenfocadas que pasan cerca de la cámara (pecioDelante)
function f_motasGrandes(R, t, n, y0, y1, dk) {
  for (let k = 0; k < n; k++) { const x = Math.round(((h(k, 1, 76) * 360 + t * (3 + h(k, 2, 76) * 3)) % 360) - 20), y = Math.round(y0 + ((h(k, 3, 76) * (y1 - y0) + t * 2.2) % (y1 - y0)));
    if (x > 270 && y < 50) continue; const c = dk(F_.nieve, 0.4); R.pset(x, y, c); R.pset(x + 1, y, c); R.pset(x, y + 1, c); R.pset(x + 1, y + 1, dk(F_.nieveL, 0.5)); }
}

// los destellos del oro: cruces de luz que se encienden y se apagan en las monedas (más con luz; también en lo oscuro)
function f_destellos(R, t, pts, modo, kEn) {
  for (let k = 0; k < pts.length; k++) { const [x, y] = pts[k], ph = (t * (0.45 + h(k, 1, 77) * 0.35) + h(k, 2, 77)) % 1; if (ph > 0.22) continue;
    const a = Math.sin(ph / 0.22 * Math.PI), kk = kEn(x, y), fuerza = modo === 'focos' ? 0.35 + kk : modo === 'tenue' ? 0.55 : 0.2 + kk; if (fuerza < 0.3) continue;
    const L = Math.round(a * (fuerza > 0.8 ? 3 : 2)), c = a > 0.6 ? F_.ORO[4] : F_.ORO[3];
    R.pset(x, y, F_.blanco); for (let i = 1; i <= L; i++) { R.pset(x + i, y, c); R.pset(x - i, y, c); R.pset(x, y + i, c); R.pset(x, y - i, c); } }
}

// las flores blancas del cierre: bajan despacio desde arriba, girando y meciéndose, y se posan junto al cañón (u 0–1)
function f_flores(R, t, u, dest, modo, kEn) {
  for (let k = 0; k < dest.length; k++) { const q = Math.max(0, Math.min(1, (u - k * 0.07) / 0.55)); if (q <= 0) continue;
    const [dx, dy] = dest[k], ease = 1 - (1 - q) ** 2, x = Math.round(dx + (h(k, 1, 78) - 0.5) * 60 * (1 - ease) + Math.sin(t * 1.1 + k) * 5 * (1 - q)), y = Math.round(-6 + (dy + 6) * ease);
    const c = f_dk(F_.flor, Math.max(0.5, kEn(x, y)), modo), cs = f_dk(F_.florS, 0.5, modo), cc = f_dk(F_.florC, 0.6, modo), giro = q < 1 ? Math.floor(t * 2 + k) % 2 : 0;
    for (const [i, j] of giro ? [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, 0]] : [[0, -2], [-2, 0], [2, 0], [0, 2], [-1, -1], [1, -1], [-1, 1], [1, 1]]) R.pset(x + i, y + j, (i + j) & 1 ? cs : c);
    R.pset(x, y, cc); if (q >= 1) R.pset(x + 2, y + 1, cs); }
}

// la paleta del fondo: el agua honda (la que se ve al foco, que la luz del momento oscurece), el sedimento, la madera
// empapada del casco, la pátina y el bronce, el oro, la porcelana y el cobalto, la plata negra, la roca, el óxido de la
// cesta, el barro de las botijas, la cureña roja, la vida del fondo y la luz de los focos
const F_ = (() => {
  const P = pal({
    amb: '#03070e', negro: '#010205', tenue: '#0a1c34', luz: '#e6f4ff', luzC: '#fff2c8', nieve: '#b8ccdc', nieveL: '#e8f4ff',
    broK: '#24160a', patK: '#0a1612', concL: '#b8c0b0', anem: '#f0e0d0', anemS: '#c88a70', anemL: '#ffb070',
    rojoK: '#2a120c', hierro: '#2a2a30', hierroL: '#5a5a64', burbuja: '#bfe6f4', blanco: '#f6fbff',
    fuego: '#ff9a3a', fuegoL: '#ffe8a0', humo: '#c8c4bc', humoS: '#8c8a86', humoL: '#ecebe6',
    gorg: '#e8e4dc', gorgS: '#a8a49c', gorgR: '#e0a0a8', cristal: '#c8e4ec', cristalS: '#7aa0ac', coral: '#d0503a', coralL: '#f08a60', coralB: '#f4d8c8',
    medusa: '#a81c2c', medusaL: '#e04a50', medusaS: '#5a0c18', calamar: '#c0504a', calamarL: '#f09080', calamarS: '#6a2420',
    gamba: '#e0402a', gambaL: '#ff9070', pezG: '#7a7064', pezGL: '#aaa090', pezGS: '#3e3832', ojo: '#d8e8f0', linterna: '#7af0e0',
    cuerda: '#d8c49a', cuerdaS: '#9a8460', cuerdaD: '#5a4c38', flor: '#f8f6ee', florS: '#c8c8c0', florC: '#f0d060',
    // la superficie y la costa, los atunes y los peces de luz, los barcos que pasan (o.siglos), las torres de Cartagena
    supL: '#9ae4ec', supA: '#f4c8a0', espuma: '#f4fbff', costa: '#5e8a8e', costaL: '#7aa2a4', costaA: '#4a3a5a', torre: '#9ab4c4', torreL: '#b8ccd8',
    atun: '#5a7a9a', atunS: '#1e3456', atunL: '#c8d8e4', pezN: '#141c28', pezP: '#c8dce8', medusaC: '#d8eef4',
    cintaO: '#c8902e', lonaB: '#ece2c8', lonaS: '#b8a888', bandR: '#c02a2a', casN: '#22242a', cascoR: '#a8382a', chimenea: '#c8a040',
    modN: '#2a3a5a', contR: '#b84a32', contA: '#3a6ab0', contV: '#4a8a4a', contB: '#d8a838', vidrio: '#3a5a7a',
  });
  P.gav = ['#f6f6f2', '#a8acb2', '#4a4e56'].map(hex);
  Object.assign(P, pal({ tort: '#6a7a3a', tortS: '#3e4a22', tortL: '#9aa45a', tortP: '#8a8a5a',
    // el fondo de la búsqueda: la sombra acústica, el sonar, la red y su flotador, el pepino, la estrella quebradiza, el
    // cangrejo, las algas rojas, las gorgonias de los 200 m, las esponjas, el mero, el pez león y los tres colas
    sombraA: '#020407', sonar: '#8ae0f4', sonarS: '#3a7a92', red: '#7a8a6a', redS: '#4a5a44', flotador: '#d86a2a',
    pepino: '#8a5a4a', pepinoL: '#b88270', pepinoS: '#5a3428', ofiura: '#c8a8a0', ofiuraL: '#e8d0c8', cang: '#c8402a', cangL: '#ee7a4a', cangS: '#7a2a1a',
    alga: '#a82a3a', algaL: '#e05a5a', algaS: '#6a1a2a', gorgM: '#8a4ab0', gorgA: '#e0b030', espN: '#d8702a', espA: '#e0c030', espAL: '#f8e888',
    mero: '#8a6a4a', meroL: '#b8966a', meroS: '#5a4230', leon: '#a04a2a', leonB: '#f0e0d0', antias: '#f07a8a', antiasL: '#f8b8c0', someroL: '#4a8ab0', sarg: '#8a6a24', sargL: '#b8943a', aguaV: '#c8a0e0' }));
  P.HONDO = ['#03070e', '#060e1a', '#0a1626', '#0e2034', '#142c46', '#1c3a58'].map(hex);
  P.SOMERO = ['#0e2e48', '#153e5e', '#1c4e72', '#246088', '#2e729c', '#3a86b0'].map(hex);
  P.ARENA2 = ['#4a5e66', '#62767a', '#7e8e8c', '#9aa8a0', '#b8c2b4'].map(hex);
  P.BARRIL = ['#5a2e1a', '#8a4a26', '#b06a34', '#d08c4a'].map(hex);
  P.AGUA = ['#14243a', '#1a2e4a', '#22385a', '#2c4670', '#385682', '#466894'].map(hex);    // el agua al foco
  P.SED = ['#1e242c', '#2e3640', '#424b56', '#59636e', '#747e88', '#959ea6'].map(hex);
  P.MAD = ['#140f0c', '#221a14', '#30261d', '#413429', '#564739', '#6e5e4c'].map(hex);
  P.PAT = ['#16281f', '#21402f', '#2f5a42', '#427658', '#5e9472', '#8cbc96'].map(hex);
  P.BRO = ['#3c240c', '#66421c', '#946628', '#c08c3a', '#e6b85a', '#fcea9e'].map(hex);
  P.ORO = ['#6a4a0e', '#a07a1e', '#d8aa34', '#f4d26a', '#fff4c4'].map(hex);
  P.POR = ['#7c8698', '#b0bacb', '#dfe6ef', '#fafcff'].map(hex);
  P.COB = ['#16226a', '#2440a6', '#5072d0'].map(hex);
  P.PLN = ['#0c0c10', '#17171c', '#24242a', '#36363e', '#50505a'].map(hex);
  P.ROCA = ['#151b23', '#222c37', '#323e4c', '#465464', '#5e6e7e', '#7e8e9c'].map(hex);
  P.OXI = ['#26110a', '#45190d', '#682b14', '#90431e', '#b6622a', '#d88e48'].map(hex);
  P.CER = ['#3a2218', '#5c3828', '#7e5038', '#a06a4a', '#c08a66'].map(hex);
  P.ROJO = ['#3a160e', '#6a2818', '#8e3a22', '#b0522e', '#cc7444'].map(hex);
  return P;
})();

// mezcla dos colores: a = 0 deja c, a = 1 da d
function f_mez(c, d, a) {
  const r = c & 255, g = (c >> 8) & 255, b = (c >> 16) & 255;
  return (0xff000000 | (Math.round(b + (((d >> 16) & 255) - b) * a) << 16) | (Math.round(g + (((d >> 8) & 255) - g) * a) << 8) | Math.round(r + ((d & 255) - r) * a)) >>> 0;
}

// la trama ordenada 4 × 4 (umbral 0–1) y un tono de una rampa tramado (f continuo de 0 a n − 1)
const f_BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

const f_bay = (x, y) => (f_BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16;

const f_tono = (cols, f, x, y) => cols[Math.max(0, Math.min(cols.length - 1, Math.floor(f + f_bay(x, y))))];

// ruido suave (interpolado) sobre la función h
function f_ruido(x, y, k = 0) {
  const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
  const a = h(xi, yi, k), b = h(xi + 1, yi, k), c = h(xi, yi + 1, k), d = h(xi + 1, yi + 1, k);
  return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
}

// los búferes fijos (uno por clave y lienzo): se pintan una vez en un R.nuevo() y se copian o se leen cada fotograma
const f_CACHE = new WeakMap();

function f_capa(R, clave, dibuja) {
  let m = f_CACHE.get(R); if (!m) f_CACHE.set(R, (m = new Map()));
  let c = m.get(clave); if (!c) { const b = R.nuevo(), prev = R.usar(b); const extra = dibuja(b); R.usar(prev); c = { b, extra }; m.set(clave, c); }
  return c;
}

// LA LUZ DEL FONDO: del búfer pintado «al foco» (L) salen seis niveles, del 0 (lo que se adivina en lo oscuro) al 5 (el
// centro del haz), mezclando cada píxel con el color de la luz del modo; se guardan por clave y modo
const f_MODOS = {
  focos: [['amb', 0.88], ['amb', 0.66], ['amb', 0.46], ['amb', 0.26], ['amb', 0.07], ['luz', 0.15]],
  tenue: [['tenue', 0.84], ['tenue', 0.74], ['tenue', 0.62], ['tenue', 0.5], ['tenue', 0.38], ['tenue', 0.28]],
  oscuro: [['negro', 0.965], ['amb', 0.84], ['amb', 0.62], ['amb', 0.36], ['amb', 0.12], ['luzC', 0.08]],
};

function f_niveles(R, clave, L, modo) {
  let m = f_CACHE.get(R); if (!m) f_CACHE.set(R, (m = new Map()));
  const k = 'niv|' + clave + '|' + modo; let lv = m.get(k);
  if (!lv) { lv = f_MODOS[modo].map(([c, a]) => { const b = R.nuevo(), memo = new Map(), col = F_[c]; for (let i = 0; i < b.length; i++) { const p = L[i]; let q = memo.get(p); if (q === undefined) { q = f_mez(p, col, a); memo.set(p, q); } b[i] = q; } return b; }); m.set(k, lv); }
  return lv;
}

// cuánta luz llega a (x, y): la luz de fondo (un número o un mapa por píxel) más los conos { x, y, a (ángulo), ap
// (apertura: tangente del medio ángulo), L (alcance), I } y los charcos { x, y, r, I }
function f_k(luces, base, x, y) {
  let k = typeof base === 'number' ? base : base[(y | 0) * 320 + (x | 0)] || 0;
  for (const l of luces) {
    const dx = x - l.x, dy = y - l.y;
    if (l.r) { const d2 = dx * dx + dy * dy; if (d2 < l.r * l.r) { const q = 1 - Math.sqrt(d2) / l.r; k += l.I * q * (0.55 + 0.45 * q); } continue; }
    const c = Math.cos(l.a), s = Math.sin(l.a), al = dx * c + dy * s; if (al <= 0 || al > l.L) continue;
    const q = Math.abs(dy * c - dx * s) / (al * l.ap + 1.5);
    if (q < 1.6) k += l.I * f_calma(x, y) * (q < 1 ? Math.min(1, (1 - q) * 2.4) * (0.78 + 0.22 * (1 - q)) : (1.6 - q) * 0.12) * (1 - (al / l.L) ** 2);
  }
  return k;
}

// los haces no entran en la barra del año (se encienden bajo y 12–34) ni en la esquina de Atom (x > 270, y < 52)
const f_calma = (x, y) => (y < 34 ? Math.max(0, (y - 12) / 22) : 1) * (x > 270 && y < 52 ? 0.25 : 1);

// la pasada de luz: cada píxel de las filas y0–y1 toma su nivel (tramado) según la luz que le llega
function f_iluminar(R, lv, luces, base, y0 = 0, y1 = 180) {
  const B = R.buf, n = lv.length - 1, L = luces.map((l) => ({ ...l, c: Math.cos(l.a ?? 0), s: Math.sin(l.a ?? 0) })), mapa = typeof base !== 'number';
  for (let y = Math.max(0, y0); y < Math.min(180, y1); y++) for (let x = 0; x < 320; x++) {
    const i = y * 320 + x; let k = mapa ? base[i] : base;
    for (let j = 0; j < L.length; j++) {
      const l = L[j], dx = x - l.x, dy = y - l.y;
      if (l.r) { const d2 = dx * dx + dy * dy; if (d2 < l.r * l.r) { const q = 1 - Math.sqrt(d2) / l.r; k += l.I * q * (0.55 + 0.45 * q); } continue; }
      const al = dx * l.c + dy * l.s; if (al <= 0 || al > l.L) continue;
      const q = Math.abs(dy * l.c - dx * l.s) / (al * l.ap + 1.5);
      if (q < 1.6) k += l.I * (y < 36 || x > 268 ? f_calma(x, y) : 1) * (q < 1 ? Math.min(1, (1 - q) * 2.4) * (0.78 + 0.22 * (1 - q)) : (1.6 - q) * 0.12) * (1 - (al / l.L) ** 2);
    }
    const f = k * n + f_bay(x, y);
    B[i] = lv[f <= 1 ? 0 : f >= n ? n : f | 0][i];
  }
}

// oscurece un color según la luz que le llega (para lo que se pinta encima de la pasada de luz: peces, nieve, flores)
const f_dk = (c, k, modo = 'focos') => (modo === 'tenue' ? f_mez(c, F_.tenue, Math.max(0.3, 0.72 - k * 0.5)) : f_mez(c, modo === 'oscuro' ? F_.negro : F_.amb, Math.max(0, Math.min(0.92, 0.9 - k * 0.95))));

// una figura girada: recorre su caja en el lienzo, pasa cada píxel a coordenadas locales (girado ang alrededor de x0, y0)
// y pinta lo que devuelve fn(lx, ly, x, y) (un color o null); borde: el contorno de un píxel alrededor
function f_forma(R, x0, y0, ang, [lx0, ly0, lx1, ly1], fn, borde) {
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

export function fondoMarDelante(R, t, o = {}) {
  const cam = o.camara === 'cerca' ? 'cerca' : 'general', os = o.luz === 'tenue' ? 0.45 : 0, dk = (c) => (os ? f_mez(c, F_.tenue, os) : c);
  if (o.encuadre === 'somero') {
    if (cam === 'cerca') { for (let k = 0; k < 4; k++) f_eslabon(R, 8 + k * 9, 172 + (k % 2) * 2, 3, k % 2, k === 3); return {}; }
    f_gorgonia(R, 10, 180, t, 22, dk, F_.gorgM); f_gorgonia(R, 310, 180, t + 1.3, 18, dk, F_.gorgA);
    for (let k = 0; k < 6; k++) f_algaRoja(R, 296 + k * 4, 180, 8 + (k % 3) * 3, t, k, dk);
    f_motasGrandes(R, t, 4, 60, 180, (c) => dk(f_mez(c, F_.amb, 0.2)));
    return {};
  }
  if (cam === 'general') { R.poligono([[0, 170], [12, 167], [26, 169], [34, 180], [0, 180]], (x, y) => dk(f_tono(F_.SED, 3.2 - (y - 167) / 8 + (f_ruido(x / 3, y / 2, 120) - 0.5) * 0.8, x, y))); R.linea(12, 167, 26, 169, dk(F_.SED[5])); f_ofiura(R, 16, 174, t, 1.2, dk); }
  else for (let k = 0; k < 10; k++) { const x = Math.round(h(k, 1, 121) * 320), y = 172 + Math.round(h(k, 2, 121) * 7); R.pset(x, y, dk(F_.SED[5])); R.pset(x + 1, y, dk(F_.SED[3])); }
  f_motasGrandes(R, t, 6, 40, 180, (c) => dk(f_mez(c, F_.amb, 0.25)));
  return {};
}

// la geometría de las franjas: la profundidad d (0 delante) va a la fila y = hor + F / (d + d0); siete franjas
const F_FR = { hor: 62, F: 310, d0: 2.5, roca: [200, 143] };

const f_frY = (d) => Math.min(180, F_FR.hor + F_FR.F / (d + F_FR.d0));

const F_FRB = [0, 1, 2, 3, 4, 5, 6].map((j) => [f_frY(7 - j), f_frY(6 - j)]);

const f_frCab = (j, u) => (j % 2 ? -40 + u * 400 : 360 - u * 400);   // dónde va la cabeza de la franja j (las impares, de izquierda a derecha)

// LAS FRANJAS (general): el búfer fijo, las franjas cortadas, la sombra, la roca y lo de encima, el robot, la vida
function f_franjas(R, t, o) {
  const tenue = o.luz === 'tenue', F = f_capa(R, 'sj-franjas' + (tenue ? 'T' : ''), () => f_franjasFijo(R, tenue)), G = F.extra, B = R.buf;
  B.set(F.b);
  const fr = Math.max(0, Math.min(1, o.franjas ?? 0)), p = fr * 7, jA = Math.min(6, Math.floor(p)), u = p - jA;
  const pinta = (S, y0, y1, x0, x1) => { x0 = Math.max(0, Math.round(x0)); x1 = Math.min(320, Math.round(x1)); if (x1 <= x0) return; for (let y = Math.max(0, Math.ceil(y0)); y < Math.min(180, Math.ceil(y1)); y++) B.set(S.subarray(y * 320 + x0, y * 320 + x1), y * 320 + x0); };
  if (fr > 0) for (let j = 0; j <= jA; j++) { let x0 = 0, x1 = 320; if (j === jA && fr < 1) { const hx = f_frCab(j, u); if (j % 2) x1 = hx; else x0 = hx; } pinta(j % 2 ? G.s1 : G.s2, F_FRB[j][0], F_FRB[j][1], x0, x1); }
  if (o.franjaAtom) pinta(G.s1, 146, 156, o.franjaAtom[0], o.franjaAtom[1]);
  // la sombra acústica de la roca (negra, larga, hacia la derecha), que el robot pinta al pasar por la franja de la roca
  const [rx, ry] = F_FR.roca;
  let sh = o.sombra != null ? (o.sombra === true ? 1 : o.sombra) : fr >= 1 || jA > 5 ? 1 : jA === 5 ? Math.max(0, Math.min(1, (f_frCab(5, u) - rx - 12) / 94)) : 0;
  if (sh > 0) { const xe = rx + 12 + sh * 94; R.poligono([[rx + 8, ry - 9], [rx + 104, ry - 6], [rx + 106, ry - 2], [rx + 12, ry + 2]], (x, y) => (x > xe ? B[y * 320 + x] : (x > xe - 3 && f_bay(x, y) < 0.5) ? B[y * 320 + x] : f_mez(F_.sombraA, B[y * 320 + x], x > rx + 90 ? (x - rx - 90) / 18 * 0.5 : 0))); }
  // lo que va encima del fondo: la roca, la red, las piedras, los pepinos (fijo)
  for (let k = 0; k < G.oi.length; k++) B[G.oi[k]] = G.oc[k];
  // el robot que va y viene con su charco de luz y sus pulsos
  const hay = o.robot !== undefined && o.robot !== null && o.robot !== false;
  let rob = null;
  if (hay) {
    const pr = typeof o.robot === 'number' ? o.robot : fr, pp = Math.min(6.999, pr * 7), j = Math.floor(pp), uu = pp - j, d = 6.5 - j, sc = F_FR.d0 / (d + F_FR.d0);
    const yc = Math.min(174, (F_FRB[j][0] + F_FRB[j][1]) / 2), xr = f_frCab(j, uu), yr = yc - 22 * sc, dir = j % 2 ? 1 : -1;
    rob = [Math.round(xr), Math.round(yr)];
    if (!tenue) { f_charco(R, xr + dir * 6 * sc, yc, 46 * sc, 11 * sc, 0.42); f_haces(R, xr + dir * 10 * sc, yr + 4 * sc, xr + dir * 6 * sc, yc, 40 * sc, 0.16); }
    if (o.sonar) f_pulsos(R, t, xr, yc, sc);
    for (let k = 0; k < 3; k++) { const q = (t * 0.8 + k / 3) % 1; R.pset(Math.round(xr - dir * (20 + q * 30) * sc), Math.round(yc - 2 - q * 4), f_mez(F_.SED[4], B[Math.round(yc - 2 - q * 4) * 320 + Math.round(xr - dir * (20 + q * 30) * sc)] ?? F_.SED[2], q)); }
    c_robot(R, rob[0], rob[1], t, { tipo: 'torpedo', dir, escala: 0.55 * sc });
  }
  // la vida: el granadero, el pez trípode, las estrellas quebradizas, las gambas, el pepino que repta, la nieve
  const dk = tenue ? (c) => f_mez(c, F_.tenue, 0.45) : (c) => f_mez(c, F_.amb, 0.25);
  { const q = (t * 0.03 + 0.3) % 1, x = 360 - q * 420; if (x > -30 && x < 350) f_granadero(R, x, 92 + Math.sin(t * 0.4) * 2, -1, t, (c) => f_mez(c, F_.amb, 0.5)); }
  f_tripode(R, 96, 136, t, dk);
  f_ofiura(R, 150, 160, t, 1, dk); f_ofiura(R, 252, 118, t + 2, 0.7, dk);
  for (let k = 0; k < 3; k++) { const x = [56, 170, 286][k] + Math.round(Math.sin(t * 0.6 + k) * 4), y = [146, 126, 166][k] - (((t * 0.7 + k * 0.37) % 1) < 0.12 ? 2 : 0); f_gamba(R, x, y, k % 2 ? 1 : -1, dk); }
  f_pepino(R, 236 + ((t * 0.6) % 30), 160, t, 1, dk);
  f_nieve(R, t, 44, 0, 180, (x, y) => (y < F_FR.hor ? 0.2 : 0.42), tenue ? 'tenue' : 'focos');
  return { encuadre: 'franjas', camara: 'general', suelo: 150, libre: [20, 270], roca: [rx, ry], sombra: [rx + 10, rx + 106, ry - 4], robot: rob ?? [Math.round(f_frCab(jA, u)), Math.round((F_FRB[jA][0] + F_FRB[jA][1]) / 2)], franjas: F_FRB.map(([a, b]) => [Math.round(a), Math.round(b)]) };
}

// el charco de luz del foco en el fondo: una elipse tramada que aclara el sedimento
function f_charco(R, cx, cy, rx, ry, a) {
  const B = R.buf;
  for (let y = Math.max(0, Math.floor(cy - ry)); y <= Math.min(179, Math.ceil(cy + ry)); y++) for (let x = Math.max(0, Math.floor(cx - rx)); x <= Math.min(319, Math.ceil(cx + rx)); x++) {
    const q = 1 - Math.hypot((x - cx) / rx, (y - cy) / ry); if (q <= 0) continue; const k = a * Math.min(1, q * 1.8); if (k > f_bay(x, y) * 0.1) B[y * 320 + x] = f_mez(B[y * 320 + x], F_.luz, k); }
}

// los dos haces del foco, del robot (x0, y0) al charco (x1, y1) de ancho w: el agua que se aclara
function f_haces(R, x0, y0, x1, y1, w, a) {
  const B = R.buf;
  for (let y = Math.max(0, Math.ceil(y0)); y < Math.min(180, y1); y++) { const q = (y - y0) / Math.max(1, y1 - y0), cx = x0 + (x1 - x0) * q, ww = 1 + w * q;
    for (let x = Math.max(0, Math.floor(cx - ww)); x <= Math.min(319, Math.ceil(cx + ww)); x++) { const d = 1 - Math.abs(x - cx) / ww; if (d > 0 && a * d > f_bay(x, y) * 0.2) B[y * 320 + x] = f_mez(B[y * 320 + x], F_.luz, a * d); } }
}

// los pulsos del sonar: arcos finos que salen hacia los dos lados (hacia el fondo y hacia nosotros) y vuelven más débiles
function f_pulsos(R, t, x, y, sc) {
  for (let k = 0; k < 3; k++) { const q = (t * 0.9 + k / 3) % 1, ida = q < 0.6, r = ida ? q / 0.6 : 1 - (q - 0.6) / 0.4, rx = (12 + r * 90) * sc, ry = (3 + r * 22) * sc, col = ida ? F_.sonar : F_.sonarS;
    if (!ida && (Math.floor(t * 8) + k) % 2) continue;
    for (let a = 0.35; a < Math.PI - 0.35; a += 0.9 / Math.max(rx, 8)) for (const s of [-1, 1]) { const px = Math.round(x + Math.cos(a) * rx), py = Math.round(y + s * Math.sin(a) * ry * (s < 0 ? 0.55 : 1)); if (py > F_FR.hor && py < 180 && !(px > 272 && py < 48)) R.pset(px, py, col); } }
}

// el búfer fijo de las franjas: el agua honda con la bruma, los bultos lejanos, el fondo de sedimento en perspectiva con
// sus ondas, montículos y agujeros; las dos versiones cortadas (clara y oscura) y lo de encima (roca, red, piedras,
// pepinos) en una lista aparte para pintarlo después de las franjas y de la sombra
function f_franjasFijo(R, tenue) {
  const H = F_FR.hor, B = R.buf;
  for (let y = 0; y < H + 4; y++) for (let x = 0; x < 320; x++) { const g = Math.max(0, 1 - (H - y) / 40); R.pset(x, y, h(x, y, 122) > 0.997 ? F_.HONDO[4] : f_tono(F_.HONDO, g * 4.2 + (f_ruido(x / 34, y / 12, 123) - 0.5) * 1.1, x, y)); }
  for (let x = 0; x < 320; x++) { const y0 = Math.round(H - 2 - 5 * f_ruido(x / 30, 0, 124) - 3 * f_ruido(x / 8, 1, 125)); for (let y = y0; y < H + 2; y++) R.pset(x, y, f_mez(B[y * 320 + x], F_.SED[1], 0.4)); }
  // el sedimento: más oscuro y azul lejos, más claro cerca; ondas que se abren con la cercanía y se curvan un poco
  const s1 = R.nuevo(), s2 = R.nuevo();
  for (let y = H; y < 180; y++) { const dd = (y - H) / (180 - H), d = F_FR.F / (y - H + 0.01) - F_FR.d0, p = 1.6 + dd * 5.5;
    for (let x = 0; x < 320; x++) { const n = f_ruido(x / (6 + dd * 8), y / 3, 126), fa = (y + (2 + dd * 3) * Math.sin(x * (0.03 + 0.03 * (1 - dd)) + y * 0.08) + 2 * f_ruido(x / 24, y / 8, 127)) / p, fr = fa - Math.floor(fa);
      let f = 1.0 + dd * 2.4 + (n - 0.5) * 0.8; if (fr < 0.22) f -= 0.75; else if (fr < 0.4) f += 0.55;
      let c = f_tono(F_.SED, f, x, y); const hv = h(x, y, 128); if (hv > 0.992) c = F_.SED[5]; else if (hv > 0.986) c = F_.SED[0];
      if (dd < 0.15) c = f_mez(c, F_.HONDO[4], 0.55 * (1 - dd / 0.15));
      const i = y * 320 + x; B[i] = c;
      // las franjas: la clara (rayado fino claro) y la oscura (rayado fino oscuro), con las ondas aún a la vista
      const ray = ((y * 3 + Math.floor(x / (18 + dd * 30))) % 3 === 0);
      s1[i] = f_tono(F_.SED, f * 0.4 + 3.0 + dd * 1.0 + (ray ? -0.55 : 0), x, y); s2[i] = f_tono(F_.SED, f * 0.4 + 0.2 + dd * 0.4 + (ray ? 0.55 : 0), x, y);
      if (dd < 0.15) { s1[i] = f_mez(s1[i], F_.HONDO[4], 0.5 * (1 - dd / 0.15)); s2[i] = f_mez(s2[i], F_.HONDO[4], 0.5 * (1 - dd / 0.15)); } } }
  // montículos con su agujero (los gusanos) y rastros de pepinos de mar, en las tres versiones
  for (const S of [B, s1, s2]) { const prev = R.usar(S);
    for (let k = 0; k < 26; k++) { const y = Math.round(H + 8 + h(k, 2, 129) * (172 - H - 8)), x = Math.round(h(k, 1, 129) * 316), dd = (y - H) / (180 - H), w = Math.max(1, Math.round(1 + dd * 4));
      for (let i = -w; i <= w; i++) R.pset(x + i, y, S[y * 320 + x + i] === undefined ? F_.SED[3] : f_mez(S[y * 320 + x + i], F_.SED[5], 0.35)); R.pset(x, y, F_.SED[0]); if (dd > 0.4) { R.pset(x + 1, y, F_.SED[0]); R.pset(x, y - 1, F_.SED[4]); } }
    for (let k = 0; k < 40; k++) { const x = 30 + k * 2.4, y = Math.round(164 + Math.sin(k * 0.3) * 3); R.pset(Math.round(x), y, f_mez(S[y * 320 + Math.round(x)], F_.SED[0], 0.4)); }
    R.usar(prev); }
  // lo de encima, en un búfer aparte (0 = vacío) que se convierte en lista
  const ob = R.nuevo(), prev = R.usar(ob);
  f_roca(R, 200, 143, 17, 20, 130); f_roca(R, 188, 144, 7, 6, 135); f_roca(R, 213, 144, 5, 5, 136);
  for (const [x, y, r] of [[60, 112, 4], [88, 124, 6], [130, 104, 3], [262, 132, 5], [40, 156, 6], [292, 100, 3], [226, 168, 4], [168, 112, 3]]) f_roca(R, x, y, r, r * 0.8, 131 + x);
  f_red(R, 76, 112, 110, 126);
  for (const [x, y, s] of [[120, 150, 1.2], [60, 98, 0.6]]) f_pepino(R, x, y, 0, s, (c) => c);
  R.usar(prev);
  if (tenue) for (const S of [B, s1, s2, ob]) for (let i = 0; i < 57600; i++) if (S[i]) S[i] = f_mez(S[i], F_.tenue, 0.42);
  const oi = [], oc = []; for (let i = 0; i < 57600; i++) if (ob[i]) { oi.push(i); oc.push(ob[i]); }
  return { s1, s2, oi: Int32Array.from(oi), oc: Uint32Array.from(oc) };
}

// una roca del fondo (x, y = el pie; rx de ancho y ry de alto): bloque irregular con su luz arriba a la izquierda,
// grietas, manchas de sedimento encima y su sombra pegada
function f_roca(R, x, y, rx, ry, sem) {
  for (let i = -rx - 2; i <= rx + 3; i++) R.pset(x + i, y + 1, F_.SED[0]);
  for (let j = -Math.round(ry); j <= 0; j++) for (let i = -rx; i <= rx; i++) { const u = i / rx, v = j / ry, q = u * u * (v < -0.3 ? 1.3 : 1) + v * v + (f_ruido(i / 3 + sem, j / 3, 132) - 0.5) * 0.5; if (q > 1) continue;
    let c = f_tono(F_.ROCA, 3.2 - u * 1.0 + v * 1.2 + (f_ruido((x + i) / 4, (y + j) / 3, 133) - 0.5) * 1.2, x + i, y + j);
    if (v < -0.55 && f_ruido((x + i) / 3, (y + j) / 2, 134) > 0.5) c = f_tono(F_.SED, 3.6, x + i, y + j);
    if (Math.abs(i - Math.round(Math.sin(j * 0.5 + sem) * 2) - rx * 0.2) < 0.6 && v > -0.8) c = F_.ROCA[0];
    R.pset(x + i, y + j, q > 0.86 && (u > 0 || v > -0.2) ? F_.ROCA[1] : c); }
}

// una red de pesca vieja enganchada en una piedra (de x0, y0 a x1, y1): la malla en rombos que cae, el flotador y el cabo
function f_red(R, x0, y0, x1, y1) {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const u = (x - x0) / (x1 - x0), top = y0 + Math.sin(u * Math.PI) * -3 + Math.abs(u - 0.45) * 8; if (y < top) continue;
    if ((x + y) % 5 === 0 || (x - y + 100) % 5 === 0) R.pset(x, y, (x + y) % 2 ? F_.red : F_.redS); }
  R.disco(x0 + 6, y0 + 1, 2, F_.flotador); R.pset(x0 + 5, y0, F_.blanco);
  for (let k = 0; k < 20; k++) R.pset(x1 + k, y1 + Math.round(Math.sin(k * 0.4) * 1.5) + (k >> 3), k % 3 ? F_.red : F_.redS);
}

// un pepino de mar (una salchicha parda con papilas), que repta despacio si t avanza
function f_pepino(R, x, y, t, s, dk) {
  x = Math.round(x); y = Math.round(y); const L = Math.round(7 * s), o = Math.sin(t * 1.5) > 0 ? 1 : 0;
  for (let i = -L; i <= L; i++) { const w = Math.abs(i) > L - 2 ? 0 : 1; for (let j = -w - (o && Math.abs(i) < 2 ? 1 : 0); j <= w; j++) R.pset(x + i, y + j, dk(j < 0 ? F_.pepinoL : j > 0 ? F_.pepinoS : F_.pepino)); if (i % 3 === 0) R.pset(x + i, y - w - 1, dk(F_.pepinoL)); }
  R.rect(x - L, y + 2, x + L, y + 2, dk(F_.SED[0]));
}

// una estrella quebradiza: el disco pequeño y cinco brazos finos y largos que se ondulan
function f_ofiura(R, x, y, t, s, dk) {
  R.disco(x, y, 1.6 * s, dk(F_.ofiura));
  for (let k = 0; k < 5; k++) { let a = k / 5 * Math.PI * 2 + 0.3, px = x, py = y; const L = 9 * s;
    for (let i = 1; i <= L; i++) { a += Math.sin(t * 1.4 + k * 1.7 + i * 0.35) * 0.09; const nx = px + Math.cos(a), ny = py + Math.sin(a) * 0.55; R.pset(Math.round(nx), Math.round(ny), dk(i % 2 ? F_.ofiura : F_.ofiuraL)); px = nx; py = ny; } }
}

// el pez trípode de pie sobre sus tres aletas largas, quieto de cara a la corriente, que a ratos se mece
function f_tripode(R, x, y, t, dk) {
  const m = Math.round(Math.sin(t * 0.7) * 0.6), cy = y - 10 + m;
  R.linea(x - 4, cy + 2, x - 8, y, dk(F_.pezGL)); R.linea(x + 4, cy + 2, x + 5, y, dk(F_.pezGL)); R.linea(x + 1, cy + 2, x + 1, y, dk(F_.pezGS));
  for (let i = -6; i <= 7; i++) { const w = i < -3 ? 0 : 1; for (let j = -w; j <= w; j++) R.pset(x + i, cy + j, dk(j < 0 ? F_.pezGL : F_.pezG)); }
  R.pset(x + 6, cy - 1, dk(F_.ojo)); R.linea(x + 7, cy - 1, x + 12, cy - 5, dk(F_.pezGS)); R.linea(x + 6, cy - 2, x + 10, cy - 7, dk(F_.pezGS));
  R.rect(x - 9, y + 1, x + 6, y + 1, dk(F_.SED[0]));
}

// A RAS DEL FONDO (franjas cerca): el búfer fijo y lo que se mueve
function f_rasFondo(R, t, o) {
  const tenue = o.luz === 'tenue', F = f_capa(R, 'sj-ras' + (tenue ? 'T' : ''), () => f_rasFijo(R, tenue)), G = F.extra, B = R.buf;
  B.set(F.b);
  const sh = o.sombra === undefined ? 1 : o.sombra === true ? 1 : Math.max(0, Math.min(1, o.sombra));
  if (sh > 0) { const xe = 100 + sh * 220; R.poligono([[98, 142], [320, 150], [320, 159], [104, 163]], (x, y) => (x > xe ? B[y * 320 + x] : f_mez(F_.sombraA, B[y * 320 + x], Math.max(0, (x - 230) / 90) * 0.4 + ((y + Math.round(2 * Math.sin(x * 0.1))) % 7 === 0 ? 0.12 : 0)))); }
  if (o.franjaAtom) for (let y = 155; y < 166; y++) { const x0 = Math.max(0, Math.round(o.franjaAtom[0])), x1 = Math.min(320, Math.round(o.franjaAtom[1])); if (x1 > x0) B.set(G.s1.subarray(y * 320 + x0, y * 320 + x1), y * 320 + x0); }
  for (let k = 0; k < G.oi.length; k++) B[G.oi[k]] = G.oc[k];
  const dk = tenue ? (c) => f_mez(c, F_.tenue, 0.45) : (c) => c;
  // la vida: el cangrejito de la roca, la estrella, el pepino que repta, la gamba, un granadero lejos y la nieve en el haz
  { const q = (t * 0.25) % 1, x = Math.round(70 + Math.sin(q * Math.PI * 2) * 10), y = 106 + Math.round(Math.cos(q * Math.PI * 2) * 3); f_cangrejo(R, x, y, t, 0.8, dk); }
  f_ofiura(R, 236, 168, t, 1.5, dk); f_pepino(R, 150 + ((t * 1.2) % 40), 174, t, 1.6, dk);
  { const x = 284 + Math.round(Math.sin(t * 0.5) * 6), y = 152 - (((t * 0.8) % 1) < 0.15 ? 3 : 0); f_gamba(R, x, y, -1, dk); f_gamba(R, x + 1, y + 1, -1, dk); }
  { const q = (t * 0.035 + 0.1) % 1, x = -30 + q * 400; f_granadero(R, x, 76 + Math.sin(t * 0.5) * 2, 1, t, (c) => f_mez(c, F_.amb, 0.55)); }
  f_nieve(R, t, 50, 0, 180, (x, y) => (y < 120 && Math.abs(y - (20 + x * 0.42)) < 22 && x < 260 ? 0.9 : 0.15), tenue ? 'tenue' : 'focos');
  return { encuadre: 'franjas', camara: 'cerca', suelo: 160, libre: [120, 280], roca: [60, 160], sombra: [100, Math.round(100 + sh * 220), 152] };
}

// el búfer fijo a ras del fondo: el agua con el haz bajo que entra por la izquierda, la bruma, las franjas lejanas, las
// ondas de cerca, la roca grande con su esponja y su anémona (en la lista de encima)
function f_rasFijo(R, tenue) {
  const H = 84, B = R.buf, s1 = R.nuevo();
  for (let y = 0; y < H + 3; y++) for (let x = 0; x < 320; x++) { const g = Math.max(0, 1 - (H - y) / 50), haz = Math.max(0, 1 - Math.abs(y - (20 + x * 0.42)) / 26) * Math.max(0, 1 - x / 260);
    R.pset(x, y, h(x, y, 140) > 0.997 ? F_.HONDO[5] : f_tono(F_.HONDO, g * 4 + haz * 2.4 + (f_ruido(x / 30, y / 10, 141) - 0.5) * 1.0, x, y)); }
  for (let y = H; y < 180; y++) { const dd = (y - H) / (180 - H); for (let x = 0; x < 320; x++) {
    const p = 1.4 + dd * dd * 12, fa = (y + (1 + dd * 5) * Math.sin(x * (0.05 - dd * 0.03) + y * 0.05) + 3 * f_ruido(x / 30, y / 10, 142)) / p, fr = fa - Math.floor(fa), n = f_ruido(x / (5 + dd * 6), y / (2 + dd * 3), 143);
    const lado = 0.9 * Math.max(0, 1 - x / 300);
    let f = 1.0 + dd * 2.0 + lado + (n - 0.5) * 0.8; if (fr < 0.2) f -= 0.8 + dd * 0.4; else if (fr < 0.38) f += 0.6 + dd * 0.3;
    // las franjas lejanas: bandas alternas que se pierden en la bruma
    if (y < 120) { const banda = Math.floor(F_FR.F * 0.55 / (y - H + 3)); f = f * 0.5 + (banda % 2 ? 2.6 : 1.2) * 0.5 + (y % 2 ? -0.2 : 0); }
    let c = f_tono(F_.SED, f, x, y); const hv = h(x, y, 144); if (hv > 0.992) c = F_.SED[5]; else if (hv > 0.985 && dd > 0.3) c = F_.SED[0];
    if (dd < 0.1) c = f_mez(c, F_.HONDO[4], 0.5 * (1 - dd / 0.1));
    B[y * 320 + x] = c; s1[y * 320 + x] = f_tono(F_.SED, f * 0.4 + 2.8 + ((y * 3 + Math.floor(x / 40)) % 3 === 0 ? -0.5 : 0), x, y); } }
  // la roca grande, en su capa: un bloque de basalto con estratos, luz por la izquierda, una esponja y una anémona
  const ob = R.nuevo(), prev = R.usar(ob);
  const P = [[10, 161], [14, 140], [20, 128], [18, 116], [30, 104], [40, 106], [48, 94], [60, 90], [70, 96], [78, 92], [90, 104], [96, 118], [104, 124], [108, 142], [114, 161]];
  R.poligono(P, (x, y) => { const n = f_ruido(x / 6, y / 4, 145), st = (y + 4 * n + x * 0.15) % 9; let f = 3.6 - (x - 12) / 100 * 2.2 - (y - 92) / 68 * 0.6 + (n - 0.5) * 1.3; if (st < 1) f -= 1.2; else if (st < 2) f += 0.5; return f_tono(F_.ROCA, f, x, y); });
  for (let i = 0; i + 1 < P.length; i++) { R.linea(P[i][0], P[i][1], P[i + 1][0], P[i + 1][1], i < 8 ? F_.ROCA[4] : F_.ROCA[1]); }
  for (const [a, b] of [[[48, 94], [56, 120]], [[30, 104], [36, 126]], [[78, 92], [74, 118]], [[56, 120], [74, 118]], [[36, 126], [56, 120]], [[74, 118], [96, 130]]]) { R.linea(a[0], a[1], b[0], b[1], F_.ROCA[1]); R.linea(a[0] - 1, a[1], b[0] - 1, b[1], F_.ROCA[3]); }
  f_roca(R, 120, 161, 9, 8, 147); f_roca(R, 6, 162, 6, 5, 148);
  for (let x = 20; x < 100; x++) { const yt = 94 + Math.abs(x - 62) * 0.3; if (f_ruido(x / 3, 0, 146) > 0.45) R.pset(x, Math.round(yt) + 1, F_.SED[4]); }
  f_esponja2(R, 34, 112, 4, F_.espN); f_esponja2(R, 92, 128, 3, F_.espA); f_anemona(R, 60, 96, 0, (c) => c); f_coralBlando(R, 24, 140);
  for (let x = 6; x < 118; x++) { R.pset(x, 161, F_.SED[0]); if (x > 10 && x < 112) R.pset(x, 162, F_.SED[1]); }
  R.usar(prev);
  if (tenue) for (const S of [B, s1, ob]) for (let i = 0; i < 57600; i++) if (S[i]) S[i] = f_mez(S[i], F_.tenue, 0.42);
  const oi = [], oc = []; for (let i = 0; i < 57600; i++) if (ob[i]) { oi.push(i); oc.push(ob[i]); }
  return { s1, oi: Int32Array.from(oi), oc: Uint32Array.from(oc) };
}

// una esponja de colores (un bulto con su luz y sus ósculos oscuros) en (x, y)
function f_esponja2(R, x, y, r, col) {
  R.disco(x, y + 1, r, f_mez(col, F_.amb, 0.5)); R.disco(x, y, r, col); R.disco(x - 1, y - 1, Math.max(1, r - 2), f_mez(col, F_.blanco, 0.3)); R.pset(x, y - r + 1, F_.amb); if (r > 2) R.pset(x + 1, y, f_mez(col, F_.amb, 0.6));
}

// un cangrejito rojo que anda de lado (las patas que se mueven, las pinzas)
function f_cangrejo(R, x, y, t, s, dk) {
  x = Math.round(x); y = Math.round(y); const p = Math.sin(t * 8) > 0 ? 1 : 0, S = Math.max(1, Math.round(s * 2));
  for (let i = -S - 1; i <= S + 1; i++) R.pset(x + i, y, dk(F_.cang)); for (let i = -S; i <= S; i++) R.pset(x + i, y - 1, dk(F_.cangL));
  for (const d of [-1, 1]) { for (let k = 0; k < 3; k++) R.pset(x + d * (S + 1 + k % 2), y + 1 + (k === 1 ? p : 1 - p), dk(F_.cangS)); R.pset(x + d * (S + 2), y - 2, dk(F_.cang)); R.pset(x + d * (S + 3), y - 2, dk(F_.cangL)); }
  R.pset(x - 1, y - 2, dk(F_.amb)); R.pset(x + 1, y - 2, dk(F_.amb));
}

// un alga roja (una cinta que ondea) desde (x, y) hacia arriba, de largo L
function f_algaRoja(R, x, y, L, t, k, dk) { let px = x, py = y; for (let i = 1; i <= L; i++) { const nx = x + Math.sin(t * 1.2 + k + i * 0.3) * i * 0.12, ny = y - i; R.linea(Math.round(px), Math.round(py), Math.round(nx), Math.round(ny), dk(i > L - 2 ? F_.algaL : i % 3 ? F_.alga : F_.algaS)); px = nx; py = ny; } }

// LA CESTA DE DRAGADO de 1981: una jaula de acero oxidado (caja con su malla de anillas), medio volcada (ang), con la
// boca a la derecha y sus brazos hasta la argolla, la cadena rota que cae al fondo, sedimento y una esponja amarilla
// dentro, algas rojas en los barrotes; s = la escala (1: unos 44 × 30 px); cx, cy = su centro. Devuelve { caja, cadena, boca }
function f_cesta(R, cx, cy, s, ang, sem, suelo) {
  const L = 34, Hh = 15, W = 17, kx = 0.42, ky = 0.3, ca = Math.cos(ang), sa = Math.sin(ang);
  const P = (u, v, w) => { const X = u + w * kx - (L + W * kx) / 2, Y = -v - w * ky + (Hh + W * ky) / 2; return [cx + (X * ca - Y * sa) * s, cy + (X * sa + Y * ca) * s]; };
  const quad = (a, b, c, d) => [a, b, c, d];
  const oxi = (x, y, f) => f_tono(F_.OXI, f + (f_ruido(x / (2 * s), y / (2 * s), sem) - 0.5) * 1.2, x, y);
  // el interior a oscuras, la cara de atrás con su malla apagada, el sedimento y la esponja de dentro
  const sil = [P(0, 0, 0), P(L, 0, 0), P(L, 0, W), P(L, Hh, W), P(0, Hh, W), P(0, Hh, 0)];
  R.poligono(sil, (x, y) => f_tono(F_.OXI, 0.15 + (h(x, y, sem) > 0.9 ? 0.6 : 0), x, y));
  f_malla(R, P, [0, L], [0, Hh], (a, b) => [a, b, W], s, 1.1, sem);
  R.poligono([P(0, 0, 0), P(L, 0, 0), P(L, 0, W), P(L, 5, W), P(20, 7, W * 0.5), P(0, 4, 0)], (x, y) => f_tono(F_.SED, 2.4 + (h(x, y, 147) - 0.5), x, y));
  { const [ex, ey] = P(L * 0.72, 4, W * 0.5); R.disco(ex, ey, 3.2 * s, F_.espA); R.disco(ex - s, ey - s, 2 * s, F_.espAL); R.pset(Math.round(ex), Math.round(ey - 2.6 * s), F_.amb); if (s > 2) { R.disco(ex + 3 * s, ey + s, 2 * s, F_.espA); R.pset(Math.round(ex + 3 * s), Math.round(ey - 0.5 * s), F_.amb); } }
  // la malla de la cara de delante y de arriba (anillas que dejan ver dentro)
  f_malla(R, P, [0, L], [0, Hh], (a, b) => [a, b, 0], s, 2.6, sem + 1);
  f_malla(R, P, [0, L], [0, W], (a, b) => [a, Hh, b], s, 2.2, sem + 2);
  // los barrotes: las aristas de la caja (gruesas, con su luz arriba) y el marco pesado de la boca
  const barra = (a, b, g, f0) => { const dx = b[0] - a[0], dy = b[1] - a[1], n = Math.max(1, Math.ceil(Math.hypot(dx, dy))); for (let i = 0; i <= n; i++) { const x = a[0] + dx * i / n, y = a[1] + dy * i / n; for (let j = -g; j <= g; j++) for (let k = -g; k <= g; k++) if (j * j + k * k <= g * g + 0.5) R.pset(Math.round(x + j), Math.round(y + k), oxi(Math.round(x + j), Math.round(y + k), f0 - k * 0.7 / Math.max(1, g) - j * 0.2)); } };
  const g1 = Math.max(1, Math.round(0.7 * s)), g2 = Math.max(1, Math.round(1.1 * s));
  for (const [a, b] of [[[0, Hh, W], [L, Hh, W]], [[0, Hh, 0], [0, Hh, W]], [[0, 0, 0], [0, Hh, 0]]]) barra(P(...a), P(...b), g1, 2.6);
  for (const [a, b] of [[[0, 0, 0], [L, 0, 0]], [[0, Hh, 0], [L, Hh, 0]], [[L * 0.5, 0, 0], [L * 0.5, Hh, 0]]]) barra(P(...a), P(...b), g1, 3);
  for (const [a, b] of [[[L, 0, 0], [L, Hh, 0]], [[L, Hh, 0], [L, Hh, W]], [[L, 0, W], [L, Hh, W]], [[L, 0, 0], [L, 0, W]]]) barra(P(...a), P(...b), g2, 3.4);
  // los brazos de la boca hasta la argolla, y la cadena rota que cae al fondo
  const arg = P(L + 13, Hh * 0.5, W * 0.5); for (const c of [[L, Hh, 0], [L, 0, 0], [L, Hh, W]]) barra(P(...c), arg, g1, 2.8);
  R.anillo(arg[0], arg[1], 2.2 * s, F_.OXI[1]); R.anillo(arg[0], arg[1] - 0.5, 2.2 * s, F_.OXI[4]);
  let px = arg[0] + 2 * s, py = arg[1] + 2 * s; const fin = [arg[0] + 30 * s, suelo]; let k = 0;
  while (k < 40) { const dx = fin[0] - px, dy = fin[1] - py, d = Math.hypot(dx, dy); if (d < 4 * s) break; const st = Math.min(d, 3.2 * s), nx = px + dx / d * st, ny = Math.min(suelo, py + dy / d * st + (py < suelo - 2 ? 1.2 * s : 0)); f_eslabon(R, (px + nx) / 2, (py + ny) / 2, 1.7 * s, k % 2, false); px = nx; py = ny; k++; }
  for (let i = 0; i < 4; i++) f_eslabon(R, px + (i + 0.5) * 3.2 * s, suelo, 1.7 * s, (k + i) % 2, i === 3);
  // las algas rojas sobre los barrotes de arriba y el sedimento que la entierra por abajo
  for (let i = 0; i < 5; i++) { const [ax, ay] = P(4 + i * 7, Hh, i % 2 ? W : 0); R.pset(Math.round(ax), Math.round(ay) - 1, F_.alga); R.pset(Math.round(ax) + 1, Math.round(ay) - 2, F_.algaL); if (s > 2) R.linea(Math.round(ax), Math.round(ay) - 1, Math.round(ax + s), Math.round(ay - 3 * s), F_.alga); }
  const xs = sil.map((p) => p[0]), ys = sil.map((p) => p[1]);
  return { caja: [Math.round(Math.min(...xs)), Math.round(Math.min(...ys)), Math.round(Math.max(...xs)), Math.round(Math.max(...ys))], cadena: [Math.round(px + 3.2 * s * 3.5), Math.round(suelo)], boca: P(L, Hh * 0.5, W * 0.5).map(Math.round), P };
}

// la malla de anillas de una cara de la cesta (la cara va de u0 a u1 y de v0 a v1 por la función cara(a, b) → [u, v, w])
function f_malla(R, P, [a0, a1], [b0, b1], cara, s, f0, sem) {
  const paso = 2.6, r = 0.75 * s;
  for (let a = a0 + paso * 0.5; a < a1; a += paso) for (let b = b0 + paso * 0.5; b < b1; b += paso) { const [x, y] = P(...cara(a, b)), X = Math.round(x), Y = Math.round(y), hv = h(X, Y, sem);
    if (hv > 0.94) continue;   // una anilla que falta
    if (s < 2) { R.pset(X, Y - 1, f_tono(F_.OXI, f0 + 1, X, Y)); R.pset(X - 1, Y, f_tono(F_.OXI, f0, X, Y)); R.pset(X + 1, Y, f_tono(F_.OXI, f0 - 0.5, X, Y)); R.pset(X, Y + 1, f_tono(F_.OXI, f0 - 0.8, X, Y)); }
    else { R.anillo(x, y, r + 0.6, f_tono(F_.OXI, f0 - 0.6, X, Y)); R.anillo(x - 0.4, y - 0.5, r, f_tono(F_.OXI, f0 + 0.9, X, Y)); } }
}

// un eslabón de cadena oxidado (de canto o de frente según k), en (x, y); roto: abierto
function f_eslabon(R, x, y, r, k, roto) {
  x = Math.round(x); y = Math.round(y); const rr = Math.max(1, Math.round(r));
  if (k) { R.rect(x - rr, y - 1, x + rr, y, F_.OXI[3]); R.rect(x - rr, y, x + rr, y, F_.OXI[1]); return; }
  for (let i = -rr - 1; i <= rr + 1; i++) for (let j = -rr; j <= rr; j++) { const q = (i / (rr + 1.2)) ** 2 + (j / (rr + 0.4)) ** 2; if (q > 1 || q < 0.35) continue; if (roto && i > rr - 1 && j < 0) continue; R.pset(x + i, y + j, j < 0 ? F_.OXI[4] : j > 0 ? F_.OXI[1] : F_.OXI[3]); }
}

// A 200 m (somero general): el búfer fijo y la vida
function f_somero(R, t, o) {
  const tenue = o.luz === 'tenue', F = f_capa(R, 'sj-somero' + (tenue ? 'T' : ''), () => f_someroFijo(R, tenue)), G = F.extra, B = R.buf;
  B.set(F.b);
  f_rayos(R, t, 0, 120, 5, tenue ? 0.1 : 0.2, -40);
  const dk = tenue ? (c) => f_mez(c, F_.tenue, 0.4) : (c) => c, dkL = (c) => dk(f_mez(c, F_.someroL, 0.35));
  // la vida: las gorgonias que se mecen, las algas, el banco de tres colas, el mero, el pez león, los cangrejos
  f_gorgonia(R, 44, 150, t, 20, dk, F_.gorgM); f_gorgonia(R, 250, 146, t + 1, 16, dk, F_.gorgA); f_gorgonia(R, 120, 128, t + 2, 10, dkL, F_.gorgM); f_gorgonia(R, 292, 124, t + 3, 9, dkL, F_.gorgA);
  for (const [x, y, k] of [[92, 156, 0], [96, 157, 1], [210, 158, 2], [214, 159, 3], [140, 132, 4]]) f_algaRoja(R, x, y, 7 + (k % 2) * 3, t, k, dk);
  { const cx = 90 + 30 * Math.sin(t * 0.3), cy = 108 + 6 * Math.sin(t * 0.5), d = Math.cos(t * 0.3) >= 0 ? 1 : -1;
    for (let k = 0; k < 16; k++) { const x = Math.round(cx + (h(k, 1, 150) - 0.5) * 50 + Math.sin(t * 1.5 + k) * 2), y = Math.round(cy + (h(k, 2, 150) - 0.5) * 18 + Math.sin(t * 2 + k) * 1.5); R.pset(x, y, dk(F_.antias)); R.pset(x - d, y, dk(F_.antias)); R.pset(x - 2 * d, y, dk(F_.antiasL)); R.pset(x + d, y, dk(F_.florC)); } }
  f_mero(R, 214 + Math.sin(t * 0.25) * 6, 120 + Math.sin(t * 0.6) * 1.5, Math.cos(t * 0.25) > 0 ? -1 : 1, t, dk);
  f_leon(R, 70, 132 + Math.sin(t * 0.8), 1, t, dk);
  f_cangrejo(R, 158 + Math.sin(t * 0.4) * 4, 125, t, 0.8, dk); f_cangrejo(R, 196 + Math.sin(t * 0.3 + 1) * 6, 155, t, 0.7, dk);
  f_nieve(R, t, 40, 0, 180, () => 0.8, tenue ? 'tenue' : 'focos');
  // el ROV de la Armada que pasa con su foco
  let rov = null;
  if (o.rov) { const q = typeof o.rov === 'number' ? o.rov : (t * 0.05) % 1, x = -50 + q * 420, y = 74 + Math.sin(t * 0.7) * 2; rov = [Math.round(x), Math.round(y)];
    if (!tenue) { f_haces(R, x + 4, y + 10, x + 14, 150, 26, 0.14); f_charco(R, x + 14, 152, 40, 9, 0.3); }
    c_robot(R, rov[0], rov[1], t, { tipo: 'rov', dir: 1, escala: 0.9 }); }
  return { encuadre: 'somero', camara: 'general', suelo: 156, libre: [20, 140], cesta: G.cesta, cestaCaja: G.caja, cadena: G.cadena, rov: rov ?? [-50, 74] };
}

// el búfer fijo de los 200 m: el agua todavía azul con su luz, la bruma, el fondo de roca con manchas de arena, las rocas
// con algas rojas, las esponjas de barril, LA CESTA DE DRAGADO medio volcada y medio enterrada con su cadena rota
function f_someroFijo(R, tenue) {
  const H = 96, B = R.buf;
  for (let y = 0; y < H + 4; y++) for (let x = 0; x < 320; x++) R.pset(x, y, h(x, y, 151) > 0.995 ? F_.nieveL : f_tono(F_.SOMERO, (1 - y / H) * 4.6 + (f_ruido(x / 34, y / 12, 152) - 0.5) * 1.1, x, y));
  // las crestas de roca lejanas en la bruma
  for (const [base, amp, mez, k] of [[90, 10, 0.75, 153], [100, 8, 0.55, 154]]) for (let x = 0; x < 320; x++) { const y0 = Math.round(base - amp * f_ruido(x / 22, 0, k) - 4 * f_ruido(x / 7, 1, k)); for (let y = y0; y < H + 6; y++) R.pset(x, y, f_mez(f_tono(F_.ROCA, 2.4 - (y - y0) * 0.05 + (f_ruido(x / 4, y / 3, k) - 0.5), x, y), F_.SOMERO[1], mez)); }
  // el fondo: roca con grietas y manchas de arena clara con ondas
  for (let y = H; y < 180; y++) { const dd = (y - H) / (180 - H); for (let x = 0; x < 320; x++) { const n = f_ruido(x / (8 + dd * 8), y / (4 + dd * 3), 155), arena = f_ruido(x / 40, y / 14, 156) > 0.52;
    let c; if (arena) { const fa = (y + 2 * Math.sin(x * 0.07)) / (2 + dd * 4), fr = fa - Math.floor(fa); c = f_tono(F_.ARENA2, 1.6 + dd * 1.6 + (fr < 0.25 ? -0.6 : fr < 0.45 ? 0.5 : 0) + (n - 0.5) * 0.6, x, y); }
    else { const nb = f_ruido(x / (8 + dd * 8), (y - 2) / (4 + dd * 3), 155); c = f_tono(F_.ROCA, 2.4 + dd * 1.6 + (n - 0.5) * 1.4 + (nb - n) * 6, x, y); if (n > 0.76) c = F_.ROCA[1]; }
    if (dd < 0.12) c = f_mez(c, F_.SOMERO[1], 0.55 * (1 - dd / 0.12));
    B[y * 320 + x] = c; } }
  // las rocas con algas rojas encima y las esponjas de barril
  for (const [x, y, rx, ry] of [[30, 158, 22, 16], [274, 154, 24, 18], [122, 132, 12, 9], [292, 126, 10, 8], [64, 118, 9, 7]]) { f_roca(R, x, y, rx, ry, 157 + x); for (let i = -rx + 3; i < rx - 2; i += 3) { const yy = y - Math.round(ry * Math.sqrt(Math.max(0, 1 - (i / rx) ** 2))) + 1; R.pset(x + i, yy, F_.alga); R.pset(x + i + 1, yy - 1, F_.algaL); } }
  for (const [x, y, s] of [[96, 146, 1.2], [232, 136, 1], [166, 112, 0.6], [16, 128, 0.8]]) f_barril(R, x, y, s);
  const c = f_cesta(R, 170, 140, 1.05, -0.24, 158, 156);
  // el sedimento que entierra la esquina de abajo de la cesta
  R.poligono([[150, 156], [176, 147], [200, 150], [214, 158], [150, 158]], (x, y) => f_tono(F_.ARENA2, 2.4 - (y - 147) * 0.1 + (h(x, y, 159) - 0.5) * 0.6, x, y));
  if (tenue) for (let i = 0; i < 57600; i++) B[i] = f_mez(B[i], F_.tenue, 0.4);
  return { cesta: [170, 140], caja: c.caja, cadena: c.cadena };
}

// una esponja de barril (un tonel pardo naranja con su boca oscura y estrías) de pie en (x, y)
function f_barril(R, x, y, s) {
  const H = Math.round(14 * s), W = Math.round(7 * s);
  for (let j = 0; j < H; j++) { const w = Math.round(W * (0.8 + 0.25 * Math.sin(j / H * Math.PI))); for (let i = -w; i <= w; i++) R.pset(x + i, y - j, f_tono(F_.BARRIL, 2.4 - i / w * 1.2 + ((j + (i & 1)) % 3 === 0 ? -0.6 : 0), x + i, y - j)); }
  const wb = Math.round(W * 0.8); for (let i = -wb + 1; i < wb; i++) { R.pset(x + i, y - H, F_.BARRIL[0]); R.pset(x + i, y - H - 1, F_.BARRIL[3]); } R.pset(x - wb, y - H, F_.BARRIL[3]); R.pset(x + wb, y - H, F_.BARRIL[3]);
}

// un mero grande (pardo con manchas, labios gruesos) que vigila moviendo las aletas
function f_mero(R, x, y, dir, t, dk) {
  x = Math.round(x); y = Math.round(y); const F = (i) => x + dir * i, b = Math.sin(t * 3) > 0 ? 1 : 0;
  for (let i = -11; i <= 11; i++) { const w = Math.round(5 * Math.sin(Math.PI * (i + 12) / 24) + 0.5); for (let j = -w; j <= w; j++) { const mancha = h(Math.round((i + 20) / 2), Math.round((j + 10) / 2), 160) > 0.62; R.pset(F(i), y + j, dk(j < -w + 2 ? F_.meroL : j > w - 2 ? F_.meroS : mancha ? F_.meroS : F_.mero)); } }
  R.pset(F(8), y - 2, dk(F_.ojo)); R.pset(F(8), y - 1, dk(F_.amb)); R.rect(Math.min(F(10), F(12)), y + 1, Math.max(F(10), F(12)), y + 2, dk(F_.meroL));
  for (let j = -4; j <= 4; j++) R.pset(F(-12 - (Math.abs(j) > 2 ? 1 : 0) - b), y + j, dk(F_.meroS));
  R.linea(F(-2), y - 5, F(4), y - 6, dk(F_.meroS)); R.linea(F(2), y + 3, F(-1), y + 6 + b, dk(F_.meroL));
}

// un pez león (rayas pardas y blancas, las aletas en abanico con sus espinas)
function f_leon(R, x, y, dir, t, dk) {
  x = Math.round(x); y = Math.round(y); const F = (i) => x + dir * i, a = Math.sin(t * 1.4) * 0.15;
  for (let k = 0; k < 7; k++) { const an = -Math.PI / 2 - 0.9 + k * 0.3 + a; R.linea(x, y, Math.round(x + Math.cos(an) * 8 * dir), Math.round(y + Math.sin(an) * 7), dk(k % 2 ? F_.leonB : F_.leon)); }
  for (let k = 0; k < 5; k++) { const an = Math.PI / 2 - 0.6 + k * 0.3 - a; R.linea(F(1), y + 1, Math.round(F(1) + Math.cos(an) * 7 * dir), Math.round(y + 1 + Math.sin(an) * 5), dk(k % 2 ? F_.leonB : F_.leon)); }
  for (let i = -5; i <= 5; i++) for (let j = -2; j <= 2; j++) if (Math.abs(j) < 2 || Math.abs(i) < 4) R.pset(F(i), y + j, dk((i + 6) % 3 === 0 ? F_.leonB : F_.leon));
  R.pset(F(4), y - 1, dk(F_.amb)); R.pset(F(-6), y, dk(F_.leonB)); R.pset(F(-7), y - 1, dk(F_.leon)); R.pset(F(-7), y + 1, dk(F_.leon));
}

// LA CESTA DE CERCA: el búfer fijo, el cangrejo que sale y entra, el pez que asoma, las algas, la luz
function f_cestaCerca(R, t, o) {
  const tenue = o.luz === 'tenue', F = f_capa(R, 'sj-cesta' + (tenue ? 'T' : ''), () => f_cestaFijo(R, tenue)), G = F.extra, B = R.buf;
  B.set(F.b);
  f_rayos(R, t, 0, 100, 4, tenue ? 0.1 : 0.22, 20);
  const dk = tenue ? (c) => f_mez(c, F_.tenue, 0.4) : (c) => c;
  // el pez que asoma por detrás de la cesta (y se esconde), y el cangrejo que sale por la malla y vuelve
  { const q = (t * 0.18) % 1, sale = q < 0.5 ? Math.sin(q / 0.5 * Math.PI) : 0, x = 246 + sale * 18; if (sale > 0.05) { R.recorte([240, 0, 319, 179]); f_mero(R, x, 104, 1, t, (c) => dk(f_mez(c, F_.someroL, 0.15))); R.recorte(null); } }
  { const q = (t * 0.15) % 1, u = q < 0.45 ? q / 0.45 : q < 0.55 ? 1 : 1 - (q - 0.55) / 0.45, [x0, y0] = G.salida, x = x0 + u * 26, y = y0 + u * 24 - Math.sin(u * Math.PI) * 6; f_cangrejo(R, x, y, t, 2, dk); }
  for (const [x, y, k] of [[118, 70, 0], [150, 66, 1], [204, 68, 2], [228, 76, 3]]) f_algaRoja(R, x, y, 6 + (k % 2) * 3, t, k, dk);
  { const cx = 120 + 70 * Math.sin(t * 0.21), cy = 46 + 8 * Math.sin(t * 0.37), d = Math.cos(t * 0.21) >= 0 ? 1 : -1;   // un banco de tres colas rosadas
    for (let k = 0; k < 14; k++) { const x = Math.round(cx + (h(k, 1, 169) - 0.5) * 46 + Math.sin(t * 1.5 + k) * 2), y = Math.round(cy + (h(k, 2, 169) - 0.5) * 16 + Math.sin(t * 2 + k) * 1.5); if (x > 268 && y < 50) continue; R.pset(x, y, dk(F_.antias)); R.pset(x - d, y, dk(F_.antias)); R.pset(x - 2 * d, y, dk(F_.antiasL)); R.pset(x + d, y, dk(F_.florC)); } }
  f_gorgonia(R, 300, 166, t, 22, dk, F_.gorgM); f_gorgonia(R, 64, 150, t + 1, 12, dk, F_.gorgA);
  f_nieve(R, t, 40, 0, 180, () => 0.9, tenue ? 'tenue' : 'focos');
  return { encuadre: 'somero', camara: 'cerca', suelo: 160, libre: [20, 90], cesta: [168, 116], cestaCaja: G.caja, cadena: G.cadena };
}

// el búfer fijo de la cesta de cerca: el azul que sube hacia la luz, la roca de detrás a la derecha, el fondo, la cesta a
// escala 3 medio enterrada y su cadena rota por delante
function f_cestaFijo(R, tenue) {
  const H = 118, B = R.buf;
  for (let y = 0; y < H + 4; y++) for (let x = 0; x < 320; x++) R.pset(x, y, h(x, y, 161) > 0.995 ? F_.nieveL : f_tono(F_.SOMERO, (1 - y / H) * 5 + 0.4 + (f_ruido(x / 30, y / 10, 162) - 0.5) * 1.1, x, y));
  // la roca grande de detrás, a la derecha, con su luz arriba
  R.poligono([[200, 122], [214, 78], [240, 58], [270, 52], [300, 60], [320, 70], [320, 124]], (x, y) => { const n = f_ruido(x / 7, y / 5, 163); return f_mez(f_tono(F_.ROCA, 3.4 - (y - 52) / 70 * 1.8 + (n - 0.5) * 1.6 - (n > 0.74 ? 1.2 : 0), x, y), F_.SOMERO[2], 0.3); });
  R.linea(214, 78, 240, 58, F_.ROCA[5]); R.linea(240, 58, 270, 52, F_.ROCA[5]); R.linea(270, 52, 300, 60, F_.ROCA[4]);
  for (const [x, y, s] of [[262, 62, 1], [300, 68, 0.8]]) f_barril(R, x, y, s);
  for (let y = H; y < 180; y++) { const dd = (y - H) / (180 - H); for (let x = 0; x < 320; x++) { const fa = (y + 3 * Math.sin(x * 0.04 + y * 0.03)) / (2.4 + dd * 7), fr = fa - Math.floor(fa), n = f_ruido(x / 9, y / 4, 164);
    let c = f_tono(F_.ARENA2, 1.4 + dd * 2 + (fr < 0.22 ? -0.7 : fr < 0.42 ? 0.6 : 0) + (n - 0.5) * 0.7, x, y); if (n > 0.76) c = f_tono(F_.ROCA, 2, x, y); if (h(x, y, 165) > 0.99) c = F_.blanco;
    if (dd < 0.1) c = f_mez(c, F_.SOMERO[1], 0.5 * (1 - dd / 0.1)); B[y * 320 + x] = c; } }
  f_roca(R, 40, 140, 16, 12, 166);
  const c = f_cesta(R, 166, 116, 3.1, -0.2, 167, 170);
  R.poligono([[96, 168], [140, 150], [190, 156], [236, 162], [250, 172], [96, 172]], (x, y) => f_tono(F_.ARENA2, 2.6 - (y - 150) * 0.06 + (h(x, y, 168) - 0.5) * 0.6, x, y));
  if (tenue) for (let i = 0; i < 57600; i++) B[i] = f_mez(B[i], F_.tenue, 0.4);
  const [sx, sy] = c.P(26, 15, 6);
  return { caja: c.caja, cadena: c.cadena, salida: [Math.round(sx), Math.round(sy)] };
}

// buque(R, t, o): LOS BARCOS DE LA BÚSQUEDA (1981 y 2015), en el Caribe frente a Cartagena. o.luz 'dia' | 'atardecer' |
// 'noche' (por omisión: 'dia' en 'sumergible', 'atardecer' en 'cubierta', 'noche' en 'pantallas'; en los exteriores
// cambia el cielo, el mar, el tono de todo y, de noche, enciende ventanas y luces). Todo a la escala del chibi (una puerta,
// 1,3 chibis; el robot, tres chibis y medio de largo). Lo de arriba queda tranquilo: nada en la barra del año (x 20–170,
// y 0–20) ni en la esquina de Atom (x 278–318, y 4–44): ni nubes ni pájaros pasan por ahí.
// o.encuadre:
//   'sumergible' (por omisión): 1981, EL BARCO DE INVESTIGACIÓN de los ochenta, de costado desde el agua, con la popa a la
//     derecha: casco blanco con la franja azul, la obra viva roja, ojos de buey, defensas de neumático, chorretones de
//     óxido bajo los imbornales; a la izquierda la superestructura de dos alturas (puerta de 34 px con su ventanuco y sus
//     palancas, ventanas con reflejos, el puente con un timonel en silueta, el palo con el radar que gira, antenas, la
//     bandera de cortesía de Colombia que ondea, la chimenea blanca con la franja azul que echa humo); en la cubierta de
//     popa el chigre (su tambor gira mientras baja el cable), el puesto de mando de la grúa con sus palancas, cajas y un
//     rollo de cabo, la GRÚA amarilla con su pluma, el cilindro y la roldana, y en la popa el asta con su banderín. Fuera
//     de la popa, colgando del cable, EL SUMERGIBLE BLANCO (c_robot 'sub1981'); o.baja 0–1: de colgando a la altura de la
//     cubierta a entrar en el agua (la parte sumergida se ve azulada, con espuma, salpicaduras y anillos). Vida: el mar
//     con olas y el brillo del sol, la espuma en la flotación, nubes de tres tonos a tres velocidades, gaviotas y una fila
//     de pelícanos a ras del agua, una neumática con dos buceadores naranjas que se mece junto al sumergible, manchas de
//     sargazo y, delante a la izquierda, una boya naranja con su banderín que se mece.
//     Cámara 'general': suelo y 116 (la cubierta de popa; la borda con su barandilla, por delante de las piernas, la
//     repinta buqueDelante); libre x 116–180 (el gruista, en x ≈ 160, junto al puesto de mando de la grúa: palancas en
//     grua [178, 99]); la puerta en x 70–84 (y 82–116); la roldana de la pluma en (268, 47); el sol en (150, 34);
//     horizonte y 92; flotación y 136.
//     Cámara 'cerca': EL SUMERGIBLE BAJO EL AGUA (otra composición): en el azul que se oscurece hacia abajo, con rayos de
//     luz que se mueven, nieve marina, burbujas, un banco de peces, dos jureles, una tortuga carey que rema y una medusa que
//     late, todos por detrás; el sumergible grande (casco
//     blanco azulado con juntas y remaches, la franja azul, la torreta naranja con su escotilla y su destello, el cable
//     que sube y se mece, los dos focos con sus haces hacia la izquierda, el brazo plegado, la cesta, los patines amarillos
//     y la hélice en tobera que gira) y su OJO DE BUEY grande (ojo [150, 96, 22]): dentro, la esfera en penumbra cálida
//     con su lámpara y el cuadro de instrumentos con luces que parpadean. LA ESCENA pinta a los dos chibis dentro con
//     R.recorte([128, 74, 172, 118]) (pies en y 118, x ≈ 130 y 150: asoman cabeza y hombros) y quita el recorte; después
//     buqueDelante repinta el canto del ojo (los picos del cuadrado que sobran, el aro de acero con sus pernos y el
//     reflejo del cristal), así que las figuras quedan dentro del círculo.
//   'cubierta': 27 DE NOVIEMBRE DE 2015, LA CUBIERTA DE POPA DEL BUQUE GRIS DE LA ARMADA COLOMBIANA al atardecer: el sol
//     que se pone en el mar (su reguero de brillos), nubes moradas con el canto naranja, la costa de Cartagena en
//     silueta a la derecha (las torres de Bocagrande con ventanitas que se encienden y el cerro de la Popa), pelícanos y
//     una fragata que planea; la
//     borda gris con la barandilla, salvavidas naranjas y la abertura de popa con su cadena amarilla y negra; la cubierta
//     de acero antideslizante en perspectiva (juntas, cáncamos, manchas de óxido, las rayas amarillas de la zona de
//     maniobra, cables); a la izquierda el contenedor-laboratorio (chapa ondulada, el aire acondicionado con su ventilador
//     que gira, la puerta abierta con pantallas azules dentro) con el número del buque (solo cifras); a la derecha el
//     chigre con su tambor de cable y el asta con la bandera de Colombia que ondea; delante, la escotilla con sus trincas y
//     el umbilical naranja enrollado; el SOPORTE del robot (dos cunas de goma sobre un bastidor gris, con su sombra) y el
//     PÓRTICO gris de popa (rayas de peligro al pie, la carga «10» en la viga, el motón) con sus cilindros: gris, para que
//     el robot amarillo se lea. o.robot 0–1: de 0 a 0,4 el
//     ROBOT TORPEDO (c_robot) sube del mar por detrás de la popa chorreando; de 0,4 a 0,75 el pórtico bascula hacia
//     dentro y lo trae sobre la cubierta; de 0,75 a 1 baja y se posa en su soporte (con 1, ya en la cuna, goteando, con
//     su charco). Sin o.robot, el robot está en el soporte. Cámara 'general': suelo y 156; el soporte en x 124–216
//     (cunas en y 140; robot posado en [170, 132]); libre x 30–112 y 222–270; el contenedor x 0–46 (puerta 30–44); el
//     chigre x 248–308; la escotilla x 246–306 (y 160–179); el sol en (66, 77); horizonte y 88. Cámara 'cerca': EL ROBOT EN
//     SU SOPORTE (otra composición, la cámara baja y de lado: el sol en el centro sobre una gaviota posada, la pata gris del
//     pórtico a la derecha): el robot a escala 1,25 llena el
//     centro (x 106–218, y 115–133) con la luz del atardecer en su lomo amarillo, los paneles del sonar, la antena, el agua
//     que gotea y su sombra; a la izquierda una caja de transporte con el portátil abierto (en la pantalla, el sonar en
//     cascada) y su cable hasta el morro del robot, un termo y una taza que humea; a la derecha un maletín naranja y una
//     manguera enrollada; pisadas mojadas; una gaviota posada en la borda que gira la cabeza. Técnicos chibi: suelo y 162,
//     x 60–100 y 222–290.
//   'pantallas': LA SALA DE PANTALLAS (2015, de noche): mamparo de acero azul oscuro con juntas y remaches, el techo con su
//     bandeja de cables, luces rojas de noche, la PANTALLA GRANDE (o.foto) en el centro y cuatro monitores (el sonar en
//     cascada que corre, el mapa del fondo con las franjas de ida y vuelta y el robot que avanza, la gráfica de la
//     profundidad con su 600, el radar que barre), el resplandor azul de las pantallas en la pared, un reloj digital, los
//     chalecos salvavidas y el extintor a la izquierda, el ojo de buey con el mar de noche y la luna a la derecha y debajo
//     el armario de equipos con sus luces. o.foto 0–1: en la pantalla grande entran, barriendo de arriba abajo, cinco fotos
//     del fondo (0 rocas, 0,2 arena con ondas, 0,4 una red vieja, 0,6 piedras y un abanico de mar y, desde 0,8, EL CAÑÓN
//     DE BRONCE CON SU DELFÍN en el cascabel, con un recuadro que parpadea alrededor del delfín); o.foto 'oro': el vídeo
//     de 2022 (monedas de oro que brillan, una taza china y un cañón bajo los focos del ROV); sin o.foto, pasan las
//     cuatro primeras en bucle. Cámara 'general': la consola larga va en buqueDelante (x 16–304, canto de atrás y 140):
//     los técnicos sentados detrás ponen los pies en detras (y 147) y asoman cabeza y hombros; libre x 40–270; quien esté
//     de pie delante de la consola, suelo y 178. Cámara 'cerca': LA PANTALLA GRANDE (pantalla [52, 28, 230, 146] la foto;
//     a su derecha, dentro del marco, la franja de datos con la profundidad 600, el rumbo y el contador), el marco y su
//     resplandor, la tablilla con la hoja de las inmersiones y el telefonillo en las paredes, el canto de la consola con
//     botones, ruedas y luces abajo; técnicos de pie a los lados (suelo y 176, x 8–34 y 282–304).
// buqueDelante(R, t, o): en 'sumergible' general, la borda de popa (barandilla y candeleros) por delante de las piernas;
// en 'sumergible' cerca, el canto del ojo de buey (ver arriba); en 'cubierta' general, el bolardo doble y un rollo de
// cabo abajo a la izquierda; en 'pantallas' general, LA CONSOLA (tablero con teclados, bola de ratón, papeles, una radio,
// dos tazas que humean y un monitorcito en cada punta; el frente con botones y luces) y la luz azul de las pantallas
// sobre las caras; en 'pantallas' cerca, la taza que humea y el borde del teclado. LLAMA A buqueDelante DESPUÉS DE LOS
// ACTORES (con las mismas o.encuadre, o.camara, o.luz y o.robot).
// Devuelve { encuadre, camara, luz, suelo, libre, … }: 'sumergible' general: cubierta [x0, x1, y], gancho [x, y] (la
// roldana de la pluma), sub [x, y] (el centro del sumergible ahora), grua [x, y] (las palancas), puerta [x0, x1, y0, y1],
// sol, horizonte, flotacion; 'sumergible' cerca: ojo [cx, cy, r], recorte [x0, y0, x1, y1], pies (y de los chibis del
// ojo), sub [x, y], cable [x, y]; 'cubierta' general: soporte [x0, x1, y], gancho [x, y] (el motón del pórtico ahora),
// robot [x, y] (centro ahora), contenedor, puerta, chigre, sol, horizonte; 'cubierta' cerca: soporte, robot, portatil
// [x, y], taza [x, y]; 'pantallas' general: consola [x0, x1, tablero], detras, pantalla [x0, y0, x1, y1] (el hueco de la
// foto), monitores, ojo; 'pantallas' cerca: pantalla, datos [x0, y0, x1, y1], taza.
const G_BUQUE = {
  sumergible: { general: { suelo: 116, libre: [116, 180], cubierta: [116, 236, 116], grua: [178, 99], puerta: [70, 84, 82, 116], sol: [150, 34], horizonte: 92, flotacion: 136 },
    cerca: { suelo: 180, libre: [0, 0], ojo: [150, 96, 22], recorte: [128, 74, 172, 118], pies: 118, cable: [224, 28] } },
  cubierta: { general: { suelo: 156, libre: [30, 112], libre2: [222, 270], soporte: [124, 216, 140], contenedor: [0, 84, 46, 140], puerta: [30, 44, 100, 140], chigre: [248, 308, 136], escotilla: [246, 306, 160], sol: [66, 77], horizonte: 88 },
    cerca: { suelo: 162, libre: [60, 100], libre2: [222, 290], soporte: [112, 212, 133], robot: [162, 124], portatil: [26, 118], taza: [44, 132], sol: [200, 64], horizonte: 78 } },
  pantallas: { general: { suelo: 178, libre: [40, 270], consola: [16, 304, 140], detras: 147, pantalla: [110, 34, 210, 96], monitores: [[30, 28, 96, 58], [30, 66, 96, 98], [224, 28, 272, 58], [224, 66, 272, 98]], ojo: [298, 70, 12] },
    cerca: { suelo: 176, libre: [8, 34], libre2: [282, 304], pantalla: [52, 28, 230, 146], datos: [234, 28, 268, 146], taza: [258, 160] } },
};

// la paleta propia de los barcos, la sala y los robots
const g_P = pal({
  // el barco de investigación de 1981: casco blanco, franja azul, obra viva roja y el óxido de los imbornales
  blanco: '#eef2f0', blancoL: '#ffffff', blancoS: '#c4ccd0', blancoD: '#8a96a2', franja: '#2a5aa8', franjaS: '#1c3e7a', franjaL: '#5a8ad0',
  obraViva: '#a8382a', obraVivaS: '#6a2018', oxido: '#9a5a2a', oxidoS: '#6a3a1a', cristal: '#2a3e54', cristalL: '#8ab4d4', cristalS: '#18263a',
  // el naranja de torretas, salvavidas y boyas; el amarillo del robot, de la grúa y de las rayas de seguridad
  naranja: '#f0782a', naranjaS: '#b04a14', naranjaL: '#ffb070', naranjaD: '#7a2a0a',
  amarillo: '#f4c41c', amarilloS: '#c08c10', amarilloL: '#fff09a', amarilloD: '#6a4a08',
  // el gris de la Armada (mamparos y cubierta), el acero, la goma negra, el cabo
  gris: '#8a949e', grisS: '#5e6872', grisL: '#b4bcc4', grisD: '#3a424c', cub: '#6c7672', cubS: '#4c5452', cubL: '#8c9692', cubD: '#343a3a',
  goma: '#202428', gomaL: '#3c4248', cabo: '#d8c08a', caboS: '#9a8050', caboL: '#f0dcae', k: '#0e1014',
  // la sala de pantallas de noche
  salaD: '#080c14', sala: '#121c2a', salaM: '#1a2738', salaL: '#24364c', salaLL: '#3a5470', marco: '#06080c',
  led: '#38f088', ledR: '#ff4a3a', ledA: '#ffb830', azulP: '#3ab0ff', azulPL: '#a8e0ff', azulPS: '#1a5a9a', ambar: '#f0a830', ambarS: '#7a4a10',
  // el café y los termos
  cafe: '#3a2418', taza: '#e8e4dc', tazaS: '#a8a49c', termo: '#3a6a9a', termoS: '#22466a', vapor: '#c8d0dc',
});

// los cielos y los mares según la luz: degradado del cielo (de arriba al horizonte), nubes (sombra, cuerpo, luz), el mar
// (de lejos a cerca), la cresta, el valle, el brillo del sol en el agua, el sol (o la luna), la costa lejana y el tinte
const g_LUZ = {
  dia: { cielo: ['#2f6fc0', '#3f82cc', '#5296d6', '#68aae0', '#84c0ea', '#a6d4f2', '#c8e6f8'], nubes: ['#9ab4d0', '#d4e4f2', '#ffffff'],
    mar: ['#8ec8e4', '#5aa6d4', '#3a88c0', '#2a70ac', '#205c98', '#184c86'], cresta: '#e4f6ff', cresta2: '#a8dcf4', valle: '#123e70', brillo: '#ffffff',
    sol: ['#fffbe0', '#ffe89a', '#f4f4dc'], costa: ['#88a6c6', '#7494b8', '#6684aa'], tinte: null },
  atardecer: { cielo: ['#262658', '#36306a', '#543a78', '#844878', '#b85a6a', '#e0744e', '#f49a50', '#fcc874'], nubes: ['#4a2e5a', '#8a4068', '#f4a06a'],
    mar: ['#e8905a', '#a85a62', '#6a4068', '#44305e', '#302852', '#221e44'], cresta: '#ffd08a', cresta2: '#f09a6a', valle: '#161432', brillo: '#fff0b0',
    sol: ['#fff6c8', '#ffd070', '#ff9a50'], costa: ['#4a3658', '#3a2a4a', '#2e2240'], tinte: '#ff8a4a' },
  noche: { cielo: ['#060a1c', '#0a1026', '#0e1630', '#121c3a', '#182444'], nubes: ['#121a32', '#1c2644', '#2e3a5e'],
    mar: ['#1e2a48', '#18223c', '#121a30', '#0e1426', '#0a0f1e'], cresta: '#4a5a86', cresta2: '#2e3c62', valle: '#05080f', brillo: '#c8d4f0',
    sol: ['#f4f2e0', '#c8ccd8', '#8a94b0'], costa: ['#141c34', '#10172c', '#0c1224'], tinte: '#0c1430' },
};
for (const L of Object.values(g_LUZ)) for (const k of Object.keys(L)) { const v = L[k]; L[k] = v == null ? v : Array.isArray(v) ? v.map(hex) : hex(v); }

// el umbral del tramado ordenado 4 × 4 (copiado de th-comun.js): degradados tramados limpios
const g_BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

const g_bay = (x, y) => g_BAY[((y & 3) << 2) | (x & 3)];

// mezcla dos colores empaquetados (a = 0, el primero; a = 1, el segundo)
function g_mez(c1, c2, a) {
  const r1 = c1 & 255, g1 = (c1 >>> 8) & 255, b1 = (c1 >>> 16) & 255;
  return (0xff000000 | (Math.round(b1 + (((c2 >>> 16) & 255) - b1) * a) << 16) | (Math.round(g1 + (((c2 >>> 8) & 255) - g1) * a) << 8) | Math.round(r1 + ((c2 & 255) - r1) * a)) >>> 0;
}

// oscurece (k < 1) o aclara (k > 1) un color
function g_osc(c, k) { const f = (v) => Math.max(0, Math.min(255, Math.round(v * k))); return (0xff000000 | (f((c >>> 16) & 255) << 16) | (f((c >>> 8) & 255) << 8) | f(c & 255)) >>> 0; }

// tiñe el píxel ya pintado hacia c en la proporción a (respeta R.recorte)
function g_tine(R, x, y, c, a) { x |= 0; y |= 0; if (x < 0 || x > 319 || y < 0 || y > 179) return; R.pset(x, y, g_mez(R.pget(x, y), c, a)); }

// el tono de la luz para los objetos: al atardecer, cálido y algo más oscuro; de noche, azul y apagado (con memoria)
function g_tn(luz) {
  const L = g_LUZ[luz]; if (!L || !L.tinte) return (c) => c;
  const memo = new Map();
  return (c) => { let r = memo.get(c); if (r === undefined) { r = luz === 'atardecer' ? g_osc(g_mez(c, L.tinte, 0.2), 0.86) : g_mez(c, L.tinte, 0.6); memo.set(c, r); } return r; };
}

// los fondos fijos: se pintan una vez en su búfer (R.nuevo) y se copian en cada fotograma. fondo() pinta lo que luego se
// anima encima (cielo y mar) y resto() lo demás; la máscara m marca dónde se sigue viendo el fondo (ahí van las nubes,
// los pájaros y las olas, que así no pisan el barco)
const g_FIJOS = new Map();

function g_fijo(R, clave, fondo, resto) {
  let f = g_FIJOS.get(clave);
  if (!f) {
    const b = R.nuevo(), prev = R.usar(b); fondo();
    const base = resto ? b.slice() : null; if (resto) resto();
    R.usar(prev);
    const m = new Uint8Array(57600); if (base) for (let i = 0; i < 57600; i++) m[i] = b[i] === base[i] ? 1 : 0; else m.fill(1);
    f = { b, m }; g_FIJOS.set(clave, f);
  }
  R.copiar(f.b); return f;
}

// las zonas tranquilas (la barra del año y la esquina de Atom): ni nubes ni pájaros
const g_calma = (x, y) => (x > 268 && y < 50) || (y < 22 && x > 14 && x < 178);

// degradado tramado en franjas de colores (sin franjas planas: cada paso se funde con el siguiente por el tramado)
function g_degradado(R, y0, y1, cols, x0 = 0, x1 = 319) {
  const n = cols.length - 1, B = R.buf;
  for (let y = Math.max(0, y0); y < Math.min(180, y1); y++) {
    const p = (y - y0) / Math.max(1, y1 - y0 - 1) * n, i = Math.min(n - 1, Math.floor(p)), f = p - i, F = y * 320;
    for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) B[F + x] = f > g_bay(x, y) ? cols[i + 1] : cols[i];
  }
}

// cifras de 3 × 5 (las de hu-comun.js): números pequeños en carteles, pantallas y marcas de calado
const g_DIG = ['111101101101111', '010110010010111', '111001111100111', '111001111001111', '101101111001001', '111100111001111', '111100111101111', '111001001001001', '111101111101111', '111101111001111'];

function g_cifras(R, txt, x, y, c, esc = 1) { for (const ch of String(txt)) { const g = g_DIG[ch.charCodeAt(0) - 48]; if (g) for (let j = 0; j < 5; j++) for (let i = 0; i < 3; i++) if (g[j * 3 + i] === '1') { if (esc === 1) R.pset(x + i, y + j, c); else R.poligono([[x + i * esc, y + j * esc], [x + (i + 1) * esc, y + j * esc], [x + (i + 1) * esc, y + (j + 1) * esc], [x + i * esc, y + (j + 1) * esc]], c); } x += 4 * esc; } }

// elipse rellena con color por píxel: col(nx, ny, x, y) con nx, ny de −1 a 1 (respeta R.recorte); pot > 2 la cuadra
function g_elipse(R, cx, cy, rx, ry, col, pot = 2) {
  for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
    const nx = (x + 0.5 - cx) / rx, ny = (y + 0.5 - cy) / ry;
    if (Math.abs(nx) ** pot + Math.abs(ny) ** pot <= 1) { const c = col(nx, ny, x, y); if (c != null) R.pset(x, y, c); }
  }
}

// una nube de tres tonos con la base plana (como d_nubeM de hu-comun.js), solo donde la máscara deja ver el cielo
function g_nube(R, m, cx, cy, w, sem, c, ap = 1) {
  const B = R.buf, n = 4 + Math.round(w / 14), bolas = [];
  const disco = (x0, y0, r, col) => { for (let y = Math.max(0, Math.floor(y0 - r)); y <= Math.min(179, Math.ceil(y0 + r)); y++) for (let x = Math.max(0, Math.floor(x0 - r)); x <= Math.min(319, Math.ceil(x0 + r)); x++) { const dx = x + 0.5 - x0, dy = y + 0.5 - y0; if (dx * dx + dy * dy <= r * r && m[y * 320 + x] && !g_calma(x, y)) B[y * 320 + x] = col; } };
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n - 0.5, r = w * (0.14 + 0.16 * Math.cos(u * Math.PI) + 0.07 * h(i, sem, 611)) * ap; bolas.push([cx + u * w * 0.86, cy - r * 0.45 + (h(i, sem, 612) - 0.5) * w * 0.06 * ap, r]); }
  for (const [x, y, r] of bolas) disco(x, y + 1, r, c[0]);
  for (const [x, y, r] of bolas) disco(x, y, r, c[1]);
  for (const [x, y, r] of bolas) disco(x - 1, y - 2, r * 0.66, c[2]);
  const yb = Math.round(cy + w * 0.08 * ap); for (let x = Math.round(cx - w * 0.47); x <= Math.round(cx + w * 0.47); x++) for (const [dy, k] of [[0, 0], [1, 0]]) { const X = x, Y = yb + dy; if (X >= 0 && X < 320 && Y >= 0 && Y < 180 && m[Y * 320 + X] && !g_calma(X, Y)) B[Y * 320 + X] = c[k]; }
}

// el cielo que se mueve: estratos lejanos junto al horizonte (despacio), cúmulos medios y grandes arriba (más deprisa)
function g_nubes(R, t, m, hor, L, sem = 0) {
  const cn = L.nubes;
  for (let k = 0; k < 5; k++) { const w = 16 + ((k * 7 + sem) % 13), y = hor - 7 - (k % 2) * 6, x = ((h(k, 1 + sem, 901) * 420 + t * 0.7) % 440) - 60; g_nube(R, m, x, y, w, k + sem, [cn[0], cn[1], cn[1]], 0.5); }
  for (let k = 0; k < 3; k++) { const w = 26 + k * 7, y = hor - 30 - k * 6, x = ((h(k, 2 + sem, 901) * 420 + t * 1.8) % 460) - 70; g_nube(R, m, x, y, w, k + 5 + sem, cn, 0.8); }
  for (let k = 0; k < 2; k++) { const w = 44 + k * 12, y = Math.max(30, hor - 56) + k * 10, x = ((h(k, 3 + sem, 901) * 420 + t * 3.4) % 500) - 90; g_nube(R, m, x, y, w, k + 9 + sem, cn, 1); }
}

// una gaviota que aletea (dos fotogramas) o planea; c, el color; cs, el del cuerpo
function g_gaviota(R, m, x, y, t, k, c, cs) {
  x = Math.round(x); y = Math.round(y); if (g_calma(x, y)) return;
  const ps = (X, Y, col) => { if (X >= 0 && X < 320 && Y >= 0 && Y < 180 && (!m || m[Y * 320 + X])) R.pset(X, Y, col); };
  const arriba = Math.sin(t * 8 + k * 2.3) > 0;
  const P = arriba ? [[-3, -2], [-2, -1], [-1, 0], [1, 0], [2, -1], [3, -2]] : [[-3, 1], [-2, 0], [-1, 0], [1, 0], [2, 0], [3, 1]];
  for (const [i, j] of P) ps(x + i, y + j, c); ps(x, y, cs); ps(x, y + 1, c);
}

// un pelícano pardo que planea a ras del agua (cuerpo, cuello en ese, pico largo y alas anchas que a veces baten)
function g_pelicano(R, m, x, y, t, k, tn) {
  x = Math.round(x); y = Math.round(y); if (g_calma(x, y)) return;
  const ps = (X, Y, col) => { if (X >= 0 && X < 320 && Y >= 0 && Y < 180 && (!m || m[Y * 320 + X])) R.pset(X, Y, col); };
  const c = tn(hex('#6a5a4a')), cS = tn(hex('#3e3428')), cL = tn(hex('#b8a890')), pico = tn(hex('#d8a050')), bate = Math.sin(t * 5 + k * 1.7) > 0.6;
  for (let i = -6; i <= 6; i++) { const a = Math.abs(i), dy = bate ? (a > 3 ? -1 - (a - 3) * 0.5 : 0) : (a > 4 ? 1 : 0); ps(x + i, y + Math.round(dy), a > 4 ? cS : c); if (a < 4) ps(x + i, y + 1 + Math.round(dy), cS); }
  ps(x - 1, y - 1, cL); ps(x, y - 1, c); ps(x + 1, y, c);
  ps(x - 3, y - 1, cL); ps(x - 4, y - 1, cL); ps(x - 5, y - 2, cL); for (let i = 6; i <= 9; i++) ps(x - i, y - 2 + (i > 8 ? 1 : 0), pico); ps(x - 6, y - 1, pico);
  ps(x + 3, y + 2, cS); ps(x + 4, y + 2, cS);
}

// el mar vivo: el degradado de lejos a cerca, olas en trazos cortos que crecen con la cercanía (cresta, cresta a medias y
// valle) y el reguero de brillos bajo el sol; solo donde la máscara deja ver el mar
function g_marVivo(R, t, m, y0, y1, L, solX, anchoSol = 24) {
  const B = R.buf, M = L.mar, n = M.length - 1, H = Math.max(1, y1 - y0), tg = Math.floor(t * 5);
  for (let y = y0; y < y1; y++) {
    const d = (y - y0) / H, p = Math.min(n - 0.001, d * n), i = Math.floor(p), fr = p - i, F = y * 320;
    const k = 1.3 + d * 9, sp = 0.7 + d * 1.5, ph = h(y, 3, 77) * 40, ph2 = h(y, 5, 77) * 40, ancho = 2 + d * anchoSol, umb = 1.42 - d * 0.18;
    for (let x = 0; x < 320; x++) {
      if (!m[F + x]) continue;
      let c = fr > g_bay(x, y) ? M[i + 1] : M[i];
      const w = Math.sin(x / k + t * sp + ph) + 0.7 * Math.sin(x / (k * 0.43) - t * sp * 1.3 + ph2);
      if (w > umb) c = L.cresta; else if (w > umb - 0.3) c = ((x + y) & 1) ? L.cresta2 : c; else if (w < -1.35) c = L.valle;
      if (solX != null) { const dx = Math.abs(x - solX + Math.sin(y * 0.7 + t) * d * 4); if (dx < ancho && h(x >> 1, y, tg) > 0.6 + dx / ancho * 0.38) c = L.brillo; }
      B[F + x] = c;
    }
  }
}

// el sol (o la luna) con su halo tramado; cubre, si se da, solo hasta la línea yMax (el sol que se pone)
function g_sol(R, x, y, r, L, yMax = 999) {
  const [c0, c1, c2] = L.sol;
  for (let j = -r * 3; j <= r * 3; j++) for (let i = -r * 3; i <= r * 3; i++) { const X = x + i, Y = y + j; if (Y > yMax || X < 0 || X > 319 || Y < 0 || Y > 179) continue; const d = Math.hypot(i, j) / r;
    if (d <= 1) R.pset(X, Y, d < 0.62 ? c0 : c1); else if (d < 3 && (1 - (d - 1) / 2) * 0.55 > g_bay(X, Y) + 0.05) R.pset(X, Y, g_mez(R.pget(X, Y), c2, 0.45 * (1 - (d - 1) / 2) + 0.15)); }
}

// la línea de espuma que lame una flotación (x0–x1 en la altura y), que se mueve
function g_espuma(R, t, x0, x1, y, tn = (c) => c, c = hex('#eef8ff')) {
  const cE = tn(c), cS = tn(hex('#a8d0e8'));
  for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) { const w = Math.sin(x * 0.31 + t * 2.2) + Math.sin(x * 0.13 - t * 1.4); R.pset(x, y + (w > 0.9 ? -1 : 0), cE); if (w > -0.6) R.pset(x, y + 1, cS); if (h(x, Math.floor(t * 3), 5) > 0.82) R.pset(x, y + 2, cE); }
}

// una bandera que ondea (ancho w, alto a, desde el asta en x, y; dir −1 vuela a la izquierda): tipo 'colombia' (amarillo,
// la mitad; azul; rojo), 'espana' (rojo, amarillo doble, rojo), 'borgona' (blanca con el aspa roja) o 'banderin'
function g_bandera(R, x, y, w, a, t, dir, tipo, tn = (c) => c, fuerza = 1) {
  for (let i = 0; i < w; i++) {
    const u = i / w, ond = Math.sin(t * 6 - i * 0.7) * (0.4 + u) * fuerza, dy = Math.round(ond), sombra = Math.sin(t * 6 - i * 0.7 + 1.2) < -0.4;
    const alto = tipo === 'banderin' ? Math.max(1, Math.round(a * (1 - u))) : a;
    for (let j = 0; j < alto; j++) {
      const v = j / a; let c;
      if (tipo === 'colombia') c = v < 0.5 ? C.colAmarillo : v < 0.75 ? C.colAzul : C.colRojo;
      else if (tipo === 'espana') c = v < 0.25 || v >= 0.75 ? C.espRojo : C.espAmarillo;
      else if (tipo === 'borgona') { const dd = Math.min(Math.abs(u - v), Math.abs(u - (1 - v))); c = dd < 0.12 + h(i, j, 3) * 0.05 ? C.borgona : hex('#f4f0e4'); }
      else c = j === 0 ? hex('#f4f0e4') : C.colRojo;
      R.pset(x + dir * (i + 1), y + j + dy, tn(sombra ? g_osc(c, 0.78) : c));
    }
  }
}

// humo que sale de una chimenea y se deshace hacia donde sopla el viento (vx < 0, a la izquierda)
function g_humo(R, t, x, y, vx, c0, c1, n = 9) {
  for (let k = 0; k < n; k++) { const u = ((t * 0.35 + k / n) % 1), px = x + vx * u * 40 + Math.sin(u * 6 + k) * 2, py = y - u * 22 - u * u * 6, r = 2 + u * 6;
    if (g_calma(px, py)) continue;
    for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const dd = (i * i + j * j) / (r * r); if (dd > 1) continue; const X = Math.round(px + i), Y = Math.round(py + j); if ((1 - u) * (1 - dd * 0.6) > g_bay(X, Y) * 1.3) g_tine(R, X, Y, j < -r * 0.3 ? c1 : c0, 0.5 * (1 - u) + 0.15); } }
}

// el vapor de una taza: dos hilos que suben y se ondulan
function g_vapor(R, t, x, y, alto = 12, c = g_P.vapor) {
  for (let k = 0; k < 2; k++) for (let j = 0; j < alto; j++) { const u = j / alto, X = Math.round(x + k * 3 + Math.sin(t * 2.4 + j * 0.45 + k * 2) * (1 + u * 1.8)), Y = y - j - ((t * 6 + k * 5) % 3 | 0); if ((1 - u) * 0.8 > g_bay(X, Y)) g_tine(R, X, Y, c, 0.55 - u * 0.4); }
}

// una taza de café (o una de las tazas de la sala) que humea: x, y = el centro del fondo
function g_taza(R, t, x, y, col = g_P.taza, colS = g_P.tazaS, humo = true) {
  const { rect, pset } = R, K = g_P.k;
  rect(x - 4, y - 8, x + 3, y, K); rect(x - 3, y - 7, x + 2, y - 1, col); rect(x + 1, y - 7, x + 2, y - 1, colS); rect(x - 3, y - 7, x + 2, y - 7, g_P.cafe); pset(x - 2, y - 7, g_osc(g_P.cafe, 1.6));
  pset(x + 4, y - 6, K); pset(x + 5, y - 5, K); pset(x + 5, y - 4, K); pset(x + 4, y - 3, K); pset(x + 4, y - 5, col); pset(x + 4, y - 4, col);
  pset(x - 3, y - 6, g_osc(col, 1.15)); rect(x - 5, y + 1, x + 5, y + 1, g_osc(K, 1));
  if (humo) g_vapor(R, t, x - 2, y - 9);
}

// el casco: x 0–236, cubierta y 116, flotación y 136; la superestructura x 0–112 (y 44–116); la grúa en x 210–224
function g_barco81(R, tn, noche) {
  const { rect, pset, linea, poligono, disco } = R, P = g_P, K = tn(P.k);
  const B = tn(P.blanco), BL = tn(P.blancoL), BS = tn(P.blancoS), BD = tn(P.blancoD), F = tn(P.franja), FS = tn(P.franjaS), OV = tn(P.obraViva), OVS = tn(P.obraVivaS);
  // el casco: blanco con la franja azul, la obra viva roja en la flotación, las juntas de las planchas, el óxido
  for (let y = 116; y <= 136; y++) { const xs = 236 - Math.round((y - 116) * 0.3);
    for (let x = 0; x <= xs; x++) {
      let c = B;
      if (y === 116) c = BL; else if (y === 117) c = BD; else if (y >= 121 && y <= 124) c = y === 121 ? tn(P.franjaL) : F; else if (y === 125) c = FS;
      else if (y >= 132) c = y === 132 ? OVS : OV; else if (y >= 127 && (y - 126) / 6 > g_bay(x, y)) c = BS;
      if (x === xs) c = y < 132 ? BS : OVS;
      if (y > 117 && y < 132 && y !== 121 && x % 24 === 10 && (y & 1)) c = g_mez(c, BD, 0.5);
      pset(x, y, c);
    } }
  // chorretones de óxido bajo los imbornales y las defensas de neumático colgadas de la borda
  for (const sx of [124, 152, 196, 228, 30, 94]) { const l = 3 + Math.round(h(sx, 1, 41) * 6); for (let j = 0; j < l; j++) { pset(sx, 118 + j, tn(j < l / 2 ? P.oxido : P.oxidoS)); if (j < l - 2 && (j & 1)) pset(sx + 1, 118 + j, tn(P.oxidoS)); } rect(sx - 1, 118, sx + 1, 118, K); }
  for (const fx of [58, 168]) { linea(fx, 116, fx + 1, 121, tn(P.caboS)); disco(fx + 1, 125, 4.2, tn(P.goma)); disco(fx + 1, 125, 2, tn(P.franjaS)); pset(fx - 1, 122, tn(P.gomaL)); pset(fx, 122, tn(P.gomaL)); }
  // ojos de buey en el casco (bajo la superestructura) y las marcas de calado en la popa (solo cifras)
  for (let x = 10; x < 104; x += 16) { disco(x, 128, 2.4, BD); disco(x, 128, 1.6, tn(noche ? hex('#f0c070') : P.cristal)); pset(x - 1, 127, tn(P.cristalL)); }
  g_cifras(R, '2', 226, 117, tn(P.franjaS)); g_cifras(R, '4', 226, 126, tn(P.blanco)); rect(230, 128, 232, 128, tn(P.blanco));
  // la superestructura, primera altura (x 0–112, y 78–116): pared blanca, ventanas, la puerta de acero, la manguera
  rect(0, 80, 112, 115, B); rect(0, 78, 114, 79, BL); rect(0, 80, 112, 81, BD); rect(109, 80, 112, 115, BS);
  for (let y = 82; y < 116; y++) for (let x = 0; x < 109; x++) if (x % 28 === 27 && (y & 1)) pset(x, y, BS);
  for (const [wx, ww] of [[6, 16], [28, 16], [50, 14]]) { rect(wx - 1, 87, wx + ww, 99, BD); rect(wx, 88, wx + ww - 1, 98, tn(noche ? hex('#e8b060') : P.cristal));
    if (!noche) { for (let j = 0; j < 11; j++) { pset(wx + 2 + j, 88 + j - 0, tn(P.cristalL)); if (j < 8) pset(wx + 5 + j, 88 + j, tn(hex('#4e6e8c'))); } } else rect(wx, 95, wx + ww - 1, 98, tn(hex('#a87038')));
    rect(wx - 1, 99, wx + ww, 100, BL); rect(wx + Math.floor(ww / 2), 88, wx + Math.floor(ww / 2), 98, BD); }
  // la puerta (x 70–84, y 82–116): marco, hoja con esquinas redondas, el ventanuco, las palancas de cierre y el umbral
  rect(69, 81, 85, 115, BD); rect(70, 82, 84, 114, BS); rect(71, 83, 83, 113, tn(hex('#d4dade'))); pset(70, 82, BD); pset(84, 82, BD);
  disco(77, 89, 3.2, BD); disco(77, 89, 2.2, tn(noche ? hex('#f0c070') : P.cristal)); pset(76, 88, tn(P.cristalL));
  for (const py of [93, 104]) { rect(81, py, 83, py + 1, tn(P.grisD)); pset(80, py, tn(P.grisS)); }
  rect(72, 112, 82, 113, BS); rect(68, 115, 86, 115, tn(P.grisD));
  // la rejilla de ventilación, la placa verde del pictograma de salida y el aplique sobre la puerta
  rect(24, 103, 42, 111, BD); for (let y = 104; y < 111; y += 2) rect(25, y, 41, y, tn(P.grisS)); rect(24, 103, 42, 103, BL);
  rect(87, 84, 94, 90, tn(hex('#1a7a3a'))); rect(89, 85, 90, 86, B); rect(89, 87, 91, 88, B); pset(92, 89, B); pset(88, 89, B);
  rect(74, 79, 80, 80, tn(P.grisD)); rect(75, 81, 79, 81, tn(noche ? hex('#fff0c0') : hex('#e8e0c0')));
  // la caja roja de la manguera, el salvavidas en la pared y la escala de la esquina
  rect(54, 102, 62, 112, K); rect(55, 103, 61, 111, tn(hex('#c8302a'))); rect(55, 103, 61, 103, tn(hex('#e85a4a'))); rect(57, 106, 59, 108, tn(P.blancoS));
  disco(97, 94, 5.5, K); disco(97, 94, 4.6, (x, y) => (Math.floor((Math.atan2(y - 94, x - 97) + 3.2) / 0.785) & 1 ? tn(P.naranja) : B)); disco(97, 94, 2.3, B); disco(97, 94, 2, tn(hex('#c4ccd0'))); pset(95, 91, BL);
  for (let y = 80; y < 116; y += 4) rect(113, y, 117, y, tn(P.grisS)); rect(113, 78, 113, 115, tn(P.grisD)); rect(117, 78, 117, 115, tn(P.grisD));
  // segunda altura: el puente (x 6–92, y 44–78) con la visera, las ventanas grandes y el timonel en silueta
  rect(6, 46, 92, 77, B); rect(4, 43, 95, 45, BL); rect(4, 46, 95, 46, BD); rect(89, 46, 92, 77, BS);
  for (let i = 0; i < 7; i++) { const wx = 10 + i * 11; rect(wx, 50, wx + 9, 63, BD); rect(wx + 1, 51, wx + 8, 62, tn(noche ? hex('#1e2a38') : P.cristal));
    if (!noche) for (let j = 0; j < 9; j++) { pset(wx + 1 + j, 51 + j + (i % 2), tn(hex('#5a7a98'))); if (j < 6) pset(wx + 4 + j, 51 + j, tn(P.cristalL)); }
    else { rect(wx + 1, 59, wx + 8, 62, tn(hex('#2a3a2a'))); pset(wx + 3, 60, tn(P.led)); } }
  { const sx = 46; disco(sx, 56, 4, tn(hex('#121a24'))); rect(sx - 4, 59, sx + 4, 62, tn(hex('#121a24'))); rect(sx - 4, 52, sx + 4, 53, tn(hex('#121a24'))); }
  rect(6, 64, 92, 65, BL); rect(6, 72, 92, 72, BS); for (let x = 9; x < 90; x += 8) rect(x, 67, x + 4, 69, BS);
  // el techo del puente: barandilla, el palo con la cruceta y el pedestal del radar, antenas, el proyector, la bocina
  for (let x = 6; x <= 92; x += 6) rect(x, 37, x, 42, BS); rect(6, 37, 92, 37, BS); rect(6, 40, 92, 40, BS);
  rect(63, 22, 65, 42, BS); rect(63, 22, 63, 42, BL); rect(54, 30, 74, 31, BS); rect(60, 22, 68, 24, BD); pset(64, 21, BD);
  linea(74, 31, 64, 42, tn(P.grisS)); linea(54, 31, 64, 42, tn(P.grisS));
  linea(20, 42, 20, 24, tn(P.grisD)); linea(84, 42, 84, 30, tn(P.grisD)); linea(82, 33, 86, 33, tn(P.grisD));
  disco(32, 40, 2.4, tn(P.grisD)); rect(31, 38, 35, 41, tn(P.grisS)); pset(30, 39, tn(P.amarilloL));
  // la chimenea (x 94–112, y 48–78): blanca con la franja azul y la boca negra, un poco lanzada hacia popa
  poligono([[95, 78], [112, 78], [114, 48], [99, 48]], (x, y) => (y < 53 ? tn(hex('#22242a')) : y >= 58 && y <= 63 ? (y === 58 ? tn(P.franjaL) : F) : x > 109 + (78 - y) * 0.06 ? BS : x < 98 + (78 - y) * 0.13 ? BL : B));
  rect(98, 47, 115, 48, K);
  // la cubierta de popa: un rollo de cabo y cajas, el chigre (tambor y bancada), el puesto de mando de la grúa
  disco(126, 112, 4.5, tn(P.caboS)); disco(126, 112, 3.5, tn(P.cabo)); disco(126, 112, 1.5, tn(P.caboS)); pset(124, 110, tn(P.caboL));
  rect(133, 104, 147, 115, K); rect(134, 105, 146, 115, tn(hex('#a8784a'))); rect(134, 105, 146, 106, tn(hex('#c89a64'))); rect(134, 110, 146, 110, tn(hex('#7a5232'))); rect(139, 105, 139, 115, tn(hex('#7a5232')));
  rect(184, 112, 206, 115, tn(P.grisD)); rect(186, 98, 188, 114, tn(P.grisS)); rect(202, 98, 204, 114, tn(P.grisS)); rect(185, 96, 189, 99, tn(P.grisD)); rect(201, 96, 205, 99, tn(P.grisD));
  rect(176, 99, 180, 115, K); rect(177, 100, 179, 115, tn(P.grisS)); rect(174, 96, 182, 101, K); rect(175, 97, 181, 100, tn(P.amarillo)); rect(175, 97, 181, 97, tn(P.amarilloL));
  // la grúa: pedestal amarillo, la corona, la caseta y la pluma hasta la roldana (268, 47), con el cilindro hidráulico
  rect(209, 74, 225, 115, K); for (let y = 75; y <= 115; y++) for (let x = 210; x <= 224; x++) pset(x, y, tn(x < 213 ? P.amarilloL : x > 221 ? P.amarilloS : P.amarillo));
  for (let y = 80; y < 115; y += 9) rect(210, y, 224, y, tn(P.amarilloS));
  rect(206, 70, 228, 75, K); rect(207, 71, 227, 74, tn(P.grisD)); for (let x = 208; x < 227; x += 3) pset(x, 72, tn(P.grisS));
  rect(208, 60, 226, 70, K); rect(209, 61, 225, 69, tn(P.amarillo)); rect(209, 61, 225, 61, tn(P.amarilloL)); rect(223, 62, 225, 69, tn(P.amarilloS)); rect(211, 63, 216, 67, tn(P.cristal)); pset(212, 63, tn(P.cristalL));
  { const ax = 220, ay = 62, bx = 268, by = 46, L = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / L, uy = (by - ay) / L, nx = -uy, ny = ux;
    poligono([[ax + nx * 4, ay + ny * 4], [bx + nx * 2.5, by + ny * 2.5], [bx - nx * 2.5, by - ny * 2.5], [ax - nx * 4, ay - ny * 4]], K);
    poligono([[ax + nx * 3, ay + ny * 3], [bx + nx * 1.6, by + ny * 1.6], [bx - nx * 1.6, by - ny * 1.6], [ax - nx * 3, ay - ny * 3]], (x, y) => { const s = (x - ax) * nx + (y - ay) * ny; return tn(s < -1.2 ? P.amarilloL : s > 1.4 ? P.amarilloS : P.amarillo); });
    for (let k = 1; k < 6; k++) { const px = ax + ux * L * k / 6, py = ay + uy * L * k / 6; pset(Math.round(px), Math.round(py), tn(P.amarilloD)); }
    linea(214, 92, 240, 60, K); linea(215, 92, 241, 60, tn(P.grisL)); linea(213, 93, 226, 77, tn(P.grisS)); linea(214, 93, 227, 77, tn(P.grisS));
    disco(bx, by + 1, 3.2, K); disco(bx, by + 1, 2.2, tn(P.grisS)); pset(bx, by + 1, K); }
  // el asta de popa (el banderín lo pinta cada fotograma)
  rect(233, 90, 233, 115, tn(P.grisD)); pset(233, 89, tn(P.amarillo));
}

function g_subGeneral(R, t, o, luz) {
  const L = g_LUZ[luz], hor = 92, tn = g_tn(luz), noche = luz === 'noche', P = g_P;
  const F = g_fijo(R, 'sj-buque-sub-' + luz, () => {
    g_degradado(R, 0, hor, L.cielo); if (noche) for (let k = 0; k < 70; k++) { const x = Math.round(h(k, 1, 7) * 319), y = Math.round(h(k, 2, 7) ** 1.4 * (hor - 10)); if (!g_calma(x, y)) R.pset(x, y, hex(k % 5 ? '#6a74a0' : '#e8ecff')); }
    g_sol(R, 150, noche ? 30 : 34, noche ? 5 : 7, L);
    // la costa de Tierra Firme a lo lejos: lomas bajas con la bruma, la de delante algo más oscura
    for (let x = 150; x < 320; x++) { const a = 4 + Math.sin(x * 0.045) * 3 + Math.sin(x * 0.13 + 1) * 1.5 + (x > 250 ? (x - 250) * 0.05 : 0); for (let y = Math.round(hor - a); y < hor; y++) R.pset(x, y, y < hor - a * 0.45 ? L.costa[0] : ((x + y) & 1) ? L.costa[1] : L.costa[0]); }
    g_degradado(R, hor, 180, L.mar);
  }, () => g_barco81(R, tn, noche));
  g_nubes(R, t, F.m, hor, L);
  // gaviotas sobre la popa y una fila de pelícanos a ras del agua
  for (let k = 0; k < 4; k++) { const x = ((h(k, 4, 31) * 300 + t * (6 + k * 2)) % 340) - 10, y = 52 + k * 7 + Math.sin(t * 0.8 + k) * 3; g_gaviota(R, F.m, 340 - x, y, t, k, tn(hex('#f4f4f0')), tn(hex('#a8b0b8'))); }
  for (let k = 0; k < 3; k++) { const x = ((t * 9 + 60) % 420) - 60 - k * 14, y = hor + 1 - k + Math.sin(t * 0.6 + k) * 0.6; g_pelicano(R, null, 330 - x, y, t, k, tn); }
  g_marVivo(R, t, F.m, hor, 180, L, 150, 22);
  // manchas de sargazo que flotan y la boya de señales con su banderín, que se mece delante
  for (let k = 0; k < 5; k++) { const sx = ((h(k, 1, 57) * 360 + t * 2) % 380) - 30, sy = 150 + k * 6 + Math.round(Math.sin(t * 1.2 + k) * 0.8), w = 6 + k * 2;
    for (let i = 0; i < w; i++) { const X = Math.round(sx + i), Y = sy + (h(i, k, 58) > 0.6 ? -1 : 0); if (X < 0 || X > 319 || (X < 232 && Y < 146)) continue; R.pset(X, Y, tn(i % 3 ? hex('#a8782a') : hex('#d8a850'))); if (h(i, k, 59) > 0.5) R.pset(X, Y + 1, tn(hex('#6a4a1a'))); } }
  { const bx = 40, by = 160 + Math.round(Math.sin(t * 1.6) * 1.5), inc = Math.sin(t * 1.6 + 0.8) * 0.12, cN = tn(P.naranja), cS = tn(P.naranjaS), cL = tn(P.naranjaL);
    for (let j = -8; j <= 2; j++) { const w = j < -5 ? 1 : j < -1 ? 3 : 4, xo = Math.round(-j * inc * 4); for (let i = -w; i <= w; i++) R.pset(bx + i + xo, by + j, i < -w + 2 ? cL : i > w - 2 ? cS : cN); }
    R.linea(bx + Math.round(8 * inc * 4), by - 8, bx + Math.round(20 * inc * 4), by - 20, tn(P.grisD)); g_bandera(R, bx + Math.round(20 * inc * 4), by - 20, 6, 4, t, -1, 'banderin', tn);
    R.rect(bx - 5, by + 1, bx + 5, by + 1, tn(P.blanco)); g_espuma(R, t, bx - 8, bx + 8, by + 2, tn); }
  // la sombra del casco en el agua y la espuma que lame la flotación
  for (let y = 137; y < 146; y++) for (let x = 0; x < 232; x++) { const bord = 141 + Math.sin(x * 0.2 + t * 1.5) * 2 + Math.sin(x * 0.07 - t) * 1.5; if (y < bord && F.m[y * 320 + x]) g_tine(R, x, y, L.valle, 0.35 * (1 - (y - 137) / 10)); }
  g_espuma(R, t, 0, 230, 136, tn);
  // el radar que gira, la bandera de cortesía de Colombia en la cruceta, el banderín de popa y el humo de la chimenea
  { const a = t * 2.6, l = Math.cos(a) * 9, cR = tn(P.grisD); R.linea(64 - l, 20, 64 + l, 20, cR); R.linea(64 - l, 19, 64 + l, 19, tn(Math.sin(a) > 0 ? P.grisL : P.grisS)); }
  g_bandera(R, 54, 32, 11, 7, t, -1, 'colombia', tn);
  g_bandera(R, 233, 90, 10, 5, t + 0.6, -1, 'banderin', tn);
  g_humo(R, t, 106, 44, -1, tn(hex('#6a6e78')), tn(hex('#9aa0aa')));
  // la luz del tope (blanca) y, de noche, las luces de cubierta; el destello del radar
  if (noche || Math.sin(t * 3) > 0.7) { R.pset(64, 25, hex('#fffbe0')); if (noche) { g_tine(R, 63, 25, hex('#fff0c0'), 0.5); g_tine(R, 65, 25, hex('#fff0c0'), 0.5); } }
  // el sumergible: cuelga del cable de la roldana (268, 47) y baja al agua con o.baja
  const baja = Math.max(0, Math.min(1, o.baja ?? 0.15)), s = 1.1, bx = 268 + Math.sin(t * 1.3) * (1 - baja) * 1.5, cy = lerp(84, 141, baja), tope = cy - 21 * s;
  // el tambor del chigre: los cabos enrollados corren mientras se suelta cable
  { const gir = baja * 40 + (o.baja == null ? t * 0 : 0); for (let y = 100; y <= 112; y++) for (let x = 189; x <= 201; x++) { const v = ((y + Math.floor(gir)) % 3); R.pset(x, y, tn(v === 0 ? P.grisD : x < 192 ? P.grisL : P.gris)); } R.rect(189, 100, 201, 100, tn(P.grisL)); }
  R.linea(195, 100, 268, 48, tn(P.grisD), 0);
  R.linea(268, 49, Math.round(bx), Math.round(tope), tn(P.grisD));
  const zx0 = Math.max(0, Math.round(bx - 40 * s)), zx1 = Math.min(319, Math.round(bx + 40 * s)), mojado = cy + 16 * s > 136, antes = mojado ? g_guarda(R, zx0, 137, zx1, 179) : null;
  c_robot(R, bx, cy, t, { tipo: 'sub1981', escala: s, dir: -1, luz, helice: baja > 0.75 ? 1 : 0 });
  // lo que ya está bajo el agua se ve azulado; la espuma, los anillos y las salpicaduras al entrar
  if (mojado) { g_bajoAgua(R, antes, L.mar[3] ?? L.valle, 0.42, 0.022);
    for (let x = Math.round(bx - 34 * s); x <= Math.round(bx + 34 * s); x++) { const w = Math.sin(x * 0.5 + t * 6); R.pset(x, 136 + (w > 0.6 ? -1 : 0), tn(hex('#f4fbff'))); if (h(x, Math.floor(t * 6), 3) > 0.5) R.pset(x, 137, tn(hex('#bfe0f0'))); }
    for (let k = 0; k < 2; k++) { const u = (t * 0.6 + k * 0.5) % 1, r = 36 * s + u * 26; for (let a = 0; a < 64; a++) { const an = a / 64 * Math.PI * 2, x = Math.round(bx + Math.cos(an) * r), y = Math.round(137 + Math.sin(an) * r * 0.12); if (y >= 136 && (a & 1) && (1 - u) > g_bay(x, y)) R.pset(x, y, tn(hex('#d8eef8'))); } } }
  const sal = (baja - 0.55) / 0.2; if (sal > 0 && sal < 1) for (let k = 0; k < 14; k++) { const a = h(k, 1, 51) * Math.PI, v = 18 + h(k, 2, 51) * 20, x = bx + Math.cos(a) * v * sal * 1.2, y = 136 - Math.sin(a) * v * sal + sal * sal * 30; R.pset(Math.round(x), Math.round(y), tn(hex('#eaf6ff'))); }
  // la neumática con dos buceadores naranjas, lejos, que se mece junto al sumergible
  { const zx = 300, zy = 104 + Math.round(Math.sin(t * 1.7)), cZ = tn(hex('#3a3a40')), cZL = tn(hex('#5a5a64'));
    R.rect(zx - 12, zy, zx + 12, zy + 3, cZ); R.rect(zx - 11, zy, zx + 11, zy, cZL); R.pset(zx - 13, zy + 1, cZ); R.pset(zx + 13, zy + 1, cZ); R.rect(zx + 10, zy - 3, zx + 12, zy, tn(P.grisD));
    for (const [px, k] of [[zx - 6, 0], [zx + 2, 1]]) { const b = Math.sin(t * 2 + k) > 0.6 ? 1 : 0; R.rect(px, zy - 5 - b, px + 2, zy - 1, tn(P.naranja)); R.rect(px, zy - 7 - b, px + 2, zy - 6 - b, tn(hex('#2a2a2e'))); R.pset(px + 1, zy - 6 - b, tn(hex('#8ab8d8'))); }
    g_espuma(R, t, zx - 14, zx + 14, zy + 4, tn); }
  return { gancho: [268, 48], sub: [Math.round(bx), Math.round(cy)], subTope: [Math.round(bx), Math.round(tope)], baja };
}

// guarda un trozo de la pantalla (para saber después qué se ha pintado encima)
function g_guarda(R, x0, y0, x1, y1) { const a = new Uint32Array((x1 - x0 + 1) * (y1 - y0 + 1)), B = R.buf; let i = 0; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) a[i++] = B[y * 320 + x]; return { x0, y0, x1, y1, a }; }

// lo pintado encima de un trozo guardado (lo que está bajo el agua) se tiñe del color del agua, más cuanto más hondo
function g_bajoAgua(R, g, c, a0, k) { const B = R.buf; let i = 0; for (let y = g.y0; y <= g.y1; y++) for (let x = g.x0; x <= g.x1; x++) { const j = y * 320 + x; if (B[j] !== g.a[i]) B[j] = g_mez(B[j], c, Math.min(0.8, a0 + (y - g.y0) * k)); i++; } }

// la borda de popa de 1981 (barandilla y candeleros): buqueDelante la repinta por delante de las piernas del gruista
function g_bordaPopa(R, tn) {
  const c = tn(g_P.blancoS), cL = tn(g_P.blancoL), cD = tn(g_P.blancoD);
  for (let x = 120; x <= 234; x += 10) { R.rect(x, 104, x, 115, cD); R.pset(x, 104, cL); }
  R.rect(118, 104, 235, 104, cL); R.rect(118, 105, 235, 105, cD); R.rect(118, 110, 235, 110, c);
}

const g_AGUA = ['#5ab4e0', '#3a98cc', '#2a7cb8', '#1e64a0', '#164e88', '#103c6c', '#0a2a50'].map(hex);

// el casco del sumergible, blanco azulado bajo el agua: de la luz a la sombra
const g_CASCO = ['#f2fbff', '#d4e8f2', '#aecbde', '#86a8c4', '#5e82a2', '#3e5e80', '#22405e'].map(hex);

function g_subCercaFijo(R) {
  const { rect, pset, linea, poligono, disco } = R, P = g_P, T = g_CASCO, bajo = (c, a = 0.22) => g_mez(c, hex('#1a4a7a'), a);
  const cx = 200, cy = 100, rx = 116, ry = 44;
  // el casco: una píldora con la luz de la superficie arriba a la izquierda, juntas curvas y remaches
  g_elipse(R, cx, cy, rx, ry, (nx, ny, x, y) => {
    const e = Math.abs(nx) ** 2.4 + Math.abs(ny) ** 2.4; if (e > 0.94) return T[6];
    let b = -ny * 0.8 - nx * 0.22 + 0.12 - (e > 0.8 ? 0.25 : 0);
    const v = Math.max(0, Math.min(5.99, (0.75 - b) * 3.4 + g_bay(x, y) - 0.5)); let c = T[Math.floor(v)];
    for (const X0 of [122, 178, 238, 288]) { const xs = X0 + ny * ny * 9; if (Math.abs(x + 0.5 - xs) < 0.7) c = T[Math.min(6, Math.floor(v) + 2)]; else if (Math.abs(x - 1.5 - xs) < 0.6 && Math.abs((ny * 8) % 2) < 0.25) c = T[0]; }
    if (Math.abs(ny - 0.42) < 0.025 && x > 118) c = T[Math.min(6, Math.floor(v) + 2)];
    if (ny > 0.1 && ny < 0.25 && x > 184) c = bajo(ny < 0.14 ? P.franjaL : ny > 0.22 ? P.franjaS : P.franja, 0.18 + Math.max(0, nx) * 0.2);
    return c;
  }, 2.4);
  // la torreta naranja (x 192–256, y 36–60) con su franja, dos ventanucos, la escotilla, la argolla y la antena
  poligono([[190, 62], [258, 62], [254, 40], [248, 35], [200, 35], [194, 40]], (x, y) => bajo(x < 198 || y < 38 ? P.naranjaL : x > 249 ? P.naranjaS : y > 57 ? P.naranjaS : P.naranja, 0.18));
  rect(194, 46, 254, 48, bajo(P.naranjaS)); rect(194, 46, 254, 46, bajo(P.naranjaD));
  for (const vx of [206, 220]) { disco(vx, 53, 2.6, bajo(P.naranjaD)); disco(vx, 53, 1.7, hex('#1a2a3a')); pset(vx - 1, 52, hex('#8ab4d4')); }
  for (let x = 198; x < 252; x += 4) pset(x, 41, bajo(P.naranjaS));
  rect(214, 33, 232, 35, hex('#30302e')); rect(216, 32, 230, 32, hex('#5a5a56')); disco(224, 30, 2.2, hex('#4a4a48')); disco(224, 30, 1, hex('#1a1a1a'));
  linea(246, 35, 250, 20, hex('#3a3a3a')); disco(250, 19, 1.4, hex('#c8c8c8'));
  rect(198, 34, 202, 36, hex('#3a3a3a'));
  // el propulsor vertical detrás de la torreta y la tobera de la hélice en la cola, naranjas
  rect(266, 54, 284, 60, bajo(P.naranjaS)); rect(266, 54, 284, 55, bajo(P.naranjaL)); rect(268, 56, 282, 57, hex('#1a2a3a'));
  g_elipse(R, 306, 118, 9, 13, (nx, ny) => (nx * nx + ny * ny < 0.42 ? hex('#16304e') : bajo(ny < -0.3 ? P.naranjaL : ny > 0.4 ? P.naranjaD : P.naranja)));
  // los dos focos del morro (carcasa gris y la cara que brilla) y sus soportes
  for (const [lx, ly] of [[118, 62], [108, 132]]) { rect(lx - 2, ly - 4, lx + 10, ly + 4, hex('#22303e')); rect(lx - 1, ly - 3, lx + 9, ly + 3, hex('#5a6a7a')); rect(lx - 1, ly - 3, lx + 9, ly - 3, hex('#8a9aaa')); rect(lx - 4, ly - 4, lx - 2, ly + 4, hex('#1a2430')); rect(lx - 4, ly - 3, lx - 3, ly + 3, hex('#fff8d8')); pset(lx - 4, ly - 1, hex('#ffffff')); rect(lx + 10, ly - 1, lx + 14, ly + 1, hex('#3a4a5a')); }
  // el brazo plegado bajo el morro, con su pinza, y la cesta de muestras (malla)
  const brazo = (pts, gr) => { for (let i = 0; i + 1 < pts.length; i++) { const [ax, ay] = pts[i], [bx, by] = pts[i + 1]; for (let k = -gr; k <= gr; k++) { linea(ax, ay + k, bx, by + k, k === -gr ? hex('#c8d4dc') : k === gr ? hex('#3a4a58') : hex('#8a9aa8')); } disco(ax, ay, gr + 1, hex('#2a3440')); disco(ax, ay, gr - 0.5, hex('#6a7a88')); } };
  brazo([[132, 138], [112, 148], [96, 140]], 2); linea(96, 140, 90, 134, hex('#2a3440')); linea(96, 140, 89, 142, hex('#2a3440')); linea(95, 139, 90, 135, hex('#9aaab8'));
  rect(118, 140, 160, 150, hex('#1a2430')); for (let x = 119; x < 160; x++) for (let y = 141; y < 150; y++) pset(x, y, (x % 3 === 0 || y % 3 === 0) ? hex('#6a7a88') : hex('#0e2a48')); rect(118, 140, 160, 140, hex('#9aaab8'));
  // los patines amarillos con sus puntales
  for (const [sx, sy] of [[150, 136], [214, 142], [266, 138]]) { linea(sx, sy, sx - 6, 153, bajo(P.amarilloS)); linea(sx + 1, sy, sx - 5, 153, bajo(P.amarilloS)); }
  rect(136, 153, 290, 156, bajo(P.amarillo)); rect(136, 153, 290, 153, bajo(P.amarilloL)); rect(136, 156, 290, 156, bajo(P.amarilloD)); linea(136, 153, 130, 148, bajo(P.amarillo)); linea(136, 154, 130, 149, bajo(P.amarillo)); linea(137, 156, 131, 150, bajo(P.amarilloD));
  // el ojo de buey: el aro de acero con sus pernos y, dentro, la esfera en penumbra cálida con su lámpara y el cuadro
  const ox = 150, oy = 96;
  disco(ox, oy, 28.5, T[6]);
  disco(ox, oy, 27.5, (x, y) => { const a = Math.atan2(y - oy, x - ox), l = -Math.sin(a) * 0.6 - Math.cos(a) * 0.4; return bajo(l > 0.35 ? hex('#e8eef2') : l > -0.1 ? hex('#b4c0ca') : l > -0.5 ? hex('#7e8c9a') : hex('#56626e'), 0.15); });
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2 + 0.26, bx = Math.round(ox + Math.cos(a) * 25), by = Math.round(oy + Math.sin(a) * 25); disco(bx, by, 1.3, hex('#2a3644')); pset(bx - 1, by - 1, hex('#e8f0f4')); }
  disco(ox, oy, 22.5, hex('#0c1218'));
  disco(ox, oy, 21.5, (x, y) => { const v = (y - (oy - 21)) / 43; return v < 0.2 ? hex('#6a4c34') : v < 0.45 ? (g_bay(x, y) > 0.5 ? hex('#4e3826') : hex('#5a422e')) : v < 0.75 ? hex('#3a2a1e') : hex('#241a12'); });
  disco(ox + 2, oy - 17, 3, hex('#f8e0a0')); disco(ox + 2, oy - 17, 1.6, hex('#fff8e0'));
  for (let y = oy - 20; y < oy - 6; y++) for (let x = ox - 14; x <= ox + 18; x++) { const d = Math.hypot(x - ox - 2, (y - oy + 17) * 1.4); if (d < 16 && d > 3 && (1 - d / 16) * 0.7 > g_bay(x, y) && Math.hypot(x - ox, y - oy) < 21) g_tine(R, x, y, hex('#e8b870'), 0.25); }
  rect(ox - 18, oy + 9, ox + 18, oy + 20, hex('#1a1410')); rect(ox - 18, oy + 9, ox + 18, oy + 9, hex('#4a3a2c'));
  for (let i = 0; i < 6; i++) { rect(ox - 16 + i * 6, oy + 11, ox - 12 + i * 6, oy + 14, hex('#0e1a14')); }
}

function g_subCerca(R, t, o) {
  const F = g_fijo(R, 'sj-buque-subcerca', () => { g_degradado(R, 0, 180, g_AGUA); }, () => g_subCercaFijo(R));
  const B = R.buf, m = F.m, claro = hex('#c8f0ff');
  // los rayos de luz que bajan desde la superficie, inclinados, que se mueven despacio
  for (let k = 0; k < 5; k++) { const x0 = -40 + k * 78 + Math.sin(t * 0.25 + k * 1.7) * 14, w0 = 5 + (k % 3) * 3;
    for (let y = 0; y < 180; y++) { const xc = x0 + y * 0.42, w = w0 + y * 0.05, a = 0.2 * (1 - y / 190) * (0.6 + 0.4 * Math.sin(t * 0.7 + k * 2 + y * 0.01));
      for (let x = Math.max(0, Math.floor(xc - w)); x <= Math.min(319, Math.ceil(xc + w)); x++) { if (!m[y * 320 + x]) continue; const f = 1 - Math.abs(x - xc) / w; if (f * a * 3 > g_bay(x, y) * 0.9 + 0.05) B[y * 320 + x] = g_mez(B[y * 320 + x], claro, a); } } }
  // los reflejos de la superficie arriba (cáusticas) y la nieve marina que baja
  for (let y = 0; y < 14; y++) for (let x = 0; x < 320; x++) { if (!m[y * 320 + x] || g_calma(x, y)) continue; const w = Math.sin(x * 0.12 + t * 1.3 + Math.sin(y * 0.6 + t) * 2) + Math.sin(x * 0.05 - t * 0.9 + y * 0.3); if (w > 1.3 - y * 0.03) B[y * 320 + x] = g_mez(B[y * 320 + x], claro, 0.35 - y * 0.02); }
  for (let k = 0; k < 46; k++) { const x = Math.round((h(k, 1, 61) * 340 + Math.sin(t * 0.5 + k) * 4 - t * 2) % 340 + 340) % 340 - 10, y = Math.round((h(k, 2, 61) * 190 + t * (2 + h(k, 3, 61) * 3)) % 190) - 5; if (x >= 0 && x < 320 && y >= 0 && y < 180 && m[y * 320 + x] && !g_calma(x, y)) B[y * 320 + x] = g_mez(B[y * 320 + x], hex('#e0f0f8'), 0.5); }
  // un banco de peces pequeños abajo a la izquierda y dos jureles plateados que cruzan por detrás
  const pez = (px, py, d, l, c, cS, cL) => { px = Math.round(px); py = Math.round(py); const ps = (X, Y, col) => { if (X >= 0 && X < 320 && Y >= 0 && Y < 180 && m[Y * 320 + X]) B[Y * 320 + X] = col; };
    for (let i = 0; i < l; i++) { const hh = i < l * 0.25 ? 1 : i > l - 2 ? 0 : 1; ps(px + d * i, py, c); if (hh) { ps(px + d * i, py - 1, cL); ps(px + d * i, py + 1, cS); } }
    ps(px + d * l, py - 1, cS); ps(px + d * l, py + 1, cS); ps(px + d * (l + 1), py - 2, cS); ps(px + d * (l + 1), py + 2, cS); ps(px + d, py - 1, hex('#0a1020')); };
  for (let k = 0; k < 13; k++) { const bx = ((t * 7 + h(k, 1, 71) * 30) % 420) - 60, x = 300 - bx + (k % 4) * 6 + Math.sin(t * 2 + k) * 2, y = 158 + (k % 5) * 4 + Math.sin(t * 1.3 + k * 0.7) * 2; pez(x, y, -1, 4, hex('#9ac0d8'), hex('#4a7a9a'), hex('#d8f0ff')); }
  for (let k = 0; k < 2; k++) { const x = ((t * 14 + k * 160) % 400) - 40, y = 22 + k * 10 + Math.sin(t + k) * 2; pez(x, y, 1, 9, hex('#a8c8dc'), hex('#5a7a94'), hex('#eaf6ff')); }
  // una tortuga carey que pasa despacio por detrás, arriba a la izquierda, remando con las aletas
  { const tx = ((t * 5 + 30) % 420) - 50, ty = 36 + Math.sin(t * 0.5) * 3, ab = Math.sin(t * 2.2), ps = (X, Y, c) => { X = Math.round(X); Y = Math.round(Y); if (X >= 0 && X < 320 && Y >= 0 && Y < 180 && m[Y * 320 + X] && !g_calma(X, Y)) B[Y * 320 + X] = c; };
    const aleta = (bx, by, l, a, c) => { for (let i = 0; i <= l; i++) for (let w = -1; w <= 1; w++) ps(bx + Math.cos(a) * i - Math.sin(a) * w * (1 - i / l) * 1.5, by + Math.sin(a) * i + Math.cos(a) * w * (1 - i / l) * 1.5, c); };
    aleta(tx - 6, ty + 2, 5, 2.6 + ab * 0.3, hex('#4a5a3a')); aleta(tx + 4, ty + 2, 9, 1.9 + ab * 0.6, hex('#5a6a44'));
    for (let j = -5; j <= 5; j++) for (let i = -9; i <= 9; i++) { const e = (i / 9) ** 2 + (j / 5) ** 2; if (e > 1) continue; const pl = (Math.floor((i + 9) / 4) + Math.floor((j + 5) / 3)) & 1; ps(tx + i, ty + j, e > 0.75 ? hex('#3a3018') : j < -2 ? (pl ? hex('#a88a4a') : hex('#8a6e34')) : pl ? hex('#7a5e2a') : hex('#6a5222')); }
    for (let j = -2; j <= 2; j++) for (let i = 0; i <= 4; i++) if (i * i / 16 + j * j / 4 <= 1) ps(tx + 10 + i, ty - 1 + j, hex('#8a8a5a')); ps(tx + 13, ty - 2, hex('#0a0a0a'));
    aleta(tx + 4, ty - 2, 8, -1.9 - ab * 0.6, hex('#6a7a4e')); }
  // una medusa que late y baja despacio abajo a la izquierda (la campana translúcida y sus hilos)
  { const mx = 44 + Math.sin(t * 0.3) * 6, my = 118 + Math.sin(t * 0.4) * 4, lat = 0.8 + 0.2 * Math.sin(t * 2.6), cM = hex('#c8e8ff'), cMs = hex('#8ac0e8');
    for (let j = -6; j <= 0; j++) for (let i = -9; i <= 9; i++) { const e = (i / (8 * lat)) ** 2 + (j / 6) ** 2; if (e > 1) continue; const X = Math.round(mx + i), Y = Math.round(my + j); if (X < 0 || X > 319 || !m[Y * 320 + X]) continue; B[Y * 320 + X] = g_mez(B[Y * 320 + X], e > 0.7 ? cM : cMs, e > 0.7 ? 0.7 : 0.35); }
    for (let k = -3; k <= 3; k++) for (let j = 1; j < 14 + Math.abs(k); j++) { const X = Math.round(mx + k * 2.2 * lat + Math.sin(t * 2 + j * 0.4 + k) * 1.2), Y = Math.round(my + j); if (X >= 0 && X < 320 && Y < 180 && m[Y * 320 + X] && (j & 1)) B[Y * 320 + X] = g_mez(B[Y * 320 + X], cM, 0.5); } }
  // los haces de los dos focos, hacia la izquierda, con motas que brillan dentro
  for (const [lx, ly, ab] of [[113, 62, -0.05], [103, 132, 0.12]]) for (let x = lx; x >= 0; x--) { const d = lx - x, w = 3 + d * 0.22, yc = ly + d * ab, a = 0.42 * (1 - d / 160);
    if (a <= 0) break; for (let y = Math.round(yc - w); y <= Math.round(yc + w); y++) { if (y < 0 || y > 179 || !m[y * 320 + x]) continue; const f = 1 - Math.abs(y - yc) / w; if (f * a * 2.4 > g_bay(x, y) * 0.8) B[y * 320 + x] = g_mez(B[y * 320 + x], hex('#f0fcff'), a * (0.5 + f * 0.5)); if (h(x, y, Math.floor(t * 3)) > 0.985) B[y * 320 + x] = hex('#ffffff'); } }
  // la luz de la superficie que juega en el lomo del casco
  for (let y = 54; y < 76; y++) for (let x = 100; x < 300; x++) { if (m[y * 320 + x]) continue; const w = Math.sin(x * 0.09 + t * 1.6 + y * 0.2) + Math.sin(x * 0.04 - t * 1.1); if (w > 1.25) B[y * 320 + x] = g_mez(B[y * 320 + x], hex('#ffffff'), 0.28); }
  // el cable que sube desde la argolla y se mece; la hélice que gira en su tobera; el destello de la torreta
  { const sw = Math.sin(t * 0.8) * 6; for (let y = 0; y <= 28; y++) { const u = 1 - y / 28, x = Math.round(224 + sw * u * u); R.pset(x, y, hex('#1a2430')); R.pset(x + 1, y, hex('#5a6a78')); } }
  { const a = t * 9; for (let k = 0; k < 3; k++) { const an = a + k * 2.09, l = Math.cos(an) * 9; R.linea(306, 118, 306 + Math.round(Math.sin(an) * 2), 118 + Math.round(l), hex('#c8d4dc')); } R.disco(306, 118, 2, hex('#3a4a5a')); }
  if ((t % 1.6) < 0.12) { R.disco(200, 35, 2.5, hex('#ffffff')); for (let k = 3; k < 7; k++) for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) g_tine(R, 200 + i * k, 35 + j * k, hex('#ffffff'), 0.6 - k * 0.07); } else R.pset(200, 35, hex('#8a9aa8'));
  // las luces del cuadro de instrumentos dentro de la esfera
  for (let i = 0; i < 6; i++) { const on = Math.sin(t * (1.3 + i * 0.4) + i * 2) > 0, x = 136 + i * 6, y = 107 + (i & 1); R.pset(x, y, on ? [g_P.led, g_P.ledA, g_P.ledR][i % 3] : hex('#2a2a22')); R.pset(x + 1, y, on ? hex('#6ab0e0') : hex('#1a2a2a')); }
  // burbujas que salen de las válvulas del lomo y suben
  for (let k = 0; k < 12; k++) { const u = (t * 0.45 + h(k, 1, 81)) % 1, sx = k % 2 ? 262 : 186, x = Math.round(sx + Math.sin(u * 14 + k) * 3 + u * 10), y = Math.round(54 - u * 60), r = 0.8 + u * 1.8; if (y < 0 || g_calma(x, y)) continue; R.disco(x, y, r + 0.6, hex('#a8dcf4')); if (r > 1.2) R.disco(x, y, r - 0.6, hex('#3a90c4')); R.pset(x - 1, y - 1, hex('#ffffff')); }
  return { sub: [200, 100] };
}

// el canto del ojo de buey por delante de los dos chibis: repone los picos del cuadrado que sobran (del búfer fijo), el
// aro de acero y el reflejo del cristal
function g_ojoDelante(R, t) {
  const f = g_FIJOS.get('sj-buque-subcerca'); if (!f) return;
  const B = R.buf, ox = 150, oy = 96;
  for (let y = oy - 29; y <= oy + 29; y++) for (let x = ox - 29; x <= ox + 29; x++) { const d = Math.hypot(x + 0.5 - ox, y + 0.5 - oy); if (d > 21.6 && d < 29) B[y * 320 + x] = f.b[y * 320 + x]; }
  // el cristal: un velo azulado leve y dos reflejos en arco arriba a la izquierda
  for (let y = oy - 21; y <= oy + 21; y++) for (let x = ox - 21; x <= ox + 21; x++) { const d = Math.hypot(x + 0.5 - ox, y + 0.5 - oy); if (d > 21.5) continue; if (((x + y) & 3) === 0) B[y * 320 + x] = g_mez(B[y * 320 + x], hex('#6ab8e0'), 0.18);
    const a = Math.atan2(y - oy, x - ox); if (a > -2.6 && a < -1.7 && (Math.abs(d - 18) < 0.8 || (Math.abs(d - 15.5) < 0.6 && a > -2.4 && a < -1.95))) B[y * 320 + x] = g_mez(B[y * 320 + x], hex('#ffffff'), 0.6); }
  const g = ((t * 0.5) % 2.4); if (g < 1) { const a = -2.8 + g * 1.6, d = 20.5; R.pset(Math.round(ox + Math.cos(a) * d), Math.round(oy + Math.sin(a) * d), hex('#ffffff')); }
}

// la cubierta de acero antideslizante en perspectiva (punto de fuga vx, vy): juntas, cáncamos, motas y manchas
function g_cubiertaAcero(R, tn, y0, vx, vy, luzX, sem = 0) {
  const P = g_P, c = tn(P.cub), cS = tn(P.cubS), cL = tn(P.cubL), cD = tn(P.cubD), cO = tn(P.oxido), cC = tn(hex('#c89a70')), B = R.buf;
  const filas = [1, 2, 3, 4, 5, 6].map((k) => Math.round(y0 + (180 - y0) * (k / 6) ** 1.6));
  for (let y = y0; y < 180; y++) { const d = (y - y0) / (180 - y0), F = y * 320;
    for (let x = 0; x < 320; x++) {
      const r = h(x, y, 91 + sem); let col = r > 0.86 ? cL : r < 0.1 ? cS : c;
      // el reflejo cálido del sol en el acero mojado, más fuerte lejos y hacia el lado del sol
      const lz = Math.max(0, 1 - Math.abs(x - luzX) / (60 + d * 120)) * (1 - d) * 0.55; if (lz > g_bay(x, y) + 0.15) col = cC;
      const xf = vx + (x - vx) * (y0 - vy) / (y - vy), u = (xf + 400) / 46; if (Math.abs(u - Math.round(u)) * 46 * (y - vy) / (y0 - vy) < 0.55) col = cD;
      if (filas.includes(y)) col = cD; else if (filas.includes(y - 1)) col = g_mez(col, cL, 0.4);
      if (h(x >> 3, y >> 2, 93 + sem) > 0.94 && r > 0.4) col = cO;
      B[F + x] = col;
    } }
  // los cáncamos en los cruces de las juntas (un cuadradito oscuro con su anilla clara)
  for (const y of filas.slice(0, 4)) for (let k = -10; k < 20; k++) { const xf = -400 + k * 92, x = Math.round(vx + (xf - vx) * (y - vy) / (y0 - vy)); if (x < 2 || x > 317) continue; R.pset(x, y, tn(P.k)); R.pset(x + 1, y, tn(P.k)); R.pset(x, y - 1, cL); }
}

// el pórtico de popa (patas en x 114 y 226 sobre la cubierta, y 118): a = 0 vertical, hacia el mar; a = 1 basculado
// hacia dentro (la viga baja y se acerca). Devuelve el motón [x, y]
function g_portico(R, a, tn, t) {
  const P = g_P, K = tn(P.k), top = Math.round(lerp(40, 64, a)), hw = lerp(55, 61, a), g = lerp(5, 6.5, a);
  const pata = (bx, tx) => { R.poligono([[bx - g, 118], [bx + g, 118], [tx + g * 0.8, top], [tx - g * 0.8, top]], K);
    R.poligono([[bx - g + 1, 118], [bx + g - 1, 118], [tx + g * 0.8 - 1, top], [tx - g * 0.8 + 1, top]], (x, y) => { const u = (y - top) / (118 - top), xc = lerp(tx, bx, u), s = x - xc; return tn(y > 104 ? (((x + y) >> 2) & 1 ? P.amarillo : P.k) : s > g * 0.45 ? P.grisL : s < -g * 0.4 ? P.grisD : P.gris); }); };
  pata(114, 170 - hw); pata(226, 170 + hw);
  // los cilindros hidráulicos desde la cubierta hasta media pata
  for (const [bx, tx, d] of [[100, 170 - hw, -1], [240, 170 + hw, 1]]) { const mx = lerp(tx, bx + d * 14, 0.55), my = lerp(top, 118, 0.55); R.linea(bx, 126, mx, my, tn(P.grisD)); R.linea(bx + d, 126, mx + d, my, tn(P.grisL)); R.linea(bx, 125, lerp(bx, mx, 0.5), lerp(125, my, 0.5), tn(P.grisS)); R.disco(bx, 126, 2, tn(P.grisD)); }
  // la viga de arriba con su luz, sus remaches y el motón colgado en medio
  R.poligono([[170 - hw - g, top - 5], [170 + hw + g, top - 5], [170 + hw + g, top + 3], [170 - hw - g, top + 3]], K);
  R.poligono([[170 - hw - g + 1, top - 4], [170 + hw + g - 1, top - 4], [170 + hw + g - 1, top + 2], [170 - hw - g + 1, top + 2]], (x, y) => tn(y === top - 4 ? P.grisL : y >= top + 1 ? P.grisS : P.gris));
  for (let x = Math.round(170 - hw); x < 170 + hw; x += 9) R.pset(x, top - 1, tn(P.grisD));
  g_cifras(R, '10', 162, top - 3, tn(P.amarillo));
  const my = top + 7; R.poligono([[166, top + 2], [174, top + 2], [175, my + 3], [165, my + 3]], K); R.poligono([[167, top + 3], [173, top + 3], [174, my + 2], [166, my + 2]], tn(P.grisS)); R.disco(170, my - 1, 2.4, tn(P.grisD)); R.pset(169, my - 2, tn(P.grisL));
  return [170, my + 3, top];
}

function g_cubiertaFijo(R, luz) {
  const { rect, pset, linea, poligono, disco } = R, P = g_P, L = g_LUZ[luz], tn = g_tn(luz), K = tn(P.k), noche = luz === 'noche';
  const G = tn(P.gris), GS = tn(P.grisS), GL = tn(P.grisL), GD = tn(P.grisD);
  // el sol que se pone en el mar y la costa de Cartagena en silueta: las torres de Bocagrande y el cerro de la Popa
  g_sol(R, noche ? 90 : 66, noche ? 30 : 77, noche ? 6 : 9, L, noche ? 999 : 87);
  for (let x = 250; x < 298; x++) { const a = Math.max(0, 8 - Math.abs(x - 274) * 0.32 + Math.sin(x * 0.4) * 0.6); for (let y = Math.round(88 - a); y < 88; y++) pset(x, y, L.costa[1]); }
  rect(271, 79, 276, 80, tn(hex('#e8dcc8'))); pset(273, 78, tn(hex('#e8dcc8')));
  for (let x = 150; x < 320; x++) pset(x, 87, L.costa[1]);
  for (let i = 0; i < 22; i++) { const x = 172 + Math.round(i * 3.4 + h(i, 1, 21) * 2), w = 2 + Math.round(h(i, 2, 21) * 2), a = 3 + Math.round((i > 8 && i < 19 ? 9 : 3) * h(i, 3, 21));
    rect(x, 87 - a, x + w, 87, L.costa[2]); for (let y = 88 - a; y < 87; y += 2) for (let xx = x; xx <= x + w; xx += 2) if (h(xx, y, 22) > (noche ? 0.35 : 0.72)) pset(xx, y, tn(hex('#ffd890'))); }
  g_degradado(R, 88, 120, L.mar);
}

function g_cubiertaResto(R, luz) {
  const { rect, pset, linea, poligono, disco } = R, P = g_P, tn = g_tn(luz), K = tn(P.k);
  const G = tn(P.gris), GS = tn(P.grisS), GL = tn(P.grisL), GD = tn(P.grisD);
  g_cubiertaAcero(R, tn, 118, 170, 30, 238);
  // las rayas amarillas de la zona de maniobra (en perspectiva) y las de peligro al pie del pórtico
  for (const xf of [96, 244]) for (let y = 119; y < 180; y++) { const x = Math.round(170 + (xf - 170) * (y - 30) / 88); pset(x, y, tn(P.amarillo)); pset(x + 1, y, tn(P.amarilloS)); }
  for (const yy of [124, 166]) { const xa = Math.round(170 + (96 - 170) * (yy - 30) / 88), xb = Math.round(170 + (244 - 170) * (yy - 30) / 88); rect(xa, yy, xb, yy, tn(P.amarillo)); }
  // la borda gris (x 0–120 y 220–320, y 106–118) con su barandilla y el canto; la abertura de popa entre medias
  for (const [x0, x1] of [[0, 120], [220, 319]]) { rect(x0, 106, x1, 117, G); rect(x0, 106, x1, 107, GL); rect(x0, 108, x1, 108, GD); rect(x0, 116, x1, 117, GS);
    for (let x = x0 + 8; x < x1; x += 20) { rect(x, 109, x, 115, GL); rect(x + 1, 109, x + 1, 115, GS); rect(x + 4, 114, x + 7, 116, K); }
    for (let x = x0; x <= x1; x += 14) rect(x, 98, x, 106, GS); rect(x0, 98, x1, 98, GL); rect(x0, 102, x1, 102, GS); }
  for (const sx of [40, 70, 262, 300]) for (let j = 0; j < 4 + (sx % 3); j++) pset(sx, 109 + j, tn(j < 2 ? P.oxido : P.oxidoS));
  rect(120, 114, 220, 117, GS); rect(120, 114, 220, 114, GL); for (let x = 124; x < 218; x += 6) pset(x, 116, GD);
  rect(118, 92, 121, 117, GD); rect(219, 92, 222, 117, GD); rect(118, 92, 121, 92, GL); rect(219, 92, 222, 92, GL);
  // el número del buque en la borda, solo cifras
  g_cifras(R, '61', 268, 109, tn(P.blanco));
  // los salvavidas naranjas colgados de la barandilla
  for (const lx of [56, 284]) { disco(lx, 104, 6, K); disco(lx, 104, 5, (x, y) => (Math.floor((Math.atan2(y - 104, x - lx) + 3.2) / 0.785) & 1 ? tn(P.naranja) : tn(P.blanco))); disco(lx, 104, 2.6, G); disco(lx, 104, 2, GS); pset(lx - 3, 101, tn(P.naranjaL)); linea(lx - 4, 100, lx + 4, 100, tn(P.caboS)); }
  // el contenedor-laboratorio (x 0–46, y 84–140): chapa ondulada, el aire acondicionado, la puerta abierta con pantallas
  rect(0, 84, 46, 140, K);
  for (let y = 86; y < 138; y++) for (let x = 0; x < 45; x++) pset(x, y, tn(x % 3 === 0 ? P.blancoS : x % 3 === 1 ? P.blanco : hex('#dfe4e4')));
  rect(0, 85, 45, 87, GS); rect(0, 85, 45, 85, GL); rect(0, 136, 45, 138, GS); for (const [x, y] of [[0, 85], [42, 85], [0, 135], [42, 135]]) rect(x, y, x + 3, y + 3, GD);
  rect(29, 99, 45, 137, K); rect(30, 100, 44, 137, tn(hex('#121a26')));
  rect(31, 104, 40, 112, tn(hex('#0a1420'))); rect(32, 105, 39, 111, tn(P.azulPS)); rect(32, 118, 37, 123, tn(P.azulPS)); rect(30, 126, 44, 128, tn(hex('#2a3442'))); rect(36, 128, 38, 137, tn(hex('#22262c')));
  rect(45, 99, 48, 139, tn(P.blancoS)); rect(46, 100, 47, 138, tn(P.blanco)); for (const yy of [104, 130]) rect(46, yy, 47, yy + 1, GD);
  rect(5, 92, 21, 105, K); rect(6, 93, 20, 104, GL); rect(6, 93, 20, 93, tn(P.blancoL)); disco(13, 99, 4.6, GD);
  g_cifras(R, '61', 10, 116, GD); rect(4, 122, 24, 123, tn(P.naranja));
  // los cables del laboratorio que cruzan la cubierta hasta el pórtico
  for (const [c, dy] of [[tn(hex('#22242a')), 0], [tn(P.naranjaS), 3]]) { let px = 44, py = 140 + dy; for (let k = 1; k <= 20; k++) { const u = k / 20, x = lerp(44, 116, u), y = 140 + dy - u * 16 + Math.sin(u * 5) * 4; linea(px, py, x, y, c); px = x; py = y; } }
  // el chigre (x 248–306, y 106–136): el tambor de cable, las pestañas, la bancada y el motor
  rect(248, 130, 306, 137, K); rect(249, 131, 305, 136, GS); rect(249, 131, 305, 131, GL);
  for (const fx of [252, 290]) { rect(fx, 106, fx + 4, 132, K); rect(fx + 1, 107, fx + 3, 131, G); rect(fx + 1, 107, fx + 1, 131, GL); }
  rect(257, 110, 289, 129, K);
  rect(294, 116, 308, 131, K); rect(295, 117, 307, 130, tn(hex('#3a5a7a'))); rect(295, 117, 307, 117, tn(hex('#5a7a9a'))); for (let y = 120; y < 129; y += 2) rect(297, y, 305, y, tn(hex('#2a4a6a')));
  linea(300, 116, 300, 108, GD); linea(300, 108, 292, 108, GD);
  // el asta de popa (x 300, y 60–106)
  rect(300, 61, 301, 106, GD); rect(300, 61, 300, 106, GL); disco(300, 59, 1.6, tn(P.amarillo));
  // la escotilla de cubierta abajo a la derecha (brazola, tapa con nervios y trincas) y el umbilical naranja enrollado
  rect(246, 160, 306, 179, K); rect(247, 161, 305, 179, GS); rect(250, 163, 302, 179, G); rect(250, 163, 302, 163, GL); for (let x = 256; x < 300; x += 10) rect(x, 164, x + 1, 179, GS);
  for (const [tx, ty] of [[248, 166], [304, 166], [248, 176], [304, 176]]) { rect(tx - 1, ty - 1, tx + 1, ty + 1, GD); pset(tx, ty - 1, GL); }
  for (let y = 158; y < 161; y++) for (let x = 246; x < 308; x++) if ((x + y) & 1) pset(x, y, g_mez(R.pget(x, y), tn(P.cubD), 0.5));
  for (let k = 0; k < 4; k++) for (let a = 0; a < 6.3; a += 0.04) { const x = Math.round(124 + Math.cos(a) * (15 - k * 3)), y = Math.round(171 + Math.sin(a) * (5 - k)); pset(x, y, tn(Math.sin(a) < -0.2 ? P.naranjaL : Math.sin(a) > 0.5 ? P.naranjaD : P.naranja)); }
  linea(139, 171, 156, 160, tn(P.naranjaS)); linea(139, 170, 156, 159, tn(P.naranja));
  // el soporte del robot: bastidor gris con patas y pies, dos cunas de goma, y su sombra en la cubierta
  for (let y = 153; y < 160; y++) for (let x = 118; x < 224; x++) { const e = ((x - 168) / 56) ** 2 + ((y - 155.5) / 4) ** 2; if (e < 1 && (1 - e) * 1.5 > g_bay(x, y)) pset(x, y, g_mez(R.pget(x, y), tn(P.cubD), 0.65)); }
  rect(124, 145, 216, 150, K); rect(125, 146, 215, 149, tn(hex('#4a6a8a'))); rect(125, 146, 215, 146, tn(hex('#7a9aba'))); rect(125, 149, 215, 149, tn(hex('#2e4660'))); for (let x = 130; x < 214; x += 12) pset(x, 147, tn(hex('#2e4660')));
  for (const lx of [127, 166, 210]) { rect(lx - 2, 149, lx + 2, 155, K); rect(lx - 1, 150, lx + 1, 154, tn(hex('#2e4660'))); rect(lx - 4, 154, lx + 4, 156, GD); }
  for (const sx of [134, 192]) { rect(sx, 136, sx + 16, 146, K); rect(sx + 1, 137, sx + 15, 145, tn(hex('#4a6a8a'))); rect(sx + 1, 137, sx + 1, 145, tn(hex('#7a9aba')));
    for (let x = sx + 1; x < sx + 16; x++) { const y = 137 + Math.round(((x - sx - 8) / 8) ** 2 * -3 + 3); rect(x, y - 1, x, 140, tn(P.goma)); pset(x, y - 2, tn(P.gomaL)); } }
}

function g_cubierta(R, t, o, luz) {
  const L = g_LUZ[luz], hor = 88, tn = g_tn(luz), P = g_P, noche = luz === 'noche';
  const F = g_fijo(R, 'sj-buque-cub-' + luz, () => { g_degradado(R, 0, hor, L.cielo); g_cubiertaFijo(R, luz); }, () => g_cubiertaResto(R, luz));
  g_nubes(R, t, F.m, hor, L, 3);
  // pelícanos en fila a ras del agua y una fragata que planea alta
  for (let k = 0; k < 4; k++) { const x = ((t * 10 + 30) % 440) - 60 - k * 13, y = hor - 2 - k * 0.5 + Math.sin(t * 0.7 + k) * 0.6; g_pelicano(R, F.m, x, y, t, k, tn); }
  { const fx = 196 + Math.sin(t * 0.3) * 24, fy = 56 + Math.sin(t * 0.5) * 3, c = tn(hex('#1e1a24')), Q = [[-7, -2], [-6, -2], [-5, -1], [-4, -1], [-3, 0], [-2, 0], [-1, 0], [0, 0], [1, 0], [2, 0], [3, 0], [4, -1], [5, -1], [6, -2], [7, -2], [0, 1], [-1, 1], [0, 2], [1, 3], [-1, 3]];
    for (const [i, j] of Q) { const X = Math.round(fx + i), Y = Math.round(fy + j + (Math.abs(i) > 3 ? Math.round(Math.sin(t * 1.2) * 0.6) : 0)); if (F.m[Y * 320 + X] && !g_calma(X, Y)) R.pset(X, Y, c); } }
  g_marVivo(R, t, F.m, hor, 120, L, noche ? 90 : 66, 30);
  // las ventanas de la costa que se encienden y se apagan
  for (let k = 0; k < 6; k++) { const x = 174 + Math.round(h(k, 1, 23) * 74), y = 80 + Math.round(h(k, 2, 23) * 5); if (Math.sin(t * 0.9 + k * 2.1) > 0.3 && !F.m[y * 320 + x]) R.pset(x, y, tn(hex('#ffe0a0'))); }
  // la cadena de la abertura de popa, amarilla y negra, que se mece
  for (let x = 122; x <= 218; x++) { const u = (x - 120) / 100, y = Math.round(100 + Math.sin(u * Math.PI) * 6 + Math.sin(t * 1.2) * Math.sin(u * Math.PI) * 1.2); R.pset(x, y, tn(((x >> 2) & 1) ? P.amarillo : P.k)); }
  // la bandera de Colombia en el asta y el ventilador del aire acondicionado del laboratorio
  g_bandera(R, 300, 62, 16, 10, t, -1, 'colombia', tn);
  { const a = t * 12; for (let k = 0; k < 3; k++) { const an = a + k * 2.09; R.linea(13, 99, 13 + Math.round(Math.cos(an) * 4), 99 + Math.round(Math.sin(an) * 4), tn(P.grisS)); } R.pset(13, 99, tn(P.k)); }
  for (let y = 105; y <= 111; y++) for (let x = 32; x <= 39; x++) if (((x + y + Math.floor(t * 4)) % 5) === 0) R.pset(x, y, tn(P.azulPL)); if (Math.sin(t * 3) > 0) R.rect(33, 119, 36, 120, tn(P.led));
  // el robot: sube del mar por detrás de la popa, el pórtico lo trae y lo posa en su soporte
  const r = Math.max(0, Math.min(1, o.robot ?? 1)), ease = (u) => u * u * (3 - 2 * u);
  let a = 0, rx = 170, ry, s = 0.8;
  if (r < 0.4) { ry = lerp(128, 80, ease(r / 0.4)); }
  else if (r < 0.75) { const u = ease((r - 0.4) / 0.35); a = u; ry = lerp(80, 112, u); s = lerp(0.8, 1, u); }
  else { a = 1; s = 1; ry = lerp(112, 132, ease((r - 0.75) / 0.25)); }
  // la sombra del robot que cuelga sobre la cubierta (más nítida cuanto más cerca)
  if (r >= 0.4 && r < 1) { const k = (r - 0.4) / 0.6; for (let y = 151; y < 158; y++) for (let x = 120; x < 222; x++) { const e = ((x - 170) / (46 + (1 - k) * 10)) ** 2 + ((y - 154.5) / 3.5) ** 2; if (e < 1 && k * 0.7 > g_bay(x, y)) g_tine(R, x, y, tn(P.cubD), 0.5); } }
  const [mx, my] = g_portico(R, a, tn, t);
  // el tambor del chigre que recoge el cable mientras el robot sube, y el cable hasta el pórtico
  { const gir = r * 60; for (let y = 111; y <= 128; y++) for (let x = 258; x <= 288; x++) { const v = (y + Math.floor(gir)) % 3; R.pset(x, y, tn(v === 0 ? P.grisD : y < 115 ? P.grisL : y > 124 ? P.grisS : P.gris)); } }
  R.linea(273, 111, 170 + lerp(55, 61, a), Math.round(lerp(40, 64, a)) - 2, tn(P.grisD));
  const tope = ry - 9 * s;
  R.linea(mx, my, rx, Math.round(tope), tn(P.grisD)); R.linea(mx + 1, my, rx + 1, Math.round(tope), tn(P.grisS));
  if (r < 0.4) R.recorte([0, 0, 319, 112]);
  const rob = c_robot(R, rx, ry, t, { escala: s, dir: -1, luz, gotea: true, caida: r < 0.4 ? Math.max(4, 113 - ry - 7 * s) : r < 1 ? 154 - ry - 7 * s : 6, helice: r < 0.3 ? 0.4 : 0 });
  R.recorte(null);
  // salpicaduras en el mar cuando sale y el charco que crece bajo el soporte
  if (r > 0.05 && r < 0.45) for (let x = 140; x <= 200; x++) { const w = Math.sin(x * 0.6 + t * 7); if (w > 0.2) R.pset(x, 112 - (w > 0.8 ? 1 : 0), tn(hex('#eef8ff'))); }
  if (r >= 0.75) { const k = Math.min(1, (r - 0.75) * 4); for (let y = 152; y < 160; y++) for (let x = 130; x < 212; x++) { const e = ((x - 170) / (40 * k + 1)) ** 2 + ((y - 156) / (3 * k + 0.5)) ** 2; if (e < 1 && ((x + y) & 1)) { const w = Math.sin(x * 0.4 + t * 3 + y); R.pset(x, y, tn(w > 0.7 ? hex('#ffd8a0') : w > -0.3 ? hex('#8a7a88') : hex('#5a5468'))); } } }
  return { gancho: [mx, my], robot: [rx, Math.round(ry)], robotEscala: s, portico: a };
}

// el bolardo doble con el cabo hecho firme en ocho y un rollo de cabo, abajo a la izquierda (por delante)
function g_bolardo(R, t, tn) {
  const P = g_P, K = tn(P.k), G = tn(P.gris), GS = tn(P.grisS), GL = tn(P.grisL), GD = tn(P.grisD), cb = tn(P.cabo), cbS = tn(P.caboS), cbL = tn(P.caboL);
  for (let y = 175; y < 180; y++) for (let x = 0; x < 40; x++) if (((x + y) & 1) === 0) g_tine(R, x, y, tn(P.cubD), 0.5);
  R.rect(0, 172, 34, 179, K); R.rect(0, 173, 33, 179, GS); R.rect(0, 173, 33, 173, GL);
  for (const bx of [8, 26]) { R.rect(bx - 5, 152, bx + 5, 173, K); for (let y = 153; y < 173; y++) for (let x = bx - 4; x <= bx + 4; x++) R.pset(x, y, x < bx - 1 ? GL : x > bx + 2 ? GD : G); R.rect(bx - 6, 150, bx + 6, 153, K); R.rect(bx - 5, 151, bx + 5, 152, GL); }
  for (let k = 0; k < 4; k++) { const y = 158 + k * 3; R.linea(3, y, 31, y + 3, cbS); R.linea(3, y - 1, 31, y + 2, cb); R.linea(31, y, 3, y + 3, cbS); R.linea(31, y - 1, 3, y + 2, cbL); }
  for (let k = 0; k < 4; k++) { const rx = 14 - k * 3, ry = 5 - k; for (let a = 0; a < 6.3; a += 0.06) { const x = Math.round(50 + Math.cos(a) * rx), y = Math.round(173 + Math.sin(a) * ry); R.pset(x, y, Math.sin(a) < -0.3 ? cbL : Math.sin(a) > 0.4 ? cbS : cb); } }
  R.linea(36, 172, 30, 168, cb); R.linea(36, 173, 30, 169, cbS);
}

function g_cubiertaCercaFijo(R, luz) {
  const { rect, pset, linea, poligono, disco } = R, P = g_P, L = g_LUZ[luz], tn = g_tn(luz), K = tn(P.k), noche = luz === 'noche';
  const G = tn(P.gris), GS = tn(P.grisS), GL = tn(P.grisL), GD = tn(P.grisD);
  g_cubiertaAcero(R, tn, 116, 160, 20, 54, 7);
  // la borda (y 100–116) con su barandilla
  rect(0, 100, 319, 115, G); rect(0, 100, 319, 101, GL); rect(0, 102, 319, 102, GD); rect(0, 114, 319, 115, GS);
  for (let x = 6; x < 320; x += 24) { rect(x, 103, x, 113, GL); rect(x + 1, 103, x + 1, 113, GS); }
  for (let x = 2; x < 320; x += 16) rect(x, 92, x, 100, GS); rect(0, 92, 319, 92, GL); rect(0, 96, 319, 96, GS);
  for (const sx of [30, 140, 210]) for (let j = 0; j < 5; j++) pset(sx, 104 + j, tn(j < 2 ? P.oxido : P.oxidoS));
  { const lx = 98; disco(lx, 98, 7, K); disco(lx, 98, 6, (x, y) => (Math.floor((Math.atan2(y - 98, x - lx) + 3.2) / 0.785) & 1 ? tn(P.naranja) : tn(P.blanco))); disco(lx, 98, 3, G); disco(lx, 98, 2.4, GS); }
  // la pata del pórtico a la derecha (x 244–262), con el cilindro y las rayas de peligro abajo
  for (let y = 0; y < 117; y++) for (let x = 243; x <= 263; x++) { let c = x === 243 || x === 263 ? K : y > 98 ? ((((x + y) >> 2) & 1) ? P.amarillo : P.k) : x < 248 ? P.grisL : x > 258 ? P.grisD : P.gris; if (y % 26 === 13 && x > 244 && x < 262) c = P.grisD; if (y % 26 === 15 && (x === 246 || x === 260)) c = P.grisL; pset(x, y, tn(c)); }
  linea(226, 140, 246, 64, tn(P.grisD)); linea(227, 140, 247, 64, tn(P.grisL)); linea(228, 140, 248, 64, tn(P.gris)); linea(229, 140, 249, 64, tn(P.grisS)); disco(227, 140, 3, GD); rect(222, 141, 232, 144, GD);
  // el soporte del robot: dos cunas de goma, el bastidor, las patas y la sombra
  for (let y = 154; y < 162; y++) for (let x = 96; x < 232; x++) { const e = ((x - 162) / 70) ** 2 + ((y - 157.5) / 4.5) ** 2; if (e < 1 && (1 - e) * 1.6 > g_bay(x, y)) pset(x, y, g_mez(R.pget(x, y), tn(P.cubD), 0.7)); }
  rect(112, 141, 212, 147, K); rect(113, 142, 211, 146, tn(hex('#4a6a8a'))); rect(113, 142, 211, 142, tn(hex('#7a9aba'))); rect(113, 146, 211, 146, tn(hex('#2e4660'))); for (let x = 118; x < 210; x += 10) pset(x, 144, tn(hex('#2e4660')));
  for (const lx of [116, 162, 208]) { rect(lx - 2, 146, lx + 2, 155, K); rect(lx - 1, 147, lx + 1, 154, tn(hex('#2e4660'))); rect(lx - 5, 154, lx + 5, 157, GD); rect(lx - 5, 154, lx + 5, 154, GL); }
  for (const sx of [126, 180]) { rect(sx, 131, sx + 20, 142, K); rect(sx + 1, 132, sx + 19, 141, tn(hex('#4a6a8a'))); rect(sx + 1, 132, sx + 1, 141, tn(hex('#7a9aba')));
    for (let x = sx + 1; x < sx + 20; x++) { const y = 131 + Math.round(3 - ((x - sx - 10) / 10) ** 2 * 3); rect(x, y, x, 135, tn(P.goma)); pset(x, y - 1, tn(P.gomaL)); } }
  // el charco bajo el robot (su reflejo lo mueve cada fotograma)
  // la caja de transporte (x 4–58, y 132–160) con sus nervios, esquineras y cierres
  rect(4, 132, 58, 160, K); for (let y = 133; y < 160; y++) for (let x = 5; x < 58; x++) pset(x, y, tn(y < 137 ? hex('#dde2e6') : (y - 137) % 6 === 0 ? hex('#8a9098') : x > 54 ? hex('#9aa0a8') : hex('#c4cad0')));
  for (const [x, y] of [[4, 132], [54, 132], [4, 156], [54, 156]]) rect(x, y, x + 4, y + 4, GD);
  for (const lx of [18, 42]) { rect(lx, 139, lx + 4, 143, K); rect(lx + 1, 140, lx + 3, 142, GL); }
  for (let y = 160; y < 164; y++) for (let x = 2; x < 62; x++) if ((x + y) & 1) pset(x, y, g_mez(R.pget(x, y), tn(P.cubD), 0.6));
  // el portátil abierto (la pantalla la pinta cada fotograma) y el termo
  rect(10, 128, 42, 132, K); rect(11, 129, 41, 131, tn(hex('#3a3e46'))); for (let x = 13; x < 40; x += 2) pset(x, 130, tn(hex('#5a5e66')));
  rect(12, 108, 40, 128, K); rect(13, 109, 39, 127, tn(hex('#22262e')));
  rect(49, 112, 56, 132, K); rect(50, 113, 55, 131, tn(P.termo)); rect(50, 113, 51, 131, tn(hex('#5a8aba'))); rect(54, 113, 55, 131, tn(P.termoS)); rect(49, 108, 56, 112, K); rect(50, 109, 55, 111, tn(hex('#2a2a2e'))); rect(50, 122, 55, 123, tn(hex('#c8ccd0')));
  // el cable del portátil al morro del robot, tendido por la cubierta
  { let px = 40, py = 126; const pts = [[44, 134], [60, 156], [80, 158], [96, 150], [104, 132], [107, 127]]; for (const [x, y] of pts) { linea(px, py, x, y, tn(hex('#1a1a1e'))); linea(px, py - 1, x, y - 1, tn(hex('#3a3a42'))); px = x; py = y; } }
  // pisadas mojadas que van del soporte hacia la izquierda
  for (let k = 0; k < 7; k++) { const px = 104 - k * 13 + (k & 1) * 3, py = 166 + (k & 1) * 4 + k; for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) if (!(j === 3 && i === 1)) pset(px + i, py + j, g_mez(R.pget(px + i, py + j), tn(P.cubD), 0.55)); }
  // a la derecha, el maletín naranja y la manguera amarilla enrollada
  rect(288, 146, 318, 164, K); rect(289, 147, 317, 163, tn(P.naranja)); rect(289, 147, 317, 148, tn(P.naranjaL)); rect(289, 162, 317, 163, tn(P.naranjaS)); rect(300, 143, 306, 146, K); for (const lx of [292, 312]) rect(lx, 150, lx + 2, 153, tn(P.grisD));
  for (let y = 164; y < 168; y++) for (let x = 286; x < 320; x++) if ((x + y) & 1) pset(x, y, g_mez(R.pget(x, y), tn(P.cubD), 0.6));
  for (let k = 0; k < 4; k++) for (let a = 0; a < 6.3; a += 0.05) { const x = Math.round(260 + Math.cos(a) * (16 - k * 3)), y = Math.round(172 + Math.sin(a) * (5 - k)); pset(x, y, tn(Math.sin(a) < -0.2 ? P.amarilloL : Math.sin(a) > 0.5 ? P.amarilloD : P.amarillo)); }
}

function g_cubiertaCerca(R, t, o, luz) {
  const L = g_LUZ[luz], hor = 78, tn = g_tn(luz), P = g_P, noche = luz === 'noche';
  const F = g_fijo(R, 'sj-buque-cubcerca-' + luz, () => {
    g_degradado(R, 0, hor, L.cielo); g_sol(R, 200, noche ? 26 : 64, noche ? 5 : 10, L, noche ? 999 : 77);
    for (let x = 200; x < 320; x++) { const a = 3 + Math.sin(x * 0.06) * 2 + (x - 200) * 0.02; for (let y = Math.round(hor - a); y < hor; y++) R.pset(x, y, L.costa[(x + y) & 1 ? 1 : 0]); }
    R.rect(126, 74, 150, 77, L.costa[2]); R.rect(132, 70, 136, 73, L.costa[2]); R.rect(142, 72, 145, 73, L.costa[2]);
    g_degradado(R, hor, 102, L.mar);
  }, () => g_cubiertaCercaFijo(R, luz));
  g_nubes(R, t, F.m, hor, L, 6);
  for (let k = 0; k < 3; k++) { const x = ((t * 8 + 200) % 420) - 60 - k * 13, y = hor - 1 + Math.sin(t * 0.7 + k) * 0.5; g_pelicano(R, F.m, x, y, t, k, tn); }
  g_marVivo(R, t, F.m, hor, 102, L, 200, 34);
  // la gaviota posada en la borda, que gira la cabeza y a ratos estira las alas
  { const gx = 196, gy = 99, mira = Math.sin(t * 0.9) > 0 ? 1 : -1, ala = (t % 6) > 5.4, B = tn(hex('#f4f4f0')), G2 = tn(hex('#a8b0b8')), K = tn(P.k), pico = tn(P.amarillo);
    R.rect(gx - 3, gy - 5, gx + 3, gy - 2, B); R.rect(gx - 4, gy - 4, gx + 2, gy - 3, G2); R.rect(gx - 6, gy - 4, gx - 4, gy - 4, K); R.pset(gx + 3 * mira, gy - 7, B); R.rect(gx + mira, gy - 8, gx + 2 * mira + (mira > 0 ? 1 : 0), gy - 6, B); R.pset(gx + 2 * mira, gy - 7, K); R.pset(gx + 4 * mira, gy - 6, pico); R.pset(gx + 5 * mira, gy - 6, pico);
    R.pset(gx - 1, gy - 1, pico); R.pset(gx + 1, gy - 1, pico); if (ala) { R.linea(gx - 2, gy - 4, gx - 9, gy - 9, G2); R.linea(gx + 2, gy - 4, gx + 9, gy - 9, G2); } }
  // la pantalla del portátil: el sonar en cascada que corre (franjas ámbar con una sombra) y la barra de arriba
  { const x0 = 14, y0 = 110, x1 = 38, y1 = 126, des = Math.floor(t * 6);
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const fila = y + des, xc = Math.abs(x - 26), v = h(x, fila, 11) * 0.5 + (xc < 2 ? -1 : 0.3 + xc * 0.05) + (Math.sin(fila * 0.3) * 0.15); R.pset(x, y, v < 0 ? hex('#1a0e06') : v < 0.45 ? hex('#6a3a12') : v < 0.75 ? hex('#b86a20') : hex('#f0b050')); }
    R.rect(x0, y0, x1, y0 + 1, hex('#2a3a5a')); R.pset(x1 - 2, y0, P.led); g_cifras(R, '600', x0 + 1, y1 - 5, hex('#f8f0d0')); }
  g_taza(R, t, 44, 132, P.taza, P.tazaS, true);
  // el robot en su soporte, con la luz del atardecer en el lomo, goteando; el charco que tiembla
  const rob = c_robot(R, 162, 124, t, { escala: 1.25, dir: -1, luz, gotea: true, caida: 30, helice: 0 });
  for (let y = 156; y < 162; y++) for (let x = 120; x < 206; x++) { const e = ((x - 162) / 40) ** 2 + ((y - 159) / 2.5) ** 2; if (e < 1 && ((x + y) & 1)) { const w = Math.sin(x * 0.35 + t * 2.5 + y * 1.3); R.pset(x, y, tn(w > 0.75 ? hex('#ffe0a8') : w > -0.2 ? hex('#7a7488') : hex('#4a4658'))); } }
  return { robot: [162, 124], morro: rob.morro, cola: rob.cola };
}

// el perfil del delfín (u de 0 a 20 desde el hocico; v hacia abajo): lo arquea quien lo pinta
const g_DELFIN = [[-0.6, 6.4], [2.5, 6.8], [4, 7.4], [8, 7.6], [12, 6.4], [15, 4.4], [16.6, 3.2], [19.8, 5.8], [18.2, 2.6], [20.2, -0.6], [15.6, 1.8], [12, 2.4], [10.6, 2.2], [9.2, -2], [7.6, 1.8], [5.5, 2.4], [3.4, 2.8], [2, 3.8], [1.2, 5.4]];

// la rampa de las fotos del robot: verde azulado de agua honda, del negro al blanco del flash
const g_FOTO = ['#060c10', '#0e1c20', '#1a2e30', '#2a4644', '#3e5e58', '#587a70', '#7a9a8a', '#a4bea8', '#d0e2cc'].map(hex);

// una foto del fondo en el hueco [x0, y0, x1, y1]: k 0 rocas, 1 arena con ondas, 2 una red vieja, 3 piedras y un
// abanico de mar, 4 el cañón de bronce con el delfín en el cascabel, 5 el vídeo de 2022 (oro, una taza china y un cañón)
function g_fotoImagen(R, t, x0, y0, x1, y1, k) {
  const W = x1 - x0 + 1, H = y1 - y0 + 1, s = W / 178, X = (u) => x0 + u * W, Y = (v) => y0 + v * H, F = g_FOTO, B = R.buf, oro = k === 5;
  // el fondo: sedimento con grano, el flash en el centro y las esquinas oscuras
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const u = (x - x0) / W, v = (y - y0) / H, d = Math.hypot((u - 0.5) * 1.1, (v - 0.55) * 1.3);
    let b = 5.2 - d * 6.2 + (h(Math.floor(x / Math.max(1, s)), Math.floor(y / Math.max(1, s)), 31 + k) - 0.5) * 1.4;
    if (k === 1) b += Math.sin(u * 34 + Math.sin(v * 7) * 1.6) * 0.9;
    if (k === 2 || k === 3) b += (h(Math.floor(x / (3 * s)), Math.floor(y / (3 * s)), 37) - 0.5) * 0.8;
    if (oro) b -= 1.2;
    B[y * 320 + x] = F[Math.max(0, Math.min(8, Math.round(b + g_bay(x, y) - 0.5)))];
  }
  const tono = (b) => F[Math.max(0, Math.min(8, Math.round(b)))];
  // una roca con su sombra (contorno quebrado, la luz arriba)
  const roca = (cu, cv, rw, rh, sem, luz = 6) => { const n = 13, P = [], S = []; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, r = 0.75 + h(i, sem, 41) * 0.35; P.push([X(cu) + Math.cos(a) * rw * W * r, Y(cv) + Math.sin(a) * rh * H * r * (Math.sin(a) > 0 ? 0.7 : 1)]); }
    for (const [px, py] of P) S.push([px + 5 * s, py + 3 * s]); R.poligono(S, F[1]);
    R.poligono(P, (x, y) => { const v = (y - Y(cv)) / (rh * H), u = (x - X(cu)) / (rw * W); return tono(luz - v * 2.2 - u * 0.8 + (h(x >> 1, y >> 1, sem) - 0.5) * 1.2); }); };
  if (k === 0) { roca(0.32, 0.5, 0.17, 0.2, 1); roca(0.66, 0.62, 0.12, 0.13, 2, 5.5); roca(0.82, 0.32, 0.08, 0.1, 3, 5); roca(0.14, 0.78, 0.07, 0.07, 4, 5); }
  if (k === 1) { for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 + 0.3, cx = X(0.68), cy = Y(0.4); R.linea(cx, cy, cx + Math.cos(a) * 9 * s, cy + Math.sin(a) * 9 * s, F[8]); R.linea(cx + 1, cy, cx + 1 + Math.cos(a) * 8 * s, cy + Math.sin(a) * 8 * s, F[7]); }
    R.poligono([[X(0.2), Y(0.68)], [X(0.34), Y(0.64)], [X(0.36), Y(0.7)], [X(0.22), Y(0.74)]], F[5]); for (let i = 0; i < 6; i++) R.pset(X(0.22 + i * 0.022), Y(0.66 + i * 0.006), F[7]); }
  if (k === 2) { const pt = (i, j) => [X(0.12 + i * 0.075 + Math.sin(j * 0.9 + i * 0.4) * 0.012), Y(0.18 + j * 0.1 + Math.sin(i * 0.8) * 0.04 + (i > 5 ? (i - 5) * 0.03 : 0))];
    for (let j = 0; j < 8; j++) for (let i = 0; i < 11; i++) { const [ax, ay] = pt(i, j); if (i < 10) { const [bx, by] = pt(i + 1, j); R.linea(ax, ay, bx, by, F[7]); } if (j < 7) { const [bx, by] = pt(i, j + 1); R.linea(ax, ay, bx, by, F[6]); } }
    R.disco(X(0.86), Y(0.3), 5 * s, F[8]); R.disco(X(0.86), Y(0.3), 3.4 * s, F[6]); R.linea(X(0.86), Y(0.3), X(0.9), Y(0.9), F[5]); roca(0.2, 0.86, 0.06, 0.06, 6, 4.5); }
  if (k === 3) { for (let i = 0; i < 9; i++) roca(0.1 + h(i, 1, 43) * 0.8, 0.45 + h(i, 2, 43) * 0.45, 0.03 + h(i, 3, 43) * 0.05, 0.04 + h(i, 4, 43) * 0.05, 10 + i, 5);
    const bx = X(0.7), by = Y(0.62); for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * 0.2; R.linea(bx, by, bx + Math.cos(a) * 30 * s, by + Math.sin(a) * 30 * s, F[7]); } for (let r = 8; r < 30; r += 5) for (let a = -2.4; a < -0.7; a += 0.05) R.pset(bx + Math.cos(a) * r * s, by + Math.sin(a) * r * s, F[6]); }
  if (k === 4 || oro) {
    // el cañón de bronce, cubierto a medias de sedimento, con sus molduras y el delfín arqueado en el cascabel
    const ax = X(oro ? 0.52 : 0.32), ay = Y(oro ? 0.46 : 0.6), bx = X(oro ? 0.95 : 0.9), by = Y(oro ? 0.34 : 0.4), L = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / L, uy = (by - ay) / L, nx = -uy, ny = ux;
    const g0 = (oro ? 6 : 9) * s, g1 = (oro ? 4.5 : 6.5) * s, pc = oro ? [hex('#3a5a3a'), hex('#5a7a4a'), hex('#8aa070'), hex('#b8c890')] : [F[3], F[5], F[6], F[8]];
    R.poligono([[ax + nx * g0 + 4 * s, ay + ny * g0 + 3 * s], [bx + nx * g1 + 4 * s, by + ny * g1 + 3 * s], [bx - nx * g1 + 4 * s, by - ny * g1 + 3 * s], [ax - nx * g0 + 4 * s, ay - ny * g0 + 3 * s]], F[1]);
    R.poligono([[ax + nx * g0, ay + ny * g0], [bx + nx * g1, by + ny * g1], [bx - nx * g1, by - ny * g1], [ax - nx * g0, ay - ny * g0]], (x, y) => { const along = ((x - ax) * ux + (y - ay) * uy) / L, g = lerp(g0, g1, along), q = ((x - ax) * nx + (y - ay) * ny) / g;
      const anillo = [0.06, 0.3, 0.33, 0.56, 0.93].some((r) => Math.abs(along - r) < 0.012 + 0.6 / L); let c = q > 0.5 ? pc[0] : q > -0.1 ? pc[1] : q > -0.6 ? pc[2] : pc[3]; if (anillo) c = q > 0.2 ? F[1] : pc[3]; if (h(x >> 1, y >> 1, 47) > 0.9) c = F[2]; return c; });
    R.disco(bx, by, g1 * 0.9, pc[2]); R.disco(bx, by, g1 * 0.55, F[0]);
    // el cascabel (el botón de atrás) y, sobre él, el delfín: cuerpo en arco, cabeza abajo, aleta y cola, con su ojo
    const cx = ax - ux * 3 * s, cy = ay - uy * 3 * s; R.disco(cx, cy, 4 * s, pc[1]); R.disco(cx - ux * 4 * s, cy - uy * 4 * s, 2.6 * s, pc[2]);
    // el delfín del cascabel, de perfil y arqueado (hocico, melón, aleta dorsal, la del costado y la cola en dos lóbulos),
    // con la cola unida al botón: más claro que el tubo, con su contorno oscuro, para que se lea
    const ds = 2.2 * s, ox = cx - 17 * ds, oy = cy - 2.4 * ds, Q = ([u, v]) => [ox + u * ds, oy + (v * 1.3 - Math.sin(u / 20 * Math.PI) * 5) * ds];
    const pts = g_DELFIN.map(Q), ys = pts.map((p) => p[1]), dx = ox + 10 * ds, dy = (Math.min(...ys) + Math.max(...ys)) / 2, A = 10 * ds;
    if (!oro) { R.poligono(pts.map(([px, py]) => [px + 2 * s, py + 2 * s]), F[1]);
      R.poligono(pts, (px, py) => { const u = (px - ox) / ds, mid = oy + (4.6 * 1.3 - Math.sin(u / 20 * Math.PI) * 5) * ds; return py < mid - 1.8 * ds ? F[8] : py < mid + 1 * ds ? F[7] : F[6]; });
      for (let i = 0; i < pts.length; i++) { const [a1, b1] = pts[i], [a2, b2] = pts[(i + 1) % pts.length]; R.linea(a1, b1, a2, b2, F[0]); }
      R.poligono([Q([6.5, 6.9]), Q([8.6, 9.6]), Q([9.4, 7.2])], F[5]); R.linea(...Q([6.5, 6.9]), ...Q([8.6, 9.6]), F[0]);
      R.linea(...Q([0.6, 6.2]), ...Q([3, 6.7]), F[1]); const [ex, ey] = Q([3.6, 4.9]); R.disco(ex, ey, Math.max(0.8, ds * 0.55), F[0]); if (ds > 1.6) R.pset(ex - 1, ey - 1, F[8]); }
    // el sedimento que lo cubre a medias por abajo
    for (let x = Math.round(ax - 6 * s); x <= bx + 4 * s; x++) { const yb = lerp(ay, by, (x - ax) / (bx - ax)) + g0 * 0.55 + Math.sin(x * 0.3) * 1.5 * s; for (let y = Math.round(yb); y < yb + 5 * s; y++) if (h(x, y, 49) > 0.25) R.pset(x, y, F[4 + (h(x, y, 50) > 0.6 ? 1 : 0)]); }
    if (oro) {
      // las monedas de oro que brillan bajo los focos, una taza china entera y plata negra en terrones
      for (let i = 0; i < 16; i++) { const px = X(0.08 + h(i, 1, 53) * 0.5), py = Y(0.55 + h(i, 2, 53) * 0.35), r = (1.6 + h(i, 3, 53) * 1.4) * s; R.disco(px, py, r + 0.6, hex('#6a4a10')); R.disco(px, py, r, hex('#e0b440')); R.pset(px - r * 0.4, py - r * 0.4, hex('#fff0a8')); if (Math.sin(t * 3 + i * 1.7) > 0.85) { for (const [i2, j2] of [[1, 0], [-1, 0], [0, 1], [0, -1], [2, 0], [-2, 0], [0, 2], [0, -2]]) R.pset(px + i2 * s, py - r + j2 * s, hex('#ffffff')); } }
      for (let i = 0; i < 6; i++) { const px = X(0.62 + h(i, 4, 53) * 0.3), py = Y(0.7 + h(i, 5, 53) * 0.2); R.disco(px, py, (2.5 + h(i, 6, 53) * 2) * s, hex('#24242a')); R.pset(px, py - 1, hex('#4a4a52')); }
      const qx = X(0.3), qy = Y(0.36), qr = 9 * s; R.poligono([[qx - qr, qy - qr * 0.4], [qx + qr, qy - qr * 0.4], [qx + qr * 0.7, qy + qr * 0.6], [qx - qr * 0.7, qy + qr * 0.6]], (x, y) => (x > qx + qr * 0.4 ? hex('#b8c4d4') : hex('#eef2f8')));
      g_elipse(R, qx, qy - qr * 0.4, qr, qr * 0.25, () => hex('#3a4a5a')); for (let a = 0; a < 6.3; a += 0.4) R.pset(qx + Math.cos(a) * qr * 0.6, qy + qr * 0.15 + Math.sin(a) * qr * 0.2, hex('#2a4aa8')); R.linea(qx - qr * 0.8, qy - qr * 0.05, qx + qr * 0.8, qy - qr * 0.05, hex('#2a4aa8'));
      // los haces del ROV que entran por arriba
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const u = (x - x0) / W, v = (y - y0) / H; for (const cu of [0.3, 0.7]) { const d = Math.abs(u - cu - (v - 0.0) * (cu - 0.5) * 0.6); if (d < 0.05 + v * 0.18 && (0.22 - v * 0.1) > g_bay(x, y) * 0.6) B[y * 320 + x] = g_mez(B[y * 320 + x], hex('#e8f4ff'), 0.12); } }
    } else {
      // el recuadro que parpadea alrededor del delfín (el hallazgo)
      if (Math.sin(t * 7) > -0.3) { const bx0 = ox - 4 * s, by0 = Math.min(...ys) - 4 * s, bx1 = ox + 21 * ds + 3 * s, by1 = Math.max(...ys) + 4 * s, c = hex('#ffd860'), l = 5 * s;
        for (const [px, py, sx, sy] of [[bx0, by0, 1, 1], [bx1, by0, -1, 1], [bx0, by1, 1, -1], [bx1, by1, -1, -1]]) { R.linea(px, py, px + sx * l, py, c); R.linea(px, py, px, py + sy * l, c); } }
    }
  }
  // un pececito que cruza en las fotos de rocas y de piedras
  if (k === 0 || k === 3) { const px = X(((t * 0.08) % 1.2) - 0.1), py = Y(0.25 + Math.sin(t) * 0.02); R.linea(px, py, px + 6 * s, py, F[7]); R.linea(px, py + 1, px + 5 * s, py + 1, F[6]); R.pset(px + 6 * s, py - 1, F[6]); R.pset(px + 6 * s, py + 2, F[6]); }
}

// la foto de la pantalla grande con su barrido (la nueva entra de arriba abajo sobre la anterior), las líneas de la
// pantalla, las esquinas de la mira y el contador
function g_foto(R, t, x0, y0, x1, y1, o) {
  let k, prev, rev;
  if (o.foto === 'oro') { k = 5; prev = 5; rev = 1; }
  else if (typeof o.foto === 'number') { const f = Math.max(0, Math.min(1, o.foto)) * 5, i = Math.min(4, Math.floor(f)); k = i; prev = Math.max(0, i - 1); rev = i === 0 ? 1 : Math.min(1, (f - i) / 0.3); if (o.foto >= 1) rev = 1; }
  else { const f = (t / 1.6) % 4, i = Math.floor(f); k = i; prev = (i + 3) % 4; rev = Math.min(1, (f - i) / 0.3); }
  R.recorte([x0, y0, x1, y1]);
  const yr = Math.round(y0 + (y1 - y0) * rev);
  if (rev < 1) { R.recorte([x0, yr, x1, y1]); g_fotoImagen(R, t, x0, y0, x1, y1, prev); R.recorte([x0, y0, x1, yr]); }
  g_fotoImagen(R, t, x0, y0, x1, y1, k);
  R.recorte(null);
  const B = R.buf;
  if (rev < 1) for (let x = x0; x <= x1; x++) { B[yr * 320 + x] = hex('#e8fff8'); if (yr + 1 <= y1) B[(yr + 1) * 320 + x] = g_mez(B[(yr + 1) * 320 + x], hex('#a8ffe0'), 0.5); }
  for (let y = y0; y <= y1; y += 3) for (let x = x0; x <= x1; x++) B[y * 320 + x] = g_mez(B[y * 320 + x], hex('#000000'), 0.18);
  const W = x1 - x0, l = Math.max(3, Math.round(W * 0.05)), c = hex('#e8f0f0');
  for (const [px, py, sx, sy] of [[x0 + 3, y0 + 3, 1, 1], [x1 - 3, y0 + 3, -1, 1], [x0 + 3, y1 - 3, 1, -1], [x1 - 3, y1 - 3, -1, -1]]) { R.linea(px, py, px + sx * l, py, c); R.linea(px, py, px, py + sy * l, c); }
  const n = String(1000 + (Math.floor(t * 8) % 9000)); g_cifras(R, n, x0 + 4, y1 - 9, hex('#f0f0d0'));
  if (k === 4 && rev >= 1) { g_cifras(R, '600', x1 - 15, y0 + 5, hex('#ffd860')); }
  return k;
}

// los monitores pequeños: el sonar en cascada, el mapa con las franjas, la gráfica de la profundidad y el radar
function g_monitor(R, t, tipo, x0, y0, x1, y1) {
  const B = R.buf, W = x1 - x0, H = y1 - y0;
  if (tipo === 'cascada') { const des = Math.floor(t * 8), xc = (x0 + x1) / 2;
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const f = y - des, d = Math.abs(x - xc), sombra = Math.abs(x - xc - 18) < 3 && ((f % 60) + 60) % 60 < 10; const v = d < 2 ? -1 : (h(x, f, 13) * 0.6 + 0.2 + d / W * 0.6 + Math.sin(f * 0.21 + x * 0.05) * 0.12) * (sombra ? 0.1 : 1);
      B[y * 320 + x] = v < 0 ? hex('#140a04') : v < 0.35 ? hex('#4a2a0e') : v < 0.6 ? hex('#8a5218') : v < 0.82 ? hex('#c8822a') : hex('#f0c060'); }
    R.rect(x0, y0, x1, y0 + 2, hex('#1a2a44')); R.pset(x0 + 2, y0 + 1, g_P.led); }
  else if (tipo === 'mapa') {
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const v = Math.sin((x - x0) * 0.12 + (y - y0) * 0.05) + Math.sin((y - y0) * 0.17 - (x - x0) * 0.03); B[y * 320 + x] = Math.abs(v % 0.7) < 0.08 ? hex('#2a5a8a') : (v > 0.6 ? hex('#0e2a4a') : hex('#0a1e38')); }
    const n = 7, w = W / n, avance = (t * 0.12) % 1, total = avance * n;
    for (let i = 0; i < n; i++) { const xs = x0 + 2 + i * w; if (i < Math.floor(total)) for (let y = y0 + 3; y <= y1 - 3; y++) for (let x = Math.round(xs); x < xs + w - 1; x++) if (h(x, y, 17) > 0.45) B[y * 320 + x] = h(x, y, 18) > 0.8 ? hex('#f0c060') : hex('#8a5218');
      R.linea(xs + w / 2, y0 + 3, xs + w / 2, y1 - 3, hex('#4ab8d8'), 2); }
    const i = Math.floor(total), u = total - i, rx = Math.round(x0 + 2 + i * w + w / 2), ry = Math.round(i % 2 ? y1 - 3 - u * (H - 6) : y0 + 3 + u * (H - 6));
    if (Math.sin(t * 8) > -0.2) { R.disco(rx, ry, 1.6, hex('#ffffff')); R.pset(rx, ry, g_P.ledR); }
    const ox = x1 - 9, oy = y0 + 8; R.linea(ox - 2, oy - 2, ox + 2, oy + 2, g_P.ledR); R.linea(ox - 2, oy + 2, ox + 2, oy - 2, g_P.ledR);
  }
  else if (tipo === 'grafica') { R.rect(x0, y0, x1, y1, hex('#06121a'));
    for (let x = x0; x <= x1; x += 6) for (let y = y0; y <= y1; y += 2) B[y * 320 + x] = hex('#123040'); for (let y = y0 + 4; y <= y1; y += 7) for (let x = x0; x <= x1; x += 2) B[y * 320 + x] = hex('#123040');
    let py = null; for (let x = x0; x <= x1; x++) { const u = (x - x0 + t * 10) * 0.08, v = Math.min(y1 - 2, Math.round(y0 + 14 + Math.sin(u) * 3 + Math.sin(u * 2.3) * 2 + ((x - x0) / W) * 6)); if (py != null) R.linea(x - 1, py, x, v, hex('#4af0a0')); py = v; }
    g_cifras(R, '600', x0 + 3, y0 + 3, hex('#e8f8ff')); R.rect(x1 - 10, y0 + 3, x1 - 3, y0 + 4, g_P.ambar); }
  else if (tipo === 'radar') { R.rect(x0, y0, x1, y1, hex('#04120a')); const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, r = Math.min(W, H) / 2 - 2, a = t * 2;
    for (const rr of [r, r * 0.66, r * 0.33]) R.anillo(cx, cy, rr, hex('#0e4a24'));
    for (let k = 0; k < 18; k++) { const an = a - k * 0.06, c = g_mez(hex('#38f088'), hex('#04120a'), k / 18); R.linea(cx, cy, cx + Math.cos(an) * r, cy + Math.sin(an) * r, c); }
    for (const [bu, bv, sem] of [[0.6, -0.3, 1], [-0.4, 0.5, 2], [0.2, 0.7, 3]]) { const bx = cx + bu * r, by = cy + bv * r, ang = Math.atan2(by - cy, bx - cx), dif = ((a - ang) % 6.283 + 6.283) % 6.283; if (dif < 2.5) R.pset(bx, by, g_mez(hex('#c8ffd8'), hex('#04120a'), dif / 2.5)); } }
}

function g_salaFija(R) {
  const { rect, pset, linea, disco } = R, P = g_P, B = R.buf;
  // el mamparo: chapas azul oscuro con juntas y remaches, más claro abajo; el techo con la bandeja de cables
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const v = y < 14 ? 0 : (y - 14) / 126; let c = y < 14 ? (g_bay(x, y) < 0.5 ? P.salaD : hex('#0a1018')) : v * 1.4 > g_bay(x, y) + 0.4 ? P.salaM : P.sala;
    if (y >= 14 && y < 140 && (x % 40 === 0 || y === 22 || y === 112)) c = P.salaD; else if (y >= 14 && y < 140 && (x % 40 === 1 || y === 23 || y === 113)) c = P.salaL;
    if (y >= 14 && y < 140 && (x % 40 === 4 || x % 40 === 36) && y % 6 === 3) c = P.salaL;
    B[y * 320 + x] = c; }
  rect(0, 4, 319, 8, hex('#0c1218')); for (let x = 2; x < 320; x += 8) rect(x, 4, x + 1, 8, hex('#1a2430')); rect(0, 5, 319, 5, hex('#2a2a30')); rect(0, 7, 319, 7, hex('#3a2418'));
  rect(0, 11, 319, 12, hex('#141c26')); rect(0, 11, 319, 11, hex('#24303e'));
  for (const lx of [206, 252]) { rect(lx - 5, 0, lx + 5, 2, hex('#2a1010')); rect(lx - 4, 1, lx + 4, 2, hex('#a02a20')); for (let y = 3; y < 20; y++) for (let x = lx - y; x <= lx + y; x++) if (((x + y) & 1) && (1 - y / 20) * 0.5 > g_bay(x, y)) B[y * 320 + x] = g_mez(B[y * 320 + x], hex('#6a1a18'), 0.4); }
  // el resplandor azul de las pantallas en la pared
  for (let y = 16; y < 140; y++) for (let x = 0; x < 320; x++) { let g = 0; for (const [a, b, c, d, f] of [[110, 34, 210, 96, 1], [30, 28, 96, 98, 0.6], [224, 28, 272, 98, 0.6]]) { const dx = Math.max(a - x, 0, x - c), dy = Math.max(b - y, 0, y - d), dd = Math.hypot(dx, dy); if (dd > 0) g = Math.max(g, f * (1 - dd / 34)); } if (g > 0 && g * 0.8 > g_bay(x, y) + 0.1) B[y * 320 + x] = g_mez(B[y * 320 + x], P.azulPS, 0.35 * g); }
  // los marcos de los monitores con su soporte (el de la pantalla grande, más grueso)
  for (const [a, b, c, d] of [[106, 30, 214, 100], [26, 24, 100, 62], [26, 62, 100, 102], [220, 24, 276, 62], [220, 62, 276, 102]]) { rect(a, b, c, d, P.marco); rect(a + 1, b + 1, c - 1, b + 1, hex('#2a3442')); rect(c - 1, b + 1, c - 1, d - 1, hex('#14181e')); }
  rect(155, 100, 165, 110, hex('#0e1218')); rect(150, 108, 170, 110, hex('#1a2230')); pset(212, 98, P.led);
  // el reloj digital (sus cifras rojas las pinta cada fotograma) y la placa con el ancla sobre la pantalla grande
  rect(226, 13, 256, 22, P.marco); rect(227, 14, 255, 21, hex('#1a0606'));
  // a la izquierda, dos chalecos salvavidas colgados y el extintor; a la derecha, el ojo de buey y el armario de equipos
  for (const [vx, vy] of [[4, 34], [12, 40]]) { pset(vx + 4, vy - 3, hex('#8a8a90')); rect(vx, vy, vx + 8, vy + 20, hex('#2a1408')); rect(vx + 1, vy + 1, vx + 7, vy + 19, hex('#d86a1e')); rect(vx + 1, vy + 1, vx + 2, vy + 19, hex('#f09a4a')); rect(vx + 1, vy + 8, vx + 7, vy + 9, hex('#d8dce0')); rect(vx + 1, vy + 14, vx + 7, vy + 14, hex('#3a3a40')); rect(vx + 4, vy + 2, vx + 4, vy + 18, hex('#8a3a0a')); }
  rect(5, 100, 13, 126, hex('#1a0808')); rect(6, 101, 12, 125, hex('#c0281e')); rect(6, 101, 7, 125, hex('#e85a4a')); rect(7, 96, 11, 100, hex('#2a2a2e')); disco(9, 105, 2, hex('#e8e8e0')); pset(9, 105, hex('#2a2a2e')); rect(4, 126, 14, 127, hex('#0a0a0e'));
  disco(298, 70, 14.5, hex('#06080c')); disco(298, 70, 13.5, (x, y) => (x + y < 368 - 4 ? hex('#8a94a4') : x + y > 368 + 6 ? hex('#3a4250') : hex('#5e6878'))); for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283 + 0.4; pset(Math.round(298 + Math.cos(a) * 12), Math.round(70 + Math.sin(a) * 12), hex('#22262e')); } disco(298, 70, 10.5, hex('#06080c'));
  rect(280, 88, 318, 140, hex('#06080c')); rect(281, 89, 317, 139, hex('#121820'));
  for (let y = 92; y < 138; y += 8) { rect(283, y, 315, y + 6, hex('#1c2430')); rect(283, y, 315, y, hex('#2e3a4a')); for (let x = 286; x < 300; x += 2) pset(x, y + 3, hex('#0a0e14')); }
  // las sillas vacías de las puntas, detrás de la consola (sus respaldos de malla negra)
  for (const sx of [24, 286]) { rect(sx, 118, sx + 14, 140, hex('#06080a')); for (let y = 119; y < 140; y++) for (let x = sx + 1; x < sx + 14; x++) if ((x + y) & 1) pset(x, y, hex('#1a2028')); rect(sx + 1, 119, sx + 13, 119, hex('#2e3640')); }
  // el suelo por debajo de la consola: chapa oscura con un cable
  for (let y = 166; y < 180; y++) for (let x = 0; x < 320; x++) B[y * 320 + x] = h(x, y, 71) > 0.85 ? hex('#1a2230') : ((x >> 3) + (y >> 2)) & 1 ? hex('#0c1118') : hex('#0e141c');
  for (let x = 0; x < 320; x++) pset(x, 176 + Math.round(Math.sin(x * 0.05) * 2), hex('#22262c'));
}

function g_sala(R, t, o) {
  g_fijo(R, 'sj-buque-sala', () => g_salaFija(R));
  const P = g_P;
  g_foto(R, t, 110, 34, 210, 96, o);
  g_monitor(R, t, 'cascada', 30, 28, 96, 58); g_monitor(R, t, 'mapa', 30, 66, 96, 98); g_monitor(R, t, 'grafica', 224, 28, 272, 58); g_monitor(R, t, 'radar', 224, 66, 272, 98);
  // la hora en el reloj de pared (los dos puntos parpadean)
  const min = (41 + Math.floor(t / 60)) % 60; g_cifras(R, '23', 228, 15, P.ledR); if ((t % 1) < 0.5) { R.pset(237, 16, P.ledR); R.pset(237, 18, P.ledR); } g_cifras(R, String(min).padStart(2, '0'), 240, 15, P.ledR);
  // el mar de noche por el ojo de buey: la luna, su reguero y las olas
  R.recorte([288, 60, 308, 80]);
  for (let y = 59; y <= 81; y++) for (let x = 287; x <= 309; x++) { if (Math.hypot(x + 0.5 - 298, y + 0.5 - 70) > 10.4) continue; let c = y < 70 ? (y < 64 ? hex('#0a1028') : hex('#141c3a')) : hex('#0e1a30'); if (y >= 70) { const w = Math.sin(x * 0.8 + t * 2 + y) + Math.sin(x * 0.3 - t * 1.3); if (w > 1.2) c = hex('#3a4a7a'); if (Math.abs(x - 302) < 2 + (y - 70) * 0.3 && h(x, y, Math.floor(t * 4)) > 0.55) c = hex('#e8ecf8'); } R.pset(x, y, c); }
  R.disco(302, 64, 2.2, hex('#f4f2e0')); R.pset(301, 63, hex('#ffffff')); if (Math.sin(t * 2) > 0.5) R.pset(292, 63, hex('#c8ccff'));
  R.recorte(null);
  R.pset(294, 64, hex('#c8d4f0')); R.pset(295, 65, hex('#ffffff'));
  // las luces del armario de equipos que parpadean
  for (let k = 0; k < 18; k++) { const x = 302 + (k % 6) * 2, y = 95 + Math.floor(k / 6) * 8 + (k % 2) * 0, on = Math.sin(t * (2 + (k % 5)) + k * 1.3) > 0.1; R.pset(x, y, on ? [P.led, P.ledA, P.azulP, P.led][k % 4] : hex('#0a0e14')); }
  return {};
}

// la consola de la sala, por delante de los técnicos sentados: el tablero con teclados, la bola, papeles, la radio, dos
// tazas que humean y un monitorcito en cada punta; el frente con botones y luces; y la luz azul en las caras
function g_consola(R, t) {
  const { rect, pset, linea, poligono } = R, P = g_P, B = R.buf;
  for (let y = 116; y < 140; y++) for (let x = 40; x < 272; x++) if (((x + y) & 1) === 0) B[y * 320 + x] = g_mez(B[y * 320 + x], P.azulPL, 0.07 + 0.02 * Math.sin(t * 3));
  poligono([[16, 140], [304, 140], [308, 148], [12, 148]], (x, y) => (y === 140 ? hex('#4a6a8a') : (y - 140) / 8 > g_bay(x, y) ? P.salaL : hex('#2e4660')));
  rect(12, 148, 308, 149, hex('#5a7894')); rect(12, 150, 308, 165, P.salaM); rect(12, 166, 308, 169, P.salaD); rect(12, 150, 308, 150, hex('#0a0e14'));
  for (let x = 20; x < 304; x += 48) rect(x, 151, x, 165, P.sala);
  for (let i = 0; i < 22; i++) { const x = 24 + i * 12 + (i % 3), y = 154 + (i % 2) * 4, on = Math.sin(t * (1.1 + (i % 4) * 0.5) + i * 2.3) > 0.2; rect(x, y, x + 3, y + 2, P.salaD); pset(x + 1, y + 1, on ? [P.led, P.ledA, P.azulP, P.ledR][i % 4] : hex('#1a222c')); }
  for (let x = 160; x < 200; x += 3) rect(x, 160, x + 1, 163, P.salaD);
  // sobre el tablero: teclados, la bola del ratón, los papeles, la radio y los monitorcitos de las puntas
  for (const kx of [66, 146, 222]) { rect(kx, 142, kx + 30, 146, hex('#0a0e14')); for (let x = kx + 2; x < kx + 29; x += 2) { pset(x, 143, hex('#3a4a5a')); pset(x + 1, 145, hex('#3a4a5a')); } }
  R.disco(108, 144, 2.4, hex('#0a0e14')); R.disco(108, 144, 1.5, hex('#6a2a8a')); pset(107, 143, hex('#c8a8e0'));
  poligono([[186, 142], [204, 141], [206, 147], [188, 147]], hex('#d8dce0')); for (let k = 0; k < 3; k++) linea(189, 143 + k * 1.5, 202, 142.5 + k * 1.5, hex('#8a9098'));
  rect(262, 136, 266, 146, hex('#0a0c10')); rect(263, 137, 265, 145, hex('#22262c')); rect(264, 131, 264, 136, hex('#0a0c10')); pset(264, 138, Math.sin(t * 4) > 0 ? P.ledR : hex('#3a1010'));
  for (const mx of [16, 284]) { rect(mx, 124, mx + 20, 140, hex('#06080a')); rect(mx + 1, 125, mx + 19, 139, hex('#141a22')); rect(mx + 8, 140, mx + 12, 142, hex('#06080a')); rect(mx + 1, 125, mx + 19, 125, hex('#2a3644')); }
  g_taza(R, t, 52, 147, hex('#e8e4dc'), hex('#a8a49c')); g_taza(R, t + 1.3, 246, 147, hex('#c83a2a'), hex('#8a2418'));
}

function g_pantallaCercaFija(R) {
  const { rect, pset, linea, disco } = R, P = g_P, B = R.buf;
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const dx = Math.max(46 - x, 0, x - 274), dy = Math.max(22 - y, 0, y - 152), d = Math.hypot(dx, dy), g = Math.max(0, 1 - d / 46);
    let c = (x % 46 === 0 || y === 12) ? P.salaD : (x % 46 === 1 || y === 13) ? P.salaL : P.sala; if ((x % 46 === 4 || x % 46 === 42) && y % 6 === 3) c = P.salaL; if (g * 0.9 > g_bay(x, y) + 0.05) c = g_mez(c, P.azulPS, 0.5 * g); B[y * 320 + x] = c; }
  rect(44, 20, 276, 154, P.marco); rect(45, 21, 275, 21, hex('#2a3442')); rect(275, 21, 275, 153, hex('#14181e')); rect(232, 28, 232, 146, hex('#2a3442')); pset(270, 151, P.led);
  rect(233, 28, 268, 146, hex('#060e16'));
  // en la pared de los lados: la tablilla con la hoja de las inmersiones (renglones y una gráfica) y el telefonillo
  rect(10, 40, 34, 76, hex('#3a2a1a')); rect(11, 41, 33, 75, hex('#8a6a42')); rect(13, 45, 31, 74, hex('#e4e6e0')); rect(18, 39, 26, 43, hex('#9aa0a8')); rect(19, 40, 25, 41, hex('#c8ccd0'));
  for (let y = 48; y < 62; y += 3) rect(15, y, 29, y, hex('#8a9098')); for (let x = 15; x < 30; x++) pset(x, 70 - Math.round(Math.abs(Math.sin(x * 0.5)) * 4 + (x - 15) * 0.2), hex('#2a5aa8')); rect(15, 71, 29, 71, hex('#5a6068'));
  rect(286, 60, 300, 84, hex('#06080c')); rect(287, 61, 299, 83, hex('#2a3038')); rect(288, 62, 298, 66, hex('#3a424c')); for (let k = 0; k < 6; k++) rect(289 + (k % 3) * 3, 70 + Math.floor(k / 3) * 3, 290 + (k % 3) * 3, 71 + Math.floor(k / 3) * 3, hex('#8a949e'));
  rect(301, 62, 304, 80, hex('#14181e')); rect(302, 63, 303, 79, hex('#3a424c')); for (let y = 80; y < 98; y++) pset(302 + Math.round(Math.sin(y * 0.6) * 1.5), y, hex('#14181e'));
  // el canto de la consola: tablero con botones, ruedas y deslizadores; el frente con rejillas
  rect(36, 156, 284, 159, hex('#4a6a8a')); rect(36, 160, 284, 167, P.salaL); rect(36, 168, 284, 179, P.salaM); rect(36, 168, 284, 168, hex('#0a0e14'));
  for (let x = 44; x < 280; x += 14) { rect(x, 161, x + 6, 164, P.salaD); pset(x + 1, 162, hex('#5a7a9a')); }
  for (const rx of [60, 120, 230]) { disco(rx, 163, 3, P.salaD); disco(rx, 163, 2, hex('#5a6a7a')); pset(rx, 161, hex('#c8d4e0')); }
  for (let x = 140; x < 210; x += 3) rect(x, 172, x + 1, 178, P.salaD);
  for (let y = 172; y < 180; y++) for (let x = 0; x < 36; x++) B[y * 320 + x] = ((x >> 3) + (y >> 2)) & 1 ? hex('#0c1118') : hex('#0e141c');
  for (let y = 172; y < 180; y++) for (let x = 285; x < 320; x++) B[y * 320 + x] = ((x >> 3) + (y >> 2)) & 1 ? hex('#0c1118') : hex('#0e141c');
}

function g_pantallaCerca(R, t, o) {
  g_fijo(R, 'sj-buque-pantcerca', () => g_pantallaCercaFija(R));
  const P = g_P, k = g_foto(R, t, 52, 28, 230, 146, o);
  // la franja de datos: la profundidad (600), una flecha que baja, la barra de la profundidad, el rumbo y el reloj
  g_cifras(R, '600', 238, 34, hex('#e8f8ff'), 2); R.rect(238, 46, 264, 46, hex('#2a4a6a'));
  for (let j = 0; j < 5; j++) R.linea(250 - j, 52 + j, 250 + j, 52 + j, hex('#4ab8d8')); R.rect(249, 49, 251, 52, hex('#4ab8d8'));
  R.rect(241, 62, 245, 120, hex('#0e2030')); R.rect(241, 62, 245, 62, hex('#4a6a8a')); const pf = 62 + Math.round(52 + Math.sin(t * 0.7) * 2); R.rect(240, pf, 246, pf + 1, P.ambar);
  for (let y = 66; y < 120; y += 9) R.rect(247, y, 249, y, hex('#2a4a6a'));
  { const cx = 258, cy = 90, a = -1.2 + Math.sin(t * 0.4) * 0.15; R.anillo(cx, cy, 7, hex('#2a5a7a')); R.linea(cx, cy, cx + Math.cos(a) * 6, cy + Math.sin(a) * 6, P.ledR); R.linea(cx, cy, cx - Math.cos(a) * 4, cy - Math.sin(a) * 4, hex('#c8d4e0')); }
  g_cifras(R, String(10 + (Math.floor(t) % 50)).padStart(2, '0'), 238, 128, hex('#a8e0ff')); g_cifras(R, String(Math.floor(t * 10) % 100).padStart(2, '0'), 254, 128, hex('#a8e0ff'));
  R.rect(238, 138, 264, 140, hex('#0e2030')); R.rect(238, 138, 238 + Math.round(18 + Math.sin(t * 0.2) * 2), 140, P.led);
  if (k === 4 && Math.sin(t * 6) > 0) R.rect(238, 108 - 4, 264, 108 - 2, hex('#ffd860'));
  // las luces de la consola
  for (let i = 0; i < 16; i++) { const x = 48 + i * 15, on = Math.sin(t * (1.2 + (i % 5) * 0.4) + i * 1.9) > 0.1; R.pset(x + 3, 158, on ? [P.led, P.ledA, P.azulP, P.ledR][i % 4] : hex('#1a222c')); }
  return { foto: k };
}

// lo de delante en la pantalla de cerca: la taza que humea sobre el tablero y el borde del teclado abajo
function g_consolaCerca(R, t) {
  const P = g_P;
  R.rect(70, 168, 206, 179, hex('#06080c')); R.rect(71, 169, 205, 179, hex('#141a22')); for (let y = 171; y < 180; y += 3) for (let x = 73; x < 204; x += 4) { R.rect(x, y, x + 2, y + 1, hex('#242e3a')); R.pset(x, y, hex('#3a4a5a')); }
  R.rect(71, 169, 205, 169, hex('#2e3c4c'));
  g_taza(R, t, 258, 160, hex('#2a5a9a'), hex('#1a3a6a'));
}

// el tono de los robots según la luz (el lomo cálido al atardecer; azulado bajo el agua; casi negro en el fondo)
function g_tnRobot(luz) {
  if (luz === 'agua') { const m = new Map(); return (c) => { let r = m.get(c); if (r === undefined) { r = g_mez(c, hex('#1a4a7a'), 0.28); m.set(c, r); } return r; }; }
  if (luz === 'fondo') { const m = new Map(); return (c) => { let r = m.get(c); if (r === undefined) { r = g_osc(g_mez(c, hex('#0a1a30'), 0.45), 0.62); m.set(c, r); } return r; }; }
  return g_tn(luz === 'atardecer' || luz === 'noche' ? luz : 'dia');
}

// un haz de luz (cono tramado que aclara lo que hay detrás) desde (x, y) en la dirección (dx, dy), largo l, abertura a
function g_haz(R, x, y, dx, dy, l, a, c = hex('#f4fcff'), fuerza = 0.3) {
  const n = Math.hypot(dx, dy); dx /= n; dy /= n; const r = l * Math.tan(a) + 2;
  const x0 = Math.floor(Math.min(x, x + dx * l) - r), x1 = Math.ceil(Math.max(x, x + dx * l) + r), y0 = Math.floor(Math.min(y, y + dy * l) - r), y1 = Math.ceil(Math.max(y, y + dy * l) + r);
  for (let Y = Math.max(0, y0); Y <= Math.min(179, y1); Y++) for (let X = Math.max(0, x0); X <= Math.min(319, x1); X++) {
    const px = X + 0.5 - x, py = Y + 0.5 - y, along = px * dx + py * dy; if (along < 1 || along > l) continue;
    const perp = Math.abs(-px * dy + py * dx), w = along * Math.tan(a) + 1.5; if (perp > w) continue;
    const f = (1 - along / l) * (1 - (perp / w) ** 2); if (f * fuerza * 3 > g_bay(X, Y) * 0.9 + 0.04) R.pset(X, Y, g_mez(R.pget(X, Y), c, fuerza * (0.4 + f * 0.6)));
  }
}

function g_torpedo(R, x, y, t, o) {
  const P = g_P, tn = g_tnRobot(o.luz), s = o.escala ?? 1, d = (o.dir ?? 1) < 0 ? -1 : 1, ang = o.ang ?? 0, ca = Math.cos(ang), sa = Math.sin(ang), arriba = o.vista === 'arriba';
  const L = 90 * s, L2 = L / 2, Rr = 7 * s, Ln = Rr * 1.5, Lt = 22 * s, eu = [d * ca, d * sa], ev = [-sa, ca];
  const S = (u, v) => [x + u * eu[0] + v * ev[0], y + u * eu[1] + v * ev[1]];
  const rad = (u) => (u > L2 - Ln ? Rr * Math.sqrt(Math.max(0, 1 - ((u - (L2 - Ln)) / Ln) ** 2)) : u < -L2 + Lt ? Rr * (0.42 + 0.58 * Math.pow(Math.max(0, (u + L2) / Lt), 0.8)) : Rr);
  const calido = o.luz === 'atardecer';
  const cL = calido ? hex('#ffe4a0') : tn(P.amarilloL), cM = tn(P.amarillo), cS = calido ? hex('#b06a3a') : tn(P.amarilloS), cD = calido ? hex('#5a3040') : tn(P.amarilloD), cK = tn(P.k), brillo = calido ? hex('#fff4d8') : tn(hex('#fffbe8'));
  const gL = tn(P.grisL), gM = tn(P.gris), gS = tn(P.grisS), gD = tn(P.grisD), pan = tn(hex('#2e343c')), panL = tn(hex('#5a646e'));
  const ps = (u, v, c) => { const [X, Y] = S(u, v); R.pset(Math.round(X), Math.round(Y), c); };
  const lin = (u0, v0, u1, v1, c) => { const [a, b] = S(u0, v0), [e, f] = S(u1, v1); R.linea(Math.round(a), Math.round(b), Math.round(e), Math.round(f), c); };
  const pol = (pts, c) => R.poligono(pts.map(([u, v]) => S(u, v)), c);
  const base = Math.round(y + Rr + 12 * s);
  // el soporte de cubierta (detrás de la panza) y su sombra
  if (o.soporte) { for (let Y = base - 1; Y <= base + 3; Y++) for (let X = Math.round(x - L2 * 0.95); X <= Math.round(x + L2 * 0.95); X++) { const e = ((X - x) / (L2 * 0.95)) ** 2 + ((Y - base - 1) / 2.5) ** 2; if (e < 1 && (1 - e) * 1.5 > g_bay(X, Y)) g_tine(R, X, Y, tn(P.cubD), 0.6); }
    const yb = Math.round(y + Rr + 5 * s); R.poligono([[x - L2 * 0.62, yb], [x + L2 * 0.62, yb], [x + L2 * 0.62, yb + 3 * s], [x - L2 * 0.62, yb + 3 * s]], (X, Y) => (Y < yb + 1 ? tn(P.amarilloL) : tn(P.amarillo)));
    for (const k of [-0.58, 0, 0.58]) { R.poligono([[x + k * L2 - 1.5 * s, yb + 3 * s], [x + k * L2 + 1.5 * s, yb + 3 * s], [x + k * L2 + 1.5 * s, base], [x + k * L2 - 1.5 * s, base]], tn(P.amarilloS)); R.poligono([[x + k * L2 - 4 * s, base - 1], [x + k * L2 + 4 * s, base - 1], [x + k * L2 + 4 * s, base + 1], [x + k * L2 - 4 * s, base + 1]], gD); }
    for (const k of [-0.42, 0.42]) R.poligono([[x + k * L2 - 7 * s, y + Rr * 0.4], [x + k * L2 + 7 * s, y + Rr * 0.4], [x + k * L2 + 7 * s, yb + 1], [x + k * L2 - 7 * s, yb + 1]], (X, Y) => (Y < y + Rr * 0.4 + 2 ? tn(P.gomaL) : tn(P.goma))); }
  // los haces de los focos (debajo del cuerpo, que los tapa donde nacen)
  const focos = [S(0.3 * L, rad(0.3 * L)), S(0.36 * L, rad(0.36 * L))];
  if (o.focos && !arriba) for (const [fx, fy] of focos) { const dv = [eu[0] * 0.55 + ev[0] * 0.84, eu[1] * 0.55 + ev[1] * 0.84]; g_haz(R, fx, fy, dv[0], dv[1], 50 * s, 0.3, hex('#f4fcff'), 0.28); }
  // las aletas de la cola (de lado: arriba, abajo y la de este costado de canto; desde arriba: las dos de los lados)
  const ut = -L2 + 1 * s, rt = rad(-L2 + 10 * s);
  const aleta = (sg) => { pol([[-L2 + 13 * s, sg * rad(-L2 + 13 * s) * 0.9], [-L2 + 3 * s, sg * (rt + 7 * s)], [-L2, sg * (rt + 7 * s)], [ut, sg * rad(ut) * 0.9]], cK); pol([[-L2 + 12 * s, sg * rad(-L2 + 12 * s) * 0.9], [-L2 + 3.5 * s, sg * (rt + 6 * s)], [-L2 + 1 * s, sg * (rt + 6 * s)], [ut + 0.5, sg * rad(ut) * 0.9]], sg < 0 ? cM : cS); };
  aleta(-1); aleta(1);
  // el cuerpo, píxel a píxel (sirve para cualquier giro): luz arriba, el barniz, juntas, la faja, el morro y el sonar
  const cs = [[-L2 - 4 * s, -Rr - 10 * s], [L2 + 1, -Rr - 10 * s], [L2 + 1, Rr + 9 * s], [-L2 - 4 * s, Rr + 9 * s]].map(([u, v]) => S(u, v));
  const bx0 = Math.max(0, Math.floor(Math.min(...cs.map((p) => p[0])))), bx1 = Math.min(319, Math.ceil(Math.max(...cs.map((p) => p[0])))), by0 = Math.max(0, Math.floor(Math.min(...cs.map((p) => p[1])))), by1 = Math.min(179, Math.ceil(Math.max(...cs.map((p) => p[1]))));
  const seams = [-L2 + Lt, -0.12 * L, 0.2 * L, L2 - Ln];
  for (let Y = by0; Y <= by1; Y++) for (let X = bx0; X <= bx1; X++) {
    const px = X + 0.5 - x, py = Y + 0.5 - y, u = px * eu[0] + py * eu[1], v = px * ev[0] + py * ev[1];
    if (u < -L2 || u > L2) continue; const r = rad(u); if (Math.abs(v) > r) continue;
    const nv = v / r, borde = r - Math.abs(v) < 0.95; let c;
    if (arriba) { const a = Math.abs(nv); c = a < 0.22 ? cL : a < 0.55 ? cM : a < 0.85 ? cS : cD; }
    else { c = nv < -0.62 ? cL : nv < 0.05 ? cM : nv < 0.6 ? cS : cD; if (Math.abs(nv + 0.42) < 0.09 && u > -0.32 * L && u < 0.3 * L && (Math.floor(u / s) % 4)) c = brillo; }
    if (u > L2 - 4.5 * s) c = nv < -0.4 ? gL : nv < 0.3 ? gM : gS; else if (u > L2 - Ln - 3 * s && u < L2 - Ln - 0.5 * s) c = nv < -0.5 ? gD : cK;
    for (const sm of seams) if (Math.abs(u - sm) < 0.5) c = nv < -0.3 ? cS : cD;
    const enPanel = u > -0.2 * L && u < 0.16 * L && (arriba ? Math.abs(nv) > 0.52 && Math.abs(nv) < 0.9 : nv > -0.12 && nv < 0.42);
    if (enPanel) c = (arriba ? Math.abs(nv) < 0.58 : nv < -0.06) ? panL : (Math.floor((u + L) / (5 * s)) % 2 && Math.abs(nv - 0.15) < 0.06) ? panL : pan;
    if (borde) c = u > L2 - 4.5 * s ? gD : cD;
    if (u < -L2 + 0.6) c = cD;
    R.pset(X, Y, c);
  }
  // la aleta de este costado, de canto, y (desde arriba) la de arriba como una raya
  if (!arriba) { lin(-L2 + 1 * s, 0, -L2 + 11 * s, 0, cK); lin(-L2 + 1 * s, -1, -L2 + 10 * s, -1, cM); } else lin(-L2 + 1 * s, 0, -L2 + 12 * s, 0, cD);
  // la hélice: el cubo y tres palas que giran (o un disco emborronado si va deprisa)
  const hel = o.helice ?? 1, fase = t * (2 + hel * 22), [hx, hy] = S(-L2 - 2 * s, 0);
  if (hel > 0.6) { for (let k = -6; k <= 6; k++) for (let j = -1; j <= 1; j++) { const [X, Y] = S(-L2 - 2 * s + j * 0.8, k * s); if (Math.abs(k) / 6 * 0.6 + 0.2 < g_bay(Math.round(X), Math.round(Y)) + 0.3) g_tine(R, X, Y, gL, 0.45); } }
  for (let k = 0; k < 3; k++) { const an = fase + k * 2.094, l = Math.cos(an) * 6.5 * s; if (Math.abs(l) > 0.6 && hel <= 0.6) lin(-L2 - 2 * s, 0, -L2 - 2 * s - Math.sin(an) * 0.8 * s, l, gS); }
  R.disco(hx, hy, 1.7 * s, gD); R.pset(Math.round(hx), Math.round(hy - 1), gL);
  // la antena con su luz, la argolla de izar
  if (!arriba) { lin(-0.3 * L, -Rr + 0.5, -0.3 * L, -Rr - 7 * s, gD); lin(-0.3 * L + 1, -Rr + 0.5, -0.3 * L + 1, -Rr - 6 * s, gS); const on = (t % 1.4) < 0.18; ps(-0.3 * L, -Rr - 8 * s, on ? hex('#ffffff') : tn(hex('#a83a2a'))); if (on) { ps(-0.3 * L + 1, -Rr - 8 * s, hex('#ffd0c0')); ps(-0.3 * L - 1, -Rr - 8 * s, hex('#ffd0c0')); }
    for (let k = -2; k <= 2; k++) ps(0.04 * L + k * s * 0.8, -Rr - (Math.abs(k) < 2 ? 2.2 * s : 1 * s), gS); }
  // los dos focos en la panza (carcasa y la cara que brilla)
  if (!arriba) for (const [fx, fy] of focos) { R.disco(fx, fy, 1.6 * s, gD); R.pset(Math.round(fx), Math.round(fy), o.focos ? hex('#ffffff') : gL); }
  // los pulsos del sonar: arcos cian que salen y ecos ámbar que vuelven
  const son = o.sonar ?? 0;
  if (son > 0) { const [cx, cy] = S(-0.02 * L, arriba ? 0 : Rr * 0.6), A = 78 * s, abanicos = arriba ? [[Math.PI / 2, 0.6], [-Math.PI / 2, 0.6]] : [[Math.PI / 2 - 0.62, 0.32], [Math.PI / 2 + 0.62, 0.32]];
    for (const [a0, ab] of abanicos) for (let q = 0; q < 2; q++) {
      const p = ((t * 0.9 + q * 0.5) % 1), ida = q === 0, rr = ida ? 10 * s + p * A : 10 * s + (1 - p) * A, fade = (1 - p) * son, col = ida ? hex('#8af0ff') : hex('#ffd070');
      for (const dr of ida ? [0, -3 * s, -6 * s] : [0]) { const rrr = rr + dr; if (rrr < 6) continue; const n = Math.max(8, Math.round(rrr * ab * 2 / 1.6));
        for (let i = 0; i <= n; i++) { const a = a0 - ab + 2 * ab * i / n, ua = Math.cos(a), va = Math.sin(a), X = cx + (ua * eu[0] + va * ev[0]) * rrr, Y = cy + (ua * eu[1] + va * ev[1]) * rrr; if ((i % (ida ? 1 : 2)) === 0 && fade * (dr === 0 ? 1 : 0.5) > g_bay(Math.round(X), Math.round(Y)) * 0.8) R.pset(Math.round(X), Math.round(Y), col); } }
    } }
  // recién sacado del agua: gotas que caen de la panza y el brillo mojado del lomo
  if (o.gotea) { const caida = o.caida ?? 14, gota = tn(hex('#bfe8ff')), gB = hex('#ffffff');
    for (let k = 0; k < 11; k++) { const u = (-0.42 + 0.84 * h(k, 1, 97)) * L, [gx, gy] = S(u, rad(u)), p = (t * (1.1 + h(k, 2, 97)) + h(k, 3, 97)) % 1;
      if (p < 0.25) R.pset(Math.round(gx), Math.round(gy + 1), gota); else { const yy = gy + 1 + (p - 0.25) / 0.75 * caida; R.pset(Math.round(gx), Math.round(yy), gota); R.pset(Math.round(gx), Math.round(yy) - 1, gB); } }
    for (let k = 0; k < 9; k++) { const u = (-0.4 + 0.8 * h(k, 4, 97)) * L; if (Math.sin(t * 2.6 + k * 1.9) > 0.55) ps(u, -rad(u) * 0.7, gB); } }
  // los labios de goma de las cunas, por delante de la panza
  if (o.soporte) for (const k of [-0.42, 0.42]) R.poligono([[x + k * L2 - 7 * s, y + Rr * 0.55], [x + k * L2 + 7 * s, y + Rr * 0.55], [x + k * L2 + 7 * s, y + Rr * 0.55 + 2], [x + k * L2 - 7 * s, y + Rr * 0.55 + 2]], tn(P.gomaL));
  const r2 = (p) => [Math.round(p[0]), Math.round(p[1])];
  return { focos: focos.map(r2), morro: r2(S(L2, 0)), cola: r2(S(-L2, 0)), tope: r2(S(0.04 * L, -Rr - 2 * s)), panel: r2(S(-0.02 * L, Rr * 0.15)), base };
}

function g_rov(R, x, y, t, o) {
  const P = g_P, tn = g_tnRobot(o.luz), s = o.escala ?? 1, d = (o.dir ?? 1) < 0 ? -1 : 1, K = tn(P.k);
  const X = (u) => x + u * s * d, Y = (v) => y + v * s;
  const caja = (u0, v0, u1, v1, c) => R.poligono([[X(u0), Y(v0)], [X(u1), Y(v0)], [X(u1), Y(v1)], [X(u0), Y(v1)]], c);
  // el cable umbilical que sube hasta arriba y se mece
  if (o.cable !== false) for (let yy = Math.round(Y(-18)); yy >= 0; yy--) { const u = (Y(-18) - yy) / Math.max(1, Y(-18)), xx = Math.round(x + Math.sin(t * 0.6 + yy * 0.03) * 3 * u + u * u * 4); R.pset(xx, yy, tn(hex('#1a1a1e'))); R.pset(xx + 1, yy, tn(hex('#d8a040'))); }
  // los haces de los cuatro focos (por delante y hacia abajo)
  const lamparas = [[20, -6], [13, -6], [20, 12], [13, 12]].map(([u, v]) => [X(u), Y(v)]);
  if (o.focos !== false) for (const [lx, ly] of lamparas.slice(0, 3)) g_haz(R, lx + d * 2 * s, ly, d * 0.8, 0.6, 70 * s, 0.26, hex('#f4fcff'), 0.22);
  // el bloque de flotación amarillo con sus juntas y las toberas de las hélices verticales
  caja(-21, -19, 21, -7, K); R.poligono([[X(-20), Y(-18)], [X(20), Y(-18)], [X(20), Y(-8)], [X(-20), Y(-8)]], (px, py) => { const v = (py - Y(-18)) / (10 * s); return tn(v < 0.15 ? P.amarilloL : v > 0.8 ? P.amarilloS : P.amarillo); });
  for (const u of [-7, 7]) caja(u, -18, u + 0.6, -8, tn(P.amarilloD)); caja(-20, -10, 20, -9.4, tn(P.amarilloD));
  for (const u of [-13, 13]) { g_elipse(R, X(u), Y(-18), 4 * s, 1.4 * s, () => tn(hex('#1a1a1e'))); }
  g_cifras(R, '2', Math.round(X(-2) - 1), Math.round(Y(-15)), tn(P.amarilloD));
  // el armazón de tubos blancos y naranjas con el equipo dentro; los patines
  caja(-21, -7, 21, 14, K); caja(-20, -6, 20, 13, tn(hex('#1a1e24')));
  caja(-12, -3, 4, 4, tn(P.gris)); caja(-12, -3, 4, -2, tn(P.grisL)); caja(-12, 3, 4, 4, tn(P.grisS)); caja(6, 1, 14, 9, tn(P.naranjaS)); caja(6, 1, 14, 2, tn(P.naranja));
  for (const u of [-20, -7, 7, 19]) caja(u, -6, u + 1.4, 13, tn(u === -7 || u === 7 ? P.naranja : P.blanco));
  caja(-20, -6, 20, -4.8, tn(P.blanco)); caja(-20, 5, 20, 6.2, tn(P.naranja)); caja(-21, 13, 21, 15.5, tn(P.blancoS)); caja(-21, 13, 21, 13.6, tn(P.blanco));
  // las dos hélices horizontales de atrás, en sus toberas
  for (const v of [-1, 8]) { g_elipse(R, X(-22), Y(v), 2 * s, 4.4 * s, (nx) => tn(nx * d < -0.2 ? P.naranjaS : P.naranja)); const a = t * 20 + v; R.linea(X(-22), Y(v) - Math.cos(a) * 3 * s, X(-22), Y(v) + Math.cos(a) * 3 * s, tn(P.grisL)); }
  // la cámara en su cabeza giratoria y los cuatro focos
  const pan = Math.sin(t * 0.7) * 1.2; caja(19, 0, 24, 5, K); caja(19.6, 0.6, 23.4, 4.4, tn(P.grisS)); R.disco(X(23.5 + pan * 0.3), Y(2.5), 1.2 * s, tn(hex('#0a0e1a'))); R.pset(Math.round(X(23.5)), Math.round(Y(2)), hex('#8ac8ff'));
  for (const [lx, ly] of lamparas) { R.disco(lx, ly, 1.8 * s, K); R.disco(lx + d * 0.6 * s, ly, 1.1 * s, o.focos !== false ? hex('#ffffff') : tn(P.grisL)); }
  // los dos brazos, con sus pinzas, que se mueven despacio
  for (const [v0, k] of [[7, 0], [10, 1]]) { const a1 = 0.35 + Math.sin(t * 0.8 + k * 2) * 0.2, a2 = 1.0 + Math.sin(t * 1.1 + k) * 0.3, l1 = 9 * s, l2 = 7 * s;
    const ax = X(19), ay = Y(v0), bx = ax + Math.cos(a1) * l1 * d, by = ay + Math.sin(a1) * l1, cx = bx + Math.cos(a2) * l2 * d, cy = by + Math.sin(a2) * l2;
    for (const [p0, p1] of [[[ax, ay], [bx, by]], [[bx, by], [cx, cy]]]) { R.linea(p0[0], p0[1] + 1, p1[0], p1[1] + 1, tn(P.grisD)); R.linea(p0[0], p0[1], p1[0], p1[1], tn(P.grisL)); }
    R.disco(bx, by, 1.4 * s, tn(P.grisD)); const ab = 0.5 + Math.sin(t * 2 + k) * 0.3; R.linea(cx, cy, cx + Math.cos(a2 - ab) * 3 * s * d, cy + Math.sin(a2 - ab) * 3 * s, tn(P.grisS)); R.linea(cx, cy, cx + Math.cos(a2 + ab) * 3 * s * d, cy + Math.sin(a2 + ab) * 3 * s, tn(P.grisS)); }
  const r2 = (p) => [Math.round(p[0]), Math.round(p[1])];
  return { focos: lamparas.map(r2), morro: r2([X(24), Y(2)]), cola: r2([X(-22), Y(3)]), tope: r2([x, Y(-19)]) };
}

function g_sub81(R, x, y, t, o) {
  const P = g_P, tn = g_tnRobot(o.luz), s = o.escala ?? 1, d = (o.dir ?? 1) < 0 ? -1 : 1, K = tn(P.k);
  const X = (u) => x + u * s * d, Y = (v) => y + v * s, T = [tn(P.blancoL), tn(P.blanco), tn(P.blancoS), tn(P.blancoD), tn(hex('#5a6878'))];
  // los focos bajo el morro
  const focos = [[X(25), Y(9)], [X(21), Y(11)]];
  if (o.focos) for (const [fx, fy] of focos) g_haz(R, fx, fy, d * 0.85, 0.5, 46 * s, 0.25, hex('#f4fcff'), 0.25);
  // los patines amarillos con sus puntales
  for (const u of [-16, 2, 16]) R.linea(X(u), Y(8), X(u - 2), Y(14), tn(P.amarilloS));
  R.poligono([[X(-22), Y(13.5)], [X(19), Y(13.5)], [X(19), Y(15.5)], [X(-22), Y(15.5)]], tn(P.amarillo)); R.linea(X(-22), Y(13.5), X(19), Y(13.5), tn(P.amarilloL)); R.linea(X(19), Y(14), X(23), Y(11), tn(P.amarillo));
  // la hélice en su tobera, atrás
  g_elipse(R, X(-30), Y(3), 2.4 * s, 5.4 * s, (nx) => tn(nx * d < 0 ? P.naranjaS : P.naranja)); { const a = t * (2 + (o.helice ?? 0) * 18); R.linea(X(-30), Y(3) - Math.cos(a) * 4 * s, X(-30), Y(3) + Math.cos(a) * 4 * s, tn(P.grisL)); }
  // el casco: blanco redondeado, la luz arriba, una junta y la franja azul atrás
  g_elipse(R, x, Y(3), 28 * s, 10.5 * s, (nx, ny) => { const e = Math.abs(nx) ** 2.4 + Math.abs(ny) ** 2.4; if (e > 0.9) return T[4]; let c = T[Math.max(0, Math.min(3, Math.floor((ny + 0.75) * 2.4 + (nx * d < -0.6 ? 0.6 : 0))))]; if (ny > 0.12 && ny < 0.32 && nx * d < 0.3) c = tn(ny < 0.18 ? P.franjaL : P.franja); if (Math.abs(nx * d + 0.05) < 0.02 * (2 / s)) c = T[3]; return c; }, 2.4);
  // la torreta naranja con la escotilla, la argolla y el destello
  const tx = X(-3);
  R.poligono([[tx - 10 * s, Y(-6)], [tx + 10 * s, Y(-6)], [tx + 8 * s, Y(-15)], [tx + 6 * s, Y(-17)], [tx - 6 * s, Y(-17)], [tx - 8 * s, Y(-15)]], K);
  R.poligono([[tx - 9 * s, Y(-6)], [tx + 9 * s, Y(-6)], [tx + 7.2 * s, Y(-14.6)], [tx + 5.5 * s, Y(-16.2)], [tx - 5.5 * s, Y(-16.2)], [tx - 7.2 * s, Y(-14.6)]], (px, py) => tn((px - tx) * d > 5 * s ? P.naranjaL : (px - tx) * d < -5 * s ? P.naranjaS : py < Y(-14) ? P.naranjaL : P.naranja));
  R.linea(tx - 8 * s, Y(-10), tx + 8 * s, Y(-10), tn(P.naranjaS)); R.disco(tx + 3 * s * d, Y(-12.5), 1.2 * s, tn(hex('#1a2a3a')));
  R.poligono([[tx - 3 * s, Y(-18)], [tx + 3 * s, Y(-18)], [tx + 3 * s, Y(-16.6)], [tx - 3 * s, Y(-16.6)]], tn(hex('#3a3a3a'))); R.anillo(tx, Y(-19.4), 1.3 * s, tn(P.grisD));
  if ((t % 1.6) < 0.12) R.disco(tx + 6 * s * d, Y(-16.5), 1.3 * s, hex('#ffffff'));
  // el ojo de buey delante, cálido por dentro, con su aro y su brillo
  const ox = X(17), oy = Y(1), orr = 4 * s; R.disco(ox, oy, orr + 1.2 * s, T[3]); R.disco(ox, oy, orr, tn(hex('#4a3424'))); R.disco(ox, oy - orr * 0.3, orr * 0.5, tn(hex('#8a6a40'))); R.pset(Math.round(ox - orr * 0.5), Math.round(oy - orr * 0.5), hex('#ffffff'));
  // el brazo plegado bajo el morro y los dos focos
  R.linea(X(14), Y(10), X(24), Y(12), tn(P.grisS)); R.linea(X(24), Y(12), X(26), Y(9), tn(P.grisS));
  for (const [fx, fy] of focos) { R.disco(fx, fy, 1.4 * s, tn(P.grisD)); R.pset(Math.round(fx + d * s * 0.5), Math.round(fy), o.focos ? hex('#ffffff') : tn(P.grisL)); }
  const r2 = (p) => [Math.round(p[0]), Math.round(p[1])];
  return { focos: focos.map(r2), morro: r2([X(28), Y(3)]), cola: r2([X(-30), Y(3)]), tope: r2([tx, Y(-20)]), ojo: [Math.round(ox), Math.round(oy), Math.round(orr)] };
}

// la maqueta del navío de guerra (bx, yb = el centro de la quilla; mira a la derecha): casco con la cinta ocre, dos filas
// de portas, el castillo de popa con su farol, tres palos con vergas y velas aferradas, el bauprés y la jarcia. Devuelve
// dónde va la banderita (el tope del mayor)
function g_maqueta(R, bx, yb, s, t, tipo) {
  const X = (u) => bx + u * s, Y = (v) => yb - v * s, K = hex('#1a0e06');
  const mastiles = [[-7, 12], [1, 15], [8, 11]];
  // la jarcia (cabos finos del tope al casco)
  for (const [u, a] of mastiles) { R.linea(X(u), Y(8 + a), X(u - 7), Y(8), hex('#4a3a2a')); R.linea(X(u), Y(8 + a), X(u + 6), Y(8), hex('#4a3a2a')); }
  R.linea(X(1), Y(23), X(24), Y(12), hex('#4a3a2a')); R.linea(X(-7), Y(20), X(-17), Y(11), hex('#4a3a2a'));
  // los palos, las vergas y las velas aferradas
  for (const [u, a] of mastiles) { R.linea(X(u), Y(8), X(u), Y(8 + a), hex('#5a3a1e')); if (s >= 1.5) R.linea(X(u) + 1, Y(8), X(u) + 1, Y(8 + a), hex('#8a6038'));
    for (const [f, w] of [[0.45, 6], [0.78, 4.5]]) { const yy = Y(8 + a * f); R.linea(X(u - w), yy, X(u + w), yy, hex('#5a3a1e')); R.linea(X(u - w + 1), yy + Math.max(1, Math.round(s)), X(u + w - 1), yy + Math.max(1, Math.round(s)), hex('#e8dcc0')); } }
  // el bauprés
  R.linea(X(16), Y(7), X(25), Y(12), hex('#5a3a1e'));
  // el casco: quilla curva, el castillo de popa alto, la cinta ocre y las dos filas de portas con sus cañoncitos
  R.poligono([[X(-17), Y(11)], [X(-10), Y(11)], [X(-10), Y(8.5)], [X(15), Y(7.5)], [X(18), Y(8.5)], [X(14), Y(2)], [X(8), Y(0)], [X(-12), Y(0)], [X(-16), Y(3)]], K);
  R.poligono([[X(-16.3), Y(10.4)], [X(-10.6), Y(10.4)], [X(-10.6), Y(8)], [X(14.6), Y(7)], [X(17), Y(8)], [X(13.4), Y(2.4)], [X(7.6), Y(0.6)], [X(-11.6), Y(0.6)], [X(-15.4), Y(3.2)]], (px, py) => { const v = (yb - py) / s; return v > 6.6 ? hex('#a87a48') : Math.abs(v - 5.2) < 0.7 ? hex('#c8902e') : v < 1.8 ? hex('#3e2a1a') : hex('#6a4a2e'); });
  for (let u = -9; u <= 12; u += 3) for (const v of [5.6, 3.4]) { R.pset(Math.round(X(u)), Math.round(Y(v)), K); if (s >= 1.5) { R.pset(Math.round(X(u)) + 1, Math.round(Y(v)), K); R.pset(Math.round(X(u)) + 1, Math.round(Y(v)) + 1, hex('#b8823a')); } }
  for (let u = -15; u <= -11; u += 2) R.pset(Math.round(X(u)), Math.round(Y(9.5)), hex('#f0c060'));
  R.pset(Math.round(X(-17)), Math.round(Y(12)), hex('#f8e070'));
  return [Math.round(X(1)), Math.round(Y(23))];
}

// la banderita de la maqueta, que ondea como si hiciera viento (también bajo el agua): vuela hacia popa
function g_banderaMaqueta(R, fx, fy, s, t, tipo, agua) {
  const w = Math.max(8, Math.round(9 * s)), a = Math.max(5, Math.round(6 * s));
  R.linea(fx, fy, fx, fy - 1, hex('#5a3a1e'));
  if (agua > 0) { const tn = (c) => g_mez(c, hex('#2a8aa8'), agua); g_bandera(R, fx, fy, w, a, t * 1.1, -1, tipo, tn, 1.2); }
  else g_bandera(R, fx, fy, w, a, t * 1.1, -1, tipo, (c) => c, 1.2);
  R.pset(fx, fy - 1, hex('#f0c060'));
}
