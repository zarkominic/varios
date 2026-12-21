"""Reparto del episodio 58 (Antiguos astronautas: el libro que convirtió a los dioses en extraterrestres) en escenas
(escribe escenas.json). Una fila por escena: (id, cartela, frase_ini, frase_fin, [marcas], [guion visual], ánimo, golpes).
- Canon del 43 y del 45: relato humanizado, ATOM EN ESCENA y 4 PAUSAS «fíjate» (frases 12, 15, 18 y 24).
- Decorados (aa-comun.js): A el hotel de Davos (el primer plano), B el río Quebar, C Palenque, D Nazca, E Núremberg 1561,
  F Aurora 1897, G el cielo de la guerra; H el estudio de las pausas (hm-comun.js), con la maqueta que cuelga sobre la mesa
  y cambia de forma en cada pausa (el hilo visual).
- PRIMER PLANO = la miniatura (regla del 01/12/2026). NADA MORBOSO: el piloto de Aurora no se ve; en la cripta, solo la
  losa. Personas reales solo con hechos, sin caricatura (los gags van con objetos). Sin letras: libros, hojas, periódicos y
  glifos con trazos, nunca texto legible. Los cielos «de sueño» de von Däniken llevan borde de sueño: son su idea, no hechos.
- SIN NÚMEROS EN PANTALLA SALVO EL AÑO (regla del usuario, 17/12/2026).
- ESCENAS DE 3 PÁRRAFOS COMO MUCHO (pendiente del 57: más de 60 s pedía vistas que no había); el cierre lleva 4, el último corto.
- BANDA: Mi menor, 84, instrumentos grabados (clarinete solista, arpa en el punteo y en los arpegios: sin celesta, canon
  desde el 56).
"""
import json, os

D = os.path.dirname(os.path.abspath(__file__))
BANDA = {'tono': 'mi', 'modo': 'menor', 'tempo': 84, 'motivo': [0, 5, 7, 12, 10, 7, 5, 3], 'sampleado': True,
         'biblioteca': 'real', 'paleta': {'solista': 'clarinete', 'punteo': 'arpa', 'metal': 'trompa',
                                          'madera': 'corno_ingles', 'aire': 'flauta', 'color': 'arpa'}}
E = [
 ('aa-gancho', None, 1, 3, ['promesa', 'daniken', 'pregunta'],
  ['A: PRIMER PLANO = la miniatura: el hotel de Davos de noche bajo los Alpes nevados; en la ventana encendida de la oficina, von Däniken (chibi, treintañero, pelo oscuro peinado hacia atrás, americana y corbata) escribe a máquina; sobre las montañas, con borde de sueño, el cielo de su libro: una rueda de fuego, una losa maya con forma de cohete y líneas de desierto; golpe en «astronauts».',
   'A: dentro de la oficina, el escritorio con la máquina de escribir, cuadernos, un globo y libros abiertos con dibujos (sin letras); von Däniken pega en la pared tres dibujos (una rueda, una losa, un colibrí) unidos con hilo rojo; Atom se asoma a mirarlos.',
   'E y F, y H: los tejados de Núremberg al amanecer con esferas en el cielo; corte a un periódico de 1897 con el dibujo de un dirigible (sin letras) que cae sobre una mesa de Texas; corte a Atom en su estudio, bajo la maqueta colgada (una esfera), mirando a cámara con la pregunta en la cara.'],
  'misterio', ['promesa+0.7']),
 ('aa-libro', '1968', 4, 6, ['rosenhugel', 'idea', 'detenido'],
  ['A: el hotel Rosenhügel de día con nieve: el comedor con huéspedes elegantes, un camarero con bandeja; al fondo, una puerta entreabierta y la oficina donde el gerente rellena cuadernos; GAG 1: suena la campanilla de la máquina de escribir y el carro sale disparado.',
   'A: von Däniken en la oficina enseña a Atom un cuaderno abierto (dibujos, sin letras): astronautas que bajan de una nave y gente antigua que se arrodilla (con borde de sueño); corte a un escaparate de librería nevado con pilas del libro (portadas sin letras, una nave dorada) y gente que hace cola.',
   'A: el vestíbulo del hotel de noche: dos policías suizos con capa esperan junto al mostrador; el gerente baja la escalera y les entrega una carpeta de cuentas; corte a una mesa sencilla con una ventana enrejada y un cuaderno a medias (sin barrotes delante de la cara).'],
  'curiosidad', []),
 ('aa-ezequiel', '593', 7, 9, ['quebar', 'blumrich', 'trono'],
  ['B: Babilonia hacia el 593 a. C.: la orilla del río Quebar con juncos, palmeras y casas de adobe de los desterrados; Ezequiel (chibi, barba negra, manto) levanta la vista hacia el norte, donde llega una nube de fuego con cuatro alas y ruedas que brillan, una dentro de otra, con ojos en el borde.',
   'B y H: un despacho de los años setenta en la NASA con planos colgados; Blumrich (chibi, gafas, camisa blanca, corbata fina) dibuja en el tablero una nave con hélices y patas de aterrizaje; GAG 2: Atom echa a rodar un juguete de rueda dentro de rueda y sale en todas direcciones hasta chocar con la pared.',
   'B: la visión entera sobre el río: encima de las ruedas, un trono azul de zafiro y una figura de luz rodeada de un arco iris; Ezequiel cae de rodillas en la orilla; los juncos se doblan con el viento.'],
  'asombro', []),
 ('aa-palenque', '1952', 10, 12, ['ruz', 'cohete', 'fijate'],
  ['C: la selva de Palenque y el Templo de las Inscripciones con su escalinata; dentro, Ruz Lhuillier (chibi, sombrero, camisa caqui) y sus ayudantes bajan con una lámpara por la escalera escondida hasta la cripta; al fondo, la gran losa tallada en penumbra.',
   'C: la cripta de cerca: la losa iluminada por la linterna de Atom, girada de lado; con borde de sueño, las formas se leen como un cohete con su piloto y llamas; GAG 3: la linterna parpadea, Atom le da un golpe y se ilumina su propia cara; golpe en «spaceship».',
   'H: en el estudio, Atom en la pizarra dibuja la losa derecha: Pakal cayendo a unas fauces enormes, el árbol del mundo que sube con un ave en la copa; la maqueta colgada pasa de esfera a cohete y luego se transforma en un arbolito.'],
  'intriga', ['cohete+0.75']),
 ('aa-nazca', None, 13, 15, ['nazca', 'reiche', 'fijate'],
  ['D: el desierto de Nazca desde el aire: líneas rectas que cruzan la llanura hasta el horizonte y el colibrí enorme; una avioneta pasa; corte a von Däniken (chibi, cincuentón, chaqueta de safari) señalando las líneas como una pista.',
   'D: a ras de suelo, al atardecer: Maria Reiche (chibi mayor, pelo gris corto, vestido sencillo) mide una línea con cinta y la barre con escoba; GAG 4: Atom la ayuda a barrer y su línea acaba en una espiral alrededor de sus pies.',
   'H y D: en el estudio, Atom aparta piedras oscuras de una bandeja de arena clara y deja una raya pálida; corte al desierto: gente nazca con estacas y cuerdas traza una figura enorme, y la cámara sube hasta que se ve un mono entero.'],
  'calma', []),
 ('aa-nuremberg', '1561', 16, 18, ['nuremberg', 'glaser', 'fijate'],
  ['E: los tejados y las torres de Núremberg al amanecer; en la plaza, vecinos con ropa del siglo XVI señalan al cielo, donde esferas rojas, azules y negras, cruces y dos tubos largos parecen pelear; después, humo que cae detrás de los tejados.',
   'E: el taller de Glaser (chibi, gorro de imprentero, delantal): talla la plancha de madera, la entinta y sale la hoja con el dibujo de la batalla (sin letras); corte a Basilea: tejados distintos, bolas negras que cruzan delante del sol, y otra hoja que se cuelga a secar.',
   'H y E: en el estudio, Atom alza un cristalito de hielo hexagonal y la luz se abre en un halo; GAG 5: se pone unas gafas de sol y ve tres soles, se cambia de gafas y sigue viendo tres; corte al amanecer de Núremberg con el sol, su halo y dos soles falsos a los lados.'],
  'suspense', []),
 ('aa-aurora', '1897', 19, 21, ['dirigible', 'aurora', 'desayuno'],
  ['F: una pradera de Estados Unidos de noche, con un tren lejano y una granja; en el cielo, un dirigible alargado con un foco potente que barre los campos; un granjero con farol lo mira; luego, una redacción con hojas que se apilan (sin letras).',
   'F: Aurora, un pueblo pequeño de Texas: la calle de tierra, la oficina del telégrafo y el molino del juez; con borde de leyenda, el dirigible baja, choca contra el molino y hay un destello (de lejos, sin nadie dentro a la vista); GAG 6: el molino gira y le arranca a Atom el periódico de las manos.',
   'F: una cocina de 1897 por la mañana: café, pan y el periódico abierto sobre la mesa (el dibujo del dirigible, sin letras); por la ventana, el pueblo medio vacío y las vías del tren que pasan lejos, sin parar.'],
  'aventura', []),
 ('aa-guerra', '1944', 22, 24, ['foo', 'suecia', 'fijate'],
  ['G: la cabina de un caza nocturno sobre el Rin de noche: el piloto y el operador de radar (chibis con casco de cuero) miran por la cúpula; tres bolas de luz naranja siguen al avión; abajo, el río y la niebla.',
   'G: un lago sueco de noche con pinos, una casita y un muelle; una estela de luz cruza el cielo; dos militares suecos con prismáticos apuntan en una libreta; un meteoro se deshace en chispas.',
   'H: en el estudio, GAG 7: una bolita de luz naranja persigue a Atom y resulta ser el reflejo de su reloj; Atom pone en fila cinco dibujos (la hoja de 1561, un dirigible, una bola naranja, un cohete y un platillo) y la maqueta colgada pasa de cohete a platillo.'],
  'epico', []),
 ('aa-cierre', None, 25, 28, ['acuerdas', 'respuesta', 'merito', 'pregunta'],
  ['A: otra vez la oficina del hotel de Davos, ya vacía y con la máquina de escribir tapada; corte a un parque con una cúpula y una pirámide de cristal entre montañas (el parque temático, sin letras); corte a una estantería con el libro de lomo dorado.',
   'B, C y D: tres vistas en fila, cada una con su luz: el trono sobre el río Quebar, la losa de Palenque derecha con el árbol del mundo, el camino de Nazca al atardecer; sobre cada una, como un reflejo, la nave que vimos nosotros, que se desvanece.',
   'C y D: un escultor maya talla la losa en su taller a la luz de antorchas; corte a gente nazca con cuerdas y estacas que termina el colibrí, y uno de ellos se sienta a mirar el desierto.',
   'H: en el estudio, la maqueta colgada es ya un arbolito maya; Atom, apoyado en la mesa, mira a cámara.'],
  'cierre', []),
]
escenas = []
for id_, cartela, a, b, marcas, vis, animo, golpes in E:
    assert len(marcas) == len(vis) == b - a + 1, id_
    assert all(g.split('+')[0] in marcas for g in golpes), (id_, golpes)
    escenas.append({'id': id_, 'estilo': 'pixel', 'cartela': cartela, 'frase_ini': a, 'frase_fin': b,
                    'marcas': marcas, 'guion_visual': vis, 'animo': animo, 'golpes': golpes,
                    'empieza_con': 'cartela ' + cartela if cartela else 'corte desde la escena anterior',
                    'termina_con': '', 'produccion': ''})
assert [e['frase_ini'] for e in escenas][1:] == [e['frase_fin'] + 1 for e in escenas][:-1]
assert escenas[-1]['frase_fin'] == 28
json.dump({'banda': BANDA, 'escenas': escenas, 'lotes': []}, open(f'{D}/escenas.json', 'w'), ensure_ascii=False, indent=1)
print(len(escenas), 'escenas')
