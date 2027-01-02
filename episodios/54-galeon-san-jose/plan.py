"""Reparto del episodio 54 (El galeón San José: el naufragio de 20.000 millones y la pelea por su oro) en escenas
(escribe escenas.json). Una fila por escena: (id, cartela, frase_ini, frase_fin, [marcas], [guion visual], ánimo, golpes).
- Canon del 43 y del 45: relato a lo Farid humanizado, ATOM EN ESCENA y 4 PAUSAS «fíjate» (frases 13, 18, 22 y 26).
- Decorados (sj-comun.js): A Cartagena y Portobelo, B la carta náutica (el ancla), C el mar de Barú, D el galeón por
  dentro, E el fondo a seiscientos metros, F los barcos de búsqueda, G los tribunales, H Cartagena hoy; I el estudio de
  las pausas (hm-comun.js).
- PRIMER PLANO = la miniatura (regla del 01/12/2026). NADA MORBOSO: murieron casi seiscientas personas; el hundimiento,
  de lejos, como un resplandor que se apaga; nunca gente en el agua de cerca ni restos humanos; el pecio, con respeto.
  Personas reales: solo con hechos, sin caricatura (los gags van con objetos). Sin letras (las banderas sí: no son texto).
- Fallo 9 (apoyo, profundidad y escala, desde el 53): pies, cascos y ruedas en su suelo o en su agua con su sombra o su
  reflejo, más cerca = más abajo, nada encima de nada; los galeones y el robot a su escala (un galeón, diez chibis o más
  de largo; el robot, tres o cuatro).
- BANDA: Re menor, 88, instrumentos grabados (guitarra española solista), la celesta en los arpegios agudos.
"""
import json, os

D = os.path.dirname(os.path.abspath(__file__))
BANDA = {'tono': 're', 'modo': 'menor', 'tempo': 88, 'motivo': [0, 3, 2, 7, 5, 8, 7, 0], 'sampleado': True,
         'biblioteca': 'real', 'paleta': {'solista': 'guitarra', 'punteo': 'arpa', 'metal': 'trompa', 'madera': 'clarinete',
                                          'aire': 'flauta'}}
E = [
 ('sj-gancho', None, 1, 4, ['promesa', 'velas', 'verdad', 'reclaman'],
  ['E y C: PRIMER PLANO = la miniatura: el galeón en el fondo a seiscientos metros, a oscuras, iluminado por los focos de un robot: monedas de oro que brillan entre el sedimento, un cañón de bronce con su delfín y una taza china entera; arriba, en corte, la superficie del mar con cuatro barcas (banderitas de Colombia y de España, una con un maletín, la empresa, y otra pequeña con un tejido andino), cada una tirando de su cuerda hacia el pecio; golpe en «shipwreck».',
   'D y C: de noche, en lo alto de las gavias del San José: un marinero chibi agarrado a la verga mira hacia abajo; los fogonazos de los cañones iluminan el humo y entre las cubiertas asoma un resplandor naranja; corte a lo lejos: el resplandor baja y el agua se cierra (nada de gente en el agua de cerca); el palo trinquete flotando con siete siluetas pequeñas agarradas, muy de lejos, bajo las estrellas.',
   'B y C: la carta náutica del estudio: Atom (a escala de chibi) pone una ficha de galeón cerca de Cartagena y la barra del año marca 1708; fundido al amanecer en calma sobre el mar de Barú; la cámara baja por el agua, que se va oscureciendo, hasta el pecio, con un cañón y unas monedas a la luz de un foco.',
   'G: la mesa larga con las banderitas de cada parte (Colombia, España, la empresa con su maletín, el tejido andino); Atom en el centro con una moneda de oro que todos alargan la mano para coger; la moneda gira con él como un electrón dorado (lo que se guarda para el final).'],
  'misterio', ['promesa+2']),
 ('sj-guerra', '1700', 5, 7, ['empieza', 'flota', 'bodegas'],
  ['B: la carta náutica: dos coronas (España y Francia) se juntan sobre Madrid y desde Inglaterra y Holanda avanzan fichas de barcos de guerra; en América se apilan cofres pequeños sobre Lima y Cartagena, cada vez más altos, sin ningún barco que llegue; Atom los cuenta con el dedo.',
   'A y B: Cádiz: la flota zarpa con el San José al frente (a su escala: enorme junto a los chibis del muelle, el casco en el agua con su reflejo); Santillán, chibi mayor con peluca blanca y bastón de mando, en el alcázar; en la carta se dibuja la ruta Cádiz–Cartagena; Cartagena con el aire que tiembla de calor y luego la feria de Portobelo.',
   'A: la feria de Portobelo: mercaderes de Lima con recuas de mulas cargadas de plata, cajas de porcelana y sacos de cacao; los fardos suben por rampas a la bodega del galeón; un comerciante mira su caja con las manos juntas; gag de la balanza: Atom se sube a la balanza de un mercader, ponen un lingote al otro lado y sale disparado hacia arriba.'],
  'aventura', []),
 ('sj-agua', '1708', 8, 9, ['problema', 'junta'],
  ['A y D: el galeón escorado en la playa de Cartagena para la carena, con carpinteros que tapan una grieta deprisa; la bodega del San José con un hilo de agua que entra por el casco; gag del cubo: Atom achica con un cubito de playa y el chorro se lo vuelve a llenar; al salir de la bahía de Cartagena, la quilla roza un bajo de arena y el barco entero se sacude; en Portobelo, el galeón solo junto al castillo, apartado del resto de la flota.',
   'A y C: la junta en la aduana de Portobelo: capitanes alrededor de una mesa con una carta, muchas manos levantadas; Santillán de pie junto a la ventana, pensativo, y luego asiente hacia el mar; la bahía en calma, sin una ola: botes de remos con las cuerdas tensas remolcan los tres grandes galeones, y detrás salen despacio las demás velas, casi sin viento.'],
  'intriga', []),
 ('sj-velas', None, 10, 11, ['velas', 'fuego'],
  ['C: mediodía cerca de Barú: un vigía en la cofa señala; en el horizonte, cuatro velas; gag del catalejo: Atom mira con el catalejo al revés, las ve diminutas, le da la vuelta, las ve enormes y se esconde detrás de un barril; en la carta, tres fichas inglesas ligeras con cañones y una cuarta más pequeña sin cañones (el barco incendiario) frente a siete fichas españolas gordas cargadas de fardos.',
   'C: el atardecer naranja: el Expedition se acerca al San José y los dos quedan de costado, con humo y fogonazos, siempre de lejos; cae la noche y se encienden los faroles; desde la cubierta de otro barco, dos destellos naranjas en el San José; el resplandor baja y se apaga sobre el agua oscura (de lejos, nada de gente); golpe en «fire».'],
  'suspense', ['fuego+14']),
 ('sj-trinquete', None, 12, 12, ['trinquete'],
  ['C y A: el amanecer en calma, el mar como un espejo, y el sol que cruza el cielo hasta la tarde: el palo trinquete flotando con siete hombres agarrados, de lejos; ya al anochecer, un bote inglés se acerca y los sube; después, en una casa de Cádiz, una mesa con un retrato pequeño de un padre con su hijo y una mujer que dobla una carta con lacre para la Corona.'],
  'ternura', []),
 ('sj-porque', None, 13, 13, ['fijate'],
  ['I: PAUSA: el mundo gris azulado con el ⏸; Atom, al doble y a color, en el estudio con una maqueta de galeón: a un lado, una nube de humo con forma de estallido (la versión inglesa) y, debajo, la maqueta del pecio partida junto al palo mayor, donde iban los barriles de pólvora; al otro, el casco que se abre por una costura vieja con un hilillo de agua (la española); entre las dos, una balanza que se queda en equilibrio y Atom que se rasca la cabeza.'],
  'misterio', []),
 ('sj-presa', None, 14, 14, ['presa'],
  ['C y E: de madrugada, con la luna ya alta, un galeón más pequeño arría su bandera junto al Expedition y un cofre pasa de un barco a otro por una pasarela; luego, el San José en el fondo, a oscuras, y encima la superficie por la que pasan, de prisa, veleros, vapores y por fin un barco moderno (la barra del año corre hacia 1980).'],
  'calma', []),
 ('sj-papel', '1980', 15, 16, ['papel', 'decretos'],
  ['F: 1981: un barco de investigación con una grúa baja al agua un sumergible blanco; dentro, dos chibis miran por el ojo de buey; después, en un despacho, una carpeta con un sello de lacre y un mapa con una cruz (sin letras) que pasa de mano en mano; Atom abre la carpeta y no hay ningún galeón dibujado dentro; a un lado, la banderita de Colombia señala el hueco, y al otro, el maletín de la empresa señala el permiso de 1980.',
   'G: la carpeta pasa a un maletín; un dueño de la empresa mira una gráfica de tarta que se encoge de la mitad a una rebanada fina y se lleva las manos a la cabeza; después, la sala de la Corte Suprema en Bogotá, con su mazo; una moneda de oro se parte en dos mitades iguales sobre la mesa.'],
  'calma', []),
 ('sj-robot', '2015', 17, 20, ['bordo', 'fijate', 'delfines', 'anuncio'],
  ['F y E: noviembre de 2015, la cubierta del buque de la Armada al atardecer: la grúa sube del agua el robot con forma de torpedo (a su escala: tres o cuatro chibis de largo, en su soporte con sombra); en la sala de pantallas, técnicos chibis que esperan con un café.',
   'I y E: PAUSA: Atom, al doble, en el estudio con una linterna cuya luz se apaga a pocos pasos y una caracola; dibuja ondas que salen hacia los dos lados y vuelven; fundido al fondo: el robot pasa en franjas y detrás de una roca queda una sombra negra larga; gag del cortacésped: Atom empuja un cortacésped por la arena del fondo y deja franjas como el robot.',
   'F y E: en la pantalla, foto tras foto del fondo (rocas, arena, una red vieja) hasta que aparece un cañón de bronce con su delfín; los técnicos se levantan; gag del pez linterna: en el fondo se le apaga la linterna a Atom, la sacude y un pez de profundidad con su farolito le alumbra el delfín; luego, en un laboratorio, una moneda de oro de Lima bajo una lupa (sin letras legibles); golpe en «dolphins».',
   'H: la base naval de Cartagena: un atril con micrófonos y cámaras; el presidente, chibi de traje oscuro, de perfil, habla; flashes; en la carta náutica, sobre la ficha del galeón se enciende un punto de luz y se queda encendido.'],
  'asombro', ['delfines+5']),
 ('sj-oro', '2020', 21, 22, ['colombia', 'fijate'],
  ['E y H: 2022: el ROV con sus focos sobre el pecio: monedas y lingotes de oro, un cañón, tazas chinas casi nuevas; arriba, una pantalla grande en una sala donde unos chibis miran el vídeo; un sello con el escudo de Colombia cae sobre la carta náutica, encima del galeón.',
   'I: PAUSA: Atom, al doble, con dos monedas sobre la mesa: la de oro brilla y la de plata está negra y pegada a otras en un terrón; gag de la moneda negra: la frota con un trapo y el que acaba negro es él; luego levanta una taza de porcelana al trasluz y las gotas de agua le resbalan sin entrar.'],
  'curiosidad', []),
 ('sj-tribunal', None, 23, 25, ['arbitraje', 'responde', 'espana'],
  ['G: la sala del arbitraje: tres sillas altas de espaldas, mesas largas con carpetas que crecen; un abogado chibi con maletín despliega un dibujo de un montón de monedas enorme (sin cifras); después el montón se encoge poco a poco, varias veces (lo que reclama ha ido bajando).',
   'B y E: la carta náutica se abre en corte: un punto poco hondo con una roca y una cesta de dragado oxidada; otro, mucho más hondo, con el galeón; Atom estira una cinta métrica entre los dos y se le enreda; las tres sillas del tribunal, quietas, esperan.',
   'G: la mesa larga con las banderitas: junto a la de España, un ancla y una corona de flores que flota sobre el agua; junto al tejido andino, una veta de plata en una roca y un pico de minero; los dos llaman a la puerta de la sala del arbitraje y la puerta se cierra con suavidad; gag de la tarta: Atom intenta repartir una tarta con forma de galeón entre las banderitas y, corte tras corte, siempre le falta una porción.'],
  'epico', []),
 ('sj-ley', None, 26, 26, ['fijate'],
  ['I: PAUSA: Atom, al doble, con una maqueta de buque de guerra con su banderita: la mete en una pecera y la banderita sigue ondeando dentro del agua; un libro grueso con un sello de la UNESCO (el símbolo, sin letras) se cierra suavemente sobre una mano que intentaba coger una moneda; en la carta, la línea de las aguas de Colombia rodea el pecio.'],
  'curiosidad', []),
 ('sj-cuanto', None, 27, 27, ['acuerdas'],
  ['B y A: el montón de monedas enorme del dibujo del abogado se desinfla como un globo hasta quedarse en unos cofres de verdad sobre la carta; al lado, una historiadora chibi con gafas y un libro grueso abierto; Atom pone en la balanza de Portobelo un cofre pequeño (el del rey) frente a uno grande (el de los comerciantes).'],
  'calma', []),
 ('sj-cierre', None, 28, 30, ['acuerdas', 'honesta', 'pregunta'],
  ['C y H: otra vez el amanecer en calma sobre el mar de Barú y el palo trinquete a lo lejos; fundido al laboratorio de Cartagena: el cañón de bronce en su tanque de agua, una taza china, unos fragmentos de porcelana, tres monedas y un trozo de cuerda sobre una bandeja, y una técnica chibi que los mira con una lupa.',
   'G y E: primero, dos salas de tribunal una junto a otra, con sus sillas altas de espaldas y las luces encendidas; después, el pecio a seiscientos metros, quieto, con su luz tenue, sin nadie: unas flores blancas bajan despacio desde la superficie y se posan junto a un cañón (una tumba, con respeto); Atom, luciérnaga, flota a su lado en silencio.',
   'B y I: Atom sentado en el borde de la carta náutica, con la moneda dorada todavía girando a su alrededor, mira a cámara.'],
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
assert escenas[-1]['frase_fin'] == 30
json.dump({'banda': BANDA, 'escenas': escenas, 'lotes': []}, open(f'{D}/escenas.json', 'w'), ensure_ascii=False, indent=1)
print(len(escenas), 'escenas')
