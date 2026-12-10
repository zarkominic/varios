"""Reparto del episodio 53 (Alejandro Magno: la vida entera del rey cuyo cuerpo desapareció) en escenas (escribe
escenas.json). Una fila por escena: (id, cartela, frase_ini, frase_fin, [marcas], [guion visual], ánimo, golpes).
- Canon del 43 y del 45: relato a lo Farid humanizado, ATOM EN ESCENA y 5 PAUSAS «fíjate» (frases 7, 17, 21, 30 y 35).
- Decorados (am-comun.js): A Macedonia, B el mapa de la ruta (el ancla), C Asia Menor, D la costa y Egipto,
  E Mesopotamia, F hacia la India, G el carro y la tumba, H Alejandría hoy; I el estudio de las pausas (hm-comun.js).
- PRIMER PLANO = la miniatura (regla del 01/12/2026). La violencia nunca se ve: las batallas, con fichas en el mapa; las
  muertes se cuentan de lejos o fuera de plano. Nada morboso: el sarcófago siempre cerrado. Sin letras.
- Fallo 9 (apoyo, profundidad y escala, desde el 53): pies y ruedas en el suelo con su sombra, más cerca = más abajo,
  nada encima de nada; el carro de oro y los elefantes, a su escala (al menos el doble de un chibi).
- BANDA: Mi dórico, 96, instrumentos grabados (oboe solista), la celesta en los arpegios agudos.
"""
import json, os

D = os.path.dirname(os.path.abspath(__file__))
BANDA = {'tono': 'mi', 'modo': 'dorico', 'tempo': 96, 'motivo': [0, 7, 9, 7, 10, 9, 7, 0], 'sampleado': True,
         'biblioteca': 'real', 'paleta': {'solista': 'oboe', 'metal': 'trompa', 'madera': 'fagot', 'aire': 'flauta'}}
E = [
 ('am-gancho', None, 1, 3, ['promesa', 'paseas', 'calliope'],
  ['H: PRIMER PLANO = la miniatura: el parque de Shallalat arriba, con palmeras, un banco y niños jugando; debajo, en corte, la excavación de diez metros con su escalera y los cimientos enormes de caliza iluminados por un farol; golpe en «parque».',
   'H: Alejandría de hoy, la calle con coches y palmeras junto a la verja del parque; la cámara baja por la excavación hasta los cimientos y el túnel medio inundado, con el polvo flotando en la luz del farol.',
   'H y G: la arqueóloga (chibi, sombrero de ala y farol) junto a los cimientos mira el hueco del centro; detrás, como un recuerdo dorado, el carro de oro que se desvanece en arena.'],
  'misterio', ['promesa+2']),
 ('am-aviso', None, 4, 4, ['primero'],
  ['I y B: Atom en su estudio despliega el gran mapa de Grecia a la India sobre la mesa y pone una ficha con una corona en Macedonia; con la otra mano deja en la esquina una ficha pequeña con un sol de Egipto («guárdate a Ptolomeo»).'],
  'misterio', []),
 ('am-pela', '356', 5, 7, ['nace', 'llanura', 'fijate'],
  ['A: Pela en verano: el palacio entre montañas y caballos; Olimpia junto a la cuna con un escudo pequeño con un león; Filipo se va a caballo a lo lejos.',
   'A: la llanura junto al palacio: Filipo y un comerciante con el caballo negro, que se encabrita y no deja que nadie lo monte; el niño Alejandro le gira la cabeza hacia el sol, la sombra queda detrás y él sube; gag de la sombra: Atom se asusta de la suya y se gira hacia el sol.',
   'I: PAUSA: Atom en el estudio con un caballito de madera y una lámpara: dibuja en la pizarra el ojo lateral y el ancho campo de visión; mueve la lámpara y la sombra del caballito salta; la lámpara de frente y la sombra desaparece.'],
  'curiosidad', []),
 ('am-mieza', '343', 8, 9, ['trece', 'banquete'],
  ['A: Mieza: el santuario entre bosques y cuevas; Aristóteles con un rollo y una planta; los chicos alrededor, Hefestión al lado de Alejandro; gag de la almohada: Atom intenta dormir sobre un rollo enorme que se le desenrolla.',
   'A: la sala del banquete con lámparas y divanes; la copa vuela (sin golpe a nadie, cae al suelo); Filipo se levanta, tropieza con el diván y cae sentado; después, de noche, tres jóvenes se van a caballo por un camino (el destierro), uno con un sol en el escudo (Ptolomeo).'],
  'curiosidad', []),
 ('am-rey', '336', 10, 12, ['egas', 'diogenes', 'estrecho'],
  ['A: el teatro de Egas lleno, visto desde lejos y desde arriba; un revuelo en la entrada y la gente que se levanta (nada se ve); luego Alejandro con veinte años, solo en las gradas vacías al atardecer.',
   'B y C: en el mapa, Atom aparta una ficha de Tebas con un suspiro y las fichas de Grecia se ponen en fila; Corinto: Diógenes tumbado al sol junto a su tinaja, Alejandro le hace sombra; gag del reloj de sol: Atom tapa el reloj y la sombra se para.',
   'C: los barcos cruzan el estrecho al amanecer; la lanza se clava en la arena de la playa; las ruinas de Troya en la colina, con dos túmulos y dos coronas.'],
  'epico', []),
 ('am-gordio', '333', 13, 15, ['gordio', 'iso', 'sisigambis'],
  ['C: Gordio: el templo con el carro antiguo y el nudo enorme; Alejandro lo mira, la espada brilla y el nudo se abre; gag del nudo: Atom se enreda con los cordones y acaba con unas tijeras.',
   'B: en el mapa, Iso: las fichas de los dos ejércitos (la de Darío, mucho más grande) se acercan; la ficha de Darío da la vuelta y se aleja deprisa, dejando un arco y un manto pequeñitos; gag de las fichas: a Atom se le cae una ficha de la mesa.',
   'C: la tienda real persa con alfombras y lámparas; Sisigambis se arrodilla ante Hefestión (el más alto) a la mañana siguiente; Alejandro la levanta con las dos manos.'],
  'aventura', []),
 ('am-tiro', '332', 16, 17, ['tiro', 'fijate'],
  ['D: Tiro en su isla con murallas que salen del mar; los hombres echan piedras desde la orilla y el dique avanza día tras día (el sol y la luna cruzan el cielo); flechas que caen al agua, de lejos; al final, los barcos con un ariete junto a la muralla del sur y la bandera que cambia.',
   'I y D: PAUSA: Atom en el estudio con una bandeja de arena y agua: pone una piedra y la arena se acumula detrás; fundido a Tiro hoy, una península con casas sobre el antiguo dique.'],
  'asombro', []),
 ('am-egipto', None, 18, 19, ['egipto', 'siwa'],
  ['D: la costa de Egipto con el puerto natural; Alejandro marca las calles con harina de cebada; bajan cientos de pájaros y se comen el plano; gag de la harina: Atom con el saco vacío.',
   'D: la caravana entre dunas, las cantimploras vacías; una nube y la lluvia; el oasis de Siwa con palmeras y el templo; Alejandro sale del templo mirando al suelo, pensativo.'],
  'asombro', []),
 ('am-luna', '331', 20, 22, ['luna', 'fijate', 'gaugamela'],
  ['E: el campamento de noche junto al río Tigris recién cruzado; la luna se oscurece y se vuelve roja; los soldados miran al cielo; golpe en «roja».',
   'I y E: PAUSA: Atom en el estudio con una tablilla de barro en las manos; fundido a la terraza de Babilonia donde un astrónomo apunta en su tablilla mirando la luna; la luna se tiñe y la tablilla se llena de marcas (garabatos que no se leen).',
   'B y E: en el mapa, la ficha de Darío huye otra vez y las ciudades se encienden una a una; luego, un camino del desierto al amanecer: Alejandro de pie con el manto en las manos junto a un carro volcado, de espaldas (no se ve el cuerpo).'],
  'intriga', ['luna+3']),
 ('am-oriente', '328', 23, 24, ['samarcanda', 'poro'],
  ['F: la sala del banquete en Samarcanda de noche, con tapices persas; Alejandro con ropa persa en el trono; Clito se levanta y le habla con el brazo extendido; corte a la puerta cerrada de una habitación a oscuras con una lámpara al otro lado (los tres días).',
   'F: el río Hidaspes con la muralla de elefantes al otro lado (al doble de un chibi o más); después, Poro (muy alto, turbante) ante Alejandro; Alejandro le tiende la mano.'],
  'epico', []),
 ('am-hifasis', None, 25, 27, ['bucefalo', 'hifasis', 'gedrosia'],
  ['F: la orilla del río al atardecer; Bucéfalo, ya viejo, tumbado en la hierba con Alejandro arrodillado acariciándole la crin; después, las primeras piedras de una ciudad con una cabeza de caballo en la puerta.',
   'F y B: la tienda junto al Hífasis bajo la lluvia del monzón; los soldados sentados con los escudos en el suelo; Alejandro dentro, solo; en el mapa, el borde del mundo con un océano dibujado más allá; Atom quita la ficha de avance y la pone mirando hacia atrás.',
   'F: el desierto de Gedrosia con el sol blanco; un soldado le ofrece agua en un casco; Alejandro la derrama en la arena delante de todos.'],
  'epico', []),
 ('am-hefestion', '324', 28, 29, ['ecbatana', 'babilonia'],
  ['E: Ecbatana: un palacio en la montaña; los fuegos sagrados de un templo se apagan uno a uno; Alejandro sentado junto a una cama vacía con un manto doblado (Hefestión ya no se ve).',
   'E: el palacio de Babilonia en junio, de noche; la cola de soldados que entra por una puerta iluminada y sale por otra; en la terraza, el astrónomo escribe en su tablilla bajo las estrellas.'],
  'ternura', []),
 ('am-fuentes', None, 30, 30, ['fijate'],
  ['I: PAUSA: Atom en el estudio con una pila de libros; los de abajo están rotos o en blanco (perdidos); de un rollo perdido sale el sol de Egipto de Ptolomeo; Atom levanta una ceja.'],
  'ternura', []),
 ('am-carro', '321', 31, 32, ['carro', 'ptolomeo'],
  ['G: el carro de oro sobre ruedas, como un pequeño templo con columnas y campanillas, tirado por muchas mulas (a su escala: mucho mayor que un chibi, ruedas en el suelo con sombra); la gente sale de los pueblos a verlo pasar; gag de las mulas: Atom cuenta con los dedos y se le acaban.',
   'G y B: un camino de Siria; jinetes con el sol de Egipto en el escudo salen al paso; Ptolomeo (chibi adulto) se pone delante del carro; en el mapa, la ficha del carro gira hacia Egipto; golpe en «Ptolomeo».'],
  'misterio', ['ptolomeo+2']),
 ('am-sema', '30', 33, 34, ['augusto', 'rastro'],
  ['G: la cripta del Sema en la Alejandría romana: el sarcófago cerrado bajo una cúpula; Augusto deja una corona de oro y flores; después, Calígula se va con una coraza dorada bajo el brazo.',
   'G y H: la ciudad que cambia con los siglos: columnas que caen, el mar que entra (de lejos), iglesias y mezquitas que crecen encima; buscadores con palas y faroles; la estrella del mapa se apaga.'],
  'misterio', []),
 ('am-prueba', '2026', 35, 35, ['fijate'],
  ['I y H: PAUSA: Atom en el estudio con tres casillas en la pizarra (una piedra con inscripción, un objeto, una caja de restos) que se quedan vacías; corte a los cimientos de Shallalat con su luz; el sol de los Ptolomeos en la pared.'],
  'misterio', []),
 ('am-cierre', None, 36, 37, ['acuerdas', 'pregunta'],
  ['H: otra vez el parque de Shallalat al atardecer, los niños jugando encima de la excavación; en corte, los cimientos con el farol; gag de la pala: Atom cava con una pala de playa y saca una chapa de refresco.',
   'H y I: Atom sentado en el borde del pozo mira hacia los cimientos con su farol y luego a cámara.'],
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
assert escenas[-1]['frase_fin'] == 37
json.dump({'banda': BANDA, 'escenas': escenas, 'lotes': []}, open(f'{D}/escenas.json', 'w'), ensure_ascii=False, indent=1)
print(len(escenas), 'escenas')
