# Borrador de escenas del ep50 (grupo S3): en-hermon, en-gigantes y en-mal, con el movimiento ya hecho.
# Los instantes salen de las palabras de la voz inglesa (atomo/build/largo/ep50/linea.json): @H(s) son segundos de
# en-hermon, @G(s) de en-gigantes y @M(s) de en-mal; en su escena se escriben como en('marca', f) (con la marca de la
# frase que toca) y en las otras como número: la pausa en-mal congela planos de las dos escenas con las MISMAS funciones.
# en-mal es la PAUSA «fíjate»: su primer plano es el último de en-gigantes (el palacio de cerca, congelado en su último
# fotograma, TFP); el gris y la viñeta entran con fundido de 0,35 s.
# Las piezas comunes (AUX) empiezan con las del grupo S2 (escenas2.py) copiadas tal cual, más las propias.
# Fondos locales (pintados en la escena, con su búfer): en-hermon planos 1, 2, 3, 4, 7, 8, 10, 11, 12 y 13;
# en-gigantes planos 1, 3, 4, 5, 6, 8, 9, 10, 11 y 12.
import re

E = {}

FR = {
    'H': (('vigilantes', 0.5, 35.75), ('asael', 36.15, 64.914), 35.95, 'en-hermon'),
    'G': (('gigantes', 0.2, 28.903), ('sueno', 29.303, 62.188), 29.1, 'en-gigantes'),
    'M': (('fijate2', 0.2, 42.734), ('fijate2', 0.2, 42.734), 999, 'en-mal'),
}


def marcas(id_, cuerpo):
    def sub(m):
        k, s = m.group(1), float(m.group(2))
        a1, a2, corte, esc = FR[k]
        marca, a, b = a1 if s < corte else a2
        if esc == id_:
            return "en('%s', %.4f)" % (marca, (s - a) / (b - a))
        return '%.3f' % s
    return re.sub(r'@([HGM])\(([0-9.]+)\)', sub, cuerpo)

AUX = r'''const K = T.C.k, H = (s) => hex(s), ri = Math.round, AT = T.AT, EN = T.EN;
const hh = (x, y, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], di = (x, y) => (BY[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
const mez = (c1, c2, a) => { const r1 = c1 & 255, g1 = (c1 >>> 8) & 255, b1 = (c1 >>> 16) & 255;
  return (0xff000000 | (Math.round(b1 + (((c2 >>> 16) & 255) - b1) * a) << 16) | (Math.round(g1 + (((c2 >>> 8) & 255) - g1) * a) << 8) | Math.round(r1 + ((c2 & 255) - r1) * a)) >>> 0; };
const rampa = (ram, v, x, y) => { const n = ram.length - 1; v = Math.max(0, Math.min(n, v)); const i = Math.floor(v); return ram[Math.min(n, (v - i) > di(x, y) ? i + 1 : i)]; };
const RAM = (...a) => a.map(H);
const ease = (u) => u * u * (3 - 2 * u), cl1 = (u) => Math.max(0, Math.min(1, u));
const pop = (t, a, d = 0.2) => (t > a && t < a + d ? Math.sin((t - a) / d * Math.PI) : 0);
const parp = (t, f = 7) => Math.sin(t * f) > -0.3;
// lo fijo de cada plano va en su búfer (se pinta una vez)
const CAPAS = new Map();
const capaB = (clave, fn) => { let b = CAPAS.get(clave); if (!b) { b = R.nuevo(); const prev = R.usar(b); fn(); R.usar(prev); R.recorte(null); CAPAS.set(clave, b); } return b; };
const capa = (clave, fn) => R.copiar(capaB(clave, fn));
const tiñe = (x0, y0, x1, y1, c, a) => { for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) R.pset(x, y, mez(R.pget(x, y), c, a)); };
// una nube de tres tonos (sombra abajo, cuerpo y luz arriba)
const nube3 = (x, y, w, c3) => {
  const [cl, cm, cs] = c3, n = Math.max(2, Math.round(w / 8));
  for (let k = 0; k < n; k++) { const u = k / (n - 1), cx = ri(x + (k + 0.5) * w / n), r = ri(2 + (1 - Math.abs(u - 0.5) * 1.6) * w / 7 + hh(k, w) * 2); R.disco(cx, ri(y + 1), r, cs); }
  for (let k = 0; k < n; k++) { const u = k / (n - 1), cx = ri(x + (k + 0.5) * w / n), r = ri(1 + (1 - Math.abs(u - 0.5) * 1.6) * w / 7 + hh(k, w) * 2); R.disco(cx, ri(y - 1), r, cm); R.disco(cx - 1, ri(y - 3), Math.max(1, r - 2), cl); }
  for (let xx = ri(x); xx < ri(x + w); xx++) { R.pset(xx, ri(y + 3), cs); R.pset(xx, ri(y + 4), cs); }
};
// nubes que cruzan a su velocidad ([x0, y, ancho, v px/s]) recortadas a la caja
const nubes = (t, caja, c3, lista) => { R.recorte(caja); for (const [x0, y, w, v] of lista) nube3(((x0 + t * v) % (360 + w)) - w - 20, y, w, c3); R.recorte(null); };
// un cielo tramado por bandas (ram de arriba abajo) entre y0 e y1, con un brillo opcional (x, y, r)
const cieloT = (y0, y1, ram, luz) => { for (let y = y0; y < y1; y++) for (let x = 0; x < 320; x++) {
  let v = ((y - y0) / (y1 - y0)) * (ram.length - 1) + (hh(x >> 3, y >> 2, 3) - 0.5) * 0.35;
  if (luz) { const d = Math.hypot(x - luz[0], (y - luz[1]) * 1.3); if (d < luz[2]) v += (1 - d / luz[2]) * (luz[3] ?? 1.5); }
  R.pset(x, y, rampa(ram, v, x, y)); } };
// estrellas fijas (en el búfer) y estrellas que titilan (con t), hasta y1; evitan la zona de Atom y la barra
const estrellasF = (y1, n, sem, col) => { for (let k = 0; k < n; k++) { const x = ri(hh(k, 1, sem) * 319), y = ri(hh(k, 2, sem) * y1); if ((x > 274 && y < 48) || (y < 22 && x < 176)) continue; R.pset(x, y, hh(k, 3, sem) > 0.7 ? col[1] : col[0]); } };
const titilan = (t, y1, n, sem, c, x0 = 0, x1 = 319) => { for (let k = 0; k < n; k++) { const x = ri(x0 + hh(k, 1, sem) * (x1 - x0)), y = ri(16 + hh(k, 2, sem) * (y1 - 16)); if ((x > 274 && y < 48) || (y < 22 && x < 176)) continue;
  const b = Math.sin(t * (1.5 + hh(k, 4, sem) * 3) + k); if (b > 0.2) { R.pset(x, y, c); if (b > 0.85) { R.pset(x - 1, y, mez(c, K, 0.5)); R.pset(x + 1, y, mez(c, K, 0.5)); R.pset(x, y - 1, mez(c, K, 0.5)); R.pset(x, y + 1, mez(c, K, 0.5)); } } } };
// la viñeta de la pausa (u 0–1)
const vin = (u) => { if (u <= 0) return; const B = R.buf; for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const d = ((x - 160) / 168) ** 2 + ((y - 92) / 104) ** 2; if (d < 0.5) continue;
  const a = Math.min(0.55, (d - 0.5) * 0.7) * u; if (a > di(x, y) * 0.25) { const i = y * 320 + x; B[i] = mez(B[i], H('#0a0c18'), a); } } };
// un personaje sentado (en un banco o en el suelo): se recorta por encima del asiento y se le ponen muslos y pies
const sentado = (def, x, asiento, t, o = {}) => {
  R.recorte([0, 0, 319, asiento]); const r = R.actor(def, x, asiento + 7, t, o); R.recorte(null);
  const d = o.dir ?? 1, ropa = o.ropa ?? H('#b09a6a'), ropaS = mez(ropa, K, 0.35), xr = d > 0 ? x + 6 : x + 1;
  for (let i = 0; i < 9; i++) { const xx = xr + (d > 0 ? i : -i + 7); R.pset(xx, asiento + 1, K); R.pset(xx, asiento + 2, i > 6 ? ropaS : ropa); R.pset(xx, asiento + 3, ropaS); R.pset(xx, asiento + 4, K); }
  const xp = d > 0 ? xr + 7 : xr - 1; for (let j = asiento + 4; j <= asiento + 8; j++) { R.pset(xp, j, K); R.pset(xp + 1, j, H('#c08a5a')); R.pset(xp + 2, j, K); }
  for (let i = -1; i <= 3; i++) R.pset(xp + (d > 0 ? i : -i + 2), asiento + 9, H('#5a3a22'));
  return r;
};
// lo que pinta fn, deshecho en luz: los píxeles nuevos con hh < u vuelven al fondo o brillan
const deshecho = (x0, y0, x1, y1, u, t, fn, luz = H('#fff4c8')) => { const sv = []; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) sv.push(R.pget(x, y)); fn(); if (u <= 0) return;
  let i = 0; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++, i++) { const p = R.pget(x, y); if (p === sv[i]) continue; const q = hh(x, y, 9); if (q < u - 0.12) R.pset(x, y, sv[i]); else if (q < u) R.pset(x, y, luz); } };
// chispas de luz que suben
const chispas = (cx, cy, w, hgt, t, n, c = H('#fff0b0'), sem = 3) => { for (let k = 0; k < n; k++) { const u = (t * (0.5 + hh(k, 1, sem)) + hh(k, 2, sem)) % 1; const x = ri(cx + (hh(k, 3, sem) - 0.5) * w + Math.sin(t * 3 + k) * 2), y = ri(cy - u * hgt); R.pset(x, y, u > 0.7 ? mez(c, K, 0.3) : c); if (u < 0.3) R.pset(x, y - 1, c); } };
// una columna de luz cálida tramada (x0–x1), de y0 a y1, que se enciende con a
const columna = (cx, w, y0, y1, a, t) => { if (a <= 0) return; for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) for (let x = ri(cx - w); x <= ri(cx + w); x++) { const g = (1 - Math.abs(x - cx) / w) * a * (0.65 + 0.35 * Math.sin(y * 0.15 - t * 4)); if (g > di(x, y) * 0.9) R.pset(x, y, mez(R.pget(x, y), g > 0.6 ? H('#fffbe8') : H('#ffe6a8'), 0.8 * Math.min(1, g + 0.3))); } };
// un pájaro (dos alas en V que baten)
const pajaro = (x, y, t, c = K, k = 0) => { const a = Math.sin(t * 10 + k * 1.7) > 0 ? -1 : 1; R.pset(ri(x), ri(y), c); R.pset(ri(x) - 1, ri(y) + a, c); R.pset(ri(x) + 1, ri(y) + a, c); R.pset(ri(x) - 2, ri(y) + a * 2 - (a > 0 ? 1 : 0), c); R.pset(ri(x) + 2, ri(y) + a * 2 - (a > 0 ? 1 : 0), c); };
// una cabra pequeña (de perfil, dir), que mastica
const cabra = (x, y, t, dir = 1, c = RAM('#2a2420', '#5a4a3e', '#8a7a68')) => { const m = Math.sin(t * 6) > 0 ? 1 : 0, X = (i) => ri(x + i * dir);
  for (let i = -6; i <= 5; i++) for (let j = -7; j <= -3; j++) R.pset(X(i), y + j, j === -7 || i === -6 || i === 5 ? c[0] : j === -6 ? c[2] : c[1]);
  for (const i of [-5, -3, 2, 4]) { R.pset(X(i), y - 2, c[0]); R.pset(X(i), y - 1, c[0]); R.pset(X(i), y, c[0]); }
  for (let i = 5; i <= 9; i++) for (let j = -11 + m; j <= -7 + m; j++) R.pset(X(i), y + j, (i === 9 || j === -11 + m) ? c[0] : c[1]);
  R.pset(X(8), y - 9 + m, K); R.pset(X(6), y - 12 + m, c[0]); R.pset(X(5), y - 13 + m, c[0]); R.pset(X(9), y - 6 + m, c[2]); R.pset(X(-7), y - 7 + (Math.sin(t * 3) > 0 ? 0 : -1), c[0]); };
// una gallina que picotea
const gallina = (x, y, t, dir = 1, k = 0) => { const p = Math.sin(t * 4 + k * 2) > 0.5 ? 2 : 0, X = (i) => ri(x + i * dir), C1 = H('#c87a3a'), C2 = H('#e8b070');
  for (let i = -3; i <= 2; i++) for (let j = -5; j <= -2; j++) R.pset(X(i), y + j, i === -3 || j === -5 ? K : j === -4 ? C2 : C1);
  R.pset(X(-4), y - 6, K); R.pset(X(-4), y - 5, C1); for (let j = 0; j < 3; j++) { R.pset(X(3), y - 6 + j + p, j === 0 ? H('#d83a2a') : C1); }
  R.pset(X(4), y - 5 + p, H('#e8a030')); R.pset(X(3), y - 5 + p, K); R.pset(X(-1), y - 1, H('#e8a030')); R.pset(X(1), y - 1, H('#e8a030')); };
// un ratón pequeño
const raton = (x, y, t, dir = 1) => { const X = (i) => ri(x + i * dir), c = H('#7a6a5e'); for (let i = -3; i <= 2; i++) { R.pset(X(i), y - 1, c); R.pset(X(i), y - 2, i > -2 && i < 2 ? H('#9a8a7c') : c); } R.pset(X(3), y - 2, c); R.pset(X(4), y - 1, H('#e8a0a0')); R.pset(X(1), y - 3, c); R.pset(X(2), y - 2, K);
  for (let i = 1; i <= 4; i++) R.pset(X(-3 - i), y - 1 - (Math.sin(t * 8 + i) > 0 ? 1 : 0) * (i > 2 ? 1 : 0), H('#c09090')); if (Math.floor(t * 10) % 2) { R.pset(X(-2), y, K); R.pset(X(1), y, K); } else { R.pset(X(-1), y, K); R.pset(X(2), y, K); } };
// una polilla que da vueltas a una luz
const polilla = (cx, cy, t, r = 7) => { const a = t * 3.1, x = ri(cx + Math.cos(a) * r + Math.sin(t * 7) * 2), y = ri(cy + Math.sin(a * 1.3) * r * 0.6); R.pset(x, y, H('#e8dcc0')); R.pset(x + (Math.sin(t * 30) > 0 ? 1 : -1), y, H('#b8a888')); };
// la llama de una lámpara de aceite con su halo tramado
const llama = (x, y, t, r = 22) => { const f = Math.sin(t * 13) + Math.sin(t * 7.3) * 0.6; R.halo(x, y, r + f, [H('#5a3418'), H('#8a5222'), H('#c07a2a'), H('#e8a040')], 0.9);
  const hgt = 5 + ri(f * 0.8); for (let j = 0; j < hgt; j++) { const w = j < 2 ? 1 : j < hgt - 2 ? 1 : 0, s = ri(Math.sin(t * 9 + j) * (j / hgt)); for (let i = -w; i <= w; i++) R.pset(x + i + s, y - j, j < 2 ? H('#fff4c0') : j < hgt - 2 ? H('#ffc040') : H('#e87020')); } };
// un número que aparece con un salto (escala 1 o 2 por tam)
const cifra = (txt, x, y, t, a, o = {}) => { if (t < a) return; const s = pop(t, a, 0.25); R.numero(String(txt), x, ri(y - 3 * s), { centro: true, ...o }); };
const icono = (ic, x, y, t, a, c = H('#fff4c0'), e = 2) => { if (t < a) return; R.icono(ic, x, ri(y - 3 * pop(t, a, 0.2)), c, K, e); };
// ── piezas propias del grupo S3 (montes, suelos, muros, casas, olivos, agua, ángeles, gigantes, lluvia) ──
const NOCHE = RAM('#05071a', '#0a0e2c', '#111840', '#1a2456', '#26326a', '#34427e');
const ATARD = RAM('#2a2050', '#46306a', '#723e72', '#a8506c', '#d8705e', '#f0985c', '#f8c272', '#fce4a0');
const TIERRA = RAM('#1e160e', '#34261a', '#4e3a24', '#6a5030', '#86683c', '#a4844c', '#c0a060');
const HIERBA = RAM('#141c10', '#22301a', '#344422', '#4a5a2c', '#647236', '#828a44');
const CALIZA = RAM('#2a1e16', '#4a3626', '#6e5238', '#927050', '#b48e66', '#d0ac80', '#e8c89a');
const BASALT = RAM('#120e10', '#1e1a1c', '#2e2828', '#403836', '#544a44', '#6a5e52');
const MADER = RAM('#1a0e06', '#2e1a0c', '#4a2c14', '#68401e', '#88582a', '#a8743a', '#c49250');
const ADOBE = RAM('#3a2416', '#5a3a22', '#7e5632', '#a07444', '#be9258', '#d6ae72', '#e8c890');
const OLIVA = RAM('#141a10', '#232c18', '#344024', '#4a5832', '#647046', '#84905e', '#a8b07e');
const MONTEV = RAM('#24203c', '#322c50', '#423a64', '#564c78', '#6c608c', '#8a7ca4');
const NIEVE = RAM('#7a7aa4', '#9a98c0', '#bcb8d8', '#dcd8ec', '#f4f2fa');
const LUZ = RAM('#3a4a8a', '#6a7ec0', '#a8b8e8', '#d8e4ff', '#f6f8ff');
const B = () => R.buf;
// el tono de un píxel (0–255): para atenuar solo lo que brilla
const lum = (c) => ((c & 255) + ((c >>> 8) & 255) + ((c >>> 16) & 255)) / 3;
const atenua = (x0, y0, x1, y1, u, c = H('#1c2244'), umbral = 120) => { if (u <= 0) return; for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) { const p = R.pget(x, y); if (lum(p) > umbral && di(x, y) < u * 1.2) R.pset(x, y, mez(p, c, Math.min(0.85, u * 0.8))); } };
// un monte: la cresta pts (izquierda → derecha) cerrada hasta yb; luz por la izquierda de la cumbre; nieve por encima de ny
const monte = (pts, yb, ram, nieve, ny, sem = 1) => {
  let cx = pts[0][0], cy = 999; for (const [x, y] of pts) if (y < cy) { cy = y; cx = x; }
  const n = ram.length - 1, P = [...pts, [pts[pts.length - 1][0], yb], [pts[0][0], yb]];
  R.poligono(P, (x, y) => {
    const lado = x < cx ? 1 : -1, barranco = Math.sin(x * 0.21 + Math.sin(y * 0.13 + sem) * 2) > 0.82 ? -1.1 : 0;
    const v = n * (0.5 + 0.28 * lado) - (y - cy) / Math.max(8, yb - cy) * 1.3 + (hh(x >> 1, y >> 1, sem) - 0.5) * 1.1 + (hh(x >> 3, y >> 2, sem + 1) - 0.5) * 0.9 + barranco;
    if (nieve && y < ny + (hh(x >> 1, 0, sem + 2) - 0.5) * 8 + Math.sin(x * 0.3 + sem) * 3) return rampa(nieve, v * (nieve.length - 1) / n + 0.6 + (barranco ? -0.8 : 0), x, y);
    return rampa(ram, v, x, y);
  });
  for (let i = 0; i + 1 < pts.length; i++) R.linea(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], (x, y) => mez(R.pget(x, y), H('#fff4ec'), x < cx ? 0.35 : 0.1));
};
// una banda de suelo con textura (de y0 a y1), más clara arriba
const sueloB = (y0, y1, ram, sem = 4, x0 = 0, x1 = 319, f = null) => { const n = ram.length - 1; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
  let v = n * (0.62 - 0.32 * (y - y0) / Math.max(1, y1 - y0)) + (hh(x >> 1, y, sem) - 0.5) * 1.4 + (hh(x >> 3, y >> 1, sem + 1) - 0.5) * 0.9; if (f) v += f(x, y); R.pset(x, y, rampa(ram, v, x, y)); } };
// piedras sueltas (borde oscuro, cuerpo y luz arriba a la izquierda)
const piedras = (x0, y0, x1, y1, n, sem, ram = RAM('#2a2420', '#5a5048', '#8a7e70', '#b8aa98')) => { for (let k = 0; k < n; k++) {
  const x = ri(x0 + hh(k, 1, sem) * (x1 - x0)), y = ri(y0 + hh(k, 2, sem) * (y1 - y0)), w = 1 + ri(hh(k, 3, sem) * 3), hgt = Math.max(1, ri(w * 0.6));
  for (let j = -hgt; j <= 0; j++) for (let i = -w; i <= w; i++) { if ((i * i) / (w * w + 0.1) + (j * j) / (hgt * hgt + 0.1) > 1.15) continue; R.pset(x + i, y + j, j === 0 || i === w ? ram[0] : (j === -hgt || i === -w) ? ram[3] : ram[2]); }
  R.pset(x + w + 1, y, ram[0]); } };
// matas de hierba que se mecen (con t; t = 0 en el búfer)
const matas = (x0, y0, x1, y1, n, t, sem, ram = HIERBA) => { for (let k = 0; k < n; k++) {
  const x = ri(x0 + hh(k, 1, sem) * (x1 - x0)), y = ri(y0 + hh(k, 2, sem) * (y1 - y0)), alto = 2 + ri(hh(k, 3, sem) * 4), m = Math.sin(t * 2.2 + k * 0.7) * 0.8;
  for (let b = -2; b <= 2; b++) { const tip = ri(x + b + m * (alto / 4) + b * 0.4); R.linea(x + b, y, tip, y - alto + Math.abs(b), (xx, yy) => yy < y - alto * 0.6 ? ram[5] : yy < y - 1 ? ram[3] : ram[1]); } } };
// muro de sillares; luz(x, y) suma luz (0–2)
const sillares = (x0, y0, x1, y1, ram, bw, bh, luz, sem = 5) => { const n = ram.length - 1; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
  const fila = Math.floor((y - y0) / bh), ly = (y - y0) % bh, off = (fila % 2) * (bw >> 1) + ri(hh(fila, 0, sem) * 5), bx = ((x - x0 + off) % bw + bw) % bw, bloque = Math.floor((x - x0 + off) / bw);
  let v = n * 0.45 + (luz ? luz(x, y) : 0) + (hh(x >> 1, y >> 1, sem) - 0.5) * 0.8 + (hh(bloque, fila, sem + 1) - 0.5) * 0.9;
  if (ly === 0 || bx === 0) v -= 1.6; else if (ly === 1 || bx === 1) v += 0.6; else if (ly === bh - 1 || bx === bw - 1) v -= 0.6;
  if (hh(x, y, sem + 2) < 0.025) v -= 1.2; R.pset(x, y, rampa(ram, v, x, y)); } };
// tablas de madera (horizontales) con vetas, juntas y clavos
const tablas = (x0, y0, x1, y1, ram, alto = 6, luz = null, sem = 6) => { const n = ram.length - 1; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
  const tb = Math.floor((y - y0) / alto), ly = (y - y0) % alto, veta = Math.sin((x + hh(tb, 0, sem) * 90) * 0.09 + Math.sin(x * 0.03 + tb) * 2.5 + ly * 0.9);
  let v = n * 0.5 + veta * 0.55 + (hh(x >> 2, y, sem + 1) - 0.5) * 0.6 + (hh(tb, 1, sem) - 0.5) * 0.8 + (luz ? luz(x, y) : 0);
  if (ly === 0) v -= 1.8; else if (ly === 1) v += 0.7; if (((x - x0 + tb * 37) % 71) === 0) v -= 1.5;
  if (((x - x0 + tb * 37) % 71) === 4 && ly === 2) v += 2; R.pset(x, y, rampa(ram, v, x, y)); } };
// enlucido de adobe con desconchones que dejan ver los ladrillos, manchas y grietas
const adobe = (x0, y0, x1, y1, ram, luz = null, sem = 7) => { const n = ram.length - 1; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
  let v = n * 0.55 + (hh(x >> 1, y >> 1, sem) - 0.5) * 0.7 + (hh(x >> 4, y >> 3, sem + 1) - 0.5) * 0.8 + (luz ? luz(x, y) : 0);
  const des = hh(x >> 3, y >> 2, sem + 2) > 0.9; if (des) { const ly = y % 5, bx = (x + (Math.floor(y / 5) % 2) * 5) % 10; v -= 0.8; if (ly === 0 || bx === 0) v -= 1.4; }
  if (y > y1 - 6) v -= (y - (y1 - 6)) * 0.18; R.pset(x, y, rampa(ram, v, x, y)); }
  for (let k = 0; k < (x1 - x0) * (y1 - y0) / 900; k++) { let x = ri(x0 + hh(k, 1, sem) * (x1 - x0)), y = ri(y0 + hh(k, 2, sem) * (y1 - y0)); for (let s = 0; s < 6; s++) { R.pset(x, y, mez(R.pget(x, y), K, 0.45)); x += hh(k, s, 3) > 0.5 ? 1 : 0; y += 1; } } };
// una casa de adobe pequeña de fondo (x: izquierda, suelo; w, h): azotea con pretil, vigas que asoman, puerta y ventana
const casa = (x, suelo, w, hgt, o = {}) => { const top = suelo - hgt, ram = o.ram ?? ADOBE, lado = o.lado ?? 0.3;
  for (let y = top; y <= suelo; y++) for (let xx = x; xx <= x + w; xx++) { const v = (ram.length - 1) * 0.55 + (xx - x < w * 0.7 ? lado * 2 : -0.9) + (hh(xx >> 1, y >> 1, 21) - 0.5) * 0.7 - (y - top) / hgt * 0.4; R.pset(xx, y, rampa(ram, v, xx, y)); }
  R.rect(x - 1, top - 2, x + w + 1, top, ram[ram.length - 1]); R.rect(x - 1, top + 1, x + w + 1, top + 1, ram[1]);
  for (let i = x + 3; i < x + w - 2; i += 6) { R.pset(i, top + 3, K); R.pset(i + 1, top + 3, MADER[3]); }
  if (o.puerta !== false) { const px = x + ri(w * (o.px ?? 0.3)), pw = Math.max(3, ri(w * 0.18)), ph = Math.min(hgt - 4, ri(hgt * 0.55)); R.rect(px, suelo - ph, px + pw, suelo, K); R.rect(px + 1, suelo - ph + 1, px + pw - 1, suelo, o.luzPuerta ? H('#e8a040') : MADER[1]); R.rect(px - 1, suelo - ph - 1, px + pw + 1, suelo - ph - 1, MADER[4]); }
  if (o.ventana !== false) { const vx = x + ri(w * 0.66), vy = top + ri(hgt * 0.3); R.rect(vx - 1, vy - 1, vx + 3, vy + 3, K); R.rect(vx, vy, vx + 2, vy + 2, o.luz ? H('#f8c860') : H('#1a120c')); if (o.luz) R.pset(vx, vy, H('#fff0b0')); }
  if (o.cantaro) { const cx = x + w - 4; R.disco(cx, top - 4, 2, K); R.disco(cx, top - 4, 1.4, H('#b8603a')); R.pset(cx - 1, top - 5, H('#e89a6a')); }
};
// un olivo (copa de plata verdosa en grumos, tronco retorcido); con t se mece
const olivo = (x, suelo, s, t, sem = 1) => { const m = Math.sin(t * 1.3 + sem) * 0.8 * s;
  R.poligono([[x - 2 * s, suelo], [x + 3 * s, suelo], [x + 2 * s, suelo - 6 * s], [x + 4 * s, suelo - 10 * s], [x + 1 * s, suelo - 12 * s], [x - 1 * s, suelo - 8 * s], [x - 3 * s, suelo - 4 * s]], (xx, yy) => rampa(RAM('#1e1610', '#3a2c20', '#5a4a36', '#7a6a52'), 1.6 + (xx < x ? 0.8 : -0.4) + (hh(xx, yy, sem) - 0.5) * 1.4, xx, yy));
  for (let k = 0; k < 7; k++) { const cx = x + (hh(k, 1, sem) - 0.45) * 14 * s + m, cy = suelo - 13 * s - hh(k, 2, sem) * 7 * s, r = (3 + hh(k, 3, sem) * 2.5) * s;
    R.disco(cx, cy, r + 0.6, K); }
  for (let k = 0; k < 7; k++) { const cx = x + (hh(k, 1, sem) - 0.45) * 14 * s + m, cy = suelo - 13 * s - hh(k, 2, sem) * 7 * s, r = (3 + hh(k, 3, sem) * 2.5) * s;
    R.disco(cx, cy, r, (xx, yy) => rampa(OLIVA, 3 + (cx - xx) / r * 0.9 + (cy - yy) / r * 1.3 + (hh(xx, yy, sem + 5) - 0.5) * 2.2, xx, yy)); }
};
// agua: bandas que se mueven, ondas y destellos (ram de lejos a cerca)
const agua = (x0, y0, x1, y1, t, ram, sem = 8, brillo = H('#f4f0e0')) => { const n = ram.length - 1; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
  const u = (y - y0) / Math.max(1, y1 - y0), on = Math.sin(x * (0.18 - u * 0.1) + t * 1.6 + y * 0.9) + Math.sin(x * 0.05 - t * 0.8 + y * 0.4) * 0.6;
  let v = n * (0.35 + 0.4 * u) + on * 0.5 + (hh(x >> 2, y, sem) - 0.5) * 0.5; R.pset(x, y, rampa(ram, v, x, y)); }
  for (let k = 0; k < (x1 - x0) / 8; k++) { const x = ri(x0 + ((hh(k, 1, sem) * (x1 - x0) + t * (6 + hh(k, 2, sem) * 8)) % (x1 - x0))), y = ri(y0 + 1 + hh(k, 3, sem) * (y1 - y0 - 2)); if (Math.sin(t * 3 + k) > 0.2) { R.pset(x, y, brillo); R.pset(x + 1, y, mez(brillo, ram[n], 0.5)); } } };
// juncos y eneas que se mecen
const juncos = (x0, x1, suelo, t, n, sem = 9, c = RAM('#1a2410', '#2e4018', '#4a6024', '#6a8034')) => { for (let k = 0; k < n; k++) {
  const x = ri(x0 + hh(k, 1, sem) * (x1 - x0)), alto = 10 + ri(hh(k, 2, sem) * 14), m = Math.sin(t * 1.8 + k * 0.9) * (alto / 8);
  R.linea(x, suelo, ri(x + m), suelo - alto, (xx, yy) => yy < suelo - alto * 0.7 ? c[3] : yy < suelo - alto * 0.3 ? c[2] : c[1]);
  if (k % 3 === 0) { const ex = ri(x + m * 0.85), ey = suelo - ri(alto * 0.85); R.rect(ex - 1, ey, ex, ey + 3, H('#5a3418')); R.pset(ex - 1, ey, H('#8a5a2a')); } } };
// un ángel de luz (silueta con alas, sin cara) y uno diminuto para las multitudes
const angel = (x, suelo, t, o = {}) => T.b_angelLuz(R, ri(x), ri(suelo), t, o);
const angelito = (x, y, t, k = 0, c = LUZ) => { x = ri(x); y = ri(y); const a = Math.sin(t * 7 + k * 1.3) > 0 ? 1 : 0;
  R.pset(x, y - 2, c[4]); R.pset(x, y - 1, c[3]); R.pset(x, y, c[3]); R.pset(x, y + 1, c[2]);
  R.pset(x - 1, y - 1 - a, c[2]); R.pset(x - 2, y - 2 + a, c[1]); R.pset(x + 1, y - 1 - a, c[2]); R.pset(x + 2, y - 2 + a, c[1]); };
// un gigante de espaldas, en silueta, lejos (x: centro, base: los pies, alto px); o.brazo 0–1 baja el brazo derecho a
// coger; o.agacha 0–1; o.clip(x, y) true donde NO se pinta (detrás de una loma); o.c, o.l (cuerpo y luz del borde)
const gigante = (x, base, alto, t, o = {}) => {
  const s = alto / 50, c = o.c ?? H('#4a4660'), cs = mez(c, K, 0.35), l = o.l ?? H('#e8b090'), ag = (o.agacha ?? 0) * 8 * s, br = o.brazo ?? 0, res = Math.sin(t * 1.1) * 0.6 * s;
  const clip = o.clip ?? (() => false), X = (i) => x + i * s, Y = (j) => base - j * s;
  const pinta = (P, col) => R.poligono(P, (xx, yy) => (clip(xx, yy) ? R.pget(xx, yy) : col));
  pinta([[X(-9), Y(0)], [X(-3), Y(0)], [X(-1), Y(22)], [X(-10), Y(22)]], cs); pinta([[X(3), Y(0)], [X(9), Y(0)], [X(10), Y(22)], [X(1), Y(22)]], cs);
  const hy = 22 + 0, cuello = 44 - ag / s + res / s;
  pinta([[X(-12), Y(hy)], [X(12), Y(hy)], [X(14), Y(cuello - 4)], [X(9), Y(cuello)], [X(-9), Y(cuello)], [X(-14), Y(cuello - 4)]], c);
  R.disco(X(0), Y(cuello + 4), 5.5 * s, (xx, yy) => (clip(xx, yy) ? R.pget(xx, yy) : c));
  // el brazo izquierdo cuelga; el derecho baja a coger (br)
  pinta([[X(-14), Y(cuello - 4)], [X(-11), Y(cuello - 5)], [X(-13), Y(hy - 6)], [X(-17), Y(hy - 5)]], cs);
  const mx = 14 + br * 10, my = cuello - 6 - br * 26; pinta([[X(11), Y(cuello - 3)], [X(14), Y(cuello - 5)], [X(mx + 3), Y(my)], [X(mx - 1), Y(my + 1)]], cs);
  R.disco(X(mx + 1), Y(my - 1), 2.2 * s, (xx, yy) => (clip(xx, yy) ? R.pget(xx, yy) : cs));
  // la luz del borde por la izquierda y arriba
  const x0 = ri(X(-20)), x1 = ri(X(28)), y0 = ri(Y(cuello + 11)), y1 = ri(base);
  const borde = [], esC = (p) => p === c || p === cs;
  for (let yy = Math.max(1, y0); yy <= Math.min(179, y1); yy++) for (let xx = Math.max(1, x0); xx <= Math.min(318, x1); xx++) { if (!esC(R.pget(xx, yy)) || clip(xx, yy)) continue; const izq = !esC(R.pget(xx - 1, yy)), arr = !esC(R.pget(xx, yy - 1)), izq2 = !esC(R.pget(xx - 2, yy)); if (izq || arr) borde.push([xx, yy, l]); else if (izq2) borde.push([xx, yy, mez(l, c, 0.5)]); }
  for (let yy = Math.max(0, y0); yy <= Math.min(179, y1); yy++) for (let xx = Math.max(1, x0); xx <= Math.min(318, x1); xx++) { const p = R.pget(xx, yy); if (esC(p) && !clip(xx, yy) && (hh(xx >> 1, yy >> 1, 9) - 0.5) * 0.6 + (xx - x) / (30 * s) * 0.5 > 0.25) R.pset(xx, yy, mez(p, K, 0.25)); }
  for (const [xx, yy, cc] of borde) R.pset(xx, yy, cc);
};
// lluvia en cortinas (de y0 a y1) que cae con t; inclinada
const lluvia = (x0, x1, y0, y1, t, n, c = H('#9ab0d0'), inc = 0.35, sem = 11) => { for (let k = 0; k < n; k++) {
  const x = x0 + hh(k, 1, sem) * (x1 - x0), v = 140 + hh(k, 2, sem) * 80, y = y0 + ((hh(k, 3, sem) * (y1 - y0) + t * v) % (y1 - y0));
  R.linea(ri(x - (y - y0) * inc), ri(y), ri(x - (y - y0) * inc - 2 * inc * 3), ri(y + 3), c); } };
// polvo que sube en remolino (cx, base; alto, u 0–1 cuánto ha subido)
const remolino = (cx, base, alto, t, u, n, ram = RAM('#6a5040', '#9a7a5a', '#c8a47a', '#e8cca0')) => { if (u <= 0) return; for (let k = 0; k < n; k++) {
  const f = (hh(k, 1, 31) + t * 0.25) % 1; if (f > u) continue; const yy = base - f * alto, r = 4 + f * 26 + Math.sin(t + k) * 2, a = t * 3 + k * 2.4 + f * 6;
  const xx = cx + Math.cos(a) * r, z = Math.sin(a); R.disco(xx, yy, 1 + hh(k, 2, 31) * 1.8 + f * 1.5, z > 0 ? ram[3] : z > -0.5 ? ram[2] : ram[1]); } };
// un sentado de lado en el suelo (sin muslos de banco): reusa sentado
// un número grande con su caja de luz (para «200», «5»…)
const numeroLuz = (txt, x, y, t, a, tam = 16) => { if (t < a) return; const s = pop(t, a, 0.3); R.numero(String(txt), x, ri(y - 4 * s), { centro: true, tam }); };
// destello de cuatro puntas
const destello = (x, y, r, c = H('#fff8e0')) => { x = ri(x); y = ri(y); for (let i = -r; i <= r; i++) { R.pset(x + i, y, Math.abs(i) > r / 2 ? mez(c, K, 0.4) : c); R.pset(x, y + i, Math.abs(i) > r / 2 ? mez(c, K, 0.4) : c); } };
// pétalos que caen (de x0–x1 desde y0), con t desde a
const petalos = (x0, x1, y0, y1, t, a, n, cols = RAM('#f8c0d0', '#fff0f4', '#f4a0b8')) => { if (t < a) return; for (let k = 0; k < n; k++) {
  const tt = t - a - hh(k, 1, 41) * 1.2; if (tt < 0) continue; const y = y0 + tt * (14 + hh(k, 2, 41) * 10); if (y > y1) continue; const x = x0 + hh(k, 3, 41) * (x1 - x0) + Math.sin(tt * 3 + k) * 4; R.pset(ri(x), ri(y), cols[k % 3]); if (k % 2) R.pset(ri(x) + 1, ri(y), cols[(k + 1) % 3]); } };
// humo que sube de una chimenea
const humito = (x, y, t, n = 6, c = RAM('#6a6070', '#8a8090', '#a8a0ac')) => { for (let k = 0; k < n; k++) { const u = (t * 0.22 + k / n) % 1, xx = x + Math.sin(u * 5 + k) * 2 + u * 6, yy = y - u * 24; R.disco(xx, yy, 1 + u * 2.2, c[Math.min(2, ri(u * 3))]); } };
// luciérnagas
const luciernagas = (x0, x1, y0, y1, t, n, sem = 13) => { for (let k = 0; k < n; k++) { const x = x0 + hh(k, 1, sem) * (x1 - x0) + Math.sin(t * 0.7 + k) * 6, y = y0 + hh(k, 2, sem) * (y1 - y0) + Math.cos(t * 0.9 + k * 2) * 4; if (Math.sin(t * 2.3 + k * 1.7) > 0.1) { R.pset(ri(x), ri(y), H('#f4ff90')); if (Math.sin(t * 2.3 + k * 1.7) > 0.8) { R.pset(ri(x) + 1, ri(y), H('#8aa040')); R.pset(ri(x) - 1, ri(y), H('#8aa040')); } } } };
// una gota de sudor (gag)
const gota = (x, y, t) => { const dy = (t * 3) % 1 * 3; R.pset(ri(x), ri(y + dy), H('#a8d8ff')); R.pset(ri(x), ri(y + dy) + 1, H('#6aa8e8')); R.pset(ri(x) - 1, ri(y + dy) + 1, H('#d8f0ff')); };
// repone un trozo del búfer fijo de un plano (lo que va delante: una jamba, un peñasco)
const reponer = (clave, x0, y0, x1, y1, f = null) => { const b = CAPAS.get(clave); if (!b) return; const D = R.buf; for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) { if (f && !f(x, y)) continue; const i = y * 320 + x; D[i] = b[i]; } };
// una espada (empuñadura en (x, y), hoja hacia el ángulo a, largo L); caliente 0–1 la pone al rojo
const espada = (x, y, a, L, caliente = 0, brilla = -1) => { const dx = Math.cos(a), dy = Math.sin(a), px = -dy, py = dx;
  const acero = (k) => mez([H('#5a6470'), H('#a8b4c0'), H('#e8f0f8')][k], [H('#8a2a10'), H('#e85a18'), H('#ffd060')][k], caliente);
  for (let s = 6; s <= L; s++) { const w = s > L - 4 ? 0 : 1; const cx = x + dx * s, cy = y + dy * s; R.pset(ri(cx - px * (w + 1)), ri(cy - py * (w + 1)), K); R.pset(ri(cx + px * (w + 1)), ri(cy + py * (w + 1)), K);
    for (let q = -w; q <= w; q++) R.pset(ri(cx + px * q), ri(cy + py * q), acero(q < 0 ? 2 : q === 0 ? 1 : 0)); if (brilla >= 0 && Math.abs(s - brilla * L) < 2) R.pset(ri(cx), ri(cy), H('#ffffff')); }
  R.pset(ri(x + dx * L), ri(y + dy * L), K);
  for (let q = -4; q <= 4; q++) { R.pset(ri(x + dx * 5 + px * q), ri(y + dy * 5 + py * q), q === -4 || q === 4 ? K : H('#c8a040')); R.pset(ri(x + dx * 6 + px * q), ri(y + dy * 6 + py * q), q === -4 || q === 4 ? K : H('#8a6a2a')); }
  for (let s = -2; s <= 4; s++) R.pset(ri(x + dx * s), ri(y + dy * s), s % 2 ? H('#5a3418') : H('#8a5a2a'));
  R.disco(x - dx * 3, y - dy * 3, 1.6, H('#c8a040')); };
// una pulsera de bronce (elipse) y el tarrito de pintura de ojos
const pulsera = (x, y, c = H('#e0b040')) => { for (let a = 0; a < 6.28; a += 0.2) { const xx = ri(x + Math.cos(a) * 5.5), yy = ri(y + Math.sin(a) * 2.2); R.pset(xx, yy + 1, K); R.pset(xx, yy, Math.sin(a) < 0 ? mez(c, H('#fff4c0'), 0.4) : mez(c, K, 0.3)); } R.pset(ri(x - 3), ri(y - 1), H('#fffbe0')); };
const tarrito = (x, y) => { R.rect(x - 3, y - 7, x + 3, y, K); R.rect(x - 2, y - 6, x + 2, y - 1, H('#2a3a7a')); R.pset(x - 2, y - 6, H('#6a8ae0')); R.pset(x - 1, y - 5, H('#4a6ac0')); R.rect(x - 1, y - 9, x + 1, y - 7, H('#c8a040')); R.linea(x, y - 9, x + 2, y - 13, H('#3a2a1a')); };
'''

HER = r'''
// ══ EN-HERMON ═════════════════════════════════════════════════════════════════════════════════════════════════════════
// ── H1 · la sala de los rollos (fondo local, −200): en «five» los cinco rollos saltan uno tras otro y sale «5»; en
// «gathered» el escriba los arrima y en «Enoch's name» una cinta roja los ata en un solo haz, que brilla ──
const arcoH1 = (x, y) => (y >= 50 ? x >= 130 && x <= 182 && y <= 92 : Math.hypot(x - 156, (y - 50) * 1.05) <= 26);
const h1Fijo = () => {
  const luz = (x, y) => Math.max(0, 1.6 - Math.hypot(x - 52, (y - 112) * 1.1) / 70) + Math.max(0, 1 - Math.hypot(x - 156, y - 70) / 120) * 0.8 - 0.6;
  sillares(0, 0, 319, 123, CALIZA, 26, 13, luz, 51);
  // la ventana en arco: el cielo de la tarde, el Hermón y las colinas (dentro del hueco)
  for (let y = 22; y <= 92; y++) for (let x = 128; x <= 184; x++) { if (!arcoH1(x, y)) continue;
    const mon = y > 74 - Math.max(0, 16 - Math.abs(x - 166) * 0.9) - (x < 150 ? 0 : 0), col = y > 82 + Math.sin(x * 0.2) * 1.5;
    let c = rampa(ATARD, 7 - (y - 22) / 70 * 5.5 + (hh(x >> 2, y >> 2, 52) - 0.5) * 0.4, x, y);
    if (mon) c = rampa(MONTEV, 3.5 + (166 - x) * 0.05 + (hh(x, y, 53) - 0.5), x, y);
    if (mon && y < 66) c = rampa(NIEVE, 2.6 + (166 - x) * 0.06, x, y);
    if (col) c = rampa(OLIVA, 2.4 + (hh(x >> 1, y, 54) - 0.5) * 1.6, x, y);
    R.pset(x, y, c); }
  R.disco(146, 74, 5, H('#fff0b0')); R.disco(146, 74, 3, H('#fffbe8'));
  for (let y = 20; y <= 96; y++) for (let x = 124; x <= 188; x++) { if (arcoH1(x, y)) continue; if (arcoH1(x - 3, y) || arcoH1(x + 3, y) || arcoH1(x, y + 3) || arcoH1(x, y - 3)) R.pset(x, y, x < 156 ? CALIZA[5] : CALIZA[2]); }
  R.rect(126, 92, 186, 97, CALIZA[6]); R.rect(126, 97, 186, 98, CALIZA[1]); R.rect(126, 92, 186, 92, H('#fff0d0'));
  // el tiesto con albahaca en el alféizar
  R.rect(170, 86, 178, 92, K); R.rect(171, 87, 177, 91, H('#b8603a')); for (let k = 0; k < 7; k++) R.pset(170 + k + (k % 2), 84 - (k % 3), OLIVA[4 + (k % 2)]);
  // los nichos de los rollos (x 10–106, y 18–96)
  const X0 = 10, Y0 = 20; R.rect(X0 - 3, Y0 - 3, X0 + 98, Y0 + 79, K); R.rect(X0 - 2, Y0 - 2, X0 + 97, Y0 + 78, MADER[4]);
  for (let fy = 0; fy < 3; fy++) for (let fx = 0; fx < 3; fx++) { const x0 = X0 + fx * 32, y0 = Y0 + fy * 26, x1 = x0 + 29, y1 = y0 + 23; R.rect(x0, y0, x1, y1, MADER[0]); R.rect(x0, y0, x1, y0 + 1, H('#0c0604'));
    const n = 3 + ((fx * 2 + fy) % 3); for (let k = 0; k < n; k++) { const cx = x0 + 6 + (k % 3) * 9, cy = y1 - 4 - (k > 2 ? 8 : 0); R.disco(cx, cy, 4, K); R.disco(cx, cy, 3.2, H(k % 2 ? '#dcc490' : '#c8a870')); R.disco(cx - 1, cy - 1, 1.2, H('#f4e4b8')); R.pset(cx, cy, H('#6a4a2a'));
      if ((k + fx) % 3 === 0) { R.rect(cx - 1, cy + 3, cx + 1, cy + 6, H('#a83a28')); } } }
  for (let fx = 0; fx <= 3; fx++) R.rect(X0 + fx * 32 - 2, Y0, X0 + fx * 32 - 1, Y0 + 77, MADER[fx === 0 ? 2 : 5]);
  for (let fy = 0; fy <= 3; fy++) R.rect(X0 - 2, Y0 + fy * 26 - 2, X0 + 97, Y0 + fy * 26 - 1, MADER[5]);
  // la cadena de la lámpara colgada (x 236)
  for (let y = 16; y < 58; y += 2) { R.pset(236, y, H('#6a5030')); R.pset(236, y + 1, H('#a88848')); }
  // dos jarras en una repisa y un manojo de cálamos colgado (x 250–300, por debajo de la zona de Atom)
  R.rect(246, 92, 306, 95, K); R.rect(247, 92, 305, 94, MADER[5]); R.rect(247, 92, 305, 92, MADER[6]);
  for (const [jx, jc] of [[258, '#b8603a'], [278, '#8a6a4a'], [294, '#c8a060']]) { R.disco(jx, 84, 6, K); R.disco(jx, 84, 5, H(jc)); R.rect(jx - 2, 74, jx + 2, 79, K); R.rect(jx - 1, 75, jx + 1, 79, H(jc)); R.pset(jx - 2, 82, H('#f8e0b0')); R.pset(jx - 3, 84, H('#f0c890')); }
  for (let k = 0; k < 5; k++) R.linea(252 + k * 3, 52, 248 + k * 4, 70, H(k % 2 ? '#c8a860' : '#a88848')); R.rect(248, 58, 266, 59, H('#a83a28'));
  // LA MESA: tablero en perspectiva (y 124–132) y frente de tablas (y 133–180), con un tapete de lana
  tablas(0, 124, 319, 132, MADER, 3, (x) => Math.max(0, 1 - Math.abs(x - 70) / 160), 55); R.rect(0, 124, 319, 124, MADER[6]);
  tablas(0, 133, 319, 179, MADER, 8, (x, y) => -0.8 + Math.max(0, 0.8 - Math.abs(x - 60) / 200), 56); R.rect(0, 133, 319, 134, K);
  for (let x = 62; x <= 258; x++) for (let y = 125; y <= 152; y++) { const banda = Math.floor((x - 62) / 7) % 4; let c = H(['#a83a28', '#d8a040', '#3a5a8a', '#e8dcc0'][banda]); if (y > 132) c = mez(c, K, 0.3 + (y - 133) * 0.01); if ((x + y) % 4 === 0) c = mez(c, K, 0.25); if (y === 152) c = K; R.pset(x, y, c); }
  for (let x = 63; x <= 257; x += 3) R.linea(x, 153, x + (x % 2), 157, H('#c8a060'));
  // el tintero, los cálamos y una tablilla con cera a la derecha; la lámpara de barro a la izquierda
  R.disco(284, 126, 5, K); R.disco(284, 126, 4, H('#3a3030')); R.disco(283, 124, 1.5, H('#6a6070')); R.linea(286, 120, 298, 110, H('#c8a860')); R.linea(287, 121, 300, 113, H('#a88848'));
  R.rect(270, 128, 312, 131, K); R.rect(271, 128, 311, 130, H('#6a4a2a')); R.rect(273, 128, 309, 129, H('#d8b868'));
  R.poligono([[40, 124], [66, 124], [62, 118], [44, 118]], K); R.poligono([[42, 123], [64, 123], [61, 119], [45, 119]], H('#a8603a')); R.rect(44, 119, 60, 119, H('#d89060'));
};
const ROLLOS = [96, 126, 156, 186, 216];
const h1 = (t) => {
  capa('h1', h1Fijo);
  // las golondrinas que cruzan la ventana y una nube que pasa (recortadas al hueco recto)
  R.recorte([131, 52, 181, 72]); nube3(((t * 5 + 120) % 100) + 100, 60, 18, RAM('#fce4a0', '#f0985c', '#a8506c'));
  for (let k = 0; k < 2; k++) pajaro(130 + ((t * 18 + k * 37) % 60), 58 + k * 6 + Math.sin(t * 3 + k) * 2, t, H('#2a1a20'), k); R.recorte(null);
  // el haz de la ventana con motas
  for (let k = 0; k < 14; k++) { const u = (t * 0.06 + hh(k, 1, 57)) % 1, x = ri(148 + hh(k, 2, 57) * 30 - u * 40), y = ri(98 + u * 26 + Math.sin(t + k) * 2); if (Math.sin(t * 2 + k) > -0.2) R.pset(x, y, H('#f8e0b0')); }
  llama(53, 117, t, 18); llama(236, 64, t, 20); R.rect(230, 58, 242, 62, K); R.rect(231, 59, 241, 61, H('#a8783a')); R.pset(232, 59, H('#e8c070'));
  polilla(236, 60, t, 9);
  // el ratón que corre por el nicho de abajo
  { const u = (t * 0.25) % 1; if (u < 0.6) raton(ri(16 + u / 0.6 * 80), 91, t, 1); }
  // el escriba detrás de la mesa (asoman cabeza y hombros): mira los rollos, los arrima en «gathered» y sonríe
  const empuja = tramo(t, @H(3.1), @H(3.9)), ex = ri(lerp(250, 232, empuja));
  R.recorte([0, 0, 319, 123]); R.actor(EN.escribaEN, ex, 131, t, { dir: -1, dedo: (t > @H(1.6) && t < @H(2.4)) || (empuja > 0 && empuja < 1), habla: t > @H(0.6) && t < @H(1.5) && parp(t, 8), sonrisa: t > @H(4.0), anda: empuja > 0 && empuja < 1 }); R.recorte(null);
  // los cinco rollos: saltan en «five» uno tras otro, se juntan en «gathered» y la cinta los ata en «name»
  const junta = ease(tramo(t, @H(3.22), @H(3.9))), ata = tramo(t, @H(3.85), @H(4.3)), brillo = tramo(t, @H(3.96), @H(4.3));
  if (brillo > 0) R.halo(156, 108, 46, [H('#6a4a24'), H('#a87a34'), H('#e0b048'), H('#fff0a0')], 0.5 + brillo * 0.6);
  ROLLOS.forEach((x0, k) => { const x = ri(lerp(x0, 132 + k * 12, junta)), salto = ri(6 * pop(t, @H(1.76) + k * 0.1, 0.3));
    T.d_rollo(R, x, 129 - salto, { escala: 2, t, semilla: k + 3, sombra: true, brillo: brillo * 0.6 }); });
  if (ata > 0) { const x0 = 120, x1 = ri(lerp(120, 192, ata)); R.rect(x0, 110, x1, 112, K); R.rect(x0, 110, x1, 111, H('#d83a2a')); if (ata >= 1) { R.disco(156, 113, 3, K); R.disco(156, 113, 2, H('#e84a3a')); R.linea(154, 115, 150, 122, H('#d83a2a')); R.linea(158, 115, 163, 121, H('#d83a2a')); } }
  if (brillo > 0) for (let k = 0; k < 8; k++) { const a = k / 8 * 6.28 + t * 1.5; destello(156 + Math.cos(a) * (36 + brillo * 6), 104 + Math.sin(a) * 22, 1 + (k % 2), H('#fff4c0')); }
  numeroLuz('5', 156, 64, t, @H(1.8));
};

// ── H2 · el redil al atardecer (fondo local): el padre de Enoc recoge el rebaño; en «darker» el cielo se oscurece y
// entran nubes de tormenta; en «father» el padre se vuelve y mira arriba: tres luces nuevas en el cielo ──
const h2Fijo = () => {
  cieloT(0, 108, RAM('#3a2a5a', '#5a3a6a', '#8a4a6a', '#c0606a', '#e88a5a', '#f4b46a', '#fcd890'), [40, 116, 120, 2]);
  estrellasF(56, 30, 61, [H('#c8b8e0'), H('#fff4e8')]);
  monte([[110, 118], [150, 104], [184, 92], [210, 82], [226, 77], [240, 80], [256, 76], [272, 84], [296, 94], [320, 100]], 118, MONTEV, RAM('#8a6a9a', '#c08aa8', '#f0b8c0', '#ffe0d8'), 88, 62);
  monte([[0, 108], [40, 102], [90, 106], [130, 112], [180, 110], [240, 114], [320, 108]], 134, OLIVA, null, 0, 64);
  for (let k = 0; k < 14; k++) olivo(10 + k * 23 + ri(hh(k, 1, 65) * 8), 120 + ri(hh(k, 2, 65) * 6), 0.5, 0, k);
  [[18, 128, 22, 14], [42, 126, 18, 12], [62, 129, 26, 16], [92, 127, 16, 11]].forEach(([x, s, w, hgt], k) => casa(x, s, w, hgt, { luz: true, cantaro: k % 2 === 0, puerta: k !== 1 }));
  // el suelo de la loma con hierba seca
  sueloB(128, 179, RAM('#1c1810', '#2e2818', '#463c22', '#62542c', '#7e6a36', '#9a8040', '#b4964a'), 66);
  piedras(0, 134, 319, 178, 60, 67); matas(0, 132, 319, 178, 70, 0, 68);
  // la cabaña de piedra con techo de ramas a la derecha (x 266–318)
  sillares(266, 120, 318, 150, BASALT, 10, 6, (x) => (x < 290 ? 1.4 : 0.4), 69);
  R.poligono([[260, 122], [324, 122], [314, 110], [272, 110]], (x, y) => rampa(RAM('#2a2010', '#4a3a1c', '#6a5428', '#8a7034', '#a88a44'), 2 + Math.sin(x * 0.7 + y) * 1 + (hh(x, y, 70) - 0.5) * 1.5, x, y));
  R.rect(282, 132, 292, 150, K); R.rect(283, 133, 291, 150, H('#e8a040')); R.rect(284, 134, 290, 140, H('#f8c860'));
  // el redil: la mitad de atrás del muro de piedra seca (elipse centro 196, 152; rx 72, ry 16)
  muroRedil(false);
};
// el muro del redil: delante = la mitad de delante (se pinta después de las ovejas)
const muroRedil = (delante) => { for (let a = 0; a < 360; a += 1) { const r = a * Math.PI / 180, s = Math.sin(r); if ((s > 0) !== delante) continue; if (delante && Math.cos(r) < -0.92) continue;
  const x = ri(196 + Math.cos(r) * 72), y = ri(152 + s * 16); for (let j = 0; j < 9; j++) { const pied = (Math.floor((a + j * 7) / 9) + j) % 3, v = 2.6 - j * 0.12 + (pied - 1) * 0.6 + (Math.cos(r) < 0 ? 0.6 : -0.4) + (j === 8 ? 1 : 0) - (((a + (j % 3) * 4) % 9) === 0 ? 1.4 : 0);
    R.pset(x, y - j, rampa(RAM('#2a2420', '#4a4038', '#6a5e50', '#8a7e6c', '#aa9e88'), v, x, y - j)); } } };
const h2 = (t) => {
  capa('h2', h2Fijo);
  nubes(t, [0, 40, 319, 100], RAM('#fcd890', '#e88a5a', '#8a4a6a'), [[10, 70, 50, 3], [150, 56, 40, 2], [260, 84, 60, 4]]);
  // «a much darker one»: el cielo se oscurece y entran las nubes de tormenta por la derecha
  const os = tramo(t, @H(6.3), @H(7.9)); if (os > 0) { tiñe(0, 0, 319, 118, H('#1a1430'), os * 0.5); nubes(t * 0.5 + 300 - os * 300, [0, 0, 319, 110], RAM('#5a5070', '#3a3250', '#221c34'), [[0, 40, 90, 0], [80, 60, 70, 0], [150, 34, 80, 0]]); }
  humito(288, 108, t);
  for (const [x, y] of [[29, 120], [56, 118], [80, 117]]) if (Math.sin(t * 5 + x) > -0.4) R.pset(x, y, H('#fff0a0'));
  // las tres luces nuevas, arriba (en «father»)
  const ls = tramo(t, @H(9.2), @H(10.2)); if (ls > 0) for (const [x, y, k] of [[150, 30, 0], [176, 24, 1], [198, 34, 2]]) { if (ls > k * 0.25) { R.halo(x, y, 6, [H('#3a3a6a'), H('#6a6aa0'), H('#a8a8e0'), H('#f0f0ff')], 1); angelito(x, y, t, k); } }
  // el rebaño entra en el redil por la puerta (x 126) y el perro detrás; el niño Enoc con su vara
  for (let k = 0; k < 6; k++) { const u = tramo(t, @H(4.7) + k * 0.55, @H(7.6) + k * 0.4), x = lerp(-30 - k * 14, 150 + (k % 3) * 26, ease(u)), y = lerp(166, 150 + (k % 2) * 4, tramo(u, 0.6, 1));
    if (u >= 1 || x > 128) { R.recorte([0, 0, 319, 158]); R.oveja(ri(x), ri(y), t, { dir: 1 }); R.recorte(null); } else R.oveja(ri(x), ri(y - Math.abs(Math.sin(t * 9 + k)) * 1), t, { dir: 1 }); }
  muroRedil(true);
  const ud = tramo(t, @H(5.6), @H(8.8)), xd = ri(lerp(-40, 104, ud)); R.perro(xd, 168, t, { dir: 1, anda: ud > 0 && ud < 1 });
  const un = tramo(t, @H(5.2), @H(8.6)), xn = ri(lerp(-50, 70, ease(un)));
  const n = R.actor(EN.ninoEN, xn, 170, t, { dir: 1, anda: un > 0 && un < 1, sostiene: true, sonrisa: un >= 1 });
  if (n && n.mano) { const [mx, my] = n.mano; R.linea(mx - 2, my + 6, mx + 6, my - 12, H('#5a3a1e')); R.linea(mx - 1, my + 6, mx + 7, my - 12, H('#8a5a2e')); }
  // la puerta del redil (cañizo) que el padre cierra en «father»
  const ci = ease(tramo(t, @H(8.4), @H(9.2))), gw = ri(lerp(2, 14, ci)); R.rect(124, 140, 124 + gw, 156, K); for (let x = 125; x < 124 + gw; x++) R.linea(x, 141, x, 155, x % 2 ? MADER[4] : MADER[2]); R.rect(125, 144, 124 + gw - 1, 145, MADER[5]); R.rect(125, 151, 124 + gw - 1, 152, MADER[5]);
  R.actor(EN.aldeanoEN, 104, 160, t, { dir: t < @H(8.9) ? -1 : 1, dedo: t > @H(5.8) && t < @H(6.8), habla: t > @H(5.8) && t < @H(7.0) && parp(t, 8), sostiene: t > @H(8.4) && t < @H(9.0) ? [126, 146] : false, sorpresa: t > @H(9.3), pal: { H: H('#9a9a98'), h: H('#c8c8c4') } });
  matas(0, 170, 60, 180, 10, t, 71); matas(270, 168, 319, 180, 10, t, 72);
};

// ── H3 · por encima de las nubes (fondo local, de noche): en «two hundred» se encienden las filas de luces aladas y sale
// «200»; en «look down» los de delante se asoman al agujero de las nubes por el que se ve la tierra con su aldea ──
const AGUJ = [206, 154, 72, 20];
const enAguj = (x, y) => ((x - AGUJ[0]) / AGUJ[2]) ** 2 + ((y - AGUJ[1]) / AGUJ[3]) ** 2 <= 1;
const nubeTop = (x) => 100 + Math.sin(x * 0.05) * 5 + Math.sin(x * 0.13 + 1) * 3 + Math.sin(x * 0.31) * 1.5;
const h3Fijo = () => {
  cieloT(0, 179, RAM('#04061a', '#080c28', '#0e1438', '#16204c', '#202e62', '#2e3e78'), [238, 62, 70, 1.4]);
  // la Vía Láctea en diagonal (de abajo a la izquierda hacia arriba al centro)
  for (let y = 0; y < 110; y++) for (let x = 0; x < 260; x++) { const d = Math.abs(y - (104 - x * 0.42)) / 1.1; if (d > 20) continue; const a = (1 - d / 20) * (0.22 + hh(x >> 2, y >> 2, 81) * 0.3); if (a > di(x, y) * 0.9) R.pset(x, y, mez(R.pget(x, y), H(hh(x, y, 82) > 0.6 ? '#8a84c8' : '#5a5aa0'), 0.55)); if (hh(x, y, 83) < 0.03 * (1 - d / 20)) R.pset(x, y, H('#e8ecff')); }
  estrellasF(100, 170, 84, [H('#8a94c8'), H('#f4f6ff')]);
  // la luna con sus mares
  R.halo(238, 62, 26, [H('#1a2650'), H('#26386a'), H('#3a4e86'), H('#56689e')], 1); R.disco(238, 62, 9, H('#f4f0dc')); R.disco(235, 59, 2.5, H('#d8d4bc')); R.disco(241, 65, 2, H('#d8d4bc')); R.disco(240, 58, 1.2, H('#e0dcc4'));
  // el mar de nubes: lomos iluminados por la luna desde arriba a la derecha
  const NB = RAM('#141a3a', '#1e2650', '#2c3668', '#3e4a82', '#56649c', '#7a88b8', '#a8b4d8', '#d4dcf0');
  for (let y = 88; y < 180; y++) for (let x = 0; x < 320; x++) { const top = nubeTop(x); if (y < top) continue;
    const lomo = Math.sin(x * 0.11 + Math.floor(y / 9) * 1.7) * Math.cos(y * 0.35), dd = y - top;
    let v = 5.2 - dd * 0.06 + lomo * 1.1 + (hh(x >> 1, y >> 1, 85) - 0.5) * 0.8 + (x - 120) * 0.004; if (dd < 2) v += 1.6; if ((y % 9) === 0 && lomo > 0.3) v -= 1.2; R.pset(x, y, rampa(NB, v, x, y)); }
  for (let k = 0; k < 18; k++) { const cx = 8 + k * 18 + hh(k, 1, 86) * 8, cy = nubeTop(cx) + 3, r = 6 + hh(k, 2, 86) * 6; R.disco(cx, cy, r, (x, y, d) => rampa(NB, 6.4 - d * 2 + (x - cx) / r * 0.8 - (y - cy) / r * 1.2 + (hh(x, y, 87) - 0.5) * 0.6, x, y)); }
  // el agujero: la tierra muy abajo (campos en parcelas, el río, la aldea, el Hermón pequeño)
  for (let y = AGUJ[1] - AGUJ[3]; y <= AGUJ[1] + AGUJ[3]; y++) for (let x = AGUJ[0] - AGUJ[2]; x <= AGUJ[0] + AGUJ[2]; x++) { if (!enAguj(x, y)) continue;
    const par = hh(Math.floor((x + y * 0.6) / 9), Math.floor(y / 5), 88); let c = rampa(RAM('#0e140e', '#16201a', '#1e2a1e', '#283622', '#34422a'), 1.4 + par * 2 + (hh(x, y, 89) - 0.5) * 0.8, x, y);
    if (Math.abs(y - (150 + Math.sin(x * 0.08) * 6 + (x - 206) * 0.05)) < 1) c = H('#4a6a9a');
    if (Math.abs(x - 170 - (y - 140) * 0.8) < 2 && y < 152) c = mez(c, H('#3a3a5e'), 0.6);
    const rim = ((x - AGUJ[0]) / AGUJ[2]) ** 2 + ((y - AGUJ[1]) / AGUJ[3]) ** 2; if (rim > 0.78) c = mez(c, y < AGUJ[1] ? H('#0a0e20') : H('#8a96c8'), (rim - 0.78) * 3);
    R.pset(x, y, c); }
};
const ALEROS = [[50, 132], [84, 137], [118, 130], [150, 138]];
const h3 = (t) => {
  capa('h3', h3Fijo);
  titilan(t, 96, 40, 91, H('#ffffff'));
  if (t > @H(12.3) && t < @H(13.2)) { const u = tramo(t, @H(12.3), @H(13.0)); R.linea(ri(40 + u * 90), ri(20 + u * 30), ri(30 + u * 90), ri(16 + u * 30), H('#f4f6ff')); }
  // la aldea de abajo: sus luces titilan; los jirones de niebla cruzan el agujero
  for (let k = 0; k < 7; k++) { const x = 196 + (k % 4) * 4 - 6, y = 146 + Math.floor(k / 4) * 3; if (Math.sin(t * 4 + k * 1.7) > -0.5) R.pset(x, y, H('#ffd070')); }
  for (let k = 0; k < 4; k++) { const x0 = ((t * (6 + k * 2) + k * 70) % 220) + 120; for (let i = 0; i < 26; i++) { const x = ri(x0 + i), y = ri(142 + k * 6 + Math.sin(i * 0.3 + k) * 2); if (enAguj(x, y) && (i + k) % 3) R.pset(x, y, mez(R.pget(x, y), H('#a8b4d8'), 0.5)); } }
  if (t > @H(13.6)) AT.anillo(R, 196, 148, 14, 6, t, tramo(t, @H(13.6), @H(14.1)));
  // las filas de luces aladas que se encienden en «two hundred» (de atrás adelante)
  for (let fila = 0; fila < 5; fila++) { const a = @H(11.0) + fila * 0.22; if (t < a) continue; const n = 10 + fila * 3;
    for (let k = 0; k < n; k++) { const x = 6 + (k + (fila % 2) * 0.5) * (140 / n) + fila * 3, y = 102 + fila * 5 + Math.sin(t * 2 + k + fila) * 0.8; angelito(x, y - (fila < 2 ? 0 : 0), t, k + fila * 20, fila < 2 ? RAM('#2a3468', '#4a5a98', '#7a8ac8', '#a8b8e8', '#d0dcff') : LUZ); } }
  numeroLuz('200', 92, 58, t, @H(11.2));
  // los cuatro de delante llegan deslizándose y en «look down» se asoman al agujero
  const mira = ease(tramo(t, @H(13.1), @H(13.9)));
  ALEROS.forEach(([x, s], k) => { const ll = ease(tramo(t, @H(10.8) + k * 0.15, @H(11.9) + k * 0.15)); angel(lerp(x - 70, x, ll) + mira * (10 + k * 4), s + mira * 3, t + k, { dir: 1, senala: mira > 0.3, alas: 1 - mira * 0.3 }); });
};

// ── H4 · la fiesta de la fuente al anochecer (fondo local): las muchachas bailan en corro, una llena el cántaro, el
// niño toca el tambor y el abuelo da palmas; arriba miran las luces aladas y en «come down» bajan como estelas ──
const h4Fijo = () => {
  cieloT(0, 134, RAM('#141a3a', '#22284e', '#3a3460', '#5a4068', '#8a5068', '#c06a60', '#e89a6a'), [30, 100, 90, 1.6]);
  estrellasF(60, 50, 92, [H('#8a88b8'), H('#f4f0ff')]);
  monte([[0, 92], [30, 86], [70, 90], [110, 84], [150, 88], [200, 82], [260, 88], [320, 84]], 110, RAM('#1a1630', '#262040', '#342a52', '#443662', '#584474'), null, 0, 93);
  for (let k = 0; k < 9; k++) { const x = 8 + k * 37, y = 92 + ri(hh(k, 1, 94) * 6); if (k % 3 !== 1) casa(x, y, 14, 7, { luz: true, puerta: false, ram: RAM('#2a1e2a', '#3e2c34', '#5a3e40', '#7a564c', '#966a58', '#a87a62', '#b88a6a') }); }
  // a la derecha, detrás de la higuera, la ladera con bancales y una casa
  monte([[210, 112], [250, 100], [290, 96], [320, 100]], 134, RAM('#141a12', '#1e2818', '#2a3620', '#36442a', '#445434'), null, 0, 120);
  for (let y = 100; y < 134; y += 5) for (let x = 222; x < 320; x++) if (R.pget(x, y) !== R.pget(x, 0) && hh(x >> 2, y, 121) > 0.3) R.pset(x, y, H('#121a10'));
  casa(286, 112, 22, 12, { luz: true, puerta: false, ram: RAM('#2a1e2a', '#3e2c34', '#5a3e40', '#7a564c', '#966a58', '#a87a62', '#b88a6a') });
  // el muro de contención de la fuente, con su nicho y el caño
  sillares(0, 96, 222, 132, CALIZA, 22, 9, (x, y) => -1.2 + Math.max(0, 1.4 - Math.abs(x - 90) / 60), 95);
  R.rect(0, 94, 222, 96, CALIZA[5]); R.rect(0, 96, 222, 96, CALIZA[1]);
  for (let y = 100; y <= 126; y++) for (let x = 74; x <= 108; x++) { const dentro = y > 110 ? true : Math.hypot(x - 91, (y - 110) * 1.1) < 17; if (!dentro) continue; R.pset(x, y, rampa(BASALT, 1.6 + (x - 91) * 0.03 + (hh(x, y, 96) - 0.5), x, y)); }
  R.rect(88, 114, 94, 117, K); R.rect(89, 115, 93, 116, H('#c8a040'));
  // la pila de piedra
  R.rect(56, 128, 126, 146, K); sillares(57, 129, 125, 145, CALIZA, 14, 8, () => 0.6, 97); R.rect(56, 128, 126, 129, CALIZA[6]);
  // la higuera de la derecha (copa x 222–278, y 50–108) y su tronco
  R.poligono([[244, 152], [256, 152], [254, 120], [262, 96], [252, 100], [246, 118], [238, 102], [236, 108], [244, 124]], (x, y) => rampa(RAM('#1a120c', '#2e2016', '#463222', '#5e4632'), 1.5 + (x < 250 ? 1 : -0.3) + (hh(x, y, 98) - 0.5) * 1.4, x, y));
  for (let k = 0; k < 16; k++) { const cx = 226 + hh(k, 1, 99) * 52, cy = 60 + hh(k, 2, 99) * 40, r = 7 + hh(k, 3, 99) * 5; R.disco(cx, cy, r + 0.8, K); }
  for (let k = 0; k < 16; k++) { const cx = 226 + hh(k, 1, 99) * 52, cy = 60 + hh(k, 2, 99) * 40, r = 7 + hh(k, 3, 99) * 5; R.disco(cx, cy, r, (x, y) => rampa(RAM('#0e1a0e', '#18281a', '#223a22', '#2e4e2a', '#3e6234', '#567a40'), 2.2 + (cx - x) / r * 0.6 + (cy - y) / r * 0.9 + (hh(x >> 1, y >> 1, 100) - 0.5) * 1.8, x, y)); }
  for (let k = 0; k < 10; k++) { const x = 230 + hh(k, 4, 99) * 44, y = 66 + hh(k, 5, 99) * 36; R.disco(x, y, 1.5, H('#5a2a4a')); R.pset(x - 1, y - 1, H('#9a5a7a')); }
  // la plaza de tierra batida con piedras, una estera con cántaros y una cesta de higos
  sueloB(132, 179, RAM('#1e1612', '#30241a', '#463424', '#5e4630', '#76583a', '#8a6a44'), 101);
  piedras(0, 140, 319, 179, 40, 102); matas(0, 150, 40, 179, 8, 0, 103); matas(286, 150, 319, 179, 8, 0, 104);
  for (let y = 168; y <= 176; y++) for (let x = 262; x <= 312; x++) R.pset(x, y, ((x >> 2) + (y >> 1)) % 3 === 0 ? H('#8a6a3a') : H('#b8944e'));
  for (const [x, c] of [[272, '#b8603a'], [286, '#8a5a3a'], [300, '#c87a4a']]) { R.disco(x, 166, 5, K); R.disco(x, 166, 4, H(c)); R.rect(x - 2, 158, x + 2, 161, K); R.pset(x - 2, 164, H('#f0b890')); }
};
const h4 = (t) => {
  capa('h4', h4Fijo);
  titilan(t, 60, 26, 105, H('#ffffff'));
  nubes(t, [0, 50, 319, 92], RAM('#e89a6a', '#a8506c', '#46306a'), [[0, 66, 60, 2.5], [130, 78, 44, 3.5], [220, 58, 54, 2]]); for (let k = 0; k < 3; k++) pajaro(((t * 12 + k * 60) % 360) - 20, 70 + k * 5 + Math.sin(t * 2 + k) * 2, t, H('#1a1428'), k);
  // el chorro del caño y las ondas de la pila
  for (let k = 0; k < 10; k++) { const u = (t * 2.2 + k / 10) % 1; R.pset(91 + ri(Math.sin(k) * 0.6), ri(118 + u * 12), u > 0.5 ? H('#a8d0f0') : H('#e8f4ff')); }
  for (let k = 0; k < 3; k++) { const r = ((t * 6 + k * 6) % 18); for (let a = 0; a < 6.28; a += 0.3) { const x = ri(91 + Math.cos(a) * r), y = ri(130 + Math.sin(a) * r * 0.2); if (x > 58 && x < 124) R.pset(x, y, H('#a8c8e0')); } }
  // el cordel de lámparas del muro a la higuera
  for (let k = 0; k <= 8; k++) { const u = k / 8, x = ri(120 + u * 112), y = ri(96 + Math.sin(u * Math.PI) * 12); if (k < 8) R.linea(x, y, ri(120 + (k + 1) / 8 * 112), ri(96 + Math.sin((k + 1) / 8 * Math.PI) * 12), H('#3a2a1a'));
    R.halo(x, y + 4, 8, [H('#3a2020'), H('#6a3a24'), H('#a85a2a'), H('#e8903a')], 0.8); R.rect(x - 1, y + 2, x + 1, y + 4, K); R.pset(x, y + 3, Math.sin(t * 9 + k) > 0 ? H('#fff0a0') : H('#ffc050')); }
  // las luces aladas arriba; en «come down» bajan como estelas detrás del monte
  const baja = (k) => ease(tramo(t, @H(17.42) + hh(k, 7, 106) * 1.2, @H(18.6) + hh(k, 7, 106) * 1.2));
  R.recorte([0, 16, 319, 95]);
  for (let k = 0; k < 26; k++) { const x0 = 104 + hh(k, 1, 106) * 120, y0 = 26 + hh(k, 2, 106) * 22 + Math.sin(t * 1.5 + k) * 1.2 + tramo(t, @H(15.2), @H(16.4)) * 3, b = baja(k), y = y0 + b * 90, x = x0 + b * 20;
    if (b > 0 && b < 1) R.linea(ri(x), ri(y), ri(x - 4), ri(y - 12), (xx, yy) => mez(R.pget(xx, yy), H('#c8d4ff'), 0.6)); if (y < 95) angelito(x, y, t, k); }
  R.recorte(null);
  luciernagas(200, 300, 80, 140, t, 8);
  // la muchacha que llena el cántaro en el caño
  const ag = R.actor(EN.aldeanaEN, 112, 150, t, { dir: -1, sostiene: [96, 128], pal: { T: H('#4a7ab0'), t: H('#345a88') } });
  if (ag && ag.mano) { const [mx, my] = ag.mano; R.disco(mx - 2, my + 3, 4, K); R.disco(mx - 2, my + 3, 3, H('#b8603a')); R.rect(mx - 3, my - 2, mx - 1, my, K); R.pset(mx - 3, my + 1, H('#f0b080')); }
  // el corro de tres muchachas (de atrás adelante)
  const CO = [[H('#c84a3a'), H('#9a3428')], [H('#e8c040'), H('#b8902a')], [H('#4aa06a'), H('#347a4e')]];
  const cor = CO.map((c, k) => { const a = t * 1.7 + k * 2.094, x = 172 + Math.cos(a) * 24, s = 156 + Math.sin(a) * 5; return { x, s, dir: -Math.sin(a) > 0 ? 1 : -1, c, k }; }).sort((p, q) => p.s - q.s);
  for (const c of cor) R.actor(EN.aldeanaEN, ri(c.x), ri(c.s), t, { dir: c.dir, anda: true, sonrisa: true, brazos: Math.sin(t * 3.4 + c.k) > 0.5, salto: ri(Math.abs(Math.sin(t * 6.8 + c.k)) * 2), pal: { T: c.c[0], t: c.c[1] } });
  // el niño del tambor y el abuelo que da palmas
  R.disco(222, 158, 6, K); R.disco(222, 158, 5, H('#c89a5a')); R.rect(216, 158, 228, 164, K); R.rect(217, 158, 227, 163, H('#a8603a')); for (let x = 218; x <= 226; x += 2) R.pset(x, 161, H('#e8c070'));
  const gol = Math.abs(Math.sin(t * 7)); R.actor(EN.ninoEN, 204, 166, t, { dir: 1, sostiene: [219, ri(152 + gol * 3)], sonrisa: true });
  R.actor(EN.aldeanoEN, 262, 156, t, { dir: -1, dedo: Math.sin(t * 8) > 0, sonrisa: true, pal: { H: H('#a8a8a4'), h: H('#d0d0cc') } });
};

// ── H5 · el Hermón al atardecer (decorado vigilantes·hermon general): las doscientas luces bajan en espiral a la cima;
// el pastor que sube con sus cabras se para, se sorprende y las señala; su hijo llega corriendo ──
const h5 = (t) => {
  const o = { encuadre: 'hermon', angeles: ease(tramo(t, @H(19.9), @H(23.4))), corro: tramo(t, @H(22.6), @H(23.5)) };
  T.vigilantes(R, t, o);
  const u = ease(tramo(t, @H(19.85), @H(21.0))), x = ri(lerp(20, 96, u)), para = u >= 1;
  for (let k = 0; k < 2; k++) { const cx = ri(lerp(46 + k * 14, 122 + k * 16, ease(tramo(t, @H(19.85), @H(21.3))))); cabra(cx, 152 + k * 3, t, 1); }
  R.actor(EN.aldeanoEN, x, 151, t, { dir: 1, anda: !para && u > 0, sorpresa: para, dedo: t > @H(21.6), sostiene: !para ? true : false });
  const v = ease(tramo(t, @H(21.9), @H(22.9))); R.actor(EN.ninoEN, ri(lerp(-24, 72, v)), 154, t, { dir: 1, anda: v > 0 && v < 1, sorpresa: v >= 1 });
  T.vigilantesDelante(R, t, o);
};

// ── H6 · la cima de noche (vigilantes·hermon 'cima'): llegan tres más subiendo por la izquierda; en «swear» se dan las
// manos de luz y en «nobody» se enciende el anillo ──
const h6 = (t) => {
  const o = { encuadre: 'hermon', camara: 'cima', angeles: 1, corro: ease(tramo(t, @H(26.4), @H(27.5))) * 0.7 + ease(tramo(t, @H(28.3), @H(28.9))) * 0.3 };
  T.vigilantes(R, t, o);
  [44, 72, 100].forEach((x, k) => { const u = ease(tramo(t, @H(23.6) + k * 0.35, @H(25.0) + k * 0.35)); angel(lerp(-30 - k * 20, x, u), 152 - (1 - u) * 4, t + k, { dir: 1, senala: t > @H(26.5), alas: 0.7 + 0.3 * u }); });
  T.vigilantesDelante(R, t, o);
};

// ── H7 · la fila del juramento en la cresta (fondo local) — GAG: Atom se cuela en la fila, sonriente; en «reckless»
// el primero toca la piedra, que estalla en luz, y Atom («!») retrocede de puntillas hasta salir por la izquierda ──
const cresta = (x) => (x < 236 ? 160 - x * 22 / 236 : 138);
const h7Fijo = () => {
  cieloT(0, 134, RAM('#060718', '#0c0e2c', '#141844', '#1e2258', '#2a2c6a', '#3a387c'), null);
  for (let y = 0; y < 130; y++) for (let x = 40; x < 300; x++) { const d = Math.abs(y - (150 - x * 0.55)); if (d > 16) continue; const a = (1 - d / 16) * (0.2 + hh(x >> 2, y >> 2, 111) * 0.3); if (a > di(x, y)) R.pset(x, y, mez(R.pget(x, y), H('#7a72b8'), 0.45)); }
  estrellasF(130, 160, 112, [H('#8a90c0'), H('#ffffff')]);
  R.disco(46, 40, 8, H('#f4f0dc')); R.disco(50, 37, 7, H('#0c0e2c'));
  // los picos de abajo, con nieve azul, y la niebla
  monte([[0, 126], [26, 112], [48, 118], [80, 102], [104, 110], [140, 98], [170, 112], [210, 104], [246, 116], [290, 100], [320, 110]], 146, RAM('#141634', '#1e2046', '#2a2c58', '#383a6a', '#4a4c7e'), RAM('#5a5e90', '#7a80b0', '#a8acd4', '#d8dcf0'), 112, 113);
  for (let y = 120; y < 146; y++) for (let x = 0; x < 320; x++) { const a = (1 - Math.abs(y - 132) / 14) * (0.35 + Math.sin(x * 0.05 + y * 0.3) * 0.15); if (a > di(x, y)) R.pset(x, y, mez(R.pget(x, y), H('#5a6090'), 0.5)); }
  // la cresta nevada que sube hacia la piedra del juramento
  for (let x = 0; x < 320; x++) { const yt = ri(cresta(x)); for (let y = yt; y < 180; y++) { const dd = y - yt, sas = Math.sin(x * 0.4 + y * 1.3) > 0.85 ? -0.8 : 0; R.pset(x, y, rampa(RAM('#2a3060', '#3e4880', '#5a66a0', '#8a96c8', '#bcc6e4', '#e8eef8'), (dd < 2 ? 5 : 4.2 - dd * 0.05) + sas + (hh(x >> 1, y >> 1, 114) - 0.5) * 0.8, x, y)); } }
  piedras(0, 150, 319, 178, 26, 115, RAM('#141626', '#2a2c40', '#4a4c64', '#7a7c94'));
  // los ventisqueros (líneas de viento en la nieve), rocas grandes que asoman y un mojón de piedras a la izquierda
  for (let k = 0; k < 40; k++) { const x0 = ri(hh(k, 1, 118) * 300), y0 = ri(cresta(x0) + 6 + hh(k, 2, 118) * 30), w = 8 + ri(hh(k, 3, 118) * 18); for (let i = 0; i < w; i++) R.pset(x0 + i, y0 + ri(Math.sin(i * 0.3) * 1.2), H(i % 3 ? '#8a96c8' : '#f4f8ff')); }
  for (const [x, w, hg] of [[18, 16, 9], [132, 22, 8], [208, 14, 7], [300, 24, 12]]) { const y = ri(cresta(x)) + 10; R.poligono([[x - w / 2, y], [x - w / 2 + 3, y - hg], [x + 2, y - hg - 2], [x + w / 2, y - 2], [x + w / 2, y]], K); R.poligono([[x - w / 2 + 1, y], [x - w / 2 + 3, y - hg + 1], [x + 2, y - hg - 1], [x + w / 2 - 1, y - 2], [x + w / 2 - 1, y]], (xx, yy) => rampa(BASALT, 2.6 + (xx < x ? 1.2 : -0.4) + (hh(xx, yy, 119) - 0.5) * 1.2, xx, yy)); R.linea(x - w / 2 + 3, y - hg + 1, x + 2, y - hg - 1, H('#e8eef8')); }
  // la piedra del juramento: un menhir con un anillo tallado
  R.poligono([[250, 139], [270, 139], [268, 114], [262, 108], [254, 110], [251, 118]], K);
  R.poligono([[251, 138], [269, 138], [267, 115], [262, 109], [255, 111], [252, 119]], (x, y) => rampa(BASALT, 3 + (x < 260 ? 1.2 : -0.5) + (hh(x, y, 116) - 0.5) * 1.4, x, y));
  for (let a = 0; a < 6.28; a += 0.2) R.pset(ri(260 + Math.cos(a) * 4), ri(124 + Math.sin(a) * 5), H('#141010'));
  R.rect(246, 138, 274, 140, H('#e8eef8'));
};
const FILA = [40, 74, 108, 192, 226];
const h7 = (t) => {
  capa('h7', h7Fijo);
  titilan(t, 120, 30, 117, H('#ffffff'));
  for (let k = 0; k < 24; k++) { const x = ((t * (40 + k * 3) + k * 47) % 340) - 10, y = cresta(Math.max(0, Math.min(319, x))) - 1 - (k % 4); R.pset(ri(x), ri(y), H('#f4f8ff')); }
  const toca = t > @H(32.12), fl = tramo(t, @H(32.12), @H(32.9));
  // el anillo de la piedra brilla y estalla en «reckless»
  R.halo(260, 124, 10 + pop(t, @H(32.12), 0.8) * 24 + (toca ? 4 : 0), [H('#3a2a4a'), H('#8a4a5a'), H('#e8904a'), H('#fff0a0')], 0.6 + Math.sin(t * 3) * 0.1 + fl);
  for (let a = 0; a < 6.28; a += 0.2) R.pset(ri(260 + Math.cos(a) * 4), ri(124 + Math.sin(a) * 5), toca ? H('#fff0a0') : H('#c88a4a'));
  if (fl > 0 && fl < 1) chispas(260, 124, 30, 40, t, 20, H('#fff4c0'), 7);
  FILA.forEach((x, k) => angel(x + (k === 4 && toca ? 8 : 0), cresta(x) + 1, t + k * 0.7, { dir: 1, senala: (k === 4 && t > @H(31.9)) || t > @H(32.5), alas: 0.8 }));
  // ATOM: entra, se cuela en el hueco (x 150), sonríe; en «reckless» se asusta y retrocede de puntillas
  const ent = ease(tramo(t, @H(30.0), @H(31.3))), vuelve = tramo(t, @H(32.9), @H(35.8)), x = vuelve > 0 ? lerp(150, -26, vuelve) : lerp(-26, 150, ent);
  const paso = vuelve > 0 && vuelve < 1 ? Math.abs(Math.sin(t * 7)) * 2 : 0, susto = t > @H(32.2);
  AT.atom(R, ri(x), ri(cresta(Math.max(0, x + 7)) + 2 - paso), t, { s: 1, dir: 1, pose: (ent > 0 && ent < 1) || (vuelve > 0 && vuelve < 1) ? 'camina' : susto ? 'brazos' : 'quieto', cara: susto ? 'sorpresa' : ent >= 1 ? 'sonrisa' : 'normal' });
  if (susto && t < @H(33.4)) icono('!', ri(x) + 4, ri(cresta(x + 7)) - 40, t, @H(32.3), H('#ffe890'), 2);
  if (vuelve > 0 && vuelve < 1) gota(ri(x) + 15, ri(cresta(x + 7)) - 30, t);
};

// ── H8 · el patio de la boda al anochecer (fondo local): bajo el dosel, un Vigilante de luz y la novia; en «marry»
// llueven pétalos y los invitados dan palmas; a la derecha otro Vigilante dibuja estrellas en el aire para tres que
// escuchan en un banco; en «shouldn't know» las líneas se vuelven rojas, el niño «!» y la abuela de la puerta se enfada ──
const h8Fijo = () => {
  cieloT(0, 40, RAM('#0c1030', '#161a44', '#22264e', '#30305a'), null); estrellasF(36, 30, 131, [H('#8a8ab8'), H('#ffffff')]);
  adobe(0, 34, 319, 130, ADOBE, (x, y) => Math.max(0, 1.2 - Math.hypot(x - 160, y - 100) / 120) - 0.4 + Math.max(0, 0.8 - Math.hypot(x - 72, y - 62) / 40), 132);
  // la puerta con su cortina a rayas (interior oscuro)
  R.rect(144, 80, 174, 130, K); R.rect(146, 82, 172, 130, H('#1a120c')); R.rect(143, 78, 175, 80, MADER[5]);
  for (let y = 83; y < 130; y++) for (let x = 159; x <= 171; x++) R.pset(x, y, H(['#a83a28', '#e8c070', '#3a5a8a'][Math.floor((x - 159) / 3) % 3]));
  // la ventana encendida y el nicho con su lámpara
  R.rect(60, 52, 84, 72, K); R.rect(62, 54, 82, 70, H('#f0b858')); R.rect(62, 54, 82, 55, H('#fff0b0')); R.rect(71, 54, 72, 70, MADER[1]); R.rect(62, 61, 82, 62, MADER[1]);
  R.rect(104, 62, 118, 76, K); R.rect(105, 63, 117, 76, H('#2a1a10'));
  // el tapiz de rayas colgado (x 196–236)
  for (let y = 48; y <= 92; y++) for (let x = 196; x <= 236; x++) { let c = H(['#a83a28', '#d8a040', '#5a7a3a', '#e8dcc0', '#3a5a8a'][Math.floor((y - 48) / 5) % 5]); if ((x + y) % 5 === 0) c = mez(c, K, 0.25); if (x === 196 || x === 236) c = K; R.pset(x, y, c); }
  R.rect(194, 46, 238, 48, MADER[3]); for (let x = 197; x <= 235; x += 2) R.linea(x, 93, x, 96, H('#d8a040'));
  // el emparrado: vigas, hojas y racimos
  for (let x = 0; x < 320; x++) { R.pset(x, 34, MADER[1]); R.pset(x, 35, MADER[4]); R.pset(x, 36, MADER[3]); R.pset(x, 37, MADER[1]); }
  for (let k = 0; k < 7; k++) R.rect(10 + k * 50, 30, 13 + k * 50, 40, MADER[2]);
  for (let k = 0; k < 46; k++) { const x = ri(hh(k, 1, 133) * 316), y = 36 + ri(hh(k, 2, 133) * 10); if (x > 274 && y < 46) continue; R.disco(x, y, 2.5, OLIVA[3 + (k % 3)]); R.pset(x - 1, y - 1, OLIVA[6]); }
  for (let k = 0; k < 9; k++) { const x = 16 + k * 31, y = 44; if (x > 270) continue; for (let j = 0; j < 4; j++) for (let i = 0; i <= 3 - j; i++) { R.pset(x + i * 2 - (3 - j), y + j * 2, H('#5a2a5a')); R.pset(x + i * 2 - (3 - j) - 1, y + j * 2 - 1, H('#9a5a9a')); } }
  // el suelo de losas
  for (let y = 130; y < 180; y++) for (let x = 0; x < 320; x++) { const f = Math.floor((y - 130) / 10), lx = (x + f * 13 + ri(hh(f, 0, 134) * 9)) % 26, ly = (y - 130) % 10;
    let v = 3 + (hh(Math.floor((x + f * 13) / 26), f, 135) - 0.5) * 1.4 + (hh(x >> 1, y >> 1, 136) - 0.5) * 0.7 - (y - 130) * 0.012; if (lx === 0 || ly === 0) v -= 1.6; else if (ly === 1) v += 0.5; R.pset(x, y, rampa(CALIZA, v, x, y)); }
  // el dosel de la boda (postes y tela con flecos)
  for (const px of [26, 108]) { R.rect(px, 82, px + 2, 156, K); R.rect(px, 82, px + 1, 156, MADER[4]); }
  for (let y = 76; y <= 86; y++) for (let x = 22; x <= 114; x++) R.pset(x, y, y === 76 || y === 86 ? K : H(['#f4eee0', '#d8a040'][Math.floor((x - 22) / 8) % 2]));
  for (let x = 23; x <= 113; x += 3) { R.linea(x, 87, x, 90, H('#d8a040')); }
  // el banco de la derecha
  R.rect(184, 146, 248, 149, K); R.rect(185, 146, 247, 148, MADER[5]); R.rect(188, 150, 190, 156, MADER[2]); R.rect(242, 150, 244, 156, MADER[2]);
};
const ESTR = [[232, 60], [246, 54], [262, 64], [272, 78], [254, 86], [238, 80]];
const h8 = (t) => {
  capa('h8', h8Fijo);
  llama(111, 70, t, 12); polilla(72, 62, t, 10);
  for (let k = 0; k < 9; k++) { const x = 16 + k * 31; if (x <= 270) R.pset(x + ri(Math.sin(t * 2 + k)), 52, H('#3a6a2a')); }
  // los invitados, la novia y el Vigilante bajo el dosel
  const boda = t > @H(37.31);
  R.actor(EN.aldeanoEN, 4, 156, t, { dir: 1, dedo: boda && Math.sin(t * 9) > 0, sonrisa: boda });
  angel(56, 152, t, { dir: 1, senala: false, alas: 0.8 });
  R.actor(EN.cristianaEN, 68, 152, t, { dir: -1, sonrisa: true, salto: ri(2 * pop(t, @H(37.31), 0.4)), pal: { T: H('#f4eee0'), t: H('#d0c8b4'), A: H('#e8c060'), a: H('#c09a40') } });
  R.actor(EN.aldeanaEN, 114, 158, t, { dir: -1, dedo: boda && Math.sin(t * 9 + 1) > 0, sonrisa: boda, pal: { T: H('#4aa06a'), t: H('#347a4e') } });
  petalos(24, 112, 76, 156, t, @H(37.31), 40);
  // la abuela en la puerta, que se enfada en «shouldn't know»
  R.actor(EN.aldeanaEN, 150, 130, t, { dir: 1, enfado: t > @H(39.9), pal: { H: H('#a8a8a4'), h: H('#d0d0cc'), T: H('#5a3a5a'), t: H('#3e2840') } });
  // la lección: el Vigilante señala y las estrellas se unen con líneas (rojas en «shouldn't»)
  const ens = tramo(t, @H(38.17), @H(39.6)), malo = t > @H(39.65);
  angel(276, 152, t + 1, { dir: -1, senala: t > @H(37.9), alas: 0.9 });
  for (let k = 0; k < ESTR.length; k++) { const [x, y] = ESTR[k], on = ens * ESTR.length > k; if (!on) continue; destello(x, y, 3, malo ? H('#ff8a6a') : H('#e8f0ff'));
    if (k > 0) { const [a, b] = ESTR[k - 1], u = Math.min(1, ens * ESTR.length - k + 1); R.linea(a, b, ri(lerp(a, x, u)), ri(lerp(b, y, u)), malo ? H('#ff6a4a') : H('#d8e4ff')); R.linea(a, b + 1, ri(lerp(a, x, u)), ri(lerp(b, y, u)) + 1, malo ? H('#a82a2a') : H('#6a80c0')); } }
  sentado(EN.ninoEN, 192, 146, t, { dir: 1, sorpresa: malo, ropa: H('#e8dcc0') });
  sentado(EN.aldeanoEN, 212, 146, t, { dir: 1, sonrisa: ens > 0 && !malo, ropa: H('#a8885a') });
  sentado(EN.aldeanaEN, 232, 146, t, { dir: 1, sorpresa: malo, pal: { T: H('#c87a4a'), t: H('#a05a34') }, ropa: H('#c87a4a') });
  icono('!', 197, 104, t, @H(39.8), H('#ffe890'), 2);
};

// ── H9 · la aldea y la forja de Asael (decorado vigilantes·aldea): en «Asel» se le marca con la órbita; el aldeano trae
// un capazo de mineral y en «metal out of rock» lo echa al horno: el fuego ruge y el hierro se pone al rojo ──
const h9 = (t) => {
  const f = 0.04 + 0.26 * ease(tramo(t, @H(45.3), @H(46.3))), o = { encuadre: 'aldea', forja: f, asael: true };
  T.vigilantes(R, t, o);
  if (t > @H(42.6)) AT.anillo(R, 256, 132, 18, 26, t, tramo(t, @H(42.69), @H(43.3)));
  const u = ease(tramo(t, @H(41.3), @H(44.4))), x = ri(lerp(-16, 176, u)), echa = tramo(t, @H(44.75), @H(45.4));
  const a = R.actor(EN.aldeanoEN, x, 151, t, { dir: 1, anda: u > 0 && u < 1, sostiene: echa < 0.2 ? true : [x + 18, 124], sorpresa: t > @H(45.6) });
  if (a && a.mano && echa < 1) { const [mx, my] = a.mano; R.rect(mx - 6, my - 1, mx + 6, my + 5, K); R.rect(mx - 5, my, mx + 5, my + 4, H('#8a6a3a')); for (let i = -5; i <= 5; i += 2) R.pset(mx + i, my + 2, H('#6a4a24'));
    if (echa < 0.3) for (let k = 0; k < 5; k++) R.disco(mx - 4 + k * 2, my - 2, 1.5, H(k % 2 ? '#8a4a3a' : '#6a6060')); }
  if (echa > 0 && echa < 1) for (let k = 0; k < 6; k++) { const v = Math.min(1, echa * 1.3 - k * 0.05); if (v <= 0) continue; const px = lerp(x + 20, 286, v), py = lerp(122, 140, v) - Math.sin(v * Math.PI) * 18; R.disco(px, py, 1.6, H(k % 2 ? '#8a4a3a' : '#6a6060')); }
  if (t > @H(45.4)) chispas(286, 132, 14, 34, t, 14, H('#ffd060'), 21);
  const v = ease(tramo(t, @H(42.0), @H(43.2))); R.actor(EN.ninoEN, ri(lerp(40, 140, v)), 154, t, { dir: 1, anda: v > 0 && v < 1, sorpresa: t > @H(45.6), salto: ri(2 * pop(t, @H(45.7), 0.4)) });
  T.vigilantesDelante(R, t, o);
};

// ── H10 · el banco de la forja (fondo local): el herrero deja la ESPADA aún al rojo en «swords» (vapor); en «bracelets»
// caen tres pulseras y la mujer se prueba una; en «paint their eyes» aparece el tarrito y la muchacha se pinta los ojos ──
const h10Fijo = () => {
  sillares(0, 0, 319, 137, BASALT, 24, 12, (x, y) => Math.max(0, 2.6 - Math.hypot(x - 20, y - 110) / 60) + 0.3, 141);
  for (let y = 0; y < 60; y++) for (let x = 0; x < 320; x++) if (hh(x >> 2, y >> 1, 142) * (1 - y / 60) > 0.35 && di(x, y) < 0.5) R.pset(x, y, mez(R.pget(x, y), K, 0.4));
  // el horno de la izquierda (cúpula de barro y piedra)
  R.poligono([[-4, 137], [62, 137], [60, 104], [48, 82], [26, 74], [6, 78], [-4, 90]], (x, y) => rampa(RAM('#2a1610', '#4a2a1a', '#6a4026', '#8a5a34', '#a87444', '#c89058'), 2.4 + (x < 30 ? 0.6 : -0.4) + Math.max(0, 1.6 - Math.hypot(x - 30, y - 124) / 16) + (hh(x >> 1, y >> 1, 143) - 0.5) * 1.2, x, y));
  for (let y = 108; y <= 136; y++) for (let x = 14; x <= 46; x++) if (y > 120 || Math.hypot(x - 30, (y - 120) * 1.2) < 16) R.pset(x, y, K);
  // las herramientas colgadas (tenazas, martillos, una lima) y el estante con lingotes y el molde de espada
  R.rect(86, 40, 160, 42, MADER[3]); for (let x = 92; x < 160; x += 16) R.rect(x, 42, x + 1, 46, MADER[1]);
  R.linea(94, 46, 90, 76, H('#3a3a40')); R.linea(95, 46, 99, 76, H('#5a5a64')); R.linea(91, 76, 89, 82, H('#3a3a40')); R.linea(98, 76, 101, 82, H('#5a5a64'));
  R.rect(108, 46, 109, 70, MADER[4]); R.rect(104, 70, 114, 75, K); R.rect(105, 71, 113, 74, H('#6a6a74')); R.rect(105, 71, 113, 71, H('#a8a8b4'));
  R.rect(124, 46, 125, 66, MADER[4]); R.rect(121, 66, 128, 70, K); R.rect(122, 67, 127, 69, H('#7a7a84'));
  R.linea(140, 46, 140, 80, H('#5a5a64')); R.linea(141, 46, 141, 80, H('#9a9aa4')); R.rect(138, 46, 143, 52, MADER[3]);
  R.rect(176, 74, 262, 77, K); R.rect(177, 74, 261, 76, MADER[5]);
  for (let k = 0; k < 4; k++) { const x = 182 + k * 10; R.rect(x, 68, x + 7, 73, K); R.rect(x + 1, 69, x + 6, 72, H('#c8883a')); R.rect(x + 1, 69, x + 6, 69, H('#f0c070')); }
  R.rect(226, 64, 258, 73, K); R.rect(227, 65, 257, 72, H('#8a6a4a')); R.rect(230, 68, 254, 69, H('#3a2414')); R.rect(232, 66, 236, 71, H('#3a2414'));
  // un ventanuco alto con el cielo de la tarde
  R.rect(212, 20, 232, 40, K); for (let y = 22; y <= 38; y++) for (let x = 214; x <= 230; x++) R.pset(x, y, rampa(ATARD, 6.5 - (y - 22) / 16 * 3, x, y)); R.rect(221, 22, 222, 38, K);
  // el banco: tablero (y 118–126) y frente de tablas; un mandil de cuero colgado
  tablas(0, 138, 319, 146, MADER, 3, (x) => Math.max(0, 1.4 - Math.abs(x - 40) / 120) + 0.3, 144); R.rect(0, 138, 319, 138, MADER[6]);
  tablas(0, 147, 319, 179, MADER, 8, (x) => -0.9 + Math.max(0, 1 - Math.abs(x - 30) / 120), 145); R.rect(0, 147, 319, 148, K);
  for (const lx of [8, 150, 306]) { R.rect(lx, 149, lx + 6, 179, K); R.rect(lx + 1, 149, lx + 5, 179, MADER[2]); R.rect(lx + 1, 149, lx + 1, 179, MADER[4]); }
  for (let k = 0; k < 5; k++) { R.disco(60 + k * 9, 174 - (k % 2) * 3, 4, K); R.disco(60 + k * 9, 174 - (k % 2) * 3, 3, H(k % 2 ? '#6a6060' : '#8a4a3a')); R.pset(59 + k * 9, 172 - (k % 2) * 3, H('#b8a898')); }
  R.rect(196, 160, 218, 178, K); R.rect(197, 161, 217, 178, MADER[3]); R.rect(197, 164, 217, 165, H('#3a3a40')); R.rect(197, 174, 217, 175, H('#3a3a40')); R.rect(198, 161, 216, 162, H('#4a7a9a'));
  R.poligono([[262, 148], [286, 148], [288, 176], [260, 176]], K); R.poligono([[263, 149], [285, 149], [287, 175], [261, 175]], (x, y) => rampa(RAM('#2a1608', '#4a2a12', '#6a401e', '#8a5a2c'), 2 + (hh(x, y >> 1, 146) - 0.5) * 1.4 + (x < 268 ? 0.8 : 0), x, y));
  // virutas, una tenaza y un martillo en el tablero
  R.linea(270, 141, 300, 139, H('#3a3a40')); R.linea(271, 142, 301, 140, H('#7a7a84')); R.rect(296, 136, 304, 140, K); R.rect(297, 137, 303, 139, H('#6a6a74'));
  for (let k = 0; k < 14; k++) R.pset(ri(150 + hh(k, 1, 147) * 100), ri(139 + hh(k, 2, 147) * 6), H('#a8a8b4'));
  // hoces y un molde colgados más abajo, a la derecha
  for (const [hx, hy] of [[268, 92], [286, 98]]) { R.rect(hx, hy - 6, hx + 1, hy + 6, MADER[3]); for (let a = 0; a < 3.2; a += 0.15) R.pset(ri(hx + 2 + Math.cos(a - 1.6) * 7), ri(hy + 6 + Math.sin(a - 1.6) * 6 + 6), H(a < 1.6 ? '#a8a8b4' : '#6a6a74')); }
};
const h10 = (t) => {
  capa('h10', h10Fijo);
  // el fuego del horno, las chispas y el humo
  const ff = 0.6 + 0.4 * Math.sin(t * 9) * Math.sin(t * 3.3);
  R.halo(30, 126, 26 + ff * 4, [H('#4a1c10'), H('#8a3418'), H('#d8601c'), H('#ffa040')], 0.9);
  for (let y = 112; y <= 136; y++) for (let x = 16; x <= 44; x++) if (y > 120 || Math.hypot(x - 30, (y - 120) * 1.2) < 14) { const v = (136 - y) / 24 + Math.sin(x * 0.9 + t * 11) * 0.25 + (hh(x, y + ri(t * 20), 148) - 0.5) * 0.6; R.pset(x, y, v > 0.8 ? H('#3a1408') : v > 0.5 ? H('#c8401a') : v > 0.25 ? H('#f8902a') : H('#ffe070')); }
  chispas(30, 106, 16, 60, t, 12, H('#ffc060'), 31);
  // el herrero deja la espada en «swords»; la mujer se prueba una pulsera; la muchacha se pinta los ojos
  const deja = tramo(t, @H(46.0), @H(46.55)), coge = t > @H(48.9), pinta = t > @H(49.7);
  R.recorte([0, 0, 319, 137]);
  const he = R.actor(EN.aldeanoEN, 118, 147, t, { dir: -1, sostiene: deja < 1 ? [ri(lerp(110, 104, deja)), ri(lerp(128, 136, deja))] : false, dedo: deja >= 1 && t < @H(47.6), sonrisa: deja >= 1 });
  const mu = R.actor(EN.aldeanaEN, 190, 147, t, { dir: -1, sostiene: coge ? [180, ri(lerp(136, 124, tramo(t, @H(48.9), @H(49.3))))] : false, sonrisa: coge, pal: { T: H('#c84a5a'), t: H('#9a3444') } });
  const mc = R.actor(EN.aldeanaEN, 232, 147, t, { dir: -1, sostiene: pinta ? [226, ri(lerp(136, 124, tramo(t, @H(49.7), @H(50.1))))] : false, sonrisa: pinta, pal: { H: H('#2a1a14'), T: H('#e8c040'), t: H('#b8902a') } });
  R.recorte(null);
  // la ESPADA: en la mano del herrero y luego en el banco, del rojo al acero
  const cal = 1 - tramo(t, @H(46.55), @H(48.4));
  if (deja < 1 && he && he.mano) espada(he.mano[0], he.mano[1], Math.PI, 72, 1); else espada(104, 141, Math.PI, 72, cal, (t * 0.7) % 1);
  if (deja >= 1 && cal > 0) for (let k = 0; k < 12; k++) { const u = (t * 0.8 + k / 12) % 1; R.disco(40 + k * 5 + Math.sin(t * 2 + k) * 2, 136 - u * 30, 1 + u * 2, mez(H('#e8e8f0'), H('#5a5060'), u)); }
  // las tres pulseras caen en «bracelets» (una se va a la mano de la mujer)
  [146, 158, 170].forEach((x, k) => { const c = tramo(t, @H(48.45) + k * 0.12, @H(48.75) + k * 0.12); if (c <= 0) return; if (k === 2 && coge) return; const y = lerp(112, 141, ease(c)) - pop(t, @H(48.75) + k * 0.12, 0.2) * 3; pulsera(x, ri(y)); });
  if (coge && mu && mu.mano) { pulsera(mu.mano[0], mu.mano[1] - 2); if (Math.sin(t * 8) > 0.3) destello(mu.mano[0] + 4, mu.mano[1] - 5, 2); }
  // el tarrito de pintura de ojos en «paint their eyes»: sale con un destello; la muchacha moja el palito y se pinta
  if (t > @H(49.37)) { const s = pop(t, @H(49.37), 0.3); tarrito(212, 141 - ri(s * 3)); if (s > 0) destello(216, 128, 3); R.disco(222, 141, 3, K); R.disco(222, 140, 2, H('#3a5ab8')); }
  if (pinta && mc && mc.mano) { R.linea(mc.mano[0], mc.mano[1], mc.mano[0] - 2, mc.mano[1] - 5, H('#3a2a1a')); R.pset(mc.mano[0] - 2, mc.mano[1] - 5, H('#2a3a7a')); }
};

// ── H11 · el mismo regalo (fondo local, díptico): en medio, el lingote al rojo en el yunque; en «both» salen chispas a los
// dos cuadros; en «adorn» se enciende el de la izquierda (la mujer ante el espejo de bronce con sus pulseras) y en «war»
// el de la derecha (el centinela en la muralla, al rojo del ocaso, alza la espada) ──
const CI = [12, 50, 128, 126], CD = [192, 50, 308, 126];
const h11Fijo = () => {
  sillares(0, 0, 319, 162, BASALT, 26, 13, (x, y) => Math.max(0, 2 - Math.hypot(x - 160, y - 130) / 70), 151);
  sueloB(162, 179, TIERRA, 152); piedras(0, 164, 319, 179, 20, 153);
  // los dos marcos de madera
  for (const [x0, y0, x1, y1] of [CI, CD]) { R.rect(x0 - 4, y0 - 4, x1 + 4, y1 + 4, K); R.rect(x0 - 3, y0 - 3, x1 + 3, y1 + 3, MADER[4]); R.rect(x0 - 3, y0 - 3, x1 + 3, y0 - 2, MADER[6]); R.rect(x0 - 1, y0 - 1, x1 + 1, y1 + 1, K); }
  // IZQUIERDA: la habitación de la mujer (enlucido cálido, paño colgado, mesita con tarros, el espejo de bronce en su pie)
  adobe(CI[0], CI[1], CI[2], 112, ADOBE, (x, y) => 0.8 - Math.hypot(x - 90, y - 70) / 90, 154);
  for (let y = 112; y <= CI[3]; y++) for (let x = CI[0]; x <= CI[2]; x++) R.pset(x, y, rampa(CALIZA, 3.6 + (hh(x >> 1, y, 155) - 0.5) + (y % 6 === 0 ? -1 : 0), x, y));
  for (let y = 56; y <= 84; y++) for (let x = 20; x <= 40; x++) R.pset(x, y, H(['#3a5a8a', '#e8dcc0', '#3a5a8a', '#a83a28'][Math.floor((x - 20) / 5) % 4]));
  R.rect(22, 100, 46, 102, K); R.rect(23, 100, 45, 101, MADER[5]); R.rect(24, 103, 25, 112, MADER[2]); R.rect(43, 103, 44, 112, MADER[2]);
  for (const [x, c] of [[27, '#b8603a'], [34, '#5a8aa8'], [41, '#c8a040']]) { R.rect(x - 2, 94, x + 2, 99, K); R.rect(x - 1, 95, x + 1, 99, H(c)); }
  R.rect(103, 88, 104, 114, MADER[2]); R.rect(98, 113, 109, 114, MADER[3]); R.disco(104, 80, 10, K); R.disco(104, 80, 9, (x, y, d) => rampa(RAM('#6a4a1a', '#a8782a', '#d8a840', '#f8dc80', '#fff4c0'), 3.4 - d * 2 + (104 - x) * 0.08 + (80 - y) * 0.1, x, y));
  // DERECHA: la muralla y la torre al ocaso rojo, humo lejano
  for (let y = CD[1]; y <= CD[3]; y++) for (let x = CD[0]; x <= CD[2]; x++) R.pset(x, y, rampa(RAM('#3a1a2a', '#6a2430', '#a8342e', '#d8502a', '#f08a3a', '#f8c060'), 5.4 - (y - CD[1]) / 76 * 5 + (hh(x >> 2, y >> 2, 156) - 0.5) * 0.4, x, y));
  R.disco(222, 98, 8, H('#ffe080')); monte([[CD[0], 104], [220, 98], [252, 102], [CD[2], 96]], 108, RAM('#2a1420', '#3a1c2a', '#4a2434', '#5a2c3c'), null, 0, 157);
  sillares(CD[0], 104, CD[2], CD[3], RAM('#2a1a1a', '#3e2622', '#54362c', '#6a4636', '#80583e'), 12, 6, () => 0, 158);
  for (let x = CD[0]; x <= CD[2]; x += 8) R.rect(x, 99, x + 4, 104, RAM('#3e2622', '#54362c')[x % 16 ? 0 : 1]);
  sillares(272, 70, 296, 104, RAM('#2a1a1a', '#3e2622', '#54362c', '#6a4636', '#80583e'), 8, 5, (x) => (x < 282 ? 1 : 0), 159);
  for (let x = 270; x <= 298; x += 6) R.rect(x, 64, x + 3, 70, H('#3e2622')); R.rect(280, 82, 286, 94, K);
};
const h11 = (t) => {
  capa('h11', h11Fijo);
  const izq = ease(tramo(t, @H(53.2), @H(53.8))), der = ease(tramo(t, @H(54.6), @H(55.2)));
  // izquierda: la mujer ante el espejo, alza el brazo con las pulseras en «adorn»
  R.recorte(CI); const m = R.actor(EN.aldeanaEN, 80, 120, t, { dir: 1, sostiene: izq > 0 ? [96, ri(lerp(104, 92, izq))] : false, sonrisa: izq > 0.5, pal: { T: H('#c84a5a'), t: H('#9a3444') } });
  if (m && m.mano && izq > 0) { pulsera(m.mano[0], m.mano[1] + 2); pulsera(m.mano[0], m.mano[1] + 5, H('#c8902a')); if (Math.sin(t * 7) > 0) destello(m.mano[0] + 3, m.mano[1] - 3, 2); }
  R.recorte(null); if (izq < 1) tiñe(CI[0], CI[1], CI[2], CI[3], H('#0c0a14'), 0.6 * (1 - izq));
  // derecha: el centinela en el adarve alza la espada en «war»; el banderín ondea; humo lejano
  R.recorte(CD);
  for (const [hx, k] of [[214, 0], [238, 1], [302, 2]]) for (let j = 0; j < 8; j++) { const u = (t * 0.15 + j / 8 + k * 0.3) % 1; R.disco(hx + Math.sin(u * 4 + k) * 3 + u * 6, 100 - u * 40, 1 + u * 3, mez(H('#5a3a3a'), H('#a86a5a'), u)); }
  R.linea(284, 64, 284, 50, K); for (let i = 0; i < 12; i++) { const y = 51 + ri(Math.sin(t * 6 + i * 0.6) * 1.5); R.pset(285 + i, y, H('#e8c040')); R.pset(285 + i, y + 1, H('#b8283a')); R.pset(285 + i, y + 2, H('#e8c040')); }
  const s = R.actor(EN.aldeanoEN, 228, 101, t, { dir: 1, sostiene: [242, ri(lerp(92, 78, der))], sorpresa: false, pal: { A: H('#5a4a3a'), Q: H('#3e3228'), C: H('#5a4a3a'), c: H('#3e3228') } });
  if (s && s.mano) espada(s.mano[0], s.mano[1], -Math.PI / 2 + 0.25 * (1 - der), 22, 0, der > 0 ? (t * 1.3) % 1 : -1);
  R.recorte(null); if (der < 1) tiñe(CD[0], CD[1], CD[2], CD[3], H('#0c0a14'), 0.6 * (1 - der)); else tiñe(CD[0], CD[1], CD[2], CD[1] + 40, H('#e8302a'), 0.15 + 0.08 * Math.sin(t * 3));
  // el yunque con el lingote al rojo y las chispas que viajan a los dos cuadros en «both»
  R.rect(144, 146, 176, 170, K); R.rect(145, 147, 175, 170, MADER[3]); for (let y = 150; y < 170; y += 4) R.linea(146, y, 174, y + 1, MADER[2]);
  R.poligono([[136, 132], [184, 132], [178, 138], [170, 140], [170, 146], [150, 146], [150, 140], [142, 138]], K); R.poligono([[138, 133], [182, 133], [177, 137], [168, 139], [168, 145], [152, 145], [152, 139], [143, 137]], (x, y) => rampa(RAM('#1a1a20', '#2e2e36', '#4a4a54', '#6a6a76', '#9a9aa8'), 2.4 + (y < 135 ? 1.6 : 0) + (x < 160 ? 0.4 : -0.3), x, y));
  const gl = 0.7 + 0.3 * Math.sin(t * 5); R.halo(160, 128, 18, [H('#3a1a10'), H('#8a3418'), H('#d8601c'), H('#ffb040')], gl); R.rect(152, 126, 168, 131, K); R.rect(153, 127, 167, 130, H('#f8902a')); R.rect(153, 127, 167, 127, H('#ffe070'));
  for (const [dest, a] of [[[104, 80], @H(52.71)], [[242, 80], @H(53.0)]]) { const u = tramo(t, a, a + 0.6); if (u <= 0 || u >= 1) continue; for (let k = 0; k < 6; k++) { const v = Math.max(0, u - k * 0.04), x = lerp(160, dest[0], v), y = lerp(124, dest[1], v) - Math.sin(v * Math.PI) * 30; R.disco(x, y, 1.4, k === 0 ? H('#fff4c0') : H('#ffb040')); } }
  chispas(160, 124, 10, 26, t, 8, H('#ffd060'), 41);
};

// ── H12 · el portón de la forja (fondo local): Asael, de luz, le tiende la primera espada a un muchacho; él la coge y en
// «hold a sword» la alza: la hoja destella; un niño se asoma detrás de la jamba ──
const enArco12 = (x, y) => x >= 118 && x <= 202 && (y >= 74 ? y <= 150 : Math.hypot(x - 160, y - 74) <= 42);
const h12Fijo = () => {
  sillares(0, 0, 319, 150, BASALT, 22, 11, (x, y) => Math.max(0, 2.4 - Math.hypot(x, y - 120) / 90) + 0.2, 161);
  // por el portón: el valle al atardecer, tejados de la aldea y un olivo
  for (let y = 30; y <= 150; y++) for (let x = 116; x <= 204; x++) { if (!enArco12(x, y)) continue; let c = rampa(ATARD, 7 - (y - 30) / 80 * 5.6 + (hh(x >> 2, y >> 2, 162) - 0.5) * 0.4, x, y);
    if (y > 108 + Math.sin(x * 0.07) * 4) c = rampa(MONTEV, 3 - (y - 108) * 0.04 + (hh(x, y, 163) - 0.5), x, y); if (y > 124 + Math.sin(x * 0.1) * 2) c = rampa(OLIVA, 2.6 + (hh(x >> 1, y, 164) - 0.5) * 1.6, x, y); if (y > 140) c = rampa(TIERRA, 4 + (hh(x, y, 165) - 0.5), x, y); R.pset(x, y, c); }
  R.recorte([118, 32, 202, 150]); casa(126, 128, 18, 10, { luz: true }); casa(178, 126, 22, 12, { luz: true, cantaro: true }); olivo(150, 132, 0.8, 0, 3); R.recorte(null);
  // las jambas y el arco de sillares grandes
  for (let y = 28; y <= 152; y++) for (let x = 108; x <= 212; x++) { if (enArco12(x, y)) continue; const d = x < 160 ? Math.min(x - 108, 118 - x) : Math.min(212 - x, x - 202); const enA = y < 74 ? Math.abs(Math.hypot(x - 160, y - 74) - 47) < 5 : (x < 118 || x > 202);
    if (!enA) continue; const dov = y < 74 ? Math.floor(Math.atan2(y - 74, x - 160) * 7) : Math.floor(y / 12); R.pset(x, y, rampa(CALIZA, 3 + (x < 160 ? 0.9 : -0.6) + (hh(dov, x < 160 ? 1 : 2, 166) - 0.5) * 1.2 + (hh(x, y, 167) - 0.5) * 0.7 - ((y < 74 ? (Math.atan2(y - 74, x - 160) * 7) % 1 : y % 12) < (y < 74 ? 0.12 : 1) ? 1.4 : 0), x, y)); }
  // el suelo de dentro, de tierra con paja; el cubo de agua y el carbón a la derecha
  sueloB(150, 179, TIERRA, 168, 0, 319, (x, y) => Math.max(0, 1.4 - Math.hypot(x - 160, y - 150) / 60)); piedras(0, 152, 319, 179, 30, 169);
  for (let k = 0; k < 40; k++) { const x = ri(hh(k, 1, 170) * 319), y = ri(154 + hh(k, 2, 170) * 24); R.linea(x, y, x + 3, y - 1, H('#c8a050')); }
  R.rect(232, 156, 250, 176, K); R.rect(233, 157, 249, 176, MADER[3]); R.rect(233, 160, 249, 161, H('#3a3a40')); R.rect(233, 170, 249, 171, H('#3a3a40')); R.rect(234, 157, 248, 158, H('#4a7a9a'));
  for (let k = 0; k < 22; k++) R.disco(276 + hh(k, 1, 171) * 34, 172 - hh(k, 2, 171) * 10 * (1 - Math.abs(hh(k, 1, 171) - 0.5)), 2.5, H(k % 3 ? '#1a1a1e' : '#3a3a44'));
};
const h12 = (t) => {
  capa('h12', h12Fijo);
  R.recorte([118, 32, 202, 108]); nube3(((t * 4) % 120) + 100, 60, 26, RAM('#fce4a0', '#f0985c', '#a8506c')); pajaro(120 + ((t * 15) % 90), 66 + Math.sin(t * 2) * 3, t, H('#2a1a20')); R.recorte(null);
  humito(190, 112, t, 5);
  // el resplandor del horno por la izquierda
  R.halo(0, 140, 60 + Math.sin(t * 7) * 3, [H('#2a1610'), H('#4a2414'), H('#7a3a18'), H('#b8601c')], 0.7);
  // Asael de luz le tiende la espada (vuela de su mano a la del muchacho) y él la alza en «sword»
  const da = tramo(t, @H(56.6), @H(57.5)), alza = ease(tramo(t, @H(58.6), @H(59.3)));
  angel(262, 156, t, { dir: -1, senala: t < @H(57.8), alas: 1 });
  const mu = R.actor(EN.aldeanoEN, 150, 156, t, { dir: 1, sostiene: da > 0.6 ? [ri(lerp(166, 162, alza)), ri(lerp(138, 112, alza))] : false, sorpresa: t > @H(59.3), pal: { H: H('#3a2414') } });
  if (da < 1) { const x = lerp(250, 166, ease(da)), y = lerp(136, 138, da); espada(ri(x), ri(y), Math.PI * 0.9, 24, 0); }
  else if (mu && mu.mano) espada(mu.mano[0], mu.mano[1], lerp(-0.2, -Math.PI / 2, alza), 26, 0, t > @H(59.29) ? ((t - @H(59.29)) * 1.4) % 1 : -1);
  if (t > @H(59.29) && mu && mu.mano) { const s = pop(t, @H(59.29), 0.6); destello(mu.mano[0], mu.mano[1] - 27, 3 + ri(s * 4)); R.halo(mu.mano[0], mu.mano[1] - 18, 16 + s * 8, [H('#3a3020'), H('#6a5a3a'), H('#a8a080'), H('#f0f0e0')], 0.5 + s * 0.5); }
  // el niño que se asoma detrás de la jamba izquierda
  const as = tramo(t, @H(57.0), @H(57.8)); R.actor(EN.ninoEN, ri(lerp(96, 104, as)), 156, t, { dir: 1, sorpresa: t > @H(59.3), salto: 0 });
  reponer('h12', 108, 120, 117, 152, (x, y) => !enArco12(x, y));
};

// ── H13 · el risco al ponerse el sol (fondo local): el muchacho, con la espada hacia el suelo, mira el valle; «all at
// once» una ráfaga; el cielo se vuelve rojo, las sombras se alargan y en «never» los pájaros del árbol echan a volar ──
const h13Fijo = () => {
  cieloT(0, 132, RAM('#3a2850', '#6a3a5e', '#a84a56', '#d8704a', '#f0a050', '#f8cc6a', '#fff0a8'), [96, 124, 150, 2.2]);
  monte([[0, 112], [40, 104], [80, 110], [120, 102], [160, 108], [200, 100], [240, 106], [280, 98], [320, 104]], 132, RAM('#3a2440', '#4a2c4c', '#5a3656', '#6a4060', '#7a4a68'), null, 0, 171);
  monte([[0, 122], [50, 116], [100, 124], [150, 118], [200, 122], [250, 116], [320, 120]], 140, RAM('#2a2030', '#36283a', '#443044', '#523a4e'), null, 0, 172);
  // el valle: parcelas, el río y la aldea
  for (let y = 124; y < 180; y++) for (let x = 0; x < 320; x++) { if (y < 126 + Math.sin(x * 0.06) * 3) continue; const par = hh(Math.floor((x + y * 1.4) / 14), Math.floor(y / 6), 173);
    let c = rampa(RAM('#2a2418', '#3e3420', '#56482a', '#6e5c34', '#86703e', '#a08a4a'), 1.6 + par * 2.6 + (hh(x, y, 174) - 0.5) * 0.7 - (y - 124) * 0.01, x, y); if (Math.abs(y - (140 + Math.sin(x * 0.05) * 8)) < 1.2 && x < 170) c = H('#f0b060'); R.pset(x, y, c); }
  [[40, 136, 12, 7], [56, 134, 10, 6], [70, 137, 14, 8], [88, 135, 10, 6], [104, 138, 12, 7], [120, 136, 9, 5]].forEach(([x, s, w, hg], k) => casa(x, s, w, hg, { luz: k % 2 === 0, puerta: false, ram: RAM('#3a2420', '#5a3426', '#7a4a30', '#9a623a', '#b47a46', '#c89058', '#d8a468') }));
  // el risco de delante (x 150–320) con matas y el árbol retorcido
  R.poligono([[138, 180], [156, 158], [172, 148], [320, 146], [320, 180]], (x, y) => rampa(RAM('#140e10', '#22181a', '#342426', '#463230', '#5a4238', '#704f40'), 2.6 - (y - 146) * 0.03 + (x < 180 ? 0.8 : 0) + (hh(x >> 1, y >> 1, 175) - 0.5) * 1.4 + (Math.sin(x * 0.2 + y * 0.5) > 0.8 ? -1 : 0), x, y));
  for (let x = 156; x < 320; x++) { const y = x < 172 ? ri(158 - (x - 156) * 0.6) : ri(148 - (x - 172) * 0.013); R.pset(x, y, H('#f0a060')); }
  piedras(170, 152, 319, 178, 18, 176, RAM('#140e10', '#3a2a28', '#5a4438', '#8a6a50')); matas(160, 150, 319, 178, 26, 0, 177, RAM('#1a1610', '#2a2414', '#3e341c', '#544624', '#6e5a2e', '#8a703a'));
  R.poligono([[290, 147], [298, 147], [296, 120], [302, 96], [296, 92], [292, 110], [284, 98], [282, 102], [290, 122]], (x, y) => rampa(RAM('#140c0a', '#241612', '#36221a', '#4a3024'), 1.6 + (x < 292 ? 1 : 0) + (hh(x, y, 178) - 0.5), x, y));
  R.linea(296, 96, 312, 78, H('#241612')); R.linea(297, 96, 313, 79, H('#36221a')); R.linea(284, 100, 266, 84, H('#241612')); R.linea(285, 100, 267, 85, H('#36221a')); R.linea(300, 104, 318, 98, H('#241612'));
  for (let k = 0; k < 10; k++) R.disco(268 + hh(k, 1, 179) * 50, 76 + hh(k, 2, 179) * 18, 3, H(k % 2 ? '#2a3018' : '#3a4220'));
};
const h13 = (t) => {
  capa('h13', h13Fijo);
  const rojo = tramo(t, @H(60.4), @H(64.4));
  // el sol se hunde tras los montes del fondo
  const sy = 104 + rojo * 14; for (let y = ri(sy - 9); y <= ri(sy + 9); y++) for (let x = 87; x <= 105; x++) if (Math.hypot(x - 96, y - sy) <= 9 && y < 102 + Math.sin(x * 0.1) * 2 + (x > 80 && x < 120 ? 6 : 0)) R.pset(x, y, Math.hypot(x - 96, y - sy) < 6 ? H('#fff8d0') : H('#ffd070'));
  if (rojo > 0) tiñe(0, 0, 319, 132, H('#c8202a'), rojo * 0.32);
  nubes(t, [0, 46, 319, 100], RAM('#ffe0a0', '#f08a50', '#8a3a4a'), [[0, 60, 70, 2], [140, 76, 50, 3], [230, 54, 60, 1.5]]);
  // humos lejanos que suben uno tras otro
  [[30, 118, @H(62.6)], [214, 116, @H(63.2)], [248, 120, @H(63.9)]].forEach(([x, y, a]) => { const u = tramo(t, a, a + 1.2); for (let j = 0; j < 10 * u; j++) R.disco(x + Math.sin(j * 0.6 + t) * 1.5 + j * 0.6, y - j * 3, 1 + j * 0.15, mez(H('#4a3040'), H('#8a6070'), j / 10)); });
  // la sombra larga del muchacho hacia la derecha
  const lar = 30 + rojo * 70; for (let i = 0; i < lar; i++) { const x = 208 + i, y = 149 + ri(i * 0.02); if (di(x, y) < 0.75) R.pset(x, y, mez(R.pget(x, y), K, 0.55)); R.pset(x, y + 1, mez(R.pget(x, y + 1), K, 0.4)); }
  const rf = t > @H(61.6) && t < @H(62.8) ? Math.sin((t - @H(61.6)) * 6) * 2 : 0;
  matas(150, 166, 319, 179, 14, t * (rf ? 3 : 1), 181, RAM('#1a1610', '#2a2414', '#3e341c', '#544624', '#6e5a2e', '#8a703a'));
  const mu = R.actor(EN.aldeanoEN, 200, 150, t, { dir: -1, sostiene: [196, 140], sorpresa: t > @H(60.6) && t < @H(63.4), triste: t > @H(63.4), pal: { H: H('#3a2414') } });
  if (mu && mu.mano) espada(mu.mano[0], mu.mano[1], Math.PI * 0.62, 20, 0, (t * 0.5) % 1);
  // los pájaros del árbol echan a volar en «never»
  for (let k = 0; k < 6; k++) { const v = tramo(t, @H(63.41) + k * 0.08, @H(64.6) + k * 0.08), bx = 270 + k * 7 - v * (80 + k * 14), by = 92 - (k % 2) * 6 - v * (34 + k * 4); if (v <= 0) { R.pset(270 + k * 7, 90 - (k % 2) * 6, K); R.pset(271 + k * 7, 90 - (k % 2) * 6, K); R.pset(270 + k * 7, 89 - (k % 2) * 6, H('#4a3a3a')); } else pajaro(bx, Math.max(48, by), t, K, k); }
};
'''

GIG = r'''
// ══ EN-GIGANTES ═══════════════════════════════════════════════════════════════════════════════════════════════════════
// ── G1 · el amanecer desde las azoteas (fondo local): detrás de la loma del fondo se levanta un GIGANTE en silueta, de
// espaldas, hasta «so huge»; otro más pequeño, más lejos; en «hungry» alarga el brazo hacia los campos; en la azotea, el
// padre lo señala, la madre se asusta y el niño se esconde detrás de ella; los pájaros huyen ──
const lomaG1 = (x) => 104 + Math.sin(x * 0.03) * 4 + Math.sin(x * 0.11 + 2) * 2;
const g1Fijo = () => {
  cieloT(0, 120, RAM('#3a4064', '#5a5a7e', '#8a7a90', '#c09a90', '#e8c0a0', '#f8dcc0'), [150, 112, 130, 1.6]);
  for (let x = 0; x < 320; x++) for (let y = ri(lomaG1(x)); y < 124; y++) R.pset(x, y, rampa(RAM('#4a5068', '#5a6078', '#6a7088', '#7c8298'), 2.4 - (y - lomaG1(x)) * 0.08 + (hh(x >> 1, y >> 1, 201) - 0.5) * 0.8 + (x < 150 ? 0.4 : 0), x, y));
  // las colinas de bancales con trigo y olivos
  for (let y = 112; y < 146; y++) for (let x = 0; x < 320; x++) { if (y < 116 + Math.sin(x * 0.05 + 1) * 3) continue; const banc = (y + ri(Math.sin(x * 0.04) * 3)) % 7; let v = 3.6 + (hh(x >> 1, y, 202) - 0.5) * 1.2 - (y - 112) * 0.03 + (banc === 0 ? -1.4 : banc === 1 ? 0.6 : 0); R.pset(x, y, rampa(RAM('#3a3020', '#5a4a2a', '#7e6a34', '#a88c40', '#c8aa52', '#e0c46a'), v, x, y)); }
  for (let k = 0; k < 12; k++) olivo(14 + k * 27 + ri(hh(k, 1, 203) * 10), 124 + ri(hh(k, 2, 203) * 14), 0.55, 0, k + 20);
  // las azoteas de delante: la de la izquierda, la nuestra (x 40–250) y la de la derecha con su palomar
  for (let y = 136; y < 180; y++) for (let x = 0; x < 44; x++) R.pset(x, y, rampa(ADOBE, 3.6 - (y - 136) * 0.04 + (hh(x >> 1, y >> 1, 204) - 0.5) * 0.8 + (y < 139 ? 1.4 : 0), x, y));
  for (let y = 150; y < 180; y++) for (let x = 44; x < 252; x++) { let v = 4.2 + (hh(x >> 1, y >> 1, 205) - 0.5) * 0.7 - (y - 150) * 0.02; if (y > 162) v = 2.6 + (hh(x >> 1, y >> 1, 206) - 0.5) * 0.8 - (y - 162) * 0.04; if (y === 162) v = 1; R.pset(x, y, rampa(ADOBE, v, x, y)); }
  R.rect(44, 148, 251, 150, ADOBE[6]); R.rect(44, 151, 251, 151, ADOBE[2]);
  for (let x = 52; x < 250; x += 14) { R.pset(x, 165, K); R.pset(x + 1, 165, MADER[3]); }
  R.rect(112, 168, 128, 179, K); R.rect(113, 169, 127, 179, H('#1a120c')); R.rect(170, 168, 180, 176, K); R.rect(171, 169, 179, 175, H('#f0b858'));
  for (let y = 140; y < 180; y++) for (let x = 252; x < 320; x++) R.pset(x, y, rampa(ADOBE, 3.4 - (y - 140) * 0.03 + (hh(x >> 1, y >> 1, 207) - 0.5) * 0.8 + (y < 143 ? 1.4 : 0) + (x < 258 ? -1 : 0), x, y));
  R.rect(284, 112, 312, 140, K); for (let y = 113; y < 140; y++) for (let x = 285; x < 312; x++) R.pset(x, y, rampa(ADOBE, 4 + (hh(x, y, 208) - 0.5) - ((y - 113) % 6 === 0 ? 1 : 0), x, y));
  for (let k = 0; k < 6; k++) { const x = 288 + (k % 3) * 8, y = 118 + Math.floor(k / 3) * 9; R.rect(x, y, x + 3, y + 3, K); }
  R.poligono([[280, 113], [316, 113], [298, 102]], (x, y) => rampa(MADER, 3 + (x < 298 ? 1 : -0.5), x, y));
  // escalera, cántaros, una estera tendida con trigo y la cuerda de la ropa
  for (let k = 0; k < 6; k++) R.rect(30, 140 + k * 6, 40, 140 + k * 6, MADER[4]); R.linea(30, 136, 30, 180, MADER[2]); R.linea(40, 136, 40, 180, MADER[2]);
  for (const [x, c] of [[204, '#b8603a'], [216, '#8a5a3a']]) { R.disco(x, 144, 5, K); R.disco(x, 144, 4, H(c)); R.rect(x - 2, 136, x + 2, 139, K); R.pset(x - 2, 142, H('#f0b890')); }
  for (let y = 152; y <= 158; y++) for (let x = 60; x <= 100; x++) R.pset(x, y, (x + y) % 3 ? H('#c8a052') : H('#e8c46a'));
  // en nuestra azotea: trigo tendido a secar, una muela de mano, un telar pequeño, tinajas y una gallina
  for (let y = 154; y <= 160; y++) for (let x = 150; x <= 196; x++) if (hh(x, y, 209) > 0.25) R.pset(x, y, hh(x, y, 210) > 0.5 ? H('#e8c46a') : H('#b8903e'));
  R.disco(222, 158, 6, K); R.disco(222, 157, 5, rampa(BASALT, 4, 0, 0)); R.disco(222, 157, 2, BASALT[1]); R.pset(220, 155, BASALT[5]);
  R.linea(236, 150, 236, 140, MADER[2]); R.linea(248, 150, 248, 140, MADER[2]); R.rect(236, 140, 248, 141, MADER[4]); for (let x = 238; x <= 246; x += 2) R.linea(x, 142, x, 149, H(x % 4 ? '#a83a28' : '#e8dcc0'));
  for (let k = 0; k < 30; k++) { const x = ri(46 + hh(k, 1, 216) * 200), y = ri(152 + hh(k, 2, 216) * 9); R.pset(x, y, ADOBE[2]); R.pset(x + 1, y, ADOBE[1]); }
  for (let x = 46; x < 250; x++) if (hh(x, 0, 217) > 0.92) R.linea(x, 163, x + 2, 170, ADOBE[1]);
  R.linea(230, 128, 252, 132, H('#3a2a1a')); for (const [x, c] of [[236, '#e8dcc0'], [244, '#a83a28']]) R.rect(x, 130, x + 5, 138, H(c));
};
const g1 = (t) => {
  capa('g1', g1Fijo);
  gallina(ri(70 + Math.sin(t * 0.6) * 10), 162, t, Math.cos(t * 0.6) > 0 ? 1 : -1); gallina(96, 164, t + 1, -1, 1);
  nubes(t, [0, 40, 319, 96], RAM('#fff0d8', '#e8b0a0', '#8a7a90'), [[20, 70, 60, 2], [170, 56, 50, 1.5], [250, 84, 44, 2.5]]);
  const clip = (x, y) => y >= lomaG1(x);
  const u2 = ease(tramo(t, @G(1.4), @G(3.6))); gigante(70, lerp(190, 140, u2), 52, t, { clip, c: H('#7c7e98'), l: H('#f8dcc4'), brazo: 0 });
  const u = ease(tramo(t, @G(0.3), @G(2.9))), br = ease(tramo(t, @G(3.9), @G(4.7)));
  gigante(204, lerp(214, 132, u), 82, t, { clip, c: H('#565874'), l: H('#f8c8a0'), brazo: br, agacha: br * 0.5 });
  // los pájaros que huyen del olivo
  for (let k = 0; k < 5; k++) { const v = tramo(t, @G(1.0) + k * 0.1, @G(3.4) + k * 0.1); if (v > 0) pajaro(160 - v * (120 + k * 20), 116 - v * (60 + k * 8), t, H('#2a2230'), k); }
  // la familia en la azotea
  const sen = t > @G(1.9), esc = tramo(t, @G(3.1), @G(3.7));
  R.actor(EN.ninoEN, ri(lerp(164, 142, esc)), 151, t, { dir: esc > 0 ? -1 : 1, anda: esc > 0 && esc < 1, sorpresa: t > @G(2.9) });
  R.actor(EN.aldeanaEN, 150, 150, t, { dir: 1, sorpresa: t > @G(2.6), brazos: t > @G(2.6) && t < @G(3.3), pal: { T: H('#4a7ab0'), t: H('#345a88') } });
  R.actor(EN.aldeanoEN, 118, 150, t, { dir: 1, dedo: sen, sorpresa: t > @G(2.9), habla: sen && t < @G(2.8) && parp(t, 8) });
};

// ── G2 · los campos (vigilantes·aldea 'campos'): los gigantes, lejos y de espaldas, se comen el trigo de izquierda a
// derecha; el segador mira con la hoz en la mano y en «nothing» la deja caer; la mujer llega con su cesta: vacía ──
const g2 = (t) => {
  const com = ease(tramo(t, @G(4.9), @G(8.5))), o = { encuadre: 'aldea', camara: 'campos', comidos: com, gigantes: 1 };
  T.vigilantes(R, t, o);
  const nada = t > @G(7.84), cae = tramo(t, @G(7.9), @G(8.3));
  const s = R.actor(EN.aldeanoEN, 70, 151, t, { dir: 1, sostiene: !nada, sorpresa: t > @G(5.3) && !nada, triste: nada });
  if (s && s.mano && !nada) { const [mx, my] = s.mano; R.linea(mx, my, mx, my - 8, MADER[3]); for (let a = 0; a < 3; a += 0.25) R.pset(ri(mx + 4 + Math.cos(a - 1.4) * 5), ri(my - 8 + Math.sin(a - 1.4) * 4 + 4), H(a < 1.5 ? '#c8c8d4' : '#7a7a84')); }
  if (nada) { const y = ri(lerp(134, 152, ease(cae))); R.linea(86, y, 94, y + 1, MADER[3]); for (let a = 0; a < 3; a += 0.25) R.pset(ri(96 + Math.cos(a) * 4), ri(y - 2 + Math.sin(a) * 3), H('#a8a8b4')); }
  const v = ease(tramo(t, @G(4.8), @G(6.2))), x = ri(lerp(-20, 112, v)), vac = t > @G(8.0);
  const m = R.actor(EN.aldeanaEN, x, 154, t, { dir: 1, anda: v > 0 && v < 1, sostiene: true, sorpresa: v >= 1 && !vac, triste: vac, pal: { T: H('#c87a4a'), t: H('#a05a34') } });
  if (m && m.mano) { const [mx, my] = m.mano; R.rect(mx - 6, my - 1, mx + 6, my + 5, K); R.rect(mx - 5, my, mx + 5, my + 4, H('#c89a4a')); for (let i = -5; i <= 5; i += 2) R.rect(mx + i, my, mx + i, my + 4, H('#9a7030')); if (vac) icono('?', mx - 2, my - 22, t, @G(8.0)); }
  R.actor(EN.ninoEN, x - 16, 157, t, { dir: 1, anda: v > 0 && v < 1, sorpresa: v >= 1 });
  T.vigilantesDelante(R, t, o);
};

// ── G3 · la tierra que se queja (fondo local): el llano pelado; en «earth itself» se abren grietas con polvo; en «raises
// its voice» sube un remolino de polvo que en «heaven» llega a las nubes, que se abren con una luz pálida ──
const SEM_G3 = Array.from({ length: 120 }, (_, k) => [hh(k, 1, 211) * 340 - 10, 128 + hh(k, 2, 211) ** 0.8 * 56]);
const GRIETAS = [[[160, 148], [140, 152], [122, 150], [100, 158], [80, 156], [56, 166], [30, 170]], [[160, 148], [176, 154], [196, 152], [214, 160], [236, 158], [262, 170], [290, 176]], [[160, 148], [158, 160], [150, 170], [154, 180]], [[160, 148], [168, 140], [182, 136], [200, 134]]];
const g3Fijo = () => {
  cieloT(0, 112, RAM('#4a3a44', '#6a4e4c', '#8a6450', '#a87c58', '#c4985e', '#d8b070'), [236, 70, 90, 1.2]);
  R.disco(236, 64, 8, H('#f4e4b8')); R.disco(236, 64, 6, H('#fff4d0'));
  monte([[0, 104], [50, 96], [100, 102], [160, 94], [220, 100], [280, 92], [320, 98]], 120, RAM('#3a2a28', '#4e3830', '#64483a', '#7a5a44', '#906c4e'), null, 0, 212);
  // los campos pelados: rastrojo en hileras, tierra surcada
  for (let y = 106; y < 132; y++) for (let x = 0; x < 320; x++) { if (y < 110 + Math.sin(x * 0.07) * 2) continue; const fila = (y + ri(x * 0.08)) % 4; R.pset(x, y, rampa(RAM('#3a2a1c', '#5a4228', '#7a5a34', '#9a7442', '#b48c50'), 2.8 + (fila === 0 ? -1.2 : fila === 1 ? 0.6 : 0) + (hh(x >> 1, y, 213) - 0.5) * 0.9, x, y)); }
  // el suelo agrietado de delante (celdas de barro seco)
  for (let y = 128; y < 180; y++) for (let x = 0; x < 320; x++) { let d1 = 1e9, d2 = 1e9; const sx = 1 + (y - 128) / 30; for (const [px, py] of SEM_G3) { if (Math.abs(py - y) > 26) continue; const d = Math.hypot((x - px) / sx, (y - py) * 1.8 / sx); if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d; }
    let v = 4 + (hh(x >> 1, y >> 1, 214) - 0.5) * 0.9 - (y - 128) * 0.01 - d1 * 0.03; if (d2 - d1 < 0.9) v = 0.6; else if (d2 - d1 < 1.8) v -= 1.2; R.pset(x, y, rampa(RAM('#2a1c12', '#4a3220', '#6a4a2e', '#8a663c', '#a8804c', '#c49c62', '#d8b478'), v, x, y)); }
  // el árbol seco, el pozo seco y la era de piedra
  R.linea(40, 128, 40, 92, H('#2a1c14')); R.linea(41, 128, 41, 92, H('#4a3424')); R.linea(40, 104, 28, 90, H('#2a1c14')); R.linea(41, 100, 54, 86, H('#2a1c14')); R.linea(40, 94, 34, 82, H('#2a1c14')); R.linea(52, 88, 58, 84, H('#2a1c14'));
  R.rect(64, 132, 84, 142, K); sillares(65, 133, 83, 142, CALIZA, 6, 3, () => 0, 215); R.linea(66, 132, 66, 120, MADER[2]); R.linea(82, 132, 82, 120, MADER[2]); R.rect(64, 119, 84, 120, MADER[4]);
  for (let a = 0; a < 6.28; a += 0.02) { const x = ri(258 + Math.cos(a) * 30), y = ri(146 + Math.sin(a) * 6); R.pset(x, y, CALIZA[5]); R.pset(x, y + 1, CALIZA[2]); }
};
const g3 = (t) => {
  capa('g3', g3Fijo);
  const gr = tramo(t, @G(9.6), @G(10.6)), voz = tramo(t, @G(11.9), @G(13.9)), cie = tramo(t, @G(13.9), @G(14.6));
  nubes(t * (1 + cie * 3), [0, 16, 319, 80], RAM('#d8b890', '#a88068', '#6a4e4c'), [[0, 40, 70, 3], [120, 30, 80, 2], [220, 52, 60, 4]]);
  // la luz pálida entre las nubes en «heaven»
  if (cie > 0) { R.halo(160, 30, 20 + cie * 26, [H('#8a6a5a'), H('#c8a888'), H('#f0dcc0'), H('#fffbe8')], 0.6 + cie * 0.6); for (let k = 0; k < 6; k++) { const a = -Math.PI / 2 + (k - 2.5) * 0.25; R.linea(160, 30, ri(160 + Math.cos(a) * 40 * cie), ri(30 - Math.sin(a) * -40 * cie), H('#fff4d8'), 2); } }
  // las grietas grandes que se abren desde el centro, con polvo
  for (const G of GRIETAS) { const n = (G.length - 1) * gr; for (let i = 0; i < Math.floor(n + 1) && i < G.length - 1; i++) { const f = Math.min(1, n - i), [a, b] = G[i], [c, d] = G[i + 1], ex = ri(lerp(a, c, f)), ey = ri(lerp(b, d, f));
      R.linea(a, b, ex, ey, K); R.linea(a, b + 1, ex, ey + 1, H('#1a0e08')); R.linea(a, b - 1, ex, ey - 1, H('#c49c62')); } }
  if (gr > 0 && gr < 1) for (let k = 0; k < 16; k++) { const G = GRIETAS[k % 4], p = G[1 + (k % (G.length - 1))]; R.disco(p[0] + Math.sin(k) * 4, p[1] - gr * 10 - (k % 3) * 2, 1.5 + gr * 2, H('#b89a78')); }
  remolino(160, 150, 130, t, voz, 70);
  // el campesino con la cesta vacía y la cabra flaca
  const a = R.actor(EN.aldeanoEN, 96, 154, t, { dir: t > @G(12.0) ? 1 : -1, sostiene: true, sorpresa: t > @G(9.8) && t < @G(13.0), triste: t >= @G(13.0) || t < @G(9.8), salto: ri(3 * pop(t, @G(9.8), 0.35)) });
  if (a && a.mano) { const [mx, my] = a.mano; R.rect(mx - 6, my - 1, mx + 6, my + 5, K); R.rect(mx - 5, my, mx + 5, my + 4, H('#9a7a40')); R.rect(mx - 5, my, mx + 5, my, H('#5a3a1a')); }
  cabra(218 + ri(Math.sin(t * 0.5) * 6), 162, t, -1, RAM('#2a2420', '#6a5a4a', '#a89884'));
  if (t > @G(9.8) && t < @G(11.0)) icono('!', 102, 116, t, @G(9.8), H('#ffe890'), 2);
};

// ── G4 · los Vigilantes escondidos (fondo local, de noche): entre peñascos, cuatro siluetas de luz; arriba se abre un
// claro en las nubes y un haz barre el desfiladero; «strange» («?»); en «frightened» el haz se acerca, se agachan
// detrás de las peñas, pliegan las alas y se les apaga la luz ──
const PENAS = [[152, 152, 26, 14], [196, 156, 24, 13], [238, 152, 24, 15], [118, 164, 18, 10]];
const enPena = (x, y) => PENAS.some(([cx, cy, rx, ry]) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1 && y >= cy - ry * 0.9);
const g4Fijo = () => {
  cieloT(0, 140, RAM('#06061a', '#0c0c26', '#141434', '#1e1c44', '#2a2654', '#1a1626'), null); estrellasF(60, 40, 221, [H('#6a6aa0'), H('#c8c8f0')]);
  // las nubes de tormenta con el claro de luz (x 110, y 24)
  for (let y = 10; y < 80; y++) for (let x = 0; x < 320; x++) { const n = Math.sin(x * 0.04 + y * 0.1) + Math.sin(x * 0.09 - y * 0.07) * 0.6 + (hh(x >> 3, y >> 2, 222) - 0.5); const d = Math.hypot(x - 110, (y - 24) * 1.6); if (n < 0.1 || d < 22) continue; R.pset(x, y, rampa(RAM('#121220', '#1c1c30', '#282842', '#363654', '#4a4a6a'), 1.5 + n * 1.1 - y * 0.01 + Math.max(0, 1.6 - d / 30), x, y)); }
  R.halo(110, 24, 26, [H('#3a3a5a'), H('#6a6a8a'), H('#a8a8c0'), H('#e8e8f4')], 1.2);
  // los cantiles a los dos lados y el suelo del desfiladero
  R.poligono([[0, 180], [0, 46], [22, 52], [40, 70], [56, 96], [64, 130], [80, 180]], (x, y) => rampa(RAM('#0c0a12', '#16121e', '#221c2a', '#2e2636', '#3c3244'), 2 + (x > 50 ? 0.8 : 0) + (hh(x >> 1, y >> 2, 223) - 0.5) * 1.3 + (Math.sin(y * 0.4 + x * 0.1) > 0.85 ? -1 : 0), x, y));
  R.poligono([[320, 180], [320, 52], [300, 56], [284, 74], [270, 100], [262, 136], [250, 180]], (x, y) => rampa(RAM('#0c0a12', '#16121e', '#221c2a', '#2e2636', '#3c3244'), 1.4 + (x < 270 ? 1 : 0) + (hh(x >> 1, y >> 2, 224) - 0.5) * 1.3 + (Math.sin(y * 0.4 - x * 0.1) > 0.85 ? -1 : 0), x, y));
  sueloB(136, 179, RAM('#0e0c14', '#1a1622', '#262030', '#322a3c', '#40364a'), 225, 50, 270); piedras(60, 140, 262, 179, 30, 226, RAM('#0a0810', '#262030', '#423a50', '#6a6080'));
  // los peñascos (se reponen por delante de los ángeles)
  for (const [cx, cy, rx, ry] of PENAS) for (let y = ri(cy - ry); y <= ri(cy + ry); y++) for (let x = ri(cx - rx); x <= ri(cx + rx); x++) { const nx = (x - cx) / rx, ny = (y - cy) / ry, d = nx * nx + ny * ny; if (d > 1 || y < cy - ry * 0.9) continue;
    R.pset(x, y, d > 0.86 ? K : rampa(RAM('#141018', '#221c28', '#322a3a', '#463c50', '#5e546c', '#7a7090'), 2.8 - nx * 1.1 - ny * 1.4 + (hh(x >> 1, y >> 1, 227) - 0.5) * 1.2 + (Math.sin(x * 0.5 + y * 0.3) > 0.9 ? -1 : 0), x, y)); }
};
const VIG4 = [146, 178, 210, 240];
const g4 = (t) => {
  capa('g4', g4Fijo);
  titilan(t, 40, 20, 231, H('#ffffff'));
  // el haz que barre desde el claro (más cerca en «frightened»)
  const miedo = ease(tramo(t, @G(20.3), @G(20.9))), ang = lerp(1.95 + Math.sin(t * 0.7) * 0.25, 1.32, tramo(t, @G(19.8), @G(20.8))), L = 190;
  const P = [[104, 26], [116, 26], [110 + Math.cos(ang - 0.12) * L, 26 + Math.sin(ang - 0.12) * L], [110 + Math.cos(ang + 0.12) * L, 26 + Math.sin(ang + 0.12) * L]];
  R.poligono(P, (x, y) => { const p = R.pget(x, y); return di(x, y) < 0.45 ? mez(p, H('#e8ecff'), 0.35) : p; });
  // los cuatro, detrás de las peñas: se asoman y en «frightened» se agachan, pliegan las alas y se apagan
  VIG4.forEach((x, k) => { const s = 146 + miedo * 9 + Math.sin(t * 1.5 + k) * 0.8 * (1 - miedo); angel(x, s, t + k * 0.6, { dir: k < 2 ? 1 : -1, senala: false, alas: 1 - miedo * 0.6 }); atenua(x - 18, ri(s - 46), x + 18, ri(s), miedo * 0.7 + (miedo > 0 ? Math.sin(t * 20 + k) * 0.08 : 0)); });
  reponer('g4', 90, 130, 264, 172, enPena);
  if (t > @G(18.0) && t < @G(19.9)) icono('?', 192, 98, t, @G(18.02), H('#e8ecff'), 3);
};

// ── G5 · la casa de Enoc de noche (fondo local): tres Vigilantes de luz llegan flotando; se abre la puerta y sale Enoc;
// en «ask a man» el primero le tiende un rollo; en «Enoch» él se sorprende y lo coge; el perro se despierta y huye ──
const g5Fijo = () => {
  cieloT(0, 130, RAM('#060a1e', '#0c1230', '#141c44', '#1e2856', '#2a3668'), [232, 50, 70, 1.2]); estrellasF(110, 90, 241, [H('#7a84b8'), H('#f4f6ff')]);
  R.halo(232, 50, 22, [H('#1a2650'), H('#26386a'), H('#3a4e86'), H('#56689e')], 1); R.disco(232, 50, 7, H('#f4f0dc')); R.disco(230, 48, 2, H('#d8d4bc'));
  monte([[0, 120], [60, 112], [130, 118], [190, 106], [240, 112], [320, 104]], 136, RAM('#0a0c1a', '#121628', '#1a2036', '#242a44'), null, 0, 242);
  // la casa de piedra (x 30–178): muro, azotea con pretil, vigas, escalera, la parra y el banco
  sillares(30, 72, 178, 150, CALIZA, 18, 9, (x, y) => -1.4 + Math.max(0, 1.8 - Math.hypot(x - 141, y - 100) / 40) + Math.max(0, 1.4 - Math.hypot(x - 104, y - 150) / 40), 243);
  R.rect(28, 66, 180, 72, CALIZA[2]); R.rect(28, 66, 180, 66, CALIZA[4]); for (let x = 36; x < 176; x += 10) { R.pset(x, 74, K); R.pset(x + 1, 74, MADER[2]); }
  for (const [x, c] of [[46, '#8a4a2a'], [60, '#6a4a3a']]) { R.disco(x, 62, 4, K); R.disco(x, 62, 3, H(c)); R.rect(x - 1, 56, x + 1, 58, K); }
  R.rect(90, 108, 118, 150, K); R.rect(91, 109, 117, 150, H('#2a180c')); R.rect(88, 106, 120, 108, MADER[4]);
  R.rect(130, 90, 152, 110, K); R.rect(132, 92, 150, 108, H('#f0b050')); R.rect(132, 92, 150, 93, H('#fff0b0')); R.rect(140, 92, 141, 108, MADER[1]);
  for (let k = 0; k < 7; k++) R.rect(162, 80 + k * 10, 172, 80 + k * 10, MADER[4]); R.linea(162, 72, 162, 150, MADER[2]); R.linea(172, 72, 172, 150, MADER[2]);
  R.linea(84, 150, 84, 100, H('#3a2a1a')); R.linea(84, 100, 92, 96, H('#3a2a1a')); for (let k = 0; k < 18; k++) { const x = 72 + hh(k, 1, 244) * 26, y = 92 + hh(k, 2, 244) * 30; R.disco(x, y, 2.2, OLIVA[2 + (k % 3)]); R.pset(x - 1, y - 1, OLIVA[5]); }
  R.rect(40, 140, 76, 143, K); R.rect(41, 140, 75, 142, MADER[4]); R.rect(44, 144, 46, 150, MADER[2]); R.rect(70, 144, 72, 150, MADER[2]);
  // el suelo de tierra batida, el haz de la ventana en el suelo, y la higuera
  sueloB(150, 179, RAM('#0e0c12', '#1a1620', '#28222c', '#36303a', '#463e48'), 245); piedras(0, 152, 319, 179, 30, 246, RAM('#0a0810', '#24202a', '#403a48', '#5e5868'));
  R.poligono([[286, 152], [296, 152], [294, 120], [300, 100], [292, 100], [288, 118]], (x, y) => rampa(RAM('#0c0808', '#1a1210', '#2a1e18', '#3a2c22'), 1.6 + (hh(x, y, 247) - 0.5), x, y));
  for (let k = 0; k < 12; k++) { const cx = 262 + hh(k, 1, 248) * 54, cy = 72 + hh(k, 2, 248) * 34, r = 7 + hh(k, 3, 248) * 4; R.disco(cx, cy, r, (x, y) => rampa(RAM('#060a08', '#0c1410', '#141e16', '#1e2a1e', '#2a3a28'), 2 + (cx - x) / r * -0.6 + (cy - y) / r * 0.8 + (hh(x >> 1, y >> 1, 249) - 0.5) * 1.6, x, y)); }
};
const g5 = (t) => {
  capa('g5', g5Fijo);
  titilan(t, 100, 26, 251, H('#ffffff'));
  if (Math.sin(t * 6) > 0.6) R.rect(133, 94, 149, 107, H('#f8c060'));
  // la puerta que se abre: la luz de dentro sale al suelo
  const ab = ease(tramo(t, @G(21.9), @G(22.4))); R.rect(91, 109, 91 + ri((1 - ab) * 26), 150, MADER[2]); for (let y = 112; y < 150; y += 6) R.linea(91, y, 91 + ri((1 - ab) * 26), y, MADER[1]);
  if (ab > 0) { R.rect(92 + ri((1 - ab) * 26), 109, 117, 150, H('#c87a30')); R.poligono([[91, 150], [118, 150], [128, 164], [82, 164]], (x, y) => (di(x, y) < 0.5 * ab ? mez(R.pget(x, y), H('#f0a040'), 0.5) : R.pget(x, y))); }
  polilla(141, 98, t, 8);
  // el perro que dormía junto al banco se levanta y se va
  const pv = tramo(t, @G(22.1), @G(23.6)); R.perro(ri(lerp(58, -30, pv)), 160, t, { dir: pv > 0 ? -1 : 1, anda: pv > 0 && pv < 1 });
  // los tres Vigilantes que llegan flotando desde la derecha
  const tiende = ease(tramo(t, @G(23.5), @G(24.0))), pasa = ease(tramo(t, @G(24.9), @G(25.4)));
  [204, 232, 260].forEach((x0, k) => { const u = ease(tramo(t, @G(21.75) + k * 0.3, @G(23.2) + k * 0.3)); angel(lerp(350 + k * 20, x0 - (k === 0 ? tiende * 10 : 0), u), 154, t + k, { dir: -1, senala: k === 0 && tiende > 0, alas: 0.9 }); });
  // Enoc sale y coge el rollo en «Enoch»
  const sale = ease(tramo(t, @G(22.3), @G(23.1))), ex = ri(lerp(98, 128, sale));
  const en_ = R.actor(EN.enocEN, ex, 154, t, { dir: 1, anda: sale > 0 && sale < 1, sorpresa: t > @G(24.84) && t < @G(25.4), sostiene: pasa > 0.9, dedo: t > @G(25.5) });
  if (sale <= 0) reponer('g5', 88, 100, 120, 150, (x) => x < 92 + (1 - ab) * 26);
  const ax = 204 - tiende * 10 - 11, ay = 154 - 24;
  if (tiende > 0 && pasa < 1) T.d_rollo(R, ri(lerp(ax, en_ && en_.mano ? en_.mano[0] : 150, pasa)), ri(lerp(ay, en_ && en_.mano ? en_.mano[1] : 130, pasa) - Math.sin(pasa * Math.PI) * 8), { mini: true, escala: 1, t });
  else if (pasa >= 1 && en_ && en_.mano) T.d_rollo(R, en_.mano[0], en_.mano[1], { mini: true, escala: 1, t });
};

// ── G6 · el cuarto de Enoc (fondo local): sentado a la mesa baja escribe la petición a la luz de la lámpara (los trazos
// van saliendo, de derecha a izquierda); por la ventana esperan las luces aladas; en «carry it» enrolla la hoja, se
// levanta con el rollo y va hacia la puerta ──
const g6Fijo = () => {
  adobe(0, 0, 319, 130, ADOBE, (x, y) => Math.max(0, 2 - Math.hypot(x - 196, y - 118) / 70) - 1.4, 261);
  // la ventana de noche (x 226–262, y 46–80) con su derrame
  R.rect(222, 42, 266, 84, K); R.rect(223, 43, 265, 83, ADOBE[2]); for (let y = 48; y <= 78; y++) for (let x = 228; x <= 260; x++) R.pset(x, y, rampa(RAM('#060a1e', '#0e1430', '#1a2244'), (y - 48) / 30 * 2 + (hh(x, y, 262) - 0.5) * 0.3, x, y));
  monte([[228, 76], [240, 70], [252, 72], [260, 68]], 79, RAM('#0a0c1a', '#141828'), null, 0, 263); R.rect(222, 80, 266, 84, ADOBE[4]); R.rect(243, 48, 244, 78, MADER[1]);
  // la puerta de la izquierda, los estantes con jarras y rollos, el nicho
  R.rect(18, 70, 50, 150, K); R.rect(20, 72, 48, 150, H('#140c08')); R.rect(16, 68, 52, 70, MADER[4]);
  R.rect(74, 70, 150, 73, K); R.rect(75, 70, 149, 72, MADER[5]); R.rect(74, 100, 150, 103, K); R.rect(75, 100, 149, 102, MADER[5]);
  for (let k = 0; k < 6; k++) { const x = 82 + k * 12; R.disco(x, 64, 5, K); R.disco(x, 64, 4, H(['#b8603a', '#8a5a3a', '#c8a060'][k % 3])); R.pset(x - 2, 62, H('#f0c890')); }
  for (let k = 0; k < 5; k++) { const x = 82 + k * 14; R.disco(x, 96, 3.6, K); R.disco(x, 96, 2.8, H('#dcc490')); R.pset(x, 96, H('#6a4a2a')); R.disco(x + 6, 96, 3.6, K); R.disco(x + 6, 96, 2.8, H('#c8a870')); }
  // el suelo: estera con dibujo y cojín
  for (let y = 130; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(TIERRA, 3.4 + (hh(x >> 1, y >> 1, 264) - 0.5) * 0.8 + Math.max(0, 1.4 - Math.hypot(x - 180, y - 140) / 60), x, y));
  for (let y = 152; y <= 172; y++) for (let x = 70; x <= 250; x++) { const b = Math.floor((y - 152) / 4) % 3; R.pset(x, y, (x + y) % 6 === 0 ? K : H(['#a83a28', '#d8a040', '#5a3a2a'][b])); }
  // la mesa baja (tablero y 142–146)
  R.rect(126, 142, 216, 146, K); R.rect(127, 142, 215, 145, MADER[5]); R.rect(127, 142, 215, 142, MADER[6]); R.rect(130, 147, 133, 158, MADER[2]); R.rect(208, 147, 211, 158, MADER[2]);
  R.disco(200, 141, 3, K); R.disco(200, 140, 2.2, H('#3a3030')); R.linea(203, 140, 208, 130, H('#c8a860'));
  R.disco(282, 142, 15, K); R.disco(282, 142, 14, (x, y, d) => rampa(RAM('#4a2414', '#6a341c', '#8a4a26', '#a86030', '#c8804a'), 3.4 - d * 1.6 + (282 - x) * 0.06, x, y)); R.rect(274, 124, 290, 128, K); R.rect(275, 125, 289, 127, H('#a86030')); R.rect(268, 156, 296, 158, H('#1a120c'));
  for (let k = 0; k < 4; k++) R.linea(272 + k * 2, 136 + k, 292 - k, 136 + k, H('#6a341c'));
  R.rect(40, 154, 66, 172, K); for (let y = 155; y < 172; y++) for (let x = 41; x < 66; x++) R.pset(x, y, ((x + y) % 4 < 2) ? H('#b8904a') : H('#8a6a34')); for (let k = 0; k < 4; k++) { R.disco(46 + k * 6, 152, 3, K); R.disco(46 + k * 6, 152, 2.2, H('#dcc490')); }
  R.rect(226, 132, 262, 152, K); tablas(227, 133, 261, 151, MADER, 6, null, 266); R.rect(242, 140, 246, 144, H('#c8a040'));
};
const g6 = (t) => {
  capa('g6', g6Fijo);
  R.recorte([228, 48, 260, 76]); for (let k = 0; k < 3; k++) { const x = 236 + k * 9 + Math.sin(t + k) * 2, y = 58 + Math.cos(t * 1.3 + k) * 2; R.halo(x, y, 5, [H('#1a2450'), H('#3a4a8a'), H('#7a8ac8'), H('#c8d4ff')], 1); angelito(x, y, t, k); } R.recorte(null);
  llama(186, 136, t, 26); R.rect(182, 137, 190, 141, K); R.rect(183, 138, 189, 140, H('#a8603a'));
  polilla(186, 128, t, 10);
  const esc = tramo(t, @G(25.8), @G(27.8)), enr = ease(tramo(t, @G(27.9), @G(28.4))), lev = t > @G(28.45);
  // la hoja en la mesa y los renglones que salen (de derecha a izquierda); luego se enrolla
  const w = ri(lerp(44, 6, enr)), x1 = 178, x0 = x1 - w;
  R.rect(x0 - 1, 135, x1 + 1, 142, K); R.rect(x0, 136, x1, 141, H('#ecdcb0')); R.rect(x0, 141, x1, 141, H('#c8b080'));
  if (enr < 0.5) for (let r = 0; r < 3; r++) { const lim = Math.min(1, esc * 3 - r); if (lim <= 0) continue; for (let x = x1 - 2; x >= x1 - 2 - lim * (w - 4); x -= 1) if (hh(x, r, 265) > 0.35) R.pset(x, 137 + r * 2, r === 0 ? H('#b02a24') : H('#2a1e18')); }
  if (enr > 0) { R.rect(x0 - 2, 134, x0 + 2, 142, K); R.rect(x0 - 1, 135, x0 + 1, 141, H('#d8c490')); }
  if (!lev) { const px = esc > 0 && esc < 1 ? x1 - 3 - ((esc * 3) % 1) * 36 : 170, py = 136 + (esc > 0 && esc < 1 ? Math.floor(esc * 3) * 2 : 0);
    const a = sentado(EN.enocEN, 108, 150, t, { dir: 1, sostiene: [ri(px), ri(py - 2)], ropa: H('#e8e0cc') });
    if (a && a.mano) { R.linea(a.mano[0], a.mano[1], a.mano[0] + 3, a.mano[1] - 7, H('#c8a860')); } }
  else { const v = ease(tramo(t, @G(28.5), @G(29.3))), a = R.actor(EN.enocEN, ri(lerp(110, 70, v)), 160, t, { dir: -1, anda: v > 0 && v < 1, sostiene: true }); if (a && a.mano) T.d_rollo(R, a.mano[0], a.mano[1], { mini: true, escala: 1, t }); }
};

// ── G7 · el río al pie del Hermón (vigilantes·rio general): Enoc llega por la orilla con el rollo, se sienta en la piedra
// plana en «river» y en «mountain» lo abre ──
const g7 = (t) => {
  const o = { encuadre: 'rio' }; T.vigilantes(R, t, o);
  const u = ease(tramo(t, @G(29.4), @G(31.2))), sienta = t > @G(31.35), abre = t > @G(32.38);
  let a;
  if (!sienta) a = R.actor(EN.enocEN, ri(lerp(30, 122, u)), 151, t, { dir: 1, anda: u > 0 && u < 1, sostiene: true });
  else a = sentado(EN.enocEN, 123, 146, t, { dir: 1, sostiene: abre ? [140, 132] : true, habla: t > @G(32.9) && parp(t, 8), ropa: H('#e8e0cc') });
  if (a && a.mano) { if (!abre) T.d_rollo(R, a.mano[0], a.mano[1], { mini: true, escala: 1, t }); else { const [mx, my] = a.mano; R.rect(mx - 7, my - 6, mx + 7, my + 1, K); R.rect(mx - 6, my - 5, mx + 6, my, H('#ecdcb0')); for (let r = 0; r < 3; r++) R.linea(mx - 4, my - 4 + r * 2, mx + 4, my - 4 + r * 2, r === 0 ? H('#b02a24') : H('#2a1e18'), 2); R.rect(mx - 8, my - 7, mx - 7, my + 2, H('#8a5a2a')); R.rect(mx + 7, my - 7, mx + 8, my + 2, H('#8a5a2a')); } }
  T.vigilantesDelante(R, t, o);
};

// ── G8 · bajo el sauce, de cerca (fondo local): Enoc lee en voz alta; en «falls asleep» se le cierran los ojos, el rollo
// le resbala al suelo y suben burbujitas; en «dreaming» le sale una nube de sueño con un palacio de luz dentro ──
const g8Fijo = () => {
  cieloT(0, 112, RAM('#060a1e', '#0a1230', '#121c42', '#1c2a56', '#28386a'), [128, 36, 60, 1]); estrellasF(100, 80, 271, [H('#7a84b8'), H('#f4f6ff')]);
  R.disco(128, 36, 7, H('#f4f0dc')); R.disco(126, 34, 2, H('#d8d4bc'));
  monte([[150, 112], [196, 84], [226, 64], [240, 58], [258, 66], [290, 84], [320, 96]], 114, RAM('#10142a', '#1a2038', '#242c48', '#30385a'), RAM('#4a5280', '#6a72a0', '#9aa2c8', '#c8d0ec'), 74, 272);
  for (let k = 0; k < 22; k++) { const x = k * 15 + ri(hh(k, 1, 273) * 6), hg = 10 + ri(hh(k, 2, 273) * 10); R.poligono([[x - 3, 112], [x + 3, 112], [x, 112 - hg]], (xx, yy) => rampa(RAM('#060a0c', '#0c1614', '#14201c'), 1 + (hh(xx, yy, 274) - 0.5), xx, yy)); }
  // la orilla de cerca con hierba y piedras; la piedra donde se sienta; el tronco del sauce
  sueloB(140, 179, RAM('#080c08', '#101810', '#182418', '#203020', '#2a3c28'), 275); piedras(0, 146, 319, 179, 30, 276, RAM('#06080a', '#1a2024', '#343c44', '#5a6470'));
  R.poligono([[94, 158], [100, 148], [134, 146], [142, 152], [140, 160], [96, 162]], (x, y) => rampa(RAM('#0e1014', '#1e2228', '#30363e', '#464e58', '#606a76'), 3 - (y - 146) * 0.15 + (x < 116 ? 0.6 : 0) + (hh(x, y, 277) - 0.5) * 0.8, x, y));
  R.poligono([[26, 152], [54, 152], [50, 120], [56, 80], [48, 50], [36, 52], [40, 84], [32, 122]], (x, y) => rampa(RAM('#0a0806', '#16120e', '#241c16', '#34281e', '#463628'), 2 + (x < 40 ? 0.8 : -0.2) + Math.sin(y * 0.5 + x) * 0.6 + (hh(x, y, 278) - 0.5) * 0.8, x, y));
};
const g8 = (t) => {
  capa('g8', g8Fijo);
  titilan(t, 100, 24, 281, H('#ffffff'));
  agua(0, 112, 319, 140, t, RAM('#060a1a', '#0c142c', '#142040', '#1e2e56', '#2c406c'), 282, H('#c8d4f8'));
  for (let k = 0; k < 8; k++) { const y = 114 + k * 3, w = 3 + k + Math.sin(t * 2 + k) * 2; R.linea(ri(128 - w), y, ri(128 + w), y, H(k % 2 ? '#e8e4c8' : '#8a90b0')); }
  // las ramas del sauce que cuelgan y se mecen
  for (let k = 0; k < 22; k++) { const x0 = 20 + k * 4.2, y0 = 46 + Math.abs(k - 9) * 1.5, L = 70 + hh(k, 1, 283) * 40, m = Math.sin(t * 1.2 + k * 0.5) * 4; for (let j = 0; j < L; j += 1) { const x = ri(x0 + (j / L) ** 2 * m + j * 0.08), y = ri(y0 + j); if (y > 178) break; R.pset(x, y, j % 5 === 0 ? H('#3a5a2a') : H('#1e3218')); } }
  luciernagas(140, 300, 90, 160, t, 12, 284); juncos(232, 320, 180, t, 26, 285);
  // la rana de la piedra de la derecha
  { const g = Math.sin(t * 5) > 0.6; R.disco(214, 162, 3, K); R.disco(214, 162, 2, H('#4a7a3a')); R.pset(216, 160, H('#e8e070')); if (g) { R.disco(212, 164, 2, H('#c8d8a0')); } }
  const duerme = t > @G(35.92), cae = tramo(t, @G(35.95), @G(36.3));
  const a = sentado(EN.enocEN, 108, 148, t, { dir: 1, sostiene: !duerme ? [128, 134] : cae < 1 ? [128, ri(134 + cae * 6)] : false, habla: !duerme && t > @G(33.75) && parp(t, 8), parpadea: duerme, quieto: duerme, ropa: H('#e8e0cc') });
  const hoja = (mx, my) => { R.rect(mx - 7, my - 6, mx + 7, my + 1, K); R.rect(mx - 6, my - 5, mx + 6, my, H('#ecdcb0')); for (let r = 0; r < 3; r++) R.linea(mx - 4, my - 4 + r * 2, mx + 4, my - 4 + r * 2, r === 0 ? H('#b02a24') : H('#2a1e18'), 2); R.rect(mx - 8, my - 7, mx - 7, my + 2, H('#8a5a2a')); R.rect(mx + 7, my - 7, mx + 8, my + 2, H('#8a5a2a')); };
  if (a && a.mano && cae < 1) hoja(a.mano[0], a.mano[1]); else if (cae >= 1) T.d_rollo(R, 140, 158, { mini: true, escala: 1, t });
  // burbujitas de sueño y la nube del sueño en «dreaming»
  if (duerme) for (let k = 0; k < 3; k++) { const u = (t * 0.6 + k / 3) % 1; const x = 122 + u * 10, y = 120 - u * 20; for (let a2 = 0; a2 < 6.28; a2 += 0.6) R.pset(ri(x + Math.cos(a2) * (1 + u * 2)), ri(y + Math.sin(a2) * (1 + u * 2)), H('#c8d4ff')); }
  const su = ease(tramo(t, @G(37.36), @G(37.9))); if (su > 0) { for (const [x, y, r] of [[132, 116, 2], [140, 106, 3]]) { R.disco(x, y, r + 1, K); R.disco(x, y, r, H('#e8ecff')); }
    const cx = 166, cy = 80, rx = 30 * su, ry = 18 * su; for (let k = 0; k < 7; k++) { const a2 = k / 7 * 6.28; R.disco(cx + Math.cos(a2) * rx * 0.75, cy + Math.sin(a2) * ry * 0.6, ry * 0.55 + 1, K); } R.disco(cx, cy, ry * 0.9 + 1, K);
    for (let k = 0; k < 7; k++) { const a2 = k / 7 * 6.28; R.disco(cx + Math.cos(a2) * rx * 0.75, cy + Math.sin(a2) * ry * 0.6, ry * 0.55, H('#e8ecff')); } R.disco(cx, cy, ry * 0.9, H('#e8ecff'));
    if (su > 0.8) { R.rect(156, 76, 176, 88, H('#9ad0f0')); for (let x = 156; x <= 176; x += 4) { R.rect(x, 73, x + 1, 76, H('#ff8a30')); } R.rect(163, 80, 168, 88, H('#fff8c0')); R.linea(156, 82, 176, 82, H('#ff8a30')); destello(166, 70, 2, H('#ffd060')); } }
};

// ── G9 · la subida al palacio (fondo local): Enoc, dormido y de luz, sube entre cintas de viento hacia el PALACIO de
// cristal y fuego; en «crystal» un destello recorre los muros; en «fire» las llamas de las almenas se avivan; en «no»
// la puerta se cierra de golpe, el haz se corta y Enoc se queda parado ──
const PAL9 = [104, 38, 216, 106];
const g9Fijo = () => {
  cieloT(0, 179, RAM('#0a0620', '#140c34', '#20124a', '#2e1a5a', '#3e2468', '#542e74'), [160, 60, 110, 1.4]); estrellasF(120, 140, 291, [H('#8a7ab8'), H('#fff4ff')]);
  // los bancos de nubes de abajo, iluminados desde arriba
  for (let y = 112; y < 180; y++) for (let x = 0; x < 320; x++) { const top = 122 + Math.sin(x * 0.04) * 6 + Math.sin(x * 0.12 + 1) * 3 + (y > 150 ? 0 : 0); if (y < top) continue; const lomo = Math.sin(x * 0.09 + Math.floor(y / 11)) * Math.cos(y * 0.28);
    R.pset(x, y, rampa(RAM('#1a1032', '#281a48', '#3a2860', '#523a78', '#70508e', '#9a74a8', '#c8a0b8'), 5 - (y - top) * 0.05 + lomo + (hh(x >> 1, y >> 1, 292) - 0.5) * 0.8 + (y - top < 2 ? 1.4 : 0) - Math.abs(x - 160) * 0.006, x, y)); }
  // el palacio: muros de cristal con juntas de fuego, dos torres, la plataforma de nube
  const [x0, y0, x1, y1] = PAL9;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const torre = (x < x0 + 14 || x > x1 - 14), top = torre ? y0 - 8 : y0 + 8; if (y < top) continue;
    const fila = Math.floor((y - top) / 7), off = (fila % 2) * 6, bx = (x + off) % 12, ly = (y - top) % 7; let v = 3.6 + Math.sin((x + y) * 0.25) * 0.6 + (hh(Math.floor((x + off) / 12), fila, 293) - 0.5) * 1 + (x < 160 ? 0.4 : -0.3) + (torre ? -0.4 : 0);
    let c = rampa(RAM('#2a3e6a', '#3e5a8a', '#5a7eaa', '#80a8c8', '#aad0e4', '#d4eef8', '#f4fcff'), v, x, y); if (bx === 0 || ly === 0) c = H('#e8602a'); if ((bx === 0 || ly === 0) && hh(x, y, 294) > 0.6) c = H('#ffb040'); if (x === x0 || x === x1 || y === top || x === x0 + 14 || x === x1 - 14) c = K; R.pset(x, y, c); }
  for (let y = y1 - 4; y <= y1 + 8; y++) for (let x = x0 - 16; x <= x1 + 16; x++) { const e = ((x - 160) / 100) ** 2 + ((y - y1 - 2) / 8) ** 2; if (e <= 1) R.pset(x, y, rampa(RAM('#523a78', '#9a74a8', '#e8c8d8', '#fff0f4'), 2.4 - (y - y1) * 0.2 + (hh(x, y, 295) - 0.5), x, y)); }
  R.rect(148, 72, 172, 106, K);
};
const g9 = (t) => {
  capa('g9', g9Fijo);
  titilan(t, 110, 30, 296, H('#ffffff'));
  for (const caja of [[0, 16, 103, 100], [217, 16, 319, 100]]) nubes(t, caja, RAM('#c8a0b8', '#70508e', '#3e2468'), [[0, 50, 70, 3], [60, 86, 50, 4], [200, 66, 60, 2.5], [250, 92, 56, 3.5]]);
  const no = tramo(t, @G(42.3), @G(42.5)), fuego = pop(t, @G(40.9), 0.9), cris = tramo(t, @G(39.6), @G(40.4));
  // la puerta de luz y su haz (hasta «no»)
  R.halo(160, 90, 30 * (1 - no) + 4, [H('#4a3a6a'), H('#8a7aa8'), H('#e0d8f0'), H('#fffbf0')], 1);
  R.rect(149, 73, 171, 105, H('#fff8d8')); if (no > 0) { const w = ri(no * 11); R.rect(149, 73, 149 + w, 105, H('#6a3a1a')); R.rect(171 - w, 73, 171, 105, H('#6a3a1a')); R.linea(149 + w, 73, 149 + w, 105, H('#ffb040')); R.linea(171 - w, 73, 171 - w, 105, H('#ffb040')); }
  if (no < 1) R.poligono([[150, 106], [170, 106], [180 + 10 * (1 - no), 180], [140 - 10 * (1 - no), 180]], (x, y) => (di(x, y) < 0.4 * (1 - no) ? mez(R.pget(x, y), H('#fff4d8'), 0.45) : R.pget(x, y)));
  // las llamas de las almenas y de las juntas (más altas en «fire»)
  for (let x = PAL9[0]; x <= PAL9[2]; x += 3) { const torre = x < PAL9[0] + 14 || x > PAL9[2] - 14, base = torre ? PAL9[1] - 8 : PAL9[1] + 8, hgt = 3 + ri((Math.sin(t * 9 + x * 0.7) + 1) * 2 + fuego * 6); for (let j = 0; j < hgt; j++) R.pset(x + ri(Math.sin(t * 7 + x + j) * (j / 4)), base - 1 - j, j < 2 ? H('#fff4a0') : j < hgt - 2 ? H('#ffa030') : H('#e8501a')); }
  if (cris > 0 && cris < 1) for (let y = PAL9[1]; y <= PAL9[3]; y++) { const x = ri(PAL9[0] - 20 + cris * 140 + (y - PAL9[1]) * 0.5); for (let i = 0; i < 4; i++) if (x + i >= PAL9[0] && x + i <= PAL9[2] && R.pget(x + i, y) !== K) R.pset(x + i, y, H('#ffffff')); }
  // las cintas de viento que suben
  for (let k = 0; k < 5; k++) for (let j = 0; j < 40; j++) { const u = ((j / 40) + t * 0.35 + k * 0.2) % 1, y = 180 - u * 90, x = 160 + Math.sin(u * 9 + k * 1.3 + t) * (20 + k * 6); if (j % 3) R.pset(ri(x), ri(y), mez(R.pget(ri(x), ri(y)), H('#c8d4ff'), 0.6)); }
  // Enoc dormido, de luz, que sube; en «no» se para
  const sube = ease(tramo(t, @G(38.3), @G(41.8))), cae = tramo(t, @G(42.4), @G(43.1)), s = ri(lerp(205, 140, sube) + cae * 6);
  R.halo(160, s - 14, 18, [H('#2e1a5a'), H('#5a4a8a'), H('#9a90c8'), H('#d8e0ff')], 0.9);
  R.actor(EN.enocEN, 153, s, t, { dir: 1, parpadea: t < @G(42.36), sorpresa: t > @G(42.4), quieto: true, pal: { C: H('#e8f0ff'), c: H('#b8c8f0') } });
};

// ── G10 · la ladera del Hermón al alba (fondo local): Enoc vuelve con la respuesta y la lee a los cinco Vigilantes; en
// «no peace… no forgiveness» se les va apagando la luz uno a uno y bajan las alas; en «abandoned heaven» la rendija de
// luz del cielo se cierra ──
const VIG10 = [[158, 150], [184, 155], [212, 148], [240, 156], [268, 151]];
// un ángel que se apaga (ap 0–1) sin recuadro: se pinta sin halo para saber qué píxeles son la figura; luego con halo;
// el halo se funde hacia el fondo de antes y la figura pasa a pizarra azulada que guarda el sombreado de sus plumas
const angelApaga = (x, s, t, o, ap) => { if (ap <= 0) { angel(x, s, t, o); return; }
  const x0 = Math.max(0, ri(x) - 30), x1 = Math.min(319, ri(x) + 30), y0 = Math.max(0, ri(s) - 54), y1 = Math.min(179, ri(s) + 12), w = x1 - x0 + 1, b = B();
  const antes = new Uint32Array(w * (y1 - y0 + 1));
  for (let y = y0; y <= y1; y++) for (let xx = x0; xx <= x1; xx++) antes[(y - y0) * w + xx - x0] = b[y * 320 + xx];
  angel(x, s, t, { ...o, halo: false });
  const fig = new Uint8Array(antes.length);
  for (let y = y0; y <= y1; y++) for (let xx = x0; xx <= x1; xx++) { const i = (y - y0) * w + xx - x0; if (b[y * 320 + xx] !== antes[i]) fig[i] = 1; b[y * 320 + xx] = antes[i]; }
  angel(x, s, t, o);
  const P0 = H('#262c46'), P1 = H('#7c86aa');
  for (let y = y0; y <= y1; y++) for (let xx = x0; xx <= x1; xx++) { const i = (y - y0) * w + xx - x0, j = y * 320 + xx, p = b[j]; if (p === antes[i] && !fig[i]) continue;
    if (fig[i]) b[j] = mez(p, mez(P0, P1, lum(p) / 255), ap * 0.85); else b[j] = mez(p, antes[i], ap); }
};
const g10Fijo = () => {
  cieloT(0, 128, RAM('#2a3050', '#4a5070', '#7a7c90', '#a8a4a8', '#d8c8b0', '#f0e0c0'), [56, 112, 100, 1.4]);
  // el valle con niebla a la izquierda, abajo, y el río
  monte([[0, 110], [40, 104], [90, 112], [140, 106], [190, 114]], 128, RAM('#3a3a52', '#4a4a62', '#5a5a72', '#6a6a82'), null, 0, 301);
  for (let y = 110; y < 132; y++) for (let x = 0; x < 200; x++) { const a = (1 - Math.abs(y - 122) / 12) * 0.5; if (a > di(x, y)) R.pset(x, y, mez(R.pget(x, y), H('#c8c4d0'), 0.5)); }
  // la ladera del Hermón con nieve a la derecha (sube hasta x 320, y 64)
  monte([[120, 180], [170, 140], [210, 118], [250, 96], [290, 76], [320, 64]], 180, RAM('#2a2630', '#3a3440', '#4c4452', '#605666', '#76687a'), RAM('#8a90b0', '#aab0cc', '#d0d4e8', '#f0f2fa'), 100, 302);
  // el prado pedregoso con manchas de nieve
  sueloB(136, 179, RAM('#1e2018', '#2c3022', '#3c422c', '#4e5636', '#626a42'), 303, 0, 319, (x, y) => (hh(x >> 3, y >> 2, 304) > 0.82 ? 3 : 0));
  piedras(0, 140, 319, 179, 36, 305); matas(0, 140, 319, 179, 40, 0, 306);
};
const g10 = (t) => {
  capa('g10', g10Fijo);
  nubes(t, [0, 24, 319, 92], RAM('#fff0d8', '#c8b8b8', '#7a7c90'), [[0, 50, 60, 3], [110, 70, 46, 2], [200, 40, 70, 2.5]]);
  // la rendija de luz del cielo que se cierra en «abandoned heaven»
  const ci = ease(tramo(t, @G(46.9), @G(47.6))), w = 6 * (1 - ci); if (w > 0.3) { R.halo(196, 36, 18 * (1 - ci) + 4, [H('#8a8aa8'), H('#c8c8e0'), H('#f0f0ff'), H('#ffffff')], 1); R.rect(ri(196 - w / 2), 18, ri(196 + w / 2), 54, H('#fffbe8')); }
  for (let k = 0; k < 3; k++) pajaro(((t * 10 + k * 90) % 360) - 20, 60 + k * 8 + Math.sin(t * 2 + k) * 2, t, H('#3a3a4a'), k);
  // los Vigilantes: se apagan uno a uno
  VIG10.forEach(([x, s], k) => { const ap = ease(tramo(t, @G(44.4) + k * 0.55, @G(45.2) + k * 0.55)); angelApaga(x, s, t + k * 0.5, { dir: -1, senala: false, alas: 1 - ap * 0.6 }, ap > 0 && ap < 1 ? Math.min(1, ap + Math.sin(t * 22 + k) * 0.12) : ap); });
  // Enoc llega con el rollo, lo abre y lee con pena
  const u = ease(tramo(t, @G(43.3), @G(44.6))), abre = t > @G(44.4);
  const a = R.actor(EN.enocEN, ri(lerp(-16, 100, u)), 152, t, { dir: 1, anda: u > 0 && u < 1, sostiene: abre ? [124, 132] : true, habla: abre && t < @G(47.5) && parp(t, 8), triste: t > @G(45.3) });
  if (a && a.mano) { if (!abre) T.d_rollo(R, a.mano[0], a.mano[1], { mini: true, escala: 1, t }); else { const [mx, my] = a.mano; R.rect(mx - 7, my - 6, mx + 7, my + 1, K); R.rect(mx - 6, my - 5, mx + 6, my, H('#ecdcb0')); for (let r = 0; r < 3; r++) R.linea(mx - 4, my - 4 + r * 2, mx + 4, my - 4 + r * 2, r === 0 ? H('#b02a24') : H('#2a1e18'), 2); R.rect(mx - 8, my - 7, mx - 7, my + 2, H('#8a5a2a')); R.rect(mx + 7, my - 7, mx + 8, my + 2, H('#8a5a2a')); } }
  matas(0, 168, 70, 180, 10, t, 307);
};

// ── G11 · el libro (fondo local, inserto en la mesa): el códice se abre en «already announced» y en sus dos páginas,
// pintadas, la puerta cerrada y la ola del diluvio, que brillan ──
const g11Fijo = () => {
  sillares(0, 0, 319, 112, CALIZA, 28, 14, (x, y) => Math.max(0, 2.2 - Math.hypot(x - 262, y - 100) / 70) - 1, 311);
  // el nicho con códices apilados (x 30–100) y un paño colgado
  R.rect(28, 30, 102, 92, K); R.rect(30, 32, 100, 92, H('#1a120c'));
  for (let k = 0; k < 4; k++) { const y = 88 - k * 12, x = 36 + (k % 2) * 4; R.rect(x, y - 9, x + 54, y, K); R.rect(x + 1, y - 8, x + 53, y - 1, H(['#6a3a1e', '#4a2812', '#7a4a2a', '#5a3018'][k])); R.rect(x + 1, y - 8, x + 53, y - 8, H('#a8683a')); R.rect(x + 50, y - 8, x + 53, y - 1, H('#e8dcc0')); }
  for (let y = 40; y <= 100; y++) for (let x = 200; x <= 236; x++) R.pset(x, y, H(['#a83a28', '#d8a040', '#3a5a8a', '#e8dcc0'][Math.floor((x - 200) / 3) % 4]));
  R.rect(198, 38, 238, 40, MADER[3]);
  // la mesa con su paño, la vela, el tintero de cuerno, un rollo y una pluma
  tablas(0, 112, 319, 179, MADER, 7, (x, y) => Math.max(0, 1.8 - Math.hypot(x - 262, y - 120) / 90) - 0.4, 312); R.rect(0, 112, 319, 113, K);
  for (let y = 116; y <= 179; y++) for (let x = 90; x <= 230; x++) { const b = Math.floor((x - 90) / 10) % 2; let c = H(b ? '#e8dcc0' : '#d8ccb0'); if (y < 120 || y > 176) c = H('#a83a28'); if ((x + y) % 7 === 0) c = mez(c, K, 0.15); R.pset(x, y, c); }
  R.rect(256, 116, 268, 126, K); R.rect(257, 117, 267, 125, H('#c8a040')); R.rect(259, 94, 265, 117, K); R.rect(260, 95, 264, 117, H('#f4ecd8')); R.rect(260, 95, 260, 117, H('#fffbf0'));
  R.poligono([[40, 140], [60, 132], [64, 136], [46, 146]], K); R.poligono([[42, 140], [59, 133], [62, 136], [46, 144]], H('#d8c8a0')); R.disco(52, 150, 6, K); R.disco(52, 150, 5, H('#3a3030')); R.disco(50, 148, 1.5, H('#6a6070'));
  T.d_rollo(R, 282, 150, { mini: true, escala: 2, sombra: true }); R.linea(54, 140, 80, 122, H('#e8e0d0')); R.linea(55, 141, 81, 123, H('#c8c0b0'));
};
const mini = (x0, y0, x1, y1, fn) => { R.rect(x0 - 1, y0 - 1, x1 + 1, y1 + 1, H('#b02a24')); R.recorte([x0, y0, x1, y1]); fn(); R.recorte(null); };
const g11 = (t) => {
  capa('g11', g11Fijo);
  llama(262, 92, t, 30); polilla(262, 86, t, 10);
  const ab = ease(tramo(t, @G(49.2), @G(50.24))), luz = tramo(t, @G(50.72), @G(51.3));
  if (luz > 0) R.halo(160, 120, 40 + luz * 20, [H('#5a3a20'), H('#8a6030'), H('#c89040'), H('#f8d060')], 0.4 + luz * 0.5);
  T.d_codice(R, 160, 168, { abierto: ab, escala: 3, t, semilla: 9 });
  if (ab >= 1) {
    // la página de la izquierda: la puerta del cielo cerrada (dos hojas con su marco de oro), con estrellas
    mini(116, 108, 150, 136, () => { for (let y = 108; y <= 136; y++) for (let x = 116; x <= 150; x++) R.pset(x, y, rampa(RAM('#141c44', '#22306a', '#34488a'), (y - 108) / 28 * 2, x, y)); for (let k = 0; k < 6; k++) R.pset(118 + k * 6, 110 + (k % 3) * 3, H('#fff4c0'));
      R.rect(124, 114, 142, 136, H('#c8a040')); R.rect(126, 116, 140, 136, H('#5a2a14')); R.linea(133, 116, 133, 136, H('#2a1008')); R.disco(131, 126, 1, H('#f8d060')); R.disco(135, 126, 1, H('#f8d060'));
      if (luz > 0) for (let k = 0; k < 3; k++) R.pset(122 + k * 9, 114 - ri(luz * 2), H('#ffffff')); });
    // la de la derecha: la ola del diluvio sobre los montes
    mini(170, 108, 204, 136, () => { for (let y = 108; y <= 136; y++) for (let x = 170; x <= 204; x++) R.pset(x, y, rampa(RAM('#3a3a4a', '#5a5a6a', '#8a8a9a'), (y - 108) / 28 * 2, x, y));
      R.poligono([[170, 136], [178, 122], [186, 128], [194, 118], [204, 128], [204, 136]], H('#5a4a2a'));
      const o = Math.sin(t * 2) * 1.5; R.poligono([[170, 136], [170, 120 + o], [180, 114 + o], [190, 116], [196, 112 + o], [200, 118], [204, 122], [204, 136]], H('#2a5a9a'));
      for (let x = 170; x <= 204; x++) { const y = ri(118 + Math.sin(x * 0.4 + t * 3) * 2 + o); R.pset(x, y, H('#e8f4ff')); } for (let k = 0; k < 8; k++) R.linea(172 + k * 4, 109, 170 + k * 4, 114, H('#9ab0d0')); });
  }
};

// ── G12 · la tormenta sobre el valle (fondo local): nubes negras que corren, cortinas de lluvia; en «flood» el rayo y el
// río que crece y lo cubre todo; en «wash the earth clean» se abre un claro y el sol pone verde la tierra lavada ──
const g12Fijo = () => {
  cieloT(0, 120, RAM('#1a1a24', '#24242e', '#30303a', '#3e3e48', '#4c4c56', '#5a5a62'), null);
  monte([[0, 106], [50, 96], [110, 104], [170, 94], [230, 102], [290, 92], [320, 96]], 124, RAM('#1e1e26', '#282830', '#32323a', '#3c3c44'), null, 0, 321);
  // el valle: campos agrietados y el río estrecho; la aldea en su loma a la izquierda
  for (let y = 112; y < 180; y++) for (let x = 0; x < 320; x++) { if (y < 116 + Math.sin(x * 0.05) * 3) continue; const par = hh(Math.floor((x + y * 1.2) / 16), Math.floor(y / 7), 322);
    R.pset(x, y, rampa(RAM('#1e1810', '#2e2418', '#40321e', '#524026', '#644e2e', '#765c36'), 2 + par * 2.4 + (hh(x >> 1, y >> 1, 323) - 0.5) * 0.8 - (y - 112) * 0.01 + ((x * 3 + y * 7) % 23 === 0 ? -1.5 : 0), x, y)); }
  [[22, 124, 14, 8], [40, 122, 12, 7], [56, 125, 16, 9], [76, 123, 10, 6]].forEach(([x, s, w, hg]) => casa(x, s, w, hg, { luz: true, puerta: false, ram: RAM('#2a2420', '#3a3028', '#4a3e32', '#5a4c3c', '#6a5a46', '#7a6850', '#8a765a') }));
  for (let k = 0; k < 6; k++) olivo(110 + k * 36, 140 + (k % 2) * 6, 0.7, 0, k + 40);
};
const RIO12 = (x) => 150 + Math.sin(x * 0.04) * 8 + Math.sin(x * 0.11) * 3;
const g12 = (t) => {
  capa('g12', g12Fijo);
  const crece = ease(tramo(t, @G(52.4), @G(55.0))), limpio = ease(tramo(t, @G(54.6), @G(55.6))), rayo = t > @G(52.7) && t < @G(52.95);
  // el río que crece (de 2 px a cubrir media llanura)
  const anch = 2 + crece * 22; for (let x = 0; x < 320; x++) { const yc = RIO12(x); for (let y = ri(yc - anch * 0.6); y <= Math.min(179, ri(yc + anch * 0.4)); y++) { const v = (Math.sin(x * 0.2 + y * 0.8 + t * 3) + 1) * 0.8 + (hh(x >> 1, y, 324) - 0.5); R.pset(x, y, rampa(RAM('#1a2a3a', '#2a4058', '#3e5a74', '#5a7a90', '#8aa4b4'), 1.6 + v + limpio * 0.8, x, y)); } }
  // los olivos se doblan con el viento (por encima, ramas que se agitan)
  for (let k = 0; k < 6; k++) { const x = 110 + k * 36, s = 140 + (k % 2) * 6; for (let j = 0; j < 6; j++) R.pset(ri(x - 6 + j * 2 + Math.sin(t * 6 + j + k) * 2), ri(s - 13 - (j % 3)), H('#5a6a3a')); }
  // las nubes negras que corren y la lluvia
  nubes(t * 4, [0, 0, 319, 100], RAM('#5a5a66', '#34343e', '#1c1c24'), [[0, 30, 90, 4], [100, 50, 80, 5], [200, 26, 100, 3.5], [60, 70, 70, 6]]);
  lluvia(0, 340, 40, 180, t, 90, H('#8a9ab0'));
  // el claro con el sol en «clean»: el haz y el verde de la tierra lavada
  if (limpio > 0) { R.poligono([[236, 0], [268, 0], [300, 180], [150, 180]], (x, y) => (di(x, y) < 0.42 * limpio ? mez(R.pget(x, y), H('#fff0b0'), 0.45) : R.pget(x, y)));
    for (let y = 120; y < 180; y++) for (let x = ri(236 - 86 * y / 180) - 6; x < Math.min(320, ri(268 + 32 * y / 180) + 6); x++) { const p = R.pget(x, y); if (hh(x >> 1, y, 325) < limpio * 0.75 && lum(p) < 110 && Math.abs(y - RIO12(x)) > 2 + 22 * crece * 0.5 && di(x, y) < 0.7) R.pset(x, y, mez(p, H('#5aa03a'), 0.55)); } }
  if (rayo) { tiñe(0, 0, 319, 179, H('#e8ecff'), 0.35); let x = 196, y = 20; for (let k = 0; k < 9; k++) { const nx = x + (hh(k, 1, 326) - 0.5) * 16, ny = y + 13; R.linea(ri(x), ri(y), ri(nx), ri(ny), H('#ffffff')); R.linea(ri(x) + 1, ri(y), ri(nx) + 1, ri(ny), H('#c8d4ff')); x = nx; y = ny; } }
  for (let k = 0; k < 2; k++) pajaro(((t * 30 + k * 120) % 360) - 20, 104 + k * 6, t, K, k);
};

// ── G13 · el palacio por dentro (vigilantes·rio 'palacio'): Enoc, pequeño, avanza con la carta hacia la puerta de luz,
// la alza en «letter»; en «deep down» la baja con pena; la puerta se va cerrando y en «refused» se cierra del todo ──
const g13 = (t) => {
  const o = { encuadre: 'rio', camara: 'palacio', puerta: ease(tramo(t, @G(57.0), @G(61.42))) };
  T.vigilantes(R, t, o);
  const u = ease(tramo(t, @G(56.0), @G(57.8))), alza = t > @G(58.5) && t < @G(59.9);
  const a = R.actor(EN.enocEN, ri(lerp(100, 146, u)), 150, t, { dir: 1, anda: u > 0 && u < 1, sostiene: alza ? [164, 118] : true, triste: t > @G(59.9), sorpresa: t > @G(61.42) && t < @G(61.9) });
  if (a && a.mano) T.d_rollo(R, a.mano[0], a.mano[1], { mini: true, escala: 1, t });
  T.vigilantesDelante(R, t, o);
};
'''

MAL = r'''// ══ EN-MAL (PAUSA «fíjate») ═══════════════════════════════════════════════════════════════════════════════════════════
// los instantes congelados (en segundos de su escena): TFP es el último fotograma de en-gigantes (el palacio)
const TFP = 62.40, TF_G12 = 54.3, TF_H8 = 37.8, TF_G1 = 4.6, TF_H13 = 63.0, TF_H3 = 14.3, TF_H7 = 30.0, TF_G3 = 14.4;
const VOZM = [[@M(0.2), @M(3.1)], [@M(4.7), @M(15.3)], [@M(16.0), @M(23.9)], [@M(25.1), @M(42.3)]];
const hablaM = (t) => (VOZM.some(([a, b]) => t > a && t < b) && Math.sin(t * 17) > -0.2 ? 1 : 0);
const Q2m = @M(4.70), Q3m = @M(9.40), Q4m = @M(13.02), Q5m = @M(20.08), Q6m = @M(25.08), Q7m = @M(30.42), Q8m = @M(36.00);
const congelaM = (f, tf, u = 1) => { f(tf); AT.pausa(R, u); vin(u); };
// el pergamino de los cuatro versículos (T.pausa 'versiculos'), que sube del suelo al aparecer (k 0–1)
const versi = (t, k, o) => { if (k <= 0) return null; const dy = ri((1 - ease(k)) * 140); return T.pausa(R, 196, 172 + dy, t, { cual: 'versiculos', s: 2, ...o }); };
// ── M1 · el palacio congelado (costura con el último fotograma de en-gigantes; gris y viñeta en 0,35 s): entra Atom
// y en «notice» «!»; en «nowhere» se lleva el dedo a la barbilla ──
const m1 = (t) => {
  congelaM(g13, TFP, ease(tramo(t, 0, 0.35)));
  const u = ease(tramo(t, @M(0.3), @M(1.6))), x = ri(lerp(-50, 52, u));
  AT.atom(R, x, 176, t, { s: 2, dir: 1, pose: u < 1 ? 'camina' : t < @M(2.9) ? 'senala' : 'piensa', cara: t > @M(2.9) ? 'normal' : 'sonrisa', habla: hablaM(t) });
  icono('!', x + 22, 104, t, @M(0.6), H('#ffe890'), 3);
  if (t > @M(1.7) && t < @M(2.9)) AT.anillo(R, 160, 98, 22, 30, t, tramo(t, @M(1.7), @M(2.2)));
};
// ── M2 · la tormenta congelada: sube el pergamino en «Genesis», «4» en «four»; en «flood» Atom señala la riada ──
const m2 = (t) => {
  congelaM(g12, TF_G12);
  versi(t, tramo(t, Q2m + 0.15, Q2m + 0.6), { numero: t > @M(5.74), crece: 0, nube: 0 });
  if (t > @M(8.7)) AT.anillo(R, 230, 152, 40, 12, t, tramo(t, @M(8.76), @M(9.2)));
  AT.atom(R, 48, 176, t, { s: 2, dir: 1, pose: t < @M(5.6) ? 'quieto' : t < @M(7.2) ? 'senala' : t < @M(8.7) ? 'piensa' : 'senala', cara: t > @M(6.4) && t < @M(8.7) ? 'sorpresa' : 'normal', habla: hablaM(t) });
};
// ── M3 · la boda congelada: en «sons of God» la órbita rodea al Vigilante y a la novia ──
const m3 = (t) => {
  congelaM(h8, TF_H8);
  versi(t, 1, { numero: true, crece: 0, nube: 0 });
  if (t > @M(10.1)) AT.anillo(R, 64, 130, 24, 26, t, tramo(t, @M(10.12), @M(10.7)));
  AT.atom(R, 112, 176, t, { s: 2, dir: -1, pose: t < @M(10.0) ? 'quieto' : 'senala', cara: t > @M(11.5) ? 'sorpresa' : 'normal', habla: hablaM(t) });
};
// ── M4 · el gigante congelado: en «giants» la órbita lo rodea; en «nothing more» Atom se encoge de hombros («?»); en
// «takes those four lines» señala el pergamino y el LIBRO GORDO crece ──
const m4 = (t) => {
  congelaM(g1, TF_G1);
  if (t < @M(16.0)) AT.anillo(R, 204, 78, 30, 46, t, tramo(t, @M(13.1), @M(13.7)));
  versi(t, 1, { numero: true, crece: ease(tramo(t, @M(17.8), @M(20.0))), nube: 0 });
  const enc = t > @M(14.36) && t < @M(16.4);
  AT.atom(R, 44, 176, t, { s: 2, dir: 1, pose: enc ? 'brazos' : t > @M(17.14) ? 'senala' : 'quieto', cara: enc ? 'sorpresa' : t > @M(18.6) ? 'sonrisa' : 'normal', habla: hablaM(t) });
  if (enc) icono('?', 60, 104, t, @M(14.5), H('#ffe890'), 3);
};
// ── M5 · el risco congelado: «?» grande en «question»; en «where evil comes from» señala al de la espada ──
const m5 = (t) => {
  congelaM(h13, TF_H13);
  versi(t, 1, { numero: true, crece: 1, nube: 0 });
  icono('?', 64, 100, t, @M(21.46), H('#ffe890'), 4);
  if (t > @M(22.9)) AT.anillo(R, 207, 134, 16, 20, t, tramo(t, @M(22.9), @M(23.5)));
  AT.atom(R, 48, 176, t, { s: 2, dir: 1, pose: t < @M(21.4) ? 'piensa' : t < @M(22.8) ? 'brazos' : 'senala', cara: t > @M(21.4) && t < @M(22.8) ? 'sorpresa' : 'normal', habla: hablaM(t) });
};
// ── M6 · las nubes de arriba, congeladas: en «comforting» Atom sonríe; en «outside» entra la NUBE NEGRA por la derecha ──
const m6 = (t) => {
  congelaM(h3, TF_H3);
  versi(t, 1, { numero: true, crece: 1, nube: ease(tramo(t, @M(28.4), @M(29.6))) });
  AT.atom(R, 48, 176, t, { s: 2, dir: 1, pose: t < @M(26.1) ? 'quieto' : t < @M(28.3) ? 'saluda' : 'senala', cara: t < @M(26.1) ? 'normal' : t < @M(28.3) ? 'sonrisa' : 'sorpresa', habla: hablaM(t) });
};
// ── M7 · la fila del juramento congelada: en «broke the rules» la órbita rodea la piedra; en «our own fault» Atom piensa
// y sonríe, aliviado ──
const m7 = (t) => {
  congelaM(h7, TF_H7);
  versi(t, 1, { numero: true, crece: 1, nube: 1 });
  if (t > @M(31.1)) AT.anillo(R, 260, 124, 16, 20, t, tramo(t, @M(31.18), @M(31.8)));
  AT.atom(R, 48, 176, t, { s: 2, dir: 1, pose: t < @M(31.0) ? 'senala' : t < @M(33.3) ? 'quieto' : 'piensa', cara: t > @M(34.0) ? 'sonrisa' : 'normal', habla: hablaM(t) });
};
// ── M8 · la tierra agrietada congelada: en «fix it» Atom le pone una tirita a la grieta (a color); en «faraway enemy»
// señala lejos mientras la nube negra se va por la derecha, y se encoge de hombros ──
const m8 = (t) => {
  congelaM(g3, TF_G3);
  versi(t, 1, { numero: true, crece: 1, nube: 1 - ease(tramo(t, @M(40.2), @M(41.8))) });
  const va = ease(tramo(t, @M(36.2), @M(37.0))), x = ri(lerp(30, 62, va)), pon = t > @M(37.28);
  if (pon) { const k = ri(pop(t, @M(37.28), 0.3) * 3), cx = 112, cy = 152 - k;
    for (const sg of [1, -1]) { const P = (a, b) => [cx + a, cy + b * sg]; R.poligono([P(-13, -7), P(-9, -10), P(13, 7), P(9, 10)], K); R.poligono([P(-12, -7), P(-9, -9), P(12, 7), P(9, 9)], H('#f0c090')); R.poligono([P(-4, -2), P(-1, -4), P(4, 2), P(1, 4)], H('#fff4e4'));
      for (let i = -10; i <= 10; i += 3) R.pset(cx + i, ri(cy + i * 0.75 * sg), H('#c89060')); }
    destello(cx + 16, cy - 10, 2 + k); }
  AT.atom(R, x, 176, t, { s: 2, dir: 1, pose: va > 0 && va < 1 ? 'camina' : t < @M(37.6) ? 'sostiene' : t < @M(41.5) ? 'senala' : 'brazos', cara: t > @M(41.5) ? 'sonrisa' : 'normal', habla: hablaM(t) });
};
'''

CAB_HER = r'''// en-hermon (frases 8–9; sin cartela; barra −200 solo en el plano 1, el mito no tiene año). Trece planos, cortados en la
// palabra de la voz inglesa:
// 1 · La sala de los rollos: en «five» saltan los cinco rollos y sale «5»; en «gathered» el escriba los arrima y en
//   «Enoch's name» una cinta roja los ata en un haz que brilla.  2 · (corta en «tells») El redil al atardecer: el padre
//   recoge el rebaño; en «darker» se oscurece el cielo; en «father» cierra el cañizo y mira tres luces nuevas.
// 3 · («When») Por encima de las nubes: en «two hundred» se encienden las filas de luces aladas («200»); en «look down»
//   se asoman al agujero con la tierra.  4 · («see») La fiesta de la fuente: bailan, llenan el cántaro, tambor y palmas;
//   en «come down» las luces bajan como estelas.  5 · («And since») El Hermón: las luces bajan en espiral a la cima; el
//   pastor se para y las señala.  6 · («they climb») La cima: suben tres más; en «swear» se dan las manos de luz y en
//   «nobody» se enciende el anillo.  7 · («like a group») GAG: Atom se cuela en la fila del juramento; en «reckless» la
//   piedra estalla en luz, «!» y retrocede de puntillas.  8 · («Once on earth») La boda: pétalos en «marry»; otro
//   Vigilante dibuja estrellas en «teaching», que se ponen rojas en «shouldn't».  9 · («and the book lingers») La forja:
//   órbita sobre Asael en «Asel»; el mineral al horno en «metal out of rock».  10 · («forge swords») El banco: la espada
//   al rojo en «swords», las pulseras en «bracelets», el tarrito en «paint their eyes».  11 · («as if») El díptico: chispas
//   en «both»; se enciende «adorn» (el espejo) y luego «war» (el centinela).  12 · («Imagine») El portón: Asael le da la
//   espada y en «hold a sword» el muchacho la alza.  13 · («and understanding») El risco: ráfaga en «all at once»;
//   cielo rojo, humos lejanos y los pájaros que se van en «never».'''

CAB_GIG = r'''// en-gigantes (frases 10–11; sin cartela ni barra: el mito). Trece planos, cortados en la palabra de la voz inglesa:
// 1 · Las azoteas al amanecer: un gigante se levanta tras la loma hasta «so huge»; en «hungry» alarga el brazo.
// 2 · («they eat») Los campos: los gigantes, lejos y de espaldas, pelan el trigo; en «nothing» cae la hoz y la cesta,
//   vacía («?»).  3 · («And then») El llano: grietas en «earth itself»; remolino de polvo en «raises its voice» hasta las
//   nubes, que se abren en «heaven».  4 · («And this is») El desfiladero: «?» en «strange»; el haz se acerca y en
//   «frightened» se agachan y se apagan.  5 · («don't dare») La casa de Enoc: se abre la puerta; en «ask a man» le
//   tienden el rollo y en «Enoch» lo coge.  6 · («to write down») El cuarto: escribe (los renglones salen de derecha a
//   izquierda) y en «carry it» enrolla y se va.  7 · («Picture») El río: llega y se sienta en «river»; lo abre en
//   «mountain».  8 · («reading») Bajo el sauce: lee en voz alta; se duerme en «falls asleep»; nube de sueño en «dreaming».
// 9 · («he rises») La subida: destello en «crystal», llamas en «fire», la puerta se cierra en «no».  10 · («There will
//   be») La ladera al alba: los cinco se apagan uno a uno (sin recuadro: el halo se funde y la figura pasa a pizarra);
//   la rendija del cielo se cierra en «abandoned heaven».
// 11 · («The same sentence») El códice se abre en «already announced»: la puerta cerrada y la ola.  12 · («the great
//   flood») La tormenta: rayo, el río crece; en «clean» el claro y el verde.  13 · («It's the story») El palacio: Enoc
//   alza la carta en «letter», la baja en «deep down»; la puerta se cierra del todo en «refused» (ÚLTIMO PLANO).'''

CAB_MAL = r'''// en-mal (frase 12, PAUSA «fíjate»): planos de en-gigantes y en-hermon congelados en gris azulado con viñeta (las mismas
// funciones) y Atom al doble, a color, con el pergamino de los cuatro versículos (T.pausa 'versiculos').
// 1 · El palacio congelado (costura con el último fotograma de en-gigantes; gris y viñeta en 0,35 s): entra Atom, «!» en
//   «notice».  2 · («Genesis») La tormenta: sube el pergamino, «4» en «four»; señala la riada en «flood».  3 · («that
//   speak») La boda: órbita en «sons of God».  4 · («of giants») El gigante: órbita; «?» en «nothing more»; el libro
//   gordo crece en «builds».  5 · («an answer») El risco: «?» en «question», señala la espada en «evil».  6 · («And the
//   answer») Las nubes de arriba: sonríe en «comforting»; la nube negra entra en «outside».  7 · («from beings») La
//   fila del juramento: órbita en la piedra en «broke the rules»; alivio en «our own fault».  8 · («and someday») El
//   llano: la tirita en «fix it»; señala lejos y la nube se va en «faraway enemy»; se encoge de hombros.'''

HER_RODAR = r'''
const efectos = [[@H(1.8), 'pop'], [@H(3.3), 'papel'], [@H(4.0), 'brillo'], [@H(5.8), 'pasos'], [@H(6.6), 'viento'], [@H(8.6), 'toc'], [@H(9.5), 'brillo'],
  [@H(11.1), 'brillo'], [@H(11.3), 'pop'], [@H(13.2), 'whoosh'], [@H(15.4), 'palmada'], [@H(17.5), 'whoosh'], [@H(20.1), 'brillo'], [@H(21.3), 'pasos'],
  [@H(24.0), 'rafaga'], [@H(26.5), 'brillo'], [@H(28.4), 'brillo'], [@H(30.2), 'pasos'], [@H(32.15), 'brillo'], [@H(32.4), 'boing'], [@H(33.3), 'tic'], [@H(34.3), 'tic'],
  [@H(37.3), 'palmada'], [@H(38.3), 'brillo'], [@H(39.8), 'pop'], [@H(41.6), 'pasos'], [@H(42.7), 'brillo'], [@H(44.9), 'golpecito'], [@H(45.5), 'rafaga'],
  [@H(46.55), 'vapor'], [@H(48.6), 'golpecito'], [@H(49.4), 'brillo'], [@H(52.7), 'whoosh'], [@H(53.3), 'brillo'], [@H(54.7), 'rafaga'], [@H(56.8), 'whoosh'], [@H(59.3), 'brillo'],
  [@H(61.6), 'viento'], [@H(63.4), 'pajaros']];
T.rodar(E, R, [[0, h1], [@H(4.62), h2], [@H(10.78), h3], [@H(14.72), h4], [@H(19.82), h5], [@H(23.56), h6], [@H(29.98), h7],
  [@H(36.15), h8], [@H(41.23), h9], [@H(46.31), h10], [@H(51.09), h11], [@H(56.33), h12], [@H(60.07), h13]], { efectos, año: (t) => t < @H(4.62) ? -200 : null });
'''

GIG_RODAR = r'''
const efectos = [[@G(0.5), 'avalancha'], [@G(1.1), 'pajaros'], [@G(4.1), 'whoosh'], [@G(5.3), 'masca'], [@G(7.95), 'golpecito'], [@G(9.7), 'avalancha'], [@G(12.0), 'viento'], [@G(14.0), 'brillo'],
  [@G(16.0), 'viento'], [@G(18.05), 'pop'], [@G(20.6), 'whoosh'], [@G(21.9), 'puerta'], [@G(22.2), 'guau'], [@G(23.6), 'brillo'], [@G(25.0), 'papel'], [@G(26.0), 'lapiz'], [@G(27.0), 'lapiz'],
  [@G(28.0), 'papel'], [@G(28.6), 'pasos'], [@G(29.6), 'pasos'], [@G(32.4), 'papel'], [@G(36.2), 'papel'], [@G(37.4), 'brillo'], [@G(38.4), 'viento'], [@G(39.6), 'brillo'], [@G(40.9), 'rafaga'],
  [@G(42.36), 'puerta'], [@G(43.5), 'pasos'], [@G(44.4), 'papel'], [@G(47.0), 'whoosh'], [@G(49.3), 'papel'], [@G(50.72), 'brillo'], [@G(52.3), 'lluvia'], [@G(52.7), 'trueno'], [@G(54.8), 'brillo'],
  [@G(56.2), 'pasos'], [@G(58.6), 'papel'], [@G(61.42), 'puerta']];
T.rodar(E, R, [[0, g1], [@G(4.76), g2], [@G(9.22), g3], [@G(15.70), g4], [@G(21.70), g5], [@G(25.64), g6], [@G(29.30), g7], [@G(33.68), g8], [@G(38.16), g9],
  [@G(43.18), g10], [@G(48.66), g11], [@G(52.20), g12], [@G(55.94), g13]], { efectos, año: null });
'''

MAL_RODAR = r'''
const efectos = [[@M(0.4), 'pasos'], [@M(0.6), 'pop'], [@M(5.0), 'whoosh'], [@M(5.8), 'pop'], [@M(8.8), 'brillo'], [@M(10.2), 'brillo'], [@M(13.2), 'brillo'], [@M(14.5), 'boing'],
  [@M(17.9), 'brillo'], [@M(19.5), 'pop'], [@M(21.5), 'pop'], [@M(23.0), 'brillo'], [@M(28.6), 'trueno'], [@M(31.2), 'brillo'], [@M(36.3), 'pasos'], [@M(37.3), 'pop'], [@M(40.5), 'whoosh'], [@M(42.2), 'boing']];
T.rodar(E, R, [[0, m1], [Q2m, m2], [Q3m, m3], [Q4m, m4], [Q5m, m5], [Q6m, m6], [Q7m, m7], [Q8m, m8]], { efectos, año: null });
'''

COMUN = AUX + HER + GIG
E['en-hermon'] = ('El juramento del Hermón', CAB_HER, marcas('en-hermon', COMUN + HER_RODAR))
E['en-gigantes'] = ('Los gigantes y la petición', CAB_GIG, marcas('en-gigantes', COMUN + GIG_RODAR))
E['en-mal'] = ('Fíjate: de dónde sale el mal', CAB_MAL, marcas('en-mal', COMUN + MAL + MAL_RODAR))
