E = {}

# ── utilidades comunes a las dos escenas (color, sombras de contacto, objetos pequeños) ──
KIT = r'''
const K = hex('#1a1424'), SJ = T.SJ;
const hh = (x, y, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const mix = (a, b, f) => { const r = (a & 255) + ((b & 255) - (a & 255)) * f, g = ((a >> 8) & 255) + (((b >> 8) & 255) - ((a >> 8) & 255)) * f, bl = ((a >> 16) & 255) + (((b >> 16) & 255) - ((a >> 16) & 255)) * f;
  return (0xff000000 | (Math.round(bl) << 16) | (Math.round(g) << 8) | Math.round(r)) >>> 0; };
const ease = (u) => u * u * (3 - 2 * u);
const rd = Math.round;
const luma = (c) => 0.3 * (c & 255) + 0.59 * ((c >> 8) & 255) + 0.11 * ((c >> 16) & 255);
// sombra de contacto (elipse oscura bajo los pies)
const sombraPie = (cx, y, rx, a = 0.45) => { const B = R.buf; for (let x = rd(cx - rx); x <= rd(cx + rx); x++) for (const yy of [y, y + 1]) { if (x < 0 || x > 319 || yy < 0 || yy > 179) continue; const d = Math.abs(x - cx) / rx; if (d <= 1 && (yy === y || d < 0.7)) B[yy * 320 + x] = mix(B[yy * 320 + x], K, a * (1 - d * 0.5)); } };
// un chibi del reparto con su sombra pegada a los pies (x = borde izquierdo del sprite de 15 px)
const actor = (d, x, s, t, o = {}, sombra = true) => { if (sombra) sombraPie(x + 7, s, 6); return R.actor(d, rd(x), rd(s), t, o); };
// Atom de pie (x = el centro), con su sombra
const atom = (x, s, t, o = {}, sombra = true) => { if (sombra) sombraPie(x, s, 5 * (o.s ?? 1)); return T.AT.atom(R, rd(x), rd(s), t, o); };
// tiñe una caja hacia un color
const tintar = (x0, y0, x1, y1, c, a) => { const B = R.buf; for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) { const i = y * 320 + x; B[i] = mix(B[i], c, a); } };
// guarda una franja del fondo y la vuelve a pegar (lo que va delante de los personajes y el decorado no trae)
const guardar = (x0, y0, x1, y1) => { const B = R.buf, s = []; for (let y = y0; y <= y1; y++) s.push(B.slice(y * 320 + x0, y * 320 + x1 + 1)); return () => { const D = R.buf; s.forEach((f, j) => D.set(f, (y0 + j) * 320 + x0)); }; };
// el farol de mano (asa, chapa, cristal con la llama) colgado de la mano (x, y)
const farolMano = (x, y, t, luz = 0.35) => { x = rd(x); y = rd(y);
  R.halo(x + 0.5, y + 6, 20, [hex('#3a2a28'), hex('#8a6a40'), hex('#e0b060')], luz);
  R.pset(x, y, K); R.pset(x + 1, y, K); R.rect(x - 2, y + 1, x + 3, y + 1, K); R.rect(x - 2, y + 2, x + 3, y + 8, K);
  R.rect(x - 1, y + 3, x + 2, y + 7, Math.floor(t * 9) % 4 ? hex('#ffd870') : hex('#ffe9a0')); R.pset(x, y + 5, hex('#fff6d0')); R.rect(x - 2, y + 9, x + 3, y + 9, hex('#5a4a3a')); };
// el tricornio (x el centro, y la base del ala), negro con galón dorado, a escala s
const TRI = ['....kkkkk....', '..kkkddddkk..', '.kddddddddlk.', 'kkkkkkkkkkkkk', 'ggggggggggggg'];
const tricornio = (x, y, s = 1) => { const col = { k: K, d: hex('#2e2836'), l: hex('#5a5266'), g: hex('#d8b048') };
  TRI.forEach((f, j) => [...f].forEach((ch, i) => { if (ch === '.') return; const X = rd(x + (i - 6.5) * s), Y = rd(y + (j - 4) * s); R.rect(X, Y, X + Math.ceil(s) - 1, Y + Math.ceil(s) - 1, col[ch]); })); };
'''

E['sj-velas'] = ('Las cuatro velas', '''// SJ-VELAS (frases 10–11), 8 de junio de 1708, sin cartela; la barra marca 1708. Ocho planos, cada uno con su acción
// en la palabra que toca (la voz inglesa manda):
// 1. [0–6,2] el castillo de proa a mediodía: el marinero de guardia cruza hacia la proa mirando el mar; en «lookouts» se
//    para, en «spot» señala y las cuatro velas inglesas asoman en el horizonte («four … sails»); el de la campana la tañe;
// 2. [6,2–13,3] el combés (GAG 3, EL CATALEJO): el vigía de la cofa señala; Atom se lleva el catalejo al ojo al revés
//    («wind») y en el círculo de la lente las velas salen diminutas («?»); le da la vuelta («three warships») y la lente se
//    llena de velas enormes («fire ship»); da un salto y corre a esconderse detrás del barril, de donde asoma temblando
//    («Commodore Charles Wager»); un marinero corre a su cañón y lo empuja hacia la porta;
// 3. [13,3–17,9] la carta a la luz del día: entran las cuatro fichas inglesas, ligeras, y Atom las cuenta con el dedo
//    («Three warships»: 1, 2, 3 y un «3» grande; el brulote, sin número); se vuelve a las siete fichas españolas, gordas y
//    cargadas («seven»: 1…7 y un «7» grande) y en «sounds easy» sale el «>» entre los dos («7 > 3») y Atom levanta los brazos;
// 4. [17,9–22,3] la bodega llena hasta los baos: el último fardo baja colgado por la escotilla y el estibador lo guía hasta
//    lo alto de la pila («warehouses»); en «overloaded» crujen los baos, cae polvo y un saco rueda de lo alto: el otro
//    estibador da un salto atrás («!»); el farol se mece despacio («slow»);
// 5. [22,3–28,3] el mar de Barú al atardecer, de lejos: las velas inglesas llegan con el viento a favor («built only to
//    fight») y en «Expedition» el navío del comodoro se pone al costado del San José; el primer fogonazo en «Wager's ship»;
// 6. [28,3–34,8] desde la verga de gavia, de noche: el Expedition al costado dispara; un marinero lo señala («goes after
//    the San José») y el otro señala abajo, a la escotilla del tesoro («treasure»); en «pound each other» las dos baterías
//    se cañonean, el humo iluminado cruza el cielo y los dos se agachan agarrados a la verga;
// 7. [34,8–39,1] desde la cubierta de otro galeón, de noche: los marineros hablan entre ellos; en «see» se vuelven y
//    señalan; DOS DESTELLOS naranjas en el San José, lejos: el primero en «fire» (golpe) y el segundo en «aboard it»; la luz
//    naranja les da en la cara; otro llega corriendo con un farol;
// 8. [39,1–45,9] la carta rasante a la luz temblorosa de la lámpara: la ficha del San José se vuelca junto a Barú en
//    «sinks», con el punto de luz y sus ondas; en su sitio queda una crucecita y, en tinta, «600» («six hundred people»);
//    Atom (al doble), de pie sobre la carta, se quita el tricornio y se lo lleva al pecho en «Santillán». Nada de gente.''', KIT + r'''
const a = (f) => en('velas', f), b = (f) => en('fuego', f);
// cortes en la palabra que abre cada plano (tiempos de linea.json): coming, Three, but, while, goes, Then, and
const P2 = a(0.2328), P3 = a(0.5228), P4 = a(0.7087), P5 = a(0.8884), P6 = b(0.1533), P7 = b(0.492), P8 = b(0.7179);

// ── 1 · el castillo de proa: las cuatro velas ──
const p1 = (t) => {
  const vi = tramo(t, a(0.182), a(0.226));   // «four … English sails»
  T.galeon(R, t, { encuadre: 'cubierta', camara: 'cerca', luz: 'dia', velasInglesas: vi, tamVelas: 1.5 });
  // el de la campana, a la izquierda: espera con la mano en el cabo y, cuando el otro señala, la tañe
  const tane = t > a(0.175) && t < a(0.225), tir = tane ? rd(Math.abs(Math.sin(t * 9)) * 3) : 0;
  actor(SJ.marinero2SJ, 104, 156, t, { dir: -1, sostiene: [97, 122 + tir], sorpresa: t > a(0.2) });
  // el marinero de guardia cruza hacia la proa mirando el mar; en «lookouts» se para; en «spot» señala las velas
  const u = tramo(t, 0.5, a(0.148)), x = rd(lerp(126, 176, ease(u)));
  actor(SJ.marineroSJ, x, 156, t, { dir: 1, anda: u > 0 && u < 1, dedo: t > a(0.166), sorpresa: t > a(0.19) && t < a(0.212), habla: t > a(0.212) && Math.sin(t * 9) > 0 });
  if (t > a(0.19) && t < a(0.212)) R.icono('!', x + 6, 118 + rd(Math.sin(t * 8)), hex('#fff4c8'), K, 2);
  T.galeonDelante(R, t, { encuadre: 'cubierta', camara: 'cerca', luz: 'dia' });
};

// ── 2 · el combés: el gag del catalejo ──
const lente = R.nuevo();
const ALZA = a(0.262), DUDA = a(0.29), GIRA0 = a(0.328), GIRA1 = a(0.346), SUSTO = a(0.362), HUYE = a(0.378), ESCONDE = a(0.405), ASOMA = a(0.43), AGACHA = a(0.475);
const p2 = (t) => {
  T.galeon(R, t, { encuadre: 'cubierta', luz: 'dia', vigia: true, velasInglesas: 1 });
  // un marinero corre a su cañón en «warships» y lo empuja hacia la porta
  const run = tramo(t, a(0.33), a(0.385)), rx = lerp(-18, 128, ease(run)), rs = lerp(176, 146, ease(run));
  actor(SJ.marinero3SJ, rx, rs, t, { dir: 1, anda: run > 0 && run < 1, sostiene: run >= 1 ? [rx + 20, rs - 15 + rd(Math.sin(t * 6))] : undefined });
  // ATOM (al doble) con el catalejo
  const S = 2, huida = tramo(t, HUYE, ESCONDE), ax = lerp(192, 236, ease(huida)), salto = t > SUSTO && t < HUYE ? rd(Math.sin((t - SUSTO) / (HUYE - SUSTO) * Math.PI) * 8) : 0;
  const tiembla = t > ESCONDE ? (Math.floor(t * 18) % 2 ? 1 : 0) : 0;
  // detrás del barril: agachado (solo asoman las órbitas), en «Commodore» asoma los ojos y en «Wager» vuelve a agacharse
  const asoma = t > ESCONDE ? ease(tramo(t, ASOMA, ASOMA + 0.3)) * (1 - ease(tramo(t, AGACHA, AGACHA + 0.25))) : 0;
  const suelo = t > ESCONDE ? lerp(170, 160, asoma) : 158 - salto;
  const alOjo = t > ALZA && t < HUYE;
  const cara = t > SUSTO ? 'sorpresa' : t > DUDA ? 'normal' : 'sonrisa';
  const r = atom(ax + tiembla, suelo, t, { s: S, dir: huida > 0 && huida < 1 ? 1 : -1, pose: huida > 0 && huida < 1 ? 'camina' : t > ESCONDE ? 'quieto' : 'sostiene', cara }, t < SUSTO || t > ESCONDE);
  if (t < HUYE) {
    const gira = tramo(t, GIRA0, GIRA1), alreves = gira < 0.5;
    if (alOjo) {   // el ocular en el ojo de Atom; al girarlo da media vuelta en el aire
      const ang = 0.18 + Math.sin(gira * Math.PI) * 1.3, ox = r.centro[0] - 3 * S, oy = r.centro[1], hx = ox - 7 * S * Math.cos(ang), hy = oy - 7 * S * Math.sin(ang);
      T.c_gag(R, hx, hy, t, { que: 'catalejo', escala: S, dir: -1, ang, alreves, brillo: gira > 0.9 && t < GIRA1 + 0.5 ? 1 : 0 });
    } else T.c_gag(R, r.mano[0], r.mano[1], t, { que: 'catalejo', escala: S, dir: -1, ang: -0.2 });
  }
  if (t > DUDA && t < GIRA0) R.icono('?', rd(ax) + 6, 112 + rd(Math.sin(t * 5)), hex('#fff4c8'), K, 2);
  if (t > SUSTO && t < HUYE + 0.2) R.icono('!', rd(ax) + 8, 108 - salto, hex('#fff4c8'), K, 2);
  // lo que se ve por la lente: un círculo con el horizonte (las velas diminutas al revés; enormes al derecho)
  const bub = tramo(t, ALZA + 0.15, ALZA + 0.45) * (1 - tramo(t, HUYE - 0.1, HUYE + 0.2));
  if (bub > 0) {
    const tam = lerp(0.3, 3, ease(tramo(t, GIRA1, GIRA1 + 0.45)));
    const prev = R.usar(lente); T.galeon(R, t, { encuadre: 'cubierta', camara: 'cerca', luz: 'dia', velasInglesas: 1, tamVelas: tam }); R.usar(prev);
    const B = R.buf, cx = 112, cy = 62, rr = Math.max(2, rd(31 * ease(bub)));
    for (let j = -rr - 2; j <= rr + 2; j++) for (let i = -rr - 2; i <= rr + 2; i++) { const d = Math.hypot(i, j), X = cx + i, Y = cy + j; if (d > rr + 2) continue;
      B[Y * 320 + X] = d > rr + 0.5 ? (d > rr + 1.5 ? K : hex('#c8a040')) : d > rr - 0.5 ? K : lente[(86 + j) * 320 + 206 + i]; }
    // el reflejo curvo del cristal y la línea de puntos que lo une al catalejo
    for (let k = 0; k < 7; k++) { const an = -2.4 + k * 0.12; R.pset(rd(cx + Math.cos(an) * (rr - 4)), rd(cy + Math.sin(an) * (rr - 4)), hex('#ffffff')); }
    if (bub > 0.9) for (let k = 1; k < 8; k++) if (k % 2) R.pset(rd(lerp(cx + rr * 0.75, ax - 30, k / 8)), rd(lerp(cy + rr * 0.7, r.centro[1] - 6, k / 8)), hex('#fff4c8'));
  }
  T.galeonDelante(R, t, { encuadre: 'cubierta', luz: 'dia' });
};

// ── 3 · la carta: 3 contra 7 ──
const ING = [[206, 98], [226, 116], [206, 134]], BRU = [230, 148];
const ESP = [[112, 94], [134, 90], [156, 96], [116, 116], [140, 112], [114, 138], [138, 134]];
const CI = (k) => a(0.545 + k * 0.012), CE = (k) => a(0.602 + k * 0.0058);
const p3 = (t) => {
  T.carta(R, t, { luz: 'dia' });
  const entra = ease(tramo(t, P3, a(0.543)));
  const cosas = [];
  ING.forEach(([x, y], k) => cosas.push([y, () => T.c_ficha(R, x + rd((1 - entra) * (40 + k * 8)), y, t, { tipo: 'ingles', escala: 1.15, dir: -1, brillo: t > CI(k) && t < CI(k) + 0.5 ? 1 : 0 })]));
  cosas.push([BRU[1], () => T.c_ficha(R, BRU[0] + rd((1 - entra) * 66), BRU[1], t, { tipo: 'incendiario', escala: 1.15, dir: -1 })]);
  ESP.forEach(([x, y], k) => cosas.push([y, () => T.c_ficha(R, x, y, t, { tipo: 'galeon', escala: 1.15, dir: 1, brillo: t > CE(k) && t < CE(k) + 0.35 ? 1 : 0 })]));
  // Atom de pie sobre el Atlántico, entre las dos flotas: cuenta a los ingleses, luego a los españoles, y se alegra
  const mira = t < a(0.598) ? 1 : t < a(0.657) ? -1 : 1, feliz = t > a(0.659);
  cosas.push([128, () => atom(180, 128, t, { s: 1.5, dir: mira, pose: feliz ? 'brazos' : t > a(0.54) && t < a(0.652) ? 'senala' : 'quieto', cara: feliz ? 'sonrisa' : 'normal' })]);
  cosas.sort((p, q) => p[0] - q[0]).forEach((c) => c[1]());
  // la cuenta: cada número salta encima de su ficha y se va; los totales se quedan en grande
  const tinta = hex('#3a2418');
  ING.forEach(([x, y], k) => { const u = t - CI(k); if (u > 0 && u < 0.7) R.numero(String(k + 1), x, y - 28 - rd(Math.min(1, u * 5) * 3), { centro: true, color: tinta }); });
  ESP.forEach(([x, y], k) => { const u = t - CE(k); if (u > 0 && u < 0.5) R.numero(String(k + 1), x, y - 28 - rd(Math.min(1, u * 6) * 3), { centro: true, color: hex('#8a1e1a') }); });
  const g3 = tramo(t, CI(2) + 0.3, CI(2) + 0.6), g7 = tramo(t, CE(6) + 0.3, CE(6) + 0.6), gm = tramo(t, a(0.659), a(0.672));
  if (g3 > 0) R.numero('3', 216, rd(lerp(70, 66, g3)), { tam: 16, centro: true });
  if (g7 > 0) R.numero('7', 134, rd(lerp(70, 66, g7)), { tam: 16, centro: true });
  if (gm > 0) R.numero('>', 176, rd(lerp(70, 66, gm)), { tam: 16, centro: true });   // 7 > 3, de izquierda a derecha
  T.cartaDelante(R, t, { luz: 'dia' });
};

// ── 4 · la bodega llena hasta los baos ──
const luzB = (x, y) => Math.max(0.22, Math.min(1, 1.2 - Math.hypot(x - 139, (y - 98) * 1.3) / 120));
const OSC = hex('#140c08');
const oscu = (c, L) => mix(c, OSC, (1 - L) * 0.6);
// un fardo de lona atado (x0, y0 la esquina de arriba): cuatro tonos, la cuerda en cruz, la trama y la marca del mercader
const LONAS = [['#dcc49a', '#b8996a', '#8a6c46', '#5a442c'], ['#c8c0a0', '#a49c78', '#7a7458', '#4e4a38'], ['#d8b890', '#b48c62', '#8a6440', '#5a3e28']];
const fardo = (x0, y0, w, h, k) => { const L = luzB(x0 + w / 2, y0 + h / 2), C4 = LONAS[k % 3].map(hex), cu = hex('#4a3420');
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { if ((x === 0 || x === w - 1) && (y === 0 || y === h - 1)) continue;
    let c = x === 0 || x === w - 1 || y === 0 || y === h - 1 ? K : C4[y < 2 ? 0 : y < h * 0.5 ? 1 : y < h * 0.85 ? 2 : 3];
    if (c !== K && x === 1) c = C4[Math.min(3, (y < h * 0.5 ? 1 : 2) + 1)];
    if (c !== K && (x === rd(w * 0.3) || x === rd(w * 0.7) || y === rd(h * 0.55))) c = cu;
    if (c !== K && (x + y * 3 + k) % 7 === 0) c = mix(c, K, 0.18);
    R.pset(x0 + x, y0 + y, oscu(c, L)); }
  if (k % 2 === 0 && w > 13) { const mx = x0 + rd(w * 0.5), my = y0 + 3, m = oscu(hex('#3a2418'), L); R.pset(mx, my, m); R.pset(mx - 1, my + 1, m); R.pset(mx + 1, my + 1, m); R.pset(mx, my + 2, m); } };
// una caja de porcelana de tablas con su refuerzo en diagonal, clavos y paja que asoma
const caja = (x0, y0, w, h, k) => { const L = luzB(x0 + w / 2, y0 + h / 2), M = (k % 3 === 1 ? ['#c09060', '#9a6a40', '#6e4628'] : ['#b89a68', '#947446', '#6a5030']).map(hex);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let c = x === 0 || x === w - 1 || y === 0 || y === h - 1 ? K : y < 3 ? M[0] : (x % 6 === 5) ? M[2] : M[1];
    if (c !== K && y > 3 && Math.abs((x - 1) - (y - 4) * (w - 3) / Math.max(1, h - 5)) < 1) c = M[0];
    if (c !== K && x === w - 2) c = M[2];
    R.pset(x0 + x, y0 + y, oscu(c, L)); }
  for (const nx of [x0 + 2, x0 + w - 3]) R.pset(nx, y0 + 4, oscu(hex('#e8e0d0'), L));
  if (k % 4 === 0) for (let i = 2; i < w - 2; i += 3) R.pset(x0 + i, y0 - 1, oscu(hex('#e8c870'), L)); };
// un saco de cacao, panzudo, atado arriba
const saco = (cx, base, w, h, k) => { const L = luzB(cx, base - h / 2), C = ['#c4a47a', '#9e7e56', '#74583a'].map(hex);
  for (let y = 0; y < h; y++) { const v = y / h, half = Math.max(1, rd(w / 2 * (0.6 + 0.4 * Math.sin(Math.PI * Math.min(1, 0.15 + v))))); for (let x = -half; x <= half; x++) {
    const c = Math.abs(x) === half || y === 0 || y === h - 1 ? K : x < -half / 3 ? C[0] : x < half / 3 ? C[1] : C[2]; R.pset(cx + x, base - h + y, oscu(c, L)); } }
  R.rect(cx - 1, base - h - 2, cx + 1, base - h, oscu(hex('#5a4030'), L)); if (k % 2) R.pset(cx + 2, base - 1, oscu(hex('#3a2010'), L)); };
const bodegaLlena = () => {
  // babor, al fondo: fardos hasta los baos
  for (let r = 0; r < 4; r++) for (let q = 0; q < 2; q++) fardo(56 + q * 15 - (r % 2) * 3, 138 - (r + 1) * 11, 15, 11, r * 3 + q);
  saco(64, 94, 10, 9, 1); saco(78, 93, 10, 8, 2);
  // babor, delante: la pila grande de fardos, hasta el bao de delante, con sacos arriba
  for (let r = 0; r < 7; r++) for (let q = 0; q < 3; q++) { const w = 20 + (hh(r, q, 3) > 0.6 ? 2 : 0); fardo(-6 + q * 21 + (r % 2) * 4, 160 - (r + 1) * 15 + (q === 2 ? 2 : 0), w, 15, 40 + r * 3 + q); }
  saco(10, 55, 14, 10, 3); saco(28, 54, 13, 9, 4); saco(46, 57, 12, 9, 5);
  // estribor, al fondo: cajas de porcelana apiladas
  for (let r = 0; r < 4; r++) for (let q = 0; q < 2; q++) caja(222 + q * 16 + (r % 2) * 2, 140 - (r + 1) * 12, 16, 12, r * 2 + q);
  // estribor, delante: cajas grandes y sacos de cacao encima
  for (let r = 0; r < 6; r++) for (let q = 0; q < 2; q++) caja(262 + q * 24 - (r % 2) * 3, 164 - (r + 1) * 17, 24, 17, 20 + r * 2 + q);
  saco(272, 62, 13, 10, 6); saco(290, 63, 13, 10, 7); saco(306, 62, 12, 10, 8);
  // la pila de debajo de la escotilla, al fondo
  for (let r = 0; r < 3; r++) for (let q = 0; q < 3 - r; q++) fardo(146 + q * 15 + r * 7, 140 - (r + 1) * 10, 15, 10, 70 + r * 3 + q);
};
const p4 = (t) => {
  T.galeon(R, t, { encuadre: 'bodega', luz: 'dia', carga: 0 });
  bodegaLlena();
  // el último fardo baja colgado por la escotilla y queda en lo alto de la pila («warehouses»)
  const baja = ease(tramo(t, P4 + 0.2, a(0.772))), fy = rd(lerp(84, 99, baja)), fx = 161 + rd(Math.sin(t * 2.2) * (1 - baja) * 2);
  R.linea(169, 80, fx + 7, fy, hex('#8a6a40')); R.pset(fx + 7, fy - 1, hex('#5a5a60')); fardo(fx, fy, 15, 10, 99);
  // el estibador lo guía con la mano; luego se limpia el sudor y resopla («slow»)
  const guia = t < a(0.79);
  actor(SJ.estibadorSJ, 134, 160, t, { dir: 1, sostiene: guia ? [158, rd(lerp(120, 112, baja))] : undefined, dedo: !guia && t > a(0.85), sorpresa: t > a(0.821) && t < a(0.845), habla: t > a(0.86) && Math.sin(t * 8) > 0 });
  // en «overloaded» crujen los baos: cae polvo del techo y un saco rueda de lo alto; el otro estibador da un salto atrás
  const cruje = t - a(0.821), sal = tramo(t, a(0.835), a(0.855)), x2 = rd(lerp(192, 204, sal));
  actor(SJ.estibador2SJ, x2, 162, t, { dir: -1, salto: sal > 0 && sal < 1 ? rd(Math.sin(sal * Math.PI) * 4) : 0, sorpresa: t > a(0.83), sostiene: t < a(0.83) ? [x2 - 4, 142] : undefined });
  if (cruje > 0 && cruje < 1.8) for (let k = 0; k < 26; k++) { const x = 60 + rd(hh(k, 1, 31) * 190), y = 70 + rd((cruje - hh(k, 3, 31) * 0.4) * (34 + hh(k, 2, 31) * 30)); if (y > 70 && y < 158) R.pset(x, y, hex(k % 3 ? '#c8a878' : '#f0dcb0')); }
  if (cruje > 0 && cruje < 0.5) for (const x of [96, 150, 214]) R.linea(x - 8, 72 + rd(Math.sin(t * 60) * 1), x + 8, 72, hex('#f0dcb0'));
  const cae = tramo(t, a(0.823), a(0.845)), sx = rd(lerp(196, 214, cae)), sy = rd(lerp(98, 158, cae * cae));
  if (cae > 0) { sombraPie(sx, 159, 5, 0.35 * cae); R.disco(sx, sy - 3, 5, K); R.disco(sx, sy - 3, 4, hex('#8a6a3a')); R.pset(sx - 2, sy - 5, hex('#b08a50')); R.rect(sx - 1, sy - 9, sx + 1, sy - 7, hex('#5a3a20')); }
  if (t > a(0.83) && t < a(0.86)) R.icono('!', x2 + 5, 124, hex('#fff4c8'), K, 2);
  T.galeonDelante(R, t, { encuadre: 'bodega', luz: 'dia' });
};

// ── 5 · el mar de Barú al atardecer: llegan los ingleses ──
const p5 = (t) => {
  const ing = ease(tramo(t, P5 + 0.2, b(0.10)));
  T.baru(R, t, { encuadre: 'combate', luz: 'atardecer', ingleses: ing, fogonazos: tramo(t, b(0.093), b(0.15)) * 0.25 });
};

// ── 6 · desde la verga de gavia: se cañonean ──
const humoCielo = (t, fl) => { for (let k = 0; k < 7; k++) { const x = ((k * 71 + 40 - (t - P6) * (5 + k)) % 380 + 380) % 380 - 30, y = 48 + ((k * 13) % 34) + rd(Math.sin(t * 0.7 + k) * 1.5), w = 7 + ((k * 5) % 4) * 2;
  const c0 = mix(hex('#2a2632'), hex('#e08a40'), 0.25 * fl), c1 = mix(hex('#3a3440'), hex('#f0a050'), 0.3 * fl), c2 = mix(hex('#4a4450'), hex('#ffc070'), 0.35 * fl);
  for (let q = 0; q < 3; q++) R.disco(rd(x + q * w * 0.7), y - (q === 1 ? 3 : 0), w * 0.55, c0);
  for (let q = 0; q < 3; q++) R.disco(rd(x + q * w * 0.7) - 1, y - (q === 1 ? 3 : 0) - 1, w * 0.45, c1);
  R.disco(rd(x + w * 0.7) - 2, y - 5, w * 0.25, c2); } };
const p6 = (t) => {
  const fog = 0.25 + tramo(t, b(0.355), b(0.372)) * 0.75;
  T.galeon(R, t, { encuadre: 'gavias', fogonazos: fog });
  const fl = t > b(0.367) ? Math.max(0, Math.sin(t * 7)) : 0.2;
  humoCielo(t, fl);
  const duck = t > b(0.37) ? 3 : 0;
  // el de la izquierda señala al Expedition («goes after»); el de la derecha señala abajo, la escotilla del tesoro («treasure»)
  actor(SJ.marineroSJ, 116, 96 + duck, t, { dir: -1, dedo: t > b(0.158) && t < b(0.36), sorpresa: t > b(0.36), habla: t > b(0.19) && t < b(0.24) && Math.sin(t * 8) > 0 }, false);
  const teso = t > b(0.245) && t < b(0.34);
  actor(SJ.marinero2SJ, 160, 96 + duck, t, { dir: teso ? -1 : 1, sostiene: teso ? [150, 104] : [176, 89], sorpresa: t > b(0.36), habla: teso && Math.sin(t * 8) > 0 }, false);
  T.galeonDelante(R, t, { encuadre: 'gavias', fogonazos: fog });
};

// ── 7 · desde otro galeón: dos destellos ──
// o.fuego hace sus dos destellos hacia 0,3 y 0,65: el primero en «fire» y el segundo en «aboard»
const FIRE = b(0.627), ABOARD = b(0.665), fuego = (t) => Math.max(0, 0.3 + (t - FIRE) * 0.35 / (ABOARD - FIRE));
const p7 = (t) => {
  const fu = fuego(t);
  T.baru(R, t, { encuadre: 'combate', camara: 'cerca', luz: 'noche', fuego: fu, fogonazos: 0.4 * (1 - tramo(t, FIRE, ABOARD)) });
  const ven = t > b(0.612), fl = Math.max(0, 1 - Math.abs(t - FIRE) * 2.5, 1 - Math.abs(t - ABOARD) * 2.5);
  // los tres de la borda charlan; en «see» se vuelven y señalan; en «fire», el susto
  actor(SJ.marinero3SJ, 70, 168, t, { dir: 1, dedo: ven, sorpresa: t > FIRE, habla: t > b(0.54) && t < b(0.61) && Math.sin(t * 8) > 0 });
  actor(SJ.vigiaSJ, 110, 168, t, { dir: ven ? 1 : -1, sorpresa: t > FIRE, habla: !ven && Math.sin(t * 7) > 0.3 });
  actor(SJ.marinero2SJ, 150, 168, t, { dir: 1, dedo: t > ABOARD, sorpresa: t > FIRE, triste: t > ABOARD + 0.4 });
  // el del farol llega corriendo por la derecha
  const lx = rd(lerp(330, 206, ease(tramo(t, b(0.56), b(0.64)))));
  const lr = actor(SJ.marineroSJ, lx, 168, t, { dir: -1, anda: lx < 330 && lx > 206, sostiene: [lx - 4, 139], sorpresa: t > FIRE + 0.2 });
  farolMano(lr.mano[0], lr.mano[1], t, 0.4);
  // la luz naranja de los destellos en el cielo y en las caras
  if (fl > 0) { R.halo(186, 107, 70 + 50 * fl, [hex('#3a1a10'), hex('#8a3a18'), hex('#e07a34')], 0.45 * fl); tintar(40, 138, 240, 160, hex('#ff9a48'), 0.22 * fl); }
  T.baruDelante(R, t, { encuadre: 'combate', camara: 'cerca', luz: 'noche' });
};

// ── 8 · la carta rasante: la ficha que cae y la crucecita ──
const SINKS = b(0.7783), N600 = b(0.8266), SANT = b(0.92);
const p8 = (t) => {
  const g = T.carta(R, t, { camara: 'cerca', punto: tramo(t, SINKS + 0.2, SINKS + 1.4) });
  const es = (y) => (g.escala ? g.escala(y) : 1) * 2;
  // los ingleses y la flota alrededor; el Expedition se aparta despacio
  const cosas = [];
  cosas.push([92, () => T.c_ficha(R, 150 - rd(tramo(t, SINKS, P8 + 6.5) * 18), 92, t, { tipo: 'ingles', escala: es(92), dir: 1 })]);
  cosas.push([86, () => T.c_ficha(R, 236, 84, t, { tipo: 'galeon', escala: es(84), dir: -1 })]);
  cosas.push([78, () => T.c_ficha(R, 262, 74, t, { tipo: 'galeon', escala: es(74), dir: -1 })]);
  const cae = tramo(t, SINKS, SINKS + 0.9), cruz = tramo(t, N600 - 0.2, N600 + 0.3);
  if (cruz <= 0) cosas.push([100, () => T.c_ficha(R, 176, 100, t, { tipo: 'galeon', escala: es(100), dir: -1, cae })]);
  else cosas.push([100, () => T.c_ficha(R, 174, 100 + rd((1 - cruz) * 6), t, { tipo: 'cruz', escala: es(100) * 0.85 })]);
  // Atom (al doble), de pie sobre la carta: mira la ficha; se pone triste y en «Santillán» se quita el tricornio
  const quita = tramo(t, SANT, SANT + 0.5);
  cosas.push([150, () => { const r = atom(124, 150, t, { s: 2, dir: 1, pose: quita > 0 ? 'sostiene' : t < SINKS ? 'senala' : 'quieto', cara: t > SINKS + 0.3 ? 'triste' : 'normal' });
    const top = [r.centro[0], r.centro[1] - 11], [hx, hy] = quita > 0 ? [lerp(top[0], r.mano[0], ease(quita)), lerp(top[1], r.mano[1] + 3, ease(quita)) - Math.sin(quita * Math.PI) * 6] : top; tricornio(hx, hy, 2); }]);
  cosas.sort((p, q) => p[0] - q[0]).forEach((c) => c[1]());
  // «600» en tinta junto a la cruz
  const n = tramo(t, N600, N600 + 0.5); if (n > 0) R.numero('600', 204, 128, { centro: true, color: hex('#3a2418'), n: rd(n * 30) });
  T.cartaDelante(R, t, { camara: 'cerca' });
};

const efectos = [[a(0.19), 'campana'], [GIRA0, 'whoosh'], [SUSTO, 'boing'], [CI(0), 'pop'], [CE(0), 'pop'], [a(0.659), 'brillo'],
  [a(0.845), 'golpecito'], [P5 + 0.3, 'viento'], [b(0.095), 'boom'], [b(0.24), 'boom'], [b(0.368), 'boom'], [FIRE, 'boom'], [ABOARD, 'trueno'], [SINKS + 0.5, 'toc']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8]], { efectos, año: 1708 });
''')

E['sj-trinquete'] = ('Los del trinquete', '''// SJ-TRINQUETE (frase 12), junio de 1708; la barra marca 1708. Cuatro planos con ternura, NADA MORBOSO:
// 1. [0–4,9] el tope del trinquete de noche, mirando hacia arriba: siete hombres agarrados a la verga y a la cofa; la vela,
//    encendida de naranja por debajo, se va apagando («survived the sinking»: miran abajo); en «up in the sails» el del
//    extremo trepa por los obenques hasta la cofa y el de arriba le tiende la mano;
// 2. [4,9–9,3] el mar en calma, de lejos («held on all night and most of the next day»): el sol cruza el cielo de la
//    mañana a la tarde, las nubes corren y el palo flota con sus siete siluetas; en «until» asoma por la derecha el bote
//    inglés;
// 3. [9,3–13,5] el costado del Expedition al anochecer: un bote llega remando al pie de la escala con un remero inglés,
//    un farol a proa y tres de los rescatados envueltos en mantas (detrás, el otro bote con el resto); en «picked them
//    up» un marinero les lanza un cabo y el oficial, con el farol en alto, los llama; a lo lejos, el palo ya vacío;
// 4. [13,5–20,4] el tablero de una mesa de Cádiz, de tarde: el retrato pequeño de un padre con su hijo (con su crespón
//    negro); la mano de luto dobla la carta («fighting captain»), la luz de la vela sube en el retrato en «Sebastián Xijón»
//    y el lacre gotea y se sella en «his son Pedro»; motas de polvo en la luz del balcón y una polilla en la vela. Sin
//    caras ni nombres escritos.''', KIT + r'''
const c = (f) => en('trinquete', f);
// cortes: and (held on), as (night fell), Among
const P2 = c(0.2356), P3 = c(0.4537), P4 = c(0.6643);

// ── 1 · el tope del trinquete: los siete ──
const p1 = (t) => {
  const fu = 1 - tramo(t, c(0.04), c(0.14));
  T.galeon(R, t, { encuadre: 'gavias', camara: 'cerca', fuego: fu });
  const verga = guardar(28, 109, 274, 115), cofa = guardar(170, 56, 248, 70);
  const abajo = t > c(0.07) && t < c(0.17);
  // los cuatro del marchapié, agarrados a la verga (la verga se vuelve a pegar delante de su cintura)
  [[SJ.naufragoSJ, 44], [SJ.marinero2SJ, 78], [SJ.naufrago2SJ, 112], [SJ.marinero3SJ, 146]].forEach(([d, x], k) =>
    actor(d, x, 120, t, { dir: k % 2 ? -1 : 1, sostiene: [x + 7 + (k % 2 ? -6 : 6), 107 + rd(Math.sin(t * 2 + k) * 0.6)], sorpresa: abajo && k % 2 === 0, triste: t > c(0.17) && k === 2 }, false));
  // el del extremo de estribor trepa por los obenques hasta la cofa
  const sube = tramo(t, c(0.11), c(0.19)), tx = lerp(234, 226, sube), ty = lerp(120, 70, ease(sube));
  if (sube <= 0 || sube >= 1) actor(SJ.marineroSJ, tx, ty, t, { dir: -1, sostiene: sube <= 0 ? [tx + 2, 107] : [tx - 2, 58], sonrisa: sube >= 1 }, false);
  verga();
  // las manos de los cuatro, agarradas encima de la verga
  // (los antebrazos cruzados encima de la verga, con las manos agarradas al borde)
  [44, 78, 112, 146].forEach((x, k) => { const b = rd(Math.sin(t * 2 + k) * 0.6), ab = abajo && k % 2 === 0 ? 1 : 0;
    for (const [x0, x1, hx] of [[x - 1, x + 5, x - 2], [x + 10, x + 16, x + 17]]) { R.rect(x0, 106 + b + ab, x1, 109 + b, K); R.rect(x0 + 1, 107 + b + ab, x1 - 1, 108 + b, hex('#d8cfbe')); R.rect(hx - 1, 106 + b, hx + 1, 110 + b, K); R.pset(hx, 107 + b, hex('#f0b890')); R.pset(hx, 108 + b, hex('#f0b890')); R.pset(hx, 109 + b, hex('#d08a60')); } });
  // los dos de la cofa: asoman de cintura para arriba; uno tiende la mano al que sube
  actor(SJ.carpinteroSJ, 182, 70, t, { dir: 1, sorpresa: abajo }, false);
  actor(SJ.vigiaSJ, 202, 70, t, { dir: 1, sostiene: t > c(0.12) ? [222, rd(lerp(70, 58, tramo(t, c(0.12), c(0.19))))] : undefined, sonrisa: sube >= 1 }, false);
  cofa();
  if (sube > 0 && sube < 1) actor(SJ.marineroSJ, tx, ty, t, { dir: -1, brazos: true }, false);
};

// ── 2 · el mar en calma: el sol cruza el cielo ──
const p2 = (t) => {
  const u = tramo(t, P2, P3), tt = P2 + (t - P2) * 3;   // el tiempo pasa deprisa: nubes y olas al triple
  T.baru(R, tt, { encuadre: 'trinquete', luz: 'dia', sol: u, palo: 1, bote: tramo(t, c(0.405), P3) * 0.34 });
};

// ── 3 · el costado del Expedition al anochecer: el bote vuelve ──
// la manta sobre los hombros de un rescatado (cx el centro de la cabeza, ny el cuello)
const manta = (cx, ny, k) => { const C3 = [['#a89478', '#8a765c', '#6a5844'], ['#8a8aa0', '#6e6e86', '#52526a'], ['#9a8a6a', '#7c6c50', '#5e503a']][k % 3].map(hex);
  for (let j = 0; j < 9; j++) { const w = Math.min(7, 4 + j); for (let i = -w; i <= w; i++) { const X = cx + i, Y = ny + j; const borde = Math.abs(i) === w || j === 0;
    R.pset(X, Y, borde ? K : j === 1 ? C3[0] : (i + j * 2 + k) % 6 === 0 ? C3[2] : i > 2 ? C3[2] : C3[1]); } }
  R.pset(cx - 1, ny + 2, C3[2]); R.pset(cx, ny + 3, C3[2]); R.pset(cx + 1, ny + 4, C3[2]); };
const p3 = (t) => {
  const llega = ease(tramo(t, P3, c(0.6)));
  T.baru(R, t, { encuadre: 'trinquete', camara: 'cerca', luz: 'anochecer', llega });
  // en la regala: el oficial alza el farol y los llama; el marinero lanza el cabo en «picked them up»
  const alza = tramo(t, c(0.47), c(0.5)), of = actor(SJ.oficialInglesSJ, 54, 97, t, { dir: 1, sostiene: [72, 80 - rd(alza * 8)], habla: t > c(0.54) && t < c(0.6) && Math.sin(t * 7) > 0, sonrisa: t > c(0.6) }, false);
  const lanza = tramo(t, c(0.556), c(0.585));
  actor(SJ.marineroInglesSJ, 104, 97, t, { dir: 1, brazos: lanza > 0 && lanza < 0.4, sostiene: lanza >= 0.4 || lanza === 0 ? [122, 84] : undefined, sonrisa: t > c(0.6) }, false);
  T.baruDelante(R, t, { encuadre: 'trinquete', camara: 'cerca', luz: 'anochecer', llega });
  farolMano(of.mano[0] - 1, of.mano[1], t, 0.45);
  // el bote que llega al pie de la escala: un remero inglés y tres de los rescatados envueltos en mantas
  const nb = ease(tramo(t, P3, c(0.6))), bx = rd(lerp(356, 196, nb)), ag = 168;
  const bo = { escala: 1, dir: -1, luz: 'anochecer', remos: nb < 1 ? 1 : 0, cabecea: true, marcha: nb < 1 ? 0.5 : 0 };
  const cs = T.c_bote(R, bx, ag, t, { ...bo, capa: 'casco' });
  const BN = cs.bancadas ?? [];
  const sentados = [[SJ.marineroIngles2SJ, { dir: 1 }], [SJ.naufragoSJ, { dir: -1, sonrisa: t > c(0.6) }], [SJ.naufrago2SJ, { dir: -1, triste: t < c(0.58) }], [SJ.marinero3SJ, { dir: -1, sorpresa: t > c(0.585) && t < c(0.6) }]];
  BN.slice(0, 4).forEach(([x, sue], k) => { const [d, o] = sentados[BN[0][0] > BN[BN.length - 1][0] ? 3 - k : k]; const r = R.actor(d, x, sue, t, o); if (d !== SJ.marineroIngles2SJ) manta(r.cabeza[0], r.cabeza[1] + 12, k); });
  T.c_bote(R, bx, ag, t, { ...bo, capa: 'borda' });
  // el farol a proa: alumbra las mantas
  const [px0, py0] = cs.proa ?? [bx - 31, ag - 10];
  R.halo(px0 + 6, py0 - 6, 30, [hex('#4a3040'), hex('#a07050'), hex('#f0c070')], 0.5);
  farolMano(px0 + 5, py0 - 14, t, 0.2);
  // el cabo lanzado: un arco desde la mano hasta la proa del bote, que luego queda tenso
  if (lanza > 0) { const ex = px0 + 4, ey = py0 - 3, x0 = 122, y0 = 84, k = Math.min(1, lanza * 1.4);
    let px = x0, py = y0; for (let i = 1; i <= 24; i++) { const v = i / 24 * k, x = rd(lerp(x0, ex, v)), y = rd(lerp(y0, ey, v) - Math.sin(v * Math.PI) * (lanza < 1 ? 22 : 3)); R.linea(px, py, x, y, hex('#d8b888')); px = x; py = y; } }
};

// ── 4 · la mesa de Cádiz: la carta y el lacre ──
const p4 = (t) => {
  const carta = ease(tramo(t, c(0.69), c(0.79))), lacre = tramo(t, c(0.812), c(0.99));
  const g = T.cadiz(R, t, { encuadre: 'casa', camara: 'cerca', luz: 'tarde', carta, lacre });
  // la sombra de la reja del balcón sobre la luz de la pared y las motas de polvo que flotan en ella
  { const B = R.buf; for (let y = 4; y < 74; y++) for (let x = 150; x < 278; x++) { const i = y * 320 + x, p = B[i]; if (luma(p) < 200) continue; const v = (x - (y - 4) * 0.55) % 14; if (v > 11 || (y % 16) === 0) B[i] = mix(p, hex('#8a6a4a'), 0.35); } }
  for (let k = 0; k < 14; k++) { const u = (t * 0.06 + hh(k, 1, 7)) % 1, x = 160 + rd(hh(k, 2, 7) * 110 + Math.sin(t * 0.8 + k) * 4), y = 70 - rd(u * 60); if (x < 276 || y > 46) R.pset(x, y, hex('#fff4dc')); }
  // en «Sebastián Xijón» la luz de la vela sube un poco sobre el retrato
  const lu = tramo(t, c(0.81), c(0.84)) * (1 - tramo(t, c(0.95), c(1)));
  const [rx, ry] = g.retrato ?? [120, 84];
  if (lu > 0) R.halo(rx, ry, 26, [hex('#5a3a20'), hex('#b08040'), hex('#ffd890')], 0.25 * lu);
  // el crespón negro de luto en la esquina del marco
  R.rect(rx + 7, ry - 19, rx + 11, ry - 17, K); R.pset(rx + 6, ry - 18, K); R.pset(rx + 12, ry - 18, K); R.linea(rx + 8, ry - 16, rx + 7, ry - 12, K); R.linea(rx + 10, ry - 16, rx + 12, ry - 12, K); R.pset(rx + 9, ry - 18, hex('#3a3440'));
  // la polilla que ronda la llama de la vela
  { const [vx, vy] = g.vela ?? [232, 84], an = t * 2.3, px = rd(vx + Math.cos(an) * 9), py = rd(vy - 4 + Math.sin(an * 1.7) * 5), ala = Math.floor(t * 16) % 2; R.pset(px, py, hex('#6a5a48')); R.pset(px - 1, py - ala, hex('#a8987c')); R.pset(px + 1, py - ala, hex('#a8987c')); }
  // un cuadrito de una marina colgado en la pared de la izquierda, en penumbra (marco de nogal con filete dorado)
  { const x0 = 34, y0 = 30, w = 50, h = 34, B = R.buf;
    R.linea(x0 + 10, y0, x0 + 25, y0 - 8, hex('#5a4a3a')); R.linea(x0 + 40, y0, x0 + 25, y0 - 8, hex('#5a4a3a')); R.pset(x0 + 25, y0 - 9, K);
    tintar(x0 + 3, y0 + h + 1, x0 + w + 2, y0 + h + 2, K, 0.18); tintar(x0 + w + 1, y0 + 3, x0 + w + 2, y0 + h + 2, K, 0.18);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const X = x0 + x, Y = y0 + y, borde = Math.min(x, y, w - 1 - x, h - 1 - y);
      let col = borde === 0 ? K : borde < 3 ? (borde === 1 && (x + y) % 5 === 0 ? hex('#8a6a40') : hex('#6a4a2a')) : borde === 3 ? hex('#c8a040') : y < h * 0.55 ? mix(hex('#f0c890'), hex('#c89068'), (y - 4) / (h * 0.55)) : mix(hex('#4a6a7a'), hex('#2a3a4a'), (y - h * 0.55) / (h * 0.45));
      if (borde > 3 && y >= h * 0.55 && (x * 3 + y * 7) % 11 === 0) col = hex('#7a9aaa');
      B[Y * 320 + X] = mix(col, hex('#3a2a20'), 0.2); }
    const sx = x0 + 22, sy = y0 + 21; R.rect(sx - 7, sy - 1, sx + 8, sy + 1, hex('#3a2418')); R.rect(sx - 5, sy - 3, sx - 3, sy - 2, hex('#3a2418')); R.rect(sx, sy - 12, sx, sy - 2, hex('#3a2418'));
    R.rect(sx - 4, sy - 11, sx - 1, sy - 4, hex('#efe2c8')); R.rect(sx + 1, sy - 10, sx + 5, sy - 4, hex('#efe2c8')); R.pset(sx, sy - 13, hex('#b83020')); }
  // la mano de luto: entra por abajo, coge el borde de la carta y la dobla («fighting captain»), baja por delante de la
  // mesa hasta la barra de lacre y luego sigue a r.agarre (la barra a la llama, la gota y el sello)
  const kf = [[P4, 214, 200], [c(0.69), 198, 140], [c(0.72), 198, 128], [c(0.735), 198, 112], [c(0.755), 198, 124], [c(0.765), 208, 124], [c(0.79), 194, 124], [c(0.80), 216, 168], [c(0.812), 0, 0]];
  let mx, my;
  const [gx, gy] = g.agarre ?? [258, 160];
  if (t >= c(0.812)) { mx = gx; my = gy; }
  else { let i = 0; while (i + 2 < kf.length && t > kf[i + 1][0]) i++; const [t0, x0, y0] = kf[i], [t1, x1, y1] = kf[i + 1], u = ease(tramo(t, t0, t1));
    const X1 = i + 1 === kf.length - 1 ? gx : x1, Y1 = i + 1 === kf.length - 1 ? gy : y1; mx = lerp(x0, X1, u); my = lerp(y0, Y1, u); }
  const wx = rd(mx + 6), wy = rd(my + 2), sh = [wx + 30, 200], co = [wx + 22, Math.min(196, wy + 30)];
  T.brazo(R, sh[0], sh[1], wx, wy, '#1e1a22', -1, { codo: co });
};

const efectos = [[0.3, 'viento'], [P2 + 0.2, 'ola'], [c(0.556), 'whoosh'], [c(0.72), 'papel'], [c(0.812) + (c(0.99) - c(0.812)) * 0.8, 'sello']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4]], { efectos, año: 1708 });
''')
