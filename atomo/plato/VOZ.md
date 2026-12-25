# La voz de los vídeos largos: qué falló en el episodio 2 y cómo se hará desde el 3

> **Canon desde el episodio 61: la voz es Ming-3.0-tts 0.5B en los dos idiomas** (licencia MIT, gratis, en CPU; el usuario la
> eligió de oído el 25/12/2026: «La española de ming»; en inglés, «me gusta el audio 1 pero me gusta la voz del 2»).
> - Inglés, `mezcla`: Michael (Kokoro) con el ritmo y la melodía de Supertonic M1 copiados a la muestra que imita
>   (`ming/prosodia.py`), y el timbre (vector CampPlus) de Michael. Español, `rodrigo`: la muestra de Rodrigo. Nada de voces británicas: «en USA no lo van a escuchar».
> - Las muestras y el programa están en `atomo/herramientas/ming/` (`obrero.py`, `voces/`); `preparar-voz.sh` instala el modelo
>   en `~/.cache/ask-atom/voz/ming`. El motor es `ming` en `locutar_frases.py`.
> - Una instancia a la vez: ~8,7 GB de memoria y unos 5 s de cálculo por segundo de audio (más con agentes trabajando).
> - La mezcla «B» y el resto del sonido no cambian.

> **Desde el 59, la voz se guarda a 44,1 kHz** (el usuario, 23/12/2026), que es como la generan los dos motores; hasta el
> 58 se bajaba a 24 kHz. Va sola por el `numero` de `guion.json`. Las voces, la G y el ritmo no cambian.

> **Canon desde el episodio 54: la voz española de la G** (elegida de oído por el usuario el 13/12/2026 entre siete
> muestras del 53, tras quejarse de su pista española, «para, arranca», «parece que se acerca al micro»: «Déjala para
> siguientes»). Las voces son las de abajo; cambia cómo se pide el español. El 53 y los anteriores, como estaban.
> - Va sola: `locutar_frases.py` la usa si el `numero` de `guion.json` es 54 o más (`'sonido': 'G'` o `'B'` en el guion
>   lo fuerza; `atomo/herramientas/sonido_g.py`). Pide `parrafo_entero` y el español sin `ritmo`.
> - Cada párrafo, primero a su velocidad natural (~18 bytes/s). Si dura menos que su inglés menos 1,5 s, se vuelve a pedir
>   a ZONOS3 con `--speaking-rate` (bytes UTF-8 por segundo) en dos rondas: la fórmula directa (bytes / duración, entre
>   15,5 y 18,2; la casilla, `bisect_right` sobre los 29 bordes del gguf: 30 casillas) y otra calibrada en proporción a
>   lo que salió. Rodrigo habla 1,0–1,4 B/s más rápido de lo pedido, y la fórmula sola dejaba los párrafos 2,2–6,0 s más
>   cortos que el inglés. Dos semillas por ronda (la tercera si ninguna sale sin fallos nuevos).
> - Vale una toma que no pase la duración inglesa ni vaya más rápida que la natural, y nunca se pide por debajo de 14,4
>   (lo más lento que se ha oído). Se elige como en la muestra D: sin fallos nuevos de Whisper (los de la toma natural son
>   del control), sin saltos de más de 3 dB del balance graves (60–250 Hz) − medios (1–4 kHz) entre oraciones, y con el
>   balance más cerca de la mediana del español del episodio. Si ninguna vale sin fallos nuevos, la natural.
> - Ojo, ritmo «igualar» (el 44, hasta 21 B/s): ZONOS3 se comía el final de las frases («a propósi(to)»). La G solo va
>   más despacio; el control de finales cortados de `problemas()` sigue mirando cada toma.
> - Después, `retiempo.py` sobre la pista ya nivelada: corta solo en pausas de fin de oración con 0,30 s de silencio
>   (35 dB bajo la mediana), alarga esas pausas hacia 1,1 s y reparte lo que sobra delante (sin acercarse a menos de
>   0,4 s del párrafo anterior) y detrás del párrafo; fundidos de 8 y 40 ms. Las palabras de `linea.json` y el SRT
>   español siguen los tiempos nuevos; la línea de tiempo (la imagen) no cambia.
> - En el 53 (P12–P16) [Seguro]: pedido 14,4–15,7, real 16,2–17,0 B/s frente al natural 17,3–19,2; huecos de 3,25 /
>   1,86 / 2,65 s en vez de 7,8 / 3,4 / 5,1 / 8,4; el español a 0,93 s de media del dibujo.
> - Cuesta tiempo: 4–6 tomas más por párrafo corto, de 45 min a 1,5 h más de locución por episodio [Probable] (13–14 s
>   por toma con Whisper en párrafos de 17–22 s, medido el 14/12/2026 [Seguro]).
>
> **Canon desde el episodio 37 (las voces: lo que vale hoy; elegido a ciegas por el usuario el 16/11/2026, ver
> `VOCES-ALTERNATIVAS.md` y las muestras de `voces-prueba/`):**
> - Inglés: **Supertonic 3** (Supertone, licencia OpenRAIL-M, que obliga a declarar que la voz es sintética), voz `M1`,
>   velocidad 1,05, 8 pasos. Español: **ZONOS3-Mini** (Zyphra, Apache-2.0), voz `Rodrigo_es_M_1` con `mood.valence` y
>   `mood.arousal` a 1 y 3 dB de margen. Se fijan en `voces` de `hacer_guion.py` (el bloque está en la skill, paso 3).
> - Los dos van en CPU y son rápidos (~0,5 s de cálculo por s de audio), **pero de uno en uno**: dos motores a la vez en
>   los 4 núcleos se estorban y van ~25 veces más lentos.
> - ZONOS3 no tiene velocidad fiable: cada reintento es otra toma (semilla); el español no se acelera.
> - `preparar-voz.sh` compila el CLI de ZONOS3 (commit y pesos fijados, md5) y baja Supertonic 3 a `modelos/supertonic3`.
> - Kokoro sigue instalado para rehacer los episodios hasta el 36.
>
> **Canon de los episodios 10 a 36:**
> - Las dos voces son de Kokoro: en inglés `am_puck` a 0,85 y en español `em_santa` a 0,92. Se fijan en `voces` de
>   `hacer_guion.py`, y el montaje las iguala a −19 dB RMS (`ESTANDAR.md`).
> - El español se sintetiza entre 0,85 y 1,10 y se estira como mucho un 10 % (`locutar_frases.py`).
> - Lo de `am_fenrir` a 0,95 de más abajo es historia de los episodios 3–9.
> - Chatterbox se usó en el inglés del 9. El usuario oyó ruido de fondo en las pausas y las transiciones, y desde el 10
>   se volvió a Kokoro. No se instala.
> - Solo herramientas gratis («nada de pagadas», 23/10/2026): nada de ElevenLabs ni de servicios de pago.
> - El entorno se monta con `bash atomo/herramientas/preparar-voz.sh`, con las versiones fijadas en
>   `atomo/herramientas/voz-requisitos.txt`.

## Lo que falló, y por qué

Para que la misma imagen sirva a las dos pistas, `preparar_largo.py` cortaba cada locución larga en tramos entre palabras clave y estiraba o metía silencio en cada tramo. Todos los fallos que se oyeron vienen de cortar audio ya sintetizado guiándose por tiempos que no son exactos:

1. **«1962» partido («nineteen sixty… two»).**
   - Whisper devuelve «1962,» como una sola palabra, pero el sintetizador dice tres («nineteen sixty-two»). Whisper dio como final de esa palabra las 7,72 s, cuando el «two» acaba hacia las 7,85 s.
   - El silencio de alineación tenía que ir en la coma de detrás. Se buscó el valle de energía más cercano a esa frontera (±0,2 s) y el más hondo era la «t» de «sixty|two». Ahí se metieron 0,7 s de silencio.
   - Lo mismo puede pasar con cualquier número, sigla o palabra que se escriba distinto de como se dice.
2. **«center» partido.**
   - Esto no lo causó el montaje: la palabra sale idéntica a la de la voz original. Es el propio Kokoro, que pronuncia «cen…ter» con 140 ms de nasal y oclusión flojas en medio.
   - La voz inglesa elegida (`am_fenrir`) está entre las de calidad media de Kokoro, y en frases largas la prosodia se le degrada.
3. **Antes de este último arreglo:**
   - **«One» entrecortado y luego entero:** el corte de la pausa se puso donde Whisper creía que empezaba la segunda palabra, que estaba dentro de «One».
   - **Repeticiones:** atempo adelanta unos 20 ms lo que estira.
   - **Pausas largas a mitad de frase:** el silencio de alineación se ponía en el hueco más largo entre palabras, aunque no hubiera ningún signo de puntuación.

Cada arreglo tapó un caso, pero el planteamiento (cortar una locución larga por tiempos estimados) seguirá produciendo casos nuevos. Además, para encontrarlos hay que escucharlo todo.

## Cómo se hará desde el episodio 3

**No se corta nunca una locución. Se sintetiza frase a frase y se coloca.**

1. **El guion se escribe por frases emparejadas** español/inglés, y cada frase es un clip de voz independiente.
   - Una pausa solo puede ir entre clips, así que nunca cae dentro de una palabra.
   - Los números («Uno.», «One.») son un clip propio.
2. **El texto que se locuta se escribe como se dice**: «nineteen sixty-two», «mil novecientos sesenta y dos».
   - La forma con cifras («1962») solo se usa en los subtítulos.
   - Así Whisper y el guion casan palabra a palabra.
3. **Alineación por frases.**
   - Cada pareja de frases ocupa el mismo hueco en las dos pistas. Manda la más larga.
   - La más corta se estira entera, como mucho un 8 % (hoy, un 10 %: ver el canon de arriba), sin cortes (rubberband), y el resto es silencio después de la frase, donde la pausa es natural.
   - Las marcas para la imagen se toman de Whisper dentro de cada clip corto, donde se equivoca mucho menos, y siempre caen en su frase.
4. **Control automático de cada clip antes de montar**, para no tener que escuchar el vídeo entero:
   - **Texto:** Whisper transcribe el clip y se compara con el guion. Se avisa si sobra, falta o se repite alguna palabra.
   - **Pronunciación:** se avisa de las palabras que duran el doble de lo esperado o tienen un hueco dentro, como «cen…ter».
   - **Resíntesis:** los clips señalados se vuelven a sintetizar con otra velocidad o redacción. Si siguen mal, quedan en una lista corta para escucharlos.
5. **Voces fijas** (hasta el 9; desde el 10, `am_puck` a 0,85: ver el canon de arriba). `am_fenrir` en inglés y `em_santa` en español. El inglés es el audio original del vídeo, así que manda:
   - El inglés se locuta a su velocidad natural y casi no se estira.
   - El español es el que se ajusta: velocidad, estiramiento (hoy ±10 %) y silencio entre frases.
   - En inglés no se dice «I'm Atom, an atom», que con esta voz suena «Adam, an Adam». La presentación fija está en `episodios/GUIA-NARRATIVA.md`.

Con esto, la única revisión manual será la lista de clips señalados, normalmente vacía o de dos o tres frases.

## Cómo quedó (`atomo/herramientas/locutar_frases.py`)

- **Clips:** cada frase y cada idioma es un clip de Kokoro, guardado en caché.
- **«Atom»:** se corrige en los fonemas. Pasa de `ˈæɾəm` (t blanda, suena «Adam») a `ˈætʌm`. Con eso Whisper ya oye «Atom».
- **Control:**
  - Whisper compara el texto y avisa si falta, sobra o se repite alguna palabra. Las cifras escritas con números y los cambios de una sola letra no cuentan.
  - También mide los huecos dentro de una palabra. Más de 0,2 s es un fallo y el clip se vuelve a sintetizar a otra velocidad. Entre 0,16 y 0,2 s es un aviso para escucharlo.
  - Las oclusiones normales de esta voz («exacto», «mercurio») llegan a 0,17 s.
- **Ritmo** (hoy: inglés a 0,85; español entre 0,85 y 1,10, estirado como mucho un 10 %):
  - Al principio, el inglés iba a 0,95.
  - El español se sintetizaba a la velocidad que lo acercara, entre 0,92 y 1,10, y se estiraba como mucho un 5 %.
  - Si aun así es más largo, la frase dura lo que el español y el inglés deja silencio detrás. Una voz acelerada suena con prisa; un silencio tras la frase, no.
- **Marcas:** cada frase tiene la suya, al inicio (y `_fin` al final de la frase en inglés). Así la imagen cae igual en los dos idiomas.
- **Salida:** `informe.json` lista cada clip con su velocidad, tempo, fallos y avisos.

## Pausas dentro de la frase (desde el episodio 8)

- **El problema:** Kokoro comprime la puntuación. En el episodio 8 había comas con 0 s de pausa (mediana de 0,30 s), y no había silencio de más entre actos.
- **La solución:** la misma que el modo por cláusulas de PyKokoro. Cada frase se locuta en trozos partidos por sus signos, y el silencio se pone entre clips, así que nunca cae dentro de una palabra.
- **Pausas dentro de la frase:**
  - coma: 0,3 s;
  - punto y coma, dos puntos: 0,42 s;
  - raya: 0,32 s;
  - punto: 0,6 s;
  - interrogación: 0,65 s.
- **Pausas entre frases** (cada fila del guion es un punto y aparte):
  - punto: 0,8 s;
  - interrogación: 0,9 s;
  - exclamación: 0,85 s.
- **Antes de cada acto** (`## N ·` en el guion, marcado `acto` por `hacer_guion.py`): 1,4 s de silencio, como un título.
- **No se parte:**
  - después de una inicial con punto («B.C.», «a. C.»);
  - en una coma sin espacio («1,300»).
  - Una coma tras una sola palabra («So,») se queda pegada a lo que sigue.
