# Encuadres y cámara del ep63: el reparto de los planos (115)
Regla: dentro de una escena un encuadre + cámara no se repite nunca; en el episodio, dos veces como mucho y nunca en escenas vecinas. Los planos se cortan
por ORACIONES y comas de la voz inglesa real. La línea TIEMPOS REALES de cada escena ya trae el corte de cada plano medido en la voz: úsala tal cual (como mucho
±0,3 s); ninguno pasa de 7,2 s.
Notación: función/encuadre/cámara · qué pasa · año de la barra (null = sin barra) · → CÁMARA (la pone camara.py después, zoom 1,1–1,3: TÚ NO LA PROGRAMAS,
pero deja aire hacia donde va y pon ahí la acción).
ORDEN DE DIBUJO: fondo → actores (de lejos a cerca: quien pisa más abajo, después) → <x>Delante con LAS MISMAS opciones → lo que está delante de todo
(T.lluvia, T.sueno_). Nadie flota.
BASES (nuevo desde el 63): los decorados apuntan sus bases con R.base; LO QUE PINTA LA ESCENA Y PISA EL SUELO (un baúl, una cubeta, un altar, una
bicicleta) TAMBIÉN: R.base([x0, y0, x1, y1, 'nombre']) en cada fotograma. En el 62 los dos fallos de orden que se escaparon fueron cosas de la escena.
LO QUE SE LEE A 320 PX: cada plano tiene UNA cosa que se mira, de 40 px o más, y pasa en ella la acción de la frase.
BRAZOS: quien sostiene algo, R.actor(…, { sostiene }) y el objeto en .mano. Un brazo suelto: T.brazo con codo, 45 px como mucho, sin cruzar lo de delante.
MANOS: T.mano (14 px). Nada de figuras a escala 3 con manos nuevas.
EL AÑO es el único número en pantalla; nada de contadores, pesos, medidas ni precios. Cartelas: solo mz-puerta (1519) y mz-durero (1520). Los primeros 1,4 s
de esas dos escenas los tapa la cartela.
EL HILO: EL SOL DE ORO (T.solOro) y LA BARRA (T.barraOro), siempre con esas piezas. Atom en escena (T.AT), que vive lo que se cuenta: no habla con globos ni
señala mirando a cámara como un presentador.
NADA MORBOSO: ni heridos, ni cuerpos, ni sacrificios, ni tormento. Lo que es leyenda o solo contó alguien lleva T.sueno_.
NO COPIAR de otros episodios: los guardias en pareja y el ovillo (62), la barca con cocodrilo (62).
GAGS (6): el sol que rueda y le plancha el sombrero a Atom (puerta 5) · el sombrero tapiado en la pared (puerta 16) · la botella que hunde la mesa
(canales 8) · la multa (kanab 10) · la manguera (caracol 2) · los anillos (cierre 9).
Personajes: ELENCO_MZ. Moctezuma libre, moctezumaMZ; preso, moctezumaDiademaMZ. Bernal joven bernalMZ (bernalSinCascoMZ en el agua y en el puesto), viejo
bernalViejoMZ. Félix con casco amarillo felixMZ y, contratado, felixNuevoMZ. Crystal en 1914 crystalMZ y en 1922 crystal22MZ. Los de Cuba, cubano1MZ y cubano2MZ;
cargados de barras, cubanoCargado1MZ y cubanoCargado2MZ.

## mz-gancho (filas 1–3; marcas promesa, huida, utah)
TIEMPOS REALES de la voz (segundos de la escena, dura 49.3): 1 en 0.00 (6.1 s) · 2 en 6.06 (6.6 s) · 3 en 12.64 (5.6 s) · 4 en 18.28 (4.8 s) · 5 en 23.12 (4.8 s) · 6 en 27.88 (4.0 s) · 7 en 31.87 (4.6 s) · 8 en 36.50 (3.6 s) · 9 en 40.10 (3.5 s) · 10 en 43.60 (5.7 s)
1 «Montezuma's gold was lost» oro/montana · LA MINIATURA EN MOVIMIENTO: Moctezuma ENORME (figura ×4, x 6, suelo 196) mira cómo se hunde la montaña de oro; con «lost in one rainy night» baja de golpe y una barra cae al agua; T.lluvia · null · → alejar desde el sol de oro
2 «Montezuma ruled the Aztecs» ciudad/lago/dia · Moctezuma, de espaldas en el cerro, mira su ciudad; con «right where Mexico City is» aparece en líneas de luz la ciudad de hoy (o.hoy) y se va · 1520 · → recorrer a la derecha
3 «and in the summer of 1520» aposentos/porton · la puerta se entreabre, un casco se asoma a los dos lados, sale el primero de puntitas y le siguen dos con bultos; el perro levanta una oreja · 1520 · → acercar a la puerta
4 «tried to sneak away at night» calzada/fila/cerca · dos soldados grandes (figura ×2) vienen hacia nosotros con barras que asoman de las botas y de la ropa; a uno se le escapa una y la caza en el aire · 1520 · → alejar desde la barra
5 «They had to cross several canals» calzada/canal · frenan en seco en el corte, el de atrás empuja al de delante; las canoas con antorchas llegan por los dos lados · 1520 · → recorrer a la derecha
6 «and gold is so heavy» agua/corte/general · la barra cae derecha al fondo con su estela y se clava en el lodo; arriba, una cara que la busca · 1520 · → bajar con la barra
7 «Ever since, people have looked for it» calle/corte (dia) · Atom, a cuatro patas en la banqueta, escucha el suelo con un vaso; pasa el metro y, más abajo, brillan las barras · 2026 · → bajar hasta el lodo
8 «and even in a pond in Utah» estanque/roca/general · Child mete la manguera en la laguna y Atom trae la llave de arranque · 1990 · → acercar a la bomba
9 «when a snail turned up» estanque/bomba/cerca · el caracol sube a la manguera y la mano que iba a la palanca se queda quieta a un palmo · 1990 · → acercar al caracol
10 «How much of that gold» mapa/norte · la línea de puntos sale de la ciudad del lago; Atom la sigue a pie, cuesta arriba, y se para a secarse la frente con «so far away» · null · → recorrer hacia arriba

## mz-puerta (filas 4–6; marcas sol, pared, tesoro; cartela 1519)
TIEMPOS REALES de la voz (segundos de la escena, dura 75.8): 1 en 0.00 (6.8 s) · 2 en 6.75 (7.2 s) · 3 en 13.98 (4.4 s) · 4 en 18.35 (3.5 s) · 5 en 21.88 (4.8 s) · 6 en 26.63 (3.5 s) · 7 en 30.15 (4.1 s) · 8 en 34.21 (6.1 s) · 9 en 40.33 (3.8 s) · 10 en 44.13 (4.5 s) · 11 en 48.60 (3.5 s) · 12 en 52.15 (5.9 s) · 13 en 58.03 (4.4 s) · 14 en 62.39 (3.9 s) · 15 en 66.25 (4.7 s) · 16 en 70.95 (4.9 s)
1 «Nearly eight months earlier» llegada/calzada/general · Cortés avanza por la calzada, la gente de las canoas saluda, un soldado tropieza de tanto mirar arriba · 1519 · → recorrer hacia el templo
2 «with around four hundred soldiers» llegada/calzada/cerca · la columna de lado: soldados, un caballo y, detrás, sin que se acabe la fila, los aliados con sus banderas · 1519 · → recorrer a la izquierda
3 «Montezuma had spent months» costa/regalos/general · los enviados extienden mantas y collares y señalan el mar con mucha educación; Cortés asiente y se queda con todo · 1519 · → acercar a los regalos
4 «but one of them was a gold sun» costa/regalos/cerca · el enviado tira de la manta y sale el sol: la luz le llena la cara a Cortés · 1519 · → alejar desde el sol
5 «and after seeing that» costa/barcos · Cortés da la espalda a los barcos; GAG 1: el sol se suelta, rueda por la arena y le plancha el sombrero a Atom, que lo despega · 1519 · → recorrer con el sol
6 «Montezuma put them up in the palace» aposentos/patio · Moctezuma enseña el patio con la mano; Cortés mira los pilares y dos soldados huelen una flor · 1519 · → recorrer a la derecha
7 «and a few days later» palacio/pared/general · dos soldados pasean el altar (T.d_altar): aquí no, allí tampoco, y lo apoyan contra la pared · 1519 · → acercar a la pared
8 «when a carpenter named Yáñez» palacio/pared/cerca · Yáñez golpea con los nudillos y arrima la oreja; suena a hueco: aros de polvo · 1519 · → acercar a la mano
9 «There used to be a door there» palacio/borde · el dedo sigue el contorno de la puerta y detrás se abre una raya con luz de oro · 1519 · → recorrer con el dedo
10 «and smoothed it over very carefully» palacio/tapia/general · años atrás, de noche: dos albañiles mexicas ponen la última piedra y alisan hasta que no se nota · null · → alejar desde la llana
11 «Cortés had it opened in secret» palacio/hueco · cae una piedra, luego tres, y la luz de oro cruza el salón; Cortés se lleva el dedo a los labios · 1519 · → acercar al hueco
12 «a room full of jewels» tesoro/cuarto/general · LA REVELACIÓN (golpe): la luz sube de abajo arriba y llena el cuarto · 1519 · → alejar despacio
13 «One of the men who looked in» tesoro/umbral · Bernal (figura ×2) se asoma por el boquete, se le cae la mandíbula y el casco se le ladea · 1519 · → acercar a Bernal
14 «a young soldier who wrote it all down» escritorio/casa · Bernal viejo moja la pluma y del papel sale, en tinta de oro, el cuarto del tesoro · null · → acercar al papel
15 «and he thought the rest of the world» tesoro/cuarto/cerca · el montón se mueve y sale Atom cubierto de collares, con un vaso de sombrero · 1519 · → alejar desde Atom
16 «They closed the door up again» palacio/tapia/cerca · los soldados tapan y alisan de prisa y silban; GAG 2: el sombrero de Atom se queda dentro de la pared con el ala fuera; él tira · 1519 · → acercar al sombrero

## mz-fundir (fila 7; marca fundir)
TIEMPOS REALES de la voz (segundos de la escena, dura 27.0): 1 en 0.00 (5.3 s) · 2 en 5.32 (6.9 s) · 3 en 12.20 (3.8 s) · 4 en 15.98 (6.0 s) · 5 en 22.00 (5.0 s)
1 «Before long they were holding him prisoner» aposentos/aposento/general · Moctezuma sentado entre dos guardias; un sirviente le trae chocolate y un guardia lo prueba antes · 1520 · → acercar al rey
2 «for the king of Spain» aposentos/aposento/cerca · con «he let them know» Moctezuma señala la pared tapada, tan tranquilo; los soldados se miran los zapatos y Cortés tose · 1520 · → recorrer del rey a los soldados
3 «They spent three days» orfebres/patio · los orfebres despegan plumas y piedras; el montón de oro crece y la sombra del toldo gira tres veces · 1520 · → recorrer a la derecha
4 «and then they did something that still hurts» orfebres/crisol · el pájaro de oro baja, dobla las alas y se derrite; un orfebre aparta la cara, Atom se tapa los ojos y mira entre los dedos · 1520 · → acercar al pájaro
5 «which were easier to divide» orfebres/barras · las joyas bajan, las barras suben; un soldado mete cuatro joyas en una caja y la cierra · 1520 · → recorrer a la derecha

## mz-durero (fila 8; marca durero; cartela 1520)
TIEMPOS REALES de la voz (segundos de la escena, dura 29.3): 1 en 0.00 (5.4 s) · 2 en 5.38 (5.6 s) · 3 en 11.00 (6.7 s) · 4 en 17.68 (6.1 s) · 5 en 23.80 (5.5 s)
1 «The gold sun was spared» mar/barco · la nao cabecea con el sol atado en la cubierta; Atom, mareado, se agarra a él · 1520 · → recorrer con el barco
2 «and in August of 1520» bruselas/salon/general · Durero entra, ve el sol, y se le cae el sombrero; un galgo lo huele · 1520 · → acercar al sol
3 «Dürer was a goldsmith's son» bruselas/taller · el niño, subido al cajón, mira cómo su padre levanta una copa que brilla · null · → acercar al niño
4 «that in all his life» bruselas/salon/cerca · Durero (figura ×2) acerca la mano y un aro de brillo recorre el canto; saca la libreta y dibuja sin mirar el papel · 1520 · → alejar desde la mano
5 «That sun was never heard of again» bruselas/vacio · el salón vacío, la marca redonda en la pared; Atom pone la mano en ella y se apaga el aro de luz del suelo · null · → alejar despacio

## mz-huida (filas 9–10; marcas encierro, medianoche)
TIEMPOS REALES de la voz (segundos de la escena, dura 57.9): 1 en 0.00 (6.5 s) · 2 en 6.50 (6.4 s) · 3 en 12.94 (6.7 s) · 4 en 19.64 (4.9 s) · 5 en 24.52 (4.3 s) · 6 en 28.82 (4.7 s) · 7 en 33.51 (5.8 s) · 8 en 39.31 (4.9 s) · 9 en 44.25 (3.4 s) · 10 en 47.63 (6.6 s) · 11 en 54.27 (3.6 s)
1 «By the time Dürer saw that gold» ciudad/lago/tarde · humo sobre la ciudad, antorchas que se encienden, las canoas se dan la vuelta · 1520 · → acercar a la ciudad
2 «because Cortés had left for the coast» costa/cuba · Cortés cuelga una cadena de oro a cada uno de los que llegan de Cuba; el segundo se la prueba en el casco · 1520 · → recorrer por la fila
3 «and one of the captains» llegada/fiesta · las danzas se paran, las puertas se cierran, el tambor cae y rueda hasta la sombra. Nada más · 1520 · → acercar a la puerta que se cierra
4 «The whole city rose up» ciudad/cerco · las antorchas cierran el aro; una fila de cascos entra corriendo por el último hueco · 1520 · → alejar desde el palacio
5 «they were all trapped in the palace» aposentos/cocina · un soldado rasca la olla con la cuchara; Atom ofrece una mazorca pelada; el ratón se va con su maletita · 1520 · → acercar a la olla
6 «Montezuma died in those days» aposentos/trono · el trono vacío con el penacho; los dos grupos se señalan sin mirarse y bajan la mano · 1520 · → acercar al penacho, muy despacio
7 «They decided to escape at midnight» aposentos/medianoche · cargan los caballos en silencio; Cortés aparta con el brazo el montón del rey · 1520 · → recorrer a la izquierda
8 «and told the soldiers» tesoro/reparto/general · Cortés abre los brazos y todos se lanzan a la vez sobre las barras · 1520 · → acercar al montón
9 «The men from Cuba stuffed bars» tesoro/reparto/cerca · uno se mete barras en las botas y en el casco; da un paso y suena todo; no puede con el segundo · 1520 · → recorrer de uno a otro
10 «but Bernal Díaz had heard» inserto/jade · la mano de Moctezuma (T.brazo) deja la cuenta de jade en el cojín: se enciende y los bultos de oro se apagan · null · → recorrer del oro al jade
11 «and he tucked four little green stones» inserto/piedras · cuatro piedritas pasan de la palma al hueco del algodón y dejan cuatro bultitos; un golpecito encima · 1520 · → acercar al hueco

## mz-canales (filas 11–12; marcas alarma, fondo)
TIEMPOS REALES de la voz (segundos de la escena, dura 51.1): 1 en 0.00 (4.9 s) · 2 en 4.90 (4.5 s) · 3 en 9.36 (3.7 s) · 4 en 13.06 (4.1 s) · 5 en 17.12 (4.0 s) · 6 en 21.12 (5.6 s) · 7 en 26.68 (4.9 s) · 8 en 31.54 (3.8 s) · 9 en 35.30 (4.7 s) · 10 en 40.00 (6.2 s) · 11 en 46.24 (4.9 s)
1 «It was drizzling that night» calzada/fila/general · la fila cruza de puntitas sobre el agua negra; cuatro llevan el puente al hombro; T.lluvia · 1520 · → recorrer con la fila
2 «they carried a wooden one» calzada/puente/general · bajan las vigas, encajan, y cruza el primer caballo; T.lluvia · 1520 · → acercar al puente
3 «They were on their way across» calzada/aguadora/general · la mujer llena el cántaro, oye algo y levanta la cabeza · 1520 · → recorrer de la mujer a la calzada
4 «saw them and shouted» calzada/aguadora/cerca · grita con las manos en la boca, el cántaro rueda y se encienden las azoteas una tras otra hasta el horizonte · 1520 · → alejar desde la mujer
5 «and in no time the lake» ciudad/canoas · salen canoas de la neblina por los dos lados hasta llenar el lago · 1520 · → recorrer a la derecha
6 «The bridge was lost» calzada/puente/cerca · las vigas se ladean, crujen y se hunden; un casco rueda y cae; los de la orilla frenan · 1520 · → bajar con el puente
7 «And there the gold did» agua/corte/cerca · las barras caen una detrás de otra y se clavan en fila; el ajolote se muda al casco · 1520 · → bajar con las barras
8 «If you filled a one-quart water bottle» inserto/botella · GAG 3: la botella se llena de oro, Atom tira de ella y la mesa se hunde en el suelo con él · 2026 · → acercar a la botella
9 «about forty pounds» agua/bajada · Atom baja abrazado a la botella, los peces lo miran pasar, y se sienta en el lodo · null · → bajar con Atom
10 «Bernal Díaz said the men» orilla/amanecer · Bernal, sentado en la raíz, se quita el agua de la bota; por el lago pasan un sombrero, un pañuelo y una tabla · 1520 · → recorrer con el sombrero
11 «and that his four little stones» orilla/puesto · deja una piedrita verde en la mesa; la curandera la mira al trasluz y le sirve un tazón · 1520 · → acercar a la piedra

## mz-buzos (filas 13–14; marcas lago, buzos)
TIEMPOS REALES de la voz (segundos de la escena, dura 44.7): 1 en 0.00 (4.4 s) · 2 en 4.36 (4.7 s) · 3 en 9.02 (5.5 s) · 4 en 14.56 (5.8 s) · 5 en 20.35 (3.5 s) · 6 en 23.85 (3.5 s) · 7 en 27.35 (5.9 s) · 8 en 33.24 (4.5 s) · 9 en 37.76 (6.9 s)
1 «The next day the Aztecs» orilla/rescate · sacan redes con barras y collares; una mujer prueba un casco como olla · 1520 · → recorrer de la canoa al montón
2 «and when Cortés came back» orilla/ejercito · el ejército de muchos pueblos llena la orilla; Cortés mira la ciudad desde el cerro · 1521 · → recorrer a la derecha
3 «who were fed up with them» ciudad/caida · la ciudad callada; Cortés extiende la mano abierta y un soldado le deja en ella… un collarcito · 1521 · → acercar a la mano
4 «The last emperor, Cuauhtémoc» llegada/terraza · Cuauhtémoc de pie, sereno entre dos soldados, señala el lago; donde señala se abren unas ondas · 1521 · → recorrer de Cuauhtémoc al agua
5 «Bernal Díaz was one of the men» fondo/buceo · tres buzos remueven el lodo: una olla, un zapato, un cangrejo que se defiende · 1521 · → bajar con Bernal
6 «and all he ever brought up» fondo/superficie · Bernal saca la cabeza y enseña una joyita del tamaño de una uña; el escribano la apunta sin ganas · 1521 · → acercar a la joya
7 «although in the pool» fondo/estanque · dos soldados levantan otro sol de oro que chorrea, con una planta de peluca · 1521 · → alejar desde el sol
8 «The soldiers ended up thinking» casa/noche · tres soldados dibujan en la pared con carbón y se aguantan la risa · 1521 · → recorrer por la pared
9 «and every morning the white walls» casa/manana · Cortés abre la ventana en camisa, mira la pared llena y todos silban; Atom encala una franja y sale otro dibujo · 1521 · → alejar desde la ventana

## mz-barra (fila 15; marca barra; golpe cuando sale la barra, plano 4)
TIEMPOS REALES de la voz (segundos de la escena, dura 26.6): 1 en 0.00 (7.1 s) · 2 en 7.10 (5.7 s) · 3 en 12.80 (5.6 s) · 4 en 18.40 (3.6 s) · 5 en 21.95 (4.6 s)
1 «Over the centuries the lake» ciudad/siglos · el lago se seca, los canales se vuelven calles, crece la ciudad · null · → recorrer a la derecha
2 «In March of 1981» alameda/obra · la excavadora trabaja; Atom mira por el hueco de la valla y el globero también · 1981 · → acercar a la máquina
3 «and almost sixteen feet down» alameda/corte · la zanja baja por las capas hasta el lodo del canal; algo brilla · 1981 · → bajar con la pala
4 «the machine turned up» alameda/pala · la cuchara sube chorreando y, entre los dientes, destella la barra (GOLPE) · 1981 · → acercar a la barra
5 «nearly as long as a sheet of paper» inserto/hoja · la barra cae sobre la hoja y casi la tapa; una brocha le quita el lodo · 1981 · → recorrer a lo largo de la barra

## mz-rayos (fila 16; marca rayos)
TIEMPOS REALES de la voz (segundos de la escena, dura 32.4): 1 en 0.00 (5.9 s) · 2 en 5.94 (3.9 s) · 3 en 9.82 (6.1 s) · 4 en 15.96 (6.3 s) · 5 en 22.24 (4.3 s) · 6 en 26.50 (5.9 s)
1 «The one who climbed down» alameda/fosa/general · Félix baja la escalera, se mete en el lodo y limpia la barra con la manga · 1981 · → bajar con Félix
2 «and when the engineers tried» alameda/fosa/cerca · dos ingenieros jalan, uno de cada lado; Félix la abraza y no la suelta · 1981 · → acercar a Félix
3 «until he could hand it» alameda/caseta · Félix deja la barra en la mesa; la arqueóloga le da la mano y le pone el casco blanco nuevo (felixNuevoMZ) · 1981 · → acercar al casco
4 «Years later they studied it» laboratorio/mesa · el haz toca la barra y salen tres brillos, uno detrás de otro · 2020 · → acercar a la barra
5 «and the mix was almost the same» laboratorio/comparacion · los tres brillos de la barra y los tres de la joya suben a la misma altura; Atom los compara con la lupa · 2020 · → recorrer de una a otra
6 «Since it was also on the escape route» mapa/huida · las huellitas cruzan el lago pintado y en su camino se enciende el punto de oro · null · → recorrer con las huellas

## mz-kanab (filas 17–18; marcas leyenda, pueblo)
TIEMPOS REALES de la voz (segundos de la escena, dura 55.1): 1 en 0.00 (5.0 s) · 2 en 4.98 (6.4 s) · 3 en 11.36 (5.8 s) · 4 en 17.20 (4.5 s) · 5 en 21.68 (5.1 s) · 6 en 26.80 (5.6 s) · 7 en 32.38 (7.1 s) · 8 en 39.50 (3.4 s) · 9 en 42.90 (3.5 s) · 10 en 46.40 (4.1 s) · 11 en 50.54 (4.6 s)
1 «That bar is the only thing» laboratorio/museo · gente que pasa de largo por la vitrina; un niño y Atom, con la nariz en el cristal · 2026 · → acercar a la barra
2 «and for the rest there's a legend» norte/cargadores · la fila de cargadores sube la loma con el sol en andas; Atom, el último, con un bultito; T.sueno_ · null · → recorrer con la fila
3 «and carried it north» norte/polvo · los cargadores se deshacen en polvo dorado y del polvo sale un hombre en bicicleta (T.j_bici, crystalMZ) · 1914 · → recorrer a la izquierda
4 «rode a bicycle in 1914» kanab/camino · Crystal pedalea entre las rocas rojas; una liebre lo adelanta · 1914 · → recorrer con la bici
5 «in southern Utah» kanab/calle · entra en el pueblo, todos salen a mirar; se le cae el sombrero y una gallina se queda con él · 1914 · → alejar desde Crystal
6 «He came back years later» kanab/porche · Crystal desenrolla su mapa; los vecinos se inclinan todos a la vez; uno lo mira al revés · 1922 · → acercar al mapa
7 «and around 1922 he found» canon/tapia · sube los escalones, aparta una piedra y sale polvo viejo; estornuda · 1922 · → acercar al túnel
8 «Kanab was left almost empty» kanab/vacio · la mecedora se mueve sola, una planta rodadora cruza la calle · 1922 · → alejar desde la mecedora
9 «to dig and live in tents» canon/tiendas/general · el campamento encendido por dentro, la fila de carretillas; un vigía con catalejo · 1922 · → recorrer hacia el túnel
10 «and anyone who said the word» canon/tiendas/cerca · GAG 4: Atom abre la boca, todos se llevan el dedo a los labios y el multador le entrega la multa · 1922 · → acercar a la multa
11 «In about two years» canon/partida · Crystal cierra la maleta y se va; detrás, alguien vuelca la última carretilla de piedras · 1924 · → alejar desde Crystal

## mz-estanque (fila 19; marca estanque)
TIEMPOS REALES de la voz (segundos de la escena, dura 27.5): 1 en 0.00 (5.4 s) · 2 en 5.44 (4.7 s) · 3 en 10.10 (3.5 s) · 4 en 13.60 (3.5 s) · 5 en 17.05 (3.2 s) · 6 en 20.30 (3.6 s) · 7 en 23.85 (3.6 s)
1 «Much later Brandt Child» estanque/roca/cerca · Child (figura ×2) levanta la vista y el símbolo se enciende para él · 1990 · → recorrer de Child al símbolo
2 «and figured the Aztecs» estanque/corte · sentado en su silla, imagina debajo del agua el tesoro entero; T.sueno_ en la mitad de abajo · 1990 · → bajar de la silla al tesoro
3 «According to him, the divers» estanque/orilla · los buzos, envueltos en mantas, cuentan con los brazos abiertos; el cuervo ladea la cabeza · 1990 · → acercar a los buzos
4 «that pulled them in» tunel/figuras · el agua tira del buzo hacia el túnel y se asoman las figuras de luz; T.sueno_ · null · → acercar al túnel
5 «and one even had his metal detector» tunel/detector · el detector se pone verde y late; bajo la arena, la sombra de algo redondo; T.sueno_ · null · → acercar al detector
6 «so Child, who ended up» estanque/cerca · clava el último poste; Atom sujeta el alambre y se queda enredado · 1990 · → recorrer por la cerca
7 «to drain the pond» estanque/bomba/general · Child mete la manguera y Atom se remanga delante de la palanca · 1990 · → acercar a la palanca

## mz-caracol (fila 20; marca caracol)
TIEMPOS REALES de la voz (segundos de la escena, dura 33.4): 1 en 0.00 (4.4 s) · 2 en 4.40 (3.5 s) · 3 en 7.90 (5.1 s) · 4 en 13.00 (5.0 s) · 5 en 18.00 (5.5 s) · 6 en 23.50 (6.0 s) · 7 en 29.50 (3.9 s)
1 «Then he was told that a snail» inserto/caracol · el caracol sale de la concha sobre la yema de un dedo · 1990 · → acercar al caracol
2 «one known from only a couple of places» estanque/bomba/cerca · GAG 5: el caracol cruza la manguera, despacísimo; Atom, con el pie en el aire sobre la palanca, tiembla · 1990 · → recorrer con el caracol
3 «and that killing one» refugio/papel · la bióloga le enseña el papel; Child se palpa los bolsillos vacíos · 1990 · → acercar al papel
4 «Child said that maybe the Aztecs» refugio/tarde · Child y Atom, de espaldas en el tronco, miran el agua; él se encoge de hombros y se ríe · 1990 · → alejar despacio
5 «In 2021 it turned out» inserto/conchas · la lupa recorre los caracolitos: todos iguales · 2021 · → recorrer con la lupa
6 «and it came off the endangered list» refugio/quitan · el cuidador se lleva el aviso del caracol; por la loma asoman orejas · 2021 · → recorrer hacia la loma
7 «and the ones who go in the water» refugio/perros · los perros entran al agua a la vez; uno enorme salta y moja a Atom y al cuidador · 2021 · → alejar desde el salto

## mz-cierre (filas 21–22; marcas fundido, anillo)
TIEMPOS REALES de la voz (segundos de la escena, dura 56.7): 1 en 0.00 (4.9 s) · 2 en 4.94 (4.9 s) · 3 en 9.84 (3.6 s) · 4 en 13.40 (6.9 s) · 5 en 20.34 (4.4 s) · 6 en 24.76 (3.6 s) · 7 en 28.40 (7.0 s) · 8 en 35.36 (5.8 s) · 9 en 41.12 (4.6 s) · 10 en 45.76 (3.1 s) · 11 en 48.90 (3.9 s) · 12 en 52.75 (3.9 s)
1 «To this day nobody has found» norte/desierto/general · los cargadores se apagan uno a uno sobre el desierto vacío; pasa un coyote · 2026 · → alejar despacio
2 «and you don't need a hiding place» norte/desierto/cerca · Atom levanta la piedra: una lagartija lo mira; la vuelve a bajar con cuidado · 2026 · → acercar a la piedra
3 «A French privateer stole» mar/abordaje · el corsario abre el arca y la luz le da en la cara; los marineros levantan las manos · null · → acercar al arca
4 «and since gold doesn't rust» oro/fragua · el crisol vierte el oro; en el estante esperan su turno la copa, la cruz y el reloj · null · → recorrer con el chorro
5 «Most likely Cortés's bars» oro/metamorfosis · la barra se hace monedas y las monedas, cadena, a la vista (o.paso 0→2) · null · → recorrer a la derecha
6 «and by now there's hardly any way» calle/joyeria · Atom compara el dibujo de la barra con mil cosas que brillan · 2026 · → alejar desde Atom
7 «Some of it is probably still» calle/corte (noche) · de noche: la ciudad pasa por encima y las barras laten en el lodo; un obrero con casco amarillo mira una alcantarilla · 2026 · → bajar hasta el lodo
8 «and the rest must be scattered» mapa/mundo · se encienden los brillos por todo el mundo · null · → alejar desde México
9 «Ever since I started» calle/acera/general · GAG 6: Atom le da la mano a todo el que pasa y no la suelta hasta mirarle el anillo con la lupa · 2026 · → recorrer con la gente
10 «because a little bit» inserto/anillo · la lupa encuentra el anillo y dentro del destello gira el sol de oro · 2026 · → acercar al anillo
11 «So where do you think» calle/acera/cerca · Atom mira a cámara, baja los ojos a nuestra mano y levanta la lupa · 2026 · → acercar a Atom
12 «under the city, in Utah» oro/tres · se encienden la ciudad, la laguna y el anillo, cada uno con su palabra; brillan los tres · null · → alejar despacio
