# Encuadres y cámara del ep62: el reparto de los planos
Regla: dentro de una escena un encuadre + cámara no se repite nunca; el mismo encuadre + cámara, como mucho dos veces en el episodio y nunca en
escenas vecinas. Los planos se cortan por ORACIONES y comas de la voz inglesa real; ninguno pasa de 7,2 s ni baja de 3,5 s (si la voz real deja uno
fuera, júntalo o pártelo con otra acción del MISMO plano, no con el encuadre de otra escena).
Notación: función/encuadre/cámara · qué pasa · año de la barra (null = sin barra: lo imaginado) · → CÁMARA (la pone camara.py después, zoom 1,1–1,3:
TÚ NO LA PROGRAMAS, pero deja aire hacia donde va y pon ahí la acción).
ORDEN DE DIBUJO: fondo → actores (de lejos a cerca: quien pisa más abajo, después) → <x>Delante con LAS MISMAS opciones → lo que está delante de todo.
Nadie flota. Los decorados apuntan sus bases con R.base: si alguien pisa más atrás que una cosa, se pinta ANTES o se aparta (aviso PIES de --orden).
LO QUE SE LEE A 320 PX: cada plano tiene UNA cosa que se mira, de 40 px o más, y pasa en ella la acción de la frase.
BRAZOS: en el 61 suspendieron 14. Un chibi que sostiene algo: R.actor(…, { sostiene }) y el objeto en .mano. Un brazo de inserto: T.brazo con codo,
45 px como mucho, sin cruzar lo de delante.
EL AÑO es el único número en pantalla. Barra: −450, −25, 1888, 2008, 2010, 2025, 2026; con BC los de antes de Cristo (ya va en preparar()). La cartela de
lb-patios es «450 BC» y la de lb-pastel «25 BC». Nada de contadores ni cifras de cuartos, metros o pisos.
EL HILO: LOS DOS GUARDIAS (cinta azul y cinta roja, siempre serios y a la vez) y EL OVILLO rojo de Atom (T.ovillo, T.hilo). Atom en escena (T.AT), un
gag de los seis donde se dice; no habla con globos ni señala mirando a cámara como un presentador.
EL 30 YA CONTÓ EL LABERINTO: no se copia nada suyo (el portazo en la escalera, el sombrero que vuela, el hoyo de Petrie).
Personajes ELENCO_LB: Heródoto herodotoRolloLB de viaje, herodotoLamparaLB en la escalera, herodotoLB con las manos libres; los guardias con lanza
(guardia1LB, guardia2LB) y sin ella para señalar (…LibreLB); Petrie petrieLB fuera y petrieLodoLB dentro de la pirámide; De Cordier deCordierLB en 2008 y
deCordier2025LB en 2025.
NADA MORBOSO: sarcófagos vacíos; de los reyes enterrados, estatuas de piedra dormidas; a nadie le pasa nada. Lo que nadie ha encontrado lleva T.sueno_.

## AJUSTES CON LA VOZ REAL (27/12/2026, 17:50) — MANDAN SOBRE LAS LÍNEAS DE ABAJO
Los tiempos son segundos de la escena, medidos con la voz inglesa ya hecha (linea.json): escríbelos como en('marca', fracción). Lo que no se nombra corta
donde empieza su frase. Ningún plano por encima de 7,2 s ni por debajo de 3,5 s.
- lb-gancho: 3 empieza en «almost 2,500 years ago» (~10,9), no en «writing». 7 empieza en «and what you find there today» (~31,8).
- lb-patios: 8 empieza en «more rooms and another courtyard» (~34,2). 1 (mapa/egipto) va con año null: el mapa enseña El Cairo de hoy, y la cartela ya dijo 450 BC;
  la barra con −450 empieza en el 2.
- lb-guardias: 2 empieza en «to see the ones below» (~6,7); 3, en «the kings who had built it» (~13,0).
- lb-pastel: 2 empieza en «named Strabo» (~7,1: la barca toca el muelle y corta al cocodrilo). 7 empieza en «over there, caught it» (~29,8). 11 (azotea) empieza en
  «so nobody built it to get people lost» (50,2), y el 10 (ofrendas) llega hasta ahí.
- lb-petrie: 8 empieza en «as tall as a person that went on» (~41,3); 9, en «and when he said that people had made it» (45,3).
- lb-base: 2 empieza en «that's how Petrie confirmed» (~5,1). 6 (la mano y la astilla) empieza en «what fell to the ground» (~26,1); el 5 (cincel) llega hasta ahí.
- lb-cantera: 2 empieza en 7,1; 8 (la carretilla de Atom) empieza en «went to the labyrinth for it» (~35,8).
- lb-tunel: 5 lleva «There was only room for one man, and three times a day Petrie himself» (20,6 → ~24,9) y 6 empieza en «went in to put up boards» (~24,9). 9 llega hasta
  «peering through the gap» y 10 empieza en «saw two sarcophagi» (43,3). 11 empieza en 48,0.
- lb-trampas son CINCO planos: 1 corte (0 → 6,7) · 2 cuarto (6,7 → 10,4) · 3 pozos (10,4 → ~13,9) · 4 pasillo/cerca (~13,9 → 18,3: quitan la última piedra que tapaba
  el fondo y detrás hay una pared; se miran los tres) · 5 lodo (18,3 → fin). pasillo/general no se usa.
- lb-radar: 2 empieza en 7,1 (acabando «2008»). 4 (la tapa) empieza en «According to him» (17,2) y llega a ~23,9; 5 (los cuartos) empieza en «farther down» (~23,9).
  10 empieza en «about a metal object» (~50,0).
- lb-formas son CINCO planos: 5 (dosCosas) lleva «and to know if it's a room… somebody has to dig» (23,9 → fin): Atom entra con una pala más grande que él cuando la voz dice
  «dig». hoy/estacas/cerca no se usa.
- lb-hoy: 2 empieza en ~7,1. 4 empieza en «of stone, and nobody» (~18,9). 5 (la bomba) lleva «and there's also the problem of the water, which came up to Petrie's waist»
  (22,7 → ~27,1) y 6 (la entrada) empieza en «and now covers even the entrance» (~27,1).
- lb-cierre, en este orden: 1 guardias (0 → ~6,7) · 2 resto (~6,7 → 11,8) · 3 la puerta (11,8 → ~15,9) · 4 guardias con o.arena (~15,9 → ~20,1) · 5 hoy/atardecer: Atom ve
  asomar la punta del hilo rojo, jala, se tensa y alguien jala desde abajo (~20,1 → 23,9: «people forgot the way down. So what do you think is down there?») · 6 (final) debajo/tres:
  el hilo rojo baja desde la arena hasta lo oscuro entre los huecos, que se encienden en «tombs», «crocodiles» y «water»; al acabar la voz, el hilo da dos tirones (remate del gag 6).

## AVISOS DE LOS DECORADOS PARA QUIEN COMPONE
- T.h_gatea para gatear en la pirámide; T.a_contraluz para los guardias de 'paso' cerca; T.c_columnaOvillo, T.c_vara, T.c_ofrenda (patios y templo); T.e_huevo, T.e_mangosta,
  T.e_bronce (heracleopolis); T.g_enMano, T.m_folio, T.m_trapo. Sus firmas, en la cabecera de su grupo.
- Burros: T.burroViaje (a la escala de los chibis; con carga 'silla' para montar, 'cajas', 'cestas'…; x = la grupa) y T.burro. No dibujes otro.
- escalera/paso: detrás de Atom (x 278–318, y 4–44) hay columnas pintadas: no pongas nada más ahí. patios/arena, igual.
- debajo/reyes: a Heródoto o a quien camine, en x 180–186. siglos de cantera: baja deprisa entre queda 0,3 y 0,1.
- heracleopolis/ribera: pasa o.para de 0 a 1 en 0,3–0,5 s. inserto/bandeja y astilla: el brazo, poco rato y con codo.
- hawara/zanja/cerca y hawara/visitas: la astilla en la mano, alta y sobre algo oscuro, o no se ve.

## lb-gancho (8) · frases 1–3 · sin cartela
1 «Under Egypt's lost labyrinth there was a floor…» escalera/gran/general · PRIMER PLANO = LA MINIATURA desde el fotograma 0: Heródoto ENORME (figura() ×4) con la lámpara a la izquierda, la escalera gigantesca que baja a lo oscuro; la luz baja por los escalones, abajo algo se mueve; en «refused» dos lanzas se cruzan delante · null · → acercar a la oscuridad
2 «The one who told us was Herodotus…» fuera/giza/general · Heródoto camina con su rollo por el camino del Nilo, las pirámides detrás; lo adelanta un burro cargado · −450 · → recorrer con él
3 «…writing down what he saw» fuera/giza/cerca · sentado en un bloque, mira la pirámide, moja la caña y escribe; Atom asoma por detrás y lee por encima del hombro · −450 · → acercar al rollo
4 «He already knew the pyramids, and he said the labyrinth beat them» fuera/entrada/general · el laberinto inmenso con su pirámide blanca; a Heródoto se le cae el rollo y rueda · −450 · → alejar para que se vea entero
5 «but when he asked to go down… not a chance» escalera/guardias/general · Heródoto señala abajo; los dos guardias niegan con el dedo, los dos a la vez · −450 · → acercar a los guardias
6 «Then the whole building disappeared» fuera/aire/general · desde el aire, el edificio entero se deshace en bloques que se van volando y queda arena (golpe) · null · → alejar
7 «and what you find there today is a field of sand…» hoy/campo/general · el campo con el canal y la pirámide de adobe; Atom, donde estaba la puerta, gira un pomo que no existe y cruza el umbral vacío · 2026 · → recorrer por el canal
8 «How do you lose something that size…» debajo/escalera/general · en corte: la arena arriba con Atom diminuto que pega la oreja al suelo; debajo, con borde de sueño, la escalera de antes que sigue bajando · null · → bajar por la escalera

## lb-patios (10) · frases 4–5 · cartela «450 BC»
1 «The labyrinth was in Hawara, about fifty-five miles south of Cairo» mapa/egipto/general · el Nilo, El Cairo y un hilo rojo que baja hacia el sur hasta un laberinto pequeño · −450 · → recorrer hacia el sur
2 «at the entrance to a huge oasis called the Fayum» mapa/fayun/general · en relieve, el oasis verde con su lago, y Hawara en la entrada, con el laberinto que brilla · −450 · → acercar a Hawara
3 «A pharaoh named Amenemhat the Third had ordered it built…» fuera/obra/general · Amenemhat mira cómo los obreros empujan la última losa pegada a su pirámide; encaja y salta el polvo · null · → acercar a la losa
4 «and when Herodotus got there, around 450 BC» fuera/entrada/cerca · Heródoto llega en burro a la puerta, mira hacia arriba y no se acaba · −450 · → subir por la fachada
5 «it was already almost as old to him as the fall of Rome is to us» fuera/siglos/general · partido en dos: Heródoto toca un coloso gastado con hierbas en las grietas; un turista de hoy toca una columna rota de Roma; los dos ponen la misma cara · null · → quieta
6 «He went in through a courtyard of white stone columns» patios/patio/general · Heródoto cruza el patio entre columnas y luz de lado; al fondo, una puerta · −450 · → recorrer con él
7 «and from there into some rooms, and then into a gallery» patios/cuartos/general · cuartos en fila vistos de lado, uno detrás de otro: entra por una puerta y sale por la siguiente · −450 · → recorrer de cuarto en cuarto
8 «and then into more rooms and another courtyard… more amazed» patios/patio/cerca · GAG 1: Atom ha atado el ovillo a una columna, sigue el hilo muy seguro y acaba enredado delante de la misma columna; Heródoto pasa por detrás con la boca abierta · −450 · → acercar al nudo
9 «He came from the land of the Greek temples» fuera/grecia/general · un templo griego en su colina, con el mar; Heródoto (de recuerdo) lo saluda; van saliendo otros templos en las colinas de al lado · null · → recorrer las colinas
10 «all of them put together hadn't taken as much work as that one building» inserto/balanza/general · una balanza en un escalón del patio: templitos griegos amontonados en un plato, el laberinto pequeñito en el otro, y el plato de los templos no lo levanta; cae otro templito y nada · −450 · → acercar al plato que no sube

## lb-guardias (9) · frases 6–7 · sin cartela
1 «He was told it had three thousand rooms» patios/arena/general · el guía dibuja con una vara, en la arena de un patio, el edificio en corte: los cuartos de arriba y los de abajo se van llenando solos · −450 · → acercar al dibujo
2 «so he asked to see the ones below. The Egyptians… wouldn't hear of it» escalera/guardias/cerca · Heródoto da un paso con la lámpara y los guardias se ponen delante, hombro con hombro · −450 · → acercar a las caras serias
3 «the kings who had built it were buried down there, along with the sacred crocodiles» debajo/reyes/general · sueño: reyes de piedra acostados en fila, y una cola de cocodrilo que se mete detrás de una columna · null · → recorrer la fila
4 «Herodotus wrote it down just like that…» inserto/rollo/general · el rollo sobre las rodillas: la mano dibuja el edificio y deja la parte de abajo con una raya de puntos · −450 · → acercar a la raya
5 «and to this day we don't know of anyone who said they went down there» escalera/paso/cerca · desde dentro de lo oscuro, mirando hacia arriba: las siluetas de los guardias en la puerta de luz; GAG 2: Atom baja de puntitas y un guardia baja la lanza sin mirarlo; Atom sube de espaldas · −450 · → alejar hacia lo oscuro
6 «The part about the crocodiles sounds like a story to scare off tourists» lago/orilla/general · dos turistas griegos en el muelle; dos ojos salen del agua y se esconden uno detrás del otro, y luego al revés · −450 · → acercar a los ojos
7 «but in that region the crocodile was a god» lago/santuario/general · la estatua de Sobek al amanecer; los niños le ponen flores de loto en las garras · −450 · → subir hasta la cara de Sobek
8 «they raised a tame one, with gold earrings and bracelets» lago/cocodrilo/general · el cocodrilo en su estera, con aretes y pulseras; un sacerdote le lima una uña; Atom lo abanica con una hoja de palma · −450 · → recorrer del arete a la pulsera
9 «and that when it died they buried it in a sacred tomb» lago/tumba/general · la tumbita cerrada con un cocodrilo tallado encima; un sacerdote deja una lámpara y se inclina · −450 · → alejar

## lb-pastel (11) · frases 8–9 · cartela «25 BC»
1 «Four centuries later… Strabo came through» lago/orilla/cerca · Estrabón baja de una barca de vela al embarcadero, con su sombrero y su rollo; el anfitrión lo saluda · −25 · → recorrer con la barca
2 «and he did get to meet the crocodile» lago/cocodrilo/cerca · de frente: el cocodrilo abre un ojo, Estrabón se quita el sombrero · −25 · → acercar al ojo
3 «His host had brought it a little cake, some meat and a small jug» inserto/bandeja/general · la bandeja con el pastelito, la carne y la jarrita; una mano pone cada cosa · −25 · → recorrer la bandeja
4 «and the priests opened its mouth and put it all in» lago/boca/general · un sacerdote sujeta la mandíbula de arriba, el otro vacía la bandeja entera; el cocodrilo traga y cierra · −25 · → acercar a la boca
5 «The crocodile swam off to the other side of the lake» lago/nado/general · cruza el lago muy digno, con su estela y los patos que se apartan · −25 · → recorrer con él
6 «another visitor showed up with another gift, so the priests ran over there» lago/carrera/general · los sacerdotes corren por la orilla con las túnicas recogidas; el visitante, detrás, con la bandeja en alto · −25 · → recorrer con ellos
7 «caught it, and fed it all over again» lago/carrera/cerca · le dan de comer otra vez; GAG 3: Atom le ofrece una galletita y el cocodrilo se le come el sombrero · −25 · → acercar a Atom sin sombrero
8 «no stranger could find the way in or out… without a guide» patios/corredor/general · Estrabón sigue al guía con la antorcha por el corredor tallado; las sombras crecen en las paredes · −25 · → recorrer hacia el fondo
9 «because of all the passages it had» patios/cruce/general · desde arriba, el cruce de pasillos: el mercader perdido pasa tres veces, cada vez por otro lado · −25 · → alejar
10 «most experts think it was the temple of the pyramid…» templo/ofrendas/general · los sacerdotes dejan pan y flores ante la estatua del faraón, con el humo del incienso · null · → subir hasta la cara
11 «it was just so big that they did» templo/azotea/general · Estrabón, de pie en la azotea, mira un mar de losas que no se acaba; una cabecita asoma por un patio y pregunta por dónde · −25 · → alejar todo lo que dé

## lb-petrie (9) · frases 10–11 · cartela «1888»
1 «Over the centuries the labyrinth was wiped off the map» mapa/viejo/general · un mapa viejo sobre una mesa: el dibujo del laberinto se va borrando con el polvo, y una mano pasa un trapo · null · → acercar al hueco vacío
2 «and when an Englishman named Flinders Petrie got to Hawara in 1888» hawara/llegada/general · la caravana de burros con cajas llega a la pirámide de adobe; Petrie delante, a pie · 1888 · → recorrer con la caravana
3 «what he found next to the pyramid was a bunch of sandy mounds with brick walls» hawara/lomas/general · Petrie sube una loma y mira: lomas con paredes bajas de ladrillo hasta la pirámide · 1888 · → alejar
4 «Some Germans had said those walls were the rooms of the labyrinth» hawara/lomas/cerca · los dos alemanes, con su plano abierto, señalan las paredes muy contentos (de recuerdo, sepia) · null · → acercar al plano
5 «to him they looked like village houses» hawara/cuartito/general · Petrie, de pie en un cuartito, abre los brazos y toca las dos paredes; saca una olla de cocina y la huele · 1888 · → acercar a la olla
6 «instead of looking for treasure he cared about what everyone else threw away» hawara/campamento/general · alguien le ofrece una estatuilla dorada; él pasa de largo y recoge un tiesto del montón de basura · 1888 · → acercar al tiesto
7 «So he dug under the houses, and what came out was little stones» hawara/zanja/general · la zanja en corte: la casita arriba y, debajo, la capa blanca de astillas más alta que él; caen piedritas · 1888 · → bajar por la zanja
8 «that went on and on across the whole field» hawara/zanja/cerca · a ras de suelo, el blanco de las astillas sigue hasta el horizonte; los obreros llevan cestas · 1888 · → alejar
9 «his visitors didn't believe him» hawara/visitas/general · la dama de la sombrilla y el señor de la chistera golpean el suelo con el bastón y se ríen; Petrie les enseña una astilla · 1888 · → acercar a la astilla

## lb-base (6) · frase 12 · sin cartela
1 «Under the chips there was a smooth floor» hawara/piso/general · los obreros barren y el piso liso aparece y sigue · 1888 · → recorrer con las escobas
2 «that he was standing on the labyrinth» hawara/piso/cerca · desde arriba: Petrie cuenta pasos, se detiene, mira a sus pies · 1888 · → alejar
3 «By his figures, it covered so much ground…» fuera/lineas/general · sueño: el laberinto entero se levanta en líneas de luz alrededor de Petrie · 1888 · → alejar
4 «Karnak and Luxor… would have fit there together» fuera/lineas/cerca · desde el aire: dentro de la planta de luz caben los dos templos, que bajan y encajan; sobra sitio y Atom estaciona ahí su burro (golpe) · null · → quieta
5 «Nearly the whole thing had been carried off» cantera/cincel/general · hace siglos: los canteros parten un bloque; las astillas saltan y tapan el suelo · null · → acercar al cincel
6 «while they broke it to pieces» inserto/astilla/general · una mano abierta: le cae una astilla, y otra, con la marca del cincel; detrás, la zanja blanca · 1888 · → acercar a la astilla

## lb-cantera (10) · frases 13–14 · sin cartela
1 «the neighbors worshipped the mongoose» heracleopolis/plaza/general · la plaza con la estatua de la mangosta de pie; los vecinos le dejan huevos en una cesta · null · → subir hasta la mangosta
2 «so you can guess what they thought of sacred crocodiles» heracleopolis/plaza/cerca · desde la muralla ven a lo lejos la bandera del cocodrilo sobre el laberinto; los tres ponen mala cara, y la mangosta de verdad también · null · → acercar a la bandera
3 «Pliny, a Roman who wrote about a hundred years after Strabo» heracleopolis/plinio/general · Plinio escribe rodeado de rollos; se le cae encima una torre de rollos · null · → acercar a Plinio
4 «and had already done terrible damage to it» cantera/esquina/general · la esquina del laberinto picada, una nariz de piedra en el suelo; un vecino pasa silbando con las manos atrás · null · → bajar a la nariz
5 «the crocodiles probably didn't help» heracleopolis/ribera/general · la mangosta empuja un huevo rodando por la orilla; unos ojos la miran desde el agua · null · → recorrer con el huevo
6 «very good stone, already cut and ready to go» cantera/mostrador/general · el cantero golpea un bloque con los nudillos, lo envuelve con una cuerda y lo despacha como un ferretero · null · → acercar al mostrador
7 «anyone who needed a column or a block went to the labyrinth for it» cantera/fila/general · la fila de gente con carretas y burros hasta el horizonte · null · → recorrer la fila
8 «the way you'd go to the hardware store» cantera/fila/cerca · GAG 4: Atom con su carretilla; le ponen una columna, la carretilla hace palanca y sale volando · null · → subir con Atom
9 «there was so much to haul away…» cantera/siglos/general · el edificio baja año tras año (o.queda 1→0), pasan soles y carretas · null · → quieta
10 «in those little brick houses…» cantera/pueblito/general · el pueblito de ladrillo encima de las ruinas, con ropa tendida y humo; la última columna se va por el camino · null · → alejar

## lb-tunel (11) · frases 15–16 · sin cartela
1 «The pyramid was still there next door, but nobody… had found the way in» piramide/ladera/general · Petrie, pequeño, rodea la pirámide enorme; Atom toca los ladrillos con los nudillos y pega la oreja · 1888 · → recorrer la ladera
2 «Petrie looked on one side and then on another» piramide/ladera/cerca · pegado a los ladrillos: Petrie quita uno y mira por el hueco; sale un lagarto · 1888 · → acercar al hueco
3 «he had a tunnel dug straight toward the middle» piramide/boca/general · la boca del túnel recién abierta, los obreros sacan ladrillos en cadena · 1888 · → acercar a la boca
4 «as soon as they took one out, the sand came pouring down» piramide/tunel/general · el túnel de lado, en corte: un hombre quita un ladrillo y la arena cae a chorro · 1888 · → acercar al chorro
5 «three times a day Petrie himself went in to put up boards» piramide/tunel/cerca · de frente, por el túnel: Petrie gatea hacia nosotros con una tabla y la encaja en el techo · 1888 · → alejar
6 «so the roof wouldn't fall» piramide/boca/cerca · GAG 5: Atom sujeta el techo de la boca con una tabla; un hilito de arena, y luego toda; solo queda fuera el sombrero · 1888 · → acercar al sombrero
7 «It took him two seasons to reach the pharaoh's chamber» piramide/corte/cerca · la pirámide en corte por un lado: el túnel avanza (o.tunel 0→1) mientras pasan soles y lunas · 1888 · → recorrer con el túnel
8 «his shoulders wouldn't fit through the hole» camara/hueco/general · desde dentro, a oscuras: el hueco del techo con la cara de Petrie y los hombros atorados · 1889 · → acercar al hueco
9 «So they sent a boy down with a rope ladder and a candle» camara/bajada/general · el muchacho baja; la luz de la vela va descubriendo la cámara · 1889 · → bajar con él
10 «saw two sarcophagi, open and empty, in a room half full of water» camara/sarcofagos/general · desde arriba, con la vela: los dos sarcófagos vacíos y el agua (golpe) · 1889 · → alejar
11 «because the robbers had gotten there long before he did» camara/hueco/cerca · arriba, en el túnel: Petrie apoya la frente en la piedra; Atom, todavía lleno de arena, le da palmaditas · 1889 · → acercar a Petrie

## lb-trampas (6) · frase 17 · sin cartela
1 «nobody had made it easy for the robbers…» piramide/corte/general · de noche, la pirámide entera en corte con su laberinto dentro; las antorchas de los ladrones entran por el sur · null · → acercar a los pasillos
2 «dead-end rooms with a trapdoor hidden in the ceiling» trampas/cuarto/general · los tres ladrones en un cuarto sin salida; palpan las paredes y uno mira al techo: la losa se corre · null · → subir al techo
3 «two fake wells» trampas/pozos/general · uno se asoma a un pozo, tira una piedra y suena enseguida; el otro ya está dentro del segundo y solo se le ve la mano que dice que no · null · → bajar al pozo
4 «a passage packed with stone that they had cleared from one end to the other» trampas/pasillo/general · sacan piedras una por una en cadena; el pasillo se vacía · null · → recorrer el pasillo
5 «only to get nowhere» trampas/pasillo/cerca · llegan al fondo: una pared; se miran los tres · null · → alejar
6 «Petrie discovered it all lying flat in the mud» trampas/lodo/general · Petrie se arrastra con la lámpara por el pasillo bajo, apunta en su libreta; llega a la misma pared y asiente con respeto · 1889 · → recorrer con él

## lb-radar (11) · frases 18–19 · cartela «2008»
1 «What Petrie never found was the guards' floor…» hoy/canal/general · el canal que parte el campo, con garzas y un barquito de papel; la pirámide detrás · 2008 · → recorrer el canal
2 «when a Belgian artist, Louis De Cordier, teamed up with some Egyptian scientists» hoy/radar/general · De Cordier y los tres científicos empujan el aparato por la arena · 2008 · → recorrer con el aparato
3 «who used radar to see what was under the field» hoy/radar/cerca · a ras de suelo, en corte: el aparato pasa, las ondas bajan y encienden una línea; Atom camina detrás de puntitas · 2008 · → bajar con las ondas
4 «what Petrie had taken for the base… might really have been the roof» debajo/tapa/general · sueño: la losa de Petrie se levanta como una tapa · null · → bajar
5 «as deep as a three-story building is tall» debajo/cuartos/general · sueño: los muros gruesos y los cuartos cerrados; al lado, una casa de tres pisos cuelga cabeza abajo como medida, con la ropa tendida al revés · null · → bajar por la casa
6 «De Cordier says the authorities asked him to stop talking about it» gabinete/estudio/general · De Cordier cierra la carpeta y la mete en un cajón; mira por la ventana · 2008 · → acercar al cajón
7 «and in 2025 he published some images, made with satellites, as he explains it» internet/satelite/general · un satélite sobre el Nilo de noche pasa su luz por el Fayún · 2025 · → acercar al Fayún
8 «that showed gigantic halls very far down» debajo/salones/general · sueño: la lámina con los salones gigantes a muchísima profundidad; arriba, el campo diminuto · null · → bajar mucho
9 «On the internet the story kept growing» internet/pantallas/general · una pared de noche llena de pantallas; en cada una, el dibujo es más grande que en la anterior · 2025 · → alejar
10 «a metal object a hundred and thirty feet long» internet/pantallas/cerca · un teléfono en la mano: el dedo sube la página y aparece el objeto brillante con forma de pastilla, con estrellitas · 2026 · → acercar al objeto
11 «I looked for a study that proved it… and I couldn't find any» internet/escritorio/general · Atom busca debajo de los papeles, en el cajón, detrás de la pantalla; se queda con un folio en blanco · 2026 · → acercar al folio

## lb-formas (6) · frase 20 · sin cartela
1 «What did get published, in 2010, was a study by the same Egyptian institute» gabinete/instituto/general · los tres científicos repasan las hojas del estudio que salen de la impresora y las grapan · 2010 · → acercar al estudio
2 «which measured a patch of the field» hoy/estacas/general · ponen estacas y cuerda en un cuadro pequeño del campo · 2010 · → acercar al cuadro
3 «a whole group of long and square shapes that are a good match…» debajo/mancha/general · la imagen se dibuja por líneas junto al dibujo de Heródoto: se parecen · 2010 · → recorrer de una a otra
4 «these devices don't see walls, they only see that the ground changes» debajo/mancha/cerca · en corte: las ondas bajan y rebotan donde cambia la tierra; Atom, abajo, busca la pared con las manos y no hay · null · → acercar a Atom
5 «to know if it's a room or a pocket of salty water» debajo/dosCosas/general · partido: la misma mancha puede ser un cuarto o una bolsa de agua · null · → quieta
6 «somebody has to dig» (si da 3,5 s; si no, dentro del 5) hoy/estacas/cerca · Atom mira el suelo, mira la pala, y la pala es más grande que él · 2010 · → acercar a la pala

## lb-hoy (7) · frase 21 · cartela «2026»
1 «nobody had officially dug at the labyrinth since 1911» hoy/campo/cerca · una pala vieja clavada y olvidada, con un nido encima; el viento mueve la arena · 2026 · → acercar a la pala
2 «but in 2026 there was a team of Egyptian archaeologists there» excavacion/cuadricula/general · la cuadrícula con cuerdas, los cascos, las brochas y las cribas · 2026 · → recorrer la cuadrícula
3 «photos went around of a trench with huge blocks of stone» excavacion/bloques/general · la zanja con los bloques enormes; todos se asoman · 2026 · → bajar a los bloques
4 «and nobody has explained yet what they belonged to» excavacion/bloques/cerca · un teléfono saca la foto; en su pantalla, los bloques; Atom mide uno con los brazos y se encoge de hombros · 2026 · → acercar a la pantalla
5 «and there's also the problem of the water» excavacion/bomba/general · la bomba saca agua hacia el canal y el nivel no baja; un arqueólogo mira la manguera · 2026 · → recorrer la manguera
6 «which came up to Petrie's waist and now covers even the entrance» excavacion/entrada/general · la entrada de la pirámide, con el agua hasta el dintel; Atom mete un pie y se queda con el agua por la cintura · 2026 · → acercar a la entrada
7 «about any stairs going down… nobody has said a word» excavacion/cuadricula/cerca · la arqueóloga levanta una tabla del suelo con mucha ilusión: solo hay más arena · 2026 · → acercar a la tabla

## lb-cierre (6) · frase 22 · sin cartela
1 «I keep thinking about those guards…» escalera/paso/general · los dos guardias, muy serios, no se mueven mientras detrás se llevan el piso de arriba en carretas · null · → acercar a los guardias
2 «little was left but small stones and a few broken pieces» cantera/resto/general · al atardecer, piedritas y tres pedazos de columna; el viento · null · → recorrer los pedazos
3 «it's the one they wouldn't show him» escalera/gran/cerca · abajo del todo: la puerta del piso de abajo, entera y cerrada, con una línea de luz · null · → acercar a la puerta
4 «people forgot the way down» escalera/guardias/general con o.arena 0→1 · la arena sube y tapa a los guardias y la escalera; quedan las dos puntas de las lanzas · null · → subir con la arena
5 «the tombs of the kings, the crocodiles, or nothing but water?» debajo/tres/general · sueño: tres huecos bajo la arena que se encienden uno a uno: los reyes, los cocodrilos y el agua · null · → recorrer de uno a otro
6 (final) hoy/atardecer/general · GAG 6: de la arena asoma la punta del hilo rojo; Atom jala, el hilo se tensa y del otro lado alguien jala también; Atom mira a cámara · 2026 · → acercar al hilo
lb-guardias p1: patios 'arena' (el guía dibuja el laberinto en corte; Heródoto señala los cuartos de abajo con el bastón)
lb-guardias p2: escalera 'guardias' cerca (los dos guardias al doble, hombro con hombro, lanzas de pie; Heródoto brinca con la lámpara)
lb-guardias p3: debajo 'reyes' (sueño: Heródoto entre los reyes de piedra; la cola se mete detrás de la columna)
lb-guardias p4: inserto 'rollo' (la mano dibuja el edificio y tacha con rojo la parte de abajo)
lb-guardias p5: escalera 'paso' cerca (GAG 2: Atom de puntitas, las dos lanzas se cruzan a contraluz)
lb-guardias p6: lago 'orilla' general (los ojos del cocodrilo; dos griegos se esconden uno detrás del otro)
lb-guardias p7: lago 'santuario' (Sobek al amanecer: los niños ponen lotos y todos se postran)
lb-guardias p8: lago 'cocodrilo' general (la niña le rasca la barbilla, el sacerdote le lima la uña, Atom lo abanica)
lb-guardias p9: lago 'tumba' (el sacerdote deja la lamparita y se postra)
lb-pastel p1: lago 'orilla' cerca (la barca de vela atraca, Estrabón salta al muelle y el anfitrión lo recibe con los brazos abiertos)
lb-pastel p2: lago 'cocodrilo' cerca (de frente: Estrabón se quita el sombrero, el cocodrilo abre un ojo y él da un brinco)
lb-pastel p3: inserto 'bandeja' (la mano del anfitrión pone el pastelito, la carne y la jarrita)
lb-pastel p4: lago 'boca' (un sacerdote le abre la boca, el otro le vacía la bandeja; traga; Estrabón mira)
lb-pastel p5: lago 'nado' (cruza el lago con una garcilla en el lomo; los de la orilla le dicen adiós)
lb-pastel p6: lago 'carrera' general (llega el visitante con la bandeja en alto; los sacerdotes corren con las túnicas recogidas)
lb-pastel p7: lago 'carrera' cerca (GAG 3: le dan otra vez de comer y se le come el sombrero a Atom, que le ofrecía una galletita)
lb-pastel p8: patios 'corredor' (Estrabón sigue al guía de la antorcha, se va a otra puerta y vuelve corriendo)
lb-pastel p9: patios 'cruce' (el mercader perdido pasa corriendo tres veces, cada vez por otro lado)
lb-pastel p10: templo 'ofrendas' (los sacerdotes llenan la mesa del faraón y levantan los brazos)
lb-pastel p11: templo 'azotea' (Estrabón mira las losas; el mercader asoma por un patio, y luego por la otra punta)
lb-cantera p1: heracleopolis 'plaza' general (la estatua de la mangosta; una de verdad sale de la cesta y se queda el huevo)
lb-cantera p2: heracleopolis 'plaza' cerca (desde la muralla: el huevo estrellado en la bandera del cocodrilo; se dan la vuelta)
lb-cantera p3: heracleopolis 'plinio' (Plinio escribe; un rollo más y la torre se le cae)
lb-cantera p4: cantera 'esquina' (mazazos, la nariz en el suelo, el vecino que se va silbando con el mazo a la espalda)
lb-cantera p5: heracleopolis 'ribera' (la mangosta rueda el huevo; el cocodrilo asoma)
lb-cantera p6: cantera 'mostrador' (los nudillos, la cuerda, el sillar en la cabeza del cliente)
lb-cantera p7: cantera 'fila' general (la fila al horizonte; dos con una columna en alto; Atom y su carretilla)
lb-cantera p8: cantera 'fila' cerca (GAG 4: Atom sale volando)
lb-cantera p9: cantera 'siglos' (el edificio baja; Atom cruza el cielo; las casitas)
lb-cantera p10: cantera 'pueblito' (Atom cae, abre el plano de los alemanes y se tacha)
lb-radar p1: hoy 'canal' general (los dos guardias solo en el reflejo, del revés; el barquito de papel los deshace)
lb-radar p2: hoy 'radar' general (De Cordier le da la mano al científico y empujan todos el aparato)
lb-radar p3: hoy 'radar' cerca (en corte: las ondas bajan y encienden una línea; Atom detrás de puntitas)
lb-radar p4: debajo 'tapa' (sueño: Petrie en su hoyo, encima de la losa; se levanta como una tapa y Atom mira desde abajo)
lb-radar p5: debajo 'cuartos' (sueño: el aparato en pequeño cruza por arriba, se encienden los cuartos y la casa de tres pisos baja boca abajo)
lb-radar p6: gabinete 'estudio' (De Cordier cierra la carpeta y la mete en el cajón; Atom se tapa la boca)
lb-radar p7: internet 'satelite' (Atom montado en el satélite; tres imágenes de colores y el haz en el Fayún)
lb-radar p8: debajo 'salones' (la lámina se dibuja y Atom baja volando por el pozo hasta la sala)
lb-radar p9: internet 'pantallas' general (cada pantalla más grande; dos amigos con el móvil y Atom que recula)
lb-radar p10: internet 'pantallas' cerca (el objeto en el teléfono; Atom lo mide con la cinta y se le acaba)
lb-radar p11: internet 'escritorio' (Atom busca en papeles, cajón y detrás de la pantalla; se queda con el folio en blanco)
lb-formas p1: gabinete 'instituto general' (la hoja del estudio pasa de mano en mano, le ponen la tapa y se pone de pie; palmada al carrito del radar)
lb-formas p2: hoy 'estacas general' (cierran la cuerda corriendo; el carrito pasa por el cuadro y la arena enseña las manchas)
lb-formas p3: debajo 'mancha general' (la mesa: la imagen por líneas, unida al papiro; Heródoto de papel)
lb-formas p4: debajo 'mancha cerca' (bajo tierra: Atom se apoya en una pared imaginada que se deshace; un puñado de cada tierra)
lb-formas p5: debajo 'dosCosas general' (cuarto o bolsa de agua; los dos científicos discuten y Atom clava su pala, en la loma de delante)
lb-hoy p1: hoy 'campo cerca' (la pala de 1911 con el nido; Atom tira de ella y se cae)
lb-hoy p2: excavacion 'cuadricula general' (la arqueóloga cepilla un trozo de columna y levanta una astilla)
lb-hoy p3: excavacion 'bloques general' (los del borde sacan fotos que se van volando; Atom salta junto al bloque de pie)
lb-hoy p4: excavacion 'bloques cerca' (el teléfono, la foto y Atom que se encoge de hombros)
lb-hoy p5: excavacion 'bomba general' (Atom en la manguera; el recuerdo de Petrie en sepia, con el agua por la cintura)
lb-hoy p6: excavacion 'entrada general' (Atom baja los escalones y se queda con el agua por la cintura)
lb-hoy p7: excavacion 'cuadricula cerca' (levantan la tabla: arena)
lb-patios p1: mapa 'egipto' (Atom corre con el hilo de El Cairo al laberinto y un destello mide la distancia)
lb-patios p2: mapa 'fayun' (vista aérea del oasis; Atom luciérnaga lo rodea con una raya de oro)
lb-patios p3: fuera 'obra' (los obreros encajan la losa ante Amenemhat y su pirámide)
lb-patios p4: fuera 'entrada/cerca' (Heródoto llega en burro y se cae sentado de mirar arriba)
lb-patios p5: fuera 'siglos' (pantalla partida: Heródoto y el turista de Roma hacen lo mismo; medalla «=»)
lb-patios p6: patios 'patio' (patio de columnas con estanque; Atom ata el hilo a la columna)
lb-patios p7: patios 'cuartos' (corte de cuartos y galería; Heródoto y el guía delante, Atom detrás con el hilo)
lb-patios p8: patios 'patio/cerca' (columna y puertas; Atom acaba colgado de su propio hilo)
lb-patios p9: fuera 'grecia' (Heródoto saluda a los templos y escribe en el papiro)
lb-patios p10: inserto 'balanza' (los templos griegos llueven en un plato y el laberinto pesa más)
lb-tunel p1: piramide 'ladera' general (Petrie sube la escalera y busca en la grieta; Atom toca los ladrillos y pega la oreja)
lb-tunel p2: piramide 'ladera' cerca (Petrie saca un ladrillo, se asoma al hueco y sale un lagarto; Atom con la lupa)
lb-tunel p3: piramide 'boca' general (la cadena de ladrillos hasta Atom; Petrie marca la línea con el cordel)
lb-tunel p4: piramide 'tunel' general (el obrero enseña el ladrillo y la arena se viene abajo a su espalda)
lb-tunel p5: piramide 'tunel' cerca (Petrie gatea de frente con la tabla a cuestas y la sube al techo)
lb-tunel p6: piramide 'boca' cerca (GAG 5: Atom sujeta el techo, le cae toda la arena, queda el sombrero)
lb-tunel p7: piramide 'corte' cerca (dos temporadas: el túnel avanza, días y noches, Petrie va y viene con la maleta)
lb-tunel p8: camara 'hueco' general (Petrie atorado en el hueco, con la cabeza y los brazos fuera, desde dentro)
lb-tunel p9: camara 'bajada' general (el muchacho baja por la escala con la vela; Petrie tumbado arriba)
lb-tunel p10: camara 'sarcofagos' general (los dos sarcófagos vacíos; salta una rana, un cuenco choca con la tapa)
lb-tunel p11: camara 'hueco' cerca (Petrie apoya la frente en la viga; Atom lleno de arena le da palmaditas)
lb-trampas p1: piramide 'corte' general (sueño: de noche, las tres antorchas dan vueltas por el laberinto de dentro)
lb-trampas p2: trampas 'cuarto' general (sueño: palpan las paredes y se corre la losa del techo)
lb-trampas p3: trampas 'pozos' general (sueño: la piedra en el pozo falso, la mano que dice que no, el pasillo relleno)
lb-trampas p4: trampas 'pasillo' cerca (sueño: las piedras se abren como un telón y detrás hay una losa lisa)
lb-trampas p5: trampas 'lodo' general (Petrie se arrastra por el lodo, apunta y llega a la misma losa)
lb-gancho p1: escalera 'gran' (la miniatura: Heródoto grande con la lámpara y las dos lanzas que se cruzan en «refused»)
lb-gancho p2: fuera 'giza' (Heródoto camina junto al Nilo y saluda al arriero del burro; mira las pirámides)
lb-gancho p3: fuera 'giza' cerca (Heródoto dibuja la pirámide sentado en un bloque; Atom se cuelga para espiar y disimula)
lb-gancho p4: fuera 'entrada' (el laberinto entero; a Heródoto se le cae el rollo y se va rodando)
lb-gancho p5: escalera 'guardias' (Heródoto al doble alumbra los escalones y los dos guardias lo sacan y dicen que no con el dedo)
lb-gancho p6: fuera 'aire' (el laberinto se deshace en bloques que vuelan; el último se queda atrás y sale corriendo)
lb-gancho p7: hoy 'campo' (Atom abre una puerta de luz donde no hay nada; el pez salta en el canal)
lb-gancho p8: debajo 'escalera' (Atom con la oreja en el suelo toca y la escalera se dibuja debajo; dos ojos)
lb-cierre p1: escalera 'paso' (los guardias quietos mientras los carros se llevan el edificio)
lb-cierre p2: cantera 'resto' (Atom arma una puertecita con pedazos y se le cae)
lb-cierre p3: escalera 'gran' cerca (sueño: la luciérnaga ilumina la puerta de oro intacta)
lb-cierre p4: escalera 'guardias' con arena (la arena tapa a los guardias; quedan las puntas y pasa una caravana)
lb-cierre p5: hoy 'atardecer' (Atom jala el hilo rojo y alguien jala del otro lado)
lb-cierre p6: debajo 'tres' (sueño: tumbas, cocodrilo y agua se encienden; dos ojos y dos jalones)
lb-petrie p1: mapa 'viejo' (Atom patina subido al trapo y borra el laberinto; la vela se consume)
lb-petrie p2: hawara 'llegada' (la caravana llega; Petrie señala la cima y el muchacho salta)
lb-petrie p3: hawara 'lomas' general (Petrie sube a la loma con el catalejo; el obrero planta el baúl)
lb-petrie p4: hawara 'lomas' cerca (los dos alemanes en sepia sobre el plano; Petrie entra en color y dice que no)
lb-petrie p5: hawara 'cuartito' (toca las dos paredes, huele la olla y la levanta; los obreros se encogen de hombros)
lb-petrie p6: hawara 'campamento' (pasa de largo ante la estatuilla de oro y recoge un tiesto del montón)
lb-petrie p7: hawara 'zanja' general (Petrie pica en el hoyo y se le viene encima la lluvia de piedritas)
lb-petrie p8: hawara 'zanja' cerca (la capa cortada, alta como Petrie, y los jalones de banderín hasta el horizonte)
lb-petrie p9: hawara 'visitas' (atardecer: enseña la astilla, el señor golpea con el bastón y se ríen)
lb-base p1: hawara 'piso' general (barren las astillas; el muchacho patina por el piso liso)
lb-base p2: hawara 'piso' cerca (desde arriba: Petrie cuenta pasos y el laberinto se enciende en las losas)
lb-base p3: fuera 'lineas' general (sueño: la libreta y el laberinto que se levanta en líneas de luz)
lb-base p4: fuera 'lineas' cerca (sueño, desde el aire: Luxor y Karnak encajan; Atom estaciona su burro en el rincón)
lb-base p5: cantera 'cincel' (parten el bloque del cocodrilo; dos cargadores se llevan el ojo de una estatua)
lb-base p6: inserto 'astilla' (la mano de Petrie sube de la cesta y le caen las piedritas)

- CAMBIOS TRAS EL BORRADOR (mandan): lb-guardias 3, en el sueño baja Atom con la lamparita (Heródoto nunca bajó); lb-guardias 5, Atom a 1,35 a contraluz; lb-pastel 3, el anfitrión sirve desde nuestro lado y solo se ven sus manos canónicas (una figura al triple es un primer plano).
