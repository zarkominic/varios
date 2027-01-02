E = {}

# Lo común a las dos escenas (ayudas de dibujo, del estilo de gb-aviso): se pega delante del cuerpo de cada una.
H = r'''
const K = hex('#1a1424'), ease = (u) => u * u * (3 - 2 * u), cl = (v) => Math.max(0, Math.min(1, v)), voz = (t) => E.energia(t);
const hh = (a, b, c = 0) => { let n = (a * 374761393 + b * 668265263 + c * 1442695041) | 0; n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
const mez = (c1, c2, a) => { const r1 = c1 & 255, g1 = (c1 >>> 8) & 255, b1 = (c1 >>> 16) & 255;
  return (0xff000000 | (Math.round(b1 + (((c2 >>> 16) & 255) - b1) * a) << 16) | (Math.round(g1 + (((c2 >>> 8) & 255) - g1) * a) << 8) | Math.round(r1 + ((c2 & 255) - r1) * a)) >>> 0; };
const BAY = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
const tono = (cols, v, x, y) => { const n = cols.length - 1; v = Math.max(0, Math.min(n, v)); let l = Math.floor(v); if (v - l > BAY[y & 3][x & 3] / 16) l++; return cols[Math.min(n, l)]; };
const pal = (...a) => a.map(hex);
const capas = {};
const capa = (k, f) => { if (!capas[k]) { const b = R.nuevo(); const prev = R.usar(b); f(); R.usar(prev); capas[k] = b; } return capas[k]; };
const tine = (x, y, c, a) => { x = Math.round(x); y = Math.round(y); if (x < 0 || x > 319 || y < 0 || y > 179) return; R.pset(x, y, mez(R.pget(x, y), c, a)); };
const luz = (cx, cy, r, c, a) => { cx = Math.round(cx); cy = Math.round(cy);
  for (let y = Math.max(0, cy - r); y <= Math.min(179, cy + r); y++) for (let x = Math.max(0, cx - r); x <= Math.min(319, cx + r); x++) {
    const d = Math.hypot(x - cx, y - cy) / r; if (d >= 1) continue; const q = Math.floor(((1 - d) * (1 - d)) * 4 + BAY[y & 3][x & 3] / 16) / 4; if (q > 0) R.pset(x, y, mez(R.pget(x, y), c, Math.min(0.9, q * a))); } };
const chispas = (x, y, t, n, r, c, sem = 0) => { for (let k = 0; k < n; k++) { const a = hh(k, 3, sem) * 6.28 + t * 0.8, d = r * (0.4 + hh(k, 4, sem) * 0.6), on = Math.sin(t * 9 + k * 2.3) > 0.2;
  if (!on) continue; const X = Math.round(x + Math.cos(a) * d), Y = Math.round(y + Math.sin(a) * d * 0.8); R.pset(X, Y, hex('#ffffff')); tine(X - 1, Y, c, 0.8); tine(X + 1, Y, c, 0.8); tine(X, Y - 1, c, 0.8); tine(X, Y + 1, c, 0.8); } };
const velo = (c, a) => { if (a <= 0) return; const B = R.buf, cr = c & 255, cg = (c >>> 8) & 255, cb = (c >>> 16) & 255;
  for (let i = 0; i < 57600; i++) { const v = B[i], r = v & 255, g = (v >>> 8) & 255, b = (v >>> 16) & 255;
    B[i] = (0xff000000 | (Math.round(b + (cb - b) * a) << 16) | (Math.round(g + (cg - g) * a) << 8) | Math.round(r + (cr - r) * a)) >>> 0; } };
const nube = (cx, cy, w, cols, k) => { const n = Math.max(3, Math.round(w / 7)), r = (i) => 3 + hh(k, i, 3) * 3 + (i > 0 && i < n - 1 ? 2 : 0), X = (i) => Math.round(cx - w / 2 + (i + 0.5) * w / n);
  for (let i = 0; i < n; i++) R.disco(X(i), Math.round(cy + 1), r(i), cols[0]);
  for (let i = 0; i < n; i++) { R.disco(X(i), Math.round(cy), r(i) - 1, cols[1]); R.disco(X(i) - 1, Math.round(cy - 2), Math.max(1, r(i) - 3), cols[2]); } };
// motas de polvo que flotan en la luz, dentro de [x0, x1] × [y0, y1]
const motas = (x0, y0, x1, y1, t, n, c, sem = 0) => { const w = x1 - x0, h = y1 - y0; for (let k = 0; k < n; k++) {
  const x = x0 + ((hh(k, 1, sem) * w + t * (1.5 + hh(k, 5, sem) * 2) + Math.sin(t * 0.7 + k) * 4) % w + w) % w, y = y0 + ((hh(k, 2, sem) * h - t * (1 + hh(k, 6, sem) * 2)) % h + h) % h;
  if (Math.sin(t * 2.3 + k * 1.9) > -0.3) tine(x, y, c, 0.55 + 0.3 * Math.sin(t * 4 + k)); } };
// una vela de cera (x: centro, y: la base) con la llama que tiembla y su luz
const vela = (x, y, t, alto = 12, fuerza = 0.35) => { x = Math.round(x); y = Math.round(y);
  luz(x, y - alto - 4, 46, hex('#ffcf70'), fuerza + Math.sin(t * 11) * 0.03 + Math.sin(t * 3.7) * 0.02);
  R.rect(x - 5, y - 1, x + 5, y, hex('#5a3a1a')); R.rect(x - 6, y, x + 6, y + 1, hex('#3a2412')); R.rect(x - 4, y - 2, x + 4, y - 2, hex('#a8843a'));
  for (let j = 0; j < alto; j++) for (let i = -2; i <= 2; i++) R.pset(x + i, y - 3 - j, i === -2 ? hex('#fff6dc') : i === 2 ? hex('#c8b490') : hex('#ece0c0'));
  R.pset(x + 2, y - alto, hex('#fff6dc')); R.pset(x + 2, y - alto + 1, hex('#ece0c0')); R.pset(x + 2, y - alto + 2, hex('#ece0c0'));
  const fx = x + Math.round(Math.sin(t * 9) * 0.6), fy = y - 3 - alto; R.pset(x, fy, K);
  R.disco(fx, fy - 3, 2, hex('#ffb040')); R.pset(fx, fy - 6 - (Math.sin(t * 13) > 0 ? 1 : 0), hex('#ffb040')); R.pset(fx, fy - 5, hex('#fff0a0')); R.pset(fx, fy - 3, hex('#fff0a0')); R.pset(fx, fy - 2, hex('#ffffff')); };
// una polilla que da vueltas alrededor de (cx, cy)
const polilla = (cx, cy, t, r = 14) => { const a = t * 2.1, x = Math.round(cx + Math.cos(a) * r + Math.sin(t * 5) * 2), y = Math.round(cy + Math.sin(a * 1.3) * r * 0.5), al = Math.sin(t * 30) > 0;
  R.pset(x, y, hex('#6a5a4a')); R.pset(x - 1, y - (al ? 1 : 0), hex('#b8a888')); R.pset(x + 1, y - (al ? 1 : 0), hex('#b8a888')); };
// una fila de lomos de libro sobre una balda (y: la balda), de x0 a x1
const libros = (x0, x1, y, hmin, hmax, sem) => { for (let k = 0, x = x0; x < x1 - 3; k++) { const w = 3 + Math.round(hh(k, 41, sem) * 4), h = hmin + Math.round(hh(k, 42, sem) * (hmax - hmin));
  if (hh(k, 47, sem) > 0.9) { x += 4; continue; }
  const c = pal('#6a2a2a', '#2a4a6a', '#3a5a3a', '#7a6a2a', '#5a3a5a', '#8a4a22', '#2e2e3a')[Math.floor(hh(k, 43, sem) * 7)], ww = Math.min(w, x1 - x - 1);
  R.rect(x, y - h, x + ww - 1, y - 1, c); R.rect(x, y - h, x, y - 1, mez(c, hex('#ffffff'), 0.25)); R.rect(x + ww - 1, y - h, x + ww - 1, y - 1, mez(c, K, 0.4));
  R.rect(x, y - h + 2, x + ww - 1, y - h + 2, hex('#c8a040')); if (h > 14) R.rect(x, y - 4, x + ww - 1, y - 4, hex('#a8843a')); x += ww + (hh(k, 44, sem) > 0.8 ? 1 : 0); } };
// madera con vetas (x0..x1, y0..y1), en tablas horizontales de alto tab
const madera = (x0, y0, x1, y1, cols, sem = 0, tab = 9, luzF = () => 0) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const f = Math.floor((y - y0) / tab), j = (y - y0) % tab === 0;
  R.pset(x, y, j ? cols[0] : tono(cols, 1.6 + Math.sin(x * 0.07 + Math.sin(x * 0.013 + f * 3) * 3 + f * 1.7 + y * 0.4) * 0.55 + hh(f, x >> 4, sem) * 0.5 + luzF(x, y), x, y)); } };
// un angelito de luz, con alas y sin cara (x, y: el centro del cuerpo)
const angelito = (x, y, t, a = 1, k = 0) => { x = Math.round(x); y = Math.round(y); const al = Math.sin(t * 9 + k) > 0 ? 1 : 0, L = pal('#a8b8e8', '#e8f0ff', '#ffffff');
  luz(x, y, 9, hex('#e8f0ff'), 0.5 * a);
  for (const s of [-1, 1]) { R.linea(x + s, y - 2, x + s * 5, y - 4 - al * 2, L[1]); R.linea(x + s, y - 1, x + s * 5, y - 2 - al, L[0]); R.linea(x + s * 2, y, x + s * 4, y - 1, L[0]); }
  R.rect(x - 1, y - 1, x + 1, y + 3, L[1]); R.pset(x, y + 4, L[0]); R.disco(x, y - 3, 1, L[2]); R.pset(x, y - 1, L[2]); };
'''

E['en-gancho'] = ('Gancho', '''// EN-GANCHO (frases 1–3). Quince planos:
// 1. (fondo local) la mesa de la biblioteca: la Biblia abierta en su atril, con una línea que brilla («quotes»); Atom
//    sigue el hilo de oro que vuela de la línea al códice etíope cerrado, que se abre y se enciende («Ethiopia… whole»);
// 2. la página del códice en la iglesia: las manos del alumno leen; la miniatura del ángel se enciende en «fallen angels»
//    y de ella salen tres angelitos de luz;  3. (fondo local) el cerro al ocaso: unos aldeanos ven aparecer a lo lejos los
//    gigantes de espaldas («giants») y señalan; en «four lines» salta una tarjeta de pergamino con cuatro renglones y el «4»;
// 4. (fondo local) el atrio de una casa romana de noche: un cristiano lee el rollo en voz alta («read as prophecy»), entra un niño;
//    en «prophecy» la visión de un ángel de luz sobre el lector;  5. el rollo de cerca: la mano copia la carta y el
//    renglón de oro del libro baja y casa con el que se escribe («word for word»);
// 6. (fondo local) el mapa antiguo de Europa a la luz de una vela: el año corre 500 → 1500, sale el «1000»; Atom,
//    luciérnaga, vuela de ciudad en ciudad buscando; en «only knew» salta la «?» sobre Europa; abajo, Etiopía brilla;
// 7. (fondo local) la sala de piedra con la partitura: solo están las últimas notas; Atom las canta («last line») y se
//    queda sin el resto («never got to hear in full»): la «?» sobre los compases vacíos;
// 8. GOLPE en «So imagine»: el patio de Gondar en 1770: Bruce entra con su porteador y saluda («Scotsman»); un cortesano
//    sale a recibirlo;  9. (inserto) el cuaderno de Bruce: los meses pasan (la luz de la ventana va y viene), la mano
//    apunta palotes («months») y sobre el castillo dibujado sale la corona («the capital of the emperor»);
// 10. (inserto) la alfombra bajo el toldo: la mano de Bruce suma un libro a su pila («books he buys»), paga con táleros
//    («pays») y la mano del escriba copia («copy for him»);
// 11. la sala del castillo: Bruce llega al atril y la mano toca el códice («reaches his hands»): brilla; en «complete
//    song» un pentagrama de oro se llena de notas;  12. (inserto) de noche, junto a la ventana: las manos de Bruce cogen
//    el códice y lo acercan como una carta querida; en «dead» late su luz;
// 13. Massawa, 1773: Bruce sube al barco con los porteadores y sus baúles; en «1773» suena la campana y zarpa;
// 14. hoy: el salón de Atom: lee el libro («read it today») y en «social media» la tele se enciende con un vídeo del ángel;
// 15. (inserto) el móvil en la mesilla de noche: el pulgar desliza los vídeos (ángel, gigante, candado en «secrets»)
//    y salta la «!» en «Church».''', H + r'''
import { salon as salonLF } from '/atomo/plato/escenas/lf-comun.js';
const pr = (f) => en('promesa', f), im = (f) => en('importa', f), br = (f) => en('bruce', f);
const P2 = im(0), P3 = im(0.1555), P4 = im(0.3127), P5 = im(0.4683), P6 = im(0.6323), P7 = im(0.8177), P8 = br(0), P9 = br(0.1258), P10 = br(0.2323), P11 = br(0.3766), P12 = br(0.5406), P13 = br(0.6571), P14 = br(0.7669), P15 = br(0.8754);
const quotes = pr(0.091), enoch = pr(0.335), ethiopia = pr(0.631), kept = pr(0.756), whole = pr(0.893);
const fallen = im(0.0688), angels = im(0.0858), giants = im(0.1708), four = im(0.2473), lines = im(0.2651), christians = im(0.3698), read = im(0.3892), prophecy = im(0.4164);
const letter = im(0.4861), quotes2 = im(0.532), wordfor = im(0.5711), thousand = im(0.6604), europe = im(0.6893), knew = im(0.7377), existed = im(0.7768);
const last = im(0.8483), song = im(0.8865), never = im(0.9299), full = im(0.9809);
const scotsman = br(0.0702), y1770 = br(0.0942), months = br(0.1319), capital = br(0.171), books = br(0.2649), buys = br(0.2809), pays = br(0.3134), copy = br(0.3384);
const finally_ = br(0.3964), reaches = br(0.4082), hands = br(0.4251), complete = br(0.5091), song2 = br(0.5171), holds = br(0.5477), letter2 = br(0.5784), dead = br(0.6326);
const carried = br(0.6892), y1773 = br(0.7193), today = br(0.7938), social = br(0.831), removed = br(0.8924), secrets = br(0.9376), church = br(0.956);
const ORO = pal('#7a4a10', '#c8901c', '#f0c040', '#fff0a0'), VERDE = '#2e4a36', SHAMMA = '#eae4d2';
const T1 = (t, a, b) => ease(tramo(t, a, b));

// ── 1 · la mesa de la biblioteca: la Biblia y el códice (fondo local) ───────────────────────────────────────────────
const F1 = () => capa('f1', () => {
  // la librería de nogal oscuro (x 0–250) y la pared de yeso cálida a la derecha, con la luz de la vela
  for (let y = 0; y < 112; y++) for (let x = 0; x < 320; x++) { const l = Math.max(0, 1 - Math.hypot(x - 300, y - 112) / 210);
    R.pset(x, y, x < 250 ? tono(pal('#1c100a', '#2a180e', '#3a2214', '#4a2c1a'), 0.8 + l * 1.6 + hh(x >> 3, y >> 1) * 0.5, x, y)
      : tono(pal('#4a3628', '#5e4634', '#745640', '#8a684c', '#a07c5a'), 0.7 + l * 3 + hh(x >> 2, y >> 2) * 0.6 + (hh(x >> 4, y >> 3, 7) > 0.85 ? -0.6 : 0), x, y)); }
  for (const x0 of [0, 244]) for (let y = 0; y < 112; y++) for (let x = x0; x < x0 + 6; x++) R.pset(x, y, x === x0 ? hex('#5a3a22') : x === x0 + 5 ? K : hex('#3a2214'));
  for (const [y, sem, a, b] of [[36, 1, 14, 26], [74, 2, 16, 30], [110, 3, 18, 30]]) {
    libros(8, 242, y, a, b, sem);
    R.rect(6, y, 243, y + 1, hex('#6a4428')); R.rect(6, y + 2, 243, y + 3, hex('#3a2214')); R.rect(6, y + 4, 243, y + 4, K); }
  // cosas en las baldas: un globo terráqueo, un tarro, una cruz etíope de latón y un reloj de arena
  R.disco(212, 25, 8, hex('#2a4a6a')); R.disco(211, 24, 7, hex('#4a7aa0')); for (const [i, j] of [[-3, -2], [-1, 1], [2, -4], [3, 2], [0, -1]]) R.rect(211 + i, 24 + j, 212 + i, 25 + j, hex('#8aa05a'));
  R.linea(203, 25, 221, 25, hex('#c8a040')); R.rect(209, 33, 215, 35, hex('#6a4428'));
  R.rect(46, 60, 56, 73, hex('#5a6a7a')); R.rect(47, 61, 55, 72, hex('#8aa0b0')); R.rect(46, 58, 56, 60, hex('#6a4428')); R.rect(48, 64, 54, 70, hex('#c8a870'));
  const cx = 150, cy = 52; R.rect(cx - 1, cy - 12, cx + 1, cy + 20, hex('#a8843a')); R.rect(cx - 9, cy - 1, cx + 9, cy + 1, hex('#a8843a'));
  for (const [i, j] of [[0, -14], [-11, 0], [11, 0], [0, 22]]) { R.disco(cx + i, cy + j, 2, hex('#c8a040')); R.pset(cx + i - 1, cy + j - 1, hex('#fff0a0')); } R.rect(cx - 3, cy + 20, cx + 3, cy + 22, hex('#7a5a22'));
  R.rect(100, 96, 112, 98, hex('#6a4428')); R.rect(100, 108, 112, 110, hex('#6a4428')); R.poligono([[102, 99], [110, 99], [106, 103]], hex('#e8d8a8')); R.poligono([[106, 103], [102, 107], [110, 107]], hex('#c8a870')); R.rect(101, 98, 101, 108, hex('#5a3a22')); R.rect(111, 98, 111, 108, hex('#5a3a22'));
  // la pared de yeso: un cuadro pequeño de un paisaje y un aplique apagado (lejos de la esquina de Atom: queda tranquila)
  R.rect(258, 60, 300, 92, hex('#3a2214')); R.rect(260, 62, 298, 90, hex('#7a5a32')); for (let y = 64; y < 89; y++) for (let x = 262; x < 297; x++) R.pset(x, y, y < 76 ? tono(pal('#8ab0c8', '#b0c8d8', '#d8e0e0'), (76 - y) / 5, x, y) : tono(pal('#4a6a3a', '#6a8a4a', '#8aa05a'), 1 + Math.sin(x * 0.3) * 0.6 + (y - 76) / 8, x, y));
  for (let x = 262; x < 297; x++) { const y = Math.round(74 - Math.abs(Math.sin(x * 0.12)) * 6); R.pset(x, y, hex('#6a7a8a')); }
  // la mesa de nogal (y 112–180), con el canto de delante
  madera(0, 112, 319, 171, pal('#2a160c', '#4a2a16', '#6a3e22', '#8a5530', '#a86c40'), 4, 10, (x, y) => Math.max(0, 1 - Math.hypot(x - 300, y - 150) / 190) * 1.4 - (y - 112) / 120);
  for (let x = 0; x < 320; x++) { R.pset(x, 172, hex('#c88a50')); for (let y = 173; y < 180; y++) R.pset(x, y, tono(pal('#1c0e06', '#2a160c', '#3a2012'), 1.4 - (y - 173) * 0.2 + hh(x >> 3, 1) * 0.4, x, y)); }
  // el atril de la Biblia y, a la derecha, papeles, un tintero y una pluma
  R.poligono([[14, 156], [118, 156], [112, 162], [20, 162]], hex('#3a2012')); R.rect(16, 152, 116, 156, hex('#6a3e22')); R.rect(16, 152, 116, 152, hex('#a86c40'));
  for (let i = 0; i < 26; i++) for (let j = 0; j < 10; j++) R.pset(268 + i - j, 160 + j, (i + j) % 9 ? hex('#ece0c4') : hex('#c8b898'));
  R.rect(286, 150, 296, 160, K); R.rect(287, 151, 295, 159, hex('#2a2a3a')); R.rect(287, 151, 295, 152, hex('#6a6a8a')); R.linea(292, 150, 306, 130, hex('#e8e0d0')); R.linea(293, 150, 307, 131, hex('#b8b0a0'));
});
// la Biblia abierta (fondo local): páginas, renglones, cantos dorados; brillo 0–1 enciende la línea de la cita
const LINEA_Y = 119;
const biblia = (t, brillo) => {
  const x0 = 18, x1 = 114, xm = 66, y0 = 96, y1 = 150;
  R.rect(x0 - 3, y0 - 1, x1 + 3, y1 + 3, K); R.rect(x0 - 2, y0, x1 + 2, y1 + 2, hex('#2a2a30'));
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const dxm = Math.abs(x - xm), sag = Math.round((1 - dxm / 48) * 2), yy = y0 + (dxm < 48 ? sag : 0);
    if (y < yy) continue; R.pset(x, y, dxm < 2 ? hex('#a89878') : dxm < 6 ? hex('#d8ccae') : tono(pal('#d8ccae', '#ece2c8', '#f6eedc'), 1.6 + hh(x >> 2, y >> 2) * 0.5 - (y - y0) / 120, x, y)); }
  for (let x = x0; x <= x1; x++) { R.pset(x, y1 + 1, hex('#e8b830')); R.pset(x, y1 + 2, hex('#a87a20')); }
  for (const c0 of [x0 + 5, x0 + 27, xm + 5, xm + 27]) for (let r = 0; r < 15; r++) { const y = y0 + 7 + r * 3, ln = 17 - (hh(c0, r) > 0.85 ? 8 : 0);
    for (let i = 0; i < ln; i++) if (hh(c0 + i, r, 3) > 0.18) R.pset(c0 + i, y, y === LINEA_Y && c0 >= xm ? (brillo > 0 ? ORO[1] : hex('#4a4040')) : r === 0 ? hex('#8a2a24') : hex('#4a4040')); }
  if (brillo > 0) { for (let x = xm + 4; x <= x1 - 2; x++) { for (const dy of [-2, -1, 1]) tine(x, LINEA_Y + dy, hex('#fff0a0'), (dy === -2 ? 0.35 : 0.75) * brillo); R.pset(x, LINEA_Y, hh(x, 5) > 0.2 ? ORO[1] : ORO[2]); }
    luz(xm + 24, LINEA_Y, 30, hex('#fff0a0'), 0.35 * brillo); chispas(xm + 24, LINEA_Y, t, 6, 18, ORO[3], 2); }
  // la cinta de registro que cuelga y se mece
  const sw = Math.round(Math.sin(t * 1.7) * 2); R.linea(xm, y1, xm + sw, y1 + 14, hex('#b02424')); R.linea(xm + 1, y1, xm + 1 + sw, y1 + 14, hex('#7a1414'));
};
const p1 = (t) => {
  R.copiar(F1());
  motas(150, 20, 310, 160, t, 22, hex('#ffe8b0'), 1);
  vela(276, 168, t, 16, 0.3); polilla(276, 136, t, 12);
  const br1 = tramo(t, quotes - 0.15, quotes + 0.35);
  biblia(t, br1);
  // el hilo de oro: de la línea de la Biblia al códice (de «Enoch» a «Ethiopia»)
  const u = T1(t, enoch, ethiopia - 0.1), A = [110, LINEA_Y], B = [232, 118];
  if (u > 0 && t < whole + 0.4) { const n = 40; for (let i = 0; i <= n * u; i++) { const s = i / n, x = lerp(A[0], B[0], s), y = lerp(A[1], B[1], s) - Math.sin(s * Math.PI) * 34;
      const a = t > ethiopia ? cl(1 - (t - ethiopia) / 1.2) : 1; tine(x, y, ORO[3], 0.9 * a); tine(x, y + 1, ORO[1], 0.5 * a); }
    if (u < 1) { const x = lerp(A[0], B[0], u), y = lerp(A[1], B[1], u) - Math.sin(u * Math.PI) * 34; luz(x, y, 10, ORO[3], 0.8); chispas(x, y, t, 5, 7, ORO[3], 4); } }
  // el códice etíope: se abre en «kept» y se enciende en «whole»
  T.d_codice(R, 232, 166, { escala: 3, abierto: T1(t, ethiopia + 0.1, kept + 0.35), brillo: 0.15 + 0.85 * T1(t, whole - 0.25, whole + 0.35), t });
  // Atom, de pie en la mesa entre los dos libros: señala la línea, sigue el hilo y abre los brazos
  const pose = t < enoch - 0.1 ? 'senala' : t < ethiopia + 0.1 ? 'senala' : t < whole - 0.1 ? 'brazos' : 'sostiene';
  T.AT.atom(R, 146, 170, t, { s: 2, dir: t < enoch - 0.1 ? -1 : 1, pose, cara: t > whole - 0.2 ? 'sonrisa' : t > ethiopia ? 'sorpresa' : 'normal', habla: t < enoch ? voz(t) : 0 });
};

// ── 2 · la página del códice en la iglesia: la miniatura del ángel se enciende ──────────────────────────────────────
const p2 = (t) => {
  const o = { encuadre: 'iglesia', camara: 'pagina', lee: tramo(t, P2 + 0.2, P3 - 0.2) };
  T.etiopia(R, t, o);
  const g = T1(t, fallen - 0.1, angels + 0.3);
  if (g > 0) { luz(210, 80, 60, hex('#fff4c8'), 0.7 * g + Math.sin(t * 6) * 0.06); for (let k = 0; k < 8; k++) { const a = k * 0.785 + t * 0.4; for (let r = 30; r < 30 + 26 * g; r++) if (r % 3) tine(210 + Math.cos(a) * r, 80 + Math.sin(a) * r * 0.9, hex('#fff4c8'), 0.5 * g); } chispas(210, 80, t, 12, 40, ORO[3], 5); }
  // tres angelitos de luz salen de la miniatura y bajan en espiral hacia la izquierda («came from»)
  for (let k = 0; k < 3; k++) { const u = tramo(t, angels + k * 0.4, angels + k * 0.4 + 2.2); if (u <= 0 || u >= 1) continue;
    const x = lerp(210, 70 + k * 40, ease(u)) + Math.sin(u * 9 + k) * 8, y = lerp(62, 40 + k * 22, u) + Math.sin(u * 4) * 6; angelito(x, y, t, Math.min(1, (1 - u) * 3), k); angelito(x, y, t, Math.min(1, (1 - u) * 3), k); }
  T.etiopiaDelante(R, t, o);
};

// ── 3 · (fondo local) el monte al ocaso: los gigantes lejanos y los «cuatro renglones» ─────────────────────────────
const F3 = () => capa('f3', () => {
  // el cielo del ocaso, tramado (morado arriba, naranja junto al sol que se pone a la izquierda)
  for (let y = 0; y < 112; y++) for (let x = 0; x < 320; x++) { const d = Math.hypot(x - 70, (y - 96) * 1.6); R.pset(x, y, tono(pal('#2a1e48', '#46285a', '#6a3460', '#9a4a5a', '#c86a4a', '#e89a50', '#f8c870'), 0.4 + y / 112 * 3.2 + Math.max(0, 1 - d / 170) * 2.6, x, y)); }
  R.disco(70, 96, 10, hex('#ffd890')); R.disco(70, 96, 8, hex('#fff0c0'));
  // los montes lejanos (malva) y las colinas con olivares en terrazas
  for (let x = 0; x < 320; x++) { const h1 = 92 + Math.round(Math.sin(x * 0.021 + 1) * 6 + Math.sin(x * 0.07) * 2), h2 = 106 + Math.round(Math.sin(x * 0.03 + 3) * 4 + Math.sin(x * 0.11) * 1.5);
    for (let y = h1; y < h2; y++) R.pset(x, y, tono(pal('#4a3458', '#5e4066', '#745074'), 1 + (y - h1) / 8 + hh(x >> 2, y >> 2) * 0.3, x, y));
    for (let y = h2; y < 128; y++) R.pset(x, y, tono(pal('#3a3a30', '#4e4a36', '#66603e', '#7e7444'), 1.2 + (y - h2) / 10 + hh(x >> 2, y >> 1) * 0.5 + ((y - h2) % 5 === 0 ? -0.8 : 0), x, y)); }
  for (let q = 0; q < 40; q++) { const x = Math.round(hh(q, 1, 3) * 320), y = 112 + Math.round(hh(q, 2, 3) * 14); R.disco(x, y - 2, 2, hex('#3a4a2e')); R.pset(x - 1, y - 3, hex('#5a6a3a')); R.pset(x, y, hex('#2a2018')); }
  // la aldea de adobe a la derecha, con terrazas, ventanas encendidas y un horno
  for (const [x0, w, h] of [[196, 22, 14], [216, 18, 18], [236, 26, 12], [260, 20, 16], [280, 24, 13], [302, 18, 15]]) { const y0 = 124 - h;
    for (let y = y0; y < 124; y++) for (let x = x0; x < x0 + w; x++) R.pset(x, y, tono(pal('#6a4a36', '#8a6448', '#a87e58', '#c89a6a'), 1.4 + (x < x0 + 4 ? 1 : 0) + hh(x >> 1, y >> 1) * 0.4, x, y));
    R.rect(x0 - 1, y0 - 1, x0 + w, y0, hex('#5a3a28')); R.rect(x0 + 4, y0 + 4, x0 + 6, y0 + 7, hh(x0, 1) > 0.4 ? hex('#ffc860') : hex('#2a1a14')); R.rect(x0 + w - 7, y0 + 6, x0 + w - 5, y0 + 10, hex('#2a1a14')); }
  // el primer término: la cima del cerro con el camino, hierba, piedras, flores y el olivo grande a la izquierda
  for (let y = 128; y < 180; y++) for (let x = 0; x < 320; x++) { const cam = y > 144 && y < 158; R.pset(x, y, cam ? tono(pal('#6a5440', '#866a50', '#a08262', '#b89a76'), 1.6 + hh(x >> 2, y >> 1) * 0.8 + (y === 145 ? -1 : 0), x, y)
    : tono(pal('#2a3a1e', '#3e5228', '#566a32', '#70843e', '#8a9a4a'), 1.4 + (y - 128) / 40 + hh(x >> 1, y >> 1) * 0.9 + (hh(x >> 3, y >> 2, 4) > 0.8 ? 0.8 : 0), x, y)); }
  for (let q = 0; q < 60; q++) { const x = Math.round(hh(q, 5, 6) * 320), y = 160 + Math.round(hh(q, 6, 6) * 18); if (hh(q, 7, 6) > 0.6) { R.pset(x, y, hex('#e85a4a')); R.pset(x, y - 1, hex('#f8a090')); } else { R.linea(x, y, x - 1, y - 3, hex('#8aa04a')); R.linea(x + 1, y, x + 2, y - 3, hex('#6a8038')); } }
  for (const [x, y, r] of [[236, 166, 5], [252, 170, 3], [128, 168, 4]]) { R.disco(x, y, r, hex('#4a4038')); R.disco(x - 1, y - 1, r - 1, hex('#7a6a5a')); R.pset(x - 2, y - 2, hex('#a8988a')); }
  R.poligono([[18, 180], [24, 140], [20, 120], [30, 118], [34, 140], [40, 180]], hex('#3a2a20')); R.linea(26, 140, 28, 120, hex('#5a4434'));
  for (const [cx, cy, r] of [[12, 104, 18], [36, 96, 20], [58, 108, 15], [28, 116, 14]]) { R.disco(cx, cy + 1, r, hex('#1e2a18')); R.disco(cx, cy, r - 2, hex('#2e3e22')); for (let q = 0; q < 30; q++) R.pset(cx - r + Math.round(hh(q, cx) * r * 2), cy - r + Math.round(hh(q, cy) * r * 1.6), hh(q, 9) > 0.5 ? hex('#5a6a3a') : hex('#8a9a5a')); }
});
// un gigante lejano, de espaldas y en silueta (x: centro, y: los pies, h: alto, a: cuánto se ve, lleva: un haz al hombro)
const gigante = (x, y, h, t, a, k) => { if (a <= 0) return; const s = h / 50, paso = Math.sin(t * 1.3 + k * 2), C = mez(mez(hex('#2a1e3a'), hex('#9a6a8a'), 0.35), hex('#9a6a7a'), (1 - a) * 0.8);
  const p = (u, v) => [Math.round(x + u * s), Math.round(y - v * s)], q = (P) => P.map(([u, v]) => p(u, v));
  const pint = (P) => R.poligono(q(P), (xx, yy) => (a < 1 && (BAY[yy & 3][xx & 3] / 16) > a) ? R.pget(xx, yy) : C);
  pint([[-5, 26], [5, 26], [6 + paso * 3, 0], [2 + paso * 3, 0], [0, 18], [-2 - paso * 3, 0], [-6 - paso * 3, 0]]);
  pint([[-8, 44], [8, 44], [7, 24], [-7, 24]]); pint([[-8, 43], [-11, 26 + paso * 2], [-8, 25 + paso * 2], [-6, 40]]); pint([[8, 43], [11, 26 - paso * 2], [8, 25 - paso * 2], [6, 40]]);
  const [hx, hy] = p(0, 49); R.disco(hx, hy, Math.max(2, Math.round(5 * s)), C);
  if (k % 2 === 1) pint([[4, 46], [18, 54], [20, 50], [8, 42]]); };
const p3 = (t) => {
  R.copiar(F3());
  // las nubes del ocaso a tres velocidades, los pájaros y el humo de la aldea
  for (let k = 0; k < 6; k++) { const capa_ = k % 3, v = [1.5, 3, 5][capa_], x = ((hh(k, 2, 8) * 380 + t * v) % 380) - 30, y = 26 + hh(k, 3, 8) * 50 + capa_ * 4; if (x > 262 && y < 48) continue;
    nube(x, y, 20 + hh(k, 1, 8) * 24, pal('#6a3460', '#c86a6a', '#f8b880'), k); }
  for (let i = 0; i < 4; i++) { const x = Math.round(((t * 9 + i * 7) % 360) - 20), y = 60 + i * 3 + Math.round(Math.sin(t * 2 + i)), al = Math.sin(t * 10 + i) > 0; if (x > 270) continue; R.pset(x, y, K); R.pset(x - 1, y - (al ? 1 : 0), K); R.pset(x + 1, y - (al ? 1 : 0), K); }
  for (let k = 0; k < 8; k++) { const u = ((t * 0.3 + k / 8) % 1); tine(224 + Math.sin(u * 6 + t) * 3, 104 - u * 30, hex('#d8c8c8'), 0.45 * (1 - u)); }
  // los gigantes aparecen en «giants», muy lejos, de espaldas, y cruzan despacio hacia la derecha
  const ga = T1(t, giants - 0.5, giants + 0.9), dx = (t - P3) * 3;
  [[92, 100, 44, 0], [146, 98, 50, 1], [178, 101, 40, 2]].forEach(([x, y, h, k]) => gigante(x + dx, y, h, t, ga, k));
  // los aldeanos suben por el camino, se paran al verlos y señalan
  const v = T1(t, P3, giants - 0.1), ve = t > giants;
  const xa = Math.round(lerp(40, 168, v)), xm = Math.round(lerp(14, 142, v)), xn = Math.round(lerp(-16, 120, v) + (t > four ? -T1(t, four, four + 0.6) * 12 : 0));
  { const m = R.actor(T.EN.aldeanaEN, xm, 156, t, { dir: 1, anda: v > 0 && v < 1, sorpresa: ve, sostiene: true }); const [mx, my] = m.mano.map(Math.round);
    R.rect(mx - 5, my - 3, mx + 5, my + 3, K); R.rect(mx - 4, my - 2, mx + 4, my + 2, hex('#a87a40')); for (let i = -4; i <= 4; i += 2) { R.pset(mx + i, my - 2, hex('#e0c070')); R.pset(mx + i + 1, my, hex('#7a5428')); } R.pset(mx - 2, my - 3, hex('#e0c070')); R.pset(mx + 1, my - 4, hex('#e0c070')); }
  R.actor(T.EN.ninoEN, xn, 157, t, { dir: t > four ? -1 : 1, anda: (v > 0 && v < 1) || (t > four && t < four + 0.6), sorpresa: ve });
  R.actor(T.EN.aldeanoEN, xa, 155, t, { dir: 1, anda: v > 0 && v < 1, sorpresa: ve && t < giants + 0.4, dedo: t > giants + 0.3 });
  // la tarjeta de pergamino con los cuatro renglones (y el «4»), que salta en «four» y se enciende renglón a renglón
  const c = tramo(t, four - 0.25, four + 0.2);
  if (c > 0) { const s = c < 1 ? ease(c) * (1 + Math.sin(c * 3.14) * 0.2) : 1, cx = 238, cy = 40, w = Math.round(30 * s), h = Math.round(15 * s);
    R.rect(cx - w - 1, cy - h - 1, cx + w + 1, cy + h + 1, K);
    for (let y = cy - h; y <= cy + h; y++) for (let x = cx - w; x <= cx + w; x++) R.pset(x, y, tono(pal('#c8b080', '#e0cc9c', '#ecdcb0'), 1.6 + hh(x >> 1, y >> 1) * 0.6 - (x === cx - w || y === cy + h ? 1 : 0), x, y));
    if (s > 0.9) for (let r = 0; r < 4; r++) { const on = tramo(t, four + r * 0.12, four + r * 0.12 + 0.2), y = cy - 9 + r * 6;
      for (let i = 0; i < 46 - (r === 3 ? 14 : 0); i++) if (hh(i, r, 9) > 0.2) R.pset(cx - 23 + i, y, on > 0 ? ORO[2] : hex('#4a3a2a'));
      if (on > 0) for (let i = 0; i < 46; i += 2) tine(cx - 23 + i, y - 1, hex('#fff0a0'), 0.4 * on); }
    if (s > 0.9) { R.numero('4', cx, cy + 38, { tam: 16, centro: true }); chispas(cx, cy, t, 6, 28, ORO[3], 7); } }
};

// ── 4 · (fondo local) el atrio de una casa romana de noche: los primeros cristianos leen el libro como profecía ─────
const F4 = () => capa('f4', () => {
  const lz = (x, y) => Math.max(0, 1 - Math.min(Math.hypot(x - 40, y - 96), Math.hypot(x - 284, y - 96)) / 170);
  // la viga oscura de arriba y el muro pintado a la pompeyana: zócalo negro, paneles rojos con filetes amarillos
  for (let y = 0; y < 18; y++) for (let x = 0; x < 320; x++) R.pset(x, y, tono(pal('#140a06', '#22120a', '#341c10'), 0.6 + hh(x >> 3, y) * 0.5 + (y === 17 ? 1.4 : 0), x, y));
  for (let y = 18; y < 116; y++) for (let x = 0; x < 320; x++) { const zo = y > 94, fr = y < 26, pan = Math.floor(x / 64), px = x % 64, fil = !zo && !fr && (px === 6 || px === 57 || y === 30 || y === 90) && px >= 6 && px <= 57;
    const base = zo ? pal('#140c0a', '#1e1410', '#2a1c16', '#3a2820') : fr ? pal('#2a1a10', '#4a2e18', '#6a4426', '#8a5a32') : pal('#3a0e0c', '#5a1612', '#7a221a', '#9a3024', '#b8442e');
    R.pset(x, y, fil ? hex('#c8a040') : tono(base, 0.6 + lz(x, y) * 3.2 + hh(x >> 3, y >> 3, pan) * 0.5 + (hh(x >> 1, y >> 1, 9) > 0.93 ? -0.8 : 0), x, y)); }
  for (let x = 0; x < 320; x++) { if (x % 8 < 4) R.pset(x, 22, hex('#c8a040')); R.pset(x, 25, hex('#6a4426')); R.pset(x, 94, hex('#8a6a3a')); }
  // en los paneles, guirnaldas y un pájaro pintados (sin figuras humanas)
  for (const cx of [32, 160, 288]) { for (let i = -14; i <= 14; i++) { const y = 46 + Math.round((i * i) / 30); R.pset(cx + i, y, hex('#4a7a3a')); if (i % 4 === 0) R.disco(cx + i, y + 1, 1, hex('#6a9a4a')); } }
  for (const [bx, by] of [[96, 60], [224, 64]]) { R.disco(bx, by, 2, hex('#e8d8a8')); R.pset(bx + 2, by - 1, hex('#e8d8a8')); R.pset(bx + 3, by - 1, hex('#c8a040')); R.linea(bx - 3, by + 1, bx - 1, by, hex('#c8b890')); }
  // la puerta del fondo (oscura, con su marco) y el tablinum
  R.rect(196, 34, 238, 116, K); R.rect(198, 36, 236, 116, hex('#120a08')); R.rect(196, 32, 238, 35, hex('#e0d0b0')); for (let y = 40; y < 116; y += 6) R.pset(204 + (y % 12), y, hex('#2a1a12'));
  // dos columnas de estuco con su capitel
  for (const cx of [72, 262]) { for (let y = 26; y < 128; y++) for (let x = cx - 6; x <= cx + 6; x++) R.pset(x, y, tono(pal('#8a7e70', '#b0a490', '#d0c4ae', '#ece2cc'), 1.3 + (x < cx - 1 ? 1.4 : x > cx + 3 ? -0.6 : 0.4) + lz(x, y) * 1.2 + ((x - cx + 6) % 4 === 0 ? -0.5 : 0), x, y));
    R.rect(cx - 9, 22, cx + 9, 27, hex('#e0d4bc')); R.rect(cx - 9, 27, cx + 9, 28, hex('#8a7a66')); R.rect(cx - 8, 126, cx + 8, 130, hex('#c8bca4')); }
  // el suelo de mosaico: teselas blancas con la cenefa negra de grecas, en perspectiva
  for (let y = 116; y < 180; y++) for (let x = 0; x < 320; x++) { const p = (y - 116) / 64, u = (x - 160) / (0.6 + p * 0.4), v = (y - 116) / (1 + p * 0.6), bo = Math.abs(v - 30) < 4;
    const tes = ((Math.floor(u / 3) + Math.floor(v / 2)) % 2), gr = bo && (Math.floor(u / 6) + (v > 30 ? 1 : 0)) % 2 === 0;
    R.pset(x, y, gr ? hex('#1c1814') : tono(pal('#6a5e50', '#8a7e6c', '#a89c88', '#c4b8a2'), 0.8 + lz(x, y) * 2.4 + tes * 0.4 + hh(x >> 1, y, 2) * 0.4 - (u % 3 === 0 ? 0.5 : 0), x, y)); }
  // la mesita con el pan y la copa, y una tinaja con una adelfa
  R.rect(232, 136, 272, 139, hex('#5a3420')); R.rect(232, 136, 272, 136, hex('#8a5a30')); R.rect(236, 139, 238, 154, hex('#3a2012')); R.rect(266, 139, 268, 154, hex('#3a2012'));
  R.disco(244, 133, 4, hex('#a8743a')); R.disco(243, 132, 2, hex('#c8944a')); R.rect(256, 128, 260, 135, hex('#c8a040')); R.rect(255, 128, 261, 129, hex('#e8c860')); R.rect(257, 135, 259, 135, hex('#a8843a'));
  R.poligono([[290, 150], [310, 150], [306, 126], [294, 126]], hex('#9a5a30')); R.rect(292, 124, 308, 127, hex('#b8703a')); for (let q = 0; q < 30; q++) { const x = 300 + Math.round((hh(q, 1, 4) - 0.5) * 28), y = 96 + Math.round(hh(q, 2, 4) * 28); R.linea(300, 124, x, y, hex('#3a5a2a')); if (hh(q, 3, 4) > 0.6) R.disco(x, y, 1, hex('#e86a8a')); }
  // los candelabros de bronce (las llamas las pinta el plano)
  for (const cx of [40, 284]) { R.rect(cx - 1, 100, cx + 1, 150, hex('#8a6a2a')); R.poligono([[cx - 8, 152], [cx + 8, 152], [cx, 144]], hex('#6a4a1a')); R.rect(cx - 6, 98, cx + 6, 100, hex('#c8a040')); }
});
const p4 = (t) => {
  R.copiar(F4());
  for (const cx of [40, 284]) { const fx = cx + Math.round(Math.sin(t * 9 + cx) * 0.6); luz(cx, 92, 40, hex('#ffc860'), 0.3 + Math.sin(t * 11 + cx) * 0.03); R.disco(fx, 94, 2, hex('#ffb040')); R.pset(fx, 91, hex('#fff0a0')); R.pset(fx, 93, hex('#ffffff')); }
  polilla(284, 80, t, 12);
  const lee = t > read - 0.2, vis = T1(t, prophecy - 0.1, prophecy + 0.5);
  R.actor(T.EN.cristianaEN, 92, 150, t, { dir: 1, sorpresa: vis > 0.3 && t < prophecy + 1.4, sonrisa: t > prophecy + 1.4 });
  R.actor(T.EN.aldeanoEN, 112, 152, t, { dir: 1, dedo: vis > 0.5, sonrisa: t < read });
  R.actor(T.EN.aldeanaEN, 84, 156, t, { dir: 1, sorpresa: vis > 0.4 });
  const nv = T1(t, P4 + 0.3, christians + 0.2), nx = Math.round(lerp(212, 186, nv));
  R.actor(T.EN.ninoEN, nx, nv < 0.3 ? 116 + Math.round(nv * 110) : 150, t, { dir: -1, anda: nv > 0 && nv < 1, sorpresa: vis > 0.3 });
  const m = R.actor(T.EN.cristianoEN, 150, 150, t, { dir: -1, sostiene: [143, 133], habla: lee && Math.sin(t * 9) > -0.2 });
  const [mx, my] = m.mano.map(Math.round), ab = T1(t, read - 0.4, read + 0.3);
  T.d_rollo(R, mx - 2, my + 6, { abierto: ab > 0.5, ancho: Math.round(6 + 10 * ab), alto: 8, escala: 1, t, sombra: false });
  if (vis > 0) { const bx = 168, by = 94, r = Math.round(16 * vis);
    for (let i = 0; i < 3; i++) R.disco(bx - 4 - i * 4, by + 19 + i * 4, 2 - (i > 1 ? 1 : 0), hex('#e8f0ff'));
    R.disco(bx, by, r + 1, hex('#4a5a8a')); R.disco(bx, by, r, hex('#1c2654')); R.disco(bx - 2, by - 2, Math.max(1, r - 4), hex('#2a3a72'));
    if (vis > 0.7) { angelito(bx, by + 1, t, 1, 2); chispas(bx, by, t, 5, 14, hex('#e8f0ff'), 8); } }
};

// ── 5 · el rollo de cerca: la carta del Nuevo Testamento copia la línea casi palabra por palabra ─────────────────────
const p5 = (t) => {
  const g = T.judea(R, t, { encuadre: 'escriba', camara: 'rollo', escribe: tramo(t, P5 + 0.3, wordfor + 0.4), mano: true });
  const [px, py] = g && g.pluma ? g.pluma : [200, 142];
  // el renglón de oro (el de Enoc) baja desde arriba y se pone justo encima del que se escribe
  const b = T1(t, letter - 0.1, quotes2 + 0.2), yy = Math.round(lerp(34, py - 9, b)), casa = tramo(t, wordfor - 0.1, wordfor + 0.6);
  if (b > 0) { for (let i = 0; i < 150; i++) if (hh(i >> 1, 7, 11) > 0.22) { const x = 76 + i; tine(x, yy, ORO[2], 0.95); tine(x, yy - 1, ORO[3], 0.8); tine(x, yy - 2, hex('#fff0a0'), 0.35); tine(x, yy + 1, ORO[0], 0.5); }
    luz(150, yy, 40, hex('#fff0a0'), 0.25 + casa * 0.3); if (casa > 0 && casa < 1) chispas(150, yy + 4, t, 10, 60, ORO[3], 12); }
  if (casa > 0) { const a = Math.min(1, casa * 2); for (const dy of [-1, 1]) for (let i = -4; i <= 4; i++) tine(274 + i, yy + 4 + dy * 2, ORO[3], a); }
};
// ── 6 · el mapa antiguo de Europa a la luz de una vela (fondo local) ──────────────────────────────────────────────
const MX0 = 52, MX1 = 268, MY0 = 22, MY1 = 172;
const LX = (lon) => MX0 + (lon + 14) / 68 * (MX1 - MX0), LY = (lat) => MY0 + (56 - lat) / 53 * (MY1 - MY0);
const MAR = [
  [[-16, 57], [8.5, 57], [8.6, 55], [8.2, 53.6], [5, 53.4], [4.2, 52], [1.6, 50.9], [-1.3, 49.6], [-4.6, 48.6], [-2.2, 47.2], [-1.2, 46], [-1.6, 43.4], [-8.2, 43.6], [-8.9, 42], [-9.4, 39], [-8.9, 37], [-6.3, 36.7], [-5.6, 36.1], [-6.1, 35.6], [-9.8, 30.5], [-13.2, 27.5], [-16.5, 23], [-17.2, 21], [-16.6, 16], [-17.4, 14.6], [-16.8, 12], [-13.3, 9.5], [-11, 6.9], [-7.5, 4.4], [-2, 4.8], [2, 6.3], [6, 4.3], [9.5, 3.5], [10, 1], [-16, 1]],
  [[-5.6, 36], [-4.5, 36.7], [-2, 36.7], [0, 38.7], [0.2, 39.8], [3.2, 41.9], [3.1, 43], [4.5, 43.4], [7.5, 43.8], [9, 44.4], [10.2, 43.8], [11, 42.4], [12.5, 41.4], [14.2, 40.8], [15.7, 40], [15.6, 38.2], [16.1, 38], [16.6, 38.5], [17.2, 39.1], [18.5, 40.1], [17.2, 40.6], [16, 41.6], [14.2, 42.3], [12.4, 44.2], [12.3, 45.2], [13.6, 45.7], [14.5, 45.2], [15.5, 43.6], [17.5, 43], [19.4, 41.8], [19.4, 40.3], [20.2, 39.3], [21.1, 37.9], [21.7, 36.8], [22.6, 36.4], [23.2, 37.4], [23.6, 38], [24, 38.2], [22.9, 39.4], [22.9, 40.6], [24, 40.8], [26, 40.8], [26.4, 40.2], [26.2, 39.4], [26.9, 38.4], [27.3, 37], [28.2, 36.7], [29.6, 36.2], [30.6, 36.8], [32, 36.5], [33.6, 36.2], [35.6, 36.8], [36.1, 36.2], [35.8, 35.2], [35.1, 33.1], [34.5, 31.5], [33.5, 31.1], [32.3, 31.3], [31, 31.6], [30, 31.3], [29, 30.9], [27, 31.3], [25.2, 31.6], [23.2, 32.2], [21.8, 32.9], [20.1, 32.2], [19.6, 30.5], [18.3, 30.8], [15.8, 31.5], [15.1, 32.4], [13.1, 32.9], [11.5, 33.2], [10.1, 33.8], [10.6, 35.6], [11.1, 36.9], [10.2, 37.2], [9, 37.2], [7, 37], [5, 36.8], [3, 36.8], [1, 36.5], [-1, 35.6], [-2.9, 35.3], [-5.3, 35.9]],
  [[26.6, 40.4], [29.2, 40.9], [29, 40.4], [27, 40.3]],
  [[27.9, 42], [28.6, 43.6], [29.7, 45.2], [30.8, 46.5], [32, 46.2], [33.6, 44.6], [35.4, 45.1], [36.6, 45.3], [37.5, 46.8], [39.2, 47.2], [38.2, 46], [37.8, 44.7], [39.8, 43.4], [41.6, 41.6], [40, 41], [37, 41.2], [34.8, 42], [33.3, 41.9], [31.3, 41.1], [29.2, 41.2]],
  [[32.5, 29.9], [33, 28.3], [33.6, 27.3], [34.3, 26.2], [35.6, 23.9], [36.8, 22], [37.3, 20.8], [37.4, 18.8], [38.6, 17.9], [39.3, 15.8], [40.2, 15], [41.6, 13.6], [43.3, 12.5], [43.5, 12.9], [42.8, 14.5], [42.6, 15.8], [41.6, 17.6], [40.6, 19.4], [39.1, 21.7], [38.2, 23.9], [37.2, 25.4], [36.2, 26.9], [35, 28.2], [34.6, 29.4], [34.2, 28], [33.6, 28.4], [32.8, 29.8]],
  [[43.3, 12.5], [45, 13], [48.7, 14], [52.2, 15.6], [55.2, 17.3], [56, 18.5], [57.8, 19], [60, 22], [60, 0], [40, 0], [42.5, 0], [44.5, 1.8], [46.6, 3.6], [48, 5], [49.5, 7.6], [50.8, 10], [51.3, 11.9], [49.5, 11.3], [47.5, 11.2], [45, 10.4], [43.6, 11.4]],
  [[48, 30], [50, 30], [51.4, 27.9], [54, 24.2], [56.4, 24.8], [56.4, 26.2], [56, 27], [54.5, 26.6], [52.5, 27.5], [50.8, 28.9], [49.4, 30], [48.6, 29.8]],
  [[47, 45.5], [49.5, 46.6], [51.5, 47], [53.2, 46.4], [53, 45], [51, 44.4], [51.4, 42.8], [52.6, 42], [53, 40.8], [52.8, 39.5], [54, 37.4], [51, 36.7], [49, 37.6], [49.3, 39.8], [49.6, 40.6], [48, 42], [47.4, 43.2], [47.6, 44.5]],
  [[10.6, 54], [14.2, 53.9], [16.5, 54.6], [18.6, 54.7], [21.2, 55.2], [21.1, 57], [12.7, 57], [12.6, 55.7], [11, 55.4], [10, 55.8], [10.2, 54.6]],
];
const ISLAS = [
  [[-5.7, 50], [-3, 50.6], [1.4, 51.2], [1.7, 52.7], [0.2, 53.5], [-0.5, 54.5], [-1.6, 55.6], [-2, 57.5], [-6, 57.5], [-5, 55], [-4.6, 54.7], [-3, 53.4], [-4.6, 53.2], [-4.2, 52.2], [-5.2, 51.7], [-3, 51.4]],
  [[-6, 52], [-6, 54.1], [-5.5, 55.2], [-8, 55.3], [-10, 54], [-10.2, 51.6], [-8, 51.6]],
  [[12.4, 38], [15.6, 38.3], [15.1, 36.7], [12.5, 37.6]], [[8.2, 41], [9.8, 41], [9.6, 39], [8.4, 38.9]], [[8.6, 43], [9.5, 43], [9.4, 41.5], [8.7, 41.6]],
  [[23.5, 35.6], [26.3, 35.3], [26, 35], [23.6, 35.2]], [[32.3, 35.1], [34.5, 35.6], [34, 34.6], [32.5, 34.7]], [[2.4, 39.9], [3.4, 39.9], [3.2, 39.3], [2.4, 39.5]],
  [[9.5, 57], [10.5, 57.6], [10.6, 56.2], [10.4, 54.8], [9, 54.8], [8.1, 55.6], [8.2, 57]],
];
const pip = (x, y, P) => { let d = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [xi, yi] = P[i], [xj, yj] = P[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) d = !d; } return d; };
const esMar = (lon, lat) => MAR.some((P) => pip(lon, lat, P)) && !ISLAS.some((P) => pip(lon, lat, P));
const MONTES = [[7, 46.4, 14, 47, 6], [-1, 42.7, 2.5, 42.8, 3], [-6, 31.5, 2, 34, 4], [40, 42.6, 46, 43, 4], [32, 37.4, 38, 37.6, 4], [36.6, 9.5, 40, 14, 7], [46, 31, 52, 34, 4], [20, 47.5, 26, 48.6, 4], [20, 42.2, 25, 43, 3]];
const F6 = () => capa('f6', () => {
  // la mesa oscura alrededor, a la luz de una vela que está abajo a la izquierda
  const lz = (x, y) => Math.max(0, 1 - Math.hypot(x - 26, y - 168) / 300);
  madera(0, 0, 319, 179, pal('#140a06', '#22120a', '#341c10', '#4a2a18', '#62381e'), 9, 12, (x, y) => lz(x, y) * 1.6 - 0.4);
  // el papel del mapa: máscara de mar y distancia a la costa
  const W = MX1 - MX0 + 1, Hh = MY1 - MY0 + 1, mar = new Uint8Array(W * Hh), dist = new Uint8Array(W * Hh).fill(99);
  for (let j = 0; j < Hh; j++) for (let i = 0; i < W; i++) { const lon = -14 + i / (W - 1) * 68, lat = 56 - j / (Hh - 1) * 53; mar[j * W + i] = esMar(lon, lat) ? 1 : 0; }
  for (let j = 0; j < Hh; j++) for (let i = 0; i < W; i++) if (!mar[j * W + i]) dist[j * W + i] = 0;
  for (let pas = 1; pas <= 7; pas++) for (let j = 1; j < Hh - 1; j++) for (let i = 1; i < W - 1; i++) { const k = j * W + i; if (dist[k] !== 99) continue;
    if (dist[k - 1] === pas - 1 || dist[k + 1] === pas - 1 || dist[k - W] === pas - 1 || dist[k + W] === pas - 1) dist[k] = pas; }
  const TIERRA = pal('#a07a44', '#b8905a', '#cca870', '#dcbc84', '#eacf9a'), AGUA = pal('#5e7a78', '#748e88', '#8aa49a', '#a2b8ac'), TINTA = hex('#4a2e16');
  for (let j = 0; j < Hh; j++) for (let i = 0; i < W; i++) { const x = MX0 + i, y = MY0 + j, k = j * W + i, l = lz(x, y), bo = Math.min(i, j, W - 1 - i, Hh - 1 - j);
    if (bo < 6) { R.pset(x, y, bo === 0 || bo === 5 ? K : bo === 2 || bo === 3 ? tono(pal('#6a4422', '#8a5a30', '#a8743e'), 1 + l * 1.6, x, y) : hex('#c89a50')); continue; }
    const m = mar[k], d = dist[k];
    let c = m ? tono(AGUA, 1.2 + l * 1.6 + hh(x >> 2, y >> 2) * 0.5, x, y) : tono(TIERRA, 1.6 + l * 1.8 + hh(x >> 2, y >> 2, 3) * 0.7 - (hh(x >> 4, y >> 3, 5) > 0.86 ? 0.8 : 0), x, y);
    if (m && (d === 2 || d === 4) && (x + y) % 3) c = mez(c, TINTA, 0.45);
    if (m && d > 6 && (y % 7 === 0) && Math.sin(x * 0.7 + y) > 0.6) c = mez(c, TINTA, 0.35);
    if (!m) { const vecMar = (i > 0 && mar[k - 1]) || (i < W - 1 && mar[k + 1]) || (j > 0 && mar[k - W]) || (j < Hh - 1 && mar[k + W]); if (vecMar) c = TINTA; }
    R.pset(x, y, c); }
  // las sierras (picos con su sombra), los bosques del centro de Europa y la arena de los desiertos
  for (const [a0, b0, a1, b1, n] of MONTES) for (let q = 0; q < n * 2; q++) { const x = Math.round(LX(lerp(a0, a1, hh(q, 1, a0 * 7)))), y = Math.round(LY(lerp(b0, b1, hh(q, 2, b0 * 7))));
    for (let s = 0; s < 4; s++) { R.pset(x - s, y + s, TINTA); R.pset(x + s, y + s, hex('#6a4a2a')); } R.pset(x, y, TINTA); R.pset(x + 1, y + 1, hex('#ecd8a8')); }
  for (let q = 0; q < 70; q++) { const lon = 2 + hh(q, 11) * 30, lat = 47 + hh(q, 12) * 8; if (esMar(lon, lat)) continue; const x = Math.round(LX(lon)), y = Math.round(LY(lat)); R.pset(x, y, hex('#4a5a2a')); R.pset(x + 1, y, hex('#4a5a2a')); R.pset(x, y - 1, hex('#6a7a3a')); R.pset(x, y + 1, TINTA); }
  for (let q = 0; q < 260; q++) { const lon = -12 + hh(q, 21) * 66, lat = 15 + hh(q, 22) * 15; if (esMar(lon, lat) || (lon > 36 && lon < 41 && lat < 15)) continue; R.pset(Math.round(LX(lon)), Math.round(LY(lat)), hex('#a07a48')); }
  // los ríos: el Nilo (con el Azul, que baja de Etiopía), el Danubio y el Rin
  const rio = (P) => { for (let i = 0; i < P.length - 1; i++) R.linea(Math.round(LX(P[i][0])), Math.round(LY(P[i][1])), Math.round(LX(P[i + 1][0])), Math.round(LY(P[i + 1][1])), hex('#5a6a6a')); };
  rio([[31.2, 30.6], [31, 28], [32.8, 25], [32.4, 22], [30.6, 19.4], [31.9, 18.5], [33.4, 16.6], [32.5, 15.6], [33.6, 13.6], [35.2, 11.8], [37.3, 11.6]]); rio([[32.5, 15.6], [32.3, 12], [31.4, 9.5]]);
  rio([[8.5, 48], [13, 48.5], [17, 48], [19, 47.6], [19, 45.5], [22.5, 44.6], [27, 43.8], [28.6, 45.3], [29.6, 45.2]]); rio([[7.6, 47.6], [8.2, 49.8], [7, 51], [4.4, 52]]);
  R.disco(Math.round(LX(37.3)), Math.round(LY(12)), 2, hex('#6a8a8a'));
  // la rosa de los vientos en el mar y el cartucho de las esquinas
  const rx = 150, ry = 86; for (let a = 0; a < 8; a++) { const g = a * Math.PI / 4, L = a % 2 ? 5 : 9; R.linea(rx, ry, Math.round(rx + Math.sin(g) * L), Math.round(ry - Math.cos(g) * L), a === 0 ? hex('#a82a20') : TINTA); }
  for (let a = 0; a < 40; a++) R.pset(Math.round(rx + Math.cos(a / 40 * 6.28) * 6), Math.round(ry + Math.sin(a / 40 * 6.28) * 6), TINTA); R.disco(rx, ry, 1, hex('#c8a040'));
  for (const [cx, cy, sx, sy] of [[MX0 + 7, MY0 + 7, 1, 1], [MX1 - 7, MY0 + 7, -1, 1], [MX0 + 7, MY1 - 7, 1, -1], [MX1 - 7, MY1 - 7, -1, -1]]) { R.linea(cx, cy, cx + sx * 10, cy, TINTA); R.linea(cx, cy, cx, cy + sy * 10, TINTA); R.disco(cx + sx * 3, cy + sy * 3, 1, hex('#a82a20')); }
  // en la mesa: el tintero con su pluma, un compás de puntas, un reloj de arena y un rollo atado
  R.rect(12, 92, 30, 108, K); R.rect(13, 93, 29, 107, hex('#2a2a3a')); R.rect(13, 93, 29, 95, hex('#5a5a7a')); R.linea(24, 92, 40, 66, hex('#e8e0d0')); R.linea(25, 92, 41, 67, hex('#a8a090')); for (let i = 0; i < 8; i++) R.pset(38 - i, 70 + i, hex('#ffffff'));
  R.linea(286, 40 + 60, 300, 70 + 60, hex('#c8a040')); R.linea(286, 40 + 60, 278, 72 + 60, hex('#c8a040')); R.disco(286, 99, 2, hex('#e8c860'));
  R.rect(284, 140, 306, 142, hex('#6a4428')); R.rect(284, 166, 306, 168, hex('#6a4428')); R.poligono([[287, 143], [303, 143], [295, 154]], hex('#d8c8a0')); R.poligono([[295, 154], [287, 165], [303, 165]], hex('#c8b080')); R.rect(285, 142, 285, 166, hex('#4a2e18')); R.rect(305, 142, 305, 166, hex('#4a2e18'));
  for (let i = 0; i < 30; i++) { R.pset(280 + i, 54 + Math.round(i * 0.2), hex('#d8c8a0')); R.pset(280 + i, 55 + Math.round(i * 0.2), hex('#b8a880')); R.pset(280 + i, 56 + Math.round(i * 0.2), hex('#8a7a58')); } R.rect(292, 54, 294, 58, hex('#a82a20'));
});
const CIUDADES = [[-0.1, 51.5], [2.35, 48.85], [6.1, 50.8], [12.5, 41.9], [12.3, 45.4], [29, 41], [-4, 39.9], [16.4, 48.2], [4.8, 45.8]];
const p6 = (t) => {
  R.copiar(F6());
  // el barquito que cruza el Mediterráneo, de Alejandría a Venecia, y el oleaje de la luz de la vela
  { const u = tramo(t, P6, P7 + 0.5), x = Math.round(lerp(LX(29.5), LX(19), u)), y = Math.round(lerp(LY(32.4), LY(38.5), u)) + Math.round(Math.sin(t * 3) * 0.6);
    R.rect(x - 3, y, x + 3, y + 1, hex('#4a2e16')); R.rect(x - 2, y + 2, x + 2, y + 2, hex('#4a2e16')); R.linea(x, y - 6, x, y - 1, hex('#4a2e16')); R.poligono([[x + 1, y - 6], [x + 5, y - 2], [x + 1, y - 2]], hex('#ece0c0')); }
  vela(22, 172, t, 14, 0.25);
  // las ciudades de Europa se encienden en «Europe»: saben que el libro existió, pero no lo tienen
  CIUDADES.forEach(([lon, lat], k) => { const x = Math.round(LX(lon)), y = Math.round(LY(lat)), on = tramo(t, europe - 0.2 + k * 0.08, europe + k * 0.08);
    R.disco(x, y, 1, hex('#4a2e16')); if (on > 0) { luz(x, y, 6, hex('#ffd890'), 0.5 * on + Math.sin(t * 7 + k) * 0.08); R.pset(x, y, hex('#fff0a0')); } });
  const q = tramo(t, knew - 0.15, knew + 0.2);
  if (q > 0) { const s = q < 1 ? 1 + Math.sin(q * 3.14) * 0.3 : 1, sc = 3, x = Math.round(LX(9) - 7), y = Math.round(LY(49.5) - 4 - (1 - ease(Math.min(1, q))) * 6);
    // la sombra punteada del libro que no está
    for (let i = 0; i < 26; i++) for (let j = 0; j < 20; j++) if ((i === 0 || i === 25 || j === 0 || j === 19) && (i + j) % 3 === 0) R.pset(x - 6 + i, y + 6 + j, hex('#4a2e16'));
    R.icono('?', x + Math.round((1 - s) * 7), y + 6, ORO[2], K, sc); }
  // Etiopía: el códice brilla allá abajo, entero
  { const x = Math.round(LX(38.2)), y = Math.round(LY(12.4)), a = 0.45 + 0.25 * Math.sin(t * 3) + 0.3 * tramo(t, existed - 0.3, existed + 0.3);
    luz(x, y, 22, hex('#ffe08a'), a); R.rect(x - 4, y - 3, x + 4, y + 3, K); R.rect(x - 3, y - 2, x + 3, y + 2, hex('#6a3a1e')); R.pset(x, y - 1, ORO[2]); R.pset(x - 1, y, ORO[2]); R.pset(x + 1, y, ORO[2]); R.pset(x, y + 1, ORO[2]); chispas(x, y, t, 4, 10, ORO[3], 21); }
  // el «1000» de los mil años
  const m = tramo(t, thousand - 0.15, thousand + 0.25); if (m > 0) { R.numero('1000', Math.round(LX(10)), Math.round(LY(21)) + Math.round((1 - ease(Math.min(1, m))) * 6), { tam: 16, centro: true }); }
  // Atom, luciérnaga, vuela de ciudad en ciudad buscando el libro
  const ruta = [[-1, 52.5], [2.3, 48.9], [6.1, 50.8], [12.3, 45.4], [12.5, 41.9], [22, 43], [29, 41], [16, 49], [9, 51]];
  const u = tramo(t, P6 + 0.2, P7 - 0.2) * (ruta.length - 1), i = Math.min(ruta.length - 2, Math.floor(u)), r = ease(u - i);
  const ax = LX(lerp(ruta[i][0], ruta[i + 1][0], r)) + 8, ay = Math.max(46, LY(lerp(ruta[i][1], ruta[i + 1][1], r)) + 4) + Math.sin(t * 4) * 2;
  T.AT.luciernaga(R, ax, ay, t, { brillo: 0.8 });
  motas(52, 22, 268, 172, t, 14, hex('#ffe8b0'), 6);
};

// ── 7 · la sala de piedra con la partitura incompleta (fondo local) ─────────────────────────────────────────────────
const VENT7 = (x, y) => { if (x < 24 || x > 68 || y > 112) return false; if (y >= 52) return true; const r = 44; return Math.hypot(x - 24, y - 52) <= r && Math.hypot(x - 68, y - 52) <= r && y >= 18; };
const NOTAS7 = [[222, 76], [229, 70], [236, 73], [243, 79], [249, 82]];
const PENT_Y = [64, 70, 76, 82, 88];
const F7 = () => capa('f7', () => {
  const lz = (x, y) => Math.max(0, 1 - Math.hypot(x - 290, y - 104) / 260);
  // el muro de sillares con su argamasa
  for (let y = 0; y < 150; y++) for (let x = 0; x < 320; x++) { const f = Math.floor(y / 12), o = (f % 2) * 13, b = Math.floor((x + o) / 26), j = y % 12 === 0 || (x + o) % 26 === 0;
    R.pset(x, y, j ? tono(pal('#1e1410', '#2e2018', '#3e2c20'), 0.6 + lz(x, y) * 2, x, y) : tono(pal('#3a2c24', '#4e3a2e', '#64493a', '#7c5c48', '#967058'), 0.5 + lz(x, y) * 3.2 + hh(b, f) * 0.9 - (y % 12 === 1 ? -0.5 : 0) + (hh(x >> 2, y >> 1, 4) > 0.9 ? -0.6 : 0), x, y)); }
  // la ventana gótica: el derrame de piedra, el cielo de noche y la ciudad dormida (lo que se mueve va en el plano)
  for (let y = 12; y < 120; y++) for (let x = 16; x < 78; x++) { if (VENT7(x, y)) { R.pset(x, y, tono(pal('#0c1028', '#141a3a', '#1c2650', '#283466'), 3 - (y - 18) / 32 + hh(x >> 2, y >> 2) * 0.3, x, y)); continue; }
    const cerca = [[-3, 0], [3, 0], [0, -3], [0, 3], [-5, 0], [5, 0], [0, -5]].some(([a, b]) => VENT7(x + a, y + b)); if (cerca) R.pset(x, y, tono(pal('#3a2c24', '#5a4434', '#7a5e48'), 1 + (x > 46 ? 0.8 : 0) + hh(x, y) * 0.4, x, y)); }
  for (const [sx, sy] of [[30, 30], [58, 26], [40, 44], [64, 50], [28, 60], [52, 36]]) if (VENT7(sx, sy)) R.pset(sx, sy, hex('#ffffff'));
  R.disco(56, 38, 4, hex('#f4f0d8')); R.disco(58, 37, 4, hex('#141a3a'));
  // los tejados y la torre de la iglesia, en silueta, con ventanas encendidas
  for (let x = 24; x <= 68; x++) { const h = 96 + Math.round(Math.abs(Math.sin(x * 0.35)) * 6) - (x > 34 && x < 40 ? 30 : 0); for (let y = h; y <= 112; y++) if (VENT7(x, y)) R.pset(x, y, x > 34 && x < 40 && y < 74 ? hex('#141420') : hex('#0a0a14')); }
  R.poligono([[34, 66], [37, 54], [40, 66]], hex('#0a0a14')); for (const [wx, wy] of [[30, 104], [50, 102], [62, 106], [37, 80]]) R.rect(wx, wy, wx + 1, wy + 1, hex('#ffc860'));
  R.rect(45, 18, 47, 112, hex('#5a4434')); R.rect(24, 74, 68, 75, hex('#5a4434')); R.rect(18, 112, 74, 116, hex('#8a6a52')); R.rect(18, 117, 74, 118, K);
  // el tablero con la hoja de pergamino y el pentagrama (solo las últimas notas)
  R.rect(90, 28, 272, 124, K); for (let y = 29; y < 124; y++) for (let x = 91; x < 272; x++) R.pset(x, y, tono(pal('#3a2012', '#5a3420', '#7a4a2c', '#986038'), 1.4 + Math.sin(x * 0.2 + y * 0.03) * 0.4 + lz(x, y) * 1.4, x, y));
  for (let y = 34; y < 118; y++) for (let x = 97; x < 266; x++) { const borde = x < 99 || x > 263 || y > 115; R.pset(x, y, tono(pal('#b89868', '#cdb284', '#e0c89c', '#eedab0'), 1.2 + lz(x, y) * 2.2 + hh(x >> 2, y >> 2, 8) * 0.5 - (borde ? 0.8 : 0) - (hh(x >> 3, y >> 3, 9) > 0.88 ? 0.5 : 0), x, y)); }
  for (const [nx, ny] of [[100, 37], [262, 37], [100, 114], [262, 114]]) { R.disco(nx, ny, 1, hex('#8a8a92')); R.pset(nx, ny - 1, hex('#e8e8f0')); }
  const TN = hex('#3a2418');
  for (const y of PENT_Y) for (let x = 110; x <= 256; x++) R.pset(x, y, hh(x, y) > 0.06 ? TN : hex('#7a5a3a'));
  for (const x of [146, 182, 218]) R.linea(x, 64, x, 88, TN); R.linea(254, 64, 254, 88, TN); R.rect(255, 64, 256, 88, TN);
  R.rect(104, 62, 106, 90, TN); R.rect(107, 66, 109, 72, TN); R.rect(107, 80, 109, 86, TN); R.pset(108, 76, TN);
  for (const [x, y] of NOTAS7) { R.rect(x - 1, y - 1, x + 2, y + 1, TN); R.pset(x - 2, y, TN); R.linea(x + 2, y, x + 2, y - 12, TN); }
  R.linea(224, 64, 251, 70, TN); for (let x = 110; x < 220; x += 3) R.pset(x, 100, hex('#a8885a'));
  // el pie del tablero, el suelo de losas y el laúd apoyado en el muro
  R.linea(112, 124, 104, 152, hex('#3a2012')); R.linea(113, 124, 105, 152, hex('#6a4428')); R.linea(250, 124, 258, 152, hex('#3a2012')); R.linea(251, 124, 259, 152, hex('#6a4428'));
  for (let y = 150; y < 180; y++) for (let x = 0; x < 320; x++) { const f = Math.floor((y - 150) / 10), w = 30 + f * 8, o = f * 11, j = (y - 150) % 10 === 0 || (x + o) % w === 0;
    R.pset(x, y, j ? hex('#1a120e') : tono(pal('#2a201a', '#3a2e26', '#4c3c30', '#5e4a3a'), 0.8 + lz(x, y) * 2.4 + hh(Math.floor((x + o) / w), f) * 0.8, x, y)); }
  R.linea(82, 92, 74, 146, hex('#5a3420')); R.linea(83, 92, 75, 146, hex('#8a5a30')); for (let j = -9; j <= 9; j++) for (let i = -7; i <= 7; i++) { const e = (i / 7) ** 2 + (j / 9) ** 2; if (e <= 1) R.pset(74 + i, 138 + j, e > 0.8 ? K : tono(pal('#6a3a18', '#8a5024', '#a86a34'), 1 + (i < 0 ? 0.8 : 0) - j / 12, 74 + i, 138 + j)); }
  R.disco(74, 136, 2, K); R.rect(70, 145, 78, 145, hex('#3a2012'));
  // el candelero alto de hierro junto al tablero
  R.rect(286, 108, 288, 152, hex('#2a2a30')); R.rect(282, 150, 292, 152, hex('#2a2a30')); R.rect(281, 106, 293, 108, hex('#3a3a42'));
});
// una nota musical que sube (x, y) con su alfa
const notita = (x, y, a, k) => { x = Math.round(x); y = Math.round(y); const c = mez(hex('#3a2418'), ORO[3], 0.6); R.disco(x, y, 1, c); R.pset(x + 1, y - 1, c); R.linea(x + 1, y, x + 1, y - 6, c); R.linea(x + 1, y - 6, x + 3 + (k % 2), y - 4, c); if (a > 0.5) tine(x, y - 1, hex('#ffffff'), 0.5); };
const p7 = (t) => {
  R.copiar(F7());
  // las nubes que pasan por la ventana y las estrellas que titilan (recortadas al hueco)
  for (let k = 0; k < 3; k++) { const cx = ((t * (2 + k) + k * 30) % 80) + 4, cy = 34 + k * 14; for (let i = -9; i <= 9; i++) for (let j = -2; j <= 2; j++) { const x = Math.round(cx + i), y = cy + j; if (VENT7(x, y) && (i * i) / 81 + (j * j) / 5 < 1 && y < 92) R.pset(x, y, j < 0 ? hex('#3a4670') : hex('#2a3460')); } }
  for (let k = 0; k < 6; k++) { const x = 26 + Math.round(hh(k, 1, 7) * 40), y = 22 + Math.round(hh(k, 2, 7) * 50); if (VENT7(x, y) && Math.sin(t * 3 + k * 2) > 0.3) R.pset(x, y, hex('#e8ecff')); }
  vela(287, 106, t, 12, 0.4); polilla(287, 86, t, 12);
  // las últimas notas se encienden una a una cuando Atom las canta («the last line»)
  NOTAS7.forEach(([x, y], k) => { const on = tramo(t, last + k * 0.16, last + k * 0.16 + 0.3) - tramo(t, never + 0.3, never + 0.8) * 0.6; if (on > 0) { luz(x, y, 8, ORO[3], 0.6 * on); R.rect(x - 1, y - 1, x + 2, y + 1, ORO[1]); } });
  // los compases vacíos: notas fantasma punteadas que parpadean («never got to hear in full»)
  const fant = tramo(t, never - 0.1, never + 0.5);
  if (fant > 0) for (let k = 0; k < 12; k++) { const x = 118 + k * 8 + (k > 3 ? 4 : 0) + (k > 7 ? 4 : 0), y = PENT_Y[Math.floor(hh(k, 3, 2) * 5)] - 3 + Math.round(hh(k, 4, 2) * 3); if (Math.sin(t * 6 + k) > -0.2) for (const [i, j] of [[-1, 0], [2, 0], [0, -1], [1, 1]]) R.pset(x + i, y + j, mez(hex('#3a2418'), hex('#e0c89c'), 0.4)); }
  const q = tramo(t, never + 0.15, never + 0.5); if (q > 0) R.icono('?', 156, 40 + Math.round((1 - ease(Math.min(1, q))) * 6), hex('#b02424'), K, 3);
  if (t > full - 0.1 && Math.floor(t * 4) % 2 === 0) for (let x = 112; x < 216; x += 2) { R.pset(x, 61, hex('#b02424')); R.pset(x, 91, hex('#b02424')); }
  // las notas que salen de Atom cuando canta
  for (let k = 0; k < 6; k++) { const u = tramo(t, last + k * 0.25, last + k * 0.25 + 1.8); if (u <= 0 || u >= 1 || t > never + 0.4) continue; notita(186 + Math.sin(u * 6 + k) * 8 + k * 3, 118 - u * 40, 1 - u, k); }
  // el ratón que cruza el suelo
  { const u = tramo(t, last + 1, never + 1.2); if (u > 0 && u < 1) { const x = Math.round(lerp(330, -10, u)), y = 170, p = Math.floor(t * 12) % 2; R.rect(x, y - 3, x + 6, y, hex('#6a6060')); R.rect(x - 1, y - 2, x, y - 1, hex('#6a6060')); R.pset(x - 1, y - 3, K); R.pset(x + 1, y - 4, hex('#c8a0a0')); R.linea(x + 7, y - 1, x + 12, y - 3 + p, hex('#8a7070')); R.pset(x + 1 + p * 3, y + 1, K); R.pset(x + 4 - p * 2, y + 1, K); } }
  const canta = t > last - 0.3 && t < never;
  T.AT.atom(R, 188, 176, t, { s: 2, dir: -1, pose: t < last - 0.3 ? 'senala' : canta ? 'brazos' : 'piensa', cara: canta ? 'sonrisa' : t > never ? 'triste' : 'normal', habla: voz(t) });
};

// ── 8 · GOLPE: el patio de Gondar, 1770: llega Bruce ─────────────────────────────────────────────────────────────────
const cofre = (x, y) => { x = Math.round(x); y = Math.round(y); R.rect(x - 6, y - 5, x + 6, y + 3, K); R.rect(x - 5, y - 4, x + 5, y + 2, hex('#7a4a22')); R.rect(x - 5, y - 4, x + 5, y - 3, hex('#a8683a')); R.rect(x - 2, y - 4, x - 2, y + 2, hex('#c8a040')); R.rect(x + 2, y - 4, x + 2, y + 2, hex('#c8a040')); R.pset(x, y - 1, hex('#e8c860')); };
const p8 = (t) => {
  const o = {}; T.gondar(R, t, o);
  const v = T1(t, P8, P8 + 2.6), bx = Math.round(lerp(-18, 104, v));
  const pv = T1(t, P8 + 0.4, P8 + 3.2), px = Math.round(lerp(-40, 76, pv));
  const m = R.actor(T.EN.aldeanoEN, px, 150, t, { dir: 1, anda: pv > 0 && pv < 1, sostiene: true }); cofre(m.mano[0], m.mano[1] + 1);
  R.actor(T.EN.bruceEN, bx, 150, t, { dir: t > y1770 + 0.6 ? 1 : 1, anda: v > 0 && v < 1, dedo: t > scotsman - 0.1 && t < y1770 + 0.2, sonrisa: t > scotsman, habla: t > y1770 + 0.4 && Math.sin(t * 8) > 0 });
  const cv = T1(t, scotsman - 0.4, y1770 + 0.3), cx = Math.round(lerp(176, 128, cv));
  R.actor(T.EN.cortesanoEN, cx, 150, t, { dir: -1, anda: cv > 0 && cv < 1, sonrisa: cv >= 1, dedo: t > y1770 + 0.5 && t < y1770 + 1.4 });
  T.gondarDelante(R, t, o);
};

// ── 9 · el cuaderno de Bruce: pasan los meses en Gondar (inserto) ───────────────────────────────────────────────────
const F9 = () => capa('f9', () => {
  madera(0, 0, 319, 179, pal('#3a2012', '#5a3420', '#7a4a2c', '#986038', '#b07848'), 13, 16);
  // el cuaderno abierto, con su sombra, el lomo y las hojas
  for (let y = 40; y < 160; y++) for (let x = 60; x < 262; x++) if (x > 64 && y > 44) tine(x + 4, y + 4, K, 0.35);
  R.rect(58, 32, 258, 154, hex('#3a2a1a'));
  for (let y = 34; y < 152; y++) for (let x = 60; x < 256; x++) { const dm = Math.abs(x - 158); R.pset(x, y, dm < 2 ? hex('#a89878') : tono(pal('#c8b890', '#dccca4', '#ece0bc', '#f6ecd0'), 1.4 + Math.min(1, dm / 14) * 1.4 + hh(x >> 2, y >> 2) * 0.4 - (y > 148 ? 1 : 0), x, y)); }
  // el castillo de Fasilides dibujado a tinta sepia, con sus colinas
  const S = hex('#5a3a20'), SL = hex('#9a7a50');
  R.linea(74, 128, 150, 128, S); for (let x = 74; x <= 150; x++) R.pset(x, 128 - Math.round(Math.abs(Math.sin(x * 0.09)) * 6) - 6, SL);
  R.rect(88, 92, 136, 92, S); R.linea(88, 92, 88, 127, S); R.linea(136, 92, 136, 127, S);
  for (const cx of [86, 138]) { R.linea(cx - 5, 100, cx - 5, 127, S); R.linea(cx + 5, 100, cx + 5, 127, S); for (let a = 0; a < 16; a++) R.pset(Math.round(cx + Math.cos(Math.PI + a / 15 * Math.PI) * 5), Math.round(100 + Math.sin(Math.PI + a / 15 * Math.PI) * 5), S); }
  R.linea(108, 70, 108, 92, S); R.linea(122, 70, 122, 92, S); R.linea(108, 70, 122, 70, S); for (let a = 0; a < 12; a++) R.pset(Math.round(115 + Math.cos(Math.PI + a / 11 * Math.PI) * 7), Math.round(70 + Math.sin(Math.PI + a / 11 * Math.PI) * 6), S);
  for (let x = 108; x <= 122; x += 3) R.pset(x, 68, S); R.rect(112, 116, 118, 127, S); for (const [wx, wy] of [[96, 102], [104, 102], [126, 102], [112, 78], [118, 78]]) R.rect(wx, wy, wx + 1, wy + 3, S);
  for (let y = 95; y < 127; y += 3) for (let x = 90; x < 135; x += 5) if (hh(x, y) > 0.6) R.pset(x, y, SL);
  // renglones de notas arriba a la derecha y una brújula dibujada
  for (let r = 0; r < 5; r++) for (let i = 0; i < 70 - (r % 2) * 18; i++) if (hh(i, r, 33) > 0.2) R.pset(170 + i, 44 + r * 5, hex('#6a4a30'));
  // en la mesa: el tricornio (desde arriba), el tintero de latón, la caja de arena, un reloj de bolsillo y táleros
  R.poligono([[6, 124], [52, 130], [30, 168]], K); R.poligono([[8, 126], [49, 131], [30, 165]], hex('#24202a')); R.poligono([[18, 134], [40, 137], [30, 154]], hex('#34303c')); for (const [a, b] of [[8, 126], [49, 131], [30, 165]]) R.disco(a, b, 2, hex('#c8a040'));
  R.disco(286, 132, 11, K); R.disco(286, 132, 10, hex('#a8843a')); R.disco(285, 131, 7, hex('#2a2a3a')); R.disco(283, 129, 2, hex('#6a6a8a'));
  R.rect(270, 60, 290, 84, K); R.rect(271, 61, 289, 83, hex('#8a6a3a')); R.rect(273, 63, 287, 81, hex('#d8c8a0')); for (let i = 0; i < 16; i++) R.pset(274 + Math.round(hh(i, 1) * 12), 64 + Math.round(hh(i, 2) * 16), hex('#b8a880'));
  for (const [cx, cy] of [[22, 46], [34, 54], [18, 60], [40, 40]]) { R.disco(cx, cy, 5, K); R.disco(cx, cy, 4, hex('#b8b8c0')); R.disco(cx - 1, cy - 1, 2, hex('#e8e8f0')); R.pset(cx + 1, cy + 1, hex('#7a7a88')); }
  R.disco(30, 98, 13, K); R.disco(30, 98, 12, hex('#c8a040')); R.disco(30, 98, 10, hex('#f0ead8')); for (let a = 0; a < 12; a++) R.pset(Math.round(30 + Math.cos(a * 0.524) * 8), Math.round(98 + Math.sin(a * 0.524) * 8), K); R.rect(28, 82, 32, 86, hex('#c8a040'));
});
const PALOTE = (i) => { const g = Math.floor(i / 5), k = i % 5, x0 = 180 + (g % 3) * 24, y0 = 100 + Math.floor(g / 3) * 24; return k < 4 ? [x0 + k * 4, y0, x0 + k * 4, y0 + 14] : [x0 - 2, y0 + 12, x0 + 15, y0 + 2]; };
const p9 = (t) => {
  R.copiar(F9());
  // la luz de la ventana cruza la mesa una y otra vez: los días pasan deprisa
  const fase = (Math.max(0, t - P9 - 0.7) * 0.9) % 1, dia = fase < 0.72, u = fase / 0.72;
  if (dia && t > P9 + 0.7) { const x0 = Math.round(lerp(-120, 330, u)); for (let y = 0; y < 180; y++) for (let x = x0; x < x0 + 110; x++) { const xx = x + Math.round(y * 0.5); if (xx < 0 || xx > 319) continue; const cr = (x - x0) % 55 < 4 || y % 90 < 4; if (!cr) tine(xx, y, hex('#fff0c0'), 0.28); } }
  else velo(hex('#101836'), 0.35 * Math.sin((fase - 0.72) / 0.28 * Math.PI));
  // el reloj de bolsillo: las agujas vuelan
  { const g = t * 6; R.linea(30, 98, Math.round(30 + Math.cos(g) * 7), Math.round(98 + Math.sin(g) * 7), K); R.linea(30, 98, Math.round(30 + Math.cos(g / 12) * 5), Math.round(98 + Math.sin(g / 12) * 5), hex('#a82a20')); }
  // los palotes de los meses
  const n = Math.floor(tramo(t, months - 0.1, P10 - 0.4) * 20), pr_ = (tramo(t, months - 0.1, P10 - 0.4) * 20) % 1;
  for (let i = 0; i < n; i++) { const [a, b, c, d] = PALOTE(i); R.linea(a, b, c, d, hex('#4a2e1a')); }
  let nib = [236, 146];
  if (n < 20 && t > months - 0.1) { const [a, b, c, d] = PALOTE(n); nib = [Math.round(lerp(a, c, pr_)), Math.round(lerp(b, d, pr_))]; R.linea(a, b, nib[0], nib[1], hex('#4a2e1a')); }
  else if (t <= months - 0.1) nib = [lerp(236, 182, T1(t, P9, months - 0.1)), lerp(146, 102, T1(t, P9, months - 0.1))].map(Math.round);
  // la corona sobre el castillo dibujado («the capital of the emperor»)
  const co = tramo(t, capital - 0.1, capital + 0.3); if (co > 0) { const y = 50 - Math.round((1 - ease(Math.min(1, co))) * 5); luz(115, y + 4, 18, ORO[3], 0.4); R.icono('corona', 108, y, ORO[2], hex('#5a3a20'), 3); if (co < 1) chispas(115, y + 4, t, 6, 14, ORO[3], 9); }
  // la pluma en la mano de Bruce (el brazo canónico entra desde abajo a la derecha)
  const [nx, ny] = nib, hx = nx + 11, hy = ny - 4;
  R.linea(nx, ny, nx + 20, ny - 26, hex('#e8e0d0')); R.linea(nx + 1, ny, nx + 21, ny - 26, hex('#b0a898')); for (let i = 8; i < 26; i++) { R.pset(nx + Math.round(i * 0.77) + 2, ny - i, hex('#ffffff')); R.pset(nx + Math.round(i * 0.77) - 1, ny - i + 1, hex('#d8d0c0')); } R.pset(nx, ny, K);
  T.brazo(R, hx + 46, 194, hx, hy, VERDE, -1, { codo: [hx + 34, hy + 30] });
};

// ── 10 · la alfombra bajo el toldo: compra libros, paga a los escribas, copian (inserto) ─────────────────────────────
const F10 = () => capa('f10', () => {
  // más allá del toldo, el patio al sol: cielo, colinas y el muro de basalto del castillo
  for (let y = 30; y < 100; y++) for (let x = 0; x < 320; x++) { let c;
    if (y < 50) c = tono(pal('#6c98d2', '#92b4de', '#b8cade'), 2 - (y - 30) / 12, x, y);
    else if (y < 62 - Math.round(Math.sin(x * 0.05) * 4)) c = tono(pal('#8286ac', '#9a9cc0', '#b4b4cc'), 1.4 + hh(x >> 3, y >> 2) * 0.5, x, y);
    else { const f = Math.floor((y - 62) / 7), j = (y - 62) % 7 === 0 || (x + (f % 2) * 9) % 18 === 0; c = j ? hex('#bca88a') : tono(pal('#4c3c3c', '#6a5450', '#866a5e', '#a4826c'), 1.6 + hh((x + (f % 2) * 9) >> 4, f) * 1 + (x < 160 ? 0.4 : 0), x, y); }
    R.pset(x, y, c); }
  for (const wx of [60, 150, 240]) { R.rect(wx, 70, wx + 10, 86, hex('#1e1618')); for (let a = 0; a < 8; a++) R.pset(wx + 5 + Math.round(Math.cos(Math.PI + a / 7 * Math.PI) * 5), 70 + Math.round(Math.sin(Math.PI + a / 7 * Math.PI) * 4), hex('#1e1618')); }
  for (let x = 0; x < 320; x++) for (let y = 94; y < 100; y++) R.pset(x, y, tono(pal('#a8784a', '#b48a5a', '#c8a070'), 1.2 + hh(x >> 1, y) * 0.8, x, y));
  // la tela del toldo por debajo, a franjas (y 0–30)
  for (let y = 0; y < 30; y++) for (let x = 0; x < 320; x++) { const b = Math.floor((x + y * 0.6) / 22) % 4; R.pset(x, y, tono([[hex('#3a1014'), hex('#4a161c'), hex('#5e1e24')], [hex('#5a5448'), hex('#6a6456'), hex('#7a7464')], [hex('#141c34'), hex('#1c2644'), hex('#243054')], [hex('#5a5448'), hex('#6a6456'), hex('#7a7464')]][b], 0.3 + (y / 30) * 1.4 + hh(x >> 2, y >> 2) * 0.3 + (y % 6 === 0 ? -0.6 : 0), x, y)); }
  // la alfombra roja con sus rombos, en perspectiva (y 100–180)
  for (let y = 100; y < 180; y++) for (let x = 0; x < 320; x++) { const p = (y - 100) / 80, u = (x - 160) / (0.55 + p * 0.45), v = (y - 100) / 6 + p * 4, bo = Math.abs(u) > 148 || y < 104;
    const rom = (Math.abs(((u / 14) % 2 + 2) % 2 - 1) + Math.abs(((v / 2.4) % 2 + 2) % 2 - 1)) < 0.5;
    R.pset(x, y, bo ? tono(pal('#1a2440', '#2a3a5a', '#d8c8a0'), 1 + ((x + y) % 4 === 0 ? 1 : 0), x, y) : rom ? tono(pal('#c8a040', '#e8c860'), 0.6 + hh(x, y) * 0.8, x, y) : tono(pal('#4a0e14', '#6a1a22', '#8a2430', '#a8343c'), 1.2 + p * 1.6 + hh(x >> 1, y >> 1) * 0.6, x, y)); }
  // los cuernos de tinta, los cálamos, una calabaza y la cuenca de latón
  for (const [x, c] of [[236, '#1c1418'], [246, '#b02a24']]) { R.poligono([[x - 4, 150], [x + 4, 150], [x + 1, 166], [x - 1, 166]], hex('#e8dcc0')); R.poligono([[x - 3, 150], [x + 3, 150], [x, 162]], hex('#c8b898')); R.rect(x - 3, 149, x + 3, 150, hex(c)); }
  for (let k = 0; k < 4; k++) R.linea(98 + k * 3, 172, 116 + k * 3, 154, hex('#c8a868'));
  R.disco(18, 128, 7, K); R.disco(18, 128, 6, hex('#c88a40')); R.disco(16, 126, 2, hex('#e8b870')); R.rect(17, 119, 19, 121, hex('#6a4428'));
  for (let j = -6; j <= 6; j++) for (let i = -16; i <= 16; i++) { const e = (i / 16) ** 2 + (j / 6) ** 2; if (e <= 1) R.pset(292 + i, 150 + j, e > 0.82 ? K : j < -2 ? hex('#3a2a12') : tono(pal('#7a5a1a', '#a8843a', '#d8b050', '#f0d070'), 1.2 + (i < 0 ? 1 : 0) - j / 6, 292 + i, 150 + j)); }
  for (let i = -16; i <= 16; i++) R.pset(292 + i, 144 + Math.round(Math.abs(i) * 0.05), hex('#f0d070'));
});
const pila = (n) => { for (let k = 0; k < n; k++) { const y = 150 - k * 9, x = 20 + Math.round(hh(k, 1, 5) * 6), c = pal('#6a3a1e', '#4a2812', '#7a4a2a', '#5a2a18', '#3a2414')[k % 5];
  R.rect(x, y - 8, x + 44, y, K); R.rect(x + 1, y - 7, x + 43, y - 1, c); R.rect(x + 1, y - 7, x + 43, y - 7, mez(c, hex('#ffffff'), 0.25)); R.rect(x + 40, y - 6, x + 42, y - 2, hex('#ece0c0')); R.rect(x + 20, y - 8, x + 22, y, hex('#3a2012')); } };
const p10 = (t) => {
  R.copiar(F10());
  // el fleco del toldo que se mece y la gente que pasa por el patio
  for (let x = 0; x < 320; x += 4) { const d = Math.round(Math.sin(t * 2 + x * 0.1) * 1.5); R.poligono([[x, 30], [x + 4, 30], [x + 2 + d, 35]], (x / 4) % 2 ? hex('#8a2430') : hex('#d8d0bc')); }
  { const u = ((t - P10) / 9) % 1; R.actor(T.EN.cortesanoEN, Math.round(lerp(330, -20, u)), 96, t, { dir: -1, anda: true }); }
  { const u = ((t - P10) / 7 + 0.4) % 1; R.actor(T.EN.escribaEtEN, Math.round(lerp(-20, 330, u)), 97, t, { dir: 1, anda: true }); }
  // la pila de libros que compra Bruce: uno más en «books he buys»
  const puesto = t > books + 0.25; pila(puesto ? 6 : 5);
  const lv = T1(t, P10 + 0.3, books + 0.25), lw = T1(t, books + 0.4, buys + 0.5);
  if (t < buys + 0.5) { const wx = Math.round(lerp(-10, 44, lv) - lw * 60), wy = Math.round(lerp(60, 96, lv) - lw * 30);
    if (!puesto) { R.rect(wx - 14, wy + 2, wx + 30, wy + 10, K); R.rect(wx - 13, wy + 3, wx + 29, wy + 9, hex('#6a2a1a')); R.rect(wx - 13, wy + 3, wx + 29, wy + 3, hex('#9a5a3a')); }
    T.brazo(R, wx - 40, wy - 30, wx, wy + 4, VERDE, 1, { codo: [wx - 20, wy - 2] }); }
  // las monedas: la mano de Bruce paga a los escribas («pays»)
  const mv = T1(t, pays - 1.0, pays - 0.1), mw = T1(t, pays + 0.4, pays + 1.2);
  if (mv > 0 && mw < 1) { const hx = Math.round(lerp(340, 300, mv) + mw * 50), hy = Math.round(lerp(70, 100, mv) - mw * 30); T.brazo(R, hx + 40, hy - 34, hx, hy, VERDE, -1, { codo: [hx + 26, hy - 6] }); }
  for (let k = 0; k < 3; k++) { const u = tramo(t, pays + k * 0.12, pays + k * 0.12 + 0.35); if (u <= 0) continue; const x = Math.round(lerp(290, 286 + k * 5, u)), y = Math.round(lerp(104, 148 - (k % 2), u * u));
    R.disco(x, y, 2, K); R.disco(x, y, 1, hex('#e8e8f0')); if (u >= 1 && Math.sin(t * 8 + k) > 0.6) R.pset(x - 1, y - 2, hex('#ffffff')); }
  // el códice que copia el escriba: los renglones avanzan, y su mano con el cálamo
  T.d_codice(R, 196, 162, { escala: 2, abierto: 1, t, semilla: 3 });
  const prog = tramo(t, P10, P11 - 0.2) * 9, moja = t > buys + 0.3 && t < pays - 0.4;
  for (let r = 0; r < 9; r++) { const n = r < Math.floor(prog) ? 28 : r === Math.floor(prog) ? Math.round((prog % 1) * 28) : 0; for (let i = 0; i < n; i++) if (hh(i, r, 51) > 0.25) R.pset(198 + i, 124 + r * 4, r === 0 || r === 5 ? hex('#b02a24') : hex('#2a1e18')); }
  const r = Math.min(8, Math.floor(prog)), nx = moja ? 236 : 198 + Math.round((prog % 1) * 28), ny = moja ? 146 + Math.round(Math.sin(t * 8)) : 124 + r * 4;
  R.linea(nx, ny, nx + 16, ny + 16, hex('#c8a868')); R.linea(nx + 1, ny, nx + 17, ny + 16, hex('#8a6a3a'));
  T.brazo(R, nx + 50, 198, nx + 14, ny + 8, SHAMMA, -1, { codo: [nx + 44, ny + 36] });
};

// ── 11 · la sala del castillo: el códice llega a sus manos (brilla) y el pentagrama se llena ────────────────────────
const p11 = (t) => {
  const br_ = T1(t, hands - 0.1, hands + 0.8), o = { camara: 'sala', brilla: br_ };
  T.gondar(R, t, o);
  // el pentagrama de luz sobre el atril: las últimas notas ya estaban; en «complete song» se llena
  const pe = T1(t, P12 - 2.4, P12 - 2.0);
  if (pe > 0) { const x0 = 110, x1 = Math.round(lerp(110, 250, pe)); for (let y = 46; y <= 82; y++) for (let x = x0 - 4; x <= x1 + 4; x++) tine(x, y, hex('#2a1a10'), 0.55 * pe); for (let k = 0; k < 5; k++) for (let x = x0; x <= x1; x++) { R.pset(x, 54 + k * 5, ORO[2]); tine(x, 53 + k * 5, ORO[3], 0.4); }
    const notas = 16; for (let k = 0; k < notas; k++) { const x = 116 + k * 8 + (k > 7 ? 4 : 0), y = 54 + Math.round(hh(k, 2, 4) * 20), on = k >= 12 ? pe : tramo(t, complete - 0.2 + k * 0.06, complete + k * 0.06);
      if (on <= 0) continue; R.rect(x - 2, y - 1, x + 1, y + 1, hex('#fff0a0')); R.pset(x - 1, y, hex('#ffffff')); R.linea(x + 1, y, x + 1, y - 9, hex('#fff0a0')); if (on < 1) luz(x, y, 8, hex('#ffffff'), 0.8); } }
  const v = T1(t, P11, finally_ + 0.2), bx = Math.round(lerp(252, 196, v)), toca = t > reaches - 0.1;
  R.actor(T.EN.cortesanoEN, 110, 150, t, { dir: 1, dedo: t > P11 + 0.6 && t < reaches, sonrisa: t > hands + 0.5, sorpresa: t > hands && t < hands + 0.5 });
  R.actor(T.EN.bruceEN, bx, 150, t, { dir: -1, anda: v > 0 && v < 1, sostiene: toca ? [184, 124] : undefined, sorpresa: t > hands && t < complete - 0.3, sonrisa: t > complete - 0.3 });
  T.gondarDelante(R, t, o);
};

// ── 12 · de noche, junto a la ventana: lo sostiene como una carta querida (inserto) ─────────────────────────────────
const VENT12 = (x, y) => { if (x < 172 || x > 258 || y > 110) return false; return y >= 56 || Math.hypot(x - 215, y - 56) <= 43; };
const F12 = () => capa('f12', () => {
  const lz = (x, y) => Math.max(0, 1 - Math.hypot(x - 236, y - 140) / 250);
  // el muro encalado y gastado, con la piedra que asoma
  for (let y = 0; y < 128; y++) for (let x = 0; x < 320; x++) { const pi = hh(x >> 3, y >> 2, 3) > 0.86; R.pset(x, y, tono(pi ? pal('#2a2224', '#3e3236', '#524448', '#665658') : pal('#4a4038', '#625448', '#7c6a58', '#988068', '#b09878'), 0.5 + lz(x, y) * 3.6 + hh(x >> 1, y >> 1) * 0.5, x, y)); }
  // la ventana en arco: noche de Gondar (cielo, luna, el castillo en silueta, colinas con chozas)
  for (let y = 8; y < 118; y++) for (let x = 162; x < 270; x++) { if (VENT12(x, y)) { R.pset(x, y, tono(pal('#0a0e24', '#121a3a', '#1c2852', '#28386a'), 3.2 - (y - 14) / 30 + hh(x >> 2, y >> 2) * 0.3, x, y)); continue; }
    const cerca = [[-5, 0], [5, 0], [0, -5]].some(([a, b]) => VENT12(x + a, y + b)); if (cerca) R.pset(x, y, tono(pal('#3a3030', '#5a4a42', '#7a6858'), 1 + (x < 215 ? 0.9 : 0) + hh(x, y) * 0.4, x, y)); }
  R.disco(240, 36, 5, hex('#f4f0d8')); R.disco(243, 34, 5, hex('#121a3a'));
  for (let x = 172; x <= 258; x++) { const h = 96 - Math.round(Math.abs(Math.sin(x * 0.06)) * 8); for (let y = h; y <= 110; y++) if (VENT12(x, y)) R.pset(x, y, hex('#0c0c18')); }
  const sil = hex('#0a0a14'); R.rect(186, 70, 226, 98, sil); R.rect(196, 52, 210, 70, sil); for (const cx of [186, 226]) { R.rect(cx - 4, 64, cx + 4, 98, sil); R.disco(cx, 63, 4, sil); } R.disco(203, 50, 5, sil);
  for (const [wx, wy] of [[200, 60], [214, 80], [192, 84]]) R.rect(wx, wy, wx + 1, wy + 2, hex('#ffc860'));
  for (const [hx, hy] of [[240, 100], [252, 98]]) { R.poligono([[hx - 5, hy], [hx, hy - 6], [hx + 5, hy]], sil); R.rect(hx - 4, hy, hx + 4, hy + 5, sil); R.pset(hx, hy + 3, hex('#ff9030')); }
  // las contraventanas de madera abiertas y el alféizar
  for (const x0 of [154, 262]) for (let y = 28; y < 112; y++) for (let x = x0; x < x0 + 9; x++) R.pset(x, y, (x - x0) % 3 === 0 ? hex('#2a1a10') : tono(pal('#3a2414', '#5a3820', '#7a4e2c'), 1 + lz(x, y) * 1.6, x, y));
  R.rect(164, 110, 266, 116, hex('#8a7060')); R.rect(164, 110, 266, 110, hex('#c0a890')); R.rect(164, 117, 266, 118, K);
  // la bolsa de cuero de los manuscritos colgada del muro y una cruz de madera
  R.linea(34, 26, 24, 40, hex('#3a2414')); R.linea(34, 26, 44, 40, hex('#3a2414')); R.rect(18, 40, 50, 84, K); for (let y = 41; y < 84; y++) for (let x = 19; x < 50; x++) R.pset(x, y, tono(pal('#4a2812', '#6a3a1e', '#8a5230'), 1 + (x < 30 ? 0.8 : 0) + hh(x >> 1, y >> 1) * 0.6, x, y)); R.rect(19, 50, 49, 51, hex('#3a2012')); R.rect(31, 41, 37, 84, hex('#5a2a1a'));
  R.rect(92, 30, 96, 62, hex('#4a2c18')); R.rect(84, 38, 104, 42, hex('#4a2c18'));
  // una hornacina con un cántaro y dos rollos, y una lámpara de aceite colgada de su cadena
  R.rect(58, 76, 126, 112, K); for (let y = 77; y < 112; y++) for (let x = 59; x < 126; x++) R.pset(x, y, tono(pal('#1c1410', '#2a201a', '#3a2c22'), 0.6 + (x - 59) / 50 + hh(x >> 2, y >> 2) * 0.3, x, y)); R.rect(56, 112, 128, 115, hex('#8a7060')); R.rect(56, 112, 128, 112, hex('#b8a08a'));
  R.poligono([[66, 111], [82, 111], [80, 94], [68, 94]], hex('#8a4a22')); R.rect(70, 89, 78, 94, hex('#a85a2a')); R.rect(68, 88, 80, 89, hex('#c87a3a')); R.rect(68, 100, 80, 101, hex('#5a2a12'));
  for (const [rx, c] of [[92, '#d8c8a0'], [106, '#c8b080']]) { R.rect(rx, 100, rx + 12, 110, K); R.rect(rx + 1, 101, rx + 11, 109, hex(c)); R.disco(rx, 105, 4, hex('#6a4428')); R.disco(rx, 105, 2, hex(c)); }
  R.linea(140, 0, 140, 40, hex('#3a3a3a')); R.poligono([[132, 44], [148, 44], [144, 40], [136, 40]], hex('#a8843a')); R.rect(134, 44, 146, 46, hex('#6a5a22'));
  // la mesa
  madera(0, 128, 319, 179, pal('#1c0e06', '#3a2012', '#5a3420', '#7a4a2c', '#986038'), 17, 10, (x, y) => lz(x, y) * 1.4 - 0.2);
  R.rect(0, 128, 319, 128, hex('#a87040'));
  // el tricornio de Bruce y su cuaderno cerrado con la pluma
  R.poligono([[268, 160], [292, 142], [316, 160]], K); R.poligono([[271, 159], [292, 144], [313, 159]], hex('#24202a')); R.rect(268, 158, 316, 162, K); R.rect(270, 159, 314, 160, hex('#c8a040'));
  R.rect(196, 156, 246, 172, K); R.rect(197, 157, 245, 171, hex('#4a3a2a')); R.rect(197, 157, 245, 158, hex('#7a6a50')); R.linea(204, 154, 238, 140, hex('#e8e0d0')); R.linea(205, 154, 239, 141, hex('#a8a090'));
});
const p12 = (t) => {
  R.copiar(F12());
  for (let k = 0; k < 2; k++) { const cx = 160 + ((t * (3 + k * 2) + k * 50) % 120), cy = 30 + k * 18; for (let i = -12; i <= 12; i++) for (let j = -2; j <= 2; j++) { const x = Math.round(cx + i), y = cy + j; if (VENT12(x, y) && (i * i) / 144 + (j * j) / 5 < 1) R.pset(x, y, j < 0 ? hex('#3a4670') : hex('#2a3460')); } }
  for (let k = 0; k < 8; k++) { const x = 176 + Math.round(hh(k, 1, 12) * 78), y = 16 + Math.round(hh(k, 2, 12) * 56); if (VENT12(x, y) && Math.sin(t * 3 + k * 2) > 0.2) R.pset(x, y, hex('#e8ecff')); }
  vela(258, 150, t, 14, 0.38); polilla(258, 124, t, 13);
  // el códice en las manos: lo levanta en «holds», lo acaricia en «letter», late su luz en «dead»
  const sube = T1(t, holds - 0.3, holds + 0.5), cx = 150, by = Math.round(176 - sube * 8 + Math.sin(t * 1.6) * 1), roza = t > letter2 - 0.2 && t < dead ? Math.round(Math.sin((t - letter2) * 5) * 3) : 0;
  const late = T1(t, dead - 0.2, dead + 0.6) * (0.6 + 0.25 * Math.sin(t * 4));
  T.d_codice(R, cx, by, { escala: 3, abierto: 0, brillo: 0.1 + late, t });
  T.brazo(R, 96, 196, cx - 30, by - 28, VERDE, 1, { codo: [cx - 52, by - 4] });
  T.brazo(R, 206, 196, cx + 32 + roza, by - 30, VERDE, -1, { codo: [cx + 54, by - 4] });
};

// ── 13 · Massawa, 1773: Bruce sube al barco con sus baúles y zarpa ──────────────────────────────────────────────────
const p13 = (t) => {
  const o = { encuadre: 'puerto', zarpa: T1(t, y1773, P14 + 0.6) }; T.gondar(R, t, o);
  // Bruce y los dos porteadores con los baúles: por el muelle y por la plancha hasta el barco
  const sube = (x0, t0, t1, t2) => { const a = T1(t, t0, t1), b = tramo(t, t1, t2); if (b >= 1) return null; return b > 0 ? [Math.round(lerp(178, 200, b)), Math.round(lerp(150, 124, b))] : [Math.round(lerp(x0, 178, a)), 150, a > 0 && a < 1]; };
  const B = sube(40, P13, carried + 0.1, carried + 0.9), A1 = sube(-10, P13 + 0.3, carried + 0.7, y1773 - 0.1), A2 = sube(-40, P13 + 0.6, y1773 - 0.2, y1773 + 0.6);
  for (const [P, k] of [[A2, 2], [A1, 1]]) if (P) { const m = R.actor(T.EN.aldeanoEN, P[0], P[1], t, { dir: 1, anda: true, sostiene: true }); cofre(m.mano[0], m.mano[1] + 1); }
  if (B) R.actor(T.EN.bruceEN, B[0], B[1], t, { dir: 1, anda: true, sonrisa: true });
  // el cortesano que lo despide desde el muelle
  R.actor(T.EN.cortesanoEN, 112, 152, t, { dir: 1, dedo: t > y1773 + 0.2 && Math.sin(t * 6) > -0.3, sonrisa: true });
  T.gondarDelante(R, t, o);
};

// ── 14 · hoy: el salón de Atom; en «social media» la tele se enciende con el vídeo del ángel ────────────────────────
const tele14 = (R2, tt, c) => { R.recorte(c); const [x0, y0, x1, y1] = c;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) R.pset(x, y, tono(pal('#0a0a18', '#141428', '#1e1e40', '#2a2a5a'), 2.4 - (y - y0) / 20 + hh(x >> 2, y >> 2) * 0.3, x, y));
  T.b_angelLuz(R, Math.round((x0 + x1) / 2 - 14), y1 - 6, tt, { alas: 1 });
  const hx = x1 - 10, hy = y0 + 16 + Math.round(Math.sin(tt * 7)); R.disco(hx - 1, hy, 2, hex('#e83a5a')); R.disco(hx + 2, hy, 2, hex('#e83a5a')); R.poligono([[hx - 3, hy + 1], [hx + 4, hy + 1], [hx + 1, hy + 5]], hex('#e83a5a'));
  for (let k = 0; k < 3; k++) { const u = (tt * 0.8 + k / 3) % 1; R.pset(hx + Math.round(Math.sin(u * 6 + k) * 2), hy - 3 - Math.round(u * 12), hex('#ff8aa0')); }
  R.numero(String(Math.floor(1200 + (tt - social) * 3400)), x1 - 24, y1 - 6, { centro: true, color: hex('#ffffff') });
  for (let x = x0 + 2; x <= x1 - 2; x++) R.pset(x, y1 - 2, x < lerp(x0, x1, ((tt - social) / 6) % 1) ? hex('#e83a5a') : hex('#5a5a6a'));
  R.recorte(null); };
const p14 = (t) => {
  const on = t > social;
  const g = salonLF(R, t, on ? { pantalla: tele14 } : { tele: 'apagada' });
  if (on && t < social + 0.25) luz(200, 76, 60, hex('#e8f0ff'), 0.6);
  const v = T1(t, P14, read + 0.1), ax = Math.round(lerp(140, 200, v)), abre = t > read + 0.1;
  const r = T.AT.atom(R, ax, 170, t, { s: 2, dir: on ? -1 : 1, pose: v > 0 && v < 1 ? 'camina' : 'sostiene', cara: on ? 'sorpresa' : abre ? 'sonrisa' : 'normal', habla: voz(t) });
  if (r && r.mano) { const [mx, my] = r.mano.map(Math.round), w = abre ? 9 : 5;
    R.rect(mx - w, my - 8, mx + w, my + 3, K); R.rect(mx - w + 1, my - 7, mx + w - 1, my + 2, abre ? hex('#f0e6cc') : hex('#1c1c2a')); if (abre) { R.rect(mx, my - 7, mx, my + 2, hex('#a89878')); for (let j = 0; j < 3; j++) { R.rect(mx - w + 2, my - 3 + j * 2, mx - 2, my - 3 + j * 2, hex('#6a6060')); R.rect(mx + 2, my - 3 + j * 2, mx + w - 2, my - 3 + j * 2, hex('#6a6060')); } } else { R.pset(mx, my - 2, ORO[2]); R.pset(mx - 1, my - 1, ORO[2]); R.pset(mx + 1, my - 1, ORO[2]); } }
};

// ── 15 · el móvil en la mesilla de noche: el pulgar desliza los vídeos (inserto) ────────────────────────────────────
const VENT15 = (x, y) => x >= 18 && x <= 98 && y >= 20 && y <= 102;
const F15 = () => capa('f15', () => {
  const lz = (x, y) => Math.max(0, 1 - Math.hypot(x - 268, y - 96) / 230);
  // el papel pintado de rayas finas con rombitos, a la luz de la lámpara
  for (let y = 0; y < 140; y++) for (let x = 0; x < 320; x++) { const ra = x % 12 === 0, ro = (x % 12 === 6) && (y % 14 === 7); R.pset(x, y, tono(pal('#141c22', '#1c2a32', '#263a44', '#344c58', '#486470'), 0.6 + lz(x, y) * 3.4 + (ra ? -0.7 : 0) + (ro ? 0.9 : 0) + hh(x >> 3, y >> 3) * 0.3, x, y)); }
  // la ventana: noche de un barrio (cielo, luna, tejados con ventanas encendidas, un árbol, una farola)
  for (let y = 20; y <= 102; y++) for (let x = 18; x <= 98; x++) R.pset(x, y, tono(pal('#080c1c', '#0e1630', '#162244', '#203058'), 3 - (y - 20) / 24 + hh(x >> 2, y >> 2) * 0.3, x, y));
  R.disco(80, 34, 5, hex('#f4f0d8')); for (const [sx, sy] of [[28, 28], [50, 24], [66, 44], [36, 50], [90, 52]]) R.pset(sx, sy, hex('#ffffff'));
  for (const [hx, w, h] of [[18, 30, 22], [50, 26, 18], [78, 22, 24]]) { const y0 = 102 - h; R.poligono([[hx - 2, y0], [hx + w / 2, y0 - 10], [hx + w + 2, y0]], hex('#0a0e18')); R.rect(hx, y0, hx + w, 102, hex('#121824')); for (let k = 0; k < 2; k++) R.rect(hx + 4 + k * 12, y0 + 6, hx + 8 + k * 12, y0 + 10, hh(hx, k) > 0.4 ? hex('#ffd070') : hex('#2a3448')); }
  R.disco(42, 66, 10, hex('#0c1a14')); R.disco(46, 62, 8, hex('#12261c')); R.rect(41, 72, 43, 86, hex('#0a0e10')); R.rect(70, 60, 71, 100, hex('#3a3a42')); R.disco(70, 59, 2, hex('#ffe8a0')); luz(70, 62, 12, hex('#ffe8a0'), 0.3);
  for (let y = 16; y <= 106; y++) for (let x = 14; x <= 102; x++) if (!VENT15(x, y)) R.pset(x, y, x === 14 || x === 102 || y === 16 || y === 106 ? K : hex('#d8d0c0'));
  R.rect(57, 20, 59, 102, hex('#d8d0c0')); R.rect(18, 60, 98, 61, hex('#d8d0c0'));
  // el cuadro con la foto de una playa
  R.rect(196, 34, 232, 62, K); R.rect(197, 35, 231, 61, hex('#c8a870')); for (let y = 38; y < 59; y++) for (let x = 200; x < 229; x++) R.pset(x, y, y < 48 ? hex('#7ab0d8') : y < 51 ? hex('#3a7aa8') : hex('#e8d8a8'));
  // la mesilla de noche de madera clara
  madera(0, 140, 319, 173, pal('#4a2e18', '#7a5232', '#9a6c44', '#b88a5a', '#d0a470'), 21, 11, (x, y) => lz(x, y) * 1.2);
  R.rect(0, 140, 319, 140, hex('#e0b880')); for (let x = 0; x < 320; x++) for (let y = 174; y < 180; y++) R.pset(x, y, tono(pal('#2a180c', '#3a2414', '#4a2e18'), 1.2 - (y - 174) * 0.2, x, y));
  // la lámpara (pie y pantalla encendida), el despertador, un vaso de agua, las gafas y el libro de bolsillo
  R.rect(266, 100, 270, 138, hex('#c8a040')); R.rect(258, 136, 278, 140, hex('#a8843a')); R.poligono([[248, 100], [288, 100], [280, 70], [256, 70]], hex('#f0d8a0')); R.poligono([[250, 99], [286, 99], [279, 72], [257, 72]], hex('#ffe8b8'));
  R.rect(204, 122, 236, 140, K); R.rect(205, 123, 235, 139, hex('#1c1c24'));
  R.disco(48, 132, 7, hex('#a8c8d8')); R.rect(41, 116, 55, 138, K); R.rect(42, 117, 54, 137, hex('#8ab0c8')); R.rect(43, 124, 53, 136, hex('#b8d8e8')); R.rect(43, 117, 44, 136, hex('#e8f4f8'));
  R.rect(64, 146, 112, 156, K); R.rect(65, 147, 111, 155, hex('#1c1c2a')); R.rect(65, 147, 111, 147, hex('#3a3a4a')); for (const [i, j] of [[0, 0], [-2, -1], [2, -1], [-4, -2], [4, -2], [0, 2]]) R.pset(88 + i, 151 + j, ORO[2]);
  for (const cx of [222, 238]) { for (let a = 0; a < 20; a++) R.pset(Math.round(cx + Math.cos(a * 0.314) * 5), Math.round(158 + Math.sin(a * 0.314) * 3), hex('#2a2a30')); } R.linea(227, 157, 233, 157, hex('#2a2a30'));
});
const p15 = (t) => {
  R.copiar(F15());
  // las nubes y un coche que pasa con los faros por la ventana; la cortina que se mece
  for (let k = 0; k < 2; k++) { const cx = 10 + ((t * (3 + k * 2) + k * 40) % 100), cy = 30 + k * 12; for (let i = -10; i <= 10; i++) for (let j = -2; j <= 2; j++) { const x = Math.round(cx + i), y = cy + j; if (VENT15(x, y) && (i * i) / 100 + (j * j) / 5 < 1) R.pset(x, y, j < 0 ? hex('#2a3460') : hex('#1e2850')); } }
  { const u = tramo(t, P15 + 1.2, P15 + 3.4); if (u > 0 && u < 1) { const x = Math.round(lerp(110, 4, u)); for (let i = 0; i < 12; i++) if (VENT15(x + i, 98)) R.pset(x + i, 98, hex('#3a3a4a')); if (VENT15(x, 97)) { R.pset(x, 97, hex('#ffffd0')); luz(x - 2, 98, 6, hex('#ffffd0'), 0.4); } } }
  for (let y = 8; y < 120; y++) { const d = Math.round(Math.sin(t * 1.3 + y * 0.05) * 2); for (let x = 102 + d; x < 112 + d; x++) R.pset(x, y, tono(pal('#4a1a22', '#6a2430', '#8a3440'), 1 + ((x - d) % 4 === 0 ? -0.7 : 0.4) + (y / 120), x, y)); }
  luz(268, 96, 90, hex('#ffd890'), 0.22);
  R.numero('11:58', 220, 136, { color: hex('#ff5a4a'), sombra: false, centro: true });
  // el móvil: el feed se desliza con cada pasada del pulgar
  const s1 = T1(t, removed - 0.1, removed + 0.3), s2 = T1(t, secrets - 0.45, secrets - 0.05), ds = (s1 + s2) / 3;
  T.pausa(R, 150, 172, t, { cual: 'movil', s: 2, desliza: ds });
  const ex = tramo(t, church - 0.1, church + 0.25); if (ex > 0) { const y = 62 - Math.round((1 - ease(Math.min(1, ex))) * 6); luz(196, y + 8, 12, hex('#ff8a7a'), 0.5); R.icono('!', 192, y, hex('#e83a3a'), K, 3); }
  // el pulgar (la mano canónica, con la manga del pijama) que desliza hacia arriba
  const pas = Math.max(Math.sin(tramo(t, removed - 0.25, removed + 0.35) * Math.PI), Math.sin(tramo(t, secrets - 0.6, secrets) * Math.PI));
  const wx = 182, wy = Math.round(146 - pas * 30);
  T.brazo(R, 214, 198, wx, wy, '#3a5a8a', -1, { codo: [210, 172] });
};

const año = (t) => t < P3 ? 2026 : t < P4 ? -300 : t < P5 ? 150 : t < P6 ? 90 : t < P7 ? Math.round(lerp(500, 1500, tramo(t, P6 + 0.3, P7 - 0.3))) : t < P8 ? 1500 : t < P13 ? 1770 : t < P14 ? 1773 : 2026;
const efectos = [[quotes, 'brillo'], [kept, 'papel'], [angels, 'brillo'], [giants + 0.2, 'trueno'], [four, 'pop'], [read, 'papel'], [prophecy, 'brillo'],
  [P5 + 0.4, 'lapiz'], [wordfor, 'brillo'], [thousand, 'pop'], [knew, 'boing'], [last, 'campana'], [never + 0.15, 'pop'],
  [P8, 'whoosh'], [P8 + 0.6, 'pasos'], [y1770 + 0.5, 'golpecito'], [months, 'lapiz'], [capital, 'brillo'], [books + 0.25, 'papel'], [pays, 'golpecito'], [copy, 'lapiz'],
  [P11 + 0.3, 'pasos'], [hands, 'brillo'], [complete, 'campana'], [holds, 'papel'], [dead, 'brillo'], [carried, 'pasos'], [y1773, 'campana'], [y1773 + 0.8, 'ola'],
  [read + 0.1, 'papel'], [social, 'bip'], [removed - 0.1, 'whoosh'], [secrets - 0.45, 'whoosh'], [church, 'aviso']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11], [P12, p12], [P13, p13], [P14, p14], [P15, p15]], { efectos, año });
''')

E['en-aviso'] = ('Aviso', '''// EN-AVISO (frase 4), en el estudio de Atom. Cinco planos:
// 1. la mesa de cerca: Atom trae el códice, lo deja en el centro y lo abre («the people who held it»);
// 2. (fondo local) la pizarra de cerca: Atom dibuja con tiza el cálamo («the scribe») y el monje en lo alto de la amba
//    («the monk… on top of a mountain»);  3. el estudio entero: Atom va a la pizarra y añade las pinzas y los trozos, que
//    se juntan en «together»;  4. (fondo local) la balda de cerca: Atom coge la «?» que brilla («this question») y la
//    guarda en un cofrecillo con cerrojo («for the end»);  5. (fondo local) el banco de una iglesia de hoy: Atom abre la
//    Biblia por el índice: brilla la carta que lo cita («If the Bible quotes it») y en «why isn't it in yours?» el hueco
//    se marca con una «?» roja.''', H + r'''
const pq = (f) => en('pregunta', f);
const A2 = pq(0.2032), A3 = pq(0.4292), A4 = pq(0.6255), A5 = pq(0.7928);
const lived = pq(0.0948), held = pq(0.1476), scribe = pq(0.2178), wrote = pq(0.2433), monk = pq(0.3025), copied = pq(0.3281), mountain = pq(0.3919);
const scholar = pq(0.4465), half = pq(0.5003), piecing = pq(0.5468), together = pq(0.5896), hold = pq(0.6953), question = pq(0.7299), endW = pq(0.7627);
const bible = pq(0.884), quotesA = pq(0.8967), why = pq(0.9423), yours = pq(0.9751);
const ORO = pal('#7a4a10', '#c8901c', '#f0c040', '#fff0a0'), TIZA = hex('#e8eee4'), TIZA2 = hex('#a8b8a8');
const T1 = (t, a, b) => ease(tramo(t, a, b));
// un trazo de tiza que se va dibujando (u 0–1) por los puntos P
const trazo = (P, u, c = TIZA, sem = 0) => { const L = []; let tot = 0; for (let i = 0; i < P.length - 1; i++) { const l = Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]); L.push(l); tot += l; }
  let rest = tot * cl(u); for (let i = 0; i < P.length - 1 && rest > 0; i++) { const f = Math.min(1, rest / L[i]); const n = Math.ceil(L[i] * f);
    for (let k = 0; k <= n; k++) { const x = Math.round(lerp(P[i][0], P[i + 1][0], k / Math.max(1, L[i]))), y = Math.round(lerp(P[i][1], P[i + 1][1], k / Math.max(1, L[i]))); if (hh(x, y, sem) > 0.12) R.pset(x, y, c); if (hh(x, y, sem + 1) > 0.6) R.pset(x + 1, y, TIZA2); } rest -= L[i]; } };
const arco = (cx, cy, r, a0, a1, n = 16) => Array.from({ length: n + 1 }, (_, k) => [cx + Math.cos(lerp(a0, a1, k / n)) * r, cy + Math.sin(lerp(a0, a1, k / n)) * r]);

// ── 1 · la mesa de cerca: Atom trae el códice y lo abre ──────────────────────────────────────────────────────────────
const q1 = (t) => {
  const o = { encuadre: 'estudio', camara: 'mesa' }; T.estudio(R, t, o);
  const va = T1(t, 0.1, lived - 0.2), ax = Math.round(lerp(96, 128, va)), puesto = t > lived - 0.1;
  if (puesto) T.d_codice(R, 186, 150, { escala: 2, abierto: T1(t, held - 0.9, held - 0.1), brillo: 0.5 * T1(t, held - 0.2, held + 0.4), t });
  const r = T.AT.atom(R, ax, 150, t, { s: 2, dir: 1, pose: va > 0 && va < 1 ? 'camina' : !puesto ? 'sostiene' : t > held - 0.3 ? 'senala' : 'quieto', cara: t > held - 0.2 ? 'sonrisa' : 'normal', habla: voz(t) });
  if (!puesto && r && r.mano) { const [mx, my] = r.mano.map(Math.round); T.d_codice(R, mx + 4, my + 10, { escala: 1, t, sombra: false }); }
  T.estudioDelante(R, t, o);
};

// ── 2 · la pizarra de cerca (fondo local): el cálamo y el monje en lo alto de la amba ─────────────────────────────
const PIZ = () => capa('piz', () => {
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const f = y >> 3, j = (x + (f % 2) * 8) % 16 === 0 || y % 8 === 0;
    R.pset(x, y, j ? hex('#4a2a20') : tono(pal('#6a3424', '#7e3e2a', '#924a32', '#a65a3e'), 1.6 + hh((x + (f % 2) * 8) >> 4, f) * 1.2, x, y)); }
  for (let y = 8; y <= 154; y++) for (let x = 6; x <= 314; x++) { const m = x < 14 || x > 306 || y < 16 || y > 146;
    R.pset(x, y, m ? (x === 6 || x === 314 || y === 8 || y === 154 ? K : tono(pal('#3a2214', '#52321e', '#6c4428', '#8a5a36'), 2 + (y < 12 || x < 10 ? 1 : 0) + Math.sin((x + y) * 0.3) * 0.3, x, y))
      : tono(pal('#1a2a22', '#22342a', '#2a3e32', '#34483a'), 1.5 + hh(x >> 3, y >> 2) * 0.7 + Math.sin(x * 0.05 + y * 0.02) * 0.3, x, y)); }
  // restos de borrador, un 7 viejo y unas cuentas a medio borrar
  for (let k = 0; k < 7; k++) { const cx = 30 + hh(k, 1, 4) * 250, cy = 30 + hh(k, 2, 4) * 100; for (let i = 0; i < 44; i++) tine(cx + i, cy + Math.sin(i * 0.3) * 6 + (i % 5), hex('#8a9a90'), 0.12); }
  for (const [s_, x, y] of [['7', 286, 40], ['364', 52, 136]]) R.numero(s_, x, y, { centro: true, color: hex('#3c5044'), sombra: false });
  for (let y = 154; y <= 162; y++) for (let x = 2; x <= 318; x++) R.pset(x, y, y === 154 ? hex('#a8743a') : y === 162 ? K : tono(pal('#3a2214', '#52321e', '#6c4428'), 2 - (y - 154) * 0.2, x, y));
  R.rect(40, 149, 56, 153, hex('#f4f4ee')); R.rect(62, 150, 70, 153, hex('#e8b0b0')); R.rect(76, 150, 82, 153, hex('#b0c8e8')); R.rect(266, 146, 296, 153, hex('#6a4a2a')); R.rect(266, 151, 296, 153, hex('#c8c8c0'));
  for (let y = 163; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, tono(pal('#24140c', '#3a2214', '#52321e'), 1.4 + (x % 24 < 2 ? -1 : 0) + hh(x >> 3, y) * 0.4, x, y));
});
const CALAMO = [[58, 120], [98, 46]], PUNTA = [[56, 124], [58, 118], [62, 120], [56, 124]], GOTA = arco(56, 134, 3, 0, 6.3, 12);
const AMBA = [[128, 132], [146, 84], [150, 74], [158, 70], [222, 70], [230, 76], [234, 86], [254, 132]];
const ESTRATOS = [[150, 84, 226, 84], [146, 96, 236, 96], [140, 108, 242, 108], [136, 120, 248, 120]];
const MONJE = [[178, 70], [182, 50], [190, 44], [198, 50], [202, 70], [178, 70]], CAPUCHA = arco(190, 38, 7, 3.0, 6.4, 14), LIBRO = [[196, 54], [208, 50], [208, 60], [196, 63], [196, 54]];
const CUERDA = [[226, 72], [229, 100], [231, 130]], CRUZ = [[166, 70], [166, 52]], CRUZ2 = [[161, 57], [171, 57]];
const p2a = (t) => {
  R.copiar(PIZ());
  const u1 = tramo(t, scribe - 0.1, wrote + 0.3), u2 = tramo(t, monk - 0.15, copied + 0.2), u3 = tramo(t, copied + 0.2, mountain), u4 = tramo(t, mountain - 0.1, mountain + 0.5);
  trazo(CALAMO, u1, TIZA, 1); trazo(CALAMO.map(([x, y]) => [x + 2, y + 1]), u1, TIZA, 15); for (const f of [0.3, 0.55, 0.8]) if (u1 > f) trazo([[lerp(58, 98, f) - 2, lerp(120, 46, f)], [lerp(58, 98, f) + 4, lerp(120, 46, f) + 1]], 1, TIZA, 16); trazo(PUNTA, u1 * 3 - 2, TIZA, 2); if (u1 >= 1) { trazo(GOTA, tramo(t, wrote + 0.3, wrote + 0.6), hex('#a8c8e8'), 3); for (let k = 0; k < 6; k++) trazo([[64 + k * 4, 100 - k * 2], [68 + k * 4, 96 - k * 2]], 1, TIZA2, 4 + k); }
  trazo(AMBA, u2, TIZA, 5); ESTRATOS.forEach(([a, b, c, d], k) => trazo([[a, b], [c, d]], u2 * 1.6 - 0.4 - k * 0.1, TIZA2, 6 + k));
  trazo(MONJE, u3, TIZA, 9); trazo(CAPUCHA, u3, TIZA, 10); trazo(LIBRO, u3 * 1.5 - 0.5, hex('#f0d880'), 11);
  trazo(CUERDA, u4, hex('#e8c8a0'), 12); trazo(CRUZ, u4, TIZA, 13); trazo(CRUZ2, u4, TIZA, 14);
  if (u3 > 0.9) luz(190, 52, 22, hex('#f0f8f0'), 0.25 * tramo(t, mountain - 0.3, mountain + 0.3));
  // Atom dibuja: va de un dibujo al otro con la tiza en la mano
  const xa = t < monk - 0.4 ? lerp(70, 96, T1(t, A2, scribe + 0.4)) : lerp(96, 214, T1(t, monk - 0.4, monk + 0.4)), anda = (t > monk - 0.4 && t < monk + 0.4);
  const r = T.AT.atom(R, Math.round(xa), 178, t, { s: 2, dir: t < monk - 0.4 ? -1 : 1, pose: anda ? 'camina' : 'senala', cara: t > mountain ? 'sonrisa' : 'normal', habla: voz(t) });
  if (r && r.mano && !anda) { const [mx, my] = r.mano.map(Math.round); R.rect(mx - 1, my - 3, mx + 1, my, hex('#f4f4ee')); }
};

// ── 3 · el estudio entero: Atom añade las pinzas y los trozos, que se juntan («together») ──────────────────────────
const TROZOS = [[[0, 0], [9, 0], [8, 6], [0, 8]], [[9, 0], [18, 1], [17, 9], [8, 6]], [[0, 8], [8, 6], [17, 9], [14, 14], [1, 14]]];
const pizarra3 = (t) => (R2, tt, [x0, y0, x1, y1]) => {
  const S = (P, dx, dy, s) => P.map(([x, y]) => [x0 + dx + (x - 56) * s, y0 + dy + (y - 46) * s]);
  trazo(S(CALAMO, 6, 8, 0.4), 1, TIZA, 1); trazo(S(PUNTA, 6, 8, 0.4), 1, TIZA, 2);
  trazo(S(AMBA, -26, 4, 0.3), 1, TIZA, 5); trazo(S(MONJE, -26, 4, 0.3), 1, TIZA, 9); trazo(S(CAPUCHA, -26, 4, 0.3), 1, TIZA, 10);
  // las pinzas («scholar») y los tres trozos que se juntan («piecing it back together»)
  const up = tramo(tt, scholar - 0.1, half), px = x0 + 64, py = y0 + 10;
  trazo([[px, py], [px + 8, py + 26]], up, TIZA, 20); trazo([[px + 6, py], [px + 10, py + 26]], up, TIZA, 21); trazo([[px - 1, py - 1], [px + 7, py - 1]], up, TIZA, 22);
  const j = T1(tt, piecing, together), bx = x0 + 60, by = y0 + 42;
  if (up > 0.6) TROZOS.forEach((P, k) => { const d = (1 - j) * 6, dx = [-d, d, 0][k], dy = [-d * 0.6, -d * 0.4, d][k]; trazo([...P, P[0]].map(([x, y]) => [bx + x + dx, by + y + dy]), tramo(tt, half + k * 0.15, half + k * 0.15 + 0.4), k === 1 ? hex('#f0d880') : TIZA, 30 + k); });
  if (j >= 1) { const a = cl(1 - (tt - together) / 1.2); for (let k = 0; k < 8; k++) { const g = k * 0.785 + tt; R.pset(Math.round(bx + 9 + Math.cos(g) * 14), Math.round(by + 7 + Math.sin(g) * 12), a > 0.3 ? hex('#fff0a0') : TIZA2); } }
};
const q3 = (t) => {
  const o = { pizarra: pizarra3(t) }; const g = T.estudio(R, t, o);
  const v = T1(t, A3, scholar + 0.4), ax = Math.round(lerp(266, 176, v)), anda = v > 0 && v < 1;
  T.AT.atom(R, ax, 160, t, { dir: -1, pose: anda ? 'camina' : t > together ? 'brazos' : 'senala', cara: t > together ? 'sonrisa' : 'normal', habla: voz(t) });
  T.estudioDelante(R, t, o);
};

// ── 4 · la balda de cerca (fondo local): Atom guarda la «?» en un cofrecillo ───────────────────────────────────────
const BALDA = () => capa('balda', () => {
  // el fondo de la librería (tablas verticales de nogal) y las baldas
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const tb = Math.floor(x / 22), j = x % 22 === 0; R.pset(x, y, j ? hex('#1a0e08') : tono(pal('#2a160c', '#3a2012', '#4a2a18', '#5a3420'), 1.4 + Math.sin(y * 0.09 + tb * 2 + Math.sin(y * 0.02) * 3) * 0.4 + hh(tb, y >> 3) * 0.4 + Math.max(0, 1 - Math.hypot(x - 200, y - 100) / 200) * 1.2, x, y)); }
  for (const y of [56, 140]) { for (let x = 0; x < 320; x++) { R.pset(x, y, hex('#c88a50')); for (let k = 1; k < 8; k++) R.pset(x, y + k, tono(pal('#3a2012', '#5a3420', '#7a4a2c'), 2.2 - k * 0.3 + hh(x >> 3, k) * 0.3, x, y + k)); R.pset(x, y + 8, K); } for (let x = 0; x < 320; x++) for (let k = 9; k < 14; k++) tine(x, y + k, K, 0.5 - k * 0.03); }
  // arriba: un barco en una botella, la lechuza de barro y libros tumbados (lejos de la esquina de Atom)
  libros(4, 120, 56, 22, 34, 31);
  for (let j = 0; j < 14; j++) for (let i = 0; i < 46; i++) { const e = ((i - 23) / 23) ** 2 + ((j - 7) / 7) ** 2; if (e <= 1) R.pset(136 + i, 40 + j, e > 0.8 ? hex('#6a8a7a') : tono(pal('#2a4a4a', '#3a6060', '#5a8080'), 1 + (j < 5 ? 1 : 0), 136 + i, 40 + j)); }
  R.rect(182, 44, 190, 50, hex('#8a6a40')); R.rect(152, 49, 168, 51, hex('#6a3a1e')); R.linea(160, 49, 160, 42, hex('#d8d0c0')); R.poligono([[161, 42], [166, 47], [161, 47]], hex('#ece0c0'));
  R.disco(214, 44, 8, hex('#7a5a3a')); R.disco(214, 42, 7, hex('#9a7a50')); R.disco(211, 40, 2, hex('#f0e8d0')); R.disco(217, 40, 2, hex('#f0e8d0')); R.pset(211, 40, K); R.pset(217, 40, K); R.pset(214, 43, hex('#e8a040')); R.rect(208, 51, 220, 55, hex('#6a4a2a'));
  // en la balda de en medio: libros que se apoyan unos en otros, un reloj de arena y el cofrecillo (lo pinta el plano)
  libros(4, 104, 140, 30, 44, 32);
  for (let k = 0; k < 4; k++) { const x = 108 + k * 5; R.poligono([[x, 140], [x + 5, 140], [x + 15, 104], [x + 10, 104]], pal('#6a2a2a', '#2a4a6a', '#7a6a2a', '#3a5a3a')[k]); }
  R.rect(276, 108, 296, 110, hex('#6a4428')); R.rect(276, 136, 296, 138, hex('#6a4428')); R.poligono([[279, 111], [293, 111], [286, 122]], hex('#e8d8a8')); R.poligono([[286, 122], [279, 135], [293, 135]], hex('#c8a870')); R.rect(277, 110, 277, 136, hex('#4a2e18')); R.rect(295, 110, 295, 136, hex('#4a2e18'));
  // abajo: carpetas, un rollo de mapas y una caja de lata
  libros(150, 316, 180, 24, 34, 33); for (let i = 0; i < 40; i++) { R.pset(12 + i, 170, hex('#e8dcc0')); R.pset(12 + i, 171, hex('#c8b898')); R.pset(12 + i, 172, hex('#a89878')); } R.disco(12, 171, 2, hex('#d8c8a8')); R.rect(30, 169, 32, 173, hex('#a82a20'));
  R.rect(70, 156, 120, 180, K); R.rect(71, 157, 119, 179, hex('#5a6a7a')); R.rect(71, 157, 119, 160, hex('#8aa0b0')); R.rect(90, 166, 100, 168, hex('#c8a040'));
});
const cofreAbierto = (x, y, tapa, brillo, t) => { // x: centro, y: la base; tapa 0 abierta … 1 cerrada
  R.rect(x - 22, y - 22, x + 22, y, K); for (let j = y - 21; j < y; j++) for (let i = x - 21; i < x + 22; i++) R.pset(i, j, tono(pal('#4a2410', '#6a3418', '#8a4a22', '#a8622e'), 1.4 + (i < x - 10 ? 0.8 : 0) + Math.sin(i * 0.4 + j * 0.05) * 0.3, i, j));
  for (const i of [x - 14, x + 14]) R.rect(i - 1, y - 21, i + 1, y - 1, hex('#c8a040')); R.rect(x - 21, y - 4, x + 21, y - 3, hex('#a8843a'));
  if (brillo > 0) { luz(x, y - 24, 30, hex('#fff0a0'), 0.5 * brillo); }
  const a = tapa * Math.PI / 2, h = 12, ty = y - 22; // la tapa gira sobre la bisagra de atrás
  const yTop = Math.round(ty - Math.cos(a) * h - 1), yBot = ty; R.rect(x - 23, Math.min(yTop, yBot - 2), x + 23, yBot, K);
  for (let j = Math.min(yTop, yBot - 2) + 1; j < yBot; j++) for (let i = x - 22; i < x + 23; i++) R.pset(i, j, tono(pal('#5a2c14', '#7a3e1c', '#9a5428'), 1.2 + (tapa > 0.6 ? 0.8 : 0) + Math.sin(i * 0.4) * 0.3, i, j));
  R.rect(x - 3, yBot - 2, x + 3, yBot + 5, hex('#c8a040')); R.rect(x - 1, yBot + 1, x + 1, yBot + 3, K);
};
const q4 = (t) => {
  R.copiar(BALDA());
  motas(100, 60, 300, 140, t, 14, hex('#ffe8b0'), 3);
  luz(200, 80, 120, hex('#ffd890'), 0.12);
  const v = T1(t, A4, hold - 0.1), ax = Math.round(lerp(150, 176, v)), anda = v > 0 && v < 1;
  const tira = T1(t, endW - 0.2, endW + 0.35), tapa = T1(t, endW + 0.35, A5 - 0.35), guard = tira >= 1;
  cofreAbierto(240, 140, tapa, guard ? 1 - tapa * 0.6 : 0, t);
  const r = T.AT.atom(R, ax, 140, t, { s: 2, dir: 1, pose: anda ? 'camina' : tira > 0 && tira < 1 ? 'senala' : t > hold ? 'brazos' : 'sostiene', cara: t > A5 - 0.4 ? 'guino' : t > question ? 'sonrisa' : 'normal', habla: voz(t) });
  // la «?» que brilla: en la mano, arriba en «this question», y al cofre en «for the end»
  if (!guard && r && r.mano) { const [mx, my] = r.mano.map(Math.round), up = T1(t, hold, question), x = Math.round(lerp(mx - 4, 236, tira)), y = Math.round(lerp(my - 20 - up * 10, 118, tira) - Math.sin(tira * Math.PI) * 24);
    const g = 0.4 + 0.5 * tramo(t, question - 0.2, question + 0.3); luz(x + 7, y + 10, 18 + Math.round(g * 8), hex('#fff0a0'), g); R.icono('?', x, y, ORO[2], K, 3); if (t > question) chispas(x + 7, y + 10, t, 6, 16, ORO[3], 3); }
  if (guard && tapa >= 1) { const a = 0.4 + 0.2 * Math.sin(t * 6); for (let i = -1; i <= 1; i++) tine(240 + i, 120, hex('#fff0a0'), a); }
};

// ── 5 · el banco de una iglesia de hoy (fondo local): la Biblia abierta por el índice ───────────────────────────────
const VIDRIERA = (cx) => (x, y) => { if (x < cx - 16 || x > cx + 16 || y > 104) return false; return y >= 40 || Math.hypot(x - cx, y - 40) <= 16; };
const IGLESIA = () => capa('iglesia', () => {
  // la pared blanca (yeso tramado) con su friso de madera, la luz que entra por las vidrieras
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, y < 112 ? tono(pal('#a89c8c', '#bcb0a0', '#d0c4b2', '#e2d8c6', '#efe6d6'), 1.6 + hh(x >> 2, y >> 2) * 0.6 + Math.max(0, 1 - Math.hypot(x - 160, y - 60) / 220) * 1.4, x, y)
    : tono(pal('#3a2414', '#5a3820', '#7a4e2c', '#986638'), 1.4 + Math.sin(x * 0.08 + y * 0.6) * 0.3 + (x % 40 < 2 ? -1 : 0), x, y));
  for (let x = 0; x < 320; x++) { R.pset(x, 111, hex('#c8a070')); R.pset(x, 112, K); }
  // el friso pintado de arriba, las pilastras, la cruz de madera, las lámparas colgadas y el tablero de los himnos
  for (let x = 0; x < 320; x++) for (let y = 12; y < 18; y++) R.pset(x, y, y === 12 || y === 17 ? hex('#8a6a4a') : ((x + (y - 12) * 2) % 10 < 3 ? hex('#7a3a3a') : hex('#c8b090')));
  for (const px of [0, 118, 266, 310]) for (let y = 18; y < 111; y++) for (let x = px; x < px + 10; x++) R.pset(x, y, tono(pal('#8a7e70', '#a89c8c', '#c8bcaa', '#e0d6c4'), 1.4 + (x === px ? -1 : x === px + 9 ? -0.6 : x < px + 4 ? 1 : 0) + hh(x, y >> 2) * 0.3, x, y));
  R.rect(126, 22, 132, 70, K); R.rect(127, 23, 131, 69, hex('#7a4a22')); R.rect(116, 34, 142, 39, K); R.rect(117, 35, 141, 38, hex('#7a4a22')); R.rect(127, 23, 127, 69, hex('#a8683a')); R.rect(117, 35, 141, 35, hex('#a8683a'));
  for (const lx of [98, 238]) { R.linea(lx, 0, lx, 26, hex('#3a3a3a')); R.poligono([[lx - 7, 34], [lx + 7, 34], [lx + 4, 26], [lx - 4, 26]], hex('#c8a040')); R.rect(lx - 7, 34, lx + 7, 35, hex('#7a5a22')); R.disco(lx, 37, 2, hex('#fff0c0')); luz(lx, 40, 22, hex('#ffe8b0'), 0.35); }
  R.rect(272, 46, 304, 100, K); R.rect(273, 47, 303, 99, hex('#5a3420')); R.rect(273, 47, 303, 48, hex('#8a5a30'));
  [['214', 60], ['38', 76], ['507', 92]].forEach(([n, y]) => R.numero(n, 288, y, { centro: true, color: hex('#f4f0e4') }));
  // dos vidrieras de colores (rombos y cruces, sin figuras)
  for (const cx of [60, 196]) { const V = VIDRIERA(cx);
    for (let y = 20; y <= 108; y++) for (let x = cx - 20; x <= cx + 20; x++) { if (V(x, y)) { const a = Math.floor((x - cx + 32) / 8), b = Math.floor((y - 20) / 8), plomo = (x - cx + 32) % 8 === 0 || (y - 20) % 8 === 0 || Math.abs(x - cx) === 0;
        R.pset(x, y, plomo ? hex('#2a2a30') : pal('#c83a3a', '#3a6ac8', '#e8b830', '#3a9a5a', '#8a4ac8', '#e87a3a')[(a * 3 + b * 5 + (a ^ b)) % 6]); }
      else if ([[-3, 0], [3, 0], [0, -3]].some(([i, j]) => V(x + i, y + j))) R.pset(x, y, hex('#8a7a6a')); }
    R.rect(cx - 20, 104, cx + 20, 108, hex('#c8b8a0')); R.rect(cx - 20, 109, cx + 20, 109, hex('#6a5a4a')); }
  // las filas de bancos del fondo
  for (const [y, h] of [[124, 8], [136, 9]]) { for (let x = 0; x < 320; x++) { R.pset(x, y, hex('#a87040')); for (let k = 1; k < h; k++) R.pset(x, y + k, tono(pal('#3a2012', '#5a3420', '#7a4a2c'), 2 - k * 0.2 + (x % 60 < 2 ? -1.5 : 0), x, y + k)); } }
  // el banco de delante: el respaldo con su estante de libros (y 146–180)
  for (let y = 146; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, y < 150 ? hex(y === 146 ? '#d0904a' : '#8a5a30') : tono(pal('#3a2012', '#5a3420', '#7a4a2c', '#986038'), 1.6 + Math.sin(x * 0.06 + y * 0.5 + Math.sin(x * 0.01) * 3) * 0.5 + hh(x >> 4, y >> 2) * 0.3, x, y));
  for (let x = 0; x < 320; x++) { R.pset(x, 162, hex('#2a160c')); R.pset(x, 163, hex('#a86c40')); }
  for (let k = 0, x = 6; x < 300; k++) { if (x > 92 && x < 238) { x = 238; continue; } const w = 9, c = k % 3 === 0 ? hex('#2a2a3a') : hex('#7a1a22'); R.rect(x, 150, x + w - 1, 161, c); R.rect(x, 150, x, 161, mez(c, hex('#ffffff'), 0.25)); R.rect(x + 1, 152, x + w - 2, 152, hex('#c8a040')); x += w + 1; }
});
const ENTRADAS = 11, GAP = 7, CITA = 9;
const q5 = (t) => {
  R.copiar(IGLESIA());
  // los rayos de colores de las vidrieras con sus motas y dos fieles lejanos que se mueven
  for (const cx of [60, 196]) for (let y = 40; y < 146; y++) { const w = 12 + (y - 40) * 0.3, x0 = cx + (y - 40) * 0.7; for (let x = Math.round(x0 - w); x < x0 + w; x++) if ((x + y) % 2 === 0) tine(x, y, hex('#fff0d0'), 0.2); }
  motas(40, 40, 260, 140, t, 18, hex('#fff6dc'), 7);
  R.actor(EL.chica, 30, 140, t, { dir: 1 }); R.actor(EL.oficinista, 268, 140, t, { dir: -1, sonrisa: Math.sin(t * 0.8) > 0 });
  for (const [y, h] of [[136, 9]]) for (let x = 0; x < 320; x++) { R.pset(x, y, hex('#a87040')); for (let k = 1; k < h; k++) R.pset(x, y + k, tono(pal('#3a2012', '#5a3420', '#7a4a2c'), 2 - k * 0.2 + (x % 60 < 2 ? -1.5 : 0), x, y + k)); }
  // la Biblia abierta sobre el respaldo del banco: el índice, con la carta que lo cita y el hueco donde no está
  const x0 = 96, x1 = 236, xm = 166, y0 = 72, y1 = 146;
  R.rect(x0 - 3, y0 - 1, x1 + 3, y1 + 2, K); R.rect(x0 - 2, y0, x1 + 2, y1 + 1, hex('#1c1c24'));
  for (let y = y0 + 1; y <= y1 - 1; y++) for (let x = x0; x <= x1; x++) { const d = Math.abs(x - xm); R.pset(x, y, d < 2 ? hex('#a89878') : tono(pal('#d8ccae', '#ece2c8', '#f6eedc'), 1.7 + hh(x >> 2, y >> 2) * 0.4 - (d < 6 ? 0.8 : 0), x, y)); }
  for (let x = x0; x <= x1; x++) R.pset(x, y1, hex('#e8b830'));
  for (const [cx, base] of [[x0 + 8, 0], [xm + 8, ENTRADAS]]) for (let r = 0; r < ENTRADAS; r++) { const k = base + r, y = y0 + 8 + r * 6, ln = 22 + Math.round(hh(k, 1, 2) * 18);
    if (k === GAP + ENTRADAS) { const q = tramo(t, why - 0.2, why + 0.2), on = q > 0 && Math.floor(t * 5) % 2 === 0; for (let i = 0; i < 58; i++) if (i % 3 !== 2) { R.pset(cx + i, y - 2, on ? hex('#d02a2a') : hex('#b8ac94')); R.pset(cx + i, y + 2, on ? hex('#d02a2a') : hex('#b8ac94')); } continue; }
    const lit = k === CITA + ENTRADAS && t > quotesA - 0.1;
    if (lit) { for (let i = -2; i < 60; i++) { tine(cx + i, y - 1, hex('#fff0a0'), 0.8); tine(cx + i, y + 1, hex('#fff0a0'), 0.8); } luz(cx + 28, y, 22, hex('#fff0a0'), 0.4); }
    for (let i = 0; i < ln; i++) if (hh(i, k, 4) > 0.18) R.pset(cx + i, y, lit ? ORO[1] : hex('#4a4040'));
    for (let i = ln + 2; i < 52; i += 2) R.pset(cx + i, y, hex('#a89878')); R.rect(cx + 54, y - 1, cx + 57, y, lit ? ORO[1] : hex('#6a6060')); }
  R.rect(x0 + 8, y0 + 3, x0 + 30, y0 + 4, hex('#8a2a24')); R.rect(xm + 8, y0 + 3, xm + 30, y0 + 4, hex('#8a2a24'));
  const sw = Math.round(Math.sin(t * 1.5) * 2); R.linea(xm, y1, xm + sw, y1 + 12, hex('#b02424'));
  const q = tramo(t, why - 0.1, why + 0.25); if (q > 0) { const y = y0 + 8 + GAP * 6 - 24 - Math.round((1 - ease(Math.min(1, q))) * 6); luz(xm + 64, y + 10, 16, hex('#ff8a7a'), 0.5); R.icono('?', xm + 58, y, hex('#d02a2a'), K, 3); }
  // Atom en el banco: señala la cita y luego el hueco
  const v = T1(t, A5, bible), ax = Math.round(lerp(300, 262, v));
  T.AT.atom(R, ax, 178, t, { s: 2, dir: -1, pose: v > 0 && v < 1 ? 'camina' : t > why - 0.2 ? 'piensa' : 'senala', cara: t > why ? 'sorpresa' : 'normal', habla: voz(t) });
};
const efectos = [[lived, 'papel'], [held - 0.6, 'papel'], [scribe, 'lapiz'], [monk, 'lapiz'], [mountain, 'lapiz'], [scholar, 'lapiz'], [together, 'golpecito'], [question, 'brillo'], [endW + 0.4, 'cerrojo'], [quotesA, 'brillo'], [why, 'pop']];
T.rodar(E, R, [[0, q1], [A2, p2a], [A3, q3], [A4, q4], [A5, q5]], { efectos, año: 2026 });

''')
