"""Reparto del episodio 55 (Ching Shih: la pirata que le ganó a un imperio y se retiró rica) en escenas
(escribe escenas.json). Una fila por escena: (id, cartela, frase_ini, frase_fin, [marcas], [guion visual], ánimo, golpes).
- Canon del 43 y del 45: relato a lo Farid humanizado, ATOM EN ESCENA y 4 PAUSAS «fíjate» (frases 10, 14, 24 y 27).
- Decorados (cs-comun.js): A Cantón, B el junco de la Bandera Roja, C la costa de las mil islas, D Vietnam, E la carta de
  la costa (el ancla visual), F el barco inglés, G la bahía de Lantau, H la residencia del virrey, I Cantón años después;
  J el estudio de las pausas (hm-comun.js).
- PRIMER PLANO = la miniatura (regla del 01/12/2026). NADA MORBOSO: las batallas, de lejos (humo y fogonazos); los
  castigos del código se dicen y no se enseñan; nada de la juventud de ella más allá de los farolillos del barco de flores.
  Personas reales: solo con hechos, sin caricatura (los gags van con objetos). Sin letras (las banderas sí: no son texto).
- SIN NÚMEROS EN PANTALLA SALVO EL AÑO (regla del usuario, 17/12/2026): ni personas ni barcos numerados, ni la cifra de
  la voz en un cartel; para enseñar cuántos son, que se vean (muchas velas, muchos chibis).
- Fallo 9 (apoyo, profundidad y escala): pies y cascos en su suelo o en su agua con su sombra o su reflejo, más cerca =
  más abajo; un junco grande mide diez chibis o más de largo.
- BANDA: Sol mixolidio, 104, instrumentos grabados (flauta solista y koto en el punteo), la celesta en los arpegios.
"""
import json, os

D = os.path.dirname(os.path.abspath(__file__))
BANDA = {'tono': 'sol', 'modo': 'mixolidio', 'tempo': 104, 'motivo': [0, 7, 9, 7, 4, 2, 4, 0], 'sampleado': True,
         'biblioteca': 'real', 'paleta': {'solista': 'flauta', 'punteo': 'koto', 'metal': 'trompa', 'madera': 'oboe',
                                          'aire': 'flauta_pan'}}
E = [
 ('cs-gancho', None, 1, 4, ['promesa', 'junco', 'nombre', 'pregunta'],
  ['B y C: PRIMER PLANO = la miniatura: ella (chibi adulta, túnica roja oscura y pañuelo en el pelo, recogido, sin tapar la cara) de pie en la popa alta de su gran junco, con la bandera roja ondeando y un brazo extendido dando una orden; alrededor, el mar del atardecer lleno de velas rojas de bambú, muchas, en varias distancias; al fondo, en el horizonte, dos barcos de guerra imperiales que viran para no acercarse; golpe en «woman».',
   'C y B: plano general desde lo alto del palo: cientos de velas rojas cerrando un círculo alrededor del junco; los botes de remos corriendo entre ellas; a lo lejos, humo de cañones de una armada que no consigue acercarse; corte a la cubierta: marineros chibi tensan cabos y ella señala con la mano, en el centro.',
   'E: la carta de la costa en el estudio: Atom (a escala de chibi) pone una ficha con bandera roja frente a Cantón; aparece un retrato pequeño en un marco con el nombre borrado (sin letras: un borrón de tinta), y Atom se rasca la cabeza; la barra del año marca 1809.',
   'H y B: la puerta roja de la residencia del virrey se abre despacio y la silueta de ella entra en la luz; corte a Atom en la cubierta del junco con una moneda de plata que gira a su alrededor como un electrón (la pregunta que se guarda para el final).'],
  'aventura', ['promesa+1']),
 ('cs-flores', '1801', 5, 7, ['canton', 'vietnam', 'costa'],
  ['A: el río de las Perlas en Cantón, de noche: los barcos de flores con sus farolillos rojos y amarillos, balcones de madera tallada, música (un músico chibi con un laúd), comerciantes que suben por una pasarela; ella, joven, sirve té en la cubierta de uno de ellos; GAG 1: Atom se abanica con un abanico de papel que se le cierra de golpe en la cara; al final, un capitán de mirada dura (Zheng Yi) sube a bordo y ella lo mira.',
   'D: un puerto de los Tây Sơn en Vietnam: juncos con banderas amarillas, un muelle de piedra, mercaderes que pesan botín en una balanza; Zheng Yi, más joven, recibe un estandarte de rango; corte: las banderas de los Tây Sơn bajan del mástil y una hilera de juncos pone rumbo al norte, hacia la costa china.',
   'C y E: la costa de las mil islas desde lo alto: islas verdes y escarpadas, calas, aldeas de pescadores sobre pilotes, y un único barco imperial lento que avanza entre la bruma; en la carta del estudio, Atom tapa con el dedo una cala y aparece otra al lado; corte al junco de Zheng Yi: ella, a su lado al timón, señala una cala escondida y él asiente.'],
  'curiosidad', []),
 ('cs-banderas', '1805', 8, 9, ['acuerdo', 'flota'],
  ['E y C: en la carta del estudio, seis fichas de colores (roja, negra, blanca, verde, azul, amarilla) que estaban amontonadas y chocando se reparten la costa, cada una en su tramo; corte a una cala al atardecer: seis juncos con banderas de esos colores abarloados, sus capitanes chibi en una mesa sobre cubierta, con un rollo de papel con sellos (sin letras) y ella y Zheng Yi en la cabecera.',
   'C y B: la Flota de la Bandera Roja pasa por delante de un muelle de pescadores: juncos de varios tamaños con cañones, botes de remos; en primer plano, la cubierta de un junco con su vida: una mujer cocina en un fogón, un niño juega con un barquito, ropa tendida en un cabo, una jaula con gallinas, un hombre que repara una red.'],
  'epico', []),
 ('cs-junco', None, 10, 10, ['fijate'],
  ['J y B: Atom en su estudio; GAG 2: sube y baja una persiana de bambú, y la persiana se convierte en la vela del junco, que se pliega igual, listón a listón; corte a un junco en corte transversal: los tabiques macizos dividen el casco, entra agua en un compartimento y el barco sigue a flote, tranquilo; Atom golpea con los nudillos un tabique.'],
  'asombro', []),
 ('cs-viuda', '1807', 11, 13, ['murio', 'zhangbao', 'codigo'],
  ['B y C: un junco con las banderas a media asta en un mar gris; los capitanes de la flota discuten en la cubierta, unos frente a otros; ella llega y, uno a uno, les estrecha la mano o les entrega un sello; al final todos se vuelven hacia ella y la bandera roja sube otra vez hasta arriba.',
   'B: Zhang Bao (chibi joven, pañuelo azul en la cabeza, camisa de pescador) trepa por los obenques con agilidad y da órdenes desde la cofa; abajo, ella cuenta monedas en una mesa de la cámara de popa con un ábaco, con mapas y cajas; los dos cruzan una mirada de socios.',
   'B: en la cubierta, un escribiente chibi apunta en un libro cada saco de arroz y cada cofre que suben a bordo (sin letras: trazos de pincel); los marineros hacen cola; uno intenta esconder un saquito bajo la camisa y el escribiente lo mira por encima de las gafas: el saquito vuelve a la pila.'],
  'intriga', []),
 ('cs-proteccion', None, 14, 14, ['fijate'],
  ['J y C: Atom en su estudio; GAG 3: estampa el sello de la flota en un pase de papel y el sello se le queda pegado en la mano, sacudiéndolo sin poder soltarlo; corte a un barco de sal que navega tranquilo con un pase rojo clavado en el mástil mientras un junco pirata pasa de largo; en tierra, una oficina pequeña con un mostrador donde un pescador paga y recibe su pase.'],
  'curiosidad', []),
 ('cs-prisionero', '1809', 15, 17, ['lancha', 'rescate', 'catalejo'],
  ['F y C: el Marquis of Ely, un mercante grande de la Compañía, fondeado; una lancha con Glasspoole (chibi joven, casaca azul de oficial y sombrero bicornio) y siete marineros rema hacia Macao (casas blancas y una iglesia en la colina); a la vuelta cae la niebla, el barco ya no está, y de la niebla salen tres juncos de velas rojas que los rodean.',
   'B: de noche, en la cubierta del junco: Glasspoole duerme acurrucado entre familias, cañones y jaulas; GAG 4: una gallina se le sube a la cabeza y se acomoda; de día, lo ponen a escribir una carta (sin letras) y la entregan a un bote que se aleja.',
   'B y F: un bote llega con el rescate: cofres de plata, fardos de tela y un catalejo; GAG 5: el catalejo pasa de mano en mano y cuando le llega a Atom solo ve una ceja enorme porque alguien mira por el otro lado; Glasspoole baja a la lancha y rema hacia su barco, que espera en el horizonte.'],
  'suspense', []),
 ('cs-lantau', None, 18, 20, ['virrey', 'cerco', 'viento'],
  ['C y A: la costa de día: soldados imperiales ponen barreras en una playa y en un muelle, y los campesinos cargan sacos de arroz tierra adentro, lejos del agua; desde un junco, ella mira con un catalejo la costa cerrada; en la carta del estudio, una línea de fichas imperiales tapa toda la orilla.',
   'G: la bahía de Lantau cerrada por montañas: dentro, la flota de velas rojas apretada; en la boca, juncos de guerra imperiales y unos barcos portugueses de casco oscuro y velas cuadradas disparan de lejos (humo y fogonazos, nunca de cerca); las balas levantan columnas de agua.',
   'G y B: de noche, el viento cambia; GAG 6: la veleta de un junco gira de golpe y Atom, agarrado a ella, gira con la veleta; las velas rojas se hinchan y la flota entera se escurre en fila por la boca de la bahía, sin luces, mientras los barcos enemigos disparan al aire a oscuras; golpe en «slipped».'],
  'suspense', ['viento+0.3']),
 ('cs-rendicion', '1810', 21, 23, ['negra', 'residencia', 'perdon'],
  ['E y C: en la carta del estudio, la ficha negra se separa de las demás y se va junto a las fichas imperiales; corte a un junco con bandera negra que arría su bandera junto a un barco imperial; ella, en su popa, lo mira desde lejos, pensativa, y guarda el catalejo.',
   'H: la residencia del virrey en Cantón: un patio con columnas rojas, faroles y guardias con lanzas; por la puerta entra ella, sin flota, con un grupo de mujeres y niños; los guardias se miran entre sí; dentro, Bai Ling (chibi mayor, túnica azul de funcionario, sombrero con botón) en su estrado se inclina hacia delante.',
   'H y C: sobre una mesa, un documento con sellos rojos (sin letras); fuera, en el puerto, los piratas dejan sus armas en montones ordenados y los juncos arrían las banderas rojas; Zhang Bao recibe un uniforme imperial y sube a un junco con la bandera del imperio.'],
  'ternura', []),
 ('cs-cuentas', None, 24, 24, ['fijate'],
  ['J y E: Atom en su estudio; GAG 7: mueve las cuentas de un ábaco cada vez más deprisa (las batallas que cuestan, la costa larga, los pescadores sin trabajo) hasta que las cuentas salen volando; en la carta, una balanza: en un platillo, un montón de cañones y barcos hundidos; en el otro, un pergamino con sello; la balanza se inclina hacia el pergamino.'],
  'calma', []),
 ('cs-vejez', '1822', 25, 25, ['fujian'],
  ['I: una casa tranquila en Fujian con un patio y un árbol; ella, mayor, con un niño de la mano, mira el mar desde la puerta; corte a Cantón años después: una calle con faroles y la casa de juego, con mesas, fichas de madera y gente jugando; ella, ya anciana, cuenta fichas en su mesa del fondo y sonríe.'],
  'calma', []),
 ('cs-leyenda', '1935', 26, 26, ['borges'],
  ['I y E: una biblioteca de Buenos Aires con estanterías altas: un escritor chibi (Borges, traje gris, bastón) escribe en un cuaderno junto a una lámpara (sin letras); de las páginas sale volando, como un humo, una flota de velas rojas que crece y crece hasta llenar la habitación.'],
  'curiosidad', []),
 ('cs-cifras', None, 27, 27, ['fijate'],
  ['J y C: Atom en su estudio con un catalejo, mirando una fila de barcos en la carta: primero muchos juncos grandes, luego botes de remos que se suman a la fila como si fueran barcos, y luego las fichas de todos los colores que se apilan; Atom aparta los botes con la mano y la fila se hace más corta, pero sigue siendo la mayor del mapa; la ficha roja queda en el centro.'],
  'calma', []),
 ('cs-cierre', None, 28, 29, ['acuerdas', 'pregunta'],
  ['B y C: otra vez la mujer en la popa del junco, al atardecer, con las velas rojas a su alrededor y las armadas a lo lejos; esta vez baja el brazo despacio y mira el horizonte; fundido al puerto de Cantón, con el sol poniéndose.',
   'E y J: Atom sentado en el borde de la carta de la costa, con la moneda de plata girando a su alrededor; una ficha roja y una ficha imperial juntas en el puerto de Cantón; Atom mira a cámara.'],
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
assert escenas[-1]['frase_fin'] == 29
json.dump({'banda': BANDA, 'escenas': escenas, 'lotes': []}, open(f'{D}/escenas.json', 'w'), ensure_ascii=False, indent=1)
print(len(escenas), 'escenas')
