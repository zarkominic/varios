"""Reparto del episodio 52 (Avengers: Doomsday, quién es quién) en escenas (escribe escenas.json).
Una fila por escena: (id, cartela, frase_ini, frase_fin, [marcas], [guion visual], ánimo, golpes).
- Canon del 43 al 51: relato hablado, ATOM EN ESCENA y 5 PAUSAS «fíjate» (frases 6, 11, 18, 22 y 25).
- Regla del 01/12/2026: el PRIMER PLANO enseña lo que promete la miniatura (la máscara de Doom en el centro y los tres
  equipos alrededor).
- Decorados: A la casa de los Rogers (nuevo), B el castillo de Doom (vd-comun.js), C la torre de los Nuevos Vengadores,
  D los reinos (Fin del Tiempo de do-comun.js; Wakanda y Talokan, nuevos), E la Tierra-828 (do-comun.js), F la mansión X
  y los Centinelas (dd-comun.js y nuevo) y G el estudio de las pausas (hm-comun.js).
- DERECHOS: héroes por sus atributos, dibujados por nosotros, sin logos ni imágenes de las películas (como en el 19 y el
  41). Sin filtraciones, salvo la escena tras los créditos del reestreno de Brand New Day (frase 27), aprobada por el
  usuario el 4/12/2026 y contada como «según quienes ya la han visto». Nada de la muerte de Patrick Stewart (decisión del usuario en el 19).
- BANDA: Si bemol mixolidio, 104, instrumentos grabados (trompeta solista), la celesta en los arpegios agudos.
- Los golpes, en la palabra exacta de la voz real: «one» (la promesa), «walks» (Doom baja la escalera) y «X-Men».
"""
import json, os

D = os.path.dirname(os.path.abspath(__file__))
BANDA = {'tono': 'sib', 'modo': 'mixolidio', 'tempo': 104, 'motivo': [0, 4, 7, 9, 10, 9, 7, 12], 'sampleado': True,
         'biblioteca': 'real', 'paleta': {'solista': 'trompeta', 'metal': 'trompa', 'madera': 'clarinete', 'aire': 'flauta'}}
E = [
 ('qe-gancho', None, 1, 3, ['promesa', 'jardin', 'chico'],
  ['PRIMER PLANO = la miniatura: la máscara de Doom en el centro, con su capa verde, y alrededor los tres equipos por sus atributos (el escudo de estrellas y el martillo; el «4» y el hombre de piedra; las gafas de rayos y la capa de Magneto), que se van encendiendo uno a uno.',
   'A: la casa de campo al atardecer; el chico en el columpio; un destello en el jardín y cuatro siluetas (una de piedra naranja); el más alto tiende la mano a un hombre de barba en el porche; el chico mira a su padre con la boca abierta.',
   'A y G: gag del timbre: Atom llama a la puerta con un ramo de flores, la puerta se abre y detrás aparecen treinta héroes de golpe; Atom se esconde detrás del columpio y saca una libreta para apuntar quién es quién.'],
  'epico', ['promesa+3.38']),
 ('qe-doom', None, 4, 5, ['doom', 'escalera'],
  ['B: el castillo de Latveria sobre la ciudad, de noche y con niebla verde; dentro, el trono vacío; una fila de sillas de director con nombres (sin letras legibles) y en la última, la capa verde.',
   'B: recuerdos en marco verde (una mano junto a un niño, una voz en un búnker, unos ojos que se abren entre piedras); Doom baja la escalera de piedra entre brujas enmascaradas; un martillo de luz se para ante dos dedos de metal; plano cerrado de los ojos tras la máscara.'],
  'suspense', ['escalera+18.02']),
 ('qe-caras', None, 6, 6, ['fijate1'],
  ['PAUSA: el castillo congelado; Atom (al doble) ante un cerebro de dibujo con un cronómetro que marca 0,2 s; una cara se va tapando hasta dejar solo los ojos y el cerebro aún se ilumina; gag: Atom intenta parar con dos dedos, como Doom, un martillo de juguete que cae de una estantería, y el martillo lo aplasta como un sello.'],
  'suspense', []),
 ('qe-steve', None, 7, 8, ['steve', 'thor'],
  ['A: dentro de la casa, de noche: el hombre y la mujer discuten en voz baja en la cocina; en la pared, una foto antigua de un baile; arriba, la puerta del chico entornada; un escudo de estrellas envuelto en una manta en el desván.',
   'A y C: un recuerdo: Thor con una niña de la mano en una aldea nórdica junto al mar; luego Thor se levanta rodeado de rayos dorados; en el jardín de los Rogers, el hombre de barba levanta un martillo y el cielo se enciende.'],
  'aventura', []),
 ('qe-sam', None, 9, 10, ['sam', 'antman'],
  ['C y F: Sam con el escudo y alas a su lado (Torres) frente a la mansión X; una pelea en el jardín, Sam agarra a uno con gafas de rayos (sin violencia: un forcejeo); Shang-Chi con diez anillos de luz que laten como una señal.',
   'C: un hombre del tamaño de una hormiga que crece de golpe junto a su hija con su propio traje; a su lado una arquera con flechas moradas; una chica con puños de luz que llama a la puerta de la arquera.'],
  'aventura', []),
 ('qe-hormiga', None, 11, 11, ['fijate2'],
  ['PAUSA: Atom (al doble) ante una lámina con un cubo pequeño y uno grande (área y volumen) y un retrato de Galileo con su libro de 1638; una fila de hormigas con hojas enormes por un sendero; gag: Atom, encogido al tamaño de una hormiga, intenta levantar una vaca, y al final es la vaca la que lo levanta a él con la lengua.'],
  'aventura', []),
 ('qe-reinos', None, 12, 13, ['loki', 'wakanda'],
  ['D: el Fin del Tiempo: un trono solo en el vacío y un hombre con cuernos dorados que sostiene ramas de luz que se retuercen como un árbol; la cámara se aleja y el árbol crece hasta llenar la pantalla.',
   'D: Wakanda entre montañas verdes; una joven con el traje de pantera en una playa al atardecer; un guerrero de las montañas con su bastón; del mar sale un rey con alas en los tobillos y los dos se dan la mano sobre la arena.'],
  'calma', []),
 ('qe-torre', None, 14, 15, ['abrazo', 'mesa'],
  ['C: el vestíbulo de la torre de cristal; el hombre de barba entra y un hombre con brazo de metal se le echa al cuello en un abrazo; detrás, una joven rubia con chaleco negro mira con los brazos cruzados.',
   'C: la mesa larga de la torre: un grandullón con traje rojo y estrella que gesticula contando batallitas, uno con escudo rayado, una figura que atraviesa la pared y, apartado, un hombre rubio con una sombra que le crece detrás; gag: Atom se sienta al lado del rubio, la luz se apaga un instante y Atom aparece debajo de la mesa.'],
  'curiosidad', []),
 ('qe-fantasticos', None, 16, 17, ['reed', 'sue'],
  ['E: la Nueva York retrofuturista: coches con aletas, monorraíl, un robot que barre un porche; un gigante morado se aleja en el cielo; el hombre elástico se estira hasta el jardín de los Rogers; un recuerdo en cómic: dos estudiantes en un laboratorio que acaban de espaldas.',
   'E: un chico en llamas que da una voltereta, el hombre de piedra que acaricia a un perro, y una mujer que entra en el cuarto de su hijo: el niño juega en la alfombra junto a una silueta de capa verde de espaldas (sin cara).'],
  'asombro', []),
 ('qe-invisible', None, 18, 18, ['fijate3'],
  ['PAUSA: Atom (al doble) ante unos anillos concéntricos sembrados de piezas de cobre; las ondas (líneas onduladas) rodean un cilindro como el agua una piedra y se juntan detrás; gag: Atom se pone una capa de anillos de cobre y presume de invisible, pero solo le desaparecen los zapatos.'],
  'asombro', []),
 ('qe-xmen', None, 19, 21, ['ciclope', 'xavier', 'magneto'],
  ['F: la mansión X al atardecer; un hombre con gafas de rayos levanta el brazo y grita, y alrededor se forma un círculo de héroes frente a los Centinelas gigantes; un cartel con «2000» en una pared que se va llenando de años.',
   'F: un aula de la escuela con pupitres; un hombre calvo en silla de ruedas sonríe a sus alumnos; un póster en la pared con su silueta; la luz entra por la ventana.',
   'F: en el campo de batalla, el hombre calvo y un anciano con capa y casco morado espalda con espalda contra los Centinelas; luego, en calma, los dos viejos amigos frente a un tablero de ajedrez.'],
  'epico', ['ciclope+3.26']),
 ('qe-rana', None, 22, 22, ['fijate4'],
  ['PAUSA: Atom (al doble) ante el gran imán de laboratorio de 1997 (un cilindro con un agujero); una rana flota tranquila dentro; una gota de agua con flechitas que la empujan; gag: Atom se mete en el imán con la rana, los dos flotan y Atom da vueltas como una peonza mientras la rana lo mira aburrida.'],
  'epico', []),
 ('qe-mutantes', None, 23, 24, ['gambito', 'maquillaje'],
  ['F: un científico de pelo azul con gafas que se asoma por una puerta; un hombre con gabardina lanza una carta que brilla rosa; un letrero de chiste con letras revueltas (sin texto legible) que se endereza.',
   'F: la sala de maquillaje del rodaje: un reloj en la pared que da vueltas y un hombre azul con cola al que pintan tatuajes uno a uno; el reloj se acelera y hoy apenas da media vuelta; una mujer azul en la silla de al lado que mira el reloj con nostalgia; gag: Atom se sienta en la silla, el reloj da cinco vueltas y sale con un solo tatuaje pintado en la frente.'],
  'ternura', []),
 ('qe-teleporte', None, 25, 25, ['fijate5'],
  ['PAUSA: Atom (al doble) ante una estación entre montañas del Tíbet que lanza un haz de luz a un satélite; una partícula se apaga en tierra y una igual se enciende arriba (un hilo de información entre las dos); gag: Atom se teletransporta, aparece una copia exacta al otro lado, el Atom original se deshace en una nubecita y la copia se encoge de hombros.'],
  'curiosidad', []),
 ('qe-dudas', None, 26, 28, ['hulk', 'strange', 'lobezno'],
  ['C y G: Atom con una lupa recorre una tira de fotogramas; en uno, una luz verde en un búnker vacío; en otro, unas ruinas de piedra con una mano roja que asoma; sobre los dos, un sello: «?».',
   'C y G: el último fotograma de la tira, de cerca: una casa de piedra con una gran ventana redonda (la del Doctor Strange) que se llena de luz verde; Atom aparta la lupa y le pega encima su etiqueta de «según quienes la han visto».',
   'G: un tablón de corcho con dos siluetas tapadas por cartulinas (garras amarillas y un traje rojo con dos espadas asoman por los bordes); Atom les pega una etiqueta de «sin confirmar» y aparta con la mano un montón de papelitos de rumores a la papelera.'],
  'intriga', []),
 ('qe-cierre', None, 29, 31, ['fechas', 'chico', 'comentarios'],
  ['G: un calendario de diciembre con tres círculos (16, 17 y 18) y un reloj de arena con unas dos horas y media; al fondo, un planeta hecho de trozos con «2027».',
   'A: vuelta al jardín: el chico en el columpio al anochecer; su padre sale al porche y se sienta a su lado; dentro de la casa, en la ventana, las siluetas de los héroes esperan.',
   'A y G: Atom mira a cámara junto al columpio, con la libreta de quién es quién llena, y señala los comentarios; la máscara de Doom se refleja un instante en la ventana.'],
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
assert escenas[-1]['frase_fin'] == 31
json.dump({'banda': BANDA, 'escenas': escenas, 'lotes': []}, open(f'{D}/escenas.json', 'w'), ensure_ascii=False, indent=1)
print(len(escenas), 'escenas')
