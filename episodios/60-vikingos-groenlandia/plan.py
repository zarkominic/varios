"""Reparto del episodio 60 (Vikingos en Groenlandia: la colonia que desapareció) en escenas (escribe escenas.json).
Una fila por escena: (id, cartela, frase_ini, frase_fin, [marcas], [guion visual], ánimo, golpes).
- Relato humanizado, ATOM EN ESCENA y las PAUSAS «fíjate» (frases 7, 9, 11, 15 y 19).
- Decorados (vg-comun.js): A la iglesia de Hvalsey (por fuera y por dentro; 1408, 1723 y hoy), B el fiordo y la granja de Erik,
  C la playa de las morsas y la barca, D el establo y el prado en primavera, E el lago y la orilla que se inunda (corte de la
  tierra), F la colonia occidental vacía, G el barco de 1406 y el embarcadero, H la costa de Egede (1721), las montañas de hielo
  y la costa este, I la granja bajo la arena; J el estudio de las pausas (hm-comun.js) con una maqueta de Groenlandia.
- El hilo visual: LA MISMA IGLESIA en cada época. PRIMER PLANO = la miniatura (regla del 01/12/2026).
- NADA MORBOSO: ni tumbas a la vista ni el quemado de 1407. Sin letras. SIN NÚMEROS EN PANTALLA SALVO EL AÑO.
- Lo que solo cuentan las sagas (los barcos de Erik) lleva borde de sueño. ESCENAS DE 3 PÁRRAFOS COMO MUCHO.
- CÁMARA POR PLANO (norma del 59): camara.py. PORTADA con el estilo nuevo (norma del 60): un personaje enorme y UN objeto.
- BANDA: Sol dórico, 88, instrumentos grabados (violín solista, como el de una boda; arpa en los arpegios: sin celesta).
"""
import json, os

D = os.path.dirname(os.path.abspath(__file__))
BANDA = {'tono': 'sol', 'modo': 'dorico', 'tempo': 88, 'motivo': [0, 7, 9, 10, 7, 5, 3, 2], 'sampleado': True,
         'biblioteca': 'real', 'paleta': {'solista': 'violin', 'punteo': 'guitarra', 'metal': 'trompa',
                                          'madera': 'oboe', 'aire': 'flauta', 'color': 'arpa'}}
E = [
 ('vg-gancho', None, 1, 3, ['promesa', 'boda', 'busca'],
  ['A: PRIMER PLANO = la miniatura: un vikingo groenlandés enorme (chibi, barba, capucha de lana, capa) delante de la iglesia de piedra vacía, entre témpanos; la nieve cruza el cuadro y él se desvanece como vaho; queda la iglesia sola.',
   'A: la misma iglesia en 1408, llena y con velas: Atom entra entre los invitados con una capucha que le queda grande (GAG 1: se le cae sobre los ojos y saluda al muro); los novios, de espaldas; por la ventana del este, el fiordo y los primeros copos; las velas se apagan una a una.',
   'A: corte a la iglesia vacía siglos después, sin techo y con hierba; Atom sigue con la capucha y el sitio de cada invitado es ahora una mata; una sombra con sombrero negro (Egede) pasa por la puerta sin mirar.'],
  'misterio', ['promesa+1.1']),
 ('vg-erik', '985', 4, 5, ['erik', 'barcos'],
  ['B: Erik el Rojo (chibi, pelo y barba rojos) al timón, con la costa de Islandia encogiéndose detrás; dobla un cabo de hielo y aparece un fiordo verde; GAG 2: le enseña a unos vecinos islandeses un puñado de hierba como si fuera un tesoro y tapa con el pie un trozo de hielo.',
   'B: con borde de sueño, la flota en mar gruesa con vacas y ovejas a bordo; varias velas se quedan atrás en la niebla; corte a la granja de turba de Erik junto al fiordo; corte a la maqueta de Groenlandia: dos luces en la costa oeste, una más arriba y otra más abajo.'],
  'aventura', []),
 ('vg-morsas', None, 6, 7, ['morsas', 'fijate'],
  ['C: una barca de seis remos entre témpanos azules; la playa del norte llena de morsas que se desperezan; GAG 3: Atom rema al revés que los demás y la barca da una vuelta; corte a un taller europeo donde una persona talla una pieza de ajedrez en marfil junto a la cruz de un obispo.',
   'C y J: en el estudio, Atom ordena colmillos sobre una mesa, del más grande al más pequeño, con una maqueta de la costa donde la barquita sube cada vez más al norte; corte al puerto de Bergen, donde un comerciante descarga un colmillo de elefante y deja a un lado los de morsa.'],
  'asombro', []),
 ('vg-invierno', None, 8, 9, ['heno', 'fijate'],
  ['D: el establo de piedra y turba por dentro, con las vacas pequeñas en sus cubículos y el montón de heno que baja; corte al prado en primavera: cuatro vecinos sacan en brazos una vaca flaca y contenta; GAG 4: Atom intenta ayudar y acaba él encima del montón que llevan.',
   'E: científicos en una balsa sobre un lago junto a unas ruinas sacan un tubo de barro a capas; Atom acerca una lupa; corte al mismo prado siglo a siglo: la nube pasa de largo, la hierba amarillea y el montón de heno es cada vez más bajo.'],
  'calma', []),
 ('vg-mar', None, 10, 11, ['sube', 'sofa'],
  ['E: marea en calma: el agua entra por un prado hasta la puerta de un almacén de piedra; una niña aparta su banco dos veces; detrás, el glaciar avanza; Atom mira el hielo, mira el agua y se rasca la cabeza.',
   'J y E: en el estudio, GAG 5: un bloque de hielo enorme se sienta en el sofá junto a Atom y el sofá se hunde: el vaso de agua se inclina hacia el hielo; corte a la tierra en corte: el hielo hunde el suelo y el mar se abomba hacia él, con la Luna y la marea al lado; corte a los prados verdes que se van tapando.'],
  'curiosidad', []),
 ('vg-vacia', '1350', 12, 13, ['nadie', 'ultimos'],
  ['F: niebla en un fiordo; Ívar Bárdarson (chibi, hábito y capucha) y los hombres de dos barcos llegan a unas granjas con las puertas abiertas; llama y solo responde el eco; por el prado, vacas y ovejas sueltas; GAG 6: una oveja se asoma a la ventana de una casa como si fuera la dueña.',
   'F: los dos barcos vuelven cargados y en silencio con el fiordo vacío detrás; corte al embarcadero de la colonia del sur: una familia mira el horizonte, pasan las estaciones y no llega ninguna vela; en la maqueta se apaga la luz de arriba.'],
  'suspense', ['nadie+17.2']),
 ('vg-boda', '1406', 14, 16, ['vela', 'fijate', 'adios'],
  ['G: una vela en el horizonte; una niña corre por la orilla y avisa a todos; el barco maltrecho entra entre témpanos y bajan los islandeses, entre ellos Thorstein (chibi, capa azul) y Sigrid (chibi, trenzas, vestido rojo).',
   'A: la boda por dentro, desde el altar: los novios se dan la mano, un cura los bendice, los vecinos cantan; corte a Islandia años después: sobre una mesa, una carta y testigos que ponen su sello en la cera uno tras otro; GAG 7: Atom también quiere sellar, y se le queda la cera pegada a la capucha, que todavía lleva puesta.',
   'G: 1410: el barco suelta amarras con los novios en la popa; en la orilla, la gente saluda y se va haciendo pequeña; la cámara se queda en la orilla, no en el barco; las luces de las casas, una a una, entre la nieve.'],
  'ternura', []),
 ('vg-egede', '1721', 17, 19, ['pastor', 'ruinas', 'fijate'],
  ['H: Noruega: Hans Egede (chibi, traje negro, golilla blanca) lee a la luz de una vela con un mapa viejo; corte a la costa de Groenlandia: baja del barco con Gertrud Rask y sus hijos; una familia inuit les sale al encuentro y señala hacia unas piedras.',
   'A y H: Egede ante la iglesia sin techo, de pie justo donde estuvieron los novios; mira el sol, mira el mapa y marca el lado oeste; señala al otro lado de las montañas de hielo; GAG 8: Atom, detrás, señala el suelo con las dos manos y nadie lo mira.',
   'H: caballos abrigados bajan de un barco y se quedan en la playa, delante de una pared de hielo, mirándola; un caballo mira a Atom; unos hombres suben a pie y arriba solo hay hielo hasta el horizonte; corte a la costa este: un explorador en una barca de pieles con remeras groenlandesas pasa ante acantilados sin una sola piedra puesta; corte a la maqueta: las dos luces, las dos en el oeste.'],
  'intriga', ['fijate+20.7']),
 ('vg-granja', None, 20, 21, ['puerta', 'marcharon'],
  ['I: la granja bajo la arena, en la colonia de arriba (en la maqueta parpadea la luz que ya estaba apagada): arqueólogos con palas y pinceles descubren un umbral; corte a la misma casa el último día: una mujer barre, dobla una manta, deja un cuenco boca abajo y cierra la puerta.',
   'I y G: barca a barca, los jóvenes se marchan y en el prado quedan cada vez menos personas con la guadaña; corte con borde de sueño a una tormenta en el mar del norte, con una barca de seis remos entre las olas; la orilla con una sola lámpara encendida.'],
  'misterio', []),
 ('vg-cierre', None, 22, 24, ['hoy', 'finales', 'pregunta'],
  ['A: la iglesia hoy, sin techo, con sol; una visitante entra y mira por la ventana del este; corte a unas ovejas en un prado verde y a una familia groenlandesa que abre una cerca de alambre junto a unas piedras antiguas.',
   'A: por la misma puerta, la fiesta de 1408 vuelve un instante, transparente y dorada: música, los novios, los vecinos; y se va con el viento.',
   'A: Atom se quita la capucha, la deja doblada en el banco de piedra y sale a la orilla; mira la vela que se aleja y mira a cámara.'],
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
