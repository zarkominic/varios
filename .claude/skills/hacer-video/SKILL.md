---
name: hacer-video
description: Hace (o rehace) un episodio completo de ASK Atom tal cual se hizo el episodio 11 final, desde el tema hasta la entrega en el chat. Úsala siempre que el usuario diga «hacer video», «haz un video», «nuevo episodio» o «siguiente capítulo», pida rehacer o mejorar un episodio, o cualquier parte del proceso (tema, guion, voz, decorados, escenas, render, música, miniatura, publicación). El usuario no tiene que volver a explicar el nivel ni el proceso.
---

# Hacer video: un episodio de ASK Atom, tal cual el 11 final

**Antes de nada, lee:**
- `episodios/ESTANDAR.md` entero: el nivel, escrito en piedra;
- `episodios/GUIA-ESTILO.md`: cómo se dibuja;
- `episodios/GUIA-NARRATIVA.md`: cómo se cuenta y cómo se titula;
- `atomo/plato/VOZ.md`: el canon de la voz va arriba.

Mira con Read `episodios/referencia-ep11-1.jpg` y `-2.jpg`: son 15 planos del 11 final, y es el nivel mínimo de cada
plano. Las palabras del usuario: «todo excelente; pero sobre todo el detalle de las escenas y movimiento», y «no por
ahorrar tiempo bajarlo por ninguna circunstancia».

## Lo que no se negocia

- **Las tres pasadas con agentes:** movimiento, decorados y calidad (revisor, escéptico y pulido hasta que nada
  desentone). Se hacen con el workflow `.claude/workflows/hacer-video-pasadas.js`. La primera versión del 11 salió sin
  ellas («paredes vacías, cielos sin detalle… parece que te sigues ahorrando tiempo») y el usuario la rechazó.
- **Comparación lado a lado** de cada plano con la referencia. Si no aguanta, no pasa.
- **Si algo no cabe en el plazo, se pregunta.** No se baja el listón en silencio ni se propone acortar el episodio («eso
  no se cuestiona por el largo del video»).
- **El canon manda:** estilo pixel chibi, mano de 14 px, voces (elegidas de oído por el usuario) Supertonic 3 `M1` en inglés y ZONOS3-Mini `Rodrigo` con emoción en español
  (`atomo/plato/VOZ.md`; en el 61 probó Ming y volvió a las de siempre; hasta el 36, Kokoro `am_puck` y `em_santa`), música
  `banda.cjs`, narración del 10 y del 11. No se cambia sin preguntar.
- **El sonido que eligió el usuario de oído (30/10/2026, con el 16), también canon:**
  - **la mezcla «B»** en `montar-largo.sh`: la música 9 dB por debajo de su nivel de `banda.cjs`, con un hueco a la voz
    (−5 dB en 2,5 kHz) y apartada cuando habla el narrador (desde el 45, ratio 2,5: la música +3,7 dB bajo la voz, elegido
    de oído por el usuario el 21/11/2026, «la música está muy baja mientras habla Atom»; los silencios, igual); los efectos 6 dB más bajos y también apartados por la voz;
    un limitador a −6 dBFS antes de loudnorm. Llegó tras dos quejas («molesta escuchar al narrador», «los sfx están muy
    fuertes»);
  - **los ánimos igualados por LUFS** en `banda.cjs` (`ANIMO`) con un nivelador de picos: «hay melodías que suenan más
    fuertes que otras»;
  - **la voz española «B»:** cada frase entera de una vez y sin estirar con rubberband (`locutar_frases.py`, `ENTERA`):
    partida en las comas y estirada «se entrecorta».
  - **la G (canon desde el 54; el usuario, 13/12/2026, de oído entre siete muestras del 53, A–G: «Déjala para
    siguientes»),** tras su queja con la pista española del 53 («para, arranca», «parece que se acerca al micro, como
    que se acopla por volumen»). Tres cambios: la voz española pausada y retiempada (abajo, «El ritmo de la
    narración»); en `montar-largo.sh`, la música a −7,7 dB (antes −9) con release 2000 (antes 700) y el resto igual; y
    el **final lineal** (`sonido_g.py final`: loudnorm en dos pasadas sobre la pista entera, una ganancia constante, en
    vez del de una pasada, que subía y bajaba la mezcla). Las dos pistas igual, y los Shorts con ella. **Nadie la
    activa:** `locutar_frases.py` la pone si el `numero` de `guion.json` es 54 o más (o si el guion dice
    `'sonido': 'G'`; `'sonido': 'B'` la quita) y la apunta en `linea.json`, de donde la leen `montar-largo.sh` y
    `short.py`; `producir.sh` para si los dos no casan. **El 53 y los anteriores no cambian**: remontados con las
    herramientas nuevas salen idénticos (el mp3 byte a byte y el audio del mp4 paquete a paquete, comprobado el 13/12/2026). En el 53 con la G: +2,86/+2,87 dB
    constantes, −14,0 LUFS, −3,1 dBTP (mp3) y −2,5 (AAC). Lo que no arregla: la música aún cae ~13 dB en 100 ms al volver
    la voz, y la música sola queda 3–4 dB por debajo de la de antes.
- **El ritmo de la narración (canon desde el 45, el usuario el 21/11/2026: «reduce la velocidad a como estaba antes, en
  ambos idiomas»):** en `hacer_guion.py`, inglés a `velocidad` 0,95 y español sin `ritmo` (ZONOS3 a su velocidad natural,
  ~18 bytes/s), como en el 43. En el 44 se probó inglés a 1,045 y español con `'ritmo': 'igualar'` (hasta 21 bytes/s), y
  ZONOS3 se comió el final de alguna frase («a propósi(to)» en el gancho, lo oyó el usuario). Las pausas cortas del 44
  se quedan (el usuario las pidió aparte: «que no haya esas pausas largas de silencio entre escenas»):
  `'pausas': {'respiro': 0.15, 'parrafo': 0.4, 'acto': 0.5, 'entrada': 0.2, 'salida': 0.25}`. Aun así, revisa el final
  de cada frase española (un clip que acaba en seco, o una última palabra que Whisper no oye entera) antes de entregar.
  **Desde el 54, la voz española de la G** (elegida de oído por el usuario el 13/12/2026, «Déjala para siguientes»; el
  53 y los anteriores, como estaban): hasta el 53 el español terminaba cada párrafo 5–8 s antes que el inglés y se
  quedaba en silencio (en el 53, 31 huecos, 183,7 s). `locutar_frases.py` lo hace solo, sin `ritmo` en `voces` (sigue
  prohibido el `'igualar'` del 44) y con `parrafo_entero`:
  - cada párrafo se locuta primero a su velocidad natural, como siempre; si dura menos que su inglés menos 1,5 s, se pide
    a ZONOS3 **más despacio** con `--speaking-rate` (bytes UTF-8/s) en dos rondas: la fórmula directa
    (bytes / duración, entre 15,5 y 18,2) y otra calibrada con lo que salió (Rodrigo habla 1,0–1,4 B/s más rápido de lo
    pedido y solo hay 30 casillas de ritmo, sacadas del gguf). Vale una toma que **no pase la duración inglesa y no vaya
    más rápida que la natural**, nunca pedida por debajo de 14,4 (lo más lento que se ha oído); se elige la de la segunda
    ronda sin fallos nuevos de Whisper, sin saltos de más de 3 dB de graves entre oraciones y con el balance de graves
    más cerca de la mediana del episodio (el «se acerca al micro»); si todas tienen fallos nuevos, la natural. Si el
    español ya es más largo, va como siempre;
  - después, el **retiempo** (`retiempo.py`) reparte el silencio que sobra al final de cada párrafo entre sus pausas de
    oración (hasta 1,1 s) y delante y detrás del párrafo; las palabras y los subtítulos españoles siguen los tiempos
    nuevos. La línea de tiempo no se mueve: manda el inglés.
  En el 53 (P12–P16): pedido 14,4–15,7, real 16,2–17,0 B/s frente al natural 17,3–19,2; huecos de 3,25 / 1,86 / 2,65 s en
  vez de 7,8 / 3,4 / 5,1 / 8,4, y el español a 0,93 s de media del dibujo [Seguro].
- **La música con instrumentos sampleados (canon desde el 44, elegido de oído por el usuario el 20/11/2026):** en
  `plan.py`, `BANDA` lleva `'sampleado': True` y una `'paleta'` propia del episodio (qué instrumento hace de solista, de
  color, de metal, de aire…; los nombres, en `atomo/herramientas/sonido/tramo_sf.py`). Dos episodios seguidos no
  repiten solista. **Sin «tin tin tin»: desde el 56, ni celesta** (el usuario, 19/12/2026, con la muestra del 56: «no me
  gustan los tin tin tin de la banda, lo hace menos instrumental», y para todos los episodios: «Todos»). La `paleta` de
  `plan.py` lleva SIEMPRE `'color': 'arpa'`: los arpegios (el papel «color») los toca el arpa grabada, una octava más
  grave, en el registro medio. Sin esa clave, `tramo_sf.py` sigue con la celesta (así suenan igual los episodios hasta
  el 55, de cuando el usuario pidió que el «tin tin tin» fuera una celesta, 20–21/11/2026). El resto de campanitas sigue prohibido
  (glockenspiel, caja de música, campanas, vibráfono, kalimba, marimba: `tramo_sf.py` lo rechaza). Hace falta `fluidsynth` y `fluid-soundfont-gm` (`comprobar-entorno.sh` lo mira). Con los instrumentos
  sintetizados «siempre es casi igual» (el usuario).
- **Los instrumentos, grabados de verdad (canon desde el 46, elegido de oído por el usuario el 22/11/2026: «me gusta la
  nueva música», tras comparar A y B):** `BANDA` lleva también `'biblioteca': 'real'`. La partitura es la misma de
  `tramo_sf.py`, pero cada pista la toca `sonido/tramo_real.py` con el sampler de Lemo-Opuscar (código MIT) y sus
  bibliotecas (VSCO 2 CE, VCSL, Karoryfer y FreePats, CC0; el piano Salamander, CC BY 3.0) al mismo nivel que su versión
  FluidR3. Lo que no existe grabado con licencia libre (la celesta, la flauta de pan, el coro, el shehnai…) sigue en
  FluidR3. La biblioteca vive en `~/.cache/ask-atom/lemo-opuscar` (1,4 GB, fuera del repositorio): en un contenedor
  nuevo, `git clone --depth 1 https://github.com/lemomo-ai/lemo-opuscar ~/.cache/ask-atom/lemo-opuscar`, después
  `python3 -m venv .venv && .venv/bin/pip install -r requirements.txt` y `sh tools/fetch.sh instruments all` dentro de
  ella. **Si el episodio usa el piano**, la descripción lleva el crédito: «Piano: "Salamander Grand Piano V3" by
  Alexander Holm, CC BY 3.0». Sus guías (los .md) son CC BY-NC: se usan sus ideas, nunca se copian al repositorio.
- **Cámara en cada plano, 1440p y voz a 44,1 kHz** (norma desde el 59: el usuario, 23/12/2026, «Norma desde el 59», tras
  verlas en el 58). Las reglas, en `ESTANDAR.md`, «Cámara, 1440p y voz completa»; cómo se hace, en los pasos 6 y 9b.
- **La banda de cada episodio la decide el tema** (desde el 13, por petición del usuario: «la música de fondo se está
  repitiendo de capítulo a capítulo… no todo es suspenso»; «la banda depende del tema que definamos y el guion»). Se
  diseña con el guion (paso 2.4) y se aprueba con él, con su muestra.
- **Solo herramientas gratis.**
- **Etiquetas honestas:** «Seguro» solo para lo comprobado con capturas o mediciones.

## Cuándo se para a preguntar

- El usuario aprueba **dos cosas**:
  - el **tema**, propuesto con datos;
  - el **guion**, con su banda sonora (y su muestra) y su presupuesto de horas.
- Después se produce **de corrido hasta la entrega**:
  - Al acabar cada bloque se informa en una línea, sin esperar respuesta.
  - Solo se para si algo obligaría a bajar el nivel, a tocar el canon o a borrar algo que no se puede regenerar.
  - No se mandan muestras intermedias si no las pide. La excepción es algo nuevo de verdad (otra voz, otro estilo): eso
    se enseña con una muestra antes.
- Si dice «hacer video» sin tema, se empieza por el paso 1. Si trae el tema, se comprueban sus datos (paso 1, corto) y
  se va al guion.
- El usuario no abre archivos del repositorio. Lo que tenga que leer o aprobar se le pega entero en el chat, y una imagen
  se le envía con SendUserFile. No describas una imagen como si la estuviera viendo si no se la has enviado.

## Variables

| Variable | Qué es |
|---|---|
| `<SC>` | Tu carpeta temporal (scratchpad); si no tienes, `${TMPDIR:-/tmp}/ask-atom-<ep>`. Es un marcador, como `<ep>`: escribe la ruta entera en cada orden |
| `VOZ` | La carpeta del entorno de voz (paso 0). **Cada llamada Bash empieza sin las variables de la anterior:** empieza cada orden que la use con `VOZ=$(bash atomo/herramientas/preparar-voz.sh) && …`, que responde al momento si ya está lista |
| `<ep>` | La clave del episodio (`ep12`) |
| `<pref>` | Su prefijo de dos letras (`th` fue el 11) |
| `<carpeta>` | Su carpeta en `episodios/` (`12-tema`) |

Todo se ejecuta desde la raíz del repositorio, salvo lo que diga `cd atomo`.

## El proceso

### 0. Arranque

0. Lee `episodios/APRENDIZAJES.md`: el historial de cifras y, sobre todo, el «Pendiente para el próximo» del último
   episodio. Lo que diga, se vigila o se prueba en este (y se mide en el paso 15).
1. `bash atomo/herramientas/comprobar-entorno.sh`. Comprueba:
   - node, Playwright con Chromium, ffmpeg completo, Python, Pillow y las fuentes;
   - la red hasta GitHub, Hugging Face y Google Fonts (de ahí salen las fuentes de los números del canon);
   - el disco: al menos **10 GB libres** (6 para el render, 1,5 para la voz si aún no está y margen para las capturas
     de las pasadas; en el 12 hubo que parar dos veces a liberar sitio a mitad de la producción, y en el 14 el render
     murió con el disco lleno: un episodio de 8:30 son ~15.000 fotogramas y ~7 GB). Si no los hay, libera ahora lo que
     se pueda regenerar (ver «Trampas conocidas») y, si hace falta, pregunta al usuario qué fotogramas de episodios ya
     publicados se pueden borrar; no a mitad del render. **Regla aprobada por el usuario (29/10/2026):** los fotogramas
     (`atomo/build/largo/<ep>/fotos`) del episodio anterior se borran al empezar el siguiente si ese ya está publicado,
     sin volver a preguntar (con su ruta literal); los de otros episodios, preguntando. **Cuando el usuario pide un
     episodio nuevo, el anterior ya está publicado** (palabras del usuario, 29/10/2026): no se le pregunta.

   Si falta algo, arréglalo antes de empezar o díselo al usuario.
1b. **Lo que dice el público** (regla aprobada por el usuario el 03/11/2026). Pide al usuario la exportación de YouTube
   Studio de los vídeos publicados (Analytics → Contenido → exportar, el zip con «Datos de la tabla.csv»). Si puede, que
   añada también la curva de retención del último episodio, que se exporta desde la gráfica de retención de ese vídeo.
   Descomprímela en `episodios/estadisticas/<fecha>/` y pasa
   `python3 atomo/herramientas/estadisticas.py episodios/estadisticas/<fecha>`. Compara por visualizaciones al día y
   por los tres primeros días, no por el total (los vídeos llevan distinto tiempo publicados). Con la curva de
   retención, busca la fuga del gancho (lo que se pierde en los primeros 30 s), las caídas bruscas (qué frase sonaba
   en ese segundo, con `linea.json`) y la pendiente del medio. Apunta lo que salga en APRENDIZAJES («Lo que dice el
   público»), con sus etiquetas, y úsalo en el tema, el gancho y el título de este episodio. Si el usuario no la manda,
   sigue sin ella y díselo en una línea.
2. `bash atomo/herramientas/preparar-voz.sh`. Tarda unos 6 minutos en un contenedor nuevo y nada si ya está; escribe la
   carpeta (por defecto `~/.cache/ask-atom/voz`, que es donde la busca `producir.sh`). Tiene que ser una carpeta de
   verdad, nunca un enlace a tu carpeta temporal: en el 12 lo era, se borró al hacer sitio y `producir.sh` se paró.
3. La rama de trabajo: la que diga la sesión; si no dice ninguna, crea `episodio-<ep>`. Commit al acabar cada bloque, y
   push si hay remoto con permiso (si no, sigue con commits locales y díselo al usuario en una línea).

### 1. Tema

1. Mira `episodios/tendencias/resumen.md` (lo actualiza `python3 atomo/herramientas/tendencias.py`, con el RSS de Google
   Trends de EE. UU.): da ideas, pero en el 11 no decidió nada. Después, busca con WebSearch noticias de EE. UU. de las últimas semanas: ciencia, salud, historia, tecnología, misterios,
   actualidad. El mercado es EE. UU., pero el tema tiene que interesar fuera.
2. Propón de 3 a 5 candidatos, ordenados por encaje con ASK Atom. Cada uno con:
   - una historia con personas, lugares y giros;
   - un porqué que explicar (el ángulo de ASK Atom);
   - nada morboso;
   - los datos etiquetados, los riesgos y tu recomendación;
   - **el gancho comercial** (regla del usuario, 29/10/2026: «hay que pensar siempre en el gancho comercial, no solo en
     tratar de explicar todo como una calculadora»): el título y la miniatura que se pinchan, y la pregunta o el misterio
     que engancha en los primeros segundos. Siempre cierto dentro del vídeo: un título que promete lo que el vídeo no da
     castiga la retención.
3. Pide UN solo CSV de Google Trends que compare los candidatos en la misma gráfica. Si no, cada curva va de 0 a 100 por
   su cuenta y no se pueden comparar (en el 11 hicieron falta cinco subidas). Las instrucciones, al pie de la letra:
   1. En trends.google.com → Explorar, escribe el primer candidato.
   2. Pulsa «+ Comparar» y añade los demás, y también el nombre más buscado de cada uno: la persona, la película. En el
      11, «Elizabeth Holmes» se buscaba más que «Theranos».
   3. Elige «Estados Unidos» y «Últimos 90 días», y descarga el CSV de esa gráfica.
4. Guarda los CSV en `episodios/tendencias/` y haz commit.
5. Recomienda con los números. **Espera a que el usuario elija.**

### 2. Guion

1. Escribe `episodios/<carpeta>/guion.md` como el del 11 (`episodios/11-theranos/guion.md`). `hacer_guion.py` depende de
   su formato:
   - Cabecera:
     - `# Episodio N · Tema: subtítulo`;
     - **Estado** (versión y fecha);
     - **Por qué este tema** (las cifras de Trends);
     - **Formato**;
     - **Duración objetivo**: frases, palabras en inglés y minutos (palabras ÷ 150);
     - **Publicar**.
   - `## Cómo se cuenta` y `## Decorados (N)`. `hacer_guion.py` toma como frase toda fila de tabla de antes de `## Datos`,
     salvo las cabeceras `| ES | EN |`, los separadores `| --- |`, las filas cuya primera celda es exactamente `Decorado`
     y las que empiezan por `**`. Así que cualquier otra tabla (gags, presupuesto, decorados) lleva la primera celda en
     **negrita**. Comprueba después que `guion.json` tiene el número de frases que esperas.
   - Los actos, como `## N · Título`. Cada frase es una fila `| ES | EN |`, en orden.
   - `## Datos`, con las fuentes. Todo lo que va detrás de esta línea no se locuta.
2. Reglas del texto (`GUIA-NARRATIVA.md`):
   - **desde el 43, la narración es un relato hablado y Atom actúa en escena** (aprobado el 20/11/2026): lee
     «Narrar como un relato hablado» en `GUIA-NARRATIVA.md` y «Atom en escena» en `GUIA-ESTILO.md`. Donde lo de abajo
     choque (la frase «Soy Atom, y te explico…», el cuento en tercera persona, la voz por oraciones, Atom en la esquina),
     manda lo nuevo. En `hacer_guion.py`: `"parrafo_entero": true`, `"pausas"` y las voces de la guía;
   - un episodio completo de 8:30–9:30, es decir, 1.300–1.400 palabras en inglés;
   - el gancho primero y luego la frase de Atom, desde el 17: «Soy Atom, y te explico eso que siempre te has
     preguntado. Vamos a verlo.» / «I'm Atom, and I explain the things you've always wondered about. Let's find out.»
     (hasta el 16 era «lo que no te contaron en clase»; el usuario la cambió porque no todos los temas son de escuela).
     Es también el lema del canal (`canal/descripcion.md` y el banner de `canal.mjs`);
   - prosa narrada, en escenas, con el ángulo de ASK Atom;
   - **narrado como un cuento, nunca como frases sueltas** (regla del usuario, 05/11/2026: «se escucha como frases sueltas,
     parecen robots, no es una narración de un cuento»): cada fila de la tabla es un PÁRRAFO de 2–4 oraciones que
     encadena con la anterior («Pero…», «Y ahí…», «Así que…», «Ahora, imagina…»), con una escena o un hilo que avanza;
     nada de listas de datos («X es Y. Z es W.»): los datos van dentro de la historia (en el 21, el reparto se presenta
     «por el camino», como si el espectador bajara del tren). Unas 30–36 filas por episodio, no 60;
   - personas reales solo con hechos;
   - de 6 a 8 gags con objetos;
   - los años en cifras y las demás cifras en palabras;
   - el título con el tema o la persona delante, y con gancho comercial: que se pinche (un misterio, un giro, una cifra
     que sorprende, algo que no se sabía), no una ficha («cómo X llegó a ser Y» es de calculadora). El gancho del texto,
     el título y la miniatura cuentan lo mismo, y el vídeo lo cumple;
   - la explicación de ASK Atom, en una o dos frases por idea, dentro de la historia, nunca como una clase;
   - **el primer plano enseña lo que promete la miniatura** (regla del usuario, 01/12/2026): con la promesa en la primera frase, la mitad del público se seguía yendo antes de los 20 s; quien pincha tiene que ver en el primer segundo lo que vio en la miniatura;
   - **la promesa del título en los primeros 10 segundos** (regla aprobada por el usuario el 03/11/2026, sacada de la
     curva de retención del 11): la primera frase del gancho dice el giro que vende el vídeo (en el 11, «la máquina no
     funcionaba y la fundadora está en la cárcel»; en el 19, «Iron Man vuelve como el villano»), corta, de 5–7 s, y con
     su propio plano. La ambientación («En septiembre de 2013, en una farmacia de Palo Alto…») va DESPUÉS. En el 11, el
     público orgánico bajó al 55 % a los 11 s y al 17 % a los 48 s, y el giro llegaba entre los 36 y los 48 s.
     **Confirmado el 20/11/2026 con tres curvas más** (Oak Island, LucasArts, Roanoke): en las tres se fue la mitad entre
     los 11 y los 20 s, y en las tres la primera frase era ambientación. El Roanoke (ep39) salió así con la regla ya
     escrita: **antes de presentar el guion, compruébalo**: la primera oración en inglés tiene 15 palabras o menos y
     contiene la promesa del título (sus palabras clave), y el gancho no lleva lista de «por el camino vas a conocer…».
3. Cada dato dudoso, márcalo «[comprobar antes de locutar]» y resuélvelo con WebSearch antes del paso 3. Si no se
   confirma, reescribe la frase con lo comprobado. Antes de presentarlo, verifica el guion con **3 agentes escépticos,
   no más** (en el 12, ocho gastaron 1,2 M de tokens y casi todo lo útil salió de tres bloques): uno para la historia y
   las personas (anécdotas, leyendas, citas: lo que más falla), uno para la ciencia y las cifras, y uno para la actualidad
   y las fechas. Cada uno intenta tumbar los datos con fuentes primarias y devuelve solo lo que falla, con la frase
   corregida en los dos idiomas.
4. **La banda sonora del episodio**, a partir del tema y de lo que cuenta cada acto (no es una plantilla: dos
   episodios no suenan igual):
   - **Tono y modo** (`banda.tono`: do, re, mi, fa, sol, la, si, con # o b; `banda.modo`: mayor, menor, dorico,
     mixolidio o lidio). Distintos de los de los dos episodios anteriores (mira sus `escenas.json`; sin «banda», fue La
     menor). Un tema luminoso o de ciencia y asombro tira a mayor o lidio; uno de aventura, a mixolidio o dórico; uno
     oscuro, a menor.
   - **Tempo** (`banda.tempo`, 70–130) según el pulso de la historia.
   - **Motivo**: 8 notas en semitonos sobre la tónica (`banda.motivo`), propio del episodio, que se reconozca. Suena en
     la caja de música del misterio, en la marimba de la curiosidad y en las cartelas.
   - **Un ánimo por escena**, según lo que cuenta: `suspense`, `misterio`, `intriga`, `cierre` (los de siempre) y los
     nuevos `asombro`, `aventura`, `curiosidad`, `calma`, `epico` y `ternura` (qué es cada uno: la cabecera de
     `atomo/herramientas/banda.cjs`). Suspense, misterio e intriga juntos, como mucho un tercio del episodio salvo que
     el tema sea de misterio de verdad; al menos cuatro ánimos distintos; los golpes, solo en las dos o tres revelaciones.
   - En el guion va una tabla `| **Acto** | **Ánimo** | **Por qué** |` (primera celda en negrita) y la línea de la banda.
   - **La muestra:** con `plan.py` ya escrito (paso 3.1, que se puede adelantar), saca
     `python3 atomo/herramientas/muestra-banda.py episodios/<carpeta>/escenas.json <SC>/muestra-banda.mp3`
     (unos 12 s por ánimo, en el orden del episodio) y envíala con SendUserFile junto al guion. Yo no oigo: el que
     aprueba cómo suena es el usuario.
4b. **Revisión del canon de narración, SIEMPRE antes de presentarlo** (regla del usuario, 23/11/2026: «siempre haz
   esta revisión antes de proponer un guion»): `python3 atomo/herramientas/frases-cortas.py episodios/<carpeta>/guion.md`
   tiene que salir con 0 oraciones cortas fuera del canon, y además se relee cada párrafo buscando hechos encadenados
   («nace…, y viajan…, y alquila…»): cada párrafo, un momento contado desde dentro. Se repite después de meter las
   correcciones de los escépticos (en el 46 y en el 47 volvieron las frases cortas justo al corregir datos).
5. **Preséntalo en el chat**, en este orden:
   1. lo incómodo, primero;
   2. el commit, las frases, las palabras en inglés y la duración estimada [Probable];
   3. el título de trabajo y la alternativa A/B;
   4. **el texto en español entero**, acto por acto (**0 · El gancho**…), con una frase por línea;
   5. los gags;
   6. la banda: tono, modo, tempo, motivo, el ánimo de cada acto y por qué, con la muestra adjunta;
   7. la tabla del presupuesto de horas, sacada de la de esta skill (abajo), no de la del guion del 11, que se hizo sin
      las pasadas;
   8. lo que has cuidado y lo que hay que decidir.
6. **Espera la aprobación.** Lo normal es una o dos rondas.

### 3. Datos del guion y voz (en segundo plano)

**La voz «B» (desde el 21, elegida por el usuario de oído el 05/11/2026):** `hacer_guion.py` escribe en `guion.json`
`'narracion': 'cuento'` y las velocidades `en` 0.92 y `es` 0.95. Con eso `locutar_frases.py` locuta cada párrafo por
oraciones enteras (sin cortar en las comas) con 0,32 s entre oraciones, 0,5 s entre párrafos y 0,9 s al empezar un acto.
Antes, el inglés se partía en cada coma y la entonación volvía a empezar en cada trozo: sonaba «a robot».

**Las voces (confirmadas por el usuario el 26/12/2026, tras probar Ming en el 61: «La de siempre»).** En `hacer_guion.py`, el
bloque `voces` es:

```python
'voces': {'en': {'motor': 'supertonic', 'voz': 'M1', 'lang': 'en', 'velocidad': 0.95},
          'es': {'motor': 'zonos3', 'voz': 'Rodrigo_es_M_1', 'lang': 'es',
                 'controles': {'mood.valence': 0.4, 'mood.arousal': 0.3}, 'headroom': 3}},
```

- **Antes de proponer otra voz**, se mide en un párrafo largo y en la pista montada: palabras por minuto (el español, unas 184; el
  inglés, unas 167) y silencios (ninguno de más de 4 s). Con frases sueltas, Ming sonaba bien y no servía para un episodio.

**Las voces del 37 al 60 (elegidas a ciegas por el usuario el 16/11/2026), para rehacer uno de ellos:**

```python
'voces': {'en': {'motor': 'supertonic', 'voz': 'M1', 'lang': 'en', 'velocidad': 1.05},
          'es': {'motor': 'zonos3', 'voz': 'Rodrigo_es_M_1', 'lang': 'es',
                 'controles': {'mood.valence': 1, 'mood.arousal': 1}, 'headroom': 3}},
```

El español se sigue escribiendo como se dice (`PRONUNCIA['es']`, los años de corrido): así se aprobó la muestra.
**Regla del usuario (16/11/2026): los nombres extranjeros, a prueba de oído con ZONOS3.** Las grafías hechas para Kokoro
no siempre valen: «Jáuard Cárter» sonó «yaguar Carter» y Whisper oyó «Joward» (el control automático no lo ve). En cada
episodio, antes de la locución entera, se saca con ZONOS3 una muestra corta con cada nombre extranjero del guion en dos o
tres grafías (la de `PRONUNCIA['es']`, el nombre tal cual y otra), se le manda al usuario y la que elija va a
`PRONUNCIA['es']` (y a `pronuncia.py --anadir`). No se corrige a mano en el audio ya hecho.
ZONOS3 no tiene velocidad: cada reintento es otra toma, y si una frase española dura más que la inglesa la línea de
tiempo deja el hueco. Las descripciones llevan la línea de voz sintética (paso 11): la licencia de Supertonic lo exige.

1. Copia `plan.py` y `hacer_guion.py` del 11 a `episodios/<carpeta>/`. Cambia solo esto:
   - en `plan.py`:
     - el docstring con los decorados;
     - la lista `E` (id, cartela, frases, marcas, guion visual, ánimo de la música y golpes);
     - `BANDA = {'tono': …, 'modo': …, 'tempo': …, 'motivo': […]}` y que el `json.dump` final escriba también
       `'banda': BANDA` en `escenas.json` (sin ella, `banda.cjs` suena como en el 10–12);
     - el assert del número de frases;
   - en `hacer_guion.py`:
     - la línea `Uso:`;
     - `PREVIO` (las fechas con día y las cifras que no son años, en los dos idiomas);
     - `PRONUNCIA['es']` (los nombres propios escritos como se dicen, primero los compuestos). **Regla del usuario
       (05/11/2026): en español, TODOS los nombres propios extranjeros (personas, lugares, títulos, marcas) se escriben
       como se dicen en español de México**, sin excepción, y cada uno se apunta en la lista de «para escuchar» si el
       control de la voz lo marca. Corregido por el usuario en el 21: la r fuerte se escribe doble («Harry» →
       «Jarri», nunca «Jari») y las siglas que se deletrean van en una sola palabra con acento al final («HBO» →
       «achebeó»): separadas («ache be o»), Kokoro hace pausas y suena «HB… O». Empieza por lo que ya
       se corrigió en otros episodios: `python3 atomo/herramientas/pronuncia.py episodios/<carpeta>/guion.md` lo busca
       en el guion y lo deja listo para pegar (míralo: alguna entrada es el arreglo de una frase concreta);
     - `numero`, `estado` y `titulo`.
   **Los años y las comas en español (regla del usuario, 14/11/2026: «valida dónde debe ir coma, y también separa
   los años; dice mil novecientos sesent… y dos»).** Copia `hacer_guion.py` del 35 o posterior: une la decena y la
   unidad para la voz (`pegado_es`: «ochentaiuno», «sesentaidós»; escrito «ochenta y uno», Kokoro suelta la cola, y
   Whisper oye «1980 | y | dos») también en los números con letra. Antes de locutar, repasa el texto español frase a
   frase: coma tras cada complemento de tiempo que abre la oración («En 2002, …», «Cuatro años después, …») y el año
   separado de lo que sigue; si la coma no cabe en el subtítulo, va solo en la voz, por `PREVIO['es']`.
2. Genera, en este orden (`hacer_guion.py` lee `escenas.json`):
   `python3 episodios/<carpeta>/plan.py && python3 episodios/<carpeta>/hacer_guion.py`.
3. Escribe unas marcas provisionales, para escribir y probar las escenas mientras se locuta:
   `python3 atomo/herramientas/marcas-provisionales.py episodios/<carpeta>/guion.json atomo/plato/escenas/marcas-<ep>.json`
   (en el 11 se desvió un +4,6 % en total). Se pueden subir con el resto. Hazlo ANTES de lanzar la voz: la locución las
   sustituye por las reales al acabar, y la herramienta no pisa unas marcas reales.
4. Lanza la locución con Bash en segundo plano (`run_in_background`, `timeout` 7200000). Tarda 1,5–2,5 h (si llega al límite, se relanza igual) y deja
   los clips en caché; desde el 54, con la G, de 45 min a 1,5 h más [Probable]: cada párrafo español corto se vuelve a
   locutar 4–6 veces (dos rondas de dos o tres tomas) y pasa por Whisper (13–14 s por toma con Whisper en párrafos de
   17–22 s, medido el 14/12/2026 [Seguro]). Si se corta, se relanza igual: lo hecho está en la caché. Mientras tanto,
   sigue con los pasos 4–6:

   ```
   VOZ=$(bash atomo/herramientas/preparar-voz.sh) && cd atomo && $VOZ/venv/bin/python herramientas/locutar_frases.py ../episodios/<carpeta>/guion.json build/largo/<ep> $VOZ/modelos --marcas plato/escenas/marcas-<ep>.json
   ```
5. Al terminar, la voz vale si el log acaba en «total … clips con fallos y N para escuchar». Lee
   `atomo/build/largo/<ep>/informe.json`: es una lista con `problemas` y `avisos` por clip. Que el control lea a la inglesa los
   nombres escritos a la española es normal. Apunta las frases dudosas para que el usuario las escuche. Cuando la voz
   quede bien, guarda las pronunciaciones nuevas para los siguientes:
   `python3 atomo/herramientas/pronuncia.py episodios/<carpeta>/guion.md --anadir`.
   **Que la voz no cambie (desde el 29/12/2026):** `bash atomo/herramientas/control-voz.sh atomo/build/largo/<ep>` (~1 min). ZONOS3 a veces
   termina un párrafo largo con otra voz, y Whisper no lo nota porque las palabras están bien; en el búnker lo oyó el usuario. Lo que salga
   como «OTRA VOZ» se graba con otra toma antes de montar.
6. **Con la G (desde el 54)**, el log trae una línea `G <escena> frase <n>: natural → elegida s (inglés …; B/s …, pedido
   …, toma …)` por párrafo y `retiempo de la voz es: …`; `informe.json` lleva en cada clip español la clave `g` (natural,
   inglés, rondas y la elegida) y `retiempo-es.json` los huecos antes y después. Mira tres cosas: que ninguna elegida
   pase su inglés ni vaya más rápida que la natural (lo garantiza la herramienta; míralo igual), que ninguna toma con
   `⚠` tenga un fallo nuevo de verdad (en el 53, «Efestión» oído «se festión» era el control; a 14,4 una toma de prueba
   se inventó «bueno, nos vemos en el próximo video» y el control la descartó) y que `linea.json` lleve `"sonido": "G"`.
   Para locutar un 54 o posterior como hasta el 53, `'sonido': 'B'` en `hacer_guion.py` (y preguntar antes: es canon).
7. El español sale con la frase entera y sin estirar (desde el 16). Si una frase española es más larga que la inglesa,
   la línea de tiempo deja el hueco; con Kokoro (hasta el 36) no se aceleraba más allá de 1,10, y ZONOS3 no se acelera. Para rehacer el español de
   un episodio YA montado sin mover el vídeo: `$VOZ/venv/bin/python atomo/herramientas/revocear-otro.py
   atomo/build/largo/<ep> episodios/<carpeta>/guion.json` (solo para episodios de Kokoro, hasta el 36: acelera con su velocidad, como mucho
   1,15, lo que no cabe), y después rehaz el SRT español con los tiempos nuevos (una línea por frase y
   `python3 atomo/herramientas/subtitulos.py <frases.srt> atomo/build/largo/<ep>/subtitulos-es.srt`) antes de
   `producir.sh … --desde montar`.

### 4. Reparto

En `atomo/plato/kits/pixel-chibi.js`, detrás del último `Object.assign(ELENCO_CHIBI, …)`:
- añade `export const ELENCO_<PREF> = {…}`, con una entrada y un comentario (ropa, pelo) por personaje;
- reutiliza cabezas y cuerpos (`CAB_CORTO`, `CAB_CALVO`, `CUERPO_EUROPEO`…) y cambia la paleta (`CLARA()`/`MORENA()`,
  las letras de pelo y ropa). Así se hicieron los 15 personajes del 11;
- únelo con `Object.assign(ELENCO_CHIBI, ELENCO_<PREF>)`.

El pelo nunca tapa la cara.

Antes de seguir, repasa el guion visual de `escenas.json` frase a frase y comprueba que cada persona que aparece tiene
su entrada (también de niño o de mayor, si sale con otra edad): en el 14 faltó Roosevelt de niño y lo avisó un agente.

### 5. Decorados: la primera versión, tuya

En `atomo/plato/escenas/<pref>-comun.js`:
- copia la fontanería de `th-comun.js`:
  - las primeras ~60 líneas: imports, paleta `C`, `conAtomGrande`, `preparar(id)`, `rodar`, `h` y `lerp`;
  - `momento`, que está más abajo (`grep -n "export const momento" atomo/plato/escenas/th-comun.js`);
  - de `ov-comun.js`, importa y vuelve a exportar `mano` y `brazo` (el brazo canónico, desde el 13), como hace
    `fa-comun.js`, para que las escenas los tengan como `T.mano` y `T.brazo`;
  - en `preparar()`, cambia `escena(id, 'ep11')` por `escena(id, '<ep>')` y los `tramosTiempo` de la barra del año por
    los de tu episodio (un tramo por época, con su color y su icono). Si no, las escenas cargan las marcas del 11;
- escribe todos los decorados de la tabla del guion, con una función por decorado y sus opciones `o.*` para luz, estado y
  variantes;
- los insertos de objetos van siempre sobre su decorado o sobre una mesa con cosas;
- las piezas pequeñas.

**Cada encuadre trae dos cámaras** (aprobado el 29/10/2026): la general y otra más cerca o desde otro ángulo
(`o.camara: 'cerca'` u otra opción en su cabecera), con el mismo detalle. Así las escenas no repiten encuadre ni tienen
que pintar su propio fondo, que es donde más fallaron el orden de dibujo, la zona de Atom y «algo que no se lee» en el 15.
Nunca a costa del detalle de la general.

**Lo que va delante de los personajes** (una mesa, un mostrador, troncos) va en su propia función `<x>Delante`, y la
cabecera del encuadre lo dice: «llama a <x>Delante después de los actores». En el 18, el orden de dibujo fue el fallo número
uno de la calidad (26), casi todo por mesas de delante que tapaban o que se pintaban antes de tiempo.

**Cada encuadre apunta las bases de sus cosas** (desde el 62; aprobado el 27/12/2026): una tabla `BASES` con
`[x0, y0, x1, y1, nombre]` por cada cosa que se apoya en el suelo (y1 = donde pisa) y `R.base(...b)` en cada fotograma, fuera de lo
que va en búfer. No pinta nada; con eso `medir-planos.mjs --orden` avisa (PIES) de quien pisa más atrás que una cosa y sale por
delante. Modelo: `BASES` y `apunta` en `cl-comun.js`. No se apunta lo que se pisa o se ocupa (tronos, escalones, barcas).

Cada encuadre se prueba con un personaje chibi de pie, a la escala de las escenas, junto a lo que tendrá que tocar: en el
13 se añadió un escritorio en el que los personajes no encajaban y no sirvió.

Captúralos en una página de prueba y arregla lo evidente. Ya en esta versión: nada liso, todo el lienzo pintado, lo de
fuera recortado a ventanas y puertas, y los fondos fijos con `const prev = R.usar(b); …; R.usar(prev)`. Repasa «Los
siete fallos que más suspendieron en el 12» de `episodios/NIVEL-RESUMEN.md`: es más barato no cometerlos aquí que
pagarlos en la pasada de calidad (en el 12, tres rondas y dos pasadas extra, unas 6 h y 15 M de tokens).

**Al integrar la primera versión, comprueba cada encuadre sin agentes** (aprobado el 31/10/2026, «siempre que no haga
que gastemos más tokens ni baje la calidad»): escribe `<SC>/lista-<pref>.json` con todos los encuadres y cámaras
(`[["temple", {"encuadre": "calle"}], …]`, sacados de las cabeceras) y lanza
`node atomo/herramientas/comprobar-decorados.mjs <pref> <SC>/lista-<pref>.json --hoja <SC>/hoja<N>`. Da sospechas de
zona de Atom (umbral 100 desde el 19), barra del año, zonas lisas y pantalla sin pintar, y dos hojas de contacto con todos los encuadres (míralas
tú: son dos imágenes). Lo que salga va como fallo concreto a la pasada de decorados del paso 8, no a las escenas. En el 17
esto se vio tarde: «algo no se lee» y la zona de Atom subieron.

**Al integrar la primera versión, borra sus copias `_tmp_<G>/`** (con su ruta literal, una a una) antes de lanzar
cualquier otra pasada: la pasada de decorados usa las mismas letras y sus agentes toman una carpeta que ya existe por
un intento anterior y siguen desde ahí, con una copia vieja (en el 15 hubo que parar y relanzar la pasada por esto).

**El primer borrador de la miniatura va aquí, no al final** (paso 10): con los decorados recién hechos, compón
`<pref>-miniatura.html` y mírala también reducida a 320 × 180 y a 168 × 94, que es como la ve el público en la lista de YouTube. En el
12, el tornado pálido se vio al final y hubo que rehacerlo.

### 6. Escenas: el primer borrador, ya con el movimiento

**0. Antes de lanzar, reparte tú los encuadres.** Con las notas de geometría de los decorados (`<SC>/geo<N>/`), escribe
`<SC>/encuadres-<ep>.md` con una línea por escena: qué decorado y qué encuadre (y qué luz o época) usa cada uno de sus
planos. Los planos se cuentan por ORACIONES de la voz ya locutada, no por párrafos: una oración de más de 7 s pide su
plano (en el 32 se planearon 88 y salieron 94, con seis encuadres sin repartir). Reglas: el mismo decorado y encuadre como mucho dos veces en el episodio, nunca en escenas vecinas, y si un
decorado central tiene que volver (el pozo del 14), cada vez con otra luz, otra época u otro estado. **Dentro de una
escena, un encuadre no se repite nunca** (aprobado el 29/10/2026): si la historia vuelve al mismo sitio, va con la otra
cámara del decorado (más cerca u otro ángulo), no solo con otra luz o estado. En el 15 el revisor contó como
composición repetida 10 planos que el reparto había puesto así (el puerto de 1625 y el de 1660, los tres salones). En las
`indicaciones` de cada grupo di qué encuadres le tocan. En el 14, sin este reparto, el pozo en corte salió 5 veces y la
composición repetida fue el fallo número uno de la calidad (14 de 65): el registro común no basta porque los grupos
trabajan a la vez.

**En ese mismo reparto, la cámara de cada plano** (desde el 59): una palabra por plano (acercar a qué, alejar desde qué,
recorrer hacia dónde), y dila en las `indicaciones` para que el dibujo deje aire donde la cámara va a ir. En el 58 se
decidió al final, con todo dibujado, y hubo que volver a mirar los 107 planos.

Desde el 13 lo hacen los agentes, con el workflow `hacer-video-escenas` (`scriptPath:
'<raíz>/.claude/workflows/hacer-video-escenas.js'`), en unos 9 grupos de 2–3 escenas repartidos en 3 llamadas a la vez:
`{ ep, pref, carpeta, tema, elenco, geo: '<SC>/geo<N>', sc, grupos: [{ k, ids, archivo: 'escenas<k>.py', indicaciones }] }`.
Cada agente escribe su módulo `episodios/<carpeta>/borrador-escenas/escenas<k>.py`, lo genera en `_tmp_S<k>/` y lo
revisa con las hojas. El encargo ya lleva:
- el movimiento de la antigua pasada (acción con propósito, vida de fondo, sincronía);
- la lista de los ocho fallos de `NIVEL-RESUMEN.md`, que el agente pasa como si fuera el revisor antes de entregar (en
  el 13 la calidad suspendió 47 de 102 planos del borrador);
- el registro común de encuadres (`<SC>/encuadres-<ep>.md`), para no repetir el de otro grupo;
- el barrido de errores de sus escenas (`render-escenas.mjs --barrer --carpeta _tmp_S<k>`).

Guarda los `avisos` de cada grupo en `<SC>/avisos<N>.md`, haz commit de los módulos y, con todos:
1. `python3 atomo/herramientas/generar-escenas.py <pref> <ep> episodios/<carpeta>/borrador-escenas/escenas1.py … --pisar`
   (con la voz real, paso 3). Si los módulos se escribieron con marcas provisionales, antes:
   `atomo/herramientas/ajustar-cortes.py` (desde el 60) pasa los cortes estimados a las palabras reales (su cabecera dice
   cómo; en el 60 dejó los 104 planos entre 3,5 y 7,2 s con 11 retoques a mano).
2. Mide: `node atomo/herramientas/medir-planos.mjs <ep>` («!» si pasa de 7,2 s, «<» si baja de 3,5 s), `--fundidos`,
   `--comprobar` y `--orden` (desde el 60; menos de un minuto, sin agentes): mira cada plano entero, cada 0,2 s, y avisa de cabezas
   tapadas, luces pintadas encima de un personaje, cosas detrás de las cifras del año y, desde el 62, pies mal puestos (PIES: alguien
   que pisa más atrás que una cesta o un pedestal y sale pintado por delante). PIES solo conoce lo que los decorados apuntan con
   `R.base`: la última línea dice en cuántos planos hay algo apuntado, y si son pocos, faltan bases. Son sospechas: mira cada una en
   el instante que dice (`capturar.mjs`) y arregla aquí las que sean de verdad, antes de la calidad. Remeros en una barca,
   niebla o una multitud son falsas alarmas normales.
3. **El control del sonido, ya aquí:** `bash atomo/herramientas/control-sonido.sh <ep> <carpeta>` (unos minutos, sin
   render ni agentes): % del tiempo con efectos, también por escena, voz − efectos y la música en cada cartela. Cada
   escena entre el 40 y el 60 %; las que marque «← poco» llevan efectos sincronizados con lo que se ve. En el 13 esto
   salió en la producción y costó dos vueltas y un agente.
4. Borra las `_tmp_S*` con su ruta literal, una a una, y haz commit. **Desde aquí el generador ya no se usa:** las
   escenas se editan en su `.html`.

Recetas de efectos nuevas desde el 17 (aprobadas el 31/10/2026): `campana` (o.nota, o.lejos) y `carro` (o.largo).

Reglas de las escenas, para cuando las toques tú: un plano cada 4–7 s con su propia composición, cortado en la palabra
(`en('marca', fracción)`); cartelas y barra del año; efectos `[t, 'receta']` solo de `NIVEL` en `efectos.cjs`, como
mucho uno por segundo (el recorte automático de `efectos.cjs` por encima del 62 % es la red, no el método); los gags;
brazos con `T.brazo` y manos con `T.mano`, nunca uno propio.

### 7–9. Las tres pasadas, con el workflow guardado

**Cómo se llama:** `Workflow({ name: 'hacer-video-pasadas', args: {…} })`. Si no lo encuentra porque se creó a mitad de
sesión, usa `scriptPath: '<raíz del repo>/.claude/workflows/hacer-video-pasadas.js'`.

Todos los `args` llevan `paso`, `ep`, `pref`, `carpeta`, `tema` y `sc`. Cada workflow ejecuta 2 agentes a la vez. Para
ir más rápido, reparte los grupos en 3 llamadas a la vez, con grupos distintos.

**7. Movimiento, solo lo que no aguante** (en el 13, 15 min y 0,2 M de tokens; antes, 2 h y 4,6 M):
- el movimiento ya viene del borrador. Pasan por aquí las escenas con un QUIETO de `--comprobar` o con un aviso de
  acción pequeña o floja, en un grupo (`indicaciones` con el plano y lo que falla);
- `paso: 'movimiento'`, con `grupos: [{ ids: ['xx-reglas', 'xx-chips'], indicaciones: '…' }]`;
- cada agente da a cada plano una acción con propósito, vida de fondo, sincronía y efectos;
- **guarda sus `avisos`**: las posiciones de los decorados de las que dependen las escenas, los fallos de decorado que
  vieron y los «fondo local»;
- haz commit al acabar.

**8. Decorados, con fallos concretos** (1–1,5 h con 2–3 workflows; en el 13, 1,7 M de tokens frente a 3,5 M):
- reparte las funciones de `<pref>-comun.js` en unos 9 grupos (A, B, C…) de 4–7;
- `paso: 'decorados'`, con
  `grupos: [{ g: 'A', fns: [...], indicaciones: 'FALLO: … (de los avisos y de lo que has visto)', dependencias: 'posiciones que usan las escenas (de los avisos)' }]`;
- cada agente trabaja en su copia `_tmp_<G>/` (ya en `.gitignore`) y la deja probada;
- **integra cada workflow en cuanto termine**:
  1. ejecuta la orden `integrar` que devuelve;
  2. lee sus `AVISO` y `NO ENCONTRADAS`, y las notas de `geometria`;
  3. `cp atomo/plato/escenas/<pref>-comun.js <SC>/chk.mjs && node --check <SC>/chk.mjs`;
  4. saca las hojas de las escenas afectadas y míralas;
  5. haz commit («<Ep>: decorados al nivel del 11 (lote N): …»);
- cuando estén los tres, `grep -n 'PARCHE DECORADO' atomo/plato/escenas/<pref>-*.html` y quita los parches que ya no
  hagan falta;
- borra las copias `_tmp_*` integradas, con su ruta literal, una a una.

**9. Calidad** (unas 3–4 h):
1. **Lo que se mide solo, primero, y en texto.** Las hojas de todas las escenas NO se miran en tu conversación: cada
   hoja son unos 4.600 tokens que se vuelven a pagar en cada mensaje tuyo hasta que la conversación se resume (en el 12
   miraste unas 20 y se arrastraron horas). La revisión plano a plano contra la referencia la hace el workflow, con
   revisor y escéptico, en su primera ronda completa, con el mismo listón.

   Las hojas no ven los fundidos entre planos, así que compruébalos aparte con
   `node atomo/herramientas/medir-planos.mjs <ep> --fundidos`:
   - **ROTO** (el 10 % del cuadro o más, con negro o restos de otro plano): sale con 1 y hay que arreglarlo;
   - **REVISAR** (3–10 %): suele ser algo que se anima durante el fundido, pero se mira a ojo (`capturar.mjs` en el corte
     +0,17 s).

   En el 11 entregado había 9 fundidos ROTOS (18–48 % del cuadro) en 7 escenas, y nadie los vio.

   Y la red barata de lo grosero: `node atomo/herramientas/medir-planos.mjs <ep> --comprobar` (unos 5 min, sin
   agentes) da sospechas de zonas de un color, planos quietos, detalle detrás de Atom, planos repetidos seguidos,
   personajes que se pisan en la misma línea de suelo (SOLAPE, desde el 52) y errores de página. Ojo: está calibrada para que el 11 casi no dé ninguna y en el 12, antes de la calidad, no dio
   ninguna; los fallos de criterio (poco detalle, brazos, lo que flota o no se lee) solo los ven tus ojos y los agentes.
   Repite también `--orden`: en el borrador del 59 encontró 5 de los 29 fallos de orden y de flotar que apuntó el revisor,
   así que no sustituye a nadie.
2. Con lo que ya sabes (fundidos ROTOS, sospechas de `--comprobar` que se confirmen, los «fondo local» y los fallos de
   decorado que dejaron en sus avisos las pasadas de movimiento y decorados), apunta un fallo concreto por plano, con
   el formato del workflow:
   `{ escena, plano, nota, fallos: [...], origen: 'escena' | 'decorado', funcion, encargo: 'qué hay hoy, qué debe haber y qué se mantiene' }`.
   Si no hay ninguno, el workflow empieza por la revisión completa.
3. Lanza `paso: 'calidad'`, con `lotes` de 4–6 escenas que cubran todas, `fallos` (tu lista, si la hay) y `rondas: 3`.
   El workflow hace esto:
   - pule tus fallos, si los hay: primero, y solo, el agente de los decorados; luego uno por escena. Si el agente de decorados ve
     que un fallo está en la escena y no en el decorado, lo devuelve y pasa al agente de esa escena en la misma ronda
     (en el 12 se perdió una ronda entera por eso);
   - **una revisión completa**: revisor y escéptico en todos los planos de todos los lotes;
   - pule lo suspendido y, desde ahí, **un verificador** por lote con escenas pulidas: puntúa entero cada plano pulido y
     busca regresiones en el resto de esas escenas, pero no reabre lo que ya aprobaron revisor y escéptico. En el 12, el
     escéptico encontraba algo nuevo en planos aprobados en cada ronda (41 → 20 → 12 → 4 → 2) y la pasada no acababa;
   - las notas del revisor van en `notas`, y `errores_pagina` es solo el error que da la herramienta (en el 12, una
     nota se tomó por un error de página);
   - el verificador y los pulidores sacan la hoja completa solo de los planos que tocan (`--planos`) y una hoja ligera
     (inicio y final, `--ligera`) del resto de la escena para las regresiones;
   - devuelve corto: lo que queda, los recuentos de cada ronda y el principio de los avisos. Los resúmenes enteros
     están en el `journal.jsonl` de su «Transcript dir»: léelos con `grep` solo si un aviso pide intervenir.

   **Tu ojo, al final y con medida:** cuando el workflow acabe, mira tú 3 o 4 hojas, no más. Elige las de los planos que
   aprobaron con la nota más justa (4), los que más rondas necesitaron y uno al azar. Sácalas con `--planos` y míralas
   junto a la referencia. Si alguno no aguanta, va a `quedan`.
4. **Si quedan 1–2 planos tras una verificación, la pasada se para sola** (aprobado por el usuario el 15/12/2026, con el
   54: «es por los créditos»): devuelve `paraMi: true` y esos planos en `quedan`. Los arreglas tú (el encargo del
   verificador dice qué falla y qué se mantiene) y compruebas cada uno con `capturar.mjs` en sus instantes; si alguno no
   aguanta, se le dice al usuario. Así no se gastan un pulidor y un verificador por un plano. `pararSiQuedan: 0` lo
   desactiva; no se baja nada más del listón: la revisión completa y la primera verificación siguen enteras.
   Si devuelve `aprobado: false` sin `paraMi`, lo que queda en `quedan` se arregla tú o se le dice al usuario. Para arreglarlo tú,
   mira solo esos planos (`--planos`, o `capturar.mjs` en un instante). Nunca se entrega en
   silencio.
5. Vuelve a pasar `control-sonido.sh` (el pulido toca efectos) y haz commit.

### 9b. La cámara (desde el 59)

Con la calidad aprobada y las escenas ya quietas, sin agentes:
1. Escribe `episodios/<carpeta>/camara.py` como el del 58: por escena, una pareja `(zoom, x, y)` de principio y final por
   plano, a partir del reparto del paso 6 (`A` = quieta y entera; `B` = pegada al suelo). Con cartela, el plano 0 es `(A, A)`.
2. `node atomo/herramientas/camara/cap.mjs atomo/build/largo/<ep> atomo/build/largo/<ep>-capas` (unos 3 min) y
   `python3 atomo/herramientas/camara/comp.py atomo/build/largo/<ep>-capas episodios/<carpeta>/camara.py <SC>/cam --hoja` (15 s;
   crea antes `<SC>/cam`). Avisa del **negro sin pintar**: en el 58 había dos huecos que pasaron las tres pasadas.
3. Mira las hojas, todas: la pregunta es solo si la cámara corta a alguien, tapa algo con el año o se aleja de lo que se
   cuenta. Júntalas de dos en dos en una imagen para gastar menos.

### 10. Miniatura

`<pref>-miniatura.html`, **con la composición de las portadas nuevas** (norma desde el 60, aprobada por el usuario el
24/12/2026 tras ver las 50 rehechas; sustituye a la del 43: ni Atom a la derecha, ni diagonal, ni nombre en letras).
Es la imagen más trabajada del episodio:
- **un personaje chibi del reparto, enorme** (×6–8, media figura), con cara de lo que pasa (`sorpresa`, `enfado`…), y
  **UNA sola cosa enorme que cuenta el título**, en el otro lado, casi tan alta como el cuadro. Si el título son varios
  (un reparto, un duelo), dos o tres figuras, pero una idea;
- **el decorado real del episodio, ampliado, teñido y apagado** (`fondoZoom`), para que no compita; detrás de la cosa,
  luz (`rayos`, `halo`); un canto claro de 1 px alrededor de lo que manda (`conCanto`, `grande`) y `grado` al final;
- **ni cifras, ni años, ni «?», ni palabras**, salvo lo que está escrito de verdad en la historia y es la propia cosa
  (Wow!, CROATOAN, la cifra de Beale);
- **nada de mascotas ni objetos con cara** (regla del usuario, 09/11/2026: «está bien que aparezcan los chibi en las
  miniaturas, es la esencia del canal, pero no uvitas con ojos, cositas muy de bebés»), nada morboso, y lo que promete el
  título.

Las piezas están en `atomo/plato/escenas/mini-grande.js` (su cabecera dice qué hace cada una). Plantilla de página:
`ov-portada.html`; más ejemplos en `portadas/*.js` (`en`, `nx`, `cs`, `uf`…). Medidas del lienzo (320 × 180): a la izquierda,
`grande(…, x 4–14, y 206–212, …, 7)` con `dir: 1`; a la derecha, x 226–234, escala 6 y `dir: -1`. Con sombrero o a
escala 8, más abajo: que no se corte la cabeza. Mira que no se parezca a las últimas portadas ni a la de otro episodio
del mismo tema (la 33 y la 51 comparten gusano).

Las de los Shorts igual, con lo importante en el centro (x 110–211), porque se recortan a 1080 × 1920
(`crop=606:1080:657:0,scale=1080:1920:flags=neighbor` sobre la captura a 1920 × 1080). La prueba A/B de Studio, si se
usa, con dos versiones de este estilo (otra cosa enorme u otro personaje), no con otro estilo.

El primer borrador ya se hizo con los decorados (paso 5); aquí se termina con los decorados finales. La captura y el
escalado los hace `producir.sh`. **Mírala** a tamaño completo, a 320 × 180 y a 168 × 94 (el móvil) antes de enviarla: si a
168 no se entiende de qué va, se rehace.

### 11. Ficha de publicación

Copia `episodios/11-theranos/publicacion.md` y rellénala con la misma estructura mientras se renderiza. Deja los huecos
`{DURACION}`, `{CAPITULOS_EN}`, `{CAPITULOS_ES}` y `{AVISOS}`:
- **Capítulos:** `python3 atomo/herramientas/capitulos.py <ep> episodios/<carpeta>` da el minuto de cada acto, sacado
  del montaje (en el 11 coincide con los publicados), y su título del guion. Escribe a partir de ahí títulos cortos en
  los dos idiomas.
- **Títulos:** el tema o la persona delante, sin minutos, con la alternativa A/B. **Regla aprobada por el usuario el
  03/11/2026:** 60 caracteres como mucho (el buscador de escritorio corta ahí), lo que se reconoce (el juego, la
  película, la persona) dentro de los primeros 40 (lo que enseña el móvil) y nada de palabras vagas (everything,
  ultimate, todo, increíble…): una cifra, un nombre o una fecha en su lugar. Compruébalo con
  `python3 atomo/herramientas/titulos.py episodios/<carpeta>/publicacion.md` (mira también los de los Shorts) y no
  entregues la ficha hasta que salga «Todos los títulos cumplen».
- **El título no contradice al vídeo:** cada año, cifra y verbo del título (y de las alternativas A/B) se comprueba contra
  el guion ANTES de presentarlo para aprobar. En el 32, «Buried Since 1982» se aprobó con el guion y el vídeo dice que
  los cofres se enterraron en 1981 (1982 es el libro): hubo que avisar en la entrega.
- **Voz sintética (desde el 37; la licencia de Supertonic 3 lo exige):** las dos descripciones dicen, junto a la línea de
  «explicación independiente», «The narration is AI-generated (synthetic voices).» / «La narración está hecha con voces
  sintéticas (IA).», y los pasos para subirlo recuerdan marcar en YouTube Studio el aviso de contenido alterado o
  sintético si YouTube lo pide para voces.
- **Lo demás:** las descripciones completas en los dos idiomas con las fuentes, las etiquetas, los pasos para subirlo y lo
  que hay que revisar antes de publicar: las frases dudosas se copian de `informe.json` (campo `problemas`), con el
  minuto de cada una; no se escriben de memoria.

### 12. Producción y control

Lanza en UNA orden Bash con `run_in_background` y `timeout` 7200000 (con la cámara, más de una hora [Probable]; nunca a la
vez que la voz). En el 11, el render tardó 10–16 min y todo
junto, unos 30:

```
bash atomo/herramientas/producir.sh <ep> <carpeta> <pref>
```

`producir.sh` hace esto, y se para con un error si algo falla:
- **fundidos**: con `medir-planos.mjs --fundidos`; con uno roto no se renderiza;
- **barrido**: `render-escenas.mjs --barrer` llama a cada instante que se va a dibujar, sin capturar (unos minutos), y
  para si alguna escena da error a mitad de plano (en el 13 un error que las hojas no veían rompió el render);
- **render**: de TODO el episodio, para que no se cuele ningún fotograma ni efecto de una versión vieja de las escenas.
  Antes comprueba el disco (6 GB libres, o 2 GB si ya hay fotogramas que sobrescribir) y después que están todos los
  fotogramas. Con `--faltan` solo dibuja lo que falte: es para seguir un render que se cortó sin que nada cambiara
  entre medias;
- **cámara** (desde el 59; sin `camara.py` se para): dibujos, aviso de negro sin pintar y el vídeo a 1440p. Entonces el
  render solo barre errores y recoge los efectos, y no deja `<ep>/fotos`;
- **efectos** y **banda**;
- **sonido** (antes de nada): que `linea.json` es de la locución que pide `guion.json` (la G desde el 54; si no casan,
  para y hay que volver a locutar);
- **montar**: con cámara deja `<ep>-maestro.mp4` (máxima calidad, ~800 MB) y `<ep>.mp4`, la copia de dos pasadas que cabe en
  el chat (su límite bajó de 500 a 400 MiB el 22/12/2026); si hay carpeta del ordenador conectada, va el maestro. Monta
  con `montar-largo.sh` y comprueba que el mp4 y el mp3 son de ahora. Con la G, cada pista pasa por la
  premezcla entera y el final lineal: imprime `final lineal: linear (ganancia constante +x dB)` y deja
  `<ep>/final-en.json` y `final-es.json`. Si dice `AVISO … RESPALDO`, loudnorm no pudo ir lineal y se usó una ganancia
  fija con un limitador de pico real: mira el JSON antes de seguir. Para comprobar el sonido sin fotogramas:
  `SOLO_AUDIO=1 PYTHON=$VOZ/venv/bin/python bash atomo/herramientas/montar-largo.sh <carpeta> <salida>` (deja
  `<salida>-en.m4a` en vez del mp4);
- **miniatura**;
- **control**:
  - el sonido, con `medir-sonido.py`: −14 LUFS, el pico, la densidad de efectos en las dos pistas y la música en cada
    cartela. Ojo: las cifras de efectos se miden sobre `efectos.wav` antes del montaje; con la mezcla «B» lo que se oye
    queda 6 dB más bajo y más aún bajo la voz;
  - los subtítulos;
  - la tira de 20 fotogramas, en `atomo/build/salida/<ep>-tira.jpg`.

**Lee la salida filtrada**, no entera: `tail -45` del registro (el control y el resumen están al final) o `grep -E
"MAL|ERROR|ROTO|hecho"`. La locución, igual: `grep -E "⚠|·|total"` de su registro.

Si falla a medias, sigue desde ese paso con `--desde fundidos|render|camara|efectos|banda|montar|miniatura|control` (un nombre mal escrito es un error). **Mira la tira y la
miniatura.** Rellena los huecos de la ficha.

### 12b. Los Shorts (1 o 2 por episodio desde el 01/12/2026; antes 3, aprobado el 01/11/2026)

Con cada episodio van **1 o 2 Shorts** (regla del usuario, 01/12/2026, tras el análisis del canal: los Shorts traían unas 40 visualizaciones en 5 días y 6 suscriptores en total; solo de los temas de franquicia, y cada uno con su vídeo largo enlazado como «vídeo relacionado») sacados del vídeo ya hecho, sin dibujar escenas nuevas. **No se le piden al usuario
para aprobar** («no necesito aprobar nada, lo creas junto al vídeo aprobado»): se hacen y se entregan con él. Se hacen
aquí, con los fotogramas del render todavía en disco.

1. **Elige los tres tramos** leyendo `<ep>/subtitulos-en.srt` y `linea.json`:
   - **Short 1:** el gancho, que se corta antes de la presentación de Atom.
   - **Shorts 2 y 3:** las dos historias del cuerpo que mejor se sostengan solas. Lo mejor es un dato con remate: la regla
     y su excepción, el gag de la serie, la anécdota más rara.
   - **Duración:** cada uno entre 35 y 58 s. Puede tener uno o dos tramos pegados.
   - **Dónde cortar:** al principio y al final de una frase, nunca a mitad. Empieza unos 0,25 s antes de la voz y acaba
     unos 0,4 s después.
   - **Lo que se salta:** los primeros 1,42 s de una escena con cartela del año (la cartela tapa el plano hasta 1,4 s:
     con 1,25 s, en el 32 se colaba una décima de cartela al empezar cada tramo; la voz empieza en 1,5 s) y la frase de
     presentación de Atom.
   - **Que se entienda sin el resto:** si una frase se refiere a algo que queda fuera del corte («all of them», «that
     rule»), mete también la frase anterior o elige otro tramo. Esto ya falló en el primer Short del ep16.
   - **Nada morboso como remate.**
2. Por cada Short:
   ```
   VOZ=$(bash atomo/herramientas/preparar-voz.sh) && $VOZ/venv/bin/python atomo/herramientas/short.py atomo/build/largo/<ep> <a-b,c-d> atomo/build/salida/<ep>-short<N>
   ```
   Tarda unos 3 minutos y deja:
   - `.mp4`: 1080×1920, con la voz inglesa como pista principal y −14 LUFS;
     - **la imagen va en cuadrado** (elegido por el usuario el 12/11/2026 con una muestra del 33: «el de 56 %»): cada
       plano se recorta a 1080×1080 donde hay más movimiento (lo decide `short.py` solo) y ocupa el 56 % de la
       pantalla, no el 32 % del cuadro entero. Mira en la hoja de control que ningún plano deje fuera lo que cuenta
       (un contador, el objeto del gag); si lo deja, fíjalo a mano con `--x k=x` (k = el plano del Short que imprime
       `short.py`; -1 = el último; x de 0 a 140). El cuadrado va arriba (y 250–1330) y deja libre el 30 % de abajo para
       los subtítulos y los botones de YouTube. La columna 9:16 entera se descartó porque perdía media acción;
   - `-es.m4a`: la pista en español, con la misma duración;
   - `-en.srt` y `-es.srt`: los subtítulos con los tiempos del Short.

   La mezcla es la del episodio y se lee de `montar-largo.sh`: la «B» hasta el 53 y la G desde el 54 (con su final lineal
   sobre el Short; lo dice `linea.json`). `short.py` deja él solo el pico real del mp4 y del m4a en −2 dBTP o menos (si
   el AAC lo sube, pasa un limitador de pico real y vuelve a codificar: el short1 del 53 salió a −1,7) y **avisa si un
   corte o su fundido cae dentro de una palabra** (`AVISO: el corte de salida … cae en el fundido de «Alejandro.» (es…)`):
   con un aviso, mueve el corte y vuelve a sacarlo. **Desde el 59**, los fotogramas salen con su cámara, y solo los de
   las escenas del Short (con `atomo/build/largo/<ep>/fotos` creada):
   `python3 atomo/herramientas/camara/comp.py atomo/build/largo/<ep>-capas episodios/<carpeta>/camara.py atomo/build/largo/<ep>/fotos --fotos <id,id>`.
   Un recorte también puede moverse: `k=20>120@2.0-4.0` va de x 20 a 120 entre los segundos 2 y 4 del plano (desde el 60).
   Mira que no deje media cifra del año en el borde. Y fija TODOS los recortes con `--x`: el automático busca movimiento y la cámara lo despista (en el 58 dejaba el platillo
   fuera). Hasta el 58, si los fotogramas ya se borraron, primero:
   `node atomo/herramientas/render-escenas.mjs atomo/build/largo/<ep> --solo <ids>`.
3. **La miniatura vertical** de cada Short va en `atomo/plato/escenas/<pref>-short<N>-miniatura.html`.
   - Partes de `in-short1-miniatura.html`, con las piezas de `mini-grande.js`, y dibujas en el lienzo de siempre, pero todo lo que cuenta va en la columna
     central (x 110–210), que es lo que queda en 9:16.
   - Mismo estilo que la principal (paso 10): chibis del reparto al doble sobre el decorado, nada de mascotas ni objetos con cara.
   - No lleva texto.
   - Para capturarla y recortarla:
   ```
   node estilos/herramientas/capturar.mjs atomo/plato/escenas/<pref>-short<N>-miniatura.html 1 --salida <tmp> --formato 16:9
   ffmpeg -v error -y -i <tmp>/<pref>-short<N>-miniatura-t1.jpg -vf "crop=606:1080:657:0,scale=1080:1920:flags=neighbor" -q:v 2 atomo/build/salida/<ep>-short<N>-miniatura.jpg
   ```
4. **Control de cada Short:**
   - **Sonido:** mide con `ffmpeg -i <f> -af ebur128=peak=true -f null -`. El objetivo es −14 ±0,5 LUFS y un pico de −2 dB o
     menos, en el mp4 y en el m4a.
   - **Imagen:** saca 4 fotogramas en una sola hoja y mira que no haya ninguna cartela ni ningún plano a medias. Mira
     además el PRIMER fotograma del Short y el de justo después de cada empalme: la hoja de 4 no los enseña.
   - **Subtítulos:** la última frase de cada SRT tiene que estar entera.
5. **La ficha de cada Short** va en `publicacion.md`, en la sección «Shorts»:
   - el título EN/ES, con gancho y `#Shorts`, y que pase `titulos.py` (la regla de los 60 caracteres del paso 11);
   - una descripción EN/ES de 2–3 frases que mande al vídeo completo;
   - 4–5 hashtags.

### 13. Commit y push

Todo lo del repositorio (ver el paso 0 para la rama). `atomo/build/` no va a git.

### 14. Entrega en el chat

**Regla del usuario (18/11/2026), desde el 38:** cuando el vídeo y los Shorts están listos, se descargan en la carpeta
`proyectos/atom` del ordenador del usuario (donde están los demás capítulos) y se suben a YouTube con su Chrome, que ya
tiene la sesión del canal abierta: vídeo, pista española, subtítulos, miniatura y los 3 Shorts, con los textos de la
ficha. Solo cuando todo está publicado se sigue con el siguiente episodio. Desde una sesión en la nube hace falta que esa
carpeta esté conectada con Remote Control (`list_computer_folders` → `request_computer_folder`); si no se puede, se
entrega en el chat como siempre y se le dice al usuario qué falta, sin inventar que se subió.

1. Envía los seis archivos con SendUserFile: vídeo, pista en español, miniatura, los dos SRT y la ficha.
   Después, en otro envío por Short, los cinco archivos de cada uno de los 3 Shorts (paso 12b): mp4, m4a ES, miniatura y
   los dos SRT.
2. Pega en la respuesta, en este orden:
   1. «Tienes que verlo y escucharlo tú: yo no oigo el vídeo», en una línea;
   2. qué cambió, si es una revisión;
   3. **Medido [Seguro]:** duración; LUFS y pico de las dos pistas; efectos (porcentaje del tiempo y dB bajo la voz);
      la peor caída de la música en una cartela; subtítulos (cuántos y cuántos fuera de norma). Todo sale de `producir.sh`;
   4. disco: qué se borró, si se borró algo;
   5. los títulos con el A/B;
   6. las descripciones completas en inglés y en español, con capítulos y fuentes;
   7. las etiquetas;
   8. los pasos para subirlo;
   9. lo que hay que revisar antes de publicar;
   10. **los 3 Shorts**:
       - de cada uno, la duración, qué cuenta, los LUFS de las dos pistas, el título y la descripción EN/ES;
       - una sola vez, los pasos para subirlos:
         1. Sube el mp4 con el título en inglés.
         2. En «Vídeo relacionado», elige el episodio completo.
         3. En Idiomas, añade el español: el m4a como pista de audio, y el título y la descripción.
         4. En Subtítulos, elige «Subir archivo → Con tiempos» y sube los dos SRT.
         5. La miniatura se pone desde la app del móvil, con el lápiz y luego «Miniatura → Subir».
   11. las horas reales frente a las del presupuesto;
   12. el resumen de la evaluación del paso 15.

### 15. Evaluación de lo aprendido (obligatoria, en cada episodio)

Al entregar, evalúa el proceso para que el siguiente sea mejor **sin sacrificar nada**: calidad, detalle, animación,
sonido y las tres pasadas se quedan como están; lo que se mejora es cómo se llega a ellos. Sigue
«Cómo se evalúa» de `episodios/APRENDIZAJES.md`:
1. las cifras (horas, tokens por fase, suspensos y rondas de la calidad, el control final) y los fallos por tipo con
   `python3 atomo/herramientas/aprendizaje.py <journal.jsonl del workflow de calidad>`, frente al episodio anterior;
2. lo que se rompió o se repitió, con su causa;
3. cada aprendizaje clasificado: los arreglos de herramienta se aplican (comprobando que los episodios anteriores salen
   idénticos); los cambios de proceso se proponen al usuario con la cifra que los justifica; lo que toca el canon solo se
   propone;
4. la entrada del episodio en `APRENDIZAJES.md`, con su «Pendiente para el próximo», y commit;
5. en la entrega, un resumen corto para el usuario: cifras frente al anterior, lo arreglado y lo propuesto.

Ve apuntando las cifras durante el episodio (los tokens de cada workflow llegan en su notificación): al final no se
pueden recuperar todas.

## Gastar pocos tokens sin bajar el nivel (aprobado por el usuario el 27/10/2026)

- **Los agentes leen `episodios/NIVEL-RESUMEN.md`**, una página, y no `ESTANDAR.md`, las guías ni `th-comun.js` enteros. Como
  modelo de código se les nombran 2–3 funciones o escenas concretas, que leen con `grep -n` y `sed -n`. Las dos imágenes de
  referencia sí las miran siempre.
- **Respuestas cortas:** fallos, posiciones de las que dependen y rutas de las hojas. Sin notas largas (en el 12 llegaban
  a 40.000 caracteres).
- **Imágenes:** las hojas de revisión a 640 × 360. La captura a 1920 × 1080 solo para un detalle concreto.
- **Verificación de datos:** 3 agentes (paso 2.3).
- **Aprobado el 28/10/2026, para el 13** (en el 12 se fueron unos 35 M de tokens en subagentes, 15 M de ellos en la
  calidad):
  - las hojas de todo el episodio no se miran en tu conversación: la revisión completa la hace el workflow y tú miras
    3–4 hojas al final (paso 9);
  - el verificador y los pulidores, con hojas solo de sus planos (`--planos`) y ligeras para el resto (`--ligera`);
  - los agentes juntan en un turno las órdenes y lecturas que no dependen unas de otras y no vuelven a abrir una imagen
    que ya miraron (cada turno reenvía todo lo leído);
  - el workflow de calidad devuelve corto, con el detalle en su `journal.jsonl`;
  - los registros largos (`producir.sh`, la locución) se leen filtrados;
  - lo que no se toca: las referencias en cada agente, la revisión completa con revisor y escéptico, las hojas a 640 px
    por fotograma y el modelo de los agentes.
  - Al entregar el 13, compara los tokens de cada fase con los del 12 (los da el resultado de cada workflow) y díselo
    al usuario con cifras.
- **Probado en el 13 y aprobado por el usuario el 28/10/2026** («quedó perfecto»; 13,6 M de tokens frente a 35 M):
  - borrador de escenas con el movimiento dentro (paso 6), y la pasada de movimiento solo para lo que no aguante;
  - pasada de decorados con la lista de fallos concretos de cada decorado;
  - la pasada de calidad sigue entera (revisor y escéptico en todos los planos una vez, pulido y verificador hasta que
    no quede nada): es la red;
  - y, con lo aprendido en el 13: el autorrevisor en el borrador con los fallos que más suspendieron, el registro común
    de encuadres, el brazo canónico (`T.brazo`, y `T.mano` con `sinManga`), el barrido de errores antes del render y en
    los agentes, el control del sonido en los pasos 6 y 9 (`control-sonido.sh`), los encuadres nuevos probados con un
    personaje y cuatro recetas de ambiente (`publico`, `maquina`, `coche`, `viento`).
- **Aprobado el 28/10/2026** (lo aprendido en el 12): los siete fallos en `NIVEL-RESUMEN.md` desde el primer borrador;
  el verificador en lugar del escéptico desde la segunda revisión; los fallos que vuelven solos a su escena; la miniatura
  con los decorados; el presupuesto de efectos; 10 GB libres al empezar; el integrador que coge las auxiliares cambiadas;
  el diccionario de pronunciación. Si el 13 sale por debajo del 12 en algo, se vuelve atrás y se le dice al usuario.

## Presupuesto de horas

Son horas de reloj de la sesión, calibradas con el 11 (26 escenas, 107 planos, ~50 decorados). Van siempre con
[Probable].

| Bloque | Horas |
|---|---|
| Tema y guion | 1–2 h, más las rondas del usuario |
| Voz | 1,5–2,5 h, en segundo plano (el 58 a 44,1 kHz pasó de 2 h con otro trabajo a la vez) |
| Reparto, decorados y escenas, primer borrador (con el movimiento) | ~1,5 h |
| Pasada de movimiento (solo lo que no aguante) | ~15–30 min |
| Pasada de decorados (fallos concretos) e integración | ~1 h |
| Calidad: tu revisión, revisor y escéptico una vez, pulido y verificador | 3–4 h (el 12, con el método anterior: ~6 h) |
| La cámara: `camara.py`, hojas y retoques (desde el 59) | ~30 min |
| Producción y control (con cámara y copia para el chat) | ~1,5 h |
| Miniatura, ficha y entrega | ~1 h |
| Los 3 Shorts (tramos, short.py, miniaturas verticales y fichas) | ~45 min |
| **Total** | **unas 10–12 h** con los Shorts (el 12 real: ~15 h; el 13, ~6,5 h desde el guion) |

## Trampas conocidas

- **Esperar a un proceso:**
  - Todo lo largo se lanza en UNA orden Bash con `run_in_background` y `timeout`, y se espera al aviso.
  - Nunca `nohup … &` con un bucle de `pgrep -f`: el bucle se encuentra a sí mismo y no acaba (en el 11 se perdieron
    70 min).
  - Ni `pkill -f` (mata su propia shell) ni `sleep N; …` (el arnés lo bloquea).
- **Una interrupción del usuario mata los workflows en marcha, sin aviso.**
  - Al lanzar cada workflow, apunta su «Transcript dir» (lo da el resultado de la herramienta Workflow: ahí están su
    `journal.jsonl` y los `agent-*.jsonl`). Después de cualquier interrupción, mira
    `ls -la --time-style=+%H:%M <Transcript dir>/agent-*.jsonl; date +%H:%M`.
    Si no crecen desde hace más de 10 min, han muerto.
  - Nunca le digas al usuario que «siguen» sin comprobarlo (en el 11 costó 3 h).
  - Relánzalos con `resumeFromRunId`. Solo funciona en la misma sesión y con la ejecución anterior parada: lo terminado
    sale de la caché. Tras un reinicio, o desde otra sesión, relanza solo los grupos que faltan; sus copias `_tmp_`
    siguen ahí y los agentes parten de ellas.
- **El disco lleno falla sin avisar.** La voz da «LibsndfileError: System error», node muere sin mensaje y una cadena con
  `;` termina con 0. Por eso `producir.sh` encadena con `set -e` y comprueba los fotogramas y las fechas. Para borrar:
  - solo lo que se puede regenerar (cachés de pip y npm, modelos que no usa el canon, tus capturas viejas). **Nunca**
    `~/.cache/ask-atom/voz` ni lo que enlace a ella: mira con `ls -la` y `readlink` antes de borrar una carpeta que
    «parece vieja» (en el 12 se borró el entorno de voz así);
  - con rutas literales, una carpeta por orden, sin comodines ni variables;
  - si el control de seguridad bloquea algo, no lo esquives: pregunta.
- **Un contenedor nuevo empieza vacío:** `build/`, el entorno de voz y `node_modules` no están en git. Repite el paso 0.
  Lo de la sesión anterior solo existe si se subió.
- **`R.rect` con x1 < x0 no pinta nada,** y no avisa.
- **Los fundidos entre planos:**
  - un decorado que deja de pintar un trozo, o que cambia de búfer con `R.usar()` a secas, deja negro o restos en el
    fundido;
  - la hoja de revisión no los ve: los comprueba `medir-planos.mjs --fundidos` (y `producir.sh` antes de renderizar);
  - los kits tienen `R.buf` vivo desde `bf5a41a`: antes, todo lo que se pintaba con `R.buf` caía fuera del fundido.
- **Manos grandes y primeros planos rompen el canon.** Usa la mano de 14 px y los insertos de objetos.
- **La música no se toca sin preguntar.** `banda.cjs` ya hace música continua. La banda de cada episodio (tono, modo,
  tempo, motivo y ánimos) se decide con el guion y la aprueba el usuario con su muestra; después no se cambia por tu
  cuenta. Si algo suena raro, se mide con `medir-sonido.py` y se pregunta. Sin «banda» en `escenas.json`, `banda.cjs`
  usa La menor y el motivo del 10–12 (ya no bit a bit: desde el 29/10/2026 los niveles van por LUFS).
- **Si el usuario pregunta «¿por qué…?», respóndele** y no toques nada. En el 11 se deshizo `banda.cjs` sin que nadie lo
  pidiera y tuvo que repetir la pregunta.
- **Un vídeo ya subido a YouTube no se vuelve a renderizar entero.** El arreglo se ajusta a lo publicado: por ejemplo,
  solo una pista en español nueva, con sus tiempos.
- **Todo arreglo de sonido va a las dos pistas,** y se mide en las dos.
- **Cuando el usuario se queja de cómo suena algo, no se ajusta a ciegas.** Tú no oyes el vídeo: con el 16 hubo dos
  intentos medidos «dentro de lo normal» que le seguían molestando. Lo que funcionó fue mandarle 3–4 muestras cortas del
  mismo tramo (un minuto y medio), de menos a más cambio, con una tabla de qué cambia en cada una, y que elija de oído.
  La elegida pasa a canon (en `ESTANDAR.md` y aquí).
- **El canal:** el lema es «The things you've always wondered about» / «Eso que siempre te has preguntado»; la
  descripción, en `canal/descripcion.md` (preguntas de ejemplo sacadas de vídeos ya hechos); el banner, con
  `node atomo/herramientas/canal.mjs 0.3 --solo banner`; la marca de agua, `canal/marca-de-agua.png` (el avatar en
  círculo, 300×300 transparente; no un dibujo de tres órbitas cruzadas, que se confunde con el logo de React).
