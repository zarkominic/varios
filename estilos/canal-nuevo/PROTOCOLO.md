# Protocolo: de la idea al vídeo publicado (31/12/2026)

Pedido por el usuario: «Debemos establecer un protocolo de elaboración del video y audio». Las reglas de estilo están en `NORMAS.md`;
aquí va el orden y qué tiene que estar cumplido para pasar de un paso al siguiente. **No se empieza un paso sin cerrar el anterior**, y
un vídeo no entra en el paso 3 mientras otro tenga la voz abierta («esperemos a terminar audios»).

| Paso | Qué se hace | Se cierra cuando | Quién lo cierra |
|---|---|---|---|
| 1 · Idea | Se buscan obras parecidas; la historia en ~10 líneas; los personajes, dibujados y enviados | Le gustan la historia y los personajes | El usuario |
| 2 · Guion | Español entero, pegado en el chat. Se relee buscando contradicciones: quién sabe qué, quién está dónde, las cuentas de pantalla y que el gancho no destripe | Lo aprueba | El usuario |
| 3 · Voz | Ver abajo | `cerrar-voz.py --cerrar` | Los controles, Gemini y **el usuario, que oye la voz sola** |
| 4 · Dibujo | Capítulos sobre los tiempos reales de la voz. Revisión de todos los planos por agentes: objetos y personas iguales de un plano a otro, lo que se dice se ve, nada adelanta un giro | `producir.py … comprobar` sin avisos sin explicar y ningún fallo abierto | Yo |
| 5 · Montaje | **Antes del render, `motor/aclarar.py <historia> <caps>`** (los planos con luz media por debajo de 62 no se ven en un móvil; el cine va a 90–100). Efectos, música, mezcla «G», render | −14 LUFS y pico ≤ −2 dB en las dos pistas; fotogramas contados; el último plano llega al final | Yo |
| 6 · Escucha y vista final | El vídeo MONTADO, entero. Audio: Gemini, en trozos de 2 minutos, en los dos idiomas. Imagen: hoja de control de cada capítulo | Cada aviso, comprobado aquí y arreglado o descartado con su motivo | Yo |
| 7 · Entrega | Vídeo, pista inglesa, SRT, miniatura (también a 168×94), títulos, descripciones y 2 Shorts, todo en el chat | El usuario lo ve y lo oye | El usuario |
| 8 · Publicar | **Lo hago yo entero** (norma del usuario, 01/01/2027; ver «Paso 8»). **Después el audio principal ya no se puede cambiar**, solo subir otro vídeo | Enlace, idiomas, pistas, subtítulos, miniaturas y Shorts comprobados en la página pública | El usuario, al aprobar la voz y pedir el vídeo |

## Paso 3: la voz

1. **Antes de grabar:** los nombres propios se prueban en los dos idiomas. Y con la pista hecha, `control-nombres.py` los mira uno por uno
   (peluches: «Iris» sonaba «Airis» casi siempre; se escribe «Íris»). Se marcan los diálogos de frases muy cortas, que es donde más falla el inglés.
2. **Grabar:** párrafo entero de una vez. `control-agudos.py` rechaza la toma si la voz se vuelve aguda de golpe, aunque sea medio segundo (cine, 30:14, lo oyó el usuario ya publicado el 01/01/2027), y `medir-toma.py` mide el resto (tono, volumen, entonación, pronunciación, sílabas de más o comidas y
   finales cortados). Si falla, se repite el párrafo ENTERO. **Prohibido** pegar frases de otra toma, corregir el tono, estirar o acelerar.
   **Como mucho 6 tomas** (`TOMAS`): en el cine, de 46 párrafos que no salieron en 6 tomas solo 7 salieron con las 10 siguientes, y en eso se
   fue el 42 % del tiempo. El listón es el mismo; lo que no sale en 6 se reescribe, mientras se sigue grabando lo demás.
   **Por qué la voz de Atom sale a la primera y la del cine no (medido el 31/12/2026):** con el mismo control, la voz de Atom (60 y 63) pasa en más
   de 8 de cada 10 tomas y la del cine en unas 2. Es el guion: Atom lleva 30 palabras por oración y casi ninguna de 5 o menos; el búnker 1, 18,5 y
   un 8 %; el cine, 12 y un 24 %, con diálogo en el 45 % de los párrafos. El guion se mide antes de darlo a aprobar.
   **Antes de grabar** se repasa el guion y se cambian las frases que casi nunca salen: diálogos sueltos de menos de cinco palabras al final del
   párrafo («No salía.», «Who told her?»), preguntas cortas sueltas, y la misma palabra repetida en frases seguidas («se enfada, y cuanto más se enfada»).
   **Tampoco la misma coletilla dos veces en un párrafo** (peluches, 01/01/2027): con «y a los cinco minutos el Cazador…» repetido, la voz saltó de la
   primera a la segunda y se comió la frase de en medio en las seis tomas. El control lo contaba como una sola palabra mal oída; ahora pesa por palabras.
   También fallan los encuentros de vocales («al lado», «de los de los», «Gael» al empezar, «estornuda alguien»): se escribe de otra manera.
   **Para oír un idioma solo:** `locutar_frases.py … --adelantar es` deja la pista en `<build>/solo-es/` con las palabras del guion, lista para los
   tres controles (`control-letra.sh`, `control-voz.sh`, `control-cortes.py`) y para mandársela al usuario.
3. **Si ninguna toma sale limpia:** se cambia el texto (unir frases cortas, otra palabra) sin cambiar lo que cuenta, y se graba otra vez. Si aun
   así falla, se queda la menos mala y se dice en la entrega el minuto y qué se oye.
4. **Colocar:** `tiempos.py`. Solo mueve silencios.
5. **Controlar la pista entera:** `cerrar-voz.py <build>` (letra, misma voz, cortes y agudos, en los dos idiomas). Un corte en seco que salga aquí se busca primero en `tiempos.py` (en los peluches cortaba él la última sílaba, la grabación estaba entera).
   Cada «FALTA» se oye con `oye.py <build> <es|en> <segundo>`: el juez de letra se salta los números al final de frase.
6. **Oír:** Gemini escucha la voz sola, por trozos y sin decirle dónde sospechamos. Cada cosa que diga se comprueba aquí: no se arregla nada solo
   porque lo diga Gemini, ni se da nada por bueno solo porque Gemini no lo oiga.
7. **El usuario la oye** (31/12/2026, «Ok»): se le manda la voz sola en el chat, un audio por idioma, con los minutos dudosos apuntados, y se espera
   su respuesta. No se monta antes.
8. **Cerrar:** `cerrar-voz.py <build> --cerrar «qué se hizo con cada aviso»`. Sin eso, `producir.py` no monta, ni mezcla, ni renderiza. Si la voz
   cambia después, se vuelve a abrir sola.

## Paso 8: llevarlo al Mac y publicarlo (canónico desde el 01/01/2027)

Palabras del usuario: «Cuando termines el video y los shorts haz canónico pasarlos por git y subirlos tú, con todo, miniaturas, subtítulos,
audio inglés, etc. El audio en inglés puede ser luego de publicado.»

1. **Pasarlo por GitHub, siempre cifrado** (el repositorio es público): `openssl enc -aes-256-cbc -pbkdf2`, en trozos, en una rama temporal;
   se baja y se descifra en el Mac, se compara la suma de cada archivo y se borra la rama (desde el Mac; aquí el borrado está cerrado).
2. **Subirlo con su Chrome**, en una ventana propia: vídeo y 2 Shorts con título, descripción, miniatura, subtítulos en español e inglés,
   título y descripción en inglés, y cada Short enlazado al vídeo entero. La pregunta de IA se deja sin contestar.
3. **Público directamente**, cuando pasa la revisión del paso 6. El audio en inglés se añade después de publicar si no está listo.
4. **Si sustituye a uno ya subido:** primero se publica y se comprueba el nuevo. Borrar el viejo se pregunta cada vez (no se puede deshacer).
   Las herramientas: `motor/subir/pasar.py` (aquí) y, en el Mac, `baja.py` y `todo.py <video> privado | publico | subtitulos | audio`. Los
   subtítulos solo se pueden poner con la pantalla del Mac abierta. Cada orden nueva en el Mac pide un permiso al usuario: pocas y largas.
5. Se apuntan los enlaces en `shorts/PUBLICADOS.md` y en la ficha, y se le mandan en el chat.

## Para qué sirve Gemini y para qué no

- **Sí:** segundo oído en los pasos 3 y 6, y mirar por dentro vídeos de otros canales.
- **Cómo:** `motor/gemini/revisa.py`, en el Mac, con la pantalla abierta. Solo en conversaciones nuevas creadas por el guion: la lista de
  conversaciones del usuario es privada y no se abre ni se lee nunca.
- **No:** miniaturas («se veían lejos y muy IA»), ni juez único. Lo probado el 31/12/2026 son dos trozos de un minuto del cine: en uno encontró el
  «ando» sin avisarle, pero también oyó «No hay Marta» donde dice «Noa y Marta»; el otro lo dio por limpio. No está probado con palabras cortadas
  ni con cambios de tono, y sus minutos se desvían unos segundos.

## Cuando el usuario oye o ve un fallo que los controles no vieron

1. Se busca el sitio exacto y la causa. 2. Se crea o se afina un control que lo detecte, y se prueba **con ese mismo fallo**. 3. Se pasa a los vídeos
aún sin publicar. 4. Se apunta aquí o en `NORMAS.md`. No vale arreglar solo ese punto.
