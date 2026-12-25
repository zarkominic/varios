// AA-MINI-OVNI · el platillo de las miniaturas del ep58: el visitante que von Däniken imaginó en Nazca (sale en el gancho,
// «visitors from space», con su borde de sueño: es su idea, no un hecho). Dibujado como volumen: la luz arriba a la
// izquierda, el canto con luces, la panza encendida, la cúpula de cristal y el haz.
//   platillo(R, cx, cy, w, o): w = medio ancho del disco. o.sueno (0–1): el contorno azul tramado.
//   noche(R, o) y luego haz(R, cx, y0, w0, y1, w1, o): el fondo a oscuras y el cono que enseña el suelo de día.
const M = Math, hx = (s) => (0xff000000 | (parseInt(s.slice(5, 7), 16) << 16) | (parseInt(s.slice(3, 5), 16) << 8) | parseInt(s.slice(1, 3), 16)) >>> 0;
const mez = (a, b, f) => { let r = 0; for (const s of [0, 8, 16]) r |= (M.round(((a >>> s) & 255) * (1 - f) + ((b >>> s) & 255) * f) & 255) << s; return (0xff000000 | r) >>> 0; };
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
const tono = (rampa, v, x, y) => { const k = M.max(0, M.min(rampa.length - 1, v)), i = M.floor(k); return rampa[M.min(rampa.length - 1, i + (k - i > BAYER[(y & 3) * 4 + (x & 3)] ? 1 : 0))]; };
const METAL = ['#1c2036', '#343c5c', '#56628a', '#8290b4', '#b4c0d8', '#e4ecf8', '#ffffff'].map(hx);
const VIDRIO = ['#0e3a5c', '#1c6c94', '#36a8c8', '#7ce4f0', '#d8fcff'].map(hx);
const PANZA = ['#5a2a1c', '#a8501c', '#ee9a2c', '#ffd860', '#fffbd8'].map(hx);
const K = hx('#0c0a1a');
const S = (R, x, y, c) => { if (x >= 0 && x < 320 && y >= 0 && y < 180) R.buf[y * 320 + x] = c; };
export function platillo(R, cx, cy, w, o = {}) {
  const h = w * 0.27, cup = w * 0.42, ch = w * 0.4, su = o.sueno ?? 1;
  const dentro = (x, y, g = 0) => {
    const dx = (x - cx) / (w + g), dy = (y - cy) / (h + g);
    if (dx * dx + dy * dy <= 1) return true;
    const ex = (x - cx) / (cup + g), ey = (y - (cy - h * 0.55)) / (ch + g);
    return ey <= 0 && ex * ex + ey * ey <= 1;
  };
  for (let y = M.floor(cy - h - ch - 8); y <= cy + h + 8; y++) for (let x = M.floor(cx - w - 8); x <= cx + w + 8; x++) {
    if (dentro(x, y)) continue;
    if (dentro(x, y, 1.5)) S(R, x, y, K);
    else if (su && dentro(x, y, 3)) S(R, x, y, hx('#bfe4ff'));
    else if (su && dentro(x, y, 6) && (x + y) % 2 === 0) S(R, x, y, hx('#4a86f0'));
  }
  // la cúpula de cristal
  for (let y = M.floor(cy - h * 0.55 - ch); y <= cy - h * 0.3; y++) for (let x = M.floor(cx - cup); x <= cx + cup; x++) {
    const ex = (x - cx) / cup, ey = (y - (cy - h * 0.55)) / ch;
    if (ex * ex + ey * ey > 1) continue;
    const l = 2.1 - ex * 1.5 - ey * 1.3 - (M.hypot(ex, ey) > 0.88 ? 1.4 : 0) + (M.hypot(ex + 0.4, ey + 0.5) < 0.2 ? 2.4 : 0);
    S(R, x, y, tono(VIDRIO, l, x, y));
  }
  // el disco: arriba el metal, abajo la panza encendida
  for (let y = M.floor(cy - h); y <= cy + h; y++) for (let x = M.floor(cx - w); x <= cx + w; x++) {
    const dx = (x - cx) / w, dy = (y - cy) / h, r2 = dx * dx + dy * dy;
    if (r2 > 1) continue;
    const borde = 0.2 * M.sqrt(M.max(0, 1 - dx * dx));
    if (dy < borde) {
      let l = 3.6 - dx * 1.7 - dy * 1.2 - (r2 > 0.86 ? 0.8 : 0) + (M.abs(dx + 0.42 + dy * 0.2) < 0.07 ? 1.8 : 0);
      if (M.abs(M.sqrt(dx * dx + (dy * 1.05) ** 2) - 0.66) < 0.025) l -= 1.6;
      S(R, x, y, tono(METAL, l, x, y));
    } else if (dy < borde + 0.17) S(R, x, y, K);
    else S(R, x, y, tono(PANZA, 3.9 - M.abs(dx) * 3.6 + (dy - 0.4) * 1.1, x, y));
  }
  // las luces del canto
  const n = 9; for (let k = 0; k < n; k++) {
    const a = M.PI * (0.07 + 0.86 * k / (n - 1)), x = M.round(cx + M.cos(a) * w * 0.93), y = M.round(cy + h * (0.27 * M.sin(a) + 0.02)), c = k % 2 ? hx('#ff5a3a') : hx('#ffe05a'), g = w > 40 ? 2 : 1;
    for (let j = -g; j <= g; j++) for (let i = -g; i <= g; i++) if (M.abs(i) + M.abs(j) <= g) S(R, x + i, y + j, M.abs(i) + M.abs(j) < g ? hx('#fffbe0') : c);
  }
}
// noche(R, o): multiplica (no lava) hacia el azul violeta: el dibujo del suelo guarda su contraste. Guarda antes la copia
// de día, que es la que enseña el haz.
let deDia = null;
export const dia = (R) => { deDia = R.buf.slice(); };   // la copia que enseña el haz, si no se usa noche()
const canal = (p, s) => (p >>> s) & 255;
const rgb = (r, g, b) => (0xff000000 | (M.min(255, M.max(0, b)) << 16) | (M.min(255, M.max(0, g)) << 8) | M.min(255, M.max(0, r))) >>> 0;
export function noche(R, o = {}) {
  dia(R);
  const [a, b, c] = o.arriba ?? [0.3, 0.28, 0.62], [d, e, f] = o.abajo ?? [0.5, 0.42, 0.72];
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const u = M.min(1, y / 110), i = y * 320 + x, p = deDia[i];
    R.buf[i] = rgb(canal(p, 0) * (a + (d - a) * u), canal(p, 8) * (b + (e - b) * u), canal(p, 16) * (c + (f - c) * u));
  }
}
// haz(R, cx, y0, w0, y1, w1, o): el cono, acabado en elipse sobre el suelo; dentro se ve el suelo de día más caliente y
// las líneas claras de Nazca encendidas en oro
export function haz(R, cx, y0, w0, y1, w1, o = {}) {
  const f = o.f ?? 1, el = o.elipse ?? w1 * 0.2;
  for (let y = M.max(0, y0); y <= M.min(179, y1 + el); y++) for (let x = M.max(0, M.floor(cx - w1)); x <= M.min(319, cx + w1); x++) {
    const u = M.min(1, (y - y0) / (y1 - y0)), w = w0 + (w1 - w0) * u, d = M.abs(x - cx) / w;
    if (y <= y1 ? d > 1 : ((x - cx) / w1) ** 2 + ((y - y1) / el) ** 2 > 1) continue;
    const i = y * 320 + x, p = deDia[i], lum = canal(p, 0) * 0.35 + canal(p, 8) * 0.5 + canal(p, 16) * 0.15;
    const luz = lum > 128 ? mez(p, hx('#fff6c0'), 0.8) : rgb(canal(p, 0) * 1.25 + 34, canal(p, 8) * 1.2 + 26, canal(p, 16) * 0.95 + 6);
    const k = f * (1 - 0.7 * M.max(0, d - 0.7) / 0.3) * (1 - 0.15 * u);
    const c = mez(R.buf[i], luz, M.floor(k * 6 + BAYER[(y & 3) * 4 + (x & 3)]) / 6);
    R.buf[i] = mez(c, hx('#fff0a0'), 0.34 * (1 - u) ** 1.3 * f);
  }
}
// estrellas(R, yMax): el cielo ya de noche, con pocas estrellas de dos brillos (solo en el cielo, sobre la sierra)
export function estrellas(R, yMax = 17) {
  for (let k = 0; k < 46; k++) {
    const r = M.abs(M.sin(k * 91.7) * 9871.3) % 1, q = M.abs(M.sin(k * 37.1 + 2) * 7313.9) % 1, x = M.floor(r * 320), y = M.floor(q * yMax);
    S(R, x, y, hx(k % 3 ? '#8a9ae0' : '#f0f4ff'));
    if (k % 11 === 0) for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) S(R, x + i, y + j, hx('#8a9ae0'));
  }
}
