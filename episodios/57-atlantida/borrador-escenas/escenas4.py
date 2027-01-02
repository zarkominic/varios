E = {}

E['af-mapa'] = ('El mapa del revés', '''// AF-MAPA (frases 12–14), cartela «1665». Once planos:
// 1. (2026) tres móviles sobre una mesa: una mano comparte el mapa de Kircher, que vuela de pantalla en pantalla y se
//    llena de corazones («makes the rounds online»);
// 2. (1665, «because in 1665») la galería de Kircher: Kircher entra con un libro y se pone a dibujar en el atril; un
//    novicio quita el polvo al globo; el cocodrilo se mece;
// 3. («who lived in Rome») el armario de curiosidades de cerca: la mano de Kircher deja la amonita («fossils»), los
//    clavos saltan a la piedra imán («magnets») y la máquina de engranajes arranca con su pajarito («machines»);
// 4. («published») la tienda del librero en Roma: el mapa nuevo se desenrolla en la pared; los clientes señalan
//    África («Africa») y América («America») y se asombran con la isla enorme («huge island»);
// 5. («And the strangest part») el mapa de muy cerca: la pluma de Kircher remata la rosa de los vientos con el norte
//    abajo («North at the bottom»); al lado, una brújula de verdad apunta arriba; «?» en «why»;
// 6. («And in the title») una plaza de Roma con su obelisco: Kircher copia los jeroglíficos, que se encienden
//    («Egyptians»); se vuelve al busto de Platón, donde se posa una paloma («Plato»); gira su hoja («So, to read it»);
// 7. («to turn it around») GAG 3: Atom gira el mapa en la mesa y se caen el tintero, el compás y la amonita; ya del
//    derecho, lo señala contento («secret map»);
// 8. (1679, «A few years later, in Sweden») Uppsala: Rudbeck llega con su ayudante, que trae el jalón, y señala el
//    túmulo grande («went further»);
// 9. («He spent half his life») el cuarto de Rudbeck: por la ventana pasan las estaciones, la vela se gasta, llegan
//    los cuatro tomos a la balda («four volumes»); en el mapa de Escandinavia salen los anillos de la Atlántida sobre
//    Uppsala («Atlantis») y Rudbeck da un saltito («own country»);
// 10. («with Uppsala») GAG 4: la cinta de medir de Rudbeck sube por el túmulo y no se acaba nunca; una coronita sobre
//    la catedral («capital»);
// 11. (1702, «until in 1702») de noche, desde la otra orilla: el incendio de Uppsala de lejos y sin gente, las campanas,
//    el humo; las hojas del último tomo vuelan ardiendo («the last volume»).''', r'''
const k = (f) => en('kircher', f), r = (f) => en('reves', f), u = (f) => en('rudbeck', f);
const P2 = k(0.1923), P3 = k(0.4178), P4 = k(0.6667), P5 = k(1), P6 = r(0.3048), P7 = r(0.6394), P8 = u(0), P9 = u(0.2032), P10 = u(0.4520), P11 = u(0.7086);
const K = T.C.k, BL = T.C.blanco, H = hex;
// ── utilidades: trama 4 × 4, rampa tramada, ruido, mezcla de colores, sombras, fondos fijos ──
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const bay = (x, y) => (B4[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
const rampa = (cols, v, x, y) => { const f = Math.max(0, Math.min(0.9999, v)) * (cols.length - 1), i = Math.floor(f); return (f - i) > bay(x, y) ? cols[i + 1] : cols[i]; };
const hs = (a, b, s = 1) => { const v = Math.sin(a * 127.1 + b * 311.7 + s * 74.7) * 43758.5453; return v - Math.floor(v); };
const mez = (a, b, f) => { const r1 = a & 255, g1 = (a >>> 8) & 255, b1 = (a >>> 16) & 255;
  return (0xff000000 | (Math.round(b1 + (((b >>> 16) & 255) - b1) * f) << 16) | (Math.round(g1 + (((b >>> 8) & 255) - g1) * f) << 8) | Math.round(r1 + ((b & 255) - r1) * f)) >>> 0; };
const tiñe = (x, y, c, f) => { if (x < 0 || x > 319 || y < 0 || y > 179) return; R.pset(x, y, mez(R.pget(x, y), c, f)); };
const sombra = (x, suelo, w = 11, f = 0.4) => { for (let i = 0; i < w; i++) { tiñe(x + 2 + i, suelo, K, f); if (i > 1 && i < w - 2) tiñe(x + 2 + i, suelo + 1, K, f * 0.6); } };
const fijos = {};
const fijo = (clave, pinta) => { if (!fijos[clave]) { const b = R.nuevo(), prev = R.usar(b); pinta(); R.usar(prev); fijos[clave] = b; } R.buf.set(fijos[clave]); };
const ri = Math.round;
// tablas de madera con vetas: cols = [junta, base, luz, sombra]; o.vert: tablas verticales; o.tabla: ancho
const madera = (x0, y0, x1, y1, cols, o = {}) => { const tb = o.tabla ?? 16, sem = o.sem ?? 1;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const a = o.vert ? x - x0 : y - y0, b = o.vert ? y : x, i = Math.floor(a / tb), d = a % tb;
    if (d === 0) { R.pset(x, y, cols[0]); continue; }
    const off = hs(i, sem) * 90, g = Math.sin((b + off) * 0.06 + Math.sin((b + off) * 0.017 + i * 2) * 2.6 + d * 0.8);
    let c = hs(i, sem + 3) > 0.6 ? mez(cols[1], cols[3], 0.18) : cols[1];
    if (g > 0.86) c = cols[3]; else if (g < -0.93 && ((x + y) & 1)) c = cols[2]; else if (d === 1) c = mez(c, cols[2], 0.35);
    const nx = ((b + off * 3) % 140) - 70; if (Math.abs(nx) < 3 && Math.abs(d - tb / 2) < 2) c = cols[3];
    R.pset(x, y, c); } };
// una nube de tres tonos (sombra, cuerpo, luz)
const nube = (x, y, w, c3) => { x = ri(x); const n = Math.max(3, ri(w / 8));
  for (let i = 0; i < n; i++) { const cx = x + 4 + i * (w - 8) / Math.max(1, n - 1), rr = 4 + ((i * 7 + w) % 3) + (i > 0 && i < n - 1 ? 2 : 0); R.disco(cx, y + 1, rr, c3[0]); }
  for (let i = 0; i < n; i++) { const cx = x + 4 + i * (w - 8) / Math.max(1, n - 1), rr = 3 + ((i * 7 + w) % 3) + (i > 0 && i < n - 1 ? 2 : 0); R.disco(cx - 1, y, rr, c3[1]); R.disco(cx - 2, y - 1, Math.max(1, rr - 2), c3[2]); }
  R.rect(x + 2, y + 4, x + w - 2, y + 5, c3[0]); };
const libroLomo = (x, y0, y1, w, c) => { R.rect(x, y0, x + w - 1, y1, K); R.rect(x + 1, y0 + 1, x + w - 2, y1 - 1, c); R.rect(x + 1, y0 + 1, x + 1, y1 - 1, mez(c, BL, 0.3));
  R.rect(x + 1, y0 + 3, x + w - 2, y0 + 3, H('#d8b040')); R.rect(x + 1, y1 - 3, x + w - 2, y1 - 3, H('#d8b040')); if (y1 - y0 > 14) R.pset(x + (w >> 1), (y0 + y1) >> 1, H('#d8b040')); };

// ═══ 1 · LOS MÓVILES (2026): el mapa da la vuelta a internet ═══
const tToca = k(0.0605) - 0.6, tVuela1 = tToca + 0.35, tLlega1 = k(0.0605) + 0.15, tVuela2 = k(0.1435) - 0.45, tLlega2 = k(0.1435) + 0.05;
const fondoMesa = () => {
  madera(0, 0, 319, 179, [H('#6a4226'), H('#b07a48'), H('#d0a070'), H('#8a5a34')], { tabla: 22, sem: 4 });
  // la luz de la ventana en diagonal sobre la mesa (tramada)
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const d = (x - y * 0.8) - 120; if (d > 0 && d < 70 && bay(x, y) < 0.35 * Math.sin(d / 70 * Math.PI)) tiñe(x, y, H('#fff0c8'), 0.18); }
  // la libreta de espiral abierta, con un garabato de anillos y un «?»
  R.rect(6, 128, 74, 179, K); R.rect(7, 129, 73, 179, H('#f4f0e4')); R.rect(40, 129, 41, 179, H('#c8c0b0'));
  for (let y = 136; y < 180; y += 5) { R.linea(9, y, 38, y, H('#b8c8e0')); R.linea(43, y, 71, y, H('#b8c8e0')); }
  for (let y = 131; y < 180; y += 4) { R.pset(40, y, K); R.pset(41, y, H('#8a8a94')); }
  for (const rr of [9, 6, 3]) R.anillo(24, 152, rr, H('#3a5a9a')); R.disco(24, 152, 1, H('#3a5a9a'));
  R.icono('?', 54, 144, H('#3a5a9a'), H('#f4f0e4'), 2);
  // el lápiz sobre la libreta
  R.linea(30, 176, 70, 160, K); R.linea(30, 175, 70, 159, H('#e8b830')); R.linea(31, 177, 70, 161, H('#b88a20')); R.rect(70, 158, 73, 160, H('#e88a8a')); R.pset(29, 176, H('#3a3a3a'));
  // la taza de café vista desde arriba (con su sombra), y el posavasos de corcho
  { const mx = 298, my = 150; R.disco(mx, my, 18, H('#b89060')); for (let a = 0; a < 6.28; a += 0.5) R.pset(ri(mx + Math.cos(a) * 14), ri(my + Math.sin(a) * 14), H('#9a7448'));
  R.disco(mx + 3, my + 3, 14, mez(H('#b89060'), K, 0.4)); R.disco(mx, my, 14, K); R.disco(mx, my, 13, H('#f0ece4')); R.disco(mx, my, 10, H('#d8d4cc'));
  R.disco(mx, my, 9, H('#4a2a14')); R.disco(mx - 2, my - 2, 5, H('#6a4024')); R.anillo(mx, my, 8, H('#c89a6a')); R.pset(mx - 4, my - 4, H('#e8c8a0'));
  R.rect(mx - 22, my - 4, mx - 14, my + 4, K); R.rect(mx - 21, my - 3, mx - 15, my + 3, H('#f0ece4')); R.rect(mx - 20, my - 2, mx - 16, my + 2, mez(H('#b07a48'), K, 0.2)); }
  // el estuche de los auriculares, las llaves con su llavero y una nota amarilla con un dibujo de isla
  R.rect(214, 18, 236, 34, K); R.rect(215, 19, 235, 33, H('#f4f4f0')); R.rect(215, 25, 235, 25, H('#c8c8c4')); R.pset(225, 28, H('#8ac8a0')); R.rect(216, 20, 234, 20, BL);
  R.anillo(196, 28, 5, H('#c8ccd4')); R.rect(200, 30, 212, 32, K); R.rect(201, 31, 211, 31, H('#d8dce4')); R.rect(190, 30, 198, 34, K); R.rect(191, 31, 197, 33, H('#c8a040')); R.rect(186, 20, 192, 25, K); R.rect(187, 21, 191, 24, H('#d84a4a'));
  R.rect(100, 152, 124, 176, mez(H('#e8c840'), K, 0.3)); R.rect(98, 150, 122, 174, H('#f8e070')); R.rect(98, 150, 122, 152, H('#e8c840'));
  R.poligono([[104, 166], [108, 158], [116, 157], [119, 164], [112, 170]], H('#3a8a5a')); for (let x = 101; x < 121; x += 3) R.pset(x, 171, H('#3a6ac8'));
  // la maceta con hojas, que asoma por la izquierda
  for (const [cx, cy, a] of [[6, 40, 0.3], [16, 30, 1.2], [2, 58, -0.4], [20, 50, 0.8]]) { R.poligono([[cx, cy], [cx + Math.cos(a) * 18, cy + Math.sin(a) * 9], [cx + Math.cos(a + 0.3) * 8, cy + Math.sin(a + 0.3) * 12]], H('#2a6a3a')); R.linea(cx, cy, ri(cx + Math.cos(a) * 16), ri(cy + Math.sin(a) * 8), H('#5aa05a')); }
};
const movil = (x0, y0, w, h, t, o = {}) => {
  const x1 = x0 + w, y1 = y0 + h, v = o.vibra ? ri(Math.sin(t * 60)) : 0; x0 += v; const X1 = x1 + v;
  for (let y = y0 + 3; y <= y1 + 4; y++) for (let x = x0 + 4; x <= X1 + 4; x++) if (x > X1 || y > y1) tiñe(x, y, K, 0.35);   // la sombra en la mesa
  R.rect(x0 + 1, y0, X1 - 1, y1, K); R.rect(x0, y0 + 1, X1, y1 - 1, K);
  R.rect(x0 + 1, y0 + 1, X1 - 1, y1 - 1, H('#3a3e48')); R.rect(x0 + 1, y0 + 1, X1 - 1, y0 + 1, H('#6a7080'));
  const sx0 = x0 + 3, sy0 = y0 + 6, sx1 = X1 - 3, sy1 = y1 - 6;
  for (let y = sy0; y <= sy1; y++) for (let x = sx0; x <= sx1; x++) R.pset(x, y, rampa([H('#1a2a4a'), H('#24345a'), H('#2e4068')], (y - sy0) / (sy1 - sy0), x, y));
  R.rect(((sx0 + sx1) >> 1) - 4, y0 + 2, ((sx0 + sx1) >> 1) + 4, y0 + 3, H('#14161c'));   // la isla de la cámara
  // la barra de estado: cobertura, wifi y batería (dibujos, sin cifras)
  for (let i = 0; i < 3; i++) R.rect(sx0 + 1 + i * 2, sy0 + 4 - i, sx0 + 1 + i * 2, sy0 + 4, H('#c8d4e8')); R.rect(sx1 - 6, sy0 + 2, sx1 - 1, sy0 + 4, H('#c8d4e8')); R.rect(sx1 - 5, sy0 + 3, sx1 - 3, sy0 + 3, H('#5ac85a'));
  // la tarjeta: avatar, el mapa, y la fila de iconos (corazón, bocadillo, compartir)
  const cy0 = sy0 + 8, cy1 = sy1 - 4; R.rect(sx0 + 2, cy0, sx1 - 2, cy1, H('#e8eef6')); R.rect(sx0 + 2, cy0, sx1 - 2, cy0, BL);
  R.disco(sx0 + 7, cy0 + 5, 3, o.avatar ?? H('#e8784a')); R.disco(sx0 + 7, cy0 + 4, 1, H('#f8d0b0'));
  for (let i = 0; i < 3; i++) R.disco(sx0 + 16 + i * 5, cy0 + 5, 1, H('#a8b4c8'));
  const mw = sx1 - sx0 - 8, mh = ri(mw * 0.58), mcx = (sx0 + sx1) >> 1, mcy = cy0 + 12 + (mh >> 1);
  if (o.mapa > 0) { const e = o.mapa; R.recorte([sx0 + 2, cy0 + 10, sx1 - 2, cy0 + 12 + mh + 1]); T.c_mapaKircher(R, mcx, mcy, t, { ancho: mw, alto: mh, esc: 0.4 + 0.6 * e }); R.recorte(null); }
  else { for (let y = cy0 + 12; y < cy0 + 12 + mh; y++) for (let x = sx0 + 4; x <= sx1 - 4; x++) R.pset(x, y, ((x + y + ri(t * 20)) & 7) ? H('#d0d8e4') : H('#c0c8d8')); }
  const iy = cy0 + 16 + mh; R.icono('corazon', sx0 + 4, iy, o.megusta ? H('#e83a5a') : H('#9aa4b8'), H('#c8d0dc'));
  R.rect(sx0 + 15, iy, sx0 + 21, iy + 4, H('#9aa4b8')); R.pset(sx0 + 16, iy + 5, H('#9aa4b8'));
  const shx = sx0 + 26; R.linea(shx, iy + 5, shx + 5, iy, o.comparte ? H('#3a8ae8') : H('#9aa4b8')); R.linea(shx + 2, iy, shx + 5, iy, o.comparte ? H('#3a8ae8') : H('#9aa4b8')); R.linea(shx + 5, iy, shx + 5, iy + 3, o.comparte ? H('#3a8ae8') : H('#9aa4b8'));
  for (let y = iy + 9; y < cy1 - 1; y += 4) for (let x = sx0 + 4; x < sx1 - 4; x += 1) if (((x * 3 + y) % 11) < 8) R.pset(x, y, H('#d8dee8'));   // más tarjetas debajo (sin letras: bloques)
  // el reflejo que cruza el cristal
  { const g = ((t * 30 + x0) % 160) - 40; for (let i = 0; i < 3; i++) for (let y = sy0; y <= sy1; y++) { const x = ri(sx0 + g + i + (y - sy0) * 0.4); if (x >= sx0 && x <= sx1) tiñe(x, y, BL, 0.18); } }
  if (o.vibra) for (const s of [-1, 1]) for (let j = 0; j < 3; j++) { const xx = s < 0 ? x0 - 3 - j * 2 : X1 + 3 + j * 2; R.linea(xx, y0 + 20 + j * 3, xx, y0 + 26 + j * 3, H('#f8e8a0')); }
  return { corazon: [sx0 + 7, iy + 2], comparte: [shx + 3, iy + 2], mapa: [mcx, mcy], w: mw, h: mh };
};
const corazones = (x, y, t, t0, n = 5) => { for (let i = 0; i < n; i++) { const a = t - t0 - i * 0.16; if (a < 0 || a > 1.4) continue; const yy = ri(y - a * 34), xx = ri(x + Math.sin(a * 6 + i) * 5 + (i - 2) * 3); R.icono('corazon', xx, yy, a > 1.1 ? H('#f8a0b0') : H('#e83a5a'), H('#7a1a2a')); } };
const p1 = (t) => {
  fijo('mesaMov', fondoMesa);
  // el vapor del café
  for (let i = 0; i < 14; i++) { const a = ((t * 0.5 + i / 14) % 1), x = ri(298 + Math.sin(a * 7 + i) * 4 - a * 6), y = ri(144 - a * 40); if (y > 48 || x < 276) tiñe(x, y, BL, 0.4 * (1 - a)); }
  const A = movil(20, 48, 62, 112, t, { mapa: 1, megusta: true, comparte: t > tToca && t < tToca + 0.5, avatar: H('#5a9ae8') });
  const llega1 = t > tLlega1, llega2 = t > tLlega2;
  const B = movil(126, 30, 66, 120, t, { mapa: llega1 ? Math.min(1, (t - tLlega1) / 0.25) : 0, megusta: t > tLlega1 + 0.5, vibra: t > tLlega1 && t < tLlega1 + 0.45 });
  const Cm = movil(214, 58, 54, 100, t, { mapa: llega2 ? Math.min(1, (t - tLlega2) / 0.25) : 0, megusta: t > tLlega2 + 0.4, vibra: t > tLlega2 && t < tLlega2 + 0.45, avatar: H('#8ac85a') });
  if (llega1) corazones(B.corazon[0], B.corazon[1], t, tLlega1 + 0.45, 6);
  if (llega2) corazones(Cm.corazon[0], Cm.corazon[1], t, tLlega2 + 0.35, 5);
  // el mapa que vuela de un móvil a otro (girando un poco), con su estela de chispas
  for (const [t0, t1, de, a] of [[tVuela1, tLlega1, A.mapa, B.mapa], [tVuela2, tLlega2, B.mapa, Cm.mapa]]) { const v = tramo(t, t0, t1); if (v <= 0 || v >= 1) continue;
    const e = v * v * (3 - 2 * v), x = lerp(de[0], a[0], e), y = lerp(de[1], a[1], e) - Math.sin(v * Math.PI) * 34;
    for (let j = 1; j < 6; j++) { const w = Math.max(0, e - j * 0.05), xs = lerp(de[0], a[0], w), ys = lerp(de[1], a[1], w) - Math.sin(Math.max(0, v - j * 0.05) * Math.PI) * 34; R.pset(ri(xs), ri(ys), j % 2 ? H('#fff0a0') : BL); }
    T.c_mapaKircher(R, ri(x), ri(y), t, { ancho: 40, alto: 24, gira: 0.08 * Math.sin(v * 6) + 0.04, esc: 0.8 + 0.3 * Math.sin(v * Math.PI) }); }
  // la mano que toca «compartir» en el primer móvil, y la que sujeta el tercero con el pulgar que desliza
  { const v = tramo(t, tToca - 0.9, tToca), w = tramo(t, tToca + 0.25, tToca + 1.0), s = v - w; if (s > 0) { const [cx, cy] = A.comparte, wx = lerp(-30, cx - 13, s), wy = lerp(200, cy + 3, s); T.brazo(R, wx - 40, wy + 60, wx, wy, '#c8603a', 1, { codo: [wx - 34, wy + 22] }); } }
  { const v = tramo(t, tLlega2 - 1.2, tLlega2 - 0.3), sw = Math.sin(Math.max(0, t - tLlega2) * 5) * 3; if (v > 0) { const wx = lerp(340, 276, v), wy = lerp(190, 152 + sw, v); T.brazo(R, wx + 30, wy + 50, wx, wy, '#3a5a8a', -1, { codo: [wx + 30, wy + 20] }); } }
};

// ═══ 2 · LA GALERÍA DE KIRCHER (1665) ═══
const llegaK = k(0.3592);
const p2 = (t) => {
  const g = T.kircher(R, t);
  const v = tramo(t, P2 + 0.2, llegaK), x = ri(lerp(50, 92, v)), anda = v > 0 && v < 1, dibuja = t > llegaK + 0.25;
  sombra(x, 156); const a = R.actor(EL.kircherAF, x, 156, t, { dir: 1, anda, sostiene: dibuja ? [112 + ri(Math.sin(t * 5) * 2), 130 + ri(Math.cos(t * 7))] : true, habla: t > llegaK && t < llegaK + 0.8 });
  const [mx, my] = a.mano;
  if (dibuja) { R.linea(mx, my, mx + 4, my - 6, H('#f0ece0')); R.linea(mx + 1, my - 1, mx + 5, my - 7, H('#c8c0b0')); R.pset(mx - 1, my + 1, K); }   // la pluma
  else { R.rect(mx - 4, my - 3, mx + 4, my + 3, K); R.rect(mx - 3, my - 2, mx + 3, my + 2, H('#7a2a1a')); R.rect(mx + 2, my - 2, mx + 3, my + 2, H('#f0e8d0')); R.pset(mx - 1, my, H('#d8b040')); }   // el libro bajo el brazo
  // el novicio que quita el polvo al globo terráqueo (el plumero va y viene; al final se vuelve hacia Kircher)
  const nv = t > P3 - 1.3; sombra(252, 164); const b = R.actor(EL.monje, 252, 164, t, { dir: -1, sostiene: nv ? false : [244 + ri(Math.sin(t * 6) * 4), 128 + ri(Math.cos(t * 6) * 2)], sonrisa: nv, dedo: nv });
  if (!nv) { const [px, py] = b.mano; R.linea(px, py, px - 3, py - 6, H('#7a5a3a')); for (let i = 0; i < 6; i++) R.pset(px - 3 + ((i * 5) % 5) - 2, py - 7 - (i >> 1), i % 2 ? H('#f0e8d8') : H('#c8b8a0')); }
  // el polvo que levanta el plumero
  for (let i = 0; i < 8; i++) { const a2 = ((t * 0.8 + i / 8) % 1), xx = ri(244 + Math.sin(i * 3 + t) * 8 - a2 * 6), yy = ri(124 - a2 * 18); if (!nv) tiñe(xx, yy, H('#f8f0d8'), 0.5 * (1 - a2)); }
  T.kircherDelante(R, t);
};

// ═══ 3 · EL ARMARIO DE CURIOSIDADES DE CERCA ═══
const tFosil = k(0.5115), tIman = k(0.5701), tMaq = k(0.6130);
const fondoArmario = () => {
  madera(0, 0, 319, 179, [H('#1e120a'), H('#3e2614'), H('#5a3a20'), H('#2e1c0e')], { vert: true, tabla: 20, sem: 7 });
  // la cornisa de arriba (tranquila bajo la barra del año) y las dos pilastras talladas
  R.rect(0, 0, 319, 10, H('#4a2e18')); R.rect(0, 8, 319, 10, H('#6a4428')); R.rect(0, 11, 319, 12, K); for (let x = 2; x < 320; x += 6) R.rect(x, 9, x + 2, 10, H('#2e1c0e'));
  for (const x0 of [0, 304]) { madera(x0, 13, x0 + 15, 179, [H('#3a2412'), H('#7a5030'), H('#a07048'), H('#5a3a20')], { vert: true, tabla: 8, sem: x0 });
    R.rect(x0 + (x0 ? 0 : 15), 13, x0 + (x0 ? 0 : 15), 179, K); for (let y = 30; y < 180; y += 40) { R.rect(x0 + 3, y, x0 + 12, y + 3, H('#c8a040')); R.rect(x0 + 4, y + 1, x0 + 11, y + 2, H('#e8c870')); } }
  // las baldas, con su canto claro y la sombra que dejan debajo
  for (const y of [62, 118, 172]) { R.rect(16, y, 303, y + 5, H('#6a4428')); R.rect(16, y, 303, y, H('#a07048')); R.rect(16, y + 5, 303, y + 5, K); for (let x = 16; x < 304; x++) if (bay(x, y) < 0.6) { tiñe(x, y + 6, K, 0.4); tiñe(x, y + 7, K, 0.25); } }
  // balda de arriba: libros, la losa con el pez fósil, el coral rojo y un tarro alto
  for (let i = 0; i < 6; i++) libroLomo(66 + i * 7, 30 + (i % 3) * 3, 61, 7, [H('#7a2a1a'), H('#2a4a6a'), H('#5a6a2a'), H('#6a3a5a'), H('#8a5a2a'), H('#3a3a5a')][i]);
  R.rect(112, 52, 132, 61, K); R.rect(113, 53, 131, 61, H('#7a4a2a')); R.rect(113, 53, 131, 54, H('#a07048')); R.rect(121, 56, 123, 58, H('#c8a040'));
  R.poligono([[56, 61], [57, 56], [62, 56], [63, 61]], H('#5a3a20'));
  R.rect(150, 34, 204, 61, K); R.rect(151, 35, 203, 61, H('#c8b898')); for (let i = 0; i < 40; i++) R.pset(152 + ri(hs(i, 1) * 50), 36 + ri(hs(i, 2) * 24), H('#a89878'));
  { const cx = 176, cy = 48; R.linea(cx - 18, cy, cx + 14, cy, H('#6a5a48')); for (let i = -14; i <= 10; i += 3) { R.linea(cx + i, cy - 6 + Math.abs(i) * 0.15, cx + i, cy + 6 - Math.abs(i) * 0.15, H('#7a6a54')); } R.poligono([[cx + 14, cy], [cx + 20, cy - 6], [cx + 20, cy + 6]], H('#7a6a54')); R.disco(cx - 15, cy - 1, 2, H('#4a3a2a')); }
  for (let i = 0; i < 7; i++) { const a = -1.9 + i * 0.32; R.linea(230, 61, ri(230 + Math.cos(a) * 16), ri(61 + Math.sin(a) * 18), H('#c83a2a')); R.pset(ri(230 + Math.cos(a) * 16), ri(61 + Math.sin(a) * 18), H('#f87a5a')); }
  R.rect(226, 59, 236, 61, H('#5a3a20'));
  R.rect(252, 40, 268, 61, K); R.rect(253, 41, 267, 61, H('#a8c8b8')); R.rect(252, 38, 268, 41, H('#8a6a3a')); R.rect(255, 44, 255, 58, H('#e0f0e8'));
  for (let y = 46; y < 60; y++) for (let x = 254; x < 267; x++) if (((x * 7 + y * 3) % 13) < 2) R.pset(x, y, H('#c8a058'));   // hierbas en alcohol
  // balda del medio: la piedra imán en su soporte, la cajita de brújula, el pez en el tarro y el colmillo de narval
  R.rect(80, 108, 104, 117, K); R.rect(81, 109, 103, 117, H('#c8a040')); R.rect(81, 109, 103, 110, H('#f0d080')); R.rect(90, 98, 94, 108, H('#8a6a2a'));
  R.poligono([[78, 96], [84, 82], [100, 80], [108, 90], [104, 100], [86, 102]], K); R.poligono([[80, 95], [85, 84], [99, 82], [106, 90], [102, 98], [87, 100]], H('#3a3a42'));
  for (const [x, y] of [[88, 86], [96, 88], [92, 94], [100, 92]]) { R.pset(x, y, H('#6a6a78')); R.pset(x + 1, y, H('#8a8a98')); }
  R.rect(130, 104, 150, 117, K); R.rect(131, 105, 149, 117, H('#7a4a2a')); R.disco(140, 110, 5, H('#e8dcc0')); R.linea(140, 106, 140, 114, H('#c83a2a'));
  R.rect(178, 78, 204, 117, K); R.rect(179, 80, 203, 117, H('#7ab0a0')); R.rect(178, 76, 204, 79, H('#8a6a3a')); R.rect(181, 82, 182, 114, H('#c8e8e0'));
  R.poligono([[184, 98], [192, 93], [198, 97], [194, 102], [186, 101]], H('#c89a4a')); R.poligono([[184, 98], [180, 94], [180, 102]], H('#a87a3a')); R.pset(195, 96, K);
  for (let i = 0; i < 70; i++) { const x = 214 + i, y = ri(114 - i * 0.12); R.pset(x, y, H('#f0e8d8')); R.pset(x, y + 1, (i % 5) < 2 ? H('#c8bca8') : H('#e8e0cc')); R.pset(x, y + 2, H('#a89c88')); }
  // balda de abajo: el caparazón de tortuga, la máquina (bastidor) y un reloj de arena
  R.poligono([[22, 171], [28, 152], [48, 146], [66, 152], [72, 171]], K); R.poligono([[24, 170], [29, 154], [48, 148], [65, 154], [70, 170]], H('#7a5a2a'));
  for (const [x, y] of [[36, 160], [48, 156], [60, 160], [42, 166], [54, 166]]) { R.disco(x, y, 3, H('#5a3a1a')); R.pset(x - 1, y - 1, H('#a07a3a')); }
  R.rect(112, 128, 116, 171, K); R.rect(113, 129, 115, 171, H('#8a6a3a')); R.rect(218, 128, 222, 171, K); R.rect(219, 129, 221, 171, H('#8a6a3a')); R.rect(112, 126, 222, 129, K); R.rect(113, 127, 221, 128, H('#a07a48'));
  R.rect(250, 140, 268, 171, K); R.rect(251, 141, 267, 143, H('#8a6a3a')); R.rect(251, 168, 267, 170, H('#8a6a3a'));
  R.poligono([[253, 144], [265, 144], [259, 156]], H('#c8e0e8')); R.poligono([[259, 156], [253, 167], [265, 167]], H('#c8e0e8')); R.poligono([[256, 162], [262, 162], [264, 167], [254, 167]], H('#e8c890'));
  R.rect(278, 150, 300, 171, K); R.rect(279, 151, 299, 171, H('#4a5a3a')); libroLomo(281, 126, 149, 8, H('#6a2a2a')); libroLomo(289, 132, 149, 8, H('#2a3a5a'));
};
const engranaje = (cx, cy, r, a, c, cs) => { R.disco(cx, cy, r + 1, K); for (let i = 0; i < 10; i++) { const b = a + i * 0.628, x = ri(cx + Math.cos(b) * (r + 2)), y = ri(cy + Math.sin(b) * (r + 2)); R.rect(x - 1, y - 1, x + 1, y + 1, K); R.pset(x, y, c); }
  R.disco(cx, cy, r, c); R.disco(cx - 1, cy - 1, r - 2, mez(c, BL, 0.25)); R.disco(cx, cy, r - 3, cs); for (let i = 0; i < 4; i++) { const b = a + i * 1.571; R.linea(cx, cy, ri(cx + Math.cos(b) * (r - 3)), ri(cy + Math.sin(b) * (r - 3)), c); } R.disco(cx, cy, 2, K); };
const p3 = (t) => {
  fijo('armario', fondoArmario);
  // la vela del aplique, con su halo en la madera
  { const f = 0.5 + 0.5 * Math.sin(t * 11) * Math.sin(t * 4.3); R.halo(18, 84, 22, [H('#4a2e18'), H('#6a4428'), H('#8a5a30')], 0.6 + f * 0.15); R.rect(15, 92, 21, 94, H('#c8a040')); R.rect(17, 86, 19, 91, H('#f0ece0')); R.disco(18, 83, 2, H('#ffd070')); R.pset(18, 81 - ri(f), H('#fff0c0')); }
  // la amonita: llega en la mano y se queda en la balda; luego se mece un poco
  const v = tramo(t, P3 + 0.25, tFosil - 0.1), w = tramo(t, tFosil + 0.15, tFosil + 0.95), puesta = t > tFosil;
  const ax = puesta ? 42 : lerp(-20, 42, v * (2 - v)), ay = puesta ? 50 : lerp(80, 50, v);
  if (v > 0) { const bal = puesta ? Math.sin((t - tFosil) * 9) * Math.exp(-(t - tFosil) * 3) : 0;
    R.disco(ri(ax), ri(ay), 12, K); R.disco(ri(ax), ri(ay), 11, H('#b89a6a')); for (let a = 0; a < 18; a += 0.2) { const rr = 10 * Math.exp(-a * 0.13); R.pset(ri(ax + Math.cos(a + bal) * rr), ri(ay + Math.sin(a + bal) * rr), H('#7a5a3a')); if (a % 1 < 0.2) R.pset(ri(ax + Math.cos(a + bal) * rr * 0.9), ri(ay + Math.sin(a + bal) * rr * 0.9), H('#e8d0a0')); }
    if (puesta) for (let x = ri(ax) - 10; x <= ri(ax) + 12; x++) tiñe(x, 62, K, 0.3);
    if (t > tFosil && t < tFosil + 0.5) for (const [dx, dy] of [[-15, -10], [15, -12], [-14, 8], [16, 6]]) R.pset(ri(ax) + dx, ri(ay) + dy, H('#fff0a0')); }
  if (v > 0 && w < 1) { const s = puesta ? 1 - w : 1, wx = lerp(-34, ax - 15, s), wy = lerp(70, ay + 5, s); T.brazo(R, wx - 40, wy + 18, wx, wy, '#1c1c24', 1); }
  // los clavos sueltos que saltan a la piedra imán, y la cadena que cuelga y oscila
  const im = tramo(t, tIman - 0.1, tIman + 0.35);
  for (let i = 0; i < 5; i++) { const x0 = 112 + i * 5, y0 = 115, x1 = 92 + (i - 2) * 4, y1 = 103 + (i % 2), e = Math.max(0, Math.min(1, im * 1.3 - i * 0.07)), x = lerp(x0, x1, e), y = lerp(y0, y1, e) - Math.sin(e * Math.PI) * 8;
    const ang = e < 1 ? i * 0.9 + e * 6 : Math.PI / 2; R.linea(ri(x - Math.cos(ang) * 3), ri(y - Math.sin(ang) * 3), ri(x + Math.cos(ang) * 3), ri(y + Math.sin(ang) * 3), H('#8a8a98')); R.pset(ri(x - Math.cos(ang) * 3), ri(y - Math.sin(ang) * 3), H('#c8c8d4')); }
  { const a = Math.sin(t * 2.4) * (0.15 + 0.3 * (im > 0 && im < 1 ? 1 : 0)); let x = 104, y = 98; for (let i = 0; i < 4; i++) { const nx = ri(104 + Math.sin(a) * 3 * (i + 1)), ny = 100 + i * 3; R.linea(nx - 1, ny, nx + 1, ny, H('#6a6a78')); R.pset(nx, ny + 1, H('#a8a8b8')); } }
  if (t > tIman && t < tIman + 0.6) for (let i = 0; i < 6; i++) { const a = i * 1.05 + t * 9; R.pset(ri(92 + Math.cos(a) * 16), ri(92 + Math.sin(a) * 12), H('#a8d8ff')); }
  // la máquina: tres engranajes que arrancan, la manivela y el pajarito de latón que sale y bate las alas
  const m = Math.max(0, t - tMaq), gira = m * m * 1.5 / (1 + m) * 3;
  engranaje(140, 150, 13, gira, H('#c8a040'), H('#8a6a2a')); engranaje(168, 140, 9, -gira * 1.45 + 0.3, H('#b8904a'), H('#7a5a2a')); engranaje(194, 152, 11, gira * 1.2, H('#d8b050'), H('#8a6a2a'));
  { const b = gira * 1.2, mx = ri(194 + Math.cos(b) * 9), my = ri(152 + Math.sin(b) * 9); R.linea(194, 152, mx, my, K); R.rect(mx - 1, my - 1, mx + 1, my + 1, H('#7a2a1a')); }
  { const pe = Math.sin(t * 3 + 1) * (m > 0 ? 0.5 : 0.08), px = ri(126 + Math.sin(pe) * 18), py = ri(130 + Math.cos(pe) * 18); R.linea(126, 130, px, py, H('#8a6a2a')); R.disco(px, py, 3, K); R.disco(px, py, 2, H('#e8c870')); }
  { const sube = tramo(t, tMaq + 0.1, tMaq + 0.5), by = ri(126 - sube * 14), ala = Math.floor(t * 10) % 2; R.rect(160, 120, 176, 126, K); R.rect(161, 121, 175, 125, H('#6a4428'));
    if (sube > 0) { R.linea(168, by + 6, 168, 126, H('#c8a040')); R.disco(168, by, 4, K); R.disco(168, by, 3, H('#e8c050')); R.disco(171, by - 3, 2, K); R.disco(171, by - 3, 1, H('#e8c050')); R.pset(174, by - 3, H('#c84a2a')); R.pset(172, by - 4, K);
      if (m > 0.2) { R.linea(166, by - 1, 160, by - 5 + ala * 6, H('#f0d880')); R.linea(166, by, 161, by - 4 + ala * 6, H('#c8a040')); } } }
  // las burbujas del tarro del pez, el reflejo del cristal del tarro y una araña que baja de la balda
  for (let i = 0; i < 4; i++) { const a = ((t * 0.6 + i * 0.27) % 1); R.pset(196 - i * 3, ri(114 - a * 30), H('#e0f8f0')); }
  { const ya = 63 + ri((Math.sin(t * 0.8) * 0.5 + 0.5) * 14); R.linea(240, 63, 240, ya, H('#8a8a8a')); R.rect(239, ya, 241, ya + 1, K); R.pset(238, ya + (Math.floor(t * 6) % 2), K); R.pset(242, ya + 1 - (Math.floor(t * 6) % 2), K); }
  T.motas(R, t, 20, 120, 64, 116, 10, H('#d8b880'));
};

// ═══ 4 · LA TIENDA DEL LIBRERO (el mapa se publica) ═══
const MX = 162, MY = 68, MW = 132, MH = 74, tAfr = k(0.8346), tAme = k(0.8835), tIsla = k(0.9479);
const fondoLibreria = () => {
  for (let y = 0; y < 122; y++) for (let x = 0; x < 320; x++) { const n = hs(x >> 2, y >> 2, 9); R.pset(x, y, rampa([H('#c8a878'), H('#d8bc8c'), H('#e4cca0')], 0.45 + (n - 0.5) * 0.6 - y * 0.002, x, y)); }
  for (let i = 0; i < 30; i++) { const x = ri(hs(i, 3) * 300), y = ri(20 + hs(i, 4) * 90); R.pset(x, y, H('#b89868')); R.pset(x + 1, y, H('#b89868')); }
  R.rect(0, 0, 319, 6, H('#5a3a22')); R.rect(0, 6, 319, 7, K); for (let x = 10; x < 320; x += 40) { R.rect(x, 0, x + 6, 6, H('#7a5030')); }
  madera(0, 118, 319, 150, [H('#3a2414'), H('#6a4428'), H('#8a5a34'), H('#4e3018')], { vert: true, tabla: 24, sem: 11 }); R.rect(0, 117, 319, 118, K); R.rect(0, 119, 319, 119, H('#a07048'));
  for (let y = 151; y < 180; y++) for (let x = 0; x < 320; x++) { const fy = y - 151, row = Math.floor(fy / (5 + fy * 0.12)), off = row % 2 ? 9 : 0, sx = (x + off) % 18;
    R.pset(x, y, sx === 0 || (fy % ri(5 + fy * 0.12)) === 0 ? H('#7a3a22') : rampa([H('#a85a38'), H('#b8683e'), H('#c87a4a')], hs(Math.floor((x + off) / 18), row, 5) * 0.8 + 0.1, x, y)); }
  R.rect(0, 150, 319, 150, K);
  // la estantería de libros de la izquierda
  R.rect(0, 14, 66, 150, K); R.rect(1, 15, 65, 150, H('#4a2e18'));
  for (const y of [44, 76, 108, 140]) { R.rect(1, y, 65, y + 3, H('#7a5030')); R.rect(1, y, 65, y, H('#a07048')); }
  [[18, 43], [48, 75], [80, 107], [112, 139]].forEach(([y0, y1], f) => { let x = 3; while (x < 60) { const w = 4 + ri(hs(x, f, 2) * 4), hh = ri((y1 - y0) * (0.65 + hs(x, f, 3) * 0.33)); if (hs(x, f, 8) > 0.88) { R.rect(x, y1 - 5, x + 14, y1, K); R.rect(x + 1, y1 - 4, x + 13, y1 - 1, H('#7a4a2a')); x += 16; continue; } libroLomo(x, y1 - hh, y1, w, [H('#7a2a1a'), H('#2a4a6a'), H('#5a6a2a'), H('#6a3a5a'), H('#8a5a2a'), H('#3a3a5a'), H('#a8884a')][ri(hs(x, f, 4) * 6)]); x += w; } });
  // la ventana a la calle (x 250–312, y 52–116) con su marco, y el cuadrito con un paisaje
  R.rect(248, 50, 314, 118, K); R.rect(250, 52, 312, 116, H('#6a4428'));
  R.rect(80, 30, 96, 46, K); R.rect(81, 31, 95, 45, H('#c8a040')); R.rect(83, 33, 93, 43, H('#a8c8d8')); R.rect(83, 39, 93, 43, H('#7a9a5a')); R.disco(90, 36, 1, H('#fff0a0'));
  R.rect(84, 98, 94, 110, K); R.rect(85, 99, 93, 109, H('#8a5a34')); R.rect(86, 100, 92, 108, H('#e8dcc0')); R.linea(87, 106, 91, 102, H('#5a6a8a'));
  // el mostrador (x 70–228) con los pliegos, el tintero y la campanilla
  R.rect(70, 126, 228, 150, K); madera(71, 128, 227, 149, [H('#3a2414'), H('#7a5030'), H('#9a6a40'), H('#5a3a20')], { tabla: 7, sem: 13 }); R.rect(68, 124, 230, 127, K); R.rect(69, 124, 229, 126, H('#a07048')); R.rect(69, 124, 229, 124, H('#c89a68'));
  for (let i = 0; i < 4; i++) { R.rect(80 + i * 2, 118 - i * 2, 112 + i * 2, 123 - i * 2, H('#e8dcc0')); R.rect(80 + i * 2, 123 - i * 2, 112 + i * 2, 123 - i * 2, H('#b8ac90')); }
  R.rect(196, 118, 204, 123, K); R.rect(197, 119, 203, 123, H('#3a3a5a')); R.linea(203, 118, 208, 110, H('#f0ece0'));
  R.disco(218, 120, 4, K); R.disco(218, 120, 3, H('#d8b040')); R.rect(217, 115, 219, 116, H('#d8b040')); R.rect(213, 123, 223, 123, K);
  // desconchones y grietas del yeso
  for (const [x, y, l] of [[74, 60, 9], [238, 30, 7], [236, 100, 6], [88, 14, 5]]) { for (let i = 0; i < l; i++) R.pset(x + i, y + ((i * 3) % 4 === 0 ? 1 : 0) + (i > l / 2 ? 1 : 0), H('#a88858')); }
  for (const [x, y] of [[230, 40], [72, 84]]) { R.disco(x, y, 3, H('#c8a070')); R.disco(x - 1, y - 1, 2, H('#b89060')); }
  // la cuerda con estampas recién impresas, pinzadas debajo del mapa (paisajitos, un barco, una brújula)
  R.linea(98, 108, 228, 110, H('#8a6a3a'));
  for (let i = 0; i < 7; i++) { const x = 102 + i * 18, y = 109 + ri(i * 0.3); R.rect(x, y + 1, x + 13, y + 13, K); R.rect(x + 1, y + 2, x + 12, y + 12, H('#f0e8d4')); R.rect(x + 5, y - 1, x + 6, y + 2, H('#7a5030'));
    R.rect(x + 2, y + 3, x + 11, y + 7, [H('#a8c0d0'), H('#e8c8a0'), H('#b8d0c8')][i % 3]); R.rect(x + 2, y + 8, x + 11, y + 11, [H('#8aa868'), H('#7a9ab8'), H('#c8b078')][i % 3]);
    if (i % 3 === 0) { R.poligono([[x + 3, y + 8], [x + 7, y + 4], [x + 11, y + 8]], H('#6a7a5a')); R.pset(x + 9, y + 4, H('#e8b830')); }
    else if (i % 3 === 1) { R.rect(x + 4, y + 7, x + 9, y + 8, H('#5a3a22')); R.poligono([[x + 6, y + 6], [x + 6, y + 3], [x + 9, y + 6]], BL); }
    else { R.disco(x + 6, y + 7, 2, H('#5a8a4a')); R.rect(x + 5, y + 9, x + 7, y + 11, H('#6a4428')); } }
  // el candil que cuelga del techo, y el tonel con mapas enrollados junto a la puerta
  R.linea(214, 7, 214, 22, K); R.poligono([[208, 22], [220, 22], [222, 28], [206, 28]], K); R.poligono([[209, 23], [219, 23], [220, 27], [208, 27]], H('#8a6a3a')); R.rect(212, 28, 216, 30, H('#c8a040'));
  R.rect(262, 136, 290, 170, K); madera(263, 137, 289, 169, [H('#3a2414'), H('#8a5a34'), H('#a87444'), H('#6a4426')], { vert: true, tabla: 5, sem: 17 });
  for (const y of [142, 162]) R.rect(262, y, 290, y + 1, H('#5a5a64'));
  for (let i = 0; i < 6; i++) { const x = 265 + i * 4, top = 118 + ((i * 7) % 12); R.rect(x, top, x + 3, 137, K); R.rect(x + 1, top + 1, x + 2, 137, i % 2 ? H('#e8dcc0') : H('#d8c8a0')); R.disco(x + 1, top + 1, 1, H('#b8a888')); }
  for (let x = 262; x < 292; x++) { tiñe(x, 171, K, 0.4); }
  // el rodillo de la pared con sus soportes, de donde cuelga el mapa
  R.rect(MX - MW / 2 - 6, MY - MH / 2 - 6, MX - MW / 2 - 3, MY - MH / 2 + 2, K); R.rect(MX + MW / 2 + 3, MY - MH / 2 - 6, MX + MW / 2 + 6, MY - MH / 2 + 2, K);
};
const ventanaCalle = (t) => { R.recorte([252, 54, 310, 114]);
  for (let y = 54; y <= 114; y++) R.linea(252, y, 310, y, (x) => rampa([H('#7ab0e0'), H('#9ac4ea'), H('#c0dcf0')], (y - 54) / 40, x, y));
  nube(((t * 3) % 90) + 236, 60, 26, [H('#b8c8d8'), H('#e8f0f8'), BL]);
  R.poligono([[252, 72], [278, 72], [278, 114], [252, 114]], H('#d89a5a')); R.poligono([[278, 66], [310, 66], [310, 114], [278, 114]], H('#e8b878'));
  for (const [x, y] of [[258, 78], [268, 78], [284, 72], [296, 72], [258, 92], [284, 88], [296, 88]]) { R.poligono([[x, y], [x + 6, y], [x + 6, y + 9], [x, y + 9]], H('#3a3a4a')); R.linea(x - 1, y, x - 1, y + 9, H('#3a6a4a')); R.linea(x + 7, y, x + 7, y + 9, H('#3a6a4a')); }
  R.poligono([[252, 104], [310, 104], [310, 114], [252, 114]], H('#a8988a'));
  for (let i = 0; i < 2; i++) { const x = ri(((t * (11 + i * 7) + i * 40) % 90) + 240), c = i ? H('#5a3a6a') : H('#8a2a2a'), p = Math.floor(t * 6 + i) % 2; R.poligono([[x, 100], [x + 3, 100], [x + 3, 108], [x, 108]], c); R.disco(x + 1, 98, 2, H('#e8b890')); R.linea(x + p, 108, x + p, 111, K); R.linea(x + 2 - p, 108, x + 2 - p, 111, K); }
  R.recorte(null);
  R.rect(280, 52, 281, 116, H('#6a4428')); R.rect(250, 82, 312, 83, H('#6a4428')); for (let y = 54; y < 115; y++) if (((y + 252) % 9) === 0) R.pset(253 + (y % 5), y, H('#f0f8ff'));
};
const p4 = (t) => {
  fijo('libreria', fondoLibreria); ventanaCalle(t);
  const d = tramo(t, P4 + 0.15, P4 + 1.9), e = d * d * (3 - 2 * d), x0 = MX - MW / 2, y0 = MY - MH / 2, yb = ri(y0 + e * MH);
  if (d > 0) { for (let y = y0 + 1; y <= yb + 3; y++) for (let x = x0 + 3; x <= x0 + MW + 3; x++) if (x > x0 + MW || y > yb) tiñe(x, y, K, 0.25);
    R.recorte([x0, y0, x0 + MW - 1, yb]); T.c_mapaKircher(R, MX, MY, t, { ancho: MW, alto: MH }); R.recorte(null); }
  // el rodillo de arriba y la varilla de abajo, que baja al desenrollarse
  R.rect(x0 - 5, y0 - 4, x0 + MW + 4, y0, K); R.rect(x0 - 4, y0 - 3, x0 + MW + 3, y0 - 1, H('#8a5a30')); R.rect(x0 - 4, y0 - 3, x0 + MW + 3, y0 - 3, H('#c08a50'));
  if (d < 1) { const rr = ri(5 * (1 - e)) + 2; R.rect(x0 - 2, yb - rr, x0 + MW + 1, yb + rr, K); R.rect(x0 - 1, yb - rr + 1, x0 + MW, yb + rr - 1, H('#e8dcc0')); for (let x = x0; x < x0 + MW; x += 3) R.pset(x + (ri(t * 30) % 3), yb, H('#c8b898')); }
  R.rect(x0 - 4, yb + 1, x0 + MW + 3, yb + 3, K); R.rect(x0 - 3, yb + 2, x0 + MW + 2, yb + 2, H('#7a4a2a'));
  // los anillos que laten sobre África, América y la isla cuando la voz los nombra
  for (const [tt, px, py, c] of [[tAfr, x0 + 14, y0 + 20, H('#e83a2a')], [tAme, x0 + MW - 12, y0 + 30, H('#e83a2a')], [tIsla, MX, MY + 2, H('#f8c830')]]) { const a = t - tt; if (a < 0 || a > 1.5) continue;
    R.recorte([x0 + 3, y0 + 3, x0 + MW - 4, y0 + MH - 4]); for (let j = 0; j < 2; j++) { const rr = ((a * 14 + j * 7) % 14) + (c === H('#f8c830') ? 10 : 3); R.anillo(px, py, rr, c, 0); } if (c !== H('#f8c830')) R.disco(px, py, 2, c); R.recorte(null); }
  if (t > tIsla) { const a = Math.min(1, (t - tIsla) * 3); for (let i = 0; i < 6; i++) { const b = i * 1.047 + t * 2, rr = 26 + a * 4; R.pset(ri(MX + Math.cos(b) * rr * 1.3), ri(MY + 2 + Math.sin(b) * rr * 0.7), H('#fff0a0')); } }
  // el librero que tira del cordón, y los dos clientes que señalan
  const cy = ri(lerp(98, 124, e)); R.linea(x0 + MW + 4, y0 - 2, x0 + MW + 14, cy, H('#c8a040'));
  sombra(238, 166); const lb = R.actor(EL.librero, 238, 166, t, { dir: -1, sostiene: d < 1 ? [x0 + MW + 14, cy] : false, sonrisa: d >= 1, habla: t > P4 + 2.2 && t < P4 + 3.4 });
  const cab = tramo(t, P4 + 0.5, P4 + 2.4), xc = ri(lerp(-20, 112, cab)); sombra(xc, 172); R.actor(EL.caballero, xc, 172, t, { dir: 1, anda: cab > 0 && cab < 1, dedo: t > tAfr - 0.1 && t < tAfr + 1.2, sorpresa: t > tIsla });
  const dm = tramo(t, P4 + 0.9, P4 + 2.9), xd = ri(lerp(-40, 150, dm)); sombra(xd, 175); R.actor(EL.dama, xd, 175, t, { dir: 1, anda: dm > 0 && dm < 1, dedo: t > tAme - 0.1 && t < tAme + 1.2, sorpresa: t > tIsla + 0.15 });
  if (t > tIsla + 0.1) { R.icono('!', xd + 5, 134 - ri(Math.min(1, (t - tIsla) * 4) * 4), H('#f8d030'), K, 2); }
};

// ═══ 5 · LA ROSA DE LOS VIENTOS, CON EL NORTE ABAJO ═══
const RX = 150, RY = 114, RW = 640, RHH = 330, tNorte = r(0.1216), tAbajo = r(0.1567), tPorque = r(0.2494);
const fondoMesaNogal = () => {
  madera(0, 0, 319, 179, [H('#2a180c'), H('#5a3a22'), H('#7a5232'), H('#442a16')], { tabla: 14, sem: 21 });
  // el tintero, el salvadera con su arenilla y el candelero, sobre el tablero (encima del mapa)
  R.disco(204, 30, 10, mez(H('#5a3a22'), K, 0.5)); R.disco(202, 28, 9, K); R.disco(202, 28, 8, H('#2a2a3a')); R.disco(202, 28, 5, H('#0a0a14')); R.pset(199, 25, H('#8a8aa8')); R.pset(200, 25, BL);
  R.disco(234, 26, 7, mez(H('#5a3a22'), K, 0.5)); R.disco(232, 24, 6, K); R.disco(232, 24, 5, H('#c8a040')); for (const [x, y] of [[231, 23], [233, 24], [231, 25], [233, 22]]) R.pset(x, y, K);
  R.disco(262, 34, 12, mez(H('#5a3a22'), K, 0.45)); R.disco(260, 32, 10, K); R.disco(260, 32, 9, H('#c8a040')); R.disco(259, 31, 6, H('#e8c870')); R.disco(260, 32, 3, H('#f0ece0'));
  for (let i = 0; i < 4; i++) { R.rect(48 + i * 2, 24 + i * 5, 98 - i * 3, 27 + i * 5, H('#e8dcc0')); R.rect(48 + i * 2, 27 + i * 5, 98 - i * 3, 27 + i * 5, H('#a89878')); for (let x = 52 + i * 2; x < 94 - i * 3; x += 3) R.pset(x, 25 + i * 5, H('#c8bca0')); }
  R.rect(110, 30, 150, 33, K); R.rect(111, 31, 149, 32, H('#7a4a2a')); R.rect(150, 30, 153, 33, H('#c8a040'));
};
const p5 = (t) => {
  fijo('mesaNogal', fondoMesaNogal);
  { const f = 0.5 + 0.5 * Math.sin(t * 9) * Math.sin(t * 3.7); R.halo(260, 32, 30, [H('#6a4428'), H('#8a5a30'), H('#b07a40')], 0.5 + f * 0.2); R.disco(260, 32, 3, H('#fff0c0')); R.pset(260 + ri(Math.sin(t * 6)), 31, BL); }
  const m = T.c_mapaKircher(R, RX - (0.76 * RW - RW / 2), RY - (0.2 * RHH - RHH / 2), t, { ancho: RW, alto: RHH });
  const fx = RX, fy = RY + 33 + 4;   // la flor del norte, abajo
  // el anillo dorado que late en la flor del norte, y una flechita de tinta roja que la señala
  if (t > tNorte) { const a = t - tNorte; for (let j = 0; j < 2; j++) { const rr = 4 + ((a * 12 + j * 6) % 12); if (a < 2.4) R.anillo(fx, fy, rr, H('#f8c830')); }
  }
  // la brújula de bolsillo de verdad, al lado: la aguja tiembla y se queda mirando ARRIBA (al revés que el mapa)
  { const bx = 72, by = 130, ag = t < tNorte - 0.3 ? t * 3.2 : -Math.PI / 2 + Math.sin(t * 14) * 0.12 * Math.exp(-(t - tNorte + 0.3) * 2.5);
    R.disco(bx + 3, by + 3, 16, mez(R.pget(bx + 3, by + 18), K, 0.6)); R.disco(bx, by, 16, K); R.disco(bx, by, 15, H('#c8a040')); R.disco(bx - 1, by - 1, 13, H('#e8c870')); R.disco(bx, by, 12, K); R.disco(bx, by, 11, H('#f0e8d0'));
    for (let i = 0; i < 8; i++) { const b = i * 0.785; R.pset(ri(bx + Math.cos(b) * 9), ri(by + Math.sin(b) * 9), i % 2 ? H('#a89878') : H('#5a4a3a')); }
    R.rect(bx - 2, by - 19, bx + 2, by - 16, K); R.rect(bx - 1, by - 18, bx + 1, by - 17, H('#e8c870'));
    const ux = Math.cos(ag), uy = Math.sin(ag); R.linea(bx, by, ri(bx + ux * 9), ri(by + uy * 9), H('#c83a2a')); R.linea(bx + 1, by, ri(bx + 1 + ux * 8), ri(by + uy * 8), H('#e85a3a')); R.linea(bx, by, ri(bx - ux * 8), ri(by - uy * 8), H('#3a3a4a'));
    R.disco(bx, by, 1, H('#c8a040')); if (Math.sin(t * 2) > 0.7) R.pset(bx - 7, by - 7, BL); }
  // la mano de Kircher (manga negra de sotana) con la pluma: remata la flor y se va
  { const v = tramo(t, P5 + 0.1, P5 + 1.1), w = tramo(t, r(0.2025), r(0.2025) + 0.9), s = v - w;
    if (s > 0) { const esc = t > tNorte - 0.8 && t < tAbajo + 0.2, tx = fx + (esc ? ri(Math.sin(t * 16) * 3) : 0), ty = fy + (esc ? ri(Math.cos(t * 11) * 2) : 0);
      const wx = lerp(360, tx + 22, s), wy = lerp(220, ty - 2, s); T.brazo(R, wx + 60, wy + 70, wx, wy, '#1c1c24', -1, { codo: [wx + 48, wy + 20] });
      const hx = wx - 10, hy = wy - 2; R.linea(hx, hy, hx - 10, hy + 4, H('#3a2a1a')); R.linea(hx + 1, hy - 1, hx + 14, hy - 12, H('#f0ece0')); R.linea(hx + 2, hy - 2, hx + 13, hy - 10, H('#c8c0b0')); R.linea(hx + 4, hy - 2, hx + 15, hy - 9, H('#f8f4ec'));
      if (esc && Math.floor(t * 10) % 2) R.pset(hx - 11, hy + 5, H('#3a3a6a')); } }
  // la flor de lis del norte, que la pluma pinta hacia abajo (tinta roja con filo de oro)
  { const pf = tramo(t, tNorte - 0.9, tAbajo); if (pf > 0) { const cx = fx, cy = fy + 2, pts = [[0, 0], [0, 3], [0, 6], [0, 9], [-1, 10], [1, 10], [0, 11], [-2, 3], [-3, 5], [-4, 7], [-3, 9], [-2, 8], [2, 3], [3, 5], [4, 7], [3, 9], [2, 8], [-3, 2], [-2, 2], [-1, 2], [1, 2], [2, 2], [3, 2], [-1, 1], [1, 1], [-1, 4], [1, 4], [-1, 6], [1, 6], [-1, 8], [1, 8]];
    const n = ri(pts.length * pf); for (let i = 0; i < n; i++) { const [dx, dy] = pts[i]; R.pset(cx + dx + 1, cy + dy + 1, H('#e8b830')); } for (let i = 0; i < n; i++) { const [dx, dy] = pts[i]; R.pset(cx + dx, cy + dy, H('#a82a1a')); } } }
  // «?» en «why», que se mece
  if (t > tPorque) { const a = Math.min(1, (t - tPorque) * 5), y = ri(RY - 40 - a * 4 + Math.sin(t * 4) * 2); R.icono('?', RX + 24, y, H('#f8d030'), K, 3); }
};

// ═══ 6 · ROMA: EL OBELISCO Y EL BUSTO DE PLATÓN ═══
const tTit = r(0.3283), tEgip = r(0.4380), tPlat = r(0.4891), tSo = r(0.5680);
const OB = 172;
const fondoPlaza = () => {
  for (let y = 0; y < 92; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa([H('#4a88d0'), H('#6aa2dc'), H('#8ebce6'), H('#b8d6ee'), H('#e0ecf0')], y / 92, x, y));
  // los palacios del fondo (ocres y almagres), con contraventanas verdes, cornisas y tejados
  const pal = [[0, 50, 46, H('#d8a060')], [50, 104, 58, H('#c87a4a')], [104, 140, 64, H('#e0b878')], [196, 228, 60, H('#d89058')], [228, 320, 52, H('#e8c088')]];
  for (const [a, b, top, c] of pal) { R.rect(a, top, b - 1, 150, c); R.rect(a, top, b - 1, top + 2, mez(c, K, 0.35)); R.rect(a, top - 3, b - 1, top - 1, H('#a8583a')); R.rect(a, top - 4, b - 1, top - 4, K);
    for (let y = top; y < 150; y++) for (let x = a; x < b; x++) if (bay(x, y) < 0.12 && hs(x >> 3, y >> 3, 31) > 0.5) tiñe(x, y, K, 0.08);
    for (let y = top + 10; y < 138; y += 18) { R.rect(a, y + 13, b - 1, y + 13, mez(c, BL, 0.3)); for (let x = a + 5; x < b - 8; x += 13) { R.rect(x, y, x + 6, y + 10, K); R.rect(x + 1, y + 1, x + 5, y + 10, H('#2a2a3a')); R.rect(x + 1, y + 1, x + 2, y + 2, H('#5a6a8a'));
      const verde = hs(x, y, 33) > 0.45; if (verde) { R.rect(x - 2, y, x - 1, y + 10, H('#3a6a4a')); R.rect(x + 7, y, x + 8, y + 10, H('#3a6a4a')); } if (hs(x, y, 34) > 0.8) { R.rect(x - 1, y + 10, x + 7, y + 11, H('#5a3a2a')); R.pset(x + 1, y + 9, H('#c83a4a')); R.pset(x + 4, y + 9, H('#e8a83a')); } } } }
  // la iglesia de travertino (sin la torre en la esquina de Atom)
  R.rect(140, 56, 196, 150, H('#e8dcc0')); R.poligono([[136, 58], [168, 44], [200, 58]], K); R.poligono([[139, 57], [168, 46], [197, 57]], H('#d8ccb0')); R.disco(168, 53, 3, H('#b8aa90'));
  for (const x of [144, 156, 180, 192]) { R.rect(x - 2, 60, x + 2, 150, H('#f4ecd8')); R.rect(x + 2, 60, x + 2, 150, H('#c8bca0')); }
  R.rect(160, 112, 176, 150, K); R.rect(161, 113, 175, 150, H('#5a3a22')); R.disco(168, 113, 8, K); R.disco(168, 113, 7, H('#5a3a22')); R.rect(168, 106, 168, 150, H('#3a2414'));
  R.disco(168, 76, 7, K); R.disco(168, 76, 6, H('#8aa8c8')); R.linea(162, 76, 174, 76, K); R.linea(168, 70, 168, 82, K);
  // el empedrado (sampietrini) con perspectiva
  for (let y = 150; y < 180; y++) for (let x = 0; x < 320; x++) { const fy = y - 150, hh = 3 + ri(fy * 0.1), row = Math.floor(fy / hh), ww = 4 + ri(fy * 0.12), off = row % 2 ? ww >> 1 : 0, sx = (x + off) % ww, sy = fy % hh;
    R.pset(x, y, sx === 0 || sy === 0 ? H('#5a5048') : rampa([H('#8a8078'), H('#a09488'), H('#b8ac9c')], hs(Math.floor((x + off) / ww), row, 3) * 0.7 + (sx === 1 || sy === 1 ? 0.3 : 0), x, y)); }
  R.rect(0, 150, 319, 150, H('#6a6058'));
  // la sombra del obelisco en el suelo
  for (let y = 151; y < 172; y++) for (let x = OB + 8; x < OB + 8 + (y - 150) * 3; x++) if (x < 320) tiñe(x, y, K, 0.22);
  // el obelisco: pedestal, fuste que se estrecha con jeroglíficos, piramidión
  R.rect(OB - 22, 136, OB + 22, 151, K); R.rect(OB - 21, 137, OB + 21, 150, H('#d8ccb0')); R.rect(OB - 21, 137, OB + 21, 138, H('#f0e8d4')); R.rect(OB - 16, 126, OB + 16, 137, K); R.rect(OB - 15, 127, OB + 15, 136, H('#e8dcc0')); R.rect(OB + 12, 127, OB + 15, 136, H('#c8bca0'));
  R.poligono([[OB - 9, 126], [OB - 6, 34], [OB + 6, 34], [OB + 9, 126]], K); R.poligono([[OB - 8, 125], [OB - 5, 35], [OB + 5, 35], [OB + 8, 125]], H('#c89a7a')); R.poligono([[OB + 3, 35], [OB + 5, 35], [OB + 8, 125], [OB + 4, 125]], H('#a87a5a'));
  R.poligono([[OB - 7, 34], [OB, 24], [OB + 7, 34]], K); R.poligono([[OB - 5, 33], [OB, 26], [OB + 5, 33]], H('#e0b870'));
};
// los jeroglíficos (dibujitos: pájaro, ojo, ondas, sol, junco), que se encienden de abajo arriba
const GLIFOS = [[0, 0, 1, 1, 0], [1, 1, 1, 1, 1], [0, 1, 0, 1, 0], [1, 0, 1, 0, 1]];
const glifos = (t, luz) => { for (let i = 0; i < 9; i++) { const y = 116 - i * 9, w = 3 + (116 - y) * -0.03 + 2, tipo = i % 4, on = luz > (i + 1) / 10, c = on ? (Math.sin(t * 8 + i) > 0 ? H('#fff0a0') : H('#f8c830')) : H('#7a5040');
  if (tipo === 0) { R.pset(OB - 1, y, c); R.pset(OB, y, c); R.pset(OB + 1, y - 1, c); R.pset(OB - 2, y + 1, c); R.pset(OB, y + 1, c); }
  else if (tipo === 1) { R.linea(OB - 2, y, OB + 2, y, c); R.pset(OB, y - 1, c); R.pset(OB, y + 1, c); }
  else if (tipo === 2) { for (let x = -2; x <= 2; x++) R.pset(OB + x, y + ((x + 2) % 2), c); }
  else { R.anillo(OB, y, 2, c); R.pset(OB, y, c); } } };
const p6 = (t) => {
  fijo('plaza', fondoPlaza);
  // las nubes a tres velocidades y las golondrinas (lejos de la esquina de Atom)
  for (const [x0, y, w, v] of [[20, 20, 40, 2], [150, 30, 30, 3.5], [80, 12, 24, 1.2]]) { const x = ((x0 + t * v) % 300) - 30; if (x + w < 270 || y > 46) nube(x, y, w, [H('#a8c0d8'), H('#e0ecf4'), BL]); }
  for (let i = 0; i < 4; i++) { const a = ((t * 0.09 + i * 0.07) % 1), x = ri(250 - a * 300 - (i % 2) * 6), y = ri(32 + (i % 2 ? 4 : -2) * Math.ceil(i / 2) + Math.sin(t * 3 + i) * 2), ala = Math.floor(t * 9 + i) % 2; if (x < 0 || x > 262) continue; R.pset(x, y, K); R.pset(x - 1, y - 1 + ala * 2, K); R.pset(x + 1, y - 1 + ala * 2, K); R.pset(x - 2, y - 2 + ala * 3, K); R.pset(x + 2, y - 2 + ala * 3, K); }
  glifos(t, tramo(t, tEgip - 0.2, tEgip + 0.8));
  // el busto de Platón en su pedestal, que brilla en «Plato», y la paloma que se le posa en la cabeza
  { const bx = 70; R.rect(bx - 9, 122, bx + 9, 151, K); R.rect(bx - 8, 123, bx + 8, 150, H('#e8e0d0')); R.rect(bx + 5, 123, bx + 8, 150, H('#c8c0b0')); R.rect(bx - 10, 120, bx + 10, 123, K); R.rect(bx - 9, 121, bx + 9, 122, H('#f4f0e8'));
    R.poligono([[bx - 9, 120], [bx - 7, 110], [bx + 7, 110], [bx + 9, 120]], K); R.poligono([[bx - 8, 119], [bx - 6, 111], [bx + 6, 111], [bx + 8, 119]], H('#ece6d8'));
    R.disco(bx, 102, 7, K); R.disco(bx, 102, 6, H('#f4f0e8')); R.rect(bx - 4, 105, bx + 4, 110, K); R.rect(bx - 3, 105, bx + 3, 110, H('#d8d0c0')); for (let x = -3; x <= 3; x += 2) R.pset(bx + x, 108, H('#b8b0a0'));
    R.pset(bx - 2, 101, H('#8a8478')); R.pset(bx + 2, 101, H('#8a8478')); R.rect(bx - 5, 96, bx + 5, 97, H('#d8d0c0'));
    if (t > tPlat) { const a = t - tPlat; if (a < 1.6) for (let i = 0; i < 8; i++) { const b = i * 0.785 + a * 2, rr = 10 + a * 3; R.pset(ri(bx + Math.cos(b) * rr), ri(104 + Math.sin(b) * rr), H('#fff0a0')); } }
    const pv = tramo(t, tPlat - 0.4, tPlat + 0.4), px = ri(lerp(-10, bx + 1, pv)), py = ri(lerp(60, 93, pv) - Math.sin(pv * Math.PI) * 10), ala = pv < 1 ? Math.floor(t * 12) % 2 : 0;
    R.rect(px - 3, py - 2, px + 3, py + 1, K); R.rect(px - 2, py - 1, px + 2, py, H('#b8b8c8')); R.rect(px + 2, py - 3, px + 4, py - 1, K); R.pset(px + 3, py - 2, H('#d8d8e4')); R.pset(px + 5, py - 2, H('#e8a83a'));
    if (pv < 1) R.linea(px - 1, py - 1, px - 4, py - 5 + ala * 6, H('#9898a8')); else R.pset(px - 4, py, H('#9898a8')); }
  // la fuente de la derecha, con sus chorros
  { R.poligono([[230, 152], [234, 140], [290, 140], [294, 152]], K); R.poligono([[232, 151], [235, 141], [289, 141], [292, 151]], H('#d8ccb0')); R.rect(236, 140, 288, 143, H('#5a8ab0'));
    R.rect(258, 120, 266, 140, K); R.rect(259, 121, 265, 140, H('#e8dcc0')); R.disco(262, 118, 5, K); R.disco(262, 118, 4, H('#d8ccb0'));
    for (let i = 0; i < 14; i++) { const a = ((t * 1.4 + i / 14) % 1), s = i % 2 ? 1 : -1, x = ri(262 + s * a * 22), y = ri(114 - Math.sin(a * Math.PI) * 10 + a * 26); R.pset(x, y, a < 0.8 ? H('#c8e8f8') : BL); }
    for (let x = 238; x < 288; x += 4) R.pset(x + ri(Math.sin(t * 3 + x) * 1.5), 141, BL); }
  // Kircher copia el obelisco: escribe, se vuelve a Platón y luego gira su hoja
  const vuelve = t > tPlat - 0.1 && t < tSo, gira = tramo(t, tSo + 0.1, tSo + 0.6);
  sombra(134, 160); const a = R.actor(EL.kircherAF, 134, 160, t, { dir: vuelve ? -1 : 1, sostiene: vuelve ? false : [152, 142], dedo: vuelve, habla: t > tTit && t < tTit + 1.2, sorpresa: t > tEgip && t < tEgip + 0.8 });
  if (!vuelve) { const [hx, hy] = a.mano, ang = gira * Math.PI, ca = Math.cos(ang), sa = Math.sin(ang);
    const q = [[-5, -7], [5, -7], [5, 1], [-5, 1]].map(([dx, dy]) => [hx + 1 + dx * ca - dy * sa, hy - 1 + dx * sa + dy * ca]); R.poligono(q.map(([x, y]) => [x + 1, y + 1]), K); R.poligono(q, H('#f0e8d0'));
    for (let j = 0; j < 3; j++) { const dy = -5 + j * 2, xa = hx + 1 + (-3) * ca - dy * sa, ya = hy - 1 + (-3) * sa + dy * ca, xb = hx + 1 + (t > tTit + j * 0.3 ? 3 : -2) * ca - dy * sa, yb = hy - 1 + (t > tTit + j * 0.3 ? 3 : -2) * sa + dy * ca; R.linea(ri(xa), ri(ya), ri(xb), ri(yb), H('#5a4a3a'), 2); }
    if (gira > 0.5) R.icono('?', hx - 6, hy - 26 + ri(Math.sin(t * 5)), H('#f8d030'), K, 2); }
  // el chiquillo que corre hacia las palomas, que echan a volar en «So»
  { const nx = ri(lerp(330, 236, tramo(t, tSo - 1.4, tSo + 0.3))); sombra(nx, 172); R.actor(EL.ninoBarroco, nx, 172, t, { dir: -1, anda: t > tSo - 1.4 && t < tSo + 0.3, brazos: t > tSo + 0.3, sonrisa: true });
    for (let i = 0; i < 4; i++) { const vu = Math.max(0, t - tSo - i * 0.08), x = ri(204 + i * 9 + vu * (20 + i * 8)), y = ri(170 - (i % 2) * 3 - vu * vu * 40 - vu * 20), pk = Math.floor(t * 3 + i) % 3 === 0 && vu === 0;
      if (y < -4) continue; R.rect(x - 2, y - 2, x + 2, y, K); R.rect(x - 1, y - 1, x + 1, y - 1, H('#a8a8b8')); R.pset(x + 2, y - 3 + (pk ? 2 : 0), K); R.pset(x + 2, y - 2 + (pk ? 2 : 0), H('#8a8a9a')); if (vu > 0) R.linea(x - 1, y - 2, x - 3, y - 5 + (Math.floor(t * 14 + i) % 2) * 5, H('#c8c8d4')); } }
  // la señora del cesto que cruza por el fondo
  { const sx = ri(lerp(-20, 120, tramo(t, P6, P7))); R.actor(EL.dama, sx, 152, t, { dir: 1, anda: true }); }
};

// ═══ 7 · GAG 3: ATOM GIRA EL MAPA ═══
const tGira = r(0.6500) + 0.3, tGiraF = tGira + 2.0, tSecreto = r(0.8365), tNadie = r(0.9079);
const p7 = (t) => {
  const g = tramo(t, tGira, tGiraF), gg = g * g * (3 - 2 * g);
  T.kircher(R, t, { camara: 'cerca', gira: gg });
  // las rayas de giro en las esquinas mientras el mapa da la vuelta
  if (g > 0 && g < 1) for (let i = 0; i < 4; i++) { const a = gg * Math.PI + i * 1.571 + 0.5; for (let j = 0; j < 8; j++) { const b = a - j * 0.06, x = ri(160 + Math.cos(b) * 120), y = ri(90 + Math.sin(b) * 66); if (y > 22 && !(x > 276 && y < 46)) R.pset(x, y, j < 3 ? BL : H('#f8e8a0')); } }
  const cae = t > tGira + 0.9 && t < tGira + 2.2, señala = t > tSecreto && t < tNadie + 0.3, ax = ri(150 + (t > tGira + 1.5 ? -6 * tramo(t, tGira + 1.5, tGira + 2.0) : 0));
  let pose = 'piensa', cara = 'normal';
  if (t > tGira - 0.25 && t < tGiraF) pose = 'brazos';
  if (cae) cara = 'sorpresa';
  if (t > tGiraF && t < tSecreto) { pose = 'quieto'; cara = 'sonrisa'; }
  if (señala) { pose = 'senala'; cara = 'sonrisa'; }
  if (t > tNadie + 0.3) { pose = 'piensa'; cara = 'guino'; }
  T.AT.atom(R, ax, 170 - (cae ? ri(Math.abs(Math.sin((t - tGira) * 9)) * 2) : 0), t, { dir: 1, pose, cara, habla: señala ? E.energia(t) : 0 });
  if (señala) R.icono('!', ax + 12, 132 + ri(Math.sin(t * 6)), H('#f8d030'), K, 2);
  T.kircherDelante(R, t, { camara: 'cerca', gira: gg });
};

// ═══ 8 · UPPSALA (1679): RUDBECK LLEGA AL TÚMULO ═══
const tRud = u(0.1143), tMas = u(0.1338);
const p8 = (t) => {
  T.uppsala(R, t);
  const v = tramo(t, P8 + 0.1, tRud + 0.2), x = ri(lerp(28, 118, v)), anda = v > 0 && v < 1;
  const w = tramo(t, P8 + 0.6, tRud + 0.9), xa = ri(lerp(-10, 88, w)), andaA = w > 0 && w < 1;
  sombra(xa, 157); const b = R.actor(EL.ayudanteRudbeckAF, xa, 157, t, { dir: andaA || t < tMas ? 1 : -1, anda: andaA, sostiene: true, sonrisa: t > tMas });
  { const [hx, hy] = b.mano; R.linea(hx, hy + 6, hx + 4, hy - 26, K); R.linea(hx + 1, hy + 6, hx + 5, hy - 26, H('#c8a868')); for (let j = 0; j < 4; j++) R.linea(hx + 1 + ri(j * 1.0), hy - 2 - j * 7, hx + 2 + ri(j * 1.0), hy - 5 - j * 7, H('#c83a2a')); const ond = Math.sin(t * 6); R.poligono([[hx + 5, hy - 26], [hx + 12, hy - 24 + ond], [hx + 5, hy - 21]], H('#e8c840')); }
  sombra(x, 154); R.actor(EL.rudbeckAF, x, 154, t, { dir: t > tMas ? -1 : 1, anda, dedo: t > tMas, habla: t > tMas && t < tMas + 1.4 });
  if (t > tMas + 0.2) { const a = Math.min(1, (t - tMas - 0.2) * 3); R.icono('!', 106, 120 - ri(a * 4), H('#f8d030'), K); }
  T.uppsalaDelante(R, t);
};

// ═══ 9 · EL CUARTO DE RUDBECK: MEDIA VIDA Y CUATRO TOMOS ═══
const tVida = u(0.2201), tTomos = u(0.2700), tAtl = u(0.3767), tPais = u(0.4250);
const MAPX0 = 150, MAPY0 = 26, MAPX1 = 226, MAPY1 = 96;
const fondoCuarto = () => {
  madera(0, 0, 319, 158, [H('#5a3a1e'), H('#a8784a'), H('#c89a68'), H('#8a603a')], { vert: true, tabla: 13, sem: 41 });
  for (let y = 0; y < 158; y++) for (let x = 0; x < 320; x++) if (bay(x, y) < 0.45 * (y / 158)) tiñe(x, y, K, 0.12);
  R.rect(0, 0, 319, 9, H('#4a2e16')); R.rect(0, 9, 319, 10, K); for (let x = 30; x < 320; x += 70) { R.rect(x, 0, x + 8, 9, H('#3a2410')); R.rect(x, 0, x + 1, 9, H('#6a4428')); }
  // el suelo de tablas anchas y la alfombra de trapo
  madera(0, 159, 319, 179, [H('#4a2e16'), H('#8a5a32'), H('#a87444'), H('#6a4426')], { tabla: 7, sem: 43 }); R.rect(0, 158, 319, 158, K);
  for (let y = 164; y < 178; y++) for (let x = 60 + (178 - y); x < 250 - (178 - y); x++) R.pset(x, y, ((y >> 1) % 3 === 0) ? H('#c83a2a') : ((y >> 1) % 3 === 1) ? H('#e8d8b0') : H('#3a5a8a'));
  // la ventana (x 26–86, y 34–100), con su marco y los cristales emplomados
  R.rect(24, 32, 88, 102, K); R.rect(26, 34, 86, 100, H('#6a4428')); R.rect(22, 102, 90, 105, K); R.rect(23, 102, 89, 104, H('#c89a68'));
  // la balda de los tomos y el mapa de Escandinavia en la pared
  R.rect(94, 98, 142, 101, K); R.rect(95, 98, 141, 100, H('#7a5030')); R.rect(96, 101, 98, 106, K); R.rect(138, 101, 140, 106, K);
  libroLomo(96, 78, 97, 4, H('#5a4a3a')); R.rect(102, 94, 110, 97, K); R.rect(103, 95, 109, 96, H('#e8dcc0'));
  R.rect(MAPX0 - 3, MAPY0 - 3, MAPX1 + 3, MAPY1 + 3, K); R.rect(MAPX0 - 2, MAPY0 - 2, MAPX1 + 2, MAPY1 + 2, H('#6a4428'));
  for (let y = MAPY0; y <= MAPY1; y++) for (let x = MAPX0; x <= MAPX1; x++) R.pset(x, y, rampa([H('#c8b088'), H('#d8c4a0'), H('#e8d8b8')], 0.6 + (hs(x >> 2, y >> 2, 45) - 0.5) * 0.5, x, y));
  // Escandinavia de verdad (la península, Finlandia, Dinamarca y la costa de abajo), en longitud y latitud
  const PX = ([lo, la]) => [MAPX0 + (lo - 4) / 27 * (MAPX1 - MAPX0), MAPY0 + (71.5 - la) / 18 * (MAPY1 - MAPY0)];
  const TIERRAS = [
    [[5, 58], [5, 61], [7, 62.5], [10, 64], [13, 66], [15, 68], [18, 69.6], [22, 70.6], [26, 71], [29, 70.4], [28, 69], [24, 68.5], [23, 66], [21.5, 65.6], [19, 63.5], [17.5, 62.2], [17.2, 60.6], [18.8, 59.8], [17, 58.6], [16.4, 57], [15.5, 56.2], [14, 55.4], [12.8, 55.8], [12, 57.6], [11.2, 59], [10.2, 59.2], [9, 58.4], [7, 58]],
    [[21.5, 60.8], [23, 60], [26, 60.4], [28.5, 60.6], [30.5, 61.8], [31, 64], [30, 67], [29.6, 69], [28, 69], [24, 68.5], [24.5, 65.8], [25.4, 65], [22.6, 63.6], [21.3, 62.6]],
    [[8.1, 55], [8.2, 57], [10, 57.6], [10.8, 56.4], [10.2, 55.6], [12.4, 55.6], [12.2, 54.9], [9.8, 54.8]],
    [[4, 53.5], [8, 53.6], [11, 54.2], [14, 54], [18, 54.6], [21, 55.2], [21, 57.2], [23.8, 57.2], [24.4, 58.4], [23.2, 59.2], [28, 59.6], [31, 60], [31, 53.5]],
    [[16.8, 57.2], [17.2, 56.4], [16.9, 56.2], [16.5, 56.8]], [[18.2, 57.9], [19, 57.6], [18.8, 57.1], [18.1, 57.2]]];
  for (let y = MAPY0; y <= MAPY1; y++) for (let x = MAPX0; x <= MAPX1; x++) if (bay(x, y) < 0.55) R.pset(x, y, H('#a8c4b8'));
  for (const pol of TIERRAS) { const pts = pol.map(PX); R.poligono(pts, (x, y) => ((x * 3 + y * 5) % 7 === 0 ? H('#9a8a5a') : H('#c0a878'))); for (let i = 0; i < pts.length; i++) R.linea(pts[i][0], pts[i][1], pts[(i + 1) % pts.length][0], pts[(i + 1) % pts.length][1], H('#5a3a22')); }
  for (let y = MAPY0 + 2; y < MAPY1; y += 3) for (let x = MAPX0 + 2; x < MAPX1; x++) if (R.pget(x, y) !== H('#c0a878') && R.pget(x, y) !== H('#9a8a5a') && R.pget(x, y) !== H('#5a3a22') && ((x + y * 2) % 9) === 0) R.pset(x, y, H('#8aa8a8'));
  for (const [lo, la] of [[12, 64], [14, 66.5], [16, 68], [9, 61.5], [11, 62.8]]) { const [x, y] = PX([lo, la]); R.pset(ri(x), ri(y), H('#6a5a3a')); R.pset(ri(x) - 1, ri(y) + 1, H('#6a5a3a')); R.pset(ri(x) + 1, ri(y) + 1, H('#6a5a3a')); }   // montañas
  { const [ux, uy] = PX([17.6, 59.9]); R.disco(ri(ux), ri(uy), 1, H('#7a2a1a')); }
  // los colgadores con el sombrero y la casaca, el candil de pared y el arcón pintado bajo la ventana
  for (const x of [104, 126]) { R.rect(x, 40, x + 2, 42, K); R.pset(x + 1, 41, H('#c8a040')); }
  R.poligono([[98, 44], [112, 44], [114, 50], [96, 50]], K); R.poligono([[99, 45], [111, 45], [112, 49], [97, 49]], H('#3a3a44')); R.rect(102, 42, 108, 45, H('#3a3a44'));
  R.poligono([[120, 43], [132, 43], [136, 84], [116, 84]], K); R.poligono([[121, 44], [131, 44], [134, 83], [118, 83]], H('#6a2a2a')); R.linea(126, 44, 126, 83, H('#4a1a1a')); for (let y = 50; y < 82; y += 6) R.pset(124, y, H('#d8b040'));
  R.rect(232, 56, 238, 72, K); R.rect(233, 57, 237, 71, H('#c8a040')); R.rect(234, 59, 236, 65, H('#f0e0a0')); R.rect(234, 52, 236, 56, K);
  R.rect(22, 128, 84, 158, K); R.rect(23, 129, 83, 157, H('#2a5a8a')); R.rect(23, 129, 83, 132, H('#3a6a9a')); R.rect(25, 134, 81, 155, H('#2a4a7a'));
  for (const [x, c] of [[36, '#e83a3a'], [54, '#f0d040'], [70, '#e83a3a']]) { R.disco(x, 145, 4, H(c)); R.disco(x, 145, 2, H('#f0ece0')); R.linea(x - 8, 152, x + 8, 152, H('#5aa84a')); R.pset(x - 5, 150, H('#5aa84a')); R.pset(x + 5, 150, H('#5aa84a')); }
  R.rect(50, 130, 58, 132, H('#c8a040'));
  // la estufa de azulejos (kakelugn) a la derecha, con su corona, bajo la esquina de Atom
  R.rect(254, 50, 300, 158, K); for (let y = 51; y < 158; y++) for (let x = 255; x < 300; x++) { const tx = (x - 255) % 9, ty = (y - 51) % 9; R.pset(x, y, tx === 0 || ty === 0 ? H('#9aa8b8') : (Math.abs(tx - 4.5) + Math.abs(ty - 4.5) < 3 ? H('#3a6aa8') : H('#f0f0f4'))); }
  R.rect(250, 46, 304, 51, K); R.rect(251, 47, 303, 50, H('#e8e8f0')); R.rect(251, 47, 303, 47, BL); R.rect(296, 51, 299, 157, H('#c8ccd8'));
  R.rect(266, 128, 288, 146, K); R.rect(267, 129, 287, 145, H('#2a2a30'));
  // el pupitre de escribir (tablero inclinado), y el banquillo
  R.poligono([[166, 132], [216, 126], [216, 132], [166, 138]], K); R.poligono([[167, 132], [215, 127], [215, 131], [167, 136]], H('#9a6a3a')); R.linea(167, 132, 215, 127, H('#c89a68'));
  R.rect(170, 137, 173, 158, K); R.rect(171, 137, 172, 158, H('#7a5030')); R.rect(208, 131, 211, 158, K); R.rect(209, 131, 210, 158, H('#7a5030')); R.rect(170, 150, 211, 151, H('#6a4428'));
  R.poligono([[180, 128], [198, 126], [199, 130], [181, 132]], H('#f0e8d4')); for (let i = 0; i < 3; i++) R.linea(183, 129 + i, 196, 127 + i, H('#9a8a7a'), 2);
};
const ventanaEstaciones = (t) => {
  const est = (t - P9) / (tTomos + 0.6 - P9) * 4, e = Math.min(5, Math.max(0, est)), fase = Math.floor(e) % 4, nieve = fase === 0, otoño = fase === 3, verano = fase === 1 || fase === 2 || e >= 4.5;
  R.recorte([27, 35, 85, 99]);
  for (let y = 35; y < 100; y++) R.linea(27, y, 85, y, (x) => rampa(nieve && e < 4.5 ? [H('#8a98a8'), H('#a8b4c0'), H('#c8d0d8')] : [H('#5a9ad8'), H('#7ab4e4'), H('#a8d0ee')], (y - 35) / 50, x, y));
  if (!nieve || e >= 4.5) nube(((t * 6) % 80) + 14, 46, 22, [H('#b8c8d8'), H('#e8f0f8'), BL]);
  R.poligono([[27, 84], [85, 80], [85, 99], [27, 99]], nieve && e < 4.5 ? H('#e8eef4') : otoño && e < 4.5 ? H('#a88a3a') : H('#5a9a4a'));
  R.poligono([[60, 82], [66, 70], [72, 81]], H('#a84a2a')); R.poligono([[62, 81], [70, 81], [70, 88], [62, 88]], H('#c85a3a'));
  R.linea(42, 99, 42, 56, BL); R.linea(43, 99, 43, 56, H('#d8d8d0')); for (let y = 60; y < 99; y += 6) R.pset(42 + (y % 2), y, K);
  if (!(nieve && e < 4.5)) for (let i = 0; i < 22; i++) { const a = i * 2.39, rr = 4 + (i % 5) * 2.5, x = ri(42 + Math.cos(a) * rr * 1.3), y = ri(62 + Math.sin(a) * rr); R.pset(x, y, otoño && e < 4.5 ? (i % 2 ? H('#e8a83a') : H('#c85a2a')) : (i % 2 ? H('#5aa84a') : H('#3a8a3a'))); }
  if (nieve && e < 4.5) for (let i = 0; i < 16; i++) { const x = ri(28 + ((i * 37 + t * 8) % 56)), y = ri(36 + ((i * 23 + t * 14) % 62)); R.pset(x, y, BL); }
  if (otoño && e < 4.5) for (let i = 0; i < 5; i++) { const x = ri(32 + ((i * 19 + t * 10) % 50)), y = ri(56 + ((i * 13 + t * 16) % 40)); R.pset(x, y, H('#e8a83a')); }
  R.recorte(null);
  R.rect(55, 34, 56, 100, H('#6a4428')); R.rect(26, 66, 86, 67, H('#6a4428')); for (let y = 36; y < 100; y += 8) { R.pset(40, y, H('#3a2a1a')); R.pset(70, y + 4, H('#3a2a1a')); }
  return verano;
};
const p9 = (t) => {
  fijo('cuarto', fondoCuarto); ventanaEstaciones(t);
  // el fuego de la estufa por la puertecilla y la vela que se gasta
  for (let i = 0; i < 10; i++) { const x = 268 + ((i * 7) % 18), y = 144 - ri((Math.sin(t * 9 + i * 2) * 0.5 + 0.5) * 10); R.linea(x, 145, x, y, i % 3 ? H('#ff7a2a') : H('#ffd070')); }
  { const gasta = tramo(t, P9, P10), hv = ri(lerp(12, 3, gasta)); R.rect(205, 125 - hv, 207, 125, H('#f0ece0')); R.rect(203, 125, 209, 127, H('#c8a040')); const f = Math.sin(t * 11) > 0 ? 1 : 0; R.disco(206, 121 - hv, 2, H('#ffd070')); R.pset(206, 118 - hv - f, H('#fff0c0'));
    R.halo(206, 121 - hv, 18, [H('#a8784a'), H('#c89a68'), H('#e8c088')], 0.45); }
  // los cuatro tomos que llegan a la balda uno tras otro
  for (let i = 0; i < 4; i++) { const ti = tTomos - 0.35 + i * 0.28, a = tramo(t, ti, ti + 0.25); if (a <= 0) continue; const x = 112 + i * 7, y = ri(lerp(70, 97, a * a)); libroLomo(x, y - 21, y, 7, [H('#7a2a1a'), H('#2a4a6a'), H('#5a5a2a'), H('#6a2a4a')][i]); if (a >= 1 && t < ti + 0.6) { R.pset(x - 1, 74, H('#fff0a0')); R.pset(x + 7, 74, H('#fff0a0')); } }
  // los anillos de la Atlántida que salen sobre Uppsala, en el mapa
  { const a = tramo(t, tAtl - 0.1, tAtl + 0.7), cx = 188, cy = 71; if (a > 0) { R.recorte([MAPX0, MAPY0, MAPX1, MAPY1]); for (let i = 0; i < 3; i++) if (a > i * 0.25) R.anillo(cx, cy, 4 + i * 4, i % 2 ? H('#2a6aa8') : H('#e8b830')); R.disco(cx, cy, 2, H('#e8b830'));
    if (t < tAtl + 1.4) for (let i = 0; i < 6; i++) { const b = i * 1.047 + t * 3; R.pset(ri(cx + Math.cos(b) * 18), ri(cy + Math.sin(b) * 16), H('#fff0a0')); } R.recorte(null); } }
  // Rudbeck escribe en el pupitre, señala el mapa y da un saltito; el gato junto a la estufa
  const señala = t > tAtl - 0.5, salta = t > tPais && t < tPais + 0.5 ? ri(Math.sin((t - tPais) / 0.5 * Math.PI) * 4) : 0;
  sombra(150, 162); const a = R.actor(EL.rudbeckAF, 150, 162, t, { dir: 1, sostiene: señala ? false : [178 + ri(Math.sin(t * 7) * 3), 128 + ri(Math.cos(t * 9))], dedo: señala, sonrisa: t > tPais, salto: salta, habla: t > tAtl && t < tPais });
  if (!señala) { const [mx, my] = a.mano; R.linea(mx, my, mx + 3, my - 7, H('#f0ece0')); R.linea(mx + 1, my, mx + 4, my - 7, H('#c8c0b0')); }
  T.gato(R, 236, 158, t, { dir: -1 });
  // el reloj de arena del pupitre, que se da la vuelta en «half his life»
  { const g = tramo(t, tVida, tVida + 0.4), cx = 192, cy = 120, ang = g * Math.PI, ca = Math.cos(ang), sa = Math.sin(ang); const p = (dx, dy) => [ri(cx + dx * ca - dy * sa), ri(cy + dx * sa + dy * ca)];
    R.poligono([p(-3, -5), p(3, -5), p(0, 0)], H('#d8e8f0')); R.poligono([p(0, 0), p(-3, 5), p(3, 5)], H('#d8e8f0')); R.poligono([p(-2, 3), p(2, 3), p(3, 5), p(-3, 5)], H('#e8c070')); R.linea(...p(-4, -6), ...p(4, -6), H('#7a5030')); R.linea(...p(-4, 6), ...p(4, 6), H('#7a5030')); }
};

// ═══ 10 · GAG 4: LA CINTA DE MEDIR QUE NO SE ACABA ═══
const tUpp = u(0.4706), tCap = u(0.5096), tMide = u(0.5689), tCol = u(0.6375);
const p10 = (t) => {
  const cinta = t < tMide ? lerp(0.3, 1, tramo(t, P10, tMide)) : 1 + tramo(t, tMide + 0.2, P11 - 0.3) * 1.05, tira = (t - P10) * 26;
  const g = T.uppsala(R, t, { camara: 'cerca', cinta, tira, carrete: [66, 171] });
  // la coronita sobre la catedral de Uppsala («capital») y el destello en sus agujas («Uppsala»)
  if (t > tUpp && t < tUpp + 1.2) for (let i = 0; i < 4; i++) { const a = (t - tUpp) * 5 + i * 1.571; R.pset(ri(76 + Math.cos(a) * 8), ri(62 + Math.sin(a) * 8), H('#fff0a0')); }
  if (t > tCap) { const a = Math.min(1, (t - tCap) * 4); R.icono('corona', 69, ri(44 - a * 4 + Math.sin(t * 3)), H('#f8c830'), K, 2); }
  // Rudbeck da a la manivela del carrete; el ayudante sujeta la cinta y se asombra de las lazadas
  const car = g.carrete ?? [66, 171], ga = tira * 0.15, mx = ri(car[0] + Math.cos(ga) * 8), my = ri(car[1] + Math.sin(ga) * 8);
  sombra(36, 172); R.actor(EL.rudbeckAF, 36, 172, t, { dir: 1, sostiene: [mx, my], sorpresa: t > tCol, enfado: t > tMide + 0.4 && t < tCol, habla: t > P10 + 0.3 && t < tUpp + 0.8 });
  const xa = 148; sombra(xa, 174); const b = R.actor(EL.ayudanteRudbeckAF, xa, 174, t, { dir: -1, sostiene: t < tCol ? [xa - 1, 164] : false, brazos: t > tCol, sorpresa: t > tCol });
  T.uppsalaDelante(R, t, { camara: 'cerca' });
};

// ═══ 11 · 1702: EL INCENDIO, DE LEJOS Y SIN GENTE ═══
const tFuego = u(0.7797), tArde = u(0.7966), tTomo = u(0.9025);
const fondoNoche = () => {
  for (let y = 0; y < 112; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa([H('#0a0e24'), H('#141a38'), H('#1e2448'), H('#2e2a52'), H('#4a3a5a')], y / 112, x, y));
  // la ciudad en el horizonte: el castillo a la izquierda, casas y la catedral con sus dos agujas
  const sil = H('#0c0c18'), silL = H('#1a1a2a');
  R.rect(70, 84, 128, 112, sil); R.rect(74, 76, 84, 84, sil); R.rect(114, 76, 124, 84, sil); R.poligono([[72, 76], [79, 66], [86, 76]], sil); R.poligono([[112, 76], [119, 66], [126, 76]], sil);
  for (let x = 128; x < 200; x += 8) { const hh = 6 + ((x * 7) % 9); R.rect(x, 112 - hh, x + 7, 112, sil); R.poligono([[x, 112 - hh], [x + 4, 106 - hh], [x + 8, 112 - hh]], sil); }
  R.rect(200, 74, 236, 112, sil); R.rect(204, 50, 212, 74, sil); R.rect(224, 50, 232, 74, sil); R.poligono([[203, 50], [208, 32], [213, 50]], sil); R.poligono([[223, 50], [228, 32], [233, 50]], sil); R.poligono([[212, 74], [218, 62], [224, 74]], silL);
  for (let x = 236; x < 300; x += 9) { const hh = 5 + ((x * 5) % 8); R.rect(x, 112 - hh, x + 8, 112, sil); R.poligono([[x, 112 - hh], [x + 4, 107 - hh], [x + 9, 112 - hh]], sil); }
  for (const [x, y] of [[90, 96], [104, 92], [140, 104], [176, 102], [250, 104], [270, 106]]) R.pset(x, y, H('#e8b860'));
  // el río que refleja, y la orilla de acá: la ladera con hierba, la cerca y el abedul
  R.rect(0, 112, 319, 128, H('#141a30'));
  for (let y = 128; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa([H('#0a1408'), H('#121e10'), H('#1a2a16')], 0.2 + (hs(x >> 2, y >> 2, 51) - 0.5) * 0.5 + (180 - y) * 0.008, x, y));
  for (let x = 0; x < 320; x++) { const y = ri(128 + Math.sin(x * 0.03) * 2); R.pset(x, y, H('#2a3a22')); }
  for (let x = 140; x < 320; x += 16) { R.rect(x, 142 + ((x >> 4) % 2), x + 1, 158, H('#2a2018')); R.pset(x, 142, H('#4a3a28')); } R.linea(140, 148, 319, 146, H('#3a2a1e')); R.linea(140, 152, 319, 151, H('#3a2a1e'));
  R.rect(22, 40, 25, 180, H('#c8c8c0')); R.rect(24, 40, 25, 180, H('#8a8a84')); for (let y = 50; y < 180; y += 7) R.rect(22 + (y % 3), y, 23 + (y % 3), y, K);
  for (const [y, d, l] of [[60, 1, 22], [76, -1, 18], [92, 1, 26], [108, -1, 14], [52, -1, 12]]) { R.linea(24, y, 24 + d * l, y - 8, H('#6a6a64')); for (let i = 0; i < 14; i++) { const x = ri(24 + d * (6 + hs(i, y, 67) * l)), yy = ri(y - 4 - hs(i, y, 68) * 10 + i % 3 * 3); R.pset(x, yy, H('#1a2a16')); R.pset(x + 1, yy + 1, H('#24361c')); } }
  for (const [x, w] of [[60, 26], [100, 18], [210, 30], [288, 24]]) { for (let i = 0; i < w; i++) { const hh = ri(6 + Math.sin(i * 0.5) * 3 + hs(i, x, 69) * 3); R.linea(x + i, 162, x + i, 162 - hh, (i % 3) ? H('#0e180c') : H('#16241a')); } }
  R.poligono([[150, 132], [190, 124], [240, 133]], H('#141e12')); R.poligono([[250, 134], [280, 128], [319, 134]], H('#141e12'));
};
const p11 = (t) => {
  fijo('noche', fondoNoche);
  const inc = tramo(t, tFuego - 0.3, tArde + 1.2);
  // las estrellas que titilan (fuera de la esquina de Atom) y la luna que el humo va tapando
  for (let i = 0; i < 40; i++) { const x = ri(hs(i, 1, 61) * 318), y = ri(hs(i, 2, 61) * 80); if (x > 274 && y < 48) continue; if (Math.sin(t * 2 + i * 1.7) > 0.2 - inc * 0.6) R.pset(x, y, i % 5 ? H('#c8d0f0') : BL); }
  R.disco(40, 30, 8, H('#e8e4d0')); R.disco(43, 28, 7, H('#141a38'));
  // el resplandor naranja sobre la ciudad
  if (inc > 0) for (let y = 20; y < 128; y++) for (let x = 60; x < 300; x++) { const d = Math.hypot((x - 190) / 120, (y - 100) / 60); const f = (1 - d) * inc * 0.9; if (f > bay(x, y) * 0.9 + 0.05) { const c = R.pget(x, y); if (c !== H('#0c0c18') && c !== H('#1a1a2a')) tiñe(x, y, f > 0.5 ? H('#ff8a3a') : H('#c84a2a'), 0.35 + f * 0.3); } }
  // las llamitas en los tejados, el humo que se va a la izquierda y las chispas
  if (inc > 0) { for (let i = 0; i < 18; i++) { const x = 120 + i * 9 + ((i * 7) % 5), base = 104 - ((i * 13) % 9), hh = ri((2 + (i % 4) * 2) * inc * (0.7 + 0.3 * Math.sin(t * 9 + i))); if (hs(i, 4, 63) > inc + 0.2) continue; R.linea(x, base, x, base - hh, H('#ff7a2a')); R.pset(x, base - hh, H('#ffd070')); R.pset(x + 1, base - ri(hh / 2), H('#ffb040')); }
    for (let i = 0; i < 60; i++) { const a = ((t * 0.1 + hs(i, 7, 66)) % 1), sx = [150, 172, 196, 218, 244][i % 5], dr = Math.sin(a * 5 + i * 1.3) * (4 + a * 10), x = ri(sx - a * (70 + (i % 4) * 12) + dr), y = ri(102 - a * (56 + (i % 3) * 8)), rr = 3 + a * (5 + (i % 3) * 2); if (a > inc * 1.1 || (x > 266 && y < 54) || y < 30) continue;
      const dens = 0.9 * (1 - a * 0.6), cS = mez(H('#2a2224'), H('#8a5040'), 0.5 * (1 - a)), cL = mez(H('#4a3c3c'), H('#d88a5a'), 0.6 * (1 - a));
      for (let yy = -rr; yy <= rr; yy++) for (let xx = -rr; xx <= rr; xx++) { const d = Math.hypot(xx, yy) / rr; if (d > 1 || bay(x + xx, y + yy) > dens * (1 - d * d * 0.6)) continue; const py = y + yy, px = x + xx; if (py < 26 || (px > 266 && py < 50)) continue; tiñe(px, py, xx + yy < -rr * 0.4 ? cL : cS, 0.7); } }
    for (let i = 0; i < 12; i++) { const a = ((t * 0.5 + i / 12) % 1), x = ri(150 + (i * 23) % 100 + Math.sin(t * 3 + i) * 4 - a * 20), y = ri(104 - a * 50); if (Math.floor(t * 8 + i) % 3) R.pset(x, y, H('#ffd070')); } }
  // el reflejo del fuego en el río, que tiembla
  for (let y = 113; y < 128; y += 2) for (let x = 100; x < 280; x += 1) if (Math.sin(x * 0.4 + t * 5 + y) > 0.6 && hs(x >> 3, y, 65) < inc) R.pset(x + ri(Math.sin(t * 3 + y) * 2), y, (x + y) % 3 ? H('#c85a2a') : H('#ffb040'));
  // la lechuza en el poste de la cerca, que gira la cabeza
  { const x = 156, y = 140, mira = Math.sin(t * 0.9) > 0 ? 1 : -1; R.rect(x - 3, y - 7, x + 3, y, H('#5a4a3a')); R.rect(x - 2, y - 10, x + 2, y - 7, H('#6a5a48')); R.pset(x - 1 + (mira > 0 ? 1 : 0), y - 9, H('#ffd070')); R.pset(x + 1 + (mira > 0 ? 1 : 0), y - 9, H('#ffd070')); R.pset(x - 2, y - 11, H('#6a5a48')); R.pset(x + 2, y - 11, H('#6a5a48')); }
  // la hierba de la orilla al viento
  for (let x = 0; x < 320; x += 5) { const y = 168 + (x * 7) % 12, a = ri(Math.sin(t * 2 + x * 0.1) * 1.5); R.linea(x, y, x + a, y - 5, H('#2a3a22')); R.pset(x + a, y - 5, H('#3a5a2a')); }
  // las hojas del último tomo, que vuelan ardiendo desde la ciudad hacia aquí
  for (let i = 0; i < 6; i++) { const a = tramo(t, tTomo - 0.6 + i * 0.32, tTomo + 1.6 + i * 0.32); if (a <= 0 || a >= 1) continue;
    const x = lerp(200 - i * 14, 50 + i * 42, a) + Math.sin(t * 3 + i) * 6, y = lerp(96, 156 - (i % 3) * 20, a) - Math.sin(a * Math.PI) * 50, s = 2 + a * 10, ang = t * (2 + i * 0.4) + i;
    const ca = Math.cos(ang), sa = Math.sin(ang) * 0.5, q = [[-s, -s * 0.7], [s, -s * 0.7], [s, s * 0.7], [-s, s * 0.7]].map(([dx, dy]) => [x + dx * ca - dy * sa, y + dx * sa + dy * ca * (0.4 + 0.6 * Math.abs(Math.cos(t * 4 + i)))]);
    if (q.some(([qx, qy]) => qx > 270 && qy < 48)) continue;
    R.poligono(q, H('#e8dcc0')); for (let j = 0; j < 4; j++) { const [qx, qy] = q[j], [qx2, qy2] = q[(j + 1) % 4]; R.linea(ri(qx), ri(qy), ri(qx2), ri(qy2), j === (i % 4) ? H('#ffb040') : H('#8a5a3a')); }
    if (s > 4) R.linea(ri(x - s * 0.5 * ca), ri(y - s * 0.5 * sa), ri(x + s * 0.4 * ca), ri(y + s * 0.4 * sa), H('#9a8a7a'), 2); }
  if (t > tArde && t < tArde + 0.3) tiñe(190, 90, H('#ffd070'), 0.5);
};

const año = (t) => t < P2 ? 2026 : t < P8 ? 1665 : t < P11 ? 1679 : 1702;
const efectos = [[tVuela1 + 0.05, 'whoosh'], [tLlega1, 'bip'], [tLlega2, 'bip'],
  [P2 + 0.4, 'pasos'], [tFosil, 'golpecito'], [tIman, 'tic'], [tMaq, 'maquina'],
  [P4 + 0.2, 'papel'], [tIsla, 'brillo'], [tNorte - 0.7, 'lapiz'], [tNorte + 0.05, 'tic'], [tPorque, 'pop'],
  [tEgip, 'brillo'], [tSo + 0.1, 'pajaros'],
  [tGira, 'whoosh'], [tGira + 1.06, 'chof'], [tGira + 1.24, 'golpecito'], [tGira + 1.42, 'toc'],
  [P8 + 0.3, 'pasos'], [tTomos, 'golpecito'], [tAtl, 'brillo'], [tCap, 'brillo'], [tMide, 'carro'], [tCol, 'boing'],
  [tFuego, 'rafaga'], [tArde, 'campana'], [tTomo, 'viento']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11]], { cartela: '1665', efectos, año });
''')
