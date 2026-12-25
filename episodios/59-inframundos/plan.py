"""Reparto del episodio 59 (Inframundos: por qué dos culturas enterraron mercurio) en escenas (escribe escenas.json).
Una fila por escena: (id, cartela, frase_ini, frase_fin, [marcas], [guion visual], ánimo, golpes).
- Relato humanizado, ATOM EN ESCENA y 4 PAUSAS «fíjate» (frases 10, 13, 16 y 19).
- Decorados (in-comun.js): A el río de mercurio (el primer plano), B Teotihuacán, C la tumba de Qin Shi Huang, D el pozo de
  1974 y la colina, E el Hipogeo de Malta, F Derinkuyu; G el estudio de las pausas (hm-comun.js), con una maqueta de la
  tierra en corte a la que en cada pausa le aparece un piso más abajo (el hilo visual).
- PRIMER PLANO = la miniatura (regla del 01/12/2026). NADA MORBOSO: ni huesos ni enterrados vivos. Sin letras.
- Lo que nadie ha visto (los ríos de la tumba china) lleva borde de sueño: es lo que dice la crónica, no un hecho.
- SIN NÚMEROS EN PANTALLA SALVO EL AÑO. ESCENAS DE 3 PÁRRAFOS COMO MUCHO; el cierre lleva 4, el último corto.
- CÁMARA POR PLANO desde el reparto (norma del 59): camara.py.
- BANDA: Re menor, 76, instrumentos grabados (corno inglés solista, arpa en los arpegios: sin celesta).
"""
import json, os

D = os.path.dirname(os.path.abspath(__file__))
BANDA = {'tono': 're', 'modo': 'menor', 'tempo': 76, 'motivo': [12, 7, 8, 5, 7, 3, 2, 0], 'sampleado': True,
         'biblioteca': 'real', 'paleta': {'solista': 'corno_ingles', 'punteo': 'guitarra', 'metal': 'trompa',
                                          'madera': 'clarinete', 'aire': 'flauta', 'color': 'arpa'}}
E = [
 ('in-gancho', None, 1, 3, ['promesa', 'cerrada', 'pregunta'],
  ['A: PRIMER PLANO = la miniatura: una gruta enorme con un río de mercurio que brilla como un espejo; en una orilla, un sacerdote de Teotihuacán (chibi, tocado de plumas, capa) alza una antorcha; en la otra, el primer emperador de China (chibi, corona de hilera de cuentas, túnica negra y roja) con un farol; los dos se reflejan en el río y no se ven; golpe en «mercury».',
   'B y C: el final del túnel de Teotihuacán con el paisaje en miniatura y las gotas de plata; corte, con borde de sueño, a la sala de la tumba china: ríos de plata entre maquetas de palacios bajo un techo de estrellas; corte a la colina de hoy, verde y cerrada.',
   'G: en el estudio, Atom ata una cuerda y enciende un farol junto a la maqueta de la tierra en corte, con cuatro agujeros en la superficie; se asoma a uno, mira a cámara y se descuelga.'],
  'misterio', ['promesa+0.7']),
 ('in-tunel', '2003', 4, 6, ['lluvia', 'estrellas', 'paisaje'],
  ['B: lluvia sobre la Ciudadela de Teotihuacán, con el templo de la Serpiente Emplumada al fondo; un agujero en el suelo; Sergio Gómez (chibi, casco, impermeable) baja atado a una cuerda que sujetan tres compañeros; corte al fondo: su linterna descubre un túnel cerrado a los dos lados por piedras enormes; GAG 1: Atom baja en la misma cuerda y se queda girando como una peonza.',
   'B: el túnel por dentro, medio lleno de tierra y piedras que el equipo saca en cubos; Gómez acerca la luz a la pared y el polvo mineral se enciende como un cielo de estrellas; Atom apaga su farol para verlo mejor.',
   'B: el final del túnel: el paisaje en miniatura con montañas y valles, y en los huecos, gotas de mercurio que tiemblan; corte a Teotihuacán en ruinas, con dos mexicas que llegan por la calzada y se quedan mirando las pirámides.'],
  'asombro', []),
 ('in-emperador', '210', 7, 8, ['emperador', 'cronista'],
  ['C: el palacio de Qin hacia el 210 a. C.: Qin Shi Huang (chibi) recibe de un médico una bandeja con frascos; por la ventana, una colina en obras con cientos de luces; GAG 2: la fila de médicos con frascos da la vuelta a la sala y Atom está el último con un vaso de agua.',
   'C: el escritorio de Sima Qian (chibi, túnica azul, barba): escribe con pincel en tiras de bambú (trazos, no letras) y de las tiras sube, con borde de sueño, la sala de la tumba: techo de estrellas, ríos de mercurio que mueven unas ruedas, barquitos y palacios.'],
  'intriga', []),
 ('in-colina', '1974', 9, 11, ['pozo', 'fijate', 'abrir'],
  ['D: campo seco con la colina verde al fondo; tres campesinos chinos (chibis) cavan un pozo; sacan un brazo y un torso de barro de tamaño real; GAG 3: Atom intenta encajar las piezas y pone el brazo donde va la cabeza; corte a la fosa con filas de guerreros de terracota que se pierden en la oscuridad.',
   'G y D: en el estudio, la maqueta en corte enseña la colina con la sala cerrada; Atom clava varitas en la tierra y las de encima de la sala se tiñen de plata; corte a la colina de noche: científicos con un haz láser que cruza el aire sobre la colina y, con borde de sueño, unos hilos de vapor de plata.',
   'D: la fosa: dos arqueólogos limpian con pincel un guerrero todavía rojo, verde y azul; la pintura se riza y cae en copos y el color se apaga; GAG 4: Atom intenta pegar un copo con el dedo y se le queda pegado a él; corte a la colina cerrada, con un guardia y una verja.'],
  'suspense', ['pozo+0.55']),
 ('in-mercurio', None, 12, 13, ['cinabrio', 'fijate'],
  ['A: un taller antiguo con brasas: una persona artesana calienta una piedra roja en un cuenco tapado y en la tapa se forman gotas de plata que ruedan y se juntan; en la gota grande se ve la cara de Atom deformada; corte a la gruta del río de plata a oscuras.',
   'G: en el estudio, Atom delante de la pizarra: átomos de hierro que se dan la mano y forman una reja dura; átomos de mercurio que abrazan sus electrones y resbalan unos sobre otros; GAG 5: Atom intenta apilar gotas como ladrillos y se le escurren; un tarro cerrado con tapa y guantes al lado.'],
  'curiosidad', []),
 ('in-malta', '1902', 14, 16, ['cisterna', 'templo', 'fijate'],
  ['E: una obra en Malta en 1902 con casas de piedra dorada a medio hacer; dos obreros (chibis, gorra) rompen el fondo de un depósito de agua y el pico se les cae al vacío; corte por debajo: las salas talladas en la roca, a oscuras.',
   'E: la sala principal del Hipogeo, con puertas y techos tallados como un templo; con luz de lámpara, gente neolítica la talla con cuernos y piedras (sin metal); corte a la figurita de la mujer dormida en su nicho; GAG 6: Atom la ve, bosteza y se tapa la boca para no despertarla.',
   'E y G: una persona canta en la sala y las ondas recorren la sala con espirales rojas en el techo; corte al estudio: Atom canta en una ducha con ondas que rebotan y se suman; la maqueta tiene un piso más.'],
  'calma', []),
 ('in-pared', '1963', 17, 18, ['pared', 'ciudad'],
  ['F: una casa de Derinkuyu en 1963: un vecino (chibi, bigote, chaleco) tira una pared con un mazo; detrás, una habitación tallada; corte al pasillo y a la escalera que baja; GAG 7: el farol de Atom ilumina escalón tras escalón y él se sienta a descansar en mitad de la bajada.',
   'F: la ciudad en corte, piso a piso: establo con cabras, cocina con humo, bodega con tinajas, iglesia con cruz tallada; familias bizantinas bajan con animales y bultos; arriba, un ejército de lejos levanta polvo en la llanura.'],
  'aventura', ['pared+0.8']),
 ('in-refugio', '1909', 19, 20, ['fijate', 'noche'],
  ['G y F: la maqueta en corte: Atom suelta una pluma en un pozo y el aire la lleva de piso en piso; corte al pasillo: dos vecinos hacen rodar la piedra redonda y cierran el paso; GAG 8: Atom se ha quedado del lado de fuera y llama con los nudillos.',
   'F: un pueblo vecino en 1909, al anochecer: familias con mantas y faroles entran en una puerta tallada; dentro, una madre arropa a dos niños junto a una lámpara; un estudioso inglés (chibi, sombrero, cuaderno) escucha a una anciana a la puerta.'],
  'ternura', []),
 ('in-cierre', None, 21, 24, ['acuerdas', 'conocieran', 'colina', 'pregunta'],
  ['A: tres vistas del mundo de arriba, cada una con su luz: un manantial que sale de una roca, una semilla que se entierra y brota, el sol que se hunde en el horizonte y vuelve a salir.',
   'A: otra vez la gruta del primer plano, ahora de más cerca: el sacerdote y el emperador se inclinan a la vez sobre el río de mercurio, cada uno en su orilla, y sus reflejos se tocan.',
   'D: la colina del emperador hoy, al atardecer, con árboles y gente que pasea; la cámara baja por la tierra y, con borde de sueño, aparece a oscuras el río de plata, que brilla un instante.',
   'G: en el estudio, la maqueta tiene ya todos sus pisos; Atom deja el farol encendido junto a una puertecita cerrada y mira a cámara.'],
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
