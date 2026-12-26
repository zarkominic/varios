E = {}

COMUN = r'''
const K = T.C.k, ri = Math.round, clamp = (v, p = 0, q = 1) => Math.max(p, Math.min(q, v)), suave = (u) => { u = clamp(u); return u * u * (3 - 2 * u); };
const mz = (p, q, u) => { u = clamp(u); const f = (d) => Math.round(((p >> d) & 255) + (((q >> d) & 255) - ((p >> d) & 255)) * u); return (0xff000000 | (f(16) << 16) | (f(8) << 8) | f(0)) >>> 0; };
const BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], by = (x, y) => (BY[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const hs = (x, y = 0, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const H = (...v) => v.map((q) => hex(q));
// la sombra de contacto, pegada a los pies: (x, y), el centro y el suelo
const sombra = (x, y, w = 8, al = 0) => { x = ri(x); y = ri(y); const n = w * (1 - Math.min(0.5, al * 0.02)); for (let j = -1; j <= 1; j++) for (let i = -Math.ceil(n); i <= n; i++) if ((i / n) ** 2 + j * j * 0.45 < 1) R.pset(x + i, y + j, mz(R.pget(x + i, y + j), K, 0.36)); };
const act = (def, x, y, t, o = {}) => { x = ri(x); y = ri(y); if (o.sombra !== false) sombra(x + 7, y, 8, o.salto ?? 0); return R.actor(def, x, y, t, o); };
const atom = (x, y, t, o = {}) => { if (o.sombra !== false) sombra(x, y, 8, o.salto ?? 0); return T.AT.atom(R, x, y - (o.salto ?? 0), t, o); };
// un palo de 2 px con su contorno, de (x0, y0) a (x1, y1)
const palo = (x0, y0, x1, y1, C2 = H('#c89a5e', '#7a5230')) => { const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5)); for (const bo of [1, 0]) for (let i = 0; i <= n; i++) { const x = ri(x0 + (x1 - x0) * i / n), y = ri(y0 + (y1 - y0) * i / n); if (bo) R.rect(x - 1, y - 1, x + 2, y + 2, K); else { R.pset(x, y, C2[0]); R.pset(x + 1, y, C2[0]); R.pset(x, y + 1, C2[1]); R.pset(x + 1, y + 1, C2[1]); } } };
// granos que saltan de (x, y) en t0 y caen
const salta = (x, y, t, t0, n, C2, k = 0, o = {}) => { const d = o.dura ?? 0.8, u = (t - t0) / d; if (u <= 0 || u >= 1) return; for (let i = 0; i < n; i++) { const vx = (hs(i, k, 3) - 0.5) * (o.ancho ?? 40), vy = (o.alto ?? 14) * (0.5 + hs(i, k, 4) * 0.7), X = ri(x + vx * u), Y = ri(y - vy * 4 * u * (1 - u)); R.pset(X, Y, C2[i % C2.length]); if (i % 3 === 0) R.pset(X + 1, Y, C2[i % C2.length]); } };
'''

E['cl-minutos'] = ('Dos minutos', '''// CL-MINUTOS (frases 18 y 19). Dos minutos: diez planos, todos con acción y vida de fondo:
//  1. (2004) de noche, Kathleen teclea y le da a enviar una y otra vez: los sobres de luz salen de la pantalla en tandas
//     y se van por la ventana hacia el cielo («more than a hundred emails»);
//  2. (2004) «in Egypt»: los sobres entran por la ventana del despacho y crecen en cerro sobre la bandeja; Hawass firma
//     papeles sin mirar, el mozo barre los que se caen hasta que se le viene el montón, y uno se posa en el sombrero;
//  3. «she got on a plane»: Kathleen repasa sus planos y señala la costa; Atom, con el cinturón de sombrero, y con el
//     bache se le cae hasta los ojos; la azafata llega con el carrito;
//  4. «him in front of her»: desde detrás de Hawass: se abre la puerta, el aire tumba el montón y aparece ella; dos
//     preguntas (?, ?); el libro con el perfil de oro asoma a su espalda y ella lo esconde («didn't even mention Cleopatra»);
//  5. «she just asked»: el puntero de Kathleen toca los sitios cerrados y sale un candado en cada uno; el de Taposiris se abre;
//  6. (2005) «The next year»: ella entra; él tira dos sobres al montón y le da la vuelta al reloj de arena («two minutes»);
//  7. «This time»: la figurita de Cleopatra sale de la luz de Alejandría, salta por la orilla y se hunde en el templo de
//     Taposiris, que se enciende («buried»);
//  8. GAG 5, la silla: se agarra a los brazos, las patas se hunden y el sombrero salta («chair»); la silla se aparta y
//     quedan LAS CUATRO MARCAS (vuelven en cl-falta); ella enseña dos hojas de calendario y él le da el permiso;
//  9. «started digging»: tres mazazos a la primera estaca; Atom la aguanta con los ojos cerrados; un excavador trae una caja
//     y los dos vecinos del burro se miran y a uno se le escapa la risa;
// 10. «a ruined temple»: el templo solo al atardecer; el grupo cava; la cabra tira del plano, Atom del otro lado, y se rompe.''', COMUN + r'''
const a = (f) => en('correos', f), b = (f) => en('silla', f);
// los cortes, en la palabra: «in Egypt», «she got on a plane», «him in front of her», «she just asked», «The next year»,
// «This time», «and Hawass», «and that's how», «a ruined temple»
const P2 = a(0.1357), P3 = a(0.318), P4 = a(0.4871), P5 = a(0.7984), P6 = b(-0.0032), P7 = b(0.1659), P8 = b(0.3866), P9 = b(0.6399), P10 = b(0.7794);
const copia = (x0, y0, x1, y1) => { const v = []; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) v.push(R.pget(x, y)); return v; };
const pega = (v, x0, y0, x1, y1) => { let i = 0; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) R.pset(x, y, v[i++]); };
const golpe = (t, e, d = 0.34) => { const u = (t - e + d * 0.62) / d; return u > 0 && u < 1 ? Math.sin(u * Math.PI) : 0; };
// un halo tramado de luz fría alrededor de un sobre
const halo = (x, y, r, c, al = 0.42) => { for (let j = -Math.ceil(r * 0.8); j <= r * 0.8; j++) for (let i = -Math.ceil(r); i <= r; i++) { const e = 1 - Math.hypot(i, j * 1.25) / r, X = ri(x + i), Y = ri(y + j); if (e > 0 && e * 1.3 > by(X, Y)) R.pset(X, Y, mz(R.pget(X, Y), c, al)); } };
const FRIO = H('#a8e4ff')[0];
// el sobre de luz a tres tamaños: lejos, medio y el de la oficina
const sobre = (x, y, s, inc) => { x = ri(x); y = ri(y); if (s > 0.72) return T.h_sobre(R, x, y, inc, 1); if (s > 0.4) { R.rect(x - 4, y - 3, x + 3, y + 2, H('#1c4468')[0]); R.rect(x - 3, y - 2, x + 2, y + 1, H('#f0fcff')[0]); for (const [i, j] of [[-3, -2], [-2, -1], [-1, 0], [0, 0], [1, -1], [2, -2]]) R.pset(x + i, y + j, H('#4aa6d0')[0]); return; } R.rect(x - 1, y - 1, x + 1, y, H('#e8faff')[0]); R.pset(x, y - 1, H('#6ab8dc')[0]); };

// ── 1 ── teclea y los sobres salen en tandas de la pantalla y se van por la ventana
const TANDAS = [[a(0.0022), 5], [a(0.0214), 6], [a(0.0471), 10], [a(0.0667), 7], [a(0.0943), 9], [a(0.1156), 8]], ANTES = [-1.1, -0.75, -0.3, 0.1];
const VUELOS = [...ANTES.flatMap((e) => [0, 1, 2, 3].map((k) => [e, k])), ...TANDAS.flatMap(([e, n]) => Array.from({ length: n }, (_, k) => [e, k]))].map(([e, k], i) => ({ l: e + k * 0.06, i }));
const p1 = (t) => {
  const o = { encuadre: 'libro', camara: 'cerca', sobres: 0 }, W = [214, 32, 261, 98];
  T.biblioteca(R, t, o);
  // los de fuera, ya en el cielo, recortados a la ventana
  R.recorte(W); for (const { l, i } of VUELOS) { const u = (t - l) / 1.9; if (u <= 0.5 || u >= 1) continue; const v = (u - 0.5) / 0.5, x = 238 + (hs(i, 1) - 0.5) * 20 + v * (hs(i, 2) - 0.35) * 26, y = 76 - v * 42 + Math.sin(t * 5 + i) * 1.4 - (i % 3) * 2, s = 0.9 - v * 0.75; halo(x, y, 9 * s + 2, FRIO, 0.4); sobre(x, y, s, i % 2 ? 1 : -1); } R.recorte(null);
  // los de dentro: de la pantalla a la ventana, por encima de las cortinas
  for (const { l, i } of VUELOS) { const u = (t - l) / 1.9; if (u <= 0 || u >= 0.52) continue; const v = u / 0.52, w = 1 - v, cx = 176 + hs(i, 3) * 34, cy = 40 + hs(i, 4) * 40, x = w * w * 163 + 2 * w * v * cx + v * v * (238 + (hs(i, 1) - 0.5) * 20), y = w * w * 105 + 2 * w * v * cy + v * v * (76 - (i % 3) * 2), s = 0.3 + Math.min(0.7, v * 2.4); halo(x, y, 6 + 6 * s, FRIO, 0.5); sobre(x, y, s, Math.sin(t * 8 + i) > 0 ? 1 : -1); }
  // el golpe a la tecla de enviar: la mano sube y baja, y la pantalla destella
  const q = Math.max(0, ...TANDAS.map(([e]) => golpe(t, e, 0.4)));
  for (const [e] of TANDAS) { const f = (t - e) / 0.22; if (f > 0 && f < 1) for (let y = 93; y < 118; y++) for (let x = 154; x < 174; x++) if (by(x, y) > f) R.pset(x, y, mz(R.pget(x, y), 0xffffffff, 0.75)); }
  for (let k = 0; k < 3; k++) { const X = 129 + Math.floor(hs(Math.floor(t * 12), k) * 17); R.rect(X, 127, X + 1, 127, 0xffffffff); }
  const ult = t > a(0.0943);
  act(EL.kathleenOficinaCL, 110, 149 - (q > 0.9 ? 1 : 0), t, { dir: 1, sombra: false, quieto: true, sostiene: q > 0.05 ? [133 - ri(q * 3), 135 - ri(q * 9)] : [132 + Math.floor(t * 11) % 3, 135 + Math.floor(t * 15) % 2], sonrisa: t > a(0.0471) && !ult, enfado: ult });
  T.bibliotecaDelante(R, t, o);
};

// ── 2 ── los sobres entran por la ventana y caen en la bandeja; Hawass firma sin mirar y el mozo barre
const LLEGA = [a(0.1468), a(0.1557), a(0.1646), a(0.1735), a(0.1833), a(0.1935), a(0.2024), a(0.2113), a(0.2202), a(0.2304), a(0.2402), a(0.2491), a(0.258), a(0.2669), a(0.2758), a(0.2838), a(0.298), a(0.3069), a(0.3158), a(0.3247), a(0.3336)];
const SOM = a(0.2882), ALUD = a(0.2535), FIRMA = [a(0.1779), a(0.2268), a(0.2758), a(0.3247)];
const p2 = (t) => {
  const sob = lerp(0.35, 1, tramo(t, P2, a(0.298))), o = { encuadre: 'despacho', camara: 'general', sobres: sob };
  const g = T.oficina(R, t, o);
  const f = act(EL.hawassCL, 197, 144, t, { dir: -1, sombra: false, sostiene: [189 + ri(Math.sin(t * 11) * 2), 134] });
  // el mozo de la escoba, que barre los sobres caídos y salta atrás cuando se viene el montón
  const ll = suave(tramo(t, P2 - 0.6, a(0.1824))), at = suave(tramo(t, ALUD, ALUD + 0.35)), xm = lerp(lerp(30, 104, ll), 84, at), ba = Math.sin(t * 7) * (ll >= 1 && at === 0 ? 1 : 0), dm = [xm + 21 + ba * 4, 170 - at * 1];
  T.oficinaDelante(R, t, o);
  act(EL.excavador2CL, xm, 170, t, { dir: 1, anda: ll < 1 || (at > 0 && at < 1), sostiene: [xm + 18 + ba * 2, 156], sorpresa: at > 0, salto: at > 0 && at < 1 ? Math.sin(at * Math.PI) * 4 : 0 });
  T.c_gagCL(R, dm[0], dm[1], t, { pieza: 'escoba', ang: ba * 0.16 });
  if (at === 0 && ll > 0.7) for (let k = 0; k < 3; k++) T.h_sobre(R, dm[0] + 7 + k * 8 + ba * 3, 172 - (k % 2) * 4, k % 2 ? 1 : -1, 0.9);
  // la pluma y el papel firmado, que pasa al montón de la derecha
  { const [mx, my] = f.mano; R.linea(mx - 2, my + 4, mx + 4, my - 5, K); R.linea(mx - 1, my + 4, mx + 5, my - 5, H('#f0c848')[0]); }
  for (const e of FIRMA) { const u = (t - e) / 0.45; if (u > 0 && u < 1) { const x = lerp(204, 228, u), y = 137 - Math.sin(u * Math.PI) * 9; R.rect(ri(x) - 5, ri(y) - 3, ri(x) + 5, ri(y) + 2, K); R.rect(ri(x) - 4, ri(y) - 2, ri(x) + 4, ri(y) + 1, H('#fbf6e6')[0]); R.rect(ri(x) - 3, ri(y) - 1, ri(x) + 1, ri(y) - 1, H('#5a7aa8')[0]); } }
  // los que llegan volando por la ventana
  LLEGA.forEach((l, i) => { const u = (t - l + 0.95) / 0.95; if (u <= 0 || u >= 1) return; const X0 = 120 + hs(i, 2) * 32, Y0 = 54 + hs(i, 3) * 22, X1 = 160 + hs(i, 4) * 16, Y1 = g.monton[1] - 5, x = lerp(X0, X1, u), y = lerp(Y0, Y1, u * u) - Math.sin(u * Math.PI) * 12, s = 0.35 + u * 2; halo(x, y, 10, FRIO, 0.35); sobre(x, y, s, Math.sin(t * 9 + i) > 0 ? 1 : -1); });
  // y el que se le posa en el sombrero, y no se entera
  { const u = (t - SOM + 1.1) / 1.1, ca = [f.cabeza[0], 119]; if (u > 0) { const v = Math.min(1, u), x = lerp(136, ca[0], v), y = lerp(58, ca[1], v * v) - Math.sin(v * Math.PI) * 26; halo(x, y, 12, FRIO, 0.4); T.h_sobre(R, x, y, u < 1 ? (Math.sin(t * 10) > 0 ? 1 : -1) : Math.sin(t * 5) > 0.2 ? 1 : 0, 1); } }
};

// ── 3 ── el avión: repasa sus planos, mira la costa; Atom, con el cinturón de sombrero
const CLIC = a(0.3558), BACHE = a(0.4381);
const p3 = (t) => {
  const o = { encuadre: 'mapaMesa', camara: 'cerca' }, g = T.oficina(R, t, o), bo = t > BACHE && t < BACHE + 0.4 ? ri(Math.sin((t - BACHE) / 0.4 * Math.PI) * 5) : 0;
  // Atom se pone el cinturón en la cabeza, y con el bache se le cae hasta los ojos
  const pone = suave(tramo(t, P3, CLIC)), cae = suave(tramo(t, BACHE + 0.1, BACHE + 0.35)) - suave(tramo(t, a(0.4715), a(0.4826)));
  const r = atom(48, 146, t, { sombra: false, salto: bo, dir: 1, pose: t < CLIC + 0.15 || cae > 0.1 ? 'brazos' : 'saluda', cara: cae > 0.1 ? 'sorpresa' : 'sonrisa' }), [cx, cy] = r.centro.map(ri), yb = cy - 7 - ri((1 - pone) * 6) + ri(cae * 6);
  const Z = H('#2c3246', '#4c566e', '#7c88a4', '#c8d0dc', '#ffffff', '#8a94a4');
  for (const [d, l] of [[0, 9], [1, 6]]) for (let k = 0; k < l; k++) { const X = cx - 7 - ri(k * (0.75 + d * 0.35)), Y = yb + 1 + ri(k * (0.75 - d * 0.35) + Math.sin(t * 6 + k * 0.7 + d) * 0.9); R.rect(X - 1, Y - 1, X + 1, Y + 2, K); R.rect(X, Y, X, Y + 1, k > l - 3 ? Z[3] : Z[1]); }
  R.rect(cx - 7, yb - 1, cx + 6, yb + 3, K); for (let i = -6; i <= 5; i++) { R.rect(cx + i, yb, cx + i, yb + 2, i % 3 === 0 ? Z[0] : Z[1]); R.pset(cx + i, yb, Z[2]); }
  R.rect(cx - 1, yb - 2, cx + 5, yb + 4, K); R.rect(cx, yb - 1, cx + 4, yb + 3, Z[3]); R.rect(cx, yb - 1, cx + 4, yb - 1, Z[4]); R.rect(cx + 1, yb + 1, cx + 3, yb + 2, H('#d84a38')[0]);
  if (t > CLIC && t < CLIC + 0.35) for (const [i, j] of [[-10, -6], [0, -10], [11, -6]]) R.linea(cx + i * 0.8, yb + j * 0.6, cx + i * 1.2, yb + j, H('#fff4c0')[0]);
  // Kathleen: el lápiz sobre el plano, se vuelve a ver a Atom, y luego señala la costa
  const mira = t > CLIC + 0.1 && t < a(0.4003), costa = t > a(0.4114);
  const k = act(EL.kathleenOficinaCL, 113, 145, t, { dir: mira ? -1 : 1, sombra: false, salto: ri(bo * 0.7), ...(costa ? { dedo: true, sorpresa: t < a(0.4359), sonrisa: t >= a(0.4359) } : { sostiene: mira ? false : [130 + ri(Math.sin(t * 6) * 2), 134], sonrisa: mira }) });
  if (!costa && !mira) { const [mx, my] = k.mano; R.linea(mx, my + 4, mx + 4, my - 4, H('#f0b838')[0]); R.pset(mx, my + 5, K); }
  // la azafata llega con el carrito por el pasillo
  const ua = suave(tramo(t, P3 - 0.4, a(0.3959))), xa = lerp(322, 274, ua), X = ri(xa) - 25;
  act(EL.tecnicaCL, xa, 164, t, { dir: -1, anda: ua < 1, sostiene: [xa - 6, 152], sonrisa: ua >= 1, habla: ua >= 1 && t < a(0.4359), pal: { C: hex('#28407a'), c: hex('#1a2c58'), W: hex('#f0c848') } });
  sombra(X + 11, 164, 13); R.rect(X, 138, X + 22, 161, K); R.rect(X + 1, 139, X + 21, 160, H('#c4ccd8')[0]); R.rect(X + 1, 139, X + 21, 140, H('#f4f8fc')[0]); for (const y of [143, 149, 155]) { R.rect(X + 3, y, X + 19, y + 4, H('#7a8494')[0]); R.rect(X + 4, y + 1, X + 18, y + 3, H('#e4e8ee')[0]); R.rect(X + 9, y + 2, X + 13, y + 2, H('#4a5464')[0]); }
  for (const x of [X + 3, X + 19]) { R.rect(x - 1, 162, x + 1, 164, K); R.pset(x, 163, H('#8a94a4')[0]); } for (const [i, c, h2] of [[3, '#d84a38', 6], [7, '#3aa070', 7], [12, '#f0b838', 5], [16, '#f4f8fc', 4], [19, '#8ac4e0', 6]]) { const j = ua < 1 && Math.floor(t * 9 + i) % 3 === 0 ? 1 : 0; R.rect(X + i - 1, 137 - h2 - j, X + i + 2, 138, K); R.rect(X + i, 138 - h2 - j, X + i + 1, 137, hex(c)); }
  T.oficinaDelante(R, t, o);
};

// ── 4 ── la visita: la puerta se abre, el aire tumba el montón, él pregunta, y el libro asoma y ella lo esconde
const ABRE = a(0.5004), QUIEN = a(0.5693), QUE = a(0.6316), LIBRO = a(0.7206), ESCONDE = a(0.7673);
const p4 = (t) => {
  const pu = suave(tramo(t, a(0.4893), a(0.5137))), sob = lerp(1, 0.55, suave(tramo(t, ABRE + 0.1, ABRE + 0.8))), o = { encuadre: 'entrada', camara: 'general', puerta: pu, sobres: sob };
  T.visita(R, t, o);
  if (pu > 0.8) {
    const u = tramo(t, a(0.5093), a(0.5538)), x = lerp(103, 110, suave(u)), y = lerp(143, 149, suave(u)), an = u > 0 && u < 1;
    // el libro de la tapa con el perfil de oro, que asoma por detrás de ella
    const sale = suave(tramo(t, LIBRO, LIBRO + 0.35)) - suave(tramo(t, ESCONDE, ESCONDE + 0.22));
    if (sale > 0.02) { const by0 = y - 1 - sale * 15, lx = x - 5; halo(lx, by0 - 13, 22 * sale, H('#ffd870')[0], 0.55); for (let k = 0; k < 9; k++) { const g = -2.9 + k * 0.33 + t * 0.2, r0 = 17, r1 = 21 + (k % 2) * 4; if (sale > 0.8) R.linea(lx + Math.cos(g) * r0, by0 - 13 + Math.sin(g) * r0, lx + Math.cos(g) * r1, by0 - 13 + Math.sin(g) * r1, H('#fff4b0')[0]); } T.k_libroCleo(R, lx, by0, t, { escala: 0.24 }); }
    const ve = t > LIBRO + 0.4 && t < ESCONDE + 0.1, res = (t > a(0.5938) && t < a(0.6205)) || (t > a(0.6494) && t < a(0.6872));
    act(EL.kathleenOficinaCL, x, y, t, { dir: ve ? -1 : 1, anda: an, habla: res, dedo: t > a(0.6494) && t < a(0.6805), sorpresa: ve && t < ESCONDE, sonrisa: t > ESCONDE + 0.1, ...(t >= ESCONDE - 0.1 && t < ESCONDE + 0.2 ? { sostiene: [x - 9, y - 10], dir: -1 } : {}) });
  }
  T.visitaDelante(R, t, o);
  // los sobres que el aire de la puerta se lleva de la mesa
  for (let i = 0; i < 12; i++) { const u = (t - ABRE - 0.1 - hs(i, 5) * 0.45) / (0.8 + hs(i, 6) * 0.5); if (u <= 0 || u >= 1) continue; const x0 = 150 + hs(i, 7) * 34, y0 = 112 + hs(i, 8) * 30, x = x0 + (i % 3 === 0 ? 1 : -1) * u * (26 + hs(i, 9) * 30), y = y0 - Math.sin(u * Math.PI) * 22 + u * u * 54; sobre(x, y, 1, Math.sin(t * 11 + i) > 0 ? 1 : -1); }
  // las dos preguntas, encima del sombrero
  for (const [e, x] of [[QUIEN, 232], [QUE, 252]]) { const u = (t - e) / 0.25; if (u > 0 && t < a(0.685)) { const y = 50 - ri(Math.sin(Math.min(1, u) * Math.PI) * 5) + (Math.sin(t * 4 + x) > 0.4 ? 1 : 0); interr(x, y); } }
};
// el signo de interrogación de 11 × 16 px, con su contorno
const INTERR = ['..#####..', '.#######.', '###...###', '##.....##', '......###', '.....###.', '....###..', '...###...', '...##....', '.........', '...##....', '...##....'];
const interr = (x, y) => { for (const bo of [1, 0]) INTERR.forEach((f, j) => [...f].forEach((c, i) => { if (c !== '#') return; if (bo) R.rect(x + i - 1, y + j - 1, x + i + 1, y + j + 1, K); else R.pset(x + i, y + j, j < 7 ? 0xffffffff : H('#bfe4f8')[0]); })); };

// ── 5 ── el puntero de Kathleen va tocando los sitios cerrados, y el último se abre
const p5 = (t) => {
  const CAN = [a(0.8118), a(0.9585)], n = tramo(t, ...CAN), o = { encuadre: 'mapaMesa', camara: 'general', candados: n, abre: tramo(t, a(0.9763), a(0.9986)) }, g = T.oficina(R, t, o);
  // la punta: salta de sitio en sitio y baja cuando aparece cada candado
  const L = g.candados, S = [1, 2, 3, 4, 5, 6, 0].map((i) => [L[i][0] + 9, L[i][1] - 4]), q = clamp(n * 7 - 0.15, 0, 6.001), i = Math.min(5, Math.floor(q)), f = suave((q - i - 0.35) / 0.65), uu = suave(tramo(t, P5, CAN[0]));
  let px = lerp(S[i][0], S[i + 1][0], f), py = lerp(S[i][1], S[i + 1][1], f) - Math.sin(f * Math.PI) * 9; if (q >= 6) { px = S[6][0]; py = S[6][1]; } px = lerp(150, px, uu); py = lerp(170, py, uu);
  const toca = golpe(t, a(0.9763), 0.4); py -= toca * 8;
  // el puntero de madera, con la punta de latón, y el brazo de la chaqueta crema, que entra por abajo
  const bx = lerp(lerp(178, 206, tramo(q, 2.5, 4)), 116, suave(tramo(q, 5.35, 6))), dx = bx - px, dy = 212 - py, d = Math.hypot(dx, dy), LL = Math.min(82, (156 - py) * d / dy), hx = px + dx / d * LL, hy = py + dy / d * LL;
  for (let k = 0; k < Math.max(LL + 8, 74); k++) { const X = ri(px + dx / d * k), Y = ri(py + dy / d * k); R.pset(X + 3, Y + 5, mz(R.pget(X + 3, Y + 5), K, 0.35)); R.pset(X + 4, Y + 5, mz(R.pget(X + 4, Y + 5), K, 0.35)); }
  for (const bo of [1, 0]) for (let k = 0; k < Math.max(LL + 8, 74); k++) { const X = ri(px + dx / d * k), Y = ri(py + dy / d * k), w = k < 30 ? 0 : 1; if (bo) R.rect(X - 1, Y - 1, X + 1 + w, Y + 1, K); else { R.pset(X, Y, k < 7 ? H('#fff0a8')[0] : H('#e0a860')[0]); if (w) R.pset(X + 1, Y, H('#a06a34')[0]); } }
  T.brazo(R, hx + dx / d * 46 + 10, hy + dy / d * 46 + 14, hx + 9, hy + 3, '#f0e2c4', -1, { puno: '#3a7aa8' });
};

// ── 6 ── el relojito: Hawass le da la vuelta
const GIRA = b(0.092), POSA = b(0.1153);
const enReloj = (x, y) => { const dx = Math.abs(x - 160); if ((y >= 104 && y <= 110) || (y >= 145 && y <= 151)) return dx <= 14; if (y > 110 && y < 145) { if (dx >= 9 && dx <= 14) return true; const j = Math.abs(y - 128) / 15; return dx <= 2.4 + 8.6 * Math.pow(Math.min(1, j), 0.62) - (j > 0.86 ? (j - 0.86) * 12 : 0); } return y > 99 && y < 104 && dx <= 2; };
const p6 = (t) => {
  const gi = tramo(t, GIRA, POSA), o = { encuadre: 'entrada', camara: 'cerca', reloj: gi < 1 ? 1 : lerp(0.01, 0.45, tramo(t, POSA, P7 + 0.3)), sobres: 0.8 };
  T.visita(R, t, o);
  const uk = tramo(t, P6 - 0.3, b(0.059)), uh = suave(tramo(t, b(0.0473), b(0.0823))), aire = suave(tramo(t, b(0.1289), b(0.1445))) , li = Math.sin(gi * Math.PI);
  act(EL.kathleenOficinaCL, lerp(6, 92, suave(uk)), 128, t, { dir: 1, anda: uk < 1, sonrisa: uk >= 1 && t < GIRA, dedo: t > b(0.0609) && t < b(0.0901), sorpresa: t > POSA - 0.1, brazos: aire > 0.2, salto: aire > 0 && aire < 1 ? Math.sin(aire * Math.PI) * 4 : 0 });
  act(EL.hawassCL, lerp(222, 185, uh), 128, t, { dir: -1, anda: uh > 0 && uh < 1, habla: t > b(0.0629) && t < b(0.1484), ...(t > b(0.0804) && t < b(0.1406) ? { sostiene: [176, 115 - ri(li * 7)] } : {}), dedo: t > b(0.1425), ...([b(0.0143), b(0.0396)].some((e) => t > e - 0.4 && t < e + 0.2) ? { sostiene: [213, 116] } : {}) });
  for (const e of [b(0.0143), b(0.0396)]) { const u = (t - e) / 0.5; if (t > e - 0.4 && u <= 0) T.h_sobre(R, 217, 121 + Math.max(0, ri(-u * 6)), 0, 1); }
  const antes = copia(130, 96, 190, 121);
  T.visitaDelante(R, t, o);
  for (const e of [b(0.0143), b(0.0396)]) { const u = (t - e) / 0.5; if (u > 0 && u < 1) { const x = lerp(217, 284, u), y = lerp(121, 112, u) - Math.sin(u * Math.PI) * 24; halo(x, y, 10, FRIO, 0.3); T.h_sobre(R, x, y, Math.sin(t * 16) > 0 ? 1 : -1, 1); } }
  if (gi > 0 && gi < 1) {
    const X0 = 126, Y0 = 92, X1 = 194, Y1 = 152, v = copia(X0, Y0, X1, Y1), w = X1 - X0 + 1;
    for (let y = 99; y <= 151; y++) for (let x = 144; x <= 176; x++) if (enReloj(x, y)) R.pset(x, y, y < 121 ? antes[(y - 96) * 61 + x - 130] : R.pget(hs(x, y, 9) < 0.5 ? 177 + ri(hs(x, y, 10) * 5) : 138 + ri(hs(x, y, 11) * 4), y));
    const an = suave(gi) * Math.PI, ca = Math.cos(an), sa = Math.sin(an), cy = 128 - li * 13; for (let y = -29; y <= 29; y++) for (let x = -29; x <= 29; x++) { const sx = ri(160 + x * ca + y * sa), sy = ri(128 - x * sa + y * ca); if (sx >= X0 && sx <= X1 && sy >= Y0 && sy <= Y1 && enReloj(sx, sy)) R.pset(160 + x, ri(cy) + y, v[(sy - Y0) * w + sx - X0]); }
  }
  if (t > POSA && t < POSA + 0.3) for (const s of [-1, 1]) for (const [i, j] of [[18, 0], [17, -5], [18, 4]]) R.linea(160 + s * i, 148 + j, 160 + s * (i + 6), 148 + j * 1.7, H('#fff4c0')[0]);
};

// ── 7 ── la costa: la figurita sale de la luz de Alejandría, salta por la orilla y se mete en el templo de Taposiris
const SALE = b(0.2008), BRINCA = b(0.2681), SUBE = b(0.3368), HUNDE = b(0.3524);
const p7 = (t) => {
  const u = tramo(t, BRINCA, SUBE), ta = suave(tramo(t, HUNDE, HUNDE + 0.4)), al = 1 - suave(tramo(t, BRINCA, BRINCA + 0.5)), saltos = 6, pu = u * saltos, k = Math.floor(pu), f = clamp((pu - k) / 0.8), ur = Math.min(1, (k + suave(f)) / saltos);
  let limpio = null; if (ur > 0) { T.mapa(R, t, { vista: 'costa', alejandria: al, taposiris: ta, ruta: 0, quien: 'nadie' }); limpio = copia(100, 60, 219, 159); }
  const g = T.mapa(R, t, { vista: 'costa', alejandria: al, taposiris: ta, ruta: ur, quien: 'nadie' });
  if (limpio) { const [ux, uy] = g.punta.map(ri); for (let y = uy - 6; y <= uy + 6; y++) for (let x = ux - 6; x <= ux + 6; x++) if (x >= 100 && x < 220 && y >= 60 && y < 160 && Math.hypot(x - ux, y - uy) < 6.4) R.pset(x, y, limpio[(y - 60) * 120 + x - 100]); }
  if (t < SALE) return;
  const S0 = suave(tramo(t, SALE, SALE + 0.3)), [ax, ay] = g.alejandria, [tx, ty] = g.taposiris;
  let x = ax, y = ay + 7, e = 0.6 + 1.4 * S0, sa = 0, an = t < SALE + 0.3 ? 0 : t < BRINCA ? Math.sin((t - SALE) * 7) * 0.1 * (1 - tramo(t, SALE + 0.3, SALE + 1.4)) : 0;
  if (t > BRINCA && ur > 0) { const v = suave(clamp(u * 5)); x = lerp(ax, g.punta[0], v); y = lerp(ay + 7, g.punta[1] + 4, v); sa = f < 1 ? f : 0; an = Math.sin(f * Math.PI) * -0.2; }
  { const v = (t - SALE - 0.1) / 0.4; if (v > 0 && v < 1) for (let q = 0; q < 12; q++) { const g2 = q / 12 * 6.283, r0 = 24 + v * 12, r1 = r0 + 9 * (1 - v) + 2; R.linea(ax + Math.cos(g2) * r0, ay - 16 + Math.sin(g2) * r0, ax + Math.cos(g2) * r1, ay - 16 + Math.sin(g2) * r1, H('#fff4b0')[0]); } }
  if (t < SALE + 0.35) sa = S0;
  if (t < SUBE) { T.c_figurita(R, x, y, t, { pieza: 'cleopatra', escala: e, salta: sa, ang: an, dir: t > BRINCA ? -1 : 1 }); }
  else { // el último salto, y se hunde entre los dos pilonos
    const v = tramo(t, SUBE, HUNDE), h2 = suave(tramo(t, HUNDE, HUNDE + 0.45)), t0 = copia(tx - 28, ty - 26, tx + 28, ty + 2), X = lerp(149, tx, v), Y = lerp(ty - 16, ty - 24, v) - Math.sin(v * Math.PI) * 24 + h2 * 40;
    if (h2 < 0.98) { T.c_figurita(R, X, Y, t, { pieza: 'cleopatra', escala: lerp(2, 1.3, v), ang: -Math.sin(v * Math.PI) * 0.25, dir: -1 }); if (v >= 1) pega(t0, tx - 28, ty - 26, tx + 28, ty + 2); }
    if (h2 > 0.2) for (let q = 0; q < 14; q++) { const g2 = q / 14 * 6.283 + 0.2, r0 = 31 + (q % 2) * 4, r1 = r0 + 15 * ta * (0.7 + 0.3 * Math.sin(t * 8 + q)); for (const dd of [0, 1]) R.linea(dd + tx + Math.cos(g2) * r0, ty - 18 + Math.sin(g2) * r0 * 0.8, dd + tx + Math.cos(g2) * r1, ty - 18 + Math.sin(g2) * r1 * 0.8, H('#ffe890', '#f0b838')[dd]); }
    salta(tx, ty - 22, t, HUNDE, 16, H('#f2dca8', '#d8b880', '#a88654'), 3, { alto: 16, ancho: 60 });
  }
  if (u > 0 && u < 1 && f < 0.4) salta(x, y, t, BRINCA + k / saltos * (SUBE - BRINCA), 6, H('#f2dca8', '#c8a870'), k, { alto: 5, ancho: 24, dura: 0.3 });
};

// ── 8 ── GAG 5: la silla se hunde en la alfombra y deja las cuatro marcas; ella pide dos meses
const COGE = b(0.425), HONDO = b(0.4623), LEVANTA = b(0.4884), MESES = b(0.5467), DA = b(0.5972);
const hojaMes = (x, y, k) => { x = ri(x); y = ri(y); R.rect(x - 1, y - 1, x + 10, y + 12, K); R.rect(x, y, x + 9, y + 11, H('#fbf6e6')[0]); R.rect(x, y, x + 9, y + 2, H(k ? '#2a72a8' : '#c8443e')[0]); R.pset(x + 2, y - 1, H('#c8d0dc')[0]); R.pset(x + 7, y - 1, H('#c8d0dc')[0]); for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) R.pset(x + 1 + i * 2, y + 5 + j * 2, H(j === 2 && i === 3 ? '#c8443e' : '#8a7a6a')[0]); };
const permiso = (x, y) => { x = ri(x); y = ri(y); R.rect(x - 8, y - 6, x + 8, y + 5, K); R.rect(x - 7, y - 5, x + 7, y + 4, H('#fbf6e6')[0]); for (const [j, w] of [[-3, 9], [-1, 11], [1, 5]]) R.rect(x - 5, y + j, x - 5 + w, y + j, H('#a88e68')[0]); R.rect(x + 2, y, x + 6, y + 4, H('#b8262e')[0]); R.pset(x + 3, y + 1, H('#ff9a7c')[0]); };
// el sombrero de ala, suelto, con el pie del ala en (x, y): el que salta con el golpe
const SOMBRERO = ['....kkkkkkk....', '...kLLMMMMMk...', '...kLMMMMMSk...', '...kDDDDDDDk...', '.kkkMMMMMMMkkk.', 'kLLMMMMMMMMMSSk', '.kkkkkkkkkkkkk.'];
const sombrero = (x, y) => R.dibujo(SOMBRERO, ri(x) - 7, ri(y) - 5, 1, { k: K, L: H('#d8b080')[0], M: H('#a07448')[0], S: H('#6a4626')[0], D: H('#3a2418')[0] });
const p8 = (t) => {
  const ma = 0.15 * tramo(t, COGE, COGE + 0.1) + 0.85 * suave(tramo(t, b(0.4359), HONDO)), co = tramo(t, LEVANTA + 0.1, LEVANTA + 0.7), se = t < LEVANTA, tem = t > COGE && t < HONDO + 0.15 ? (Math.floor(t * 24) % 2) : 0, o = { encuadre: 'despacho', camara: 'cerca', marcas: ma, corre: co, sentado: se, sobres: 0.8, reloj: tramo(t, P8 - 2, b(0.5836)) };
  const g = T.oficina(R, t, o);
  // Kathleen lo suelta, se asusta con el crujido, y luego le enseña las dos hojas del calendario
  const uk = suave(tramo(t, b(0.5059), b(0.5331))), xk = lerp(96, 112, uk), pide = t > MESES - 0.4 && t < DA + 0.2, ya = t > DA + 0.25;
  const k = act(EL.kathleenOficinaCL, xk, 160, t, { dir: 1, anda: uk > 0 && uk < 1, habla: (t < COGE) || (t > b(0.5234) && t < b(0.6186)), dedo: t < COGE - 0.1, sorpresa: t > HONDO - 0.2 && t < LEVANTA + 0.4, sonrisa: ya, salto: t > b(0.6166) ? Math.abs(Math.sin((t - b(0.6166)) * 8)) * 5 : 0, ...(pide || ya ? { sostiene: [xk + 20, ya ? 146 : 138] } : {}) });
  if (pide) { const s = suave(tramo(t, MESES - 0.4, MESES - 0.1)), q = Math.sin(t * 5) > 0 ? 1 : 0; hojaMes(k.mano[0] - 1, k.mano[1] - 4 - 10 * s, 0); hojaMes(k.mano[0] + 9, k.mano[1] - 7 - 10 * s - q, 1); }
  // Hawass: se agarra de los brazos; de pie, mira las marcas y le da el permiso
  const gorro = golpe(t, HONDO + 0.2, 0.6); let hw;
  if (se) hw = act(EL.hawassCL, g.sentado[0] + tem, g.sentado[1], t, { dir: -1, sombra: false, sostiene: t > COGE - 0.12 ? g.brazoSilla : false, sorpresa: t > COGE - 0.5, ...(gorro > 0 ? { tocado: '' } : {}) });
  else { const v = suave(tramo(t, LEVANTA, LEVANTA + 0.45)), mir = t > LEVANTA + 0.5 && t < b(0.5486); hw = act(EL.hawassCL, lerp(187, 156, v), lerp(150, 164, v), t, { dir: mir ? 1 : -1, anda: v < 1, sorpresa: mir, dedo: mir && t > b(0.5195), ...(t > DA - 0.55 && t < DA + 0.2 ? { sostiene: [150, 148] } : {}) }); }
  if (gorro > 0) sombrero(hw.cabeza[0], hw.cabeza[1] - ri(gorro * 13));
  T.oficinaDelante(R, t, o);
  { const u = suave(tramo(t, DA - 0.1, DA + 0.25)); if (t > DA - 0.55) { const [x, y] = ya ? [k.mano[0] + 2, k.mano[1] - 5] : [lerp(148, xk + 22, u), lerp(145, 143, u)]; permiso(x, y); } }
  // la madera cruje: rayas de fuerza en los brazos y polvo en cada pata al hundirse
  if (t > COGE && t < COGE + 0.3) for (const [i, j] of [[-7, -6], [-9, 0], [-1, -9]]) R.linea(g.brazoSilla[0] + i, g.brazoSilla[1] + j, g.brazoSilla[0] + i * 1.7, g.brazoSilla[1] + j * 1.7, H('#fff4c0')[0]);
  for (const [i, j] of [[-15, 0], [14, 0], [-10, -9], [19, -9]]) salta(196 + i, 160 + j, t, HONDO - 0.08, 9, H('#f07a60', '#c8443e', '#ffd0a0'), i, { alto: 9, ancho: 34, dura: 0.6 });
};

// ── 9 ── la primera estaca, y los dos vecinos que se miran
const MAZO = [b(0.6597), b(0.6776), b(0.6939)];
const p9 = (t) => {
  const o = { encuadre: 'ruinas', camara: 'cerca' }; T.templo(R, t, o);
  // un excavador llega por la izquierda con su caja y la deja junto a la mochila
  { const u = tramo(t, P9 - 0.5, b(0.739)), x = lerp(-6, 72, u), q = act(EL.excavador1CL, x, 157, t, { dir: 1, anda: u < 1, sostiene: u < 1 ? [x + 18, 147] : false, sonrisa: u >= 1 }), [mx, my] = u < 1 ? q.mano : [94, 154]; R.rect(mx - 3, my - 5, mx + 11, my + 5, K); R.rect(mx - 2, my - 4, mx + 10, my + 4, H('#b88050')[0]); R.rect(mx - 2, my, mx + 10, my, H('#5a3820')[0]); R.rect(mx - 2, my - 4, mx + 10, my - 4, H('#e0b07c')[0]); R.rect(mx, my - 8, mx + 3, my - 5, H('#e8d8a8')[0]); R.rect(mx + 6, my - 10, mx + 7, my - 5, H('#c8ccd8')[0]); }
  const n = MAZO.filter((e) => t > e).length, ulti = n ? t - MAZO[n - 1] : 9, alto = [24, 20, 15, 10][n], top = 160 - alto, EX = 168;
  // Atom la aguanta con los ojos cerrados y pega un respingo a cada golpe
  palo(EX, top + 1, EX, 159); T.i_estaca(R, EX, 160, alto, t);
  const fin = t > MAZO[2] + 0.5; atom(EX + 14, 161, t, { dir: -1, fase: fin ? 0.3 : 0.02 - ((t * 0.37) % 1), pose: fin ? 'brazos' : 'sostiene', cara: fin ? 'sonrisa' : 'triste', salto: ulti < 0.22 ? Math.sin(ulti / 0.22 * Math.PI) * 4 : 0 });
  // Kathleen: el mazo sube y cae en cada golpe
  let sube = 0; for (const e of MAZO) { const u = (t - e + 0.34) / 0.34; if (u > 0 && u < 1) sube = Math.max(sube, u < 0.72 ? suave(u / 0.72) : 1 - ((u - 0.72) / 0.28) ** 2); }
  const an = lerp(0.1, -1.9, sube), h1 = [lerp(158, 153, sube), lerp(top + 1, 139, sube)], xk = 143, ff = suave(tramo(t, MAZO[2] + 0.35, MAZO[2] + 0.75)), ka = act(EL.kathleenCL, xk, 160, t, { dir: 1, quieto: t < MAZO[2] + 0.3, sostiene: [lerp(h1[0], xk + 16, ff), lerp(h1[1], 149, ff)], enfado: false, sonrisa: fin });
  { const [mx, my] = ka.mano, g = lerp(an, 1.68, ff), cx = mx + Math.cos(g) * 12, cy = my + Math.sin(g) * 12, ux = -Math.sin(g), uy = Math.cos(g); palo(mx - Math.cos(g) * 3, my - Math.sin(g) * 3, cx, cy); for (const bo of [1, 0]) for (let i = -5 - bo; i <= 5 + bo; i++) for (let j = -3 - bo; j <= 3 + bo; j++) R.pset(ri(cx + ux * i + Math.cos(g) * j), ri(cy + uy * i + Math.sin(g) * j), bo ? K : i < -3 ? H('#e8c088')[0] : j < -1 ? H('#c08a50')[0] : j > 1 ? H('#6a4020')[0] : H('#9a6434')[0]); }
  if (n && ulti < 0.24) for (const [i, j] of [[-6, -7], [1, -10], [8, -7], [11, -1]]) R.linea(EX + i, top + j, EX + i * 1.7, top + j * 1.6, H('#ffffff')[0]);
  for (const e of MAZO) salta(EX, 160, t, e, 10, H('#f2dca8', '#c8a870', '#8a7048'), e, { alto: 8, ancho: 40, dura: 0.5 });
  // los dos vecinos y su burro: miran la estaca, se miran, y a uno se le escapa la risa
  const ve = t > b(0.7157), risa = t > b(0.7351) ? Math.abs(Math.sin((t - b(0.7351)) * 11)) * 2 : 0;
  T.c_gagCL(R, 290, 157, t, { pieza: 'burro', dir: -1, orejas: ve });
  act(EL.vecinoHoy1CL, 230, 160, t, { dir: ve ? 1 : -1, sorpresa: t > b(0.6885) && t < b(0.7351), habla: t > b(0.7351), dedo: t > b(0.7429) });
  act(EL.vecinoHoy2CL, 254, 162, t, { dir: -1, dedo: t > b(0.6652) && t < b(0.7079), habla: t > b(0.6652) && t < b(0.7079), sorpresa: ve && t < b(0.7351), sonrisa: t > b(0.7351), salto: risa });
  T.temploDelante(R, t, o);
};

// ── 10 ── el templo solo al atardecer: el grupo cava y una cabra se come el plano
const CABRA = [
  '......kkkkk...................',
  '.....kHHHHHkk.................',
  '....kHHhkkhHHk................',
  '....kHhk..kkHk................',
  '....kHhk....kk................',
  '..kkkkkkkk....................',
  '.kDCDDDDLLkkk.................',
  'kDCDekDDkEEEEk..............kk',
  'kCCDkkDDDkkEEk.kkkkkkkkkkk.kDk',
  'kNCDDDDDDDDkkkkDLLLLLLLLDDkDDk',
  'kNCCDDDDDDDDDDLLDDDDDDDDDDDDk.',
  '.kkkkDDDDDDDDDDDDDDDDDDDDDDk..',
  '...kbkDDDDDDDDDDDDDDDDDDDDDk..',
  '...kbbkkDDDDDDDDDDDDDDDDDDSk..',
  '...kbbk.kDDDDDDDDDDDDDDDDSSk..',
  '....kk..kSDDDDDDDDDDDDDDSSSk..',
  '........kSSCCCCCCCCCCCDSSSk...',
  '........kDSkkkkkkkkkkkkDSkDk..',
  '........kDkkDk......kDkkDk....',
  '........kDkkDk......kDkkDk....',
  '........kDkkDk......kDkkDk....',
  '........kCkkCk......kCkkCk....',
  '........kGkkGk......kGkkGk....',
];
const p10 = (t) => {
  const o = { encuadre: 'ruinas', camara: 'general', hora: 'atardecer' }; T.templo(R, t, o);
  // el hoyo que empieza, con su montoncito, y los tres que cavan
  const cava = (def, x, y, dir, k, sue) => {
    const u = (t * 1.05 + k) % 1, baja = u < 0.4 ? Math.sin(u / 0.4 * Math.PI / 2) : 1 - suave((u - 0.4) / 0.28), m = act(def, x, y, t, { dir, sostiene: [x + 7 + dir * 12, y - 13 + baja * 5], quieto: true, ...sue }).mano, g = lerp(0.35, 1.15, baja), ux = Math.cos(g) * dir, uy = Math.sin(g), px = m[0] + ux * 10, py = m[1] + uy * 10;
    for (const bo of [1, 0]) for (let q = -7; q <= 10; q += 0.5) { const X = ri(m[0] + ux * q), Y = ri(m[1] + uy * q); if (bo) R.rect(X - 1, Y - 1, X + 1, Y + 1, K); else R.pset(X, Y, H('#d8a468')[0]); }
    for (const bo of [1, 0]) for (let q = -1 - bo; q <= 9 + bo * 1.4; q += 0.4) for (let w = -3 - bo; w <= 3 + bo; w += 0.4) { if (Math.abs(w) > (q > 5 ? 3 - (q - 5) * 0.62 : 3) + bo) continue; R.pset(ri(px + ux * q - uy * w), ri(py + uy * q + ux * w), bo ? K : q < 0.4 ? H('#5a6478')[0] : w * dir < -1.4 ? H('#e8f0f8')[0] : H('#9aa6b8')[0]); }
    if (u > 0.42) for (let i = 0; i < 9; i++) { const v = (u - 0.42) / 0.58, X = px + dir * v * (8 + i * 3.2), Y = py - 15 * 4 * v * (1 - v) * (0.6 + hs(i, k) * 0.6) + v * 8; R.pset(ri(X), ri(Y), H(i % 2 ? '#ffc89a' : '#6a3430')[0]); R.pset(ri(X) + 1, ri(Y), H('#c87850')[0]); }
  };
  // la que lleva el capazo al hombro, del hoyo al montón, por detrás
  { const w = ((t - P10) / 2.6 + 0.15) % 2, va = w < 1, x = va ? lerp(104, 170, suave(w)) : lerp(170, 104, suave(w - 1)), d = va ? 1 : -1, q = act(EL.excavadora3CL, x, 153, t, { dir: d, anda: Math.min(w % 1, 1 - (w % 1)) > 0.06, sostiene: [x + 7 + d * 10, 134] }), [mx, my] = q.mano, X = mx - 6; for (let j = 0; j < 7; j++) R.rect(X + (j >> 1) - 1, my - 7 + j, X + 13 - (j >> 1), my - 7 + j, K); for (let j = 1; j < 6; j++) R.rect(X + (j >> 1), my - 7 + j, X + 12 - (j >> 1), my - 7 + j, H(j === 1 ? '#7a7a8a' : '#44444f')[0]); if (va) { R.rect(X + 1, my - 9, X + 11, my - 7, K); R.rect(X + 2, my - 8, X + 10, my - 7, H('#eaa070')[0]); } if (!va && w < 1.35) for (let i = 0; i < 9; i++) { const v = (w - 1) / 0.35, f = (v * 1.6 + i / 9) % 1; if (v < 0.75) R.pset(ri(168 + i + Math.sin(i * 3)), ri(136 + f * 16), H(i % 2 ? '#ffd0a0' : '#c87850')[0]); } }
  const PIT = H('#2a1220', '#43202a', '#643434'), MON = H('#6a3430', '#9a5438', '#c87850', '#eaa070', '#ffd0a0');
  for (let j = -6; j <= 6; j++) for (let i = -27; i <= 27; i++) { const e = Math.hypot(i / 27, j / 6); if (e < 1) R.pset(114 + i, 163 + j, e > 0.86 ? (j < 0 ? PIT[0] : MON[3]) : PIT[clamp(Math.floor((j + 6) / 4.4 + by(i + 40, j + 9) * 0.8), 0, 2)]); }
  for (let j = 0; j < 13; j++) { const w = ri(15 * Math.sqrt(1 - j / 13) + (hs(j, 4) - 0.5) * 2); for (let i = -w - 1; i <= w + 1; i++) R.pset(166 + i, 164 - j, Math.abs(i) > w || j === 12 ? MON[0] : MON[clamp(ri(3.2 - (i / w) * 1.3 - (12 - j) * 0.05 + (by(i + 40, j) - 0.5) * 1.6 + (hs(i, j) < 0.08 ? -1.2 : 0)), 0, 4)]); } sombra(170, 165, 15);
  cava(EL.excavador1CL, 74, 161, 1, 0.1, {}); cava(EL.kathleenCL, 140, 163, -1, 0.55, { sonrisa: true });
  // la cabra con el plano, y Atom, que tira de la otra punta hasta que se rompe
  const ROTO = b(0.9547), r = t > ROTO, u = clamp((t - ROTO) / 0.45), tir = r ? 0 : Math.sin(t * 5.2) * 3, mas = r && Math.floor(t * 7) % 2 ? 1 : 0, cx = 218 + ri(tir), cs = 172, bo = [cx + 2, cs - 13 + mas], ax = r ? 190 - suave(u) * 16 : 190 + tir, sa = r && u < 1 ? Math.sin(u * Math.PI) * 9 : 0;
  sombra(cx + 16, cs, 14); R.dibujo(CABRA, cx, cs - 22, 1, { k: K, D: hex('#6e4636'), L: hex('#946450'), S: hex('#4a2c28'), C: hex('#f0e0c0'), E: hex('#5a362c'), H: hex('#d8c49a'), h: hex('#8e7850'), N: hex('#e8a090'), e: hex('#f0b830'), b: hex('#d8c8a8'), G: hex('#2a1c20') });
  if (mas) R.rect(cx + 1, cs - 12, cx + 4, cs - 11, K);
  const at2 = atom(ax, 173, t, { dir: 1, salto: sa, pose: 'sostiene', cara: r ? (u < 1 ? 'sorpresa' : 'triste') : 'normal' });
  const tela = (x0, y0, x1, y1, a2, roto) => { const w = x1 - x0; for (let i = 0; i <= w; i++) { const v = i / Math.max(1, w), y = lerp(y0, y1, v) + Math.sin(v * Math.PI) * a2, h2 = 13 - (roto === 1 ? (v > 0.8 ? hs(i, 1) * 8 : 0) : roto === 2 ? (v < 0.25 ? hs(i, 2) * 8 : 0) : 0); for (let j = -1; j <= h2 + 1; j++) { const X = ri(x0 + i), Y = ri(y - 5 + j), c = j < 0 || j > h2 || i === 0 || i === w ? K : (j === 3 && v > 0.15 && v < 0.85) || (j === 10 && v > 0.15 && v < 0.85) || ((Math.abs(v - 0.15) < 0.04 || Math.abs(v - 0.85) < 0.04) && j > 3 && j < 10) ? H('#2a5ab0')[0] : Math.abs(v - 0.5) < 0.05 && j > 4 && j < 9 ? H('#c8262e')[0] : (i + j) % 7 === 0 ? H('#d8c890')[0] : H('#fbf0cc')[0]; R.pset(X, Y, c); } } };
  const am = at2.mano; if (!r) tela(ri(am[0]) - 1, am[1] - 1, bo[0], bo[1], 1 + tir * 0.4, 0); else { tela(ri(am[0]) - 1, am[1] - 1, ri(am[0]) + 9, am[1] + 2, 0, 1); const q = 1 - tramo(t, ROTO, ROTO + 1.6); if (q > 0.1) tela(bo[0] - ri(14 * q), bo[1] + 1, bo[0] + 1, bo[1], 1, 2); }
  salta(204, 160, t, ROTO, 14, H('#fbf0cc', '#e8d8a8'), 5, { alto: 14, ancho: 50 });
  T.temploDelante(R, t, o);
};

const efectos = [
  [0.1, 'tecleo'], [a(0.0471), 'aviso'], [a(0.0943), 'golpecito'],
  [a(0.1557), 'papel'], [ALUD, 'papel'], [SOM, 'toc'],
  [P3 + 0.05, 'jet'], [CLIC, 'cerrojo'], [BACHE, 'boing'],
  [a(0.4915), 'puerta'], [ABRE + 0.2, 'rafaga'], [QUIEN, 'pop'], [LIBRO, 'brillo'], [ESCONDE, 'golpecito'],
  [a(0.814), 'toc'], [a(0.8763), 'toc'], [a(0.9385), 'toc'], [a(0.9786), 'cerrojo'],
  [P6 + 0.1, 'pasos'], [POSA, 'toc'], [b(0.1406), 'tic'],
  [SALE, 'pop'], [BRINCA + 0.25, 'golpecito'], [b(0.3038), 'golpecito'], [HUNDE + 0.1, 'boom'],
  [COGE, 'palmada'], [HONDO - 0.05, 'boing'], [LEVANTA + 0.15, 'carro'], [MESES - 0.3, 'papel'],
  ...MAZO.map((e) => [e, 'golpecito']),
  [P10 + 0.1, 'viento'], [b(0.8634), 'masca'], [b(0.9547), 'papel'], [b(0.9722), 'masca'],
];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10]], { efectos, año: (t) => (t < P6 ? 2004 : 2005) });
''')
