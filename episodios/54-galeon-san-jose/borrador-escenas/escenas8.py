E = {}
E['sj-tribunal'] = ('El tribunal', '''// SJ-TRIBUNAL (frases 23–25), 2022–2026, sin cartela. Trece planos:
// 1. la oficina de la empresa (2022): el dueño entra, mira la gráfica con la mitad tachada y tira el bolígrafo al escritorio
//    en «took away its half»;  2. las tres sillas altas de espaldas: dos manos ponen en la mesa el maletín y la banderita
//    de Colombia («takes Colombia»), Atom baja entre las sillas en «arbitration» y el maletín golpetea en «repeating»;
// 3. la mesa de los abogados: el abogado de la empresa abre los brazos y el pliego se desenrolla con el montón en
//    «twenty billion»; una raya roja lo parte por la mitad en «half»; la abogada de Colombia levanta el dedo en «But» y
//    el montón empieza a encoger en «shrinking»;  4. la sala entera: el montón encoge a escalones (con el contorno del
//    de antes) en «November 2026», «word», «now asks» y «six point six»; las cajas crecen; la barra pasa a 2026;
// 5. la carta en corte: Atom clava la punta de la cinta en el bajo de 1982 («1982»), el 200 de la escala se enciende
//    («two hundred») y señala el galeón a 600 m («deep»);  6. el bajo pintado: Atom echa la cinta pendiente abajo, sale el
//    600 («six hundred») y la cinta se le enreda («and that its robots»);  7. el ROV pasa con su foco por las rocas
//    («rocks») y la cesta de dragado («basket»); Atom le cuelga la etiqueta 1981;  8. la cesta de cerca: la cruz roja de
//    1982 tiembla y se corre («measured wrong») y se queda sin posarse; Atom piensa («hasn't decided yet»);
// 9. Cádiz de tarde: la popa del San José, el escudo real brilla («still Spanish») y suena la salva de cortesía
//    («warship»);  10. la mesa de las partes, solo España y el tejido andino: la banderita de España se inclina ante la
//    corona («grave») y Atom señala la veta de plata («Bolivia»);  11. Portobelo: la recua de mulas con la plata de los
//    Andes llega a la aduana; el arriero se vuelve hacia los montes en «ancestors»;  12. la puerta del arbitraje: los
//    dos llaman («asked to join») y la árbitra cierra con suavidad («turned away»);  13. GAG DE LA TARTA: Atom reparte
//    una tarta-galeón entre las cuatro banderitas y su platito se queda siempre vacío.''', r'''
const AT = T.AT;
const a = (f) => en('arbitraje', f), b = (f) => en('responde', f), c = (f) => en('espana', f);
const P2 = a(0.2418), P3 = a(0.4582), P4 = a(0.7297), P5 = b(-0.008), P6 = b(0.2763), P7 = b(0.5047), P8 = b(0.7471);
const P9 = c(-0.0076), P10 = c(0.2368), P11 = c(0.4911), P12 = c(0.7105), P13 = c(0.9099);
const mezcla = (x, d, u) => { const r = x & 255, g = (x >> 8) & 255, bb = (x >> 16) & 255; return (0xff000000 | (Math.round(bb + (((d >> 16) & 255) - bb) * u) << 16) | (Math.round(g + (((d >> 8) & 255) - g) * u) << 8) | Math.round(r + ((d & 255) - r) * u)) >>> 0; };
const K = hex('#141018'), BLANCO = hex('#fff8e8');
const sombra = (x, y, w) => { for (let i = -w; i <= w; i++) { const X = Math.round(x + i), Y = Math.round(y); R.pset(X, Y, mezcla(R.pget(X, Y), K, Math.abs(i) > w - 2 ? 0.25 : 0.45)); } };
// un banco de pececillos plateados que cruza el agua (n peces, v px/s; v < 0 hacia la izquierda)
const banco = (t, y, x0, n, v) => { for (let k = 0; k < n; k++) { const X = Math.round(((x0 + t * v + (k % 3) * 9 + k * 5) % 380 + 380) % 380 - 30), Y = Math.round(y + (k % 4) * 4 - (k % 2) * 3 + Math.sin(t * 3 + k) * 1.5), d = v > 0 ? 1 : -1;
  R.rect(X - 2, Y, X + 2, Y, hex('#a8c8e0')); R.pset(X + 2 * d, Y, hex('#e8f4ff')); R.pset(X - 3 * d, Y - 1, hex('#6a90b0')); R.pset(X - 3 * d, Y + 1, hex('#6a90b0')); R.pset(X - 1, Y + 1, hex('#5a7a98')); } };
// la zona de Atom (x 278–318, y 4–44) en calma: se acerca al tono medio de la pared (las vetas y listones se apagan)
const calma = () => { let r = 0, g = 0, bb = 0, n = 0; for (let Y = 4; Y <= 44; Y += 4) for (let X = 278; X <= 318; X += 4) { const px = R.pget(X, Y); r += px & 255; g += (px >> 8) & 255; bb += (px >> 16) & 255; n++; }
  const m = (0xff000000 | (Math.round(bb / n) << 16) | (Math.round(g / n) << 8) | Math.round(r / n)) >>> 0;
  const luz = mezcla(m, hex('#fff4dc'), 0.12);
  for (let Y = 0; Y <= 52; Y++) for (let X = 266; X <= 319; X++) { const d = Math.hypot(X - 298, (Y - 24) * 1.1), e = Math.max(0, Math.min(1, (30 - d) / 12)); if (e > 0) R.pset(X, Y, mezcla(R.pget(X, Y), luz, e * 0.62)); } };
// el bolígrafo del dueño (7 px, azul con capuchón dorado) en (x, y), inclinado
const boli = (x, y, ang = -0.6) => { const dx = Math.cos(ang), dy = Math.sin(ang); for (let k = -4; k <= 4; k++) { const X = Math.round(x + dx * k), Y = Math.round(y + dy * k); R.pset(X, Y, k > 2 ? hex('#f0c040') : k < -3 ? hex('#c8ccd4') : hex('#3a50c0')); R.pset(X, Y + 1, K); } };
// la cruz roja de las coordenadas (13 px), con su contorno
const cruz = (x, y, r = 6, c1 = hex('#e03028')) => { x = Math.round(x); y = Math.round(y);
  for (const s of [-1, 1]) { R.linea(x - r - 1, y - (r + 1) * s, x + r + 1, y + (r + 1) * s, K); R.linea(x - r, y - (r + 1) * s, x + r, y + (r + 1) * s, K); R.linea(x - r - 1, y - r * s, x + r - 1, y + r * s, K); }
  for (const s of [-1, 1]) { R.linea(x - r, y - r * s, x + r, y + r * s, c1); R.linea(x - r + 1, y - r * s, x + r, y + (r - 1) * s, c1); }
  R.pset(x - r + 1, y - r + 1, hex('#ff9a80')); R.pset(x + r - 2, y - r + 1, hex('#ff9a80')); };
// una banderita que una mano pone en la mesa (llega desde abajo a la derecha o a la izquierda, la deja y se va)
const ponBandera = (t, t0, parte, bx, by, manga, lado, o = {}) => {
  if (t < t0 - 0.7) return;
  const lleg = tramo(t, t0 - 0.7, t0), vete = tramo(t, t0 + 0.3, t0 + 0.9), x = Math.round(bx + lado * 22 * (1 - lleg)), y = Math.round(by - 12 * (1 - lleg));
  if (lleg >= 1) sombra(bx, by + 1, 7);
  T.c_banderita(R, x, y, t, { parte, escala: 1.5, dir: -lado, ...o });
  if (vete < 1) { const hx = x + lado * 3 + lado * 30 * vete, hy = y - 10 + 50 * vete; T.brazo(R, hx + lado * 40, 196, hx, hy, manga, -lado, { codo: [hx + lado * 26, hy + 26] }); }
};

// 1 · LA OFICINA DE LA EMPRESA (2022): la gráfica con la mitad tachada; el dueño entra, la mira y tira el bolígrafo
const TIRA = a(0.1756);
const p1 = (t) => {
  T.partes(R, t, { encuadre: 'oficina', tarta: 0 });
  // la mitad de la empresa, tachada con rotulador rojo
  for (const [x0, y0, x1, y1] of [[63, 72, 77, 96], [77, 72, 63, 96]]) { R.linea(x0, y0 + 1, x1, y1 + 1, hex('#7a1410')); R.linea(x0, y0, x1, y1, hex('#d82820')); R.linea(x0 + 1, y0, x1 + 1, y1, hex('#d82820')); }
  const u = tramo(t, 0.25, 2.3), x = Math.round(lerp(-14, 94, u)), anda = u > 0 && u < 1;
  const mira = t > 2.45 && t < TIRA - 0.15, conBoli = t < TIRA;
  const r = R.actor(EL.duenoSJ, x, 164, t, { dir: mira ? -1 : 1, anda, enfado: t > a(0.1495) && t < P2, habla: t > 2.9 && t < 4.1 && Math.sin(t * 9) > 0, sostiene: conBoli && !anda ? true : false, brazos: t > TIRA + 0.55 && t < TIRA + 1.25, triste: t > TIRA + 1.25 });
  sombra(x + 7, 165, 7);
  if (conBoli && !anda) boli(r.mano[0], r.mano[1] - 1, mira ? 0.6 : -0.6);
  if (t > TIRA - 0.1 && t < TIRA + 1.0) R.bocadillo(x + 8, 128, { icono: '!' });
  T.partesDelante(R, t, { encuadre: 'oficina' });
  // el portátil de 2022 en el escritorio (la gráfica que baja en su pantalla)
  R.rect(176, 127, 191, 137, K); R.rect(177, 128, 190, 136, hex('#1c2a44')); for (let i = 0; i < 12; i++) R.pset(178 + i, 130 + Math.round(i * 0.45) + (Math.floor(t * 2) % 2 && i === 11 ? 1 : 0), hex('#e05a40'));
  R.rect(174, 137, 193, 139, K); R.rect(175, 137, 192, 138, hex('#9aa0ac')); R.rect(175, 137, 192, 137, hex('#c8ccd4'));
  // el bolígrafo vuela al escritorio y rebota
  if (t >= TIRA) { const v = tramo(t, TIRA, TIRA + 0.42), x0 = 106, y0 = 146, x1 = 162, y1 = 137, rb = t > TIRA + 0.42 ? Math.max(0, Math.sin((t - TIRA - 0.42) * 18) * 3 * Math.max(0, 1 - (t - TIRA - 0.42) * 3)) : 0;
    if (v > 0 && v < 1) for (let k = 1; k <= 4; k++) { const w = Math.max(0, v - k * 0.06); R.pset(Math.round(lerp(x0, x1, w)), Math.round(lerp(y0, y1, w) - Math.sin(w * Math.PI) * 18), mezcla(hex('#ffffff'), hex('#b08060'), k / 5)); }
    boli(lerp(x0, x1, v), lerp(y0, y1, v) - Math.sin(v * Math.PI) * 18 - rb, v < 1 ? v * 9 : 0.15);
    if (t > TIRA + 0.42 && t < TIRA + 0.7) for (const d of [-1, 1]) { R.pset(162 + d * 6, 133, BLANCO); R.pset(162 + d * 8, 131, BLANCO); } }
};

// 2 · LAS TRES SILLAS QUE ESPERAN: dos manos ponen el maletín y la bandera de Colombia; Atom baja entre las sillas
const PONE1 = a(0.2546), PONE2 = a(0.2681) + 0.35, LLEGA = a(0.3216), REPITE = a(0.3784);
const p2 = (t) => {
  T.tribunal(R, t, { encuadre: 'arbitraje', camara: 'sillas' });
  const u = tramo(t, P2 + 0.2, LLEGA), ax = u < 1 ? lerp(-16, 125, u) : 125, ay = u < 1 ? lerp(58, 30, Math.sin(u * Math.PI * 0.9)) + u * 40 : 70 + Math.sin(t * 2.2) * 3;
  AT.luciernaga(R, ax, ay, t, { dir: t > REPITE ? -1 : 1, cara: t > LLEGA && t < LLEGA + 0.8 ? 'sorpresa' : t > REPITE ? 'normal' : 'sonrisa' });
  const toc = t > REPITE && t < REPITE + 1.3 ? (Math.floor((t - REPITE) * 6) % 2 ? 0.8 : 0) : 0;
  ponBandera(t, PONE1, 'empresa', 52, 172, '#8a8e96', 1, { llama: toc });
  ponBandera(t, PONE2, 'colombia', 270, 172, '#26305a', 1);
};

// 3 · LA MESA DE LOS ABOGADOS: el pliego se desenrolla con el montón; la raya de la mitad; empieza a encoger
const VEINTE = a(0.465), MITAD = a(0.5456), PERO = a(0.6389), ENCOGE = a(0.6949);
const p3 = (t) => {
  const des = tramo(t, VEINTE - 0.05, VEINTE + 0.7), m = 1 - 0.16 * tramo(t, ENCOGE, P4 - 0.05);
  T.tribunal(R, t, { encuadre: 'arbitraje', camara: 'cerca', despliega: des, monton: m, carpetas: 0.45 });
  // la mitad que pide: una raya roja de rotulador parte el montón y su mitad derecha se aviva
  if (t > MITAD) { const v = tramo(t, MITAD, MITAD + 0.6), y0 = 56, y1 = 110, ye = Math.round(lerp(y0, y1, v)), on = t < ENCOGE;
    if (on) for (let Y = 58; Y < 110; Y++) for (let X = 215; X < 252; X++) { const px = R.pget(X, Y), r = px & 255, g = (px >> 8) & 255, bb = (px >> 16) & 255; if (r > 150 && g > 100 && bb < 110) R.pset(X, Y, mezcla(px, hex('#fff2a0'), 0.35 + 0.15 * Math.sin(t * 8))); }
    for (let Y = y0; Y <= ye; Y++) if (Y % 6 < 4) { R.pset(214, Y, hex('#d82820')); R.pset(213, Y, hex('#9a1810')); } }
  const ab = R.actor(EL.abogadaSJ, 40, 164, t, { dir: 1, dedo: t > PERO && t < PERO + 1.1, habla: t > PERO && t < PERO + 0.9 && Math.sin(t * 9) > 0, sonrisa: t > ENCOGE + 0.2 });
  sombra(47, 165, 7);
  const vuelve = t > PERO + 0.35 && t < ENCOGE + 0.1;
  R.actor(EL.abogadoSJ, 98, 170, t, { dir: vuelve ? -1 : 1, brazos: t > VEINTE - 0.1 && t < VEINTE + 1.0, sonrisa: t < PERO, dedo: t > MITAD - 0.1 && t < MITAD + 1.2, habla: t > VEINTE + 1.0 && t < MITAD - 0.2 && Math.sin(t * 8) > 0, sorpresa: t > ENCOGE + 0.1 });
  sombra(105, 171, 8);
  T.tribunalDelante(R, t, { encuadre: 'arbitraje', camara: 'cerca' });
};

// 4 · LA SALA DEL ARBITRAJE: el montón encoge a escalones; las cajas crecen; 2026
const ESC = [[a(0.7475), 0.84, 0.66], [a(0.8222), 0.66, 0.52], [a(0.8858), 0.52, 0.41], [a(0.9232), 0.41, 0.33]];
const p4 = (t) => {
  let m = 0.84; for (const [t0, m0, m1] of ESC) if (t > t0) m = lerp(m0, m1, tramo(t, t0, t0 + 0.35));
  const carp = lerp(0.45, 1, tramo(t, P4 + 0.3, P5 - 0.6));
  T.tribunal(R, t, { encuadre: 'arbitraje', monton: m, carpetas: carp }); calma();
  // al fondo, el conserje sale por la puerta con otra caja de archivo
  const v = tramo(t, P4 + 0.4, P4 + 3.2), w = tramo(t, P4 + 4.0, P4 + 6.2), cx = Math.round(lerp(34, 80, v) - lerp(0, 50, w));
  if (cx > 22) { const r = R.actor(EL.conserje, cx, 120, t, { dir: w > 0 ? -1 : 1, anda: (v > 0 && v < 1) || (w > 0 && w < 1), sostiene: w === 0 }); if (w === 0) { const [hx, hy] = r.mano; R.rect(hx - 4, hy - 5, hx + 5, hy + 1, K); R.rect(hx - 3, hy - 4, hx + 4, hy, hex('#c8a878')); R.rect(hx - 3, hy - 4, hx + 4, hy - 4, hex('#e0c898')); R.rect(hx - 1, hy - 2, hx + 2, hy - 2, hex('#6a5030')); } }
  // los abogados detrás de sus mesas (asoman cabeza y hombros)
  const paso = ESC.some(([t0]) => t > t0 && t < t0 + 0.6);
  R.actor(EL.duenoSJ, 60, 144, t, { dir: 1, triste: t > ESC[3][0], habla: t > P4 + 0.6 && t < P4 + 1.6 && Math.sin(t * 8) > 0 });
  R.actor(EL.abogado2, 100, 144, t, { dir: -1, habla: t > P4 + 0.9 && t < P4 + 1.8 && Math.sin(t * 7) > 0, sorpresa: paso });
  R.actor(EL.abogadaSJ, 174, 144, t, { dir: 1, dedo: t > ESC[1][0] && t < ESC[1][0] + 0.9, sonrisa: t > ESC[3][0] + 0.3 });
  T.tribunalDelante(R, t, { encuadre: 'arbitraje', carpetas: carp });
  // el abogado de la empresa, de pie junto al caballete, toca el pliego en cada escalón
  R.actor(EL.abogadoSJ, 216, 160, t, { dir: 1, dedo: paso, habla: !paso && t > ESC[2][0] && t < ESC[3][0] && Math.sin(t * 8) > 0 });
  sombra(223, 161, 8);
};

// 5 · LA CARTA EN CORTE: Atom clava la punta de la cinta en el bajo de 1982; el 200; señala el galeón a 600 m
const CLAVA = b(0.0736), DOSC = b(0.2041), HONDO = b(0.2451);
const p5 = (t) => {
  const g = T.carta(R, t, { encuadre: 'corte', abre: 1 });
  const ida = tramo(t, P5 + 0.2, CLAVA - 0.2), vuelta = tramo(t, CLAVA + 0.3, CLAVA + 1.6);
  const x = Math.round(t < CLAVA ? lerp(110, 100, ida) : lerp(100, 112, vuelta)), anda = (ida > 0 && ida < 1) || (vuelta > 0 && vuelta < 1);
  const dir = t > HONDO ? 1 : t > DOSC || (t < CLAVA && ida > 0) ? -1 : 1;
  const r = AT.atom(R, x, 89, t, { pose: anda ? 'camina' : t > DOSC ? 'senala' : 'sostiene', dir, cara: t > HONDO ? 'sorpresa' : t > CLAVA ? 'sonrisa' : 'normal' });
  const punta = t < CLAVA ? [r.mano[0] - 4, r.mano[1] + 6] : [96, 89];
  T.c_gag(R, 0, 0, t, { que: 'cinta', de: r.mano, a: punta });
  if (t > CLAVA) { const k = (t - CLAVA) % 1.2; if (t < CLAVA + 2.4) R.anillo?.(96, 89, 3 + k * 8, hex('#e83a28')); }
  // el 200 de la escala se enciende y la guía se ilumina hasta el bajo
  if (t > DOSC) { const on = Math.floor((t - DOSC) * 4) % 2 === 0 || t > DOSC + 1.2, v = tramo(t, DOSC, DOSC + 0.6);
    if (on) { R.rect(21, 83, 40, 83, hex('#ffd040')); R.rect(21, 93, 40, 93, hex('#ffd040')); R.rect(21, 83, 21, 93, hex('#ffd040')); R.rect(40, 83, 40, 93, hex('#ffd040')); }
    for (let X = 42; X < lerp(42, 82, v); X += 3) R.pset(X, 88, hex('#ffd040')); }
  // a 600 m, el galeón: un anillo que late cuando Atom lo señala
  if (t > HONDO) { const k = ((t - HONDO) * 1.4) % 1; for (let i = 0; i < 40; i++) { const an = (i / 40) * Math.PI * 2; R.pset(Math.round(240 + Math.cos(an) * (10 + k * 12)), Math.round(162 + Math.sin(an) * (5 + k * 6)), hex('#ffd040')); } }
  T.cartaDelante(R, t, { encuadre: 'corte', abre: 1 });
};

// 6 · EL BAJO PINTADO: Atom echa la cinta pendiente abajo, el 600, y se le enreda
const SEIS = b(0.3598), ENREDA = b(0.4287);
const p6 = (t) => {
  const g = T.carta(R, t, { encuadre: 'corte', camara: 'cerca' });
  banco(t, 60, 52, 9, 16); banco(t + 3.1, 150, 84, 6, -11);
  const x = 228, s = g.suelos ? g.suelos(x) : 150, tira = Math.sin(t * 7) > 0 && t < ENREDA;
  const r = AT.atom(R, x, s, t, { pose: t > ENREDA + 0.2 ? 'brazos' : 'sostiene', dir: 1, cara: t > ENREDA ? (t > ENREDA + 1.0 ? 'triste' : 'sorpresa') : 'normal' });
  const [hx, hy] = r.mano, hy2 = hy + (tira ? 2 : 0);
  T.c_gag(R, 0, 0, t, { que: 'cinta', de: [hx, hy2], a: [184, 150] });
  const baja = tramo(t, P6, P6 + 1.4);
  T.c_gag(R, 0, 0, t, { que: 'cinta', de: [hx, hy2], a: [Math.round(lerp(hx + 8, 312, baja)), Math.round(lerp(hy2 + 6, 196, baja))], enreda: tramo(t, ENREDA, ENREDA + 1.0) });
  T.cartaDelante(R, t, { encuadre: 'corte', camara: 'cerca' });
  if (t > SEIS) { const on = Math.floor((t - SEIS) * 3) % 2 === 0 || t > SEIS + 1; if (on) { R.numero('600', 258, 172, { tam: 16 }); for (let k = 0; k < 7; k++) R.rect(306 - (6 - k), 160 + k, 306 + (6 - k), 160 + k, k === 6 ? K : hex('#ffd040')); } }
};

// 7 · EL FONDO A 200 m: el ROV pasa por las rocas y la cesta de 1981; Atom le cuelga la etiqueta
const ROCAS = b(0.5089), CESTA = b(0.5742), N1981 = b(0.6459);
const rovU = (t) => t < CESTA ? lerp(0.18, 0.5, tramo(t, P7, CESTA)) : t < N1981 + 0.6 ? lerp(0.5, 0.56, (t - CESTA) / (N1981 + 0.6 - CESTA)) : lerp(0.56, 1, tramo(t, N1981 + 0.6, P8 + 0.3));
const p7 = (t) => {
  const g = T.fondoMar(R, t, { encuadre: 'somero', rov: rovU(t) });
  const [rx, ry] = g.rov ?? [-50 + 420 * rovU(t), 74];
  const baja = tramo(t, CESTA - 0.2, CESTA + 0.7), sube = tramo(t, N1981 + 0.7, N1981 + 1.6);
  const ax = lerp(lerp(rx - 34, 194, baja), rx - 30, sube), ay = lerp(lerp(ry - 6, 116, baja), ry - 4, sube) + Math.sin(t * 2.4) * 2;
  if (t > N1981) { const v = tramo(t, N1981, N1981 + 0.3), tx = 200, ty = 132;
    R.linea(194, 126, tx, Math.round(ty - 6 * v), hex('#c8c0a8')); R.rect(tx - 9, ty - 4, tx + 10, ty + 5, K); R.rect(tx - 8, ty - 3, tx + 9, ty + 4, hex('#efe6c8')); R.rect(tx - 8, ty + 4, tx + 9, ty + 4, hex('#b8ac88'));
    R.numero('1981', tx - 7, ty + 3, { color: hex('#2a2a3a'), sombra: false }); }
  AT.luciernaga(R, ax, ay, t, { dir: baja > 0 && sube < 1 ? 1 : 1, cara: t > N1981 && t < N1981 + 0.8 ? 'sonrisa' : t > CESTA && t < N1981 ? 'sorpresa' : 'normal' });
  T.fondoMarDelante(R, t, { encuadre: 'somero' });
};

// 8 · LA CESTA DE CERCA: la cruz de 1982 tiembla, se corre y no se posa; Atom piensa
const DICE = b(0.769), MAL = b(0.8417), NODEC = b(0.9386);
const p8 = (t) => {
  const g = T.fondoMar(R, t, { encuadre: 'somero', camara: 'cerca' });
  const tiembla = t > DICE + 0.3 && t < MAL ? Math.sin(t * 40) * 1.5 : 0, corre = tramo(t, MAL - 0.1, MAL + 0.8);
  const cx = lerp(150, 206, corre) + tiembla + (t > NODEC ? Math.sin(t * 2.3) * 6 : 0), cy = lerp(70, 58, corre) + Math.sin(t * 1.7) * 2.5;
  // la sombra borrosa de la cruz sobre la cesta, que nunca se pega
  for (let i = -6; i <= 6; i++) { const X = Math.round(cx + i), Y = Math.round(cy + 30); if ((X + Y) & 1) R.pset(X, Y, mezcla(R.pget(X, Y), K, 0.35)); }
  if (corre > 0) for (let k = 0; k < 10; k++) { const u = k / 10; if (u < corre) R.pset(Math.round(lerp(150, cx, u)), Math.round(lerp(70, cy, u) + Math.sin(u * 6) * 2), hex('#e86a58')); }
  { const k = (t * 0.9) % 1; for (let i = 0; i < 48; i++) if (i % 3) { const an = i / 48 * Math.PI * 2; R.pset(Math.round(cx + Math.cos(an) * (11 + k * 5)), Math.round(cy + Math.sin(an) * (11 + k * 5)), mezcla(hex('#ff8a70'), hex('#2a5a8a'), k)); } }
  cruz(cx, cy, 8);
  if (t > NODEC) R.bocadillo(Math.round(cx + 18), Math.round(cy - 6), { icono: '?' });
  AT.atom(R, 54, 160, t, { pose: t > NODEC ? 'piensa' : t > MAL - 0.1 ? 'senala' : 'quieto', dir: 1, cara: t > MAL && t < NODEC ? 'sorpresa' : 'normal' });
  sombra(54, 161, 6);
  T.fondoMarDelante(R, t, { encuadre: 'somero', camara: 'cerca' });
};

// 9 · CÁDIZ, LA POPA DEL SAN JOSÉ DE TARDE: el escudo real brilla y suena la salva de cortesía
const SIGUE = b(0) * 0 + c(0.1166), GUERRA = c(0.1964);
const p9 = (t) => {
  T.cadiz(R, t, { camara: 'cerca', luz: 'tarde' });
  // el brillo que barre el escudo real (81, 54)
  if (t > SIGUE && t < SIGUE + 0.9) { const k = (t - SIGUE) / 0.9, x0 = Math.round(66 + k * 32); for (let j = -14; j <= 14; j++) for (const d of [0, 1, 2]) { const X = x0 + d + Math.round(j * 0.4), Y = 54 + j; const px = R.pget(X, Y); R.pset(X, Y, mezcla(px, hex('#fff6c8'), d === 1 ? 0.7 : 0.4)); } }
  // la salva: humo blanco de una porta del costado
  if (t > GUERRA) { const k = t - GUERRA; for (let i = 0; i < 9; i++) { const rr = 2 + k * (4 + i % 3) , px = 200 + i * 3 + k * 10, py = 126 - k * 6 - (i % 4) * 2; R.disco(Math.round(px), Math.round(py), Math.max(1, Math.min(7, rr)), mezcla(hex('#f0ece4'), hex('#c8a0a8'), 0.3 + (i % 3) * 0.1)); } if (k < 0.15) R.disco(196, 128, 4, hex('#fff0a0')); }
  T.cadizDelante(R, t, { camara: 'cerca', luz: 'tarde' });
  const v = tramo(t, P9 + 0.2, SIGUE - 0.2), mx = Math.round(lerp(-12, 96, v));
  R.actor(EL.marineroSJ, mx, 176, t, { dir: 1, anda: v > 0 && v < 1, dedo: t > SIGUE && t < SIGUE + 1.3, sonrisa: t > GUERRA + 0.3 }); sombra(mx + 7, 177, 7);
  const tira = t < GUERRA && Math.sin(t * 5) > 0;
  R.actor(EL.marinero2SJ, 226, 176, t, { dir: t > GUERRA ? -1 : 1, sostiene: t < GUERRA ? [240, tira ? 160 : 163] : false, sorpresa: t > GUERRA && t < GUERRA + 0.6, sonrisa: t > GUERRA + 0.6 }); sombra(233, 177, 7);
};

// 10 · LA MESA DE LAS PARTES (solo los dos de fuera del arbitraje): la banderita de España se inclina ante la corona;
// Atom señala la veta de plata del tejido andino
const TUMBA = c(0.2542), INDIG = c(0.3948), BOLIVIA = c(0.4676);
const p10 = (t) => {
  const inc = tramo(t, TUMBA, TUMBA + 0.6) * (1 - tramo(t, TUMBA + 2.2, TUMBA + 2.8)) * -0.45, and = tramo(t, BOLIVIA, BOLIVIA + 0.4) * (1 - tramo(t, BOLIVIA + 1.6, BOLIVIA + 2)) * -0.3;
  T.partes(R, t, { objetos: true, banderas: { colombia: false, empresa: false, espana: { inclina: inc }, andino: { inclina: and } } });
  const vuelve = t > INDIG, w = tramo(t, INDIG, INDIG + 0.9);
  AT.atom(R, Math.round(lerp(148, 170, w)), 127, t, { pose: w > 0 && w < 1 ? 'camina' : t > BOLIVIA - 0.1 ? 'senala' : 'quieto', dir: vuelve ? 1 : -1, cara: t > TUMBA && t < INDIG ? 'triste' : vuelve ? 'normal' : 'normal' });
  if (t > TUMBA && t < INDIG + 0.6) { const e = tramo(t, TUMBA, TUMBA + 0.8) * (1 - tramo(t, INDIG, INDIG + 0.6)), pul = 0.5 + 0.5 * Math.sin(t * 3); for (let j = -14; j <= 6; j++) for (let i = -18; i <= 18; i++) { const d = Math.hypot(i, j * 1.4) / 18; if (d < 1 && ((i + j) & 1) === 0) { const X = 84 + i, Y = 120 + j, px = R.pget(X, Y); R.pset(X, Y, mezcla(px, hex('#fff0c0'), (1 - d) * 0.35 * e * (0.7 + 0.3 * pul))); } } }
  T.partesDelante(R, t, {});
  if (t > BOLIVIA) { const on = Math.floor((t - BOLIVIA) * 3) % 2 === 0; R.disco(257, 116, on ? 2 : 1, hex(on ? '#60ff70' : '#2a8a3a')); }
  if (t > BOLIVIA) { const k = (t - BOLIVIA) % 0.8; for (const [dx, dy] of [[0, -1], [1, 0], [0, 1], [-1, 0]]) R.pset(239 + dx * Math.round(2 + k * 4), 120 + dy * Math.round(2 + k * 4), hex('#f0f8ff')); R.pset(239, 120, hex('#ffffff')); }
};

// 11 · PORTOBELO: la recua con la plata de los Andes llega a la aduana; el arriero se vuelve hacia los montes
const ANCES = c(0.6033);
const p11 = (t) => {
  T.portobelo(R, t, {});
  const u = tramo(t, P11 - 0.3, P12 - 0.4) * 0.92 + Math.min(1, Math.max(0, (t - P11) / 5)) * 0.08, para = t > ANCES - 0.2 && t < ANCES + 1.4;
  const x0 = Math.round(lerp(-10, 128, u)), anda = !para && u < 1;
  const lomos = []; for (const [k, dx] of [[2, -76], [1, -38], [0, 0]]) { const m = T.c_mula(R, x0 + dx, 154, t + k * 0.3, { dir: 1, anda, carga: 'plata', color: k === 1 ? 'torda' : 'parda' }); if (m && m.lomo) lomos.push([m.lomo, k]); }
  for (const [[lx, ly], k] of lomos) { const f = (t * 1.3 + k * 0.37) % 1; if (f < 0.25) { const r2 = f < 0.12 ? 2 : 3; R.pset(lx + 2, ly - 2, BLANCO); for (let d = 1; d <= r2; d++) { R.pset(lx + 2 + d, ly - 2, hex('#e8f0ff')); R.pset(lx + 2 - d, ly - 2, hex('#e8f0ff')); R.pset(lx + 2, ly - 2 + d, hex('#e8f0ff')); R.pset(lx + 2, ly - 2 - d, hex('#e8f0ff')); } } }
  const ax = x0 + 26, rr = R.actor(EL.arrieroSJ, ax, 156, t, { dir: para ? -1 : 1, anda, triste: para, dedo: para, sostiene: para ? false : [x0 + 18, 138] });
  if (!para) R.linea(rr.mano[0], rr.mano[1], x0 + 15, 140, hex('#6a4a2a')); else R.linea(ax + 4, 144, x0 + 15, 140, hex('#6a4a2a'));
  R.actor(EL.mercaderLimaSJ, 190, 158, t, { dir: -1, dedo: t > c(0.5365) && t < c(0.5365) + 1, sonrisa: true });
  T.portobeloDelante(R, t, {});
};

// 12 · LA PUERTA DE LA SALA: los dos llaman; la árbitra cierra con suavidad
const LLAMA = c(0.7249), FUERA = c(0.8506);
const p12 = (t) => {
  const cierra = tramo(t, FUERA - 0.6, FUERA + 0.8), llama = (t > LLAMA && t < LLAMA + 0.7) || (t > LLAMA + 1.1 && t < LLAMA + 1.5) ? 1 : 0;
  T.tribunal(R, t, { encuadre: 'arbitraje', camara: 'puerta', puerta: 1 - cierra, llama, visitas: true });
  calma();
  const p = 1 - cierra, gR = Math.round(160 + 18 * p) - 1;
  if (gR > 163) { const guarda = []; for (let Y = 110; Y < 156; Y++) for (let X = 150; X < 196; X++) guarda.push(R.pget(X, Y));
    T.c_banderita(R, 177, 136, t, { parte: 'andino', dir: -1, llama: llama ? 1 : 0 }); T.c_banderita(R, 164, 146, t, { parte: 'espana', dir: 1, llama: llama ? 1 : 0 });
    let i = 0; for (let Y = 110; Y < 156; Y++) for (let X = 150; X < 196; X++, i++) if (X < 161 || X > gR) R.pset(X, Y, guarda[i]); }
  const v = tramo(t, LLAMA + 0.6, FUERA - 0.6), x = Math.round(lerp(236, 176, v));
  R.actor(EL.arbitraSJ, x, 160, t, { dir: -1, anda: v > 0 && v < 1, habla: t > FUERA - 0.9 && t < FUERA - 0.3 && Math.sin(t * 8) > 0, sostiene: cierra > 0 && cierra < 1 ? [164, 130] : false });
  sombra(x + 7, 161, 7);
  T.tribunalDelante(R, t, { encuadre: 'arbitraje', camara: 'puerta' });
};

// 13 · GAG DE LA TARTA: Atom reparte la tarta-galeón entre las cuatro banderitas y su platito se queda vacío
const CORTES = [0.35, 1.1, 1.85, 2.6, 3.35, 4.1].map((d) => P13 + d);
const PLATOS = [[88, 152], [110, 131], [210, 131], [232, 152], [160, 158]];
const p13 = (t) => {
  T.partes(R, t, { camara: 'cerca' });
  let n = 0; for (const tc of CORTES) if (t > tc + 0.18) n++;
  const sig = CORTES.find((tc) => t < tc + 0.45) ?? null, baja = sig ? Math.max(0, 1 - Math.abs(t - sig) / 0.22) : 0;
  const xMax = 180 - Math.min(n, 5) * (40 / 6), xa = Math.round(xMax + 8), vacio = n >= 5;
  const r = AT.atom(R, xa, 127, t, { pose: vacio && t > CORTES[4] + 0.5 ? 'brazos' : 'sostiene', dir: -1, cara: vacio ? (t > CORTES[4] + 0.9 ? 'triste' : 'sorpresa') : 'sonrisa' });
  const tip = [r.mano[0] - 9, Math.round(r.mano[1] + 11.5 + baja * 6)];
  T.c_gag(R, 160, 138, t, { que: 'tarta', porciones: n, platos: PLATOS, falta: true, cuchillo: vacio && t > CORTES[4] + 0.5 ? null : tip });
  if (vacio && t > CORTES[4] + 0.9) R.bocadillo(xa, 96, { icono: '?' });
};

const efectos = [
  [0.4, 'pasos'], [TIRA + 0.42, 'golpecito'],
  [PONE1, 'golpecito'], [PONE2, 'golpecito'], [REPITE, 'toc'],
  [VEINTE, 'papel'], [MITAD, 'lapiz'], [ENCOGE + 0.05, 'tapestop'],
  [ESC[0][0], 'pop'], [ESC[3][0], 'pop'],
  [CLAVA, 'toc'], [DOSC, 'brillo'],
  [P6 + 0.2, 'whoosh'], [ENREDA + 0.1, 'boing'],
  [P7 + 0.1, 'zumbido'], [N1981, 'pop'],
  [MAL, 'whoosh'], [NODEC + 0.1, 'pop'],
  [SIGUE, 'brillo'], [GUERRA, 'boom'],
  [BOLIVIA, 'brillo'],
  [P11 + 0.2, 'pasos'],
  [LLAMA, 'toc'], [FUERA + 0.75, 'puerta'],
  [CORTES[0], 'golpecito'], [CORTES[2], 'golpecito'], [CORTES[4] + 0.2, 'boing'],
];
const año = (t) => t < ESC[0][0] ? 2022 : t < P9 ? 2026 : t < P10 ? 1706 : t < P11 ? 2026 : t < P12 ? 1708 : 2026;
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11], [P12, p12], [P13, p13]], { efectos, año });
''')
