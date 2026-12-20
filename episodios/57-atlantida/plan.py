"""Reparto del episodio 57 (La Atlántida: los misterios de la isla que se hundió en una noche) en escenas
(escribe escenas.json). Una fila por escena: (id, cartela, frase_ini, frase_fin, [marcas], [guion visual], ánimo, golpes).
- Canon del 43 y del 45: relato humanizado, ATOM EN ESCENA y 4 PAUSAS «fíjate» (frases 8, 11, 18 y 22).
- Decorados (at-comun.js): A la ciudad de los anillos (el primer plano), B la Atenas de Platón, C el fondo del mar de
  Gela, D el gabinete de Kircher, E Uppsala, F Bimini, G el Triángulo, H el Ojo del Sahara, I Santorini y Akrotiri; J el
  estudio de las pausas (hm-comun.js), con la maqueta de la ciudad en una pecera (el hilo visual).
- PRIMER PLANO = la miniatura (regla del 01/12/2026). NADA MORBOSO: el hundimiento, de lejos y sin gente en el agua; en
  Akrotiri, la ciudad vacía (la gente se fue a tiempo). Personas reales solo con hechos, sin caricatura (los gags van con
  objetos). Sin letras: los papiros, los libros y el mapa de Kircher van con trazos y dibujos, nunca texto legible.
- SIN NÚMEROS EN PANTALLA SALVO EL AÑO (regla del usuario, 17/12/2026): ni los nueve mil años, ni los cuarenta
  kilómetros, ni el número de lingotes en un cartel.
- BANDA: Do dórico, 78, instrumentos grabados (chelo solista, arpa en el punteo y en los arpegios: sin celesta, canon
  desde el 56).
"""
import json, os

D = os.path.dirname(os.path.abspath(__file__))
BANDA = {'tono': 'do', 'modo': 'dorico', 'tempo': 78, 'motivo': [0, 3, 7, 9, 10, 9, 5, 3], 'sampleado': True,
         'biblioteca': 'real', 'paleta': {'solista': 'chelo', 'punteo': 'arpa', 'metal': 'trompa', 'madera': 'oboe',
                                          'aire': 'flauta', 'color': 'arpa'}}
E = [
 ('af-gancho', None, 1, 4, ['promesa', 'atenas', 'encontrada', 'pregunta'],
  ['A: PRIMER PLANO = la miniatura: la ciudad de los anillos de agua y tierra al atardecer, vista desde lo alto: puentes, barcos en los canales, el templo de Poseidón en el centro con su brillo rojizo; en el horizonte se levanta la primera ola enorme; golpe en «upside down».',
   'B: un patio de la Academia en Atenas con olivos y columnas; Platón (chibi mayor, barba blanca, túnica clara) escribe en un rollo sentado en un banco de piedra; Atom se asoma por encima de su hombro; en el rollo, trazos y el dibujo de unos anillos.',
   'J: en el estudio de Atom, un globo terráqueo gira y en él se encienden cuatro puntos (Suecia, las Bahamas, el Sahara, una isla griega); en la mesa, la maqueta de la ciudad de los anillos dentro de una pecera; GAG 7: la maqueta baja un poco en el agua.',
   'A y J: la ciudad de los anillos de noche, con una luz en el templo; corte a Atom junto a la pecera, mirando a cámara con la pregunta en la cara.'],
  'misterio', ['promesa+1']),
 ('af-ciudad', '360', 5, 8, ['solon', 'anillos', 'reyes', 'fijate'],
  ['B y A: un templo egipcio con sacerdotes de cabeza rapada que le enseñan a Solón (chibi, barba gris) un rollo con un mapa de anillos; corte a un mapa antiguo con las columnas de Hércules a ambos lados de un estrecho y una isla enorme más allá.',
   'A: la ciudad de cerca: los tres anillos de agua y dos de tierra, un barco que pasa por un túnel bajo un puente, tres murallas que brillan de bronce, de estaño y la última de oricalco, con una luz roja que destella como el fuego, y en el centro el templo de Poseidón, de plata y oro.',
   'A y B: en el templo, los reyes (diez figuras con mantos azules) rodean un toro con palos y lazos, sin armas de hierro; corte a la flota de la ciudad que zarpa hacia Atenas; corte a Platón: GAG 1, moja la pluma, va a escribir y se le rompe la punta.',
   'J: Atom en su estudio pone en la pizarra una fila de dibujos (una ciudad, un barco, un hacha de bronce) y los tacha antes de una raya que marca «muy, muy atrás»; luego pone una isla enorme en el océano de un globo y no cabe; la maqueta de la pecera baja un poco más.'],
  'asombro', []),
 ('af-oricalco', '2015', 9, 11, ['gela', 'imagina', 'fijate'],
  ['C: el fondo arenoso del mar frente a Gela, en Sicilia: los restos de madera de un barco antiguo y, en la arena, lingotes alargados de un metal rojizo; dos buzos chibi con linternas los descubren entre burbujas.',
   'C: un buzo sube un lingote hacia la superficie y el sol lo hace brillar; arriba, en la barca, la gente se asoma; un pez curioso sigue el lingote.',
   'J: Atom en su estudio con un lingote rojizo: GAG 2, le acerca un imán y no pasa nada; se lo acerca a su propia cabeza y se le pega; en la pizarra, un trozo de cobre y uno de cinc se funden en un crisol en un lingote dorado.'],
  'intriga', []),
 ('af-mapa', '1665', 12, 14, ['kircher', 'reves', 'rudbeck'],
  ['D: el gabinete de Kircher en Roma: estanterías con fósiles, imanes, globos, astrolabios y una máquina de engranajes; Kircher (chibi, sotana negra de jesuita, gorro) dibuja en la mesa un gran mapa con una isla enorme entre dos continentes.',
   'D: el mapa en la mesa con el norte abajo (la isla y las costas sin letras); GAG 3: Atom gira el mapa para leerlo y, al girarlo, se le caen al suelo un tintero, un compás y un fósil.',
   'E: Uppsala en 1679: la catedral de ladrillo con sus agujas, una colina con túmulos de hierba; Rudbeck (chibi, peluca larga y casaca) mide con sus ayudantes; GAG 4: la cinta de medir no se acaba nunca; al fondo, el resplandor de un incendio lejano en el cielo de la ciudad (de lejos, sin gente).'],
  'aventura', []),
 ('af-cayce', '1968', 15, 18, ['cayce', 'bimini', 'imagina', 'fijate'],
  ['J y F: una habitación de los años cuarenta: Edgar Cayce (chibi, traje y gafas redondas) tumbado en un diván con los ojos cerrados y una taquígrafa que apunta; sobre él, como un sueño, un mapa del Caribe con una isla que se enciende cerca de Florida.',
   'F: el mar turquesa de Bimini en 1968: una barca, buzos que se lanzan; bajo el agua, la hilera de bloques de piedra casi rectangulares que parece una carretera; golpe en «come true».',
   'F: bajo el agua, Atom nada sobre la hilera de bloques que se pierde a lo lejos, con peces, rayos de sol y arena.',
   'J: Atom en su estudio: GAG 5, dormido sobre la mesa, un despertador suena y se despierta con un papel pegado a la cara; en la pizarra, una losa de arena que se cementa y con el tiempo se agrieta en bloques casi rectangulares; el mar se lleva la arena de debajo y los bloques se asientan en hilera, como baldosas.'],
  'suspense', ['bimini+0.6']),
 ('af-cristales', '1974', 19, 20, ['cristales', 'triangulo'],
  ['G: bajo el mar, un cristal enorme y facetado que brilla en el fondo junto a unas columnas caídas (la leyenda, con un borde de sueño); un rayo de sol baja hasta él.',
   'G: el mar de noche entre Florida, Bermudas y Puerto Rico (un triángulo de luces de faro, sin letras); un barco pasa tranquilo; GAG 6: la brújula de Atom gira sin parar hasta que sale volando de su mano; corte a un mapa con muchos barcos en otros mares igual de transitados.'],
  'misterio', []),
 ('af-sahara', '2026', 21, 22, ['richat', 'fijate'],
  ['H: el desierto de Mauritania visto desde el espacio: los anillos de roca casi perfectos; un satélite pasa; corte a una pantalla de móvil con un vídeo del Ojo (sin texto) que suma corazones.',
   'J y H: Atom en su estudio corta una cebolla por la mitad y enseña sus anillos; corte al desierto: una cúpula de roca sube del suelo y el viento y el agua la van gastando capa a capa hasta dejar los anillos.'],
  'asombro', []),
 ('af-santorini', '1967', 23, 25, ['santorini', 'akrotiri', 'historiadores'],
  ['I: Santorini hace unos tres mil seiscientos años: la isla en anillo alrededor de su mar interior, y el volcán del centro que estalla y se hunde en el mar con una columna enorme de ceniza (de lejos); barcos que se alejan a tiempo.',
   'I: Akrotiri en 1967: Marinatos (chibi, sombrero y camisa de trabajo) y sus excavadores sacan a la luz casas de dos y tres pisos bajo la ceniza; un fresco de barcos, delfines y golondrinas aparece en una pared; las calles, vacías.',
   'I y B: un barco egipcio que llega a un puerto con un rollo; corte a la Academia: Platón escuchando a un viajero; en el rollo, la isla en anillo se transforma en la ciudad de los anillos.'],
  'epico', []),
 ('af-cierre', None, 26, 28, ['acuerdas', 'respuesta', 'pregunta'],
  ['B y A: otra vez Platón en su patio de Atenas, escribiendo; en el rollo, una Atenas antigua y pequeña vence a un imperio enorme y soberbio; corte a la ciudad de los anillos de lejos, cubierta por la ola en la noche (el mar se traga a las dos).',
   'J: en el estudio, sobre la mesa, Atom coloca en fila un lingote, un trozo de roca de playa, una piedra del desierto y una vasija de Akrotiri, junto a la pecera; la maqueta de la ciudad ya está entera bajo el agua.',
   'J: GAG 7: un pececito nada por el templo de la maqueta en la pecera; Atom, apoyado en la pecera, mira a cámara.'],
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
