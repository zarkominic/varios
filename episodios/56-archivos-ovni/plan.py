"""Reparto del episodio 56 (Los archivos ovni del Pentágono: lo que todavía no sabe explicar) en escenas
(escribe escenas.json). Una fila por escena: (id, cartela, frase_ini, frase_fin, [marcas], [guion visual], ánimo, golpes).
- Canon del 43 y del 45: relato humanizado, ATOM EN ESCENA y 5 PAUSAS «fíjate» (frases 7, 11, 14, 18 y 23).
- Decorados (uf-comun.js): A el archivo (el ancla visual), B la carretera de Utah en 1952, C la oficina de la CIA en
  1952, D el Apolo 17, E el desierto de noche en 2023, F la calle de Colorado, G el sensor militar, H la sala de análisis
  del AARO, I el lugar sensible en 2005; J el estudio de las pausas (hm-comun.js), con la caja de archivo.
- PRIMER PLANO = la miniatura (regla del 01/12/2026): la caja de archivo abierta con carpetas tachadas de negro y la luz
  naranja de un orbe que flota sobre los papeles.
- Ni «son extraterrestres» ni «está todo explicado»: nada de alienígenas dibujados, ni platillos estrellados, ni caras en
  las luces. Las luces son luces. Personas reales: solo con hechos, sin caricatura (los gags van con objetos). Sin letras
  legibles: los documentos son trazos y franjas negras; la web de war.gov se ve como una página sin texto.
- SIN NÚMEROS EN PANTALLA SALVO EL AÑO (regla del usuario, 17/12/2026): ni la velocidad, ni los porcentajes, ni el número
  de casos o de tandas en un cartel; para enseñar cuántos son, que se vean (muchas carpetas, muchas cajas).
- Fallo 9 (apoyo, profundidad y escala): pies en su suelo con su sombra, más cerca = más abajo.
- BANDA: Fa# lidio, 86, instrumentos grabados (violín solista y arpa en el punteo y en los arpegios, sin celesta: el usuario, 19/12/2026).
"""
import json, os

D = os.path.dirname(os.path.abspath(__file__))
BANDA = {'tono': 'fa#', 'modo': 'lidio', 'tempo': 86, 'motivo': [0, 6, 7, 11, 12, 11, 7, 6], 'sampleado': True,
         'biblioteca': 'real', 'paleta': {'solista': 'violin', 'punteo': 'arpa', 'metal': 'trompa', 'madera': 'clarinete',
                                          'aire': 'flauta', 'color': 'arpa'}}   # sin celesta: el usuario, 19/12/2026
E = [
 ('uf-gancho', None, 1, 4, ['promesa', 'desierto', 'web', 'pregunta'],
  ['A: PRIMER PLANO = la miniatura: en la sala de archivo a oscuras, una caja de archivo abierta sobre la mesa, con carpetas tachadas de negro; de dentro sube despacio la luz naranja de un orbe que flota sobre los papeles e ilumina la cara de Atom, que se asoma por el borde; golpe en «explain».',
   'E: el desierto al anochecer, con el cielo morado y las primeras estrellas: tres agentes federales chibi (chaquetas oscuras) junto a una camioneta miran al cielo; en el cielo, una luz naranja quieta suelta tres luces rojas más pequeñas que se alejan cada una por su lado; uno baja la mano con la que se tapaba el sol despacio.',
   'A: en la pantalla del archivo, una página web (sin texto: recuadros, miniaturas de fotos y vídeos) va llenándose de iconos; en la mesa, cajas con sellos de colores distintos (el FBI, la NASA, la CIA, las fuerzas armadas, como escudos sin letras) que alguien va dejando una tras otra.',
   'J y A: Atom en su estudio junto a la caja; saca una carpeta con una vieja foto de un platillo y la deja a un lado (lo del episodio diez); se sienta sobre la caja, mira a cámara y se rasca la cabeza (la pregunta que se guarda para el final).'],
  'misterio', ['promesa+1']),
 ('uf-cajas', '2026', 5, 6, ['promesa', 'tandas'],
  ['A: un atril con micrófonos y banderas en una sala de prensa; un portavoz chibi (traje oscuro) habla y los periodistas levantan la mano; corte al archivo: una mano corta la cinta de una caja de cartón, la abre y la luz de la lámpara cae sobre las carpetas.',
   'A: una fila de cajas que van apareciendo sobre la mesa, una tras otra; Atom saca un papel y lo pone a contraluz: franjas negras que tapan líneas enteras; GAG 1: tacha una línea con un rotulador negro y el rotulador sigue tachando solo, la mesa, la lámpara y su propia cara.'],
  'intriga', []),
 ('uf-tinta', None, 7, 7, ['fijate'],
  ['J: Atom en su estudio con un papel lleno de franjas negras; pone encima tres recortes que se iluminan: una silueta de persona (el nombre), un mapa con un punto (la base) y el ojo de una cámara (el sensor); al tapar el ojo de la cámara, en la pantalla de al lado un avión lejano deja de verse nítido.'],
  'curiosidad', []),
 ('uf-tremonton', '1952', 8, 10, ['tremonton', 'gaviotas', 'cia'],
  ['B: una carretera recta en el desierto de Utah a mediodía; un coche de 1952 se para en el arcén levantando polvo; la mujer (chibi, vestido de lunares y pañuelo) señala al cielo y el marino (chibi, uniforme azul de la Marina y gorra) saca una cámara de cine y filma un grupo de puntos brillantes; GAG 2: la película se acaba y la cola sale disparada aleteando como una serpentina.',
   'B y A: en un laboratorio, unos analistas con bata pasan la película fotograma a fotograma en un visor; corte: sobre el visor, los puntos brillantes se convierten en gaviotas que vuelan al sol, y vuelven a ser puntos; el marino, con los brazos cruzados, niega con la cabeza.',
   'C: la oficina de la CIA en 1952: máquinas de escribir, archivadores, un mapa de Estados Unidos lleno de chinchetas que no para de llenarse; GAG 3: suena un teléfono, lo cuelgan, suena el de al lado, y al final todos los teléfonos de la oficina saltan a la vez sobre las mesas.'],
  'suspense', []),
 ('uf-guerra', None, 11, 11, ['fijate'],
  ['J y C: Atom en su estudio con un viejo teléfono negro: la centralita de la defensa aérea se llena de lucecitas de llamadas; entre ellas, una luz roja distinta parpadea escondida y nadie la ve; Atom la busca con una lupa entre todas las demás.'],
  'intriga', []),
 ('uf-apolo', '1972', 12, 13, ['apolo', 'flotar'],
  ['D: el cohete Saturno V despega de noche con su llamarada; corte a la nave Apolo entre la Tierra y la Luna; por dentro, la cabina con los astronautas chibi (traje blanco) junto a la ventanilla, por la que pasan chispas brillantes dando vueltas; uno abre los brazos (el Cuatro de Julio).',
   'D: Atom flota dentro de la cápsula, con la Tierra azul por un lado de la ventanilla y el negro por el otro; un enjambre de chispas viaja a la par de la nave; GAG 4: Atom intenta atrapar un copo brillante y todos los copos se ponen a girar a su alrededor.'],
  'asombro', []),
 ('uf-chispas', None, 14, 14, ['fijate'],
  ['J y D: Atom en su estudio con una maqueta de la nave: le sopla y se le desprenden escamitas de pintura y de hielo que se quedan flotando a su lado y brillan con la lámpara; corte: Atom cierra los ojos y, dentro de la oscuridad, cruza un destello fino como una aguja.'],
  'asombro', []),
 ('uf-desierto', '2023', 15, 17, ['agentes', 'aaro', 'colorado'],
  ['E: el desierto al anochecer, otro día: tres equipos de agentes en tres colinas distintas miran lo mismo; en el cielo, una luz naranja suelta luces rojas, y otra vez, y otra; los agentes apuntan en un cuaderno (sin letras) y uno levanta el teléfono para avisar al otro grupo.',
   'H: la sala de análisis del AARO: en una pantalla grande, las luces del desierto; un analista chibi pone junto a muchas de ellas el icono de una bengala que cae de un avión militar, y esas se apagan; las que quedan siguen brillando y él se queda mirándolas.',
   'F: la calle de un pueblo de Colorado de noche: un coche patrulla con sus luces, dos policías con el móvil levantado grabando unas luces sobre los tejados; en la pantalla del móvil, la luz sale como un disco borroso que da saltos.'],
  'misterio', []),
 ('uf-movil', None, 18, 18, ['fijate'],
  ['J: Atom en su estudio con un móvil enorme sobre un trípode apuntando a una bombilla lejana: en la pantalla, la bombilla se convierte en un círculo borroso con un hueco en medio y tiembla; GAG 5: Atom se hace una foto y el enfoque automático lo convierte a él en un platillo borroso; al acercarse, la bombilla vuelve a ser un punto.'],
  'curiosidad', []),
 ('uf-sensores', '2025', 19, 20, ['esferas', 'infrarrojo'],
  ['G: la consola de un sensor militar con la pantalla en infrarrojo (tonos de gris) sobre un desierto de Oriente Medio; seis esferas blancas pequeñas cruzan la pantalla juntas y cambian de dirección una y otra vez; el operador chibi (casco y auriculares) se inclina hacia la pantalla.',
   'G y J: Atom con unas gafas de visión térmica en su estudio: la taza de té brilla blanca como una brasa, un globo de cumpleaños casi desaparece en el gris, y la nariz de Atom brilla; Atom se toca la nariz.'],
  'suspense', []),
 ('uf-humo', '2005', 21, 21, ['humo'],
  ['I: un lugar sensible al atardecer: una valla alta con cámaras, edificios bajos y antenas; dos empleados chibi (traje y acreditación al cuello, sin letras) se detienen en el aparcamiento y miran arriba: una forma como de humo, quieta y en silencio, sobre los tejados; corte al informe con dos franjas negras y un sello rojo de «abierto» (sin letras); golpe en «investigation».'],
  'suspense', ['humo+0.7']),
 ('uf-aaro', None, 22, 22, ['aaro'],
  ['H: la sala del AARO con una pared de casos: un analista va moviendo carpetas a montones con su icono (un globo, un dron, un pájaro, un satélite, un reflejo) y los montones crecen; queda un montón pequeño, aparte, bajo una lámpara; GAG 7: el cajón del archivador no cierra, Atom lo empuja con todo el cuerpo y salen disparadas todas las carpetas.'],
  'calma', []),
 ('uf-distancia', None, 23, 23, ['fijate'],
  ['J: Atom en su estudio, de noche, junto a la ventana con la Luna; GAG 6: levanta una moneda delante de la cámara y tapa la Luna entera; corte: un dron pequeño y lento cerca de la ventana y un objeto enorme lejos se ven iguales desde el ojo de Atom, alineados en la misma línea de mira.'],
  'calma', []),
 ('uf-datos', None, 24, 25, ['dos', 'conclusiones'],
  ['H y E: dos sensores (una cámara en una colina y un radar en otra) apuntan a la misma luz y sus líneas se cruzan en un punto: aparece la distancia, marcada con un punto; corte a una sola cámara: su línea sigue y sigue sin cruzarse con nada.',
   'A: el archivo con la luz encendida: las cajas se apilan en la estantería, una nueva llega con su cinta; un portavoz deja la última caja abierta en la mesa y se aparta, invitando a mirar.'],
  'calma', []),
 ('uf-cierre', None, 26, 28, ['acuerdas', 'respuesta', 'pregunta'],
  ['E: otra vez el desierto al anochecer: los agentes mirando, la luz naranja allá arriba; uno extiende el brazo hacia ella con el pulgar, como midiendo, y lo baja sin saber.',
   'A y J: Atom vuelve a la caja de la primera escena y la vuelca: salen carpetas con etiquetas de icono (resuelto, resuelto, resuelto) y al final unas pocas con un hueco en blanco; Atom pone las manos alrededor del hueco, como enseñando su tamaño.',
   'J: Atom sentado sobre la caja de archivo en su estudio, con una luz naranja pequeña flotando por encima, mira a cámara.'],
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
