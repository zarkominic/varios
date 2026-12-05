# Borrador de escenas del ep50 (grupo S6): en-qumran (1952) y en-fechar (la PAUSA «fíjate» 4), con el movimiento ya hecho.
# Los instantes salen de las palabras de la voz inglesa (atomo/build/largo/ep50/linea.json): @Q(s) son segundos de
# en-qumran y @F(s) de en-fechar; en su escena se escriben como en('marca', f) (cueva, milik, fechas, fijate4) y en la otra
# como número (la pausa en-fechar congela planos de en-qumran con las MISMAS funciones: COMUN).
# en-fechar congela en su primer plano el ÚLTIMO fotograma de en-qumran (q18, el seminario, t = 100,70); el gris y la
# viñeta entran con un fundido de 0,35 s.
# Fondos locales (pintados en la escena, cada uno en su búfer): en-qumran planos 1, 3, 4, 6, 7, 9, 10, 12, 14, 15, 16, 17,
# 18 y 19 (el 14 lleva dentro el cielo de judea, recortado a la forma de un fragmento).
import re

E = {}

FR = {'Q': (('cueva', 1.5, 30.791, 32.0), ('milik', 32.228, 64.676, 65.0), ('fechas', 65.076, 100.469, 999)),
      'F': (('fijate4', 0.2, 45.459, 999),)}
ESC = {'Q': 'en-qumran', 'F': 'en-fechar'}


def marcas(id_, cuerpo):
    def sub(m):
        k, s = m.group(1), float(m.group(2))
        if ESC[k] != id_:
            return '%.3f' % s
        for marca, a, b, hasta in FR[k]:
            if s < hasta:
                return "en('%s', %.4f)" % (marca, (s - a) / (b - a))
    return re.sub(r'@([QF])\((-?[0-9.]+)\)', sub, cuerpo)

CAB_Q = r'''// en-qumran (frases 19–21; cartela «1952»). Diecinueve planos, cada uno con su corte en la palabra de la voz inglesa:
// 1 · «But the best was still to come» (fondo local: el campamento ta'amireh al amanecer): el beduino sale de la tienda con
//   la cuerda al hombro; el viejo sirve el café; el niño arrea las cabras; el camello rumia.  2 · «in the cliffs of Qumran»
//   (qumran·general {baja}): llegan; uno señala la cueva y el otro el mar; en «Ta'amireh» el tercero baja por la cuerda.
// 3 · «lowered themselves» (fondo local: la pared de marga de cerca): baja, entra en la cueva en «cave» y en «soft rock» se le
//   desmorona un canto.  4 · «found the floor» (fondo local, inserto: el suelo de cerca): la luz se abre en «thousands»; la
//   mano coge un pedacito «no bigger than a fingernail».  5 · «Imagine the dust» (qumran·cueva {haz}): baja el segundo y
//   levanta polvo; el calor; en «flashlight beam» el haz barre el suelo.  6 · «standing on a library» (fondo local: la
//   biblioteca escondida a la luz del candil): alguien guarda el último rollo y tapa la tinaja en «hid»; «2000»; en
//   «crumbled into confetti» todo se deshace en confeti.  7 · «Those scraps end up in Jerusalem» (GOLPE en «milik»; fondo
//   local: el museo por fuera): llega el jeep, se abre la puerta, suben las cajas de puros.  8 · «named Józef Milik» (qumran·
//   museo): levanta la cabeza en «Milik»; en «spends years» vuela el calendario (1952 → 1956).  9 · «moving fragments with
//   tweezers» (fondo local, inserto: el tapete): un trozo no encaja («X»); la tapa de la caja sin foto, «?»; el bueno entra.
// 10 · «And one day» (fondo local: el rincón de Milik de noche): el reloj da vueltas y se para; Milik deja la caja de puros
//   y en «Aramaic letters» alza un trozo a la luz del flexo; GAG: el fragmento pegado en la frente de Atom.  11 · «he
//   recognizes sentences» (qumran·museo·mesa {encaja}): encajan y brillan; el códice etíope abierto, hilo de oro, «!».
// 12 · «he's holding the book of Enoch» (fondo local: junto al ventanal): Milik alza la placa; Atom le da el trozo de su
//   frente y encaja.  13 · «in copies someone read» (judea·escriba, 2.º uso): alguien lee en voz alta; un niño entra a
//   escuchar.  14 · «took more than 20 years» (fondo local: el estudio): estaciones, calendario, «20»; en «1976» cae el
//   libro.  15 · «what those scraps said» (judea·cielo, 2.º uso, dentro de la forma de un fragmento sobre la mesa): de sepia
//   a color; en «journey through the heavens» el ángel señala la puerta.  16 · «among the oldest manuscripts» (fondo local:
//   la línea del tiempo de la galería): la conservadora lleva el fragmento a la izquierda; «−200» en «200 BC».  17 · «late
//   invention» (fondo local: el archivo): Atom sella la ficha y abre los cinco cajones: el 2 vacío en «missing».  18 · «every
//   book of Enoch except one» (fondo local: el corcho): Atom luciérnaga pone cuatro piezas; «?» en «parables».  19 · «a
//   mysterious son of man» (fondo local: el seminario de hoy, ÚLTIMO PLANO: lo congela en-fechar): la figura de luz sin
//   cara en la pantalla; en «scholars still argue», discuten.'''
CAB_F = r'''// en-fechar (frase 22, PAUSA «fíjate» 4): planos de en-qumran congelados en gris azulado con viñeta (las mismas
// funciones) y Atom al doble, a color, con el perchero de las letras de moda (T.pausa 'letras').
// 1 · El seminario congelado (costura con el último fotograma de en-qumran; gris y viñeta en 0,35 s): entra Atom y saca un
//   fragmento en «scrap of parchment»: el reloj y la «?».  2 · La mesa de cristal: sube el perchero; en «changes over time
//   just like fashion» las letras cambian de traje.  3 · La sala del museo: «1000» en «thousands»; en «shape of a letter» la
//   órbita rodea una.  4 · El tapete: GAG: en «a photo from the 1980s» cae la foto de Atom de pequeño con hombreras, «1980».
// 5 · La cueva: «30»; en «carbon 14», «14» y la órbita de Atom; un hilo de su núcleo al fragmento.  6 · El campamento: la
//   cabra a color; en «skin», la hoja de pergamino; en «died», el reloj.  7 · Los acantilados: «2025» y la pantalla con la
//   red de puntos.  8 · La biblioteca escondida: la red aprende; en «named Enoch», el códice.  9 · La línea del tiempo: en
//   «even older» Atom empuja el fragmento más a la izquierda: «!».'''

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

AYUDAS = r'''
// ══ ayudas de pintura del grupo S6 (texturas con luz y sombra; todo en búfer salvo la vida) ══
// sillares: hiladas de piedra con juntas, luz arriba a la izquierda, sombra abajo a la derecha, motas y desconchones
const sillares = (x0, y0, x1, y1, bw, bh, ram, sem = 1) => {
  for (let y = y0; y <= y1; y++) { const f = Math.floor((y - y0) / bh), yy = (y - y0) % bh, off = (f & 1) ? bw >> 1 : 0;
    for (let x = x0; x <= x1; x++) { const c = Math.floor((x - x0 + off) / bw), xx = (x - x0 + off) % bw;
      let v = 1.7 + hh(c, f, sem) * 1.0 + (hh(x, y, sem + 1) - 0.5) * 0.7;
      if (hh(x >> 1, y >> 1, sem + 2) > 0.93) v -= 0.7;
      if (yy === 0 || xx === 0) v = 0.25; else if (yy === 1 || xx === 1) v += 0.7; else if (yy === bh - 1 || xx === bw - 1) v -= 0.6;
      R.pset(x, y, rampa(ram, v, x, y)); } } };
// madera en tablas (horizontales o verticales) con vetas, nudos y juntas de testa cada «largo» px
const madera = (x0, y0, x1, y1, ram, sem = 1, tb = 7, vert = false, largo = 0) => {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const a = vert ? x - x0 : y - y0, b = vert ? y - y0 : x - x0, k = Math.floor(a / tb), aa = a % tb;
    let v = 1.8 + hh(k, 0, sem) * 0.9 + Math.sin(b * 0.09 + Math.sin(b * 0.021 + k * 2.1) * 2.4 + aa * 0.8 + k) * 0.45;
    const nb = (hh(k, 3, sem) * 997) % 160, nd = Math.hypot(((b - nb) % 160) * 0.5, aa - tb / 2); if (nd < 2.2) v -= 1.0 - nd * 0.3;
    if (aa === 0) v = 0.2; else if (aa === 1) v += 0.5; else if (aa === tb - 1) v -= 0.4;
    if (largo && (b + ri(hh(k, 5, sem) * largo)) % largo === 0) v = 0.3;
    R.pset(x, y, rampa(ram, v, x, y)); } };
// tierra o arena con piedrecitas (luz arriba, sombra abajo) y matas secas
const tierra = (x0, y0, x1, y1, ram, sem = 1, n = 60, matas = true) => {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const v = 1.5 + (y - y0) / (y1 - y0 + 1) * 1.2 + (hh(x >> 2, y >> 1, sem) - 0.5) * 0.9 + (hh(x, y, sem + 1) - 0.5) * 0.45; R.pset(x, y, rampa(ram, v, x, y)); }
  for (let k = 0; k < n; k++) { const x = ri(x0 + hh(k, 1, sem) * (x1 - x0)), y = ri(y0 + 2 + hh(k, 2, sem) * (y1 - y0 - 3)), w = 1 + ri(hh(k, 3, sem) * 2 * (0.4 + (y - y0) / (y1 - y0 + 1)));
    for (let i = -w; i <= w; i++) { R.pset(x + i, y + 1, ram[0]); R.pset(x + i, y, ram[3]); if (w > 1 && Math.abs(i) < w) R.pset(x + i, y - 1, ram[4]); } }
  if (matas) for (let k = 0; k < n / 4; k++) { const x = ri(x0 + hh(k, 5, sem) * (x1 - x0)), y = ri(y0 + 4 + hh(k, 6, sem) * (y1 - y0 - 5));
    for (let j = 0; j < 5; j++) { R.pset(x - 2 + j, y - 1 - (j % 2), H('#6a7440')); R.pset(x - 2 + j, y - 2 - (j % 2) * 2, H('#98a060')); } R.linea(x - 3, y, x + 3, y, H('#4a4a2a')); }
};
// losas de piedra con juntas
const losas = (x0, y0, x1, y1, ram, sem = 1, lw = 26, lh = 8) => {
  for (let y = y0; y <= y1; y++) { const f = Math.floor((y - y0) / lh), yy = (y - y0) % lh, off = (f & 1) * (lw >> 1);
    for (let x = x0; x <= x1; x++) { const c = Math.floor((x + off) / lw), xx = (x + off) % lw;
      let v = 1.7 + hh(c, f, sem) * 0.9 + (hh(x, y, sem + 3) - 0.5) * 0.5 + (y - y0) / (y1 - y0 + 1) * 0.6;
      if (yy === 0 || xx === 0) v = 0.4; else if (yy === 1) v += 0.5;
      R.pset(x, y, rampa(ram, v, x, y)); } } };
// dentro de un arco (ventana o nicho): rectángulo con medio punto arriba
const enArco = (x0, x1, y0, y1) => { const r = (x1 - x0) / 2, cx = (x0 + x1) / 2, yc = y0 + r; return (x, y) => x >= x0 && x <= x1 && y <= y1 && (y >= yc || Math.hypot(x - cx, y - yc) <= r); };
const pintaArco = (x0, x1, y0, y1, fn) => { const d = enArco(x0, x1, y0, y1); for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (d(x, y)) fn(x, y); };
// el marco de piedra de un arco (luz a la izquierda, sombra a la derecha)
const marcoArco = (x0, x1, y0, y1, g, ram) => { const din = enArco(x0, x1, y0, y1), dout = enArco(x0 - g, x1 + g, y0 - g, y1 + 2);
  for (let y = y0 - g; y <= y1 + 2; y++) for (let x = x0 - g; x <= x1 + g; x++) if (dout(x, y) && !din(x, y)) { const l = x < (x0 + x1) / 2; let v = l ? 3 : 1.6; if (y > y1) v = 3.6; v += (hh(x, y, 4) - 0.5) * 0.6; R.pset(x, y, rampa(ram, v, x, y)); } };
// un ciprés (llama de verde oscuro con luces), un pino de copa ancha
const cipres = (x, yb, h, t = 0, a = 0) => { for (let j = 0; j < h; j++) { const u = j / h, w = Math.max(1, ri(Math.sin(Math.min(1, (1 - u) * 1.15) * Math.PI * 0.62) * h * 0.13)), s = ri(Math.sin(t * 1.3 + x) * a * u * u);
    for (let i = -w; i <= w; i++) { const c = i === -w || i === w ? H('#0e2014') : i < 0 && hh(x + i, j, 7) > 0.45 ? H('#3a6a34') : hh(x + i, j, 8) > 0.7 ? H('#2a4a28') : H('#1c3820'); R.pset(x + i + s, yb - j, c); } } };
const pino = (x, yb, w, t = 0) => { R.linea(x, yb, x - 1, yb - 22, H('#3a2a1c')); R.linea(x + 1, yb, x, yb - 22, H('#5a4028')); R.linea(x, yb - 14, x - 8, yb - 22, H('#3a2a1c'));
  for (let k = 0; k < 9; k++) { const cx = ri(x - w / 2 + hh(k, 1, x) * w + Math.sin(t * 0.9 + k) * 0.6), cy = ri(yb - 26 - hh(k, 2, x) * 12), r = 4 + ri(hh(k, 3, x) * 4); R.disco(cx, cy + 1, r, H('#1c3420')); R.disco(cx, cy, r - 1, H('#2c5030')); R.disco(cx - 1, cy - 1, Math.max(1, r - 3), H('#4a7a44')); } };
// lomos de libros en una balda (sin letras: bandas y nervios)
const libros = (x0, x1, yb, hmax, sem = 1) => { const COL = RAM('#7a2a2a', '#2a4a7a', '#3a6a3a', '#8a6a2a', '#5a3a6a', '#7a4a2a', '#2a5a5a', '#9a8a6a');
  let x = x0; for (let k = 0; x < x1 - 2; k++) { const w = 3 + ri(hh(k, 1, sem) * 4), h = ri(hmax * (0.62 + hh(k, 2, sem) * 0.38)), c = COL[ri(hh(k, 3, sem) * 7)], ce = Math.min(x + w, x1);
    if (hh(k, 4, sem) > 0.9 && w > 4) { for (let i = 0; i < h; i++) R.linea(x + i, yb, x + i + 2, yb - h + 2, c); x += w + 2; continue; }
    R.rect(x, yb - h, ce, yb, K); R.rect(x + 1, yb - h + 1, ce - 1, yb - 1, c); R.rect(x + 1, yb - h + 1, x + 1, yb - 1, mez(c, H('#ffffff'), 0.25)); R.rect(ce - 1, yb - h + 1, ce - 1, yb - 1, mez(c, K, 0.4));
    if (h > 8) { R.rect(x + 1, yb - h + 3, ce - 1, yb - h + 3, H('#d8b048')); R.rect(x + 1, yb - 3, ce - 1, yb - 3, H('#d8b048')); } x = ce + 1; } };
// una caja de puros (cerrada o abierta con algodón y fragmentos), sin letras: papel dorado y medallón
const puros = (x, y, w, h, abierta = false, sem = 1) => {
  R.rect(x, y, x + w, y + h, K); R.rect(x + 1, y + 1, x + w - 1, y + h - 1, H('#7a3a22')); R.rect(x + 1, y + 1, x + w - 1, y + 2, H('#9a5432')); R.rect(x + 1, y + h - 2, x + w - 1, y + h - 1, H('#5a2a18'));
  if (abierta) { R.rect(x + 2, y + 2, x + w - 2, y + h - 2, H('#e8e4dc')); for (let k = 0; k < (w * h) / 22; k++) R.pset(ri(x + 3 + hh(k, 1, sem) * (w - 6)), ri(y + 3 + hh(k, 2, sem) * (h - 6)), H('#c8c4bc'));
    for (let k = 0; k < Math.max(2, ri(w / 8)); k++) T.d_fragmento(R, ri(x + 6 + hh(k, 4, sem) * (w - 12)), ri(y + 5 + hh(k, 5, sem) * (h - 8)), { escala: 1, ancho: 4 + ri(hh(k, 6, sem) * 4), alto: 3 + ri(hh(k, 7, sem) * 2), semilla: sem * 10 + k, sombra: false }); }
  else { const bx = x + ri(w * 0.3); R.rect(bx, y + 1, bx + 3, y + h - 1, H('#d8b048')); R.rect(bx + 1, y + 1, bx + 1, y + h - 1, H('#f0d878')); R.disco(x + ri(w * 0.62), y + ri(h / 2), Math.max(2, ri(h / 4)), H('#c83a2a')); R.pset(x + ri(w * 0.62), y + ri(h / 2), H('#f0d878')); } };
// una placa de cristal con su cinta, reflejos y fragmentos debajo
const placa = (x0, y0, x1, y1, sem = 1, n = 6) => {
  for (let k = 0; k < n; k++) T.d_fragmento(R, ri(x0 + 8 + hh(k, 1, sem) * (x1 - x0 - 16)), ri(y0 + 7 + hh(k, 2, sem) * (y1 - y0 - 10)), { escala: 1, ancho: 5 + ri(hh(k, 3, sem) * 6), alto: 4 + ri(hh(k, 4, sem) * 3), semilla: sem * 13 + k });
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const e = x === x0 || x === x1 || y === y0 || y === y1, cin = x - x0 < 3 || x1 - x < 3 || y - y0 < 3 || y1 - y < 3;
    const p = R.pget(x, y); R.pset(x, y, e ? H('#3a4a52') : cin ? mez(p, H('#e0d4a8'), 0.75) : mez(p, H('#cfe6ee'), (x - y + 400) % 23 < 2 ? 0.55 : 0.16)); } };
// una nube de polvo que se abre (u 0–1)
const polvo = (cx, cy, u, n = 12, c = H('#d8c8a8'), sem = 5) => { if (u <= 0 || u >= 1) return; for (let k = 0; k < n; k++) { const a = hh(k, 1, sem) * Math.PI, r = u * (6 + hh(k, 2, sem) * 10); const x = ri(cx + Math.cos(a) * r * 1.6 * (k % 2 ? 1 : -1)), y = ri(cy - Math.sin(a) * r * 0.6); if (hh(k, 3, sem) > u * 0.9) { R.pset(x, y, c); R.pset(x + 1, y, c); if (u < 0.5) R.pset(x, y - 1, c); } } };
// motas que flotan en un haz de luz (caja)
const motas = (t, x0, y0, x1, y1, n, c = H('#fff4d0'), sem = 2) => { for (let k = 0; k < n; k++) { const x = ri(x0 + ((hh(k, 1, sem) * (x1 - x0) + Math.sin(t * 0.4 + k) * 6 + t * 2) % (x1 - x0))), y = ri(y0 + ((hh(k, 2, sem) * (y1 - y0) + t * (1 + hh(k, 3, sem) * 2)) % (y1 - y0))); if (Math.sin(t * 2 + k) > -0.3) R.pset(x, y, c); } };
// las pinzas en la mano canónica (brazo de sotana desde abajo a la derecha): la punta va a (px, py)
const pinzas = (px, py, manga = '#1e1c26') => { const wx = px + 26, wy = py - 4;
  T.brazo(R, wx + 40, 200, wx, wy, manga, -1, { codo: [wx + 30, ri(Math.min(194, wy + 30))] });
  R.linea(wx - 12, wy - 1, px, py, K); R.linea(wx - 12, wy + 1, px, py + 1, K); R.linea(wx - 12, wy, px + 1, py, H('#c8ccd4')); R.pset(wx - 10, wy - 1, H('#f0f4f8')); };
// la luz cálida de una lámpara (halo tramado) y su llama
const luzCalida = (x, y, r, t, f = 0.9) => R.halo(x, y, r + Math.sin(t * 11) * 0.8, [H('#5a3a20'), H('#8a5a2a'), H('#c88a3a'), H('#f0b860')], f);
'''

Q1 = r'''
// ══════════ EN-QUMRAN · frase 1 («cueva»): del campamento a la biblioteca hecha confeti ══════════
const C3 = RAM('#fbf8f0', '#e4e0dc', '#b8b4c0'), C3c = RAM('#fff0dc', '#f0d4c0', '#c8a8a8');
const ARENA = RAM('#7a5a3a', '#a07c52', '#c49c6c', '#dcbc8a', '#eed8aa');
// ── Q1 · el campamento ta'amireh al amanecer (FONDO LOCAL): la tienda de pelo de cabra, el fuego y el café, el camello
//    tumbado y las cabras; el beduino sale con la cuerda al hombro y se va hacia los acantilados; el viejo sirve el café ──
const TIENDA = [[152, 106], [186, 95], [222, 92], [256, 96], [286, 108]];
const techo = (x) => { for (let i = 0; i < TIENDA.length - 1; i++) { const [a, ya] = TIENDA[i], [b, yb] = TIENDA[i + 1]; if (x >= a && x <= b) { const u = (x - a) / (b - a); return ya + (yb - ya) * u + Math.sin(u * Math.PI) * 3; } } return 200; };
const fondoQ1 = () => {
  cieloT(0, 84, RAM('#3e6cb0', '#5e8cc4', '#8eb2d4', '#dcc8b4', '#f6c48e'), [252, 72, 80, 1.3]);
  R.halo(252, 70, 26, [H('#f6d0a0'), H('#fae0b4'), H('#fff0cc')], 1.1); R.disco(252, 70, 8, H('#ffe8b4')); R.disco(251, 69, 6, H('#fff8e4'));
  for (let x = 0; x < 320; x++) { const y0 = ri(62 + Math.sin(x * 0.031) * 5 + Math.sin(x * 0.11 + 1) * 2); for (let y = y0; y < 112; y++) R.pset(x, y, rampa(RAM('#8a7a9c', '#a090b0', '#b8a6bc', '#d4bcc0'), 2.7 - (y - y0) * 0.06 + (hh(x >> 2, y, 4) - 0.5) * 0.5, x, y)); }
  for (let y = 80; y < 92; y++) for (let x = 0; x < 160 - (y - 80) * 2; x++) { const g = hh(x >> 1, y, 9) > 0.93; R.pset(x, y, g ? H('#f4e4c8') : rampa(RAM('#5a7aa0', '#7a9ab8', '#9ab4c8'), 1 + (y - 80) * 0.12 + (hh(x >> 3, y, 3) - 0.5) * 0.6, x, y)); }
  for (let x = 0; x < 320; x++) { const ym = ri(92 + Math.sin(x * 0.022 + 0.5) * 8 + Math.sin(x * 0.083) * 4 - (x > 150 ? 0 : (150 - x) * 0.03)); const pend = Math.cos(x * 0.022 + 0.5) * 0.18 + Math.cos(x * 0.083) * 0.33;
    for (let y = ym; y < 130; y++) { let v = 2.1 + pend * 1.2 + Math.sin((y + x * 0.12) * 0.55) * 0.35 + (hh(x >> 1, y, 6) - 0.5) * 0.5 - (y - ym) * 0.012; if (y === ym) v = 3.6; R.pset(x, y, rampa(ARENA, v, x, y)); } }
  for (let k = 0; k < 14; k++) { const x = ri(10 + k * 23 + hh(k, 1, 31) * 10), y = ri(108 + hh(k, 2, 31) * 12); R.pset(x, y, H('#5a6a3a')); R.pset(x + 1, y, H('#7a8a4a')); R.pset(x, y - 1, H('#8a9a5a')); }
  tierra(0, 124, 319, 179, ARENA, 21, 90);
  // huellas y rodadas en la arena
  for (let k = 0; k < 18; k++) { const x = 30 + k * 9 + ri(Math.sin(k) * 3), y = 168 - ri(k * 0.9); R.pset(x, y, H('#a07c52')); R.pset(x + 1, y, H('#a07c52')); }
  // la tienda: paredes del fondo y laterales, el interior con alfombras y cojines, el techo combado y los vientos
  for (let x = 150; x <= 288; x++) { const y0 = ri(techo(x)); for (let y = y0; y <= 146; y++) { const abierta = x > 172 && x < 266 && y > y0 + 6;
      const tira = Math.floor((x + (y > y0 + 6 ? 0 : 2)) / 5) % 3, v = (abierta ? 0.35 : 1.3) + tira * 0.45 + ((x * 3 + y * 5) % 7 === 0 ? -0.4 : 0) + (y === y0 ? 1.2 : 0) + (hh(x, y, 2) - 0.5) * 0.4;
      R.pset(x, y, rampa(RAM('#140e0c', '#221a16', '#30261e', '#40342a', '#5a4a3a'), v, x, y)); }
    R.pset(x, ri(techo(x)) - 1, K); if (x > 172 && x < 266) { const fl = ri(techo(x)) + 6 + (hh(x >> 2, 1, 3) > 0.5 ? 1 : 0); R.pset(x, fl, K); R.pset(x, fl - 1, H('#4a3e32')); } }
  R.rect(178, 136, 262, 146, H('#7a1c1c')); for (let x = 178; x <= 262; x++) for (let y = 136; y <= 146; y++) { const d = (Math.abs((x - 220) % 12 - 6) + Math.abs(y - 141)) % 6; if (d === 0) R.pset(x, y, H('#e8b448')); else if (d === 3) R.pset(x, y, H('#2a3a6a')); if (y === 136 || y === 146) R.pset(x, y, H('#e8d4a0')); }
  for (const [cx, c] of [[186, '#c86a2a'], [200, '#3a6a4a'], [244, '#a83a3a'], [256, '#c8a03a']]) { R.rect(cx - 6, 128, cx + 6, 136, K); R.rect(cx - 5, 129, cx + 5, 135, H(c)); R.rect(cx - 5, 129, cx + 5, 130, mez(H(c), H('#ffffff'), 0.3)); }
  R.rect(226, 124, 240, 136, K); R.rect(227, 125, 239, 135, H('#6a4a2a')); R.rect(227, 129, 239, 129, H('#c8a040')); R.pset(233, 131, H('#e8d070'));
  for (const [px, py] of TIENDA) { R.linea(px, py, px, 147, K); R.linea(px + 1, py + 1, px + 1, 147, H('#6a5038')); }
  for (const [a, b, c, d] of [[152, 106, 130, 150], [286, 108, 308, 150], [186, 95, 170, 104], [256, 96, 270, 104]]) { R.linea(a, b, c, d, H('#9a8a6a')); R.rect(c - 1, d - 2, c + 1, d, H('#5a3a22')); }
  // odres y tinajas junto a la tienda, rollos de cuerda
  for (const x of [292, 302]) { R.disco(x, 144, 5, K); R.disco(x, 144, 4, H('#a86a3a')); R.disco(x - 1, 142, 2, H('#c8905a')); R.rect(x - 2, 136, x + 2, 139, K); R.rect(x - 1, 137, x + 1, 139, H('#a86a3a')); }
  R.disco(160, 150, 5, K); R.disco(160, 150, 4, H('#b8986a')); R.disco(160, 150, 2, H('#8a6a44')); R.disco(160, 150, 1, K);
  // el hogar: piedras en corro y ceniza
  for (let k = 0; k < 9; k++) { const a = k / 9 * Math.PI * 2, x = ri(128 + Math.cos(a) * 9), y = ri(160 + Math.sin(a) * 3); R.rect(x - 1, y - 1, x + 1, y + 1, K); R.pset(x, y - 1, H('#9a8a7a')); R.pset(x, y, H('#6a5a4a')); }
  R.rect(122, 159, 134, 161, H('#4a4440')); R.rect(124, 160, 132, 160, H('#8a7a6a'));
  // la bandeja con las tacitas
  R.rect(112, 164, 124, 166, K); R.rect(113, 164, 123, 165, H('#c8a040')); for (const x of [115, 119]) { R.rect(x, 162, x + 2, 164, K); R.pset(x + 1, 163, H('#f0e8d8')); }
};
// una silueta rellena con contorno (dentro(x, y)), luz arriba y sombra abajo
const forma = (x0, y0, x1, y1, dentro, ram) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { if (!dentro(x, y)) continue;
  const b = !dentro(x - 1, y) || !dentro(x + 1, y) || !dentro(x, y - 1) || !dentro(x, y + 1); if (b) { R.pset(x, y, K); continue; }
  const arriba = !dentro(x, y - 2), abajo = !dentro(x, y + 2); R.pset(x, y, arriba ? ram[2] : abajo ? ram[0] : (hh(x, y, 3) > 0.85 ? ram[0] : ram[1])); } };
// el camello tumbado, que rumia y mueve la cola
const camello = (x, y, t) => { const m = Math.sin(t * 5) > 0 ? 1 : 0, C = RAM('#7a5228', '#a8783e', '#d0a464');
  const E2 = (cx, cy, rx, ry) => (px, py) => ((px - cx) / rx) ** 2 + ((py - cy) / ry) ** 2 <= 1;
  const cuerpo = E2(x, y - 7, 17, 7), giba = E2(x - 2, y - 14, 8, 6), pata1 = E2(x - 9, y - 1, 6, 2), pata2 = E2(x + 9, y - 1, 6, 2);
  const cuello = (px, py) => { const u = (y - 9 - py) / 13; if (u < 0 || u > 1) return false; const cx = x + 13 + u * 8; return Math.abs(px - cx) <= 2.4; };
  const cabeza = (px, py) => px >= x + 19 && px <= x + 29 + (py > y - 22 ? 0 : -2) && py >= y - 26 && py <= y - 19;
  forma(x - 20, y - 28, x + 32, y + 2, (px, py) => cuerpo(px, py) || giba(px, py) || pata1(px, py) || pata2(px, py) || cuello(px, py) || cabeza(px, py), C);
  for (let i = -8; i <= 4; i++) { const yy = ri(y - 14 - Math.sqrt(Math.max(0, 1 - ((i + 2) / 9) ** 2)) * 5); R.pset(x + i, yy + 2, H('#9a2a2a')); R.pset(x + i, yy + 3, H('#9a2a2a')); R.pset(x + i, yy + 4, i % 2 ? H('#e8b448') : H('#9a2a2a')); }
  R.pset(x + 24, y - 24, K); R.pset(x + 21, y - 27, K); R.pset(x + 20, y - 27, C[0]); R.rect(x + 26, y - 19 + m, x + 29, y - 19 + m, K);
  R.pset(x - 18, y - 9 + (Math.sin(t * 3) > 0.6 ? -1 : 0), K); R.pset(x - 19, y - 8, K); R.pset(x - 19, y - 7, C[0]); };
const dallah = (x, y, a = 0) => { R.rect(x - 3, y - 7, x + 3, y, K); R.rect(x - 2, y - 6, x + 2, y - 1, H('#c89a3a')); R.pset(x - 2, y - 6, H('#f0d070')); R.rect(x - 1, y - 9, x + 1, y - 7, H('#c89a3a')); R.pset(x, y - 10, K);
  const s = a > 0.5 ? 1 : 0; R.linea(x + 3, y - 5, x + 6, y - 8 + s * 3, K); R.linea(x + 3, y - 4, x + 6, y - 7 + s * 3, H('#a87a2a')); };
const q1 = (t) => {
  capa('q1', fondoQ1);
  nubes(t, [0, 0, 319, 58], C3c, [[20, 30, 40, 2.2], [170, 22, 30, 1.4], [260, 44, 52, 3.0], [90, 50, 26, 2.6]]);
  for (let k = 0; k < 3; k++) pajaro(ri(60 + k * 18 + t * 9) % 340, 34 + k * 5 + ri(Math.sin(t + k) * 2), t, H('#3a3040'), k);
  camello(56, 150, t);
  cabra(ri(232 + Math.sin(t * 0.5) * 3), 172, t, -1); cabra(ri(28 + t * 2.4), 166, t, 1, RAM('#2a2420', '#4a3e34', '#e8e0d0'));
  // el beduino sale de la tienda con la cuerda al hombro y se va hacia los acantilados
  const u = ease(tramo(t, @Q(2.1), @Q(5.3))), bx = ri(lerp(212, 84, u));
  const b = R.actor(EN.beduinoEN, bx, 148 + ri(u * 6), t, { dir: u > 0 ? -1 : 1, anda: u > 0 && u < 1, sostiene: true, sonrisa: u <= 0 });
  if (b && b.mano) { const [mx, my] = b.mano; R.disco(mx, my - 2, 5, K); R.disco(mx, my - 2, 4, H('#b8986a')); R.disco(mx, my - 2, 2, H('#7a5a3a')); R.disco(mx, my - 2, 1, K); R.pset(mx - 3, my - 4, H('#e0c890')); }
  // el viejo, sentado en la estera, sirve el café en «1952»
  const sirve = tramo(t, @Q(3.7), @Q(4.9)), a = sentado(EN.aldeanoEN, 96, 152, t, { dir: 1, sostiene: [112 + ri(sirve > 0 && sirve < 1 ? 2 : 0), 150], habla: t < @Q(3.4) && parp(t, 8), ropa: H('#c8b48a') });
  if (a && a.mano) { const [mx, my] = a.mano; dallah(mx + 2, my + 3, sirve > 0 && sirve < 1 ? 1 : 0); if (sirve > 0.1 && sirve < 0.9) for (let j = 0; j < 7; j++) if ((j + ri(t * 20)) % 3) R.pset(mx + 8, my - 2 + j + 3, H('#5a3010')); }
  // el fuego y el humo
  { const f = Math.sin(t * 13) + Math.sin(t * 7.3) * 0.6; R.halo(128, 158, 14 + f, [H('#8a5a3a'), H('#c88a4a'), H('#f0b860')], 0.7);
    for (let i = -3; i <= 3; i++) { const hgt = 4 + ri((3 - Math.abs(i)) * 1.5 + Math.sin(t * 15 + i * 2) * 1.5); for (let j = 0; j < hgt; j++) R.pset(128 + i + ri(Math.sin(t * 9 + j) * 0.6), 159 - j, j < 2 ? H('#fff4c0') : j < hgt - 2 ? H('#ffb030') : H('#e0581c')); }
    for (let k = 0; k < 10; k++) { const s = (t * 0.5 + k / 10) % 1, x = ri(128 + Math.sin(s * 6 + k) * 3 + s * 14), y = ri(150 - s * 70); if (y > 0) R.pset(x, y, mez(H('#c8c0b8'), H('#8eb2d4'), s)); if (s < 0.5) R.pset(x + 1, y, H('#d8d0c8')); } }
  // el niño con su vara arrea las cabras
  const nx = ri(4 + ease(tramo(t, 0.4, @Q(5.4))) * 34), n = R.actor(EN.ninoEN, nx, 174, t, { dir: 1, anda: t < @Q(5.4), sostiene: true });
  if (n && n.mano) { const [mx, my] = n.mano; R.linea(mx - 2, my + 6, mx + 6, my - 10, K); R.linea(mx - 1, my + 6, mx + 7, my - 10, H('#8a6a3a')); }
  cabra(ri(nx + 30 + Math.sin(t * 2) * 2), 176, t, 1); cabra(ri(nx + 52), 172, t, 1, RAM('#2a2420', '#6a5a4a', '#a89880'));
};
// ── Q2 · los acantilados de Qumrán (qumran·general {baja}): llegan los dos; uno señala la cueva en «Qumran», el otro
//    el mar en «Dead Sea»; en «Ta'amireh» el tercero empieza a bajar por la cuerda y las piedrecitas caen ──
const q2 = (t) => {
  const baja = ease(tramo(t, @Q(8.4), @Q(10.6))) * 0.8, o = { baja };
  T.qumran(R, t, o);
  const u = ease(tramo(t, @Q(5.7), @Q(6.9))), x1 = ri(lerp(-16, 74, u)), v = ease(tramo(t, @Q(5.9), @Q(7.4))), x2 = ri(lerp(-40, 42, v));
  const mar = t > @Q(7.1) && t < @Q(8.4), arriba = t > @Q(8.5);
  R.actor(EN.aldeanoEN, x2, 153, t, { dir: mar ? -1 : 1, anda: v > 0 && v < 1, dedo: mar, habla: mar && parp(t, 9), sorpresa: t > @Q(9.7), ropa: H('#c8b48a') });
  R.actor(EN.beduinoEN, x1, 150, t, { dir: 1, anda: u > 0 && u < 1, dedo: (t > @Q(6.3) && t < @Q(7.4)) || arriba, habla: t > @Q(6.3) && t < @Q(7.0) && parp(t, 9), sonrisa: arriba });
  if (t > @Q(6.3)) AT.anillo(R, 185, 83, 18, 14, t, tramo(t, @Q(6.3), @Q(6.9)) * (1 - tramo(t, @Q(8.0), @Q(8.3))));
  T.qumranDelante(R, t, o);
};
// ── Q3 · la pared de marga de cerca (FONDO LOCAL): baja por la cuerda en «lowered», entra en la cueva en «cave» y en
//    «soft rock» se le desmorona un canto bajo el pie; a la izquierda, el vacío: la llanura, el mar Muerto y Moab ──
const borde = (y) => 84 + Math.sin(y * 0.045) * 7 + Math.sin(y * 0.19 + 1) * 3;
const BOCA = [214, 104, 30, 25], LABIO = [];
const fondoQ3 = () => {
  cieloT(0, 66, RAM('#4a80c8', '#6a9cd4', '#94bede', '#c4d8e4'), null);
  for (let x = 0; x < 140; x++) { const y0 = ri(58 + Math.sin(x * 0.05) * 4 + Math.sin(x * 0.13) * 2); for (let y = y0; y < 76; y++) R.pset(x, y, rampa(RAM('#9a8ab0', '#b0a0c0', '#c8b8cc'), 2 - (y - y0) * 0.04 + (hh(x >> 2, y, 3) - 0.5) * 0.4, x, y)); }
  for (let y = 74; y < 102; y++) for (let x = 0; x < 140; x++) { const g = hh(x >> 1, y >> 1, 9) > 0.95; R.pset(x, y, g ? H('#eaf2f4') : rampa(RAM('#3a6a98', '#5a8ab0', '#7aa6c4', '#a4c4d4'), 1 + (y - 74) * 0.08 + (hh(x >> 3, y, 3) - 0.5) * 0.7, x, y)); }
  for (let y = 100; y < 104; y++) for (let x = 0; x < 140; x++) R.pset(x, y, rampa(RAM('#d8d4c8', '#eeeae0', '#ffffff'), 1 + hh(x, y, 4), x, y));
  for (let y = 104; y < 180; y++) for (let x = 0; x < 140; x++) R.pset(x, y, rampa(RAM('#a08a6a', '#b8a080', '#ccb494', '#dcc8a8'), 1.4 + (y - 104) * 0.02 + (hh(x >> 2, y >> 1, 5) - 0.5) * 0.9, x, y));
  for (let k = 0; k < 6; k++) { const x = 20 + k * 7, y = 118 + (k % 2) * 3; R.rect(x, y, x + 4, y + 2, H('#8a7a62')); R.rect(x, y, x + 4, y, H('#e0d0b0')); }
  for (let k = 0; k < 16; k++) { const x = ri(6 + hh(k, 1, 8) * 70), y = ri(130 + hh(k, 2, 8) * 44); R.pset(x, y, H('#6a7a4a')); R.pset(x + 1, y, H('#7a8a52')); R.pset(x, y - 1, H('#8a9a5a')); }
  R.linea(0, 150, 70, 132, H('#c8b89a')); R.linea(0, 151, 70, 133, H('#a08a6a'));
  const MARGA = RAM('#8a6a4a', '#b0906a', '#ccb08a', '#e0caa4', '#f2e2c4');
  for (let y = 0; y < 180; y++) { const e = ri(borde(y)); for (let x = Math.max(0, e); x < 320; x++) {
      const banda = Math.floor((y + x * 0.06 + Math.sin(x * 0.03) * 3) / 9), g = Math.sin(x * 0.33 + Math.sin(y * 0.03) * 2 + banda * 0.4);
      let v = 2.2 + (hh(banda, 1, 3) - 0.5) * 1.5 + (banda % 4 === 1 ? -0.5 : 0) + (g > 0.86 ? -1.1 : g > 0.62 ? 0.6 : 0) + (hh(x, y, 5) - 0.5) * 0.55 + ((y + x * 0.06) % 9 < 1 ? -0.5 : 0);
      if (x > 274 && y < 48) v = 2.3 + (hh(x >> 3, y >> 3, 3) - 0.5) * 0.3 + (hh(x, y, 5) - 0.5) * 0.3;
      if (x - e < 1) v = 0; else if (x - e < 3) v = 3.8;
      R.pset(x, y, rampa(MARGA, v, x, y)); } }
  // repisas con su sombra, agujeros, matas en las grietas
  for (const [x0, x1, y] of [[120, 168, 46], [240, 300, 148], [100, 150, 160], [262, 310, 72]]) { R.linea(x0, y, x1, y, H('#f4e6cc')); R.linea(x0, y + 1, x1, y + 1, H('#6a4a30')); for (let x = x0; x <= x1; x++) if (hh(x, y, 2) > 0.5) R.pset(x, y + 2, H('#8a6a4a')); }
  for (const [cx, cy, r] of [[136, 120, 3], [290, 96, 4], [252, 166, 2], [118, 76, 2]]) { R.disco(cx, cy, r + 1, H('#6a4a30')); R.disco(cx, cy, r, H('#2a1c14')); R.pset(cx - 1, cy - r - 1, H('#f4e6cc')); }
  for (const [x, y] of [[150, 44], [256, 146], [108, 158]]) { for (let j = 0; j < 4; j++) { R.pset(x - 2 + j, y - 1 - (j % 2), H('#5a6a3a')); R.pset(x - 2 + j, y - 3 - (j % 2), H('#8a9a5a')); } }
  // la boca de la cueva 4: penumbra que se hunde, borde mordido, el suelo de pedacitos que asoma
  const [cx, cy, rx, ry] = BOCA;
  for (let y = cy - ry - 3; y <= cy + ry + 3; y++) for (let x = cx - rx - 3; x <= cx + rx + 3; x++) {
    const ang = Math.atan2(y - cy, x - cx), rr = 1 + Math.sin(ang * 7) * 0.05 + (hh(ri(ang * 20), 1, 6) - 0.5) * 0.08, d = Math.hypot((x - cx) / rx, (y - cy) / ry) / rr;
    if (d < 0.9) { let v = 0.25 + (1 - d) * 1.1 + (hh(x, y, 7) - 0.5) * 0.3; if (y > cy + ry * 0.55) v += 0.6; const p = rampa(RAM('#0c0806', '#1c140e', '#2e2218', '#423222'), v, x, y);
      R.pset(x, y, y > cy + ry * 0.6 && hh(x, y, 11) > 0.86 ? H('#8a7458') : p); }
    else if (d < 1.06) { const c = (x - cx) + (y - cy) * 0.5 < 0 ? H('#f6ead2') : H('#6a4a30'); R.pset(x, y, d < 0.96 ? K : c); if (y > cy + ry * 0.62) LABIO.push([x, y, d < 0.96 ? K : c]); } }
  for (let k = 0; k < 10; k++) { const x = ri(cx - 20 + k * 4), y = cy + ry - 1 + ri(hh(k, 1, 4) * 2); R.rect(x, y, x + 2, y + 1, H('#b0906a')); R.pset(x, y, H('#f2e2c4')); LABIO.push([x, y, H('#f2e2c4')], [x + 1, y, H('#b0906a')], [x + 2, y, H('#b0906a')], [x, y + 1, H('#b0906a')], [x + 1, y + 1, H('#8a6a4a')], [x + 2, y + 1, H('#8a6a4a')]); }
};
const lagartija = (x, y, t, dir = 1) => { const c = H('#7a7a5a'), X = (i) => ri(x + i * dir), m = Math.floor(t * 12) % 2; for (let i = -4; i <= 3; i++) R.pset(X(i), y + (i < -2 ? (m ? 1 : -1) : 0), i > 1 ? H('#9a9a6a') : c); R.pset(X(3), y - 1, K); R.pset(X(-1), y - 1 - m, c); R.pset(X(1), y + 1 + m, c); R.pset(X(-2), y + 1 - m, c); };
const q3 = (t) => {
  capa('q3', fondoQ3);
  nubes(t, [0, 0, 120, 56], C3, [[0, 26, 34, 2.6], [120, 40, 26, 1.8], [220, 16, 30, 3.2]]);
  for (let k = 0; k < 4; k++) { const x = ri((20 + k * 31 + t * (14 + k * 3)) % 90), y = ri(30 + k * 9 + Math.sin(t * 2 + k) * 4); if (x < borde(y) - 4) pajaro(x, y, t, H('#2a2430'), k); }
  // la cuerda (se tensa y se mece con el que baja)
  const d1 = ease(tramo(t, @Q(10.1), @Q(11.7))), ent = ease(tramo(t, @Q(11.85), @Q(12.55)));
  const pieY = ri(lerp(64, 126, d1) + Math.sin(ent * Math.PI) * -4), px = ri(lerp(181, 206, ent)), sw = Math.sin(t * 2.4) * (1 - ent) * 1.2;
  for (let y = 0; y < 132; y++) { const x = ri(189 + sw * (y / 132) + (y > pieY - 20 && ent > 0 ? (px - 181) * Math.max(0, (y - 60) / 72) * (1 - ent) : 0)); R.pset(x, y, (y >> 1) % 2 ? H('#c8a870') : H('#8a6a40')); R.pset(x + 1, y, K); }
  lagartija(ri(262 - tramo(t, @Q(10.8), @Q(12.4)) * 18), ri(150 - tramo(t, @Q(10.8), @Q(12.4)) * 26), t, -1);
  const patada = t > @Q(12.9) && t < @Q(13.3);
  R.actor(EN.beduinoEN, px, pieY, t, { dir: 1, brazos: ent < 0.7, anda: ent > 0 && ent < 1, dedo: t > @Q(13.4), sorpresa: t > @Q(13.5), salto: patada ? 2 : 0 });
  for (const [x, y, c] of LABIO) R.pset(x, y, c);
  // el canto blando que se desmorona en «soft rock» y las piedrecitas que caen al bajar
  if (t > @Q(12.95)) { const s = t - @Q(12.95); for (let k = 0; k < 9; k++) { const x = ri(236 + k * 1.5 + s * (4 + k)), y = ri(128 + s * s * 90 + k * 2); if (y < 180) { R.rect(x, y, x + 1 + (k % 2), y + 1, H('#b0906a')); R.pset(x, y, H('#f2e2c4')); } } polvo(238, 130, tramo(t, @Q(12.95), @Q(13.9)), 14, H('#e8d8b8')); }
  if (d1 > 0 && d1 < 1) for (let k = 0; k < 4; k++) { const s = (t * 1.6 + k / 4) % 1, y = ri(pieY + s * 60); R.pset(ri(192 + k), y, H('#ccb08a')); }
};
// ── Q4 · el suelo de la cueva de cerca (FONDO LOCAL, inserto): la luz se abre en «thousands» sobre miles de pedacitos
//    de pergamino, cascos de tinaja y un trapo de lino; en «no bigger than a fingernail» la mano coge uno diminuto ──
const sueloQ4 = (lit) => () => {
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(RAM('#3a2a1c', '#5a4430', '#7a6046', '#98805e', '#b49c78'), 1.4 + y / 180 * 1.2 + (hh(x >> 2, y >> 1, 3) - 0.5) * 1.0 + (hh(x, y, 4) - 0.5) * 0.5, x, y));
  for (let k = 0; k < 40; k++) { const x = ri(hh(k, 1, 12) * 319), y = ri(hh(k, 2, 12) * 179), w = 1 + ri(hh(k, 3, 12) * 2); R.rect(x - w, y, x + w, y + 1, H('#3a2a1c')); R.rect(x - w, y - 1, x + w - 1, y - 1, H('#c8b090')); }
  for (const [x, y, w, h] of [[40, 40, 22, 9], [250, 130, 26, 10], [120, 150, 18, 8]]) { for (let i = 0; i < w; i++) { const yy = y + ri(Math.sin(i / w * Math.PI) * -h * 0.5); R.rect(x + i, yy, x + i, yy + 4, i === 0 || i === w - 1 ? K : H('#a8603a')); R.pset(x + i, yy, H('#d89060')); R.pset(x + i, yy + 4, K); } }
  for (let k = 0; k < 190; k++) { const y = ri(10 + hh(k, 2, 17) * 166), e = 0.55 + y / 180 * 0.7, x = ri(4 + hh(k, 1, 17) * 312);
    T.d_fragmento(R, x, y, { escala: 1, ancho: Math.max(3, ri((3 + hh(k, 3, 17) * 8) * e)), alto: Math.max(3, ri((3 + hh(k, 4, 17) * 5) * e)), semilla: k + 3, tono: k % 6 === 0 ? 'claro' : 'oscuro' }); }
  if (!lit) tiñe(0, 0, 319, 179, H('#0c0806'), 0.66);
  else tiñe(0, 0, 319, 179, H('#ffd890'), 0.08);
};
const q4 = (t) => {
  const A = capaB('q4a', sueloQ4(false)), B = capaB('q4b', sueloQ4(true)), BUF = R.buf;
  const ab = ease(tramo(t, @Q(14.9), @Q(16.2))), rx = lerp(62, 168, ab), ry = rx * 0.6, lx = 168 + Math.sin(t * 0.8) * 8 - ab * 6, ly = 104 + Math.sin(t * 0.6) * 4;
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x, d = ((x - lx) / rx) ** 2 + ((y - ly) / ry) ** 2; BUF[i] = d < 0.72 || (d < 1 && (1 - d) / 0.28 > di(x, y)) ? B[i] : A[i]; }
  motas(t, ri(lx - rx * 0.6), ri(ly - ry * 0.8), ri(lx + rx * 0.6), ri(ly + ry * 0.6), 18, H('#fff0c8'));
  for (let k = 0; k < 7; k++) { const x = ri(40 + hh(k, 1, 40) * 240), y = ri(30 + hh(k, 2, 40) * 130); if (((x - lx) / rx) ** 2 + ((y - ly) / ry) ** 2 < 0.8 && Math.sin(t * 3 + k * 2) > 0.85) { R.pset(x, y, H('#fffbe8')); R.pset(x - 1, y, H('#ffe8a0')); R.pset(x + 1, y, H('#ffe8a0')); R.pset(x, y - 1, H('#ffe8a0')); R.pset(x, y + 1, H('#ffe8a0')); } }
  // un escarabajo cruza; granos que caen del techo
  { const s = tramo(t, @Q(14.2), @Q(20.3)), x = ri(lerp(30, 120, s)), y = ri(150 - s * 22 + Math.sin(s * 20) * 2); R.rect(x - 2, y - 1, x + 2, y + 1, K); R.pset(x - 1, y - 1, H('#4a4a5a')); R.pset(x + 3, y, K); if (Math.floor(t * 10) % 2) { R.pset(x - 2, y + 2, K); R.pset(x + 2, y - 2, K); } else { R.pset(x - 2, y - 2, K); R.pset(x + 2, y + 2, K); } }
  for (let k = 0; k < 5; k++) { const s = (t * 0.9 + k * 0.23) % 1, x = 260 + k * 7, y = ri(s * 120); R.pset(x, y, H('#c8b090')); }
  // la mano del beduino coge el pedacito «no más grande que una uña» y lo levanta
  const ent = ease(tramo(t, @Q(17.2), @Q(17.9))), sube = ease(tramo(t, @Q(18.2), @Q(18.8))), tiembla = Math.sin(t * 7) * 0.6;
  const wx = ri(lerp(300, 246, ent) + sube * 10), wy = ri(lerp(206, 160, ent) - sube * 16 + (sube >= 1 ? tiembla : 0));
  const cogido = t > @Q(18.0), fx = cogido ? wx - 13 : 233, fy = cogido ? wy - 1 : 159;
  if (!cogido || ent <= 0) T.d_fragmento(R, 233, 159, { escala: 1, ancho: 4, alto: 3, semilla: 77, tono: 'claro', sombra: true });
  if (ent > 0) { T.brazo(R, wx + 34, 200, wx, wy, '#d8ccb0', -1, { codo: [wx + 24, ri(Math.min(194, wy + 22))] }); if (cogido) T.d_fragmento(R, fx, fy, { escala: 1, ancho: 4, alto: 3, semilla: 77, tono: 'claro', sombra: false }); }
  if (t > @Q(18.74)) AT.anillo(R, fx, fy - 1, 7, 6, t, tramo(t, @Q(18.74), @Q(19.2)));
};
// ── Q5 · dentro de la cueva 4 (qumran·cueva {haz}): baja el segundo y levanta polvo en «dust»; el primero se seca la
//    frente en «heat»; en «flashlight beam» el haz barre el suelo y todo brilla; el segundo se asombra ──
const q5 = (t) => {
  const haz = t < @Q(22.6) ? 0.06 + Math.sin(t * 1.3) * 0.04 : ease(tramo(t, @Q(22.6), @Q(24.8))), desde = [77, 133], o = { encuadre: 'qumran', camara: 'cueva', haz, desde };
  T.qumran(R, t, o);
  const calor = t > @Q(21.9) && t < @Q(22.7);
  const b = R.actor(EN.beduinoEN, 60, 150, t, { dir: 1, sostiene: calor ? [72, 128] : desde, sorpresa: t > @Q(24.0), triste: calor });
  if (b && b.mano) { const [mx, my] = calor ? desde : b.mano; R.rect(mx - 2, my - 4, mx + 2, my + 2, K); R.rect(mx - 1, my - 3, mx + 1, my + 1, H('#fff0b0')); R.pset(mx, my - 5, K); }
  if (calor) for (let k = 0; k < 2; k++) { const s = (t * 2 + k * 0.5) % 1; R.pset(66 + k * 6, ri(126 + s * 8), H('#a8d8ff')); }
  const d = ease(tramo(t, @Q(20.4), @Q(21.15))), y2 = ri(lerp(96, 150, d));
  R.actor(EN.aldeanoEN, 226, y2, t, { dir: -1, brazos: d < 1, sorpresa: t > @Q(23.9), dedo: t > @Q(24.4), ropa: H('#c8b48a') });
  polvo(232, 148, tramo(t, @Q(21.15), @Q(22.3)), 16, H('#b8a080'));
  T.qumranDelante(R, t, o);
};
// ── Q6 · la biblioteca escondida (FONDO LOCAL, imaginada): a la luz del candil, nichos con rollos y tinajas; alguien
//    mete el último rollo en una tinaja y la tapa en «hid»; «2000»; se va, y en «crumbled into confetti» todo se
//    deshace en confeti que cae al suelo: queda la cueva oscura de 1952 ──
const NICHOS = [[24, 76, 52, 120], [96, 148, 52, 120], [168, 216, 56, 120]], TINAJAS = [226, 246, 266, 286];
const rolloT = (x, y, c = H('#c8a26a')) => { R.rect(x, y, x + 11, y + 4, K); R.rect(x + 1, y + 1, x + 10, y + 3, c); R.rect(x + 1, y + 1, x + 10, y + 1, mez(c, H('#fff0d0'), 0.45)); R.rect(x + 1, y + 3, x + 10, y + 3, mez(c, K, 0.3)); R.rect(x + 1, y + 1, x + 2, y + 3, H('#f0e0c0')); R.pset(x + 1, y + 2, H('#8a6a40')); R.rect(x + 6, y, x + 7, y + 4, H('#a83a2a')); };
const tinaja = (x, yb, tapa = true, rota = false) => { const hgt = rota ? 9 : 19;
  for (let j = 0; j < hgt; j++) { const w = j < 3 ? 6 - (2 - j) : j > hgt - 4 ? 5 : 7; for (let i = -w; i <= w; i++) R.pset(x + i, yb - j, i === -w || i === w ? K : i < -w + 3 ? H('#e0b88a') : i > w - 3 ? H('#9a6a42') : (j % 5 === 0 ? H('#b8885a') : H('#c89a6a'))); }
  if (rota) { for (let i = -7; i <= 7; i++) if (hh(i, 1, x) > 0.4) R.pset(x + i, yb - hgt, K); return; }
  R.rect(x - 3, yb - hgt - 2, x + 3, yb - hgt, K); R.rect(x - 2, yb - hgt - 1, x + 2, yb - hgt, H('#c89a6a'));
  if (tapa) { R.rect(x - 6, yb - hgt - 5, x + 6, yb - hgt - 2, K); R.rect(x - 5, yb - hgt - 4, x + 5, yb - hgt - 3, H('#b8885a')); R.rect(x - 5, yb - hgt - 4, x + 5, yb - hgt - 4, H('#e0b88a')); } };
const cuevaQ6 = (luz) => () => {
  const PARED = luz ? RAM('#24140a', '#40261a', '#64422a', '#8c6440', '#b48a58', '#d8b078') : RAM('#0c0806', '#16100c', '#211812', '#2c2018', '#3a2a1e');
  for (let y = 0; y < 150; y++) for (let x = 0; x < 320; x++) { let v = 2 + (hh(x >> 3, y >> 2, 3) - 0.5) * 1.1 + (hh(x, y, 4) - 0.5) * 0.5 - y / 150 * 0.3;
    if (luz) v += Math.max(0, 1 - Math.hypot(x - 158, (y - 100) * 1.2) / 170) * 2.2 - 0.4; else v += Math.max(0, 1 - Math.hypot(x - 70 - y * 0.4, 0) / 30) * (y < 150 ? 1.2 : 0); if (x > 274 && y < 48) v = 1.8 + (hh(x, y, 4) - 0.5) * 0.3;
    if ((x * 7 + y * 3) % 23 === 0 && !(x > 274 && y < 48)) v -= 0.8; if ((x * 7 + y * 3) % 23 === 1) v += 0.6; R.pset(x, y, rampa(PARED, v, x, y)); }
  for (let y = 150; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(luz ? RAM('#4a3420', '#6a4c30', '#8a6a44', '#a88658') : RAM('#120c08', '#1c140e', '#281e16', '#342820'), 1.5 + (y - 150) * 0.04 + (hh(x >> 2, y, 5) - 0.5) * 0.8, x, y));
  for (const [x0, x1, y0, y1] of NICHOS) { pintaArco(x0, x1, y0, y1, (x, y) => R.pset(x, y, rampa(luz ? RAM('#1e140c', '#2e2014', '#3e2c1c') : RAM('#060404', '#0a0806', '#100c08'), 1 + (y - y0) / (y1 - y0) + (hh(x, y, 8) - 0.5) * 0.4, x, y)));
    marcoArco(x0, x1, y0, y1, 2, PARED);
    if (luz) { for (const sy of [86, 104, 120]) { R.rect(x0, sy, x1, sy + 2, K); R.rect(x0 + 1, sy, x1 - 1, sy + 1, H('#8a5a32')); R.rect(x0 + 1, sy, x1 - 1, sy, H('#b07a44')); }
      for (const sy of [86, 104, 120]) for (let k = 0; x0 + 2 + k * 12 + 11 < x1; k++) rolloT(x0 + 2 + k * 12, sy - 5, [H('#c8a26a'), H('#b08a58'), H('#d8b47a')][k % 3]); } }
  if (luz) { R.rect(30, 152, 210, 170, K); for (let y = 153; y < 170; y++) for (let x = 31; x < 210; x++) R.pset(x, y, ((x >> 2) + (y >> 1)) % 2 ? H('#b8985a') : H('#9a7a44'));
    for (const x of TINAJAS) tinaja(x, 150, x !== 246); R.rect(150, 103, 168, 106, K); R.rect(151, 103, 167, 105, H('#8c6440')); R.rect(151, 103, 167, 103, H('#d8b078'));
    for (const [bx, by] of [[14, 150], [206, 150]]) { R.rect(bx, by - 9, bx + 14, by, K); for (let yy = by - 8; yy < by; yy++) for (let xx = bx + 1; xx < bx + 14; xx++) R.pset(xx, yy, (xx + yy) % 3 ? H('#b08a48') : H('#8a6a34')); R.rect(bx + 1, by - 8, bx + 13, by - 8, H('#d8b068')); rolloT(bx + 1, by - 13); } R.rect(96, 128, 110, 140, K); R.rect(97, 129, 109, 139, H('#8a6a3a')); for (let k = 0; k < 3; k++) rolloT(94 + k * 2, 122 - k * 4); }
  else { for (const x of [226, 266]) tinaja(x, 150, false, true); for (let k = 0; k < 60; k++) { const x = ri(10 + hh(k, 1, 33) * 300), y = ri(152 + hh(k, 2, 33) * 26); R.pset(x, y, H('#5a4a38')); } }
};
const CONF = RAM('#e8d8b0', '#c8a878', '#9a7a52', '#f4ead0', '#7a5a3a');
const q6 = (t) => {
  const L = capaB('q6l', cuevaQ6(true)), D = capaB('q6d', cuevaQ6(false)), BUF = R.buf;
  BUF.set(L);
  const apaga = tramo(t, @Q(29.3), @Q(30.0));
  if (apaga < 1) { luzCalida(159, 98, 34 * (1 - apaga) + 1, t, 0.85 * (1 - apaga)); R.rect(154, 99, 164, 102, K); R.rect(155, 99, 163, 101, H('#c89a6a')); R.pset(164, 99, K); const f = ri(Math.sin(t * 13) * 0.7); R.pset(163 + f, 96, H('#e87020')); R.pset(163, 97, H('#ffc040')); R.pset(163, 98, H('#fff4c0')); R.pset(162, 98, H('#ffc040')); }
  // alguien mete el último rollo en la tinaja abierta y la tapa
  const u = ease(tramo(t, @Q(25.6), @Q(26.8))), sx = ri(lerp(36, 226, u)), sale = ease(tramo(t, @Q(27.9), @Q(29.2))), x = ri(sx + sale * 110);
  const mete = tramo(t, @Q(26.8), @Q(27.15)), tapa = tramo(t, @Q(27.15), @Q(27.45)), tapada = t > @Q(27.45);
  const s = R.actor(EN.escribaEN, x, 160, t, { dir: 1, anda: (u > 0 && u < 1) || (sale > 0 && sale < 1), sostiene: t < @Q(26.8) ? true : t < @Q(27.6) ? [ri(lerp(240, 246, mete)), 132] : false, sonrisa: tapada && sale < 0.3 });
  if (s && s.mano && t < @Q(26.8)) rolloT(s.mano[0] - 5, s.mano[1] - 3);
  if (mete > 0 && mete < 1) rolloT(ri(lerp(236, 241, mete)), ri(lerp(128, 134, mete)));
  if (tapa > 0 || tapada) { const ty = ri(lerp(122, 126, tapa)); R.rect(240, ty, 252, ty + 3, K); R.rect(241, ty + 1, 251, ty + 2, H('#b8885a')); R.rect(241, ty + 1, 251, ty + 1, H('#e0b88a')); }
  if (t > @Q(27.4) && apaga < 0.5) cifra('2000', 246, 104, t, @Q(27.4), { tam: 16 });
  // en «crumbled» todo se deshace en confeti: lo que se deshace pasa a la cueva oscura
  const cu = tramo(t, @Q(29.3), @Q(30.4));
  if (cu > 0 && cu < 1) for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const q = hh(x, y, 9), i = y * 320 + x; if (q < cu - 0.12) BUF[i] = D[i]; else if (q < cu) BUF[i] = CONF[ri(hh(x, y, 10) * 3)]; }
  if (cu >= 1) BUF.set(D);
  if (cu > 0) for (let k = 0; k < 220; k++) { const ts = @Q(29.3) + hh(k, 3, 21) * 1.2, s2 = t - ts; if (s2 < 0) continue; const x0 = 14 + hh(k, 1, 21) * 292, y0 = 40 + hh(k, 2, 21) * 112, yf = 150 + hh(k, 4, 21) * 28;
    const y = Math.min(yf, y0 + 18 * s2 + 40 * s2 * s2), xx = ri(x0 + (y < yf ? Math.sin(t * 6 + k) * 2 : 0)), c = CONF[k % 5]; R.pset(xx, ri(y), c); if (y >= yf || k % 3) R.pset(xx + 1, ri(y), mez(c, K, 0.3)); }
  if (cu >= 1) { const g = tramo(t, @Q(30.5), @Q(31.6)); for (let k = 0; k < 40; k++) { const x = ri(30 + hh(k, 1, 44) * 260), y = ri(154 + hh(k, 2, 44) * 24); if (hh(k, 3, 44) < g * 0.6 && Math.sin(t * 3 + k) > 0.3) R.pset(x, y, H('#fff4d0')); } }
};
'''

Q2 = r'''
// ══════════ EN-QUMRAN · frase 2 («milik»): el museo de Jerusalén y el rompecabezas ══════════
const PIEDRA = RAM('#8a7a62', '#b4a486', '#d2c4a4', '#e6dac0', '#f6eedc');
// ── Q7 · el museo de piedra blanca de Jerusalén por fuera (FONDO LOCAL): la torre octogonal, cipreses y pinos, la
//    muralla al fondo; llega el jeep con las cajas en «Jerusalem», se abre la puerta y suben las cajas de puros ──
const fondoQ7 = () => {
  cieloT(0, 104, RAM('#3e74c4', '#5a8ed0', '#80aadc', '#a8c6e4', '#cfdcea'), [236, 26, 50, 1.0]);
  R.disco(236, 26, 7, H('#fff4d0')); R.disco(235, 25, 5, H('#fffbe8'));
  for (let x = 0; x < 320; x++) { const y0 = ri(84 + Math.sin(x * 0.02 + 2) * 6 + Math.sin(x * 0.09) * 2); for (let y = y0; y < 130; y++) R.pset(x, y, rampa(RAM('#7a8a6a', '#94a07a', '#aeb48c', '#c4c4a0'), 2.4 - (y - y0) * 0.03 + (hh(x >> 1, y >> 1, 4) - 0.5) * 0.9, x, y));
    if (hh(x >> 2, 7, 5) > 0.6) R.pset(x, y0 + 3 + ri(hh(x, 1, 5) * 8), H('#4a5a3a')); }
  // la muralla de la ciudad vieja con su torre y las cúpulas detrás
  R.disco(268, 92, 9, K); R.disco(268, 92, 8, H('#9a9aa4')); R.disco(266, 90, 4, H('#c4c4cc')); R.rect(267, 81, 268, 84, K);
  sillares(206, 98, 319, 132, 9, 5, RAM('#6a5a44', '#9a8a6a', '#bcae8e', '#d4c8a8', '#e8dec4'), 41);
  for (let x = 206; x < 320; x += 6) { R.rect(x, 94, x + 3, 98, K); R.rect(x + 1, 95, x + 2, 98, H('#bcae8e')); }
  sillares(240, 86, 262, 132, 7, 5, RAM('#6a5a44', '#9a8a6a', '#bcae8e', '#d4c8a8', '#e8dec4'), 42); for (let x = 240; x < 262; x += 5) R.rect(x, 82, x + 2, 86, H('#bcae8e'));
  // el museo: el cuerpo, las ventanas en arco, la torre octogonal
  sillares(46, 70, 210, 142, 10, 6, PIEDRA, 43);
  for (let k = 0; k < 8; k++) { const x0 = 54 + k * 19; if (x0 > 104 && x0 < 150) continue; pintaArco(x0, x0 + 8, 88, 108, (x, y) => R.pset(x, y, rampa(RAM('#1e2430', '#2e3848', '#46566a'), 1 + (y - 88) * 0.05 + (x - x0 > 5 ? 0.6 : 0), x, y))); marcoArco(x0, x0 + 8, 88, 108, 1, PIEDRA); }
  R.rect(46, 112, 210, 114, H('#f6eedc')); R.rect(46, 115, 210, 115, H('#8a7a62')); R.rect(44, 68, 212, 70, H('#f6eedc')); R.rect(44, 71, 212, 72, H('#8a7a62'));
  for (const [x0, x1, sh] of [[110, 120, 1.2], [120, 140, 3.0], [140, 150, 0.6]]) for (let y = 30; y <= 70; y++) for (let x = x0; x < x1; x++) { let v = sh + (hh(x, y, 47) - 0.5) * 0.5 + ((y - 30) % 6 === 0 ? -0.7 : 0); R.pset(x, y, rampa(PIEDRA, v, x, y)); }
  for (let x = 108; x <= 152; x++) { R.pset(x, 29, K); R.pset(x, 30, H('#f6eedc')); } for (let x = 114; x <= 146; x++) { const yy = ri(22 + Math.abs(x - 130) * 0.3); for (let y = yy; y < 29; y++) R.pset(x, y, rampa(PIEDRA, 2.6 - (x - 130) * 0.05, x, y)); R.pset(x, yy - 1, K); }
  for (const x0 of [124, 132]) { pintaArco(x0, x0 + 5, 38, 58, (x, y) => R.pset(x, y, H('#2e3848'))); }
  // la entrada: arco grande, escalones
  pintaArco(116, 144, 100, 140, (x, y) => R.pset(x, y, rampa(RAM('#1a1410', '#2a2018', '#3a2c20'), 1 + (y - 100) * 0.03, x, y))); marcoArco(116, 144, 100, 140, 3, PIEDRA);
  for (let k = 0; k < 3; k++) { R.rect(104 - k * 4, 141 + k * 2, 156 + k * 4, 142 + k * 2, H('#e6dac0')); R.rect(104 - k * 4, 143 + k * 2, 156 + k * 4, 143 + k * 2, H('#8a7a62')); }
  // pino a la izquierda, cipreses, el murete con su verja
  pino(20, 132, 40); pino(296, 140, 30);
  for (const [x, h] of [[38, 60], [222, 52], [190, 40]]) cipres(x, 142, h);
  for (let x = 0; x < 320; x++) { if (x > 98 && x < 162) continue; R.pset(x, 140, K); R.rect(x, 141, x, 146, rampa(PIEDRA, 2.4 + (hh(x >> 3, 1, 9) - 0.5) * 0.8, x, 141)); R.pset(x, 141, H('#f6eedc')); if (x % 5 === 0) R.linea(x, 132, x, 140, K); }
  for (let x = 0; x < 320; x++) { if (x > 98 && x < 162) continue; R.pset(x, 132, K); }
  // la acera y la calle (asfalto con polvo, bordillo, tapa de alcantarilla, rodadas)
  for (let y = 147; y < 152; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(RAM('#8a8278', '#a8a094', '#c4bcb0'), 1.5 + (hh(x >> 3, y, 2) - 0.5) + ((x % 14) === 0 ? -0.8 : 0), x, y));
  R.linea(0, 152, 319, 152, H('#e8e0d4')); R.linea(0, 153, 319, 153, H('#5a564e'));
  for (let y = 154; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(RAM('#4a4640', '#5e5a52', '#726c62', '#8a8478'), 1.6 + (hh(x >> 2, y >> 1, 3) - 0.5) * 0.9 + (Math.abs(y - 166) < 2 && hh(x >> 4, 1, 4) > 0.4 ? 0.6 : 0), x, y));
  R.disco(258, 172, 5, K); R.disco(258, 172, 4, H('#3a3630')); for (let i = -3; i <= 3; i += 2) R.linea(258 + i, 169, 258 + i, 175, H('#5e5a52'));
};
const jeep = (x, y, t, mueve) => { const X = ri(x), C = RAM('#3e4a2a', '#5a6a3a', '#7a8a52'), r = mueve ? Math.floor(t * 14) % 2 : 0;
  R.rect(X, y - 16, X + 44, y - 5, K); R.rect(X + 1, y - 15, X + 43, y - 6, C[1]); R.rect(X + 1, y - 15, X + 43, y - 14, C[2]); R.rect(X + 1, y - 7, X + 43, y - 6, C[0]);
  R.rect(X + 32, y - 22, X + 33, y - 15, K); R.rect(X + 24, y - 22, X + 33, y - 21, K); R.rect(X + 25, y - 21, X + 32, y - 17, H('#a8c8d8')); R.pset(X + 26, y - 20, H('#e8f4f8'));
  R.rect(X + 2, y - 24, X + 22, y - 15, K); R.rect(X + 3, y - 23, X + 21, y - 16, H('#b8a878')); for (let i = X + 5; i < X + 21; i += 4) R.linea(i, y - 23, i, y - 16, H('#9a8a5e'));
  for (const [bx, c] of [[X + 4, '#7a3a22'], [X + 11, '#8a4a2a'], [X + 6, '#6a3420']]) { R.rect(bx, y - 28 + (bx === X + 6 ? -3 : 0), bx + 7, y - 24 + (bx === X + 6 ? -3 : 0), K); R.rect(bx + 1, y - 27 + (bx === X + 6 ? -3 : 0), bx + 6, y - 25 + (bx === X + 6 ? -3 : 0), H(c)); R.pset(bx + 3, y - 26 + (bx === X + 6 ? -3 : 0), H('#d8b048')); }
  R.rect(X + 34, y - 13, X + 44, y - 12, C[2]); R.rect(X + 43, y - 12, X + 45, y - 9, H('#f0e8c0')); R.rect(X + 42, y - 8, X + 46, y - 7, H('#9aa0a8'));
  R.disco(X + 29, y - 22, 2, H('#e0b890')); R.rect(X + 28, y - 25, X + 31, y - 24, H('#4a3a2a'));
  for (const wx of [X + 9, X + 36]) { R.disco(wx, y - 4, 5, K); R.disco(wx, y - 4, 4, H('#2a2824')); R.disco(wx, y - 4, 2, H('#8a8a80')); R.pset(wx + (r ? 1 : -1), y - 5, H('#c8c8c0')); }
  R.rect(X - 1, y - 14, X + 1, y - 9, K); R.disco(X - 1, y - 11, 4, K); R.disco(X - 1, y - 11, 3, H('#2a2824')); R.disco(X - 1, y - 11, 1, H('#8a8a80')); };
const q7 = (t) => {
  capa('q7', fondoQ7);
  nubes(t, [0, 0, 319, 84], C3, [[30, 40, 40, 2.4], [200, 56, 30, 1.6], [120, 18, 26, 3.0]]);
  for (let k = 0; k < 5; k++) { const a = t * (0.9 + k * 0.1) + k * 1.3; pajaro(ri(130 + Math.cos(a) * (26 + k * 4)), ri(40 + Math.sin(a) * 9 + k * 2), t, H('#f4f4f4'), k); }
  // la puerta del museo se abre en «end up»
  const ab = ease(tramo(t, @Q(33.2), @Q(33.9))); for (let y = 104; y <= 140; y++) for (let x = 117; x <= 143; x++) { if (!enArco(116, 144, 100, 140)(x, y)) continue; const hoja = x < 130 ? (x - 117) / 13 : (143 - x) / 13; if (hoja > ab) R.pset(x, y, (x === 130 || x === 117 || x === 143) ? K : ((x + y) % 5 === 0 ? H('#4a2e18') : H('#6a4426'))); }
  const pasea = ease(tramo(t, @Q(32.4), @Q(36.9))); R.actor(EL.senora30, ri(lerp(330, 236, pasea)), 150, t, { dir: -1, anda: pasea < 1, sonrisa: pasea >= 1 });
  const ar = R.actor(EL.arqueologo, 148, 144, t, { dir: -1, dedo: t > @Q(33.9) && t < @Q(35.2), habla: t > @Q(33.9) && t < @Q(34.8) && parp(t, 8), sonrisa: t > @Q(35.3) });
  // el mozo baja la caja de puros del jeep y la sube por la escalera
  const j = ease(tramo(t, @Q(32.25), @Q(33.7))), jx = lerp(-70, 64, j);
  const s = ease(tramo(t, @Q(34.0), @Q(36.6))), mx = ri(lerp(70, 126, s)), my = ri(lerp(156, 144, ease(tramo(t, @Q(35.3), @Q(36.4)))));
  if (t > @Q(33.8)) { const m = R.actor(EL.obrero, mx, my, t, { dir: 1, anda: s > 0 && s < 1, sostiene: true }); if (m && m.mano) puros(m.mano[0] - 6, m.mano[1] - 6, 12, 6, false, 3); }
  jeep(jx, 172, t, j < 1); if (j > 0 && j < 1) polvo(ri(jx - 6), 168, (t * 3) % 1, 10, H('#b8b0a0'));
};
// ── Q8 · la sala larga del museo (qumran·museo): Milik, inclinado sobre su mesa, levanta la cabeza en «Milik»; en
//    «spends years» el calendario de la pared pasa hojas y la barra va de 1952 a 1956; el ayudante trae otra caja ──
const q8 = (t) => {
  const o = { encuadre: 'museo' }; T.qumran(R, t, o);
  // el calendario de la pared, junto a la puerta
  const anos = tramo(t, @Q(38.6), @Q(41.0)), dia = 1 + (ri(anos * 120) % 31); R.rect(282, 58, 302, 80, K); R.rect(283, 59, 301, 79, H('#f4f0e4')); R.rect(283, 59, 301, 64, H('#c83a2a')); R.rect(291, 56, 293, 59, K);
  R.numero(String(dia), 292, 77, { centro: true }); if (anos > 0 && anos < 1 && Math.floor(t * 12) % 2) { R.linea(283, 66, 301, 62, H('#d8d4c8')); R.linea(283, 67, 301, 63, H('#8a867c')); }
  // el ayudante trae una caja de puros por la puerta y la deja en la mesa del fondo
  const a = ease(tramo(t, @Q(38.9), @Q(40.8))), ax = ri(lerp(250, 206, a)), deja = t > @Q(41.0);
  if (t > @Q(38.8)) { const m = R.actor(EL.investigador, ax, 104 + ri(a * 4), t, { dir: -1, anda: a > 0 && a < 1, sostiene: !deja }); if (m && m.mano && !deja) puros(m.mano[0] - 6, m.mano[1] - 5, 12, 5, false, 4); }
  if (deja) puros(196, 98, 12, 5, false, 4);
  const mira = t > @Q(38.2) && t < @Q(39.6);
  R.actor(EN.milikEN, 133, 150, t, { dir: 1, salto: mira ? 0 : -2, sostiene: mira ? false : [156 + ri(Math.sin(t * 2) * 3), 139], dedo: mira, sonrisa: mira });
  T.qumranDelante(R, t, o);
};
// ── Q9 · el rompecabezas sin la foto (FONDO LOCAL, inserto en la mesa de roble): las pinzas prueban un trozo que no
//    encaja («X») en «jigsaw puzzle», la tapa de la caja no tiene foto: solo «?» en «picture on the box», y el trozo
//    bueno entra en su sitio en «box» ──
const FR9 = [150, 136];
const fondoQ9 = () => {
  madera(0, 0, 319, 179, RAM('#3a200e', '#5a3418', '#7a4a24', '#9a6232', '#b67c44'), 51, 9, false, 90);
  // el tapete verde
  for (let y = 90; y <= 176; y++) for (let x = 56; x <= 262; x++) { const b = x === 56 || x === 262 || y === 90 || y === 176, st = (x - 59) % 4 < 2 && (y === 93 || y === 173) || (y - 93) % 4 < 2 && (x === 59 || x === 259);
    R.pset(x, y, b ? K : st ? H('#c8b878') : rampa(RAM('#1e3a28', '#2a4a32', '#36583c'), 1 + (hh(x, y, 2) - 0.5) * 0.8 + (y - 90) / 86 * 0.6, x, y)); }
  for (let x = 58; x <= 264; x++) R.pset(x, 177, H('#2a1408')); for (let y = 92; y <= 177; y++) R.pset(263, y, H('#2a1408'));
  // la placa de cristal arriba con sus fragmentos
  placa(66, 22, 172, 76, 9, 9);
  // la tapa de la caja del rompecabezas, apoyada: marco de colores y la foto en blanco
  R.rect(186, 18, 272, 82, K); R.rect(187, 19, 271, 81, H('#c83a3a')); R.rect(190, 22, 268, 78, H('#2a4a8a')); R.rect(193, 25, 265, 75, K); R.rect(194, 26, 264, 74, H('#f4f0e4'));
  for (let i = 0; i < 6; i++) { R.pset(191 + i * 14, 20, H('#f0d060')); R.pset(191 + i * 14, 80, H('#f0d060')); }
  for (let y = 26; y <= 74; y++) for (let x = 194; x <= 264; x++) if ((x + y) % 4 === 0 && hh(x, y, 3) > 0.6) R.pset(x, y, H('#e4dccc'));
  for (let x = 188; x <= 274; x++) { R.pset(x, 83, H('#2a1408')); R.pset(x + 1, 84, H('#3a200e')); } for (let y = 20; y <= 84; y++) R.pset(273, y, H('#2a1408'));
  // cajas de puros (una abierta), la taza, el cuaderno con su lápiz, la lupa
  puros(6, 24, 46, 18, false, 1); puros(8, 44, 44, 18, true, 2);
  for (let y = 64; y < 70; y++) for (let x = 6; x < 54; x++) R.pset(x, y, H('#2a1408'));
  R.disco(30, 118, 12, K); R.disco(30, 118, 11, H('#e8e4dc')); R.disco(30, 117, 7, K); R.disco(30, 117, 6, H('#f4f0e8')); R.disco(30, 117, 5, H('#7a4020')); R.disco(29, 116, 2, H('#9a5a30')); R.linea(40, 112, 48, 106, H('#c8ccd4')); R.linea(37, 117, 41, 117, K);
  R.rect(270, 96, 314, 150, K); R.rect(271, 97, 313, 149, H('#f2eee0')); for (let y = 102; y < 148; y += 5) { R.linea(272, y, 312, y, H('#b8c8d8')); for (let x = 276; x < 306; x++) if (hh(x >> 1, y, 4) > 0.45) R.pset(x, y - 2, H('#3a3a4a')); } R.linea(276, 97, 276, 149, H('#e8a0a0'));
  R.linea(266, 156, 302, 140, K); R.linea(266, 157, 302, 141, H('#e8b830')); R.pset(301, 140, H('#3a3a3a'));
  R.disco(24, 158, 9, K); R.disco(24, 158, 7, H('#a8c8d8')); R.disco(22, 156, 2, H('#ffffff')); R.linea(30, 164, 42, 174, K); R.linea(31, 164, 43, 174, H('#6a4020'));
  // los trozos sueltos sobre el tapete y el fragmento con el hueco
  for (let k = 0; k < 11; k++) T.d_fragmento(R, ri(72 + hh(k, 1, 61) * 180), ri(104 + hh(k, 2, 61) * 64), { escala: 2, ancho: 4 + ri(hh(k, 3, 61) * 4), alto: 3 + ri(hh(k, 4, 61) * 2), semilla: 60 + k });
  for (const i of [0, 1, 3]) T.d_fragmento(R, FR9[0], FR9[1], { escala: 2, ancho: 22, alto: 14, semilla: 9, trozo: [i, 4] });
};
const q9 = (t) => {
  capa('q9', fondoQ9);
  // el vapor de la taza
  for (let k = 0; k < 6; k++) { const s = (t * 0.6 + k / 6) % 1; R.pset(ri(30 + Math.sin(s * 7 + k) * 3), ri(110 - s * 30), mez(H('#f4f0e8'), H('#7a4a24'), s)); }
  // la «?» de la tapa: late en «picture on the box»
  const late = pop(t, @Q(47.4), 0.4); R.icono('?', 216 - ri(late * 2), 36 - ri(late * 3), H('#b8b0a0'), H('#d8d0c0'), 6);
  if (t > @Q(47.4)) AT.anillo(R, 229, 50, 30, 22, t, tramo(t, @Q(47.4), @Q(47.9)));
  // las pinzas: el trozo malo (no encaja) y el bueno
  const P_MAL = [228, 156], P_BUE = [96, 152], HUECO = [FR9[0] + 8, FR9[1] - 6];
  let tip, mal = P_MAL, bue = null;
  if (t < @Q(43.5)) tip = [lerp(330, P_MAL[0], ease(tramo(t, @Q(42.7), @Q(43.4)))), lerp(196, P_MAL[1], ease(tramo(t, @Q(42.7), @Q(43.4))))];
  else if (t < @Q(46.3)) { const u = ease(tramo(t, @Q(43.7), @Q(45.0))), w = t > @Q(45.5) && t < @Q(46.2) ? Math.sin(t * 30) * 1.5 : 0; tip = [lerp(P_MAL[0], HUECO[0] + 4, u) + w, lerp(P_MAL[1], HUECO[1] - 3, u)]; mal = tip; }
  else if (t < @Q(46.9)) { const u = ease(tramo(t, @Q(46.3), @Q(46.8))); tip = [lerp(HUECO[0] + 4, 236, u), lerp(HUECO[1] - 3, 162, u)]; mal = tip; }
  else if (t < @Q(47.6)) { mal = [236, 162]; const u = ease(tramo(t, @Q(46.9), @Q(47.5))); tip = [lerp(236, P_BUE[0], u), lerp(162, P_BUE[1], u)]; }
  else { mal = [236, 162]; const u = ease(tramo(t, @Q(47.6), @Q(48.35))); tip = [lerp(P_BUE[0], HUECO[0], u), lerp(P_BUE[1], HUECO[1], u) - Math.sin(u * Math.PI) * 10]; bue = tip; if (t > @Q(48.8)) tip = [HUECO[0] + ease(tramo(t, @Q(48.8), @Q(49.3))) * 30, HUECO[1] + ease(tramo(t, @Q(48.8), @Q(49.3))) * 26]; }
  const encaja = t > @Q(48.35);
  T.d_fragmento(R, ri(mal[0]), ri(mal[1]), { escala: 2, ancho: 6, alto: 5, semilla: 88, sombra: true });
  if (encaja) T.d_fragmento(R, FR9[0], FR9[1], { escala: 2, ancho: 22, alto: 14, semilla: 9, trozo: [2, 4], brillo: 1 - tramo(t, @Q(48.4), @Q(49.3)), t });
  else { const b = bue || P_BUE; T.d_fragmento(R, ri(b[0] - HUECO[0] + FR9[0]), ri(b[1] - HUECO[1] + FR9[1]), { escala: 2, ancho: 22, alto: 14, semilla: 9, trozo: [2, 4] }); }
  if (t > @Q(46.05) && t < @Q(46.9)) R.icono('X', ri(HUECO[0] - 4), ri(HUECO[1] - 26 - 3 * pop(t, @Q(46.05), 0.2)), H('#e84a3a'), K, 2);
  pinzas(ri(tip[0]), ri(tip[1]));
};
// ── Q10 · el rincón de Milik de noche (FONDO LOCAL): luna por el ventanal, el flexo sobre la mesa. En «And one day» las
//    agujas del reloj dan vueltas y se paran, cruza una estrella fugaz; Milik vuelve de la estantería con una caja de
//    puros, la deja en la mesa (golpecito), saca un trozo con las pinzas y en «Aramaic letters» lo alza a la luz del
//    flexo, que lo hace brillar; GAG: Atom coge otro trozo para mirarlo de cerca y se le queda pegado en la frente; Milik
//    se vuelve y se ríe. Vida: una polilla en el flexo, el vapor de la taza y la linterna del sereno por el ventanal ──
const fondoQ10 = () => {
  sillares(0, 0, 319, 150, 16, 8, RAM('#10141e', '#1a2030', '#252e42', '#323d54', '#424e68'), 71);
  // el ventanal con la noche: estrellas, la luna, las cúpulas y los cipreses
  const V = enArco(200, 252, 22, 108);
  for (let y = 22; y <= 108; y++) for (let x = 200; x <= 252; x++) if (V(x, y)) R.pset(x, y, rampa(RAM('#0e1430', '#1a2448', '#2a3866', '#3a4c80'), 0.6 + (y - 22) / 86 * 2.4 + (hh(x >> 2, y >> 2, 5) - 0.5) * 0.3, x, y));
  for (let k = 0; k < 18; k++) { const x = ri(202 + hh(k, 1, 72) * 48), y = ri(26 + hh(k, 2, 72) * 50); if (V(x, y)) R.pset(x, y, H('#e8ecff')); }
  R.disco(236, 42, 7, H('#fff8dc')); R.disco(239, 40, 6, rampa(RAM('#1a2448'), 0, 0, 0));
  for (let x = 200; x <= 252; x++) { const yy = ri(92 + Math.sin(x * 0.4) * 2 - (Math.abs(x - 222) < 8 ? Math.sqrt(64 - (x - 222) ** 2) : 0)); for (let y = yy; y <= 108; y++) if (V(x, y)) R.pset(x, y, H('#0a0c18')); }
  cipres(208, 108, 20); cipres(246, 108, 16);
  for (let k = 0; k < 9; k++) { const x = ri(204 + k * 5.5), y = ri(98 + hh(k, 1, 73) * 8); if (hh(k, 2, 73) > 0.4) R.pset(x, y, H('#f0c860')); }
  for (const x of [213, 226, 239]) R.linea(x, 24, x, 108, H('#0a0a10')); for (const y of [50, 72, 92]) R.linea(200, y, 252, y, H('#0a0a10'));
  marcoArco(200, 252, 22, 108, 3, RAM('#1a2030', '#2a3448', '#3e4a62', '#56647e', '#6a7a96'));
  // en la pared: fotos de placas enmarcadas y un reloj; el radiador bajo la ventana
  for (const [x0, y0] of [[96, 40], [130, 46], [96, 76]]) { R.rect(x0, y0, x0 + 26, y0 + 20, K); R.rect(x0 + 1, y0 + 1, x0 + 25, y0 + 19, H('#6a5a3a')); R.rect(x0 + 3, y0 + 3, x0 + 23, y0 + 17, H('#2a3040')); for (let k = 0; k < 3; k++) T.d_fragmento(R, x0 + 7 + k * 6, y0 + 13, { escala: 1, ancho: 4, alto: 3, semilla: 170 + k + x0, sombra: false }); }
  R.disco(150, 88, 7, K); R.disco(150, 88, 6, H('#c8c4b4')); R.linea(150, 88, 150, 84, K); R.linea(150, 88, 153, 89, K);
  R.rect(204, 114, 248, 128, K); for (let x = 205; x < 248; x++) for (let y = 115; y < 128; y++) R.pset(x, y, (x - 205) % 4 === 0 ? H('#2a2e3a') : (x - 205) % 4 === 1 ? H('#6a7284') : H('#4a5264'));
  // la luz de la luna en el suelo
  for (let y = 112; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(RAM('#0c0e16', '#141826', '#1e2434', '#2a3244'), 1.5 + (hh(x >> 3, y >> 2, 6) - 0.5) * 0.6 + ((x + (y >> 1)) % 22 === 0 || y % 9 === 0 ? -0.6 : 0), x, y));
  for (let y = 150; y < 180; y++) for (let x = 0; x < 320; x++) { const c = x - (y - 150) * 0.9; if (c > 150 && c < 198 && di(x, y) < 0.45) R.pset(x, y, H('#3a4a6a')); }
  // la estantería con cajas de puros y carpetas, la percha con el sombrero y el abrigo
  R.rect(8, 30, 74, 150, K); madera(9, 31, 73, 149, RAM('#1a0e08', '#2a180c', '#3a2414', '#4a301c'), 72, 6, true);
  for (const sy of [58, 86, 114, 142]) { R.rect(9, sy, 73, sy + 2, H('#4a301c')); R.rect(9, sy + 3, 73, sy + 3, K); }
  for (let k = 0; k < 4; k++) { puros(12, 46 - k * 0 + 0, 28, 10, false, k + 5); }
  puros(42, 46, 28, 10, false, 9); puros(12, 74, 28, 10, false, 10); puros(42, 70, 28, 14, true, 11); libros(12, 72, 113, 22, 74); puros(12, 130, 58, 10, false, 12);
  tiñe(8, 30, 74, 150, H('#101828'), 0.45);
  R.linea(276, 52, 276, 150, K); R.linea(277, 52, 277, 150, H('#3a2a1c')); R.rect(270, 150, 284, 152, K);
  R.rect(270, 54, 284, 92, K); R.rect(271, 56, 283, 92, H('#14141c')); R.rect(271, 56, 272, 92, H('#2a2a36')); R.rect(268, 46, 286, 50, K); R.rect(271, 42, 283, 47, K); R.rect(272, 43, 282, 46, H('#1e1e28'));
  // la mesa de Milik (de canto) con el flexo, placas, la lupa y la taza
  R.rect(100, 134, 202, 140, K); R.rect(101, 134, 201, 138, H('#5a3a20')); R.rect(101, 134, 201, 134, H('#8a5a30')); for (const lx of [104, 196]) { R.rect(lx, 140, lx + 3, 156, K); R.rect(lx + 1, 140, lx + 2, 156, H('#3a2414')); }
  R.rect(110, 129, 136, 133, H('#3a4a52')); R.rect(111, 129, 135, 132, H('#8aa8b8')); R.rect(140, 129, 160, 133, H('#3a4a52')); R.rect(141, 129, 159, 132, H('#8aa8b8'));
  R.rect(180, 130, 186, 133, K); R.rect(181, 130, 185, 132, H('#e8e4dc'));
  R.linea(170, 133, 176, 110, K); R.linea(171, 133, 177, 110, H('#3a6a4a')); R.linea(176, 110, 160, 102, K); R.linea(176, 111, 160, 103, H('#3a6a4a')); R.rect(152, 100, 162, 106, K); R.rect(153, 101, 161, 105, H('#3a6a4a')); R.rect(166, 132, 176, 133, K);
};
const q10 = (t) => {
  capa('q10', fondoQ10);
  // «And one day»: las agujas del reloj dan vueltas y se paran
  { const g = ease(tramo(t, @Q(49.4), @Q(50.45))), am = -Math.PI / 2 + g * Math.PI * 14, ah = -Math.PI / 2 + 0.6 + g * Math.PI * 1.2;
    R.disco(150, 88, 5, H('#c8c4b4')); R.pset(150, 83, K); R.pset(155, 88, K); R.pset(150, 93, K); R.pset(145, 88, K);
    R.linea(150, 88, ri(150 + Math.cos(am) * 4), ri(88 + Math.sin(am) * 4), K); R.linea(150, 88, ri(150 + Math.cos(ah) * 3), ri(88 + Math.sin(ah) * 3), H('#5a3a20'));
    if (g > 0 && g < 1) for (let k = 1; k <= 3; k++) { const b2 = am - k * 0.5; R.pset(ri(150 + Math.cos(b2) * 4), ri(88 + Math.sin(b2) * 4), mez(K, H('#c8c4b4'), k / 4)); } }
  // por el ventanal: una estrella fugaz y la linterna del sereno que pasa entre las casas
  { const V = enArco(200, 252, 22, 108), u = tramo(t, @Q(50.0), @Q(50.7));
    if (u > 0 && u < 1) for (let i = 0; i < 6; i++) { const v = u - i * 0.03, x = ri(lerp(204, 246, v)), y = ri(lerp(30, 54, v)); if (v > 0 && V(x, y)) R.pset(x, y, i === 0 ? H('#ffffff') : mez(H('#c8d8ff'), H('#1a2448'), i / 6)); }
    const lx = ri(202 + ((t * 7) % 60)), ly = 103 + (Math.floor(t * 4) % 2); if (V(lx, ly)) { R.pset(lx, ly, H('#ffd870')); if (V(lx + 1, ly)) R.pset(lx + 1, ly, H('#c89a3a')); } }
  // el cono del flexo sobre la mesa
  for (let y = 106; y < 134; y++) for (let x = 120; x < 190; x++) { const w = (y - 106) * 1.1 + 4; if (Math.abs(x - 157) < w && di(x, y) < 0.38 + Math.sin(t * 9) * 0.02) R.pset(x, y, mez(R.pget(x, y), H('#ffe0a0'), 0.55)); }
  R.halo(157, 131, 22, [H('#3a2a18'), H('#6a4a24'), H('#a87a3a')], 0.8);
  for (let k = 0; k < 4; k++) { const s = (t * 0.5 + k / 4) % 1; R.pset(ri(183 + Math.sin(s * 8) * 2), ri(128 - s * 14), mez(H('#d8d4cc'), H('#1e2434'), s)); }
  polilla(157, 112, t, 8);
  // Milik vuelve de la estantería con la caja, la deja, saca un trozo con las pinzas y lo alza a la luz
  const va = ease(tramo(t, @Q(49.4), @Q(50.2))), deja = t > @Q(50.3), alza = ease(tramo(t, @Q(50.75), @Q(51.45))), mira = t > @Q(52.1);
  if (deja) puros(101, 127, 13, 7, t > @Q(50.5), 14);
  const sos = !deja ? true : mira ? false : [ri(lerp(104, 112, alza)), ri(lerp(132, 118, alza)) + ri(Math.sin(t * 2.2))];
  const m = R.actor(EN.milikEN, ri(lerp(58, 88, va)), 156, t, { dir: 1, anda: va > 0 && va < 1, salto: alza > 0 && !mira ? 0 : deja && !mira ? -1 : 0, sostiene: sos, sonrisa: mira || (alza >= 1 && t > @Q(51.5)), habla: mira && t > @Q(52.6) && parp(t, 9) });
  if (!deja && m && m.mano) puros(m.mano[0] - 6, m.mano[1] - 4, 13, 7, false, 14);
  if (deja && !mira && t > @Q(50.6) && m && m.mano) { const [hx, hy] = m.mano, px = hx + 6 + ri(alza * 5), py = hy - 4 - ri(alza * 9);
    R.linea(hx + 1, hy - 1, px - 1, py + 1, H('#a8b0b8')); R.pset(hx + 2, hy - 2, H('#e8ecf0'));
    T.d_fragmento(R, px, py, { escala: 1, ancho: 5, alto: 4, semilla: 41, sombra: false });
    if (alza >= 1) { const b2 = 0.5 + 0.5 * Math.sin(t * 7); R.halo(px, py - 1, 7, [H('#6a4a24'), H('#ffe0a0')], 0.45 * b2); R.pset(px - 1, py - 2, H('#2a1e18')); R.pset(px + 1, py - 2, H('#2a1e18')); R.pset(px, py - 1, H('#2a1e18')); if (b2 > 0.8) R.pset(px + 2, py - 4, H('#fff8e0')); } }
  // Atom coge un fragmento, lo acerca para mirarlo y se le pega en la frente
  const coge = t > @Q(49.9), pega = t > @Q(51.55), cara = pega ? (t < @Q(52.4) ? 'sorpresa' : 'guino') : coge ? 'sonrisa' : 'normal';
  const a = AT.atom(R, 214, 170, t, { dir: -1, pose: pega ? 'brazos' : coge ? 'sostiene' : t > @Q(49.4) ? 'senala' : 'quieto', cara });
  if (!coge) T.d_fragmento(R, 194, 131, { escala: 1, ancho: 10, alto: 7, semilla: 33, sombra: false });
  else if (!pega) { const u = ease(tramo(t, @Q(50.6), @Q(51.5))), [mx, my] = a.mano; T.d_fragmento(R, ri(lerp(mx, a.centro[0] - 1, u)), ri(lerp(my, a.centro[1] - 2, u)), { escala: 1, ancho: 10, alto: 7, semilla: 33, sombra: false }); }
  else { T.d_fragmento(R, ri(a.centro[0]), ri(a.centro[1] - 2), { escala: 1, ancho: 10, alto: 7, semilla: 33, sombra: false }); icono('!', ri(a.centro[0] - 2), ri(a.centro[1] - 30), t, @Q(51.6), H('#ffe890'), 3); AT.anillo(R, a.centro[0], a.centro[1] - 2, 14, 12, t, tramo(t, @Q(51.6), @Q(52.0))); }
};
// ── Q11 · la mesa de cristal de cerca (qumran·museo·mesa {encaja}): GOLPE: los trozos encajan uno a uno y en
//    «recognizes sentences» brillan; al lado, el códice etíope abierto: en «Ethiopian version» su renglón rojo se
//    enciende y un hilo de oro lo une al fragmento ──
const q11 = (t) => {
  const encaja = ease(tramo(t, @Q(53.25), @Q(55.6))), o = { encuadre: 'museo', camara: 'mesa', encaja };
  T.qumran(R, t, o);
  const br = tramo(t, @Q(55.5), @Q(56.0));
  const c = T.d_codice(R, 68, 170, { abierto: 1, escala: 2, t, brillo: br * (0.6 + 0.4 * Math.sin(t * 4)) });
  if (br > 0) { const [ax, ay] = [86, 140], [bx, by] = [150, 138], n = 26; for (let i = 0; i <= n; i++) { const u = i / n; if (u > br * 1.05) break; const x = ri(lerp(ax, bx, u)), y = ri(lerp(ay, by, u) - Math.sin(u * Math.PI) * 16); if ((i + Math.floor(t * 12)) % 3) { R.pset(x, y, H('#ffe890')); R.pset(x, y + 1, H('#c89a3a')); } } }
  if (t > @Q(56.3)) icono('!', 150, 92, t, @Q(56.3), H('#ffe890'), 3);
  T.qumranDelante(R, t, o);
};
// ── Q12 · junto al ventanal (FONDO LOCAL): Milik alza la placa a la luz en «holding the book of Enoch»; Atom, con el
//    trozo aún en la frente, se lo despega y se lo da: era el que faltaba, y encaja en «original language» ──
const fondoQ12 = () => {
  sillares(0, 0, 319, 150, 16, 8, RAM('#7a5a3a', '#a07c54', '#bc9a6c', '#d4b888', '#e8d2a8'), 81);
  const V = enArco(112, 192, 18, 124);
  for (let y = 18; y <= 124; y++) for (let x = 112; x <= 192; x++) if (V(x, y)) R.pset(x, y, rampa(RAM('#4a84cc', '#6a9ed8', '#94bce4', '#bcd6ec'), 0.6 + (y - 18) / 106 * 2.6, x, y));
  for (let x = 112; x <= 192; x++) { const y0 = ri(88 + Math.sin(x * 0.05) * 3); for (let y = y0; y <= 124; y++) if (V(x, y)) R.pset(x, y, rampa(RAM('#7a8a6a', '#9aa47e', '#b4b892'), 2 - (y - y0) * 0.02 + (hh(x >> 1, y, 4) - 0.5) * 0.6, x, y)); }
  for (const [x0, x1, y0] of [[114, 132, 100], [134, 150, 96], [164, 190, 102], [150, 166, 106]]) for (let y = y0; y <= 124; y++) for (let x = x0; x <= x1; x++) if (V(x, y)) R.pset(x, y, rampa(PIEDRA, (x === x0 ? 3.6 : x === x1 ? 1 : 2.4) + (y === y0 ? 1 : 0) + ((x * 3 + y) % 7 === 0 ? -1.2 : 0), x, y));
  R.disco(176, 98, 9, K); R.disco(176, 98, 8, H('#9a9aa4')); R.disco(174, 96, 4, H('#c8c8d0')); R.rect(175, 87, 176, 90, K);
  cipres(122, 112, 26); cipres(186, 118, 22);
  for (const x of [132, 152, 172]) R.linea(x, 20, x, 124, H('#2a2a30')); for (const y of [50, 74, 98]) R.linea(112, y, 192, y, H('#2a2a30'));
  marcoArco(112, 192, 18, 124, 4, PIEDRA);
  R.rect(108, 124, 196, 130, K); R.rect(109, 124, 195, 128, H('#f6eedc')); R.rect(109, 129, 195, 129, H('#8a7a62'));
  // el radiador bajo la ventana
  R.rect(120, 134, 184, 150, K); for (let x = 121; x < 184; x++) for (let y = 135; y < 150; y++) R.pset(x, y, (x - 121) % 5 === 0 ? H('#6a6a70') : (x - 121) % 5 === 1 ? H('#d8d8dc') : H('#a8a8b0'));
  // la vitrina de la izquierda con placas y tinajas, la foto enmarcada, la mesita con las cajas de puros
  R.rect(8, 56, 74, 156, K); madera(9, 57, 73, 155, RAM('#3a200e', '#5a3418', '#7a4a24', '#9a6232'), 82, 5, true);
  for (const [x0, y0] of [[13, 62], [43, 62], [13, 104], [43, 104]]) { R.rect(x0, y0, x0 + 26, y0 + 36, K); R.rect(x0 + 1, y0 + 1, x0 + 25, y0 + 35, H('#3a4450')); R.linea(x0 + 3, y0 + 30, x0 + 20, y0 + 4, H('#8a9aa8')); }
  tinaja(26, 96, true); placa(45, 72, 66, 90, 3, 2); placa(15, 112, 36, 128, 5, 2); tinaja(56, 138, true);
  R.rect(22, 26, 58, 50, K); R.rect(23, 27, 57, 49, H('#c8a040')); R.rect(25, 29, 55, 47, H('#e8e0cc')); for (let k = 0; k < 4; k++) T.d_fragmento(R, 30 + k * 7, 40 + (k % 2) * 4, { escala: 1, ancho: 5, alto: 4, semilla: 90 + k, sombra: false });
  R.rect(222, 118, 300, 122, K); R.rect(223, 118, 299, 120, H('#7a4a24')); R.rect(223, 118, 299, 118, H('#a8703a')); for (const lx of [226, 294]) R.rect(lx, 122, lx + 2, 156, K);
  puros(230, 108, 26, 9, false, 13); puros(232, 100, 22, 8, false, 14); puros(262, 106, 30, 11, true, 15);
  R.rect(290, 82, 296, 117, K); R.rect(291, 83, 295, 116, H('#c8a040')); R.disco(293, 80, 7, K); R.disco(293, 80, 6, H('#e8d8a0'));
  R.rect(188, 116, 196, 124, K); R.rect(189, 117, 195, 123, H('#b85a32')); for (const [fx, fy] of [[190, 112], [193, 110], [195, 113]]) { R.disco(fx, fy, 2, H('#e83a4a')); R.pset(fx, fy, H('#ffb0b8')); } R.pset(192, 115, H('#3a7a3a'));
  // el suelo de losas
  losas(0, 151, 319, 179, RAM('#6a523a', '#8a6c4e', '#a88a66', '#c4a880'), 83);
  // el haz de luz de la ventana en el suelo
  for (let y = 130; y < 180; y++) for (let x = 0; x < 320; x++) { const c = x + (y - 130) * 0.55; if (c > 116 && c < 190 && y > 150 && di(x, y) < 0.35) R.pset(x, y, mez(R.pget(x, y), H('#fff0c8'), 0.5)); }
};
const q12 = (t) => {
  capa('q12', fondoQ12);
  const V = enArco(112, 192, 18, 124); R.recorte([112, 18, 192, 86]); nubes(t, [112, 18, 192, 86], C3, [[0, 40, 30, 3], [120, 30, 24, 2]]); R.recorte(null);
  for (let k = 0; k < 3; k++) { const x = ri(112 + ((t * 10 + k * 30) % 80)), y = ri(44 + k * 8 + Math.sin(t * 3 + k) * 3); if (V(x - 2, y) && V(x + 2, y)) pajaro(x, y, t, H('#f4f4f4'), k); }
  motas(t, 116, 124, 200, 176, 12, H('#fff4d8'));
  // Milik alza la placa a la luz; los renglones brillan; Atom le da el trozo de su frente y encaja
  const al = ease(tramo(t, @Q(58.1), @Q(58.8))), mano = [ri(lerp(150, 154, al)), ri(lerp(146, 128, al))], encaja = t > @Q(60.75);
  R.actor(EN.milikEN, 132, 162, t, { dir: 1, sostiene: mano, sonrisa: t > @Q(58.9), sorpresa: encaja && t < @Q(61.2), habla: t > @Q(61.2) && parp(t, 8) });
  const px = mano[0] - 2, py = mano[1] - 14; R.rect(px - 12, py - 9, px + 12, py + 9, K);
  for (let y = py - 8; y <= py + 8; y++) for (let x = px - 11; x <= px + 11; x++) R.pset(x, y, mez(H('#cfe6ee'), H('#ffe8a0'), al * 0.5 + ((x - y) % 13 < 2 ? 0.3 : 0)));
  T.d_fragmento(R, px - 3, py + 6, { escala: 1, ancho: 14, alto: 10, semilla: 5, brillo: al * 0.7 + (encaja ? 0.3 * (1 - tramo(t, @Q(60.8), @Q(61.5))) : 0), t });
  const vuela = tramo(t, @Q(60.1), @Q(60.75)), quita = t > @Q(59.5);
  const a = AT.atom(R, 206, 164, t, { dir: -1, pose: !quita ? 'quieto' : vuela <= 0 ? 'sostiene' : 'saluda', cara: encaja ? 'sonrisa' : quita ? 'guino' : 'normal' });
  if (!quita) T.d_fragmento(R, ri(a.centro[0]), ri(a.centro[1] - 3), { escala: 1, ancho: 7, alto: 5, semilla: 33, sombra: false });
  else if (vuela <= 0) T.d_fragmento(R, ri(a.mano[0]), ri(a.mano[1]), { escala: 1, ancho: 7, alto: 5, semilla: 33, sombra: false });
  else if (!encaja) { const u = ease(vuela); T.d_fragmento(R, ri(lerp(a.mano[0], px + 5, u)), ri(lerp(a.mano[1], py + 2, u) - Math.sin(u * Math.PI) * 16), { escala: 1, ancho: 7, alto: 5, semilla: 33, sombra: false }); }
  if (encaja) { T.d_fragmento(R, px + 5, py + 2, { escala: 1, ancho: 7, alto: 5, semilla: 33, sombra: false, brillo: 1 - tramo(t, @Q(60.8), @Q(61.5)), t }); icono('!', px, py - 24, t, @Q(60.8), H('#ffe890'), 2); }
};
// ── Q13 · Judea, hace más de dos mil años (judea·escriba, 2.º uso, de noche): alguien lee en voz alta la copia de
//    Enoc a la luz del candil en «copies someone read»; un niño aparta la cortina, entra y se sienta a escuchar ──
const q13 = (t) => {
  const r = T.judea(R, t, { escribe: 0.9, soldadosT: @Q(61.9) });
  R.actor(EN.escribaEN, 118, 150, t, { dir: 1, sostiene: [ri(178 + Math.sin(t * 1.4) * 5), 140], habla: t > @Q(62.0) && parp(t, 7), sonrisa: t > @Q(63.8) });
  const u = ease(tramo(t, @Q(62.0), @Q(63.4))), nx = ri(lerp(300, 246, u));
  R.actor(EN.ninoEN, nx, 156, t, { dir: -1, anda: u > 0 && u < 1, sonrisa: u >= 1, sorpresa: t > @Q(64.6) });
  T.judeaDelante(R, t, {});
};
'''

Q3 = r'''
// ══════════ EN-QUMRAN · frase 3 («fechas»): 1976, −200 y el libro que falta ══════════
// ── Q14 · el estudio de Milik, veinte años de golpe (FONDO LOCAL): teclea, las pilas de papel crecen, por la ventana
//    pasan las estaciones, el calendario vuela y «20» en «20 years»; en «1976» cae el libro gordo y Milik alza los brazos ──
const ANOS14 = (t) => tramo(t, @Q(65.5), @Q(68.35));
const fondoQ14 = () => {
  for (let y = 0; y < 112; y++) for (let x = 0; x < 320; x++) { const d = ((x + (y >> 1) * 2) % 12 === 0 && y % 12 < 6) || ((x - (y >> 1) * 2 + 400) % 12 === 0 && y % 12 >= 6); R.pset(x, y, rampa(RAM('#8a7a5a', '#a8946a', '#c4ae80', '#d8c496'), 2.2 + (d ? 0.7 : 0) + (hh(x >> 3, y >> 3, 2) - 0.5) * 0.4 - y / 112 * 0.3, x, y)); }
  madera(0, 112, 319, 150, RAM('#2a160a', '#3e2412', '#56341c', '#6e4626'), 91, 38, true);
  for (let x = 0; x < 320; x++) { R.pset(x, 112, K); R.pset(x, 113, H('#8a5a30')); }
  // estanterías de libros a los lados (la de la derecha, por debajo de Atom)
  for (const [x0, x1, y0] of [[0, 70, 22], [250, 319, 52]]) { R.rect(x0, y0, x1, 150, K); madera(x0 + 1, y0 + 1, x1 - 1, 149, RAM('#2a160a', '#3e2412', '#56341c', '#6e4626'), 92, 6, true);
    for (let sy = y0 + 22; sy < 150; sy += 22) { libros(x0 + 3, x1 - 3, sy - 1, 18, sy + x0); R.rect(x0 + 1, sy, x1 - 1, sy + 2, H('#6e4626')); R.rect(x0 + 1, sy + 3, x1 - 1, sy + 3, K); } }
  // la ventana (el fuera, animado) con cortinas, el cuadro de la cueva
  R.rect(92, 24, 142, 84, K); R.rect(93, 25, 141, 83, H('#e8e0cc'));
  for (let y = 25; y < 84; y++) { R.pset(116, y, H('#e8e0cc')); R.pset(117, y, H('#b8b09c')); } for (let x = 93; x < 142; x++) { R.pset(x, 54, H('#e8e0cc')); R.pset(x, 55, H('#b8b09c')); }
  for (const [c0, c1] of [[84, 94], [140, 150]]) for (let y = 20; y < 96; y++) for (let x = c0; x <= c1; x++) R.pset(x, y, rampa(RAM('#5a1a1a', '#7a2a2a', '#9a3a3a', '#b85050'), 1.6 + Math.sin(x * 1.2) * 0.9 + (y > 88 ? -0.4 : 0), x, y));
  R.rect(82, 18, 152, 20, K); R.rect(83, 18, 151, 19, H('#c8a040'));
  R.rect(196, 30, 236, 58, K); R.rect(197, 31, 235, 57, H('#c8a040')); R.rect(199, 33, 233, 55, H('#e8dcc4')); for (let y = 34; y < 55; y++) for (let x = 200; x < 233; x++) { const d = Math.hypot((x - 216) / 9, (y - 46) / 6); R.pset(x, y, d < 1 ? H('#2a2018') : rampa(RAM('#a08060', '#c4a47c', '#dcc49a'), 1 + (y - 34) * 0.05 + (hh(x, y, 9) - 0.5) * 0.8, x, y)); }
  // la mesa (delante), con la lámpara verde, la taza, el cenicero
  R.rect(176, 104, 190, 118, K); R.linea(183, 118, 183, 108, H('#b8a060')); R.rect(172, 100, 194, 106, K); R.rect(173, 101, 193, 105, H('#2a6a4a')); R.rect(173, 101, 193, 101, H('#5aa07a'));
  losas(0, 151, 319, 179, RAM('#3a2412', '#56341c', '#74482a', '#8e5c36'), 93, 40, 6);
};
const mesaQ14 = () => { R.rect(84, 118, 246, 125, K); R.rect(85, 118, 245, 123, H('#6a3e1e')); R.rect(85, 118, 245, 119, H('#9a5e30')); R.rect(90, 125, 240, 152, K); madera(91, 126, 239, 151, RAM('#2a160a', '#4a2a14', '#663a1e', '#7e4c28'), 94, 26, true);
  for (const dx of [100, 186]) { R.rect(dx, 132, dx + 44, 146, K); R.rect(dx + 1, 133, dx + 43, 145, H('#5a3218')); R.rect(dx + 18, 138, dx + 26, 139, H('#d8b048')); } };
const q14 = (t) => {
  capa('q14', fondoQ14);
  const u = ANOS14(t), est = Math.floor(u * 20 * 4) % 4, an = ri(u * 20);
  // fuera de la ventana pasan las estaciones (cielo, árbol, nieve, hojas, lluvia)
  R.recorte([93, 25, 141, 83]);
  const CIE = [RAM('#c8d0dc', '#dfe4ec'), RAM('#7ab0e0', '#a8cce8'), RAM('#5a98dc', '#88b8e4'), RAM('#c8a878', '#e0c8a0')][u >= 1 ? 1 : est];
  for (let y = 25; y < 84; y++) for (let x = 93; x < 142; x++) if (!(x === 116 || x === 117 || y === 54 || y === 55)) R.pset(x, y, rampa(CIE, (y - 25) / 59 * 1.4, x, y));
  const HOJ = [null, H('#5aa04a'), H('#3a8a3a'), H('#d8782a')][u >= 1 ? 1 : est];
  R.linea(112, 84, 116, 52, H('#4a3020')); R.linea(113, 84, 117, 52, H('#6a4428')); R.linea(115, 64, 128, 50, H('#4a3020')); R.linea(115, 70, 100, 56, H('#4a3020'));
  if (HOJ) for (let k = 0; k < 40; k++) { const x = ri(98 + hh(k, 1, 95) * 36), y = ri(38 + hh(k, 2, 95) * 26); R.disco(x, y, 2, HOJ); R.pset(x - 1, y - 1, mez(HOJ, H('#ffffff'), 0.3)); }
  if (est === 0 && u < 1) for (let k = 0; k < 20; k++) R.pset(ri(94 + hh(k, 1, 96) * 46), ri(25 + ((hh(k, 2, 96) * 59 + t * 30) % 59)), H('#ffffff'));
  if (est === 3 && u < 1) for (let k = 0; k < 10; k++) { const x = ri(94 + hh(k, 1, 97) * 46 + Math.sin(t * 3 + k) * 3), y = ri(30 + ((hh(k, 2, 97) * 54 + t * 24) % 54)); R.pset(x, y, H('#e8902a')); }
  R.recorte(null);
  // el calendario que vuela y el contador de años
  R.rect(158, 30, 182, 58, K); R.rect(159, 31, 181, 57, H('#f4f0e4')); R.rect(159, 31, 181, 37, H('#c83a2a')); R.numero(String(1 + (ri(u * 600) % 31)), 170, 54, { centro: true });
  if (u > 0 && u < 1) for (let k = 0; k < 3; k++) { const s = (t * 3 + k / 3) % 1; R.rect(ri(162 + s * 30), ri(40 - s * 18), ri(170 + s * 30), ri(46 - s * 18), H('#f4f0e4')); }
  if (t > @Q(65.8)) { R.numero(String(Math.max(1, an)), 236, 96 - ri(3 * pop(t, @Q(66.38), 0.25)), { centro: true, tam: 16 }); R.icono('reloj', 256, 84, H('#fff4c0'), K, 2); }
  // Milik teclea detrás de la mesa; las pilas de papel crecen
  const cae = tramo(t, @Q(68.1), @Q(68.42)), llego = t > @Q(68.42);
  R.actor(EN.milikEN, 136, 126, t, { dir: -1, sostiene: llego ? false : [124 + (Math.floor(t * 12) % 2), 112], brazos: llego && t < @Q(70.0), sonrisa: llego, habla: !llego && parp(t, 3) });
  mesaQ14();
  R.rect(98, 106, 128, 118, K); R.rect(99, 107, 127, 117, H('#2a2a30')); R.rect(99, 107, 127, 108, H('#5a5a64')); for (let i = 0; i < 12; i++) R.pset(102 + i * 2, 113 + (i % 2), H('#d8d8dc')); R.rect(104, 96, 122, 107, K); R.rect(105, 97, 121, 106, H('#f4f0e4'));
  for (let i = 0; i < 4; i++) R.linea(107, 99 + i * 2, 107 + ri(hh(i, ri(t * 6), 4) * 12), 99 + i * 2, H('#4a4a5a'));
  const hp = llego ? 0 : ri(2 + u * 18); for (const [x0, k] of [[196, 0], [214, 1]]) { const h = Math.max(1, hp - k * 5); R.rect(x0, 118 - h, x0 + 14, 118, K); for (let y = 118 - h + 1; y < 118; y++) R.rect(x0 + 1, y, x0 + 13, y, y % 2 ? H('#f4f0e4') : H('#d8d4c8')); }
  // el libro gordo de 1976 cae sobre la mesa y levanta polvo
  if (cae > 0) { const by = ri(lerp(-20, 106, cae * cae)); R.rect(190, by, 232, by + 12, K); R.rect(191, by + 1, 231, by + 11, H('#1e3a6a')); R.rect(191, by + 1, 231, by + 2, H('#3a5a94')); R.rect(229, by + 1, 231, by + 11, H('#e8e0cc')); R.rect(196, by + 5, 224, by + 6, H('#d8b048')); R.rect(196, by + 8, 224, by + 8, H('#d8b048')); }
  if (llego) { polvo(211, 116, tramo(t, @Q(68.42), @Q(69.4)), 18, H('#e8e0cc')); for (let k = 0; k < 6; k++) { const s = tramo(t, @Q(68.42), @Q(69.6)), a = k / 6 * Math.PI * 2 + 0.3; if (s < 1) { const x = ri(211 + Math.cos(a) * s * 40), y = ri(110 + Math.sin(a) * s * 20 + s * s * 30); R.rect(x, y, x + 3, y + 2, H('#f4f0e4')); } } }
};
// ── Q15 · lo que contaban los pedazos (judea·cielo, 2.º uso, visto DENTRO de la forma de un fragmento sobre la mesa):
//    el cielo pasa de sepia a color en «scraps said»; Enoc camina con el ángel y en «journey through the heavens» el
//    ángel señala las puertas y se enciende la tercera ──
let MASK15 = null;
const mask15 = () => { if (MASK15) return MASK15; MASK15 = new Uint8Array(320 * 180);
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const a = Math.atan2((y - 96) / 80, (x - 162) / 146), r = 1 + Math.sin(a * 7 + 1) * 0.03 + Math.sin(a * 13) * 0.02 + (hh(ri(a * 30), 1, 15) - 0.5) * 0.035;
    const d = Math.hypot((x - 162) / 146, (y - 96) / 80) / r; MASK15[y * 320 + x] = d < 0.955 ? 2 : d < 1 ? 1 : 0; } return MASK15; };
const mesaQ15 = () => { madera(0, 0, 319, 179, RAM('#2a160a', '#3e2412', '#56341c', '#6e4626', '#865834'), 101, 10, false, 120);
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) if ((x - y + 600) % 41 < 2) R.pset(x, y, mez(R.pget(x, y), H('#d8e8f0'), 0.25));
  R.disco(298, 160, 10, K); R.disco(298, 160, 8, H('#a8c8d8')); R.disco(295, 157, 2, H('#ffffff')); R.linea(288, 168, 276, 178, K); R.linea(289, 168, 277, 178, H('#6a4020'));
  puros(6, 140, 40, 16, true, 16); };
const q15 = (t) => {
  const M = mask15(), MESA = capaB('q15m', mesaQ15), BUF = R.buf;
  const ang = ease(tramo(t, @Q(70.4), @Q(73.4))), ax = ri(lerp(96, 170, ang)), senala = t > @Q(75.3);
  T.judea(R, t, { encuadre: 'cielo', puerta: senala ? 2 : 0, angel: ax, angelDir: 1, vientos: 0.4 });
  const e = ease(tramo(t, @Q(70.6), @Q(73.8))), ex = ri(lerp(30, 120, e));
  R.actor(EN.enocEN, ex, 150, t, { dir: 1, anda: e > 0 && e < 1, brazos: t > @Q(75.6) && t < @Q(76.4), sonrisa: t > @Q(75.6), sorpresa: t > @Q(72.0) && t < @Q(72.9) });
  if (senala) AT.anillo(R, 237, 120, 18, 26, t, tramo(t, @Q(75.4), @Q(75.9)));
  T.judeaDelante(R, t, { encuadre: 'cielo' });
  const sep = 1 - tramo(t, @Q(70.5), @Q(71.4));
  for (let i = 0; i < 320 * 180; i++) { const m = M[i]; if (m === 0) BUF[i] = MESA[i]; else if (m === 1) { const x = i % 320, y = (i / 320) | 0; BUF[i] = hh(x, y, 3) > 0.5 ? H('#6a4a30') : H('#c8a878'); } else if (sep > 0) { const x = i % 320, y = (i / 320) | 0; if (di(x, y) < sep) BUF[i] = mez(BUF[i], H('#b89a6a'), 0.75); } }
};
// ── Q16 · la línea del tiempo de la galería (FONDO LOCAL): en la pared, la línea de −300 a 100; debajo, la vitrina
//    con los fragmentos por fechas; la conservadora lleva el del viaje por los cielos hasta el extremo de la izquierda
//    en «oldest» y en «200 BC» se enciende «−200» ──
const XA = (a) => 40 + (a + 300) / 400 * 250;
const fondoQ16 = () => {
  for (let y = 0; y < 124; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(RAM('#a89c88', '#c4b8a2', '#d8cdb6', '#e8dfca', '#f4ecda'), 2.4 + (hh(x >> 3, y >> 2, 2) - 0.5) * 0.5 + (hh(x, y, 3) - 0.5) * 0.3 - (y < 8 ? 1 : 0), x, y));
  for (let x = 0; x < 320; x++) { R.pset(x, 8, K); R.pset(x, 9, H('#8a6a40')); R.pset(x, 34, H('#6a4a28')); R.pset(x, 35, H('#a87a44')); R.pset(x, 36, K); }
  for (const lx of [190, 230, 266]) { R.rect(lx - 3, 10, lx + 3, 15, K); R.rect(lx - 2, 11, lx + 2, 14, H('#3a3a40')); for (let y = 16; y < 120; y++) for (let x = lx - 30; x < lx + 30; x++) { const w = (y - 16) * 0.3 + 3; if (Math.abs(x - lx) < w && di(x, y) < 0.22 * (1 - (y - 16) / 110)) R.pset(x, y, mez(R.pget(x, y), H('#fffbe8'), 0.6)); } }
  // fotos enmarcadas: los acantilados, una tinaja, la cueva por dentro
  for (const [x0, k] of [[180, 0], [212, 1], [244, 2]]) { R.rect(x0, 16, x0 + 26, 40, K); R.rect(x0 + 1, 17, x0 + 25, 39, H('#c8a040')); R.rect(x0 + 3, 19, x0 + 23, 37, H('#e8dcc4'));
    for (let y = 20; y < 37; y++) for (let x = x0 + 4; x < x0 + 23; x++) { let c = k === 0 ? (y < 27 ? H('#8ab8e0') : x - x0 > 12 + (y - 27) * 0.3 ? H('#d8c49a') : H('#b8a078')) : k === 1 ? (Math.abs(x - x0 - 13) < 4 + (y > 24 ? 1 : 0) && y > 21 ? H('#c89a6a') : H('#5a4a3a')) : (Math.hypot(x - x0 - 13, y - 26) < 6 ? H('#f4ecd8') : H('#4a3a2a')); R.pset(x, y, c); } }
  // la línea del tiempo pintada: flecha, marcas y los años
  for (let x = 28; x < 300; x++) { R.pset(x, 70, K); R.pset(x, 71, H('#5a4a3a')); } R.poligono([[300, 64], [310, 70.5], [300, 77]], K);
  for (const a of [-300, -250, -200, -150, -100, -50, 0, 50, 100]) { const x = ri(XA(a)), big = a % 100 === 0; R.linea(x, 70 - (big ? 6 : 3), x, 71 + (big ? 6 : 3), K); if (big) R.numero(String(a), x, 60, { centro: true }); }
  // el zócalo de madera
  madera(0, 124, 319, 152, RAM('#2a160a', '#3e2412', '#56341c', '#6e4626'), 111, 52, true); for (let x = 0; x < 320; x++) { R.pset(x, 124, K); R.pset(x, 125, H('#8a5a30')); }
  // el suelo de tarima
  madera(0, 152, 319, 179, RAM('#4a2a14', '#6a3e1e', '#8a5a30', '#a8743e'), 112, 5, false, 46);
  // la vitrina larga: cristal, terciopelo, los fragmentos bajo su fecha
  R.rect(20, 110, 300, 132, K); for (let y = 111; y < 132; y++) for (let x = 21; x < 300; x++) R.pset(x, y, rampa(RAM('#3a0e14', '#5a1a22', '#7a2a32'), 1 + (y - 111) / 21 + (hh(x, y, 4) - 0.5) * 0.5, x, y));
  for (const [a, sem] of [[-150, 3], [-100, 4], [-50, 5], [0, 6], [50, 7]]) T.d_fragmento(R, ri(XA(a)), 126, { escala: 2, ancho: 6 + (sem % 3), alto: 5, semilla: 120 + sem });
  for (let y = 111; y < 132; y++) for (let x = 21; x < 300; x++) if ((x - y * 2 + 900) % 37 < 3) R.pset(x, y, mez(R.pget(x, y), H('#e8f4f8'), 0.35));
  R.rect(18, 108, 302, 110, H('#c8a040')); R.rect(18, 132, 302, 136, K); madera(19, 133, 301, 150, RAM('#2a160a', '#4a2a14', '#663a1e', '#7e4c28'), 113, 18, true); for (const lx of [24, 160, 294]) R.rect(lx, 150, lx + 3, 160, K);
  // la tinaja de Qumrán en su peana (a la derecha, bajo la zona de Atom)
  R.rect(290, 94, 312, 108, K); R.rect(291, 95, 311, 107, H('#d8cdb6')); tinaja(301, 92, true);
};
const q16 = (t) => {
  capa('q16', fondoQ16);
  const anda = ease(tramo(t, @Q(77.0), @Q(79.3))), cx = ri(lerp(250, 96, anda)), pone = tramo(t, @Q(79.4), @Q(79.9)), puesto = t > @Q(79.9), luz = t > @Q(80.94);
  const fx = puesto ? ri(XA(-200)) : cx + 14, fy = puesto ? 126 : ri(lerp(140, 128, pone));
  // un visitante cruza por delante, despacio
  const v = tramo(t, @Q(76.6), @Q(82.9));
  const c = R.actor(EL.investigadora, cx, 166, t, { dir: -1, anda: anda > 0 && anda < 1, sostiene: puesto ? false : [cx + 14, fy + 2], sonrisa: luz, dedo: luz && t < @Q(82.4) });
  T.d_fragmento(R, fx, fy, { escala: 2, ancho: 7, alto: 6, semilla: 130, brillo: luz ? 0.6 + 0.4 * Math.sin(t * 5) : 0, t });
  for (const [dx, dy] of [[-3, -7], [3, -5]]) R.pset(fx + dx, fy + dy, H('#ffe060')); R.pset(fx - 3, fy - 8, H('#fff4c0'));
  if (luz) { const x = ri(XA(-200)); R.numero('-200', x, 60 - ri(3 * pop(t, @Q(80.94), 0.25)), { centro: true, tam: 16 }); AT.anillo(R, x, 54, 24, 12, t, tramo(t, @Q(80.94), @Q(81.4))); for (let y = 74; y < 108; y += 3) R.pset(x, y, H('#c8a040')); }
  R.actor(EL.senor30, ri(lerp(-20, 120, v)), 178, t, { dir: 1, anda: true, dedo: luz && t < @Q(81.8) });
};
// ── Q17 · el archivo (FONDO LOCAL): Atom sella en «late invention» la ficha del fragmento de −200 (visto bueno) y abre
//    los cinco cajones, uno tras otro; el segundo está vacío en «what was missing»: «?» ──
const CAJ = [100, 128, 156, 184, 212];
const fondoQ17 = () => {
  sillares(0, 0, 319, 150, 14, 7, RAM('#6a6a5e', '#8a887a', '#a6a494', '#bebcaa', '#d4d2c0'), 121);
  // ventana alta con barrotes y su haz
  R.rect(196, 22, 248, 60, K); for (let y = 23; y < 60; y++) for (let x = 197; x < 248; x++) R.pset(x, y, rampa(RAM('#8ab8e4', '#b4d4ee', '#dcecf6'), (y - 23) / 37 * 2, x, y)); for (let x = 204; x < 248; x += 8) R.rect(x, 23, x + 1, 59, H('#3a3a40'));
  for (let y = 60; y < 150; y++) for (let x = 120; x < 260; x++) { const c = x + (y - 60) * 0.5; if (c > 196 && c < 248 && di(x, y) < 0.18) R.pset(x, y, mez(R.pget(x, y), H('#fffbe8'), 0.5)); }
  // baldas con cajas de puros, carpetas, un rollo de mapas
  for (const sy of [52, 82]) { R.rect(86, sy, 186, sy + 3, K); R.rect(87, sy, 185, sy + 1, H('#8a5a30')); }
  puros(90, 40, 22, 11, false, 21); puros(114, 42, 20, 9, false, 22); libros(138, 184, 51, 18, 123); puros(90, 72, 24, 9, true, 23); libros(118, 160, 81, 22, 124); R.rect(164, 70, 184, 80, K); R.rect(165, 71, 183, 79, H('#e8dcc0')); R.rect(165, 71, 165, 79, H('#c8b898'));
  // el mueble de cajones (cinco), con su tirador y su número
  R.rect(86, 96, 234, 156, K); madera(87, 97, 233, 155, RAM('#2a160a', '#4a2a14', '#663a1e', '#7e4c28', '#965c32'), 125, 6, false, 0);
  R.rect(84, 94, 236, 96, H('#965c32')); R.rect(84, 93, 236, 93, K);
  for (let k = 0; k < 5; k++) { const x = CAJ[k] - 12; R.rect(x, 104, x + 24, 120, K); R.rect(x + 1, 105, x + 23, 119, H('#663a1e')); R.rect(x + 1, 105, x + 23, 105, H('#965c32')); R.rect(x + 8, 108, x + 16, 112, K); R.rect(x + 9, 109, x + 15, 111, H('#e8dcc0')); R.numero(String(k + 1), x + 12, 113, { centro: true }); R.rect(x + 9, 115, x + 15, 116, H('#d8b048'));
    R.rect(x, 124, x + 24, 150, K); R.rect(x + 1, 125, x + 23, 149, H('#5a3218')); R.rect(x + 1, 125, x + 23, 125, H('#865834')); }
  // el atril con la ficha del fragmento (−200) y el tampón
  R.rect(244, 128, 300, 132, K); R.rect(245, 128, 299, 130, H('#8a5a30')); R.rect(250, 132, 253, 158, K); R.rect(292, 132, 295, 158, K);
  R.rect(256, 108, 290, 127, K); R.rect(257, 109, 289, 126, H('#f4f0e4')); T.d_fragmento(R, 268, 122, { escala: 1, ancho: 10, alto: 8, semilla: 130, sombra: false }); R.numero('-200', 282, 124, { centro: true });
  losas(0, 151, 319, 179, RAM('#4a4a44', '#62625a', '#7a7a70', '#929286'), 126, 30, 7);
};
const q17 = (t) => {
  capa('q17', fondoQ17);
  motas(t, 150, 60, 250, 150, 10, H('#fffbe8'));
  const sella = t > @Q(84.5);
  if (sella) T.visto(R, 278 - ri(pop(t, @Q(84.5), 0.3) * 2), 110, 1);
  // Atom sella la ficha y recorre los cajones de derecha a izquierda, abriéndolos
  const ABRE = [@Q(86.9), @Q(87.75), @Q(86.5), @Q(86.1), @Q(85.75)];
  const u = ease(tramo(t, @Q(85.0), @Q(87.85))), x = t < @Q(85.0) ? 262 : ri(lerp(262, 136, u));
  for (let k = 0; k < 5; k++) { const ab = ease(tramo(t, ABRE[k], ABRE[k] + 0.3)); if (ab <= 0) continue; const x0 = CAJ[k] - 12, d = ri(ab * 5);
    R.rect(x0 - 1, 121 - 8 * ab, x0 + 25, 124, K); for (let y = ri(122 - 8 * ab); y < 124; y++) for (let xx = x0; xx <= x0 + 24; xx++) R.pset(xx, y, k === 1 ? H('#1a0e08') : (xx + y) % 4 ? H('#e8e4dc') : H('#c8c4bc'));
    if (k !== 1 && ab > 0.6) for (let i = 0; i < 3; i++) T.d_fragmento(R, x0 + 5 + i * 7, 122, { escala: 1, ancho: 5, alto: 3, semilla: 140 + k * 3 + i, sombra: false, brillo: 0.4 });
    R.rect(x0, 124 + d - 1, x0 + 24, 150 + d, K); R.rect(x0 + 1, 125 + d - 1, x0 + 23, 149 + d, H('#5a3218')); R.rect(x0 + 1, 124 + d, x0 + 23, 124 + d, H('#865834')); R.rect(x0 + 9, 136 + d, x0 + 15, 138 + d, H('#d8b048')); }
  const vacio = t > @Q(88.05);
  const a = AT.atom(R, x, 162, t, { dir: -1, pose: t < @Q(85.0) ? (t > @Q(84.2) ? 'brazos' : 'sostiene') : u < 1 ? 'camina' : vacio ? 'brazos' : 'senala', cara: vacio ? 'sorpresa' : sella ? 'sonrisa' : 'normal' });
  if (t < @Q(84.5) && a && a.mano) { const [mx, my] = a.mano, dy = t > @Q(84.2) ? -6 : 0; R.rect(mx - 3, my - 6 + dy, mx + 3, my - 2 + dy, K); R.rect(mx - 2, my - 5 + dy, mx + 2, my - 3 + dy, H('#7a4a24')); R.rect(mx - 4, my - 2 + dy, mx + 4, my + dy, H('#3a6a3a')); }
  if (vacio) icono('?', CAJ[1] - 5, 96, t, @Q(88.05), H('#ffe890'), 3);
};
// ── Q18 · el tablero de corcho (FONDO LOCAL): Atom, de luciérnaga, coloca cuatro piezas del libro (1, 3, 4 y 5) en
//    «every book of Enoch»; la segunda, las Parábolas, se queda vacía: «?» en «parables» ──
const PZ = [[112, 131], [131, 150], [150, 169], [169, 188], [188, 208]], PZC = RAM('#a83a3a', '#3a5aa0', '#3a8a5a', '#c08a2a', '#7a4aa0');
const emblema = (k, cx, cy) => { const O = H('#ffe890');
  if (k === 0) { for (let i = 0; i < 6; i++) { R.pset(cx - 1 - i, cy - i / 2, O); R.pset(cx + 1 + i, cy - i / 2, O); R.pset(cx - 1 - i, cy + 1 - i / 3, O); R.pset(cx + 1 + i, cy + 1 - i / 3, O); } R.rect(cx, cy - 2, cx, cy + 4, O); }
  if (k === 2) { R.disco(cx - 3, cy, 3, O); R.disco(cx + 4, cy - 2, 2, H('#f4f0e4')); R.disco(cx + 5, cy - 3, 2, PZC[2]); }
  if (k === 3) { R.rect(cx - 4, cy - 1, cx + 3, cy + 2, O); R.rect(cx + 3, cy - 3, cx + 5, cy, O); R.pset(cx - 4, cy + 3, O); R.pset(cx + 2, cy + 3, O); R.pset(cx + 5, cy - 4, O); }
  if (k === 4) { R.rect(cx - 4, cy - 3, cx + 4, cy + 3, O); R.rect(cx - 3, cy - 2, cx + 3, cy + 2, PZC[4]); R.linea(cx - 3, cy - 2, cx, cy + 1, O); R.linea(cx + 3, cy - 2, cx, cy + 1, O); } };
const pieza = (k, cx, cy) => { const w = PZ[k][1] - PZ[k][0]; R.rect(cx - w / 2, cy - 40, cx + w / 2, cy + 40, K); R.rect(cx - w / 2 + 1, cy - 39, cx + w / 2 - 1, cy + 39, PZC[k]); R.rect(cx - w / 2 + 1, cy - 39, cx - w / 2 + 2, cy + 39, mez(PZC[k], H('#ffffff'), 0.3)); R.rect(cx + w / 2 - 2, cy - 39, cx + w / 2 - 1, cy + 39, mez(PZC[k], K, 0.35));
  R.disco(ri(cx + w / 2), ri(cy - 10), 3, PZC[k]); emblema(k, ri(cx), ri(cy)); for (let y = cy - 30; y < cy + 32; y += 6) if (k !== 0 || y > cy + 8 || y < cy - 8) R.linea(ri(cx - w / 2 + 4), y, ri(cx + w / 2 - 4), y, mez(PZC[k], K, 0.25)); };
const fondoQ18 = () => {
  madera(0, 0, 319, 160, RAM('#2a1a10', '#3e2818', '#563820', '#6e4a2a', '#866034'), 131, 20, true);
  R.rect(72, 20, 248, 128, K); R.rect(73, 21, 247, 127, H('#8a5a30')); R.rect(73, 21, 247, 22, H('#b07a44'));
  for (let y = 25; y < 124; y++) for (let x = 77; x < 244; x++) R.pset(x, y, rampa(RAM('#8a6a44', '#a8845a', '#c09a6c', '#d4b080'), 1.8 + (hh(x, y, 5) - 0.5) * 1.6 + (hh(x >> 2, y >> 2, 6) - 0.5) * 0.6, x, y));
  // notas, fotos de fragmentos y los hilos rojos entre chinchetas
  for (const [x, y, w, h, c] of [[82, 30, 22, 16, '#f4f0d8'], [216, 30, 24, 18, '#e8e0cc'], [84, 96, 20, 22, '#f4e8a8'], [218, 92, 22, 24, '#e8f0f4']]) { R.rect(x, y, x + w, y + h, K); R.rect(x + 1, y + 1, x + w - 1, y + h - 1, H(c)); for (let yy = y + 5; yy < y + h - 2; yy += 3) R.linea(x + 3, yy, x + w - 4 - ((yy * 7) % 6), yy, H('#8a8a9a')); }
  T.d_fragmento(R, 228, 112, { escala: 1, ancho: 9, alto: 7, semilla: 150, sombra: false }); T.d_fragmento(R, 92, 44, { escala: 1, ancho: 8, alto: 6, semilla: 151, sombra: false });
  for (const [a, b, c, d] of [[93, 30, 112, 36], [228, 30, 208, 36], [94, 96, 112, 112], [228, 92, 208, 110]]) { R.linea(a, b, c, d, H('#c82a2a')); R.disco(a, b, 1, H('#e84a3a')); R.disco(c, d, 1, H('#e84a3a')); }
  // el contorno del libro con sus cinco huecos (línea de puntos)
  for (let k = 0; k < 5; k++) { const [x0, x1] = PZ[k]; for (let x = x0; x <= x1; x++) for (const y of [34, 114]) if (x % 3 === 0) R.pset(x, y, H('#4a3220')); for (let y = 34; y <= 114; y++) if (y % 3 === 0) { R.pset(x0, y, H('#4a3220')); R.pset(x1, y, H('#4a3220')); } }
  // la mesa con la lámpara, los libros, la caja de las piezas y la taza
  R.rect(30, 140, 290, 146, K); R.rect(31, 140, 289, 144, H('#7a4a24')); R.rect(31, 140, 289, 140, H('#a8703a')); R.rect(36, 146, 284, 160, K); madera(37, 147, 283, 159, RAM('#2a160a', '#4a2a14', '#663a1e', '#7e4c28'), 132, 13, false);
  libros(40, 76, 139, 16, 133); R.rect(84, 120, 90, 139, K); R.rect(85, 120, 89, 138, H('#c8a040')); R.rect(78, 114, 98, 121, K); R.rect(79, 115, 97, 120, H('#3a6a4a'));
  R.rect(236, 128, 266, 139, K); R.rect(237, 129, 265, 138, H('#c8b080')); R.rect(237, 129, 265, 130, H('#e8d8a8')); R.disco(280, 136, 4, K); R.disco(280, 136, 3, H('#e8e4dc')); R.rect(282, 134, 285, 135, K);
  madera(0, 160, 319, 179, RAM('#3a2412', '#56341c', '#74482a', '#8e5c36'), 134, 5, false, 40);
};
const q18 = (t) => {
  capa('q18', fondoQ18);
  // las cuatro piezas: Atom las lleva una a una desde la caja; luego se para ante el hueco vacío
  const VIAJES = [[0, @Q(88.95), @Q(89.6)], [2, @Q(89.65), @Q(90.3)], [3, @Q(90.35), @Q(91.0)], [4, @Q(91.05), @Q(91.75)]];
  let ax = 250, ay = 120, lleva = -1;
  for (const [k, a, b] of VIAJES) { const cx = (PZ[k][0] + PZ[k][1]) / 2, cy = 74; if (t >= b) pieza(k, cx, cy); else if (t >= a) { const u = ease(tramo(t, a, b)); ax = lerp(250, cx, u); ay = lerp(124, cy - 48, u) - Math.sin(u * Math.PI) * 20; lleva = k; } }
  if (t > @Q(91.75)) { const u = ease(tramo(t, @Q(91.85), @Q(92.6))); ax = lerp(198, 140, u); ay = lerp(26, 60, u) + Math.sin(t * 4) * 2; }
  const vacio = t > @Q(93.1); if (vacio) { icono('?', 133, 60, t, @Q(93.1), H('#ffe890'), 3); AT.anillo(R, 140, 74, 14, 44, t, tramo(t, @Q(93.1), @Q(93.6))); }
  if (lleva >= 0) { const w = PZ[lleva][1] - PZ[lleva][0]; R.recorte([0, 0, 319, 179]); R.rect(ri(ax - w / 4), ri(ay + 8), ri(ax + w / 4), ri(ay + 28), K); R.rect(ri(ax - w / 4) + 1, ri(ay + 9), ri(ax + w / 4) - 1, ri(ay + 27), PZC[lleva]); emblema(lleva, ri(ax), ri(ay + 18)); }
  AT.luciernaga(R, ri(ax), ri(ay), t, { dir: -1, cara: vacio ? 'triste' : t > @Q(91.8) ? 'sorpresa' : 'sonrisa', brillo: 0.9 });
};
// ── Q19 · el seminario de hoy (FONDO LOCAL, ÚLTIMO PLANO: lo congela en-fechar): en la pantalla, el libro con el hueco;
//    en «mysterious» se proyecta una figura de luz sin cara con «?»; en «scholars still argue» discuten: señalan, se
//    enfadan, golpean la mesa y salen las «?» ──
const fondoQ19 = () => {
  for (let y = 0; y < 150; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(RAM('#8a9488', '#a2ac9e', '#b8c0b2', '#ccd2c4'), 2.2 + (hh(x >> 3, y >> 3, 2) - 0.5) * 0.4 + (hh(x, y, 3) - 0.5) * 0.3, x, y));
  for (let x = 0; x < 320; x++) { R.pset(x, 6, H('#d8dcd0')); R.pset(x, 7, H('#6a7268')); }
  madera(0, 104, 319, 150, RAM('#2a160a', '#3e2412', '#56341c', '#6e4626', '#865834'), 141, 40, true); for (let x = 0; x < 320; x++) { R.pset(x, 104, K); R.pset(x, 105, H('#a87a44')); }
  // la pizarra blanca con esquemas (cajas, flechas, números, sin letras)
  R.rect(8, 28, 92, 92, K); R.rect(9, 29, 91, 91, H('#f4f6f2')); R.rect(8, 92, 92, 95, H('#8a8a90'));
  for (let k = 0; k < 5; k++) { const x = 14 + k * 15; R.rect(x, 40, x + 11, 58, H(k === 1 ? '#c83a3a' : '#2a4a8a')); R.rect(x + 1, 41, x + 10, 57, H('#f4f6f2')); R.numero(String(k + 1), x + 6, 54, { centro: true }); }
  R.icono('?', 30, 44, H('#c83a3a'), H('#f4f6f2'), 1); for (let x = 14; x < 84; x++) R.pset(x, 72 + ri(Math.sin(x * 0.3) * 3), H('#2a4a8a')); R.linea(20, 82, 70, 82, H('#3a8a4a')); R.poligono([[70, 79], [76, 82], [70, 85]], H('#3a8a4a'));
  // la pantalla colgada
  R.rect(100, 16, 214, 92, K); R.rect(101, 17, 213, 91, H('#f4f4f0')); R.rect(98, 14, 216, 16, H('#3a3a40')); for (let x = 101; x < 214; x++) R.pset(x, 91, H('#c8c8c4'));
  // la ventana con persianas a la derecha, una planta
  R.rect(232, 30, 272, 96, K); for (let y = 31; y < 96; y++) for (let x = 233; x < 272; x++) R.pset(x, y, (y - 31) % 4 < 3 ? rampa(RAM('#c8d4dc', '#dce6ec', '#eef4f6'), 1 + (x - 233) / 39, x, y) : H('#8a949c'));
  R.rect(286, 84, 300, 104, K); R.rect(287, 85, 299, 103, H('#b85a32')); for (let k = 0; k < 14; k++) { const a = -Math.PI / 2 + (k - 7) * 0.22, l = 12 + (k % 3) * 4; R.linea(293, 84, ri(293 + Math.cos(a) * l), ri(84 + Math.sin(a) * l), H(k % 2 ? '#3a7a3a' : '#5aa04a')); }
  losas(0, 151, 319, 179, RAM('#4a4a50', '#5e5e66', '#72727a', '#88888e'), 142, 32, 7);
};
const mesaQ19 = () => { R.rect(26, 146, 294, 152, K); R.rect(27, 146, 293, 150, H('#c8b898')); R.rect(27, 146, 293, 146, H('#e8dcc0')); R.rect(30, 152, 290, 168, K); madera(31, 153, 289, 167, RAM('#2a160a', '#4a2a14', '#663a1e', '#7e4c28'), 143, 15, false);
  for (const [x, w] of [[40, 18], [92, 14], [196, 20], [238, 16]]) { R.rect(x, 142, x + w, 145, K); R.rect(x + 1, 142, x + w - 1, 144, H('#f4f0e4')); }
  for (const x of [70, 128, 228, 276]) { R.rect(x, 138, x + 4, 145, K); R.rect(x + 1, 139, x + 3, 144, H('#e8e4dc')); }
  R.rect(150, 136, 172, 145, K); R.rect(151, 137, 171, 144, H('#3a3a44')); R.rect(151, 137, 171, 137, H('#6a6a78')); R.disco(166, 140, 2, H('#a8d8ff')); R.rect(110, 140, 124, 145, K); R.rect(111, 141, 123, 144, H('#2a2a30')); R.rect(112, 136, 122, 140, H('#4a5a6a')); };
const q19 = (t) => {
  capa('q19', fondoQ19);
  // el haz del proyector hasta la pantalla
  for (let y = 92; y < 138; y++) for (let x = 120; x < 200; x++) { const u = (138 - y) / 46, w = 3 + u * 50; if (Math.abs(x - (166 - u * 9)) < w && di(x, y) < 0.16) R.pset(x, y, mez(R.pget(x, y), H('#fffbe8'), 0.5)); }
  // lo proyectado: el libro con el hueco y, en «mysterious», la figura de luz sin cara con «?»
  const fig = t > @Q(95.4); R.recorte([101, 17, 213, 90]);
  for (let k = 0; k < 5; k++) { const x0 = 128 + k * 12; if (k === 1) { for (let y = 26; y < 82; y += 2) { R.pset(x0, y, H('#8a8a90')); R.pset(x0 + 11, y, H('#8a8a90')); } continue; } R.rect(x0, 26, x0 + 11, 82, K); R.rect(x0 + 1, 27, x0 + 10, 81, PZC[k]); emblema(k, x0 + 6, 54); }
  if (!fig) R.icono('?', 136, 46, H('#c83a3a'), H('#f4f4f0'), 2);
  else { const g = tramo(t, @Q(95.4), @Q(96.2)); for (let y = 30; y < 82; y++) for (let x = 128; x < 140; x++) { const cab = Math.hypot(x - 134, y - 38) < 4.5, cue = y > 43 && Math.abs(x - 134) < 2 + (y - 43) * 0.13; if ((cab || cue) && di(x, y) < g) R.pset(x, y, y % 2 ? H('#fff4c0') : H('#ffe890')); } R.icono('?', 145, 24, H('#c89a3a'), H('#f4f4f0'), 2); }
  R.recorte(null);
  // los cuatro estudiosos detrás de la mesa: miran la pantalla y luego discuten
  const disc = t > @Q(97.6), ph = (a, b) => t > a && t < b;
  R.actor(EL.profesor, 46, 147, t, { dir: 1, dedo: ph(@Q(97.6), @Q(98.8)) || ph(@Q(99.9), @Q(100.8)), habla: ph(@Q(97.6), @Q(98.9)) && parp(t, 9), sorpresa: ph(@Q(95.5), @Q(96.4)) });
  R.actor(EL.investigadora, 96, 147, t, { dir: disc ? 1 : 1, enfado: ph(@Q(98.6), @Q(99.8)), habla: ph(@Q(98.6), @Q(99.8)) && parp(t, 10), brazos: ph(@Q(99.0), @Q(99.6)), sorpresa: ph(@Q(95.6), @Q(96.4)) });
  R.actor(EL.estudioso, 200, 147, t, { dir: -1, dedo: ph(@Q(97.9), @Q(99.0)), habla: ph(@Q(99.3), @Q(100.6)) && parp(t, 9), enfado: ph(@Q(99.3), @Q(100.6)), salto: ph(@Q(99.3), @Q(99.55)) ? 2 : 0 });
  const golpe = ph(@Q(98.55), @Q(98.8));
  R.actor(EL.arqueologo, 248, 147, t, { dir: -1, sostiene: golpe ? [244, 147] : false, enfado: t > @Q(98.4), habla: ph(@Q(98.9), @Q(100.1)) && parp(t, 8), sorpresa: ph(@Q(95.5), @Q(96.4)) });
  mesaQ19();
  if (golpe || ph(@Q(98.55), @Q(99.1))) for (let k = 0; k < 3; k++) { const s = tramo(t, @Q(98.55), @Q(99.1)); R.rect(ri(238 + k * 8 - s * 6), ri(140 - s * 14 - k * 2), ri(244 + k * 8 - s * 6), ri(141 - s * 14 - k * 2), H('#f4f0e4')); }
  icono('?', 53, 104, t, @Q(97.8)); icono('?', 103, 102, t, @Q(98.7)); icono('?', 205, 104, t, @Q(99.4)); icono('!', 254, 104, t, @Q(98.6), H('#ff9080'));
};
'''

FECHAR = r'''
// ══════════ EN-FECHAR · la PAUSA «fíjate» 4: cómo se fecha un pergamino ══════════
// los instantes congelados de cada plano (segundos de en-qumran); el primero es el ÚLTIMO fotograma de en-qumran
const TF19 = 100.70, TF11 = 57.9, TF8 = 40.4, TF9 = 48.7, TF5 = 24.6, TF1 = 5.2, TF2 = 9.2, TF6 = 28.2, TF16 = 81.8;
const VOZ = [[@F(0.2), @F(4.94)], [@F(6.64), @F(9.66)], [@F(10.48), @F(16.12)], [@F(16.8), @F(20.14)], [@F(21.12), @F(26.54)], [@F(27.56), @F(30.94)], [@F(32.6), @F(32.9)], [@F(34.36), @F(38.94)], [@F(39.92), @F(40.92)], [@F(42.04), @F(44.82)]];
const habla = (t) => (VOZ.some(([a, b]) => t > a && t < b) && Math.sin(t * 17) > -0.2 ? 1 : 0);
const congela = (f, tf, u = 1) => { f(tf); AT.pausa(R, u); vin(u); };
// el perchero de las letras de moda que sube del suelo al aparecer (k 0–1)
const letras = (x, y, t, k, o) => { if (k <= 0) return null; const dy = ri((1 - ease(k)) * 150); const r = T.pausa(R, x, y + dy, t, { cual: 'letras', s: 2, numero: false, ...o }); R.recorte(null); return r; };
const F2 = @F(6.64), F3 = @F(10.48), F4 = @F(16.8), F5 = @F(21.12), F6 = @F(27.56), F7 = @F(32.6), F8 = @F(36.66), F9 = @F(42.04);
// ── F1 · el seminario congelado (costura con el último fotograma de en-qumran): entra Atom y en «the age of a scrap of
//    parchment» saca un fragmento y lo levanta: el reloj y la «?» ──
const f1 = (t) => {
  congela(q19, TF19, ease(tramo(t, 0, 0.35)));
  const u = ease(tramo(t, @F(0.3), @F(1.8))), x = ri(lerp(352, 232, u)), saca = t > @F(3.7);
  const a = AT.atom(R, x, 176, t, { s: 2, dir: -1, pose: u < 1 ? 'camina' : saca ? 'sostiene' : t > @F(1.9) ? 'senala' : 'quieto', cara: saca ? 'sonrisa' : 'normal', habla: habla(t) });
  if (saca && a) { const k = ease(tramo(t, @F(3.7), @F(4.4))); T.d_fragmento(R, ri(a.mano[0] - 4), ri(a.mano[1] - 6 * k), { escala: 2, ancho: 9, alto: 7, semilla: 130, brillo: tramo(t, @F(4.46), @F(4.9)) * 0.6, t }); }
  icono('reloj', 176, 96, t, @F(3.86), H('#fff4c0'), 3); icono('?', 204, 96, t, @F(4.3), H('#ffe890'), 3);
};
// ── F2 · la mesa de cristal congelada: sube el perchero de las letras y en «changes over time just like fashion» cada
//    letra cambia de traje, una época tras otra ──
const f2 = (t) => {
  congela(q11, TF11);
  letras(206, 172, t, tramo(t, F2 + 0.05, F2 + 0.55), { epoca: 4 * ease(tramo(t, @F(7.3), @F(9.7))) });
  AT.atom(R, 66, 176, t, { s: 2, dir: 1, pose: t < @F(7.2) ? 'quieto' : t < @F(9.2) ? 'senala' : 'brazos', cara: t > @F(9.2) ? 'guino' : 'sonrisa', habla: habla(t) });
};
// ── F3 · la sala del museo congelada: «1000» en «thousands of manuscripts»; en «recognizes an era» las letras vuelven
//    a una época y en «the shape of a letter» Atom rodea una con su órbita ──
const f3 = (t) => {
  congela(q8, TF8);
  const r = letras(214, 172, t, 1, { epoca: 4 - 2 * ease(tramo(t, @F(13.4), @F(14.6))) });
  cifra('1000', 90, 70, t, @F(12.0), { tam: 16 });
  if (t > @F(15.5)) AT.anillo(R, 214, 116, 16, 22, t, tramo(t, @F(15.5), @F(16.0)));
  AT.atom(R, 92, 176, t, { s: 2, dir: 1, pose: t < @F(13.2) ? 'piensa' : 'senala', cara: t > @F(15.6) ? 'sonrisa' : 'normal', habla: habla(t) });
};
// ── F4 · el rompecabezas congelado: GAG: en «a photo from the 1980s» cae una foto con colores de los 80… y es Atom de
//    pequeño con hombreras; Atom se queda de piedra y se tapa, avergonzado ──
const f4 = (t) => {
  congela(q9, TF9);
  letras(204, 172, t, 1, { epoca: 2, foto: ease(tramo(t, @F(17.9), @F(18.7))) });
  cifra('1980', 132, 58, t, @F(18.72), { tam: 16 });
  const ve = t > @F(19.0), tapa = t > @F(20.0);
  AT.atom(R, 64, 176, t, { s: 2, dir: 1, pose: tapa ? 'brazos' : ve ? 'quieto' : 'senala', cara: tapa ? 'guino' : ve ? 'sorpresa' : 'normal', habla: habla(t) });
  icono('!', 60, 102, t, @F(19.0), H('#ffe890'), 3);
};
// ── F5 · la cueva congelada: «30» en «30 years»; Atom, que es un átomo, en «carbon 14» se señala: «14» y su órbita; en
//    «in the parchment», un hilo de puntos va de su núcleo al fragmento ──
const f5 = (t) => {
  congela(q5, TF5);
  T.d_fragmento(R, 214, 150, { escala: 3, ancho: 12, alto: 8, semilla: 131, brillo: tramo(t, @F(26.4), @F(26.9)) * 0.7, t });
  cifra('30', 120, 64, t, @F(21.88), { tam: 16 });
  const a = AT.atom(R, 84, 176, t, { s: 2, dir: 1, pose: t < @F(24.9) ? 'quieto' : t < @F(26.3) ? 'piensa' : 'senala', cara: t > @F(25.4) ? 'sonrisa' : 'normal', habla: habla(t), extra: t > @F(25.38) });
  if (t > @F(25.38) && a) { AT.anillo(R, a.centro[0], a.centro[1], 26, 22, t, tramo(t, @F(25.38), @F(25.9))); cifra('14', ri(a.centro[0] + 46), ri(a.centro[1] - 26), t, @F(25.38), { tam: 16 }); }
  if (t > @F(26.54) && a) { const n = 30, g = tramo(t, @F(26.54), @F(27.2)); for (let i = 0; i <= n * g; i++) { const u = i / n, x = ri(lerp(a.centro[0] + 20, 206, u)), y = ri(lerp(a.centro[1], 138, u) - Math.sin(u * Math.PI) * 14); if ((i + Math.floor(t * 10)) % 2) R.pset(x, y, H('#ffe890')); } }
};
// ── F6 · el campamento congelado: la cabra, a color, pasta junto a Atom; en «the animal whose skin» sale a su lado una
//    hoja de pergamino; en «when the animal… died», el reloj: lo que mide el carbono ──
const f6 = (t) => {
  congela(q1, TF1);
  const c = ease(tramo(t, @F(27.6), @F(28.6))), cx = ri(lerp(330, 176, c));
  cabra(cx, 172, t, -1, RAM('#2a2420', '#5a4a3e', '#d8ccb8')); cabra(cx + 4, 173, t + 0.3, -1, RAM('#2a2420', '#5a4a3e', '#8a7a68'));
  if (t > @F(28.6)) AT.anillo(R, cx + 2, 166, 16, 10, t, tramo(t, @F(28.6), @F(29.0)) * (1 - tramo(t, @F(30.6), @F(30.9))));
  if (t > @F(29.26)) { const k = ease(tramo(t, @F(29.26), @F(29.8))); T.d_fragmento(R, 238, ri(lerp(176, 150, k)), { escala: 3, ancho: 12, alto: 9, semilla: 132, tono: 'claro' }); for (let i = 0; i < 8; i++) if ((i + Math.floor(t * 8)) % 2) R.pset(cx + 16 + i * 3, 158 - ri(Math.sin(i / 7 * Math.PI) * 6), H('#ffe890')); }
  icono('reloj', 230, 98, t, @F(30.94), H('#fff4c0'), 3); if (t > @F(30.94)) AT.anillo(R, 240, 104, 16, 14, t, tramo(t, @F(30.94), @F(31.4)));
  AT.atom(R, 100, 176, t, { s: 2, dir: 1, pose: t < @F(28.4) ? 'quieto' : t < @F(30.8) ? 'senala' : 'saluda', cara: 'sonrisa', habla: habla(t) });
};
// ── F7 · los acantilados congelados: en «2025» sale la pantalla de pie con su red de puntos que compara letras ──
const f7 = (t) => {
  congela(q2, TF2);
  cifra('2025', 214, 44, t, @F(32.78), { tam: 16 });
  letras(208, 172, t, tramo(t, F7 + 0.05, F7 + 0.5), { epoca: 1, red: 0.55 * ease(tramo(t, @F(33.4), @F(36.4))) });
  AT.atom(R, 70, 176, t, { s: 2, dir: 1, pose: t < @F(34.3) ? 'saluda' : 'senala', cara: 'sonrisa', habla: habla(t) });
};
// ── F8 · la biblioteca escondida congelada: la red aprende a fechar la letra en «learned to date the handwriting»; en
//    «named Enoch», el códice al lado de la pantalla y Atom guiña ──
const f8 = (t) => {
  congela(q6, TF6);
  letras(204, 172, t, 1, { epoca: 1, red: lerp(0.55, 1, ease(tramo(t, @F(36.7), @F(39.0)))) });
  if (t > @F(40.92)) T.d_codice(R, 286, 172, { escala: 2, t, brillo: 1 - tramo(t, @F(41.2), @F(42.0)) });
  AT.atom(R, 70, 176, t, { s: 2, dir: 1, pose: t < @F(40.8) ? 'senala' : 'brazos', cara: t > @F(40.92) ? 'guino' : 'normal', habla: habla(t) });
};
// ── F9 · la línea del tiempo congelada: en «even older» Atom empuja el fragmento del cielo más a la izquierda, más allá
//    de −200: «!» ──
const f9 = (t) => {
  congela(q16, TF16);
  const k = ease(tramo(t, @F(43.6), @F(44.6))), fx = ri(lerp(XA(-200), XA(-240), k));
  T.d_fragmento(R, fx, 126, { escala: 2, ancho: 7, alto: 6, semilla: 130, brillo: 0.5 + 0.4 * Math.sin(t * 5), t });
  if (t > @F(44.6)) AT.anillo(R, fx, 122, 14, 10, t, tramo(t, @F(44.6), @F(45.0)));
  const ax = ri(lerp(150, 120, k));
  AT.atom(R, ax, 176, t, { s: 2, dir: -1, pose: k > 0 && k < 1 ? 'camina' : t > @F(44.6) ? 'brazos' : 'senala', cara: t > @F(44.6) ? 'sorpresa' : 'sonrisa', habla: habla(t) });
  icono('!', ax - 4, 102, t, @F(44.7), H('#ffe890'), 3);
};
'''

Q_RODAR = r'''
// la barra del año: 1952 en las cuevas y el museo; los años de Milik (1952 → 1956); 1976 al publicar; −200 cuando se
// enciende en la línea del tiempo; 2026 en el seminario de hoy; sin barra en los planos imaginados del pasado (q6, q13, q15)
const AÑO = (t) => t < @Q(25.52) ? 1952 : t < @Q(32.23) ? null : t < @Q(36.93) ? 1952 : t < @Q(42.61) ? 1952 + Math.floor(4 * tramo(t, @Q(38.6), @Q(41.0)))
  : t < @Q(61.59) ? 1956 : t < @Q(65.44) ? null : t < @Q(70.3) ? 1956 + ri(20 * ANOS14(t)) : t < @Q(76.52) ? null : t < @Q(82.94) ? (t < @Q(80.94) ? 1976 : -200) : t < @Q(94.22) ? 1976 : 2026;
const efectos = [[@Q(2.3), 'pasos'], [@Q(3.9), 'burbujas'], [@Q(6.0), 'pasos'], [@Q(9.6), 'golpecito'], [@Q(11.0), 'golpecito'], [@Q(12.95), 'golpecito'], [@Q(15.2), 'brillo'], [@Q(18.05), 'papel'],
  [@Q(21.15), 'golpecito'], [@Q(22.75), 'interruptor'], [@Q(24.3), 'brillo'], [@Q(26.95), 'papel'], [@Q(27.4), 'golpecito'], [@Q(29.35), 'rafaga'],
  [@Q(32.3), 'motor'], [@Q(33.3), 'puerta'], [@Q(35.0), 'pasos'], [@Q(39.0), 'tic'], [@Q(41.0), 'golpecito'], [@Q(43.5), 'tic'], [@Q(46.05), 'boing'], [@Q(47.45), 'pop'], [@Q(48.4), 'tic'],
  [@Q(49.5), 'tic'], [@Q(50.35), 'golpecito'], [@Q(51.55), 'pop'], [@Q(53.6), 'tic'], [@Q(54.5), 'tic'], [@Q(55.6), 'brillo'], [@Q(58.6), 'brillo'], [@Q(60.8), 'pop'], [@Q(62.2), 'pasos'],
  [@Q(65.6), 'tecleo'], [@Q(68.42), 'golpecito'], [@Q(70.6), 'brillo'], [@Q(75.4), 'whoosh'], [@Q(77.2), 'pasos'], [@Q(79.7), 'tic'], [@Q(80.95), 'pop'],
  [@Q(84.5), 'sello'], [@Q(85.8), 'golpecito'], [@Q(86.6), 'golpecito'], [@Q(87.8), 'golpecito'], [@Q(88.05), 'pop'], [@Q(89.6), 'pop'], [@Q(90.3), 'pop'], [@Q(91.0), 'pop'], [@Q(91.75), 'pop'], [@Q(93.1), 'boing'],
  [@Q(95.4), 'interruptor'], [@Q(98.6), 'palmada'], [@Q(99.4), 'pop']];
T.rodar(E, R, [[0, q1], [@Q(5.68), q2], [@Q(10.14), q3], [@Q(14.10), q4], [@Q(20.34), q5], [@Q(25.52), q6], [@Q(32.23), q7], [@Q(36.93), q8], [@Q(42.61), q9], [@Q(49.35), q10],
  [@Q(53.13), q11], [@Q(58.03), q12], [@Q(61.59), q13], [@Q(65.44), q14], [@Q(70.3), q15], [@Q(76.52), q16], [@Q(82.94), q17], [@Q(88.9), q18], [@Q(94.22), q19]], { cartela: '1952', año: AÑO, efectos });
'''

F_RODAR = r'''
// la barra del año dice el año del mundo congelado de cada plano
const AÑOF = (t) => t < F2 ? 2026 : t < F3 ? 1956 : t < F4 ? 1955 : t < F5 ? 1956 : t < F8 ? 1952 : t < F9 ? null : -200;
const efectos = [[@F(0.5), 'pasos'], [@F(3.9), 'pop'], [@F(4.5), 'papel'], [@F(6.8), 'whoosh'], [@F(7.5), 'tic'], [@F(8.3), 'tic'], [@F(9.1), 'tic'], [@F(12.0), 'pop'], [@F(13.6), 'tic'],
  [@F(15.5), 'brillo'], [@F(18.1), 'papel'], [@F(19.0), 'boing'], [@F(21.9), 'pop'], [@F(25.4), 'brillo'], [@F(26.6), 'brillo'], [@F(29.3), 'papel'], [@F(30.95), 'tic'],
  [@F(32.8), 'pop'], [@F(33.1), 'whoosh'], [@F(34.6), 'bip'], [@F(36.2), 'bip'], [@F(38.4), 'bip'], [@F(40.95), 'brillo'], [@F(43.7), 'whoosh'], [@F(44.7), 'pop']];
T.rodar(E, R, [[0, f1], [F2, f2], [F3, f3], [F4, f4], [F5, f5], [F6, f6], [F7, f7], [F8, f8], [F9, f9]], { efectos, año: AÑOF });
'''

COMUN = AUX + AYUDAS + Q1 + Q2 + Q3
E['en-qumran'] = ('Las cuevas de Qumrán', CAB_Q, marcas('en-qumran', COMUN + Q_RODAR))
if FECHAR.strip():
    E['en-fechar'] = ('Fíjate: cómo se fecha un pergamino', CAB_F, marcas('en-fechar', COMUN + FECHAR + F_RODAR))
