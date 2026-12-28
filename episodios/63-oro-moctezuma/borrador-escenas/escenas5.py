E = {}

E['mz-canales'] = ('El puente se pierde', '''// MZ-CANALES (frases 11 y 12). Once planos, 1520 salvo el gag de la botella (2026) y la bajada (sin año):
// 1. la calzada bajo la llovizna: cuatro cruzan de puntitas con el puente en alto; el último pisa un charco, todos se quedan helados, Bernal se
//    vuelve con el dedo en alto y siguen;  2. dos sueltan las cuerdas, el puente cae en su sitio con «lay across» y Bernal pasa el primer caballo;
// 3. la mujer sale de su casa, baja el cántaro al agua, lo sube lleno y levanta la cabeza;  4. los ve, suelta el cántaro y grita: sale un vecino con
//    su antorcha y se encienden las azoteas hasta el horizonte;  5. las canoas llenan el lago; el guerrero jaguar agita la antorcha desde la suya;
// 6. el puente cruje y se hunde; frenan en el borde, a Bernal se le va el casco, salta y cruza agarrado a una tabla, un aliado baja por la viga como por un tobogán y los cargados de barras se quedan;
// 7. debajo del agua, las barras se clavan una detrás de otra y el ajolote se muda al casco;  8. GAG 3: Atom tira de la botella llena de oro y lo
//    que baja es la mesa, con él;  9. baja abrazado a ella, patalea, cae en el lodo y un ajolote le pasa por delante nadando tan tranquilo;
// 10. al amanecer Bernal vacía la bota (sale un pez, que vuelve al agua a saltos), la deja en el suelo y cuenta señalando el lago, por donde pasan el
//    sombrero y una tabla con una barra, que se vuelca con «loaded down»;
// 11. abre el pañito con las cuatro piedras, deja una en la mesa con «paid», la curandera la mira al trasluz y le da un tazón («food») y un manojo de
//    hierbas («medicine»).''', r'''
// los instantes, en segundos de esta voz y escritos como en('marca', fracción): si la voz cambia, se mueven con ella
const a = (s) => en('alarma', (s - 0.2) / 26.198), b = (s) => en('fondo', (s - 26.798) / 24.075);
const P2 = a(4.9), P3 = a(9.36), P4 = a(13.06), P5 = a(17.12), P6 = a(21.12), P7 = a(26.68), P8 = b(31.54), P9 = b(35.3), P10 = b(40), P11 = b(46.24);
// ── utilidades ──
const cl = (v, p = 0, q = 1) => Math.max(p, Math.min(q, v)), li = (t, p, q) => cl((t - p) / Math.max(1e-6, q - p)), su = (u) => { u = cl(u); return u * u * (3 - 2 * u); }, bi = Math.round;
const az = (x, y = 0, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], dit = (x, y) => (B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const mez = (p, q, k) => (0xff000000 | (bi(((p >> 16) & 255) * (1 - k) + ((q >> 16) & 255) * k) << 16) | (bi(((p >> 8) & 255) * (1 - k) + ((q >> 8) & 255) * k) << 8) | bi((p & 255) * (1 - k) + (q & 255) * k)) >>> 0;
const K = hex('#1c1420'), BL = hex('#ffffff'), ESP = hex('#d8ecf4'), ESP2 = hex('#8ab4cc'), JADE = ['#1e6a48', '#3ab07a', '#7ae0a8', '#d8ffe8'].map((c) => hex(c));
const habla = (t, v = 7, f = 0) => Math.sin(t * v + f) > 0;
const tinta = (x, y, c, k) => { x = bi(x); y = bi(y); if (x >= 0 && x < 320 && y >= 0 && y < 180) R.pset(x, y, mez(R.pget(x, y), c, k)); };
// la sombra tramada, pegada a los pies
const sombra = (x, y, w = 8, f = 0.5) => { for (let j = -1; j <= 2; j++) for (let i = -w; i <= w; i++) if ((i / w) ** 2 + ((j - 0.4) / 2.2) ** 2 < 1 && dit(bi(x + i), bi(y + j)) < f + 0.25) tinta(x + i, y + j, K, 0.55); };
const act = (k, x, s, t, o = {}) => { if (!o.sinSombra) sombra(x + 7, s, o.salto ? 6 : 8); return R.actor(EL[k], bi(x), bi(s), t, o); };
// gotas que saltan de (x, y) con u 0–1
const chapoteo = (x, y, u, r = 12, n = 12) => { if (u <= 0 || u >= 1) return; for (let i = 0; i < n; i++) { const g = (i / (n - 1) - 0.5) * 2.5, v = r * (0.6 + az(i, 1, 5) * 0.6), X = bi(x + Math.sin(g) * v * u * 1.2), Y = bi(y - Math.cos(g) * v * Math.sin(u * Math.PI)); R.pset(X, Y, i % 3 ? ESP : BL); if (u < 0.6) R.pset(X, Y + 1, ESP2); } };
const aros = (x, y, t, r0 = 9, f = 0.6, c = ESP) => { for (let j = 0; j < 2; j++) { const v = (t * 0.7 + j * 0.5) % 1, r = r0 + v * 12, n = bi(r * 6); for (let i = 0; i < n; i++) { const g = i / n * Math.PI * 2; tinta(x + Math.cos(g) * r, y + Math.sin(g) * r * 0.26, c, f * (1 - v)); } } };
const brillo = (x, y, r = 2, c = BL) => { x = bi(x); y = bi(y); R.pset(x, y, BL); for (let q = 1; q <= r; q++) for (const [i, j] of [[q, 0], [-q, 0], [0, q], [0, -q]]) R.pset(x + i, y + j, q === 1 ? BL : c); };
// las rayitas de quien se da cuenta de algo, encima de la cabeza (x, y: la coronilla)
const alerta = (x, y, c = hex('#fff2c0')) => { for (const [i, j, d] of [[-9, -2, -1], [0, -6, 0], [9, -2, 1]]) for (let q = 0; q < 4; q++) { const X = bi(x + i + d * q), Y = bi(y + j - q); R.pset(X + 1, Y, K); R.pset(X - 1, Y, K); R.pset(X, Y - 1, K); R.pset(X, Y, c); } };
// una cuerda floja entre dos puntos
const cuerda = (x0, y0, x1, y1, cae = 3) => { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.4); for (let i = 0; i <= n; i++) { const u = i / n, x = bi(lerp(x0, x1, u)), y = bi(lerp(y0, y1, u) + Math.sin(u * Math.PI) * cae); R.pset(x, y + 1, K); R.pset(x, y, i % 4 < 2 ? hex('#d8b070') : hex('#8a6a3a')); } };

// ── 1 · la fila cruza de puntitas con el puente ──
const pisa = a(2.35), sigue = a(3.4);
const p1 = (t) => {
  const O = { encuadre: 'fila' }, g = T.calzada(R, t, O), X = 116 + 27 * li(t, a(0), pisa) + 25 * li(t, sigue, P2 + 0.35), helado = t > pisa && t < sigue, anda = !helado, su1 = 118;
  const c = T.h_caballo(R, X - 82, su1, t, { dir: 1, anda }); R.base(X - 98, 88, X - 66, su1, 'el caballo');
  act('cubano1MZ', X - 62, su1, t, { dir: 1, anda, sorpresa: helado }); cuerda(c.rienda[0], c.rienda[1], X - 60, su1 - 9, 4);
  ['soldado2MZ', 'aliado1MZ', 'soldado3MZ', 'aliado2MZ'].forEach((k, i) => act(k, X + g.puente.dx[i] - 6, su1, t + i * 0.13, { dir: helado && i === 1 ? -1 : 1, anda, brazos: true, sorpresa: helado, quieto: helado }));
  T.h_puente(R, X, 86 + (anda ? bi(Math.abs(Math.sin(t * 7)) * 0.8) : 0), 74, t);
  if (t > pisa) { aros(X - 27, su1 + 2, t, 5, helado ? 0.9 : 0.4); chapoteo(X - 33, su1 + 1, li(t, pisa, pisa + 0.6), 26, 18); chapoteo(X - 21, su1 + 1, li(t, pisa + 0.05, pisa + 0.55), 17, 12); if (helado) alerta(X - 29, 82); }
  act('bernalMZ', X + 48, su1, t, { dir: helado && t > pisa + 0.2 ? -1 : 1, anda, dedo: helado && t > pisa + 0.25, enfado: helado });
  T.calzadaDelante(R, t, O); T.lluvia(R, t);
};

// ── 2 · el puente, puesto en el canal ──
const encaja = a(6.95), cruza = a(7.45);
const p2 = (t) => {
  const O = { encuadre: 'puente', pone: li(t, a(5.15), encaja) }, g = T.calzada(R, t, O), ya = O.pone >= 1, u = li(t, cruza, P3 + 0.35), bx = lerp(90, 160, u), anda = t > cruza;
  const c = T.h_caballo(R, bx - 24, 127, t, { dir: 1, anda }); R.base(bx - 40, 97, bx - 8, 127, 'el caballo');
  act('bernalMZ', bx, 128, t, { dir: 1, anda, dedo: !anda && t < encaja, sorpresa: ya && t < cruza }); cuerda(c.rienda[0], c.rienda[1], bx + 3, 119, 3);
  [['soldado1MZ', 48, 0], ['soldado2MZ', 24, 1]].forEach(([k, x, i]) => act(k, x - (ya ? 0 : bi(Math.sin(t * 5 + i) * 1.2)), 129, t, ya ? { dir: i ? 1 : t > cruza + 0.9 ? -1 : 1, brazos: t < cruza + 0.7, sonrisa: true } : { dir: 1, sostiene: g.manos[i], enfado: true }));
  T.calzadaDelante(R, t, O); T.lluvia(R, t);
};

// el cántaro de la mujer: barro naranja con su franja; (x, y): la boca
const jarro = (x, y, k = 1) => R.dibujo(['.kkkkkk.', 'kOooooDk', '.kOoDk..', '.kOooDk.', 'kOooooDk', 'kLLLLLLk', 'kOooooDk', 'kOoooDDk', '.kooDDk.', '..kkkk..'], bi(x) - 4, bi(y), 1, { k: K, O: hex('#f0a070'), o: hex('#c8703a'), D: hex('#8e4420'), L: hex('#f2e2c0') });

// ── 3 · la mujer que salió por agua ──
const llega3 = a(10.95), baja3 = a(11.3), lleno = a(12.1), oye = a(12.62);
const p3 = (t) => {
  const O = { encuadre: 'aguadora' }, g = T.calzada(R, t, O), x = lerp(58, 100, li(t, P3 - 0.1, llega3)), anda = t < llega3, u = su(li(t, baja3 - 0.2, baja3 + 0.25)) - su(li(t, lleno, lleno + 0.4)), alto = t > oye;
  if (anda) act('aguadoraMZ', x, 156, t, { dir: 1, anda });
  else { const m = act('aguadoraMZ', x, 156, t, { dir: alto ? -1 : 1, sostiene: alto ? true : [x + 22, 147 + u * 4], sorpresa: alto }).mano, jy = m[1] + 1 + u * 17; if (u > 0.05) cuerda(m[0], m[1], m[0] + 1, jy, 0); jarro(m[0] + 1, jy); if (u > 0.9) aros(m[0] + 1, jy + 8, t * 2, 5, 0.9); }
  if (alto && t < oye + 1.2) alerta(x + 7, 131);
  T.calzadaDelante(R, t, O); T.lluvia(R, t);
};

// ── 4 · la alarma ──
const suelta = a(13.4), grita = a(14.42);
const p4 = (t) => {
  const O = { encuadre: 'aguadora', camara: 'cerca', cantaro: li(t, suelta, suelta + 1.5), enciende: li(t, grita + 0.25, a(16.9)) }; T.calzada(R, t, O);
  const vx = lerp(16, 42, su(li(t, a(15.15), a(15.75)))), sale = t > a(15.15);
  if (sale) { const m = act('vecino1MZ', vx, 160, t, { dir: 1, anda: t < a(15.75), sostiene: [vx + 20, 146], habla: habla(t, 9), enfado: true }).mano; T.f_antorcha(R, m[0], m[1], t); }
  const cae = t > suelta, gr = t > grita, sal = gr ? bi(Math.abs(Math.sin((t - grita) * 6.5)) * 3) : 0;
  const m = act('aguadoraMZ', 70, 164, t, { dir: 1, brazos: cae && (!gr || sal > 1), dedo: gr && sal <= 1, sorpresa: cae && !gr, habla: gr && habla(t, 11), enfado: gr, salto: sal });
  // el grito: arcos que se abren desde la boca
  if (gr) for (let k = 0; k < 3; k++) { const v = ((t - grita) * 0.9 + k / 3) % 1, r = 10 + v * 46; if ((t - grita) * 0.9 + k / 3 - 0.67 < 0 && k < 2 && t < grita + 0.4) continue; for (let g = -0.62; g <= 0.62; g += 0.9 / r) { const X = 84 + Math.cos(g - 0.2) * r, Y = 148 + Math.sin(g - 0.2) * r; tinta(X, Y, hex('#fff2c0'), 0.95 * (1 - v)); tinta(X + 1, Y, hex('#fff2c0'), 0.7 * (1 - v)); } }
  T.calzadaDelante(R, t, O); T.lluvia(R, t);
};

// ── 5 · el lago se llena de canoas ──
const p5 = (t) => {
  const O = { encuadre: 'canoas', llegan: li(t, P5 - 0.6, a(20.2)) }, g = T.ciudad(R, t, O), q = g.barca;
  if (q.llega > 0) { const al = t > a(19.5) ? bi(Math.sin(t * 9) * 2) : 0, m = R.actor(EL.guerreroJaguarMZ, q.x, q.suelo, t, { dir: q.dir, sostiene: [q.x + 7 + q.dir * 14, q.suelo - (t > a(19.5) ? 22 : 13) + al], habla: habla(t, 8), enfado: true }).mano; T.f_antorcha(R, m[0], m[1], t); }
  T.ciudadDelante(R, t, O);
};

// ── 6 · el puente se pierde ──
const cruje = a(21.3), hunde = a(23.4), salta = a(24.0), salta2 = a(24.95);
const nadador = (k, x, y, t, o = {}) => { aros(x + 8, y + 1, t, 12, 0.6); R.recorte([0, 0, 319, y]); R.actor(EL[k], bi(x), y + 6 + bi(Math.sin(t * 5 + x * 0.02)), t, { dir: 1, sostiene: [x + 22, y - 2], ...o }); R.recorte(null); for (let i = -2; i < 17; i++) R.pset(bi(x + i), y + (Math.sin(i * 0.8 + t * 6) > 0 ? 0 : 1), i % 4 ? ESP2 : ESP); if (!o.sinTabla) T.h_flota(R, x + 24, y + 1, t, { que: 'tabla', k: 1 }); chapoteo(x - 5, y + 1, (t * 2.6) % 1, 8, 7); };
const p6 = (t) => {
  const O = { encuadre: 'puente', camara: 'cerca', ladea: li(t, cruje, hunde) }, g = T.calzada(R, t, O), sinC = O.ladea > 0.25;
  const gente = [['cubanoCargado1MZ', 8, 0.5], ['soldado1MZ', 28, 0.36], ['cubanoCargado2MZ', 50, 0.24], ['aliado2MZ', 72, 0.12], [sinC ? 'bernalSinCascoMZ' : 'bernalMZ', 96, 0]];
  gente.forEach(([k, x, d], i) => {
    const fr = a(21.75) + d, X = x - 26 * (1 - li(t, P6 - 0.3, fr)), anda = t < fr, duda = t > a(22.3) && t < a(23.6);
    if (i === 4 && t > salta) return; if (i === 3 && t > salta2) return;
    const emp = i < 4 && t > fr && t < fr + 0.25 ? 2 : 0;
    act(k, X + emp, 96, t, { dir: duda && Math.floor(t * 1.7 + i * 0.5) % 2 ? -1 : 1, anda, brazos: i === 4 && t > fr && t < fr + 0.9, sorpresa: t > fr && t < a(23.6), triste: i === 2 && t > a(23.7), habla: duda && habla(t, 8, i), dedo: i === 1 && t > a(24.3) });
  });
  // el aliado baja sentado por la viga como por un tobogán; Bernal salta y cruza agarrado a una tabla
  if (t > salta2) { const u = li(t, salta2, salta2 + 0.3), v = li(t, salta2 + 0.3, salta2 + 1.15), w = v * v * 0.5 + v * 0.5, x = u < 1 ? lerp(72, 134, u) : lerp(134, 246, w), y = u < 1 ? lerp(96, 112, u) - Math.sin(u * Math.PI) * 9 : lerp(112, 153, w); if (v < 1) R.actor(EL.aliado2MZ, bi(x), bi(y), t, { dir: 1, brazos: true, sorpresa: v < 0.4, sonrisa: v >= 0.4 }); else { nadador('aliado2MZ', 246 + (t - salta2 - 1.15) * 16, 160, t, { sostiene: undefined, brazos: true, sinTabla: true }); chapoteo(254, 158, li(t, salta2 + 1.15, salta2 + 1.75), 26, 22); } }
  if (t > salta) { const u = li(t, salta, salta + 0.6), x1 = 166; if (u < 1) R.actor(EL.bernalSinCascoMZ, bi(lerp(96, x1, u)), bi(lerp(96, 180, u * u) - Math.sin(u * Math.PI) * 16), t, { dir: 1, brazos: true, sorpresa: true }); else { nadador('bernalSinCascoMZ', x1 + (t - salta - 0.6) * 28, 173, t); chapoteo(x1 + 8, 173, li(t, salta + 0.6, salta + 1.2), 28, 22); } }
  T.calzadaDelante(R, t, O); T.lluvia(R, t);
};

// ── 7 · el oro se va derecho al fondo ──
const p7 = (t) => { const O = { encuadre: 'corte', camara: 'cerca', cuantas: lerp(0.5, 10, li(t, P7 - 0.2, a(26.68) + 4.7)), casco: li(t, b(27.1), b(28.7)), ajolote: li(t, b(28.6), b(31.2)) }; T.agua(R, t, O); T.aguaDelante(R, t, O); };

// ── 8 · GAG: la botella llena de oro ──
const llena1 = b(33.75), tira = b(34.0), baja8 = b(34.45);
const p8 = (t) => {
  const O = { encuadre: 'botella', llena: li(t, b(31.85), llena1), pesa: li(t, baja8, b(35.45)) }, g = T.inserto(R, t, O), fza = t > tira && t < baja8;
  T.AT.atom(R, g.pies[0] + (fza ? bi(Math.sin(t * 40)) : 0), g.pies[1], t, { s: 2, dir: 1, pose: 'sostiene', cara: t < tira ? 'sonrisa' : 'sorpresa' });
};

// ── 9 · Atom baja abrazado a la botella ──
const llega9 = b(37.95);
const p9 = (t) => {
  const O = { encuadre: 'bajada', llega: llega9, nube: li(t, llega9 - 0.05, llega9 + 2.6) }, g = T.agua(R, t, O), cae = t < llega9, pat = t > b(36.9) && cae, [cx, cy] = g.centro;
  T.AT.atom(R, cx, g.suelo, t, { s: 2, dir: 1, pose: pat ? 'camina' : 'sostiene', cara: cae ? 'sorpresa' : 'triste' });
  T.i_botella(R, cx + 15, cy + 2, t, { ang: cae ? Math.sin(t * 3) * 0.12 : 0.18 });
  T.aguaDelante(R, t, O);
  const u = li(t, b(38.3), P10 + 0.35); if (u > 0) T.i_ajolote(R, lerp(300, 60, u), 120 - Math.sin(u * 3) * 20, -1, t, { v: 7 });
};

// ── 10 · la otra orilla, al amanecer ──
const vacia = b(41.0), posa10 = b(43.5), pez = b(42.0), vuelca = b(44.95);
const bota = (x, y, ang) => { const c = Math.cos(ang), s = Math.sin(ang), F = ['kkkkk....', 'kLbbk....', 'kLbbk....', 'kLbbk....', 'kLbbbkkk.', 'kLbbbbbbk', 'kDDDDDDDk', '.kkkkkkk.'], P = { k: K, L: hex('#b07a48'), b: hex('#7a4e2c'), D: hex('#3e2618') }; for (let j = -10; j <= 10; j++) for (let i = -10; i <= 10; i++) { const u = bi(i * c + j * s) + 3, v = bi(-i * s + j * c), q = F[v]?.[u]; if (q && q !== '.') R.pset(bi(x) + i, bi(y) + j, P[q]); } };
const pescadito = (x, y, t) => { const c = Math.sin(t * 24) > 0 ? 1 : 0; R.dibujo(['...kkkkkk...kk', '..kbBBBBbk.kbk', '.kbBBBBBBbkbBk', 'kbekBBBBBBbBk.', 'kbBBBBBBBbkbBk', '.kssssssbk.kbk', '..kkkkkkk...kk'], bi(x) - 7, bi(y) - 6 + c, 1, { k: K, b: hex('#7ab0d4'), B: hex('#e8f8ff'), e: BL, s: BL }); };
const p10 = (t) => {
  const O = { encuadre: 'amanecer', pasan: li(t, P10 - 1, P11 + 1) }, g = T.orilla(R, t, O), tb = g.flotan[1], bv = li(t, vuelca, vuelca + 1.2);
  if (bv <= 0) T.barraOro(R, tb[0], tb[1] - 3, 20, t, { ang: Math.sin(t * 1.5) * 0.06 + li(t, vuelca - 0.5, vuelca) * 0.35, brillo: 1 }); else T.h_barraCae(R, t, bv, [tb[0] + 6, tb[1] - 5], [tb[0] + 26, tb[1] + 5], { w: 20 });
  // vacía la bota, la deja en el suelo, cuenta lo que pasó señalando el lago y, cuando se vuelca la tabla, se lleva las manos a la cabeza
  const posa = posa10, an = su(li(t, b(40.4), vacia)) * (1 - su(li(t, posa - 0.5, posa))), ay = g.asiento[1] - 10 + 12 * su(li(t, posa - 0.5, posa)), suelta10 = t > posa, susto = t > vuelca + 0.3;
  const m = T.j_sentado(R, EL.bernalSinCascoMZ, g.asiento[0], g.asiento[1], t, { dir: -1, pies: g.pies, descalzo: true, ...(suelta10 ? (susto ? { brazos: t < vuelca + 1 } : { dedo: t > b(43.9) }) : { sostiene: [g.asiento[0] - 20, ay] }), sorpresa: (t > pez && t < pez + 0.9) || susto, triste: suelta10 && !susto, habla: (t > b(40.2) && t < vacia || suelta10 && !susto) && habla(t) }).mano;
  if (t > vacia && t < b(43)) for (let k = 0; k < 40; k++) { const v = ((t * 2.2 + k / 40) % 1); R.pset(bi(m[0] - 3 + az(k, 1, 7) * 4 - v * 3), bi(lerp(m[1] + 6, 157, v)), k % 3 ? ESP2 : BL); }
  for (let k = 0; k < 4; k++) { const v = (t * 0.9 + k * 0.27) % 1; if (v < 0.7) tinta(g.asiento[0] - 7 + k * 5, g.asiento[1] - 8 + v * v * 40, BL, 0.85); }   // sigue chorreando
  if (suelta10) { const v = li(t, posa, posa + 0.2); sombra(170, 157, 6); bota(170, lerp(149, 150, v), 0); R.base(166, 149, 176, 157, 'la bota'); } else bota(m[0], m[1] - 2, an * 2.7);
  // el pez que salía de la bota: tres saltos y al agua
  if (t > pez) { const v = li(t, pez, pez + 0.35), q = li(t, pez + 0.35, pez + 1.35), n = Math.min(2, Math.floor(q * 3)), f = q * 3 - n, X = v < 1 ? 172 : lerp(172, 118, q), Y = v < 1 ? lerp(134, 156, v * v) : lerp(156, 141, q) - Math.abs(Math.sin(f * Math.PI)) * 14; if (q < 1) pescadito(X, Y, t); else { chapoteo(118, 142, li(t, pez + 1.35, pez + 1.95), 14, 12); if (t < pez + 3) aros(118, 142, t, 6, 0.7); } }
  T.orillaDelante(R, t, O);
};

// ── 11 · la piedrita, el tazón y las hierbas ──
const deja = b(47.75), toma = b(48.45), sirve = b(49.0), hierba = b(50.0);
const piedra = (x, y) => R.dibujo(['..kkk..', '.kLLGk.', 'kLWGGgk', 'kLGGGgk', '.kGggk.', '..kkk..'], bi(x) - 3, bi(y) - 3, 1, { k: K, W: BL, L: JADE[2], G: JADE[1], g: JADE[0] });
const PANO = { k: K, W: hex('#fffaf0'), w: hex('#d8c8a8') };
const tazon = (x, y, t) => { for (let k = 0; k < 14; k++) { const u = (t * 0.55 + k / 14) % 1; for (let q = 0; q < 3; q++) tinta(x + (k % 3 - 1) * 4 + q + Math.sin(u * 6 + k * 2) * 2.5, y - 8 - u * 17, BL, 0.8 * (1 - u)); } R.dibujo(['..kkkkkkkkkkkk..', '.kYYyYYLYyYYLYk.', 'kRRRRRRRRRRRRRRk', 'krWWrWWrWWrWWrRk', '.krrrrrrrrrrrSk.', '..krrrrrrrrSSk..', '...kkSSSSSSkk...', '.....kkkkkk.....'], bi(x) - 8, bi(y) - 8, 1, { k: K, Y: hex('#f6c050'), y: hex('#e08a30'), L: hex('#8ad05a'), R: hex('#f47a5a'), r: hex('#c8453a'), S: hex('#8e2a28'), W: hex('#fff0d0') }); };
const manojo = (x, y) => R.dibujo(['..G..g..G...', '.GLG.gLg.GL.', 'gGLGGLLGgLGg', '.gGLgGLGGLg.', '..gGGLgGGg..', '....kRRk....', '....kRRk....', '...gG.gGg...'], bi(x) - 6, bi(y) - 8, 1, { k: K, G: hex('#3a8a3c'), g: hex('#1e5a2e'), L: hex('#8ad05a'), R: hex('#e8443a') });
const p11 = (t) => {
  const O = { encuadre: 'puesto', piedra: 0 }, g = T.orilla(R, t, O), mira = t > toma && t < sirve, da = t > hierba, [cx, cs] = g.curandera, bebe = t > sirve + 0.6;
  // ella: mira la piedra al trasluz y luego le acerca el tazón y las hierbas
  const c = R.actor(EL.vecina2MZ, cx, cs, t, { dir: -1, sostiene: mira ? [cx - 8, cs - 24] : t > sirve && t < sirve + 0.45 || da ? [cx - 10, cs - 10] : t > deja && t < toma ? [cx - 10, cs - 8] : undefined, sonrisa: t > toma + 0.3, sorpresa: t > deja && t < toma + 0.3, habla: t < deja && habla(t) }).mano;
  if (mira) { const ab = su(li(t, toma + 0.05, toma + 0.35)); for (let q = 4; q < 52 * ab; q++) for (let i = -q * 0.3; i <= q * 0.3; i++) if (dit(bi(c[0] - q * 0.8), bi(c[1] - 5 + i * 0.6 + q * 0.42)) < 0.95 - q * 0.011) tinta(c[0] - q * 0.8, c[1] - 5 + i * 0.6 + q * 0.42, JADE[2], 0.55); piedra(c[0], c[1] - 5); brillo(c[0] - 1, c[1] - 7, 3 + (Math.floor(t * 8) % 2), JADE[3]); }
  // él: abre la mano con las cuatro piedras sobre un pañito, deja una, y come
  const pone = su(li(t, deja - 0.3, deja)) - su(li(t, deja, deja + 0.3)), m = act('bernalSinCascoMZ', 96 + bi(pone * 5), 160, t, { dir: 1, sostiene: bebe ? [118, 143 - 7 * su(li(t, sirve + 0.6, sirve + 0.8)) * (1 - su(li(t, hierba - 0.05, hierba + 0.15)))] : [126, 142], sonrisa: t > sirve }).mano;
  T.orillaDelante(R, t, O);
  if (t > deja && t < toma) { piedra(136, 136); if (t < deja + 0.45) brillo(135, 134, 3, JADE[3]); }
  if (!bebe) { R.dibujo(['kkkkkkkkkkkkkkkkkkkkk', 'kWWWWWWWWWWWWWWWWWWWk', '.kwWWWWWWWWWWWWWWWwk.', '..kwWWWWWWWWWWWWWwk..', '...kwwWkkkkkkkWwwk...', '....kkk.......kkk....'], bi(m[0]) - 8, bi(m[1]) - 3, 1, PANO); [[-4, -3], [3, -2], [9, -3], [2, -8]].slice(0, t > deja ? 3 : 4).forEach(([i, j]) => piedra(m[0] + i, m[1] + j)); if (t < deja && t > b(46.7)) brillo(m[0] + [-5, 2, 8, 1][Math.floor(t * 5) % 4], m[1] + [-4, -3, -4, -9][Math.floor(t * 5) % 4], 2, JADE[3]); }
  const v = su(li(t, sirve, sirve + 0.45)); if (v > 0) { if (bebe) tazon(m[0] + 3, m[1] + 2, t); else tazon(lerp(cx - 6, 132, v), 142, t); }
  if (da) { const w = su(li(t, hierba + 0.1, hierba + 0.5)); manojo(lerp(c[0], 139, w), lerp(c[1] + 1, 142, w)); }
};

const año = (t) => (t >= P9 && t < P10 ? null : t >= P8 && t < P9 ? 2026 : 1520);
const efectos = [[0.2, 'lluvia'], [pisa, 'chof'], [encaja, 'boom'], [cruza + 0.1, 'pasos'], [baja3 + 0.2, 'burbujas'], [suelta + 0.25, 'toc'], [a(15.6), 'boom'], [a(16.5), 'boom'], [a(18.4), 'ola'], [cruje + 0.2, 'toc'], [a(22.3), 'avalancha'], [salta + 0.6, 'chof'], [salta2 + 1.15, 'chof'], [b(27.2), 'burbujas'], [b(30.44), 'golpecito'], [b(32), 'brillo'], [baja8, 'boing'], [baja8 + 0.5, 'boom'], [P9 + 0.4, 'burbujas'], [llega9, 'chof'], [pez, 'pop'], [pez + 1.35, 'chof'], [posa10, 'golpecito'], [vuelca + 0.45, 'chof'], [deja, 'golpecito'], [toma + 0.1, 'brillo'], [sirve + 0.3, 'toc'], [hierba + 0.45, 'golpecito']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11]], { efectos, año });
''')
