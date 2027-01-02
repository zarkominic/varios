"""Reparto del episodio 50 (El Libro de Enoc: el libro que solo Etiopía conservó entero durante mil años) en escenas
(escribe escenas.json). Una fila por escena: (id, cartela, frase_ini, frase_fin, [marcas], [guion visual], ánimo, golpes).
- Canon del 43 al 49: relato a lo Farid humanizado, ATOM EN ESCENA y 5 PAUSAS «fíjate» (frases 7, 12, 16, 22 y 25).
- Decorados: A Gondar en 1770, B la Judea antigua y el cielo de Enoc, C los Vigilantes (el Hermón, la aldea, la forja,
  los gigantes de lejos, el río y el palacio del sueño), D Etiopía de los monasterios (Aksum, Debre Damo, el taller del
  monje, la iglesia de hoy), E Qumrán y las bibliotecas (la cueva 4, la sala del museo de Jerusalén, Oxford, Ajmim)
  (nuevos, en-comun.js) y F el estudio de las pausas (hm-comun.js).
- Respeto a las creencias: nada se ridiculiza; los ángeles y Dios no se dibujan como personajes (luz, alas en silueta,
  el palacio). Nada morboso: los gigantes, siempre de lejos, se comen las cosechas; ni armas usadas ni violencia. Sin
  letras, salvo números (el ge'ez y el arameo, como trazos que no se leen).
- BANDA: Fa menor, 70, instrumentos grabados (oboe solista), la celesta en los arpegios agudos.
- Los golpes se afinan con la voz real (la palabra exacta): de momento, en la marca de la frase.
"""
import json, os

D = os.path.dirname(os.path.abspath(__file__))
BANDA = {'tono': 'fa', 'modo': 'menor', 'tempo': 70, 'motivo': [0, 1, 3, 7, 8, 7, 3, 0], 'sampleado': True, 'biblioteca': 'real',
         'paleta': {'solista': 'oboe', 'metal': 'trompa', 'madera': 'clarinete', 'aire': 'flauta'}}
E = [
 ('en-gancho', None, 1, 3, ['promesa', 'importa', 'bruce'],
  ['D: un códice etíope de pergamino se abre solo sobre un atril, a la luz de una vela, en lo alto de una montaña; a su lado, una Biblia abierta con una línea que brilla; un mapa con Etiopía encendida mientras el resto se apaga.',
   'C y B: en la página brillan siluetas de ángeles con alas que bajan y gigantes lejanos; una carta antigua con la misma línea; luego Europa de noche con un pentagrama al que le faltan todas las notas menos las últimas («la última frase de una canción»).',
   'A y móvil: Gondar en 1770: Bruce (chibi muy alto, sombrero, cuaderno), entre escribas que copian para él, recibe por fin el códice; golpe en el hallazgo: el libro brilla y el pentagrama se llena de notas; Bruce embarca con sus libros; luego un móvil con vídeos que se deslizan (un ángel en silueta, un gigante, un candado).'],
  'asombro', ['bruce+18.0']),
 ('en-aviso', None, 4, 4, ['pregunta'],
  ['F: Atom en su estudio pone en la pizarra tres siluetas (un cálamo, un monje, unas pinzas) y una gran interrogación con una tiza («guárdate esta pregunta»).'],
  'asombro', []),
 ('en-genesis', None, 5, 5, ['genesis'],
  ['B: un rollo con una larga fila de siluetas de antepasados que nacen, tienen hijos y se apagan; la fila llega a Enoc, que camina hacia la luz y desaparece; un niño que lee el rollo levanta la vista al cielo.'],
  'curiosidad', []),
 ('en-escriba', None, 6, 6, ['escriba'],
  ['B: Judea hace 2.300 años, de noche: el escriba escribe en arameo (trazos) a la luz de la lámpara; soldados griegos pasan por la calle; en su libro, el viaje de Enoc por los cielos: las puertas del sol, los almacenes de los vientos, los caminos de la luna.'],
  'curiosidad', []),
 ('en-calendario', None, 7, 7, ['fijate1'],
  ['PAUSA: el cielo de Enoc congelado; Atom (al doble) saca un calendario redondo de 52 semanas que gira como un reloj; gag: pone su tarta de cumpleaños en él y, año tras año, la tarta resbala por las estaciones hasta acabar en la que no le toca, con la lluvia de otra estación encima.'],
  'curiosidad', []),
 ('en-hermon', None, 8, 9, ['vigilantes', 'asael'],
  ['C: doscientas luces aladas (siluetas) miran la tierra desde lo alto y bajan a la cima nevada del Hermón; se juntan en corro y juran (manos de luz unidas); gag: Atom se mete en la fila para jurar y, al verlo, retrocede de puntillas.',
   'C: la aldea antigua; Asael (silueta alada) enseña a sacar metal en una forja: salen una espada y, a la vez, pulseras y un tarrito de pintura de ojos; una persona sostiene la primera espada y se queda quieta mirándola.'],
  'misterio', []),
 ('en-gigantes', None, 10, 11, ['gigantes', 'sueno'],
  ['C: gigantes, siempre de lejos y de espaldas, recogen y se comen los campos enteros hasta dejarlos pelados; la tierra se agrieta y sube un rumor hacia el cielo; los Vigilantes, asustados, le dan a Enoc un rollo (la petición).',
   'C: Enoc sentado junto al río, al pie del Hermón, lee el rollo y se duerme; sueña que sube a un palacio de cristal y fuego; la respuesta llega como una puerta que se cierra; a lo lejos, nubes de lluvia.'],
  'misterio', []),
 ('en-mal', None, 12, 12, ['fijate2'],
  ['PAUSA: el sueño congelado; Atom (al doble) saca un pergamino con cuatro líneas (cuatro trazos) que se convierten en un libro gordo; luego una nube negra que viene «de fuera» y Atom que señala a lo lejos y se encoge de hombros.'],
  'misterio', []),
 ('en-judas', None, 13, 14, ['judas', 'agustin'],
  ['B: una casa de los primeros cristianos: alguien lee una carta en voz alta y los demás asienten; Tertuliano (chibi, Cartago) escribe y en un globo Noé mete un libro en el arca.',
   'B: Agustín (chibi, obispo) escribe en su mesa y aparta el libro; en un mapa del Occidente, las copias se apagan una a una; un cronista bizantino copia unas pocas páginas y luego, oscuridad.'],
  'calma', []),
 ('en-aksum', None, 15, 15, ['monje'],
  ['D: Aksum con sus estelas; monjes traducen; luego Debre Damo: la meseta, la cuerda de cuero, el monje copia letra a letra en piel de cabra con sus tintas mientras llueve fuera; gag: Atom intenta subir por la cuerda y se queda colgado dando vueltas.'],
  'calma', []),
 ('en-canon', None, 16, 16, ['fijate3'],
  ['PAUSA: el taller del monje congelado; Atom (al doble) pone en fila varias Biblias de distinto grosor y una más gruesa; gag: dos libros de recetas de dos ramas de la familia: en uno, la receta de la abuela; en el otro, una mancha.'],
  'calma', []),
 ('en-bruce', '1773', 17, 18, ['vuelta', 'ajmim'],
  ['A y E: Bruce en el barco con sus libros; regala uno al rey de Francia y al año siguiente lleva los demás a Gran Bretaña; el libro en una estantería que acumula polvo, con las estaciones que pasan por la ventana; en 1821, Laurence lo baja y empieza a traducir.',
   'E: Ajmim junto al Nilo: arqueólogos franceses sacan un pequeño códice; se pone al lado del etíope y los trazos coinciden; en la montaña, un monje sonríe (un sello de «aprobado»: una marca de verificación).'],
  'aventura', []),
 ('en-qumran', '1952', 19, 21, ['cueva', 'milik', 'fechas'],
  ['E: los acantilados de Qumrán; un beduino se descuelga hasta la cueva y la linterna barre un suelo cubierto de pedacitos de pergamino.',
   'E: la sala larga del museo de Jerusalén: Milik (chibi, sacerdote, gafas) mueve fragmentos con pinzas sobre mesas de cristal; golpe en la revelación: los trozos encajan y brillan; gag: Atom ayuda y acaba con un fragmento pegado en la frente.',
   'E: una línea del tiempo con los fragmentos del viaje por los cielos muy a la izquierda («−200»); los cinco libros como cinco piezas: uno, el de las Parábolas, se queda vacío con una interrogación.'],
  'asombro', ['milik+21.0']),
 ('en-fechar', None, 22, 22, ['fijate4'],
  ['PAUSA: la sala del museo congelada; Atom (al doble) pone en fila letras que cambian de forma como trajes de moda; gag: fecha una foto por sus colores y es una foto suya de pequeño con hombreras; luego una pantalla con una red de puntos que compara letras.'],
  'curiosidad', []),
 ('en-redes', None, 23, 24, ['redes', 'hermon'],
  ['F y móvil: el móvil con vídeos de gigantes y esqueletos; la foto del esqueleto gigante se desmonta en capas como un retoque («2002»).',
   'C: la cima del Hermón en 1869: Warren (chibi, uniforme) entre las ruinas de un templo romano encuentra la piedra con su inscripción (trazos griegos que no se leen); en un globo, el corro de los Vigilantes que se borra.'],
  'intriga', []),
 ('en-prohibido', None, 25, 25, ['fijate5'],
  ['PAUSA: el Hermón congelado; Atom (al doble) pone una pegatina de «prohibido» (círculo tachado) en un libro cualquiera y se forma una cola para comprarlo; luego le da la vuelta a la pegatina y la cola se va.'],
  'intriga', []),
 ('en-etiopia', None, 26, 26, ['henok'],
  ['D: hoy, una iglesia de montaña en Etiopía: un joven alumno de la escuela de la Iglesia lee un pergamino; un equipo etiope sube con cámaras y fotografía las páginas una a una; las fotos vuelan a muchas pantallas pequeñas.'],
  'ternura', []),
 ('en-cierre', None, 27, 28, ['pregunta', 'comentarios'],
  ['D y A: vuelta al principio: el códice en lo alto de la montaña; el mapa con Etiopía encendida durante mil años mientras Europa se apaga; Bruce que se lo lleva.',
   'F: Atom en su estudio pone el códice junto a un cálamo, mira a cámara y señala los comentarios.'],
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
