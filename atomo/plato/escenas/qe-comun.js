// Fontanería y decorados del episodio 52 (Avengers: Doomsday, quién es quién: dónde dejamos a cada uno), con el canon
// del 43 (relato hablado, ATOM EN ESCENA con atom-personaje.js y PAUSAS «fíjate» en gris azulado), al nivel de
// episodios/ESTANDAR.md: el detalle de siempre. Reutiliza, tal cual y con sus cabeceras:
//   B el castillo de Latveria y la universidad del 45 (vd-comun.js: castillo = latveria, universidad, c_mascara);
//   C la sala de reuniones de los Vengadores del 41 (dd-comun.js: sala 'reunion'); D el Fin del Tiempo del 19
//   (do-comun.js: tiempo 'fin' y 'arbol') y Wakanda (do-comun.js: mundo 'wakanda'); E la Tierra de los sesenta y el
//   cuarto de los 4 del 19 (do-comun.js: sesenta, casa4 = latveria 'cuarto', galactusGrande, e_mascara); F la mansión
//   del 19 (do-comun.js: vacio 'mansion') y el campo de batalla con los Centinelas, las ruinas de Wundagore, el búnker y
//   las viñetas del 41 (dd-comun.js: batalla, wundagore, bunker, comic, a_luzVerde); G el estudio de las pausas del 43
//   (hm-comun.js: estudio, c_cerebro, c_relojArena, c_lupa).
// y añade: A la casa de los Rogers (casa), C el vestíbulo de la torre (vestibulo), D la aldea nórdica y Talokan (reinos),
// F el aula y la sala de maquillaje (escuela), G los sitios de las pausas (pausas) y el tablón y el calendario (tablon),
// y la portada del gancho (portada).
// DERECHOS: NADA de las películas ni de los cómics (ni viñetas copiadas, ni logotipos, ni arquitectura reconocible, ni
// el diseño de los trajes con su emblema): todo es NUESTRO, por atributos. Sin letras (solo números y símbolos).
// Personajes: ELENCO_QE (nuevos) y los de ELENCO_DO, ELENCO_DD y ELENCO_VD por su clave en ELENCO_CHIBI. LA VIOLENCIA
// NUNCA SE VE (los choques, con luz y forcejeos; nada de armas en uso, cuerpos ni sangre).
// CADA ENCUADRE TRAE DOS CÁMARAS (o.camara: 'general' y la otra de su cabecera); lo que va delante de los personajes, en
// <x>Delante. La barra del tiempo (x 20–170, y 0–14) se deja libre.
//
//   import * as T from '/atomo/plato/escenas/qe-comun.js';
//   const { E, R, M } = await T.preparar('qe-gancho');
//   T.rodar(E, R, [[0, (t) => T.casa(R, t, { encuadre: 'jardin' })]], { año: 2026 });
import { escena } from '/atomo/plato/escena.js';
import { crearRoma } from '/atomo/plato/kits/pixel-roma.js';
import { conChibi, ELENCO_CHIBI, tela } from '/atomo/plato/kits/pixel-chibi.js';
// los repartos por su nombre (ELENCO_CHIBI lo pisan las uniones posteriores: lo aprendido en el 43)
export { ELENCO_QE as QE, ELENCO_DO as DO, ELENCO_DD as DD, ELENCO_VD as VD } from '/atomo/plato/kits/pixel-chibi.js';
import { hex } from '/atomo/plato/kits/pixel-retro.js';
import { chincheta } from '/atomo/plato/escenas/ov-mapas.js';
import { mapa } from '/atomo/plato/escenas/fa-comun.js';
import { C as COV, rodar as rodarOv, primerT, cielo, arbol, bandada, viento, gato, mano, brazo, silla, visto, tinte, monitorGrande, halcon, fugaz, motas } from '/atomo/plato/escenas/ov-comun.js';
import { a_cifras } from '/atomo/plato/escenas/do-comun.js';
import * as AT from '/atomo/plato/escenas/atom-personaje.js';

export { primerT, cielo, arbol, bandada, viento, gato, mano, brazo, silla, visto, tinte, monitorGrande, halcon, fugaz, motas, chincheta, tela, mapa, ELENCO_CHIBI, a_cifras, AT };
// B · Latveria y la universidad (del 45)
export { latveria as castillo, latveriaDelante as castilloDelante, universidad, universidadDelante, c_mascara } from '/atomo/plato/escenas/vd-comun.js';
// D · el Fin del Tiempo y Wakanda; E · la Tierra de los sesenta y el cuarto de los 4; F · la mansión (del 19)
export { tiempo, tiempoDelante, mundo, k_mundoDelante, sesenta, latveria as casa4, latveriaDelante as casa4Delante, galactusGrande, e_mascara, vacio } from '/atomo/plato/escenas/do-comun.js';
// C · la sala de los Vengadores; F · el campo de batalla de los Centinelas; las ruinas, el búnker y las viñetas (del 41)
export { sala, salaDelante, batalla, batallaDelante, wundagore, wundagoreDelante, bunker, bunkerDelante, comic, comicDelante, a_luzVerde } from '/atomo/plato/escenas/dd-comun.js';
// G · el estudio de las pausas (del 43)
export { estudio, estudioDelante, c_cerebro, c_relojArena, c_lupa } from '/atomo/plato/escenas/hm-comun.js';

const pal = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, hex(v)]));
export const C = {
  ...COV,
  ...pal({
    // la casa de los Rogers: madera pintada de blanco roto, tejado de tejas de cedro, el rojo del granero, el trigo, el
    // atardecer de campo y la luz cálida de la cocina
    tabla: '#e8e0cc', tablaS: '#b0a690', cedro: '#7a4e34', cedroS: '#4e3020', granero: '#a83a2a', graneroS: '#6e2218',
    trigo: '#d8b860', trigoS: '#a8883a', pradera: '#6a8a3a', praderaS: '#4a6428', ocaso: '#e8905a', ocasoL: '#f8c890', lampara: '#ffd890',
    // la torre: cristal azul, acero cepillado, piedra pulida
    cristal: '#6a9ac8', cristalL: '#b8d8f0', acero: '#9aa0ae', aceroS: '#5e6470', marmol: '#e4e0d8', marmolS: '#a8a49c',
    // los reinos: el mar del norte, la madera de las casas nórdicas, Talokan (turquesa, jade, el oro maya)
    norte: '#3a5a6a', norteL: '#7a9aa8', pinoN: '#2e4a3a', turquesa: '#2ab0b0', turquesaL: '#8ae8e0', jade: '#3a8a6a', oroMaya: '#d8a83a',
    // la escuela: el roble de las aulas, el verde de la pizarra, las bombillas del espejo de maquillaje, el azul de Mística
    roble: '#8a5a34', robleS: '#5a3a20', pizarra: '#2e4a3a', bombilla: '#fff0b0', azulMistica: '#3a6ac8',
    // las pausas: el cobre de los anillos, el acero del imán, el azul del láser, el cielo del Tíbet
    cobre: '#c8783a', cobreL: '#f0a860', laser: '#5ad8ff', tibet: '#3a6ac8', nieve: '#eef2f8',
    // Doom: el verde de la capa y el resplandor
    verdeDoom: '#2e7a3e', verdeDoomL: '#6ae87a',
  }),
};

export async function preparar(id) {
  const E = await escena(id, 'ep52');
  const R = conChibi(await crearRoma(document.getElementById('lienzo')));
  // la barra del tiempo, en los años donde dejamos a cada uno: el escudo (2019–2025, las películas que se recuerdan) y la
  // máscara (2026–2027, Doomsday y lo que viene)
  Object.assign(R.ICONOS, {
    escudo: ['..###..', '.#...#.', '#.###.#', '#.#.#.#', '#.###.#', '.#...#.', '..###..'],
    mascara: ['.#####.', '#######', '#.#.#.#', '#######', '##.#.##', '.#####.', '..###..'],
  });
  R.tramosTiempo([[2019, 2026, R.PALA.AZUL, 'escudo'], [2026, 2028, R.PALA.ROJO, 'mascara']]);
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

// ── A · La casa de los Rogers ────────────────────────────────────────────────────────────────────────────────────
// Una casa de campo de Estados Unidos de mediados del siglo XX (Steve y Peggy viven retirados en su época; nada de
// la película): madera de tablas pintada de blanco roto con sus juntas, tejado a dos aguas de tejas de cedro, chimenea de
// ladrillo con humo, ventanas de guillotina con cortinas de cuadros, un porche corrido con barandilla, mecedora y
// mosquitera, buzón en su poste. Lo fijo de cada cámara va en un búfer; encima, lo vivo (el humo, las cortinas, la hierba
// y el trigo con el viento, las nubes a tres velocidades, pájaros, luciérnagas al anochecer, la luz de las ventanas).
// o.encuadre:
//   'jardin' (por omisión): EL JARDÍN Y EL PORCHE, al atardecer. Cámara 'general': la casa a la derecha (el porche con su
//     escalón: pies de quien está en el porche en y ≈ 128), el jardín de césped segado en el medio con un ROBLE grande a la
//     izquierda del que cuelga un COLUMPIO de tabla con dos cuerdas (la tabla en x ≈ 70, y ≈ 132: el chico se sienta ahí,
//     R.actor a pies 140; o.columpio 0–1 su vaivén), una valla blanca de estacas, el granero rojo y el molino de viento
//     que gira al fondo, campos de trigo hasta el horizonte y el cielo del ocaso tramado. Suelo del jardín y 158, libre
//     x 100–230 (ahí aterrizan los 4 Fantásticos). o.destello 0–1: un fogonazo blanco azulado en el jardín (x 165, y 130)
//     que se abre en anillo, tumba la hierba y deja chispas (llegan los 4). o.nave 0–1: la nave de los 4 (NUESTRA: un
//     disco plateado retrofuturista con aletas y luces que laten, sin el 4) que baja y se posa detrás de la valla.
//     o.luz: 'tarde' (por omisión), 'noche' (luna, ventanas encendidas, luciérnagas) o 'dia'.
//     Cámara 'porche': el porche de cerca, de frente: la puerta con su mosquitera (o.puerta 0–1: se abre hacia dentro; el
//     hueco oscuro x 146–178, y 70–130, con la luz cálida del recibidor; la escena pinta lo que hay detrás: el gag del
//     timbre), el timbre junto a la jamba (x 186, y 100), la mecedora, macetas con geranios, la barandilla y el escalón;
//     suelo y 150, libre x 40–290. o.ventana true: en la ventana de la izquierda, siluetas que esperan (el cierre).
//   'interior': LA CASA POR DENTRO, de noche. Cámara 'general': la cocina en corte, a la izquierda (fregadero bajo la
//     ventana con la luna, nevera redondeada de los cincuenta, cocina de esmalte, mesa de formica con dos sillas, una
//     lámpara colgada que se mece y da un cono cálido), en la pared la FOTO ENMARCADA de una pareja bailando (x 120,
//     y 50: sepia, dos siluetas), y a la derecha la escalera que sube al pasillo de arriba con la PUERTA DEL CHICO
//     entornada (raya de luz que tiembla, x 262, y 30–56). Suelo y 152, libre x 30–200. Quien discute en voz baja: dos
//     actores junto a la mesa. Cámara 'desvan': el desván bajo las vigas del tejado, de noche, con la luz de la luna por el
//     ventanuco redondo: baúles, una maleta de los cuarenta, una lámpara de pie tapada, cajas, telarañas, polvo en el haz,
//     y en el centro un bulto redondo ENVUELTO EN UNA MANTA de cuadros (x 160, y 130, el escudo; o.manta 0–1: la manta se
//     abre y asoma el borde del escudo de estrellas con un brillo); suelo y 156, libre x 60–260.
// casaDelante (mismas opciones): en 'jardin' general, hierba alta y flores en las esquinas de abajo que se mecen, y la
// valla de delante; en 'porche', la barandilla de delante; en 'interior' general, el respaldo de una silla; en 'desvan',
// una viga baja y polvo que flota. LLAMA A casaDelante DESPUÉS DE LOS ACTORES.
// Devuelve { encuadre, camara, suelo, libre: [x0, x1], ... } (columpio, puerta, destello, escudo según el encuadre).
export function casa(R, t, o = {}) { provisional(R, t, C.tabla, C.trigoS); return { encuadre: o.encuadre || 'jardin', camara: o.camara || 'general', suelo: 158, libre: [100, 230] }; }
export function casaDelante(R, t, o = {}) { return {}; }

// ── C · El vestíbulo de la torre de los Nuevos Vengadores ──────────────────────────────────────────────────────────
// NUESTRA (nada de la torre de las películas): una torre de cristal y acero en Nueva York, de día.
// o.encuadre 'vestibulo' (único). Cámara 'general': el vestíbulo de doble altura: muro cortina de cristal al fondo con los
//   parteluces y la calle de Nueva York detrás (taxis amarillos que pasan, peatones, los rascacielos de enfrente con sus
//   ventanas y depósitos de agua, nubes a tres velocidades), recortada al cristal con sus reflejos; suelo de mármol pulido
//   con vetas y el reflejo de la luz; una entrada giratoria a la izquierda que gira (x 20–64); el mostrador de recepción
//   curvo (x 210–290) con su pantalla; un gran emblema en la pared: una A abstracta de luz SIN letras, mejor un anillo
//   con una estrella; dos palmeras en macetas, bancos de cuero, un ascensor de cristal que sube y baja por su guía
//   (x 300), una escalera mecánica al fondo; un guardia de seguridad pequeño y gente pequeña que cruza. Suelo y 156,
//   libre x 70–200 (el abrazo de Steve y Bucky; la joven rubia mirando de brazos cruzados).
//   Cámara 'ascensor': las puertas de los ascensores de cerca (tres, de acero cepillado con la luz de planta arriba que
//   cambia: R.numero), un banco y una planta, la pared de piedra pulida; o.abre (0, 1, 2 o null): las puertas de ese
//   ascensor se abren (la escena pone a quien sale). Suelo y 152, libre x 30–290.
// vestibuloDelante: la barandilla de cristal de delante (con su brillo) en 'general'; en 'ascensor', el canto del banco.
export function vestibulo(R, t, o = {}) { provisional(R, t, C.marmol, C.cristal); return { encuadre: 'vestibulo', camara: o.camara || 'general', suelo: 156, libre: [70, 200] }; }
export function vestibuloDelante(R, t, o = {}) { return {}; }

// ── D · Los reinos: la aldea nórdica y Talokan ─────────────────────────────────────────────────────────────────────
// NUESTROS (nada de las películas): un pueblo de pescadores del norte y una playa del Caribe mexicano y su reino bajo el mar.
// o.encuadre:
//   'aldea' (por omisión): UNA ALDEA NÓRDICA JUNTO AL MAR, al atardecer frío: casas de madera oscura con tejado de turba y
//     hierba, de colores apagados (rojo, ocre, azul), un muelle de madera con barcas que se mecen y redes tendidas, el
//     fiordo con el agua que destella y montes con nieve y pinos detrás, gaviotas, humo de las chimeneas, un niño
//     pequeño de fondo que corre con un perro, cabras. Cámara 'general': la aldea entera desde el camino (suelo y 158,
//     libre x 60–240: Thor con Love de la mano). o.rayos 0–1 (también en las dos cámaras): el cielo se cierra y caen
//     rayos dorados alrededor de un punto (o.rayosEn [x, y], por omisión [160, 120]) con su fogonazo y su luz en todo.
//     Cámara 'muelle': el muelle de cerca, con la barca y las redes, el agua delante (suelo y 150, libre x 40–260).
//   'playa': UNA PLAYA AL ATARDECER (el Caribe mexicano): arena clara con huellas, el mar turquesa con olas que rompen en
//     espuma, una palmera inclinada, rocas a la derecha, el sol bajo que deja su camino en el agua, nubes encendidas,
//     pelícanos. Cámara 'general': suelo y 156, libre x 60–260 (Shuri en la orilla); o.sale 0–1 y o.x (40–280): alguien
//     sale del agua en o.x (anillos y gotas), y playaDelante repinta el agua por delante de quien sale. Cámara
//     'talokan': BAJO EL MAR: la ciudad de Talokan NUESTRA, piedra con relieves geométricos mayas sin glifos legibles,
//     pirámides escalonadas, un sol de luz azul en la bóveda de agua, rayos de luz que bajan, burbujas, bancos de peces,
//     algas que se mecen; suelo y 158, libre x 60–260.
// reinosDelante: en 'aldea' general, unas matas de brezo y una barca varada en la esquina; en 'playa', el agua y la espuma
// de delante; en 'talokan', algas en primer término. LLAMA A reinosDelante DESPUÉS DE LOS ACTORES.
export function reinos(R, t, o = {}) { provisional(R, t, C.norte, C.pinoN); return { encuadre: o.encuadre || 'aldea', camara: o.camara || 'general', suelo: 158, libre: [60, 240] }; }
export function reinosDelante(R, t, o = {}) { return {}; }

// ── F · La escuela: el aula y la sala de maquillaje del rodaje ─────────────────────────────────────────────────────
// o.encuadre:
//   'aula' (por omisión): UN AULA DE LA ESCUELA DE LA MANSIÓN, de mañana: paredes de roble con cuarterones, ventanales
//     altos de guillotina con el jardín y los robles detrás (la luz entra en haces con motas), la pizarra verde con
//     dibujos de tiza SIN letras (un átomo, una doble hélice, flechas), un globo terráqueo, una estantería con libros sin
//     letras, un póster enmarcado con la silueta de una cabeza calva de perfil y ondas (sin texto), pupitres de madera en
//     tres filas con alumnos pequeños de espaldas (siluetas de 10–12 px que se mueven: uno levanta la mano, otro pasa una
//     nota). Cámara 'general': el profesor delante de la pizarra en su silla de ruedas (x 150, pies 150); suelo y 150,
//     libre x 100–220. Cámara 'pizarra': la pizarra de cerca con la repisa de tizas y el borrador; suelo y 156, libre
//     x 60–260.
//   'maquillaje': LA SALA DE MAQUILLAJE DE UN RODAJE: una fila de espejos con el marco de bombillas encendidas (alguna
//     parpadea), dos sillones de maquillaje de cuero negro (x 110 y 210, el asiento a y ≈ 140; quien se sienta, R.actor
//     a pies 150), la encimera con brochas, botes, esponjas, pelucas en sus cabezas de porexpán, un secador de pie, un
//     perchero con vestuario en fundas, una hoja de rodaje clavada (renglones sin letras) y EL RELOJ DE PARED grande
//     (x 160, y 34, radio 14) con dos agujas: o.reloj (número de vueltas de la aguja larga desde el comienzo del plano; la
//     escena lo anima: el gag 7). Cámara 'general' y cámara 'espejo': el espejo de cerca con el reflejo del sillón y de
//     quien se sienta (la escena pinta al actor; el decorado deja el espejo con su marco y sus bombillas y el reflejo de la
//     sala), suelo y 156, libre x 60–260.
// escuelaDelante: en 'aula' general, el pupitre de delante con un cuaderno; en 'maquillaje', el respaldo del sillón de
// delante y un carrito con brochas. LLAMA A escuelaDelante DESPUÉS DE LOS ACTORES.
export function escuela(R, t, o = {}) { provisional(R, t, C.roble, C.pizarra); return { encuadre: o.encuadre || 'aula', camara: o.camara || 'general', suelo: 150, libre: [100, 220] }; }
export function escuelaDelante(R, t, o = {}) { return {}; }

// ── G · Los sitios reales de las pausas ───────────────────────────────────────────────────────────────────────────
// Las pausas «fíjate» del canon del 43 van en gris azulado; estos son los sitios de verdad de cada una, sin letras:
// o.encuadre:
//   'galileo' (por omisión): EL ESTUDIO DE GALILEO EN ARCETRI, 1638: muros de yeso con vigas de castaño, una ventana
//     abierta a las colinas de olivos y cipreses de la Toscana, una mesa con el libro abierto (dibujos de vigas y huesos,
//     renglones sin letras), plumas y tintero, un telescopio de tubo de cuero apoyado en la pared, una esfera armilar, una
//     vela; o.lamina true: en un caballete, la lámina de los dos cubos (uno pequeño y otro el doble de lado, con sus
//     caras sombreadas) y un hueso fino junto a uno grueso. Cámara 'general' (suelo y 154, libre x 60–220) y 'mesa' (la
//     mesa de cerca con el libro, suelo y 170).
//   'sendero': UN SENDERO DE HORMIGAS A RAS DE SUELO: hierbas gigantes, granos de tierra, una fila de hormigas cortadoras
//     que cargan trozos de hoja mucho más grandes que ellas (se mueven en fila, cada una con su vaivén), una gota de rocío
//     que brilla, y al fondo, desenfocada y enorme, una VACA que pace (o.vaca: 'lejos' por omisión, 'cerca': su morro llena
//     media pantalla y saca la lengua; el gag 3). Cámara 'general' (suelo y 160, libre x 40–260) y 'hormiga' (una hormiga
//     de cerca con su hoja, a escala doble).
//   'duke': EL LABORATORIO DE MICROONDAS DE 2006: una mesa con dos placas de metal paralelas y entre ellas los ANILLOS
//     CONCÉNTRICOS de fibra de vidrio sembrados de piezas de COBRE (vistos desde arriba, en la cámara 'ondas', que es la
//     que cuenta: las ondas como líneas onduladas de colores que vienen de la izquierda, rodean el cilindro del centro
//     como el agua una piedra y se juntan detrás; o.ondas 0–1 su avance; o.sinCapa true: el cilindro sin anillos, y las
//     ondas chocan y dejan sombra detrás). Cámara 'general': el laboratorio con la mesa, los osciloscopios con su traza que
//     corre, cables, una antena de bocina, estanterías con instrumentos; suelo y 156, libre x 40–260.
//   'iman': EL LABORATORIO DEL GRAN IMÁN DE 1997: el imán, un cilindro alto de acero con su agujero vertical en el centro
//     (x 150–190, la boca del agujero arriba en y 40), con tubos de refrigeración, cables gruesos, un armario de control
//     con pilotos que parpadean y agujas, escalerilla, un cartel de aviso de imán (un símbolo de herradura, sin letras).
//     Cámara 'general' (suelo y 158, libre x 30–130 y 210–300) y 'tubo': el agujero del imán de cerca, por dentro, con su
//     pared metálica y una luz arriba; o.flota (0–1): lo que hay dentro flota (la escena pinta la rana y a Atom).
//   'tibet': LA ESTACIÓN DE NGARI EN EL TÍBET, de noche: la estación en una loma pelada a más de cinco mil metros, con su
//     cúpula que se abre y el telescopio, la nieve en los montes, el cielo estrellado con la Vía Láctea; el SATÉLITE que
//     cruza el cielo de izquierda a derecha (o.sat 0–1 su posición) y el HAZ verde azulado que sube desde la cúpula y lo
//     sigue (o.haz true). Cámara 'general' (suelo y 160, libre x 40–200) y 'cielo': el satélite de cerca, con sus paneles
//     solares y el haz que llega, y la Tierra curva debajo.
// pausasDelante (mismas opciones): en 'galileo' el canto de la mesa; en 'sendero' briznas de hierba delante; en 'iman' un
// rollo de cable; en 'duke' el canto de la mesa; en 'tibet' piedras y nieve. LLAMA A pausasDelante DESPUÉS DE LOS ACTORES.
export function pausas(R, t, o = {}) { provisional(R, t, C.aceroS, C.tibet); return { encuadre: o.encuadre || 'galileo', camara: o.camara || 'general', suelo: 156, libre: [60, 220] }; }
export function pausasDelante(R, t, o = {}) { return {}; }

// ── G · El tablón y el calendario (las dudas y el cierre) ──────────────────────────────────────────────────────────
// En el ESTUDIO DE ATOM (el mismo de hm-comun.js, la misma luz cálida de noche), una pared de cerca:
// o.encuadre:
//   'tablon' (por omisión): UN TABLÓN DE CORCHO grande con marco de madera (x 40–280, y 20–150): chinchetas, hilos rojos,
//     notas de papel en blanco con renglones sin letras, una TIRA DE FOTOGRAMAS horizontal (cinco fotogramas con sus
//     perforaciones: o.fotogramas lista de lo que se ve en cada uno: 'bunker' (una luz verde en un búnker vacío),
//     'ruinas' (unas ruinas con una mano roja que asoma), 'sanctum' (una casa de
//     piedra con una gran ventana redonda de travesaños en abanico que se llena de luz verde), 'vacio', 'cielo'…); DOS SILUETAS TAPADAS por cartulinas
//     (x 90 y 210): por los bordes de una asoman unas garras amarillas y de la otra un trozo de traje rojo con dos empuñaduras;
//     o.etiquetas 0–1: se pegan dos etiquetas amarillas con un «?» encima de las cartulinas; o.sello 0–1: un sello rojo
//     redondo con un «?» que baja sobre la tira. A la derecha, una PAPELERA de rejilla (x 296, y 160) que se llena de
//     papelitos arrugados (o.papeles 0–1). Cámara 'general' (suelo y 168, libre x 20–300: Atom delante, a la escala de las
//     escenas) y 'tira': la tira de fotogramas de cerca con la lupa (c_lupa) que la recorre (o.lupa 0–1).
//   'calendario': EL CALENDARIO DE DICIEMBRE de pared (cuadrícula de 31 días con números: R.numero; o.circulos lista de
//     días rodeados con rotulador rojo, por omisión [16, 17, 18]), junto a una estantería con el RELOJ DE ARENA (c_relojArena,
//     o.arena 0–1) y, al fondo, por la ventana, la noche con un PLANETA hecho de trozos que encajan y el número 2027 con
//     R.numero. Cámara 'general' (suelo y 168, libre x 20–300) y 'dias': el calendario de cerca.
// tablonDelante: el borde de la mesa del estudio con la lámpara en 'general'.
export function tablon(R, t, o = {}) { provisional(R, t, C.cedroS, C.roble); return { encuadre: o.encuadre || 'tablon', camara: o.camara || 'general', suelo: 168, libre: [20, 300] }; }
export function tablonDelante(R, t, o = {}) { return {}; }

// ── La portada del gancho (el primer plano, la miniatura) ─────────────────────────────────────────────────────────
// Un fondo de tormenta verde oscura tramada con relámpagos que laten, nubes de tres tonos que giran despacio en remolino
// alrededor del centro, un resplandor verde detrás del centro (x 160, y 78) y la MÁSCARA de metal grande en el centro
// (e_mascara de do-comun a escala 5–6, con su capucha verde; o.mascara 0–1 aparece, o.ojos 0–1 el brillo de los ojos).
// Alrededor, TRES PEANAS de piedra con su foco (izquierda x 30–110, derecha x 210–290, abajo x 110–210, cada una con
// su línea de suelo en la geometría devuelta) donde la escena pone a los tres equipos; o.encendido [a, b, c] (0–1) enciende
// el foco y el color de cada peana (azul y estrellas para los Vengadores, el azul claro y el blanco para los 4, el
// amarillo y el azul para los X-Men: SIN emblemas). Chispas y ascuas que suben. Cámara 'general' y cámara 'mascara': la
// máscara de cerca, llenando el alto, con los ojos que se encienden y su reflejo (o.reflejo true: la luz de una ventana).
// portadaDelante: ascuas y humo bajo por delante. Devuelve { suelo, peanas: [[x, ySuelo] × 3], mascara: [x, y] }.
export function portada(R, t, o = {}) { provisional(R, t, C.verdeDoom, C.cedroS); return { encuadre: 'portada', camara: o.camara || 'general', suelo: 160, libre: [30, 290], peanas: [[70, 138], [250, 138], [160, 168]], mascara: [160, 78] }; }
export function portadaDelante(R, t, o = {}) { return {}; }
