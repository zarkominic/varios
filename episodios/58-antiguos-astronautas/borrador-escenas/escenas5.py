E = {}
E['aa-nuremberg'] = ('Una batalla en el cielo', '''// AA-NUREMBERG (frases 16–18), 1561 → 1566, cartela «1561». Once planos:
// 1. (calle general) amanece en una calle de Núremberg: el tendero abre los postigos, un vecino sale de su casa y una
//    vecina baja la calle; en el cielo empieza algo, y a «sky» los tres miran arriba y el vecino señala;
// 2. (tejados general, corta en «At dawn») la plaza se llena: vecinos y vecinas entran por los dos lados, hablan, y a
//    «many men and women» todos señalan las esferas rojas, azules y negras que pelean sobre los tejados;
// 3. (tejados cerca, corta en «red») en una azotea: el vecino señala cada cosa (esferas, cruces, tubos); la vecina deja
//    la ropa tendida, se acerca y se asusta con los tubos;
// 4. (muralla general, corta en «fight») junto a la muralla, dos vecinos en el camino ven la pelea; a «fell» todo cae
//    envuelto en humo detrás de la torre y el vecino sale corriendo;
// 5. (taller cerca, corta en «We know») la mesa de Glaser: su brazo talla la plancha de peral con la gubia («carved»)
//    y la entinta con la bala de cuero («woodcut»);
// 6. (taller general, corta en «and sold») Glaser tira de la barra de la prensa, sale la hoja con la batalla y se la
//    vende a un vecino que entra por la puerta (la moneda);
// 7. (basilea general, corta en «in Basel») 1566: en el muelle del Rin un pregonero alza la hoja de Basilea y, a
//    «black balls», las bolas negras cruzan delante del sol; el pescador y la vecina miran y señalan;
// 8. (basilea cerca, corta en «And notice») junto a la ventana de Basilea, con la otra hoja colgada a secar, el impresor
//    alza la de Núremberg («both of them»), señala el sol («beside the sun») y con el «cold air» se escarcha el cristal;
// 9. (estudio mesa, corta en «ice crystals») Atom alza un cristalito de hielo, la luz de la lámpara se abre en un halo
//    con dos soles falsos («halos»); GAG 5: se pone gafas de sol y ve tres soles, se cambia de gafas y siguen tres;
// 10. (muralla cerca, corta en «the real one») en el adarve al alba, el sol con su halo y los dos soles falsos; tañe la
//    campana; el centinela mira fijo al sol («stares»), aparta la vista y ve manchas oscuras que flotan («dark spots»);
// 11. (calle cerca, corta en «Glaser») Glaser llega con sus hojas, mira a la hornacina («a warning from God»), sale un
//    vecino por la puerta y Glaser le alza la hoja con la batalla («he carved a battle»); la vecina se asoma.''', r'''
const n = (f) => en('nuremberg', f), g = (f) => en('glaser', f), fj = (f) => en('fijate', f);
const P2 = n(0.238), P3 = n(0.529), P4 = n(0.799), P5 = g(-0.01), P6 = g(0.262), P7 = g(0.616), P8 = g(1.007), P9 = fj(0.23), P10 = fj(0.484), P11 = fj(0.747);
const X = (u) => Math.round(u);
const ent = (t, a, b, x0, x1) => X(lerp(x0, x1, tramo(t, a, b)));
const anda = (t, a, b) => t > a && t < b;
// el reparto de 1561: variantes del vecino y la vecina con otros colores de ropa (o.pal)
const VR = { C: hex('#8a3a2a'), c: hex('#62281e'), o: hex('#8a3a2a') }, VA = { C: hex('#3a4a6a'), c: hex('#2a3450'), o: hex('#3a4a6a') }, VG = { C: hex('#6a6a72'), c: hex('#4a4a52'), o: hex('#6a6a72'), H: hex('#9a9aa0'), h: hex('#c0c0c4') };
const MV = { C: hex('#6a4a2a'), c: hex('#4a321c') }, MR = { C: hex('#8a2a3a'), c: hex('#62202a') }, MG = { C: hex('#4a6a3a'), c: hex('#34502a') };
// la hoja en la mano de un actor (c_hoja1561 se apoya en su centro de abajo)
const hojaMano = (r, t, o = {}) => { if (r && r.mano) T.c_hoja1561(R, X(r.mano[0] + (o.dx ?? 0)), X(r.mano[1] + (o.dy ?? 6)), t, { escala: o.escala ?? 0.8, colgada: true, ciudad: o.ciudad }); };
// una cesta al brazo
const cesta = (r, col = '#a8743c') => { if (!r || !r.mano) return; const [x, y] = r.mano.map(X); R.rect(x - 4, y + 1, x + 4, y + 6, T.C.k); R.rect(x - 3, y + 2, x + 3, y + 5, hex(col)); R.rect(x - 3, y + 2, x + 3, y + 2, hex('#c8955a')); R.pset(x - 1, y + 3, hex('#7a4a24')); R.pset(x + 2, y + 4, hex('#7a4a24')); R.pset(x - 2, y + 1, hex('#c83a3a')); R.pset(x + 1, y + 1, hex('#4a8a3a')); R.pset(x, y, T.C.k); R.pset(x - 3, y - 1, T.C.k); R.pset(x + 3, y - 1, T.C.k); };
// el vaho de la boca con el frío
const vaho = (x, y, t, a) => { for (let k = 0; k < 3; k++) { const u = (t * 0.9 + k / 3) % 1; if (u > a) continue; const px = X(x + u * 9), py = X(y - u * 6 + Math.sin(t * 3 + k) * 1); R.pset(px, py, hex('#f4f8fc')); if (u < 0.6) R.pset(px + 1, py, hex('#dce8f4')); if (u > 0.3) R.pset(px, py - 1, hex('#dce8f4')); } };
// una mancha oscura de las que se ven tras mirar al sol: tramada, con un borde violeta (a 0–1)
const mancha = (cx, cy, r, a) => { if (a <= 0) return; for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const d = Math.hypot(x, y * 1.15) / r; if (d > 1) continue; const px = X(cx + x), py = X(cy + y); if (px < 0 || py < 0 || px > 319 || py > 179) continue;
  const bay = (BAY[(py & 3) * 4 + (px & 3)] + 0.5) / 16, k = a * 1.15 * (1 - d * d * d); if (bay < k) R.pset(px, py, d > 0.75 ? hex('#5a3a5a') : hex('#2a1a30')); } };
const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

// ── 1 · la calle al amanecer: el tendero abre, el vecino sale, la vecina baja; a «sky» miran arriba ────────────────
const p1 = (t) => {
  const arriba = n(0.169), ve = n(0.137);
  const gg = T.nuremberg(R, t, { encuadre: 'calle', batalla: 0.28 * tramo(t, ve - 0.6, P2), abre: tramo(t, 0.4, 2.0) });
  const hu = (gg.tienda && gg.tienda.hueco) || [237, 119, 297, 159];
  R.recorte(hu); R.actor(EL.vecinoNurembergAA, 262, 163, t, { dir: -1, pal: VA, sorpresa: t > arriba, dedo: t > arriba + 0.3 }); R.recorte(null);
  T.nurembergDelante(R, t, { encuadre: 'calle', mostrador: true });
  // la vecina baja la calle desde el fondo, con su cesta
  const vy = X(lerp(150, 162, tramo(t, 0.3, ve))), vx = ent(t, 0.3, ve, 176, 160);
  const rv = R.actor(EL.vecinaNurembergAA, vx, vy, t, { dir: -1, anda: anda(t, 0.3, ve), sostiene: t < arriba, sorpresa: t > arriba, sinObjeto: true });
  if (t < arriba) cesta(rv); else { R.rect(vx - 2, vy - 3, vx + 6, vy, T.C.k); R.rect(vx - 1, vy - 2, vx + 5, vy - 1, hex('#a8743c')); }
  // el vecino sale por la puerta de su casa (se abre: el hueco oscuro) y se para junto al pozo
  const sale = t > 0.9, vxx = ent(t, 1.1, n(0.087), 64, 86);
  if (t > 0.9 && t < 1.6) { R.rect(66, 130, 77, 171, hex('#2a1a12')); R.rect(66, 130, 67, 171, hex('#4a2e1e')); }
  if (sale) R.actor(EL.vecinoNurembergAA, vxx, 171, t, { dir: 1, anda: anda(t, 1.1, n(0.087)), sorpresa: t > ve, dedo: t > arriba });
  T.nurembergDelante(R, t, { encuadre: 'calle' });
};

// ── 2 · la plaza se llena; a «many men and women» todos señalan la batalla ───────────────────────────────────────
const p2 = (t) => {
  const many = n(0.481), women = n(0.508);
  T.nuremberg(R, t, { encuadre: 'tejados', batalla: lerp(0.28, 0.6, tramo(t, P2, P3)) });
  const se = (k) => t > many + k * 0.12;
  // fila de atrás (más pequeños de suelo, más arriba)
  const ra = R.actor(EL.vecinaNurembergAA, 176, 156, t, { dir: -1, pal: MV, habla: t < n(0.42) && Math.sin(t * 7) > 0, sostiene: !se(1), sinObjeto: true, dedo: se(1), sorpresa: t > women });
  if (!se(1)) cesta(ra);
  R.actor(EL.vecinoNurembergAA, 150, 155, t, { dir: 1, pal: VG, habla: t > n(0.3) && t < n(0.42) && Math.sin(t * 6) > 0, dedo: se(2), sorpresa: t > women + 0.1 });
  // entran por la izquierda y por la derecha
  R.actor(EL.vecinoNurembergAA, ent(t, P2 + 0.2, n(0.39), 24, 92), 167, t, { dir: 1, anda: anda(t, P2 + 0.2, n(0.39)), dedo: se(0), sorpresa: t > women });
  R.actor(EL.vecinaNurembergAA, ent(t, P2 + 0.6, n(0.43), 296, 226), 168, t, { dir: -1, pal: MR, anda: anda(t, P2 + 0.6, n(0.43)), dedo: se(3), sorpresa: t > women + 0.2 });
  R.actor(EL.vecinoNurembergAA, ent(t, P2 + 1.4, n(0.45), 300, 254), 172, t, { dir: -1, pal: VR, anda: anda(t, P2 + 1.4, n(0.45)), brazos: t > women + 0.2 && t < women + 1.2, sorpresa: t > women });
  R.actor(EL.vecinaNurembergAA, 120, 171, t, { dir: 1, pal: MG, habla: t < n(0.36) && Math.sin(t * 8) > 0, dedo: se(4), sorpresa: t > women + 0.1 });
  T.nurembergDelante(R, t, { encuadre: 'tejados' });
};

// ── 3 · en la azotea: el vecino señala cada cosa; la vecina deja la ropa y se asusta con los tubos ───────────────
const p3 = (t) => {
  const red = n(0.536), blue = n(0.577), cross = n(0.712), tubes = n(0.751);
  T.nuremberg(R, t, { encuadre: 'tejados', camara: 'cerca', batalla: lerp(0.6, 0.78, tramo(t, P3, P4)) });
  // el vecino señala: arriba a la derecha (esferas), luego más arriba (cruces)
  const dS = t > red - 0.1;
  R.actor(EL.vecinoNurembergAA, 112, 172, t, { dir: 1, dedo: dS, sorpresa: t > blue, habla: t > n(0.62) && t < cross && Math.sin(t * 7) > 0 });
  // la vecina tiende la ropa, se vuelve y se acerca
  const va = tramo(t, blue, n(0.66)), vx = X(lerp(246, 176, va));
  const r = R.actor(EL.vecinaNurembergAA, vx, 172, t, { dir: va > 0 ? -1 : 1, anda: va > 0 && va < 1, sostiene: va === 0 ? [vx + 18, 152] : false, sorpresa: t > tubes, brazos: t > tubes + 0.2 && t < P4 - 0.2 });
  if (va === 0 && r.mano) { const [mx, my] = r.mano.map(X); R.rect(mx - 1, my - 1, mx + 5, my + 6, T.C.k); R.rect(mx, my, mx + 4, my + 5, hex('#f2eee2')); R.rect(mx, my + 4, mx + 4, my + 5, hex('#c8c0b0')); }
  // un vecino mayor junto a las macetas, que se hace visera
  R.actor(EL.vecinoNurembergAA, 66, 172, t, { dir: 1, pal: VG, dedo: t > cross - 0.2, sorpresa: t > cross });
  T.nurembergDelante(R, t, { encuadre: 'tejados', camara: 'cerca' });
};

// ── 4 · la muralla: la pelea y, a «fell», todo cae envuelto en humo detrás de la torre ──────────────────────────
const p4 = (t) => {
  const fell = n(0.934), hour = n(0.861);
  T.nuremberg(R, t, { encuadre: 'muralla', batalla: lerp(0.78, 0.8, tramo(t, P4, fell - 0.4)) + 0.2 * tramo(t, fell - 0.4, n(0.995)) });
  const huye = tramo(t, fell + 0.4, P5 + 0.2);
  const vx = t < fell + 0.4 ? ent(t, P4, n(0.86), 14, 104) : X(lerp(104, -20, huye));
  R.actor(EL.vecinoNurembergAA, vx, 170, t, { dir: t < fell + 0.4 ? 1 : -1, anda: anda(t, P4, n(0.86)) || (huye > 0 && huye < 1), sorpresa: t > hour, brazos: t > fell - 0.1 && t < fell + 0.4 });
  const r = R.actor(EL.vecinaNurembergAA, ent(t, P4 + 0.3, n(0.9), 300, 236), 172, t, { dir: -1, pal: MR, anda: anda(t, P4 + 0.3, n(0.9)), sostiene: t < fell, sinObjeto: true, sorpresa: t > fell, dedo: t > fell + 0.2 });
  if (t < fell) cesta(r, '#8a5a2a');
  else { const cx = 226 + X(Math.min(1, (t - fell) * 2) * 4); R.rect(cx - 4, 167, cx + 4, 172, T.C.k); R.rect(cx - 3, 168, cx + 3, 171, hex('#8a5a2a')); R.pset(cx + 6, 171, hex('#c83a3a')); R.pset(cx + 8, 172, hex('#c83a3a')); R.pset(cx - 6, 172, hex('#4a8a3a')); }
  T.nurembergDelante(R, t, { encuadre: 'muralla' });
};

// ── 5 · la mesa de Glaser: talla la plancha («carved») y la entinta («woodcut») ───────────────────────────────────
const p5 = (t) => {
  const carved = g(0.136), wood = g(0.202), dab = g(0.229);
  T.nuremberg(R, t, { encuadre: 'taller', camara: 'cerca', tallado: lerp(0.45, 1, tramo(t, P5 + 0.3, wood)), tinta: tramo(t, dab, P6 - 0.05), hoja: 0 });
  // el brazo de Glaser entra desde abajo a la izquierda: talla de izquierda a derecha y luego vuelve con la bala de tinta
  const fuera = tramo(t, wood, wood + 0.25) - tramo(t, wood + 0.3, dab);
  let wx, wy;
  if (t < wood) { const u = tramo(t, P5 + 0.3, wood); wx = 24 + u * 44 + Math.sin(t * 18) * 2; wy = 134 + Math.sin(u * 9) * 4 + (Math.sin(t * 18) > 0.7 ? 1 : 0); }
  else { wx = 34 + Math.sin(t * 9) * 8; wy = 132 + Math.abs(Math.sin(t * 9)) * 5; }
  wx = lerp(wx, 18, fuera); wy = lerp(wy, 196, fuera);
  if (fuera < 1) {
    T.brazo(R, X(wx - 22), 190, X(wx), X(wy), '#ece4cc', 1);
    const hx = X(wx) + 12, hy = X(wy) - 1;
    if (t < wood) {   // la gubia: mango de madera y la hoja de acero que muerde la plancha; las virutas saltan
      R.linea(hx - 2, hy + 2, hx + 6, hy - 4, T.C.k); R.linea(hx - 1, hy + 1, hx + 5, hy - 4, hex('#a8743c')); R.linea(hx + 6, hy - 4, hx + 10, hy - 7, hex('#c0c4d4'));
      for (let k = 0; k < 3; k++) { const u = (t * 3 + k / 3) % 1; R.pset(X(hx + 10 + u * 8 - k), X(hy - 8 - u * 10 + u * u * 14), hex('#e8c890')); }
    } else {   // la bala de tinta, de cuero, con su mango
      R.disco(hx + 3, hy, 5, T.C.k); R.disco(hx + 3, hy, 4, hex('#5a3a24')); R.pset(hx + 2, hy - 2, hex('#8a6a4a')); R.disco(hx + 3, hy + 2, 2, hex('#1a1620'));
      R.linea(hx - 2, hy + 1, hx, hy + 1, hex('#a8743c'));
    }
  }
  T.nurembergDelante(R, t, { encuadre: 'taller', camara: 'cerca' });
};

// ── 6 · la prensa: tira de la barra, sale la hoja y se la vende a un vecino ───────────────────────────────────────
const p6 = (t) => {
  const tira = tramo(t, P6 + 0.05, g(0.31)) - tramo(t, g(0.33), g(0.37)), hoja = tramo(t, g(0.33), g(0.401));
  const gg = T.nuremberg(R, t, { encuadre: 'taller', tira, hoja });
  const coge = g(0.41), vende = g(0.52);
  // Glaser: en la barra; después lleva la hoja hacia el vecino
  const gx = t < coge ? 96 : ent(t, coge, g(0.48), 96, 142);
  const en_barra = t < g(0.37);
  const rG = R.actor(EL.glaserAA, gx, 160, t, { dir: en_barra ? -1 : 1, anda: anda(t, coge, g(0.48)), sostiene: en_barra ? [gx + 2, 132] : t < vende ? true : false, habla: t > g(0.48) && t < vende + 0.5 && Math.sin(t * 7) > 0, sonrisa: t > vende });
  if (!en_barra && t > g(0.4) && t < vende) hojaMano(rG, t);
  // el vecino entra por la puerta, recibe la hoja, paga y se va con ella
  const vx = t < vende + 0.6 ? ent(t, g(0.4), g(0.49), 276, 166) : ent(t, vende + 0.6, P7 + 0.3, 166, 276);
  if (t > g(0.4)) { const rV = R.actor(EL.vecinoNurembergAA, vx, 162, t, { dir: t < vende + 0.6 ? -1 : 1, anda: anda(t, g(0.4), g(0.49)) || anda(t, vende + 0.6, P7 + 0.3), sostiene: t > vende, sonrisa: t > vende });
    if (t > vende) hojaMano(rV, t);
    // la moneda que le pasa a Glaser
    const m = tramo(t, vende + 0.1, vende + 0.5); if (m > 0 && m < 1) { const mx = X(lerp(vx + 2, gx + 14, m)), my = X(146 - Math.sin(m * Math.PI) * 8); R.disco(mx, my, 2, T.C.k); R.pset(mx, my, hex('#f0c040')); R.pset(mx - 1, my, hex('#c8901c')); } }
  T.nurembergDelante(R, t, { encuadre: 'taller' });
};

// ── 7 · Basilea, 1566: el pregonero alza la hoja; a «black balls» las bolas cruzan delante del sol ──────────────────
const p7 = (t) => {
  const another = g(0.686), balls = g(0.782), sun = g(0.964);
  T.nuremberg(R, t, { encuadre: 'basilea', bolas: tramo(t, balls - 0.2, P8 + 0.3) });
  const alza = t > another - 0.2;
  const rP = R.actor(EL.glaserAA, 128, 166, t, { dir: 1, pal: { B: hex('#3a3a4a'), b: hex('#2a2a36') }, sostiene: alza ? [146, 134] : true, habla: t > another && t < balls && Math.sin(t * 8) > 0, sorpresa: t > balls + 0.3 });
  hojaMano(rP, t, { escala: alza ? 1.1 : 0.8, ciudad: 'basilea', dy: alza ? 2 : 6 });
  R.actor(EL.vecinoNurembergAA, ent(t, P7 + 0.2, g(0.75), 300, 198), 168, t, { dir: -1, pal: VA, anda: anda(t, P7 + 0.2, g(0.75)), dedo: t > balls, sorpresa: t > g(0.87) });
  const r = R.actor(EL.vecinaNurembergAA, ent(t, P7, g(0.72), 20, 74), 170, t, { dir: 1, pal: MG, anda: anda(t, P7, g(0.72)), sostiene: t < g(0.87), sinObjeto: true, sorpresa: t > balls + 0.2, dedo: t > g(0.87) });
  if (t < g(0.87)) cesta(r, '#9a7448');
  T.nurembergDelante(R, t, { encuadre: 'basilea' });
};

// ── 8 · la ventana de Basilea: las dos hojas, el sol al lado, y el frío que escarcha el cristal ─────────────────────
const p8 = (t) => {
  const both = fj(0.04), beside = fj(0.086), cold = fj(0.15);
  const gg = T.nuremberg(R, t, { encuadre: 'basilea', camara: 'cerca' });
  // la escarcha que crece en los vidrios con el «cold air»: estrellitas de seis puntas, recortadas al hueco
  const hu = gg.hueco || [131, 23, 249, 109], es = tramo(t, cold - 0.2, P9);
  if (es > 0) { R.recorte(hu); for (let k = 0; k < 26; k++) { if (k / 26 > es) break; const x = X(hu[0] + 4 + ((k * 53) % 100) / 100 * (hu[2] - hu[0] - 8)), y = X(hu[1] + 4 + ((k * 37) % 100) / 100 * (hu[3] - hu[1] - 8)), c = (Math.floor(t * 3) + k) % 5 ? hex('#e8f4ff') : hex('#ffffff');
    R.pset(x, y, c); R.pset(x - 1, y, hex('#b8d8f0')); R.pset(x + 1, y, hex('#b8d8f0')); R.pset(x, y - 1, hex('#b8d8f0')); R.pset(x, y + 1, hex('#b8d8f0')); } R.recorte(null); }
  // el impresor llega con la hoja de Núremberg, la alza junto a la de Basilea y señala el sol
  const ix = ent(t, P8, fj(0.035), 24, 94), alza = t > both && t < beside - 0.1;
  const rI = R.actor(EL.glaserAA, ix, 174, t, { dir: 1, pal: { B: hex('#3a3a4a'), b: hex('#2a2a36') }, anda: anda(t, P8, fj(0.035)), sostiene: t < beside - 0.1 ? (alza ? [ix + 22, 140] : true) : false, dedo: t > beside - 0.1 && t < cold + 0.6, sonrisa: t > beside && t < cold, habla: t > beside && t < cold && Math.sin(t * 7) > 0 });
  if (t < beside - 0.1) hojaMano(rI, t, { escala: alza ? 1.1 : 0.8, dy: alza ? 2 : 6 });
  else { R.rect(ix - 9, 166, ix + 3, 174, T.C.k); R.rect(ix - 8, 167, ix + 2, 173, hex('#e8dcc0')); R.linea(ix - 7, 169, ix + 1, 169, hex('#8a7a5a')); R.linea(ix - 7, 171, ix - 1, 171, hex('#8a7a5a')); }
  // la impresora de la casa entra con una jarra que humea; con el frío, los dos echan vaho
  const mx = ent(t, beside, fj(0.17), 304, 262);
  if (t > beside) { const rM = R.actor(EL.vecinaNurembergAA, mx, 174, t, { dir: -1, pal: MR, anda: anda(t, beside, fj(0.17)), sostiene: true, sorpresa: t > cold && t < cold + 1 });
    if (rM.mano) { const [x, y] = rM.mano.map(X); R.rect(x - 3, y - 1, x + 2, y + 5, T.C.k); R.rect(x - 2, y, x + 1, y + 4, hex('#8a8a96')); R.pset(x + 3, y + 2, T.C.k); vaho(x - 1, y - 2, t, 0.8); } }
  if (t > cold) { vaho(ix + 15, 154, t, tramo(t, cold, cold + 0.5)); if (t > beside) vaho(mx - 2, 154, t + 0.4, tramo(t, cold, cold + 0.5)); }
  T.nurembergDelante(R, t, { encuadre: 'basilea', camara: 'cerca' });
  // las pistas: las dos hojas («both of them») y el sol al lado («right beside the sun»), con la órbita de Atom
  const fuera = 1 - tramo(t, cold + 0.6, cold + 1.0);
  if (fuera > 0) { const a1 = tramo(t, both, both + 0.6), a2 = tramo(t, both + 0.4, both + 1.0), a3 = tramo(t, beside, beside + 0.5);
    if (a1 > 0) T.AT.anillo(R, 156, 46, 25, 18, t, a1 * fuera); if (a2 > 0) T.AT.anillo(R, 240, 40, 13, 11, t, a2 * fuera); if (a3 > 0) T.AT.anillo(R, 214, 50, 11, 11, t, a3 * fuera); }
};

// ── 9 · el estudio: el cristalito de hielo abre el halo; GAG 5: gafas de sol y tres soles, y otras gafas, tres soles ──
const p9 = (t) => {
  const ice = fj(0.249), bend = fj(0.287), halos = fj(0.342), gaf1 = fj(0.399), gaf2 = fj(0.441);
  const gg = T.estudio(R, t, { encuadre: 'estudio', camara: 'mesa' });
  T.c_maqueta(R, 190, 16, t, { escala: 2, largo: 14, sombra: 120, forma: 'esfera' });
  const alza = tramo(t, P9 + 0.1, ice);
  const conGafas = t > gaf1;
  const r = T.AT.atom(R, 120, 150, t, { s: 2, dir: 1, pose: alza > 0 ? 'sostiene' : 'quieto', cara: t > gaf2 + 0.4 ? 'sorpresa' : conGafas ? 'sonrisa' : t > halos ? 'sorpresa' : 'normal', habla: t < ice && Math.sin(t * 9) > 0 ? 0.6 : 0 });
  if (r && r.mano) {
    const [mx, my] = r.mano; const cx = X(lerp(mx + 4, mx + 10, alza)), cy = X(lerp(my, my - 22, alza));
    const luz = gg.lampara ? [gg.lampara[0], gg.lampara[1]] : [250, 60];
    T.c_gagAA(R, cx, cy, t, { tipo: 'cristal', escala: 1.4, halo: tramo(t, bend, halos), luz, centro: [cx, cy] });
    // GAG 5: con las gafas puestas todo se oscurece (verde con las primeras, rojizo con las segundas) y siguen tres soles
    if (conGafas) { const ve = tramo(t, gaf1, gaf1 + 0.2); T.tinte(R, 0, 179, t > gaf2 ? [70, 20, 30] : [10, 40, 30], 0.45 * ve);
      for (const dx of [-31, 0, 31]) { const p = 0.5 + 0.5 * Math.sin(t * 9 + dx); R.disco(cx + dx, cy, 3, hex('#ffd070')); R.disco(cx + dx, cy, 2, hex('#fff6c8')); if (p > 0.5) { R.pset(cx + dx, cy - 5, hex('#fff6c8')); R.pset(cx + dx, cy + 5, hex('#fff6c8')); R.pset(cx + dx - 5, cy, hex('#fff6c8')); R.pset(cx + dx + 5, cy, hex('#fff6c8')); } }
      if (r.centro) { const [fx, fy] = r.centro; T.c_gagAA(R, X(fx + 1), X(fy - 1), t, { tipo: 'gafas', escala: 1.2, modelo: t > gaf2 ? 2 : 0, soles: true }); } }
    // el cambio de gafas: un destellito de «pop»
    for (const tg of [gaf1, gaf2]) { const u = tramo(t, tg, tg + 0.25); if (u > 0 && u < 1 && r.centro) { const [fx, fy] = r.centro.map(X); for (let k = 0; k < 6; k++) { const a = k * 1.05, d = 6 + u * 10; R.pset(X(fx + Math.cos(a) * d), X(fy - 2 + Math.sin(a) * d), hex('#fff6c8')); } } }
  }
  T.estudioDelante(R, t, { encuadre: 'estudio', camara: 'mesa' });
};

// ── 10 · el adarve al alba: el halo y los soles falsos; el centinela mira fijo al sol y luego ve manchas ────────────
const p10 = (t) => {
  const stares = fj(0.558), dark = fj(0.616);
  T.nuremberg(R, t, { encuadre: 'muralla', camara: 'cerca', halo: lerp(0.55, 1, tramo(t, P10, fj(0.53))), campana: tramo(t, P10 + 0.3, fj(0.53)) });
  // los dos soles falsos laten a los lados del de verdad
  for (const px of [140, 212]) { const p = 0.5 + 0.5 * Math.sin(t * 5 + px); R.disco(px, 58, 2, hex('#ffe0a0')); R.pset(px, 58, hex('#ffffff')); if (p > 0.6) { R.pset(px, 54, hex('#fff6c8')); R.pset(px, 62, hex('#fff6c8')); R.pset(px - 4, 58, hex('#ffd0a0')); R.pset(px + 4, 58, hex('#a0c0ff')); } }
  const aparta = t > dark - 0.4;
  R.actor(EL.vecinoNurembergAA, 150, 168, t, { dir: aparta ? -1 : 1, pal: VG, sorpresa: t > stares - 0.3 && !aparta, triste: aparta, quieto: t > stares && !aparta, dedo: t > P10 + 0.3 && t < stares - 0.3 });
  R.actor(EL.vecinaNurembergAA, ent(t, P10, fj(0.53), 262, 212), 168, t, { dir: -1, pal: MV, anda: anda(t, P10, fj(0.53)), dedo: t > fj(0.53) && t < fj(0.7), sorpresa: t > fj(0.56) });
  T.nurembergDelante(R, t, { encuadre: 'muralla', camara: 'cerca' });
  // las manchas oscuras que se mueven: lo que ve el centinela al apartar la vista
  const a = tramo(t, dark - 0.3, dark + 0.4) * (1 - tramo(t, P11 - 0.7, P11 - 0.1)), u = t - dark;
  for (let k = 0; k < 4; k++) mancha(128 - k * 26 - u * (6 + k * 2), 66 + k * 16 + Math.sin(u * 1.3 + k) * 6 - u * 2, 10 + (k % 2) * 4, a * (k === 0 ? 1 : 0.85));
};

// ── 11 · la calle de cerca: Glaser lo lee como un aviso; sale un vecino y le alza la hoja de la batalla ─────────────
const p11 = (t) => {
  const warning = fj(0.798), god = fj(0.819), sale = fj(0.893), carved = fj(0.965);
  const gg = T.nuremberg(R, t, { encuadre: 'calle', camara: 'cerca', puerta: tramo(t, fj(0.88), fj(0.915)) });
  // el rayo de la mañana que da en la hornacina a «God»
  const b = tramo(t, god - 0.2, god + 0.4) * (1 - tramo(t, god + 1.4, god + 2.2)); if (b > 0) for (let k = 0; k < 8; k++) { const a = k * 0.785 + t; R.pset(X(278 + Math.cos(a) * (12 + b * 4)), X(66 + Math.sin(a) * (16 + b * 4)), hex('#fff0a0')); }
  // el vecino sale por la puerta
  const sv = tramo(t, sale, sale + 0.7);
  if (t > sale) R.actor(EL.vecinoNurembergAA, 138, X(lerp(160, 170, sv)), t, { dir: -1, pal: VR, anda: sv > 0 && sv < 1, sorpresa: t > carved, sonrisa: t > carved + 0.4 });
  // Glaser llega con su montón de hojas, mira a la hornacina y alza la de la batalla
  const gx = ent(t, P11, fj(0.79), 10, 92), alza = t > carved - 0.2;
  const rG = R.actor(EL.glaserAA, gx, 172, t, { dir: t > warning && t < sale ? 1 : 1, anda: anda(t, P11, fj(0.79)), sostiene: alza ? [gx + 24, 136] : true, sorpresa: t > warning && t < fj(0.85), habla: t > fj(0.855) && t < sale && Math.sin(t * 7) > 0, sonrisa: alza });
  if (rG.mano) { if (alza) hojaMano(rG, t, { escala: 1.3, dy: 2 }); else { const [x, y] = rG.mano.map(X); for (let k = 2; k >= 0; k--) { R.rect(x - 6 + k, y + 1 - k, x + 6 + k, y + 6 - k, T.C.k); R.rect(x - 5 + k, y + 2 - k, x + 5 + k, y + 5 - k, k ? hex('#d8ccac') : hex('#ece4cc')); } R.linea(x - 3, y + 3, x + 3, y + 3, hex('#8a7a5a')); } }
  T.nurembergDelante(R, t, { encuadre: 'calle', camara: 'cerca' });
};

const efectos = [[1.0, 'puerta'], [P2 + 0.5, 'campana'], [n(0.49), 'publico'], [n(0.751), 'whoosh'], [P4 + 0.15, 'trueno'], [n(0.936), 'boom'],
  [g(0.136), 'golpecito'], [g(0.232), 'chof'], [g(0.30), 'sello'], [g(0.36), 'papel'], [g(0.405), 'puerta'], [g(0.53), 'brillo'],
  [g(0.69), 'papel'], [g(0.785), 'whoosh'], [fj(0.04), 'papel'], [fj(0.152), 'viento'], [fj(0.30), 'brillo'], [fj(0.40), 'pop'], [fj(0.442), 'pop'],
  [P10 + 0.35, 'campana'], [fj(0.89), 'puerta'], [fj(0.962), 'papel']];
const año = (t) => (t >= P7 && t < P10 ? 1566 : 1561);
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11]], { cartela: '1561', efectos, año });
''')
