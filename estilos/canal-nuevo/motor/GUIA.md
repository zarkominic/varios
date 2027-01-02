# Motor del canal nuevo «Noche y diario» · guía para dibujar y montar

Estilo fijo (aprobado por el usuario): **línea negra gorda, color plano con una sombra dura abajo a la derecha, luz cálida que se
apaga en azul noche**; y las páginas del **diario**, a tinta sobre papel rayado. Mira `ejemplos/muestra.jpg` y
`ejemplos/mundo.jpg` antes de dibujar nada: ese es el nivel mínimo. Un solo protagonista: el capitán. Todo a escala real.

## Lo que se nota si falta
1. **Nada vacío ni liso**: cada fondo tiene materia (juntas, vetas, tornillos, grietas, manchas) y objetos con historia.
2. **Algo se mueve en cada plano**: la acción que dice la voz y, además, una vida pequeña (polvo, bombilla, humo, hojas, parpadeo).
3. **El dibujo cuenta lo que se está diciendo en ese segundo**, no el tema general. Corte en la palabra.
4. **Manos que tocan lo que tocan**, pies en el suelo, objetos apoyados, nada flotando ni atravesado. Lo de delante, delante.
5. Nada de números sueltos en pantalla (sí los que escribe con tiza o en el diario, y los rótulos). Nada morboso.
6. Proporciones: capitán 1,72 m = 300 unidades. En el mundo, la cocina y los lugares de cerca, escala **2.33** (407 px = 1 m).
   En el jardín de frente (`patio`), escala 2 (349 px = 1 m). Fermín es más bajo (ya va en su figura).

## El Pintor (`D=Pintor('color')` o `'tinta'`)
Las funciones **pintan al momento** en el lienzo; no devuelven nada (las viejas que devuelven texto también valen). Coordenadas 1920×1080, `V=[x,y,w,h]` es lo
que se ve, `tt` el segundo del capítulo. `d` es siempre un `path` de SVG.
- `D.v(d,color,ancho=7,sx=13,sy=8,k=1)` volumen: relleno + sombra hacia dentro + línea. **Es la orden principal.** Sombra (sx,sy) según el tamaño: piezas pequeñas 3–6, grandes 12–30.
- `D.p(d,color,ancho)` relleno y línea · `D.f(d,color)` relleno · `D.l(d,ancho,color)` línea · `D.k(x,y,a,b,color)` punto/elipse · `D.brillo(d,color,alfa,ancho?)` translúcido
- `D.g('translate(x y) rotate(a) scale(s)',()=>{…})` grupo · `D.clip(d,()=>{…})` recorte · `capa(alfa,()=>{…})` opacidad de grupo · `D.t(x,y,tamaño,texto,color,giro)` letra manuscrita
- `D.esc` multiplica el grosor de todas las líneas; `D.gros` y `D.rug`, solo en tinta. Ayudas: `el(x,y,a,b)` elipse, `rr(x,y,w,h,r)` caja redondeada, `rnd(semilla)`, `sn(v,f)` seno del tiempo, `li(a,b,k)`, `c01`, `sv2(k)` suaviza 0…1, `sv(t0,t1)`, `pul(t0,dur)`, `ve(x0,x1)` ¿se ve?, `curvaRuido`
- Luz al final: `luz([[0,'#fff6dc'],[.5,'#a9826e'],[1,'#2a2448']], x,y,r)` multiplica todo el cuadro. `hazLuz(x,y,ángulo,largo,apertura)` linterna. `motas(D,{})` polvo en el aire. `grad(x0,y0,x1,y1,[[0,c],[1,c]])` para `C.fillStyle` y `C.fillRect`.
- No uses `D.h+=` en código nuevo. No pintes «grano»: lo pone el montaje.

## Figuras (`figuras.js`, `personajes.js`)
- De frente: `cap(D,x,ySuelo,2.33,{lid,mx,my,gira,br:[[ángulo,largo],[ángulo,largo]],susto,grita:0–1,busto,sinGorra,sudor,ropa,sucio,toalla,guantes,barba})`. `br`: brazo izquierdo de la pantalla y derecho; ángulo 90 = colgando, 0 = hacia la derecha, 180/-180 hacia la izquierda, negativo hacia arriba; `null` = sin brazo (para dibujarlo tú con `brazo`).
- De perfil, con esqueleto: `fig(D,'capitan'|'fermin'|'mecanico'|'dama'|'cartero'|'madre'|'padre'|'nino'|'nina'|'bebe', x,ySuelo,2.33,{…POSE.andar(f), m1:[x,y], m2:[x,y], obj1:D=>…, mira:-1, ropa, sucio, cara…})`.
  `m1` (mano de delante) y `m2` (la de detrás) y `p1`,`p2` (pies `[x,y,giro]`) en **unidades de figura** con origen en el suelo: para tocar un punto del mundo (X,Y): `[(X-x)/2.33*mira, (Y-ySuelo)/2.33]`. Hombro ≈ (-6,-216); alcance ≈ 105. `obj1/obj2` se dibujan en la mano, con x a lo largo del antebrazo.
  POSE: `andar(f) correr(f) zancada(f) rodillas() cuclillas() sentado(altura=78) suelo() gatas(f) tumbado(f) bocaArriba() escalera(f) manivela(ángulo)`. f = fase: para caminar, `u*7` más o menos, y mueve la x a la par (un paso ≈ 70 u).
- De espaldas: `esp(D,x,y,2.33,{…})`. Subiendo la escala: `trep(D,x,yPies,2.33,{f,empuja:0–1})`. Fermín de frente: `fer(D,x,y,2.33,{carbon:1,sinSom,br…})`.
- Ropa del capitán (`ropa`): día 1–2 `camisa` (por defecto); salida del día 3 `uniforme` + `toalla:1,guantes:1`; días 3 (después) a 14 `camiseta` (pantalón de pijama), con `sucio` 0 → 1 desde el día 8. La gorra, siempre, salvo que la historia se la quite.
- `sombrero(D,x,y,escala,{a})` el sombrero de Fermín. `bote(D,x,y,s,{c,sin,ab,a})` lata de 41×49 (con `ab:'comida'` abierta). `perro(D,x,y,s,{f})`.
- **Hasta el capítulo 15 no se le ve la cara al vecino**: solo sombrero, manos o silueta.

## El mundo (`mundo(o)` en `mundo.js`): todo el corte en una pieza
407 px = 1 m; y = 0 es el suelo del cuarto (hacia arriba, negativo). La cámara `[x,y,ancho]` puede ir a cualquier parte: general de la calle `[-2700,-3300,7600]`, cuarto entero `[-160,-1010,1960]`, lo que quieras de cerca (≥ 320 de ancho).
- **Dónde está cada cosa:** escala x 165–315 (el capitán sube en x 240); escotilla x 10–470, tapa en y −1450, rueda en y −1412; pizarra de tiza x 350–625, y −860…−400 (regla arriba, 14 rayas en y −640 y −574, números en y −462, tres en raya en 440,−440); tabla del túnel 2 x 338–542, y −368…−40, caja roja delante; estante x 634–988, baldas y −792/−708/−624/−540; pala colgada a la izquierda, x 82; mesa x 640–982, tablero y −312; ventilador centro (1130,−755); manivela con su caja en (1000,−398): **`gente:girador(tt*4.4,{lid,cab,ropa…})`** es el capitán dándole, con la palanca y el puño en su sitio; cama x 884–1214 (vista por los pies), colchón y −264, bidones debajo en x 966 y 1112; **muro de los golpes x 1221–1319** (golpea a y ≈ −400…−480); bombilla (604,−810). El capitán de pie va en y −8.
  Encima: hierba y −1360 (`SUELO`); garaje x −2500…−950; tu tubo x 1085; rosales x 1560–1960; valla x 2230; tubo del vecino x 3330; su trampilla x 3940; limonero x 4760; casas a los dos lados. Túnel al vecino x 1319 → 2947, y −440…−40. Búnker del vecino x 2947–4168.
- **Opciones:** `luz:'bombilla'|'linterna'|'nada'|'dia'` (`foco:[x,y,radio]` para la linterna, `parpa` 0–1 para que la bombilla falle, `luces:[[paradas,x,y,r]]` para la tuya), `cielo:'dia'|'ceniza'|'noche'|'luna'|'lluvia'|'limpio'|'tarde'`, `ceniza:1`, `gar` 0…1 inclinado, 2…3 caído (`cae:1` mientras cae), `rama:1` tubo del vecino aplastado, `valla:0–1` caída, `abierta` 0–1 escotilla, `rueda` grados, `latas` n en el estante, `regla` 0–1, `rayas` tachadas (con decimales se va tachando), `lin` rayas dibujadas, `nums` 0–1, `r3:'x5o1x9…'` y `r3k` jugadas dibujadas, `vacias:n`, `extra:D=>…` más tiza (`tizaT`, `tizaL`), `man` ángulo, `vent` grados, `charco` 0–1, `rota:1`, `agua1`,`agua2` 0–1, `acostado:1`, `bidX:'fuera'`, `cama:'bien'|'tierra'|'tablas'|'rota'|null`, `apart` px, `tierraC` 0–1, `bloque` 0–1, `tun` metros, `punt` marcos (con decimales se levanta), `mojado:1`, `derr` 0–1 y `derrX`, `t2:1,tabla2:0–1,resto2:1` (el tramo que falta, a rayas), `pala:'clavo'|'corta'|null`, `mesaC:['radio','cuaderno','reloj','relojlata','termo','olla','florero',{latas:4,x:880}]`, `radio:1`, `cubo:0`, `caja:0`, `mesa:0`, `vec:1` (se ve el búnker del vecino), `hueco` 0–1, `vela`, `llama`, `somS:1`, `somM:x` sombrero tras la valla, `trampas:[[x,q]]`, `hoyoV` 0–1, `tiembla` 0–1, `polvo:1`, `haz:[x,y,áng,largo,apert]`, `gente:D=>{…}` figuras (bajo la luz), `post:D=>{…}` encima de la luz (ondas, brillos), `cosas:0`.
- `ondas(D,1330,-440,[t0,t1,t2],1)` ondas de los golpes (en `post`). `tuboLatas(D,x0,x1,y,k)` el tubo de latas (en `gente`).
- **El estado de cada día ya está puesto:** `m.E` es el mundo al EMPEZAR el capítulo (luz, cielo, latas, rayas, garaje, túnel, cama…). Usa siempre `mundo({...E, …})` y cambia solo lo que cambia la historia en ese capítulo, y mantenlo hasta el final (si se comió dos latas, `latas` baja y no vuelve a subir). `vacias:n` latas vacías por el suelo.
  Agua (litros) y latas para los rótulos al empezar → al acabar: 1: 60, 28 · 2: 60→58, 28→27 · 3: 58→56, 27→26 · 4: 56, 26 · 5: 28→26, 26→24 · 6: 24→58, 24→22 · 7: 54, 22→20 · 8: 50, 20→18 · 9: 46, 18→16 · 10: 42, 16→14 · 11: 36, 14→10 · 12: 30, 10→6 · 13: 26, 6 · 14: 22, 6 · 15: 18, 6→4 · 16: 2, 0.
  Luz: bombilla hasta el final del cap. 2; después, siempre linterna (el `foco` sigue al capitán o a lo que mira). Fuera, de día con ceniza (`luz:'dia'`); de noche, `cielo:'noche'`. La rama y el tubo aplastado del vecino no se enseñan hasta el cap. 6, párrafo 4.
  Ropa: `camisa` hasta el cap. 5, párrafo 1 (la usa de trapo); desde ahí `camiseta`; el cap. 6 `uniforme` con `toalla:1,guantes:1` hasta que se lo quita; después `camiseta`. En el cap. 4, `zap:'calcetin'`. `sucio`: 0 hasta el 10, .5 en el 11, 1 desde el 12. Desde el 12 le falta un zapato (`zap2:'calcetin'`).
  Túnel (`tun`, en metros del dibujo; la voz dice otros porque el dibujo es algo más corto): 11: 0→2.2 · 12: 2.2→2.7, con marcos de tablas `punt` 0→4 y la cama `tierra`→`tablas`→`rota` · 13: 2.7→3.86 (3.5 cuando dice «cuatro metros»; 3.86 es tocar la madera) · 14: tubo de latas (`tuboLatas`) y `hueco` pequeño (~.2) · 15: `hueco` →1.

## Otros lugares
Los de la muestra: `cocina({x,sombra,taza,quita,alarma,salto,radio,vacia,cap:{…}})`, `patio({est:0–3,som,somA,somY,asoma,reves,hoyo,trampa,alarma,antes:D=>…})` (jardín de frente con la valla; suelo y 1040), `poste(k)` (la sirena), `cabina(C)`, `fiesta(C)`, `mesa()`, `pared()`. Los nuevos, en `lugares.js` y `insertos.js`: **lee su cabecera**.

## Montar un capítulo: `../01-bunker/caps/capNN.js`
```js
capitulo(5, m=>{ const {P,E,en,tras,ini,fin,S,R}=m;
  P(0, portadilla('Día 2','El charco',0,D=>{…dibujo a tinta…}), [0,0,1920],[60,34,1800]);
  P(en(0,'El charco sale'), u=>mundo({...E,foco:[900,-60,520]}), [560,-420,900],[640,-330,760], {iris:[960,540,.5]});
  S(en(0,'raja'),'brillo'); R(ini(0)+.3, fin(1), 'EL BÚNKER', 32, 24); });
```
- `P(t, dibuja(u,k), c0, c1, o)`; `en(p,'palabras dichas',±s, nºaparición=0)`: `p` = párrafo desde 0. Usa siempre `en`, nunca segundos a mano: los tiempos cambian con la voz. `hoja((D,u)=>{…})` página del diario (`escribe(D,x,y,tamaño,texto,color,giro,t0,dur)`, `trazo(D,d,ancho,color,t0,dur)`, `foto(D,x,y,w,h,giro,t0,C=>…)`, `dibuja(D,t0,dur,nºtrazos,()=>…)`; ahí t0 es segundo del capítulo).
- **Cada plano, en su bloque con su propia constante:** `{ const t=en(…); P(t,…); S(t,…) }`. Los dibujos se ejecutan mucho después: con una sola `let t` reutilizada, todos leen el último valor y las páginas salen en blanco.
- **Ritmo:** 15–20 planos por minuto (uno cada 3–4 s; máximo 6 s), alternando general, medio y detalle; no repitas encuadre dos veces seguidas. La cámara casi siempre se mueve un poco (c0 ≠ c1) hacia lo que importa. En los silencios donde suena algo, plano propio.
- Modelo: `caps/cap01.js` (68 planos, ya aprobado por dentro) y su hoja `ejemplos/cap01.jpg`.
- **Diario** solo para: la portadilla, mapas, cuentas, recuerdos (fotos pegadas) y chistes; ~1 de cada 5 planos.
- Sonidos `S(t,receta,{…})` sincronizados con lo que se ve, ~8–14 por minuto. Recetas: pop whoosh burbujas zumbido golpecito sello boom chof toc cerrojo avalancha interruptor brillo lapiz palmada tic trueno rafaga lluvia viento carro pasos pajaros papel masca campana gluglu(del agua no: es un pavo), y las del búnker: golpes3 (`{n:3,lejos:0–1}` golpes en la pared; `n` de 1 a 9), manivela (`{vueltas:n,dur}` chirrido), sirena (`{dur,lejos}`), retumbo (`{dur}`), agua (`{dur}` chorro), gota, metal (golpe de lata), roce (`{dur}` lata contra cemento), tiza (`{dur}`), pala (golpe en tierra), crujido (madera, `{dur}`), derrumbe, latido, tos, risa (lejana), radio (`{dur}` ruido de radio), rueda (cerrojo de la puerta), cucharon (`{n,paso}` los golpes que da él con el cucharón), tierra (`{dur}` tierra que cae o se empuja), raya (tiza larga), respira (`{dur}`). `golpes3` y `cucharon` llevan `paso` (segundos entre golpe y golpe): usa los mismos instantes en `ondas`. Las voces no se imitan con sonidos.
- Rótulos `R(t0,t1,'SITIO',agua,latas)`: 5–8 s al entrar en un sitio nuevo o cuando cambia el agua o las latas (en litros y número). No encima de la portadilla.

## Comprobar (siempre, antes de entregar)
`node vista.mjs --planos x N` · `--barrer x N` · `--hoja <salida> N a-b 2` y **mira las hojas** con Read; un detalle, con `--ver`.
