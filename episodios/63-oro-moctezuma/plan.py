"""Reparto del episodio 63 (El oro de Moctezuma) en escenas (escribe escenas.json).
Una fila por escena: (id, cartela, frase_ini, frase_fin, [marcas], [guion visual], ánimo, golpes).
- Relato en pasado, hablado, con ATOM EN ESCENA; sin «fíjate» ni «imagina» (GUIA-NARRATIVA, 25/12/2026).
- Decorados (mz-comun.js): A la montaña de oro (la miniatura), B la ciudad del lago (de lejos y de noche), C el palacio del padre
  (la pared tapada; el cuarto del tesoro), D el patio de los orfebres (hornos y barras; la mesa del reparto), E el salón de
  Bruselas, F la calzada de noche (los canales; el agua en corte), G el fondo del lago y la orilla, H la casa de la pared blanca,
  I el mar, J la Alameda en 1981 (la obra en corte; la mesa de los rayos equis), K Kanab (la calle; las tiendas; el túnel),
  L el estanque (la roca; debajo del agua; la bomba y el caracol).
- El hilo visual: EL SOL DE ORO (filas 4, 8 y 24) y LAS CUATRO PIEDRAS VERDES (filas 11 y 13). PRIMER PLANO = la miniatura.
- NADA MORBOSO: ni sacrificios, ni cuerpos, ni tortura, ni gente que se ahoga; en la huida se ven las barras que caen, no las
  personas. Los dos bandos, con respeto. Sin letras: las pintadas de la pared y el mapa no se leen.
- SIN NÚMEROS EN PANTALLA SALVO EL AÑO (ni los kilos, ni la multa, ni la quinta parte).
- Lo que es leyenda (el tesoro camino del norte, lo que vieron los buzos) lleva borde de sueño. ESCENAS DE 3 PÁRRAFOS COMO MUCHO.
- Cada decorado apunta las bases de sus cosas con R.base, y las escenas las de lo que dibujan ellas (pendiente del 62).
- CÁMARA POR PLANO (norma del 59): camara.py. PORTADA con el estilo nuevo (norma del 60).
- BANDA: Re mixolidio, 100, instrumentos grabados (chelo solista; arpa en los arpegios: sin celesta).
"""
import json, os

D = os.path.dirname(os.path.abspath(__file__))
BANDA = {'tono': 're', 'modo': 'mixolidio', 'tempo': 100, 'motivo': [0, 4, 7, 9, 7, 4, 2, 0], 'sampleado': True,
         'biblioteca': 'real', 'paleta': {'solista': 'chelo', 'punteo': 'guitarra', 'metal': 'trompeta',
                                          'madera': 'fagot', 'aire': 'flauta', 'color': 'arpa'}}
E = [
 ('mz-gancho', None, 1, 3, ['promesa', 'huida', 'utah'],
  ['A: PRIMER PLANO = la miniatura: Moctezuma enorme (chibi, penacho verde, manto) delante de una montaña de joyas y barras de oro que se va hundiendo en el agua oscura, con lluvia; el brillo del oro le alumbra la cara desde abajo; una barra resbala, cae y deja un aro de luz.',
   'B y F: la ciudad blanca en medio del lago, de día, con sus calzadas y sus canoas; corte a la noche: soldados con barras asomando de la ropa salen de puntitas por un portón; corte al canal: una barra cae al agua y se va al fondo dejando burbujas, y el dueño se queda mirando el hueco.',
   'G, J y L: la misma cámara baja por capas: el lago con un buzo, la calle con obreros y, al final, un estanque entre rocas rojas con una bomba lista; Atom, con la mano en el arranque, va a jalar de la cuerda; por el borde aparece un caracol diminuto y todos levantan las manos a la vez.'],
  'suspense', []),
 ('mz-puerta', '1519', 4, 6, ['sol', 'pared', 'tesoro'],
  ['B y C: Cortés y sus soldados entran por la calzada entre la gente que mira desde las canoas; corte atrás: dos enviados descubren un sol de oro tan grande como una rueda; los de Moctezuma señalan el mar («váyanse»), Cortés no aparta los ojos del sol; GAG 1: Atom firma la entrega, el sol echa a rodar y le plancha el sombrero.',
   'C: Moctezuma les enseña el palacio de su padre; unos soldados miden una pared con un altar en brazos; Yáñez, el carpintero, pasa la mano, da unos golpecitos y suena hueco; con el dedo sigue el borde de una puerta que ya no está.',
   'C: de noche, con una antorcha, quitan las piedras; la luz entra primero y rebota en oro: collares, escudos, planchas hasta el techo; Bernal Díaz (chibi, joven, casco) se asoma y se le cae la mandíbula; corte: vuelven a tapar con mezcla; GAG 2: al apartarse, el sombrero de Atom se ha quedado dentro de la pared.'],
  'asombro', ['tesoro+2.6']),
 ('mz-fundir', None, 7, 7, ['fundir'],
  ['C y D: Moctezuma, con un guardia a cada lado, señala la pared y sonríe un poco: ya lo sabía; los soldados se miran los zapatos; pasan los tres días sacando canastas; corte al patio: los orfebres, serios, ven entrar en el crisol un pájaro de oro con las alas abiertas y salir una barra lisa; el montón de joyas baja y el de barras sube.'],
  'intriga', []),
 ('mz-durero', '1520', 8, 8, ['durero'],
  ['E: un salón de Bruselas con ventanales; el sol de oro, más ancho que una persona, colgado entre escudos de plumas; Durero (chibi, melena rizada, barba) deja caer el sombrero, se acerca, casi lo toca y saca el cuaderno; corte al niño Durero en el taller de su padre, con el mismo gesto; corte al salón vacío, con la marca redonda del sol en la pared.'],
  'ternura', []),
 ('mz-reparto', None, 9, 9, ['reparto'],
  ['D: la mesa del reparto: Cortés aparta un montón y luego otro, y después va quitando uno por un barco de juguete, otro por un caballito; delante, los soldados en fila; a Cárdenas (chibi, marinero) le ponen en la mano una piedrita de oro; mira el dibujo de su mujer y sus hijos; detrás pasan los orfebres con una pila de platos de oro para Cortés.'],
  'curiosidad', []),
 ('mz-huida', None, 10, 11, ['encierro', 'medianoche'],
  ['B y C: una fiesta con flores y tambores en la plaza se queda en silencio cuando los soldados cierran las puertas (nada más); corte a la ciudad entera rodeando el palacio con antorchas; el trono de Moctezuma vacío, con su penacho encima; dentro, soldados que rascan el fondo de una olla.',
   'C: el cuarto del oro a medianoche; unos caballos cargados; Cortés abre los brazos ante el montón y los soldados se lanzan: barras en las botas, en el casco, debajo de la camisa, y uno camina como un pato; Bernal Díaz, en un rincón, abre una cajita, saca cuatro piedras verdes, las mira a la luz de la vela y se las guarda debajo de la armadura.'],
  'suspense', []),
 ('mz-canales', None, 12, 13, ['alarma', 'fondo'],
  ['F: la calzada bajo la llovizna, con neblina; la fila pasa de puntitas sobre el puente de madera; una mujer con un cántaro los ve, suelta el cántaro y grita; se encienden antorchas en las azoteas y el lago se llena de canoas; el puente se ladea y se va al agua; los de atrás empujan a los de adelante.',
   'F: el agua en corte: las barras bajan derechas, brillando, y se clavan en el lodo una detrás de otra; GAG 3: Atom, en un aparte, llena de oro una botella de agua, la quiere levantar y lo que baja es la mesa, con él; corte al amanecer en la otra orilla: Bernal Díaz, empapado, abre la mano con las cuatro piedras y cambia una por un plato de comida.'],
  'epico', []),
 ('mz-buzos', '1521', 14, 14, ['buzos'],
  ['B y G: el ejército de muchos pueblos, con sus estandartes, llega a la orilla; la ciudad callada, con humo a lo lejos; Cuauhtémoc, joven y de pie, señala el lago; los soldados se tiran al agua uno detrás de otro; Bernal Díaz sale, escupe agua y enseña una joyita minúscula; vuelve a bajar.'],
  'aventura', []),
 ('mz-blanca', None, 15, 15, ['blanca'],
  ['H: amanece; la casa blanca de Cortés llena de garabatos de carbón (no se leen) y dibujitos suyos abrazando un saco; Cortés sale en camisa de dormir, lee, se pone rojo y contesta debajo con mucha floritura; anochece y amanece otra vez, y otra; tres soldados silban mirando al cielo con las manos negras; Cortés, al ver la última, cierra la puerta.'],
  'curiosidad', []),
 ('mz-corsario', None, 16, 16, ['corsario'],
  ['I: el barco español con las arcas y tres jaguares en jaulas; en el horizonte, otra vela; el corsario Fleury (chibi, sombrero, sable en el cinto) sube a bordo y destapa un arca; corte al rey de Francia, muy divertido, que mira un globo del mundo partido en dos y tiende la mano como quien pide un papel.'],
  'aventura', []),
 ('mz-barra', '1981', 17, 17, ['barra'],
  ['B y J: el tiempo pasa sobre el lago: baja el agua, los canales se vuelven calles y crecen los edificios; la obra junto a la Alameda, en corte, con las capas de tierra y el canal antiguo abajo; Félix (chibi, casco, camisa de trabajo) mete la mano en el lodo y saca una barra curva; la limpia con el pulgar y brilla.'],
  'asombro', ['barra+13.0']),
 ('mz-rayos', '2020', 18, 18, ['rayos'],
  ['J: dos ingenieros jalan de la barra y Félix la abraza y niega con la cabeza; se la entrega a una arqueóloga y le ponen un casco nuevo; corte al laboratorio: un aparato lanza rayos equis a la barra y le salen tres brillos de colores; al lado, una joya del gran templo da los mismos tres; corte al mapa de la huida, con un puntito que se enciende.'],
  'curiosidad', []),
 ('mz-kanab', '1914', 19, 20, ['leyenda', 'pueblo'],
  ['B y K: con borde de sueño, una fila de cargadores se aleja de la ciudad hacia el norte, con el sol de oro a cuestas; el dibujo se deshace en polvo y del polvo sale un hombre en bicicleta (Freddy Crystal, chibi, gorra) por un camino de rocas rojas; entra en Kanab y la gente sale a las puertas a mirarlo.',
   'K: Crystal extiende su mapa sobre una roca y da con una pared de piedras y lodo; corte al pueblo vacío, con una mecedora que se mueve sola; las tiendas junto al cerro, vigías con catalejo, todos con el dedo en los labios; GAG 4: Atom abre la boca para decir la palabra y ya le están escribiendo la multa; pasan las estaciones, el túnel vacío; la bicicleta se va por donde vino.'],
  'aventura', []),
 ('mz-estanque', '1989', 21, 21, ['estanque'],
  ['L: Brandt Child (chibi, sombrero vaquero, bigote) levanta la vista del agua y ve el símbolo en la roca; clava un cartel de su terreno; debajo del agua, un buzo con linterna entra en un túnel; con borde de sueño, figuras de luz que lo miran; el detector se pone a pitar y a brillar; el buzo sale disparado; Child mira el estanque y saca una manguera enorme.'],
  'misterio', []),
 ('mz-caracol', None, 22, 22, ['caracol'],
  ['L: GAG 5: Atom tiene el pie en el arranque de la bomba; una bióloga levanta la mano y señala el borde: un caracol pequeñísimo, de color ámbar, cruza despacio por encima de la manguera; todos esperan y esperan; Child se echa a reír; corte a años después (2021): se quita la cerca del caracol y Atom corre a la bomba, pero el terreno ya tiene perros y caballos rescatados bebiendo del estanque, y uno se le sienta encima de la manguera.'],
  'curiosidad', []),
 ('mz-cierre', None, 23, 24, ['fundido', 'anillo'],
  ['D y M: una barra se vuelve moneda, la moneda cadena, la cadena un broche, el broche un diente de oro, y pasan por manos de épocas distintas en un solo movimiento; al fondo, el desierto de Utah se queda sin oro y sin cargadores.',
   'J, B y A: debajo de la calle de hoy, en corte, brilla algo entre el lodo mientras arriba pasa la gente; GAG 6: Atom le da la mano a todo el que pasa para mirarle el anillo con una lupa; un anillo echa un destello redondo, y en el destello se ve el sol de Moctezuma; Atom se mira su propia mano y después mira a cámara.'],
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
assert escenas[-1]['frase_fin'] == 24
json.dump({'banda': BANDA, 'escenas': escenas, 'lotes': []}, open(f'{D}/escenas.json', 'w'), ensure_ascii=False, indent=1)
print(len(escenas), 'escenas')
