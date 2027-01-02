E = {}

# ayudas comunes de las dos escenas (sombras de contacto, mezcla de color, el actor con su sombra)
AYUDA = r'''
const K = hex('#14101c');
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], bay = (x, y) => (B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const cl = (u) => Math.max(0, Math.min(1, u)), lin = (t, a, b) => cl((t - a) / Math.max(1e-6, b - a));
const hh = (x, y, k = 0) => { const v = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return v - Math.floor(v); };
const rgb = (c) => [c & 255, (c >> 8) & 255, (c >> 16) & 255];
const mez = (a, b, u) => { const A = rgb(a), B = rgb(b); return (0xff000000 | (Math.round(A[2] + (B[2] - A[2]) * u) << 16) | (Math.round(A[1] + (B[1] - A[1]) * u) << 8) | Math.round(A[0] + (B[0] - A[0]) * u)) >>> 0; };
const ps = (x, y, c) => R.pset(Math.round(x), Math.round(y), c);
const osc = (x, y, a, col = K) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x > 319 || y > 179) return; R.pset(x, y, mez(R.pget(x, y), col, a)); };
// la sombra de contacto de unos pies, unas patas o un objeto
const sombraPie = (x, y, w, a = 0.42) => { for (let i = -w; i <= w; i++) { const u = 1 - Math.abs(i) / (w + 1); osc(x + i, y + 1, a * u); if (Math.abs(i) < w - 1) osc(x + i, y + 2, a * u * 0.6); } };
// un halo de luz (o de sombra) que se funde con lo de debajo
const halo = (cx, cy, rx, ry, col, a) => { for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) { const d = Math.hypot((x - cx) / rx, (y - cy) / ry); if (d < 1) osc(x, y, Math.min(1, a * (1 - d) * (1 - d) * (0.75 + 0.5 * bay(x, y))), col); } };
// un resplandor más lleno (cae linealmente): lo que brilla de verdad en lo oscuro
const brilla = (cx, cy, rx, ry, col, a) => { for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) { const d = Math.hypot((x - cx) / rx, (y - cy) / ry); if (d < 1 && bay(x, y) < 0.35 + 0.65 * (1 - d)) osc(x, y, Math.min(1, a * (1 - d) * 0.9), col); } };
// el actor con su sombra pegada a los pies
const A = (def, x, suelo, t, o = {}) => { if (!o.sinSombra) sombraPie(x + 7, suelo, 6); return R.actor(def, Math.round(x), suelo, t, o); };
const voz = (t) => E.energia(t);
// un rectángulo con pset (respeta R.recorte, al contrario que R.rect)
const rr = (x0, y0, x1, y1, c) => { for (let y = Math.round(y0); y <= Math.round(y1); y++) for (let x = Math.round(x0); x <= Math.round(x1); x++) R.pset(x, y, c); };
// una línea a trazos (para lo que «falta»: el galeón que el informe no dibuja)
const trazos = (x0, y0, x1, y1, c, fase = 0) => { const n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0))); for (let i = 0; i <= n; i++) if (((i + fase) >> 1) % 2 === 0) ps(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, c); };
'''

E['sj-presa'] = ('La presa', '''// SJ-PRESA (frase 14), 1708 → 1980. Tres planos:
// 1. baru 'presa' general, de madrugada con la luna alta: un bote inglés con cuatro remeros va del Expedition al Santa
//    Cruz; en «takes» la bandera del Santa Cruz baja por su asta (o.bandera) y suena la campana de a bordo;
// 2. baru 'presa' cerca, la pasarela entre los dos cascos: dos marineros ingleses pasan un cofre del Santa Cruz al
//    Expedition y lo dejan a los pies del comodoro Wager; se abre: plata y oro («rich», Wager sonríe). En «But the great
//    treasure» se le borra la sonrisa; un marinero se asoma al agua negra y, abajo, un brillo de oro se hunde y se apaga
//    («bottom»);
// 3. pecio 'corte' general, o.siglos: sin barcas ni robot; arriba pasan deprisa veleros, vapores y un barco de hoy; el
//    pecio se cubre de sedimento en la oscuridad; la barra del año corre de 1708 a 1980.''', AYUDA + r'''
const pr = (f) => en('presa', f);
const P2 = pr(0.27), P3 = pr(0.64);
const TAKES = pr(0.069), CRUZ = pr(0.21), SILVER = pr(0.287), RICH = pr(0.429), BUT = pr(0.493), BOTTOM = pr(0.59), LOST = pr(0.70), DARK = pr(0.899);
const siglos = (t) => Math.max(0.002, tramo(t, P3 + 0.5, E.duracion - 0.3));

// 1. el Santa Cruz arría su bandera; el bote inglés va a tomarlo
const p1 = (t) => {
  const r = T.baru(R, t, { encuadre: 'presa', camara: 'general', luz: 'noche', bandera: tramo(t, TAKES + 0.1, CRUZ + 0.3) });
  // el bote de los que abordan: sale de la popa del Expedition y llega al costado del Santa Cruz
  const u = tramo(t, 0.3, P2 - 0.3), bx = lerp(84, 160, u);
  // en el palo mayor del Santa Cruz: la bandera de Borgoña baja («takes»… «Santa Cruz») y sube la enseña roja inglesa
  const mx = 201, top = 80, pie = 112, baja = tramo(t, TAKES, CRUZ), sube = tramo(t, CRUZ + 0.25, P2 - 0.25);
  const ola = (k) => Math.round(Math.sin(t * 6 + k * 0.9) * 0.8);
  const bandera = (y, esp) => {
    y = Math.round(y); rr(mx + 1, y - 1, mx + 11, y + 7, K);
    for (let i = 0; i < 10; i++) for (let j = 0; j < 7; j++) {
      const yy = y + j + ola(i) * (i > 3 ? 1 : 0);
      let c;
      if (esp) { const d1 = Math.abs(j - i * 0.6), d2 = Math.abs(j - (6 - i * 0.6)); c = d1 < 1 || d2 < 1 ? hex('#c0282a') : (i + j) % 5 === 0 ? hex('#d8d4c8') : hex('#f2eee2'); }
      else c = i < 4 && j < 3 ? ((i === 1 || j === 1) ? hex('#f2eee2') : hex('#2a3a7a')) : (j > 4 ? hex('#9a2020') : hex('#c8302a'));
      ps(mx + 1 + i, yy, c);
    }
  };
  if (baja < 1) bandera(lerp(top, pie, baja), true); else if (sube > 0) bandera(lerp(pie, top, sube), false);
  T.c_bote(R, Math.round(bx), 158, t, { escala: 0.62, dir: 1, figuras: 4, remos: u < 0.97 ? 1 : 0, marcha: u > 0.02 && u < 0.97 ? 1 : 0, cabecea: true, luz: 'noche' });
  // el farol de proa del bote: un punto que se refleja en el agua negra
  const fx = Math.round(bx + 16), fl = 0.7 + 0.3 * Math.sin(t * 9);
  halo(fx, 150, 5, 4, hex('#ffd890'), 0.45 * fl); ps(fx, 150, hex('#fff0b0')); for (let k = 0; k < 3; k++) osc(fx + (k % 2), 160 + k * 3, 0.5 * fl, hex('#ffd890'));
};

// 2. la pasarela: el cofre pasa al Expedition
const p2 = (t) => {
  T.baru(R, t, { encuadre: 'presa', camara: 'cerca', luz: 'noche' });
  // abajo, entre los cascos: el brillo del oro que se hunde en «bottom», con sus burbujas (recortado al agua)
  const h = lin(t, BUT + 0.1, BOTTOM + 0.7);
  if (h > 0 && h < 1) {
    R.recorte([104, 128, 216, 179]);
    const gy = lerp(130, 174, h), a = Math.min(1, (1 - h * h) * 1.3);
    brilla(194, gy, 18, 12, hex('#ffc830'), 0.85 * a); brilla(194, gy, 7, 5, hex('#fff2a0'), 0.9 * a);
    for (let k = 0; k < 3; k++) if (Math.sin(t * 9 + k * 2.1) > 0.4) { const sx = 194 + [-6, 5, 1][k], sy = Math.round(gy) + [-3, 2, 5][k]; ps(sx, sy, hex('#ffffff')); ps(sx - 1, sy, hex('#ffe070')); ps(sx + 1, sy, hex('#ffe070')); ps(sx, sy - 1, hex('#ffe070')); ps(sx, sy + 1, hex('#ffe070')); }
    if (a > 0.3) { rr(191, gy - 2, 197, gy + 2, hex('#c89a20')); rr(192, gy - 1, 196, gy + 1, hex('#ffe070')); ps(193, gy - 2, hex('#fff6c0')); }
    for (let k = 0; k < 6; k++) { const by = gy - ((t * 30 + k * 7) % 44); if (by > 127) { const bx = 194 + Math.round(Math.sin(t * 5 + k) * 3); ps(bx, by, hex('#c8ecff')); ps(bx + 1, by, hex('#7ab0d0')); } }
    R.recorte(null);
  }
  // el cofre: del Santa Cruz (derecha) al Expedition (izquierda), a los pies de Wager
  const ida = tramo(t, P2 + 0.15, RICH - 0.65), m = Math.round(lerp(206, 156, ida));
  const baja = tramo(t, RICH - 0.65, RICH - 0.35), andan = ida > 0 && ida < 1;
  const cy = Math.round(lerp(113, 120, baja)) + (andan && Math.floor(t * 5) % 2 ? 1 : 0);
  const abre = tramo(t, RICH - 0.25, RICH + 0.35);
  T.c_cofre(R, m, cy, t, { tam: 'grande', escala: 0.8, abierto: abre, luz: 0.8 });
  if (abre > 0.6) {
    halo(m, cy - 11, 18, 10, hex('#ffe8a0'), 0.7 * abre);
    const MON = [[-7, 0, 1], [-5, -1, 0], [-3, -1, 1], [-1, -2, 0], [1, -2, 0], [3, -1, 1], [5, -1, 0], [7, 0, 1], [-4, 0, 0], [0, -1, 1], [4, 0, 0], [-2, 0, 0], [2, 0, 1], [6, 0, 0]];
    for (const [dx, dy, oro] of MON) { const x = m + dx, y = cy - 9 + dy; ps(x, y, oro ? hex('#ffd040') : hex('#dfe4ee')); ps(x + 1, y, oro ? hex('#c89a20') : hex('#9aa4b8')); ps(x, y - 1, oro ? hex('#fff2a0') : hex('#ffffff')); }
    const b = Math.floor(t * 5) % 3; const [sx, sy] = [[m - 4, cy - 13], [m + 3, cy - 12], [m, cy - 14]][b];
    ps(sx, sy, hex('#ffffff')); ps(sx - 1, sy, hex('#fff0c0')); ps(sx + 1, sy, hex('#fff0c0')); ps(sx, sy - 1, hex('#fff0c0')); ps(sx, sy + 1, hex('#fff0c0')); ps(sx - 2, sy, hex('#ffe070')); ps(sx + 2, sy, hex('#ffe070'));
  }
  // Wager espera en la punta de la pasarela: sonríe con la plata y se le borra en «But the great treasure»
  const contento = t > RICH - 0.1 && t < BUT + 0.2;
  A(EL.wagerSJ, 100, 120, t, { dir: 1, sonrisa: contento, brazos: t > RICH && t < RICH + 0.9, dedo: t > P2 + 0.3 && t < ida * 0 + RICH - 0.7, habla: t < RICH - 0.7 ? voz(t) > 0.3 : false, triste: t > BUT + 0.3 });
  // los dos marineros: el de la izquierda camina de espaldas, mirando al cofre; el otro empuja
  const xa = m - 27, suelta = baja >= 1;
  A(EL.marineroInglesSJ, xa, 120, t, { dir: 1, anda: andan, sostiene: suelta ? false : [m - 11, cy - 6], sonrisa: t > RICH });
  // el segundo, al soltar, va al borde y se asoma al agua negra («bottom»)
  const asoma = tramo(t, BUT + 0.1, BOTTOM - 0.4), xb = Math.round(lerp(m + 12, 186, asoma));
  A(EL.marineroIngles2SJ, suelta ? xb : m + 12, 120, t, { dir: suelta && asoma > 0 && asoma < 1 ? 1 : suelta && asoma >= 1 ? 1 : -1, anda: andan || (asoma > 0 && asoma < 1), sostiene: suelta ? false : [m + 11, cy - 6], sorpresa: t > BOTTOM - 0.2 && t < BOTTOM + 0.6, triste: t > BOTTOM + 0.6 });
  T.baruDelante(R, t, { encuadre: 'presa', camara: 'cerca', luz: 'noche' });
};

// 3. el pecio a oscuras: los siglos pasan por encima
const p3 = (t) => {
  const s = siglos(t);
  T.pecio(R, t, { encuadre: 'corte', camara: 'general', siglos: s });
  // Atom, luciérnaga, baja hasta el casco en «the San José stayed in the dark» y su luz se va apagando
  const SAN = pr(0.81), b = tramo(t, SAN - 0.6, SAN + 1.0);
  if (b > 0) T.AT.luciernaga(R, Math.round(lerp(196, 150, b)), Math.round(lerp(56, 122, b)), t, { brillo: 1 - 0.65 * tramo(t, DARK, E.duracion), cara: t > DARK ? 'triste' : 'normal', dir: -1 });
  T.pecioDelante(R, t, { encuadre: 'corte', camara: 'general', siglos: s });
};

const año = (t) => (t < P3 ? 1708 : Math.round(lerp(1708, 1980, siglos(t))));
const efectos = [[0.3, 'ola'], [TAKES + 0.2, 'campana'], [P2 + 0.2, 'pasos'], [RICH - 0.4, 'golpecito'], [RICH + 0.05, 'brillo'], [BOTTOM, 'burbujas'], [P3 + 0.4, 'whoosh'], [DARK, 'ola']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3]], { efectos, año });
''')

E['sj-papel'] = ('El papel', '''// SJ-PAPEL (frases 15–16), cartela «1980». Nueve planos:
// 1. buque 'sumergible' general, de día: el barco blanco de investigación; el gruista tira de las palancas y la grúa baja
//    el sumergible hasta el agua (o.baja); el inversor de la compañía sale con su maletín a mirar (1980 → 1981);
// 2. buque 'sumergible' cerca: por el ojo de buey, el buscador señala fuera en «explore» y el piloto se vuelve; pasa un
//    pez grande por delante del cristal;
// 3. estudio 'mesa': en «hands over» cae sobre la mesa una carpeta lacrada junto a la banderita de Colombia; Atom
//    (escala 2) rompe el lacre en «secret», la abre en «report»: un mapa con una cruz que brilla en «coordinates»; en
//    «may be» sale un «?» y Atom se queda pensando (1982);
// 4. carta 'carta' cerca, rasante: la cruz de tinta junto a Barú y ningún galeón; Atom llega con la ficha del galeón
//    para ponerla, la banderita de Colombia da golpecitos y se inclina hacia el hueco («never names») y el galeón que
//    falta parpadea a trazos; Atom se la guarda (la versión de Colombia);
// 5. partes 'oficina' cerca: la carpeta abierta; la banderita de la empresa (el maletín) se inclina hacia el permiso
//    «1980» del revés de la tapa y una mano con pluma lo toca en «permit» y va a la cruz en «search for it» (la versión
//    de la empresa);
// 6. tribunal 'arbitraje' puerta, 1983: el inversor mete la carpeta en el maletín abierto del dueño de Sea Search Armada,
//    el maletín se cierra, y el dueño se va por la puerta sonriendo («feel»);
// 7. partes 'oficina' general, 1984: el dueño enseña su mitad en la gráfica; en «decrees» entra un pliego con el lacre de
//    Colombia por debajo de la puerta; lo coge, lo lee y la tarta se encoge del 50 al 5 % («cut … five percent»): las
//    manos a la cabeza y el pliego se le cae;
// 8. tribunal 'corte' general, 2007: los dos abogados de pie; el de la empresa da un paso y habla («sue»), la presidenta
//    de la Corte habla en «rules» (la balanza se enciende sobre ella) y la abogada de Colombia sonríe en «belongs to the
//    nation»;
// 9. tribunal 'corte' cerca: la moneda de oro sobre la crucecita del mapa; el mazo cae en «split» y la moneda se parte
//    en dos mitades iguales, que van una a la banderita de Colombia y otra al maletín de la empresa («half»).''', AYUDA + r'''
const pa = (f) => en('papel', f), de = (f) => en('decretos', f);
const P2 = pa(0.219), P3 = pa(0.363), P4 = pa(0.605), P5 = pa(0.82), P6 = de(0) - 0.2, P7 = de(0.257), P8 = de(0.57), P9 = de(0.854);
const GRANTS = pa(0.066), COMPANY = pa(0.150), INVESTORS = pa(0.183), EXPLORE = pa(0.259), WATERS = pa(0.282), Y1982 = pa(0.331);
const HANDS = pa(0.383), SECRET = pa(0.416), REPORT = pa(0.428), COORD = pa(0.471), MAY = pa(0.506), COLONIAL = pa(0.541);
const CATCH = pa(0.652), COLOMBIA = pa(0.689), NEVER = pa(0.748), SANJOSE = pa(0.784);
const SAYS = pa(0.853), PERMIT = pa(0.937), SEARCH = pa(0.965);
const Y1983 = de(0.0045), RIGHTS = de(0.061), ARMADA = de(0.132), IMAGINE = de(0.195), FEEL = de(0.241);
const DECREES = de(0.311), THEYSAY = de(0.364), CUT = de(0.4025), FIVE = de(0.4945);
const SUE = de(0.6015), Y2007 = de(0.649), RULES = de(0.737), BELONGS = de(0.789), NATION = de(0.83);
const TREASURE = de(0.869), COORD2 = de(0.903), SPLIT = de(0.952), HALF = de(0.977);

// un maletín de cuero en la mano (x, y = el asa); abre 0–1 levanta la tapa
const maletin = (x, y, abre = 0) => {
  x = Math.round(x); y = Math.round(y);
  const M1 = hex('#6a3a1e'), M2 = hex('#8a5230'), M3 = hex('#b07440'), O = hex('#e8c050');
  rr(x - 3, y - 2, x + 3, y - 2, K); ps(x - 3, y - 1, K); ps(x + 3, y - 1, K); ps(x - 3, y, K); ps(x + 3, y, K);
  rr(x - 8, y + 1, x + 8, y + 12, K); rr(x - 7, y + 2, x + 7, y + 11, M2); rr(x - 7, y + 2, x + 7, y + 3, M3); rr(x - 7, y + 10, x + 7, y + 11, M1);
  rr(x - 7, y + 6, x + 7, y + 6, M1); ps(x - 4, y + 5, O); ps(x + 4, y + 5, O); ps(x - 4, y + 6, hex('#a87820')); ps(x + 4, y + 6, hex('#a87820'));
  for (let i = x - 6; i <= x + 6; i += 2) ps(i, y + 9, M3);
  if (abre > 0) { const h = Math.round(abre * 7); rr(x - 8, y + 1 - h, x + 8, y + 1, K); rr(x - 7, y + 2 - h, x + 7, y + 1, hex('#c0392b')); rr(x - 7, y + 2 - h, x + 7, y + 2 - h, M3); rr(x - 7, y + 1, x + 7, y + 2, hex('#7a1a14')); }
};
// una carpeta de cartulina con su cinta y su sello de lacre, vista desde arriba sobre la mesa; abre 0–1: la tapa gira
// sobre el canto de arriba y se queda tumbada detrás; dentro, un mapa con una cruz (sin letras); roto 0–1: el lacre
const carpeta = (x0, y0, w, h, t, abre = 0, roto = 0, cruzBrillo = 0) => {
  const MA = hex('#d9b46a'), MS = hex('#b08a44'), ML = hex('#ecd090'), CI = hex('#b8282a'), CIS = hex('#7a1418');
  // sombra en la mesa
  for (let y = y0 + 2; y <= y0 + h + 3; y++) for (let x = x0 + 3; x <= x0 + w + 3; x++) osc(x, y, 0.35);
  // el fondo (la tapa de atrás) y el mapa
  R.rect(x0 - 1, y0 - 1, x0 + w + 1, y0 + h + 1, K); R.rect(x0, y0, x0 + w, y0 + h, MS); R.rect(x0, y0 + h - 1, x0 + w, y0 + h, hex('#8a6a30'));
  const mx0 = x0 + 3, my0 = y0 + 3, mx1 = x0 + w - 3, my1 = y0 + h - 3;
  R.rect(mx0, my0, mx1, my1, hex('#f0e6c8'));
  // el mar y la costa (tierra a la izquierda y abajo, con su península: Barú), sondas y la cruz
  for (let y = my0; y <= my1; y++) for (let x = mx0; x <= mx1; x++) {
    const u = (x - mx0) / (mx1 - mx0), v = (y - my0) / (my1 - my0), costa = 0.28 + 0.18 * Math.sin(v * 5.2 + 0.6) + (v > 0.55 ? (v - 0.55) * 0.9 : 0);
    if (u > costa) { if (bay(x, y) < 0.35) ps(x, y, hex('#a8cfd0')); else ps(x, y, hex('#c4e0dc')); }
    else if (u > costa - 0.04) ps(x, y, hex('#6a5434'));
    else if (bay(x, y) < 0.2) ps(x, y, hex('#d8c08a'));
  }
  for (let k = 0; k < 10; k++) ps(mx0 + 18 + (k * 7) % (mx1 - mx0 - 20), my0 + 3 + (k * 5) % (my1 - my0 - 6), hex('#7aa0a8'));
  const cx = Math.round(mx0 + (mx1 - mx0) * 0.62), cy = Math.round(my0 + (my1 - my0) * 0.48);
  if (cruzBrillo > 0) halo(cx, cy, 8, 6, hex('#ffe070'), 0.5 * cruzBrillo);
  for (let i = -3; i <= 3; i++) { ps(cx + i, cy + i, CI); ps(cx + i + 1, cy + i, CI); ps(cx + i, cy - i, CI); ps(cx + i + 1, cy - i, CI); }
  // la tapa: de frente (cerrada) o, pasada la vertical, el revés tumbado detrás
  const c = Math.cos(abre * Math.PI), hp = Math.round(h * Math.abs(c));
  if (c > 0.02) {
    const yb = y0 + hp;
    R.rect(x0 - 1, y0 - 1, x0 + w + 1, yb + 1, K); R.rect(x0, y0, x0 + w, yb, MA); R.rect(x0, y0, x0 + w, y0, ML);
    for (let x = x0 + 2; x < x0 + w - 1; x += 5) ps(x, y0 + 1 + (x % 3), hex('#c8a258'));
    // la cinta roja y el sello de lacre
    const sx = x0 + Math.round(w / 2), sy = y0 + Math.round(hp / 2);
    R.rect(sx - 1, y0, sx + 1, yb, CI); R.rect(sx - 1, y0, sx - 1, yb, hex('#d84040'));
    if (hp > 8) {
      const d = Math.round(roto * 3);
      for (const [dx, lado] of [[-d, -1], [d, 1]]) for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) { if (i * lado < 0 && roto > 0) continue; const e = Math.hypot(i, j); if (e <= 5.3) ps(sx + i + dx, sy + j, e > 4.4 ? CIS : (i + j < -3 ? hex('#e05050') : CI)); }
      if (roto === 0) { ps(sx - 1, sy - 1, CIS); ps(sx + 1, sy - 1, CIS); ps(sx, sy + 1, CIS); ps(sx - 2, sy + 1, CIS); ps(sx + 2, sy + 1, CIS); }
      else for (let j = -5; j <= 5; j++) ps(sx + (j % 2), sy + j, hex('#3a0a0a'));
    }
  } else if (c < -0.02) {
    const yt = y0 - Math.round(hp * 0.7);
    R.rect(x0 - 1, yt - 1, x0 + w + 1, y0, K); R.rect(x0, yt, x0 + w, y0 - 1, ML); R.rect(x0, y0 - 1, x0 + w, y0 - 1, MS);
    for (let x = x0 + 4; x < x0 + w - 3; x += 6) ps(x, yt + 2, hex('#d8bc78'));
  }
  return [cx, cy];
};
// el galeón que falta, a trazos y parpadeando (casco, tres palos y sus velas): cx, by = el centro y la base
const fantasma = (cx, by, s, t, col) => {
  const f = Math.floor(t * 8) % 4;
  const P = (x, y) => [cx + x * s, by + y * s];
  const L = (a, b) => trazos(...P(...a), ...P(...b), col, f);
  L([-9, -5], [10, -5]); L([-9, -5], [-6, 0]); L([10, -5], [7, 0]); L([-6, 0], [7, 0]);
  for (const mx of [-5, 0, 5]) { L([mx, -5], [mx, -18]); L([mx - 3, -16], [mx + 3, -16]); L([mx - 3, -16], [mx - 3, -8]); L([mx + 3, -16], [mx + 3, -8]); L([mx - 3, -8], [mx + 3, -8]); }
};
// una pluma estilográfica en la mano (de la muñeca a la punta)
const pluma = (x0, y0, x1, y1) => {
  R.linea(x0, y0 + 1, x1, y1 + 1, K); R.linea(x0 + 1, y0, x1 + 1, y1, K); R.linea(x0, y0, x1, y1, hex('#1e2a44'));
  ps(x1, y1, hex('#e8c050')); ps(x0 + Math.round((x1 - x0) * 0.4), y0 + Math.round((y1 - y0) * 0.4), hex('#e8c050'));
};

// 1. 1981: la grúa baja el sumergible
const baja = (t) => 0.66 * tramo(t, GRANTS + 0.2, P2 - 0.5);
const p1 = (t) => {
  const r = T.buque(R, t, { encuadre: 'sumergible', camara: 'general', luz: 'dia', baja: baja(t) });
  const mueve = t > GRANTS - 0.2 && t < P2 - 0.4;
  A(EL.gruistaSJ, 160, 116, t, { dir: 1, sostiene: t > GRANTS - 0.4 ? [178, 99 + (mueve && Math.floor(t * 3) % 2 ? 1 : 0)] : false, habla: t < GRANTS - 0.4 && voz(t) > 0.35 });
  // el inversor sale por la puerta con su maletín y se queda mirando
  const u = tramo(t, COMPANY - 0.6, INVESTORS + 0.1), xi = Math.round(lerp(68, 124, u));
  if (t > COMPANY - 0.7) { const a = A(EL.empresarioSJ, xi, 116, t, { dir: 1, anda: u > 0 && u < 1, sostiene: true, sonrisa: u >= 1 }); maletin(a.mano[0], a.mano[1] - 1); }
  T.buqueDelante(R, t, { encuadre: 'sumergible', camara: 'general', luz: 'dia' });
};

// 2. bajo el agua: los dos del sumergible miran por el ojo de buey
const p2 = (t) => {
  const r = T.buque(R, t, { encuadre: 'sumergible', camara: 'cerca', luz: 'dia' });
  R.recorte(r.recorte ?? [128, 74, 172, 118]);
  // dentro: la cabina a media luz, el cuadro de pilotos que parpadean
  halo(150, 92, 26, 20, hex('#ffcf80'), 0.35);
  for (let k = 0; k < 5; k++) { const on = Math.sin(t * (3 + k) + k) > 0; ps(156 + k * 3, 84, on ? [hex('#ff4040'), hex('#40ff70'), hex('#ffd040')][k % 3] : hex('#303844')); }
  const señala = t > EXPLORE - 0.15 && t < Y1982 + 0.3;
  A(EL.buscadorSJ, 128, 118, t, { dir: -1, dedo: señala, habla: señala && voz(t) > 0.3, sonrisa: t > WATERS + 0.3 });
  const vuelve = t > WATERS - 0.1;
  A(EL.pilotoSubSJ, 148, 118, t, { dir: vuelve ? -1 : 1, sorpresa: t > WATERS && t < WATERS + 1.0, sonrisa: t > WATERS + 1.0 });
  R.recorte(null);
  T.buqueDelante(R, t, { encuadre: 'sumergible', camara: 'cerca', luz: 'dia' });
  // un mero pasa por delante del cristal, de derecha a izquierda (lo que señala el buscador)
  const u = tramo(t, EXPLORE - 0.3, Y1982 + 0.2), px = Math.round(lerp(330, -40, u)), py = 112 + Math.round(Math.sin(t * 2.2) * 3);
  if (u > 0 && u < 1) {
    const C1 = hex('#5a6a3a'), C2 = hex('#7a8a4a'), C3 = hex('#a8b070');
    for (let j = -6; j <= 6; j++) for (let i = -14; i <= 14; i++) { const e = (i / 14) ** 2 + (j / 6) ** 2; if (e <= 1) ps(px + i, py + j, e > 0.82 ? K : j < -2 ? C3 : j < 2 ? C2 : C1); }
    const cola = Math.round(Math.sin(t * 10) * 2); R.poligono([[px + 13, py], [px + 21, py - 5 + cola], [px + 21, py + 5 + cola]], K); R.poligono([[px + 14, py], [px + 20, py - 4 + cola], [px + 20, py + 4 + cola]], C1);
    ps(px - 9, py - 2, hex('#ffffff')); ps(px - 9, py - 1, K); R.linea(px - 14, py + 2, px - 10, py + 2, K);
    for (let k = 0; k < 4; k++) ps(px - 2 + k * 4, py - 1 + (k % 2) * 2, hex('#4a5a2a'));
  }
};

// 3. 1982: la carpeta lacrada cae sobre la mesa y Atom la abre
const p3 = (t) => {
  T.estudio(R, t, { encuadre: 'estudio', camara: 'mesa' });
  // la banderita de Colombia presenta la carpeta
  T.c_banderita(R, 116, 146, t, { parte: 'colombia', escala: 1.5, dir: 1, inclina: 0.35 * (tramo(t, HANDS, HANDS + 0.4) - tramo(t, SECRET, SECRET + 0.6)) });
  const cae = tramo(t, HANDS - 0.45, HANDS), bote = t > HANDS && t < HANDS + 0.3 ? -Math.round(Math.sin((t - HANDS) / 0.3 * Math.PI) * 3) : 0;
  const y0 = Math.round(lerp(-40, 113, cae)) + bote;
  const roto = tramo(t, SECRET - 0.1, SECRET + 0.2), abre = tramo(t, REPORT + 0.05, REPORT + 0.75);
  const brillo = t > COORD - 0.1 && t < COORD + 1.4 ? 0.5 + 0.5 * Math.sin((t - COORD) * 9) : 0;
  if (cae >= 1 && t < HANDS + 0.4) for (let k = 0; k < 6; k++) { const d = (t - HANDS) * 30; osc(126 - d - k * 2, 140 - k % 3, 0.3, hex('#fff6e0')); osc(190 + d + k * 2, 140 - k % 3, 0.3, hex('#fff6e0')); }
  const [cx, cy] = carpeta(124, y0, 66, 30, t, abre, roto, brillo);
  if (t > MAY - 0.1) { const s = tramo(t, MAY - 0.1, MAY + 0.25); halo(cx + 1, cy - 34, 10, 9, hex('#fff2b0'), 0.5 * s); R.icono('?', cx - 6, cy - 40 - Math.round(s * 4), hex('#ffd040'), K, 2); }
  // Atom: se sorprende al caer, se acerca, rompe el lacre, abre la tapa, señala la cruz y se queda pensando
  const va = tramo(t, HANDS + 0.2, SECRET - 0.15), ax = Math.round(lerp(214, 196, va));
  const pose = t < HANDS + 0.2 ? 'quieto' : va < 1 ? 'camina' : t < REPORT + 0.8 ? 'senala' : t < COLONIAL - 0.2 ? 'senala' : 'piensa';
  const cara = t > HANDS - 0.1 && t < HANDS + 0.6 ? 'sorpresa' : t > COORD && t < COLONIAL - 0.2 ? 'sonrisa' : 'normal';
  T.AT.atom(R, ax, 150, t, { s: 2, dir: -1, pose, cara, habla: voz(t) * 0.5 });
  T.estudioDelante(R, t, { encuadre: 'estudio', camara: 'mesa' });
};

// 4. la versión de Colombia: el informe no nombra al San José
const p4 = (t) => {
  const r = T.carta(R, t, { encuadre: 'carta', camara: 'cerca' });
  // la cruz de tinta junto a Barú, sin ficha de galeón
  const [kx, ky] = [172, 97];
  for (let i = -4; i <= 4; i++) { ps(kx + i, ky + i, hex('#2a1a10')); ps(kx + i + 1, ky + i, hex('#2a1a10')); ps(kx + i, ky - i, hex('#2a1a10')); ps(kx + i + 1, ky - i, hex('#2a1a10')); }
  ps(kx - 3, ky - 4, hex('#6a5a4a'));
  // el galeón que falta: parpadea a trazos encima de la cruz
  if (t > NEVER - 0.1 && t < SANJOSE + 0.8 && Math.floor((t - NEVER) * 4) % 2 === 0) fantasma(kx, ky - 4, 0.8, t, hex('#fff4d8'));
  // la banderita de Colombia, en la costa, da golpecitos y se inclina hacia el hueco
  const inc = tramo(t, NEVER - 0.2, NEVER + 0.3) * 0.55;
  T.c_banderita(R, 128, 128, t, { parte: 'colombia', escala: 1.6, dir: 1, inclina: inc, llama: tramo(t, COLOMBIA, COLOMBIA + 0.9) });
  // Atom llega con la ficha del galeón para ponerla en la cruz, y se la guarda
  // Atom llega con la ficha del galeón, se pone debajo de la cruz y la levanta con los dos brazos para ponerla; en
  // «never names» la baja y se la queda en la mano (el hueco sigue vacío)
  const va = tramo(t, P4 + 0.15, CATCH + 0.1), ax = Math.round(lerp(300, kx + 2, va)), ay = Math.round(lerp(140, 124, va));
  const arriba = t > CATCH + 0.2 && t < NEVER + 0.3;
  const pose = va < 1 ? 'camina' : arriba ? 'brazos' : 'sostiene';
  sombraPie(ax, ay, 5, 0.3);
  const at = T.AT.atom(R, ax, ay, t, { s: 1.1, dir: -1, pose, cara: t > NEVER - 0.1 && t < SANJOSE + 0.2 ? 'sorpresa' : t > SANJOSE + 0.2 ? 'triste' : 'sonrisa', habla: voz(t) * 0.4 });
  const m0 = at.mano ?? [ax - 8, ay - 12], m1 = at.mano1 ?? m0;
  const fx = arriba ? Math.round((m0[0] + m1[0]) / 2) : Math.round(m0[0]), fy = arriba ? Math.round(Math.min(m0[1], m1[1]) + 3) : Math.round(m0[1] + 6);
  T.c_ficha(R, fx, fy, t, { tipo: 'galeon', escala: 1.1, dir: -1 });
  T.cartaDelante(R, t, { encuadre: 'carta', camara: 'cerca' });
};

// 5. la versión de la empresa: el permiso era para buscarlo
const p5 = (t) => {
  const inc = tramo(t, SAYS - 0.2, SAYS + 0.4) * 0.6;
  const r = T.partes(R, t, { encuadre: 'oficina', camara: 'cerca', abierta: 1, banderas: { empresa: { inclina: -inc } } });
  const pe = r.permiso ?? [104, 120], cz = r.cruz ?? [178, 116];
  // la mano de la empresa con la pluma: toca el permiso «1980» y luego va a la cruz
  const ve = tramo(t, SAYS, SAYS + 0.6), cruza = tramo(t, SEARCH - 0.2, SEARCH + 0.5);
  const toc = t > PERMIT - 0.05 && t < PERMIT + 0.45 ? Math.round(Math.abs(Math.sin((t - PERMIT) * 14)) * 3) : 0;
  const wx = lerp(lerp(148, 124, ve), 194, cruza), wy = lerp(lerp(190, 150, ve), 146, cruza) - toc;
  const tx = lerp(pe[0] + 4, cz[0] + 2, cruza), ty = lerp(pe[1] + 6, cz[1] + 4, cruza) - toc;
  if (ve > 0) {
    pluma(Math.round(wx - 7), Math.round(wy - 3), Math.round(tx), Math.round(ty));
    T.brazo(R, Math.round(wx + 26), 186, Math.round(wx), Math.round(wy), '#b89a6a', -1, { codo: [Math.round(wx + 18), Math.round(wy + 16)] });
  }
};

// 6. 1983: los derechos pasan a Sea Search Armada
const p6 = (t) => {
  const sale = tramo(t, ARMADA + 0.5, IMAGINE + 0.2), cruza = tramo(t, IMAGINE + 0.2, FEEL + 0.3);
  const puerta = tramo(t, ARMADA + 0.4, IMAGINE) - tramo(t, FEEL + 0.2, P7 - 0.05);
  T.tribunal(R, t, { encuadre: 'arbitraje', camara: 'puerta', puerta });
  // el inversor entrega la carpeta; el dueño la mete en su maletín abierto, lo cierra y se va por la puerta
  const mete = tramo(t, RIGHTS, ARMADA - 0.1), cierra = tramo(t, ARMADA, ARMADA + 0.3);
  const xd = Math.round(lerp(152, 166, sale));
  const ai = A(EL.empresarioSJ, 112, 160, t, { dir: 1, sostiene: mete < 1 ? [130, 142 - Math.round(mete * 4)] : false, habla: t < RIGHTS && voz(t) > 0.3, sonrisa: t > ARMADA, dedo: t > IMAGINE && t < FEEL + 0.5 });
  let mal = [148, 128];
  if (cruza < 1) {
    if (cruza > 0) R.recorte([137, 60, 183, 160]);
    const yd = Math.round(lerp(160, 152, cruza)), xd2 = Math.round(lerp(xd, 178, cruza));
    const ad = A(EL.duenoSJ, xd2, yd, t, { dir: sale > 0 ? 1 : -1, anda: (sale > 0 && sale < 1) || (cruza > 0 && cruza < 1), sostiene: sale > 0 ? true : [xd2 - 5, 145], sonrisa: t > ARMADA + 0.1 });
    maletin(ad.mano[0], ad.mano[1] - 1, 1 - cierra); mal = ad.mano;
    R.recorte(null);
  }
  // la carpeta: de la mano del inversor al maletín
  if (mete < 1) {
    const fx = Math.round(lerp(ai.mano[0] + 2, mal[0], mete)), fy = Math.round(lerp(ai.mano[1] - 4, mal[1] + 2, mete));
    rr(fx - 8, fy - 5, fx + 8, fy + 5, K); rr(fx - 7, fy - 4, fx + 7, fy + 4, hex('#d9b46a')); rr(fx - 7, fy + 3, fx + 7, fy + 4, hex('#b08a44')); rr(fx - 1, fy - 4, fx, fy + 4, hex('#b8282a')); rr(fx - 1, fy - 1, fx + 1, fy + 1, hex('#7a1418'));
  }
  T.tribunalDelante(R, t, { encuadre: 'arbitraje', camara: 'puerta', puerta });
};

// 7. 1984: los decretos; la tarta se encoge del 50 al 5 %
const p7 = (t) => {
  const tarta = tramo(t, CUT, FIVE + 0.3);
  T.partes(R, t, { encuadre: 'oficina', camara: 'general', tarta });
  // el decreto (un pliego con el lacre de Colombia) entra por debajo de la puerta esmerilada
  const entra = tramo(t, DECREES - 0.5, DECREES + 0.1);
  // el dueño: enseña su mitad en la gráfica, ve el pliego, va a por él, lo lee, mira cómo se encoge la tarta y se lleva
  // las manos a la cabeza en «five percent»
  const va = tramo(t, DECREES + 0.2, DECREES + 0.9), coge = DECREES + 1.0, vuelve = tramo(t, coge + 0.1, CUT - 0.1);
  const xd = Math.round(lerp(lerp(92, 40, va), 86, vuelve)), lee = t > coge && t < FIVE, cabeza = t > FIVE;
  const dirD = va > 0 && va < 1 ? -1 : vuelve > 0 && vuelve < 1 ? 1 : t < DECREES ? -1 : t < coge + 0.1 ? -1 : -1;
  const ad = A(EL.duenoSJ, xd, 158, t, { dir: dirD, anda: (va > 0 && va < 1) || (vuelve > 0 && vuelve < 1), sonrisa: t < DECREES - 0.2, dedo: t < DECREES - 0.3,
    sorpresa: (t > DECREES - 0.2 && t < DECREES + 0.3) || (t > FIVE && t < FIVE + 0.9), sostiene: lee ? [xd - 4, 138] : false, brazos: cabeza, triste: t > FIVE + 0.9 });
  // el pliego: en el suelo, en la mano y, al final, se le cae
  let sx, sy, suelo = true;
  if (t < coge) { sx = Math.round(lerp(14, 40, entra)); sy = 152; }
  else if (!cabeza) { sx = ad.mano[0] - 1; sy = ad.mano[1] - 3; suelo = false; }
  else { const c = tramo(t, FIVE, FIVE + 0.35); sx = Math.round(lerp(xd - 4, xd - 10, c)); sy = Math.round(lerp(135, 157, c)); suelo = c >= 1; }
  if (t > DECREES - 0.5) {
    if (suelo) { if (t < coge) R.recorte([4, 140, 319, 179]); osc(sx + 1, sy + 3, 0.3); rr(sx - 6, sy - 2, sx + 6, sy + 2, K); rr(sx - 5, sy - 1, sx + 5, sy + 1, hex('#f2ead6')); rr(sx - 1, sy - 1, sx + 1, sy, hex('#b8282a')); R.recorte(null); }
    else { rr(sx - 5, sy - 6, sx + 5, sy + 6, K); rr(sx - 4, sy - 5, sx + 4, sy + 5, hex('#f2ead6')); for (let k = 0; k < 4; k++) rr(sx - 3, sy - 3 + k * 2, sx + 3 - (k % 2) * 2, sy - 3 + k * 2, hex('#b8ac90')); rr(sx - 1, sy + 3, sx + 1, sy + 5, hex('#b8282a')); }
  }
  if (cabeza && Math.floor(t * 3) % 2) R.icono('gota', xd + 14, 128, hex('#8ad0ff'), K, 1);
  T.partesDelante(R, t, { encuadre: 'oficina', camara: 'general', tarta });
};

// 8. 2007: la Corte Suprema
const MAG = [EL.magistradoSJ, EL.magistradaSJ, EL.magistradaSJ, EL.magistradoSJ, EL.magistradaSJ];
const PALM = [{ H: '#2a2420', h: '#4a3a30' }, { H: '#6a4a2a', h: '#8a6a44' }, {}, {}, { H: '#1a1418', h: '#3a2a30' }];
const p8 = (t) => {
  const detras = (R, t) => {
    [96, 128, 160, 192, 224].forEach((cx, i) => {
      const pres = i === 2;
      R.actor(MAG[i], cx - 7, 110, t, { dir: cx < 160 ? 1 : cx > 160 ? -1 : 1, pal: PALM[i], habla: pres && t > RULES - 0.2 && t < NATION + 0.3 && voz(t) > 0.25, dedo: pres && t > RULES && t < BELONGS + 0.6 });
    });
  };
  T.tribunal(R, t, { encuadre: 'corte', camara: 'general', luz: 'dia', detras });
  const habla = t > SUE - 0.2 && t < Y2007 + 0.6, paso = tramo(t, SUE - 0.4, SUE + 0.4) - tramo(t, Y2007 + 0.6, RULES - 0.3);
  const xa = Math.round(lerp(216, 184, paso));
  A(EL.abogadaSJ, 96, 160, t, { dir: 1, sonrisa: t > BELONGS, habla: false });
  A(EL.abogadoSJ, xa, 160, t, { dir: -1, anda: (t > SUE - 0.4 && t < SUE + 0.4) || (t > Y2007 + 0.6 && t < RULES - 0.3), dedo: habla, habla: habla && voz(t) > 0.25 });
  // el fallo: la balanza se enciende sobre la presidenta en «rules» y se queda hasta «nation»
  const fb = tramo(t, RULES - 0.1, RULES + 0.25);
  if (fb > 0 && t < NATION + 0.5) { halo(160, 70, 11, 7, hex('#fff2b0'), 0.55 * fb); R.icono('balanza', 153, 64 - Math.round(fb * 3), hex('#ffd040'), K, 2); }
  T.tribunalDelante(R, t, { encuadre: 'corte', camara: 'general', luz: 'dia' });
};

// 9. el tesoro de esas coordenadas, a medias
const p9 = (t) => {
  const r = T.tribunal(R, t, { encuadre: 'corte', camara: 'cerca', golpe: SPLIT });
  const [mx, my] = r.moneda ?? [160, 120];
  // la hoja del mapa con su crucecita, bajo la moneda
  R.rect(mx - 24, my - 12, mx + 24, my + 14, K); R.rect(mx - 23, my - 11, mx + 23, my + 13, hex('#efe4c6'));
  for (let y = my - 11; y <= my + 13; y++) for (let x = mx - 23; x <= mx + 23; x++) if (x > mx - 10 + Math.round(Math.sin(y * 0.3) * 3) && bay(x, y) < 0.5) ps(x, y, hex('#b8d8d4'));
  for (let i = -3; i <= 3; i++) { ps(mx + 12 + i, my - 6 + i, hex('#b8282a')); ps(mx + 12 + i, my - 6 - i, hex('#b8282a')); }
  // las dos banderitas, una a cada lado
  T.c_banderita(R, mx - 46, my + 18, t, { parte: 'colombia', escala: 1.6, dir: 1 });
  T.c_banderita(R, mx + 44, my + 18, t, { parte: 'empresa', escala: 1.6, dir: -1 });
  const parte = tramo(t, SPLIT, SPLIT + 0.35), va = tramo(t, HALF, HALF + 0.9);
  if (parte <= 0) {
    const gira = t > TREASURE - 0.1 && t < COORD2 + 0.4;
    T.c_moneda(R, mx, my, t, { tipo: 'oro', escala: 4, gira, sombra: true, brillo: tramo(t, COORD2, COORD2 + 0.6) });
  } else {
    const d = Math.round(va * 9);
    R.recorte([0, 0, mx - d, 179]);
    T.c_moneda(R, mx - d, my, t, { tipo: 'mitad', parte, escala: 4, sombra: true });
    R.recorte([mx + d + 1, 0, 319, 179]);
    T.c_moneda(R, mx + d, my, t, { tipo: 'mitad', parte, escala: 4, sombra: true });
    R.recorte(null);
  }
};

const año = (t) => (t < P2 ? Math.round(lerp(1980, 1981, tramo(t, GRANTS, P2 - 0.6))) : t < P6 ? (t < Y1982 ? 1981 : 1982) : t < P7 ? 1983 : t < P8 ? 1984 : Math.round(lerp(1984, 2007, tramo(t, P8 + 0.2, Y2007))));
const efectos = [[GRANTS, 'motor'], [P2 - 0.6, 'chof'], [P2 + 0.15, 'burbujas'], [EXPLORE, 'bip'], [HANDS, 'golpecito'], [SECRET, 'pop'], [REPORT + 0.1, 'papel'], [COORD, 'brillo'],
  [COLOMBIA + 0.1, 'toc'], [NEVER, 'pop'], [PERMIT, 'toc'], [SEARCH, 'lapiz'], [RIGHTS + 0.4, 'papel'], [ARMADA + 0.1, 'cerrojo'], [ARMADA + 0.6, 'puerta'],
  [DECREES - 0.5, 'papel'], [DECREES + 0.25, 'pasos'], [CUT, 'tapestop'], [FIVE + 0.05, 'papel'], [P8 + 0.2, 'publico'], [RULES, 'brillo'], [SPLIT, 'golpecito'], [SPLIT + 0.1, 'brillo']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9]], { cartela: '1980', efectos, año });
''')
