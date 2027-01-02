# Canal nuevo: lo que ha decidido el usuario (28/12/2026)

**El orden de trabajo y las puertas entre pasos están en `PROTOCOLO.md`: se lee antes de empezar o retomar cualquier vídeo.**

1. **Se llama «Que No Entren»** (elegido el 29/12/2026; marca en `marca/`). Canal APARTE de ASK Atom, «con este tipo de historia y narración» (la referencia es Saw: `episodios/estadisticas/2026-12-28-canal-saw/resumen.md`).
2. Arte: «Noche y diario». Cada día abre con una página del diario en tinta y sigue en «Noche». Escala fija: `prueba-bunker/LEEME.md`.
3. Un solo protagonista por historia; en la primera, «el personaje que sea el capitán».
4. **Aprobado producir la historia 1 entera** (28/12/2026): «Sigue el patrón de narración e historia del canal que analizamos? Si sí, haz el
   vídeo completo con voz principal español y siguiendo los estándares de audio y subtítulos.. hazlo al terminar el 63».
   - Voz principal en español (ZONOS3 `Rodrigo_es_M_1`, la de la prueba); el inglés, de pista extra.
   - Audio: los estándares de ASK Atom (−14 LUFS, mezcla «G», la de ASK Atom desde el 54, música apartada por la voz, efectos sincronizados).
   - La voz no cambia: el guion lleva `'misma_voz': True` (el locutor rehace la toma que acaba con otra voz) y toda locución pasa `atomo/herramientas/control-voz.sh` antes de montar (el usuario oyó dos cambios en el búnker, 29/12/2026).
   - Subtítulos: SRT en español y en inglés, con la norma de siempre.
   - La voz no se vuelve aguda por ratos (el usuario, 30/12/2026: «eso no debería pasar más») **ni lleva retoques** (31/12/2026: en el cine oyó «esperando… ando» y cambios de tono, y preguntó «¿Cómo hace Atom? Sus audios no fallan»). Atom locuta cada párrafo entero y no lo toca; el cine se retocó dos veces (bajar el tono y pegar frases de otras tomas), y de ahí salieron los dos fallos. Desde entonces el guion lleva `'tono_parejo': {'es': 121, 'en': 126}` (los Hz de la voz): `locutar_frases.py` mide cada toma con `medir-toma.py` (oraciones que se disparan, saltos con la de al lado, sílabas de más o comidas, finales cortados, afirmaciones que acaban subiendo como preguntas, frases planas y palabras mal pronunciadas; el usuario, 31/12/2026: «controla entonación, pronunciación, etc. también») y, si falla, **vuelve a decir el párrafo entero**. `producir.py audio` ya no nivela ni pega nada. Antes de entregar: `control-letra.sh` en los dos idiomas y la escucha de Gemini, en el Chrome del usuario, por trozos.
   - **No se empieza hasta entregar el episodio 63.**

5. **El patrón manda en todas las historias** (28/12/2026: «Siempre basándonos en el estilo del que tiene éxito en el canal»). La vara
   es el vídeo del espectacular (1,1 M). Antes de enseñar un guion se repasa contra la tabla de abajo y contra sus tres momentos más
   fuertes: la paradoja (lo que te salva es lo que te falta), alguien lejos que contesta, y el sacrificio seguido de un revés.
   Se evitan sus tres más flojos: tramos sin peligro. El ritmo de la prosa, en cambio, es el nuestro (punto 6).
   En pantalla caben tres etiquetas si la tercera es MUERTOS, como en la referencia; suben y bajan, y nada más.

6. **La prosa del búnker se queda** (29/12/2026: «Le gustó la forma de narrar del primero a Novak, así que mantenlo»): segunda persona,
   presente, oraciones largas que encadenan causa y efecto, humor seco, un momento por párrafo (de 60 a 115 palabras). Vale para todas
   las historias. La prueba de frases cortas del 28/12/2026 (`historias/ritmo-corto/`, y la v2 del guion 2 en el commit `8c95107`) queda descartada.

**Antes de proponer un tema y antes de escribir un guion** (29/12/2026, tras descartar la presa: «esa historia ya es una película»; «leí el guion y no entiendo»):
- se busca si ya existe una película, serie o libro con la misma idea, y se le dice al usuario cuál es la más parecida;
- se le manda la historia en unas diez líneas, y el guion entero se escribe cuando la ha entendido y le gusta;
- una sola regla, dicha en una frase en el primer minuto; una o dos cuentas en pantalla; sin explicaciones técnicas; un final que se entiende a la primera. En el chat, los vídeos se llaman por su tema (zombis, extraterrestres), no por el sitio.
- **El arranque tampoco cuenta el giro** (el usuario, 30/12/2026, sobre el búnker 2: «dices todo al inicio»): ni la voz ni las imágenes de los primeros segundos. El gancho plantea la pregunta (qué pasa, qué falta, qué norma hay) y la norma se dice sin explicar por qué. Antes de grabar, se compara el gancho con el capítulo donde se descubre el giro: si lo adelanta, se reescribe.
- **Lo que dicen las cifras** está en `ESTADISTICAS.md`: se lee antes de proponer tema, título o miniatura.
- **Miniaturas dibujadas aquí, de cerca** (el usuario, 31/12/2026: «con plano cerca, con algo que muestre de qué va más el título, pero hecho aquí con el mismo estilo del dibujo»; las de Gemini «se veían lejos y muy IA»). Nada de Gemini. Una función por vídeo en `miniaturas/dib.js`; `bash miniaturas/dib.sh <carpeta>` pinta español e inglés. La cara del protagonista, enorme y con la boca abierta de miedo (de un tercio a media imagen), y pegada a ella LA cosa del título, igual de grande (el puño que rompe el muro, la mordida, los aliens encima); cálido el lado del protagonista y azul el de la amenaza. Plazo en blanco y banda de color con de qué va, sin tapar caras; abajo a la derecha nada (la duración). Se mira a 168×94. **Nunca un plano general** (el usuario, 01/01/2027: «que no sea como el error de hace unos días, plano muy grande y no se ve nada»): como mucho tres cosas, todas grandes. **Ni el título ni la portada llevan palabras que suenen infantiles** (el usuario, 01/01/2027: «la palabra peluche se escucha infantil»): en el 07, «atrapado» y «disfraz», no «peluche». Tampoco el dibujo: **un muñeco de cara entera se ve infantil aunque lleve colmillos** («la imagen que elegiste se ve infantil», mismo día); manda la cara humana asustada, y del muñeco solo el trozo que amenaza, a oscuras (`peluches3`). Una continuación lleva «PARTE 2» en amarillo y «(Parte 2)» en el título. Sin spoiler.

## El patrón de la referencia y qué hacemos con cada cosa

| Referencia (Saw, 40:39, 1,1 M) | Aquí |
|---|---|
| «Tú», en presente; el pasado, solo en recuerdos cortos | Igual |
| Frases cortas | No: oraciones largas, como el búnker (punto 6) |
| El desastre llega en el primer minuto | Igual: «Día 1: La sirena» |
| 16 capítulos «Día N: título», cada uno con problema, arreglo y gancho al final | Igual |
| Una regla que manda en todo (los muertos temen al agua) | La regla del siete: siete veces más tiempo, diez veces menos peligro |
| Recursos que bajan en pantalla | Nota del día y dos etiquetas: AGUA y LATAS. Nada más |
| Fichas de papel con cinta para explicar | Páginas del diario |
| Unos 14 sitios; 7 llevan casi todo el vídeo | Igual: pocos decorados, con objetos que se acumulan y luz que cambia |
| 35 planos en el primer minuto, 24 en el minuto 20 | Objetivo: 25–30 en el primero y 15–20 después |
| Objetos y frases que vuelven | Igual |
| Alguien a quien no quieres perder | El vecino |
| Final con una amenaza nueva sin resolver | Igual: tres golpes, esta vez desde abajo |
| Portada: texto grande con plazo, cara asustada, refugio cálido en corte | Igual; el texto en portada aquí sí vale. **Sin spoiler** (el usuario, 30/12/2026: «que las miniaturas no hagan spoiler»): enseña la pregunta, nunca la respuesta; en una segunda parte, solo lo que ya se sabe al acabar la primera |

## Cifras de producción del búnker (28/12/2026), para presupuestar el siguiente

- 39:31, 56.914 fotogramas a 2560×1440 y 24 fps, 990 planos, 1.889 efectos, 69 golpes de pared.
- Render con 4 procesos: 79 min. Música: 9 min. Mezcla de las dos pistas: 14 min.
- El maestro pesa 2,9 GB y el chat admite 400 MB: la copia va en HEVC (x265 medium, dos pasadas, 1.180 kb/s, `hvc1`,
  `hqdn3d=1.5:1.5:4:4`). Conserva las líneas y los 1440p; pierde el grano. AV1 queda algo mejor, pero no se ve en
  muchos iPhone y Mac.
- Disco: hacen falta unos 8 GB libres antes de renderizar.
- Los revisores buscan siempre pistas adelantadas: en este, el vecino asomaba en cinco planos antes de tiempo.

## Cifras de producción de los zombis (29/12/2026)

- 42:28, 61.151 fotogramas a 2560×1440 y 24 fps, 1.069 planos, 1.768 efectos.
- Render con 4 procesos: 109 min. Maestro: 3,8 GB.
- Copia para el chat con `motor/comprimir.py` (HEVC por trozos, calidad constante): CRF 33,2 → 1.069 kb/s, 403 MB y
  1 h 40 min. Las dos pasadas sobre el maestro entero iban a tardar unas 4 h. El límite del chat son 419 MB.

## Descripciones (el usuario, 29/12/2026, desde el hotel)

- No llevan la línea «La narración está hecha con voces sintéticas (IA). Guion, dibujos y animación propios.» ni su
  versión inglesa («The narration is AI-generated…»).
- Ojo: la licencia de Supertonic 3 (la voz inglesa; OpenRAIL-M, anexo A, e) pide avisar de que el contenido está
  generado por máquina, sin decir dónde. En la entrega se recuerda marcar «contenido alterado o sintético» en YouTube
  Studio; la descripción del canal (`marca/LEEME.md`) conserva el aviso.

## Cifras de producción del hotel, los extraterrestres (29/12/2026)
- 46:46 de vídeo, 67.332 fotogramas, 1.280 planos, 2.801 efectos.
- Render con 4 procesos: 110 min. Maestro: 4,05 GB. Música: 9,5 min. Mezcla de las dos pistas: 16 min.
- Copia para el chat con `motor/comprimir.py`: CRF 33,6 → 940 kb/s, 398,6 MB. Con agentes trabajando a la vez.
- Las dos pistas, a −14,0 LUFS; picos de −2,6 dB (es) y −2,8 dB (en).
- El plano final se sostiene hasta el final con `m.FIN`, nunca con una hora escrita a mano: con los tiempos reales, el vídeo acababa 5 s en negro.

- **Protagonistas jóvenes** (el usuario, 30/12/2026, al rechazar a una proyeccionista de 62 años y a un jubilado de 68: «no me gusta, pon personajes jovenes»): de 18 a 25 años, y la historia se piensa para esa edad, no solo se cambia el número.
- **La esencia no se toca** (el usuario, 30/12/2026, al rechazar un cine que adivina el futuro y un supermercado que cobra recuerdos: «quiero que no pierdan la escencia de lo que hacemos en este canal...lo que funciona»). Antes de enseñar una historia tiene que tener las siete cosas: un desastre claro fuera; un sitio conocido convertido en refugio; una norma física que se dice en una frase; algo que se acaba, contado en pantalla; problemas prácticos y arreglos con lo que hay a mano; alguien lejos que tiene lo que te falta; y una amenaza nueva al final. Nada de recuerdos ni romance como motor. Lo imposible vale si es la norma y da miedo (el usuario, 30/12/2026, sobre el cine que proyecta el día siguiente: «hay que hacerlo mas "terror"»).
- **Nada de zombis en las siguientes** (el usuario, 30/12/2026: «no quiero zombies, hay que ser originales»): la amenaza se inventa y no se parece a las de los otros canales.
- **Dos Shorts por vídeo** (el usuario, 30/12/2026: «hay que hacer 2 shorts por cada video»): se hacen con el vídeo y se entregan con él, sin pedir aprobación; los anteriores también. Enlazan al vídeo entero y no cuentan el giro.
