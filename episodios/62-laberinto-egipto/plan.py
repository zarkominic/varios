"""Reparto del episodio 62 (El laberinto perdido de Egipto) en escenas (escribe escenas.json).
Una fila por escena: (id, cartela, frase_ini, frase_fin, [marcas], [guion visual], ánimo, golpes).
- Relato en pasado, hablado, con ATOM EN ESCENA; sin «fíjate» ni «imagina» (GUIA-NARRATIVA, 25/12/2026).
- Decorados (lb-comun.js): A la escalera prohibida (la miniatura), B el laberinto por fuera con la pirámide blanca, C los patios
  (patio, corredor, cuartos), D el lago del cocodrilo, E la azotea de losas y el templo, F Heracleópolis y la mangosta, G el
  laberinto cantera (a medio desmontar; el pueblito encima), H Hawara en 1888 (lomas; la zanja en corte), I el túnel de la pirámide
  y la pirámide en corte, J la cámara del faraón (vela; agua), K Hawara hoy (canal, radar, excavación), L debajo del campo (borde de
  sueño) y las pantallas de internet; M el mapa y los objetos.
- EL EPISODIO 30 YA CONTÓ EL LABERINTO EN UN ACTO (la escalera con el guardián que da un portazo y el sombrero que vuela, Petrie y
  su base, el escaneo de 2008): aquí, otra composición, otros gags y nada copiado de sus escenas.
- El hilo visual: LOS GUARDIAS de la escalera y EL OVILLO de Atom, que vuelve en el último plano. PRIMER PLANO = la miniatura.
- NADA MORBOSO: ni momias ni huesos; sarcófagos abiertos y vacíos. Sin letras. SIN NÚMEROS EN PANTALLA SALVO EL AÑO (ni los tres
  mil cuartos, ni los cuarenta metros, ni los pisos). Los años de antes de Cristo llevan «BC» (`siglas: 'BC'` en barraTiempo).
- Lo que nadie ha encontrado (el piso de abajo) lleva borde de sueño. ESCENAS DE 3 PÁRRAFOS COMO MUCHO.
- Cada decorado apunta las bases de sus cosas con R.base (control PIES, aprobado el 27/12/2026).
- CÁMARA POR PLANO (norma del 59): camara.py. PORTADA con el estilo nuevo (norma del 60).
- BANDA: Mi dórico, 92, instrumentos grabados (flauta solista; arpa en los arpegios: sin celesta).
"""
import json, os

D = os.path.dirname(os.path.abspath(__file__))
BANDA = {'tono': 'mi', 'modo': 'dorico', 'tempo': 92, 'motivo': [0, 3, 2, 5, 3, 7, 5, 0], 'sampleado': True,
         'biblioteca': 'real', 'paleta': {'solista': 'flauta', 'punteo': 'guitarra', 'metal': 'trompa',
                                          'madera': 'clarinete', 'aire': 'corno_ingles', 'color': 'arpa'}}
E = [
 ('lb-gancho', None, 1, 3, ['promesa', 'herodoto', 'campo'],
  ['A: PRIMER PLANO = la miniatura: Heródoto enorme (chibi, barba rizada, manto claro, lámpara de aceite en la mano) delante de una escalera de piedra gigantesca que baja a lo oscuro; la luz de la lámpara alumbra los primeros escalones y abajo se mueve una sombra; dos lanzas se cruzan delante de él.',
   'B y A: Heródoto camina por Egipto con su rollo y su bastón, con las pirámides detrás; las mira, apunta algo; corte al laberinto inmenso junto a su pirámide blanca y el rollo se le cae de las manos; corte a la escalera: señala hacia abajo y los guardias dicen que no con el dedo, los dos a la vez.',
   'B y K: el mismo sitio, la misma cámara: el edificio entero se deshace de arriba abajo en bloques que se van volando, y queda un campo de arena con la pirámide de ladrillo gastada y un canal que lo parte en dos; Atom, en el lugar donde estaba la puerta, abre una puerta que ya no existe; corte al suelo: la escalera de antes, dibujada con borde de sueño debajo de la arena.'],
  'misterio', ['campo+1.3']),
 ('lb-patios', '450', 4, 5, ['hawara', 'patios'],
  ['M y B: el mapa: el Nilo, El Cairo y, al sur, el oasis verde del Fayún; la cámara baja hasta Hawara; Amenemhat Tercero (chibi, tocado de rayas) mira cómo los obreros ponen la última losa pegada a su pirámide; pasan los siglos sobre las piedras; llega Heródoto en un burro y mira hacia arriba con la boca abierta.',
   'C: el patio de columnas blancas con la luz de lado; Heródoto cruza una puerta y sale a unos cuartos tallados; otra, y sale a un corredor larguísimo; otra, y sale a otro patio igual; GAG 1: Atom ha atado un ovillo a una columna para no perderse, sigue el hilo muy seguro y acaba enredado delante de la misma columna; corte a Heródoto sentado en un escalón, escribiendo, con templitos griegos amontonados en una balanza que no levantan el otro plato.'],
  'asombro', []),
 ('lb-guardias', None, 6, 7, ['guardias', 'sobek'],
  ['C y A: un guía le enseña a Heródoto el edificio en corte dibujado en la arena, con los cuartos de arriba y los de abajo; Heródoto señala los de abajo; corte a la escalera: dos guardias (chibi, faldellín, lanza) se ponen delante; con borde de sueño, los reyes dormidos de piedra y la cola de un cocodrilo en la penumbra; GAG 2: Atom intenta colarse de puntitas y un guardia baja la lanza sin mirarlo; Heródoto escribe y tacha con una raya la parte de abajo de su dibujo.',
   'D: el lago del templo al amanecer, con Sobek de piedra en la orilla; unos niños le ponen flores; el cocodrilo manso, con aretes de oro y pulseras en las patas, toma el sol sobre una estera mientras un sacerdote le lima una uña; dos turistas griegos se esconden uno detrás del otro; corte a una tumba pequeñita con una puerta decorada y un cocodrilo tallado encima (cerrada).'],
  'intriga', []),
 ('lb-pastel', '25', 8, 9, ['pastel', 'perdidos'],
  ['D: Estrabón (chibi, sombrero de viaje, rollo) llega al lago con su anfitrión, que lleva una bandeja con el pastelito, la carne y la jarrita; los sacerdotes le abren la boca al cocodrilo y se lo vacían todo; el cocodrilo cruza el lago nadando muy digno; llega otro visitante con otra bandeja; los sacerdotes corren por la orilla con las túnicas recogidas; GAG 3: Atom le ofrece una galletita y el cocodrilo se come el sombrero.',
   'C y E: Estrabón sigue a un guía con una antorcha por los corredores; un mercader perdido pasa tres veces por el mismo cruce en dirección contraria; corte a la azotea: Estrabón mira el campo de losas y los pasillos que se adivinan debajo; corte al templo: los sacerdotes dejan pan y flores ante la estatua del faraón; la cámara se aleja y el templo no se acaba nunca.'],
  'curiosidad', []),
 ('lb-petrie', '1888', 10, 11, ['petrie', 'piedritas'],
  ['H: la caravana de Petrie (chibi, barba, sombrero, ropa gastada) llega a Hawara: la pirámide de ladrillo desmoronada y, al lado, lomas de arena con paredes bajas; corte a unos alemanes con uniforme y plano que señalan las paredes muy contentos; Petrie se agacha, mide un cuartito con las manos y encuentra una olla de cocina; mira a los alemanes del plano y niega.',
   'H: Petrie pasa de largo ante una estatuilla dorada que alguien le ofrece y recoge un tiesto; la zanja en corte: casa de ladrillo arriba, y debajo una capa blanca de astillas más alta que él que sigue hasta el horizonte; unas visitas con sombrilla golpean el suelo con el bastón y se ríen; Petrie les enseña una astilla con la marca del cincel.'],
  'aventura', []),
 ('lb-base', None, 12, 12, ['base'],
  ['H: abajo del todo, los obreros barren y aparece un piso liso que sigue y sigue; Petrie camina, cuenta pasos y se detiene; con borde de sueño, el laberinto entero se levanta en líneas de luz alrededor de él, y dentro caben los templos de Karnak y de Luxor; las líneas se rompen en bloques, los bloques en astillas, y las astillas le caen en la mano abierta.'],
  'asombro', ['base+20.1']),
 ('lb-cantera', None, 13, 14, ['mangosta', 'ferreteria'],
  ['F y B: la plaza de Heracleópolis, con la estatua de una mangosta de pie y los vecinos que le dejan huevos; una mangosta de verdad rueda un huevo grande por el suelo; un vecino señala a lo lejos la bandera del cocodrilo sobre el laberinto y todos ponen mala cara; corte a Plinio (chibi romano, toga) que escribe rodeado de rollos; corte al laberinto con las esquinas picadas y una nariz de piedra en el suelo.',
   'G: el laberinto a medio desmontar: una fila de gente con carretas; un cantero corta y despacha bloques como un ferretero en su mostrador; GAG 4: Atom hace fila con una carretilla, le ponen una columna y sale volando él; pasan los años: el edificio baja, las carretas siguen, y encima de las ruinas se levantan casitas de ladrillo con ropa tendida y humo; la última columna se va por el camino.'],
  'epico', []),
 ('lb-tunel', None, 15, 16, ['tunel', 'vela'],
  ['H e I: Petrie da la vuelta a la pirámide buscando una puerta, toca los ladrillos, se rasca la cabeza; los obreros abren un túnel; corte de cerca: un solo hombre dentro, quita un ladrillo despacito y la arena cae a chorro; Petrie entra gateando con tablas; GAG 5: Atom sujeta el techo con una tabla y toda la arena le cae encima; solo le queda fuera el sombrero.',
   'J: cambia la luz de la entrada (otra temporada); por fin, un hueco negro; Petrie mete la cabeza y se le atoran los hombros; bajan a un muchacho con una escalera de cuerda y una vela; la luz va bajando por la cámara: el agua, las paredes pulidas, dos sarcófagos con la tapa corrida, vacíos; el muchacho voltea uno de los cuencos y sale agua; Petrie, arriba, cierra los ojos y apoya la frente en la piedra.'],
  'suspense', ['vela+14.7']),
 ('lb-trampas', None, 17, 17, ['trampas'],
  ['I: la pirámide en corte, de noche, con unos ladrones antiguos (chibi, antorchas): entran a un cuarto sin salida y uno mira al techo; vacían un pasillo de piedras, una por una, y al final hay una pared; se asoman a un pozo que no lleva a nada; corte al mismo corte con Petrie, que se arrastra por el lodo con una lámpara y va dibujando el plano; pasa por el pasillo vacío, mira la pared del fondo y asiente con respeto.'],
  'aventura', []),
 ('lb-radar', '2008', 18, 19, ['radar', 'internet'],
  ['K y L: el campo hoy, con el canal, la pirámide y los cables de la luz; De Cordier (chibi, pelo largo, camisa clara) y tres científicos con chaleco arrastran un aparato con ruedas por la arena; cada pasada enciende una línea debajo del suelo; con borde de sueño, la base de Petrie se levanta como una tapa y debajo hay muros gruesos y cuartos cerrados.',
   'L: De Cordier guarda unos papeles en una carpeta; pasan los años y enseña una lámina con salones gigantes bajo la arena; corte a muchas pantallas encendidas en la noche, cada una con un dibujo más grande que la anterior, y en la última un objeto brillante que De Cordier no tenía en su lámina (que se vea que lo añade internet); Atom, en un escritorio, busca por debajo de los papeles, dentro de un cajón y detrás de la pantalla, y se queda con un folio en blanco en la mano.'],
  'intriga', []),
 ('lb-formas', None, 20, 20, ['formas'],
  ['K y L: unos científicos ponen estacas en un cuadro pequeño del campo; la imagen se dibuja por líneas: formas alargadas y cuadradas de colores, unas unidas y otras sueltas; al lado, el dibujo de Heródoto; se parecen, pero no encajan del todo; corte en dos: la misma mancha puede ser un cuarto o una bolsa de agua; Atom mira el suelo, mira la pala y mira a cámara.'],
  'curiosidad', []),
 ('lb-hoy', '2026', 21, 21, ['hoy'],
  ['K: la excavación de 2026: arqueólogos egipcios con cascos y brochas en una cuadrícula junto a la pirámide; una manguera saca agua hacia el canal y el nivel no baja; corte a la entrada de la pirámide: el agua llega al último escalón y Atom mete un pie y se queda con el agua por la cintura, igual que Petrie; alguien hace una foto a una zanja con bloques de piedra enormes y todos se asoman; al fondo, una arqueóloga levanta una tabla del suelo con mucha ilusión y debajo solo hay más arena.'],
  'calma', []),
 ('lb-cierre', None, 22, 22, ['guardias2'],
  ['A, G y K: los dos guardias otra vez, delante de la escalera, muy serios; detrás de ellos el piso de arriba se va en carretas y ellos no se mueven; la arena sube y los tapa a ellos y a la escalera; corte al campo al atardecer; GAG 6: de la arena asoma la punta del ovillo; Atom jala, el hilo se tensa, y del otro lado alguien jala también; Atom mira a cámara.'],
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
assert escenas[-1]['frase_fin'] == 22
json.dump({'banda': BANDA, 'escenas': escenas, 'lotes': []}, open(f'{D}/escenas.json', 'w'), ensure_ascii=False, indent=1)
print(len(escenas), 'escenas')
