# Encargo: montar los capítulos de la segunda parte del búnker

Escribes `caps/capNN.js` de esta carpeta (solo tus capítulos; ningún otro archivo; nada de commits). Se ve entero en una pantalla grande: cada plano tiene que aguantar solo.

## Antes de escribir
1. `../motor/GUIA.md` (normas, Pintor, `P/en/R/S`, ritmo y sonidos) y las secciones «Cómo se monta» y «Comprobar» de `../motor/ENCARGO.md`.
2. `PLANO.md`, y las **cabeceras** de `figuras.js`, `casa.js`, `lugares-a.js`, `lugares-b.js`, `lugares-c.js` e `insertos.js`: mandan sobre el PLANO en opciones y coordenadas. `historia.js`: el estado de cada día (`m.E`; el mundo de fuera va en `corte({...E.mundo,…})`). También valen los sitios y objetos del primer vídeo (`../motor/FUNCIONES.md`).
3. Modelo de código: `../03-hotel/caps/cap09.js` y `cap14.js`. Nivel: `../motor/ejemplos/*.jpg`.
4. Tu capítulo, el anterior y el siguiente en `../historias/04-bunker-2-guion.md`: `en(p,'…')` busca esas palabras. El capítulo 0 tiene DOS párrafos (se parte antes de «En tu calle»).
Comprobar, desde `../motor`: `HISTORIA=04-bunker-2 node vista.mjs --planos x NN`, `--barrer x NN`, `--mover x NN` y `--hoja <carpeta> NN 0-24 2` (luego 25-49…), y mirar TODAS las hojas.
`R(t0,t1,'SITIO',arriba,abajo)`: 5–8 s al empezar el capítulo y cuando cambia un número (el que no se pasa, no sale). ABAJO no se estrena hasta el cap. 3 (cuando él entiende que abajo hay alguien).
La máquina va cargada (4 núcleos): **una sola** orden de `vista.mjs` a la vez, y nunca encadenada con `| head`.

## Lo que se mantiene en todo el vídeo
- **Es terror de gente quieta.** El plano se queda medio segundo más de lo cómodo; lo que da miedo está al fondo, en foco, sin que la voz lo diga: Fermín mirando, tres sonrisas a la vez, una sombra que no se ha ido. Nunca un susto gratuito, nunca sangre.
- **La cara de él cada 3 o 4 planos**: educado, aterrado, con la voz de los pasajeros. El humor es suyo.
- **Los falsos no parpadean y no respiran** (ni polvo, ni balanceo: `respira:0`). Todo lo demás del plano sí se mueve: es lo que los hace raros. Su sonrisa llega tarde (medio segundo después de la frase).
- **Los golpes** (tres, iguales y seguidos) siempre suenan y se ven (`S(t,'golpes3',{n,lejos})` + ondas o `corte({golpesH})`) en el mismo instante. En los silencios largos del guion van los golpes, con plano propio.
- **Las 3:10**: la hora se ve en un reloj de verdad (despertador en la lata, reloj de pulsera), no en un rótulo.
- **El tres en raya** tiene que ser una partida posible: círculo tú, equis él (él empieza por el centro). La trampa: una equis encima de un círculo que ya estaba.
- **Pistas que no se adelantan:** las de `PLANO.md`, al pie de la letra.
- **Ropa y suciedad:** la tabla de `PLANO.md`. Quién es falso y desde cuándo:
  Fermín, siempre · cartero, desde el cap. 4 · señora, desde el 5 (la noche del 16 aún es ella) · pocero, desde el 7 · padre, desde el final del 7.
- **El diario** es la libreta del capitán: recuento de la calle (diez monigotes), plano de las casas, la regla, la cuenta de cinco y cinco. Uno de cada seis planos, nunca más de dos seguidos.
- Los diez de la calle son siempre los mismos: capitán, Fermín, señora (con el perro), pocero, cartero, padre, madre, niño, niña, bebé.

## Capítulo a capítulo (planos que no pueden faltar; el resto, tuyo)
- **0 · La cara prestada** (10). El túnel y el agujero con el sombrero del primer vídeo (recuerdo); tu cocina de noche, Fermín durmiendo tieso; **los tres golpes desde debajo del suelo en el silencio**; tu cara; la casa en corte y la tierra negra; **en «con su cara puesta», Fermín de frente, muy cerca, con dos agujeros en el sitio de los ojos y algo que mira desde dentro**. Este plano es la portada: el mejor del capítulo. Sin portadilla.
- **1 · Diez arriba** (d14; 10). La cocina de la tarde, las tostadas y los golpes, como acabó el primer vídeo. El recuento por la calle, uno a uno, con el diario. Fermín con la mano levantada mirándote a ti. El trapo mirado como una avispa. **La madrugada: las dos mantas, los nudillos que no llegan a tocar, y Fermín que no respira** (la manta quieta, la llama que sí se mueve).
- **2 · El cartero** (d15; 10). La puerta puesta de mesa, las aceitunas, todos presentándose. El cartero adivinando, contando puertas. **El sobre: Anselmo.** Los ruidos raros por orden (diario). Fermín a oscuras en la cocina: «¿Qué quería el cartero?».
- **3 · La partida** (d15; 10 / se estrena ABAJO 1). El corte de la casa con los golpes subiendo. El rincón del fregadero, la vela tapada con la mano, la partida en el polvo, Fermín al fondo siempre en cuadro. **La equis encima del círculo y la risa** (ondas chiquitas, el polvo que tiembla). El recuerdo de las cuarenta partidas perdidas con educación. El sombrero, el chaleco y el bigote… (la figura montada por piezas, como un disfraz). «¿Ganaste?».
- **4 · Acero inoxidable** (d16; 10 / 1→2). El desayuno, con el abrelatas en medio como una pistola. **Las letras del mango.** El apretón de manos del primer vídeo otra vez, ahora entendido: los segundos que tarda, la mano que lee en el bolsillo. El cartero en el buzón, tiznado; la sonrisa tarde. Volver a casa con alguien mirando cómo andas. Los cinco golpes y los otros, torpes.
- **5 · Te tocaba a ti** (d17; 10 / 2→3). La partida; te duermes; **el amanecer que cruza la cocina y Fermín en la misma postura con la tiza en alto** (plano largo de luz que cambia). El interruptor. El perro en el felpudo; la señora y sus brazos en forma de cuna; el perro bajo la gorra. La cuenta de quién vivía solo. **La regla, en el diario, entera.** «Duermes con Fermín»: las dos mantas otra vez.
- **6 · Todos juntos** (d18; 10 / 3). Tú en la silla con voz de vuelo; las tres caras muy atentas. Fermín sin sombrero: «vigilando». Los colchones como un avión; las cabezas contadas; tres boca arriba. Los ronquidos dibujados como un mueble. **La vela, el silencio y el reloj: 3:15.**
- **7 · La guardia** (d19; 10 / 4→5). El del pozo muy derecho; «Qué interesante». La silla sola en la entrada: es una cola (diario). **La votación: cuatro manos a la misma altura.** El padre y la mano en el hombro, con cuatro mirando desde cuatro sitios. La noche: el padre de espaldas en la silla con la luna en los pies; contesta con uno; **la mano de Fermín en tu brazo**; la silla vacía; el que vuelve de puntillas.
- **8 · Tres** (d20; 10 / 5). Cinco y cinco. La lista con tu nombre. El uniforme, el cucharón, la silla. **Los golpes bajo la silla, en corte.** El recuerdo del día seis (el búnker, un golpe). La pregunta, casa por casa (corte de toda la calle con sus golpes). Los tres golpes que parecen mucha gente; los pasos que se alejan. **Los dos zapatos por debajo de la puerta: «Ahí fuera eres uno».**
- **9 · La trampa** (d21; 10 / 5). Los dos a cada lado de la puerta hasta que clarea. El campeonato: el mismo gesto (el dedo gordo) con cada uno y cada reacción, con ritmo; el grito del niño; el manotazo. El padre y sus dos sonrisas; el niño al oído. El grifo sin agua; **los cinco muy juntos mirando a la ventana**.
- **10 · Debajo de la mesa** (d22; 10 / 5). Fermín congelado en su turno. La trampilla y los seis peldaños; el sombrero que se recuerda en el suelo. **Las cuatro tablas.** La ferretería y los dieciocho sacos (primer vídeo): «se lo hiciste tú». El agujero, la vela que se pone azul, el sueño; a gatas. **Los dos dedos que sacuden la rodilla: «Te has manchado en el baño».**
- **11 · Aire para seis** (d23; 10 / 5). El plan en el diario (el corte a tinta: manivela, túnel, tubo, agujero). La madre y la papa. El aceite de atún, las latas que se suman, el tubo que llega y sobra. La última noche en fila; «está contando ovejas». **El ruidito seco y Fermín de espaldas sujetándose la cara.**
- **12 · Los huecos** (d24; 10 / 5). Los cinco sentados, las cinco equis, las cinco manos. La bajada. El pasadizo. **Los cinco dormidos con barro; las caras en sus clavos.** Los huecos vacíos por tamaños, hasta el que mide como una caja de zapatos; **la gorra dibujada**. Anselmo, por fin: su cara.
- **13 · Le tocaba a usted** (d24; 10 / 5). La manga y la cara; las cien vueltas y la escalera. **La linterna se apaga; negro; los dos ojos muy arriba.** Los golpes, tus tres, los cinco de atrás. Los ojos que se vuelven, ladean, se apagan. «Le tocaba a usted». La mano llena de callos. «Está torcido».
- **14 · El turno de la niña** (d24; 10 / 5). El tubo de boca en boca. La casa, dos horas después: nadie se ha movido; **la niña, la tiza y el círculo**; las cinco cabezas; salen en fila sin arrastrar las sillas. La voz dentro de las latas. La subida a empujones; la mesa fuera de sitio. **Los diez zapatos.**
- **15 · Quince** (d24; 15 / 0). Los dobles, uno a uno. «Buenas tardes, vecino». La madre ante dos maridos. La gota en la visera y la lluvia. **Las caras que se resbalan** (es EL momento: progresión lenta, cara a cara, con sus cuerpos quietos). Las cabezas lisas. El bigote al bolsillo. Los diez y los cinco, frente a frente; los tres golpes de tacón; los diez golpes, pie a pie; se van uno detrás de otro por la trampilla. Los números vuelven a 10.
- **16 · Cemento** (d25; 10). Los tres sacos; «Bueno es saberlo». La obra (con música que respira): somier, mesa, tubo, bicicleta. Las caras lavadas alrededor de la olla; los nombres en la pared. **Las palmas en el suelo y las sombras que pasan de largo hacia el este** (corte entero). La equis encima del círculo, y tu cara.
- **17 · Cuarenta** (d30; 10). La calle viva; la radio. Los camiones por la carretera del este. La fila que baja. «Son cuarenta»: ARRIBA pasa a 50. Los amabilísimos; **las botellas de agua y las caras sin lavar** (en un plano de 7 a 10 personas a medio cuerpo: en el general de los cuarenta el hollín no se lee). El jefe, que no suelta la mano. El silencio de los diez; el codo de Anselmo. «Trescientos. Y dormimos todos juntos»: **el último plano, largo: tu sonrisa y, detrás del jefe, los cuarenta quietos, sin parpadear**; se apaga al final con 14 s de aire (el fundido, colgado de `m.FIN`: la imagen aguanta hasta los últimos 2 s).

## Reparto
Los capítulos duran de 2 a 2,7 min: de 40 a 60 planos cada uno (unos 22–25 por minuto). Nada de repetir el mismo encuadre en dos capítulos seguidos: cada uno estrena al menos tres.

## Lo aprendido en los anteriores (no lo repitas)
- Un personaje no cambia de ropa ni de mano entre dos planos seguidos; el detalle (`insertos`) lleva la misma manga, luz y hora que el plano general de al lado.
- Nada de objetos que tapan el texto que hay que leer; ningún rótulo cortado por el borde; ninguna cara tapada por una etiqueta de `R`.
- Los planos de menos de 1 s, solo en un golpe; el movimiento de cámara nunca se sale del dibujo (100 px de margen).
- Los tiempos son provisionales y cambiarán un poco: todo colgado de `en(p,'…')`, y ningún plano que se rompa si dura un 20 % más o menos.
- `luzN`, `flash` y brillos casi no se notan en escenas iluminadas: añade luz propia en `post`.
- Cada plano, en su bloque con su propia constante (los dibujos se ejecutan mucho después).

## Avisos de quien dibujó los sitios
- `hueco` por defecto: 0 en `cocinaN`, .6 en `cuartoG` y `entrada`, 1 en `mesaG` y `cocinaM`: pásalo tú según `PLANO.md` («Pistas»).
- `mesaG({cam:'lado'})`: la mano con tiza de cada uno roza la cabeza del siguiente; en planos cortos no se nota. `cocinaM({papa:1})`: el capitán tapa a dos de la ventana (muévelo con `cap:{x}`). `cuartoG({cam:'fila'})`: los del fondo, amontonados; para contarlos, `'cenital'`.
- Los falsos cayendo (`cae`), mejor de frente que de perfil; el cartero, en primer plano, desde `cae:.58`. No congeles un plano en `cae`≈.42.
- Sentados de frente, detrás de una mesa o con `busto:1`.

- `lugares-b.js` (la calle): `campeonato` y `carretera({cam:'fila'})` necesitan que algo avance (`n` creciendo; con `n` fijo la fila se congela a medio paso). `patioA({cam:'cara'})` no llueve si no pides `lluvia:1`. En el patio, los diez van apretados: para verles la cara, plano corto. La trampilla está en x 885–1035, y 772–838.
- `carretera({cam:'jefe',frente:1})`: la sonrisa del capitán bajo el bigote es SOLO para el último plano del vídeo; en ningún otro.
- En el corte general los dormidos se ven muy pequeños: detrás, siempre, un acercamiento.

- `entrada`: la luz de la rendija se pinta por encima de `gente` (con alguien delante de la puerta, `rendija:0`); `quien:null` pinta al capitán (para la silla vacía, `cuartoG({cam:'fila',silla:null})`); `corteS:1` desde el principio del plano. `cuartoG({cam:'mio'})` trae `detras:'pocero'` (pon `detras:0` si no toca). `cucharonR`: encima de las rodillas es `k`≈0. `calleM({cam:'hombro'})` siempre pinta al padre.
- Cuenta los planos: como mucho 60 por capítulo y ninguno de menos de 0,8 s salvo que sea un golpe a propósito. Efectos: unos 35 por minuto (la medida de la primera parte), sin apilar dos en el mismo instante; si dudas, quita `tic`, `golpecito` y `crujido`. Los tiempos son provisionales: la voz de verdad suele durar algo más.

## Qué devuelves
Por capítulo: planos y duración; fallos de los dibujos ajenos (qué función, qué pasa); planos de los que no estás seguro. Sin notas largas.
