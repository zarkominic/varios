"""Reparto del episodio 51 (Dune, resumen: todo lo que pasó antes de la Parte Tres) en escenas (escribe escenas.json).
Una fila por escena: (id, cartela, frase_ini, frase_fin, [marcas], [guion visual], ánimo, golpes).
- Canon del 43 al 50: relato hablado, ATOM EN ESCENA y 5 PAUSAS «fíjate» (frases 6, 10, 16, 18 y 22).
- Regla del 01/12/2026: el PRIMER PLANO enseña lo que promete la miniatura (Paul de pie sobre un gusano bajo las dos lunas).
- Decorados: A el planeta de arena (du-comun.js), B la ciudadela de Arrakeen, C Caladan y D el sietch (pa-comun.js),
  E Giedi Prime y F el campo imperial al pie de la Muralla Escudo (nuevos, dr-comun.js) y G el estudio de las pausas
  (hm-comun.js).
- DERECHOS: nada de las películas (ni actores, ni vestuario, ni naves, ni el diseño de sus gusanos): personajes por sus
  atributos, como en el 44 y el 46. Nada morboso: las muertes se cuentan, de lejos y con luz.
- BANDA: Do menor, 84, instrumentos grabados (chelo solista), la celesta en los arpegios agudos.
- Los golpes, en la palabra exacta de la voz real: «everything» (gancho), «daughter» (el secreto) y «Holy War» (la guerra).
"""
import json, os

D = os.path.dirname(os.path.abspath(__file__))
BANDA = {'tono': 'do', 'modo': 'menor', 'tempo': 84, 'motivo': [0, 3, 5, 7, 8, 7, 5, 0], 'sampleado': True, 'biblioteca': 'real',
         'paleta': {'solista': 'chelo', 'metal': 'trompa', 'madera': 'fagot', 'aire': 'flauta'}}
E = [
 ('dr-gancho', None, 1, 3, ['promesa', 'historia', 'destripes'],
  ['A: PRIMER PLANO = la miniatura: Paul de pie sobre el lomo de un gusano gigante bajo las dos lunas, la capa al viento; el gusano asoma de la arena y la cámara sube hasta él.',
   'A y C: una cinta de cine que se desenrolla por la arena con sus fotogramas: la caja y la aguja, el palacio, el gusano y la cosechadora, el duelo, la guerra; Atom camina sobre la cinta como sobre un puente.',
   'G: Atom en su estudio tapa con una mano un cartel con un «3» (sin letras) y con la otra señala la cinta: «solo lo que ya viste».'],
  'epico', ['promesa+3.88']),
 ('dr-caladan', None, 4, 5, ['caladan', 'prueba'],
  ['C: Caladan: el castillo junto al mar en una tormenta; Paul, en su cuarto, sueña con un desierto (la ventana se llena de arena) y con una chica de ojos azules; Jessica, con su manto de la orden, mira desde la puerta.',
   'C: la sala de la prueba: la anciana con su velo, la caja negra, la mano de Paul dentro, la aguja junto al cuello (sin sangre); el sudor, la vela que tiembla; al final la anciana sale y se apoya en la pared.'],
  'misterio', []),
 ('dr-miedo', None, 6, 6, ['fijate1'],
  ['PAUSA: la sala congelada; Atom (al doble) dibuja una gráfica del corazón que sube y luego baja con tres flechas de aire (dos cortas, una larga); gag: mete la mano en una caja de zapatos para imitar la prueba, la saca al segundo y se sopla los dedos.'],
  'misterio', []),
 ('dr-arrakis', None, 7, 9, ['arrakis', 'llegada', 'traje'],
  ['A y B: el emperador (silueta en su trono, de lejos) entrega un pergamino; la flota de los Atreides baja hacia el planeta de arena; el palacio de Arrakeen con su jardín de palmeras regado mientras fuera la gente hace cola por agua.',
   'A: la cosechadora de especia en las dunas, la arena que tiembla, el gusano que se la traga entera mientras las naves del duque sacan a los trabajadores (de lejos, sin daño).',
   'A: un Fremen con su destiltraje: corte del traje como una lámina de ciencias con las gotas que circulan hasta el tubo de la boca.'],
  'aventura', []),
 ('dr-agua', None, 10, 10, ['fijate2'],
  ['PAUSA: el desierto congelado; Atom (al doble) enseña la Estación Espacial con sus tubos y un vaso de agua que da la vuelta entera; gag: prueba la pajita del destiltraje, pone cara de asco y luego se encoge de hombros.'],
  'aventura', []),
 ('dr-traicion', None, 11, 13, ['yueh', 'diente', 'huida'],
  ['B y E: el médico, solo en un pasillo, mira la foto de su mujer y baja una palanca; el escudo azul del palacio se apaga; por la ventana, las naves de los Harkonnen y los Sardaukar, de lejos, con luces rojas.',
   'B y E: la mesa larga del barón en la penumbra; el duque sentado y quieto al otro extremo, el diente; una nube verde que llena la sala (sin muertos a la vista); el barón se eleva y escapa por arriba.',
   'A: una nave deja caer a Paul y a Jessica en el desierto de noche; al día siguiente, en una estación de roca, Duncan de espaldas con su espada frente a una puerta mientras ellos huyen; al final, solo dos figuras en las dunas.'],
  'suspense', []),
 ('dr-fremen', None, 14, 15, ['fremen', 'ritmo'],
  ['D y A: los Fremen aparecen en las rocas; Chani se baja el velo; el corro del duelo con cuchillos (de lejos; Jamis cae fuera de plano); esa noche, Paul solo mirando las lunas.',
   'A: Paul aprende a caminar sin ritmo (pasos desiguales marcados en la arena); el martilleador clavado golpea, la arena vibra a lo lejos.'],
  'calma', []),
 ('dr-lombrices', None, 16, 16, ['fijate3'],
  ['PAUSA: el desierto congelado; Atom (al doble) en un bosque de pinos de Florida: un hombre frota una estaca con una barra de hierro y las lombrices salen del suelo; un topo de juguete; gag: Atom golpea su propia estaca y le sale una avalancha de lombrices alrededor de los zapatos.'],
  'calma', []),
 ('dr-kynes', None, 17, 17, ['kynes'],
  ['A: un recuerdo con borde de sepia: Liet-Kynes con su cuaderno junto a una plantita protegida por una piedra; en su cuaderno, el planeta verde; luego su silueta sola en una duna, clava un martilleador y a lo lejos se alza la arena (sin violencia, el gusano solo como ola de arena).'],
  'calma', []),
 ('dr-verde', None, 18, 18, ['fijate4'],
  ['PAUSA: Atom (al doble) ante una ladera de la meseta de Loess pelada y con barrancos; las terrazas aparecen escalón a escalón y la ladera se vuelve verde; el río pasa de marrón a azul; gag: Atom planta un arbolito y la colina de detrás se vuelve verde de golpe.'],
  'calma', []),
 ('dr-muaddib', None, 19, 21, ['usul', 'jessica', 'feyd'],
  ['A: Paul con los ganchos sobre el lomo del gusano, la tribu que salta y grita en las dunas; Chani a su lado; gag: Atom intenta subir con dos ganchos y acaba colgado boca abajo, dando botes.',
   'D: Jessica bebe de un cuenco brillante en la cueva y cae; se levanta con los ojos azules; una lucecita en su vientre (Alia); luego, de pie ante las tribus del sur.',
   'E: Giedi Prime en blanco y negro: torres afiladas, el sobrino del barón saluda a una multitud (siluetas); en Arrakis, los Fremen saltan sobre una cosechadora y la arena se la traga.'],
  'aventura', []),
 ('dr-azafran', None, 22, 22, ['fijate5'],
  ['PAUSA: Atom (al doble) en un campo de flores moradas de otoño; unos recolectores (siluetas) cogen las flores a mano; de cada flor salen tres hilillos rojos que caen en una balanza de un gramo, que se llena muy despacio (un contador de flores sube a «150»); gag: Atom va a echar una pizca a su olla, ve el precio en la etiqueta, se le caen los ojos al suelo y devuelve los hilillos uno a uno al frasco.'],
  'intriga', []),
 ('dr-sur', None, 23, 25, ['sur', 'secreto', 'muralla'],
  ['A y D: el sietch arrasado (humo de lejos, sin cuerpos); Paul baja al sur por el desierto; bebe el Agua de Vida y cae; Chani mezcla sus lágrimas con el agua brillante y se la da.',
   'D: Paul despierta con los ojos azules y un remolino de futuros a su alrededor; un árbol genealógico que une a Jessica con el barón (un hilo rojo); el consejo del sur que ruge.',
   'F: Paul y Gurney ante un depósito de roca con las atómicas; la Muralla Escudo estalla en una nube de luz (sin muertos); los gusanos entran en la tormenta con los Fremen encima; el campamento del emperador al pie de la montaña.'],
  'intriga', ['secreto+9.32']),
 ('dr-duelo', None, 26, 27, ['duelo', 'guerra'],
  ['F: el barón cae fuera de plano; Paul ante el emperador señala a Irulan mientras Chani mira; el duelo a cuchillo con Feyd-Rautha en siluetas contra el cielo; Irulan inclina la cabeza; gag: Atom mira desde detrás de una tienda, con los dedos abiertos delante de los ojos.',
   'F y A: las naves de las Grandes Casas en órbita se encienden; Paul alza el brazo y los Fremen corren hacia las naves; Chani se aleja sola por las dunas, clava el martilleador y el gusano asoma tras ella.'],
  'epico', ['guerra+10.24']),
 ('dr-cierre', None, 28, 30, ['parte3', 'advertencia', 'comentarios'],
  ['A y B: años después: el palacio de Arrakeen enorme y lleno de estandartes; Paul en un trono, solo; una sombra que cambia de cara en un pasillo (el cambiaformas, sin rostro); Atom tapa la escena con un telón: «no más».',
   'G: Atom en su estudio pone un cartel de advertencia (un triángulo con una exclamación) sobre un retrato de un líder que sonríe, y la gente detrás camina sin mirar adónde.',
   'G: Atom mira a cámara junto a un libro con dos lunas en la tapa y señala los comentarios.'],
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
