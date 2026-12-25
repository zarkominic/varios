# Borrador de escenas del ep50 (grupo S5): en-bruce, con el movimiento ya hecho.
# Los instantes salen de las palabras de la voz inglesa (atomo/build/largo/ep50/linea.json): @V(s) son segundos de la
# escena dentro de la marca «vuelta» (frase 17) y @A(s) dentro de «ajmim» (frase 18); se escriben como en('marca', f).
# Fondos locales (pintados en la escena, con su búfer): planos 1, 2, 3, 4, 6, 7, 9, 10, 12, 13, 14 y 15.
import re

E = {}

FR = {'V': ('vuelta', 1.5, 42.704), 'A': ('ajmim', 43.104, 72.92)}


def marcas(cuerpo):
    def sub(m):
        marca, a, b = FR[m.group(1)]
        return "en('%s', %.4f)" % (marca, (float(m.group(2)) - a) / (b - a))
    return re.sub(r'@([VA])\(([0-9.]+)\)', sub, cuerpo)


CAB = r'''// en-bruce (frases 17–18; cartela 1773; años 1773 → 1774 → 1786 → 1794 → 1821 → 1886). Quince planos, con su corte en
// la palabra de la voz inglesa:
//  1 (0)            Marsella, 1773 (fondo local): el barco amarrado; Bruce baja por la plancha y pisa Europa; detrás, el
//                   porteador con el baúl en alto; gaviotas, barcas de vela latina, el fuerte San Juan.
//  2 («giving»)     Versalles (fondo local): Bruce entra en la galería de los espejos, se quita el tricornio y le da el
//                   códice al rey, que baja del estrado y lo levanta; los cortesanos aplauden.
//  3 («Britain»)    Londres, 1774 (fondo local): el coche llega con los baúles ante la sociedad sabia (al fondo, San Pablo);
//                   Bruce se baja ufano y se imagina el aplauso (globo).
//  4 («discovering») la sala de la sociedad (fondo local): los sabios de peluca miran el códice abierto, no lo leen («?»);
//                   a Bruce se le borra la sonrisa.
//  5 («So the book») qumran·oxford·estante: el códice en la balda coge polvo y pasan las estaciones; Atom espera a su lado,
//                   saca el reloj y acaba gris de polvo.
//  6 («while»)      Kinnaird, Escocia (fondo local): Bruce, viejo, cuenta sus viajes junto al fuego (globo con el Nilo y un
//                   cocodrilo); en «don't believe him» los invitados no se lo creen («X», la risa tras el abanico).
//  7 («Until»)      Oxford, 1821 (fondo local): la plaza de la Radcliffe Camera; en «1821» suena la campana y se espantan las
//                   palomas; Laurence cruza la plaza y entra en la biblioteca.
//  8 («Richard»)    qumran·oxford·general: Laurence llega al escritorio, sopla el polvo, se sienta («sits down»), abre el
//                   códice y traduce.
//  9 («finally»)    la imprenta (fondo local): en «publishes» el impresor baja la palanca; Laurence levanta el primer ejemplar.
// 10 («And the»)    el mapa del Nilo en el estudio (fondo local): la cruz de Etiopía con «?» en «monks»; en «Egypt» cae la
//                   chincheta en Ajmim y la línea roja baja por el Nilo hasta Etiopía.
// 11 («because»)    qumran·ajmim: llegan los arqueólogos franceses; el jefe señala la zanja en «Akhmim».
// 12 («French»)     la zanja de cerca (fondo local): la brocha barre y en «found» sale el códice; se abre; en «Greek» brilla.
// 13 («and when»)   la tienda de campaña (fondo local): la mano deja el códice griego junto al etíope; en «same story» los
//                   renglones se encienden a pares y sale el visto bueno.
// 14 («Imagine»)    el monasterio de la montaña al atardecer (fondo local): el copista en su piedra; en «mountain» suena la
//                   campana de piedra; el monje del agua sube.
// 15 («passing»)    la celda (fondo local): Atom entra con un sello y en «exam» estampa el visto bueno; el monje sonríe.'''

CUERPO = r'''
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
// ── utilidades propias de S4 ──
const cl = (v, a, b) => Math.max(a, Math.min(b, v));
// enlucido gastado: tono que no es parejo, manchas de humedad, desconchones y grietas finas; luz(x, y) suma a la rampa
const enluc = (x0, y0, x1, y1, ram, sem, luz = () => 0, base = 2) => {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const v = base + luz(x, y) + (hh(x >> 3, y >> 3, sem) - 0.5) * 0.7 + (hh(x >> 1, y >> 1, sem + 1) - 0.5) * 0.35 + (hh(x >> 4, y >> 2, sem + 2) > 0.9 ? -0.6 : 0);
    R.pset(x, y, rampa(ram, v, x, y)); }
  const n = Math.round((x1 - x0) * (y1 - y0) / 2600);
  for (let k = 0; k < n; k++) { let x = x0 + hh(k, 1, sem) * (x1 - x0), y = y0 + hh(k, 2, sem) * (y1 - y0); const L = 6 + hh(k, 3, sem) * 14;
    for (let i = 0; i < L; i++) { x += (hh(k, i, sem + 5) - 0.5) * 2; y += 0.8 + hh(k, i, sem + 6) * 0.6; if (x < x0 || x > x1 || y > y1) break; R.pset(ri(x), ri(y), mez(R.pget(ri(x), ri(y)), K, 0.45)); } }
  for (let k = 0; k < n; k++) { const x = ri(x0 + hh(k, 4, sem) * (x1 - x0)), y = ri(y0 + hh(k, 5, sem) * (y1 - y0)), w = 2 + ri(hh(k, 6, sem) * 4);
    for (let i = -w; i <= w; i++) for (let j = -1; j <= 1; j++) if (x + i >= x0 && x + i <= x1 && y + j >= y0 && y + j <= y1 && hh(x + i, y + j, sem) > 0.35) R.pset(x + i, y + j, mez(R.pget(x + i, y + j), ram[ram.length - 1], 0.35)); }
};
// tablas de madera horizontales con vetas, nudos y juntas (tab: alto de cada tabla)
const madera = (x0, y0, x1, y1, ram, sem = 0, tab = 9, luz = () => 0) => {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const f = Math.floor((y - y0) / tab), r = (y - y0) % tab, j = r === 0 || ((x + f * 41 + ri(hh(f, 9, sem) * 60)) % 83 === 0);
    const veta = Math.sin((x + hh(f, 1, sem) * 50) * 0.11 + Math.sin(x * 0.045 + f * 2.1) * 1.8 + r * 0.8);
    const nx = (x - (f * 53 + ri(hh(f, 4, sem) * 90)) % (x1 - x0 + 1) - x0), nudo = Math.abs(nx) < 3 && Math.abs(r - tab / 2) < 2;
    const v = 2.1 + luz(x, y) + veta * 0.45 + (hh(f, 2, sem) - 0.5) * 0.7 - (j ? 1.7 : 0) + (r === 1 ? 0.45 : 0) - (nudo ? 1.2 : 0);
    R.pset(x, y, rampa(ram, v, x, y)); }
};
// muro de sillares (hiladas de alto a, juntas claras)
const sillares = (x0, y0, x1, y1, ram, sem, a = 8, luz = () => 0, l = 14) => {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const f = Math.floor((y - y0) / a), bx = (x + (f % 2) * (l >> 1) + ri(hh(f, 3, sem) * 4)) % l, j = (y - y0) % a === 0 || bx === 0;
    R.pset(x, y, rampa(ram, 2.2 + luz(x, y) + (hh(x >> 1, y >> 1, sem) - 0.5) * 0.7 + (hh(Math.floor((x + (f % 2) * 7) / l), f, sem + 1) - 0.5) * 0.8 - (j ? 1.2 : 0) + ((y - y0) % a === 1 ? 0.35 : 0), x, y)); }
};
// suelo de losas en perspectiva (filas que crecen hacia abajo)
const losas = (x0, y0, x1, y1, ram, sem, luz = () => 0) => {
  for (let y = y0; y <= y1; y++) { const p = (y - y0) / Math.max(1, y1 - y0), fila = Math.floor(Math.sqrt(p) * 7), w = 14 + fila * 5;
    for (let x = x0; x <= x1; x++) { const bx = (x - 160 + (fila % 2) * (w >> 1) + 4000) % w, jy = Math.floor(Math.sqrt((y + 1 - y0) / Math.max(1, y1 - y0)) * 7) !== fila;
      R.pset(x, y, rampa(ram, 2 + luz(x, y) + (hh(Math.floor((x + (fila % 2) * 9) / w), fila, sem) - 0.5) * 0.8 + (hh(x >> 1, y, sem) - 0.5) * 0.4 - (bx === 0 || jy ? 1.3 : 0), x, y)); } }
};
// tierra batida con piedrecitas y paja
const tierra = (x0, y0, x1, y1, ram, sem, luz = () => 0) => {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) R.pset(x, y, rampa(ram, 2 + luz(x, y) + (hh(x >> 2, y >> 1, sem) - 0.5) * 0.8 + (hh(x, y, sem + 1) - 0.5) * 0.5, x, y));
  const n = Math.round((x1 - x0) * (y1 - y0) / 140);
  for (let k = 0; k < n; k++) { const x = ri(x0 + hh(k, 1, sem) * (x1 - x0)), y = ri(y0 + hh(k, 2, sem) * (y1 - y0)), q = hh(k, 3, sem);
    if (q < 0.5) { R.pset(x, y, ram[0]); R.pset(x + 1, y - 1, ram[ram.length - 1]); } else if (q < 0.75) R.linea(x, y, x + 2 + ri(q * 3), y - 1, H('#c8a860')); else R.pset(x, y, ram[1]); }
};
// una estera tejida (rayas de dos colores y trama)
const estera = (x0, y0, x1, y1, c1, c2, c3) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const b = Math.floor((y - y0) / 4) % 3, tr = (x + y) % 4 === 0;
  R.pset(x, y, y === y0 || y === y1 ? K : tr ? mez(b === 1 ? c2 : c1, K, 0.25) : b === 1 ? c2 : b === 2 ? c3 : c1); } for (let x = x0; x <= x1; x += 3) { R.pset(x, y1 + 1, c3); R.pset(x + 1, y1 + 2, c3); } };
// un cántaro de barro (centro x, base y, alto a)
const cantaro = (x, y, a = 18, c = RAM('#5a2e18', '#8a4a26', '#b06a3a', '#d08a52')) => { const w = ri(a * 0.36);
  for (let j = 0; j <= a; j++) { const u = j / a, r = j < a * 0.18 ? ri(w * 0.45) : ri(w * Math.sin(Math.min(1, (u - 0.1) / 0.85) * Math.PI) * 1.05 + 1); for (let i = -r; i <= r; i++) R.pset(x + i, y - j, Math.abs(i) === r ? K : rampa(c, 1.6 + (-i / Math.max(1, r)) * 1.4 + (j % 5 === 0 ? -0.5 : 0), x + i, y - j)); }
  R.rect(x - ri(w * 0.5), y - a - 1, x + ri(w * 0.5), y - a, K); R.linea(x - w, y - ri(a * 0.6), x + w, y - ri(a * 0.6), mez(c[0], K, 0.3)); };
// un candil romano de barro (cuerpo ovalado con su asa, el agujero de llenar y el pico a la derecha); devuelve la punta
// del pico, donde va la llama (llama(...) encima)
const candil = (x, y, c = RAM('#5a2e18', '#8a4a26', '#b06a3a', '#d89a5a')) => {
  for (let j = -5; j <= 5; j++) for (let i = -10; i <= 10; i++) { const d = (i / 10) ** 2 + (j / 5) ** 2; if (d > 1) continue; R.pset(x + i, y + j, d > 0.8 ? K : rampa(c, 2.4 - j * 0.3 - i * 0.05 + (d < 0.15 ? -1 : 0), x + i, y + j)); }
  R.poligono([[x + 8, y - 3], [x + 17, y - 2], [x + 18, y + 1], [x + 8, y + 3]], K); R.poligono([[x + 9, y - 2], [x + 16, y - 1], [x + 16, y], [x + 9, y + 2]], c[2]);
  R.disco(x - 1, y - 1, 2, K); R.pset(x - 1, y - 1, H('#2a140a')); for (let a = 0; a < 10; a++) { const g = Math.PI * 0.5 + a * 0.32; R.pset(ri(x - 11 + Math.cos(g) * 3), ri(y + Math.sin(g) * 3), K); }
  R.linea(x - 7, y - 4, x + 5, y - 4, c[3]); R.disco(x + 17, y - 2, 1, H('#2a140a'));
  for (let i = -9; i <= 9; i++) R.pset(x + i, y + 6, mez(R.pget(x + i, y + 6), K, 0.4));
  return [x + 17, y - 3];
};
// la llama pequeña de una vela o de un candil, sin halo (para usar sobre lo que ya está pintado)
const llamita = (x, y, t, k = 0) => { const f = Math.sin(t * 13 + k) + Math.sin(t * 7.3 + k * 2) * 0.6, s = ri(Math.sin(t * 9 + k) * 0.6);
  R.pset(x, y, H('#fff4c0')); R.pset(x, y - 1, H('#ffd050')); R.pset(x + s, y - 2, H('#ff9a30')); if (f > -0.4) R.pset(x + s, y - 3, H('#e86a20')); R.pset(x - 1, y, H('#ffb040')); R.pset(x + 1, y, H('#ffb040')); };
// una llave dorada grande (para la pausa): mano en (x, y), dir
const llave = (x, y, dir = 1, brilla = 0, t = 0) => { const X = (i) => ri(x + i * dir), O = RAM('#7a5418', '#c89a2a', '#f0cc50', '#fff4b0');
  if (brilla > 0) R.halo(X(14), y - 2, 16 * brilla, [H('#8a6a20'), H('#c8a040'), H('#f0d070')], 0.5 * brilla);
  for (let i = 0; i <= 18; i++) for (let j = -1; j <= 1; j++) R.pset(X(i), y + j, j === -1 ? O[3] : j === 0 ? O[2] : O[1]); R.linea(X(0), y - 2, X(18), y - 2, K); R.linea(X(0), y + 2, X(18), y + 2, K);
  for (const [a, b] of [[3, 4], [6, 6], [9, 4]]) { R.rect(Math.min(X(a), X(a + 1)), y + 2, Math.max(X(a), X(a + 1)), y + 2 + b, K); R.linea(X(a), y + 3, X(a), y + 1 + b, O[1]); }
  R.disco(X(23), y, 6, K); R.disco(X(23), y, 5, O[2]); R.disco(X(22), y - 2, 2, O[3]); R.disco(X(23), y, 2, K); R.pset(X(25), y + 3, O[0]);
  if (brilla > 0.5) for (let k = 0; k < 4; k++) { const a = t * 3 + k * 1.57, r = 9 + Math.sin(t * 5 + k) * 2; R.pset(X(23) + ri(Math.cos(a) * r), y + ri(Math.sin(a) * r), H('#fff8d0')); } };
// un trozo de papiro (hoja) con su trama de fibras; renglones de trazos (n) que no se leen; o.nuevo 0–1 escribe el último
const papiro = (x0, y0, x1, y1, n, sem, o = {}) => { const P = RAM('#8a6a3a', '#b0905a', '#ccb078', '#e0c896', '#efdcb0');
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const borde = x === x0 || x === x1 || y === y0 || y === y1, f = (x % 3 === 0 ? -0.3 : 0) + (y % 4 === 0 ? -0.25 : 0);
    if (borde && hh(x, y, sem) > 0.75) continue; R.pset(x, y, borde ? P[0] : rampa(P, 3 + f + (hh(x >> 2, y >> 3, sem) - 0.5) * 0.8 + (o.luz ? o.luz(x, y) : 0), x, y)); }
  const tinta = H('#2a1e18'), ren = [];
  for (let k = 0; k < n; k++) { const y = y0 + 6 + k * 6; ren.push(y); if (k === n - 1 && o.nuevo != null) continue; let x = x0 + 4; const fin = x1 - 4 - (k === n - 2 ? ri((x1 - x0) * 0.3) : 0);
    while (x < fin) { const w = 2 + ri(hh(x, k, sem) * 4); for (let i = 0; i < w && x + i < fin; i++) { R.pset(x + i, y, tinta); if (hh(x + i, y, sem + 3) > 0.55) R.pset(x + i, y - 1, tinta); } x += w + 2; } }
  if (o.nuevo != null && o.nuevo > 0) { const y = ren[n - 1], fin = x0 + 4 + ri((x1 - x0 - 8) * o.nuevo); let x = x0 + 4;
    while (x < fin) { const w = 2 + ri(hh(x, 77, sem) * 4); for (let i = 0; i < w && x + i < fin; i++) { const fresca = fin - (x + i) < 8; R.pset(x + i, y, fresca ? H('#7a5a1a') : tinta); if (hh(x + i, y, sem + 3) > 0.55) R.pset(x + i, y - 1, fresca ? H('#c89a2a') : tinta); } x += w + 2; } }
  return ren;
};
// el extremo de un rollo tumbado visto de frente (círculo con su espiral y la etiqueta que cuelga)
const rolloPunta = (x, y, r, c, eti, t = 0, k = 0) => { R.disco(x, y, r + 1, K); R.disco(x, y, r, c[1]); R.disco(x - 1, y - 1, Math.max(1, r - 2), c[2]); for (let a = 0; a < 14; a++) { const g = a * 0.9, rr = a / 14 * r; R.pset(ri(x + Math.cos(g) * rr), ri(y + Math.sin(g) * rr), c[0]); }
  R.disco(x, y, 1, H('#6a4a2a')); if (eti) { const s = ri(Math.sin(t * 1.7 + k) * 0.6); R.linea(x + r - 1, y + 1, x + r + 1 + s, y + 6, K); R.rect(x + r + s, y + 6, x + r + 3 + s, y + 10, K); R.rect(x + r + 1 + s, y + 7, x + r + 2 + s, y + 9, eti); } };
// globo de pensamiento (borde de nubecillas) en la caja; devuelve la caja de dentro; u 0–1 lo hace crecer
const globo = (x0, y0, x1, y1, u, cola) => { if (u <= 0) return null; const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, a = ease(u), w = (x1 - x0) / 2 * a, h = (y1 - y0) / 2 * a;
  const X0 = ri(cx - w), X1 = ri(cx + w), Y0 = ri(cy - h), Y1 = ri(cy + h);
  for (let k = 0; k < 26; k++) { const g = k / 26 * 6.283, px = ri(cx + Math.cos(g) * (w - 2)), py = ri(cy + Math.sin(g) * (h - 2)); R.disco(px, py, ri(5 * a) + 1, K); }
  for (let k = 0; k < 26; k++) { const g = k / 26 * 6.283, px = ri(cx + Math.cos(g) * (w - 2)), py = ri(cy + Math.sin(g) * (h - 2)); R.disco(px, py, ri(5 * a), H('#f4f0e4')); }
  R.rect(X0 + 3, Y0 + 3, X1 - 3, Y1 - 3, H('#f4f0e4'));
  if (cola) cola.forEach(([x, y, r]) => { R.disco(x, y, r + 1, K); R.disco(x, y, r, H('#f4f0e4')); });
  return [X0 + 5, Y0 + 5, X1 - 5, Y1 - 5];
};
// una oveja pequeña (de perfil) que pace o levanta la cabeza
const oveja = (x, y, t, dir = 1, arriba = 0, k = 0) => { const X = (i) => ri(x + i * dir), L = RAM('#6a6a72', '#a8a8b0', '#d0d0d4', '#ecece8');
  for (const [i, j, r] of [[-4, -6, 3], [-1, -7, 3], [2, -6, 3], [-2, -4, 3], [1, -4, 3]]) R.disco(X(i), y + j, r + 1, K);
  for (const [i, j, r] of [[-4, -6, 3], [-1, -7, 3], [2, -6, 3], [-2, -4, 3], [1, -4, 3]]) { R.disco(X(i), y + j, r, L[1]); R.disco(X(i) - 1, y + j - 1, r - 1, L[2]); R.pset(X(i) - 1, y + j - 2, L[3]); }
  for (const i of [-4, -1, 2, 4]) { R.pset(X(i), y - 2, K); R.pset(X(i), y - 1, K); R.pset(X(i), y, K); }
  const hy = arriba > 0.5 ? -10 : -5 + (Math.sin(t * 3 + k) > 0.6 ? 1 : 0); R.rect(Math.min(X(5), X(8)), y + hy, Math.max(X(5), X(8)), y + hy + 3, K); R.pset(X(6), y + hy + 1, H('#3a3a3a')); R.pset(X(7), y + hy + 1, H('#5a5a5a')); R.pset(X(5), y + hy - 1, K); };
// figurita de 9 px de lejos (cabeza, cuerpo de color y piernas que andan)
const figurita = (x, y, t, c, anda = true, k = 0) => { const p = anda ? Math.floor(t * 6 + k) % 2 : 0; R.rect(x - 1, y - 9, x + 1, y - 7, H('#8a5a3a')); R.rect(x - 2, y - 6, x + 2, y - 2, c); R.pset(x - 2, y - 6, mez(c, H('#ffffff'), 0.3)); R.pset(x - 1 + p, y - 1, K); R.pset(x + 1 - p, y - 1, K); R.pset(x - 1 + p, y, K); R.pset(x + 1 - p, y, K); };
// partículas de viento (hojas y polvo) que cruzan con la dirección d (−1…1)
const ventolera = (t, d, n, y0, y1, sem, c = H('#c8a860')) => { for (let k = 0; k < n; k++) { const v = 60 + hh(k, 1, sem) * 80, u = ((t * v * Math.sign(d || 1) + hh(k, 2, sem) * 400) % 400 + 400) % 400 - 40, y = ri(y0 + hh(k, 3, sem) * (y1 - y0) + Math.sin(t * 4 + k) * 3);
  if (Math.abs(d) < 0.2) continue; const x = ri(u); R.pset(x, y, c); R.pset(x - Math.sign(d), y + (Math.sin(t * 9 + k) > 0 ? 1 : 0), mez(c, K, 0.3)); } };
// ── utilidades propias de S5 ──
const E_ = (k, alt) => EL[k] || alt;
const DAMA = E_('dama', EN.cristianaEN), CRIADO = E_('criado', EN.cortesanoEN), SABIO = E_('delegado2', EN.laurenceEN), SABIO2 = E_('delegado', EN.laurenceEN);
const IMPRESOR = E_('impresor', EN.aldeanoEN), APRENDIZ = E_('aprendiz', EN.aldeanoEN), MARINERO = E_('marinero', EN.aldeanoEN);
const REY = EL.reyCuento ? { ...EL.reyCuento, pal: { ...EL.reyCuento.pal, C: H('#2a3a8a'), c: H('#1e2a6a') } } : EN.cortesanoEN;
const VIEJO = { H: H('#dcd8d0'), h: H('#b4b0a8') };
// un códice etíope pequeño en la mano de un chibi (centro x, y): tapa de cuero con su cruz y el canto de las hojas
const codMini = (x, y) => { x = ri(x); y = ri(y); R.rect(x - 4, y - 5, x + 4, y + 5, K); R.rect(x - 3, y - 4, x + 3, y + 4, H('#6a341c')); R.rect(x - 3, y - 4, x + 3, y - 4, H('#9a5a2e'));
  R.rect(x - 3, y - 4, x - 3, y + 4, H('#4a2210')); for (const [i, j] of [[0, -2], [0, -1], [0, 0], [0, 1], [0, 2], [-1, -1], [1, -1]]) R.pset(x + i, y + j, H('#e0b048'));
  R.rect(x + 3, y - 3, x + 3, y + 3, H('#efe2c4')); R.pset(x + 4, y + 2, H('#7a4a26')); R.pset(x + 5, y + 3, H('#7a4a26')); };
// un libro impreso nuevo (lomo granate con bandas doradas): centro x, y
const libroN = (x, y, c = H('#7a1e26')) => { x = ri(x); y = ri(y); R.rect(x - 4, y - 5, x + 4, y + 5, K); R.rect(x - 3, y - 4, x + 3, y + 4, c); R.rect(x - 3, y - 4, x + 3, y - 4, mez(c, H('#ffffff'), 0.3));
  R.rect(x - 3, y - 2, x + 3, y - 2, H('#e0b048')); R.rect(x - 3, y + 2, x + 3, y + 2, H('#e0b048')); R.rect(x + 3, y - 3, x + 3, y + 3, H('#f4ecd8')); R.pset(x, y, H('#e0b048')); };
// un tricornio en la mano
const tricMini = (x, y) => { x = ri(x); y = ri(y); R.poligono([[x - 5, y + 1], [x, y - 4], [x + 5, y + 1]], K); R.poligono([[x - 4, y], [x, y - 3], [x + 4, y]], H('#2a2430')); R.linea(x - 4, y, x + 4, y, H('#c8a040')); };
// un marco dorado (x0, y0, x1, y1), el hueco por dentro
const marcoOro = (x0, y0, x1, y1, g = 2) => { const O = RAM('#5a3a10', '#8a6420', '#c8a040', '#f0d880');
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const b = Math.min(x - x0, x1 - x, y - y0, y1 - y); if (b > g) continue;
    R.pset(x, y, b === 0 ? K : rampa(O, 2 + (b === 1 ? 0.8 : -0.4) + ((x - x0) < (y1 - y) ? 0.3 : -0.5) + (hh(x, y, 4) - 0.5) * 0.8, x, y)); } };
// un cuadro de paisaje con su marco (sin caras): cielo, monte, agua
const paisaje = (x0, y0, x1, y1, ram, sem) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const u = (y - y0) / (y1 - y0), m = 0.45 + Math.sin(x * 0.15 + sem) * 0.08 + Math.sin(x * 0.05 + sem * 2) * 0.1;
  R.pset(x, y, u < m ? rampa(ram.cielo, 3 - u * 3 + (hh(x >> 1, y, sem) - 0.5) * 0.6, x, y) : u < 0.72 ? rampa(ram.monte, 1.5 + (hh(x >> 2, y >> 1, sem) - 0.5) * 1.4 - (u - m) * 2, x, y) : rampa(ram.suelo, 1.4 + (hh(x, y >> 1, sem) - 0.5), x, y)); } marcoOro(x0 - 3, y0 - 3, x1 + 3, y1 + 3); };
// una vela de candelero (base x, y) con su llama (en la vida)
const candelero = (x, y, a = 10) => { R.rect(x - 3, y - 1, x + 3, y, K); R.rect(x - 2, y - 2, x + 2, y - 1, H('#c8c0b0')); R.rect(x - 1, y - a, x + 1, y - 3, H('#a8a090')); R.rect(x - 1, y - a - 6, x + 1, y - a, H('#f4ecd8')); R.pset(x + 1, y - a - 5, H('#c8bca4')); };
// lluvia en un hueco (caja), con gotas que bajan
const lluviaEn = (caja, t, n, sem, c = H('#a8b8cc')) => { R.recorte(caja); const [x0, y0, x1, y1] = caja; for (let k = 0; k < n; k++) { const x = ri(x0 + hh(k, 1, sem) * (x1 - x0) + t * 8), y = y0 + ((t * (90 + hh(k, 2, sem) * 50) + hh(k, 3, sem) * 200) % (y1 - y0 + 8)); const xx = x0 + ((x - x0) % (x1 - x0 + 1)); R.linea(xx, ri(y), xx - 1, ri(y) + 3, c); } R.recorte(null); };
// un fuego de chimenea (base cx, y, ancho w)
const fuego = (cx, y, w, t) => { R.halo(cx, y - 6, w + 6 + Math.sin(t * 11) * 1.5, [H('#5a2a10'), H('#8a4214'), H('#c86a1a'), H('#f0a030')], 0.8);
  for (let k = 0; k < w; k++) { const x = ri(cx - w / 2 + k), hgt = 4 + ri((Math.sin(t * 9 + k * 1.7) * 0.5 + 0.5) * 7 * Math.sin((k + 0.5) / w * Math.PI)); for (let j = 0; j < hgt; j++) R.pset(x, y - j, j < 2 ? H('#fff0b0') : j < hgt * 0.6 ? H('#ffb030') : H('#e0581a')); }
  for (let k = 0; k < 4; k++) { const u = (t * 0.9 + k / 4) % 1; R.pset(ri(cx + Math.sin(t * 3 + k * 2) * w * 0.4), ri(y - 8 - u * 16), u > 0.6 ? H('#c86a1a') : H('#ffd060')); }
  R.rect(cx - w / 2 - 2, y + 1, cx + w / 2 + 2, y + 2, H('#2a1a12')); for (let k = 0; k < 3; k++) R.rect(ri(cx - w / 2 + k * w / 3), y - 1, ri(cx - w / 2 + k * w / 3 + w / 3 - 2), y, H('#4a2a18')); };
// un perro tumbado (de perfil, dir) que mueve la cola y levanta la cabeza (arriba 0–1)
const perroT = (x, y, t, dir = 1, arriba = 0, c = RAM('#3a3430', '#6a625a', '#9a9288')) => { const X = (i) => ri(x + i * dir);
  for (let i = -9; i <= 7; i++) for (let j = -5; j <= 0; j++) { const d = (i / 9.5) ** 2 + ((j + 2.5) / 3.2) ** 2; if (d > 1) continue; R.pset(X(i), y + j, d > 0.78 ? c[0] : j < -3 ? c[2] : c[1]); }
  const hy = ri(-4 - arriba * 4); for (let i = 7; i <= 12; i++) for (let j = hy - 2; j <= hy + 2; j++) R.pset(X(i), y + j, i === 12 || j === hy - 2 ? c[0] : c[1]); R.pset(X(13), y + hy + 1, K); R.pset(X(10), y + hy - 1, K); R.pset(X(8), y + hy - 3, c[0]); R.pset(X(9), y + hy - 3, c[0]);
  const s = Math.sin(t * 9) > 0 ? -1 : 1; R.linea(X(-9), y - 2, X(-13), y - 3 + s, c[0]); R.linea(X(-9), y - 1, X(-13), y - 2 + s, c[1]); };
// una gaviota blanca (alas que baten)
const gaviota = (x, y, t, k = 0) => pajaro(x, y, t * 0.7, H('#f4f4f0'), k);

// ═══ P1 · MARSELLA, 1773 (fondo local): el barco de Bruce amarrado al muelle; él baja por la plancha con su porteador ═══
const CI1 = RAM('#3e6ca8', '#5a88c0', '#7aa4d2', '#9cbede', '#c0d6e6', '#e4e6e0');
const b1F = () => {
  cieloT(0, 100, CI1, [52, 40, 70, 1.2]);
  R.disco(52, 40, 7, H('#fffbe8')); R.disco(52, 40, 5, H('#ffffff'));
  // los cerros de detrás de Marsella con el fuerte viejo en lo alto
  for (let x = 124; x < 320; x++) { const y1 = ri(64 + Math.sin(x * 0.03) * 6 + Math.sin(x * 0.011 + 2) * 5 - (x > 180 && x < 222 ? 10 * Math.sin((x - 180) / 42 * Math.PI) : 0));
    for (let y = y1; y < 100; y++) R.pset(x, y, rampa(RAM('#5a7a8a', '#6e8e98', '#86a2a6', '#9cb2b0'), 3 - (y - y1) / 10 + (hh(x >> 2, y >> 2, 2) - 0.5) * 0.9, x, y)); }
  R.rect(192, 46, 210, 54, K); R.rect(193, 47, 209, 54, H('#c8bca0')); R.rect(199, 40, 203, 46, K); R.rect(200, 41, 202, 46, H('#d8ccb0')); R.pset(201, 38, K); R.pset(201, 39, K); R.pset(200, 39, K); R.pset(202, 39, K);
  for (let x = 192; x <= 210; x += 3) R.pset(x, 45, K);
  // la ciudad: casas de tonos ocre y rosa, con tejas, ventanas con contraventanas y el campanario
  for (let k = 0; k < 18; k++) { const x0 = 126 + k * 11 + ri(hh(k, 1, 3) * 4), w = 9 + ri(hh(k, 2, 3) * 6), top = 70 + ri(hh(k, 3, 3) * 14);
    if (x0 > 316) break; const c = RAM(['#c89a6a', '#d8b088', '#c88a72', '#e0c49c', '#b88a62'][k % 5]); const base = RAM('#8a5a3a', '#a8744c', '#c89a6a', '#e0bc8c', '#f0d8b0');
    for (let y = top; y < 100; y++) for (let x = x0; x < Math.min(320, x0 + w); x++) R.pset(x, y, x === x0 || x === x0 + w - 1 ? mez(c[0], K, 0.4) : rampa(base, 2.4 + (k % 3) * 0.3 - (x - x0) / w * 0.6 + (hh(x, y >> 1, k) - 0.5) * 0.5, x, y));
    R.rect(x0 - 1, top - 3, Math.min(319, x0 + w), top - 1, H('#9a4a2a')); R.rect(x0, top - 3, Math.min(319, x0 + w - 1), top - 3, H('#c8683a')); for (let x = x0; x < x0 + w; x += 2) R.pset(x, top - 1, H('#6a2e1a'));
    for (let j = top + 4; j < 96; j += 7) for (let i = x0 + 2; i < x0 + w - 2; i += 4) { R.rect(i, j, i + 1, j + 2, H('#3a2a2a')); if (hh(i, j, 5) > 0.5) R.rect(i - 1, j, i - 1, j + 2, H('#4a7a5a')); } }
  R.rect(160, 48, 168, 100, K); for (let y = 49; y < 100; y++) for (let x = 161; x < 168; x++) R.pset(x, y, rampa(RAM('#8a6a4a', '#b08a62', '#d0aa7c', '#e8c898'), 2.5 - (x - 161) * 0.25 + (hh(x, y >> 1, 6) - 0.5) * 0.5, x, y));
  R.poligono([[159, 48], [164, 38], [169, 48]], K); R.poligono([[161, 47], [164, 40], [167, 47]], H('#9a4a2a')); R.rect(162, 54, 165, 60, K); R.rect(163, 55, 164, 59, H('#3a2a20'));
  // el FUERTE SAN JUAN: torre redonda con almenas, muralla con troneras
  for (let y = 80; y < 100; y++) for (let x = 214; x < 320; x++) { const j = (y - 80) % 5 === 0 || (x + (Math.floor((y - 80) / 5) % 2) * 4) % 8 === 0; R.pset(x, y, rampa(RAM('#8a7458', '#a89070', '#c4ac88', '#dcc8a4'), 2.3 - (j ? 1 : 0) + (hh(x, y, 7) - 0.5) * 0.6, x, y)); }
  for (let x = 214; x < 320; x += 8) { R.rect(x, 76, x + 4, 80, K); R.rect(x + 1, 77, x + 3, 80, H('#c4ac88')); } for (let x = 224; x < 320; x += 22) R.rect(x, 86, x + 2, 90, H('#2a2018'));
  for (let y = 52; y < 100; y++) for (let x = 242; x <= 276; x++) { const u = (x - 242) / 34, j = (y - 52) % 6 === 0 || ((x + (Math.floor((y - 52) / 6) % 2) * 3) % 7 === 0 && Math.abs(u - 0.5) < 0.42);
    R.pset(x, y, x === 242 || x === 276 ? K : rampa(RAM('#7a6448', '#9a8262', '#b89e7c', '#d4bc96', '#eadac0'), 3.2 - Math.abs(u - 0.32) * 4 - (j ? 0.9 : 0) + (hh(x, y, 8) - 0.5) * 0.5, x, y)); }
  for (let x = 241; x <= 277; x += 6) { R.rect(x, 46, x + 3, 52, K); R.rect(x + 1, 47, x + 2, 52, H('#c8b08a')); } R.rect(240, 52, 278, 54, K); R.rect(241, 52, 277, 53, H('#a89070'));
  R.rect(257, 64, 260, 72, K); R.rect(258, 65, 259, 71, H('#1a1410')); R.rect(250, 84, 252, 88, K); R.rect(266, 84, 268, 88, K);
  // el mar del puerto (lo de cada fotograma va encima)
  for (let y = 98; y < 130; y++) for (let x = 0; x < 320; x++) { const v = 2.2 + (y - 98) / 18 + Math.sin(x * 0.2 + y * 1.3) * 0.35 + (hh(x >> 2, y, 9) - 0.5) * 0.5; R.pset(x, y, rampa(RAM('#1e3e5a', '#2a5470', '#3a6c88', '#5a8ca4', '#8ab4c4'), 4 - v + 1.2, x, y)); }
  for (let x = 126; x < 320; x++) if (hh(x, 1, 10) > 0.5) R.pset(x, 99, H('#2a4a5a'));
  // EL BARCO de Bruce (popa a la izquierda): casco de tablas con su franja, troneras, castillo de popa con galería
  const MAD = RAM('#2a160c', '#4a2a16', '#6a3e20', '#8a5630', '#a8703e');
  R.poligono([[0, 92], [124, 92], [140, 86], [126, 122], [0, 122]], K);
  for (let y = 93; y < 122; y++) for (let x = 0; x < 136; x++) { const xr = 124 + (140 - 124) * (92 - y) / -6, lim = y < 92 ? 0 : ri(124 + (y - 92) / 30 * 2 + (y < 100 ? (100 - y) * 1.6 : 0)); if (x > lim) continue;
    const tab = (y - 93) % 4 === 0, v = 2 + Math.sin((x + y * 7) * 0.09) * 0.3 + (hh(x >> 3, y >> 2, 11) - 0.5) * 0.7 - (tab ? 1 : 0) - (y - 93) / 40; R.pset(x, y, rampa(MAD, v, x, y)); }
  R.rect(0, 99, 126, 101, H('#1a1410')); R.rect(0, 112, 122, 113, H('#1a1410')); R.rect(0, 98, 126, 98, H('#c8a040'));
  for (let x = 12; x < 118; x += 15) { R.rect(x, 103, x + 6, 109, K); R.rect(x + 1, 104, x + 5, 108, H('#1a0e08')); R.rect(x, 102, x + 6, 102, H('#a83a2a')); R.pset(x + 3, 106, H('#3a3a40')); R.pset(x + 4, 106, H('#5a5a64')); }
  R.rect(0, 60, 38, 92, K); for (let y = 61; y < 92; y++) for (let x = 0; x < 38; x++) R.pset(x, y, rampa(MAD, 2.4 + (hh(x >> 2, y >> 2, 12) - 0.5) * 0.6 - (y % 6 === 0 ? 0.8 : 0), x, y));
  R.rect(0, 58, 40, 60, H('#c8a040')); R.rect(0, 74, 38, 75, H('#c8a040')); for (const x of [4, 15, 26]) { R.rect(x, 64, x + 7, 71, K); R.rect(x + 1, 65, x + 6, 70, H('#e8c070')); R.rect(x + 4, 65, x + 4, 70, K); R.rect(x + 1, 67, x + 6, 67, K); }
  for (let x = 1; x < 38; x += 3) R.rect(x, 78, x + 1, 90, H('#c8a040')); R.rect(0, 77, 38, 77, K);
  for (let x = 40; x < 124; x += 4) { R.rect(x, 86, x + 1, 91, H('#6a3e20')); } R.rect(38, 85, 126, 86, H('#4a2a16'));
  // los palos con sus vergas y las velas aferradas, la jarcia y el gallardete
  for (const [mx, y0, vs] of [[48, 24, [[32, 0], [40, 18]]], [100, 22, [[30, 0], [44, 20]]]]) { R.rect(mx - 1, y0, mx + 1, 92, K); R.rect(mx, y0, mx, 92, H('#8a5630'));
    for (const [y, w] of vs) { R.rect(mx - w, y + 4 + y0 - y0, mx + w, y + 5 + y0 - y0, K); }
    R.rect(mx - 4, y0 + 22, mx + 4, y0 + 25, K); R.rect(mx - 3, y0 + 22, mx + 3, y0 + 24, H('#6a3e20')); }
  for (const [mx, y, w] of [[48, 30, 30], [48, 48, 38], [100, 28, 28], [100, 48, 42]]) { R.rect(mx - w, y, mx + w, y + 1, K); for (let x = mx - w + 2; x < mx + w - 1; x++) { const b = 2 + ri(Math.sin(x * 0.9) * 0.8 + 0.8); R.rect(x, y + 2, x, y + 1 + b, (x % 5) ? H('#e8dcc0') : H('#c4b898')); R.pset(x, y + 2 + b, H('#8a7a62')); } }
  for (const mx of [48, 100]) for (const d of [-1, 1]) for (let k = 0; k < 4; k++) R.linea(mx, 34 + k * 3, mx + d * (16 + k * 5), 90, H('#3a2a1e'));
  R.linea(100, 24, 48, 26, H('#3a2a1e')); R.linea(48, 26, 2, 58, H('#3a2a1e')); R.linea(100, 24, 150, 74, H('#3a2a1e')); R.linea(126, 90, 152, 76, K); R.linea(127, 91, 153, 77, H('#6a3e20'));
  // reflejo del casco en el agua
  for (let y = 122; y < 130; y++) for (let x = 0; x < 128; x++) if ((y + x) % 3 && hh(x >> 1, y, 13) > 0.35) R.pset(x, y, mez(R.pget(x, y), H('#1a1410'), 0.45));
  // el MUELLE: el borde de sillares, las losas y los norays
  for (let y = 128; y <= 137; y++) for (let x = 0; x < 320; x++) { const j = y === 128 || y === 133 || (x + (y > 133 ? 9 : 0)) % 18 === 0; R.pset(x, y, y === 128 ? H('#f0e4c8') : rampa(RAM('#6a5a48', '#8a7a64', '#a8987e', '#c4b496'), 2.4 - (j ? 1.1 : 0) - (y - 128) * 0.12 + (hh(x, y, 14) - 0.5) * 0.6, x, y)); }
  losas(0, 138, 319, 179, RAM('#6a5e50', '#86796a', '#a29482', '#bcae9a', '#d4c6b0'), 15, (x, y) => (y - 138) / 90 - 0.2);
  for (const x of [150, 302]) { R.rect(x - 4, 124, x + 4, 136, K); R.rect(x - 3, 125, x + 3, 136, H('#3a3a40')); R.rect(x - 3, 125, x - 2, 135, H('#6a6a74')); R.rect(x - 5, 124, x + 5, 126, K); R.rect(x - 4, 124, x + 4, 125, H('#5a5a64')); }
  R.linea(130, 100, 150, 126, K); R.linea(131, 100, 151, 126, H('#c8b080'));
  // fardos, toneles, cajas, la red y la cesta de pescado, el ancla
  for (const [x, y] of [[236, 150], [250, 150], [243, 138]]) { R.disco(x, y - 6, 7, K); for (let j = -6; j <= 6; j++) for (let i = -6; i <= 6; i++) if (i * i + j * j <= 36) R.pset(x + i, y - 6 + j, rampa(RAM('#4a2a14', '#6a4220', '#8a5a2e', '#a8743e'), 2 - i / 5 - j / 8 + ((j + 7) % 4 === 0 ? -1 : 0), x + i, y - 6 + j)); R.rect(x - 6, y - 10, x + 6, y - 10, H('#3a3a40')); R.rect(x - 6, y - 2, x + 6, y - 2, H('#3a3a40')); }
  for (const [x, y, w] of [[188, 152, 22], [192, 138, 16]]) { R.rect(x, y - 14, x + w, y, K); madera(x + 1, y - 13, x + w - 1, y - 1, MAD, 16, 4); R.linea(x + 1, y - 13, x + w - 1, y - 1, H('#8a5630')); R.linea(x + w - 1, y - 13, x + 1, y - 1, H('#8a5630')); }
  for (let k = 0; k < 40; k++) { const a = k * 0.6, r = 1 + k * 0.18; R.pset(ri(176 + Math.cos(a) * r * 1.4), ri(164 + Math.sin(a) * r * 0.6), k % 2 ? H('#c8b080') : H('#8a7448')); }
  for (let j = 0; j < 9; j++) for (let i = -9; i <= 9; i++) if (Math.abs(i) <= 9 - j * 0.3) R.pset(276 + i, 170 - j, (i + j) % 2 ? H('#a88a52') : H('#7a5e34')); R.rect(267, 161, 285, 161, K);
  for (let k = 0; k < 5; k++) { const x = 270 + k * 3, y = 160 - (k % 2); R.rect(x, y, x + 3, y + 1, H('#b8c0c8')); R.pset(x + 3, y, H('#e8ecf0')); }
  { const x = 300, y = 158; R.rect(x - 1, y - 20, x + 1, y, H('#3a3a40')); R.rect(x - 6, y - 20, x + 6, y - 19, H('#3a3a40')); R.linea(x - 10, y - 4, x, y + 1, H('#3a3a40')); R.linea(x + 10, y - 4, x, y + 1, H('#3a3a40')); R.disco(x, y - 23, 2, H('#3a3a40')); R.pset(x, y - 23, H('#a8a8b0')); }
  for (let y = 138; y < 146; y++) for (let x = 0; x < 320; x++) if ((146 - y) / 9 > di(x, y) + 0.3) R.pset(x, y, mez(R.pget(x, y), K, 0.25));
};
const b1 = (t) => {
  capa('b1', b1F);
  nubes(t, [0, 16, 272, 62], [H('#ffffff'), H('#dfe6ee'), H('#aebdcc')], [[10, 26, 50, 2.4], [170, 34, 36, 1.6], [250, 22, 30, 2.0]]);
  nubes(t, [0, 40, 319, 66], [H('#f4f6f8'), H('#d4dce4'), H('#a4b2c0')], [[80, 54, 62, 3.6], [260, 58, 44, 4.4]]);
  // destellos del agua y las barcas de vela latina que cruzan el puerto (recortadas al agua)
  for (let k = 0; k < 26; k++) { const x = ri((hh(k, 1, 20) * 320 + t * (6 + k % 4)) % 320), y = ri(102 + hh(k, 2, 20) * 24); if (x < 130 && y < 123) continue; if (Math.sin(t * 4 + k * 1.7) > 0.4) { R.pset(x, y, H('#e8f4f8')); R.pset(x + 1, y, H('#a8d0e0')); } }
  R.recorte([128, 96, 319, 127]);
  for (const [x0, v, y, c] of [[150, 7, 112, H('#f0e8d4')], [300, -5, 104, H('#e8c8a0')]]) { const x = ri(((x0 + t * v) % 240 + 240) % 240 + 120), b = ri(Math.sin(t * 2 + x0) * 0.8);
    R.poligono([[x - 8, y + b], [x + 8, y + b], [x + 6, y + 4 + b], [x - 6, y + 4 + b]], K); R.rect(x - 6, y + 1 + b, x + 6, y + 2 + b, H('#6a3e20'));
    R.poligono([[x, y - 14 + b], [x + 9, y - 1 + b], [x - 2, y - 1 + b]], K); R.poligono([[x, y - 12 + b], [x + 7, y - 2 + b], [x - 1, y - 2 + b]], c); R.linea(x - 4, y - 4 + b, x + 6, y - 15 + b, H('#3a2a1e')); }
  R.recorte(null);
  // humo de dos chimeneas de la ciudad
  for (const [cx, cy] of [[188, 70], [296, 74]]) for (let k = 0; k < 6; k++) { const u = (t * 0.35 + k / 6) % 1; R.disco(ri(cx + u * 10 + Math.sin(t + k) * 1.5), ri(cy - u * 22), 1 + ri(u * 2), mez(H('#c8ccd0'), CI1[4], u)); }
  // el gallardete del palo mayor y las gaviotas (una se posa en el noray)
  for (let i = 0; i < 12; i++) { const s = ri(Math.sin(t * 6 - i * 0.6) * 1.5 * (i / 12)); R.pset(101 + i, 22 + s + ri(i * 0.15), H('#c83a2a')); R.pset(101 + i, 23 + s + ri(i * 0.15), i < 10 ? H('#e8e0c8') : H('#c83a2a')); }
  for (let k = 0; k < 3; k++) gaviota(ri((k * 130 + t * (16 + k * 4)) % 380 - 30), ri(40 + k * 12 + Math.sin(t * 1.5 + k) * 4), t, k);
  { const u = ease(tramo(t, 1.0, 3.2)), gx = ri(lerp(340, 303, u)), gy = ri(lerp(60, 120, u) - Math.sin(u * Math.PI) * 18); if (u < 1) gaviota(gx, gy, t, 7); else { R.rect(gx - 2, 120, gx + 2, 122, H('#f4f4f0')); R.pset(gx - 3, 121, H('#a8a8b0')); R.pset(gx + 2, 119, H('#f4f4f0')); R.pset(gx + 3, 119, H('#e8a030')); R.pset(gx + 1, 119, K); R.pset(gx, 123, H('#e8a030')); } }
  // al fondo del muelle, un estibador que rueda un tonel y una vendedora con su cesta
  { const x = ri(lerp(330, 196, (t / 5.7))); figurita(x, 142, t, H('#5a6a8a')); R.disco(x - 7, 138, 4, K); R.disco(x - 7, 138, 3, H('#7a4a22')); R.pset(x - 7 + ri(Math.cos(t * 6) * 2), 138 + ri(Math.sin(t * 6) * 2), H('#3a3a40')); }
  R.actor(EN.aldeanaEN, 214, 146, t, { dir: -1, habla: t > 2.6 && t < 4.4 && parp(t, 11), sostiene: true });
  { const r = R.actor(MARINERO, 270, 148, t, { dir: -1, dedo: t > 3.9 && t < 5.0 }); }
  // la plancha (sobre el agua y el borde del muelle)
  R.poligono([[112, 92], [118, 92], [156, 140], [148, 140]], K); for (let k = 0; k <= 40; k++) { const u = k / 40; R.linea(ri(lerp(113, 149, u)), ri(lerp(92, 139, u)), ri(lerp(117, 154, u)), ri(lerp(92, 139, u)), k % 6 === 0 ? H('#4a2a16') : H('#8a5a30')); }
  // BRUCE baja por la plancha y pisa el muelle; detrás, el porteador con el baúl en alto
  const paso = (ini, fin, dx) => { const u = tramo(t, ini, fin); if (u <= 0) return [101 + dx, 92]; if (u < 0.55) { const v = u / 0.55; return [lerp(101, 140, v) + dx, lerp(92, 139, v)]; } const v = (u - 0.55) / 0.45; return [lerp(140, 172, v) + dx, lerp(139, 156, v)]; };
  { const [x, s] = paso(0.1, 3.4, 0), anda = t > 0.1 && t < 3.4; const fin = t > 3.4;
    R.actor(MARINERO, ri(paso(1.0, 5.4, -22)[0]), ri(paso(1.0, 5.4, -22)[1]), t, { dir: 1, anda: t > 1.0 && t < 5.4, brazos: true });
    { const [px, ps] = paso(1.0, 5.4, -22); const bx = ri(px) + 7, by = ri(ps) - 29; R.rect(bx - 9, by - 7, bx + 9, by + 2, K); R.rect(bx - 8, by - 6, bx + 8, by + 1, H('#6a3e20')); R.rect(bx - 8, by - 6, bx + 8, by - 5, H('#8a5630')); R.rect(bx - 8, by - 2, bx + 8, by - 2, H('#c8a040')); R.rect(bx - 1, by - 3, bx + 1, by - 1, H('#e0c060')); }
    R.actor(EN.bruceEN, ri(x), ri(s), t, { dir: 1, anda, sonrisa: t > 2.0, brazos: fin && t > @V(3.7) && t < @V(4.9), dedo: fin && t > @V(4.9), habla: fin && t > @V(3.6) && parp(t, 13) });
  }
};

// ═══ P2 · VERSALLES (fondo local): Bruce entra en la galería, se quita el tricornio y le regala el códice al rey ═══
const CRE = RAM('#9a8a6a', '#b8a888', '#d4c4a2', '#e8dcc0', '#f6eedc');
const b2F = () => {
  // la cornisa y el muro de boiserie crema con molduras doradas; arriba a la derecha, pared tranquila
  for (let y = 0; y < 124; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(CRE, 3 - y / 260 + (hh(x >> 2, y >> 2, 21) - 0.5) * 0.35 - (y < 12 ? 0.3 : 0), x, y));
  for (let y = 0; y < 22; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(RAM('#2a160c', '#3e2214', '#56321c', '#6e4426'), 2 - y / 30 + ((x % 40) < 2 || y === 10 ? -0.8 : 0) + (hh(x >> 2, y >> 2, 20) - 0.5) * 0.3, x, y));
  R.rect(0, 22, 319, 24, H('#c8a040')); R.rect(0, 25, 319, 25, H('#8a6420')); for (let x = 2; x < 320; x += 5) R.rect(x, 19, x + 2, 21, H('#a8844a'));
  // los ESPEJOS en arco con su marco dorado, que reflejan las ventanas; pilastras de mármol entre ellos
  const esp = [[14, 50], [70, 106], [126, 162], [182, 218]];
  for (const [x0, x1] of esp) { for (let y = 26; y <= 112; y++) for (let x = x0; x <= x1; x++) { const cx = (x0 + x1) / 2, r = (x1 - x0) / 2; if (y < 26 + r && Math.hypot(x - cx, (y - 26 - r)) > r) continue;
      const vent = ((x - x0) % 12 > 2 && (y - 40) % 22 > 3) ? 1 : 0; R.pset(x, y, rampa(RAM('#5a6a7a', '#7a8c9a', '#9cb0bc', '#c4d4dc', '#e8f0f0'), 1.4 + vent * 1.2 + (x - x0) / (x1 - x0) * 0.6 - (y - 26) / 160 + ((x + y) % 9 === 0 ? 0.8 : 0), x, y)); }
    for (let k = 0; k < 2; k++) for (let x = x0 + 1; x < x1; x++) R.pset(x, 70 + k * 22, H('#c8a040'));
    for (let a = 0; a <= 40; a++) { const g = Math.PI + a / 40 * Math.PI, cx = (x0 + x1) / 2, r = (x1 - x0) / 2 + 1; for (let d = 0; d < 3; d++) R.pset(ri(cx + Math.cos(g) * (r + d)), ri(26 + (x1 - x0) / 2 + Math.sin(g) * (r + d)), d === 0 ? H('#f0d880') : d === 1 ? H('#c8a040') : H('#5a3a10')); }
    for (let d = 0; d < 3; d++) { R.rect(x0 - 1 - d, 26 + (x1 - x0) / 2, x0 - 1 - d, 113, d === 0 ? H('#f0d880') : d === 1 ? H('#c8a040') : H('#5a3a10')); R.rect(x1 + 1 + d, 26 + (x1 - x0) / 2, x1 + 1 + d, 113, d === 0 ? H('#c8a040') : H('#5a3a10')); }
    R.rect(x0 - 3, 113, x1 + 3, 115, H('#8a6420')); R.rect(x0 - 3, 113, x1 + 3, 113, H('#f0d880'));
    // el trofeo dorado de encima (concha y hojas)
    const cx = ri((x0 + x1) / 2); if (cx > 120 && cx < 176) continue; R.disco(cx, 20, 4, H('#8a6420')); R.disco(cx, 19, 3, H('#e0b848')); for (let i = -9; i <= 9; i += 3) R.linea(cx, 21, cx + i, 23 - Math.abs(i) / 3, H('#c8a040')); }
  for (const x0 of [52, 108, 164, 220]) { for (let y = 18; y < 118; y++) for (let x = x0 + 2; x <= x0 + 15; x++) R.pset(x, y, rampa(RAM('#4a1e1a', '#6a2a22', '#8a3a2c', '#a8524a'), 2 + Math.sin((x + y * 0.7) * 0.4 + Math.sin(y * 0.13) * 2) * 0.6 + (x - x0 < 4 ? 0.6 : 0), x, y));
    R.rect(x0 + 1, 18, x0 + 1, 118, H('#c8a040')); R.rect(x0 + 16, 18, x0 + 16, 118, H('#8a6420')); R.rect(x0 + 1, 16, x0 + 16, 18, H('#e0b848')); R.rect(x0 + 1, 116, x0 + 16, 118, H('#c8a040')); }
  // el DOSEL rojo con flecos de oro detrás del trono, en el estrado
  for (let y = 50; y < 132; y++) for (let x = 234; x < 304; x++) { const f = Math.sin((x - 234) * 0.45) * 0.7; R.pset(x, y, rampa(RAM('#3a0a10', '#5a1018', '#7a1a22', '#9a2a2e', '#b84040'), 2.2 + f - (y - 50) / 160 + (x < 240 || x > 298 ? -0.8 : 0), x, y)); }
  for (let x = 230; x < 308; x++) { const b = 50 + ri(Math.abs(Math.sin((x - 230) * 0.2)) * 5); R.rect(x, 46, x, b, H('#7a1a22')); R.pset(x, b + 1, H('#e0b848')); if (x % 2) R.pset(x, b + 2, H('#c8a040')); } R.rect(228, 44, 310, 46, H('#c8a040')); R.rect(228, 43, 310, 43, K);
  // EL TRONO dorado con su cojín rojo
  { const x0 = 254, x1 = 282; R.rect(x0, 92, x1, 132, K); for (let y = 93; y < 132; y++) for (let x = x0 + 1; x < x1; x++) { const borde = x < x0 + 4 || x > x1 - 4 || y < 97; R.pset(x, y, borde ? rampa(RAM('#5a3a10', '#8a6420', '#c8a040', '#f0d880'), 2 + (x < x0 + 2 ? 1 : 0) + (hh(x, y, 22) - 0.5), x, y) : rampa(RAM('#5a1018', '#7a1a22', '#a82a30', '#c84a4a'), 2 + (x - x0) / -20 + 0.6, x, y)); }
    R.disco(ri((x0 + x1) / 2), 90, 5, K); R.disco(ri((x0 + x1) / 2), 90, 4, H('#e0b848')); R.disco(ri((x0 + x1) / 2) - 1, 89, 2, H('#fff0a0')); }
  // el suelo de parqué de Versalles (rombos) con los reflejos de los espejos
  for (let y = 124; y < 180; y++) for (let x = 0; x < 320; x++) { const p = y - 124, a = ((x + p * 2) % 22 + 22) % 22, b = ((x - p * 2) % 22 + 22) % 22, j = a === 0 || b === 0;
    let v = 2.2 + Math.sin((x + p * 2) * 0.5) * 0.25 - (j ? 1.1 : 0) + (hh(x >> 2, y, 23) - 0.5) * 0.4; for (const [x0, x1] of esp) if (x > x0 + 4 && x < x1 - 4 && p < 40) v += (1 - p / 40) * 0.9; R.pset(x, y, rampa(RAM('#3a200e', '#5a3418', '#7a4a24', '#9a6434', '#c08a50'), v, x, y)); }
  // el estrado con su alfombra roja de dos escalones y la alfombra que llega desde la izquierda
  for (let y = 132; y < 148; y++) for (let x = 214 + (y < 140 ? 10 : 0); x < 320; x++) R.pset(x, y, (y === 132 || y === 140) ? H('#f0d880') : (y === 139 || y === 147) ? H('#3a0a10') : rampa(RAM('#5a1018', '#7a1a22', '#9a2a2e', '#b84040'), 2 + (hh(x >> 1, y, 24) - 0.5) * 0.5 + (y < 140 ? 0.3 : 0), x, y));
  for (let y = 148; y < 164; y++) { const x1 = 214 + (y - 148); for (let x = 0; x < x1; x++) R.pset(x, y, (y === 148 || y === 163) ? H('#e0b848') : rampa(RAM('#5a1018', '#7a1a22', '#9a2a2e', '#b84040'), 2.2 + (hh(x >> 1, y, 25) - 0.5) * 0.5 + ((x + y) % 14 === 0 ? 0.6 : 0), x, y)); }
  // los naranjos en sus cajones (a la izquierda) y la consola con el reloj
  for (const [x, y] of [[30, 150]]) { R.rect(x - 9, y - 14, x + 9, y, K); for (let j = y - 13; j < y; j++) for (let i = x - 8; i <= x + 8; i++) R.pset(i, j, (i - x + 8) % 6 === 0 ? H('#2a4a3a') : rampa(RAM('#3a6a5a', '#4a8a72', '#6aa88a'), 1.6 - (i - x) / 10, i, j));
    R.rect(x - 1, y - 30, x + 1, y - 14, H('#5a3a22')); for (let k = 0; k < 24; k++) { const a = hh(k, 1, 26) * 6.283, r = hh(k, 2, 26) * 12; R.disco(ri(x + Math.cos(a) * r), ri(y - 40 + Math.sin(a) * r * 0.8), 4, H('#1e4a2a')); }
    for (let k = 0; k < 24; k++) { const a = hh(k, 1, 26) * 6.283, r = hh(k, 2, 26) * 12; R.disco(ri(x + Math.cos(a) * r) - 1, ri(y - 41 + Math.sin(a) * r * 0.8), 2, H('#4a8a3a')); } for (let k = 0; k < 9; k++) R.pset(ri(x - 10 + hh(k, 3, 26) * 20), ri(y - 50 + hh(k, 4, 26) * 18), H('#f0901a')); }
  for (let y = 132; y < 180; y++) for (let x = 0; x < 320; x++) if (y > 160 && (y - 160) / 22 > di(x, y) + 0.2) R.pset(x, y, mez(R.pget(x, y), K, 0.22));
};
const b2 = (t) => {
  capa('b2', b2F);
  // las arañas de cristal con sus velas que tiemblan y los cristales que destellan
  for (const cx of [96, 192]) { R.linea(cx, 26, cx, 30, H('#8a6420')); R.disco(cx, 34, 4, H('#c8a040')); R.rect(cx - 16, 36, cx + 16, 37, H('#c8a040'));
    for (let i = -16; i <= 16; i += 8) { R.rect(cx + i, 30, cx + i, 35, H('#f4ecd8')); llamita(cx + i, 29, t, i); R.halo(cx + i, 27, 6, [H('#e8d8a8'), H('#f8ecc0')], 0.25); }
    for (let i = -14; i <= 14; i += 2) { const g = Math.sin(t * 3 + i + cx) > 0.7; R.pset(cx + i, 39 + (i % 4 === 0 ? 2 : 0), g ? H('#ffffff') : H('#c4d4e4')); } R.pset(cx, 42, H('#e0f0ff')); }
  // un brillo que barre los espejos
  for (const [x0, x1] of [[14, 50], [70, 106], [126, 162], [182, 218]]) { const sx = ri(x0 + ((t * 20 + x0) % 70) - 18); for (let j = 0; j < 30; j++) { const x = sx + j, y = 104 - j * 2; if (x > x0 + 1 && x < x1 - 1 && y > 50) { R.pset(x, y, mez(R.pget(x, y), H('#ffffff'), 0.5)); R.pset(x + 1, y, mez(R.pget(x + 1, y), H('#ffffff'), 0.3)); } } }
  // los cortesanos de la izquierda (cuchichean y luego aplauden) y un perrito que corretea
  const aplauso = t > @V(7.9) && t < @V(9.6);
  R.actor(DAMA, 44, 146, t, { dir: 1, habla: t > @V(6.3) && t < @V(7.3) && parp(t, 12), sonrisa: true, brazos: aplauso && Math.sin(t * 18) > 0 });
  R.actor(SABIO, 66, 148, t, { dir: t > @V(7.6) ? 1 : -1, habla: t > @V(6.6) && t < @V(7.6) && parp(t, 14), dedo: t > @V(6.5) && t < @V(7.5), brazos: aplauso && Math.sin(t * 18 + 1) > 0, sonrisa: t > @V(8.4), sorpresa: t > @V(7.6) && t < @V(8.4) });
  { const u = (t * 0.25) % 1, x = ri(20 + Math.sin(u * 6.283) * 26 + 40), d = Math.cos(u * 6.283) > 0 ? 1 : -1, b = Math.floor(t * 10) % 2; R.rect(x - 4, 156 - b, x + 3, 159 - b, H('#f4f0e8')); R.rect(x - 4, 156 - b, x + 3, 156 - b, K); R.pset(x + 4 * d, 155 - b, H('#f4f0e8')); R.pset(x + 4 * d, 154 - b, H('#f4f0e8')); R.pset(x + 5 * d, 155 - b, K); R.pset(x - 5 * d, 155 - b, H('#e8e0d0')); R.pset(x - 3, 160, K); R.pset(x + 2, 160, K); }
  // el guardia (un lacayo) junto al trono
  R.actor(CRIADO, 298, 146, t, { dir: -1 });
  // EL REY baja del estrado y recoge el códice; BRUCE entra, se quita el tricornio y se lo da
  const ent = ease(tramo(t, @V(5.8), @V(7.0))), bx = ri(lerp(-22, 190, ent)), sinSomb = t > @V(6.95);
  const baja = ease(tramo(t, @V(6.9), @V(7.5))), rx = ri(lerp(250, 226, baja)), rs = ri(baja < 0.5 ? 132 : lerp(132, 148, (baja - 0.5) * 2));
  const da = t > @V(7.2) && t < @V(7.75), lo = t >= @V(7.75);
  const rb = R.actor(EN.bruceEN, bx, 156, t, { dir: 1, anda: ent > 0 && ent < 1, tocado: sinSomb ? '' : undefined, sostiene: da ? [bx + 26, 138] : sinSomb ? [bx + 14, 146] : undefined, sonrisa: true });
  const rr = R.actor(REY, rx, rs, t, { dir: -1, anda: baja > 0 && baja < 1, sostiene: lo ? [rx - 4, rs - 24 - (t > @V(8.0) ? 4 : 0)] : da ? [rx - 6, 138] : undefined, sonrisa: lo, sorpresa: da });
  if (da && rb.mano) codMini(rb.mano[0] + 3, rb.mano[1]);
  else if (lo && rr.mano) { codMini(rr.mano[0] - 2, rr.mano[1] - 2); if (t < @V(8.7)) chispas(rr.mano[0] - 2, rr.mano[1] - 4, 14, 14, t, 6); }
  if (sinSomb && !da && rb.mano) tricMini(rb.mano[0] + 1, rb.mano[1] + 1);
};

// ═══ P3 · LONDRES, 1774 (fondo local): el coche de Bruce llega con los baúles ante la casa de la sociedad sabia; él
// se baja muy ufano y se imagina el aplauso (globo) ═══
const CI3 = RAM('#6a7a8e', '#8494a6', '#9eacbc', '#b8c2cc', '#d0d6da', '#e4e4e0');
const LAD = RAM('#4a2018', '#6a3022', '#8a4430', '#a85a40', '#c4785a');
const b3F = () => {
  cieloT(0, 96, CI3, [250, 30, 80, 0.8]);
  // el horizonte: la cúpula de San Pablo, campanarios y tejados con chimeneas en la neblina
  const NB = RAM('#5a6474', '#6e7888', '#8490a0', '#9ca6b2');
  for (let x = 0; x < 320; x++) { const y1 = 78 + ri(hh(x >> 3, 1, 31) * 8); for (let y = y1; y < 112; y++) R.pset(x, y, rampa(NB, 2 + (hh(x >> 1, y >> 1, 32) - 0.5) * 0.6 - (y - y1) / 40, x, y)); if (hh(x >> 2, 2, 31) > 0.8) R.rect(x, y1 - 6, x + 1, y1, NB[0]); }
  { const cx = 160; for (let y = 40; y <= 64; y++) { const w = ri(Math.sqrt(Math.max(0, 1 - ((64 - y) / 24) ** 2)) * 22); for (let x = cx - w; x <= cx + w; x++) R.pset(x, y, x === cx - w || x === cx + w ? NB[0] : rampa(NB, 3 - (x - cx + 10) / 18 + ((x - cx) % 5 === 0 ? -0.6 : 0), x, y)); }
    R.rect(cx - 24, 64, cx + 24, 80, NB[0]); for (let x = cx - 23; x < cx + 24; x++) for (let y = 65; y < 80; y++) R.pset(x, y, (x - cx + 24) % 4 === 0 ? NB[0] : rampa(NB, 2.6 - (x - cx) / 30, x, y));
    R.rect(cx - 3, 30, cx + 3, 40, NB[0]); R.rect(cx - 2, 31, cx + 2, 39, NB[2]); R.disco(cx, 29, 2, NB[1]); R.rect(cx, 22, cx, 27, NB[0]); R.rect(cx - 1, 24, cx + 1, 24, NB[0]);
    for (const dx of [-42, 42]) { R.rect(cx + dx - 5, 56, cx + dx + 5, 84, NB[0]); R.rect(cx + dx - 4, 57, cx + dx + 4, 84, NB[1]); R.poligono([[cx + dx - 5, 56], [cx + dx, 46], [cx + dx + 5, 56]], NB[0]); R.rect(cx + dx - 1, 62, cx + dx + 1, 68, NB[0]); } }
  for (const [x, h] of [[60, 40], [232, 34]]) { R.rect(x - 3, 78 - h + 12, x + 3, 80, NB[0]); R.poligono([[x - 3, 78 - h + 12], [x, 78 - h], [x + 3, 78 - h + 12]], NB[0]); R.rect(x - 2, 78 - h + 13, x + 2, 80, NB[1]); }
  // al fondo, entre las casas, la calle que se aleja con fachadas en la neblina, una tienda con toldo y una farola
  for (let y = 84; y < 146; y++) for (let x = 110; x < 198; x++) { const f = Math.floor((x - 110) / 14), top = 84 + ri(hh(f, 1, 30) * 10); if (y < top) continue;
    R.pset(x, y, (x - 110) % 14 === 0 ? NB[0] : rampa(RAM('#5a5a66', '#6e6e7a', '#848490', '#9a9aa4'), 2.2 + (hh(f, 2, 30) - 0.5) * 1.2 - (y - 84) / 120 + (((x - 110) % 14 > 3 && (x - 110) % 14 < 10 && (y - top) % 12 > 3 && (y - top) % 12 < 9) ? -1.2 : 0), x, y)); }
  for (let x = 110; x < 198; x += 14) R.rect(x + 2, 81 + ri(hh(x, 1, 30) * 10), x + 4, 86 + ri(hh(x, 1, 30) * 10), NB[0]);
  for (let x = 150; x < 180; x++) { R.pset(x, 126 + ((x >> 2) % 2), x % 4 < 2 ? H('#8a3a3a') : H('#e0d0c0')); R.pset(x, 127, H('#5a2a2a')); } R.rect(152, 128, 178, 145, H('#3a3a46')); R.rect(155, 131, 175, 140, H('#c8b070'));
  for (let y = 140; y < 146; y++) for (let x = 110; x < 198; x++) R.pset(x, y, rampa(RAM('#4a4a52', '#5e5e66', '#72727a'), 1.6 + (hh(x >> 2, y, 29) - 0.5) * 0.6, x, y));
  // la casa de ladrillo de la izquierda: ventanas de guillotina blancas, cornisa, rejas y farola
  const ladr = (x0, y0, x1, y1, sem) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const f = Math.floor((y - y0) / 3), bx = (x + (f % 2) * 3) % 6; R.pset(x, y, rampa(LAD, 2.2 + (hh(Math.floor((x + (f % 2) * 3) / 6), f, sem) - 0.5) * 1.1 - ((y - y0) % 3 === 0 || bx === 0 ? 0.9 : 0) - (x - x0) / 300, x, y)); } };
  ladr(0, 62, 112, 146, 33);
  R.rect(0, 58, 114, 62, K); R.rect(0, 58, 113, 60, H('#e8e0d0')); R.rect(0, 61, 113, 61, H('#a8a090'));
  const sash = (x, y, w, h) => { R.rect(x - 1, y - 2, x + w + 1, y + h + 1, H('#e8e0d0')); R.rect(x, y, x + w, y + h, H('#2a3444')); for (let j = y; j <= y + h; j++) for (let i = x; i <= x + w; i++) if ((i - x) % 5 === 0 || (j - y) % 6 === 0 || j === y + ri(h / 2)) R.pset(i, j, H('#f0ece0')); else if (hh(i, j, 34) > 0.82) R.pset(i, j, H('#7a8aa0'));
    R.rect(x - 2, y + h + 1, x + w + 2, y + h + 2, H('#c8c0b0')); R.rect(x - 1, y - 4, x + w + 1, y - 3, H('#d8d0c0')); };
  for (const x of [8, 40, 72]) { sash(x, 70, 20, 22); sash(x, 104, 20, 24); }
  R.rect(100, 112, 112, 146, K); R.rect(101, 113, 111, 146, H('#1e2a3a')); R.disco(106, 112, 6, H('#e8e0d0')); R.disco(106, 112, 5, H('#c8d4e0')); R.rect(100, 112, 112, 113, H('#e8e0d0'));
  // el edificio de la SOCIEDAD (piedra de Portland): pórtico con columnas, frontón, puerta con su abanico y escalones
  for (let y = 64; y <= 146; y++) for (let x = 196; x < 320; x++) { const j = (y - 64) % 7 === 0 || (x + (Math.floor((y - 64) / 7) % 2) * 8) % 16 === 0; R.pset(x, y, rampa(RAM('#8a8478', '#a8a296', '#c4beb0', '#dcd6c8', '#eee8dc'), 2.6 - (j ? 0.7 : 0) - (x - 196) / 260 + (hh(x >> 1, y >> 1, 35) - 0.5) * 0.5, x, y)); }
  R.rect(194, 60, 320, 64, K); R.rect(194, 60, 319, 62, H('#eee8dc')); for (let x = 196; x < 320; x += 4) R.rect(x, 63, x + 1, 64, H('#a8a296'));
  for (const x of [272, 296]) sash(x, 74, 16, 20); for (const x of [272, 296]) sash(x, 106, 16, 22);
  R.poligono([[208, 82], [238, 66], [268, 82]], K); R.poligono([[211, 81], [238, 68], [265, 81]], H('#dcd6c8')); R.poligono([[217, 80], [238, 71], [259, 80]], H('#c4beb0')); R.disco(238, 76, 3, H('#a8a296'));
  R.rect(208, 82, 268, 86, K); R.rect(209, 82, 267, 85, H('#eee8dc'));
  for (const x of [212, 226, 246, 260]) { R.rect(x, 86, x + 5, 138, K); for (let y = 87; y < 138; y++) for (let i = x + 1; i < x + 5; i++) R.pset(i, y, rampa(RAM('#a8a296', '#c4beb0', '#e4ded2', '#f6f2ea'), 3 - (i - x) * 0.5 + ((i - x) === 2 ? -0.4 : 0), i, y)); R.rect(x - 1, 86, x + 6, 88, H('#eee8dc')); R.rect(x - 1, 136, x + 6, 138, H('#c4beb0')); }
  R.rect(230, 104, 244, 138, K); R.rect(231, 105, 243, 138, H('#1a2a22')); for (let y = 108; y < 136; y += 9) { R.rect(232, y, 236, y + 6, H('#24382e')); R.rect(238, y, 242, y + 6, H('#24382e')); } R.pset(241, 122, H('#e0b848'));
  R.disco(237, 104, 7, K); R.disco(237, 104, 6, H('#e8e0d0')); for (let a = 0; a < 7; a++) R.linea(237, 104, ri(237 + Math.cos(Math.PI + a * 0.52) * 6), ri(104 + Math.sin(Math.PI + a * 0.52) * 6), H('#8a8478')); R.rect(230, 104, 244, 104, K);
  for (let k = 0; k < 3; k++) { R.rect(204 - k * 3, 138 + k * 3, 272 + k * 3, 141 + k * 3, K); R.rect(205 - k * 3, 138 + k * 3, 271 + k * 3, 140 + k * 3, H('#d4cec0')); }
  // la acera de losas, el bordillo y el empedrado con charcos
  for (let y = 146; y < 156; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(RAM('#5a5a5e', '#76767a', '#929296', '#acacb0'), 2.2 - ((x + 4) % 22 === 0 || y === 146 ? 1 : 0) + (hh(x >> 2, y, 36) - 0.5) * 0.6, x, y));
  R.rect(0, 156, 319, 157, H('#c8c8c8')); R.rect(0, 158, 319, 158, H('#3a3a3e'));
  for (let y = 159; y < 180; y++) { const p = (y - 159) / 21, ch = 3 + ri(p * 3); for (let x = 0; x < 320; x++) { const f = Math.floor((y - 159) / ch), bx = (x + (f % 2) * 3) % (5 + ri(p * 2)), j = (y - 159) % ch === 0 || bx === 0;
    R.pset(x, y, rampa(RAM('#2a2a30', '#3e3e46', '#56565e', '#706e74', '#8a8890'), 2.4 - (j ? 1.4 : 0) + (hh(Math.floor(x / 5), f, 37) - 0.5) * 0.9 + p * 0.3, x, y)); } }
  for (const [cx, cy, w] of [[60, 170, 22], [250, 175, 26]]) for (let y = cy - 2; y <= cy + 2; y++) for (let x = cx - w; x <= cx + w; x++) if (((x - cx) / w) ** 2 + ((y - cy) / 2.6) ** 2 < 1) R.pset(x, y, rampa(CI3, 2.5 + (x - cx) / w, x, y));
  // las rejas de la casa y la farola
  for (let x = 0; x < 98; x += 3) { R.rect(x, 134, x, 146, K); R.pset(x, 133, H('#3a3a40')); } R.rect(0, 136, 98, 136, K); R.rect(0, 144, 98, 144, K);
  { const x = 128; R.rect(x - 1, 100, x + 1, 156, K); R.rect(x, 100, x, 156, H('#4a4a52')); R.rect(x - 5, 88, x + 5, 100, K); R.rect(x - 4, 89, x + 4, 99, H('#e8dca0')); R.poligono([[x - 6, 88], [x, 83], [x + 6, 88]], K); R.rect(x - 3, 154, x + 3, 156, K); }
};
const b3 = (t) => {
  capa('b3', b3F);
  nubes(t, [0, 16, 270, 66], [H('#e8eaec'), H('#c4ccd4'), H('#98a4b0')], [[30, 30, 58, 3.0], [190, 40, 44, 2.2]]);
  nubes(t, [0, 46, 319, 78], [H('#dfe2e6'), H('#b8c0ca'), H('#8a96a4')], [[120, 60, 70, 4.6], [300, 66, 50, 5.2]]);
  for (const [cx, cy] of [[20, 56], [58, 56], [88, 56]]) for (let k = 0; k < 6; k++) { const u = (t * 0.4 + k / 6 + cx * 0.01) % 1; R.disco(ri(cx + u * 12 + Math.sin(t + k) * 1.5), ri(cy - u * 24), 1 + ri(u * 2), mez(H('#5a5a60'), CI3[3], u)); }
  for (let k = 0; k < 3; k++) pajaro(ri((k * 120 + t * 12) % 360 - 20), ri(34 + k * 9 + Math.sin(t * 2 + k) * 3), t, H('#3a3a44'), k);
  // la luz de la farola y la niebla que cruza baja
  R.halo(128, 94, 12 + Math.sin(t * 7) * 0.8, [H('#a8a088'), H('#d8cca0')], 0.3);
  for (let y = 100; y < 140; y += 2) { const off = ri(t * 8 + y * 3) % 320; for (let x = 0; x < 320; x += 1) { const v = Math.sin((x + off) * 0.03 + y * 0.2) * 0.5 + 0.5; if (v > 0.7 && hh(x, y, 38) > 0.55) R.pset(x, y, mez(R.pget(x, y), H('#d8dce0'), 0.28)); } }
  // en la acera: una dama con su sombrilla y un caballero que pasa; un muchacho reparte gacetas
  R.actor(DAMA, ri(lerp(300, 170, t / 4.6 % 1)), 152, t, { dir: -1, anda: true });
  R.actor(SABIO2, ri(lerp(-10, 90, ((t * 0.18) % 1))), 152, t, { dir: 1, anda: true });
  // EL COCHE llega con los baúles en el techo y se para; BRUCE se baja y se imagina el aplauso
  const u = ease(tramo(t, @V(9.8), @V(11.2))), cx = ri(lerp(-120, 20, u)), mueve = u > 0 && u < 1, ry = mueve ? (Math.floor(t * 8) % 2) : 0;
  R.caballo(cx + 70, 178, t, { galopa: mueve, color: H('#5a3a22') });
  for (let i = 0; i < 12; i++) R.pset(cx + 62 + i, 166, K);
  R.rect(cx, 134 - ry, cx + 60, 168 - ry, K); for (let y = 135 - ry; y < 168 - ry; y++) for (let x = cx + 1; x < cx + 60; x++) R.pset(x, y, rampa(RAM('#121216', '#1e1e26', '#2e2e3a', '#44445a'), 2 + (y < 140 - ry ? 1 : 0) - (x - cx) / 120, x, y));
  R.rect(cx + 2, 150 - ry, cx + 58, 151 - ry, H('#c8a040')); R.rect(cx + 22, 138 - ry, cx + 38, 150 - ry, H('#c8a040')); R.rect(cx + 23, 139 - ry, cx + 37, 149 - ry, H('#2a3444')); R.rect(cx + 24, 140 - ry, cx + 28, 144 - ry, H('#5a6a80'));
  R.rect(cx + 4, 128 - ry, cx + 20, 134 - ry, K); R.rect(cx + 5, 129 - ry, cx + 19, 133 - ry, H('#6a3e20')); R.rect(cx + 5, 131 - ry, cx + 19, 131 - ry, H('#c8a040')); R.rect(cx + 24, 126 - ry, cx + 46, 134 - ry, K); R.rect(cx + 25, 127 - ry, cx + 45, 133 - ry, H('#4a2a16')); R.rect(cx + 25, 129 - ry, cx + 45, 129 - ry, H('#a8803a'));
  R.actor(CRIADO, cx + 46, 136 - ry, t, { dir: 1, sostiene: [cx + 70, 140 - ry] });
  for (const wx of [cx + 12, cx + 50]) { R.disco(wx, 170, 8, K); R.disco(wx, 170, 7, H('#c8a030')); R.disco(wx, 170, 5, K); for (let k = 0; k < 8; k++) { const a = t * (mueve ? 9 : 0) + k * 0.785; R.linea(wx, 170, ri(wx + Math.cos(a) * 6), ri(170 + Math.sin(a) * 6), H('#c8a030')); } R.disco(wx, 170, 1, H('#f0d060')); }
  const sale = ease(tramo(t, @V(11.3), @V(12.1))), bx = ri(lerp(cx + 26, 138, sale)), ufano = t > @V(12.3);
  if (t > @V(11.3)) R.actor(EN.bruceEN, bx, 176, t, { dir: 1, anda: sale > 0 && sale < 1, sonrisa: true, brazos: ufano && t < @V(13.9), dedo: t > @V(13.9) });
  // el globo: una sala llena que aplaude, con un «!» y estrellitas
  const g = globo(150, 34, 236, 92, tramo(t, @V(12.2), @V(12.7)), [[156, 104, 2], [150, 112, 1]]);
  if (g) { R.recorte(g); const [x0, y0, x1, y1] = g; R.rect(x0, y1 - 14, x1, y1, H('#8a2a2a')); for (let k = 0; k < 9; k++) { const hx = x0 + 5 + k * 8, hy = y1 - 10 - (k % 2) * 5, b = (t > @V(12.8) && Math.sin(t * 16 + k * 1.3) > 0) ? -2 : 0;
      R.disco(hx, hy, 3, K); R.disco(hx, hy, 2, H('#e8b890')); R.rect(hx - 2, hy - 3, hx + 2, hy - 2, k % 3 ? H('#f2eee2') : H('#5a3a22')); if (t > @V(12.8)) { R.pset(hx - 4, hy - 3 + b, H('#e8b890')); R.pset(hx + 4, hy - 3 - b, H('#e8b890')); } }
    if (t > @V(12.85)) { icono('!', ri((x0 + x1) / 2) - 3, y0 + 1, t, @V(12.85), H('#d83a2a'), 2); for (let k = 0; k < 5; k++) { const sx = x0 + 6 + ri(hh(k, 1, 39) * (x1 - x0 - 12)), sy = y0 + 4 + ri(hh(k, 2, 39) * 14); if (Math.sin(t * 9 + k * 2) > 0) { R.pset(sx, sy, H('#f0c030')); R.pset(sx - 1, sy, H('#f8e080')); R.pset(sx + 1, sy, H('#f8e080')); R.pset(sx, sy - 1, H('#f8e080')); R.pset(sx, sy + 1, H('#f8e080')); } } }
    R.recorte(null); }
};

// ═══ P4 · LA SOCIEDAD SABIA DE LONDRES (fondo local): Bruce enseña el códice abierto en la mesa de bayeta; los sabios
// de peluca se inclinan, no lo saben leer (interrogaciones) y uno se encoge de hombros ═══
const DAM = RAM('#4a1014', '#6a1a1e', '#842628', '#9a3432', '#b0463e');
const b4F = () => {
  // la pared de damasco rojo (el dibujo de rombos se apaga arriba a la derecha) y el friso de roble
  for (let y = 0; y < 104; y++) for (let x = 0; x < 320; x++) { const q = x > 258 && y < 56, mx = (x % 16) - 8, my = (y % 20) - 10, rom = Math.abs(mx) / 8 + Math.abs(my) / 10;
    const dib = q ? 0 : (rom > 0.8 && rom < 0.95 ? 0.7 : rom < 0.3 ? 0.5 : 0) + ((x + y) % 4 === 0 && rom < 0.6 ? 0.25 : 0);
    R.pset(x, y, rampa(DAM, 2 + dib - y / 200 + (hh(x >> 3, y >> 3, 41) - 0.5) * 0.3 + Math.max(0, 1 - Math.hypot(x - 36, y - 60) / 120) * 0.8, x, y)); }
  R.rect(0, 0, 319, 4, H('#2a1210')); R.rect(0, 5, 319, 6, H('#c8a040'));
  madera(0, 104, 319, 126, RAM('#2a160c', '#3e2214', '#56321c', '#704426', '#8a5a32'), 42, 22);
  for (let x = 6; x < 320; x += 40) { R.rect(x, 108, x + 32, 122, H('#3a1e10')); R.rect(x + 1, 109, x + 31, 109, H('#8a5a32')); }
  R.rect(0, 102, 319, 104, H('#1e0e08')); R.rect(0, 102, 319, 102, H('#8a5a32'));
  // la ventana alta con lluvia y los tejados de Londres, y sus cortinas verdes recogidas
  R.rect(12, 16, 58, 100, K); R.rect(13, 17, 57, 99, H('#8a94a2'));
  for (let y = 18; y < 99; y++) for (let x = 14; x < 57; x++) R.pset(x, y, y > 70 + ri(Math.sin(x * 0.7) * 2) + (x % 11 < 5 ? -8 : 0) ? rampa(RAM('#3a3e4a', '#4e5260', '#626876'), 1.5 + (hh(x >> 1, y >> 1, 43) - 0.5), x, y) : rampa(RAM('#7a8696', '#8e9aa8', '#a4aebc', '#bcc4ce'), 3 - (y - 18) / 30, x, y));
  for (const x of [20, 34, 47]) R.rect(x, 56, x + 1, 62, H('#3a3e4a'));
  for (let y = 17; y < 100; y++) { if ((y - 17) % 16 === 0) R.rect(13, y, 57, y, H('#e8e0d0')); } R.rect(34, 17, 35, 99, H('#e8e0d0'));
  for (const [x0, x1, d] of [[4, 16, 1], [54, 66, -1]]) for (let y = 12; y < 104; y++) { const w = y < 60 ? 12 : ri(12 - Math.sin((y - 60) / 44 * Math.PI) * 6); for (let i = 0; i < w; i++) { const x = d > 0 ? x0 + i : x1 - i; R.pset(x, y, rampa(RAM('#1e3a2a', '#2a5038', '#3a6a48', '#4e8458'), 2 + Math.sin(i * 1.1 + y * 0.05) * 0.8, x, y)); } }
  R.rect(2, 10, 68, 13, H('#c8a040'));
  // el reloj de caja alta y dos cuadros de paisaje (un barco y un monte) con marco dorado
  { const x = 76; R.rect(x, 30, x + 16, 104, K); madera(x + 1, 31, x + 15, 103, RAM('#2a120a', '#4a2214', '#6a3420', '#8a4a2c'), 44, 6); R.disco(x + 8, 42, 6, K); R.disco(x + 8, 42, 5, H('#f0e8d4')); R.rect(x + 4, 60, x + 12, 90, K); R.rect(x + 5, 61, x + 11, 89, H('#1a0e08')); R.poligono([[x - 1, 30], [x + 8, 22], [x + 17, 30]], K); R.poligono([[x + 1, 29], [x + 8, 24], [x + 15, 29]], H('#6a3420')); R.disco(x + 8, 26, 1, H('#e0b848')); }
  paisaje(108, 24, 150, 58, { cielo: RAM('#5a7aa0', '#7a9abc', '#a8c0d4', '#d8dcd0'), monte: RAM('#1e3a5a', '#2a4e70', '#3e6888'), suelo: RAM('#2a4a6a', '#3a5e80', '#5a80a0') }, 1);
  R.rect(124, 36, 125, 50, H('#3a2a1e')); R.poligono([[126, 37], [134, 48], [126, 48]], H('#f0e8d4')); R.poligono([[123, 38], [117, 48], [123, 48]], H('#e8dcc4')); R.rect(116, 50, 136, 52, H('#4a2a16'));
  paisaje(166, 20, 214, 62, { cielo: RAM('#c88a5a', '#e0aa70', '#f0c890', '#f8e0b0'), monte: RAM('#3a2e3a', '#5a4450', '#7a5a62'), suelo: RAM('#4a5a2a', '#5a6e34', '#7a8a44') }, 4);
  // la chimenea de mármol, con su repisa, el reloj de bronce, candeleros y un globo terráqueo
  { const x0 = 226, x1 = 296; for (let y = 68; y < 126; y++) for (let x = x0; x <= x1; x++) { if (x > x0 + 12 && x < x1 - 12 && y > 84) continue; R.pset(x, y, rampa(RAM('#8a8478', '#aaa498', '#cac4b8', '#e4e0d6', '#f4f2ec'), 3 + Math.sin(x * 0.3 + y * 0.12 + Math.sin(y * 0.2) * 2) * 0.5 - (x > x1 - 8 ? 1 : 0), x, y)); }
    R.rect(x0 + 13, 85, x1 - 13, 126, H('#120a08')); for (let y = 86; y < 126; y++) for (let x = x0 + 14; x < x1 - 13; x++) if ((x + y) % 5 === 0) R.pset(x, y, H('#22140c'));
    R.rect(x0 - 4, 64, x1 + 4, 68, K); R.rect(x0 - 3, 64, x1 + 3, 66, H('#f4f2ec')); R.rect(x0 + 14, 112, x1 - 14, 114, H('#3a3a40'));
    R.rect(254, 48, 268, 63, K); R.rect(255, 49, 267, 63, H('#b8902a')); R.disco(261, 54, 4, K); R.disco(261, 54, 3, H('#f0e8d4')); R.linea(261, 54, 261, 51, K); R.linea(261, 54, 263, 55, K);
    candelero(236, 63, 8); candelero(286, 63, 8); }
  // el suelo de tablas y la alfombra turca
  madera(0, 126, 319, 179, RAM('#2a160c', '#3e2214', '#56321c', '#6e4426'), 45, 6);
  for (let y = 152; y < 180; y++) for (let x = 20; x < 300; x++) { const b = Math.min(x - 20, 299 - x, y - 152) < 4, m = ((Math.abs((x - 160) % 24 - 12) + Math.abs((y - 166) % 14 - 7)) < 6);
    R.pset(x, y, b ? ((x + y) % 3 ? H('#c8a040') : H('#3a1e2a')) : m ? (Math.abs((x - 160) % 24 - 12) + Math.abs((y - 166) % 14 - 7) < 3 ? H('#e0c070') : H('#2a3a6a')) : rampa(RAM('#4a1018', '#6a1a22', '#8a2a2e'), 1.6 + (hh(x >> 1, y, 46) - 0.5) * 0.6, x, y)); }
};
// la MESA de bayeta verde (delante de los sabios: se les ven cabeza y hombros)
const b4Mesa = (t) => {
  for (let y = 142; y < 152; y++) for (let x = 46; x < 266; x++) R.pset(x, y, y === 142 ? H('#5a8a5a') : rampa(RAM('#163a22', '#1e4a2c', '#2a5e38', '#3a7248'), 2.2 - (y - 142) * 0.12 + (hh(x >> 2, y, 47) - 0.5) * 0.4, x, y));
  R.rect(46, 152, 265, 157, K); madera(47, 152, 264, 156, RAM('#2a120a', '#4a2214', '#6a3420', '#8a4a2c'), 48, 5);
  for (const x of [54, 252]) { R.rect(x, 157, x + 6, 178, K); for (let y = 158; y < 178; y++) R.rect(x + 1, y, x + 5, y, rampa(RAM('#2a120a', '#4a2214', '#6a3420', '#8a4a2c'), 2 + Math.sin(y * 0.8) * 0.8, x, y)); }
  // en la mesa: el atril con el códice abierto, papeles, el tintero, unos anteojos y dos velas
  R.rect(124, 136, 176, 143, K); R.rect(125, 137, 175, 142, H('#5a3018'));
  T.d_codice(R, 150, 140, { abierto: 1, escala: 2, t });
  for (const [x, y, r] of [[78, 146, -1], [208, 147, 1]]) { R.poligono([[x - 9, y - 2], [x + 9, y - 3 + r], [x + 10, y + 2], [x - 8, y + 3]], H('#f0e8d4')); R.linea(x - 6, y, x + 5, y - 1, H('#9a9488')); }
  R.disco(226, 145, 3, K); R.disco(226, 145, 2, H('#1a1a22')); R.linea(226, 143, 232, 136, H('#f0ece0'));
  R.disco(94, 148, 2, H('#c8c0a0')); R.disco(100, 148, 2, H('#c8c0a0')); R.pset(97, 147, H('#c8a040'));
  candelero(62, 146, 9); candelero(244, 146, 9); llamita(62, 130, t, 1); llamita(244, 130, t, 2); R.halo(62, 128, 10, [H('#7a3a2a'), H('#a85a3a')], 0.3); R.halo(244, 128, 10, [H('#7a3a2a'), H('#a85a3a')], 0.3);
};
const b4 = (t) => {
  capa('b4', b4F);
  lluviaEn([14, 18, 56, 98], t, 22, 4);
  fuego(261, 124, 22, t);
  // el péndulo del reloj
  { const a = Math.sin(t * 3.4) * 0.35; R.linea(84, 62, ri(84 + Math.sin(a) * 18), ri(62 + Math.cos(a) * 18), H('#c8a040')); R.disco(ri(84 + Math.sin(a) * 20), ri(62 + Math.cos(a) * 20), 3, H('#e0b848')); }
  llamita(236, 47, t, 3); llamita(286, 47, t, 4);
  // los sabios detrás de la mesa: se inclinan a mirar, no lo leen («?») y uno se encoge de hombros y se aparta
  const mira = tramo(t, @V(14.3), @V(14.8)), q = (a) => t > a;
  const sab = [[SABIO, 74, 1, @V(15.15), 0], [SABIO2, 96, 1, @V(15.55), 1], [SABIO, 190, -1, @V(15.95), 2], [SABIO2, 214, -1, @V(16.35), 3]];
  for (const [def, x0, d, a, k] of sab) { const x = ri(x0 + d * mira * 3), vuelve = k === 3 && t > @V(16.75);
    R.actor(def, x, 146, t, { dir: vuelve ? 1 : d, tocado: '', pal: k % 2 ? { C: H('#3a3a5a'), c: H('#2a2a46') } : { C: H('#5a3a2a'), c: H('#3e281c') }, sorpresa: q(a) && t < a + 0.6, brazos: k === 1 && t > @V(16.3) && t < @V(17.2), dedo: k === 2 && t > @V(16.9) && parp(t, 6), habla: k === 0 && t > @V(16.4) && parp(t, 12) });
    if (q(a)) icono('?', x + 4, 102 - (k % 2) * 6, t, a, H('#f4f0e4'), 2); }
  b4Mesa(t);
  // BRUCE, a la derecha de la mesa, señala el códice muy orgulloso y se le borra la sonrisa
  const triste = t > @V(16.6);
  R.actor(EN.bruceEN, 268, 172, t, { dir: -1, tocado: '', dedo: t < @V(15.4), sonrisa: !triste, triste, habla: t < @V(15.0) && parp(t, 13) });
};

// ═══ P5 · LA BALDA (decorado qumran·oxford·estante): el códice en la estantería coge polvo mientras pasan las estaciones
// por la ventana; Atom espera sentado a su lado, mira el reloj y se queda cubierto de polvo ═══
const b5 = (t) => {
  const u = tramo(t, @V(17.6), @V(24.5)), est = (0.6 + u * 2.25) % 1, polvo = lerp(0.12, 1, u);
  T.qumran(R, t, { encuadre: 'oxford', camara: 'estante', polvo, estacion: est });
  // Atom llega por la balda, se sienta a esperar, saca su reloj y acaba gris de polvo
  const ll = ease(tramo(t, @V(17.7), @V(18.9))), ax = ri(lerp(344, 244, ll)), espera = t > @V(22.4);
  AT.atom(R, ax, 128, t, { s: 2, dir: -1, pose: ll < 1 ? 'camina' : espera ? 'piensa' : 'quieto', cara: t > @V(23.4) ? 'triste' : ll < 1 ? 'sonrisa' : 'normal' });
  if (espera) icono('reloj', ax - 7, 64, t, @V(22.45), H('#f4f0e4'), 3);
  for (let k = 0; k < 24; k++) { if (hh(k, 1, 51) > u * 1.1) continue; const px = ax - 12 + ri(hh(k, 2, 51) * 24), py = 92 + ri(hh(k, 3, 51) * 6); R.pset(px, py, H('#a8a49c')); }
  T.qumranDelante(R, t, { encuadre: 'oxford', camara: 'estante', polvo, estacion: est });
};

// ═══ P6 · KINNAIRD, ESCOCIA (fondo local): Bruce, ya viejo, cuenta sus viajes junto al fuego (globo con el Nilo y un
// cocodrilo); los invitados del sofá no se lo creen ═══
const VER = RAM('#2a3a2a', '#3a4e38', '#4e6448', '#647a5a', '#7a9068');
const b6F = () => {
  for (let y = 0; y < 106; y++) for (let x = 0; x < 320; x++) { const q = x > 262 && y < 54, raya = !q && (x % 12 === 0 || x % 12 === 6) ? -0.4 : !q && x % 12 === 3 && y % 6 < 3 ? 0.3 : 0;
    R.pset(x, y, rampa(VER, 2.4 + raya + Math.max(0, 1 - Math.hypot(x - 76, y - 100) / 110) * 1.2 - y / 220 + (hh(x >> 3, y >> 2, 61) - 0.5) * 0.3, x, y)); }
  R.rect(0, 20, 319, 22, H('#5a3a1e')); R.rect(0, 20, 319, 20, H('#a8743c'));
  madera(0, 106, 319, 126, RAM('#2a160c', '#3e2214', '#56321c', '#704426'), 62, 20); R.rect(0, 104, 319, 106, H('#1e0e08'));
  // las lanzas cruzadas y el escudo redondo de Abisinia (recuerdos del viaje)
  R.linea(4, 92, 32, 28, K); R.linea(5, 92, 33, 28, H('#8a5a30')); R.linea(32, 92, 4, 28, K); R.linea(31, 92, 3, 28, H('#8a5a30'));
  for (const [x, y, d] of [[33, 27, 1], [3, 27, -1]]) { R.poligono([[x, y - 6], [x + 2 * d, y + 1], [x - 2 * d, y + 1]], H('#c8c8d0')); }
  R.disco(18, 60, 12, K); for (let j = -11; j <= 11; j++) for (let i = -11; i <= 11; i++) if (i * i + j * j <= 121) R.pset(18 + i, 60 + j, rampa(RAM('#3a200e', '#5a3418', '#7a4a24', '#9a6434'), 2.4 - (i + j) / 10 + ((i * i + j * j) % 23 < 2 ? -0.7 : 0), 18 + i, 60 + j));
  R.disco(18, 60, 3, H('#c8a040')); R.pset(17, 59, H('#f0d880'));
  // la chimenea de piedra con su repisa: reloj, candeleros, la cruz etíope de latón y un cuerno; encima, el cuadro de
  // la cascada del Nilo Azul
  for (let y = 62; y < 142; y++) for (let x = 40; x < 114; x++) { if (x > 54 && x < 100 && y > 92) continue; const j = (y - 62) % 7 === 0 || (x + (Math.floor((y - 62) / 7) % 2) * 6) % 12 === 0; R.pset(x, y, rampa(RAM('#5a5650', '#76726a', '#949088', '#b2aea4', '#ccc8be'), 2.6 - (j ? 1 : 0) + (hh(x, y, 62) - 0.5) * 0.6, x, y)); }
  R.rect(55, 93, 99, 142, H('#140c08')); for (let y = 94; y < 142; y++) for (let x = 56; x < 99; x++) if ((x * 3 + y) % 7 === 0) R.pset(x, y, H('#2a1810'));
  R.rect(34, 58, 120, 62, K); R.rect(35, 58, 119, 60, H('#a8a49a')); R.rect(62, 128, 92, 131, H('#2a2a30'));
  R.rect(70, 44, 84, 57, K); R.rect(71, 45, 83, 57, H('#5a3418')); R.disco(77, 50, 4, K); R.disco(77, 50, 3, H('#f0e8d4')); R.linea(77, 50, 77, 48, K);
  candelero(46, 57, 7); candelero(108, 57, 7);
  for (const [i, j] of [[0, 0], [0, -1], [0, -2], [0, -3], [0, -4], [-1, -3], [1, -3], [-2, -3], [2, -3], [-1, -5], [1, -5], [0, -6]]) R.pset(96 + i, 56 + j, H('#d8a840'));
  R.linea(52, 56, 60, 52, H('#e8dcc0')); R.linea(52, 57, 60, 53, H('#c8b898'));
  paisaje(50, 26, 104, 40, { cielo: RAM('#6a8ab0', '#8aa8c8', '#b8d0e0', '#e8f0f0'), monte: RAM('#2a4a2a', '#3a6a3a', '#5a8a4a'), suelo: RAM('#4a7aa0', '#8ab8d8', '#e8f4f8') }, 7);
  for (let k = 0; k < 4; k++) R.rect(70 + k * 4, 32, 71 + k * 4, 40, H('#f0f8ff'));
  // la ventana con cortinas de tartán: fuera, los montes de Escocia con brezo y lluvia
  R.rect(212, 24, 262, 102, K);
  for (let y = 25; y < 102; y++) for (let x = 213; x < 262; x++) { const m = 58 + Math.sin(x * 0.12) * 6 + Math.sin(x * 0.05) * 4, m2 = 74 + Math.sin(x * 0.09 + 2) * 5;
    R.pset(x, y, y < m ? rampa(RAM('#6a7482', '#828c98', '#9aa2ac', '#b2b8be'), 3 - (y - 25) / 18, x, y) : y < m2 ? rampa(RAM('#3a3446', '#4e4458', '#6a5a6e'), 1.6 + (hh(x >> 1, y >> 1, 63) - 0.5) * 1.2, x, y) : rampa(RAM('#3a4a2a', '#4e5e34', '#5e7040', '#7a5a7a'), 1.6 + (hh(x, y >> 1, 64) - 0.5) * 1.6, x, y)); }
  for (const [x, y] of [[226, 88], [240, 92], [250, 86]]) { R.rect(x, y, x + 3, y + 1, H('#e8e8e0')); R.pset(x + 4, y, H('#2a2a2a')); R.pset(x, y + 2, H('#2a2a2a')); R.pset(x + 3, y + 2, H('#2a2a2a')); }
  R.rect(236, 25, 237, 101, H('#e8e0d0')); R.rect(213, 62, 261, 63, H('#e8e0d0')); R.rect(208, 102, 266, 105, H('#c8c0b0'));
  for (const [x0, x1] of [[200, 214], [260, 274]]) for (let y = 18; y < 120; y++) for (let x = x0; x <= x1; x++) { const a = Math.floor((x - x0 + ri(Math.sin(y * 0.1))) / 3) % 3, b = Math.floor(y / 3) % 3, c = a === 0 && b === 0 ? H('#e8d070') : a === 0 || b === 0 ? H('#8a1e22') : H('#1e3a2a'); R.pset(x, y, (x - x0) % 4 === 0 ? mez(c, K, 0.4) : c); }
  R.rect(196, 14, 278, 17, H('#5a3a1e'));
  // la librería baja con un globo terráqueo
  { const x0 = 282, y0 = 60; R.rect(x0, y0, 319, 126, K); madera(x0 + 1, y0 + 1, 319, 125, RAM('#2a120a', '#4a2214', '#6a3420', '#8a4a2c'), 65, 8);
    for (const y of [76, 98, 120]) { R.rect(x0 + 1, y, 319, y + 1, H('#1e0e08')); for (let x = x0 + 3; x < 318; x += 4) { const hgt = 12 + ri(hh(x, y, 66) * 6), c = [H('#6a1e22'), H('#2a4a3a'), H('#5a4a2a'), H('#2a3a5a')][x % 4]; R.rect(x, y - hgt, x + 2, y - 1, c); R.pset(x + 1, y - hgt + 3, H('#c8a040')); } } }
  // el suelo y la alfombra; el sofá de terciopelo rojo para los invitados
  madera(0, 126, 319, 179, RAM('#2a160c', '#3e2214', '#56321c', '#6e4426'), 67, 6);
  for (let y = 142; y < 178; y++) for (let x = 14; x < 306; x++) { const b = Math.min(x - 14, 305 - x, y - 142, 177 - y) < 3; R.pset(x, y, b ? H('#c8a040') : rampa(RAM('#1e2a4a', '#2a3a62', '#3a4e7a', '#8a2a2e'), 1.6 + (((x >> 3) + (y >> 3)) % 2 ? 0.6 : 0) + ((x % 16 === 8 && y % 12 === 6) ? 1.6 : 0) + (hh(x >> 1, y, 68) - 0.5) * 0.4, x, y)); }
  { const x0 = 198, x1 = 300; for (let y = 116; y < 160; y++) for (let x = x0; x <= x1; x++) { const resp = y < 138, brazo = x < x0 + 8 || x > x1 - 8; if (resp && brazo && y < 128) continue;
      R.pset(x, y, rampa(RAM('#3a0a10', '#5a1018', '#7a1a22', '#9a2a2e'), 2.2 + (resp ? 0.3 : y < 146 ? 0.8 : -0.4) + Math.sin(x * 0.3) * 0.2 - (brazo ? 0.3 : 0) + ((x % 12 === 6 && y % 9 === 4) ? -1 : 0), x, y)); }
    for (const x of [x0 + 4, x1 - 4]) { R.rect(x - 1, 160, x + 1, 166, H('#2a160c')); } R.rect(x0, 158, x1, 159, H('#2a0a0e')); }
  // la mesita del té: tetera de plata, tazas y pastas
  { const x0 = 150, x1 = 190; R.rect(x0, 150, x1, 153, K); R.rect(x0 + 1, 150, x1 - 1, 151, H('#8a5a32')); for (const x of [x0 + 3, x1 - 3]) R.rect(x, 154, x + 1, 168, H('#3a2214'));
    R.disco(164, 144, 5, K); R.disco(164, 144, 4, H('#c0c4cc')); R.disco(163, 143, 2, H('#eef0f4')); R.linea(168, 143, 172, 140, H('#a0a4ac')); R.rect(162, 138, 166, 139, H('#a0a4ac'));
    R.rect(176, 146, 180, 149, H('#f4f0e8')); R.rect(176, 149, 181, 149, H('#c8c0b0')); R.disco(156, 149, 2, H('#c8904a')); R.disco(186, 149, 2, H('#c8904a')); }
};
const b6 = (t) => {
  capa('b6', b6F);
  fuego(77, 140, 34, t); llamita(46, 41, t, 1); llamita(108, 41, t, 2);
  lluviaEn([213, 25, 261, 101], t, 16, 6, H('#c4ccd8'));
  // el vapor de la tetera y el perro lobero junto al fuego, que levanta la cabeza
  for (let k = 0; k < 5; k++) { const u = (t * 0.6 + k / 5) % 1; R.pset(ri(172 + u * 4 + Math.sin(t * 3 + k) * 1.5), ri(138 - u * 14), mez(H('#e8e8e8'), VER[2], u)); }
  perroT(118, 160, t, 1, tramo(t, @V(28.9), @V(29.3)));
  // los invitados del sofá: escuchan, ponen cara de duda y no se lo creen (ella se ríe tras el abanico, él niega)
  const nos = t > @V(28.95);
  sentado(SABIO, 222, 146, t, { dir: -1, ropa: H('#3a3a5a'), tocado: '', sorpresa: t > @V(26.9) && t < @V(28.0), sostiene: !nos ? [218, 140] : undefined, enfado: nos, dedo: nos && parp(t, 5) });
  if (!nos) { R.rect(215, 138, 219, 141, H('#f4f0e8')); R.rect(219, 139, 220, 140, H('#f4f0e8')); } else icono('X', 226, 102, t, @V(29.0), H('#e85a4a'), 2);
  sentado(DAMA, 252, 146, t, { dir: -1, ropa: H('#6a4a7a'), sonrisa: nos, habla: nos && parp(t, 16), sostiene: [246, 136] });
  { const fx = 246, fy = 135, ab = nos ? ri(Math.sin(t * 14) * 1) : 0; for (let i = 0; i < 5; i++) R.linea(fx, fy + 2, fx - 4 + i * 2, fy - 4 + ab, i % 2 ? H('#f0e0f0') : H('#c8a0c8')); }
  if (t > @V(27.8)) icono('?', 256, 100, t, @V(27.8), H('#f4f0e4'), 2);
  // BRUCE, viejo y sin sombrero, cuenta sus viajes con las manos; el globo del Nilo, con el cocodrilo y los montes
  const habla = t < @V(29.0);
  R.actor(EN.bruceEN, 128, 160, t, { dir: 1, tocado: '', pal: VIEJO, habla: habla && parp(t, 13), dedo: habla && Math.floor(t * 1.4) % 2 === 0, brazos: (habla && Math.floor(t * 1.4) % 2 === 1) || (t > @V(29.4)), sonrisa: habla, triste: !habla });
  const g = t < @V(29.0) ? globo(110, 34, 196, 88, tramo(t, @V(25.9), @V(26.4)), [[134, 98, 3], [136, 106, 2]]) : null;
  if (g) { R.recorte(g); const [x0, y0, x1, y1] = g; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) R.pset(x, y, y < y0 + 18 ? rampa(RAM('#e8b070', '#f0c890', '#f8e0b0'), 2 - (y - y0) / 9, x, y) : y < y0 + 28 ? rampa(RAM('#5a7a3a', '#7a9a4a', '#9aba5a'), 1.6 + (hh(x >> 1, y, 69) - 0.5), x, y) : rampa(RAM('#2a5a8a', '#3a7aaa', '#6aa0c8'), 1.4 + Math.sin(x * 0.4 + t * 3 + y) * 0.5, x, y));
    for (const [mx, w, hgt] of [[x0 + 12, 12, 10], [x0 + 34, 16, 14], [x1 - 12, 12, 9]]) { R.poligono([[mx - w, y0 + 19], [mx - w + 3, y0 + 19 - hgt], [mx + w - 3, y0 + 19 - hgt], [mx + w, y0 + 19]], H('#7a5a3a')); R.rect(mx - w + 3, y0 + 19 - hgt, mx + w - 3, y0 + 20 - hgt, H('#5a8a3a')); }
    R.disco(x1 - 10, y0 + 6, 3, H('#fff0b0')); R.cocodrilo(ri(x0 + 20 + Math.sin(t * 0.8) * 6), y1 - 7, t, { dir: 1 });
    for (let k = 0; k < 3; k++) { const px = x0 + 6 + k * 9, py = y0 + 24; R.linea(px, py, px, py - 6, H('#5a3a1a')); R.linea(px, py - 6, px - 3, py - 4, H('#3a7a2a')); R.linea(px, py - 6, px + 3, py - 4, H('#3a7a2a')); }
    R.recorte(null); }
};

// ═══ P7 · OXFORD, 1821 (fondo local): la plaza de la Radcliffe Camera de mañana; suenan las campanas y el profesor
// Laurence cruza con sus libros hacia la puerta de la biblioteca, que se abre ═══
const CI7 = RAM('#6a8ab8', '#86a2c8', '#a4bad4', '#c4d0dc', '#e2dcd4', '#f0e0c8');
const PIE = RAM('#7a6a4a', '#9a8862', '#b8a67c', '#d0c094', '#e6d8b0');
const b7F = () => {
  cieloT(0, 112, CI7, [40, 90, 90, 0.8]);
  // las torres gemelas góticas de All Souls a la izquierda y su muro con ventanales
  for (const x0 of [12, 44]) { for (let y = 34; y < 112; y++) for (let x = x0; x < x0 + 20; x++) R.pset(x, y, rampa(PIE, 2.6 - (x - x0) / 14 + ((y - 34) % 8 === 0 ? -0.8 : 0) + (hh(x, y, 71) - 0.5) * 0.5, x, y));
    R.rect(x0, 34, x0 + 19, 34, K); for (let i = 0; i < 4; i++) { const px = x0 + 1 + i * 6; R.poligono([[px, 34], [px + 1, 23], [px + 2, 34]], PIE[1]); R.pset(px + 1, 22, PIE[3]); }
    for (const y of [46, 70]) { R.rect(x0 + 6, y, x0 + 13, y + 14, K); R.rect(x0 + 7, y + 2, x0 + 12, y + 14, H('#2a3444')); R.disco(x0 + 9, y + 3, 3, H('#2a3444')); R.rect(x0 + 9, y + 1, x0 + 10, y + 14, PIE[2]); } }
  for (let y = 74; y < 146; y++) for (let x = 0; x < 100; x++) R.pset(x, y, rampa(PIE, 2.2 - ((y - 74) % 7 === 0 ? 0.8 : 0) - ((x + (Math.floor((y - 74) / 7) % 2) * 5) % 10 === 0 ? 0.6 : 0) + (hh(x >> 1, y, 72) - 0.5) * 0.5, x, y));
  for (let x = 0; x < 100; x += 4) { R.rect(x, 70, x + 2, 74, PIE[2]); R.pset(x + 1, 69, PIE[3]); } R.rect(0, 74, 99, 75, K);
  for (const x of [6, 30, 54, 78]) { R.rect(x, 90, x + 12, 126, K); R.rect(x + 1, 94, x + 11, 126, H('#283244')); R.disco(x + 6, 94, 5, H('#283244')); R.rect(x + 6, 89, x + 6, 126, PIE[2]); R.rect(x + 1, 108, x + 11, 108, PIE[2]); for (let j = 96; j < 126; j += 4) for (let i = x + 2; i < x + 11; i += 3) R.pset(i, j, H('#4a5a74')); }
  // detrás, los tejados y fachadas de los colegios en la bruma (para que no quede hueco entre los edificios)
  for (let y = 84; y < 146; y++) for (let x = 96; x < 226; x++) { const f = Math.floor((x - 96) / 18), top = 84 + ri(hh(f, 1, 70) * 12); if (y < top) continue;
    R.pset(x, y, rampa(RAM('#8a8a8c', '#a09c96', '#b6b0a4', '#c8c0b0'), 2.4 + (hh(f, 2, 70) - 0.5) - ((y - top) % 10 > 4 && (x - 96) % 18 > 5 && (x - 96) % 18 < 12 ? 1.4 : 0) - (y - 84) / 160, x, y)); }
  // LA RADCLIFFE CAMERA: basamento almohadillado con arcos, tambor con columnas pareadas, balaustrada y cúpula de plomo
  const cx = 160;
  for (let y = 108; y < 146; y++) for (let x = cx - 52; x <= cx + 52; x++) { const u = (x - cx) / 52, j = (y - 108) % 6 === 0; R.pset(x, y, rampa(PIE, 2.9 - Math.abs(u + 0.3) * 1.4 - (j ? 1 : 0) + (hh(x >> 2, y, 73) - 0.5) * 0.4, x, y)); }
  for (const dx of [-40, -20, 0, 20, 40]) { R.rect(cx + dx - 6, 116, cx + dx + 6, 146, K); R.rect(cx + dx - 5, 120, cx + dx + 5, 146, H('#2a2620')); R.disco(cx + dx, 120, 5, H('#2a2620')); R.rect(cx + dx - 5, 120, cx + dx + 5, 120, H('#2a2620')); }
  R.rect(cx - 54, 106, cx + 54, 108, K); R.rect(cx - 53, 106, cx + 53, 107, PIE[4]);
  for (let y = 74; y < 106; y++) for (let x = cx - 44; x <= cx + 44; x++) { const u = (x - cx) / 44; R.pset(x, y, rampa(PIE, 3 - Math.abs(u + 0.3) * 1.6 + (hh(x >> 1, y >> 1, 74) - 0.5) * 0.4, x, y)); }
  for (let k = -4; k <= 4; k++) { const x = ri(cx + Math.sin(k / 4.6 * 1.3) * 42); for (const d of [-2, 2]) { R.rect(x + d - 1, 76, x + d, 104, PIE[k < 0 ? 4 : 2]); R.pset(x + d - 1, 76, PIE[4]); } if (k > -4 && k < 4) { const wx = ri(cx + Math.sin((k - 0.5) / 4.6 * 1.3) * 42); R.rect(wx - 2, 84, wx + 1, 96, H('#2a3040')); R.rect(wx - 3, 82, wx + 2, 83, PIE[1]); } }
  R.rect(cx - 47, 72, cx + 47, 74, K); R.rect(cx - 46, 72, cx + 46, 73, PIE[4]); for (let x = cx - 46; x < cx + 46; x += 3) R.rect(x, 68, x, 71, PIE[2]); R.rect(cx - 46, 67, cx + 46, 67, PIE[3]);
  for (const dx of [-40, -14, 14, 40]) { R.disco(cx + dx, 64, 2, PIE[3]); R.rect(cx + dx, 61, cx + dx, 62, PIE[2]); }
  for (let y = 40; y < 67; y++) { const w = ri(Math.sqrt(Math.max(0, 1 - ((67 - y) / 27) ** 2)) * 38); for (let x = cx - w; x <= cx + w; x++) { const u = (x - cx) / Math.max(1, w), rib = Math.abs(((Math.asin(cl(u, -1, 1)) / 0.39) % 1 + 1) % 1 - 0.5) > 0.44;
    R.pset(x, y, x === cx - w || x === cx + w ? K : rampa(RAM('#3a4252', '#525c6e', '#6e7a8c', '#8e9aac', '#b8c2ce'), 3 - (u + 0.35) * 1.3 - (y - 40) / 40 - (rib ? 0.9 : 0), x, y)); } }
  R.rect(cx - 5, 30, cx + 5, 40, K); R.rect(cx - 4, 31, cx + 4, 40, PIE[3]); for (let x = cx - 3; x <= cx + 3; x += 2) R.rect(x, 32, x, 39, PIE[1]); R.disco(cx, 28, 4, H('#525c6e')); R.disco(cx - 1, 27, 2, H('#8e9aac')); R.rect(cx, 20, cx, 24, K); R.disco(cx, 21, 1, H('#c8a040'));
  // a la derecha, las Escuelas viejas: muro almenado, ventanas góticas, el campanario y la PUERTA de la biblioteca
  for (let y = 58; y < 146; y++) for (let x = 222; x < 320; x++) R.pset(x, y, rampa(PIE, 2.3 - ((y - 58) % 7 === 0 ? 0.8 : 0) - ((x + (Math.floor((y - 58) / 7) % 2) * 6) % 12 === 0 ? 0.6 : 0) - (x - 222) / 260 + (hh(x >> 1, y, 75) - 0.5) * 0.5, x, y));
  for (let x = 222; x < 320; x += 6) { R.rect(x, 52, x + 3, 58, K); R.rect(x + 1, 53, x + 2, 58, PIE[3]); } R.rect(222, 58, 319, 59, K);
  for (const x of [292, 308]) { R.rect(x - 5, 70, x + 5, 96, K); R.rect(x - 4, 74, x + 4, 96, H('#283244')); R.disco(x, 74, 4, H('#283244')); R.rect(x, 70, x, 96, PIE[2]); }
  R.rect(232, 62, 254, 86, K); R.rect(233, 66, 253, 86, H('#1e1a16')); R.disco(243, 66, 10, H('#1e1a16')); R.disco(243, 66, 10, K); R.disco(243, 66, 9, H('#1e1a16')); R.rect(232, 66, 254, 66, H('#1e1a16')); R.rect(230, 86, 256, 88, PIE[3]);
  R.rect(264, 100, 294, 150, K); for (let y = 101; y < 150; y++) for (let x = 265; x < 294; x++) R.pset(x, y, rampa(PIE, 3.2 - (y - 101) / 90 + (x < 268 || x > 290 ? -0.6 : 0), x, y)); R.disco(279, 108, 10, K); R.rect(269, 108, 289, 150, K);
  R.rect(270, 109, 288, 150, H('#120e0a')); R.disco(279, 109, 9, H('#120e0a'));
  for (let k = 0; k < 3; k++) { R.rect(260 - k * 3, 148 + k * 2, 298 + k * 3, 149 + k * 2, PIE[1 + (k % 2)]); }
  // la hierba en torno a la Camera tras su verja y los adoquines de la plaza
  for (let y = 140; y < 150; y++) for (let x = 96; x < 226; x++) R.pset(x, y, rampa(RAM('#2a4a22', '#3a6a2a', '#5a8a3a', '#7aaa4a'), 2 + (hh(x, y, 76) - 0.5) * 1.6, x, y));
  for (let x = 96; x < 226; x += 3) { R.rect(x, 138, x, 148, K); R.pset(x, 137, H('#c8a040')); } R.rect(96, 141, 225, 141, K); R.rect(96, 147, 225, 147, K);
  for (let y = 150; y < 180; y++) { const p = (y - 150) / 30, ch = 3 + ri(p * 3); for (let x = 0; x < 320; x++) { const f = Math.floor((y - 150) / ch), bx = (x + (f % 2) * 3) % (5 + ri(p * 2)), j = (y - 150) % ch === 0 || bx === 0;
    R.pset(x, y, rampa(RAM('#4a4038', '#5e544a', '#766a5c', '#8e8270', '#a89a84'), 2.6 - (j ? 1.3 : 0) + (hh(Math.floor(x / 5), f, 77) - 0.5) * 0.9 + p * 0.4, x, y)); } }
  for (let y = 150; y < 160; y++) for (let x = 0; x < 320; x++) if ((160 - y) / 11 > di(x, y) + 0.2) R.pset(x, y, mez(R.pget(x, y), K, 0.2));
};
const b7 = (t) => {
  capa('b7', b7F);
  nubes(t, [0, 16, 272, 56], [H('#fff4ec'), H('#e8d8d0'), H('#b8b0b8')], [[30, 26, 52, 2.6], [200, 34, 40, 1.8]]);
  nubes(t, [0, 40, 319, 70], [H('#fff0e4'), H('#e0d0c8'), H('#b0a8b0')], [[110, 52, 64, 3.8]]);
  // la campana del campanario, que se mece desde «1821», y las palomas que se espantan
  const toca = tramo(t, @V(31.8), @V(35.0)), a = toca > 0 && toca < 1 ? Math.sin(t * 7) * 0.6 * (1 - toca) : 0;
  { const px = 243, py = 62; R.linea(px, py, ri(px + Math.sin(a) * 12), ri(py + Math.cos(a) * 12), H('#3a3a40')); const bx = ri(px + Math.sin(a) * 14), by = ri(py + Math.cos(a) * 14); R.poligono([[bx - 7, by + 4], [bx - 4, by - 7], [bx + 4, by - 7], [bx + 7, by + 4]], K); R.poligono([[bx - 6, by + 3], [bx - 3, by - 6], [bx + 3, by - 6], [bx + 6, by + 3]], H('#b8902a')); R.linea(bx - 3, by - 5, bx - 5, by + 2, H('#e8c860')); R.disco(bx + ri(a * 4), by + 5, 1, H('#5a4a2a')); }
  for (let k = 0; k < 6; k++) { const vu = tramo(t, @V(31.9) + k * 0.08, @V(33.6) + k * 0.08), x0 = 110 + k * 19, y0 = 156 + (k % 2) * 3;
    if (vu <= 0) { const pk = Math.sin(t * 5 + k) > 0.6 ? 1 : 0; R.rect(x0 - 2, y0 - 2 + pk, x0 + 1, y0, H('#8a8a96')); R.pset(x0 + 2, y0 - 2 + pk, H('#5a5a66')); R.pset(x0 - 1, y0 + 1, H('#c86a3a')); }
    else pajaro(ri(x0 + vu * (60 + k * 20) * (k % 2 ? 1 : -1)), ri(y0 - vu * 120), t, H('#6a6a76'), k); }
  // estudiantes con toga que cruzan al fondo
  for (let k = 0; k < 3; k++) { const x = ri(((t * (10 + k * 3) + k * 110) % 340) - 10); figurita(x, 146, t, H('#1e1e26'), true, k); R.rect(x - 2, 136, x + 2, 136, K); }
  // el PROFESOR LAURENCE cruza la plaza con sus libros y entra por la puerta, que se abre
  const u = tramo(t, @V(29.9), @V(34.6)), x = ri(lerp(-16, 272, u)), entra = tramo(t, @V(34.5), @V(35.1));
  const ab = ease(tramo(t, @V(34.0), @V(34.5)));
  if (ab > 0) { const w = ri(ab * 9); R.rect(270, 112, 270 + w, 150, H('#e8c070')); R.rect(288 - w, 112, 288, 150, H('#e8c070')); R.halo(279, 140, 14 * ab, [H('#a8803a'), H('#e8c070')], 0.4 * ab); }
  if (entra < 1) { if (entra > 0) R.recorte([270, 100, 288, 179]); const r = R.actor(EN.laurenceEN, x, ri(160 - entra * 10), t, { dir: 1, anda: u > 0 && u < 1 || entra > 0, sostiene: true, sorpresa: t > @V(31.9) && t < @V(32.6), sonrisa: t > @V(32.6) });
    if (r.mano) { libroN(r.mano[0], r.mano[1] + 1, H('#2a3a5a')); } R.recorte(null); }
  // el carro de mano que pasa por delante
  { const cu = tramo(t, @V(30.0), @V(33.6)), cx = ri(lerp(-70, 340, cu)); if (cu > 0 && cu < 1) { R.actor(EN.aldeanoEN, cx + 44, 182, t, { dir: 1, anda: true, pal: { A: H('#5a4a3a'), C: H('#5a4a3a') } }); R.rect(cx, 160, cx + 40, 170, K); madera(cx + 1, 161, cx + 39, 169, RAM('#3a2214', '#5a3a22', '#7a5232', '#9a6a42'), 78, 3); R.linea(cx + 40, 166, cx + 50, 170, K);
    for (let k = 0; k < 5; k++) { R.rect(cx + 4 + k * 7, 153 - (k % 2) * 2, cx + 9 + k * 7, 160, k % 2 ? H('#6a8a3a') : H('#c87a2a')); } R.disco(cx + 20, 172, 7, K); R.disco(cx + 20, 172, 6, H('#6a4428')); for (let k = 0; k < 6; k++) { const ang = t * 8 + k; R.linea(cx + 20, 172, ri(cx + 20 + Math.cos(ang) * 5), ri(172 + Math.sin(ang) * 5), H('#3a2214')); } } }
};

// ═══ P8 · LA BIBLIOTECA DE OXFORD (decorado qumran·oxford·general): Laurence llega al escritorio, sopla el polvo del
// códice, se sienta, lo abre y empieza a traducir con paciencia ═══
const b8 = (t) => {
  const sopla = tramo(t, @V(35.9), @V(36.4)), polvo = 1 - sopla;
  const o = { encuadre: 'oxford', polvo, estacion: 0.15 };
  T.qumran(R, t, o);
  const ll = ease(tramo(t, @V(35.16), @V(35.95))), x = ri(lerp(46, 146, ll)), sentado_ = t > @V(36.35);
  // la nube de polvo que se lleva el soplido
  if (sopla > 0 && sopla < 1) for (let k = 0; k < 18; k++) { const v = sopla + hh(k, 1, 81) * 0.3, px = ri(194 + (hh(k, 2, 81) - 0.3) * 20 + v * 28), py = ri(120 - hh(k, 3, 81) * 8 - v * 10); R.disco(px, py, 1 + (k % 2), mez(H('#c8c0b0'), H('#8a8070'), hh(k, 4, 81))); }
  // el códice que abre (sobre el del decorado) y la hoja donde escribe
  const ab = tramo(t, @V(36.85), @V(37.15));
  if (ab > 0) { T.d_codice(R, 194, 130, { abierto: 0.85 + ab * 0.15, escala: 1, t }); R.poligono([[166, 127], [178, 126], [179, 129], [167, 130]], H('#f4eedc'));
    const n = ri(tramo(t, @V(37.4), @V(39.1)) * 8); for (let k = 0; k < n; k++) R.pset(168 + (k % 4) * 2 + (k > 3 ? 0 : 1), 127 + (k > 3 ? 2 : 1), H('#3a3040')); }
  if (sentado_) { const r = sentado(EN.laurenceEN, 144, 141, t, { dir: 1, ropa: H('#2a2430'), sostiene: [171 + ri(Math.sin(t * 9) * 2), 126], sonrisa: t > @V(37.6) });
    if (r.mano && ab > 0) { R.linea(r.mano[0], r.mano[1], r.mano[0] + 4, r.mano[1] - 7, H('#f4f0e8')); R.pset(r.mano[0] + 5, r.mano[1] - 8, H('#d8d0c0')); } }
  else R.actor(EN.laurenceEN, x, 150, t, { dir: 1, anda: ll > 0 && ll < 1, sorpresa: t > @V(35.95) && t < @V(36.35), habla: sopla > 0 && sopla < 1 });
  T.qumranDelante(R, t, o);
};

// ═══ P9 · LA IMPRENTA, 1821 (fondo local): el impresor baja la palanca de la prensa; Laurence coge el primer ejemplar
// de su traducción de la pila y lo levanta ═══
const b9F = () => {
  // muro de entramado de madera con yeso, vigas del techo y el suelo de tablas manchado de tinta
  enluc(0, 0, 319, 132, RAM('#6a5a46', '#86735a', '#a08c70', '#b8a486', '#ccba9c'), 91, (x, y) => Math.max(0, 1 - Math.hypot(x - 30, y - 60) / 160) * 1.2 - 0.4);
  for (const x of [56, 150, 196]) { R.rect(x, 0, x + 6, 132, K); madera(x + 1, 0, x + 5, 131, RAM('#2a160c', '#3e2214', '#56321c', '#6e4426'), 92 + x, 40); }
  R.rect(0, 0, 319, 8, K); madera(0, 0, 319, 7, RAM('#2a160c', '#3e2214', '#56321c', '#6e4426'), 93, 4);
  R.linea(62, 70, 150, 20, K); R.linea(62, 71, 150, 21, H('#56321c'));
  madera(0, 132, 319, 179, RAM('#2a1a10', '#3e2a1a', '#564026', '#6e5634'), 94, 7);
  for (let k = 0; k < 14; k++) { const x = ri(hh(k, 1, 95) * 300), y = 140 + ri(hh(k, 2, 95) * 36); R.disco(x, y, 1 + (k % 3), H('#1a1418')); }
  // la ventana con los tejados de Oxford y su luz
  R.rect(8, 22, 48, 92, K); for (let y = 23; y < 92; y++) for (let x = 9; x < 48; x++) R.pset(x, y, y > 70 - (x % 13 < 6 ? 8 : 0) ? rampa(RAM('#6a5a52', '#86706a', '#a08680'), 1.6 + (hh(x >> 1, y, 96) - 0.5), x, y) : rampa(CI7, 4 - (y - 23) / 14, x, y));
  R.rect(27, 23, 28, 91, H('#4a3424')); R.rect(9, 56, 47, 57, H('#4a3424')); R.rect(6, 92, 50, 95, H('#6e5634'));
  for (let y = 96; y < 170; y++) for (let x = 0; x < 140; x++) { const a = x - 12 - (y - 96) * 0.9; if (a > 0 && a < 44 && (a / 44) * 0.4 + 0.15 > di(x, y)) R.pset(x, y, mez(R.pget(x, y), H('#fff0c8'), 0.18)); }
  // los chibaletes con las cajas de tipos (casillas con tipos grises) a la derecha
  { const x0 = 206, y0 = 64; R.rect(x0, y0, x0 + 66, y0 + 46, K); madera(x0 + 1, y0 + 1, x0 + 65, y0 + 45, RAM('#3a2214', '#5a3a22', '#7a5232', '#9a6a42'), 97, 6);
    for (let r = 0; r < 3; r++) { const yy = y0 + 4 + r * 14; R.rect(x0 + 3, yy, x0 + 63, yy + 10, H('#2a160c')); for (let i = 0; i < 12; i++) for (let j = 0; j < 2; j++) { const cx = x0 + 4 + i * 5, cy = yy + 1 + j * 5; R.rect(cx, cy, cx + 3, cy + 3, H('#5a3a22')); if (hh(i, j + r * 3, 98) > 0.2) { R.pset(cx + 1, cy + 2, H('#8a8a94')); R.pset(cx + 2, cy + 1, H('#b8b8c4')); } } }
    for (const x of [x0 + 4, x0 + 60]) R.rect(x, y0 + 46, x + 3, 132, H('#3a2214')); }
  // la balda de papel con resmas y tarros de tinta
  { R.rect(278, 70, 319, 72, H('#3a2214')); R.rect(278, 100, 319, 102, H('#3a2214')); for (let k = 0; k < 4; k++) { R.rect(280 + k * 10, 82 - k % 2, 288 + k * 10, 99, K); R.rect(281 + k * 10, 83 - k % 2, 287 + k * 10, 99, H('#efe8d8')); for (let j = 85; j < 99; j += 2) R.rect(281 + k * 10, j, 287 + k * 10, j, H('#d8d0bc')); }
    for (let k = 0; k < 3; k++) { R.rect(284 + k * 11, 60, 290 + k * 11, 69, K); R.rect(285 + k * 11, 61, 289 + k * 11, 69, H('#1a1a22')); R.rect(285 + k * 11, 60, 289 + k * 11, 61, H('#c8a040')); } }
  // LA PRENSA DE MANO: dos montantes, el puente, el husillo, la platina, el carro con el tímpano y las patas
  const PR = RAM('#2a160c', '#3e2214', '#5a341c', '#7a4a28', '#9a6236');
  for (const x of [74, 130]) { R.rect(x, 30, x + 8, 150, K); for (let y = 31; y < 150; y++) for (let i = x + 1; i < x + 8; i++) R.pset(i, y, rampa(PR, 2.6 - (i - x) * 0.25 + Math.sin(y * 0.3 + i) * 0.2, i, y)); }
  R.rect(70, 30, 142, 42, K); madera(71, 31, 141, 41, PR, 99, 5); R.rect(70, 84, 142, 88, K); madera(71, 85, 141, 87, PR, 100, 3);
  for (let y = 42; y < 68; y++) { const ph = (y * 0.8) % 3; R.rect(102, y, 110, y, ph < 1 ? H('#8a8a94') : ph < 2 ? H('#5a5a64') : H('#c4c4cc')); R.pset(101, y, K); R.pset(111, y, K); }
  R.rect(84, 112, 160, 120, K); madera(85, 113, 159, 119, PR, 101, 3); R.rect(60, 120, 172, 124, K); R.rect(61, 121, 171, 123, H('#5a5a64'));
  R.rect(140, 106, 168, 113, K); R.rect(141, 107, 167, 112, H('#f4eedc')); for (let j = 108; j < 112; j += 2) R.linea(143, j, 165, j, H('#3a3040'));
  for (const x of [66, 164]) R.rect(x, 124, x + 4, 150, H('#2a160c'));
  // las balas de entintar y el tintero de la prensa
  for (const x of [176, 186]) { R.rect(x, 118, x + 1, 128, H('#5a341c')); R.disco(x, 116, 4, K); R.disco(x, 116, 3, H('#3a2a2a')); R.disco(x - 1, 115, 1, H('#6a5a5a')); }
  R.rect(172, 128, 192, 132, K); R.rect(173, 128, 191, 129, H('#1a1418'));
  // la mesa de delante (a la derecha) con la pila de libros nuevos y el códice etíope
  { R.rect(202, 140, 318, 146, K); madera(203, 141, 317, 145, RAM('#3a2214', '#5a3a22', '#7a5232', '#9a6a42'), 102, 3); for (const x of [208, 308]) R.rect(x, 146, x + 4, 176, H('#3a2214'));
    for (let k = 0; k < 6; k++) { const y = 139 - k * 4; R.rect(214, y - 3, 238, y, K); R.rect(215, y - 3, 237, y - 1, k % 2 ? H('#6a1a22') : H('#7a2028')); R.rect(237, y - 3, 237, y - 1, H('#f0e8d4')); R.pset(219, y - 2, H('#e0b848')); R.pset(232, y - 2, H('#e0b848')); } }
  T.d_codice(R, 288, 140, { escala: 1, t: 0 });
  for (let k = 0; k < 4; k++) { R.poligono([[248 + k, 138 - k], [266 + k, 137 - k], [267 + k, 139 - k], [249 + k, 140 - k]], H('#f4eedc')); }
};
const b9 = (t) => {
  capa('b9', b9F);
  // los pliegos tendidos a secar, que se mecen en las cuerdas
  for (const [y, x0, x1] of [[28, 66, 196], [40, 160, 270]]) { R.linea(x0, y, x1, y + 2, H('#3a2a1e')); for (let x = x0 + 6; x < x1 - 8; x += 15) { const s = ri(Math.sin(t * 2 + x * 0.3) * 1.2), yy = y + ri((x - x0) / (x1 - x0) * 2);
    R.rect(x + s, yy, x + 10 + s, yy + 13, K); R.rect(x + 1 + s, yy + 1, x + 9 + s, yy + 12, H('#f4eedc')); for (let j = yy + 3; j < yy + 12; j += 2) R.linea(x + 2 + s, j, x + 8 + s, j, H('#7a7280')); R.rect(x + 4 + s, yy - 1, x + 5 + s, yy, H('#8a5a30')); } }
  for (let k = 0; k < 10; k++) { const u = (t * 0.1 + hh(k, 1, 103)) % 1; R.pset(ri(20 + hh(k, 2, 103) * 60 + u * 30), ri(100 + u * 50), H('#fff4d0')); }
  // la palanca: el impresor tira de ella en «publishes» y la platina baja contra el pliego
  const ti = tramo(t, @V(39.4), @V(39.75)) * (1 - tramo(t, @V(40.3), @V(40.9))), ang = lerp(0.5, 0.85, ti), lx = ri(104 + Math.cos(ang) * 46), ly = ri(98 + Math.sin(ang) * 46);
  R.disco(104, 98, 3, K); R.disco(104, 98, 2, H('#5a5a64')); R.linea(104, 98, lx, ly, K); R.linea(104, 99, lx, ly + 1, H('#3a3a44')); R.linea(104, 97, lx, ly - 1, H('#8a8a94')); R.disco(lx, ly, 2, H('#5a341c'));
  const pl = ri(ti * 4); R.rect(86, 68 + pl, 126, 74 + pl, K); R.rect(87, 69 + pl, 125, 73 + pl, H('#7a7a84')); R.rect(87, 69 + pl, 125, 69 + pl, H('#b8b8c4'));
  R.actor(IMPRESOR, lx + 2, 154, t, { dir: -1, sostiene: [lx, ly], enfado: ti > 0.6, sonrisa: t > @V(40.9) });
  // el aprendiz entinta con las balas
  { const b = Math.sin(t * 6) > 0 ? 2 : 0; const r = R.actor(APRENDIZ, 36, 156, t, { dir: 1, sostiene: [60, 132 + b], habla: t > @V(41.9) && parp(t, 12) }); if (r.mano) { R.linea(r.mano[0], r.mano[1], r.mano[0] + 2, r.mano[1] - 6, H('#5a341c')); R.disco(r.mano[0] + 3, r.mano[1] - 9, 3, K); R.disco(r.mano[0] + 3, r.mano[1] - 9, 2, H('#3a2a2a')); } }
  // LAURENCE, tras la mesa, coge el libro de arriba de la pila y lo levanta: la primera traducción completa
  const coge = t > @V(40.7), alza = tramo(t, @V(41.2), @V(41.8));
  const r = R.actor(EN.laurenceEN, 246, 154, t, { dir: -1, sostiene: coge ? [lerp(240, 250, alza), lerp(116, 100, alza)] : undefined, sonrisa: coge, dedo: !coge && t > @V(39.8), habla: !coge && parp(t, 12) });
  if (coge && r.mano) { libroN(r.mano[0], r.mano[1] - 2); if (alza >= 1) { chispas(r.mano[0], r.mano[1] - 2, 16, 18, t, 8); R.halo(r.mano[0], r.mano[1] - 3, 10, [H('#c8a040'), H('#f0d880')], 0.35); } }
  if (!coge) for (let k = 0; k < 1; k++) { const y = 139 - 5 * 4; R.rect(214, y - 3, 238, y, K); R.rect(215, y - 3, 237, y - 1, H('#7a2028')); R.pset(219, y - 2, H('#e0b848')); }
};

// ═══ P10 · EL MAPA DEL NILO (fondo local): en el estudio, el mapa de pergamino enmarcado; en «Ethiopian monks» se
// enciende la cruz de Etiopía con una «?»; en «came from Egypt» cae una chincheta en Ajmim y una línea roja baja por el
// Nilo hasta Etiopía ═══
const MP = { x0: 100, y0: 32, x1: 220, y1: 124 };
// la proyección del mapa (lon, lat) → px: del Mediterráneo (31,5° N) a las montañas de Etiopía (11° N)
const mp = (lon, lat) => [ri(MP.x0 + (lon - 25) / 18 * (MP.x1 - MP.x0)), ri(MP.y0 + (32 - lat) / 22 * (MP.y1 - MP.y0))];
const NILO = [[31.2, 31.4], [31.0, 30.2], [31.2, 29.0], [30.8, 27.6], [31.7, 26.6], [32.6, 25.6], [32.9, 24.1], [32.6, 22.0], [31.4, 21.2], [30.6, 20.0], [31.6, 18.6], [33.0, 17.6], [33.6, 16.0], [32.6, 15.6], [33.8, 14.0], [35.2, 12.6], [37.2, 12.0]];
const AJMIM = [31.75, 26.56];
const b10F = () => {
  // el estudio: papel pintado de rayas oscuras, una librería a la izquierda
  for (let y = 0; y < 136; y++) for (let x = 0; x < 320; x++) { const q = x > 262 && y < 54; R.pset(x, y, rampa(RAM('#2a2420', '#3a322a', '#4a4034', '#5e523e', '#74664c'), 2.2 + (!q && x % 10 < 2 ? -0.5 : 0) + Math.max(0, 1 - Math.hypot(x - 44, y - 110) / 140) * 1.3 + (hh(x >> 3, y >> 3, 111) - 0.5) * 0.3, x, y)); }
  { const x0 = 0, x1 = 42; R.rect(x1, 18, x1 + 2, 136, K); for (let s = 0; s < 4; s++) { const yb = 46 + s * 28; R.rect(x0, yb, x1, yb + 2, H('#3a2214')); for (let x = x0 + 1; x < x1 - 1; x += 4) { const hgt = 14 + ri(hh(x, s, 112) * 8), c = [H('#6a1e22'), H('#2a4a3a'), H('#5a4a2a'), H('#2a3a5a'), H('#7a5a2a')][(x + s) % 5]; R.rect(x, yb - hgt, x + 2, yb - 1, c); R.pset(x + 1, yb - hgt + 2, H('#c8a040')); R.pset(x + 1, yb - 3, H('#c8a040')); } } }
  // EL MAPA: el mar (con sus ondas), Egipto (desierto punteado), el Nilo verde, el mar Rojo y las montañas de Etiopía
  marcoOro(MP.x0 - 5, MP.y0 - 5, MP.x1 + 5, MP.y1 + 5, 4);
  const P = RAM('#a88a5a', '#c4a874', '#dcc494', '#ecdcb0', '#f6ecca');
  for (let y = MP.y0; y <= MP.y1; y++) for (let x = MP.x0; x <= MP.x1; x++) { const lon = 25 + (x - MP.x0) / (MP.x1 - MP.x0) * 18, lat = 32 - (y - MP.y0) / (MP.y1 - MP.y0) * 22;
    const rs = 32.6 + (30 - lat) * 0.6, mar = lat > 31.1 + Math.sin(lon * 1.3) * 0.25 + (lon > 32 && lon < 34.4 ? 0 : 0) || (lat < 29.9 && lat > 12.4 && lon > rs && lon < rs + 1.4 + (30 - lat) * 0.07) || (lat < 12.6 && lon > 42.6);
    const alto = lat < 15 && lon > 35.2 && lon < 41 && !mar && lon < rs - 0.4;
    let v = 3 + (hh(x >> 2, y >> 2, 113) - 0.5) * 0.8 - Math.max(0, Math.hypot(x - 160, y - 72) - 60) / 60;
    R.pset(x, y, mar ? rampa(RAM('#5a7a8a', '#7a9aa4', '#9ab8bc', '#bcd0cc'), 2.4 + ((x + y * 3) % 7 === 0 ? 0.8 : 0) + (hh(x >> 1, y, 114) - 0.5) * 0.5, x, y)
      : alto ? rampa(RAM('#6a7a4a', '#8a9a5a', '#a8b46e', '#c4c88a'), 2 + (hh(x >> 1, y >> 1, 115) - 0.5) * 1.2, x, y) : rampa(P, v + (hh(x, y, 116) > 0.93 ? -1.2 : 0), x, y)); }
  for (let k = 0; k < 14; k++) { const [x, y] = mp(36 + hh(k, 1, 117) * 4, 11.2 + hh(k, 2, 117) * 3.2); if (x > MP.x1 - 4) continue; R.poligono([[x - 3, y + 2], [x - 1, y - 2], [x + 2, y - 2], [x + 4, y + 2]], H('#6a5a3a')); R.linea(x - 1, y - 2, x + 2, y - 2, H('#8aa45a')); }
  for (let i = 1; i < NILO.length; i++) { const [a, b] = mp(...NILO[i - 1]), [c, d] = mp(...NILO[i]); for (let w = -2; w <= 2; w++) R.linea(a + w, b, c + w, d, w === 0 ? H('#3a6a8a') : Math.abs(w) === 1 ? H('#5a8a4a') : H('#8aa45a')); }
  for (let k = 0; k < 7; k++) { const [x, y] = mp(31.2, 31.3); R.linea(x, y, x - 6 + k * 2, y - 5, H('#5a8a4a')); }
  { const [x, y] = mp(37.3, 12.0); R.disco(x, y, 4, H('#2a5a7a')); R.disco(x - 1, y - 1, 2, H('#4a8aa8')); }
  for (const [lo, la] of [[31.1, 29.98], [31.2, 29.85], [31.0, 29.9]]) { const [x, y] = mp(lo, la); R.poligono([[x - 4, y + 2], [x, y - 3], [x + 4, y + 2]], H('#7a5a2a')); R.linea(x, y - 3, x + 4, y + 2, H('#4a3418')); }
  for (let k = 0; k < 3; k++) for (let i = 0; i < 8; i++) R.pset(MP.x0 + 8 + i * 3 + k * 26, MP.y0 + 4 + (i % 2), H('#4a6a7a'));
  // la rosa de los vientos y las cotas de grados (números)
  { const x = MP.x0 + 14, y = MP.y1 - 16; R.disco(x, y, 7, H('#c4a874')); for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2; R.poligono([[x, y], [ri(x + Math.cos(a) * 8), ri(y + Math.sin(a) * 8)], [ri(x + Math.cos(a + 0.4) * 3), ri(y + Math.sin(a + 0.4) * 3)]], k === 3 ? H('#a83a2a') : H('#4a3418')); } }
  // la mesa de caoba: el tablero, el borde y los cajones con sus tiradores
  for (let y = 136; y < 152; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(RAM('#2a0e08', '#4a1a10', '#6a2a1a', '#8a3e26', '#a85a3a'), 2.2 + Math.sin(x * 0.06 + Math.sin(y * 0.7) * 2) * 0.4 - (y - 136) * 0.04 + Math.max(0, 1 - Math.hypot(x - 46, y - 136) / 90) * 1.2, x, y));
  R.rect(0, 152, 319, 155, K); R.rect(0, 152, 319, 152, H('#c47a52'));
  madera(0, 156, 319, 179, RAM('#2a0e08', '#3e160c', '#5a2414', '#74341e'), 118, 12); for (const x of [60, 160, 260]) { R.rect(x - 34, 160, x + 34, 176, H('#2a0e08')); R.rect(x - 4, 166, x + 4, 168, H('#c8a040')); }
  // en la mesa: la lámpara de aceite con pantalla verde, la traducción de Laurence, el códice etíope, una lupa y el globo
  { const x = 46; R.rect(x - 4, 134, x + 4, 136, K); R.rect(x - 1, 112, x + 1, 134, H('#c8a040')); R.disco(x, 110, 4, H('#e8e0c8')); R.poligono([[x - 12, 106], [x - 6, 94], [x + 6, 94], [x + 12, 106]], K); R.poligono([[x - 11, 105], [x - 5, 95], [x + 5, 95], [x + 11, 105]], H('#2a6a3a')); R.linea(x - 5, 96, x - 9, 104, H('#4a9a5a')); }
  { const x0 = 66, y0 = 138; R.poligono([[x0, y0 + 10], [x0 + 6, y0], [x0 + 32, y0], [x0 + 28, y0 + 10]], K); R.poligono([[x0 + 1, y0 + 9], [x0 + 7, y0 + 1], [x0 + 31, y0 + 1], [x0 + 27, y0 + 9]], H('#6a1a22')); R.linea(x0 + 9, y0 + 3, x0 + 27, y0 + 3, H('#e0b848')); }
  T.d_codice(R, 252, 150, { escala: 1, t: 0 });
  { R.disco(218, 144, 5, K); R.disco(218, 144, 4, H('#a8c8d8')); R.pset(216, 142, H('#ffffff')); R.linea(222, 148, 230, 152, H('#5a3418')); R.linea(222, 147, 230, 151, H('#8a5a30')); }
  { const x = 296, y = 108; R.rect(x - 1, y + 14, x + 1, 136, H('#c8a040')); R.rect(x - 8, 134, x + 8, 136, H('#5a3418')); for (let a = -1; a <= 1; a += 0.05) R.pset(ri(x + Math.cos(a + Math.PI / 2) * 16 * 0 + Math.sin(a) * 15), ri(y + Math.cos(a) * 15 * -1 + 0), H('#c8a040')); }
};
const b10 = (t) => {
  capa('b10', b10F);
  // la llama de la lámpara y su luz, una polilla; el globo terráqueo que gira despacio
  R.halo(46, 106, 30 + Math.sin(t * 7) * 1.5, [H('#4a3a20'), H('#7a6030'), H('#b08a40')], 0.35); llamita(46, 109, t, 2); polilla(46, 100, t, 10);
  { const x = 296, y = 108; R.disco(x, y, 12, K); for (let j = -11; j <= 11; j++) for (let i = -11; i <= 11; i++) { if (i * i + j * j > 121) continue; const lon = Math.asin(i / Math.sqrt(Math.max(1, 121 - j * j))) + t * 0.6, tierra = Math.sin(lon * 2.3 + j * 0.2) + Math.sin(lon * 4.1 - j * 0.4) * 0.5 > 0.4;
    R.pset(x + i, y + j, tierra ? rampa(RAM('#5a6a2a', '#7a8a3a', '#9aa85a'), 2 - (i + j) / 10, x + i, y + j) : rampa(RAM('#2a4a6a', '#3a6a8a', '#5a8aa8'), 2 - (i + j) / 10, x + i, y + j)); } R.pset(x - 4, y - 5, H('#e8f0f8')); }
  // Etiopía: la cruz de los monjes se enciende y sale la «?» (¿lo copiaron fielmente?)
  R.recorte([MP.x0, MP.y0, MP.x1, MP.y1]);
  const [ex, ey] = mp(38.6, 13.2), luz = tramo(t, @A(44.0), @A(44.5));
  if (luz > 0) { R.halo(ex, ey, 10 * luz, [H('#c8a040'), H('#f0d880')], 0.5); for (const [i, j] of [[0, -3], [0, -2], [0, -1], [0, 0], [0, 1], [0, 2], [-1, -1], [1, -1], [-2, -1], [2, -1]]) R.pset(ex + i, ey + j, H('#fff4c0')); }
  // Ajmim: la chincheta cae y la línea roja baja por el Nilo hasta Etiopía
  const [ax, ay] = mp(...AJMIM), baja = tramo(t, @A(46.2), @A(46.55)), linea = tramo(t, @A(46.7), @A(47.45));
  if (linea > 0) { const tot = NILO.length - 5, tramoN = linea * tot; const pts = [[...AJMIM], ...NILO.slice(5)];
    for (let i = 1; i < pts.length; i++) { const f = cl(tramoN - (i - 1), 0, 1); if (f <= 0) break; const [a, b] = mp(...pts[i - 1]), [c, d] = mp(...pts[i]); const n = ri(Math.hypot(c - a, d - b));
      for (let k = 0; k <= n * f; k++) if (k % 3 !== 2) { R.pset(ri(a + (c - a) * k / n) + 3, ri(b + (d - b) * k / n), H('#c82a2a')); R.pset(ri(a + (c - a) * k / n) + 4, ri(b + (d - b) * k / n), H('#8a1a1a')); } } }
  R.recorte(null);
  if (baja > 0) T.chincheta(R, ax, ay, t, undefined, { baja });
  if (t > @A(44.55)) icono('?', ex + 6, ey - 20, t, @A(44.55), H('#f4f0e4'), 2);
  // el gato del estudio cruza la mesa y se sienta junto al códice; el sabio, delante de la mesa, señala el mapa
  { const u = ease(tramo(t, @A(43.3), @A(46.0))), gx = ri(lerp(330, 196, u)), anda = u > 0 && u < 1, p = anda ? Math.floor(t * 8) % 2 : 0, c = H('#3a3030'), cL = H('#6a5a50');
    R.rect(gx - 6, 140, gx + 4, 144, c); R.rect(gx - 5, 140, gx + 3, 140, cL); R.rect(gx - 9, 137, gx - 5, 141, c); R.pset(gx - 9, 136, c); R.pset(gx - 6, 136, c); R.pset(gx - 8, 139, H('#c8d040'));
    for (const i of [-5, -1, 1, 3]) R.rect(gx + i, 145, gx + i, 147 - ((i + p) % 2), c); const cs = Math.sin(t * 3) * 3; R.linea(gx + 4, 142, gx + 9, ri(136 + cs), c); }
  { const r = R.actor(SABIO, 258, 180, t, { dir: -1, tocado: '', pal: { C: H('#3a3a5a'), c: H('#2a2a46') }, dedo: t > @A(43.9) && t < @A(46.2) || t > @A(46.6), sorpresa: t > @A(46.3) && t < @A(47.0), sonrisa: t > @A(47.0), habla: t > @A(44.0) && t < @A(45.6) && parp(t, 12) }); }
};

// ═══ P11 · AJMIM, 1886 (decorado qumran·ajmim): llegan los arqueólogos franceses, el obrero cava en la zanja y el jefe
// señala el sitio en «Akhmim» ═══
const b11 = (t) => {
  const o = { encuadre: 'ajmim', codice: 0 };
  T.qumran(R, t, o);
  const u = ease(tramo(t, @A(47.55), @A(49.9))), x = ri(lerp(-20, 150, u)), x2 = ri(lerp(-44, 118, ease(tramo(t, @A(47.9), @A(50.3)))));
  const r2 = R.actor(EN.francesEN, x2, 150, t, { dir: 1, anda: x2 > -44 && t < @A(50.3), pal: { C: H('#a89a7a'), c: H('#8a7c5e'), H: H('#6a4a2a') }, sostiene: true, habla: t > @A(51.4) && parp(t, 12) });
  if (r2.mano) { R.rect(r2.mano[0] - 2, r2.mano[1] - 4, r2.mano[0] + 3, r2.mano[1] + 2, K); R.rect(r2.mano[0] - 1, r2.mano[1] - 3, r2.mano[0] + 2, r2.mano[1] + 1, H('#f4eedc')); if (t > @A(51.2)) R.pset(r2.mano[0], r2.mano[1] - 1 + (Math.floor(t * 8) % 3), H('#3a3040')); }
  R.actor(EN.francesEN, x, 150, t, { dir: 1, anda: u > 0 && u < 1, dedo: t > @A(50.5), sonrisa: t > @A(50.5), habla: t > @A(50.5) && t < @A(52.0) && parp(t, 12) });
  // un muchacho del pueblo trae agua en un cántaro sobre la cabeza
  { const mu = tramo(t, @A(47.5), @A(52.9)), mx = ri(lerp(226, 60, mu)); R.actor(EN.aldeanoEN, mx, 152, t, { dir: -1, anda: true, brazos: true, pal: { A: H('#e8e4d8'), Q: H('#c8c4b8'), C: H('#e8e4d8'), c: H('#c8c4b8') } }); cantaro(mx + 7, 127, 10); }
  T.qumranDelante(R, t, o);
};

// ═══ P12 · LA ZANJA DE CERCA (fondo local): la brocha del arqueólogo barre la arena y en «found» aparece el códice
// pequeño de pergamino; se abre y en «in Greek» sus renglones griegos brillan ═══
const AR = RAM('#7a5430', '#9a6e40', '#b88a54', '#d0a46a', '#e4c084');
const b12F = () => {
  // arriba: el cielo de la tarde, palmeras lejanas y el borde de la zanja con matas y un cesto
  cieloT(0, 44, RAM('#5a8ab8', '#7aa2c8', '#a0bcd4', '#d8d0b8', '#f0d8a8'), [60, 40, 60, 1]);
  for (const [x, a] of [[40, 20], [70, 26], [244, 22]]) { R.linea(x, 44, x + 2, 44 - a, H('#5a4028')); for (let k = 0; k < 7; k++) { const g = -Math.PI + k / 6 * Math.PI; R.linea(x + 2, 44 - a, ri(x + 2 + Math.cos(g) * 9), ri(44 - a + Math.sin(g) * 4 + 4), H('#3a5a2a')); } }
  for (let x = 0; x < 320; x++) { const yb = 44 + ri(Math.sin(x * 0.09) * 2 + Math.sin(x * 0.31) * 1); for (let y = yb; y < 52; y++) R.pset(x, y, rampa(AR, 3.6 - (y - yb) * 0.3 + (hh(x, y, 121) - 0.5), x, y)); }
  for (const x of [20, 96, 182, 210]) for (let k = 0; k < 6; k++) R.linea(x + k, 46, x + k - 2 + (k % 3), 40 + (k % 2) * 2, H('#6a7a3a'));
  { const x = 130, y = 46; R.rect(x - 10, y - 10, x + 10, y, K); for (let j = y - 9; j < y; j++) for (let i = x - 9; i <= x + 9; i++) R.pset(i, j, (i + j) % 2 ? H('#a88a52') : H('#7a5e34')); }
  // el corte de la zanja: estratos de arena, limo y grava, con cascos de barro, piedras y raíces
  for (let y = 52; y < 180; y++) for (let x = 0; x < 320; x++) { const capa_ = Math.floor((y + Math.sin(x * 0.04) * 4 + Math.sin(x * 0.013 + 1) * 6) / 14) % 4;
    const ram = [AR, RAM('#6a4a34', '#84603e', '#9e7650', '#b48a62', '#c8a074'), RAM('#8a6a44', '#a8845a', '#c4a070', '#d8b888', '#e8cc9c'), RAM('#5a4030', '#74543c', '#8e6a4c', '#a8805e', '#bc9470')][capa_];
    R.pset(x, y, rampa(ram, 2.4 + (hh(x >> 1, y >> 1, 122) - 0.5) * 1.1 + (hh(x, y, 123) > 0.94 ? -1.3 : 0) - Math.max(0, 1 - Math.hypot(x - 160, y - 130) / 70) * 0.9, x, y)); }
  for (let k = 0; k < 26; k++) { const x = ri(hh(k, 1, 124) * 316), y = 58 + ri(hh(k, 2, 124) * 118); if (Math.hypot(x - 160, y - 128) < 44) continue; const r = 2 + ri(hh(k, 3, 124) * 3);
    if (k % 3) { R.disco(x, y, r, K); R.disco(x, y, r - 1, H('#8a8478')); R.pset(x - 1, y - 1, H('#c4beb0')); } else { R.poligono([[x - r - 2, y], [x - 1, y - r], [x + r + 2, y - 1], [x + 1, y + r - 1]], K); R.poligono([[x - r - 1, y], [x - 1, y - r + 1], [x + r + 1, y - 1], [x + 1, y + r - 2]], H('#a84a2a')); R.pset(x, y - 1, H('#d87a4a')); } }
  for (let k = 0; k < 5; k++) { let x = 20 + k * 66, y = 52; for (let i = 0; i < 18; i++) { x += (hh(k, i, 125) - 0.5) * 3; y += 1.2; R.pset(ri(x), ri(y), H('#4a3420')); } }
  // el hueco cavado alrededor del códice (más oscuro) y la regla de escala con sus números
  for (let y = 96; y < 160; y++) for (let x = 104; x < 218; x++) { const d = ((x - 161) / 56) ** 2 + ((y - 130) / 32) ** 2; if (d < 1) R.pset(x, y, mez(R.pget(x, y), H('#3a2414'), 0.35 * (1 - d) + 0.1)); }
  { const x = 236, y0 = 92; R.rect(x, y0, x + 6, y0 + 60, K); for (let k = 0; k < 6; k++) R.rect(x + 1, y0 + 1 + k * 10, x + 5, y0 + 10 + k * 10, k % 2 ? H('#f4f0e4') : H('#c82a2a')); R.numero('10', x + 12, y0 + 12, { color: H('#2a1a10'), sombra: false }); R.numero('20', x + 12, y0 + 32, { color: H('#2a1a10'), sombra: false }); }
  for (let y = 170; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(AR, 3 - (y - 170) * 0.12 + (hh(x >> 1, y, 132) - 0.5) * 0.8 + (y === 170 ? 0.8 : 0), x, y));
  // el escalón de tierra donde se sube el arqueólogo, con sus marcas de pico
  for (let y = 161; y < 170; y++) for (let x = 168; x < 262; x++) { if (x > 256 - (y - 161) * 0 && x > 258) continue; R.pset(x, y, x === 168 || x === 261 ? H('#5a4030') : rampa(AR, 3.2 - (y - 161) * 0.15 + (y === 161 ? 0.8 : 0) + (hh(x >> 1, y, 133) - 0.5) * 0.7 + ((x * 3 + y) % 11 === 0 ? -1 : 0), x, y)); }
  // la paleta y la brocha de repuesto en el escalón de abajo
  R.poligono([[40, 168], [58, 160], [62, 164], [44, 172]], K); R.poligono([[42, 167], [57, 161], [60, 164], [45, 170]], H('#b8b8c4')); R.linea(58, 161, 70, 154, H('#6a4428'));
};
// el códice de Ajmim (pequeño, de pergamino): centro x, y; ab 0–1 se abre; br 0–1 brillan los renglones
const codAjmim = (x, y, ab, br, t) => { const P = RAM('#8a6a3a', '#b0905a', '#ccb078', '#e0c896', '#efdcb0');
  if (ab < 0.5) { R.rect(x - 13, y - 16, x + 13, y + 16, K); for (let j = y - 15; j <= y + 15; j++) for (let i = x - 12; i <= x + 12; i++) R.pset(i, j, rampa(P, 2.4 - (i - x) / 18 - (j - y) / 30 + (hh(i >> 1, j >> 1, 126) - 0.5) * 0.8 + (Math.abs(i - x + 12) < 2 ? -1 : 0), i, j));
    R.rect(x - 13, y - 1, x + 13, y + 1, H('#5a3a1e')); R.rect(x + 13, y - 14, x + 14, y + 14, H('#efe2c4')); }
  else { const w = ri(lerp(14, 26, (ab - 0.5) * 2)); R.rect(x - w - 1, y - 17, x + w + 1, y + 16, K);
    for (const s of [-1, 1]) for (let j = y - 16; j <= y + 15; j++) for (let i = 1; i <= w; i++) { const xx = x + s * i; R.pset(xx, j, rampa(P, 3 - i / w * 0.8 + (hh(xx >> 1, j >> 1, 127) - 0.5) * 0.6 - (i < 2 ? 1 : 0), xx, j)); }
    R.rect(x, y - 16, x, y + 15, H('#8a6a3a'));
    for (const s of [-1, 1]) for (let r = 0; r < 7; r++) { const yy = y - 12 + r * 4, gl = br > 0 && r / 7 < br; let xx = s > 0 ? x + 3 : x - w + 2; const fin = s > 0 ? x + w - 2 : x - 3;
      while (xx < fin) { const ww = 1 + ri(hh(xx, r + s * 9, 128) * 2); for (let i = 0; i < ww && xx + i < fin; i++) { R.pset(xx + i, yy, gl ? H('#c8901a') : H('#3a2a1e')); if ((xx + i + r) % 3 === 0) R.pset(xx + i, yy - 1, gl ? H('#f0c040') : H('#3a2a1e')); } xx += ww + 1; } }
    if (br > 0) R.halo(x, y, 30 * br, [H('#c8a040'), H('#f0d880')], 0.25 * br); } };
const b12 = (t) => {
  capa('b12', b12F);
  nubes(t, [0, 0, 270, 40], [H('#ffffff'), H('#e8e0d4'), H('#c0b4a8')], [[30, 22, 40, 2.4], [180, 16, 30, 1.6]]);
  // una hilera de hormigas y la arena que se escurre por el corte
  for (let k = 0; k < 6; k++) { const x = ri(((t * 6 + k * 7) % 120) + 12), y = 92 + ri(Math.sin(x * 0.2) * 2); R.pset(x, y, K); R.pset(x + 1, y, H('#3a1a10')); }
  for (let k = 0; k < 8; k++) { const u = (t * 0.8 + k / 8) % 1; R.pset(ri(204 + Math.sin(k) * 3), ri(98 + u * 30), H('#e4c084')); }
  // el códice, tapado de arena hasta «found»; luego se abre y brilla en «Greek»
  const barre = tramo(t, @A(53.0), @A(54.1)), ab = tramo(t, @A(54.9), @A(55.7)), br = tramo(t, @A(58.1), @A(58.8));
  codAjmim(160, 130, ab, br, t);
  if (barre < 1) for (let y = 110; y < 150; y++) for (let x = 140; x < 184; x++) { const d = ((x - 160) / 22) ** 2 + ((y - 130 + (x - 160) * 0.1) / 19) ** 2 + (hh(x >> 1, y >> 1, 131) - 0.5) * 0.4; if (d < 1 && hh(x, y, 129) > barre * 1.25 - 0.1 + d * 0.15) R.pset(x, y, rampa(AR, 2.6 + (hh(x >> 1, y, 130) - 0.5) * 1.4, x, y)); }
  if (t > @A(54.05) && t < @A(55.0)) { R.halo(160, 128, 26, [H('#c8a040'), H('#fff0b0')], 0.5 * (1 - tramo(t, @A(54.05), @A(55.0)))); chispas(160, 126, 40, 30, t, 10); }
  if (br > 0) chispas(160, 120, 50, 26, t, 8, H('#fff0b0'), 7);
  // el arqueólogo, de pie en el fondo de la zanja, barre con la brocha; en «found» da un paso atrás asombrado y sonríe
  const atras = ease(tramo(t, @A(54.1), @A(54.6))), bx = ri(lerp(178, 196, atras)), wx = ri(181 + Math.sin(t * 9) * 4 * (1 - barre)), wy = ri(141 + Math.cos(t * 9) * 2 * (1 - barre));
  const ra = R.actor(EN.francesEN, bx, 161, t, { dir: -1, anda: atras > 0 && atras < 1, sostiene: atras < 0.5 ? [wx, wy] : [bx - 2, 136], sorpresa: t > @A(54.1) && t < @A(55.4), sonrisa: t > @A(55.4), habla: t > @A(58.2) && parp(t, 12) });
  if (ra.mano) { const [mx, my] = ra.mano; R.linea(mx, my, mx - 6, my - 3, K); R.linea(mx, my - 1, mx - 6, my - 4, H('#8a5a30')); R.rect(mx - 10, my - 6, mx - 6, my - 2, K); R.rect(mx - 9, my - 5, mx - 7, my - 3, H('#d8c8a0')); }
  if (barre > 0 && barre < 1) for (let k = 0; k < 6; k++) { const u = (t * 2 + k / 6) % 1; R.pset(ri(176 - u * 10 + k), ri(140 + u * 20), H('#e4c084')); }
};

// ═══ P13 · LA TIENDA DE CAMPAÑA (fondo local): una mano deja el códice griego junto al etíope; en «the same story»
// los renglones se encienden a pares, de uno a otro, y sale la marca de visto bueno ═══
const b13F = () => {
  // la lona a rayas, con sus pliegues y costuras; el palo de la tienda; el techo en pico
  for (let y = 0; y < 136; y++) for (let x = 0; x < 320; x++) { const q = x > 262 && y < 54, raya = !q && Math.floor((x + Math.sin(y * 0.05) * 3) / 10) % 2 === 0, plie = Math.sin(x * 0.07 + y * 0.01) * 0.4;
    R.pset(x, y, rampa(RAM('#7a6a4a', '#a08c64', '#c4b086', '#dccaa0', '#ece0bc'), 2.6 + plie + (raya ? -0.9 : 0) + (y % 34 === 0 ? -0.9 : 0) - y / 300 + (hh(x >> 2, y >> 2, 131) - 0.5) * 0.3, x, y)); }
  for (let x = 0; x < 320; x++) { const yt = ri(8 + Math.abs(x - 160) * 0.06); R.rect(x, 0, x, yt, H('#6a5a40')); R.pset(x, yt + 1, H('#4a3e2a')); }
  // la puerta de la tienda abierta: fuera, el Nilo de la tarde con palmeras (el falucho va en la vida)
  R.rect(10, 26, 78, 136, K);
  for (let y = 27; y < 136; y++) for (let x = 11; x < 78; x++) R.pset(x, y, y < 82 ? rampa(RAM('#5a8ab8', '#86a8c8', '#c0c8c4', '#f0d0a0', '#f8e0b0'), (y - 27) / 14, x, y) : y < 104 ? rampa(RAM('#2a5a7a', '#3a7a9a', '#5a9ab8', '#8ab8cc'), 2 + Math.sin(x * 0.5 + y) * 0.6, x, y) : rampa(AR, 2 + (hh(x >> 1, y, 132) - 0.5), x, y));
  for (let x = 11; x < 78; x++) { const hy = 80 - ri(Math.sin(x * 0.12) * 3); R.rect(x, hy, x, 82, H('#a88a6a')); }
  for (const [x, a] of [[26, 34], [62, 28]]) { R.linea(x, 104, x + 2, 104 - a, H('#5a4028')); for (let k = 0; k < 7; k++) { const g = -Math.PI + k / 6 * Math.PI; R.linea(x + 2, 104 - a, ri(x + 2 + Math.cos(g) * 11), ri(104 - a + Math.sin(g) * 5 + 5), H('#3a5a2a')); } }
  for (const [x0, d] of [[6, 1], [74, -1]]) for (let y = 20; y < 136; y++) { const w = ri(6 + Math.sin(y * 0.08) * 2); for (let i = 0; i < w; i++) { const x = d > 0 ? x0 + i : x0 + 6 - i; R.pset(x, y, rampa(RAM('#8a7a5a', '#a8966e', '#c4b086'), 1.6 + i * 0.2, x, y)); } }
  // el palo de la tienda con el farol colgado (en la vida), el salacot en su clavo y una caja de embalaje numerada
  R.rect(286, 0, 292, 136, K); madera(287, 0, 291, 135, RAM('#3a2214', '#5a3a22', '#7a5232', '#9a6a42'), 133, 30);
  { const x = 260, y = 70; R.rect(x - 1, y - 6, x + 1, y - 4, K); R.disco(x, y + 2, 9, K); for (let j = -6; j <= 4; j++) for (let i = -9; i <= 9; i++) if (i * i / 81 + (j + 1) ** 2 / 36 <= 1) R.pset(x + i, y + 2 + j, rampa(RAM('#a8986a', '#c8b888', '#e4d8b0'), 2 - (i + j) / 8, x + i, y + 2 + j)); R.rect(x - 11, y + 4, x + 11, y + 5, H('#8a7a52')); }
  { R.rect(96, 92, 150, 136, K); madera(97, 93, 149, 135, RAM('#6a4a2a', '#8a6438', '#a87e4a', '#c49a62'), 134, 7); R.numero('1886', 123, 116, { color: H('#2a1a10'), centro: true, sombra: false }); R.linea(97, 93, 149, 135, H('#7a5430')); }
  { R.rect(160, 104, 196, 136, K); madera(161, 105, 195, 135, RAM('#6a4a2a', '#8a6438', '#a87e4a', '#c49a62'), 135, 7); R.numero('12', 178, 124, { color: H('#2a1a10'), centro: true, sombra: false }); }
  // el suelo de arena de la tienda, con una estera, huellas y una caja de herramientas
  for (let y = 136; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(AR, 1.8 + (hh(x >> 1, y >> 1, 137) - 0.5) * 1.2 + (y - 136) / 50, x, y));
  estera(90, 160, 240, 178, H('#c8a05a'), H('#8a3a2a'), H('#e0c080'));
  for (let k = 0; k < 6; k++) { const x = 12 + k * 13, y = 166 + (k % 2) * 6; R.rect(x, y, x + 3, y + 1, H('#9a6e40')); }
  // el plano del yacimiento clavado en la lona (cuadrícula y la zanja), la balda con frascos y los vientos de la tienda
  { const x0 = 104, y0 = 26, x1 = 150, y1 = 70; R.rect(x0, y0, x1, y1, K); for (let y = y0 + 1; y < y1; y++) for (let x = x0 + 1; x < x1; x++) R.pset(x, y, (x - x0) % 6 === 0 || (y - y0) % 6 === 0 ? H('#b8c8d8') : H('#f2ecdc'));
    R.rect(x0 + 14, y0 + 16, x0 + 32, y0 + 26, H('#a86a3a')); R.rect(x0 + 15, y0 + 17, x0 + 31, y0 + 25, H('#d8a870')); R.disco(x0 + 24, y0 + 21, 2, H('#c82a2a')); R.linea(x0 + 6, y1 - 6, x1 - 6, y0 + 8, H('#4a6a8a'));
    for (const [x, y] of [[x0, y0], [x1, y0]]) { R.disco(x, y, 1, H('#c8a040')); } R.numero('1886', ri((x0 + x1) / 2), y1 - 2, { color: H('#3a2a1e'), centro: true, sombra: false }); }
  { R.rect(176, 54, 244, 56, K); R.rect(177, 54, 243, 55, H('#8a6438')); R.linea(180, 57, 186, 64, H('#5a3a22')); R.linea(240, 57, 234, 64, H('#5a3a22'));
    for (const [x, h, c] of [[182, 10, '#3a6a4a'], [190, 14, '#7a3a2a'], [198, 8, '#c8b070'], [214, 12, '#3a4a7a'], [226, 9, '#8a5a2a'], [236, 13, '#2a2a2a']]) { R.rect(x, 53 - h, x + 5, 53, K); R.rect(x + 1, 54 - h, x + 4, 53, H(c)); R.pset(x + 1, 55 - h, H('#ffffff')); R.rect(x + 2, 51 - h, x + 3, 53 - h, H('#8a6438')); } }
  for (const [a, b] of [[[80, 10], [100, 30]], [[280, 12], [262, 28]]]) R.linea(a[0], a[1], b[0], b[1], H('#6a5a40'));
  // la mesa plegable: tablero de listones y las patas en aspa; encima, cuaderno, lupa, jarra y taza
  R.rect(24, 136, 306, 146, K); madera(25, 137, 305, 145, RAM('#5a3a22', '#7a5232', '#9a6a42', '#b8844e'), 136, 3); R.rect(25, 137, 305, 137, H('#d4a46a'));
  for (const x of [50, 270]) { R.linea(x - 14, 147, x + 14, 179, K); R.linea(x + 14, 147, x - 14, 179, K); R.linea(x - 13, 147, x + 15, 179, H('#7a5232')); R.linea(x + 13, 147, x - 15, 179, H('#7a5232')); }
  { R.poligono([[34, 134], [60, 132], [62, 136], [36, 137]], K); R.poligono([[35, 133], [59, 132], [60, 135], [37, 136]], H('#3a4a6a')); }
  cantaro(286, 136, 16); { R.rect(256, 128, 264, 136, K); R.rect(257, 129, 263, 135, H('#f4f0e8')); R.rect(264, 130, 266, 133, H('#f4f0e8')); R.rect(258, 130, 262, 131, H('#7a4a22')); }
};
const b13 = (t) => {
  capa('b13', b13F);
  // fuera, el falucho que cruza el Nilo; el farol que se mece; una mosca
  R.recorte([11, 27, 77, 103]); { const x = ri(((t * 6) % 110) - 20), y = 96; R.poligono([[x - 7, y], [x + 7, y], [x + 5, y + 3], [x - 5, y + 3]], K); R.poligono([[x, y - 16], [x + 9, y - 1], [x - 2, y - 1]], H('#f0e8d4')); R.linea(x - 4, y - 3, x + 6, y - 18, H('#3a2a1e')); } R.recorte(null);
  { const a = Math.sin(t * 1.6) * 0.15, fx = ri(289 + Math.sin(a) * 14), fy = ri(30 + Math.cos(a) * 14); R.linea(289, 18, fx, fy - 4, K); R.rect(fx - 4, fy - 4, fx + 4, fy + 6, K); R.rect(fx - 3, fy - 3, fx + 3, fy + 5, H('#f0c060')); R.halo(fx, fy, 14, [H('#a88a52'), H('#e0c080')], 0.3); }
  { const mx = ri(200 + Math.sin(t * 2.3) * 40 + Math.sin(t * 7) * 6), my = ri(70 + Math.cos(t * 3.1) * 16); R.pset(mx, my, K); R.pset(mx + (Math.sin(t * 40) > 0 ? 1 : -1), my - 1, H('#c8c8d0')); }
  // el códice etíope abierto en la mesa y el griego, que llega en la mano y se posa a su lado
  T.d_codice(R, 218, 140, { abierto: 1, escala: 2, t, semilla: 2 });
  const llega = ease(tramo(t, @A(58.9), @A(59.45))), vuelve = tramo(t, @A(60.0), @A(60.6)), gx = ri(lerp(112, 132, llega)), gy = ri(lerp(200, 120, llega));
  const brilla = tramo(t, @A(62.0), @A(63.1));
  codAjmim(gx, gy, 1, brilla, t);
  // los renglones que se encienden a pares, de un libro al otro, con sus hilos de oro
  if (brilla > 0) { for (let r = 0; r < 6; r++) { if (r / 6 > brilla) break; const ye = 106 + r * 5, yg = 108 + r * 4;
      for (const [x0, x1] of [[190, 214], [222, 248]]) for (let x = x0; x <= x1; x++) if ((x + r) % 4) R.pset(x, ye, H('#f0b020'));
      for (let x = 160; x < 188; x += 2) R.pset(x, ri(lerp(yg, ye, (x - 160) / 28)), H('#ffe080')); }
    R.halo(176, 118, 40 * brilla, [H('#a88a40'), H('#f0d880')], 0.25 * brilla); }
  if (t > @A(62.9)) { const p = pop(t, @A(62.9), 0.3); R.halo(176, 80, 18, [H('#3a8a3a'), H('#8ae08a')], 0.4); T.visto(R, 166, ri(70 - p * 4), 2); chispas(176, 78, 40, 20, t, 8, H('#d0ffd0'), 5); }
  if (vuelve < 1) { const hx = ri(gx - 6), hy = ri(lerp(gy + 16, 214, vuelve)); T.brazo(R, hx - 30, hy + 44, hx, hy, '#d8ccb0', 1, { codo: [hx - 22, hy + 20] }); }
};

// ═══ P14 · EL MONASTERIO DE LA MONTAÑA (fondo local): las ambas al atardecer y el mar de nubes; en lo alto, la iglesia
// redonda; un monje copia sentado en una piedra, otro toca la campana de piedra y un tercero trae agua ═══
const CI14 = RAM('#2a2a5a', '#4a3a6e', '#7a4a74', '#b05a6a', '#e07a5a', '#f0a860', '#f8d08a');
const b14F = () => {
  cieloT(0, 130, CI14, [56, 104, 120, 1.6]);
  R.disco(56, 104, 9, H('#fff4c8')); R.disco(56, 104, 7, H('#ffe8a0'));
  // las ambas lejanas (mesetas de techo plano) en tres términos y el mar de nubes
  for (const [base, top0, c, sem] of [[118, 76, RAM('#4a3a66', '#5a4876', '#6e5a86'), 1], [128, 90, RAM('#3a2e54', '#4a3c64', '#5a4a72'), 2]]) {
    for (let k = 0; k < 6; k++) { const cx = ri(hh(k, 1, 140 + sem) * 330 - 10), w = 18 + ri(hh(k, 2, 140 + sem) * 30), top = top0 + ri(hh(k, 3, 140 + sem) * 14);
      for (let y = top; y < base; y++) { const ww = w + (y - top) * 0.6; for (let x = ri(cx - ww); x <= ri(cx + ww); x++) if (x >= 0 && x < 320) R.pset(x, y, rampa(c, 2 - (x - cx) / (ww * 1.5) + ((y - top) % 5 === 0 ? -0.6 : 0) + (hh(x >> 1, y >> 1, sem) - 0.5) * 0.5, x, y)); } } }
  for (let y = 112; y < 140; y++) for (let x = 0; x < 320; x++) { const v = Math.sin(x * 0.05 + y * 0.3) * 0.5 + Math.sin(x * 0.013 + y * 0.1) * 0.5; if (v > -0.3) R.pset(x, y, rampa(RAM('#8a6a8a', '#b88a96', '#e0aa9a', '#f4c8a8'), 1.5 + v + (y - 112) / 30, x, y)); }
  for (let y = 130; y < 180; y++) for (let x = 0; x < 150; x++) { const v = Math.sin(x * 0.07 + y * 0.35) * 0.5 + Math.sin(x * 0.02 + y * 0.12) * 0.5; R.pset(x, y, rampa(RAM('#5a4a6e', '#7a5a7a', '#a87a8a', '#d0a09a', '#f0c0a8'), 2.2 + v - (y - 130) / 40 + (hh(x >> 2, y >> 1, 146) - 0.5) * 0.4, x, y)); }
  for (let k = 0; k < 4; k++) { const cx = 14 + k * 30, top = 150 + (k % 2) * 8; for (let y = top; y < 180; y++) { const w = 6 + (y - top) * 0.5; for (let x = ri(cx - w); x <= ri(cx + w); x++) if (x >= 0) R.pset(x, y, rampa(RAM('#3a2e4a', '#4a3c5a', '#5a4a6a'), 1.6 + (hh(x, y, 147) - 0.5) * 0.6, x, y)); } }
  // el borde del amba en primer término: el acantilado de basalto a la izquierda y la explanada
  for (let y = 120; y < 180; y++) for (let x = 0; x < 320; x++) { const borde = 108 - (y - 120) * 0.8 + Math.sin(y * 0.4) * 2; if (x < borde) continue;
    R.pset(x, y, x < borde + 3 ? K : y < 128 + Math.sin(x * 0.1) * 2 ? rampa(RAM('#4a4a2a', '#6a6a34', '#8a8a44'), 1.8 + (hh(x, y, 141) - 0.5), x, y) : rampa(RAM('#3a2a24', '#5a4034', '#7a5844', '#9a7456'), 2 + (hh(x >> 1, y >> 1, 142) - 0.5) * 0.9 - (x < borde + 30 ? 0.6 : 0) + ((y + ri(x * 0.2)) % 7 === 0 ? -0.6 : 0), x, y)); }
  for (let y = 124; y < 180; y++) for (let x = ri(108 - (y - 120) * 0.8); x < 120 - (y - 120) * 0.6 && x < 320; x++) if (x >= 0) R.pset(x, y, rampa(RAM('#1e1820', '#2e2630', '#3e3440'), 1.5 + ((x + y) % 5 === 0 ? 0.8 : 0), x, y));
  // la iglesia redonda de piedra con su tejado de paja cónico y la cruz de oro, y el muro del recinto
  { const cx = 226, y0 = 96, y1 = 130, rx = 30; for (let y = y0; y < y1; y++) for (let x = cx - rx; x <= cx + rx; x++) { const u = (x - cx) / rx, j = (y - y0) % 5 === 0 || (x + (Math.floor((y - y0) / 5) % 2) * 3) % 7 === 0; R.pset(x, y, x === cx - rx || x === cx + rx ? K : rampa(RAM('#5a3a2a', '#7a5238', '#9a6e4a', '#b8885c', '#d4a874'), 3.4 - (u + 0.6) * 1.6 - (j ? 0.8 : 0) + (hh(x, y, 143) - 0.5) * 0.5, x, y)); }
    R.rect(cx - 5, 112, cx + 5, 130, K); R.rect(cx - 4, 113, cx + 4, 130, H('#2a1810')); R.disco(cx, 113, 4, H('#2a1810')); for (const dx of [-18, 18]) { R.rect(cx + dx - 2, 104, cx + dx + 2, 110, K); R.rect(cx + dx - 1, 105, cx + dx + 1, 110, H('#f0b040')); }
    for (let y = 64; y < 98; y++) { const w = ri((y - 64) / 34 * (rx + 6)); for (let x = cx - w; x <= cx + w; x++) R.pset(x, y, x === cx - w || x === cx + w || y === 97 ? K : rampa(RAM('#5a4220', '#7a5a2a', '#9a7838', '#bc9a4c', '#d8b864'), 3 - (x - cx + w * 0.4) / (w + 1) * 1.6 + ((x + y * 2) % 4 === 0 ? -0.6 : 0), x, y)); }
    R.rect(cx, 50, cx, 64, H('#c8a040')); for (const [i, j] of [[-3, 54], [3, 54], [-2, 53], [2, 53], [-1, 52], [1, 52], [0, 49], [-1, 50], [1, 50]]) R.pset(cx + i, j, H('#f0d060')); R.rect(cx - 4, 55, cx + 4, 55, H('#c8a040')); }
  for (let x = 170; x < 300; x++) { const y = 132 + ri(Math.sin(x * 0.2) * 0.8); R.rect(x, y - 4, x, y, (x % 6 === 0) ? K : rampa(RAM('#5a4a3a', '#7a6a54', '#9a8a70'), 2 + (hh(x, 1, 144) - 0.5), x, y)); }
  // el enebro retorcido, la piedra donde se sienta el copista y el bastidor de la campana de piedra
  { const x = 298; R.linea(x, 150, x - 4, 100, H('#3a2a1e')); R.linea(x + 1, 150, x - 3, 100, H('#5a4030')); R.linea(x - 3, 116, x - 14, 104, H('#3a2a1e'));
    for (let k = 0; k < 18; k++) { const a = hh(k, 1, 145) * 6.283, r = hh(k, 2, 145) * 14; R.disco(ri(x - 6 + Math.cos(a) * r), ri(92 + Math.sin(a) * r * 0.5), 4, H('#1e3a2a')); R.disco(ri(x - 7 + Math.cos(a) * r), ri(91 + Math.sin(a) * r * 0.5), 2, H('#3a5a3a')); } }
  for (let k = 0; k < 40; k++) { const x = 120 + ri(hh(k, 1, 148) * 196), y = 136 + ri(hh(k, 2, 148) * 42); if (Math.abs(x - 226) < 30 && y < 140) continue; if (k % 3 === 0) { R.rect(x - 2, y - 1, x + 2, y + 1, K); R.rect(x - 1, y - 1, x + 1, y, H('#8a7a64')); } else for (let i = 0; i < 4; i++) R.linea(x + i, y, x + i - 1 + (i % 2) * 2, y - 3, i % 2 ? H('#7a8a3a') : H('#5a6a2a')); }
  for (let y = 132; y < 180; y++) { const cx = ri(226 + (y - 132) * 0.35), w = 4 + ri((y - 132) * 0.18); for (let x = cx - w; x <= cx + w; x++) R.pset(x, y, ((x + (Math.floor(y / 4) % 2) * 3) % 7 === 0 || y % 4 === 0) ? H('#5a4634') : rampa(RAM('#7a6a54', '#9a8a70', '#b8a888'), 1.8 + (hh(x, y, 149) - 0.5), x, y)); }
  R.disco(160, 152, 7, K); R.disco(160, 152, 6, H('#6a5a4a')); R.disco(158, 150, 3, H('#8a7a64')); R.rect(152, 152, 168, 158, H('#5a4a3a'));
  { R.rect(118, 104, 120, 152, K); R.rect(140, 104, 142, 152, K); R.rect(116, 102, 144, 105, K); R.rect(117, 103, 143, 104, H('#6a4a2a')); }
};
const b14 = (t) => {
  capa('b14', b14F);
  nubes(t, [0, 16, 270, 70], [H('#f8c8a0'), H('#d88a8a'), H('#8a5a7a')], [[40, 30, 50, 2.0], [200, 44, 36, 1.4]]);
  nubes(t, [0, 60, 319, 100], [H('#f8d0a8'), H('#e09a90'), H('#9a6a84')], [[120, 80, 70, 3.2], [300, 88, 50, 4.0]]);
  for (let k = 0; k < 3; k++) { const a = t * 0.5 + k * 2.1; pajaro(ri(120 + Math.cos(a) * (40 + k * 16)), ri(54 + Math.sin(a) * 10 + k * 6), t, H('#2a1e2a'), k); }
  // la neblina que se mueve sobre el mar de nubes y el humo del incienso de la iglesia
  for (let k = 0; k < 7; k++) { const x = ri(((t * (6 + k) + k * 60) % 380) - 30), y = 116 + k * 3; for (let i = 0; i < 30; i++) if ((i + k) % 3) R.pset(x + i, y, mez(R.pget(x + i, y), H('#ffe8d8'), 0.35)); }
  for (let k = 0; k < 5; k++) { const u = (t * 0.4 + k / 5) % 1; R.pset(ri(226 + Math.sin(t * 2 + k) * 2 + u * 6), ri(108 - u * 30), mez(H('#d8d0c8'), CI14[4], u)); }
  // el monje de la campana: golpea la piedra en «mountain» (vibra)
  const golpe = t > @A(66.35) && t < @A(66.9), gv = golpe ? ri(Math.sin(t * 60) * 1) : 0;
  R.linea(130, 105, 130, 112, K); R.rect(122 + gv, 112, 138 + gv, 120, K); R.rect(123 + gv, 113, 137 + gv, 119, H('#5a5a5a')); R.rect(123 + gv, 113, 137 + gv, 114, H('#8a8a8a'));
  if (golpe) for (let k = 0; k < 3; k++) { const r = 10 + k * 4 + (t - @A(66.35)) * 30; for (let a = -0.6; a < 0.6; a += 0.08) R.pset(ri(130 + Math.cos(a) * r), ri(116 + Math.sin(a) * r * 0.6), H('#fff0c8')); }
  { const ti = tramo(t, @A(65.9), @A(66.35)) * (1 - tramo(t, @A(66.45), @A(67.0))); const r = R.actor(EN.monjeEN, 96, 156, t, { dir: 1, sostiene: [lerp(110, 121, ti), lerp(110, 116, ti)], sonrisa: t > @A(66.4) });
    if (r.mano) { R.linea(r.mano[0], r.mano[1], r.mano[0] + 6, r.mano[1] - 3, H('#5a3a1e')); } }
  // el copista, sentado en la piedra con el códice en las rodillas, que escribe y pasa la hoja
  { const r = sentado(EN.monjeEN, 154, 146, t, { dir: 1, ropa: H('#c8902e'), sostiene: [172, 142] }); codMini(174, 144); if (t > @A(68.4) && t < @A(68.8)) R.linea(171, 139, 176, 137, H('#efe2c4')); else R.linea(172 + ri(Math.sin(t * 8) * 2), 140, 178, 134, H('#3a2a1e')); }
  // el monje del agua sube con su cántaro hasta la iglesia
  { const u = tramo(t, @A(64.8), @A(69.3)), x = ri(lerp(330, 238, u)); R.actor(EN.monjeEN, x, 162, t, { dir: -1, anda: u < 1, brazos: true }); cantaro(x + 7, 131, 10); }
};

// ═══ P15 · LA CELDA DEL MONJE (fondo local): el monje copia en su atril; entra Atom con un sello y en «exam» estampa un
// visto bueno verde en la página; el monje levanta la vista y sonríe ═══
const b15F = () => {
  enluc(0, 0, 319, 126, RAM('#3a2418', '#54362a', '#6e4a36', '#8a6244', '#a87e58'), 151, (x, y) => Math.max(0, 1 - Math.hypot(x - 270, y - 140) / 220) * 1.6 - 0.6);
  // las bolsas de cuero de los manuscritos colgadas de sus clavos
  for (const [x, y, w, h] of [[20, 30, 16, 24], [42, 34, 14, 20], [62, 28, 18, 28]]) { R.rect(x + w / 2 - 1, y - 6, x + w / 2 + 1, y - 4, K); R.linea(x + 2, y, x + w / 2, y - 5, H('#3a2214')); R.linea(x + w - 2, y, x + w / 2, y - 5, H('#3a2214'));
    R.rect(x, y, x + w, y + h, K); for (let j = y + 1; j < y + h; j++) for (let i = x + 1; i < x + w; i++) R.pset(i, j, rampa(RAM('#3a1e10', '#5a3018', '#7a4422', '#9a5a30'), 2.2 - (i - x) / w + (hh(i >> 1, j >> 1, 152) - 0.5) * 0.6 + ((j - y) % 6 === 0 ? -0.6 : 0), i, j)); R.rect(x + 2, y + 4, x + w - 2, y + 4, H('#c8a040')); }
  // la ventanita en arco con las ambas al anochecer
  R.disco(222, 36, 18, K); R.rect(204, 30, 240, 86, K); for (let y = 31; y < 86; y++) for (let x = 205; x < 240; x++) R.pset(x, y, rampa(CI14, (y - 31) / 9, x, y));
  for (let y = 18; y < 36; y++) for (let x = 205; x < 240; x++) if (Math.hypot(x - 222, y - 36) < 17) R.pset(x, y, rampa(CI14, 0.2 + (y - 18) / 30, x, y));
  for (let x = 205; x < 240; x++) { const yt = 66 + ri(Math.abs(Math.sin(x * 0.15)) * 6); for (let y = yt; y < 86; y++) R.pset(x, y, rampa(RAM('#2a2040', '#3a2e54', '#4a3c64'), 1.5 + (y - yt) / -10 + 1, x, y)); }
  for (let y = 86; y < 92; y++) R.rect(200, y, 244, y, rampa(RAM('#5a3a2a', '#7a5238', '#9a6e4a'), 2.5 - (y - 86) * 0.3, 0, y));
  // el suelo de tierra y la estera tejida; la cruz de mano en su soporte y el candil en el suelo
  tierra(0, 126, 319, 179, RAM('#3a2418', '#54362a', '#6e4a36', '#8a6244', '#a87e58'), 153, (x, y) => Math.max(0, 1 - Math.hypot(x - 270, y - 150) / 160) * 1.2 - 0.4);
  estera(30, 148, 290, 174, H('#c8a05a'), H('#8a5a2a'), H('#e0c080'));
  for (const [i, j] of [[0, 0], [0, -1], [0, -2], [0, -3], [0, -4], [0, -5], [-1, -4], [1, -4], [-2, -4], [2, -4], [-1, -6], [1, -6], [0, -7]]) R.pset(296 + i, 116 + j, H('#d8a840')); R.rect(294, 117, 298, 126, H('#5a3a22'));
  candil(270, 160);
  // el nicho con libros envueltos, el bastón de oración apoyado, el cesto mesob y el tintero de cuerno con sus cálamos
  { R.rect(120, 44, 172, 88, K); for (let y = 45; y < 88; y++) for (let x = 121; x < 172; x++) R.pset(x, y, rampa(RAM('#1e120c', '#2e1e14', '#3e2a1c'), 1.4 + (x - 121) / 60 + (hh(x >> 1, y >> 1, 156) - 0.5) * 0.4, x, y)); R.disco(146, 46, 26, K);
    for (let y = 22; y < 46; y++) for (let x = 121; x < 172; x++) if (Math.hypot(x - 146, y - 46) < 25) R.pset(x, y, rampa(RAM('#1e120c', '#2e1e14', '#3e2a1c'), 1.2 + (hh(x >> 1, y >> 1, 157) - 0.5) * 0.4, x, y));
    for (let k = 0; k < 4; k++) { const y = 87 - k * 8, x0 = 126 + (k % 2) * 4; R.rect(x0, y - 7, x0 + 38, y, K); for (let j = y - 6; j < y; j++) for (let i = x0 + 1; i < x0 + 38; i++) R.pset(i, j, rampa([H('#5a2e18'), H('#7a4222'), H('#9a5a30'), H('#b8763e')], 2 - (j - y + 6) * 0.3 + (hh(i >> 2, k, 158) - 0.5), i, j)); R.rect(x0 + 18, y - 7, x0 + 20, y, H('#c8a040')); } }
  R.linea(304, 92, 300, 176, K); R.linea(305, 92, 301, 176, H('#8a5a30')); R.rect(296, 88, 312, 91, K); R.rect(297, 88, 311, 90, H('#c8a040'));
  { const x = 40, y = 158; for (let j = 0; j < 16; j++) { const w = 12 - ri(Math.abs(j - 8) * 0.6); for (let i = -w; i <= w; i++) R.pset(x + i, y - j, Math.abs(i) === w ? K : (Math.floor(j / 3) % 3 === 0 ? H('#c8302a') : Math.floor(j / 3) % 3 === 1 ? H('#e8c050') : H('#2a6a3a'))); } R.poligono([[x - 8, y - 16], [x, y - 24], [x + 8, y - 16]], K); R.poligono([[x - 6, y - 17], [x, y - 22], [x + 6, y - 17]], H('#e8c050')); }
  R.linea(104, 146, 112, 141, K); R.linea(104, 147, 112, 142, H('#e8dcc0')); for (let k = 0; k < 3; k++) R.linea(98 + k * 2, 148, 108 + k * 2, 136, H('#c8a860'));
  // el atril bajo (de madera tallada) donde va el códice
  R.rect(116, 142, 206, 150, K); madera(117, 143, 205, 149, RAM('#3a1e10', '#5a3018', '#7a4422', '#9a5a30'), 154, 3); for (const x of [124, 196]) R.rect(x, 150, x + 4, 162, H('#3a1e10'));
};
const b15 = (t) => {
  capa('b15', b15F);
  const lx = 287, ly = 157; llama(lx, ly, t, 26); R.halo(160, 120, 70, [H('#4a2a18'), H('#6a4022')], 0.15);
  for (let k = 0; k < 8; k++) { const u = (t * 0.12 + hh(k, 1, 155)) % 1; R.pset(ri(140 + hh(k, 2, 155) * 100 + Math.sin(t + k) * 4), ri(60 + u * 70), H('#e8c890')); }
  // el monje copia sentado tras el atril; al sello levanta la vista y sonríe
  const sella = t > @A(70.4), mira = t > @A(70.7);
  const rm = sentado(EN.monjeEN, 92, 150, t, { dir: 1, ropa: H('#c8902e'), sostiene: !mira ? [126 + ri(Math.sin(t * 7) * 2), 132] : [118, 138], sonrisa: mira, sorpresa: sella && !mira });
  if (rm.mano && !mira) R.linea(rm.mano[0], rm.mano[1], rm.mano[0] + 5, rm.mano[1] - 6, H('#3a2a1e'));
  T.d_codice(R, 160, 142, { abierto: 1, escala: 2, t, semilla: 5 });
  // la marca verde del sello en la página derecha
  if (sella) { const p = pop(t, @A(70.42), 0.3); R.halo(176, 116, 16 + p * 6, [H('#3a8a3a'), H('#a0f0a0')], 0.35); T.visto(R, 166, ri(108 - p * 2), 2); if (t < @A(71.6)) chispas(176, 112, 34, 18, t, 8, H('#e0ffe0'), 9); }
  // ATOM entra con un sello de madera, lo estampa en «exam» y guiña el ojo
  const ent = ease(tramo(t, @A(69.45), @A(70.15))), ax = ri(lerp(350, 232, ent)), golpe = tramo(t, @A(70.15), @A(70.42)), sube = tramo(t, @A(70.5), @A(70.9));
  const a = AT.atom(R, ax, 172, t, { s: 2, dir: -1, pose: ent < 1 ? 'camina' : 'sostiene', cara: t > @A(71.5) ? 'guino' : 'sonrisa' });
  if (a && a.mano) { const sx = ri(lerp(a.mano[0], 184, golpe * (1 - sube))), sy = ri(lerp(a.mano[1], 116, golpe * (1 - sube)));
    R.rect(sx - 2, sy - 10, sx + 2, sy - 2, K); R.rect(sx - 1, sy - 9, sx + 1, sy - 2, H('#8a5a30')); R.disco(sx, sy - 11, 3, K); R.disco(sx, sy - 11, 2, H('#a87040')); R.rect(sx - 6, sy - 2, sx + 6, sy + 2, K); R.rect(sx - 5, sy - 1, sx + 5, sy + 1, H('#6a3e20')); R.rect(sx - 5, sy + 2, sx + 5, sy + 2, H('#3a9a3a')); }
};

// ═══ EL RODAJE ═══
const año = (t) => t < @V(9.8) ? 1773 : t < @V(17.58) ? 1774 : t < @V(24.56) ? ri(lerp(1774, 1786, tramo(t, @V(17.8), @V(24.3)))) : t < @V(29.88) ? ri(lerp(1786, 1794, tramo(t, @V(24.8), @V(29.6)))) : t < @A(43.104) ? 1821 : t < @A(47.5) ? ri(lerp(1821, 1886, tramo(t, @A(43.3), @A(47.2)))) : 1886;
const efectos = [[@V(0.4), 'ola'], [@V(1.4), 'pajaros'], [@V(2.4), 'pasos'], [@V(5.9), 'pasos'], [@V(7.75), 'papel'], [@V(8.0), 'palmada'], [@V(9.9), 'carro'], [@V(11.3), 'puerta'], [@V(12.85), 'publico'],
  [@V(15.2), 'pop'], [@V(16.6), 'tic'], [@V(17.9), 'pasos'], [@V(22.5), 'tic'], [@V(25.9), 'pop'], [@V(29.0), 'golpecito'], [@V(30.1), 'carro'], [@V(31.9), 'campana'], [@V(34.1), 'puerta'],
  [@V(35.95), 'whoosh'], [@V(36.9), 'papel'], [@V(37.6), 'lapiz'], [@V(39.6), 'maquina'], [@V(41.8), 'brillo'], [@A(46.4), 'golpecito'], [@A(47.7), 'pasos'],
  [@A(50.6), 'pop'], [@A(53.1), 'papel'], [@A(54.1), 'brillo'], [@A(55.2), 'papel'], [@A(58.2), 'brillo'], [@A(59.4), 'papel'], [@A(62.95), 'brillo'], [@A(66.4), 'campana'], [@A(68.5), 'papel'],
  [@A(69.6), 'pasos'], [@A(70.42), 'sello']];
T.rodar(E, R, [[0, b1], [@V(5.72), b2], [@V(9.80), b3], [@V(14.06), b4], [@V(17.58), b5], [@V(24.56), b6], [@V(29.88), b7], [@V(35.16), b8], [@V(39.16), b9],
  [@A(43.104), b10], [@A(47.50), b11], [@A(52.96), b12], [@A(58.84), b13], [@A(64.72), b14], [@A(69.38), b15]], { efectos, cartela: '1773', año });
'''

E['en-bruce'] = ('El regreso de Bruce', CAB, marcas(CUERPO))
