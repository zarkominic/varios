E = {}
E['cs-banderas'] = ('Las banderas', '''// CS-BANDERAS (frases 8–9), 1805, cartela «1805». Ocho planos (cortes en la palabra que abre cada uno):
// 1. [0–«They»] la mesa del estudio: las seis fichas de colores amontonadas chocan y dan saltitos; Atom (escala 2) llega,
//    abre los brazos en «something» y las separa en fila; en «pirate» la negra le salta a la cabeza y se queda ahí;
// 2. [«They»–«and the coast»] la cala al atardecer: cinco juncos de colores abarloados en la boca; en «brought…together»
//    llegan los dos últimos capitanes con sus banderas; en «July» ella desenrolla el rollo en la mesa baja y en «signed»
//    estampa tres sellos rojos; en «agreement» todos alzan sus banderas (Zheng Yi, la roja, en la cabecera);
// 3. [«and the coast»–«red»] la bahía de Lantau de día: en «flags… different colors» cada junco mediano iza su bandera de
//    color; un niño en la playa las cuenta con el dedo y su madre llega con la cesta;
// 4. [«red»–«so»] la carta: las seis fichas saltan del montón a su tramo de costa, cada una en su palabra; Atom las
//    dirige como un guardia de tráfico;
// 5. [«so»–«Zheng»] la cubierta de un junco pirata: dos artilleros se miran mal y señalan a los juncos de otra bandera;
//    en «each other» se dan la mano; en «everyone else» uno señala la boca y el otro coge una bala;
// 6. [«Zheng»–«hundreds»] el muelle de pescadores: pasa la flota roja; la madre señala en «red flag», se asombra en
//    «largest»; el niño se sube al rollo de cuerda en «imagine» y salta en «pass»;
// 7. [«hundreds»–«cooking»] INSERTO: un junco de guerra pasa de costado; en «cannons» se abren las portas y asoman las
//    bocas; en «families» la gente de cubierta (una madre, dos niños y un abuelo) saluda desde la regala;
// 8. [«cooking»–fin] la cubierta de día: en «cooking» la cocinera saltea en el wok y sube el vapor; en «children» la
//    madre llega junto al niño del barquito y él salta; en «fishing» el pescador alza la red remendada.''', r'''
const a = (f) => en('acuerdo', f), b = (f) => en('flota', f);
const P2 = a(0.2179), P3 = a(0.4690), P4 = a(0.6587), P5 = a(0.8253), P6 = b(0), P7 = b(0.3394), P8 = b(0.6735);
const dos = a(0.0726), something = a(0.1042), pirate = a(0.1350), managed = a(0.1768);
const brought = a(0.2247), together = a(0.2768), july = a(0.3776), signed = a(0.4067), agreement = a(0.4297);
const coast = a(0.4818), split = a(0.5015), fleets = a(0.5203), flags = a(0.5758), different = a(0.6040), colors = a(0.6160);
const PAL6 = ['roja', 'negra', 'blanca', 'verde', 'azul', 'amarilla'];
const W6 = [a(0.6587), a(0.6912), a(0.7202), a(0.7484), a(0.7766), a(0.7971)];
const stop = a(0.8467), each = a(0.8740), fight = a(0.9227), everyone = a(0.9355), instead = a(0.9889);
const red = b(0.0439), largest = b(0.1252), imagine = b(0.2052), pass = b(0.2735);
const junks = b(0.3794), cannons = b(0.4619), families = b(0.5548), aboard = b(0.6142);
const raising = b(0.7213), children = b(0.7626), fishing = b(0.8194), raid = b(0.8968);
const ease = (u) => u * u * (3 - 2 * u), K = hex, AT = T.AT;
const COL = { roja: ['#7a1410', '#c8301e', '#f06a4a'], negra: ['#0e0c14', '#2a2632', '#5a5464'], blanca: ['#8a8478', '#ece6d4', '#ffffff'],
  verde: ['#14461e', '#2e8a3e', '#6ac46a'], azul: ['#10285a', '#2a5ab8', '#6a9ae8'], amarilla: ['#7a5a10', '#e0b828', '#fff07a'] };
// una bandera de color en su asta (la tela ondea; contorno oscuro y luz arriba)
const bandera = (x, y, col, t, k = 0, w = 9, h = 6, dir = 1) => {
  const [o, m, l] = COL[col].map(K);
  for (let i = 0; i <= w; i++) { const dy = Math.round(Math.sin(t * 7 + i * 0.8 + k) * (i / w) * 1.4), xx = x + dir * (i + 1);
    for (let j = 0; j <= h; j++) R.pset(xx, y + j + dy, j === 0 || j === h || i === w ? o : j === 1 ? l : m); }
};
const asta = (x, y0, y1) => { R.linea(x, y0, x, y1, K('#3a2410')); R.pset(x, y0 - 1, K('#e8c050')); };

// 1 · la mesa del estudio: las seis fichas que chocan y Atom que las separa
const p1 = (t) => {
  const r = T.estudio(R, t, { camara: 'mesa' });
  const llega = ease(tramo(t, 0.5, dos)), abre = tramo(t, something - 0.1, something + 0.5);
  const ax = Math.round(lerp(262, 196, llega));
  // las fichas: amontonadas y chocando; en «something» se abren en fila hacia la izquierda
  const base = [[132, 136], [150, 134], [168, 137], [140, 146], [158, 147], [176, 145]], fila = [[104, 140], [122, 146], [140, 140], [158, 146], [176, 140], [140, 146]];
  const sube = tramo(t, pirate - 0.05, pirate + 0.55), cabeza = sube >= 1;
  const orden = [0, 2, 3, 4, 5, 1].map((i) => i);
  const lista = [];
  PAL6.forEach((c, i) => { const u = ease(abre), [x0, y0] = base[i], [x1, y1] = fila[i];
    let x = lerp(x0, x1, u), y = lerp(y0, y1, u), salto = 0;
    const choca = 1 - u; if (choca > 0) { x += Math.sin(t * 9 + i * 2.1) * 1.6 * choca; salto = Math.max(0, Math.sin(t * 6 + i * 1.7)) * 0.4 * choca; }
    if (u > 0 && u < 1) salto = Math.max(salto, Math.sin(u * Math.PI) * 0.6);
    if (c === 'negra') { if (sube > 0) return; }
    lista.push({ x, y, c, salto, dir: i % 2 ? -1 : 1 }); });
  lista.sort((p, q) => p.y - q.y);
  for (const p of lista) T.c_ficha(R, p.x, p.y, t, { color: p.c, escala: 2, dir: p.dir, salto: p.salto });
  // chispitas del choque mientras están amontonadas
  if (abre < 0.2) for (let k = 0; k < 3; k++) { const f = (t * 2.3 + k * 0.37) % 1; if (f < 0.25) { const sx = 140 + k * 14 + Math.round(Math.sin(k * 5) * 4), sy = 112 + (k % 2) * 8;
    for (const [dx, dy] of [[0, -2], [0, 2], [-2, 0], [2, 0]]) R.pset(sx + dx, sy + dy, K('#fff6c0')); R.pset(sx, sy, K('#ffffff')); } }
  const pose = llega > 0 && llega < 1 ? 'camina' : abre > 0 && t < pirate + 0.2 ? 'brazos' : cabeza ? 'piensa' : 'quieto';
  const ra = AT.atom(R, ax, 150, t, { s: 2, dir: -1, pose, cara: sube > 0.6 && t < managed + 0.3 ? 'sorpresa' : cabeza ? 'sonrisa' : 'normal' });
  // la negra salta de la fila a la cabeza de Atom y se queda ahí, meciéndose
  if (sube > 0) { const [cx, cy] = ra.centro, tx = cx, ty = cy - 13, u = ease(sube), sx = 176, sy = 140;
    const x = lerp(sx, tx, u), y = lerp(sy, ty, u) - Math.sin(u * Math.PI) * 26, mece = cabeza ? Math.sin((t - pirate) * 5) * 0.12 * Math.max(0, 1 - (t - pirate - 0.6) / 1.5) : 0;
    T.c_ficha(R, x + mece * 10, y, t, { color: 'negra', escala: 2, dir: -1, salto: 0 }); }
  T.estudioDelante(R, t, { camara: 'mesa' });
};

// 2 · la cala al atardecer: la confederación firma en la mesa baja
const p2 = (t) => {
  const o = { encuadre: 'islas', camara: 'cerca', hora: 'atardecer' };
  T.costa(R, t, o);
  // los juncos de las otras flotas, abarloados en la boca de la cala (recortados al hueco del mar)
  R.recorte([112, 60, 222, 104]);
  [['negra', 138, 88, 0.2], ['blanca', 158, 86, 0.18], ['verde', 176, 88, 0.21], ['azul', 194, 86, 0.18], ['amarilla', 210, 89, 0.2]].forEach(([c, x, ag, s], i) =>
    T.c_junco(R, x + Math.sin(t * 0.4 + i) * 0.8, ag, t, { escala: s, dir: i % 2 ? -1 : 1, bandera: c, luz: 'atardecer', lejos: 0.35, k: i + 3 }));
  R.recorte(null);
  // los dos capitanes que llegan en «brought… together» con sus banderas
  const lleg = ease(tramo(t, brought - 0.1, together + 0.4)), alza = t > agreement ? Math.min(1, (t - agreement) / 0.25) : 0;
  const capitanes = [[EL.capitanNegroCS, 188, 149, 'negra', -1, 0], [EL.capitanBlancoCS, 206, 149, 'blanca', 1, 0], [EL.capitanVerdeCS, 224, 149, 'verde', 1, 0],
    [EL.pirataCS, Math.round(lerp(330, 254, lleg)), 156, 'azul', -1, 1], [EL.pirata2CS, Math.round(lerp(352, 274, lleg)), 160, 'amarilla', -1, 1]];
  const pintaCap = (detras) => capitanes.forEach(([el, x, su, c, d, nuevo], i) => { if ((su < 152) !== detras) return;
    const anda = nuevo && lleg > 0 && lleg < 1, mira = t > july - 0.3 ? -1 : d;
    const hx = mira > 0 ? x + 13 : x + 1, hy = su - 14 - Math.round(alza * 6);
    const r = R.actor(el, x, su, t, { dir: nuevo && anda ? -1 : mira, anda, sostiene: [hx, hy], sonrisa: t > agreement, habla: t > P2 + 0.2 && t < brought && i < 3 && Math.sin(t * 8 + i) > 0, enfado: t < together && i === 0 });
    const [qx, qy] = r.mano; asta(qx, qy - 12 - Math.round(alza * 4), qy + 3); bandera(qx, qy - 12 - Math.round(alza * 4), c, t, i, 8, 5, mira > 0 ? 1 : -1);
  });
  pintaCap(true);
  // la mesa baja: sombra, patas, faldón y tablero con vetas
  const X0 = 180, X1 = 248, TY = 137;
  for (let x = X0 - 4; x <= X1 + 4; x++) for (let y = 156; y <= 158; y++) if ((x + y) % 2 === 0 || y === 157) R.pset(x, y, K('#8a5a38'));
  for (const lx of [X0 + 2, X1 - 3]) { R.rect(lx, 146, lx + 2, 156, K('#3a1e10')); R.rect(lx + 1, 146, lx + 1, 155, K('#7a4422')); }
  R.rect(X0, 145, X1, 151, K('#3a1e10')); R.rect(X0 + 1, 146, X1 - 1, 150, K('#7a3c1e')); for (let x = X0 + 4; x < X1; x += 8) R.pset(x, 148, K('#c87a3a'));
  R.rect(X0 - 2, TY, X1 + 2, 145, K('#2a140a')); R.rect(X0 - 1, TY + 1, X1 + 1, 143, K('#a8643a')); R.rect(X0 - 1, TY + 1, X1 + 1, TY + 1, K('#e8a060')); R.rect(X0 - 1, 144, X1 + 1, 145, K('#6a3418'));
  for (let x = X0; x < X1; x += 5) for (let y = TY + 2; y < 143; y += 2) R.pset(x + ((x + y) % 3), y, K('#8a4a28'));
  R.disco(X1 - 8, TY + 4, 2, K('#3a5a8a')); R.pset(X1 - 8, TY + 3, K('#d8e8f0')); R.disco(X1 - 14, TY + 5, 1, K('#3a5a8a'));
  // el rollo que ella desenrolla en «July» y los tres sellos que estampa en «signed»
  const ab = ease(tramo(t, july - 0.3, july + 0.6)), rx0 = 188, rx1 = Math.round(lerp(196, 240, ab));
  R.rect(rx0, TY + 1, rx1, TY + 6, K('#c8b890')); R.rect(rx0, TY + 1, rx1, TY + 5, K('#f4ead0'));
  for (let x = rx0 + 3; x < rx1 - 2; x += 3) for (let y = TY + 2; y <= TY + 4; y++) if ((x * 7 + y) % 4) R.pset(x, y, (x * 7) % 5 ? K('#3a2a24') : K('#8a7a60'));
  R.rect(rx1, TY, rx1 + 2, TY + 6, K('#6a3a1a')); R.pset(rx1 + 1, TY, K('#d8a040')); R.rect(rx0 - 2, TY, rx0, TY + 6, K('#6a3a1a'));
  const marcas = [signed, signed + 0.32, signed + 0.64], mx = [200, 212, 224];
  marcas.forEach((tm, i) => { if (t > tm) { R.rect(mx[i] - 2, TY + 1, mx[i] + 2, TY + 5, K('#c0201a')); R.rect(mx[i] - 1, TY + 2, mx[i] + 1, TY + 4, K('#e84a3a')); R.pset(mx[i], TY + 3, K('#ffd8c8')); if (t < tm + 0.25) for (const [dx, dy] of [[-4, 0], [4, 0], [0, -3], [-3, -2], [3, -2]]) R.pset(mx[i] + dx, TY + 3 + dy, K('#ffffff')); } });
  pintaCap(false);
  // Zheng Yi con la bandera roja en la cabecera y ella, que estampa los sellos
  const zr = R.actor(EL.zhengyiCS, 146, 158, t, { dir: 1, sostiene: [158, 140 - Math.round(alza * 6)], sonrisa: t > agreement + 0.2, habla: t > together && t < july - 0.4 && Math.sin(t * 9) > 0 });
  asta(zr.mano[0], zr.mano[1] - 14 - Math.round(alza * 4), zr.mano[1] + 4); bandera(zr.mano[0], zr.mano[1] - 14 - Math.round(alza * 4), 'roja', t, 9, 10, 6, 1);
  let sx = 186, sy = TY + 3, est = 0;
  if (t > july - 0.4 && t < signed - 0.2) { sx = Math.round(lerp(rx0 + 2, 196, ab)); }
  marcas.forEach((tm, i) => { const u = tramo(t, tm - 0.16, tm + 0.12); if (u > 0 && u < 1) { sx = mx[i]; est = u; } else if (t >= tm + 0.12) sx = mx[Math.min(2, i + 1)] - (t > marcas[2] + 0.12 ? 26 : 0); });
  if (t > marcas[2] + 0.12) { sx = 186; }
  const alto = est > 0 ? Math.round(Math.abs(Math.sin(est * Math.PI)) * 5) : t > july - 0.4 ? 2 : 0;
  const hr = R.actor(EL.chingCS, 164, 158, t, { dir: 1, sostiene: t > july - 0.6 ? [sx, sy - 6 - alto] : false, sonrisa: t > agreement, habla: t > P2 + 0.5 && t < together && Math.sin(t * 7) > 0 });
  if (t > july - 0.6) { const [hx, hy] = hr.mano; R.rect(hx - 2, hy, hx + 2, hy + 4, K('#2a6a4a')); R.rect(hx - 1, hy + 1, hx + 1, hy + 3, K('#6ac08a')); R.rect(hx - 2, hy + 5, hx + 2, hy + 5, K('#c0201a')); }
  T.costaDelante(R, t, o);
};

// 3 · la bahía de Lantau: cada junco iza su bandera de color; un niño las cuenta
const p3 = (t) => {
  const o = { encuadre: 'bahia', camara: 'general', fuego: 0 };
  const r = T.lantau(R, t, o);
  const med = (r.flota || []).filter((f) => f[2] >= 0.22 && f[2] <= 0.5 && f[0] > 100 && f[0] < 230).sort((p, q) => p[0] - q[0]).slice(0, 6);
  const cols = ['negra', 'blanca', 'roja', 'verde', 'azul', 'amarilla'];
  med.forEach(([x, ag, s], i) => { const t0 = flags - 0.25 + i * 0.22, u = ease(tramo(t, t0, t0 + 0.45)); if (u <= 0) return;
    const mx = Math.round(x - 2 * s), top = Math.round(ag - 92 * s) - 2, y = Math.round(lerp(ag - 40 * s, top, u));
    asta(mx, top - 1, ag - 40 * s); bandera(mx, y, cols[i], t, i * 1.3, 10, 7, -1); });
  // la madre llega por la arena con la cesta; el niño cuenta las banderas con el dedo
  const v = ease(tramo(t, P3 + 0.1, fleets + 0.4));
  const m = R.actor(EL.pescadoraCS, Math.round(lerp(122, 92, v)), 170, t, { dir: v < 1 ? -1 : 1, anda: v > 0 && v < 1, sostiene: true, sonrisa: t > colors });
  { const [hx, hy] = m.mano; R.rect(hx - 4, hy, hx + 4, hy + 5, K('#5a3a18')); R.rect(hx - 3, hy + 1, hx + 3, hy + 4, K('#c8a060')); for (let x = hx - 3; x <= hx + 3; x += 2) R.pset(x, hy + 2, K('#8a6a38')); R.pset(hx - 1, hy - 1, K('#c0c8d0')); R.pset(hx + 1, hy - 1, K('#a0a8b0')); }
  const cuenta = t > flags - 0.2;
  R.actor(EL.ninoPirataCS, 60, 170, t, { dir: 1, dedo: cuenta && Math.floor((t - flags) / 0.22) % 2 === 0, sostiene: cuenta && Math.floor((t - flags) / 0.22) % 2 === 1 ? [78, 146] : false, habla: cuenta && Math.sin(t * 10) > 0, sorpresa: t > colors + 0.3, salto: t > colors + 0.3 && t < colors + 0.7 ? 2 : 0 });
  T.lantauDelante(R, t, o);
};

// 4 · la carta: cada ficha salta del montón a su tramo en su palabra; Atom dirige
const p4 = (t) => {
  const o = { camara: 'general', luz: 'dia' };
  const r = T.carta(R, t, o), [mx, my] = r.lugares.mar;
  const lista = [];
  PAL6.forEach((c, i) => { const ang = i / 6 * Math.PI * 2 + 0.4, ax = mx + Math.cos(ang) * 10.4, ay = my + Math.sin(ang) * 4.4, [bx, by] = r.tramos[c];
    const t1 = i === 0 ? P4 + 0.5 : W6[i], u = ease(tramo(t, t1 - 0.5, t1));
    let x = lerp(ax, bx, u), y = lerp(ay, by, u), salto = 0;
    if (u === 0) { x += Math.sin(t * 9 + i * 2.1) * 1.4; salto = Math.max(0, Math.sin(t * 6 + i * 1.7)) * 0.35; }
    else if (u < 1) salto = Math.sin(u * Math.PI) * 0.9;
    const brillo = t > t1 && t < t1 + 0.35 ? 1 : 0, mece = u >= 1 ? Math.sin(t * 1.4 + bx) * 0.6 : 0;
    lista.push({ x: x + mece, y, c, salto, brillo, dir: bx > ax ? 1 : -1 }); });
  lista.sort((p, q) => p.y - q.y);
  for (const p of lista) T.c_ficha(R, p.x, p.y, t, { color: p.c, dir: p.dir, salto: p.salto, brillo: p.brillo });
  // Atom, de pie en el mar, señala a cada una cuando sale (la amarilla, a su derecha) y al final saluda
  let k = 0; for (let i = 0; i < 6; i++) if (t > (i === 0 ? P4 : W6[i] - 0.5)) k = i;
  const fin = t > W6[5] + 0.3, haciaDer = k === 5 && !fin;
  AT.atom(R, 244, 158, t, { dir: haciaDer ? 1 : -1, pose: fin ? 'saluda' : 'senala', cara: fin ? 'sonrisa' : 'normal' });
  T.cartaDelante(R, t, o);
};

// 5 · la cubierta del junco pirata: de pelearse entre ellos a apuntar a la boca
const p5 = (t) => {
  const o = { encuadre: 'bahia', camara: 'cerca', fuego: 0 };
  T.lantau(R, t, o);
  // las banderas de las otras flotas en los juncos amigos de detrás de la borda
  asta(52, 70, 92); bandera(52, 70, 'negra', t, 1, 9, 6, -1); asta(278, 74, 94); bandera(278, 74, 'azul', t, 2, 9, 6, 1);
  const junta = ease(tramo(t, stop - 0.1, each)), apreton = t > each && t < fight - 0.1;
  const ax = Math.round(lerp(112, 144, junta)), bx = Math.round(lerp(200, 158, junta));
  const fuera = t > fight - 0.1;
  const bala = t > everyone + 0.3;
  const ra = R.actor(EL.pirataCS, ax, 152, t, { dir: t < stop ? -1 : 1, anda: junta > 0 && junta < 1, enfado: t < stop || fuera, dedo: (t < stop - 0.1 && t > P5 + 0.2) || t > everyone, sostiene: apreton ? [152, 136] : false, habla: t < stop && Math.sin(t * 9) > 0, sonrisa: apreton });
  const bcx = fuera ? Math.round(lerp(158, 186, ease(tramo(t, fight - 0.1, everyone + 0.3)))) : bx;
  const rb = R.actor(EL.pirata2CS, bcx, 152, t, { dir: t < stop ? 1 : fuera && !bala ? 1 : -1, anda: (junta > 0 && junta < 1) || (fuera && !bala), enfado: t < stop || bala, dedo: t < stop - 0.1 && t > P5 + 0.4, sostiene: apreton ? [156, 136] : bala ? [bcx + 2, 132] : false, habla: t < stop && Math.sin(t * 8 + 1) > 0, sonrisa: apreton });
  if (apreton) { R.pset(154, 135, K('#ffffff')); }
  if (bala) { const [hx, hy] = rb.mano; R.disco(hx, hy - 2, 3, K('#1a1a20')); R.disco(hx, hy - 2, 2, K('#3a3a44')); R.pset(hx - 1, hy - 3, K('#8a8a9a')); }
  if (t > everyone && t < everyone + 0.9) R.icono('!', ax + 7, 104, K('#ffe070'), K('#1a1020'), 1);
  // en primer término, un marinero adujando un cabo y una gaviota que se pasea por la cubierta
  { const vu = (t * 1.4) % (Math.PI * 2), rx = 74, ry = 172;
    for (let k = 0; k < 4; k++) { R.disco(rx - 18, ry - 2, 7 - k * 2, k % 2 ? K('#8a6a38') : K('#c8a868')); } R.disco(rx - 18, ry - 2, 1, K('#4a3418'));
    const rr = R.actor(EL.pirata3CS, rx, ry, t, { dir: -1, sostiene: [rx - 4 + Math.round(Math.cos(vu) * 3), ry - 12 + Math.round(Math.sin(vu) * 2)] });
    R.linea(rr.mano[0], rr.mano[1], rx - 12, ry - 4, K('#c8a868')); R.linea(rr.mano[0], rr.mano[1] + 1, rx - 12, ry - 3, K('#8a6a38'));
    const gx = Math.round(236 - ((t * 6) % 40)), gy = 168, pa = Math.floor(t * 6) % 2;
    R.rect(gx - 3, gy - 6, gx + 3, gy - 3, K('#eef0f2')); R.rect(gx - 3, gy - 3, gx + 2, gy - 3, K('#a8b0b8')); R.rect(gx + 1, gy - 7, gx + 4, gy - 5, K('#ffffff')); R.pset(gx - 4, gy - 6, K('#2a2a30')); R.pset(gx - 5, gy - 6, K('#e8a020')); R.pset(gx - 3, gy - 7, K('#1a1a20'));
    R.rect(gx + 3, gy - 5, gx + 6, gy - 4, K('#5a6068')); R.pset(gx - 1, gy - 2 + pa, K('#e8a020')); R.pset(gx + 1, gy - 2 + (1 - pa), K('#e8a020')); R.pset(gx - 1, gy, K('#e8a020')); R.pset(gx + 1, gy, K('#e8a020'));
    for (let i = -4; i <= 4; i++) if ((i + gx) % 2) R.pset(gx + i, gy + 1, K('#6a4a2a')); }
  T.lantauDelante(R, t, o);
};

// 6 · el muelle de pescadores: pasa la flota de la Bandera Roja
const p6 = (t) => {
  const o = { encuadre: 'flota', camara: 'general', hora: 'dia', muelle: true, n: 1 };
  T.costa(R, t, o);
  // el rollo de cuerda grande en el muelle (x 64) al que se sube el niño
  R.disco(70, 155, 6, K('#4a3418')); R.disco(70, 154, 5, K('#b89458')); R.disco(70, 154, 3, K('#8a6a38')); R.disco(70, 154, 1, K('#4a3418'));
  for (let k = 0; k < 6; k++) { const a = k * 1.05; R.pset(Math.round(70 + Math.cos(a) * 4), Math.round(154 + Math.sin(a) * 3), K('#e0c088')); }
  const sube = tramo(t, imagine, imagine + 0.5), x = Math.round(lerp(34, 63, Math.min(1, sube * 1.4))), y = Math.round(lerp(158, 150, ease(sube))) - Math.round(Math.sin(sube * Math.PI) * 6);
  const salta = t > pass && t < pass + 0.9 ? Math.round(Math.abs(Math.sin((t - pass) * 9)) * 3) : 0;
  R.actor(EL.pescadoraCS, 14, 158, t, { dir: 1, dedo: t > red && t < largest, sorpresa: t > largest && t < largest + 1.4, brazos: t > pass, sonrisa: t > pass + 0.2, habla: t > P6 + 0.3 && t < red && Math.sin(t * 8) > 0 });
  R.actor(EL.ninoPirataCS, x, y, t, { dir: 1, anda: sube > 0 && sube < 0.7, salto: salta, dedo: sube >= 1 && t < pass, brazos: salta > 0, sonrisa: sube >= 1 });
  R.actor(EL.pescadorCS, 96, 158, t, { dir: 1, sostiene: [111, 145 + Math.round(Math.sin(t * 2) * 1)], sorpresa: t > largest && t < largest + 1.2 });
  T.costaDelante(R, t, o);
};

// 7 · INSERTO: un junco de guerra pasa de costado (portas y familia)
let fondo7 = null;
const pinta7 = () => {
  const b = R.nuevo(), prev = R.usar(b), B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const cielo = ['#3a78c0', '#5a94d4', '#7ab0e0', '#a2cae8', '#c8e0ee'].map(K), mar = ['#9ac8dc', '#5ea2c4', '#3a84ac', '#266890', '#1a5274'].map(K);
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { let c;
    if (y < 98) { const v = y / 98 * 4, i = Math.floor(v), f = v - i; c = cielo[Math.min(4, i + (f * 16 > B4[(y & 3) * 4 + (x & 3)] + 0.5 ? 1 : 0))]; }
    else { const v = Math.min(3.99, (y - 98) / 82 * 4), i = Math.floor(v), f = v - i; c = mar[Math.min(4, i + (f * 16 > B4[(y & 3) * 4 + (x & 3)] + 0.5 ? 1 : 0))];
      const ola = Math.sin(x * 0.21 + y * 1.7) + Math.sin(x * 0.07 - y * 0.9); if (ola > 1.55) c = K('#c8e4ee'); else if (ola < -1.6) c = K('#163e5c'); }
    R.pset(x, y, c); }
  // la costa lejana: islas bajas y azuladas en el horizonte
  for (let x = 0; x < 320; x++) { const hh = Math.max(0, Math.sin(x * 0.03) * 5 + Math.sin(x * 0.11 + 1) * 2 + (x < 120 ? 4 : x > 250 ? 3 : -2)); for (let y = 98 - Math.round(hh); y < 98; y++) R.pset(x, y, y < 98 - hh + 1 ? K('#8aa6b8') : K('#7896aa')); }
  R.usar(prev); return b;
};
const p7 = (t) => {
  if (!fondo7) fondo7 = pinta7();
  R.copiar(fondo7);
  // nubes de tres tonos a tres velocidades, gaviotas y brillos
  [[40, 0.8, 30, 7], [150, 0.5, 46, 5], [250, 1.2, 22, 6], [330, 0.3, 60, 4]].forEach(([x0, v, y, rr], i) => { const x = ((x0 + t * v * 3) % 380 + 380) % 380 - 40;
    if (x > 250 && y < 46) return;
    for (const [dx, dy, q] of [[0, 0, 1], [rr, 1, 0.8], [-rr, 2, 0.7], [rr * 2, 3, 0.5]]) { const rq = Math.round(rr * q); R.disco(Math.round(x + dx), y + dy + 1, rq, K('#b8cce0')); R.disco(Math.round(x + dx), y + dy, rq, K('#e8f0f6')); R.disco(Math.round(x + dx - 1), y + dy - 1, Math.max(1, rq - 2), K('#ffffff')); } });
  for (let k = 0; k < 3; k++) { const gx = ((k * 97 + t * (8 + k * 3)) % 360) - 20, gy = 50 + k * 9 + Math.round(Math.sin(t * 2 + k) * 2), al = Math.sin(t * 8 + k) > 0 ? -1 : 0;
    if (gx > 260 && gy < 46) continue; R.pset(Math.round(gx) - 2, gy + al, K('#3a4a5a')); R.pset(Math.round(gx) - 1, gy - 1, K('#3a4a5a')); R.pset(Math.round(gx), gy, K('#3a4a5a')); R.pset(Math.round(gx) + 1, gy - 1, K('#3a4a5a')); R.pset(Math.round(gx) + 2, gy + al, K('#3a4a5a')); }
  // las otras velas lejos (la flota)
  [[30, 100, 0.2], [96, 103, 0.26], [262, 101, 0.22], [300, 104, 0.28]].forEach(([x0, ag, s], i) => T.c_junco(R, x0 + t * 1.2, ag, t, { escala: s, lejos: 0.5, luz: 'dia', k: i + 5 }));
  for (let k = 0; k < 14; k++) { const sx = (k * 53 + Math.floor(t * 4) * 17) % 320, sy = 112 + (k * 29) % 64; if ((k + Math.floor(t * 3)) % 3 === 0) R.pset(sx, sy, K('#ffffff')); }
  // el junco grande que pasa de costado
  const x = Math.round(lerp(158, 184, tramo(t, P7 + 0.7, P8))), agua = 158;
  const r = T.c_junco(R, x, agua, t, { escala: 1.4, tipo: 'guerra', luz: 'dia', estela: 1, reflejo: true, k: 2 });
  // en «cannons» se abren las tapas de las portas y asoman las bocas de los cañones
  const ab = ease(tramo(t, cannons - 0.25, cannons + 0.35));
  (r.portas || []).forEach(([px, py], i) => { if (ab <= 0) return; const u = ease(tramo(t, cannons - 0.25 + i * 0.06, cannons + 0.15 + i * 0.06)), sale = Math.round(u * 3);
    R.rect(px - 3, py - 3 - Math.round(u * 4), px + 3, py - 3 - Math.round(u * 4) + 1, K('#9a2a1a'));
    R.disco(px, py, 3, K('#0e0c10')); if (sale > 0) { R.disco(px, py + 1, 3, K('#2a2a30')); R.disco(px, py + 1, 2, K('#6a6a78')); R.disco(px, py + 1, 1, K('#0e0c10')); R.pset(px - 1, py - 1, K('#a8a8b8')); } });
  // la gente de cubierta: un abuelo, una madre y dos niños; en «families» saludan desde la regala
  const saluda = t > families, gente = [[EL.pescadorCS, -26, -1], [EL.mujerFlotaCS, -6, 1], [EL.ninoPirataCS, 12, 1], [EL.ninaPirataCS, 28, 1]];
  gente.forEach(([el, dx, d], i) => { const gx = x + dx, su = r.sueloEn ? r.sueloEn(gx + 7) : agua - 22, ss = saluda && t < aboard + 0.8 && i > 1 ? Math.round(Math.abs(Math.sin((t - families) * 8 + i)) * 2) : 0;
    R.actor(el, gx, su, t, { dir: d, brazos: saluda && i > 0 && Math.floor((t - families) * 3 + i) % 2 === 0, dedo: saluda && i === 0, sonrisa: saluda, salto: ss, sostiene: !saluda && i === 1 ? [gx + 14, su - 12] : false }); });
};

// 8 · la cubierta de día: la vida a bordo
const p8 = (t) => {
  const o = { encuadre: 'cubierta', camara: 'general', hora: 'dia' };
  T.junco(R, t, o);
  // la cocinera saltea en el wok del fogón: en «cooking» lanza el salteado y sube el vapor
  const lanza = tramo(t, P8 + 0.05, P8 + 0.7), wy = 134 - Math.round(Math.sin(lanza * Math.PI) * 3);
  R.actor(EL.cocineraCS, 46, 152, t, { dir: -1, sostiene: [38, wy], sonrisa: t > P8 + 0.7 });
  R.rect(24, wy, 38, wy + 2, K('#1a1a20')); R.rect(25, wy + 1, 37, wy + 1, K('#4a4a54'));
  if (lanza > 0 && lanza < 1) for (let k = 0; k < 6; k++) { const v = lanza, px = 28 + k * 2, py = wy - Math.round(Math.sin(v * Math.PI) * (8 + k % 3 * 3)); R.pset(px, py, k % 2 ? K('#e8a030') : K('#5ab04a')); }
  for (let k = 0; k < 5; k++) { const f = (t * 0.6 + k / 5) % 1, fuerte = t > P8 && t < P8 + 2.5 ? 1.6 : 1; const vx = Math.round(30 + Math.sin(f * 6 + k) * 3), vy = Math.round(wy - 4 - f * 26 * fuerte);
    if (vy > 20) R.disco(vx, vy, Math.round(1 + f * 2 * fuerte), K(f > 0.6 ? '#d8dce0' : '#f4f6f8')); }
  // el niño empuja su barquito por la cubierta; en «children» llega la madre y él salta con el barquito en alto
  const bx = Math.round(118 + Math.sin(t * 1.3) * 10), alto = t > children;
  const rn = R.actor(EL.ninoPirataCS, 96, 156, t, { dir: 1, sostiene: alto ? [112, 132] : [bx, 152], salto: alto && t < children + 0.9 ? Math.round(Math.abs(Math.sin((t - children) * 8)) * 3) : 0, sonrisa: true });
  { const [hx, hy] = alto ? rn.mano : [bx, 154]; R.rect(hx - 4, hy, hx + 4, hy + 2, K('#3a2010')); R.rect(hx - 3, hy, hx + 3, hy + 1, K('#9a6a3a')); R.linea(hx, hy - 1, hx, hy - 7, K('#4a3018')); R.poligono([[hx + 1, hy - 7], [hx + 5, hy - 5], [hx + 4, hy - 1], [hx + 1, hy - 1]], K('#d03a22')); R.pset(hx + 2, hy - 5, K('#f07a4a')); }
  const mv = ease(tramo(t, raising - 0.3, children - 0.1));
  R.actor(EL.pirataMujerCS, Math.round(lerp(180, 136, mv)), 156, t, { dir: -1, anda: mv > 0 && mv < 1, sonrisa: t > children, sostiene: t > children + 0.2 && t < fishing + 0.8 ? [122, 128] : false });
  // el pescador remienda la red; en «fishing» la alza y la sacude
  const alzaR = tramo(t, fishing - 0.1, fishing + 0.5), ny = Math.round(lerp(142, 120, ease(alzaR))) + (alzaR >= 1 ? Math.round(Math.sin(t * 7) * 1) : 0);
  const cose = Math.sin(t * 6) > 0 ? 1 : 0;
  R.actor(EL.pescadorCS, 222, 156, t, { dir: -1, sostiene: [214, ny + (alzaR > 0 ? 0 : cose)], sonrisa: alzaR >= 1, sorpresa: t > raid && t < raid + 0.8 });
  for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { const nx = 196 + i * 3, nyy = ny + 2 + j * 3 + Math.round(Math.sin(t * 3 + i) * 0.6); R.pset(nx, nyy, K('#c8b88a')); R.pset(nx + 1, nyy + 1, K('#8a7a58')); }
  R.linea(196, ny + 2, 214, ny, K('#c8b88a'));
  T.juncoDelante(R, t, o);
};

const efectos = [[dos - 0.6, 'golpecito'], [something, 'whoosh'], [pirate + 0.5, 'boing'],
  [brought + 0.2, 'pasos'], [july, 'papel'], [signed, 'sello'], [signed + 0.64, 'sello'], [agreement + 0.1, 'palmada'],
  [flags, 'viento'], [colors + 0.3, 'pop'],
  [W6[0], 'toc'], [W6[3], 'toc'], [W6[5], 'toc'],
  [each + 0.1, 'palmada'], [everyone + 0.3, 'golpecito'],
  [P6 + 0.4, 'ola'], [imagine + 0.45, 'pasos'],
  [cannons, 'cerrojo'], [families + 0.1, 'aldea'],
  [P8 + 0.3, 'vapor'], [children + 0.1, 'pop'], [fishing + 0.2, 'whoosh']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8]], { cartela: '1805', efectos, año: 1805 });
''')

E['cs-junco'] = ('El junco', '''// CS-JUNCO (frase 10), pausa «fíjate», sin cartela; barra del año 1805. Cuatro planos:
// 1. [0–«so»] el estudio: Atom entra, señala el junco de tiza de la pizarra en «junk»; va a la ventana y tira del cordón
//    de la persiana de bambú: sube en «sails», baja en «stiffened» y en «battens» GAG 2: de un tirón la persiana sube
//    de golpe, rebota y se convierte en una vela roja de listones con su palo; Atom se queda boquiabierto;
// 2. [«so»–«And its hull»] el junco grande en la mar gris con viento: en «fold up» las velas se pliegan listón a listón
//    como la persiana (dos marineros tiran de las drizas); en «wind turns rough» rachas y rociones; en «keep their shape»
//    se vuelven a desplegar y en «torn» una vela rota sigue tensa;
// 3. [«And its hull»–«the others»] la maqueta en corte: en «divided» brillan los tabiques uno a uno; en «solid walls»
//    Atom golpea con los nudillos un tabique; en «floods» entra agua en la bodega de proa y el barco sigue a flote;
// 4. [«the others»–fin] la cubierta del mercante europeo: un carpintero mira pasar un junco por la borda; en «centuries»
//    se rasca la cabeza y en «idea» le salta un «!»; un marinero friega la cubierta; Atom luciérnaga junto al farol.''', r'''
const c = (f) => en('fijate', f);
const P2 = c(0.2747), P3 = c(0.5325), P4 = c(0.7610);
const junk = c(0.0655), clumsy = c(0.0966), sails = c(0.1629), stiffened = c(0.1932), bamboo = c(0.2217), battens = c(0.2369);
const fold = c(0.2915), blind = c(0.3376), wind = c(0.3746), rough = c(0.3964), keep = c(0.4242), shape = c(0.4426), torn = c(0.4762);
const hull = c(0.5443), divided = c(0.5602), solid = c(0.6115), walls = c(0.6333), floods = c(0.7181);
const afloat = c(0.7971), european = c(0.8601), centuries = c(0.8987), copy = c(0.9281), idea = c(0.9752);
const ease = (u) => u * u * (3 - 2 * u), K = hex, AT = T.AT;

// 1 · el estudio: el junco de tiza y la persiana que se convierte en vela (GAG 2)
const tiza = (R, t, [x0, y0, x1, y1]) => {
  const C1 = K('#e8ece4'), C2 = K('#a8b4a8'), cx = (x0 + x1) / 2 + 6, ag = y1 - 14;
  R.linea(cx - 30, ag - 6, cx + 26, ag - 6, C1); R.linea(cx - 30, ag - 6, cx - 24, ag, C1); R.linea(cx - 24, ag, cx + 20, ag, C1); R.linea(cx + 20, ag, cx + 26, ag - 6, C1);
  R.linea(cx - 30, ag - 6, cx - 34, ag - 11, C1); R.linea(cx - 34, ag - 11, cx - 26, ag - 9, C2);
  R.linea(cx - 4, ag - 6, cx - 4, y0 + 8, C1); R.linea(cx + 14, ag - 6, cx + 14, y0 + 16, C2);
  R.poligono([[cx - 20, y0 + 10], [cx - 2, y0 + 7], [cx, ag - 9], [cx - 22, ag - 9]], (x, y) => ((x + y) % 7 === 0 ? C2 : R.pget(x, y)));
  R.linea(cx - 20, y0 + 10, cx - 2, y0 + 7, C1); R.linea(cx - 22, ag - 9, cx, ag - 9, C1); R.linea(cx - 20, y0 + 10, cx - 22, ag - 9, C1);
  for (let k = 1; k < 6; k++) { const v = k / 6, ya = Math.round(y0 + 10 + (ag - 19 - y0) * v); R.linea(Math.round(cx - 20 - 2 * v), ya, cx - 1, ya - Math.round(3 * (1 - v)), C1); }
  R.poligono([[cx + 6, y0 + 18], [cx + 18, y0 + 16], [cx + 18, ag - 9], [cx + 6, ag - 9]], (x, y) => ((x * 3 + y) % 9 === 0 ? C2 : R.pget(x, y)));
  for (let k = 0; k < 4; k++) { const ya = Math.round(y0 + 18 + k * (ag - 27 - y0) / 3); R.linea(cx + 6, ya, cx + 18, ya - 1, C1); }
  for (let k = 0; k < 9; k++) { const wx = cx - 36 + k * 8; R.linea(wx, ag + 3, wx + 4, ag + 2, C2); }
  if (t > junk && t < junk + 1) { const f = Math.floor((t - junk) * 8) % 2; R.pset(cx - 10, y0 + 4, f ? C1 : C2); R.pset(cx - 11, y0 + 4, C1); R.pset(cx - 9, y0 + 4, C1); R.pset(cx - 10, y0 + 3, C1); R.pset(cx - 10, y0 + 5, C1); }
};
const p1 = (t) => {
  const o = { camara: 'general', pizarra: tiza };
  const r = T.estudio(R, t, o);
  // la persiana sobre la ventana: baja; sube en «sails», baja en «stiffened»; en «battens», el tirón
  const W = [224, 34, 260, 86];
  let baja = 1;
  if (t > sails) baja = 1 - ease(tramo(t, sails, sails + 0.45));
  if (t > stiffened) baja = ease(tramo(t, stiffened, stiffened + 0.4));
  const tiron = tramo(t, battens - 0.05, battens + 0.2), morf = ease(tramo(t, battens + 0.25, battens + 0.75));
  if (t > battens - 0.05) baja = 1 - tiron + (tiron >= 1 ? Math.max(0, Math.sin((t - battens - 0.2) * 14) * 0.12 * (1 - morf)) : 0);
  const rp = T.c_gagCS(R, 242, 86, t, { tipo: 'persiana', baja, escala: 1 });
  // la persiana se hace vela: las tablillas se tiñen de rojo y se abren en abanico alrededor de un palo
  if (morf > 0) {
    const L = (p, q) => [Math.round(lerp(p[0], q[0], morf)), Math.round(lerp(p[1], q[1], morf))];
    const a0 = L([226, 44], [218, 30]), a1 = L([258, 44], [258, 42]), a2 = L([258, 58], [266, 90]), a3 = L([226, 58], [214, 86]);
    const roj = [K('#6a1810'), K('#b8341e'), K('#e0583a')];
    R.linea(238, Math.round(lerp(44, 22, morf)), 238, 96, K('#4a2a12')); R.linea(239, Math.round(lerp(44, 22, morf)), 239, 96, K('#8a5a2a'));
    R.poligono([a0, a1, a2, a3], (x, y) => { const v = (y - a0[1]) / Math.max(1, a3[1] - a0[1]); return Math.round(v * 9 + (x - a0[0]) * 0.05) % 2 === 0 && (y % 5) === 0 ? K('#e8c070') : (x + y) % 11 === 0 ? roj[2] : roj[1]; });
    R.linea(a0[0], a0[1], a1[0], a1[1], roj[0]); R.linea(a1[0], a1[1], a2[0], a2[1], roj[0]); R.linea(a2[0], a2[1], a3[0], a3[1], roj[0]); R.linea(a3[0], a3[1], a0[0], a0[1], roj[0]);
    if (morf > 0.8) { const w = Math.round(Math.sin(t * 9) * 1); R.poligono([[238, 22], [230 + w, 25], [238, 28]], K('#e0b828')); }
  }
  // Atom: entra, señala el junco de tiza, se ríe del «clumsy», va a la ventana, sube a la mesa de un salto y tira del cordón
  const e1 = ease(tramo(t, 0.25, junk - 0.1)), e2 = ease(tramo(t, clumsy + 0.45, sails - 0.75)), sb = tramo(t, sails - 0.7, sails - 0.15);
  let ax = Math.round(e2 > 0 ? lerp(150, 222, e2) : lerp(30, 150, e1)), ay = 160;
  if (sb > 0) { ax = Math.round(lerp(222, 240, sb)); ay = Math.round(lerp(160, 134, sb) - Math.sin(sb * Math.PI) * 14); }
  const andando = (e1 > 0 && e1 < 1) || (e2 > 0 && e2 < 1);
  const tira = t > sails - 0.15;
  const pose = andando ? 'camina' : sb > 0 && sb < 1 ? 'brazos' : tira && morf <= 0.2 ? 'sostiene' : morf > 0.2 ? 'brazos' : t > junk - 0.1 && t < clumsy + 0.4 ? 'senala' : 'quieto';
  const ra = AT.atom(R, ax, ay, t, { s: 1.4, dir: e2 > 0 || sb > 0 ? 1 : t > junk - 0.1 && t < clumsy + 0.4 ? -1 : 1, pose, cara: morf > 0.2 ? 'sorpresa' : t > clumsy && t < clumsy + 0.6 ? 'guino' : 'sonrisa', habla: t > clumsy - 0.2 && t < clumsy + 0.5 ? 0.8 : 0 });
  // el cordón con su borla: cuelga junto a la ventana; desde «sails» Atom lo tiene en la mano
  const [cx, cy] = rp.cordon ?? [256, 70];
  const tirando = (t > sails && t < sails + 0.45) || (t > battens - 0.05 && t < battens + 0.2);
  const [bx, by] = tira && morf < 0.3 ? [ra.mano[0], ra.mano[1] + (tirando ? 3 : 0)] : [cx + 2, 118];
  if (morf < 0.6) { R.linea(cx, cy, bx, by, K('#c8a058')); R.linea(cx + 1, cy, bx + 1, by, K('#8a6a30')); R.rect(bx - 1, by, bx + 1, by + 3, K('#d8402a')); R.pset(bx, by + 4, K('#a02a1a')); R.pset(bx - 1, by + 4, K('#a02a1a')); R.pset(bx + 1, by + 4, K('#a02a1a')); }
  if ((morf > 0.3 && morf < 1) || (t > battens + 0.75 && t < battens + 1.2)) R.icono('!', ax + 10, ay - 46, K('#ffe070'), K('#1a1020'), 1);
  T.estudioDelante(R, t, o);
};

// 2 · el junco grande en la mar gris: las velas se pliegan como la persiana y aguantan rotas
const p2 = (t) => {
  const o = { encuadre: 'flota', camara: 'cerca', hora: 'gris', x: -400 };
  T.costa(R, t, o);
  const racha = Math.max(0, Math.min(1, tramo(t, wind - 0.4, wind) - tramo(t, keep, keep + 0.6)));
  let pl = ease(tramo(t, fold, blind + 0.3)) * 0.82;
  if (t > keep) pl = 0.82 * (1 - ease(tramo(t, keep, shape + 0.4)));
  const x = 160, agua = 136 + Math.round(Math.sin(t * 0.9) * 1);
  const r = T.c_junco(R, x, agua, t, { escala: 1, dir: 1, luz: 'gris', estela: 1, pliega: pl, inclina: -0.04 * racha + Math.sin(t * 3) * 0.01 * racha, k: 7 });
  // la vela rota de «torn»: un desgarrón en la mayor que aletea, y la vela sigue tensa
  if (t > torn - 0.15) { const g = ease(tramo(t, torn - 0.15, torn + 0.2)), tx = x - 26, ty = agua - 70, n = Math.round(g * 16);
    for (let i = 0; i < n; i++) { const yy = ty + i, xx = tx + Math.round(i * 0.6 + ((i * 7) % 3) - 1), w = 1 + Math.round(Math.sin(i / 16 * Math.PI) * 2); for (let q = 0; q <= w; q++) R.pset(xx + q, yy, q % 2 ? K('#9aa4ac') : K('#7a848c')); R.pset(xx - 1, yy, K('#3a1410')); R.pset(xx + w + 1, yy, K('#3a1410')); }
    if (g >= 1) { const fl = Math.round(Math.sin(t * 16) * 3); R.poligono([[tx + 4, ty + 4], [tx + 12 + fl, ty + 7], [tx + 5, ty + 12]], K('#a8301c')); R.linea(tx + 4, ty + 4, tx + 12 + fl, ty + 7, K('#e06040')); R.pset(tx + 12 + fl, ty + 7, K('#3a1410')); } }
  // dos marineros tiran de las drizas mientras pliegan
  const sx = [146, 170];
  sx.forEach((px, i) => { const su = r.sueloEn ? r.sueloEn(px + 7) : r.cubierta, tirando = (t > fold - 0.1 && t < blind + 0.4) || (t > keep - 0.1 && t < shape + 0.5), h = tirando && Math.sin(t * 7 + i * 2) > 0 ? 3 : 0;
    const hx = px + (i ? -2 : 14), hy = su - 16 + h;
    R.linea(hx, hy, x - 2, agua - 88, K('#4a3a2a'));
    R.actor(i ? EL.pirataMujerCS : EL.pirataCS, px, su, t, { dir: i ? -1 : 1, sostiene: [hx, hy], sorpresa: racha > 0.5 && i === 0, enfado: racha > 0.5 && i === 1, sonrisa: t > torn + 0.4 }); });
  // las rachas: rayas de viento y rociones que cruzan
  if (racha > 0) { for (let k = 0; k < 16; k++) { const f = (t * 1.8 + k * 0.137) % 1, yy = 30 + (k * 37) % 120, xx = Math.round(330 - f * 360);
      if (h01(k) < racha && !(xx > 270 && yy < 46)) R.linea(xx, yy, xx + 10 + (k % 3) * 4, yy, (xx + yy) % 2 ? K('#e8eef0') : K('#c0c8cc')); }
    for (let k = 0; k < 6; k++) { const f = (t * 1.3 + k / 6) % 1; R.disco(Math.round(x + 50 - f * 80), Math.round(agua - 4 - Math.sin(f * Math.PI) * 14), 1 + (k % 2), K('#f0f6f8')); } }
  T.costaDelante(R, t, { ...o, x: 160 });
};
const h01 = (k) => { const s = Math.sin(k * 127.1) * 43758.5453; return s - Math.floor(s); };

// 3 · la maqueta en corte: los tabiques, los nudillos y la bodega de proa que se inunda
const p3 = (t) => {
  const inunda = ease(tramo(t, floods - 0.3, floods + 0.9));
  const o = { encuadre: 'corte', inunda };
  const r = T.junco(R, t, o);
  // en «divided» brilla cada tabique, uno detrás de otro
  const tab = r.tabiques || [];
  tab.forEach((tb, i) => { const [tx, y0, y1] = Array.isArray(tb) ? tb : [tb, 104, 142]; const t0 = divided + i * 0.13, u = tramo(t, t0, t0 + 0.35);
    if (u > 0 && u < 1) for (let y = y0; y <= y1; y++) if ((y + Math.floor(u * 6)) % 2 === 0) { R.pset(tx, y, K('#fff2a0')); R.pset(tx + 1, y, K('#ffe070')); } });
  // Atom llega desde la izquierda, señala y golpea con los nudillos el tabique en «solid walls»
  const e = ease(tramo(t, P3 + 0.05, divided + 0.3));
  const ax = Math.round(lerp(-10, 122, e));
  const golpe = (t > solid - 0.1 && t < walls + 0.5), toc = golpe && ((t - solid + 0.1) % 0.42) < 0.12;
  const mira = t > floods - 0.2;
  const rA = AT.atom(R, ax + (toc ? 2 : 0), 158, t, { s: 1.5, dir: 1, pose: e > 0 && e < 1 ? 'camina' : golpe ? 'sostiene' : mira ? (t > floods + 1 ? 'saluda' : 'senala') : t > divided ? 'senala' : 'quieto', cara: mira && t < floods + 0.9 ? 'sorpresa' : 'sonrisa' });
  if (toc) { const [hx, hy] = rA.mano; for (const [dx, dy] of [[3, -3], [4, 0], [3, 3], [5, -5], [6, 0], [5, 5]]) R.pset(Math.round(hx + dx), Math.round(hy + dy), K('#ffffff')); }
  if (t > floods + 0.9 && t < floods + 1.6) R.icono('!', 268, 86, K('#ffe070'), K('#1a1020'), 1);
  T.juncoDelante(R, t, o);
};

// 4 · la cubierta del mercante europeo: el carpintero ve pasar el junco
const p4 = (t) => {
  const o = { camara: 'cerca' };
  T.barcoIngles(R, t, o);
  // el junco que pasa por detrás de la borda (recortado al hueco entre la verga y la regala, antes del palo)
  R.recorte([0, 54, 204, 115]);
  T.c_junco(R, Math.round(lerp(236, 92, tramo(t, P4, P4 + 6))), 113, t, { escala: 0.42, dir: -1, luz: 'dia', estela: 1, k: 11 });
  R.recorte(null);
  // el marinero friega la cubierta con la lampazo, de un lado a otro
  const fx = Math.round(190 + Math.sin(t * 1.6) * 14);
  const rm = R.actor(EL.marineroBritCS, fx, 160, t, { dir: Math.cos(t * 1.6) > 0 ? 1 : -1, anda: true, sostiene: [fx + 7 + Math.round(Math.sin(t * 1.6) * 4), 150] });
  { const [hx, hy] = rm.mano; R.linea(hx, hy, hx + 2, hy + 10, K('#8a6a3a')); for (let i = -3; i <= 3; i++) R.linea(hx + 2 + i, hy + 10, hx + 2 + i + Math.round(Math.sin(t * 9 + i)), hy + 13, K('#d8d0b8')); }
  // el carpintero, en la borda con su martillo: mira el junco, se vuelve, se rasca y le salta la idea
  const vuelve = t > european, rasca = t > centuries - 0.1 && t < copy, ide = t > idea - 0.3;
  const rc = R.actor(EL.marineroBrit2CS, 104, 150, t, { dir: vuelve ? -1 : 1, sostiene: rasca ? [113, 120] : ide ? false : true, dedo: ide, sorpresa: t > afloat && t < afloat + 0.9, triste: rasca, sonrisa: ide, habla: t > european && t < centuries && Math.sin(t * 8) > 0 });
  if (!rasca && !ide) { const [hx, hy] = rc.mano; R.linea(hx, hy, hx + (vuelve ? -5 : 5), hy - 5, K('#6a4a28')); R.rect(hx + (vuelve ? -7 : 4), hy - 7, hx + (vuelve ? -4 : 7), hy - 5, K('#5a5a64')); }
  if (rasca && Math.sin(t * 14) > 0) R.pset(118, 118, K('#ffffff'));
  if (ide) R.icono('!', 111, 98, K('#ffe070'), K('#1a1020'), 1);
  // Atom luciérnaga junto al farol, que se acerca al carpintero en «idea»
  const v = ease(tramo(t, idea - 0.4, idea + 0.4));
  AT.luciernaga(R, lerp(244, 134, v) + Math.sin(t * 2) * 2, lerp(94, 104, v) + Math.sin(t * 2.7) * 2, t, { dir: -1, cara: ide ? 'sonrisa' : 'normal' });
  T.barcoInglesDelante(R, t, o);
};

const efectos = [[0.3, 'pasos'], [junk, 'golpecito'], [sails, 'papel'], [stiffened, 'papel'], [battens + 0.05, 'boing'], [battens + 0.4, 'whoosh'],
  [fold, 'papel'], [wind - 0.2, 'rafaga'], [rough + 0.2, 'ola'], [torn, 'viento'],
  [solid, 'toc'], [solid + 0.42, 'toc'], [floods, 'burbujas'],
  [P4 + 0.3, 'ola'], [centuries, 'tic'], [idea, 'pop']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4]], { efectos, año: 1805 });
''')
