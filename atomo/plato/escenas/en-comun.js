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
// La capital del emperador de Etiopía en las tierras altas: los castillos de piedra oscura (basalto con argamasa clara,
// torres redondas con cúpula, almenas, balcones de madera), murallas, iglesias redondas con techo de paja, y alrededor
// las colinas verdes con eucaliptos y enebros, bajo la luz de la tarde (luz de la izquierda). Cada encuadre pinta los
// 320 × 180 en cada fotograma: lo fijo en un búfer y encima la vida (milanos y palomas, humo, telas al viento, gente
// pequeña con shammas blancas, mulas, un perro).
// o.encuadre:
//   'corte' (por omisión), o.camara 'general': EL PATIO DEL CASTILLO DE FASILIDES: el castillo al fondo (x ~90–250, torres
//     redondas en los extremos con cúpula, tres pisos de ventanas en arco, almenas) y el patio de tierra batida delante
//     con un árbol grande a la izquierda; cortesanos pequeños que pasan, un mulero con su mula, sacerdotes con
//     sombrillas de flecos; un toldo con alfombras a la derecha (x 220–300, y 120–150) donde se sientan ESCRIBAS que
//     copian libros (siluetas pequeñas inclinadas con sus pergaminos). Suelo y 150 (pies en y 150), libre x 30–210.
//     Cámara 'sala': DENTRO DE UNA SALA DEL CASTILLO: muros de piedra con tapices de colores, una ventana en arco con la
//     ciudad y las colinas (lo de fuera recortado al hueco), alfombras, un baúl con libros envueltos en tela, un atril
//     de madera con un CÓDICE abierto (x ~150–186, y ~110–130: páginas de pergamino con renglones negros y rojos que no se
//     leen), una lámpara de aceite y la luz de la tarde que entra en haz con motas; un escriba sentado copia en una
//     esquina (x ~40–80). o.brilla 0–1 enciende el códice con un halo cálido (el golpe del hallazgo). Suelo y 150, libre
//     x 90–250. Devuelve .codice [x, y] (el centro del libro).
//   'puerto': LA SALIDA: un barco de vela del siglo XVIII en un puerto del mar Rojo (Massawa), muelle de piedra, cajas y
//     fardos, palmeras, el mar con olas y gaviotas; o.zarpa 0–1 aleja el barco. Suelo y 150 (el muelle), libre x 20–180.
// Llama a gondarDelante(R, t, o) con las mismas opciones después de los actores: matas y piedras del patio en las
// esquinas ('corte'), el borde de la alfombra y un cojín ('sala'), cajas y un rollo de cuerda ('puerto').
export function gondar(R, t, o = {}) {
  return provisional(R, t, C.basalto, C.ocre);
}
export function gondarDelante(R, t, o = {}) {}

// ── B · La Judea antigua y el cielo de Enoc ─────────────────────────────────────────────────────────────────────────
// o.encuadre:
//   'escriba' (por omisión), o.camara 'general': LA HABITACIÓN DEL ESCRIBA de noche, hace 2.300 años: muros de caliza con
//     enlucido gastado, una hornacina con jarras y rollos, una ventana pequeña con la calle de noche y la luna (dos
//     SOLDADOS GRIEGOS pequeños con casco de penacho y lanza pasan por la calle, recortados al hueco, o.soldados true), una
//     mesa baja con el tintero, el cálamo, el cuchillo y una PIEL extendida con renglones de tinta que no se leen, y una
//     LÁMPARA DE ACEITE de barro con su llama que tiembla y tiñe todo de naranja; sombras grandes en la pared. El escriba
//     se sienta en x ~120–150 (pies y 150). o.escribe 0–1: los renglones van apareciendo en la piel. Suelo y 150.
//     Cámara 'rollo': DE CERCA, SOBRE LA MESA: la piel desenrollada con sus columnas de escritura (trazos), la mano del
//     escriba con el cálamo (T.mano, desde abajo a la derecha), el tintero, una regla; o.escribe igual. Para el Génesis:
//     o.genealogia true pinta en el rollo una FILA DE SILUETAS de antepasados (unas 12 figuritas de pie, en fila, cada una
//     se apaga al llegar su turno con o.fila 0–1) que acaba en Enoc caminando hacia una luz y desapareciendo.
//   'cielo': EL VIAJE DE ENOC POR LOS CIELOS: un cielo nocturno profundo con estrellas en tres tamaños que titilan, el
//     arco de la tierra abajo con montañas, y en el horizonte del este una fila de SEIS PUERTAS de luz (arcos) por donde
//     sale el sol (una se enciende cada vez, o.puerta 0–5), los ALMACENES DE LOS VIENTOS (cuatro tinajas enormes de nube a
//     los lados de las que salen remolinos, o.vientos 0–1) y los CAMINOS DE LA LUNA (una órbita punteada con la luna en
//     sus fases, o.luna 0–1 la mueve). Una silueta de luz con alas (el ángel Uriel, sin cara) guía a Enoc por un camino
//     de luz (x 40–200, y ~120). Suelo y 150 (el camino de luz). Cámara 'puertas': las puertas del sol de cerca, con el sol
//     que asoma por una (o.puerta) y los rayos.
// Llama a judeaDelante(R, t, o) después de los actores: el borde de la mesa con el tintero en primer plano ('escriba').
export function judea(R, t, o = {}) {
  return provisional(R, t, C.calizaS, C.caliza);
}
export function judeaDelante(R, t, o = {}) {}

// ── C · Los Vigilantes ──────────────────────────────────────────────────────────────────────────────────────────────
// El monte Hermón (nevado en lo alto, laderas de roca y encinas) sobre una llanura con una aldea antigua de casas de
// adobe y piedra con techos planos, campos de trigo, olivos y un río (el Dan) que baja del monte.
// o.encuadre:
//   'hermon' (por omisión), o.camara 'general': EL HERMÓN AL ATARDECER desde la llanura: el monte grande al fondo (cima
//     x ~150–210, y ~40), con nieve y la luz rosada, la aldea pequeña al pie, campos y el río; o.angeles 0–1: DOSCIENTAS
//     LUCES ALADAS (siluetas blancas azuladas, muy pequeñas, con alas) que bajan del cielo hacia la cima en espiral, y
//     se juntan arriba en corro (o.corro 0–1: el corro brilla, el juramento). Suelo y 150, libre x 20–260. Cámara 'cima':
//     LA CIMA NEVADA DE CERCA: roca, nieve con viento, nubes por debajo; el corro de siluetas aladas en x ~110–230 con
//     las manos de luz unidas (o.corro); de día (o.dia true) la cima con LAS RUINAS DE UN TEMPLO ROMANO (sillares caídos,
//     un muro bajo) y UNA PIEDRA CON INSCRIPCIÓN griega (trazos que no se leen, x ~180–210, y ~120–145; o.piedra 0–1 la
//     destapa de la nieve) para 1869. Suelo y 150, libre x 20–100 y 230–300.
//   'aldea': LA ALDEA ANTIGUA: casas de adobe con techos planos y escaleras, hornos de barro con humo, un pozo, cabras,
//     gente pequeña que trabaja; LA FORJA DE ASAEL a la derecha (x 200–300): un horno de piedra con fuelle de piel, el
//     metal al rojo, chispas, el yunque, y en una mesa una ESPADA recién hecha, PULSERAS y un tarrito de pintura de ojos
//     (o.forja 0–1: el fuego se aviva y salen las piezas). La silueta alada de Asael, de luz, sin cara, junto al horno
//     (o.asael true). Suelo y 150, libre x 20–190. Cámara 'campos': LOS CAMPOS DE LA ALDEA: trigo maduro hasta el
//     horizonte, olivos, el río; o.comidos 0–1: los campos se quedan pelados de izquierda a derecha (rastrojo y tierra), y
//     a lo lejos, GIGANTES en silueta (dos o tres, muy grandes pero muy lejos, de espaldas, oscuros contra el cielo) que
//     recogen y se llevan las mieses; o.grieta 0–1: la tierra se agrieta y sube un rumor de polvo hacia el cielo.
//   'rio': EL RÍO AL PIE DEL HERMÓN, al anochecer: agua que corre entre piedras con reflejos, juncos, un sauce, el monte
//     detrás con la nieve azul; Enoc se sienta en x ~130 (pies y 150) con el rollo de la petición; o.sueno 0–1: el cielo se
//     llena de estrellas y aparece arriba EL PALACIO DEL SUEÑO (muros de cristal y llamas, un resplandor blanco, sin
//     figura dentro); o.puerta 0–1 cierra sus puertas (la respuesta: no). Suelo y 150, libre x 40–220. Cámara
//     'palacio': EL PALACIO DE CERCA: suelo de cristal, muros de granizo y fuego, lenguas de fuego que suben, una luz
//     cegadora al fondo (sin figura); o.puerta igual.
// Llama a vigilantesDelante(R, t, o) después de los actores: espigas y piedras en las esquinas ('campos', 'aldea'),
// juncos ('rio').
export function vigilantes(R, t, o = {}) {
  return provisional(R, t, C.nieveS, C.trigoS);
}
export function vigilantesDelante(R, t, o = {}) {}

// ── D · Etiopía de los monasterios ──────────────────────────────────────────────────────────────────────────────────
// o.encuadre:
//   'aksum' (por omisión), o.camara 'general': AKSUM en el siglo IV: las grandes ESTELAS de granito talladas con ventanas
//     falsas (una muy alta, x ~200–230, y 20–150), el palacio, una iglesia, la meseta con acacias, gente pequeña; monjes
//     pequeños que trabajan con libros bajo un toldo. Suelo y 150, libre x 20–180. Cámara 'traductores': DENTRO, dos
//     monjes con dos libros abiertos (uno griego, otro en ge'ez: trazos distintos), lámpara, estantes con códices.
//   'debredamo': DEBRE DAMO: una meseta de paredes verticales de roca (x 100–320, cima y ~40) con el monasterio arriba
//     (iglesia de piedra y madera con su techo), y LA CUERDA DE CUERO que cuelga por el acantilado hasta el suelo (x ~160,
//     de y ~44 a 150), con un monje que sube a pulso (o.sube 0–1 lo eleva); cielo de la estación de lluvias con nubes
//     grises y lluvia que va y viene, el valle verde abajo. Suelo y 150, libre x 20–150. Cámara 'taller': EL TALLER DEL
//     MONJE dentro del monasterio: muros de piedra y madera, una ventana con la lluvia (recortada), pieles de cabra
//     tensadas en bastidores, tinteros de cuerno (negro y rojo), cálamos de caña, un códice a medio copiar sobre las
//     rodillas del monje sentado en x ~140 (pies y 150), códices acabados en una hornacina, una lámpara. o.copia 0–1: los
//     renglones avanzan.
//   'iglesia': HOY: UNA IGLESIA DE MONTAÑA en Etiopía: la iglesia redonda con techo cónico, el muro del recinto, eucaliptos,
//     niños y alumnos con shammas blancas; dentro del recinto un pórtico con un alumno que lee un pergamino; o.camaras true
//     pone un EQUIPO etíope que fotografía páginas (trípode, cámara, una luz, un portátil en una mesa plegable) y o.fotos
//     0–1 hace volar las fotos como rectangulitos de luz hacia el cielo. Suelo y 150, libre x 20–260. Cámara 'pagina':
//     DE CERCA: un códice etíope abierto sobre un cojín, renglones negros y rojos, una miniatura pintada en una página
//     (un ángel con alas y colores planos, al estilo etíope, sin texto), las manos del alumno (T.mano).
// Llama a etiopiaDelante(R, t, o) después de los actores: piedras y matas ('aksum', 'debredamo', 'iglesia'), el bastidor
// de delante ('taller').
export function etiopia(R, t, o = {}) {
  return provisional(R, t, C.ocre, C.basalto);
}
export function etiopiaDelante(R, t, o = {}) {}

// ── E · Qumrán y las bibliotecas ────────────────────────────────────────────────────────────────────────────────────
// o.encuadre:
//   'qumran' (por omisión), o.camara 'general': LOS ACANTILADOS DE QUMRÁN al mediodía: la roca blanda clara y erosionada
//     en barrancos, la boca de la CUEVA 4 en la pared (x ~170–200, y ~70–95), el mar Muerto azul y llano al fondo con la
//     orilla blanca de sal, las montañas de Moab en la bruma; un beduino que se descuelga con una cuerda hacia la cueva
//     (o.baja 0–1). Suelo y 150, libre x 20–150. Cámara 'cueva': DENTRO DE LA CUEVA: penumbra, la luz de la boca, el haz
//     de una LINTERNA que barre (o.haz 0–1) un suelo cubierto de MILES DE PEDACITOS DE PERGAMINO (motas claras y oscuras,
//     algunos con trazos), polvo en el aire, vasijas rotas; el beduino a la izquierda (x ~60, pies y 150).
//   'museo': LA SALA LARGA DEL MUSEO DE JERUSALÉN (años 50): techo alto con ventanales y luz de la tarde, MESAS LARGAS
//     cubiertas de PLACAS DE CRISTAL con fragmentos debajo en filas, cajas de cigarros con fragmentos, pinzas, lupas,
//     fotos en la pared; Milik se inclina en x ~140 (pies y 150); otros investigadores pequeños al fondo. Suelo y 150.
//     Cámara 'mesa': DE CERCA sobre el cristal: fragmentos de pergamino oscuro con trazos arameos (que no se leen), las
//     PINZAS (T.mano) que mueven uno; o.encaja 0–1: los trozos se juntan y el conjunto brilla (el golpe de la revelación).
//   'oxford': LA BIBLIOTECA DE OXFORD (1821): estanterías de madera hasta el techo con libros, una ventana gótica con la
//     lluvia y las agujas de la ciudad, una mesa con velas, el códice etíope de Bruce con POLVO (o.polvo 0–1) y las
//     estaciones que pasan por la ventana (o.estacion 0–1: nieve, flores, sol, hojas); Laurence se sienta a traducir en
//     x ~150 (pies y 150). Cámara 'estante': el códice en su estante entre otros libros, la telaraña, el polvo que cae.
//   'ajmim': AJMIM JUNTO AL NILO (1886): el río con faluchos de vela triangular, palmeras, la orilla de barro, una
//     excavación con cuerdas y cestos, arqueólogos franceses pequeños con salacot y obreros; un pequeño CÓDICE de
//     pergamino que sale de la tierra (o.codice 0–1). Suelo y 150, libre x 20–220.
// Llama a qumranDelante(R, t, o) después de los actores: rocas ('qumran', 'cueva'), el borde de la mesa ('museo'), el
// sillón ('oxford'), cestos ('ajmim').
export function qumran(R, t, o = {}) {
  return provisional(R, t, C.caliza, C.mar);
}
export function qumranDelante(R, t, o = {}) {}

// ── Piezas ──────────────────────────────────────────────────────────────────────────────────────────────────────────
// d_codice(R, x, y, o): UN CÓDICE ETÍOPE (x, y: el centro de la base): tapas de madera forradas de cuero con cordones,
//   páginas de pergamino con dos columnas de renglones negros y algún renglón rojo (trazos que no se leen); o.abierto
//   0–1; o.escala 1–3 (a escala 1, cerrado ~16 × 20 px, abierto ~34 × 22); o.brillo 0–1 (halo cálido).
// d_rollo(R, x, y, o): UN ROLLO de piel con sus dos varas, o.abierto 0–1 lo despliega mostrando columnas de trazos.
// d_fragmento(R, x, y, o): UN FRAGMENTO DE PERGAMINO irregular con trazos (o.semilla cambia la forma, o.escala 1–3).
// pausa(R, x, y, t, o): los objetos de las pausas (los saca Atom a color en el mundo congelado; pixel art limpio a escala
//   2 —o.s—, con contorno, luz y sombra, y su sombra en el suelo). x, y: el CENTRO DE LA BASE. o.cual:
//   'calendario' (~110 × 100): un CALENDARIO REDONDO de 52 semanas (anillo de 52 casillas en 7 colores de día) que gira
//     como un reloj (o.giro 0–1), con «364» encima (o.numero) y, al lado, el SOL que da su vuelta un poco más grande;
//     o.tarta 0–1: una tarta de cumpleaños con vela que resbala por el anillo y pasa por las estaciones (un sol, una
//     hoja, un copo, una flor sobre el anillo) hasta quedar en otra estación, con unas gotas de lluvia encima;
//   'versiculos' (~110 × 90): un pergamino con CUATRO RENGLONES (cuatro trazos que brillan) que crece y se convierte en
//     un libro gordo (o.crece 0–1); después una NUBE NEGRA que viene de fuera (o.nube 0–1);
//   'biblias' (~130 × 80): una fila de cinco BIBLIAS de distinto grosor y color de tapa (sin letras; una cruz o un
//     símbolo en algunas) y una más gruesa con tapas de madera etíopes (o.gruesa 0–1 la destaca); o.recetas true: dos
//     LIBROS DE RECETAS abiertos (en uno la receta con su dibujo de un pastel, en el otro solo una mancha);
//   'letras' (~120 × 90): una fila de cinco «letras» (trazos inventados) que cambian de forma como trajes de moda de época
//     en época (o.epoca 0–4), y una FOTO de los años 80 con colores desvaídos y un niño con hombreras (o.foto 0–1);
//     o.red 0–1: una pantalla con una red de puntos unidos que compara letras;
//   'prohibido' (~110 × 90): un LIBRO cualquiera en una librería con su precio («10»), una PEGATINA de prohibido (círculo
//     rojo tachado, sin letras) que se pega (o.pegatina 0–1) y una COLA de figuritas que crece (o.cola 0–1);
//   'movil' (~70 × 120): un MÓVIL vertical con vídeos que se deslizan (o.desliza 0–1: un ángel en silueta, un gigante,
//     un candado, un esqueleto enorme), corazones y contadores con números; o.capas 0–1 desmonta la foto del esqueleto en
//     tres capas que se separan (el retoque) con «2002».
//   o.numero: sin poner, el número sale en su momento; true, siempre; false, nunca. Todas devuelven { arriba: [x, y] }.
export function d_codice(R, x, y, o = {}) { R.rect(x - 8, y - 20, x + 8, y, C.tapa); return { centro: [x, y - 10] }; }
export function d_rollo(R, x, y, o = {}) { R.rect(x - 12, y - 8, x + 12, y, C.pergamino); }
export function d_fragmento(R, x, y, o = {}) { R.rect(x - 4, y - 4, x + 4, y, C.pergaminoS); }
export function pausa(R, x, y, t, o = {}) { R.rect(x - 40, y - 60, x + 40, y, C.pergamino); return { arriba: [x, y - 60] }; }
