# Borrador de escenas del ep50 (grupo S8): en-etiopia (frase 26, hoy) y en-cierre (frases 27–28), con el movimiento ya hecho.
# Los instantes salen de las palabras de la voz inglesa (atomo/build/largo/ep50/linea.json): @E(s) son segundos de
# en-etiopia y @C(s) de en-cierre; en su escena se escriben como en('marca', f) (henok; pregunta y comentarios).
# Fondos locales (pintados en la escena, cada uno en su búfer): en-etiopia planos 1, 2, 4, 5, 6 y 7; en-cierre planos 1,
# 2, 3, 4, 6 y 8. Las ayudas de pintura (AUX y AYUDAS) son las del grupo S6 (escenas6.py), copiadas.
import re

E = {}

FR = {'E': (('henok', 0.5, 36.625, 999),), 'C': (('pregunta', 0.2, 22.986, 23.2), ('comentarios', 23.386, 46.163, 999))}
ESC = {'E': 'en-etiopia', 'C': 'en-cierre'}


def marcas(id_, cuerpo):
    def sub(m):
        k, s = m.group(1), float(m.group(2))
        if ESC[k] != id_:
            return '%.3f' % s
        for marca, a, b, hasta in FR[k]:
            if s < hasta:
                return "en('%s', %.4f)" % (marca, (s - a) / (b - a))
    return re.sub(r'@([EC])\((-?[0-9.]+)\)', sub, cuerpo)

CAB_E = r'''// en-etiopia (frase 26, hoy; año 1500 → 2026 en el plano 1 y luego 2026). Ocho planos, cada uno con su corte en la
// palabra de la voz inglesa:
// 1 · «Meanwhile, in Ethiopia, the book never stopped being read» (fondo local: las tierras altas por la mañana): los
//   peregrinos suben a la iglesia con sus libros; el pastorcillo lee en la roca y en «read» pasa la hoja; el año corre.
// 2 · «and today, in a mountain church» (fondo local: la escuela bajo el árbol del recinto): el maestro explica y los
//   alumnos leen en voz alta; en «a young student» llega el joven con su pergamino y se sienta; en «schools» el maestro
//   señala con el bastón.  3 · «learns to read in Ge'ez» (etiopia·iglesia·pagina, 2.º uso, otra página: la de la derecha
//   es de texto): el índice del alumno (T.brazo) sigue los renglones, que se vuelven de oro; en «Hennok» el renglón brilla
//   con su órbita.  4 · «from parchments his monastery has kept» (fondo local: el tesoro del monasterio): el monje abre
//   el arcón en «monastery», saca un códice y se lo da al alumno en «centuries».  5 · «And because time, damp and fire»
//   (fondo local, inserto: la hornacina de los libros): en «time» cae polvo y sale la polilla (reloj), en «damp» la gota
//   cae en la tapa y la mancha crece (gota), en «fire» una corriente aviva la vela (llama); en «threaten» tiemblan en
//   rojo y en «books» una mano aparta la vela.  6 · «for years now, Ethiopian teams» (fondo local: la sala de
//   digitalización en Adís): la archivera de fuera enseña en el portátil en «trained»; en «equipped» se abre la caja del
//   sello del globo y la fotógrafa saca la cámara; en «abroad» dispara de prueba.  7 · «have been climbing» (fondo local:
//   el sendero tallado en la pared de la amba): el equipo sube con la maleta, el trípode y la mula; el monje saluda desde
//   la puerta en «monasteries»; en «cameras» la fotógrafa dispara.  8 · «page by page» (etiopia·iglesia·general
//   {camaras}): fotografían página a página (contador 1 → 6, el monje pasa las hojas); en «no copy» aparecen siete
//   pantallitas y cada foto que vuela enciende una.
'''
CAB_C = r'''// en-cierre (frases 27–28; años 2026, 1650, 500 → 1500, 1772, 1400 → 1880 y 2026). Ocho planos, con su corte en la
// palabra de la voz inglesa:
// 1 · «So go back to the question» (fondo local: la balda de la librería, vuelta al cofrecillo de en-aviso): Atom abre el
//   cofre en «question» y sale la «?»; en «Bible» saca la Biblia de la fila y la abre en la balda; en «why isn't it in
//   yours?» la «?» se posa encima.  2 · «Because there isn't one Bible» (fondo local: tres ventanas de noche): se
//   encienden una a una (la iglesia blanca de EE. UU., la parroquia del rosetón, la iglesia etíope); en «each community
//   kept» cada lector alza su Biblia y salen 66, 73 y 81.  3 · «and no one removed Enoch» (fondo local: la cima de la amba
//   al atardecer): suena la campana de piedra; el monje lee el códice del atril; en «It stayed» brilla y llegan dos más.
// 4 · «in a land of mountains» (fondo local: la Tierra de noche desde lo alto): el año corre 500 → 1500; las luces de
//   Etiopía crecen en «held on to it», «1000» y la órbita en «thousand years», Atom luciérnaga da vueltas; las de Europa y
//   el Mediterráneo se apagan una a una hasta «forgot».  5 · «Sometimes what saves a story» (gondar·corte·sala, 2.º uso):
//   el cortesano trae una copia nueva, Bruce se la lleva y el original se queda en el atril.  6 · «but that someone keeps
//   copying it» (fondo local: la aldea dormida): una sola ventana encendida con el copista; la luna corre y el año pasa;
//   en «letter by letter» suben trazos de luz; en «nobody else wants it» las otras luces se apagan.  7 · «And you, if you
//   held that book» (estudio·mesa, 2.º uso): Atom deja el códice junto al cálamo y lo abre; columna en «ancient history»
//   y ojo en «prophecy».  8 · «or as a great work of literature?» (fondo local: el alféizar del estudio de noche, ÚLTIMO
//   PLANO): la pluma se une; Atom se encoge de hombros, va al borde, y en «comments» mira a cámara y señala el bocadillo.
'''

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

MIO = r'''
// ══ ayudas propias del grupo S8 ══
const PIEL = { S: H('#9a6644'), s: H('#744628') };
// la gente de hoy en Etiopía: el alumno con otra shamma, el equipo con camisa (alumnoEN con otra paleta)
const SHAMMA2 = { C: H('#f2ece0'), c: H('#cfc6b2'), o: H('#c83a2a') }, CAMISA = { C: H('#3a5a8a'), c: H('#2a4068'), o: H('#e8b830') }, CAMISA2 = { C: H('#8a3a3a'), c: H('#622828'), o: H('#3a8a5a') };
const CIELO_D = RAM('#3a6ab8', '#5a8ad0', '#7aa8dc', '#a0c4e6', '#c8dcec');
const HAZE = RAM('#5a6a98', '#6a7aa6', '#7e8cb2', '#94a0c0', '#aab4cc');
const VERDE = RAM('#2e4a26', '#3e6030', '#56783a', '#72904a', '#90a85c');
const TEFF = RAM('#7a6a34', '#9a8644', '#b8a258', '#d0bc70', '#e4d48c');
const MUD = RAM('#4a3020', '#6a4630', '#8a6040', '#a87a52', '#c49868');
const PAJA = RAM('#5a4420', '#7a6030', '#9a7c40', '#bc9a54', '#d8b86c');
const PIEDRA = RAM('#3a3430', '#5a524a', '#7a7066', '#9a9084', '#bab0a2');
const TIERRA = RAM('#5a4030', '#7a5a40', '#9a7652', '#b89468', '#d0ae80');
const PERG = RAM('#c8b080', '#d8c494', '#e4d2a4', '#ecdcb0', '#f4e8c4');
const NOGAL = RAM('#2a160c', '#3e2214', '#56321e', '#6e4228', '#8a5634');
const ORO = RAM('#8a5a10', '#c8902a', '#e8b830', '#ffe890');
// un brillo tramado que tiñe lo de debajo hacia c (a 0–1)
const luz = (cx, cy, r, c, a) => { if (a <= 0) return; const x0 = Math.max(0, ri(cx - r)), x1 = Math.min(319, ri(cx + r)), y0 = Math.max(0, ri(cy - r)), y1 = Math.min(179, ri(cy + r));
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const d = Math.hypot(x - cx, y - cy) / r; if (d >= 1) continue; const g = (1 - d) * a; if (g > di(x, y) * 0.45) R.pset(x, y, mez(R.pget(x, y), c, Math.min(0.85, g * 1.1))); } };
// una amba (meseta de paredes verticales) lejana, con estratos; de x0 a x1, cima en top, hasta base
const amba = (x0, x1, top, base, ram, sem) => { for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) { const u = (x - x0) / (x1 - x0), e = Math.min(u, 1 - u) * (x1 - x0);
  const yt = e < 7 ? top + (7 - e) * 3.2 + hh(x, 0, sem) * 2 : top + ri(hh(x >> 2, 0, sem) * 2);
  for (let y = ri(yt); y <= base; y++) { let v = 2.2 + (u < 0.3 ? 0.7 : u > 0.8 ? -0.4 : 0) - (y - yt) / Math.max(1, base - yt) * 0.9 + (hh(x >> 1, y >> 2, sem) - 0.5) * 0.45;
    if ((y - ri(top)) % 7 === 0) v -= 0.6; const col = (x - x0 + ri(hh(y >> 3, 1, sem) * 2)) % 6; if (col === 0) v -= 0.55; else if (col === 1) v += 0.3; if (y - yt > (base - yt) * 0.72) v -= 0.35 + (hh(x >> 1, 2, sem) > 0.5 ? 0.3 : 0); if (y === ri(yt)) v += 0.9; R.pset(x, y, rampa(ram, v, x, y)); } } };
// un tukul (choza redonda de barro con techo cónico de paja)
const tukul = (x, yb, w, sem = 1) => { const h = ri(w * 0.45), rh = ri(w * 0.6), hw = ri(w / 2);
  for (let j = 0; j < h; j++) for (let i = -hw; i <= hw; i++) { const v = 1.7 + (i < -hw / 3 ? 0.8 : i > hw / 2 ? -0.5 : 0) + (hh(i + x, j + yb, sem) - 0.5) * 0.7; R.pset(x + i, yb - j, i === -hw || i === hw ? MUD[0] : rampa(MUD, v, x + i, yb - j)); }
  for (let j = 0; j < Math.max(2, h - 1); j++) { R.pset(x - 1, yb - j, K); R.pset(x, yb - j, K); R.pset(x + 1, yb - j, H('#2a1810')); }
  for (let j = 0; j < rh; j++) { const ww = ri((hw + 2) * (1 - j / rh)); for (let i = -ww; i <= ww; i++) { const v = 1.7 + (i < -ww / 3 ? 0.9 : i > ww / 2 ? -0.6 : 0) + ((i + j * 2) % 4 === 0 ? -0.6 : 0); R.pset(x + i, yb - h - j, j === 0 ? PAJA[0] : rampa(PAJA, v, x + i, yb - h - j)); } }
  R.pset(x, yb - h - rh, PAJA[0]); R.pset(x, yb - h - rh - 1, K); };
// el humo que sube de un tukul o un fuego
const humo = (x, y, t, n = 5, alto = 26, c = H('#d8d4cc')) => { for (let k = 0; k < n; k++) { const u = ((t * 0.35 + k / n) % 1), px = ri(x + Math.sin(t * 1.3 + k * 2 + u * 4) * (1 + u * 4) + u * 6), py = ri(y - u * alto), r = u < 0.3 ? 1 : u < 0.7 ? 2 : 1;
  if (u > 0.92) continue; R.disco(px, py, r, u > 0.6 ? mez(c, H('#ffffff'), 0.4) : c); } };
// un eucalipto alto (tronco claro y copa de hojas colgantes que se mece)
const euca = (x, yb, h, t, sem = 1) => { for (let j = 0; j < h; j++) { const s = ri(Math.sin(t * 1.1 + sem) * (j / h) * 1.2); R.pset(x + s, yb - j, H('#d4ccb8')); R.pset(x + 1 + s, yb - j, H('#8a8070')); if (j % 9 === 4) R.pset(x + s, yb - j, H('#a89c86')); }
  for (let k = 0; k < 8; k++) { const u = 0.4 + k / 8 * 0.6, cy = ri(yb - h * u), cx = ri(x + (hh(k, 1, sem) - 0.5) * 10 + Math.sin(t * 1.1 + sem + k * 0.3) * u * 1.6), w = 3 + ri((1 - u) * 4 + hh(k, 2, sem) * 3), hg = 4 + ri(hh(k, 3, sem) * 4);
    for (let j = -hg; j <= hg; j++) for (let i = -w; i <= w; i++) { const e = (i / w) ** 2 + (j / hg) ** 2; if (e > 1) continue; R.pset(cx + i, cy + j, e > 0.8 ? H('#2e4636') : i < 0 && j < 0 ? H('#9ab49a') : (i + j + k) % 4 === 0 ? H('#3a5a44') : H('#62826a')); } } };
// gente pequeña de lejos (shamma blanca), que anda
const fig = (x, yb, t, c = H('#f2eee2'), anda = true, k = 0) => { x = ri(x); yb = ri(yb); const p = anda ? Math.floor(t * 5 + k) % 2 : 0;
  for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) R.pset(x + i, yb - 9 + j, j === 0 ? H('#1c1424') : H('#7a4a2c'));
  for (let j = 0; j < 5; j++) for (let i = -1; i <= 2; i++) R.pset(x + i, yb - 7 + j, i === 2 || j === 4 ? mez(c, K, 0.3) : c);
  R.pset(x + p, yb - 2, H('#4a2c1c')); R.pset(x + 1 - p, yb - 1, H('#4a2c1c')); R.pset(x + p, yb - 1, H('#4a2c1c')); };
// un libro pequeño en la mano (cerrado: tapa de cuero con su cruz; abierto: dos hojas con renglones)
const libro = (x, y, abierto = false, c = H('#6a3a1e'), rojo = true) => { x = ri(x); y = ri(y);
  if (!abierto) { for (let j = -4; j <= 3; j++) for (let i = -3; i <= 3; i++) R.pset(x + i, y + j, i === -3 || i === 3 || j === -4 || j === 3 ? K : i === -2 ? mez(c, H('#ffffff'), 0.25) : c); R.pset(x, y - 2, H('#e8b830')); R.pset(x - 1, y - 1, H('#e8b830')); R.pset(x, y - 1, H('#e8b830')); R.pset(x + 1, y - 1, H('#e8b830')); R.pset(x, y, H('#e8b830')); return; }
  for (let j = -3; j <= 2; j++) for (let i = -6; i <= 6; i++) { const b = i === -6 || i === 6 || j === -3 || j === 2; R.pset(x + i, y + j, b ? K : i === 0 ? H('#b8a070') : H('#f2e6c4')); }
  for (let j = -1; j <= 1; j++) for (let i = -5; i <= 5; i++) if (i !== 0 && i !== -1 && (i + j * 3) % 4 !== 0) R.pset(x + i, y + j, j === -1 && rojo ? H('#b02a24') : H('#3a2a20'));
  for (let i = -6; i <= 6; i++) R.pset(x + i, y + 3, c); };
// iconos propios (solo símbolos): columna, ojo, pluma, llama y el bocadillo de los comentarios
Object.assign(R.ICONOS, {
  columna: ['#######', '.#####.', '.#.#.#.', '.#.#.#.', '.#.#.#.', '.#.#.#.', '#######'],
  ojo: ['..###..', '.#...#.', '#..#..#', '#.###.#', '#..#..#', '.#...#.', '..###..'],
  pluma: ['.....##', '....###', '...###.', '..###..', '.###...', '.#.....', '#......'],
  llama: ['...#...', '..##...', '..###..', '.####..', '.##.##.', '##...##', '.#####.'],
  bocadillo: ['.#######.', '#.......#', '#.#.#.#.#', '#.......#', '.###.###.', '....##...', '....#....'],
});
// la órbita de oro que rodea algo, con su electrón (envoltorio de AT.anillo)
const orbita = (cx, cy, rx, ry, t, a, d = 0.45) => { if (t > a) AT.anillo(R, cx, cy, rx, ry, t, tramo(t, a, a + d)); };
// un hombre o mujer sentado en un taburete o una piedra: AUX.sentado
'''

ETI = r'''
// ══ E1 · las tierras altas por la mañana (fondo local): peregrinos que suben a la iglesia; el pastorcillo lee en la roca ══
const camino1 = (y) => { const u = Math.max(0, (y - 106) / 74); return 236 - 196 * Math.pow(u, 0.85) + Math.sin(u * 5.5) * 12; };
const anchoC1 = (y) => 1.5 + Math.max(0, y - 106) * 0.42;
const fondoE1 = () => capa('e1', () => {
  cieloT(0, 116, CIELO_D, [222, 38, 60, 1.6]);
  R.disco(222, 38, 7, H('#fff0b8')); R.disco(221, 37, 5, H('#fffbe8'));
  // cirros finos (lejos de la barra del año y de la esquina de Atom)
  for (let k = 0; k < 5; k++) { const y = 50 + k * 4, x0 = 40 + ri(hh(k, 1, 40) * 160); for (let i = 0; i < 34 + k * 6; i++) if (hh(i, k, 41) > 0.35) R.pset(x0 + i, y + ri(Math.sin(i * 0.18 + k) * 1.2), mez(R.pget(x0 + i, y), H('#ffffff'), 0.45)); }
  // las ambas lejanas en la bruma
  amba(-10, 84, 64, 108, HAZE, 1); amba(92, 150, 74, 108, HAZE, 2); amba(158, 206, 68, 108, HAZE, 3); amba(244, 330, 62, 108, HAZE, 4);
  // las colinas con bancales: verdes y el amarillo del tef, con sus lindes
  for (let x = 0; x < 320; x++) { const yt = ri(100 + Math.sin(x * 0.03) * 5 + Math.sin(x * 0.011 + 1) * 6);
    for (let y = yt; y < 136; y++) { const band = Math.floor((y - yt) / 4 + Math.sin(x * 0.05) * 0.6), ram = (band + (x > 150 ? 1 : 0)) % 3 === 1 ? TEFF : VERDE;
      let v = 2.4 - (y - yt) * 0.015 + (hh(x >> 2, band, 7) - 0.5) * 0.8; if ((y - yt) % 4 === 0) v -= 1.1; R.pset(x, y, rampa(ram, v, x, y)); } }
  // el cerro de la iglesia
  for (let x = 150; x < 320; x++) { const yt = ri(106 + Math.pow((x - 246) / 92, 2) * 24); for (let y = yt; y < 136; y++) R.pset(x, y, rampa(VERDE, 2.7 - (y - yt) * 0.035 + (hh(x >> 1, y >> 1, 9) - 0.5) * 0.9 + (x < 246 ? 0.3 : -0.2), x, y)); }
  // la iglesia redonda: tambor pintado, galería, techo cónico de paja, la cruz
  for (let y = 92; y <= 108; y++) for (let x = 232; x <= 260; x++) { const u = (x - 232) / 28; let c = y < 96 ? H('#e8c858') : y < 99 ? H('#3a7a4a') : y < 102 ? H('#e8dcc0') : H('#c83a2a'); if (u > 0.72) c = mez(c, K, 0.3); if (u < 0.2) c = mez(c, H('#ffffff'), 0.15); R.pset(x, y, c); }
  for (const px of [234, 240, 246, 252, 258]) for (let y = 92; y <= 108; y++) R.pset(px, y, H('#5a3a22'));
  for (let y = 99; y <= 108; y++) { R.pset(245, y, K); R.pset(246, y, H('#5a2a1a')); R.pset(247, y, K); }
  for (let j = 0; j < 30; j++) { const w = ri(19 * (1 - j / 30)) + 1; for (let i = -w; i <= w; i++) R.pset(246 + i, 92 - j, j === 0 ? PAJA[0] : rampa(PAJA, 1.8 + (i < -w / 3 ? 0.9 : i > w / 2 ? -0.6 : 0) + ((i + j) % 4 === 0 ? -0.5 : 0), 246 + i, 92 - j)); }
  for (let y = 50; y <= 62; y++) { R.pset(246, y, H('#e8b830')); R.pset(247, y, H('#a87a20')); } for (let x = 242; x <= 250; x++) R.pset(x, 54, H('#e8b830')); R.disco(246, 50, 1, H('#ffe890'));
  // el muro del recinto con su puerta
  for (let x = 196; x <= 306; x++) for (let y = 110; y <= 116; y++) { if (x > 222 && x < 232 && y > 110) continue; R.pset(x, y, y === 110 ? PAJA[2] : rampa(PIEDRA, 2 + (hh(x >> 1, y, 13) - 0.5) * 1.4 + (y === 116 ? -1 : 0), x, y)); }
  for (let y = 104; y <= 110; y++) { R.pset(222, y, H('#5a3a22')); R.pset(232, y, H('#5a3a22')); } for (let x = 221; x <= 233; x++) R.pset(x, 104, PAJA[1]);
  // tukuls y bancales de piedra en las colinas
  tukul(34, 112, 14, 1); tukul(52, 116, 12, 2); tukul(118, 108, 10, 3); tukul(286, 124, 14, 4); tukul(304, 128, 12, 5); tukul(176, 126, 12, 6);
  // el prado de delante, con piedras y flores amarillas (adey abeba)
  for (let y = 136; y < 180; y++) for (let x = 0; x < 320; x++) { const v = 2.1 + (y - 136) * 0.02 + (hh(x >> 1, y, 11) - 0.5) * 1.1 + Math.sin(x * 0.07 + y * 0.3) * 0.25; R.pset(x, y, rampa(VERDE, v, x, y)); }
  for (let k = 0; k < 160; k++) { const x = ri(hh(k, 1, 60) * 319), y = ri(128 + hh(k, 2, 60) * 50); R.pset(x, y + 1, H('#3e6030')); R.pset(x, y, H('#f0c838')); if (hh(k, 3, 60) > 0.5) R.pset(x + 1, y, H('#d8a020')); }
  // el sendero, de abajo a la izquierda hasta la puerta del recinto
  for (let y = 108; y < 180; y++) { const c = camino1(y), w = anchoC1(y); for (let x = ri(c - w); x <= ri(c + w); x++) { const e = Math.abs(x - c) / w; R.pset(x, y, e > 0.86 ? H('#6a5236') : rampa(RAM('#8a6a46', '#a8845a', '#c4a070', '#dcbc8a'), 2.2 + (hh(x, y, 12) - 0.5) * 1.1 - e * 0.7, x, y)); } }
  for (let k = 0; k < 40; k++) { const y = 120 + ri(hh(k, 4, 61) * 58), x = ri(camino1(y) + (hh(k, 5, 61) > 0.5 ? 1 : -1) * (anchoC1(y) + 1)); R.disco(x, y, 1, PIEDRA[2]); R.pset(x, y - 1, PIEDRA[4]); }
  // la roca grande del pastorcillo
  R.poligono([[146, 162], [150, 146], [162, 140], [184, 141], [196, 150], [198, 162]], K);
  for (let y = 141; y < 162; y++) for (let x = 147; x < 198; x++) { const p = R.pget(x, y); if (p !== K) continue; R.pset(x, y, rampa(PIEDRA, 2.4 - (y - 141) * 0.07 + (x < 165 ? 0.6 : 0) + (hh(x >> 1, y >> 1, 14) - 0.5) * 0.8, x, y)); }
  for (let x = 146; x < 200; x++) R.pset(x, 162, H('#2a3a20'));
});
const e1 = (t) => {
  fondoE1();
  nubes(t, [0, 46, 319, 104], RAM('#ffffff', '#e4ecf4', '#b0bcd0'), [[20, 58, 42, 3], [170, 70, 34, 5], [260, 82, 54, 2.2]]);
  for (let k = 0; k < 3; k++) pajaro(150 + Math.cos(t * 0.6 + k * 2.1) * (26 + k * 6), 40 + Math.sin(t * 0.6 + k * 2.1) * 7, t, H('#2a2a3a'), k);
  for (const [x, y] of [[34, 98], [52, 104], [118, 97], [286, 108]]) humo(x, y, t + x, 4, 18);
  for (const [x, yb, h, s] of [[204, 112, 46, 1], [212, 114, 40, 2], [272, 116, 42, 3], [294, 118, 36, 4], [14, 120, 48, 5]]) euca(x, yb, h, t, s);
  // los peregrinos de shamma blanca que suben a la iglesia, uno con su sombrilla roja
  for (let k = 0; k < 7; k++) { const u = (t * 0.035 + k / 7) % 1, y = 140 - u * 30, x = camino1(y) - 1; if (y > 112) { fig(x, y, t, H('#f2eee2'), true, k); if (k === 3) { R.linea(ri(x) + 2, ri(y) - 9, ri(x) + 2, ri(y) - 13, K); for (let i = -4; i <= 4; i++) R.pset(ri(x) + 2 + i, ri(y) - 14 + (Math.abs(i) > 2 ? 1 : 0), H('#c83a2a')); } } }
  // las cabras que pacen
  cabra(108, 166, t, 1); cabra(230, 158, t + 1.3, -1); cabra(252, 170, t + 0.6, 1);
  // dos peregrinos de cerca suben con sus libros
  const u = tramo(t, 0, @E(4.4)), a = R.actor(EN.alumnoEN, ri(lerp(-16, 92, u)), 176, t, { dir: 1, anda: u < 1, sostiene: true, pal: CAMISA2 });
  libro(a.mano[0] + 1, a.mano[1] + 1, false, H('#5a2a1a'));
  const u2 = tramo(t, 0.3, @E(4.4)), b = R.actor(EN.cortesanoEN, ri(lerp(-40, 62, u2)), 180, t, { dir: 1, anda: u2 > 0 && u2 < 1, habla: t > @E(1.6) && t < @E(3.0) && parp(t, 8) });
  // el pastorcillo lee en la roca; en «read» pasa la hoja y sonríe
  const pasa = tramo(t, @E(3.6), @E(3.9)), n = sentado(EN.alumnoEN, 164, 140, t, { dir: 1, sostiene: [182, 133], sonrisa: t > @E(3.8), pal: SHAMMA2, ropa: H('#f2ece0') });
  libro(183, 133, true, H('#6a3a1e'));
  if (pasa > 0 && pasa < 1) { const x = ri(183 + 6 - pasa * 12); R.linea(x, 129 - ri(Math.sin(pasa * Math.PI) * 4), 183, 131, H('#fff6dc')); }
  R.pset(170, 140, K);
};

// ══ E2 · la escuela bajo el árbol del recinto (fondo local): el maestro y los alumnos; llega el joven y se sienta ══
const fondoE2 = () => capa('e2', () => {
  cieloT(0, 80, CIELO_D, [300, 70, 1, 0]);
  amba(-8, 100, 46, 84, HAZE, 21); amba(118, 200, 56, 84, HAZE, 22); amba(226, 330, 52, 84, HAZE, 23);
  for (let x = 0; x < 320; x++) for (let y = 70 + ri(Math.sin(x * 0.05) * 2); y < 84; y++) R.pset(x, y, rampa(VERDE, 1.8 + (hh(x >> 1, y, 2) - 0.5), x, y));
  // el muro de piedra seca del recinto con su albardilla de paja
  sillares(0, 82, 319, 124, 9, 5, PIEDRA, 24);
  for (let x = 0; x < 320; x++) for (let y = 76; y < 83; y++) R.pset(x, y + ri(Math.sin(x * 0.4) * 0.6), rampa(PAJA, 2.2 - (y - 76) * 0.25 + ((x + y * 3) % 5 === 0 ? -0.8 : 0), x, y));
  // la puerta en arco: el camino de fuera con un eucalipto
  pintaArco(222, 252, 86, 124, (x, y) => R.pset(x, y, y < 106 ? rampa(CIELO_D, 3.2 - (y - 86) * 0.05, x, y) : y < 112 ? rampa(VERDE, 2.6, x, y) : rampa(TIERRA, 2.6 + (hh(x, y, 3) - 0.5), x, y)));
  marcoArco(222, 252, 86, 124, 3, PIEDRA);
  // el tambor de la iglesia que asoma a la derecha (pintado), su galería y el alero de paja
  for (let y = 62; y < 124; y++) for (let x = 272; x < 320; x++) { let c = y < 70 ? PAJA[1] : y < 90 ? H('#e8dcc0') : y < 94 ? H('#3a7a4a') : y < 112 ? H('#e8c858') : H('#c83a2a'); if (x < 276) c = mez(c, H('#ffffff'), 0.2); if ((x - 272) % 12 === 0 && y > 70) c = H('#5a3a22'); R.pset(x, y, c); }
  for (let j = 0; j < 14; j++) for (let x = 266 + j * 2; x < 320; x++) R.pset(x, 62 - j, rampa(PAJA, 1.8 + ((x + j) % 4 === 0 ? -0.6 : 0) + (j === 0 ? -1 : 0), x, 62 - j));
  // la tierra apisonada del patio, con piedras y paja
  tierra(0, 124, 319, 179, TIERRA, 25, 90, false);
  // la sombra del árbol en el suelo
  for (let y = 126; y < 172; y++) for (let x = 0; x < 260; x++) { const e = ((x - 120) / 130) ** 2 + ((y - 148) / 22) ** 2; if (e < 1 && (1 - e) * 0.9 > di(x, y) * 0.6) R.pset(x, y, mez(R.pget(x, y), H('#2a1c14'), 0.32)); }
  // los bastones de oración apoyados en el muro y una pila de libritos
  for (const [x, l] of [[26, 34], [31, 36], [36, 33]]) { R.linea(x, 124, x + 4, 124 - l, H('#4a2a14')); R.linea(x + 1, 124, x + 5, 124 - l, H('#8a5a2a')); R.linea(x + 1, 124 - l, x + 9, 124 - l - 1, H('#c8a040')); }
  for (let k = 0; k < 4; k++) { const y = 124 - k * 3; R.rect(44 - k, y - 2, 56 - k, y, K); R.rect(45 - k, y - 2, 55 - k, y - 1, [H('#7a2a2a'), H('#2a4a6a'), H('#6a4a22'), H('#3a5a3a')][k]); }
  // las piedras donde se sientan los alumnos y el taburete del maestro
  for (const [x, y, w] of [[134, 151, 9], [158, 153, 9], [182, 151, 9], [208, 152, 9]]) { R.disco(x, y, w / 2 + 1, K); for (let j = -4; j <= 4; j++) for (let i = -5; i <= 5; i++) if ((i / 5) ** 2 + (j / 4) ** 2 <= 1) R.pset(x + i, y + j, rampa(PIEDRA, 2.6 - j * 0.2 + (i < 0 ? 0.4 : 0), x + i, y + j)); }
  R.rect(84, 142, 100, 145, K); R.rect(85, 142, 99, 144, H('#8a5a2a')); for (const x of [86, 97]) R.rect(x, 145, x + 1, 153, H('#5a3a1a'));
  // la estera de delante con libritos, un cántaro de agua y una calabaza
  for (let y = 162; y < 178; y++) for (let x = 110 - (y - 162); x < 228 + (y - 162); x++) R.pset(x, y, y === 162 || y === 177 ? H('#6a4a22') : ((x >> 1) + (y >> 1)) % 2 ? H('#c8a868') : H('#a8884c'));
  for (const [x, c] of [[134, '#7a2a2a'], [150, '#2a4a6a'], [190, '#3a5a3a']]) { R.rect(x, 166, x + 10, 171, K); R.rect(x + 1, 167, x + 9, 170, H(c)); R.rect(x + 1, 167, x + 9, 167, H('#e8d8b0')); }
  R.disco(286, 168, 9, K); R.disco(286, 168, 8, H('#a85a30')); R.disco(283, 165, 3, H('#c8784a')); R.rect(282, 156, 290, 160, K); R.rect(283, 157, 289, 159, H('#8a4a24'));
  R.disco(20, 170, 6, K); R.disco(20, 170, 5, H('#d8b048')); R.pset(18, 168, H('#f0d878')); R.rect(19, 162, 21, 164, H('#6a5a2a'));
  // el tronco del árbol con sus raíces
  for (let y = 40; y < 156; y++) { const w = ri(6 + Math.max(0, y - 136) * 0.8 + Math.sin(y * 0.2) * 0.6); for (let i = -w; i <= w; i++) { const x = 62 + i; R.pset(x, y, Math.abs(i) === w ? K : rampa(RAM('#2a1c14', '#4a3222', '#6a4a32', '#8a6646'), 2.2 + (i < -w / 3 ? 0.9 : i > w / 2 ? -0.8 : 0) + ((y + i * 3) % 7 === 0 ? -0.6 : 0), x, y)); } }
  // la copa (sale por arriba, lejos de la barra del año)
  const BL = []; for (let k = 0; k < 46; k++) { const cx = 6 + hh(k, 1, 26) * 214, cy = 34 + hh(k, 2, 26) * 22 - Math.max(0, 1 - Math.abs(cx - 90) / 110) * 8, rx = 9 + hh(k, 3, 26) * 12, ry = 5 + hh(k, 4, 26) * 6; if (cx < 50 && cy < 34) continue; BL.push([cx, cy, rx, ry]); }
  const HOJA = RAM('#162a18', '#22401f', '#30562a', '#46703a', '#62904a', '#86ac5c');
  for (let y = 20; y < 74; y++) for (let x = 0; x < 232; x++) { let best = 9, bu = 0, bv = 0; for (const [cx, cy, rx, ry] of BL) { const u = (x - cx) / rx, v = (y - cy) / ry, e = u * u + v * v; if (e < best) { best = e; bu = u; bv = v; } }
    if (best > 1) continue; let val = 2.6 - bv * 1.1 - bu * 0.5 - best * 0.9 + (hh(x, y, 28) - 0.5) * 1.3; if (hh(x >> 1, y >> 1, 29) > 0.8) val -= 1; if (best > 0.86) val = 0.4; R.pset(x, y, rampa(HOJA, val, x, y)); }
  for (let x = 20; x < 120; x++) { const y = ri(56 + Math.sin(x * 0.06) * 3); R.pset(x, y, H('#3a2a1c')); R.pset(x, y + 1, H('#5a4030')); }
});
const e2 = (t) => {
  fondoE2();
  nubes(t, [0, 16, 319, 46], RAM('#ffffff', '#e4ecf4', '#b0bcd0'), [[60, 36, 30, 2.5], [200, 30, 40, 3.5]]);
  // las hojas de la copa que se mecen y alguna que cae
  for (let k = 0; k < 14; k++) { const x = ri(20 + hh(k, 7, 27) * 190 + Math.sin(t * 1.4 + k) * 1.5), y = ri(32 + hh(k, 8, 27) * 26); R.disco(x, y, 2, H('#7a9c58')); R.pset(x - 1, y - 1, H('#a8c070')); }
  for (let k = 0; k < 3; k++) { const u = (t * 0.18 + k / 3) % 1, x = ri(80 + k * 50 + Math.sin(t * 2 + k) * 6), y = ri(60 + u * 90); R.pset(x, y, H('#a8b048')); R.pset(x + 1, y, H('#7a8a38')); }
  // una mujer con su cántaro pasa por fuera de la puerta
  { const u = (t * 0.09) % 1; R.recorte([222, 86, 252, 123]); fig(lerp(214, 262, u), 112, t, H('#f2eee2'), true, 2); R.disco(ri(lerp(214, 262, u)) + 1, 101, 2, H('#a85a30')); R.recorte(null); }
  gallina(250, 166, t, -1, 0); gallina(266, 172, t, 1, 1); gallina(240, 176, t, 1, 2);
  // el maestro en su taburete explica; en «schools» señala con el bastón
  const senala = t > @E(8.6), m = sentado(EN.escribaEtEN, 84, 141, t, { dir: 1, dedo: senala, habla: parp(t, 6) && !senala, ropa: H('#ece6d6') });
  R.linea(103, 116, 106, 153, H('#4a2a14')); R.linea(104, 116, 107, 153, H('#8a5a2a')); R.pset(103, 115, H('#c8a040'));
  // los alumnos leen en voz alta, cada uno su librito
  for (const [x, a, k] of [[127, 150, 0], [151, 152, 1], [175, 150, 2]]) { const lee = parp(t + k, 5 + k) && !(senala && t < @E(9.2)); sentado(EN.alumnoEN, x, a - 7, t, { dir: -1, sostiene: [x - 1, a - 15], habla: lee, pal: k === 1 ? SHAMMA2 : undefined, ropa: H('#f2ece0') }); libro(x - 2, a - 15, true, H('#5a2a1a'), k !== 1); }
  // el joven alumno llega con su pergamino y se sienta en «a young student»
  const ll = tramo(t, @E(4.6), @E(6.9)), sentadoYa = t > @E(7.1);
  if (!sentadoYa) { const a = R.actor(EN.alumnoEN, ri(lerp(330, 202, ll)), 152, t, { dir: -1, anda: ll < 1, sostiene: true }); libro(a.mano[0] - 1, a.mano[1] + 1, false, H('#6a3a1e')); }
  else { sentado(EN.alumnoEN, 201, 145, t, { dir: -1, sostiene: [199, 137], sonrisa: t > @E(8.6), ropa: H('#f6f2e8') }); libro(198, 137, true, H('#6a3a1e')); }
};

// ══ E3 · el códice de cerca (etiopia·iglesia·pagina, 2.º uso, OTRA PÁGINA: la de la derecha es de texto): el índice
// del alumno sigue los renglones; en «Hennok» el renglón se enciende en oro ══
const paginaTexto = (t) => {
  for (let y = 34; y <= 142; y++) for (let x = 164; x <= 254; x++) R.pset(x, y, rampa(PERG, 2.6 + (hh(x >> 2, y >> 2, 31) - 0.5) * 0.5 + (x > 246 ? -0.6 : 0) + (x < 168 ? -0.4 : 0), x, y));
  // la banda de lacería (harag) arriba, en colores
  for (let x = 168; x <= 250; x++) for (let y = 38; y <= 44; y++) { const q = (Math.floor((x - 168) / 4) + Math.floor((y - 38) / 3)) % 3; R.pset(x, y, y === 38 || y === 44 ? K : [H('#b02a24'), H('#e8b830'), H('#3a6a9a')][q]); }
  // dos columnas de trazos (negros; el título en rojo)
  for (const [x0, x1] of [[170, 206], [212, 248]]) for (let k = 0; k < 18; k++) { const y = 50 + k * 5, rojo = k === 0 || k === 9; let x = x0;
    while (x < x1 - 1) { const w = 2 + ri(hh(x, k, 32) * 3); for (let i = 0; i < w && x + i < x1; i++) { R.pset(x + i, y, rojo ? H('#b02a24') : H('#2a1e18')); if (hh(x + i, y, 33) > 0.4) R.pset(x + i, y + 1, rojo ? H('#b02a24') : H('#2a1e18')); } x += w + 1 + (hh(x, k, 34) > 0.8 ? 2 : 0); } }
};
const e3 = (t) => {
  const g = T.etiopia(R, t, { encuadre: 'iglesia', camara: 'pagina', flash: false });
  paginaTexto(t);
  // el índice sigue los cinco últimos renglones de la 1.ª columna (y 115–135), uno por segundo
  const L = Math.max(0, Math.min(4.999, (t - @E(9.4)) / ((@E(14.5) - @E(9.4)) / 5))), k = Math.floor(L), f = L - k, ry = 115 + k * 5, fx = ri(72 + f * 36), henok = t > @E(11.95);
  // lo ya leído del renglón, en oro (en «Hennok», todo el renglón)
  for (let x = 72; x <= (henok ? 110 : fx); x++) for (const y of [ry, ry + 1]) { const p = R.pget(x, y); if ((p & 255) < 120) R.pset(x, y, henok ? ORO[3] : ORO[2]); }
  if (henok) { luz(91, ry, 34, H('#fff0a0'), 0.55 + 0.15 * Math.sin(t * 5)); orbita(91, ry, 26, 7, t, @E(11.95)); chispas(91, ry, 40, 24, t, 10, ORO[3], 5); }
  T.etiopiaDelante(R, t, { encuadre: 'iglesia', camara: 'pagina', manos: false });
  // las manos del alumno: la izquierda sujeta la hoja; la derecha lee con el índice
  T.brazo(R, 8, 196, 40, 150, '#f2ece0', 1, { codo: [22, 178] });
  T.brazo(R, fx + 34, 198, fx - 12, ry + 2, '#f2ece0', 1, { codo: [fx + 14, 168] });
};

// ══ E4 · el tesoro del monasterio (fondo local): el monje abre el arcón y le da al alumno un códice de siglos ══
const fondoE4 = () => capa('e4', () => {
  sillares(0, 14, 319, 130, 14, 7, RAM('#2a2220', '#3e3430', '#544842', '#6a5c52', '#827264'), 41);
  for (let y = 0; y < 14; y++) for (let x = 0; x < 320; x++) { const yy = y % 5; R.pset(x, y, yy === 4 ? K : rampa(RAM('#1c120c', '#2e1e14', '#44301e', '#5a4028'), 1.6 + (yy === 1 ? 0.8 : yy === 3 ? -0.6 : 0) + (hh(x >> 3, y, 2) - 0.5) * 0.4, x, y)); }
  losas(0, 130, 319, 179, RAM('#2e241c', '#42342a', '#584638', '#6e5a48'), 42, 30, 9);
  // la luz de la ventana y la penumbra de los rincones
  for (let y = 14; y < 180; y++) for (let x = 0; x < 320; x++) { const d = Math.hypot(x - 190, (y - 100) * 1.3) / 210; if (d > 0.35 && (d - 0.35) * 0.9 > di(x, y) * 0.8) R.pset(x, y, mez(R.pget(x, y), K, Math.min(0.5, (d - 0.35) * 0.9))); }
  // la ventana alta con el cielo y un eucalipto
  pintaArco(236, 258, 30, 62, (x, y) => R.pset(x, y, y > 50 && Math.abs(x - 250) < 3 + (y - 50) * 0.2 ? H('#4a6a4a') : rampa(CIELO_D, 3.6 - (y - 30) * 0.05, x, y)));
  marcoArco(236, 258, 30, 62, 3, PIEDRA);
  // la estantería de la izquierda con códices envueltos en tela y libros apilados
  for (const y of [66, 98, 130]) { R.rect(8, y, 96, y + 3, K); for (let x = 9; x < 96; x++) { R.pset(x, y + 1, H('#8a5a30')); R.pset(x, y + 2, H('#5a3a1e')); } }
  for (const x of [10, 94]) R.rect(x - 1, 34, x + 1, 133, H('#3a2414'));
  for (const [y, sem] of [[66, 1], [98, 2], [130, 3]]) { let x = 14; for (let k = 0; x < 88; k++) { const w = 10 + ri(hh(k, 1, sem) * 8), h = 12 + ri(hh(k, 2, sem) * 10), tela = [H('#b02a24'), H('#e8c858'), H('#3a6a9a'), H('#ece0c8'), H('#3a7a4a')][ri(hh(k, 3, sem) * 4)];
    R.rect(x, y - h, x + w, y, K); for (let j = y - h + 1; j < y; j++) for (let i = x + 1; i < x + w; i++) R.pset(i, j, (i + j) % 5 === 0 ? mez(tela, K, 0.3) : i < x + 3 ? mez(tela, H('#ffffff'), 0.25) : tela);
    R.rect(x + 1, y - ri(h / 2), x + w - 1, y - ri(h / 2), H('#5a3a1e')); x += w + 2; } }
  // las bolsas de cuero (mahdar) colgadas de sus clavijas
  for (const [x, y, w, h] of [[108, 38, 14, 24], [128, 34, 12, 30], [146, 40, 16, 22], [168, 36, 12, 26]]) { R.linea(x + w / 2, y - 8, x, y, H('#3a2414')); R.linea(x + w / 2, y - 8, x + w, y, H('#3a2414')); R.disco(ri(x + w / 2), y - 9, 1, H('#8a6a40'));
    R.rect(x, y, x + w, y + h, K); for (let j = y + 1; j < y + h; j++) for (let i = x + 1; i < x + w; i++) R.pset(i, j, rampa(RAM('#3a2010', '#5a3418', '#7a4a24', '#9a6230'), 2 + (i < x + 3 ? 0.8 : 0) - (j - y) * 0.03 + ((i * 3 + j) % 6 === 0 ? -0.6 : 0), i, j));
    R.rect(x, y, x + w, y + 6, H('#4a2814')); R.linea(x, y + 6, x + w, y + 6, K); R.pset(ri(x + w / 2), y + 7, H('#c8a040')); }
  // la hornacina con la vela
  pintaArco(196, 214, 72, 96, (x, y) => R.pset(x, y, rampa(RAM('#1c140e', '#2a2018', '#3a2e22'), 1.2 + (y - 72) * 0.03, x, y))); marcoArco(196, 214, 72, 96, 2, PIEDRA);
  R.rect(203, 86, 207, 95, H('#ece4cc')); R.rect(206, 86, 207, 95, H('#c8bca0'));
  // la estera bajo el arcón y la telaraña del rincón
  for (let y = 150; y < 168; y++) for (let x = 110 - (y - 150); x < 246 + (y - 150); x++) R.pset(x, y, ((x >> 1) + (y >> 1)) % 2 ? H('#b89a5a') : H('#9a7c44'));
  for (let a = 0; a < 6; a++) R.linea(300, 14, ri(300 + Math.cos(a * 0.3 + 1.6) * 30), ri(14 + Math.sin(a * 0.3 + 1.6) * 30), H('#6a6258'));
});
const arcon = (a) => { // el arcón: x 148–208, base y 150; a 0 cerrado … 1 abierto
  R.rect(147, 126, 209, 151, K);
  for (let y = 127; y < 151; y++) for (let x = 148; x < 209; x++) { const tb = Math.floor((y - 127) / 6); R.pset(x, y, (y - 127) % 6 === 5 ? H('#2a160c') : rampa(NOGAL, 2.4 + (x < 154 ? 0.8 : 0) + Math.sin(x * 0.3 + tb * 2) * 0.3, x, y)); }
  for (const x of [156, 200]) for (let y = 127; y < 151; y++) { R.pset(x, y, H('#5a5a62')); R.pset(x + 1, y, H('#8a8a92')); if (y % 6 === 2) R.pset(x, y, H('#c8c8d0')); }
  const top = ri(lerp(120, 102, a));
  if (a > 0.05) { R.rect(149, 123, 207, 127, H('#140a06')); for (let k = 0; k < 5; k++) R.rect(152 + k * 11, 123, 160 + k * 11, 126, [H('#b02a24'), H('#e8c858'), H('#3a6a9a'), H('#ece0c8'), H('#3a7a4a')][k]); }
  R.rect(146, top - 1, 210, top + 5 - ri(a * 2), K);
  for (let y = top; y < top + 5 - ri(a * 2); y++) for (let x = 147; x < 210; x++) R.pset(x, y, rampa(NOGAL, (a > 0.5 ? 1.4 : 2.8) + Math.sin(x * 0.3) * 0.3, x, y));
  if (a > 0.3) { R.rect(146, top + 3, 210, 124, K); for (let y = top + 4; y < 124; y++) for (let x = 147; x < 210; x++) R.pset(x, y, rampa(NOGAL, 1.3 + Math.sin(x * 0.3 + 1) * 0.3, x, y)); }
  R.rect(176, a > 0.3 ? 126 : top + 4, 180, (a > 0.3 ? 126 : top + 4) + 4, H('#c8a040'));
};
const e4 = (t) => {
  fondoE4();
  // el haz de la ventana con sus motas y la paloma del alféizar
  for (let y = 62; y < 168; y++) { const u = (y - 62) / 106, x0 = ri(lerp(236, 150, u)), x1 = ri(lerp(258, 214, u)); for (let x = x0; x <= x1; x++) if (0.22 > di(x, y) * 0.9) R.pset(x, y, mez(R.pget(x, y), H('#ffe6b0'), 0.25)); }
  motas(t, 160, 70, 250, 160, 16, H('#fff4d0'), 4);
  { const b = Math.sin(t * 3) > 0.6 ? 1 : 0; R.rect(240, 59 - b, 247, 62 - b, H('#8a8a98')); R.rect(246, 57 - b, 248, 59 - b, H('#6a6a78')); R.pset(249, 58 - b, H('#e8a040')); R.pset(247, 58 - b, K); }
  llama(205, 85, t, 14);
  polilla(205, 80, t, 6);
  // el monje abre el arcón en «monastery», saca el códice y se lo da al alumno en «centuries»
  const ab = ease(tramo(t, @E(15.0), @E(15.5))), saca = tramo(t, @E(15.6), @E(16.2)), da = tramo(t, @E(16.3), @E(16.9)), cogido = t > @E(16.9);
  arcon(ab);
  const cx = cogido ? 0 : saca < 1 ? lerp(170, 152, saca) : lerp(152, 196, da), cy = cogido ? 0 : saca < 1 ? lerp(124, 132, saca) : 132;
  const mo = R.actor(EN.monjeEN, 128, 150, t, { dir: 1, dedo: t > @E(14.9) && t < @E(15.5), sostiene: saca > 0 && !cogido ? [ri(cx), ri(cy)] : false, sonrisa: cogido, habla: t < @E(14.9) && parp(t, 7) });
  const al = R.actor(EN.alumnoEN, 214, 150, t, { dir: -1, sostiene: cogido ? true : da > 0.6 ? [ri(cx) + 4, ri(cy)] : false, sorpresa: t > @E(15.5) && t < @E(16.4), sonrisa: cogido });
  if (!cogido && saca > 0) libro(cx, cy - 2, false, H('#6a3a1e'));
  if (cogido) { libro(al.mano[0] - 1, al.mano[1], false, H('#6a3a1e')); polvo(al.mano[0], al.mano[1] - 4, tramo(t, @E(16.9), @E(17.7)), 10); }
  T.gato(R, 236, 172, t, { dir: -1 });
};

// ══ E5 · las amenazas (fondo local, inserto: la hornacina de los libros): «time», «damp», «fire» ══
const fondoE5 = () => capa('e5', () => {
  // el enlucido de barro encalado, con grietas y una mancha de humedad
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { let v = 2.6 + (hh(x >> 2, y >> 2, 51) - 0.5) * 0.5 + (hh(x, y, 52) - 0.5) * 0.3 - Math.max(0, Math.hypot(x - 160, y - 90) / 260) * 0.8;
    const hum = Math.hypot((x - 200) * 0.8, y - 30); if (hum < 40) v -= (1 - hum / 40) * 0.8; R.pset(x, y, rampa(RAM('#5a4a38', '#7a6a54', '#9a8a70', '#b8aa8c', '#d4c8aa'), v, x, y)); }
  for (const [x, y, l, s] of [[40, 20, 30, 1], [280, 110, 26, 2], [20, 140, 20, 3]]) { let px = x, py = y; for (let i = 0; i < l; i++) { R.pset(px, py, H('#4a3a2a')); px += hh(i, 1, s) > 0.5 ? 1 : 0; py += 1; } }
  // la hornacina en arco
  pintaArco(54, 266, 36, 150, (x, y) => R.pset(x, y, rampa(RAM('#2a2018', '#3a2e22', '#4e4030', '#625240'), 1.6 + (y - 36) * 0.012 + (hh(x >> 2, y >> 2, 53) - 0.5) * 0.4 - (x > 230 ? 0.4 : 0), x, y)));
  marcoArco(54, 266, 36, 150, 4, RAM('#6a5a44', '#8a7a60', '#aa9a7c', '#c8b898', '#e0d4b8'));
  // la viga de arriba, con la grieta por la que gotea
  for (let y = 36; y < 46; y++) for (let x = 58; x < 262; x++) R.pset(x, y, (y - 36) % 10 === 9 ? K : rampa(NOGAL, 2.2 + Math.sin(x * 0.08 + y) * 0.4 + (y === 37 ? 0.8 : 0), x, y));
  for (let y = 38; y < 46; y++) R.pset(196 + ((y * 3) % 2), y, K);
  // la balda: tablón grueso con vetas
  for (let y = 140; y < 152; y++) for (let x = 48; x < 272; x++) R.pset(x, y, y === 140 ? H('#c8945a') : y === 151 ? K : rampa(NOGAL, 3 - (y - 140) * 0.2 + Math.sin(x * 0.05 + y * 0.9) * 0.4, x, y));
  for (const x of [70, 250]) { R.rect(x - 4, 152, x + 4, 172, K); for (let y = 153; y < 172; y++) for (let i = -3; i <= 3; i++) R.pset(x + i, y, rampa(NOGAL, 2.4 - (i > 0 ? 0.8 : 0), x + i, y)); }
  // abajo: un cesto, un incensario y un cántaro
  R.disco(30, 168, 11, K); R.disco(30, 168, 10, H('#a8844a')); for (let k = 0; k < 6; k++) R.linea(20, 162 + k * 2, 40, 162 + k * 2, H('#7a5a2a'));
  R.disco(296, 166, 10, K); R.disco(296, 166, 9, H('#a85a30')); R.disco(293, 163, 4, H('#c8784a')); R.rect(292, 154, 300, 158, H('#8a4a24'));
  // una cruz de mano colgada en la pared, fuera de la hornacina
  for (let y = 60; y < 96; y++) { R.pset(286, y, H('#c8a040')); R.pset(287, y, H('#8a6a20')); } for (let x = 278; x <= 295; x++) R.pset(x, 70, H('#c8a040')); R.disco(286, 70, 3, H('#e8c858')); R.disco(286, 70, 1, H('#8a6a20'));
  // la ventanita con la lluvia de fuera
  pintaArco(14, 34, 70, 104, (x, y) => R.pset(x, y, rampa(RAM('#4a5a6a', '#6a7a8a', '#8a9aa8'), 1.6 + (y - 70) * 0.02, x, y))); marcoArco(14, 34, 70, 104, 2, PIEDRA);
  // los libros de la balda: un montón tumbado a la izquierda (cantos de las hojas, tapas de cuero)
  for (let k = 0; k < 4; k++) { const y = 139 - k * 8, x0 = 74 + (k % 2) * 3, x1 = 116 - (k % 2) * 2; R.rect(x0, y - 7, x1, y, K); for (let j = y - 6; j < y; j++) for (let i = x0 + 1; i < x1; i++) R.pset(i, j, j === y - 6 || j === y - 1 ? [H('#6a3a1e'), H('#4a2a14'), H('#7a4a24'), H('#5a2a1a')][k] : (i + j) % 2 ? H('#e8d8b0') : H('#d0bc90')); }
});
const e5 = (t) => {
  fondoE5();
  // la lluvia de la ventanita
  R.recorte([14, 70, 34, 104]); for (let k = 0; k < 10; k++) { const x = 14 + ((k * 7 + ri(t * 30)) % 22), y = 70 + ((k * 13 + ri(t * 140)) % 36); R.linea(x, y, x - 1, y + 3, H('#c8d4e0')); } R.recorte(null);
  // los dos códices de pie (el de la izquierda con polilla; el de la derecha se moja)
  T.d_codice(R, 146, 140, { escala: 3, t, semilla: 5 });
  T.d_codice(R, 196, 140, { escala: 3, t, semilla: 9 });
  // el tiempo: cae polvo de la viga y sale una polilla del lomo
  const tiempo = @E(19.5), humedad = @E(20.44), fuego = @E(20.92);
  if (t > tiempo) { for (let k = 0; k < 8; k++) { const u = ((t - tiempo) * 0.8 + k / 8) % 1; R.pset(ri(120 + k * 6 + Math.sin(t + k) * 2), ri(46 + u * 90), H('#c8b898')); } const u = tramo(t, tiempo, tiempo + 2.5); polilla(ri(lerp(140, 120, u)), ri(lerp(110, 80, u)), t, 4); }
  // la humedad: la gota se forma en la grieta y cae en la tapa; la mancha crece
  const caeA = humedad - 0.35, u = tramo(t, caeA, humedad);
  if (t < caeA) R.disco(196, 47, ri(tramo(t, @E(18.9), caeA) * 2), H('#a8c8e0'));
  else if (u < 1) { R.disco(196, ri(lerp(47, 80, u * u)), 1, H('#a8c8e0')); R.pset(196, ri(lerp(47, 80, u * u)) - 2, H('#d8e8f4')); }
  if (t > humedad) { const g = Math.min(1, (t - humedad) / 2.2), r = 2 + g * 9; for (let y = ri(80 - r); y <= ri(80 + r * 1.4); y++) for (let x = ri(196 - r); x <= ri(196 + r); x++) if (Math.hypot(x - 196, (y - 80) * 0.75) < r && hh(x, y, 55) > 0.25) R.pset(x, y, mez(R.pget(x, y), H('#1a1410'), 0.45));
    for (let k = 0; k < ri(g * 8); k++) R.pset(ri(190 + hh(k, 1, 56) * 12), ri(76 + hh(k, 2, 56) * 12), H('#6a8a4a'));
    if (t < humedad + 0.3) for (let k = 0; k < 6; k++) R.pset(ri(196 + Math.cos(k) * (t - humedad) * 30), ri(78 - Math.abs(Math.sin(k)) * (t - humedad) * 20), H('#d8e8f4'));
    if ((t * 1.2) % 1 < 0.6) R.disco(196, 47, 1, H('#a8c8e0')); }
  // el fuego: la vela de la derecha; en «fire» una corriente la aviva hacia los libros
  R.rect(250, 128, 266, 140, K); R.rect(251, 129, 265, 139, H('#8a6a30')); R.rect(251, 129, 265, 130, H('#c8a050'));
  R.rect(254, 106, 262, 128, K); R.rect(255, 107, 261, 128, H('#ece4cc')); R.rect(260, 107, 261, 128, H('#c8bca0'));
  const aviva = tramo(t, fuego, fuego + 0.25) * (1 - tramo(t, fuego + 1.6, fuego + 2.4)), inc = aviva * 6;
  luzCalida(258, 98, 30 + aviva * 14, t, 0.6 + aviva * 0.4);
  const hl = 7 + ri(aviva * 7); for (let j = 0; j < hl; j++) { const s = ri(-inc * (j / hl) + Math.sin(t * 13 + j) * (j / hl) * 1.2), w = j < 3 ? 2 : j < hl - 3 ? 1 : 0; for (let i = -w; i <= w; i++) R.pset(258 + i + s, 104 - j, j < 3 ? H('#fff4c0') : j < hl - 3 ? H('#ffc040') : H('#e87020')); }
  if (aviva > 0.3) chispas(250, 96, 16, 22, t, 6, H('#ffc060'), 7);
  // los tres símbolos, uno por amenaza, y en «threaten» tiemblan en rojo
  const tiembla = t > @E(21.68) ? ri(Math.sin(t * 40)) : 0, rojo = t > @E(21.68) ? H('#ff8a6a') : H('#fff4c0');
  icono('reloj', 88 + tiembla, 62, t, tiempo, rojo, 3); icono('gota', 178 + tiembla, 58, t, humedad, t > @E(21.68) ? H('#ff8a6a') : H('#a8d0f0'), 3); icono('llama', 246 + tiembla, 58, t, fuego, t > @E(21.68) ? H('#ff8a6a') : H('#ffc040'), 3);
  // en «books» una mano aparta la vela de los libros
  const ap = ease(tramo(t, @E(22.2), @E(22.9)));
  if (ap > 0) T.brazo(R, 330, 170, ri(lerp(318, 276, ap)), ri(lerp(150, 132, ap)), '#e8e0d0', -1, { codo: [ri(lerp(326, 300, ap)), ri(lerp(166, 150, ap))] });
};

// ══ E6 · la sala de digitalización (fondo local): la archivera de fuera enseña; llega la caja con la cámara ══
const fondoE6 = () => capa('e6', () => {
  // pared verde claro con zócalo, techo con dos fluorescentes (lejos de la barra del año)
  for (let y = 0; y < 132; y++) for (let x = 0; x < 320; x++) { const v = y < 8 ? 3.2 : y > 100 ? 1.4 + (hh(x >> 3, y >> 3, 61) - 0.5) * 0.3 : 2.6 + (hh(x >> 2, y >> 2, 62) - 0.5) * 0.35 - Math.abs(x - 200) / 400; R.pset(x, y, y === 100 ? H('#4a6a5a') : rampa(RAM('#5a7a6a', '#7a9a88', '#9ab8a4', '#bcd4c0', '#e0ece2'), v, x, y)); }
  for (const x0 of [186, 236]) { R.rect(x0, 4, x0 + 34, 9, K); R.rect(x0 + 1, 5, x0 + 33, 8, H('#f8fcf0')); R.rect(x0 + 1, 8, x0 + 33, 8, H('#c8d0c0')); }
  // la ventana con Adís: edificios, una grúa, un jacarandá; los minibuses pasan (lo pinta el plano)
  R.rect(178, 26, 270, 98, K);
  for (let y = 28; y < 97; y++) for (let x = 180; x < 269; x++) R.pset(x, y, rampa(CIELO_D, 3.6 - (y - 28) * 0.03, x, y));
  for (const [x0, w, h, c] of [[182, 16, 40, '#c8b8a0'], [198, 12, 54, '#a8b0b8'], [212, 20, 30, '#d8c8b0'], [234, 14, 46, '#b8a890'], [250, 18, 36, '#c0c8d0']]) for (let y = 97 - h; y < 97; y++) for (let x = x0; x < x0 + w; x++) { const ventana = (x - x0) % 4 === 2 && (y - (97 - h)) % 5 === 2; R.pset(x, y, ventana ? H('#3a4a5a') : x === x0 ? mez(H(c), H('#ffffff'), 0.2) : x === x0 + w - 1 ? mez(H(c), K, 0.3) : H(c)); }
  R.linea(232, 30, 232, 70, H('#e8b830')); R.linea(214, 32, 262, 32, H('#e8b830')); R.linea(232, 30, 214, 32, H('#e8b830')); R.linea(258, 32, 258, 44, H('#3a3a3a'));
  for (let k = 0; k < 24; k++) R.disco(ri(262 + hh(k, 1, 63) * 10), ri(74 + hh(k, 2, 63) * 14), 2, hh(k, 3, 63) > 0.5 ? H('#8a5ac8') : H('#a87ad8'));
  for (let y = 88; y < 97; y++) R.pset(266, y, H('#4a3a2a'));
  for (let y = 26; y <= 98; y++) R.pset(224, y, H('#e8ece4')); for (let x = 178; x <= 270; x++) { R.pset(x, 62, H('#e8ece4')); R.pset(x, 98, H('#c8ccc4')); R.pset(x, 99, K); }
  // la estantería de cajas de archivo y un cuadro con la cruz
  R.rect(8, 30, 72, 132, K); for (let y = 31; y < 132; y++) for (let x = 9; x < 72; x++) R.pset(x, y, H('#8a9098'));
  for (const y of [54, 80, 106, 131]) R.rect(9, y, 71, y + 1, H('#5a6068'));
  for (const y of [54, 80, 106, 131]) for (let k = 0; k < 4; k++) { const x = 11 + k * 15; R.rect(x, y - 20, x + 12, y - 1, K); R.rect(x + 1, y - 19, x + 11, y - 1, k % 2 ? H('#b8a888') : H('#c8b898')); R.rect(x + 4, y - 14, x + 8, y - 12, H('#ffffff')); }
  R.rect(90, 36, 122, 66, K); R.rect(92, 38, 120, 64, H('#c8a040')); R.rect(94, 40, 118, 62, H('#2a3a6a')); for (let y = 44; y < 60; y++) R.pset(106, y, H('#e8c858')); for (let x = 99; x < 114; x++) R.pset(x, 49, H('#e8c858'));
  // una pizarra blanca con el esquema de la toma (cámara, atril en V, luces y la cuadrícula de páginas: sin letras)
  R.rect(126, 28, 172, 64, K); R.rect(127, 29, 171, 62, H('#f4f6f2')); R.rect(126, 64, 172, 66, H('#8a9098'));
  R.linea(136, 56, 144, 48, H('#2a4a8a')); R.linea(144, 48, 152, 56, H('#2a4a8a')); R.linea(144, 34, 144, 46, H('#2a4a8a')); R.rect(140, 32, 148, 36, H('#2a4a8a'));
  for (const x of [132, 156]) { R.linea(x, 40, 144, 50, H('#e8a030')); R.disco(x, 39, 2, H('#e8a030')); }
  for (let k = 0; k < 6; k++) R.rect(158 + (k % 3) * 4, 46 + Math.floor(k / 3) * 5, 160 + (k % 3) * 4, 49 + Math.floor(k / 3) * 5, H('#c83a2a'));
  // una maceta con su planta y el dispensador de agua
  R.rect(284, 112, 300, 132, K); R.rect(285, 113, 299, 132, H('#c87a4a')); for (let k = 0; k < 9; k++) { R.linea(292, 112, 292 + ri(Math.cos(k * 0.7 + 3.6) * 14), 112 - ri(Math.abs(Math.sin(k * 0.7 + 3.6)) * 22) - 4, H('#3a7a3a')); R.disco(292 + ri(Math.cos(k * 0.7 + 3.6) * 14), 108 - ri(Math.abs(Math.sin(k * 0.7 + 3.6)) * 22), 2, H('#5a9a4a')); }
  R.rect(304, 70, 318, 132, K); R.rect(305, 90, 317, 132, H('#e8ece8')); R.rect(306, 71, 316, 89, H('#8ac0e0')); R.rect(307, 72, 309, 88, H('#c8e8f8')); R.rect(309, 100, 313, 103, H('#3a6ac8'));
  // el suelo de terrazo
  for (let y = 132; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, hh(x, y, 64) > 0.93 ? H('#e8e4dc') : hh(x, y, 65) > 0.9 ? H('#6a6a6a') : rampa(RAM('#8a8478', '#a09a8e', '#b6b0a4', '#cac4b8'), 2.2 + (y - 132) * 0.02 + (hh(x >> 3, y >> 2, 66) - 0.5) * 0.3, x, y));
  for (let x = 0; x < 320; x++) { R.pset(x, 132, H('#4a4a44')); R.pset(x, 133, H('#6a6a62')); }
  // la alfombra bajo la mesa, los cables y un carrito con cajas de archivo
  for (let y = 152; y < 172; y++) for (let x = 60 - (y - 152); x < 230 + (y - 152); x++) R.pset(x, y, y === 152 || y === 171 ? H('#3a2a4a') : (x + y) % 8 < 1 ? H('#8a5a3a') : H('#6a3a4a'));
  for (let i = 0; i < 60; i++) R.pset(206 + i, 150 + ri(Math.sin(i * 0.2) * 2 + i * 0.25), K);
  R.rect(6, 146, 50, 150, K); R.rect(7, 147, 49, 149, H('#9aa0a8')); for (const x of [10, 44]) R.disco(x, 153, 2, K); for (let k = 0; k < 3; k++) { R.rect(9 + k * 13, 132, 20 + k * 13, 146, K); R.rect(10 + k * 13, 133, 19 + k * 13, 146, H('#c8b898')); }
  // la mesa larga con el atril en V, el soporte de reproducción con su cámara y dos portátiles
  R.rect(88, 118, 214, 124, K); for (let x = 89; x < 214; x++) { R.pset(x, 119, H('#d8d4cc')); R.pset(x, 120, H('#c8c4bc')); for (let y = 121; y < 124; y++) R.pset(x, y, H('#8a8680')); }
  for (const x of [94, 206]) R.rect(x, 124, x + 3, 150, H('#4a4a52'));
  R.poligono([[130, 118], [146, 104], [162, 118]], K); R.poligono([[132, 117], [146, 106], [146, 117]], H('#ece0c0')); R.poligono([[146, 106], [160, 117], [146, 117]], H('#e0d0a8'));
  for (let k = 0; k < 4; k++) { R.linea(136, 115 - k * 2, 144, 109 - k * 2 + 2, H('#3a2a20')); R.linea(149, 109 - k * 2 + 2, 157, 115 - k * 2, H('#3a2a20')); }
  R.rect(167, 70, 169, 118, H('#3a3a42')); R.rect(162, 116, 176, 118, H('#2a2a32')); R.rect(160, 70, 176, 78, K); R.rect(161, 71, 175, 77, H('#2a2a32')); R.rect(165, 78, 171, 82, H('#1a1a22')); R.disco(168, 81, 1, H('#6a8ac8'));
  for (const x0 of [96, 182]) { R.rect(x0, 106, x0 + 22, 118, K); R.rect(x0 + 1, 107, x0 + 21, 116, H('#1a2a3a')); R.rect(x0 - 2, 117, x0 + 24, 118, H('#6a6a72')); }
  R.rect(184, 108, 201, 115, H('#e8d8b0')); for (let k = 0; k < 3; k++) { R.linea(186, 110 + k * 2, 191, 110 + k * 2, H('#3a2a20')); R.linea(194, 110 + k * 2, 199, 110 + k * 2, H('#3a2a20')); }
  R.rect(98, 108, 115, 115, H('#2a3a4a')); for (let k = 0; k < 6; k++) R.rect(100 + (k % 3) * 5, 109 + Math.floor(k / 3) * 3, 103 + (k % 3) * 5, 110 + Math.floor(k / 3) * 3, H('#c8b890'));
  R.rect(124, 112, 128, 117, H('#ffffff')); R.rect(124, 112, 128, 113, H('#6a3a1e'));
});
const e6 = (t) => {
  fondoE6();
  // los minibuses azules y blancos que pasan por la calle de fuera
  R.recorte([180, 28, 268, 96]); for (let k = 0; k < 2; k++) { const x = ri(((t * 22 + k * 70) % 120) + 168); for (let y = 88; y < 95; y++) for (let i = 0; i < 12; i++) R.pset(x + i, y, y < 91 ? H('#ffffff') : H('#3a6ac8')); R.pset(x + 2, 95, K); R.pset(x + 9, 95, K); } R.recorte(null);
  // las pantallas de los portátiles: la página que se ve por la cámara y una cuadrícula de miniaturas
  R.rect(98, 108, 115, 115, H('#2a3a4a')); for (let k = 0; k < 6; k++) { const on = (Math.floor(t * 2) % 6) >= k; R.rect(100 + (k % 3) * 5, 109 + Math.floor(k / 3) * 3, 103 + (k % 3) * 5, 110 + Math.floor(k / 3) * 3, on ? H('#e8d8b0') : H('#4a5a6a')); }
  // la archivera de fuera explica en el portátil en «trained»
  const ens = t > @E(24.9) && t < @E(26.8), ar = R.actor(EL.archivista ?? EN.fotografaEN, 70, 150, t, { dir: 1, dedo: ens, habla: t > @E(24.3) && parp(t, 8) });
  // un compañero del equipo escucha y asiente
  R.actor(EN.alumnoEN, 118, 150, t, { dir: -1, pal: CAMISA, sonrisa: ens, salto: ens && Math.sin(t * 9) > 0.7 ? 1 : 0 });
  // la caja de la biblioteca de fuera (con su sello del globo); en «equipped» se abre y la fotógrafa saca la cámara
  const abre = ease(tramo(t, @E(25.6), @E(26.1))), saca = tramo(t, @E(26.1), @E(26.7)), prueba = @E(27.4);
  R.rect(236, 128, 282, 151, K); for (let y = 129; y < 151; y++) for (let x = 237; x < 282; x++) R.pset(x, y, (y - 129) % 7 === 6 ? H('#6a4a24') : rampa(RAM('#7a5a30', '#9a7440', '#b88e54', '#d0a86a'), 2.3 + (x < 241 ? 0.6 : 0) + Math.sin(x * 0.4 + y) * 0.2, x, y));
  R.icono('globo', 252, 136, H('#2a4a7a'), H('#7a5a30'), 2);
  const tapaY = ri(lerp(126, 116, abre)); if (abre > 0.1) { R.rect(237, 126, 281, 129, H('#3a2a14')); for (let k = 0; k < 9; k++) R.pset(240 + k * 5, 127 - ri(Math.abs(Math.sin(t * 6 + k)) * 2 * (1 - saca)), H('#e8d090')); }
  if (abre < 0.5) { R.rect(234, tapaY, 284, tapaY + 3, K); for (let x = 235; x < 284; x++) { R.pset(x, tapaY + 1, H('#c8a060')); R.pset(x, tapaY + 2, H('#9a7440')); } }
  else { R.poligono([[284, 151], [289, 151], [300, 104], [295, 104]], K); R.poligono([[285, 150], [288, 150], [298, 106], [296, 106]], H('#b88e54')); }
  const f = R.actor(EN.fotografaEN, 262, 150, t, { dir: -1, dedo: t > @E(25.3) && abre < 1, sostiene: saca > 0 ? [ri(lerp(258, 250, saca)), ri(lerp(130, 122, saca))] : false, sonrisa: saca >= 1 });
  if (saca > 0) { const [mx, my] = f.mano; R.rect(mx - 6, my - 6, mx + 2, my, K); R.rect(mx - 5, my - 5, mx + 1, my - 1, H('#2a2a32')); R.disco(mx - 2, my - 3, 2, H('#1a1a22')); R.pset(mx - 2, my - 3, H('#6a8ac8')); R.rect(mx - 5, my - 7, mx - 3, my - 6, H('#3a3a42')); }
  if (t > prueba && t < prueba + 0.25) { luz(f.mano[0] - 2, f.mano[1] - 4, 40, H('#ffffff'), 0.9 * (1 - (t - prueba) / 0.25)); }
};

// ══ E7 · el sendero tallado en la pared de la amba (fondo local): el equipo sube con las cajas y el trípode ══
const suelo7 = (x) => 176 - (318 - x) * 0.58;
const fondoE7 = () => capa('e7', () => {
  cieloT(0, 140, RAM('#3a64b0', '#5a86cc', '#7ea6da', '#a6c4e6', '#d0e0f0'), [40, 70, 70, 1.2]);
  // el mar de nubes abajo y las cimas de otras ambas que asoman
  amba(-12, 60, 110, 140, HAZE, 71); amba(70, 120, 120, 140, HAZE, 72);
  for (let y = 128; y < 180; y++) for (let x = 0; x < 320; x++) { const v = 2.6 + Math.sin(x * 0.08 + y * 0.3) * 0.4 + (hh(x >> 2, y >> 1, 73) - 0.5) * 0.6 - (y - 128) * 0.01; if (y < 132 + Math.sin(x * 0.1) * 3) continue; R.pset(x, y, rampa(RAM('#9aa8c4', '#bcc6da', '#d8e0ec', '#f0f4f8', '#ffffff'), v, x, y)); }
  // la pared de arenisca en columnas con estratos (de x ~96 a la derecha)
  const ESTR = [RAM('#5a3a2a', '#7a5238', '#9a6c48', '#b8885c', '#d0a272'), RAM('#6a4a34', '#8e6a4a', '#b08a62', '#ccaa7e', '#e2c89a'), RAM('#5a2e24', '#7a4230', '#9a5a40', '#b47452', '#c88c66')];
  for (let y = 40; y < 180; y++) { const borde = ri(96 + Math.sin(y * 0.07) * 6 + (y > 150 ? (y - 150) * 0.6 : 0)); for (let x = borde; x < 320; x++) {
    const yb = y + Math.sin(x * 0.04) * 3, band = Math.floor(yb / 7), ram = ESTR[ri(hh(band, 0, 78) * 2)], grieta = hh(x >> 2, band, 79) > 0.86 && (x & 3) === 0;
    let v = 2.2 + (hh(band, 1, 78) - 0.5) * 0.9 + (hh(x >> 1, y, 75) - 0.5) * 0.7 + (hh(x >> 3, y >> 3, 74) - 0.5) * 0.5 - (x - borde < 3 ? 1.2 : x - borde < 8 ? -0.5 : 0);
    if (ri(yb) % 7 === 0) v -= 0.9; else if (ri(yb) % 7 === 1) v += 0.4; if (grieta) v -= 1.2;
    const s7 = suelo7(x); if (x > 120 && y > s7 + 5 && y < s7 + 13) v -= 0.9;
    R.pset(x, y, rampa(ram, v, x, y)); } }
  for (let k = 0; k < 30; k++) { const x = ri(110 + hh(k, 1, 80) * 205), y = ri(50 + hh(k, 2, 80) * 125); if (Math.abs(y - suelo7(x)) < 8) continue; for (let i = -2; i <= 2; i++) { R.pset(x + i, y, H('#3e6030')); R.pset(x + i, y - 1 - (i & 1), H('#72904a')); } }
  // la cornisa de arriba y el monasterio sobre la amba: muro, tukuls y la iglesia con su cruz
  for (let x = 92; x < 320; x++) for (let y = 36; y < 42; y++) R.pset(x, y, y === 36 ? VERDE[4] : rampa(VERDE, 2.4 - (y - 36) * 0.3, x, y));
  for (let x = 140; x < 262; x++) for (let y = 26; y < 37; y++) R.pset(x, y, (x - 140) % 10 === 0 || y === 26 ? PIEDRA[1] : rampa(PIEDRA, 2.4 + (hh(x >> 1, y >> 1, 76) - 0.5), x, y));
  tukul(240, 26, 12, 7); tukul(258, 26, 10, 8);
  for (let y = 12; y < 26; y++) for (let x = 190; x < 216; x++) R.pset(x, y, y < 16 ? H('#e8c858') : x > 210 ? H('#a88a50') : H('#e8dcc0'));
  for (let j = 0; j < 12; j++) { const w = ri(15 * (1 - j / 12)) + 1; for (let i = -w; i <= w; i++) R.pset(203 + i, 12 - j, rampa(PAJA, 1.8 + (i < -w / 3 ? 0.8 : i > w / 2 ? -0.6 : 0), 203 + i, 12 - j)); }
  // la puerta del monasterio arriba del sendero
  R.rect(124, 24, 140, 42, K); R.rect(126, 28, 138, 42, H('#2a1810')); R.rect(124, 22, 140, 25, PAJA[1]);
  // el sendero tallado: un escalón de roca clara en diagonal, con su barandilla de cuerda y postes
  for (let x = 120; x < 320; x++) { const s = ri(suelo7(x)); for (let y = s - 1; y < s + 6; y++) R.pset(x, y, y === s - 1 ? H('#e8c898') : y < s + 2 ? H('#c8a070') : y < s + 4 ? H('#8a6040') : H('#3a2418')); }
  for (let x = 126; x < 320; x += 22) { const s = ri(suelo7(x)); R.rect(x, s - 14, x + 1, s, H('#5a3a1e')); }
  for (let x = 126; x < 320; x++) R.pset(x, ri(suelo7(x) - 12 + Math.sin((x - 126) / 22 * Math.PI) * 2), H('#c8a060'));
});
const mula = (x, s, t, anda) => { const p = anda ? Math.floor(t * 5) % 2 : 0, y = ri(s); x = ri(x);
  for (let j = -12; j <= -5; j++) for (let i = -2; i <= 12; i++) R.pset(x + i, y + j, j === -12 || i === -2 || i === 12 ? K : j < -9 ? H('#8a7a6a') : H('#6a5a4a'));
  for (let j = -18; j <= -10; j++) for (let i = -8; i <= -2; i++) if (i - j < 13) R.pset(x + i, y + j, H('#6a5a4a')); R.pset(x - 6, y - 16, K); R.pset(x - 4, y - 20, H('#5a4a3a')); R.pset(x - 3, y - 20, H('#5a4a3a'));
  for (const [i, ph] of [[0, p], [3, 1 - p], [8, p], [11, 1 - p]]) for (let j = -4; j <= 0; j++) R.pset(x + i + (j > -2 ? ph : 0), y + j, K);
  for (let j = -17; j <= -12; j++) for (let i = 1; i <= 10; i++) R.pset(x + i, y + j, j === -17 || i === 1 || i === 10 ? K : (i + j) % 3 ? H('#3a6a9a') : H('#2a4a7a')); };
const e7 = (t) => {
  fondoE7();
  nubes(t, [0, 40, 95, 130], RAM('#ffffff', '#e4ecf4', '#b0bcd0'), [[0, 60, 30, 4], [50, 92, 40, 2.5]]);
  // los quebrantahuesos que planean y la niebla que pasa por el mar de nubes
  for (let k = 0; k < 2; k++) pajaro(48 + Math.cos(t * 0.5 + k * 3) * 30, 52 + Math.sin(t * 0.5 + k * 3) * 10 + k * 8, t, H('#2a2a3a'), k);
  for (let k = 0; k < 4; k++) { const x = ri(((t * 6 + k * 90) % 400) - 60), y = 140 + k * 9; for (let i = 0; i < 46; i++) if (hh(i, k, 77) > 0.4) R.pset(x + i, y + ri(Math.sin(i * 0.2) * 1.5), H('#ffffff')); }
  // el monje que los espera en la puerta y saluda en «monasteries»
  R.actor(EN.monjeEN, 118, 42, t, { dir: 1, brazos: t > @E(29.6) && t < @E(30.8) && Math.sin(t * 8) > -0.2, sonrisa: t > @E(29.6) });
  // el equipo sube: el de delante con la maleta, la fotógrafa con el trípode al hombro, el tercero con la mula
  const u = tramo(t, @E(28.2), @E(31.94) + 0.6), xs = [lerp(214, 160, u), lerp(250, 196, u), lerp(296, 244, u)];
  const a = R.actor(EN.alumnoEN, ri(xs[0]), ri(suelo7(xs[0] + 7)), t, { dir: -1, anda: true, sostiene: true, pal: CAMISA });
  R.rect(a.mano[0] - 6, a.mano[1] - 1, a.mano[0] + 1, a.mano[1] + 5, K); R.rect(a.mano[0] - 5, a.mano[1], a.mano[0], a.mano[1] + 4, H('#3a3a42')); R.pset(a.mano[0] - 3, a.mano[1], H('#c8c8d0'));
  const cam = t > @E(30.3) && t < @E(31.6), f = R.actor(EN.fotografaEN, ri(xs[1]), ri(suelo7(xs[1] + 7)), t, { dir: -1, anda: !cam, sostiene: cam ? [ri(xs[1]) - 2, ri(suelo7(xs[1] + 7)) - 20] : false, sonrisa: cam });
  if (!cam) { const bx = ri(xs[1]) + 10, by = ri(suelo7(xs[1] + 7)) - 18; R.linea(bx, by, bx + 12, by + 14, H('#2a2a32')); R.linea(bx, by, bx + 6, by + 16, H('#3a3a42')); R.linea(bx, by, bx + 16, by + 8, H('#2a2a32')); }
  else { const [mx, my] = f.mano; R.rect(mx - 5, my - 5, mx + 2, my, K); R.rect(mx - 4, my - 4, mx + 1, my - 1, H('#2a2a32')); R.pset(mx - 4, my - 3, H('#6a8ac8')); if (t > @E(30.6) && t < @E(30.85)) luz(mx - 4, my - 3, 30, H('#ffffff'), 0.9); }
  mula(xs[2] + 22, suelo7(xs[2] + 28), t, true);
  R.actor(EN.alumnoEN, ri(xs[2]), ri(suelo7(xs[2] + 7)), t, { dir: -1, anda: true, pal: CAMISA2 });
  // piedrecitas que se sueltan del sendero bajo sus pies
  for (let k = 0; k < 3; k++) { const v = ((t * 0.7 + k / 3) % 1), x0 = xs[k] + 8; R.pset(ri(x0 + v * 6), ri(suelo7(x0) + 6 + v * v * 50), H('#8a6040')); }
};

// ══ E8 · la iglesia de hoy con el equipo (etiopia·iglesia·general {camaras}): fotografían página a página; el
// contador sube; las fotos vuelan a muchas pantallas pequeñas que se encienden («no copy is ever left alone») ══
const PANT = [[78, 30], [110, 30], [142, 30], [174, 30], [94, 54], [126, 54], [158, 54]];
const FLASH = [@E(32.1), @E(32.8), @E(33.5), @E(34.2), @E(34.9), @E(35.6)];
const e8 = (t) => {
  T.etiopia(R, t, { encuadre: 'iglesia', camaras: true, fotos: 0 });
  // las pantallitas aparecen en «no copy» y cada foto que llega enciende una
  const ap = tramo(t, @E(33.4), @E(34.2));
  const nf = FLASH.filter((a) => t > a).length;
  PANT.forEach(([x, y], k) => { if (ap <= 0) return; const s = ri(ap * 5); if (s < 1) return; const fk = FLASH[Math.min(k, FLASH.length - 1)], lleno = t > fk + 0.7;
    R.rect(x - 10, y - 7, x + 10, y + 7, K); for (let j = -6; j <= 6; j++) for (let i = -9; i <= 9; i++) R.pset(x + i, y + j, lleno ? (Math.abs(i) < 8 && Math.abs(j) < 5 ? (i === 0 ? H('#b8a070') : j % 2 === 0 && (i + j * 3) % 4 !== 0 ? (j === -4 ? H('#b02a24') : H('#3a2a20')) : H('#f0e2bc')) : H('#2a2a32')) : (j === -6 || i === -9 ? H('#4a5a6a') : H('#2a3a4a')));
    R.rect(x - 2, y + 8, x + 2, y + 9, H('#3a3a42')); if (lleno && t < fk + 1.1) luz(x, y, 18, H('#fff6d0'), 0.6); });
  // las fotos (rectangulitos de luz) que vuelan de la cámara a su pantalla
  FLASH.forEach((a, i) => { for (const k of i === FLASH.length - 1 ? [i, i + 1] : [i]) { if (k >= PANT.length) continue; const u = tramo(t, a + 0.05, a + 0.7); if (u <= 0 || u >= 1) continue; const [px, py] = PANT[k], x = ri(lerp(240, px, ease(u))), y = ri(lerp(112, py, ease(u)) - Math.sin(u * Math.PI) * 16);
    R.rect(x - 3, y - 2, x + 3, y + 2, K); R.rect(x - 2, y - 1, x + 2, y + 1, H('#fff6d0')); R.pset(x - 4 + ri(u * 2), y + 3, H('#ffe890')); } });
  // el alumno lee en el pórtico y levanta la vista al final
  sentado(EN.alumnoEN, 56, 141, t, { dir: 1, sostiene: [74, 133], sonrisa: t > @E(35.0), ropa: H('#f6f2e8') }); libro(75, 133, true, H('#6a3a1e'));
  // la fotógrafa dispara; el monje pasa las hojas en el atril de la mesa
  const fl = FLASH.find((a) => t > a && t < a + 0.2);
  R.actor(EN.fotografaEN, 206, 150, t, { dir: 1, sostiene: [226, 122], sonrisa: t > @E(34.6) });
  R.actor(EN.monjeEN, 262, 150, t, { dir: -1, sostiene: [ri(250 - (fl ? 0 : Math.sin(t * 3) * 3)), 131], habla: !fl && parp(t, 6) });
  if (fl) luz(240, 120, 44, H('#ffffff'), 0.85 * (1 - (t - fl) / 0.2));
  // el contador de páginas sobre la cámara
  if (nf > 0) { R.numero(String(nf), 240, ri(98 - 3 * pop(t, FLASH[nf - 1], 0.25)), { centro: true, tam: 16 }); }
  T.etiopiaDelante(R, t, { encuadre: 'iglesia', camaras: true });
  gallina(150, 172, t, 1, 0); gallina(164, 168, t, -1, 1);
  // el todoterreno del equipo, aparcado delante a la derecha, con cajas en la baca
  { const x = 262, y = 176; R.rect(x, y - 22, x + 56, y - 6, K); for (let j = y - 21; j < y - 6; j++) for (let i = x + 1; i < x + 56; i++) R.pset(i, j, j < y - 15 ? (i > x + 8 && i < x + 52 && (i - x) % 14 > 1 ? H('#6a8aa8') : H('#e8ecee')) : i < x + 6 ? H('#ffffff') : H('#d8dcde'));
    for (const i of [x + 12, x + 44]) { R.disco(i, y - 5, 6, K); R.disco(i, y - 5, 4, H('#3a3a3a')); R.disco(i, y - 5, 1, H('#aaaaaa')); }
    for (let k = 0; k < 3; k++) { R.rect(x + 8 + k * 14, y - 30, x + 20 + k * 14, y - 23, K); R.rect(x + 9 + k * 14, y - 29, x + 19 + k * 14, y - 24, k === 1 ? H('#3a6a9a') : H('#c8a060')); } R.rect(x + 2, y - 23, x + 54, y - 22, H('#5a5a5a')); }
};

const AÑO_E = (t) => t < @E(4.48) ? Math.round(lerp(1500, 2026, ease(tramo(t, 0.5, @E(4.2))))) : 2026;
const efectosE = [[@E(0.6), 'pajaros'], [@E(3.7), 'papel'], [@E(5.0), 'pasos'], [@E(8.7), 'toc'], [@E(9.6), 'papel'], [@E(12.0), 'brillo'],
  [@E(15.05), 'cerrojo'], [@E(16.9), 'papel'], [@E(19.5), 'tic'], [@E(20.44), 'chof'], [@E(20.95), 'rafaga'], [@E(22.4), 'pasos'],
  [@E(25.65), 'golpecito'], [@E(27.4), 'flash'], [@E(28.5), 'pasos'], [@E(30.6), 'flash'], [@E(32.1), 'flash'], [@E(33.5), 'flash'], [@E(34.3), 'brillo'], [@E(34.9), 'flash']];
T.rodar(E, R, [[0, e1], [@E(4.48), e2], [@E(9.30), e3], [@E(14.56), e4], [@E(18.76), e5], [@E(23.26), e6], [@E(28.3), e7], [@E(31.94), e8]], { efectos: efectosE, año: AÑO_E });
'''

CIE = r'''const MAR = [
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

// ══ C1 · la balda de la librería (fondo local, vuelta a en-aviso): Atom abre el cofrecillo y sale la «?»; saca una
// Biblia de la fila, la abre en la balda y la «?» se queda encima («why isn't it in yours?») ══
const fondoC1 = () => capa('c1', () => {
  // el fondo de tablas verticales de nogal, con la luz de una lámpara desde la izquierda
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const tb = Math.floor(x / 24), j = x % 24 === 0;
    R.pset(x, y, j ? H('#140a06') : rampa(NOGAL, 1.5 + Math.sin(y * 0.09 + tb * 2 + Math.sin(y * 0.02 + tb) * 3) * 0.35 + hh(tb, y >> 3, 81) * 0.4 + Math.max(0, 1 - Math.hypot(x - 150, y - 100) / 190) * 1.4 + (x % 24 === 1 ? 0.6 : 0), x, y)); }
  // la balda de arriba con sus libros, un globo terráqueo y un candelero (lejos de la esquina de Atom)
  for (const y of [64, 150]) { for (let x = 0; x < 320; x++) { R.pset(x, y, H('#c88a50')); for (let k = 1; k < 9; k++) R.pset(x, y + k, rampa(NOGAL, 3.4 - k * 0.32 + hh(x >> 3, k, 82) * 0.3, x, y + k)); R.pset(x, y + 9, K); }
    for (let x = 0; x < 320; x++) for (let k = 10; k < 15; k++) { const p = R.pget(x, y + k); R.pset(x, y + k, mez(p, K, 0.45 - (k - 10) * 0.08)); } }
  libros(4, 150, 64, 30, 83);
  R.disco(176, 50, 11, K); R.disco(176, 50, 10, H('#3a6a9a')); for (const [x, y, r] of [[172, 46, 4], [180, 54, 3], [170, 55, 2]]) R.disco(x, y, r, H('#5a8a4a')); R.disco(173, 46, 2, H('#7aa868')); R.linea(176, 38, 176, 62, H('#c8a040')); R.rect(170, 61, 182, 63, H('#8a6a30'));
  R.rect(206, 52, 214, 63, K); R.rect(207, 53, 213, 63, H('#c8a040')); R.rect(209, 38, 211, 52, H('#ece4cc')); R.rect(204, 62, 216, 63, H('#8a6a30'));
  for (let k = 0; k < 3; k++) { const y = 62 - k * 4; R.rect(226 + k, y - 3, 262 - k * 2, y, K); R.rect(227 + k, y - 2, 261 - k * 2, y - 1, [H('#6a2a2a'), H('#2a4a6a'), H('#4a5a2a')][k]); }
  // la balda de en medio: una fila de libros a la izquierda (con el hueco de la Biblia) y una maceta a la derecha
  libros(4, 98, 150, 42, 84);
  for (let k = 0; k < 3; k++) { const x = 116 + k * 5; R.poligono([[x, 150], [x + 5, 150], [x + 13, 112], [x + 8, 112]], K); R.poligono([[x + 1, 149], [x + 4, 149], [x + 12, 113], [x + 9, 113]], [H('#6a2a2a'), H('#2a4a6a'), H('#7a6a2a')][k]); }
  R.rect(286, 128, 306, 150, K); R.rect(287, 129, 305, 150, H('#b8683a')); R.rect(287, 129, 305, 131, H('#d8885a'));
  for (let k = 0; k < 9; k++) { const a = 3.4 + k * 0.33, x1 = 296 + ri(Math.cos(a) * 18), y1 = 126 - ri(Math.abs(Math.sin(a)) * 26); R.linea(296, 128, x1, y1, H('#2a5a2a')); R.disco(x1, y1, 3, H('#3a7a3a')); R.disco(x1 - 1, y1 - 1, 1, H('#6aa858')); }
  // abajo, los lomos de la balda de debajo
  libros(0, 320, 180, 18, 85);
});
const cofre = (x, y, ab, t) => { // x: centro, y: la base; ab 0 cerrado … 1 abierto
  R.rect(x - 16, y - 16, x + 16, y, K); for (let j = y - 15; j < y; j++) for (let i = x - 15; i < x + 16; i++) R.pset(i, j, rampa(RAM('#4a2410', '#6a3418', '#8a4a22', '#a8622e'), 1.6 + (i < x - 8 ? 0.8 : 0) + Math.sin(i * 0.5 + j * 0.1) * 0.3, i, j));
  for (const i of [x - 10, x + 10]) R.rect(i - 1, y - 15, i + 1, y - 1, H('#c8a040')); R.rect(x - 15, y - 3, x + 15, y - 2, H('#a8843a'));
  const top = ri(lerp(y - 24, y - 38, ab));
  if (ab > 0.1) { R.rect(x - 15, y - 17, x + 15, y - 15, H('#1a0c06')); luz(x, y - 22, 26, H('#fff0a0'), 0.5 * ab); }
  R.rect(x - 17, Math.min(top, y - 18), x + 17, y - 16, K);
  for (let j = Math.min(top, y - 18) + 1; j < y - 16; j++) for (let i = x - 16; i < x + 17; i++) R.pset(i, j, rampa(RAM('#5a2c14', '#7a3e1c', '#9a5428'), (ab > 0.5 ? 1 : 2) + Math.sin(i * 0.4) * 0.3, i, j));
  if (ab < 0.5) { R.rect(x - 2, y - 18, x + 2, y - 12, H('#c8a040')); R.pset(x, y - 15, K); }
};
const biblia = (x, y, ab) => { // de pie (ab 0) o abierta tumbada en la balda (ab 1); x: centro, y: la base
  if (ab <= 0) { R.rect(x - 6, y - 40, x + 6, y, K); for (let j = y - 39; j < y; j++) for (let i = x - 5; i < x + 6; i++) R.pset(i, j, i === x - 5 ? H('#3a3a44') : H('#1c1c24')); R.rect(x - 5, y - 36, x + 5, y - 35, H('#c8a040')); R.rect(x - 5, y - 4, x + 5, y - 3, H('#c8a040'));
    for (let j = y - 28; j < y - 14; j++) R.pset(x, j, H('#e8c858')); for (let i = x - 3; i <= x + 3; i++) R.pset(i, y - 24, H('#e8c858')); return; }
  R.rect(x - 24, y - 10, x + 24, y, K); R.rect(x - 23, y - 2, x + 23, y - 1, H('#1c1c24'));
  for (let j = y - 9; j < y - 2; j++) for (let i = x - 22; i <= x + 22; i++) R.pset(i, j, Math.abs(i - x) < 1 ? H('#a89870') : H('#f6f0dc'));
  for (let j = y - 8; j < y - 3; j += 2) for (let i = x - 20; i <= x + 20; i++) if (Math.abs(i - x) > 2 && (i * 7 + j) % 5 !== 0) R.pset(i, j, j === y - 8 ? H('#b02a24') : H('#4a4a52'));
  for (let i = x - 23; i <= x + 23; i++) R.pset(i, y - 1, H('#c8a040')); R.linea(x, y - 2, x + 3, y + 6, H('#b02a24'));
};
const c1 = (t) => {
  fondoC1();
  motas(t, 60, 70, 280, 148, 12, H('#ffe8b0'), 6);
  // el candelero de arriba, encendido
  llama(210, 37, t, 12);
  // el cofrecillo: se abre en «question»; la «?» sube, flota y en «why isn't it in yours?» se posa sobre la Biblia abierta
  const ab = ease(tramo(t, @C(0.75), @C(1.15))), saca = tramo(t, @C(3.6), @C(4.2)), abre = t > @C(4.3);
  cofre(232, 150, ab, t);
  const va = tramo(t, 0.2, @C(0.75)), vuelve = tramo(t, @C(3.0), @C(3.6)), ax = ri(t < @C(3.0) ? lerp(176, 204, va) : lerp(204, 140, vuelve));
  if (saca <= 0 || abre) biblia(abre ? 102 : 106, 150, abre ? 1 : 0);
  if (saca > 0 && !abre) { const x = 106, y = ri(150 - Math.sin(saca * Math.PI * 0.8) * 14); R.rect(x - 6, y - 40, x + 6, y, K); R.rect(x - 5, y - 39, x + 5, y - 1, H('#1c1c24')); R.rect(x - 5, y - 36, x + 5, y - 35, H('#c8a040')); }
  const pose = (va > 0 && va < 1) || (vuelve > 0 && vuelve < 1) ? 'camina' : t < @C(1.4) && t > @C(0.7) ? 'senala' : t < @C(3.0) ? 'brazos' : t < @C(4.3) ? 'sostiene' : 'piensa';
  AT.atom(R, ax, 150, t, { s: 2, dir: t < @C(3.0) ? 1 : -1, pose, cara: t > @C(4.9) ? 'sorpresa' : t > @C(0.8) ? 'sonrisa' : 'normal' });
  if (ab > 0.3) { const sube = ease(tramo(t, @C(1.0), @C(2.0))), baja = ease(tramo(t, @C(4.9), @C(5.7))), bob = Math.sin(t * 3) * 2;
    const qx = ri(lerp(lerp(226, 214, sube), 94, baja)), qy = ri(lerp(lerp(126, 84, sube), 100, baja) + bob);
    luz(qx + 7, qy + 10, 22, H('#fff0a0'), 0.55); R.icono('?', qx, qy, ORO[3], K, 3); chispas(qx + 7, qy + 12, 12, 18, t, 5, ORO[3], 3);
    if (baja >= 1) orbita(102, 142, 30, 9, t, @C(5.7)); }
};

// ══ C2 · tres ventanas encendidas en la noche (fondo local): tres comunidades, cada una con SU Biblia (66, 73, 81) ══
const PX = [14, 116, 218], PW = 88, PY0 = 46, PY1 = 150;
const fondoC2 = () => capa('c2', () => {
  cieloT(0, 180, RAM('#060818', '#0c1230', '#141c44', '#1e2a58', '#2a3a6a'), [160, 190, 140, 1.2]);
  estrellasF(46, 90, 87, [H('#8a94c8'), H('#e8ecff')]);
  // la fachada oscura con tres ventanas y el suelo de la calle
  for (let y = 40; y < 162; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(RAM('#10121c', '#181a28', '#222436', '#2c2e44'), 1.6 + (hh(x >> 2, y >> 2, 88) - 0.5) * 0.4 + ((y - 40) % 8 === 0 ? -0.6 : 0), x, y));
  for (let y = 162; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(RAM('#0a0a12', '#14141e', '#1e1e2a'), 1.2 + (hh(x >> 1, y, 89) - 0.5) * 0.6, x, y));
  for (let x = 0; x < 320; x++) { R.pset(x, 40, H('#3a3c56')); R.pset(x, 161, H('#3a3c56')); }
  // tejados y chimeneas de la manzana arriba (lejos de la esquina de Atom)
  for (const [x0, x1, top] of [[0, 90, 26], [100, 196, 30], [206, 270, 22]]) for (let x = x0; x < x1; x++) for (let y = top + ri(Math.abs(x - (x0 + x1) / 2) * 0.3); y < 40; y++) R.pset(x, y, (x + y) % 6 === 0 ? H('#1a1a26') : H('#24243a'));
  R.rect(40, 16, 48, 26, H('#24243a')); R.rect(140, 20, 148, 30, H('#24243a'));
});
// el interior de cada ventana: 0 la iglesia blanca de madera de un pueblo de EE. UU., 1 la parroquia de piedra con el
// rosetón y las velas, 2 la iglesia redonda etíope pintada con su cortina y el tambor
const interior = (k, x0, t) => { const x1 = x0 + PW, y0 = PY0, y1 = PY1;
  if (k === 0) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) R.pset(x, y, y > 128 ? rampa(RAM('#6a4a2a', '#8a6a40', '#a8845a'), 1.6 + ((x - x0) % 10 === 0 ? -1 : 0), x, y) : rampa(RAM('#b8b0a0', '#d0c8b8', '#e8e2d4', '#f6f2e8'), 2.4 + ((x - x0) % 7 === 0 ? -1 : 0) + (hh(x, y >> 2, 90) - 0.5) * 0.3, x, y));
    for (let y = y0 + 14; y < y0 + 42; y++) { R.pset(x0 + 44, y, H('#6a4a2a')); R.pset(x0 + 45, y, H('#8a6a40')); } for (let x = x0 + 36; x <= x0 + 53; x++) R.pset(x, y0 + 22, H('#6a4a2a'));
    for (const wx of [x0 + 8, x0 + 66]) { R.rect(wx, y0 + 14, wx + 14, y0 + 44, H('#6a5a4a')); R.rect(wx + 1, y0 + 15, wx + 13, y0 + 43, H('#2a3a6a')); R.pset(wx + 4, y0 + 20, H('#e8ecff')); R.rect(wx + 7, y0 + 15, wx + 7, y0 + 43, H('#6a5a4a')); }
    R.rect(x0 + 4, 120, x1 - 4, 124, H('#5a3a1e')); R.rect(x0 + 4, 124, x1 - 4, 136, H('#7a5232')); }
  else if (k === 1) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const f = Math.floor((y - y0) / 6), xx = (x - x0 + (f & 1) * 6) % 12; R.pset(x, y, y > 130 ? rampa(RAM('#4a3a30', '#6a5446', '#8a7060'), 1.6 + ((x + y) % 9 === 0 ? -0.6 : 0), x, y) : (y - y0) % 6 === 0 || xx === 0 ? H('#5a4a3a') : rampa(RAM('#8a7458', '#a48c6c', '#bea684'), 1.6 + hh(f, xx, 91) * 0.8, x, y)); }
    const cx = x0 + 44, cy = y0 + 28; for (let y = cy - 16; y <= cy + 16; y++) for (let x = cx - 16; x <= cx + 16; x++) { const d = Math.hypot(x - cx, y - cy); if (d > 16) continue; const a = Math.atan2(y - cy, x - cx), s = Math.floor((a + Math.PI) / (Math.PI / 4));
      R.pset(x, y, d > 14.5 ? H('#3a2a1a') : d < 4 ? H('#e8c040') : Math.abs(Math.sin(a * 4)) < 0.15 ? H('#2a1a14') : [H('#b02a24'), H('#2a4ab0'), H('#e8b830'), H('#3a8a4a')][s % 4]); }
    R.rect(x0 + 6, 114, x0 + 30, 128, H('#3a2a1a')); for (let k2 = 0; k2 < 8; k2++) R.rect(x0 + 8 + (k2 % 4) * 6, 110 + Math.floor(k2 / 4) * 8, x0 + 10 + (k2 % 4) * 6, 113 + Math.floor(k2 / 4) * 8, H('#ece4cc')); }
  else { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const b = Math.floor((y - y0) / 12); R.pset(x, y, y > 130 ? (((x >> 1) + (y >> 1)) % 2 ? H('#a83a2a') : H('#7a2a20')) : b % 3 === 0 ? H('#e8c858') : b % 3 === 1 ? H('#3a7a4a') : H('#e8dcc0')); }
    for (let y = y0 + 2; y < y0 + 40; y++) for (let x = x0 + 30; x < x0 + 58; x++) R.pset(x, y, (x + y) % 7 === 0 ? H('#2a4a8a') : H('#3a5aa8'));
    for (const [cx, cy] of [[x0 + 14, y0 + 20], [x0 + 74, y0 + 20]]) { for (let j = -6; j <= 6; j++) { R.pset(cx, cy + j, H('#b02a24')); R.pset(cx + j, cy, H('#b02a24')); } R.disco(cx, cy, 2, H('#e8b830')); }
    R.rect(x0 + 6, 118, x0 + 18, 130, K); R.rect(x0 + 7, 119, x0 + 17, 129, H('#8a5a2a')); R.rect(x0 + 7, 119, x0 + 17, 120, H('#e8dcc0')); }
};
const c2 = (t) => {
  fondoC2();
  titilan(t, 44, 30, 92, H('#ffffff'));
  const luzA = [@C(7.3), @C(7.9), @C(8.5)], NUM = ['66', '73', '81'], numA = [@C(9.9), @C(10.3), @C(10.75)];
  const LECT = [[EL.abuela ?? EN.cristianaEN, {}], [EL.senoraMantilla ?? EN.cristianaEN, {}], [EN.alumnoEN, { pal: SHAMMA2 }]];
  for (let k = 0; k < 3; k++) { const x0 = PX[k], on = tramo(t, luzA[k], luzA[k] + 0.25);
    R.recorte([x0, PY0, x0 + PW - 1, PY1 - 1]);
    interior(k, x0, t);
    if (k === 1) for (let q = 0; q < 8; q++) { const fx = x0 + 9 + (q % 4) * 6, fy = 109 + Math.floor(q / 4) * 8 + (Math.sin(t * 12 + q) > 0 ? 0 : 1); R.pset(fx, fy, H('#ffc040')); R.pset(fx, fy - 1, H('#fff4c0')); }
    // el lector levanta su Biblia en «each community kept»; la etíope, la más gruesa
    const alza = tramo(t, numA[k] - 0.1, numA[k] + 0.25), gx = x0 + 34, a = R.actor(LECT[k][0], gx, 140, t, { dir: 1, sostiene: [gx + 18, ri(126 - alza * 10)], sonrisa: alza > 0, habla: on > 0 && alza <= 0 && parp(t + k, 6), ...LECT[k][1] });
    const [mx, my] = a.mano, gros = [4, 5, 8][k], col = [H('#1c1c24'), H('#7a1e1e'), H('#5a3018')][k];
    R.rect(mx - 6, my - 8, mx + 6, my - 8 + gros + 6, K); R.rect(mx - 5, my - 7, mx + 5, my - 8 + gros + 5, col); R.rect(mx - 5, my - 8 + gros + 3, mx + 5, my - 8 + gros + 4, H('#ece0c0')); R.rect(mx - 1, my - 6, mx + 1, my - 2, k === 2 ? H('#e8b830') : H('#c8a040'));
    if (on < 1) { const B = R.buf; for (let y = PY0; y < PY1; y++) for (let x = x0; x < x0 + PW; x++) { const i = y * 320 + x; B[i] = mez(B[i], H('#0a0c18'), 0.78 * (1 - on)); } }
    else luz(gx + 18, 100, 50, H('#ffe0a0'), 0.18);
    R.recorte(null);
    // el marco de la ventana y su alféizar
    R.rect(x0 - 3, PY0 - 3, x0 + PW + 2, PY0 - 1, H('#4a4c66')); R.rect(x0 - 3, PY1, x0 + PW + 2, PY1 + 3, H('#5a5c76')); R.rect(x0 - 3, PY0, x0 - 1, PY1, H('#4a4c66')); R.rect(x0 + PW, PY0, x0 + PW + 2, PY1, H('#3a3c56'));
    if (on > 0) for (let y = PY1 + 4; y < 180; y++) for (let x = x0 + 4 - (y - PY1); x < x0 + PW - 4 + (y - PY1); x++) if (x >= 0 && x < 320 && 0.18 * on * (1 - (y - PY1) / 30) > di(x, y) * 0.5) R.pset(x, y, mez(R.pget(x, y), H('#ffd890'), 0.3));
    if (t > numA[k]) { cifra(NUM[k], gx + 18, 76, t, numA[k], { tam: 16 }); orbita(gx + 18, ri(118 - alza * 10), 14, 12, t, numA[k]); }
  }
  // un gato que cruza la calle por delante
  { const u = (t * 0.06) % 1, x = ri(lerp(-20, 340, u)); T.gato(R, x, 174, t, { dir: 1 }); }
};

// ══ C3 · la cima de la amba al atardecer (fondo local, vuelta al principio): el códice abierto en su atril; el monje lee
// y la gente sigue viniendo a escucharlo («it stayed where people kept reading it») ══
const ATARD = RAM('#241a44', '#4a2a5a', '#8a3e5e', '#c8584e', '#ee8a48', '#fcbc60', '#ffe090');
const fondoC3 = () => capa('c3', () => {
  cieloT(0, 128, ATARD, [40, 100, 110, 1.4]);
  R.disco(40, 102, 11, H('#ffe8a0')); R.disco(40, 102, 8, H('#fff8d8'));
  // ambas lejanas en violeta y el mar de nubes rosado
  amba(-30, 30, 94, 118, RAM('#3a2a4a', '#4a3456', '#5a3e62', '#6c4a6e', '#80587a'), 91); amba(56, 90, 102, 118, RAM('#3a2a4a', '#4a3456', '#5a3e62', '#6c4a6e', '#80587a'), 92);
  for (let y = 112; y < 180; y++) for (let x = 0; x < 80; x++) { if (y < 114 + Math.sin(x * 0.09) * 3) continue; R.pset(x, y, rampa(RAM('#6a4a7a', '#9a6a8a', '#c8889a', '#eab0a8', '#ffd8b8'), 3.2 - (y - 112) * 0.035 + Math.sin(x * 0.07 + y * 0.35) * 0.45 + (hh(x >> 2, y >> 1, 93) - 0.5) * 0.5 + Math.max(0, 1 - Math.hypot(x - 40, y - 112) / 70) * 1.2, x, y)); }
  // la cima: la pared de la amba que cae a la izquierda y la explanada de hierba dorada
  for (let y = 118; y < 180; y++) { const borde = ri(52 - (y - 118) * 0.45 + Math.sin(y * 0.3) * 1.5); for (let x = borde; x < 320; x++) {
    if (y < 124 && x < 56 + (124 - y)) { R.pset(x, y, rampa(RAM('#5a2a2a', '#8a4a3a', '#c06a48', '#e09058'), 2.4 + (hh(x, y, 94) - 0.5), x, y)); continue; }
    const v = 2.4 + (hh(x >> 1, y, 95) - 0.5) * 1.1 + Math.sin(x * 0.11 + y * 0.4) * 0.3 - (y - 118) * 0.012 - (x - borde < 3 ? 1 : 0); R.pset(x, y, rampa(RAM('#4a3a1a', '#7a5a24', '#a87a30', '#d09a40', '#f0c060'), v, x, y)); } }
  for (let k = 0; k < 40; k++) { const x = ri(60 + hh(k, 1, 96) * 255), y = ri(124 + hh(k, 2, 96) * 54); R.pset(x, y, H('#f8d070')); R.pset(x, y + 1, H('#6a4a1a')); R.pset(x + 1, y, H('#3a2a14')); }
  // la iglesia redonda a contraluz con su cruz; el marco de la campana de piedra
  for (let y = 82; y <= 120; y++) for (let x = 228; x <= 276; x++) { let c = y < 88 ? H('#e8b858') : y < 92 ? H('#3a5a3a') : y < 112 ? H('#d8b890') : H('#a83a2a'); const u = (x - 228) / 48; if (u > 0.55) c = mez(c, H('#2a1a2a'), 0.45); else c = mez(c, H('#ffb070'), 0.25 * (1 - u)); if ((x - 228) % 8 === 0) c = mez(c, K, 0.5); R.pset(x, y, c); }
  for (let y = 100; y <= 120; y++) { R.pset(250, y, K); R.pset(251, y, H('#6a2a1a')); R.pset(252, y, H('#6a2a1a')); R.pset(253, y, K); }
  for (let j = 0; j < 36; j++) { const w = ri(30 * (1 - j / 36)) + 1; for (let i = -w; i <= w; i++) R.pset(252 + i, 82 - j, j === 0 ? H('#3a2a1a') : rampa(RAM('#3a2414', '#6a4824', '#a07034', '#d8a050', '#f8c870'), 2.4 + (i < -w / 3 ? 1.2 : i > w / 3 ? -1 : 0) + ((i + j) % 4 === 0 ? -0.5 : 0), 252 + i, 82 - j)); }
  for (let y = 34; y <= 46; y++) { R.pset(252, y, H('#ffd060')); R.pset(253, y, H('#a87a20')); } for (let x = 248; x <= 257; x++) R.pset(x, 38, H('#ffd060')); R.disco(252, 34, 1, H('#fff0a0'));
  for (const x of [284, 298]) { R.rect(x, 96, x + 1, 120, H('#3a2414')); } R.rect(282, 94, 301, 96, H('#5a3a1e'));
  // el gran árbol (wanza) a contraluz detrás del atril
  for (let y = 70; y < 122; y++) { const w = ri(3 + Math.max(0, y - 112) * 0.6); for (let i = -w; i <= w; i++) R.pset(186 + i, y, i < 0 ? H('#5a3424') : H('#2a1a14')); }
  for (let k = 0; k < 30; k++) { const cx = ri(146 + hh(k, 1, 97) * 80), cy = ri(56 + hh(k, 2, 97) * 22), r = 5 + ri(hh(k, 3, 97) * 5); R.disco(cx, cy + 1, r, H('#1e2a16')); }
  for (let k = 0; k < 30; k++) { const cx = ri(146 + hh(k, 1, 97) * 80), cy = ri(56 + hh(k, 2, 97) * 22), r = 5 + ri(hh(k, 3, 97) * 5); R.disco(cx, cy, r - 1, H('#2e4020')); R.disco(cx - 1, cy - 2, Math.max(1, r - 3), H('#4a5a26')); R.disco(cx - 2, cy - 3, Math.max(1, r - 5), H('#a87a34')); }
  for (let y = 50; y < 90; y++) for (let x = 140; x < 232; x++) if (hh(x, y, 98) > 0.82) { const p = R.pget(x, y); if (p === H('#2e4020') || p === H('#4a5a26')) R.pset(x, y, H('#6a7a34')); }
  // el atril de madera y la estera
  for (let y = 152; y < 168; y++) for (let x = 58 - (y - 152); x < 214 + (y - 152); x++) R.pset(x, y, y === 152 ? H('#6a4a22') : ((x >> 1) + (y >> 1)) % 2 ? H('#d0a860') : H('#a8803c'));
  R.rect(156, 128, 164, 152, K); R.rect(157, 128, 163, 152, H('#6a3a1e')); R.rect(157, 128, 158, 152, H('#a8683a')); R.rect(146, 148, 174, 152, K); R.rect(147, 149, 173, 151, H('#7a4a24'));
  R.poligono([[122, 128], [198, 128], [194, 133], [126, 133]], K); R.poligono([[124, 129], [196, 129], [192, 132], [128, 132]], H('#8a5a30'));
});
const c3 = (t) => {
  fondoC3();
  nubes(t, [0, 16, 142, 92], RAM('#ffd8a0', '#e08a7a', '#7a3e60'), [[0, 50, 46, 2.2], [150, 34, 36, 3.5], [240, 70, 40, 1.6]]);
  for (let k = 0; k < 4; k++) pajaro(100 + Math.cos(t * 0.5 + k * 1.6) * (30 + k * 6), 64 + Math.sin(t * 0.5 + k * 1.6) * 8, t, H('#2a1a2a'), k);
  // la campana de piedra que se mece y suena en «Because there isn't…» del plano anterior: aquí en «no one removed»
  const bt = Math.sin((t - @C(11.9)) * 7) * Math.max(0, 1 - (t - @C(11.9)) / 2) * (t > @C(11.9) ? 1 : 0); R.linea(291, 96, ri(291 + bt * 4), 104, H('#3a2414')); R.disco(ri(291 + bt * 5), 108, 4, K); R.disco(ri(291 + bt * 5), 108, 3, H('#8a7a6a'));
  // el códice abierto en el atril; en «It stayed» brilla
  const br = 0.25 + 0.55 * tramo(t, @C(14.7), @C(15.4));
  T.d_codice(R, 160, 128, { abierto: 1, escala: 2, t, brillo: br, sombra: false });
  // el monje lee en voz alta y pasa la hoja
  R.actor(EN.monjeEN, 198, 150, t, { dir: -1, habla: parp(t, 7), dedo: t > @C(13.6) && t < @C(14.6), sonrisa: t > @C(15.0) });
  // los que escuchan, sentados en la estera; en «kept reading it» llegan dos más
  for (const [x, def, o] of [[110, EN.alumnoEN, { pal: SHAMMA2 }], [88, EN.cortesanoEN, {}], [66, EN.aldeanaEN, { pal: { ...PIEL, C: H('#f2ece0'), c: H('#cfc6b2') } }]]) sentado(def, x, 152, t, { dir: 1, ropa: H('#ece6d6'), sonrisa: t > @C(15.0), ...o });
  const ll = tramo(t, @C(14.6), @C(16.6));
  const ETP = { ...PIEL, C: H('#f2ece0'), c: H('#cfc6b2') };
  R.actor(EN.ninoEN, ri(lerp(330, 224, ll)), 172, t, { dir: -1, anda: ll > 0 && ll < 1, sonrisa: ll >= 1, pal: ETP });
  const mu = R.actor(EN.aldeanaEN, ri(lerp(354, 248, ll)), 176, t, { dir: -1, anda: ll > 0 && ll < 1, sostiene: true, pal: ETP }); R.disco(mu.mano[0] - 1, mu.mano[1] - 2, 3, H('#a85a30')); R.pset(mu.mano[0] - 2, mu.mano[1] - 4, H('#c8784a'));
};

// ══ C4 · la Tierra de noche desde lo alto (fondo local): mil años; las luces del libro se apagan en Europa y el
// Mediterráneo una a una, y las de Etiopía siguen encendidas y crecen; Atom luciérnaga da la vuelta a Etiopía ══
const LX4 = (lon) => (lon + 12) / 64 * 320, LY4 = (lat) => 26 + (50 - lat) / 48 * 154, LIMBO = (x) => 22 + ((x - 160) / 160) ** 2 * 12;
const LUCES_ET = [[38.7, 14.1], [39.3, 14.4], [37.5, 12.6], [39.0, 12.0], [37.3, 11.8], [38.8, 9.7], [38.7, 9.0], [39.2, 15.6], [39.5, 13.6], [37.7, 10.4], [39.6, 11.3], [38.2, 13.2]];
const LUCES_EU = [[12.5, 41.9], [29.0, 41.0], [29.9, 31.2], [10.3, 36.8], [7.7, 36.9], [35.2, 31.8], [36.2, 36.2], [9.2, 45.5], [4.8, 45.8], [-4.0, 39.9], [23.7, 38.0], [34.8, 38.6], [38.8, 37.2], [13.8, 41.5], [0.7, 47.4], [31.2, 30.0], [-6.0, 37.4], [16.3, 41.1], [44.4, 33.3], [14.5, 35.9]];
const fondoC4 = () => capa('c4', () => {
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const lim = LIMBO(x);
    if (y < lim) { R.pset(x, y, rampa(RAM('#020308', '#060a18', '#0c1430', '#1a2a5a', '#3a5aa0'), (y > lim - 4 ? 2 + (y - lim + 4) * 0.5 : 0.6 + (hh(x, y, 101) > 0.985 ? 2 : 0)), x, y)); continue; }
    const lon = -12 + x / 320 * 64, lat = 50 - (y - 26) / 154 * 48, mar = esMar(lon, lat);
    let c = mar ? rampa(RAM('#04081a', '#081028', '#0c1838', '#122048'), 1.4 + Math.sin(x * 0.3 + y * 0.9) * 0.3 + (hh(x >> 2, y >> 2, 102) - 0.5) * 0.4, x, y) : rampa(RAM('#0e1414', '#16201c', '#1e2c24', '#28382c', '#34442e'), 1.8 + (hh(x >> 2, y >> 2, 103) - 0.5) * 1.1 + (hh(x, y, 104) - 0.5) * 0.4, x, y);
    if (!mar && lat < 33 && lat > 13 && !(lon > 33 && lat < 18)) c = rampa(RAM('#16140e', '#221e14', '#2e281a', '#3a3220', '#463c26'), 2 + Math.sin(x * 0.35 + y * 0.8 + Math.sin(y * 0.2) * 2) * 0.7 + (hh(x >> 1, y >> 1, 106) - 0.5) * 0.6, x, y);
    if (!mar) { const lon2 = -12 + (x + 1) / 320 * 64, lat2 = 50 - (y + 1 - 26) / 154 * 48; if (esMar(lon2, lat) || esMar(lon, lat2) || esMar(-12 + (x - 1) / 320 * 64, lat) || esMar(lon, 50 - (y - 1 - 26) / 154 * 48)) c = H('#3a6a8a'); }
    if (y < lim + 2) c = mez(c, H('#3a6ac8'), 0.55);
    R.pset(x, y, c); }
  // las sierras en relieve: el Atlas, los Alpes, los Balcanes, el Tauro, los Zagros y el Cáucaso
  for (const [a0, b0, a1, b1, n, sem] of [[-8, 30.5, 9, 35.5, 40, 1], [5.5, 45.3, 16, 47.5, 34, 2], [19, 41, 26, 44, 22, 3], [29, 36.8, 41, 38.6, 30, 4], [44, 30, 52, 36.5, 30, 5], [38, 42, 48, 44, 24, 6], [-6, 40, 2, 42.6, 18, 7]])
    for (let q = 0; q < n; q++) { const lon = lerp(a0, a1, hh(q, 1, sem * 13)), lat = lerp(b0, b1, hh(q, 2, sem * 13)); if (esMar(lon, lat)) continue; const x = ri(LX4(lon)), y = ri(LY4(lat)); R.pset(x, y, H('#3e4a3e')); R.pset(x - 1, y + 1, H('#30382e')); R.pset(x + 1, y + 1, H('#0a0e0c')); }
  // las montañas de Etiopía en relieve (un poco más claras) y el Nilo
  for (let k = 0; k < 120; k++) { const lon = 35 + hh(k, 1, 105) * 7, lat = 7 + hh(k, 2, 105) * 9; if (esMar(lon, lat)) continue; const x = ri(LX4(lon)), y = ri(LY4(lat)); R.pset(x, y, H('#3e4e3a')); R.pset(x + 1, y + 1, H('#0a100c')); }
  const rio = (P) => { for (let i = 0; i < P.length - 1; i++) R.linea(ri(LX4(P[i][0])), ri(LY4(P[i][1])), ri(LX4(P[i + 1][0])), ri(LY4(P[i + 1][1])), H('#2a4a6a')); };
  rio([[31.2, 30.6], [31, 28], [32.8, 25], [32.4, 22], [30.6, 19.4], [31.9, 18.5], [33.4, 16.6], [32.5, 15.6], [33.6, 13.6], [35.2, 11.8], [37.3, 11.6]]);
});
const luzPunto = (x, y, a, t, k, oro = true) => { if (a <= 0.02) return; const c = oro ? H('#ffd060') : H('#ffe8a0'), f = 0.8 + 0.2 * Math.sin(t * 5 + k * 1.7);
  luz(x, y, 6 + a * 5, oro ? H('#ffb040') : H('#ffd890'), a * 0.7 * f); R.pset(x, y, a > 0.5 ? H('#fffbe8') : c); if (a > 0.6) { R.pset(x - 1, y, c); R.pset(x + 1, y, c); R.pset(x, y - 1, c); R.pset(x, y + 1, c); } };
const c4 = (t) => {
  fondoC4();
  titilan(t, 30, 26, 106, H('#e8ecff'), 0, 270);
  // las nubes de la noche que cruzan despacio (sombras)
  for (let k = 0; k < 3; k++) { const x0 = ri(((t * 4 + k * 120) % 420) - 60), y0 = 70 + k * 30; for (let j = 0; j < 8; j++) for (let i = 0; i < 40; i++) if (hh(i >> 1, j, 107 + k) > 0.45 && ((i - 20) / 20) ** 2 + ((j - 4) / 4) ** 2 < 1) { const x = x0 + i, y = y0 + j; if (x >= 0 && x < 320) R.pset(x, y, mez(R.pget(x, y), H('#8a96b0'), 0.25)); } }
  // Europa y el Mediterráneo: las copias se apagan una a una a lo largo de los mil años
  LUCES_EU.forEach(([lon, lat], k) => { const fin = lerp(@C(18.0), @C(22.4), hh(k, 9, 108)), a = 1 - tramo(t, fin - 0.35, fin); luzPunto(ri(LX4(lon)), ri(LY4(lat)), a, t, k, false); if (a < 1 && a > 0) { R.pset(ri(LX4(lon)), ri(LY4(lat)) - 2, H('#8a8a9a')); } });
  // Etiopía: las luces de los monasterios siguen y crecen en «held on to it»
  const crece = tramo(t, @C(18.3), @C(19.3));
  LUCES_ET.forEach(([lon, lat], k) => luzPunto(ri(LX4(lon)), ri(LY4(lat)), 0.6 + 0.4 * crece, t, k, true));
  if (crece > 0) luz(LX4(38.5), LY4(12), 30, H('#ffb040'), 0.25 * crece);
  // en «a thousand years», el «1000» y la órbita alrededor de Etiopía; Atom luciérnaga vigila
  orbita(ri(LX4(38.5)), ri(LY4(12)), 30, 18, t, @C(19.8));
  cifra('1000', ri(LX4(38.5)), ri(LY4(12)) - 26, t, @C(19.8), { tam: 16 });
  const va = tramo(t, @C(17.3), @C(19.6)), ang = t * 1.6;
  const ax = t < @C(19.6) ? lerp(120, LX4(38.5) + 34, ease(va)) : LX4(38.5) + Math.cos(ang) * 34, ay = t < @C(19.6) ? lerp(60, LY4(12), ease(va)) : LY4(12) + Math.sin(ang) * 14;
  AT.luciernaga(R, ri(ax), ri(ay), t, { dir: Math.cos(ang) > 0 ? -1 : 1, cara: t > @C(21.2) ? 'triste' : 'sonrisa', brillo: 0.9 });
};

// ══ C5 · la sala de Gondar (gondar·corte·sala, 2.º uso): el cortesano trae una COPIA nueva; Bruce se la lleva y el
// original se queda en su atril («what saves a story isn't that it's secret») ══
const c5 = (t) => {
  T.gondar(R, t, { encuadre: 'corte', camara: 'sala', brilla: 0.3 + 0.2 * Math.sin(t * 2) });
  const ent = tramo(t, @C(23.39), @C(24.6)), da = t > @C(24.8), sale = tramo(t, @C(25.5), @C(27.1));
  const cx = ri(lerp(330, 218, ent));
  const co = R.actor(EN.cortesanoEN, cx, 150, t, { dir: -1, anda: ent > 0 && ent < 1, sostiene: !da ? (ent >= 1 ? [212, 134] : true) : false, habla: ent >= 1 && !da && parp(t, 8), sonrisa: da });
  if (!da) libro(co.mano[0] - 1, co.mano[1], false, H('#5a3018'));
  const bx = ri(lerp(196, -24, sale)), giro = t > @C(24.3) && sale <= 0 ? 1 : -1;
  const b = R.actor(EN.bruceEN, bx, 150, t, { dir: giro, anda: sale > 0 && sale < 1, sostiene: da ? true : false, sorpresa: t > @C(24.3) && t < @C(24.9), sonrisa: da, habla: t < @C(24.2) && parp(t, 6) });
  if (da) libro(b.mano[0] + (giro > 0 ? 1 : -1), b.mano[1], false, H('#5a3018'));
  T.gondarDelante(R, t, { encuadre: 'corte', camara: 'sala' });
};

// ══ C6 · la aldea dormida de noche (fondo local): una sola ventana encendida, donde el copista copia letra a letra;
// la luna corre (pasan los años) y en «even when nobody else wants it» las otras luces se apagan ══
const fondoC6 = () => capa('c6', () => {
  cieloT(0, 120, RAM('#060a1c', '#0c1430', '#141e44', '#1e2c58', '#2a3c6c'), [160, 120, 120, 0.8]);
  estrellasF(100, 130, 111, [H('#6a74a8'), H('#c8d0f0')]);
  // los montes de silueta y las colinas
  for (let x = 0; x < 320; x++) { const yt = ri(84 + Math.sin(x * 0.02) * 10 + Math.sin(x * 0.07 + 2) * 4); for (let y = yt; y < 130; y++) R.pset(x, y, rampa(RAM('#0a0e1c', '#121a2c', '#1a2438'), 1.4 + (hh(x >> 2, y >> 2, 112) - 0.5) * 0.4 + (y === yt ? 0.8 : 0), x, y)); }
  for (let y = 118; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(RAM('#0e1410', '#161e18', '#1e2a20', '#26342a'), 1.6 + (hh(x >> 1, y, 113) - 0.5) * 0.9 + (y - 118) * 0.015, x, y));
  // la senda clara de la aldea
  for (let y = 140; y < 180; y++) { const c = 110 + (y - 140) * 1.6, w = 6 + (y - 140) * 0.5; for (let x = ri(c - w); x <= ri(c + w); x++) R.pset(x, y, rampa(RAM('#2a2a2e', '#3a3a3e', '#4a4a4e'), 1.4 + (hh(x, y, 114) - 0.5), x, y)); }
  // la casa de piedra del monasterio con su techo de paja; la ventana la pinta el plano
  for (let y = 72; y < 152; y++) for (let x = 150; x < 252; x++) { const f = Math.floor((y - 72) / 6), xx = (x - 150 + (f & 1) * 5) % 10; R.pset(x, y, (y - 72) % 6 === 0 || xx === 0 ? H('#141824') : rampa(RAM('#1e2232', '#2a2e42', '#363a52', '#424862'), 1.6 + hh(f, xx, 115) * 0.9 - (x > 236 ? 0.6 : 0), x, y)); }
  for (let j = 0; j < 14; j++) for (let x = 144 + j; x < 258 - j; x++) R.pset(x, 72 - j, rampa(RAM('#1a140e', '#2a2016', '#3a2e1e', '#4a3a26'), 1.8 + ((x + j * 2) % 4 === 0 ? -0.7 : 0) + (j === 0 ? -1 : 0), x, 72 - j));
  R.rect(232, 112, 246, 152, K); R.rect(233, 113, 245, 152, H('#1a120c')); R.pset(243, 132, H('#6a5a3a'));
  // los tukuls y la casa del vecino (las ventanas las pinta el plano)
  tukul(36, 140, 30, 116); tukul(86, 138, 24, 117); tukul(292, 142, 30, 118);
  // la cerca de ramas, matas y piedras de delante
  for (let x = 0; x < 100; x += 7) { R.linea(x, 160, x + 1, 148, H('#2a2418')); } for (let x = 0; x < 100; x++) { R.pset(x, 151 + ((x >> 3) & 1), H('#3a3022')); R.pset(x, 156, H('#2a2418')); }
  for (let k = 0; k < 26; k++) { const x = ri(hh(k, 1, 122) * 319), y = ri(156 + hh(k, 2, 122) * 22); if (Math.abs(x - (110 + (y - 140) * 1.6)) < 14) continue; if (hh(k, 3, 122) > 0.5) { R.disco(x, y, 2, H('#2a2e34')); R.pset(x - 1, y - 1, H('#4a5058')); } else for (let i = -3; i <= 3; i++) { R.pset(x + i, y, H('#1a2a1c')); R.pset(x + i, y - 1 - (i & 1), H('#2a3e2a')); } }
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) if ((x < 140 || x > 260) && y > 96 && y < 146) { const p = R.pget(x, y); R.pset(x, y, mez(p, H('#0a0e1c'), 0.55)); }
});
const c6 = (t) => {
  fondoC6();
  titilan(t, 100, 40, 119, H('#ffffff'), 0, 270);
  // la luna corre de izquierda a derecha (pasan los años)
  const u = tramo(t, @C(27.11), @C(33.11)), mx = ri(lerp(30, 250, u)), my = ri(60 - Math.sin(u * Math.PI) * 26);
  luz(mx, my, 20, H('#c8d4f0'), 0.35); R.disco(mx, my, 7, H('#e8ecf4')); R.disco(mx + 2, my - 1, 2, H('#c8ccd8')); R.disco(mx - 3, my + 2, 1, H('#c8ccd8'));
  for (let k = 0; k < 2; k++) { const x0 = ri(((t * 10 + k * 160) % 420) - 80), y0 = 40 + k * 24; for (let i = 0; i < 50; i++) if (hh(i >> 1, k, 119) > 0.3) { R.pset(x0 + i, y0 + ri(Math.sin(i * 0.2) * 1.5), H('#2a3456')); R.pset(x0 + i, y0 + 1, H('#1e2846')); } }
  // las otras luces de la aldea: se apagan en «nobody else wants it»
  const apaga = [@C(31.1), @C(31.6), @C(32.1)];
  [[34, 134, 0], [84, 133, 1], [290, 136, 2]].forEach(([x, y, k]) => { if (t < apaga[k]) { luz(x + 1, y - 2, 12, H('#ffb050'), 0.4); R.rect(x - 1, y - 5, x + 2, y + 4, H('#ffc060')); } else R.rect(x - 1, y - 5, x + 2, y + 4, H('#120c08')); });
  // la ventana del copista: dentro, la pared cálida, la vela que mengua, el atril y el montón de cuadernillos que crece
  const W0 = 172, W1 = 226, Y0 = 84, Y1 = 128;
  R.recorte([W0, Y0, W1, Y1]);
  for (let y = Y0; y <= Y1; y++) for (let x = W0; x <= W1; x++) R.pset(x, y, rampa(RAM('#4a2a14', '#7a4a22', '#a86a30', '#d09040'), 2.6 - Math.hypot(x - 214, y - 100) / 26 + (hh(x >> 2, y >> 2, 120) - 0.5) * 0.4, x, y));
  const vel = ri(lerp(14, 4, u)); R.rect(212, 116 - vel, 216, 116, H('#ece4cc')); R.rect(210, 116, 218, 118, H('#8a6a30'));
  const fl = Math.sin(t * 13) > 0 ? 1 : 0; R.pset(214, 115 - vel, H('#fff4c0')); R.pset(214, 114 - vel - fl, H('#ffc040')); R.pset(214, 113 - vel - fl, H('#e87020'));
  const nq = ri(lerp(2, 9, u)); for (let k = 0; k < nq; k++) { R.rect(176, 124 - k * 2, 190, 125 - k * 2, k % 2 ? H('#e8d8b0') : H('#c8b890')); }
  const esc = R.actor(EN.escribaEtEN, 190, 140, t, { dir: 1, sostiene: [ri(204 + Math.sin(t * 9) * 2), 116 + (Math.sin(t * 4) > 0 ? 1 : 0)], habla: false });
  R.poligono([[198, 118], [210, 114], [210, 120], [198, 122]], H('#f2e6c4')); for (let k = 0; k < 3; k++) R.linea(200, 119 - k, 208, 116 - k, H('#3a2a20'));
  R.recorte(null);
  luz(199, 106, 40, H('#ffb050'), 0.22);
  // el marco de la ventana, su cruz de madera y el alféizar
  R.rect(W0 - 2, Y0 - 2, W1 + 2, Y0 - 1, H('#3a2a1a')); R.rect(W0 - 2, Y1 + 1, W1 + 2, Y1 + 3, H('#5a4026')); R.rect(W0 - 2, Y0, W0 - 1, Y1, H('#3a2a1a')); R.rect(W1 + 1, Y0, W1 + 2, Y1, H('#3a2a1a'));
  for (let y = Y1 + 4; y < 160; y++) for (let x = W0 - (y - Y1) * 0.6; x < W1 + (y - Y1) * 0.6; x++) if (0.2 * (1 - (y - Y1) / 32) > di(ri(x), y) * 0.4) R.pset(ri(x), y, mez(R.pget(ri(x), y), H('#ffb050'), 0.25));
  // la lechuza del tejado gira la cabeza; el perro duerme en la senda; luciérnagas
  { const g = Math.sin(t * 0.9) > 0.3 ? 1 : 0; R.disco(166, 56, 4, H('#6a5a46')); R.disco(166, 50, 3, H('#7a6a54')); R.pset(165 + g, 50, H('#ffd040')); R.pset(167 + g, 50, H('#ffd040')); R.pset(166 + g, 52, H('#c89a3a')); }
  { const r = Math.sin(t * 2.2) > 0.6 ? 1 : 0; R.rect(128, 168 - r, 146, 172, H('#3a3026')); R.rect(128, 168 - r, 146, 169 - r, H('#5a4a3a')); R.disco(146, 168, 3, H('#4a3e30')); R.pset(148, 167, K); }
  for (let k = 0; k < 6; k++) { const x = ri(30 + hh(k, 1, 121) * 260 + Math.sin(t * 0.7 + k) * 10), y = ri(140 + hh(k, 2, 121) * 30 + Math.cos(t * 0.9 + k) * 5); if (Math.sin(t * 3 + k * 2) > 0) { R.pset(x, y, H('#d8f080')); R.pset(x + 1, y, H('#8aa040')); } }
  // las letras que se copian: un trazo nuevo sube de la ventana en cada «letter»
  if (t > @C(29.9) && t < @C(31.2)) for (let k = 0; k < 3; k++) { const a = @C(29.95) + k * 0.2, v = tramo(t, a, a + 0.8); if (v > 0 && v < 1) { const x = 190 + k * 10, y = ri(80 - v * 26); R.rect(x, y, x + 3, y + 1, H('#ffe890')); R.pset(x + 1, y + 2, H('#ffe890')); } }
};

// ══ C7 · el estudio de Atom, la mesa (estudio·mesa, 2.º uso): Atom deja el códice junto al cálamo y lo abre; en
// «ancient history» la columna, en «prophecy» el ojo ══
const calamo = (x, y) => { // el tintero de cuerno con su cálamo, sobre la mesa (y: la base)
  R.poligono([[x - 5, y], [x + 5, y], [x + 3, y - 14], [x - 3, y - 14]], K); R.poligono([[x - 4, y - 1], [x + 4, y - 1], [x + 2, y - 13], [x - 2, y - 13]], H('#3a2a1a')); R.rect(x - 3, y - 13, x + 2, y - 12, H('#6a5a3a'));
  R.linea(x - 1, y - 12, x - 12, y - 46, K); R.linea(x, y - 12, x - 11, y - 46, H('#d8c088')); R.linea(x + 1, y - 12, x - 10, y - 46, H('#a88a50')); R.pset(x - 12, y - 47, H('#2a1a10')); };
const c7 = (t) => {
  T.estudio(R, t, { encuadre: 'estudio', camara: 'mesa' });
  calamo(206, 146);
  const deja = t > @C(34.0), abre = ease(tramo(t, @C(34.4), @C(35.2))), va = tramo(t, @C(33.11), @C(33.9));
  const ax = ri(lerp(104, 130, va));
  const a = AT.atom(R, ax, 150, t, { s: 2, dir: 1, pose: va > 0 && va < 1 ? 'camina' : !deja ? 'sostiene' : t < @C(35.6) ? 'brazos' : t < @C(36.7) ? 'quieto' : 'senala', cara: t > @C(38.2) ? 'sorpresa' : t > @C(36.7) ? 'sonrisa' : 'normal' });
  if (!deja && a && a.mano) T.d_codice(R, ri(a.mano[0]), ri(a.mano[1] + 10), { escala: 1, t, sombra: false });
  if (deja) T.d_codice(R, 172, 146, { escala: 2, t, abierto: abre, sombra: true, brillo: 0.2 * abre });
  if (t > @C(34.0) && t < @C(34.3)) polvo(172, 146, tramo(t, @C(34.0), @C(34.3)), 10);
  // los dos símbolos sobre el códice
  icono('columna', 140, 52, t, @C(36.75), H('#f0e8d0'), 3); orbita(150, 62, 20, 16, t, @C(36.75));
  icono('ojo', 186, 52, t, @C(38.2), H('#a8d0ff'), 3); orbita(196, 62, 20, 16, t, @C(38.2));
};

// ══ C8 · el alféizar del estudio al atardecer (fondo local): Atom con el códice abierto y el cálamo; en «literature»
// la pluma se une a la columna y el ojo; en «Tell me in the comments» mira a cámara y señala el bocadillo ══
const fondoC8 = () => capa('c8', () => {
  // la pared de ladrillo del estudio
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const f = Math.floor(y / 6), xx = (x + (f & 1) * 8) % 16; R.pset(x, y, y % 6 === 0 || xx === 0 ? H('#4a2a22') : rampa(RAM('#5a2e24', '#7a3e2e', '#94503a', '#ac6448'), 1.8 + hh(f, (x + (f & 1) * 8) >> 4, 131) * 0.9 + (hh(x, y, 132) - 0.5) * 0.4, x, y)); }
  // la ventana grande: el cielo del atardecer y los tejados del pueblo (lo vivo lo pinta el plano)
  cieloTVentana();
  // el marco de madera, el travesaño y el alféizar ancho
  R.rect(30, 22, 252, 25, H('#3a2414')); R.rect(30, 120, 252, 122, H('#3a2414')); R.rect(30, 22, 33, 122, H('#3a2414')); R.rect(249, 22, 252, 122, H('#3a2414')); R.rect(140, 22, 142, 122, H('#3a2414')); R.rect(30, 70, 252, 72, H('#3a2414'));
  for (let x = 30; x < 253; x++) { R.pset(x, 23, H('#6a4428')); R.pset(x, 71, H('#6a4428')); }
  for (let y = 122; y < 136; y++) for (let x = 20; x < 262; x++) R.pset(x, y, y === 122 ? H('#d8a868') : y === 135 ? K : rampa(NOGAL, 3.6 - (y - 122) * 0.18 + Math.sin(x * 0.06 + y * 0.8) * 0.35, x, y));
  // bajo el alféizar: el radiador y la pared
  R.rect(64, 140, 220, 172, K); for (let x = 65; x < 220; x++) for (let y = 141; y < 172; y++) R.pset(x, y, (x - 65) % 8 === 0 ? H('#5a5e66') : (x - 65) % 8 === 1 ? H('#d0d4d8') : H('#a0a4aa'));
  // la cortina de la derecha (lejos de la esquina de Atom) y un cuadro pequeño
  for (let y = 46; y < 150; y++) for (let x = 254; x < 276; x++) R.pset(x, y, rampa(RAM('#4a0e12', '#7a1a1e', '#a42a2a', '#c84a3e'), 2 + Math.sin((x - 254) * 0.7) * 1.2 - (y - 46) * 0.006, x, y));
  R.rect(284, 70, 312, 96, K); R.rect(286, 72, 310, 94, H('#c8a040')); R.rect(288, 74, 308, 92, H('#2a4a6a')); R.disco(298, 86, 5, H('#e8c858'));
});
const NOCHE = RAM('#060a1c', '#0c1430', '#162048', '#24305e', '#34447a');
const cieloTVentana = () => { for (let y = 25; y < 120; y++) for (let x = 33; x < 249; x++) { let v = (y - 25) / 95 * 4 + (hh(x >> 3, y >> 2, 133) - 0.5) * 0.4; const d = Math.hypot(x - 206, y - 46); if (d < 40) v += (1 - d / 40) * 1.2; R.pset(x, y, rampa(NOCHE, v, x, y)); if (hh(x, y, 136) > 0.992 && y < 80) R.pset(x, y, H('#c8d0f0')); }
  R.disco(206, 46, 7, H('#e8ecf4')); R.disco(208, 45, 2, H('#c8ccd8')); R.disco(203, 48, 1, H('#c8ccd8'));
  for (let x = 33; x < 249; x++) { const yt = ri(92 + Math.sin(x * 0.13) * 3 + (hh(x >> 3, 0, 134) > 0.6 ? -8 : 0) + (x > 170 && x < 180 ? -18 : 0)); for (let y = yt; y < 120; y++) R.pset(x, y, rampa(RAM('#0a0c16', '#141828', '#1e2438'), 1.2 + (y === yt ? 1 : 0), x, y)); }
  R.poligono([[172, 74], [178, 74], [175, 62]], H('#141828')); };
const c8 = (t) => {
  fondoC8();
  // dentro del cristal: nubes que pasan, pájaros y las ventanas del pueblo que se encienden
  R.recorte([33, 25, 248, 119]);
  nubes(t, [33, 25, 248, 90], RAM('#5a6a9a', '#3a4878', '#222c52'), [[20, 40, 40, 3], [160, 62, 30, 4.5]]);
  titilan(t, 80, 14, 137, H('#ffffff'), 34, 248);
  for (let k = 0; k < 3; k++) { const bx = ri(100 + Math.cos(t * 0.9 + k * 2) * 50), by = ri(60 + Math.sin(t * 1.8 + k * 2) * 10); R.pset(bx, by, H('#0a0a12')); R.pset(bx - 1, by - (Math.sin(t * 20 + k) > 0 ? 1 : 0), H('#0a0a12')); R.pset(bx + 1, by - (Math.sin(t * 20 + k) > 0 ? 1 : 0), H('#0a0a12')); }
  for (let k = 0; k < 12; k++) { const x = ri(40 + hh(k, 1, 135) * 200), y = ri(100 + hh(k, 2, 135) * 16); if (t > @C(39.5) + k * 0.5) { R.pset(x, y, H('#ffd070')); R.pset(x + 1, y, H('#ffb050')); } }
  R.recorte(null);
  // el reflejo del cristal
  for (let k = 0; k < 14; k++) { R.pset(60 + k, 40 + k, H('#ffffff')); R.pset(176 + k, 30 + k, H('#ffe8d0')); }
  // en el alféizar: el códice abierto, el cálamo en su tintero, una vela
  T.d_codice(R, 104, 122, { abierto: 1, escala: 2, t, sombra: false, brillo: 0.15 });
  calamo(150, 122);
  R.rect(226, 106, 232, 122, H('#ece4cc')); R.rect(224, 120, 234, 122, H('#8a6a30')); llama(229, 105, t, 10);
  // los tres símbolos: la columna y el ojo vuelven y en «literature» se une la pluma
  const ss = [['columna', 52, @C(39.3), H('#f0e8d0')], ['ojo', 92, @C(39.45), H('#a8d0ff')], ['pluma', 156, @C(39.95), H('#ffe890')]];
  const sube = tramo(t, @C(42.0), @C(42.6));
  for (const [ic, x, a, c] of ss) icono(ic, x, ri(30 - sube * 4), t, a, c, 3);
  orbita(166, 40, 18, 14, t, @C(39.95));
  // Atom en el alféizar: se encoge de hombros en la pregunta; en «comments» mira a cámara y señala el bocadillo
  const senala = t > @C(42.3), ax = ri(lerp(176, 196, tramo(t, @C(41.2), @C(42.0))));
  const a = AT.atom(R, ax, 122, t, { s: 2, dir: 1, pose: t < @C(40.0) ? 'quieto' : t < @C(41.2) ? 'brazos' : t < @C(42.0) ? 'camina' : senala ? (t > @C(45.0) ? 'saluda' : 'senala') : 'quieto', cara: t > @C(45.4) ? 'guino' : t > @C(41.2) ? 'sonrisa' : 'normal' });
  // el bocadillo de los comentarios, abajo a la derecha, con los tres puntos que laten y burbujitas que suben
  if (senala) { const p = pop(t, @C(42.3), 0.3), bx = 232, by = ri(140 - p * 4);
    luz(bx + 18, by + 12, 36, H('#fff4d0'), 0.35); R.icono('bocadillo', bx, by, H('#ffffff'), K, 4);
    const n = Math.floor(t * 3) % 4; for (let k = 0; k < 3; k++) R.rect(bx + 8 + k * 8, by + 8, bx + 10 + k * 8, by + 10, k < n ? H('#c83a2a') : H('#3a3a4a'));
    for (let k = 0; k < 4; k++) { const v = ((t - @C(42.8)) * 0.5 + k / 4) % 1; if (t > @C(42.8)) { const x = ri(bx + 6 + k * 9 + Math.sin(t * 3 + k) * 2), y = ri(by - 2 - v * 22); R.disco(x, y, v < 0.5 ? 2 : 1, H('#ffffff')); } }
    orbita(bx + 18, by + 12, 26, 18, t, @C(42.3)); }
};

const AÑO_C = (t) => t < @C(11.66) ? 2026 : t < @C(17.08) ? 1650 : t < @C(23.39) ? Math.round(lerp(500, 1500, tramo(t, @C(17.3), @C(22.6)))) : t < @C(27.11) ? 1772 : t < @C(33.11) ? Math.round(lerp(1400, 1880, tramo(t, @C(27.3), @C(32.9)))) : 2026;
const efectosC = [[@C(0.8), 'cerrojo'], [@C(1.1), 'brillo'], [@C(4.2), 'papel'], [@C(5.7), 'pop'], [@C(7.3), 'interruptor'], [@C(10.0), 'pop'],
  [@C(11.9), 'campana'], [@C(14.8), 'brillo'], [@C(15.2), 'pasos'], [@C(18.4), 'brillo'], [@C(19.85), 'pop'], [@C(21.5), 'tapestop'],
  [@C(23.6), 'pasos'], [@C(24.8), 'papel'], [@C(25.6), 'pasos'], [@C(27.5), 'lapiz'], [@C(29.95), 'lapiz'], [@C(31.1), 'interruptor'],
  [@C(34.0), 'golpecito'], [@C(34.5), 'papel'], [@C(36.8), 'pop'], [@C(38.25), 'pop'], [@C(39.95), 'brillo'], [@C(42.3), 'pop'], [@C(45.1), 'brillo']];
T.rodar(E, R, [[0, c1], [@C(6.6), c2], [@C(11.66), c3], [@C(17.08), c4], [@C(23.39), c5], [@C(27.11), c6], [@C(33.11), c7], [@C(39.25), c8]], { efectos: efectosC, año: AÑO_C });
'''

E['en-etiopia'] = ('Etiopía, hoy', CAB_E, marcas('en-etiopia', AUX + AYUDAS + MIO + ETI))
E['en-cierre'] = ('El cierre', CAB_C, marcas('en-cierre', AUX + AYUDAS + MIO + CIE))
