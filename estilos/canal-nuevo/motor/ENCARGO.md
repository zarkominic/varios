# Encargo: montar un capítulo del búnker

Escribes `../01-bunker/caps/capNN.js` (solo tus capítulos; ningún otro archivo; nada de commits). El vídeo dura 43 minutos y se ve entero en una pantalla grande: cada plano tiene que aguantar solo.

## Antes de escribir
1. Lee entero `GUIA.md` y `FUNCIONES.md`. Mira con Read `ejemplos/muestra.jpg`, `ejemplos/mundo.jpg`, `ejemplos/figuras.jpg` y `ejemplos/cap01.jpg` (el nivel que se pide).
2. Lee `../01-bunker/caps/cap01.js` y `cap03.js` como modelo, y `ESTADO` en `base.js`.
3. Lee tu capítulo, el anterior y el siguiente en `../historias/01-bunker-guion.md`. El texto de la voz es ese, palabra por palabra: `en(p,'…')` busca ahí.

## Cómo se monta
- Primero haz la lista de planos (qué se ve en cada frase) y repasa: ¿se entendería la historia sin sonido?, ¿alterna general, medio y detalle?, ¿hay dos encuadres iguales seguidos?, ¿qué se mueve?
- **15–20 planos por minuto**, ninguno de más de 5,2 s ni de menos de 0,9 s (salvo golpes de montaje). La cara del capitán, cada 3 o 4 planos: su reacción es la mitad del chiste.
- Lo que la voz nombra, se ve justo en esa palabra. Los golpes en la pared, con su sonido y sus `ondas` en el mismo instante, y con un plano propio.
- La cámara se acerca despacio en lo tenso, se queda casi quieta en el chiste y se abre en la soledad. Los generales enseñan cuánto pesa la tierra encima.
- El chiste va seco: él hace algo muy serio en una situación ridícula. Nunca muecas de payaso.
- Todo lo que cambia en la historia (latas, rayas, agua, túnel, ropa, suciedad) se mantiene desde ese plano hasta el final del capítulo.
- Ayudas propias, dentro de la función `capitulo` o con el prefijo `cNN_` si son globales.
- Si te falta un dibujo que no está en `FUNCIONES.md`, dibújalo tú en tu capítulo con el Pintor, al mismo nivel. Si algo del motor te estorba o tiene un fallo, no lo toques: apúntalo en la respuesta.

## Comprobar (obligatorio; no entregues sin esto)
1. `node vista.mjs --planos x NN` → sin AVISO, sin planos largos ni «corto».
2. `node vista.mjs --barrer x NN` → sin errores (salvo «is not defined» de funciones que aún no existan).
3. `node vista.mjs --hoja <carpeta de fotos>/capNN NN 0-99 2` y **mira todas las hojas** con Read. Repásalas como si fueras quien va a suspenderlas:
   - ¿manos que no tocan lo que agarran?, ¿pies en el aire o metidos en el suelo?, ¿el brazo cruza la cara?, ¿alguien delante de lo que hay que ver?;
   - ¿la cabeza cortada sin querer?, ¿lo importante fuera del cuadro o en una esquina?, ¿demasiado oscuro para verse en un móvil?;
   - ¿lo que se ve es lo que dice la voz en ese segundo?, ¿la continuidad (ropa, latas, rayas, luz) cuadra?;
   - ¿el texto del diario se sale o se pisa?, ¿algún plano se parece demasiado al de al lado?
   Arregla y vuelve a mirar solo los planos tocados (`--hoja … 12-15 2`), hasta que no quede nada.
4. Junta en un turno las órdenes que no dependen unas de otras y no abras dos veces la misma imagen. `--ver` solo para un detalle.

## Qué devuelves
Solo: por capítulo, planos y duración; qué funciones faltaban por existir y en qué planos; fallos del motor que hayas visto; planos de los que no estás seguro. Sin notas largas.
