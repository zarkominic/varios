# Borrador de escenas del ep50 (grupo S2): en-genesis, en-escriba y en-calendario, con el movimiento ya hecho.
# Los instantes salen de las palabras de la voz inglesa (atomo/build/largo/ep50/linea.json): @G(s) son segundos de
# en-genesis, @E(s) de en-escriba y @C(s) de en-calendario; en su escena se escriben como en('marca', f) y en las otras
# como número (la pausa en-calendario congela planos de las dos con las MISMAS funciones, COMPARTIDO).
# en-calendario es la PAUSA «fíjate»: su primer plano es el último de en-escriba (las puertas del sol, congeladas en el
# último fotograma, TF7); el gris y la viñeta entran con fundido de 0,35 s.
# Fondos locales (pintados en la escena, con su búfer): en-genesis planos 1, 6 y 7; en-escriba planos 1, 2, 4 y 6.
import re

E = {}

FR = {'G': ('genesis', 0.5, 37.514, 'en-genesis'), 'E': ('escriba', 0.2, 34.409, 'en-escriba'), 'C': ('fijate1', 0.2, 44.772, 'en-calendario')}


def marcas(id_, cuerpo):
    def sub(m):
        k, s = m.group(1), float(m.group(2))
        marca, a, b, esc = FR[k]
        if esc == id_:
            return "en('%s', %.4f)" % (marca, (s - a) / (b - a))
        return '%.3f' % s
    return re.sub(r'@([GEC])\(([0-9.]+)\)', sub, cuerpo)


AUX = r'''
const K = T.C.k, H = (s) => hex(s), ri = Math.round, AT = T.AT, EN = T.EN;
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
'''

# ── LOS PLANOS DE EN-GENESIS ──────────────────────────────────────────────────────────────────────────────────────────
GEN = r'''
// ── G1 · la mesa del estudio antiguo (fondo local): «that book» brilla, Atom va al rollo y lo abre en «Genesis» ──
const PIEDRA = RAM('#1e140e', '#3a281c', '#5a3e28', '#7c5a3a', '#a07a50', '#c49c6a', '#e0bc84');
const MADERA = RAM('#1e120a', '#3a2414', '#5a381e', '#7a4e2a', '#9a6838', '#ba864a');
const luzG1 = (x, y) => Math.max(0, 1 - Math.hypot(x - 34, (y - 128) * 1.2) / 260);
const g1Fijo = () => {
  // el muro de sillares a la luz de la lámpara (la luz cae con la distancia)
  for (let y = 0; y < 120; y++) for (let x = 0; x < 320; x++) { const fila = Math.floor(y / 15), ly = y % 15, off = (fila % 2) * 17, bx = (x + off) % 34, junta = ly === 0 || bx === 0;
    let v = luzG1(x, y) * 5.4 + 0.3 + (hh(x >> 1, y >> 1, 5) - 0.5) * 0.7 + (hh(Math.floor((x + off) / 34), fila, 6) - 0.5) * 0.6; if (junta) v -= 1.4; else if (ly === 1 || bx === 1) v += 0.5; else if (ly === 14 || bx === 33) v -= 0.5;
    if (hh(x, y, 7) < 0.02) v -= 1; R.pset(x, y, rampa(PIEDRA, v, x, y)); }
  // el hollín encima de la lámpara
  for (let y = 40; y < 118; y++) for (let x = 14; x < 56; x++) { const a = (1 - Math.abs(x - 34) / 22) * (1 - (118 - y) / 80) * 0.6; if (a > di(x, y) * 0.8) R.pset(x, y, mez(R.pget(x, y), H('#1a120c'), 0.45)); }
  // la estantería de nichos con rollos (x 66–156, y 18–100)
  const X0 = 66, X1 = 156, Y0 = 20, Y1 = 102; R.rect(X0 - 3, Y0 - 3, X1 + 3, Y1 + 3, K); R.rect(X0 - 2, Y0 - 2, X1 + 2, Y1 + 2, MADERA[3]); R.rect(X0 - 2, Y0 - 2, X1 + 2, Y0 - 1, MADERA[5]);
  for (let fy = 0; fy < 3; fy++) for (let fx = 0; fx < 3; fx++) { const x0 = X0 + fx * 30, y0 = Y0 + fy * 27, x1 = x0 + 28, y1 = y0 + 25; R.rect(x0, y0, x1, y1, MADERA[0]); R.rect(x0, y0, x1, y0 + 1, H('#120a06'));
    const n = 3 + ((fx + fy) % 3); for (let k = 0; k < n; k++) { const cx = x0 + 6 + (k % 3) * 8 + (k > 2 ? 4 : 0), cy = y1 - 4 - (k > 2 ? 7 : 0); R.disco(cx, cy, 4, K); R.disco(cx, cy, 3, H(k % 2 ? '#d8c08a' : '#c8a870')); R.disco(cx - 1, cy - 1, 1, H('#f0e0b0')); R.pset(cx, cy, H('#6a4a2a')); if ((k + fy) % 3 === 0) { R.pset(cx - 1, cy + 3, H('#a83a28')); R.pset(cx, cy + 3, H('#a83a28')); R.pset(cx + 1, cy + 3, H('#a83a28')); } } }
  for (let fx = 0; fx <= 3; fx++) R.rect(X0 + fx * 30 - 2, Y0, X0 + fx * 30 - 1, Y1, fx === 0 ? MADERA[2] : MADERA[4]);
  for (let fy = 0; fy <= 3; fy++) { R.rect(X0 - 2, Y0 + fy * 27 - 2, X1 + 2, Y0 + fy * 27 - 1, MADERA[4]); R.rect(X0 - 2, Y0 + fy * 27 - 2, X1 + 2, Y0 + fy * 27 - 2, MADERA[5]); }
  // la ventanita alta (de noche) con su derrame, la luna y dos estrellas
  R.rect(186, 26, 228, 64, K); R.rect(187, 27, 227, 63, PIEDRA[2]); for (let y = 32; y <= 58; y++) for (let x = 192; x <= 222; x++) R.pset(x, y, rampa(RAM('#0e1430', '#1a2450', '#2a3a70'), (y - 32) / 26 * 2 + (hh(x, y) - 0.5) * 0.4, x, y));
  R.disco(214, 40, 4, H('#f4ecc8')); R.disco(216, 39, 3, H('#1a2450')); R.pset(198, 36, H('#ffffff')); R.pset(205, 50, H('#c8d0f0')); R.rect(187, 59, 227, 63, PIEDRA[4]); R.rect(187, 59, 227, 59, PIEDRA[6]);
  R.rect(206, 32, 207, 58, H('#3a2a1c')); R.rect(192, 45, 222, 46, H('#3a2a1c'));
  // el zurrón colgado y un manojo de cálamos atado en la pared derecha
  R.rect(170, 70, 171, 72, K); R.poligono([[162, 74], [180, 74], [182, 98], [160, 98]], K); R.poligono([[163, 75], [179, 75], [181, 97], [161, 97]], H('#8a5a34')); R.rect(162, 76, 180, 80, H('#6a4024')); R.linea(164, 82, 178, 82, H('#a8784a')); R.linea(170, 72, 162, 75, H('#5a3a20')); R.linea(170, 72, 180, 75, H('#5a3a20'));
  for (let k = 0; k < 4; k++) R.linea(246 + k * 3, 56, 240 + k * 4, 96, H(k % 2 ? '#c8a860' : '#a88848')); R.rect(240, 70, 256, 72, H('#a83a28'));
  // la repisa de la derecha con dos jarras
  R.rect(236, 100, 300, 104, K); R.rect(237, 100, 299, 102, MADERA[4]); R.rect(237, 103, 299, 103, MADERA[1]);
  for (const [jx, jw, jh, c] of [[252, 9, 18, '#a8582e'], [278, 7, 14, '#8a6a4a']]) { R.disco(jx, 100 - jh / 2, jw, K); R.disco(jx, 100 - jh / 2, jw - 1, H(c)); R.disco(jx - 3, 100 - jh / 2 - 3, 2, mez(H(c), H('#ffffff'), 0.35)); R.rect(jx - 3, 100 - jh - 2, jx + 3, 100 - jh + 2, K); R.rect(jx - 2, 100 - jh - 1, jx + 2, 100 - jh + 1, H(c)); }
  // la mesa: tablones con vetas, a la luz de la lámpara, y su canto
  for (let y = 118; y < 180; y++) for (let x = 0; x < 320; x++) { const tab = y < 168 ? Math.floor((x + (y - 118) * 0.2) / 64) : 9; let v;
    if (y >= 168) v = 1.2 + (y === 168 ? 1.5 : 0) + (hh(x, y) - 0.5) * 0.5;
    else { const vet = Math.sin(x * 0.07 + tab * 2 + Math.sin(y * 0.3 + tab) * 1.6) > 0.82; v = 1.6 + luzG1(x, y) * 3.6 + (vet ? -0.8 : 0) + (hh(x >> 2, y, tab) - 0.5) * 0.5 + (y === 118 ? 1.2 : 0); if (((x + (y - 118) * 0.2) % 64) < 1) v = 0.4; }
    R.pset(x, y, rampa(MADERA, v, x, y)); }
  // el tintero de barro, los cálamos en su vaso, el cuchillo y la piedra pómez
  R.disco(296, 140, 8, K); R.disco(296, 140, 7, H('#7a4a2a')); R.disco(294, 138, 3, H('#9a6a42')); R.disco(296, 134, 4, K); R.disco(296, 134, 3, H('#1a1010')); R.pset(295, 133, H('#5a5a7a'));
  R.rect(270, 120, 282, 146, K); R.rect(271, 121, 281, 146, H('#6a4a30')); R.rect(271, 121, 273, 146, H('#8a6444')); for (let k = 0; k < 5; k++) R.linea(272 + k * 2, 120, 268 + k * 3, 104 + (k % 2) * 3, H(k % 2 ? '#d8c088' : '#b8a068'));
  R.linea(16, 162, 46, 158, K); R.linea(16, 161, 34, 158, H('#c8ccd4')); R.rect(34, 157, 46, 160, H('#5a3a20'));
  R.disco(58, 164, 5, K); R.disco(58, 164, 4, H('#b8b0a0')); R.pset(57, 162, H('#e0d8c8')); R.pset(60, 165, H('#8a8478'));
};
const g1 = (t) => {
  capa('g1', g1Fijo);
  // la lámpara de aceite de barro (izquierda) con su llama, la polilla y las motas de polvo en su luz
  R.poligono([[18, 132], [44, 132], [40, 140], [22, 140]], K); R.poligono([[19, 133], [43, 133], [39, 139], [23, 139]], H('#a8643a')); R.rect(22, 133, 40, 134, H('#c8845a')); R.disco(42, 130, 3, K); R.disco(42, 130, 2, H('#a8643a'));
  llama(43, 128, t, 26); polilla(43, 118, t, 9);
  for (let k = 0; k < 10; k++) { const u = (t * 0.06 + hh(k, 1)) % 1, x = ri(30 + hh(k, 2) * 90 + Math.sin(t + k) * 4), y = ri(40 + u * 80); if (hh(k, 3) > 0.4) R.pset(x, y, H('#e8c890')); }
  // el ratón que cruza el estante de arriba
  { const u = tramo(t, 0.8, 4.2); if (u > 0 && u < 1) raton(ri(lerp(60, 162, u)), 18, t, 1); }
  // el códice etíope (el libro): brilla en «book»
  T.d_codice(R, 104, 156, { escala: 3, brillo: cl1(tramo(t, @G(1.5), @G(1.9))) * (1 - tramo(t, @G(3.0), @G(3.6))), t });
  // el rollo del Génesis: se abre en «Genesis», con un renglón que se enciende
  const ab = ease(tramo(t, @G(4.5), @G(5.3))), r = T.d_rollo(R, 232, 156, { escala: 2, abierto: ab, ancho: 46, alto: 14, t, brillo: tramo(t, @G(5.0), @G(5.6)) * 0.6 });
  if (ab > 0.95) { const [x0, y0, x1, y1] = r.hoja, ym = ri((y0 + y1) / 2); R.recorte(r.hoja); const w = ri((x1 - x0) * tramo(t, @G(5.0), @G(5.7)));
    for (let x = x0 + 6; x < x0 + 6 + w && x < x1 - 4; x++) { R.pset(x, ym - 1, H('#ffe890')); R.pset(x, ym, H('#e8a020')); if ((x + ri(t * 10)) % 7 === 0) R.pset(x, ym - 3, H('#fff8d0')); } R.recorte(null); }
  // Atom: junto al códice lo señala en «book»; en «go back» va al rollo y tira de él; en «Genesis» lo señala
  const u = ease(tramo(t, @G(2.9), @G(4.2))), ax = ri(lerp(136, 164, u)), anda = t > @G(2.9) && t < @G(4.2);
  AT.atom(R, ax, 158, t, { dir: t < @G(2.8) ? -1 : 1, pose: anda ? 'camina' : t < @G(2.8) ? (t > @G(1.4) ? 'senala' : 'quieto') : t < @G(5.2) ? 'sostiene' : 'senala', cara: t > @G(5.0) ? 'sonrisa' : t > @G(1.6) && t < @G(2.6) ? 'sorpresa' : 'normal', habla: 0 });
  icono('!', 150, 112, t, @G(1.7));
};

// ── G2 · la fila de antepasados en el rollo (judea·escriba·rollo, genealogía): nacen, tienen hijos y se apagan; un dedo
// de niño la sigue ──
const g2 = (t) => {
  const s = lerp(0.2, 5.75, tramo(t, @G(6.0), @G(10.9))), r = T.judea(R, t, { camara: 'rollo', genealogia: true, fila: s / 7 });
  // la mano del niño (manga de lino) sigue la figura que nace
  const i = Math.min(5, Math.floor(s)), fx = 64 + i * 28 + 4 + (s - i) * 10, wx = ri(fx + 10), wy = ri(130 + Math.sin(t * 5) * 1.5);
  T.brazo(R, wx + 34, 192, wx, wy, '#c8b48a', -1, { codo: [wx + 22, 166] });
};

// ── G3 · la aldea de Enoc (vigilantes·aldea, general, la forja apagada): Enoc sale en «Enoch», el nieto corre a
// saludarle y en «365» los años suben hasta 365 ──
const g3 = (t) => {
  T.vigilantes(R, t, { encuadre: 'aldea', forja: 0, asael: false });
  const u = ease(tramo(t, @G(10.95), @G(12.9))), ex = ri(lerp(22, 86, u));
  const n = ease(tramo(t, @G(12.7), @G(13.7))), nx = ri(lerp(170, 104, n));
  R.actor(EN.aldeanaEN, 134, 150, t, { dir: -1, habla: t > @G(13.9) && t < @G(15.0) && parp(t), sonrisa: t > @G(15.0) });
  R.actor(EN.ninoEN, nx, 151, t, { dir: -1, anda: n > 0 && n < 1, salto: n >= 1 && t < @G(14.3) ? ri(Math.abs(Math.sin((t - @G(13.7)) * 9)) * 3) : 0, sonrisa: n >= 1 });
  R.actor(EN.enocEN, ex, 150, t, { dir: 1, anda: u > 0 && u < 1, sonrisa: t > @G(13.6), dedo: t > @G(15.7) && t < @G(16.9) });
  T.vigilantesDelante(R, t, { encuadre: 'aldea', forja: 0 });
  // los años de Enoc: 1 → 365 entre «365» y «years»
  if (t > @G(14.0)) { const a = ri(lerp(1, 365, ease(tramo(t, @G(14.0), @G(15.6))))); R.numero(String(a), ex + 7, 108 - ri(3 * pop(t, @G(15.6), 0.3)), { centro: true, tam: 16 });
    if (a === 365) for (let k = 0; k < 8; k++) { const an = k / 8 * 6.28 + t; R.pset(ri(ex + 7 + Math.cos(an) * 26), ri(100 + Math.sin(an) * 12), H('#ffe890')); } }
};

// ── G4 · el Hermón al atardecer (vigilantes·hermon, general): Enoc sube por la senda; «365» = un sol de días; el nieto
// le dice adiós; en «walked with God» baja una luz que camina a su lado ──
const g4 = (t) => {
  T.vigilantes(R, t, { encuadre: 'hermon' });
  const u = tramo(t, @G(17.4), @G(23.5)), ex = ri(lerp(70, 196, u));
  // la luz que camina con él (en «walked with God»)
  const lz = ease(tramo(t, @G(21.9), @G(22.9)));
  columna(ex + 20, 11, ri(lerp(-60, 0, lz)), 152, lz * 1.2, t); if (lz > 0.3) chispas(ex + 22, 150, 16, 60, t, 10);
  R.actor(EN.ninoEN, 34, 152, t, { dir: 1, dedo: t > @G(19.6) && t < @G(21.0), salto: t > @G(19.6) && t < @G(21.0) ? ri(Math.abs(Math.sin(t * 8)) * 2) : 0, sonrisa: true });
  R.actor(EN.enocEN, ex, 150, t, { dir: lz > 0.2 && t < @G(23.1) ? 1 : 1, anda: u > 0 && u < 1, sonrisa: t > @G(22.3) });
  T.vigilantesDelante(R, t, { encuadre: 'hermon' });
  // «as many as the days in a year»: 365 junto a un sol
  const k = tramo(t, @G(17.9), @G(18.3)) * (1 - tramo(t, @G(20.9), @G(21.3)));
  if (k > 0) { const cx = 128, cy = 58; R.recorte([0, 16, 319, 179]); R.disco(cx - 34, cy, ri(7 * k), H('#ffd860')); R.disco(cx - 35, cy - 1, ri(5 * k), H('#fff4b0'));
    for (let q = 0; q < 8; q++) { const an = q / 8 * 6.28 + t; R.linea(ri(cx - 34 + Math.cos(an) * 9 * k), ri(cy + Math.sin(an) * 9 * k), ri(cx - 34 + Math.cos(an) * 12 * k), ri(cy + Math.sin(an) * 12 * k), H('#ffc040')); }
    R.recorte(null); if (k > 0.6) { R.numero('=', cx - 16, cy + 4, { centro: true }); R.numero('365', cx + 12, cy + 6, { centro: true, tam: 16 }); } }
};

// ── G5 · el río al pie del monte (vigilantes·rio, general): Enoc entra en la luz y en «gone» se deshace; en «took
// him» la luz sube y los pájaros se levantan del agua; el pescador lo ve ──
const g5 = (t) => {
  T.vigilantes(R, t, { encuadre: 'rio' });
  const lz = ease(tramo(t, @G(23.6), @G(24.1))), sube = ease(tramo(t, @G(25.6), @G(26.6)));
  columna(158, 11 + 3 * Math.sin(t * 3), ri(lerp(0, -20, sube)), ri(lerp(152, 40, sube)), lz * (1 - 0.6 * sube), t);
  const ex = ri(lerp(136, 151, tramo(t, @G(23.66), @G(24.1)))), sale = tramo(t, @G(24.0), @G(24.9));
  if (sale < 1) deshecho(ex - 4, 118, ex + 20, 152, sale, t, () => R.actor(EN.enocEN, ex, 150, t, { dir: 1, anda: t < @G(24.1), sonrisa: true }));
  if (sale > 0) chispas(158, ri(lerp(150, 60, sube)), 22, 50, t, ri(16 * (1 - sube * 0.7)), H('#fff4c0'));
  // el segador (derecha) se para y mira arriba
  R.actor(EN.aldeanoEN, 206, 150, t, { dir: -1, sorpresa: t > @G(24.2) && t < @G(25.6), sonrisa: t > @G(26.3), dedo: t > @G(25.8) && t < @G(26.9) });
  // los pájaros que se levantan del trigo en «took him»
  for (let k = 0; k < 7; k++) { const a = @G(25.9) + k * 0.08; if (t < a) continue; const w = t - a; pajaro(ri(70 + k * 18 + w * (k % 2 ? 12 : -10)), ri(132 - w * (24 + k * 3)), t, K, k); }
  T.vigilantesDelante(R, t, { encuadre: 'rio' });
};

// ── G6 · el patio al atardecer (fondo local, hace más de 2.000 años): el niño desenrolla el rollo y lee; la madre le
// trae el cuenco y le mira ──
const CIELO6 = RAM('#3a3a7a', '#5a4a8a', '#8a5a8a', '#c06a6a', '#e88a5a', '#f4b060', '#ffd890');
const CAL6 = RAM('#4a2e22', '#7a5038', '#a8764e', '#cc9a66', '#e8bc84', '#f8d8a0');
const g6Fijo = () => {
  cieloT(0, 66, CIELO6, [150, 70, 120, 1.2]);
  // la ciudad y las colinas lejanas recortadas contra el ocaso
  for (let x = 0; x < 320; x++) { const hc = 50 + Math.sin(x * 0.03) * 4 + Math.sin(x * 0.11) * 2; for (let y = ri(hc); y < 66; y++) R.pset(x, y, H('#6a4a6a')); }
  for (const [x0, x1, top] of [[0, 30, 48], [30, 52, 54], [96, 126, 50], [126, 140, 40], [210, 246, 52], [246, 262, 44], [262, 300, 56]]) { R.rect(x0, top, x1, 66, H('#4a3456')); R.rect(x0, top, x1, top, H('#7a5a7a')); }
  R.rect(129, 32, 137, 40, H('#4a3456')); for (const [wx, wy] of [[10, 56], [104, 58], [222, 60], [280, 62]]) R.pset(wx, wy, H('#ffc860'));
  // el muro del patio (caliza tibia, sillarejo), con el pretil de la azotea arriba
  for (let y = 60; y < 134; y++) for (let x = 0; x < 320; x++) { const fila = Math.floor((y - 60) / 9), off = (fila % 2) * 9 + (fila * 7) % 5, bx = (x + off) % (14 + (fila % 3) * 3), junta = (y - 60) % 9 === 0 || bx === 0;
    let v = 3.1 - (x / 320) * 1.2 + (hh(x >> 1, y >> 1, 11) - 0.5) * 0.8 - (junta ? 1.3 : 0) + ((y - 60) % 9 === 1 ? 0.4 : 0); if (y > 120) v -= (y - 120) / 14 * 0.6; R.pset(x, y, rampa(CAL6, v, x, y)); }
  R.rect(0, 58, 319, 62, K); R.rect(0, 58, 319, 59, CAL6[5]); R.rect(0, 60, 319, 61, CAL6[3]);
  // la puerta de la casa con su cortina (x 70–96) y el ventanuco con luz
  R.rect(68, 80, 98, 134, K); R.rect(70, 82, 96, 134, H('#1a1010')); for (let x = 71; x <= 95; x++) for (let y = 83; y <= 132; y++) if (((x - 71) >> 2) % 2 === 0) R.pset(x, y, ((x + y) & 1) ? H('#7a2a22') : H('#8a3a2a')); else R.pset(x, y, H('#c8a060'));
  R.rect(66, 78, 100, 80, CAL6[1]); R.rect(206, 78, 222, 92, K); R.rect(207, 79, 221, 91, H('#e8a040')); R.rect(214, 79, 214, 91, H('#5a3a22')); R.rect(207, 85, 221, 85, H('#5a3a22')); R.rect(204, 92, 224, 94, CAL6[4]);
  // la escalera de piedra que sube a la azotea (derecha)
  for (let k = 0; k < 9; k++) { const x0 = 238 + k * 8, y0 = 128 - k * 8; R.rect(x0, y0, 319, y0 + 8, K); R.rect(x0 + 1, y0 + 1, 319, y0 + 2, CAL6[5]); R.rect(x0 + 1, y0 + 3, 319, y0 + 7, CAL6[3]); }
  // el suelo de tierra apisonada: paja, piedras, la sombra del muro
  for (let y = 134; y < 180; y++) for (let x = 0; x < 320; x++) { let v = 2.4 + (y - 134) / 46 * 1.2 + (hh(x >> 1, y, 12) - 0.5) * 0.9; if (y < 140) v -= (140 - y) * 0.25; R.pset(x, y, rampa(CAL6, v, x, y)); }
  for (let k = 0; k < 40; k++) { const x = ri(hh(k, 1, 13) * 318), y = ri(138 + hh(k, 2, 13) * 40); R.linea(x, y, x + 3, y - 1, H('#e8c870')); }
  for (let k = 0; k < 14; k++) { const x = ri(hh(k, 3, 13) * 318), y = ri(140 + hh(k, 4, 13) * 38); R.disco(x, y, 1 + (k % 2), CAL6[1]); R.pset(x - 1, y - 1, CAL6[5]); }
  // el banco de piedra del niño (x 118–176) y la piedra de moler con su cuenco
  R.rect(116, 146, 178, 156, K); R.rect(117, 147, 177, 149, CAL6[5]); R.rect(117, 150, 177, 155, CAL6[2]); R.rect(117, 156, 177, 158, mez(CAL6[1], K, 0.4));
  R.poligono([[22, 164], [58, 164], [54, 172], [26, 172]], K); R.poligono([[23, 165], [57, 165], [53, 171], [27, 171]], H('#8a8070')); R.rect(30, 160, 50, 164, K); R.rect(31, 161, 49, 163, H('#a8a090'));
  // tinajas junto a la puerta
  for (const [jx, jy, r, c] of [[110, 132, 9, '#b0683a'], [104, 138, 6, '#8a5030']]) { R.disco(jx, jy - r, r, K); R.disco(jx, jy - r, r - 1, H(c)); R.disco(jx - 3, jy - r - 3, 2, mez(H(c), H('#ffffff'), 0.3)); R.rect(jx - 3, jy - 2 * r - 2, jx + 3, jy - 2 * r + 1, K); R.rect(jx - 2, jy - 2 * r - 1, jx + 2, jy - 2 * r, H(c)); }
  // el horno de pan (tabun), una cúpula de barro con su boca
  R.disco(270, 138, 18, K); R.disco(270, 138, 17, H('#9a5a3a')); R.disco(264, 132, 9, H('#b87a52')); R.rect(250, 138, 290, 156, H('#9a5a3a')); R.rect(250, 138, 251, 156, K); R.rect(289, 138, 290, 156, K); R.rect(250, 156, 290, 157, K);
  R.rect(262, 144, 278, 156, K); R.rect(263, 145, 277, 156, H('#3a1a10'));
  // la cesta de panes, la escoba apoyada, el abrevadero de piedra y las pisadas
  R.poligono([[196, 162], [228, 162], [224, 176], [200, 176]], K); R.poligono([[197, 163], [227, 163], [223, 175], [201, 175]], H('#b8884a')); for (let x = 199; x < 226; x += 3) R.linea(x, 164, x - 1, 174, H('#8a6030')); for (const bx of [204, 213, 221]) { R.disco(bx, 162, 4, K); R.disco(bx, 162, 3, H('#d8a060')); R.pset(bx - 1, 161, H('#f0c890')); }
  R.linea(296, 128, 306, 168, H('#7a5a32')); R.linea(297, 128, 307, 168, H('#5a3e20')); for (let k = -4; k <= 4; k++) R.linea(306, 166, 306 + k, 176, H('#c8a050'));
  R.rect(236, 166, 290, 178, K); R.rect(237, 167, 289, 177, H('#a8a090')); R.rect(239, 168, 287, 171, H('#4a6a7a')); R.rect(239, 168, 287, 168, H('#7a9aa8'));
  for (let k = 0; k < 6; k++) { const x = 60 + k * 11, y = 172 - (k % 2) * 4; R.rect(x, y, x + 2, y + 1, CAL6[1]); }
  // la sombra del primer término
  for (let y = 172; y < 180; y++) for (let x = 0; x < 320; x++) if ((y - 172) / 8 > di(x, y)) R.pset(x, y, mez(R.pget(x, y), H('#4a2e22'), 0.35));
};
const higuera = (t) => { // la higuera de la izquierda: tronco y copa de tres tonos que se mece
  R.poligono([[28, 140], [38, 140], [36, 100], [44, 78], [38, 76], [32, 96], [24, 84], [20, 86], [28, 102]], K); R.poligono([[29, 139], [37, 139], [35, 100], [42, 79], [39, 78], [32, 98], [24, 86], [22, 87], [29, 103]], H('#7a6a5a'));
  const HO = RAM('#2a4a1e', '#3a6a28', '#5a8a34', '#8ab04a');
  for (let k = 0; k < 26; k++) { const x = ri(4 + hh(k, 1, 14) * 70 + Math.sin(t * 1.4 + k) * 1.2), y = ri(40 + hh(k, 2, 14) * 46), r = 5 + ri(hh(k, 3, 14) * 5); R.disco(x, y + 1, r, HO[0]); R.disco(x - 1, y, r - 1, HO[1 + (k % 2)]); R.disco(x - 2, y - 2, Math.max(1, r - 4), HO[3]); }
  for (let k = 0; k < 5; k++) { const x = ri(12 + hh(k, 5, 14) * 56), y = ri(52 + hh(k, 6, 14) * 28); R.disco(x, y, 2, H('#6a3a5a')); R.pset(x - 1, y - 1, H('#9a5a8a')); }
};
const g6 = (t) => {
  capa('g6', g6Fijo);
  nubes(t, [0, 16, 268, 50], RAM('#ffd0a0', '#e89a8a', '#a8708a'), [[30, 30, 48, 2.2], [190, 24, 34, 1.4], [110, 42, 60, 3.1]]);
  for (let k = 0; k < 3; k++) pajaro(ri((k * 90 + t * 9) % 300), ri(36 + k * 5 + Math.sin(t + k) * 2), t, H('#3a2a3a'), k);
  higuera(t);
  // la cuerda de tender con dos paños que ondean (x 120–196)
  R.linea(44, 70, 200, 66, H('#5a4a3a')); for (const [cx, w, c] of [[132, 12, '#d8d0b8'], [168, 16, '#7a8ab8']]) for (let i = 0; i < w; i++) { const yy = ri(69 - (cx + i - 44) * 4 / 156); const l = 14 + ri(Math.sin(t * 3 + i * 0.4) * 1.5); for (let j = 1; j < l; j++) R.pset(cx + i + ri(Math.sin(t * 3 + j * 0.3) * 0.8 * j / l), yy + j, j === l - 1 || i === 0 || i === w - 1 ? mez(H(c), K, 0.4) : H(c)); }
  // el humo del horno
  for (let k = 0; k < 6; k++) { const u = (t * 0.3 + k / 6) % 1; R.disco(ri(270 + Math.sin(t + k) * 3 + u * 8), ri(118 - u * 40), 2 + ri(u * 3), mez(H('#b8a8a0'), H('#e8c8a0'), u)); }
  // la cabra (izquierda) y las gallinas
  cabra(70, 160, t, 1); gallina(200, 168, t, -1, 0); gallina(222, 172, t + 0.7, 1, 1);
  // el niño: desenrolla el rollo al empezar y lee
  const ab = ease(tramo(t, @G(27.5), @G(28.3))), a = sentado(EN.ninoEN, 138, 146, t, { dir: 1, sostiene: [156, 136], sonrisa: t > @G(29.4) && t < @G(30.6), ropa: H('#c8b48a') });
  T.d_rollo(R, 156, 140, { abierto: ab, ancho: 12, alto: 8, t });
  // la madre trae un cuenco del horno y se queda mirándole
  const m = ease(tramo(t, @G(29.6), @G(31.2))), mx = ri(lerp(240, 186, m)), am = R.actor(EN.aldeanaEN, mx, 166, t, { dir: -1, anda: m > 0 && m < 1, sostiene: true, sonrisa: m >= 1 });
  if (am && am.mano) { const [hx, hy] = am.mano; R.disco(hx, hy - 1, 4, K); R.rect(hx - 4, hy - 3, hx + 4, hy - 1, H('#e8d8b0')); R.rect(hx - 3, hy - 1, hx + 3, hy + 1, H('#a8643a')); }
};

// ── G7 · la azotea de noche (fondo local): el niño va al pretil, mira al cielo: «?» en «Where» y en «see»; la madre sube
// con el candil; una estrella fugaz en «up there» ──
const NOCHE7 = RAM('#060a1e', '#0c1430', '#142048', '#1e2e60', '#2a4078');
const g7Fijo = () => {
  cieloT(0, 128, NOCHE7);
  // la Vía Láctea en diagonal
  for (let y = 16; y < 120; y++) for (let x = 0; x < 320; x++) { const d = Math.abs((x - 40) * 0.42 - (y - 6)) / 18; if (d < 1 && !(x > 274 && y < 48)) { const v = (1 - d) * (0.6 + hh(x >> 1, y >> 1, 21) * 0.8); if (v > 0.5 + di(x, y) * 0.5) R.pset(x, y, mez(R.pget(x, y), H('#8a90c8'), v * 0.35)); if (hh(x, y, 22) < 0.03 * (1 - d)) R.pset(x, y, H('#e8ecff')); } }
  estrellasF(124, 160, 23, [H('#8a94c8'), H('#e8ecff')]);
  // la luna creciente
  R.halo(226, 40, 18, [H('#0e1838'), H('#1a2850'), H('#2a3a68')], 1); R.disco(226, 40, 8, H('#f4ecc8')); R.disco(229, 38, 7, H('#0e1838')); R.pset(221, 42, H('#d8d0a8'));
  // los montes y la ciudad de azoteas a lo lejos, con ventanas encendidas
  for (let x = 0; x < 320; x++) { const hm = 104 + Math.sin(x * 0.02 + 1) * 6 + Math.sin(x * 0.07) * 2; for (let y = ri(hm); y < 132; y++) R.pset(x, y, H('#121a34')); }
  for (let k = 0; k < 22; k++) { const x0 = ri(k * 15 + hh(k, 1, 24) * 6), w = 12 + ri(hh(k, 2, 24) * 10), top = 112 + ri(hh(k, 3, 24) * 10); R.rect(x0, top, x0 + w, 132, H('#1a223e')); R.rect(x0, top, x0 + w, top, H('#2a3456')); if (hh(k, 4, 24) > 0.4) R.rect(x0 + 3, top + 5, x0 + 4, top + 7, H('#e8a040')); }
  R.rect(150, 92, 162, 132, H('#1a223e')); R.rect(150, 92, 162, 93, H('#2a3456')); for (let i = 0; i < 4; i++) R.rect(150 + i * 4, 88, 151 + i * 4, 91, H('#1a223e')); R.rect(155, 100, 156, 103, H('#e8a040'));
  // el pretil de la azotea (y 128–140), con su enlucido
  for (let y = 128; y < 141; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(RAM('#1a1a2a', '#2e2e44', '#44445e', '#5a5a76'), 2 - (y - 128) / 13 * 1.4 + (hh(x >> 1, y, 25) - 0.5) * 0.8 + (y === 128 ? 1.2 : 0), x, y));
  // el suelo de la azotea: barro enlucido con grietas, una estera, higos al sol en un paño, jarras
  for (let y = 141; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(RAM('#20202e', '#30303f', '#424254', '#56566a'), 1.4 + (y - 141) / 39 * 1.2 + (hh(x >> 1, y >> 1, 26) - 0.5) * 0.7, x, y));
  R.linea(30, 150, 60, 158, H('#1a1a26')); R.linea(60, 158, 64, 170, H('#1a1a26')); R.linea(200, 172, 236, 166, H('#1a1a26'));
  R.poligono([[70, 158], [150, 156], [156, 176], [64, 178]], K); R.poligono([[71, 159], [149, 157], [155, 175], [65, 177]], H('#6a5a3a')); for (let x = 72; x < 152; x += 3) R.linea(x, 159, x - 4, 176, H('#5a4a2e'));
  R.rect(178, 164, 214, 176, K); R.rect(179, 165, 213, 175, H('#5a5a6a')); for (let k = 0; k < 12; k++) { R.disco(182 + (k % 6) * 6, 168 + Math.floor(k / 6) * 5, 2, H('#4a2a4a')); R.pset(181 + (k % 6) * 6, 167 + Math.floor(k / 6) * 5, H('#7a4a6a')); }
  for (const [jx, r] of [[18, 9], [34, 6]]) { R.disco(jx, 150 - r, r, K); R.disco(jx, 150 - r, r - 1, H('#5a3a3a')); R.disco(jx - 2, 148 - r, 2, H('#7a5a5a')); R.rect(jx - 3, 150 - 2 * r - 4, jx + 3, 150 - 2 * r + 1, K); R.rect(jx - 2, 150 - 2 * r - 3, jx + 2, 150 - 2 * r, H('#5a3a3a')); R.rect(jx - 4, 150 - 2 * r - 5, jx + 4, 150 - 2 * r - 4, H('#7a5a5a')); }
  // la boca de la escalera (abajo a la derecha)
  R.rect(248, 156, 312, 180, K); R.rect(250, 158, 310, 180, H('#0a0a12')); for (let k = 0; k < 4; k++) R.rect(252 + k * 8, 164 + k * 4, 310, 165 + k * 4, H('#2a2a3a'));
};
const palmera = (x, base, t, c = RAM('#0e1a14', '#18281e', '#24382a')) => { // una palmera en silueta que se mece
  for (let j = 0; j < 70; j++) { const xx = ri(x + Math.sin(j * 0.03) * 6 + Math.sin(t * 0.8) * j * 0.02); R.rect(xx - 2, base - j, xx + 2, base - j, j % 4 === 0 ? c[0] : c[1]); }
  const tx = ri(x + 6 + Math.sin(t * 0.8) * 1.4), ty = base - 70; for (let k = 0; k < 9; k++) { const a = -Math.PI / 2 + (k - 4) * 0.42 + Math.sin(t * 1.3 + k) * 0.05, L = 26 - Math.abs(k - 4) * 2;
    for (let d = 0; d < L; d++) { const xx = ri(tx + Math.cos(a) * d), yy = ri(ty + Math.sin(a) * d + d * d / 40); R.pset(xx, yy, c[2]); if (d % 2 === 0 && d > 3) { R.pset(xx, yy + 1, c[1]); R.pset(xx, yy + 2, c[0]); } } } };
const g7 = (t) => {
  capa('g7', g7Fijo);
  titilan(t, 120, 40, 27, H('#ffffff'));
  palmera(286, 132, t);
  // las ventanas de la ciudad que titilan
  for (let k = 0; k < 6; k++) if (Math.sin(t * (0.7 + k * 0.3) + k * 2) > 0.2) R.rect(20 + k * 52, 120 + (k % 3) * 2, 21 + k * 52, 121 + (k % 3) * 2, H('#ffd070'));
  // la estrella fugaz en «up there»
  const f = tramo(t, @G(36.75), @G(37.55)); if (f > 0 && f < 1) { const x = ri(lerp(250, 120, f)), y = ri(lerp(30, 70, f)); R.disco(x, y, 2, H('#c8d8ff')); for (let k = 0; k < 22; k++) R.pset(x + k * 2, y - ri(k * 0.64), mez(H('#ffffff'), H('#1e2e60'), k / 14)); R.disco(x, y, 1, H('#ffffff')); }
  // la madre asoma por la escalera con el candil y vuelve a bajar
  const m = tramo(t, @G(32.4), @G(33.2)) * (1 - tramo(t, @G(35.6), @G(36.4))); if (m > 0) { R.recorte([248, 0, 319, 157]); const my = ri(lerp(190, 166, ease(m))); R.actor(EN.aldeanaEN, 274, my, t, { dir: -1, habla: t > @G(33.0) && t < @G(34.0) && parp(t), sostiene: true }); R.recorte(null);
    llama(266, my - 14, t, 14); }
  // el niño: va al pretil, mira arriba; «?» en «Where», señala en «see»
  const u = ease(tramo(t, @G(31.8), @G(33.4))), cx = ri(lerp(96, 150, u));
  const ra = R.actor(EN.ninoEN, cx, 168, t, { dir: t > @G(33.0) && t < @G(34.2) ? 1 : t > @G(34.2) ? -1 : 1, anda: u > 0 && u < 1, dedo: t > @G(36.5), sorpresa: t > @G(36.9) });
  icono('?', cx + 2, 124, t, @G(34.8)); if (t > @G(36.6)) icono('?', cx + 16, 110, t, @G(36.6), H('#ffe890'), 3);
  void ra;
};
'''

# ── LOS PLANOS DE EN-ESCRIBA ──────────────────────────────────────────────────────────────────────────────────────────
ESC = r'''
// ── E1 · la calle de Jerusalén al anochecer (fondo local): el escriba vuelve a casa con sus rollos y entra; una mujer
// con el cántaro, el burro atado y el perro que duerme ──
const CIELO1 = RAM('#1a2050', '#283070', '#3a4288', '#5a5a9a', '#8a72a0', '#c8889a');
const CALZ = RAM('#3a2e2a', '#5a4a40', '#7a6656', '#9a8470', '#baa488', '#d8c4a4');
const e1Fijo = () => {
  cieloT(0, 96, CIELO1, [200, 96, 120, 1]); estrellasF(60, 40, 31, [H('#8a90c8'), H('#e8ecff')]);
  R.disco(70, 30, 4, H('#f4ecc8')); R.disco(72, 29, 4, CIELO1[1]);
  // la ciudadela al fondo (torre con almenas) y la muralla
  R.rect(0, 70, 319, 96, H('#3a3462')); for (let x = 0; x < 320; x += 8) R.rect(x, 66, x + 4, 70, H('#3a3462'));
  R.rect(120, 30, 150, 96, H('#2e2856')); for (let i = 0; i < 4; i++) R.rect(120 + i * 8, 25, 124 + i * 8, 30, H('#2e2856')); R.rect(133, 44, 136, 52, H('#e8a040')); R.rect(120, 30, 150, 30, H('#4a4478'));
  // la casa de la izquierda (sillares) con su arco de paso
  const muro = (x0, x1, y0, y1, sem, luz) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const f = Math.floor(y / 8), bx = (x + (f % 2) * 7) % 14, j = y % 8 === 0 || bx === 0;
    R.pset(x, y, rampa(CALZ, 2.2 + luz(x, y) + (hh(x >> 1, y >> 1, sem) - 0.5) * 0.8 - (j ? 1.1 : 0) + (y % 8 === 1 ? 0.35 : 0), x, y)); } };
  muro(0, 112, 58, 146, 32, (x) => -0.6 + x / 112 * 0.5);
  R.rect(0, 54, 112, 58, K); R.rect(0, 54, 112, 55, CALZ[4]); for (let k = 0; k < 4; k++) { R.disco(14 + k * 26, 52, 4, H('#3a5a2a')); R.pset(13 + k * 26, 50, H('#6a8a3a')); }
  R.rect(28, 84, 44, 100, K); R.rect(29, 85, 43, 99, H('#1a1418')); R.rect(36, 85, 36, 99, CALZ[1]); R.rect(26, 100, 46, 102, CALZ[4]);
  // el arco del pasaje (oscuro) con un nicho y su lamparilla
  muro(112, 166, 58, 146, 33, () => -0.2);
  for (let y = 84; y < 146; y++) for (let x = 120; x < 158; x++) { const dy = y - 100, dx = x - 139; if (y > 100 || dx * dx + dy * dy * 1.3 < 19 * 19) R.pset(x, y, mez(H('#0e0a12'), H('#2a1e22'), (y - 84) / 80)); }
  // la casa del escriba (derecha): muro, ventana con luz y su puerta de tablas
  muro(166, 320, 52, 146, 34, (x) => -0.1 - (x - 166) / 154 * 0.6);
  R.rect(166, 48, 319, 52, K); R.rect(166, 48, 319, 49, CALZ[4]);
  R.rect(186, 84, 208, 102, K); R.rect(188, 86, 206, 100, H('#e8a040')); R.rect(197, 86, 197, 100, H('#5a3a22')); R.rect(188, 93, 206, 93, H('#5a3a22')); R.rect(184, 102, 210, 104, CALZ[4]);
  R.rect(224, 98, 256, 146, K); R.rect(226, 100, 254, 146, H('#140e10')); R.rect(222, 96, 258, 99, CALZ[4]);
  // la escalera de fuera que sube a la azotea (derecha), lejos de la zona de Atom
  for (let k = 0; k < 8; k++) { const x0 = 268 + k * 7, y0 = 140 - k * 11; R.rect(x0, y0, 319, y0 + 11, K); R.rect(x0 + 1, y0 + 1, 319, y0 + 2, CALZ[5]); R.rect(x0 + 1, y0 + 3, 319, y0 + 10, CALZ[2]); }
  // la calle empedrada, con su reguera y paja
  for (let y = 146; y < 180; y++) for (let x = 0; x < 320; x++) { const f = Math.floor((y - 146) / 6), bx = (x + f * 5) % (10 + f), j = (y - 146) % 6 === 0 || bx === 0;
    R.pset(x, y, rampa(CALZ, 2.4 + (hh(x >> 1, y, 35) - 0.5) * 0.9 - (j ? 1.4 : 0) - (y < 150 ? 0.8 : 0) + ((y - 146) % 6 === 1 ? 0.4 : 0), x, y)); }
  R.rect(0, 161, 319, 162, CALZ[0]); for (let k = 0; k < 24; k++) { const x = ri(hh(k, 1, 36) * 318), y = ri(150 + hh(k, 2, 36) * 28); R.linea(x, y, x + 3, y - 1, H('#c8a860')); }
  // una tinaja junto a la puerta y el pesebre del burro
  R.disco(262, 138, 8, K); R.disco(262, 138, 7, H('#9a5a32')); R.disco(259, 135, 2, H('#c08a5a')); R.rect(258, 128, 266, 131, K);
  R.rect(40, 132, 76, 146, K); R.rect(41, 133, 75, 145, H('#6a4a2e')); R.rect(41, 133, 75, 135, H('#c8a860'));
  // las cabezas de las vigas bajo las azoteas, el canalón, las juntas entre casas y el zócalo sucio
  for (const [x0, x1, y] of [[4, 108, 60], [170, 316, 54]]) for (let x = x0; x < x1; x += 13) { R.rect(x, y, x + 4, y + 4, K); R.rect(x + 1, y + 1, x + 3, y + 3, H('#6a4a2e')); R.pset(x + 1, y + 1, H('#8a6a44')); }
  for (const x of [112, 166]) { R.rect(x - 1, 54, x, 146, K); R.rect(x + 1, 54, x + 1, 146, CALZ[1]); }
  R.rect(160, 50, 176, 52, K); R.rect(161, 50, 175, 51, H('#8a6a44')); R.rect(174, 52, 176, 64, H('#6a4a2e'));
  for (let y = 132; y < 146; y++) for (let x = 0; x < 320; x++) if ((y - 132) / 14 > di(x, y) + 0.1 && R.pget(x, y) !== K) R.pset(x, y, mez(R.pget(x, y), H('#2a2026'), 0.4));
  // el toldo de lana a rayas sobre la ventana del escriba y la parra que trepa por el arco
  R.poligono([[182, 78], [212, 78], [216, 84], [178, 84]], K); for (let x = 179; x < 215; x++) for (let y = 79; y < 84; y++) R.pset(x, y, ((x >> 2) % 2) ? H('#a83a2a') : H('#e8d0a0'));
  for (let k = 0; k < 30; k++) { const a = k / 29 * Math.PI, x = ri(139 - Math.cos(a) * 24 + hh(k, 1, 38) * 4), y = ri(100 - Math.sin(a) * 22 + hh(k, 2, 38) * 4); R.disco(x, y, 2, H('#2a4a22')); R.pset(x, y - 1, H('#4a7a3a')); }
  R.linea(118, 146, 116, 100, H('#4a3424')); R.linea(160, 146, 162, 100, H('#4a3424'));
  // la ventana de la casa de la izquierda con su reja y un tiesto
  R.rect(22, 98, 50, 101, CALZ[5]); R.disco(64, 104, 4, K); R.disco(64, 104, 3, H('#a8582e')); for (let k = -2; k <= 2; k++) R.linea(64 + k, 100, 64 + k * 2, 94, H('#4a8a3a'));
};
const e1 = (t) => {
  capa('e1', e1Fijo);
  titilan(t, 60, 14, 37, H('#ffffff'));
  // la lamparilla del nicho del pasaje y la luz de la ventana que parpadea
  llama(139, 98, t, 12); R.halo(197, 93, 18 + Math.sin(t * 9), [H('#8a5a3a'), H('#b8784a'), H('#d89a5a')], 0.5);
  // dos murciélagos/vencejos
  for (let k = 0; k < 2; k++) pajaro(ri((k * 150 + t * 18) % 340 - 10), ri(40 + k * 10 + Math.sin(t * 2 + k) * 4), t, H('#1a1a30'), k);
  // el burro atado a su pesebre (mueve la cola y la oreja) y el perro que duerme
  { const x = 82, y = 148, c = RAM('#3a3436', '#6a6266', '#8a8288'); R.rect(x - 14, y - 16, x + 8, y - 8, K); R.rect(x - 13, y - 15, x + 7, y - 9, c[1]); R.rect(x - 13, y - 15, x + 7, y - 14, c[2]);
    for (const i of [-12, -9, 3, 6]) R.rect(x + i, y - 8, x + i + 1, y, K);
    R.rect(x - 20, y - 22, x - 12, y - 14, K); R.rect(x - 19, y - 21, x - 13, y - 15, c[1]); R.rect(x - 21, y - 17, x - 19, y - 14, c[2]); const o = Math.sin(t * 1.5) > 0.7 ? 1 : 0; R.rect(x - 15 + o, y - 27, x - 14 + o, y - 21, K); R.pset(x - 18, y - 19, K);
    const c2 = ri(Math.sin(t * 2.4) * 2); R.linea(x + 8, y - 14, x + 10 + c2, y - 6, K); R.linea(x - 16, y - 14, 56, 138, H('#a8844a')); }
  { const x = 150, y = 166, b = Math.sin(t * 2) > 0 ? 1 : 0; R.rect(x - 9, y - 4 - b, x + 6, y, K); R.rect(x - 8, y - 3 - b, x + 5, y - 1, H('#a8784a')); R.rect(x + 3, y - 6, x + 8, y - 1, K); R.rect(x + 4, y - 5, x + 7, y - 2, H('#c8986a')); R.pset(x + 7, y - 4, K); R.linea(x - 9, y - 1, x - 13, y, K); }
  // la mujer del cántaro cruza al fondo (de derecha a izquierda)
  { const u = tramo(t, @E(0.3), @E(5.0)), x = ri(lerp(200, 60, u)); R.recorte([0, 0, 319, 147]); R.actor(EN.aldeanaEN, x, 147, t, { dir: -1, anda: true }); R.recorte(null);
    R.disco(x + 7, 118, 4, K); R.disco(x + 7, 118, 3, H('#b0683a')); R.pset(x + 6, 116, H('#d09060')); R.rect(x + 6, 113, x + 8, 115, K); }
  // el escriba vuelve con sus rollos bajo el brazo, abre la puerta y entra
  const u = ease(tramo(t, @E(0.2), @E(3.7))), sx = ri(lerp(-16, 233, u)), abre = ease(tramo(t, @E(3.6), @E(4.0))), entra = tramo(t, @E(4.1), @E(4.9));
  // la hoja de la puerta (se abre hacia dentro: se estrecha)
  { const w = ri(lerp(28, 5, abre)); for (let x = 226; x < 226 + w; x++) for (let y = 100; y < 146; y++) R.pset(x, y, x === 226 + w - 1 ? K : ((x - 226) % 7 === 0 ? H('#4a2e1a') : (y % 15 === 0 ? H('#5a3a22') : H('#7a5232')))); if (abre > 0.2) R.halo(240, 130, 16 * abre, [H('#5a3a22'), H('#8a5a32')], 0.6); }
  if (entra < 1) { if (entra > 0) R.recorte([226, 0, 254, 179]); const r = R.actor(EN.escribaEN, sx, ri(148 - entra * 3), t, { dir: 1, anda: (u > 0 && u < 1) || entra > 0, sostiene: true, sonrisa: t > @E(3.4) });
    if (r && r.mano) T.d_rollo(R, r.mano[0], r.mano[1], { mini: true, t }); R.recorte(null); if (entra > 0) tiñe(226, 100, 254, 147, H('#140e10'), entra * 0.9); }
};

// ── E2 · el mapa del imperio sobre la mesa (fondo local): la chincheta en «Judea»; en «carved up» el oro se raja y el
// imperio se parte en tres que se separan; la moneda de Alejandro rueda y cae en «Alexander» ──
const MAP = { x0: 18, y0: 22, x1: 300, y1: 166, lon0: 17, lon1: 61, lat0: 21, lat1: 45.5 };
const PJ = ([lon, lat]) => [MAP.x0 + (lon - MAP.lon0) / (MAP.lon1 - MAP.lon0) * (MAP.x1 - MAP.x0), MAP.y1 - (lat - MAP.lat0) / (MAP.lat1 - MAP.lat0) * (MAP.y1 - MAP.y0)];
const MARES = [
  [[17, 30.5], [17, 40.2], [19, 40.3], [20.5, 39.5], [21.4, 37.4], [22.6, 36.4], [23.2, 37.8], [24, 38.3], [22.9, 40.4], [24, 40.9], [26, 40.8], [26.6, 39.6], [26.8, 38.2], [27.6, 37.1], [28.4, 36.6], [30.6, 36.6], [32.6, 36.1], [34.5, 36.7], [36.2, 36.7], [35.8, 35], [35.3, 33.4], [34.6, 31.6], [32.4, 31.2], [30.2, 31.4], [28.6, 30.9], [25.2, 31.7], [23, 32.7], [20.1, 31.1]],
  [[28, 41.3], [28.6, 43.4], [28.3, 44.6], [30.2, 45.6], [33.4, 45.9], [36.6, 45.4], [39.2, 44.4], [41.6, 42], [39.6, 41], [36.6, 41.7], [34.2, 42], [31.2, 41.1]],
  [[32.4, 29.9], [34.6, 28.4], [36.6, 25.4], [38.4, 23.2], [39.6, 21], [41.5, 21], [39.3, 23], [37.5, 25.6], [35.8, 27.4], [33.8, 29.2]],
  [[47.8, 30], [50.2, 29.6], [51.4, 27.6], [54.4, 25.4], [56.3, 26.6], [56.6, 24.4], [54, 24.2], [51.6, 24.6], [50.2, 26], [48.6, 28.3]],
  [[47, 44.6], [49.4, 46.4], [51.6, 45.4], [51.4, 42.4], [53, 40.6], [53.8, 37.4], [51, 36.7], [49, 37.6], [49.6, 40.4], [47.6, 42.4]],
  [[56.4, 26.5], [57, 25.5], [61, 25.2], [61, 21], [59.5, 21], [58.6, 23.6]],
];
const IMPERIO = [[19.6, 41.8], [22, 42.4], [26.4, 42.3], [28.2, 41.4], [31.2, 41.1], [34.2, 42], [36.6, 41.7], [39.6, 41], [41.6, 42], [44, 42.4], [47.6, 42.4], [49.6, 40.4], [49, 37.6], [51, 36.7], [53.8, 37.4], [56, 38.5], [59, 39], [61, 39], [61, 25.6], [57, 25.5], [56.6, 24.4], [56.3, 26.6], [54.4, 25.4], [51.4, 27.6], [50.2, 29.6], [47.8, 30], [45, 31], [42, 32], [39.6, 31.6], [37.4, 30.2], [35, 29.6], [34.6, 28.4], [32.4, 29.9], [33.8, 29.2], [33.2, 26.4], [32.8, 24], [30.2, 24], [28.4, 26], [25.2, 29.2], [25, 31.7], [20.1, 31.1], [17, 30.5], [17, 40.2], [19, 40.3]];
const dentro = (pts, x, y) => { let s = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) s = !s; } return s; };
// a qué parte del imperio va cada punto: 1 Macedonia y Grecia (verde), 2 los seléucidas (rojo), 3 los ptolomeos (azul)
const parte = (lon, lat) => (lat < 33.6 && lon < 36.6) || (lat < 29.5 && lon < 40) ? 3 : lon < 29.4 ? 1 : 2;
const COLP = [null, RAM('#4a7a3a', '#7aa85a', '#a8cc80'), RAM('#9a3a2a', '#c8644a', '#e8946a'), RAM('#2a5a8a', '#4a86b8', '#7ab0d8')];
let MASCARA = null;
const e2Mascara = () => { if (MASCARA) return MASCARA; MASCARA = new Uint8Array(320 * 180);
  const mares = MARES.map((p) => p.map(PJ)), imp = IMPERIO.map(PJ);
  for (let y = MAP.y0; y <= MAP.y1; y++) for (let x = MAP.x0; x <= MAP.x1; x++) { const px = x + 0.5, py = y + 0.5; let m = 0; if (mares.some((p) => dentro(p, px, py))) m = 0; else if (dentro(imp, px, py)) { const lon = MAP.lon0 + (x - MAP.x0) / (MAP.x1 - MAP.x0) * (MAP.lon1 - MAP.lon0), lat = MAP.lat0 + (MAP.y1 - y) / (MAP.y1 - MAP.y0) * (MAP.lat1 - MAP.lat0); m = 1 + parte(lon, lat); } else m = 1; MASCARA[y * 320 + x] = m; }
  return MASCARA; };
const PERG = RAM('#6a5032', '#9a7c52', '#c4a676', '#e0c896', '#f0dcae');
const e2Fijo = () => {
  const M = e2Mascara();
  // la mesa de madera oscura alrededor del mapa
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const vet = Math.sin(y * 0.09 + Math.sin(x * 0.02 + y * 0.01) * 3) > 0.8; R.pset(x, y, rampa(MADERA, 1.6 + (vet ? -0.7 : 0) + (hh(x, y >> 2, 41) - 0.5) * 0.6 + Math.max(0, 1 - Math.hypot(x - 300, y - 170) / 200) * 1.2, x, y)); }
  // el pergamino: mar con ondas, tierra con matas, costa sombreada
  for (let y = MAP.y0; y <= MAP.y1; y++) for (let x = MAP.x0; x <= MAP.x1; x++) { const m = M[y * 320 + x]; let c;
    if (m === 0) { const costa = M[y * 320 + x - 2] || M[y * 320 + x + 2] || M[(y - 2) * 320 + x] || M[(y + 2) * 320 + x]; c = rampa(RAM('#5a7a80', '#7a9a98', '#9ab8b0', '#bcd0c0'), 2.1 + (hh(x >> 1, y, 42) - 0.5) * 0.5 + (costa ? 0.9 : 0) + ((x + y * 3) % 11 === 0 ? -0.6 : 0), x, y); }
    else { const costa = !M[y * 320 + x - 1] || !M[y * 320 + x + 1] || !M[(y - 1) * 320 + x] || !M[(y + 1) * 320 + x]; c = costa ? H('#5a3e24') : rampa(PERG, 3 + (hh(x >> 1, y >> 1, 43) - 0.5) * 0.9, x, y); }
    R.pset(x, y, c); }
  // ondas de buril en el mar y matas en la tierra
  for (let k = 0; k < 70; k++) { const x = ri(MAP.x0 + hh(k, 1, 44) * (MAP.x1 - MAP.x0)), y = ri(MAP.y0 + hh(k, 2, 44) * (MAP.y1 - MAP.y0)); if (M[y * 320 + x] === 0 && M[y * 320 + x + 4] === 0) { R.pset(x, y, H('#4a6a72')); R.pset(x + 1, y - 1, H('#4a6a72')); R.pset(x + 2, y, H('#4a6a72')); R.pset(x + 3, y - 1, H('#4a6a72')); }
    else if (M[y * 320 + x] && hh(k, 3, 44) > 0.5) { R.pset(x, y, H('#7a6a3a')); R.pset(x - 1, y + 1, H('#7a6a3a')); R.pset(x + 1, y + 1, H('#7a6a3a')); } }
  // los ríos: el Nilo, el Tigris y el Éufrates
  for (const rio of [[[31.2, 30.6], [31, 29], [30.8, 27.2], [31.6, 25.6], [32.8, 24], [32.6, 21]], [[47.8, 30], [46, 31.6], [44.6, 33.2], [43.4, 35.4], [42.4, 37.2], [41, 38.4]], [[47.8, 30], [45.6, 31], [43.4, 32.6], [41, 34.4], [39.4, 36], [38.4, 38.4]]]) { const p = rio.map(PJ); for (let i = 0; i < p.length - 1; i++) R.linea(ri(p[i][0]), ri(p[i][1]), ri(p[i + 1][0]), ri(p[i + 1][1]), H('#5a7a80')); }
  // el borde del pergamino: mordido, con su sombra en la mesa y las esquinas sujetas con piedras
  for (let x = MAP.x0 - 2; x <= MAP.x1 + 2; x++) { R.pset(x, MAP.y0 - 1, H('#5a3e24')); R.pset(x, MAP.y1 + 1, H('#5a3e24')); R.pset(x + 2, MAP.y1 + 2, MADERA[0]); R.pset(x + 2, MAP.y1 + 3, MADERA[0]); }
  for (let y = MAP.y0 - 1; y <= MAP.y1 + 1; y++) { R.pset(MAP.x0 - 1, y, H('#5a3e24')); R.pset(MAP.x1 + 1, y, H('#5a3e24')); R.pset(MAP.x1 + 2, y + 2, MADERA[0]); R.pset(MAP.x1 + 3, y + 2, MADERA[0]); }
  for (const [px, py] of [[MAP.x0 + 2, MAP.y1 - 2], [MAP.x0 + 2, MAP.y0 + 3]]) { R.disco(px, py, 6, K); R.disco(px, py, 5, H('#8a8478')); R.disco(px - 2, py - 2, 2, H('#c0b8a8')); }
  // la rosa de los vientos (en el mar, sin letras)
  { const [cx, cy] = PJ([19.2, 34.6]); for (let k = 0; k < 8; k++) { const a = k / 8 * 6.28 - 1.57, l = k % 2 ? 5 : 9; R.linea(ri(cx), ri(cy), ri(cx + Math.cos(a) * l), ri(cy + Math.sin(a) * l), k === 0 ? H('#a83a28') : H('#4a3a24')); } R.disco(ri(cx), ri(cy), 2, H('#e0c896')); }
};
const e2 = (t) => {
  capa('e2', e2Fijo);
  const M = e2Mascara(), cort = ease(tramo(t, @E(7.5), @E(9.3))), sep = ease(tramo(t, @E(8.9), @E(10.0)));
  const OFF = [null, [-4 * sep, -3 * sep], [5 * sep, -2 * sep], [-1 * sep, 4 * sep]];
  // el imperio de Alejandro en oro; tras el corte, cada parte con su color y separada
  for (let y = MAP.y0; y <= MAP.y1; y++) for (let x = MAP.x0; x <= MAP.x1; x++) { const m = M[y * 320 + x]; if (m < 2) continue; const p = m - 1, [ox, oy] = OFF[p], X = ri(x + ox), Y = ri(y + oy);
    const borde = M[y * 320 + x - 1] !== m || M[y * 320 + x + 1] !== m || M[(y - 1) * 320 + x] !== m || M[(y + 1) * 320 + x] !== m;
    const oro = (hh(x >> 1, y >> 1, 45) - 0.5) * 0.6 + ((x + y) % 4 === 0 ? 0.8 : 0);
    const c = cort < 0.99 ? rampa(RAM('#8a6a2a', '#c8a040', '#e8c860'), 1.2 + oro, x, y) : rampa(COLP[p], 1.1 + oro, x, y);
    R.pset(X, Y, borde && sep > 0.05 ? K : mez(R.pget(X, Y), c, 0.55)); }
  // las rayas del corte (siguen la daga)
  if (cort > 0 && cort < 1) { for (let y = MAP.y0; y <= MAP.y1; y++) for (let x = MAP.x0; x <= MAP.x1; x++) { const m = M[y * 320 + x]; if (m < 2) continue; if (M[y * 320 + x + 1] >= 2 && M[y * 320 + x + 1] !== m || M[(y + 1) * 320 + x] >= 2 && M[(y + 1) * 320 + x] !== m) { if ((y - MAP.y0) / (MAP.y1 - MAP.y0) < cort * 1.2) R.pset(x, y, H('#2a1a10')); } } }
  // Judea: la chincheta roja en «Judea»
  const [jx, jy] = PJ([35.2, 31.8]); T.chincheta(R, ri(jx + OFF[3][0]), ri(jy + OFF[3][1]), t, T.C.rojo, { baja: tramo(t, @E(5.5), @E(5.9)) }); if (t > @E(5.9)) AT.anillo(R, ri(jx + OFF[3][0]), ri(jy + OFF[3][1]) - 3, 9, 6, t, tramo(t, @E(6.0), @E(6.4)));
  // la vela y su luz en la esquina de abajo a la izquierda
  R.rect(6, 150, 14, 172, K); R.rect(7, 151, 13, 172, H('#e8dcc0')); R.rect(7, 151, 8, 172, H('#fff4e0')); llama(10, 148, t, 20);
  // la moneda de Alejandro (el casco con piel de león, en silueta) rueda y cae en «Alexander»
  { const u = tramo(t, @E(7.9), @E(9.0)), cx = ri(lerp(330, 236, ease(u))), cy = ri(150 - Math.abs(Math.sin(u * 9)) * 6 * (1 - u)), w = u < 1 ? Math.max(1, ri(Math.abs(Math.cos(t * 9)) * 8)) : 8;
    for (let j = -8; j <= 8; j++) for (let i = -w; i <= w; i++) if ((i / w) ** 2 + (j / 8) ** 2 <= 1) { const e = (i / w) ** 2 + (j / 8) ** 2 > 0.7; R.pset(cx + i, cy + j, e ? H('#8a6a1a') : (i + j) < -2 ? H('#f8e090') : H('#e0b840')); }
    if (w > 6) { R.disco(cx, cy - 1, 3, H('#a8842a')); R.rect(cx - 3, cy - 5, cx + 1, cy - 4, H('#a8842a')); R.pset(cx + 3, cy, H('#a8842a')); R.pset(cx + 2, cy + 2, H('#a8842a')); R.rect(cx - 1, cy + 2, cx, cy + 4, H('#a8842a')); } }
  // el casco del general junto al mapa (arriba a la derecha, bajo la zona de Atom)
  { const x = 262, y = 62; R.disco(x, y, 11, K); R.disco(x, y, 10, H('#b08030')); R.disco(x - 3, y - 3, 4, H('#e8c060')); R.rect(x - 11, y, x + 11, y + 6, H('#b08030')); R.rect(x - 11, y + 5, x + 11, y + 6, K); R.rect(x - 8, y + 1, x - 3, y + 6, H('#3a2410'));
    for (let i = -10; i <= 10; i++) { const s = ri(Math.sin(t * 2 + i * 0.4) * 0.6); R.rect(x + i, y - 16 + s + Math.abs(i) / 3, x + i, y - 10, i % 3 ? H('#c83a2a') : H('#e85a3a')); } }
  // el frente de la grieta: polvo de oro que salta mientras el imperio se raja
  if (cort > 0 && cort < 1) { const yy = ri(MAP.y0 + (MAP.y1 - MAP.y0) * cort * 1.2); for (let k = 0; k < 14; k++) { const x = ri(PJ([29.4, 40])[0] + (hh(k, Math.floor(t * 12), 46) - 0.5) * 120), y = yy + ri((hh(k, 2, 46) - 0.5) * 10); if (y < MAP.y1 && M[y * 320 + x] >= 2) { R.pset(x, y, H('#fff0a0')); R.pset(x, y - 1, H('#e8c060')); } } }
};

// ── E3 · el cuarto del escriba de noche (judea·escriba, general): moja el cálamo, escribe en arameo a la luz de la
// lámpara; los soldados griegos cruzan por la ventana ──
const e3 = (t) => {
  const esc = lerp(0.18, 0.62, tramo(t, @E(11.2), @E(15.0)));
  const r = T.judea(R, t, { escribe: esc, soldadosT: @E(11.0) });
  // moja el cálamo en el tintero al empezar y en «Aramaic»; si no, escribe
  const moja = (t > @E(10.7) && t < @E(11.3)) || (t > @E(12.9) && t < @E(13.4)), alisa = t > @E(14.2) && t < @E(14.9);
  const mano = moja ? [196, 139] : alisa ? [ri(170 + Math.sin(t * 6) * 8), 141] : r.pluma;
  R.actor(EN.escribaEN, 118, 150, t, { dir: 1, sostiene: mano, habla: false });
  T.judeaDelante(R, t, {});
};

// ── E4 · la cima de noche (fondo local): Enoc mira el cielo; en «angel» baja la luz alada, en «takes» le tiende la mano
// y en «journey» suben los dos ──
const NOCHE4 = RAM('#04081a', '#0a1230', '#121e48', '#1c2c62', '#283e7c');
const e4Fijo = () => {
  cieloT(0, 140, NOCHE4, [190, 150, 140, 0.8]);
  for (let y = 16; y < 120; y++) for (let x = 0; x < 320; x++) { const d = Math.abs((x - 300) * -0.38 - (y - 10)) / 16; if (d < 1 && !(x > 274 && y < 48)) { const v = (1 - d) * (0.6 + hh(x >> 1, y >> 1, 51) * 0.8); if (v > 0.5 + di(x, y) * 0.5) R.pset(x, y, mez(R.pget(x, y), H('#9a8ac8'), v * 0.3)); } }
  estrellasF(130, 180, 52, [H('#8a94c8'), H('#e8ecff')]);
  // los montes lejanos y una aldea dormida con sus luces
  for (let x = 0; x < 320; x++) { const a = 118 + Math.sin(x * 0.025) * 8 + Math.sin(x * 0.09) * 3, b = 132 + Math.sin(x * 0.04 + 2) * 5; for (let y = ri(a); y < 180; y++) R.pset(x, y, y < b ? H('#141c3a') : H('#0e1430')); }
  for (let k = 0; k < 9; k++) { const x = 230 + k * 9 + ri(hh(k, 1, 53) * 4), y = 134 + ri(hh(k, 2, 53) * 4); R.rect(x, y, x + 6, y + 4, H('#1a2240')); R.pset(x + 2, y + 2, H('#e8a040')); }
  // la cima rocosa: losas, grietas, hierba
  const ROCA = RAM('#141626', '#22243a', '#34364e', '#4a4c66', '#62647e');
  for (let y = 120; y < 180; y++) for (let x = 0; x < 320; x++) { const top = 150 - 26 * Math.exp(-(((x - 140) / 110) ** 2)) + Math.sin(x * 0.2) * 1.5; if (y < top) continue;
    let v = 2.6 - (y - top) / 40 + (hh(x >> 2, y >> 1, 54) - 0.5) * 1.2 + (y - top < 1.5 ? 1.2 : 0) - (x - 140) / 300; if (hh(x >> 3, y >> 2, 55) < 0.1) v -= 1; R.pset(x, y, rampa(ROCA, v, x, y)); }
  for (let k = 0; k < 18; k++) { const x = ri(10 + hh(k, 1, 56) * 300), y = ri(150 - 26 * Math.exp(-(((x - 140) / 110) ** 2)) + 2 + hh(k, 2, 56) * 20); R.disco(x, y, 2 + (k % 3), ROCA[1]); R.disco(x - 1, y - 1, 1 + (k % 3), ROCA[3]); R.pset(x - 1, y - 2, ROCA[4]); }
};
const olivo = (x, base, t, s = 1) => { // un olivo retorcido con su copa plateada que se mece
  R.poligono([[x - 3, base], [x + 4, base], [x + 2, base - 14 * s], [x + 8, base - 26 * s], [x + 4, base - 28 * s], [x - 1, base - 18 * s], [x - 6, base - 26 * s], [x - 9, base - 24 * s], [x - 2, base - 14 * s]], H('#2a2230'));
  const O = RAM('#1a2a28', '#2a3e3a', '#40564e', '#5e7468');
  for (let k = 0; k < 16; k++) { const cx = ri(x + (hh(k, 1, 57) - 0.5) * 50 * s + Math.sin(t * 1.2 + k) * 1), cy = ri(base - 30 * s - hh(k, 2, 57) * 22 * s), r = ri((4 + hh(k, 3, 57) * 4) * s); R.disco(cx, cy + 1, r, O[0]); R.disco(cx - 1, cy, r - 1, O[1 + (k % 2)]); R.pset(cx - 2, cy - 2, O[3]); }
};
const e4 = (t) => {
  capa('e4', e4Fijo);
  titilan(t, 126, 36, 58, H('#ffffff'));
  olivo(278, 132, t, 1.1);
  // las ovejas que duermen y respiran, y las luciérnagas
  for (const [ox, oy, d] of [[48, 150, 1], [76, 156, -1], [228, 150, -1]]) { const b = Math.sin(t * 1.6 + ox) > 0 ? 1 : 0, cab = Math.sin(t * 0.5 + ox) > 0.8 ? 1 : 0;
    R.disco(ox, oy - 4 - b, 7, K); R.disco(ox, oy - 4 - b, 6, H('#a8a8bc')); for (let k = 0; k < 5; k++) R.disco(ox - 4 + k * 2, oy - 7 - b + (k % 2), 2, H('#c8c8d8')); R.pset(ox - 3, oy - 9 - b, H('#e8e8f4'));
    const hx = ox + d * 7; R.rect(hx - 2, oy - 7 + cab, hx + 2, oy - 3 + cab, K); R.rect(hx - 1, oy - 6 + cab, hx + 1, oy - 4 + cab, H('#3a3a4a')); R.pset(hx + d, oy - 5 + cab, H('#e8e8f4')); R.pset(hx - d * 2, oy - 7 + cab, H('#2a2a38')); }
  // la hoguera del pastor (abajo a la izquierda) con su humo, y el cayado clavado
  { const fx = 22, fy = 170; for (let k = -6; k <= 6; k += 3) { R.linea(fx + k, fy + 2, fx - k / 2, fy - 3, H('#3a2418')); } R.halo(fx, fy - 4, 24 + Math.sin(t * 11) * 2, [H('#2a1c2a'), H('#4a2a2a'), H('#7a3a22')], 0.9); llama(fx, fy - 2, t, 10); llama(fx + 3, fy - 1, t + 0.4, 6);
    for (let k = 0; k < 5; k++) { const u = (t * 0.25 + k / 5) % 1; R.disco(ri(fx + Math.sin(t + k) * 3 + u * 14), ri(fy - 12 - u * 50), 1 + ri(u * 3), mez(H('#4a4a62'), H('#1a2246'), u)); } }
  R.linea(98, 160, 104, 130, H('#5a4030')); R.linea(104, 130, 108, 128, H('#5a4030')); R.pset(109, 130, H('#5a4030'));
  // matas de hierba que se mecen por la ladera
  for (let k = 0; k < 22; k++) { const x = ri(8 + hh(k, 1, 60) * 300), y = ri(150 - 26 * Math.exp(-(((x - 140) / 110) ** 2)) + 4 + hh(k, 2, 60) * 22); for (let i = -2; i <= 2; i++) R.linea(x + i, y, ri(x + i * 1.6 + Math.sin(t * 1.8 + k) * 1.2), y - 4 - (2 - Math.abs(i)), i % 2 ? H('#2a3a2a') : H('#3a4e34')); if (k % 4 === 0) R.pset(x, y - 6, H('#c8b8e8')); }
  for (let k = 0; k < 6; k++) { const x = ri(30 + hh(k, 1, 59) * 260 + Math.sin(t * 0.7 + k) * 8), y = ri(132 + Math.sin(t * 0.9 + k * 2) * 6 + hh(k, 2, 59) * 20); if (Math.sin(t * 3 + k) > 0) { R.pset(x, y, H('#e8f070')); R.pset(x, y - 1, H('#a8b040')); } }
  // el ángel baja en «angel», le tiende la mano en «takes» y suben juntos en «journey»
  const baja = ease(tramo(t, @E(17.8), @E(19.2))), sube = ease(tramo(t, @E(20.3), @E(21.0))), dy = ri(sube * 26);
  const ay = ri(lerp(-30, 130, baja)) - dy; if (baja > 0) { T.b_angelLuz(R, 168, ay, t, { dir: -1, senala: t > @E(19.3), alas: 1 }); chispas(168, ay, 20, 30, t, 6); }
  const ex = 120, ey = 129 - dy;
  if (sube > 0) { R.recorte([0, 0, 319, 179]); chispas(ex + 7, ey + 4, 14, 20, t, 8); }
  R.actor(EN.enocEN, ex, ey, t, { dir: 1, sorpresa: baja > 0.3 && t < @E(19.3), dedo: t > @E(19.3) && t < @E(20.3), sonrisa: t > @E(20.3), brazos: false });
  icono('!', ex + 4, ey - 40, t, @E(18.6));
};

// ── E5 · el cielo de Enoc (judea·cielo, general): caminan hacia las puertas; en «gates» se enciende la del sol; en
// «storehouses» las tinajas destapan los vientos y en «winds» la ráfaga le vuela el manto ──
const e5 = (t) => {
  const pu = t < @E(22.6) ? -1 : 2, vi = lerp(0.1, 1, ease(tramo(t, @E(24.7), @E(26.0))));
  const w = ease(tramo(t, @E(21.0), @E(22.6))), ex = ri(lerp(36, 96, w)), anx = ri(lerp(80, 138, w));
  const r = T.judea(R, t, { encuadre: 'cielo', puerta: pu, vientos: vi, angel: anx, angelDir: t > @E(24.6) && t < @E(26.4) ? -1 : 1 });
  const raf = tramo(t, @E(25.9), @E(26.9));
  R.actor(EN.enocEN, ex, 150, t, { dir: t > @E(24.7) && t < @E(26.6) ? -1 : 1, anda: w > 0 && w < 1, sorpresa: (t > @E(22.7) && t < @E(23.6)) || (raf > 0 && raf < 0.7), sonrisa: t > @E(23.6) && !(raf > 0 && raf < 0.7) });
  // la ráfaga: rayas de viento que cruzan sobre él
  if (raf > 0 && raf < 1) for (let k = 0; k < 6; k++) { const x = ri(lerp(-20, 200, raf) + k * 14 - 40), y = 112 + k * 6; R.linea(x, y, x + 14, y - 1, H('#c8d8ff')); R.pset(x + 15, y - 2, H('#ffffff')); }
  if (t > @E(22.64)) AT.anillo(R, r.puertas[2][0], r.puertas[2][1], 13, 26, t, tramo(t, @E(22.7), @E(23.2)) * (1 - tramo(t, @E(24.4), @E(24.6))));
  T.judeaDelante(R, t, { encuadre: 'cielo' });
};

// ── E6 · los caminos de la luna (fondo local): la luna recorre su órbita en «paths of the moon»; Enoc la sigue con el
// dedo y en «making it up» las fases se encienden una a una ──
const NOCHE6 = RAM('#0a0820', '#141238', '#201c52', '#2e2a6a', '#423a82');
const LUNA = { cx: 176, cy: 128, rx: 150, ry: 86 };
const lunaEn = (a) => [LUNA.cx + Math.cos(a) * LUNA.rx, LUNA.cy + Math.sin(a) * LUNA.ry];
const e6Fijo = () => {
  cieloT(0, 180, NOCHE6, [176, 60, 160, 0.6]); estrellasF(175, 220, 61, [H('#8a8ac8'), H('#f0f0ff')]);
  // la órbita punteada (de izquierda a derecha por arriba)
  for (let q = 0; q < 200; q++) { const a = Math.PI + q / 200 * Math.PI, [x, y] = lunaEn(a); if (q % 2 === 0 && !(x > 274 && y < 48)) { R.pset(ri(x), ri(y), q % 4 ? H('#a8a4e0') : H('#d8d4ff')); R.pset(ri(x), ri(y) + 1, H('#1a1648')); } }
};
const fase = (x, y, r, f, cl, cs) => { // la luna en la fase f (0 nueva … 0,5 llena … 1 nueva)
  R.disco(x, y, r + 1, K); R.disco(x, y, r, cs); const k = Math.cos(f * Math.PI * 2);
  for (let j = -r; j <= r; j++) { const w = Math.sqrt(Math.max(0, r * r - j * j)); for (let i = -ri(w); i <= ri(w); i++) { const u = i / Math.max(1, w); const lit = f < 0.5 ? u > k : u < -k; if (lit) R.pset(x + i, y + j, hh(x + i, y + j, 62) < 0.08 ? mez(cl, cs, 0.4) : cl); } } };
const e6 = (t) => {
  capa('e6', e6Fijo);
  titilan(t, 170, 44, 63, H('#ffffff'));
  nubes(t, [0, 16, 270, 120], RAM('#5a4a9a', '#3a3078', '#262060'), [[10, 96, 70, 3], [160, 70, 50, 2], [240, 104, 60, 4.2]]);
  // las ocho fases pálidas a lo largo del camino; en «making it up» se encienden una a una
  for (let k = 0; k < 7; k++) { const a = Math.PI + (k + 0.5) / 7 * Math.PI, [x, y] = lunaEn(a), on = tramo(t, @E(29.6) + k * 0.22, @E(29.8) + k * 0.22);
    fase(ri(x), ri(y), 6, (k + 0.5) / 7, on > 0.5 ? H('#f4ecc8') : H('#6a6a9a'), on > 0.5 ? H('#3a3a6a') : H('#2a2858')); }
  // la luna grande recorre el camino
  const a = Math.PI + lerp(0.12, 0.62, ease(tramo(t, @E(27.4), @E(31.1)))) * Math.PI, [lx, ly] = lunaEn(a);
  R.halo(ri(lx), ri(ly), 22, [H('#2a2866'), H('#3a3a80'), H('#5a5a9a')], 1); fase(ri(lx), ri(ly), 11, (a - Math.PI) / Math.PI, H('#fff6d8'), H('#3a3a6e'));
  // el banco de nubes donde están Enoc y el ángel
  for (let k = 0; k < 15; k++) { const x = -14 + k * 24 + ri(Math.sin(t * 0.6 + k) * 2), y = 160 + (k % 3) * 4 + (k > 9 ? 8 : 0); R.disco(x, y + 4, 17, H('#4a4a8a')); R.disco(x, y + 2, 16, H('#6a6aa8')); R.disco(x - 2, y - 1, 13, H('#9a9ac8')); R.disco(x - 5, y - 4, 7, H('#c8c8e8')); R.pset(x - 7, y - 7, H('#ececff')); }
  for (let y = 170; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, hh(x >> 1, y, 64) > 0.5 ? H('#5a5a98') : H('#4a4a8a'));
  T.b_angelLuz(R, 112, 150, t, { dir: 1, senala: true, alas: 1 });
  R.actor(EN.enocEN, 60, 152, t, { dir: 1, dedo: t > @E(27.6) && t < @E(30.0), sorpresa: t > @E(29.7) && t < @E(30.6), sonrisa: t > @E(30.6) });
  chispas(80, 158, 120, 20, t, 6, H('#c8c8ff'));
};

// ── E7 · las puertas del sol de cerca (judea·cielo·puertas): el sol sale por la tercera en «filling»; Enoc se acerca
// y alza los brazos en «silence»; el ángel al lado (el último plano: lo congela en-calendario) ──
const e7 = (t) => {
  const sale = ease(tramo(t, @E(31.3), @E(34.0)));
  T.judea(R, t, { encuadre: 'cielo', camara: 'puertas', puerta: 2, sale, angel: 222 });
  const w = ease(tramo(t, @E(31.2), @E(32.4))), ex = ri(lerp(58, 104, w));
  R.actor(EN.enocEN, ex, 164, t, { dir: 1, anda: w > 0 && w < 1, brazos: t > @E(32.3) && t < @E(33.9), sonrisa: t > @E(32.6) });
};
'''

# ── LA PAUSA «FÍJATE» (en-calendario) ─────────────────────────────────────────────────────────────────────────────────
CAL = r'''
// los instantes congelados de cada plano (los de en-escriba y en-genesis, en segundos de su escena)
const TF7 = 34.633, TF5 = 27.3, TF3 = 15.2, TF4 = 20.9, TF1 = 4.9, TF6 = 31.1, TF_G6 = 31.7;
const VOZ = [[@C(0.2), @C(4.02)], [@C(4.58), @C(10.28)], [@C(10.76), @C(16.96)], [@C(17.78), @C(23.22)], [@C(23.8), @C(32.74)], [@C(33.58), @C(38.48)], [@C(38.98), @C(44.56)]];
const habla = (t) => (VOZ.some(([a, b]) => t > a && t < b) && Math.sin(t * 17) > -0.2 ? 1 : 0);
const pausaU = (t) => 1;
const Q2 = @C(4.58), Q3 = @C(10.76), Q4 = @C(17.78), Q5 = @C(23.8), Q6 = @C(28.54), Q7 = @C(33.58), Q8 = @C(38.98);
const congela = (f, tf, u = 1) => { f(tf); AT.pausa(R, u); vin(u); };
// el calendario que sube del suelo al aparecer (k 0–1)
const calendario = (x, y, t, k, o) => { if (k <= 0) return null; const dy = ri((1 - ease(k)) * 150); R.recorte([0, 0, 319, 179]); const r = T.pausa(R, x, y + dy, t, { cual: 'calendario', ...o }); R.recorte(null); return r; };
// la tarta que lleva Atom en la mano
const tartaMano = (mx, my, t) => { R.rect(mx - 7, my, mx + 7, my + 1, K); R.rect(mx - 6, my - 1, mx + 6, my - 1, H('#c8ccd4')); R.rect(mx - 5, my - 7, mx + 5, my - 2, K); R.rect(mx - 4, my - 6, mx + 4, my - 2, H('#f4a8c0')); R.rect(mx - 4, my - 6, mx + 4, my - 5, H('#fff0f4'));
  R.pset(mx - 2, my - 7, H('#d82a3a')); R.pset(mx + 2, my - 7, H('#d82a3a')); R.rect(mx, my - 10, mx, my - 7, H('#e8e0ff')); R.pset(mx + ri(Math.sin(t * 12)), my - 11, H('#ffd040')); R.pset(mx, my - 12, H('#fff4c0')); };

// ── Q1 · las puertas congeladas (el último fotograma de en-escriba): entra Atom, señala el sol en «journey» y en
// «practical idea» se le enciende la idea («!») ──
const q1 = (t) => {
  congela(e7, TF7, ease(tramo(t, 0, 0.35)));
  const u = ease(tramo(t, @C(0.3), @C(1.7))), x = ri(lerp(340, 178, u));
  if (t > @C(1.9)) AT.anillo(R, 136, 112, 22, 40, t, tramo(t, @C(1.9), @C(2.4)));
  AT.atom(R, x, 176, t, { s: 2, dir: -1, pose: u < 1 ? 'camina' : t < @C(3.0) ? 'senala' : 'piensa', cara: t > @C(3.0) ? 'sonrisa' : 'normal', habla: habla(t) });
  icono('!', x - 2, 102, t, @C(3.1), H('#ffe890'), 3);
};
// ── Q2 · el cielo congelado: en «year» sube el calendario redondo, «364» en su palabra y «52» en «weeks» ──
const q2 = (t) => {
  congela(e5, TF5);
  const r = calendario(180, 172, t, tramo(t, @C(5.6), @C(6.1)), { numero: t > @C(6.48), giro: lerp(0, 1, ease(tramo(t, @C(9.3), @C(10.6)))) });
  if (t > @C(9.4) && r) { cifra('52', 252, 112, t, @C(9.4), { tam: 16 }); AT.anillo(R, 180, 124, 40, 40, t, tramo(t, @C(9.4), @C(9.9))); }
  AT.atom(R, 66, 176, t, { s: 2, dir: 1, pose: t < @C(5.7) ? 'quieto' : t < @C(8.6) ? 'senala' : 'brazos', cara: t > @C(6.5) ? 'sonrisa' : 'normal', habla: habla(t) });
};
// ── Q3 · el cuarto del escriba congelado: el calendario gira «year after year» y la fiesta (la semana de oro) vuelve
// siempre arriba, a la aguja, como un reloj; en «clock», el visto bueno ──
const q3 = (t) => {
  congela(e3, TF3);
  const g = ease(tramo(t, @C(11.3), @C(16.4))) * 3, gi = g - Math.floor(g);
  calendario(206, 172, t, tramo(t, Q3 + 0.05, Q3 + 0.5), { numero: true, giro: g });
  // la banderita de la fiesta en la semana de oro: brilla cada vez que pasa por la aguja
  if (gi < 0.06 || gi > 0.94 || g === 0) { for (let k = 0; k < 6; k++) { const a = k / 6 * 6.28 + t * 2; R.pset(ri(206 + Math.cos(a) * 8), ri(84 + Math.sin(a) * 5), H('#fff4a0')); } }
  if (t > @C(16.3)) T.visto(R, 252, 96, 2);
  AT.atom(R, 72, 176, t, { s: 2, dir: 1, pose: t < @C(12.2) ? 'senala' : t < @C(16.2) ? 'quieto' : 'saluda', cara: t > @C(13.0) ? 'sonrisa' : 'normal', habla: habla(t) });
};
// ── Q4 · la cima congelada: el sol se queda atrás en su órbita; «+1» y un cuarto en «a day and a quarter» ──
const q4 = (t) => {
  congela(e4, TF4);
  const g = 1 + ease(tramo(t, @C(18.2), @C(21.6))) * 2, r = calendario(140, 172, t, tramo(t, Q4 + 0.05, Q4 + 0.5), { numero: true, giro: g });
  if (r && t > @C(19.2)) AT.anillo(R, r.sol[0], r.sol[1], 9, 9, t, tramo(t, @C(19.2), @C(19.6)));
  if (t > @C(20.0)) { cifra('+1', 226, 100, t, @C(20.0), { tam: 16 }); if (t > @C(20.8)) { const cx = 256, cy = 92; R.disco(cx, cy, 7, K); R.disco(cx, cy, 6, H('#fff4d8')); for (let j = -6; j <= 0; j++) for (let i = 0; i <= 6; i++) if (i * i + j * j <= 36) R.pset(cx + i, cy + j, H('#ffc040')); R.linea(cx, cy - 6, cx, cy, K); R.linea(cx, cy, cx + 6, cy, K); } }
  AT.atom(R, 248, 176, t, { s: 2, dir: -1, pose: t < @C(19.0) ? 'quieto' : t < @C(21.5) ? 'senala' : 'piensa', cara: t > @C(21.5) ? 'sorpresa' : 'normal', habla: habla(t) });
};
// ── Q5 · la calle congelada: Atom llega con su tarta de cumpleaños y la pone en lo alto del calendario; una vida: los
// años suben hasta 70 ──
const q5 = (t) => {
  congela(e1, TF1);
  const puesta = t > @C(26.2), g = ease(tramo(t, @C(25.5), @C(27.4))) * 4;
  const r = calendario(214, 172, t, tramo(t, Q5 + 0.05, Q5 + 0.5), puesta ? { numero: true, giro: g, tarta: 0 } : { numero: true, giro: g });
  const u = ease(tramo(t, @C(23.9), @C(25.6))), x = ri(lerp(-30, 122, u));
  const a = AT.atom(R, x, 176, t, { s: 2, dir: 1, pose: u < 1 ? 'camina' : puesta ? 'senala' : 'sostiene', cara: 'sonrisa', habla: habla(t) });
  if (!puesta && a && a.mano) { const k = tramo(t, @C(25.6), @C(26.2)), mx = ri(lerp(a.mano[0], 214, k)), my = ri(lerp(a.mano[1], 104, k) - Math.sin(k * Math.PI) * 14); tartaMano(mx, my, t); }
  if (t > @C(25.6)) { const n = ri(lerp(1, 70, ease(tramo(t, @C(25.7), @C(27.0))))); R.numero(String(n), 136, 118 - ri(3 * pop(t, @C(27.0), 0.3)), { centro: true, tam: 16 }); R.icono('reloj', 150, 104, H('#fff4c0'), K, 1); }
};
// ── Q6 · la luna congelada: año tras año, la tarta resbala por las estaciones (de verano a primavera) en «slipping»;
// Atom se lleva las manos a la cabeza en «whole season» ──
const q6 = (t) => {
  congela(e6, TF6);
  const tar = 0.8 * tramo(t, @C(29.0), @C(32.4)), r = calendario(160, 174, t, 1, { numero: true, giro: 4 + tar * 6 / 0.8 * 0.02, tarta: tar });
  if (t > @C(31.4)) AT.anillo(R, 160, 126, 26, 26, t, tramo(t, @C(31.4), @C(31.9)));
  AT.atom(R, 62, 176, t, { s: 2, dir: 1, pose: t < @C(31.3) ? 'senala' : 'brazos', cara: t < @C(31.3) ? 'normal' : 'sorpresa', habla: habla(t) });
  icono('!', 64, 112, t, @C(31.5), H('#ffe890'), 3);
};
// ── Q7 · el trigal congelado y pelado: llegan a color los de la fiesta de la cosecha, con su cesta, su tambor y su
// guirnalda; en «nothing» no hay nada que segar («?») y la cesta cae vacía en «gather» ──
const q7 = (t) => {
  congela((tt) => { T.vigilantes(R, tt, { encuadre: 'aldea', camara: 'campos', comidos: 1, gigantes: 0 }); T.vigilantesDelante(R, tt, { encuadre: 'aldea', camara: 'campos', comidos: 1 }); }, 24.0);
  // los brotes verdes (a color) del campo que aún no da nada: crecen un poco en «nothing in the fields»
  { const g = 2 + ri(2 * tramo(t, @C(36.8), @C(37.6))); for (let k = 0; k < 46; k++) { const x = ri(132 + (k % 23) * 6 + hh(k, 1, 70) * 3), y = ri(162 + Math.floor(k / 23) * 9 + hh(k, 2, 70) * 3); R.linea(x - 1, y + 1, x + 1, y + 1, H('#5a3a22')); R.linea(x, y, x, y - g, H('#4ab04a')); R.pset(x - 1, y - g, H('#7ad05a')); R.pset(x + 1, y - g + 1, H('#7ad05a')); } }
  const u = ease(tramo(t, @C(33.7), @C(35.6))), x0 = ri(lerp(-70, 96, u)), anda = u > 0 && u < 1, nada = t > @C(36.8);
  const a1 = R.actor(EN.aldeanoEN, x0 + 44, 152, t, { dir: 1, anda, sostiene: !(t > @C(38.2)), sorpresa: nada && t < @C(38.2), triste: t > @C(38.2) });
  if (a1 && a1.mano && t < @C(38.2)) { const [mx, my] = a1.mano; R.rect(mx - 6, my - 2, mx + 6, my + 6, K); R.rect(mx - 5, my - 1, mx + 5, my + 5, H('#c89a4a')); for (let i = -5; i <= 5; i += 2) R.rect(mx + i, my - 1, mx + i, my + 5, H('#9a7030')); }
  else if (t >= @C(38.2)) { const k = tramo(t, @C(38.2), @C(38.6)), bx = x0 + 60, by = ri(lerp(142, 150, k)); R.rect(bx - 6, by - 6, bx + 6, by, K); R.rect(bx - 5, by - 5, bx + 5, by - 1, H('#c89a4a')); }
  const a2 = R.actor(EN.aldeanaEN, x0 + 18, 154, t, { dir: 1, anda, brazos: t > @C(35.5) && t < @C(36.6), sorpresa: nada });
  const a3 = R.actor(EN.ninoEN, x0 - 6, 156, t, { dir: 1, anda, sostiene: true, salto: anda ? 0 : t < @C(36.6) ? ri(Math.abs(Math.sin(t * 8)) * 2) : 0, sorpresa: nada });
  if (a3 && a3.mano) { const [mx, my] = a3.mano; R.disco(mx + 2, my, 5, K); R.disco(mx + 2, my, 4, H('#c84a3a')); R.rect(mx - 2, my - 1, mx + 6, my, H('#e8d0a0')); if (anda && Math.sin(t * 10) > 0) R.pset(mx + 2, my - 7, H('#fff4c0')); }
  if (a2) { for (let i = 0; i < 24; i++) { const xx = x0 + 6 + i, yy = 124 + ri(Math.sin(i / 23 * Math.PI) * 6 + Math.sin(t * 4 + i * 0.5) * 0.6); R.pset(xx, yy, K); R.pset(xx, yy - 1, ['#e84a3a', '#f4c040', '#4ab05a', '#4a8ae8'].map(H)[i % 4]); } }
  if (nada) { icono('?', x0 + 46, 112, t, @C(36.86)); icono('?', x0 + 20, 114, t, @C(37.1)); icono('?', x0 - 4, 118, t, @C(37.3)); }
  AT.atom(R, 262, 178, t, { s: 2, dir: -1, pose: t < @C(36.8) ? 'senala' : 'brazos', cara: t > @C(36.8) ? 'triste' : 'normal', habla: habla(t) });
};
// ── Q8 · el patio congelado: el cumpleaños de Atom, con la tarta en el calendario: en «birthday» llega la nube y le
// llueve encima; «−1» en «forgot a day»; Atom, triste, se encoge de hombros ──
const q8 = (t) => {
  congela(g6, TF_G6);
  const tar = lerp(0.8, 1, ease(tramo(t, @C(40.9), @C(41.8)))), r = calendario(176, 172, t, tramo(t, Q8 + 0.05, Q8 + 0.5), { numero: true, giro: 4.02, tarta: tar });
  if (r && r.tarta && t > @C(41.2)) AT.anillo(R, r.tarta[0], r.tarta[1] - 6, 16, 14, t, tramo(t, @C(41.2), @C(41.6)) * (1 - tramo(t, @C(42.6), @C(42.8))));
  if (t > @C(42.9)) cifra('-1', 250, 108, t, @C(42.9), { tam: 16 });
  AT.atom(R, 82, 176, t, { s: 2, dir: 1, pose: t < @C(40.8) ? 'senala' : t < @C(43.8) ? 'quieto' : 'brazos', cara: t > @C(41.4) ? 'triste' : 'sonrisa', habla: habla(t) });
};
'''

CAB_GEN = r'''// en-genesis (frase 5; sin cartela). Siete planos, cada uno con su corte en la palabra de la voz inglesa:
// 1 · «To understand why that book exists» (fondo local: la mesa del estudio antiguo a la luz de la lámpara): el códice
//   etíope brilla en «book»; Atom lo señala, va al rollo en «go back» y lo abre en «Genesis»: un renglón se enciende.
// 2 · «To a long list of ancestors» (judea·escriba·rollo, genealogía): las figuras nacen, tienen hijos y se apagan en
//   «born», «children» y «dies»; la mano de un niño sigue la lista.
// 3 · «until the list reaches a man named Enoch» (vigilantes·aldea): Enoc sale de casa, el nieto corre a saludarle y en
//   «365» sus años suben hasta 365.  4 · «As many as the days in a year» (vigilantes·hermon): Enoc sube por la senda al
//   atardecer, «365 = sol», el nieto le dice adiós en «doesn't die» y en «walked with God» baja la luz que camina con él.
// 5 · «and then he was gone» (vigilantes·rio): junto al río, en «gone» se deshace en la luz; en «took him» la luz sube,
//   los pájaros vuelan y el pescador lo ve.  6 · «Imagine reading that as a child» (fondo local: el patio al atardecer, −200):
//   el niño desenrolla el rollo y lee; la madre le trae el cuenco.  7 · «and asking what anyone would ask» (fondo local:
//   la azotea de noche): va al pretil, «?» en «Where», señala en «see» y cruza una estrella fugaz en «up there».'''

CAB_ESC = r'''// en-escriba (frase 6; −280). Siete planos:
// 1 · «Now, picture yourself as a Jewish scribe» (fondo local: la calle al anochecer): vuelve con sus rollos, abre la
//   puerta y entra.  2 · «in a Judea ruled by the generals» (fondo local: el mapa del imperio en la mesa): chincheta en
//   «Judea»; la daga del general corta en «carved up» y el oro se parte en tres colores; la moneda rueda en «Alexander».
// 3 · «writing at night by an oil lamp» (judea·escriba): moja el cálamo, escribe; los soldados cruzan por la ventana.
// 4 · «The answer to that question» (fondo local: la cima de noche): baja el ángel de luz en «angel», le tiende la mano
//   en «takes» y suben en «journey».  5 · «through the heavens» (judea·cielo): la puerta del sol se enciende en «gates»;
//   las tinajas sueltan los vientos en «storehouses».  6 · «and the paths of the moon» (fondo local): la luna recorre su
//   camino; las fases se encienden en «making it up».  7 · «you feel you're filling a silence» (judea·cielo·puertas):
//   sale el sol y Enoc alza los brazos (lo congela en-calendario).'''

CAB_CAL = r'''// en-calendario (frase 7, PAUSA «fíjate»): planos de en-escriba y en-genesis congelados en gris azulado con viñeta
// (las mismas funciones) y Atom al doble, a color, con el calendario redondo de 364 días (T.pausa 'calendario').
// 1 · Las puertas congeladas (costura con el último fotograma de en-escriba; gris y viñeta en 0,35 s): entra Atom y en
//   «practical idea», «!».  2 · El cielo congelado: el calendario sube en «year», «364» y «52» en «weeks».  3 · El cuarto
//   congelado: gira año tras año y la semana de oro vuelve a la aguja; visto bueno en «clock».  4 · La cima congelada: el
//   sol se queda atrás; «+1» y un cuarto.  5 · La calle congelada: Atom pone su tarta en el calendario; los años de una
//   vida hasta 70.  6 · La luna congelada: GAG: la tarta resbala de verano a primavera en «slipping».  7 · El trigal
//   pelado: los de la fiesta llegan a color y no hay nada que segar («?»).  8 · El patio congelado: llueve sobre la tarta
//   en «birthday», «−1» en «forgot a day».'''

GEN_RODAR = r'''
const año = (t) => t < @G(27.4) ? null : -200;
const efectos = [[@G(1.6), 'brillo'], [@G(3.0), 'pasos'], [@G(4.6), 'papel'], [@G(6.3), 'papel'], [@G(8.44), 'brillo'], [@G(9.96), 'tic'], [@G(11.2), 'pasos'], [@G(13.0), 'pop'],
  [@G(15.6), 'brillo'], [@G(17.6), 'pasos'], [@G(18.0), 'pop'], [@G(22.3), 'brillo'], [@G(24.2), 'brillo'], [@G(26.0), 'pajaros'], [@G(27.6), 'papel'], [@G(29.8), 'pasos'],
  [@G(32.0), 'pasos'], [@G(34.8), 'pop'], [@G(36.6), 'pop'], [@G(36.9), 'whoosh']];
T.rodar(E, R, [[0, g1], [@G(6.06), g2], [@G(10.95), g3], [@G(17.3), g4], [@G(23.66), g5], [@G(27.4), g6], [@G(31.74), g7]], { efectos, año });
'''
ESC_RODAR = r'''
const efectos = [[@E(0.4), 'pasos'], [@E(3.7), 'puerta'], [@E(5.8), 'toc'], [@E(7.6), 'papel'], [@E(8.2), 'tic'], [@E(9.2), 'tic'], [@E(10.8), 'burbujas'], [@E(11.6), 'lapiz'],
  [@E(13.4), 'lapiz'], [@E(18.0), 'brillo'], [@E(20.4), 'whoosh'], [@E(22.7), 'brillo'], [@E(24.8), 'viento'], [@E(25.95), 'rafaga'], [@E(27.6), 'whoosh'], [@E(29.7), 'brillo'], [@E(31.8), 'brillo']];
T.rodar(E, R, [[0, e1], [@E(5.06), e2], [@E(10.68), e3], [@E(15.22), e4], [@E(20.98), e5], [@E(27.34), e6], [@E(31.14), e7]], { efectos, año: -280 });
'''
CAL_RODAR = r'''
const efectos = [[@C(0.5), 'pasos'], [@C(3.1), 'pop'], [@C(5.7), 'whoosh'], [@C(6.5), 'pop'], [@C(9.4), 'pop'], [@C(11.4), 'tic'], [@C(13.1), 'tic'], [@C(14.8), 'tic'], [@C(16.3), 'brillo'],
  [@C(17.9), 'whoosh'], [@C(20.0), 'pop'], [@C(21.6), 'boing'], [@C(24.0), 'pasos'], [@C(26.0), 'pop'], [@C(29.6), 'tic'], [@C(30.6), 'tic'], [@C(31.6), 'boing'],
  [@C(33.8), 'pasos'], [@C(36.9), 'boing'], [@C(38.3), 'golpecito'], [@C(39.1), 'whoosh'], [@C(41.2), 'lluvia'], [@C(42.9), 'pop'], [@C(44.0), 'boing']];
T.rodar(E, R, [[0, q1], [Q2, q2], [Q3, q3], [Q4, q4], [Q5, q5], [Q6, q6], [Q7, q7], [Q8, q8]], { efectos, año: -280 });
'''

COMUN = AUX + GEN + ESC
E['en-genesis'] = ('Unas líneas del Génesis', CAB_GEN, marcas('en-genesis', COMUN + GEN_RODAR))
E['en-escriba'] = ('El escriba de Judea', CAB_ESC, marcas('en-escriba', COMUN + ESC_RODAR))
E['en-calendario'] = ('Fíjate: el calendario', CAB_CAL, marcas('en-calendario', COMUN + CAL + CAL_RODAR))
