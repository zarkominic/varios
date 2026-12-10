# Borrador de escenas del ep53 (grupo S7): am-fuentes (la pausa de las fuentes) y am-carro (el carro y Ptolomeo).
# Formato del 11: E[id] = (título, comentario de cabecera, cuerpo). Lo genera atomo/herramientas/generar-escenas.py.
E = {}

# ── ayudantes comunes de las dos escenas (se pegan al principio de cada cuerpo) ──────────────────────────────────────
H = r'''
const K = hex('#1a1424'), ease = (u) => u * u * (3 - 2 * u), voz = (t) => E.energia(t);
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const bay = (x, y) => (B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const hs = (x, y, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const rgb = (c) => [c & 255, (c >>> 8) & 255, (c >>> 16) & 255];
const mezcla = (c1, c2, f) => { const a = rgb(c1), b = rgb(c2); return (0xff000000 | (Math.round(a[2] + (b[2] - a[2]) * f) << 16) | (Math.round(a[1] + (b[1] - a[1]) * f) << 8) | Math.round(a[0] + (b[0] - a[0]) * f)) >>> 0; };
const osc = (x, y, f, c2 = K) => { x = Math.round(x); y = Math.round(y); const c = R.pget(x, y); if (c) R.pset(x, y, mezcla(c, c2, f)); };
// la sombra de contacto bajo los pies de un chibi (x = su borde izquierdo, como R.actor) o de cualquier cosa de ancho w
const sombra = (x, suelo, w = 13, f = 0.42) => { const cx = x + 7, m = Math.floor(w / 2); for (let i = -m; i <= m; i++) { osc(cx + i, suelo, f); if (Math.abs(i) < m - 1) osc(cx + i, suelo + 1, f * 0.55); } };
const sombraC = (cx, y, w, f = 0.42) => { const m = Math.floor(w / 2); for (let i = -m; i <= m; i++) { osc(cx + i, y, f); if (Math.abs(i) < m - 1) osc(cx + i, y + 1, f * 0.55); } };
const actor = (d, x, suelo, t, o = {}) => { if (!o.sinSombra) sombra(x, suelo); return R.actor(d, Math.round(x), Math.round(suelo), t, o); };
const atom = (x, suelo, t, o = {}) => { const s = o.s ?? 1; if (!o.sinSombra) sombraC(x, suelo, 14 * s, 0.4); return T.AT.atom(R, x, suelo, t, o); };
// cielo tramado entre bandas (cols de arriba abajo)
const cieloT = (y0, y1, cols) => { const n = cols.length - 1; for (let y = y0; y <= y1; y++) { const g = (y - y0) / Math.max(1, y1 - y0) * n, i = Math.min(n - 1, Math.floor(g)), f = g - i; for (let x = 0; x < 320; x++) R.pset(x, y, f > bay(x, y) ? cols[i + 1] : cols[i]); } };
// una nube de tres tonos (sombra, medio, luz) con la base plana
const nube = (cx, cy, w, cols) => { const d = [[0, 0, w * 0.3], [-w * 0.3, 2, w * 0.2], [w * 0.3, 2, w * 0.22], [-w * 0.12, -w * 0.12, w * 0.2], [w * 0.14, -w * 0.08, w * 0.21]];
  R.recorte([0, 0, 319, Math.round(cy + 4)]);
  for (const [dx, dy, r] of d) R.disco(cx + dx, cy + dy + 1, r, cols[0]);
  for (const [dx, dy, r] of d) R.disco(cx + dx, cy + dy - 0.5, r * 0.9, cols[1]);
  for (const [dx, dy, r] of d) R.disco(cx + dx - r * 0.2, cy + dy - r * 0.35, r * 0.5, cols[2]);
  R.recorte(null); };
const nubes = (t, lista, cols, dx = 0) => { for (const [x0, y, w, v] of lista) { const W = 320 + w * 2; const x = (((x0 + t * v - dx) % W) + W) % W - w; nube(x, y, w, cols); } };
const pajaros = (t, n, y0, v, col, sem = 0) => { for (let k = 0; k < n; k++) { const x = Math.round(((k * 97 + sem * 31 + t * v * (0.8 + 0.1 * k)) % 380) - 30), y = Math.round(y0 + (k * 13) % 16 + Math.sin(t * 2 + k) * 2), a = Math.floor(t * 6 + k) % 2;
  if (x > 270 && y < 48) continue; R.pset(x, y, col); R.pset(x - 1, y - a, col); R.pset(x + 1, y - a, col); R.pset(x - 2, y - 1 + a, col); R.pset(x + 2, y - 1 + a, col); } };
// el sol de Egipto de Ptolomeo: un disco de oro con 16 rayos que giran (r: radio del disco)
const solEgipto = (cx, cy, r, t, u = 1) => { if (u <= 0) return; const oro = hex('#f8d050'), oroL = hex('#fff4b0'), oroS = hex('#c8901e');
  R.halo(cx, cy, r * 3.2 * u, [hex('#f8c860'), hex('#fce690'), hex('#fff6c8')], 0.9);
  for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2 + t * 0.6, L = (k % 2 ? r * 1.5 : r * 2.4) * u, w = k % 2 ? 0 : 1;
    const x1 = cx + Math.cos(a) * (r + 1), y1 = cy + Math.sin(a) * (r + 1), x2 = cx + Math.cos(a) * (r + L), y2 = cy + Math.sin(a) * (r + L);
    R.linea(x1, y1, x2, y2, oroS); if (w) R.linea(x1 + 1, y1, x2 + 1, y2, oro); }
  R.disco(cx, cy, r * u + 1, K); R.disco(cx, cy, r * u, oroS); R.disco(cx - 0.5, cy - 0.5, r * u * 0.85, oro); R.disco(cx - r * 0.3, cy - r * 0.3, r * u * 0.35, oroL); };
'''

# ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
E['am-fuentes'] = ('Las fuentes', '''// AM-FUENTES (frase 31, «fíjate»), la PAUSA: casi todo lo que sabemos de Alejandro viene de libros perdidos, y uno de
// ellos lo escribió Ptolomeo. Siete planos (sin cartela; la barra del año solo en el recuerdo de Mieza):
// 1. el estudio entero: Atom trae el último libro y lo pone en lo alto de la pila de la mesa; la pila se tambalea y en
//    «problem» se le sale el de abajo, roto y en blanco: «!»; en la pizarra, la pila de tiza con un «?»;
// 2. la biblioteca de rollos: siete estuches con un emblema (los que le conocieron) se encienden en «people who knew him»
//    y en «almost nothing has survived» se deshacen en polvo uno tras otro; queda un jirón; el bibliotecario se asusta;
// 3. la calzada de los miliarios: Atom anda por una calzada romana que pasa en travelling; miliarios 100, 200…; en «300»
//    y «500» se encienden los dos libros que nos quedan, con su número grande;
// 4. el cuarto del copista romano: el calígrafo copia de un rollo viejo a uno nuevo; en «lost» el viejo se deshace;
// 5. una biblioteca de hoy: un historiador lee el libro en el que más confían; sobre él aparece el rollo perdido,
//    fantasma, y un hilo de oro los une en «behind the account»; el historiador asiente en «trust»;
// 6. Mieza de noche (343): Aristóteles señala la luna y los dos chicos, en el banco, uno al lado del otro; Atom,
//    luciérnaga, traza su órbita alrededor del amigo en «at his side»;
// 7. el estudio, la mesa de cerca: Atom desenrolla el rollo perdido; en la pizarra, un perfil con corona de laurel
//    («remembered»); en «Ptolemy» sale del rollo el sol de Egipto y Atom levanta una ceja.''', H + r'''
import * as EN from '/atomo/plato/escenas/en-comun.js';
const f = (u) => en('fijate', u);
// cortes en la palabra: «Of» 5.86, «The» 11.44, «after» 17.72, «And» 22.34, «was» 27.96, «and» 32.52
const P2 = 5.86, P3 = 11.44, P4 = 17.72, P5 = 22.34, P6 = 27.96, P7 = 32.52;
const PROBLEM = 3.60, KNEW = 7.36, NOTHING = 8.98, SURVIVED = 9.94, N300 = 14.66, N500 = 16.52, LOST = 20.52;
const LOSTB = 23.24, BEHIND = 24.88, TRUST = 27.0, SIDE = 30.24, REMEMBERED = 34.74, PTOLEMY = 36.16;
const COLS = ['#7a2a2a', '#2a4a7a', '#3a6a3a', '#8a6a2a', '#5a2a6a', '#a8582a', '#2a5a5a', '#6a3a1a'].map(hex);

// un libro tumbado visto de lado (x0: izquierda, y: lo alto de la tapa, w, h): tapa, lomo, cantos de las hojas
const libroLado = (x0, y, w, h, col, o = {}) => {
  const sh = mezcla(col, K, 0.45), lz = mezcla(col, hex('#ffffff'), 0.25), hoja = o.blanco ? hex('#f4f0e4') : hex('#e8dcc0');
  R.rect(x0, y, x0 + w, y + h, K);
  R.rect(x0 + 1, y + 1, x0 + w - 1, y + h - 1, col); R.rect(x0 + 1, y + 1, x0 + w - 1, y + 1, lz); R.rect(x0 + 1, y + h - 1, x0 + w - 1, y + h - 1, sh);
  R.rect(x0 + w - 3, y + 2, x0 + w - 1, y + h - 2, hoja); for (let yy = y + 2; yy < y + h - 1; yy += 1) R.pset(x0 + w - 2, yy, mezcla(hoja, K, 0.25));
  R.rect(x0 + 3, y + 1, x0 + 3, y + h - 1, sh); R.rect(x0 + 6, y + 1, x0 + 6, y + h - 1, sh);   // los nervios del lomo
  if (o.roto) { for (let k = 0; k < 6; k++) { const xx = x0 + w - 2 + (k % 3), yy = y + 1 + k; R.pset(xx + 1, yy, hoja); R.pset(xx + 2, yy - 1, K); } R.pset(x0 + 10, y, hoja); R.pset(x0 + 11, y - 1, hoja); R.pset(x0 + 12, y, K); }
};

// ── 1 · el estudio entero: la pila de libros ──
const pila = [[34, 5, 0, { roto: true, blanco: true }], [30, 4, 1, { blanco: true }], [32, 5, 2, { roto: true }], [28, 4, 3, {}], [31, 4, 4, {}], [26, 4, 5, {}], [29, 5, 6, {}]];
const p1 = (t) => {
  const tiza = hex('#e8f0e0'), tizaS = hex('#9ab0a0');
  const pizarra = (R, t, [x0, y0, x1, y1]) => {
    const cx = Math.round((x0 + x1) / 2) - 10, base = y1 - 8, n = Math.min(7, Math.floor(tramo(t, 0.3, 2.4) * 7.99));
    for (let k = 0; k < n; k++) { const w = [30, 26, 28, 24, 27, 22, 25][k], y = base - k * 6; const d = k < 2 && t > PROBLEM ? 2 : 0;
      R.linea(cx - w / 2, y, cx + w / 2, y, tiza, d); R.linea(cx - w / 2, y - 5, cx + w / 2, y - 5, tiza, d); R.linea(cx - w / 2, y, cx - w / 2, y - 5, tiza, d); R.linea(cx + w / 2, y, cx + w / 2, y - 5, tiza, d);
      if (k < 2 && t > PROBLEM) { R.linea(cx - w / 2 + 3, y - 1, cx - w / 2 + 9, y - 4, tizaS); } }
    const q = tramo(t, PROBLEM, PROBLEM + 0.5); if (q > 0) { const qx = cx + 30, qy = base - 26; R.recorte([x0, y0, x1, y1]);
      const P = [[0, -8], [3, -9], [6, -8], [7, -5], [5, -2], [3, 0], [3, 3]]; for (let k = 0; k < Math.round(q * 6); k++) R.linea(qx + P[k][0], qy + P[k][1], qx + P[k + 1][0], qy + P[k + 1][1], tiza);
      if (q >= 1) { R.pset(qx + 3, qy + 6, tiza); R.pset(qx + 4, qy + 6, tiza); } }
  };
  const o = { pizarra };
  const ge = T.estudio(R, t, o);
  const tab = ge.tablero ?? 134, px = 245;
  // la pila: cada libro, con su tambaleo; el de abajo se sale en «problem»
  const pone = tramo(t, 1.85, 2.25), temb = t > 2.25 ? Math.sin((t - 2.25) * 22) * Math.exp(-(t - 2.25) * 3.2) * 2.2 : 0;
  const sale = tramo(t, PROBLEM, PROBLEM + 0.35);
  let y = tab;
  pila.forEach(([w, h, c, ob], k) => { y -= h + 1; const dx = Math.round(temb * (k / 7)) + (k === 0 ? Math.round(sale * 9) : 0) + (k > 0 && sale > 0 ? Math.round(Math.sin(t * 30) * (1 - sale) ) : 0);
    libroLado(Math.round(px - w / 2) + dx + (k % 2 ? 1 : -1), y + (k > 0 ? Math.round(sale * 1) : 0), w, h, COLS[c], ob); });
  const topY = y;
  // Atom trae el último libro
  const ida = tramo(t, 0.35, 1.75), x = lerp(150, 206, ease(ida));
  const r = atom(Math.round(x), 160, t, { s: 2, dir: t > PROBLEM + 1.4 ? -1 : 1, pose: ida > 0 && ida < 1 ? 'camina' : t < 2.25 ? 'sostiene' : t > PROBLEM + 1.4 ? 'piensa' : 'quieto', cara: t > PROBLEM && t < PROBLEM + 1.4 ? 'sorpresa' : t > PROBLEM + 1.4 ? 'normal' : 'sonrisa', habla: voz(t) });
  if (pone < 1) { const [mx, my] = r.mano; const bx = lerp(mx - 4, px - 14, pone), by = lerp(my - 6, topY - 6, pone); libroLado(Math.round(bx), Math.round(by), 28, 5, COLS[7]); }
  else libroLado(px - 14 + Math.round(temb), topY - 6, 28, 5, COLS[7]);
  if (sale > 0) { // hojas en blanco que se escapan del libro de abajo
    for (let k = 0; k < 4; k++) { const s = Math.max(0, t - PROBLEM - k * 0.12); if (s <= 0) continue; const hx = px + 18 + s * 16 + k * 3, hy = tab - 6 + s * s * 14 - Math.sin(s * 6 + k) * 3; if (hy < 160) { R.rect(Math.round(hx), Math.round(hy), Math.round(hx) + 3, Math.round(hy) + 2, hex('#f4f0e4')); R.pset(Math.round(hx) + 3, Math.round(hy) + 2, K); } }
    R.icono('!', px + 16, topY - 30 - Math.round(Math.sin(tramo(t, PROBLEM, PROBLEM + 0.3) * Math.PI) * 5), hex('#ffe070'), K, 3);
  }
  T.estudioDelante(R, t, o);
};

// ── 2 · la biblioteca de rollos: los libros de los que le conocieron se deshacen ──
let BF2 = null;
const fondoBiblio = () => {
  if (BF2) { R.copiar(BF2); return; }
  BF2 = R.nuevo(); const prev = R.usar(BF2);
  // la pared alta de estuco, tranquila (la barra del año y Atom), con un friso rojo de meandro
  for (let y = 0; y < 42; y++) for (let x = 0; x < 320; x++) { let c = mezcla(hex('#e2d4b0'), hex('#c8b48c'), y / 60 + (hs(x >> 2, y >> 2) > 0.8 ? 0.05 : 0));
    if (y < 16) { const v = x % 40; c = v < 3 ? hex('#3a2416') : y === 15 ? hex('#3a2416') : (hs(x >> 3, y, 2) > 0.5 ? hex('#6a4426') : hex('#5e3c22')); if (v >= 3 && y % 5 === 0 && hs(x, y) > 0.6) c = hex('#4a2e1a'); if (x > 270) c = mezcla(c, hex('#5e3c22'), 0.6); }
    else if (y < 19) c = y === 16 ? hex('#8a6a4a') : hex('#b8a07a');
    else if (x < 270 && (y === 24 || y === 37) ) c = hex('#b8a47c');
    else if (x < 270 && y > 24 && y < 37 && (x % 54 === 0 || x % 54 === 53)) c = hex('#b8a47c');
    R.pset(x, y, c); }
  for (let k = 0; k < 5; k++) { const cx = 27 + k * 54; if (cx > 260) continue; R.disco(cx, 30, 4, hex('#c8b48c')); R.disco(cx, 30, 3, hex('#a8402a')); R.pset(cx, 30, hex('#e8c070')); R.linea(cx - 14, 30, cx - 7, 30, hex('#6a8a4a')); R.linea(cx + 7, 30, cx + 14, 30, hex('#6a8a4a')); }
  R.rect(0, 42, 319, 48, hex('#8a2a22')); R.rect(0, 42, 319, 42, hex('#5a1a14')); R.rect(0, 48, 319, 48, hex('#5a1a14'));
  for (let x = 0; x < 320; x += 8) { const c = hex('#e8c070'); R.rect(x + 1, 44, x + 5, 44, c); R.rect(x + 5, 44, x + 5, 46, c); R.rect(x + 3, 46, x + 5, 46, c); R.rect(x + 3, 45, x + 3, 46, c); R.rect(x + 1, 44, x + 1, 47, c); }
  // la estantería de nichos (8 × 4) con rollos y etiquetas
  const mad = hex('#6a4424'), madL = hex('#94643a'), madS = hex('#40281a'), hueco = hex('#24160e'), huecoL = hex('#3a2616');
  R.rect(4, 49, 315, 131, madS); R.rect(5, 49, 314, 130, mad);
  for (let fy = 0; fy < 4; fy++) for (let cx = 0; cx < 8; cx++) {
    const x0 = 8 + cx * 38, y0 = 52 + fy * 20, x1 = x0 + 34, y1 = y0 + 16;
    R.rect(x0, y0, x1, y1, hueco); R.rect(x0, y0, x1, y0 + 2, huecoL); R.rect(x0, y1 + 1, x1, y1 + 1, madL); R.rect(x0 - 1, y0, x0 - 1, y1, madS);
    // los rollos de canto: discos con su varilla
    const n = 4 + Math.floor(hs(cx, fy, 3) * 3), vacio = hs(cx, fy, 9) > 0.86;
    if (vacio) { R.rect(x0 + 4, y1 - 3, x1 - 6, y1, hex('#4a3020')); continue; }
    for (let k = 0; k < n * 2; k++) { const fila = k < n ? 1 : 0, j = k % n, rx = x0 + 5 + j * Math.floor(28 / n) + (fila ? 2 : 0), ry = y1 - 4 - fila * 6;
      const tono = ['#eadcb4', '#d8c08a', '#c8a870', '#b08a58', '#e8d0a0'][Math.floor(hs(rx, ry, 1) * 5)];
      R.disco(rx, ry, 3.2, K); R.disco(rx, ry, 2.6, hex(tono)); R.pset(rx - 1, ry - 1, mezcla(hex(tono), hex('#ffffff'), 0.4)); R.pset(rx, ry, hex('#5a3a20'));
      if (hs(rx, ry, 2) > 0.78) { const tc = hex(['#a83a2a', '#3a6aa8', '#3a8a4a', '#c8902a'][Math.floor(hs(rx, ry, 5) * 4)]); R.rect(rx, ry + 3, rx + 2, ry + 6, tc); R.pset(rx + 2, ry + 6, K); } }
  }
  for (let x = 4; x < 316; x += 1) { R.pset(x, 49, madL); }
  // el zócalo y el suelo de mosaico (ajedrezado de barro y caliza con su cenefa de olas)
  R.rect(0, 131, 319, 136, hex('#3a2418')); R.rect(0, 131, 319, 131, madL);
  for (let y = 137; y < 180; y++) for (let x = 0; x < 320; x++) { const s = 4 + Math.floor((y - 137) / 10), a = (Math.floor(x / (s * 2)) + Math.floor((y - 137) / s)) & 1;
    R.pset(x, y, a ? hex('#d8c8a0') : hex('#b0784a')); if (((x + y) % s) === 0 && hs(x, y) > 0.6) R.pset(x, y, hex('#8a5a3a')); }
  for (let x = 0; x < 320; x++) { const w = Math.round(Math.sin(x * 0.4) * 1.5); R.pset(x, 141 + w, hex('#2a2a30')); R.pset(x, 142 + w, hex('#2a2a30')); }
  // la mesa de lectura (cedro): tablero, canto, patas de león y travesaño
  const ce = hex('#8a5230'), ceL = hex('#b8764a'), ceS = hex('#4a2a18');
  R.rect(52, 119, 268, 127, K); R.rect(53, 120, 267, 122, ceL); R.rect(53, 123, 267, 126, ce); for (let x = 56; x < 266; x += 7) R.pset(x, 124 + (x % 3 === 0 ? 1 : 0), ceS);
  for (const lx of [62, 252]) { R.rect(lx, 127, lx + 6, 158, K); R.rect(lx + 1, 127, lx + 5, 157, ce); R.rect(lx + 1, 127, lx + 1, 157, ceL); R.rect(lx - 2, 154, lx + 8, 160, K); R.rect(lx - 1, 155, lx + 7, 159, hex('#c8a040')); R.rect(lx - 1, 155, lx + 7, 155, hex('#f0d070')); }
  R.rect(68, 146, 252, 149, K); R.rect(68, 147, 252, 148, ce);
  for (let x = 54; x < 268; x++) { osc(x, 161, 0.35); osc(x, 160, 0.2); }
  R.usar(prev); R.copiar(BF2);
};
const ICON7 = ['casco', 'lanza', 'barco', 'corona', 'luna', 'reloj', 'globo'];
const CAPS = ['#7a2a24', '#2a4a7a', '#4a6a2a', '#6a2a6a', '#8a6a2a', '#2a5a5a', '#5a3a1a'].map(hex);
const ORDEN = [2, 5, 0, -1, 4, 1, 3];   // el orden en que se deshacen (la del medio, la 3, queda en jirón)
// un estuche (capsa) de cuero con su rollo; u: lo deshecho (0 entero, 1 polvo); jiron: solo se deshace arriba a la derecha
const capsa = (cx, base, k, t, u, luz, jiron) => {
  const w = 16, h = 24, x0 = cx - 8, y0 = base - h, col = CAPS[k], cl = mezcla(col, hex('#ffffff'), 0.25), cs = mezcla(col, K, 0.45), oro = hex('#e0b440');
  for (let j = 0; j <= h; j++) for (let i = 0; i <= w; i++) {
    const x = x0 + i, y = y0 + j, d = jiron ? (i / w * 0.6 + (1 - j / h) * 0.6) : 1;
    if (u > 0 && hs(x, y, k) < u * d * 1.15) continue;
    let c = i === 0 || i === w || j === h ? K : i < 4 ? cl : i > 12 ? cs : col;
    if (j < 4) c = j === 0 ? K : i === 0 || i === w ? K : j < 2 ? hex('#f0e0b8') : hex('#c8a870');   // la tapa con el rollo asomando
    if (j === 6 || j === 19) c = i === 0 || i === w ? K : oro;
    R.pset(x, y, c);
  }
  // el medallón con el emblema de quien lo escribió
  if (u < 0.35) { const my = y0 + 12; R.disco(cx, my, 5.5, K); R.disco(cx, my, 4.8, luz > 0 ? mezcla(oro, hex('#fff6c0'), luz) : oro); R.disco(cx, my, 3.8, mezcla(col, K, 0.6));
    R.icono(ICON7[k], cx - 3, my - 3, luz > 0 ? hex('#fff6c0') : hex('#e8d0a0'), K, 1); }
};
const p2 = (t) => {
  fondoBiblio();
  // la lucerna colgada que se mece, con su luz
  const lx = 200 + Math.round(Math.sin(t * 1.1) * 2), ly = 58;
  R.linea(200, 0, lx, ly - 6, hex('#5a4a30')); R.halo(lx, ly, 46, [hex('#f8d890'), hex('#fce8b0')], 0.55);
  R.rect(lx - 7, ly - 2, lx + 7, ly + 3, K); R.rect(lx - 6, ly - 1, lx + 6, ly + 2, hex('#b8823a')); R.rect(lx - 6, ly - 1, lx + 6, ly - 1, hex('#e0b060'));
  const fl = Math.sin(t * 13) * Math.sin(t * 5.3) > 0 ? 1 : 0; R.rect(lx + 7, ly - 4 - fl, lx + 8, ly - 1, hex('#ffd060')); R.pset(lx + 7, ly - 5 - fl, hex('#fff4c0'));
  T.motas(R, t, 150, 260, 60, 118, 16, hex('#fff0c0'));
  // el bibliotecario entra con un cesto de rollos y se asusta
  const bu = tramo(t, P2 + 0.2, P2 + 2.4), bx = lerp(-16, 30, bu);
  const rb = actor(EL.escriba1, bx, 150, t, { dir: 1, anda: bu > 0 && bu < 1, sorpresa: t > NOTHING + 0.2 && t < SURVIVED + 0.8, triste: t > SURVIVED + 0.8, sostiene: true });
  if (rb?.mano) { const [mx, my] = rb.mano.map(Math.round); R.rect(mx - 4, my - 2, mx + 4, my + 4, K); R.rect(mx - 3, my - 1, mx + 3, my + 3, hex('#a8783a')); for (let i = -2; i <= 2; i += 2) R.disco(mx + i, my - 2, 1.6, hex('#eadcb4')); }
  // los siete estuches sobre la mesa
  for (let k = 0; k < 7; k++) {
    const cx = 82 + k * 26, ord = ORDEN[k], c0 = NOTHING + (ord < 0 ? 4.5 : ord) * 0.17, u = tramo(t, c0, c0 + 0.55);
    const luz = Math.max(0, Math.min(1, (t - (KNEW - 0.9 + k * 0.17)) * 4)) * (1 - tramo(t, NOTHING - 0.3, NOTHING));
    capsa(cx, 121, k, t, ord < 0 ? Math.min(u, 0.85) : u, luz, ord < 0);
    if (u > 0 && u < 1 || (t > c0 && t < c0 + 1.4)) { // el polvo que cae y se queda en un montoncito
      for (let q = 0; q < 16; q++) { const s = t - c0 - hs(q, k) * 0.4; if (s <= 0) continue; const px = cx - 7 + hs(q, k, 2) * 14 + Math.sin(s * 3 + q) * 2, py = 100 + hs(q, k, 4) * 20 + s * s * 40; if (py < 121) R.pset(Math.round(px), Math.round(py), hex(['#8a7a62', '#b0a080', '#5a4a3a'][q % 3])); } }
    if (u > 0.5 && ord >= 0) { R.rect(cx - 7, 119, cx + 7, 120, hex('#6a5a42')); R.rect(cx - 5, 117, cx + 5, 118, hex('#8a7a62')); R.rect(cx - 2, 116, cx + 2, 116, hex('#b0a080')); }
  }
  // Atom, a la derecha, señala los estuches y luego se queda triste
  atom(292, 168, t, { s: 2, dir: -1, pose: t > P2 + 0.5 && t < NOTHING - 0.2 ? 'senala' : t > SURVIVED + 0.4 ? 'piensa' : 'quieto', cara: t > NOTHING && t < SURVIVED + 0.4 ? 'sorpresa' : t > SURVIVED + 0.4 ? 'triste' : 'normal', habla: voz(t) });
};

// ── 3 · la calzada de los miliarios: de su muerte a los libros que nos quedan (300 y 500 años) ──
const camX = (t) => 360 * ease(tramo(t, P3 + 0.15, P4 - 0.8));
const MX = (k) => 70 + k * 110;
const monte = (wx, k) => Math.sin(wx * 0.013 + k) * 8 + Math.sin(wx * 0.031 + k * 2) * 4 + Math.sin(wx * 0.071) * 2;
const cipres = (x, base, h, t) => { const sw = Math.round(Math.sin(t * 1.4 + x) * 1); R.poligono([[x - 3, base], [x + 3, base], [x + 1 + sw, base - h], [x - 1 + sw, base - h]], hex('#1e3a22')); R.linea(x - 1, base - 2, x + sw, base - h + 2, hex('#2e5a32')); R.pset(x, base - h, hex('#1e3a22')); R.rect(x - 1, base, x + 1, base + 1, hex('#4a3020')); };
const olivo = (x, base, t) => { R.rect(x, base - 6, x + 1, base, hex('#5a4030')); const sw = Math.sin(t * 1.7 + x) > 0.4 ? 1 : 0; R.disco(x + sw, base - 9, 5, hex('#4a6a3a')); R.disco(x - 2 + sw, base - 10, 3, hex('#7a9a5a')); R.pset(x + 2, base - 7, hex('#8aaa6a')); };
const p3 = (t) => {
  const cam = camX(t);
  cieloT(0, 86, ['#5a9ad8', '#7ab4e4', '#a8d0ec', '#d8ecf4'].map(hex));
  R.halo(232, 34, 18, [hex('#fff4c8'), hex('#ffffff')], 1.0); R.disco(232, 34, 6, hex('#fff8d8'));
  nubes(t, [[20, 30, 46, 2], [170, 22, 38, 2]], [hex('#b8c8dc'), hex('#e4ecf4'), hex('#ffffff')], cam * 0.04);
  nubes(t, [[90, 52, 30, 5], [250, 58, 26, 5]], [hex('#a8bcd4'), hex('#d8e4f0'), hex('#f8fcff')], cam * 0.08);
  pajaros(t, 4, 50, 14, hex('#3a3a4a'));
  // los montes lejanos, las colinas con cipreses, olivos y una villa (en paralaje)
  for (let x = 0; x < 320; x++) { const w = x + cam * 0.15, y = Math.round(80 + monte(w, 1)); for (let yy = y; yy < 104; yy++) R.pset(x, yy, yy === y ? hex('#8aa0c0') : (yy + x) % 7 === 0 ? hex('#7a90b0') : hex('#90a8c4')); }
  for (let x = 0; x < 320; x++) { const w = x + cam * 0.4, y = Math.round(100 + monte(w, 4) * 0.8); for (let yy = y; yy < 130; yy++) { const fr = Math.floor((w + yy * 3) / 70) % 3; let c = yy - y < 2 ? hex('#a8b860') : fr === 0 ? ((yy % 3) === 0 ? hex('#7a8a3c') : hex('#98a450')) : fr === 1 ? ((Math.floor(w) + yy) % 4 === 0 ? hex('#b89a50') : hex('#c8ac60')) : (hs(w >> 1, yy >> 1) > 0.8 ? hex('#6a8a3a') : hex('#88a048')); R.pset(x, yy, c); } }
  for (let k = -2; k < 12; k++) { const wx = k * 46 + 10, x = Math.round(wx - cam * 0.4); if (x < -20 || x > 340) continue; const y = Math.round(100 + monte(wx, 4) * 0.8);
    if (k % 4 === 1) { R.rect(x - 12, y - 10, x + 12, y + 2, hex('#e8dcc0')); R.rect(x - 12, y - 10, x + 12, y - 10, K); R.poligono([[x - 15, y - 10], [x + 15, y - 10], [x + 8, y - 17], [x - 8, y - 17]], hex('#a84a2e')); R.rect(x - 4, y - 5, x - 1, y + 2, hex('#4a2a18')); R.rect(x + 5, y - 7, x + 8, y - 4, hex('#3a2a20')); }
    else { cipres(x, y + 6, 22 + (k % 3) * 4, t); olivo(x + 16, y + 10, t); } }
  // las ovejas que pastan en la colina (en paralaje)
  for (let k = 0; k < 4; k++) { const wx = 150 + k * 19, x = Math.round(wx - cam * 0.4), y = Math.round(118 + (k % 2) * 4), c = Math.floor(t * 1.5 + k) % 3 === 0;
    if (x < -10 || x > 330) continue; R.rect(x, y - 3, x + 5, y, hex('#f0ece0')); R.rect(x, y - 3, x + 5, y - 3, hex('#ffffff')); R.pset(x + (c ? 6 : 6), y - (c ? 1 : 3), hex('#3a3a3a')); R.pset(x + 1, y + 1, K); R.pset(x + 4, y + 1, K); }
  // la calzada: el arcén, el empedrado de basalto y el bordillo
  for (let y = 130; y < 180; y++) for (let x = 0; x < 320; x++) { const w = x + cam;
    let c;
    if (y < 134) c = hs(w >> 1, y) > 0.5 ? hex('#8a9a48') : hex('#7a8a3e');
    else if (y < 136) c = hex('#a89878');
    else if (y < 152) { const fila = Math.floor((y - 136) / 5), bx = Math.floor((w + fila * 7) / 11), jx = (w + fila * 7) % 11, jy = (y - 136) % 5; c = jx === 0 || jy === 0 ? hex('#3a3a40') : hs(bx, fila) > 0.5 ? hex('#6a6a72') : hex('#5a5a62'); if (jy === 1 && jx > 1 && jx < 6) c = hex('#80808a'); }
    else if (y < 155) c = y === 152 ? hex('#3a3a40') : hex('#b8a888');
    else c = (hs(w >> 1, y >> 1) > 0.7 ? hex('#6a8a34') : hex('#7a9a3e'));
    R.pset(x, y, c); }
  for (let x = 0; x < 320; x++) { const w = x + cam; if (hs(w, 3) > 0.9) { R.pset(x, 158 + (w % 9), hex('#e8d040')); } if (hs(w, 4) > 0.93) R.pset(x, 166 + (w % 11), hex('#e05a5a')); }
  // los miliarios: 0 es la estela de su muerte (con la corona); luego cada cien años
  for (let k = 0; k <= 5; k++) { const x = Math.round(MX(k) - cam); if (x < -20 || x > 340) continue; const base = 160;
    sombraC(x + 2, base, 16, 0.4);
    if (k === 0) { R.rect(x - 7, base - 24, x + 7, base, K); R.rect(x - 6, base - 23, x + 6, base - 1, hex('#d8d0c0')); R.rect(x - 6, base - 23, x - 5, base - 1, hex('#f0ece0')); R.rect(x + 5, base - 23, x + 6, base - 1, hex('#a8a090')); R.icono('corona', x - 3, base - 18, hex('#c8902a'), hex('#7a5a20'), 1); continue; }
    R.rect(x - 12, base - 26, x + 12, base, K); R.rect(x - 11, base - 25, x + 11, base - 1, hex('#c8c0ac')); R.rect(x - 11, base - 25, x - 8, base - 1, hex('#e4dcc8')); R.rect(x + 8, base - 25, x + 11, base - 1, hex('#9a927e')); R.rect(x - 13, base - 28, x + 13, base - 26, hex('#9a927e')); R.rect(x - 13, base - 28, x + 13, base - 28, K);
    for (let q = 0; q < 6; q++) R.pset(x - 9 + Math.floor(hs(q, k) * 18), base - 4 - Math.floor(hs(q, k, 3) * 20), hex('#8a8270'));
    R.numero(String(k * 100), x + 1, base - 11, { centro: true, color: hex('#3a3430'), sombra: false });
    if (k === 3 || k === 5) { // el libro que nos queda, en su pedestal, que se enciende cuando la voz dice el número
      const n = k === 3 ? N300 : N500, on = tramo(t, n - 0.15, n + 0.25), bx = x + 30;
      R.rect(bx - 8, base - 14, bx + 8, base, K); R.rect(bx - 7, base - 13, bx + 7, base - 1, hex('#b8b0a0')); R.rect(bx - 7, base - 13, bx + 7, base - 12, hex('#e0d8c8'));
      if (on > 0) R.halo(bx, base - 20, 20 * on, [hex('#f8d870'), hex('#fff2b0')], 1.1);
      const lc = k === 3 ? hex('#2a4a8a') : hex('#8a2a2a'); R.rect(bx - 9, base - 21, bx + 9, base - 14, K); R.rect(bx - 8, base - 20, bx - 1, base - 15, hex('#f4ecd8')); R.rect(bx + 1, base - 20, bx + 8, base - 15, hex('#f4ecd8')); R.rect(bx, base - 21, bx, base - 14, lc); R.rect(bx - 9, base - 15, bx + 9, base - 14, lc);
      for (let l = 0; l < 3; l++) { R.linea(bx - 7, base - 19 + l * 2, bx - 2, base - 19 + l * 2, hex('#9a9080')); R.linea(bx + 2, base - 19 + l * 2, bx + 7, base - 19 + l * 2, hex('#9a9080')); }
      if (on > 0) R.numero(String(k * 100), bx, base - 40 - Math.round(on * 6), { tam: 16, centro: true }); }
  }
  // un viajero con su burro que viene de frente (en el mundo)
  const vx = Math.round(560 - (t - P3) * 14 - cam);
  if (vx > -30 && vx < 340) { sombraC(vx + 9, 141, 22, 0.35); R.caballo(vx - 4, 141, t, { dir: -1, color: hex('#8a8078'), sombra: hex('#5a5048') }); actor(EL.romanoPileo2, vx + 24, 141, t, { dir: -1, anda: true }); }
  // Atom anda por la calzada
  const ua = tramo(t, P3 + 0.15, P4 - 0.8), ax = Math.round(lerp(40, 196, ease(ua)));
  atom(ax, 150, t, { s: 2, dir: 1, pose: ua > 0 && ua < 1 ? 'camina' : t > N500 ? 'senala' : 'quieto', cara: t > N300 ? 'sonrisa' : 'normal', habla: voz(t) });
  // matas del primer término (más deprisa que la calzada)
  for (let k = 0; k < 9; k++) { const x = Math.round(((k * 61 - cam * 1.25) % 400 + 400) % 400) - 40, y = 178; const sw = Math.round(Math.sin(t * 2 + k) * 1);
    for (let i = 0; i < 7; i++) R.linea(x + i * 2, y, x + i * 2 + sw + (i - 3), y - 7 - (i % 3) * 2, i % 2 ? hex('#3a6a2a') : hex('#4a8a34')); if (k % 3 === 0) R.disco(x + 6, y - 10, 1.5, hex('#e8d040')); }
};

// ── 4 · el cuarto del copista romano: copia de un rollo viejo que se pierde ──
let BF4 = null;
const fondoCopista = () => {
  if (BF4) { R.copiar(BF4); return; }
  BF4 = R.nuevo(); const prev = R.usar(BF4);
  // arriba, el enlucido ocre, tranquilo; la guirnalda pintada; los paneles rojos pompeyanos con sus filetes y viñetas
  for (let y = 0; y < 40; y++) for (let x = 0; x < 320; x++) { let c = mezcla(hex('#e8d8b0'), hex('#d4c094'), y / 48 + (hs(x >> 2, y >> 2) > 0.85 ? 0.05 : 0));
    if (y < 12) { const v = x % 32; c = v < 4 ? (v === 0 ? hex('#2a1a10') : hex('#5a3820')) : (y === 11 ? hex('#2a1a10') : hs(x >> 2, y, 3) > 0.5 ? hex('#7a5030') : hex('#6a4428')); if (x > 268) c = mezcla(c, hex('#6a4428'), 0.7); }
    else if (y < 20) c = y === 12 ? hex('#f0e4c8') : y === 19 ? hex('#a8946c') : ((x % 6) < 3 && y > 14 ? hex('#c8b48a') : hex('#e0d0ac'));
    else if (x < 268 && y > 24 && y < 36) { const k = Math.floor(x / 44); if (x % 44 === 2 || x % 44 === 41 || y === 25 || y === 35) c = hex('#b89c6c'); else if ((x % 44) > 16 && (x % 44) < 27 && y > 27 && y < 33) c = k % 2 ? hex('#5a7a8a') : hex('#8a5a3a'); }
    R.pset(x, y, c); }
  R.rect(0, 40, 319, 46, hex('#2a2a2a')); for (let x = 0; x < 320; x++) { const y = 43 + Math.round(Math.sin(x * 0.2) * 1.5); R.pset(x, y, hex('#5a8a3a')); if (x % 10 === 0) R.disco(x, y, 1.5, hex('#c8402a')); }
  for (let x = 0; x < 320; x++) for (let y = 47; y < 118; y++) { const panel = Math.floor(x / 64), px = x % 64; let c = hex('#a8302a');
    if (px < 8) c = hex('#1e1e22'); else if (px === 9 || px === 62) c = hex('#e8c060'); if (y === 49 || y === 115) c = px >= 8 ? hex('#e8c060') : c; if (hs(x >> 1, y >> 1, panel) > 0.92 && px >= 10 && px < 62) c = mezcla(c, K, 0.15); R.pset(x, y, c); }
  for (let k = 0; k < 5; k++) { const cx = k * 64 + 36, cy = 80; if (cx > 190 && cx < 260) continue; R.disco(cx, cy, 6, hex('#8a2420')); R.linea(cx - 4, cy + 1, cx + 3, cy - 2, hex('#e8dcc0')); R.pset(cx + 3, cy - 3, hex('#3a3a3a')); R.linea(cx - 3, cy + 3, cx + 2, cy + 3, hex('#5a8a3a')); }
  for (let y = 118; y < 134; y++) for (let x = 0; x < 320; x++) R.pset(x, y, y === 118 ? hex('#e8c060') : hs(x >> 1, y >> 1, 7) > 0.8 ? hex('#3a3a40') : hex('#1e1e22'));
  // la ventana con postigos y el paisaje (cielo, cipreses y una colina)
  const wx0 = 206, wy0 = 52, wx1 = 254, wy1 = 96;
  for (let y = wy0; y <= wy1; y++) for (let x = wx0; x <= wx1; x++) R.pset(x, y, y < 80 ? (((y - wy0) / 28) > bay(x, y) ? hex('#a8d0ec') : hex('#7ab4e4')) : y < 86 ? hex('#8a9c50') : hex('#7a8a40'));
  for (const cx of [216, 222, 246]) { R.poligono([[cx - 2, 88], [cx + 2, 88], [cx, 66]], hex('#1e3a22')); }
  R.rect(232, 74, 242, 82, hex('#e8dcc0')); R.poligono([[230, 74], [244, 74], [237, 70]], hex('#a84a2e'));
  R.rect(wx0 - 3, wy0 - 3, wx1 + 3, wy0 - 1, hex('#5a3a20')); R.rect(wx0 - 3, wy1 + 1, wx1 + 5, wy1 + 4, hex('#d8ccb0')); R.rect(wx0 - 3, wy1 + 4, wx1 + 5, wy1 + 4, hex('#8a7a60'));
  R.rect(wx0 - 3, wy0 - 3, wx0 - 1, wy1, hex('#5a3a20')); R.rect(wx1 + 1, wy0 - 3, wx1 + 3, wy1, hex('#5a3a20'));
  for (const [sx, d] of [[wx0 - 16, 1], [wx1 + 4, -1]]) { R.rect(sx, wy0 - 2, sx + 12, wy1, K); R.rect(sx + 1, wy0 - 1, sx + 11, wy1 - 1, hex('#6a4a2a')); for (let y = wy0 + 2; y < wy1; y += 4) R.rect(sx + 2, y, sx + 10, y, hex('#4a3020')); }
  // el armario de rollos (armarium) con las puertas abiertas
  R.rect(12, 56, 74, 142, K); R.rect(13, 57, 73, 141, hex('#7a4a28')); R.rect(13, 57, 73, 58, hex('#a8703c'));
  for (let fy = 0; fy < 4; fy++) { const y0 = 62 + fy * 19; R.rect(18, y0, 68, y0 + 15, hex('#2a1a10')); R.rect(18, y0 + 15, 68, y0 + 16, hex('#a8703c'));
    for (let k = 0; k < 7; k++) { const rx = 22 + k * 7, ry = y0 + 11 - (k % 2) * 4; R.disco(rx, ry, 3, K); R.disco(rx, ry, 2.4, hex(['#eadcb4', '#d8c08a', '#c8a870'][k % 3])); R.pset(rx, ry, hex('#5a3a20')); } }
  R.rect(4, 58, 12, 140, hex('#5a3820')); R.rect(5, 59, 11, 139, hex('#8a5a30'));
  // el suelo de mosaico blanco y negro, con su cenefa
  for (let y = 134; y < 180; y++) for (let x = 0; x < 320; x++) { const s = 3 + Math.floor((y - 134) / 12); let c = ((Math.floor(x / s) + Math.floor(y / s)) & 1) ? hex('#e8e2d4') : hex('#d4ccbc'); if (y > 140 && y < 146) c = ((Math.floor(x / 4) + Math.floor(y / 2)) & 1) ? hex('#2a2a30') : hex('#e8e2d4'); R.pset(x, y, c); }
  // el emblema del suelo (un rombo con una flor) y la cenefa de delante
  for (let y = 150; y < 176; y++) for (let x = 20; x < 96; x++) { const d = Math.abs(x - 58) / 38 + Math.abs(y - 163) / 13; if (d < 1) R.pset(x, y, d > 0.86 ? hex('#2a2a30') : d > 0.7 ? hex('#a8402a') : d < 0.25 ? hex('#e0b040') : ((x + y) & 1) ? hex('#c8b48a') : hex('#b8a47a')); }
  // un ánfora en su pie, un cesto de rollos y un taburete
  R.rect(284, 118, 296, 152, K); R.disco(290, 132, 8, K); R.disco(290, 132, 7, hex('#b8683a')); R.rect(287, 112, 293, 124, hex('#b8683a')); R.rect(286, 110, 294, 112, K); R.rect(284, 116, 285, 124, K); R.rect(295, 116, 296, 124, K); R.disco(287, 129, 2, hex('#d8885a')); R.rect(286, 140, 294, 148, hex('#8a4a2a')); R.rect(282, 150, 298, 154, hex('#5a3a20'));
  R.rect(78, 148, 98, 164, K); R.rect(79, 149, 97, 163, hex('#a8803a')); for (let y = 150; y < 163; y += 3) R.linea(79, y, 97, y, hex('#806030')); for (let k = 0; k < 4; k++) { R.disco(82 + k * 4, 147, 2.4, K); R.disco(82 + k * 4, 147, 1.8, hex('#eadcb4')); }
  R.rect(240, 146, 262, 149, K); R.rect(241, 147, 261, 148, hex('#8a5a30')); R.rect(242, 149, 244, 160, K); R.rect(258, 149, 260, 160, K);
  for (const [xa, xb, yy] of [[78, 98, 165], [282, 298, 155], [240, 262, 161]]) for (let x = xa; x <= xb; x++) { R.pset(x, yy, mezcla(R.pget(x, yy), K, 0.35)); }
  // la luz de la ventana en el suelo
  for (let y = 136; y < 176; y++) for (let x = 0; x < 320; x++) { const f = (x - 150 - (y - 136) * 0.9); if (f > 0 && f < 50 && bay(x, y) > 0.55) R.pset(x, y, mezcla(R.pget(x, y), hex('#fff4d0'), 0.35)); }
  R.usar(prev); R.copiar(BF4);
};
// un rollo abierto sobre la mesa: dos cilindros y la hoja con renglones (n: cuántos renglones hay escritos); u: deshecho
const rolloMesa = (x0, y0, w, viejo, n, u, k) => {
  const hoja = viejo ? hex('#c8a870') : hex('#f4ecd4'), hojaS = viejo ? hex('#9a7a4a') : hex('#d8ccb0');
  for (let j = 0; j < 9; j++) for (let i = 0; i <= w; i++) { const x = x0 + i, y = y0 + j; if (u > 0 && hs(x, y, k) < u * 1.1) continue;
    let c = j === 0 || j === 8 ? K : j === 7 ? hojaS : hoja; if (viejo && hs(x, y, 11) > 0.9) c = hex('#7a5a30'); if (viejo && hs(x >> 1, y, 12) > 0.95 && j > 1 && j < 7) c = K;
    R.pset(x, y, c); }
  for (let l = 0; l < Math.min(3, n); l++) { const ly = y0 + 2 + l * 2, lw = Math.round((w - 10) * Math.min(1, n - l)); for (let i = 0; i < lw; i++) { const x = x0 + 5 + i; if (u > 0 && hs(x, ly, k) < u * 1.1) continue; if ((i % 5) !== 4) R.pset(x, ly, viejo ? hex('#5a4020') : hex('#2a2a3a')); } }
  for (const ex of [x0 - 2, x0 + w + 2]) { if (u > 0.6) continue; R.rect(ex - 2, y0 - 1, ex + 2, y0 + 9, K); R.rect(ex - 1, y0, ex + 1, y0 + 8, viejo ? hex('#a8885a') : hex('#e8dcc0')); R.rect(ex, y0 - 3, ex, y0 + 11, hex('#5a3a20')); }
};
const p4 = (t) => {
  fondoCopista();
  T.motas(R, t, 160, 270, 100, 170, 14, hex('#fff4d0'));
  // un gorrión en el alféizar que da saltitos
  const gs = Math.floor(t * 2) % 5, gx = 222 + (gs > 2 ? 6 : 0), gy = 95 - (gs === 1 || gs === 3 ? 1 : 0);
  R.rect(gx, gy - 3, gx + 3, gy, hex('#8a6a4a')); R.pset(gx + 4, gy - 3, hex('#5a4030')); R.pset(gx + 4, gy - 2, hex('#e0b040')); R.pset(gx, gy - 4, hex('#5a4030')); R.pset(gx + 1, gy + 1, K);
  // el perro que duerme en la alfombrilla y menea la cola
  const dx0 = 252, dy0 = 166, cola = Math.sin(t * 6) > 0 ? -1 : 0;
  sombraC(dx0 + 10, dy0 + 1, 24, 0.3); R.rect(dx0, dy0 - 6, dx0 + 18, dy0, K); R.rect(dx0 + 1, dy0 - 5, dx0 + 17, dy0 - 1, hex('#b8844a')); R.rect(dx0 + 1, dy0 - 5, dx0 + 17, dy0 - 5, hex('#d8a46a'));
  R.rect(dx0 + 15, dy0 - 9, dx0 + 22, dy0 - 3, K); R.rect(dx0 + 16, dy0 - 8, dx0 + 21, dy0 - 4, hex('#b8844a')); R.pset(dx0 + 20, dy0 - 6, K); R.rect(dx0 + 16, dy0 - 9, dx0 + 17, dy0 - 7, hex('#8a5a30'));
  R.linea(dx0, dy0 - 4, dx0 - 4, dy0 - 6 + cola, K); R.linea(dx0, dy0 - 3, dx0 - 4, dy0 - 5 + cola, hex('#b8844a'));
  if (Math.sin(t * 1.3) > 0.6) { R.pset(dx0 + 24, dy0 - 12, hex('#e8e8f0')); R.pset(dx0 + 26, dy0 - 15, hex('#e8e8f0')); }
  // el calígrafo detrás de la mesa: copia mirando del rollo viejo al nuevo; en «lost» se asusta
  const mira = Math.floor((t - P4) / 1.1) % 2 === 1 && t < LOST, asusta = t > LOST && t < LOST + 1.0;
  actor(EL.caligrafo, 150, 137, t, { dir: mira || asusta ? -1 : 1, sorpresa: asusta, brazos: t > LOST + 1.0, triste: t > LOST + 1.0, habla: t < LOST && Math.sin(t * 9) > 0.3, sinSombra: true });
  // la mesa de escribir (por delante): tablero en perspectiva y el frente de tablas con dos cuarterones
  const me = hex('#7a4a28'), meL = hex('#a8703c'), meS = hex('#4a2a18');
  R.rect(96, 124, 224, 134, K); R.rect(97, 125, 223, 132, meL); for (let x = 99; x < 222; x += 9) R.linea(x, 126, x + 3, 131, mezcla(meL, me, 0.5)); R.rect(97, 133, 223, 133, meS);
  R.rect(100, 134, 220, 157, K); R.rect(101, 134, 219, 156, me);
  for (const [a, b] of [[106, 156], [164, 214]]) { R.rect(a, 138, b, 152, meS); R.rect(a + 1, 139, b - 1, 151, me); R.rect(a + 1, 139, b - 1, 139, meL); R.rect(a + 1, 139, a + 1, 151, meL); R.disco((a + b) / 2, 145, 2, hex('#c8a040')); }
  for (let x = 98; x < 223; x++) { osc(x, 158, 0.38); osc(x, 159, 0.2); }
  // el rollo viejo (izquierda) que se pierde en «lost» y el nuevo (derecha) que se va escribiendo
  const u = tramo(t, LOST - 0.1, LOST + 0.7);
  rolloMesa(108, 124, 38, true, 3, u, 4);
  if (u > 0 && t < LOST + 1.6) for (let q = 0; q < 30; q++) { const s0 = t - LOST - hs(q, 2) * 0.5; if (s0 <= 0) continue; const px = 110 + hs(q, 3) * 36 + s0 * 22, py = 125 + hs(q, 5) * 7 - s0 * 14 + Math.sin(s0 * 5 + q) * 2; R.pset(Math.round(px), Math.round(py), hex(['#8a7a62', '#b0a080', '#6a5a42'][q % 3])); }
  if (u > 0) R.rect(112, 130, 140, 131, hex('#8a7a62'));
  rolloMesa(166, 124, 40, false, 3 * tramo(t, P4 + 0.2, LOST - 0.3), 0, 5);
  // el tintero con el cálamo y la lucerna con su llama y su humo
  R.rect(153, 124, 159, 131, K); R.rect(154, 125, 158, 130, hex('#3a3a46')); R.pset(155, 125, hex('#6a6a7a'));
  const fl = Math.sin(t * 12) * Math.sin(t * 4.7) > 0 ? 1 : 0; R.halo(216, 118, 18, [hex('#f8d070'), hex('#fff0b0')], 0.9);
  R.rect(209, 124, 221, 128, K); R.rect(210, 125, 220, 127, hex('#b8823a')); R.rect(210, 125, 220, 125, hex('#e0b060')); R.rect(221, 121 - fl, 222, 124, hex('#ffd060')); R.pset(221, 120 - fl, hex('#fff4c0'));
  for (let q = 0; q < 4; q++) { const s0 = (t * 0.7 + q * 0.25) % 1; R.pset(222 + Math.round(Math.sin(s0 * 6 + q) * 1.5), Math.round(118 - s0 * 16), mezcla(hex('#8a8a90'), hex('#e8d8b0'), s0)); }
};

// ── 5 · una biblioteca de hoy: el libro en el que más confían y, detrás, el rollo perdido ──
const p5 = (t) => {
  const o = { encuadre: 'oxford' };
  EN.qumran(R, t, o);
  // el libro abierto del historiador, sobre el escritorio (tapa granate, hojas con renglones)
  const bx = 196, by = 127, brilla = tramo(t, TRUST - 0.2, TRUST + 0.3);
  if (brilla > 0) R.halo(bx, by - 4, 18 * brilla, [hex('#f8d870'), hex('#fff2b0')], 1.0);
  R.rect(bx - 17, by - 6, bx + 17, by + 1, K); R.rect(bx - 16, by - 1, bx + 16, by, hex('#7a2030'));
  R.rect(bx - 15, by - 5, bx - 1, by - 1, hex('#f4ecd8')); R.rect(bx + 1, by - 5, bx + 15, by - 1, hex('#f4ecd8')); R.rect(bx, by - 6, bx, by, hex('#5a1a24'));
  for (let l = 0; l < 2; l++) { R.linea(bx - 13, by - 4 + l * 2, bx - 3, by - 4 + l * 2, hex('#8a8070')); R.linea(bx + 3, by - 4 + l * 2, bx + 13, by - 4 + l * 2, hex('#8a8070')); }
  const pasa = Math.floor(t * 0.7) % 3 === 0 ? Math.round(Math.sin((t * 0.7 % 1) * Math.PI) * 6) : 0; if (pasa > 0) { R.rect(bx + 1, by - 5 - pasa, bx + 12 - pasa, by - 1, hex('#fffaf0')); R.rect(bx + 12 - pasa, by - 5 - pasa, bx + 12 - pasa, by - 1, hex('#c8c0a8')); }
  // el historiador lee, y asiente en «trust»
  actor(EL.profesor, 150, 150, t, { dir: 1, sonrisa: t > TRUST, dedo: t > TRUST + 0.2 && t < TRUST + 0.9, habla: t > TRUST && Math.sin(t * 8) > 0.4 });
  // el rollo perdido, fantasma, que aparece encima; y el hilo de oro que lo une al libro
  const g = tramo(t, LOSTB - 0.4, LOSTB + 0.5), gx = 226, gy = 84 + Math.round(Math.sin(t * 1.6) * 2);
  if (g > 0) {
    const fan = hex('#e8f2ff'), fanS = hex('#9ab4e0'), fanM = hex('#c0d4f4');
    R.halo(gx, gy + 8, 34 * g, [hex('#9ab4e0'), hex('#c8dcf8')], 0.8);
    for (let j = -2; j < 18; j++) for (let i = -30; i <= 30; i++) { const x = gx + i, y = gy + j; if (bay(x, y) > g * 0.9) continue; const ai = Math.abs(i);
      if (ai > 23 && ai <= 28 && j >= -2 && j < 18) R.pset(x, y, ai === 28 || j === -2 || j === 17 ? fanS : (ai - 23) % 2 ? fanM : fan);
      else if (ai <= 23 && j >= 0 && j < 16) R.pset(x, y, j === 0 || j === 15 ? fanS : ((j - 3) % 3 === 0 && (i % 7) !== 0 && j < 13 && hs(i, j) > 0.25) ? fanS : (hs(x, y, 6) > 0.93 ? fanS : fanM)); }
    if (g >= 1 && Math.sin(t * 4) > -0.2) R.icono('?', gx - 5, gy - 18, hex('#ffffff'), hex('#5a6a90'), 2);
  }
  const hilo = tramo(t, BEHIND - 0.1, BEHIND + 0.7);
  if (hilo > 0) { const n = 40; for (let k = 0; k < n * hilo; k++) { const f = k / n, x = Math.round(lerp(gx - 8, bx + 4, f) + Math.sin(f * 6 + t * 3) * 3), y = Math.round(lerp(gy + 17, by - 7, f)); if ((k + Math.floor(t * 12)) % 4) { R.pset(x, y, hex('#f8d050')); R.pset(x + 1, y, hex('#fff0a0')); R.pset(x, y + 1, hex('#c8901e')); } } }
  T.AT.luciernaga(R, 262 + Math.sin(t * 0.9) * 10, 70 + Math.sin(t * 1.9) * 4, t, { dir: -1, brillo: 0.6, cara: t > BEHIND ? 'sorpresa' : 'normal' });
  EN.qumranDelante(R, t, o);
};

// ── 6 · Mieza, de noche (343): el amigo que estuvo a su lado desde el principio ──
const p6 = (t) => {
  const o = { encuadre: 'bosque', luz: 'noche' };
  T.mieza(R, t, o);
  actor(EL.aristotelesAM, 168, 150, t, { dir: -1, dedo: t < SIDE + 0.6, habla: Math.sin(t * 6) > 0.2 && t < SIDE });
  actor(EL.alejandroJovenAM, 96, 146, t, { dir: 1, sonrisa: t > SIDE, sinSombra: true });
  actor(EL.ptolomeoJovenAM, 116, 146, t, { dir: t > SIDE - 0.3 ? -1 : 1, sonrisa: t > SIDE, habla: t > SIDE + 0.2 && t < SIDE + 1.4 && Math.sin(t * 9) > 0, sinSombra: true });
  T.miezaDelante(R, t, { ...o, banco: true });
  // Atom, luciérnaga, traza su órbita alrededor del amigo
  const u = tramo(t, P6 + 0.5, SIDE + 0.2), a = u * Math.PI * 2 - Math.PI / 2;
  T.AT.anillo(R, 124, 130, 15, 20, t, u);
  if (u < 1) T.AT.luciernaga(R, 124 + Math.cos(a) * 15, 130 + Math.sin(a) * 20, t, { dir: Math.cos(a + 0.1) > Math.cos(a) ? 1 : -1, brillo: 0.8 });
  else T.AT.luciernaga(R, 146 + Math.sin(t * 1.3) * 3, 104 + Math.sin(t * 2.1) * 2, t, { dir: -1, brillo: 0.8, cara: 'sonrisa' });
};

// ── 7 · el estudio, la mesa: el rollo perdido, el laurel y el sol de Egipto («Ptolemy») ──
const p7 = (t) => {
  const tiza = hex('#e8f0e0');
  const pizarra = (R, t, [x0, y0, x1, y1]) => {   // una corona de laurel de tiza que se va dibujando («how he'd be remembered»)
    const u = tramo(t, P7 + 0.9, REMEMBERED + 0.3), cx = 52, cy = 38, verde = hex('#a8e0a0'), n = Math.round(u * 18);
    for (let k = 0; k < n; k++) { const lado = k % 2 ? 1 : -1, q = Math.floor(k / 2), a = Math.PI / 2 + lado * (0.35 + q * 0.3), hx = cx + Math.cos(a) * 13, hy = cy + Math.sin(a) * 9;
      const tx = -Math.sin(a) * lado, ty = Math.cos(a) * lado; R.linea(hx, hy, hx + tx * 3 + Math.cos(a) * 2, hy + ty * 3 + Math.sin(a) * 1, verde); R.linea(hx, hy, hx + tx * 3 - Math.cos(a) * 2, hy + ty * 3 - Math.sin(a) * 1, tiza); }
    if (u > 0.2) R.linea(cx - 3, cy + 9, cx + 3, cy + 9, tiza);
    if (u >= 1) R.icono('corona', cx + 24, cy - 6, tiza, hex('#3a5a4a'), 1);
  };
  const o = { camara: 'mesa', pizarra };
  T.estudio(R, t, o);
  // el rollo: cerrado; Atom lo empuja y se desenrolla
  const ab = tramo(t, P7 + 0.4, P7 + 1.8), w = Math.round(lerp(4, 60, ab)), x0 = 134, y0 = 134;
  if (w > 6) { for (let j = 0; j < 12; j++) for (let i = 0; i <= w; i++) { const x = x0 + i, y = y0 + j; let c = j === 0 || j === 11 ? K : j > 9 ? hex('#9a7a4a') : hex('#c8a870'); if (hs(x, y, 3) > 0.93 || (hs(x >> 1, y >> 1, 4) > 0.9 && j > 1 && j < 10)) c = hex('#6a4a28'); R.pset(x, y, c); }
    for (let l = 0; l < 3; l++) for (let i = 4; i < w - 4; i++) if ((i % 6) < 4 && hs(i, l, 8) > 0.35) R.pset(x0 + i, y0 + 3 + l * 3, hex('#7a5a30')); }
  for (const ex of w > 6 ? [x0 - 2, x0 + w + 2] : [x0 + 2]) { R.rect(ex - 3, y0 - 2, ex + 3, y0 + 13, K); R.rect(ex - 2, y0 - 1, ex + 2, y0 + 12, hex('#a8885a')); R.rect(ex - 2, y0 - 1, ex - 1, y0 + 12, hex('#c8a870')); R.rect(ex, y0 - 4, ex, y0 + 15, hex('#5a3a20')); }
  // en «Ptolemy» sale del rollo el sol de Egipto
  const su = tramo(t, PTOLEMY - 0.15, PTOLEMY + 0.45), sy = Math.round(lerp(140, 112, ease(su)));
  if (su > 0) solEgipto(x0 + 30, sy, 7, t, su);
  const r = atom(206, 150, t, { s: 2, dir: -1, pose: t < P7 + 1.8 && t > P7 + 0.3 ? 'senala' : t > PTOLEMY + 0.3 ? 'piensa' : 'quieto', cara: t > PTOLEMY && t < PTOLEMY + 0.4 ? 'sorpresa' : 'normal', habla: voz(t) });
  if (t > PTOLEMY + 0.35 && r?.centro) { const [cx, cy] = r.centro.map(Math.round); R.rect(cx - 8, cy - 9, cx - 3, cy - 8, K); R.pset(cx - 2, cy - 10, K); }   // la ceja levantada
};
const efectos = [[2.05, 'papel'], [PROBLEM, 'boing'], [KNEW - 0.6, 'brillo'], [NOTHING + 0.1, 'papel'], [P3 + 0.4, 'pasos'], [N300, 'pop'], [N500, 'pop'], [P4 + 0.4, 'lapiz'], [LOST, 'papel'], [LOSTB - 0.3, 'brillo'], [P7 + 0.5, 'papel'], [P7 + 1.2, 'lapiz'], [PTOLEMY, 'brillo']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7]], { efectos, año: (t) => (t >= P6 && t < P7 ? -343 : null) });
''')

E['am-carro'] = ('El carro', '''// am-carro — frases 32–33. El carro de oro se termina en Babilonia (dos años: la barra pasa de 323 a 321 a. C.), sale
// por la puerta de Ishtar con sus 64 mulas (el gag: Atom las cuenta con los dedos y se le acaban), y la REVELACIÓN: en
// la loma del camino de Siria del gancho, el jinete se gira y es Ptolomeo (golpe en «Ptolemy»). El mapa: su ficha se
// va a Egipto y los demás se reparten el imperio. El trato en el cruce (Ptolomeo da la mano a Arrideo; el hombre del
// regente, a un lado, sin poder hacer nada), los generales que no entienden, y la llegada a Menfis con la gloria.''', H + r'''const a = (u) => en('carro', u), b = (u) => en('acuerdas', u);
// cortes en la palabra: «Babylon» 4.98, «was» 9.56, «road» 15.18, «Remember» 22.00, «the» 28.00, «and» 34.64, «Because» 40.96, «Alexander's» 46.64
const C2 = 4.98, C3 = 9.56, C4 = 15.18, C5 = 22.00, C6 = 28.00, C7 = 34.64, C8 = 40.96, C9 = 46.64;
const FIGHT = 2.24, TWO = 6.42, MACEDONIA = 11.82, SAW = 13.78, STEER = 20.78, ARMY = 22.62, HEAD = 26.60, PTOLEMY = 27.06;
const EXILED = 28.78, EGYPT = 31.92, DIVIDED = 33.82, DEAL = 35.78, SOUTH = 38.54, UNDERSTOOD = 41.96, SLOW = 43.92, GLORY = 48.72, DARE = 50.48, HEIR = 52.48;
const blit = (b, x0, y0, x1, y1) => { for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) R.pset(x, y, b[y * 320 + x]); };
// pinta f() y oscurece (silueta a contraluz) los píxeles que cambian dentro de la caja; u 1 silueta, 0 a color
const silueta = (caja, u, f) => { const [x0, y0, x1, y1] = caja, antes = []; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) antes.push(R.pget(x, y));
  const r = f(); if (u > 0) { let i = 0; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++, i++) { const c = R.pget(x, y); if (c !== antes[i]) R.pset(x, y, mezcla(c, hex('#2a2032'), u * 0.88)); } } return r; };

// ── 1 · el mapa de cerca, Babilonia: los generales se pelean por el imperio (fichas que se empujan) ──
const q1 = (t) => {
  const g = T.mapaRuta(R, t, { camara: 'cerca', centro: 'babilonia' });
  const [bx, by] = g.lugares.babilonia;
  T.c_ficha(R, bx, by, t, { tipo: 'rey', s: 2 });
  const F = [];
  for (let k = 0; k < 5; k++) {
    let ang = -Math.PI / 2 + k * (Math.PI * 2 / 5) + Math.sin(t * 1.7 + k * 2) * 0.12, rad = 30 + Math.sin(t * 2.3 + k) * 2;
    // en «fight» dos fichas chocan y rebotan; luego empuja una tercera
    const ch = tramo(t, FIGHT - 0.4, FIGHT), re = t > FIGHT ? Math.exp(-(t - FIGHT) * 3) : 0, ch2 = tramo(t, FIGHT + 0.6, FIGHT + 0.9), re2 = t > FIGHT + 0.9 ? Math.exp(-(t - FIGHT - 0.9) * 3) : 0;
    if (k === 0) ang += ch * 0.45 - re * 0.6; if (k === 1) ang -= ch * 0.45 - re * 0.6;
    if (k === 3) { rad -= ch2 * 12 - re2 * 6; ang += ch2 * 0.2; }
    F.push([bx + Math.cos(ang) * rad * 1.25, by + Math.sin(ang) * rad * 0.8, k]);
  }
  F.sort((p, q) => p[1] - q[1]).forEach(([x, y, k]) => { const salta = (k < 2 && Math.abs(t - FIGHT) < 0.25) || (k === 3 && Math.abs(t - FIGHT - 0.9) < 0.2) ? 3 : 0; T.c_ficha(R, Math.round(x), Math.round(y - salta), t, { tipo: 'amigo', s: 2 }); });
  if (t > FIGHT && t < FIGHT + 1.6) { const [x0, y0] = F.find((f) => f[2] === 0) ?? F[0]; R.icono('!', Math.round(bx - 3), Math.round(by - 52), hex('#ff6a4a'), K, 2); }
  atom(262, 150, t, { s: 2, dir: -1, pose: t > FIGHT + 0.2 ? 'brazos' : 'piensa', cara: t > FIGHT ? 'sorpresa' : 'normal', habla: voz(t) });
};

// ── 2 · el taller de Babilonia: los artesanos terminan el carro de oro (dos años: 323 → 321) ──
const q2 = (t) => {
  const hecho = lerp(0.52, 0.97, tramo(t, C2 + 0.2, C3 - 0.3));
  const o = { encuadre: 'taller', hecho };
  T.babilonia(R, t, o);
  // en el tablón del andamio, uno remacha la bóveda; abajo, otro trae una lámina de oro; en el yunque, el tercero
  const golpe = (k) => Math.sin(t * 7 + k) > 0.55;
  actor(EL.artesanoAM, 146, 80, t, { dir: 1, dedo: golpe(0), sinSombra: true });
  if (golpe(0)) for (let q = 0; q < 3; q++) R.pset(163 + q, 70 - q * 2 + (q % 2), hex('#fff0a0'));
  const ida = tramo(t, C2 + 0.3, C2 + 2.6), vuelta = tramo(t, C2 + 3.2, C3 - 0.3), lx = vuelta > 0 ? lerp(118, 60, vuelta) : lerp(40, 118, ida), lleva = vuelta === 0;
  const r = actor(EL.artesanoAM, lx, 154, t, { dir: vuelta > 0 ? -1 : 1, anda: (ida > 0 && ida < 1) || (vuelta > 0 && vuelta < 1), sostiene: lleva ? true : undefined, sonrisa: !lleva, pal: { A: hex('#8a6a4a'), C: hex('#8a6a4a') } });
  if (lleva && r?.mano) { const [mx, my] = r.mano.map(Math.round); R.rect(mx - 6, my - 3, mx + 6, my, K); R.rect(mx - 5, my - 2, mx + 5, my - 1, hex('#f0c850')); R.pset(mx - 3, my - 2, hex('#fff4b0')); }
  actor(EL.artesanoAM, 74, 154, t, { dir: -1, dedo: golpe(2), pal: { H: hex('#6a6a70') } });
  if (golpe(2)) { for (let q = 0; q < 4; q++) R.pset(64 - q * 2, 130 - (q % 3), hex(['#fff0a0', '#ffc040'][q % 2])); }
  T.babiloniaDelante(R, t, o);
};

// ── 3 · el taller de cerca: las campanillas de oro para la red; el plano del viaje a casa, a Macedonia ──
const q3 = (t) => {
  const o = { encuadre: 'taller', camara: 'cerca' };
  T.babilonia(R, t, o);
  // el plano del viaje clavado en la pared: Babilonia (un punto) → Macedonia (el casco), con la línea punteada
  const px0 = 72, py0 = 66, px1 = 126, py1 = 100;
  R.rect(px0, py0, px1, py1, K); R.rect(px0 + 1, py0 + 1, px1 - 1, py1 - 1, hex('#e8d8b0')); for (let y = py0 + 2; y < py1 - 1; y++) for (let x = px0 + 2; x < px1 - 1; x++) if (hs(x, y, 9) > 0.9) R.pset(x, y, hex('#d0bc90'));
  R.poligono([[px0 + 6, py0 + 6], [px0 + 22, py0 + 4], [px0 + 30, py0 + 12], [px0 + 20, py0 + 18], [px0 + 6, py0 + 16]], hex('#b8c890'));
  R.poligono([[px0 + 30, py0 + 20], [px1 - 6, py0 + 18], [px1 - 4, py1 - 6], [px0 + 34, py1 - 4]], hex('#d8b880'));
  R.linea(px0 + 30, py0 + 14, px0 + 40, py0 + 28, hex('#6a9ac8')); R.linea(px0 + 36, py0 + 12, px0 + 44, py0 + 28, hex('#6a9ac8'));
  const ruta = tramo(t, MACEDONIA - 1.0, MACEDONIA);
  const A = [px1 - 12, py1 - 10], B = [px0 + 12, py0 + 10];
  for (let k = 0; k < 14 * ruta; k++) { const f = k / 14; if (k % 2 === 0) R.pset(Math.round(lerp(A[0], B[0], f)), Math.round(lerp(A[1], B[1], f) - Math.sin(f * Math.PI) * 6), hex('#a8302a')); }
  R.disco(A[0], A[1], 2, hex('#2a5aa8')); R.icono('casco', B[0] - 3, B[1] - 4, ruta >= 1 ? hex('#c8302a') : hex('#8a7a5a'), K, 1);
  R.rect(px0 + 2, py0 - 1, px0 + 3, py0 + 1, hex('#8a8a90')); R.rect(px1 - 3, py0 - 1, px1 - 2, py0 + 1, hex('#8a8a90'));
  // el orfebre en su banco golpea las campanillas; en «Macedonia» señala el plano
  const golpe = Math.sin(t * 7.5) > 0.5 && t < MACEDONIA - 0.4;
  actor(EL.artesanoAM, 120, 156, t, { dir: 1, dedo: golpe || (t > MACEDONIA - 0.2 && t < MACEDONIA + 1.4), habla: t > MACEDONIA - 0.2 && t < MACEDONIA + 1.2 && Math.sin(t * 9) > 0 });
  if (golpe) for (let q = 0; q < 3; q++) R.pset(138 + q * 2, 124 - q, hex('#fff0a0'));
  // el oficial cuelga las campanillas en la red de oro (se mecen)
  const cuelga = (k) => C3 + 0.9 + k * 1.15, rx = Math.round(lerp(196, 214, tramo(t, C3 + 0.2, C3 + 0.8)));
  const r = actor(EL.artesanoAM, rx, 156, t, { dir: 1, anda: t > C3 + 0.2 && t < C3 + 0.8, sostiene: [rx + 18, 130], pal: { H: hex('#4a3020'), A: hex('#6a7a9a'), C: hex('#6a7a9a') } });
  for (let k = 0; k < 4; k++) { const bx2 = 232 + k * 16, by2 = 136 - (k % 2) * 6;
    if (t > cuelga(k)) { const sw = Math.round(Math.sin((t - cuelga(k)) * 8) * Math.exp(-(t - cuelga(k)) * 1.5) * 2); R.linea(bx2, by2 - 6, bx2 + sw, by2 - 2, hex('#c8a040')); R.disco(bx2 + sw, by2 + 1, 3, K); R.disco(bx2 + sw, by2 + 1, 2.3, hex('#f0c850')); R.pset(bx2 + sw - 1, by2, hex('#fff4b0')); R.pset(bx2 + sw, by2 + 4, K); }
    else if (k === Math.floor((t - C3 - 0.9) / 1.15) + 1 && r?.mano) { const [mx, my] = r.mano.map(Math.round); R.disco(mx, my + 2, 3, K); R.disco(mx, my + 2, 2.3, hex('#f0c850')); } }
  // Atom asoma en «saw»: «¡el del camino de Siria!»
  const ve = tramo(t, SAW - 0.6, SAW);
  if (ve > 0) atom(Math.round(lerp(330, 290, ve)), 168, t, { s: 2, dir: -1, pose: ve < 1 ? 'camina' : 'senala', cara: 'sonrisa', habla: voz(t) });
  T.babiloniaDelante(R, t, o);
};

// ── 4 · la puerta de Ishtar: sale el carro terminado con sus mulas; el GAG de Atom que las cuenta con los dedos ──
let BF4 = null;
const fondoIshtar = () => {
  if (BF4) { R.copiar(BF4); return; }
  BF4 = R.nuevo(); const prev = R.usar(BF4);
  cieloT(0, 150, ['#5a94d4', '#86b4e0', '#c4dcec', '#f2e2c0'].map(hex));
  // lo que se ve por el arco: el zigurat al fondo, las casas de adobe, las palmeras y la calle
  for (let k = 0; k < 6; k++) { const w = 30 - k * 5, y1 = 132 - k * 8; R.rect(160 - w, y1 - 8, 160 + w, y1, K); R.rect(161 - w, y1 - 7, 159 + w, y1 - 1, k % 2 ? hex('#c8a070') : hex('#b8905e')); R.rect(161 - w, y1 - 7, 159 + w, y1 - 7, hex('#e0bc88')); }
  R.rect(156, 78, 164, 84, hex('#2e62b0')); R.rect(150, 116, 153, 132, hex('#a88050'));
  for (const [hx, hw, hh] of [[132, 14, 12], [176, 16, 10]]) { R.rect(hx, 138 - hh, hx + hw, 138, K); R.rect(hx + 1, 139 - hh, hx + hw - 1, 138, hex('#d8b888')); R.rect(hx + 4, 132 - hh + 10, hx + 6, 135, hex('#5a4030')); }
  for (const px of [140, 184]) { R.rect(px, 100, px + 1, 128, hex('#6a4a30')); for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2; R.linea(px, 100, px + Math.round(Math.cos(a) * 8), 100 + Math.round(Math.sin(a) * 4) + 2, hex('#3a6a2a')); } }
  for (let y = 138; y < 150; y++) for (let x = 124; x < 196; x++) R.pset(x, y, (x + y * 3) % 11 === 0 ? hex('#c8b08a') : hex('#e0cca4'));
  const vista = []; for (let y = 66; y < 150; y++) for (let x = 124; x < 196; x++) vista.push(R.pget(x, y));
  // la muralla de ladrillo vidriado azul, con almenas escalonadas y dos torres
  const azul = (x, y) => { const f = Math.floor(y / 4), dx = (f % 2) * 4, j = (x + dx) % 8 === 0 || y % 4 === 0; return j ? hex('#163a78') : hs((x + dx) >> 3, f) > 0.7 ? hex('#2e62b0') : hex('#24509a'); };
  const muro = (x0, x1, y0) => { for (let y = y0; y < 150; y++) for (let x = x0; x <= x1; x++) R.pset(x, y, azul(x, y)); for (let x = x0; x <= x1; x += 10) { R.rect(x, y0 - 6, x + 5, y0 - 1, hex('#24509a')); R.rect(x + 1, y0 - 8, x + 4, y0 - 6, hex('#2e62b0')); R.rect(x, y0 - 6, x, y0 - 1, hex('#163a78')); } };
  muro(0, 319, 52); muro(88, 128, 22); muro(192, 232, 22);
  for (const [x0, x1] of [[88, 128], [192, 232]]) { R.rect(x0, 22, x0, 150, hex('#4a7ac8')); R.rect(x1, 22, x1, 150, hex('#123060')); }
  for (let x = 0; x < 320; x++) R.pset(x, 52, hex('#163a78'));
  // el arco: se abre a la ciudad y lleva su rosca de ladrillo amarillo
  let i = 0; for (let y = 66; y < 150; y++) for (let x = 124; x < 196; x++, i++) { const dy = y - 104, dx = x - 160; const dentro = y >= 104 ? Math.abs(dx) <= 28 : dx * dx + dy * dy <= 28 * 28, rosca = y >= 104 ? Math.abs(dx) <= 32 : dx * dx + dy * dy <= 32 * 32;
    if (dentro) R.pset(x, y, vista[i]); else if (rosca) R.pset(x, y, (x + y) % 3 ? hex('#e0b440') : hex('#a8822a')); }
  for (let y = 104; y < 150; y++) { R.pset(132, y, hex('#0e2450')); R.pset(133, y, hex('#163a78')); }
  // una banda de rosetas y una sola fila de toros (amarillos) y dragones (blancos) en relieve, bien espaciados
  const roseta = (x, y) => { R.disco(x, y, 2, hex('#f4ecd8')); R.pset(x, y, hex('#e0b440')); };
  for (let x = 6; x < 320; x += 12) { if (x > 118 && x < 202) continue; roseta(x, 60); }
  const toro = (x, y, c, cs) => { R.rect(x, y, x + 11, y + 4, cs); R.rect(x + 1, y, x + 10, y + 3, c); R.rect(x + 10, y - 3, x + 13, y + 1, c); R.pset(x + 13, y - 4, c); R.pset(x + 11, y - 4, c); for (const lx of [1, 4, 7, 10]) R.rect(x + lx, y + 4, x + lx, y + 7, c); R.pset(x, y - 1, c); };
  const dragon = (x, y) => { const c = hex('#f0ecd8'), cs = hex('#a8a090'); R.rect(x, y + 1, x + 10, y + 4, cs); R.rect(x + 1, y + 1, x + 9, y + 3, c); R.rect(x + 9, y - 4, x + 11, y + 1, c); R.rect(x + 11, y - 4, x + 13, y - 3, c); R.pset(x + 10, y - 6, c); R.linea(x, y + 2, x - 4, y - 1, c); for (const lx of [1, 8]) R.rect(x + lx, y + 4, x + lx + 1, y + 7, hex('#e0b440')); };
  [10, 50, 244, 284].forEach((x, k) => (k % 2 ? dragon(x + 2, 88) : toro(x, 88, hex('#e0b440'), hex('#8a6a20'))));
  toro(102, 38, hex('#e0b440'), hex('#8a6a20')); dragon(206, 38);
  // la vía procesional: losas de caliza con juntas, el bordillo y las rodadas
  for (let y = 150; y < 180; y++) for (let x = 0; x < 320; x++) { const fy = Math.floor((y - 150) / (4 + (y - 150) / 6)), off = fy % 2 ? 9 : 0, j = (x + off) % 18 === 0 || (y - 150) % Math.round(4 + (y - 150) / 6) === 0;
    R.pset(x, y, y < 152 ? hex('#6a5a48') : j ? hex('#9a8a70') : hs((x + off) / 18 | 0, fy) > 0.6 ? hex('#d8c8a4') : hex('#cbb894')); }
  for (let x = 0; x < 320; x++) { R.pset(x, 150, hex('#3a3028')); osc(x, 151, 0.3); }
  R.usar(prev); R.copiar(BF4);
};
// figuras pequeñas del público de Babilonia, al pie de la muralla (respiran y alguna levanta la mano)
const gentecilla = (t, lista) => { for (const [x, c, k] of lista) { const sube = Math.sin(t * 1.3 + k * 2) > 0.6 ? 1 : 0, y = 51; R.rect(x, y - 9, x + 3, y, K); R.rect(x + 1, y - 8, x + 2, y - 1, hex(c)); R.disco(x + 1.5, y - 11, 1.8, K); R.disco(x + 1.5, y - 11, 1.2, hex('#c8946a')); if (sube) R.linea(x + 3, y - 7, x + 5, y - 12, K); R.pset(x + 1, y + 1, K); R.pset(x + 2, y + 1, K); } };
const q4 = (t) => {
  fondoIshtar();
  nubes(t, [[30, 14, 40, 3], [190, 10, 34, 3]], [hex('#c8d4e4'), hex('#eaf0f6'), hex('#ffffff')]);
  nubes(t, [[110, 30, 26, 7], [260, 34, 22, 7]], [hex('#b8c8dc'), hex('#dce6f0'), hex('#f6f8fc')]);
  blit(BF4, 0, 22, 319, 60);   // las torres y las almenas, por delante de las nubes
  pajaros(t, 3, 62, 16, hex('#2a2a3a'), 2);
  // banderolas en lo alto de las torres
  for (const fx of [108, 212]) { R.rect(fx, 4, fx, 20, hex('#5a4030')); const w = Math.sin(t * 5 + fx) * 1.5; R.poligono([[fx + 1, 5], [fx + 12, 7 + w], [fx + 1, 10]], hex('#6a2a7a')); }
  gentecilla(t, [[13, '#c8a050', 0], [23, '#a83a2a', 1], [43, '#3a6aa8', 2], [53, '#e8dcc0', 3], [73, '#8a5a8a', 4], [143, '#c8a050', 5], [173, '#3a8a5a', 6], [243, '#e8dcc0', 7], [253, '#a83a2a', 8], [263, '#3a6aa8', 9]]);
  // el carro y su tiro de 64 mulas que sale de la ciudad
  const cx = Math.round(lerp(36, 168, tramo(t, C4, C5))), carro = T.c_carroOro(R, cx, 166, t, { dir: 1, anda: true, mulas: 64, brillo: 0.6 });
  // Arrideo, con su himatión negro de luto, va delante del carro; en «steer it away» mira atrás de reojo
  const ax = Math.round(lerp(96, 214, tramo(t, C4, C5))), reojo = t > STEER - 0.2 && t < STEER + 1.0;
  actor(EL.arrideoAM, ax, 176, t, { dir: reojo ? -1 : 1, anda: !reojo, sonrisa: reojo, dedo: t > STEER + 0.3 && t < STEER + 1.0 });
  // el GAG: Atom cuenta las mulas con los dedos (1…10), se le acaban, «?» y el 64
  const g0 = C4 + 0.6, n = Math.floor((t - g0) / 0.22) + 1, acaba = g0 + 10 * 0.22;
  const r = atom(292, 173, t, { s: 2, dir: -1, pose: t > g0 && t < acaba ? 'senala' : t > acaba + 0.3 && t < acaba + 1.4 ? 'brazos' : 'quieto', cara: t > acaba && t < acaba + 1.6 ? 'sorpresa' : t > acaba + 1.6 ? 'triste' : 'normal', habla: voz(t) });
  if (t > g0 && t < acaba && r?.mano) R.numero(String(Math.min(10, n)), Math.round(r.mano[0]) - 4, Math.round(r.mano[1]) - 6, { centro: true });
  if (t > acaba && t < acaba + 0.8) R.icono('?', 284, 132, hex('#ffffff'), K, 2);
  if (t > acaba + 0.6 && t < acaba + 2.6) R.numero('64', 232, 112 - Math.round(tramo(t, acaba + 0.6, acaba + 0.9) * 4), { tam: 16, centro: true });
};

// ── 5 · la loma de Siria, de frente y de día: el jinete se gira y es Ptolomeo (golpe en «Ptolemy») ──
const q5 = (t) => {
  const o = { encuadre: 'loma', camara: 'cerca', luz: 'dia', ejercito: lerp(0.25, 1, tramo(t, C5 + 0.1, ARMY + 1.6)) };
  const g = T.caminoSiria(R, t, o);
  // el jinete sube por la cresta hasta el hueco; a contraluz hasta «Ptolemy»; se gira y se ve quién es
  const sube = tramo(t, C5 + 1.6, HEAD), hx = Math.round(lerp(128, 187, ease(sube))), vuelve = tramo(t, PTOLEMY - 0.1, PTOLEMY + 0.25);
  const gira = t > PTOLEMY;
  silueta([hx - 4, 86, hx + 34, 128], 1 - vuelve, () => {
    sombraC(hx + 13, 124, 22, 0.35);
    R.caballo(hx, 123, t, { dir: gira ? -1 : 1, galopa: sube > 0 && sube < 1 });
    // la capa granate de Ptolomeo, que ondea
    const cw = Math.sin(t * 5) * 1.5, cdir = gira ? -1 : 1, kx = hx + (gira ? 13 : 3);
    R.poligono([[kx, 100], [kx - cdir * 3, 100], [kx - cdir * (9 + cw), 112], [kx - cdir * 2, 112]], hex('#8a2028'));
    actor(EL.ptolomeoAM, hx + 3, 114, t, { dir: gira ? -1 : 1, sonrisa: gira, sinSombra: true });
  });
  // el golpe: un anillo de oro y el sol de Egipto que brilla en su escudo
  const gl = tramo(t, PTOLEMY, PTOLEMY + 0.6);
  if (gl > 0 && gl < 1) for (let k = 0; k < 40; k++) { const an = k / 40 * Math.PI * 2, rr = 8 + gl * 26; R.pset(Math.round(hx + 11 + Math.cos(an) * rr), Math.round(102 + Math.sin(an) * rr * 0.8), hex('#ffe070')); }
  if (gira) solEgipto(hx + (11), 80 - Math.round(tramo(t, PTOLEMY, PTOLEMY + 0.4) * 6), 3, t, tramo(t, PTOLEMY, PTOLEMY + 0.4));
  T.caminoSiriaDelante(R, t, o);
};

// ── 6 · el mapa entero: el reparto; la ficha de Ptolomeo se va a Egipto ──
const q6 = (t) => {
  const g = T.mapaRuta(R, t, { camara: 'general', rutaCarro: 0 });
  const L = g.lugares, [bx, by] = L.babilonia;
  // las fichas de los otros generales se reparten el imperio en «divided up»
  const rep = tramo(t, DIVIDED - 0.5, DIVIDED + 0.5), dest = [L.pela, L.gordio, L.babilonia, L.troya];
  const orden = [];
  dest.forEach((d, k) => { const sx = bx - 10 + k * 7, sy = by + 6 - (k % 2) * 6; orden.push([lerp(sx, d[0] + (k === 2 ? -6 : 0), ease(rep)), lerp(sy, d[1], ease(rep)), 'amigo', k]); });
  // la de Ptolomeo: brilla («the friend»), y en «Egypt» se va a Egipto y se da la vuelta: el sol
  const va = tramo(t, EGYPT - 0.5, EGYPT + 0.4), [ex, ey] = L.menfis;
  const px = lerp(bx + 10, ex, ease(va)), py = lerp(by + 2, ey, ease(va)) - Math.sin(va * Math.PI) * 8;
  orden.push([px, py, 'ptolomeo', 9]);
  orden.sort((p, q) => p[1] - q[1]).forEach(([x, y, tipo, k]) => {
    if (tipo === 'ptolomeo') T.c_ficha(R, Math.round(x), Math.round(y), t, { tipo: 'macedonia', boca: 'abajo', grande: true, gira: tramo(t, EGYPT + 0.3, EGYPT + 0.8) });
    else T.c_ficha(R, Math.round(x), Math.round(y), t, { tipo: 'amigo', grande: true }); });
  const an = tramo(t, C6 + 0.2, EXILED + 0.4); if (va === 0) T.AT.anillo(R, Math.round(px), Math.round(py), 12, 9, t, an);
  if (va >= 1 && t < DIVIDED + 1.2) T.AT.anillo(R, ex, ey, 12, 9, t, 1);
  // las fronteras del reparto, punteadas, aparecen en «divided up»
  if (rep > 0) { R.recorte(g.mapa); for (const [p0, p1] of [[[60, 96], [120, 120]], [[96, 86], [150, 80]], [[118, 126], [176, 104]], [[150, 98], [200, 132]]]) { const n = 24; for (let k = 0; k < n * rep; k++) if (k % 2 === 0) R.pset(Math.round(lerp(p0[0], p1[0], k / n)), Math.round(lerp(p0[1], p1[1], k / n)), hex('#7a2a2a')); } R.recorte(null); }
  atom(293, 142, t, { s: 1, dir: -1, pose: t > EGYPT - 0.3 && t < DIVIDED ? 'senala' : 'quieto', cara: t > EGYPT ? 'sonrisa' : 'normal', habla: voz(t) });
};

// ── 7 · el cruce del camino de Siria, de día: el trato. Ptolomeo da la mano a Arrideo; el hombre del regente, a un lado ──
const q7 = (t) => {
  const o = { encuadre: 'camino', luz: 'dia', gente: 1 };
  T.caminoSiria(R, t, o);
  // soldados de Ptolomeo al fondo, en el camino, con sus lanzas
  for (let k = 0; k < 4; k++) { const sx = 186 + k * 16; actor(EL.soldadoAM, sx, 142, t, { dir: -1 }); R.linea(sx + 13, 142 - 30, sx + 13, 141, hex('#6a5030')); R.pset(sx + 13, 142 - 31, hex('#c8c8d0')); }
  // el carro detenido; en «south» el tiro arranca y tuerce hacia el ramal del sur (por detrás de ellos)
  const gira = tramo(t, SOUTH, C8 + 0.4);
  T.c_carroOro(R, Math.round(96 + gira * 130), Math.round(150 + gira * 14), t, { dir: 1, anda: gira > 0, mulas: 8, brillo: 0.5 });
  // el apretón de manos en «deal», delante a la izquierda
  const llega = tramo(t, C7 + 0.2, DEAL - 0.5), mano = t > DEAL - 0.4 && t < DEAL + 2.2;
  const xa = 26, xp = Math.round(lerp(120, 50, llega)), hx = Math.round((xa + 15 + xp) / 2), hy = 160 + (mano && t < DEAL + 0.8 ? Math.round(Math.sin((t - DEAL) * 18) * 1.5) : 0);
  actor(EL.arrideoAM, xa, 175, t, { dir: 1, sostiene: mano ? [hx, hy] : undefined, sonrisa: t > DEAL, habla: !mano && t > C7 + 0.4 && Math.sin(t * 7) > 0.3 });
  actor(EL.ptolomeoAM, xp, 175, t, { dir: -1, anda: llega > 0 && llega < 1, sostiene: mano ? [hx, hy] : undefined, sonrisa: true });
  if (mano) { R.rect(hx - 2, hy - 2, hx + 2, hy + 2, K); R.rect(hx - 1, hy - 1, hx + 1, hy + 1, hex('#c8946a')); }
  if (t > DEAL && t < DEAL + 0.5) for (let k = 0; k < 6; k++) R.pset(hx + Math.round(Math.cos(k * 1.05) * 7), hy - 6 + Math.round(Math.sin(k * 1.05) * 4), hex('#ffe070'));
  // el hombre del regente llega tarde, se enfada y ve irse el carro sin poder hacer nada
  const pl = tramo(t, C7 + 1.0, C7 + 2.6), qx = Math.round(lerp(330, 168, pl));
  actor(EL.perseguidorAM, qx, 177, t, { dir: t > SOUTH + 0.2 ? 1 : -1, anda: pl > 0 && pl < 1, enfado: t > DEAL && t < SOUTH, triste: t > SOUTH, brazos: t > SOUTH + 0.4 && t < SOUTH + 1.6 });
  if (t > SOUTH + 0.5) R.icono('X', qx + 3, 128, hex('#ff6a4a'), K, 1);
  T.caminoSiriaDelante(R, t, o);
};

// ── 8 · la tienda real: los otros generales discuten sin entender; Ptolomeo sí lo ha entendido y se va ──
const q8 = (t) => {
  const o = { encuadre: 'tienda', luz: 'dia' };
  T.gordio(R, t, o);
  // los generales, detrás de la mesa del mapa, discuten; en «slow to grasp» les salen interrogaciones
  const gen = [[EL.perseguidorAM, 132, 1], [EL.soldadoAM, 162, -1], [EL.persaAM, 190, -1]];
  gen.forEach(([d, x, dir], k) => actor(d, x, 141, t, { dir, habla: Math.sin(t * 6 + k * 2) > 0.2, enfado: t < SLOW - 0.4 && k !== 2, dedo: Math.sin(t * 2 + k * 2) > 0.6 && t < SLOW, sinSombra: true }));
  // la mesa del mapa, por delante de ellos
  R.rect(122, 140, 216, 150, K); R.rect(123, 141, 215, 146, hex('#9a6a3a')); R.rect(123, 147, 215, 149, hex('#6a4220')); R.rect(123, 141, 215, 141, hex('#c8905a'));
  R.rect(132, 141, 206, 146, K); R.rect(133, 142, 205, 145, hex('#e8d8b0')); R.poligono([[138, 142], [158, 142], [166, 145], [142, 145]], hex('#b8c890')); R.linea(172, 143, 198, 144, hex('#6a9ac8'));
  for (const [fx, c] of [[150, '#c8302a'], [170, '#c8a050'], [186, '#3a6aa8']]) { R.disco(fx, 143, 1.6, K); R.pset(fx, 143, hex(c)); }
  for (const lx of [126, 208]) { R.rect(lx, 150, lx + 3, 158, K); R.rect(lx + 1, 150, lx + 2, 157, hex('#6a4220')); }
  for (let x = 122; x < 218; x++) osc(x, 159, 0.3);
  if (t > SLOW - 0.1) gen.forEach(([d, x], k) => { if (t > SLOW - 0.1 + k * 0.18) R.icono('?', x + 3, 98 - (Math.floor(t * 3 + k) % 2), hex('#ffffff'), K, 2); });
  // Ptolomeo, delante, se toca la sien en «understood», sonríe y se va por la entrada
  const sale = tramo(t, SLOW + 0.4, C9 - 0.2), px = Math.round(lerp(70, 270, sale));
  actor(EL.ptolomeoAM, px, 160, t, { dir: 1, dedo: t > UNDERSTOOD - 0.2 && t < SLOW + 0.4, sonrisa: t > UNDERSTOOD, anda: sale > 0 && sale < 1 });
  T.gordioDelante(R, t, o);
};

// ── 9 · Menfis: el carro llega a Egipto con su brillo; Ptolomeo, delante, con la gloria (la corona en «heir») ──
let BF9 = null;
const fondoMenfis = () => {
  if (BF9) { R.copiar(BF9); return; }
  BF9 = R.nuevo(); const prev = R.usar(BF9);
  cieloT(0, 96, ['#4a8ccc', '#7ab0dc', '#c4dce8', '#f2deb4'].map(hex));
  R.halo(236, 36, 20, [hex('#fff0c0'), hex('#fffbe8')], 1.0); R.disco(236, 36, 7, hex('#fff6d0'));
  // las dunas y las pirámides a lo lejos (lado al sol y lado en sombra)
  for (let x = 0; x < 320; x++) { const y = Math.round(84 + Math.sin(x * 0.03) * 3 + Math.sin(x * 0.11) * 1.5); for (let yy = y; yy < 98; yy++) R.pset(x, yy, (yy + x) % 9 === 0 ? hex('#d8b070') : hex('#e4c080')); }
  for (const [px, w, h] of [[56, 38, 36], [104, 28, 26], [22, 18, 16]]) { for (let y = 0; y < h; y++) { const hw = Math.round(w * y / h); for (let x = -hw; x <= hw; x++) { const c = x < 0 ? ((y + x) % 4 === 0 ? hex('#e8c88a') : hex('#f0d49a')) : ((y + x) % 4 === 0 ? hex('#b08a58') : hex('#c09a64')); R.pset(px + x, 92 - h + y, c); } } }
  // el Nilo con su orilla de palmeras
  for (let y = 98; y < 112; y++) for (let x = 0; x < 320; x++) R.pset(x, y, y < 100 ? hex('#7a8a4a') : (y + Math.floor(x / 6)) % 5 === 0 ? hex('#4a8ab8') : hex('#3a7aa8'));
  for (let k = 0; k < 9; k++) { const px = 8 + k * 23 + (k % 3) * 4; if (px > 190) break; R.rect(px, 86, px + 1, 99, hex('#6a4a30')); for (let q = 0; q < 6; q++) { const an = q / 6 * Math.PI * 2; R.linea(px, 86, px + Math.round(Math.cos(an) * 6), 86 + Math.round(Math.sin(an) * 3) + 2, hex('#3a6a2a')); } }
  // el pilono del templo de Ptah, con su puerta, relieves y mástiles
  const pil = (x0, x1, top) => { for (let y = top; y < 138; y++) { const inset = Math.round((138 - y) * 0.12); for (let x = x0 + inset; x <= x1 - inset; x++) R.pset(x, y, x === x0 + inset ? hex('#f0dcb0') : x === x1 - inset ? hex('#a88a5a') : (y % 6 === 0 && hs(x >> 2, y, 4) > 0.4) ? hex('#b89a6a') : hex('#d8bc88')); } R.rect(x0 + 6, top, x1 - 6, top + 3, hex('#c8a870')); R.rect(x0 + 6, top + 3, x1 - 6, top + 3, hex('#8a6a40'));
    for (let k = 0; k < 3; k++) { const fx = x0 + 12 + k * 10, fy = top + 20; R.rect(fx, fy, fx + 2, fy + 8, hex('#8a6a40')); R.disco(fx + 1, fy - 2, 1.6, hex('#8a6a40')); R.linea(fx + 3, fy + 2, fx + 6, fy + 1, hex('#8a6a40')); } };
  pil(196, 232, 52); pil(242, 276, 52);
  R.rect(230, 82, 244, 138, hex('#c8a870')); R.rect(233, 96, 241, 138, hex('#3a2a1a')); R.rect(230, 80, 244, 84, hex('#e0b440')); R.disco(237, 88, 3, hex('#e0b440')); R.linea(230, 88, 244, 88, hex('#3a6aa8'));
  // el suelo de losas, con las esfinges de la avenida
  for (let y = 112; y < 180; y++) for (let x = 0; x < 320; x++) { const r0 = Math.floor((y - 112) / (3 + (y - 112) / 8)), off = r0 % 2 ? 7 : 0, j = (x + off) % 14 === 0; R.pset(x, y, y < 116 ? hex('#c8b080') : j ? hex('#b09870') : hs((x + off) / 14 | 0, r0) > 0.55 ? hex('#e4d2a8') : hex('#d8c498')); }
  // la sombra del pilono sobre la plaza, los dos obeliscos con la punta de oro y la avenida de losas grandes
  R.poligono([[196, 138], [276, 138], [262, 150], [180, 150]], hex('#c0aa80'));
  const obelisco = (x, base, h) => { for (let y = base - h; y <= base; y++) { const w = 3 + Math.round((y - base + h) / h * 2); R.rect(x - w, y, x + w, y, hex('#d8bc88')); R.pset(x + w, y, hex('#a88a5a')); R.pset(x - w, y, hex('#f0dcb0')); }
    R.poligono([[x - 3, base - h], [x + 3, base - h], [x, base - h - 5]], hex('#f0c040')); for (let k = 0; k < 4; k++) R.rect(x - 1, base - h + 8 + k * 9, x + 1, base - h + 12 + k * 9, hex('#a88a5a')); R.rect(x - 8, base, x + 8, base + 3, K); R.rect(x - 7, base + 1, x + 7, base + 2, hex('#b89a6a')); for (let i = -9; i <= 9; i++) osc(x + i, base + 4, 0.35); };
  obelisco(186, 136, 58); obelisco(288, 136, 58);
  for (let x = 0; x < 320; x += 2) R.pset(x, 116, hex('#a88a5a'));
  // macetas con palmeras pequeñas en primer plano, a los lados
  for (const mx of [12, 306]) { R.rect(mx - 6, 168, mx + 6, 178, K); R.rect(mx - 5, 169, mx + 5, 177, hex('#b0603a')); R.rect(mx - 5, 169, mx + 5, 170, hex('#d08050')); R.rect(mx, 146, mx + 1, 168, hex('#6a4a30'));
    for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2; R.linea(mx, 146, mx + Math.round(Math.cos(a) * 11), 146 + Math.round(Math.sin(a) * 5) + 3, hex('#3a7a2a')); } for (let i = -7; i <= 7; i++) osc(mx + i, 179, 0.3); }
  R.usar(prev); R.copiar(BF9);
};
// la gente de Menfis, al fondo, que levanta los brazos cuando el carro brilla
const egipcios = (t, lista) => { for (const [x, d, k] of lista) { const sube = t > GLORY + k * 0.12; actor(d, x, 130, t, { dir: x < 160 ? 1 : -1, brazos: sube && Math.sin(t * 5 + k) > -0.6, sonrisa: sube, sorpresa: !sube && t > C9 + 0.8 }); } };
const q9 = (t) => {
  fondoMenfis();
  R.recorte([0, 0, 319, 50]); nubes(t, [[40, 18, 36, 3], [200, 14, 30, 3]], [hex('#c8d4e4'), hex('#eaf0f6'), hex('#ffffff')]); R.recorte(null);
  for (let k = 0; k < 2; k++) { const ix = Math.round(((t * 9 + k * 160) % 380) - 30), iy = 44 + k * 8 + Math.round(Math.sin(t * 2 + k) * 2); if (ix > 270 && iy < 48) continue; R.rect(ix, iy, ix + 4, iy + 1, hex('#f4f4f0')); R.pset(ix + 5, iy - 1, K); R.pset(ix - 1, iy + (Math.floor(t * 5) % 2), hex('#f4f4f0')); }
  // el agua que brilla y un falucho que navega
  for (let k = 0; k < 14; k++) { const x = Math.round((k * 23 + t * 6) % 320), y = 101 + (k * 5) % 10; R.rect(x, y, x + 2, y, hex('#a8d0ec')); }
  const fx = Math.round(((t - C9) * 10 + 20) % 360) - 20; R.poligono([[fx, 104], [fx + 16, 104], [fx + 13, 107], [fx + 3, 107]], hex('#5a3a20')); R.linea(fx + 8, 104, fx + 8, 88, hex('#5a3a20')); R.poligono([[fx + 8, 88], [fx + 8, 103], [fx + 18, 102]], hex('#f4ecd8'));
  // banderolas del pilono
  for (const mx of [200, 272]) { R.rect(mx, 48, mx, 136, hex('#6a4a2a')); const w = Math.sin(t * 5 + mx) * 1.5; R.poligono([[mx + (mx < 240 ? -1 : 1), 49], [mx + (mx < 240 ? -10 : 10), 51 + w], [mx + (mx < 240 ? -1 : 1), 54]], mx < 240 ? hex('#c83a2a') : hex('#3a6aa8')); }
  egipcios(t, [[18, EL.campesino, 0], [40, EL.egipcia, 1], [150, EL.campesino, 2], [168, EL.egipcia, 3], [248, EL.campesino, 4], [272, EL.egipcia, 5]]);
  // el carro llega y se para; en «glory» se enciende
  const lleg = tramo(t, C9, GLORY - 0.3), cx = Math.round(lerp(-40, 104, ease(lleg))), br = tramo(t, GLORY - 0.3, GLORY + 0.5);
  if (br > 0) { R.halo(cx, 120, 60 * br, [hex('#f8c860'), hex('#fce690'), hex('#fff6c8')], 0.8); for (let k = 0; k < 12; k++) { const an = k / 12 * Math.PI * 2 + t * 0.3; R.linea(cx + Math.cos(an) * 40, 118 + Math.sin(an) * 30, cx + Math.cos(an) * (48 + br * 14), 118 + Math.sin(an) * (36 + br * 10), hex('#ffe890')); } }
  T.c_carroOro(R, cx, 160, t, { dir: 1, anda: lleg > 0 && lleg < 1, mulas: 8, brillo: 0.4 + br * 0.6 });
  sombraC(cx, 161, 70, 0.2);
  // el sacerdote de Ptah y Ptolomeo, delante; en «heir», la corona sobre Ptolomeo
  actor(EL.sacerdoteAmonAM, 262, 156, t, { dir: -1, sonrisa: t > GLORY, habla: t > DARE - 0.5 && t < HEIR - 0.5 && Math.sin(t * 7) > 0.2 });
  const r = actor(EL.ptolomeoAM, 206, 170, t, { dir: t > HEIR - 0.3 ? 1 : -1, brazos: t > GLORY && t < GLORY + 1.2, sonrisa: t > GLORY, dedo: t > DARE && t < HEIR - 0.4 });
  const co = tramo(t, HEIR - 0.1, HEIR + 0.3); if (co > 0 && r?.cabeza) { const [kx, ky] = r.cabeza; R.halo(kx, ky - 10 - Math.round(co * 4), 14, [hex('#f8d070'), hex('#fff2b0')], 1.0); R.icono('corona', kx - 7, ky - 18 - Math.round(co * 4), hex('#f0c040'), hex('#8a6a20'), 2); }
  // los pétalos que le echan desde el pilono al llegar la gloria
  if (t > GLORY) for (let k = 0; k < 18; k++) { const f = ((t - GLORY) * 0.5 + k * 0.37) % 1, px = Math.round(20 + ((k * 53) % 280) + Math.sin(t * 3 + k) * 4), py = Math.round(40 + f * 130); if (px > 270 && py < 48) continue; R.pset(px, py, hex(k % 3 ? '#f08aa8' : '#ffffff')); if (k % 2) R.pset(px + 1, py, hex('#d0607a')); }
};
const efectos = [[FIGHT, 'toc'], [FIGHT + 0.9, 'toc'], [C2 + 0.6, 'golpecito'], [TWO, 'golpecito'], [C2 + 4.3, 'golpecito'], [C3 + 0.8, 'golpecito'], [C3 + 1.0, 'campana'], [MACEDONIA, 'papel'], [C4 + 0.2, 'carro', { largo: 6 }], [C4 + 0.7, 'tic'], [C4 + 2.9, 'boing'], [STEER, 'whoosh'],
  [C5 + 0.5, 'viento', { dur: 3 }], [C5 + 3.4, 'pasos'], [PTOLEMY, 'brillo'], [EGYPT - 0.4, 'whoosh'], [DIVIDED, 'toc'], [DEAL, 'palmada'], [SOUTH, 'carro', { largo: 2.5 }], [UNDERSTOOD, 'golpecito'], [SLOW, 'pop'], [C9 + 0.3, 'carro', { largo: 2 }], [GLORY, 'brillo'], [HEIR, 'campana']];
const año = (t) => (t < C2 + 1.6 ? -323 : t < C3 ? Math.round(lerp(-323, -321, tramo(t, TWO - 0.6, TWO + 1.0))) : t >= C6 && t < C7 ? -323 : -321);
T.rodar(E, R, [[0, q1], [C2, q2], [C3, q3], [C4, q4], [C5, q5], [C6, q6], [C7, q7], [C8, q8], [C9, q9]], { cartela: '321', efectos, año });
''')
