# Encargo: montar los capítulos del hotel

Escribes `caps/capNN.js` de esta carpeta (solo tus capítulos; ningún otro archivo; nada de commits). Se ve entero en una pantalla grande: cada plano tiene que aguantar solo.

## Antes de escribir
1. `../motor/GUIA.md` (normas, Pintor, `P/en/R/S`, ritmo y sonidos; lo que dice del búnker, del capitán y de `mundo` no vale aquí) y las secciones «Cómo se monta» y «Comprobar» de `../motor/ENCARGO.md`.
2. `PLANO.md`, y las **cabeceras** de `figuras.js`, `clientes.js`, `casa.js`, `lugares-a.js`, `lugares-b.js` e `insertos.js`: mandan sobre el PLANO en opciones y coordenadas. `historia.js`: el estado de cada día (`m.E`), que va en `hotel({...E,…})`.
3. Modelo de código: `../02-panaderia/caps/cap06.js` y `cap12.js`. Nivel: `../motor/ejemplos/*.jpg`.
4. Tu capítulo, el anterior y el siguiente en `../historias/03-hotel-guion.md`: `en(p,'…')` busca esas palabras.
Comprobar, desde `../motor`: `HISTORIA=03-hotel node vista.mjs --planos x NN`, `--barrer x NN` y `--hoja <carpeta> NN 0-24 2` (luego 25-49…), y mirar todas las hojas.
`R(t0,t1,'SITIO',habitaciones,quejas)`: 5–8 s al empezar el capítulo y cuando cambia un número (el que no se pasa, no sale).
La máquina va cargada (4 núcleos): **una sola** orden de `vista.mjs` a la vez.

## Lo que se mantiene en todo el vídeo
- **La cara de él cada 3 o 4 planos.** Es comedia: el miedo está en sus ojos y la sonrisa profesional, en su boca. Las ojeras crecen: 0 el día 1, .3 el 8, .6 el 15, 1 el 29.
- **Los clientes son enormes, educados y dan miedo de verdad**: nunca monos, nunca fantasmas. Se mueven despacio, se inclinan, y la luz de su cabeza tiñe la pared (`brillaCli`). El de la 101 (`jefe`) manda en el plano en el que sale. Los demás, variados (`tinte`, `extra`).
- **«Muy típico» y el fogonazo**: blanco puro de 3–5 fotogramas (`fogonazo`), silencio y humo. Nadie sufre y no hay sangre.
- **La regla** (ficha escrita a mano) se ve entera al final del 2, y vuelve de un vistazo en el 4, el 12 y el 17.
- **La persona doblada como una camisa** es EL dibujo de la historia: ternura y risa, nunca grima.
- **Pistas que no se adelantan:** las de `PLANO.md`. Hasta el 9, ni una persona dentro de una maleta, ni una insinuación dibujada; Elías, sin cara hasta el 15.
- **Coherencia del vestíbulo:** chaqueta de don Ernesto en el perchero del 3 al 12; Robles la lleva del 13 al 17; la gorra roja, en la estantería hasta el 8 y en Leo desde entonces; el tablero de llaves con las que toquen (`E.llaves`); los sellos del libro, los que toquen.
- **El teléfono de Elías**: siempre a las dos, siempre de noche, con lámpara ámbar; a él se le dibuja a tinta, de espaldas, en el diario.
- **El diario** es la libreta del recepcionista: fichas del hotel, planos del edificio, listas, cuentas. No más de dos páginas seguidas.

## Capítulo a capítulo (planos que no pueden faltar; el resto, tuyo)
- **0 · Una habitación libre** (d21; 1 / 2). El hotel entero de noche en corte, con cabezas encendidas por todas partes; tú sonriendo tieso; los cinco en la quinta; el libro con dos sellos; una llave sola en el tablero; el dedo enguantado en el timbre. Sin portadilla.
- **1 · El último turno** (d1; 40→33). El hotel de carretera solo en la noche, y el cartel de «MIRAMAR» a trescientos kilómetros del mar. La placa. La carta en el bolsillo. **El autobús que se posa sin ruedas** (plano grande), la fila que baja, los tentáculos bajo el abrigo, los cuatro ojos. El librito y «¿Con baño o con ducha?»: tu boca se adelanta a tu cara. Las fichas, las maletas subidas con un dedo, el polvo en el guante. El fogonazo por debajo de la puerta.
- **2 · Muy típico** (d1; 33→31, y el rótulo QUEJAS sale por primera vez con 0). La cama caliente de la 108 y los lentes. Las llamadas, una a una, con cada voz en su cama. La subida descalzos por la escalera, en corte. Don Ernesto gritando a siete torres con tentáculos. Los tres sellos. La percha. El fogonazo, el humo y el zapato. **El objetivo que baja por tu cara hasta la placa.** La regla.
- **3 · La quinta planta** (d2; 31). El ascensor de cuatro botones; el armario que se corre y la escalera; el plano del edificio en el diario con la quinta que no está. Los cinco presentados de uno en uno. Las cuarenta y una quejas de Robles y el sándwich abierto. La tele (pirámides, góndolas, supermercado). «Temporada alta». Otro autobús.
- **4 · El cisne** (d3; 29 / 0→1). Doblar cisnes con orgullo; el de la 101 con su pasa. «Hay un animal en mi cama». **El cisne que se desmaya y la fila entera que da un paso atrás.** El renglón, el sello, el olor. La quinta escuchando; el elefante de Robles. La ficha con lo aprendido.
- **5 · La voz de Elías** (d5; 26 / 1). El teléfono a las dos y el café. «¿Es usted una persona?». Dos hoteles en la noche unidos por un cable. La risa con la mano en la boca, en los dos lados. El jabón comido en la cama. El desayuno: **silencio, el mordisco y las burbujas** que suben por todo el comedor. La frase del despertador.
- **6 · El estacionamiento** (d6; 25 / 1). El abrigo, los cuarenta pasos, el cliente y la farola. La cabeza que se vuelve. **El tirón del abrigo y el botón que salta.** «Está incluida en el precio». La playa. Las fichas: garabato, garabato, «30 · 12:00». La cara de «se van».
- **7 · Zoológico** (d8; 20 / 1). La del sombrero rojo pide un animal; la cola de los que quieren el suyo; el jardín con todos paseándolos; el de la 101 cambiándose de lado. Las maletas que pesan (la cadera, el carrito, la alfombra que se hunde). **El cliente que pega la cabeza a la maleta y escucha**, de noche, quieto. La llamada, y la mano que se queda en el teléfono.
- **8 · El botones** (d10; 16 / 1). El numerito que baja solo. **Las puertas que se abren: Leo en pijama y el de la 101 doblado contra el techo.** La gorra que vuela en cámara lenta. «¿A qué piso?». La maleta que no se mueve, la barbilla que tiembla, el palmo ganado. La propina. El discurso que acaba en llanto. La piedra que alumbra a los cinco. «La maleta».
- **9 · La maleta que ronca** (d12; 14→12 / 1). El ascensor en corte subiendo; el ronquido (tu ojo que se abre). Parado entre dos pisos, en amarillo. Los pulgares en los cierres. **El muchacho de la gasolinera, doblado.** El hotel entero en corte con una persona dentro de cada maleta, al lado de cada bañera. Tú subiéndolas, visto otra vez. La puerta golpeada, la sonrisa, el ronquido y «Muy típico».
- **10 · Doblado como una camisa** (d13; 12 / 1). Los cinco mirando al suelo. La repisa imaginada, entre el cenicero y el plato de Venecia. El plan tirado a la basura. La señora que se despliega como una sábana. Doblarla y la tercera balda: **tres pasos atrás y no se distingue**. Las toallas, la bolsa de agua, el despertador en la oreja: suena como un corazón. La espera en el pasillo y «buenos días».
- **11 · Sábanas** (d15; 10 / 1). El turno en marcha, en cadena, con ritmo de taller; Nuria e Iván doblando perfectos. Las pinzas con nombres; los dos de la panadería en la misma balda; la hamburguesa. Elías y su bodega, a tinta. El de la 101 abrazado a su maleta en la bañera. **El dedo que pasa por el pliegue, el suspiro de la sábana y el tuyo.**
- **12 · Arriba caminan** (d17; 7 / 1→2). El baile sin música encima de los colchones, a la luz de la piedra: precioso. La tabla. Los cuatro dedos y el quinto. Las palomas. El segundo sello. La subida del jefe piso a piso, en corte, contigo detrás ofreciéndole cosas. Las rayas en curva del suelo, el armario que se corre, la escalera estrecha y la puerta que se abre.
- **13 · El mejor empleado** (d18; 6 / 2). Robles de director, encuadrado como un héroe. «¿Usted ha visto qué horas son?». Los dos dedos en el codo. La 101 arreglada (ventana, bombilla, jabón, cuadro) y **el guante que no te enseña**. El desayuno reorganizado y las inclinaciones. El café con platito. El libro que respira.
- **14 · A alguna hora** (d20; 4 / 2). Todo en voz baja: tu cara, el teléfono, el cable, la lámpara. Los pasos que no se ven. La chaqueta que roza el auricular. **«Me dejas apuntado, entonces», el clic, y nadie.** El amanecer con el teléfono en la oreja. La lista de Robles. «¿Tiene usted toallas?». Las luces del horizonte.
- **15 · La última habitación** (d21; 4→0 / 2). Los autobuses y la fila; la última llave; el timbre del principio. Los cinco dedos. La cortina, los botones y los gorritos. **La puerta que se abre y los cinco en fila de uniforme.** «Qué personal tan amable». Las maletas del Bellavista; la de la 410. **La cara de Elías por primera vez.** Tú con él en las rodillas. El cajón y la bufanda.
- **16 · La 101** (d29; 0 / 2). La reunión entre lavadoras. «Es del hotel». El cuadro torcido y el jefe enderezando de cuadro en cuadro, con Iván dos puertas más allá: es un baile. Don Ernesto que da órdenes dormido y no se dobla. Los pasos. La cortina y **«El comedor abre cuando yo lo diga»**. Robles termina la frase. El cisne que se cuela en la maleta: se ve un instante.
- **17 · La salida** (d30; 0→40 / 2). El vestíbulo de día con la fila entera, las llaves que vuelven al tablero, los tictac. El jefe, el charco, los cierres, el cisne mojado. El bolígrafo destapado. **Robles bajando en pijama** y tapándote entero. El fogonazo y la zapatilla. La puerta giratoria y la maleta que se queja. «Quiero devolver esto». El cisne escurrido y colocado en el centro.
- **18 · Cinco estrellas** (d30; 40 / 2). Los autobuses que se levantan. Elías en el sofá y **el servicio de despertador**. El botón rojo y todos los teléfonos a la vez; los bostezos por la escalera. Don Ernesto, la carta blanda. La chaqueta fuera. Las cinco estrellas. La risa de los dos. El teléfono, la ventana que oscurece y el cielo entero lleno de luces. «Para todos»: el último plano, largo, tu cara con el teléfono y las luces en los ojos, y se apaga con 14 s de aire.

## Reparto
Los capítulos duran de 2 a 3,5 min: de 40 a 60 planos cada uno (unos 22–25 por minuto). Nada de repetir el mismo encuadre de `hotel()` o de `recepcion()` en dos capítulos seguidos: cada uno estrena al menos tres encuadres.

## Lo aprendido en los zombis (no lo repitas)
- Un personaje no cambia de ropa ni de mano entre dos planos seguidos; el detalle (`insertos`) lleva la misma manga, luz y hora que el plano general de al lado.
- Nada de objetos que tapan el texto que hay que leer; ningún rótulo cortado por el borde; ninguna cara tapada por una etiqueta de `R`.
- Los planos de menos de 1 s, solo en un golpe; el movimiento de cámara nunca se sale del dibujo (100 px de margen).
- Los tiempos son provisionales y cambiarán un poco: todo colgado de `en(p,'…')`, y ningún plano que se rompa si dura un 20 % más o menos.

## Qué devuelves
Por capítulo: planos y duración; fallos de los dibujos ajenos (qué función, qué pasa); planos de los que no estás seguro. Sin notas largas.

## Avisos de quien dibujó los sitios
- La última llave en irse es la 106 (antes, 410, 409 y 408): `ordenLlaves`. `HT.fijo(clave,fn)` guarda un fondo fijo (lento sin ella).
- Ascensor: las mismas puertas de latón en `hotel()` y en `ascensorC()`; con `ascD` se ven la cabina y su gente.
- En `hotel()` los pasillos tienen las puertas 1–6 a la izquierda y 7–10 a la derecha: `HOTEL.puerta(205)`. Quien sube la escalera va en `enEsc` con `HOTEL.sube(n,u)`.
- En los cuartos 7–10 el tabique corta en recto los tentáculos del nudo: ningún plano se para ahí.
- En la bañera los altos ya van encogidos; en pasillos y vestíbulo pon tú `alto:.92`/`inclina` al largo y `techo:500` al jefe.
- Fachada con fila: para lucirla, `cam:'bus'`. En `cam:'tras'` con la fila llena los clientes tapan la puerta. En `cam:'frente'`, `cliS`/`cliY` para que no se corte la cabeza del largo.
- `doblado` cambia de golpe de la cara de frente al cuerpo de perfil hacia `k`≈.16: tápalo con un corte, una mano o el fogonazo.
- El armario del pasillo queda al fondo: acércate con la cámara o usa `armarioC`.
- Los sitios, por su nombre: `recepcion fachadaH estacion pasillo ascensorC comedorH` (lugares-a) y `habitacion bano quinta telev lavanderia centralita bellavista jardin` (lugares-b). `HB.luzCli(...)` para la luz de un cliente cercano.
- Quinta: la piedra solo sale si se pide; «todos mirando al suelo» es `cada:{leo:{my:1,cab:…}}`; de pie los cinco, con `labor:0`. Con la piedra como única luz el suelo tira a verdoso: añade algo de azul o de ámbar.
- Estante de la lavandería: para sacar a una persona y desdoblarla, `vivo:i=>false` y `doblado` encima.
- Jardín: con 3 o 4 clientes, no más.
- Bellavista: Elías no enseña la cara sin `cara:1` (hasta el 15, nunca).
- El hotel se llama Miramar; el Bellavista es el de Elías.
- `pasillo()` sin `cliente:null` dibuja un cliente. `luzN`, `flash` y `brillaCli` casi no se notan en escenas iluminadas: añade luz propia en `post`.
- Don Ernesto en camisa va sin corbata (se la quitan en el 2); con `corbata:'#8a2f34'` la lleva.
- Los capítulos ya montados (`caps/`) son también modelo: mira el 1 y el 2 para no repetir sus encuadres y para copiar trucos.
- Rápido de comprobar: `HISTORIA=03-hotel node vista.mjs --mover x NN` avisa de lo que aparece de golpe dentro de un plano y de los planos quietos.
- **La ropa de los cinco de la quinta:** hasta el 14 van con lo suyo (Robles de traje, doña Carmen con su rebeca, Leo en pijama de cohetes, Nuria con bata, Iván en pijama); Leo lleva la gorra roja solo cuando la historia se la pone (desde el 8). **Los uniformes hechos con la cortina (`ropa:'camareros'`, `'cocinera'`, `'director'`, `'botones'`) no existen hasta el final del 15, cuando se abre la puerta: verlos antes estropea la sorpresa.** `quinta()` ya los viste así por defecto; en el 15 (tras la puerta) y el 16, pásales la ropa.
- Los números de habitación van del 101 al 110, 201–210, 301–310 y 401–410: ningún otro.
- `comedorH`: los rayos del ventanal ya nacen en el cristal (antes cortaban las caras en y 452): no hace falta ningún parche.
