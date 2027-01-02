// Fontanería y decorados del episodio 52 (Avengers: Doomsday, quién es quién: dónde dejamos a cada uno), con el canon
// del 43 (relato hablado, ATOM EN ESCENA con atom-personaje.js y PAUSAS «fíjate» en gris azulado), al nivel de
// episodios/ESTANDAR.md: el detalle de siempre. Reutiliza, tal cual y con sus cabeceras:
//   B el castillo de Latveria y la universidad del 45 (vd-comun.js: castillo = latveria, universidad, c_mascara);
//   C la sala de reuniones de los Vengadores del 41 (dd-comun.js: sala 'reunion'); D el Fin del Tiempo del 19
//   (do-comun.js: tiempo 'fin' y 'arbol') y Wakanda (do-comun.js: mundo 'wakanda'); E la Tierra de los sesenta y el
//   cuarto de los 4 del 19 (do-comun.js: sesenta — su ciudad 'general' es aquí la avenida en picado —, casa4 =
//   latveria 'cuarto', galactusGrande — con el casco más bajo, volumen en el traje y la zona de Atom libre —, e_mascara); F la mansión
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
import { a_cifras, e_mascara } from '/atomo/plato/escenas/do-comun.js';
import * as AT from '/atomo/plato/escenas/atom-personaje.js';

export { primerT, cielo, arbol, bandada, viento, gato, mano, brazo, silla, visto, tinte, monitorGrande, halcon, fugaz, motas, chincheta, tela, mapa, ELENCO_CHIBI, a_cifras, AT };
// B · Latveria y la universidad (del 45)
export { latveria as castillo, latveriaDelante as castilloDelante, universidad, universidadDelante, c_mascara } from '/atomo/plato/escenas/vd-comun.js';
// D · el Fin del Tiempo y Wakanda; E · la Tierra de los sesenta y el cuarto de los 4; F · la mansión (del 19)
export { tiempo, tiempoDelante, mundo, k_mundoDelante, latveria as casa4, latveriaDelante as casa4Delante, e_mascara, vacio } from '/atomo/plato/escenas/do-comun.js';
import { sesenta as do_sesenta, galactusGrande as do_galactusGrande } from '/atomo/plato/escenas/do-comun.js';
// sesenta y galactusGrande del 19, con dos ajustes del 52 (sin tocar el 19): la cámara 'general' de la ciudad es la
// avenida EN PICADO (do-comun 'picado': tejados de enfrente, calle que cruza, el público por encima de las cabezas del
// desfile; misma carroza: cubierta y 142, x0 y x1 como en 'general'), y Galactus lleva las puntas del casco más bajas,
// volumen en el traje y nada suyo en la zona de Atom (o.alasBajas, o.textura, o.tranquila; la misma cara en (x, y)).
export function sesenta(R, t, o = {}) {
  if ((o.encuadre ?? 'ciudad') === 'ciudad' && (o.camara ?? 'general') === 'general') return do_sesenta(R, t, { ...o, camara: 'picado' });
  return do_sesenta(R, t, o);
}
export function galactusGrande(R, x, y, t, o = {}) { return do_galactusGrande(R, x, y, t, { alasBajas: true, textura: true, tranquila: true, ...o }); }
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
// la película): madera de tablas pintada de blanco roto con sus juntas, tejado de tejas de cedro con un hastial en el
// centro, chimenea de ladrillo con humo, ventanas de guillotina con contraventanas y cortinas de cuadros, un porche
// corrido con barandilla, mecedora y mosquitera, buzón en su poste. Lo fijo de cada cámara y luz va en un búfer (se
// pinta una vez); encima, lo vivo (el humo, las cortinas, la hierba y el trigo con el viento, las nubes a tres
// velocidades, pájaros, luciérnagas de noche, la luz de las ventanas). Cada cámara pinta los 320 × 180.
// o.luz (en todas las cámaras del jardín): 'tarde' (por omisión: el ocaso, el sol bajo sobre el granero), 'noche'
// (luna, estrellas, ventanas encendidas, el farol del porche, luciérnagas) o 'dia' (cielo azul, sol alto, mariposas).
// o.encuadre:
//   'jardin' (por omisión): EL JARDÍN Y EL PORCHE. Cámara 'general': la casa a la derecha (x 196–319: porche corrido
//     con cuatro postes, barandilla, la puerta en x 250–262, y 100–126, y su escalón de tres peldaños en x 244–268; pies de
//     quien está en el porche en y 128, entre x 204 y 300), el césped segado a franjas en el medio con un ROBLE grande a
//     la izquierda (tronco x 30–44) de cuya rama cuelga un COLUMPIO de tabla con dos cuerdas (la tabla en x ≈ 70,
//     y ≈ 132 en reposo: el chico se sienta ahí, R.actor(EL.hijoRogersQE, r.columpio.actor[0], r.columpio.actor[1]),
//     pies en y 140; o.columpio 0–1: la amplitud del vaivén, que va y viene con t; la tabla se mueve y la función devuelve
//     dónde está en cada fotograma), la valla blanca de estacas (y 114–126, x 0–197), el granero rojo con su silo y el
//     molino de viento que gira (x 186) al fondo, campos de trigo, alfalfa y labrado hasta las colinas del horizonte
//     (y 96), una pista de tierra con postes de teléfono por la que pasa una camioneta, gallinas que picotean, una bici
//     apoyada en la valla, el buzón (x 187), la bandera del poste del porche, el gato en el porche y el cielo tramado.
//     Suelo del jardín y 158, libre x 100–230 (ahí aterrizan los 4 Fantásticos). o.destello 0–1: una columna de luz y un
//     fogonazo blanco azulado en el jardín (x 165, y 130) que se abre en anillo, tumba la hierba en un círculo claro y
//     deja chispas (llegan los 4); las gallinas salen corriendo. o.nave 0–1: la nave de los 4 (NUESTRA: un disco
//     plateado retrofuturista con cúpula, aletas y luces que laten, sin el 4) que baja con su haz y se posa detrás de la
//     valla (centro x 150, y 104; desde 0,85 saca las patas). o.ventana true: siluetas que esperan en las ventanas
//     encendidas de la casa.
//     Cámara 'porche': el porche de cerca, de frente: la pared de tablas, la puerta con su mosquitera (o.puerta 0–1: se
//     abre hacia dentro; el hueco x 146–178, y 78–132, con la luz cálida del recibidor: perchero con sombrero, papel
//     pintado, alfombra y una lámpara; la escena pinta lo que hay detrás, el gag del timbre, recortado a r.hueco), el
//     timbre de latón junto a la jamba (x 188, y 104), el farol (x 198, y 90), la mecedora con el gato dormido que se
//     mece (x 226–256), la jardinera de geranios bajo la ventana de la izquierda, las botellas de leche, la maceta, el
//     helecho colgado que se mece, el carillón de viento de cañas de latón (x 214, y 8–40) que tintinea con la racha, las
//     sombras de las hojas del roble que tiemblan en la pared (de noche, manchas de luna), el buzón de pared, la herradura,
//     el termómetro, las botas y la escoba, y, a la izquierda, por el final del porche, el jardín y el cielo. Suelo y 150 (el suelo
//     de tablas grises en perspectiva, con la luz del ocaso entre las sombras de los balaustres), libre x 40–290.
//     o.ventana true: en la ventana de la izquierda (cristal x 50–98, y 69–116), siluetas que esperan (el cierre).
//     o.gato false: la mecedora sin el gato.
//   'interior': LA CASA POR DENTRO, de noche. Cámara 'general': la cocina en corte, a la izquierda (fregadero bajo la
//     ventana con la luna y el molino, el grifo que gotea, nevera redondeada de los cincuenta con la radio encima,
//     cocina de esmalte con la tetera que humea, mesa de formica con su silla, una lámpara colgada que se mece y da un
//     cono cálido), en la pared la FOTO ENMARCADA de una pareja bailando (x 120, y 46: sepia, dos siluetas) y el reloj de
//     péndulo (x 152, y 32–60), el suelo de linóleo a cuadros, y a la derecha la escalera que sube al rellano de arriba
//     con la PUERTA DEL CHICO entornada (raya de luz que tiembla, x 263, y 31–56) y el gato dormido en un peldaño.
//     La mesa: tablero x 125–183, y 133–141 (con sal, pimienta, dos tazas y una carta), la silla de su izquierda en
//     x 117–132; la lámpara cuelga de x 158. Suelo y 152, libre x 30–200 (los dos que discuten en voz baja, a los lados de
//     la mesa: R.actor en x ≈ 98 y x ≈ 190, en r.actores).
//     o.luz 'noche' (solo en la cámara 'general'): la casa de noche cerrada: todo se hunde en un azul hondo salvo lo que
//     alumbra la lámpara de la mesa (su pantalla encendida con un halo cálido grande que respira y el charco de luz en la
//     mesa y el suelo), la raya de luz del cuarto del chico en el rellano y el haz de luna que entra por la ventana con su
//     polvo; las esquinas, en sombra profunda. Sin o.luz, la luz de siempre (la cocina con la lámpara, más clara).
//     Cámara 'desvan': el desván bajo las vigas del tejado, de noche, visto a lo largo (perspectiva de verdad: tablas
//     del suelo, cabios, la cumbrera y las rendijas por donde se cuelan estrellas), con la luz de la luna por el ventanuco
//     redondo del fondo (x 160, y 74) que cae en un haz con polvo sobre el centro: baúles, una maleta de los cuarenta, un
//     caballito de madera, la lámpara de pie tapada con una sábana, cajas, telarañas, y en el centro un bulto redondo
//     ENVUELTO EN UNA MANTA de cuadros (x 160, y 130, el escudo; o.manta 0–1: la manta se abre por una esquina y asoma
//     el borde del escudo, rojo y plata con un brillo que recorre el canto); suelo y 156, libre x 60–260.
// casaDelante (mismas opciones): en 'jardin' general, la tabla del columpio y el final de sus cuerdas (para que el chico
// quede sentado), hierba alta y flores en las esquinas de abajo que se mecen, y un trozo de la valla de delante abajo a
// la izquierda; en 'porche', los postes y la barandilla de delante en las dos esquinas (x < 40 y x > 290); en
// 'interior' general, el respaldo de una silla abajo a la izquierda; en 'desvan', la viga baja inclinada de la
// izquierda y el polvo que flota. LLAMA A casaDelante DESPUÉS DE LOS ACTORES.
// Devuelve { encuadre, camara, suelo, libre: [x0, x1], ... }: en 'jardin' general también porche (y de los pies), puerta
// [x0, y0, x1, y1], columpio { x, y, actor: [x, pies] } (dónde sentar al chico en este fotograma), destello [x, y] y
// nave [x, y] (dónde está); en 'porche', hueco [x0, y0, x1, y1] (lo libre del hueco de la puerta en este fotograma),
// timbre [x, y], farol [x, y] y ventana [x0, y0, x1, y1]; en 'interior', mesa [x0, y, x1], foto [x, y], puertaChico
// [x, y0, y1] y actores [x1, x2]; en 'desvan', escudo [x, y] y ventanuco [x, y].
export function casa(R, t, o = {}) {
  const enc = o.encuadre === 'interior' ? 'interior' : 'jardin';
  if (enc === 'jardin') return o.camara === 'porche' ? a_porche(R, t, o) : a_jardin(R, t, o);
  return o.camara === 'desvan' ? a_desvan(R, t, o) : a_cocina(R, t, o);
}
export function casaDelante(R, t, o = {}) {
  const enc = o.encuadre === 'interior' ? 'interior' : 'jardin';
  if (enc === 'jardin') return o.camara === 'porche' ? a_porcheDelante(R, t, o) : a_jardinDelante(R, t, o);
  return o.camara === 'desvan' ? a_desvanDelante(R, t, o) : a_cocinaDelante(R, t, o);
}
// ── C · El vestíbulo de la torre de los Nuevos Vengadores ──────────────────────────────────────────────────────────
// NUESTRA (nada de la torre de las películas): una torre de cristal y acero en Nueva York, de día. o.encuadre 'vestibulo'
// (único). Lo fijo va en búferes (la calle, el interior); encima, lo vivo.
// Cámara 'general' (por omisión): el vestíbulo de doble altura.
//   · Al fondo, el MURO CORTINA (x 0–203, y 18–131: parteluces en x 64, 98, 132 y 166, travesaño y 68–70, peana y 127–131)
//     y detrás, recortada al cristal (velo azulado y un brillo ancho que lo recorre), la calle de Nueva York: el cielo
//     tramado con nubes de tres tonos a tres velocidades y palomas, la bruma de rascacielos del fondo, la manzana de
//     enfrente (ladrillo con escaleras de incendios, piedra caliza con cornisa, una torre de cristal, piedra rojiza;
//     depósitos de agua de madera en los tejados, ventanas encendidas, aparatos de aire, tiendas con toldos de rayas y
//     rótulos de barras SIN letras), la acera de enfrente con peatones (y 107), la calzada con taxis amarillos, un coche,
//     una furgoneta y un autobús que pasan en los dos sentidos (ruedas en y 116 y 121), vapor de una alcantarilla
//     (x 122) y nuestra acera (y 124–131) con boca de riego, farola, papelera, buzón, peatones, un perro y palomas.
//   · Dentro: el techo con sus luces (y 0–17); la PUERTA GIRATORIA (x 20–64, centro 42, y 60–131) con cuatro hojas que
//     giran y una señora que sale cada 22 s, va al mostrador y vuelve; un GUARDIA pequeño a su izquierda (x 4–10, pies
//     141) con la luz de la radio; dos PALMERAS en maceta (x 81 y x 207) que se mecen con el aire; un BANCO de cuero
//     (x 96–130, asiento y 130) con un señor que lee el periódico (barras) y pasa la hoja; la ENTREPLANTA (losa x 124–297,
//     y 61–68; barandilla de cristal y 49–60) con gente que pasea; la ESCALERA MECÁNICA (de x 136, y 64 a x 194, y 122;
//     pie x 194–204, y 122–132) con los peldaños que corren y gente que sube y baja; la pared de travertino (x 212–319)
//     con dos cuadros abstractos arriba (x 218–270, y 24–42); el EMBLEMA (un anillo de acero con una estrella de luz, sin
//     letras, centro x 253, y 94, r 14, sobre un panel de granito x 228–278, y 76–112) con una luz que lo recorre; el
//     MOSTRADOR curvo de recepción (x 214–292: canto y 117 en los extremos a 120 en el centro, frente de listones de
//     nogal con tira de luz, pie y 141 a 146) con la recepcionista (x 262), su monitor que cambia (x 236–247, y 104–112),
//     un timbre y un jarrón con flores; y el ASCENSOR DE CRISTAL (cabina x 300–314, 22 de alto) que sube y baja por sus
//     guías (x 298–316) entre el suelo (pies y 131) y la entreplanta (pies y 68). Suelo de mármol en perspectiva con
//     vetas y juntas, el reflejo del ventanal y del mostrador, y las manchas de sol con la sombra de los parteluces.
//   Suelo y 156, libre x 70–200 (el abrazo de Steve y Bucky; la joven rubia mirando). o.gente false quita la gente de
//   fondo de dentro (la de la calle sigue).
// Cámara 'ascensor': las tres puertas de los ascensores de cerca (centros x 70, 160 y 250; hueco x c±18, y 94–149) con
//   marco de acero, puertas de acero cepillado con un brillo que pasa, y encima de cada una su indicador de planta
//   (y 81–90: R.numero en ámbar que cambia y la flecha); dos pilastras de listones de nogal (x 100–130 y 190–220) con su
//   aplique de luz y la botonera; la pared de mármol con vetas casadas, un cuadro a la izquierda (x 8–40, y 40–68), un
//   ficus en maceta a la derecha (x 300, pies 150) que se mece, y un robot aspirador que cruza el suelo despacio. o.abre
//   (0, 1, 2 o null): las puertas de ese ascensor se abren (o.apertura 0–1, por omisión 1) y dejan ver la cabina
//   iluminada (madera, espejo, pasamanos) con su luz derramada en el suelo; su indicador marca 1 con la flecha encendida.
//   La escena pone a quien sale en el hueco (pies y 150–152). Suelo y 152, libre x 30–290.
// vestibuloDelante (mismas opciones, LLAMAR DESPUÉS DE LOS ACTORES): en 'general', la barandilla baja de cristal de
// delante en las dos esquinas de abajo (x 0–58 y x 262–319, pasamanos en y 150 a 152; con su brillo), sin tocar x 70–200;
// en 'ascensor', el canto del banco de cuero y nogal abajo a la izquierda (x 0–96, y 162–179).
// Devuelve { encuadre, camara, suelo, libre, ... } con la geometría (puerta, mostrador, emblema, ascensor, escalera…).
export function vestibulo(R, t, o = {}) {
  if ((o.camara || 'general') === 'ascensor') return c_veAscensor(R, t, o);
  const m = c_vpMapa(R);
  R.copiar(c_vpFijo(R, 've_ext', (b, mm) => { mm.veCielo = new Uint8Array(320 * 180); c_veExterior(R, mm.veCielo); }));
  c_veCalleViva(R, t, m.veCielo);
  // el cristal: un velo azulado y un brillo ancho que lo cruza despacio en diagonal
  const BR = (t * 7) % 180;
  c_vpVelo(R, 0, 18, 203, 131, c_VE.velo, (x, y) => { const s = ((x + (131 - y) * 0.5 - BR) % 180 + 180) % 180; return s < 9 ? 0.3 : s < 13 ? (c_vpBy(x, y) < 0.5 ? 0.24 : 0.12) : 0.12; });
  c_vpPegar(R, c_vpFijo(R, 've_in', () => c_veInterior(R)));
  c_veVida(R, t, o);
  return { encuadre: 'vestibulo', camara: 'general', suelo: 156, libre: [70, 200], ventanal: [0, 18, 203, 131], puerta: { x0: 20, x1: 64, cx: 42, pie: 134 },
    mostrador: { x0: 214, x1: 292, canto: 117, pie: 146, recepcionista: [262, 116] }, emblema: [253, 94], ascensor: { x0: 300, x1: 314, pieBajo: 131, pieAlto: 68 },
    escalera: [[136, 64], [194, 122]], banco: [96, 130, 130], palmeras: [81, 207], entreplanta: [124, 297, 61] };
}
// vestibuloDelante: la barandilla baja de cristal de las esquinas (general) o el canto del banco (ascensor)
export function vestibuloDelante(R, t, o = {}) {
  const V = c_VE;
  if ((o.camara || 'general') === 'ascensor') {
    // el banco: cojín de cuero capitoné, el canto redondo, y el bastidor de nogal
    for (let y = 162; y <= 179; y++) for (let x = 0; x <= 96; x++) {
      const fin = 96 - Math.max(0, (y - 166) * 0.2); if (x > fin) continue;
      let c;
      if (y <= 167) { c = y === 162 ? V.cueroL : V.cuero; if ((x % 12 === 6 && y === 164) || (x % 12 === 0 && y === 166)) c = V.boton; else if ((x % 12 === 5 || x % 12 === 7) && y === 164) c = V.cueroS; }
      else if (y <= 170) c = y === 168 ? V.cueroL : V.cueroS;
      else { const sl = x % 4; c = sl === 0 ? V.nogalS : sl === 3 ? V.nogalL : V.nogal; if (y === 171) c = V.nogalL; }
      if (x >= fin - 1) c = V.cueroS;
      R.pset(x, y, c);
    }
    return { banco: [0, 96, 162] };
  }
  // la barandilla de cristal: el velo, un brillo que pasa, los postes de acero y el pasamanos (esquinas de abajo)
  const BR = ((t * 18) % 160);
  for (const [a, b] of [[0, 58], [262, 319]]) {
    c_vpVelo(R, a, 153, b, 179, V.velo, (x, y) => { const s = ((x + (179 - y) * 0.7 - BR) % 160 + 160) % 160; return s < 5 ? 0.45 : 0.16; });
    R.rect(a, 150, b, 151, V.acero); R.rect(a, 150, b, 150, V.aceroL); R.rect(a, 152, b, 152, V.aceroS);
    for (let x = a + 6; x < b; x += 26) { R.rect(x, 152, x + 1, 179, V.aceroS); R.rect(x, 152, x, 179, V.aceroL); }
  }
  return { barandilla: [[0, 58], [262, 319], 150] };
}
// ── D · Los reinos: la aldea nórdica y Talokan ─────────────────────────────────────────────────────────────────────
// NUESTROS (nada de las películas): un pueblo de pescadores del norte y una playa del Caribe mexicano y su reino bajo el mar.
// Lo fijo de cada cámara va en un búfer (d_fijo); encima, lo vivo. Ningún encuadre lleva letras.
// o.encuadre:
//   'aldea' (por omisión): UNA ALDEA NÓRDICA JUNTO AL FIORDO, al atardecer frío.
//     Cámara 'general': la aldea desde el camino. Cielo tramado frío (violeta a melocotón) con cirros, nubes de tres tonos
//     a tres velocidades y gaviotas; el sol bajo (168, 75) asomando entre los picos nevados del otro lado (caras de luz y
//     de sombra, canales, bruma), laderas de pinos a los lados con casitas y una iglesia blanca (x 284–294, y 58–80); el
//     fiordo (horizonte y 92) refleja los montes, tiembla y destella, con el camino del sol y una barca de vela cuadrada
//     que lo cruza. En la orilla (y ≈ 114–120): el muelle de la izquierda (x 0–96, tablazón y 111) con dos barcas que se
//     mecen y un pescador que tira del cabo, el cobertizo (x 92–123), tres casas de tablas (roja x 128–164, ocre
//     x 170–209, azul x 212–246; bases y 126/131/127) con tejado de turba, ventanas con luz que parpadea y humo en las
//     chimeneas, la leña, la banderola que ondea (mástil x 160), la ropa tendida, cabras (una en el tejado azul), el niño
//     que corre por la senda (y 140) con su perro, una vecina, el secadero de bacalao (x 249–315), la valla de estacas
//     (x 0–64 y 248–320, y 138–149) y, abajo, el camino de tierra de lado a lado (y 149–168) con roderas, piedras, un
//     charco (x 254–282), el carro de mano con un barril (x 290–312) y gallinas que picotean (x 252–280, y 170).
//     Suelo y 158 (pies en el camino), libre x 60–240.
//     Cámara 'muelle': el muelle de cerca. Detrás, la pared de montaña con nieve y estratos, la cascada que cae
//     (x 99, y ≈ 60–100), una granja diminuta en una repisa (x 196) y la franja de pinos; el fiordo (y 100–140) con una
//     barca lejana. La barca roja amarrada detrás del muelle (x 70–166, flotación y 136) con su cabo al noray (x 64), el
//     tendedero de redes que se ondula (x 8–57, y 92–146), el farol que parpadea con una gaviota posada (x 182–190,
//     y 100–114), la caja de pescado (x 160–176), los barriles (x 189–212), la nasa (x 220–231) y el cobertizo de las
//     barcas (x 228–316, la puerta abierta x 246–292, y 116–146, con un bote, remos y un farol dentro). La tablazón va de
//     y 138 a 156 (viga y 157–159) y bajo ella, los pilotes y el agua. Suelo y 150, libre x 40–260.
//     o.rayos 0–1 (en las dos cámaras): el cielo se cierra (nubarrones que giran), todo oscurece y caen rayos DORADOS que
//     se clavan alrededor de o.rayosEn [x, y] (por omisión [160, 120] en 'general' y [150, 112] en 'muelle'; ponlo en los
//     pies de quien los llama, p. ej. [160, 132] o [150, 140]), con halo que late, luz dorada en el suelo y fogonazos que
//     tiñen el plano; reinosDelante añade las chispas y los arcos por delante del personaje.
//   'playa': UNA PLAYA AL ATARDECER (el Caribe mexicano). Cámara 'general': cielo tramado de violeta a oro con cirros
//     rosas, nubes encendidas por debajo, bandas bajas y una fila de pelícanos; el sol (204, 80) sobre el horizonte
//     (y 86) con su camino de destellos; a la izquierda un cabo de selva a contraluz con unas ruinas escalonadas nuestras
//     (x 20–42) y la palmera inclinada (tronco de x 18, y 180 a x 58, y 40) cuyas hojas se mecen; a la derecha, rocas
//     (x 226–320, y 84–152) con espuma y golpes de mar que saltan. El mar vivo: olas de fondo, dos rompientes que avanzan
//     y se deshacen, la resaca que sube y baja (orilla y ≈ 142–150) y deja la arena mojada; un velero lejano; en la arena,
//     huellas, conchas, una estrella de mar (228, 172), la línea de sargazo (y ≈ 154), un coco (74, 170), un cayuco varado
//     (x 262–306, y 160–169), correlimos que corren tras la resaca y un cangrejo que cruza (y 172). Suelo y 156, libre
//     x 60–250. o.sale 0–1 y o.x (40–220): alguien sale del agua con los pies en y 138 en o.x (el sprite de 15 px de
//     ancho empieza en o.x): reinosDelante repinta el agua por delante (con 0 lo cubre entero; con 1 solo los pies), con
//     la línea de agua, espuma, anillos que se abren y gotas que caen. Ojo: entre x 180 y 225 está el camino del sol.
//     Cámara 'talokan': BAJO EL MAR, la ciudad de Talokan NUESTRA. Agua en degradado con un sol de luz azul (150, 40) y
//     rayos de luz en abanico que tiemblan; la ciudad lejana en la bruma con luces; el palacio de la izquierda (x 8–84:
//     pilares, friso de greca, crestería), la torre de la derecha (x 240–316, templo con arco falso, y 61–95) y la gran
//     pirámide del centro (x 90–242, base y 147, seis cuerpos en talud con tableros de greca escalonada, jade y oro, sin
//     glifos), con su escalinata de alfardas doradas (x 154–178), dos cabezas de serpiente geométricas al pie y el templo
//     de arriba (x 148–184, y 47–81) con la puerta de luz que late (166, 74). Farolas de orbes vivos (x 100 y 232, y 120),
//     corales, algas que se mecen, burbujas, nieve marina, un banco de peces que gira (x 176–244, y 60–90), otro lejano,
//     una manta, dos medusas y gente de Talokan que nada a media agua (y 96–118). La plaza de losas con cáusticas que se
//     mueven (y 147–180). Suelo y 158, libre x 60–260 (también vale o.encuadre 'talokan').
// reinosDelante (mismas opciones): en 'aldea' general, matas de brezo que se mecen (x 0–56, y 162–180) y una barca varada
// con su remo (x 258–320, y 157–180); en 'muelle', un rollo de cabo (x 0–15) y la cabeza de un pilote (x 297–310), los dos
// por debajo de y 160; con o.rayos, las chispas; en 'playa', el agua de quien sale (o.sale) y sargazo, hierba de playa y
// una concha en las esquinas de abajo; en 'talokan', algas grandes en las esquinas con burbujas. LLAMA A reinosDelante
// DESPUÉS DE LOS ACTORES.
// Devuelve { encuadre, camara, suelo, libre: [x0, x1], ... }: rayosEn, horizonte y sol (aldea); barca, cobertizo y farol
// (muelle); horizonte, sol, orilla, salidaY y salida [x, y] (playa; reinosDelante devuelve también agua, la y de la línea
// de agua); sol, piramide, puertaTemplo, escalinata y farolas (talokan).
export function reinos(R, t, o = {}) {
  const enc = o.encuadre === 'playa' || o.encuadre === 'talokan' ? 'playa' : 'aldea';
  const cam = o.encuadre === 'talokan' || o.camara === 'talokan' ? 'talokan' : o.camara === 'muelle' && enc === 'aldea' ? 'muelle' : 'general';
  if (enc === 'aldea') return cam === 'muelle' ? d_muelle(R, t, o) : d_aldea(R, t, o);
  return cam === 'talokan' ? d_talokan(R, t, o) : d_playa(R, t, o);
}
export function reinosDelante(R, t, o = {}) {
  const enc = o.encuadre === 'playa' || o.encuadre === 'talokan' ? 'playa' : 'aldea';
  const cam = o.encuadre === 'talokan' || o.camara === 'talokan' ? 'talokan' : o.camara === 'muelle' && enc === 'aldea' ? 'muelle' : 'general';
  if (enc === 'aldea') { if (cam === 'muelle') d_muelleDelante(R, t, o); else d_aldeaDelante(R, t, o); const f = d_lim(o.rayos ?? 0); if (f > 0) d_chispas(R, t, f, o.rayosEn || [160, 120]); return {}; }
  if (cam === 'talokan') { d_talokanDelante(R, t, o); return {}; }
  return d_playaDelante(R, t, o);
}
// ── F · La escuela: el aula y la sala de maquillaje del rodaje ─────────────────────────────────────────────────────
// Lo fijo de cada encuadre va en un búfer (R.nuevo) que se copia entero; encima, lo vivo. Sin letras: las hojas, los
// libros y los carteles son barras, manchas y pictogramas; en la pizarra, dibujos de tiza y números.
// o.encuadre:
//   'aula' (por omisión): UN AULA DE LA ESCUELA DE LA MANSIÓN, de mañana. Techo de escayola con su cornisa de dentículos,
//     papel pintado crema de rayas y rombos, friso de cuarterones de roble con su moldura, suelo de parquet en
//     perspectiva con sus juntas y vetas y una alfombra persa en el centro. Cámara 'general': dos VENTANALES de guillotina
//     con cortinas granates que se mecen (A: hueco x 8–46, y 18–94; B: hueco x 236–268, y 22–94) por los que se ve el
//     jardín de la mansión (cielo tramado con nubes de tres tonos a tres velocidades, el ala de piedra de la casa, los
//     robles que se mecen, el césped segado a franjas, el seto, alumnos que cruzan y pájaros); por ellos entra la luz en
//     haces con motas que se apagan un poco cuando pasa una nube y pinta en el parquet la cruz del ventanal. La PIZARRA
//     verde con su marco de roble y el estuche del mapa enrollado (x 96–224, y 28–94; repisa de tizas y 90–94) con dibujos
//     de tiza sin letras: un átomo, una flecha, una doble hélice con un peldaño rosa (la mutación), otra flecha y una
//     cabecita que emite ondas, con los números 1 2 3 debajo. El PÓSTER enmarcado (x 58–92, y 30–74) con la silueta de una
//     cabeza calva de perfil y ondas que laten. La MESA DEL PROFESOR (x 192–234, tablero y 108) con el GLOBO TERRÁQUEO que
//     gira (x 222, y 99), la manzana, los libros y el bote de lápices. La ESTANTERÍA (x 282–316, y 50–132; por debajo de
//     la zona de Atom) con libros sin letras, un microscopio y una copa. Un radiador de hierro bajo el ventanal A. Los
//     PUPITRES en tres filas a los lados (pies de la fila 1 en y 140, de la 2 en y 155, de la 3 en y 171; ninguno entre
//     x 100 y 220) con alumnos pequeños DE ESPALDAS (12 px; pelo y jersey de colores): uno levanta la mano a ratos, dos se
//     pasan una nota, otros giran la cabeza y se rascan. El profesor va delante de la pizarra en su silla de ruedas, sobre
//     la alfombra: R.actor a x 150, pies 150 (la silla, PIEZAS_DO.silla a x 152). Suelo y 150, libre x 100–220.
//     Cámara 'pizarra': la pizarra de cerca (marco x 16–272, y 22–138; superficie x 20–268, y 26–134) con los dibujos en
//     grande (átomo con sus electrones, la hélice con la mutación y sus destellos, la cabecita con ondas, flechas y los
//     números 1 2 3), los borrones de borrador y el polvo de tiza; la repisa (y 134–140) con tizas de colores y el
//     borrador (x 228–246); a la izquierda la cortina y el haz de sol con la sombra moteada de las hojas, que se mueve; a
//     la derecha el corcho con dibujos de niños a cera y el sacapuntas. Suelo y 156, libre x 60–260 (quien escribe, de
//     pie junto a la pizarra: su mano llega a y ≈ 125–134).
//     o.tiza (0–1, por omisión 1): cuánto está dibujado en la pizarra (por orden: átomo, flecha, hélice, flecha, cabecita
//     y números), para que se dibuje mientras se habla. o.ondas (por omisión true): las ondas del póster y de la cabecita
//     de tiza laten.
//   'maquillaje': LA SALA DE MAQUILLAJE DE UN RODAJE, de ladrillo pintado de crema con su mortero, techo oscuro de
//     placas, suelo de baldosas en damero en perspectiva con rozaduras y el reflejo de las bombillas. Cámara 'general': la
//     puerta del camerino con su estrella dorada y un ventanuco por el que pasa gente del rodaje (x 4–30, y 40–134); el
//     PERCHERO con el vestuario en fundas que se mecen (x 34–72); dos TOCADORES con el espejo enmarcado de BOMBILLAS (una
//     parpadea a ratos; marcos x 70–140 y 180–250, y 46–100) que reflejan la sala de enfrente (techo con focos, ladrillo, la
//     puerta iluminada, el perchero, una lámpara, el damero) con brillos que se deslizan; la encimera (y 104–108) con brochas
//     en su bote, botes, polvos, paletas de sombras, una esponja, laca, el bote de pintura azul, la hoja de plantillas de
//     los tatuajes, dos CABEZAS DE PORESPÁN con peluca (roja y negra azulada) y una taza de café que humea; los dos
//     SILLONES de maquillaje de cuero negro, de frente (respaldo y reposacabezas detrás de quien se sienta; x 105 y 215 son
//     su centro, el asiento en y ≈ 140: quien se sienta, R.actor a x 98 / 208, pies 150); el corcho con la hoja de rodaje
//     sin letras (x 252–274), el monitor de plató que cambia de imagen (x 284–314, y 54–74) y el secador de casco
//     (x 280–306). EL RELOJ DE PARED grande (centro x 160, y 40, radio 17, entre los dos espejos), con números 12 3 6 9, aguja larga, corta y
//     segundero. o.reloj: número de vueltas de la aguja larga desde el comienzo del plano (la escena lo anima: el gag 7;
//     la corta da 1/12); por omisión el reloj anda a su paso. o.prisa (0–1): la estela de la aguja larga y las rayas de
//     movimiento alrededor del aro, para cuando el reloj se acelera. Suelo y 150, libre x 60–260.
//     Cámara 'espejo': el tocador de cerca: el espejo grande con su marco de bombillas (x 34–268, y 22–122; el cristal,
//     x 41–261, y 31–115) que refleja la sala de enfrente (la puerta iluminada con gente que pasa, el otro tocador con
//     su marco de bombillas y su sillón vacío, el perchero y una lámpara, con brillos que se deslizan); delante, el sillón de cuero (centro x 160, asiento y 146: quien se sienta,
//     R.actor a x 153, pies 156; el reposacabezas asoma por encima de la cabeza); la encimera (y 122–127) con los botes,
//     las brochas, la paleta, la plantilla de tatuajes y la taza que humea; la balda de toallas a la izquierda y EL RELOJ
//     en la pared de la derecha (centro x 296, y 80, radio 14; o.reloj y o.prisa igual que en 'general'). Suelo y 156,
//     libre x 60–260. o.reflejo [x0, y0, x1, y1]: es el hueco del cristal, por si la escena quiere pintar dentro (con
//     R.recorte).
// escuelaDelante: en 'aula' general, el pupitre de delante (abajo a la izquierda, x 0–70, y 158–180) con un cuaderno
// abierto, un lápiz, una regla y una goma; en 'aula' 'pizarra', nada. En 'maquillaje' general, los brazos de los dos
// sillones (por delante de quien se sienta), el sillón de delante visto por detrás, con una toalla (abajo a la izquierda,
// x 10–50, y 130–180) y el carrito de maquillaje con brochas, paleta y laca (abajo a la derecha, x 262–312); en 'espejo', los brazos
// del sillón y la esquina del carrito (abajo a la derecha). LLAMA A escuelaDelante DESPUÉS DE LOS ACTORES.
// Devuelve { encuadre, camara, suelo, libre: [x0, x1], ... }: en 'aula' general, pizarra, xavier, filas, ventanas,
// mesa y globo; en 'pizarra', pizarra, repisa y borrador; en 'maquillaje', sillones, reloj, espejos y puerta; en
// 'espejo', sillon, reloj, reflejo y encimera.
export function escuela(R, t, o = {}) {
  const enc = o.encuadre || 'aula', cam = o.camara || 'general';
  if (enc === 'maquillaje') return cam === 'espejo' ? f_esEspejo(R, t, o) : f_esMaquillaje(R, t, o);
  return cam === 'pizarra' ? f_esPizarra(R, t, o) : f_esAula(R, t, o);
}
export function escuelaDelante(R, t, o = {}) {
  const enc = o.encuadre || 'aula', cam = o.camara || 'general';
  if (enc === 'maquillaje') {
    if (cam === 'espejo') { f_esBrazos(R, 160, 146); f_esCarrito(R, 300, 180, t, true); }
    else { for (const x of [105, 215]) f_esBrazos(R, x, 140); f_esSillonEspalda(R, 30, 130); f_esCarrito(R, 287, 180, t); }
    return {};
  }
  if (cam !== 'pizarra') f_esPupitreDelante(R, t);
  return {};
}
// ── G · Los sitios reales de las pausas ───────────────────────────────────────────────────────────────────────────
// Las pausas «fíjate» del canon del 43 van en gris azulado (AT.pausa); estos son los sitios de verdad de cada una, a
// color y sin letras. Atom actúa delante al doble (AT.atom(R, x, suelo, t, { s: 2 })): cada encuadre deja su sitio.
// Lo fijo de cada cámara se pinta una vez en un búfer (g1_capa); encima, lo vivo. Devuelve { encuadre, camara, suelo,
// libre: [x0, x1], … } con las posiciones de lo que se toca (abajo, por encuadre).
// o.encuadre:
//   'galileo' (por omisión): EL ESTUDIO DE GALILEO EN ARCETRI, 1638. Cámara 'general': techo de tablas y vigas de
//     castaño, pared de yeso con manchas, grietas y un desconchón con ladrillo, zócalo pintado y suelo de cotto en
//     perspectiva; la ventana de pietra serena (x 48–93, y 40–99) con las contraventanas abiertas y la Toscana (cielo con
//     nubes a tres velocidades, golondrinas, montes con la cúpula de Florencia, olivos en hileras, cipreses, una villa,
//     muro y viñas), la albahaca y un gato al sol en el alféizar, y su haz de luz en el suelo con motas; el telescopio
//     de cuero apoyado (x 124–147, y 54–150); la balda con libros, tarro, reloj de arena y planos; un mapa enmarcado
//     (x 256–300, y 52–90); la mesa de nogal (tablero y 130–134, x 86–200) con el libro abierto, libros apilados, el
//     tintero con la pluma que se mece y la vela que tiembla (x 172); el caballete (x 200–254, lámina y 66–116) con o.lamina
//     true: los dos cubos (uno de lado doble) y el hueso fino junto al grueso (sin ella, dibujos de la Luna); el arcón
//     (x 272–319, tapa y 126) con libros y la esfera armilar que gira; una cesta con rollos. Suelo y 156, libre x 40–290.
//     Cámara 'mesa': el tablero de cerca (y 104–166) con el libro grande (la viga empotrada con su peso y los dos huesos),
//     el tintero, la pluma, la vela grande (x 250), la esfera armilar (x 290, y 104), compás, lente, salvadera, papeles con
//     lunas; detrás, la ventana (x 0–55) y la LÁMINA grande de la pared (x 118–246, y 23–96: los cubos y los huesos con
//     o.lamina; si no, la Luna en seis fases) y el telescopio. Suelo y 162 (de pie sobre el tablero), libre x 10–96.
//   'sendero': UN SENDERO DE HORMIGAS A RAS DE SUELO. Cámara 'general': cielo con nubes y pájaros, árboles y prado
//     desenfocados con manchas de luz y flores, hierbas gigantes que se mecen, un trébol, la GOTA DE ROCÍO (x 214, y 70)
//     que guiña, la tierra con granos y piedrecitas, ramitas, una hoja seca, el HORMIGUERO (x 300, y 154), la FILA de
//     cortadoras con sus trozos de hoja (alguna de pétalo, una con la obrera diminuta montada; pies y 157–158, van a la
//     derecha; o.hormigas multiplica su velocidad) y las que vuelven sin carga más atrás. o.vaca: 'lejos' (por omisión,
//     desenfocada, pace y mueve la cola) o 'cerca': LA CARA DE LA VACA de frente (centro x 226, y 90) que baja a pacer
//     y llena media pantalla (orejas, ojos que parpadean, morro con ollares que respiran, aliento, hierba en la boca);
//     o.lengua 0–1: la lengua sale de la boca (x ≈ 226, y ≈ 158) hacia la izquierda por el suelo hasta x 150 y la punta
//     se enrosca: devuelve lenguaPunta [x, y] (los pies de quien sube en ella). Suelo y 160, libre x 40–260.
//     Cámara 'hormiga': una cortadora a escala grande (x 96, pies y 164, la hoja con sus nervios y la obrera montada)
//     que anda en su sitio mientras el suelo corre, briznas y fondo muy desenfocado. Suelo y 168, libre x 190–300.
//   'duke': EL LABORATORIO DE MICROONDAS DE 2006. Cámara 'general': techo de placas, pared de bloques pintados, la
//     puerta con ventanilla (x 4–24; por el pasillo pasa gente), la pizarra con ondas (x 35–125, y 31–83), un póster
//     del espectro y el reloj; el banco negro (tablero y 118, x 30–238) con las DOS PLACAS PARALELAS (x 60–144, y 100–117,
//     en el hueco asoman los anillos de cobre), la espuma azul, la BOCINA de cobre (x 34–52) y los coaxiales; la repisa
//     (x 152–236, y 99) con el osciloscopio y el analizador (trazas que corren, cifras), el portátil con el campo que se
//     mueve (x 198–218, y 102–117); la estantería (x 232–314, y 46–131) con espuma, carretes, cajas y un generador; suelo
//     de vinilo. Suelo y 156, libre x 40–260. Cámara 'ondas' (la que explica): desde arriba, la placa con tornillos y
//     espuma alrededor, la bocina a la izquierda (x 0–18), los ANILLOS de fibra con sus piezas de cobre (centro 140, 96,
//     radio 56) y el CILINDRO de cobre (radio 20); las ondas, líneas onduladas de colores con sus crestas que corren,
//     vienen de la izquierda, rodean el cilindro como el agua una piedra y se juntan detrás; o.ondas 0–1 el avance del
//     frente; o.sinCapa true: sin anillos, las ondas chocan, rebotan en arcos y dejan sombra detrás. Suelo y 174, libre
//     x 232–312.
//   'iman': EL LABORATORIO DEL GRAN IMÁN DE 1997. Cámara 'general': nave con celosías, paneles y lámparas con su cono,
//     bandejas de cables y las tuberías azul y verde; el IMÁN (cilindro de acero azul, x 112–228, y 46–154, bridas
//     atornilladas, la boca del agujero arriba en (170, 46) con su vaho, plataforma con barandilla y escalerilla x 232–243),
//     tubos de agua con su mirilla, barras de cobre, avisos (herradura, marcapasos tachado), la línea amarilla y negra en
//     el suelo; el armario de control (x 10–74, y 58–150) con el monitor del campo (16), medidores de aguja y pilotos; la
//     entreplanta (y 72–88, por ella pasa un técnico) y la mesa con el ordenador de 1997 (x 258–312). o.flota 0–1: la boca
//     se ilumina y el campo dibuja arcos punteados. Suelo y 158, libre x 30–104 y 246–300. Cámara 'tubo': el imán cortado
//     como una maqueta: las pilas de discos de cobre con el agua que baja (x 10–96 y 224–310), el forro y el AGUJERO por
//     dentro (x 104–216, y 26–160) con el aro de luz en la boca y el portamuestras abajo; o.flota: líneas del campo que
//     suben, gotitas de agua y motas que flotan (la escena pinta la rana y a Atom). Suelo y 166, libre x 108–212.
//   'tibet': LA ESTACIÓN DE NGARI EN EL TÍBET, de noche. Cámara 'general': cielo con estrellas que titilan, la Vía Láctea,
//     una fugaz de vez en cuando, la luna (300, 60), dos cordilleras nevadas, la loma pelada con nieve y piedras, el
//     camino; la estación (x 160–262, y 96–126) con ventanas encendidas, la CÚPULA (centro 194, 96) que se abre (o.abre
//     0–1, abierta por omisión) con el telescopio, otra cúpula pequeña, el mástil con su luz roja, banderas de oración que
//     ondean y nieve que vuela. El SATÉLITE cruza de izquierda a derecha (o.sat 0–1: de x 30 a 266, arco y 36–62) y con
//     o.haz true el HAZ verde azulado sube de la cúpula (196, 84) y lo sigue, con pulsos. Suelo y 160, libre x 20–300.
//     Cámara 'cielo': el satélite de cerca (centro ≈ 196, 78: lámina dorada, dos alas de paneles con su brillo que corre,
//     antena, piloto, el telescopio que mira abajo en (190, 98)), la Tierra curva abajo de noche con nubes, luces y la
//     capa azul y una aurora verde que ondea en el borde, y con o.haz el haz que llega desde la estación (86, 152) con sus
//     fotones; el cielo, cargado: nebulosa tramada en tres violetas con velos turquesa, la Vía Láctea con su franja de
//     polvo, la LUNA gibosa (g1_LUNA: 54, 56, r 13) con mares y cráteres, estrellas que titilan (las fuertes en cruz),
//     otra estación lejana que cruza por arriba (y 32–39) y un panel suelto que da vueltas y pasa por detrás del ala
//     izquierda. Libre x 16–100 (Atom flota).
// pausasDelante (mismas opciones), DESPUÉS DE LOS ACTORES: en 'galileo' general, infolios y un mapa enrollado abajo a la
// izquierda (x 0–44, y 157–179); en 'mesa', el canto del tablero (y 166–179). En 'sendero', briznas de delante en las
// esquinas de abajo. En 'duke' general, el carrito con el rollo de coaxial (x 0–30); en 'ondas', espuma abajo (x 0–200,
// y 170–179). En 'iman' general, el rollo de cable (x 0–60, y 152–179); en 'tubo', los cantos de la carcasa. En 'tibet'
// general, piedras y nieve en las esquinas de abajo.
export function pausas(R, t, o = {}) {
  const enc = g1_ENC[o.encuadre] ? o.encuadre : 'galileo', cam = g1_ENC[enc].camaras.includes(o.camara) ? o.camara : 'general';
  return { encuadre: enc, camara: cam, ...g1_ENC[enc].fondo(R, t, o, cam) };
}
export function pausasDelante(R, t, o = {}) {
  const enc = g1_ENC[o.encuadre] ? o.encuadre : 'galileo', cam = g1_ENC[enc].camaras.includes(o.camara) ? o.camara : 'general';
  g1_ENC[enc].delante(R, t, o, cam);
  return {};
}
// ── G · El tablón y el calendario (las dudas y el cierre) ──────────────────────────────────────────────────────────
// En el ESTUDIO DE ATOM (la paleta y la madera del estudio de hm-comun.js: ladrillo de 10 × 5 a matajunta, nogal, roble,
// latón y la luz cálida de la lámpara de noche, que se aplica en cada fotograma a todo, vivo incluido), una pared de
// cerca. Lo fijo de cada cámara va en un búfer; encima, lo vivo. Sin letras: solo números (R.numero) y el «?».
// o.encuadre:
//   'tablon' (por omisión): EL TABLÓN DE LAS DUDAS. Cámara 'general': techo de vigas (y 0–11), pared de ladrillo, zócalo
//     de nogal (y 149–156) con un enchufe y la ratonera (x 240–246: de vez en cuando asoma el ratón), suelo de tablas
//     (y 157–179) con una alfombra de trapo a rayas. El TABLÓN DE CORCHO (marco de roble x 36–276 × y 18–138; corcho
//     x 41–271 × 23–133, con grano, agujeros viejos y huellas de notas) con su REPISA (y 139–144: caja de chinchetas,
//     carrete de hilo rojo, rotuladores, goma). Arriba, DOS CARTULINAS oscuras sujetas con cinta (x 66–112 y x 186–232,
//     y 36–88): por el borde derecho de la de la izquierda asoman unas garras plateadas en un guante amarillo (salen y
//     entran), y por encima de la de la derecha dos empuñaduras de espada y por su borde izquierdo un trozo de traje rojo
//     y negro; entre ellas y a los lados, notas de papel con renglones sin letras (una con una máscara dibujada, otra
//     con una flecha), chinchetas e HILOS ROJOS que bajan a la tira. Abajo, la TIRA DE FOTOGRAMAS (película x 52–262 ×
//     y 100–131; cinco fotogramas de 32 × 20 en x 64 + 38·i, y 106–125, con sus perforaciones): o.fotogramas, lista de
//     cinco de 'bunker' (búnker de hormigón vacío con una luz verde que late), 'ruinas' (columnas rotas al ocaso y una
//     mano roja que asoma tras una roca y tamborilea), 'sanctum' (una casa de piedra con una gran ventana redonda de
//     travesaños en abanico que se llena de luz verde; o.luzVerde 0–1, sin ella late sola), 'vacio' (cola de película),
//     'cielo' (nubes que pasan y un pájaro); por omisión ['bunker', 'ruinas', 'cielo', 'vacio', 'sanctum']; con grano,
//     viñeta y rayas de película vivas. o.etiquetas 0–1: se pegan, una tras otra, dos etiquetas amarillas con un «?»
//     sobre las cartulinas (centros en (89, 72) y (209, 72)). o.sello 0–1: un sello rojo redondo con un «?» cae y se
//     estampa entre dos fotogramas (o.selloEn: el de la izquierda del par, por omisión 0: sobre el búnker y las ruinas).
//     A la derecha, la PAPELERA de rejilla (x 284–308, boca en y 140, base en el suelo 168) con papelitos arrugados;
//     o.papeles 0–1 la llena (el último papel cae dentro; por omisión 0,3). Vida: la araña que baja de la esquina del
//     tablón, el hilo suelto que se mece a la izquierda, la nota de la derecha con la esquina que se levanta con la
//     corriente, el potos de la balda de la derecha (x 284–316, y 62) que se mece, motas en la luz y la lámpara que
//     parpadea. Suelo y 168; libre x 64–282 (a la izquierda va la mesa de tablonDelante).
//     Cámara 'tira': la tira de cerca (película x −6–326 × y 56–117; fotogramas de 54 × 40 en x 9 + 62·i, y 67–106) sobre
//     el corcho, con notas e hilos, y abajo el marco del tablón y la REPISA (tabla en y 152–157) donde se pone Atom
//     (suelo 160, a escala 1 o 2); la LUPA de latón recorre la tira y aumenta lo que tiene debajo (o.lupa 0–1: del
//     fotograma 0 al 4; sin ella va y viene sola; false: sin lupa); el mango baja hacia la repisa (geo.mango: donde iría
//     la mano). El sello también aquí (o.sello, o.selloEn).
//     Cámara 'fotograma' (nueva): UN FOTOGRAMA de muy cerca (o.fotograma, por omisión el último: el 'sanctum'): el hueco
//     x 55–201 × y 34–137 con las perforaciones arriba y abajo, los vecinos cortados a los lados (o, si es el último, el
//     final de la película con su chincheta y dos notas a la derecha) y la repisa abajo (suelo 160); o.luzVerde 0–1
//     llena la ventana redonda de luz verde; o.etiqueta 0–1: se pega una etiqueta amarilla grande con «?» en la esquina
//     de abajo a la derecha del fotograma (186, 124), al alcance de Atom en la repisa.
//   'calendario': EL CALENDARIO DE DICIEMBRE en la misma pared. Cámara 'general': el calendario colgado de un clavo
//     (x 30–150 × y 25–136: una lámina de pinos nevados con una cabaña que echa humo, la franja roja con el 12, los días
//     de la semana como rayitas, el domingo en rojo, y la cuadrícula de diciembre de 2026, que empieza en martes, con
//     R.numero; o.circulos: días rodeados con rotulador rojo, por omisión [16, 17, 18]; o.trazo 0–1 los va dibujando,
//     uno tras otro; o.tachados: días tachados a lápiz, por omisión []), el rotulador que cuelga de un cordel y se mece,
//     el reloj de pared (15, 50), un póster de cine sin letras, la balda (x 160–206, tabla en y 104) con el RELOJ DE
//     ARENA grande (copia de c_relojArena a escala 2, x 176; o.arena 0–1, sin ella en bucle; o.minutos, p. ej. 151: una
//     etiqueta de cartón con ese número), libros y una guirnalda de lucecitas que titilan; la VENTANA (cristal x 218–264
//     × y 30–110) con cortinas que se mecen, la noche (estrellas, nubes de tres tonos a tres velocidades, tejados con
//     ventanas que se encienden, un murciélago) y en el cielo el PLANETA DE TROZOS que encajan, con volumen y luz verde en
//     las juntas (centro (241, 58), radio 15; o.planeta 0–1: los trozos se juntan; sin él respiran y giran despacio) y el
//     año debajo (R.numero; o.año, por omisión 2027); el radiador con el gato dormido encima; una alfombra trenzada
//     ovalada en el suelo. Suelo y 168, libre x 20–284.
//     Cámara 'dias': el calendario de cerca sobre la mesa (página x 12–262 × y 20–157, el 12 grande a la derecha de la
//     franja; celdas de 35 × 22 desde (16, 44)), los mismos círculos y tachados, el rotulador que se mece a la derecha,
//     el reloj de arena en la mesa (x 296, escala 2; o.arena, o.minutos), el bote de lápices, la taza que humea y la
//     esquina de la hoja que se levanta; la hoja con su fibra, la luz de la izquierda y las ondas de haber estado
//     enrollada, las fases de la luna impresas (5, 12, 20, 27), lo que ha apuntado la familia (sin letras: corazón en el 8,
//     rayas a lápiz en el 9 y el 29, estrella en el 12, pelota en el 14, regalo en el 22, pino en el 25; nunca en los días
//     rodeados o tachados) y el cerco de una taza en las casillas vacías. Atom de pie en la mesa: suelo y 172, libre x 24–250.
// tablonDelante (mismas opciones; solo en la cámara 'general'): en 'tablon', la esquina de la mesa de nogal (x 0–58,
// y 146–179) con la lámpara de latón (pantalla x 12–40, y 104–122) y su resplandor, papeles, un lápiz y la taza que
// humea; en 'calendario', la sansevieria en su maceta de la esquina de abajo a la derecha (x 290–319, y 125–179), que se
// mece. LLAMA A tablonDelante DESPUÉS DE LOS ACTORES.
// Devuelve { encuadre, camara, suelo, libre: [x0, x1], ... } con la geometría de cada vista (ver la ENTREGA de cada
// auxiliar g2_; en el calendario, geo.dia(d) da el centro de la celda del día d).
export function tablon(R, t, o = {}) {
  const enc = o.encuadre || 'tablon', cam = o.camara || 'general';
  if (enc === 'calendario') return cam === 'dias' ? g2_dias(R, t, o) : g2_calendarioGeneral(R, t, o);
  if (cam === 'tira') return g2_tiraCerca(R, t, o);
  if (cam === 'fotograma') return g2_fotogramaCerca(R, t, o);
  return g2_tablonGeneral(R, t, o);
}
// lo que va por delante de los personajes en la cámara 'general' (después de los actores): la esquina de la mesa con la
// lámpara en el tablón; la sansevieria en el calendario
export function tablonDelante(R, t, o = {}) {
  const enc = o.encuadre || 'tablon', cam = o.camara || 'general';
  if (cam !== 'general') return {};
  if (enc === 'calendario') g2_sansevieria(R, 306, 179, t); else g2_mesaLampara(R, t);
  return {};
}
// ── La portada del gancho (el primer plano, la miniatura) ─────────────────────────────────────────────────────────
// Tiene que leerse también reducida a 320 × 180 (lista de YouTube): fondo muy oscuro, la máscara clara en el centro con
// el resplandor verde detrás, y tres columnas de color.
// Cámara 'general' (por omisión): una TORMENTA verde oscura que gira en remolino alrededor de la máscara (un solo pase:
//   nubes de tres tonos tramados que giran más deprisa cuanto más cerca del centro, con el RESPLANDOR verde que late
//   detrás, x 160, y 78), RELÁMPAGOS cada ~2,7 s en los dos lados (x 14–100 y 214–272, por debajo de y 18: nunca en la
//   barra del año ni en la esquina de Atom) que iluminan las nubes, cuervos que dan vueltas, la cresta de los montes
//   al fondo (y ≈ 120–146) con un castillo en cada colina de los lados (x 4–30 y 292–312) y sus ventanas que tiemblan, y
//   el suelo de losas mojadas con el reflejo verde y grietas que brillan. En el centro la MÁSCARA de metal (e_mascara de
//   do-comun a escala 7, con su capucha verde: cara x 135–185, y 56–110; capucha x 118–202, y 23–127) con su franja de
//   brillo que pasa; o.mascara 0–1 la hace aparecer (sube 14 px y se revela tramada; por omisión 1); o.ojos 0–1 el brillo
//   de los ojos (por omisión late entre 0,75 y 1), con su halo y un destello horizontal. Alrededor, TRES PEANAS de basalto
//   (cornisa, sillares con juntas, banda de color, focos de hierro): izquierda x 30–110 (pies en y 138), derecha
//   x 210–290 (pies en y 138) y abajo x 110–210 (pies en y 168, la más cercana); cada una con su columna de luz de color
//   que sube (la de abajo, un halo bajo detrás de los pies) y chispas que suben dentro. o.encendido [izq, der, abajo]
//   (0–1, por omisión [1, 1, 1]) enciende foco, banda y columna. o.equipos [izq, der, abajo] (por omisión
//   ['vengadores', 'xmen', 'cuatro']): 'vengadores' azul con estrellas que titilan, 'cuatro' azul claro y blanco,
//   'xmen' amarillo y azul. SIN emblemas: en el frente de las peanas de los lados, tres glifos grabados de su equipo
//   (estrella, rombo o anillo) que se encienden con su color y laten, y la luz de la columna baña la cara de arriba.
//   La LLUVIA de la tormenta cae sesgada por detrás de la máscara y de los montes; en el suelo mojado, el reflejo de color
//   de cada columna encendida tiembla y las gotas abren anillos en los charcos. La máscara lleva sus chapas de cerca:
//   costuras, remaches, rayas de uso, mugre abajo, el filo verde de la tormenta en el canto, el fogonazo del relámpago
//   en el metal y gotas que resbalan (también en 'mascara', fuera del reflejo). Ascuas verdes y naranjas que suben.
// Cámara 'mascara': la máscara de cerca llenando el alto (escala 18, centro x 160, y 96: cara x 95–225, y 15–177; la
//   capucha llena x 53–267), la tormenta a los lados con relámpagos y ascuas, los ojos que se encienden con un halo
//   grande, la franja de brillo que barre el metal; o.reflejo true: en la mejilla izquierda, el reflejo de una ventana de
//   cuatro cristales (también vale en 'general'). o.ojos y o.mascara como arriba.
// portadaDelante (mismas opciones, DESPUÉS DE LOS ACTORES): humo bajo que se arrastra (y 164–179, sin llegar a las caras)
// y unas ascuas grandes por delante.
// Devuelve { encuadre, camara, suelo, libre, peanas: [[x, ySuelo] × 3] (izq, der, abajo), anchos: [[x0, x1] × 3],
// mascara: [x, y], ojos: [[x, y], [x, y]], equipos }.
export function portada(R, t, o = {}) {
  const cam = o.camara || 'general', gen = cam !== 'mascara';
  const cx = 160, cy = gen ? 78 : 100, s = gen ? 7 : 17, W = 3.6 * s, H = 4.5 * s;
  const ma = Math.max(0, Math.min(1, o.mascara ?? 1)), ojos = (o.ojos ?? (0.875 + 0.125 * Math.sin(t * 2.4))) * ma;
  // la tormenta (con el fogonazo del relámpago), el rayo, los cuervos
  const zonas = gen ? [[14, 100, 20, 112], [214, 272, 20, 112]] : [[8, 46, 20, 150], [274, 312, 50, 160]];
  const fl = c_poFogonazo(t);
  c_poCielo(R, t, cx, cy, (gen ? 128 : 175) * (0.55 + 0.45 * ma), fl.f);
  if (fl.f > 0) c_poRayo(R, fl.s, zonas, fl.f);
  a_poLluvia(R, t, gen);
  if (gen) {
    c_poCuervos(R, t);
    c_vpPegar(R, c_vpFijo(R, 'po_fondo', () => c_poFondo(R)), 60, 179);
    c_poVivoFondo(R, t);
  }
  const eq = o.equipos ?? ['vengadores', 'xmen', 'cuatro'], enc = o.encendido ?? [1, 1, 1];
  const PE = [[30, 110, 138, 166], [210, 290, 138, 166], [110, 210, 168, 192]];
  if (gen) PE.forEach(([x0, x1, yt], i) => c_poColumna(R, t, x0, x1, yt, c_PO_EQ[eq[i]] ?? c_PO_EQ.vengadores, enc[i] ?? 0, i));
  // la máscara (si aparece, tramada y subiendo), el halo de los ojos y el reflejo de la ventana
  const dy = Math.round((1 - ma) * 14), mo = { capucha: true, brillo: ((t * 0.35) % 1.6) - 0.3, ojos: Math.min(1, ojos) };
  if (ma >= 1) e_mascara(R, cx, cy, s, mo);
  else if (ma > 0) {
    const tmp = c_vpFijo(R, 'po_tmp', () => {}); tmp.fill(0); const prev = R.usar(tmp); e_mascara(R, cx, cy + dy, s, mo); R.usar(prev);
    const d = c_vpDestino(R); for (let i = 0; i < 57600; i++) { const v = tmp[i]; if (v !== 0 && c_vpBy(i % 320, (i / 320) | 0) < ma) d[i] = v; }
  }
  if (ma > 0) c_poTela(R, cx, cy + dy, W, H);
  const ex = Math.round(0.425 * W), ey = Math.round(cy + dy - 0.235 * H);
  if (ma > 0.5) a_poMetal(R, t, cx, cy + dy, s, fl.f, !!o.reflejo);
  if (o.reflejo && ma > 0.5) c_poReflejo(R, cx, cy + dy, W, H);
  if (ojos > 0.05) for (const sx of [-1, 1]) c_poOjo(R, cx + sx * ex, ey, gen ? 5 : 13, ojos, t);
  if (gen) {
    c_vpPegar(R, c_vpFijo(R, 'po_peanas', () => PE.forEach(([x0, x1, yt, yb], i) => c_poPeana(R, x0, x1, yt, yb, i))), 120, 179);
    PE.forEach(([x0, x1, yt, yb], i) => c_poPeanaViva(R, t, x0, x1, yt, yb, c_PO_EQ[eq[i]] ?? c_PO_EQ.vengadores, enc[i] ?? 0, i));
    const EE = eq.map((q) => c_PO_EQ[q] ?? c_PO_EQ.vengadores);
    a_poGlifos(R, t, PE, eq, EE, enc);
    a_poSuelo(R, t, PE, EE, enc);
  }
  c_poAscuas(R, t, gen ? 34 : 26, false);
  return { encuadre: 'portada', camara: cam, suelo: gen ? 166 : 180, libre: gen ? [30, 290] : [], peanas: [[70, 138], [250, 138], [160, 168]], anchos: PE.map(([a, b]) => [a, b]),
    mascara: [cx, cy], ojos: [[cx - ex, ey], [cx + ex, ey]], equipos: eq };
}
// portadaDelante: el humo bajo que se arrastra y unas ascuas grandes por delante de los equipos
export function portadaDelante(R, t, o = {}) {
  c_vpVelo(R, 0, 164, 319, 179, c_PO.humoL, (x, y) => { const f = 0.5 + 0.5 * Math.sin(x * 0.045 + t * 0.6 + Math.sin(y * 0.35 + x * 0.01 - t * 0.4) * 1.8); const v = f * (y - 164) / 15; return c_vpBy(x, y) < v * 0.9 ? 0.32 + v * 0.18 : 0; });
  c_poAscuas(R, t + 3.3, 14, true);
  return {};
}
// la paleta de la casa, a la luz del día (las otras luces salen de a_tono)
const a_P = pal({
  tablaL: '#f8f2e2', tablaJ: '#a09684', marco: '#fbf8f0', marcoS: '#cfc8b8', contra: '#3e6a4a', contraS: '#2a4a34', contraL: '#5a8a62',
  puerta: '#7a4630', puertaS: '#52301e', puertaL: '#9a6040', vidrio: '#34506a', vidrioL: '#7aa0bc', vidrioS: '#22384e',
  cortina: '#c8463a', cortinaL: '#f4ece4', cortinaS: '#8a2e28', teja: '#7a5a48', tejaS: '#54382a', tejaL: '#9a7660', tejaD: '#3e281e',
  ladrillo: '#a04a34', ladrilloS: '#6e3020', ladrilloJ: '#c8b8a0', cesped: '#5e9a3a', cespedL: '#74ae46', cespedS: '#4a802e', cespedD: '#36622a',
  diente: '#f0d040', trebol: '#f4f4e8', corteza: '#5e4434', cortezaS: '#3a2a1e', cortezaL: '#806048', cortezaD: '#2a1e16',
  hoja0: '#24481e', hoja1: '#346a2a', hoja2: '#4e8c34', hoja3: '#76b048', hoja4: '#a0cc5a', cuerda: '#d4bc8a', cuerdaS: '#8a7450',
  valla: '#f6f2e8', vallaS: '#bcb6a8', vallaD: '#8a8678', tierra: '#8a6a48', tierraS: '#6a4e34', tierraL: '#a88660', camino: '#c0b090', caminoS: '#8a7c64', caminoL: '#dccca8',
  colina0: '#8aa4a0', colina1: '#6a8a6e', bruma: '#b8ccc4', acero: '#9aa0aa', aceroS: '#5e646e', aceroL: '#d0d6de',
  gallina: '#f4ece0', gallinaS: '#c8bca8', cresta: '#d83a2a', pico: '#e8a030', hortensia: '#7a8ad8', hortensiaS: '#5a64b0', rosa: '#e888b0', rosaS: '#b05880',
  gris: '#8a9098', grisS: '#5e646c', grisL: '#b4bac2', grisD: '#3e4248', lampara: '#ffd890', lamparaL: '#fff4c8', lamparaS: '#e8a850', noche: '#141a30',
  bici: '#c83a2e', buzon: '#9aa0a8', bandRoja: '#c83a3a', bandAzul: '#2e3e7a', gato: '#7a6a5e', gatoS: '#4e443c', gatoL: '#a8988a',
  nave: '#c8d0dc', naveS: '#7a8494', naveL: '#f4f8fc', naveD: '#4a5262', cupula: '#8ad0f0', cupulaL: '#e0f6ff', luzNave: '#ffd860', azulNave: '#5ac8ff',
});

// umbral del tramado ordenado 4 × 4 para el píxel (x, y), entre 0 y 1 (transiciones tramadas limpias)
const a_BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

const a_umbral = (x, y) => a_BAYER[((y & 3) << 2) | (x & 3)];

const a_lim = (v) => Math.max(0, Math.min(1, v));

// mezcla dos colores del lienzo (los de hex(): 0xAABBGGRR) en la proporción a (0–1)
function a_mezcla(c1, c2, a) {
  const r1 = c1 & 255, g1 = (c1 >>> 8) & 255, b1 = (c1 >>> 16) & 255;
  return (0xff000000 | (Math.round(b1 + (((c2 >>> 16) & 255) - b1) * a) << 16) | (Math.round(g1 + (((c2 >>> 8) & 255) - g1) * a) << 8) | Math.round(r1 + ((c2 & 255) - r1) * a)) >>> 0;
}

// el color c a la luz dada: 'dia' tal cual, 'tarde' dorado y algo más oscuro, 'noche' azul y apagado (con caché)
const a_TONOS = { tarde: [1.0, 0.8, 0.64, 10, 2, 6], noche: [0.27, 0.33, 0.52, 4, 6, 18] }, a_CTONO = { tarde: new Map(), noche: new Map() };

function a_tono(c, luz) {
  if (!a_TONOS[luz]) return c; const m = a_CTONO[luz]; let r = m.get(c); if (r !== undefined) return r;
  const [mr, mg, mb, ar, ag, ab] = a_TONOS[luz], r0 = c & 255, g0 = (c >>> 8) & 255, b0 = (c >>> 16) & 255;
  r = (0xff000000 | (Math.min(255, Math.round(b0 * mb + ab)) << 16) | (Math.min(255, Math.round(g0 * mg + ag)) << 8) | Math.min(255, Math.round(r0 * mr + ar))) >>> 0;
  m.set(c, r); return r;
}

// los búferes fijos de la casa, uno por cámara y luz (se pintan una vez): { b: el búfer (0 = transparente), M: qué hay en
// cada píxel (para pintar encima lo vivo solo donde toca) }
const a_CAPAS = new Map();

function a_capa(R, clave, dibuja) {
  let c = a_CAPAS.get(clave);
  if (!c) { const b = R.nuevo(), M = new Uint8Array(57600), prev = R.usar(b); dibuja(b, M); R.usar(prev); c = { b, M }; a_CAPAS.set(clave, c); }
  return c;
}

// pone el búfer b encima de lo que hay, de la fila y0 a la 179 (sus ceros dejan ver lo de debajo); desde la fila opaco,
// fila a fila de golpe
function a_encima(R, b, y0 = 0, opaco = 180) {
  const B = R.buf;
  for (let y = Math.max(0, y0); y < 180; y++) { const f = y * 320; if (y >= opaco) { B.set(b.subarray(f, 57600), f); return; } for (let i = f; i < f + 320; i++) { const c = b[i]; if (c) B[i] = c; } }
}

// tiñe con a_tono todo lo pintado del búfer b (0 se queda)
function a_teñir(b, luz) { if (!a_TONOS[luz]) return; for (let i = 0; i < 57600; i++) if (b[i]) b[i] = a_tono(b[i], luz); }

// oscurece (f < 1) o aclara hacia col lo que hay en una elipse, tramado en el borde
function a_sombra(R, cx, cy, rx, ry, a = 0.3, col = 0xff000000) {
  for (let j = -ry; j <= ry; j++) for (let i = -rx; i <= rx; i++) { const d = (i / rx) ** 2 + (j / ry) ** 2; if (d > 1 || (d > 0.7 && a_umbral(cx + i, cy + j) < (d - 0.7) / 0.3)) continue; const c = R.pget(cx + i, cy + j); if (c) R.pset(cx + i, cy + j, a_mezcla(c, col, a)); }
}

// tablas de madera solapadas (fachada de chilla), de x0 a x1 y de y0 a y1: cada tabla de alto a, con su sombra bajo el
// solape, su canto de luz, juntas verticales sueltas, nudos y algún desconchón; [c, cS, cJ, cL]
function a_tablas(R, x0, y0, x1, y1, [c, cS, cJ, cL], a = 4, sem = 0) {
  const B = R.buf;
  for (let y = y0; y <= y1; y++) { const f = y * 320, m = (y - y0) % a, fila = ((y - y0) / a) | 0;
    for (let x = x0; x <= x1; x++) { let k = m === 0 ? cJ : m === a - 1 ? cL : c;
      if (m > 0 && ((x + fila * 23 + sem * 7) % 41 === 0)) k = cS;   // junta vertical entre dos tablas
      else if (m > 0 && m < a - 1 && h(x >> 1, fila, 700 + sem) < 0.06) k = cS;   // vetas y desconchones
      if (x >= 0 && x < 320 && y >= 0 && y < 180) B[f + x] = k; } }
}

// ventana de guillotina de x0 a x1 (cristal y0–y1): el marco blanco con su sombra, las dos hojas con el travesaño, el
// alféizar, las contraventanas verdes a los lados (contra) y el cristal; cristal: 'reflejo' | 'luz' | 'oscuro' | false
// (lo pinta otro); M y m: anota el cristal en la máscara
function a_ventana(R, x0, y0, x1, y1, o = {}) {
  const { rect, pset } = R, P = a_P, mid = Math.round((y0 + y1) / 2);
  if (o.contra) for (const [a, b] of [[x0 - 7, x0 - 3], [x1 + 3, x1 + 7]]) { rect(a, y0 - 2, b, y1 + 2, P.contraS); rect(a + 1, y0 - 1, b - 1, y1 + 1, P.contra); for (let y = y0 + 1; y < y1; y += 2) rect(a + 1, y, b - 1, y, P.contraS); rect(a + 1, y0 - 1, a + 1, y1 + 1, P.contraL); }
  rect(x0 - 2, y0 - 3, x1 + 2, y1 + 2, P.marcoS); rect(x0 - 2, y0 - 3, x1 + 2, y0 - 2, P.marco); rect(x0 - 3, y1 + 2, x1 + 3, y1 + 3, P.marco); rect(x0 - 2, y1 + 4, x1 + 2, y1 + 4, P.tablaJ);
  const vid = o.cristal ?? 'reflejo';
  if (vid) for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    let c; const d = (x - x0) - (y - y0) * 0.7;
    if (vid === 'luz') c = (y < y0 + 2 || x < x0 + 1) ? P.lamparaS : ((x + y) & 1) && y > y1 - 3 ? P.lamparaS : P.lampara;
    else if (vid === 'oscuro') c = h(x, y, 710) < 0.04 ? P.vidrio : P.vidrioS;
    else c = (d > 2 && d < 5) || (d > 8 && d < 9) ? P.vidrioL : y < y0 + 2 ? P.vidrioS : P.vidrio;
    pset(x, y, c); if (o.M) o.M[y * 320 + x] = o.m ?? 4; }
  rect(x0 - 1, mid - 1, x1 + 1, mid, P.marco); rect(x0 - 1, mid + 1, x1 + 1, mid + 1, P.marcoS);   // el travesaño de las dos hojas
  if (o.parteluz !== false) rect(Math.round((x0 + x1) / 2), y0, Math.round((x0 + x1) / 2), y1, P.marco);
}

// el cielo rico de la casa: bandas con transición tramada, el sol con su halo (grande y bajo al atardecer), cirros casi
// quietos y cúmulos de tres tonos a dos velocidades; de noche, estrellas que titilan, la luna con su halo y una fugaz de
// vez en cuando. La esquina de Atom (x > 272, y < 48) queda tranquila. o.hor; o.luz; o.sol [x, y, r]; o.luna [x, y, r]
const a_CIELOS = Object.fromEntries(Object.entries({
  dia: [[0, '#3a8ade'], [0.2, '#4aa6ea'], [0.42, '#74bef2'], [0.64, '#90caf2'], [0.82, '#a8daf4'], [0.94, '#d0e8ee']],
  tarde: [[0, '#24225a'], [0.14, '#3a3a7a'], [0.3, '#5e3e82'], [0.45, '#a0507a'], [0.58, '#cc626a'], [0.7, '#e88a5a'], [0.83, '#f8c070'], [0.94, '#fde4a4']],
  noche: [[0, '#0c1030'], [0.3, '#141a3e'], [0.6, '#1e2650'], [0.84, '#2c3466'], [0.95, '#3a4274']],
}).map(([k, v]) => [k, v.map(([f, c]) => [f, hex(c)])]));

const a_NUBES = Object.fromEntries(Object.entries({ dia: ['#a8d6f2', '#d2ecfc', '#ffffff'], tarde: ['#7a4476', '#de8478', '#ffd4a4'], noche: ['#1a2048', '#283060', '#3a4474'] }).map(([k, v]) => [k, v.map(hex)]));

const a_CC = pal({ estrella: '#8a94c0', luna: '#f4ecd0', lunaS: '#c8c0a8', halo: '#fff8dc', haloT: '#ffe6a0', sol: '#fff0a0', solB: '#ffd890', solL: '#fffcec', ave: '#2a2436', aveT: '#3a2034' });

// cúmulo de tres tonos con la base plana; sem cambia la forma; c = [sombra, cuerpo, luz]
function a_nube(R, cx, cy, w, sem, c) {
  const n = 4 + Math.round(w / 14), bolas = [];
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n - 0.5, r = w * (0.14 + 0.16 * Math.cos(u * Math.PI) + 0.07 * h(i, sem, 311)); bolas.push([cx + u * w * 0.86, cy - r * 0.45 + (h(i, sem, 312) - 0.5) * w * 0.06, r]); }
  for (const [x, y, r] of bolas) R.disco(Math.round(x), Math.round(y + 1), Math.round(r), c[0]);
  for (const [x, y, r] of bolas) R.disco(Math.round(x), Math.round(y), Math.round(r), c[1]);
  for (const [x, y, r] of bolas) R.disco(Math.round(x - 1), Math.round(y - 2), Math.round(r * 0.7), c[2]);
  const y0 = Math.round(cy + w * 0.08); R.rect(Math.round(cx - w * 0.47), y0, Math.round(cx + w * 0.47), y0 + 1, c[0]); R.rect(Math.round(cx - w * 0.4), y0 - 1, Math.round(cx + w * 0.4), y0 - 1, c[1]);
}

function a_cielo(R, t, o = {}) {
  const { pset } = R, hor = o.hor ?? 96, luz = o.luz ?? 'tarde', B = R.buf, P = a_CIELOS[luz], tr = 3, lim = P.map(([f]) => Math.round(f * hor));
  for (let y = 0; y < hor; y++) {
    let i = 0; while (i + 1 < P.length && y >= lim[i + 1]) i++;
    let a = P[i][1], b = -1, p = 0;
    if (i + 1 < P.length && y >= lim[i + 1] - tr) { b = P[i + 1][1]; p = (y - lim[i + 1] + tr + 0.5) / (2 * tr); }
    else if (i > 0 && y < lim[i] + tr) { b = a; a = P[i - 1][1]; p = (y - lim[i] + tr + 0.5) / (2 * tr); }
    const f = y * 320; if (b < 0) B.fill(a, f, f + 320); else for (let x = 0; x < 320; x++) B[f + x] = a_umbral(x, y) < p ? b : a;
  }
  const atom = (x, y) => x > 272 && y < 48;
  if (luz === 'noche') {
    for (let k = 0; k < 90; k++) { const x = Math.round(h(k, 1, 301) * 319), y = Math.round(h(k, 2, 301) ** 1.25 * (hor - 6)); if (atom(x, y)) continue; const tw = Math.sin(t * (1.4 + h(k, 3, 301) * 2.2) + k * 1.7);
      if (tw > -0.5) B[y * 320 + x] = tw > 0.45 ? C.blanco : a_CC.estrella; if (k % 11 === 0 && tw > 0.75) { pset(x - 1, y, a_CC.estrella); pset(x + 1, y, a_CC.estrella); pset(x, y - 1, a_CC.estrella); pset(x, y + 1, a_CC.estrella); } }
    const [lx, ly, lr] = o.luna ?? [190, 28, 6];
    for (let y = ly - lr - 5; y <= ly + lr + 5; y++) for (let x = lx - lr - 5; x <= lx + lr + 5; x++) { if (y < 0 || y >= hor || x < 0 || x > 319) continue; const d = Math.hypot(x - lx, y - ly), d2 = Math.hypot(x - lx - lr * 0.55, y - ly + lr * 0.2);
      if (d <= lr && d2 > lr * 0.85) B[y * 320 + x] = d > lr - 1 || (x * 3 + y) % 7 === 0 ? a_CC.lunaS : a_CC.luna; else if (d > lr && d < lr + 5 && a_umbral(x, y) < (lr + 5 - d) / 9) B[y * 320 + x] = a_mezcla(B[y * 320 + x], a_CC.luna, 0.25); }
    { const k = Math.floor(t / 7), u = (t % 7) / 0.7; if (u < 1) { const x0 = 30 + h(k, 1, 305) * 190, y0 = 18 + h(k, 2, 305) * hor * 0.3; for (let i = 0; i < 9; i++) { const x = Math.round(x0 + u * 60 - i * 1.7), y = Math.round(y0 + u * 22 - i * 0.6); if (y >= 0 && y < hor && !atom(x, y)) pset(x, y, i < 2 ? C.blanco : a_CC.estrella); } } }
  } else if (o.sol !== null) {
    const [sx, sy, sr] = o.sol ?? (luz === 'tarde' ? [152, hor - 22, 11] : [196, 24, 8]), gl = luz === 'tarde' ? a_CC.haloT : a_CC.halo, R2 = sr + (luz === 'tarde' ? 20 : 10);
    for (let y = Math.max(0, sy - R2); y <= Math.min(hor - 1, sy + R2); y++) for (let x = Math.max(0, sx - R2); x <= Math.min(319, sx + R2); x++) {
      const d = Math.hypot(x - sx, y - sy); if (d <= sr || d > R2) continue; const q = 1 - (d - sr) / (R2 - sr); if (a_umbral(x, y) < q * q) B[y * 320 + x] = a_mezcla(B[y * 320 + x], gl, 0.42); }
    if (luz === 'tarde') a_solDisco(R, [sx, sy, sr], luz);
  }
  const cn = a_NUBES[luz];
  // cirros: velos finos y lejanos que apenas se mueven
  for (let k = 0; k < 4; k++) { const w = 34 + Math.round(h(k, 5, 302) * 46), x0 = ((h(k, 6, 302) * 440 + t * (0.7 + k * 0.25)) % 470) - 80, y = Math.max(20, Math.round(hor * (0.18 + k * 0.1)));
    for (let i = 0; i < w; i++) { const x = Math.round(x0 + i); if (x < 0 || x > 319 || atom(x, y) || h(i >> 2, k, 303) < 0.22) continue; const e = Math.sin(i / w * Math.PI);
      pset(x, y, e > 0.35 ? cn[1] : cn[0]); if (e > 0.6 && i % 4) pset(x + 3, y - 1, cn[2]); if (e > 0.5 && i % 5 === 0) pset(x - 4, y + 1, cn[0]); } }
  // cúmulos: los lejanos, pequeños y lentos; los cercanos, grandes y más rápidos
  const n = o.cumulos ?? 5;
  for (let k = n - 1; k >= 0; k--) { const cerca = k < 2, w = cerca ? 30 + k * 10 : 14 + ((k * 7) % 9), v = cerca ? 3.2 + k * 1.2 : 1.2 + k * 0.35, y = Math.round(cerca ? Math.max(34, hor * 0.32) + k * hor * 0.12 : Math.max(30, hor * (0.45 + (k - 2) * 0.1))), x = ((h(k, 7, 302) * 470 + t * v) % 500) - 90;
    if (x > 230 && y < 56) continue;   // ninguna nube detrás de Atom
    a_nube(R, Math.round(x), y, w, k, cn); }
  if (luz === 'dia' && o.sol !== null) a_solDisco(R, o.sol ?? [196, 24, 8], luz);
}

// el disco del sol, con su borde y su brillo
function a_solDisco(R, [sx, sy, sr], luz) { R.disco(sx, sy, sr + 1, luz === 'tarde' ? a_CC.solB : a_CC.solL); R.disco(sx, sy, sr, a_CC.sol); R.disco(sx - Math.round(sr / 3), sy - Math.round(sr / 3), Math.max(1, Math.round(sr / 3)), a_CC.solL); }

// unos pájaros pequeños que cruzan el cielo aleteando (fuera de la barra del año y de la esquina de Atom)
function a_pajaros(R, t, n, y0, y1, col, sem = 0) {
  for (let k = 0; k < n; k++) { const v = 9 + h(k, 1, 320 + sem) * 8, x = Math.round(((h(k, 2, 320 + sem) * 400 + t * v) % 420) - 50), y = Math.round(y0 + h(k, 3, 320 + sem) * (y1 - y0) + Math.sin(t * 0.9 + k) * 2);
    if (x > 268 && y < 50) continue; if (y < 18 && x > 16 && x < 174) continue; const a = Math.sin(t * 8 + k * 2) > 0 ? 1 : 0;
    R.pset(x, y, col); R.pset(x - 1, y - a, col); R.pset(x + 1, y - a, col); R.pset(x - 2, y - a * 2 + (1 - a), col); R.pset(x + 2, y - a * 2 + (1 - a), col); }
}

// una cordillera o loma lejana: la cresta (suma de senos con la semilla sem) entre y0 − amp e y0, rellena hasta yb con
// c y fundida tramada con la bruma hacia abajo; o.arboles: color de los árboles sueltos; devuelve la cresta
function a_colinas(R, y0, amp, yb, c, bruma, sem, o = {}) {
  const B = R.buf, cresta = new Int16Array(320);
  for (let x = 0; x < 320; x++) {
    const yc = Math.round(y0 - amp * (0.55 + 0.3 * Math.sin(x * 0.019 + sem) + 0.14 * Math.sin(x * 0.051 + sem * 2.3) + 0.06 * Math.sin(x * 0.13 + sem * 4.1))); cresta[x] = yc;
    for (let y = Math.max(0, yc); y <= yb; y++) { const p = (y - yb + 5) / 6; B[y * 320 + x] = p > 0 && a_umbral(x, y) < p ? bruma : c; }
    if (o.filo != null && yc >= 0 && (x * 7 + sem * 3) % 5) B[yc * 320 + x] = o.filo;
  }
  if (o.arboles != null) for (let k = 0; k < (o.n ?? 30); k++) { const x = Math.round(h(k, sem, 304) * 319), y = cresta[x] + 1 + Math.round(h(k, sem, 305) ** 1.6 * Math.max(1, yb - cresta[x] - 3)); if (y > yb) continue;
    R.rect(x - 1, y - 1, x + 1, y, o.arboles); R.pset(x, y - 2, o.arboles); }
  return cresta;
}

// los cristales de la casa vista desde el jardín: [x0, y0, x1, y1] (arriba, abajo y el ventanuco del hastial) y la puerta
const a_VENT_J = [[214, 66, 228, 80], [284, 66, 298, 80], [212, 100, 228, 117], [286, 100, 302, 117], [253, 45, 259, 55]];

const a_rutaJ = (x) => 101 + Math.sin(x * 0.012) * 1.5 + x * 0.008;   // la pista de tierra del fondo (y de su borde de arriba)

// el color de una tabla solapada en (x, y), de un paño que empieza en y0: [c, cS, cJ, cL], alto a
function a_tablaCol(x, y, y0, [c, cS, cJ, cL], a = 4, sem = 0) {
  const m = (((y - y0) % a) + a) % a, fila = Math.floor((y - y0) / a);
  if (m === 0) return cJ; if (m === a - 1) return cL;
  if ((x + fila * 23 + sem * 7) % 41 === 0) return cS;
  return h(x >> 1, fila, 700 + sem) < 0.06 ? cS : c;
}

// tejas de cedro en hiladas de a filas, cada una con su junta, su borde en sombra y su tono
function a_tejaCol(x, y, y0, a = 3, sem = 0) {
  const P = a_P, f = Math.floor((y - y0) / a), m = (((y - y0) % a) + a) % a, xs = x + f * 3 + sem, k = Math.floor(xs / 5);
  if (((xs % 5) + 5) % 5 === 0) return P.tejaD; if (m === a - 1) return P.tejaS;
  const n = h(k, f, 740 + sem); return n < 0.25 ? P.tejaS : n > 0.8 ? P.tejaL : P.teja;
}

// el cristal de una ventana según la luz: de noche encendido (cálido, con la cortina a contraluz), al atardecer con el
// reflejo dorado del ocaso, de día azul con su reflejo; con las cortinas de cuadros recogidas a los lados
function a_cristal(R, x0, y0, x1, y1, luz, M) {
  const P = a_P, tarde = luz === 'tarde', noche = luz === 'noche';
  const v0 = noche ? P.lampara : tarde ? hex('#8a4a5a') : P.vidrio, v1 = noche ? P.lamparaL : tarde ? hex('#f8b878') : P.vidrioL, v2 = noche ? P.lamparaS : tarde ? hex('#5a2e44') : P.vidrioS;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const d = (x - x0) - (y - y0) * 0.7; let c = noche ? (y > y1 - 2 || x < x0 + 1 ? v2 : v0) : (d > 3 && d < 5 && y < (y0 + y1) / 2) ? v1 : y < y0 + 2 ? v2 : v0;
    const lado = Math.min(x - x0, x1 - x), w = Math.max(1, Math.round((x1 - x0) * 0.2) - Math.round(Math.max(0, (y - y0) - (y1 - y0) * 0.55) * 0.35));
    if (lado < w) { const cu = ((x + y) & 1) ? P.cortina : P.cortinaL; c = noche ? a_mezcla(cu, P.lampara, 0.35) : a_tono(cu, luz); if (lado === w - 1) c = noche ? P.lamparaS : a_tono(P.cortinaS, luz); }
    R.pset(x, y, c); if (M) M[y * 320 + x] = 4; }
}

function a_jardinFijo(R, luz, b, M) {
  const { rect, pset, linea, disco, poligono } = R, B = R.buf, P = a_P;
  const marca = (x0, y0, x1, y1, v) => { for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) if (B[y * 320 + x]) M[y * 320 + x] = v; };
  // ── las colinas del horizonte, con arboledas
  a_colinas(R, 91, 7, 98, P.colina0, P.bruma, 1.3, { arboles: P.colina1, n: 40 });
  a_colinas(R, 96, 4, 99, P.colina1, P.colina0, 2.7, { arboles: P.hoja1, n: 46 });
  marca(0, 0, 319, 99, 5);
  // ── los campos en bandas (alfalfa, trigo, labrado, rastrojo), con sus surcos que huyen al horizonte y lindes de seto
  const bandas = [97, 99, 102, 105, 109, 114, 120, 127], tipos = ['verde', 'trigo', 'arado', 'trigo', 'verde', 'trigo', 'rastrojo'];
  const CO = { trigo: [C.trigo, C.trigoS, hex('#f0d888')], verde: [C.pradera, C.praderaS, hex('#8aa84a')], arado: [P.tierra, P.tierraS, P.tierraL], rastrojo: [hex('#c8b070'), hex('#a89050'), hex('#e0cc90')] };
  for (let y = 97; y <= 126; y++) for (let x = 0; x < 320; x++) {
    const ond = (Math.sin(x * 0.021 + 1.3) * 1.2 + Math.sin(x * 0.057) * 0.6) * (y - 92) / 18, yy = y + ond; let k = 0; while (k < 6 && yy >= bandas[k + 1]) k++;
    const tp = tipos[k], cc = CO[tp], s = (x - 160) / (y - 74), fr = ((s * (tp === 'arado' ? 7 : 5)) % 1 + 1) % 1, n = h(x, y, 720);
    let c = fr < (tp === 'arado' ? 0.4 : 0.22) ? cc[1] : n < 0.1 ? cc[2] : cc[0];
    if (tp === 'rastrojo' && h(x, y, 721) < 0.12) c = cc[1];
    if (k > 0 && yy - bandas[k] < 0.7) c = cc[1];
    B[y * 320 + x] = c; M[y * 320 + x] = tp === 'trigo' ? 1 : 5;
  }
  for (const yb of [105, 114]) for (let x = 0; x < 320; x += 2) if (h(x, yb, 722) < 0.7) { const yy = Math.round(yb - (Math.sin(x * 0.021 + 1.3) * 1.2 + Math.sin(x * 0.057) * 0.6) * (yb - 92) / 18); const r = yb > 110 ? 2 : 1;
    disco(x, yy - r, r + 0.4, P.hoja0); pset(x - 1, yy - r - 1, P.hoja1); if (h(x, yb, 723) < 0.3) pset(x, yy - 2 * r, P.hoja2); }
  // la pista de tierra con sus rodadas y los postes de teléfono con sus cables combados
  for (let x = 0; x < 320; x++) { const yr = Math.round(a_rutaJ(x)); pset(x, yr - 1, P.caminoS); pset(x, yr, P.camino); pset(x, yr + 1, h(x, 1, 724) < 0.5 ? P.caminoL : P.camino); pset(x, yr + 2, P.caminoS); }
  const postes = []; for (let x = 8; x < 330; x += 54) postes.push([x, Math.round(a_rutaJ(x)) - 1]);
  for (let i = 0; i + 1 < postes.length; i++) { const [xa, ya] = postes[i], [xb, yb] = postes[i + 1]; for (const dy of [-12, -10]) for (let x = xa; x <= xb; x++) { const u = (x - xa) / (xb - xa); pset(x, Math.round(ya + dy + (yb - ya) * u + 2.4 * 4 * u * (1 - u)), P.grisD); } }
  for (const [x, y] of postes) { rect(x, y - 13, x, y, P.tierraS); rect(x - 2, y - 12, x + 2, y - 12, P.tierraS); pset(x - 2, y - 13, P.grisL); pset(x + 2, y - 13, P.grisL); }
  // arboledas de la granja, detrás del granero y del molino
  for (const [x, y, r] of [[112, 104, 6], [121, 102, 7], [104, 106, 5], [196, 107, 6], [205, 105, 5]]) { rect(x, y, x, y + 4, P.cortezaS); disco(x, y - r + 2, r, P.hoja0); disco(x - 1, y - r + 1, r - 1, P.hoja1); disco(x - 2, y - r, r - 3, P.hoja2); for (let k = 0; k < 5; k++) pset(x - r + 2 + Math.round(h(k, x, 725) * r * 1.5), y - r * 2 + 3 + Math.round(h(k, y, 725) * r), P.hoja3); }
  // ── el granero rojo de tejado holandés, con las puertas en aspa, el pajar y la veleta; el silo de chapa
  { const fr = [[128, 107], [128, 92], [132, 85], [145, 79], [158, 85], [162, 92], [162, 107]];
    poligono([[145, 79], [154, 77], [167, 83], [171, 90], [162, 92], [158, 85]], (x, y) => ((x + y) % 3 === 0 ? P.aceroS : P.acero));   // el tejado del costado
    poligono([[162, 92], [171, 90], [171, 105], [162, 107]], (x, y) => (x % 3 === 0 ? P.ladrilloS : C.graneroS));   // el costado
    poligono(fr, (x, y) => (x % 3 === 0 ? C.graneroS : h(x, y, 726) < 0.06 ? hex('#c04a36') : C.granero));
    for (let i = 1; i < 6; i++) linea(fr[i][0], fr[i][1], fr[i + 1][0], fr[i + 1][1], P.marco); linea(127, 92, 132, 84, P.tejaD); linea(132, 84, 145, 78, P.tejaD); linea(145, 78, 158, 84, P.tejaD); linea(158, 84, 163, 92, P.tejaD);
    rect(128, 92, 128, 107, P.marco); rect(162, 92, 162, 107, P.marcoS); rect(128, 92, 162, 92, P.marco);
    rect(137, 95, 153, 107, P.marco); for (const [a, c] of [[138, 145], [146, 152]]) { rect(a, 96, c, 107, C.graneroS); linea(a, 96, c, 107, P.marco); linea(c, 96, a, 107, P.marco); rect(a, 96, c, 96, P.marco); }
    rect(142, 83, 148, 90, P.marco); rect(143, 84, 147, 90, P.noche); for (let x = 143; x <= 147; x++) pset(x, 90 - (x % 2), C.trigo); pset(144, 89, C.trigoS);
    rect(145, 71, 145, 78, P.grisD); rect(142, 73, 148, 73, P.grisD); rect(143, 70, 146, 72, P.grisD); pset(147, 70, P.grisD);   // la veleta del gallo
    for (let y = 80; y <= 107; y++) for (let x = 173; x <= 182; x++) { const u = (x - 173) / 9; pset(x, y, (y - 80) % 5 === 0 ? P.aceroS : u < 0.25 ? P.aceroL : u > 0.75 ? P.aceroS : P.acero); }
    for (let j = 0; j <= 5; j++) { const w = Math.round(Math.sqrt(1 - (j / 5.5) ** 2) * 5.5); rect(177 - w, 80 - j, 178 + w, 80 - j, j > 3 ? P.aceroL : P.acero); } rect(178, 73, 178, 74, P.grisD);
    marca(126, 69, 183, 107, 6); }
  // ── el molino de viento (la torre; la rueda gira encima) y el abrevadero
  for (let y = 70; y <= 117; y++) { const u = (y - 70) / 47, xa = Math.round(185 - u * 5), xb = Math.round(187 + u * 5); pset(xa, y, P.aceroS); pset(xb, y, P.aceroS); if (y % 2) { pset(xa + 1, y, P.acero); } }
  for (let y = 74; y < 116; y += 9) { const u0 = (y - 70) / 47, u1 = (y + 9 - 70) / 47; linea(185 - u0 * 5, y, 187 + u1 * 5, y + 9, P.aceroS); linea(187 + u0 * 5, y, 185 - u1 * 5, y + 9, P.aceroS); }
  rect(182, 69, 190, 70, P.grisD); rect(185, 64, 187, 69, P.grisD);
  rect(190, 113, 202, 118, P.aceroS); rect(191, 113, 201, 114, P.acero); rect(191, 115, 201, 116, P.vidrio); marca(178, 62, 203, 118, 6);
  // ── la valla de estacas: los dos largueros detrás, las estacas con su punta y su lado en sombra, los postes y la sombra
  for (const y of [117, 122]) { rect(0, y, 197, y, P.vallaS); rect(0, y + 1, 197, y + 1, P.vallaD); }
  for (let x0 = 0; x0 < 197; x0 += 5) { rect(x0 + 1, 115, x0 + 3, 126, P.valla); rect(x0 + 3, 115, x0 + 3, 126, P.vallaS); pset(x0 + 2, 113, P.valla); rect(x0 + 1, 114, x0 + 3, 114, P.valla); pset(x0 + 3, 114, P.vallaS); if (h(x0, 1, 727) < 0.3) pset(x0 + 1, 120 + Math.round(h(x0, 2, 727) * 4), P.vallaS); }
  for (let x = 20; x < 197; x += 45) { rect(x, 112, x + 3, 126, P.valla); rect(x + 3, 112, x + 3, 126, P.vallaS); rect(x - 1, 111, x + 4, 111, P.vallaS); rect(x, 110, x + 3, 110, P.valla); }
  marca(0, 109, 197, 126, 2);
  // ── el césped segado a franjas (claro y oscuro hacia el fondo), con briznas, tréboles, dientes de león y margaritas
  for (let y = 127; y < 180; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x, s = Math.floor((x - 150) / (y - 60) * 2.4) & 1, n = h(x, y, 730);
    let c = s ? P.cespedL : P.cesped; if (n < 0.07) c = P.cespedS; else if (n < 0.1) c = s ? P.cesped : P.cespedD; else if (n > 0.985) c = P.hoja4;
    if (y > 146 && h(x, y >> 1, 731) < 0.1) c = s ? P.cesped : P.cespedS;
    B[i] = c; M[i] = 3; }
  for (let x = 0; x < 198; x++) { pset(x, 127, P.cespedD); if (h(x, 3, 732) < 0.5) pset(x, 126, P.cespedS); if (h(x, 4, 732) < 0.25) pset(x, 125, P.cesped); }
  for (let k = 0; k < 14; k++) { const cx = Math.round(h(k, 1, 733) * 300 + 6), cy = Math.round(132 + h(k, 2, 733) * 44); if (cx > 196 && cy < 142) continue; for (let j = 0; j < 9; j++) { const x = cx + Math.round((h(k, j, 734) - 0.5) * 12), y = cy + Math.round((h(j, k, 734) - 0.5) * 4); pset(x, y, P.hoja2); pset(x + 1, y, P.hoja1); if (j % 3 === 0) pset(x, y - 1, P.trebol); } }
  for (let k = 0; k < 38; k++) { const x = Math.round(h(k, 5, 735) * 318), y = Math.round(130 + h(k, 6, 735) ** 0.8 * 48); if (x > 194 && y < 141) continue; if (k % 3) { pset(x, y, P.diente); if (y > 150) { pset(x + 1, y, P.diente); pset(x, y - 1, hex('#f8e870')); pset(x, y + 1, P.cespedD); } } else { pset(x, y, P.trebol); pset(x, y - 1, y > 150 ? P.trebol : P.cespedL); } }
  // la sombra del roble (larga hacia la izquierda al atardecer), la tierra pisada bajo el columpio y la sombra del porche
  if (luz !== 'noche') a_sombra(R, luz === 'tarde' ? 36 : 54, luz === 'tarde' ? 152 : 150, luz === 'tarde' ? 62 : 50, 7, 0.32, P.hoja0);
  for (let j = -2; j <= 2; j++) for (let i = -11; i <= 11; i++) { const d = (i / 11) ** 2 + (j / 2.5) ** 2; if (d < 1 && (d < 0.6 || a_umbral(70 + i, 147 + j) > d)) pset(70 + i, 147 + j, h(i, j, 736) < 0.2 ? P.tierraS : P.tierra); }
  // el camino de losas del escalón hacia abajo
  for (let k = 0; k < 8; k++) { const cy = Math.round(141 + 4.6 * k + 0.32 * k * k), w = Math.round(8 + 2 * k), hh = Math.round(2 + 0.55 * k), cx = Math.round(256 + (k % 2 ? 3 : -3) + k * 0.8);
    for (let j = 0; j <= hh; j++) for (let i = -w / 2; i <= w / 2; i++) { const e = Math.abs(i) / (w / 2) + Math.abs(j - hh / 2) / (hh / 2 + 0.5) * 0.4; if (e > 1) continue; pset(cx + i, cy + j, j === hh ? P.caminoS : j === 0 ? P.caminoL : h(cx + i, cy + j, 737) < 0.12 ? P.caminoS : P.camino); }
    pset(cx - w / 2 + 1, cy + 1, P.caminoS); }
  // el carrito rojo de juguete, el guante y el bate de béisbol tirados en la hierba
  { const wx = 52, wy = 170; rect(wx, wy - 6, wx + 18, wy - 2, P.bici); rect(wx, wy - 6, wx + 18, wy - 6, hex('#e85a4a')); rect(wx, wy - 2, wx + 18, wy - 2, P.cresta === 0 ? 0 : hex('#8a2a22')); for (const dx of [3, 15]) { disco(wx + dx, wy, 2.4, P.grisD); pset(wx + dx, wy, P.aceroL); } linea(wx + 18, wy - 4, wx + 26, wy - 10, P.grisD); rect(wx + 25, wy - 11, wx + 27, wy - 10, P.grisD);
    a_sombra(R, wx + 9, wy + 2, 11, 1, 0.3, P.cespedD); }
  { const gx = 222, gy = 172; disco(gx, gy, 3, hex('#a8683a')); disco(gx - 1, gy - 1, 1.6, hex('#c8884a')); pset(gx + 2, gy - 2, hex('#7a4a2a')); disco(gx + 6, gy + 1, 1.4, C.blanco); pset(gx + 6, gy + 1, P.bandRoja); linea(gx - 16, gy + 3, gx - 5, gy - 1, hex('#d8b080')); linea(gx - 16, gy + 4, gx - 6, gy, hex('#a88050')); }
  // ── la casa: el costado en sombra, las paredes de tablas, el tejado de cedro con su cumbrera, el hastial y la chimenea
  const T4 = [C.tabla, C.tablaS, P.tablaJ, P.tablaL], sombraC = hex('#5a6070'), T4s = T4.map((c) => a_mezcla(c, sombraC, 0.3)), T4d = T4.map((c) => a_mezcla(c, sombraC, 0.45));
  a_tablas(R, 306, 60, 319, 127, T4d, 4, 3); rect(310, 68, 316, 80, P.marcoS); rect(311, 69, 315, 79, P.vidrioS);
  a_tablas(R, 204, 60, 306, 84, T4, 4, 1); a_tablas(R, 204, 85, 306, 127, T4s, 4, 2);
  rect(202, 60, 204, 127, P.marco); rect(305, 60, 306, 127, P.marcoS);
  poligono([[198, 61], [319, 61], [319, 55], [308, 46], [208, 46]], (x, y) => a_tejaCol(x, y, 46, 3, 0)); rect(207, 45, 309, 46, P.tejaD); for (let x = 208; x < 308; x += 2) pset(x, 47, P.tejaS);
  rect(198, 61, 319, 62, P.marco); rect(198, 63, 319, 63, P.marcoS);
  // la chimenea de ladrillo con su remate
  for (let y = 31; y <= 50; y++) for (let x = 219; x <= 228; x++) { const f = (y - 31) >> 1, j = (y - 31) % 2 === 1 || (x + (f % 2) * 2) % 4 === 0; pset(x, y, j ? P.ladrilloJ : x > 226 ? P.ladrilloS : h(x >> 2, f, 738) < 0.25 ? P.ladrilloS : P.ladrillo); }
  rect(217, 29, 230, 31, P.gris); rect(217, 31, 230, 31, P.grisS); rect(219, 50, 228, 51, P.grisS);
  // el hastial del centro: el triángulo de tablas, el tejadillo con su canto blanco y la ventana en arco
  poligono([[233, 62], [256, 36], [279, 62]], (x, y) => a_tablaCol(x, y, 36, T4, 4, 4));
  for (let k = 0; k < 4; k++) { const c = k < 2 ? P.tejaD : k === 2 ? P.marco : P.marcoS; linea(228 + k, 63, 256, 31 + k, c); linea(284 - k, 63, 256, 31 + k, c); }
  rect(250, 47, 262, 57, P.marco); disco(256, 47, 6, P.marco); rect(250, 57, 262, 58, P.marcoS);
  // las ventanas de arriba y de abajo (el cristal va después, según la luz)
  for (const [x0, y0, x1, y1] of a_VENT_J.slice(0, 4)) a_ventana(R, x0, y0, x1, y1, { contra: true, cristal: false });
  // el tejadillo del porche, con su canalón, y el farol
  poligono([[194, 85], [319, 85], [319, 94], [191, 94]], (x, y) => a_tejaCol(x, y, 85, 2, 5)); rect(191, 94, 319, 95, P.marco); rect(191, 96, 319, 96, P.marcoS); rect(204, 97, 306, 99, a_mezcla(T4s[1], P.noche, 0.3));
  // la puerta con su mosquitera y el farolillo
  rect(247, 98, 265, 127, P.marco); rect(246, 97, 266, 98, P.marco); rect(250, 101, 262, 127, P.puerta); rect(250, 101, 250, 127, P.puertaS);
  for (const [a, c] of [[252, 255], [257, 260]]) { rect(a, 113, c, 118, P.puertaS); rect(a, 120, c, 125, P.puertaS); rect(a + 1, 114, c, 114, P.puertaL); rect(a + 1, 121, c, 121, P.puertaL); }
  rect(252, 103, 260, 110, P.vidrioS); for (let y = 101; y <= 127; y += 2) for (let x = 251; x <= 261; x += 2) pset(x, y, a_mezcla(R.pget(x, y), P.grisD, 0.4)); rect(249, 112, 263, 112, hex('#b88a5a')); pset(261, 116, C.oro || P.diente);
  rect(268, 101, 268, 103, P.grisD); rect(267, 104, 270, 108, P.grisD); rect(268, 105, 269, 107, hex('#d8d0b0'));
  // la mecedora del porche, delante de la ventana de la izquierda
  { const mx = 216; linea(mx - 1, 127, mx + 11, 125, P.puertaS); linea(mx, 104, mx + 2, 118, P.puertaS); linea(mx + 8, 104, mx + 9, 118, P.puertaS); for (let y = 106; y < 117; y += 3) linea(mx + 1, y, mx + 8, y, P.puertaL);
    rect(mx, 118, mx + 11, 119, P.puertaL); rect(mx, 120, mx + 11, 120, P.puertaS); rect(mx + 1, 120, mx + 1, 126, P.puertaS); rect(mx + 10, 120, mx + 10, 125, P.puertaS); rect(mx - 1, 113, mx + 3, 113, P.puertaL); rect(mx + 8, 113, mx + 12, 113, P.puertaL); }
  // los postes torneados y la barandilla de balaustres (abierta en el escalón)
  for (const px of [197, 228, 282, 310]) { rect(px, 97, px + 2, 126, P.marco); rect(px + 2, 97, px + 2, 126, P.marcoS); rect(px - 1, 97, px + 3, 98, P.marco); rect(px - 1, 124, px + 3, 126, P.marcoS); pset(px + 1, 104, P.marcoS); pset(px + 1, 105, P.marco); }
  for (const [a, c] of [[200, 227], [231, 242], [270, 281], [285, 309]]) { rect(a, 112, c, 112, P.marco); rect(a, 113, c, 113, P.marcoS); rect(a, 123, c, 123, P.marcoS); for (let x = a + 1; x < c; x += 3) { rect(x, 114, x, 122, P.marco); pset(x + 1, 118, P.marcoS); } }
  // el suelo del porche, el enrejado de debajo y los tres peldaños
  rect(191, 126, 319, 127, P.grisL); rect(191, 128, 319, 128, P.grisS);
  for (let y = 129; y <= 137; y++) for (let x = 193; x <= 319; x++) pset(x, y, ((x + y) % 5 === 0 || ((x - y) % 5 + 5) % 5 === 0) ? P.marcoS : P.grisD);
  for (const [y, a, c, col] of [[129, 243, 269, P.grisL], [130, 243, 269, P.gris], [131, 243, 269, P.grisS], [132, 241, 271, P.grisL], [133, 241, 271, P.gris], [134, 241, 271, P.grisS], [135, 239, 273, P.grisL], [136, 239, 273, P.gris], [137, 239, 273, P.grisS]]) rect(a, y, c, y, col);
  rect(239, 135, 240, 138, P.grisS); rect(272, 135, 273, 138, P.grisS);
  // las hortensias al pie del porche
  for (let k = 0; k < 17; k++) { const cx = 192 + k * 8 + Math.round(h(k, 1, 739) * 3); if (cx > 234 && cx < 278) continue; const cy = 134 + Math.round(h(k, 2, 739) * 2), r = 5 + Math.round(h(k, 3, 739) * 2);
    disco(cx, cy, r, P.hoja0); disco(cx - 1, cy - 1, r - 1, P.hoja1); disco(cx - 2, cy - 2, r - 3, P.hoja2); const fl = k % 3 === 0 ? [P.rosa, P.rosaS] : [P.hortensia, P.hortensiaS];
    for (let j = 0; j < 3; j++) { const fx = cx - r + 2 + Math.round(h(k, j, 740) * (r * 2 - 3)), fy = cy - r + 2 + Math.round(h(j, k, 740) * r); disco(fx, fy, 1.6, fl[1]); pset(fx - 1, fy - 1, fl[0]); pset(fx, fy - 1, fl[0]); } }
  rect(191, 138, 319, 139, P.cespedD);
  // el buzón en su poste y la bici apoyada en la valla
  rect(186, 128, 187, 146, P.puertaS); rect(183, 124, 192, 128, P.buzon); rect(184, 123, 191, 123, P.buzon); rect(183, 128, 192, 128, P.aceroS); rect(184, 124, 191, 124, P.aceroL); rect(193, 122, 193, 126, P.grisD); rect(193, 122, 195, 123, P.bandRoja); pset(185, 146, P.cespedD); pset(188, 146, P.cespedD);
  { const r = 5; for (const wx of [166, 179]) { for (let a = 0; a < 24; a++) pset(Math.round(wx + Math.cos(a / 24 * 6.283) * r), Math.round(125 + Math.sin(a / 24 * 6.283) * r), P.grisD); pset(wx, 125, P.acero); linea(wx - 3, 122, wx + 3, 128, P.aceroS); linea(wx + 3, 122, wx - 3, 128, P.aceroS); }
    linea(166, 125, 172, 119, P.bici); linea(172, 119, 179, 125, P.bici); linea(170, 125, 172, 119, P.bici); linea(166, 125, 170, 125, P.bici); linea(178, 117, 179, 125, P.bici); rect(170, 118, 173, 118, P.grisD); rect(176, 116, 180, 116, P.grisD); }
  // el tinte de la luz, y después los cristales (de noche, encendidos) y la luz del farolillo
  a_teñir(B, luz);
  for (const [k, [x0, y0, x1, y1]] of a_VENT_J.entries()) { a_cristal(R, x0, y0, x1, y1, luz, M); if (k < 4) { const mid = Math.round((y0 + y1) / 2); rect(x0, mid - 1, x1, mid, a_tono(P.marco, luz)); rect(x0, mid + 1, x1, mid + 1, a_tono(P.marcoS, luz)); } }
  if (luz === 'noche') { rect(252, 103, 260, 110, P.lampara); rect(256, 103, 256, 110, P.lamparaS); rect(268, 105, 269, 107, P.lamparaL);
    for (const [x0, y0, x1, y1] of a_VENT_J.slice(2, 4)) for (let y = y1 + 6; y <= 127; y++) for (let x = x0 - 2; x <= x1 + 2; x++) if (a_umbral(x, y) < 0.35) pset(x, y, a_mezcla(R.pget(x, y), P.lampara, 0.3)); }
  else if (luz === 'tarde') { rect(252, 103, 260, 110, hex('#6a3a4a')); pset(253, 104, hex('#f8b878')); pset(254, 105, hex('#f8b878')); }
  else { rect(252, 103, 260, 110, P.vidrio); pset(253, 104, P.vidrioL); pset(254, 105, P.vidrioL); }
  marca(190, 28, 319, 139, 6); for (const [x0, y0, x1, y1] of a_VENT_J) for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) M[y * 320 + x] = 4;
}

// el roble del jardín, en su propio búfer (la copa se mece al copiarla): el tronco ancho con raíces y corteza de surcos,
// la rama larga del columpio y la copa de racimos de hojas en cinco tonos, con huecos, iluminada desde la derecha
const a_COPA = [[6, 52, 20], [30, 41, 18], [56, 37, 19], [84, 43, 18], [108, 56, 13], [18, 66, 15], [46, 61, 17], [74, 62, 15], [98, 70, 9], [-6, 72, 12], [118, 64, 8]];

const a_ramaJ = (x) => 92 - (x - 42) * 0.22;

function a_robleFijo(R, luz) {
  const { pset, linea } = R, P = a_P, B = R.buf;
  // el tronco: de x 30 a 44, con las raíces que se abren abajo; la luz por la derecha
  for (let y = 60; y <= 150; y++) { const ab = Math.max(0, y - 136), x0 = Math.round(30 - ab * 0.5 - (ab > 8 ? (ab - 8) : 0)), x1 = Math.round(44 + ab * 0.45 + (ab > 9 ? (ab - 9) * 1.2 : 0));
    for (let x = x0; x <= x1; x++) { const u = (x - x0) / Math.max(1, x1 - x0), surco = h(x, y >> 2, 750) < 0.28 || (x * 7 + (y >> 3)) % 5 === 0;
      let c = u > 0.78 ? P.cortezaL : u < 0.22 ? P.cortezaS : P.corteza; if (surco) c = u > 0.78 ? P.corteza : P.cortezaD; if (h(x >> 1, y >> 1, 751) < 0.05) c = P.hoja1;   // musgo
      B[y * 320 + x] = c; } }
  for (let y = 140; y <= 150; y++) if (h(y, 1, 752) < 0.6) B[y * 320 + Math.round(30 - (y - 136) * 1.4)] = P.cortezaS;
  // la rama del columpio y otras ramas que se meten en la copa
  for (let x = 42; x <= 104; x++) { const y = Math.round(a_ramaJ(x)), g = Math.max(1, Math.round(5 - (x - 42) / 16)); for (let j = 0; j < g; j++) pset(x, y - j, j === g - 1 ? P.cortezaL : j === 0 ? P.cortezaD : P.corteza); }
  for (const [a, b2, c, d] of [[36, 70, 20, 50], [40, 72, 58, 46], [34, 76, 6, 62], [44, 66, 86, 50]]) { linea(a, b2, c, d, P.cortezaS); linea(a + 1, b2, c + 1, d, P.corteza); }
  // la copa
  for (let y = 16; y <= 84; y++) for (let x = -20; x <= 128; x++) { if (x < 0 || x > 319) continue;
    let best = -1, bk = 0; for (let k = 0; k < a_COPA.length; k++) { const [cx, cy, r] = a_COPA[k], v = 1 - Math.hypot(x - cx, (y - cy) * 1.1) / r; if (v > best) { best = v; bk = k; } }
    const bord = h(x >> 1, y >> 1, 753); if (best < 0 || (best < 0.12 && bord < 0.5)) continue;
    const [cx, cy, r] = a_COPA[bk], lit = ((x - cx) * 0.55 - (y - cy) * 0.85) / r, n = h(Math.floor(x / 3), Math.floor(y / 3), 754), n2 = h(x, y, 755);
    let v = lit * 1.3 + (n - 0.5) * 1.2 + best * 0.4 - (y > 70 ? 0.4 : 0);
    if (best > 0.25 && n < 0.07) continue;   // huecos por donde se ve el cielo
    const c = v > 0.95 ? (n2 < 0.5 ? P.hoja4 : P.hoja3) : v > 0.4 ? P.hoja3 : v > -0.15 ? P.hoja2 : v > -0.7 ? P.hoja1 : P.hoja0;
    B[y * 320 + x] = (n2 < 0.06 && v > -0.2) ? P.hoja1 : c; }
  a_teñir(B, luz);
}

// la nave de los 4 (NUESTRA): un disco plateado con su cúpula de cristal, dos aletas y un anillo de luces que laten
function a_nave(R, x, y, t, patas = 0) {
  const { rect, pset, disco } = R, P = a_P; x = Math.round(x); y = Math.round(y);
  if (patas > 0) for (const dx of [-14, 14]) { const l = Math.round(patas * 7); R.linea(x + dx * 0.7, y + 2, x + dx, y + 3 + l, P.naveD); rect(x + dx - 2, y + 3 + l, x + dx + 2, y + 3 + l, P.naveD); }
  for (const s of [-1, 1]) R.poligono([[x + s * 12, y - 2], [x + s * 21, y - 9], [x + s * 18, y - 1]], P.naveS);   // las aletas
  for (let j = -6; j <= 4; j++) for (let i = -24; i <= 24; i++) { const e = (i / 24) ** 2 + (j / (j < 0 ? 6 : 4.5)) ** 2; if (e > 1) continue; pset(x + i, y + j, e > 0.82 ? P.naveD : j < -3 ? P.naveL : j > 1 ? P.naveS : (i < -8 ? P.naveL : P.nave)); }
  rect(x - 23, y, x + 23, y, P.naveD);
  for (let k = 0; k < 9; k++) { const i = -20 + k * 5, on = Math.sin(t * 6 - k * 0.9) > 0; pset(x + i, y + 2, on ? (k % 2 ? P.luzNave : P.azulNave) : P.naveD); if (on) pset(x + i + 1, y + 2, P.naveL); }
  disco(x, y - 6, 8, P.naveD); disco(x, y - 6, 7, P.cupula); for (let i = -7; i <= 7; i++) pset(x + i, y - 5, P.naveS);
  rect(x - 6, y - 5, x + 6, y - 5, P.naveS); pset(x - 3, y - 10, P.cupulaL); pset(x - 4, y - 9, P.cupulaL); pset(x - 2, y - 11, P.cupulaL);
  pset(x, y - 15, Math.sin(t * 9) > 0 ? P.luzNave : P.naveD);
}

// una gallina pequeña que picotea (dir: hacia dónde mira; corre: aletea y estira el cuello)
function a_gallina(R, x, y, t, dir, k, corre, L) {
  const P = a_P, pick = !corre && Math.sin(t * 3 + k * 2.1) > 0.55, px = (i, j, c) => R.pset(Math.round(x + i * dir), Math.round(y + j), L(c));
  px(0, -2, P.gallina); px(1, -2, P.gallina); px(2, -2, P.gallina); px(-1, -3, P.gallina); px(0, -3, P.gallina); px(1, -3, P.gallinaS); px(2, -1, P.gallinaS); px(0, -1, P.gallinaS); px(1, -1, P.gallinaS); px(-1, -4, P.gallinaS);
  if (corre) { const a = Math.sin(t * 20) > 0; px(1, a ? -4 : -3, P.gallina); px(4, -4, P.gallina); px(5, -4, P.pico); px(4, -5, P.cresta); }
  else if (pick) { px(3, -1, P.gallina); px(4, 0, P.pico); px(3, -2, P.cresta); } else { px(3, -3, P.gallina); px(3, -4, P.gallina); px(4, -3, P.pico); px(3, -5, P.cresta); }
  const p = corre ? Math.floor(t * 14) % 2 : 0; px(0 + p, 0, P.pico); px(2 - p, 0, P.pico);
}

function a_jardin(R, t, o) {
  const { rect, pset, linea, disco } = R, P = a_P, luz = ['noche', 'dia'].includes(o.luz) ? o.luz : 'tarde', L = (c) => a_tono(c, luz), noche = luz === 'noche';
  a_cielo(R, t, { hor: 98, luz, sol: luz === 'tarde' ? [150, 77, 11] : [196, 24, 8], luna: [176, 30, 6] });
  if (!noche) a_pajaros(R, t, 4, 30, 66, luz === 'tarde' ? a_CC.aveT : a_CC.ave);
  const { b, M } = a_capa(R, 'jardin|' + luz, (b2, M2) => a_jardinFijo(R, luz, b2, M2)), B = R.buf;
  a_encima(R, b, 28, 99);
  const racha = 0.6 + 0.4 * Math.sin(t * 0.9) + 0.2 * Math.sin(t * 2.3);
  // el trigo ondea: franjas de luz que corren por las espigas
  { const cL = L(hex('#f8e8a0')), cS = L(C.trigoS);
    for (let y = 99; y <= 126; y++) { const f = y * 320; for (let x = 0; x < 320; x++) { if (M[f + x] !== 1) continue; const w = Math.sin(x * 0.085 - t * 2.3 + y * 0.4 + Math.sin(x * 0.013 + t * 0.4) * 2.2); if (w > 0.86) B[f + x] = cL; else if (w < -0.93) B[f + x] = cS; } } }
  // las sombras de las nubes que pasan por el césped
  if (!noche) for (let k = 0; k < 2; k++) { const cx = Math.round(((t * 6 + k * 230) % 520) - 100), cy = 150 + k * 16, rx = 46 - k * 8, ry = 7 + k * 2;
    for (let j = -ry; j <= ry; j++) for (let i = -rx; i <= rx; i++) { const x = cx + i, y = cy + j; if (x < 0 || x > 319 || y > 179) continue; const d = (i / rx) ** 2 + (j / ry) ** 2, kk = y * 320 + x; if (d > 1 || M[kk] !== 3 || (d > 0.6 && a_umbral(x, y) < (d - 0.6) / 0.4)) continue; B[kk] = a_mezcla(B[kk], hex('#1a3a2a'), 0.2); } }
  // la camioneta que pasa por la pista con su polvareda (tapada por el granero y la casa)
  { const u = ((t + 4) % 18) / 18, x = Math.round(-24 + u * 370), y = Math.round(a_rutaJ(x)), ps = (xx, yy, c) => { if (xx < 0 || xx > 319 || yy < 0) return; const m = M[yy * 320 + xx]; if (m === 0 || m === 1 || m === 5) B[yy * 320 + xx] = c; };
    for (let k = 0; k < 6; k++) { const dx = -3 - k * 3 - Math.round(h(k, Math.floor(t * 4), 760) * 2), r = k < 3 ? 1 : 0; for (let i = -r; i <= r; i++) ps(x + dx + i, y - 1 - (k >> 1), L(k < 2 ? P.caminoL : P.camino)); }
    const cCam = L(hex('#3a7a8a')), cVid = L(P.vidrio), cFar = L(P.cresta); for (let i = 0; i < 9; i++) for (let j = 0; j < 3; j++) { if (j === 2 && i > 4) continue; ps(x + i, y - 1 - j, j === 2 ? cVid : i === 0 ? cFar : cCam); }
    ps(x + 1, y, L(P.grisD)); ps(x + 7, y, L(P.grisD)); if (noche) { ps(x + 9, y - 1, P.lamparaL); ps(x + 10, y - 1, P.lampara); ps(x + 11, y - 1, P.lamparaS); } }
  // la rueda del molino, que gira con el viento, y su cola
  { const cx = 186, cy = 66, a0 = t * (1.6 + racha * 1.4); linea(cx, cy, cx + 12, cy + 1, L(P.aceroS)); R.poligono([[cx + 9, cy - 4], [cx + 15, cy - 3], [cx + 15, cy + 4], [cx + 9, cy + 3]], L(P.acero));
    for (let k = 0; k < 14; k++) { const a = a0 + k / 14 * 6.283, c = Math.cos(a), s = Math.sin(a); linea(cx + c * 3, cy + s * 3, cx + c * 10, cy + s * 10, L(k % 2 ? P.aceroL : P.acero)); pset(Math.round(cx + c * 10.5), Math.round(cy + s * 10.5), L(P.aceroS)); }
    for (let a = 0; a < 6.283; a += 0.12) pset(Math.round(cx + Math.cos(a) * 7), Math.round(cy + Math.sin(a) * 7), L(P.aceroS)); disco(cx, cy, 2, L(P.grisD)); pset(cx, cy, L(P.aceroL)); }
  // el humo de la chimenea, que sube y se tumba hacia la izquierda con el viento
  for (let k = 0; k < 7; k++) { const u = (t * 0.32 + k / 7) % 1, x = Math.round(224 - u * u * 46 * racha - u * 6 + Math.sin(u * 7 + k) * 2), y = Math.round(27 - u * 26), r = 1 + u * 4.2; if (y < 15) continue;
    const c = noche ? (u < 0.5 ? hex('#4a5070') : hex('#363c5a')) : luz === 'tarde' ? (u < 0.4 ? hex('#d8b8b8') : hex('#b89aa8')) : (u < 0.4 ? hex('#e8ecf0') : hex('#c8d0dc'));
    for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i, j) / r; if (d <= 1 && a_umbral(x + i, y + j) < (1 - u * 0.75) * (1.2 - d)) pset(x + i, y + j, c); } }
  // las gallinas que picotean (salen corriendo con el fogonazo)
  const fog = a_lim(o.destello ?? 0);
  for (let k = 0; k < 3; k++) { const corre = fog > 0.12, dir = corre ? -1 : (Math.sin(t * 0.3 + k * 2) > 0 ? 1 : -1), x0 = 112 + k * 13 + Math.sin(t * 0.25 + k) * 4 - (corre ? (fog - 0.12) * 260 : 0);
    if (x0 > -6) a_gallina(R, x0, 134 + (k % 2) * 3, t, dir, k, corre, L); }
  // la bandera del poste del porche, que ondea
  { const bx = 232, by = 94; linea(229, 103, bx + 6, by, L(P.grisD)); for (let i = 0; i < 11; i++) { const dy = Math.round(Math.sin(t * 5 - i * 0.7) * (i / 11) * 1.6); for (let j = 0; j < 7; j++) { const c = i < 5 && j < 4 ? ((i + j) % 2 && j % 2 ? P.marco : P.bandAzul) : (j % 2 ? P.marco : P.bandRoja); pset(bx + 6 + i, by + j + dy, L(c)); } } }
  // el gato, sentado en el peldaño de arriba, con la cola que barre
  { const gx = 262, gy = 128, P2 = (c) => L(c); rect(gx, gy - 4, gx + 3, gy - 1, P2(P.gato)); rect(gx + 1, gy - 6, gx + 3, gy - 4, P2(P.gato)); pset(gx + 1, gy - 7, P2(P.gatoS)); pset(gx + 3, gy - 7, P2(P.gatoS)); pset(gx + 2, gy - 5, noche ? P.diente : P2(P.gatoS)); rect(gx, gy - 1, gx + 3, gy - 1, P2(P.gatoS));
    const cola = Math.sin(t * 2.2); pset(gx - 1, gy - 1, P2(P.gato)); pset(gx - 2, gy - 2 - Math.round(cola), P2(P.gato)); pset(gx - 3, gy - 3 - Math.round(cola * 1.5), P2(P.gatoS)); }
  // el roble, cuya copa se mece (la de arriba más que la de abajo), y el columpio colgado de su rama
  { const ob = a_capa(R, 'roble|' + luz, () => a_robleFijo(R, luz)).b, s1 = Math.round(Math.sin(t * 1.05) * 1.2 * racha), s2 = Math.round(Math.sin(t * 1.05 - 0.5) * 0.7 * racha);
    for (let y = 16; y <= 150; y++) { const dx = y < 46 ? s1 : y < 68 ? s2 : 0, f = y * 320; for (let x = 0; x < 134; x++) { const xs = x - dx; if (xs < 0) continue; const c = ob[f + xs]; if (c) B[f + x] = c; } }
    for (let k = 0; k < 8; k++) if (Math.sin(t * 2.6 + k * 2.3) > 0.4) { const [cx, cy, r] = a_COPA[k % a_COPA.length]; pset(Math.round(cx + 4 + (h(k, 1, 761) - 0.5) * r) + s1, Math.round(cy - 2 + (h(k, 2, 761) - 0.6) * r), L(P.hoja4)); } }
  const sw = a_columpio(t, o);
  a_sombra(R, Math.round(sw.x), 148, 9, 1, 0.3, P.cespedD);
  for (const [px, py, s] of [[62, 88, -7], [78, 84, 7]]) { linea(px, py, sw.x + s, sw.y, L(P.cuerda)); linea(px + 1, py, sw.x + s + 1, sw.y, L(P.cuerdaS)); rect(px - 1, py - 1, px + 1, py, L(P.cuerdaS)); }
  a_tablaColumpio(R, sw, L);
  // vida menuda: hojas que caen (de día y al atardecer), mariposas (de día) y luciérnagas (de noche)
  if (!noche) for (let k = 0; k < 4; k++) { const u = ((t * 0.09 + k * 0.27) % 1), x = Math.round(20 + k * 26 + Math.sin(t * 1.7 + k) * 6 + u * 30), y = Math.round(60 + u * 92); if (y < 150) { pset(x, y, L(k % 2 ? P.hoja3 : hex('#c8a040'))); pset(x + (Math.sin(t * 3 + k) > 0 ? 1 : -1), y, L(P.hoja2)); } }
  if (luz === 'dia') for (let k = 0; k < 2; k++) { const x = Math.round(60 + k * 160 + Math.sin(t * 0.7 + k) * 24), y = Math.round(150 + k * 8 + Math.sin(t * 2.3 + k * 2) * 6), a = Math.sin(t * 16 + k) > 0; const c = k ? P.diente : P.trebol; pset(x, y, c); pset(x - 1, y - (a ? 1 : 0), c); pset(x + 1, y - (a ? 1 : 0), c); pset(x, y + 1, P.grisD); }
  if (noche) for (let k = 0; k < 16; k++) { const x = Math.round(10 + h(k, 1, 762) * 190 + Math.sin(t * 0.6 + k) * 8), y = Math.round(112 + h(k, 2, 762) * 58 + Math.sin(t * 0.9 + k * 1.7) * 5), on = Math.sin(t * (1.3 + h(k, 3, 762)) + k * 2) > 0.3;
    if (!on) continue; pset(x, y, hex('#f0ff90')); for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) pset(x + i, y + j, a_mezcla(R.pget(x + i, y + j), hex('#c8e860'), 0.5)); }
  // de noche, el farolillo de la puerta brilla con su halo
  if (noche) for (let j = -9; j <= 9; j++) for (let i = -9; i <= 9; i++) { const d = Math.hypot(i, j), q = (1 - d / 9) * (0.85 + 0.15 * Math.sin(t * 7)); if (d > 2 && q > 0 && a_umbral(268 + i, 106 + j) < q * 0.7) pset(268 + i, 106 + j, a_mezcla(R.pget(268 + i, 106 + j), P.lampara, 0.35)); }
  // las siluetas que esperan en las ventanas
  if (o.ventana) for (const [x0, y0, x1, y1] of a_VENT_J.slice(2, 4)) { R.recorte([x0, y0, x1, y1]); for (let k = 0; k < 3; k++) { const cx = x0 + 3 + k * 6, cy = y0 + 6 + (k % 2) * 2 + Math.round(Math.sin(t * 1.3 + k * 2 + x0) * 0.7), c = noche ? hex('#4a3a3a') : hex('#2a2030'); disco(cx, cy, 2.4, c); disco(cx, cy + 7, 4.2, c); } R.recorte(null); }
  // la nave de los 4 baja con su haz de luz y se posa detrás de la valla (que la tapa)
  let nave = null;
  if ((o.nave ?? 0) > 0) { const u = a_lim(o.nave), e = 1 - (1 - Math.min(1, u / 0.85)) ** 3, nx = Math.round(150 + Math.sin(u * 9) * (1 - e) * 10), ny = Math.round(-20 + e * 124 + (u >= 0.85 ? Math.sin(t * 2) * 0.4 : 0)); nave = [nx, ny];
    if (u < 0.92) for (let y = ny + 4; y <= 126; y++) { const w = Math.round(6 + (y - ny) * 0.28); for (let x = nx - w; x <= nx + w; x++) if (a_umbral(x, y) < 0.35 * (1 - (y - ny) / 160)) pset(x, y, a_mezcla(R.pget(x, y), P.cupulaL, 0.45)); }
    a_nave(R, nx, ny, t, a_lim((u - 0.85) / 0.15));
    for (let y = Math.max(0, ny - 20); y <= Math.min(179, ny + 14); y++) for (let x = nx - 26; x <= nx + 26; x++) { const i = y * 320 + x; if (M[i] === 2) B[i] = b[i]; } }
  // el fogonazo: la columna de luz, el anillo que se abre tumbando la hierba en un círculo claro y las chispas
  const [fx, fy] = [165, 130];
  if (fog > 0) {
    if (fog < 0.3) { const a = 1 - Math.abs(fog - 0.12) / 0.18; for (let i = 0; i < 57600; i++) if (a_umbral(i % 320, (i / 320) | 0) < a * 0.5) B[i] = a_mezcla(B[i], hex('#e8f0ff'), 0.55);
      for (let y = 0; y <= fy; y++) { const w = Math.round((3 + (y / fy) * 4) * a); for (let x = fx - w; x <= fx + w; x++) pset(x, y, Math.abs(x - fx) < w * 0.5 ? C.blanco : hex('#a8d0ff')); } }
    if (fog > 0.1) { const u = (fog - 0.1) / 0.9, rx = 10 + u * 74, ry = rx * 0.22, cP = L(hex('#a8d870'));
      for (let j = -Math.ceil(ry); j <= ry; j++) for (let i = -Math.ceil(rx); i <= rx; i++) { const d = Math.hypot(i / rx, j / ry), x = fx + i, y = fy + j; if (d > 1 || y < 127) continue; const k = y * 320 + x; if (x < 0 || x > 319 || M[k] !== 3) continue;
        if (d > 0.8 && u < 0.9) B[k] = a_mezcla(B[k], d > 0.92 ? C.blanco : hex('#a8d0ff'), 0.85 * (1 - u * 0.8)); else if (d < 0.78) { const an = Math.atan2(j * 4.5, i), sp = ((an * 6 + d * 9) % 1 + 1) % 1; B[k] = sp < 0.45 ? cP : a_mezcla(B[k], cP, 0.4); if (d < 0.2 && u < 0.6) B[k] = a_mezcla(B[k], C.blanco, 0.5 * (1 - u)); } }
      for (let k = 0; k < 18; k++) { const a = h(k, 1, 763) * 6.283, v = 30 + h(k, 2, 763) * 60, uu = Math.min(u * 1.4, 1), x = Math.round(fx + Math.cos(a) * v * uu), y = Math.round(fy - 6 + Math.sin(a) * v * uu * 0.3 - 20 * uu + 34 * uu * uu); if (uu < 1 && y < 178) { pset(x, y, k % 3 ? hex('#cfe8ff') : C.blanco); if (k % 2) pset(x, y - 1, hex('#8ab8ff')); } } }
  }
  return { encuadre: 'jardin', camara: 'general', luz, suelo: 158, libre: [100, 230], porche: 128, puerta: [250, 101, 262, 127], columpio: { x: sw.x, y: sw.y, actor: [Math.round(sw.x) - 7, Math.round(sw.y) + 8] }, destello: [fx, fy], nave };
}

// dónde está la tabla del columpio en el instante t (o.columpio: la amplitud del vaivén, 0–1)
function a_columpio(t, o) { const am = a_lim(o.columpio ?? 0), th = am * 0.42 * Math.sin(t * 2.1), L = 46; return { x: 70 + Math.sin(th) * L, y: 86 + Math.cos(th) * L, th }; }

// la tabla del columpio: madera con su canto de luz y los nudos de las cuerdas
function a_tablaColumpio(R, sw, L) {
  const P = a_P, x = Math.round(sw.x), y = Math.round(sw.y);
  R.rect(x - 9, y - 1, x + 9, y + 1, L(P.puertaS)); R.rect(x - 9, y - 1, x + 9, y - 1, L(P.puertaL)); R.rect(x - 8, y, x + 8, y, L(P.puerta)); R.rect(x - 9, y + 2, x + 9, y + 2, L(P.tejaD));
  for (const s of [-7, 7]) { R.rect(x + s - 1, y - 2, x + s + 1, y + 2, L(P.cuerdaS)); R.pset(x + s, y - 2, L(P.cuerda)); R.pset(x + s, y + 3, L(P.cuerda)); }
}

function a_jardinDelante(R, t, o) {
  const { rect, pset } = R, P = a_P, luz = ['noche', 'dia'].includes(o.luz) ? o.luz : 'tarde', L = (c) => a_tono(c, luz);
  // la tabla del columpio y el final de sus cuerdas, por delante de quien se sienta
  const sw = a_columpio(t, o);
  for (const [px, py, s] of [[62, 88, -7], [78, 84, 7]]) { const x1 = sw.x + s, y1 = sw.y; for (let k = 0; k <= 9; k++) { const u = 1 - k / 46; R.pset(Math.round(px + (x1 - px) * u), Math.round(py + (y1 - py) * u), L(P.cuerda)); } }
  a_tablaColumpio(R, sw, L);
  // un trozo de la valla de delante, abajo a la izquierda, con su sombra
  for (let k = 0; k < 4; k++) { const x0 = -2 + k * 9; rect(x0, 166, x0 + 5, 180, L(P.valla)); rect(x0 + 5, 166, x0 + 5, 180, L(P.vallaS)); rect(x0 + 1, 165, x0 + 4, 165, L(P.valla)); rect(x0 + 2, 163, x0 + 3, 164, L(P.valla)); pset(x0 + 4, 165, L(P.vallaS)); }
  rect(0, 169, 36, 170, L(P.vallaS)); rect(0, 175, 36, 176, L(P.vallaS));
  // hierba alta y flores en las esquinas de abajo, que se mecen
  const mata = (x0, x1, sem) => { for (let x = x0; x <= x1; x++) { const alto = 6 + Math.round(h(x, sem, 770) * 10), s = Math.sin(t * 2.1 + x * 0.35) * (0.6 + racha * 0.5); for (let j = 0; j < alto; j++) { const xx = Math.round(x + s * j / alto * 2.4), y = 179 - j; pset(xx, y, L(j > alto - 3 ? P.hoja3 : (x + sem) % 3 ? P.hoja1 : P.hoja2)); }
      if (h(x, sem, 771) < 0.14) { const xx = Math.round(x + s * 2.4), y = 179 - alto - 1, c = [P.diente, P.rosa, P.trebol, P.hortensia][(x + sem) % 4]; pset(xx, y, L(c)); pset(xx + 1, y, L(c)); pset(xx, y - 1, L(c)); pset(xx + 1, y + 1, L(P.hoja1)); } } };
  const racha = 0.6 + 0.4 * Math.sin(t * 0.9);
  mata(0, 44, 1); mata(286, 319, 2);
  return {};
}

const a_HUECO = [146, 78, 178, 132], a_VENT_P = [[50, 69, 98, 116], [214, 69, 262, 116]];

// lo que se ve por una ventana del porche: el cuarto de dentro (papel pintado, un cuadro, una lámpara con su pantalla,
// el respaldo de un sofá) y las cortinas de cuadros recogidas; de día y al atardecer, el reflejo del cristal encima
function a_ventanaDentro(R, x0, y0, x1, y1, luz, k) {
  const P = a_P, noche = luz === 'noche', pared = noche ? hex('#c89a62') : a_tono(hex('#a88a6a'), luz), paredS = noche ? hex('#a87a4a') : a_tono(hex('#8a6e54'), luz);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) R.pset(x, y, (x - x0) % 6 < 1 ? paredS : (y + (x >> 2)) % 7 === 0 ? paredS : pared);
  const L = (c) => (noche ? c : a_tono(a_mezcla(c, hex('#30283a'), 0.25), luz));
  if (k === 0) { R.rect(x0 + 18, y0 + 8, x0 + 30, y0 + 18, L(P.puertaS)); R.rect(x0 + 19, y0 + 9, x0 + 29, y0 + 17, L(hex('#7aa0b8'))); R.rect(x0 + 19, y0 + 14, x0 + 29, y0 + 17, L(hex('#6a8a4a')));   // un paisaje enmarcado
    R.rect(x0 + 6, y0 + 32, x1 - 6, y1, L(hex('#6a4a5a'))); R.rect(x0 + 6, y0 + 32, x1 - 6, y0 + 33, L(hex('#8a6a7a'))); for (let x = x0 + 10; x < x1 - 6; x += 9) R.rect(x, y0 + 34, x, y1, L(hex('#5a3a4a')));   // el respaldo del sofá
    R.rect(x1 - 12, y0 + 14, x1 - 6, y0 + 20, noche ? P.lamparaL : L(hex('#e8d8b0'))); R.rect(x1 - 10, y0 + 21, x1 - 9, y0 + 31, L(P.grisD)); }
  else { R.rect(x0 + 6, y0 + 6, x0 + 22, y1, L(P.puertaS)); for (let y = y0 + 9; y < y1; y += 7) { R.rect(x0 + 7, y, x0 + 21, y, L(P.puerta)); for (let x = x0 + 8; x < x0 + 21; x += 2) R.rect(x, y - 5, x, y - 1, L([P.cortina, P.contra, P.diente, P.vidrioL][(x + y) % 4])); } // la librería
    R.rect(x0 + 30, y0 + 22, x0 + 42, y1, L(hex('#7a5034'))); R.rect(x0 + 32, y0 + 25, x0 + 40, y0 + 31, noche ? P.lamparaS : L(hex('#c8a060'))); R.disco(x0 + 34, y0 + 36, 1.5, L(P.diente)); R.disco(x0 + 38, y0 + 36, 1.5, L(P.diente)); }   // la radio de mueble
  // las cortinas de cuadros, recogidas con su lazo
  for (let y = y0; y <= y1; y++) { const w = Math.max(2, 9 - Math.round(Math.max(0, y - y0 - 18) * 0.25) + (y > y0 + 30 ? Math.round((y - y0 - 30) * 0.35) : 0));
    for (let i = 0; i < w; i++) for (const x of [x0 + i, x1 - i]) { let c = ((x >> 1) + (y >> 1)) & 1 ? P.cortina : P.cortinaL; if (i === w - 1) c = P.cortinaS; R.pset(x, y, noche ? a_mezcla(c, P.lampara, 0.3) : a_tono(c, luz)); } }
  for (const x of [x0 + 4, x1 - 4]) R.rect(x - 1, y0 + 30, x + 1, y0 + 31, noche ? P.lamparaS : a_tono(P.cortinaS, luz));
  R.rect(x0 - 1, y0 + 1, x1 + 1, y0 + 2, a_tono(P.puertaS, luz));   // la barra
  if (!noche) for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const d = (x - x0) - (y - y0) * 0.8; if ((d > 6 && d < 10) || (d > 14 && d < 15)) R.pset(x, y, a_mezcla(R.pget(x, y), luz === 'tarde' ? hex('#ffd0a0') : hex('#e0f0ff'), 0.4)); }
}

function a_porcheFijo(R, luz, b, M) {
  const { rect, pset, linea, disco, poligono } = R, B = R.buf, P = a_P, noche = luz === 'noche';
  // ── por el final del porche, a la izquierda: las colinas, el campo, el césped y la copa del roble que asoma
  a_colinas(R, 100, 6, 108, P.colina0, P.bruma, 0.7, { arboles: P.colina1, n: 10 });
  for (let y = 108; y <= 116; y++) for (let x = 0; x < 30; x++) pset(x, y, (x + y * 2) % 5 === 0 ? C.trigoS : C.trigo);
  for (let y = 117; y <= 132; y++) for (let x = 0; x < 30; x++) pset(x, y, h(x, y, 780) < 0.15 ? P.cespedS : y % 4 ? P.cesped : P.cespedL);
  for (let y = 9; y <= 44; y++) for (let x = 0; x < 28; x++) { const v = 1 - Math.hypot(x + 6, (y - 20) * 1.2) / 26, n = h(x >> 1, y >> 1, 781); if (v > 0 && !(v < 0.15 && n < 0.5) && n > 0.06) pset(x, y, v + n * 0.5 > 0.8 ? P.hoja3 : v + n * 0.5 > 0.5 ? P.hoja2 : P.hoja1); }
  for (let y = 116; y <= 132; y++) for (let x = 0; x < 28; x++) { if (y === 116 || y === 117) pset(x, y, y === 116 ? P.marco : P.marcoS); else if (y >= 129) pset(x, y, P.marcoS); else if (x % 4 === 1) pset(x, y, P.marco); else if (x % 4 === 2) pset(x, y, P.marcoS); }   // la barandilla del fondo
  // ── la viga del porche arriba, el poste de la esquina y la pared de tablas (en sombra arriba, bajo el tejadillo)
  rect(0, 0, 319, 6, a_mezcla(P.marco, P.gris, 0.35)); rect(0, 7, 319, 7, a_mezcla(P.marcoS, P.gris, 0.3)); rect(0, 8, 319, 8, P.tablaJ);
  const T5 = [C.tabla, C.tablaS, P.tablaJ, P.tablaL];
  const WP = new Uint32Array(57600);   // el color de pared de cada píxel (para marcar luego en M lo que sigue siendo pared: 1)
  for (let y = 9; y <= 131; y++) for (let x = 34; x < 320; x++) { let c = a_tablaCol(x, y, 9, T5, 5, 6); const sh = a_lim((46 - y) / 38) * 0.42 + (x > 270 && y < 48 ? 0.12 : 0); if (sh > 0 && a_umbral(x, y) < sh * 1.6) c = a_mezcla(c, hex('#5a6070'), 0.3); B[y * 320 + x] = c; WP[y * 320 + x] = c; }
  rect(34, 9, 37, 131, P.marco); rect(37, 9, 37, 131, P.marcoS);
  rect(28, 7, 33, 132, P.marco); rect(32, 7, 33, 132, P.marcoS); rect(28, 7, 28, 132, P.tablaL); for (const y of [38, 39, 108, 109]) rect(27, y, 34, y, y % 2 ? P.marcoS : P.marco);
  rect(34, 128, 319, 131, P.marco); rect(34, 131, 319, 131, P.marcoS);   // el zócalo
  // ── las dos ventanas de guillotina con sus contraventanas, y la jardinera de geranios bajo la de la izquierda
  for (const [k, [x0, y0, x1, y1]] of a_VENT_P.entries()) { a_ventana(R, x0, y0, x1, y1, { contra: true, cristal: false }); a_ventanaDentro(R, x0, y0, x1, y1, 'dia', k); const mid = Math.round((y0 + y1) / 2); rect(x0 - 1, mid - 1, x1 + 1, mid, P.marco); rect(x0 - 1, mid + 1, x1 + 1, mid + 1, P.marcoS); rect(Math.round((x0 + x1) / 2), y0, Math.round((x0 + x1) / 2), y1, P.marco); }
  rect(45, 121, 103, 128, P.puerta); rect(45, 121, 103, 121, P.puertaL); rect(45, 128, 103, 128, P.puertaS); for (let x = 49; x < 103; x += 9) rect(x, 123, x, 127, P.puertaS);
  for (let k = 0; k < 10; k++) { const cx = 49 + k * 6 + Math.round(h(k, 1, 782) * 2), cy = 118 - Math.round(h(k, 2, 782) * 3); disco(cx, cy + 1, 3.5, P.hoja1); disco(cx - 1, cy, 2.5, P.hoja2); pset(cx - 2, cy - 1, P.hoja3);
    if (k % 2 === 0) { disco(cx + 1, cy - 4, 2.2, P.cortinaS); disco(cx, cy - 5, 1.7, P.cortina); pset(cx - 1, cy - 6, hex('#f08070')); } }
  // ── la puerta: el marco con su cornisa, y el recibidor de dentro (papel pintado cálido, la alfombra, el perchero
  // con el sombrero y el abrigo, la mesita con su lámpara); la hoja y la mosquitera se pintan en cada fotograma
  rect(138, 66, 186, 69, P.marco); rect(138, 69, 186, 70, P.marcoS); rect(140, 70, 184, 77, P.marco); rect(140, 77, 184, 77, P.marcoS); rect(140, 70, 145, 132, P.marco); rect(179, 70, 184, 132, P.marco); rect(145, 78, 145, 132, P.marcoS); rect(184, 70, 184, 132, P.marcoS);
  { const [x0, y0, x1, y1] = a_HUECO, pa = hex('#d8a868'), paS = hex('#b88848'), su = hex('#8a5a34'), suS = hex('#6a4024');
    for (let y = y0; y < y1; y++) for (let x = x0; x <= x1; x++) { let c;
      if (y < 118) c = y === 106 ? hex('#f0d8a8') : y > 106 ? ((x & 3) === 0 ? paS : hex('#c89858')) : ((x >> 2) + (y >> 2)) % 3 === 0 ? paS : pa;
      else { const u = (x - 162) / (y - 100); c = Math.abs(u) < 0.5 ? (((y - 118) >> 1) % 3 === 0 ? hex('#7a2a2a') : hex('#a83a34')) : (x % 5 === 0 ? suS : su); }
      B[y * 320 + x] = c; }
    for (let y = y0; y < y0 + 4; y++) for (let x = x0; x <= x1; x++) if (a_umbral(x, y) < 0.5) B[y * 320 + x] = a_mezcla(B[y * 320 + x], hex('#5a3a2a'), 0.5);
    rect(150, 86, 151, 118, P.puertaS); rect(147, 86, 154, 87, P.puertaS); disco(150, 89, 3, hex('#4a4a5a')); rect(146, 91, 155, 91, hex('#3a3a4a'));   // el perchero con el sombrero
    rect(148, 93, 153, 108, hex('#6a5a4a')); rect(148, 93, 148, 108, hex('#4a3e34'));   // el abrigo colgado
    rect(166, 108, 176, 109, P.puertaS); rect(167, 110, 167, 118, P.puertaS); rect(175, 110, 175, 118, P.puertaS);   // la mesita
    poligono([[168, 98], [174, 98], [176, 104], [166, 104]], hex('#f8e0a0')); rect(170, 104, 171, 107, P.grisD); rect(168, 107, 173, 107, P.grisD); }
  // el timbre de latón junto a la jamba, el farol, las botellas de leche y la maceta de geranios
  rect(186, 101, 189, 107, hex('#8a6a2a')); rect(187, 102, 188, 106, hex('#d8a840')); disco(187.5, 104, 1, hex('#f8f0c0')); pset(187, 103, C.blanco);
  rect(197, 80, 198, 84, P.grisD); rect(194, 84, 202, 85, P.grisD); rect(195, 86, 201, 95, P.grisD); rect(196, 87, 200, 94, noche ? P.lamparaL : hex('#e8dcb8')); rect(198, 87, 198, 94, P.grisD); rect(194, 96, 202, 97, P.grisD); pset(198, 98, P.grisD);
  { const cx = 116; for (let k = 0; k < 3; k++) { const bx = cx + 2 + k * 5; rect(bx, 125, bx + 3, 135, C.blanco); rect(bx + 1, 122, bx + 2, 124, C.blanco); rect(bx + 1, 121, bx + 2, 121, k === 1 ? P.bandRoja : P.aceroL); rect(bx + 3, 126, bx + 3, 135, P.grisL); }
    rect(cx, 129, cx + 18, 129, P.aceroS); rect(cx, 135, cx + 18, 136, P.aceroS); for (let x = cx; x <= cx + 18; x += 3) rect(x, 129, x, 136, P.aceroS); }
  { const cx = 196; poligono([[cx - 6, 126], [cx + 6, 126], [cx + 4, 136], [cx - 4, 136]], hex('#c0603a')); rect(cx - 7, 125, cx + 7, 126, hex('#d8784a')); rect(cx + 3, 127, cx + 4, 135, hex('#9a4a2a'));
    for (let k = 0; k < 7; k++) { const x = cx - 6 + k * 2, y = 120 - Math.round(h(k, 3, 783) * 4); disco(x, y + 2, 2.3, P.hoja1); pset(x - 1, y + 1, P.hoja2); } for (const [x, y] of [[cx - 3, 116], [cx + 2, 115], [cx + 5, 118]]) { disco(x, y, 2, P.cortinaS); disco(x - 0.5, y - 0.5, 1.5, P.cortina); } }
  // el buzón de pared junto a la puerta, la herradura encima, el termómetro de chapa, las botas de agua y la escoba
  rect(120, 90, 134, 101, P.grisD); rect(121, 91, 133, 95, P.grisS); rect(120, 90, 134, 91, P.gris); rect(126, 97, 128, 98, P.aceroL); rect(122, 102, 132, 104, a_mezcla(P.cortinaL, P.gris, 0.2)); rect(123, 102, 131, 102, P.cortina);
  for (let a = 0; a <= 3.14; a += 0.15) pset(Math.round(162 + Math.cos(a) * 5), Math.round(58 - Math.sin(a) * 5), P.aceroS); pset(157, 59, P.aceroS); pset(167, 59, P.aceroS); pset(162, 53, P.aceroL);
  rect(276, 74, 282, 102, hex('#b8c0c8')); rect(277, 75, 281, 101, hex('#e8ecf0')); rect(279, 78, 279, 97, P.grisL); rect(279, 88, 279, 97, P.bandRoja); disco(279, 98, 1.6, P.bandRoja); for (let y = 79; y < 97; y += 3) pset(280, y, P.grisS);
  for (const bx of [104, 111]) { rect(bx, 124, bx + 4, 135, hex('#3a4a3a')); rect(bx + 4, 132, bx + 6, 135, hex('#3a4a3a')); rect(bx, 124, bx + 4, 124, hex('#5a6a5a')); rect(bx + 1, 125, bx + 1, 133, hex('#4a5a4a')); }
  linea(292, 92, 288, 128, P.puerta); linea(293, 92, 289, 128, P.puertaL); poligono([[284, 126], [293, 126], [296, 136], [281, 136]], C.trigoS); for (let x = 283; x < 296; x += 2) linea(x, 128, x - 1 + (x > 289 ? 2 : 0), 136, C.trigo); rect(284, 127, 293, 128, P.bandRoja);
  // ── el suelo de tablas grises en perspectiva, con las juntas, las cabezas de las tablas, el desgaste ante la puerta,
  // y la luz: al atardecer, franjas cálidas con las sombras de los balaustres; de noche, la luz de las ventanas y el farol
  for (let y = 132; y < 180; y++) { const z = 1400 / (y - 40); for (let x = 0; x < 320; x++) { const u = (x - 160) / (y - 40) * 9, bi = Math.floor(u), fr = u - bi, j = (((z + bi * 3.7) % 9) + 9) % 9;
    let c = fr < 0.09 ? P.grisS : j < 0.35 ? P.grisS : h(bi, Math.floor((z + bi * 3.7) / 9), 784) < 0.3 ? a_mezcla(P.gris, P.grisL, 0.5) : P.grisL;
    if (h(x, y, 785) < 0.04) c = P.gris; if (Math.abs(x - 162) < 14 + (y - 132) * 0.5 && y < 150 && h(x >> 1, y, 786) < 0.25) c = P.tierraL;
    if (y < 135) c = a_mezcla(c, P.grisD, 0.45 - (y - 132) * 0.12);
    B[y * 320 + x] = c; } }
  if (luz === 'tarde' || luz === 'dia') { const cl = luz === 'tarde' ? hex('#ffc880') : C.blanco, k0 = luz === 'tarde' ? 0.9 : 0.4;
    for (let y = 139; y < 180; y++) for (let x = 0; x < 320; x++) { const s = x + (y - 132) * k0, m = ((s % 58) + 58) % 58; if (m > 34) continue; if (((s % 6) + 6) % 6 < 2) continue; if (a_umbral(x, y) < 0.55) B[y * 320 + x] = a_mezcla(B[y * 320 + x], cl, 0.32); } }
  // los escalones que bajan, por delante en el centro
  rect(100, 174, 220, 174, P.grisL); rect(100, 175, 220, 177, P.gris); rect(100, 178, 220, 179, P.grisL); rect(100, 175, 101, 179, P.grisS); rect(219, 175, 220, 179, P.grisS);
  a_teñir(B, luz);
  for (let i = 0; i < 57600; i++) if (WP[i] && M[i] !== 4 && B[i] === a_tono(WP[i], luz)) M[i] = 1;
  // el cristal de las ventanas a la luz que toca (lo de dentro, con el tono de su luz)
  for (const [k, [x0, y0, x1, y1]] of a_VENT_P.entries()) { a_ventanaDentro(R, x0, y0, x1, y1, luz, k); const mid = Math.round((y0 + y1) / 2); rect(x0 - 1, mid - 1, x1 + 1, mid, a_tono(P.marco, luz)); rect(x0 - 1, mid + 1, x1 + 1, mid + 1, a_tono(P.marcoS, luz)); rect(Math.round((x0 + x1) / 2), y0, Math.round((x0 + x1) / 2), y1, a_tono(P.marco, luz)); for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) M[y * 320 + x] = 4; }
  if (noche) {   // la luz de las ventanas y del farol sobre el suelo y la pared
    for (const [x0, , x1, y1] of a_VENT_P) for (let y = 134; y < 168; y++) { const d = Math.round((y - 134) * 0.4); for (let x = x0 - d; x <= x1 + d; x++) if (a_umbral(x, y) < 0.42 - (y - 134) * 0.011) pset(x, y, a_mezcla(R.pget(x, y), P.lampara, 0.35)); }
    for (let y = 70; y < 150; y++) for (let x = 168; x < 230; x++) { const d = Math.hypot(x - 198, (y - 92) * (y > 132 ? 2.2 : 1)); if (d < 40 && a_umbral(x, y) < (1 - d / 40) * 0.8) pset(x, y, a_mezcla(R.pget(x, y), P.lampara, 0.3)); }
  }
}
// la hoja de la puerta y la mosquitera, abiertas según u (0 cerrada, 1 abierta: la hoja hacia dentro y la mosquitera
// hacia fuera, las dos con las bisagras a la izquierda); devuelve dónde acaba lo que tapan
function a_puertaP(R, u, L) {
  const P = a_P, th = u * 1.32, c = Math.cos(th), s = Math.sin(th), [x0, y0, x1, y1] = a_HUECO, W = x1 - x0;
  // la hoja de madera: panel de cristal arriba con su visillo, cuatro cuarterones abajo, el pomo
  const w = Math.max(2, W * c), xa = x0, xb = x0 + w, ta = y0, tb = y0 + 3 * s, ba = y1, bb = y1 - 2 * s, osc = s * 0.45;
  R.poligono([[xa, ta], [xb + 1, tb], [xb + 1, bb], [xa, ba]], (x, y) => { const fx = (x - xa) / Math.max(1, w), yt = ta + (tb - ta) * fx, yb2 = ba + (bb - ba) * fx, fy = (y - yt) / Math.max(1, yb2 - yt);
    let col = P.puerta; if (fx < 0.08 || fx > 0.92 || fy < 0.04 || fy > 0.96) col = P.puertaS;
    else if (fy < 0.42 && fx > 0.18 && fx < 0.82 && fy > 0.1) col = (fy > 0.14 && ((x + y) & 1)) ? hex('#f4ead8') : hex('#d8c8a8');
    else if (fy > 0.5) { const px = fx < 0.5 ? (fx - 0.16) / 0.28 : (fx - 0.56) / 0.28, py = fy < 0.72 ? (fy - 0.52) / 0.17 : (fy - 0.76) / 0.17; if (px > 0 && px < 1 && py > 0 && py < 1) col = py < 0.12 ? P.puertaS : px > 0.9 ? P.puertaL : P.puertaL; }
    return L(a_mezcla(col, P.puertaS, osc)); });
  if (w > 8) R.disco(xa + w * 0.86, (ta + ba) / 2 + 4, 1.2, L(hex('#d8a840')));
  if (u > 0.05) R.rect(Math.round(xb), Math.round(tb), Math.round(xb) + 1, Math.round(bb), L(P.puertaL));
  // la mosquitera, por fuera: el bastidor de madera clara, la malla tramada, las escuadras y el muelle
  const w2 = Math.max(2, (W + 1) * Math.cos(th * 1.04)), xc = x0 + w2, tc = y0 - 2 * s, bc = y1 + 1 * s, fr = L(hex('#c8945a')), frS = L(hex('#94683a')), malla = L(P.grisD);
  R.poligono([[x0, y0], [xc + 1, tc], [xc + 1, bc], [x0, y1]], (x, y) => { const fx = (x - x0) / Math.max(1, w2), yt = y0 + (tc - y0) * fx, yb2 = y1 + (bc - y1) * fx, fy = (y - yt) / Math.max(1, yb2 - yt);
    if (fx < 0.07 || fx > 0.93 || fy < 0.04 || fy > 0.95 || Math.abs(fy - 0.5) < 0.025) return fx > 0.93 || fy > 0.95 ? frS : fr;
    if ((fx < 0.18 && fy < 0.12 && fx * 6 + fy * 8 > 1.3) || (fx > 0.82 && fy < 0.12 && (1 - fx) * 6 + fy * 8 > 1.3)) return fr;   // las escuadras caladas
    const cc = R.pget(x, y); return ((x + y) & 1) ? a_mezcla(cc, malla, 0.42) : a_mezcla(cc, malla, 0.18); });
  if (w2 > 8) { R.rect(Math.round(xc - w2 * 0.1), 104, Math.round(xc - w2 * 0.1) + 1, 107, L(P.aceroL)); R.linea(x0 + 2, 90, Math.round(x0 + w2 * 0.35), 92, L(P.aceroS)); }
  return Math.ceil(Math.max(xb, xc)) + 2;
}

// la mecedora del porche, de perfil, que se mece con el gato dormido encima (x: el centro de las patas, suelo)
function a_mecedora(R, x, suelo, t, L, conGato = true) {
  const P = a_P, a = Math.sin(t * 1.3) * 0.09, rot = (px, py) => { const dx = px - x, dy = py - suelo; return [x + dx * Math.cos(a) - dy * Math.sin(a), suelo + dx * Math.sin(a) + dy * Math.cos(a)]; };
  const ln = (x0, y0, x1, y1, c) => { const [ax, ay] = rot(x0, y0), [bx, by] = rot(x1, y1); R.linea(ax, ay, bx, by, c); R.linea(ax + 1, ay, bx + 1, by, c); }, M0 = L(P.puertaS), M1 = L(P.puerta), M2 = L(P.puertaL);
  for (let i = -14; i < 14; i++) { const y0 = suelo - 1 + (i * i) / 70, y1 = suelo - 1 + ((i + 1) * (i + 1)) / 70; ln(x + i, y0, x + i + 1, y1, M0); ln(x + i, y0 - 1, x + i + 1, y1 - 1, M1); }   // el balancín curvo
  ln(x - 9, suelo - 2, x - 9, suelo - 16, M0); ln(x + 7, suelo - 2, x + 7, suelo - 16, M0);   // las patas
  ln(x - 11, suelo - 16, x + 9, suelo - 16, M2); ln(x - 11, suelo - 15, x + 9, suelo - 15, M1); ln(x - 11, suelo - 14, x + 9, suelo - 14, M0);   // el asiento
  ln(x + 8, suelo - 16, x + 12, suelo - 44, M0); ln(x + 9, suelo - 16, x + 13, suelo - 44, M1); for (let k = 0; k < 4; k++) ln(x + 9 + k * 0.6, suelo - 20 - k * 6, x + 4 + k * 0.6, suelo - 20 - k * 6, M2);   // el respaldo de travesaños
  ln(x + 12, suelo - 44, x + 6, suelo - 45, M1); ln(x - 10, suelo - 25, x + 10, suelo - 25, M2); ln(x - 10, suelo - 24, x - 10, suelo - 16, M0);   // el copete y el brazo
  if (conGato) { const r2 = Math.sin(t * 2.2) > 0.6 ? 1 : 0, g = L(P.gato), gS = L(P.gatoS), gL = L(P.gatoL);
    for (let j = -4; j <= 0; j++) for (let i = -7; i <= 6; i++) { const e = (i / 7) ** 2 + ((j + 1) / (3.6 + r2 * 0.4)) ** 2; if (e > 1) continue; const [px, py] = rot(x - 2 + i, suelo - 17 + j); R.pset(px, py, e > 0.75 ? gS : j < -2 && i < 0 ? gL : g); }
    const [hx, hy] = rot(x - 9, suelo - 19); R.disco(hx, hy, 2.2, g); R.pset(hx - 2, hy - 2, gS); R.pset(hx, hy - 3, gS); R.pset(hx - 1, hy, gS);
    const [cx, cy] = rot(x + 5, suelo - 15); R.linea(cx, cy, cx + 3, cy + 3 + Math.round(Math.sin(t * 1.1)), gS); }
}

function a_porche(R, t, o) {
  const { rect, pset, linea, disco } = R, P = a_P, luz = ['noche', 'dia'].includes(o.luz) ? o.luz : 'tarde', L = (c) => a_tono(c, luz), noche = luz === 'noche';
  a_cielo(R, t, { hor: 104, luz, sol: null, luna: [14, 60, 4], cumulos: 3 });
  const { b, M } = a_capa(R, 'porche|' + luz, (b2, M2) => a_porcheFijo(R, luz, b2, M2)), B = R.buf;
  a_encima(R, b, 0, 133);
  const racha = 0.6 + 0.4 * Math.sin(t * 0.9);
  // de noche, el recibidor encendido (cálido) se repinta desde la capa de la tarde
  if (noche) { const tb = a_capa(R, 'porche|tarde', (b2, M2) => a_porcheFijo(R, 'tarde', b2, M2)).b, [x0, y0, x1, y1] = a_HUECO; for (let y = y0; y < y1; y++) for (let x = x0; x <= x1; x++) B[y * 320 + x] = a_mezcla(tb[y * 320 + x], P.lampara, 0.12); }
  // pájaros por el hueco del final del porche
  if (!noche) { R.recorte([0, 9, 27, 104]); a_pajaros(R, t, 3, 50, 90, a_CC.ave, 5); R.recorte(null); }
  // la hoja del roble que asoma se mece
  for (let k = 0; k < 6; k++) if (Math.sin(t * 2 + k * 1.9) > 0.3) pset(Math.round(4 + h(k, 1, 787) * 20 + Math.sin(t * 1.1) * racha), Math.round(14 + h(k, 2, 787) * 24), L(P.hoja4));
  // las siluetas que esperan en la ventana de la izquierda (la grande de piedra, la del pelo de punta, dos más)
  if (o.ventana) { const [x0, y0, x1, y1] = a_VENT_P[0], c = noche ? hex('#4a2e2a') : hex('#2a2030'); R.recorte([x0, y0, x1, y1]);
    for (const [k, cx, top, r, w] of [[0, 59, 82, 3.2, 6], [1, 70, 78, 3.4, 6], [2, 83, 84, 4.6, 9], [3, 93, 80, 3, 5]]) { const by = Math.round(Math.sin(t * 1.4 + k * 1.7) * 0.8); disco(cx, top + by, r, c); for (let y = top + by + r; y <= y1; y++) { const ww = Math.min(w, (y - top - by - r) * 1.5 + 2); for (let x = cx - ww; x <= cx + ww; x++) pset(x, y, c); }
      if (k === 1) for (let i = -3; i <= 3; i += 2) pset(cx + i, top + by - r - 1, c); }
    R.recorte(null); }
  // la puerta y la mosquitera
  const libreX = a_puertaP(R, a_lim(o.puerta ?? 0), L);
  // el farol: de noche brilla con su halo y las polillas dan vueltas
  if (noche) { for (let j = -16; j <= 16; j++) for (let i = -16; i <= 16; i++) { const d = Math.hypot(i, j), q = (1 - d / 16) * (0.9 + 0.1 * Math.sin(t * 9)); if (d > 4 && q > 0 && a_umbral(198 + i, 90 + j) < q * 0.6) pset(198 + i, 90 + j, a_mezcla(R.pget(198 + i, 90 + j), P.lampara, 0.3)); }
    for (let k = 0; k < 3; k++) { const a = t * (3 + k) + k * 2, x = Math.round(198 + Math.cos(a) * (7 + k * 2)), y = Math.round(90 + Math.sin(a * 1.3) * (5 + k)); pset(x, y, hex('#e8e0d0')); pset(x + (Math.sin(t * 30 + k) > 0 ? 1 : -1), y, hex('#b8b0a0')); } }
  // las sombras de las hojas del roble en la pared (con sol; de noche, la luna que se cuela entre ellas): manchas que
  // tiemblan con la racha, más densas cerca del árbol (a la izquierda) y que se pierden hacia la puerta; nunca detrás de Atom
  { const SO = noche ? hex('#8a9ad8') : L(hex('#5a4a6a')), FS = noche ? 0.13 : 0.2;   // (de noche, la luna entre las hojas: manchas claras)
    for (let y = 16; y <= 74; y++) for (let x = 38; x < 272; x++) { const i = y * 320 + x; if (M[i] !== 1) continue;
      const w = 1 - (x - 38) / 234 - (y - 10) / 160, v = Math.sin(x * 0.11 + t * 0.6 * racha + Math.sin(y * 0.19 + t * 0.4) * 2.2) * Math.sin(y * 0.23 - t * 0.35 + Math.sin(x * 0.07) * 1.8);
      if (w > 0 && v > 0.42 - w * 0.25 && a_umbral(x, y) < Math.min(1, (v - 0.3) * 3) * w * 1.3) B[i] = a_mezcla(B[i], SO, FS); } }
  // el carillón de viento colgado de la viga (x 214): cinco cañas de latón que se mecen y tintinean con la racha y su vela
  { const cx = 214, a0 = Math.sin(t * 1.7) * 0.09 * racha; linea(cx, 8, cx, 12, L(P.grisD)); rect(cx - 5, 13, cx + 5, 14, L(P.puerta)); rect(cx - 5, 13, cx + 5, 13, L(P.puertaL));
    for (let k = 0; k < 5; k++) { const x0 = cx - 4 + k * 2, len = 9 + ((k * 3) % 5) * 2, a = a0 + Math.sin(t * 3.1 + k * 1.4) * 0.05 * racha, x1 = x0 + Math.sin(a) * len, y1 = 15 + Math.cos(a) * len;
      linea(x0, 15, x1, y1, L(hex('#c8a050'))); pset(Math.round(x0 + Math.sin(a) * 2), 17, L(hex('#f0d890'))); }
    const sx = cx + Math.sin(a0 * 1.4) * 14, sy = 15 + 12; disco(sx, sy, 1.5, L(P.puertaS)); linea(cx, 15, sx, sy, L(P.grisS)); const vx = cx + Math.sin(a0 * 1.8) * 22, vy = 15 + 21; linea(sx, sy, vx, vy, L(P.grisS)); rect(Math.round(vx) - 1, Math.round(vy), Math.round(vx) + 1, Math.round(vy) + 4, L(P.puerta)); pset(Math.round(vx) - 1, Math.round(vy), L(P.puertaL)); }
  // el helecho colgado que se mece con sus cadenas
  { const a = Math.sin(t * 1.2) * 0.05 * (0.5 + racha), px = 242, py = 8, Lc = 18, bx = px + Math.sin(a) * Lc, by = py + Math.cos(a) * Lc;
    for (const s of [-4, 4]) linea(px, py, bx + s, by, L(P.aceroS)); R.poligono([[bx - 6, by], [bx + 6, by], [bx + 4, by + 6], [bx - 4, by + 6]], L(hex('#c0603a'))); rect(Math.round(bx - 6), Math.round(by), Math.round(bx + 6), Math.round(by), L(hex('#d8784a')));
    for (let k = 0; k < 9; k++) { const dx = (k - 4) * 2.2, len = 8 + (k % 3) * 4, sw = Math.sin(t * 1.6 + k) * 0.8; for (let i = 0; i < len; i++) { const x = Math.round(bx + dx + dx * i * 0.12 + sw * i / len), y = Math.round(by - 1 + i * 0.9 - (i < 3 ? 2 - i : 0)); pset(x, y, L(i % 3 ? P.hoja2 : P.hoja1)); if (i % 2 === 0) pset(x + (dx > 0 ? 1 : -1), y, L(P.hoja3)); } } }
  // la mecedora con el gato dormido
  a_mecedora(R, 240, 148, t, L, o.gato !== false);
  // una hoja seca que cruza el suelo con el viento
  { const u = (t * 0.07) % 1, x = Math.round(-10 + u * 340), y = Math.round(168 - Math.abs(Math.sin(t * 3)) * 3); pset(x, y, L(hex('#c8803a'))); pset(x + 1, y, L(hex('#a8602a'))); }
  return { encuadre: 'jardin', camara: 'porche', luz, suelo: 150, libre: [40, 290], hueco: [Math.min(178, libreX), 78, 178, 132], timbre: [188, 104], farol: [198, 90], ventana: a_VENT_P[0].slice(), mecedora: [240, 148] };
}
function a_porcheDelante(R, t, o) {
  const { rect } = R, P = a_P, luz = ['noche', 'dia'].includes(o.luz) ? o.luz : 'tarde', L = (c) => a_tono(c, luz);
  // los postes y la barandilla de delante en las dos esquinas (grandes, porque están cerca)
  for (const [x0, x1, px] of [[0, 38, 0], [290, 319, 312]]) {
    rect(x0, 140, x1, 143, L(P.marco)); rect(x0, 144, x1, 145, L(P.marcoS)); rect(x0, 172, x1, 175, L(P.marcoS));
    for (let x = x0 + 2; x < x1; x += 7) { rect(x, 146, x + 3, 171, L(P.marco)); rect(x + 3, 146, x + 3, 171, L(P.marcoS)); rect(x - 1, 150, x + 4, 151, L(P.marcoS)); }
    rect(px, 100, px + 8, 180, L(P.marco)); rect(px + 6, 100, px + 8, 180, L(P.marcoS)); rect(px - 1, 136, px + 9, 139, L(P.marco)); rect(px - 1, 160, px + 9, 162, L(P.marcoS)); }
  return {};
}

const a_K = pal({
  papel: '#e4d6b0', papelS: '#c8b890', cereza: '#b8483a', hojaP: '#6a8a5a', friso: '#a8ccb4', frisoS: '#7aa48c', techo: '#cfc4a8', techoS: '#a89c80',
  azulejo: '#f0ece0', azulejoS: '#c8c4b8', formica: '#c8403a', formicaL: '#e86a5a', cromo: '#d8dce4', cromoS: '#8a909c', esmalte: '#f2eee4', esmalteS: '#c8c2b4', esmalteD: '#9a9488',
  armario: '#e8e4d4', armarioS: '#b8b4a4', mesa: '#e8d0c0', mesaS: '#c8a898', vinilo: '#c83a34', vinilob: '#8a2620', lino0: '#e8dcc0', lino1: '#a8403a', lino0S: '#c8bca0', lino1S: '#7a2a26',
  escalon: '#9a6a44', escalonL: '#c08a5a', escalonS: '#6a4428', papelN: '#9ab0c8', papelNS: '#7a90a8', sombra: '#1e2236', tetera: '#c83a2e', radio: '#8a5a34', dial: '#ffc860',
  foto: '#d8b888', fotoS: '#8a6a44', fotoD: '#4a3424', marcoF: '#5a3a22', reloj: '#7a4a2a',
});

function a_cocinaFijo(R) {
  const { rect, pset, linea, disco, poligono } = R, B = R.buf, P = a_P, K = a_K;
  // ── el techo de friso con su moldura, y la pared con papel de enrejado y cerezas
  for (let y = 0; y <= 11; y++) for (let x = 0; x < 320; x++) B[y * 320 + x] = x % 6 === 0 ? K.techoS : K.techo;
  rect(0, 12, 319, 13, P.marco); rect(0, 14, 319, 14, K.techoS);
  for (let y = 15; y <= 127; y++) for (let x = 0; x < 196; x++) { const a = (x + y) % 10, b2 = ((x - y) % 10 + 10) % 10; let c = a === 0 || b2 === 0 ? K.papelS : K.papel;
    if ((x % 10 === 5) && (y % 10 === 0)) c = K.cereza; else if ((x % 10 === 6) && (y % 10 === 9)) c = K.hojaP; B[y * 320 + x] = c; }
  for (let y = 100; y <= 127; y++) for (let x = 0; x < 196; x++) B[y * 320 + x] = x % 4 === 0 ? K.frisoS : y === 100 ? P.marco : K.friso;
  rect(0, 99, 195, 100, P.marco); rect(0, 101, 195, 101, K.frisoS); rect(0, 124, 319, 127, P.marcoS); rect(0, 124, 319, 124, P.marco);
  // ── la ventana del fregadero (el cristal y lo que se ve se pintan en cada fotograma), con su alféizar y una planta
  rect(13, 33, 65, 81, P.marco); rect(13, 81, 65, 82, P.marcoS); rect(11, 82, 67, 84, P.marco); rect(11, 85, 67, 85, K.papelS);
  rect(20, 78, 24, 81, hex('#c0603a')); disco(22, 76, 3, P.hoja1); pset(21, 74, P.hoja3); rect(56, 76, 60, 81, hex('#a8c8d8')); rect(57, 75, 59, 75, P.cromoS || K.cromoS);
  // los azulejos blancos del fregadero
  for (let y = 86; y <= 92; y++) for (let x = 6; x <= 76; x++) B[y * 320 + x] = (x % 5 === 0 || y % 4 === 2) ? K.azulejoS : K.azulejo;
  // ── el mueble del fregadero: encimera roja con canto cromado, la pila de esmalte, el grifo de cuello de cisne,
  // el escurreplatos con platos, y los armarios con sus tiradores
  rect(5, 93, 77, 95, K.formica); rect(5, 93, 77, 93, K.formicaL); rect(5, 96, 77, 97, K.cromo); rect(5, 97, 77, 97, K.cromoS);
  for (let y = 98; y <= 123; y++) for (let x = 6; x <= 76; x++) B[y * 320 + x] = K.armario;
  rect(26, 98, 54, 106, K.esmalte); rect(26, 106, 54, 106, K.esmalteS); rect(26, 98, 26, 106, K.esmalteS);
  for (const [a, c] of [[8, 24], [56, 74]]) { rect(a, 109, c, 122, K.armarioS); rect(a + 1, 110, c - 1, 121, K.armario); rect(a + 1, 110, c - 1, 110, C.blanco); rect(Math.round((a + c) / 2) - 2, 112, Math.round((a + c) / 2) + 2, 112, K.cromoS); }
  rect(28, 109, 52, 122, K.armarioS); rect(29, 110, 39, 121, K.armario); rect(41, 110, 51, 121, K.armario); rect(38, 114, 38, 117, K.cromoS); rect(42, 114, 42, 117, K.cromoS);
  rect(6, 123, 76, 124, P.grisD);
  linea(40, 93, 40, 85, K.cromoS); linea(41, 93, 41, 85, K.cromo); linea(41, 85, 45, 84, K.cromo); linea(45, 84, 46, 87, K.cromo); rect(37, 91, 44, 92, K.cromo); pset(36, 91, K.cromoS);
  rect(58, 90, 74, 92, K.cromoS); for (let k = 0; k < 5; k++) { const x = 60 + k * 3; for (let j = 0; j < 7; j++) pset(x + (j < 2 || j > 4 ? 1 : 0), 84 + j, j === 0 || j === 6 ? K.esmalteS : [C.blanco, hex('#a8c8e0'), C.blanco, hex('#e8c8a0'), C.blanco][k]); }
  // ── la nevera redondeada de los cincuenta con la radio encima
  for (let y = 58; y <= 123; y++) for (let x = 80; x <= 104; x++) { const r = 5, dx = x < 85 ? 85 - x : x > 99 ? x - 99 : 0, dy = y < 63 ? 63 - y : 0; if (dx * dx + dy * dy > r * r) continue; const u = (x - 80) / 24;
    pset(x, y, dx * dx + dy * dy > (r - 1) * (r - 1) || x === 80 || x === 104 ? K.esmalteD : u > 0.78 ? K.esmalteS : u < 0.15 ? C.blanco : K.esmalte); }
  rect(81, 76, 103, 76, K.esmalteD); rect(99, 80, 100, 92, K.cromoS); rect(98, 80, 99, 91, K.cromo); rect(86, 66, 96, 67, K.cromo); rect(86, 68, 96, 68, K.cromoS); rect(82, 118, 102, 123, P.grisD); for (let x = 83; x < 102; x += 2) rect(x, 119, x, 122, K.cromoS);
  for (let y = 60; y < 118; y += 3) pset(82, y, C.blanco);
  poligono([[84, 57], [84, 49], [86, 46], [96, 46], [98, 49], [98, 57]], K.radio); rect(84, 57, 98, 57, P.puertaS); rect(86, 49, 96, 53, hex('#e8d0a0')); for (let x = 87; x < 96; x += 2) pset(x, 50, P.puertaS); disco(88, 55, 1, P.grisD); disco(94, 55, 1, P.grisD); rect(84, 46, 98, 46, P.puertaL);
  // ── la cocina de esmalte: el panel con el reloj y los mandos, los fuegos, el horno con su ventanilla y el cajón
  rect(106, 70, 136, 84, K.esmalte); rect(106, 70, 136, 71, K.cromo); rect(134, 72, 136, 84, K.esmalteS); disco(121, 77, 4, K.cromoS); disco(121, 77, 3, C.blanco); pset(121, 75, P.grisD); pset(121, 76, P.grisD); pset(122, 77, P.grisD);
  for (const x of [110, 114, 128, 132]) { disco(x, 80, 1.5, P.grisD); pset(x, 79, K.cromo); }
  rect(105, 84, 137, 87, K.cromo); rect(105, 87, 137, 87, K.cromoS); for (const x of [111, 131]) { rect(x - 4, 84, x + 4, 85, P.grisD); }
  for (let y = 88; y <= 123; y++) for (let x = 106; x <= 136; x++) { const u = (x - 106) / 30; B[y * 320 + x] = u > 0.85 ? K.esmalteS : u < 0.06 ? C.blanco : K.esmalte; }
  rect(109, 92, 133, 115, K.esmalteD); rect(110, 93, 132, 114, K.esmalte); rect(114, 97, 128, 106, P.grisD); rect(115, 98, 127, 105, hex('#3a3440')); rect(115, 98, 118, 99, hex('#6a6070')); rect(112, 94, 130, 95, K.cromo); rect(112, 95, 130, 95, K.cromoS);
  rect(109, 117, 133, 122, K.esmalteS); rect(110, 118, 132, 121, K.esmalte); rect(119, 119, 123, 119, K.cromoS); rect(106, 123, 136, 124, P.grisD);
  // la tetera roja sobre el fuego
  disco(115, 81, 4, K.tetera); rect(111, 81, 119, 84, K.tetera); rect(112, 77, 118, 77, P.grisD); linea(119, 81, 122, 78, K.tetera); pset(113, 79, hex('#f08070')); pset(114, 79, hex('#f08070')); rect(114, 76, 116, 76, P.grisD);
  // ── la foto enmarcada de una pareja que baila (sepia, dos siluetas) y el reloj de péndulo
  rect(108, 36, 132, 56, K.marcoF); rect(110, 38, 130, 54, hex('#e8dcc0')); rect(112, 40, 128, 52, K.foto);
  for (let y = 40; y <= 52; y++) for (let x = 112; x <= 128; x++) if (h(x, y, 790) < 0.12) pset(x, y, hex('#c8a878'));
  disco(118, 43, 1.6, K.fotoD); rect(117, 45, 119, 50, K.fotoD); pset(116, 52, K.fotoD); pset(119, 52, K.fotoD); linea(119, 46, 122, 45, K.fotoD);   // él, de traje
  disco(122, 43, 1.5, K.fotoS); pset(123, 42, K.fotoD); rect(121, 45, 123, 47, K.fotoS); poligono([[120, 48], [124, 48], [127, 52], [119, 52]], K.fotoS); pset(125, 51, K.foto);   // ella, con la falda que gira
  rect(108, 36, 132, 36, P.puertaL); pset(120, 33, P.grisD); linea(120, 33, 110, 36, P.grisD); linea(120, 33, 130, 36, P.grisD);
  rect(146, 38, 158, 62, K.reloj); rect(147, 44, 157, 60, P.puertaS); rect(148, 45, 156, 59, hex('#3a2418')); disco(152, 32, 7, K.reloj); disco(152, 32, 5, C.blanco); for (let k = 0; k < 12; k++) pset(Math.round(152 + Math.cos(k / 12 * 6.283) * 4), Math.round(32 + Math.sin(k / 12 * 6.283) * 4), P.grisD);
  linea(152, 32, 152, 29, P.grisD); linea(152, 32, 154, 33, P.grisD); rect(145, 62, 159, 63, P.puertaS);
  // el calendario de pared (un paisaje y la cuadrícula de los días, sin letras)
  rect(166, 40, 184, 66, C.blanco); rect(167, 41, 183, 50, hex('#7aa0c8')); rect(167, 47, 183, 50, hex('#6a8a4a')); disco(178, 44, 1.5, hex('#f8e8a0')); for (let y = 53; y < 65; y += 3) for (let x = 168; x < 183; x += 3) pset(x, y, (x === 174 && y === 59) ? P.bandRoja : P.grisL); rect(174, 38, 176, 40, P.grisD);
  // ── la escalera a la derecha: la pared, el hueco de debajo con su puertecita, los peldaños, la barandilla y el rellano
  for (let y = 15; y <= 127; y++) for (let x = 196; x < 320; x++) B[y * 320 + x] = (x % 8 === 0) ? K.papelS : K.papel;
  for (let y = 15; y <= 57; y++) for (let x = 226; x < 320; x++) B[y * 320 + x] = ((x >> 2) % 3 === 0) ? K.papelNS : K.papelN;   // arriba, el papel de rayas del pasillo
  rect(226, 58, 319, 60, K.escalonL); rect(226, 61, 319, 64, K.escalon); rect(226, 64, 319, 64, K.escalonS); rect(224, 15, 226, 64, P.marcoS);
  // la puerta del chico, entornada (la raya de luz tiembla en cada fotograma)
  rect(248, 28, 276, 57, P.marco); rect(250, 30, 274, 57, hex('#2a2018')); rect(250, 30, 262, 57, P.puerta); rect(250, 30, 250, 57, P.puertaS); rect(262, 30, 262, 57, P.puertaL); for (const y of [34, 46]) rect(253, y, 259, y + 8, P.puertaS); disco(260, 44, 1, hex('#d8a840'));
  // los peldaños, que suben de derecha a izquierda hasta el rellano
  for (let k = 0; k < 8; k++) { const yt = 120 - k * 8, xa = 300 - (k + 1) * 10, xb = 310 - k * 10;
    rect(xa, yt, xb + 4, yt + 1, K.escalonL); rect(xa, yt + 2, xb + 4, yt + 7, K.escalon); rect(xa, yt + 7, xb + 4, yt + 7, K.escalonS); }
  poligono([[310, 128], [214, 64], [226, 64], [319, 128]], K.escalonS);
  poligono([[226, 72], [226, 127], [300, 127]], (x, y) => ((x % 9 === 0) ? K.frisoS : K.friso)); rect(246, 108, 258, 127, P.marco); rect(248, 110, 256, 127, K.frisoS); disco(254, 119, 1, K.cromoS);   // el hueco bajo la escalera con su puertecita
  for (let k = 0; k < 8; k++) { const x = 306 - k * 10, yt = 120 - k * 8; rect(x, yt - 16, x, yt, P.marco); pset(x + 1, yt - 8, P.marcoS); }
  for (let x = 232; x <= 312; x++) { const y = Math.round(104 - (312 - x) * 0.8 - 2); pset(x, y, P.puertaS); pset(x, y + 1, P.puerta); }
  rect(308, 96, 313, 128, P.puerta); rect(308, 96, 308, 128, P.puertaL); disco(310.5, 94, 3, P.puertaS); disco(310, 93, 2, P.puertaL);
  for (let x = 228; x <= 246; x += 3) rect(x, 46, x, 57, P.marco); rect(226, 45, 246, 46, P.puerta);
  // ── el suelo de linóleo a cuadros en perspectiva, con el brillo del encerado
  for (let y = 128; y < 180; y++) { const v = 1300 / (y - 30); for (let x = 0; x < 320; x++) { const u = (x - 160) / (y - 30) * 11, ck = (Math.floor(u) + Math.floor(v)) & 1, n = h(x, y, 791);
    B[y * 320 + x] = ck ? (n < 0.1 ? K.lino1S : K.lino1) : (n < 0.1 ? K.lino0S : K.lino0); } }
  // ── la mesa de formica con sus patas cromadas y lo que hay encima, y la silla de vinilo del otro lado
  rect(118, 112, 121, 142, K.cromoS); rect(119, 112, 119, 142, K.cromo); rect(117, 112, 123, 128, K.vinilob); rect(118, 113, 122, 127, K.vinilo); rect(118, 113, 122, 113, hex('#e86a5a'));
  rect(118, 139, 132, 142, K.vinilob); rect(118, 139, 132, 139, K.vinilo); rect(121, 143, 121, 154, K.cromoS); rect(130, 143, 130, 152, K.cromoS); rect(120, 154, 122, 154, P.grisD);
  poligono([[130, 133], [178, 133], [183, 139], [125, 139]], (x, y) => ((x * 3 + y * 7) % 23 === 0 ? hex('#5ac8d8') : (x * 5 + y * 3) % 29 === 0 ? hex('#e8a040') : y < 135 ? K.mesaS : K.mesa)); rect(125, 139, 183, 141, K.cromo); rect(125, 141, 183, 141, K.cromoS);
  for (const x of [129, 178]) { rect(x, 142, x + 1, 154, K.cromoS); rect(x, 142, x, 154, K.cromo); rect(x - 1, 154, x + 2, 154, P.grisD); } for (const x of [136, 171]) rect(x, 142, x, 149, K.cromoS);
  rect(140, 129, 142, 134, C.blanco); rect(140, 128, 142, 128, K.cromoS); rect(145, 129, 147, 134, P.grisD); rect(145, 128, 147, 128, K.cromoS);   // sal y pimienta
  for (const x of [156, 167]) { rect(x, 130, x + 4, 135, C.blanco); rect(x + 5, 131, x + 6, 133, C.blanco); rect(x - 2, 135, x + 6, 136, K.esmalteS); rect(x + 1, 130, x + 3, 130, hex('#6a3a1a')); }   // dos tazas de café en su plato
  rect(149, 131, 154, 136, hex('#e8e0d0')); rect(149, 131, 154, 131, hex('#c8c0b0')); rect(150, 133, 153, 133, P.grisL); rect(150, 135, 152, 135, P.grisL);   // una carta doblada
  // ── la luz: la lámpara de la mesa ilumina el centro y la casa se apaga hacia los rincones (tramado), y la luna entra
  // por la ventana y deja su recuadro azulado en el suelo
  const NOC = hex('#141a34');
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const d = Math.hypot(x - 150, (y - 100) * 1.25), q = 0.22 + a_lim((d - 40) / 170) * 0.62 + (x > 270 && y < 48 ? 0.1 : 0), lv = Math.floor(q * 10 + a_umbral(x, y)) / 10; if (lv > 0) B[y * 320 + x] = a_mezcla(B[y * 320 + x], NOC, lv * 0.8); }
  for (let y = 132; y < 168; y++) { const d = Math.round((y - 132) * 1.1); for (let x = 12 + d; x <= 52 + d; x++) if (a_umbral(x, y) < 0.5) pset(x, y, a_mezcla(R.pget(x, y), hex('#8aa0d8'), 0.28)); }
  for (let y = 58; y < 65; y++) for (let x = 258; x < 300; x++) if (a_umbral(x, y) < 0.6 - Math.abs(x - 264) / 70) pset(x, y, a_mezcla(R.pget(x, y), P.lampara, 0.4));   // la luz del cuarto en el rellano
}

// lo que se ve por la ventana de la cocina: el cielo de noche con estrellas y la luna, las colinas, el granero y el
// molino que gira, el campo a la luz de la luna; y las cortinas de cuadros (galería arriba y visillo abajo)
function a_ventanaNoche(R, t) {
  const { rect, pset, disco, linea } = R, P = a_P, x0 = 16, y0 = 36, x1 = 62, y1 = 79;
  R.recorte([x0, y0, x1, y1]);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) pset(x, y, y < 50 ? hex('#141a3e') : a_umbral(x, y) < (y - 50) / 16 ? hex('#2c3466') : hex('#1e2650'));
  for (let k = 0; k < 12; k++) { const x = x0 + Math.round(h(k, 1, 792) * 46), y = y0 + Math.round(h(k, 2, 792) * 22); if (Math.sin(t * 2 + k * 1.3) > -0.3) pset(x, y, Math.sin(t * 2 + k * 1.3) > 0.6 ? C.blanco : a_CC.estrella); }
  disco(50, 44, 4, a_CC.luna); disco(52, 43, 3.4, hex('#141a3e'));
  for (let x = x0; x <= x1; x++) { const yc = Math.round(66 - 3 * Math.sin(x * 0.12) - 1.5 * Math.sin(x * 0.31)); for (let y = yc; y <= y1; y++) pset(x, y, y > 72 ? (((x + y) & 3) ? hex('#4a5a6a') : hex('#5a6a78')) : hex('#2a3448')); }
  rect(24, 62, 33, 69, hex('#3a2a34')); R.poligono([[23, 62], [28.5, 57], [34, 62]], hex('#2a1e28')); pset(28, 65, hex('#ffd890'));   // el granero, con una luz
  { const cx = 44, cy = 56, a0 = t * 1.2; rect(43, 57, 44, 70, hex('#2a2e3e')); linea(41, 70, 43, 58, hex('#2a2e3e')); linea(46, 70, 44, 58, hex('#2a2e3e')); for (let k = 0; k < 8; k++) { const a = a0 + k / 8 * 6.283; linea(cx, cy, cx + Math.cos(a) * 5, cy + Math.sin(a) * 5, hex('#4a5268')); } }
  R.recorte(null);
  const sw = Math.round(Math.sin(t * 0.8) * 0.6);
  for (let x = x0; x <= x1; x++) { const fes = 41 + ((x >> 2) & 1); for (let y = y0; y <= fes; y++) pset(x, y, ((x >> 1) + (y >> 1)) & 1 ? P.cortina : P.cortinaL); pset(x, fes + 1, P.cortinaS); }
  rect(x0 - 2, 67, x1 + 2, 67, a_K.cromoS);
  for (let y = 68; y <= y1; y++) for (let x = x0; x <= x1; x++) { if (Math.abs(x - 39) < 3 + Math.round((y - 68) * 0.8) + sw) continue; pset(x, y, ((x >> 1) + (y >> 1)) & 1 ? a_mezcla(P.cortina, hex('#1a1a30'), 0.3) : a_mezcla(P.cortinaL, hex('#1a1a30'), 0.3)); }
  rect(x0 - 1, y0 - 1, x1 + 1, y0 - 1, P.marcoS); rect(39, y0, 39, 66, P.marco); rect(x0, 57, x1, 57, P.marco);
}

function a_cocina(R, t, o) {
  const { rect, pset, linea, disco } = R, P = a_P, K = a_K, noche = o.luz === 'noche';
  const { b } = a_capa(R, noche ? 'cocinaNoche' : 'cocina', () => { a_cocinaFijo(R); if (noche) a_cocinaNocheFijo(R); }); R.copiar(b);
  a_ventanaNoche(R, t);
  if (noche) {
    // de noche cerrada, la ventana (cortinas, marco y lo de fuera) también se apaga; la luna sigue clara
    for (let y = 34; y <= 81; y++) for (let x = 14; x <= 64; x++) { const c = R.pget(x, y); if (x > 46 && x < 55 && y > 39 && y < 49) continue; R.pset(x, y, a_mezcla(c, hex('#080b1e'), (y < 44 || y > 66) ? 0.55 : 0.3)); }
    // el polvo que flota en el haz de luna, despacio
    for (let k = 0; k < 14; k++) { const u = (t * 0.03 + h(k, 1, 795)) % 1, yy = 6 + u * 80 + Math.sin(t * 0.7 + k) * 3, x = Math.round(39 + yy * 0.62 + (h(k, 2, 795) - 0.5) * 34), y = Math.round(79 + yy); if (Math.sin(t * 1.3 + k * 2.1) > -0.2) pset(x, y, a_mezcla(hex('#9ab4e8'), C.blanco, 0.4)); }
  }
  // la lámpara colgada que se mece, su cono de luz sobre la mesa y las polillas
  const a = Math.sin(t * 0.9) * 0.05, lx = 158 + Math.sin(a) * 52, ly = 14 + Math.cos(a) * 52;
  for (let y = Math.round(ly) + 6; y <= 152; y++) { const k = (y - ly) / (152 - ly), w = 7 + k * 34, cx = lx + (158 - lx) * k; for (let x = Math.round(cx - w); x <= Math.round(cx + w); x++) { const e = Math.abs(x - cx) / w; if (a_umbral(x, y) < (1 - e) * 0.75 * (1 - k * 0.4)) pset(x, y, a_mezcla(R.pget(x, y), P.lamparaL, 0.3)); } }
  { const RH = noche ? 44 : 30, AH = noche ? 0.7 + 0.06 * Math.sin(t * 2.3) : 0.55, FH = noche ? 0.24 : 0.18;   // el halo (de noche, grande y que respira)
    for (let j = -RH; j <= RH; j++) for (let i = -RH; i <= RH; i++) { const d = Math.hypot(i, j * 1.3) / RH, x = Math.round(lx + i), y = Math.round(ly + 6 + j); if (d < 1 && a_umbral(x, y) < (1 - d) * AH) pset(x, y, a_mezcla(R.pget(x, y), P.lampara, FH)); } }
  if (noche) { // el charco de luz cálida en la mesa y en el suelo, bajo la lámpara
    for (let j = -9; j <= 9; j++) for (let i = -58; i <= 58; i++) { const d = Math.hypot(i / 58, j / 9), x = Math.round(lx + i * 0.95), y = 156 + j; if (d < 1 && a_umbral(x, y) < (1 - d) * 0.8) pset(x, y, a_mezcla(R.pget(x, y), P.lamparaL, 0.22)); } }
  linea(158, 14, lx, ly, P.grisD); rect(155, 14, 161, 15, K.cromoS);
  R.poligono([[lx - 3, ly], [lx + 3, ly], [lx + 10, ly + 7], [lx - 10, ly + 7]], hex('#3a6a5a')); R.linea(lx - 3, ly, lx - 10, ly + 7, hex('#5a8a78')); rect(Math.round(lx - 10), Math.round(ly + 7), Math.round(lx + 10), Math.round(ly + 7), C.blanco); disco(lx, ly + 8, 2, P.lamparaL); if (noche) { pset(Math.round(lx), Math.round(ly + 9), C.blanco); R.linea(lx - 2, ly + 2, lx + 2, ly + 2, hex('#7ab4a0')); }
  for (let k = 0; k < 2; k++) { const an = t * (4 + k) + k * 3, x = Math.round(lx + Math.cos(an) * (8 + k * 3)), y = Math.round(ly + 10 + Math.sin(an * 1.4) * 4); pset(x, y, hex('#d8d0c0')); pset(x + 1, y, hex('#a89c88')); }
  // la tetera humea, el grifo gotea, el péndulo va y viene, el dial de la radio late
  for (let k = 0; k < 5; k++) { const u = (t * 0.45 + k / 5) % 1, x = Math.round(122 + u * 4 + Math.sin(u * 8 + k) * 2), y = Math.round(77 - u * 22), r = 0.6 + u * 2.2; for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (Math.hypot(i, j) <= r && a_umbral(x + i, y + j) < 0.55 * (1 - u)) pset(x + i, y + j, hex('#e8e4dc')); }
  { const u = (t % 1.7) / 1.7; if (u < 0.4) pset(46, 88, hex('#a8d0e8')); else if (u < 0.6) pset(46, 88 + Math.round((u - 0.4) * 60), hex('#c8e4f4')); else if (u < 0.68) { pset(45, 100, hex('#c8e4f4')); pset(47, 100, hex('#c8e4f4')); } }
  { const p = Math.sin(t * 3.1) * 0.35; linea(152, 45, 152 + Math.sin(p) * 11, 45 + Math.cos(p) * 11, noche ? hex('#8a7040') : hex('#c8a040')); disco(152 + Math.sin(p) * 12, 45 + Math.cos(p) * 12, 1.8, noche ? hex('#b89a50') : hex('#e8c050')); if (noche && Math.cos(p) > 0.97) pset(152 + Math.round(Math.sin(p) * 12) - 1, 44 + Math.round(Math.cos(p) * 12), P.lamparaL); }
  rect(87, 50, 95, 52, a_mezcla(hex('#e8d0a0'), K.dial, 0.5 + 0.5 * Math.sin(t * 1.7))); pset(89 + Math.round((Math.sin(t * 0.3) + 1) * 3), 51, P.bandRoja);
  // la raya de luz de la puerta del chico, que tiembla (y a ratos una sombra cruza: el chico se mueve)
  { const fl = 0.75 + 0.25 * Math.sin(t * 11) * Math.sin(t * 3.7), sombra = (t % 9) > 6.5 && (t % 9) < 7.4; for (let y = 31; y <= 56; y++) { pset(263, y, sombra && y > 38 ? P.lamparaS : a_mezcla(P.lamparaS, P.lamparaL, fl)); pset(264, y, a_mezcla(P.lampara, P.lamparaL, fl * 0.6)); }
    if (noche) for (let y = 58; y <= 64; y++) for (let x = 262; x <= 262 + (y - 57) * 3; x++) if (a_umbral(x, y) < 0.45 * fl * (1 - (x - 262) / 24)) pset(x, y, a_mezcla(R.pget(x, y), P.lampara, 0.35)); }
  // el gato dormido en un peldaño, que respira
  { const gx = 278, gy = 103, r2 = Math.sin(t * 1.9) > 0 ? 1 : 0; for (let j = -3 - r2; j <= 0; j++) for (let i = -5; i <= 5; i++) if ((i / 5.5) ** 2 + ((j + 1) / (2.8 + r2)) ** 2 <= 1) pset(gx + i, gy + j, j < -2 ? a_mezcla(P.gatoL, hex('#1a1a30'), 0.4) : a_mezcla(P.gato, hex('#1a1a30'), 0.4)); pset(gx - 5, gy - 3, a_mezcla(P.gatoS, hex('#1a1a30'), 0.4)); pset(gx - 4, gy - 4, a_mezcla(P.gatoS, hex('#1a1a30'), 0.4)); }
  return { encuadre: 'interior', camara: 'general', suelo: 152, libre: [30, 200], mesa: [125, 133, 183], foto: [120, 46], puertaChico: [263, 31, 56], actores: [98, 190] };
}
function a_cocinaDelante(R, t, o) {
  const { rect } = R, K = a_K, oscuro = (c) => a_mezcla(c, hex(o.luz === 'noche' ? '#080b1e' : '#141a34'), o.luz === 'noche' ? 0.68 : 0.45);
  // el respaldo de una silla de vinilo, cerca, abajo a la izquierda
  rect(14, 146, 17, 180, oscuro(K.cromoS)); rect(15, 146, 15, 180, oscuro(K.cromo)); rect(50, 146, 53, 180, oscuro(K.cromoS)); rect(51, 146, 51, 180, oscuro(K.cromo));
  rect(10, 150, 57, 166, oscuro(K.vinilob)); rect(11, 151, 56, 164, oscuro(K.vinilo)); rect(12, 152, 55, 153, oscuro(hex('#e86a5a'))); for (let x = 18; x < 52; x += 8) rect(x, 154, x, 163, oscuro(K.vinilob));
  return {};
}
// la sección del desván en coordenadas del mundo: suelo Y = 0, muros bajos hasta k, cumbrera en Hh, medio ancho W, la
// pared del fondo en Zf; la cámara en (0, Yc, 0) mira hacia +Z; F, el foco en píxeles, y CY, la fila del horizonte
const a_DV = { k: 0.55, Hh: 2.7, W: 2.4, Zf: 5.2, Yc: 1.05, F: 150, CY: 92 };

function a_desvanFijo(R) {
  const { rect, pset, linea, disco, poligono } = R, B = R.buf, P = a_P, { k, Hh, W, Zf, Yc, F, CY } = a_DV, s = (Hh - k) / W;
  const cols = { suelo: pal({ a: '#6e5038', b: '#5a4030', c: '#806048', j: '#3a281c' }), techo: pal({ a: '#5a4434', b: '#4a3628', viga: '#7a5a40', vigaS: '#4a3424', j: '#24180f' }), muro: pal({ a: '#5e4a3a', b: '#4e3c2e' }) };
  const OSC = hex('#0e1226'), LUNA = hex('#a8b8e0');
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const dx = (x + 0.5 - 160) / F, dy = (CY - y - 0.5) / F; let z = Zf, sup = 'fondo';
    if (dy < 0) { const zz = Yc / -dy; if (zz < z) { z = zz; sup = 'suelo'; } }
    if (dx !== 0) { const zz = W / Math.abs(dx), yy = Yc + zz * dy; if (zz < z && yy <= k) { z = zz; sup = 'muro'; } }
    { const d1 = dy - s * dx; if (d1 > 0) { const zz = (Hh - Yc) / d1; if (zz < z && zz * dx <= 0.001) { z = zz; sup = 'techo'; } } const d2 = dy + s * dx; if (d2 > 0) { const zz = (Hh - Yc) / d2; if (zz < z && zz * dx >= -0.001) { z = zz; sup = 'techo'; } } }
    const X = dx * z, Y = Yc + dy * z; let c, luz = 0;
    if (sup === 'suelo') { const bi = Math.floor(X / 0.24), fr = X / 0.24 - bi, e = (z + bi * 0.61) % 1.4, cs = cols.suelo; c = fr < 0.07 + 0.02 * z || e < 0.04 * z ? cs.j : h(bi, Math.floor((z + bi * 0.61) / 1.4), 800) < 0.35 ? cs.b : h(x, y, 801) < 0.06 ? cs.c : cs.a;
      luz = Math.exp(-((X / 0.75) ** 2 + ((z - 3.0) / 0.55) ** 2)) * 0.95; }
    else if (sup === 'muro') { const bi = Math.floor(z / 0.2); c = (z / 0.2 - bi) < 0.12 ? cols.techo.j : h(bi, 1, 802) < 0.4 ? cols.muro.b : cols.muro.a; }
    else if (sup === 'techo') { const fz = (z / 0.55) % 1, sl = Math.hypot(X, Y - Hh), tc = cols.techo;
      if (Math.abs(X) < 0.09 && Y > Hh - 0.12) c = fz < 0.22 ? tc.vigaS : tc.viga;   // la cumbrera
      else if (fz < 0.2) c = fz < 0.05 ? tc.vigaS : tc.viga;   // los cabios
      else { const bs = (sl / 0.16) % 1; c = bs < 0.12 ? tc.j : h(Math.floor(sl / 0.16), Math.floor(z / 0.55), 803) < 0.4 ? tc.b : tc.a; if (bs < 0.12 && h(x, y, 804) < 0.008) c = hex('#8a94c0'); }   // rendijas por las que se cuela una estrella
      luz = 0.05; }
    else { const bi = Math.floor(X / 0.2), fr = X / 0.2 - bi; c = fr < 0.1 ? cols.techo.j : h(bi, 3, 805) < 0.4 ? cols.muro.b : cols.muro.a; luz = 0.2 * Math.exp(-(((X) / 0.9) ** 2 + ((Y - 1.75) / 0.8) ** 2)); }
    const dist = Math.min(1, z / 6.5), q = a_lim(0.42 + dist * 0.25 - luz * 0.9), lv = Math.floor(q * 4 + a_umbral(x, y)) / 4;
    let cc = a_mezcla(c, OSC, lv * 0.85); if (luz > 0.15 && a_umbral(x, y) < luz) cc = a_mezcla(cc, LUNA, 0.3 * luz);
    B[y * 320 + x] = cc;
  }
  // dos tirantes que cruzan bajo la cumbrera
  for (const zz of [3.4, 4.5]) { const yy = Math.round(CY - F * (2.1 - Yc) / zz), xw = Math.round(F * 0.7 / zz), g = Math.max(2, Math.round(F * 0.1 / zz)); rect(160 - xw, yy, 160 + xw, yy + g, a_mezcla(hex('#6a4c34'), OSC, 0.45)); rect(160 - xw, yy + g, 160 + xw, yy + g, a_mezcla(hex('#3a2818'), OSC, 0.5)); }
  // el ventanuco redondo del fondo, con la noche y la luna detrás y su cruceta
  { const cx = 160, cy = Math.round(CY - F * (1.75 - Yc) / Zf), r = Math.round(F * 0.38 / Zf);
    disco(cx, cy, r + 2, hex('#3a2a1e')); disco(cx, cy, r + 1, hex('#5a4434')); disco(cx, cy, r, (x, y) => (y < cy - 3 ? hex('#1a2250') : hex('#2a3468')));
    disco(cx + 4, cy - 4, 3, a_CC.luna); disco(cx + 5, cy - 5, 2.4, hex('#1a2250')); pset(cx - 5, cy - 2, C.blanco); pset(cx - 2, cy - 7, a_CC.estrella); pset(cx + 2, cy + 4, a_CC.estrella);
    rect(cx - r, cy, cx + r, cy, hex('#5a4434')); rect(cx, cy - r, cx, cy + r, hex('#5a4434')); }
  // telarañas en los rincones de los cabios
  const tela = (x0, y0, dir, n) => { for (let k2 = 0; k2 < 5; k2++) { const a = (k2 / 4) * 1.5708; linea(x0, y0, x0 + Math.cos(a) * n * dir, y0 + Math.sin(a) * n, hex('#5a6070')); } for (let r2 = 4; r2 < n; r2 += 4) for (let a = 0; a <= 1.5708; a += 0.1) pset(Math.round(x0 + Math.cos(a) * r2 * dir), Math.round(y0 + Math.sin(a) * r2 * 0.95), hex('#4a5060')); };
  tela(92, 105, 1, 12); tela(228, 105, -1, 12); tela(60, 30, 1, 16);
  // ── los trastos: el baúl grande con la maleta de los cuarenta encima, un baúl pequeño, el caballito de madera, los
  // cuadros apoyados, la lámpara de pie tapada con una sábana y las cajas de cartón
  const D = (c, f = 0.45) => a_mezcla(c, OSC, f);
  { const x0 = 30, x1 = 86, yb = 162, yt = 136; rect(x0, yt, x1, yb, D(hex('#5a3a28'))); for (let j = 0; j <= 6; j++) { const w = Math.round(Math.sqrt(1 - (j / 7) ** 2) * 2); rect(x0 + 2 - w, yt - j, x1 - 2 + w, yt - j, D(hex(j > 3 ? '#7a5038' : '#6a4630'))); }
    for (const x of [x0 + 10, x1 - 12]) rect(x, yt - 6, x + 2, yb, D(hex('#3a2418'))); rect(x0, 146, x1, 147, D(hex('#a88a40'))); for (const [x, y] of [[x0, yt], [x1 - 2, yt], [x0, yb - 3], [x1 - 2, yb - 3]]) rect(x, y, x + 2, y + 3, D(hex('#c8a040'), 0.35)); rect(56, 147, 60, 151, D(hex('#c8a040'), 0.3));
    rect(40, 120, 74, 129, D(hex('#b08a5a'))); rect(40, 120, 74, 120, D(hex('#d0aa78'))); rect(40, 124, 74, 124, D(hex('#8a6a40'))); for (const x of [46, 66]) rect(x, 119, x + 2, 129, D(hex('#6a4a28'))); rect(54, 116, 60, 117, D(hex('#5a3a20'))); rect(53, 117, 53, 119, D(hex('#5a3a20'))); rect(61, 117, 61, 119, D(hex('#5a3a20'))); }
  { rect(94, 128, 118, 142, D(hex('#4a5a4a'), 0.5)); rect(94, 128, 118, 129, D(hex('#6a7a6a'), 0.5)); rect(94, 134, 118, 134, D(hex('#a88a40'), 0.5)); }
  { const hx = 206, hy = 146; for (let i = -12; i <= 12; i++) pset(hx + i, hy + Math.round(i * i / 40), D(hex('#8a3a2a'))); linea(hx - 6, hy - 1, hx - 4, hy - 10, D(hex('#c8a070'))); linea(hx + 6, hy - 1, hx + 4, hy - 10, D(hex('#c8a070')));
    rect(hx - 7, hy - 15, hx + 7, hy - 10, D(hex('#d8b080'))); rect(hx + 5, hy - 22, hx + 10, hy - 14, D(hex('#d8b080'))); rect(hx + 9, hy - 20, hx + 12, hy - 17, D(hex('#d8b080'))); pset(hx + 8, hy - 20, D(C.k)); rect(hx + 4, hy - 23, hx + 6, hy - 16, D(hex('#6a3a1a'))); linea(hx - 7, hy - 14, hx - 11, hy - 8, D(hex('#6a3a1a'))); }   // el caballito
  { for (const [x0, w, c] of [[222, 14, '#7a5a3a'], [230, 12, '#5a4a6a']]) { poligono([[x0, 150], [x0 + w, 150], [x0 + w + 3, 128], [x0 + 3, 128]], D(hex(c))); poligono([[x0 + 2, 147], [x0 + w - 2, 147], [x0 + w + 1, 131], [x0 + 5, 131]], D(hex('#8a8a7a'))); } }
  { const cx = 252; poligono([[cx - 3, 92], [cx + 3, 92], [cx + 13, 162], [cx - 13, 162]], D(hex('#c8c8c0'), 0.4)); for (let k2 = 0; k2 < 5; k2++) linea(cx - 1 + k2, 96, cx - 11 + k2 * 5.5, 161, D(hex('#9a9a94'), 0.45)); disco(cx, 92, 6, D(hex('#d8d8d0'), 0.4)); rect(cx - 13, 161, cx + 13, 162, D(hex('#8a8a84'), 0.5)); }
  { for (const [x0, y0, x1, y1] of [[266, 146, 300, 168], [270, 126, 296, 146], [300, 150, 319, 170]]) { rect(x0, y0, x1, y1, D(hex('#a88a5a'))); rect(x0, y0, x1, y0 + 1, D(hex('#c8aa78'))); rect(Math.round((x0 + x1) / 2) - 1, y0, Math.round((x0 + x1) / 2) + 1, y1, D(hex('#c8b890'))); rect(x1, y0, x1, y1, D(hex('#7a603a'))); } for (let x = 272; x < 294; x += 3) rect(x, 122, x + 1, 126, D(hex(['#8a3a2a', '#3a5a8a', '#5a7a3a'][x % 3]))); }
}

// el bulto envuelto en la manta de cuadros (el escudo) en (x, y): con u > 0 la esquina de la manta se dobla y asoma el
// borde del escudo, rojo y plata, con un brillo que recorre el canto
function a_bulto(R, x, y, t, u) {
  const { pset, disco, linea } = R, r = 15, abre = a_lim(u);
  const tartan = (px, py) => { const a = ((px + 40) >> 2) & 1, b = ((py + 40) >> 2) & 1, l = (px + 40) % 4 === 0 || (py + 40) % 4 === 0; const c = l ? hex('#2a4a2a') : a && b ? hex('#5a1a1a') : a || b ? hex('#8a2a24') : hex('#a83a30'); return a_mezcla(c, hex('#0e1226'), 0.25); };
  // la sombra en el suelo
  for (let i = -18; i <= 18; i++) for (let j = 0; j <= 3; j++) if ((i / 18) ** 2 + (j / 3.5) ** 2 < 1) { const c = R.pget(x + i, y + r + j); R.pset(x + i, y + r + j, a_mezcla(c, hex('#06081a'), 0.5)); }
  // el escudo (solo se ve donde la manta se ha doblado)
  const visto = (px, py) => abre > 0 && (px - x) + (py - y) < -r * 1.6 + abre * r * 1.9;
  for (let j = -r; j <= r; j++) for (let i = -r - 1; i <= r + 1; i++) { const e = Math.hypot(i, j * 1.05); if (e > r + 0.6) continue; const px = x + i, py = y + j;
    if (visto(px, py)) { const ring = r - e, an = Math.atan2(j, i), gl = Math.abs(((an - t * 1.6) % 6.283 + 6.283) % 6.283 - 3.4) < 0.25;
      pset(px, py, gl && ring < 3 ? C.blanco : ring < 1 ? hex('#5a1a1a') : ring < 3 ? hex('#c8303a') : ring < 5 ? hex('#d8dce4') : ring < 7 ? hex('#c8303a') : hex('#2a4aa8')); }
    else { const f = j < -r * 0.5 ? 0.12 : j > r * 0.6 ? -0.15 : 0, c = tartan(px + Math.round(Math.sin(j * 0.3) * 1.5), py); pset(px, py, f < 0 ? a_mezcla(c, hex('#06081a'), 0.3) : f > 0 ? a_mezcla(c, hex('#c8d0f0'), 0.18) : c); } }
  // los pliegues y el cordel que la ata
  for (const dx of [-8, 3, 9]) for (let j = -r + 3; j <= r - 3; j++) { const px = Math.round(x + dx - (j + r - 3) / (2 * r - 6) * 2), py = y + j; if (!visto(px, py) && Math.hypot(px - x, j) < r - 1) pset(px, py, a_mezcla(hex('#3a1010'), hex('#0e1226'), 0.2)); }
  for (let i = -r; i <= r; i++) { const yy = y + 2 + Math.round(i * 0.08); if (!visto(x + i, yy)) pset(x + i, yy, hex('#c8b890')); }
  // la esquina doblada de la manta, que cae sobre el lado
  if (abre > 0) { const fx = x - r + 4 + abre * 4, fy = y - r + 4; R.poligono([[fx - 4, fy - 2], [fx + abre * 10, fy + 2], [fx + abre * 4, fy + abre * 14]], (px, py) => a_mezcla(tartan(px, py), hex('#06081a'), 0.35));
    if (Math.sin(t * 2.4) > 0.2) { const an = t * 1.6 + 3.4, gx = Math.round(x + Math.cos(an) * (r - 1)), gy = Math.round(y + Math.sin(an) * (r - 1)); if (visto(gx, gy)) { pset(gx - 1, gy, C.blanco); pset(gx + 1, gy, C.blanco); pset(gx, gy - 1, C.blanco); pset(gx, gy + 1, C.blanco); } } }
}

function a_desvan(R, t, o) {
  const { pset } = R;
  const { b } = a_capa(R, 'desvan', () => a_desvanFijo(R)); R.copiar(b);
  // el haz de la luna, del ventanuco al suelo, con el polvo que flota dentro
  const cy = 72, LUNA = hex('#b8c8f0');
  for (let y = cy + 4; y <= 150; y++) { const k = (y - cy) / 78, w = 9 + k * 30; for (let x = Math.round(160 - w); x <= Math.round(160 + w); x++) { const e = Math.abs(x - 160) / w; if (a_umbral(x, y) < (1 - e * e) * 0.32 * (1 - k * 0.3)) pset(x, y, a_mezcla(R.pget(x, y), LUNA, 0.2)); } }
  for (let k = 0; k < 26; k++) { const y = Math.round(cy + 6 + ((h(k, 1, 806) * 76 + t * (1.5 + h(k, 2, 806) * 2)) % 76)), kk = (y - cy) / 78, w = 9 + kk * 30, x = Math.round(160 + (h(k, 3, 806) - 0.5) * 2 * w * 0.8 + Math.sin(t * 0.7 + k) * 3);
    if (Math.sin(t * 2 + k) > -0.2) pset(x, y, k % 3 ? hex('#d8e0f8') : C.blanco); }
  // el bulto de la manta, en el centro, en la luz
  a_bulto(R, 160, 130, t, o.manta ?? 0);
  // una polilla que ronda el haz
  { const an = t * 2.2, x = Math.round(150 + Math.cos(an) * 18), y = Math.round(98 + Math.sin(an * 1.7) * 8); pset(x, y, hex('#c8c0b0')); pset(x + (Math.sin(t * 28) > 0 ? 1 : -1), y, hex('#8a8478')); }
  return { encuadre: 'interior', camara: 'desvan', suelo: 156, libre: [60, 260], escudo: [160, 130], ventanuco: [160, cy] };
}

function a_desvanDelante(R, t, o) {
  const { pset } = R;
  // la viga baja inclinada de la izquierda, muy cerca y en penumbra, con su canto de luna
  R.poligono([[0, 104], [10, 104], [62, 180], [44, 180]], (x, y) => (h(x >> 1, y >> 2, 807) < 0.2 ? hex('#1e140e') : hex('#2e2016'))); R.linea(10, 104, 62, 180, hex('#5a4a5a')); R.linea(0, 112, 44, 180, hex('#140e0a'));
  // el polvo que flota cerca de la cámara, grande y lento
  for (let k = 0; k < 7; k++) { const x = Math.round((h(k, 1, 808) * 360 + t * (3 + k)) % 340) - 10, y = Math.round(30 + h(k, 2, 808) * 130 + Math.sin(t * 0.6 + k) * 6); if (x > 270 && y < 48) continue; if (Math.sin(t * 1.3 + k * 2) > 0) { pset(x, y, hex('#7a84a8')); if (k % 2) pset(x + 1, y, hex('#5a6488')); } }
  return {};
}

// la trama ordenada 4 × 4 (Bayer) para fundir dos tonos sin bandas
const c_VP_BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

const c_vpBy = (x, y) => c_VP_BAYER[((y & 3) << 2) | (x & 3)];

// la mezcla de dos colores (k = 0 el primero, 1 el segundo)
function c_vpMz(a, b, k) { let r = 0; for (const s of [0, 8, 16]) r |= Math.round(((a >>> s) & 255) * (1 - k) + ((b >>> s) & 255) * k) << s; return (r | 0xff000000) >>> 0; }

// los búferes fijos de cada R (se pintan una vez por clave) y el sitio donde se guardan
const c_VP_BUF = new WeakMap();

function c_vpMapa(R) { let m = c_VP_BUF.get(R); if (!m) c_VP_BUF.set(R, (m = {})); return m; }

function c_vpFijo(R, clave, dibuja) { const m = c_vpMapa(R); if (!m[clave]) { const b = R.nuevo(), prev = R.usar(b); m[clave] = b; dibuja(b, m); R.usar(prev); } return m[clave]; }

// el búfer en el que se está pintando ahora (la pantalla o el de un fundido entre planos)
function c_vpDestino(R) { const paso = c_vpFijo(R, '_paso', () => {}), cur = R.usar(paso); R.usar(cur); return cur; }

// pega un búfer con huecos (0 = transparente) encima de lo pintado, entre las filas y0 e y1
function c_vpPegar(R, b, y0 = 0, y1 = 179) { const d = c_vpDestino(R); for (let i = y0 * 320, n = (y1 + 1) * 320; i < n; i++) { const v = b[i]; if (v !== 0) d[i] = v; } }

// un velo de color sobre un rectángulo: a es la fuerza (0–1) o una función (x, y) → fuerza
function c_vpVelo(R, x0, y0, x1, y1, col, a) {
  const d = c_vpDestino(R), cr = col & 255, cg = (col >>> 8) & 255, cb = (col >>> 16) & 255, f = typeof a === 'function';
  for (let y = Math.max(0, y0 | 0); y <= Math.min(179, y1 | 0); y++) for (let x = Math.max(0, x0 | 0); x <= Math.min(319, x1 | 0); x++) {
    const k = f ? a(x, y) : a; if (!(k > 0)) continue;
    const i = y * 320 + x, c = d[i], r = c & 255, g = (c >>> 8) & 255, b = (c >>> 16) & 255;
    d[i] = (0xff000000 | (Math.round(b + (cb - b) * k) << 16) | (Math.round(g + (cg - g) * k) << 8) | Math.round(r + (cr - r) * k)) >>> 0;
  }
}

// un rectángulo que sí respeta R.recorte (R.rect no lo hace)
function c_vpR(R, x0, y0, x1, y1, c) { x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1); for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) R.pset(x, y, c); }

const c_VE = pal({
  cielo0: '#4f92da', cielo1: '#64a2e2', cielo2: '#7cb4ea', cielo3: '#96c6ee', cielo4: '#b2d6f2', cielo5: '#cce4f4', velo: '#cfe4f4',
  lejos: '#a2b6cc', lejosL: '#bccddd', lejosS: '#8a9eb6', lejosV: '#94a8c0',
  lad: '#a65e48', ladL: '#bc7258', ladS: '#7c4434', ladJ: '#b27a66', pie: '#d8ccb0', pieL: '#ece2c8', pieS: '#b0a488',
  mar: '#7c5646', marL: '#946a58', marS: '#5a3c30', cri: '#5c7ea2', criL: '#a4c6e2', criS: '#46668a',
  vent: '#2c3848', ventL: '#8aa8c8', ventC: '#f4dc90', persiana: '#d8d0bc', aire: '#c8c8c4', fuego: '#22222a',
  madera: '#8a6040', maderaL: '#a87a52', maderaS: '#5a4028', tejaT: '#5e4430', puerta: '#1e2630',
  acera: '#bcb6aa', aceraS: '#9a9488', aceraL: '#d4cec2', asf: '#4c4e57', asfL: '#585a62', asfS: '#40424a', raya: '#e8e4d8',
  taxi: '#f2c22e', taxiS: '#c0901a', taxiL: '#ffe07a', vidrio: '#34465a', vidrioL: '#7a9ab8', rueda: '#18181e', faro: '#fff6c8', piloto: '#e83a2a',
  techo: '#e2ded6', techoJ: '#d6d1c8', techoS: '#c4beb4', techoL: '#fbf8f0',
  mont: '#5a6272', montL: '#8e98a8', montS: '#3a404c', col: '#d8d2c6', colL: '#e8e2d8', colS: '#b8b0a2',
  trav: '#dcd2c0', travL: '#e8e0d0', travS: '#c6baa6', travJ: '#b4a894', travV: '#d2c6b2',
  gran: '#2c2e36', granL: '#4a4c56', granS: '#1a1c22', anillo: '#c8ced8', anilloL: '#f0f4f8', anilloS: '#7a808c', luzE: '#bff4ff', luzE2: '#2e5a6e',
  losa: '#eeeae2', losaS: '#c8c2b8', riel: '#c8cad0', rielS: '#9a9ea6',
  marm: '#e6e0d4', marm2: '#dcd4c6', marmV: '#c2b8a6', marmJ: '#cbc3b4',
  nogal: '#6a4630', nogalL: '#8a5e40', nogalS: '#4a301e', mesaT: '#eeebe6', mesaB: '#f6f4f0', mesaBS: '#b8b4ae', led: '#7ae0ff',
  cuero: '#5a3a28', cueroL: '#7a5238', cueroS: '#3a2418', boton: '#2e1c12',
  hoja: '#3a8a4a', hojaL: '#62b468', hojaS: '#22603a', tronco: '#8a6a44', troncoS: '#5e4630', maceta: '#3c3e46', macetaL: '#626672', macetaS: '#26282e', tierra: '#3a2a1e',
  acero: '#b8c0cc', aceroL: '#dde3ea', aceroS: '#848c9a', pasamanos: '#22242a',
  piel1: '#f0c8a0', piel2: '#c88a5a', piel3: '#8a5a3a', piel4: '#e0b088', pelo1: '#2a1c14', pelo2: '#6a4a2a', pelo3: '#c8a050', pelo4: '#9a9aa8',
});

const c_VE_ROPA = ['#c83a3a', '#2a4a8a', '#e8c040', '#3a7a5a', '#6a4a8a', '#e8e4dc', '#2a2a30', '#d87a3a', '#4a8ab8', '#8a5a3a'].map(hex);

const c_VE_PIEL = ['piel1', 'piel2', 'piel3', 'piel4'], c_VE_PELO = ['pelo1', 'pelo2', 'pelo3', 'pelo4'];

// la calle de enfrente, fija (en su búfer): cielo tramado, bruma de rascacielos, la manzana, las aceras y la calzada;
// marca en «cielo» los píxeles de cielo libre (ahí van las nubes y los pájaros)
function c_veExterior(R, cielo) {
  const { pset } = R, V = c_VE, CI = [V.cielo0, V.cielo1, V.cielo2, V.cielo3, V.cielo4, V.cielo5];
  for (let y = 18; y <= 131; y++) for (let x = 0; x <= 206; x++) { const u = Math.max(0, Math.min(5, (y - 18) / 74 * 5 + c_vpBy(x, y) - 0.5)); pset(x, y, CI[Math.floor(u)]); cielo[y * 320 + x] = 1; }
  const px = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x < 0 || x > 206 || y < 18 || y > 131) return; pset(x, y, c); cielo[y * 320 + x] = 0; };
  const r2 = (x0, y0, x1, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) px(x, y, c); };
  // la bruma de rascacielos del fondo: torres con coronas escalonadas, agujas y filas de ventanas apenas marcadas
  for (let x = -6, k = 0; x < 210; k++) {
    const w = 11 + Math.floor(h(k, 1, 40) * 15), top = 28 + Math.floor(h(k, 2, 40) * 34), x1 = x + w, cor = h(k, 3, 40);
    for (let y = top; y <= 104; y++) for (let i = x; i <= x1; i++) { let c = i === x ? V.lejosL : i >= x1 - 1 ? V.lejosS : V.lejos; if (c === V.lejos && (y - top) % 3 === 2 && (i & 1)) c = V.lejosV; px(i, y, c); }
    if (cor < 0.3) { r2(x + 2, top - 3, x1 - 2, top - 1, V.lejos); r2(x + 4, top - 6, x1 - 4, top - 4, V.lejos); r2(x + 2, top - 3, x + 2, top - 1, V.lejosL); const mx = Math.round((x + x1) / 2); r2(mx, top - 12, mx, top - 7, V.lejosS); }
    else if (cor < 0.45) { const mx = x + 3; r2(mx, top - 6, mx, top - 1, V.lejosS); }
    x += w + 1 + Math.floor(h(k, 4, 40) * 5);
  }
  // la manzana de enfrente: [x0, x1, tejado, tipo, depósito de agua, escalera de incendios, color del rótulo y del toldo]
  const EDI = [[-3, 29, 46, 'lad', 0, 1, '#2a6a4a'], [29, 61, 62, 'pie', 1, 0, '#8a2a2a'], [61, 97, 24, 'cri', 0, 0, '#2a3a6a'], [97, 127, 66, 'lad', 1, 1, '#d8a030'],
    [127, 161, 42, 'pie', 0, 0, '#3a6a8a'], [161, 187, 72, 'mar', 1, 0, '#a83a5a'], [187, 212, 32, 'lad', 0, 1, '#2a6a4a']];
  for (const [x0, x1, top, tipo, tanque, esc, rot] of EDI) {
    const base = V[tipo], L = V[tipo + 'L'], S = V[tipo + 'S'];
    for (let y = top; y <= 104; y++) for (let x = x0; x <= x1; x++) {
      const n = h(x, y, 41); let c = base;
      if (tipo === 'lad' || tipo === 'mar') { if (n < 0.12) c = S; else if (n > 0.9) c = L; if (tipo === 'lad' && (y % 3 === 0 ? (x & 1) === 0 : (x + (y % 6 < 3 ? 0 : 2)) % 4 === 0) && n > 0.4) c = V.ladJ; }
      else if (tipo === 'pie') { if ((y - top) % 6 === 5) c = S; else if (n > 0.93) c = L; }
      else { c = (x - x0) % 5 === 0 || (y - top) % 4 === 0 ? S : base; if (((x - x0) + (104 - y) * 0.6) % 46 < 7) c = c === S ? base : L; }
      if (x >= x1 - 1) c = S; else if (x === x0) c = L;
      px(x, y, c);
    }
    // la cornisa o la albardilla
    if (tipo === 'pie') { r2(x0 - 1, top, x1 + 1, top, S); r2(x0 - 1, top + 1, x1 + 1, top + 1, L); for (let x = x0; x <= x1; x += 2) px(x, top + 2, S); }
    else if (tipo === 'cri') { r2(x0, top - 2, x1, top - 1, V.criS); px(x0 + 6, top - 5, V.criS); px(x0 + 6, top - 4, V.criS); px(x0 + 6, top - 3, V.criS); }
    else { r2(x0, top, x1, top, V.pieS); r2(x0, top + 1, x1, top + 1, V.pie); }
    // las ventanas: oscuras con su reflejo, algunas encendidas, con persiana o con un aparato de aire; alféizar y dintel
    if (tipo !== 'cri') for (let wy = top + 5; wy <= 78; wy += 7) for (let wx = x0 + 3; wx + 3 <= x1 - 2; wx += 6) {
      const n = h(wx, wy, 42), luz = n < 0.1;
      r2(wx, wy, wx + 2, wy + 3, luz ? V.ventC : V.vent);
      if (!luz) { px(wx, wy, V.ventL); if (n > 0.78) r2(wx, wy, wx + 2, wy + 1, V.persiana); }
      r2(wx - (tipo === 'pie' ? 1 : 0), wy + 4, wx + 2 + (tipo === 'pie' ? 1 : 0), wy + 4, tipo === 'lad' ? V.pie : L);
      if (tipo !== 'lad') r2(wx, wy - 1, wx + 2, wy - 1, S);
      if (n > 0.9) r2(wx, wy + 5, wx + 2, wy + 5, V.aire);
    }
    // la escalera de incendios: rellanos con su barandilla en cada planta y la escalerilla en diagonal
    if (esc) for (let wy = top + 5; wy <= 78; wy += 7) { const a = x1 - 13, b = x1 - 3; r2(a, wy + 5, b, wy + 5, V.fuego); for (let x = a; x <= b; x += 2) px(x, wy + 3, V.fuego); px(a, wy + 4, V.fuego); px(b, wy + 4, V.fuego);
      if (wy + 12 <= 84) for (let k = 0; k < 7; k++) px(a + 2 + k, wy + 6 + k, V.fuego); }
    // el depósito de agua de madera en el tejado, sobre sus patas, con los aros y el tejadillo cónico
    if (tanque) { const tx = Math.round(x0 + (x1 - x0) * 0.62); r2(tx - 3, top - 3, tx - 3, top - 1, V.fuego); r2(tx + 3, top - 3, tx + 3, top - 1, V.fuego); r2(tx - 3, top - 3, tx + 3, top - 3, V.fuego);
      r2(tx - 3, top - 11, tx + 3, top - 4, V.madera); r2(tx - 3, top - 11, tx - 3, top - 4, V.maderaL); r2(tx + 3, top - 11, tx + 3, top - 4, V.maderaS); r2(tx - 3, top - 9, tx + 3, top - 9, V.maderaS); r2(tx - 3, top - 6, tx + 3, top - 6, V.maderaS);
      r2(tx - 4, top - 12, tx + 4, top - 12, V.tejaT); r2(tx - 3, top - 13, tx + 3, top - 13, V.tejaT); r2(tx - 1, top - 14, tx + 1, top - 14, V.tejaT); px(tx, top - 15, V.tejaT); px(tx - 3, top - 13, V.maderaL); }
    // la planta baja: el rótulo de barras (sin letras), el toldo de rayas y el escaparate con su puerta y lo que exponen
    const ro = hex(rot);
    r2(x0 + 1, 85, x1 - 1, 89, ro); r2(x0 + 1, 85, x1 - 1, 85, c_vpMz(ro, hex('#ffffff'), 0.3)); r2(x0 + 4, 87, x0 + 4 + Math.floor((x1 - x0) / 3), 87, c_vpMz(ro, hex('#ffffff'), 0.7)); px(x1 - 5, 87, hex('#ffffff'));
    for (let y = 90; y <= 93; y++) for (let x = x0 + 1 + (93 - y) * 0; x <= x1 - 1; x++) px(x, y, y === 93 ? c_vpMz(ro, hex('#000000'), 0.35) : ((x >> 1) & 1) ? ro : hex('#f4f0e8'));
    r2(x0 + 1, 94, x1 - 1, 103, V.vent); const pm = Math.round((x0 + x1) / 2); r2(pm - 2, 95, pm + 1, 103, V.puerta); px(pm + 1, 99, V.aceraL);
    for (let x = x0 + 3; x < x1 - 2; x += 3) if (Math.abs(x - pm) > 3) px(x, 101 + (x & 1), c_VE_ROPA[(x * 7) % 10]);
    for (let k = 0; k < 4; k++) px(x0 + 3 + k, 96 + k, V.ventL);
    r2(x0, 85, x0, 104, S); r2(x1, 85, x1, 104, S);
  }
  // la acera de enfrente, el bordillo, la calzada con sus rayas y la alcantarilla, nuestro bordillo y nuestra acera
  for (let y = 104; y <= 131; y++) for (let x = 0; x <= 206; x++) {
    let c;
    if (y <= 107) c = y === 104 ? V.aceraL : (x % 9 === 0 ? V.aceraS : V.acera);
    else if (y === 108) c = V.aceraS; else if (y === 109) c = V.asfS;
    else if (y <= 121) { const n = h(x, y, 43); c = n < 0.15 ? V.asfS : n > 0.88 ? V.asfL : V.asf; if (y === 115 && x % 14 < 7) c = V.raya; }
    else if (y === 122) c = V.aceraL; else if (y === 123) c = V.aceraS;
    else { c = (x + (y > 127 ? 6 : 0)) % 12 === 0 || y === 127 ? V.aceraS : V.acera; if (h(x, y, 44) < 0.05) c = V.aceraS; }
    px(x, y, c);
  }
  for (let i = -4; i <= 4; i++) { px(122 + i, 117, V.asfS); px(122 + i, 119, V.asfS); } for (let i = -5; i <= 5; i++) px(122 + i, 118, Math.abs(i) > 3 ? hex('#6a6c74') : hex('#2e3038'));
  // la boca de riego, la papelera de rejilla, el buzón azul y la farola con su brazo
  r2(91, 125, 93, 129, hex('#c83a2a')); r2(90, 126, 94, 126, hex('#c83a2a')); px(92, 124, hex('#e86a4a')); px(91, 125, hex('#e86a4a')); r2(90, 130, 94, 130, hex('#8a2a1e'));
  r2(107, 124, 111, 130, hex('#2e4a3a')); for (let y = 125; y <= 129; y += 2) r2(108, y, 110, y, hex('#4a6a5a')); r2(106, 124, 112, 124, hex('#1e3a2a'));
  r2(173, 123, 179, 130, hex('#2a4a9a')); r2(173, 123, 179, 124, hex('#4a6ab8')); r2(174, 126, 178, 126, hex('#1a2a6a')); r2(174, 131, 174, 131, hex('#1a2a6a')); r2(178, 131, 178, 131, hex('#1a2a6a'));
  r2(146, 72, 147, 131, hex('#2e463a')); r2(145, 126, 148, 131, hex('#2e463a')); r2(146, 72, 146, 125, hex('#4a6a58')); r2(137, 72, 147, 73, hex('#2e463a')); r2(135, 73, 139, 75, hex('#2e463a')); r2(136, 76, 138, 76, hex('#f4ecc8'));
}

// lo que se mueve en la calle (dentro del hueco del ventanal): nubes, palomas, coches, peatones, el perro y el vapor
function c_veCalleViva(R, t, cielo) {
  const V = c_VE;
  R.recorte([0, 18, 203, 131]);
  // las nubes, solo en el cielo libre: tres capas a tres velocidades (lejos pequeñas y lentas, cerca grandes y rápidas)
  const CAPAS = [[0.8, 9, 28, 4], [1.7, 14, 36, 3], [3.2, 22, 30, 2]];
  CAPAS.forEach(([v, w, y0, n], c) => { for (let k = 0; k < n; k++) { const x = ((h(k, c, 45) * 260 + t * v) % 280) - 40, y = y0 + Math.round(h(k, c + 5, 45) * 10) - (c === 2 ? 4 : 0); c_veNube(R, x, y, w + h(k, c, 46) * 5, cielo); } });
  // las palomas que cruzan el cielo
  for (let k = 0; k < 3; k++) { const u = ((t * 11 + k * 97) % 300), x = Math.round(230 - u), y = Math.round(34 + k * 5 + Math.sin(t * 1.7 + k) * 2), al = Math.floor(t * 7 + k) % 2;
    if (x < 0 || x > 203 || !cielo[y * 320 + x]) continue; R.pset(x, y, hex('#3a3a46')); R.pset(x - 1, y - al, hex('#3a3a46')); R.pset(x + 1, y - al, hex('#3a3a46')); R.pset(x + 2, y - al + (al ? 0 : 1), hex('#3a3a46')); }
  // los peatones de la acera de enfrente (pequeños) y los de la nuestra
  for (let k = 0; k < 7; k++) { const d = k & 1 ? 1 : -1, v = 5 + h(k, 1, 47) * 4, x = d > 0 ? ((t * v + h(k, 2, 47) * 240) % 240) - 20 : 220 - ((t * v + h(k, 2, 47) * 240) % 240); c_vePeaton(R, x, 107, 6, t, k, d); }
  for (let k = 0; k < 4; k++) { const d = k & 1 ? -1 : 1, v = 9 + h(k, 3, 47) * 5, x = d > 0 ? ((t * v + h(k, 4, 47) * 260) % 260) - 30 : 230 - ((t * v + h(k, 4, 47) * 260) % 260); c_vePeaton(R, x, 131, 10, t, k + 7, d);
    if (k === 1) { const px = Math.round(x + 7 * d), al = Math.floor(t * 8) % 2; c_vpR(R, px - 2, 128, px + 2, 129, hex('#8a5a2a')); R.pset(px + 3 * -d, 127, hex('#8a5a2a')); R.pset(px + 2 * -d, 127, hex('#6a3a1a')); R.pset(px - 2, 130 + al, hex('#6a3a1a')); R.pset(px + 2, 131 - al, hex('#6a3a1a')); R.linea(x + 3 * d, 126, px - 2 * d, 127, hex('#c83a3a')); } }
  // las palomas que picotean en nuestra acera
  for (let k = 0; k < 2; k++) { const x = 118 + k * 7, pi = (t * 1.6 + k * 0.7) % 2 < 0.4 ? 1 : 0; c_vpR(R, x, 129, x + 2, 130, hex('#7a7a88')); R.pset(x + 3, 128 + pi, hex('#4a4a58')); R.pset(x, 129, hex('#9a9aa8')); R.pset(x + 1, 131, hex('#c87a4a')); }
  // el tráfico: carril de enfrente hacia la izquierda (ruedas en y 116), carril de cerca hacia la derecha (y 121)
  const LEJOS = [['taxi', 0], ['coche', 120], ['bus', 205]], CERCA = [['taxi', 0], ['furgo', 95], ['taxi', 190]];
  for (const [tipo, off] of LEJOS) { const x = 230 - ((t * 24 + off) % 300); c_veCoche(R, x, 116, tipo, -1, t); }
  for (const [tipo, off] of CERCA) { const x = ((t * 31 + off) % 300) - 50; c_veCoche(R, x, 121, tipo, 1, t); }
  // el vapor que sale de la alcantarilla (por delante de los coches)
  for (let k = 0; k < 7; k++) { const p = (t * 0.45 + k / 7) % 1, cx = 122 + p * 8 + Math.sin(t * 1.3 + k * 2) * 2, cy = 117 - p * 34, r = 2 + p * 6, f = (1 - p) * 0.75;
    for (let j = -Math.ceil(r); j <= r; j++) for (let i = -Math.ceil(r); i <= r; i++) { const d = Math.hypot(i, j) / r; if (d > 1) continue; const x = Math.round(cx + i), y = Math.round(cy + j); if (c_vpBy(x, y) < f * (1 - d * 0.6)) R.pset(x, y, j < 0 ? hex('#f4f6f8') : hex('#d8dee6')); } }
  R.recorte(null);
}

// una nube de tres tonos (sombra abajo, cuerpo, luz arriba), solo sobre el cielo libre
function c_veNube(R, cx, cy, w, cielo) {
  const B = [[0, 0, 0.3], [-0.3, 0.07, 0.21], [0.3, 0.06, 0.23], [-0.08, -0.13, 0.24], [0.14, -0.08, 0.2]];
  const disco = (x0, y0, r, c) => { for (let y = Math.floor(y0 - r); y <= y0 + r; y++) for (let x = Math.floor(x0 - r); x <= x0 + r; x++) if ((x - x0) ** 2 + (y - y0) ** 2 <= r * r && x >= 0 && x <= 203 && y >= 18 && y <= 131 && cielo[y * 320 + x]) R.pset(x, y, c); };
  for (const [dx, dy, f] of B) disco(Math.round(cx + dx * w), Math.round(cy + dy * w + 1), Math.max(1, f * w), hex('#c4d8ea'));
  for (const [dx, dy, f] of B) disco(Math.round(cx + dx * w), Math.round(cy + dy * w), Math.max(1, f * w), hex('#e8f2fa'));
  for (const [dx, dy, f] of B) disco(Math.round(cx + dx * w - 1), Math.round(cy + dy * w - 1), Math.max(1, f * w * 0.65), hex('#ffffff'));
}

// un peatón de la calle: alto 6 (acera de enfrente) o 10 (nuestra acera), que anda hacia d
function c_vePeaton(R, x, yb, alto, t, k, d) {
  const V = c_VE, ropa = c_VE_ROPA[k % 10], piel = V[c_VE_PIEL[k % 4]], pelo = V[c_VE_PELO[(k >> 1) % 4]], paso = Math.floor(t * 6 + k) % 2, P = (a, b, c) => R.pset(Math.round(x + a), b, c);
  if (alto <= 6) { P(paso, yb, V.fuego); P(1 - paso, yb, V.fuego); P(0, yb - 1, hex('#3a3a4a')); P(1, yb - 1, hex('#3a3a4a')); P(0, yb - 2, ropa); P(1, yb - 2, ropa); P(0, yb - 3, ropa); P(1, yb - 3, ropa); P(d > 0 ? 1 : 0, yb - 4, piel); P(d > 0 ? 0 : 1, yb - 4, pelo); P(0, yb - 5, pelo); P(1, yb - 5, pelo); return; }
  const pan = (k * 3) % 2 ? hex('#2a3448') : hex('#4a4038');
  P(paso ? -1 : 0, yb, V.fuego); P(paso ? 2 : 3, yb, V.fuego); P(paso ? 0 : 0, yb - 1, pan); P(paso ? 1 : 2, yb - 1, pan); P(0, yb - 2, pan); P(2, yb - 2, pan); P(1, yb - 2, pan);
  for (let j = 3; j <= 6; j++) for (let i = 0; i <= 2; i++) P(i, yb - j, ropa); P(d > 0 ? 3 : -1, yb - 5 + paso, ropa); P(d > 0 ? -1 : 3, yb - 4 - paso, ropa);
  P(0, yb - 7, piel); P(1, yb - 7, piel); P(2, yb - 7, piel); P(0, yb - 8, piel); P(1, yb - 8, piel); P(2, yb - 8, piel); P(d > 0 ? 0 : 2, yb - 8, pelo); P(0, yb - 9, pelo); P(1, yb - 9, pelo); P(2, yb - 9, pelo); P(d > 0 ? 2 : 0, yb - 8, hex('#1a1a22'));
}

// un vehículo de la calle (x = su extremo izquierdo; d = hacia dónde va: el morro delante)
function c_veCoche(R, x, yb, tipo, d, t) {
  const V = c_VE, L = tipo === 'bus' ? 40 : tipo === 'furgo' ? 21 : tipo === 'coche' ? 16 : 18;
  const r = (a, b, c, e, col) => c_vpR(R, d > 0 ? x + a : x + L - c, yb + b, d > 0 ? x + c : x + L - a, yb + e, col);
  const rueda = (a) => { const cx = d > 0 ? x + a : x + L - a; R.disco(cx, yb - 1, 2.2, V.rueda); R.pset(Math.round(cx), yb - 1, hex('#8a8e98')); };
  if (tipo === 'bus') {
    r(0, -15, L, -3, hex('#e8ecf0')); r(0, -15, L, -15, hex('#c8ccd4')); r(0, -6, L, -4, hex('#2a5ab8')); r(0, -3, L, -3, hex('#8a8e98'));
    for (let i = 3; i < L - 7; i += 5) { r(i, -12, i + 3, -8, V.vidrio); r(i, -12, i, -12, V.vidrioL); }
    r(L - 5, -13, L - 1, -7, V.vidrio); r(L - 4, -13, L - 3, -12, V.vidrioL); r(L, -5, L, -4, V.faro); r(0, -6, 0, -5, V.piloto); r(L - 3, -16, L - 1, -16, hex('#f4a830'));
    rueda(6); rueda(L - 7);
  } else if (tipo === 'furgo') {
    r(0, -12, L - 4, -2, hex('#f0f0ec')); r(L - 4, -8, L, -2, hex('#f0f0ec')); r(0, -12, L - 4, -12, hex('#d0d0cc')); r(L - 4, -7, L - 1, -5, V.vidrio); r(L - 3, -7, L - 3, -6, V.vidrioL);
    r(2, -8, L - 7, -6, hex('#3a8ac8')); r(0, -3, L, -2, hex('#a8a8a4')); r(L, -4, L, -4, V.faro); r(0, -10, 0, -9, V.piloto); rueda(4); rueda(L - 4);
  } else {
    const cu = tipo === 'taxi' ? V.taxi : hex('#2c3240'), cs = tipo === 'taxi' ? V.taxiS : hex('#1c2028'), cl = tipo === 'taxi' ? V.taxiL : hex('#4a5264');
    r(0, -6, L, -2, cu); r(0, -6, L, -6, cl); r(0, -3, L, -2, cs); r(4, -10, L - 5, -7, cu); r(4, -10, L - 5, -10, cl);
    r(5, -9, 8, -7, V.vidrio); r(10, -9, L - 6, -7, V.vidrio); r(5, -9, 5, -9, V.vidrioL); r(10, -9, 10, -9, V.vidrioL);
    if (tipo === 'taxi') { r(8, -11, 10, -11, hex('#fff8e0')); r(1, -4, L - 1, -4, hex('#1e1e24')); }
    r(L, -5, L, -4, V.faro); r(0, -5, 0, -5, V.piloto); rueda(3); rueda(L - 4);
  }
}

// el vestíbulo por dentro, fijo (en su búfer con huecos: el cristal queda transparente para ver la calle)
function c_veInterior(R) {
  const { rect, pset, linea, poligono } = R, V = c_VE;
  // el techo: casetones apenas marcados, la fila de luces empotradas y el canto del forjado
  for (let y = 0; y <= 16; y++) for (let x = 0; x < 320; x++) { let c = V.techo; if (y >= 14) c = y === 16 ? V.montS : V.techoS; else if (x < 276 && (x % 40 === 0 || y === 7)) c = V.techoJ; pset(x, y, c); }
  for (let x = 20; x < 276; x += 40) { rect(x - 2, 10, x + 2, 11, V.techoJ); rect(x - 1, 10, x + 1, 10, V.techoL); }   // (detrás de Atom, techo liso y tranquilo)
  // el muro cortina: marco de arriba, parteluces, travesaño y peana, con los tornillos de las uniones
  const MU = [64, 98, 132, 166];
  rect(0, 17, 203, 19, V.mont); rect(0, 17, 203, 17, V.montL); rect(0, 19, 203, 19, V.montS); rect(0, 18, 1, 131, V.mont);
  rect(0, 68, 203, 70, V.mont); rect(0, 68, 203, 68, V.montL); rect(0, 70, 203, 70, V.montS);
  rect(0, 127, 203, 131, V.mont); rect(0, 127, 203, 127, V.montL); rect(0, 131, 203, 131, V.montS);
  for (const mx of MU) { rect(mx, 18, mx + 2, 131, V.mont); rect(mx, 18, mx, 131, V.montL); rect(mx + 2, 18, mx + 2, 131, V.montS); for (const y of [19, 69, 128]) pset(mx + 1, y, V.montL); }
  // la columna de la esquina, chapada en piedra clara con sus juntas
  for (let y = 17; y <= 131; y++) for (let x = 203; x <= 211; x++) pset(x, y, x === 203 ? V.colL : x >= 210 ? V.colS : (y - 17) % 22 === 0 ? V.colS : V.col);
  // la pared de travertino: losas con junta (hiladas a matajunta), el veteado horizontal y los poros, el brillo del pulido
  // arriba y la sombra que deja la entreplanta
  for (let y = 18; y <= 131; y++) for (let x = 212; x < 320; x++) {
    const fila = Math.floor((y - 18) / 22), n = h(x >> 1, y, 51), banda = Math.sin(y * 0.8 + h(x >> 4, y >> 2, 52) * 3);
    let c = banda > 0.6 ? V.travV : V.trav;
    if (x > 276 && y < 46) { /* detrás de Atom, la piedra sin poros: tranquila */ } else if (n < 0.06) c = V.travS; else if (n > 0.96) c = V.travL;
    if (y < 30 && c_vpBy(x, y) < (30 - y) / 26) c = V.travL;
    if (y >= 69 && y < 77 && c_vpBy(x, y) < (77 - y) / 10) c = V.travS;
    if ((x - 212 + (fila & 1) * 13) % 27 === 0 || (y - 18) % 22 === 0) c = V.travJ;
    pset(x, y, c);
  }
  // los dos cuadros abstractos de la entreplanta (lejos de la esquina de Atom) con su luz de cuadro
  rect(218, 24, 242, 41, hex('#3a3430')); rect(219, 25, 241, 40, hex('#f2eee6')); rect(221, 27, 231, 38, hex('#c84a3a')); R.disco(236, 31, 3, hex('#e8b838')); rect(233, 35, 239, 38, hex('#2a4a8a')); rect(221, 27, 231, 27, hex('#e06a5a'));
  rect(250, 26, 270, 42, hex('#3a3430')); rect(251, 27, 269, 41, hex('#e8e4dc')); rect(252, 28, 268, 31, hex('#3a6a8a')); rect(252, 33, 268, 35, hex('#88a8b8')); rect(252, 37, 262, 40, hex('#d89a4a'));
  for (const [a, b] of [[226, 236], [256, 266]]) { rect(a, 21, b, 21, V.aceroS); for (let x = a; x <= b; x += 2) pset(x, 22, hex('#f4ecd0')); }
  // la losa de la entreplanta con sus luces empotradas debajo
  rect(124, 61, 297, 68, V.losa); rect(124, 61, 297, 61, hex('#ffffff')); rect(124, 66, 297, 66, V.losaS); rect(124, 67, 297, 68, hex('#a8a29a')); rect(124, 61, 125, 68, V.losaS);
  for (let x = 132; x < 296; x += 16) { pset(x, 68, hex('#fff8e0')); pset(x + 1, 68, hex('#fff8e0')); }
  // las guías del ascensor de cristal, con sus anclajes, el foso abajo y la maquinaria arriba (tonos suaves: esquina de Atom)
  for (const gx of [298, 315]) { rect(gx, 18, gx + 1, 131, V.riel); rect(gx + 1, 18, gx + 1, 131, V.rielS); for (let y = 50; y < 131; y += 20) rect(gx - 1, y, gx + 2, y + 1, V.rielS); }
  for (let y = 18; y <= 46; y++) for (const gx of [298, 299, 315, 316]) pset(gx, y, c_vpMz(R.pget(gx, y), V.trav, 0.55));   // detrás de Atom, las guías se funden con la piedra
  rect(297, 18, 317, 21, V.travS); rect(297, 128, 317, 131, V.aceroS); rect(297, 128, 317, 128, V.acero);
  rect(297, 66, 300, 68, V.losaS);
  // el panel de granito del emblema, con su bisel y el moteado de la piedra
  for (let y = 76; y <= 112; y++) for (let x = 228; x <= 278; x++) { let c = h(x, y, 54) < 0.12 ? V.granL : V.gran; if (x === 228 || y === 76) c = V.granL; else if (x === 278 || y === 112) c = V.granS; pset(x, y, c); }
  // el anillo de acero (sombreado con la luz arriba a la izquierda) y la estrella
  for (let y = 78; y <= 110; y++) for (let x = 237; x <= 269; x++) { const dx = x - 253, dy = y - 94, d = Math.hypot(dx, dy); if (d < 10.5 || d > 14.5) continue; const l = -(dx + dy) / (d * 1.414); pset(x, y, d < 11.3 || d > 13.8 ? V.anilloS : l > 0.45 ? V.anilloL : l > -0.3 ? V.anillo : V.anilloS); }
  const est = (r0, r1, c) => { const p = []; for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, r = k & 1 ? r1 : r0; p.push([253 + Math.cos(a) * r, 94.5 + Math.sin(a) * r]); } poligono(p, c); };
  est(8.6, 3.6, V.anilloS); est(7.6, 3.1, V.luzE); est(4, 1.6, hex('#ffffff'));
  // la escalera mecánica: el costado de acero cepillado (en diagonal), el pie y el arranque arriba
  poligono([[126, 64], [136, 64], [194, 122], [204, 122], [204, 132], [197, 132], [136, 71], [126, 71]], (x, y) => { const s = (x - y + 400) % 6; return s === 0 ? V.aceroL : s === 3 ? V.aceroS : V.acero; });
  linea(136, 64, 194, 122, V.aceroL); linea(136, 71, 197, 132, V.aceroS); rect(194, 122, 204, 123, V.aceroL); rect(194, 130, 204, 132, V.pasamanos); rect(126, 70, 136, 71, V.aceroS);
  // la puerta giratoria: el tambor de acero de arriba, los postes y el aro del suelo (el cristal y las hojas, vivos)
  rect(18, 60, 66, 70, V.mont); rect(18, 60, 66, 60, hex('#c8ced8')); rect(18, 61, 66, 62, V.montL); rect(18, 70, 66, 70, V.montS); for (let x = 22; x < 64; x += 6) pset(x, 66, V.montL);
  rect(18, 71, 20, 131, V.mont); rect(18, 71, 18, 131, V.montL); rect(64, 71, 66, 131, V.mont);
  // el suelo de mármol en perspectiva: losas con juntas y vetas, el reflejo del ventanal (y la sombra de los parteluces),
  // las manchas de sol que entran sesgadas, el reflejo del mostrador y el felpudo de la puerta
  for (let y = 132; y < 180; y++) {
    const dz = 24 / (y - 108), z = dz * 14, fila = Math.floor(z), juntaY = Math.floor(24 / (y - 109) * 14) !== fila;
    for (let x = 0; x < 320; x++) {
      const xw = (x - 160) * dz, ci = Math.floor(xw / 16), fx = xw / 16 - ci, par = (ci + fila) & 1;
      let c = par ? V.marm2 : V.marm;
      const vn = Math.sin(xw * 0.35 + z * 9 + h(ci, fila, 61) * 6 + Math.sin(xw * 0.1 + z * 3) * 2);
      if (Math.abs(vn) < 0.05) c = V.marmV; else if (h(x, y, 62) < 0.04) c = V.marmJ;
      if (juntaY || fx * 16 < dz) c = V.marmJ;
      const ky = (y - 132) / 24;
      if (x <= 203 && ky < 1) { const enMu = MU.some((mx) => x >= mx && x <= mx + 2) || x <= 1; c = enMu ? c_vpMz(c, V.mont, 0.25 * (1 - ky)) : (c_vpBy(x, y) < 1 - ky ? c_vpMz(c, hex('#e4f0f8'), 0.35 * (1 - ky * 0.7)) : c); }
      else if (x > 211 && ky < 0.6) c = c_vpMz(c, hex('#efe6d6'), 0.18);
      const xs = x - (y - 132) * 0.8;
      if (xs > 2 && xs < 202 && x < 212 && y < 172 && !MU.some((mx) => xs >= mx - 1 && xs <= mx + 3) && (y < 166 || c_vpBy(x, y) < (172 - y) / 6)) c = c_vpMz(c, hex('#fff4dc'), 0.28);
      const ex = (x - 140) / 46, ey = (y - 164) / 8, dm = Math.hypot(ex, ey);
      if (dm < 1) { const an = Math.atan2(ey, ex), rs = 0.18 + 0.62 * Math.pow(Math.abs(Math.cos(an * 4)), 5) * (Math.cos(an * 4) > 0 ? 1 : 0.55);
        c = dm > 0.9 ? (dm > 0.97 ? hex('#2e3a36') : hex('#3e5048')) : dm > 0.86 ? hex('#c8a860') : dm < rs ? (Math.sin(an * 8) > 0 ? hex('#d8cfbe') : hex('#9a9284')) : dm < 0.2 ? hex('#3e5048') : (h(x, y, 64) < 0.06 ? V.marmV : hex('#efe9dd')); }
      const u = (x - 253) / 39; if (Math.abs(u) <= 1) { const yb = 141 + 5 * (1 - u * u); if (y > yb && y < yb + 9 && c_vpBy(x, y) < 0.6) c = c_vpMz(c, V.nogalS, 0.3 * (1 - (y - yb) / 9)); }
      pset(x, y, c);
    }
  }
  for (let y = 133; y <= 139; y++) { const w = 26 + (y - 133); rect(42 - w, y, 42 + w, y, (y & 1) ? hex('#3a3c44') : hex('#4a4c54')); }
  for (let x = 18; x <= 66; x++) { const u = (x - 42) / 24; pset(x, Math.round(132 + 2 * Math.sqrt(Math.max(0, 1 - u * u))), hex('#9aa0aa')); }
  // las macetas de las palmeras (la palmera, viva) y el banco de cuero con sus botones y patas cromadas, con sus sombras
  for (const [mx, mb] of [[81, 141], [207, 144]]) {
    for (let x = mx - 11; x <= mx + 11; x++) for (let y = mb - 1; y <= mb + 2; y++) if (((x - mx) / 11) ** 2 + ((y - mb) / 2.5) ** 2 < 1 && c_vpBy(x, y) < 0.6) pset(x, y, hex('#a89e8e'));
    for (let y = mb - 13; y <= mb; y++) for (let x = mx - 7; x <= mx + 7; x++) pset(x, y, x <= mx - 5 ? V.macetaL : x >= mx + 5 ? V.macetaS : (x - mx + 7) % 5 === 0 ? V.macetaS : V.maceta);
    rect(mx - 8, mb - 14, mx + 8, mb - 13, V.macetaL); rect(mx - 6, mb - 15, mx + 6, mb - 15, V.tierra);
  }
  for (let x = 92; x <= 134; x++) for (let y = 137; y <= 140; y++) if (c_vpBy(x, y) < 0.55) pset(x, y, hex('#b4ac9e'));
  rect(96, 129, 130, 134, V.cuero); rect(96, 129, 130, 129, V.cueroL); rect(96, 134, 130, 134, V.cueroS); for (let x = 100; x < 128; x += 6) { pset(x, 131, V.boton); pset(x + 3, 132, V.boton); }
  for (const lx of [98, 128]) { rect(lx, 135, lx, 138, V.aceroL); pset(lx + 1, 138, V.aceroS); }
  // el mostrador curvo: el tablero visto desde arriba, el canto blanco, el frente de listones de nogal (más oscuro en
  // los extremos, que tuercen), la tira de luz y el zócalo; encima, el timbre, el jarrón con flores y el pie del monitor
  rect(216, 113, 290, 113, V.mesaBS);
  for (let x = 214; x <= 292; x++) {
    const u = (x - 253) / 39, cur = 1 - u * u, yt = Math.round(117 + 3 * cur), yb = Math.round(141 + 5 * cur);
    for (let y = 114; y < yt; y++) pset(x, y, c_vpBy(x, y) < 0.15 ? V.mesaBS : V.mesaT);
    rect(x, yt, x, yt + 2, V.mesaB); pset(x, yt, hex('#ffffff')); pset(x, yt + 3, V.mesaBS);
    for (let y = yt + 4; y <= yb - 4; y++) { const sl = (x - 214) % 3; let c = sl === 0 ? V.nogalS : sl === 1 ? V.nogal : V.nogalL; if (h(x, y >> 1, 53) < 0.15) c = V.nogalS; if (Math.abs(u) > 0.78 && c_vpBy(x, y) < (Math.abs(u) - 0.78) * 4) c = V.nogalS; pset(x, y, c); }
    pset(x, yb - 3, V.led); rect(x, yb - 2, x, yb, hex('#24262c'));
  }
  rect(222, 110, 226, 113, V.aceroS); rect(223, 109, 225, 109, V.acero); pset(224, 108, V.aceroL);
  rect(281, 104, 284, 113, hex('#a8c8d8')); rect(282, 105, 283, 112, hex('#d8eef4')); for (const [fx, fy, fc] of [[280, 101, '#e84a6a'], [283, 99, '#f4d040'], [285, 102, '#e84a6a'], [282, 103, '#3a8a4a'], [284, 103, '#3a8a4a']]) { pset(fx, fy, hex(fc)); pset(fx + 1, fy, hex(fc)); pset(fx, fy + 1, hex(fc)); }
  rect(240, 112, 243, 113, V.aceroS); rect(241, 110, 242, 111, V.aceroS);
}
// lo vivo del vestíbulo: la puerta giratoria, la gente, la escalera mecánica, el ascensor, la entreplanta, las palmeras,
// la recepcionista y su monitor, la luz del emblema
function c_veVida(R, t, o) {
  const { pset, linea, poligono } = R, V = c_VE, gente = o.gente !== false;
  // el emblema: un halo de luz sobre el granito, la estrella que late y una luz que recorre el anillo
  const lat = 0.5 + 0.5 * Math.sin(t * 2.2);
  for (let y = 77; y <= 111; y++) for (let x = 230; x <= 276; x++) { const d = Math.hypot(x - 253, y - 94); if (d > 14.5 && d < 20 && c_vpBy(x, y) < (1 - (d - 14.5) / 5.5) * (0.35 + lat * 0.3)) pset(x, y, V.luzE2); }
  if (lat > 0.6) { pset(253, 88, hex('#ffffff')); pset(252, 94, hex('#ffffff')); pset(254, 94, hex('#ffffff')); }
  for (let k = 0; k < 4; k++) { const a = t * 1.6 - k * 0.12; pset(Math.round(253 + Math.cos(a) * 12.4), Math.round(94 + Math.sin(a) * 12.4), k ? V.luzE : hex('#ffffff')); }
  // la puerta giratoria: el cristal del tambor, las hojas que giran (las de atrás antes de quien pasa, las de delante
  // después) y la señora que sale, va al mostrador, habla y vuelve (un ciclo de 22 s)
  c_vpVelo(R, 21, 71, 63, 130, V.velo, 0.1);
  const giro = t * 0.9, hojas = [0, 1, 2, 3].map((k) => giro + k * Math.PI / 2);
  const hoja = (a) => { const xe = Math.round(42 + Math.cos(a) * 20), lo = Math.min(42, xe), hi = Math.max(42, xe); if (hi - lo > 1) c_vpVelo(R, lo, 73, hi, 128, hex('#e4f0f8'), 0.22); R.rect(xe, 72, xe, 129, V.aceroL); linea(42, 104, xe, 104, V.aceroS); R.rect(lo, 72, hi, 72, V.aceroS); };
  for (const a of hojas) if (Math.sin(a) < 0) hoja(a);
  const ci = (t + 4) % 22;
  if (gente) {
    let px = 42, py = 136, d = 1, anda = true;
    if (ci < 1.2) { px = 42; py = 133; anda = true; }
    else if (ci < 8) { const u = (ci - 1.2) / 6.8; px = 42 + u * 186; py = 136 + u * 12; }
    else if (ci < 12) { px = 228; py = 148; anda = false; }
    else if (ci < 18.8) { const u = (ci - 12) / 6.8; px = 228 - u * 186; py = 148 - u * 12; d = -1; }
    else { px = 42; py = 134; d = -1; }
    c_veGente(R, px, Math.round(py), t, 3, { d, anda, habla: !anda && ci % 1 < 0.6 });
  }
  for (const a of hojas) if (Math.sin(a) >= 0) hoja(a);
  R.rect(41, 71, 43, 130, V.mont); pset(42, 71, V.montL);
  if (gente) {
    // el guardia junto a la puerta: gorra, uniforme oscuro, la luz de la radio y una mirada de vez en cuando
    c_veGente(R, 4, 141, t, 0, { d: (t % 9) < 6 ? 1 : -1, ropa: hex('#1e2a44'), gorra: true });
    if (Math.floor(t * 2) % 3 === 0) pset(9, 133, hex('#ff4a3a'));
    // el señor del banco que lee el periódico (barras, sin letras) y pasa la hoja
    c_veGente(R, 108, 134, t, 6, { sentado: true, d: 1 });
    const hojaP = (t % 7) < 0.5, pw = hojaP ? 4 : 7;
    R.rect(112, 119, 112 + pw, 126, hex('#ece8dc')); R.rect(112, 119, 112 + pw, 119, hex('#c8c4b8')); for (let y = 121; y <= 125; y += 2) R.rect(113, y, 111 + pw, y, hex('#9a968c')); R.rect(112 + Math.floor(pw / 2), 119, 112 + Math.floor(pw / 2), 126, hex('#c8c4b8'));
  }
  // las palmeras, que se mecen con el aire de la entrada
  c_vePalmera(R, 81, 126, t, 0); c_vePalmera(R, 207, 129, t, 1);
  // la escalera mecánica: los peldaños que corren (sube), la gente que sube y baja, el cristal y el pasamanos
  const fase = (t * 7) % 4;
  for (let x = 138; x <= 193; x++) { const y = 64 + (x - 136) - 1, k = ((x + fase) % 4 + 4) % 4; pset(x, y, k < 1 ? V.aceroL : V.pasamanos); if (k < 1) pset(x, y - 1, V.aceroS); }
  if (gente) for (let k = 0; k < 2; k++) {
    const p = ((t / 8 + k * 0.5) % 1), sube = k === 0, s = sube ? p : 1 - p, x = 192 - s * 56, yb = 64 + (x - 136) - 1;
    if (c_vpBy(Math.round(x), yb) < Math.min(1, Math.min(p, 1 - p) * 8)) c_veGente(R, x - 2, yb, t, 4 + k * 3, { d: sube ? -1 : 1, quieto: true });
  }
  c_vpVelo(R, 136, 52, 196, 122, V.velo, (x, y) => { const yt = 64 + (x - 136); return y < yt && y >= yt - 11 ? ((x - y) % 15 === 0 ? 0.45 : 0.2) : 0; });
  linea(133, 53, 194, 112, V.pasamanos); linea(133, 52, 194, 111, hex('#3a3c44')); linea(194, 112, 197, 116, V.pasamanos); linea(197, 116, 197, 121, V.pasamanos); linea(133, 53, 130, 56, V.pasamanos);
  // el ascensor de cristal: sube a la entreplanta, espera y baja (un ciclo de 14 s); los cables y su pasajero
  const ca = (t + 2) % 14, ua = ca < 4 ? 0 : ca < 7 ? (ca - 4) / 3 : ca < 11 ? 1 : 1 - (ca - 11) / 3, sa = ua * ua * (3 - 2 * ua), yb = Math.round(131 - sa * 63);
  R.rect(304, 21, 304, yb - 23, V.rielS); R.rect(310, 21, 310, yb - 23, V.rielS);
  if (gente && Math.floor((t + 2) / 14) % 2 === 0) c_veGente(R, 305, yb - 1, t, 8, { d: -1, quieto: true });
  c_vpVelo(R, 301, yb - 21, 313, yb - 1, V.velo, 0.25);
  R.rect(300, yb - 22, 314, yb - 22, V.aceroS); R.rect(300, yb - 23, 314, yb - 23, V.aceroL); R.rect(300, yb - 22, 300, yb, V.acero); R.rect(314, yb - 22, 314, yb, V.aceroS); R.rect(300, yb, 314, yb, V.aceroS);
  R.rect(301, yb - 11, 313, yb - 11, V.aceroL); R.rect(303, yb - 25, 311, yb - 24, V.aceroS); pset(307, yb - 25, hex('#ffd860'));
  for (let k = 0; k < 4; k++) pset(302 + k, yb - 20 + k, hex('#ffffff'));
  // la entreplanta: la gente que pasea por detrás de la barandilla, el cristal, los postes y el pasamanos
  if (gente) for (let k = 0; k < 2; k++) { const v = 7 + k * 3, L = 140, p = (t * v + k * 70) % (2 * L), x = 142 + (p < L ? p : 2 * L - p), d = p < L ? 1 : -1; c_veGente(R, x, 60, t, 1 + k * 4, { d, pequeno: true }); }
  c_vpVelo(R, 124, 50, 297, 60, V.velo, (x, y) => ((x - y) % 23 === 0 ? 0.5 : 0.18));
  R.rect(124, 49, 297, 49, V.pasamanos); R.rect(124, 48, 297, 48, V.aceroS); for (let x = 128; x <= 296; x += 28) R.rect(x, 49, x, 60, V.aceroS);
  // la recepcionista con su cascos, que teclea y levanta la cabeza a quien llega; el monitor que cambia de pantalla
  if (gente) { const mira = ci > 7.5 && ci < 12.2; c_veGente(R, 260, 121, t, 9, { d: mira ? -1 : 1, recorta: 115, teclea: !mira, ropa: hex('#2a2a3a') }); }
  R.rect(236, 103, 247, 111, hex('#1a1c22'));
  const pant = Math.floor(t / 2.5) % 3;
  if (pant === 0) { R.rect(237, 104, 246, 110, hex('#e8f0f8')); for (let k = 0; k < 4; k++) { const al = 1 + Math.round((0.5 + 0.5 * Math.sin(t * 2 + k)) * 4); R.rect(238 + k * 2, 110 - al, 238 + k * 2, 110, hex(['#3a6ae8', '#e84a4a', '#3ac85a', '#f0c030'][k])); } }
  else if (pant === 1) { R.rect(237, 104, 246, 110, hex('#2a4a7a')); for (let k = 0; k < 6; k++) pset(238 + Math.round(h(k, 1, 63) * 7), 105 + Math.round(h(k, 2, 63) * 4), (t * 3 + k) % 2 < 1 ? hex('#7ae0ff') : hex('#ffffff')); }
  else { R.rect(237, 104, 246, 110, hex('#f4f2ee')); for (let k = 0; k < 6; k++) R.rect(238 + (k % 3) * 3, 105 + Math.floor(k / 3) * 3, 239 + (k % 3) * 3, 106 + Math.floor(k / 3) * 3, hex(['#3a6ae8', '#e8b838', '#3ac85a', '#e84a6a', '#8a5ae8', '#4ab0f0'][k])); }
  pset(237, 104, hex('#ffffff'));
}

// una persona de fondo: de 13 px (o.pequeno: de 9 px; o.sentado: sentada) con los pies en (x, yb); o.d hacia dónde
// mira, o.anda, o.quieto, o.habla, o.teclea, o.gorra, o.ropa; o.recorta: no pinta por debajo de esa fila (tras un mueble)
function c_veGente(R, x, yb, t, k, o = {}) {
  const V = c_VE, d = o.d ?? 1, ropa = o.ropa ?? c_VE_ROPA[k % 10], rs = c_vpMz(ropa, hex('#000000'), 0.3), piel = V[c_VE_PIEL[k % 4]], pelo = V[c_VE_PELO[(k + 1) % 4]], pan = k & 1 ? hex('#2a3448') : hex('#3a3430');
  const lim = o.recorta ?? 999, P = (i, j, c) => { const yy = yb - j; if (yy < lim) R.pset(Math.round(x) + (d > 0 ? i : 4 - i), yy, c); };
  if (o.pequeno) {
    const paso = Math.floor(t * 5 + k) % 2;
    P(paso ? 0 : 1, 0, V.fuego); P(paso ? 3 : 2, 0, V.fuego); P(1, 1, pan); P(2, 1, pan); P(1, 2, pan); P(2, 2, pan);
    for (let j = 3; j <= 5; j++) for (let i = 1; i <= 3; i++) P(i, j, i === 1 ? rs : ropa);
    P(1, 6, piel); P(2, 6, piel); P(3, 6, piel); P(1, 7, pelo); P(2, 7, pelo); P(3, 7, piel); P(1, 8, pelo); P(2, 8, pelo); P(3, 8, pelo); P(3, 7, hex('#1a1a22'));
    return;
  }
  const anda = o.anda && !o.quieto, paso = anda ? Math.floor(t * 6 + k) % 2 : -1, bob = o.teclea ? (Math.floor(t * 4) % 2) : 0;
  if (o.sentado) { P(4, 0, V.fuego); P(5, 0, V.fuego); P(4, 1, pan); P(4, 2, pan); P(4, 3, pan); P(1, 4, pan); P(2, 4, pan); P(3, 4, pan); P(4, 4, pan); }
  else { P(paso === 1 ? 0 : 1, 0, V.fuego); P(paso === 1 ? 4 : 3, 0, V.fuego); for (let j = 1; j <= 3; j++) { P(paso === 1 && j === 1 ? 0 : 1, j, pan); P(paso === 1 && j === 1 ? 4 : 3, j, pan); P(2, j, j === 3 ? pan : c_vpMz(pan, hex('#000000'), 0.3)); } }
  const y0 = o.sentado ? 4 : 3;
  for (let j = y0 + 1; j <= y0 + 5; j++) for (let i = 1; i <= 3; i++) P(i, j, i === 1 ? rs : ropa);
  if (o.teclea) { P(4, y0 + 2 + bob, piel); P(4, y0 + 3, ropa); } else if (o.habla) { P(4, y0 + 4, ropa); P(5, y0 + 5, piel); } else { P(0, y0 + 3 + (paso === 1 ? 1 : 0), rs); P(4, y0 + 3 + (paso === 0 ? 1 : 0), ropa); }
  const yc = y0 + 6 - bob;
  for (let j = yc; j <= yc + 2; j++) for (let i = 1; i <= 3; i++) P(i, j, piel);
  P(3, yc + 1, hex('#1a1a22')); if (o.habla && Math.floor(t * 6) % 2) P(3, yc, hex('#8a3a3a'));
  if (o.gorra) { for (let i = 0; i <= 4; i++) P(i, yc + 3, hex('#1a2238')); P(1, yc + 4, hex('#1a2238')); P(2, yc + 4, hex('#1a2238')); P(3, yc + 4, hex('#d8b040')); P(4, yc + 2, hex('#e8e8e0')); }
  else { P(0, yc + 1, pelo); P(1, yc + 2, pelo); P(1, yc + 3, pelo); P(2, yc + 3, pelo); P(3, yc + 3, pelo); P(0, yc + 2, pelo); if (k % 3 === 0) { P(0, yc, pelo); P(0, yc - 1, pelo); } }
  if (o.teclea) { P(0, yc + 1, hex('#1a1a22')); P(1, yc + 4, hex('#1a1a22')); P(2, yc + 4, hex('#1a1a22')); P(3, yc + 4, hex('#1a1a22')); }
}

// una palmera de interior (x, con la tierra de la maceta en base): tronco anillado y ocho hojas arqueadas con sus foliolos que se
// mecen un poco con el aire
function c_vePalmera(R, x, base, t, k) {
  const V = c_VE, cx = x + 1, yTop = base - 26;
  for (let y = yTop; y <= base; y++) { const xx = Math.round(x + (base - y) * 0.03); R.pset(xx, y, (y & 1) ? V.tronco : V.troncoS); R.pset(xx + 1, y, (y & 1) ? V.troncoS : V.tronco); }
  const A = [-2.8, -2.35, -1.95, -1.55, -1.2, -0.8, -0.35, -2.05];
  A.forEach((a0, i) => {
    const a = a0 + Math.sin(t * 1.1 + k * 2 + i) * 0.05, L = 13 + (i % 3) * 3;
    for (let s = 1; s <= L; s++) {
      const fx = cx + Math.cos(a) * s, fy = yTop + Math.sin(a) * s + s * s * 0.045;
      R.pset(Math.round(fx), Math.round(fy), V.hojaS);
      if (s > 2 && s % 2 === 0) { const lx = Math.round(fx), ly = Math.round(fy); R.pset(lx, ly + 1, i & 1 ? V.hojaL : V.hoja); R.pset(lx, ly + 2, V.hoja); if (s < L - 2) { R.pset(lx + (Math.cos(a) > 0 ? -1 : 1), ly + 2, V.hojaS); R.pset(lx, ly - 1, V.hojaL); } }
    }
  });
  R.disco(cx, yTop, 1.5, V.hojaS);
}

// la cámara de los ascensores: las tres puertas de cerca
function c_veAscensor(R, t, o) {
  const V = c_VE, { pset } = R, ab = o.abre ?? null, ap = ab == null ? 0 : Math.max(0, Math.min(1, o.apertura ?? 1)), CX = [70, 160, 250];
  R.copiar(c_vpFijo(R, 've_asc', () => c_veAscFijo(R)));
  // el brillo que recorre el acero de las puertas despacio, de izquierda a derecha
  const brillo = ((t * 22) % 420) - 50;
  CX.forEach((c, i) => {
    const a = i === ab ? ap : 0, w = Math.round(18 * a);
    if (a > 0) {
      // la cabina iluminada: paredes de madera, espejo, pasamanos, la luz del techo y el suelo
      for (let y = 94; y <= 149; y++) for (let x = c - 18; x <= c + 18; x++) {
        const lado = x < c - 14 || x > c + 14; let col = lado ? hex('#7a5434') : (x - c + 18) % 6 === 0 ? hex('#8a6040') : hex('#a87a50');
        if (y <= 96) col = hex('#fff6d8'); else if (y === 97) col = hex('#d8c8a8'); else if (y >= 104 && y <= 124 && !lado) col = (x + y) % 9 === 0 ? hex('#eef4f8') : hex('#b8c8d4');
        if (y === 128 && !lado) col = V.aceroL; if (y === 129 && !lado) col = V.aceroS; if (y >= 146) col = hex('#8a7a6a');
        pset(x, y, col);
      }
      // la luz que se derrama en el suelo delante de la puerta
      c_vpVelo(R, c - 30, 150, c + 30, 179, hex('#fff0c8'), (x, y) => { const half = 18 + (y - 150) * 0.4; return Math.abs(x - c) < half * a ? 0.3 * a * (1 - (y - 150) / 34) : 0; });
    }
    // las dos hojas de acero cepillado, que se esconden en el marco al abrirse
    for (let y = 94; y <= 149; y++) for (let x = c - 18; x <= c + 18; x++) {
      const izq = x < c, rel = izq ? x - (c - 18) : (c + 18) - x; if (rel >= 18 - w) continue;
      const n = h(x, (y >> 4) + ((x * 7) & 3), 71) * 0.7 + h(x, 0, 78) * 0.3; let col = n < 0.22 ? V.aceroS : n > 0.82 ? V.aceroL : V.acero;
      if (Math.abs(x - brillo) < 4 && c_vpBy(x, y) < 0.7) col = V.aceroL;
      if ((izq && x === c - 18 + (17 - w)) || (!izq && x === c + 18 - (17 - w))) col = V.pasamanos;
      if (y === 94) col = V.aceroS;
      pset(x, y, col);
    }
    // el indicador de planta: número ámbar y flecha (el que se abre marca 1 con la flecha encendida)
    const llega = i === ab, pl = llega ? 1 : 2 + Math.floor((0.5 + 0.5 * Math.sin(t * 0.25 + i * 2.1)) * 40), sube = llega || Math.cos(t * 0.25 + i * 2.1) > 0;
    R.numero(String(pl), c - 4, 89, { color: hex('#ffb040'), sombra: false, centro: true });
    const ac = llega ? hex('#7aff8a') : hex('#c87a2a'), ay = 85, ax = c + 8;
    if (sube) { pset(ax, ay - 1, ac); R.rect(ax - 1, ay, ax + 1, ay, ac); R.rect(ax - 2, ay + 1, ax + 2, ay + 1, ac); } else { R.rect(ax - 2, ay - 1, ax + 2, ay - 1, ac); R.rect(ax - 1, ay, ax + 1, ay, ac); pset(ax, ay + 1, ac); }
  });
  // la botonera de cada pilastra (una luz encendida que va y viene)
  for (const bx of [115, 205]) { R.disco(bx, 112, 1.5, Math.floor(t * 0.7 + bx) % 3 === 0 ? hex('#ffd860') : V.aceroL); R.disco(bx, 118, 1.5, V.aceroL); }
  // el ficus de la maceta, que se mece; las motas de polvo en la luz de los apliques
  c_veFicus(R, 300, 134, t);
  for (let k = 0; k < 10; k++) { const bx = k < 5 ? 115 : 205, x = Math.round(bx - 8 + h(k, 1, 72) * 16 + Math.sin(t * 0.6 + k) * 3), y = Math.round(40 + ((h(k, 2, 72) * 50 + t * 2) % 50)); if (c_vpBy(x, y) < 0.9) pset(x, y, hex('#fff4d8')); }
  // el robot aspirador que cruza el suelo despacio, con su luz azul (y una pelusa que se traga)
  const rp = (t * 0.05) % 2, rx = Math.round(30 + (rp < 1 ? rp : 2 - rp) * 250), ry = 155;
  for (let j = -3; j <= 1; j++) for (let i = -6; i <= 6; i++) if ((i / 6.5) ** 2 + ((j + 1) / 2.6) ** 2 < 1) pset(rx + i, ry + j, j < -1 ? hex('#5a5e68') : j === -1 ? hex('#3a3c44') : hex('#22242a'));
  R.rect(rx - 3, ry - 3, rx + 3, ry - 3, hex('#8a8e98')); pset(rx + (rp < 1 ? 4 : -4), ry - 2, Math.floor(t * 2) % 2 ? hex('#4ad8ff') : hex('#1a6a8a'));
  for (let i = -4; i <= 4; i++) if (c_vpBy(rx + i, ry + 2) < 0.5) pset(rx + i, ry + 2, hex('#9a9284'));
  return { encuadre: 'vestibulo', camara: 'ascensor', suelo: 152, libre: [30, 290], puertas: CX.map((c) => [c - 18, c + 18]), hueco: [94, 149], indicador: [81, 90], banco: [0, 96, 162], planta: [288, 312] };
}

// lo fijo de la cámara de los ascensores: techo, pared de mármol, pilastras de nogal con su aplique, marcos de acero,
// el cuadro, la maceta, el zócalo y el suelo pulido con los reflejos
function c_veAscFijo(R) {
  const { rect, pset } = R, V = c_VE, CX = [70, 160, 250];
  for (let y = 0; y <= 11; y++) for (let x = 0; x < 320; x++) pset(x, y, y >= 9 ? (y === 9 ? hex('#f6ecd0') : V.techoS) : x % 45 === 22 && y > 2 && y < 6 ? V.techoL : V.techo);
  // la pared de mármol: losas de 45 con las vetas casadas (en espejo de una losa a la otra), brillo de pulido
  for (let y = 12; y <= 145; y++) for (let x = 0; x < 320; x++) {
    const sl = Math.floor(x / 45), lx = sl & 1 ? 44 - (x % 45) : x % 45, sy = Math.floor((y - 12) / 67), ly = (y - 12) % 67;
    const v = Math.sin(lx * 0.15 + ly * 0.09 + Math.sin(ly * 0.05 + lx * 0.03 + sy) * 2.5 + sl * 0.7);
    let c = hex('#d4ccbe'); if (Math.abs(v) < 0.05) c = hex('#aea492'); else if (Math.abs(v - 0.6) < 0.03) c = hex('#c2b8a8'); else if (h(x, y, 73) < 0.03) c = hex('#c8c0b2');
    if (x % 45 === 0 || ly === 0) c = hex('#b8ae9e');
    if (y < 24 && c_vpBy(x, y) < (24 - y) / 14) c = hex('#e2dccf');
    pset(x, y, c);
  }
  // el cuadro de la izquierda (manchas de color, sin nada escrito)
  rect(8, 40, 40, 68, hex('#3a3430')); rect(9, 41, 39, 67, hex('#efe9dc')); rect(12, 44, 24, 60, hex('#3a6a8a')); rect(20, 52, 34, 64, hex('#d89a4a')); R.disco(30, 48, 4, hex('#c84a3a')); rect(12, 44, 24, 44, hex('#5a8aaa'));
  // las pilastras de listones de nogal, con el aplique de luz (el abanico de luz arriba y abajo) y la placa de botones
  for (const [a, b] of [[100, 130], [190, 220]]) {
    for (let y = 28; y <= 145; y++) for (let x = a; x <= b; x++) { const sl = (x - a) % 4; let c = sl === 0 ? V.nogalS : sl === 3 ? V.nogalL : V.nogal; if (sl && h(x, y >> 3, 74) < 0.1) c = V.nogalS; else if (sl === 1 && h(x, y >> 2, 77) > 0.9) c = V.nogalL;
      const m = (a + b) / 2, dy = Math.abs(y - 52), an = 4 + dy * 0.45, dx = Math.abs(x - m); if (dy < 30 && dx < an) c = c_vpMz(c, hex('#ffe0a0'), 0.5 * (1 - dy / 30) * (1 - (dx / an) ** 2)); pset(x, y, c); }
    rect(a - 1, 27, b + 1, 28, V.aceroS); rect(a - 1, 144, b + 1, 145, V.aceroS);
    const m = (a + b) / 2; rect(m - 2, 47, m + 2, 57, V.aceroS); rect(m - 1, 47, m + 1, 57, V.aceroL); rect(m - 2, 46, m + 2, 46, hex('#fff4d0')); rect(m - 2, 58, m + 2, 58, hex('#fff4d0'));
    rect(m - 5, 106, m + 5, 124, V.aceroS); rect(m - 4, 107, m + 4, 123, V.acero); rect(m - 4, 107, m + 4, 107, V.aceroL);
  }
  // los marcos de acero de las tres puertas, el cabecero con la pantalla del indicador y su luz de techo
  for (const c of CX) {
    rect(c - 22, 78, c + 22, 149, V.aceroS); rect(c - 21, 79, c + 21, 149, V.acero); rect(c - 21, 79, c + 21, 79, V.aceroL); rect(c - 21, 79, c - 21, 149, V.aceroL);
    rect(c - 19, 93, c + 19, 149, V.pasamanos);
    rect(c - 12, 81, c + 12, 90, hex('#141820')); rect(c - 12, 81, c + 12, 81, hex('#2a3040'));
    for (let y = 70; y < 78; y++) for (let x = c - 14; x <= c + 14; x++) if (c_vpBy(x, y) < (y - 70) / 14) pset(x, y, hex('#e8e0cf'));
  }
  // la maceta del ficus (las hojas, vivas)
  for (let y = 132; y <= 150; y++) for (let x = 290; x <= 310; x++) { const w = 10 - (y - 132) * 0.15; if (Math.abs(x - 300) <= w) pset(x, y, x < 300 - w + 2 ? V.macetaL : x > 300 + w - 3 ? V.macetaS : (x + y) % 7 === 0 ? V.macetaS : V.maceta); }
  rect(289, 131, 311, 132, V.macetaL); rect(291, 130, 309, 130, V.tierra);
  // el zócalo de acero y el suelo de piedra pulida en perspectiva, con los reflejos de las puertas y de los apliques
  rect(0, 146, 319, 149, V.aceroS); rect(0, 146, 319, 146, V.acero);
  for (let y = 150; y < 180; y++) {
    const dz = 30 / (y - 128), z = dz * 10, fila = Math.floor(z), juntaY = Math.floor(30 / (y - 129) * 10) !== fila, ky = (y - 150) / 30;
    for (let x = 0; x < 320; x++) {
      const xw = (x - 160) * dz, ci = Math.floor(xw / 22), fx = xw / 22 - ci; let c = ((ci + fila) & 1) ? hex('#c8c0b2') : hex('#beb6a8');
      if (Math.abs(Math.sin(xw * 0.3 + z * 7 + h(ci, fila, 75) * 6)) < 0.05) c = hex('#a8a090');
      if (juntaY || fx * 22 < dz) c = hex('#aaa294');
      if (CX.some((cc) => Math.abs(x - cc) < 20) && c_vpBy(x, y) < 0.8 - ky) c = c_vpMz(c, hex('#a8b0bc'), 0.35 * (1 - ky));
      if ((Math.abs(x - 115) < 14 || Math.abs(x - 205) < 14) && c_vpBy(x, y) < 0.7 - ky) c = c_vpMz(c, hex('#7a5434'), 0.3 * (1 - ky));
      if (Math.abs(x - 300) < 10 && y < 156 && c_vpBy(x, y) < 0.6) c = c_vpMz(c, hex('#3c3e46'), 0.3);
      pset(x, y, c);
    }
  }
}

// el ficus de hojas grandes (maceta en x, cima de la copa en yTop) que se mece un poco
function c_veFicus(R, x, yTop, t) {
  const V = c_VE;
  R.rect(x, yTop - 30, x + 1, yTop - 4, V.troncoS); R.rect(x, yTop - 30, x, yTop - 4, V.tronco);
  for (let k = 0; k < 30; k++) {
    const a = h(k, 1, 76) * Math.PI * 2, r = 2 + h(k, 2, 76) * 11, sw = Math.sin(t * 1.2 + k) * 0.8;
    const lx = Math.round(x + Math.cos(a) * r + sw), ly = Math.round(yTop - 34 + Math.sin(a) * r * 1.5 + (k % 5) * 3);
    for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (Math.abs(i) + Math.abs(j) <= 2) R.pset(lx + i, ly + j, j < 0 && i < 1 ? V.hojaL : (i + j) > 1 ? V.hojaS : V.hoja);
    R.pset(lx, ly, V.hojaS);
  }
}

const c_PO = pal({
  k: '#030806', piedra: '#2c3a33', piedraL: '#42544a', piedraS: '#18221d', piedraT: '#5a6c62', piedraTL: '#8a9e90', piedraJ: '#101814', rim: '#3a8a50',
  monte: '#06120b', monteL: '#1c4a2a', monteC: '#2e6e3e', castillo: '#040c07', suelo: '#0a1610', sueloL: '#11241a', sueloJ: '#040a06', reflejo: '#1e4a2a',
  ventana: '#c8f070', rayo: '#f0fff0', rayoG: '#7ad882', ascua: '#ffcf60', ascuaR: '#ff7a30', ascuaV: '#9aff9a', humo: '#16301f', humoL: '#2a5038', grieta: '#5aff8a', grietaS: '#1e6a34',
  cuervo: '#020403', cuervoL: '#2a5a3a', ojo: '#5aff8a', ojoL: '#e0ffe0', hierro: '#14181a',
});

const c_PO_RAMPA = ['#030806', '#06100b', '#091710', '#0e2216', '#142e1d', '#1b3e26', '#245432', '#2f6e3e', '#40944f', '#62c46c', '#a8f0a8'].map(hex);

const c_PO_EQ = { vengadores: pal({ c: '#3a6ae8', l: '#a8c8ff', d: '#16245a', p: '#ffffff', q: '#ff5a5a' }), cuatro: pal({ c: '#4ab0f0', l: '#e8f8ff', d: '#163e5a', p: '#ffffff', q: '#9ae0ff' }),
  xmen: pal({ c: '#f0c030', l: '#fff0a0', d: '#4a3a10', p: '#3a6ae8', q: '#ffe070' }) };

// el ruido de valor periódico en el ángulo (para que el remolino no tenga costura): dos rejillas fijas
const c_PO_G1 = Float32Array.from({ length: 24 * 20 }, (_, i) => h(i % 24, Math.floor(i / 24), 901));

const c_PO_G2 = Float32Array.from({ length: 48 * 34 }, (_, i) => h(i % 48, Math.floor(i / 48), 902));

function c_poRuido(G, NA, NR, a, r) {
  const fa = (a - Math.floor(a)) * NA, i0 = Math.floor(fa) % NA, i1 = (i0 + 1) % NA, ua = fa - Math.floor(fa), sa = ua * ua * (3 - 2 * ua);
  const j0 = Math.min(NR - 2, Math.floor(r)), ur = Math.min(1, r - j0), sr = ur * ur * (3 - 2 * ur);
  const a0 = G[j0 * NA + i0], a1 = G[j0 * NA + i1], b0 = G[(j0 + 1) * NA + i0], b1 = G[(j0 + 1) * NA + i1];
  return (a0 + (a1 - a0) * sa) * (1 - sr) + (b0 + (b1 - b0) * sa) * sr;
}

// la tabla de ángulo (en vueltas) y distancia de cada píxel al centro del remolino (aplastado en vertical)
function c_poTabla(R, cx, cy) {
  const m = c_vpMapa(R), k = 'po_tab' + cx + '_' + cy;
  if (!m[k]) { const A = new Float32Array(57600), D = new Float32Array(57600); for (let y = 0, i = 0; y < 180; y++) for (let x = 0; x < 320; x++, i++) { const dx = x - cx, dy = (y - cy) * 1.25; A[i] = Math.atan2(dy, dx) / (Math.PI * 2); D[i] = Math.hypot(dx, dy); } m[k] = { A, D }; }
  return m[k];
}

// el cielo de tormenta en un solo pase: remolino de nubes (dos octavas de ruido), resplandor central que late y el
// fogonazo de los relámpagos, todo a una rampa de once verdes con trama ordenada
function c_poCielo(R, t, cx, cy, rG, flash) {
  const { A, D } = c_poTabla(R, cx, cy), d = c_vpDestino(R), RA = c_PO_RAMPA, N = RA.length - 1, r0 = rG * (1 + Math.sin(t * 1.3) * 0.04);
  for (let y = 0, i = 0; y < 180; y++) for (let x = 0; x < 320; x++, i++) {
    const r = D[i], a = A[i] + r * 0.0032 - t * (0.01 + 0.55 / (r + 40));
    const n = 0.62 * c_poRuido(c_PO_G1, 24, 20, a, r / 14) + 0.38 * c_poRuido(c_PO_G2, 48, 34, a + 0.37 - t * 0.003, r / 7);
    const nube = Math.max(0, Math.min(1, (n - 0.36) / 0.32)), g = Math.max(0, 1 - r / r0), glow = g * Math.sqrt(g) * 0.92;
    const L = 0.07 + nube * 0.3 + glow * 0.66 + nube * glow * 0.18 + flash * (0.06 + nube * 0.32) * (1 - glow);
    let k = Math.floor(L * N + c_VP_BAYER[((y & 3) << 2) | (x & 3)]); if (k > N) k = N; else if (k < 0) k = 0;
    d[i] = RA[k];
  }
}

// cuándo cae un relámpago (uno cada ~2,7 s, con su parpadeo doble): f = la fuerza del fogonazo ahora, s = cuál es
function c_poFogonazo(t) {
  const P = 2.7, s = Math.floor(t / P), u = t - (s * P + h(s, 1, 911) * 1.2);
  if (u < 0 || u > 0.36) return { f: 0, s };
  return { f: u < 0.07 ? 1 : u < 0.13 ? 0.25 : u < 0.2 ? 0.8 : Math.max(0, 1 - (u - 0.2) / 0.16) * 0.4, s };
}

// el rayo: una línea quebrada con su halo verde y una rama, en una de las zonas [x0, x1, y0, y1]
function c_poRayo(R, s, zonas, f) {
  if (f < 0.2) return;
  const z = zonas[Math.floor(h(s, 2, 911) * zonas.length)];
  let x = z[0] + h(s, 3, 911) * (z[1] - z[0]), y = z[2]; const y1 = z[2] + (z[3] - z[2]) * (0.55 + h(s, 4, 911) * 0.45), P = [];
  for (let k = 0; y < y1 && k < 40; k++) { P.push([x, y]); x = Math.max(z[0] - 6, Math.min(z[1] + 6, x + (h(s, 10 + k, 912) - 0.5) * 10)); y += 4 + h(s, 30 + k, 912) * 5; }
  const rama = P.slice(2, 6).map(([a, b], k) => [a + (k + 1) * (h(s, 5, 911) < 0.5 ? -4 : 4), b + k * 3]);
  for (const L of [P, [P[2] ?? P[0], ...rama]]) for (let k = 0; k + 1 < L.length; k++) { const [a, b] = L[k], [c, e] = L[k + 1]; R.linea(a - 1, b, c - 1, e, c_PO.rayoG); R.linea(a + 1, b, c + 1, e, c_PO.rayoG); }
  for (const L of [P, [P[2] ?? P[0], ...rama]]) for (let k = 0; k + 1 < L.length; k++) { const [a, b] = L[k], [c, e] = L[k + 1]; R.linea(a, b, c, e, c_PO.rayo); }
}

// tres cuervos que dan vueltas despacio alrededor de la máscara (por detrás), con un filo de luz verde
function c_poCuervos(R, t) {
  for (let k = 0; k < 3; k++) {
    const a = t * 0.35 + k * 2.1, x = Math.round(160 + Math.cos(a) * (118 + k * 8)), y = Math.round(58 + Math.sin(a) * 12 + k * 5), al = Math.floor(t * 6 + k) % 3;
    if (y < 18 || (x > 274 && y < 48)) continue;
    R.rect(x - 1, y, x + 1, y, c_PO.cuervo); R.pset(x + 2, y - 1, c_PO.cuervo);
    for (const sx of [-1, 1]) { R.pset(x + sx * 2, y - (al === 0 ? 2 : al === 1 ? 0 : -1), c_PO.cuervo); R.pset(x + sx * 3, y - (al === 0 ? 3 : al === 1 ? 0 : -1), c_PO.cuervo); R.pset(x + sx * 4, y - (al === 0 ? 3 : al === 1 ? 1 : 0), c_PO.cuervo); }
    R.pset(x, y - 1, c_PO.cuervoL);
  }
}

// lo fijo del fondo (en su búfer con huecos): la cresta de los montes, las colinas con su castillo a cada lado y el suelo
// de losas mojadas con el reflejo verde del resplandor
function c_poFondo(R) {
  const { pset } = R, P = c_PO;
  for (let x = 0; x < 320; x++) {
    const cr = Math.round(126 + Math.sin(x * 0.045) * 5 + Math.sin(x * 0.13 + 1) * 2.5 + (h(x >> 2, 0, 921) - 0.5) * 3), cerca = Math.max(0, 1 - Math.abs(x - 160) / 110);
    for (let y = cr; y <= 147; y++) pset(x, y, y === cr ? (cerca > 0.3 ? P.monteC : P.monteL) : y === cr + 1 && cerca > 0.5 ? P.monteL : P.monte);
    // las colinas de los lados
    const col = x < 64 ? 100 + Math.pow(x / 64, 1.5) * 46 : x > 258 ? 104 + Math.pow((320 - x) / 62, 1.5) * 42 : 999;
    if (col < 147) for (let y = Math.round(col); y <= 147; y++) pset(x, y, y === Math.round(col) ? P.monteL : P.castillo);
  }
  // los castillos: torres con almenas y tejados en punta, la muralla
  const torre = (x0, x1, y0, y1, tejado) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) pset(x, y, P.castillo); if (tejado) { const m = (x0 + x1) / 2, hw = (x1 - x0) / 2 + 1; for (let j = 0; j < hw * 1.6; j++) { const w = hw - j / 1.6; for (let x = Math.round(m - w); x <= Math.round(m + w); x++) pset(x, y0 - 1 - j, P.castillo); } } else for (let x = x0; x <= x1; x += 2) pset(x, y0 - 1, P.castillo); };
  torre(12, 20, 76, 102, true); torre(4, 9, 90, 104, false); torre(23, 28, 86, 104, true); torre(4, 28, 98, 104, false);
  torre(296, 305, 80, 108, true); torre(308, 313, 92, 108, false); torre(290, 313, 102, 108, false);
  for (const [x, y0, y1] of [[13, 77, 101], [296, 81, 107]]) for (let y = y0; y <= y1; y++) pset(x, y, P.monteL);
  // el suelo de losas en perspectiva con el reflejo verde (más fuerte cerca del centro)
  for (let y = 148; y < 180; y++) { const dz = 40 / (y - 128), z = dz * 8, fila = Math.floor(z), junY = Math.floor(40 / (y - 129) * 8) !== fila;
    for (let x = 0; x < 320; x++) { const xw = (x - 160) * dz, ci = Math.floor(xw / 14), fx = xw / 14 - ci; let c = ((ci + fila) & 1) ? P.sueloL : P.suelo;
      if (junY || fx * 14 < dz * 0.9) c = P.sueloJ; else if (h(x, y, 922) < 0.05) c = P.sueloL;
      const ref = Math.max(0, 1 - Math.abs(x - 160) / 120) * (1 - (y - 148) / 40); if (c !== P.sueloJ && c_vpBy(x, y) < ref * 0.7) c = P.reflejo;
      pset(x, y, c); } }
}

// lo vivo del fondo: las ventanas de los castillos que tiemblan y las grietas del suelo que brillan con un latido
function c_poVivoFondo(R, t) {
  for (const [x, y, k] of [[15, 84, 0], [17, 92, 1], [25, 94, 2], [6, 98, 3], [299, 88, 4], [302, 96, 5], [310, 100, 6]]) { const on = Math.sin(t * 3 + k * 1.7) + Math.sin(t * 7.3 + k) > -0.6; if (on) { R.pset(x, y, c_PO.ventana); R.pset(x, y + 1, c_vpMz(c_PO.ventana, c_PO.castillo, 0.4)); } }
  const lat = 0.5 + 0.5 * Math.sin(t * 2.4);
  const GR = [[[150, 172], [140, 176], [128, 175], [116, 179]], [[172, 171], [184, 176], [196, 175], [206, 179]], [[118, 160], [104, 163], [96, 160], [86, 166]], [[204, 160], [216, 164], [226, 161], [238, 167]], [[24, 170], [12, 174], [2, 173]], [[298, 171], [310, 175], [319, 174]]];
  GR.forEach((g, i) => { for (let k = 0; k + 1 < g.length; k++) R.linea(g[k][0], g[k][1], g[k + 1][0], g[k + 1][1], (x, y) => (lat > 0.35 + (i % 3) * 0.1 && (x + y) % 3 ? c_PO.grieta : c_PO.grietaS)); });
}

// la columna de luz de una peana (de su foco hacia arriba) o, en la de abajo, el halo bajo detrás de los pies
function c_poColumna(R, t, x0, x1, yt, E, e, i) {
  if (e <= 0) return;
  if (i < 2) {
    const a = x0 + 4, b = x1 - 4, alto = 92;
    c_vpVelo(R, a, yt - alto, b, yt - 3, E.c, (x, y) => { const v = 1 - (yt - 3 - y) / alto, bo = Math.min(1, Math.min(x - a, b - x) / 9); return e * 0.36 * v * Math.sqrt(v) * bo * (c_vpBy(x, y) < 0.5 ? 1 : 0.8); });
    c_vpVelo(R, a + 10, yt - alto, b - 10, yt - 3, E.l, (x, y) => { const v = 1 - (yt - 3 - y) / alto, bo = Math.min(1, Math.min(x - a - 10, b - 10 - x) / 12); return e * 0.16 * v * v * bo; });
  } else c_vpVelo(R, x0 + 2, yt - 32, x1 - 2, yt - 1, E.c, (x, y) => { const v = 1 - ((x - 160) / 50) ** 2 - ((y - yt) / 32) ** 2; return v > 0 ? e * 0.34 * v : 0; });
  // lo que sube dentro de la luz: estrellas que titilan (Vengadores), chispas blancas (los 4) o amarillas y azules (X-Men)
  const alto = i < 2 ? 84 : 26;
  for (let k = 0; k < 9; k++) {
    const p = (t * 0.22 + h(k, i, 951)) % 1, x = Math.round(x0 + 12 + h(k, i + 3, 951) * (x1 - x0 - 24) + Math.sin(t * 1.7 + k) * 2), y = Math.round(yt - 6 - p * alto);
    if (e < 0.3 || y < 40) continue; const tw = Math.sin(t * 5 + k * 1.3) > 0.2, col = k % 3 === 0 ? E.q : E.p;
    if (E === c_PO_EQ.vengadores && tw) { R.pset(x, y, E.p); R.pset(x - 1, y, E.l); R.pset(x + 1, y, E.l); R.pset(x, y - 1, E.l); R.pset(x, y + 1, E.l); }
    else R.pset(x, y, tw ? col : E.l);
  }
}

// una peana de basalto, fija: sombra en el suelo, zócalo, cuerpo de sillares con juntas a matajunta y desconchones,
// la banda (apagada), la cornisa y la cara de arriba (donde se plantan los pies, y = yt), con el filo de luz verde que
// le llega de la máscara por el lado de dentro y las ménsulas de hierro de los focos
function c_poPeana(R, x0, x1, yt, yb, i) {
  const { pset, rect } = R, P = c_PO, adentro = i === 0 ? 1 : i === 1 ? -1 : 0;
  for (let x = x0 - 6; x <= x1 + 6; x++) for (let y = yb - 1; y <= yb + 3; y++) if (c_vpBy(x, y) < 0.75) pset(x, y, P.k);
  rect(x0 + 1, yb - 6, x1 - 1, yb, P.piedra); rect(x0 + 1, yb - 6, x1 - 1, yb - 6, P.piedraL); rect(x0 + 1, yb, x1 - 1, yb, P.piedraS);
  for (let y = yt + 6; y <= yb - 7; y++) for (let x = x0 + 5; x <= x1 - 5; x++) {
    const fila = Math.floor((y - yt - 6) / 7), jy = (y - yt - 6) % 7 === 6, jx = (x - x0 + (fila & 1) * 9) % 18 === 0, n = h(x, y, 931);
    let c = x < x0 + 7 ? P.piedraL : x > x1 - 8 ? P.piedraS : P.piedra;
    if (jy || jx) c = P.piedraJ; else if (n < 0.07) c = P.piedraS; else if (n > 0.95) c = P.piedraL;
    if ((adentro > 0 && x >= x1 - 6) || (adentro < 0 && x <= x0 + 6)) c = c === P.piedraJ ? P.piedraS : P.rim;
    pset(x, y, c);
  }
  rect(x0, yt + 2, x1, yt + 4, P.piedraL); rect(x0, yt + 2, x1, yt + 2, P.piedraT); rect(x0 + 1, yt + 5, x1 - 1, yt + 5, P.piedraS);
  for (let k = 0; k < 4; k++) { const cx = Math.round(x0 + 8 + h(k, i, 932) * (x1 - x0 - 16)); pset(cx, yt + 3, P.piedraS); pset(cx + 1, yt + 4, P.piedraJ); }
  for (let y = yt - 3; y <= yt + 1; y++) { const m = Math.max(0, yt - y) + 1; for (let x = x0 + m - (y === yt + 1 ? 1 : 0); x <= x1 - m + (y === yt + 1 ? 1 : 0); x++) pset(x, y, y === yt + 1 ? P.piedraTL : h(x, y, 933) < 0.12 ? P.piedraL : P.piedraT); }
  if (adentro) for (let y = yt - 2; y <= yt + 4; y++) pset(adentro > 0 ? x1 - Math.max(0, yt - y) : x0 + Math.max(0, yt - y), y, P.rim);
  rect(x0 + 6, yt + 10, x1 - 6, yt + 11, P.piedraJ);
  for (const bx of [x0 + 2, x1 - 2]) { rect(bx - 1, yt + 7, bx + 1, yt + 8, P.hierro); pset(bx, yt + 9, P.hierro); }
}

// lo vivo de una peana: la banda de color con un pulso que la recorre y los focos encendidos
function c_poPeanaViva(R, t, x0, x1, yt, yb, E, e, i) {
  const a = x0 + 6, b = x1 - 6, base = c_vpMz(E.d, E.c, e), p = a + ((t * 34 + i * 40) % (b - a + 1));
  R.rect(a, yt + 10, b, yt + 11, base); R.rect(a, yt + 10, b, yt + 10, c_vpMz(base, E.l, 0.3 * e));
  if (e > 0.2) for (let k = -3; k <= 3; k++) { const x = Math.round(p + k); if (x >= a && x <= b) { R.pset(x, yt + 10, k === 0 ? E.p : E.l); R.pset(x, yt + 11, E.l); } }
  for (const bx of [x0 + 2, x1 - 2]) { R.pset(bx, yt + 6, e > 0.5 ? E.l : c_PO.hierro); if (e > 0.5) { R.pset(bx, yt + 5, c_vpMz(E.c, c_PO.k, 0.3)); R.pset(bx - 1, yt + 6, E.c); R.pset(bx + 1, yt + 6, E.c); } }
}

// la tela de la capucha (pintada por e_mascara en tonos lisos): el tejido en diagonal, motas de luz y pliegues que caen
const c_PO_CAPA = ['#08240f', '#0e3a1e', '#1e6a36', '#3a9a50'].map(hex);

function c_poTela(R, cx, cy, W, H) {
  const d = c_vpDestino(R), CA = c_PO_CAPA;
  for (let y = Math.max(0, Math.floor(cy - H * 1.75)); y <= Math.min(179, cy + H * 1.6); y++) for (let x = Math.max(0, Math.floor(cx - W * 1.75)); x <= Math.min(319, cx + W * 1.75); x++) {
    const i = y * 320 + x, k = CA.indexOf(d[i]); if (k < 0) continue;
    const pl = Math.sin((x - cx) / W * 6.5 + (y - cy) / H * 1.4 + Math.sin((y - cy) / H * 3) * 0.6), n = h(x, y, 961);
    let j = k; if (pl > 0.9) j = k - 1; else if (pl < -0.93) j = k + 1; else if (((x + y) & 3) === 0 && n < 0.45) j = k - 1; else if (n > 0.95) j = k + 1;
    d[i] = CA[Math.max(0, Math.min(3, j))];
  }
}

// el ojo encendido: halo tramado verde alrededor del ojo y un destello horizontal cuando brilla mucho
function c_poOjo(R, x, y, r, a, t) {
  for (let j = -r; j <= r; j++) for (let i = -r * 2; i <= r * 2; i++) { const d = Math.hypot(i / 2, j) / r; if (d > 1) continue; const v = (1 - d) * (1 - d) * a; if (c_vpBy(x + i, y + j) < v * 0.85) R.pset(x + i, y + j, v > 0.45 ? c_PO.ojoL : c_PO.ojo); }
  if (a > 0.7) { const L = Math.round(r * 3 * (a - 0.6) * 2.5 * (0.85 + 0.15 * Math.sin(t * 9))); for (let i = -L; i <= L; i++) if (c_vpBy(x + i, y) < 1 - Math.abs(i) / (L + 1)) R.pset(x + i, y, c_PO.ojo); }
}

// el reflejo de una ventana de cuatro cristales en la mejilla izquierda del metal (solo donde hay cara de metal)
function c_poReflejo(R, cx, cy, W, H) {
  const d = c_vpDestino(R), x0 = cx - 0.62 * W, x1 = cx - 0.3 * W, y0 = cy + 0.0 * H, y1 = cy + 0.36 * H, wb = Math.max(1, Math.round(W / 40));
  const dentro = (u, v) => v < -0.15 ? u * u + ((v + 0.15) / 0.85) ** 2 < 1 : v < 1 && Math.abs(u) < 1 - (v + 0.15) * 0.38;
  for (let y = Math.floor(y0); y <= y1; y++) for (let x = Math.floor(x0 - 6); x <= x1 + 6; x++) {
    const sk = (y - y0) * 0.22, lx = x - sk; if (lx < x0 || lx > x1 || x < 0 || x > 319 || y < 0 || y > 179) continue;
    if (!dentro((x - cx) / W, (y - cy) / H)) continue;
    const mx = (x0 + x1) / 2, my = (y0 + y1) / 2; if (Math.abs(lx - mx) < wb || Math.abs(y - my) < wb) continue;
    const i = y * 320 + x, c = d[i], l = (c & 255) + ((c >> 8) & 255) + ((c >> 16) & 255); if (l < 120) continue;
    d[i] = c_vpMz(c, hex('#f4f8ff'), (lx - x0) / (x1 - x0) < 0.5 ? 0.5 : 0.35);
  }
}

// las ascuas que suben despacio, con su vaivén (verdes y naranjas); delante: menos y más grandes
function c_poAscuas(R, t, n, delante) {
  for (let k = 0; k < n; k++) {
    const sp = 9 + h(k, 1, 941) * 16, p = (t * sp + h(k, 2, 941) * 220) % 220, y = Math.round(184 - p), x = Math.round(h(k, 3, 941) * 330 - 5 + Math.sin(t * 1.3 + k) * 4 + p * (h(k, 4, 941) - 0.5) * 0.3);
    if (y < 16 || (x > 274 && y < 48) || (delante && y < 150)) continue;
    const vida = 1 - p / 220, c = k % 3 === 0 ? c_PO.ascuaV : vida > 0.5 ? c_PO.ascua : c_PO.ascuaR;
    if (Math.sin(t * 7 + k * 2.3) < -0.7) continue;
    R.pset(x, y, c); if (delante) { R.pset(x + 1, y, c); R.pset(x, y + 1, c_PO.ascuaR); }
  }
}

// la paleta propia de la aldea, la playa y Talokan
const DC = pal({
  // el cielo frío del atardecer en el norte y sus nubes
  ciA0: '#26305a', ciA1: '#36447a', ciA2: '#56608e', ciA3: '#8a7c9e', ciA4: '#c890a0', ciA5: '#eeb09a', ciA6: '#f8d0a4',
  nuA0: '#4a4c74', nuA1: '#7e7898', nuA2: '#d8a8a8', solN: '#fff0c8', solNL: '#fffaf0', halN: '#f8dcb4',
  // los montes lejanos con nieve y los cercanos con pinos
  moL: '#8e9cc2', moM: '#6c7aa4', moS: '#4e5a84', moN: '#eef0f8', moNS: '#aeb6d6', moNL: '#ffe4cc', bruma: '#a0a2c2',
  bo0: '#1c302e', bo1: '#263f38', bo2: '#345444', boL: '#6a7a5a', boR: '#b88a6a',
  // el agua del fiordo
  aguaF: '#2c4866', aguaL: '#a8b4d0', aguaD: '#1c3048',
  // la hierba y la tierra de la orilla, el camino
  he0: '#34482c', he1: '#4a6038', he2: '#627a46', heL: '#8a9a5e', heR: '#c09a6a',
  ti0: '#5a4634', ti1: '#7a6248', ti2: '#94795a', tiL: '#b09a78', pi0: '#5a5c66', pi1: '#80828c', pi2: '#a8aab2',
  // las casas: tablas pintadas (rojo, ocre, azul, madera vieja), marcos blancos, tejados de turba
  ro0: '#5c2018', ro1: '#7e3026', ro2: '#9a4232', oc0: '#7a5424', oc1: '#a07434', oc2: '#c0904a', az0: '#2c4258', az1: '#44607a', az2: '#5e7c96',
  ma0: '#3a281c', ma1: '#563c2a', ma2: '#70523a', bl0: '#9e9a8e', bl1: '#d8d4c8', bl2: '#f0ece0',
  tu0: '#2c3e22', tu1: '#44582e', tu2: '#5e7a3a', tuL: '#8aa250', tuR: '#c8a060', corteza: '#2e2018',
  luz: '#ffd890', luzS: '#e09a48', luzL: '#fff4d0',
  // humo, gente, animales
  hu0: '#8e94a8', hu1: '#b4b8c8', hu2: '#d4d6e0', piel: '#e8b890', pielS: '#b88864', cabra: '#e4e0d4', cabraS: '#a8a498', perro: '#8a5a34',
  brezo0: '#4e2a52', brezo1: '#7a3e7c', brezo2: '#a85aa4', brezoL: '#d088c8',
  // los rayos dorados
  oro0: '#8a5a12', oro1: '#d8981e', oro2: '#f8cc48', oro3: '#fff2b4', tormenta: '#262236',
  // la playa del Caribe al atardecer
  ciP0: '#2e2458', ciP1: '#4e2e74', ciP2: '#7e3a84', ciP3: '#b84a80', ciP4: '#e86a6c', ciP5: '#f8985a', ciP6: '#ffc870', ciP7: '#ffe4a0',
  nuP0: '#5a3470', nuP1: '#b8507a', nuP2: '#f89a6a', nuP3: '#ffd8a0', solP: '#fff0b0', solPL: '#fffce8',
  maP0: '#6e4a88', maP1: '#4a4a8c', maP2: '#2c5a90', maP3: '#20789e', maP4: '#1e96a8', maP5: '#2ab0b0', maP6: '#64ccc0', maP7: '#9ae0d0',
  espuma: '#f4fbff', espumaS: '#bcd8e6', arena0: '#c89a6a', arena1: '#e0b886', arena2: '#eccb98', arenaL: '#f8dcb0', arenaM: '#a8845e', arenaMS: '#8a6a4e',
  roca0: '#3a2a3a', roca1: '#5a4252', roca2: '#7e5a64', rocaL: '#c87a6a', selva0: '#2a2238', selva1: '#3e2e48', selvaL: '#a85a62',
  palma0: '#1e2e22', palma1: '#2e4a2c', palma2: '#4a6a34', palmaL: '#d8a050', tronco0: '#3e2a24', tronco1: '#5e4232', tronco2: '#7e5e44',
  pelicano: '#4a3048', cangrejo: '#d8503a', cangrejoS: '#8a2a20',
  // Talokan, bajo el mar: el agua, la piedra con relieves, el jade y el oro maya, el sol azul
  ag0: '#06182e', ag1: '#0a2442', ag2: '#0e3458', ag3: '#14466e', ag4: '#1c5c84', ag5: '#287696', ag6: '#3a92a8',
  sol0: '#5ad8f0', sol1: '#a8f0ff', sol2: '#e8ffff', rayo: '#7ad8e8',
  pl0: '#163a52', pl1: '#1e4c66', pl2: '#2a5e78', pl3: '#3c7488', pl4: '#5a92a0', pl5: '#7ab0b4',
  lj0: '#123050', lj1: '#18405e', lj2: '#20506c',
  jade0: '#1e5a4a', jade1: '#2e8a6a', jade2: '#5ac0a0', oroM0: '#8a6418', oroM1: '#d8a83a', oroM2: '#ffe08a',
  brillo: '#8af0e8', alga0: '#123a2a', alga1: '#1e5a3a', alga2: '#3a8a4a', alga3: '#6ab060', coral0: '#a83a52', coral1: '#e86a6a', coral2: '#a85ab8',
  pez0: '#c8d8e0', pez1: '#f8f8f0', pez2: '#f0c848', medusa: '#d8a8f0', medusaS: '#9a6ac8', talok: '#5a9ad8', talokS: '#3a6aa8', manta: '#0c2236',
});

const d_BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

const d_umb = (x, y) => d_BAYER[((y & 3) << 2) | (x & 3)];

const d_lim = (u) => Math.max(0, Math.min(1, u));

// mezcla dos colores del lienzo (0xAABBGGRR) en la proporción a
function d_mezcla(c1, c2, a) {
  const r1 = c1 & 255, g1 = (c1 >>> 8) & 255, b1 = (c1 >>> 16) & 255;
  return (0xff000000 | (Math.round(b1 + (((c2 >>> 16) & 255) - b1) * a) << 16) | (Math.round(g1 + (((c2 >>> 8) & 255) - g1) * a) << 8) | Math.round(r1 + ((c2 & 255) - r1) * a)) >>> 0;
}

// degradado tramado por filas: P = [[y, color], …]; devuelve el color de (x, y)
const d_rampa = (P, x, y) => { let i = 0; while (i + 2 < P.length && y >= P[i + 1][0]) i++; const [y0, c0] = P[i], [y1, c1] = P[i + 1]; const p = (y - y0) / (y1 - y0); return p <= 0 ? c0 : p >= 1 ? c1 : d_umb(x, y) < p ? c1 : c0; };

// colores centinela de los huecos (cielo, agua, suelo vivo) en la capa fija
const D_CIE = 0xff010203 >>> 0, D_AGU = 0xff030102 >>> 0, D_SUE = 0xff020103 >>> 0;

const d_cache = new Map();

// lo fijo de un encuadre, pintado una vez en un búfer de R.nuevo() y copiado en cada fotograma. dibuja() deja el cielo,
// el agua y el suelo vivo en colores centinela; luego se rellenan (rell.cielo / agua / suelo: (x, y, B) → color) y
// queda la máscara m (1 cielo, 2 agua, 3 suelo vivo, 0 lo demás) para pintar detrás de todo lo que se mueve
function d_fijo(R, clave, dibuja) {
  let c = d_cache.get(clave);
  if (!c) {
    const b = R.nuevo(), prev = R.usar(b), m = new Uint8Array(57600);
    const rell = dibuja() || {};
    for (let i = 0; i < 57600; i++) m[i] = b[i] === D_CIE ? 1 : b[i] === D_AGU ? 2 : b[i] === D_SUE ? 3 : 0;
    for (const [k, f] of [[1, rell.cielo], [2, rell.agua], [3, rell.suelo]]) if (f) for (let i = 0; i < 57600; i++) if (m[i] === k) b[i] = f(i % 320, (i / 320) | 0, b);
    if (rell.despues) rell.despues(m, b);
    R.usar(prev); c = { b, m }; d_cache.set(clave, c);
  }
  R.copiar(c.b);
  return c;
}

// disco que solo pinta donde la máscara vale k (las nubes, solo en el cielo; los peces lejanos, solo en el agua libre)
// la zona de Atom (x 278–318, y 4–44) queda tranquila: lo que va en el cielo se vuelve casi transparente al acercarse
// a ella (devuelve cuánto se ve: 1 fuera, 0,2 dentro)
const d_zonaAtom = (x, y) => (y < 48 && x > 250 ? Math.max(0.2, Math.min(1, (274 - x) / 24)) : 1);

const d_ponCielo = (B, i, x, y, c) => { const a = d_zonaAtom(x, y); B[i] = a >= 1 ? c : d_mezcla(B[i], c, a); };

function d_discoM(R, m, cx, cy, r, c, k = 1) {
  const B = R.buf, y0 = Math.max(0, Math.floor(cy - r)), y1 = Math.min(179, Math.ceil(cy + r)), x0 = Math.max(0, Math.floor(cx - r)), x1 = Math.min(319, Math.ceil(cx + r)), r2 = r * r;
  for (let y = y0; y <= y1; y++) { const dy = y + 0.5 - cy, f = y * 320; for (let x = x0; x <= x1; x++) { const dx = x + 0.5 - cx; if (dx * dx + dy * dy <= r2 && m[f + x] === k) { if (k === 1) d_ponCielo(B, f + x, x, y, c); else B[f + x] = c; } } }
}

const d_psM = (R, m, x, y, c, k = 1) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && x < 320 && y >= 0 && y < 180 && m[y * 320 + x] === k) { if (k === 1) d_ponCielo(R.buf, y * 320 + x, x, y, c); else R.buf[y * 320 + x] = c; } };

// cúmulo de tres tonos con la base plana (sombra, cuerpo, luz arriba a la izquierda o a la derecha), solo en el cielo
function d_nube(R, m, cx, cy, w, sem, c, ap = 1, luzDer = false) {
  const bajo = luzDer === 'bajo';   // 'bajo': el sol está por debajo (el atardecer de la playa): la luz va abajo
  const n = 4 + Math.round(w / 12), bolas = [];
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n - 0.5, r = w * (0.13 + 0.16 * Math.cos(u * Math.PI) + 0.07 * h(i, sem, 611)) * ap; bolas.push([cx + u * w * 0.86, cy - r * 0.45 + (h(i, sem, 612) - 0.5) * w * 0.06 * ap, r]); }
  for (const [x, y, r] of bolas) d_discoM(R, m, x, y + (bajo ? -1 : 1), r, c[0]);
  for (const [x, y, r] of bolas) d_discoM(R, m, x, y, r, c[1]);
  for (const [x, y, r] of bolas) d_discoM(R, m, x + (luzDer ? 1 : -1), y + (bajo ? 2 : -2), r * 0.66, c[2]);
  const yb = Math.round(cy + w * 0.08 * ap), cb = bajo ? c[2] : c[0]; for (let x = Math.round(cx - w * 0.47); x <= Math.round(cx + w * 0.47); x++) { d_psM(R, m, x, yb, cb); d_psM(R, m, x, yb + 1, cb); if (Math.abs(x - cx) < w * 0.38 && (x & 1)) d_psM(R, m, x, yb + 2, bajo ? c[1] : c[0]); }
}

// las nubes de un cielo en tres alturas y a tres velocidades (lejos despacio, cerca deprisa), fuera de la zona de Atom;
// filas = [[y, ancho, velocidad, cuántas, semilla, aplastada]]
function d_nubes(R, t, m, filas, c, luzDer) {
  for (const [y, w, v, n, sem, ap] of filas) for (let k = 0; k < n; k++) {
    const per = 320 + w * 2 + 40, x = ((h(k, sem, 613) * per + t * v) % per + per) % per - w;
    const yy = y + Math.round((h(k, sem, 614) - 0.5) * 8), ww = w * (0.7 + h(k, sem, 615) * 0.5);
    d_nube(R, m, x, yy, ww, sem * 10 + k, c, ap, luzDer);
  }
}

// cirros: trazos largos y finos, casi quietos, que se apagan antes de la zona de Atom
function d_cirros(R, t, m, n, y0, y1, c, sem) {
  for (let k = 0; k < n; k++) { const w = 40 + Math.round(h(k, sem, 622) * 60), x0 = ((h(k, sem, 623) * 480 + t * (0.8 + k * 0.25)) % 500) - 100, y = y0 + Math.round(h(k, sem, 624) * (y1 - y0));
    for (let i = 0; i < w; i++) { const x = Math.round(x0 + i), e = Math.sin(i / w * Math.PI), yy = y - Math.round((i / w) ** 2 * 3); if (h(i >> 2, k, sem) < 0.22) continue; d_psM(R, m, x, yy, e > 0.45 ? c[1] : c[0]); if (e > 0.65 && i % 3) d_psM(R, m, x + 2, yy - 1, c[2]); } }
}

// una persona pequeña de fondo (8 px): o.c camisa, o.p pantalón, o.pelo, o.anda (camina), o.brazos (0–1, los alza: tira
// de un cabo, cuelga ropa), o.dir; la vida de la aldea
function d_gente(R, x, base, t, o = {}) {
  x = Math.round(x); base = Math.round(base); const d = o.dir ?? 1, ph = o.anda ? Math.floor(t * 6 + x * 0.1) % 2 : 0;
  R.pset(x - 1, base, o.p ?? DC.ma0); R.pset(x + 1, base, o.p ?? DC.ma0);
  R.pset(x - 1 + (ph ? d : 0), base - 1, o.p ?? DC.ma1); R.pset(x + 1 - (ph ? d : 0), base - 1, o.p ?? DC.ma1); R.pset(x, base - 2, o.p ?? DC.ma1);
  R.rect(x - 1, base - 5, x + 1, base - 3, o.c ?? DC.az1); R.pset(x + d, base - 5, o.cL ?? d_mezcla(o.c ?? DC.az1, DC.bl2, 0.3));
  const br = o.brazos ?? 0; if (br > 0.5) { R.pset(x + d * 2, base - 6, o.c ?? DC.az1); R.pset(x + d * 2, base - 7, DC.piel); } else { R.pset(x + d * 2, base - 4, o.c ?? DC.az1); R.pset(x + d * 2, base - 3, DC.piel); }
  R.rect(x - 1, base - 7, x, base - 6, DC.piel); R.pset(x + (d > 0 ? 1 : -1) * 0, base - 6, DC.pielS); R.pset(x - 1, base - 8, o.pelo ?? DC.ti0); R.pset(x, base - 8, o.pelo ?? DC.ti0); R.pset(x - d, base - 7, o.pelo ?? DC.ti0);
  if (o.gorro) { R.pset(x - 1, base - 9, o.gorro); R.pset(x, base - 9, o.gorro); }
}

// una cabra (5 px) que pasta: baja la cabeza a ratos y mueve el rabo
function d_cabra(R, x, base, t, dir = 1, k = 0) {
  x = Math.round(x); const pasta = Math.sin(t * 0.9 + k * 2) > 0.1, X = (i) => x + i * dir;
  R.rect(Math.min(X(-2), X(2)), base - 3, Math.max(X(-2), X(2)), base - 2, DC.cabra); R.pset(X(-2), base - 2, DC.cabraS); R.pset(X(0), base - 2, DC.cabraS);
  for (const i of [-2, -1, 1, 2]) R.pset(X(i), base - 1, i % 2 ? DC.cabraS : DC.ma0);
  R.pset(X(-3), base - 4 + (Math.sin(t * 6 + k) > 0 ? 0 : 1), DC.cabraS);
  if (pasta) { R.pset(X(3), base - 2, DC.cabra); R.pset(X(4), base - 1, DC.cabra); R.pset(X(3), base - 3, DC.ma0); }
  else { R.pset(X(3), base - 4, DC.cabra); R.pset(X(4), base - 4, DC.cabra); R.pset(X(4), base - 3, DC.cabraS); R.pset(X(3), base - 5, DC.ma0); R.pset(X(2), base - 5, DC.ma0); }
}

// un perro pequeño que corre (patas y rabo)
function d_perro(R, x, base, t, dir = 1) {
  x = Math.round(x); const p = Math.floor(t * 10) % 2, X = (i) => x + i * dir;
  R.rect(Math.min(X(-2), X(1)), base - 3, Math.max(X(-2), X(1)), base - 2, DC.perro); R.pset(X(2), base - 3, DC.perro); R.pset(X(2), base - 4, DC.perro); R.pset(X(3), base - 3, DC.ma0); R.pset(X(1), base - 4, DC.ma0);
  R.pset(X(-2 + p), base - 1, DC.ma0); R.pset(X(1 - p), base - 1, DC.ma0); R.pset(X(-3), base - 4 + p, DC.perro);
}

// humo de chimenea: bocanadas que suben, se abren, se tuercen con el viento y se apagan tramadas
function d_humo(R, x, y, t, k = 0, viento = 1) {
  for (let i = 0; i < 7; i++) { const a = ((t * 0.16 + i / 7 + k * 0.31) % 1), px = x + a * 18 * viento + Math.sin(a * 7 + k + i) * 1.6, py = y - a * 26, r = 1 + a * 3.2;
    const col = a < 0.3 ? DC.hu2 : a < 0.65 ? DC.hu1 : DC.hu0;
    for (let j = -Math.ceil(r); j <= r; j++) for (let ii = -Math.ceil(r); ii <= r; ii++) { if (ii * ii + j * j > r * r) continue; const X = Math.round(px + ii), Y = Math.round(py + j); if (d_umb(X, Y) > (1 - a) * 1.05) continue; if (X > 268 && Y < 46) continue; R.pset(X, Y, j < -r * 0.3 ? col : d_mezcla(col, DC.hu0, 0.4)); } }
}

// pino: pisos de ramas con el canto de luz a un lado
function d_pino(R, x, base, alto, cols, luzDer = true) {
  const [c0, c1, cL] = cols, ancho = alto * 0.36;
  R.linea(x, base, x, base - 2, DC.ma0);
  for (let j = 0; j < alto - 2; j++) { const y = base - 2 - j, u = j / alto, w = Math.max(0, Math.round(ancho * (1 - u) * (0.75 + 0.35 * ((j % 3) / 2)))); for (let i = -w; i <= w; i++) R.pset(x + i, y, (luzDer ? i >= w - 0 && w > 0 : i <= -w && w > 0) ? cL : i * (luzDer ? 1 : -1) > 0 ? c1 : c0); }
  R.pset(x, base - alto, c1);
}

// una barca de tingladillo (tracas montadas) con proa y popa altas que se mece en el agua; dibuja también su reflejo
// tembloroso y el surco de agua. y es la línea de flotación
function d_barca(R, cx, y, L, dir, cols, t, k = 0, o = {}) {
  const bob = Math.sin(t * 1.5 + k * 1.7) * 0.9, inc = Math.sin(t * 1.1 + k) * 0.03, half = L / 2;
  const [c0, c1, c2] = cols, ps = o.m ? (x, y, c) => d_psM(R, o.m, x, y, c, 2) : (x, y, c) => R.pset(x, y, c);
  for (let i = -half; i <= half; i++) {
    const u = i / half, x = Math.round(cx + i), yy = y + bob + inc * i;
    const top = Math.round(yy - 4 - 4.5 * u ** 6 - 0.6 * u * u), bot = Math.round(yy + 1);
    for (let j = top; j <= bot; j++) { const r = j - top; ps(x, j, r === 0 ? DC.bl1 : r === 1 ? c2 : (r >> 1) % 2 ? c0 : c1); }
    if (Math.abs(u) > 0.93) ps(x, top - 1, c0);
    // el reflejo, oscuro y roto
    if (!o.sinReflejo) for (let j = 1; j < 4; j++) if (h(x, j, Math.floor(t * 3)) > 0.35) R.pset(x + Math.round(Math.sin(t * 2 + j) * 0.8), bot + j, d_mezcla(c0, DC.aguaD, 0.55));
  }
  // el banco, los remos y lo que lleva dentro
  const yb = Math.round(y + bob - 4);
  R.linea(Math.round(cx - half * 0.2), yb - 1, Math.round(cx + half * 0.2), yb - 1, DC.ma2);
  if (o.remos) { R.linea(Math.round(cx - 2), yb - 1, Math.round(cx + half * 0.9), yb + 4, DC.ma2); R.pset(Math.round(cx + half * 0.9), yb + 4, DC.tiL); }
  if (o.red) { for (let i = -3; i <= 3; i++) R.pset(Math.round(cx - half * 0.45 + i), yb - 1 - (Math.abs(i) < 2 ? 1 : 0), (i & 1) ? DC.bl0 : DC.oc1); R.pset(Math.round(cx - half * 0.45), yb - 3, DC.ro2); }
  if (o.mastil) { const mx = Math.round(cx - half * 0.1); R.linea(mx, yb - 1, mx, yb - 16, DC.ma1); R.rect(mx - 4, yb - 15, mx + 4, yb - 8, DC.ro1); R.linea(mx - 4, yb - 15, mx + 4, yb - 15, DC.ma0); for (let i = -4; i <= 4; i += 2) R.pset(mx + i, yb - 12 + Math.round(Math.sin(t * 2 + i) * 0.6), DC.ro2); }
}

function d_rayos(R, t, f, [px, py], m) {
  const k = Math.floor(t * 9), golpe = f > 0.2 && (h(k, 3, 931) < 0.35 * f || (t * 3) % 2.3 < 0.12), B = R.buf;
  // 1 · el cielo se cierra y el plano oscurece (una pasada); con el golpe, un fogonazo dorado
  const c = golpe ? DC.oro2 : DC.tormenta, a = golpe ? 0.24 * f : 0.46 * f;
  for (let i = 0; i < 57600; i++) B[i] = d_mezcla(B[i], c, m[i] === 1 ? a * 1.25 : a);
  // nubarrones que giran sobre el punto
  if (f > 0.15) for (let n = 0; n < 7; n++) { const an = t * 0.35 + n * 0.9, r = 46 + n * 9, x = px + Math.cos(an) * r, y = Math.max(34, Math.min(54, 36 + Math.sin(an) * 8 + n * 2));
    d_nube(R, m, x, y, 30 + n * 3, 70 + n, [DC.tormenta, d_mezcla(DC.tormenta, DC.nuA0, 0.5), d_mezcla(DC.nuA1, DC.oro1, golpe ? 0.4 : 0.1)], 0.8); }
  // 2 · la luz dorada en el suelo alrededor del punto: una mancha baja y aplastada, que no sube por quien está en él
  for (let y = Math.max(0, py - 4); y < Math.min(180, py + 12); y++) for (let x = Math.max(0, px - 48); x < Math.min(320, px + 48); x++) { const d = Math.hypot((x - px) / 48, (y - py - 3) / 9); if (d < 1 && d_umb(x, y) < (1 - d) * 0.6 * f) B[y * 320 + x] = d_mezcla(B[y * 320 + x], DC.oro2, 0.35); }
  // 3 · los rayos: trazos quebrados que bajan del cielo y se clavan alrededor del punto, con ramas y su halo
  const nR = 2 + Math.round(f * 4);
  for (let r = 0; r < nR; r++) { const kk = Math.floor(t * 6 + r * 0.37); if (h(kk, r, 932) > 0.45 + f * 0.4) continue;
    const ang = (r / nR) * Math.PI + (h(kk, r, 933) - 0.5) * 0.6, dx = Math.cos(ang) * (16 + h(kk, r, 934) * 22), x1 = px + (r % 2 ? dx : -dx) * 0.9, y1 = py + 6 - Math.abs(Math.sin(ang)) * 4;
    let x = x1 + (h(kk, r, 935) - 0.5) * 110, y = 22 + h(kk, r, 940) * 10; if (x > 262) x = 262 - (x - 262); const pts = [[x, y]];
    while (y < y1 - 4) { const u = y / y1; x = x + (x1 - x) * 0.22 + (h(kk, y, 936 + r) - 0.5) * 12 * (1 - u * 0.6); y += 6 + h(kk, y, 937) * 6; pts.push([x, Math.min(y, y1)]); }
    pts.push([x1, y1]);
    for (let i = 0; i + 1 < pts.length; i++) { const [a0, b0] = pts[i], [a1, b1] = pts[i + 1];
      R.linea(a0 - 1, b0, a1 - 1, b1, DC.oro1); R.linea(a0 + 1, b0, a1 + 1, b1, DC.oro1); R.linea(a0, b0, a1, b1, DC.oro3);
      if (h(kk, i, 938 + r) < 0.25) { let bx = a1, by = b1; for (let s = 0; s < 3; s++) { const nx = bx + (h(kk, s + i, 939) - 0.5) * 10, ny = by + 4; R.linea(bx, by, nx, ny, DC.oro2); bx = nx; by = ny; } } }
    // el impacto: estrella de luz y un anillo
    R.disco(x1, y1, 2, DC.oro3); for (let s = 0; s < 6; s++) { const aa = s * 1.047 + t * 3; R.linea(x1, y1, x1 + Math.cos(aa) * 5, y1 + Math.sin(aa) * 2.5, DC.oro2); }
  }
  // el halo dorado del punto, que late: un óvalo plano pegado al suelo (a los pies), con el centro más vivo
  const rh = 12 + f * 8 + Math.sin(t * 9) * 1.5, ry = rh * 0.28;
  for (let y = Math.max(0, Math.floor(py - ry)); y <= Math.min(179, Math.ceil(py + ry)); y++) for (let x = Math.max(0, Math.floor(px - rh)); x <= Math.min(319, Math.ceil(px + rh)); x++) { const g = 1 - Math.hypot((x - px) / rh, (y - py) / ry); if (g > 0 && g * 1.2 * f > d_umb(x, y) + 0.15) B[y * 320 + x] = g > 0.7 ? DC.oro3 : g > 0.4 ? d_mezcla(B[y * 320 + x], DC.oro2, 0.6) : d_mezcla(B[y * 320 + x], DC.oro1, 0.4); }
  return golpe;
}
// chispas doradas que saltan alrededor del punto (por delante de los personajes)
function d_chispas(R, t, f, [px, py]) {
  for (let s = 0; s < Math.round(10 * f); s++) { const a = ((t * 1.3 + s * 0.173) % 1), an = h(s, Math.floor(t * 1.3 + s * 0.173), 941) * Math.PI * 2, r = 6 + a * 26; const x = px + Math.cos(an) * r * 1.3, y = py - 4 + Math.sin(an) * r * 0.5 - a * 10 + a * a * 18;
    if (h(s, Math.floor(t * 12), 942) < 0.2) continue; R.pset(Math.round(x), Math.round(y), a < 0.5 ? DC.oro3 : DC.oro2); if (a < 0.3) R.pset(Math.round(x) + 1, Math.round(y), DC.oro1); }
  // arcos pequeños que chisporrotean junto al suelo
  for (let s = 0; s < 3; s++) { const kk = Math.floor(t * 14 + s); if (h(kk, s, 943) > 0.5 * f + 0.15) continue; let x = px + (h(kk, s, 944) - 0.5) * 40, y = py + 2; for (let i = 0; i < 4; i++) { const nx = x + (h(kk, i, 945) - 0.5) * 7, ny = y - 3; R.linea(Math.round(x), Math.round(y), Math.round(nx), Math.round(ny), DC.oro3); x = nx; y = ny; } }
}

// el cielo frío del atardecer (de arriba abajo, tramado)
const D_CIELO_A = [[0, DC.ciA0], [22, DC.ciA1], [42, DC.ciA2], [58, DC.ciA3], [70, DC.ciA4], [80, DC.ciA5], [92, DC.ciA6]];

const D_SOL_A = [168, 75];

// una cordillera con nieve hecha de picos (cada pico: [x, y, pendiente]): el perfil es el del pico que asoma más, cada
// ladera tiene su cara de luz (la que mira al sol, en sx) y su cara de sombra, canales en diagonal que bajan desde la
// cumbre, nieve hasta nieveY (más baja en los canales) con el filo encendido, y bruma tramada hacia la base
function d_perfilPicos(picos, x, sem) { let best = 1e9, k = 0; for (let i = 0; i < picos.length; i++) { const [px, py, s] = picos[i], y = py + Math.abs(x - px) * s; if (y < best) { best = y; k = i; } } return [best + (h(x >> 1, 0, sem) - 0.5) * 1.6 + Math.sin(x * 0.9) * 0.6, k]; }

function d_cordillera(R, x0, x1, picos, base, sx, nieveY, sem) {
  for (let x = x0; x <= x1; x++) { const [topF, k] = d_perfilPicos(picos, x, sem), top = Math.round(topF), [px, py] = picos[k], izq = x < px, lit = izq ? sx < px : sx >= px;
    for (let y = top; y < base; y++) { const d = y - top, q = (x - px) * (izq ? 1 : -1) + (y - py) * 0.55, canal = (((q / 7 + h(Math.floor(q / 7), k, sem) * 0.6) % 1) + 1) % 1 < 0.2, cresta = !canal && (((q / 7 + h(Math.floor(q / 7), k, sem) * 0.6) % 1) + 1) % 1 > 0.92;
      const ny = nieveY + (py - nieveY) * 0.15 + Math.sin(x * 0.31) * 2 + h(x >> 1, y >> 1, sem + 1) * 4 - (canal ? 4 : 0) + (cresta ? 3 : 0), nieve = y < ny || d < 1;
      let c = nieve ? (lit ? (d < 2 || cresta ? DC.moNL : DC.moN) : (cresta ? DC.moN : DC.moNS)) : canal ? (lit ? DC.moM : DC.moS) : cresta ? (lit ? DC.moNS : DC.moM) : lit ? DC.moL : DC.moM;
      if (!nieve && h(x, y, sem + 2) < 0.06) c = DC.moS;
      const bru = d / Math.max(8, base - top); if (bru > 0.5 && d_umb(x, y) < (bru - 0.5) * 1.5) c = DC.bruma;
      R.pset(x, y, c); } }
}

// una ladera de bosque de pinos: el fondo oscuro, pinos estampados en filas (los de abajo tapan a los de arriba) con el
// canto encendido del lado del sol, y la silueta de copas en el borde
function d_bosque(R, x0, x1, perfil, base, sx, sem) {
  for (let x = x0; x <= x1; x++) { const top = Math.round(perfil(x)); for (let y = top; y < base; y++) R.pset(x, y, h(x >> 1, y >> 1, sem) < 0.3 ? DC.bo0 : DC.bo1); }
  const pinos = [];
  for (let k = 0; k < (x1 - x0) * 0.9; k++) { const x = Math.round(x0 + h(k, 1, sem) * (x1 - x0)), top = perfil(x); const y = Math.round(top + 3 + h(k, 2, sem) ** 1.4 * (base - top)); if (y > base + 2) continue; pinos.push([x, y, 5 + Math.round(h(k, 3, sem) * 5)]); }
  pinos.sort((a, b) => a[1] - b[1]);
  for (const [x, y, a] of pinos) d_pino(R, x, y, a, [DC.bo1, DC.bo2, x < sx ? DC.boR : DC.boL], x < sx);
  for (let x = x0; x <= x1; x += 3) { const top = Math.round(perfil(x)); d_pino(R, x + Math.round(h(x, 4, sem) * 2), top + 3, 6 + Math.round(h(x, 5, sem) * 4), [DC.bo0, DC.bo1, x < sx ? DC.boR : DC.boL], x < sx); }
}

// una casa nórdica de tablas, vista de lado con el hastial a la derecha: tablas verticales con sus juntas y vetas, zócalo
// de piedra, ventanas con marco blanco y luz cálida, puerta, tejado de turba con hierba que cuelga, corteza en el alero,
// chimenea de piedra. Devuelve la boca de la chimenea y las ventanas (para el humo y el parpadeo)
function d_casa(R, x0, base, w, hw, gw, cols, o = {}) {
  const [c0, c1, c2] = cols, x1 = x0 + w, yE = base - hw, rh = Math.round(hw * 0.8 + gw * 0.3), yR = yE - rh, ven = [];
  // la pared larga
  for (let x = x0; x < x1; x++) for (let y = yE; y <= base; y++) { const jun = (x - x0) % 3 === 0, veta = h(x, y >> 1, 801) < 0.1; R.pset(x, y, y >= base - 1 ? (((x >> 1) + y) % 3 ? DC.pi1 : DC.pi0) : y <= yE + 1 ? c0 : jun ? c0 : veta ? c0 : (x - x0) % 3 === 1 ? c1 : (h(x, y, 802) < 0.5 ? c1 : c2)); }
  // el hastial, en sombra, con su triángulo
  for (let i = 0; i <= gw; i++) { const x = x1 + i, sk = Math.round(i * 0.35), apex = yE - sk - Math.round(rh * (1 - Math.abs(i - gw / 2) / (gw / 2 + 0.01)) * 0.9);
    for (let y = apex; y <= base - sk; y++) R.pset(x, y, y >= base - sk - 1 ? DC.pi0 : (i % 3 === 0 ? d_mezcla(c0, DC.ma0, 0.3) : c0)); }
  R.linea(x1, yE, x1, base, d_mezcla(c0, DC.ma0, 0.5));
  // el tejado de turba: el plano de delante, la corteza del alero y la hierba
  const P = [[x0 - 2, yE + 1], [x1 + 1, yE + 1], [x1 + gw / 2 + 1, yR], [x0 + gw / 2 - 2, yR]];
  R.poligono(P, (x, y) => { const v = h(x >> 1, y, 803) * 0.55 + h(x >> 3, y >> 2, 806) * 0.45, br = (x * 3 + y * 7) % 11 === 0; return br ? DC.tuL : v < 0.3 ? DC.tu0 : v < 0.62 ? DC.tu1 : v < 0.86 ? DC.tu2 : DC.tuL; });
  for (let k = 0; k < w / 10; k++) { const x = Math.round(x0 + 2 + h(k, 8, 807 + x0) * (w - 4)), y = Math.round(yR + 2 + h(k, 9, 807 + x0) * (yE - yR - 3)); R.rect(x, y, x + 1, y, DC.pi1); R.pset(x, y + 1, DC.pi0); R.pset(x + 1, y - 1 < yR ? y : y, DC.pi2); }
  // el hastial del tejado (canto de turba)
  for (let i = 0; i <= gw; i++) { const x = x1 + i, sk = Math.round(i * 0.35), apex = yE - sk - Math.round(rh * (1 - Math.abs(i - gw / 2) / (gw / 2 + 0.01)) * 0.9); R.pset(x, apex, DC.tu2); R.pset(x, apex - 1, DC.tuL); R.pset(x, apex + 1, DC.corteza); }
  R.linea(x0 - 2, yE + 1, x1 + 1, yE + 1, DC.corteza); R.linea(x0 - 2, yE + 2, x1, yE + 2, d_mezcla(c0, DC.ma0, 0.6));
  // la hierba de la cumbrera (con el canto encendido por el sol de detrás) y la que cuelga del alero
  for (let x = Math.round(x0 + gw / 2 - 2); x <= x1 + gw / 2 + 1; x++) { R.pset(x, yR, DC.tuL); if (h(x, 1, 804) < 0.5) R.pset(x, yR - 1, DC.tuR); if (h(x, 2, 804) < 0.2) R.pset(x, yR - 2, DC.tu2); }
  for (let x = x0 - 2; x <= x1 + 1; x++) if (h(x, 3, 804) < 0.45) { R.pset(x, yE + 2, DC.tu1); if (h(x, 4, 804) < 0.35) R.pset(x, yE + 3, DC.tu0); }
  for (let k = 0; k < w / 4; k++) { const x = Math.round(x0 + h(k, 5, 805 + x0) * w), y = Math.round(yR + 1 + h(k, 6, 805 + x0) * (yE - yR - 1)); R.pset(x, y, h(k, 7, 805) < 0.5 ? DC.bl2 : DC.oc2); }
  // ventanas con marco blanco, cruz y luz que viene de dentro; puerta de tablas con su marco
  for (const vx of o.ventanas ?? []) { const x = x0 + vx, y = yE + 3; R.rect(x - 1, y - 1, x + 5, y + 6, DC.bl1); R.rect(x, y, x + 4, y + 5, DC.luz); for (let j = 0; j < 6; j++) for (let i = 0; i < 5; i++) if (d_umb(x + i, y + j) < 0.3 + j * 0.06) R.pset(x + i, y + j, DC.luzS); R.linea(x + 2, y, x + 2, y + 5, DC.bl2); R.linea(x, y + 2, x + 4, y + 2, DC.bl2); R.linea(x - 1, y + 7, x + 5, y + 7, DC.bl0); R.pset(x, y, DC.luzL); ven.push([x, y]); }
  if (o.puerta != null) { const x = x0 + o.puerta; R.rect(x - 1, base - 10, x + 5, base - 1, DC.bl1); R.rect(x, base - 9, x + 4, base - 1, DC.ma1); for (let j = base - 9; j < base; j++) { R.pset(x + 2, j, DC.ma0); } R.pset(x + 3, base - 5, DC.oc2); R.rect(x - 1, base, x + 5, base, DC.pi0); }
  // la chimenea de piedra
  let boca = null; if (o.chimenea != null) { const x = x0 + o.chimenea, yy = Math.round(yR + (yE - yR) * 0.3); R.rect(x, yy - 6, x + 3, yy + 1, DC.pi1); for (let j = yy - 6; j <= yy + 1; j++) { R.pset(x, j, DC.pi0); if ((j & 1)) R.pset(x + 2, j, DC.pi2); } R.rect(x - 1, yy - 7, x + 4, yy - 7, DC.pi2); boca = [x + 1, yy - 8]; }
  return { boca, ven, tejado: [Math.round(x0 + gw / 2), yR, Math.round(x1 + gw / 2), yE] };
}

// el secadero de bacalao (las «hjell»): caballetes de palos en A con sus travesaños y los peces colgados por parejas
function d_secadero(R, x0, x1, base, alto) {
  for (let x = x0; x <= x1; x += 15) { R.linea(x - 3, base, x + 1, base - alto, DC.ma1); R.linea(x + 4, base, x, base - alto, DC.ma0); R.pset(x, base - alto - 1, DC.ma2); }
  for (const yy of [base - alto + 2, base - alto + 9]) { R.linea(x0 - 3, yy, x1 + 3, yy, DC.ma2); R.linea(x0 - 3, yy + 1, x1 + 3, yy + 1, DC.ma0);
    for (let x = x0 - 2; x <= x1 + 2; x += 2) { if (h(x, yy, 811) < 0.2) continue; const l = 3 + Math.round(h(x, yy, 812) * 2); for (let j = 2; j < 2 + l; j++) R.pset(x, yy + j, j === 2 ? DC.tiL : (x + j) % 3 ? DC.ti1 : DC.ti0); R.pset(x, yy + l + 2, DC.ti0); } }
}

// la valla de estacas inclinadas (la «skigard»): parejas de postes y tablas en diagonal
function d_skigard(R, x0, x1, base) {
  for (let x = x0; x <= x1; x += 18) { R.linea(x, base, x, base - 11, DC.ma0); R.linea(x + 2, base, x + 2, base - 11, DC.ma0); R.pset(x + 1, base - 4, DC.ma2); R.pset(x + 1, base - 8, DC.ma2); }
  for (let x = x0 - 6; x <= x1; x += 3) { R.linea(x, base - 1, x + 6, base - 10, DC.ma1); R.pset(x + 6, base - 10, DC.ma2); R.pset(x + 3, base - 5, DC.ma2); }
}

// una piedra con su luz y su sombra
function d_piedra(R, x, y, rx, ry, sem) {
  for (let j = -ry; j <= 0; j++) for (let i = -rx; i <= rx; i++) { if ((i / rx) ** 2 + (j / ry) ** 2 > 1 + (h(i, j, sem) - 0.5) * 0.3) continue; R.pset(x + i, y + j, j < -ry * 0.5 && i > -rx * 0.3 ? DC.pi2 : i > rx * 0.4 || j > -1 ? DC.pi0 : DC.pi1); }
  R.linea(x - rx, y + 1, x + rx, y + 1, d_mezcla(DC.he0, DC.ma0, 0.4));
}

// LA ALDEA DESDE EL CAMINO (general)
const D_ALDEA_SUELO = 158;

function d_aldeaFijo() {
  const sx = D_SOL_A[0];
  // 1 · el cielo (centinela) y, encima, la cordillera del otro lado del fiordo y las laderas de pinos
  R_rect(0, 0, 319, 92, D_CIE);
  d_cordillera(D_R, 0, 319, [[10, 50, 0.7], [50, 42, 0.75], [94, 50, 0.8], [128, 62, 0.7], [150, 76, 0.9], [198, 74, 0.8], [226, 60, 0.75], [258, 54, 0.8], [300, 58, 0.7]], 92, sx, 62, 821);
  const pL = (x) => 58 + x * 0.3 + 5 * Math.sin(x * 0.09) + 3 * Math.sin(x * 0.23 + 1) + 1.5 * Math.sin(x * 0.7);
  d_bosque(D_R, 0, 112, pL, 93, sx, 822);
  const pR = (x) => 95 - (x - 214) * 0.33 + 4 * Math.sin(x * 0.11) + 2 * Math.sin(x * 0.37);
  d_bosque(D_R, 214, 319, pR, 93, sx, 823);
  // casitas lejanas en las laderas y la iglesia blanca de la derecha
  for (const [x, y, c] of [[36, 85, DC.ro1], [54, 88, DC.oc1], [74, 89, DC.ro1], [248, 88, DC.az2], [264, 85, DC.ro1]]) { D_R.rect(x, y, x + 5, y + 3, c); D_R.linea(x + 5, y, x + 5, y + 3, d_mezcla(c, DC.ma0, 0.4)); D_R.linea(x - 1, y - 1, x + 6, y - 1, DC.tu1); D_R.linea(x, y - 2, x + 5, y - 2, DC.tu2); D_R.pset(x + 1, y + 1, DC.luz); }
  D_R.rect(284, 74, 293, 80, DC.bl1); D_R.linea(284, 74, 284, 80, DC.bl0); D_R.poligono([[283, 74], [294, 74], [292, 70], [285, 70]], DC.ro0); D_R.rect(287, 64, 289, 70, DC.bl2); D_R.poligono([[286, 64], [290, 64], [288, 58]], DC.ro0); D_R.pset(288, 66, DC.ma0); D_R.pset(290, 77, DC.luz);
  // 2 · el agua del fiordo (centinela) hasta la orilla
  D_R.rect(0, 92, 319, 126, D_AGU);
  // 3 · la orilla: hierba y tierra con piedras y algas, que sube hacia el camino
  const orilla = (x) => 114 + 2 * Math.sin(x * 0.06) + 1.2 * Math.sin(x * 0.19) + (x < 96 ? 4 : 0) - (x > 120 && x < 150 ? 2 : 0);
  for (let x = 0; x < 320; x++) { const y0 = Math.round(orilla(x)); for (let y = y0; y < 150; y++) { const v = h(x >> 1, y >> 1, 830), u = (y - y0); let c = u < 1 ? DC.pi1 : u < 2 ? (h(x, 1, 831) < 0.5 ? DC.ti0 : DC.pi0) : v < 0.25 ? DC.he0 : v < 0.7 ? DC.he1 : v < 0.95 ? DC.he2 : DC.heL; if (u >= 2 && h(x, y, 832) < 0.012) c = DC.heR; D_R.pset(x, y, c); } }
  // las algas de la orilla y la espuma fija
  for (let x = 0; x < 320; x++) { const y0 = Math.round(orilla(x)); if (h(x, 2, 833) < 0.4) D_R.pset(x, y0 + 1, d_mezcla(DC.tu0, DC.ti0, 0.5)); }
  // la senda de la aldea (de tierra) por la que corren el niño y el perro
  for (let x = 96; x < 320; x++) { const y = Math.round(138 + Math.sin(x * 0.04) * 1.5); for (let j = 0; j < 3; j++) D_R.pset(x, y + j, h(x, j, 834) < 0.3 ? DC.ti0 : j === 0 ? DC.ti2 : DC.ti1); }
  // 4 · el muelle de la izquierda: tablazón, pilotes y su reflejo
  for (let x = 0; x <= 96; x++) { D_R.pset(x, 111, DC.ma2); D_R.pset(x, 112, x % 5 === 0 ? DC.ma0 : DC.ma1); D_R.pset(x, 113, DC.ma0); }
  for (let x = 4; x <= 94; x += 9) { D_R.linea(x, 114, x, 119, DC.ma0); D_R.pset(x + 1, 114, DC.ma1); D_R.pset(x, 118, DC.tu0); }
  // el cobertizo de las barcas (madera vieja) junto al muelle
  const cob = d_casa(D_R, 92, 121, 24, 11, 7, [DC.ma0, DC.ma1, DC.ma2], { puerta: 8 });
  // el bote boca abajo sobre la hierba
  for (let i = -7; i <= 7; i++) { const yy = 129 - Math.round(3 * (1 - (i / 7) ** 2)); D_R.linea(118 + i, yy, 118 + i, 129, i % 2 ? DC.az1 : DC.az0); D_R.pset(118 + i, yy, DC.bl1); }
  // 5 · las casas de turba (cada una de un color) y la iglesia de la ladera ya pintada
  const casas = [
    d_casa(D_R, 128, 126, 28, 12, 8, [DC.ro0, DC.ro1, DC.ro2], { ventanas: [4, 18], puerta: 11, chimenea: 20 }),
    d_casa(D_R, 170, 131, 30, 13, 9, [DC.oc0, DC.oc1, DC.oc2], { ventanas: [3, 20], puerta: 12, chimenea: 6 }),
    d_casa(D_R, 212, 127, 26, 12, 8, [DC.az0, DC.az1, DC.az2], { ventanas: [3, 17], puerta: 10, chimenea: 18 }),
  ];
  // el mástil con la banderola (la banderola la mueve el viento) y la cuerda de tender
  D_R.linea(160, 128, 160, 100, DC.bl1); D_R.pset(160, 99, DC.oc2); D_R.pset(161, 128, DC.bl0);
  D_R.linea(203, 131, 203, 121, DC.ma1); D_R.linea(206, 130, 206, 121, DC.ma1);
  // 6 · el secadero de bacalao a la derecha, con su sombra
  d_secadero(D_R, 252, 312, 133, 19);
  // la leña apilada contra el hastial de la casa roja, el banco junto a la puerta ocre, cajas y nasas al final del muelle
  for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { const x = 160 + i, y = 125 - j; D_R.pset(x, y, (i + j) % 2 ? DC.oc1 : DC.ma1); if ((i + j * 3) % 5 === 0) D_R.pset(x, y, DC.tiL); } D_R.linea(159, 121, 166, 121, DC.ma0);
  D_R.linea(178, 129, 183, 129, DC.ma2); D_R.pset(178, 130, DC.ma0); D_R.pset(183, 130, DC.ma0);
  for (const [x, y] of [[70, 108], [76, 108], [73, 105]]) { D_R.rect(x, y, x + 4, y + 2, DC.ma1); D_R.linea(x, y, x + 4, y, DC.ma2); D_R.pset(x + 2, y + 1, DC.ma0); }
  for (const x of [8, 16]) { for (let i = 0; i < 6; i++) D_R.linea(x + i, 110 - Math.round(2 * Math.sin(i / 5 * Math.PI)), x + i, 110, i % 2 ? DC.ti1 : DC.ma0); }
  // el carro de mano con un barril, a la derecha del camino
  D_R.linea(290, 156, 312, 152, DC.ma0); D_R.rect(292, 147, 308, 153, DC.ma1); D_R.linea(292, 147, 308, 147, DC.ma2); for (let x = 294; x < 308; x += 4) D_R.linea(x, 148, x, 153, DC.ma0);
  D_R.anillo(300, 156, 3.2, DC.ma0); D_R.pset(300, 156, DC.pi1); for (let y = 139; y <= 147; y++) for (let x = 295; x <= 303; x++) D_R.pset(x, y, y === 141 || y === 145 ? DC.pi0 : x === 295 ? DC.ma0 : x > 300 ? DC.ma1 : DC.oc0);
  // rocas y matas en la ladera de la orilla
  d_piedra(D_R, 20, 132, 6, 4, 1); d_piedra(D_R, 72, 136, 4, 3, 2); d_piedra(D_R, 246, 139, 5, 3, 3); d_piedra(D_R, 300, 140, 7, 4, 4);
  // 7 · la valla de estacas inclinadas a los lados del camino
  d_skigard(D_R, 0, 64, 149); d_skigard(D_R, 248, 320, 149);
  // 8 · el camino de tierra (de lado a lado), con sus roderas, piedras y un charco que refleja el cielo
  for (let x = 0; x < 320; x++) { const a = Math.round(149 + Math.sin(x * 0.03) * 1.5), b = Math.round(168 + Math.sin(x * 0.025 + 1) * 2);
    for (let y = a; y < b; y++) { const v = h(x >> 1, y, 840); let c = v < 0.2 ? DC.ti0 : v < 0.72 ? DC.ti1 : v < 0.96 ? DC.ti2 : DC.tiL;
      if (Math.abs(y - (a + 4)) < 1 || Math.abs(y - (b - 5)) < 1) c = h(x, y, 841) < 0.6 ? DC.ti0 : DC.ti1; if (y === a) c = DC.he0; D_R.pset(x, y, c); }
    for (let y = b; y < 180; y++) { const v = h(x >> 1, y >> 1, 842); D_R.pset(x, y, y === b ? DC.ti0 : v < 0.3 ? DC.he0 : v < 0.75 ? DC.he1 : v < 0.97 ? DC.he2 : DC.heL); } }
  for (let k = 0; k < 60; k++) { const x = Math.round(h(k, 1, 843) * 319), y = Math.round(151 + h(k, 2, 843) * 15); D_R.pset(x, y, DC.pi1); D_R.pset(x + 1, y, DC.pi2); D_R.pset(x, y + 1, DC.ti0); }
  for (let y = 162; y <= 166; y++) for (let x = 254; x <= 282; x++) { const e = ((x - 268) / 14) ** 2 + ((y - 164) / 2.6) ** 2; if (e < 1) D_R.pset(x, y, e > 0.7 ? DC.ti0 : D_AGU); }
  // flores en la hierba de abajo
  for (let k = 0; k < 40; k++) { const x = Math.round(h(k, 3, 844) * 319), y = Math.round(170 + h(k, 4, 844) * 9); D_R.pset(x, y, h(k, 5, 844) < 0.5 ? DC.bl2 : DC.oc2); D_R.pset(x, y + 1, DC.he2); }
  return {
    cielo: (x, y) => d_rampa(D_CIELO_A, x, y),
    // el agua refleja lo de arriba (espejo en el horizonte), oscurecida y rota en bandas
    agua: (x, y, B) => { if (y > 150) return d_mezcla(d_rampa(D_CIELO_A, x, 40), DC.aguaF, 0.3); const sy = 2 * 92 - y - 1, sx2 = Math.max(0, Math.min(319, x + Math.round((h(x >> 3, y, 845) - 0.5) * 2))); let c = d_mezcla(B[sy * 320 + sx2], DC.aguaF, 0.32 + (y - 92) * 0.012); if (h(x >> 2, y, 846) < 0.12) c = d_mezcla(c, DC.aguaL, 0.35); return c; },
    despues: (m, B) => { // el sol bajo, tapado por los montes, y su halo en el cielo
      const [sx2, sy] = D_SOL_A; for (let y = sy - 26; y < sy + 26; y++) for (let x = sx2 - 40; x < sx2 + 40; x++) { if (y < 0 || x < 0 || x > 319) continue; const i = y * 320 + x, d = Math.hypot((x - sx2) / 1.5, y - sy); if (m[i] !== 1) continue; if (d < 6.5) B[i] = d < 4.5 ? DC.solNL : DC.solN; else if (d < 26 && d_umb(x, y) < (1 - d / 26) * 0.9) B[i] = d_mezcla(B[i], DC.halN, 0.55); }
      // el camino del sol en el agua
      for (let y = 92; y < 120; y++) for (let x = sx2 - 30; x < sx2 + 30; x++) { const i = y * 320 + x; if (m[i] !== 2) continue; const w = 2 + (y - 92) * 0.7; if (Math.abs(x - sx2) < w && d_umb(x, y) < 0.5 * (1 - Math.abs(x - sx2) / w)) B[i] = d_mezcla(B[i], DC.halN, 0.6); } },
    casas, cob,
  };
}

// pequeño atajo: el R del búfer fijo mientras se pinta (d_fijo lo activa)
let D_R = null;

const R_rect = (x0, y0, x1, y1, c) => D_R.rect(x0, y0, x1, y1, c);

// mueve el agua: cada fila se desplaza un poco (los reflejos tiemblan), con destellos que corren
function d_aguaViva(R, c, t, y0, y1, amp, brillo) {
  const B = R.buf, b = c.b, m = c.m;
  for (let y = y0; y < y1; y++) { const f = y * 320, a = amp * (0.4 + (y - y0) / (y1 - y0)), dx = Math.round(Math.sin(y * 0.9 + t * 2.1) * a + Math.sin(y * 0.31 - t * 1.3) * a * 0.5), kk = Math.floor(t * 4 + y * 0.3);
    for (let x = 0; x < 320; x++) { if (m[f + x] !== 2) continue; const sx = x + dx; let col = sx >= 0 && sx < 320 && m[f + sx] === 2 ? b[f + sx] : b[f + x];
      if (brillo && h(x >> 2, y, kk) > 0.992 && (x & 1)) { col = brillo; B[f + x - 1] = d_mezcla(col, B[f + x - 1], 0.5); } B[f + x] = col; } }
}

function d_aldea(R, t, o) {
  let info = null;
  const c = d_fijo(R, 'aldea', () => { D_R = R; const r = d_aldeaFijo(); info = r; D_R = null; return r; });
  if (info) c.info = info; const I = c.info, m = c.m, viento = 1;
  // el cielo vivo: cirros, nubes en tres alturas a tres velocidades, gaviotas
  d_cirros(R, t, m, 5, 20, 36, [DC.nuA1, DC.nuA2, d_mezcla(DC.nuA2, DC.solN, 0.5)], 851);
  d_nubes(R, t, m, [[62, 34, 0.9, 3, 852, 0.6], [46, 46, 1.8, 3, 853, 0.8], [34, 58, 3.2, 2, 854, 0.9]], [DC.nuA0, DC.nuA1, DC.nuA2], true);
  // el agua del fiordo que tiembla y destella
  d_aguaViva(R, c, t, 92, 127, 1.4, DC.solNL);
  // una barca de vela cuadrada que cruza el fiordo muy despacio
  const bx = ((t * 2.2 + 40) % 360) - 20; if (bx > 116 && bx < 214) { d_barca(R, bx, 98, 10, 1, [DC.ma0, DC.ma1, DC.ma2], t, 5, { mastil: true, sinReflejo: false }); }
  // las barcas amarradas al muelle, que se mecen
  d_barca(R, 26, 119, 22, 1, [DC.az0, DC.az1, DC.az2], t, 0, { red: true });
  d_barca(R, 62, 120, 20, -1, [DC.ro0, DC.ro1, DC.ro2], t, 1, { remos: true });
  // el pescador del muelle que recoge el cabo (y el cubo con la pesca)
  const tira = Math.sin(t * 2.4) > 0; d_gente(R, 84, 110, t, { c: DC.oc1, p: DC.az0, gorro: DC.ro1, brazos: tira ? 1 : 0, dir: -1 }); R.linea(82, tira ? 103 : 106, 64, 116, DC.bl0); R.rect(88, 108, 90, 110, DC.pi1); R.pset(89, 107, DC.pez1 ?? DC.bl2);
  // el humo de las chimeneas y las ventanas que parpadean
  I.casas.forEach((cs, k) => { if (cs.boca) d_humo(R, cs.boca[0], cs.boca[1], t, k, viento); for (const [vx, vy] of cs.ven) if (Math.sin(t * (2 + k) + vx) > 0.85) R.pset(vx + 1, vy + 3, DC.luzL); });
  // la banderola del mástil, que ondea
  for (let i = 0; i < 14; i++) { const y = 101 + Math.round(Math.sin(t * 5 - i * 0.6) * (i / 14) * 2.2); R.pset(161 + i, y, DC.ro2); if (i < 10) R.pset(161 + i, y + 1, DC.ro1); }
  // la ropa tendida, que se mueve con el viento
  R.linea(203, 122, 206, 122, DC.bl0); for (const [i, col] of [[0, DC.bl2], [1, DC.az2], [2, DC.ro2]]) { const sw = Math.round(Math.sin(t * 4 + i) * 1); R.rect(203 + i, 123, 203 + i, 125 + (i === 1 ? 1 : 0), col); R.pset(203 + i + sw, 126, col); }
  // la cabra en el tejado de turba de la casa azul, y otra en la ladera
  const tj = I.casas[2].tejado; d_cabra(R, tj[0] + 9, tj[1] + 3, t, 1, 0); d_cabra(R, 34, 131, t, -1, 1); d_cabra(R, 48, 133, t + 2, 1, 2);
  // el niño que corre por la senda con su perro (va y viene)
  const ciclo = (t * 0.09) % 1, ida = ciclo < 0.5, u = ida ? ciclo * 2 : 2 - ciclo * 2, nx = 102 + u * 140, dir = ida ? 1 : -1, ny = Math.round(140 + Math.sin(nx * 0.04) * 1.5);
  d_gente(R, nx, ny, t, { c: DC.ro2, p: DC.az0, pelo: DC.oc2, anda: true, dir }); d_perro(R, nx - dir * 7, ny, t, dir);
  // una vecina que cuelga la ropa junto a la casa ocre
  d_gente(R, 200, 131, t, { c: DC.az2, p: DC.ma1, pelo: DC.oc2, brazos: Math.sin(t * 1.2) > 0.3 ? 1 : 0, dir: 1 });
  // las gallinas que picotean junto al carro
  for (let k = 0; k < 3; k++) { const x = Math.round(256 + k * 9 + Math.sin(t * 0.4 + k * 2) * 3), y = 170 + (k % 2) * 2, pic = Math.sin(t * 3 + k * 1.7) > 0.3, d = Math.cos(t * 0.4 + k * 2) > 0 ? 1 : -1;
    R.rect(x - 1, y - 3, x + 1, y - 2, k === 1 ? DC.bl2 : DC.oc1); R.pset(x - 2 * d, y - 4, k === 1 ? DC.bl1 : DC.oc0); R.pset(x + 2 * d, pic ? y - 1 : y - 4, k === 1 ? DC.bl2 : DC.oc1); R.pset(x + 2 * d, pic ? y - 2 : y - 5, DC.ro2); R.pset(x + 3 * d, pic ? y - 1 : y - 4, DC.oc2); R.pset(x, y - 1, DC.oc2); R.pset(x, y, DC.oc0); }
  // gaviotas que planean sobre el fiordo
  for (let k = 0; k < 4; k++) { const gx = ((t * (7 + k * 2) + k * 90) % 380) - 30, gy = 56 + k * 7 + Math.sin(t * 1.1 + k) * 4; if (!(gx > 262 && gy < 48)) R.gaviota(Math.round(gx), Math.round(gy), t, k); }
  const f = d_lim(o.rayos ?? 0), pt = o.rayosEn || [160, 120]; if (f > 0) d_rayos(R, t, f, pt, m);
  return { encuadre: 'aldea', camara: 'general', suelo: D_ALDEA_SUELO, libre: [60, 240], rayosEn: pt, horizonte: 92, sol: D_SOL_A };
}

// delante de la aldea: matas de brezo que se mecen abajo a la izquierda y una barca varada abajo a la derecha
function d_aldeaDelante(R, t, o) {
  for (let k = 0; k < 9; k++) { const x0 = 2 + k * 6 + Math.round(h(k, 1, 861) * 3), y0 = 180, alto = 9 + Math.round(h(k, 2, 861) * 9);
    for (let s = 0; s < 5; s++) { const sw = Math.sin(t * 1.8 + k + s) * (0.8 + s * 0.15); for (let j = 0; j < alto - s; j++) { const x = Math.round(x0 + s - 2 + sw * j / alto), y = y0 - j; R.pset(x, y, j < 3 ? DC.he0 : j > alto - s - 4 ? (h(k, s + j, 862) < 0.5 ? DC.brezo2 : DC.brezoL) : (j & 1) ? DC.brezo1 : DC.he1); } } }
  // la barca varada, escorada sobre la hierba, con su remo
  for (let i = 0; i <= 64; i++) { const x = 258 + i, u = (i - 34) / 34, top = Math.round(161 - 5 * u ** 6 + i * 0.12), bot = Math.round(176 + 3 * (1 - u * u) * 0 + i * 0.04);
    for (let y = top; y <= Math.min(179, bot + 3); y++) { const r = y - top; R.pset(x, y, r === 0 ? DC.bl1 : r === 1 ? DC.ro2 : (r >> 1) % 2 ? DC.ro0 : DC.ro1); }
    if (i % 9 === 0) R.linea(x, top + 2, x, Math.min(179, bot), DC.ro0); }
  R.linea(266, 158, 300, 170, DC.ma2); R.linea(266, 157, 300, 169, DC.tiL); R.rect(298, 168, 304, 171, DC.ma1);
  for (let x = 254; x < 320; x++) if (h(x, 1, 863) < 0.5) { const sw = Math.round(Math.sin(t * 2 + x * 0.3)); R.pset(x + sw, 177, DC.he2); R.pset(x, 178, DC.he1); R.pset(x, 179, DC.he0); }
}

// EL MUELLE DE CERCA (cámara 'muelle')
const D_MUELLE_SUELO = 150;

const D_CASCADA = 99;

const D_PICOS_M = [[12, 36, 0.8], [60, 30, 0.8], [140, 28, 0.8], [192, 36, 0.75], [236, 32, 0.8], [292, 58, 0.7]];

function d_muelleFijo() {
  const R = D_R, sx = 150;
  R.rect(0, 0, 319, 100, D_CIE);
  // la pared de montaña del otro lado del fiordo, cerca: roca con estratos, nieve arriba, y un hueco para la cascada
  const pM = (x) => d_perfilPicos(D_PICOS_M, x, 871)[0];
  d_cordillera(R, 0, 319, D_PICOS_M, 100, sx, 44, 871);
  // los estratos de la roca (líneas inclinadas) y las repisas con hierba
  for (let k = 0; k < 14; k++) { const y0 = 50 + k * 4 + Math.round(h(k, 1, 872) * 3); for (let x = 0; x < 320; x++) { const y = Math.round(y0 + x * 0.06 + Math.sin(x * 0.05 + k) * 1.5); if (y < pM(x) + 3 || y > 99) continue; if (h(x >> 2, k, 873) < 0.55) R.pset(x, y, DC.moS); if (h(x >> 2, k, 874) < 0.08) { R.pset(x, y - 1, DC.bo2); R.pset(x, y, DC.bo1); } } }
  // la franja de pinos al pie de la pared
  d_bosque(R, 0, 319, (x) => 86 + 3 * Math.sin(x * 0.07) + 2 * Math.sin(x * 0.23), 101, sx, 875);
  // la granja diminuta en la repisa, con su prado
  for (let x = 188; x < 214; x++) R.pset(x, 79 + Math.round(Math.sin(x * 0.2)), DC.he2); R.rect(196, 74, 202, 78, DC.ro1); R.poligono([[195, 74], [203, 74], [201, 71], [197, 71]], DC.tu1); R.pset(199, 76, DC.luz); R.pset(206, 78, DC.cabra); R.pset(209, 78, DC.cabra);
  // el lecho de la cascada (roca húmeda y oscura)
  for (let y = 40; y < 100; y++) for (let i = -3; i <= 3; i++) if (y > pM(D_CASCADA + i) - 1) R.pset(D_CASCADA + i + Math.round(Math.sin(y * 0.2)), y, i === -3 || i === 3 ? DC.moS : DC.bo0);
  // el agua del fiordo detrás del muelle y delante (centinela)
  R.rect(0, 100, 319, 140, D_AGU); R.rect(0, 160, 319, 179, D_AGU);
  // el cobertizo de las barcas a la derecha: tablas viejas, turba, puertas abiertas con la proa de un bote dentro
  const cob = d_casa(R, 228, 146, 72, 34, 16, [DC.ma0, DC.ma1, DC.ma2], { chimenea: null });
  R.rect(246, 116, 292, 146, DC.corteza); for (let y = 116; y <= 146; y++) for (let x = 246; x <= 292; x++) if (d_umb(x, y) < 0.18 + (y - 116) * 0.004) R.pset(x, y, d_mezcla(DC.corteza, DC.ma0, 0.6));
  R.linea(245, 115, 293, 115, DC.ma2); R.linea(245, 115, 245, 146, DC.ma2); R.linea(293, 115, 293, 146, DC.ma0);
  // las hojas de la puerta abiertas hacia fuera, con travesaño en Z
  for (const [xa, xb] of [[236, 245], [293, 302]]) { for (let x = xa; x <= xb; x++) for (let y = 117; y <= 146; y++) R.pset(x, y, (x - xa) % 3 === 0 ? DC.ma0 : h(x, y >> 1, 876) < 0.5 ? DC.ma1 : DC.ma2); R.linea(xa, 121, xb, 121, DC.ma0); R.linea(xa, 141, xb, 141, DC.ma0); R.linea(xa, 141, xb, 121, DC.ma0); }
  // dentro: la proa del bote, los remos en la pared, el farol que da luz cálida, redes amontonadas
  for (let i = 0; i < 26; i++) { const x = 256 + i, top = Math.round(136 - 8 * ((26 - i) / 26) ** 4); for (let y = top; y < 146; y++) R.pset(x, y, y === top ? DC.bl1 : ((y - top) >> 1) % 2 ? DC.az0 : DC.az1); }
  for (const x of [262, 266, 270]) { R.linea(x, 119, x + 18, 125, DC.ma2); R.pset(x + 18, 125, DC.tiL); }
  R.rect(286, 128, 290, 133, DC.luz); R.pset(288, 127, DC.ma0); R.pset(288, 134, DC.ma0);
  for (let y = 124; y < 146; y++) for (let x = 278; x < 292; x++) { const d = Math.hypot(x - 288, y - 131); if (d < 12 && d_umb(x, y) < 0.35 * (1 - d / 12)) R.pset(x, y, DC.luzS); }
  for (let x = 284; x <= 292; x++) for (let y = 140 - Math.round(3 * Math.sin((x - 284) / 8 * Math.PI)); y <= 146; y++) R.pset(x, y, (x + y) % 2 ? DC.bl0 : DC.oc0);
  // el farol del muelle: el poste y el brazo
  R.linea(182, 104, 182, 146, DC.ma0); R.linea(183, 104, 183, 146, DC.ma1); R.linea(182, 106, 188, 106, DC.ma0); R.linea(188, 106, 188, 108, DC.ma0);
  // el noray con el cabo hacia la barca
  R.rect(62, 139, 66, 146, DC.ma0); R.rect(61, 139, 67, 140, DC.ma2); R.pset(64, 142, DC.ma2);
  // los barriles y la caja de pescado con su brillo
  for (const bx of [194, 207]) { for (let y = 130; y <= 146; y++) { const w = 5 + Math.round(Math.sin((y - 130) / 16 * Math.PI) * 1.5); for (let x = bx - w; x <= bx + w; x++) R.pset(x, y, y === 133 || y === 143 ? DC.pi0 : x === bx - w ? DC.ma0 : x > bx + 1 ? DC.ma1 : x === bx - 1 ? DC.oc1 : DC.oc0); } R.rect(bx - 5, 129, bx + 5, 129, DC.ma2); }
  R.rect(160, 139, 176, 146, DC.ma1); R.linea(160, 139, 176, 139, DC.ma2); R.linea(160, 142, 176, 142, DC.ma0);
  for (let i = 0; i < 6; i++) { const x = 162 + i * 2 + (i & 1); R.linea(x, 137, x + 2, 138, DC.pi2); R.pset(x + 1, 137, DC.bl2); }
  // la nasa de las langostas, de listones
  for (let i = 0; i < 12; i++) R.linea(220 + i, 140 - Math.round(4 * Math.sin(i / 11 * Math.PI)), 220 + i, 146, i % 3 ? DC.ti1 : DC.ma0); R.linea(220, 143, 231, 143, DC.ma0);
  // los postes del tendedero de redes (la red la mueve el viento: se pinta viva)
  for (const x of [8, 56]) { R.linea(x, 92, x, 146, DC.ma0); R.linea(x + 1, 92, x + 1, 146, DC.ma1); }
  R.linea(4, 94, 60, 94, DC.ma0); R.linea(4, 95, 60, 95, DC.ma2);
  // 3 · la tablazón del muelle: tablas a lo ancho con juntas al tresbolillo, clavos, desgaste y sal
  for (let y = 138; y <= 156; y++) { const fila = Math.floor((y - 138) / 3), r = (y - 138) % 3, off = (fila * 23) % 40;
    for (let x = 0; x < 320; x++) { const junta = (x + off) % 40 === 0, v = h(x >> 2, fila, 877); let c = r === 2 ? DC.ma0 : r === 0 ? (v < 0.3 ? DC.ma2 : DC.tiL) : v < 0.4 ? DC.ma1 : DC.ma2;
      if (junta) c = DC.ma0; else if (r === 1 && (x + off) % 40 === 2) c = DC.pi1; else if (h(x, y, 878) < 0.04) c = DC.bl0; if (y < 141) c = d_mezcla(c, DC.aguaF, 0.15);
      if (y >= 147 || !m_ocupado(R, x, y)) R.pset(x, y, c); } }
  // la viga de delante y los pilotes que bajan al agua con algas y percebes
  for (let x = 0; x < 320; x++) { R.pset(x, 157, DC.ma2); R.pset(x, 158, DC.ma1); R.pset(x, 159, DC.ma0); if (x % 7 === 0) R.pset(x, 158, DC.pi1); }
  for (const px of [18, 74, 132, 190, 248, 302]) for (let y = 160; y < 180; y++) for (let i = 0; i < 6; i++) { const u = y - 160; R.pset(px + i, y, u > 9 && u < 13 ? (h(i, u, 879) < 0.6 ? DC.alga1 : DC.alga2) : u > 12 ? DC.aguaD : i === 0 ? DC.ma0 : i < 3 ? DC.ma2 : DC.ma1); if (u > 12 && h(i, u, 880) < 0.3) R.pset(px + i, y, DC.bl0); }
  return {
    cielo: (x, y) => d_rampa([[0, DC.ciA1], [18, DC.ciA2], [34, DC.ciA3], [48, DC.ciA4], [70, DC.ciA5]], x, y),
    agua: (x, y, B) => { if (y >= 160) { const c = d_rampa([[160, DC.aguaF], [180, DC.aguaD]], x, y); return h(x >> 2, y, 881) < 0.15 ? d_mezcla(c, DC.aguaL, 0.3) : c; } const sy = Math.max(0, 2 * 100 - y - 1); let c = d_mezcla(B[sy * 320 + x], DC.aguaF, 0.3 + (y - 100) * 0.01); if (h(x >> 2, y, 882) < 0.1) c = d_mezcla(c, DC.aguaL, 0.3); return c; },
    cob,
  };
}

// en la tablazón no se pisa lo que ya está encima (barriles, nasa, noray, postes): solo se rellena el hueco del cielo o
// del agua que queda entre las tablas y lo de detrás
const m_ocupado = (R, x, y) => { const c = R.pget(x, y); return c !== D_CIE && c !== D_AGU && c !== 0; };

function d_muelle(R, t, o) {
  let info = null; const c = d_fijo(R, 'muelle', () => { D_R = R; const r = d_muelleFijo(); info = r; D_R = null; return r; }), m = c.m;
  d_cirros(R, t, m, 4, 20, 28, [DC.nuA1, DC.nuA2, DC.halN], 883);
  d_nubes(R, t, m, [[44, 30, 1, 3, 884, 0.6], [30, 44, 2, 2, 885, 0.8], [22, 54, 3.4, 2, 886, 0.9]], [DC.nuA0, DC.nuA1, DC.nuA2], false);
  d_aguaViva(R, c, t, 100, 141, 1.2, DC.aguaL);
  d_aguaViva(R, c, t, 160, 180, 2, DC.bl2);
  // la cascada: hilos de agua que bajan, espuma abajo y su reflejo
  for (let y = Math.round(d_perfilPicos(D_PICOS_M, D_CASCADA, 871)[0]) + 1; y < 100; y++) { const xc = D_CASCADA + Math.round(Math.sin(y * 0.2)); for (let i = -2; i <= 2; i++) { const v = h(i + 3, Math.floor(y * 0.5 - t * 14), 887); R.pset(xc + i, y, v < 0.35 ? DC.moNS : v < 0.8 ? DC.moN : DC.bl2); } }
  for (let k = 0; k < 10; k++) { const a = (t * 0.8 + k / 10) % 1, x = D_CASCADA + Math.round((h(k, 1, 888) - 0.5) * 12 * a), y = 99 - Math.round(a * 5); R.pset(x, y, a < 0.6 ? DC.bl2 : DC.moNS); }
  for (let y = 101; y < 112; y++) if (h(y, Math.floor(t * 6), 889) < 0.6) R.pset(D_CASCADA + Math.round(Math.sin(y + t * 3)), y, DC.moNS);
  // la barca amarrada detrás del muelle, que se mece, con el cabo al noray
  d_barca(R, 118, 136, 96, 1, [DC.ro0, DC.ro1, DC.ro2], t, 2, { red: true, remos: true, sinReflejo: true, m });
  const by = Math.round(136 + Math.sin(t * 1.5 + 3.4) * 0.9); R.linea(64, 139, 74, by - 6, DC.bl0); R.linea(74, by - 6, 78, by - 5, DC.bl0);
  // la red del tendedero, que se ondula con el viento, con sus corchos
  for (let y = 96; y < 138; y++) { const u = (y - 96) / 42, sw = Math.sin(t * 1.6 - u * 2.5) * 3 * u; for (let x = 10; x < 56; x++) { const X = Math.round(x + sw), d1 = (x + y) % 4, d2 = (x - y + 400) % 4; if (d1 === 0 || d2 === 0) R.pset(X, y, (d1 === 0 && d2 === 0) ? DC.bl0 : h(x, y, 890) < 0.7 ? DC.oc0 : DC.ma2); } }
  for (let x = 12; x < 56; x += 5) R.disco(x, 97, 1.2, (x >> 2) % 2 ? DC.ro2 : DC.bl1);
  // el farol que parpadea y la gaviota posada en el poste (gira la cabeza)
  const fl = Math.sin(t * 7) + Math.sin(t * 11.3) > 1.2; R.rect(186, 108, 190, 113, fl ? DC.luzL : DC.luz); R.rect(186, 107, 190, 107, DC.ma0); R.rect(186, 114, 190, 114, DC.ma0);
  for (let y = 100; y < 122; y++) for (let x = 176; x < 200; x++) { const d = Math.hypot(x - 188, y - 111); if (d > 3 && d < 10 && d_umb(x, y) < 0.25 * (1 - d / 10)) R.pset(x, y, d_mezcla(R.pget(x, y), DC.luz, 0.5)); }
  const gi = Math.sin(t * 0.8) > 0 ? 1 : -1; R.rect(180, 101, 184, 103, DC.bl2); R.pset(180 + (gi > 0 ? 5 : -1), 101, DC.bl2); R.pset(180 + (gi > 0 ? 6 : -2), 101, DC.oc2); R.pset(gi > 0 ? 181 : 183, 103, DC.hu0); R.pset(181, 104, DC.oc2); R.pset(183, 104, DC.oc2); R.pset(gi > 0 ? 183 : 181, 100, DC.bl2);
  // gaviotas sobre el fiordo y un pescador que pasa en un bote lejos
  for (let k = 0; k < 4; k++) { const gx = ((t * (8 + k * 3) + k * 80) % 380) - 30, gy = 50 + k * 8 + Math.sin(t + k) * 5; if (!(gx > 262 && gy < 48)) R.gaviota(Math.round(gx), Math.round(gy), t, k); }
  const lx = 330 - ((t * 3) % 380); d_barca(R, lx, 108, 12, -1, [DC.az0, DC.az1, DC.az2], t, 7); d_gente(R, lx + 1, 103, t, { c: DC.oc1, gorro: DC.ro1, brazos: Math.sin(t * 3) > 0 ? 1 : 0, dir: -1 });
  const f = d_lim(o.rayos ?? 0), pt = o.rayosEn || [150, 112]; if (f > 0) d_rayos(R, t, f, pt, m);
  return { encuadre: 'aldea', camara: 'muelle', suelo: D_MUELLE_SUELO, libre: [40, 260], rayosEn: pt, barca: [70, 166, 136], cobertizo: [246, 116, 292, 146], farol: [188, 110] };
}

// delante del muelle: el noray de la esquina con su rollo de cabo y dos cabezas de pilote
function d_muelleDelante(R, t, o) {
  for (let y = 164; y < 180; y++) for (let x = 0; x < 16; x++) { const d = Math.hypot(x - 7, (y - 172) * 1.2); if (d < 8) R.pset(x, y, d < 2 ? DC.ma0 : (Math.round(d) % 2) ? DC.oc1 : DC.oc0); }
  R.rect(298, 162, 309, 179, DC.ma1); R.linea(298, 162, 298, 179, DC.ma0); R.linea(303, 162, 303, 179, DC.ma2); R.rect(297, 161, 310, 162, DC.ma2);
  for (let y = 166; y < 172; y++) R.linea(297, y, 310, y + 1, (y & 1) ? DC.bl0 : DC.oc0);
}

const D_HOR_P = 86, D_SOL_P = [204, 80], D_NAMOR_Y = 138;

const D_CIELO_P = [[0, DC.ciP0], [14, DC.ciP1], [30, DC.ciP2], [45, DC.ciP3], [58, DC.ciP4], [68, DC.ciP5], [77, DC.ciP6], [86, DC.ciP7]];

const D_MAR_P = [[0, DC.maP0], [0.05, DC.maP1], [0.18, DC.maP2], [0.4, DC.maP3], [0.6, DC.maP4], [0.78, DC.maP5], [0.92, DC.maP6], [1.001, DC.maP7]];

// el borde del agua sobre la arena (la resaca sube y baja) y hasta dónde llega la arena mojada
const d_orilla = (x, t) => 146 + 3.5 * Math.sin(t * 0.6 + x * 0.012) + 1.5 * Math.sin(x * 0.05 + t * 0.25);

const d_mojada = (x) => 151.5 + 1.5 * Math.sin(x * 0.05);

// el color del mar (o de la arena mojada) en (x, y) y en el instante t; base es la arena de la capa fija. Lo usan el
// fondo y playaDelante (el agua que tapa a quien sale del mar), así que pinta exactamente lo mismo
function d_marP(x, y, t, base) {
  const yE = d_orilla(x, t);
  if (y > yE) {
    if (y < yE + 1.2) return DC.espuma;
    if (y < d_mojada(x)) { let c = d_mezcla(base, DC.arenaMS, 0.42); if (Math.abs(x - D_SOL_P[0]) < 9 && h(x >> 1, y, Math.floor(t * 3)) < 0.35) c = DC.ciP6; else if (h(x >> 1, y, 961) < 0.08) c = d_mezcla(c, DC.ciP4, 0.4); return c; }
    return base;
  }
  const u = (y - D_HOR_P) / (yE - D_HOR_P);
  if (y <= D_HOR_P + 1) return d_umb(x, y) < 0.5 ? DC.ciP5 : DC.ciP4;
  let i = 0; while (i + 2 < D_MAR_P.length && u >= D_MAR_P[i + 1][0]) i++;
  const [u0, c0] = D_MAR_P[i], [u1, c1] = D_MAR_P[i + 1], p = (u - u0) / (u1 - u0);
  let c = d_umb(x, y) < p ? c1 : c0;
  // las olas de fondo: crestas claras y senos oscuros que vienen hacia la orilla
  const s = Math.sin(Math.pow(y - D_HOR_P, 1.25) * 0.8 - t * 1.8 + h(x >> 4, y >> 1, 962) * 0.9);
  if (s > 0.93) c = u < 0.3 ? DC.ciP4 : d_mezcla(c, DC.maP7, 0.5); else if (s < -0.95 && u > 0.2) c = d_mezcla(c, DC.maP1, 0.35);
  // el camino del sol: destellos que bailan
  const w = 1.5 + u * 34, dx = Math.abs(x - D_SOL_P[0]);
  if (dx < w && u < 0.86) { const q = 1 - dx / w, v = Math.sin(x * 1.7 + t * 5 + y * 2.3) * 0.5 + h(x >> 1, y, Math.floor(t * 6 + x * 0.1)) * 0.8; if (v > 1.15 - q * 0.45) c = DC.solPL; else if (v > 0.8 - q * 0.4) c = u < 0.4 ? DC.ciP6 : DC.ciP5; }
  // dos rompientes que avanzan hacia la orilla y se deshacen en espuma
  for (let k = 0; k < 2; k++) { const pp = (t / 7 + k * 0.5) % 1, yb = 110 + pp * (yE - 116) + Math.sin(x * 0.03 + k * 2) * 2, th = 1 + pp * 2.6;
    if (pp > 0.95) continue;
    if (y > yb - th - 1 && y <= yb) c = d_umb(x, y) < 0.6 ? DC.maP6 : DC.maP7;
    else if (y > yb && y <= yb + th) c = h(x >> 1, y, Math.floor(t * 8)) > 0.22 - pp * 0.15 ? DC.espuma : DC.espumaS; }
  // el agua que sube por la arena: transparente, con el encaje de espuma en el borde
  if (yE - y < 1.6) return DC.espuma;
  if (yE - y < 3.4 && h(x, y, Math.floor(t * 5)) < 0.4) return DC.espumaS;
  if (y >= 140 && yE - y < 6) return d_umb(x, y) < 0.5 ? d_mezcla(base, DC.maP6, 0.45) : c;
  return c;
}

function d_playaFijo() {
  const R = D_R, info = {};
  R.rect(0, 0, 319, D_HOR_P - 1, D_CIE); R.rect(0, D_HOR_P, 319, 139, D_AGU); R.rect(0, 140, 319, 179, D_SUE);
  // el cabo de la izquierda: selva a contraluz con el canto encendido y unas ruinas escalonadas nuestras
  const pH = (x) => 70 + x * 0.15 + 2.5 * Math.abs(Math.sin(x * 0.22)) + 1.5 * Math.sin(x * 0.61);
  for (let x = 0; x < 112; x++) { const top = Math.round(pH(x)); for (let y = top; y < D_HOR_P + 1; y++) { const d = y - top; R.pset(x, y, d === 0 && (pH(x + 1) >= pH(x - 1) || x > 70) ? DC.selvaL : d < 3 && h(x >> 1, y, 963) < 0.4 ? DC.selva1 : h(x >> 2, y >> 1, 964) < 0.25 ? DC.selva1 : DC.selva0); } }
  for (const [x0, x1, y0, y1] of [[20, 42, 69, 74], [23, 39, 65, 69], [26, 36, 61, 65], [28, 34, 57, 61]]) { R.rect(x0, y0, x1, y1, DC.roca1); R.linea(x0, y0, x1, y0, DC.roca2); R.linea(x1, y0, x1, y1, DC.rocaL); for (let x = x0 + 2; x < x1; x += 3) R.pset(x, y0 + 2, DC.roca0); }
  R.rect(30, 58, 32, 60, DC.roca0); R.linea(30, 69, 32, 61, DC.roca2);
  for (const px of [8, 58, 86]) { const top = Math.round(pH(px)); R.linea(px, top, px + 1, top - 8, DC.selva1); for (const a of [-2.6, -1.9, -1.2, -0.5]) R.linea(px + 1, top - 8, px + 1 + Math.round(Math.cos(a) * 4), top - 8 + Math.round(Math.sin(a) * 2 + 2), DC.selva0); }
  // las rocas de la derecha: bloques de piedra volcánica a contraluz, con su línea de marea, grietas y percebes
  const rocas = [[262, 120, 26, 28, 971], [296, 112, 28, 40, 972], [244, 136, 14, 12, 973], [312, 140, 16, 20, 974]];
  const fondoR = new Int16Array(320).fill(-1);
  const dentro = (x, y) => rocas.some(([cx, cy, rx, ry, sem]) => { if (y > cy + ry * 0.55) return false; const u = (x - cx) / rx, v = (y - cy) / ry; return u * u + (v < 0 ? v * v * (1 + 0.6 * Math.abs(u)) : v * v * 3) + (h(x >> 2, y >> 2, sem) - 0.5) * 0.35 <= 1; });
  for (let y = 60; y < 160; y++) for (let x = 226; x < 320; x++) { if (!dentro(x, y)) continue;
    // facetas: bloques de piedra con su tono (más claros a la izquierda, que mira al sol), grietas en los bordes de los
    // bloques, el canto encendido arriba a la izquierda, la línea de marea con percebes y las algas abajo
    const ax = x * 0.8 + y * 0.6 + h(x >> 3, y >> 3, 970) * 6, ay = y - x * 0.35 + h(x >> 3, y >> 2, 969) * 5, fx = Math.floor(ax / 9), fy = Math.floor(ay / 8), v = h(fx, fy, 976), borde = ax % 9 < 1 || ay % 8 < 1;
    const lado = (x - 226) / 94, rim = !dentro(x - 1, y - 1) || !dentro(x, y - 2);
    let c = v + (0.5 - lado) * 0.5 > 0.6 ? DC.roca2 : v > 0.25 ? DC.roca1 : DC.roca0;
    if (borde && h(fx, fy, 977) < 0.7) c = DC.roca0; if (rim) c = lado < 0.55 ? DC.rocaL : DC.roca2;
    const marea = rocas.some(([cx, cy, rx, ry]) => Math.abs(x - cx) <= rx && y > cy + ry * 0.18 && y <= cy + ry * 0.55);
    if (marea) c = h(x, y, 978) < 0.5 ? DC.alga1 : h(x, y, 979) < 0.5 ? DC.roca0 : DC.bl0;
    R.pset(x, y, c); if (y > fondoR[x]) fondoR[x] = y; }
  info.fondoR = fondoR;
  // la palmera inclinada de la izquierda: el tronco con sus anillos, luz del lado del sol, y los cocos
  const tr = (s) => [18 + 40 * s ** 1.5, 182 - 142 * s];
  for (let s = 0; s <= 1; s += 0.004) { const [x, y] = tr(s), w = 2.6 - s * 0.9, anillo = Math.floor(s * 142) % 4 === 0;
    for (let i = -Math.ceil(w); i <= Math.ceil(w); i++) { if (Math.abs(i) > w) continue; R.pset(Math.round(x + i), Math.round(y), anillo ? DC.tronco0 : i > w * 0.4 ? DC.tronco2 : i < -w * 0.4 ? DC.tronco0 : DC.tronco1); } }
  for (const [x, y] of [[55, 42], [59, 43], [57, 45], [61, 41]]) { R.disco(x, y, 1.8, DC.tronco1); R.pset(x, y - 1, DC.palma2); }
  return {
    cielo: (x, y) => d_rampa(D_CIELO_P, x, y),
    agua: (x, y) => DC.maP3,
    // la arena: rizos del viento, granos claros y oscuros, el calor del sol bajo
    suelo: (x, y) => { const r = Math.sin(x * 0.16 + y * 0.9 + h(x >> 3, y >> 2, 976) * 2.4); const v = h(x >> 1, y, 977); if (r > 0.78) return DC.arena0; if (r > 0.55 && r <= 0.78) return DC.arenaL; return v < 0.18 ? DC.arena1 : v < 0.94 ? DC.arena2 : DC.arena0; },
    despues: (m, B) => {
      // el sol bajo y su halo, solo en el cielo
      const [sx, sy] = D_SOL_P; for (let y = sy - 44; y < D_HOR_P; y++) for (let x = sx - 70; x < sx + 70; x++) { if (y < 0 || x < 0 || x > 319) continue; const i = y * 320 + x; if (m[i] !== 1) continue; const d = Math.hypot((x - sx) / 1.6, y - sy);
        if (Math.hypot(x - sx, y - sy) < 10) B[i] = Math.hypot(x - sx, y - sy) < 7.5 ? DC.solPL : DC.solP; else if (d < 44 && d_umb(x, y) < (1 - d / 44) * 0.95) B[i] = d_mezcla(B[i], DC.ciP7, 0.5); }
      // huellas que bajan a la orilla, conchas, una estrella de mar, la línea de sargazo, un coco y un tronco a la deriva
      for (let k = 0; k < 14; k++) { const s = k / 13, x = Math.round(98 + s * 30 + Math.sin(s * 4) * 6 + (k & 1 ? 3 : 0)), y = Math.round(179 - s * 26); R.rect(x, y, x + 1, y + 1, DC.arena0); R.pset(x, y + 2, DC.arena1); }
      for (let k = 0; k < 18; k++) { const x = Math.round(h(k, 1, 978) * 300 + 6), y = Math.round(156 + h(k, 2, 978) * 22); R.pset(x, y, h(k, 3, 978) < 0.5 ? DC.bl2 : DC.ciP7); R.pset(x + 1, y, DC.bl1); }
      for (const [i, j] of [[0, 0], [-2, -1], [2, -1], [-1, 2], [1, 2], [0, -2], [-1, 0], [1, 0], [0, 1]]) R.pset(228 + i, 172 + j, (i === 0 && j === 0) ? DC.ciP6 : DC.ciP5);
      for (let x = 46; x < 240; x++) if (h(x >> 1, 1, 979) < 0.45) { const y = Math.round(154 + Math.sin(x * 0.07) * 1.2); R.pset(x, y, h(x, 2, 979) < 0.5 ? DC.tronco1 : DC.palma2); if (h(x, 3, 979) < 0.3) R.pset(x, y - 1, DC.tronco0); }
      R.disco(74, 170, 3, DC.tronco1); R.disco(73, 169, 1.6, DC.tronco2); R.pset(75, 171, DC.tronco0);
      // el cayuco varado en la arena (madera pintada de turquesa con franja roja), con su remo y la cuerda a una estaca
      for (let i = 0; i <= 44; i++) { const x = 262 + i, u = (i - 22) / 22, top = Math.round(161 - 2.5 * u ** 4 + i * 0.05), bot = Math.round(167 + 1.5 * (1 - u * u));
        for (let y = top; y <= bot; y++) { const r = y - top; R.pset(x, y, r === 0 ? DC.tronco2 : r === 1 ? DC.cangrejo : r < 4 ? DC.maP5 : r < 6 ? DC.maP4 : DC.maP3); } R.pset(x, bot + 1, DC.arena0); if (i > 2 && i < 42) R.pset(x, bot + 2, DC.arena0); }
      R.linea(268, 160, 268, 163, DC.tronco0); R.linea(296, 160, 296, 163, DC.tronco0); R.linea(270, 158, 292, 164, DC.tronco2); R.rect(290, 163, 294, 165, DC.tronco1);
      R.linea(306, 164, 314, 170, DC.bl0); R.linea(314, 166, 314, 172, DC.tronco0);
      // matas de hierba de playa abajo a la derecha (las mueve playaDelante)
    },
    info,
  };
}

// una hoja de palmera: el nervio que se dobla con su peso y los foliolos a los lados, con el canto encendido arriba
function d_hojaPalma(R, x0, y0, ang, L, t, k) {
  const sw = Math.sin(t * 1.3 + k * 0.7) * 0.06 + Math.sin(t * 2.9 + k) * 0.02;
  let px = x0, py = y0;
  for (let i = 1; i <= L; i++) { const s = i / L, a = ang + sw * s * 2, x = x0 + Math.cos(a) * i, y = y0 + Math.sin(a) * i + s * s * 10, X = Math.round(x), Y = Math.max(23, Math.round(y));
    const lf = Math.round(4 * (1 - s) + 1.4);
    for (let j = 1; j <= lf; j++) { const dy = j + (i % 2); R.pset(X - Math.round(Math.sin(a) * j * 0.3), Math.max(23, Y + dy), j === lf ? DC.palma0 : DC.palma1); if (i % 2 === 0) R.pset(X + Math.round(Math.sin(a) * j * 0.3) + (Math.cos(a) > 0 ? -1 : 1), Math.max(23, Y + dy - 1), DC.palma1); }
    R.pset(X, Y, Math.cos(a) > -0.2 && s < 0.8 ? DC.palmaL : DC.palma2); px = x; py = y; }
}

function d_playa(R, t, o) {
  let info = null; const c = d_fijo(R, 'playa', () => { D_R = R; const r = d_playaFijo(); info = r.info; D_R = null; return r; }); if (info) c.info = info;
  const m = c.m, B = R.buf, b = c.b;
  // el cielo vivo: cirros rosas, nubes encendidas por debajo en tres alturas, pelícanos
  d_cirros(R, t, m, 6, 20, 34, [DC.nuP0, DC.nuP1, DC.nuP2], 981);
  d_nubes(R, t, m, [[72, 50, 0.7, 3, 982, 0.4], [54, 40, 1.5, 3, 983, 0.6], [40, 30, 2.6, 2, 984, 0.75]], [DC.nuP0, DC.nuP1, DC.nuP2], 'bajo');
  for (let k = 0; k < 6; k++) { const x = ((h(k, 1, 985) * 400 + t * 1.2) % 420) - 50, y = 64 + k * 3; if (x > 262 && y < 48) continue; for (let i = 0; i < 26; i++) if (h(i >> 2, k, 986) > 0.3) d_psM(R, m, x + i, y, i % 5 ? DC.nuP2 : DC.nuP3); }
  // el mar y la orilla, vivos (olas, rompientes, resaca, destellos del sol)
  for (let y = D_HOR_P; y < 156; y++) { const f = y * 320; for (let x = 0; x < 320; x++) { const k = m[f + x]; if (k === 2 || k === 3) B[f + x] = d_marP(x, y, t, b[f + x]); } }
  // un velero lejano que cruza el horizonte
  const vx = ((t * 1.6 + 60) % 380) - 30; if (vx > 110 && vx < 240) { const X = Math.round(vx); R.linea(X - 3, 85, X + 3, 85, DC.roca0); R.linea(X, 84, X, 77, DC.roca0); R.poligono([[X + 1, 78], [X + 1, 84], [X + 5, 84]], DC.roca1); R.poligono([[X - 1, 79], [X - 1, 84], [X - 4, 84]], DC.roca1); }
  // la espuma que rodea las rocas y el golpe de mar que salta cada pocos segundos
  const fr = c.info.fondoR; for (let x = 228; x < 320; x++) { const yb = fr[x]; if (yb < 0) continue; for (let j = 1; j <= 2; j++) if (h(x, j, Math.floor(t * 4)) < 0.6) R.pset(x, yb + j, j === 1 ? DC.espuma : DC.espumaS); }
  const ola = (t % 4.6) / 1.2; if (ola < 1) for (let s = 0; s < 22; s++) { const a = h(s, Math.floor(t / 4.6), 987), vx2 = (a - 0.5) * 30, vy = -24 - h(s, 2, 987) * 22, x = 252 + vx2 * ola, y = 108 + vy * ola + 40 * ola * ola; R.pset(Math.round(x), Math.round(y), ola < 0.6 ? DC.espuma : DC.espumaS); if (s % 3 === 0) R.pset(Math.round(x) + 1, Math.round(y), DC.espumaS); }
  // pelícanos en fila que planean (y aletean a ratos)
  for (let k = 0; k < 4; k++) { const x = ((t * 8 + 60) % 460) - 70 - k * 13, y = 50 + k * 3 + Math.round(Math.sin(t * 0.6 + k * 0.5) * 1.5); if (x < -10 || x > 330 || (x > 262 && y < 50)) continue; const X = Math.round(x), al = Math.sin(t * 5 + k) > 0.6 ? -2 : 0;
    R.rect(X, y, X + 4, y + 1, DC.pelicano); R.pset(X + 5, y, DC.pelicano); R.linea(X + 6, y, X + 9, y + 1, DC.nuP0); R.linea(X - 3, y + al, X + 1, y, DC.pelicano); R.linea(X + 2, y, X + 6, y + al, DC.pelicano); R.pset(X - 1, y + 1, DC.pelicano); }
  // la palmera: las hojas se mecen
  for (const [a, L, k] of [[-2.8, 22, 0], [-2.3, 22, 1], [-1.85, 16, 2], [-1.05, 17, 3], [-0.6, 23, 4], [-0.15, 25, 5], [0.35, 22, 6], [0.9, 18, 7], [2.5, 18, 8], [3.05, 22, 9]]) d_hojaPalma(R, 58, 40, a, L, t, k);
  // los correlimos que corren detrás de la resaca y un cangrejo que cruza la arena de lado
  for (let k = 0; k < 3; k++) { const x = Math.round(150 + k * 16 + Math.sin(t * 0.5 + k * 1.3) * 12), y = Math.round(d_orilla(x, t) + 3 + k % 2), p = Math.floor(t * 12 + k) % 2;
    R.rect(x, y - 3, x + 2, y - 2, DC.arenaMS); R.pset(x + 1, y - 2, DC.bl2); R.pset(x + 3, y - 3, DC.arenaMS); R.pset(x + 4, y - 3, DC.roca0); R.pset(x + p, y - 1, DC.roca0); R.pset(x + 2 - p, y - 1, DC.roca0); }
  const cu = (t * 0.07) % 1, cx = Math.round(112 + (cu < 0.5 ? cu * 2 : 2 - cu * 2) * 110), cp = Math.floor(t * 8) % 2;
  R.rect(cx, 171, cx + 4, 172, DC.cangrejo); R.pset(cx + 1, 170, DC.cangrejoS); R.pset(cx + 3, 170, DC.cangrejoS); R.pset(cx - 1, 170 - cp, DC.cangrejo); R.pset(cx + 5, 170 - (1 - cp), DC.cangrejo); for (const i of [0, 2, 4]) R.pset(cx + i + (cp ? 1 : 0) - 0.5, 173, DC.cangrejoS); R.rect(cx - 1, 174, cx + 5, 174, DC.arena0);
  const r = { encuadre: 'playa', camara: 'general', suelo: 156, libre: [60, 260], horizonte: D_HOR_P, sol: D_SOL_P, orilla: 146, salidaY: D_NAMOR_Y };
  if (o.sale != null) r.salida = [Math.round(o.x ?? 160), D_NAMOR_Y];
  return r;
}

// delante de la playa: el agua que tapa a quien sale del mar (o.sale 0–1 en o.x: con 0 está bajo el agua, con 1 solo
// le mojan los pies), con sus anillos y las gotas que le caen; y la arena con un sargazo y una concha en las esquinas
function d_playaDelante(R, t, o) {
  const c = d_cache.get('playa'), r = {};
  if (c && o.sale != null) {
    const s = d_lim(o.sale), x0 = Math.round(o.x ?? 160), yW = Math.round(D_NAMOR_Y - 27 + s * 25), B = R.buf;
    for (let y = yW; y <= D_NAMOR_Y + 1; y++) for (let x = x0 - 3; x <= x0 + 18; x++) { if (x < 0 || x > 319) continue; const i = y * 320 + x, k = c.m[i]; if (k === 2 || k === 3) B[i] = d_marP(x, y, t, c.b[i]); }
    // la línea de agua en el cuerpo y los anillos que se abren
    if (s < 0.98) { for (let x = x0 - 2; x <= x0 + 17; x++) R.pset(x, yW, (x + Math.floor(t * 6)) % 3 ? DC.espuma : DC.maP7);
      for (let k = 0; k < 3; k++) { const a = ((t * 0.7 + k / 3) % 1), rx = 10 + a * 22, ry = 2 + a * 3.5; for (let an = 0; an < Math.PI * 2; an += 0.07) { const X = Math.round(x0 + 7 + Math.cos(an) * rx), Y = Math.round(yW + 1 + Math.sin(an) * ry); if (Math.sin(an) < -0.2 && Math.abs(Math.cos(an)) < 0.5) continue; if (d_umb(X, Y) < 1.15 - a) { R.pset(X, Y, a < 0.55 ? DC.espuma : DC.espumaS); if (a < 0.4) R.pset(X, Y + 1, DC.maP7); } } }
      // la espuma que levanta el cuerpo al salir
      for (let x = x0 - 4; x <= x0 + 19; x++) if (h(x, Math.floor(t * 8), 993) < 0.55) R.pset(x, yW - 1 - (h(x, 2, Math.floor(t * 8)) < 0.3 ? 1 : 0), DC.espuma); }
    // las gotas que le caen al salir
    if (s > 0.15 && s < 1) for (let k = 0; k < 8; k++) { const a = ((t * 1.6 + k * 0.13) % 1), x = x0 + 2 + Math.round(h(k, 1, 991) * 12), y = Math.round(yW - 18 + h(k, 2, 991) * 10 + a * 20); if (y < yW) R.pset(x, y, a < 0.5 ? DC.bl2 : DC.maP7); }
    r.agua = yW; r.salida = [x0, D_NAMOR_Y];
  }
  // las esquinas de delante: sargazo, una concha grande y la huella de la marea
  for (let x = 0; x < 40; x++) if (h(x >> 1, 7, 992) < 0.55) { const y = 178 - Math.round(h(x, 8, 992) * 3), sw = Math.round(Math.sin(t * 1.4 + x * 0.4) * 0.6); R.pset(x + sw, y, DC.tronco1); R.pset(x, y + 1, DC.palma2); }
  for (let k = 0; k < 7; k++) { const x0 = 238 + k * 4, alto = 5 + Math.round(h(k, 1, 994) * 5); for (let s = 0; s < 3; s++) for (let j = 0; j < alto - s; j++) { const sw = Math.sin(t * 1.7 + k + s) * j / alto * 1.5; R.pset(Math.round(x0 + s - 1 + sw + (s - 1) * j * 0.25), 179 - j, j > alto - s - 3 ? DC.palmaL : (j & 1) ? DC.palma2 : DC.palma1); } }
  R.poligono([[292, 176], [300, 170], [308, 176]], DC.ciP7); for (let i = 0; i < 4; i++) R.linea(300, 171, 293 + i * 5, 176, DC.ciP5); R.linea(292, 177, 308, 177, DC.arena0);
  return r;
}

const D_SOL_T = [150, 40], D_PIR = 166;

// la greca escalonada (relieve geométrico maya, sin glifos): un motivo de 8 × 4 que se repite en las bandas de piedra
const D_GRECA = ['########', '#......#', '#.####.#', '#.#..#..'];

function d_greca(R, x0, x1, y0, cF, cR) {
  for (let y = 0; y < 4; y++) for (let x = x0; x <= x1; x++) { const g = D_GRECA[y][((x - x0) % 8 + 8) % 8]; R.pset(x, y0 + y, g === '#' ? cR : cF); }
}

// un basamento escalonado: cuerpos en talud con su tablero de greca, luz a la izquierda (el sol azul) y sombra a la derecha
function d_basamento(R, cx, base, hw0, paso, alto, n, cols) {
  const [c0, c1, c2, c3, c4] = cols;
  for (let k = 0; k < n; k++) { const yb = base - alto * k, yt = yb - alto, hw = hw0 - paso * k;
    for (let y = yt; y < yb; y++) { const tablero = y < yt + 4, inset = tablero ? 2 : Math.round((y - yt - 4) * 0.35), x0 = cx - hw + inset, x1 = cx + hw - inset;
      for (let x = x0; x <= x1; x++) { const u = (x - x0) / (x1 - x0), blk = ((x + (Math.floor(y / 3) & 1) * 4) % 8 === 0) || y % 3 === 0;
        let c = u < 0.12 ? c4 : u > 0.86 ? c1 : u > 0.7 ? c2 : c3; if (blk && !tablero) c = d_mezcla(c, c0, 0.5); if (h(x, y, 1001) < 0.05) c = c1; R.pset(x, y, c); } }
    d_greca(R, cx - hw + 3, cx + hw - 3, yt, c3, c1);
    R.linea(cx - hw + 2, yt, cx + hw - 2, yt, c4); R.pset(cx - hw + 2, yt, DC.oroM1); R.pset(cx + hw - 2, yt, DC.oroM1);
    // incrustaciones de jade en el tablero
    for (let x = cx - hw + 10; x < cx + hw - 8; x += 16) { R.rect(x, yt + 1, x + 1, yt + 2, DC.jade1); R.pset(x, yt + 1, DC.jade2); } }
}

function d_talokanFijo() {
  const R = D_R;
  R.rect(0, 0, 319, 147, D_CIE); R.rect(0, 147, 319, 179, D_SUE);
  // 1 · la ciudad lejana, en la bruma azul: pirámides y torres escalonadas con luces
  const lejos = (cx, base, hw, n, paso, alto, c, cL) => { for (let k = 0; k < n; k++) { const yb = base - k * alto, w = hw - k * paso; R.rect(cx - w, yb - alto, cx + w, yb - 1, c); R.linea(cx - w, yb - alto, cx + w, yb - alto, cL); if (k === n - 1) { R.rect(cx - 3, yb - alto - 6, cx + 3, yb - alto - 1, c); R.rect(cx - 1, yb - alto - 4, cx + 1, yb - alto - 1, DC.ag4); } } };
  lejos(40, 128, 34, 5, 5, 8, DC.lj0, DC.lj1); lejos(124, 122, 20, 4, 4, 6, DC.lj0, DC.lj1); lejos(282, 124, 30, 5, 5, 7, DC.lj0, DC.lj1); lejos(222, 120, 16, 3, 4, 7, DC.lj0, DC.lj1);
  for (const [x, y] of [[30, 112], [52, 108], [120, 110], [276, 110], [290, 104], [218, 108], [44, 98]]) R.pset(x, y, DC.brillo);
  lejos(14, 138, 22, 3, 6, 7, DC.lj1, DC.lj2); lejos(250, 140, 26, 3, 6, 7, DC.lj1, DC.lj2); lejos(96, 140, 14, 2, 5, 8, DC.lj1, DC.lj2);
  // 2 · el palacio de la izquierda: plataforma con escalones, pilares cuadrados, friso de greca y crestería calada
  const P = [DC.pl0, DC.pl1, DC.pl2, DC.pl3, DC.pl4];
  d_basamento(R, 46, 147, 44, 4, 7, 2, P);
  R.rect(10, 104, 82, 133, DC.pl1);
  for (let x = 12; x <= 78; x += 11) { R.rect(x, 110, x + 5, 133, DC.pl3); R.linea(x, 110, x, 133, DC.pl4); R.linea(x + 5, 110, x + 5, 133, DC.pl1); R.rect(x - 1, 109, x + 6, 110, DC.pl4); }
  for (let x = 18; x <= 72; x += 11) for (let y = 112; y <= 133; y++) for (let i = 0; i < 5; i++) R.pset(x + i, y, d_umb(x + i, y) < 0.3 + (y - 112) * 0.02 ? DC.jade0 : DC.lj0);
  R.rect(8, 98, 84, 108, DC.pl2); d_greca(R, 10, 82, 101, DC.pl2, DC.pl0); R.linea(8, 98, 84, 98, DC.pl4); R.linea(8, 108, 84, 108, DC.pl1); R.linea(8, 99, 84, 99, DC.oroM1);
  for (let x = 14; x <= 78; x += 8) { R.rect(x, 88, x + 5, 97, DC.pl2); R.rect(x + 2, 90, x + 3, 94, DC.ag3); R.pset(x, 88, DC.pl4); }
  // 3 · la torre de la derecha: cuerpos escalonados y un templo con su arco falso (por aproximación de hiladas)
  d_basamento(R, 278, 147, 38, 6, 13, 4, P);
  R.rect(262, 66, 294, 95, DC.pl2); for (let y = 66; y <= 95; y++) { R.pset(262, y, DC.pl4); R.pset(294, y, DC.pl0); R.pset(293, y, DC.pl1); }
  for (let y = 0; y < 22; y++) { const w = y < 10 ? 2 + y * 0.6 : 8; for (let x = Math.round(278 - w); x <= Math.round(278 + w); x++) R.pset(x, 95 - 21 + y, DC.lj0); }
  R.rect(260, 62, 296, 66, DC.pl3); d_greca(R, 262, 294, 62, DC.pl3, DC.pl1); R.linea(260, 61, 296, 61, DC.oroM1);
  // 4 · la gran pirámide del centro: seis cuerpos, la escalinata con alfardas doradas, las cabezas de serpiente
  //     geométricas al pie y el templo de arriba con su puerta de luz y la crestería
  d_basamento(R, D_PIR, 147, 76, 9, 11, 6, P);
  for (let y = 81; y < 147; y++) { const w = 12; for (let x = D_PIR - w; x <= D_PIR + w; x++) { const esc = (y % 2 === 0); R.pset(x, y, x <= D_PIR - w + 1 || x >= D_PIR + w - 1 ? (x === D_PIR - w || x === D_PIR + w ? DC.oroM0 : DC.oroM1) : esc ? DC.pl4 : x > D_PIR + 5 ? DC.pl2 : DC.pl3); } }
  for (const sx of [D_PIR - 16, D_PIR + 12]) { R.rect(sx, 138, sx + 4, 146, DC.pl3); R.rect(sx - 1, 136, sx + 5, 138, DC.pl4); R.pset(sx + 1, 140, DC.jade2); R.pset(sx + 3, 140, DC.jade2); R.linea(sx, 144, sx + 4, 144, DC.pl1); R.pset(sx + 2, 146, DC.oroM1); }
  R.rect(D_PIR - 18, 62, D_PIR + 18, 81, DC.pl2); R.linea(D_PIR - 18, 62, D_PIR - 18, 81, DC.pl4); R.linea(D_PIR + 18, 62, D_PIR + 18, 81, DC.pl0);
  R.rect(D_PIR - 20, 59, D_PIR + 20, 62, DC.pl3); d_greca(R, D_PIR - 18, D_PIR + 18, 59, DC.pl3, DC.pl1); R.linea(D_PIR - 20, 58, D_PIR + 20, 58, DC.oroM1);
  for (let x = D_PIR - 12; x <= D_PIR + 12; x += 6) { R.rect(x, 48, x + 3, 57, DC.pl2); R.rect(x + 1, 50, x + 2, 54, DC.ag4); R.pset(x, 48, DC.pl4); } R.linea(D_PIR - 12, 47, D_PIR + 15, 47, DC.pl4);
  for (const dx of [-14, 10]) { R.rect(D_PIR + dx, 66, D_PIR + dx + 3, 69, DC.jade1); R.pset(D_PIR + dx + 1, 67, DC.jade2); }
  // 5 · las farolas de luz viva (postes de piedra con un orbe) y los corales al pie de los edificios
  for (const x of [100, 232]) { R.rect(x - 1, 126, x + 1, 146, DC.pl2); R.pset(x - 1, 126, DC.pl4); R.rect(x - 3, 124, x + 3, 125, DC.oroM1); }
  const coral = (x, y, n, c) => { for (let k = 0; k < n; k++) { let px = x, py = y; const a0 = -Math.PI / 2 + (h(k, x, 1002) - 0.5) * 1.6; for (let i = 0; i < 6 + k % 3; i++) { px += Math.cos(a0 + Math.sin(i) * 0.4); py += Math.sin(a0) * 1; R.pset(Math.round(px), Math.round(py), i > 5 ? d_mezcla(c, DC.bl2, 0.3) : c); } } };
  coral(88, 147, 5, DC.coral1); coral(244, 147, 6, DC.coral2); coral(126, 147, 3, DC.coral0); coral(210, 147, 4, DC.coral1);
  return {
    cielo: (x, y) => d_rampa([[0, DC.ag5], [18, DC.ag4], [44, DC.ag3], [80, DC.ag2], [118, DC.ag1], [147, DC.ag1]], x, y),
    // la plaza: losas grandes en perspectiva, juntas, arena acumulada en los bordes, conchas
    suelo: (x, y) => { const z = y - 118, v = 300 / z, u = (x - D_PIR) / z * 6; const fy = v / 3 - Math.floor(v / 3), fx = u - Math.floor(u);
      if (y < 150) return y === 147 ? DC.pl4 : DC.pl3;
      if (fy < 0.07 || fx < 0.04 * (z / 30)) return DC.lj1; const a = h(Math.floor(u), Math.floor(v / 3), 1003), arena = h(x >> 2, y >> 1, 1004) < 0.12 + (fy > 0.75 ? 0.3 : 0);
      return arena ? (d_umb(x, y) < 0.5 ? DC.pl4 : DC.pl5) : a < 0.3 ? DC.pl1 : a < 0.75 ? DC.pl2 : DC.pl3; },
    despues: (m, B) => {
      // el sol azul de la bóveda: el disco y su halo, solo en el agua libre
      const [sx, sy] = D_SOL_T; for (let y = sy - 26; y < sy + 26; y++) for (let x = sx - 32; x < sx + 32; x++) { if (y < 15) continue; const i = y * 320 + x, d = Math.hypot(x - sx, y - sy); if (m[i] !== 1) continue; if (d < 8) B[i] = d < 5 ? DC.sol2 : DC.sol1; else if (d < 26 && d_umb(x, y) < (1 - d / 26) * 0.95) B[i] = d_mezcla(B[i], DC.sol0, 0.5); }
      // la banda de greca al borde de la plaza y conchas en las losas
      for (let x = 0; x < 320; x++) for (let y = 148; y < 151; y++) { const i = y * 320 + x; if (m[i] === 3) B[i] = D_GRECA[y - 148 + 1][x % 8] === '#' ? DC.pl1 : DC.pl3; }
      for (let k = 0; k < 14; k++) { const x = Math.round(h(k, 1, 1005) * 310 + 5), y = Math.round(156 + h(k, 2, 1005) * 22); B[y * 320 + x] = DC.pez1; B[y * 320 + x + 1] = DC.coral1; }
    },
  };
}

// el ángulo de cada píxel visto desde el sol (para los rayos de luz), calculado una vez
let D_ANG = null;

function d_talokan(R, t, o) {
  const c = d_fijo(R, 'talokan', () => { D_R = R; const r = d_talokanFijo(); D_R = null; return r; }), m = c.m, B = R.buf;
  if (!D_ANG) { D_ANG = new Float32Array(57600); for (let i = 0; i < 57600; i++) D_ANG[i] = Math.atan2((i % 320) - D_SOL_T[0], ((i / 320) | 0) - D_SOL_T[1] + 60); }
  // 1 · lejos, en el agua libre: un banco de peces azules y una manta que planea
  for (let k = 0; k < 26; k++) { const a = t * 0.25 + k * 0.11, x = 60 + Math.sin(a) * 50 + Math.sin(k * 1.7) * 6, y = 80 + Math.sin(a * 2) * 8 + Math.cos(k * 2.3) * 4; d_psM(R, m, x, y, DC.ag5); d_psM(R, m, x + (Math.cos(a) > 0 ? 1 : -1), y, DC.ag6); }
  const mx = 340 - ((t * 6) % 420), my = 70 + Math.sin(t * 0.4) * 3, ala = Math.sin(t * 1.6) * 2;
  for (let i = -9; i <= 9; i++) { const yy = my + Math.abs(i) * 0.25 - (Math.abs(i) > 4 ? ala * (Math.abs(i) - 4) / 5 : 0); for (let j = 0; j < 3 - Math.abs(i) / 5; j++) d_psM(R, m, mx + i, yy + j, DC.lj0); } for (let i = 0; i < 6; i++) d_psM(R, m, mx + 9 + i, my + 1, DC.lj0);
  // 2 · el suelo de la plaza con las cáusticas de la luz que se mueven
  for (let y = 147; y < 180; y++) { const f = y * 320; for (let x = 0; x < 320; x++) { if (m[f + x] !== 3) continue; const v = Math.sin(x * 0.21 + Math.sin(y * 0.33 + t * 1.1) * 2.2 + t * 0.7) + Math.sin(y * 0.47 - x * 0.08 + Math.sin(x * 0.13 - t * 0.9) * 2); if (v > 1.45) B[f + x] = d_mezcla(c.b[f + x], DC.sol1, 0.4); else if (v > 1.15) B[f + x] = d_mezcla(c.b[f + x], DC.sol0, 0.22); } }
  // 3 · los rayos de luz que bajan del sol azul, en abanico, y tiemblan (una pasada)
  for (let i = 32 * 320; i < 170 * 320; i++) { const a = D_ANG[i], y = (i / 320) | 0, v = Math.sin(a * 17 + Math.sin(t * 0.45 + a * 3) * 1.2) * Math.sin(a * 7 - t * 0.3); if (v < 0.55) continue; const f = (v - 0.55) * 2.2 * (1 - (y - 32) / 150); if (d_umb(i % 320, y) < f) B[i] = d_mezcla(B[i], DC.rayo, 0.28); }
  // 4 · la puerta del templo y los orbes de las farolas, que laten
  const lat = 0.5 + 0.5 * Math.sin(t * 2.2);
  for (let y = 66; y <= 81; y++) for (let x = D_PIR - 5; x <= D_PIR + 5; x++) { const arco = y < 70 && Math.abs(x - D_PIR) > (y - 66) + 1; if (arco) continue; B[y * 320 + x] = d_umb(x, y) < 0.4 + lat * 0.4 - (y - 66) * 0.02 ? DC.sol2 : DC.sol0; }
  for (const x of [100, 232]) { R.disco(x, 120, 3.2, DC.sol0); R.disco(x - 1, 119, 1.6, DC.sol2); for (let y = 108; y < 134; y++) for (let xx = x - 13; xx < x + 13; xx++) { const d = Math.hypot(xx - x, y - 120); if (d > 4 && d < 13 && d_umb(xx, y) < 0.32 * (1 - d / 13) * (0.6 + lat * 0.6)) B[y * 320 + xx] = d_mezcla(B[y * 320 + xx], DC.brillo, 0.45); } }
  // 5 · algas de los lados que se mecen (detrás de los personajes)
  for (const [x0, n, alto] of [[4, 4, 46], [300, 4, 50], [118, 2, 22], [216, 2, 26]]) for (let k = 0; k < n; k++) { const bx = x0 + k * 3; for (let j = 0; j < alto - k * 4; j++) { const s = j / alto, x = Math.round(bx + Math.sin(t * 1.2 + j * 0.12 + k) * 3 * s), y = 147 - j; R.pset(x, y, s > 0.85 ? DC.alga3 : (j + k) % 4 === 0 ? DC.alga2 : DC.alga1); if (j % 5 === 2) R.pset(x + (k % 2 ? 1 : -1), y, DC.alga2); } }
  // 6 · gente de Talokan que nada a media agua (piel azul, ropa de jade y oro), con sus patadas
  for (let k = 0; k < 3; k++) { const dir = k % 2 ? -1 : 1, per = 380, xx = dir > 0 ? ((t * (9 + k * 3) + k * 130) % per) - 30 : per - 30 - ((t * (9 + k * 3) + k * 130) % per), y = Math.round(96 + k * 9 + Math.sin(t * 1.3 + k) * 2), X = Math.round(xx), p = Math.floor(t * 6 + k) % 2;
    if (X > 262 && y < 50) continue; R.rect(Math.min(X, X + dir * 5), y, Math.max(X, X + dir * 5), y + 1, DC.talok); R.pset(X + dir * 6, y, DC.talok); R.pset(X + dir * 7, y, DC.talokS); R.pset(X + dir * 6, y - 1, DC.ma0); R.rect(Math.min(X + dir, X + dir * 3), y + 1, Math.max(X + dir, X + dir * 3), y + 1, DC.jade1); R.pset(X + dir * 2, y, DC.oroM1);
    R.pset(X - dir, y + p, DC.talokS); R.pset(X - dir * 2, y + 1 - p, DC.talokS); R.pset(X + dir * 8, y - 1 + p, DC.talok); }
  // 7 · el banco de peces de cerca, que gira y destella, y dos medusas que laten
  for (let k = 0; k < 22; k++) { const a = t * 0.5 + k * 0.08, x = 210 + Math.cos(a) * 34 + Math.sin(k * 2.1 + t) * 4, y = 74 + Math.sin(a * 1.4) * 12 + Math.cos(k * 1.3) * 3, d = -Math.sin(a) > 0 ? 1 : -1, X = Math.round(x), Y = Math.round(y);
    if (X > 268 && Y < 48) continue; R.pset(X, Y, (k + Math.floor(t * 4)) % 7 === 0 ? DC.pez1 : DC.pez0); R.pset(X + d, Y, DC.pez2); R.pset(X - d, Y, DC.pez0); R.pset(X - d * 2, Y + (Math.floor(t * 8 + k) % 2), DC.pez0); }
  for (const [jx, jy, k] of [[48, 46, 0], [250, 62, 1]]) { const p = 0.5 + 0.5 * Math.sin(t * 2.5 + k * 2), y0 = Math.round(jy - Math.sin(t * 0.6 + k) * 4), w = 4 + Math.round(p);
    for (let i = -w; i <= w; i++) { const top = y0 - Math.round(Math.sqrt(Math.max(0, w * w - i * i)) * 0.8); R.linea(jx + i, top, jx + i, y0, Math.abs(i) === w ? DC.medusaS : DC.medusa); }
    for (let i = -w + 1; i <= w - 1; i += 2) for (let j = 1; j < 8; j++) R.pset(jx + i + Math.round(Math.sin(t * 2 + j * 0.6 + i) * 0.8), y0 + j, j % 2 ? DC.medusa : DC.medusaS); R.pset(jx - 1, y0 - 2, DC.bl2); }
  // 8 · burbujas que suben y la nieve marina que cae despacio
  for (let k = 0; k < 18; k++) { const col = [24, 116, 212, 304, 60][k % 5], a = ((t * 0.18 + k * 0.137) % 1), x = col + Math.sin(t * 2 + k) * 1.5, y = 146 - a * 120; if (x > 268 && y < 48) continue; const r = 0.6 + a * 1.3; if (r > 1.2) { R.anillo(x, y, r, DC.sol1); R.pset(Math.round(x) - 1, Math.round(y) - 1, DC.bl2); } else R.pset(Math.round(x), Math.round(y), DC.sol1); }
  for (let k = 0; k < 40; k++) { const x = (h(k, 1, 1006) * 320 + Math.sin(t * 0.5 + k) * 4 + 320) % 320, y = (h(k, 2, 1006) * 150 + t * (2 + h(k, 3, 1006) * 2)) % 150; if (x > 270 && y < 48) continue; if ((k + Math.floor(t)) % 3) R.pset(Math.round(x), Math.round(y), DC.ag6); }
  return { encuadre: 'playa', camara: 'talokan', suelo: 158, libre: [60, 260], sol: D_SOL_T, piramide: [D_PIR, 147], puertaTemplo: [D_PIR, 74], escalinata: [D_PIR - 12, D_PIR + 12], farolas: [[100, 120], [232, 120]] };
}

// delante de Talokan: algas grandes en las esquinas que se mecen, con burbujas
function d_talokanDelante(R, t, o) {
  for (const [x0, dir] of [[2, 1], [312, -1]]) for (let k = 0; k < 3; k++) { const bx = x0 + k * 5 * dir, alto = 54 - k * 12;
    for (let j = 0; j < alto; j++) { const s = j / alto, x = Math.round(bx + Math.sin(t * 1.1 + j * 0.1 + k * 0.9) * 4 * s + dir * s * 6), y = 180 - j; R.pset(x, y, DC.alga1); R.pset(x + 1, y, s > 0.8 ? DC.alga3 : DC.alga2);
      if (j % 6 === 3) { const l = Math.round(5 * (1 - s) + 2); for (let i = 1; i <= l; i++) R.pset(x + dir * (i + 1), y - Math.round(i * 0.5), i === l ? DC.alga0 : DC.alga2); } } }
  for (let k = 0; k < 6; k++) { const a = ((t * 0.3 + k * 0.19) % 1), x = (k % 2 ? 300 : 14) + Math.sin(t * 2 + k) * 2, y = 176 - a * 70; R.anillo(x, y, 1.2 + a, DC.sol1); }
}

// los colores de la escuela (el aula de roble y papel crema; la sala de maquillaje de ladrillo, cuero y cromo)
const f_ES = pal({
  techo: '#e6dcc4', techoS: '#cfc2a4', papel: '#e2d2a8', papelS: '#cdbb8e', papelL: '#eee2c2', papelD: '#b4a074',
  robleL: '#b07a48', robleV: '#6e4428', robleD: '#3a2414',
  parquet: '#b8804a', parquetS: '#9a6436', parquetL: '#d29c60', parquetJ: '#6a4022',
  pizL: '#3c5c4a', pizS: '#24392d', pizB: '#45634f',
  tiza: '#eef0e6', tizaS: '#a8bca8', tizaAm: '#f0e08a', tizaRosa: '#f4a0b4', tizaAz: '#a0d4f4',
  cortina: '#8a2a2e', cortinaS: '#5a1a1e', cortinaL: '#b0464a',
  hierro: '#3a3a46', hierroL: '#6a6a7a',
  alfR: '#8a2e2a', alfRS: '#5e1c1c', alfO: '#d0a456', alfA: '#2e3e72', alfC: '#e8d8b0',
  cielo1: '#5aaaf0', cielo2: '#7ec0f4', cielo3: '#b0dcf6', nube: '#ffffff', nubeS: '#e2ecf6', nubeS2: '#b8cadc',
  cesped: '#6aae44', cespedS: '#4e8e32', cespedL: '#8ccc5a', seto: '#2e6a32', setoL: '#46863e', bosque: '#3a6e4a', bosqueS: '#2a5238',
  piedraM: '#c8bca4', piedraMS: '#a49680', tejado: '#5a5e6e',
  ladrillo: '#dccfb6', ladrilloS: '#c6b698', ladrilloL: '#ece2cc', mortero: '#aa9c84',
  techoM: '#3a3842', techoMS: '#2c2a34', techoML: '#4a4852',
  baldosa: '#e2d8c2', baldosaS: '#c4b9a2', baldosaN: '#6a7670', baldosaNS: '#55605c',
  cuero: '#28242c', cueroL: '#4e4858', cueroS: '#141218',
  cromo: '#c8d0dc', cromoS: '#7a8494', cromoL: '#f4f8fc',
  encimera: '#eeeae2', encimeraS: '#bcb6aa', mueble: '#5e4e5e', muebleS: '#3e323e', muebleL: '#7e6c7e',
  cristal: '#4e5e74', cristalS: '#3a485c', cristalL: '#7a8ca4',
  puerta: '#5a7088', puertaS: '#3e5066', puertaL: '#7a92aa',
  bombilla: '#fff4c4', bombillaL: '#ffffff', bombillaS: '#e8c868', bombillaA: '#7a6a4a',
  porex: '#f2f0ea', porexS: '#c8c4ba', azulPint: '#2e5ac0', azulPintL: '#5a86e8',
});

const f_esPIEL = ['#f0c8a0', '#d8a070', '#a86a44', '#f4d0b0'].map(hex);

const f_esPELO = ['#2a1a10', '#7a4420', '#d8a850', '#a8381a', '#1c1424', '#5a3a2a'].map(hex);

const f_esJERSEY = ['#c83a3a', '#3a6ac8', '#e8b830', '#3a8a4a', '#8a4ac8', '#e8803a', '#4a5a6a', '#2a9a9a'].map(hex);

// un fondo fijo: se pinta una vez en su búfer (por R y por clave) y se copia entero en cada fotograma
const f_esCAPAS = new WeakMap();

function f_esFijo(R, clave, dibuja) {
  let m = f_esCAPAS.get(R); if (!m) f_esCAPAS.set(R, (m = {}));
  if (!m[clave]) { const b = R.nuevo(), prev = R.usar(b); dibuja(); R.usar(prev); m[clave] = b; }
  R.copiar(m[clave]);
}

// mezcla dos colores: a = 0 deja c, a = 1 da d
function f_esMezcla(c, d, a) {
  const r = c & 255, g = (c >> 8) & 255, b = (c >> 16) & 255;
  return (0xff000000 | (Math.round(b + (((d >> 16) & 255) - b) * a) << 16) | (Math.round(g + (((d >> 8) & 255) - g) * a) << 8) | Math.round(r + ((d & 255) - r) * a)) >>> 0;
}

// aclara (o tiñe) el píxel que ya hay hacia el color d en la proporción m
function f_esTine(R, x, y, d, m) { if (x < 0 || x > 319 || y < 0 || y > 179) return; R.pset(x, y, f_esMezcla(R.pget(x, y), d, m)); }

// la matriz de Bayer de 4 × 4 (0–1) para las tramas
const f_esB4 = (x, y) => [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5][(y & 3) * 4 + (x & 3)] / 16;

// un cuarterón de madera en relieve: bisel con luz arriba y a la izquierda y sombra abajo y a la derecha, el campo y dos vetas
function f_esCuarteron(R, x0, y0, x1, y1, base, luz, sombra, veta, k = 0) {
  R.rect(x0, y0, x1, y1, sombra); R.rect(x0, y0, x1 - 1, y1 - 1, luz); R.rect(x0 + 1, y0 + 1, x1 - 1, y1 - 1, base);
  if (x1 - x0 < 6 || y1 - y0 < 5) return;
  for (let i = 0; i < 2; i++) { const vx = x0 + 3 + Math.floor(h(k, i, 120) * (x1 - x0 - 6));
    for (let y = y0 + 2; y < y1 - 1; y++) if (h(vx, y, 121 + i) > 0.1) R.pset(Math.min(x1 - 2, Math.max(x0 + 2, vx + Math.round(Math.sin(y * 0.3 + k * 1.7 + i * 2) * 1.2))), y, veta); }
}

// un trazo de tiza con su grano (g: el grueso)
function f_esTiza(R, x0, y0, x1, y1, c, g = 1, k = 0) {
  const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0)));
  for (let i = 0; i <= n; i++) { const x = Math.round(x0 + (x1 - x0) * i / n), y = Math.round(y0 + (y1 - y0) * i / n); for (let a = 0; a < g; a++) for (let b = 0; b < g; b++) if (h(x + a, y + b, 130 + k) < 0.82) R.pset(x + a, y + b, c); }
}

// una elipse de tiza girada (ang, radianes); u (0–1) la deja a medio dibujar
function f_esElipseTiza(R, cx, cy, rx, ry, ang, c, g = 1, k = 0, u = 1) {
  const n = Math.round((rx + ry) * 3), ca = Math.cos(ang), sa = Math.sin(ang);
  for (let i = 0; i <= n * u; i++) { const a = i / n * Math.PI * 2, ex = Math.cos(a) * rx, ey = Math.sin(a) * ry, x = Math.round(cx + ex * ca - ey * sa), y = Math.round(cy + ex * sa + ey * ca);
    for (let q = 0; q < g; q++) if (h(x + q, y, 140 + k) < 0.84) R.pset(x + q, y, c); }
}

// las cifras de 3 × 5 (de tiza o del reloj): s es el tamaño de cada punto
const f_esCIFRAS = { 0: ['###', '#.#', '#.#', '#.#', '###'], 1: ['.#.', '##.', '.#.', '.#.', '###'], 2: ['##.', '..#', '.#.', '#..', '###'], 3: ['##.', '..#', '.#.', '..#', '##.'], 6: ['.##', '#..', '###', '#.#', '###'], 9: ['###', '#.#', '###', '..#', '##.'] };

function f_esCifra(R, n, x, y, c, s = 1, k = -1) {
  String(n).split('').forEach((d, j) => { const g = f_esCIFRAS[d]; if (!g) return; g.forEach((f, fy) => { for (let fx = 0; fx < 3; fx++) if (f[fx] === '#') for (let a = 0; a < s; a++) for (let b = 0; b < s; b++) if (k < 0 || h(x + fx * s + a, y + fy * s + b, 150 + k) < 0.85) R.pset(x + j * 4 * s + fx * s + a, y + fy * s + b, c); }); });
}

// una nube de tres tonos (sombra abajo, cuerpo y luz arriba) con su base plana; la recorta R.recorte
function f_esNube(R, cx, cy, w) {
  const B = [[0, 0, 0.3], [-0.3, 0.06, 0.22], [0.3, 0.05, 0.24], [-0.1, -0.12, 0.24], [0.14, -0.08, 0.2]];
  for (const [dx, dy, r] of B) R.disco(cx + dx * w, cy + dy * w + 1, r * w, f_ES.nubeS2);
  for (const [dx, dy, r] of B) R.disco(cx + dx * w, cy + dy * w, r * w, f_ES.nubeS);
  for (const [dx, dy, r] of B) R.disco(cx + dx * w - 1, cy + dy * w - 1.5, r * w * 0.78, f_ES.nube);
}

// el parquet en perspectiva (fuga en vx, vy) entre y0 y y1: tablas que convergen, juntas al tresbolillo, vetas y el brillo
// del encerado más claro cerca de la pared; claro: [x, ancho] de los reflejos de las ventanas
function f_esParquet(R, y0, y1, vx, vy, claros = []) {
  const P = f_ES;
  for (let y = y0; y <= y1; y++) { const d = y - vy, z = 900 / d, zz = 900 / (d + 1);
    for (let x = 0; x < 320; x++) {
      const u = (x - vx) / d * 9, tb = Math.floor(u), tbA = Math.floor((x - 1 - vx) / d * 9), off = h(tb, 3, 70) * 3, L = 2.4;
      const seg = Math.floor((z + off) / L), seg2 = Math.floor((zz + off) / L);
      let c;
      if (tb !== tbA) c = P.parquetJ;
      else if (seg !== seg2) c = P.parquetS;
      else { const v = h(tb, seg, 71); c = v < 0.3 ? P.parquetS : v > 0.8 ? P.parquetL : P.parquet;
        if (h(Math.floor(u * 6), Math.floor(z * 3), 72) < 0.12) c = c === P.parquetL ? P.parquet : P.parquetS;   // vetas a lo largo de la tabla
        for (const [cx, w] of claros) { const dx = Math.abs(x - cx - (y - y0) * 0.25); if (dx < w && f_esB4(x, y) < 0.55 - dx / w * 0.5) c = c === P.parquetS ? P.parquet : P.parquetL; } }
      if (y < y0 + 3 && f_esB4(x, y) < 0.5) c = f_esMezcla(c, P.robleD, 0.35);   // la sombra de la pared
      R.pset(x, y, c);
    } }
}

// el papel pintado crema: rayas verticales y rombos pequeños, con el envejecido y la sombra de arriba
function f_esPapel(R, x0, y0, x1, y1) {
  const P = f_ES;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const mx = ((x % 12) + 12) % 12, my = ((y % 14) + 14) % 14;
    let c = mx === 0 ? P.papelS : mx === 1 ? P.papelL : P.papel;
    const rx = Math.abs(mx - 6), ry = Math.abs(my - 7); if (rx + ry === 2) c = P.papelS; else if (rx + ry === 0) c = P.papelD;
    if (h(x >> 1, y >> 1, 73) < 0.06) c = f_esMezcla(c, P.papelD, 0.4);
    if (y < y0 + 6 && f_esB4(x, y) < (y0 + 6 - y) / 8) c = f_esMezcla(c, P.papelD, 0.5);
    R.pset(x, y, c);
  }
}

function f_esAulaFijo(R) {
  const { rect, pset, linea, disco, poligono } = R, P = f_ES, K = C.k;
  // el techo y la cornisa de dentículos (tranquilos: debajo va la barra del año)
  for (let y = 0; y <= 9; y++) for (let x = 0; x < 320; x++) pset(x, y, h(x, y, 74) < 0.07 ? P.techoS : f_esB4(x, y) < y / 30 ? P.techoS : P.techo);
  rect(0, 10, 319, 10, P.robleD); rect(0, 11, 319, 12, C.roble); for (let x = 0; x < 320; x += 4) { pset(x, 12, C.robleS); pset(x + 1, 11, P.robleL); } rect(0, 13, 319, 13, C.robleS);
  f_esPapel(R, 0, 14, 319, 94);
  // la moldura del friso, los cuarterones de roble y el rodapié
  rect(0, 95, 319, 95, P.robleD); rect(0, 96, 319, 96, P.robleL); rect(0, 97, 319, 97, C.roble); rect(0, 98, 319, 98, C.robleS);
  rect(0, 99, 319, 127, C.roble); for (let x = 0; x < 320; x++) if (h(x, 1, 75) < 0.3) for (let y = 99; y < 127; y++) if (h(x, y >> 2, 76) < 0.5) pset(x, y, P.robleV);
  for (let k = 0; k < 11; k++) { const a = 2 + k * 29; f_esCuarteron(R, a, 102, a + 25, 124, C.roble, P.robleL, C.robleS, P.robleV, k); }
  rect(0, 125, 319, 125, P.robleL); rect(0, 126, 319, 128, C.robleS); rect(0, 129, 319, 129, P.robleD);
  // el parquet y la alfombra persa
  f_esParquet(R, 130, 179, 160, 40, [[40, 22], [262, 16]]);
  const alf = [[110, 135], [210, 135], [234, 170], [86, 170]];
  poligono(alf, (x, y) => { const v = (y - 135) / 35, xa = lerp(110, 86, v), xb = lerp(210, 234, v), ux = (x - xa) / (xb - xa), b = Math.min(ux, 1 - ux, v * 0.8, (1 - v) * 0.8);
    if (b < 0.02) return P.alfRS; if (b < 0.07) return (Math.floor(ux * 40) + Math.floor(v * 10)) % 2 ? P.alfO : P.alfR; if (b < 0.09) return P.alfC;
    const dx = Math.abs(ux - 0.5) * 2, dy = Math.abs(v - 0.5) * 2; if (dx + dy < 0.55) return dx + dy < 0.2 ? P.alfO : (dx + dy) % 0.2 < 0.08 ? P.alfC : P.alfA;
    return h(Math.floor(ux * 30), Math.floor(v * 12), 77) < 0.25 ? P.alfRS : (Math.floor(ux * 30) + Math.floor(v * 12)) % 5 === 0 ? P.alfO : P.alfR; });
  for (let x = 86; x <= 234; x += 3) { pset(x, 171, P.alfC); pset(x + 1, 172, P.alfC); }
  // la sombra de la pared en el suelo bajo la mesa y la estantería
  for (let y = 130; y < 140; y++) for (let x = 190; x < 320; x++) if (f_esB4(x, y) < 0.3 - (y - 130) * 0.03) pset(x, y, P.parquetJ);
  // el radiador de hierro bajo el ventanal A
  rect(9, 103, 45, 125, K); for (let x = 10; x < 45; x += 4) { rect(x, 104, x + 2, 124, P.hierro); pset(x, 104, P.hierroL); rect(x, 105, x, 123, P.hierroL); }
  rect(10, 122, 44, 124, P.hierro); rect(46, 118, 49, 120, P.hierro); disco(48, 115, 2, C.rojoS); pset(47, 114, C.rojo);
  // la pizarra: el estuche del mapa enrollado, el marco de roble, la superficie con sus borrones y la repisa
  rect(100, 21, 220, 25, K); rect(101, 22, 219, 24, C.metalS); rect(101, 22, 219, 22, C.metalL); disco(103, 23, 2, C.metalD); disco(217, 23, 2, C.metalD);
  rect(96, 28, 224, 94, K); rect(97, 29, 223, 93, C.roble); rect(97, 29, 223, 29, P.robleL); rect(97, 29, 97, 93, P.robleL); rect(223, 30, 223, 93, C.robleS);
  rect(99, 31, 221, 89, K); f_esSuperficie(R, 100, 32, 220, 89);
  rect(96, 90, 224, 94, K); rect(97, 90, 223, 91, P.robleL); rect(97, 92, 223, 93, C.robleS);
  for (let x = 100; x < 221; x++) if (h(x, 90, 78) < 0.25) pset(x, 90, P.tizaS);
  [[108, P.tiza], [113, P.tizaAm], [117, P.tiza], [196, P.tizaRosa]].forEach(([x, c]) => { rect(x, 89, x + 3, 89, c); pset(x + 3, 89, P.tizaS); });
  rect(204, 87, 214, 90, K); rect(205, 87, 213, 88, C.madera); rect(205, 89, 213, 89, P.tizaS);
  // el tirador del mapa
  linea(160, 26, 160, 30, K); disco(160, 31, 1.5, C.metalL);
  // el póster: marco, paspartú, el azul de fondo, la silueta de la cabeza calva de perfil (las ondas, vivas)
  rect(58, 30, 92, 74, K); rect(59, 31, 91, 73, P.robleD); rect(60, 32, 90, 72, P.alfC); rect(62, 34, 88, 70, hex('#34508e'));
  for (let y = 34; y <= 70; y++) for (let x = 62; x <= 88; x++) if (f_esB4(x, y) < (y - 34) / 60) pset(x, y, hex('#4464a8'));
  f_esPerfil(R, 63, 46, hex('#0e1630'), hex('#c8d4ec'));
  rect(62, 66, 88, 70, hex('#14204a')); rect(64, 68, 86, 68, hex('#3a5090'));
  // la mesa del profesor: tablero, faldón de cuarterones y zócalo; la manzana, los libros y el bote de lápices
  rect(190, 107, 236, 111, K); rect(191, 108, 235, 109, P.robleL); rect(191, 110, 235, 110, C.roble);
  rect(192, 112, 234, 133, K); rect(193, 112, 233, 132, C.roble);
  f_esCuarteron(R, 195, 114, 212, 129, C.roble, P.robleL, C.robleS, P.robleV, 31); f_esCuarteron(R, 215, 114, 231, 129, C.roble, P.robleL, C.robleS, P.robleV, 32);
  rect(192, 131, 234, 133, C.robleS); rect(192, 134, 234, 135, P.parquetJ);
  disco(200, 104, 3, K); disco(200, 104, 2.4, C.rojo); pset(199, 103, hex('#f08080')); pset(200, 100, C.maderaS); pset(201, 100, C.verdeL); pset(202, 99, C.verdeL);
  rect(205, 98, 217, 107, K); rect(206, 104, 216, 106, C.azul); rect(206, 104, 216, 104, C.azulL); rect(207, 101, 215, 103, C.verde); rect(207, 101, 215, 101, C.verdeL); rect(206, 99, 214, 100, C.rojoS); rect(206, 99, 214, 99, C.rojo);
  rect(209, 104, 209, 106, C.blanco); rect(210, 101, 210, 103, P.alfC);
  rect(193, 100, 197, 107, K); rect(194, 101, 196, 106, C.metalS); pset(194, 101, C.metalL); linea(194, 99, 193, 95, C.amarillo); linea(196, 99, 197, 96, C.rojo); pset(195, 98, C.azulL); pset(195, 97, C.azulL);
  // la base del globo (el globo, vivo)
  rect(217, 106, 227, 107, K); rect(218, 105, 226, 105, C.oroS); rect(221, 100, 223, 105, C.oroS);
  // la estantería: cornisa, baldas, libros sin letras, el microscopio y la copa
  rect(281, 50, 317, 133, K); rect(282, 51, 316, 132, C.robleS); rect(280, 50, 318, 53, C.roble); rect(280, 50, 318, 50, P.robleL); rect(280, 53, 318, 53, P.robleD);
  for (const y of [72, 92, 112, 130]) { rect(282, y, 316, y + 2, C.roble); rect(282, y, 316, y, P.robleL); }
  const balda = (yb, k0) => { let x = 284; for (let k = 0; x < 314; k++) { const w = 3 + Math.floor(h(k, k0, 79) * 3), al = 12 + Math.floor(h(k, k0, 80) * 6), c = f_esJERSEY[Math.floor(h(k, k0, 81) * 8)];
      if (h(k, k0, 82) < 0.12) { x += 3; continue; } if (x + w > 314) break;
      rect(x, yb - al, x + w - 1, yb - 1, K); rect(x + 1, yb - al + 1, x + w - 2, yb - 1, c); pset(x + 1, yb - al + 1, f_esMezcla(c, C.blanco, 0.4));
      rect(x + 1, yb - al + 3, x + w - 2, yb - al + 3, C.oroS); rect(x + 1, yb - 4, x + w - 2, yb - 4, C.oroS); x += w; } };
  balda(72, 1); balda(112, 3); balda(130, 4);
  // en la balda de en medio: el microscopio y la copa
  rect(286, 90, 296, 91, K); rect(290, 78, 292, 89, K); rect(291, 79, 291, 88, C.metalL); rect(288, 84, 294, 85, K); rect(292, 76, 294, 80, K); pset(293, 77, C.metalL); rect(287, 88, 295, 89, C.metalD);
  disco(306, 80, 4, K); disco(306, 79, 3, C.oro); pset(305, 78, C.oroL); rect(305, 84, 307, 88, C.oroS); rect(302, 89, 310, 91, K); rect(303, 89, 309, 90, C.oroS);
  // los ventanales: el hueco se pinta vivo; aquí, el alféizar con su maceta (A) y sus libros (B)
  for (const [a, b] of [[4, 50], [232, 272]]) { rect(a, 94, b, 97, K); rect(a + 1, 94, b - 1, 95, P.alfC); rect(a + 1, 96, b - 1, 96, P.papelD); }
  rect(36, 88, 42, 93, K); rect(37, 89, 41, 93, C.ladrilloL); rect(37, 89, 41, 89, C.ladrillo); disco(39, 85, 3, C.verde); pset(38, 83, C.rojo); pset(41, 84, C.rojo); pset(39, 82, hex('#f08080'));
  rect(240, 90, 252, 93, K); rect(241, 91, 251, 92, C.ocre); rect(242, 88, 250, 90, K); rect(243, 89, 249, 89, C.azulL);
}

// la superficie de la pizarra (x0–x1 × y0–y1): el verde con su grano, los borrones del borrador en arcos y el polvo de
// tiza que se acumula abajo; los fantasmas de dibujos viejos mal borrados
function f_esSuperficie(R, x0, y0, x1, y1) {
  const P = f_ES;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    let c = h(x, y, 83) < 0.12 ? P.pizS : C.pizarra;
    const bx = (x - x0) / 26, by = (y - y0) / 14, arco = Math.sin(bx * 2.4 + Math.sin(by * 1.3) * 2) * Math.cos(by * 1.7 + bx * 0.6);
    if (arco > 0.55 && f_esB4(x, y) < (arco - 0.5) * 1.6) c = P.pizL;
    if (y > y1 - 6 && f_esB4(x, y) < (y - y1 + 6) / 14) c = P.pizB;
    if (h(x >> 2, y >> 2, 84) < 0.04 && f_esB4(x, y) < 0.4) c = P.pizB;
    R.pset(x, y, c);
  }
}

// la silueta de la cabeza calva de perfil, mirando a la derecha, con la frente, la nariz, los labios, la barbilla, la oreja y
// los hombros ((x, y): la nuca, 8 px por debajo de la coronilla)
function f_esPerfil(R, x, y, c, luz) {
  const F = ['....######....', '..##########..', '.############.', '##############', '###############', '################', '################', '###############.', '################', '##############..', '#############...', '##############..', '#############...', '############....', '.##########.....', '..#######.......', '..#######.......', '.#########......', '############....'];
  F.forEach((f, j) => { for (let i = 0; i < f.length; i++) if (f[i] === '#') R.pset(x + i, y + j - 8, c); });
  for (let j = 0; j < 6; j++) R.pset(x + (j < 2 ? 3 + j : 1), y - 7 + j, luz);   // la luz que perfila la coronilla y la nuca
  R.pset(x + 4, y + 1, luz); R.pset(x + 4, y + 2, luz); R.pset(x + 5, y + 1, luz);   // la oreja
}

function f_esAula(R, t, o) {
  const { rect, pset, linea, disco } = R, P = f_ES, K = C.k;
  f_esFijo(R, 'aula', () => f_esAulaFijo(R));
  // el jardín por los ventanales (todo en coordenadas de pantalla: las dos ventanas ven el mismo paisaje)
  const nubeSombra = 0.5 + 0.5 * Math.sin(t * 0.35);
  f_esVentanal(R, t, 8, 18, 46, 94, 0); f_esVentanal(R, t, 236, 22, 268, 94, 1);
  // los haces de sol, con la cruz del ventanal en el suelo; se apagan un poco cuando pasa una nube
  const m = 0.1 + 0.05 * nubeSombra;
  for (const [a, b, ya, dx] of [[10, 44, 30, 70], [238, 266, 34, 66]]) {
    R.poligono([[a, ya], [b, ya], [b + dx, 179], [a + dx - 4, 179]], (x, y) => f_esMezcla(R.pget(x, y), hex('#fff4d0'), f_esB4(x, y) < 0.5 ? m : m * 0.5));
    // la mancha de luz en el parquet: el ventanal proyectado, con su cruz de sombra
    for (let y = 150; y < 179; y++) { const u = (y - 150) / 29, xa = Math.round(a + dx * 0.72 + u * 16), xb = Math.round(b + dx * 0.72 + u * 26), mid = Math.round((xa + xb) / 2);
      for (let x = xa; x <= xb; x++) { if (x === mid || x === mid + 1 || y === 163 || y === 164) continue; if (x > 84 && x < 236 && y > 134) continue; f_esTine(R, x, y, hex('#ffe8b0'), 0.16 + m); } }
  }
  // motas de polvo en los haces
  for (let i = 0; i < 26; i++) { const k = i % 2, a = k ? 238 : 10, md = (v, q) => ((v % q) + q) % q;
    const y = 40 + md(h(i, 1, 85) * 130 - t * (2 + h(i, 2, 85) * 3), 130), x = a + (y - 34) * 0.5 + md(h(i, 3, 85) * 34 + Math.sin(t * 0.5 + i) * 3, 34);
    if (Math.sin(t * 1.4 + i * 2.3) > -0.2) f_esTine(R, Math.round(x), Math.round(y), C.blanco, 0.7); }
  // las cortinas granates con su galería, que se mecen con el aire de la ventana
  for (const [a, b, k] of [[0, 54, 0], [228, 276, 1]]) {
    for (const [c0, lado] of [[a, -1], [b - 7, 1]]) for (let x = 0; x < 8; x++) for (let y = 15; y < 100; y++) {
      const atado = y > 64 && y < 70, s = Math.round(Math.sin(t * 0.8 + k * 2 + lado) * (y > 70 ? (y - 70) / 14 : 0) * lado), xx = c0 + x + (atado ? -lado * 1 : 0) + s;
      if (y > 70 && (x + Math.floor((y - 70) / 6)) % 9 === 8) continue;
      const pl = (x + (y > 70 ? 0 : 0)) % 3; pset(xx, y, x === 0 || x === 7 ? P.cortinaS : pl === 0 ? P.cortinaL : pl === 1 ? P.cortina : P.cortinaS);
      if (atado) pset(xx, y, y === 67 ? C.oroL : C.oro);
    }
    rect(a - 2, 14, b + 2, 19, K); rect(a - 1, 15, b + 1, 18, P.cortina); rect(a - 1, 15, b + 1, 15, P.cortinaL); for (let x = a; x <= b; x += 2) pset(x, 18, C.oro);
  }
  // el globo terráqueo que gira
  f_esGlobo(R, 222, 99, 6, t);
  // las ondas del póster
  if (o.ondas !== false) for (let k = 0; k < 3; k++) { const r = 3 + ((t * 4 + k * 4) % 12), a = 1 - r / 15; if (a <= 0.1) continue;
    R.recorte([62, 34, 88, 64]); for (let an = -0.9; an < 0.9; an += 0.12) { const x = Math.round(78 + Math.cos(an) * r), y = Math.round(41 + Math.sin(an) * r); if (h(x, y, 86) < a + 0.2) pset(x, y, a > 0.5 ? hex('#9ad0f8') : hex('#5a80c0')); } R.recorte(null); }
  // los dibujos de tiza
  f_esDibujosTiza(R, t, 100, 32, 0.5, o.tiza ?? 1, o.ondas !== false);
  // los pupitres con sus alumnos de espaldas, de la fila de atrás a la de delante
  const FILAS = [[140, [22, 56, 246, 280]], [155, [12, 48, 84, 236, 272, 306]], [171, [82, 240, 280]]];
  let n = 0;
  for (const [s, xs] of FILAS) for (const x of xs) f_esAlumno(R, x, s, t, n++);
  // la nota que se pasan los dos de la fila 2 de la derecha
  const u = (t % 7) / 1.4; if (u < 1) { const x = Math.round(lerp(240, 268, u)), y = Math.round(141 - Math.sin(u * Math.PI) * 4); rect(x, y, x + 2, y + 1, C.blanco); pset(x + 2, y + 1, C.grisL); }
  return { encuadre: 'aula', camara: 'general', suelo: 150, libre: [100, 220], pizarra: [99, 31, 221, 89], xavier: [150, 150], filas: FILAS.map(([s, xs]) => ({ suelo: s, x: xs })),
    ventanas: [[8, 18, 46, 94], [236, 22, 268, 94]], mesa: [192, 108, 234, 133], globo: [222, 99], poster: [58, 30, 92, 74] };
}

// un ventanal de guillotina (hueco x0–x1 × y0–y1): el jardín, recortado, y encima el marco con sus junquillos y brillos
function f_esVentanal(R, t, x0, y0, x1, y1, k) {
  const { rect, pset } = R, K = C.k, P = f_ES;
  R.recorte([x0, y0, x1, y1]); f_esJardin(R, t, x0, y0, x1, y1); R.recorte(null);
  rect(x0 - 3, y0 - 3, x1 + 3, y0 - 1, K); rect(x0 - 2, y0 - 2, x1 + 2, y0 - 1, C.roble);
  for (const x of [x0 - 3, x1 + 1]) { rect(x, y0 - 3, x + 2, y1, K); rect(x + 1, y0 - 2, x + 1, y1, x < x0 ? P.robleL : C.robleS); }
  const ym = Math.round((y0 + y1) / 2), xm = Math.round((x0 + x1) / 2);
  rect(x0, ym - 1, x1, ym + 1, K); rect(x0, ym, x1, ym, C.roble); pset(xm, ym - 2, C.oroS); pset(xm + 1, ym - 2, C.oroS);
  rect(xm, y0, xm, y1, K);
  for (const yy of [Math.round(y0 + (ym - y0) / 2), Math.round(ym + (y1 - ym) / 2)]) rect(x0, yy, x1, yy, K);
  // brillos en los cristales
  for (const [px, py] of [[x0 + 2, y0 + 2], [xm + 2, y0 + 2], [x0 + 2, ym + 3], [xm + 2, ym + 3]]) for (let i = 0; i < 4; i++) { f_esTine(R, px + i, py + 3 - i, C.blanco, 0.45); f_esTine(R, px + i + 2, py + 3 - i, C.blanco, 0.25); }
}

// el jardín de la mansión en coordenadas de pantalla, dentro del recorte (x0–x1 × y0–y1)
function f_esJardin(R, t, x0, y0, x1, y1) {
  const { pset, disco, poligono, linea } = R, P = f_ES, K = C.k;
  const rr = (a, b, c, d, col) => R.rect(Math.max(a, x0), Math.max(b, y0), Math.min(c, x1), Math.min(d, y1), col);
  // el cielo tramado en tres tonos
  for (let y = y0; y <= Math.min(y1, 66); y++) { const v = (y - 16) / 50; for (let x = x0; x <= x1; x++) { const q = v * 2 + f_esB4(x, y) * 0.9 - 0.45; pset(x, y, q < 0.5 ? P.cielo1 : q < 1.25 ? P.cielo2 : P.cielo3); } }
  // las nubes a tres velocidades (la de lejos, despacio y pequeña)
  const md = (v, q) => ((v % q) + q) % q;
  for (let i = 0; i < 6; i++) { const capa = i % 3, vel = [0.6, 1.4, 2.6][capa], w = [9, 14, 18][capa], y = [50, 36, 26][capa] + (i > 2 ? 6 : 0);
    const x = md(h(i, 1, 87) * 360 + t * vel, 360) - 20; f_esNube(R, Math.round(x), y, w); }
  // el ala de piedra de la mansión, al fondo a la derecha: tejado de pizarra, chimenea, ventanas que brillan
  poligono([[222, 46], [236, 36], [300, 36], [312, 46]], P.tejado); linea(236, 36, 300, 36, hex('#7a7e8e'));
  rr(270, 28, 276, 38, P.piedraMS); rr(271, 28, 275, 28, P.piedraM);
  rr(224, 46, 310, 66, P.piedraM); for (let y = 48; y < 66; y += 3) rr(224, y, 310, y, P.piedraMS);
  for (let x = 228; x < 310; x += 9) { rr(x, 50, x + 4, 58, K); rr(x + 1, 51, x + 3, 57, Math.floor(t * 0.4 + x) % 9 === 0 ? hex('#f0e0a0') : hex('#5a6a84')); rr(x + 1, 51, x + 1, 52, hex('#a8bcd4')); }
  // la fila de árboles del fondo
  for (let x = x0 - 6; x <= x1 + 6; x += 5) { const cx = Math.floor(x / 5) * 5, r = 4 + h(cx, 1, 88) * 4, cy = 62 - h(cx, 2, 88) * 6; if (cx > 220 && cx < 312) continue;
    disco(cx, cy, r, P.bosqueS); disco(cx - 1 + Math.sin(t * 0.9 + cx) * 0.6, cy - 1, r * 0.75, P.bosque); }
  // el césped segado a franjas en perspectiva, con el seto y el camino
  for (let y = Math.max(y0, 64); y <= y1; y++) for (let x = x0; x <= x1; x++) { const fr = Math.floor((x - 160) / (y - 40) * 4 + 100) % 2; let c = fr ? P.cesped : P.cespedS;
    if (h(x, y, 89) < 0.06) c = P.cespedL; if (Math.abs(x - 140 - (y - 64) * 0.4) < (y - 60) * 0.2) c = f_esMezcla(c, C.camino, 0.8); pset(x, y, c); }
  for (let x = x0; x <= x1; x++) { const al = 4 + (h(x >> 2, 3, 90) < 0.5 ? 1 : 0); for (let y = 70 - al; y <= 70; y++) pset(x, y, y === 70 - al ? P.setoL : (x + y) % 3 ? P.seto : P.setoL); }
  // el roble grande del ventanal A, que se mece
  const sw = Math.sin(t * 0.9) * 1.2;
  for (let y = 46; y <= 96; y++) { const w = y > 86 ? 3 : 2; for (let i = -w; i <= w; i++) pset(26 + i + Math.round(sw * (96 - y) / 60), y, i < 0 ? C.cortezaS : C.corteza); }
  linea(26, 70, 14, 56, C.cortezaS); linea(27, 64, 40, 52, C.cortezaS);
  for (const [dx, dy, r, k] of [[0, 36, 12, 0], [-12, 46, 9, 1], [13, 44, 10, 2], [-4, 26, 9, 3], [8, 30, 8, 4]]) { const cx = 26 + dx + sw * (1 + k * 0.2), cy = dy + Math.sin(t * 1.1 + k) * 0.6;
    disco(cx, cy + 1, r, P.bosqueS); disco(cx - 1, cy - 1, r * 0.82, P.bosque); disco(cx - 2, cy - 3, r * 0.45, P.cespedS); }
  for (let i = 0; i < 18; i++) { const a = h(i, 1, 91) * 6.28, d = h(i, 2, 91) * 12, x = Math.round(26 + Math.cos(a) * d + sw * 1.4), y = Math.round(36 + Math.sin(a) * d * 0.8); if (Math.sin(t * 2 + i) > 0) pset(x, y, P.cespedL); }
  // dos alumnos que cruzan el césped y un pájaro de vez en cuando
  for (let k = 0; k < 2; k++) { const x = Math.round(md(h(k, 3, 92) * 360 + t * (6 + k * 3), 360) - 20), y = 80 + k * 6, p = Math.floor(t * 5 + k) % 2;
    pset(x, y - 6, f_esPELO[k + 1]); pset(x + 1, y - 6, f_esPELO[k + 1]); pset(x, y - 5, f_esPIEL[k]); pset(x + 1, y - 5, f_esPIEL[k]);
    for (let j = -4; j <= -2; j++) { pset(x, y + j, f_esJERSEY[k * 3]); pset(x + 1, y + j, f_esJERSEY[k * 3]); } pset(x + 2, y - 3, C.ocre);
    pset(x + (p ? 0 : -1), y - 1, C.k); pset(x + (p ? 1 : 2), y - 1, C.k); pset(x + (p ? 0 : -1), y, C.k); pset(x + (p ? 1 : 2), y, C.k); }
  const u = (t % 9) / 4; if (u < 1) for (let k = 0; k < 2; k++) { const bx = Math.round(300 - u * 300 + k * 6), by = Math.round(30 + k * 3 + Math.sin(u * 12 + k) * 2), al = Math.floor(t * 8 + k) % 2; pset(bx, by, K); pset(bx - 1, by - al, K); pset(bx + 1, by - al, K); }
}

// el globo terráqueo (centro cx, cy; radio r) que gira despacio, con el meridiano de latón
function f_esGlobo(R, cx, cy, r, t) {
  const { pset } = R;
  R.disco(cx, cy, r + 1, C.k);
  for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i, j); if (d > r) continue;
    const lon = Math.asin(Math.max(-1, Math.min(1, i / Math.sqrt(Math.max(0.01, r * r - j * j))))) + t * 0.5, lat = j / r;
    const tierra = Math.sin(lon * 2.2) + Math.cos(lat * 4 + lon) * 0.7 > 0.6, luz = i + j < -r * 0.6;
    pset(cx + i, cy + j, tierra ? (luz ? C.verdeL : d > r - 1.5 ? hex('#2a6a3a') : C.verde) : (luz ? hex('#6aa8f0') : d > r - 1.5 ? hex('#1e3e88') : C.azulL)); }
  for (let a = -2.2; a < 1.0; a += 0.12) pset(Math.round(cx + Math.cos(a) * (r + 2)), Math.round(cy + Math.sin(a) * (r + 2)), C.oroS);
  pset(cx - 2, cy - 3, C.blanco);
}

// los dibujos de tiza (x0, y0: la esquina de la superficie; s: la escala, 0.5 en el aula y 1 de cerca); u (0–1): cuánto
// está dibujado; late: las ondas de la cabecita laten
function f_esDibujosTiza(R, t, x0, y0, s, u, late) {
  const P = f_ES, X = (v) => Math.round(x0 + v * s), Y = (v) => Math.round(y0 + v * s), g = s >= 1 ? 2 : 1;
  const parte = (a, b) => Math.max(0, Math.min(1, (u - a) / (b - a)));
  // 1 · el átomo: el núcleo y tres órbitas con sus electrones
  const p1 = parte(0, 0.25); if (p1 > 0) { R.disco(X(46), Y(38), 4 * s + 0.5, P.tizaAm); if (s >= 1) R.disco(X(46) - 1, Y(38) - 1, 1.5, C.blanco);
    for (let k = 0; k < 3; k++) f_esElipseTiza(R, X(46), Y(38), 30 * s, 10 * s, k * Math.PI / 3, P.tiza, g, k, Math.min(1, p1 * 3 - k));
    if (p1 >= 1) for (let k = 0; k < 3; k++) { const a = k * 2.1 + 0.6, ex = Math.cos(a) * 30 * s, ey = Math.sin(a) * 10 * s, an = k * Math.PI / 3; R.disco(X(46) + ex * Math.cos(an) - ey * Math.sin(an), Y(38) + ex * Math.sin(an) + ey * Math.cos(an), 1.5 * s + 0.3, P.tizaAz); }
    if (parte(0.2, 0.25) >= 1) f_esCifra(R, 1, X(43), Y(78), P.tiza, s >= 1 ? 2 : 1, 1); }
  // flecha
  const p2 = parte(0.25, 0.35); if (p2 > 0) { const xa = X(82), xb = Math.round(lerp(X(82), X(106), p2)); f_esTiza(R, xa, Y(38), xb, Y(38), P.tiza, g, 3); if (p2 >= 1) { f_esTiza(R, xb, Y(38), xb - 4 * s - 1, Y(34), P.tiza, g, 4); f_esTiza(R, xb, Y(38), xb - 4 * s - 1, Y(42), P.tiza, g, 5); } }
  // 2 · la doble hélice con su peldaño rosa (la mutación) y sus destellos
  const p3 = parte(0.35, 0.62); if (p3 > 0) { const yA = 6, yB = 84, yF = lerp(yA, yB, p3);
    for (let yy = yA; yy < yF; yy += 0.5) { const a = (yy - yA) * 0.16; for (const fase of [0, Math.PI]) { const x = X(130 + Math.sin(a + fase) * 11); if (h(x, Y(yy), 93) < 0.85) { R.pset(x, Y(yy), P.tiza); if (g > 1) R.pset(x + 1, Y(yy), P.tiza); } } }
    for (let yy = yA + 3; yy < yF; yy += 6) { const a = (yy - yA) * 0.16, xa = X(130 + Math.sin(a) * 11), xb = X(130 + Math.sin(a + Math.PI) * 11), mut = Math.abs(yy - 45) < 3;
      f_esTiza(R, xa, Y(yy), xb, Y(yy), mut ? P.tizaRosa : P.tizaS, mut ? g : 1, yy);
      if (mut && p3 >= 1) { const br = Math.sin(t * 3) > 0; for (const [dx, dy] of [[-16, -4], [16, -5], [-15, 5], [17, 4]]) { const cx = X(130 + dx), cy = Y(yy + dy); R.pset(cx, cy, P.tizaRosa); if (br) { R.pset(cx - 1, cy, P.tizaRosa); R.pset(cx + 1, cy, P.tizaRosa); R.pset(cx, cy - 1, P.tizaRosa); R.pset(cx, cy + 1, P.tizaRosa); } } } }
    if (p3 >= 1) f_esCifra(R, 2, X(127), Y(90), P.tiza, s >= 1 ? 2 : 1, 2); }
  // flecha
  const p4 = parte(0.62, 0.72); if (p4 > 0) { const xa = X(152), xb = Math.round(lerp(X(152), X(176), p4)); f_esTiza(R, xa, Y(44), xb, Y(44), P.tiza, g, 6); if (p4 >= 1) { f_esTiza(R, xb, Y(44), xb - 4 * s - 1, Y(40), P.tiza, g, 7); f_esTiza(R, xb, Y(44), xb - 4 * s - 1, Y(48), P.tiza, g, 8); } }
  // 3 · la cabecita que emite ondas
  const p5 = parte(0.72, 1); if (p5 > 0) {
    f_esElipseTiza(R, X(194), Y(30), 7 * s, 7 * s, 0, P.tiza, g, 9, Math.min(1, p5 * 2));
    if (p5 > 0.4) { f_esTiza(R, X(194), Y(37), X(194), Y(42), P.tiza, g, 10); f_esTiza(R, X(182), Y(56), X(186), Y(44), P.tiza, g, 11); f_esTiza(R, X(186), Y(44), X(202), Y(44), P.tiza, g, 12); f_esTiza(R, X(202), Y(44), X(206), Y(56), P.tiza, g, 13); }
    if (p5 > 0.7) for (let k = 0; k < 3; k++) { const r = (10 + k * 6) * s, on = !late || Math.floor(t * 3) % 3 >= k; if (on) f_esElipseTiza(R, X(194), Y(30), r, r, 0, P.tizaAz, 1, 20 + k, 1); }
    if (p5 >= 1) f_esCifra(R, 3, X(191), Y(78), P.tiza, s >= 1 ? 2 : 1, 3); }
}

// un alumno pequeño de espaldas en su pupitre (x: el centro; s: el suelo), n su número (pelo, jersey y gesto)
function f_esAlumno(R, x, s, t, n) {
  const { rect, pset } = R, K = C.k, P = f_ES;
  const pelo = f_esPELO[n % 6], piel = f_esPIEL[(n * 3) % 4], jer = f_esJERSEY[(n * 5 + 1) % 8], jerS = f_esMezcla(jer, K, 0.35), lejos = s < 145;
  // el pupitre (más allá del alumno): tablero inclinado de roble con su libro y las patas de hierro
  rect(x - 10, s - 12, x + 9, s - 9, K); rect(x - 9, s - 12, x + 8, s - 11, P.robleL); rect(x - 9, s - 10, x + 8, s - 10, C.roble);
  rect(x - 8, s - 8, x - 7, s - 1, P.hierro); rect(x + 6, s - 8, x + 7, s - 1, P.hierro); pset(x - 8, s - 8, P.hierroL); pset(x + 6, s - 8, P.hierroL);
  const lib = f_esJERSEY[(n * 3 + 2) % 8]; rect(x + 3, s - 13, x + 8, s - 12, K); rect(x + 4, s - 13, x + 7, s - 13, lib);
  // el gesto: levanta la mano, gira la cabeza, se rasca o pasa la nota
  const ciclo = (t + n * 1.7) % 8, mano = n === 1 && Math.sin(t * 0.7) > 0.2, gira = !mano && ciclo > 6.6 ? (n % 2 ? 1 : -1) : 0, rasca = n === 6 && ciclo > 3 && ciclo < 4.6, nota = (n === 7 || n === 8) && (t % 7) < 1.6;
  const by = s - 14 + (Math.sin(t * 2.4 + n) > 0.9 ? 1 : 0), hx = x + gira;
  // los hombros con el jersey y el cuello de la camisa
  rect(x - 5, by, x + 4, by + 5, K); rect(x - 4, by + 1, x + 3, by + 5, jer); rect(x - 4, by + 1, x + 3, by + 1, f_esMezcla(jer, C.blanco, 0.3)); rect(x + 2, by + 2, x + 3, by + 5, jerS); pset(x - 1, by, C.blanco); pset(x, by, C.blanco);
  // la cabeza de espaldas: todo pelo, las orejas y, si gira, un poco de mejilla
  rect(hx - 3, by - 6, hx + 2, by - 1, K); rect(hx - 2, by - 6, hx + 1, by - 1, pelo); rect(hx - 3, by - 5, hx + 2, by - 2, pelo); pset(hx - 2, by - 6, f_esMezcla(pelo, C.blanco, 0.3));
  pset(hx - 4, by - 3, piel); pset(hx + 3, by - 3, piel); if (gira) { pset(hx + 2 * gira, by - 2, piel); pset(hx + 2 * gira, by - 3, piel); }
  if (n % 4 === 2) { pset(hx - 1, by - 7, pelo); pset(hx, by - 8, pelo); }   // un remolino
  if (n % 5 === 3) { pset(hx - 4, by - 1, pelo); pset(hx + 3, by - 1, pelo); rect(hx - 4, by, hx - 4, by + 2, pelo); }   // coletas
  if (mano) { const ya = by - 13 + Math.round(Math.sin(t * 6) * 0.6); rect(x + 4, ya + 2, x + 5, by + 1, jer); pset(x + 3, ya + 2, K); pset(x + 6, ya + 2, K); rect(x + 4, ya, x + 5, ya + 1, piel); pset(x + 4, ya - 1, piel); }
  if (rasca) { const d = Math.floor(t * 8) % 2; rect(x - 6, by - 4 + d, x - 5, by + 1, jer); rect(x - 5, by - 6 + d, x - 4, by - 5 + d, piel); }
  if (nota) { const d = n === 7 ? 1 : -1; rect(x + d * 5, by + 2, x + d * 7, by + 3, jer); pset(x + d * 8, by + 2, piel); }
  // la silla (por el lado de la cámara): el respaldo de listones y las patas
  rect(x - 6, s - 8, x + 5, s - 5, K); rect(x - 5, s - 7, x + 4, s - 7, P.robleL); rect(x - 5, s - 6, x + 4, s - 6, C.roble);
  rect(x - 5, s - 4, x - 5, s, C.robleS); rect(x + 4, s - 4, x + 4, s, C.robleS); rect(x - 6, s, x + 5, s, f_esMezcla(C.roble, K, 0.6));
  if (lejos) for (let yy = s - 20; yy <= s; yy++) for (let xx = x - 10; xx <= x + 9; xx++) if (f_esB4(xx, yy) < 0.12) f_esTine(R, xx, yy, P.papel, 0.25);
}

// el pupitre de delante (escuelaDelante del aula): el tablero grande de roble con su ranura del lápiz y el tintero, el
// cuaderno abierto con renglones, el lápiz, la regla y la goma
function f_esPupitreDelante(R, t) {
  const { rect, pset, poligono, linea } = R, K = C.k, P = f_ES;
  poligono([[0, 160], [64, 160], [72, 180], [0, 180]], K); poligono([[0, 161], [63, 161], [70, 180], [0, 180]], (x, y) => (h(x >> 3, y, 94) < 0.18 ? P.robleV : y < 163 ? P.robleL : C.roble));
  rect(4, 163, 40, 163, C.robleS); f_esTintero(R, 52, 165, 2.5);
  // el cuaderno abierto
  poligono([[6, 166], [30, 166], [32, 179], [4, 179]], K); poligono([[7, 167], [18, 167], [18, 179], [5, 179]], C.blanco); poligono([[19, 167], [29, 167], [31, 179], [19, 179]], hex('#f4f0e4'));
  for (let y = 169; y < 179; y += 2) { linea(7, y, 17, y, hex('#a8c0e0')); linea(20, y, 29, y, hex('#a8c0e0')); }
  linea(9, 168, 9, 179, hex('#e8a0a0')); linea(18, 167, 18, 179, P.papelD);
  for (let y = 170; y < 177; y += 2) linea(21, y, 21 + Math.round(h(y, 1, 95) * 6), y, C.grisS);
  // el lápiz, la regla y la goma
  linea(36, 175, 50, 168, C.amarillo); linea(36, 176, 50, 169, C.amarilloS); pset(35, 176, C.k); pset(51, 168, C.rosa);
  rect(42, 172, 62, 174, K); rect(43, 173, 61, 173, hex('#e8d8a8')); for (let x = 44; x < 61; x += 2) pset(x, 172, C.k);
  rect(54, 176, 59, 178, K); rect(55, 176, 58, 177, C.rosa);
}

// el tintero de vidrio hundido en el pupitre
function f_esTintero(R, x, y, r) { R.disco(x, y, r + 1, C.k); R.disco(x, y, r, hex('#1a2a4a')); R.pset(x - 1, y - 1, hex('#8ac0e0')); }

function f_esPizarraFijo(R) {
  const { rect, pset, disco } = R, P = f_ES, K = C.k;
  f_esPapel(R, 0, 0, 319, 141);
  // la cortina de la izquierda con su abrazadera
  for (let y = 0; y < 152; y++) for (let x = 0; x < 11; x++) { const pl = (x + (y > 80 ? 1 : 0)) % 3; pset(x, y, x === 10 ? K : pl === 0 ? P.cortinaL : pl === 1 ? P.cortina : P.cortinaS); }
  rect(0, 78, 11, 82, C.oroS); rect(0, 79, 11, 79, C.oroL);
  // el marco de roble, la superficie y la repisa con sus tizas y el borrador
  rect(16, 22, 272, 140, K); rect(17, 23, 271, 139, C.roble); rect(17, 23, 271, 24, f_ES.robleL); rect(17, 23, 18, 139, f_ES.robleL); rect(270, 25, 271, 139, C.robleS);
  for (let x = 17; x < 272; x++) if (h(x, 1, 96) < 0.15) { pset(x, 24, P.robleV); }
  rect(19, 25, 269, 134, K); f_esSuperficie(R, 20, 26, 268, 133);
  rect(14, 134, 274, 141, K); rect(15, 134, 273, 136, f_ES.robleL); rect(15, 137, 273, 140, C.robleS); for (let x = 20; x < 268; x++) if (h(x, 2, 97) < 0.35) pset(x, 134, P.tizaS);
  [[40, P.tiza, 7], [52, P.tizaAm, 5], [60, P.tizaRosa, 6], [70, P.tizaAz, 4], [150, P.tiza, 3], [196, P.tiza, 8]].forEach(([x, c, w]) => { rect(x, 132, x + w, 133, K); rect(x, 132, x + w - 1, 132, c); rect(x, 133, x + w - 1, 133, f_esMezcla(c, K, 0.25)); });
  rect(228, 127, 246, 134, K); rect(229, 127, 245, 130, C.madera); rect(229, 127, 245, 127, C.maderaL); rect(229, 131, 245, 133, hex('#4a4a52')); for (let x = 230; x < 245; x += 2) pset(x, 133, P.tizaS);
  // el friso bajo, el rodapié y el parquet
  rect(0, 142, 319, 150, C.roble); for (let k = 0; k < 11; k++) f_esCuarteron(R, 2 + k * 29, 143, 27 + k * 29, 150, C.roble, f_ES.robleL, C.robleS, f_ES.robleV, k + 40);
  rect(0, 151, 319, 151, f_ES.robleD); rect(0, 152, 319, 153, C.robleS);
  f_esParquet(R, 154, 179, 160, 60, [[30, 26]]);
  // el corcho de la derecha con dibujos de niños a cera y el sacapuntas
  rect(279, 54, 316, 118, K); rect(280, 55, 315, 117, C.madera); rect(282, 57, 313, 115, hex('#c89a62'));
  for (let y = 57; y <= 115; y++) for (let x = 282; x <= 313; x++) if (h(x, y, 98) < 0.25) pset(x, y, hex('#a87a48'));
  f_esDibujoCera(R, 284, 60, 0); f_esDibujoCera(R, 299, 64, 1); f_esDibujoCera(R, 286, 88, 2); f_esDibujoCera(R, 300, 92, 3);
  rect(286, 124, 294, 130, K); rect(287, 125, 293, 129, C.metalS); rect(287, 125, 293, 125, C.metalL); disco(295, 127, 2, K); pset(295, 127, C.metalL);
}

// un dibujo infantil a cera clavado con su chincheta (k: un sol con una casa, un monigote, un árbol, una flor)
function f_esDibujoCera(R, x, y, k) {
  const { rect, pset, linea, disco } = R; rect(x, y, x + 12, y + 16, C.k); rect(x + 1, y + 1, x + 11, y + 15, C.blanco); disco(x + 6, y + 1, 1, [C.rojo, C.azulL, C.amarillo, C.verde][k]);
  if (k === 0) { disco(x + 9, y + 4, 2, C.amarillo); rect(x + 3, y + 9, x + 7, y + 13, C.rojo); linea(x + 2, y + 9, x + 5, y + 6, C.marron ?? C.maderaS); linea(x + 5, y + 6, x + 8, y + 9, C.maderaS); pset(x + 5, y + 12, C.azul); }
  else if (k === 1) { R.anillo?.(x + 6, y + 5, 2, C.azul); linea(x + 6, y + 7, x + 6, y + 11, C.azul); linea(x + 3, y + 9, x + 9, y + 9, C.azul); linea(x + 6, y + 11, x + 4, y + 14, C.azul); linea(x + 6, y + 11, x + 8, y + 14, C.azul); }
  else if (k === 2) { rect(x + 5, y + 9, x + 6, y + 14, C.maderaS); disco(x + 6, y + 7, 3.5, C.verde); pset(x + 5, y + 6, C.verdeL); linea(x + 1, y + 14, x + 11, y + 14, C.verdeL); }
  else { linea(x + 6, y + 8, x + 6, y + 14, C.verde); for (let a = 0; a < 6; a++) pset(Math.round(x + 6 + Math.cos(a) * 2.5), Math.round(y + 6 + Math.sin(a) * 2.5), C.rosa); pset(x + 6, y + 6, C.amarillo); disco(x + 2, y + 3, 1, C.amarillo); }
}

function f_esPizarra(R, t, o) {
  const P = f_ES;
  f_esFijo(R, 'pizarra', () => f_esPizarraFijo(R));
  f_esDibujosTiza(R, t, 20, 26, 1, o.tiza ?? 1, o.ondas !== false);
  // el haz de sol de la ventana de la izquierda, con la sombra moteada de las hojas que se mece
  const sw = Math.sin(t * 0.9) * 3, m = 0.12 + 0.03 * Math.sin(t * 0.35);
  R.poligono([[11, 20], [70, 20], [210, 179], [120, 179]], (x, y) => { const c = R.pget(x, y), q = h(Math.floor((x + sw + Math.sin(y * 0.1 + t) * 2) / 5), Math.floor(y / 4), 99);
    return q < 0.3 ? c : f_esMezcla(c, hex('#fff2cc'), f_esB4(x, y) < 0.5 ? m : m * 0.55); });
  // el polvo de tiza que flota en el haz
  for (let i = 0; i < 22; i++) { const md = (v, q) => ((v % q) + q) % q, y = 24 + md(h(i, 1, 100) * 150 - t * (1.5 + h(i, 2, 100) * 2), 150), x = 14 + (y - 20) * 0.75 + md(h(i, 3, 100) * 60 + Math.sin(t * 0.6 + i) * 4, 60);
    if (Math.sin(t * 1.3 + i * 1.9) > -0.3) f_esTine(R, Math.round(x), Math.round(y), C.blanco, 0.75); }
  return { encuadre: 'aula', camara: 'pizarra', suelo: 156, libre: [60, 260], pizarra: [20, 26, 268, 133], repisa: [15, 134, 273, 136], borrador: [228, 127, 246, 134],
    dibujos: { atomo: [66, 64], helice: [150, 26, 150, 110], mutacion: [150, 71], cabecita: [214, 56] } };
}

// el ladrillo pintado de crema (x0–x1 × y0–y1): hiladas de 9 × 4 al tresbolillo con su mortero, desconchones y sombra
function f_esLadrillo(R, x0, y0, x1, y1) {
  const P = f_ES;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const fila = Math.floor(y / 5), bx = x + (fila % 2) * 5, col = Math.floor(bx / 10), my = y % 5 === 4, mx = bx % 10 === 9;
    let c = my || mx ? P.mortero : h(col, fila, 101) < 0.25 ? P.ladrilloS : h(col, fila, 102) > 0.85 ? P.ladrilloL : P.ladrillo;
    if (!my && !mx && (y % 5 === 0) && f_esB4(x, y) < 0.5) c = f_esMezcla(c, C.blanco, 0.25);
    if (h(x >> 1, y >> 1, 103) < 0.025) c = P.mortero;
    if (y < y0 + 8 && f_esB4(x, y) < (y0 + 8 - y) / 10) c = f_esMezcla(c, P.techoM, 0.4);
    R.pset(x, y, c);
  }
}

// el damero en perspectiva (fuga vx, vy) con rozaduras y el reflejo de las bombillas (claros: [x, ancho])
function f_esDamero(R, y0, y1, vx, vy, claros = []) {
  const P = f_ES;
  for (let y = y0; y <= y1; y++) { const d = y - vy, z = 700 / d;
    for (let x = 0; x < 320; x++) { const u = (x - vx) / d * 5, cu = Math.floor(u), cz = Math.floor(z / 1.6), osc = (cu + cz) % 2 === 0;
      const ju = Math.floor((x - 1 - vx) / d * 5) !== cu || Math.floor(700 / (d + 1) / 1.6) !== cz;
      let c = ju ? (osc ? P.baldosaNS : P.baldosaS) : osc ? P.baldosaN : P.baldosa;
      if (!ju && h(x >> 1, y, 104) < 0.04) c = osc ? P.baldosaNS : P.baldosaS;
      for (const [cx, w] of claros) { const dx = Math.abs(x - cx); if (dx < w && f_esB4(x, y) < (0.5 - dx / w * 0.5) * (1 - (y - y0) / 60)) c = f_esMezcla(c, P.bombilla, 0.5); }
      if (y < y0 + 3) c = f_esMezcla(c, C.k, 0.3);
      R.pset(x, y, c); } }
}

// un sillón de maquillaje de cuero negro, de frente (cx: el centro; a: el asiento): reposacabezas, respaldo capitoné,
// asiento, la columna de cromo y la base con su sombra
function f_esSillon(R, cx, a) {
  const { rect, pset, disco } = R, P = f_ES, K = C.k;
  for (let y = a + 8; y <= a + 12; y++) for (let x = cx - 14; x <= cx + 14; x++) if (((x - cx) / 14) ** 2 + ((y - a - 10) / 2.5) ** 2 < 1 && f_esB4(x, y) < 0.6) R.pset(x, y, f_esMezcla(R.pget(x, y), K, 0.45));
  rect(cx - 5, a - 30, cx + 5, a - 25, K); rect(cx - 4, a - 29, cx + 4, a - 26, P.cuero); rect(cx - 4, a - 29, cx + 2, a - 29, P.cueroL);
  rect(cx - 1, a - 24, cx + 1, a - 22, P.cromoS); pset(cx - 1, a - 24, P.cromoL);
  rect(cx - 9, a - 22, cx + 9, a - 2, K); rect(cx - 8, a - 21, cx + 8, a - 3, P.cuero); rect(cx - 8, a - 21, cx - 7, a - 4, P.cueroL); rect(cx - 7, a - 21, cx + 6, a - 21, P.cueroL);
  for (const dx of [-3, 3]) for (let y = a - 19; y < a - 3; y++) pset(cx + dx, y, P.cueroS);
  for (const [dx, dy] of [[-5, -16], [0, -16], [5, -16], [-5, -9], [0, -9], [5, -9]]) pset(cx + dx, a + dy, P.cueroL);
  rect(cx - 11, a - 3, cx + 11, a + 2, K); rect(cx - 10, a - 2, cx + 10, a + 1, P.cuero); rect(cx - 10, a - 2, cx + 10, a - 2, P.cueroL);
  rect(cx - 2, a + 3, cx + 2, a + 7, K); rect(cx - 1, a + 3, cx + 1, a + 7, P.cromoS); pset(cx - 1, a + 4, P.cromoL);
  rect(cx + 3, a + 6, cx + 8, a + 7, K); pset(cx + 7, a + 6, P.cromo);
  rect(cx - 9, a + 8, cx + 9, a + 10, K); rect(cx - 8, a + 8, cx + 8, a + 9, P.cromo); rect(cx - 8, a + 8, cx + 2, a + 8, P.cromoL);
  rect(cx - 7, a + 4, cx + 7, a + 5, K); rect(cx - 6, a + 4, cx + 6, a + 4, P.cromoS);
}

// los brazos del sillón (por delante de quien se sienta)
function f_esBrazos(R, cx, a) {
  const { rect, pset } = R, P = f_ES, K = C.k;
  for (const s of [-1, 1]) { const x0 = cx + s * 11, xa = Math.min(x0, x0 + s * 4), xb = Math.max(x0, x0 + s * 4);
    rect(xa - 1, a - 9, xb + 1, a - 6, K); rect(xa, a - 8, xb, a - 7, P.cuero); rect(xa, a - 8, xb, a - 8, P.cueroL);
    rect(x0 + s * 2, a - 5, x0 + s * 2, a - 2, P.cromoS); pset(x0 + s * 2, a - 5, P.cromoL); }
}

// el sillón de delante visto por detrás (escuelaDelante): el respaldo de cuero con sus costuras y el reposacabezas
function f_esSillonEspalda(R, cx, top) {
  const { rect, pset, disco } = R, P = f_ES, K = C.k, toalla = hex('#f4f0e8'), toallaS = hex('#c8c0b4'), raya = hex('#5a8ac0'), cl = hex('#7a7088'), cb = hex('#3a3444');
  // el reposacabezas y su barra de cromo
  for (let y = top; y <= top + 7; y++) for (let x = cx - 9; x <= cx + 9; x++) { if (Math.abs(x - cx) > 7 && (y === top || y === top + 7)) continue;
    const borde = Math.abs(x - cx) === 9 || y === top || y === top + 7 || (Math.abs(x - cx) === 8 && (y === top + 1 || y === top + 6)); pset(x, y, borde ? K : y === top + 1 || x < cx - 5 ? cl : x > cx + 5 ? P.cueroS : cb); }
  rect(cx - 2, top + 8, cx + 2, top + 11, K); rect(cx - 1, top + 8, cx + 1, top + 11, P.cromoS); pset(cx - 1, top + 9, P.cromoL);
  // el respaldo en arco, con la luz por la izquierda, las costuras y el capitoné
  const y0 = top + 12, y1 = y0 + 24;
  for (let y = y0; y <= y1; y++) { const r = y - y0 < 8 ? 8 - Math.round(Math.sqrt(Math.max(0, 64 - (8 - (y - y0)) ** 2))) : 0, w = 15 - Math.round((y - y0) * 0.08);
    for (let x = cx - w + r; x <= cx + w - r; x++) { const dx = x - cx, borde = x === cx - w + r || x === cx + w - r || y === y0 || y === y1;
      let c = borde ? K : (dx < -w + r + 3 || y === y0 + 1) ? cl : dx > w - r - 3 ? P.cueroS : cb;
      if (!borde && Math.abs(dx) < w - 4 && (y - y0) % 6 === 3 && (dx + 30) % 6 === 0) c = K;
      if (!borde && Math.abs(dx) < w - 4 && (y - y0) % 6 === 2 && (dx + 30) % 6 === 5) c = cl;
      pset(x, y, c); } }
  // el borde de atrás del asiento, la columna de cromo y la base en estrella con sus ruedas
  rect(cx - 19, y1 + 1, cx + 19, y1 + 5, K); rect(cx - 18, y1 + 2, cx + 18, y1 + 4, cb); rect(cx - 18, y1 + 2, cx + 18, y1 + 2, cl); rect(cx + 14, y1 + 3, cx + 18, y1 + 4, P.cueroS);
  rect(cx - 2, y1 + 6, cx + 2, 179, K); rect(cx - 1, y1 + 6, cx + 1, 179, P.cromoS); pset(cx - 1, y1 + 7, P.cromoL); pset(cx - 1, y1 + 8, P.cromoL);
  // una toalla colgada del lado izquierdo del respaldo
  for (let y = y0 + 4; y < y0 + 22; y++) for (let x = cx - 19; x <= cx - 13; x++) { const b = x === cx - 19 || x === cx - 13 || y === y0 + 21;
    pset(x, y, b ? K : (y - y0) % 7 === 3 ? raya : x === cx - 18 ? C.blanco : (x + y) % 3 === 0 ? toallaS : toalla); }
  rect(cx - 20, y0 + 3, cx - 11, y0 + 4, K); rect(cx - 19, y0 + 3, cx - 12, y0 + 3, C.blanco);
}

// el carrito de maquillaje (x: el centro; s: el suelo, puede quedar fuera): bandeja con brochas en su bote, la paleta de
// sombras, la laca y la esponja; los cajones con tiradores y las ruedas
function f_esCarrito(R, x, s, t, corto = false) {
  const { rect, pset, disco, linea } = R, P = f_ES, K = C.k, top = s - 38;
  rect(x - 24, top, x + 24, top + 3, K); rect(x - 23, top + 1, x + 23, top + 2, P.cromo); rect(x - 23, top + 1, x + 23, top + 1, P.cromoL);
  rect(x - 22, top + 4, x + 22, s - 4, K); rect(x - 21, top + 4, x + 21, s - 5, P.mueble);
  for (let k = 0; k < 3; k++) { const y = top + 6 + k * 9; rect(x - 20, y, x + 20, y + 7, P.muebleS); rect(x - 19, y, x + 19, y + 6, P.mueble); rect(x - 19, y, x + 19, y, P.muebleL); rect(x - 4, y + 3, x + 4, y + 4, P.cromo); pset(x - 4, y + 3, P.cromoL); }
  for (const dx of [-18, 18]) { disco(x + dx, s - 2, 2.5, K); pset(x + dx, s - 2, P.cromo); }
  // encima: el bote de brochas, la paleta, la laca y la esponja
  rect(x - 20, top - 8, x - 13, top - 1, K); rect(x - 19, top - 7, x - 14, top - 1, P.cromoS); rect(x - 19, top - 7, x - 19, top - 1, P.cromoL);
  const br = [[-18, -16, hex('#e8c8a0')], [-16, -19, hex('#2a2a2a')], [-15, -15, hex('#c88a5a')], [-17, -21, hex('#8a5a3a')]];
  for (const [dx, al, c] of br) { linea(x + dx, top - 8, x + dx + (dx + 16) * 0.3, top + al + 2, C.maderaS); rect(x + dx - 1 + Math.round((dx + 16) * 0.3), top + al - 1, x + dx + Math.round((dx + 16) * 0.3), top + al + 1, c); }
  rect(x - 9, top - 3, x + 7, top - 1, K); for (let k = 0; k < 6; k++) rect(x - 8 + k * 2 + (k > 2 ? 1 : 0), top - 2, x - 8 + k * 2 + (k > 2 ? 1 : 0), top - 2, [hex('#c87a5a'), hex('#e8b090'), hex('#a85a6a'), P.azulPint, hex('#6a4a8a'), hex('#e8d8b0')][k]);
  if (!corto) { rect(x + 10, top - 13, x + 15, top - 1, K); rect(x + 11, top - 12, x + 14, top - 1, hex('#c83a6a')); rect(x + 11, top - 12, x + 11, top - 2, hex('#e87aa0')); rect(x + 12, top - 15, x + 13, top - 13, P.cromo); }
  disco(x + 19, top - 2, 2.5, K); disco(x + 19, top - 2, 1.8, hex('#f0c8a0')); pset(x + 18, top - 3, hex('#f8e0c8'));
}

// las bombillas de un marco (x0–x1 × y0–y1: el centro de las bombillas de las esquinas; paso p); k para que cada espejo
// tenga la suya que parpadea; fuerza (0–1) del halo
function f_esBombillas(R, t, x0, y0, x1, y1, p, k) {
  const pos = []; for (let x = x0; x <= x1; x += p) pos.push([x, y0]); for (let y = y0 + p; y <= y1; y += p) { pos.push([x0, y]); pos.push([x1, y]); }
  const falla = Math.floor(h(k, Math.floor(t / 2.3), 105) * pos.length), fu = t % 2.3, apaga = (u) => u < 0.1 || (u > 0.22 && u < 0.3) || (u > 0.5 && u < 0.56);
  pos.forEach(([x, y], i) => { const off = i === falla && apaga(fu);
    if (!off) for (let j = -4; j <= 4; j++) for (let q = -4; q <= 4; q++) { const d = Math.hypot(q, j); if (d > 2.5 && d < 5 && f_esB4(x + q, y + j) < (5 - d) / 6) f_esTine(R, x + q, y + j, f_ES.bombilla, 0.45); }
    R.disco(x + 0.5, y + 0.5, 2.6, C.k); R.disco(x + 0.5, y + 0.5, 2, off ? f_ES.bombillaA : f_ES.bombilla); if (!off) { R.pset(x - 1, y - 1, f_ES.bombillaL); R.pset(x, y - 1, f_ES.bombillaL); R.pset(x + 1, y + 1, f_ES.bombillaS); } });
}

// el cristal del espejo con el reflejo de la sala de enfrente (x0–x1 × y0–y1): degradado azulado tramado, la puerta
// iluminada (px: su x, en fracción del ancho), el perchero con fundas y una lámpara; tocador: el tocador de enfrente
// reflejado (espejo con bombillas y el sillón vacío), para el espejo grande
function f_esReflejo(R, x0, y0, x1, y1, px, tocador = false) {
  const P = f_ES, K = C.k, W = x1 - x0, H = y1 - y0, yt = Math.round(y0 + H * 0.1), ys = Math.round(y0 + H * 0.78);
  // la sala de enfrente, vista en el cristal: el techo con sus focos, la pared de ladrillo y el damero, todo tintado de azul
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    let c;
    if (y < yt) c = (x - x0) % 24 === 12 && y === yt - 2 ? P.bombilla : P.techoM;
    else if (y < ys) { const fila = Math.floor(y / 4), bx = x + (fila % 2) * 4; c = y % 4 === 3 || bx % 8 === 7 ? P.mortero : h(Math.floor(bx / 8), fila, 112) < 0.3 ? P.ladrilloS : P.ladrillo; }
    else { const d = y - ys + 3, u = Math.floor((x - (x0 + x1) / 2) / d * 4), z = Math.floor(30 / d); c = (u + z) % 2 ? P.baldosaN : P.baldosa; }
    let m = 0.62 + (y - y0) / H * 0.12; if (f_esB4(x, y) < 0.3) m += 0.06;
    R.pset(x, y, f_esMezcla(c, y < yt ? P.cristalS : P.cristal, m));
  }
  // los focos del techo reflejados, con su halo
  for (let x = x0 + 12; x < x1; x += 24) for (let j = 0; j < 5; j++) for (let i = -4; i <= 4; i++) if (Math.abs(i) + j < 5 && f_esB4(x + i, yt + j) < 0.5 - j * 0.1) f_esTine(R, x + i, yt - 1 + j, P.bombilla, 0.3);
  // la puerta de enfrente, abierta a un pasillo iluminado, con su estrella
  const dx0 = Math.round(x0 + W * px), dw = Math.max(10, Math.round(W * 0.2)), dt = Math.round(y0 + H * 0.24);
  for (let y = dt; y <= ys; y++) for (let x = dx0; x <= dx0 + dw; x++) { const marco = x - dx0 < 2 || dx0 + dw - x < 2 || y - dt < 2;
    R.pset(x, y, marco ? f_esMezcla(P.puertaS, P.cristal, 0.4) : f_esMezcla(hex('#f0e4c8'), P.cristalL, 0.25 + (y - dt) / (ys - dt) * 0.25)); }
  R.disco(dx0 + dw / 2, dt - 4, 1.6, f_esMezcla(C.oro, P.cristal, 0.3));
  // el perchero con las fundas y la lámpara de pie de enfrente
  const rx = px < 0.5 ? x0 + Math.round(W * 0.6) : x0 + Math.round(W * 0.08), rw = Math.round(W * 0.3), ry = Math.round(y0 + H * 0.28);
  for (let x = rx; x <= rx + rw; x++) R.pset(x, ry, f_esMezcla(P.cromo, P.cristal, 0.4));
  for (const xx of [rx, rx + rw]) for (let y = ry; y <= ys + 2; y++) R.pset(xx, y, f_esMezcla(P.cromoS, P.cristal, 0.4));
  const nb = Math.max(3, Math.floor(rw / 7));
  for (let k = 0; k < nb; k++) { const fx = rx + 2 + k * Math.floor(rw / nb), fw = Math.max(3, Math.floor(rw / nb) - 2), al = Math.round(H * (0.34 + h(k, 4, 113) * 0.12));
    for (let y = ry + 2; y < ry + 2 + al; y++) for (let x = fx; x < fx + fw; x++) R.pset(x, y, f_esMezcla(x === fx ? hex('#a8acb8') : hex('#d8dce4'), f_esJERSEY[(k * 3 + 1) % 8], y > ry + 6 && x > fx && x < fx + fw - 1 ? 0.45 : 0.1));
    for (let y = ry + 2; y < ry + 2 + al; y++) for (let x = fx; x < fx + fw; x++) R.pset(x, y, f_esMezcla(R.pget(x, y), P.cristal, 0.45)); }
  const lx = px < 0.5 ? x1 - Math.round(W * 0.06) : x0 + Math.round(W * 0.5); if (lx < x1 - 3) { for (let y = Math.round(y0 + H * 0.3); y <= ys; y++) R.pset(lx, y, f_esMezcla(P.cromoS, P.cristal, 0.4)); R.disco(lx, y0 + H * 0.26, 3.5, f_esMezcla(P.bombilla, P.cristalL, 0.2)); R.pset(lx - 1, Math.round(y0 + H * 0.24), C.blanco); }
  // en el espejo grande, el tocador de enfrente reflejado: su espejo con el marco de bombillas pequeñas y el sillón vacío
  if (tocador) { const cx = Math.round(x0 + W * 0.43), mw = Math.round(W * 0.1), my0 = Math.round(y0 + H * 0.24), my1 = Math.round(y0 + H * 0.52);
    for (let y = my0; y <= my1; y++) for (let x = cx - mw; x <= cx + mw; x++) { const b = x - cx + mw < 2 || cx + mw - x < 2 || y - my0 < 2 || my1 - y < 2;
      R.pset(x, y, b ? (((x + y) % 4 === 0) ? f_esMezcla(P.bombilla, P.cristalL, 0.2) : f_esMezcla(K, P.cristal, 0.45)) : f_esMezcla(P.cristalL, P.cristal, 0.5 + (y - my0) / (my1 - my0) * 0.3)); }
    for (let y = my1 + 1; y <= my1 + 3; y++) for (let x = cx - mw - 4; x <= cx + mw + 4; x++) R.pset(x, y, f_esMezcla(y === my1 + 1 ? P.encimera : P.mueble, P.cristal, 0.45));
    for (let y = my1 + 4; y <= ys; y++) for (let x = cx - mw - 3; x <= cx + mw + 3; x++) R.pset(x, y, f_esMezcla((x - cx) % 8 === 0 ? P.muebleS : P.mueble, P.cristal, 0.5));
    const sc = f_esMezcla(P.cuero, P.cristal, 0.4), sl = f_esMezcla(P.cueroL, P.cristalL, 0.35), sy = ys - 2;
    for (let y = sy - 18; y <= sy; y++) { const w = y < sy - 14 ? 3 : y > sy - 4 ? 8 : 6; for (let x = cx - w; x <= cx + w; x++) R.pset(x, y, x === cx - w || y === sy - 18 ? sl : sc); }
    for (let y = sy; y <= ys + 6 && y <= y1; y++) R.pset(cx, y, f_esMezcla(P.cromo, P.cristal, 0.4)); }
}

// los brillos que se deslizan por un cristal (x0–x1 × y0–y1)
function f_esBrillos(R, t, x0, y0, x1, y1, k) {
  const W = x1 - x0, off = ((t * 6 + k * 37) % (W + 60)) - 30;
  for (let y = y0; y <= y1; y++) for (const [d, a] of [[0, 0.32], [3, 0.2], [9, 0.14]]) for (let w = 0; w < (d === 0 ? 2 : 1); w++) { const x = Math.round(x0 + off + d + w + (y1 - y) * 0.7); if (x >= x0 && x <= x1) f_esTine(R, x, y, C.blanco, a); }
}

// el reloj de pared grande (centro cx, cy; radio r): aro negro con su brillo y su sombra en la pared, esfera blanca con las
// marcas y los números 12 3 6 9, la aguja larga (vueltas: cuántas vueltas lleva desde el comienzo), la corta, el
// segundero rojo a saltos; prisa (0–1): la estela de la aguja larga y las rayas de movimiento; espejo: gira al revés
function f_esReloj(R, cx, cy, r, vueltas, t, prisa = 0) {
  const { disco, pset, linea } = R, K = C.k;
  for (let j = -r; j <= r + 3; j++) for (let i = -r; i <= r + 3; i++) if (Math.hypot(i - 2, j - 3) < r + 1 && Math.hypot(i, j) > r && f_esB4(cx + i, cy + j) < 0.6) f_esTine(R, cx + i, cy + j, K, 0.35);
  disco(cx, cy, r + 1, K); disco(cx, cy, r, (x, y) => (x + y < cx + cy - r * 0.9 ? hex('#6a6a7a') : hex('#3a3a46'))); disco(cx, cy, r - 2, K);
  disco(cx, cy, r - 3, (x, y) => (x + y > cx + cy + r * 0.5 ? hex('#e6e0d4') : C.blanco));
  for (let k = 0; k < 60; k++) { const a = k * Math.PI / 30, q = r - 4; if (k % 5) { if (r > 13 && k % 1 === 0 && k % 2 === 0) pset(Math.round(cx + Math.cos(a) * q), Math.round(cy + Math.sin(a) * q), C.grisL); continue; }
    pset(Math.round(cx + Math.cos(a) * q), Math.round(cy + Math.sin(a) * q), K); pset(Math.round(cx + Math.cos(a) * (q - 1)), Math.round(cy + Math.sin(a) * (q - 1)), k % 15 ? C.grisS : K); }
  if (r >= 13) { f_esCifra(R, 12, cx - 3, cy - r + 6, K); f_esCifra(R, 3, cx + r - 9, cy - 2, K); f_esCifra(R, 6, cx - 1, cy + r - 11, K); f_esCifra(R, 9, cx - r + 7, cy - 2, K); }
  const am = vueltas * Math.PI * 2 - Math.PI / 2 + 0.6, ah = (vueltas / 12 + 0.27) * Math.PI * 2 - Math.PI / 2, as = Math.floor(t) * Math.PI / 30 - Math.PI / 2;
  // la estela de la aguja larga cuando el reloj corre
  if (prisa > 0) { for (let s = 1; s <= 10; s++) { const a = am - s * 0.12 * (0.5 + prisa), m = (1 - s / 11) * prisa; for (let d = 3; d < r - 4; d++) { const x = Math.round(cx + Math.cos(a) * d), y = Math.round(cy + Math.sin(a) * d); if (f_esB4(x, y) < m) pset(x, y, hex('#8a8a9a')); } }
    for (let k = 0; k < 3; k++) { const a0 = am - 0.6 + k * 2.1 + t * 3; for (let a = a0; a < a0 + 0.9 * prisa; a += 0.05) pset(Math.round(cx + Math.cos(a) * (r + 4)), Math.round(cy + Math.sin(a) * (r + 4)), C.blanco); } }
  const aguja = (a, l, g) => { for (let q = -g; q <= g; q++) linea(cx + Math.round(Math.cos(a + Math.PI / 2) * q * 0.6), cy + Math.round(Math.sin(a + Math.PI / 2) * q * 0.6), Math.round(cx + Math.cos(a) * l), Math.round(cy + Math.sin(a) * l), K); };
  aguja(ah, r * 0.45, 1); aguja(am, r - 5, 1);
  linea(Math.round(cx - Math.cos(as) * 2), Math.round(cy - Math.sin(as) * 2), Math.round(cx + Math.cos(as) * (r - 4)), Math.round(cy + Math.sin(as) * (r - 4)), C.rojo);
  disco(cx, cy, 1.6, C.rojo); pset(cx, cy, C.oroL);
}

// la encimera con sus cosas (x0–x1, el tablero en y; k para variar): brochas en su bote, botes de crema, polvos, la
// paleta de sombras, la esponja, la laca, el bote de pintura azul, la hoja de plantillas de los tatuajes y las cabezas de
// porexpán con peluca (en xs); devuelve dónde quedó la taza (para el vapor)
function f_esCosas(R, y, items) {
  const { rect, pset, disco, linea } = R, P = f_ES, K = C.k;
  for (const [tipo, x, v = 0] of items) {
    if (tipo === 'brochas') { rect(x, y - 8, x + 6, y - 1, K); rect(x + 1, y - 7, x + 5, y - 1, hex('#d8c8b0')); rect(x + 1, y - 7, x + 1, y - 1, C.blanco);
      for (const [dx, al, c] of [[1, 15, hex('#2a2a2a')], [3, 13, hex('#e8c8a0')], [5, 16, hex('#8a5a3a')], [2, 11, hex('#c88a5a')]]) { linea(x + dx, y - 8, x + dx + (dx - 3) * 0.6, y - al + 2, C.maderaS); rect(x + dx - 1 + Math.round((dx - 3) * 0.6), y - al - 1, x + dx + Math.round((dx - 3) * 0.6), y - al + 1, c); } }
    else if (tipo === 'botes') { [[0, 5, hex('#e8a0b0')], [6, 4, C.blanco], [11, 6, hex('#c8a07a')]].forEach(([dx, al, c]) => { rect(x + dx, y - al - 1, x + dx + 4, y - 1, K); rect(x + dx + 1, y - al, x + dx + 3, y - 1, c); rect(x + dx, y - al - 2, x + dx + 4, y - al - 1, K); rect(x + dx + 1, y - al - 2, x + dx + 3, y - al - 2, C.oro); pset(x + dx + 1, y - al, C.blanco); }); }
    else if (tipo === 'paleta') { rect(x, y - 3, x + 14, y - 1, K); for (let k = 0; k < 6; k++) rect(x + 1 + k * 2 + (k > 2 ? 1 : 0), y - 2, x + 2 + k * 2 + (k > 2 ? 1 : 0) - 1, y - 2, [hex('#c87a5a'), hex('#e8b090'), hex('#a85a6a'), P.azulPint, hex('#6a4a8a'), hex('#e8d8b0')][k]); rect(x + 2, y - 7, x + 14, y - 4, K); rect(x + 3, y - 6, x + 13, y - 4, hex('#9aa8bc')); pset(x + 4, y - 6, C.blanco); }
    else if (tipo === 'laca') { rect(x, y - 13, x + 4, y - 1, K); rect(x + 1, y - 12, x + 3, y - 1, hex('#c83a6a')); rect(x + 1, y - 12, x + 1, y - 2, hex('#e87aa0')); rect(x + 1, y - 15, x + 3, y - 14, P.cromo); pset(x + 2, y - 16, K); }
    else if (tipo === 'azul') { rect(x, y - 8, x + 7, y - 1, K); rect(x + 1, y - 7, x + 6, y - 1, P.azulPint); rect(x + 1, y - 7, x + 2, y - 1, P.azulPintL); rect(x - 1, y - 10, x + 8, y - 8, K); rect(x, y - 9, x + 7, y - 9, hex('#e8e8f0')); pset(x + 4, y - 4, C.blanco); pset(x + 3, y - 4, C.blanco); }
    else if (tipo === 'plantilla') { rect(x, y - 2, x + 16, y - 1, K); rect(x + 1, y - 2, x + 15, y - 2, C.blanco); for (let k = 0; k < 4; k++) { pset(x + 2 + k * 4, y - 3, P.azulPint); pset(x + 3 + k * 4, y - 4, P.azulPint); pset(x + 4 + k * 4, y - 3, P.azulPint); } }
    else if (tipo === 'esponja') { disco(x + 3, y - 3, 3, K); disco(x + 3, y - 3, 2.4, hex('#f0c8a0')); pset(x + 2, y - 4, hex('#f8e0c8')); pset(x + 4, y - 2, hex('#d8a880')); }
    else if (tipo === 'cabeza') { const pelo = v ? hex('#2a2a48') : hex('#c8401e'), peloL = v ? hex('#4a4a78') : hex('#f06a3a');
      rect(x + 2, y - 4, x + 9, y - 1, K); rect(x + 3, y - 3, x + 8, y - 1, P.porexS); rect(x + 4, y - 7, x + 7, y - 4, P.porex);
      disco(x + 5.5, y - 12, 5, K); disco(x + 5.5, y - 12, 4.3, P.porex); pset(x + 4, y - 12, P.porexS); pset(x + 7, y - 12, P.porexS); pset(x + 6, y - 10, P.porexS);
      for (let j = -6; j <= (v ? -12 + 6 : 2); j++) for (let i = -6; i <= 6; i++) { const yy = y - 12 + j, xx = Math.round(x + 5.5 + i), d = Math.hypot(i, Math.min(0, j + 2) * 1.1);
        if (j < -2 ? d < 6.2 && d > (j < -4 ? 0 : 4) : Math.abs(i) >= 4 && Math.abs(i) <= 6) pset(xx, yy, (i + j) % 3 === 0 ? peloL : pelo); } }
    else if (tipo === 'taza') { rect(x, y - 6, x + 5, y - 1, K); rect(x + 1, y - 5, x + 4, y - 1, C.blanco); rect(x + 1, y - 5, x + 4, y - 5, hex('#5a3a20')); rect(x + 6, y - 5, x + 7, y - 3, K); pset(x + 2, y - 3, C.rojo); }
    else if (tipo === 'secador') { rect(x, y - 6, x + 10, y - 2, K); rect(x + 1, y - 5, x + 9, y - 3, hex('#3a3a46')); rect(x + 1, y - 5, x + 9, y - 5, hex('#6a6a7a')); rect(x + 6, y - 2, x + 8, y - 1, K); disco(x + 1, y - 4, 2.5, K); }
  }
}

// el vapor de una taza (x, y: el borde) que sube y se deshace
function f_esVapor(R, t, x, y) {
  for (let i = 0; i < 9; i++) { const u = ((t * 0.6 + i / 9) % 1), yy = Math.round(y - u * 14), xx = Math.round(x + Math.sin(u * 7 + t * 1.6 + i) * 2 * u); if (h(i, Math.floor(t * 2), 106) < 0.8 - u * 0.5) f_esTine(R, xx, yy, C.blanco, 0.55 - u * 0.4); }
}

// el perchero con las fundas del vestuario (x0–x1; la barra en y; el suelo en s) que se mecen con el aire acondicionado
function f_esPerchero(R, t, x0, x1, y, s) {
  const { rect, pset } = R, P = f_ES, K = C.k;
  for (const x of [x0, x1]) { rect(x - 1, y, x + 1, s - 3, K); rect(x, y, x, s - 3, P.cromo); R.disco(x, s - 1, 1.6, K); }
  rect(x0 - 4, s - 4, x0 + 4, s - 3, K); rect(x1 - 4, s - 4, x1 + 4, s - 3, K);
  rect(x0 - 1, y - 1, x1 + 1, y + 1, K); rect(x0, y, x1, y, P.cromoL);
  const colores = [hex('#2a4a9a'), hex('#a82a2a'), hex('#1c1c24'), hex('#d8a830'), hex('#3a7a4a')];
  for (let k = 0; k < 5; k++) { const fx = x0 + 3 + k * 7, al = 46 + Math.round(h(k, 1, 107) * 14), sw = Math.sin(t * 0.7 + k * 1.3) * 1.2;
    pset(fx + 3, y - 2, K); pset(fx + 3, y - 1, P.cromoS); R.linea(fx, y + 3, fx + 3, y + 1, P.cromoS); R.linea(fx + 6, y + 3, fx + 3, y + 1, P.cromoS);
    for (let j = 3; j < al; j++) { const off = Math.round(sw * j / al); for (let i = 0; i < 7; i++) { const x = fx + i + off, borde = i === 0 || i === 6, c = borde ? hex('#8a8a96') : (i === 3 ? hex('#b8b8c4') : (j > 8 && j < al - 8 && i > 1 && i < 5) ? f_esMezcla(hex('#d8dce4'), colores[k], 0.55) : (i + j) % 7 === 0 ? hex('#f4f4f8') : hex('#d8dce4')); pset(x, y + j, c); }
      if (j === al - 1) for (let i = 0; i < 7; i++) pset(fx + i + off, y + j, hex('#8a8a96')); } }
}

// la puerta del camerino con su estrella y el ventanuco (lo de fuera, vivo: gente del rodaje que pasa)
function f_esPuerta(R, t, x0, y0, x1, y1) {
  const { rect, pset } = R, P = f_ES, K = C.k;
  rect(x0 - 2, y0 - 2, x1 + 2, y1, K); rect(x0 - 1, y0 - 1, x1 + 1, y1, hex('#d8d0c0')); rect(x0, y0, x1, y1, K); rect(x0 + 1, y0 + 1, x1 - 1, y1, P.puerta); rect(x0 + 1, y0 + 1, x0 + 2, y1, P.puertaL); rect(x1 - 2, y0 + 1, x1 - 1, y1, P.puertaS);
  rect(x0 + 1, y1 - 8, x1 - 1, y1 - 2, P.cromoS); rect(x0 + 1, y1 - 8, x1 - 1, y1 - 8, P.cromoL);
  rect(x1 - 6, y0 + 46, x1 - 3, y0 + 48, K); rect(x1 - 6, y0 + 46, x1 - 4, y0 + 46, P.cromoL);
  const sx = Math.round((x0 + x1) / 2), sy = y0 + 7; R.poligono([[sx, sy - 5], [sx + 1.6, sy - 1.6], [sx + 5, sy - 1.4], [sx + 2.4, sy + 1], [sx + 3.2, sy + 4.6], [sx, sy + 2.6], [sx - 3.2, sy + 4.6], [sx - 2.4, sy + 1], [sx - 5, sy - 1.4], [sx - 1.6, sy - 1.6]], C.oro); pset(sx - 1, sy - 2, C.oroL);
}

function f_esVentanuco(R, t, x0, y0, x1, y1) {
  const { pset } = R, K = C.k;
  R.recorte([x0, y0, x1, y1]);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) pset(x, y, y > y1 - 4 ? hex('#8a8494') : (x + Math.floor(y / 4)) % 9 === 0 ? hex('#c8c0b0') : hex('#e8e0cc'));
  for (let k = 0; k < 2; k++) { const md = (v, q) => ((v % q) + q) % q, u = md(t * (0.11 + k * 0.05) + k * 0.47, 1), x = Math.round(x0 - 10 + u * (x1 - x0 + 22)), y = y1 - 1;
    const c = k ? hex('#3a4a6a') : hex('#4a3a3a'); for (let j = 0; j < 12; j++) for (let i = -2; i <= 2; i++) if (j > 3 || Math.abs(i) < 2) pset(x + i, y - 12 + j, j < 4 ? f_esPIEL[k + 1] : c);
    if (!k) { pset(x + 3, y - 6, C.blanco); pset(x + 3, y - 7, C.blanco); pset(x + 4, y - 6, C.blanco); pset(x + 4, y - 7, C.blanco); } else for (let j = 0; j < 3; j++) pset(x - 3, y - 8 + j, K); }
  R.recorte(null);
  for (let i = 0; i < 4; i++) f_esTine(R, x0 + 2 + i, y0 + 5 - i, C.blanco, 0.4);
  R.rect(x0 - 1, y0 - 1, x1 + 1, y0 - 1, K); R.rect(x0 - 1, y1 + 1, x1 + 1, y1 + 1, K); R.rect(x0 - 1, y0, x0 - 1, y1, K); R.rect(x1 + 1, y0, x1 + 1, y1, K);
}

// el monitor de plató en su brazo (x0–x1 × y0–y1): barras de color, el plató con una figurita y el croma verde, con sus
// líneas de barrido y el piloto
function f_esMonitor(R, t, x0, y0, x1, y1) {
  const { rect, pset } = R, K = C.k;
  rect(Math.round((x0 + x1) / 2) - 1, y1 + 1, Math.round((x0 + x1) / 2) + 1, y1 + 6, hex('#3a3a46')); rect(Math.round((x0 + x1) / 2) - 4, y1 + 6, Math.round((x0 + x1) / 2) + 4, y1 + 7, K);
  rect(x0 - 2, y0 - 2, x1 + 2, y1 + 2, K); rect(x0 - 1, y0 - 1, x1 + 1, y1 + 1, hex('#2a2a32'));
  const n = Math.floor(t / 3) % 3, W = x1 - x0;
  if (n === 0) { const cols = ['#e8e8e8', '#e8e83a', '#3ae8e8', '#3ae83a', '#e83ae8', '#e83a3a', '#3a3ae8'].map(hex); for (let x = x0; x <= x1; x++) rect(x, y0, x, y1 - 4, cols[Math.floor((x - x0) / (W + 1) * 7)]); rect(x0, y1 - 3, x1, y1, hex('#1a1a2a')); }
  else if (n === 1) { rect(x0, y0, x1, y1, hex('#1a2238')); rect(x0, y1 - 5, x1, y1, hex('#4a3a2a')); for (let k = 0; k < 3; k++) { const fx = x0 + 6 + k * 9 + Math.round(Math.sin(t + k) * 2); rect(fx, y1 - 12, fx + 2, y1 - 5, f_esJERSEY[k * 2]); rect(fx, y1 - 14, fx + 2, y1 - 13, f_esPIEL[k]); }
    for (let y = y0; y < y1 - 6; y++) if (Math.abs(y - y0 - 3) < 2) for (let x = x0; x <= x1; x++) if (f_esB4(x, y) < 0.3) pset(x, y, hex('#f8f0c0')); }
  else { rect(x0, y0, x1, y1, hex('#2ab84a')); for (let x = x0; x <= x1; x += 6) rect(x, y0, x, y1, hex('#22a042')); const fx = Math.round(x0 + W / 2 + Math.sin(t * 1.5) * 4); rect(fx - 1, y1 - 12, fx + 1, y1, hex('#1a2a4a')); rect(fx - 1, y1 - 14, fx + 1, y1 - 13, f_esPIEL[0]); }
  for (let y = y0 + (Math.floor(t * 20) % 3); y <= y1; y += 3) for (let x = x0; x <= x1; x += 2) f_esTine(R, x, y, K, 0.15);
  pset(x1 - 1, y1 + 1, Math.sin(t * 4) > 0 ? C.rojo : C.rojoS);
}

// el secador de casco en su pie (x: el pie; el casco en y; el suelo en s)
function f_esSecador(R, x, y, s) {
  const { rect, pset, disco } = R, P = f_ES, K = C.k;
  rect(x - 1, y + 10, x + 1, s - 3, K); rect(x, y + 10, x, s - 3, P.cromo);
  rect(x - 8, s - 3, x + 8, s - 2, K); for (const dx of [-7, 7]) disco(x + dx, s - 1, 1.5, K);
  disco(x - 3, y, 12, K); disco(x - 3, y, 11, (px, py) => (px - py < x - y - 8 ? hex('#e8d0e0') : hex('#c8a8c0'))); rect(x - 15, y + 1, x + 9, y + 12, hex('#c8a8c0'));
  rect(x - 16, y + 1, x + 10, y + 1, K); for (let k = 0; k < 6; k++) pset(x - 11 + k * 3, y - 6, hex('#a888a0'));
  rect(x - 14, y + 2, x + 8, y + 3, K); rect(x - 13, y + 2, x + 7, y + 2, hex('#6a5a6a'));
  rect(x + 3, y + 6, x + 8, y + 9, K); rect(x + 4, y + 7, x + 7, y + 8, hex('#3a3a46')); pset(x + 5, y + 7, C.verdeL);
}

// el corcho con la hoja de rodaje clavada (renglones sin letras, una tabla, casillas marcadas)
function f_esCorcho(R, x0, y0, x1, y1) {
  const { rect, pset } = R, K = C.k;
  rect(x0, y0, x1, y1, K); rect(x0 + 1, y0 + 1, x1 - 1, y1 - 1, C.madera); rect(x0 + 2, y0 + 2, x1 - 2, y1 - 2, hex('#c89a62'));
  for (let y = y0 + 2; y <= y1 - 2; y++) for (let x = x0 + 2; x <= x1 - 2; x++) if (h(x, y, 108) < 0.25) pset(x, y, hex('#a87a48'));
  rect(x0 + 4, y0 + 4, x1 - 4, y1 - 3, K); rect(x0 + 5, y0 + 5, x1 - 5, y1 - 4, C.blanco); rect(x0 + 5, y0 + 5, x1 - 5, y0 + 7, hex('#f0d860'));
  for (let y = y0 + 10; y < y1 - 5; y += 3) { rect(x0 + 6, y, x1 - 6 - Math.round(h(y, 1, 109) * 5), y, C.grisL); pset(x0 + 6, y, C.grisS); }
  pset(Math.round((x0 + x1) / 2), y0 + 4, C.rojo); R.disco(x1 - 5, y1 - 6, 1, C.azulL);
}

function f_esMaqFijo(R) {
  const { rect, pset } = R, P = f_ES, K = C.k;
  // el techo de placas, oscuro y tranquilo (debajo va la barra del año)
  for (let y = 0; y <= 9; y++) for (let x = 0; x < 320; x++) pset(x, y, (x % 40 === 0 || y === 9) ? P.techoMS : h(x, y, 110) < 0.08 ? P.techoML : P.techoM);
  rect(0, 10, 319, 10, K);
  f_esLadrillo(R, 0, 11, 319, 133);
  // la luz cálida de las bombillas en la pared alrededor de los espejos
  for (let y = 36; y < 120; y++) for (let x = 64; x < 258; x++) { const d = Math.min(Math.hypot((x - 105) / 50, (y - 74) / 40), Math.hypot((x - 215) / 50, (y - 74) / 40)); if (d < 1 && f_esB4(x, y) < (1 - d) * 0.7) pset(x, y, f_esMezcla(R.pget(x, y), P.bombilla, 0.25)); }
  f_esPuerta(R, 0, 4, 40, 30, 133);
  // los dos tocadores: el marco, el cristal con la sala reflejada, la encimera y el mueble de cajones
  for (const [a, b, px] of [[70, 140, 0.1], [180, 250, 0.6]]) { rect(a, 46, b, 100, K); rect(a + 1, 47, b - 1, 99, hex('#2a2630')); rect(a + 1, 47, b - 1, 47, hex('#4a4652')); f_esReflejo(R, a + 6, 52, b - 6, 95, px, false); rect(a + 5, 51, b - 5, 51, K); rect(a + 5, 96, b - 5, 96, K); }
  rect(68, 102, 252, 108, K); rect(69, 103, 251, 105, P.encimera); rect(69, 103, 251, 103, C.blanco); rect(69, 106, 251, 107, P.encimeraS);
  for (let x = 70; x < 251; x++) if (h(x, 1, 111) < 0.08) pset(x, 104, P.encimeraS);
  rect(70, 109, 250, 133, K); rect(71, 109, 249, 131, P.mueble);
  for (let k = 0; k < 6; k++) { const a = 72 + k * 30; rect(a, 111, a + 27, 129, P.muebleS); rect(a, 111, a + 26, 128, P.muebleL); rect(a + 1, 112, a + 26, 128, P.mueble); rect(a + 9, 116, a + 17, 117, P.cromo); pset(a + 9, 116, P.cromoL); for (let y = 113; y < 128; y += 4) pset(a + 3 + (k * 7 + y) % 20, y, P.muebleS); }
  rect(70, 131, 250, 133, K);
  f_esCosas(R, 103, [['cabeza', 72, 0], ['brochas', 86], ['esponja', 94], ['paleta', 118], ['botes', 132], ['secador', 146], ['plantilla', 168], ['taza', 188], ['azul', 220], ['laca', 230], ['cabeza', 238, 1]]);
  f_esCorcho(R, 252, 50, 274, 86);
  f_esDamero(R, 134, 179, 160, 60, [[110, 28], [210, 28]]);
  // las sombras de los muebles en el suelo
  for (let y = 134; y < 140; y++) for (let x = 0; x < 320; x++) if (f_esB4(x, y) < 0.35 - (y - 134) * 0.06) pset(x, y, f_esMezcla(R.pget(x, y), K, 0.4));
  for (const x of [105, 215]) f_esSillon(R, x, 140);
}

function f_esMaquillaje(R, t, o) {
  f_esFijo(R, 'maquillaje', () => f_esMaqFijo(R));
  f_esVentanuco(R, t, 11, 54, 23, 76);
  f_esPerchero(R, t, 36, 72, 46, 136);
  for (const [a, b] of [[76, 134], [186, 244]]) f_esBrillos(R, t, a, 52, b, 95, a);
  f_esBombillas(R, t, 73, 49, 137, 97, 8, 1); f_esBombillas(R, t, 183, 49, 247, 97, 8, 2);
  f_esVapor(R, t, 191, 96);
  f_esMonitor(R, t, 286, 56, 314, 72);
  f_esSecador(R, 296, 92, 140);
  f_esReloj(R, 160, 40, 17, o.reloj ?? t / 3600, t, o.prisa ?? 0);
  return { encuadre: 'maquillaje', camara: 'general', suelo: 150, libre: [60, 260], sillones: [{ x: 105, asiento: 140, actor: [98, 150] }, { x: 215, asiento: 140, actor: [208, 150] }],
    reloj: [160, 40, 17], espejos: [[76, 52, 134, 95], [186, 52, 244, 95]], puerta: [4, 40, 30, 133], encimera: 103 };
}

function f_esEspejoFijo(R) {
  const { rect, pset } = R, P = f_ES, K = C.k;
  f_esLadrillo(R, 0, 0, 319, 145);
  for (let y = 10; y < 140; y++) for (let x = 20; x < 290; x++) { const d = Math.hypot((x - 151) / 140, (y - 72) / 70); if (d < 1 && f_esB4(x, y) < (1 - d) * 0.6) pset(x, y, f_esMezcla(R.pget(x, y), P.bombilla, 0.25)); }
  // el marco del espejo y el cristal con la sala reflejada
  rect(34, 22, 268, 122, K); rect(35, 23, 267, 121, hex('#2a2630')); rect(35, 23, 267, 23, hex('#4a4652')); rect(35, 23, 35, 121, hex('#4a4652'));
  rect(40, 30, 262, 116, K); f_esReflejo(R, 41, 31, 261, 115, 0.12, true);
  // en el reflejo: una lámpara de pie encendida y la estrella de la puerta
  R.disco(214, 48, 6, hex('#d8c890')); R.disco(214, 48, 4, hex('#f0e0a8')); rect(213, 54, 215, 100, P.cristalS);
  // la balda de toallas de la izquierda
  rect(2, 62, 30, 64, K); rect(3, 62, 29, 63, C.madera); for (let k = 0; k < 3; k++) { const c = [hex('#f0e8e0'), hex('#a8c8e0'), hex('#e8b0b8')][k]; rect(4, 55 - k * 5, 28, 61 - k * 5, K); rect(5, 56 - k * 5, 27, 60 - k * 5, c); rect(5, 58 - k * 5, 27, 58 - k * 5, f_esMezcla(c, K, 0.15)); }
  rect(2, 92, 30, 94, K); rect(3, 92, 29, 93, C.madera); f_esCosas(R, 92, [['laca', 6], ['botes', 13]]);
  // la encimera, el mueble de cajones y el damero
  rect(30, 121, 272, 127, K); rect(31, 122, 271, 124, P.encimera); rect(31, 122, 271, 122, C.blanco); rect(31, 125, 271, 126, P.encimeraS);
  rect(32, 128, 270, 145, K); rect(33, 128, 269, 144, P.mueble);
  for (let k = 0; k < 6; k++) { const a = 34 + k * 39; rect(a, 130, a + 37, 143, P.muebleS); rect(a, 130, a + 36, 142, P.muebleL); rect(a + 1, 131, a + 36, 142, P.mueble); rect(a + 14, 134, a + 23, 135, P.cromo); pset(a + 14, 134, P.cromoL); }
  f_esCosas(R, 122, [['brochas', 48], ['botes', 60], ['esponja', 80], ['paleta', 92], ['plantilla', 112], ['azul', 196], ['taza', 210], ['laca', 222], ['cabeza', 244, 0]]);
  f_esDamero(R, 146, 179, 160, 80, [[150, 60]]);
  for (let y = 146; y < 150; y++) for (let x = 0; x < 320; x++) if (f_esB4(x, y) < 0.4 - (y - 146) * 0.08) pset(x, y, f_esMezcla(R.pget(x, y), K, 0.4));
  f_esSillon(R, 160, 146);
}

function f_esEspejo(R, t, o) {
  f_esFijo(R, 'espejo', () => f_esEspejoFijo(R));
  // en el reflejo, la gente del rodaje que pasa por la puerta iluminada de enfrente
  R.recorte([69, 48, 114, 114]);
  for (let k = 0; k < 2; k++) { const u = ((t * (0.09 + k * 0.04) + k * 0.5) % 1), x = Math.round(60 + u * 64), c = k ? hex('#5a6a8a') : hex('#7a5a5a');
    for (let j = 0; j < 30; j++) for (let i = -3; i <= 3; i++) if (j > 7 || Math.abs(i) < 3) R.pset(x + i, 82 + j, j < 7 ? f_esMezcla(f_esPIEL[k], f_ES.cristalL, 0.4) : f_esMezcla(c, f_ES.cristal, 0.3)); }
  R.recorte(null);
  f_esBrillos(R, t, 41, 31, 261, 115, 5);
  f_esBombillas(R, t, 37, 26, 265, 118, 12, 3);
  f_esVapor(R, t, 213, 115);
  f_esReloj(R, 296, 80, 14, o.reloj ?? t / 3600, t, o.prisa ?? 0);
  return { encuadre: 'maquillaje', camara: 'espejo', suelo: 156, libre: [60, 260], sillon: { x: 160, asiento: 146, actor: [153, 156] }, reloj: [296, 80, 14], reflejo: [41, 31, 261, 115], encimera: 122 };
}

// la paleta de los cinco sitios: el yeso, el castaño y el cotto de Arcetri con su paisaje de olivos; la tierra, la hierba
// y las hormigas cortadoras del sendero; el bloque pintado, el aluminio y la espuma azul del laboratorio de Duke; el acero
// azul, las tuberías y el armario del imán; la noche del Tíbet con su nieve, sus banderas y el haz
const g1_C = pal({
  blanco: '#ffffff',
  yeso: '#e4cfa2', yesoL: '#f2e2bc', yesoS: '#c8ac7c', yesoD: '#a0845a', grieta: '#8a6c48', ladrillo: '#a85a3a', ladrilloS: '#7a3e28',
  castano: '#6e4426', castanoL: '#946038', castanoS: '#4c2c18', castanoD: '#30190c', zocalo: '#9a5a3e', zocaloS: '#7a4430',
  cotto: '#b8643c', cottoL: '#d2804e', cottoS: '#94482a', cottoJ: '#6a3420', luzSol: '#fff0c0',
  piedra: '#a6a296', piedraL: '#c8c4b6', piedraS: '#78746a',
  cieloT0: '#5e92d4', cieloT1: '#86b2e2', cieloT2: '#b8d6ee', cieloT3: '#e8ecdc',
  monteT: '#9aaec4', monteTS: '#7e94b0', colinaL: '#b2c08a', colina: '#8aa266', colinaS: '#66844e', olivo: '#8e9e7a', olivoS: '#5e6e52', olivoL: '#b4c4a0',
  cipres: '#2c4628', cipresL: '#46663a', villa: '#ecdcb4', villaS: '#c4ae84', teja: '#b4563a',
  papel: '#f2e8ce', papelS: '#d4c4a0', papelD: '#a89876', tinta: '#2e241a', tintaL: '#6a5a44',
  cuero: '#7a4828', cueroL: '#a2663a', cueroS: '#4e2c16', oro: '#d8ae48', oroL: '#f8e08a', laton: '#c8963e', latonL: '#f2cc72', latonS: '#8a6222',
  vela: '#f2ead0', velaS: '#c8bc98', llama: '#ffd860', llamaL: '#fffae0', llamaR: '#f08a30', calido: '#ffd890',
  libroR: '#8a2e24', libroV: '#3e5a36', libroA: '#3a4a6a', libroP: '#d8c8a0', vidrioT: '#2a3a3a',
  // el sendero
  cieloS0: '#6aa6e6', cieloS1: '#9cc8f0', cieloS2: '#d0e8f6', cieloS3: '#f0f4e4',
  pradoB0: '#5e8a3e', pradoB1: '#7aa44c', pradoB2: '#9cbe62', pradoB3: '#c4d888', arbolB: '#4a6e36', arbolBS: '#3a5a2c',
  tierra: '#8a6440', tierraL: '#b08658', tierraS: '#6a4a2e', tierraD: '#4a321e', camino: '#a07c52', caminoL: '#c09a6a',
  hierba: '#5a9a34', hierbaL: '#8ac44c', hierbaS: '#3a7024', hierbaD: '#24501a', hierbaY: '#c4d460',
  hoja: '#5aa83a', hojaL: '#94d460', hojaS: '#3a7a26', hojaV: '#c8ec90',
  hormiga: '#7c3618', hormigaL: '#aa5428', hormigaS: '#4a1c0c', hormigaB: '#e09a68',
  vacaB: '#f4f2ec', vacaBS: '#c8c4bc', vacaN: '#26242a', vacaNL: '#4a4652', hocico: '#e89a9a', hocicoL: '#f8c4c0', hocicoS: '#b86a72', lengua: '#e0707e', lenguaL: '#f4a0aa', lenguaS: '#a84858',
  // Duke
  bloque: '#d8d2c2', bloqueL: '#e8e4d6', bloqueS: '#b4ac9a', bloqueJ: '#9a927e', techoP: '#e0dcd2', techoPS: '#b8b2a6',
  vinilo: '#c4c0b2', viniloL: '#dcd8cc', viniloS: '#a29e90', viniloM: '#8a8678',
  alu: '#b4bac4', aluL: '#d8dce4', aluS: '#8a909c', aluD: '#5e6470', espuma: '#2a4a8a', espumaL: '#4a6ab0', espumaS: '#1a2e5e',
  fibra: '#c6c892', fibraS: '#8a8c5e', cobre: '#d0803c', cobreL: '#ffc27a', cobreS: '#8a4a1e',
  pantallaV: '#0e2a1a', trazaV: '#6af08a', banco: '#3a4048', bancoL: '#5a626e', bancoS: '#262a30', instr: '#c8c4b8', instrS: '#8e8a80', instrA: '#3a6a9a',
  // el imán
  hormigon: '#8a8a86', hormigonL: '#a6a6a0', hormigonS: '#6a6a66', naveP: '#5a6a78', navePS: '#465462', navePL: '#7a8a98',
  imanA: '#4e6a8e', imanAL: '#7a98bc', imanAS: '#34486a', imanAD: '#222e48', tuboAz: '#3a7ac0', tuboAzL: '#7ab4ea', tuboVe: '#3a9a5a', tuboVeL: '#7ad08a',
  amarillo: '#f0c830', amarilloS: '#a88a1a', armario: '#c8c4b4', armarioS: '#9a968a', armarioL: '#e2dece', piloto: '#ff4a3a', pilotoV: '#5aff7a', pilotoA: '#ffc040',
  // el Tíbet
  noche0: '#0a0e26', noche1: '#121a3c', noche2: '#1c2852', noche3: '#2a3a68', via: '#3a4a7e', viaL: '#6a78a8',
  nieveN: '#c8d4ec', nieveNL: '#eef4ff', nieveNS: '#8a9ac0', rocaN: '#3a3a52', rocaNL: '#55557a', rocaNS: '#26263a', montN: '#2e3a62', montNS: '#222a4c',
  cupula: '#c8ccd8', cupulaL: '#eef0f6', cupulaS: '#8a90a6', haz: '#5affd0', hazL: '#d0fff0', hazS: '#2aa890',
  panel: '#2a4a9a', panelL: '#5a86e0', panelS: '#182a62', foil: '#d8a840', foilL: '#ffe08a', foilS: '#8a6418', tierraN: '#14284a', tierraNL: '#2a4a7a', atmos: '#5ab0ff',
});

// los cinco colores de las banderas de oración
const g1_bandera = ['#3a6ad8', '#f4f4f4', '#d83a3a', '#3aa84a', '#f0c830'].map(hex);

// la matriz de Bayer 4 × 4 (umbral 0–1 de cada píxel) y una rampa tramada: v entre 0 y n − 1
const g1_BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

const g1_LUNA = [54, 56, 13];
const g1_um = (x, y) => g1_BY[((y & 3) << 2) | (x & 3)];

const g1_lim = (u) => (u < 0 ? 0 : u > 1 ? 1 : u);

const g1_tono = (ramp, v, x, y) => { let l = Math.floor(v); if (v - l > g1_um(x, y)) l++; return ramp[l < 0 ? 0 : l >= ramp.length ? ramp.length - 1 : l]; };

// mezcla de dos colores (k 0–1)
function g1_mez(a, b, k) {
  const r = ((a & 255) * (1 - k) + (b & 255) * k) | 0, g = (((a >>> 8) & 255) * (1 - k) + ((b >>> 8) & 255) * k) | 0, z = (((a >>> 16) & 255) * (1 - k) + ((b >>> 16) & 255) * k) | 0;
  return (0xff000000 | (z << 16) | (g << 8) | r) >>> 0;
}

// los fondos fijos: cada clave se pinta una sola vez en un búfer de R.nuevo() (con su máscara de cielo) y se copia cada
// fotograma (const prev = R.usar(b); …; R.usar(prev), como en th-comun.js)
const g1_CACHE = new WeakMap();

function g1_capa(R, clave, dibuja) {
  let m = g1_CACHE.get(R); if (!m) g1_CACHE.set(R, (m = {}));
  if (!m[clave]) { const F = { b: R.nuevo(), mask: new Uint8Array(57600) }, prev = R.usar(F.b); dibuja(F.b, F); R.usar(prev); m[clave] = F; }
  return m[clave];
}

// degradado vertical tramado entre y0 e y1 con la lista de colores (escribe en el búfer B)
function g1_degradado(B, y0, y1, cols, x0 = 0, x1 = 319) {
  const n = cols.length - 1;
  for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) { const u = ((y - y0) / Math.max(1, y1 - y0)) * n, i = Math.min(n - 1, u | 0), f = u - i;
    for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) B[y * 320 + x] = f > g1_um(x, y) ? cols[i + 1] : cols[i]; }
}

// un halo de luz (vela, lámpara, haz): mezcla hacia col con fuerza a en el centro, que se apaga hasta el radio r
function g1_halo(R, cx, cy, r, col, a) {
  const P = R.buf;
  for (let y = Math.max(0, Math.floor(cy - r)); y <= Math.min(179, Math.ceil(cy + r)); y++) for (let x = Math.max(0, Math.floor(cx - r)); x <= Math.min(319, Math.ceil(cx + r)); x++) {
    const d = Math.hypot(x - cx, y - cy) / r; if (d >= 1) continue; const k = a * (1 - d) * (1 - d); if (k > 0.02) P[y * 320 + x] = g1_mez(P[y * 320 + x], col, k);
  }
}

// una nube de tres tonos (sombra abajo, cuerpo con la base plana, luz arriba) que solo se pinta donde la máscara es cielo
const g1_BOLAS = [[-0.36, 0.06, 0.24], [0, -0.06, 0.32], [0.34, 0.05, 0.25], [-0.13, -0.2, 0.22], [0.17, -0.17, 0.2], [0.56, 0.12, 0.13], [-0.56, 0.12, 0.12]];

function g1_nube(R, cx, cy, w, cols, mask) {
  const P = R.buf, base = cy + w * 0.16;
  for (let pas = 0; pas < 3; pas++) for (const [dx, dy, f] of g1_BOLAS) {
    const r = f * w * (pas === 2 ? 0.55 : pas === 1 ? 0.92 : 1), ox = cx + dx * w - (pas === 2 ? w * 0.06 : 0), oy = cy + dy * w + (pas === 0 ? 1.6 : pas === 2 ? -w * 0.07 : 0);
    for (let y = Math.floor(oy - r); y <= Math.ceil(oy + r); y++) { if (y < 0 || y > 179 || (pas > 0 && y > base)) continue;
      for (let x = Math.floor(ox - r); x <= Math.ceil(ox + r); x++) { if (x < 0 || x > 319) continue; const d = (x + 0.5 - ox) ** 2 + (y + 0.5 - oy) ** 2, i = y * 320 + x;
        if (d > r * r || (mask && !mask[i])) continue; if (pas === 1 && d > (r - 1.2) ** 2 && g1_um(x, y) < 0.5) continue; P[i] = cols[pas]; } }
  }
}

// las nubes de un cielo: [x0, y, ancho, velocidad] (tres velocidades = tres alturas); span el recorrido en x
function g1_nubes(R, t, mask, lista, cols, span = 440) { for (const [x0, y, w, v] of lista) g1_nube(R, (((x0 + t * v) % span) + span) % span - 60, y, w, cols, mask); }

// una bandada pequeña que cruza (alas arriba y abajo); con máscara, solo por el cielo
function g1_pajaros(R, t, mask, y0, n, v, col, sem = 0) {
  const x0 = ((t * v + sem * 131) % 520) - 70;
  for (let k = 0; k < n; k++) { const x = Math.round(x0 - k * 8 - (k % 2) * 3), y = Math.round(y0 + (k % 2 ? 3 : -1) * Math.ceil(k / 2) + Math.sin(t * 2 + k) * 1.5), a = Math.sin(t * 11 + k * 1.7) > 0 ? -1 : 1;
    for (const [dx, dy] of [[-2, a], [-1, 0], [0, 0], [1, 0], [2, a]]) { const xx = x + dx, yy = y + dy; if (xx < 0 || xx > 319 || yy < 0 || yy > 179) continue; if (!mask || mask[yy * 320 + xx]) R.pset(xx, yy, col); } }
}

// cifras diminutas de 3 × 5 (pantallitas e indicadores): solo dígitos
const g1_DIG = ['111101101101111', '010110010010111', '111001111100111', '111001111001111', '101101111001001', '111100111001111', '111100111101111', '111001001001001', '111101111101111', '111101111001111'];

function g1_cifras(R, txt, x, y, c) { for (const ch of String(txt)) { const g = g1_DIG[ch.charCodeAt(0) - 48]; if (g) for (let j = 0; j < 5; j++) for (let i = 0; i < 3; i++) if (g[j * 3 + i] === '1') R.pset(x + i, y + j, c); x += 4; } }

// elipse sombreada con la luz arriba a la izquierda: cols = [sombra, medio, luz, brillo]; ang la gira
function g1_bola(R, cx, cy, rx, ry, cols, ang = 0) {
  const ca = Math.cos(ang), sa = Math.sin(ang), m = Math.max(rx, ry) + 1;
  for (let y = Math.floor(cy - m); y <= Math.ceil(cy + m); y++) for (let x = Math.floor(cx - m); x <= Math.ceil(cx + m); x++) {
    const dx = x + 0.5 - cx, dy = y + 0.5 - cy, u = (dx * ca + dy * sa) / rx, v = (-dx * sa + dy * ca) / ry, d = u * u + v * v;
    if (d > 1) continue;
    const l = 0.62 - 0.45 * (dx / m) - 0.55 * (dy / m) - d * 0.3 + (g1_um(x, y) - 0.5) * 0.22;
    R.pset(x, y, d > 0.8 && l < 0.55 ? cols[0] : l > 0.92 ? cols[3] : l > 0.52 ? cols[2] : l > 0.2 ? cols[1] : cols[0]);
  }
}

// una línea gruesa (tubo, palo, cable) de grosor w con su luz a un lado: cols = [sombra, medio, luz]
function g1_palo(R, x0, y0, x1, y1, w, cols) {
  const L = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / L, ny = (x1 - x0) / L;
  for (let k = 0; k < w; k++) { const o = k - (w - 1) / 2, c = k === 0 ? cols[2] : k === w - 1 ? cols[0] : cols[1]; R.linea(x0 + nx * o, y0 + ny * o, x1 + nx * o, y1 + ny * o, c); }
}

// gente pequeña de fondo (~10 px): pose 'anda' (de lado, k desfasa el paso) o 'quieto'; cols = [camisa, pantalón, piel, pelo]
function g1_figura(R, x, y, t, cols, o = {}) {
  const [cam, pan, piel, pelo] = cols, an = o.anda !== false, p = an ? Math.floor(t * 5 + (o.k ?? 0)) % 2 : 0, X = Math.round(x), Y = Math.round(y);
  // con pset (no con rect) para que respete R.recorte cuando pasa por una ventana
  const ps = (a, b, col) => R.pset(a, b, col), rr = (a, b, c, d, col) => { for (let yy = b; yy <= d; yy++) for (let xx = a; xx <= c; xx++) R.pset(xx, yy, col); };
  rr(X - 1, Y - 3, X - 1, Y, pan); rr(X + 1, Y - 3, X + 1, Y, pan); if (p) { ps(X - 2, Y, pan); ps(X + 2, Y - 1, pan); }
  rr(X - 2, Y - 8, X + 2, Y - 4, cam); ps(X + 2, Y - 4, piel); ps(X - 2, Y - 4 + p, piel);
  rr(X - 1, Y - 11, X + 1, Y - 9, piel); rr(X - 1, Y - 12, X + 1, Y - 12, pelo); ps(X - 2, Y - 11, pelo);
}
// el paisaje de la Toscana por un hueco (x0–x1, y0–y1): cielo tramado, montes lejanos con la cúpula de Florencia, colinas
// de olivos en hileras, cipreses, una villa con su torre, un muro de piedra y viñas; marca el cielo en la máscara F.mask
function g1_toscana(B, F, R, x0, y0, x1, y1) {
  const G = g1_C, H = y1 - y0, yh = y0 + Math.round(H * 0.42);
  g1_degradado(B, y0, yh + 4, [G.cieloT0, G.cieloT1, G.cieloT2, G.cieloT3], x0, x1);
  for (let y = y0; y <= yh + 4; y++) for (let x = x0; x <= x1; x++) F.mask[y * 320 + x] = 1;
  const cl = (x, y, c) => { if (x >= x0 && x <= x1 && y >= y0 && y <= y1) { B[y * 320 + x] = c; F.mask[y * 320 + x] = 0; } };
  const perfil = (fy, cols, base) => { for (let x = x0; x <= x1; x++) { const top = Math.round(fy(x)); for (let y = top; y <= y1; y++) cl(x, y, typeof cols === 'function' ? cols(x, y, top) : cols); } };
  // los montes lejanos, azulados, y la cúpula de Florencia con su campanile, chiquitos en la bruma
  perfil((x) => yh - 3 + Math.sin(x * 0.07) * 2 + Math.sin(x * 0.19 + 1) * 1.2, (x, y, top) => (y === top ? G.cieloT2 : (x + y) % 5 === 0 ? G.monteTS : G.monteT));
  const dx = x0 + Math.round((x1 - x0) * 0.3);
  for (let j = 0; j < 4; j++) for (let i = -3 + Math.ceil(j * 0.8); i <= 3 - Math.ceil(j * 0.8); i++) cl(dx + i, yh - 3 - j, j === 3 ? G.monteTS : G.villaS);
  cl(dx, yh - 7, G.monteTS); for (let j = 0; j < 7; j++) cl(dx + 6, yh - 3 - j, G.villaS); cl(dx + 6, yh - 10, G.monteTS);
  // las colinas de olivos, en tres términos, con sus hileras (puntos de copa con luz y sombra) y los cipreses
  const capas = [[yh + 3, 0.05, 2.6, G.colinaL, G.colina, 0.5], [yh + Math.round(H * 0.16), 0.034, 4, G.colina, G.colinaS, 0.75], [yh + Math.round(H * 0.32), 0.022, 5, G.colinaS, G.cipresL, 1]];
  capas.forEach(([b, f, a, c1, c2, esc], n) => {
    perfil((x) => b + Math.sin(x * f + n * 2) * a + Math.sin(x * f * 2.7 + n) * a * 0.4, (x, y, top) => (y - top < 1 ? c1 : g1_um(x, y) < 0.2 + (y - top) * 0.02 ? c2 : c1));
    for (let fila = 0; fila < 3; fila++) for (let x = x0 + ((fila * 3 + n * 2) % 6); x <= x1; x += Math.round(5 + n * 1.5)) {
      const top = Math.round(b + Math.sin(x * f + n * 2) * a + Math.sin(x * f * 2.7 + n) * a * 0.4) + 2 + fila * Math.round(3 + n * 1.5);
      if (top > y1 - 1) continue; cl(x, top, G.olivo); cl(x + 1, top, G.olivoS); cl(x, top - 1, G.olivoL); if (esc >= 0.75) { cl(x - 1, top, G.olivo); cl(x, top + 1, G.olivoS); }
    }
  });
  // la villa con tejado de teja y su torre, y los cipreses en fila junto al camino
  const vx = x0 + Math.round((x1 - x0) * 0.62), vy = yh + Math.round(H * 0.2);
  for (let y = vy - 6; y <= vy; y++) for (let x = vx - 7; x <= vx + 7; x++) cl(x, y, x > vx + 3 ? G.villaS : G.villa);
  for (let x = vx - 8; x <= vx + 8; x++) cl(x, vy - 7, G.teja); for (let y = vy - 12; y <= vy - 7; y++) for (let x = vx - 3; x <= vx; x++) cl(x, y, x === vx ? G.villaS : G.villa);
  for (let x = vx - 4; x <= vx + 1; x++) cl(x, vy - 13, G.teja); for (const [wx, wy] of [[vx - 5, vy - 4], [vx - 1, vy - 4], [vx + 3, vy - 4], [vx - 2, vy - 10]]) cl(wx, wy, G.castanoS);
  for (let k = 0; k < 6; k++) { const cx = x0 + 4 + k * Math.round((x1 - x0) / 6) + (k % 2) * 2, by = yh + Math.round(H * (0.3 + (k % 3) * 0.05)), hh = 9 + (k % 3) * 3;
    for (let j = 0; j < hh; j++) { const w = j < 2 ? 0 : j > hh - 3 ? 0 : 1; for (let i = -w; i <= w + (j > 3 && j < hh - 4 ? 1 : 0); i++) cl(cx + i, by - j, i > 0 ? G.cipres : G.cipresL); } cl(cx, by + 1, G.castanoS); }
  // el muro de piedra seca y las viñas del primer término
  const my = y1 - Math.round(H * 0.18);
  for (let x = x0; x <= x1; x++) { cl(x, my, G.piedraL); cl(x, my + 1, (x % 4) ? G.piedra : G.piedraS); cl(x, my + 2, (x % 3) ? G.piedraS : G.piedra); }
  for (let y = my + 3; y <= y1; y++) for (let x = x0; x <= x1; x++) cl(x, y, (x + (y >> 1)) % 6 === 0 ? G.cipresL : (y + x) % 3 === 0 ? G.colinaS : G.colina);
  for (let x = x0 + 2; x <= x1; x += 6) for (let y = my + 4; y <= y1; y += 2) cl(x, y, G.castanoS);
}

// el yeso de una pared (x0–x1, y0–y1): manchas grandes, grano fino, luz que entra por la izquierda (lx: dónde está la
// ventana) y oscurece hacia las esquinas
function g1_yeso(B, x0, y0, x1, y1, lx = 70) {
  const G = g1_C, r = [G.yesoD, G.yesoS, G.yeso, G.yesoL];
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const v = 1.75 + 0.35 * Math.sin(x * 0.045 + y * 0.03) + 0.3 * Math.sin(x * 0.013 - y * 0.07 + 2) + (h(x >> 2, y >> 2, 3) - 0.5) * 0.5 + (h(x, y, 4) - 0.5) * 0.35
      - Math.abs(x - lx) * 0.0035 - Math.max(0, 40 - (y - y0)) * 0.012;
    B[y * 320 + x] = g1_tono(r, v, x, y);
  }
}

// una grieta del yeso: un camino que baja quebrándose
function g1_grieta(R, x, y, n, k) { let X = x, Y = y; for (let i = 0; i < n; i++) { R.pset(X, Y, g1_C.grieta); if (h(i, k) > 0.7) R.pset(X + 1, Y, g1_C.yesoS); X += h(i, k, 1) < 0.35 ? -1 : h(i, k, 1) > 0.7 ? 1 : 0; Y++; } }

// la esfera armilar sobre su pie de latón: los anillos giran despacio (t) alrededor del eje inclinado
function g1_armilar(R, cx, cy, r, t) {
  const G = g1_C, L = (a, b, c) => R.linea(Math.round(a[0]), Math.round(a[1]), Math.round(b[0]), Math.round(b[1]), c);
  R.rect(cx - 1, cy + r, cx + 1, cy + r + 6, G.latonS); R.rect(cx - 5, cy + r + 6, cx + 5, cy + r + 7, G.laton); R.rect(cx - 6, cy + r + 8, cx + 6, cy + r + 8, G.latonS);
  const anillo = (f, col, colS) => { let p = null; for (let k = 0; k <= 40; k++) { const q = f(k / 40 * Math.PI * 2); if (p) L(p, q, q[2] > 0 ? col : colS); p = q; } };
  const inc = 0.41, rot = t * 0.5;
  // el meridiano fijo, el horizonte, la eclíptica y el coluro que giran
  anillo((a) => [cx + Math.cos(a) * r * 0.25, cy + Math.sin(a) * r, Math.cos(a)], G.latonL, G.latonS);
  anillo((a) => [cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.28, Math.sin(a)], G.laton, G.latonS);
  anillo((a) => { const x = Math.cos(a) * r, z = Math.sin(a) * r; const xr = x * Math.cos(rot) - z * Math.sin(rot), zr = x * Math.sin(rot) + z * Math.cos(rot); return [cx + xr, cy + zr * 0.3 + x * Math.sin(inc) * 0.8, zr]; }, G.oroL, G.latonS);
  anillo((a) => { const y = Math.cos(a) * r, z = Math.sin(a) * r; return [cx + z * Math.sin(rot + 1.2) * 0.9, cy + y, z * Math.cos(rot + 1.2)]; }, G.laton, G.latonS);
  R.disco(cx, cy, 2, G.cobre); R.pset(cx - 1, cy - 1, G.cobreL); L([cx - r * 0.5, cy + r * 0.95], [cx + r * 0.5, cy - r * 0.95], G.latonS);
}

// la vela en su palmatoria de latón, con la llama que tiembla y su halo cálido (en el plano de delante del fondo)
function g1_vela(R, x, y, t, alto = 10, s = 1) {
  const G = g1_C, f = Math.sin(t * 13) * 0.5 + Math.sin(t * 7.3) * 0.5;
  g1_halo(R, x, y - alto - 4, 22 * s, G.calido, 0.32 + f * 0.04);
  R.rect(x - 5 * s, y - 1, x + 5 * s, y, G.latonS); R.rect(x - 4 * s, y - 2, x + 4 * s, y - 2, G.laton); R.rect(x - 4 * s, y - 2, x - 2 * s, y - 2, G.latonL);
  R.rect(x + 5 * s, y - 4, x + 6 * s, y - 2, G.laton);
  R.rect(x - 1 * s, y - alto, x + 1 * s, y - 3, G.vela); R.rect(x + 1 * s, y - alto, x + 1 * s, y - 3, G.velaS); R.pset(x - 1 * s, y - alto + 2, G.velaS); R.pset(x + 1 * s, y - alto + 3, G.velaS);
  R.pset(x, y - alto - 1, G.tinta);
  const fx = x + Math.round(f * 0.8), hh = 4 + (f > 0.4 ? 1 : 0) + s;
  for (let j = 0; j < hh; j++) { const w = j < 2 ? 1 : j < hh - 1 ? 0 : 0; for (let i = -w; i <= w; i++) R.pset(fx + i + (j > hh - 3 ? Math.round(f) : 0), y - alto - 2 - j, j < 1 ? G.llamaR : j < hh - 2 && i === 0 ? G.llamaL : G.llama); }
}

// el estudio de Galileo, plano general: lo fijo (en un búfer)
function g1_galileoFijo(B, F, R, lamina) {
  const G = g1_C, { rect, pset, linea, poligono, disco } = R;
  // el techo de tablas de castaño con sus vigas (oscuro y tranquilo: arriba está la barra del año)
  for (let y = 0; y <= 13; y++) for (let x = 0; x < 320; x++) B[y * 320 + x] = y % 4 === 3 ? G.castanoD : h(x >> 3, y >> 2, 9) > 0.86 && (x & 1) ? G.castano : G.castanoS;
  for (let x = 6; x < 320; x += 26) { rect(x, 0, x + 5, 13, G.castano); rect(x, 0, x, 13, G.castanoL); rect(x + 5, 0, x + 5, 13, G.castanoD); rect(x + 1, 12, x + 5, 13, G.castanoD); }
  // la viga maestra, con sus vetas, y su sombra en el yeso
  for (let y = 14; y <= 19; y++) for (let x = 0; x < 320; x++) B[y * 320 + x] = y === 14 ? G.castanoL : y === 19 ? G.castanoD : (h(x >> 2, y, 5) > 0.8 ? G.castanoS : G.castano);
  for (let x = 0; x < 320; x += 37) { pset(x + 9, 16, G.castanoD); pset(x + 10, 16, G.castanoD); pset(x + 11, 17, G.castanoS); }
  // la pared de yeso, con la luz que entra por la ventana, grietas, desconchones con ladrillo y el zócalo pintado
  g1_yeso(B, 0, 20, 319, 125, 70);
  for (let x = 0; x < 320; x++) { B[20 * 320 + x] = G.yesoD; if (x & 1) B[21 * 320 + x] = G.yesoS; }
  for (const [x, y, n, k] of [[142, 24, 18, 1], [236, 40, 26, 2], [300, 60, 30, 3], [18, 104, 16, 4], [258, 92, 10, 5]]) g1_grieta(R, x, y, n, k);
  for (let y = 98; y <= 116; y++) for (let x = 262 + Math.round(Math.sin(y * 0.6) * 2); x <= 286 - Math.round(Math.cos(y * 0.5) * 3); x++) B[y * 320 + x] = (y % 5 === 0 || (x + (Math.floor(y / 5) % 2) * 5) % 10 === 0) ? G.yesoD : h(x >> 2, y >> 2, 6) > 0.5 ? G.ladrillo : G.ladrilloS;
  for (let y = 98; y <= 116; y++) pset(261 + Math.round(Math.sin(y * 0.6) * 2), y, G.yesoL);
  // un mapa antiguo enmarcado (costas a pluma, mar rayado, una rosa de los vientos), colgado de su clavo
  linea(278, 46, 266, 52, G.yesoD); linea(278, 46, 290, 52, G.yesoD); pset(278, 45, G.latonS);
  rect(256, 52, 300, 88, G.castanoD); rect(257, 53, 299, 87, G.castano); rect(257, 53, 299, 53, G.castanoL); rect(259, 55, 297, 85, G.oro); rect(260, 56, 296, 84, G.papel);
  for (let y = 56; y <= 84; y++) for (let x = 260; x <= 296; x++) { const n = Math.sin(x * 0.21 + 1) + Math.sin(y * 0.33 - x * 0.07) + Math.sin((x + y) * 0.11); if (n > 0.55) pset(x, y, n < 0.75 ? G.tintaL : g1_tono([G.papelS, G.papel], 0.6 + (h(x, y, 2) - 0.5), x, y)); else if ((x + y * 2) % 5 === 0) pset(x, y, G.papelD); }
  R.anillo(288, 78, 4, G.libroR); linea(288, 72, 288, 84, G.libroR); linea(282, 78, 294, 78, G.libroR);
  rect(256, 89, 300, 90, G.yesoD);
  for (let y = 126; y <= 137; y++) for (let x = 0; x < 320; x++) B[y * 320 + x] = y === 126 ? G.yesoD : y === 127 ? G.zocalo : g1_tono([G.zocaloS, G.zocalo, G.yesoS], 1 + (h(x >> 2, y >> 1, 8) - 0.5) * 1.1, x, y);
  // el suelo de cotto en perspectiva: baldosas de color desigual, juntas, desgaste y la luz de la ventana
  for (let y = 138; y < 180; y++) { const z = 68 / (y - 70), v = (1 - z) / 0.07;
    for (let x = 0; x < 320; x++) { const u = (x - 160) * z / 22 + 0.5, iu = Math.floor(u), iv = Math.floor(v), fu = u - iu, fv = v - iv;
      let c; if (fu < 0.07 || fv < 0.1) c = G.cottoJ; else { const b = 1.2 + (h(iu, iv, 2) - 0.5) * 1.1 + (h(x, y, 3) - 0.5) * 0.5 - (fv > 0.85 ? 0.5 : 0) + (fu < 0.16 ? 0.4 : 0); c = g1_tono([G.cottoS, G.cotto, G.cottoL], b, x, y); }
      B[y * 320 + x] = c; } }
  // la luz de la ventana sobre la pared de abajo y el suelo
  poligono([[34, 138], [104, 138], [196, 179], [72, 179]], (x, y) => g1_um(x, y) < 0.55 ? g1_mez(B[y * 320 + x], G.luzSol, 0.32) : B[y * 320 + x]);
  // la ventana: marco de pietra serena, el derrame del muro (luz a un lado, sombra al otro), el paisaje y el alféizar
  rect(36, 30, 106, 107, G.piedraS); rect(37, 31, 105, 106, G.piedra); rect(37, 31, 105, 32, G.piedraL); rect(37, 31, 38, 106, G.piedraL);
  for (let y = 33; y < 106; y += 9) rect(37, y, 41, y, G.piedraS);
  poligono([[41, 36], [48, 40], [48, 99], [41, 102]], G.yesoL); poligono([[101, 36], [94, 40], [94, 99], [101, 102]], G.yesoS);
  rect(42, 35, 100, 39, G.yesoS); rect(42, 35, 100, 35, G.yesoD);
  g1_toscana(B, F, R, 48, 40, 93, 99);
  rect(40, 100, 102, 104, G.piedraL); rect(38, 104, 104, 106, G.piedraS); rect(40, 100, 102, 100, G.blanco);
  // las contraventanas abiertas hacia dentro, de tablas, con sus bisagras de hierro
  for (const [a, b, s] of [[22, 36, 1], [106, 120, -1]]) { poligono(s > 0 ? [[a, 40], [b, 33], [b, 104], [a, 100]] : [[a, 33], [b, 40], [b, 100], [a, 104]], (x, y) => (x % 5 === 0 ? G.castanoS : h(x, y >> 2, 4) > 0.85 ? G.castanoL : G.castano));
    for (const yy of [48, 90]) { rect(Math.min(a, b) + 1, yy, Math.max(a, b) - 1, yy + 1, G.castanoD); } }
  // el telescopio de tubo forrado de cuero con sus anillos dorados, apoyado en la pared, y su sombra
  linea(130, 148, 150, 60, G.yesoS); linea(131, 148, 151, 60, G.yesoS);
  g1_palo(R, 124, 147, 144, 58, 4, [G.cueroS, G.cuero, G.cueroL]);
  for (let k = 0; k < 8; k++) { const u = 0.08 + k * 0.12, x = 124 + 20 * u, y = 147 - 89 * u; rect(Math.round(x) - 2, Math.round(y), Math.round(x) + 2, Math.round(y), G.oro); pset(Math.round(x) - 1, Math.round(y), G.oroL); }
  rect(141, 54, 147, 58, G.latonS); rect(142, 54, 146, 55, G.latonL); rect(122, 146, 126, 150, G.castanoS);
  // la balda con libros de lomo sin letras, un tarro, el reloj de arena y planos enrollados, sobre sus ménsulas
  rect(156, 56, 228, 58, G.castano); rect(156, 56, 228, 56, G.castanoL); rect(156, 59, 228, 60, G.yesoD);
  for (const x of [162, 220]) { poligono([[x, 59], [x + 3, 59], [x + 3, 68]], G.castanoS); }
  [[158, 14, G.libroR], [163, 16, G.cuero], [167, 13, G.libroV], [171, 15, G.libroP], [175, 12, G.libroA], [179, 16, G.cueroS]].forEach(([x, hh, c]) => { rect(x, 56 - hh, x + 3, 55, c); rect(x, 56 - hh, x, 55, g1_mez(c, G.blanco, 0.3)); rect(x, 56 - hh + 3, x + 3, 56 - hh + 3, G.oro); rect(x, 52, x + 3, 52, G.oro); });
  poligono([[184, 55], [196, 44], [198, 46], [187, 55]], G.cueroS);
  rect(200, 46, 206, 55, G.vidrioT); rect(201, 47, 201, 54, G.olivoL); rect(199, 44, 207, 45, G.castanoS);
  rect(210, 44, 216, 44, G.castano); rect(210, 55, 216, 55, G.castano); for (let j = 0; j < 10; j++) { const w = Math.round(Math.abs(j - 4.5) * 0.6); rect(213 - w, 45 + j, 213 + w, 45 + j, j > 5 ? G.trigo ?? G.oro : G.yesoL); }
  rect(219, 50, 227, 55, G.papel); disco(219, 52, 3, G.papelS); disco(227, 52, 3, G.papel); rect(219, 50, 227, 50, G.papelS);
  // la mesa de nogal contra la pared: tablero con vetas, faldón con cajón, patas torneadas, travesaño y su sombra
  poligono([[84, 151], [204, 151], [214, 157], [76, 157]], (x, y) => g1_mez(B[y * 320 + x], G.castanoD, 0.45));
  for (let y = 130; y <= 134; y++) for (let x = 86; x <= 200; x++) B[y * 320 + x] = y === 130 ? G.castanoL : h(x >> 3, y, 2) > 0.8 ? G.castanoS : G.castano;
  rect(86, 135, 200, 141, G.castanoS); rect(86, 135, 200, 135, G.castanoD); for (let x = 90; x < 200; x += 3) if (h(x, 4) > 0.5) rect(x, 137, x + 1, 137, G.castano);
  rect(126, 136, 160, 140, G.castanoD); rect(127, 137, 159, 139, G.castano); disco(143, 138, 1, G.laton);
  for (const x of [90, 194]) { rect(x - 2, 142, x + 2, 152, G.castanoS); rect(x - 2, 142, x - 2, 152, G.castano); rect(x - 3, 145, x + 3, 146, G.castano); }
  rect(92, 148, 192, 149, G.castanoS); rect(92, 148, 192, 148, G.castano);
  // encima: el libro abierto (renglones sin letras, el dibujo de la viga con su peso y el de los dos huesos), los libros
  // apilados, el tintero con la pluma, papeles que cuelgan del canto
  rect(90, 122, 112, 129, G.libroR); rect(90, 122, 112, 122, g1_mez(G.libroR, G.blanco, 0.3)); rect(92, 116, 110, 121, G.libroV); rect(92, 116, 110, 116, g1_mez(G.libroV, G.blanco, 0.3)); rect(94, 110, 108, 115, G.cuero); rect(94, 110, 108, 110, G.cueroL);
  for (const x of [110, 108, 112]) pset(x, 119, G.papel);
  poligono([[114, 123], [132, 121], [134, 129], [114, 129]], G.papel); poligono([[134, 121], [152, 123], [152, 129], [134, 129]], G.papel);
  rect(133, 121, 134, 129, G.papelS); rect(114, 129, 152, 129, G.papelD);
  for (let y = 124; y < 129; y += 2) { linea(116, y, 124, y - 0.3, G.tintaL); linea(137, y, 150, y, G.tintaL); }
  linea(125, 124, 131, 123, G.tinta); linea(131, 123, 131, 127, G.tinta); rect(130, 127, 132, 128, G.tinta);
  rect(156, 124, 162, 129, G.vidrioT); rect(157, 124, 157, 128, G.olivoL); rect(155, 123, 163, 123, G.tinta);
  poligono([[96, 130], [110, 130], [108, 140], [98, 138]], G.papel); linea(98, 133, 106, 133, G.papelD); linea(98, 135, 105, 135, G.papelD);
  // el caballete: tres patas, el travesaño y la lámina clavada con dos chinchetas
  linea(206, 150, 226, 60, G.castanoS); linea(207, 150, 227, 60, G.castano); linea(248, 150, 228, 60, G.castanoS); linea(247, 150, 227, 60, G.castano); linea(227, 62, 227, 140, G.castanoS);
  rect(200, 117, 254, 119, G.castano); rect(200, 117, 254, 117, G.castanoL);
  rect(202, 66, 252, 116, G.papelD); rect(203, 66, 251, 115, G.papel); rect(203, 66, 251, 67, G.blanco); poligono([[246, 115], [251, 110], [251, 115]], G.papelS);
  for (const x of [206, 248]) { disco(x, 69, 1, G.laton); pset(x, 68, G.latonL); }
  if (lamina) {
    // los dos cubos (uno de lado doble), con sus caras sombreadas, y el hueso fino junto al grueso
    const cubo = (x, y, l) => { const d = Math.round(l * 0.45); poligono([[x, y], [x + l, y], [x + l + d, y - d], [x + d, y - d]], G.yesoL); poligono([[x + l, y], [x + l + d, y - d], [x + l + d, y + l - d], [x + l, y + l]], G.yesoD); rect(x, y, x + l, y + l, G.yeso);
      linea(x, y, x + l, y, G.tinta); linea(x, y + l, x + l, y + l, G.tinta); linea(x, y, x, y + l, G.tinta); linea(x + l, y, x + l, y + l, G.tinta); linea(x, y, x + d, y - d, G.tinta); linea(x + l, y, x + l + d, y - d, G.tinta); linea(x + d, y - d, x + l + d, y - d, G.tinta); linea(x + l + d, y - d, x + l + d, y + l - d, G.tinta); linea(x + l, y + l, x + l + d, y + l - d, G.tinta); };
    cubo(208, 84, 7); cubo(225, 76, 14);
    linea(218, 88, 222, 88, G.tintaL); pset(221, 87, G.tintaL); pset(221, 89, G.tintaL);
    const hueso = (x0, x1, y, g) => { rect(x0 + 2, y - g, x1 - 2, y + g, G.papelS); rect(x0 + 2, y - g, x1 - 2, y - g, G.blanco); for (const xx of [x0 + 1, x1 - 1]) { disco(xx, y - g - 1, g + 0.8, G.papelS); disco(xx, y + g + 1, g + 0.8, G.papelS); } linea(x0 + 2, y + g + 1, x1 - 2, y + g + 1, G.tintaL); };
    hueso(208, 222, 106, 0); hueso(228, 248, 105, 2);
  } else {
    // sin la lámina: los dibujos de la Luna en sus fases, a la aguada
    for (let k = 0; k < 4; k++) { const cx = 214 + (k % 2) * 24, cy = 80 + Math.floor(k / 2) * 22; disco(cx, cy, 8, G.papelS); for (let j = -8; j <= 8; j++) for (let i = -8; i <= 8; i++) if (i * i + j * j < 64 && i > (k - 1.5) * 4) pset(cx + i, cy + j, G.yesoL); pset(cx - 2, cy + 2, G.papelD); pset(cx + 3, cy - 3, G.papelD); }
  }
  // el arcón de la derecha con libros encima y el globo celeste en su soporte
  rect(272, 126, 319, 151, G.castanoS); rect(272, 126, 319, 127, G.castanoL); rect(274, 130, 319, 148, G.castano); for (let x = 276; x < 320; x += 11) rect(x, 131, x + 8, 147, G.castanoS);
  for (let x = 278; x < 320; x += 11) { rect(x, 132, x + 6, 146, G.castano); rect(x, 132, x + 6, 132, G.castanoL); }
  rect(292, 137, 296, 140, G.latonS); rect(293, 137, 295, 138, G.latonL);
  rect(276, 118, 298, 125, G.libroA); rect(276, 118, 298, 118, g1_mez(G.libroA, G.blanco, 0.3)); rect(278, 112, 296, 117, G.libroP); rect(278, 112, 296, 112, G.blanco);
  rect(306, 114, 308, 125, G.latonS); rect(301, 124, 313, 125, G.laton);
  // la cesta con rollos de papel a la izquierda
  poligono([[4, 138], [30, 138], [28, 156], [6, 156]], (x, y) => ((x + y) % 3 === 0 ? G.castanoS : (x - y) % 3 === 0 ? G.trigoS ?? G.latonS : G.laton));
  for (const [x, y] of [[8, 132], [14, 128], [20, 131], [25, 134]]) { rect(x, y, x + 3, 138, G.papel); rect(x + 3, y, x + 3, 138, G.papelS); disco(x + 1.5, y, 1.6, G.papelS); }
}

// la mesa de Galileo de cerca, lo fijo: la pared con la ventana y la lámina, y el tablero lleno de cosas
function g1_mesaFijo(B, F, R, lamina) {
  const G = g1_C, { rect, pset, linea, poligono, disco } = R;
  g1_yeso(B, 0, 0, 319, 104, 30);
  for (let y = 0; y < 10; y++) for (let x = 0; x < 320; x++) if (g1_um(x, y) > y / 10) B[y * 320 + x] = G.yesoD;
  for (const [x, y, n, k] of [[204, 6, 18, 6], [300, 52, 26, 7], [196, 70, 14, 8]]) g1_grieta(R, x, y, n, k);
  // la ventana de la izquierda, cortada por el borde, con la Toscana y la contraventana
  rect(0, 12, 66, 96, G.piedraS); rect(0, 13, 65, 95, G.piedra); rect(0, 13, 65, 14, G.piedraL); rect(64, 13, 65, 95, G.piedraS);
  poligono([[61, 16], [56, 20], [56, 88], [61, 92]], G.yesoS);
  g1_toscana(B, F, R, 0, 20, 55, 88);
  rect(0, 89, 63, 93, G.piedraL); rect(0, 89, 63, 89, G.blanco); rect(0, 94, 66, 96, G.piedraS);
  poligono([[66, 16], [80, 10], [80, 100], [66, 94]], (x, y) => (x % 5 === 0 ? G.castanoS : h(x, y >> 2, 4) > 0.85 ? G.castanoL : G.castano));
  rect(67, 30, 79, 31, G.castanoD); rect(67, 78, 79, 79, G.castanoD);
  // la lámina grande en la pared (los cubos y los huesos) o, sin ella, los dibujos de la Luna; su filo de arriba en
  // y 23, por debajo de las cifras del año (los dibujos no se mueven: las escenas pintan encima de ellos); su sombra
  rect(247, 25, 248, 98, G.yesoS); rect(121, 97, 248, 98, G.yesoS);
  rect(118, 23, 246, 96, G.papelD); rect(119, 23, 245, 95, G.papel); rect(119, 23, 245, 23, G.blanco); poligono([[238, 95], [245, 88], [245, 95]], G.papelS);
  for (let y = 27; y < 94; y += 3) for (let x = 121; x < 244; x++) if (h(x >> 3, y, 1) > 0.93) pset(x, y, G.papelS);
  for (const x of [124, 240]) { disco(x, 28, 1.5, G.laton); pset(x - 1, 27, G.latonL); }
  if (lamina) {
    const cubo = (x, y, l) => { const d = Math.round(l * 0.45); poligono([[x, y], [x + l, y], [x + l + d, y - d], [x + d, y - d]], G.yesoL); poligono([[x + l, y], [x + l + d, y - d], [x + l + d, y + l - d], [x + l, y + l]], G.yesoD); rect(x, y, x + l, y + l, G.yeso);
      for (let j = 2; j < l; j += 3) linea(x + l + 1, y + j, x + l + d - 1, y + j - d + 1, G.yesoS);
      const L = (a, b, c, d2) => linea(a, b, c, d2, G.tinta); L(x, y, x + l, y); L(x, y + l, x + l, y + l); L(x, y, x, y + l); L(x + l, y, x + l, y + l); L(x, y, x + d, y - d); L(x + l, y, x + l + d, y - d); L(x + d, y - d, x + l + d, y - d); L(x + l + d, y - d, x + l + d, y + l - d); L(x + l, y + l, x + l + d, y + l - d); };
    cubo(130, 50, 12); cubo(168, 34, 24);
    for (let k = 0; k < 2; k++) { linea(149, 44 + k, 160, 44 + k, G.tintaL); } poligono([[160, 41], [165, 44.5], [160, 48]], G.tintaL);
    const hueso = (x0, x1, y, g) => { rect(x0 + 3, y - g, x1 - 3, y + g, G.papelS); rect(x0 + 3, y - g, x1 - 3, y - g, G.blanco); for (const xx of [x0 + 2, x1 - 2]) { disco(xx, y - g - 1.5, g + 1.6, G.papelS); disco(xx, y + g + 1.5, g + 1.6, G.papelS); pset(xx - 1, y - g - 2, G.blanco); } linea(x0 + 3, y + g + 1, x1 - 3, y + g + 1, G.tintaL); };
    hueso(132, 162, 80, 1); hueso(176, 236, 78, 4);
    for (let y = 26; y < 31; y += 2) linea(206, y, 238, y, G.papelD);
  } else {
    for (let k = 0; k < 6; k++) { const cx = 136 + (k % 3) * 40, cy = 40 + Math.floor(k / 3) * 34; disco(cx, cy, 13, G.papelS); for (let j = -13; j <= 13; j++) for (let i = -13; i <= 13; i++) if (i * i + j * j < 169 && i > (k - 2.5) * 5) pset(cx + i, cy + j, G.yesoL); for (const [a, b] of [[-4, 3], [5, -5], [2, 6]]) disco(cx + a, cy + b, 1.5, G.papelD); }
  }
  // el telescopio apoyado en la pared de la derecha y su sombra
  linea(270, 104, 296, 52, G.yesoS); linea(271, 104, 297, 52, G.yesoS);
  g1_palo(R, 262, 104, 290, 50, 5, [G.cueroS, G.cuero, G.cueroL]);
  for (let k = 0; k < 6; k++) { const u = 0.1 + k * 0.16, x = Math.round(262 + 28 * u), y = Math.round(104 - 54 * u); rect(x - 2, y, x + 2, y, G.oro); pset(x - 1, y, G.oroL); }
  rect(286, 46, 294, 50, G.latonS); rect(287, 46, 293, 47, G.latonL);
  // el tablero de nogal en perspectiva: tablas que huyen hacia el fondo, vetas, nudos y la luz cálida de la vela
  for (let y = 104; y < 180; y++) { const z = (y - 104) / 76;
    for (let x = 0; x < 320; x++) { const xs = 160 + (x - 160) / (0.55 + z * 0.45), tab = Math.floor(xs / 34), fx = xs / 34 - tab;
      let v = 1.6 + (h(tab, 3) - 0.5) * 0.7 + 0.35 * Math.sin(xs * 0.9 + Math.sin(y * 0.11 + tab) * 2.2) + (h(x >> 1, y, 5) - 0.5) * 0.3 + z * 0.3;
      v += 0.6 * Math.max(0, 1 - Math.hypot(x - 250, (y - 124) * 1.6) / 70);
      B[y * 320 + x] = fx < 0.03 ? G.castanoD : g1_tono([G.castanoD, G.castanoS, G.castano, G.castanoL], v, x, y); } }
  for (let x = 0; x < 320; x++) { B[104 * 320 + x] = G.castanoD; B[105 * 320 + x] = G.castanoS; }
  // el libro grande abierto: dos páginas que se curvan, la sombra del lomo, renglones, la viga empotrada con su peso a la
  // izquierda y los dos huesos (el fino y el grueso) a la derecha
  poligono([[92, 152], [156, 150], [158, 156], [90, 158]], G.castanoD);
  poligono([[96, 116], [126, 112], [156, 116], [156, 150], [126, 147], [94, 152]], G.papelD);
  poligono([[98, 116], [126, 112], [154, 116], [154, 148], [126, 145], [96, 150]], G.papel);
  poligono([[156, 116], [186, 112], [214, 116], [216, 152], [186, 147], [156, 150]], G.papelD);
  poligono([[158, 116], [186, 112], [212, 116], [214, 150], [186, 145], [158, 148]], G.papel);
  for (let y = 114; y < 150; y++) { pset(155, y, G.papelD); pset(156, y, G.papelS); pset(157, y, G.papelS); pset(154, y, G.papelS); }
  for (let y = 120; y < 146; y += 3) { const s = (y - 120) / 30; linea(102, y + 1, 120 - s, y - 1, G.tintaL); linea(162, y - 1, 178, y + 1, G.tintaL); if (y > 132) { linea(124, y - 1, 150, y + 1, G.tintaL); } if (y > 134) linea(182, y, 208, y + 1, G.tintaL); }
  // la viga empotrada en el muro con su peso colgando (la figura famosa)
  rect(124, 116, 128, 132, G.tintaL); for (let y = 117; y < 132; y += 3) linea(124, y, 128, y + 2, G.papelD);
  rect(128, 120, 148, 122, G.tinta); linea(146, 122, 146, 126, G.tinta); rect(143, 126, 149, 130, G.tinta); rect(144, 127, 148, 129, G.tintaL);
  // los dos huesos: el pequeño y el que tendría que ser mucho más gordo
  const hueso = (x0, x1, y, g) => { rect(x0 + 2, y - g, x1 - 2, y + g, G.tintaL); for (const xx of [x0 + 1, x1 - 1]) { disco(xx, y - g - 1, g + 0.9, G.tintaL); disco(xx, y + g + 1, g + 0.9, G.tintaL); } rect(x0 + 2, y - g + 1, x1 - 2, y + g - 1, G.papelS); };
  hueso(164, 176, 124, 0); hueso(182, 208, 124, 2);
  // las cintas de seda del registro que cuelgan
  linea(150, 148, 152, 160, G.libroR); linea(151, 148, 154, 161, G.libroR);
  // el tintero de vidrio verde con la pluma, el compás de puntas abierto, la lente con su reflejo y papeles con lunas
  R.poligono([[222, 134], [244, 132], [246, 138], [224, 140]], G.castanoD); disco(230, 128, 7, G.tinta); disco(230, 127, 6, G.vidrioT); rect(226, 118, 234, 123, G.vidrioT); rect(225, 117, 235, 118, G.tinta); pset(227, 121, G.olivoL); pset(227, 126, G.olivoL); rect(227, 124, 228, 125, G.olivoL);
  linea(52, 160, 70, 146, G.latonS); linea(53, 160, 71, 146, G.laton); linea(88, 160, 70, 146, G.latonS); linea(87, 160, 71, 146, G.latonL); disco(71, 146, 2, G.laton); pset(70, 145, G.latonL);
  disco(205, 166, 9, G.latonS); disco(205, 166, 8, G.laton); disco(205, 166, 7, G.olivoL); disco(205, 166, 6, G.cieloT2); for (let k = -3; k < 3; k++) pset(202 + k, 163 + k, G.blanco); linea(213, 168, 226, 174, G.castanoS); linea(213, 169, 226, 175, G.castanoS);
  poligono([[14, 118], [62, 114], [66, 140], [18, 144]], G.papelS); poligono([[16, 118], [60, 115], [64, 139], [20, 142]], G.papel);
  for (let k = 0; k < 4; k++) { const cx = 26 + k * 10, cy = 126 + (k % 2) * 6; disco(cx, cy, 4, G.papelS); for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) if (i * i + j * j < 16 && i > (k - 1.5) * 2.2) pset(cx + i, cy + j, G.papel); }
  // el salvadera (para secar la tinta) y la pila de cuartillas a la derecha
  rect(254, 150, 262, 160, G.latonS); rect(255, 150, 261, 151, G.latonL); for (let x = 256; x < 261; x += 2) pset(x, 150, G.tinta);
  for (let k = 0; k < 5; k++) { rect(276 - k, 146 - k * 2, 316 - k, 148 - k * 2, k % 2 ? G.papelS : G.papel); rect(276 - k, 148 - k * 2, 316 - k, 148 - k * 2, G.papelD); }
}

// el estudio de Galileo: plano general y la mesa de cerca, con lo que se mueve
function g1_galileo(R, t, o, cam) {
  const G = g1_C, lam = !!o.lamina;
  if (cam === 'mesa') {
    const F = g1_capa(R, 'gal-mesa' + lam, (B, F) => g1_mesaFijo(B, F, R, lam));
    R.buf.set(F.b);
    // por la ventana: las nubes a tres velocidades, las golondrinas y el viento en los cipreses (un brillo que corre)
    g1_nubes(R, t, F.mask, [[0, 30, 22, 3], [150, 40, 14, 5.5], [300, 26, 30, 1.6]], [hex('#c4d0e0'), hex('#eef2f6'), hex('#ffffff')], 420);
    g1_pajaros(R, t, F.mask, 34, 3, 22, G.tinta, 2);
    // la vela, la esfera armilar que gira, la pluma en el tintero que se mece con el aire de la ventana
    g1_vela(R, 250, 134, t, 22, 2);
    g1_armilar(R, 290, 104, 17, t);
    { const sw = Math.sin(t * 1.3) * 1.5; R.linea(231, 118, Math.round(244 + sw), 88, G.papelS); R.linea(232, 118, Math.round(245 + sw), 88, G.blanco);
      for (let k = 0; k < 14; k++) { const u = k / 14, x = 232 + (13 + sw) * u, y = 116 - 28 * u; R.linea(Math.round(x), Math.round(y), Math.round(x + 4 - u * 2), Math.round(y - 1), k % 2 ? G.papel : G.blanco); } }
    // las motas de polvo en la luz de la ventana y la hoja suelta que levanta el aire
    motas(R, t, 2, 110, 30, 110, 16, G.luzSol);
    { const a = Math.max(0, Math.sin(t * 0.9)) * 3; R.poligono([[22, 142], [60, 139], [62, 140 - a], [24, 144 - a]], G.papelS); }
    return { suelo: 162, libre: [10, 96], libro: [156, 130], lamina: lam ? [182, 56] : null, vela: [250, 110], esfera: [290, 104], ventana: [0, 20, 55, 88], canto: 166 };
  }
  const F = g1_capa(R, 'gal-gen' + lam, (B, F) => g1_galileoFijo(B, F, R, lam));
  R.buf.set(F.b);
  g1_nubes(R, t, F.mask, [[0, 48, 16, 2.4], [120, 56, 11, 4.6], [260, 44, 22, 1.2]], [hex('#c4d0e0'), hex('#eef2f6'), hex('#ffffff')], 420);
  g1_pajaros(R, t, F.mask, 52, 3, 18, G.tinta, 1);
  // la albahaca del alféizar que se mece y el gato que duerme a medias al sol (la cola se mueve)
  for (let k = 0; k < 5; k++) { const sw = Math.round(Math.sin(t * 2 + k) * 1.2); R.linea(88 + k, 99, 86 + k * 2 + sw, 91 - (k % 2) * 2, G.colinaS); R.pset(86 + k * 2 + sw, 90 - (k % 2) * 2, G.hierbaL); R.pset(85 + k * 2 + sw, 91 - (k % 2) * 2, G.hierba); }
  R.rect(86, 96, 96, 100, G.cotto); R.rect(86, 96, 96, 96, G.cottoL); R.rect(95, 96, 96, 100, G.cottoS);
  gato(R, 60, 99, t, { dir: -1 });
  // la vela de la mesa y la esfera armilar que gira encima del arcón de la derecha
  g1_vela(R, 172, 129, t, 11, 1);
  g1_armilar(R, 307, 102, 9, t);
  // la pluma en el tintero, que se mece con el aire
  { const sw = Math.sin(t * 1.3); R.linea(159, 123, Math.round(166 + sw), 110, G.blanco); R.linea(160, 123, Math.round(167 + sw), 111, G.papelS); R.pset(Math.round(167 + sw), 109, G.blanco); }
  // las motas de polvo dentro del haz de la ventana
  motas(R, t, 40, 150, 104, 172, 18, G.luzSol);
  return { suelo: 156, libre: [40, 290], mesa: [86, 200, 130], libro: [133, 124], vela: [172, 116], telescopio: [134, 100], lamina: [227, 90], caballete: [200, 254], ventana: [48, 40, 93, 99], arcon: [272, 319, 126] };
}

// lo de delante del estudio de Galileo (después de los actores)
function g1_galileoDelante(R, t, o, cam) {
  const G = g1_C;
  if (cam === 'mesa') {
    // el canto del tablero: grueso, con su moldura, vetas y el brillo de la vela
    for (let y = 166; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, y === 166 ? G.castanoL : y === 167 ? G.castano : y === 171 ? G.castanoD : y > 176 ? G.castanoD : g1_tono([G.castanoD, G.castanoS, G.castano], 1.4 + 0.4 * Math.sin(x * 0.3 + Math.sin(y + x * 0.02) * 2) + (x > 220 && x < 290 ? 0.5 : 0), x, y));
    return;
  }
  // un montón de infolios y un mapa enrollado en el suelo, en la esquina de abajo a la izquierda
  R.rect(0, 164, 38, 172, G.libroA); R.rect(0, 164, 38, 164, g1_mez(G.libroA, G.blanco, 0.3)); R.rect(36, 165, 38, 172, G.papel);
  R.rect(0, 172, 44, 179, G.cuero); R.rect(0, 172, 44, 172, G.cueroL); R.rect(42, 173, 44, 179, G.papel); R.rect(10, 175, 30, 175, G.oro);
  R.rect(2, 157, 34, 163, G.papel); R.disco(34, 160, 3, G.papelS); R.disco(34, 160, 1.5, G.papelD); R.rect(2, 157, 34, 157, G.blanco); R.rect(14, 157, 15, 163, G.libroR);
}

// una hormiga cortadora de perfil (mira hacia o.dir), con los pies en (x, y) y a escala o.s: abdomen, peciolo, tórax con
// sus espinas, la cabeza grande con mandíbulas, ojo y antenas que tantean, seis patas en trípode alterno; si o.hoja (un
// color: [sombra, medio, luz, vena]) lleva su trozo de hoja en alto, que se mece al andar; o.k desfasa; o.minima pone una
// obrera diminuta montada en la hoja. Devuelve la punta de arriba de la hoja
function g1_hormiga(R, x, y, t, o = {}) {
  const G = g1_C, s = o.s ?? 1, d = o.dir ?? 1, k = o.k ?? 0, paso = t * (o.vel ?? 9) + k * 1.7, bob = Math.sin(paso * 2) * 0.18;
  const X = (i) => x + i * s * d, Y = (j) => y + (j + bob) * s, col = o.cols ?? [G.hormigaS, G.hormiga, G.hormigaL, G.hormigaB];
  // las patas: tres de cada lado; las del lado de allá, más oscuras y un poco desplazadas
  const pata = (hx, fx, fase, lejos) => { const sw = Math.sin(paso + fase), lift = Math.max(0, Math.cos(paso + fase)) * 0.7, px = fx + sw * 0.9, py = -lift, kx = (hx + px) / 2 + (fx > hx ? 0.5 : -0.5), ky = -6.4;
    const c = lejos ? col[0] : col[1], cl = lejos ? col[0] : col[2], dx = lejos ? 0.7 : 0, w = Math.max(1, Math.round(s * 0.55)), w2 = Math.max(1, w - 1);
    for (let q = 0; q < w; q++) R.linea(X(hx + dx) + q - (w >> 1), Y(-4.4), X(kx + dx) + q - (w >> 1), Y(ky), q === 0 && s >= 2 ? cl : c);
    for (let q = 0; q < w2; q++) R.linea(X(kx + dx) + q - (w2 >> 1), Y(ky), X(px + dx) + q - (w2 >> 1), Y(py), q === 0 && s >= 2 ? cl : c);
    if (s >= 2) { R.disco(X(kx + dx), Y(ky), Math.max(1, s * 0.3), lejos ? col[0] : col[1]); R.linea(X(px + dx), Y(py), X(px + dx + (fx > hx ? 0.8 : -0.8) * d * d), Y(py), col[0]); if (!lejos) R.pset(X(kx) - 1, Y(ky) - 1, col[3]); } };
  for (const lejos of [true, false]) { const f0 = lejos ? Math.PI : 0; pata(-0.6, -2.8, f0, lejos); pata(0.1, 0.2, f0 + Math.PI, lejos); pata(0.9, 2.8, f0, lejos); if (lejos) { /* el cuerpo va entre los dos lados */ }
    if (lejos) {
      g1_bola(R, X(-4.2), Y(-4.6), 2.7 * s, 2.2 * s, col, -0.2 * d);
      g1_bola(R, X(-1.6), Y(-4.6), 0.8 * s, 0.7 * s, col);
      g1_bola(R, X(0.3), Y(-5), 1.9 * s, 1.15 * s, col, 0.15 * d);
      R.linea(X(-0.6), Y(-5.8), X(-0.9), Y(-6.9), col[0]); R.linea(X(0.9), Y(-5.8), X(1.1), Y(-6.8), col[0]);
      g1_bola(R, X(3.1), Y(-5.3), 1.9 * s, 1.75 * s, col, 0.1 * d);
      R.pset(X(3.6), Y(-6), hex('#140806')); if (s >= 2) R.pset(X(3.5), Y(-6.2), col[3]);
      // las antenas acodadas que tantean
      const an = Math.sin(t * 3 + k) * 0.6; R.linea(X(3.8), Y(-6.6), X(4.6), Y(-8.6 + an * 0.3), col[0]); R.linea(X(4.6), Y(-8.6 + an * 0.3), X(6.4 + an * 0.4), Y(-7.4 + an), col[0]);
      R.linea(X(3.5), Y(-6.8), X(4.0), Y(-8.9), col[1]); R.linea(X(4.0), Y(-8.9), X(5.8), Y(-8.4 - an * 0.5), col[1]);
    }
  }
  // las mandíbulas y la hoja: un trozo cortado en media luna, con su nervio y nervios laterales, inclinado hacia atrás
  R.linea(X(4.5), Y(-4.6), X(5.2), Y(-4.0), col[0]);
  if (!o.hoja) return null;
  const [hS, hM, hL, hV] = o.hoja, ang = -0.35 * d + Math.sin(paso * 0.5) * 0.08, ca = Math.cos(ang), sa = Math.sin(ang), ax = 4.8, ay = -4.4;
  const P = (u, v) => [X(ax) + (v * ca - u * sa) * s * d * 1, Y(ay) + (-u * ca - v * sa) * s];
  const forma = [[0, 0], [2, -3], [6, -5], [9.5, -5.6], [12.5, -3.6], [13.5, 0], [12, 3.5], [8.5, 5], [4.5, 4], [1.5, 1.5]].map(([u, v]) => P(u, v * d));
  R.poligono(forma, (px, py) => { const f = ((px - forma[0][0]) * d * 0.06 + (py - forma[0][1]) * 0.03); return g1_tono([hS, hM, hL], 1.2 - f + (h(px, py, 9) - 0.5) * 0.4, px, py); });
  for (let i = 0; i < forma.length; i++) { const a = forma[i], b = forma[(i + 1) % forma.length]; R.linea(a[0], a[1], b[0], b[1], hS); }
  const vn = P(12.5, 0); R.linea(P(0.5, 0)[0], P(0.5, 0)[1], vn[0], vn[1], hV);
  if (s >= 2) for (const u of [3.5, 6.5, 9.5]) { const a = P(u, 0), b = P(u + 2.2, 3.6 * d), c = P(u + 2.2, -3.6 * d); R.linea(a[0], a[1], b[0], b[1], hV); R.linea(a[0], a[1], c[0], c[1], hV); }
  const top = P(13.5, 0);
  if (o.minima) { const m = P(11, 1.5 * d); g1_bola(R, m[0], m[1], Math.max(1, 0.9 * s), Math.max(1, 0.7 * s), col); g1_bola(R, m[0] + 1.6 * s * d, m[1] - 0.4 * s, Math.max(1, 0.7 * s), Math.max(1, 0.6 * s), col); }
  return top;
}

// los colores de los trozos de hoja: [sombra, medio, luz, nervio] (dos verdes, un pétalo rosa, un verde amarillo)
const g1_HOJAS = [['#3a7a26', '#5aa83a', '#94d460', '#c8ec90'], ['#4a8a2e', '#76b84a', '#a8dc70', '#dcf4a8'], ['#b84a6a', '#e07a9a', '#f8b0c4', '#ffe0ea'], ['#6a8a2a', '#9ab83a', '#cce070', '#eef8b0']].map((l) => l.map(hex));

// una brizna de hierba gigante (base en x, y; alto hh; ancho w; inclinación incl; se mece con t): luz a un lado, sombra
// al otro y su nervio
function g1_brizna(R, x, y, hh, w, incl, t, k, cols) {
  const [cS, cM, cL] = cols, sw = Math.sin(t * 1.4 + k * 1.3) * (2 + hh * 0.03) + Math.sin(t * 3.1 + k) * 0.6, n = 6;
  let prev = null;
  for (let i = 0; i <= n; i++) { const u = i / n, cx = x + (incl + sw) * u * u, cy = y - hh * u, ww = w * (1 - u * 0.92) / 2;
    const cur = [cx - ww, cx + ww, cy];
    if (prev) { const [a0, a1, ay] = prev, [b0, b1, by] = cur, m0 = (a0 + a1) / 2, m1 = (b0 + b1) / 2;
      R.poligono([[a0, ay], [m0, ay], [m1, by], [b0, by]], (px, py) => g1_tono([cM, cL], 0.6 + (h(px >> 1, py >> 2, k) - 0.5) * 0.5, px, py));
      R.poligono([[m0, ay], [a1, ay], [b1, by], [m1, by]], (px, py) => g1_tono([cS, cM], 0.5 + (h(px >> 1, py >> 2, k) - 0.5) * 0.5, px, py));
      R.linea(Math.round(m0), Math.round(ay), Math.round(m1), Math.round(by), cL); }
    prev = cur; }
}

// el fondo desenfocado del sendero (cielo, prado con manchas de luz y flores, árboles lejanos) y la tierra del camino
function g1_senderoFijo(B, F, R, macro) {
  const G = g1_C, { pset, disco } = R;
  g1_degradado(B, 0, macro ? 96 : 64, [G.cieloS0, G.cieloS1, G.cieloS2, G.cieloS3]);
  for (let i = 0; i < (macro ? 97 : 65) * 320; i++) F.mask[i] = 1;
  // la fila de árboles lejanos, borrosa, y el prado desenfocado con manchas
  const yb = macro ? 92 : 58;
  for (let x = 0; x < 320; x++) { const top = yb - 8 - Math.round(6 * Math.abs(Math.sin(x * 0.035)) + 4 * Math.sin(x * 0.11 + 1) + 2 * Math.sin(x * 0.29));
    for (let y = Math.max(0, top - 2); y < yb + 14; y++) { const i = y * 320 + x; if (y < top && g1_um(x, y) > 0.5) continue; if (y < top + 2 && g1_um(x, y) < 0.3) continue; B[i] = y > yb + 4 ? g1_mez(G.arbolB, G.pradoB1, (y - yb - 4) / 10) : g1_um(x + 1, y) < 0.3 ? G.arbolBS : G.arbolB; F.mask[i] = 0; } }
  const y0 = yb + 10, y1 = macro ? 150 : 142;
  for (let y = y0; y <= y1; y++) for (let x = 0; x < 320; x++) { const v = 1.5 + 0.7 * Math.sin(x * 0.04 + y * 0.05) + 0.5 * Math.sin(x * 0.011 - y * 0.09) + (y - y0) / (y1 - y0) * 0.6; B[y * 320 + x] = g1_tono([G.pradoB0, G.pradoB1, G.pradoB2, G.pradoB3], v, x, y); F.mask[y * 320 + x] = 0; }
  // el bokeh: discos de luz blandos (tramados) y flores desenfocadas
  for (let k = 0; k < (macro ? 26 : 34); k++) { const cx = h(k, 1, 7) * 320, cy = y0 + h(k, 2, 7) * (y1 - y0), r = (macro ? 6 : 3) + h(k, 3, 7) * (macro ? 9 : 5), c = [G.pradoB3, hex('#f4f0a8'), hex('#f8f8e8'), hex('#f0b8c8'), hex('#f8d870')][k % 5];
    for (let y = Math.floor(cy - r); y <= cy + r; y++) for (let x = Math.floor(cx - r); x <= cx + r; x++) { if (x < 0 || x > 319 || y < 0 || y > 179) continue; const d = Math.hypot(x - cx, y - cy) / r; if (d < 1 && (d > 0.75 ? g1_um(x, y) < 0.7 : g1_um(x, y) < 0.42)) B[y * 320 + x] = g1_mez(B[y * 320 + x], c, 0.55); } }
  // la tierra del sendero, en tres términos: el borde borroso, la franja apisonada y los granos grandes de delante
  const ys = macro ? 150 : 142;
  for (let y = ys; y < 180; y++) for (let x = 0; x < 320; x++) { const z = (y - ys) / (180 - ys), cam = Math.abs(y - (macro ? 166 : 158)) < (macro ? 10 : 7);
    const v = 1.4 + (h(x >> 1, y >> 1, 4) - 0.5) * (0.6 + z) + (cam ? 0.7 : 0) - (y - ys < 3 ? 0.6 : 0);
    B[y * 320 + x] = g1_tono(cam ? [G.tierraS, G.tierra, G.camino, G.caminoL] : [G.tierraD, G.tierraS, G.tierra, G.tierraL], v, x, y); }
  // los granos y piedrecitas, con luz arriba y su sombra: pequeños detrás, grandes delante
  for (let k = 0; k < (macro ? 70 : 120); k++) { const y = ys + 2 + Math.pow(h(k, 5, 8), 0.8) * (178 - ys), x = h(k, 6, 8) * 330 - 5, z = (y - ys) / (180 - ys), r = (macro ? 2 : 0.8) + z * (macro ? 5 : 3.2) * (0.5 + h(k, 7, 8));
    const cols = [[G.tierraD, G.tierraS, G.tierraL, hex('#e8cfa0')], [hex('#5a5048'), hex('#7a7064'), hex('#a8a090'), hex('#dcd6c8')], [hex('#6a3e22'), hex('#8e5a32'), hex('#b8804e'), hex('#e8b888')]][k % 3];
    if (Math.abs(y - (macro ? 166 : 158)) < (macro ? 8 : 5) && h(k, 9) < 0.75) continue;
    for (let i = -r; i <= r; i++) pset(Math.round(x + i + 1), Math.round(y + r * 0.6 + 1), G.tierraD);
    g1_bola(R, x, y, r * 1.2, r * 0.9, cols); }
  // ramitas y un trozo de hoja seca en el suelo
  if (!macro) { R.linea(20, 172, 58, 166, G.tierraD); R.linea(20, 171, 58, 165, hex('#8a6a4a')); R.linea(40, 168, 46, 162, hex('#8a6a4a'));
    R.poligono([[236, 172], [262, 166], [276, 170], [256, 177]], hex('#a8783a')); R.linea(238, 172, 274, 170, hex('#7a5428'));
    // el hormiguero: un montículo de tierra suelta con su boca oscura
    for (let k = 0; k < 60; k++) { const a = h(k, 1, 3) * Math.PI, rr = h(k, 2, 3) * 26, x = 298 + Math.cos(a) * rr * 1.3, y = 158 - Math.sin(a) * rr * 0.55; g1_bola(R, x, y, 1.6, 1.3, [G.tierraD, G.tierraS, G.tierraL, G.caminoL]); }
    R.disco(300, 154, 4, G.tierraD); R.disco(300, 155, 3, hex('#1a120a')); }
}

// la vaca: de lejos, desenfocada y paciendo (cabeza que baja y sube, cola que espanta moscas); de cerca, el morro con la
// lengua (u 0–1: sale y se enrosca; devuelve la punta, donde se puede subir Atom)
function g1_vacaLejos(R, t) {
  const G = g1_C, bruma = hex('#c8dcc0'), m = (c) => g1_mez(c, bruma, 0.46);
  const piel = (x, y) => { const n = Math.sin(x * 0.09 + 1) + Math.sin(y * 0.12 - x * 0.04) + Math.sin((x + y) * 0.05); const c = n > 0.9 + (g1_um(x, y) - 0.5) * 0.5 ? G.vacaN : G.vacaB; return g1_um(x + 2, y) < 0.3 ? m(g1_mez(c, G.vacaBS, 0.5)) : m(c); };
  const blando = (pts) => { R.poligono(pts, piel); for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; R.linea(a[0], a[1], b[0], b[1], (x, y) => (g1_um(x, y) < 0.5 ? m(G.vacaBS) : null)); } };
  // las patas (las de allá más oscuras) y la ubre
  for (const [x, c] of [[68, G.vacaNL], [150, G.vacaNL], [78, G.vacaBS], [162, G.vacaBS]]) R.poligono([[x, 80], [x + 8, 80], [x + 7, 114], [x + 1, 114]], (px, py) => (py > 110 ? m(G.vacaN) : m(c)));
  R.disco(128, 88, 7, m(G.hocico));
  blando([[56, 46], [100, 38], [150, 40], [176, 46], [180, 70], [172, 88], [110, 90], [62, 86], [54, 66]]);
  // el cuello que baja y la cabeza que pace
  const p = Math.sin(t * 0.8) * 3, cx = 40, cy = 96 + p;
  blando([[60, 50], [66, 78], [cx + 10, cy - 2], [cx - 2, cy + 2], [cx - 8, cy - 8], [cx - 2, cy - 18], [54, 46]]);
  R.disco(cx - 6, cy + 1, 5, m(G.hocico)); R.disco(cx + 4, cy - 14, 3, m(G.vacaN));
  // la cola
  const ca = Math.sin(t * 2.3) * 6; R.linea(178, 50, 184 + ca * 0.3, 74, m(G.vacaBS)); R.linea(184 + ca * 0.3, 74, 182 + ca, 88, m(G.vacaBS)); R.disco(182 + ca, 89, 2, m(G.vacaN));
}

// la vaca de cerca: la cara de frente que baja a pacer y la lengua (u 0–1); devuelve la punta de la lengua
function g1_vacaCerca(R, t, u) {
  const G = g1_C, P = R.buf;
  // la sombra de la cabeza en el suelo
  R.poligono([[150, 164], [300, 162], [312, 174], [140, 177]], (x, y) => g1_mez(R.pget(x, y), G.tierraD, 0.35));
  // LA CARA DE FRENTE, que baja desde arriba a pacer (el cuello sale por el borde de arriba entre la barra del año y la
  // zona de Atom): frente ancha con su mechón, las orejas de lado, los ojos grandes a los lados,
  // la mancha blanca del medio, y abajo el morro rosa con los ollares y la boca que rumia. Se pinta en coordenadas de la
  // cara (u a la derecha, v hacia abajo) giradas fi
  const cx = 226, cy = 90, fi = 0, co = Math.cos(fi), si = Math.sin(fi), resp = Math.sin(t * 1.7) * 0.8, rum = Math.sin(t * 4) * 1.2;
  const S = (u, v) => [cx + u * co - v * si, cy + u * si + v * co];
  const EL = (u, v, a, b, ra, rb) => ((u - a) / ra) ** 2 + ((v - b) / rb) ** 2;
  for (let y = 0; y < 176; y++) for (let x = 140; x < 320; x++) {
    const dx = x + 0.5 - cx, dy = y + 0.5 - cy, U = dx * co + dy * si, V = -dx * si + dy * co, aU = Math.abs(U), i = y * 320 + x;
    const cuello = V < -30 && aU < 44 - (V + 30) * -0.05, frente = EL(U, V, 0, -30, 54, 40), cara = V > -14 && V < 42 && aU < 50 - (V + 14) * 0.22, morro = EL(U, V, 0, 46, 44, 26);
    const oreja = EL(aU, V, 66, -36, 22, 9), orejaDentro = EL(aU, V, 66, -35, 15, 5);
    if (oreja < 1 && frente > 0.9) { P[i] = orejaDentro < 1 ? g1_tono([G.hocicoS, G.hocico], 1 - (aU - 60) * 0.03, x, y) : g1_tono([G.vacaN, G.vacaNL], 0.5 - V * 0.01, x, y); continue; }
    if (morro < 1) { const v = 1.5 - (V - 40) * 0.03 - U * 0.012 - (morro > 0.82 ? 0.8 : 0) + (h(x >> 1, y >> 1, 6) - 0.5) * 0.5 + (Math.sin(U * 0.45) * Math.sin(V * 0.5) > 0.78 ? -0.8 : 0); P[i] = g1_tono([G.hocicoS, G.hocico, G.hocicoL], v, x, y); continue; }
    if (frente < 1 || cara) { const borde = (frente < 1 ? frente : 0) > 0.85 || aU > 47 - (V + 14) * 0.22, n = (aU > 20 + 6 * Math.sin(V * 0.06) ? 1.4 : 0) + Math.sin(U * 0.07 + 1) * 0.6 + Math.sin(V * 0.08 - U * 0.03) * 0.5 + (EL(aU, V, 40, -14, 16, 12) < 1 ? 2 : 0) - (aU < 14 ? 2 : 0);
      const negro = n > 1.2 + (g1_um(x, y) - 0.5) * 0.35, sh = 0.75 - U * 0.006 - V * 0.004 - (borde ? 0.5 : 0) + (h(x >> 1, y >> 1, 3) - 0.5) * 0.3;
      P[i] = negro ? g1_tono([G.vacaN, G.vacaNL], sh, x, y) : g1_tono([G.vacaBS, G.vacaB], sh + 0.25, x, y); continue; }
    if (cuello && y >= 0) P[i] = g1_tono([hex('#1a181e'), G.vacaN], 0.6 + U * 0.008 + (h(x >> 2, y >> 2, 4) - 0.5) * 0.3, x, y);
  }
  // los cuernos chiquitos (botones) y el mechón de la testuz
  for (const sg of [-1, 1]) { const [hx, hy] = S(sg * 30, -66); g1_bola(R, hx, hy, 3.5, 3, [hex('#a89878'), hex('#d0c4a4'), hex('#ece2c8'), G.blanco]); }
  for (let k = -4; k <= 4; k++) { const [a0, b0] = S(k * 5, -62), [a1, b1] = S(k * 5 + Math.sin(t * 2 + k), -54); R.linea(a0, b0, a1, b1, k % 2 ? G.vacaBS : G.vacaB); }
  // los ojos grandes y tranquilos, a los lados, con pestañas y un parpadeo de vez en cuando
  const ab = (t % 4.7) < 0.15;
  for (const sg of [-1, 1]) { const [ex, ey] = S(sg * 40, -14); R.disco(ex, ey, 7, G.vacaN); if (!ab) { R.disco(ex, ey, 5.5, hex('#3a2418')); R.disco(ex + sg, ey + 1, 2.8, hex('#0e0806')); R.rect(ex - 2, ey - 3, ex - 1, ey - 2, G.blanco); } else { const [a0, b0] = S(sg * 40 - 6, -14), [a1, b1] = S(sg * 40 + 6, -14); R.linea(a0, b0, a1, b1, G.vacaNL); }
    for (let k = -2; k <= 2; k++) { const [a0, b0] = S(sg * 40 + k * 3, -21), [a1, b1] = S(sg * 40 + k * 3.6, -25); R.linea(a0, b0, a1, b1, G.vacaN); } }
  // los ollares que respiran (con su brillo húmedo) y la boca que rumia
  for (const sg of [-1, 1]) { const [nx, ny] = S(sg * 17, 50); R.disco(nx, ny, 6 + resp, G.hocicoS); R.disco(nx + sg, ny + 1, 4 + resp, hex('#4a1a22')); R.pset(nx - 2, ny - 3, G.blanco); R.pset(nx - 3, ny - 2, G.hocicoL); }
  { let p = null; for (let k = -24; k <= 24; k += 4) { const q = S(k, 66 + Math.abs(k) * -0.12 + rum * (1 - Math.abs(k) / 24)); if (p) R.linea(p[0], p[1], q[0], q[1], hex('#6a2a30')); p = q; } }
  // su aliento: nubecillas tibias que salen de los ollares
  for (let k = 0; k < 2; k++) { const v = ((t * 0.6 + k * 0.5) % 1); if (v < 0.7) { const [ox, oy] = S((k ? 1 : -1) * 17, 56), x = ox + (k ? 1 : -1) * v * 18, y = oy + v * 6; for (let j = -3; j <= 3; j++) for (let i2 = -4; i2 <= 4; i2++) if (i2 * i2 + j * j * 2 < 16 * (0.5 + v) && g1_um(Math.round(x + i2), Math.round(y + j)) < 0.35 * (1 - v)) R.pset(Math.round(x + i2), Math.round(y + j), G.blanco); } }
  const boca = S(0, 68);
  // hierba que le cuelga de la boca
  for (let k = 0; k < 4; k++) { const x = boca[0] - 14 + k * 5, sw = Math.sin(t * 4 + k) * 2; R.linea(x, boca[1] - 2, x - 5 + sw, boca[1] + 9 + k, k % 2 ? G.hierba : G.hierbaL); }
  // la lengua: sale de la boca, baja y la punta se enrosca hacia arriba como una cuchara
  if (u <= 0) return [Math.round(boca[0]), Math.round(boca[1])];
  const p0 = [boca[0] - 4, boca[1] + 1], tip = [lerp(boca[0] - 8, 150, u), lerp(boca[1] + 2, 158, u)], c1 = [lerp(boca[0] - 12, 190, u), lerp(boca[1] + 4, 168, u)];
  let px = null, py = null;
  for (let i = 0; i <= 30; i++) { const s = i / 30, a = (1 - s) * (1 - s), b = 2 * s * (1 - s), c = s * s, x = a * p0[0] + b * c1[0] + c * tip[0], y = a * p0[1] + b * c1[1] + c * tip[1], w = 6 - s * 2.5;
    R.disco(x, y, w, (qx, qy) => g1_tono([G.lenguaS, G.lengua, G.lenguaL], 1.3 - (qy - y) / w * 0.9 + (h(qx, qy, 2) - 0.5) * 0.4, qx, qy));
    if (i % 3 === 0) R.pset(Math.round(x), Math.round(y - w * 0.3), G.lenguaS); px = x; py = y; }
  R.disco(px - 4, py - 3, 3.5, G.lengua); R.disco(px - 5, py - 4, 2, G.lenguaL);
  return [Math.round(px), Math.round(py - 4)];
}

// el sendero: plano general (la fila de hormigas, las hierbas gigantes, la gota y la vaca) y la hormiga de cerca
const g1_BRIZNAS = [[8, 152, 120, 9, 10], [24, 150, 84, 7, -6], [52, 152, 130, 10, 14], [70, 150, 70, 6, -4], [104, 151, 104, 8, 8], [140, 150, 64, 6, -8], [176, 151, 92, 7, 6], [206, 150, 120, 9, 18], [228, 151, 74, 6, -6], [258, 150, 112, 9, 10], [292, 152, 86, 8, -12], [312, 150, 128, 9, -20]];

// el sendero: el plano general y la hormiga de cerca, con lo que se mueve
function g1_sendero(R, t, o, cam) {
  const G = g1_C, hierbas = [[G.hierbaD, G.hierbaS, G.hierba], [G.hierbaS, G.hierba, G.hierbaL], [hex('#5a7a24'), hex('#8aa43a'), G.hierbaY]];
  if (cam === 'hormiga') {
    const F = g1_capa(R, 'sen-macro', (B, F) => g1_senderoFijo(B, F, R, true));
    R.buf.set(F.b);
    g1_nubes(R, t, F.mask, [[0, 26, 36, 2], [200, 48, 24, 4], [330, 18, 48, 1]], [hex('#c8d8e8'), hex('#eef4f8'), hex('#ffffff')], 460);
    g1_pajaros(R, t, F.mask, 40, 2, 16, hex('#3a4a5a'), 3);
    // granos de arena que pasan por debajo (el suelo corre: la hormiga anda en su sitio)
    for (let k = 0; k < 18; k++) { const x = ((h(k, 1, 4) * 360 - t * 14) % 360 + 360) % 360 - 20, y = 160 + h(k, 2, 4) * 10, r = 1.5 + h(k, 3, 4) * 2.5; g1_bola(R, x, y, r * 1.3, r, [G.tierraS, G.camino, G.caminoL, hex('#f0dcb0')]); }
    // dos briznas al fondo y la hormiga a escala grande con su hoja (y la obrera diminuta encima)
    g1_brizna(R, 30, 162, 120, 12, 14, t, 1, hierbas[0]); g1_brizna(R, 238, 162, 96, 10, -10, t, 4, hierbas[0]);
    const top = g1_hormiga(R, 96, 164, t, { s: 6, dir: 1, hoja: g1_HOJAS[0], minima: true, vel: 4 });
    return { suelo: 168, libre: [190, 300], hormiga: [96, 164], hojaPunta: top ? top.map(Math.round) : null };
  }
  const F = g1_capa(R, 'sen-gen', (B, F) => g1_senderoFijo(B, F, R, false));
  R.buf.set(F.b);
  g1_nubes(R, t, F.mask, [[0, 18, 26, 2.2], [160, 30, 16, 4.5], [300, 12, 34, 1.1]], [hex('#c8d8e8'), hex('#eef4f8'), hex('#ffffff')], 460);
  g1_pajaros(R, t, F.mask, 28, 3, 20, hex('#3a4a5a'), 0);
  // la vaca: lejos y borrosa, o el morro que llena media pantalla
  let lengua = null;
  if (o.vaca !== 'cerca') g1_vacaLejos(R, t);
  // las hierbas gigantes del fondo (detrás de la fila) y un trébol
  for (const [x, y, hh, w, inc] of g1_BRIZNAS) g1_brizna(R, x, y, hh, w, inc, t, x, hierbas[(x >> 3) % 3]);
  R.linea(132, 150, 128, 116, G.hierbaS); for (const [dx, dy] of [[-4, -2], [3, -3], [0, 3]]) { R.disco(128 + dx, 114 + dy, 3.4, G.hierbaS); R.disco(128 + dx, 113 + dy, 2.6, G.hierba); R.pset(128 + dx, 113 + dy, G.hierbaL); }
  // la gota de rocío en su brizna, con el cielo dentro y el destello que guiña
  { const gx = 214 + Math.round(Math.sin(t * 1.4 + 206 * 1.3) * 2), gy = 70; g1_bola(R, gx, gy, 5, 5.5, [hex('#5a8aa0'), hex('#a8d0e0'), hex('#d8f0f8'), G.blanco]); R.rect(gx - 3, gy + 2, gx + 3, gy + 3, G.hierbaS);
    const g = (Math.sin(t * 2.2) + 1) / 2; if (g > 0.4) { R.pset(gx - 2, gy - 3, G.blanco); R.linea(gx - 2, gy - 6, gx - 2, gy, G.blanco); R.linea(gx - 5, gy - 3, gx + 1, gy - 3, G.blanco); } }
  if (o.vaca === 'cerca') lengua = g1_vacaCerca(R, t, g1_lim(o.lengua ?? 0));
  // las que vuelven al hormiguero sin carga, más atrás y más pequeñas
  for (let k = 0; k < 4; k++) { const x = ((h(k, 3) * 400 - t * 13) % 400 + 400) % 400 - 40; g1_hormiga(R, x, 150, t, { s: 0.8, dir: -1, k: k + 7, vel: 13 }); }
  // la fila de cortadoras con sus trozos de hoja (alguna, de pétalo), hacia el hormiguero de la derecha
  const sp = o.hormigas ?? 1;
  for (let k = 0; k < 8; k++) { const x = ((k * 46 + t * 9 * sp) % 368) - 40; if (x > 288) continue; g1_hormiga(R, x, 157 + (k % 2), t, { s: 1.2, dir: 1, k, hoja: g1_HOJAS[k % 4], minima: k === 3, vel: 9 * sp }); }
  return { suelo: 160, libre: [40, 260], fila: 157, hormiguero: [300, 154], gota: [214, 70], vaca: o.vaca === 'cerca' ? [226, 90] : [110, 64], lenguaPunta: lengua };
}

// lo de delante del sendero: briznas cercanas (después de los actores)
function g1_senderoDelante(R, t, o, cam) {
  const G = g1_C, f = [G.hierbaD, G.hierbaS, G.hierba];
  if (cam === 'hormiga') { g1_brizna(R, 4, 182, 150, 16, 26, t, 7, f); g1_brizna(R, 312, 182, 110, 14, -18, t, 9, f); return; }
  // briznas de hierba de delante en las esquinas de abajo (más oscuras y más gruesas: están cerca)
  for (const [x, hh, w, inc, k] of [[4, 64, 9, 10, 1], [14, 40, 7, 6, 2], [-2, 88, 10, 18, 3], [306, 70, 9, -12, 4], [316, 46, 8, -6, 5], [294, 36, 6, -4, 6]]) g1_brizna(R, x, 182, hh, w, inc, t, k, f);
}

// la espuma absorbente azul de pirámides (vista de frente o desde arriba): cada pirámide con su cara de luz y de sombra
function g1_espuma(R, x0, y0, x1, y1, p = 6) {
  const G = g1_C;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const u = ((x - x0) % p) / p - 0.5, v = ((y - y0) % p) / p - 0.5, c = Math.abs(u) > Math.abs(v) ? (u < 0 ? G.espumaL : G.espumaS) : (v < 0 ? G.espuma : G.espumaS); R.pset(x, y, Math.abs(u) < 0.09 && Math.abs(v) < 0.09 ? G.espumaL : c); }
}

// un aparato de banco (generador, analizador): caja con frente claro, pantalla, mandos, pilotos; o.traza su dibujo
function g1_aparato(R, x0, y0, x1, y1, t, k, tipo = 0) {
  const G = g1_C, { rect, pset, disco } = R;
  rect(x0, y0, x1, y1, G.instrS); rect(x0 + 1, y0 + 1, x1 - 1, y1 - 1, G.instr); rect(x0 + 1, y0 + 1, x1 - 1, y0 + 1, G.blanco); rect(x0 + 1, y1 - 1, x1 - 1, y1 - 1, G.instrS);
  const sw = Math.min(x1 - x0 - 14, Math.round((x1 - x0) * 0.55)), sh = y1 - y0 - 6;
  rect(x0 + 3, y0 + 3, x0 + 3 + sw, y0 + 3 + sh - 2, G.bancoS); rect(x0 + 4, y0 + 4, x0 + 2 + sw, y0 + 1 + sh, tipo === 1 ? hex('#101a2e') : G.pantallaV);
  R.recorte([x0 + 4, y0 + 4, x0 + 2 + sw, y0 + 1 + sh]);
  const cy = y0 + 3 + sh / 2, a = sh * 0.3;
  for (let x = x0 + 4; x <= x0 + 2 + sw; x++) { const u = x - x0 - 4;
    const y = tipo === 1 ? cy + a * 0.9 - Math.exp(-((u - sw * 0.5) ** 2) / (sw * 1.2)) * a * 1.8 + Math.sin(u * 1.7 + t * 9) * 0.4 : cy + Math.sin(u * 0.5 - t * 8 + k) * a * (0.6 + 0.3 * Math.sin(t * 1.3 + k));
    pset(x, Math.round(y), tipo === 1 ? hex('#ffd84a') : G.trazaV); if (u % 6 === 0) pset(x, Math.round(cy), hex('#2a4a3a')); }
  R.recorte(null);
  for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) { const kx = x0 + 7 + sw + i * 4, ky = y0 + 5 + j * 5; if (kx > x1 - 3) continue; disco(kx, ky, 1.5, G.bancoS); pset(kx, ky - 1, G.bancoL); }
  pset(x1 - 3, y1 - 3, Math.floor(t * 1.5 + k) % 2 ? G.pilotoV : hex('#2a5a2a')); pset(x1 - 5, y1 - 3, G.pilotoA);
  if (y1 - y0 > 14) g1_cifras(R, String(Math.floor(t * 3 + k * 7) % 90 + 10), x0 + 7 + sw, y1 - 8, hex('#ff6a3a'));
}

// el laboratorio, plano general: lo fijo. El banco va a la altura de los personajes (tablero y 136–141, faldón hasta
// y 155): quien está delante, de pie en el suelo (y 156), llega a las placas con la mano
function g1_dukeFijo(B, F, R) {
  const G = g1_C, { rect, pset, linea, poligono, disco } = R;
  // el techo de placas con su rejilla, el plafón, la rejilla del aire y un rociador (fuera de la barra del año)
  for (let y = 0; y <= 15; y++) for (let x = 0; x < 320; x++) B[y * 320 + x] = (y === 7 || y === 15 || x % 40 === 0) ? G.techoPS : (h(x >> 1, y, 3) > 0.9 ? G.techoPS : G.techoP);
  rect(184, 1, 252, 6, G.techoPS); rect(185, 2, 251, 5, hex('#f8f8f0')); for (let x = 189; x < 251; x += 6) rect(x, 2, x, 5, G.techoP);
  rect(256, 2, 274, 12, G.techoPS); rect(257, 3, 273, 11, hex('#d0cbc0')); for (let y = 4; y < 11; y += 2) rect(258, y, 272, y, G.techoPS);
  disco(176, 13, 1.5, G.aluS); pset(176, 14, G.aluL);
  rect(0, 16, 319, 17, G.bloqueJ);
  // la pared de bloques de hormigón pintados: juntas a matajunta con su luz, poros, desconchones y la luz del plafón
  for (let y = 18; y < 132; y++) { const fila = Math.floor((y - 18) / 9), fy = (y - 18) % 9;
    for (let x = 0; x < 320; x++) { const fx = (x + (fila % 2) * 18) % 36; let c;
      if (fy === 8 || fx === 35) c = G.bloqueJ; else if (fy === 0 || fx === 0) c = G.bloqueL;
      else c = g1_tono([G.bloqueS, G.bloque, G.bloqueL], 1.1 + (h(x, y, 2) - 0.5) * 0.5 + (h(x >> 3, fila, 4) - 0.5) * 0.3 - (y < 26 ? 0.3 : 0) + (Math.abs(x - 218) < 40 && y < 60 ? 0.25 : 0) - (y > 118 ? 0.25 : 0), x, y);
      B[y * 320 + x] = c; } }
  for (const [cx, cy, r] of [[150, 104, 5], [272, 30, 4], [30, 60, 3]]) for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r * 2; x <= cx + r * 2; x++) if (((x - cx) / 2) ** 2 + (y - cy) ** 2 < r * r && h(x, y, 9) < 0.5) B[y * 320 + x] = g1_mez(B[y * 320 + x], G.bloqueS, 0.5);
  // el zócalo de goma y el suelo de baldosas de vinilo con motas, rozaduras y el reflejo del plafón y de la ventana
  rect(0, 132, 319, 137, hex('#4a4a50')); rect(0, 132, 319, 132, hex('#6a6a72')); for (let x = 3; x < 320; x += 11) pset(x, 135, hex('#3a3a40'));
  for (let y = 138; y < 180; y++) { const z = 60 / (y - 90), v = (1 - z) / 0.09;
    for (let x = 0; x < 320; x++) { const u = (x - 160) * z / 26, fu = u - Math.floor(u), fv = v - Math.floor(v), iu = Math.floor(u), iv = Math.floor(v);
      let c = fu < 0.04 || fv < 0.06 ? G.viniloS : ((iu + iv) & 1) ? G.vinilo : G.viniloL; if (h(x, y, 6) > 0.93) c = G.viniloM; if (h(x, y, 7) > 0.96) c = G.viniloS;
      const ref = Math.max(1 - Math.abs(x - 218) / 26, 0) * (y > 150 ? 0.5 : 0);
      if (ref > 0 && g1_um(x, y) < ref * 0.8) c = g1_mez(c, G.blanco, 0.35);
      B[y * 320 + x] = c; } }
  for (const [cx, cy, w] of [[70, 168, 14], [120, 175, 10], [190, 166, 12], [286, 172, 16]]) for (let i = -w; i <= w; i++) { const y = Math.round(cy - Math.sqrt(Math.max(0, w * w - i * i)) * 0.18); if (h(i, cy, 11) < 0.7) pset(cx + i, y, G.viniloM); }
  // el desagüe del suelo y la cinta amarilla y negra que marca la zona del banco
  disco(300, 162, 3.5, G.viniloM); disco(300, 162, 2.5, G.aluS); for (let x = 298; x <= 302; x += 2) linea(x, 160, x, 164, G.aluD);
  for (let x = 20; x < 250; x++) { const y = 161 + Math.round((x - 20) * 0); pset(x, y, ((x >> 2) & 1) ? G.amarillo : hex('#1e1e22')); pset(x, y + 1, ((x >> 2) & 1) ? G.amarilloS : hex('#141416')); }
  // la puerta de la izquierda (el hueco de la ventanilla se pinta en vivo)
  rect(2, 26, 26, 131, G.bloqueJ);
  // el extintor colgado junto a la puerta
  rect(28, 100, 32, 103, hex('#2a2a2e')); rect(27, 104, 32, 124, hex('#a8221a')); rect(28, 104, 29, 123, hex('#e0483a')); rect(32, 105, 32, 123, hex('#6a120e')); rect(27, 112, 32, 114, G.blanco); linea(32, 101, 34, 108, hex('#1a1a1a')); linea(34, 108, 33, 120, hex('#1a1a1a'));
  // la pizarra blanca con ondas, un círculo con flechas y fórmulas hechas de símbolos (sin letras)
  rect(34, 30, 126, 84, G.instrS); rect(35, 31, 125, 83, hex('#f4f6f4')); rect(35, 31, 125, 31, G.blanco); rect(34, 84, 126, 86, G.instrS);
  for (let y = 33; y < 82; y++) for (let x = 37; x < 124; x++) if (h(x >> 2, y >> 2, 12) > 0.86 && g1_um(x, y) < 0.3) pset(x, y, hex('#e2e6e4'));
  for (let x = 40; x < 84; x++) { pset(x, Math.round(44 + Math.sin(x * 0.4) * 3), hex('#2a5ac8')); pset(x, Math.round(58 + Math.sin(x * 0.4 + 1) * 3), hex('#c83a3a')); }
  R.anillo(104, 52, 10, hex('#2a2a2a')); R.anillo(104, 52, 5, hex('#c86a2a')); for (const dy of [-12, -6, 0, 6, 12]) linea(84, 52 + dy, 90, 52 + dy * 0.8, hex('#2a8a3a'));
  for (let k = 0; k < 4; k++) { linea(42 + k * 18, 72, 50 + k * 18, 72, hex('#3a3a3a')); linea(46 + k * 18, 69, 46 + k * 18, 75, k % 2 ? hex('#3a3a3a') : hex('#f4f6f4')); }
  rect(50, 85, 64, 86, hex('#2a5ac8')); rect(68, 85, 80, 86, hex('#c83a3a')); rect(86, 85, 92, 86, hex('#2a2a2a')); rect(110, 84, 122, 86, hex('#3a3a40')); rect(111, 84, 121, 84, hex('#6a6a72'));
  // la regleta de enchufes bajo la pizarra, con los cables que bajan al banco
  rect(38, 92, 122, 95, G.instr); rect(38, 92, 122, 92, G.blanco); rect(38, 95, 122, 95, G.instrS);
  for (let x = 44; x < 120; x += 10) { rect(x, 93, x + 3, 94, G.instrS); }
  for (const [x, col, x2] of [[45, '#1a1a1e', 30], [65, '#1a1a1e', 58], [85, '#3a3a40', 96], [105, '#1a1a1e', 150]]) { rect(x, 93, x + 3, 95, hex('#2a2a2e')); linea(x + 1, 96, x + (x2 - x) * 0.4, 106, hex(col)); linea(x + (x2 - x) * 0.4, 106, x2, 118, hex(col)); }
  // la balda de los archivadores y las cajas de piezas
  rect(64, 112, 126, 113, G.aluS); rect(64, 112, 126, 112, G.aluL); for (const x of [66, 122]) linea(x, 114, x + 3, 117, G.aluD);
  [[66, 98, 72, '#2a4a8a'], [73, 100, 78, '#c8a030'], [79, 97, 85, '#3a3a40'], [86, 99, 91, '#8a2a2a'], [92, 98, 98, '#2a6a4a']].forEach(([a, b, c, col]) => { rect(a, b, c, 111, hex(col)); rect(a, b, c, b, g1_mez(hex(col), G.blanco, 0.4)); rect(a + 1, b + 4, c - 1, b + 6, G.blanco); rect(a + 2, b + 5, c - 2, b + 5, hex('#8a8a8a')); disco((a + c) >> 1, 107, 1, hex('#1a1a1a')); });
  [[102, 104, 113, hex('#c8b48a')], [114, 106, 124, hex('#b4bac4')]].forEach(([a, b, c, col]) => { rect(a, b, c, 111, col); rect(a, b, c, b, g1_mez(col, G.blanco, 0.4)); rect(c, b, c, 111, g1_mez(col, hex('#000000'), 0.3)); rect(a + 3, b + 2, a + 6, b + 3, G.blanco); });
  // el tablero perforado con las herramientas colgadas: rollos de coaxial, alicates, llave, la cinta de cobre y un cúter
  rect(132, 54, 194, 92, hex('#8a6a42')); rect(133, 55, 193, 91, hex('#b08a58')); rect(133, 55, 193, 55, hex('#c8a270'));
  for (let y = 58; y < 90; y += 4) for (let x = 136; x < 192; x += 4) pset(x, y, hex('#6a4e2c'));
  for (const [cx, cy, r, col] of [[144, 66, 7, '#1a1a1e'], [160, 64, 5, '#3a6ac8'], [178, 68, 8, '#2a2a2e']]) { pset(cx, cy - r - 1, G.aluD); for (let k = 0; k < 3; k++) R.anillo(cx, cy + k, r - k * 0.6, hex(col)); R.anillo(cx, cy, r - 1, g1_mez(hex(col), G.blanco, 0.3)); }
  linea(140, 78, 144, 88, hex('#c83a3a')); linea(144, 78, 140, 88, hex('#c83a3a')); disco(142, 83, 1, G.aluS); linea(140, 77, 141, 80, G.aluS); linea(144, 77, 143, 80, G.aluS);
  linea(152, 78, 152, 89, G.aluS); disco(152, 78, 2, G.aluS); pset(152, 78, hex('#b08a58')); rect(151, 87, 153, 89, G.aluD);
  disco(166, 82, 4, G.cobreS); disco(166, 82, 3, G.cobre); disco(166, 82, 1.5, hex('#b08a58')); pset(164, 80, G.cobreL);
  rect(178, 80, 180, 89, G.amarillo); rect(178, 80, 178, 89, hex('#fff08a')); rect(179, 77, 179, 79, G.aluL);
  rect(186, 78, 190, 88, hex('#3a3a40')); rect(187, 79, 189, 84, hex('#f4f6f4')); for (let y = 80; y < 84; y++) pset(188, y, (y & 1) ? hex('#3a3a40') : hex('#c83a3a'));
  // el póster del espectro (una franja de colores con ondas que se acortan, sin letras)
  rect(136, 24, 178, 50, G.instrS); rect(137, 25, 177, 49, hex('#f4f2ea'));
  for (let x = 139; x < 176; x++) { const u = (x - 139) / 37, c = [hex('#c83a3a'), hex('#e8903a'), hex('#e8d83a'), hex('#4ab84a'), hex('#3a8ae8'), hex('#8a4ad8')][Math.min(5, Math.floor(u * 6))]; rect(x, 40, x, 46, c); pset(x, Math.round(32 + Math.sin(x * (0.2 + u * 1.1)) * 3), hex('#2a2a3a')); }
  // la ventana al campus (el marco; lo de fuera se pinta en vivo): marco de aluminio, alféizar y la persiana recogida
  rect(197, 46, 229, 90, G.aluD); rect(198, 47, 228, 89, G.aluS); rect(229, 47, 229, 90, G.aluD); rect(196, 90, 231, 92, G.alu); rect(196, 90, 231, 90, G.aluL); rect(196, 92, 231, 92, G.aluD);
  rect(199, 48, 227, 51, hex('#e8e4d8')); for (let y = 48; y <= 51; y++) linea(199, y, 227, y, (y & 1) ? hex('#c8c4b8') : hex('#f0ece0'));
  // la maceta del alféizar: un cactus
  rect(220, 85, 225, 89, hex('#b4643a')); rect(220, 85, 225, 85, hex('#d8844e')); rect(222, 79, 223, 84, hex('#3a7a3a')); pset(221, 81, hex('#3a7a3a')); pset(221, 80, hex('#3a7a3a')); pset(222, 79, hex('#6aa85a'));
  // la estantería metálica de la derecha con aparatos, carretes de cable coaxial, cajas y piezas de espuma
  for (const x of [232, 312]) { rect(x, 46, x + 2, 137, G.aluD); rect(x, 46, x, 137, G.aluS); rect(x - 1, 136, x + 3, 137, hex('#2a2a2e')); }
  for (const y of [48, 76, 104, 128]) { rect(232, y, 314, y + 2, G.aluS); rect(232, y, 314, y, G.aluL); }
  g1_espuma(R, 236, 56, 262, 75, 5);
  [[266, 62, 280, 75, '#3a6a9a'], [282, 66, 308, 75, '#c8b48a']].forEach(([a, b, c, d, col]) => { rect(a, b, c, d, hex(col)); rect(a, b, c, b, g1_mez(hex(col), G.blanco, 0.4)); rect(c, b, c, d, g1_mez(hex(col), hex('#000000'), 0.3)); rect(a + 3, b + 4, a + 8, b + 6, G.blanco); });
  for (const [cx, col] of [[300, '#c83a3a']]) { disco(cx, 94, 8, G.bancoS); R.anillo(cx, 94, 7, hex(col)); R.anillo(cx, 94, 5, hex(col)); R.anillo(cx, 94, 3.5, hex(col)); disco(cx, 94, 2, G.alu); }
  [[236, 110, 252, 127, G.libroR], [254, 114, 268, 127, G.cuero], [270, 108, 290, 127, G.instrA]].forEach(([a, b, c, d, col]) => { rect(a, b, c, d, col); rect(a, b, c, b, g1_mez(col, G.blanco, 0.35)); for (let y = b + 3; y < d; y += 4) rect(a + 2, y, a + 6, y, g1_mez(col, G.blanco, 0.5)); });
  rect(294, 114, 310, 127, G.papel); rect(294, 114, 310, 114, G.blanco); for (let y = 117; y < 127; y += 2) rect(296, y, 308, y, G.papelS);
  for (const [cx, col] of [[244, '#3a3a3a'], [262, '#3a6ac8'], [280, '#c8a030'], [298, '#2a2a2e']]) { disco(cx, 133, 4, G.bancoS); R.anillo(cx, 133, 3.5, hex(col)); disco(cx, 133, 1.5, G.alu); }
  // la repisa de los aparatos, sobre dos postes, encima del banco
  rect(152, 117, 236, 119, G.aluS); rect(152, 117, 236, 117, G.aluL); for (const x of [153, 233]) { rect(x, 120, x + 2, 135, G.aluD); rect(x, 120, x, 135, G.aluS); }
  // el banco de trabajo: sombra en el suelo, tablero negro de resina (visto un poco desde arriba), canto, faldón de
  // armarios metálicos con sus tiradores, el hueco de las rodillas con el taburete y la papelera, y el zócalo
  poligono([[26, 154], [238, 154], [248, 160], [18, 160]], (x, y) => g1_mez(B[y * 320 + x], G.viniloM, 0.55));
  rect(26, 136, 238, 139, G.banco); for (let x = 26; x <= 238; x++) { if (h(x, 1, 13) > 0.8) pset(x, 137, G.bancoL); if (h(x, 2, 13) > 0.9) pset(x, 138, G.bancoS); }
  rect(26, 136, 238, 136, G.bancoS); rect(26, 140, 238, 141, G.bancoS); rect(26, 140, 238, 140, G.bancoL);
  rect(28, 142, 236, 155, G.aluS); rect(28, 142, 236, 142, G.aluD); rect(28, 154, 236, 155, hex('#3a3e46'));
  for (const [x0, x1] of [[31, 74], [77, 120], [166, 199], [202, 233]]) { rect(x0, 145, x1, 152, G.alu); rect(x0, 145, x1, 145, G.aluL); rect(x1, 145, x1, 152, G.aluS); const m = (x0 + x1) >> 1; rect(m - 5, 147, m + 5, 148, G.aluD); rect(m - 5, 147, m + 5, 147, G.aluL); rect(x0 + 2, 150, x0 + 6, 151, G.blanco); }
  rect(124, 143, 162, 153, hex('#20242a')); rect(124, 143, 162, 143, hex('#14161a'));
  rect(130, 148, 146, 149, hex('#2a2a30')); rect(130, 148, 146, 148, hex('#4a4a52')); rect(137, 150, 139, 153, G.aluD);
  rect(150, 147, 158, 153, hex('#3a5a7a')); rect(150, 147, 158, 147, hex('#5a7a9a')); pset(152, 146, G.blanco); pset(155, 146, hex('#d8d4c8'));
  // encima del banco: las dos placas paralelas de aluminio, de canto (el hueco con los anillos que asoman y brillan), la
  // espuma azul en los extremos, la bocina de cobre que las alimenta por la izquierda y los coaxiales que suben
  g1_espuma(R, 52, 119, 60, 137, 4); g1_espuma(R, 144, 119, 150, 137, 4);
  linea(146, 124, 154, 116, hex('#c83a3a')); linea(154, 116, 160, 112, hex('#c83a3a')); linea(147, 133, 158, 120, hex('#3a6ac8')); linea(158, 120, 200, 113, hex('#3a6ac8'));
  rect(60, 121, 144, 126, G.aluS); rect(60, 121, 144, 121, G.aluL); rect(60, 122, 144, 123, G.alu); for (let x = 64; x < 144; x += 9) pset(x, 124, G.aluD);
  rect(60, 127, 144, 131, hex('#14181e'));
  for (let x = 62; x < 143; x++) { const r = Math.abs(x - 102); if (r < 34) { if (r < 8) { rect(x, 127, x, 131, r < 6 ? G.cobre : G.cobreS); if (r < 3) pset(x, 127, G.cobreL); } else if ((r % 4) < 2) { pset(x, 127, G.fibra); pset(x, 131, G.fibra); pset(x, 128 + (x % 3), (x % 3) ? G.cobre : G.cobreL); } } }
  rect(60, 132, 144, 137, G.aluS); rect(60, 132, 144, 132, G.aluL); rect(60, 137, 144, 137, G.aluD);
  for (const x of [62, 102, 141]) { rect(x, 118, x + 1, 137, G.aluD); pset(x, 118, G.aluL); }
  rect(28, 124, 35, 131, G.cobreS); rect(28, 124, 35, 124, G.cobreL); rect(30, 132, 33, 137, G.aluD); disco(31, 127, 1, G.cobreL);
  poligono([[36, 125], [52, 119], [52, 137], [36, 131]], G.cobreS); poligono([[36, 125.5], [52, 119.5], [52, 121], [36, 126.5]], G.cobreL); for (let x = 39; x < 52; x += 4) linea(x, 125 - (x - 36) * 0.37, x, 131 + (x - 36) * 0.37, G.cobre);
  // los cachivaches del banco: la bandeja con las piezas de cobre, las pinzas, el soldador en su soporte, papeles y la taza
  rect(158, 134, 174, 137, G.aluD); rect(159, 134, 173, 135, G.alu); for (let x = 160; x < 173; x += 2) pset(x, 135, (x % 4) ? G.cobre : G.cobreL);
  linea(160, 133, 171, 131, G.aluL); linea(160, 132, 171, 130, G.aluS);
  rect(175, 123, 185, 137, hex('#2a2a2e')); rect(176, 124, 184, 136, hex('#e8b830')); rect(176, 124, 184, 124, hex('#fff08a')); rect(177, 125, 183, 130, hex('#1a2a1a')); disco(180, 133, 2, hex('#2a2a2e')); pset(180, 132, G.aluL); linea(178, 137, 172, 141, hex('#c83a3a')); linea(182, 137, 186, 141, hex('#1a1a1e'));
  rect(186, 130, 196, 137, hex('#2a2e34')); rect(186, 130, 196, 130, hex('#4a4e56')); disco(189, 134, 1.5, hex('#c8c4b8')); rect(192, 133, 194, 134, hex('#3a1010'));
  for (let k = 0; k < 4; k++) R.anillo(194, 125 + k * 2, 1.6, G.aluS); linea(192, 122, 196, 129, hex('#c8c4b8')); linea(196, 129, 197, 131, G.aluD); linea(189, 137, 186, 141, hex('#1a1a1e'));
  rect(222, 129, 228, 137, G.blanco); rect(229, 131, 230, 134, G.blanco); rect(222, 129, 228, 129, hex('#5a3a2a')); rect(223, 131, 227, 133, hex('#3a6ac8'));
  poligono([[232, 137], [237, 137], [236, 133], [231, 133]], G.papel); linea(231, 133, 236, 133, G.blanco);
}
// los rayos de microondas alrededor del cilindro: u 0–1 hasta dónde ha llegado el frente; capa false = chocan y hay sombra
function g1_rayos(R, t, cx, cy, a, b, u, capa, clip) {
  const cols = ['#ff5a5a', '#ff9a3a', '#ffe05a', '#7ae05a', '#3ad8e8', '#5a8aff', '#b070ff'].map(hex), front = -20 + u * 360;
  R.recorte(clip);
  for (let i = 0; i < 18; i++) { const c = -85 + 10 * i, base = cols[i % 7], luz = g1_mez(base, hex('#ffffff'), 0.6), som = g1_mez(base, hex('#101020'), 0.5);
    for (let x = clip[0]; x <= Math.min(clip[2], front); x += 0.4) {
      const dx = x - cx, r = Math.hypot(dx, c); let px = x, py = cy + c;
      if (capa && r < b) { const rr = a + 1 + r * (b - a - 1) / b, f = rr / r; px = cx + dx * f; py = cy + c * f; }
      if (!capa && r <= a + 0.5 && dx < 0) break;
      if (!capa && dx > 0 && Math.abs(c) < a) break;
      const fase = x * 0.16 - t * 5.5 + i * 0.3, s = Math.sin(fase), wig = Math.sin(x * 0.25 - t * 7 + i) * 1.1;
      const col = front - x < 8 ? (g1_um(Math.round(px), Math.round(py)) < (front - x) / 8 ? base : null) : s > 0.55 ? luz : s < -0.55 ? som : base;
      if (col != null) { R.pset(Math.round(px), Math.round(py + wig), col); R.pset(Math.round(px), Math.round(py + wig) + 1, col === luz ? base : som); }
    }
  }
  R.recorte(null);
}

// el laboratorio: plano general y la vista desde arriba de los anillos con las ondas
function g1_duke(R, t, o, cam) {
  const G = g1_C;
  if (cam === 'ondas') {
    const F = g1_capa(R, 'duke-ondas', (B, F) => {
      // la placa de aluminio cepillado, vista desde arriba, con sus tornillos, rodeada de espuma azul
      g1_espuma(R, 0, 0, 319, 179, 7);
      for (let y = 22; y <= 168; y++) for (let x = 8; x <= 312; x++) { const v = 1.6 + (h(x >> 4, y, 7) - 0.5) * 0.8 + (h(x, y, 8) - 0.5) * 0.3 - (x - 8) * 0.002 + (y < 26 || x < 12 ? 0.8 : 0) - (y > 164 || x > 308 ? 0.8 : 0); B[y * 320 + x] = g1_tono([hex('#3e434c'), G.aluD, G.aluS, G.alu], v - 0.2, x, y); }
      // el cepillado del aluminio (rayas largas que brillan a trozos), la cuadrícula grabada de puntos y una mancha de grasa
      for (let y = 23; y < 168; y++) { const sem = h(y, 0, 31); if (sem < 0.55) continue; const x0 = 8 + Math.floor(h(y, 1, 31) * 200), L = 30 + Math.floor(h(y, 2, 31) * 90);
        for (let x = x0; x < Math.min(312, x0 + L); x++) if (g1_um(x, y) < 0.6) B[y * 320 + x] = g1_mez(B[y * 320 + x], sem > 0.85 ? G.aluL : G.aluD, 0.35); }
      for (let y = 30; y < 168; y += 16) for (let x = 14; x < 312; x += 2) if (((x - 14) % 16) < 1 || (x % 4) === 0) B[y * 320 + x] = g1_mez(B[y * 320 + x], G.aluL, 0.25);
      for (let y = 140; y < 156; y++) for (let x = 250; x < 280; x++) if (((x - 265) / 15) ** 2 + ((y - 148) / 7) ** 2 < 1 && g1_um(x, y) < 0.4) B[y * 320 + x] = g1_mez(B[y * 320 + x], hex('#2a2e36'), 0.3);
      for (let y = 34; y < 168; y += 32) for (let x = 24; x < 312; x += 36) { R.disco(x, y, 2.2, G.aluD); R.disco(x, y, 1.4, G.aluS); R.pset(x - 1, y - 1, G.aluL); R.linea(x - 1, y + 1, x + 1, y - 1, G.aluD); }
      // la bocina de la izquierda, por donde entran las ondas
      R.poligono([[0, 30], [18, 40], [18, 152], [0, 162]], G.cobreS); R.poligono([[0, 34], [16, 42], [16, 150], [0, 158]], hex('#2a1a10')); for (let y = 44; y < 150; y += 8) R.linea(1, y + (y - 96) * 0.12, 15, y, G.cobreS);
      R.linea(0, 30, 18, 40, G.cobreL); R.linea(18, 40, 18, 152, G.cobreL);
      // las sombras de las muestras y una regla grabada en el borde de la placa
      for (let x = 30; x < 300; x += 6) R.rect(x, 165, x, x % 30 === 0 ? 167 : 166, G.aluD);
    });
    R.buf.set(F.b);
    const cx = 140, cy = 96, a = 20, b = 56, capa = !o.sinCapa;
    // los anillos de fibra de vidrio con sus piezas de cobre (en capa) y el cilindro de cobre del centro
    if (capa) {
      for (let y = cy - b - 1; y <= cy + b + 1; y++) for (let x = cx - b - 1; x <= cx + b + 1; x++) { const r = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (r < a + 1 || r > b + 0.5) continue; const q = (r - a - 2) / 3.6, f = q - Math.floor(q);
        if (f < 0.55) R.pset(x, y, f < 0.12 ? G.fibraS : G.fibra); else R.pset(x, y, g1_mez(R.pget(x, y), hex('#1a1e26'), 0.4)); }
      for (let i = 0; i < 10; i++) { const r = a + 3.2 + i * 3.6, n = Math.floor(r * 2 * Math.PI / 4.2), giro = i % 2 ? t * 0.0 : 0;
        for (let j = 0; j < n; j++) { const an = j / n * Math.PI * 2 + giro, x = Math.round(cx + Math.cos(an) * r), y = Math.round(cy + Math.sin(an) * r); R.pset(x, y, G.cobre); R.pset(x + 1, y, j % 2 ? G.cobreS : G.cobreL); } }
    } else {
      // sin capa: la sombra que dejan detrás las ondas que chocan
      for (let y = cy - a; y <= cy + a; y++) for (let x = cx; x <= 312; x++) { const k = (1 - Math.abs(y - cy) / a) * 0.6 + 0.2; if (g1_um(x, y) < k) R.pset(x, y, g1_mez(R.pget(x, y), hex('#101420'), 0.55)); }
    }
    // el cilindro de cobre visto desde arriba: una cara plana torneada (anillos finos), el canto con luz arriba a la
    // izquierda y sombra abajo a la derecha, y su sombra en la placa
    R.disco(cx + 3, cy + 3, a, hex('#202630'));
    for (let y = cy - a - 1; y <= cy + a + 1; y++) for (let x = cx - a - 1; x <= cx + a + 1; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, r = Math.hypot(dx, dy); if (r > a) continue;
      const v = r > a - 2 ? 1.6 - (dx + dy) / a * 1.4 : 1.4 + (Math.sin(r * 2.2) > 0.6 ? 0.5 : 0) - (dx + dy) / a * 0.35 + (h(x, y, 3) - 0.5) * 0.3; R.pset(x, y, g1_tono([G.cobreS, G.cobre, G.cobreL, hex('#ffe6c0')], v, x, y)); }
    R.anillo(cx, cy, a + 0.5, hex('#5a2e12'));
    g1_rayos(R, t, cx, cy, a, b, g1_lim(o.ondas ?? 1), capa, [18, 23, 311, 167]);
    // sin capa: las ondas que rebotan en la cara de delante del cilindro (arcos que se abren)
    if (!capa && (o.ondas ?? 1) > 0.4) for (let m = 0; m < 3; m++) { const rr = a + 3 + ((t * 18 + m * 12) % 36); for (let an = 1.9; an < 4.4; an += 0.6 / rr) { const x = Math.round(cx + Math.cos(an) * rr), y = Math.round(cy + Math.sin(an) * rr); if ((Math.round(an * rr) & 1) && g1_um(x, y) < 1 - (rr - a) / 40) R.pset(x, y, hex('#f4f8ff')); } }
    return { suelo: 174, libre: [232, 312], centro: [cx, cy], radio: b, cilindro: a, bocina: [0, 18] };
  }
  const F = g1_capa(R, 'duke-gen', (B, F) => { g1_dukeFijo(B, F, R); g1_dukeCampus(B, F, R); });
  R.buf.set(F.b);
  // el plafón que parpadea de vez en cuando
  if ((t % 6.1) < 0.12 && Math.sin(t * 80) > 0) R.rect(185, 2, 251, 5, hex('#c8ccc8'));
  // la ventana: nubes a dos velocidades, pájaros, las copas de los robles que se mecen y alguien que cruza el césped
  { const hue = [201, 52, 227, 89]; R.recorte(hue);
    g1_nubes(R, t, F.mask, [[0, 56, 16, 1.2], [120, 52, 12, 2.1], [260, 60, 10, 3.4]], [hex('#a8c0dc'), hex('#dce8f4'), G.blanco], 330);
    g1_pajaros(R, t, F.mask, 58, 3, 9, hex('#3a3a4a'), 2);
    for (const [x, y, r, k] of [[205, 72, 7, 0], [222, 70, 8, 1]]) { const sw = Math.round(Math.sin(t * 1.4 + k * 2) * 1.2);
      R.disco(x + sw, y, r, hex('#2e5a2a')); R.disco(x + sw - 1, y - 1, r - 1.5, hex('#3e7a34')); R.disco(x + sw - 2, y - 3, r - 4, hex('#5a9a44')); for (let s = 0; s < 4; s++) R.pset(x + sw - 3 + s * 2, y - r + 2 + (s & 1), hex('#7ab85a')); }
    const u = (t * 0.07) % 1, px = 196 + u * 40; g1_figura(R, px, 87, t, [hex('#2a4a8a'), hex('#3a3a40'), hex('#d8a878'), hex('#3a2a1a')], { k: 0 });
    const u2 = ((t * 0.05) + 0.5) % 1, px2 = 232 - u2 * 40; g1_figura(R, px2, 86, t + 0.3, [hex('#c8a030'), hex('#2a3a5a'), hex('#a8784a'), hex('#1a1a1a')], { k: 1 });
    R.recorte(null);
    for (let y = 52; y <= 89; y++) for (let x = 201; x <= 227; x++) if ((x - y + Math.round(t * 6)) % 40 === 0 || (x - y + Math.round(t * 6)) % 40 === 3) R.pset(x, y, g1_mez(R.pget(x, y), G.blanco, 0.35));
    R.rect(213, 52, 214, 89, G.aluS); R.linea(224, 52, 224, 70, hex('#8a8a80')); R.disco(224, 71, 1, hex('#8a8a80')); R.rect(201, 68, 227, 69, G.aluS); R.rect(201, 68, 227, 68, G.aluL); }
  // la ventanilla de la puerta: el pasillo, con alguien que pasa de vez en cuando
  { R.rect(8, 40, 20, 70, G.aluD); R.rect(10, 42, 18, 68, hex('#a8b4bc')); R.recorte([10, 42, 18, 68]);
    for (let y = 42; y <= 68; y += 4) R.linea(10, y, 18, y, hex('#98a4ac'));
    const u = (t % 9) / 9, px = 2 + u * 26; g1_figura(R, px, 72, t, [hex('#8a2a2a'), hex('#2a3a5a'), hex('#e0b090'), hex('#3a2a1a')], { k: 1 }); R.recorte(null);
    R.rect(4, 28, 24, 30, G.aluS); R.rect(4, 30, 7, 131, G.alu); R.rect(21, 30, 24, 131, G.alu); R.rect(8, 30, 20, 39, G.alu); R.rect(8, 71, 20, 131, G.alu); R.rect(4, 30, 4, 131, G.aluL); R.disco(19, 100, 1.5, G.aluD); R.rect(8, 40, 9, 70, G.alu); R.rect(19, 40, 20, 70, G.alu); R.rect(10, 96, 18, 98, G.aluS);
    R.rect(5, 112, 23, 113, G.aluS); R.rect(5, 125, 23, 126, G.aluS); }
  // los aparatos de la repisa: el osciloscopio con su traza y el analizador de redes con su curva
  g1_aparato(R, 158, 96, 192, 116, t, 1, 0);
  g1_aparato(R, 198, 96, 232, 116, t, 2, 1);
  // el portátil de 2006 abierto en el banco, con el campo que se mueve alrededor del cilindro
  { R.rect(196, 133, 222, 136, hex('#2a2a2e')); R.rect(196, 137, 223, 137, hex('#1a1a1c')); for (let x = 198; x < 220; x += 2) R.pset(x, 134, hex('#4a4a52')); R.rect(205, 136, 213, 136, hex('#3a3a40'));
    R.rect(198, 120, 220, 132, hex('#1a1a1c')); R.rect(199, 121, 219, 131, hex('#0a0e1a'));
    R.recorte([199, 121, 219, 131]); for (let y = 121; y <= 131; y++) for (let x = 199; x <= 219; x++) { const d = Math.hypot(x - 209, y - 126), s = Math.sin((x - 209) * 0.9 * (d > 3 ? 1 : 0) - t * 6 + (d < 6 ? Math.sign(y - 126) * (6 - d) * 0.5 : 0)); if (d > 2.5 && Math.abs(s) > 0.4) R.pset(x, y, s > 0 ? hex('#e83a3a') : hex('#3a5ae8')); } R.disco(209, 126, 2, G.cobre); R.recorte(null); }
  // el multímetro con su cifra que baila y el piloto del soldador; el humillo del estaño y el vapor del café
  g1_cifras(R, String(40 + (Math.floor(t * 4) % 7)), 177, 125, hex('#9ae0a0'));
  R.pset(193, 134, Math.floor(t * 2) % 2 ? G.piloto : hex('#5a1a1a'));
  for (let k = 0; k < 5; k++) { const u = (t * 0.5 + k / 5) % 1, x = 196 + Math.sin(t * 2 + k * 2) * (1 + u * 3) - u * 2, y = 121 - u * 18; if (y > 98 && y < 119 && g1_um(Math.round(x), Math.round(y)) < 0.7 * (1 - u)) R.pset(Math.round(x), Math.round(y), hex('#d8dce0')); }
  for (let k = 0; k < 4; k++) { const u = (t * 0.6 + k / 4) % 1, x = 225 + Math.sin(t * 3 + k * 1.7) * (1 + u * 2), y = 127 - u * 7; if (g1_um(Math.round(x), Math.round(y)) < 0.8 * (1 - u)) R.pset(Math.round(x), Math.round(y), hex('#f0f0f0')); }
  // los aparatos de la estantería: un generador con su cifra y el piloto del carrete
  g1_aparato(R, 236, 79, 292, 101, t, 3, 0);
  R.pset(306, 88, Math.floor(t * 1.3) % 2 ? G.pilotoV : hex('#2a5a2a'));
  // el reloj de pared (sin números), con el segundero que corre
  { const cx = 186, cy = 36; R.disco(cx, cy, 9, G.bancoS); R.disco(cx, cy, 8, G.blanco); for (let k = 0; k < 12; k++) R.pset(Math.round(cx + Math.cos(k * 0.5236) * 7), Math.round(cy + Math.sin(k * 0.5236) * 7), G.bancoS);
    const s = t * 0.1047; R.linea(cx, cy, Math.round(cx + Math.sin(s) * 7), Math.round(cy - Math.cos(s) * 7), hex('#c83a3a')); R.linea(cx, cy, cx + 3, cy - 4, G.bancoS); R.linea(cx, cy, cx - 4, cy + 1, G.bancoS); }
  return { suelo: 156, libre: [40, 260], banco: [26, 238, 136], placas: [60, 144, 121, 137], bocina: [36, 128], pantalla: [198, 232, 96, 116], portatil: [198, 220, 120, 137], puerta: [4, 24, 28, 131], pizarra: [35, 125, 31, 83], ventana: [201, 52, 227, 89] };
}
// lo de delante del laboratorio de Duke (después de los actores); con o.detras true, el frente del banco (y 140–155)
// se vuelve a pintar por encima de quien está detrás de él (asoma de cintura para arriba)
function g1_dukeDelante(R, t, o, cam) {
  const G = g1_C;
  if (cam === 'ondas') { g1_espuma(R, 0, 170, 200, 179, 7); return; }
  if (o.detras) { const F = g1_capa(R, 'duke-gen', () => {}); for (let y = 140; y <= 155; y++) for (let x = 26; x <= 238; x++) R.buf[y * 320 + x] = F.b[y * 320 + x]; }
  // el carrito de la esquina con el rollo de cable coaxial
  R.rect(0, 150, 30, 152, G.aluS); R.rect(0, 150, 30, 150, G.aluL); R.rect(28, 152, 30, 176, G.aluD); R.disco(28, 177, 2.5, G.bancoS);
  for (const r of [12, 10, 8]) R.anillo(12, 140, r, hex('#2a2a2e')); R.anillo(12, 140, 11, hex('#4a4a52')); R.disco(12, 140, 4, G.aluS);
  R.rect(0, 166, 30, 168, G.aluS); g1_espuma(R, 0, 158, 24, 165, 4);
}
// el pictograma de aviso de imán: triángulo amarillo con la herradura (sin letras)
function g1_aviso(R, x, y, s = 1) {
  const G = g1_C;
  R.poligono([[x, y + 12 * s], [x + 7 * s, y], [x + 14 * s, y + 12 * s]], hex('#1a1a1a')); R.poligono([[x + 1.6 * s, y + 11 * s], [x + 7 * s, y + 1.8 * s], [x + 12.4 * s, y + 11 * s]], G.amarillo);
  const cx = x + 7 * s, cy = y + 7 * s;
  for (let a = 0; a <= Math.PI; a += 0.2) { R.pset(Math.round(cx + Math.cos(a) * 2.4 * s), Math.round(cy + Math.sin(a) * 2.4 * s), hex('#c82a2a')); }
  R.rect(Math.round(cx - 2.4 * s), Math.round(cy - 2 * s), Math.round(cx - 2.4 * s), Math.round(cy), hex('#c82a2a')); R.rect(Math.round(cx + 2.4 * s), Math.round(cy - 2 * s), Math.round(cx + 2.4 * s), Math.round(cy), hex('#c82a2a'));
  R.pset(Math.round(cx - 2.4 * s), Math.round(cy - 2 * s), hex('#e0e0e0')); R.pset(Math.round(cx + 2.4 * s), Math.round(cy - 2 * s), hex('#e0e0e0'));
}

// un medidor de aguja (redondo) con la aguja que tiembla
function g1_medidor(R, cx, cy, r, t, k) {
  const G = g1_C; R.disco(cx, cy, r + 1, hex('#2a2a2e')); R.disco(cx, cy, r, hex('#f4f0e0'));
  for (let i = 0; i <= 6; i++) { const a = Math.PI * (1.15 + i * 0.7 / 6 * 1); R.pset(Math.round(cx + Math.cos(a) * (r - 1)), Math.round(cy + Math.sin(a) * (r - 1)), hex('#3a3a3a')); }
  R.pset(Math.round(cx + r * 0.5), Math.round(cy - r * 0.5), hex('#c83a3a'));
  const a = Math.PI * (1.35 + 0.35 * (0.5 + 0.5 * Math.sin(t * 0.7 + k)) + Math.sin(t * 9 + k) * 0.02); R.linea(cx, cy, Math.round(cx + Math.cos(a) * (r - 1)), Math.round(cy + Math.sin(a) * (r - 1)), hex('#c82a2a')); R.pset(cx, cy, hex('#2a2a2e'));
}

// el laboratorio del imán, plano general: lo fijo
function g1_imanFijo(B, F, R) {
  const G = g1_C, { rect, pset, linea, poligono, disco } = R;
  // el techo de la nave: vigas de celosía oscuras y tranquilas
  for (let y = 0; y <= 22; y++) for (let x = 0; x < 320; x++) B[y * 320 + x] = g1_tono([hex('#1e242c'), hex('#2a323c')], 0.5 + (h(x >> 2, y >> 2, 3) - 0.5) * 0.4 + y * 0.02, x, y);
  for (let x = 0; x < 320; x += 24) { linea(x, 20, x + 12, 8, hex('#36404c')); linea(x + 12, 8, x + 24, 20, hex('#36404c')); }
  rect(0, 7, 319, 8, hex('#36404c')); rect(0, 20, 319, 22, hex('#3e4854'));
  // la pared de la nave: paneles metálicos con nervios y remaches, y abajo hormigón
  for (let y = 23; y < 128; y++) for (let x = 0; x < 320; x++) { const fx = x % 20; B[y * 320 + x] = fx === 0 ? G.navePS : fx === 1 ? G.navePL : g1_tono([G.navePS, G.naveP, G.navePL], 1 + (h(x >> 2, y >> 3, 4) - 0.5) * 0.4 + (fx > 14 ? -0.4 : 0), x, y); }
  for (let y = 30; y < 128; y += 24) for (let x = 3; x < 320; x += 20) pset(x, y, G.navePL);
  for (let y = 108; y < 138; y++) for (let x = 0; x < 320; x++) B[y * 320 + x] = y === 108 ? G.hormigonL : g1_tono([G.hormigonS, G.hormigon, G.hormigonL], 1 + (h(x >> 1, y >> 1, 5) - 0.5) * 0.8, x, y);
  // el suelo de hormigón pulido con manchas, la canaleta y la línea de seguridad amarilla y negra alrededor del imán
  for (let y = 138; y < 180; y++) for (let x = 0; x < 320; x++) { const v = 1.2 + (h(x >> 2, y >> 1, 6) - 0.5) * 0.5 + 0.3 * Math.sin(x * 0.02 + y * 0.1) + (h(x, y, 7) > 0.95 ? -0.8 : 0); B[y * 320 + x] = g1_tono([G.hormigonS, G.hormigon, G.hormigonL], v, x, y); }
  poligono([[96, 148], [244, 148], [262, 162], [78, 162]], (x, y) => { const s = ((x + y * 1.5) >> 2) & 1; const borde = y < 150 || y > 159 || x < 86 + (y - 148) * -1.3 + 8 || x > 248 + (y - 148) * 1.3 - 6; return borde ? (s ? G.amarillo : hex('#1a1a1a')) : B[y * 320 + x]; });
  rect(0, 170, 319, 171, G.hormigonS); for (let x = 4; x < 320; x += 6) pset(x, 170, hex('#3a3a3a'));
  // las bandejas de cables de la pared con los cables gordos, y las tuberías azul y verde de la refrigeración
  rect(0, 34, 319, 36, G.aluS); rect(0, 34, 319, 34, G.aluL); for (const [y, c] of [[37, hex('#1a1a1a')], [39, hex('#3a3a3a')], [41, hex('#c82a2a')]]) rect(0, y, 319, y + 1, c);
  for (const [y, c, cl] of [[52, G.tuboAz, G.tuboAzL], [62, G.tuboVe, G.tuboVeL]]) { rect(0, y, 319, y + 5, c); rect(0, y + 1, 319, y + 1, cl); rect(0, y + 5, 319, y + 5, g1_mez(c, hex('#000000'), 0.4)); for (let x = 30; x < 320; x += 60) { rect(x, y - 2, x + 3, y + 7, G.aluS); rect(x, y - 2, x + 3, y - 2, G.aluL); } }
  // la entreplanta de la derecha, con su barandilla (por ella pasa un técnico)
  rect(236, 84, 319, 88, hex('#3a4450')); rect(236, 84, 319, 84, G.amarillo); for (let x = 238; x < 320; x += 8) rect(x, 72, x, 84, G.amarilloS); rect(236, 72, 319, 72, G.amarillo); rect(236, 78, 319, 78, G.amarilloS);
  for (let x = 240; x < 320; x += 30) { rect(x, 88, x + 2, 137, hex('#3a4450')); rect(x, 88, x, 137, hex('#5a6470')); }
  // el armario de control de la izquierda: bastidores con paneles, ventanas de medidores, botoneras y un monitor
  rect(10, 58, 74, 150, hex('#2a2a2e')); rect(11, 59, 73, 149, G.armario); rect(11, 59, 73, 60, G.armarioL); rect(42, 59, 43, 149, G.armarioS);
  for (const y of [86, 112, 132]) { rect(11, y, 73, y, G.armarioS); rect(11, y + 1, 73, y + 1, G.armarioL); }
  rect(14, 62, 40, 84, hex('#c8c4a8')); rect(15, 63, 39, 81, hex('#2a2e2a')); rect(16, 64, 38, 80, hex('#0e2a1a'));
  rect(46, 114, 70, 130, G.armarioS); for (let y = 116; y < 130; y += 3) rect(48, y, 68, y, G.armario);
  for (let y = 136; y < 148; y += 4) for (let x = 14; x < 72; x += 5) { rect(x, y, x + 2, y + 1, (x + y) % 3 ? hex('#3a3a3e') : hex('#c83a3a')); }
  // la mesa del técnico con el ordenador beige de 1997 y su teclado
  rect(258, 124, 312, 126, G.armarioS); rect(258, 124, 312, 124, G.armarioL); rect(260, 127, 262, 150, G.armarioS); rect(308, 127, 310, 150, G.armarioS);
  rect(270, 100, 298, 122, hex('#bcb4a0')); rect(270, 100, 298, 100, hex('#ddd6c4')); rect(273, 103, 295, 118, hex('#2a2e2a')); rect(266, 121, 302, 123, hex('#a8a08c'));
  rect(274, 104, 294, 117, hex('#14243a'));
  // EL IMÁN: un cilindro alto de acero pintado, con bridas atornilladas, tubos y barras de cobre; arriba la plataforma
  const x0 = 112, x1 = 228, top = 46, base = 154;
  for (let y = top; y <= base; y++) for (let x = x0; x <= x1; x++) { const u = (x - x0) / (x1 - x0), v = 1.6 + Math.cos((u - 0.32) * Math.PI) * 1.4 - (u > 0.85 ? 0.6 : 0) + (h(x >> 1, y >> 2, 2) - 0.5) * 0.25; B[y * 320 + x] = g1_tono([G.imanAD, G.imanAS, G.imanA, G.imanAL], v, x, y); }
  for (const yb of [74, 104, 134]) { for (let x = x0 - 3; x <= x1 + 3; x++) { const u = (x - x0 + 3) / (x1 - x0 + 6), v = 2 + Math.cos((u - 0.32) * Math.PI) * 1.3; for (let y = yb; y < yb + 5; y++) B[y * 320 + x] = y === yb ? G.imanAL : g1_tono([G.imanAD, G.imanAS, G.imanA, G.imanAL], v - (y - yb) * 0.25, x, y); }
    for (let x = x0 + 2; x < x1; x += 9) { pset(x, yb + 2, G.aluL); pset(x + 1, yb + 3, G.imanAD); } }
  // la cara de arriba (elipse) con la boca del agujero en el centro y su labio brillante
  for (let y = top - 9; y <= top + 9; y++) for (let x = x0 - 3; x <= x1 + 3; x++) { const dx = (x - 170) / 61, dy = (y - top) / 9, d = dx * dx + dy * dy; if (d > 1) continue; const db = ((x - 170) / 20) ** 2 + ((y - top) / 4) ** 2;
    B[y * 320 + x] = db < 1 ? (db < 0.6 ? (y < top ? hex('#06080e') : hex('#10141e')) : G.aluL) : d > 0.86 ? G.imanAL : g1_tono([G.imanAS, G.imanA, G.imanAL], 1.3 + dx * -0.5 + (h(x, y, 3) - 0.5) * 0.3, x, y); }
  for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2, x = Math.round(170 + Math.cos(a) * 50), y = Math.round(top + Math.sin(a) * 7); pset(x, y, G.aluL); pset(x + 1, y + 1, G.imanAD); }
  // la barandilla de la plataforma de arriba y la escalerilla de la derecha
  for (const x of [114, 140, 200, 226]) rect(x, top - 20, x, top - 2, G.amarillo); rect(112, top - 20, 228, top - 19, G.amarillo); rect(112, top - 11, 228, top - 11, G.amarilloS);
  for (const x of [232, 242]) { rect(x, top - 20, x + 1, base, G.aluS); rect(x, top - 20, x, base, G.aluL); } for (let y = top - 14; y < base; y += 8) rect(232, y, 243, y + 1, G.alu);
  // los tubos de agua que entran al imán (con sus llaves y la mirilla) y las barras de cobre de la corriente
  rect(74, 96, 112, 101, G.tuboAz); rect(74, 97, 112, 97, G.tuboAzL); rect(74, 120, 112, 125, G.tuboVe); rect(74, 121, 112, 121, G.tuboVeL);
  rect(86, 92, 92, 105, G.aluS); rect(87, 92, 91, 93, G.aluL); rect(82, 89, 96, 91, hex('#c83a3a'));
  rect(94, 116, 106, 129, G.aluD); rect(96, 118, 104, 127, hex('#6ab0e0'));
  for (const [y, c, cl] of [[140, G.cobre, G.cobreL], [146, G.cobreS, G.cobre]]) { rect(74, y, 112, y + 3, c); rect(74, y, 112, y, cl); }
  // los avisos (la herradura y el corazón tachado de los marcapasos), sin letras
  g1_aviso(R, 158, 82, 2);
  { const cx = 196, cy = 92; disco(cx, cy, 8, hex('#c82a2a')); disco(cx, cy, 6.5, G.blanco); disco(cx - 1.5, cy - 1, 2, hex('#c82a2a')); disco(cx + 1.5, cy - 1, 2, hex('#c82a2a')); poligono([[cx - 3.5, cy - 0.5], [cx + 3.5, cy - 0.5], [cx, cy + 3.5]], hex('#c82a2a')); linea(cx - 5, cy - 5, cx + 5, cy + 5, hex('#c82a2a')); linea(cx - 4, cy - 5, cx + 5, cy + 4, hex('#c82a2a')); }
  // la sombra del imán en el suelo
  poligono([[112, 154], [230, 154], [250, 160], [104, 160]], (x, y) => g1_mez(B[y * 320 + x], hex('#2a2a2e'), 0.45));
}

// el laboratorio del imán: plano general y el agujero por dentro, con lo que se mueve
function g1_iman(R, t, o, cam) {
  const G = g1_C, fl = g1_lim(o.flota ?? 0);
  if (cam === 'tubo') {
    const F = g1_capa(R, 'iman-tubo', (B, F) => {
      // la nave por encima del imán, en penumbra
      for (let y = 0; y < 26; y++) for (let x = 0; x < 320; x++) B[y * 320 + x] = g1_tono([hex('#141a22'), hex('#1e2630'), hex('#2a3440')], 0.6 + (h(x >> 2, y >> 2, 1) - 0.5) * 0.4 + y * 0.03, x, y);
      // EL IMÁN CORTADO, como una maqueta: la carcasa de acero, las dos pilas de discos de cobre (los discos de Bitter, con
      // su aislante y los agujeros por donde baja el agua), el forro del agujero y, en medio, el agujero por dentro
      for (let y = 26; y < 180; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x, ax = Math.abs(x - 159.5);
        if (ax > 150) B[i] = g1_tono([G.imanAD, G.imanAS, G.imanA, G.imanAL], 1.6 + (ax > 155 ? -0.8 : 0.4) + (h(x, y >> 2, 3) - 0.5) * 0.3, x, y);
        else if (ax > 64) { const capa = (y - 26) % 3, prof = (ax - 64) / 86; B[i] = capa === 2 ? hex('#3a2416') : g1_tono([hex('#5a3018'), G.cobreS, G.cobre, G.cobreL], 1.6 + (capa === 0 ? 0.6 : -0.3) - prof * 1.1 + Math.sin((y - 26) * 0.05) * 0.2 + (h(x >> 2, y, 4) - 0.5) * 0.3, x, y); }
        else if (ax > 56) B[i] = g1_tono([G.aluD, G.aluS, G.alu, G.aluL], ax > 62 ? 1 : 2.4 - (ax - 56) * 0.2, x, y);
        else { const u = ax / 56, v = 0.6 + Math.sqrt(1 - u * u) * 2.2 - (y - 26) * 0.005 + (h(x, y >> 3, 6) - 0.5) * 0.2 + (((y - 40) % 34) < 1 ? -0.7 : 0); B[i] = g1_tono([hex('#141a26'), G.imanAD, G.imanAS, G.aluS, G.alu], v, x, y); } }
      for (const hx of [30, 54, 78, 242, 266, 290]) for (let y = 30; y < 176; y++) { R.pset(hx, y, hex('#1a2a3a')); R.pset(hx + 1, y, hex('#24384c')); }
      // las juntas en hélice de los discos de Bitter (cada pila es una espiral cortada), el rayado de corte de la carcasa
      // de acero (como en un plano de maqueta) y el brillo del cobre recién cortado junto al forro
      for (let y = 30; y < 176; y++) for (let x = 0; x < 320; x++) { const ax = Math.abs(x - 159.5), i = y * 320 + x;
        if (ax > 64 && ax <= 150 && ((y + Math.round((x < 160 ? x : 319 - x) * 0.18)) % 23) === 0) B[i] = hex('#2a160c');
        else if (ax > 150 && ((x + y) % 5) === 0) B[i] = G.imanAD;
        else if (ax > 64 && ax < 67 && ((y >> 1) % 3) && B[i] !== hex('#3a2416')) B[i] = G.cobreL; }
      // los separadores de fibra verde que aprietan las pilas, con sus tornillos, y los tirantes de acero con sus tuercas
      for (const sy of [58, 102, 146]) for (const [a, b] of [[10, 95], [224, 309]]) { R.rect(a, sy, b, sy + 3, hex('#3a6a4a')); R.rect(a, sy, b, sy, hex('#6a9a7a')); R.rect(a, sy + 3, b, sy + 3, hex('#1e3a2a')); for (let x = a + 6; x < b; x += 12) { R.pset(x, sy + 1, G.aluL); R.pset(x, sy + 2, G.aluD); } }
      for (const tx of [42, 66, 90, 230, 254, 278]) { for (let y = 32; y < 176; y++) { R.pset(tx, y, hex('#5e6470')); R.pset(tx + 1, y, hex('#8a909c')); }
        for (const ny of [33, 172]) { R.rect(tx - 2, ny - 1, tx + 3, ny + 1, G.aluS); R.rect(tx - 2, ny - 1, tx + 3, ny - 1, G.aluL); } }
      // el cable del sensor pegado al forro del agujero, con sus vueltas de cinta
      for (let y = 34; y < 164; y++) { R.pset(103, y, hex('#c83a3a')); if (y % 14 < 2) { R.pset(102, y, hex('#e8e4d6')); R.pset(104, y, hex('#e8e4d6')); R.pset(103, y, hex('#e8e4d6')); } }
      for (let y = 34; y < 164; y++) { R.pset(217, y, hex('#3a6ac8')); if ((y + 7) % 14 < 2) { R.pset(216, y, hex('#e8e4d6')); R.pset(218, y, hex('#e8e4d6')); R.pset(217, y, hex('#e8e4d6')); } }
      // la placa de arriba con sus tornillos y la boca del agujero
      for (let y = 22; y < 32; y++) for (let x = 0; x < 320; x++) { if (Math.abs(x - 159.5) < 56 && y > 25) continue; B[y * 320 + x] = y === 22 ? G.imanAL : g1_tono([G.imanAD, G.imanAS, G.imanA], 1.8 - (y - 22) * 0.18, x, y); }
      for (let x = 8; x < 320; x += 16) if (Math.abs(x - 160) > 60) { R.pset(x, 27, G.aluL); R.pset(x + 1, 28, G.imanAD); }
      for (let x = 104; x <= 216; x++) { R.pset(x, 25, G.aluL); R.pset(x, 26, G.aluS); }
      // la base: el portamuestras en el fondo del agujero, con los cables de los sensores
      for (let y = 160; y < 180; y++) for (let x = 104; x <= 215; x++) { const d = ((x - 160) / 56) ** 2 + ((y - 170) / 10) ** 2; if (d < 1) B[y * 320 + x] = g1_tono([G.aluD, G.aluS, G.alu], 1.5 - d + (h(x, y, 5) - 0.5) * 0.3, x, y); }
      R.disco(160, 168, 10, G.aluD); R.disco(160, 167, 8, G.aluS); R.rect(150, 166, 170, 166, G.aluL);
      for (const [a, b, c] of [[106, 174, hex('#c83a3a')], [112, 178, hex('#3a6ac8')]]) R.linea(a, b, 150, 168, c);
      // los avisos pegados en la carcasa
      g1_aviso(R, 1, 60, 0.6);
    });
    R.buf.set(F.b);
    // el agua de refrigeración que baja por los agujeros de las dos pilas
    for (const hx of [30, 54, 78, 242, 266, 290]) for (let y = 30; y < 176; y++) if (((y - t * 30 + hx) % 9 + 9) % 9 < 3) R.pset(hx, y, hex('#5ab0e8'));
    // burbujitas que bajan con el agua y el piloto del sensor de temperatura (con su cifra) en el separador de abajo
    for (let k = 0; k < 6; k++) { const hx = [30, 54, 78, 242, 266, 290][k], y = 34 + ((t * 40 + k * 23) % 138); R.pset(hx, Math.round(y), G.blanco); R.pset(hx + 1, Math.round(y) + 1, hex('#b8e4ff')); }
    for (const [x, k] of [[18, 0], [296, 1]]) { R.rect(x - 7, 151, x + 7, 158, hex('#1a1e26')); R.rect(x - 6, 152, x + 6, 157, hex('#0a1a10')); g1_cifras(R, String(20 + Math.floor((t * 2 + k * 3) % 4)), x - 5, 152, hex('#6af08a')); R.pset(x + 5, 153, Math.floor(t * 2 + k) % 2 ? G.pilotoV : hex('#1a3a1a')); }
    // la lámpara de arriba y la luz que baja por el agujero (más viva cuando flota)
    for (let x = 106; x <= 214; x += 6) { const on = Math.sin(t * 1.5 + x) > -0.9; R.pset(x, 30, on ? hex('#fff4d0') : hex('#a8a090')); R.pset(x + 1, 30, hex('#c8c0a8')); }
    g1_halo(R, 160, 32, 46, hex('#fff4d0'), 0.18);
    for (let y = 31; y < 166; y++) { const w = 54; for (let x = Math.round(160 - w); x <= 160 + w; x++) if (g1_um(x, y) < (0.14 + fl * 0.06) * (1 - y / 200) * (1 + Math.sin(t * 2) * 0.1)) R.pset(x, y, g1_mez(R.pget(x, y), hex('#fff4d0'), 0.5)); }
    if (fl > 0) {
      // las líneas del campo que suben por el agujero, las gotitas de agua que flotan y motas que suben
      for (let k = 0; k < 7; k++) { const x = 112 + k * 16, curva = (k - 3) * 1.4; for (let y = 30; y < 162; y++) { const ph = (y + t * 22 + k * 7) % 14; if (ph < 4 && g1_um(x, y) < fl * 0.85) R.pset(Math.round(x + curva * Math.sin((y - 96) / 60)), y, ph < 1 ? hex('#c8f0ff') : hex('#5ab8e8')); } }
      for (let k = 0; k < 6; k++) { const x = 116 + h(k, 1, 9) * 88, y = 50 + h(k, 2, 9) * 96 + Math.sin(t * 1.3 + k) * 4 - fl * 6, r = 1.5 + h(k, 3, 9) * 2.5; g1_bola(R, x, y, r, r, [hex('#2a6aa8'), hex('#5aa8e0'), hex('#b8e4ff'), G.blanco]); }
      for (let k = 0; k < 16; k++) { const x = 108 + h(k, 4, 9) * 104, y = 160 - ((h(k, 5, 9) * 130 + t * (6 + k % 4)) % 130); R.pset(Math.round(x + Math.sin(t + k) * 2), Math.round(y), hex('#c8d8e8')); }
    }
    return { suelo: 166, libre: [108, 212], hueco: [104, 216, 26, 160], centro: [160, 96], boca: [160, 26], cobre: [[10, 96], [224, 310]], flota: fl };
  }
  const F = g1_capa(R, 'iman-gen', (B, F) => g1_imanFijo(B, F, R));
  R.buf.set(F.b);
  // las lámparas de la nave (fuera de la zona del año), con su cono de luz que baja
  for (const lx of [196, 262]) { R.rect(lx - 1, 0, lx, 12, hex('#3e4854')); R.poligono([[lx - 7, 12], [lx + 6, 12], [lx + 4, 17], [lx - 5, 17]], hex('#4a5460')); R.rect(lx - 4, 17, lx + 3, 18, hex('#fff4d0'));
    for (let y = 19; y < 60; y++) { const w = 4 + (y - 19) * 0.45; for (let x = Math.round(lx - w); x <= lx + w; x++) if (g1_um(x, y) < 0.12 * (1 - (y - 19) / 41)) R.pset(x, y, g1_mez(R.pget(x, y), hex('#fff4d0'), 0.45)); } }
  // el monitor del armario: la cifra del campo (16 teslas) y una curva que sube
  { R.recorte([16, 64, 38, 80]); for (let x = 16; x <= 38; x++) R.pset(x, Math.round(78 - (x - 16) * 0.5 - Math.sin(x * 0.8 + t * 3) * 0.6), hex('#4aff7a')); R.recorte(null); g1_cifras(R, '16', 18, 66, hex('#9affb0')); if (Math.floor(t * 2) % 2) R.rect(27, 70, 28, 70, hex('#9affb0')); }
  // los medidores de aguja y los pilotos que parpadean
  g1_medidor(R, 52, 70, 6, t, 1); g1_medidor(R, 66, 70, 6, t, 2); g1_medidor(R, 24, 100, 7, t, 3); g1_medidor(R, 58, 100, 7, t, 4);
  for (let k = 0; k < 6; k++) { const on = Math.floor(t * (1 + k * 0.37) + k) % 3 !== 0; R.disco(16 + k * 5, 124, 1.5, on ? [G.piloto, G.pilotoV, G.pilotoA][k % 3] : hex('#3a3a3a')); }
  // la pantalla del ordenador de la mesa: unas barras que suben y bajan
  { for (let k = 0; k < 5; k++) { const hh = 3 + Math.round((Math.sin(t * 2 + k) + 1) * 4); R.rect(277 + k * 4, 116 - hh, 279 + k * 4, 116, hex('#5ab0ff')); } R.rect(276, 106, 292, 106, hex('#9ad0ff')); }
  // la mirilla del agua: burbujas que corren
  { R.recorte([96, 118, 104, 127]); for (let k = 0; k < 4; k++) R.pset(97 + ((k * 3 + Math.floor(t * 8)) % 8), 120 + (k * 5) % 7, G.blanco); R.recorte(null); }
  // un técnico que pasa por la entreplanta, y el vaho de la refrigeración que sube de la boca
  { const u = (t % 14) / 14, px = 236 + u * 100; R.recorte([236, 60, 319, 84]); g1_figura(R, px, 83, t, [hex('#e8e8e8'), hex('#2a3a5a'), hex('#e0b090'), hex('#6a4a2a')], { k: 2 }); R.recorte(null); }
  for (let k = 0; k < 8; k++) { const u = ((t * 0.3 + k / 8) % 1), x = 170 + Math.sin(t + k * 1.7) * (4 + u * 10), y = 38 - u * 22; if (g1_um(Math.round(x), Math.round(y)) < 0.6 * (1 - u)) R.disco(x, y, 1 + u * 2, hex('#8a98a8')); }
  // flota: la boca se ilumina y el campo dibuja arcos punteados alrededor de la cabeza del imán
  if (fl > 0) { g1_halo(R, 170, 40, 26, hex('#9ad8ff'), 0.5 * fl); for (const rx of [70, 84]) for (let a = 0; a < Math.PI * 2; a += 0.05) { const ph = (a * 8 - t * 3) % 2; if (ph > 0 && ph < 1 && g1_um(Math.round(170 + Math.cos(a) * rx), Math.round(46 + Math.sin(a) * rx * 0.4)) < fl) R.pset(Math.round(170 + Math.cos(a) * rx), Math.round(46 + Math.sin(a) * rx * 0.4), hex('#9ad8ff')); } }
  return { suelo: 158, libre: [30, 104], libre2: [246, 300], iman: [112, 228, 46, 154], boca: [170, 46], armario: [10, 74, 58, 150], escalerilla: [232, 243], plataforma: 26, mesa: [258, 312, 124] };
}
// lo de delante del laboratorio del imán (después de los actores)
function g1_imanDelante(R, t, o, cam) {
  const G = g1_C;
  if (cam === 'tubo') {
    // los cantos de delante de la carcasa cortada (con su brillo), por delante de todo
    for (let y = 22; y < 180; y++) { R.pset(0, y, G.imanAD); R.pset(1, y, G.imanAL); R.pset(319, y, G.imanAD); R.pset(318, y, G.imanAS); }
    for (let x = 0; x < 320; x++) R.pset(x, 179, G.imanAD);
    return;
  }
  // el rollo de cable gordo en el suelo, en la esquina de abajo a la izquierda
  for (let r = 16; r >= 6; r -= 3) { R.anillo(18, 168, r, hex('#1a1a1c')); R.anillo(18, 167, r - 1, hex('#3a3a3e')); }
  R.disco(18, 168, 5, G.hormigonS); R.linea(30, 176, 60, 179, hex('#1a1a1c')); R.linea(30, 175, 60, 178, hex('#3a3a3e'));
}

const g1_ESTRELLAS = Array.from({ length: 170 }, (_, k) => [Math.floor(h(k, 1, 11) * 320), Math.floor(Math.pow(h(k, 2, 11), 1.3) * 112), h(k, 3, 11), h(k, 4, 11)]);

// la estación de Ngari, plano general: lo fijo (cielo, Vía Láctea, luna, montes, loma, estación, mástiles)
function g1_tibetFijo(B, F, R) {
  const G = g1_C, { rect, pset, linea, poligono, disco } = R;
  g1_degradado(B, 0, 124, [G.noche0, G.noche1, G.noche2, G.noche3]);
  // la Vía Láctea: una banda tramada de polvo de estrellas con su veta oscura (más tenue arriba, por la barra del año)
  for (let y = 0; y < 124; y++) for (let x = 0; x < 320; x++) { const cxv = 250 - (y + 10) * 2.4, d = Math.abs(x - cxv) / 34, f = y < 26 ? 0.4 : 1; if (d > 1) continue;
    const n = (1 - d) * (0.6 + h(x >> 1, y >> 1, 4) * 0.6) * f, veta = Math.abs(x - cxv - 6 + Math.sin(y * 0.1) * 4) < 3;
    if (!veta && n > g1_um(x, y) + 0.2) B[y * 320 + x] = n > 0.75 ? G.viaL : G.via; if (h(x, y, 5) > 0.985 * (1 + d * 0.01)) B[y * 320 + x] = G.viaL; }
  // la Luna creciente baja a la derecha, con su halo
  const P = R.buf;
  for (let y = 46; y < 82; y++) for (let x = 270; x < 320; x++) { const d = Math.hypot(x - 300, y - 60) / 20; if (d < 1) P[y * 320 + x] = g1_mez(P[y * 320 + x], G.noche3, 0.6 * (1 - d)); }
  disco(300, 60, 6, hex('#f4f0d8')); disco(303, 58, 5.5, (x, y) => P[y * 320 + x] === hex('#f4f0d8') ? g1_mez(G.noche2, G.noche3, 0.5) : P[y * 320 + x]);
  for (let i = 0; i < 125 * 320; i++) F.mask[i] = 1;
  // las cordilleras nevadas: la lejana, azulada con la nieve que brilla a la luna; la media, más oscura
  const cord = (fy, cols, nieve, lado) => { for (let x = 0; x < 320; x++) { const top = Math.round(fy(x)); for (let y = Math.max(0, top); y < 180; y++) { const i = y * 320 + x, prof = y - top, pend = fy(x + 1) - fy(x);
      let c = prof < nieve * (0.7 + h(x >> 1, 3) * 0.6) ? (pend * lado > 0 ? G.nieveNL : G.nieveN) : g1_tono(cols, 1 + (pend * lado > 0 ? 0.7 : 0) + (h(x >> 1, y >> 1, 2) - 0.5) * 0.6, x, y);
      if (prof < nieve * 1.6 && prof >= nieve * (0.7 + h(x >> 1, 3) * 0.6) && h(x, y >> 1, 3) > 0.6) c = G.nieveNS; B[i] = c; F.mask[i] = 0; } } };
  cord((x) => 96 - Math.abs(Math.sin(x * 0.021 + 1)) * 26 - Math.abs(Math.sin(x * 0.057)) * 10 - Math.sin(x * 0.17) * 2, [G.montNS, G.montN, G.rocaNL], 9, 1);
  cord((x) => 116 - Math.abs(Math.sin(x * 0.03 + 3)) * 16 - Math.abs(Math.sin(x * 0.09 + 1)) * 6, [G.rocaNS, G.rocaN, G.montN], 4, -1);
  // la loma pelada de la estación: tierra helada, piedras, nieve en manchas y el camino que sube
  for (let y = 120; y < 180; y++) for (let x = 0; x < 320; x++) { const top = 126 - Math.round(Math.max(0, 14 - Math.abs(x - 200) * 0.12) + Math.sin(x * 0.05) * 2); if (y < top) continue;
    const i = y * 320 + x, n = Math.sin(x * 0.05 + y * 0.13) + Math.sin(x * 0.021 - y * 0.17 + 1) + (h(x >> 3, y >> 2, 6) - 0.5) * 0.7, nv = n > 0.85 || (y - top < 2 && h(x >> 1, 8) > 0.4);
    B[i] = nv ? (n > 1.05 ? G.nieveN : g1_um(x, y) < 0.5 ? G.nieveN : G.nieveNS) : g1_tono([G.rocaNS, G.rocaN, G.rocaNL], 1.1 + (h(x >> 2, y >> 1, 7) - 0.5) * 0.45 + Math.sin(x * 0.08 + y * 0.3) * 0.25 - (y - top) * 0.004, x, y); F.mask[i] = 0; }
  for (let y = 132; y < 180; y++) { const cx = 200 - (y - 132) * 1.8 + Math.sin(y * 0.2) * 3, w = 3 + (y - 132) * 0.18; for (let x = Math.round(cx - w); x <= cx + w; x++) if (x >= 0 && x < 320) B[y * 320 + x] = g1_um(x, y) < 0.4 ? G.nieveNS : hex('#4a4a62'); }
  for (let k = 0; k < 40; k++) { const x = h(k, 1, 12) * 320, y = 132 + Math.pow(h(k, 2, 12), 0.7) * 46, r = 1 + (y - 132) / 46 * 4 * h(k, 3, 12); g1_bola(R, x, y, r * 1.4, r, [G.rocaNS, G.rocaN, G.rocaNL, G.nieveN]); }
  // la estación: el edificio blanco con ventanas, la cúpula del telescopio, una segunda cúpula pequeña y el mástil
  rect(160, 104, 236, 126, hex('#8a90a6')); rect(160, 104, 236, 104, G.cupulaL); rect(161, 105, 235, 125, G.cupulaS); rect(161, 105, 200, 125, G.cupula);
  for (let x = 166; x < 232; x += 12) { rect(x, 112, x + 5, 117, hex('#2a2a3a')); }
  rect(236, 112, 262, 126, G.cupulaS); rect(236, 112, 262, 112, G.cupula); rect(244, 117, 250, 126, hex('#3a3a4e'));
  rect(176, 96, 212, 104, G.cupula); rect(176, 96, 212, 96, G.cupulaL);
  rect(268, 52, 269, 126, G.cupulaS); for (let y = 58; y < 126; y += 8) { linea(264, y, 273, y + 8, G.cupulaS); linea(273, y, 264, y + 8, G.cupulaS); }
  disco(146, 112, 7, G.cupula); rect(139, 112, 153, 126, G.cupulaS); rect(139, 112, 146, 126, G.cupula); rect(144, 105, 148, 111, hex('#2a2a3a'));
  // los mástiles de las banderas de oración (lungta), clavados en la loma
  for (const [x, y] of [[40, 136], [110, 128], [300, 132]]) { rect(x, y - 34, x, y, hex('#8a7a5a')); pset(x, y - 35, G.oro); }
}

// la estación de Ngari y el satélite de cerca, con lo que se mueve
function g1_tibet(R, t, o, cam) {
  const G = g1_C, sat = g1_lim(o.sat ?? 0.5), haz = !!o.haz;
  if (cam === 'cielo') {
    const F = g1_capa(R, 'tibet-cielo', (B, F) => {
      g1_degradado(B, 0, 179, [G.noche0, G.noche0, G.noche1, G.noche2]);
      // la nebulosa tramada en tres tonos de violeta (más densa junto a la Vía Láctea) y velos turquesa; tenue en la
      // barra del año y nada en la esquina de Atom
      const vn = (x, y, k) => { const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy), a = h(xi, yi, k), b = h(xi + 1, yi, k), c = h(xi, yi + 1, k), d = h(xi + 1, yi + 1, k); return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy; };
      const NEB = [hex('#241a42'), hex('#3c2660'), hex('#6a3a80'), hex('#a8609e')], TUR = [hex('#14303e'), hex('#1e4c5a'), hex('#2e6e74')];
      for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { if (x > 272 && y < 50) continue; const u = g1_um(x, y), calma = y < 20 && x > 14 && x < 176 ? 0.45 : 0;
        const band = Math.max(0, 1 - Math.abs(x - (60 + y * 1.4)) / 80);
        const fv = (vn(x / 40, y / 28, 41) * 0.6 + vn(x / 15, y / 12, 42) * 0.3 + vn(x / 6, y / 5, 43) * 0.1 - 0.42) * 2.3 + band * 0.55 - calma;
        const fg = (vn(x / 46 + 3, y / 32, 44) * 0.6 + vn(x / 17, y / 13, 45) * 0.3 + vn(x / 7, y / 6, 46) * 0.1 - 0.5) * 2.6 - band * 0.3 - calma;
        if (fv > 0.18 + u * 0.45) B[y * 320 + x] = fv > 1.05 + u * 0.3 ? NEB[3] : fv > 0.78 + u * 0.3 ? NEB[2] : fv > 0.48 + u * 0.3 ? NEB[1] : NEB[0];
        else if (fg > 0.2 + u * 0.45) B[y * 320 + x] = fg > 0.75 + u * 0.3 ? TUR[2] : fg > 0.48 + u * 0.3 ? TUR[1] : TUR[0]; }
      for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const cxv = 60 + y * 1.4, d = Math.abs(x - cxv) / 40; if (d < 1 && (1 - d) * (0.4 + h(x >> 1, y >> 1, 4) * 0.6) > g1_um(x, y) + 0.3) B[y * 320 + x] = G.via;
        if (d < 0.4 && vn(x / 9, y / 7, 47) < 0.24 && g1_um(x, y) < 0.45) B[y * 320 + x] = hex('#1c1634'); }
      // la Luna (gibosa, la luz por la derecha) con sus mares, cráteres con su filo de luz y la cara oscura con luz cenicienta
      const [lx, ly, lr] = g1_LUNA;
      for (let y = ly - lr - 1; y <= ly + lr + 1; y++) for (let x = lx - lr - 1; x <= lx + lr + 1; x++) { const dx = x + 0.5 - lx, dy = y + 0.5 - ly, d = Math.hypot(dx, dy); if (d > lr + 0.6) continue;
        const i = y * 320 + x, luz = dx / lr * 0.9 + 0.35 - Math.max(0, d / lr - 0.85) * 0.6, mar = vn(x / 5 + 7, y / 4, 48);
        if (d > lr - 0.6) { B[i] = luz > 0.1 ? hex('#fff6e0') : hex('#3a4060'); continue; }
        B[i] = luz > 0.12 + g1_um(x, y) * 0.12 ? (mar < 0.38 ? hex('#a8a296') : luz > 0.6 ? hex('#f4f0e2') : hex('#d8d2c2')) : luz > -0.05 && g1_um(x, y) < 0.5 ? hex('#5a5e70') : hex('#2c3046'); }
      for (const [cx, cy, r] of [[lx + 5, ly - 4, 2], [lx + 2, ly + 6, 1.5], [lx + 8, ly + 3, 1.2], [lx - 1, ly - 7, 1.2]]) { R.disco(cx, cy, r, hex('#b8b2a4')); R.pset(Math.round(cx + r * 0.6), Math.round(cy), hex('#fffaf0')); }
    });
    R.buf.set(F.b);
    for (const [x, y, b, f] of g1_ESTRELLAS) { const yy = Math.round(y * 1.5); if (yy > 179 || Math.hypot(x - g1_LUNA[0], yy - g1_LUNA[1]) < g1_LUNA[2] + 2) continue; const s = Math.sin(t * (2 + f * 3) + b * 20), tw = s > 0.3; R.pset(x, yy, b > 0.8 && tw ? G.blanco : b > 0.4 ? G.viaL : G.via);
      if (b > 0.9 && s > 0.8 && !(x > 272 && yy < 50) && !(yy < 20 && x > 14 && x < 176)) { R.pset(x - 1, yy, G.via); R.pset(x + 1, yy, G.via); R.pset(x, yy - 1, G.via); R.pset(x, yy + 1, G.via); } }
    // otra estación espacial, lejana, que cruza despacio por arriba (paneles y su luz que parpadea), y un trozo de
    // chatarra (un panel suelto con su tornillo) que da vueltas y pasa por detrás del ala izquierda del satélite
    { const u = (t * 0.03 + 0.15) % 1, x = Math.round(262 - u * 290), y = Math.round(32 + u * 7); if (x > -6) { R.rect(x - 1, y, x + 2, y, G.aluL); R.rect(x - 5, y - 1, x - 3, y + 1, G.panel); R.rect(x + 4, y - 1, x + 6, y + 1, G.panel); R.pset(x - 4, y, G.panelL); R.pset(x + 5, y, G.panelL); if (Math.floor(t * 2.5) % 3 === 0) R.pset(x, y - 1, G.piloto); } }
    { const u = (t * 0.045 + 0.35) % 1, x = -8 + u * 150, y = 98 - u * 16 + Math.sin(t * 0.7) * 2, a = t * 1.6, ca = Math.cos(a) * 4, sa = Math.sin(a) * 2;
      R.linea(Math.round(x - ca), Math.round(y - sa), Math.round(x + ca), Math.round(y + sa), G.panel); R.linea(Math.round(x - ca), Math.round(y - sa + 1), Math.round(x + ca), Math.round(y + sa + 1), G.panelS); R.pset(Math.round(x + ca), Math.round(y + sa), Math.sin(a) > 0 ? G.panelL : G.aluL); R.pset(Math.round(x - ca * 0.5 + 1), Math.round(y - sa * 0.5 - 2), G.aluS); }
    // la Tierra curva abajo: el lado de noche con nubes que pasan a la luz de la luna, luces de ciudades, la capa azul
    const cxT = 160, cyT = 520, rT = 380;
    for (let y = 130; y < 180; y++) for (let x = 0; x < 320; x++) { const d = Math.hypot(x - cxT, y - cyT) - rT; if (d > 6) continue;
      if (d > 0) { if (g1_um(x, y) < (6 - d) / 7) R.pset(x, y, d < 2 ? hex('#8ad0ff') : G.atmos); continue; }
      const lon = (x - cxT) / rT + t * 0.004, lat = (y - 140) / 40, nube = Math.sin(lon * 34 + lat * 5) + Math.sin(lon * 15 - lat * 9 + 1) + (h(Math.floor(lon * 120), y >> 2, 2) - 0.5) * 0.6;
      let c = nube > 0.9 ? (nube > 1.3 ? hex('#6a7a9a') : g1_um(x, y) < 0.5 ? hex('#5a6a8a') : hex('#3a4a6a')) : g1_tono([G.tierraN, G.tierraNL], 0.4 + (h(x >> 3, y >> 2, 5) - 0.5) * 0.3 + (y - 150) * -0.01, x, y);
      if (nube < 0.2 && h(Math.floor(lon * 600), y >> 1, 8) > 0.985) c = hex('#ffc860'); R.pset(x, y, c); }
    // la aurora verde que ondea sobre el borde de la Tierra, a la derecha
    for (let x = 190; x < 320; x++) { const yl = cyT - Math.sqrt(rT * rT - (x - cxT) ** 2), al = 3 + 7 * (0.5 + 0.5 * Math.sin(x * 0.13 + t * 1.4)) * (0.5 + 0.5 * Math.sin(x * 0.031 - t * 0.5)) * Math.min(1, (x - 190) / 30);
      for (let j = 0; j < al; j++) { const y = Math.round(yl - 7 - j); if (g1_um(x, y) < (1 - j / al) * 0.55) R.pset(x, y, j < al * 0.4 ? hex('#5af0a8') : hex('#2aa878')); } }
    // el haz que sube desde un punto de la Tierra (la estación) hasta el telescopio del satélite, con sus fotones
    const sx = 196 + Math.sin(t * 0.4) * 2, sy = 78 + Math.sin(t * 0.6) * 1.5, gx = 86, gy = 152;
    if (haz) { for (let k = 0; k <= 120; k++) { const u = k / 120, x = gx + (sx - 6 - gx) * u, y = gy + (sy + 10 - gy) * u; for (let w = -1; w <= 1; w++) if (g1_um(Math.round(x + w), Math.round(y)) < (w === 0 ? 0.9 : 0.35)) R.pset(Math.round(x + w), Math.round(y), w === 0 ? G.haz : G.hazS); }
      for (let m = 0; m < 4; m++) { const u = ((t * 0.5 + m / 4) % 1), x = gx + (sx - 6 - gx) * u, y = gy + (sy + 10 - gy) * u; R.disco(x, y, 1.6, G.hazL); g1_halo(R, x, y, 6, G.haz, 0.5); }
      R.disco(gx, gy, 2, G.hazL); g1_halo(R, gx, gy, 8, G.haz, 0.6); }
    // el satélite: el cuerpo forrado de lámina dorada arrugada, las dos alas de paneles solares y el telescopio que mira abajo
    for (const s of [-1, 1]) { const ax = sx + s * 14, bx = sx + s * 92; R.linea(sx + s * 8, sy, ax, sy, G.aluS);
      R.poligono([[ax, sy - 11], [bx, sy - 13], [bx, sy + 11], [ax, sy + 9]], (x, y) => { const fu = ((x - ax) * s) % 12, fv = (y - sy + 13) % 6; const brillo = Math.abs(((x * 0.3 + y - t * 20) % 60)) < 3;
        return fu < 1 || fv < 1 ? G.panelS : brillo ? G.panelL : g1_tono([G.panelS, G.panel, G.panelL], 1 + (y < sy ? 0.5 : 0) - s * (x - sx) * 0.002, x, y); });
      R.linea(ax, sy - 11, bx, sy - 13, G.aluL); }
    for (let y = sy - 12; y <= sy + 12; y++) for (let x = sx - 12; x <= sx + 12; x++) R.pset(x, y, g1_tono([G.foilS, G.foil, G.foilL], 1.2 + (h(x >> 1, y >> 1, 3) - 0.5) * 1.6 - (x - sx) * 0.03, x, y));
    R.rect(sx - 12, sy - 12, sx + 12, sy - 12, G.foilL);
    R.rect(sx - 10, sy + 12, sx - 2, sy + 20, G.aluS); R.rect(sx - 10, sy + 12, sx - 9, sy + 20, G.aluL); R.disco(sx - 6, sy + 20, 4, G.aluD); R.disco(sx - 6, sy + 20, 2.5, hex('#0a0e1a'));
    R.linea(sx + 6, sy - 12, sx + 10, sy - 24, G.aluL); R.disco(sx + 10, sy - 25, 2, G.alu);
    if (Math.floor(t * 1.5) % 2) R.pset(sx + 11, sy - 4, G.piloto);
    if (haz) { g1_halo(R, sx - 6, sy + 20, 12, G.haz, 0.55); R.disco(sx - 6, sy + 20, 1.5, G.hazL); }
    return { suelo: 150, libre: [16, 100], satelite: [Math.round(sx), Math.round(sy)], receptor: [Math.round(sx - 6), sy + 20], estacion: [gx, gy] };
  }
  const F = g1_capa(R, 'tibet-gen', (B, F) => g1_tibetFijo(B, F, R));
  R.buf.set(F.b);
  // las estrellas que titilan (solo en el cielo) y una estrella fugaz de vez en cuando, lejos de la barra y de Atom
  for (const [x, y, b, f] of g1_ESTRELLAS) { if (!F.mask[y * 320 + x]) continue; const tw = Math.sin(t * (2 + f * 3) + b * 20); if (b > 0.88) { R.pset(x, y, tw > 0 ? G.blanco : G.viaL); if (tw > 0.7) { R.pset(x - 1, y, G.via); R.pset(x + 1, y, G.via); R.pset(x, y - 1, G.via); R.pset(x, y + 1, G.via); } } else R.pset(x, y, b > 0.5 && tw > -0.3 ? G.viaL : G.via); }
  { const u = (t % 7) / 0.7; if (u < 1) { const k = Math.floor(t / 7), x0 = 60 + h(k, 1) * 150, y0 = 30 + h(k, 2) * 20; for (let i = 0; i < 10; i++) { const x = Math.round(x0 + (u * 40) - i * 1.6), y = Math.round(y0 + u * 14 - i * 0.55); if (F.mask[y * 320 + x]) R.pset(x, y, i < 2 ? G.blanco : G.viaL); } } }
  // la cúpula del telescopio que se abre (o.abre 0–1, abierta por omisión) con el telescopio dentro, apuntando arriba
  const ab = g1_lim(o.abre ?? 1), dx = 194, dy = 96;
  R.disco(dx, dy, 15, (x, y) => (y > dy ? null : g1_tono([G.cupulaS, G.cupula, G.cupulaL], 1.4 - (x - dx) * 0.08 + (y - dy) * -0.02, x, y)));
  for (let y = dy - 15; y <= dy; y++) for (let x = dx - 15; x <= dx + 15; x++) { if (Math.hypot(x + 0.5 - dx, y + 0.5 - dy) > 15) continue; if (y > dy) continue; if (Math.abs(x - dx + 1) < 4 * ab) R.pset(x, y, hex('#141a2a')); }
  if (ab > 0.3) { R.linea(dx - 1, dy - 2, dx - 1 + 3, dy - 12, G.aluL); R.linea(dx, dy - 2, dx + 3, dy - 12, G.aluS); }
  R.rect(dx - 16, dy, dx + 16, dy + 1, G.cupulaS);
  // el haz verde azulado que sube y sigue al satélite (con pulsos), y el satélite que cruza de izquierda a derecha
  const sx = Math.round(30 + sat * 236), sy = Math.round(62 - Math.sin(sat * Math.PI) * 26);
  if (haz && ab > 0.5) { const x0 = dx + 2, y0 = dy - 12; for (let k = 0; k <= 160; k++) { const u = k / 160, x = x0 + (sx - x0) * u, y = y0 + (sy - y0) * u; for (let w = -1; w <= 1; w++) if (g1_um(Math.round(x + w), Math.round(y)) < (w === 0 ? 0.85 : 0.3)) R.pset(Math.round(x + w), Math.round(y), w === 0 ? G.haz : G.hazS); }
    for (let m = 0; m < 3; m++) { const u = ((t * 0.7 + m / 3) % 1); R.disco(x0 + (sx - x0) * u, y0 + (sy - y0) * u, 1.2, G.hazL); }
    g1_halo(R, x0, y0, 12, G.haz, 0.5); }
  R.rect(sx - 4, sy - 1, sx - 2, sy + 1, G.panelL); R.rect(sx + 2, sy - 1, sx + 4, sy + 1, G.panelL); R.rect(sx - 1, sy - 1, sx + 1, sy + 1, G.foilL); if (Math.floor(t * 2) % 2) R.pset(sx, sy - 2, G.blanco);
  // las ventanas encendidas de la estación (una se apaga a ratos) y la luz roja del mástil que parpadea
  for (let k = 0; k < 6; k++) { const x = 166 + k * 12, on = !(k === 3 && (t % 9) < 3); if (on) { R.rect(x + 1, 113, x + 4, 116, hex('#ffd890')); R.pset(x + 1, 113, hex('#fff4c0')); } }
  if ((t % 1.6) < 0.5) { R.disco(268, 51, 1.5, hex('#ff3a3a')); g1_halo(R, 268, 51, 6, hex('#ff3a3a'), 0.4); }
  // las banderas de oración que ondean en sus cuerdas, entre los mástiles
  for (const [[x0, y0], [x1, y1]] of [[[40, 102], [110, 94]], [[110, 94], [160, 108]], [[262, 112], [300, 98]]]) { const n = Math.floor((x1 - x0) / 6);
    for (let k = 0; k <= n; k++) { const u = k / n, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u + Math.sin(u * Math.PI) * 6; R.pset(Math.round(x), Math.round(y), hex('#8a7a5a'));
      if (k < n) { const c = g1_bandera[k % 5], fl = Math.sin(t * 5 + k * 0.9) * 1.5; R.poligono([[x, y], [x + 4, y + 0.5], [x + 4 + fl, y + 6], [x + fl, y + 5.5]], c); R.pset(Math.round(x + 1), Math.round(y + 1), g1_mez(c, G.noche0, 0.4)); } } }
  // la nieve que levanta el viento por la loma
  for (let k = 0; k < 24; k++) { const x = ((h(k, 1, 13) * 340 + t * (24 + k % 5 * 6)) % 340) - 10, y = 130 + h(k, 2, 13) * 46 + Math.sin(t * 3 + k) * 2; R.pset(Math.round(x), Math.round(y), k % 3 ? G.nieveN : G.nieveNL); }
  return { suelo: 160, libre: [20, 300], cupula: [dx, dy - 12], satelite: [sx, sy], estacion: [160, 262, 96, 126], horizonte: 110, luna: [300, 60] };
}

// lo de delante de Ngari: piedras y nieve (después de los actores)
function g1_tibetDelante(R, t, o, cam) {
  const G = g1_C;
  if (cam === 'cielo') return;
  // piedras y nieve en las esquinas de abajo (un montón de piedras mani a la derecha)
  for (const [x, y, r] of [[8, 176, 9], [24, 178, 6], [-2, 168, 7]]) g1_bola(R, x, y, r * 1.4, r, [G.rocaNS, G.rocaN, G.rocaNL, G.nieveN]);
  for (const [x, y, r] of [[300, 176, 10], [314, 170, 8], [290, 179, 6], [306, 162, 6], [316, 156, 4]]) g1_bola(R, x, y, r * 1.3, r, [G.rocaNS, G.rocaN, G.rocaNL, G.nieveN]);
  for (let x = 0; x < 40; x++) if (g1_um(x, 172) < 0.5) R.pset(x, 172 + Math.round(Math.sin(x * 0.4) * 2), G.nieveNL);
  for (let x = 284; x < 320; x++) R.pset(x, 166 + Math.round(Math.sin(x * 0.3)), G.nieveNL);
}

// los encuadres de las pausas: sus cámaras, su fondo y lo que va delante
const g1_ENC = {
  galileo: { camaras: ['general', 'mesa'], fondo: g1_galileo, delante: g1_galileoDelante },
  sendero: { camaras: ['general', 'hormiga'], fondo: g1_sendero, delante: g1_senderoDelante },
  duke: { camaras: ['general', 'ondas'], fondo: g1_duke, delante: g1_dukeDelante },
  iman: { camaras: ['general', 'tubo'], fondo: g1_iman, delante: g1_imanDelante },
  tibet: { camaras: ['general', 'cielo'], fondo: g1_tibet, delante: g1_tibetDelante },
};

// la paleta del tablón y del calendario: la del estudio de hm-comun.js (ladrillo, nogal, roble, latón, la luz de la
// lámpara y la noche) y la del corcho, los papeles, la película y el sello
const g2P = pal({
  lad0: '#8e4a34', lad1: '#9c543a', lad2: '#82422e', lad3: '#a8603f', lad4: '#904e3a', ladJ: '#4e2c22', ladL: '#c47c58', ladS: '#5e2e22',
  nog: '#6a4026', nogS: '#4a2a18', nogL: '#8e5a34', nogD: '#2e1a10', nogB: '#b07a44',
  roble: '#a8743e', robleS: '#7a5028', robleL: '#d0a060', robleD: '#4e3218',
  techo: '#2a1a16', techoL: '#3a261e',
  luz: '#ffd890', luzL: '#fff2c8', sombra: '#160c12',
  laton: '#c8963a', latonS: '#8a6020', latonL: '#f2d27a',
  arena: '#e8c070', arenaS: '#b8884a', arenaL: '#f8e0a0',
  noche0: '#0c0e2a', noche1: '#141838', noche2: '#1c2048', noche3: '#282a58', noche4: '#3a3266', luna: '#f6f0d0', lunaS: '#d0c49c',
  tela: '#7a1e2a', telaS: '#4a1018', telaL: '#a8343e',
  corcho: '#c08a54', corchoS: '#9e6c3c', corchoL: '#dcaa72', corchoD: '#74502c', corchoM: '#ae7a46',
  papel: '#f0e8d4', papelS: '#cdc0a2', papelL: '#fffaf0', renglon: '#9cb0cc', tinta: '#3a3a5a', lapiz: '#6a6a78',
  amar: '#f2d860', amarS: '#c4a632', amarL: '#fff2a8', rosaN: '#f2a8bc', rosaNS: '#c87a90', azulN: '#a8d4ec', azulNS: '#78a8c8', verdeN: '#b8e0a0', verdeNS: '#88b070',
  hilo: '#d83838', hiloS: '#6e1818',
  cartu: '#38344a', cartuS: '#262230', cartuL: '#524c68', cinta: '#eadcae', cintaS: '#bcae80',
  garra: '#e6ecf2', garraS: '#8a96a6', amarG: '#e8c030', amarGS: '#a8801a', amarGL: '#fae07a',
  trajeR: '#b82828', trajeRS: '#761414', trajeRL: '#e2604c', negroT: '#1e1a22', mango: '#3a3036', mangoL: '#6e5e64', guarda: '#a8aeba', guardaS: '#6a7080',
  film: '#1c1512', filmL: '#3e3129', filmB: '#5e4c3e',
  sello: '#d42a3a', selloS: '#9a1828', selloL: '#f2667a',
  rejilla: '#54585e', rejillaL: '#9aa0aa', rejillaS: '#2e3036',
  hoja: '#3e8a40', hojaS: '#24602a', hojaL: '#76bc5c', hojaA: '#c8c860',
  barro: '#b45a34', barroS: '#7e3a22', barroL: '#dc8a5a',
  radiador: '#d8d2c4', radiadorS: '#9a9488', radiadorL: '#f4f0e6',
  hormigon: '#646a72', hormigonS: '#474c56', hormigonD: '#2c3038', sueloB: '#4e4e56', verdeX: '#4ad86a', verdeXL: '#d0ffd4', verdeXS: '#1e6a34',
  ocaso0: '#2e2244', ocaso1: '#6e3050', ocaso2: '#c8603a', ocaso3: '#f2a452', ruina: '#8a7c70', ruinaS: '#5a4e48', ruinaL: '#b4a490', ruinaD: '#3a302c',
  manoR: '#d43030', manoRS: '#8a1a1a', manoRL: '#ff7a64',
  fachada: '#7c7268', fachadaS: '#4e4640', fachadaL: '#a49888', fachadaD: '#2e2824', cristalN: '#1a2846', farol: '#ffd890',
  diaC0: '#4a8ad0', diaC1: '#78b4e6', diaC2: '#bcdcf2', nube: '#f6f8fa', nubeS: '#bccadc', colina: '#5a8a4a', colinaS: '#3e6a36', colinaL: '#88b464',
  vacio: '#46403a', vacioL: '#6a6258', vacioD: '#2a2522',
  calRojo: '#c8342e', calRojoS: '#8a1e1e', calTinta: '#2c2836', calGris: '#8a8494',
  marcador: '#e02a2a', marcadorS: '#9a1a1a',
});

const g2_CACHE = new WeakMap();

// un fondo fijo pintado una vez en un búfer (por clave) y copiado en cada fotograma; la luz de la habitación (mapa de
// sombra y calidez desde las fuentes [[x, y, radio, fuerza]]; osc: cuánto se apaga como mucho) se calcula a la vez y se
// aplica con g2_luzZona sobre todo el fotograma, ya con lo vivo pintado (un recorrido)
function g2_fijo(R, clave, fuentes, osc, dibuja) {
  let m = g2_CACHE.get(R); if (!m) g2_CACHE.set(R, (m = {}));
  if (!m[clave]) {
    const q = new Float32Array(320 * 180), w = new Float32Array(320 * 180);
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
      let L = 0; for (const [fx, fy, r, f] of fuentes) { const d = 1 - Math.hypot(x - fx, (y - fy) * 1.15) / r; if (d > 0) L += d * f; }
      L = Math.min(1, L); const i = y * 320 + x; q[i] = osc * (1 - L) + (g2_b4(x, y) - 0.5) * 0.06; w[i] = L > 0.55 ? (L - 0.55) * 0.4 : 0; }
    const b = R.nuevo(), prev = R.usar(b); dibuja(); R.usar(prev);
    m[clave] = { b, luz: { q, w } };
  }
  R.copiar(m[clave].b);
  return m[clave].luz;
}

// aplica el mapa de luz a una zona ya pintada (lo vivo que va sobre el fondo, para que no brille de más)
function g2_luzZona(R, luz, x0, y0, x1, y1) {
  for (let y = Math.max(0, y0 | 0); y <= Math.min(179, y1 | 0); y++) for (let x = Math.max(0, x0 | 0); x <= Math.min(319, x1 | 0); x++) {
    const i = y * 320 + x, a = luz.q[i]; let c = R.pget(x, y); if (a > 0.02) c = g2_mez(c, g2P.sombra, a); if (luz.w[i] > 0) c = g2_mez(c, g2P.luz, luz.w[i]); R.pset(x, y, c); }
}

// mezcla de dos colores (k 0–1 hacia b)
function g2_mez(a, b, k) { let r = 0; for (const s of [0, 8, 16]) r |= Math.round(((a >>> s) & 255) * (1 - k) + ((b >>> s) & 255) * k) << s; return (r | 0xff000000) >>> 0; }

// tiñe el píxel que ya hay hacia col (respeta R.recorte porque escribe con pset)
function g2_tin(R, x, y, col, k) { if (x < 0 || x > 319 || y < 0 || y > 179) return; R.pset(x, y, g2_mez(R.pget(x, y), col, k)); }

// tramado ordenado 4 × 4
const g2_B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

const g2_b4 = (x, y) => g2_B4[((y & 3) << 2) | (x & 3)];

const g2_cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

// un resplandor que se suma a lo pintado (círculo tramado que tiñe hacia col; a: fuerza en el centro)
function g2_resplandor(R, cx, cy, r, col, a, ry = 1) {
  for (let y = Math.floor(cy - r * ry); y <= cy + r * ry; y++) for (let x = Math.floor(cx - r); x <= cx + r; x++) {
    const d = Math.hypot(x - cx, (y - cy) / ry) / r; if (d >= 1) continue; const k = (1 - d) * (1 - d) * a; if (k > g2_b4(x, y) * 0.12) g2_tin(R, x, y, col, k); }
}

// sombra blanda (elipse que oscurece lo que hay)
function g2_sombra(R, cx, cy, rx, ry, a = 0.45) {
  for (let j = -ry; j <= ry; j++) for (let i = -rx; i <= rx; i++) { const d = (i / rx) ** 2 + (j / ry) ** 2; if (d < 1) g2_tin(R, Math.round(cx + i), Math.round(cy + j), g2P.sombra, a * (1 - d * 0.6)); }
}

// pared de ladrillo de 10 × 5 a matajunta, como la del estudio: cada pieza con su tono, el canto de luz arriba, la
// sombra abajo, motas y algún desconchón
function g2_ladrillo(R, x0, y0, x1, y1, k = 0) {
  const P = g2P, T5 = [P.lad0, P.lad1, P.lad2, P.lad3, P.lad4];
  R.rect(x0, y0, x1, y1, P.ladJ);
  for (let f = Math.floor(y0 / 5); f * 5 <= y1; f++) { const y = f * 5, dx = (f & 1) ? 5 : 0;
    for (let x = Math.floor((x0 - dx) / 10) * 10 + dx; x <= x1; x += 10) {
      const xa = Math.max(x0, x + 1), xb = Math.min(x1, x + 9), ya = Math.max(y0, y + 1), yb = Math.min(y1, y + 4); if (xb < xa || yb < ya) continue;
      const c = T5[Math.floor(h(x, y, 700 + k) * 5)]; R.rect(xa, ya, xb, yb, c);
      if (ya === y + 1) R.rect(xa, ya, xb - 1, ya, g2_mez(c, P.ladL, 0.45));
      if (yb === y + 4) R.rect(xa + 1, yb, xb, yb, g2_mez(c, P.ladS, 0.5));
      for (let i = 0; i < 4; i++) { const px = xa + Math.floor(h(x, y, 710 + i) * (xb - xa + 1)), py = ya + Math.floor(h(y, x, 720 + i) * (yb - ya + 1)); R.pset(px, py, i & 1 ? g2_mez(c, P.ladS, 0.55) : g2_mez(c, P.ladL, 0.35)); }
      if (h(x, y, 730 + k) < 0.06) R.rect(xa + 2, ya + 1, xa + 4, ya + 2, g2_mez(c, P.ladJ, 0.5));
    } }
}

// suelo de tablas en perspectiva (punto de fuga vx, vy), como el del estudio: tablas de distinto tono, juntas, testas,
// vetas y canto de luz
function g2_tarima(R, y0, y1, vx, vy, ancho, [c0, c1, c2, cJ, cL], k = 0) {
  for (let y = y0; y <= y1; y++) { const s = y - vy, z = 900 / s, zA = 900 / (s - 1);
    for (let x = 0; x < 320; x++) { const u = (x - vx) * 40 / s / ancho, p = Math.floor(u), f = u - p, un = Math.floor((x + 1 - vx) * 40 / s / ancho);
      const o2 = h(p, 3, 900 + k) * 4, seg = Math.floor(z * 1.1 + o2), segA = Math.floor(zA * 1.1 + o2);
      let c = [c0, c1, c2][Math.floor(h(p, seg, 901 + k) * 3)];
      if (un !== p || seg !== segA) c = cJ;
      else if (h(p * 13 + Math.floor(f * 6), Math.floor(z * 2.5), 902 + k) < 0.2) c = g2_mez(c, cJ, 0.3);
      else if (f < 0.1) c = g2_mez(c, cL, 0.35);
      R.pset(x, y, c);
    } }
}

// el techo de vigas con la moldura (y 0–11), oscuro y tranquilo bajo la barra del año
function g2_techo(R) {
  const { rect, pset } = R, P = g2P;
  rect(0, 0, 319, 8, P.techo); for (let y = 0; y < 8; y++) for (let x = 0; x < 320; x++) if (h(x >> 2, y, 801) < 0.18 && (x & 1)) pset(x, y, P.techoL);
  for (const x of [20, 100, 180, 260]) { rect(x, 0, x + 5, 8, P.nogS); rect(x, 0, x, 8, P.nogL); rect(x + 5, 0, x + 5, 8, P.nogD); }
  rect(0, 8, 319, 11, P.nogS); rect(0, 8, 319, 8, P.nogB); rect(0, 9, 319, 9, P.nogL); rect(0, 11, 319, 11, P.nogD);
}

// el zócalo de nogal (y0–y1) con su moldura de luz arriba, vetas y el canto oscuro abajo
function g2_zocalo(R, y0, y1) {
  const { rect, pset } = R, P = g2P;
  rect(0, y0, 319, y1, P.nog); rect(0, y0, 319, y0, P.nogB); rect(0, y0 + 1, 319, y0 + 1, P.nogL); rect(0, y1, 319, y1, P.nogD);
  for (let x = 0; x < 320; x++) { if (h(x, 1, 803) < 0.3) pset(x, y0 + 4, P.nogS); if (h(x, 2, 803) < 0.18) pset(x, y1 - 2, P.nogS); if (h(x, 3, 803) < 0.05) pset(x, y0 + 3, P.nogL); }
}

// el corcho: grano en dos tamaños con cuatro tonos, agujeros viejos de chinchetas y huellas más claras de notas que ya
// no están
function g2_corcho(R, x0, y0, x1, y1, k = 0, esc = 1) {
  const P = g2P;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const g = h(Math.floor(x / (2 * esc)), Math.floor(y / (2 * esc)), 760 + k), f = h(x, y, 761 + k);
    let c = g < 0.18 ? P.corchoS : g > 0.84 ? P.corchoL : g < 0.4 ? P.corchoM : P.corcho;
    if (f < 0.07) c = P.corchoD; else if (f > 0.95) c = P.corchoL;
    R.pset(x, y, c); }
  // huellas de notas quitadas (un poco más claras) y agujeros viejos
  for (let i = 0; i < 7 * esc; i++) { const w = (10 + Math.floor(h(i, 1, 762 + k) * 12)) * esc, hh = (8 + Math.floor(h(i, 2, 762 + k) * 10)) * esc, px = x0 + Math.floor(h(i, 3, 762 + k) * (x1 - x0 - w)), py = y0 + Math.floor(h(i, 4, 762 + k) * (y1 - y0 - hh));
    for (let y = py; y <= py + hh; y++) for (let x = px; x <= px + w; x++) if (g2_b4(x, y) < 0.5) g2_tin(R, x, y, P.corchoL, 0.22); }
  for (let i = 0; i < 40 * esc; i++) { const px = x0 + Math.floor(h(i, 5, 763 + k) * (x1 - x0)), py = y0 + Math.floor(h(i, 6, 763 + k) * (y1 - y0)); R.pset(px, py, P.corchoD); if (esc > 1) { R.pset(px + 1, py, P.corchoD); R.pset(px, py + 1, P.corchoD); R.pset(px + 1, py + 1, g2_mez(P.corchoD, P.sombra, 0.4)); } }
}

// el marco de roble del tablón (ancho a) con bisel: luz arriba y a la izquierda, sombra abajo y a la derecha, ingletes,
// vetas y la sombra que el marco echa sobre el corcho
function g2_marco(R, x0, y0, x1, y1, a = 5) {
  const { rect, pset } = R, P = g2P, K = C.k;
  rect(x0 - 1, y0 - 1, x1 + 1, y0 - 1, K); rect(x0 - 1, y1 + 1, x1 + 1, y1 + 1, K); rect(x0 - 1, y0, x0 - 1, y1, K); rect(x1 + 1, y0, x1 + 1, y1, K);
  rect(x0, y0, x1, y0 + a - 1, P.roble); rect(x0, y1 - a + 1, x1, y1, P.robleS); rect(x0, y0, x0 + a - 1, y1, P.roble); rect(x1 - a + 1, y0, x1, y1, P.robleS);
  for (let i = 0; i < a; i++) { pset(x0 + i, y1 - i, P.roble); pset(x1 - i, y0 + i, P.robleS); }
  rect(x0, y0, x1, y0, P.robleL); rect(x0, y0, x0, y1, P.robleL); rect(x0 + a - 1, y0 + a - 1, x1 - a + 1, y0 + a - 1, P.robleD); rect(x0 + a - 1, y0 + a - 1, x0 + a - 1, y1 - a + 1, P.robleD);
  rect(x0 + a, y1 - a + 1, x1 - a + 1, y1 - a + 1, P.robleL);
  for (let x = x0 + 2; x < x1 - 2; x++) { if (h(x, 1, 771) < 0.25) pset(x, y0 + 2, P.robleS); if (h(x, 2, 771) < 0.2) pset(x, y1 - 2, P.robleD); }
  for (let y = y0 + 2; y < y1 - 2; y++) { if (h(y, 3, 771) < 0.25) pset(x0 + 2, y, P.robleS); if (h(y, 4, 771) < 0.2) pset(x1 - 2, y, P.robleD); }
  for (let x = x0 + a; x <= x1 - a; x++) { g2_tin(R, x, y0 + a, P.sombra, 0.35); if (g2_b4(x, y0 + a + 1) < 0.5) g2_tin(R, x, y0 + a + 1, P.sombra, 0.2); }
  for (let y = y0 + a; y <= y1 - a; y++) g2_tin(R, x0 + a, y, P.sombra, 0.3);
}

// una chincheta de cabeza redonda (x, y: donde se clava) con su brillo y su sombra
function g2_chincheta(R, x, y, col, s = 1) {
  const K = C.k;
  if (s > 1) { R.disco(x + 2, y + 2, 3, g2_mez(g2P.corchoD, g2P.sombra, 0.4)); R.disco(x, y, 3.2, K); R.disco(x, y, 2.4, col); R.disco(x - 0.6, y - 0.6, 1.2, g2_mez(col, C.blanco, 0.45)); R.pset(x - 1, y - 1, C.blanco); return; }
  g2_tin(R, x + 1, y + 1, g2P.sombra, 0.5); g2_tin(R, x + 2, y + 1, g2P.sombra, 0.3);
  R.pset(x, y, col); R.pset(x - 1, y, col); R.pset(x, y - 1, g2_mez(col, C.blanco, 0.5)); R.pset(x - 1, y - 1, col); R.pset(x + 1, y, g2_mez(col, K, 0.4)); R.pset(x, y + 1, g2_mez(col, K, 0.4));
}

// un hilo rojo tenso entre dos chinchetas, con una pizca de comba y su sombra en el corcho
function g2_hilo(R, x0, y0, x1, y1, comba = 1.5, s = 1) {
  const n = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0)));
  for (let i = 0; i <= n; i++) { const u = i / n, x = Math.round(lerp(x0, x1, u)), y = Math.round(lerp(y0, y1, u) + Math.sin(u * Math.PI) * comba);
    g2_tin(R, x + s, y + s + 1, g2P.sombra, 0.35); R.pset(x, y, g2P.hilo); if (s > 1) R.pset(x, y + 1, g2P.hiloS); }
}

// una nota de papel (x0–x1 × y0–y1) sujeta con chincheta o cinta: sombra sobre el corcho, renglones con trazos de
// largo variable (sin letras), una esquina doblada y la luz que le da por arriba; dib: un dibujito opcional
// ('mascara', 'flecha', 'estrella'); esq: cuánto se levanta la esquina de abajo a la derecha (0–1)
function g2_nota(R, x0, y0, x1, y1, col, colS, k = 0, o = {}) {
  const { rect, pset, linea } = R, P = g2P, s = o.esc ?? 1, esq = o.esq ?? 0;
  for (let y = y0 + 2 * s; y <= y1 + 2 * s; y++) for (let x = x0 + 2 * s; x <= x1 + 2 * s; x++) if (x > x1 || y > y1) g2_tin(R, x, y, P.sombra, 0.32);
  rect(x0, y0, x1, y1, col);
  for (let x = x0; x <= x1; x++) if (h(x, k, 780) < 0.3) pset(x, y1, colS);
  rect(x1, y0, x1, y1, colS); rect(x0, y0, x1, y0, g2_mez(col, C.blanco, 0.4));
  // renglones y trazos de lápiz (garabatos de largo variable, nunca letras)
  if (o.renglones !== false) for (let y = y0 + 5 * s, r = 0; y < y1 - 2 * s; y += 3 * s, r++) {
    if (o.lineas) for (let x = x0 + 1; x < x1; x++) if (x & 1) pset(x, y + s, g2_mez(col, P.renglon, 0.45));
    let x = x0 + 2 * s; const fin = x1 - 2 * s - Math.floor(h(r, k, 781) * (x1 - x0) * 0.4);
    while (x < fin) { const L = (2 + Math.floor(h(x, r + k, 782) * 5)) * s; for (let i = 0; i < L && x + i < fin; i++) { pset(x + i, y - (h(x + i, r, 783 + k) < 0.3 ? 1 : 0), P.lapiz); if (s > 1) pset(x + i, y + 1, P.lapiz); } x += L + 2 * s; }
  }
  if (o.dib === 'mascara') { const cx = Math.round((x0 + x1) / 2), cy = Math.round(y0 + (y1 - y0) * 0.55), rx = Math.round((x1 - x0) * 0.24), ry = Math.round((y1 - y0) * 0.3);
    for (let a = 0; a < 6.28; a += 0.12) pset(Math.round(cx + Math.cos(a) * rx), Math.round(cy + Math.sin(a) * ry), P.tinta);
    rect(cx - rx + 2, cy - 1, cx - 1, cy - 1, P.tinta); rect(cx + 1, cy - 1, cx + rx - 2, cy - 1, P.tinta); linea(cx, cy + 1, cx, cy + ry - 2, P.tinta); }
  if (o.dib === 'flecha') { const yy = Math.round((y0 + y1) / 2); linea(x0 + 3, yy, x1 - 3, yy, P.calRojo); linea(x1 - 3, yy, x1 - 6, yy - 3, P.calRojo); linea(x1 - 3, yy, x1 - 6, yy + 3, P.calRojo); }
  if (o.dib === 'estrella') { const cx = Math.round((x0 + x1) / 2), cy = Math.round((y0 + y1) / 2) + 1; for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 4 * Math.PI / 5, b = -Math.PI / 2 + (i + 1) * 4 * Math.PI / 5, r = (x1 - x0) * 0.3; linea(Math.round(cx + Math.cos(a) * r), Math.round(cy + Math.sin(a) * r), Math.round(cx + Math.cos(b) * r), Math.round(cy + Math.sin(b) * r), P.calRojo); } }
  // la esquina de abajo a la derecha, doblada (y que se levanta con la corriente)
  const e = Math.max(2, Math.round((2 + esq * 4) * s));
  for (let j = 0; j < e; j++) for (let i = 0; i < e - j; i++) pset(x1 - i, y1 - j, g2_mez(P.corcho, P.sombra, 0.25));
  for (let j = 0; j < e; j++) for (let i = 0; i <= j; i++) pset(x1 - e + 1 + i, y1 - e + 1 + j - i, j === e - 1 || i === 0 ? colS : g2_mez(col, colS, 0.4));
  if (o.cinta) { rect(Math.round((x0 + x1) / 2) - 4 * s, y0 - 2 * s, Math.round((x0 + x1) / 2) + 4 * s, y0 + 2 * s, P.cinta); rect(Math.round((x0 + x1) / 2) - 4 * s, y0 + 2 * s, Math.round((x0 + x1) / 2) + 4 * s, y0 + 2 * s, P.cintaS); }
  else if (o.pin !== false) g2_chincheta(R, Math.round((x0 + x1) / 2), y0 + 2 * s, o.pin || P.hilo, s);
}

// el color de un fotograma en (u, v) ∈ [0, 1]² (a: ancho / alto en píxeles, hpx: alto en píxeles): un pequeño «shader»
// por tipo, que sirve a cualquier escala; L: la luz verde del 'sanctum' (0–1)
function g2_fotoColor(tipo, u, v, t, a, hpx, L, x, y) {
  const P = g2P;
  if (tipo === 'bunker') {
    // búnker de hormigón en perspectiva central: pared del fondo, paredes laterales, techo con la tubería y suelo de
    // baldosas; en el centro, la luz verde que late y lo tiñe todo
    const d = Math.max(0, Math.abs(u - 0.5) - 0.22), kk = 1.1; let c;
    if (v > 0.68 + d * kk) { const z = 1 / Math.max(0.05, v - 0.4), fu = (u - 0.5) * z; c = ((fu * 2.4) % 1 + 1) % 1 < 0.07 || ((z * 1.6) % 1) < 0.08 ? P.hormigonD : h(Math.floor(fu * 2.4), Math.floor(z * 1.6), 41) < 0.4 ? P.sueloB : g2_mez(P.sueloB, P.hormigon, 0.25); }
    else if (v < 0.16 - d * kk) { c = Math.abs(v - 0.07 + d * 0.3) < 0.025 ? P.guardaS : P.hormigonD; }
    else if (d > 0) { c = P.hormigonS; const w = u > 0.5 ? (u - 0.72) / 0.28 : (0.28 - u) / 0.28; if (((w * 4) % 1) < 0.08) c = P.hormigonD; if (u > 0.82 && Math.hypot((u - 0.9) * a, v - 0.48) < 0.13) c = Math.hypot((u - 0.9) * a, v - 0.48) < 0.09 ? P.guardaS : P.hormigonD; }
    else { c = P.hormigon; if (((u - 0.28) / 0.44 * 4) % 1 < 0.04 || Math.abs(v - 0.43) < 0.012) c = P.hormigonS; else if (h(Math.floor(u * 30), Math.floor(v * 20), 42) < 0.12) c = g2_mez(c, P.hormigonS, 0.6); if (v > 0.6 && h(Math.floor(u * 40), 1, 43) < 0.3) c = g2_mez(c, P.hormigonD, 0.4); }
    const pul = 0.75 + 0.25 * Math.sin(t * 2.6), r = Math.hypot((u - 0.5) * a, v - 0.5) / 0.5;
    if (r < 0.14) return r < 0.08 ? P.verdeXL : P.verdeX;
    const g = Math.max(0, 1 - r / 1.25); c = g2_mez(c, P.verdeX, g * g * 0.9 * pul);
    if (v > 0.68 && Math.hypot((u - 0.5) * a, (v - 0.8) * 2.5) < 0.3 * pul) c = g2_mez(c, P.verdeXL, 0.35);
    return c;
  }
  if (tipo === 'ruinas') {
    // el ocaso tramado, el sol bajo, columnas rotas y un arco a contraluz, el suelo de cascotes y la roca de delante
    const sol = Math.hypot((u - 0.78) * a, v - 0.52);
    let c = v < 0.2 ? P.ocaso0 : v < 0.36 ? (g2_b4(x, y) < (v - 0.2) / 0.16 ? P.ocaso1 : P.ocaso0) : v < 0.5 ? (g2_b4(x, y) < (v - 0.36) / 0.14 ? P.ocaso2 : P.ocaso1) : g2_b4(x, y) < (v - 0.5) / 0.15 ? P.ocaso3 : P.ocaso2;
    if (sol < 0.09) c = P.amarL; else if (sol < 0.14) c = g2_mez(c, P.amarL, 0.5);
    const cols = [[0.1, 0.3], [0.2, 0.42], [0.3, 0.24], [0.86, 0.36], [0.94, 0.5]];
    for (const [cu, top] of cols) if (Math.abs(u - cu) < 0.032 && v > top + Math.sin(u * 90) * 0.02) c = Math.abs(u - cu) < 0.012 ? P.ruina : u < cu ? P.ruinaL : P.ruinaS;
    const ar = Math.hypot((u - 0.52) * a * 0.9, v - 0.62); if (v < 0.62 && ar > 0.22 && ar < 0.31 && u < 0.6) c = (ar < 0.24 ? P.ruinaS : P.ruina);
    if (v > 0.33 && v < 0.75 && Math.abs(u - 0.39) < 0.025) c = P.ruina; if (v > 0.38 && v < 0.75 && Math.abs(u - 0.66) < 0.025) c = P.ruinaS;
    if (v > 0.74 + Math.sin(u * 40) * 0.02) c = h(Math.floor(u * 50), Math.floor(v * 25), 44) < 0.3 ? P.ruinaD : P.ruinaS;
    const roca = ((u - 0.66) / 0.22) ** 2 + ((v - 1.02) / 0.36) ** 2;
    if (roca < 1) c = roca > 0.82 ? P.ruinaD : (u - 0.66) + (v - 1) * 0.4 < -0.1 ? P.ruinaL : h(Math.floor(u * 40), Math.floor(v * 30), 45) < 0.2 ? P.ruinaS : P.ruina;
    return c;
  }
  if (tipo === 'sanctum') {
    // la noche, la fachada de piedra en sillares, la cornisa, la gran ventana redonda con travesaños en abanico (que se
    // llena de luz verde con L), la puerta con sus escalones, dos ventanas bajas encendidas, la acera y un farol
    let c = v < 0.5 ? (g2_b4(x, y) < v * 1.6 ? P.noche2 : P.noche1) : P.noche2;
    if (h(Math.floor(u * 60), Math.floor(v * 40), 46) < 0.03 && v < 0.3) c = P.luzL;
    const enFach = u > 0.15 && u < 0.85 && v > 0.1;
    if (u < 0.15 || u > 0.85) { if (v > 0.3 + (u < 0.15 ? 0.08 : 0)) c = P.fachadaD; if (v > 0.3 && h(Math.floor(u * 20), Math.floor(v * 10), 47) < 0.25 && v < 0.85) c = P.farol; }
    if (enFach) { const fila = Math.floor((v - 0.1) / 0.07), off = (fila & 1) * 0.04, col = Math.floor((u + off) / 0.08);
      c = h(col, fila, 48) < 0.3 ? P.fachadaS : h(col, fila, 49) < 0.2 ? P.fachadaL : P.fachada;
      if (((v - 0.1) / 0.07) % 1 < 0.1 || ((u + off) / 0.08) % 1 < 0.06) c = P.fachadaD;
      if (v < 0.16) c = v < 0.13 ? P.fachadaL : P.fachadaD; }
    const R0 = 0.19, dx = (u - 0.5) * a, dy = v - 0.4, rr = Math.hypot(dx, dy);
    if (enFach && rr < R0 + 0.045) {
      if (rr > R0) c = rr > R0 + 0.03 ? P.fachadaD : P.fachadaL;
      else { const ang = Math.atan2(dy, dx), radio = (((ang / (Math.PI / 6)) % 1) + 1) % 1, trav = radio < 0.12 * (0.1 / Math.max(0.02, rr)) || Math.abs(rr - R0 * 0.55) < 0.016 || rr < 0.03 || rr > R0 - 0.018;
        if (trav) c = L > 0.5 ? P.fachadaS : P.fachadaD;
        else { const lleno = rr / R0 < L * 1.25; c = lleno ? (rr / R0 < L * 0.7 ? P.verdeXL : P.verdeX) : g2_mez(P.cristalN, P.verdeX, L * 0.3); } }
    }
    if (enFach && u > 0.43 && u < 0.57 && v > 0.7 && v < 0.92) c = v < 0.72 || Math.abs(u - 0.5) < 0.005 ? P.fachadaD : u < 0.5 ? P.nog : P.nogS;
    if (enFach && v > 0.92) c = ((v - 0.92) * 40 % 1) < 0.3 ? P.fachadaD : P.fachadaL;
    for (const wu of [0.27, 0.73]) if (Math.abs(u - wu) < 0.06 && v > 0.62 && v < 0.84) c = Math.abs(u - wu) < 0.008 || Math.abs(v - 0.73) < 0.01 ? P.fachadaD : (v < 0.7 ? P.luzL : P.farol);
    if (v > 0.97) c = P.fachadaS;
    if (enFach && L > 0) { const g = Math.max(0, 1 - rr / (R0 * 2.6)); if (rr >= R0) c = g2_mez(c, P.verdeX, g * g * L * 0.75); }
    const fx = Math.hypot((u - 0.07) * a, v - 0.55); if (fx < 0.2) c = g2_mez(c, P.farol, (1 - fx / 0.2) * 0.5); if (Math.abs(u - 0.07) < 0.012 && v > 0.55) c = P.fachadaD; if (fx < 0.035) c = P.luzL;
    return c;
  }
  if (tipo === 'cielo') {
    let c = v < 0.3 ? (g2_b4(x, y) < v / 0.3 ? P.diaC1 : P.diaC0) : v < 0.62 ? (g2_b4(x, y) < (v - 0.3) / 0.32 ? P.diaC2 : P.diaC1) : P.diaC2;
    for (const [k, cy, w, vel] of [[0, 0.25, 0.22, 0.03], [1, 0.45, 0.3, 0.018], [2, 0.15, 0.16, 0.045]]) { const cx = ((h(k, 1, 50) + t * vel) % 1.4) - 0.2, du = (u - cx) * a / w, dv = (v - cy) / (w * 0.42);
      const bump = du * du + dv * dv - 0.25 * Math.cos(du * 5); if (bump < 1 && dv < 0.5) c = dv > 0.15 ? P.nubeS : P.nube; }
    if (v > 0.78 + Math.sin(u * 7) * 0.05) c = v > 0.86 + Math.sin(u * 11 + 1) * 0.04 ? P.colinaS : P.colina;
    return c;
  }
  // 'vacio': cola de película gris con su círculo de enfoque, polvo y parpadeo
  let c = g2_b4(x, y) < 0.5 + 0.2 * Math.sin(t * 9) ? P.vacio : P.vacioL;
  const r = Math.hypot((u - 0.5) * a, v - 0.5); if (Math.abs(r - 0.32) < 0.015 || (Math.abs(u - 0.5) < 0.008 / a * 2 && Math.abs(v - 0.5) < 0.4) || (Math.abs(v - 0.5) < 0.012 && Math.abs(u - 0.5) * a < 0.45)) c = P.vacioD;
  return c;
}

// un fotograma (x0, y0, w × h) con su contenido vivo y el aspecto de película: viñeta, grano que baila, tinte cálido y
// alguna raya vertical; encima, lo que cada tipo anima a mano (los dedos de la mano roja, el pájaro…); L la luz verde
function g2_fotograma(R, tipo, x0, y0, w, hh, t, k = 0, L = 0.4) {
  const P = g2P, a = w / hh, gr = Math.floor(t * 12), raya = (t * 0.6 + k * 0.37) % 1 < 0.18 ? Math.floor(h(k, Math.floor(t * 0.6 + k * 0.37), 51) * w) : -9;
  for (let j = 0; j < hh; j++) for (let i = 0; i < w; i++) {
    const u = (i + 0.5) / w, v = (j + 0.5) / hh, X = x0 + i, Y = y0 + j;
    let c = g2_fotoColor(tipo, u, v, t, a, hh, L, X, Y);
    const vig = ((u - 0.5) ** 2 * 1.4 + (v - 0.5) ** 2 * 1.6); if (vig > 0.12) c = g2_mez(c, P.film, Math.min(0.75, (vig - 0.12) * 2.4));
    const g = h(i, j, 52 + gr); if (g < 0.05) c = g2_mez(c, C.blanco, 0.22); else if (g > 0.96) c = g2_mez(c, P.film, 0.4);
    if (i === raya || (w > 100 && i === raya + 1)) c = g2_mez(c, P.papelL, 0.45);
    R.pset(X, Y, g2_mez(c, P.amarL, 0.07));
  }
  // lo animado a mano, recortado al hueco
  R.recorte([x0, y0, x0 + w - 1, y0 + hh - 1]);
  const s = hh / 20;
  if (tipo === 'ruinas') {
    // la mano roja que asoma por encima de la roca: cuatro dedos que se agarran y, de vez en cuando, tamborilean
    const rx = x0 + w * 0.56, ry = y0 + hh * 0.7, fw = Math.max(1, Math.round(w * 0.028));
    for (let f = 0; f < 4; f++) { const fx = Math.round(rx + f * (fw + 1) * Math.max(1, s * 0.6)), tam = Math.sin(t * 7 + f * 1.3) > 0.6 && (t % 4) < 1.5 ? 1 : 0, alto = Math.round(hh * (0.09 + (f === 1 || f === 2 ? 0.02 : 0))) - tam;
      for (let yy = 0; yy <= alto; yy++) for (let xx = 0; xx < fw; xx++) R.pset(fx + xx, Math.round(ry - yy + Math.abs(f - 1.5) * s * 0.6), yy === alto ? P.manoRL : xx === fw - 1 && fw > 1 ? P.manoRS : P.manoR); }
    if (s > 1.5) { for (let i = 0; i < 4 * (fw + 1) * Math.max(1, s * 0.6); i++) R.pset(Math.round(rx + i), Math.round(ry + 2 + Math.sin(i) * 0.5), P.manoRS); }
  }
  if (tipo === 'cielo') { const u = ((t * 0.05 + k * 0.3) % 1.2) - 0.1, bx = Math.round(x0 + u * w), by = Math.round(y0 + hh * (0.35 + Math.sin(t * 0.8) * 0.06)), al = Math.sin(t * 10) > 0 ? 1 : 0, e = Math.max(1, Math.round(s * 0.6));
    for (let q = 0; q < e; q++) { R.pset(bx, by + q, P.film); R.linea(bx - 2 * e, by - al * e + q, bx, by + q, P.film); R.linea(bx, by + q, bx + 2 * e, by - al * e + q, P.film); } }
  if (tipo === 'bunker' && s > 1.5) {
    // en grande: motas verdes que suben en el haz y la lámpara de jaula apagada del techo
    for (let i = 0; i < 14; i++) { const u = h(i, 1, 53), sp = (t * (0.05 + h(i, 2, 53) * 0.06) + h(i, 3, 53)) % 1; const px = Math.round(x0 + w * (0.5 + (u - 0.5) * 0.3)), py = Math.round(y0 + hh * (0.75 - sp * 0.5)); if (Math.sin(t * 3 + i) > -0.3) R.pset(px, py, P.verdeXL); }
  }
  if (tipo === 'sanctum' && s > 1.5) {
    // en grande: humo de la chimenea de al lado y una polilla en el farol
    for (let i = 0; i < 4; i++) { const u = ((t * 0.12 + i / 4) % 1), r = 1 + u * 3 * s * 0.5, cx = x0 + w * (0.9 + u * 0.05) + Math.sin(t + i) * 2, cy = y0 + hh * (0.26 - u * 0.25);
      for (let yy = -r; yy <= r; yy++) for (let xx = -r; xx <= r; xx++) if (xx * xx + yy * yy < r * r && g2_b4(Math.round(cx + xx), Math.round(cy + yy)) < (1 - u) * 0.6) g2_tin(R, Math.round(cx + xx), Math.round(cy + yy), P.noche4, 0.6); }
    const mx = Math.round(x0 + w * 0.07 + Math.sin(t * 5) * 3 * s * 0.4), my = Math.round(y0 + hh * 0.52 + Math.cos(t * 6.3) * 2 * s * 0.4); R.pset(mx, my, P.luzL); R.pset(mx + 1, my, P.papelS);
  }
  R.recorte(null);
}

// la tira de película (x0–x1 × y0–y1, fotogramas de fw × fh cada `paso` desde fx0, a fy): base de acetato con su brillo
// y sus cantos, y las perforaciones por las que se ve el corcho (con la sombra del grosor); solo la base, para el fondo
function g2_tiraBase(R, x0, x1, y0, y1, fy, fh, s = 1) {
  const P = g2P, hw = 2 * s + 1, hh2 = 2 * s, paso = 6 * s, banda = Math.round((fy - y0) / 2), bandaB = Math.round((y1 - (fy + fh - 1)) / 2);
  const hueco = (x, y) => { const cx = ((x - x0 - 2 * s) % paso + paso) % paso; if (cx >= hw) return false; const ya = y0 + banda - (hh2 >> 1), yb = y1 - bandaB - (hh2 >> 1); return (y >= ya && y < ya + hh2) || (y >= yb && y < yb + hh2); };
  for (let y = y0; y <= y1; y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) {
    if (hueco(x, y)) { if (hueco(x, y - 1) === false || hueco(x - 1, y) === false) g2_tin(R, x, y, P.sombra, 0.5); continue; }
    let c = P.film; if (y === y0 || y === y1) c = P.filmB; else if (y === y0 + 1 || y === y1 - 1) c = P.filmL;
    else if ((x - y * 0.6 + 400) % 90 < 6 * s) c = g2_mez(P.film, P.filmB, 0.35);   // el brillo del acetato, en diagonal
    R.pset(x, y, c); }
}

// el sello: un aro rojo doble con el «?» dentro, entintado a trozos (cx, cy, radio r); u 0–1: cae y se estampa (de
// 0 a 0,45 baja desde grande y difuso; a 0,45 golpea, con salpicaduras; luego queda)
function g2_sello(R, cx, cy, r, u, t) {
  if (u <= 0) return;
  const P = g2P, cae = g2_cl(u / 0.45), esc = cae < 1 ? 1 + (1 - cae) * 0.7 : 1, rr = r * esc, alfa = cae < 1 ? 0.25 + cae * 0.5 : 1;
  const tinta = (x, y, c) => { if (alfa >= 1) { if (h(x, y, 61) > 0.12) R.pset(x, y, c); else g2_tin(R, x, y, c, 0.4); } else if (g2_b4(x, y) < alfa) g2_tin(R, x, y, c, 0.7); };
  for (let a = 0; a < 6.283; a += 0.5 / rr) for (const [q, w] of [[1, Math.max(1, r * 0.12)], [0.78, Math.max(1, r * 0.05)]]) for (let d = 0; d < w; d++) tinta(Math.round(cx + Math.cos(a) * (rr * q - d)), Math.round(cy + Math.sin(a) * (rr * q - d)), P.sello);
  const f = R.ICONOS['?'], e = Math.max(1, Math.round(rr / 6)), fw = f[0].length * e, fh = f.length * e, ox = Math.round(cx - fw / 2), oy = Math.round(cy - fh / 2);
  for (let j = 0; j < f.length; j++) for (let i = 0; i < f[j].length; i++) if (f[j][i] === '#') for (let a = 0; a < e; a++) for (let b = 0; b < e; b++) tinta(ox + i * e + a, oy + j * e + b, P.sello);
  if (u > 0.45 && u < 0.62) { const k = (u - 0.45) / 0.17; for (let i = 0; i < 10; i++) { const an = i * 0.63 + 0.3, d = r * (1.05 + k * 0.5 + h(i, 1, 62) * 0.3); R.pset(Math.round(cx + Math.cos(an) * d), Math.round(cy + Math.sin(an) * d), P.selloL); } }
}

// una etiqueta amarilla con el «?» que se pega (cx, cy, escala s, girada un pelo con incl): u 0–0,7 llega levantada
// (más grande y con la sombra lejos), luego queda pegada con la esquina que tiembla un poco con la corriente
function g2_etiqueta(R, cx, cy, u, t, s = 1, incl = 0) {
  if (u <= 0) return null;
  const P = g2P, ll = g2_cl(u / 0.7), lev = 1 - ll, w = Math.round((8 + lev * 3) * s), hh = Math.round((7 + lev * 3) * s), sx = Math.round((1 + lev * 5) * s), dy = Math.round(lev * -6 * s);
  const X = (i, j) => Math.round(cx + i + j * incl), Y = (j) => Math.round(cy + j + dy);
  for (let j = -hh; j <= hh; j++) for (let i = -w; i <= w; i++) g2_tin(R, X(i, j) + sx, Y(j) + sx, P.sombra, 0.35);
  for (let j = -hh; j <= hh; j++) for (let i = -w; i <= w; i++) { let c = j === -hh ? P.amarL : j === hh || i === w ? P.amarS : P.amar; if (j < -hh + 3 * s && j > -hh) c = g2_mez(c, P.amarS, 0.15); R.pset(X(i, j), Y(j), c); }
  const esq = ll >= 1 ? Math.round((1 + Math.max(0, Math.sin(t * 2.2 + cx))) * s) : 0; for (let q = 0; q < esq; q++) for (let p = 0; p <= q; p++) R.pset(X(w - p, hh - q + p), Y(hh - q + p), P.amarS);
  const f = R.ICONOS['?'], e = Math.max(1, Math.round(s * (1 + lev * 0.4))), fw = f[0].length * e, fh = f.length * e;
  for (let j = 0; j < f.length; j++) for (let i = 0; i < f[j].length; i++) if (f[j][i] === '#') R.rect(X(i * e - (fw >> 1), j * e - (fh >> 1)), Y(j * e - (fh >> 1)), X(i * e - (fw >> 1), j * e - (fh >> 1)) + e - 1, Y(j * e - (fh >> 1)) + e - 1, P.calRojoS);
  return [cx, cy];
}

// una cartulina oscura sujeta con cinta en las esquinas (x0–x1 × y0–y1), con su textura, el canto de luz, una esquina
// algo levantada y la sombra; tipo: lo que asoma por detrás ('garras': un guante amarillo con tres garras plateadas por
// el borde derecho, que se mueven; 'traje': dos empuñaduras por arriba y un trozo de traje rojo y negro por la
// izquierda); s escala
function g2_cartulina(R, x0, y0, x1, y1, tipo, t, s = 1) {
  const { rect, pset, linea } = R, P = g2P, K = C.k, cy = Math.round((y0 + y1) / 2);
  // lo que asoma (va detrás de la cartulina: se pinta antes)
  if (tipo === 'garras') {
    const sal = Math.round((1 + Math.max(0, Math.sin(t * 0.9)) * 3) * s), gx = x1 - 4 * s, gy = cy + 4 * s;
    for (let j = -5 * s; j <= 5 * s; j++) for (let i = 0; i <= 7 * s; i++) { const c = i === 7 * s || Math.abs(j) === 5 * s ? K : j < -2 * s ? P.amarGL : j > 2 * s ? P.amarGS : P.amarG; pset(gx + i, gy + j, c); }
    for (const [k, dj] of [[0, -4], [1, 0], [2, 4]]) { const bx = gx + 7 * s, by = gy + dj * s, L = Math.round((6 + (k === 1 ? 2 : 0)) * s + sal * 0.7);
      for (let i = 0; i <= L; i++) { const yy = Math.round(by - i * 0.32 - (i / L) ** 2 * 2 * s); for (let w = 0; w < s; w++) { pset(bx + i, yy + w, i > L - 2 * s ? P.garra : w === 0 ? P.garra : P.garraS); pset(bx + i, yy + s, P.garraS); } pset(bx + i, yy - 1, i < L - s ? g2_mez(P.garra, K, 0.3) : P.garra); }
      g2_tin(R, bx + L + 1, Math.round(by - L * 0.32 - 2 * s), C.blanco, 0.6); }
    // un trozo de hombro amarillo con la raya azul por abajo a la izquierda
    for (let j = 0; j < 8 * s; j++) for (let i = 0; i < 10 * s - j; i++) pset(x0 - 3 * s + i, y1 - 2 * s - j, i === 10 * s - j - 1 ? K : j < 2 * s ? hex('#2a4a8a') : P.amarG);
  } else if (tipo === 'traje') {
    for (const [k, mx] of [[0, x0 + Math.round((x1 - x0) * 0.32)], [1, x0 + Math.round((x1 - x0) * 0.66)]]) { const inc = k ? 3 : -3, top = y0 - 13 * s;
      for (let j = 0; j < 14 * s; j++) { const x = Math.round(mx + (j / (14 * s)) * inc * s * -1); for (let w = -1 * s; w <= 1 * s; w++) pset(x + w, top + j, ((j >> (s > 1 ? 1 : 0)) & 1) ? P.mango : P.mangoL); pset(x - s - 1, top + j, K); pset(x + s + 1, top + j, K); }
      rect(mx - 4 * s, y0 - 1 * s, mx + 4 * s, y0, P.guarda); rect(mx - 4 * s, y0, mx + 4 * s, y0, P.guardaS); rect(mx - 2 * s, top - 2 * s, mx + 2 * s, top, P.guarda); pset(mx - s, top - 2 * s, C.blanco); }
    for (let j = 0; j < 16 * s; j++) for (let i = 0; i < 5 * s + (j % (6 * s) < 3 * s ? 1 : 0); i++) { const c = i === 0 ? K : ((j / s + i / s) % 10 < 3) ? P.negroT : j % (4 * s) < s ? P.trajeRL : P.trajeR; pset(x0 - 4 * s + i, cy - 6 * s + j, i > 3 * s ? P.trajeRS : c); }
  }
  // la sombra y la cartulina con su grano, el canto de luz y la esquina levantada
  for (let y = y0 + 2 * s; y <= y1 + 3 * s; y++) for (let x = x0 + 2 * s; x <= x1 + 3 * s; x++) if (x > x1 || y > y1) g2_tin(R, x, y, P.sombra, 0.4);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const g = h(x >> 1, y >> 1, 64); pset(x, y, g < 0.15 ? P.cartuS : g > 0.9 ? P.cartuL : P.cartu); }
  rect(x0, y0, x1, y0, P.cartuL); rect(x0, y0, x0, y1, g2_mez(P.cartu, P.cartuL, 0.6)); rect(x1, y0, x1, y1, P.cartuS); rect(x0, y1, x1, y1, P.cartuS);
  for (let y = y0 + 4 * s; y < y1 - 4 * s; y += 9 * s) for (let x = x0 + 3 * s; x < x1 - 3 * s; x++) if (h(x, y, 65) < 0.5) pset(x, y, g2_mez(P.cartu, P.cartuL, 0.3));
  const lev = Math.round((2 + Math.max(0, Math.sin(t * 1.3 + x0)) * 1.5) * s);
  for (let q = 0; q < lev; q++) for (let p = 0; p <= q; p++) pset(x0 + p, y1 - q + p, p === 0 || q === lev - 1 ? P.cartuS : P.cartuL);
  // cinta de carrocero en tres esquinas
  for (const [cx, cy2, d] of [[x0, y0, 1], [x1, y0, -1], [x1, y1, 1]]) for (let i = -3 * s; i <= 3 * s; i++) for (let w = -1 * s; w <= 1 * s; w++) { const x = cx + i, y = cy2 + Math.round(i * d) + w; pset(x, y, w === s ? P.cintaS : P.cinta); }
}

// la papelera de rejilla (cx, yb la base en el suelo; boca en yb − 28): cilindro de malla con aros, los papeles
// arrugados que se ven por dentro y el montón de arriba; u 0–1 cuánto se llena (el último papel cae de arriba)
function g2_papelera(R, cx, yb, u, t, conPapeles = true) {
  const { rect, pset } = R, P = g2P, K = C.k, w = 12, top = yb - 28;
  g2_sombra(R, cx + 2, yb, 15, 2, 0.5);
  const n = Math.round(u * 14), nivel = yb - 2 - Math.round(u * 24);
  // el fondo de la malla (lo de detrás), los papeles de dentro y la malla de delante
  for (let y = top; y <= yb; y++) { const ww = Math.round(lerp(w, w - 2, (y - top) / 28)); for (let x = cx - ww; x <= cx + ww; x++) if (((x + y) & 3) === 0 || ((x - y) & 3) === 0) g2_tin(R, x, y, P.sombra, 0.35); }
  const bola = (bx, by, r, k) => { for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i, j); if (d > r + 0.2) continue; pset(bx + i, by + j, d > r - 0.7 ? P.papelS : h(i + k, j, 66) < 0.3 ? P.papelS : (i + j < -1 ? P.papelL : P.papel)); } pset(bx - 1, by, P.papelS); pset(bx + 1, by - 1, P.lapiz); };
  if (conPapeles) for (let i = 0; i < n; i++) { const by = yb - 3 - Math.floor(i / 3) * 5 - (i % 2), bx = cx - 7 + (i % 3) * 7 + Math.round(h(i, 2, 67) * 2); const ult = i === n - 1 && u < 1, fr = ult ? g2_cl((u * 14 - (n - 1)) * 1.2) : 1, yy = ult ? Math.round(lerp(top - 30, by, fr)) : by; bola(bx, Math.max(nivel - 2, yy), 3, i); }
  for (let y = top; y <= yb; y++) { const ww = Math.round(lerp(w, w - 2, (y - top) / 28)); for (let x = cx - ww; x <= cx + ww; x++) { const lado = (x - cx) / ww; if (((x + y) & 3) === 0 || ((x - y) & 3) === 0) pset(x, y, lado < -0.4 ? P.rejillaL : lado > 0.5 ? P.rejillaS : P.rejilla); } pset(cx - ww - 1, y, K); pset(cx + ww + 1, y, K); }
  for (const yy of [top, top + 1, yb - 1, yb, top + 14]) { const ww = Math.round(lerp(w, w - 2, (yy - top) / 28)); rect(cx - ww, yy, cx + ww, yy, yy === top ? P.rejillaL : P.rejilla); pset(cx - ww + 2, yy, C.blanco); }
  if (conPapeles && u > 0.85) { bola(cx - 4, top - 2, 3, 30); bola(cx + 4, top - 3, 3, 31); }
  // un papel que no entró, en el suelo
  if (conPapeles) bola(cx - 19, yb - 2, 2, 40);
}

// LA LUPA de latón que aumenta lo que tiene debajo (cx, cy: el centro del cristal; r: el radio; aum: el aumento), con
// el aro, el reflejo y el mango de madera que baja hacia la derecha y sale del cuadro; devuelve el punto del mango
// donde iría la mano
function g2_lupa(R, cx, cy, r, aum = 1.7) {
  const { pset } = R, P = g2P, K = C.k, src = [];
  cx = Math.round(cx); cy = Math.round(cy);
  for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) src.push(R.pget(Math.round(cx + i / aum), Math.round(cy + j / aum)));
  for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i, j); if (d > r) continue; let c = src[(j + r) * (2 * r + 1) + i + r]; c = g2_mez(c, hex('#dff4ff'), 0.08 + (d / r) ** 4 * 0.25); pset(cx + i, cy + j, c); }
  // el mango: sale del aro hacia abajo a la derecha
  const ang = 1.05, ca = Math.cos(ang), sa = Math.sin(ang), x0 = cx + ca * (r + 3), y0 = cy + sa * (r + 3);
  for (let q = 0; q < 70; q++) { const px = x0 + ca * q, py = y0 + sa * q, ancho = q < 7 ? 3 : 4;
    for (let w = -ancho; w <= ancho; w++) { const X = Math.round(px - sa * w), Y = Math.round(py + ca * w); pset(X, Y, Math.abs(w) === ancho ? K : q < 7 ? (w < 0 ? P.latonL : P.laton) : w < -1 ? P.nogL : w > 2 ? P.nogD : (q % 9 === 0 ? P.nogS : P.nog)); } }
  // el aro y los reflejos
  for (let a = 0; a < 6.283; a += 0.3 / r) for (let d = 0; d < 4; d++) { const X = Math.round(cx + Math.cos(a) * (r + d)), Y = Math.round(cy + Math.sin(a) * (r + d)), luz = Math.cos(a + 2.4); pset(X, Y, d === 3 ? K : d === 0 ? P.latonS : luz > 0.5 ? P.latonL : luz < -0.4 ? P.latonS : P.laton); }
  for (let a = -2.6; a < -1.7; a += 0.04) { pset(Math.round(cx + Math.cos(a) * (r - 4)), Math.round(cy + Math.sin(a) * (r - 4)), C.blanco); pset(Math.round(cx + Math.cos(a) * (r - 5)), Math.round(cy + Math.sin(a) * (r - 5)), hex('#e8f8ff')); }
  pset(cx + Math.round(r * 0.45), cy + Math.round(r * 0.35), C.blanco);
  return [Math.round(x0 + ca * 30), Math.round(y0 + sa * 30)];
}

// una araña colgada de su hilo (x, desde y0), que baja y sube despacio y mueve las patas
function g2_arana(R, x, y0, t, largo = 16) {
  const u = 0.5 - 0.5 * Math.cos(t * 0.45), y = Math.round(y0 + 2 + u * largo), K = C.k;
  for (let yy = y0; yy < y; yy++) if (yy & 1) g2_tin(R, x, yy, C.blanco, 0.45);
  const p = Math.sin(t * 6) > 0 ? 1 : 0;
  R.pset(x, y, K); R.pset(x, y + 1, K); R.pset(x - 1, y + 1, K); R.pset(x + 1, y + 1, K); R.pset(x, y + 2, hex('#3a2a2a'));
  for (const d of [-1, 1]) { R.pset(x + d * 2, y + p, K); R.pset(x + d * 2, y + 2 - p, K); R.pset(x + d * 3, y + 1, K); }
}

// el ratón que de vez en cuando asoma por la ratonera del zócalo (agujero x0–x0+6, base en yb): mira, mueve los
// bigotes y se vuelve
function g2_raton(R, x0, yb, t) {
  const { rect, pset } = R, K = C.k;
  rect(x0 + 1, yb - 5, x0 + 5, yb, K); rect(x0, yb - 3, x0 + 6, yb, K); pset(x0 + 2, yb - 6, K); pset(x0 + 3, yb - 6, K); pset(x0 + 4, yb - 6, K);
  const ciclo = t % 11; if (ciclo > 4.5) return;
  const sal = ciclo < 0.6 ? ciclo / 0.6 : ciclo > 3.8 ? (4.5 - ciclo) / 0.7 : 1, dx = Math.round(sal * 5), G = hex('#8a8494'), GS = hex('#5e5a68');
  const x = x0 + 1 + dx, y = yb - 2;
  rect(x - 2, y - 1, x + 1, y + 1, G); rect(x - 2, y + 1, x + 1, y + 1, GS); pset(x + 2, y, G); pset(x + 3, y, hex('#e88a9a')); pset(x - 1, y - 2, hex('#e88a9a')); pset(x - 1, y - 2, G); pset(x - 2, y - 2, hex('#e8a0b0')); pset(x + 1, y - 1, K);
  if (Math.sin(t * 20) > 0) { pset(x + 4, y - 1, hex('#c8c0c8')); pset(x + 4, y + 1, hex('#c8c0c8')); }
}

// motas de polvo que flotan en una zona
function g2_motas(R, t, x0, x1, y0, y1, n, c, k = 0) {
  const md = (v, m) => ((v % m) + m) % m;
  for (let i = 0; i < n; i++) { const x = Math.round(x0 + md(h(i, k, 130) * (x1 - x0) + Math.sin(t * 0.7 + i) * 4 + t * 2.2, x1 - x0)), y = Math.round(y1 - md(h(i, k, 131) * (y1 - y0) + t * (2 + h(i, k, 132) * 3), y1 - y0));
    if (Math.sin(t * 1.7 + i * 2.1) > -0.4) g2_tin(R, x, y, c, 0.7); }
}

// el potos de la balda (x0–x1, tabla en y): tiesto de barro y guías que cuelgan con sus hojas de corazón, mecidas por
// la corriente
function g2_potos(R, x0, x1, y, t) {
  const { rect, pset } = R, P = g2P, K = C.k;
  // la balda con sus escuadras
  rect(x0, y, x1, y + 2, P.nog); rect(x0, y, x1, y, P.nogB); rect(x0, y + 3, x1, y + 3, P.nogD); for (let x = x0 + 1; x < x1; x++) g2_tin(R, x, y + 4, P.sombra, 0.4);
  for (const ex of [x0 + 4, x1 - 5]) { R.linea(ex, y + 3, ex, y + 9, K); R.linea(ex, y + 9, ex + 5, y + 3, K); }
  const cx = Math.round((x0 + x1) / 2);
  for (let j = 0; j < 8; j++) { const w = Math.round(lerp(6, 4, j / 8)); rect(cx - w, y - 8 + j, cx + w, y - 8 + j, P.barro); pset(cx - w, y - 8 + j, P.barroL); pset(cx + w, y - 8 + j, P.barroS); }
  rect(cx - 7, y - 10, cx + 7, y - 8, P.barroL); rect(cx - 7, y - 8, cx + 7, y - 8, P.barroS);
  const hoja = (hx, hy, k) => { const c = k % 3 === 0 ? P.hojaL : k % 3 === 1 ? P.hoja : P.hojaS; pset(hx, hy, c); pset(hx + 1, hy, c); pset(hx - 1, hy, c); pset(hx, hy + 1, c); pset(hx, hy - 1, k & 1 ? P.hojaL : c); pset(hx + (k & 1 ? 1 : -1), hy + 1, P.hojaS); };
  for (const [k, gx, largo] of [[0, cx - 6, 44], [1, cx - 2, 30], [2, cx + 4, 52], [3, cx + 7, 22]]) {
    let px = gx, py = y + 1;
    for (let i = 0; i < largo; i++) { const sw = Math.sin(t * 1.1 + k + i * 0.08) * (i / largo) * 3; const X = Math.round(gx + Math.sin(i * 0.15 + k) * 2 + sw), Y = y + 1 + i; R.linea(px, py, X, Y, P.hojaS); px = X; py = Y; if (i % 5 === 2) hoja(X + (i % 10 < 5 ? -2 : 2), Y, i + k); }
  }
  for (const [dx, dy, k] of [[-5, -11, 0], [-1, -13, 1], [3, -12, 2], [6, -10, 3], [0, -10, 4]]) hoja(cx + dx + Math.round(Math.sin(t * 1.3 + k) * 0.6), y + dy, k);
}

const g2_TIPOS = ['bunker', 'ruinas', 'cielo', 'vacio', 'sanctum'];

// la luz verde del 'sanctum': la que pide la escena o, sin ella, un latido suave
const g2_verde = (o, t) => (o.luzVerde ?? (0.3 + 0.22 * Math.sin(t * 1.3)));

// ENTREGA (tablon/general): suelo 168, libre x 64–282; tablón (marco) 36–276 × 18–138, corcho 41–271 × 23–133, repisa
// y 139–144; cartulinas [66, 36, 112, 88] y [186, 36, 232, 88] (etiquetas en (89, 74) y (209, 74)); tira 52–262 ×
// 100–131 (fotogramas en x 64 + 38·i, y 106–125, de 32 × 20; Atom con la lupa llega desde el suelo); sello en (98, 116)
// sobre los fotogramas 0 y 1; papelera x 284–308, boca y 140, base 168; ratonera x 240–246, y 156; balda del potos
// x 284–316, y 62; lámpara (delante) pantalla 12–40 × 106–122
function g2_tablonGeneral(R, t, o) {
  const P = g2P, tipos = o.fotogramas || g2_TIPOS, L = g2_verde(o, t);
  const luz = g2_fijo(R, 'G2_tablon', [[30, 116, 210, 1.0], [160, 70, 240, 0.6]], 0.44, () => g2_tablonFondo(R));
  // la tira: el contenido vivo de cada fotograma
  for (let i = 0; i < 5; i++) g2_fotograma(R, tipos[i] || 'vacio', 64 + 38 * i, 106, 32, 20, t, i, L);
  const sx = 64 + 38 * (o.selloEn ?? 0) + 34;
  if (o.sello) g2_sello(R, sx, 116, 11, o.sello, t);
  // las notas de la derecha, una con la esquina que se levanta con la corriente
  g2_nota(R, 242, 58, 266, 82, P.amar, P.amarS, 7, { esq: Math.max(0, Math.sin(t * 1.6)) * 0.8 + 0.2, pin: hex('#3a7ad8') });
  g2_hilo(R, 254, 60, 232, 98, 2);
  // las cartulinas (lo que asoma se mueve) y sus hilos a la tira
  g2_cartulina(R, 66, 36, 112, 88, 'garras', t);
  g2_cartulina(R, 186, 36, 232, 88, 'traje', t);
  g2_hilo(R, 89, 84, 80, 98, 1); g2_hilo(R, 209, 84, 194, 98, 1); g2_hilo(R, 168, 76, 190, 46, 2);
  g2_chincheta(R, 89, 84, P.hilo); g2_chincheta(R, 209, 84, P.hilo); g2_chincheta(R, 190, 46, P.amarG);
  const e = o.etiquetas ?? 0, et = [g2_etiqueta(R, 89, 72, g2_cl(e / 0.5), t, 1, -0.06), g2_etiqueta(R, 209, 72, g2_cl((e - 0.5) / 0.5), t, 1, 0.05)];
  // el hilo suelto que cuelga a la izquierda y se mece
  { const ax = 46, ay = 90, sw = Math.sin(t * 1.4) * 3; let px = ax, py = ay; for (let i = 1; i <= 14; i++) { const u = i / 14, X = Math.round(ax + sw * u * u), Y = ay + i; R.linea(px, py, X, Y, P.hilo); px = X; py = Y; } g2_chincheta(R, ax, ay, P.hilo); }
  // la araña de la esquina, el ratón, el potos y la papelera
  g2_arana(R, 50, 24, t, 16);
  g2_raton(R, 240, 156, t);
  g2_potos(R, 284, 316, 62, t);
  g2_papelera(R, 296, 168, o.papeles ?? 0.3, t);
  g2_luzZona(R, luz, 0, 0, 319, 179);
  // la luz que tiembla un poco y las motas en el haz de la lámpara
  const fl = Math.sin(t * 13) * Math.sin(t * 3.1) > 0.85 ? 0.08 : 0;
  if (fl) for (let y = 60; y < 179; y += 1) for (let x = (y & 1); x < 150; x += 2) g2_tin(R, x, y, P.sombra, fl);
  g2_motas(R, t, 30, 150, 100, 165, 16, P.luzL, 1);
  return { encuadre: 'tablon', camara: 'general', suelo: 168, libre: [64, 282], tablon: [36, 18, 276, 138], corcho: [41, 23, 271, 133], repisa: [40, 139, 272], tira: [52, 100, 262, 131], fotogramas: [0, 1, 2, 3, 4].map((i) => [64 + 38 * i, 106, 95 + 38 * i, 125]), cartulinas: [[66, 36, 112, 88], [186, 36, 232, 88]], etiquetas: [[89, 72], [209, 72]], etiquetasPuestas: et, sello: [sx, 116], papelera: [296, 140, 168], raton: [243, 156], lampara: [26, 116] };
}

function g2_tablonFondo(R) {
  const { rect, pset } = R, P = g2P, K = C.k;
  g2_techo(R);
  g2_ladrillo(R, 0, 12, 319, 148);
  rect(0, 12, 319, 12, P.ladS);
  g2_zocalo(R, 149, 156);
  g2_tarima(R, 157, 179, 160, 60, 6, [hex('#7a4a2a'), hex('#865430'), hex('#704226'), hex('#3a2212'), hex('#b07a44')]);
  g2_alfombraRayas(R, 96, 246, 161, 177);
  // la sombra del tablón en la pared
  for (let y = 20; y <= 146; y++) for (let x = 278; x <= 281; x++) g2_tin(R, x, y, P.sombra, 0.4 - (x - 278) * 0.09);
  // el enchufe del zócalo con el cable que va a la lámpara (por la izquierda)
  rect(6, 150, 14, 155, P.papelS); rect(7, 151, 13, 154, P.papel); pset(9, 152, K); pset(11, 152, K); for (let x = 0; x < 10; x++) pset(x, 153 + (x < 4 ? 1 : 0), K);
  // el interruptor de la luz
  rect(12, 80, 22, 94, K); rect(13, 81, 21, 93, P.papel); rect(13, 81, 21, 81, P.papelL); rect(21, 81, 21, 93, P.papelS); rect(16, 84, 18, 90, P.papelS); rect(16, 84, 18, 86, P.papelL); pset(17, 82, P.lapiz); pset(17, 92, P.lapiz);
  // una postal de un faro sin letras, con chincheta, en la pared de la izquierda
  rect(4, 30, 28, 46, P.papelL); rect(5, 31, 27, 45, hex('#8ec4e8')); rect(5, 40, 27, 45, hex('#3a78b8')); for (let x = 5; x <= 27; x += 3) pset(x, 40, C.blanco); rect(17, 33, 19, 41, C.blanco); rect(17, 36, 19, 37, P.calRojo); rect(16, 32, 20, 33, P.calRojo); pset(18, 31, P.amarL);
  for (let x = 5; x <= 29; x++) g2_tin(R, x, 47, P.sombra, 0.4); for (let y = 31; y <= 47; y++) g2_tin(R, 29, y, P.sombra, 0.4); g2_chincheta(R, 16, 31, P.hilo);
  // el tablón: el corcho, el marco y la repisa
  g2_corcho(R, 41, 23, 271, 133, 0);
  g2_marco(R, 36, 18, 276, 138, 5);
  g2_repisa(R, 38, 274, 139, 1);
  // la película (base, perforaciones) con sus chinchetas en los extremos
  g2_tiraBase(R, 52, 262, 100, 131, 106, 20, 1);
  for (let i = 0; i < 5; i++) { const x = 64 + 38 * i; rect(x - 1, 105, x + 32, 105, P.filmL); rect(x - 1, 126, x + 32, 126, P.filmL); }
  g2_chincheta(R, 56, 115, hex('#3a7ad8')); g2_chincheta(R, 258, 115, hex('#3a7ad8'));
  // las notas de papel y los hilos fijos
  g2_nota(R, 44, 30, 62, 52, P.rosaN, P.rosaNS, 1, { pin: P.amarG });
  g2_nota(R, 44, 58, 62, 84, P.papel, P.papelS, 2, { lineas: true });
  g2_nota(R, 126, 28, 150, 50, P.amar, P.amarS, 3, { pin: P.hilo });
  g2_nota(R, 156, 34, 180, 58, P.papel, P.papelS, 4, { dib: 'mascara', renglones: false, pin: hex('#2e9a4a') });
  g2_nota(R, 128, 58, 151, 84, P.azulN, P.azulNS, 5, { lineas: true });
  g2_nota(R, 157, 66, 180, 88, P.verdeN, P.verdeNS, 6, { dib: 'flecha', renglones: false, cinta: true });
  g2_nota(R, 240, 28, 266, 52, P.papel, P.papelS, 8, { lineas: true, pin: P.hilo });
  for (const [a, b, c, d] of [[138, 30, 118, 98], [168, 36, 156, 98], [53, 32, 80, 98], [138, 30, 168, 36], [53, 60, 66, 62], [139, 60, 168, 36], [253, 30, 232, 98], [139, 60, 53, 60]]) g2_hilo(R, a, b, c, d, 1.5);
  for (const [x, y, c] of [[80, 98, P.hilo], [118, 98, P.hilo], [156, 98, P.hilo], [194, 98, P.hilo], [232, 98, P.hilo], [139, 60, P.amarG], [66, 62, P.hilo]]) g2_chincheta(R, x, y, c);
  // la sombra del zócalo en el suelo
  for (let x = 0; x < 320; x++) { g2_tin(R, x, 157, P.sombra, 0.5); g2_tin(R, x, 158, P.sombra, 0.25); }
}

// la repisa del tablón (x0–x1, el borde de arriba en y; s escala): bandeja de roble con su canto de luz, el frente con
// la sombra que echa en la pared y, encima, una caja de chinchetas, el carrete de hilo rojo, dos rotuladores y una goma
function g2_repisa(R, x0, x1, y, s = 1) {
  const { rect, pset } = R, P = g2P, K = C.k, top = y, fr = y + 3 * s, fin = y + 6 * s;
  for (let x = x0; x <= x1 + 2 * s; x++) for (let q = 1; q <= 3 * s; q++) g2_tin(R, x + s, fin + q, P.sombra, 0.45 - q * 0.1 / s);
  rect(x0 - 1, top - 1, x1 + 1, fin + 1, K);
  rect(x0, top, x1, fr - 1, P.robleL); rect(x0, top, x1, top, g2_mez(P.robleL, C.blanco, 0.3)); for (let x = x0; x <= x1; x++) if (h(x, 1, 772) < 0.25) pset(x, top + 1 + (s > 1 ? 2 : 0), P.roble);
  rect(x0, fr, x1, fin, P.roble); rect(x0, fr, x1, fr, P.robleS); rect(x0, fin, x1, fin, P.robleD); for (let x = x0; x <= x1; x++) if (h(x, 2, 772) < 0.3) pset(x, fr + 1 + Math.floor(h(x, 3, 772) * 2 * s), P.robleS);
  // los cachivaches de la repisa (apoyados en la tabla: su base en fr − 1)
  const b = fr - 1;
  // la caja de chinchetas de lata
  { const cx = x0 + 18 * s, w = 7 * s, hh = 4 * s; rect(cx - w - 1, b - hh - 1, cx + w + 1, b, K); rect(cx - w, b - hh, cx + w, b - 1, hex('#8a96a6')); rect(cx - w, b - hh, cx + w, b - hh, hex('#c8d0dc')); for (let i = 0; i < 6; i++) { const px = cx - w + 2 * s + i * 2 * s, c = [P.hilo, P.amarG, hex('#3a7ad8'), hex('#2e9a4a')][i % 4]; R.rect(px, b - hh - s, px + s - 1, b - hh, c); } }
  // el carrete de hilo rojo
  { const cx = x1 - 30 * s, w = 4 * s, hh = 6 * s; rect(cx - w - 1, b - hh - 1, cx + w + 1, b, K); rect(cx - w, b - hh, cx + w, b - 1, P.roble); rect(cx - w + s, b - hh + s, cx + w - s, b - 1 - s, P.hilo); for (let y2 = b - hh + s; y2 < b - s; y2 += 2) rect(cx - w + s, y2, cx + w - s, y2, P.hiloS); pset(cx - w + s, b - hh + s, P.selloL); }
  // dos rotuladores tumbados y una goma
  { const xr = x1 - 60 * s; for (const [dx, c] of [[0, P.marcador], [13 * s, hex('#2a4a8a')]]) { rect(xr + dx, b - 2 * s, xr + dx + 10 * s, b - 1, K); rect(xr + dx + s, b - 2 * s + 1, xr + dx + 7 * s, b - 1, hex('#f2f0ec')); rect(xr + dx + 7 * s, b - 2 * s + 1, xr + dx + 10 * s - 1, b - 1, c); } }
  { const xg = x0 + 46 * s; rect(xg, b - 3 * s, xg + 6 * s, b - 1, K); rect(xg + 1, b - 3 * s + 1, xg + 6 * s - 1, b - 1, hex('#e88a9a')); rect(xg + 1, b - 3 * s + 1, xg + 3 * s, b - 1, hex('#5a8ad8')); }
}

// ENTREGA (tablon/tira): suelo 160 (Atom de pie en la repisa del tablón, a escala 1 o 2), libre x 70–220; película
// −6–326 × 56–117; fotogramas en x 9 + 62·i, y 67–106 (54 × 40); lupa: centro en geo.lupa, mango en geo.mango; sello
// en geo.sello (sobre los fotogramas 0 y 1); repisa x 0–319, tabla y 152–157, frente 158–164
function g2_tiraCerca(R, t, o) {
  const P = g2P, tipos = o.fotogramas || g2_TIPOS, L = g2_verde(o, t);
  const luz = g2_fijo(R, 'G2_tira', [[-20, 165, 330, 0.95], [200, 50, 250, 0.45]], 0.36, () => g2_tiraFondo(R));
  for (let i = 0; i < 5; i++) g2_fotograma(R, tipos[i] || 'vacio', 9 + 62 * i, 67, 54, 40, t, i, L);
  const sx = 9 + 62 * (o.selloEn ?? 0) + 58, sello = [sx, 87];
  if (o.sello) g2_sello(R, sx, 87, 21, o.sello, t);
  // las cartulinas asoman por arriba (sus bordes de abajo): las garras a la izquierda, el traje a la derecha
  g2_luzZona(R, luz, 0, 0, 319, 179);
  g2_motas(R, t, 0, 200, 60, 150, 18, P.luzL, 2);
  let lupa = null, mango = null;
  if (o.lupa !== false) { const u = o.lupa ?? (0.5 - 0.5 * Math.cos(t * 0.35)), lx = lerp(36, 284, u) + Math.sin(t * 1.7) * 1.5, ly = 86 + Math.sin(t * 1.3) * 2; mango = g2_lupa(R, lx, ly, 21, 1.7); lupa = [Math.round(lx), Math.round(ly)]; }
  return { encuadre: 'tablon', camara: 'tira', suelo: 160, libre: [70, 220], tira: [-6, 56, 326, 117], fotogramas: [0, 1, 2, 3, 4].map((i) => [9 + 62 * i, 67, 62 + 62 * i, 106]), sello, lupa, mango, repisa: [0, 152, 319] };
}

function g2_tiraFondo(R) {
  const { rect } = R, P = g2P;
  g2_corcho(R, 0, 0, 319, 145, 3, 2);
  // notas cortadas arriba (lejos de la esquina de Atom y de la barra del año: papeles claros y tranquilos)
  g2_nota(R, 4, 18, 40, 48, P.amar, P.amarS, 11, { esc: 2, pin: P.hilo });
  g2_nota(R, 182, -8, 240, 42, P.azulN, P.azulNS, 13, { esc: 2, lineas: true, pin: P.hilo });
  g2_nota(R, 112, 122, 160, 144, P.rosaN, P.rosaNS, 14, { esc: 2, pin: P.amarG });
  g2_hilo(R, 211, 0, 194, 54, 2, 2); g2_hilo(R, 136, 124, 104, 118, 2, 2); g2_hilo(R, 250, 118, 290, 140, 2, 2); g2_chincheta(R, 290, 140, P.hilo, 2);
  // el marco de abajo del tablón y la repisa, con la pared de debajo
  g2_ladrillo(R, 0, 165, 319, 179, 9);
  rect(0, 146, 319, 151, P.roble); rect(0, 146, 319, 146, P.robleD); rect(0, 147, 319, 147, P.robleL); for (let x = 0; x < 320; x++) { if (h(x, 5, 771) < 0.25) R.pset(x, 149, P.robleS); g2_tin(R, x, 145, P.sombra, 0.4); }
  g2_repisa(R, 0, 319, 152, 2);
  // la película a escala doble, con las chinchetas que la sujetan
  g2_tiraBase(R, -6, 326, 56, 117, 67, 40, 2);
  for (let i = 0; i < 5; i++) { const x = 9 + 62 * i; rect(x - 2, 65, x + 55, 66, P.filmL); rect(x - 2, 107, x + 55, 108, P.filmL); }
  for (const x of [3, 313]) g2_chincheta(R, x, 87, hex('#3a7ad8'), 2);
}

// ENTREGA (tablon/fotograma): suelo 160 (Atom en la repisa, a escala 1, junto a la esquina del fotograma), libre
// x 30–230; fotograma (hueco) x 55–201 × y 34–137; ventana redonda del 'sanctum' en (128, 76), radio ≈ 20; etiqueta en
// (186, 124)
function g2_fotogramaCerca(R, t, o) {
  const P = g2P, tipos = o.fotogramas || g2_TIPOS, i = o.fotograma ?? 4, L = g2_verde(o, t), ult = i >= tipos.length - 1;
  const luz = g2_fijo(R, 'G2_foto' + (ult ? 'U' : 'M'), [[-30, 175, 360, 0.95], [220, 70, 200, 0.35]], 0.36, () => g2_fotoFondo(R, ult));
  g2_fotograma(R, tipos[i] || 'vacio', 55, 34, 147, 104, t, i, L);
  if (i > 0) g2_fotograma(R, tipos[i - 1] || 'vacio', -104, 34, 147, 104, t, i - 1, L);
  if (!ult) g2_fotograma(R, tipos[i + 1] || 'vacio', 214, 34, 147, 104, t, i + 1, L);
  g2_luzZona(R, luz, 0, 0, 319, 179);
  const et = g2_etiqueta(R, 186, 124, o.etiqueta ?? 0, t, 2, -0.05);
  g2_motas(R, t, 0, 260, 30, 150, 22, P.luzL, 3);
  return { encuadre: 'tablon', camara: 'fotograma', suelo: 160, libre: [30, 230], fotograma: [55, 34, 201, 137], ventana: [128, 76, 20], etiqueta: [186, 124], etiquetaPuesta: et, repisa: [0, 152, 319] };
}

function g2_fotoFondo(R, ult) {
  const { rect } = R, P = g2P;
  g2_corcho(R, 0, 0, 319, 145, 5, 3);
  if (ult) { g2_nota(R, 244, 54, 300, 110, P.papel, P.papelS, 21, { esc: 2, lineas: true, pin: P.hilo }); g2_hilo(R, 272, 58, 228, 84, 3, 2); g2_nota(R, 250, 118, 300, 146, P.amar, P.amarS, 22, { esc: 2, dib: 'estrella', renglones: false, pin: false }); }
  g2_tiraBase(R, -130, ult ? 213 : 330, 22, 149, 34, 104, 3);
  for (const x of [-104, 55, 214]) { rect(x - 3, 31, x + 149, 33, P.filmL); rect(x - 3, 138, x + 149, 140, P.filmL); }
  if (ult) { for (let y = 22; y <= 149; y++) { const x = 213 + ((y >> 3) & 1); g2_tin(R, x + 1, y, P.sombra, 0.5); g2_tin(R, x + 2, y, P.sombra, 0.3); } g2_chincheta(R, 208, 86, hex('#3a7ad8'), 2); }
  g2_ladrillo(R, 0, 165, 319, 179, 9);
  rect(0, 146, 319, 151, P.roble); rect(0, 146, 319, 146, P.robleD); rect(0, 147, 319, 147, P.robleL); for (let x = 0; x < 320; x++) { if (h(x, 5, 771) < 0.25) R.pset(x, 149, P.robleS); }
  g2_repisa(R, 0, 319, 152, 2);
}

// el calendario de diciembre de 2026 (empieza en martes): cuadrícula desde (gx, gy) con celdas cw × ch; los números con
// R.numero (fina si son pequeños), el domingo en rojo; los tachados a lápiz y los círculos de rotulador (tr 0–1: cuánto
// se han dibujado, en orden)
function g2_diasMes(R, gx, gy, cw, ch, fina, circulos, tachados, tr, t) {
  const P = g2P;
  for (let d = 1; d <= 31; d++) { const p = d + 1, col = p % 7, fil = Math.floor(p / 7), x = gx + col * cw, y = gy + fil * ch;
    R.numero(String(d), x + (fina ? 2 : 4), y + (fina ? 7 : 11), { color: col === 0 ? P.calRojo : P.calTinta, sombra: false, fina }); }
  for (const d of tachados) { const p = d + 1, x = gx + (p % 7) * cw, y = gy + Math.floor(p / 7) * ch; R.linea(x + 1, y + 1, x + cw - 2, y + ch - 2, P.lapiz); R.linea(x + cw - 2, y + 1, x + 1, y + ch - 2, P.lapiz); }
  circulos.forEach((d, k) => { const u = g2_cl(tr * circulos.length - k); if (u <= 0) return; const p = d + 1, cx = gx + (p % 7) * cw + cw / 2 - 0.5, cy = gy + Math.floor(p / 7) * ch + ch / 2 - 0.5, rx = cw / 2 + 0.5, ry = ch / 2 + 0.5;
    const n = Math.round((rx + ry) * 5), gr = fina ? 1 : 2;
    for (let i = 0; i < n * 1.12 * u; i++) { const a = -2.2 + i / n * 6.283, w = 1 + Math.sin(a * 3 + d) * 0.06, X = cx + Math.cos(a) * rx * w, Y = cy + Math.sin(a) * ry * w + (i / n) * 1.2;
      for (let q = 0; q < gr; q++) R.pset(Math.round(X), Math.round(Y) + q, q ? P.marcadorS : P.marcador); } });
}

// el calendario de pared (x0, y0, escala s: 1 en la general, ~2,2 en la de cerca es otra función): espiral, lámina de
// invierno (pinos nevados, una cabaña con luz y el humo), franja roja con el 12, días de la semana como rayitas y la
// cuadrícula; las hojas de debajo asoman por abajo
function g2_laminaInvierno(R, x0, y0, x1, y1, t) {
  const { pset } = R, P = g2P, W = x1 - x0, H = y1 - y0;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const v = (y - y0) / H, u = (x - x0) / W; let c = v < 0.5 ? (g2_b4(x, y) < v * 2 ? hex('#e89a6a') : hex('#8a6a9a')) : g2_b4(x, y) < (v - 0.5) * 2 ? hex('#f2c890') : hex('#e89a6a');
    if (v > 0.62 + Math.sin(u * 9) * 0.06) c = v > 0.8 ? hex('#f2f4fa') : hex('#c8d4ea');
    pset(x, y, c); }
  // pinos nevados
  for (let k = 0; k < 7; k++) { const px = x0 + Math.round(W * (0.06 + k * 0.15 + h(k, 1, 90) * 0.05)), base = y0 + Math.round(H * (0.78 + h(k, 2, 90) * 0.1)), alto = Math.round(H * (0.4 + h(k, 3, 90) * 0.25));
    for (let j = 0; j < alto; j++) { const w = Math.round((j / alto) * alto * 0.32); for (let i = -w; i <= w; i++) pset(px + i, base - alto + j, (j % 4 === 0 && Math.abs(i) > w - 2) ? hex('#f2f4fa') : i < 0 ? hex('#3a6a5a') : hex('#24483e')); } pset(px, base, hex('#4a3020')); }
  // la cabaña con su ventana encendida y el humo
  const cx = x0 + Math.round(W * 0.6), cb = y0 + Math.round(H * 0.84), cw = Math.max(6, Math.round(W * 0.14)), chh = Math.max(4, Math.round(H * 0.18));
  R.rect(cx, cb - chh, cx + cw, cb, hex('#7a4a2a')); for (let i = 0; i <= cw / 2 + 1; i++) R.rect(cx - 1 + i, cb - chh - Math.round(cw / 2) + i - 1, cx + cw + 1 - i, cb - chh - Math.round(cw / 2) + i - 1, i < 2 ? hex('#f2f4fa') : hex('#5a3a22'));
  R.rect(cx + 2, cb - chh + 2, cx + 3, cb - chh + 3, P.luz);
  for (let i = 0; i < 3; i++) { const u = (t * 0.25 + i / 3) % 1; g2_tin(R, Math.round(cx + cw - 2 + u * 4 + Math.sin(t + i) * 1), Math.round(cb - chh - Math.round(cw / 2) - 2 - u * 8), hex('#e8e0f0'), 0.6 * (1 - u)); }
}

function g2_calendario(R, x0, y0, t, o, cerca) {
  const { rect, pset } = R, P = g2P, K = C.k;
  const g = cerca ? { x1: 262, lam: null, banda: [22, 37], sem: 40, gx: 16, gy: 44, cw: 35, ch: 22, fin: 157 } : { x1: 150, lam: [29, 61], banda: [63, 72], sem: 75, gx: 34, gy: 80, cw: 16, ch: 11, fin: 136 };
  const x1 = g.x1;
  // las hojas de debajo y la sombra en la pared
  for (let y = y0 + 3; y <= g.fin + 4; y++) for (let x = x0 + 3; x <= x1 + 4; x++) if (x > x1 || y > g.fin) g2_tin(R, x, y, P.sombra, 0.4);
  rect(x0 + 1, g.fin - 1, x1 + 1, g.fin + 2, P.papelS); rect(x0 + 2, g.fin + 2, x1, g.fin + 2, g2_mez(P.papelS, P.sombra, 0.3));
  rect(x0, y0, x1, g.fin, P.papelL); rect(x1, y0, x1, g.fin, P.papelS);
  for (let x = x0; x <= x1; x++) if (h(x, 2, 91) < 0.2) pset(x, g.fin, P.papelS);
  if (cerca) a_papelCerca(R, x0, y0, x1, g.fin);
  if (g.lam) g2_laminaInvierno(R, x0 + 3, g.lam[0], x1 - 3, g.lam[1], t);
  else { rect(x0, y0, x1, y0, P.papelS); for (let x = x0 + 6; x < x1 - 4; x += 9) { pset(x, y0 + 2, P.calGris); pset(x + 1, y0 + 2, P.calGris); } }
  // la franja roja con el 12
  rect(x0, g.banda[0], x1, g.banda[1], P.calRojo); rect(x0, g.banda[0], x1, g.banda[0], hex('#e8564a')); rect(x0, g.banda[1], x1, g.banda[1], P.calRojoS);
  const mx = Math.round((x0 + x1) / 2);
  if (cerca) R.numero('12', 222, g.banda[1] - 1, { tam: 16, centro: true, color: P.papelL, contorno: false, sombra: false });
  else R.numero('12', mx, g.banda[1] - 1, { centro: true, color: P.papelL, sombra: false });
  // los días de la semana como rayitas (el domingo en rojo) y las líneas de la cuadrícula
  for (let c = 0; c < 7; c++) { const x = g.gx + c * g.cw + 2; rect(x, g.sem, x + (cerca ? 10 : 6), g.sem + (cerca ? 2 : 1), c === 0 ? P.calRojo : P.calGris); }
  for (let r = 0; r <= 5; r++) for (let x = g.gx - 1; x <= g.gx + 7 * g.cw - 1; x++) if (x & 1 || cerca) pset(x, g.gy + r * g.ch - 1, g2_mez(P.papelL, P.calGris, 0.45));
  for (let c = 0; c <= 7; c++) for (let y = g.gy - 1; y <= g.gy + 5 * g.ch - 1; y++) if (y & 1 || cerca) pset(g.gx + c * g.cw - 1, y, g2_mez(P.papelL, P.calGris, 0.45));
  if (cerca) a_calDetalle(R, g.gx, g.gy, g.cw, g.ch, [...(o.circulos ?? [16, 17, 18]), ...(o.tachados ?? [])], t);
  g2_diasMes(R, g.gx, g.gy, g.cw, g.ch, !cerca, o.circulos ?? [16, 17, 18], o.tachados ?? [], o.trazo ?? 1, t);
  return g;
}
// el rotulador rojo que cuelga de un cordel desde una chincheta (x, y) y se mece; s escala
function g2_rotulador(R, x, y, largo, t, s = 1) {
  const P = g2P, K = C.k, a = Math.sin(t * 1.3) * 0.12, ex = x + Math.sin(a) * largo, ey = y + Math.cos(a) * largo;
  R.linea(x, y, Math.round(ex), Math.round(ey), P.papelS);
  const L = 14 * s, w = 2 * s;
  for (let q = 0; q < L; q++) { const px = ex + Math.sin(a) * q, py = ey + Math.cos(a) * q; for (let i = -w; i <= w; i++) { const X = Math.round(px + Math.cos(a) * i), Y = Math.round(py - Math.sin(a) * i); R.pset(X, Y, Math.abs(i) === w ? K : q < 4 * s ? (i < 0 ? P.selloL : P.marcador) : q > L - 3 * s ? P.calTinta : i < 0 ? hex('#f2f0ec') : hex('#c8c4c0')); } }
  g2_chincheta(R, x, y, hex('#3a7ad8'), s);
}

// la noche por la ventana del calendario: degradado tramado, estrellas que titilan, nubes de tres tonos a tres
// velocidades, el PLANETA DE TROZOS que encajan con su resplandor, el año debajo, los tejados con ventanas que se
// encienden y un murciélago; todo recortado al hueco
function g2_ventanaNoche(R, t, x0, y0, x1, y1, o) {
  const { pset, poligono } = R, P = g2P; R.recorte([x0, y0, x1, y1]);
  const rampa = [P.noche0, P.noche1, P.noche2, P.noche3, P.noche4];
  for (let y = y0; y <= y1; y++) { const v = (y - y0) / (y1 - y0); for (let x = x0; x <= x1; x++) pset(x, y, rampa[Math.min(4, Math.floor(v * 3.4 + g2_b4(x, y) * 0.95))]); }
  for (let k = 0; k < 26; k++) { const sx = x0 + Math.floor(h(k, 1, 960) * (x1 - x0)), sy = y0 + Math.floor(h(k, 2, 960) * (y1 - y0) * 0.7), b = Math.sin(t * (1.5 + (k % 5) * 0.7) + k * 1.9);
    if (b > -0.3) pset(sx, sy, b > 0.6 ? P.luzL : hex('#7a7ab8')); }
  const W = x1 - x0, span = W + 70;
  for (const [k, yy, w, v] of [[0, y0 + (y1 - y0) * 0.14, W * 0.55, 1.2], [2, y0 + (y1 - y0) * 0.62, W * 0.7, 0.7]]) g2_nube(R, x0 - 35 + ((h(k, 5, 961) * span + t * v) % span), yy, w, k + 7, [hex('#181c44'), hex('#262a58'), hex('#3c3e72'), hex('#8a86b8')]);
  const pc = [Math.round((x0 + x1) / 2), Math.round(y0 + (y1 - y0) * 0.35)];
  g2_planeta(R, pc[0], pc[1], 15, t, o.planeta ?? null);
  const año = String(o.año ?? 2027);
  R.halo(pc[0], pc[1] + 30, 16, [hex('#22265a'), hex('#2e3268'), hex('#3a3c78')], 0.9);
  R.numero(año, pc[0], pc[1] + 34, { centro: true, color: hex('#fff0b0'), sombra: false });
  { const k = 1, yy = y0 + (y1 - y0) * 0.4; g2_nube(R, x0 - 35 + ((h(k, 5, 961) * span + t * 2.3) % span), yy, W * 0.4, k + 7, [hex('#181c44'), hex('#262a58'), hex('#3c3e72'), hex('#8a86b8')]); }
  { const u = (t / 9) % 1; if (u < 0.35) { const bx = Math.round(x0 - 4 + u / 0.35 * (W + 8)), by = Math.round(y0 + (y1 - y0) * 0.2 + Math.sin(u * 40) * 2), a = Math.sin(t * 18) > 0 ? -1 : 1; pset(bx, by, P.noche0); pset(bx - 1, by + a, P.noche0); pset(bx + 1, by + a, P.noche0); pset(bx - 2, by + a * 2, P.noche0); pset(bx + 2, by + a * 2, P.noche0); } }
  let x = x0 - 3, i = 0;
  while (x < x1) { const w = 9 + Math.floor(h(i, 1, 963) * 8), hh = 6 + Math.floor(h(i, 2, 963) * 7), yb = y1 - hh;
    poligono([[x, y1 + 1], [x, yb], [x + w / 2, yb - 4], [x + w, yb], [x + w, y1 + 1]], hex('#0c0c22'));
    R.linea(x, yb, x + Math.round(w / 2), yb - 4, hex('#3a3a6a')); if (h(i, 3, 963) < 0.6) { R.linea(x + w - 3, yb - 4, x + w - 3, yb - 1, hex('#0c0c22')); }
    for (let j = 0; j < 2; j++) { const wx = x + 2 + j * 4, wy = yb + 3; if (wx + 1 >= x + w) continue; const on = h(i, j, 964 + Math.floor((t + i * 2.3 + j) / 6)) < 0.55; if (on) { pset(wx, wy, hex('#f8c860')); pset(wx + 1, wy, hex('#f8c860')); pset(wx, wy + 1, hex('#d89a40')); pset(wx + 1, wy + 1, hex('#d89a40')); } }
    x += w + 1; i++; }
  R.recorte(null);
  return pc;
}

// una nube de tres tonos (c: [sombra de abajo, cuerpo, luz, filo]); la recorta R.recorte
function g2_nube(R, cx, cy, w, k, c) {
  const n = 3 + Math.min(4, Math.floor(w / 16)), B = [];
  for (let i = 0; i < n; i++) { const u = i / (n - 1), m = 1 - Math.abs(u - 0.5) * 2; B.push([cx + (u - 0.5) * w * 0.78 + (h(k, i, 81) - 0.5) * 5, cy - 1 - m * (2 + h(k, i, 82) * 3), w * (0.13 + h(k, i, 83) * 0.09), 2 + m * 3 + h(k, i, 84) * 1.5]); }
  const den = (x, y) => { if (y > cy + 1) return false; for (const [bx, by, rx, ry] of B) { const a = (x - bx) / rx, b = (y - by) / ry; if (a * a + b * b < 1) return true; } return false; };
  const x0 = Math.floor(cx - w * 0.62), x1 = Math.ceil(cx + w * 0.62);
  for (let y = Math.floor(cy - 13); y <= cy + 1; y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) if (den(x, y)) R.pset(x, y, !den(x, y + 1) ? c[0] : !den(x, y - 1) ? c[3] : !den(x, y - 2) ? c[2] : c[1]);
}

// EL PLANETA DE TROZOS (cx, cy, radio r): un mundo hecho de once pedazos irregulares de tierras distintas (bosque,
// desierto, mar, hielo, roca roja, pradera…), con volumen (la luz por arriba a la izquierda y la noche por abajo a la
// derecha), juntas oscuras y un borde de atmósfera; los trozos giran despacio y se separan y se juntan (u 0–1: 0
// sueltos, 1 encajados; sin u, respiran despacio) y por las juntas late una luz verde
function g2_planeta(R, cx, cy, r, t, u) {
  const P = g2P, n = 11, S = [], cols = [[hex('#4a8a4a'), hex('#2e6034')], [hex('#d8a860'), hex('#a8783a')], [hex('#3a6ab8'), hex('#24487e')], [hex('#e8eef6'), hex('#a8b8cc')], [hex('#b84a3a'), hex('#7e2e24')], [hex('#8aba5a'), hex('#5a8a3a')], [hex('#8a7a6a'), hex('#5a4e44')], [hex('#3a8a9a'), hex('#24606e')], [hex('#c8b85a'), hex('#988a3a')], [hex('#7a5aa8'), hex('#4e3a74')], [hex('#c87a4a'), hex('#8e5230')]];
  const giro = t * 0.06;
  for (let i = 0; i < n; i++) { const a = h(i, 1, 92) * 6.283 + giro, d = r * Math.sqrt(h(i, 2, 92)) * 0.95; S.push([Math.cos(a) * d, Math.sin(a) * d * 0.9]); }
  const sep = u == null ? 0.9 + Math.sin(t * 0.9) * 0.7 : (1 - u) * 6 + 0.3;
  R.halo(cx, cy, r * 2.1, [hex('#1e2a4a'), hex('#24365a'), hex('#2e4a5a')], 0.9);
  const off = S.map(([sx, sy], k) => { const dl = Math.hypot(sx, sy) || 1, m = sep * (0.6 + 0.4 * Math.sin(t * 1.2 + k * 1.7)); return [sx / dl * m, sy / dl * m]; });
  for (let j = -r - 8; j <= r + 8; j++) for (let i = -r - 8; i <= r + 8; i++) {
    for (let k = 0; k < n; k++) { const px = i - off[k][0], py = j - off[k][1], d = Math.hypot(px, py); if (d > r) continue;
      let best = 1e9, sec = 1e9, bk = -1; for (let q = 0; q < n; q++) { const e = Math.hypot(px - S[q][0], py - S[q][1]) + Math.sin((px + py) * 0.9 + q) * 0.6; if (e < best) { sec = best; best = e; bk = q; } else if (e < sec) sec = e; }
      if (bk !== k) continue;
      const nz = Math.sqrt(Math.max(0, 1 - (d / r) ** 2)), luz = (-px * 0.5 - py * 0.6) / r + nz * 0.62;
      let c = sec - best < 1.1 ? hex('#141828') : cols[k][h(Math.round(px), Math.round(py), 93 + k) < 0.15 ? 1 : 0];
      if (luz > 0.95) c = g2_mez(c, C.blanco, 0.28); else if (luz < 0.35) c = g2_mez(c, P.noche0, Math.min(0.7, (0.35 - luz) * 1.6));
      if (d > r - 1.2) c = g2_mez(c, hex('#8ad0ff'), 0.45);
      R.pset(cx + i, cy + j, c); break; }
  }
  // la luz verde por las juntas, que late
  if (sep > 0.6) for (let k = 0; k < n; k++) { const mx = Math.round(cx + S[k][0] * 0.5 + off[k][0]), my = Math.round(cy + S[k][1] * 0.5 + off[k][1]); if (Math.sin(t * 2 + k) > 0.4 && R.pget(mx, my) === hex('#141828')) R.pset(mx, my, P.verdeX); }
}

// una alfombra de trapo a rayas en perspectiva (de xa a xb atrás en y0, algo más ancha delante en y1): rayas de colores
// por pasadas, la trama a puntos, los flecos de los extremos y la sombra
function g2_alfombraRayas(R, xa, xb, y0, y1) {
  const P = g2P, cols = [hex('#3a4a6a'), hex('#b8a47e'), hex('#7e3a2e'), hex('#b8a47e'), hex('#9a7a3e'), hex('#56664a'), hex('#6a5a4a')];
  for (let y = y0; y <= y1; y++) { const v = (y - y0) / (y1 - y0), x0 = Math.round(xa - v * 10), x1 = Math.round(xb + v * 10);
    for (let x = x0; x <= x1; x++) { const u = (x - x0) / (x1 - x0), banda = Math.floor(u * 15), c = cols[banda % cols.length];
      R.pset(x, y, y === y0 || y === y1 ? g2_mez(c, P.sombra, 0.4) : ((x + y) & 1) ? c : g2_mez(c, P.sombra, 0.18)); }
    for (const fx of [x0 - 1, x0 - 2, x1 + 1, x1 + 2]) if (y & 1) R.pset(fx, y, P.papelS);
    g2_tin(R, x1 + 3, y + 1, P.sombra, 0.3); }
  for (let x = xa - 10; x <= xb + 10; x++) g2_tin(R, x, y1 + 1, P.sombra, 0.45);
}

// una alfombra ovalada de trapo trenzado en el suelo (centro cx, cy; radios rx, ry): anillos de colores con la trenza
// a puntos, el borde oscuro y la sombra
function g2_alfombraTrenzada(R, cx, cy, rx, ry) {
  const P = g2P, cols = [hex('#a83a2e'), hex('#c8923a'), hex('#3a5a8a'), hex('#e2cc9a'), hex('#6a8a4a'), hex('#8a2a26')];
  for (let j = -ry - 1; j <= ry + 1; j++) for (let i = -rx - 1; i <= rx + 1; i++) { const d = Math.hypot(i / rx, j / ry); if (d > 1.04) continue;
    if (d > 1) { g2_tin(R, cx + i, cy + j + 1, P.sombra, 0.4); continue; }
    const anillo = Math.floor(d * 9), c = cols[anillo % cols.length], trenza = ((i + Math.round(j * 2.2) + anillo) & 3) === 0;
    R.pset(cx + i, cy + j, d > 0.96 ? hex('#3a1a14') : trenza ? g2_mez(c, P.sombra, 0.35) : ((i + anillo) & 3) === 2 ? g2_mez(c, C.blanco, 0.15) : c); }
}

// copia del reloj de arena de hm-comun.js (c_relojArena), con la paleta del estudio: tapas y columnas de madera, dos
// bulbos de cristal, la arena que baja, el chorro y el montón que crece; (cx, yb) la base, s escala, u (0–1) cuánta
// arena ha caído (sin u, un bucle de 24 s)
function g2_relojArena(R, cx, yb, s = 1, t = 0, u = null) {
  const { rect, pset } = R, P = g2P, K = C.k; u = u ?? ((t / 24) % 1);
  const H = 20 * s, hw = 5 * s, cap = 2 * s, yt = yb - H, mid = yt + H / 2, gH = H / 2 - cap;
  rect(cx - hw - 2 * s, yt, cx + hw + 2 * s, yt + cap - 1, K); rect(cx - hw - 2 * s + 1, yt + 1, cx + hw + 2 * s - 1, yt + cap - 1, P.nog); rect(cx - hw - 2 * s + 1, yt + 1, cx + hw + 2 * s - 1, yt + 1, P.nogB);
  rect(cx - hw - 2 * s, yb - cap + 1, cx + hw + 2 * s, yb, K); rect(cx - hw - 2 * s + 1, yb - cap + 1, cx + hw + 2 * s - 1, yb - 1, P.nog); rect(cx - hw - 2 * s + 1, yb - cap + 1, cx + hw + 2 * s - 1, yb - cap + 1, P.nogB);
  for (const dx of [-hw - s - 1, hw + s]) { rect(cx + dx, yt + cap, cx + dx + Math.max(0, s - 1), yb - cap, P.nogS); pset(cx + dx, yt + cap + 2, P.nogB); }
  const ancho = (y) => { const v = Math.abs(y + 0.5 - mid) / gH; return Math.max(0.6 * s, (hw - 0.5) * Math.pow(Math.min(1, v), 0.55)); };
  const arriba = (1 - u) * gH * 0.85, abajo = u * gH * 0.85;
  for (let y = yt + cap; y <= yb - cap; y++) { const w = ancho(y), wi = Math.round(w);
    for (let x = cx - wi - 1; x <= cx + wi + 1; x++) {
      const d = Math.abs(x - cx); if (d > wi) { pset(x, y, K); continue; }
      let hay = false;
      if (y < mid) hay = mid - y < arriba + (d / Math.max(1, wi)) * s * 1.2 && u < 1; else hay = (yb - cap - y) < abajo + (1 - d / Math.max(1, wi)) * s * 2 && u > 0;
      if (hay) pset(x, y, d === 0 && y >= mid ? P.arenaL : x < cx ? P.arena : P.arenaS);
      else g2_tin(R, x, y, hex('#d8f0ff'), 0.28); } }
  if (u > 0 && u < 1) for (let y = Math.round(mid); y < yb - cap - abajo - s; y++) if ((y + Math.floor(t * 18)) % 3) pset(cx, y, P.arenaL);
  for (let y = yt + cap + 1; y < mid - 1; y++) if (y % 3 === 0) pset(cx - Math.round(ancho(y)) + 1, y, C.blanco);
}

// copia del reloj de pared de hm-comun.js (c_reloj): aro, esfera con marcas, agujas (h0: la hora al empezar) y el
// segundero rojo a saltos
function g2_relojPared(R, cx, cy, r, t, h0, aro) {
  const { disco, pset, linea } = R, K = C.k;
  disco(cx, cy, r + 1, K); disco(cx, cy, r, aro); disco(cx, cy, r - 1, aro);
  disco(cx, cy, r - 2, K); disco(cx, cy, r - 3, (x, y) => (x + y < cx + cy - r * 0.6 ? C.blanco : hex('#ece6da')));
  for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6, q = r - 5; pset(Math.round(cx + Math.cos(a) * q), Math.round(cy + Math.sin(a) * q), k % 3 ? C.grisS : K); }
  const hora = h0 + t / 3600, am = (hora % 1) * Math.PI * 2 - Math.PI / 2, ah = (hora % 12) / 12 * Math.PI * 2 - Math.PI / 2, as = Math.floor(t) * Math.PI / 30 - Math.PI / 2;
  linea(cx, cy, Math.round(cx + Math.cos(ah) * (r * 0.42)), Math.round(cy + Math.sin(ah) * (r * 0.42)), K);
  linea(cx, cy, Math.round(cx + Math.cos(am) * (r - 5)), Math.round(cy + Math.sin(am) * (r - 5)), K);
  linea(cx, cy, Math.round(cx + Math.cos(as) * (r - 4)), Math.round(cy + Math.sin(as) * (r - 4)), C.rojo);
  pset(cx, cy, g2P.laton);
}

// una cortina de terciopelo recogida (copia de la del estudio de hm-comun.js), con pliegues que se mecen; lado 1: se
// recoge hacia la izquierda; −1, hacia la derecha
function g2_cortina(R, xa, xb, y0, y1, t, lado) {
  const { pset } = R, P = g2P, K = C.k, W = xb - xa, yt = Math.round(y0 + (y1 - y0) * 0.6);
  for (let y = y0; y <= y1; y++) { const v = (y - y0) / (y1 - y0), w = y < yt ? lerp(W, W * 0.45, (y - y0) / (yt - y0)) : lerp(W * 0.45, W * 0.8, (y - yt) / (y1 - yt)), sway = Math.sin(t * 1.1 + v * 2.6) * v * 1.6;
    for (let i = 0; i <= w; i++) { const x = lado > 0 ? xa + i : xb - i, u = i / Math.max(1, w), f = Math.sin(u * Math.PI * 3.2 + sway * 0.9 + v * 0.5);
      const c = (i === Math.floor(w) || (y === y1)) ? K : f > 0.55 ? P.telaL : f > -0.35 ? P.tela : P.telaS; pset(x + Math.round(sway * u), y, c); } }
  const ax = lado > 0 ? xa + Math.round(W * 0.45) : xb - Math.round(W * 0.45);
  const ea = lado > 0 ? xa : ax, eb = lado > 0 ? ax : xb; R.rect(ea, yt - 1, eb, yt, P.laton); R.rect(ea, yt - 1, eb, yt - 1, P.latonL);
}

// el gato que duerme hecho un ovillo (copia del de hm-comun.js; x, y: el suelo, de cara a la izquierda): respira, a veces
// mueve una oreja y la cola
function g2_gato(R, x, y, t) {
  const { pset } = R, K = C.k, G = hex('#6a6a7a'), GS = hex('#44444f'), GL = hex('#9a9ab0'), resp = Math.sin(t * 1.7) > 0 ? 0.5 : 0, oreja = (t % 5) < 0.25 ? 1 : 0;
  const cuerpo = (i, j) => (i / (8.5 + resp)) ** 2 + ((j + 4) / (4.6 + resp)) ** 2 < 1 && j <= -1;
  const cabeza = (i, j) => ((i + 7) / 3.8) ** 2 + ((j + 4) / 3.4) ** 2 < 1 || (j === -8 + oreja && (i === -9 || i === -5)) || (j === -7 && i >= -9 && i <= -4 && i !== -7);
  const den = (i, j) => cuerpo(i, j) || cabeza(i, j);
  for (let j = -11; j <= 0; j++) for (let i = -12; i <= 10; i++) { if (!den(i, j)) continue;
    const borde = !den(i - 1, j) || !den(i + 1, j) || !den(i, j - 1) || (!den(i, j + 1) && j < -1);
    let c = borde ? K : cabeza(i, j) && !cuerpo(i, j) ? (j < -5 ? GL : G) : j < -6 ? GL : j > -3 ? GS : G;
    if (!borde && cuerpo(i, j) && !cabeza(i, j) && (i + 20) % 4 === 0 && j < -2) c = GS;
    pset(x + i, y + j, c); }
  pset(x - 9, y - 4, K); pset(x - 8, y - 4, K); pset(x - 6, y - 4, K); pset(x - 5, y - 4, K); pset(x - 10, y - 2, hex('#e88a9a'));
  const cola = Math.round(Math.sin(t * 1.4) * 1.5);
  for (let i = -4; i <= 8; i++) pset(x + i, y - 1, i < -1 ? (i < -2 ? C.blanco : GL) : GS);
  pset(x - 5, y - 2 - Math.max(0, cola), C.blanco); if (cola > 0) pset(x - 6, y - 3, C.blanco);
}

// vapor que sube de una taza (x, y: la boca), en bocanadas que crecen y se deshacen
function g2_vapor(R, x, y, t, k = 0, alto = 18) {
  for (let i = 0; i < 3; i++) { const u = (t * 0.3 + i / 3 + k * 0.29) % 1, r = 1.2 + u * 3, cx = x + u * alto * 0.35 + Math.sin(u * 6 + k + t * 0.9) * 1.6, cy = y - u * alto;
    for (let yy = Math.floor(cy - r); yy <= cy + r; yy++) for (let xx = Math.floor(cx - r); xx <= cx + r; xx++) { const d = Math.hypot(xx + 0.5 - cx, yy + 0.5 - cy) / r; if (d > 1) continue; if (g2_b4(xx, yy) < (1.05 - u) * (1.2 - d) * 0.8) g2_tin(R, xx, yy, C.blanco, 0.55); } }
}

// una taza de loza (cx, yb la base) con su asa
function g2_taza(R, cx, yb, s = 1) {
  const { rect, pset } = R, K = C.k, w = 4 * s, hh = 6 * s;
  rect(cx - w - 1, yb - hh - 1, cx + w + 1, yb, K); rect(cx - w, yb - hh, cx + w, yb - 1, hex('#e8e0d0')); rect(cx + w - s, yb - hh, cx + w, yb - 1, hex('#b8ac98')); rect(cx - w, yb - hh, cx + w, yb - hh, hex('#5a3a22'));
  rect(cx - w + s, yb - hh + 2 * s, cx + w - s, yb - hh + 3 * s, g2P.calRojo);
  for (let j = 0; j < 4 * s; j++) { pset(cx + w + 2 + Math.round(Math.sin(j / (4 * s) * Math.PI) * 2 * s), yb - hh + s + j, K); }
}

// ENTREGA (calendario/general): suelo 168, libre x 20–284; calendario x 30–150 × y 25–136 (cuadrícula desde (34, 80),
// celdas 16 × 11: el día d en la columna (d + 1) % 7 y la fila ⌊(d + 1) / 7⌋); rotulador colgado en (156, 60); reloj de
// pared (15, 50); balda x 160–206, tabla y 104, reloj de arena (176, 104) a escala 2 (40 px); ventana (cristal)
// 218–264 × 30–110, planeta en (241, 58) radio 13 y el año en (241, 92); radiador 220–262 × 124–146 con el gato encima
function g2_calendarioGeneral(R, t, o) {
  const P = g2P;
  const luz = g2_fijo(R, 'G2_calendario', [[-10, 120, 240, 0.85], [92, 76, 150, 0.55], [240, 70, 70, 0.25]], 0.46, () => g2_calendarioFondo(R));
  const pc = g2_ventanaNoche(R, t, 218, 30, 264, 110, o);
  g2_marcoVentana(R, 218, 30, 264, 110);
  g2_cortina(R, 204, 220, 24, 118, t, 1); g2_cortina(R, 262, 276, 24, 118, t, -1);
  g2_calendario(R, 30, 25, t, o, false);
  g2_rotulador(R, 156, 58, 10, t);
  g2_relojPared(R, 15, 50, 8, t, 10.7, P.laton);
  // la balda: el reloj de arena grande, los libros y la guirnalda
  g2_relojArena(R, 176, 103, 2, t, o.arena ?? null);
  if (o.minutos != null) { R.linea(184, 66, 190, 110, P.papelS); R.rect(181, 110, 201, 118, P.cintaS); R.rect(182, 111, 200, 117, P.cinta); R.numero(String(o.minutos), 191, 117, { centro: true, color: P.calTinta, sombra: false, fina: true }); }
  for (let k = 0; k < 9; k++) { const x = 162 + k * 5 + (k > 4 ? 4 : 0), y = 108 + Math.round(Math.sin((k + 0.5) / 9 * Math.PI) * 4), on = Math.sin(t * 2.3 + k * 1.7) > -0.2; R.pset(x, y, on ? [P.amarL, P.selloL, hex('#8ad0ff'), hex('#a8f0a0')][k % 4] : P.nogS); if (on) g2_resplandor(R, x, y, 3, P.luzL, 0.3); }
  g2_gato(R, 244, 123, t);
  g2_luzZona(R, luz, 0, 0, 319, 179);
  g2_motas(R, t, 20, 200, 60, 165, 14, P.luzL, 4);
  return { encuadre: 'calendario', camara: 'general', suelo: 168, libre: [20, 284], calendario: [30, 25, 150, 136], cuadricula: [34, 80, 16, 11], dia: (d) => [34 + ((d + 1) % 7) * 16 + 8, 80 + Math.floor((d + 1) / 7) * 11 + 5], rotulador: [156, 60], reloj: [176, 103], balda: [160, 206, 104], ventana: [218, 30, 264, 110], planeta: pc, año: [pc[0], pc[1] + 34], radiador: [220, 124, 262, 146] };
}

function g2_calendarioFondo(R) {
  const { rect, pset } = R, P = g2P, K = C.k;
  g2_techo(R);
  g2_ladrillo(R, 0, 12, 319, 148, 5);
  rect(0, 12, 319, 12, P.ladS);
  g2_zocalo(R, 149, 156);
  g2_tarima(R, 157, 179, 160, 60, 6, [hex('#7a4a2a'), hex('#865430'), hex('#704226'), hex('#3a2212'), hex('#b07a44')], 3);
  g2_alfombraTrenzada(R, 150, 170, 104, 8);
  for (let x = 0; x < 320; x++) { g2_tin(R, x, 157, P.sombra, 0.5); g2_tin(R, x, 158, P.sombra, 0.25); }
  // el clavo y el cordel del calendario
  R.linea(90, 18, 50, 25, P.papelS); R.linea(90, 18, 130, 25, P.papelS); pset(90, 18, K); pset(90, 17, P.latonL);
  // la balda con sus escuadras de hierro y los libros (lomos sin letras, con bandas)
  rect(158, 104, 208, 106, P.nog); rect(158, 104, 208, 104, P.nogB); rect(158, 107, 208, 107, P.nogD); for (let x = 158; x <= 210; x++) { g2_tin(R, x, 108, P.sombra, 0.45); g2_tin(R, x, 109, P.sombra, 0.25); }
  for (const ex of [164, 202]) { R.linea(ex, 107, ex, 116, K); R.linea(ex, 116, ex + (ex < 180 ? 7 : -7), 107, K); }
  for (const [x, w, hh, c, inc] of [[192, 4, 22, hex('#2e5a8a'), 0], [196, 3, 19, hex('#8a2a2a'), 0], [199, 4, 21, hex('#3a6a3a'), 0], [203, 3, 16, hex('#c8963a'), 2]]) {
    for (let y = 103 - hh; y <= 103; y++) { const dx = Math.round((103 - y) / hh * inc); rect(x + dx, y, x + dx + w - 1, y, c); pset(x + dx, y, g2_mez(c, C.blanco, 0.3)); if (y === 103 - hh + 3 || y === 103 - 3) rect(x + dx, y, x + dx + w - 1, y, P.latonL); } }
  // la ventana: el marco de fuera, el alféizar y la barra de las cortinas
  rect(214, 26, 268, 114, P.nogS); rect(214, 26, 268, 26, P.nogB); rect(214, 26, 214, 114, P.nogL); rect(268, 26, 268, 114, P.nogD);
  rect(210, 113, 272, 117, P.nog); rect(210, 113, 272, 113, P.nogB); rect(210, 117, 272, 117, P.nogD); for (let x = 210; x <= 272; x++) g2_tin(R, x, 118, P.sombra, 0.5);
  rect(202, 22, 276, 23, P.laton); rect(202, 22, 276, 22, P.latonL); R.disco(202, 22, 2, P.latonS); R.disco(276, 22, 2, P.latonS);
  // el radiador de hierro con sus elementos, la llave y el tubo
  for (let k = 0; k < 9; k++) { const x = 221 + k * 5; rect(x, 126, x + 3, 146, P.radiador); rect(x, 126, x, 146, P.radiadorL); rect(x + 3, 126, x + 3, 146, P.radiadorS); rect(x, 126, x + 3, 126, P.radiadorL); for (let y = 130; y < 144; y += 4) pset(x + 2, y, P.radiadorS); }
  rect(220, 124, 264, 125, P.radiadorS); rect(220, 124, 264, 124, P.radiadorL); rect(220, 146, 264, 147, P.radiadorS);
  rect(266, 140, 270, 142, P.latonS); rect(266, 140, 270, 140, P.latonL); rect(268, 143, 269, 148, P.radiadorS);
  for (let x = 220; x <= 266; x++) g2_tin(R, x, 148, P.sombra, 0.45);
  // un póster pequeño de cine a la izquierda (una máscara y estrellas, sin letras)
  rect(4, 74, 26, 106, K); rect(5, 75, 25, 105, hex('#1e2a3a')); R.disco(15, 86, 5, hex('#8a96a6')); R.disco(15, 86, 4, hex('#b4bec8')); rect(12, 85, 14, 85, K); rect(16, 85, 18, 85, K); R.linea(15, 87, 15, 90, K);
  for (let k = 0; k < 4; k++) pset(7 + k * 5, 99, P.amarL); rect(7, 101, 23, 102, hex('#2e7a3e')); for (let y = 75; y <= 107; y++) g2_tin(R, 27, y, P.sombra, 0.4); for (let x = 5; x <= 27; x++) g2_tin(R, x, 107, P.sombra, 0.4);
  g2_chincheta(R, 15, 76, P.hilo);
}

// el marco de la ventana (junquillos en cruz, el reflejo cálido de la lámpara y el pestillo; copia del estudio)
function g2_marcoVentana(R, x0, y0, x1, y1) {
  const { rect, pset } = R, P = g2P, K = C.k, mx = Math.round((x0 + x1) / 2), my = Math.round(y0 + (y1 - y0) * 0.62);
  rect(x0 - 1, y0 - 1, x1 + 1, y0, K); rect(x0 - 1, y1, x1 + 1, y1 + 1, K); rect(x0 - 1, y0, x0, y1, K); rect(x1, y0, x1 + 1, y1, K);
  rect(x0, my - 1, x1, my + 1, P.nogS); rect(x0, my - 1, x1, my - 1, P.nogL);
  rect(mx - 2, my + 2, mx + 2, my + 3, P.laton); pset(mx - 2, my + 2, P.latonL);
  for (let i = 0; i < 12; i++) { g2_tin(R, x0 + 4 + i, y1 - 6 - i, P.luz, 0.25); g2_tin(R, x0 + 6 + i, y1 - 6 - i, P.luz, 0.15); }
}

// ENTREGA (calendario/dias): suelo 172 (Atom en la mesa, a escala 1), libre x 24–250; página x 12–262 × y 20–157
// (el 12 grande a la derecha de la franja, lejos del año); cuadrícula desde (16, 44) con celdas 35 × 22 (geo.dia(d) da el centro de la celda); rotulador colgado en (270, 52);
// reloj de arena (296, 168) a escala 2; bote de lápices x 262–276; taza (32, 172)
function g2_dias(R, t, o) {
  const P = g2P;
  const luz = g2_fijo(R, 'G2_dias', [[-20, 150, 360, 0.9], [140, 80, 200, 0.4]], 0.36, () => g2_diasFondo(R));
  g2_calendario(R, 12, 20, t, o, true);
  // la esquina de abajo a la derecha de la hoja, que se levanta con la corriente
  const lev = Math.round(2 + Math.max(0, Math.sin(t * 1.5)) * 4);
  for (let q = 0; q < lev; q++) for (let p = 0; p <= q; p++) R.pset(262 - p, 157 - q + p, p === 0 ? P.papelS : g2_mez(P.papelL, P.papelS, 0.3));
  g2_rotulador(R, 270, 52, 16, t, 2);
  g2_relojArena(R, 296, 168, 2, t, o.arena ?? null);
  if (o.minutos != null) { R.rect(276, 170, 300, 179, P.cintaS); R.rect(277, 171, 299, 178, P.cinta); R.numero(String(o.minutos), 288, 178, { centro: true, color: P.calTinta, sombra: false, fina: true }); }
  g2_luzZona(R, luz, 0, 0, 319, 179);
  g2_vapor(R, 34, 163, t, 0, 16);
  g2_motas(R, t, 0, 260, 20, 160, 18, P.luzL, 5);
  return { encuadre: 'calendario', camara: 'dias', suelo: 172, libre: [24, 250], pagina: [12, 20, 262, 157], cuadricula: [16, 44, 35, 22], dia: (d) => [16 + ((d + 1) % 7) * 35 + 17, 44 + Math.floor((d + 1) / 7) * 22 + 11], rotulador: [270, 52], reloj: [296, 168] };
}

function g2_diasFondo(R) {
  const { rect, pset } = R, P = g2P, K = C.k;
  g2_ladrillo(R, 0, 0, 319, 162, 7);
  // la mesa de nogal en perspectiva (canto de atrás en y 162), con vetas, y el canto de luz
  for (let y = 162; y <= 179; y++) for (let x = 0; x < 320; x++) { const v = (y - 162) / 17; let c = h(Math.floor(x / (3 + v * 3)), Math.floor((y - 162) / 2), 94) < 0.25 ? P.nogS : P.nog; if (((x + Math.sin(y * 0.7) * 4 + y * 3) % 23) < 1.2) c = P.nogL; R.pset(x, y, c); }
  rect(0, 162, 319, 162, P.nogB); for (let x = 0; x < 320; x++) g2_tin(R, x, 161, P.sombra, 0.5);
  for (let x = 14; x <= 266; x++) g2_tin(R, x, 163, P.sombra, 0.3);
  // el bote de lápices y la taza
  rect(262, 150, 276, 170, K); rect(263, 151, 275, 169, hex('#3a6a8a')); rect(263, 151, 264, 169, hex('#5a8aaa')); rect(273, 151, 275, 169, hex('#24485e'));
  for (const [x, c, hh] of [[265, P.amar, 14], [268, P.calRojo, 18], [271, hex('#3a8a4a'), 12], [273, P.calTinta, 16]]) { rect(x, 151 - hh, x + 1, 150, c); pset(x, 150 - hh, P.papel); pset(x + 1, 150 - hh, P.lapiz); }
  g2_sombra(R, 270, 171, 9, 1, 0.5);
  g2_taza(R, 34, 172, 2);
  g2_sombra(R, 34, 173, 10, 1, 0.4);
  // un lápiz suelto y una goma en la mesa
  R.linea(60, 176, 92, 172, P.amar); R.linea(60, 177, 92, 173, P.amarS); pset(59, 177, P.papel); pset(58, 177, P.calTinta); rect(92, 171, 94, 173, hex('#e88a9a'));
}

// la esquina de la mesa de nogal del estudio (abajo a la izquierda, x 0–56 × y 146–179) con la lámpara de latón (base
// en (20, 147), pantalla x 12–40 × y 106–122), su cono de luz, papeles, un lápiz y la taza que humea
function g2_mesaLampara(R, t) {
  const { rect, pset, linea, poligono } = R, P = g2P, K = C.k;
  // el cono de luz de la lámpara sobre el tablero (antes que la mesa: lo pinta todo)
  // el tablero en perspectiva y el faldón
  poligono([[0, 146], [50, 146], [58, 154], [0, 154]], P.nog);
  linea(0, 146, 50, 146, P.nogB); linea(50, 146, 58, 154, P.nogL);
  for (let y = 147; y <= 153; y++) for (let x = 0; x <= 56; x++) if (x < 50 + (y - 146) && ((x * 7 + y * 13) % 19 < 2)) pset(x, y, P.nogS);
  rect(0, 155, 57, 164, P.nogS); rect(0, 155, 57, 155, P.nogD); rect(0, 156, 57, 156, P.nogL); rect(57, 155, 57, 164, P.nogD);
  rect(20, 158, 36, 161, P.nog); rect(26, 159, 30, 160, P.laton); pset(26, 159, P.latonL);
  rect(46, 165, 52, 179, P.nogS); rect(46, 165, 46, 179, P.nogL); rect(52, 165, 52, 179, P.nogD); for (let y = 168; y < 179; y += 4) pset(49, y, P.nogD);
  // papeles, un lápiz y la taza
  poligono([[6, 148], [24, 147], [27, 152], [8, 153]], P.papelL); linea(9, 150, 22, 149, P.lapiz); linea(10, 151, 20, 151, P.renglon);
  linea(30, 152, 44, 149, P.amar); pset(44, 149, P.lapiz);
  g2_taza(R, 42, 150, 1); g2_vapor(R, 41, 143, t, 1, 14);
  // la lámpara: base, brazo articulado y pantalla cónica con la bombilla
  rect(14, 145, 26, 148, K); rect(15, 145, 25, 147, P.laton); rect(15, 145, 25, 145, P.latonL);
  linea(20, 145, 16, 128, K); linea(21, 145, 17, 128, P.laton); linea(16, 128, 24, 117, K); linea(17, 128, 25, 117, P.latonL); R.disco(16, 128, 1.5, P.latonS);
  poligono([[14, 106], [30, 104], [40, 120], [12, 122]], K); poligono([[15, 107], [29, 105], [38, 119], [14, 120]], hex('#2e7a4a')); linea(15, 107, 29, 105, hex('#62c482')); linea(14, 120, 38, 119, hex('#1a4a2e'));
  const fl = Math.sin(t * 13) * Math.sin(t * 3.1) > 0.85 ? 0.7 : 1;
  R.disco(26, 121, 3, fl < 1 ? P.luz : P.luzL); g2_resplandor(R, 26, 124, 22, P.luz, 0.35 * fl, 0.8);
}

// la sansevieria en su maceta (cx, yb la base): hojas largas en punta, con sus bandas, que se mecen
function g2_sansevieria(R, cx, yb, t) {
  const { rect, pset } = R, P = g2P, K = C.k;
  const hojas = [[-8, 44, -0.25], [-3, 52, -0.08], [2, 48, 0.05], [7, 40, 0.22], [-12, 32, -0.4], [11, 30, 0.38]];
  hojas.forEach(([dx, L, inc], k) => { const sw = Math.sin(t * 1.1 + k * 1.4) * 1.2;
    for (let j = 0; j < L; j++) { const u = j / L, w = Math.max(0, Math.round(3 * (1 - u ** 1.6))), x = Math.round(cx + dx + inc * j + sw * u * u), y = yb - 16 - j;
      for (let i = -w; i <= w; i++) pset(x + i, y, Math.abs(i) === w ? K : (j + k * 3) % 7 < 2 ? P.hojaL : i < 0 ? P.hoja : P.hojaS);
      if (w >= 2) { pset(x - w + 1, y, P.hojaA); } } });
  for (let j = 0; j < 16; j++) { const w = Math.round(lerp(13, 10, j / 16)); rect(cx - w - 1, yb - 16 + j, cx + w + 1, yb - 16 + j, K); rect(cx - w, yb - 16 + j, cx + w, yb - 16 + j, P.barro); pset(cx - w + 1, yb - 16 + j, P.barroL); rect(cx + w - 2, yb - 16 + j, cx + w, yb - 16 + j, P.barroS); }
  rect(cx - 15, yb - 19, cx + 15, yb - 15, K); rect(cx - 14, yb - 18, cx + 14, yb - 16, P.barro); rect(cx - 14, yb - 18, cx + 14, yb - 18, P.barroL);
}

// la cocina de noche cerrada (o.luz 'noche'), sobre la cocina ya pintada en el búfer: un mapa de luz con la lámpara de
// la mesa, la raya del cuarto del chico y el haz de luna de la ventana; lo demás se hunde, tramado, en un azul hondo
function a_cocinaNocheFijo(R) {
  const B = R.buf, HONDO = hex('#080b1e'), CALIDO = a_P.lampara, LUNA = hex('#9ab4e8');
  for (let y = 0, i = 0; y < 180; y++) for (let x = 0; x < 320; x++, i++) {
    if (x >= 16 && x <= 62 && y >= 36 && y <= 79) continue;   // el cristal de la ventana (se pinta vivo)
    const dl = Math.hypot(x - 158, (y - 122) * 1.05), Ll = Math.max(a_lim(1 - dl / 112), a_lim(1 - Math.hypot(x - 158, (y - 74) * 1.2) / 46) * 0.8), Lc = Ll * Ll;
    const dp = Math.hypot((x - 266) * 0.9, (y - 52) * 1.3), Lp = a_lim(1 - dp / 34) * 0.8;
    // el haz de luna: de la ventana hacia abajo a la derecha (hasta el recuadro del suelo)
    const yy = y - 79, xc = 39 + yy * 0.62, Lm = y > 79 && y < 170 ? a_lim(1 - Math.abs(x - xc) / (22 + yy * 0.12)) * 0.55 : 0;
    const luz = Math.min(1, Lc * 1.25 + Lp + Lm * 0.6), q = 0.82 * (1 - luz) + (x > 272 && y < 48 ? 0.06 : 0);
    const lv = Math.floor(q * 8 + a_umbral(x, y)) / 8; let c = B[i];
    if (lv > 0) c = a_mezcla(c, HONDO, Math.min(0.9, lv));
    if (Lc > 0.05 && a_umbral(x, y) < Lc * 0.9) c = a_mezcla(c, CALIDO, 0.16 * Lc + 0.04);
    else if (Lm > 0.12 && a_umbral(x, y) < Lm * 0.7) c = a_mezcla(c, LUNA, 0.12);
    B[i] = c;
  }
}

// la lluvia de la tormenta (detrás de la máscara y de los montes): trazos sesgados de dos tonos que caen deprisa; ni en
// la barra del año ni en la esquina de Atom
function a_poLluvia(R, t, gen) {
  const L = gen ? 5 : 9, n = gen ? 70 : 46, v = gen ? 230 : 320, c1 = hex('#5a9a70'), c2 = hex('#9ad8a8');
  for (let k = 0; k < n; k++) {
    const p = (t * v * (0.8 + h(k, 1, 971) * 0.4) + h(k, 2, 971) * 260) % 260, y0 = Math.round(p - 40), x0 = Math.round(h(k, 3, 971) * 360 - 20 - p * 0.28);
    for (let j = 0; j < L; j++) { const x = x0 - Math.round(j * 0.28), y = y0 - j; if (y < 16 || y > 179 || x < 0 || x > 319 || (x < 176 && y < 20) || (x > 270 && y < 50)) continue; if (j === 0 || c_vpBy(x, y) < 0.6) R.pset(x, y, j < 2 ? c2 : c1); }
  }
}

// la máscara de cerca de verdad: costuras de chapa (frente y mejillas) con su filo de luz, remaches con su sombra, rayas
// de uso, la mugre en lo bajo, el filo verde de la tormenta en el canto derecho, el fogonazo del relámpago en el metal y
// gotas de lluvia que resbalan dejando su reguero. Solo toca el metal (grises claros), nunca los ojos ni la boca
function a_poMetal(R, t, cx, cy, s, fl, reflejo) {
  const W = 3.6 * s, H = 4.5 * s, d = c_vpDestino(R), VERDE = hex('#4aff80'), BLANCO = hex('#f0fff4'), OSC = hex('#141c18');
  const dentro = (u, v) => v < -0.15 ? u * u + ((v + 0.15) / 0.85) ** 2 < 1 : v < 1 && Math.abs(u) < 1 - (v + 0.15) * 0.38;
  const metal = (c) => { const r = c & 255, g = (c >>> 8) & 255, b = (c >>> 16) & 255, l = r + g + b; return l > 150 && Math.abs(r - g) < 22 && Math.abs(g - b) < 26; };
  const enRef = (u, v) => reflejo && u > -0.7 && u < -0.24 && v > -0.04 && v < 0.42;
  const k = s / 7, ancho = (v) => (v < -0.15 ? Math.sqrt(Math.max(0, 1 - ((v + 0.15) / 0.85) ** 2)) : 1 - (v + 0.15) * 0.38);
  for (let y = Math.max(0, Math.floor(cy - H)); y <= Math.min(179, Math.ceil(cy + H)); y++) for (let x = Math.max(0, Math.floor(cx - W)); x <= Math.min(319, Math.ceil(cx + W)); x++) {
    const i = y * 320 + x; let c = d[i]; if (!metal(c)) continue;
    const u = (x - cx) / W, v = (y - cy) / H; if (!dentro(u, v)) continue;
    const aw = ancho(v), ur = Math.abs(u) / aw, by = c_vpBy(x, y);
    // las costuras de las chapas: la de la frente y las de las mejillas (raya oscura y, debajo o al lado, su filo de luz)
    const sf = Math.abs(v + 0.5) * H, sm = Math.abs(ur - 0.8) * W, sb = Math.abs(v - 0.8) * H;
    if ((sf < 0.6 && ur < 0.9) || (sm < 0.6 && v > -0.12 && v < 0.92) || (sb < 0.6 && Math.abs(u) < 0.5)) c = c_vpMz(c, OSC, 0.55);
    else if ((v + 0.5) * H > 0.6 && (v + 0.5) * H < 1.6 && ur < 0.9) c = c_vpMz(c, BLANCO, 0.22);
    else {
      // el filo verde de la tormenta a la derecha y el canto frío a la izquierda
      if (!dentro(u * 1.06 + (u > 0 ? 0.02 : -0.02), v * 1.03)) c = u > 0 ? c_vpMz(c, VERDE, 0.42) : c_vpMz(c, BLANCO, 0.25);
      // la mugre que baja y se queda en lo bajo, y el grano del metal batido
      else if (v > 0.62 && by < (v - 0.62) * 1.6) c = c_vpMz(c, OSC, 0.2);
      else if (h(x >> 1, y, 981) < 0.07) c = c_vpMz(c, OSC, 0.14);
    }
    if (fl > 0) c = c_vpMz(c, BLANCO, fl * 0.3);
    d[i] = c;
  }
  // las rayas de uso (cortas y sesgadas), fuera del reflejo
  for (let n = 0; n < 9; n++) {
    const u0 = (h(n, 1, 982) - 0.5) * 1.3, v0 = -0.1 + h(n, 2, 982) * 0.9, L = (0.06 + h(n, 3, 982) * 0.12) * W, a = -0.5 + h(n, 4, 982) * 0.4;
    if (enRef(u0, v0)) continue;
    for (let j = 0; j <= L; j++) { const x = Math.round(cx + u0 * W + Math.cos(a) * j), y = Math.round(cy + v0 * H + Math.sin(a) * j); if (x < 0 || x > 319 || y < 0 || y > 179) continue; const i = y * 320 + x; if (metal(d[i]) && dentro((x - cx) / W, (y - cy) / H)) d[i] = c_vpMz(d[i], BLANCO, 0.4); }
  }
  // los remaches: por el borde de arriba, a lo largo de la costura de la frente y por las mejillas
  const RE = [];
  for (let a = 200; a <= 340; a += 20) { const r = a * Math.PI / 180; RE.push([0.86 * Math.cos(r), -0.15 + 0.85 * 0.86 * Math.sin(r)]); }
  for (const u of [-0.6, -0.3, 0.3, 0.6]) RE.push([u, -0.57]);
  for (const v of [0.1, 0.35, 0.62, 0.86]) for (const sx of [-1, 1]) RE.push([sx * 0.9 * (1 - (v + 0.15) * 0.38), v]);
  const rr = Math.max(0, Math.round(k * 0.45));
  for (const [u, v] of RE) {
    if (enRef(u, v)) continue; const x = Math.round(cx + u * W), y = Math.round(cy + v * H); if (x < 1 || x > 318 || y < 1 || y > 178 || !metal(d[y * 320 + x])) continue;
    for (let j = -rr; j <= rr + 1; j++) for (let i = -rr; i <= rr + 1; i++) { const xx = x + i, yy = y + j, q = yy * 320 + xx; if (!metal(d[q]) && !(i > rr || j > rr)) continue;
      d[q] = i > rr || j > rr ? c_vpMz(d[q], OSC, 0.6) : (i + j < 0 || rr === 0) ? BLANCO : c_vpMz(BLANCO, OSC, 0.35); }
  }
  // gotas de lluvia que resbalan por el metal, con su reguero oscuro
  for (let n = 0; n < (s > 10 ? 6 : 4); n++) {
    const u = (h(n, 5, 983) - 0.5) * 1.5, per = 2.6 + h(n, 6, 983) * 2, f = ((t + h(n, 7, 983) * per) % per) / per, v0 = -0.7 + h(n, 8, 983) * 0.5, v1 = v0 + f * 1.2;
    if (enRef(u, v0 + 0.3)) continue;
    for (let y = Math.round(cy + v0 * H); y <= Math.round(cy + v1 * H); y++) { const x = Math.round(cx + u * W + Math.sin(y * 0.3) * 0.6), i = y * 320 + x; if (y < 0 || y > 179 || x < 0 || x > 319 || !metal(d[i]) || !dentro((x - cx) / W, (y - cy) / H)) continue; const fin = y >= Math.round(cy + v1 * H) - (s > 10 ? 1 : 0); d[i] = fin ? BLANCO : c_vpMz(d[i], OSC, 0.18); }
  }
}

// el suelo mojado de la portada, vivo (después de las peanas): el reflejo de color de cada columna encendida, que tiembla,
// y los anillos de las gotas en los charcos; solo en el suelo (no en las peanas)
function a_poSuelo(R, t, PE, E, enc) {
  const d = c_vpDestino(R), pb = c_vpMapa(R).po_peanas, fb = c_vpMapa(R).po_fondo;
  const suelo = (x, y) => x >= 0 && x < 320 && y >= 148 && y < 180 && !(pb && pb[y * 320 + x]) && fb && fb[y * 320 + x];
  PE.forEach(([x0, x1, , yb], i) => { const e = enc[i] ?? 0; if (i > 1 || e <= 0.05) return; const Ec = E[i];
    for (let y = yb + 4; y < 180; y++) { const f = 1 - (y - yb - 4) / 16, dx = Math.round(Math.sin(y * 1.7 + t * 5) * 1.5 + Math.sin(y * 0.6 - t * 2) * 1);
      for (let x = x0 + 8; x <= x1 - 8; x++) { const xx = x + dx, bo = Math.min(1, Math.min(x - x0 - 8, x1 - 8 - x) / 8); if (!suelo(xx, y) || c_vpBy(xx, y) >= e * 0.6 * f * bo) continue; d[y * 320 + xx] = c_vpMz(d[y * 320 + xx], ((x + y) & 3) ? Ec.c : Ec.l, 0.4); } } });
  // los anillos de las gotas: nacen, se abren y se apagan
  for (let n = 0; n < 9; n++) {
    const per = 0.9 + h(n, 1, 984) * 0.6, ciclo = Math.floor((t + h(n, 2, 984) * per) / per), f = ((t + h(n, 2, 984) * per) % per) / per;
    const x = Math.round(8 + h(n, ciclo, 985) * 304), y = Math.round(150 + h(n, ciclo + 7, 985) * 28), r = 1 + f * (3 + (y - 150) * 0.15);
    for (let a = 0; a < 20; a++) { const xx = Math.round(x + Math.cos(a * 0.314) * r), yy = Math.round(y + Math.sin(a * 0.314) * r * 0.32); if (suelo(xx, yy) && c_vpBy(xx, yy) < 1 - f) d[yy * 320 + xx] = c_vpMz(d[yy * 320 + xx], hex('#8ae0a0'), 0.55 * (1 - f)); }
    if (f < 0.15 && suelo(x, y - 1)) d[(y - 1) * 320 + x] = hex('#c8ffd8');
  }
}

// los glifos de cada equipo grabados en el frente de las peanas de los lados (estrella, anillo o rombo: sin letras), que
// se encienden con su color y laten, y la luz de la columna que baña la cara de arriba donde se plantan los pies
const a_GLIFOS = { vengadores: ['..#..', '#####', '.###.', '.#.#.', '#...#'], cuatro: ['.###.', '#...#', '#.#.#', '#...#', '.###.'], xmen: ['..#..', '.#.#.', '#...#', '.#.#.', '..#..'] };

function a_poGlifos(R, t, PE, eq, E, enc) {
  PE.forEach(([x0, x1, yt], i) => {
    const e = enc[i] ?? 0, Ec = E[i], G = a_GLIFOS[eq[i]] ?? a_GLIFOS.vengadores;
    if (e > 0.05) for (let y = yt - 3; y <= yt + 1; y++) for (let x = x0 + 2; x <= x1 - 2; x++) if (c_vpBy(x, y) < e * 0.45) R.pset(x, y, c_vpMz(R.pget(x, y), Ec.l, 0.3));
    if (i > 1) return;
    const lat = 0.75 + 0.25 * Math.sin(t * 2.6 + i * 1.3);
    for (const gx of [x0 + 18, Math.round((x0 + x1) / 2) - 2, x1 - 22]) for (let j = 0; j < 5; j++) for (let q = 0; q < 5; q++) {
      if (G[j][q] !== '#') { if (e > 0.4 && c_vpBy(gx + q, yt + 14 + j) < 0.22 * e * lat) R.pset(gx + q, yt + 14 + j, c_vpMz(R.pget(gx + q, yt + 14 + j), Ec.c, 0.4)); continue; }
      R.pset(gx + q, yt + 14 + j, e < 0.3 ? c_PO.piedraJ : c_vpMz(Ec.d, j === 2 && q === 2 ? Ec.p : Ec.l, Math.min(1, e * lat)));
    }
  });
}

// el papel de la hoja del calendario de cerca: la fibra, la luz que entra por la izquierda y se apaga a la derecha, y
// unas ondas suaves de haber estado enrollado
function a_papelCerca(R, x0, y0, x1, y1) {
  const B = R.buf, P = g2P, osc = g2_mez(P.papelL, P.papelS, 0.55);
  for (let y = y0 + 1; y < y1; y++) for (let x = x0; x < x1; x++) {
    const u = (x - x0) / (x1 - x0), ond = Math.sin(y * 0.11 + Math.sin(x * 0.02) * 1.5), n = h(x, y >> 1, 986);
    let c = B[y * 320 + x];
    if (n < 0.05 || (ond > 0.93 && g2_b4(x, y) < 0.35) || g2_b4(x, y) < u * 0.22) c = g2_mez(c, osc, 0.45);
    else if (n > 0.97 || (ond < -0.95 && g2_b4(x, y) < 0.3)) c = g2_mez(c, hex('#fffdf6'), 0.6);
    B[y * 320 + x] = c;
  }
}

// lo que la familia ha ido apuntando en el calendario de cerca (sin letras: pictogramas y rayas a lápiz) y lo impreso:
// las fases de la luna en su esquina, un pino en el 25, un corazón, una estrella, un regalo, unas notas a lápiz y el
// cerco de una taza en las casillas vacías; nunca en los días libres (los rodeados o tachados)
function a_calDetalle(R, gx, gy, cw, ch, libres, t) {
  const { pset, rect, linea } = R, P = g2P, celda = (d) => { const p = d + 1; return [gx + (p % 7) * cw, gy + Math.floor(p / 7) * ch]; };
  const gris = g2_mez(P.papelL, P.calGris, 0.75), lapiz = P.lapiz ?? hex('#5a5a62');
  // el cerco de la taza en las dos casillas vacías de arriba a la izquierda
  for (let a = 0; a < 64; a++) { const r = 7.5 + Math.sin(a * 0.7) * 0.4, x = Math.round(44 + Math.cos(a * 0.098) * r), y = Math.round(55 + Math.sin(a * 0.098) * r * 0.85); if (h(a, 1, 987) < 0.85) pset(x, y, g2_mez(P.papelL, hex('#a8784a'), 0.45 + (a % 5 === 0 ? 0.2 : 0))); }
  for (let a = 0; a < 20; a++) pset(Math.round(44 + Math.cos(a * 0.31 + 1) * 6), Math.round(55 + Math.sin(a * 0.31 + 1) * 5), g2_mez(P.papelL, hex('#a8784a'), 0.2));
  // las fases de la luna, impresas en la esquina de arriba a la derecha de su casilla
  [[5, 0], [12, 1], [20, 2], [27, 3]].forEach(([d, f]) => { if (libres.includes(d)) return; const [x, y] = celda(d), cx = x + cw - 6, cy = y + 5;
    for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) { if (i * i + j * j > 5) continue; const lleno = f === 0 || (f === 1 && i >= 0) || (f === 3 && i <= 0); pset(cx + i, cy + j, f === 2 ? (i * i + j * j > 2 ? gris : P.papelL) : lleno ? gris : (i * i + j * j > 2 ? gris : P.papelL)); } });
  const dib = {
    // el pino de Navidad en verde con su estrella
    25: (x, y) => { for (let j = 0; j < 8; j++) { const w = Math.floor(j / 2); for (let i = -w; i <= w; i++) pset(x + 26 + i, y + 11 + j, (i + j) % 3 === 0 ? hex('#4a9a5a') : hex('#2e6e3e')); } rect(x + 26, y + 19, x + 26, y + 20, hex('#6a4a2a')); pset(x + 26, y + 10, P.amar); },
    // un corazón a rotulador rosa
    8: (x, y) => { for (const [i, j] of [[0, 0], [1, 0], [3, 0], [4, 0], [-1, 1], [2, 1], [5, 1], [-1, 2], [5, 2], [0, 3], [4, 3], [1, 4], [3, 4], [2, 5]]) pset(x + 24 + i, y + 12 + j, hex('#e05a8a')); },
    // una estrella con rotulador amarillo y su sombra
    12: (x, y) => { for (const [i, j] of [[2, 0], [2, 1], [0, 2], [1, 2], [2, 2], [3, 2], [4, 2], [1, 3], [2, 3], [3, 3], [1, 4], [3, 4], [0, 5], [4, 5]]) { pset(x + 25 + i, y + 13 + j, P.amar); pset(x + 26 + i, y + 14 + j, g2_mez(P.papelL, P.amarS ?? P.amar, 0.4)); } },
    // un regalo con su lazo
    22: (x, y) => { rect(x + 23, y + 14, x + 30, y + 19, hex('#3a7ac8')); rect(x + 26, y + 14, x + 27, y + 19, P.calRojo); rect(x + 23, y + 16, x + 30, y + 16, P.calRojo); pset(x + 25, y + 13, P.calRojo); pset(x + 28, y + 13, P.calRojo); },
    // notas a lápiz (rayas onduladas, sin letras)
    9: (x, y) => { for (let r = 0; r < 3; r++) for (let i = 0; i < 14 - r * 4; i++) pset(x + 18 + i, y + 13 + r * 3 + Math.round(Math.sin(i * 1.3 + r) * 0.6), lapiz); },
    29: (x, y) => { for (let r = 0; r < 2; r++) for (let i = 0; i < 12 - r * 3; i++) pset(x + 18 + i, y + 14 + r * 3 + Math.round(Math.sin(i * 1.1 + r * 2) * 0.6), lapiz); linea(x + 17, y + 20, x + 31, y + 20, g2_mez(lapiz, P.papelL, 0.5)); },
    // una pelota (el chico tiene partido) con sus costuras
    14: (x, y) => { for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (i * i + j * j <= 10) pset(x + 27 + i, y + 16 + j, i * i + j * j > 6 ? lapiz : (i === j || i === -j) ? hex('#c84a3a') : C.blanco); },
  };
  for (const d in dib) if (!libres.includes(+d)) { const [x, y] = celda(+d); dib[d](x, y); }
}

// lo que se ve por la ventana del laboratorio (lo fijo): el cielo tramado, el edificio gótico de piedra del campus con su
// torre de pináculos, el seto y el césped con el paseo; marca el cielo en la máscara F.mask
function g1_dukeCampus(B, F, R) {
  const G = g1_C, x0 = 201, y0 = 52, x1 = 227, y1 = 89;
  g1_degradado(B, y0, 76, [hex('#6a9ad8'), hex('#8ab4e4'), hex('#b8d4ee'), hex('#e0ecf0')], x0, x1);
  for (let y = y0; y <= 76; y++) for (let x = x0; x <= x1; x++) F.mask[y * 320 + x] = 1;
  const pon = (x, y, c) => { if (x >= x0 && x <= x1 && y >= y0 && y <= y1) { B[y * 320 + x] = c; F.mask[y * 320 + x] = 0; } };
  const PI = hex('#b8a888'), PL = hex('#d4c6a4'), PS = hex('#8e7e62'), PD = hex('#5e5242'), VI = hex('#3a4a5a');
  // el ala del edificio: piedra en hiladas irregulares, ventanas en arco apuntado y una cornisa almenada
  for (let y = 64; y <= 80; y++) for (let x = x0; x <= x1; x++) { const fila = (y - 64) >> 1, fx = (x + fila * 3) % 5; pon(x, y, (y - 64) % 2 === 1 && fx === 0 ? PS : h(x, y, 21) > 0.85 ? PL : h(x, y, 22) > 0.9 ? PS : PI); }
  for (let x = x0; x <= x1; x++) { pon(x, 63, PL); if ((x >> 1) % 2 === 0) pon(x, 62, PI); pon(x, 64, PS); }
  for (const wx of [203, 208, 224]) { for (let y = 68; y <= 76; y++) for (let x = wx; x <= wx + 2; x++) pon(x, y, y === 68 && x !== wx + 1 ? PI : VI); pon(wx + 1, 67, VI); pon(wx + 1, 72, PS); }
  // la torre gótica con sus pináculos (detrás de los robles) y su ventanal
  for (let y = 54; y <= 80; y++) for (let x = 213; x <= 220; x++) pon(x, y, x === 213 ? PL : x === 220 ? PS : h(x, y, 23) > 0.85 ? PS : PI);
  for (const px of [212, 216, 221]) for (let j = 0; j < 4; j++) pon(px, 53 - j, j === 3 ? PS : PL);
  pon(216, 49 + 3, PL); for (let y = 58; y <= 66; y++) { pon(216, y, VI); pon(217, y, VI); } pon(216, 57, PS); for (let y = 69; y <= 72; y++) { pon(215, y, VI); pon(218, y, VI); }
  // el seto, el césped a franjas y el paseo de grava
  for (let x = x0; x <= x1; x++) for (let y = 79; y <= 81; y++) pon(x, y, h(x, y, 24) > 0.5 ? hex('#2e5a2a') : hex('#3e6e34'));
  for (let y = 82; y <= y1; y++) for (let x = x0; x <= x1; x++) pon(x, y, ((x + (y >> 1)) >> 2) % 2 ? hex('#5a9a44') : hex('#6aaa4e'));
  for (let y = 85; y <= 88; y++) for (let x = x0; x <= x1; x++) pon(x, y, h(x, y, 25) > 0.7 ? hex('#a89878') : hex('#c8b898'));
  // los troncos de los robles (las copas se mecen en vivo)
  for (const tx of [205, 222]) for (let y = 74; y <= 84; y++) { pon(tx, y, hex('#4a3422')); pon(tx + 1, y, hex('#2e2014')); }
}
