# Encargo: montar los capítulos de los peluches

Escribes `caps/capNN.js` de esta carpeta (solo tus capítulos; ningún otro archivo; nada de commits; nada de subagentes). Se ve entero en una pantalla grande: cada plano tiene que aguantar solo.

## Antes de escribir
1. `../motor/GUIA.md` (normas, Pintor, `P/en/R/S`, ritmo y sonidos) y las secciones «Cómo se monta» y «Comprobar» de `../motor/ENCARGO.md`.
2. `PLANO.md` entero y las **cabeceras** de `trajes.js`, `figuras.js`, `luz7.js`, `feria.js`, `dentro.js`, `casa.js` e `insertos.js`: mandan sobre el PLANO en opciones y coordenadas. `historia.js`: el estado de cada noche (`m.E`, que se pasa entero a los lugares: `caseta7({...E, cam:'detras'})`).
3. Modelo de código: `../05-cine/caps/cap08.js` y `cap13.js` (solo cómo se monta; el cine es otra historia). Nivel: `../motor/ejemplos/*.jpg`.
4. Tu capítulo, el anterior y el siguiente en `../historias/07-peluches-guion.md`: `en(p,'…')` busca esas palabras, p = párrafo desde 0.
Comprobar, desde `../motor`: `HISTORIA=07-peluches node vista.mjs --planos x NN`, `--barrer x NN`, `--mover x NN` y `--hoja <carpeta> NN 0-24 2` (luego 25-49…), y mirar TODAS las hojas. Tus hojas, en `/tmp/claude-0/s/781917167846/scratchpad/pel/capNN/`; borra las viejas tuyas (hay poco disco).
La máquina va cargada (4 núcleos): **una sola** orden de `vista.mjs` a la vez, nunca encadenada con `| head`, y siempre con `timeout 110`.
`R(t0,t1,'SITIO',bocas,puntadas)`: 5–8 s al empezar el capítulo y cada vez que cambia un número (el que no se pasa, no sale). BOCAS se estrena en el 2. En el 0, el 19 y el 20, ninguna etiqueta de contar.

**Se cuenta por NOCHES:** la portadilla dice `'Noche 4'` (del 1 al 18) y `'Día 16'` solo en el 19 y el 20, como los títulos del guion. La etiqueta de `R` ya lo hace sola.

## La imagen de este vídeo: dentro del mapache
- **`porBoca(fn,n,o)`** es lo que ve Nico por la boca cosida. Cada capítulo lleva de 4 a 7 planos así, y se alternan con Nico visto desde fuera y con `dentro7` (él encogido en el forro, en corte). La boca se cierra de verdad: se ven los hilos de ESE momento (`punt`). En el 17 queda un hilo de aire.
- **Cada puntada que dice la voz se ve entrar**: `bocaC7({punt,k})`, una de cada tres de muy cerca y el resto en plano medio; suena `tic` y un roce de hilo. El número lo dice la gente: bocas que se mueven a la vez, en voz baja, sin gesto. Ese coro quieto es lo que da miedo.
- La persona de dentro son dos ojos en lo oscuro: **Nico (sus ojos) cada 3 o 4 planos**, su reacción es la mitad del chiste. Habla con la voz de juguete: nunca un bocadillo ni la boca moviéndose.

## Lo que se mantiene en todo el vídeo
- **Terror con humor seco y cariño por los cinco.** El plano se queda medio segundo más de lo cómodo. Ni sangre, ni agujas entrando en piel: el hilo cose TELA. Nunca un susto gratuito. En lo tierno, `'ternura'` mejor que `'sonrie'`.
- **Un peluche colgado está muerto**: si los mira alguien que cuenta, `pose:'quieto'` y solo se mueven los ojos de dentro. Entre ellos, a solas, viven y gesticulan.
- **Gael no se mueve nunca** antes del 15 (salvo beber y señalar con la aleta en el 2 y el 4, a solas): si lo ve alguien, quieto de verdad. Es una pista.
- **El Guardia, ojos cerrados y sonrisa** hasta el final del 11; después, botones. Amable siempre: ni sombras ni música que lo señalen antes del 10. El carrete rojo le asoma del bolsillo ya en el 1, sin primer plano.
- **El Cazador no corre ni pierde el sombrero** hasta el 17, y no se le ve la cara nunca. Canta: el Cazador se anuncia con la musiquilla (`tararea`, abajo) y con la luz de su farol antes que con su cuerpo.
- **Los cosidos** miran de frente, no doblan el cuello, no llevan luz. Ni un gesto.
- **Estado y cuentas:** `historia.js` y las «Cuentas» del guion. PUNTADAS dentro de cada capítulo: 1: 0→5 · 2: 5 · 3: 5→9 · 4: 9→10 · 5: 10→11→12 · 6: 12 (se afloja)→15 · 7: 15→24 · 8: 24→25 · 9: 25→28 · 10: 28→29 · 11: 29 · 12: 29→32 · 13: 32→33 · 14: 33 · 15: 33→38 · 16: 38 · 17: 38→39 · 18: 39→0. BOCAS: 5 · 7: 5→4 · 13: 4→5 · 16: 5→4.
- **Cosidos en la barra de arriba:** 11 en el 2; 10 desde la entrega del burro (3); en el 8 bajan; desde el 9 quedan 4. Beto, boca cerrada y tres tentáculos que van solos desde el 8; atados desde la mitad del 8 hasta el 14. Cuello de Iris: se parte en el 9, recosido desde ahí, se dobla por ese sitio en el 17.
- **Dónde está cada cosa en la feria:** `PLANO.md`. La Catarata cruza por encima de la calle principal desde el capítulo 1: que se vea de paso en el 1, el 4 y el 8, sin subrayar.
- **Lo que no se adelanta:** la lista de pistas de `PLANO.md`, al pie de la letra.
- **Diario:** a tinta, como en los otros vídeos: la portadilla de cada capítulo y uno de cada siete planos (las cuentas de Gael, el plan, los mapas de Nora); nunca dos seguidos.

## Avisos de quien dibujó
- **Cuadros pesados** (> 110 ms): `media` con velas, multitudes de 200 (`filas7`/`corro7` con `cuenta`, `aplaude` o `corre`), `caseta7` acercando mucho la cámara y `espejos7 centro` con Cazador y niño. Úsalos, pero en planos de 2–4 s y no ocho seguidos.
- `luz:'media'`: lo importante, junto a un farolillo. Prado y carretera de noche son oscuros: alguien con luz en medio. `barrio7` necesita a Nico andando.
- El Cazador corriendo se ve sobre fondo oscuro. Foca y otros cosidos de botones negros: `botones:.3` o más de noche, para que se lea la mirada.
- `catarata7({cam:'valvula'})`: los peluches grandes, separados, o a s 1.9. `arriba7`: acércate (1.600–2.200 de ancho). `caseta7` tiene también `cam:'mostrador'` (la tabla con las sombras largas de los que se han bajado).
- `vestuario7`: `mete` entre .3 y .6, solo como gesto rápido. `espejos7`: el infinito está en `pasillo`; `centro` enseña dos o tres. `tunel7 vagon`: el Cazador sale por la mitad izquierda de la boca (x 1580); que la bruja no lo tape.
- Nora: sus puntadas van en `nora`; las de los cosidos, en `cosido`. Iris: `cuello` es el estado y `cuelloA`, los grados. `dentro7` necesita `figuras.js` cargado. Personas, hasta s 4.
- `insertos.js`: la cabecera explica qué se ve según `k`. `goteaC7` tapa la palabra «AGUA» (no importa, no es para leer). `palancaC7` en `k` 1 queda negro: salir enseguida. `cartelitoC7` no lleva nada por delante: se le da la vuelta y se lee. La mano del Cazador en `sombreroC7` es morada con borde claro: que el plano de al lado tenga poca luz. `caraGuardia7`, de contorno gordo: mejor de busto que llenando el cuadro.
- Dentro de `negro()`, siempre `luz:'negro'` en lugares e insertos.

## Capítulo a capítulo (planos que no pueden faltar; el resto, tuyo)
- **0 · El gancho** (noche 7). Dentro del mapache, la boca medio cosida; la mano de fieltro que no encuentra la cremallera; la calle llena de farolillos; **la caseta por detrás, Nico grande y el Cazador pasando despacio**; el farol que se levanta; los ojos de Nico que se van hacia un lado, **y arriba, en la fila, la boca cosida que no se mueve mientras suena la voz**. No se ve quién habla. Sin portadilla ni etiquetas.
- **1 · Ochenta la noche** (0→5). El papel en la panadería; la feria aparecida en el prado; el Guardia esquivando el cubo; el mapache en la percha y meterse; la cremallera que sube; **la primera vista por la boca, entera y abierta, con sus agujeritos vacíos**; el público mudo y la primera puntada; el «uno» dicho por doscientos; el Cazador que llega por el pasillo de gente; **la mano del Guardia que pasa por la espalda y solo hay costura**; las manazas de fieltro; el teléfono que vibra en el bolsillo (corte).
- **2 · La caseta de los premios** (5 · BOCAS 5). Lo enganchan; oscuridad y balanceo; las presentaciones una a una, por fuera y por dentro (`dentro7`: Iris con su metro y medio en la barriga de la jirafa); los gemelos espalda con espalda; la boca de Gael, 38; los agujeritos explicados a tinta; **la aleta que señala, y la fila de arriba: once bocas rojas**.
- **3 · El burro** (5→9). El picor de nariz; Iris enseña a dormir; el hueco del tiovivo; la rendija y las patas de los caballitos; **el Cazador a un metro, cantando, sin estirar el brazo**; la aguja que se apoya en la tabla; la carrera y el conteo; el burro rodeado, la última puntada la da la aguja; el abrigo verde; el lazo; **el burro que levanta la cabeza sobre el hombro de ella y la gira**.
- **4 · Churros** (9→10). La palomita; seis tentáculos descolgando y volviendo a colgar; hacer el pino a oscuras; la cena en las tazas, Iris fuera con los churros en un palo; el depósito de la Catarata; Gael y su pajita; **el muchacho con los pantalones por los tobillos y tú con los churros**; el cacao del Guardia, y no pincha; le habla a la morsa.
- **5 · La muchacha de la noria** (10→12). El teléfono que se muere; la radio; **Nora arriba, sola, con la feria debajo**; un clic, dos clics; el cubo que sube y las manzanas que bajan; ella de espaldas con la manta; lo que ve desde arriba (`arriba7`); te das la vuelta para mirarla.
- **6 · El túnel del terror** (12→15). Aflojar bombillas; la feria a media luz y el público parado; los cinco en el vagón; **la puntada que se afloja**; las caras pensando lo mismo; **el farol que aparece al fondo**; treinta personas detrás; la carrera por la vía; con la luz se aprieta.
- **7 · Los espejos** (15→24 · BOCAS 5→4). El susurro del Guardia; tanteo a oscuras; la vela; **el niño repetido**; la fila de sombreros sin fin; un paso atrás y nueve puntadas (rápidas, secas); la ranura; **Beto delante con los tres tentáculos abiertos**; el Cazador de rodillas; «seis minutos»; aplausos sin premio.
- **8 · Medio pulpo** (24→25). Los tentáculos que se prueban los dedos; los tres golpecitos desde dentro del forro; Tim atando a su hermano y pidiéndole perdón; **la escena del gancho, ahora entera** (mismos encuadres que el 0, y uno nuevo); los ganchos que se sueltan, el golpe blando; **las dos sombras en el mostrador**; los cosidos que te rozan; la foca que mira; «veinticinco».
- **9 · Los cosidos** (25→28). La foca a las tazas, el pingüino sentado en la churrería; el cuello que no dobla; a gatas por el barro con las patas a un palmo; Iris tumbada como una manguera y el señor que la salta; **la foca plantada, pidiendo un abrazo**; el toldo, el cuello que se parte; el cuarto de las escobas; coser al tacto; **la etiqueta: Iris, noche 15**.
- **10 · Lo que se ve desde arriba** (28→29). Tu etiqueta; contárselo a clics; las notas rayadas en la cabina (sitio y hora); repetir lo de las noches 2, 5 y 6 enseñando ahora al Guardia que habla al oído; **la lona que se levanta y la mesa: el Cazador sentado y el Guardia sirviéndole cacao**; enhebra sin mirar; el plano en el papel; la escoba que se para.
- **11 · Al revés** (29). El abrazo larguísimo; el Cazador cantando a nadie bajo los coches; **los cinco tumbados encima de la carpa**; la feria buscando donde no es; el plan con un churro en la lona; colgarse solos; **los párpados que se levantan: los dos botones**.
- **12 · La noria gira** (29→32). El Guardia en el cajón con las rodillas juntas; la mirada que cuesta tres; Tim; **el Guardia que mira hacia arriba**; el botón de la radio sin parar; la noria que se mueve con todas las luces y las cabinas bajando; Nora contenta y luego callada; la cabina vacía y la manta; la lluvia de la radio y «dame un abrazo».
- **13 · El búho** (32→33 · BOCAS 4→5). El búho a un metro, mirando; las horas que pasan en la luz de la tarde; los ojos de Nora dentro del pico; el saludo que no pincha; **doscientas personas sentadas delante de un escaparate**; los picores; el tentáculo de Beto que coge y devuelve un farolillo; el estornudo.
- **14 · Ocho manos** (33). La rendija de boca; la válvula de ocho radios y la mano que falta; los tres golpecitos y su respuesta; **el tentáculo que se suelta de los otros dos y se enrosca**; la rueda cede un dedo; Tim y la cabeza en la otra; Gael se ajusta el sombrerito.
- **15 · La mano** (33→38). Los seis en el cuarto de las escobas, casi en paz; **tu mano en el pomo**; el forro cerrando los dedos uno por uno; tirar y que no suelte; la puerta; el bailecito de la primera noche hecho por el traje; tú por la rendija viendo tu mano; Gael empujando con la barriga; las manos atadas; el susurro dentro del traje.
- **16 · La Gran Cacería** (38 · BOCAS 5→4). El cartel; cada uno en su sitio (corte o `arriba7`); **la morsa sola en mitad de la calle; el baile entero**; el público apretándose; la rueda que se atasca; el sombrero que le quitan con educación; Gael mirando hacia arriba; la aguja; **al fondo, una manga ocre en alto y el Guardia del codo de alguien, a contraluz y sin detenerse**; el corro se deshace; la segunda puerta y otros doscientos; la rueda cede.
- **17 · Treinta y nueve** (38→39). El agua viajando (corte); la idea; los brazos en alto a plena luz; el hilo de aire; **saltar, sacar la lengua: nada**; cuatrocientas velas corriendo detrás; la musiquilla que se para; **el Cazador corriendo sin sombrero**; el cuello que se levanta, se dobla y se vuelve a levantar; el mapache que se da la vuelta solo; la barbilla sujeta; la aguja en el labio; la gota.
- **18 · A oscuras** (39→0). El depósito entero; las velas que se apagan; un segundo con las guirnaldas; Iris y el interruptor: la feria desaparece. **Negro con contornos**: la aguja que resbala y cae, el abrigo vacío, las puntadas que se sueltan una detrás de otra, la cremallera que baja, salir; rascarse la nariz; los nombres; «eran seis minutos»; la voz de Gael.
- **19 · El prado** (sin etiquetas). El círculo de hierba amarilla; los rescatados con farolillos de papel; Nora de cara; la barra de hierro; **el cartelito: «morsa», entregada**; quien salió por la carretera con farolas, recordado; Beto; Iris se guarda el cartelito; andar a casa parándose en seco cuando te miran.
- **20 · Un premio** (sin etiquetas). El abrazo; la sopa; «pagó»; **el hilo rojo en la yema del dedo**; lo que ella cuenta, visto a medias (la manga ocre, el corro, el codo): que el espectador caiga antes que Nico; el pasillo oscuro; la puerta entornada, media cama, el lazo, el sombrerito; los tres golpecitos; el último plano, largo, aguanta hasta `m.FIN`.

## Reparto
Los capítulos duran de 1,6 a 2,6 min: **22–25 planos por minuto**. Nada de repetir el mismo encuadre en dos capítulos seguidos: cada uno estrena al menos tres. El 8 repite a propósito los del 0.

## Lo aprendido en los anteriores (no lo repitas)
- Un personaje no cambia de ropa, de ojo ni de mano entre dos planos seguidos: el botón amarillo de Nico siempre en el mismo ojo; el inserto lleva el mismo fieltro, luz y hora que el plano general de al lado.
- Nada de objetos que tapan el texto que hay que leer; ningún rótulo cortado; ninguna cara tapada por una etiqueta de `R` (arriba a la izquierda y a la derecha).
- Los planos de menos de 0,95 s, solo en un golpe; el movimiento de cámara nunca se sale del dibujo (100 px de margen).
- Los tiempos pueden moverse un poco: todo colgado de `en(p,'…')`, y ningún plano que se rompa si dura un 20 % más o menos.
- Cada plano, en su bloque con su propia constante (los dibujos se ejecutan mucho después).
- Efectos: 38–48 por minuto contando los pequeños, sincronizados con lo que se ve, sin apilar dos en el mismo instante.
- Números en pantalla, solo PUNTADAS y BOCAS, los días de las portadillas y lo que el guion pide (las notas de Nora, la etiqueta).
- Se tiene que ver en un móvil: un plano oscuro en el que no se distingue quién está o qué hace es un fallo, aunque sea bonito.

## Qué devuelves
Por capítulo: planos y duración; fallos de los dibujos ajenos (qué función, qué pasa); planos de los que no estás seguro. Sin notas largas.

## Sonidos propios (en `../motor/sonido.py`, además de los de `GUIA.md`)
`tararea` (`{dur,lejos:0–1,nota}` el Cazador, boca cerrada: **la musiquilla**; suena ANTES de que se le vea, y baja `lejos` al acercarse; se para en seco en el 17) · `organillo` (`{dur,lejos}` el tiovivo de verdad) · `puntada` (una por cada puntada que se ve o se cuenta; varias seguidas, a .25 s) · `gancho` (`{cae:1}` con el golpe blando) · `blando` (pisada o caída de peluche). Los golpecitos del forro: `golpes3` con `{n:3,lejos:.6,paso:.3}`, dos veces.
