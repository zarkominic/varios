E = {}
E['aa-aurora'] = ('El dirigible de Texas', '''// AA-AURORA (frases 19–21), 1897, cartela «1897». Diez planos:
// 1. la pradera de noche: el granjero sale al patio con su farol y, cuando «the sky changed shape», levanta el farol al
//    dirigible que cruza con su foco; el perro y el búho, el tren lejano;
// 2. el mapa de papel de EE. UU.: las chinchetas de los avistamientos caen de California («from California») hacia el
//    centro («the middle of the United States») detrás de un dirigible diminuto;
// 3. el porche: el granjero con el farol en alto; su mujer sale por la puerta; el dirigible pasa («airship») y el foco
//    los baña («light»);
// 4. la redacción de Dallas: el chico de los recados deja un fardo de cartas en la mesa; el telegrama («April 19»): el
//    redactor arranca la tira y se la lleva a la prensa («printed»);
// 5. Aurora de día, el molino de cerca: Atom lee el periódico junto al abrevadero; pasa el vecino; GAG 6: una ráfaga
//    («small town in Texas»), el molino gira y le arranca el periódico de las manos;
// 6. la leyenda (borde sepia): el dirigible baja con su foco, choca contra el molino del juez («windmill») y estalla
//    («exploded»), de lejos y sin nadie a la vista;
// 7. la herrería: Weems martillea la herradura; entra el vecino; «blacksmith»: se vuelve, deja el martillo y, en
//    «Mars», señala arriba (el bocadillo con el planeta rojo);
// 8. la mesa del desayuno de cerca: la mano de la madre deja el periódico («breakfast»), que humea («still warm»); la
//    niña salta para verlo y señala el grabado del dirigible;
// 9. el escritorio: la mano del autor escribe la crónica y dibuja el dirigible; la niña lo mira y en «made it all up»
//    se ríe; la hoja va al montón de cartas;
// 10. la cocina: la niña va a la ventana y por ella pasa el tren sin parar («railroad had passed by»); la madre deja el
//    periódico y se queda triste mirando el pueblo medio vacío («emptying out»).''', r'''
import { mapa as mapaHU } from '/atomo/plato/escenas/hu-comun.js';
import { chincheta } from '/atomo/plato/escenas/ov-mapas.js';
const a = (f) => en('dirigible', f), b = (f) => en('aurora', f), c = (f) => en('desayuno', f);
const P2 = a(0.254), P3 = a(0.562), P4 = a(0.859), P5 = b(0.148), P6 = b(0.417), P7 = b(0.653), P8 = c(0), P9 = c(0.342), P10 = c(0.6616);
const cielo = a(0.088), california = a(0.43), medio = a(0.476), airship = a(0.70), luz = a(0.797), vuelo = a(0.94);
const abril = b(0.0115), dallas = b(0.093), auroraW = b(0.264), pequeno = b(0.315), molino = b(0.506), estalla = b(0.563);
const oficial = b(0.735), herrero = b(0.84), marte = b(0.957);
const desayuno = c(0.0507), caliente = c(0.157), prensa = c(0.197), nina = c(0.408), dijo = c(0.489), invento = c(0.543), tren = c(0.778), vacio = c(0.936);
const K = hex('#1a1420');

// el farol de mano colgado de su asa en (x, y): el aro, el cristal con la llama y el halo que tiembla
const farol = (x, y, t, fuerte = 1) => {
  const { pset, rect, linea } = R, v = 0.7 + 0.3 * Math.sin(t * 13) * Math.sin(t * 7.3);
  for (let r = 9; r >= 5; r--) for (let k = 0; k < 28; k++) { const an = k / 28 * 6.283, px = Math.round(x + Math.cos(an) * r), py = Math.round(y + 7 + Math.sin(an) * r); if ((px + py + r) % 3 === 0 && fuerte * v > 0.4) pset(px, py, r > 7 ? hex('#8a6a2a') : hex('#d8a040')); }
  linea(x - 2, y + 1, x, y - 1, K); linea(x, y - 1, x + 2, y + 1, K);
  rect(x - 3, y + 1, x + 3, y + 2, K); rect(x - 3, y + 11, x + 3, y + 12, K);
  rect(x - 3, y + 3, x + 3, y + 10, K); rect(x - 2, y + 3, x + 2, y + 10, v > 0.8 ? hex('#fff0b0') : hex('#f8d870'));
  pset(x, y + 6, hex('#ffffff')); pset(x, y + 7, hex('#f8a830')); pset(x - 2, y + 4, hex('#fffbe0')); rect(x - 3, y + 2, x + 3, y + 2, hex('#6a5a3a'));
};
// el martillo de herrero con el mango en la mano (x, y), apuntando al ángulo an
const martillo = (x, y, an) => {
  const ca = Math.cos(an), sa = Math.sin(an), q = (u, v) => [Math.round(x + u * ca - v * sa), Math.round(y + u * sa + v * ca)];
  for (let u = -2; u <= 9; u++) { R.pset(...q(u, 0), hex('#8a5a30')); R.pset(...q(u, 1), hex('#5a3a20')); }
  for (let u = 8; u <= 12; u++) for (let v = -3; v <= 4; v++) R.pset(...q(u, v), v === -3 || u === 12 ? hex('#a8a8b0') : v > 2 ? hex('#2a2a30') : hex('#5a5a66'));
};
// el fardo de cartas atado con su cordel, con el centro abajo en (x, y)
const fardo = (x, y) => {
  const { rect, pset } = R;
  rect(x - 6, y - 7, x + 6, y, K); rect(x - 5, y - 6, x + 5, y - 1, hex('#efe6cc'));
  for (let k = 0; k < 3; k++) rect(x - 5, y - 5 + k * 2, x + 5, y - 5 + k * 2, hex('#c8bc9c'));
  rect(x, y - 7, x, y, hex('#a83a2a')); rect(x - 6, y - 4, x + 6, y - 4, hex('#a83a2a')); pset(x - 3, y - 6, hex('#3a6ac8'));
};
// el dirigible diminuto del mapa (la silueta de los recortes), con el morro hacia la derecha
const dirigibleMini = (x, y, t) => {
  const { rect, pset, linea } = R;
  rect(x - 7, y - 2, x + 7, y + 2, K); rect(x - 9, y - 1, x + 9, y + 1, K);
  rect(x - 6, y - 1, x + 6, y + 1, hex('#c8c0a8')); rect(x - 8, y, x + 8, y, hex('#c8c0a8')); rect(x - 5, y - 1, x + 5, y - 1, hex('#ece4cc'));
  linea(x - 3, y + 3, x + 2, y + 3, K); pset(x - 2, y + 2, K); pset(x + 1, y + 2, K); pset(x - 1, y + 3, hex('#f8d870'));
  linea(x - 10, y - 3, x - 8, y - 1, K); linea(x - 10, y + 3, x - 8, y + 1, K);
  if (Math.floor(t * 6) % 2) pset(x - 11, y, hex('#5a5a66'));
};
// el bocadillo de pensar con el planeta rojo (Marte, con sus manchas y su casquete), que se abre con u
const bocadillo = (x, y, u) => {
  if (u <= 0) return; const r = Math.round(11 * Math.min(1, u * 1.4)), { disco, pset } = R;
  disco(x - 9, y + 16, 2, K); disco(x - 9, y + 16, 1, hex('#f6f2e6')); disco(x - 5, y + 12, 3, K); disco(x - 5, y + 12, 2, hex('#f6f2e6'));
  disco(x, y, r + 1, K); disco(x, y, r, hex('#f6f2e6'));
  if (u > 0.5) { disco(x, y, 6, hex('#5a1a10')); disco(x, y, 5, hex('#c8462a')); disco(x - 1, y - 1, 3, hex('#e06a3a')); pset(x + 2, y + 1, hex('#8a2a1a')); pset(x + 1, y + 2, hex('#8a2a1a')); pset(x - 2, y + 2, hex('#8a2a1a')); pset(x - 3, y, hex('#8a2a1a'));
    for (let i = -2; i <= 1; i++) pset(x + i, y - 5, hex('#f6f2e6')); pset(x + 3, y - 3, hex('#f0a070')); }
};
// volutas de vapor que suben del papel caliente
const vaho = (x0, x1, y, t, u) => {
  if (u <= 0) return;
  for (let k = 0; k < 5; k++) { const x = Math.round(x0 + (x1 - x0) * k / 4), fase = (t * 0.9 + k * 0.37) % 1;
    for (let j = 0; j < 14; j++) { const yy = Math.round(y - fase * 10 - j), xx = Math.round(x + Math.sin(j * 0.5 + t * 3 + k) * 2); if (j / 14 < u) { R.pset(xx, yy, j % 3 ? hex('#ffffff') : hex('#d8d4cc')); R.pset(xx + 1, yy, hex('#a8a49c')); } } }
};

// 1 · la pradera de noche: el granjero sale con el farol y lo levanta al dirigible
const p1 = (t) => {
  T.aurora(R, t, { encuadre: 'pradera', camara: 'general', dirigible: 0.2 + 0.45 * tramo(t, 1.5, P2) });
  const u = tramo(t, 1.4, cielo + 0.2), gx = Math.round(lerp(70, 122, u)), alza = tramo(t, cielo + 0.3, cielo + 1.1);
  const r = R.actor(EL.granjeroAA, gx, 164, t, { dir: 1, anda: u > 0 && u < 1, sostiene: [gx + 14, Math.round(lerp(150, 120, alza))], sorpresa: t > cielo + 0.4 && t < P2 - 1.6, sonrisa: t > P2 - 1.6 });
  farol(r.mano[0], r.mano[1], t);
  T.auroraDelante(R, t, { encuadre: 'pradera', camara: 'general' });
};
// 2 · el mapa: las chinchetas de las cartas, de California al centro del país
const SITIOS = [[-121.5, 38.6, 0], [-122.3, 37.8, 0.15], [-119.8, 36.7, 0.3], [-118.2, 34.1, 0.42], [-116.5, 43.6, 0.62], [-111.9, 40.8, 0.78], [-105.0, 39.7, 1.0],
  [-97.3, 37.7, 1.18], [-96.0, 41.3, 1.3], [-94.6, 39.1, 1.42], [-93.6, 41.6, 1.55], [-97.5, 35.5, 1.66], [-90.2, 38.6, 1.78], [-87.6, 41.9, 1.9], [-96.8, 32.8, 2.0]];
const p2 = (t) => {
  const P = mapaHU(R, t, { zona: 'eeuu' });
  const t0 = california - 0.6, paso = (medio - california + 1.2) / 1.2;
  for (const [lon, lat, d] of SITIOS) { const [x, y] = P([lon, lat]).map(Math.round), tb = t0 + d * paso; chincheta(R, x, y, t, d < 0.5 ? hex('#d83a2a') : d < 1.2 ? hex('#e8a030') : hex('#3a6ac8'), { baja: tramo(t, tb, tb + 0.35), pulso: t > tb + 0.35 && t < tb + 1.4 }); }
  // el dirigible diminuto va delante de la ola de chinchetas
  const v = tramo(t, P2 + 0.4, P3 - 0.3), [dx, dy] = P([lerp(-124, -86, v), lerp(36.5, 40.5, v) + Math.sin(v * 9) * 0.8]);
  const sx = Math.round(dx), sy = Math.round(dy) - 14;
  for (let k = 0; k < 7; k++) { const yy = sy + 4 + k * 2; for (let i = -k; i <= k; i += 2) R.pset(sx + i, yy, hex('#f8e8a0')); }
  dirigibleMini(sx, sy, t);
};
// 3 · el porche: el granjero con el farol en alto; su mujer sale; el foco los baña
const p3 = (t) => {
  const barre = tramo(t, luz - 0.5, luz + 0.9);
  T.aurora(R, t, { encuadre: 'pradera', camara: 'cerca', dirigible: lerp(0.3, 0.86, tramo(t, P3, P4)), foco: barre > 0 && barre < 1 ? [Math.round(lerp(110, 260, barre)), 164] : undefined });
  const w = tramo(t, P3 + 0.6, airship - 0.3), wx = Math.round(lerp(74, 128, w)), wy = Math.round(lerp(151, 168, w));
  R.actor(EL.vecinaAuroraAA, wx, wy, t, { dir: 1, anda: w > 0 && w < 1, sorpresa: t > airship && t < luz, brazos: t > luz && t < luz + 0.9, sonrisa: t > luz + 1 });
  const alza = tramo(t, airship - 0.4, airship + 0.4), gx = 176;
  const r = R.actor(EL.granjeroAA, gx, 168, t, { dir: t < airship - 0.8 ? -1 : 1, sostiene: [t < airship - 0.8 ? gx : gx + 15, Math.round(lerp(144, 120, alza))], sorpresa: t > airship });
  farol(r.mano[0], r.mano[1], t);
  if (barre > 0.15 && barre < 0.85) for (let y = 120; y < 170; y += 2) for (let x = 100; x < 240; x += 2) if (Math.abs(x - lerp(110, 260, barre)) < 22 && (x + y) % 4 === 0) R.pset(x, y, hex('#fff6c8'));
  T.auroraDelante(R, t, { encuadre: 'pradera', camara: 'cerca' });
};
// 4 · la redacción de Dallas: el fardo de cartas, el telegrama, a la prensa
const EDITOR = { pal: { C: '#2a3a5a', c: '#1e2a44', J: '#5a2a2a', j: '#7a3a3a', H: '#6a6a6a', h: '#8a8a8a' } };
const p4 = (t) => {
  T.aurora(R, t, { encuadre: 'redaccion', camara: 'general' });
  // el chico de los recados entra con el fardo, lo deja en la mesa y se va
  const ent = tramo(t, P4 + 0.1, P4 + 1.6), sal = tramo(t, P4 + 2.4, abril + 0.3), nx = Math.round(sal > 0 ? lerp(92, -20, sal) : lerp(-18, 92, ent));
  const deja = t > P4 + 1.9;
  const rn = R.actor(EL.ninoKinder, nx, 160, t, { dir: sal > 0 ? -1 : 1, anda: (ent > 0 && ent < 1) || (sal > 0 && sal < 1), sostiene: deja ? undefined : true, sonrisa: deja });
  if (!deja) fardo(rn.mano[0], rn.mano[1] + 3); else fardo(100, 139);
  // el redactor lee las cartas, se ríe; luego arranca el telegrama y se lo lleva a la prensa
  const va = tramo(t, dallas - 0.2, P5 - 0.15), ex = Math.round(lerp(150, 186, va)), coge = t > abril + 0.5;
  const re = R.actor(EL.vecinoAuroraAA, ex, 160, t, { ...EDITOR, dir: t < abril ? -1 : t < dallas - 0.2 ? -1 : 1, anda: va > 0 && va < 1, sostiene: coge ? [t < dallas - 0.2 ? ex - 1 : ex + 16, 139] : [ex - 1, 141], sonrisa: t > vuelo - 0.3 && t < abril, habla: t > vuelo && t < abril && Math.sin(t * 9) > 0 });
  const [hx, hy] = re.mano; R.rect(hx - 3, hy - 6, hx + 3, hy, K); R.rect(hx - 2, hy - 5, hx + 2, hy - 1, coge ? hex('#f4f0e0') : hex('#e8dcc0'));
  if (coge) { R.rect(hx - 2, hy - 4, hx + 1, hy - 4, hex('#8a8a90')); R.rect(hx - 2, hy - 2, hx + 2, hy - 2, hex('#8a8a90')); }
  T.auroraDelante(R, t, { encuadre: 'redaccion', camara: 'general' });
};
// 5 · Aurora de día, el molino de cerca: Atom lee el periódico; pasa el vecino; GAG 6, la ráfaga
const p5 = (t) => {
  const rafaga = tramo(t, pequeno - 0.2, pequeno + 0.6) - tramo(t, P6 - 1.2, P6 - 0.3) * 0.6;
  T.aurora(R, t, { encuadre: 'pueblo', camara: 'cerca', viento: 0.35 + rafaga * 0.65 });
  const v = tramo(t, P5 + 0.3, auroraW + 0.6), vx = Math.round(lerp(-16, 52, v));
  R.actor(EL.vecinoAuroraAA, vx, 170, t, { dir: 1, anda: v > 0 && v < 1, dedo: t > auroraW + 0.3 && t < pequeno, sorpresa: t > pequeno + 0.6 });
  const vu = tramo(t, pequeno + 0.2, pequeno + 1.8), sin = vu > 0;
  const at = T.AT.atom(R, 122, 170, t, { s: 1.4, dir: sin ? 1 : -1, pose: !sin ? 'sostiene' : vu < 1 ? 'brazos' : 'senala', cara: !sin ? (t > auroraW && t < pequeno ? 'sonrisa' : 'normal') : vu < 1 ? 'sorpresa' : 'triste' });
  const [mx, my] = at.mano ?? [130, 150];
  T.c_periodico(R, sin ? 130 : mx + 4, my + 6, t, { escala: 0.62, vuela: vu });
  T.auroraDelante(R, t, { encuadre: 'pueblo', camara: 'cerca', viento: 0.35 + rafaga * 0.65 });
};
// 6 · la leyenda: el dirigible baja, choca contra el molino y estalla (de lejos, sin nadie)
const p6 = (t) => {
  const ch = Math.min(1, Math.max(0, (t - (P6 + 0.05)) / ((molino + 0.15 - (P6 + 0.05)) / 0.55)));
  T.aurora(R, t, { encuadre: 'pueblo', camara: 'general', choque: ch });
  T.auroraDelante(R, t, { encuadre: 'pueblo', camara: 'general', choque: ch });
};
// 7 · la herrería: Weems martillea; entra el vecino; «blacksmith», se vuelve; «Mars», señala arriba
const GOLPES = [0.25, 0.85, 1.45, 2.05, 2.65].map((d) => P7 + d);
const p7 = (t) => {
  T.aurora(R, t, { encuadre: 'herreria', camara: 'general', golpes: GOLPES, fuego: 0.8 });
  const v = tramo(t, P7 + 0.6, oficial + 0.9), vx = Math.round(lerp(330, 196, v));
  R.actor(EL.vecinoAuroraAA, vx, 168, t, { dir: -1, anda: v > 0 && v < 1, sonrisa: t > herrero && t < marte - 0.2, sorpresa: t > marte, habla: t > oficial + 1 && t < herrero && Math.sin(t * 8) > 0 });
  const golpeando = t < GOLPES[4] + 0.3, deja = t > herrero - 0.3;
  let fase = 0; for (const g of GOLPES) if (t > g - 0.6 && t <= g + 0.05) fase = Math.min(1, (t - (g - 0.6)) / 0.6);
  const hx = golpeando ? Math.round(lerp(138, 145, fase)) : 140, hy = golpeando ? Math.round(lerp(126, 142, fase * fase)) : 140;
  const r = R.actor(EL.herreroAA, 124, 166, t, { dir: 1, sostiene: deja ? undefined : [hx, hy], dedo: t > marte - 0.3, sonrisa: t > herrero, habla: t > herrero + 0.2 && t < marte + 1 && Math.sin(t * 9) > 0.2 });
  if (!deja) martillo(r.mano[0], r.mano[1], golpeando ? lerp(-1.9, -0.2, fase) : -0.5);
  else { R.rect(146, 145, 158, 147, hex('#5a5a66')); R.rect(143, 143, 147, 148, hex('#8a5a30')); }
  bocadillo(152, 108, tramo(t, marte - 0.1, marte + 0.4));
  T.auroraDelante(R, t, { encuadre: 'herreria', camara: 'general' });
};
// 8 · la mesa del desayuno: la mano de la madre deja el periódico, que humea; la niña salta y señala
const p8 = (t) => {
  T.aurora(R, t, { encuadre: 'cocina', camara: 'cerca', periodico: false });
  // el periódico llega deslizándose por el mantel desde la derecha (se lo pasan desde fuera de cuadro) y se para en «breakfast»
  const cae = tramo(t, P8 + 0.2, desayuno + 0.1), e = 1 - (1 - cae) * (1 - cae);
  T.c_periodico(R, Math.round(lerp(372, 178, e)), 158, t, { escala: 2.8, plano: 0.35, giro: (1 - e) * 0.18 });
  vaho(150, 206, 132, t, tramo(t, caliente - 0.4, caliente + 0.6));
  const salta = t > desayuno + 0.5 && t < desayuno + 1.4 ? Math.round(Math.abs(Math.sin((t - desayuno - 0.5) * 7)) * 5) : 0;
  R.actor(EL.ninaDelantal, 30, 176, t, { dir: 1, salto: salta, sonrisa: t > desayuno + 0.5, dedo: t > prensa - 0.2, sorpresa: t > caliente && t < prensa - 0.2 });
};
// 9 · el escritorio: la mano del autor escribe y dibuja el dirigible; la niña mira y se ríe
const p9 = (t) => {
  T.aurora(R, t, { encuadre: 'redaccion', camara: 'cerca', cartas: 0.55 });
  const lleva = tramo(t, invento + 0.5, P10 - 0.5), hx0 = 118, hy0 = 150;
  const ox = Math.round(lerp(0, 54, lleva)), oy = Math.round(lerp(0, 4, lleva));
  // la hoja: renglones que crecen (no son letras: rayas onduladas) y, en «made it all up», el dirigible
  const X0 = 90 + ox, Y0 = 136 + oy, esc = tramo(t, P9 + 0.2, invento - 0.4);
  R.rect(X0 - 1, Y0 - 1, X0 + 42, Y0 + 22, hex('#8a7a5a')); R.rect(X0, Y0, X0 + 41, Y0 + 21, hex('#f6f0dc')); R.rect(X0 + 1, Y0 + 20, X0 + 41, Y0 + 21, hex('#ddd2b4'));
  const n = esc * 7;
  for (let k = 0; k < 7; k++) { const largo = Math.max(0, Math.min(1, n - k)) * 34; for (let i = 0; i < largo; i++) if ((i + k) % 7 !== 6) R.pset(X0 + 4 + i, Y0 + 3 + k * 2 + (Math.sin(i * 1.3 + k) > 0.6 ? 1 : 0), hex('#2a2a4a')); }
  const dib = tramo(t, invento - 0.4, invento + 0.4);
  if (dib > 0) { const cx = X0 + 30, cy = Y0 + 12; for (let i = -6; i <= 6; i++) if ((i + 6) / 12 < dib) { R.pset(cx + i, cy - 2, hex('#2a2a4a')); R.pset(cx + i, cy + 2, hex('#2a2a4a')); }
    if (dib > 0.6) { R.pset(cx - 7, cy - 1, hex('#2a2a4a')); R.pset(cx - 7, cy + 1, hex('#2a2a4a')); R.pset(cx - 8, cy, hex('#2a2a4a')); R.pset(cx + 7, cy, hex('#2a2a4a')); R.pset(cx, cy + 4, hex('#2a2a4a')); R.pset(cx - 1, cy + 4, hex('#2a2a4a')); R.pset(cx + 1, cy + 4, hex('#2a2a4a')); }
    if (dib >= 1) for (let j = 0; j < 4; j++) { R.pset(cx - j, cy + 5 + j, hex('#d8a040')); R.pset(cx + j, cy + 5 + j, hex('#d8a040')); } }
  // la mano con la pluma: escribe renglón a renglón y luego se lleva la hoja al montón
  const k = Math.min(6, Math.floor(n)), fr = n - Math.floor(n), wx = esc < 1 ? X0 + 6 + Math.round(fr * 30) : dib < 1 ? X0 + 26 + Math.round(dib * 10) : X0 + 20, wy = esc < 1 ? Y0 + 4 + k * 2 : Y0 + 12;
  const hx = lleva > 0 ? X0 + 24 : wx + 9, hy = lleva > 0 ? Y0 + 12 : wy - 4 + Math.round(Math.sin(t * 22) * (esc < 1 || dib < 1 ? 1 : 0));
  if (lleva <= 0 || lleva < 1) { R.linea(hx - 9, hy + 4, hx - 2, hy - 3, hex('#3a2a20')); R.pset(hx - 9, hy + 4, hex('#101018')); for (let j = 0; j < 5; j++) R.pset(hx - 1 + j, hy - 4 - j, j % 2 ? hex('#e8e4dc') : hex('#ffffff')); }
  if (lleva < 1) T.brazo(R, Math.min(176, hx + 40), 192, hx, hy, '#6a4a3a', -1);
  const dx = 22;
  R.actor(EL.ninaDelantal, dx, 176, t, { dir: 1, salto: t > nina && t < nina + 0.5 ? 2 : 0, sorpresa: t > dijo - 0.3 && t < invento, sonrisa: t > invento, dedo: t > invento + 0.2 && t < invento + 1.6 });
  if (t > dijo - 0.2 && t < invento) R.icono('?', dx + 4, 132, hex('#fff6d8'));
};
// 10 · la cocina: la niña a la ventana, el tren que pasa sin parar; la madre se queda triste
const p10 = (t) => {
  // el tren del decorado da una vuelta cada 230/22 s: se desplaza el reloj del decorado para que pase por la ventana en «railroad»
  const per = 230 / 22, td = t + 1.6 - (tren % per);
  T.aurora(R, td, { encuadre: 'cocina', camara: 'general' });
  const w = tramo(t, P10 + 0.3, tren - 0.3), gx = Math.round(lerp(132, 204, w));
  R.actor(EL.ninaDelantal, gx, 162, t, { dir: 1, anda: w > 0 && w < 1, salto: t > tren && t < vacio ? 2 : 0, dedo: t > tren && t < tren + 1.2, brazos: t > tren + 1.2 && t < vacio - 0.4, sorpresa: t > tren - 0.2 && t < tren + 1.2, triste: t > vacio });
  // la madre recoge la taza de la mesa, se vuelve y va detrás de la niña; en «emptying out», triste
  const m = tramo(t, tren + 0.3, vacio - 0.5), mx = Math.round(lerp(104, 176, m)), coge = t < tren;
  const rm = R.actor(EL.vecinaAuroraAA, mx, 161, t, { dir: t < tren - 0.3 ? -1 : 1, anda: m > 0 && m < 1, sostiene: [t < tren - 0.3 ? mx - 1 : mx + 15, 146], sonrisa: t < tren - 0.6, triste: t > vacio - 0.4 });
  { const [qx, qy] = rm.mano; R.rect(qx - 3, qy - 4, qx + 2, qy, K); R.rect(qx - 2, qy - 3, qx + 1, qy - 1, hex('#f6f2e6')); R.pset(qx + 3, qy - 2, K); if (Math.sin(t * 5) > 0) R.pset(qx - 1, qy - 6, hex('#e8e4dc')); R.pset(qx, qy - 7, hex('#ffffff')); }
};
const efectos = [[a(0.06), 'motor'], [cielo + 0.4, 'guau'], [california - 0.4, 'toc'], [medio, 'toc'], [airship - 0.5, 'puerta'], [luz, 'flash'],
  [P4 + 1.9, 'papel'], [abril, 'tecleo'], [dallas + 0.3, 'maquina'], [pequeno, 'rafaga'], [pequeno + 0.4, 'papel'],
  [molino + 0.15, 'boom'], [GOLPES[0], 'toc'], [GOLPES[2], 'toc'], [GOLPES[4], 'toc'], [marte, 'pop'],
  [desayuno - 0.6, 'whoosh'], [P9 + 0.3, 'lapiz'], [invento + 0.2, 'palmada'], [tren, 'silbato']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10]], { cartela: '1897', efectos, año: 1897 });
''')
