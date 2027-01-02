# Cómo explicar: lo que tomamos de Kurzgesagt

> **Estándar mínimo:** todo episodio cumple `ESTANDAR.md`, escrito en piedra con el episodio 11 final como referencia. El proceso, de la petición a la entrega, está en la skill `.claude/skills/hacer-video/`.

**Referencia estudiada:** Kurzgesagt – In a Nutshell, «We Finally Know More About Humanity's First Civilization»: 17:30, 10,1 millones de visitas en 12 días. Se analizaron la transcripción completa (2.639 palabras, unas 150 por minuto) y una muestra de un fotograma cada ~8 s.

## Cómo lo hacen

1. **Abren llevándote la contraria y con una metáfora que vuelve.**
   - Primera frase: «You probably think you know human history, but you don't».
   - En los primeros 15 s plantea la imagen central (la «materia oscura» de la historia: no la vemos, solo sus efectos). La retoma en cada capítulo y en el cierre.
2. **Cambian la regla de medir antes de empezar.**
   - Mueven el año cero 10.000 años atrás («you are living in the year 12,026») y así reencuadran todo lo que viene.
   - Primero te dan una manera nueva de mirar; luego, los datos.
3. **Un viaje, no una lista.**
   - Hablan en presente y te llevan: «let's travel west», «today is day 1 of the year 0».
   - Cada capítulo sigue el mismo esquema: lugar → cambio → consecuencia → qué significa para personas como tú.
4. **Un ancla visual que se repite.** La línea de tiempo «Human Era» reaparece entre capítulos y te dice dónde estás. Los capítulos llevan cartela con título y un rango.
5. **Cada número va con algo conocido:**
   - «7.000 años antes de las pirámides»;
   - «un lago más grande que el mar Caspio»;
   - «el oro negro de la Edad de Piedra».
6. **Detalles humanos y cotidianos.** Pan, queso, cerveza, el vecino ruidoso: lo lejano se siente cercano.
7. **Honestidad sobre lo que no se sabe.** «We don't know», «maybe…». Genera curiosidad y confianza, en vez de quitarlas.
8. **Ritmo.**
   - Frases largas descriptivas seguidas de golpes cortos, a veces con humor: «A dam of ice in a warming world. Oh well.», «This was bad.».
   - Unas 150 palabras por minuto, con pausas reales entre frases.
9. **Imagen que cambia cada 3–8 s y siempre se mueve.**
   - Cada frase tiene su dibujo.
   - Alternan plano general, plano medio y detalle (de un paisaje entero a una casa en corte y a un objeto en primer plano).
   - Un solo estilo gráfico de principio a fin.
10. **El cierre vuelve al principio y emociona.**
    - El primer nombre escrito de la historia, «Kushim», representa a todos los olvidados de la materia oscura.
    - Después viene la llamada (en su caso, venden su calendario).

## Qué aplicamos en ASK Atom

- **Desde el episodio 9, primero el gancho y después Atom, en una línea.** En el episodio 4 se fue el 60 % de la gente en los primeros 20 s, mientras Atom se presentaba. El vídeo abre con lo que promete el título, sigue con la pregunta y solo entonces: «Soy Atom, y te explico eso que siempre te has preguntado. Vamos a verlo.» («I'm Atom, and I explain the things you've always wondered about. Let's find out.»)
  - **Desde el episodio 17** (elegida por el usuario el 30/10/2026). Hasta el 16 era «te explico lo que no te contaron en clase» («what school didn't teach you»); se cambió porque muchos temas (los juegos, una ciudad, los ovnis) no son cosas que se deberían enseñar en la escuela: la frase tiene que valer para cualquier tema.
- **Hasta el episodio 8, Atom se presentaba al empezar, en una frase:** quién es y qué hace.
  - Fórmula: «Hola, soy Atom: uno de los ladrillos diminutos de los que está hecho todo lo que te rodea, y te explico lo que no te contaron en clase.»
  - En inglés: «Hi, I'm Atom, one of the tiny building blocks of everything around you, and I explain what school didn't teach you.»
  - «Lo que te rodea» y no «todo»: los átomos no forman la materia oscura (cambio aprobado en el episodio 3).
  - Detrás de la presentación va el gancho del vídeo.
  - En inglés no hay que decir «I'm Atom, an atom»: con la voz americana suena «Adam, an Adam».
- **Gancho:** en los primeros 20 s, una frase que te lleve la contraria o te sorprenda, la promesa del viaje y una pregunta que se responde al final.
- **Reencuadre:** una «regla» nueva para mirar el tema (en el episodio 3, los saltos ×10 desde ti).
- **Estructura:** un viaje con capítulos y la misma ancla visual en todos (regla, línea de tiempo o marcador). La cartela de capítulo no lleva palabras, solo un número o un símbolo.
- **Cada cifra con una comparación**, y en cada bloque al menos un detalle humano.
- **Narración canónica: el guion del episodio 10 (`episodios/10-ovnis/guion.md`, v3), aprobado el 25 de octubre de 2026.** Todo guion nuevo se escribe como ese:
  - una historia contada por escenas (lugar, hora, una persona y lo que ve), con el suspense antes del dato;
  - abre en mitad de la escena más fuerte y vuelve a ella al final;
  - el misterio abierto donde lo está.
- **Prosa fluida, no telegráfica (desde el episodio 10):**
  - Se cuenta como alguien que te narra una historia en voz alta, con frases enlazadas por conectores («pero», «así que», «hasta que», «mientras tanto», «porque») y subordinadas.
  - Nada de cadenas de frases de tres palabras («Mandan cazas. Cuando llegan, los puntos desaparecen. Cuando se van, vuelven.»): el usuario dijo que sonaba a Tarzán.
  - Nada de ficha de datos con preguntas y respuestas rápidas («¿Y el pavo? Tampoco.»).
  - Las pausas de Kokoro por comas y puntos y comas (`VOZ.md`) ya dan aire a las frases largas.
- **Golpes cortos:** uno por bloque como mucho, y al cerrar el bloque, con humor suave («Tú también. No te lo tomes como algo personal»).
- **Temas abiertos (ovnis, misterios):** lo explicado se cuenta como parte de la historia, no como tesis para desmontar. Lo no explicado se deja abierto y con fuerza. Desmontar el tema espanta al público que viene a verlo.
- **Lo que no se sabe:** decirlo cuando toque.
- **Imagen:** composición nueva cada 4–7 s (`ESTANDAR.md`), con variedad de planos.
- **Estilo (hoy):** pixel chibi canónico en todo el episodio, desde el 8 (`GUIA-ESTILO.md`). Lo que sigue sobre la plastilina es historia de los episodios 2–7.
- **Estilo (episodios 2–7): la plastilina era la base y otros estilos entraban por bloques**, como en el episodio 2. Allí 9 de las 17 escenas eran de plastilina (gancho, marcadores entre mitos, recuento y despedida) y cada mito iba en papel o en isométrico.
  - **Siempre en plastilina:**
    - Atom;
    - la apertura y el cierre;
    - las transiciones entre capítulos;
    - el hilo del viaje (en el episodio 3, los saltos y la regla).
  - **En papel o isométrico, a pantalla completa:**
    - las explicaciones que se cierran en sí mismas, como una comparación, una anécdota o un dato;
    - entran y salen por una transición de plastilina;
    - nunca a mitad de un zoom continuo.
  - **Lo que mantiene la unidad:** los tres estilos comparten paleta (la de la plastilina adulta) y Atom es siempre el mismo personaje.
- **Cierre:** recuperar la imagen del principio y terminar con la pregunta de ASK Atom: «¿Qué quieres que te explique ahora?».
- **Duración: episodio completo, de unos 8:30 a 9:30** (el 10 duró 9:06 y el 11, 8:53). Pasar de 8 minutos permite anuncios a mitad del vídeo.
  - Se estima con 150 palabras por minuto en inglés con `am_puck` a 0,85: 1.300–1.400 palabras.
  - Nunca se propone acortar el episodio ni hacer una versión rápida para llegar antes. El usuario, el 26/10/2026: «Capitulo completo, siempre con el mismo detalle y calidad eso no se cuestiona por el largo del video».
- **Público:** de 16 a 30 años, con un lenguaje muy humanizado (petición del 23/10). Técnicas aprobadas el 24/10: detalle humano en cada bloque, golpes cortos al cerrar y, cuando sirva, segunda persona y presente («imagina que estás…»). Nada de un personaje cómico que vuelva una y otra vez (el usuario rechazó «lo del pavo» del 9).
- **Contexto para quien no sabe nada** (corrección del 23/10, en Roma: «alguien que no sabe nada… no sabe dónde empezó geográficamente»):
  - se sitúa en el mapa antes de la primera fecha;
  - los cambios de época se ven en el mapa o en la barra del año;
  - se cuenta como una historia para alguien que quiere entenderla, no como datos sueltos uno tras otro.
- **Nada morboso, tampoco en la narración.** El usuario rechazó el cierre del Halloween («lo de que debes tener átomos de muertos no me gusta»). Vale para el tema, el guion y la imagen.
- **La forma de contar del 11 (Theranos), que es la de referencia:**
  - **Ángulo ASK Atom:** si el tema ya está muy contado, el episodio explica la ciencia o el porqué que otros no explican (en el 11, qué cabe en una gota de sangre), en un acto propio, justo antes del acto donde se usa.
  - Después del gancho, la historia empieza por la persona y en orden: la explicación no abre el vídeo.
  - Personas reales: solo hechos comprobados, con trato justo. Los gags van con máquinas y objetos, nunca para ridiculizar a nadie real.
- **Cifras en el guion:** los años van en cifras (`hacer_guion.py` los pasa a palabras para la voz). Cualquier otra cifra va en palabras en los dos idiomas («nine billion», «ciento setenta y cinco mil»), porque un número de tres cifras se leería como un año («175» → «one seventy-five»). Si tiene que ir en cifras, va en `PREVIO` de `hacer_guion.py`, como las fechas con día.

## Narrar como un cuento (desde el 21, regla del usuario)

«Se escucha como frases sueltas, parecen robots, no es una narración de un cuento» (05/11/2026). Desde el 21:
- cada fila del guion es un párrafo de 2–4 oraciones, no una frase con un dato;
- los párrafos encadenan: «Pero…», «Y ahí…», «Así que…», «Ahora, imagina…», «Por cierto…»;
- hay un hilo que avanza (una noche, un viaje, una pregunta), y los datos van dentro de la historia, no en lista;
- la voz se graba por oraciones enteras, sin cortar en las comas (la muestra «B»);
- en español, todos los nombres propios extranjeros se escriben como se dicen en español de México.

## Narrar como un relato hablado (desde el 43, aprobado el 20/11/2026 con la prueba de Roanoke)

El usuario: «quiero que narremos diferente… esa es la forma de narrar» (el canal de Farid Dieck, «Relato y Reflexiones»), y
tras la primera prueba: «sigue pareciendo lo que hacíamos, frases cortas sin hilar». Se aprobó la segunda prueba
(`atomo/plato/escenas/mf-gancho.html`). Sustituye al tono de cuento en tercera persona:
- **Atom te habla a ti.** Primera persona («hoy te la quiero contar de otra forma») y segunda («imagina que vuelves…»,
  «fíjate en esto»). Sin muletillas exageradas («uf», «híjole»).
- **Párrafos hilados, no frases sueltas.** Cada fila es un párrafo de 1–3 oraciones largas que avanzan con «así que»,
  «y», «hasta que», «porque», «pero», «mientras»; nada de «Bajas del barco. Tocas una trompeta. Nadie contesta.»: se
  escribe «…en cuanto la barca toca la arena ya estás tocando una trompeta…, y esperas, y nadie contesta.»
- **El arranque te mete dentro de la escena:** la primera oración es la promesa del título (15 palabras o menos en
  inglés); después, la escena en segunda persona y en presente, con detalles concretos, cortada en lo más alto; y solo
  entonces la revelación («Eso le pasó de verdad a…»). Sin bienvenida, sin resumen y sin lista de lo que viene.
- **Las paradas «fíjate en esto»:** la historia se para para explicar el porqué real (el ángulo de ASK Atom), breve y
  sencillo, y lo lleva a la vida de quien escucha. En imagen, cada parada es una PAUSA (GUIA-ESTILO, «Atom en escena»):
  4–6 por episodio, de 5 a 15 s.
- **Sembrar y recoger:** uno o dos «guárdate esto» al principio que se recogen al final.
- **Cierre:** vuelve a la imagen del principio, una reflexión con una frase para recordar, y una pregunta para los
  comentarios. «Soy Atom, y te explico…» ya no va: Atom se presenta actuando.
- **La voz:** cada párrafo se locuta DE UNA SOLA VEZ (`guion.json`: `"parrafo_entero": true`), sin silencios dentro del
  párrafo (`"pausas": {"respiro": 0.2, "parrafo": 0.7, "acto": 1.0}`), el inglés a 0,95 y el español con
  `mood.valence` 0,4 y `mood.arousal` 0,3 (más contenido, con misterio). Unas 170 palabras por minuto. Música presente
  cuando calla la voz.
- **Humanizado, sin afirmaciones cortas (regla del usuario, 21/11/2026, tras el 44):** «sigo escuchando frases cortas,
  afirmaciones rápidas… “Él es así. Su madre también. Cien veces ganó, diez perdió.” Parecen de robot, humanízalo; no
  perdamos la idea de una locución tipo cuento, con pausas explicativas». Por eso:
  - **lo que de verdad suena a robot es encadenar hechos** (el usuario señaló esto en el 45: «la mujer del barón cae
    enferma y el barón obliga a Werner a curarla, y Werner lo intenta todo… así que cuando ella muere el barón… lo
    acusa… a esto me refiero, frases cortas»): seis hechos en una oración, aunque vayan unidos con «y» y «así que», se
    oyen como un parte de noticias. Un momento por párrafo, y dentro de él lo que la persona ve, siente y piensa
    («Imagina lo que siente Werner al cruzar la puerta de ese castillo…»), como Farid. Si algo no cabe así, se quita
    de la historia (se avisa al usuario), no se comprime;
  - nada de oraciones de 3–8 palabras seguidas («Victor lo echa. Enciende la máquina. La máquina explota.»): se unen con
    el porqué («…porque su orgullo no lo soporta, así que, en cuanto se queda solo, enciende la máquina…»);
  - cada dato lleva su emoción o su razón al lado (qué sintió, por qué lo hizo, qué significa), y menos datos por párrafo;
  - nada de cifras en serie ni de balances («ganó tantas, perdió tantas»): una cifra por idea, y contada;
  - las pausas «fíjate» explican despacio, como quien piensa en voz alta, y vuelven a la historia;
  - revisa el guion entero buscando oraciones de menos de 10 palabras antes de presentarlo: cada una tiene que estar ahí
    por algo (un remate, como mucho una por acto).
- **Ni frases cortas ni datos que no le importan a nadie (el usuario, 25/12/2026, tras el estudio de canales):** «lo que no
  quiero es volver a las narraciones que por la forma de describir o narrar suenan a ia, frases cortas, concatenadas,
  hablando de factos que no le importan a nadie». De otros canales se puede tomar el arranque o el plano, nunca su prosa.
  Además de las frases cortas y de los hechos encadenados, se revisa que cada dato le pase a alguien de la historia o cambie lo
  que va a ocurrir; si se puede quitar y la historia se entiende igual, se quita.
- **En pasado, explicando y con palabras de conversación (el usuario, 25/12/2026, con el arranque del 61):**
  - la historia se cuenta en pasado, también el arranque: «“Cada mañana la mujer de la granja mira cuánto…” suena a ia. Un
    humano diría “…miraba cuánto”». El presente, solo para lo que existe hoy o cuando Atom habla a quien escucha (manda sobre
    el «en presente» de arriba);
  - todo lugar, persona o cosa que el público no tenga por qué conocer se explica un poquito la primera vez, ahí mismo: «la
    gente ni siquiera sabe qué es el monte Ararat… yo haría algo así como “en el monte Ararat, que está en…, el astronauta…
    decidió…”»: dónde, quién y qué quería, antes de que le pase nada;
  - entre dos formas de decirlo, la hablada: de tres parejas, las tres pulidas («Había perdido casi todos los dientes») le sonaron
    a IA; las otras eran «Del golpe se quedó casi sin dientes» y «Les gritó y les gritó, pero no lo oyeron».
- **Duración y destripes** (decidido el 20/11/2026 para el 43): relatos de 12–14 min (unas 2.100–2.300 palabras en
  inglés); la historia se cuenta entera, con un aviso de destripes a los 10–15 s («si aún no la has visto, guárdate este
  vídeo para después»), y la violencia nunca se ve.
- **Títulos al estilo del relato:** una pregunta sobre la persona, con 1–3 palabras clave en mayúsculas, y después la
  obra (p. ej. «Why Did the WINNER Fall Apart? | Haymitch, Sunrise on the Reaping»). Siempre cierto dentro del vídeo.


- **El tema, o la persona o el nombre más buscado, va delante, y el gancho detrás.** Correcciones del usuario: «el título debe ser más catchy, con de lo que va el canal» (22/10) y «deben ser muy claros de qué hablamos, debe decir Los Griegos o Grecia antigua dentro del título, no solo el catch» (23/10). En el 11: «Elizabeth Holmes and Theranos: The Drop of Blood That Fooled Silicon Valley».
- **Sin minutos en el título ni en la descripción.** El Halloween prometía 10 minutos y duraba menos de 7 («mencionas que son 10 minutos y en verdad son menos de 7»).
- Dos alternativas para la prueba A/B, con las mismas reglas.
- El gancho del vídeo dice el tema en los primeros 20 s.

## Qué no copiamos

- **Texto en pantalla:** ellos rotulan en inglés y tienen un canal por idioma. Nosotros, un solo vídeo con dos audios, así que solo números y símbolos.
- **Su estilo gráfico:** vector plano, pájaros mascota. Tenemos el nuestro: Atom y el muestrario de estilos.

## Nombres de los estilos (para pedirlos sin confusión)

| Nombre | Qué es | Referencia |
|---|---|---|
| **pixel retro** (o «pixel del muestrario», «estilo 17») | El pixel art del muestrario original: retro clásico, colores saturados, personaje tipo videojuego | `estilos/17-pixel-art.html` |
| **pixel canal** | El pixel art de la muestra del episodio 3: indie moderno, paleta terrosa del canal, Atom de latón y persona con las proporciones de `HUMANO.md` | `atomo/plato/escenas/px-ep3-*.html`, kit `atomo/plato/kits/pixel-ep03.js` |
| **plastilina adulta** | La base del canal desde el episodio 3 | `kits/plastilina-adulta.js` |
| **plastilina infantil** | La plastilina A de la prueba de identidad (colores de juguete) | `escenas/prueba-plastilina.html` |
| **papel** / **isométrico** | Las versiones con la paleta del canal | `kits/papel-adulta.js`, `kits/isometrico-adulta.js` |

Cualquier estilo del muestrario se pide por su número (`estilos/NN-*.html`): «estilo 17 tal cual» significa copiarlo sin adaptarlo a la paleta ni al Atom del canal.

## Antes de presentar un guion (regla del 23/11/2026)

Siempre, y otra vez después de meter las correcciones de los escépticos: `python3 atomo/herramientas/frases-cortas.py
episodios/<carpeta>/guion.md` (0 oraciones de 9 palabras o menos fuera del canon: la entrada de las pausas, la pregunta
que recoge la imagen y el cierre) y una relectura buscando hechos encadenados. En el 47 la v2 tenía trece oraciones cortas
(«Los demás empiezan enseguida. Mary no.», «Y Mary escribe.») y el usuario lo pidió: «valida que no estemos usando las
frases cortas».

