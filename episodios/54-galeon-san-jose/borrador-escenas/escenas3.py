E = {}

# lo común a las dos escenas: suavizado, azar fijo, sombras de contacto, el actor por su centro, la manta, las motas de
# la pausa, los búferes y el gris de la pausa (el mismo de T.AT.pausa que usan las otras pausas del 54)
COMUN = r'''
const ease = (u) => u * u * (3 - 2 * u);
const hh = (a, b, c) => { const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return s - Math.floor(s); };
const rd = Math.round;
// oscurece un píxel (sombras de contacto y penumbra)
const osc = (x, y, a) => { x = rd(x); y = rd(y); if (x < 0 || x > 319 || y < 0 || y > 179) return; const c = R.pget(x, y), r = c & 255, g = (c >> 8) & 255, b = (c >> 16) & 255;
  R.pset(x, y, (0xff000000 | (rd(b * a) << 16) | (rd(g * a) << 8) | rd(r * a)) >>> 0); };
// la sombra pegada a los pies (dos filas, más estrecha la de abajo)
const sombra = (cx, y, w = 7) => { for (let i = -w; i <= w; i++) { osc(cx + i, y, 0.6); if (Math.abs(i) < w - 2) osc(cx + i, y + 1, 0.72); } };
// el actor por su centro (R.actor recibe la x del borde izquierdo), con su sombra
const act = (def, cx, suelo, t, o = {}, conSombra = true) => { if (conSombra) sombra(cx, suelo, 7); return R.actor(def, rd(cx - 7), rd(suelo), t, o); };
// la manta de lana parda por los hombros (los del trinquete, ya en tierra): tapa el cuerpo y deja la cara
const manta = (def, cx, suelo, t, col = ['#6a5a44', '#8a7658', '#4a3e30', '#b8a070']) => {
  const yC = suelo - def.altoCuerpo, [c0, c1, c2, c3] = col.map(hex), x0 = rd(cx - 8), x1 = rd(cx + 8), y1 = suelo - 3;
  R.poligono([[x0 + 2, yC - 1], [x1 - 2, yC - 1], [x1 + 1, y1], [x0 - 1, y1]], c0);
  R.linea(x0 + 2, yC - 1, x1 - 2, yC - 1, c3); R.linea(x0 + 2, yC, x0 - 1, y1, c2); R.linea(x1 - 2, yC, x1 + 1, y1, c2);
  for (const yy of [yC + 3, y1 - 2]) R.linea(x0, yy, x1, yy, c1);
  R.linea(rd(cx), yC + 1, rd(cx) + 1, y1, c2);   // donde se cierra
  R.linea(x0 - 1, y1, x1 + 1, y1, c2);
  // los flecos que se mueven un poco
  for (let i = x0; i <= x1; i += 2) R.pset(i, y1 + 1 + (Math.sin(t * 3 + i) > 0.6 ? 1 : 0), c1);
};
const CACHE = new Map();
const horno = (k, f) => { if (!CACHE.has(k)) { const b = R.nuevo(), prev = R.usar(b); f(); R.usar(prev); CACHE.set(k, b); } return CACHE.get(k); };
// las motas doradas de la pausa: el mundo está quieto, pero el polvo de Atom flota y parpadea (fuera de su zona y del año)
const motas = (t, k0, n = 16, zona = [24, 270, 28, 168]) => { const [ax, bx, ay, by] = zona;
  for (let k = 0; k < n; k++) { const v = 2.5 + hh(k, k0, 9) * 4, x = rd(ax + hh(k, k0, 3) * (bx - ax) + Math.sin(t * 0.8 + k * 1.3) * 5),
    y = rd(ay + ((hh(k, k0, 5) * (by - ay) - t * v) % (by - ay) + (by - ay)) % (by - ay)), tw = Math.sin(t * 2.6 + k * 1.9);
    if (tw > -0.2) { R.pset(x, y, tw > 0.7 ? hex('#fff8d0') : hex('#e0c070')); if (tw > 0.92) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) R.pset(x + dx, y + dy, hex('#e0c070')); } } };
// LA PAUSA CON FOCO: lo que Atom señala recobra el color dentro de una elipse que crece (u 0–1); «antes» es la copia
// del lienzo a color, tomada justo antes de T.AT.pausa
const foco = (antes, cx, cy, rx, ry, u) => { if (u <= 0) return; const B = R.buf, ex = Math.max(1, rx * ease(Math.min(1, u))), ey = Math.max(1, ry * ease(Math.min(1, u)));
  for (let y = Math.max(0, rd(cy - ey)); y <= Math.min(179, rd(cy + ey)); y++) for (let x = Math.max(0, rd(cx - ex)); x <= Math.min(319, rd(cx + ex)); x++)
    if (((x - cx) / ex) ** 2 + ((y - cy) / ey) ** 2 <= 1) B[y * 320 + x] = antes[y * 320 + x]; };
// gotas de agua que vuelan en parábola: de (x0, y0) a (x1, y1) con altura h, en la fracción u; n gotas en reguero
const chorrete = (x0, y0, x1, y1, hgt, u, n = 12, col = ['#cfefff', '#6ab8e0', '#3a7ab0']) => {
  if (u <= 0 || u >= 1.4) return; const C = col.map(hex);
  for (let k = 0; k < n; k++) { const v = u - k * 0.03; if (v < 0 || v > 1) continue;
    const x = x0 + (x1 - x0) * v, y = y0 + (y1 - y0) * v - hgt * 4 * v * (1 - v);
    R.pset(rd(x), rd(y), C[k % 3 === 0 ? 0 : 1]); if (k < n / 2) { R.pset(rd(x) + 1, rd(y), C[1]); R.pset(rd(x), rd(y) + 1, C[2]); } } };
// la salpicadura al caer: gotitas que saltan en corona
const salpica = (x, y, u, w = 6) => { if (u <= 0 || u >= 1) return; const C1 = hex('#cfefff'), C2 = hex('#6ab8e0');
  for (let k = 0; k < 7; k++) { const a = Math.PI * (0.15 + 0.7 * k / 6), r = w * u, hgt = Math.sin(u * Math.PI) * (3 + (k % 3));
    R.pset(rd(x + Math.cos(a) * r * (k % 2 ? 1 : -1)), rd(y - hgt), k % 2 ? C1 : C2); }
  for (let i = -rd(w * u); i <= rd(w * u); i += 2) R.pset(rd(x + i), y, C2); };
'''

E['sj-agua'] = ('El casco que hacía agua', '''// SJ-AGUA (frases 8–9), 1708, cartela «1708». Ocho planos:
// 1. «But the San José was hiding a problem. In Cartagena, its hull had been repaired so badly that it leaked.» — la
//    bodega del San José, la costura que hace agua (GAG DEL CUBO): el chorro cae en el cubito de playa de Atom; en
//    «problem» rebosa, Atom lo alza y lo tira por encima del hombro; lo vuelve a poner, se llena antes; en «repaired»
//    otro achique; en «badly» el chorro se lo llena en un momento y rebosa en «leaked»: Atom, abatido, y el charco crece.
// 2. «And to make things worse, it ran aground leaving the bay.» — la bahía de Cartagena desde la muralla: el San José
//    cruza hacia la boca; en «aground» la quilla roza el bajo, el barco se sacude, la arena enturbia el agua y las
//    gaviotas vuelan; los mirones del parapeto se llevan las manos a la cara.
// 3. «And in Portobelo, a royal prosecutor said, they kept it apart by the castle so nobody would notice.» — la bahía de
//    Portobelo desde el castillo, de mañana: el San José solo junto al castillo y la flota lejos; por su costado sale a
//    golpes el agua de las bombas; el centinela pasea tras el pretil, en «castle» mira el galeón y en «nobody would
//    notice» le da la espalda; Atom luciérnaga traza la distancia (la línea de puntos) y se lleva el dedo a la boca.
// 4. «Then come warnings of English warships, and most of the council votes to send scouts first.» — la junta en la
//    Aduana: en «warnings» se abre la puerta y entra el mensajero con la carta lacrada; en «English warships» la alza y
//    los cuatro se sorprenden; en «votes» tres levantan la mano y el cuarto duda; Santillán, junto a la ventana, se
//    vuelve a mirarlos y en «first» vuelve a mirar al mar.
// 5. «But the decision is Santillán's alone, and, trusting his cannons» — la ventana de la Aduana: Santillán solo, con
//    el bastón; en «alone» da dos pasos a la luz, en «trusting» coge el catalejo y en «cannons» mira: en la vista, las
//    portas de su San José destellan una a una.
// 6. «and fearing the English will gather more ships, he sails.» — la mesa del estudio: tres fichas inglesas frente al
//    galeón; en «gather more ships» brotan otras tres (seis); Atom, al doble, se sorprende, en «he» gira la ficha del
//    galeón y en «sails» la empuja hacia ellas.
// 7. «So on May 28th, 1708, with barely any wind,» — a ras de agua, la proa del San José: el agua como un espejo; el
//    ancla sube goteando del fondo hasta la serviola; en «barely any wind» la bandera cuelga y una pluma cae recta.
// 8. «rowboats tow the fleet's three great galleons out of the bay.» — el remolque desde el agua: el bote con cuatro
//    remeros (el de popa, el patrón, marca la boga y en «three great galleons» señala los otros dos), la cuerda tensa hasta
//    la proa; detrás, otros botes tiran de los otros dos galeones; todos avanzan despacio hacia la boca.''', COMUN + r'''
const A = (f) => en('problema', f), J = (f) => en('junta', f);
const P2 = A(0.3876), P3 = A(0.6074), P4 = J(-0.0128), P5 = J(0.2499), P6 = J(0.4348), P7 = J(0.6541), P8 = J(0.8669);

// 1 · la bodega, la costura que hace agua: el gag del cubo
const PROB = A(0.1018), REP = A(0.2476), MAL = A(0.2962), FUGA = A(0.3424);
// cada achique: [lo coge, lo tira, lo vuelve a dejar]
const ACH = [[PROB + 0.15, PROB + 0.55, PROB + 1.15], [REP + 0.05, REP + 0.45, REP + 0.95]];
const p1 = (t) => {
  const charco = 0.35 + 0.6 * tramo(t, 0, P2);
  const o = { encuadre: 'bodega', camara: 'cerca', chorro: 1, charco };
  const r = T.galeon(R, t, o);
  const cxC = 168, yS = 162, SA = 1.8;
  // ¿en qué fase está el cubo? en el suelo (lleno sube) o en la mano (alzado y tirado)
  let enMano = false, tira = -1, desde = 0.3;
  for (const [c0, c1, c2] of ACH) { if (t >= c0 && t < c2) { enMano = true; tira = tramo(t, c1 - 0.15, c1 + 0.35); } if (t >= c2) desde = c2; }
  const vel = t > MAL ? 0.45 : desde > ACH[0][2] - 0.01 ? 1.0 : 2.4;   // cada vez se llena antes
  const lleno = enMano ? 1 - tramo(tira, 0, 0.5) : tramo(t, desde, desde + vel);
  // Atom: junto al cubo, mirando el chorro; al achicar se gira, salta y tira el agua por encima del hombro
  const salto = enMano ? Math.round(Math.sin(Math.PI * tramo(tira, -0.4, 0.9)) * 7) : 0;
  const dir = enMano && tira > -0.2 && tira < 0.95 ? -1 : 1;
  const triste = t > FUGA - 0.1;
  const cara = triste ? 'triste' : enMano ? 'normal' : lleno > 0.95 ? 'sorpresa' : 'normal';
  const pose = enMano ? 'brazos' : triste ? 'quieto' : lleno > 0.9 ? 'senala' : 'quieto';
  const ax = 154 - 2;
  sombra(ax, yS, 11 - (salto > 3 ? 3 : 0));
  if (!enMano) T.c_gag(R, cxC, yS - 1, t, { que: 'cubo', lleno, escala: 1.4 });
  const ra = T.AT.atom(R, ax, yS - salto, t, { s: SA, dir, pose, cara });
  if (enMano) T.c_gag(R, rd(ra.mano[0]), rd(ra.mano[1]), t, { que: 'cubo', enMano: true, lleno, escala: 1.4, dir });
  // el agua que vuela por encima del hombro y salpica en el charco de la izquierda
  for (const [c0, c1] of ACH) { const u = tramo(t, c1 - 0.05, c1 + 0.75); chorrete(ax - 16, yS - salto - 32, 74, 160, 30, u, 16); salpica(74, 160, tramo(t, c1 + 0.55, c1 + 1.0), 9); }
  T.galeonDelante(R, t, o);
};

// 2 · la bahía de Cartagena: la quilla roza el bajo
const AGR = A(0.4963);
const p2 = (t) => {
  const av = ease(tramo(t, P2 + 0.05, AGR + 0.1)), vara = tramo(t, AGR, AGR + 1.8);
  const o = { encuadre: 'bahia', camara: 'general', avance: av, varada: vara };
  T.cartagena(R, t, o);
  const susto = t > AGR + 0.1;
  act(EL.vendedoraSJ, 64, 162, t, { dir: 1, habla: !susto && Math.sin(t * 7) > 0, sorpresa: susto, manos: susto });
  act(EL.carpinteroSJ, 96, 162, t, { dir: 1, dedo: !susto && t > P2 + 0.4, sorpresa: susto, manos: susto && t < AGR + 1.2 });
  act(EL.calafateSJ, 130, 162, t, { dir: 1, sorpresa: susto, manos: susto, salto: susto && t < AGR + 0.4 ? 2 : 0 });
  act(EL.estibadorSJ, 170, 162, t, { dir: -1, sorpresa: susto, dedo: t > AGR + 1.0, habla: t > AGR + 1.0 && Math.sin(t * 8) > 0 });
  T.cartagenaDelante(R, t, o);
};

// 3 · Portobelo desde el castillo: el San José apartado, achicando
const KEPT = A(0.811), CAST = A(0.8711), NADIE = A(0.9151), NOTI = A(0.9602);
const p3 = (t) => {
  const o = { encuadre: 'castillo', camara: 'general', luz: 'manana', remolque: 0 };
  const r = T.portobelo(R, t, o);
  // el agua de las bombas: chorros que salen a golpes por los imbornales del costado
  const [gx, ga] = r.galeon ?? [166, 126];
  for (let k = 0; k < 2; k++) { const per = 1.2, f = ((t + k * 0.6) % per) / per; chorrete(gx - 12 + k * 16, ga - 8, gx - 22 + k * 16, ga + 1, 5, f * 1.3, 10); chorrete(gx - 11 + k * 16, ga - 8, gx - 21 + k * 16, ga + 1, 5, f * 1.3 - 0.04, 8);
    const sp = tramo(f, 0.62, 0.95); if (sp > 0 && sp < 1) for (let i = -3; i <= 3; i += 2) R.pset(rd(gx - 22 + k * 16 + i * sp * 1.5), ga + 1 - rd(Math.sin(sp * Math.PI) * 2), hex('#e8f8ff')); }
  // el centinela tras el pretil: pasea, en «castle» mira el galeón y en «nobody would notice» le da la espalda
  const v = tramo(t, P3 + 0.2, KEPT - 0.2), w = tramo(t, NADIE, NADIE + 1.2);
  const sx = lerp(34, 74, ease(v)) - lerp(0, 26, ease(w));
  const sdir = w > 0 ? -1 : 1;
  act(EL.soldadoVD, sx, 140, t, { dir: sdir, anda: (v > 0 && v < 1) || (w > 0 && w < 1), dedo: t > CAST && t < NADIE - 0.1 }, false);
  T.portobeloDelante(R, t, o);
  // Atom luciérnaga: de la flota al galeón, dejando la línea de puntos de la distancia; luego, el dedo a la boca
  const fl = ease(tramo(t, KEPT - 0.1, CAST + 0.2));
  const fx0 = 246, fy0 = 96, fx1 = gx + 18, fy1 = ga - 36;
  if (fl > 0) for (let k = 0; k <= 60 * fl; k++) { const u = k / 60, x = rd(lerp(fx0, fx1, u)), y = rd(lerp(fy0, fy1, u) - Math.sin(u * Math.PI) * 10); if (k % 5 < 3) { R.rect(x, y + 1, x + 1, y + 2, hex('#1a1424')); R.rect(x, y, x + 1, y + 1, hex('#fff4b0')); } }
  // los dos extremos de la distancia: una muesca junto a la flota y otra junto al galeón
  if (fl > 0.05) { R.rect(fx0 - 1, fy0 - 4, fx0, fy0 + 4, hex('#1a1424')); R.rect(fx0, fy0 - 3, fx0, fy0 + 3, hex('#fff4b0')); }
  if (fl > 0.98) { R.rect(fx1 - 1, fy1 - 4, fx1, fy1 + 4, hex('#1a1424')); R.rect(fx1, fy1 - 3, fx1, fy1 + 3, hex('#fff4b0')); }
  const lx = fl > 0 ? lerp(fx0, fx1, fl) : fx0 + Math.sin(t * 1.3) * 6, ly = (fl > 0 ? lerp(fy0, fy1, fl) - Math.sin(fl * Math.PI) * 10 : fy0 + Math.sin(t * 2.1) * 3) - 8;
  const shh = t > NADIE - 0.1;
  T.AT.luciernaga(R, rd(lx), rd(ly + Math.sin(t * 3) * 1.5), t, { dir: -1, brillo: 0.85, cara: shh ? 'guino' : 'normal' });
  if (shh) { const mx = rd(lx) - 1, my = rd(ly + Math.sin(t * 3) * 1.5) + 2; R.rect(mx, my - 3, mx + 1, my + 2, hex('#1a1424')); R.rect(mx, my - 2, mx, my + 1, hex('#ffffff')); R.rect(mx - 1, my + 1, mx + 2, my + 4, hex('#1a1424')); R.rect(mx, my + 2, mx + 1, my + 3, hex('#ffffff')); }
};

// 4 · la junta en la Aduana: el aviso y la votación
const AVISO = J(0.0216), ING = J(0.0568), MOST = J(0.1231), VOTA = J(0.1557), SCOUT = J(0.203), FIRST = J(0.2228);
const p4 = (t) => {
  const o = { encuadre: 'aduana', camara: 'general' };
  const r = T.portobelo(R, t, o);
  // la puerta se abre hacia dentro: el pasillo oscuro y la hoja de cuarterones vista de canto
  const pu = tramo(t, AVISO - 0.35, AVISO) * (1 - tramo(t, ING + 0.9, ING + 1.4));
  if (pu > 0) { const [x0, y0, x1, y1] = [10, 60, 42, 124], w = rd((x1 - x0) * pu);
    for (let y = y0; y <= y1; y++) for (let x = x0; x < x0 + w; x++) R.pset(x, y, ((x + y) & 3) ? hex('#2a1e18') : hex('#3a2a20'));
    R.rect(x0 + w, y0, x0 + w + 3, y1, hex('#5a3820')); R.rect(x0 + w + 1, y0 + 2, x0 + w + 2, y1 - 2, hex('#7a5030')); }
  // los cuatro tras la mesa
  const sit = r.sitios ?? [100, 128, 156, 184], suJ = 136, sorp = t > ING + 0.1 && t < MOST;
  const mano = (k) => t > VOTA + k * 0.12;
  act(EL.capitan2SJ, sit[0], suJ, t, { dir: 1, sorpresa: sorp, dedo: mano(0), habla: t > MOST && t < VOTA && Math.sin(t * 8) > 0 }, false);
  act(EL.capitanSJ, sit[1], suJ, t, { dir: -1, sorpresa: sorp, dedo: mano(1) }, false);
  act(EL.mercaderLimaSJ, sit[2], suJ, t, { dir: 1, sorpresa: sorp, dedo: mano(2), sonrisa: t > SCOUT }, false);
  act(EL.cargadorSJ, sit[3], suJ, t, { dir: -1, sorpresa: sorp, triste: t > VOTA + 0.6, habla: t > MOST && t < MOST + 0.6 }, false);
  T.portobeloDelante(R, t, o);
  // el mensajero entra con la carta lacrada
  const m = tramo(t, AVISO, ING - 0.1), mx = lerp(26, 56, ease(m)) - lerp(0, 8, tramo(t, MOST, MOST + 0.6));
  if (t > AVISO - 0.1) { const ra = act(EL.marinero2SJ, mx, 156, t, { dir: 1, anda: (m > 0 && m < 1), sostiene: t > ING - 0.2 ? [rd(mx) + 9, 132] : true });
    if (ra?.mano) { const [hx, hy] = ra.mano.map(rd); R.rect(hx - 4, hy - 6, hx + 4, hy, hex('#1a1424')); R.rect(hx - 3, hy - 5, hx + 3, hy - 1, hex('#f2ead2')); R.rect(hx - 1, hy - 4, hx + 1, hy - 2, hex('#b8202a')); } }
  // Santillán junto a la ventana: mira el mar, se vuelve en la votación y vuelve a mirar el mar en «first»
  const sdir = t > MOST + 0.2 && t < FIRST + 0.2 ? -1 : 1;
  act(EL.santillanSJ, 262, 156, t, { dir: sdir });
  // en «English warships», el aviso: un «!» sobre la carta
  const ex = tramo(t, ING, ING + 0.25) * (1 - tramo(t, MOST - 0.3, MOST));
  if (ex > 0) R.icono('!', rd(mx) + 4, rd(118 - ex * 6), hex('#ffd34a'), hex('#1a1424'), 2);
};

// 5 · la ventana: Santillán solo, el catalejo
const SOLO = J(0.3346), CONF = J(0.3759), CANON = J(0.418);
const p5 = (t) => {
  const o = { encuadre: 'aduana', camara: 'cerca' };
  const r = T.portobelo(R, t, o);
  // en el alféizar, el estuche abierto del catalejo (forrado de rojo), ya vacío: Santillán lo lleva en la mano
  { const K = hex('#1a1424'); R.rect(161, 124, 188, 129, K); R.rect(162, 125, 187, 128, hex('#6a3a1c')); R.rect(163, 125, 186, 127, hex('#8a1e24')); R.rect(164, 126, 185, 126, hex('#b8323a')); R.rect(162, 121, 187, 123, K); R.rect(163, 121, 186, 122, hex('#8a5428')); }
  const mira0 = tramo(t, SOLO + 0.8, SOLO + 1.0) * (1 - tramo(t, CONF - 0.2, CONF)), sdir = mira0 > 0 ? -1 : 1;
  const paso = tramo(t, P5 + 0.3, SOLO - 0.1) + tramo(t, CONF, CONF + 0.6), sx = lerp(104, 140, ease(paso / 2));
  const mira = tramo(t, CONF + 0.05, CONF + 0.45);
  const sost = sdir > 0 ? [rd(sx) + 5 + rd(mira * 4), rd(lerp(150, 140, mira))] : true;
  const ra = act(EL.santillanSJ, sx, 158, t, { dir: sdir, anda: (paso > 0 && paso < 1) || (paso > 1 && paso < 2), sostiene: sost });
  if (ra?.mano) T.c_gag(R, rd(ra.mano[0]), rd(ra.mano[1]), t, { que: 'catalejo', ang: sdir > 0 ? 0.5 * mira : 0, dir: sdir, brillo: mira >= 1 && Math.sin(t * 5) > 0 ? 1 : 0 });
  // en «cannons», las portas del San José destellan una a una, recortadas a la ventana
  const [vx0, vy0, vx1, vy1] = r.ventana ?? [156, 51, 292, 129], sj = r.sanJose ?? [212, 110];
  R.recorte([vx0, vy0, vx1, vy1]);
  const K = hex('#1a1424');
  for (let k = 0; k < 5; k++) { const tk = CANON - 0.45 + k * 0.12, u = tramo(t, tk, tk + 0.6); if (u <= 0 || u >= 1) continue;
    const px = sj[0] - 14 + k * 7, py = sj[1] - 6, c = u < 0.35 ? hex('#ffffff') : hex('#ffd34a'), rr = rd(Math.sin(u * Math.PI) * 5);
    for (let i = -rr - 1; i <= rr + 1; i++) { R.pset(px + i, py - 1, K); R.pset(px + i, py + 1, K); R.pset(px - 1, py + i, K); R.pset(px + 1, py + i, K); }
    for (let i = -rr; i <= rr; i++) { R.pset(px + i, py, c); R.pset(px, py + i, c); } R.pset(px, py, hex('#ffffff')); }
  // las 64 piezas de bronce del San José
  const n64 = tramo(t, CANON - 0.15, CANON + 0.15);
  if (n64 > 0) R.numero('64', sj[0] + 2, rd(sj[1] - 16 - n64 * 4), { centro: true });
  R.recorte(null);
};

// 6 · la mesa del estudio: las fichas inglesas se multiplican y el galeón zarpa hacia ellas
const MIEDO = J(0.4662), MAS = J(0.5341), HE = J(0.5659), ZARPA = J(0.5857);
const p6 = (t) => {
  const o = { encuadre: 'estudio', camara: 'mesa' };
  const r = T.estudio(R, t, o);
  const m = r.mesa ?? [108, 92, 222, 146], yb = m[3];
  // tres fichas inglesas al fondo a la derecha; en «gather more ships» brotan tres más (dibujadas de atrás adelante)
  const ing = [[178, 104], [206, 104], [194, 118], [214, 126], [186, 134], [212, 142]];
  ing.forEach(([x, y], k) => { const ap = k < 3 ? 1 : tramo(t, MAS - 0.35 + (k - 3) * 0.22, MAS - 0.15 + (k - 3) * 0.22); if (ap <= 0) return;
    if (ap < 1) { const rr = rd(6 * ap); for (let a = 0; a < 12; a++) { const an = a / 12 * Math.PI * 2; R.pset(rd(x + Math.cos(an) * rr * 1.6), rd(y - 4 + Math.sin(an) * rr * 0.6), hex('#e8e0d0')); } }
    else T.c_ficha(R, x, y, t, { tipo: 'ingles', escala: 1.35, dir: -1, luz: 1 }); });
  // el galeón: mira a la izquierda; en «he» Atom lo gira y en «sails» lo empuja hacia ellas
  const gira = t > HE, emp = ease(tramo(t, ZARPA - 0.1, ZARPA + 0.9));
  const gx = rd(136 + emp * 22), gy = 138;
  T.c_ficha(R, gx, gy, t, { tipo: 'galeon', escala: 1.6, dir: gira ? 1 : -1, luz: 1, brillo: emp > 0.95 ? 1 : 0 });
  if (emp > 0 && emp < 1) for (let k = 0; k < 4; k++) R.pset(gx - 16 - k * 4, gy + 1, hex('#c8b898'));
  // Atom al doble, junto al galeón: se sorprende con las inglesas, lo gira y lo empuja
  const ax = rd(104 + emp * 22), pose = t > HE - 0.15 && t < ZARPA + 0.9 ? 'sostiene' : t > MIEDO && t < MAS + 0.6 ? 'senala' : 'quieto';
  sombra(ax, 150, 12);
  T.AT.atom(R, ax, 150, t, { s: 2, dir: 1, pose, cara: t > MAS - 0.3 && t < HE ? 'sorpresa' : t > ZARPA + 0.9 ? 'sonrisa' : 'normal' });
};

// 7 · a ras de agua: el ancla de leva sube goteando por el escobén; sin viento
const MAYO = J(0.6863), POCO = J(0.8102);
// el ancla con la cruz en (x, y): la caña, el arganeo, el cepo, los brazos y las uñas; bajo el agua, teñida de mar
const ancla = (x, y, agua) => { const K = hex('#1a1424'), H = ['#2e2e38', '#4a4a56', '#6e6e7c', '#9a9aa8'].map(hex), MAR = hex('#2a8aa0');
  const ps = (px, py, c) => { if (py > agua) { const m = R.pget(px, py); c = (0xff000000 | (rd(((c >> 16) & 255) * 0.5 + ((MAR >> 16) & 255) * 0.5) << 16) | (rd(((c >> 8) & 255) * 0.5 + ((MAR >> 8) & 255) * 0.5) << 8) | rd((c & 255) * 0.5 + (MAR & 255) * 0.5)) >>> 0; } R.pset(px, py, c); };
  for (let j = 0; j <= 22; j++) { ps(x - 2, y - j, K); ps(x + 2, y - j, K); ps(x - 1, y - j, H[2]); ps(x, y - j, H[1]); ps(x + 1, y - j, H[0]); }
  for (let i = -3; i <= 3; i++) { ps(x + i, y - 26, K); ps(x + i, y - 22, K); } for (const i of [-3, 3]) for (let j = 23; j <= 25; j++) ps(x + i, y - j, K); ps(x - 2, y - 25, H[3]);
  for (let i = -8; i <= 8; i++) { ps(x + i, y - 19, K); ps(x + i, y - 17, K); ps(x + i, y - 18, i < 0 ? H[3] : H[2]); }
  for (let i = -9; i <= 9; i++) { const yy = y - rd(Math.max(0, 9 - Math.abs(i)) * 0) - rd((Math.abs(i) / 9) ** 2 * 8); ps(x + i, yy + 1, K); ps(x + i, yy, H[1]); ps(x + i, yy - 1, H[2]); ps(x + i, yy - 2, K); }
  for (const sx of [-1, 1]) for (let j = 0; j < 5; j++) for (let i = 0; i <= 4 - j; i++) ps(x + sx * (9 - i + 1), y - 8 - j + 1, j === 0 || i === 4 - j ? K : H[2]); };
const p7 = (t) => {
  const o = { encuadre: 'bahia', camara: 'cerca', varada: 0 };
  const r = T.cartagena(R, t, o);
  const agua = r.agua ?? 92, hx = 80, hy = 60;
  // el escobén en la amura: el agujero con su labio de bronce y el churrete de óxido
  for (let j = 4; j < 20; j++) if (j % 4) R.pset(hx + (j % 2), hy + j, hex('#8a4a22'));
  R.disco(hx, hy, 4, hex('#1a1424')); R.disco(hx, hy, 3, hex('#b8863a')); R.disco(hx, hy, 2, hex('#0e0a10'));
  // sube desde la arena hasta quedar colgada bajo el escobén
  const sube = ease(tramo(t, P7 + 0.25, POCO - 0.25)), ay = rd(lerp(162, hy + 30, sube));
  // el cable, de cáñamo, mojado por debajo del agua
  for (let y = hy + 3; y <= ay - 26; y++) { R.pset(hx, y, y > agua ? hex('#3a5a50') : hex('#6a4a28')); R.pset(hx + 1, y, y > agua ? hex('#2a4a44') : hex('#a8803e')); if (y % 3 === 0) R.pset(hx + (y % 2), y, hex('#1a1424')); }
  // la nube de arena al arrancar del fondo
  const ar = tramo(t, P7 + 0.2, P7 + 1.4); if (ar > 0 && ar < 1) for (let k = 0; k < 18; k++) { const an = hh(k, 7, 1) * Math.PI, rr = 3 + ar * (6 + hh(k, 7, 2) * 10); R.pset(rd(hx + Math.cos(an) * rr * 1.6), rd(163 - Math.sin(an) * rr * 0.8), k % 3 ? hex('#d8cc98') : hex('#bfb27a')); }
  ancla(hx, ay, agua);
  // al romper el agua: la espuma alrededor y los anillos; fuera, chorrea
  const asoma = ay - 26 < agua && ay > agua - 8;
  for (let k = 0; k < 3; k++) { const f = ((t * 0.8 + k / 3) % 1), rr = 2 + f * 9; if (f > 0.92) continue; for (let i = -rr; i <= rr; i++) if ((rd(i) & 1) === 0) R.pset(rd(hx + i), agua - 1, hex('#e8f8ff')); }
  if (asoma) for (let i = -10; i <= 10; i += 2) R.pset(hx + i, agua - 1 - (Math.abs(i) < 4 ? 1 : 0), hex('#ffffff'));
  if (ay < agua + 4) for (let k = 0; k < 6; k++) { const f = ((t * 2.0 + k * 0.29) % 1), x0 = hx + [-9, -5, 0, 4, 9, 1][k], y0 = ay + (Math.abs(x0 - hx) > 6 ? -7 : 1), dy = rd(f * Math.max(2, agua - y0)); if (y0 + dy < agua) R.pset(x0, y0 + dy, hex('#bfeaff')); }
  // sin viento: la pluma que cae recta y se posa en el agua (en «barely any wind»)
  const pl = tramo(t, POCO - 1.0, POCO + 0.9), py = rd(lerp(30, agua - 1, pl)), pxp = rd(196 + Math.sin(pl * 9) * 2);
  if (pl > 0 && pl < 1) { R.linea(pxp - 3, py, pxp + 3, py - 1, hex('#f4f0e4')); R.linea(pxp - 2, py + 1, pxp + 3, py, hex('#c8c4bc')); R.pset(pxp + 4, py - 1, hex('#8a8478')); }
  if (pl >= 1) { R.linea(193, agua - 1, 199, agua - 2, hex('#f4f0e4')); const f2 = tramo(t, POCO + 0.9, POCO + 2.2); for (let i = -8; i <= 8; i += 2) if (Math.abs(i) <= f2 * 10) R.pset(196 + i, agua, hex('#d8f4ff')); }
};

// 8 · el remolque: el bote boga y la cuerda se tensa
const TRES = J(0.9211), FUERA = J(0.965);
const p8 = (t) => {
  const rem = tramo(t, P8 - 0.2, E.duracion) * 1, remos = (t * 0.8) % 1;
  const o = { encuadre: 'castillo', camara: 'cerca', remos, remolque: 0.15 + 0.85 * ease(tramo(t, P8, E.duracion)) };
  const r = T.portobelo(R, t, o);
  const banc = r.bancadas ?? [];
  const REM = [EL.marineroSJ, EL.marinero2SJ, EL.marinero3SJ, EL.marineroSJ];
  banc.slice(0, 4).forEach(([bx, by], k) => { const fase = Math.sin(remos * Math.PI * 2 + k * 0.2);
    // el de popa es el patrón: marca la boga y, en «three great galleons», señala los otros dos galeones
    if (k === 3) act(REM[k], bx, by, t, { dir: t > TRES - 0.1 && t < FUERA + 0.4 ? -1 : 1, dedo: t > TRES - 0.1 && t < FUERA + 0.4, habla: Math.sin(t * 5) > 0.2 }, false);
    else act(REM[k], bx, by, t, { dir: -1, sostiene: [rd(bx - 6 - fase * 3), rd(by - 12 + fase * 2)] }, false); });
  T.portobeloDelante(R, t, o);
};

const año = 1708;
const efectos = [[0.4, 'burbujas'], [ACH[0][1], 'chof'], [ACH[1][1], 'chof'], [MAL + 0.1, 'burbujas'],
  [AGR, 'carro'], [AGR + 0.3, 'pajaros'],
  [KEPT, 'whoosh'], [NADIE, 'pasos'],
  [AVISO - 0.3, 'puerta'], [ING, 'papel'],
  [CONF + 0.1, 'tic'], [CANON - 0.45, 'brillo'],
  [MAS - 0.3, 'pop'], [HE, 'toc'], [ZARPA, 'whoosh'],
  [P7 + 0.3, 'burbujas'], [J(0.74), 'chof'],
  [P8 + 0.2, 'ola'], [TRES, 'ola']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8]], { cartela: '1708', efectos, año });
''')

E['sj-porque'] = ('Por qué se hundió', '''// SJ-PORQUE (frase 13): LA PAUSA «fíjate», en gris azulado con el ⏸ y Atom al doble y a color. Cuatro planos:
// 1. «And notice this, because nobody knows yet why it sank. The English said it blew up,» — el estudio se congela en
//    «notice»; Atom, junto a la mesa con la maqueta del San José (a color), se encoge de hombros en «nobody knows» y la
//    tiza escribe un «?» en la pizarra en «why it sank»; en «The English» brota la ficha inglesa junto a la maqueta y en
//    «blew up» sale la nube del estallido (la versión inglesa): Atom da un respingo.
// 2. «and today the wreck lies broken near the mainmast, right where the gunpowder was kept.» — la bodega (gris): el pie
//    del palo mayor y, junto a él, la santabárbara con sus barriles; la maqueta se parte en «broken»; Atom señala el
//    hueco en «near the mainmast» y en «gunpowder» los barriles recobran el color dentro de su órbita.
// 3. «But the Spaniards who questioned the survivors concluded there was no blast,» — la Aduana (gris): los dos del
//    trinquete con sus mantas ante la mesa; el capitán pregunta, el escribano anota; en «concluded» el sello; en «no
//    blast» niegan con la cabeza y Atom tacha la nubecita con una X roja.
// 4. «and that the badly repaired hull, shaken by its own cannons, simply split open.» — el costado de la carena (gris):
//    Atom señala el parche; con cada cañonazo el casco tiembla y el parche salta clavo a clavo; en «split open» la grieta
//    se abre con su hilillo de agua; la balanza (a color) con la nube a un lado y la gota al otro se queda en equilibrio
//    y Atom se rasca la cabeza.''', COMUN + r'''
const F = (f) => en('fijate', f);
const P2 = F(0.271), P3 = F(0.5284), P4 = F(0.7294);
// LA PAUSA: el decorado congelado en un instante y pasado a gris azulado con el ⏸, en búfer
const gris = (k, f) => horno(k, () => { f(); T.AT.pausa(R, 1, true); });

// 1 · el estudio se congela; la maqueta y el estallido
let GEO1 = null;
const NOT = F(0.0045), NADIE = F(0.0524), PORQ = F(0.0939), HUND = F(0.1111), ING = F(0.2032), VOLO = F(0.2358);
const p1 = (t) => {
  const o = { encuadre: 'estudio', camara: 'general' };
  const T0 = NOT + 0.05, gu = tramo(t, NOT, NOT + 0.3);
  if (gu < 1) { GEO1 = T.estudio(R, Math.min(t, T0), o); T.AT.pausa(R, gu, gu > 0.5); }
  else R.copiar(gris('e1', () => { GEO1 = T.estudio(R, T0, o); }));
  const G = GEO1 ?? {};
  motas(t, 1, 14);
  // la tiza del «?» en la pizarra (a color), que se escribe de arriba abajo
  const [bx0, by0, bx1, by1] = G.pizarra ?? [114, 30, 202, 92];
  const q = tramo(t, PORQ - 0.25, HUND + 0.15);
  if (q > 0) { const qx = rd((bx0 + bx1) / 2 - 9), qy = rd((by0 + by1) / 2 - 15); R.recorte([qx - 2, qy - 2, qx + 22, rd(qy - 2 + 34 * q)]); R.icono('?', qx, qy, hex('#f4f0e4'), hex('#8ab89a'), 5); R.recorte(null);
    if (q < 1) { const cy = rd(qy + 30 * q); R.rect(qx + 8, cy - 1, qx + 11, cy, hex('#ffffff')); } }
  // la maqueta en el hueco de la mesa (a color) y, en «The English», la ficha inglesa que brota delante
  const m = G.mesa ?? [228, 112, 262, 134], yb = G.tablero ?? m[3], mx = rd((m[0] + m[2]) / 2);
  const humo = tramo(t, VOLO - 0.1, VOLO + 0.7);
  T.c_maqueta(R, mx, yb, t, { estado: humo > 0 ? 'estallido' : 'entero', humo, escala: 0.55, dir: -1 });
  const fi = tramo(t, ING - 0.1, ING + 0.2);
  if (fi > 0) { const s = Math.min(1, fi * 1.3); T.c_ficha(R, mx - 30, yb + 4, t, { tipo: 'ingles', escala: 1.2 * s, dir: 1, luz: 1, brillo: fi < 1 ? 1 : 0 }); }
  // Atom al doble: entra, se encoge de hombros, señala y da un respingo con el estallido
  const ent = ease(tramo(t, NOT + 0.25, NADIE + 0.2)), ax = rd(lerp(40, 176, ent));
  const pose = ent > 0 && ent < 1 ? 'camina' : t > NADIE + 0.2 && t < HUND + 0.5 ? 'brazos' : t > ING - 0.25 && t < VOLO + 0.1 ? 'senala' : 'quieto';
  const brinco = t > VOLO && t < VOLO + 0.5 ? rd(Math.sin(tramo(t, VOLO, VOLO + 0.5) * Math.PI) * 6) : 0;
  sombra(ax, 160, 12 - (brinco > 3 ? 3 : 0));
  T.AT.atom(R, ax - (t > VOLO ? rd(tramo(t, VOLO, VOLO + 0.4) * 6) : 0), 160 - brinco, t, { s: 2, dir: 1, pose, cara: t > VOLO ? 'sorpresa' : t > NADIE && t < HUND + 0.6 ? 'triste' : 'normal' });
};

// 2 · la bodega: el pie del palo mayor y la santabárbara
const ROTO = F(0.3342), CERCA = F(0.3559), POLV = F(0.4489);
const palo = (x, y1) => { const K = hex('#1a1424'), C = ['#6a4628', '#8a5e36', '#a8763e', '#4a301c'].map(hex);
  for (let y = 0; y <= y1; y++) { R.pset(x - 9, y, K); R.pset(x + 9, y, K); for (let i = -8; i <= 8; i++) R.pset(x + i, y, C[i < -5 ? 3 : i < 0 ? 0 : i < 5 ? 1 : 2]); if (y % 23 === 5) R.linea(x - 8, y, x + 8, y, C[3]); }
  for (const yy of [26, 70, 114]) { R.rect(x - 10, yy, x + 10, yy + 3, K); R.rect(x - 9, yy + 1, x + 9, yy + 2, hex('#6a6a74')); }   // los zunchos de hierro
  // la carlinga con sus cuñas en el plan
  R.rect(x - 14, y1 - 4, x + 14, y1, K); R.rect(x - 13, y1 - 3, x + 13, y1 - 1, C[0]); for (let i = -12; i <= 12; i += 4) { R.pset(x + i, y1 - 4, C[2]); R.pset(x + i + 1, y1 - 3, C[3]); } };
// un barril de pólvora: negro de brea, los aros de cobre y el tapón
const barril = (x, y, s = 1) => { const K = hex('#1a1424'), C = ['#24242a', '#36363e', '#4e4e58', '#c8843a', '#e8a85a'].map(hex), w = rd(7 * s), hgt = rd(11 * s);
  for (let j = 0; j < hgt; j++) { const ww = w - (j < 2 || j > hgt - 3 ? 1 : 0); for (let i = -ww; i <= ww; i++) R.pset(x + i, y - j, Math.abs(i) === ww ? K : C[i < -ww / 2 ? 0 : i < ww / 3 ? 1 : 2]); }
  for (const jj of [2, rd(hgt / 2), hgt - 3]) { R.linea(x - w + 1, y - jj, x + w - 1, y - jj, C[3]); R.pset(x - rd(w / 2), y - jj, C[4]); }
  R.linea(x - w + 1, y - hgt, x + w - 1, y - hgt, K); R.rect(x - 1, y - hgt - 1, x + 1, y - hgt, hex('#8a5a2a')); };
// la caja donde va la maqueta
const caja = (x0, y0, x1, y1) => { const K = hex('#1a1424'), C = ['#7a5430', '#9a6c3e', '#5a3c20'].map(hex);
  R.rect(x0, y0, x1, y1, K); R.rect(x0 + 1, y0 + 1, x1 - 1, y1 - 1, C[0]); for (let y = y0 + 4; y < y1; y += 4) R.linea(x0 + 1, y, x1 - 1, y, C[2]);
  R.linea(x0 + 1, y0 + 1, x1 - 1, y0 + 1, C[1]); R.linea(x0 + 2, y0 + 2, x1 - 2, y1 - 2, C[2]); };
const BARR = [[90, 161], [108, 161], [126, 161], [99, 145], [117, 145]];
const p2 = (t) => {
  const o = { encuadre: 'bodega', camara: 'cerca', chorro: 0, charco: 0.2 };
  T.galeon(R, t, o);
  palo(72, 160);
  for (const [x, y] of BARR) barril(x, y, 1.35);
  caja(140, 142, 176, 161);
  T.galeonDelante(R, t, o);
  const antes = R.buf.slice();
  T.AT.pausa(R, 1, true);
  // en «gunpowder», los barriles y el pie del palo recobran el color dentro de la órbita de Atom
  const col = tramo(t, POLV - 0.15, POLV + 0.35);
  foco(antes, 102, 146, 36, 22, col); if (col > 0) T.AT.anillo(R, 102, 146, 37, 23, t, col);
  motas(t, 2, 10, [24, 270, 40, 160]);
  // la maqueta sobre la caja (a color), partida en «broken» junto al palo mayor
  const parte = tramo(t, ROTO - 0.1, ROTO + 0.8);
  T.c_maqueta(R, 158, 142, t, { estado: parte > 0 ? 'partido' : 'entero', parte, escala: 0.62, dir: -1 });
  // Atom al doble, a la izquierda: señala el hueco de la maqueta y luego los barriles
  const pose = t > CERCA - 0.25 ? 'senala' : 'quieto';
  sombra(36, 162, 12);
  T.AT.atom(R, 36, 162, t, { s: 2, dir: 1, pose, cara: t > POLV ? 'sorpresa' : t > ROTO ? 'normal' : 'sonrisa' });
};

// 3 · la Aduana: los supervivientes con sus mantas; «no blast»
const PREG = F(0.5844), SUPER = F(0.6188), CONC = F(0.6432), NO = F(0.6928);
const p3 = (t) => {
  const o = { encuadre: 'aduana', camara: 'general' };
  const r = T.portobelo(R, t, o);
  const sit = r.sitios ?? [100, 128, 156, 184], suJ = 136;
  const niega = t > NO - 0.05 && t < NO + 1.1, nd = (k, d) => niega ? (Math.floor(t * 7 + k) % 2 ? 1 : -1) : d;
  act(EL.capitanSJ, sit[0], suJ, t, { dir: nd(0, 1), habla: t < CONC && Math.sin(t * 8) > 0, dedo: t > PREG && t < SUPER + 0.4 }, false);
  const re = act(EL.escribanoParl, sit[1] + 2, suJ, t, { dir: nd(1, 1), sostiene: niega ? undefined : [sit[1] + 10 + rd(Math.sin(t * 9) * 2), 131] }, false);
  act(EL.capitan2SJ, sit[2] + 6, suJ, t, { dir: nd(2, -1), sostiene: t > CONC - 0.3 && t < CONC + 0.5 ? [sit[2] + 1, rd(124 + tramo(t, CONC - 0.3, CONC) * 6)] : undefined }, false);
  T.portobeloDelante(R, t, o);
  // la hoja del interrogatorio y el sello
  R.rect(sit[1] + 6, 131, sit[1] + 18, 133, hex('#f2ead2')); for (let i = 0; i < 4; i++) R.pset(sit[1] + 8 + i * 2, 132, hex('#5a5a64'));
  if (t > CONC) { R.rect(sit[2] - 6, 131, sit[2] + 4, 133, hex('#f2ead2')); R.rect(sit[2] - 3, 131, sit[2], 133, hex('#b8202a')); }
  // los dos del trinquete, con sus mantas, delante de la mesa
  for (const [def, x, k] of [[EL.naufragoSJ, 112, 0], [EL.naufrago2SJ, 140, 1]]) {
    act(def, x, 170, t, { dir: nd(k + 3, k ? -1 : 1), triste: !niega, habla: k === 0 && t > SUPER && t < CONC && Math.sin(t * 7) > 0 });
    manta(def, x, 170, t, k ? ['#7a8a5a', '#a8b478', '#4a5236', '#d8dca8'] : ['#9a7a4e', '#c8a46a', '#5a4630', '#e8d4a0']);
  }
  const antes = R.buf.slice();
  T.AT.pausa(R, 1, true);
  // en «survivors», los dos recobran el color dentro de la órbita de Atom
  const col = tramo(t, SUPER - 0.15, SUPER + 0.3);
  foco(antes, 126, 157, 30, 22, col); if (col > 0) T.AT.anillo(R, 126, 157, 31, 22, t, col);
  motas(t, 3, 10, [20, 270, 40, 160]);
  // Atom al doble, junto a la ventana, sostiene la nubecita del estallido (la versión inglesa) y en «no blast» la tacha
  const ra = T.AT.atom(R, 258, 160, t, { s: 2, dir: -1, pose: 'sostiene', cara: t > NO + 0.2 ? 'sonrisa' : 'normal' });
  const [nx, ny] = ra?.mano ? [rd(ra.mano[0]) - 4, rd(ra.mano[1]) - 12] : [230, 128];
  for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; R.disco(rd(nx + Math.cos(a) * 8), rd(ny + Math.sin(a) * 5), 4, hex('#1a1424')); }
  for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; R.disco(rd(nx + Math.cos(a) * 8), rd(ny + Math.sin(a) * 5), 3, hex(k < 4 ? '#c8c8d4' : '#f2f2f8')); }
  R.disco(nx, ny, 6, hex('#ffffff')); R.disco(nx + 2, ny + 2, 3, hex('#e0e0ea'));
  const nb = tramo(t, NO - 0.25, NO + 0.05);
  if (nb > 0) { const L = rd(13 * nb); for (let i = -L; i <= L; i++) for (const s of [-1, 1]) for (let w = -1; w <= 1; w++) { R.pset(nx + i, ny + s * i + w, hex('#d8202a')); } for (let i = -L; i <= L; i++) for (const s of [-1, 1]) R.pset(nx + i, ny + s * i + 2, hex('#6a0a10')); }
};

// 4 · la carena: el parche salta y la grieta se abre; la balanza en equilibrio
const MAL = F(0.7552), SACUDE = F(0.8346), CANON = F(0.8825), SIMPLE = F(0.9349), ABRE = F(0.9557);
const GOLPES = [SACUDE + 0.15, F(0.8744), CANON + 0.25];
const p4 = (t) => {
  let parche = 1; GOLPES.forEach((g, k) => { if (t > g) parche = [0.62, 0.46, 0.2][k]; });
  const o = { encuadre: 'carena', camara: 'cerca', parche };
  const r = T.cartagena(R, t, o);
  const [gx, gy] = r.grieta ?? [206, 127];
  // la grieta que se abre, con el hilillo de agua
  const ab = tramo(t, ABRE - 0.3, ABRE + 0.5);
  if (ab > 0) { const K = hex('#0e0a10'), L = rd(6 + 16 * ab);
    for (let i = -L; i <= L; i++) { const y = gy + rd(i * 0.35 + Math.sin(i * 1.7) * 1.2), w = Math.max(0, rd((1 - Math.abs(i) / L) * 3 * ab)); for (let j = -w; j <= w; j++) R.pset(gx + i, y + j, K); }
    for (let k = 0; k < 10; k++) { const f = ((t * 1.5 + k / 10) % 1); R.pset(gx + 2 + (k % 2), gy + 3 + rd(f * (158 - gy)), hex(k % 3 ? '#6ab8e0' : '#cfefff')); } }
  // el polvo y las astillas que caen con cada cañonazo
  GOLPES.forEach((g, k) => { const u = tramo(t, g, g + 0.8); if (u > 0 && u < 1) for (let q = 0; q < 8; q++) R.pset(rd(gx - 12 + hh(q, k, 1) * 26 + Math.sin(u * 6 + q) * 2), rd(gy - 4 + u * u * (40 + hh(q, k, 2) * 20)), q % 2 ? hex('#c8a070') : hex('#8a6a44')); });
  // en el tercer cañonazo, la tabla del parche sale despedida y cae dando vueltas
  const vu = tramo(t, GOLPES[2], GOLPES[2] + 0.9);
  if (vu > 0 && vu < 1) { const px = gx - 4 - vu * 34, py = gy + vu * vu * 34 - Math.sin(vu * Math.PI) * 10, an = vu * 7, ca = Math.cos(an), sa = Math.sin(an);
    const pt = (a, b) => [rd(px + a * ca - b * sa), rd(py + a * sa + b * ca)]; R.poligono([pt(-12, -3), pt(12, -3), pt(12, 3), pt(-12, 3)], hex('#1a1424')); R.poligono([pt(-11, -2), pt(11, -2), pt(11, 2), pt(-11, 2)], hex('#a8783e')); }
  T.cartagenaDelante(R, t, o);
  // el temblor de cada cañonazo: todo el cuadro se sacude
  const sac = GOLPES.reduce((s, g) => s + Math.max(0, 1 - Math.abs(t - g) * 6), 0);
  if (sac > 0) { const dx = rd(Math.sin(t * 90) * 2 * Math.min(1, sac)), B = R.buf, cp = B.slice(); for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const xx = Math.min(319, Math.max(0, x - dx)); B[y * 320 + x] = cp[y * 320 + xx]; } }
  const antes = R.buf.slice();
  T.AT.pausa(R, 1, true);
  // en «badly repaired hull», el parche y la grieta recobran el color dentro de la órbita de Atom
  const col = tramo(t, MAL - 0.15, MAL + 0.35);
  foco(antes, gx - 6, gy + 6, 34, 26, col); if (col > 0) T.AT.anillo(R, gx - 6, gy + 6, 35, 27, t, col);
  motas(t, 4, 10, [140, 270, 40, 160]);
  // Atom al doble señala el parche; al final se rasca la cabeza
  const rasca = t > ABRE + 0.3;
  sombra(158, 160, 12);
  T.AT.atom(R, 158, 160, t, { s: 2, dir: 1, pose: rasca ? 'saluda' : t > MAL - 0.2 && t < SIMPLE ? 'senala' : 'quieto', cara: rasca ? 'normal' : t > SACUDE ? 'sorpresa' : 'normal' });
  if (rasca) { const u = tramo(t, ABRE + 0.3, ABRE + 0.6); R.icono('?', 150, rd(98 - u * 4 + Math.sin(t * 3)), hex('#ffd34a'), hex('#1a1424'), 2); }
  // la balanza (a color): la nube a la izquierda; en «split open» cae la gota a la derecha y se queda en equilibrio
  const ll = tramo(t, SIMPLE, ABRE);
  const inc = -0.75 * (1 - ease(ll)), vib = tramo(t, ABRE - 0.1, ABRE + 0.1) * (1 - tramo(t, ABRE + 0.1, E.duracion - 0.1));
  sombra(274, 160, 14);
  const rb = T.c_balanza(R, 274, rd(160 - 62 * 0.9), t, { pie: true, escala: 0.9, inclina: inc + Math.sin(t * 9) * 0.18 * vib, vibra: vib });
  if (rb?.izq) { const [x, y] = rb.izq.map(rd); for (let k = 0; k < 5; k++) R.disco(x - 4 + k * 2, y - 3 - (k % 2), 3, hex('#1a1424')); for (let k = 0; k < 5; k++) R.disco(x - 4 + k * 2, y - 3 - (k % 2), 2, hex(k % 2 ? '#f2f2f8' : '#c8c8d4')); }
  if (rb?.der && ll > 0) { const [x, y] = rb.der.map(rd), yy = rd(lerp(y - 40, y - 1, Math.min(1, ll * 1.25))); R.icono('gota', x - 3, yy - 7, hex('#6ab8e0'), hex('#1a1424'), 1); }
};

const año = 1708;
const efectos = [[NOT, 'tapestop'], [PORQ, 'lapiz'], [ING, 'pop'], [VOLO, 'boom'],
  [ROTO, 'toc'], [POLV, 'brillo'],
  [PREG, 'lapiz'], [CONC, 'sello'], [NO, 'pop'],
  [GOLPES[0], 'boom'], [GOLPES[2], 'toc'], [ABRE, 'burbujas'], [ABRE + 0.5, 'tic']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4]], { efectos, año });
''')
