"""Reparto del episodio 61 (La tumba perdida de Cleopatra) en escenas (escribe escenas.json).
Una fila por escena: (id, cartela, frase_ini, frase_fin, [marcas], [guion visual], ánimo, golpes).
- Relato en pasado, hablado, con ATOM EN ESCENA; sin «fíjate» ni estudio de pausas (GUIA-NARRATIVA, 25/12/2026).
- Decorados (cl-comun.js): A la puerta bajo el agua (la miniatura), B Alejandría en el 30 a. C. (el puerto y las puertas),
  C la tumba por dentro (tesoro, ventana, cuarto), D la tumba por fuera (en obra, la escalera, terminada de noche), E el palacio
  de Octavio, F el desfile de Roma, G el puerto que se hunde (el mismo muelle en cuatro épocas; el barco del techo), H el fondo
  del puerto con la isla de Isis, I la biblioteca de Santo Domingo, J la oficina de Hawass, K Taposiris Magna (ruinas,
  excavación, túnel en corte), L el puerto hundido de Taposiris; M los objetos y el mapa.
- El hilo visual: LA CARTA de Cleopatra y LA PUERTA. PRIMER PLANO = la miniatura (regla del 01/12/2026).
- NADA MORBOSO: ni la herida de Antonio ni la muerte de Cleopatra ni cuerpos; las momias, solo un sarcófago cerrado y la lengua de
  oro sobre una mesa. Sin letras. SIN NÚMEROS EN PANTALLA SALVO EL AÑO (ni los cien correos, ni los dos minutos, ni los meses).
- Lo que nadie ha encontrado (la tumba bajo el mar o bajo el templo) lleva borde de sueño. ESCENAS DE 3 PÁRRAFOS COMO MUCHO.
- CÁMARA POR PLANO (norma del 59): camara.py. PORTADA con el estilo nuevo (norma del 60).
- BANDA: La menor, 80, instrumentos grabados (oboe solista; arpa en los arpegios: sin celesta).
"""
import json, os

D = os.path.dirname(os.path.abspath(__file__))
BANDA = {'tono': 'la', 'modo': 'menor', 'tempo': 80, 'motivo': [0, 3, 2, 0, 7, 8, 5, 7], 'sampleado': True,
         'biblioteca': 'real', 'paleta': {'solista': 'oboe', 'punteo': 'arpa', 'metal': 'trompa',
                                          'madera': 'corno_ingles', 'aire': 'flauta', 'color': 'arpa'}}
E = [
 ('cl-gancho', None, 1, 3, ['promesa', 'reina', 'abogada'],
  ['A: PRIMER PLANO = la miniatura: Cleopatra enorme (chibi, diadema de oro, kohl) delante de una puerta de piedra sellada bajo el agua, con peces y rayos de luz; mira a cámara y se deshace en burbujas; queda la puerta cerrada.',
   'B y D: el puerto de Alejandría de día, con el faro y los barcos, y Cleopatra y Antonio en la terraza del palacio, de la mano; corte al cortejo de noche hacia la tumba terminada, con antorchas y flores (sin cuerpos: dos coronas de laurel y oro sobre unas andas); corte a la misma playa hoy, vacía, y Atom que mira la arena con las manos en la cabeza.',
   'H y K: un buzo alumbra columnas hundidas; corte al aeropuerto o la carretera del desierto: una mujer con sombrero, maleta y un rollo de planos bajo el brazo (Kathleen) llega a unas ruinas; señala el suelo; corte al túnel oscuro que se pierde al fondo y tres expertos arriba discutiendo con los brazos en alto.'],
  'misterio', ['promesa+1.1']),
 ('cl-tumba', '30', 4, 5, ['alejandria', 'tesoro'],
  ['B: Alejandría a la orilla del Mediterráneo, con el faro y el palacio; en la terraza, Cleopatra y Antonio miran el horizonte y las velas romanas; corte a las puertas de la ciudad: Octavio a caballo con sus legionarios en filas y los estandartes al viento.',
   'D y C: la tumba en obra junto al templo de Isis, con andamios y una estatua de la diosa; corte adentro: los criados apilan cofres de oro, perlas y esmeraldas, y alrededor montones de leña; GAG 1: Atom entra con una vela encendida, ve la leña y la apaga de un soplido; corte a Octavio, que se come las uñas mirando un cofre dibujado.'],
  'suspense', []),
 ('cl-cuerdas', None, 6, 7, ['encierro', 'cuerdas'],
  ['C y B: Cleopatra y sus dos sirvientas (Iras y Carmión) cierran una puerta de piedra enorme y corren la tranca; corte a Antonio, que patea un taburete en el palacio; llega un mensajero con la cabeza baja; Antonio se sienta en el suelo y se tapa la cara (nada de armas ni sangre); corte al mensajero que vuelve corriendo por la calle.',
   'D y C: unos hombres traen a Antonio en una manta hasta el pie de la tumba; la puerta sigue cerrada; por la ventana de arriba caen las cuerdas de la obra; las tres mujeres jalan y él sube despacio, envuelto en la capa; abajo la gente grita ánimos; GAG 2: Atom jala al final de la cuerda y lo que sube es él; adentro, Cleopatra lo abraza y la luz de la ventana se va apagando.'],
  'ternura', []),
 ('cl-carta', None, 8, 9, ['escalera', 'carta'],
  ['E y D: Octavio mira una maqueta de su desfile con una silla vacía y manda a dos hombres; corte a la puerta de la tumba: uno platica por la rendija y ella contesta del otro lado; detrás, el otro apoya una escalera y se mete por la ventana; Atom sujeta la escalera sin querer y se da cuenta tarde.',
   'C y E: Cleopatra en su cuarto escucha a un romano joven que le cuenta algo al oído; escribe, dobla el papiro y aprieta el sello en la cera; corte a la mesa de Octavio: rompe el sello, lee, se levanta de golpe y tira la silla; corte a los guardias que corren por el pasillo; corte a la puerta del cuarto: silencio, una lámpara que se apaga sola.'],
  'suspense', ['carta+15']),
 ('cl-serpiente', None, 10, 12, ['serpiente', 'cumplio', 'estrabon'],
  ['C y F: el cuarto vacío con una cesta de higos: unos guardias buscan debajo de la cama, detrás de las cortinas y dentro de una jarra, y no encuentran nada; Plutarco (chibi, barba gris, manto) escribe en su mesa y se encoge de hombros; corte al desfile de Roma: sobre un carro, la figura de Cleopatra con una serpiente de madera; el público la señala; un niño dibuja lo mismo en la arena.',
   'D y M: canteros romanos ponen la última piedra de la tumba, de noche, con el cortejo que se acerca; corte a la mesa de un historiador que dibuja un plano; GAG 3: Atom sostiene el plano, que tiene una cruz enorme y ninguna calle, y lo gira tres veces; se lo enseña a un vecino que señala a los dos lados a la vez.',
   'B: Estrabón (chibi, sombrero de viaje, rollo) baja de un barco en el puerto y lo va anotando todo, el faro, los palacios, el mausoleo de los reyes; pasa por delante de un edificio alto y cerrado, levanta la pluma, duda y sigue andando; Atom, detrás, señala el edificio con las dos manos.'],
  'misterio', []),
 ('cl-mar', '365', 13, 14, ['ola', 'buzo'],
  ['G: el mismo muelle en cuatro épocas: con palacios y gente; con las murallas rotas después de una guerra; el mar que se retira y vuelve; un barco sobre un techo; GAG 4: un gato duerme en el barco que quedó sobre la casa; y siglo a siglo el agua sube por los escalones hasta tapar las columnas.',
   'H: el puerto de Alejandría hoy, con edificios modernos detrás y un barco de buceo; Goddio (chibi, traje de neopreno, pelo blanco) baja entre columnas, una esfinge y una estatua; alumbra la isla con las ruinas del templo de Isis; abre los brazos ante un hueco vacío; Atom, con un casco de buzo antiguo, levanta una vasija y sale un pulpo.'],
  'ternura', []),
 ('cl-biblioteca', '1990', 15, 17, ['papa', 'pruebas', 'isis'],
  ['M e I: el mapa cruza el océano desde Egipto hasta el Caribe; Santo Domingo con sus casas de colores y palmeras; corte a la biblioteca: Kathleen joven saca un libro del estante; su papá (chibi, lentes, guayabera) deja el periódico, señala el libro y empieza a hablar moviendo la mano como quien espanta una mosca.',
   'I: Kathleen saca más libros y los pone sobre la mesa uno a uno; discuten mientras por la ventana pasa la tarde y se hace de noche; el papá se quita los lentes y asiente; corte a un tribunal soñado: Cleopatra sola en el banquillo, con Octavio y los romanos en el jurado y la silla del abogado defensor vacía; Kathleen se sienta en ella.',
   'I y K: la mesa llena de papeles de madrugada, con una lámpara; de un libro abierto salen, con borde de sueño, Cleopatra vestida de Isis y Antonio de Osiris; Isis busca con una lámpara por la orilla del Nilo; corte a unos sacerdotes que llevan unas andas tapadas por el desierto de noche hacia un templo, lejos de una torre romana encendida; Atom va el último barriendo las huellas.'],
  'curiosidad', []),
 ('cl-minutos', None, 18, 19, ['correos', 'silla'],
  ['I y J: Kathleen teclea y manda un correo tras otro, y los sobres de luz vuelan hasta la oficina de Hawass y hacen un montón en su escritorio que nadie toca; se sube a un avión; corte a la oficina: Hawass (chibi, sombrero de ala, camisa de mezclilla) levanta la vista; ella señala en un mapa unos lugares con candado.',
   'J y K: al año siguiente, Hawass le da la vuelta a un reloj de arena pequeñito; ella habla y él se agarra de los brazos de la silla; GAG 5: las patas de la silla se quedan marcadas en la alfombra; corte a la llanura: el templo de Taposiris Magna en ruinas junto al mar; Kathleen clava la primera estaca y dos vecinos con un burro se miran.'],
  'aventura', []),
 ('cl-monedas', None, 20, 20, ['monedas'],
  ['K: la excavación: GAG 6: Atom arranca dos hojas de un calendario y se le viene encima el calendario entero; de la arena sale una moneda y al limpiarla aparece el perfil de Cleopatra; alrededor del templo, bocas de tumbas con escaleras y lonas; Hawass habla ante los micrófonos y señala el suelo; corte a una mesa del laboratorio: unas pinzas levantan una lengüita de oro; al lado, un sarcófago pintado y cerrado; con borde de sueño, un egipcio con la boca dorada platica con Osiris.'],
  'aventura', []),
 ('cl-tunel', '2022', 21, 22, ['tunel', 'puerto'],
  ['K: el templo en corte: arriba, el sol y las ruinas; abajo, un túnel recto excavado en la roca; Kathleen baja con casco y linterna y camina de pie; agua hasta los tobillos; corte a unos obreros griegos antiguos que miran correr el agua por un túnel igual; corte a Kathleen con una brújula: el túnel va hacia el mar; Atom, delante, choca con la pared al mirar la brújula.',
   'L: un barco sobre el mar con Kathleen y Bob Ballard (chibi, gorra azul, pelo blanco) ante unas pantallas; bajan los buzos: filas de piedra altísimas, columnas caídas, un piso pulido y anclas; corte al plano general bajo el agua: el puerto entero y, al fondo, la boca del túnel que apunta hacia él; un pez entra y vuelve a salir.'],
  'asombro', ['puerto+23.8']),
 ('cl-falta', None, 23, 24, ['dudas', 'prueba'],
  ['L y J: el puerto hundido, vacío: solo peces; corte a una mesa de expertos: uno abre un rollo antiguo, lo recorre con el dedo y no encuentra nada; otro pone una lupa sobre una figurita de Octavio; Kathleen mueve la figurita de una tumba a otra; corte a un plató de televisión: Hawass, sentado en su silla (con las mismas patas marcadas en la alfombra, GAG 5 otra vez), dice que no con la mano y señala hacia abajo, al agua.',
   'I y K: el tribunal soñado: el sitio de la prueba, sobre un cojín, está vacío; Atom revisa debajo del cojín; corte a la excavación al atardecer: Kathleen, con más canas, sigue cepillando una piedra; la entrevista en unas sillas plegables frente al templo; al levantar la vista, con borde de sueño, Cleopatra la está mirando desde lo alto del muro.'],
  'intriga', []),
 ('cl-cierre', None, 25, 25, ['carta2'],
  ['C, D y A: la carta cerrada sobre la mesa, con el sello; la mano de Cleopatra la suelta; Antonio y Cleopatra de la mano en la terraza de Alejandría, de espaldas, con el faro encendido; corte partido en dos: la puerta bajo el mar y la puerta bajo el templo, las dos cerradas y con la misma luz por la rendija; Atom, delante, mira una, mira la otra y mira a cámara; deja la carta en el umbral.'],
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
assert escenas[-1]['frase_fin'] == 25
json.dump({'banda': BANDA, 'escenas': escenas, 'lotes': []}, open(f'{D}/escenas.json', 'w'), ensure_ascii=False, indent=1)
print(len(escenas), 'escenas')
