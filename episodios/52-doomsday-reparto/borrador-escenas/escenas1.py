import json as _json
import os as _os
import re as _re

# los instantes se escriben @marca:segundos@ (segundos dentro de la escena, de las palabras reales de la voz inglesa en
# atomo/build/largo/ep52/linea.json) y se convierten aquí en en('marca', fracción), con las marcas de marcas-ep52.json
_RAIZ = _os.path.abspath(_os.path.join(_os.path.dirname(__file__), '../../..'))
_M = _json.load(open(_os.path.join(_RAIZ, 'atomo/plato/escenas/marcas-ep52.json')))


def _en(id_, cuerpo):
    m = _M[id_]['marcas']

    def f(g):
        k, s = g[1], float(g[2])
        a, b = m[k], m[k + '_fin']
        return f"en('{k}', {(s - a) / (b - a):.4f})"
    return _re.sub(r'@(\w+):([\d.]+)@', f, cuerpo)


AYUDAS = r'''
import { PIEZAS_DO } from '/atomo/plato/kits/pixel-chibi.js';
const QE = T.QE, AT = T.AT;
const K = hex('#1a1424'), BLANCO = hex('#ffffff');
const mez = (c1, c2, a) => { const r1 = c1 & 255, g1 = (c1 >>> 8) & 255, b1 = (c1 >>> 16) & 255;
  return (0xff000000 | (Math.round(b1 + (((c2 >>> 16) & 255) - b1) * a) << 16) | (Math.round(g1 + (((c2 >>> 8) & 255) - g1) * a) << 8) | Math.round(r1 + ((c2 & 255) - r1) * a)) >>> 0; };
const azar = (a, b = 0) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const by = (x, y) => (BAY[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const cl = (v, a, b) => Math.max(a, Math.min(b, v));
// lo fijo de cada fondo local, en su búfer (se pinta una vez); pegar copia solo lo pintado (0 = transparente)
const BUF = {};
const fijo = (k, f) => { let b = BUF[k]; if (!b) { b = R.nuevo(); const prev = R.usar(b); f(); R.usar(prev); BUF[k] = b; } return b; };
const pegar = (b, y0 = 0, y1 = 179) => { const d = R.buf; for (let i = Math.max(0, y0) * 320, n = (Math.min(179, y1) + 1) * 320; i < n; i++) { const v = b[i]; if (v) d[i] = v; } };
const caja = (x0, y0, x1, y1, c, b = K) => { R.rect(x0, y0, x1, y1, b); R.rect(x0 + 1, y0 + 1, x1 - 1, y1 - 1, c); };
const velo = (x0, y0, x1, y1, col, a) => { for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) R.pset(x, y, mez(R.pget(x, y), col, a)); };
// degradado vertical tramado (orden 4 × 4) por los colores de cols, de arriba abajo
const degradado = (x0, y0, x1, y1, cols) => { const n = cols.length - 1; for (let y = y0; y <= y1; y++) { const u = (y - y0) / Math.max(1, y1 - y0) * n; for (let x = x0; x <= x1; x++) R.pset(x, y, cols[Math.min(n, Math.floor(u + by(x, y)))]); } };
// una nube de tres tonos (sombra, medio, luz), centro (cx, cy) y ancho w
const nube = (cx, cy, w, cols) => {
  const n = Math.max(3, Math.round(w / 6)), P = [];
  for (let k = 0; k < n; k++) { const u = k / (n - 1) - 0.5, r = Math.max(2, w * (0.2 - Math.abs(u) * 0.2) + 1.5 + azar(k, w) * 2.2); P.push([cx + u * w * 0.86, cy - r * 0.45, r]); }
  for (const [x, y, r] of P) R.disco(Math.round(x), Math.round(y + 1), r, cols[0]);
  for (const [x, y, r] of P) R.disco(Math.round(x - 0.5), Math.round(y - 0.6), Math.max(1, r - 1.4), cols[1]);
  for (const [x, y, r] of P) R.disco(Math.round(x - r * 0.3), Math.round(y - r * 0.45), Math.max(1, r * 0.48), cols[2]);
};
// nubes que pasan: lista [[x0, y, w, v]] (v en px/s), recortadas a clip
const nubes = (t, lista, cols, clip) => { R.recorte(clip); for (const [x0, y, w, v] of lista) { const sp = 320 + w * 2, x = (((x0 + t * v) % sp) + sp) % sp - w; nube(x, y, w, cols); } R.recorte(null); };
// pájaros que cruzan aleteando (por debajo de y0 = 46: la esquina de Atom y la barra del año quedan tranquilas)
const pajaros = (t, n, y0, v, col, sem = 1, x1 = 270) => { for (let k = 0; k < n; k++) { const x = Math.round(((azar(k, sem) * 400 + t * v * (0.8 + azar(k, sem + 1) * 0.4)) % 360) - 20), y = Math.round(y0 + azar(k, sem + 2) * 14 + Math.sin(t * 1.3 + k) * 2), a = Math.floor(t * 7 + k * 1.7) % 2;
  if (x > x1 && y < 48) continue; R.pset(x, y, col); if (a) { R.pset(x - 1, y - 1, col); R.pset(x + 1, y - 1, col); R.pset(x - 2, y - 1, col); R.pset(x + 2, y - 1, col); } else { R.pset(x - 1, y, col); R.pset(x + 1, y, col); R.pset(x - 2, y + 1, col); R.pset(x + 2, y + 1, col); } } };
// un dibujo (actores, piezas) pasado por un búfer aparte: teñido hacia col en la proporción a, o a escala s
const BUFA = R.nuevo();
const tenido = (f, col, a, bb = [0, 0, 319, 179]) => {
  const x0 = Math.max(0, Math.round(bb[0])), y0 = Math.max(0, Math.round(bb[1])), x1 = Math.min(319, Math.round(bb[2])), y1 = Math.min(179, Math.round(bb[3]));
  R.recorte(null); for (let y = y0; y <= y1; y++) BUFA.fill(0, y * 320 + x0, y * 320 + x1 + 1);
  const prev = R.usar(BUFA); const r = f(); R.usar(prev); const d = R.buf;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const i = y * 320 + x, c = BUFA[i]; if (c) d[i] = a > 0 ? mez(c, col, a) : c; }
  return r;
};
// un actor a escala s (2: al doble), con la esquina (x0, y0); col(c) recolorea cada píxel; clip [x0, y0, x1, y1]
const actorEsc = (def, x0, y0, s, t, o = {}, col = null, clip = null) => {
  R.recorte(null); for (let y = 0; y < 56; y++) BUFA.fill(0, y * 320, y * 320 + 56);
  const prev = R.usar(BUFA); const r = R.actor(def, 20, 44, t, o); R.usar(prev);
  for (let j = 0; j < 56; j++) for (let i = 0; i < 56; i++) { const c = BUFA[j * 320 + i]; if (!c) continue; const cc = col ? col(c) : c, px = x0 + (i - 8) * s, py = y0 + (j - 4) * s;
    if (clip && (px < clip[0] || py < clip[1] || px + s - 1 > clip[2] || py + s - 1 > clip[3])) continue;
    if (s === 1) R.pset(px, py, cc); else R.rect(px, py, px + s - 1, py + s - 1, cc); }
  const m = (p) => [x0 + (p[0] - 8) * s, y0 + (p[1] - 4) * s]; return { mano: m(r.mano), cabeza: m(r.cabeza) };
};
// un actor que aparece en un destello: de blanco a su color (u 0–1)
const aparece = (def, x, suelo, t, o, u) => u >= 1 ? R.actor(def, x, suelo, t, o) : actorEsc(def, x - 12, suelo - 40, 1, t, o, (c) => mez(c, hex('#f4fbff'), 1 - u));
// el brazo canónico con la mano de metal (Doom): se pinta aparte y se cambian los tonos de la piel por los del metal
const PIEL = [hex('#f6c290'), hex('#d48a5a')], METAL = [hex('#c4ccd8'), hex('#6a7484')];
const brazoMetal = (x0, y0, x1, y1, manga, dir, o = {}) => tenido(() => { T.brazo(R, x0, y0, x1, y1, manga, dir, { ...o, sombra: false });
  const d = R.buf; for (let i = 0; i < 57600; i++) { const c = d[i]; if (c === PIEL[0]) d[i] = METAL[0]; else if (c === PIEL[1]) d[i] = METAL[1]; } }, 0, 0);
// el marco verde de los recuerdos (con su trama, las esquinas y un brillo que lo recorre)
const VERDE = hex('#3ae88a'), VERDEO = hex('#123a22'), VERDEM = hex('#2a7a4a');
const marcoVerde = (x0, y0, x1, y1, t, g = 4) => {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const d = Math.min(x - x0, x1 - x, y - y0, y1 - y); if (d >= g) continue;
    const u = d / g; R.pset(x, y, d === 0 ? K : u < 0.4 ? VERDEM : by(x, y) < 0.5 + 0.3 * Math.sin((x + y) * 0.2 - t * 4) ? VERDE : VERDEM); }
  for (const [cx, cy] of [[x0, y0], [x1, y0], [x0, y1], [x1, y1]]) { R.rect(cx - 2, cy - 2, cx + 2, cy + 2, K); R.rect(cx - 1, cy - 1, cx + 1, cy + 1, hex('#c8ffd8')); }
  const per = 2 * (x1 - x0 + y1 - y0), p = ((t * 90) % per + per) % per; let px, py;
  if (p < x1 - x0) { px = x0 + p; py = y0; } else if (p < x1 - x0 + y1 - y0) { px = x1; py = y0 + p - (x1 - x0); } else if (p < 2 * (x1 - x0) + y1 - y0) { px = x1 - (p - (x1 - x0) - (y1 - y0)); py = y1; } else { px = x0; py = y1 - (p - 2 * (x1 - x0) - (y1 - y0)); }
  R.rect(Math.round(px) - 1, Math.round(py) - 1, Math.round(px) + 1, Math.round(py) + 1, BLANCO);
};
// tablas de madera horizontales (vetas, juntas y nudos), entre x0–x1 e y0–y1, con tablas de alto h
const tablasH = (x0, y0, x1, y1, h, cols, sem = 1) => { for (let y = y0; y <= y1; y++) { const fila = Math.floor((y - y0) / h), j = (y - y0) % h, desf = Math.round(azar(fila, sem) * 60);
  for (let x = x0; x <= x1; x++) { const junta = (x + desf) % 64 === 0; let c = j === h - 1 || junta ? cols[3] : j === 0 ? cols[0] : cols[1];
    if (c === cols[1] && Math.sin((x + desf) * 0.09 + Math.sin(x * 0.031 + fila) * 2.4 + j * 0.9) > 0.86) c = cols[2];
    if (c === cols[1] && azar(x >> 1, y * 7 + sem) < 0.04) c = cols[2]; R.pset(x, y, c); } } };
'''

E = {}

# ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
E['qe-gancho'] = ('El gancho', '''// QE-GANCHO (frases 1–3), 2026. Doce planos:
// 1. LA MINIATURA: la tormenta verde y la máscara de Doom, que aparece; en «Doomsday» los ojos se encienden con un
//    trueno; en «heroes», «three» y «universes» se encienden las tres peanas y sus equipos saltan a ellas (Steve, Thor y
//    Sam; Cíclope, Magneto y Xavier; Reed, Sue, Johnny y la Cosa); en «one movie» todos se vuelven hacia la máscara;
// 2. la máscara de cerca: en «who's who» los ojos se encienden; en «Imagine» se refleja en la mejilla una ventana con
//    luz cálida y de ese reflejo se abre el iris al plano siguiente;
// 3. la pista de tierra junto a la granja: Steve y Peggy acompañan al chico al autobús escolar, que llega, abre la
//    puerta y se lo lleva en «school»; los padres dicen adiós en «goodnight» y el autobús pasa por delante;
// 4. el jardín al atardecer: el chico en el columpio y Steve en el porche con el periódico; la columna de luz, el
//    fogonazo en «flash» y las cuatro siluetas, que toman color; el chico se para con la boca abierta;
// 5. delante del porche: la Cosa saca músculo en «orange rock» (se le cae un guijarro); Reed se acerca y le tiende la
//    mano a Steve, que baja la escalera; en «Steve Rogers» se dan la mano; el chico asoma tras la barandilla;
// 6. la cocina de noche: los cuatro en la casa (Johnny enciende la tetera con el dedo), Peggy sirve el café; el chico
//    baja la escalera y se para en «all you can think to ask»;
// 7. el recibidor: el chico le pregunta a su padre; en «superhero» le sale un «?»; Steve se rasca la nuca; en «That
//    scene» la imagen se encoge dentro de una tableta;
// 8. la tableta en la mesa con palomitas: una mano pulsa el triángulo y el tráiler avanza; en «November 23rd» otra
//    mano rodea el 23 del calendario con rotulador; un gato roba palomitas;
// 9. la entrada del cine: la cola entra; el chico cualquiera llega con su entrada y en «December 18th» se enciende el
//    18 en la marquesina;
// 10. la pared de películas: el chico tira de una caja en «dozens» y se le viene encima una avalancha de cajas; «?»;
// 11. EL GAG DEL TIMBRE: Atom llega con flores y llama de un salto; la puerta se abre y detrás hay un montón de héroes
//    que se asoman de golpe en «Introduce»; a Atom se le caen las flores y sale corriendo;
// 12. detrás del columpio, de cerca: Atom con su libreta: en «shown» un visto, en «rumor» un «?»; en «without
//    spoiling» la cierra y guiña un ojo.''', AYUDAS + _en('qe-gancho', r'''
const P2 = @promesa:4.54@, P3 = @jardin:9.00@, P4 = @jardin:14.82@, P5 = @jardin:20.34@, P6 = @jardin:25.76@, P7 = @jardin:30.52@;
const P8 = @chico:35.70@, P9 = @chico:40.92@, P10 = @chico:46.02@, P11 = @chico:50.92@, P12 = @chico:57.88@;
const TARDE = [hex('#3e5a9a'), hex('#5a78b4'), hex('#8aa0cc'), hex('#c8b4c0'), hex('#eab890'), hex('#f6d0a0'), hex('#fbe4bc')];
const NUBT = [hex('#a888a0'), hex('#e6b8b0'), hex('#fff0dc')], NUBT2 = [hex('#8a7898'), hex('#c8a0b0'), hex('#f4d0c0')];

// ── 1 · la miniatura ───────────────────────────────────────────────────────────────────────────────────────────────
const DOOMSDAY = @promesa:1.18@, HEROES = @promesa:1.84@, TRES = @promesa:2.40@, UNIV = @promesa:2.68@, UNA = @promesa:3.58@;
const EQUIPOS = [
  { t0: HEROES, suelo: 138, bb: [28, 96, 112, 140], gente: [['steve', 38, { dedo: true }], ['thor', 60, { brazos: true }], ['sam', 82, { sonrisa: true }]] },
  { t0: TRES, suelo: 138, bb: [206, 96, 292, 140], gente: [['ciclope', 216, { dedo: true }], ['magneto', 238, { brazos: true }], ['xavier', 264, { sonrisa: true }]] },
  { t0: UNIV, suelo: 168, bb: [104, 124, 214, 170], gente: [['reed', 114, { dedo: true }], ['sue', 134, { sonrisa: true }], ['johnny', 154, { brazos: true }], ['cosa', 176, { brazos: true }]] },
];
const persona = (clave, x, suelo, t, o) => {
  if (clave !== 'xavier') return R.actor(EL[clave], x, suelo, t, o);
  PIEZAS_DO.silla(R, x - 4, suelo, { dir: o.dir, parte: 'respaldo' }); R.actor(EL.xavier, x, suelo - 2, t, { ...o, salto: 0 }); PIEZAS_DO.silla(R, x - 4, suelo, { dir: o.dir, parte: 'ruedas' });
};
const p1 = (t) => {
  const on = EQUIPOS.map((q) => tramo(t, q.t0 - 0.1, q.t0 + 0.3)), latido = t > UNA ? 1 + 0.25 * (1 - tramo(t, UNA, UNA + 0.9)) : 1;
  T.portada(R, t, { mascara: 0.4 + 0.6 * tramo(t, 0.1, DOOMSDAY - 0.15), ojos: Math.min(1, 0.2 + 0.8 * tramo(t, DOOMSDAY - 0.2, DOOMSDAY + 0.1)), encendido: on.map((u) => Math.min(1, u * latido)) });
  EQUIPOS.forEach((q, k) => {
    const u = on[k];
    for (const [clave, x, gesto] of q.gente) {
      const hacia = x + 7 < 160 ? 1 : -1, dir = t > UNA ? hacia : -hacia;
      const sube = u > 0 && u < 1 ? Math.round(Math.sin(u * Math.PI) * 7) : 0;
      const g = (t > q.t0 + 0.25 && t < q.t0 + 1.3) || (t > UNA + 0.15 && t < UNA + 0.8) ? gesto : { habla: t > UNA + 0.8 && Math.sin(t * 6 + x) > 0.3 };
      const o = { dir, salto: sube, ...g, sorpresa: t > UNA && t < UNA + 0.15 };
      if (u >= 1) persona(clave, x, q.suelo, t, o); else tenido(() => persona(clave, x, q.suelo, t, o), hex('#06100c'), 0.82 * (1 - u), [x - 8, q.suelo - 42, x + 28, q.suelo + 2]);
      if (clave === 'johnny' && u >= 1) for (let i = 0; i < 4; i++) { const f = (t * 3 + i / 4) % 1; R.pset(x + 7 + Math.round(Math.sin(t * 9 + i) * 2), Math.round(q.suelo - 30 - f * 6), f < 0.5 ? hex('#ffd84a') : hex('#ff7a2a')); }
    }
  });
  T.portadaDelante(R, t, {});
  const fl = 1 - tramo(t, DOOMSDAY, DOOMSDAY + 0.3); if (t > DOOMSDAY && fl > 0) velo(0, 22, 319, 179, hex('#d8ffe8'), 0.32 * fl);
};

// ── 2 · la máscara de cerca, el reflejo de la ventana y el iris ─────────────────────────────────────────────────────
const QUIEN = @promesa:5.06@, IMAGINA = @jardin:6.82@;
const p2 = (t) => {
  const ref = tramo(t, IMAGINA - 0.1, IMAGINA + 0.5);
  T.portada(R, t, { camara: 'mascara', ojos: 0.3 + 0.7 * tramo(t, QUIEN - 0.25, QUIEN + 0.25), reflejo: ref > 0 });
  if (ref > 0) { R.recorte([122, 100, 142, 128]); for (let k = 0; k < 5; k++) { const a = 0.4 + 0.5 * Math.sin(t * 2 + k); R.disco(124 + k * 4, 116 + (k % 2) * 3, 1.5 + a, mez(hex('#3a3040'), hex('#ffd890'), ref * a)); } R.recorte(null); }
  T.portadaDelante(R, t, { camara: 'mascara' });
  const u = tramo(t, P3 - 1.0, P3 - 0.08);
  if (u > 0) { const cx = 132, cy = 114, r = u * u * 300; const prev = R.usar(BUFI); p3(t); R.usar(prev); const d = R.buf;
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const e = Math.hypot(x - cx, y - cy); if (e > r) continue; d[y * 320 + x] = e > r - 2 ? hex('#fff4d8') : BUFI[y * 320 + x]; } }
};
const BUFI = R.nuevo();

// ── 3 · la pista y el autobús escolar ──────────────────────────────────────────────────────────────────────────────
const GRANJA = @jardin:9.00@, PARENTS = @jardin:10.30@, ESCUELA = @jardin:12.92@, NOCHES = @jardin:13.52@;
const fondoPista = () => {
  degradado(0, 0, 319, 92, TARDE);
};
const tierraPista = () => {
  const { pset, rect, disco, linea, poligono } = R;
  const ver = [hex('#7a9aa0'), hex('#5e8270'), hex('#4a6a54')];
  // colinas lejanas con arboledas
  for (let x = 0; x < 320; x++) { const yh = Math.round(80 + Math.sin(x * 0.021) * 5 + Math.sin(x * 0.057 + 1) * 2.5); for (let y = yh; y <= 96; y++) pset(x, y, ver[Math.min(2, Math.floor((y - yh) / 6 + by(x, y)))]); if (azar(x >> 3, 3) < 0.35) { const r = 2 + azar(x >> 3, 4) * 2; disco(x, yh, r, hex('#3e5e48')); pset(x - 1, yh - 1, hex('#5e8a62')); } }
  // los campos en bandas (trigo, alfalfa, labrado), con la perspectiva de los surcos
  const B = [[94, hex('#d8b860'), hex('#a8883a')], [99, hex('#7a9a44'), hex('#5e7e32')], [105, hex('#9a6a44'), hex('#7a4e30')], [112, hex('#e0c068'), hex('#b0903e')], [119, hex('#6e9440'), hex('#4e702c')]];
  for (let k = 0; k < B.length; k++) { const y0 = B[k][0], y1 = k + 1 < B.length ? B[k + 1][0] - 1 : 124;
    for (let y = y0; y <= y1; y++) for (let x = 0; x < 320; x++) { const sx = Math.round((x - 160) * (y - 70) / 40); const surco = ((sx % 7) + 7) % 7 < 2; pset(x, y, surco || azar(x, y * 3 + k) < 0.08 ? B[k][2] : B[k][1]); } }
  // la granja de los Rogers a lo lejos: la casa blanca, el granero, el silo y la arboleda
  const cx = 232, base = 96;
  for (const [x, r] of [[214, 7], [222, 9], [290, 8], [300, 6]]) { disco(x, base - r, r, hex('#3e5e40')); disco(x - 2, base - r - 2, r - 3, hex('#5e8a52')); }
  rect(cx, base - 12, cx + 24, base, K); rect(cx + 1, base - 11, cx + 23, base, hex('#f0eadc')); for (let y = base - 10; y < base; y += 2) rect(cx + 1, y, cx + 23, y, hex('#c8c0b0'));
  poligono([[cx - 2, base - 12], [cx + 12, base - 20], [cx + 26, base - 12]], hex('#6a4a36')); linea(cx - 2, base - 12, cx + 12, base - 20, K); linea(cx + 12, base - 20, cx + 26, base - 12, K);
  rect(cx + 4, base - 8, cx + 7, base - 4, hex('#ffd890')); rect(cx + 16, base - 8, cx + 19, base - 4, hex('#ffd890')); rect(cx + 11, base - 7, cx + 13, base, hex('#7a4630'));
  rect(cx + 34, base - 14, cx + 52, base, K); rect(cx + 35, base - 13, cx + 51, base, hex('#a83a2a')); poligono([[cx + 33, base - 14], [cx + 43, base - 21], [cx + 53, base - 14]], hex('#6e2218'));
  rect(cx + 41, base - 8, cx + 45, base, hex('#f0eadc')); rect(cx + 54, base - 22, cx + 59, base, K); rect(cx + 55, base - 21, cx + 58, base, hex('#c8ccd0')); disco(cx + 56, base - 22, 2.5, hex('#9aa0a8'));
  // postes de teléfono con sus cables a lo largo de la pista
  for (const x of [40, 132, 224, 312]) { rect(x, 70, x + 1, 128, hex('#5e4434')); rect(x - 4, 73, x + 5, 74, hex('#5e4434')); pset(x - 3, 72, hex('#c8ccd0')); pset(x + 4, 72, hex('#c8ccd0')); }
  for (const [a, b] of [[40, 132], [132, 224], [224, 312]]) for (let x = a; x <= b; x++) { const u = (x - a) / (b - a), y = Math.round(72 + Math.sin(u * Math.PI) * 4); pset(x, y, hex('#3a3040')); }
  // la valla de troncos y la cuneta de hierba de detrás
  rect(0, 124, 319, 134, hex('#6e9440'));
  for (let x = 0; x < 320; x++) { const hh = 2 + Math.round(azar(x, 9) * 4); for (let j = 0; j < hh; j++) pset(x, 134 - j - 1, j > 2 ? hex('#8ab450') : hex('#5a8034')); }
  for (let x = 6; x < 320; x += 26) { rect(x, 112, x + 3, 132, K); rect(x + 1, 113, x + 2, 132, hex('#8a7058')); pset(x + 1, 113, hex('#b49878')); }
  for (const y of [116, 124]) { rect(0, y, 319, y + 2, K); rect(0, y + 1, 319, y + 1, hex('#a08468')); for (let x = 0; x < 320; x += 5) pset(x, y + 1, hex('#7a6048')); }
  // la pista de tierra: rodadas, piedrecillas, un charco con el cielo
  for (let y = 134; y <= 162; y++) for (let x = 0; x < 320; x++) { const rod = Math.abs(y - 142) < 2 || Math.abs(y - 155) < 2; let c = rod ? hex('#8a6a48') : hex('#b0906a'); if (azar(x, y * 5) < 0.07) c = hex('#c8aa82'); if (azar(x * 3, y) < 0.03) c = hex('#6a4e34'); pset(x, y, c); }
  for (let x = 58; x <= 96; x++) for (let y = 152; y <= 157; y++) { const d = ((x - 77) / 19) ** 2 + ((y - 154.5) / 3) ** 2; if (d < 1) pset(x, y, d > 0.7 ? hex('#6a5a5a') : TARDE[Math.min(6, 3 + ((x + y) & 1))]); }
  // la cuneta de delante: hierba con dientes de león y tréboles
  for (let y = 163; y < 180; y++) for (let x = 0; x < 320; x++) pset(x, y, azar(x, y * 11) < 0.25 ? hex('#4e7a2e') : y < 166 ? hex('#6e9a40') : hex('#5e8a36'));
  for (let k = 0; k < 40; k++) { const x = Math.round(azar(k, 21) * 318), y = 166 + Math.round(azar(k, 22) * 12); pset(x, y, k % 3 ? hex('#f0d040') : hex('#f4f4e8')); pset(x, y + 1, hex('#3e6a26')); }
  // el buzón de la parada, con su poste
  rect(118, 120, 120, 146, K); rect(119, 120, 119, 146, hex('#7a5a40')); rect(110, 112, 128, 121, K); rect(111, 113, 127, 120, hex('#9aa0a8')); rect(111, 113, 127, 114, hex('#c8ccd4')); rect(126, 108, 127, 113, hex('#c83a2a'));
};
// el autobús escolar mirando a la izquierda: x = el morro, suelo = bajo las ruedas; mueve: gira las ruedas; brazo 0–1 (la señal)
const autobus = (x, suelo, t, mueve, brazo, chico) => {
  const { rect, pset, disco } = R, Y = hex('#f2b823'), YS = hex('#c48a14'), YL = hex('#fcd860'), x0 = Math.round(x), y = suelo;
  for (let i = 0; i < 92; i++) { const sh = mez(hex('#7a6048'), K, 0.3); pset(x0 + 2 + i, y + 1, sh); pset(x0 + 4 + i, y + 2, sh); }
  rect(x0, y - 24, x0 + 14, y - 6, K); rect(x0 + 1, y - 23, x0 + 14, y - 7, Y); rect(x0 + 1, y - 23, x0 + 14, y - 22, YL); rect(x0 + 1, y - 9, x0 + 14, y - 7, YS);
  rect(x0 - 1, y - 9, x0 + 3, y - 5, K); rect(x0, y - 15, x0 + 2, y - 12, hex('#fff4c0')); for (let j = y - 22; j < y - 10; j += 2) pset(x0 + 2, j, YS);
  rect(x0 + 12, y - 36, x0 + 92, y - 6, K); rect(x0 + 13, y - 35, x0 + 91, y - 7, Y); rect(x0 + 13, y - 35, x0 + 91, y - 34, YL); rect(x0 + 13, y - 10, x0 + 91, y - 7, YS);
  for (const yy of [y - 19, y - 14]) { rect(x0 + 13, yy, x0 + 91, yy, K); rect(x0 + 13, yy + 1, x0 + 91, yy + 1, YS); }
  for (let k = 0; k < 7; k++) { const wx = x0 + 26 + k * 9; rect(wx, y - 32, wx + 7, y - 23, K); rect(wx + 1, y - 31, wx + 6, y - 24, hex('#3a4a6a')); pset(wx + 1, y - 31, hex('#8aa8c8')); pset(wx + 2, y - 30, hex('#8aa8c8')); pset(wx + 1, y - 30, hex('#6a88a8'));
    if (azar(k, 5) < 0.6) { const hx = wx + 2, hy = y - 27 + Math.round(Math.sin(t * 6 + k) * 0.6); rect(hx, hy, hx + 2, hy + 3, azar(k, 6) < 0.5 ? hex('#5a3a24') : hex('#e8b080')); } }
  if (chico) { const wx = x0 + 26; rect(wx + 1, y - 29, wx + 5, y - 24, hex('#a87a48')); rect(wx + 2, y - 27, wx + 4, y - 24, hex('#f6c290')); pset(wx + 4, y - 26, K); }
  rect(x0 + 15, y - 32, x0 + 23, y - 8, K); rect(x0 + 16, y - 31, x0 + 22, y - 9, hex('#4a5a7a')); rect(x0 + 19, y - 31, x0 + 19, y - 9, K); pset(x0 + 17, y - 30, hex('#8aa8c8'));
  R.numero('7', x0 + 84, y - 25, { color: K, sombra: false });
  rect(x0 + 88, y - 32, x0 + 90, y - 28, hex('#d83a2a')); rect(x0 + 14, y - 34, x0 + 15, y - 32, hex('#d83a2a'));
  if (brazo > 0) { const bx = x0 + 26 - Math.round(brazo * 10); rect(bx, y - 18, x0 + 26, y - 17, K); disco(bx - 3, y - 18, 4, K); disco(bx - 3, y - 18, 3, hex('#d8302a')); pset(bx - 3, y - 18, BLANCO); if (Math.floor(t * 4) % 2) pset(bx - 4, y - 20, hex('#ffd0c0')); }
  for (const wx of [x0 + 24, x0 + 76]) { disco(wx, y - 5, 5, K); disco(wx, y - 5, 4, hex('#2a2430')); disco(wx, y - 5, 2, hex('#9aa0a8')); const a = mueve ? t * 14 : 0; pset(Math.round(wx + Math.cos(a) * 2), Math.round(y - 5 + Math.sin(a) * 2), K); }
  if (mueve) for (let k = 0; k < 3; k++) { const f = (t * 1.6 + k / 3) % 1; disco(Math.round(x0 + 94 + f * 10), Math.round(y - 6 - f * 4), 1 + f * 2.5, mez(hex('#8a8a90'), hex('#e8dccc'), f)); }
};
const p3 = (t) => {
  R.copiar(fijo('pista-cielo', fondoPista));
  nubes(t, [[20, 30, 46, 2.2], [190, 22, 34, 2.2]], NUBT2, [0, 0, 319, 92]);
  nubes(t, [[120, 52, 38, 4.5], [300, 60, 28, 4.5]], NUBT, [0, 0, 319, 92]);
  nubes(t, [[60, 72, 24, 7], [240, 70, 20, 7]], NUBT, [0, 0, 319, 92]);
  pajaros(t, 4, 50, 14, hex('#3a3040'), 3);
  pegar(fijo('pista-tierra', tierraPista), 60, 179);
  // el molino de la granja que gira
  { const mx = 214, my = 76, a = t * 2.4; R.rect(mx, my, mx, 92, K); for (let k = 0; k < 4; k++) { const b = a + k * Math.PI / 2; R.linea(mx, my, Math.round(mx + Math.cos(b) * 5), Math.round(my + Math.sin(b) * 5), hex('#e8e0cc')); } R.pset(mx, my, K); }
  // los tres que caminan por la pista hacia la parada
  const u = tramo(t, GRANJA - 0.2, PARENTS + 1.6), xs = (x0, x1) => Math.round(lerp(x0, x1, u)), anda = u > 0 && u < 1;
  const v = tramo(t, ESCUELA - 0.55, ESCUELA), chicoX = v > 0 ? Math.round(lerp(xs(70, 150), 200, v)) : xs(70, 150);
  const busX = t < NOCHES + 0.2 ? Math.round(lerp(330, 176, tramo(t, PARENTS + 0.1, PARENTS + 1.7))) : Math.round(176 - 150 * tramo(t, NOCHES + 0.2, NOCHES + 1.6) ** 1.8);
  const adios = t > NOCHES - 0.25;
  R.actor(QE.peggyCasaQE, xs(28, 108), 146, t, { dir: 1, anda, sonrisa: adios || u > 0.3, dedo: adios && Math.floor(t * 3) % 2 === 0 });
  R.actor(QE.steveCasaQE, xs(48, 128), 147, t, { dir: 1, anda, habla: !anda && !adios && Math.sin(t * 7) > 0.3, dedo: adios && Math.floor(t * 3 + 1) % 2 === 0, sonrisa: adios });
  if (chicoX < 198) R.actor(QE.hijoRogersQE, chicoX, 148, t, { dir: 1, anda: anda || (v > 0 && v < 1), sonrisa: true });
  autobus(busX, 160, t, t < PARENTS + 1.7 || t > NOCHES + 0.2, tramo(t, PARENTS + 1.7, PARENTS + 2.0) - tramo(t, NOCHES, NOCHES + 0.25), v >= 1);
  // la hierba alta de delante que se mece
  for (let k = 0; k < 26; k++) { const x = Math.round(azar(k, 31) * 318), hh = 5 + Math.round(azar(k, 32) * 6), s = Math.sin(t * 2.2 + x * 0.05) * 1.5; for (let j = 0; j < hh; j++) R.pset(Math.round(x + s * j / hh), 179 - j, j > hh - 3 ? hex('#8ab450') : hex('#4e7a2e')); }
};

// ── 4 · el jardín: el columpio, el destello y los cuatro ───────────────────────────────────────────────────────────
const CUATRO = @jardin:16.24@, FLASH = @jardin:18.70@, LUZ = @jardin:19.08@;
const CUATRO_X = [['reed', 136, 158, 1], ['sue', 154, 158, -1], ['johnny', 172, 158, 1], ['cosa', 190, 158, -1]];
const p4 = (t) => {
  const o = { encuadre: 'jardin', luz: 'tarde', columpio: 0.85 - 0.72 * tramo(t, FLASH - 0.5, FLASH + 1.2), destello: t < FLASH ? 0.12 * cl((t - CUATRO - 0.3) / (FLASH - CUATRO - 0.3), 0, 1) : 0.12 + 0.88 * cl((t - FLASH) / 1.6, 0, 1) };
  const r = T.casa(R, t, o);
  const asusta = t > FLASH - 0.15;
  const st = R.actor(QE.steveCasaQE, 224, 128, t, asusta ? { dir: -1, sorpresa: t < FLASH + 0.9, dedo: t > FLASH + 0.9 } : { dir: -1, sostiene: true });
  if (!asusta) { const [hx, hy] = st.mano, px = hx - 10, py = hy - 9 + (Math.floor(t * 0.7) % 2); R.rect(px, py, px + 9, py + 10, K); R.rect(px + 1, py + 1, px + 8, py + 9, hex('#ece6d4')); for (let y = py + 3; y < py + 9; y += 2) R.rect(px + 2, y, px + 4 + (y % 3), y, hex('#8a8478')); R.rect(px + 6, py + 3, px + 7, py + 5, hex('#9a948a')); }
  else if (t < FLASH + 0.7) { const f = tramo(t, FLASH - 0.15, FLASH + 0.7); R.rect(206, Math.round(114 + f * 12), 215, Math.round(115 + f * 12), hex('#ece6d4')); }
  if (t > LUZ + 0.3) R.actor(QE.peggyCasaQE, Math.round(lerp(252, 266, tramo(t, LUZ + 0.3, LUZ + 1.0))), 128, t, { dir: -1, anda: t < LUZ + 1.0, sorpresa: t > LUZ + 1.0 });
  R.actor(QE.hijoRogersQE, r.columpio.actor[0], r.columpio.actor[1], t, { dir: 1, sonrisa: !asusta, sorpresa: asusta });
  const ap = tramo(t, LUZ, LUZ + 0.8);
  if (ap > 0) for (const [k, x, s, d] of CUATRO_X) aparece(EL[k], x, s, t, { dir: k === 'cosa' && t > LUZ + 0.9 ? (Math.floor(t * 1.5) % 2 ? 1 : -1) : d, dedo: k === 'reed' && t > LUZ + 0.7, sonrisa: k === 'johnny' || k === 'sue' }, ap);
  T.casaDelante(R, t, o);
};

// ── 5 · delante del porche: la roca naranja y el apretón de manos ──────────────────────────────────────────────────
const ROCA = @jardin:20.80@, PREGUNTA = @jardin:22.46@, ROGERS = @jardin:24.22@;
const fondoPorche = () => {
  const { rect, pset, disco, linea, poligono } = R;
  degradado(0, 0, 167, 100, TARDE.slice(1));
  // colinas, campos y la valla blanca de estacas
  for (let x = 0; x < 168; x++) { const yh = Math.round(88 + Math.sin(x * 0.03 + 2) * 4); for (let y = yh; y <= 102; y++) pset(x, y, y - yh < 4 ? hex('#7a9a8a') : hex('#5e8270')); }
  for (let y = 100; y <= 116; y++) for (let x = 0; x < 168; x++) { const sx = Math.round((x - 60) * (y - 80) / 30); pset(x, y, ((sx % 6) + 6) % 6 < 2 ? hex('#b0903e') : y < 107 ? hex('#e0c068') : hex('#d0b058')); }
  rect(0, 116, 167, 180, hex('#5e9a3a'));
  for (let x = 2; x < 168; x += 6) { rect(x, 106, x + 3, 121, K); rect(x + 1, 107, x + 2, 121, hex('#f6f2e8')); pset(x + 1, 106, K); pset(x + 2, 106, K); rect(x + 2, 108, x + 2, 120, hex('#bcb6a8')); }
  rect(0, 110, 167, 111, hex('#bcb6a8')); rect(0, 117, 167, 118, hex('#bcb6a8'));
  // el césped segado a franjas, con tréboles y dientes de león, y la manguera enrollada
  for (let y = 122; y < 180; y++) for (let x = 0; x < 320; x++) { if (x >= 168 && y < 158) continue; const fr = Math.floor((x + (y - 122) * 0.6) / 22) % 2; let c = fr ? hex('#6aa840') : hex('#5a9a36'); if (azar(x, y * 13) < 0.09) c = hex('#4a802e'); if (azar(x * 7, y) < 0.012) c = hex('#f0d040'); if (azar(x * 5, y * 3) < 0.01) c = hex('#f4f4e8'); pset(x, y, c); }
  for (let a = 0; a < 3; a++) for (let i = 0; i < 40; i++) { const b = i / 40 * Math.PI * 2; pset(Math.round(36 + Math.cos(b) * (5 + a * 2)), Math.round(166 + Math.sin(b) * (2 + a)), a === 1 ? hex('#2e6a3a') : hex('#3a8a4a')); }
  // la casa: el alero del porche, el techo en sombra (tranquilo arriba a la derecha), la pared de tablas y la ventana
  rect(168, 0, 319, 10, hex('#3a3442')); for (let x = 168; x < 320; x++) if (by(x, 4) < 0.25) pset(x, 4, hex('#463e50'));
  rect(166, 10, 319, 15, K); rect(167, 11, 319, 14, hex('#f6f2e8')); rect(167, 14, 319, 14, hex('#c8c0b0'));
  for (let y = 16; y < 124; y++) for (let x = 172; x < 320; x++) { const j = (y - 16) % 6; pset(x, y, j === 5 ? hex('#8e8678') : j === 0 ? hex('#cec6b4') : (y < 46 && x > 270) ? hex('#b4ac9a') : hex('#c0b8a6')); }
  degradado(172, 16, 319, 30, [hex('#5a5260'), hex('#7a7280'), hex('#9a9282')]);
  for (let y = 16; y < 31; y++) for (let x = 172; x < 320; x++) if (by(x, y) > (y - 16) / 15) pset(x, y, mez(R.pget(x, y), hex('#4a4250'), 0.3));
  // la ventana de guillotina con contraventanas verdes, cortinas de cuadros y la lámpara encendida dentro
  rect(212, 44, 216, 96, hex('#2a4a34')); rect(262, 44, 266, 96, hex('#2a4a34')); for (let y = 46; y < 96; y += 3) { rect(213, y, 215, y, hex('#3e6a4a')); rect(263, y, 265, y, hex('#3e6a4a')); }
  rect(218, 42, 260, 98, K); rect(219, 43, 259, 97, hex('#fbf8f0')); rect(222, 46, 256, 94, hex('#f8d890'));
  degradado(222, 46, 256, 94, [hex('#f8e0a0'), hex('#f0c070'), hex('#c88a4a')]);
  rect(238, 46, 240, 94, hex('#fbf8f0')); rect(222, 69, 256, 71, hex('#fbf8f0'));
  for (let y = 46; y < 94; y++) for (let x = 222; x < 232; x++) pset(x, y, ((x >> 1) + (y >> 1)) % 2 ? hex('#c8463a') : hex('#f4ece4')); for (let y = 46; y < 94; y++) for (let x = 247; x < 257; x++) pset(x, y, ((x >> 1) + (y >> 1)) % 2 ? hex('#c8463a') : hex('#f4ece4'));
  rect(241, 78, 243, 94, hex('#5a3a24')); poligono([[236, 78], [248, 78], [245, 72], [239, 72]], hex('#fff0c0'));
  rect(216, 97, 262, 100, K); rect(217, 98, 261, 99, hex('#f6f2e8')); for (let x = 218; x < 260; x += 4) { disco(x + 2, 103, 2, hex('#c8463a')); pset(x + 1, 102, hex('#f088a0')); pset(x + 3, 105, hex('#3a7a3a')); } rect(216, 104, 262, 108, hex('#7a4630'));
  // el buzón de pared, el farol, el termómetro y la escoba apoyada
  rect(180, 64, 198, 80, K); rect(181, 65, 197, 79, hex('#3a3a46')); rect(181, 65, 197, 67, hex('#6a6a76')); rect(184, 61, 194, 64, hex('#f4f0e4')); rect(185, 62, 193, 62, hex('#c8463a'));
  rect(272, 52, 280, 68, K); rect(273, 53, 279, 67, hex('#ffe090')); rect(273, 53, 279, 54, hex('#3a3a46')); rect(275, 68, 277, 72, K);
  rect(198, 92, 202, 116, K); rect(199, 93, 201, 115, hex('#f4f0e4')); rect(200, 100, 200, 114, hex('#d83a2a')); disco(200, 114, 2, hex('#d83a2a'));
  linea(284, 70, 292, 122, hex('#8a6a3a')); linea(285, 70, 293, 122, hex('#a8864a')); for (let k = 0; k < 7; k++) linea(290 + k - 3, 112, 293 + k - 1, 122, hex('#d8b860'));
  // la puerta con su mosquitera a la derecha
  rect(290, 32, 319, 124, K); rect(292, 34, 319, 124, hex('#9a6040')); rect(296, 40, 319, 90, hex('#52301e')); for (let y = 42; y < 90; y += 2) for (let x = 298; x < 320; x += 2) pset(x, y, hex('#6a4a38')); disco(296, 100, 1.5, hex('#e8c060'));
  // la cubierta del porche, los postes y la barandilla
  rect(168, 122, 319, 129, K); rect(168, 123, 319, 128, hex('#9aa0a8')); for (let x = 170; x < 320; x += 7) rect(x, 123, x, 128, hex('#7a8088')); rect(168, 123, 319, 123, hex('#c8ccd4'));
  // la escalera de cuatro peldaños, con sus tabicas
  for (let k = 1; k <= 4; k++) { const y = 128 + Math.round(7.5 * k); rect(172, y - 7, 208, y, K); rect(173, y - 6, 207, y - 5, hex('#b8bcc4')); rect(173, y - 4, 207, y - 1, hex('#8a8e98')); for (let x = 176; x < 206; x += 9) pset(x, y - 3, hex('#6a6e78')); }
  // las hortensias al pie del porche
  for (const [hx, hy] of [[212, 150], [228, 148], [300, 150], [282, 150], [250, 152]]) { disco(hx, hy, 8, hex('#2e5a2a')); for (let i = 0; i < 7; i++) { const a = i * 0.9, bx = Math.round(hx + Math.cos(a) * 4), byy = Math.round(hy - 2 + Math.sin(a) * 3); disco(bx, byy, 2.5, i % 2 ? hex('#7a8ad8') : hex('#5a64b0')); pset(bx - 1, byy - 1, hex('#b0bcf0')); } }
  // el carrito rojo, una regadera y unas gallinas junto a la valla
  rect(122, 166, 146, 172, K); rect(123, 167, 145, 171, hex('#c83a2a')); rect(123, 167, 145, 167, hex('#e86a5a')); for (const wx of [127, 141]) { disco(wx, 174, 3, K); disco(wx, 174, 1.5, hex('#9aa0a8')); } linea(122, 168, 110, 160, K);
  rect(150, 144, 158, 152, K); rect(151, 145, 157, 151, hex('#5aa0b8')); linea(158, 146, 163, 142, K); pset(164, 141, hex('#9ad0e0'));
  // el pie del roble a la izquierda, con su corteza
  for (let y = 22; y < 140; y++) for (let x = 0; x < 13 + Math.max(0, Math.round((y - 120) * 0.4)); x++) pset(x, y, x > 9 ? hex('#3a2a1e') : (x + (y >> 2)) % 5 === 0 ? hex('#2a1e16') : (x % 4 === 1 ? hex('#806048') : hex('#5e4434')));
  for (let k = 0; k < 60; k++) { const x = Math.round(azar(k, 41) * 40), y = 22 + Math.round(azar(k, 42) * 34); disco(x, y, 2 + azar(k, 43) * 3, k % 3 ? hex('#346a2a') : hex('#4e8c34')); }
};
const p5 = (t) => {
  R.copiar(fijo('porche-fondo', fondoPorche));
  nubes(t, [[10, 34, 40, 2.4], [130, 26, 30, 2.4]], NUBT2, [14, 0, 167, 86]);
  nubes(t, [[80, 56, 30, 5], [200, 62, 22, 5]], NUBT, [14, 0, 167, 86]);
  pajaros(t, 3, 52, 16, hex('#3a3040'), 7, 160);
  // la sombra moteada de las hojas que se mueve por la pared y unas gallinas que picotean junto a la valla
  for (let k = 0; k < 14; k++) { const x0 = 176 + ((k * 37 + Math.round(Math.sin(t * 0.7 + k) * 4)) % 140), y0 = 34 + ((k * 23) % 80); if (x0 > 268 && y0 < 46) continue; for (let y = y0; y < y0 + 6; y++) for (let x = x0; x < x0 + 9; x++) { const d = ((x - x0 - 4) / 4.5) ** 2 + ((y - y0 - 3) / 3) ** 2; if (d < 1 && by(x, y) < 0.45 && !(x >= 218 && x <= 262 && y >= 42 && y <= 108)) R.pset(x, y, mez(R.pget(x, y), hex('#6a6478'), 0.35)); } }
  for (let k = 0; k < 3; k++) { const gx = Math.round(60 + k * 22 + Math.sin(t * 0.5 + k * 2) * 8), pico = Math.floor(t * 3 + k) % 3 === 0, gy = 130; R.rect(gx, gy - 5, gx + 6, gy, K); R.rect(gx + 1, gy - 4, gx + 5, gy - 1, hex('#f4ece0')); R.rect(gx + (pico ? 6 : 5), gy - (pico ? 3 : 7), gx + (pico ? 8 : 7), gy - (pico ? 1 : 5), hex('#f4ece0')); R.pset(gx + (pico ? 8 : 7), gy - (pico ? 2 : 6), hex('#e8a030')); R.pset(gx + (pico ? 7 : 6), gy - (pico ? 3 : 7), hex('#d83a2a')); }
  // el helecho colgado que se mece y una polilla en la lámpara del porche
  { const s = Math.sin(t * 1.4) * 2; R.linea(196, 15, Math.round(196 + s), 30, hex('#5a4a3a')); R.disco(Math.round(196 + s), 34, 5, hex('#3a2a20')); for (let k = 0; k < 9; k++) { const a = -2.6 + k * 0.4; R.linea(Math.round(196 + s), 33, Math.round(196 + s + Math.cos(a) * 9), Math.round(36 + Math.abs(Math.sin(a)) * 8), k % 2 ? hex('#4e8c34') : hex('#346a2a')); } }
  // los cuatro y Steve
  const ur = tramo(t, ROCA - 0.3, ROCA + 0.5);
  R.actor(EL.sue, 82, 160, t, { dir: 1, sonrisa: t > ROGERS + 0.4, habla: t > PREGUNTA - 0.6 && t < PREGUNTA && Math.sin(t * 8) > 0 });
  R.actor(EL.johnny, 102, 160, t, { dir: 1, dedo: t < PREGUNTA, sonrisa: true });
  if (t < PREGUNTA) for (let i = 0; i < 4; i++) { const f = (t * 3 + i / 4) % 1; R.pset(115 + Math.round(Math.sin(t * 9 + i) * 1.5), Math.round(130 - f * 6), f < 0.5 ? hex('#ffd84a') : hex('#ff7a2a')); }
  const rx = Math.round(lerp(118, 150, tramo(t, ROCA + 0.4, PREGUNTA - 0.1))), da = t > ROGERS + 0.4;
  const steveS = 128 + Math.round(7.5 * Math.min(4, Math.floor(tramo(t, ROCA + 0.6, PREGUNTA + 1.2) * 4.99)));
  const mx = 172, my = steveS - 14 + (steveS > 150 ? 0 : 0);
  R.actor(EL.reed, rx, 158, t, { dir: 1, anda: rx > 118 && rx < 150, sostiene: t > PREGUNTA - 0.1 ? [Math.min(mx - 1, rx + 21), 144 + (da ? Math.round(Math.sin(t * 14)) : 0)] : undefined, habla: t > PREGUNTA && t < ROGERS + 0.4 && Math.sin(t * 9) > 0, sonrisa: da });
  R.actor(QE.steveCasaQE, 182, steveS, t, { dir: -1, anda: steveS < 158 && t > ROCA + 0.6, sorpresa: t > ROGERS - 0.1 && t < ROGERS + 0.4, sostiene: da ? [mx + 1, 144 + Math.round(Math.sin(t * 14))] : undefined, sonrisa: da });
  R.actor(EL.cosa, 36, 172, t, { dir: 1, brazos: ur > 0 && ur < 1 || (t > ROCA && t < ROCA + 0.9), sonrisa: t > ROCA + 0.5 });
  if (t > ROCA + 0.2) { const f = tramo(t, ROCA + 0.2, ROCA + 0.9); if (f < 1) { const gx = 54, gy = Math.round(140 + f * f * 30); R.rect(gx, gy, gx + 2, gy + 2, K); R.pset(gx + 1, gy + 1, hex('#e08a3a')); } else { R.rect(57, 170, 59, 171, K); R.pset(58, 170, hex('#e08a3a')); } }
  // el chico se asoma tras la barandilla del porche
  R.actor(QE.hijoRogersQE, 250, 128, t, { dir: -1, sorpresa: t > PREGUNTA, quieto: false });
  // la barandilla del porche, por delante del chico
  for (let x = 210; x < 300; x += 6) { R.rect(x, 108, x + 2, 122, K); R.rect(x + 1, 109, x + 1, 122, hex('#f6f2e8')); }
  R.rect(208, 104, 302, 108, K); R.rect(209, 105, 301, 107, hex('#fbf8f0')); R.rect(209, 107, 301, 107, hex('#c8c0b0'));
  for (const px of [168, 302]) { R.rect(px, 14, px + 5, 124, K); R.rect(px + 1, 15, px + 4, 124, hex('#f6f2e8')); R.rect(px + 4, 15, px + 4, 124, hex('#c8c0b0')); }
  if (da) for (let k = 0; k < 4; k++) { const a = t * 5 + k * 1.6; R.pset(Math.round(mx + Math.cos(a) * 6), Math.round(140 + Math.sin(a) * 3), hex('#fff0a0')); }
};

// ── 6 · la cocina de noche: todos en casa ──────────────────────────────────────────────────────────────────────────
const LATER = @jardin:25.76@, TODOS = @jardin:26.72@, PIENSA = @jardin:28.56@, ASK = @jardin:29.46@;
const p6 = (t) => {
  const o = { encuadre: 'interior' }, r = T.casa(R, t, o);
  // la tetera que Johnny enciende con el dedo: el vapor sale
  const enc = t > TODOS;
  R.actor(EL.cosa, 30, 154, t, { dir: 1, sonrisa: true, habla: t > PIENSA - 0.6 && t < PIENSA && Math.sin(t * 6) > 0 });
  R.actor(EL.johnny, 58, 152, t, { dir: -1, dedo: t > TODOS - 0.5 && t < TODOS + 0.8, sonrisa: enc });
  if (t > TODOS - 0.5 && t < TODOS + 0.8) for (let i = 0; i < 4; i++) { const f = (t * 3 + i / 4) % 1; R.pset(58 + Math.round(Math.sin(t * 9 + i) * 1.5), Math.round(122 - f * 6), f < 0.5 ? hex('#ffd84a') : hex('#ff7a2a')); }
  R.actor(EL.sue, 82, 152, t, { dir: 1, sonrisa: true, habla: t > LATER + 0.4 && t < TODOS && Math.sin(t * 7) > 0 });
  const pg = R.actor(QE.peggyCasaQE, 106, 152, t, { dir: 1, sostiene: true, sonrisa: true });
  { const [hx, hy] = pg.mano; R.rect(hx - 1, hy - 7, hx + 5, hy, K); R.rect(hx, hy - 6, hx + 4, hy - 1, hex('#c8ccd4')); R.rect(hx, hy - 6, hx + 4, hy - 5, hex('#eef0f4')); R.pset(hx + 6, hy - 5, K); R.pset(hx + 6, hy - 4, K); }
  R.actor(EL.reed, 148, 152, t, { dir: 1, dedo: t > TODOS && t < PIENSA, habla: t > TODOS && t < PIENSA && Math.sin(t * 8) > 0 });
  R.actor(QE.steveCasaQE, 188, 152, t, { dir: -1, sonrisa: t < PIENSA, dedo: t > PIENSA + 0.5 && t < ASK + 0.6 });
  // el chico baja por la escalera desde su puerta y se para a mitad
  const u = tramo(t, LATER + 0.3, PIENSA - 0.1), bx = Math.round(lerp(264, 236, u)), bs = Math.round(lerp(58, 96, u));
  R.actor(QE.hijoRogersQE, bx, bs, t, { dir: -1, anda: u > 0 && u < 1, sorpresa: t > ASK - 0.2, habla: t > PIENSA && t < ASK - 0.2 && Math.sin(t * 9) > 0 });
  T.casaDelante(R, t, o);
  if (t > ASK) { const s = tramo(t, ASK, ASK + 0.25); R.icono('?', bx + 4, bs - 34 - Math.round(s * 3), hex('#fff4c0'), K, 1); }
};

// ── 7 · el recibidor: la pregunta, y la imagen que se mete en la tableta ───────────────────────────────────────────
const SUPER = @jardin:32.12@, THAT = @chico:34.74@;
const fondoRecibidor = () => {
  const { rect, pset, disco, linea, poligono } = R;
  // papel pintado de rayas con ramitos, el arrimadero de madera con vetas y el suelo de tablas
  for (let y = 0; y < 108; y++) for (let x = 0; x < 320; x++) { const r = (x % 16) < 7; let c = r ? hex('#d8c8a0') : hex('#e6d8b4'); if (r && ((x % 16) === 3) && ((y + (x >> 4) * 8) % 16 < 3)) c = hex('#a85a4a'); if (!r && (x % 16 === 11) && ((y + 8 + (x >> 4) * 8) % 16 === 1)) c = hex('#6a8a4a'); pset(x, y, c); }
  for (let y = 0; y < 70; y++) for (let x = 200; x < 320; x++) { const d = cl(1 - Math.hypot(320 - x, y) / 130, 0, 1); if (d > 0) pset(x, y, mez(R.pget(x, y), hex('#4a3a3a'), d * 0.7)); }
  rect(0, 106, 319, 110, K); rect(0, 107, 319, 109, hex('#7a4e34')); rect(0, 107, 319, 107, hex('#9a6a48'));
  tablasH(0, 111, 319, 150, 40, [hex('#8a5a3a'), hex('#7a4e30'), hex('#6a4228'), hex('#4e301e')], 3);
  for (let x = 0; x < 320; x += 40) { rect(x, 112, x + 1, 149, hex('#4e301e')); rect(x + 6, 116, x + 33, 144, hex('#6a4228')); rect(x + 7, 117, x + 32, 117, hex('#9a6a48')); }
  rect(0, 150, 319, 152, K); tablasH(0, 153, 319, 179, 5, [hex('#a87a4a'), hex('#946638'), hex('#7a522c'), hex('#5a3a22')], 5);
  // la alfombra trenzada ovalada
  for (let y = 156; y < 178; y++) for (let x = 60; x < 260; x++) { const d = ((x - 160) / 98) ** 2 + ((y - 167) / 11) ** 2; if (d < 1) pset(x, y, [hex('#a83a2a'), hex('#d8b860'), hex('#3a5a8a'), hex('#e8dcc8')][Math.floor(d * 8 + by(x, y) * 0.5) % 4]); }
  // la escalera a la izquierda: el poste, los balaustres y los peldaños que suben
  for (let k = 0; k < 7; k++) { const x = 4 + k * 10, y = 150 - k * 14; rect(0, y - 4, x + 12, y, K); rect(0, y - 3, x + 11, y - 1, hex('#8a5a3a')); rect(0, y - 3, x + 11, y - 3, hex('#b07a50')); }
  for (let k = 0; k < 7; k++) { const x = 14 + k * 10, y = 146 - k * 14; rect(x, y - 22, x + 1, y, hex('#f2eee2')); pset(x, y - 22, K); }
  linea(12, 124, 84, 26, K); linea(12, 125, 84, 27, hex('#7a4e34')); linea(12, 126, 84, 28, K);
  rect(76, 18, 82, 150, K); rect(77, 19, 81, 150, hex('#9a6a48')); rect(79, 19, 79, 150, hex('#c08a5a')); disco(79, 18, 4, K); disco(79, 18, 3, hex('#b07a50'));
  // el perchero con la cazadora de aviador y una gorra, el espejo y la mesita con la lámpara
  rect(118, 40, 120, 150, K); rect(119, 41, 119, 150, hex('#6a4228')); for (const [hx, d] of [[112, -1], [126, 1]]) linea(119, 46, hx, 42, K);
  poligono([[106, 50], [132, 50], [134, 92], [104, 92]], hex('#6a4024')); linea(106, 50, 104, 92, K); linea(132, 50, 134, 92, K); linea(104, 92, 134, 92, K);
  rect(110, 54, 128, 56, hex('#e8dcc8')); rect(118, 56, 120, 90, hex('#4e2e18')); for (const yy of [64, 76]) rect(107, yy, 131, yy, hex('#4e2e18'));
  disco(112, 40, 5, hex('#3e5a3a')); rect(106, 40, 118, 42, hex('#2e4a2a'));
  rect(160, 30, 200, 76, K); rect(162, 32, 198, 74, hex('#c8a04a')); rect(165, 35, 195, 71, hex('#8aa0b0')); for (let i = 0; i < 6; i++) pset(168 + i, 38 + i, hex('#d8e8f0')); for (let i = 0; i < 9; i++) pset(178 + i, 36 + i, hex('#c0d4e0'));
  rect(214, 104, 252, 108, K); rect(215, 105, 251, 107, hex('#7a4e34')); rect(218, 108, 220, 150, hex('#5a3a22')); rect(246, 108, 248, 150, hex('#5a3a22'));
  rect(228, 92, 238, 104, K); rect(229, 93, 237, 104, hex('#c86a4a')); poligono([[224, 92], [242, 92], [238, 78], [228, 78]], hex('#f4e4b0')); linea(224, 92, 228, 78, K); linea(242, 92, 238, 78, K);
  rect(242, 98, 250, 104, K); rect(243, 99, 249, 103, hex('#e8dcc8')); rect(244, 100, 248, 102, hex('#7a8a9a'));
  // la puerta de la cocina a la derecha, con su luz cálida
  rect(272, 54, 319, 150, K); rect(274, 56, 319, 150, hex('#ffd890')); degradado(274, 56, 319, 150, [hex('#ffe4a8'), hex('#f8c878'), hex('#e0a058')]);
  rect(270, 50, 275, 150, hex('#7a4e34')); rect(270, 50, 319, 55, hex('#7a4e34'));
};
const p7cuerpo = (t) => {
  R.copiar(fijo('recibidor', fondoRecibidor));
  // la luz de la lámpara que tiembla y la sombra de la Cosa que se mueve en la puerta de la cocina
  for (let y = 108; y <= 150; y++) for (let x = 210; x <= 262; x++) { const d = ((x - 233) / 30) ** 2 + ((y - 108) / 42) ** 2; if (d < 1 && by(x, y) < (1 - d) * (0.28 + 0.04 * Math.sin(t * 13))) R.pset(x, y, mez(R.pget(x, y), hex('#fff0c0'), 0.4)); }
  { const sx = Math.round(300 + Math.sin(t * 0.8) * 7), sh = hex('#b0703a'); R.recorte([274, 56, 319, 150]); R.disco(sx, 84, 9, sh); R.poligono([[sx - 20, 150], [sx - 17, 100], [sx - 8, 94], [sx + 8, 94], [sx + 17, 100], [sx + 20, 150]], sh); R.recorte(null); }
  T.gato(R, 254, 152, t, { dir: -1 });
  const pr = t > SUPER - 0.1;
  R.actor(QE.hijoRogersQE, 136, 162, t, { dir: 1, habla: t < SUPER && Math.sin(t * 9) > 0, sorpresa: pr && t < SUPER + 1.2, sonrisa: t > SUPER + 1.2 });
  R.actor(QE.steveCasaQE, 166, 162, t, { dir: -1, sorpresa: t > SUPER + 0.1 && t < SUPER + 0.6, dedo: t > SUPER + 0.7 && t < THAT, sonrisa: t > SUPER + 1.0 });
  if (pr) { const s = tramo(t, SUPER - 0.1, SUPER + 0.2); R.icono('?', 140, Math.round(126 - s * 6), hex('#fff4c0'), K, 2); }
};

// ── 8 · la tableta en la mesa: el tráiler y el 23 del calendario ───────────────────────────────────────────────────
const TRAILER = @chico:36.42@, NOV = @chico:38.82@, MARVEL = @chico:37.76@;
const PANT = [98, 46, 222, 116];
const fondoMesa = () => {
  const { rect, pset, disco, linea, poligono } = R;
  tablasH(0, 0, 319, 179, 14, [hex('#a8784a'), hex('#946438'), hex('#7a5230'), hex('#4e321e')], 9);
  // la luz de la lámpara en el centro y la sombra en las esquinas (arriba a la derecha queda oscura y tranquila)
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const d = ((x - 150) / 190) ** 2 + ((y - 100) / 120) ** 2; const s = cl(d - 0.35, 0, 1); if (s > 0 && by(x, y) < s * 1.3) pset(x, y, mez(R.pget(x, y), hex('#2a1a14'), 0.45)); }
  for (let y = 0; y < 80; y++) for (let x = 220; x < 320; x++) { const d = cl(1 - Math.hypot(320 - x, y) / 110, 0, 1); if (d > 0) pset(x, y, mez(R.pget(x, y), hex('#24160e'), d * 0.75)); }
  // el calendario de sobremesa: el mes (11) y el 23 grande
  rect(14, 64, 80, 134, K); rect(15, 65, 79, 133, hex('#f4f0e4')); rect(15, 65, 79, 78, hex('#c83a2a')); for (let x = 20; x < 76; x += 8) { rect(x, 61, x + 1, 67, hex('#9aa0a8')); }
  R.numero('11', 47, 76, { centro: true, color: hex('#fff4e8'), sombra: false });
  R.numero('23', 47, 116, { tam: 16, centro: true, color: K, sombra: false });
  for (let k = 0; k < 6; k++) rect(20 + k * 9, 122, 25 + k * 9, 126, k === 3 ? hex('#c83a2a') : hex('#c8c0b0'));
  poligono([[14, 134], [80, 134], [86, 140], [20, 140]], hex('#5a3a22'));
  // el cuenco de palomitas, el vaso con pajita, el mando y unas palomitas sueltas
  disco(274, 142, 26, K); disco(274, 142, 25, hex('#c83a2a')); for (let a = 0; a < 6.28; a += 0.35) pset(Math.round(274 + Math.cos(a) * 22), Math.round(142 + Math.sin(a) * 22), hex('#f4f0e4'));
  for (let k = 0; k < 70; k++) { const a = azar(k, 51) * 6.28, r = Math.sqrt(azar(k, 52)) * 19, x = Math.round(274 + Math.cos(a) * r), y = Math.round(142 + Math.sin(a) * r); disco(x, y, 1.6, k % 4 ? hex('#fff6d8') : hex('#f0d070')); pset(x - 1, y - 1, BLANCO); }
  for (const [x, y] of [[236, 120], [244, 170], [210, 160], [300, 108], [190, 140]]) { disco(x, y, 1.6, hex('#fff6d8')); pset(x + 1, y + 1, hex('#d8c090')); }
  disco(238, 62, 12, K); disco(238, 62, 11, hex('#d8e8f0')); disco(238, 62, 8, hex('#7a3a2a')); for (let i = 0; i < 5; i++) pset(234 + i, 58, hex('#c86a5a')); linea(242, 58, 254, 40, K); linea(243, 58, 255, 40, hex('#e8e0d8'));
  rect(126, 140, 176, 152, K); rect(127, 141, 175, 151, hex('#3a3a46')); for (let k = 0; k < 5; k++) { disco(134 + k * 9, 146, 2, K); disco(134 + k * 9, 146, 1.4, k === 0 ? hex('#c83a2a') : hex('#8a8e98')); }
  // la tableta: el marco negro con su brillo
  rect(PANT[0] - 7, PANT[1] - 7, PANT[2] + 7, PANT[3] + 7, K); rect(PANT[0] - 6, PANT[1] - 6, PANT[2] + 6, PANT[3] + 6, hex('#2a2a32')); rect(PANT[0] - 6, PANT[1] - 6, PANT[2] + 6, PANT[1] - 5, hex('#4a4a56'));
  disco(PANT[0] - 3, (PANT[1] + PANT[3]) >> 1, 1.2, hex('#5a5a66'));
  for (let i = 0; i < 90; i++) { const x = PANT[2] + 8 + Math.round(i * 0.1), y = PANT[3] + 8; pset(x, y, hex('#3a2416')); }
};
// la imagen del recibidor congelada, metida en un rectángulo (x0, y0, x1, y1) del lienzo
const congelada = () => fijo('recibidor-congelado', () => p7cuerpo(THAT - 0.05));
const meter = (b, x0, y0, x1, y1) => { const d = R.buf, w = x1 - x0 + 1, h = y1 - y0 + 1; for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) { const sy = Math.min(179, Math.floor((y - y0) * 180 / h)); for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) d[y * 320 + x] = b[sy * 320 + Math.min(319, Math.floor((x - x0) * 320 / w))]; } };
const p8cuerpo = (t, viva = true) => {
  R.copiar(fijo('mesa', fondoMesa));
  meter(congelada(), PANT[0], PANT[1], PANT[2], PANT[3]);
  const play = t > TRAILER;
  if (!play) { velo(PANT[0], PANT[1], PANT[2], PANT[3], K, 0.35); R.poligono([[150, 70], [150, 92], [170, 81]], hex('#f4f4f4')); R.linea(150, 70, 170, 81, K); R.linea(150, 92, 170, 81, K); R.linea(150, 70, 150, 92, K); }
  const pr = cl((t - TRAILER) / 9, 0, 1); R.rect(PANT[0] + 4, PANT[3] - 5, PANT[2] - 4, PANT[3] - 4, hex('#5a5a66')); R.rect(PANT[0] + 4, PANT[3] - 5, PANT[0] + 4 + Math.round((PANT[2] - PANT[0] - 8) * (0.62 + 0.3 * pr)), PANT[3] - 4, hex('#e83a3a'));
  // el brillo que barre el cristal
  { const bx = PANT[0] + ((t * 30) % 220) - 40; for (let y = PANT[1]; y <= PANT[3]; y++) { const x0 = Math.round(bx - (y - PANT[1]) * 0.45); for (let x = Math.max(PANT[0], x0); x <= Math.min(PANT[2], x0 + 14); x++) R.pset(x, y, mez(R.pget(x, y), BLANCO, x - x0 < 3 ? 0.28 : 0.12)); } }
  if (!viva) return;
  // una mano que pulsa la pantalla (entra y sale por abajo a la derecha)
  const m = tramo(t, P8 + 0.2, TRAILER - 0.05) - tramo(t, TRAILER + 0.2, TRAILER + 0.9);
  if (m > 0) T.brazo(R, 300, 196, Math.round(lerp(300, 168, m)), Math.round(lerp(196, 92, m)), '#3a5a9a', -1, { codo: [Math.round(lerp(312, 240, m)), Math.round(lerp(200, 140, m))] });
  // el rotulador que rodea el 23
  const c = tramo(t, NOV - 0.3, NOV + 0.6), sal = tramo(t, NOV + 1.0, NOV + 1.7);
  if (c > 0) { R.recorte([0, 0, 319, 179]); for (let i = 0; i <= Math.round(c * 60); i++) { const a = -1.6 + i / 60 * 6.6, x = Math.round(47 + Math.cos(a) * 20), y = Math.round(108 + Math.sin(a) * 12); R.disco(x, y, 1, hex('#d82a2a')); } R.recorte(null); }
  if (c > 0 && sal < 1) { const a = -1.6 + c * 6.6, x = Math.round(47 + Math.cos(a) * 20 - sal * 40), y = Math.round(108 + Math.sin(a) * 12 + sal * 80);
    T.brazo(R, -24, 196, x - 4, y + 6, '#7a4a3a', 1, { codo: [Math.round(x - 30), Math.round(y + 50)] }); R.linea(x + 2, y + 2, x + 8, y - 6, K); R.linea(x + 3, y + 2, x + 9, y - 6, hex('#d82a2a')); }
  // el gato que asoma la pata y roba una palomita
  const g = tramo(t, P9 - 1.6, P9 - 0.9) - tramo(t, P9 - 0.6, P9 - 0.1);
  if (g > 0) { const gx = Math.round(322 - g * 34), gy = 116, N = hex('#e0943a'), NS = hex('#a8622a'); R.rect(gx + 2, gy - 6, 330, gy + 6, K); R.rect(gx + 3, gy - 5, 330, gy + 5, N); for (let x = gx + 6; x < 330; x += 5) R.rect(x, gy - 5, x + 1, gy + 5, NS); R.disco(gx + 1, gy, 7, K); R.disco(gx + 1, gy, 6, N); R.disco(gx, gy - 1, 3, hex('#f4c070'));
    for (const dy of [-4, 0, 4]) { R.disco(gx - 4, gy + dy, 1.6, hex('#f0b0a8')); } if (g > 0.6) { R.disco(gx - 7, gy + 1, 1.6, hex('#fff6d8')); R.pset(gx - 8, gy, BLANCO); } }
};
const p7 = (t) => {
  const s = tramo(t, THAT, P8 - 0.02);
  if (s <= 0) return p7cuerpo(t);
  p8cuerpo(t, false);
  const x0 = Math.round(lerp(0, PANT[0], s)), y0 = Math.round(lerp(0, PANT[1], s)), x1 = Math.round(lerp(319, PANT[2], s)), y1 = Math.round(lerp(179, PANT[3], s));
  meter(congelada(), x0, y0, x1, y1);
};
const p8 = (t) => p8cuerpo(t);

// ── 9 · la entrada del cine: el 18 de diciembre ────────────────────────────────────────────────────────────────────
const WALKS = @chico:43.58@, DIC = @chico:44.80@;
const COLA = [['senor30', 0], ['senora30', 1], ['chica', 2], ['sudadera', 3], ['clienta', 4]];
const p9 = (t) => {
  const r = T.mundo(R, t, { encuadre: 'nyhoy', camara: 'taquilla', flecha: tramo(t, P9, P10) });
  // la cola que avanza y entra por las puertas
  for (const [k, i] of COLA) { const x0 = 150 + i * 22, x = Math.round(x0 - ((t - P9) * 9) % 22 - 0), entra = x < 132; if (!entra) R.actor(EL[k], x, 160, t, { dir: -1, anda: true, habla: i === 1 && Math.sin(t * 7) > 0.5 }); }
  // el chico cualquiera llega por la acera, enseña su entrada en «December 18th» y entra
  const u = tramo(t, P9 + 0.2, WALKS + 0.4), x = Math.round(lerp(330, 250, u)), v = tramo(t, DIC + 0.6, P10 - 0.2), xx = Math.round(lerp(x, 200, v));
  const ch = R.actor(EL.chico, xx, 162, t, { dir: -1, anda: (u > 0 && u < 1) || (v > 0 && v < 1), sostiene: t > DIC - 0.3 && t < DIC + 1.0 ? true : undefined, sonrisa: t > DIC });
  if (t > DIC - 0.3 && t < DIC + 1.0) { const [hx, hy] = ch.mano; R.rect(hx - 5, hy - 7, hx + 1, hy - 1, K); R.rect(hx - 4, hy - 6, hx, hy - 2, hex('#f8d850')); R.rect(hx - 4, hy - 4, hx, hy - 4, hex('#c83a2a')); }
  // en «December 18th» se enciende el 18 en la marquesina, con su destello
  const e = tramo(t, DIC - 0.1, DIC + 0.3);
  if (e > 0) { R.rect(136, 22, 184, 40, K); R.rect(137, 23, 183, 39, hex('#2a1a24')); for (let x = 138; x < 183; x += 3) { R.pset(x, 24, Math.floor(t * 8 + x) % 2 ? hex('#ffe890') : hex('#a87a30')); R.pset(x, 38, Math.floor(t * 8 + x + 1) % 2 ? hex('#ffe890') : hex('#a87a30')); }
    R.numero('12', 148, 36, { centro: true, color: hex('#ff8a6a'), sombra: false }); R.numero('18', 170, 36, { centro: true, color: hex('#fff4c0'), sombra: false });
    if (e < 1) velo(130, 16, 190, 46, hex('#fff4c0'), 0.6 * (1 - e)); }
};

// ── 10 · la pared de películas y la avalancha ──────────────────────────────────────────────────────────────────────
const DOCENAS = @chico:47.24@, SHOWS = @chico:48.64@, VIENEN = @chico:49.94@;
const ESTANTES = [52, 76, 100, 124];
const COLS_CAJA = ['#c83a2a', '#3a5a9a', '#e8b030', '#3a8a5a', '#7a3a8a', '#2a2a32', '#e86a2a', '#5ab0d8', '#a8a8b0', '#8a2a2a'].map(hex);
const fondoPelis = () => {
  const { rect, pset, disco, linea, poligono } = R;
  // la pared de arriba, tranquila, con la luz de dos focos; y la estantería de madera de lado a lado
  degradado(0, 0, 319, 44, [hex('#4a3a4a'), hex('#5a4858'), hex('#6a5666')]);
  for (const lx of [80, 220]) { rect(lx - 6, 0, lx + 6, 4, K); rect(lx - 5, 1, lx + 5, 3, hex('#9aa0a8')); for (let y = 5; y < 44; y++) for (let x = lx - y; x <= lx + y; x++) if (by(x, y) < 0.25 - y / 260) pset(x, y, mez(R.pget(x, y), hex('#fff0c0'), 0.3)); }
  rect(0, 44, 319, 150, K); tablasH(1, 45, 318, 150, 26, [hex('#8a5a34'), hex('#7a4e2c'), hex('#6a4224'), hex('#4a2e18')], 11);
  for (const y of ESTANTES) { rect(0, y - 22, 319, y - 1, hex('#2a1a14')); }
  for (const y of ESTANTES) { let x = 4; let k = 0; while (x < 314) { const w = 4 + Math.round(azar(k, y) * 3), h = 16 + Math.round(azar(k, y + 1) * 4), c = COLS_CAJA[Math.floor(azar(k, y + 2) * 10)];
      if (azar(k, y + 3) < 0.06) { x += 6; k++; continue; }
      rect(x, y - h, x + w, y - 1, K); rect(x + 1, y - h + 1, x + w - 1, y - 2, c); rect(x + 1, y - h + 1, x + 1, y - 2, mez(c, BLANCO, 0.3)); rect(x + 1, y - h + 3, x + w - 1, y - h + 3, mez(c, BLANCO, 0.5)); pset(x + 2, y - 6, mez(c, K, 0.5)); pset(x + 2, y - 8, mez(c, BLANCO, 0.6)); x += w + 1; k++; }
    rect(0, y, 319, y + 3, K); rect(0, y + 1, 319, y + 2, hex('#a8784a')); rect(0, y + 1, 319, y + 1, hex('#c8986a')); }
  // la escalera de biblioteca apoyada, la tele con su mueble y el suelo de tablas
  linea(260, 46, 276, 150, K); linea(261, 46, 277, 150, hex('#9a6a48')); linea(282, 46, 298, 150, K); linea(283, 46, 299, 150, hex('#9a6a48')); for (let y = 56; y < 150; y += 12) { const f = (y - 46) / 104; rect(Math.round(261 + f * 16), y, Math.round(283 + f * 16), y + 1, hex('#7a4e34')); }
  rect(0, 150, 319, 152, K); tablasH(0, 153, 319, 179, 5, [hex('#9a7048'), hex('#86603c'), hex('#6e4c2e'), hex('#4e3420')], 13);
  rect(20, 128, 64, 151, K); rect(21, 129, 63, 150, hex('#5a3a22')); rect(16, 96, 68, 128, K); rect(17, 97, 67, 127, hex('#2a2a32')); rect(22, 101, 62, 123, hex('#1a2a3a'));
};
const p10 = (t) => {
  R.copiar(fijo('pelis', fondoPelis));
  // la tele con una serie: barras de color que cambian
  { const f = Math.floor(t * 1.5) % 4; for (let x = 22; x <= 62; x++) for (let y = 101; y <= 123; y++) R.pset(x, y, f === 0 ? COLS_CAJA[(x >> 3) % 10] : by(x, y) < 0.5 ? COLS_CAJA[(f * 3 + ((y >> 2) + (x >> 4))) % 10] : hex('#1a2a3a')); }
  const coge = t > DOCENAS - 0.3, u = tramo(t, DOCENAS + 0.2, SHOWS + 0.6);
  // las cajas que caen del estante en avalancha y se amontonan a sus pies
  for (let k = 0; k < 34; k++) { const d = azar(k, 61) * 0.9, f = tramo(t, DOCENAS + 0.1 + d, DOCENAS + 0.6 + d), x0 = 112 + Math.round(azar(k, 62) * 70), y0 = 82 - Math.round(azar(k, 66) * 30);
    const xf = 112 + Math.round(azar(k, 63) * 70), yf = 160 - Math.round(azar(k, 64) * 12) - (k > 20 ? 6 : 0), c = COLS_CAJA[k % 10];
    if (f <= 0) continue; const x = Math.round(lerp(x0, xf, f)), y = Math.round(y0 + (yf - y0) * f * f), hor = f > 0.6 && azar(k, 65) < 0.7;
    if (hor) { R.rect(x - 8, y - 4, x + 8, y, K); R.rect(x - 7, y - 3, x + 7, y - 1, c); R.rect(x - 7, y - 3, x + 7, y - 3, mez(c, BLANCO, 0.4)); } else { R.rect(x - 2, y - 16, x + 3, y, K); R.rect(x - 1, y - 15, x + 2, y - 1, c); R.pset(x, y - 14, mez(c, BLANCO, 0.5)); } }
  const ch = R.actor(EL.chico, 140, 160, t, { dir: 1, sostiene: coge && t < DOCENAS + 1.4 ? [156, 112] : undefined, sorpresa: t > DOCENAS + 0.3, sonrisa: t > VIENEN + 0.4 });
  if (coge && t < DOCENAS + 1.4) { const [hx, hy] = ch.mano; R.rect(hx - 2, hy - 14, hx + 3, hy, K); R.rect(hx - 1, hy - 13, hx + 2, hy - 1, COLS_CAJA[2]); }
  // las que se le quedan encima de los pies (por delante)
  if (u > 0.5) for (let k = 0; k < 9; k++) { const x = 128 + k * 5, y = 162 - (k % 3) * 3, c = COLS_CAJA[(k * 3) % 10]; R.rect(x - 6, y - 4, x + 6, y, K); R.rect(x - 5, y - 3, x + 5, y - 1, c); R.rect(x - 5, y - 3, x + 5, y - 3, mez(c, BLANCO, 0.4)); }
  if (t > VIENEN) { const s = tramo(t, VIENEN, VIENEN + 0.25); R.icono('?', 144, Math.round(116 - s * 6), hex('#fff4c0'), K, 2); }
  // un perro que olisquea las cajas caídas
  { const dx = Math.round(lerp(330, 214, tramo(t, SHOWS, VIENEN))); R.rect(dx, 150, dx + 14, 158, K); R.rect(dx + 1, 151, dx + 13, 157, hex('#c89a5a')); R.rect(dx - 5, 147, dx + 2, 154, K); R.rect(dx - 4, 148, dx + 1, 153, hex('#c89a5a')); R.pset(dx - 3, 150, K); R.rect(dx + 2, 158, dx + 3, 162, K); R.rect(dx + 11, 158, dx + 12, 162, K); R.pset(dx - 5, 151 + (Math.floor(t * 6) % 2), hex('#5a3a24')); R.linea(dx + 14, 151, dx + 17, 147 + (Math.floor(t * 8) % 2), K); }
};

// ── 11 · EL GAG DEL TIMBRE ─────────────────────────────────────────────────────────────────────────────────────────
const DO = @chico:52.46@, NOBODY = @chico:52.74@, INTRO = @chico:54.36@, LEFT = @chico:56.92@;
const MONTON = [
  [['xavier', 140], ['loki', 153], ['namor', 164]],
  [['magneto', 136], ['thor', 148], ['cosa', 158]],
  [['sam', 138], ['johnny', 150], ['ciclope', 160], ['shuri', 170]],
  [['bucky', 134], ['yelena', 146], ['antman', 156], ['gambito', 168]],
  [['steve', 136], ['sue', 147], ['reed', 157], ['mistica', 167]],
];
const p11 = (t) => {
  const ab = tramo(t, NOBODY, NOBODY + 0.4), o = { encuadre: 'jardin', camara: 'porche', luz: 'tarde', puerta: ab };
  const r = T.casa(R, t, o);
  // detrás de la puerta, el montón de héroes (recortado al hueco que deja la puerta)
  if (ab > 0 && r.hueco) { const golpe = tramo(t, INTRO - 0.1, INTRO + 0.2), sal = golpe > 0 && golpe < 1 ? Math.round(Math.sin(golpe * Math.PI) * 4) : 0;
    MONTON.forEach((fila, j) => fila.forEach(([k, x], i) => { const s = 100 + j * 8 + (j >= 3 ? sal : 0); actorEsc(EL[k], x - 12 + (j >= 3 ? Math.round(golpe * 2) : 0), s - 40, 1, t, { dir: (i + j) % 2 ? -1 : 1, sonrisa: true, sorpresa: golpe > 0 && golpe < 1, habla: t > INTRO + 0.3 && Math.sin(t * 8 + i + j) > 0.3, dedo: t > INTRO + 0.3 && (i + j) % 3 === 0 }, null, r.hueco); })); }
  // Atom llega con el ramo, llama de un salto, se asusta y sale corriendo
  const lleg = tramo(t, P11 - 0.05, DO - 0.5), huye = tramo(t, INTRO + 0.6, LEFT + 0.6), ax = huye > 0 ? Math.round(lerp(176, -30, huye)) : Math.round(lerp(30, 176, lleg));
  const sj = tramo(t, DO - 0.4, DO), bj = tramo(t, DO, DO + 0.35), salto = Math.round(Math.sin(Math.min(1, (t - (DO - 0.4)) / 0.75) * Math.PI) * 22 * (t > DO - 0.4 && t < DO + 0.35 ? 1 : 0));
  const asus = t > INTRO - 0.1 && huye < 0.05;
  const pose = huye > 0 || (lleg > 0 && lleg < 1) ? 'camina' : t > DO - 0.4 && t < DO + 0.35 ? 'senala' : 'sostiene';
  const a = AT.atom(R, ax, 150 - salto, t, { pose, dir: huye > 0 ? -1 : 1, cara: asus || huye > 0 ? 'sorpresa' : 'sonrisa' });
  // el ramo en la mano (hasta que se le cae)
  const cae = tramo(t, INTRO, INTRO + 0.7);
  if (cae <= 0 && pose !== 'senala') { const [hx, hy] = a.mano; ramo(hx, hy); }
  else if (cae > 0) { const fx = Math.round(178 + cae * 10), fy = Math.round(118 + cae * cae * 30); ramo(fx, fy, cae); }
  T.casaDelante(R, t, o);
};
const ramo = (x, y, cae = 0) => { x = Math.round(x); y = Math.round(y); R.linea(x, y, x, y + 7, hex('#3a7a3a')); R.linea(x + 1, y, x + 2, y + 6, hex('#3a7a3a')); R.rect(x - 1, y + 3, x + 3, y + 5, hex('#f4ece4'));
  for (const [dx, dy, c] of [[-2, -2, '#e83a5a'], [1, -3, '#f0d040'], [3, -1, '#e85ab0'], [-1, 0, '#f4f4f4'], [2, 1, '#e83a5a']]) { R.disco(x + dx, y + dy, 1.4, hex(c)); }
  if (cae > 0.3) for (let k = 0; k < 3; k++) R.pset(x - 6 + k * 6, y - 4 - k, hex('#e85ab0')); };

// ── 12 · detrás del columpio, de cerca: la libreta de Atom ─────────────────────────────────────────────────────────
const SHOWN = @chico:59.86@, RUMOR = @chico:61.58@, SPOIL = @chico:62.28@;
const fondoColumpio = () => {
  const { rect, pset, disco, linea, poligono } = R;
  degradado(0, 0, 319, 104, [hex('#4a4a8a'), hex('#7a5a9a'), hex('#c86a7a'), hex('#e8906a'), hex('#f8b878'), hex('#fcd8a0')]);
  disco(206, 92, 10, hex('#fff0c0')); disco(206, 92, 8, hex('#fff8e0'));
  for (let x = 0; x < 320; x++) { const yh = Math.round(96 + Math.sin(x * 0.025) * 4); for (let y = yh; y <= 112; y++) pset(x, y, y - yh < 3 ? hex('#7a6a8a') : hex('#5e5a7a')); }
  for (let y = 108; y <= 128; y++) for (let x = 0; x < 320; x++) { const sx = Math.round((x - 160) * (y - 90) / 30); pset(x, y, ((sx % 6) + 6) % 6 < 2 ? hex('#b0803e') : hex('#d8a858')); }
  // la casa a lo lejos a la derecha, con las ventanas llenas de siluetas de héroes
  rect(236, 76, 319, 124, K); rect(237, 77, 319, 124, hex('#e8dcc8')); for (let y = 79; y < 124; y += 3) rect(237, y, 319, y, hex('#c0b4a0'));
  poligono([[230, 76], [278, 56], [320, 70], [320, 76]], hex('#5a3a2a')); linea(230, 76, 278, 56, K);
  rect(236, 106, 319, 110, hex('#9aa0a8'));
  for (const wx of [246, 270, 294]) { rect(wx, 84, wx + 16, 102, K); rect(wx + 1, 85, wx + 15, 101, hex('#ffd890')); }
  // la valla, el césped y la hierba
  for (let x = 0; x < 320; x += 6) { rect(x, 118, x + 3, 132, K); rect(x + 1, 119, x + 2, 132, hex('#e8e0d4')); }
  rect(0, 122, 319, 123, hex('#bcb0a8')); rect(0, 128, 319, 129, hex('#bcb0a8'));
  for (let y = 132; y < 180; y++) for (let x = 0; x < 320; x++) { let c = (Math.floor((x + y * 0.5) / 26) % 2) ? hex('#5a8a3a') : hex('#4e7e34'); if (azar(x, y * 17) < 0.1) c = hex('#3e6a2a'); if (azar(x * 3, y) < 0.01) c = hex('#f0d040'); pset(x, y, c); }
  // el tronco del roble, grande, con su corteza y la hiedra
  for (let y = 0; y < 170; y++) { const w = 34 + Math.max(0, Math.round((y - 140) * 0.8)); for (let x = 20 - Math.max(0, Math.round((y - 150) * 0.6)); x < 20 + w; x++) { const u = (x - 20) / w; let c = u < 0.2 ? hex('#806048') : u > 0.75 ? hex('#3a2a1e') : hex('#5e4434'); if (((x * 3 + (y >> 1)) % 7) === 0) c = hex('#2a1e16'); if (azar(x, y) < 0.05) c = hex('#9a7a5a'); pset(x, y, c); } }
  for (let k = 0; k < 40; k++) { const y = 20 + k * 3.5, x = Math.round(28 + Math.sin(k * 0.7) * 6); disco(x, Math.round(y), 2, k % 2 ? hex('#3a7a2a') : hex('#5a9a3a')); }
  // la rama de la que cuelga el columpio, arriba (por debajo de la barra del año)
  for (let x = 50; x < 200; x++) { const y = Math.round(26 + (x - 50) * 0.04); rect(x, y, x, y + 5, x % 9 === 0 ? hex('#2a1e16') : hex('#5e4434')); pset(x, y, hex('#806048')); }
};
const p12 = (t) => {
  R.copiar(fijo('columpio', fondoColumpio));
  nubes(t, [[40, 40, 44, 2], [220, 30, 30, 2]], [hex('#8a5a8a'), hex('#d888a0'), hex('#fcc8b0')], [56, 22, 319, 96]);
  nubes(t, [[150, 64, 26, 4.2], [300, 70, 22, 4.2]], [hex('#a8687a'), hex('#e8a090'), hex('#fcd8b0')], [56, 22, 319, 96]);
  pajaros(t, 3, 50, 12, hex('#3a2a3a'), 11, 250);
  // las siluetas que se mueven en las ventanas de la casa
  R.recorte([236, 84, 319, 102]); for (let k = 0; k < 6; k++) { const x = Math.round(248 + k * 12 + Math.sin(t * 1.3 + k * 2) * 3); R.disco(x, 92, 3, hex('#7a5a4a')); R.rect(x - 4, 95, x + 4, 102, hex('#7a5a4a')); } R.recorte(null);
  // el columpio que se mece con el empujón de Atom
  const sw = Math.sin(t * 2.1) * 3 * (1 - tramo(t, SPOIL, SPOIL + 1));
  const L = [92, 148], ty = 150, tx = Math.round(sw);
  for (const lx of L) { R.linea(lx, 30, lx + tx, ty, K); R.linea(lx + 1, 30, lx + 1 + tx, ty, hex('#d4bc8a')); for (let y = 34; y < ty; y += 4) R.pset(lx + Math.round(tx * (y - 30) / (ty - 30)), y, hex('#8a7450')); }
  // Atom detrás de la tabla, con la libreta abierta
  const abre = tramo(t, P12 + 0.2, P12 + 0.6), cierra = tramo(t, SPOIL, SPOIL + 0.4), guino = t > SPOIL + 0.4;
  R.rect(80 + tx, ty, 160 + tx, ty + 6, K); R.rect(81 + tx, ty + 1, 159 + tx, ty + 5, hex('#8a5a34')); R.rect(81 + tx, ty + 1, 159 + tx, ty + 1, hex('#b07a50')); for (let x = 86; x < 159; x += 11) R.pset(x + tx, ty + 3, hex('#5a3a22'));
  const a = AT.atom(R, 104 + tx, ty + 1, t, { pose: guino ? 'saluda' : 'sostiene', dir: 1, cara: guino ? 'guino' : t > RUMOR ? 'sorpresa' : 'sonrisa', habla: t < SPOIL ? 0.5 + 0.5 * Math.sin(t * 9) : 0 });
  for (let x = 82; x < 160; x++) for (let y = ty + 7; y < ty + 10; y++) if (by(x, y) < 0.4) R.pset(x + tx, y, mez(R.pget(x + tx, y), K, 0.4));
  if (!guino) { const [hx, hy] = a.mano, w = Math.round(lerp(12, 46, abre * (1 - cierra))), x0 = Math.round(hx + 1), y0 = Math.round(hy - 26);
    R.rect(x0, y0, x0 + w, y0 + 26, K); R.rect(x0 + 1, y0 + 1, x0 + w - 1, y0 + 25, hex('#f8f4e8')); R.rect(x0 + 1, y0 + 25, x0 + w - 1, y0 + 25, hex('#c8c0b0'));
    if (w > 34) { R.rect(x0 + (w >> 1), y0 + 1, x0 + (w >> 1), y0 + 25, hex('#a8a090')); for (let y = y0 + 4; y < y0 + 24; y += 3) { R.rect(x0 + 3, y, x0 + (w >> 1) - 3, y, hex('#c8d4e8')); R.rect(x0 + (w >> 1) + 3, y, x0 + w - 3, y, hex('#c8d4e8')); } for (let k = 0; k < 5; k++) R.pset(x0 + (w >> 1), y0 + 3 + k * 5, K); }
    else R.rect(x0 + 1, y0 + 1, x0 + w - 1, y0 + 5, hex('#c83a2a'));
    if (w > 34 && t > SHOWN - 0.1) T.visto(R, x0 + 4, y0 + 6, 2);
    if (w > 34 && t > RUMOR - 0.1) R.icono('?', x0 + (w >> 1) + 5, y0 + 6, hex('#c83a2a'), hex('#f8f4e8'), 2);
    if (t > SHOWN - 0.4 && t < RUMOR + 0.4) { const p = t < RUMOR - 0.4 ? [x0 + 8, y0 + 10] : [x0 + (w >> 1) + 8, y0 + 10]; R.linea(p[0], p[1], p[0] + 6, p[1] - 8, K); R.pset(p[0], p[1], hex('#3a3a46')); } }
  // luciérnagas que empiezan a encenderse y la hierba alta de delante
  for (let k = 0; k < 7; k++) { const on = Math.sin(t * 2.3 + k * 1.9) > 0.5 && t > SPOIL - 1.5; if (!on) continue; R.pset(Math.round(180 + azar(k, 71) * 120 + Math.sin(t + k) * 6), Math.round(120 + azar(k, 72) * 40 + Math.cos(t * 0.8 + k) * 4), hex('#f8ff9a')); }
  for (let k = 0; k < 30; k++) { const x = Math.round(azar(k, 81) * 318), hh = 6 + Math.round(azar(k, 82) * 8), s = Math.sin(t * 2 + x * 0.05) * 2; for (let j = 0; j < hh; j++) R.pset(Math.round(x + s * j / hh), 179 - j, j > hh - 3 ? hex('#7aa848') : hex('#3e6a2a')); }
  
};

const efectos = [[DOOMSDAY, 'trueno'], [HEROES, 'brillo'], [UNIV, 'brillo'], [UNA, 'boom'], [QUIEN, 'brillo'],
  [P3 + 1.4, 'motor'], [PARENTS + 1.75, 'puerta'], [NOCHES, 'claxon'], [CUATRO + 0.3, 'zumbido'], [FLASH, 'flash'],
  [ROCA, 'golpecito'], [ROGERS + 0.5, 'palmada'], [TODOS, 'vapor'], [ASK, 'pop'], [SUPER, 'pop'], [TRAILER, 'tic'], [NOV, 'lapiz'],
  [DIC, 'campana'], [DOCENAS + 0.2, 'avalancha'], [VIENEN, 'pop'], [DO, 'timbre'], [NOBODY, 'puerta'], [INTRO, 'boing'], [INTRO + 0.7, 'pasos'],
  [P12 + 0.25, 'papel'], [SHOWN, 'lapiz'], [RUMOR, 'lapiz'], [SPOIL + 0.4, 'papel']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11], [P12, p12]], { efectos, año: 2026 });
'''))

# ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
E['qe-doom'] = ('El villano', '''// QE-DOOM (frases 4–5), 2026 (el recuerdo de Franklin, 2025). Once planos:
// 1. Doomstadt de noche con niebla verde: los vecinos con farol cruzan la calle; en «Doom» suena la campana de la torre,
//    el balcón se enciende y aparece la silueta; los vecinos miran arriba y se van deprisa;
// 2. la plaza de día: «a sorcerer» cruza el cielo una chispa verde; en «rules Latveria» los robots de las ventanas se
//    giran y encienden los ojos; la niña corre a esconderse tras su madre en «small»;
// 3. la sala del trono vacía: una bruja cruza con su vela; las chispas verdes forman sobre el trono un planeta con el
//    828 («Fantastic Four universe») que en «familiar» se convierte en la máscara;
// 4. la sala de las pantallas: la bruja teclea; en «played by» sale un casco rojo y dorado; en «Iron Man» le brillan los
//    ojos; en «11 years» el 11 y la regla de once marcas; al final, la máscara verde en la pantalla pequeña;
// 5. el plató: la fila de sillas de director (sin letras) con la capa verde en la última y el casco rojo en su asiento;
//    la ayudante de vestuario llega, lo coge en «isn't a version» y en «Tony Stark» sale la «X»; un foco se enciende;
// 6. el puzle en la mesa: una mano pone la última pieza (el ojo) en «Victor von Doom» y los ojos se encienden; en «in
//    pieces» el puzle salta en pedazos;
// 7. RECUERDO (marco verde): el cuarto de Franklin de noche; en «a hand» entra un brazo de capa verde con la mano de
//    metal; en «green cloak» la capa barre la izquierda; Franklin le tiende los brazos y ríe;
// 8. RECUERDOS dobles: el búnker (la voz: la luz verde se lleva a Banner y deja el símbolo) y las ruinas (en «wakes»
//    se enciende el hueco y la bruja escarlata abre los ojos);
// 9. la ventisca: Thor carga con el martillo de luz y en «stopping» el golpe se para ante dos dedos de Doom; en
//    «fingers» la onda lo echa atrás;
// 10. GOLPE «escalera»: la escalera de piedra del castillo; Doom aparece en el arco y en «walks down» baja entre las
//    brujas con sus faroles; en «stolen lives» levanta la mano y la luz verde late;
// 11. el balcón de noche, Doom al doble: en «give them back» tiende la mano; en «act with his eyes» se le encienden los
//    ojos tras la máscara.''', AYUDAS + _en('qe-doom', r'''
const D2 = @doom:5.64@, D3 = @doom:10.96@, D4 = @doom:15.82@, D5 = @doom:20.96@, D6 = @doom:27.14@;
const D7 = @escalera:32.30@, D8 = @escalera:36.46@, D9 = @escalera:40.84@, D10 = @escalera:46.24@, D11 = @escalera:52.54@;
const VERDEL = hex('#8affc0');
// niebla verde tramada que se arrastra entre y0 e y1
const niebla = (t, y0, y1, a, col = hex('#5ad89a')) => { for (let y = y0; y <= y1; y++) { const fy = (y - y0) / (y1 - y0); for (let x = 0; x < 320; x++) { const n = 0.5 + 0.5 * Math.sin(x * 0.045 + t * 0.5 + Math.sin(y * 0.3 + x * 0.013 - t * 0.35) * 1.8); if (by(x, y) < n * fy * a) R.pset(x, y, mez(R.pget(x, y), col, 0.3)); } } };
// un dibujo que aparece o se va tramado (m 0–1), pasado por BUFA dentro de bb
const disolver = (f, m, bb) => { if (m <= 0) return; const [x0, y0, x1, y1] = bb; R.recorte(null); for (let y = y0; y <= y1; y++) BUFA.fill(0, y * 320 + x0, y * 320 + x1 + 1); const prev = R.usar(BUFA); f(); R.usar(prev); const d = R.buf;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const c = BUFA[y * 320 + x]; if (c && by(x, y) < m) d[y * 320 + x] = c; } };
const farol = (x, y, t) => { x = Math.round(x); y = Math.round(y); R.rect(x - 2, y, x + 2, y + 6, K); R.rect(x - 1, y + 1, x + 1, y + 5, Math.sin(t * 11 + x) > -0.6 ? hex('#ffd860') : hex('#f0a040')); R.pset(x, y - 1, K);
  for (let a = 0; a < 6.28; a += 0.5) { const px = Math.round(x + Math.cos(a) * 5), py = Math.round(y + 3 + Math.sin(a) * 4); R.pset(px, py, mez(R.pget(px, py), hex('#ffe8a0'), 0.35)); } };

// ── 1 · Doomstadt de noche, con niebla verde ───────────────────────────────────────────────────────────────────────
const DOOM = @doom:4.06@;
const d1 = (t) => {
  const o = { encuadre: 'doomstadt' }; T.castillo(R, t, o);
  const f = tramo(t, DOOM - 0.15, DOOM + 0.25);
  if (f > 0) { const lat = 0.75 + 0.25 * Math.sin(t * 5);
    for (let y = 36; y <= 70; y++) for (let x = 140; x <= 180; x++) { const d = Math.hypot((x - 160) / 18, (y - 52) / 15); if (d < 1 && by(x, y) < (1 - d) * f * lat) R.pset(x, y, mez(R.pget(x, y), VERDEL, 0.5)); }
    const sx = 157; R.rect(sx, 52, sx + 5, 59, K); R.poligono([[sx - 1, 60], [sx + 6, 60], [sx + 5, 53], [sx, 53]], hex('#1e4a2a')); R.disco(sx + 2, 50, 2.2, K); R.disco(sx + 3, 50, 1.4, hex('#7a8088')); R.pset(sx + 2, 50, VERDE); R.pset(sx + 4, 50, VERDE); }
  // los vecinos con farol: miran arriba en «Doom» y se van deprisa
  const mira = t > DOOM && t < DOOM + 0.9, vete = tramo(t, DOOM + 0.9, D2 + 0.3);
  const hx = vete > 0 ? Math.round(lerp(112, -20, vete)) : Math.round(lerp(36, 112, tramo(t, 0.1, DOOM - 0.3)));
  const h = R.actor(EL.romaniVD, hx, 170, t, { dir: vete > 0 ? -1 : 1, anda: (hx > 36 && hx < 112) || (vete > 0 && vete < 1), sorpresa: mira, sostiene: true }); farol(h.mano[0], h.mano[1] - 2, t);
  const mx = vete > 0 ? Math.round(lerp(212, 340, vete)) : Math.round(lerp(300, 212, tramo(t, 0.3, DOOM - 0.4)));
  const m = R.actor(EL.romaniMujerVD, mx, 170, t, { dir: vete > 0 ? 1 : -1, anda: (mx > 212 && mx < 300 && vete === 0) || (vete > 0 && vete < 1), sorpresa: mira, sostiene: true }); farol(m.mano[0], m.mano[1] - 2, t);
  R.actor(EL.valeriaNinaVD, mx + (vete > 0 ? -14 : 14), 170, t, { dir: vete > 0 ? 1 : -1, anda: (mx > 212 && mx < 300 && vete === 0) || (vete > 0 && vete < 1), sorpresa: mira, dedo: mira });
  R.actor(EL.soldadoVD, 176, 168, t, { dir: mira ? 1 : -1, quieto: !mira, sorpresa: mira });
  niebla(t, 116, 179, 0.62);
  T.castilloDelante(R, t, o);
};

// ── 2 · la plaza: los robots se giran ──────────────────────────────────────────────────────────────────────────────
const BRUJO = @doom:5.78@, RULES = @doom:8.02@, SMALL = @doom:9.14@;
const d2 = (t) => {
  const nx = Math.round(t < SMALL - 0.3 ? 150 + Math.sin((t - D2) * 1.8) * 46 : lerp(150 + Math.sin((SMALL - 0.3 - D2) * 1.8) * 46, 92, tramo(t, SMALL - 0.3, SMALL + 0.5)));
  const o = { encuadre: 'doomstadt', camara: 'plaza', robots: tramo(t, RULES - 0.2, RULES + 0.4), mira: nx + 7 }; T.castillo(R, t, o);
  // la chispa verde del hechicero que cruza el cielo, con su estela
  const c = tramo(t, BRUJO - 0.1, BRUJO + 1.6);
  if (c > 0 && c < 1) for (let k = 0; k < 14; k++) { const u = Math.max(0, c - k * 0.012), x = Math.round(lerp(270, 30, u)), y = Math.round(54 - Math.sin(u * Math.PI) * 28); if (y < 24) continue; R.disco(x, y, Math.max(0.6, 2.6 - k * 0.18), k ? mez(VERDE, BLANCO, 0) : BLANCO); }
  const quietos = t > RULES - 0.1;
  const pan = R.actor(EL.romaniMujerVD, 84, 156, t, { dir: 1, sostiene: !quietos || t > RULES + 1.2 ? true : undefined, sorpresa: quietos && t < RULES + 1.2 });
  if (pan && (!quietos || t > RULES + 1.2)) { const [px, py] = pan.mano; R.rect(px - 2, py - 4, px + 6, py, K); R.rect(px - 1, py - 3, px + 5, py - 1, hex('#c88a4a')); R.rect(px, py - 3, px + 4, py - 3, hex('#e8b070')); }
  R.actor(EL.valeriaNinaVD, nx, 156, t, { dir: t < SMALL - 0.3 ? (Math.cos((t - D2) * 1.8) > 0 ? 1 : -1) : -1, anda: t < SMALL + 0.5, sonrisa: t < RULES, sorpresa: t > RULES && t < SMALL + 0.6 });
  R.actor(EL.borisVD, 212, 154, t, { dir: -1, habla: t < RULES && Math.sin(t * 6) > 0.2, sorpresa: quietos && t < RULES + 1.0, dedo: t > RULES + 1.0 && t < SMALL + 0.4 });
  const sx = Math.round(lerp(300, 236, tramo(t, D2 + 0.2, RULES - 0.4)));
  R.actor(EL.soldadoVD, sx, 158, t, { dir: -1, anda: sx > 236 });
  T.castilloDelante(R, t, o);
};

// ── 3 · la sala del trono: el planeta 828 y la máscara ─────────────────────────────────────────────────────────────
const FF = @doom:11.64@, UNIVERSO = @doom:12.52@, FACE = @doom:13.94@, FAMILIAR = @doom:14.52@;
const planeta = (cx, cy, r, t, a) => { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const q = (x * x + y * y) / (r * r); if (q > 1) continue; if (by(cx + x, cy + y) > a) continue;
  const z = Math.sqrt(1 - q), lon = Math.atan2(x / r, z) + t * 0.9, lat = Math.asin(y / r), tierra = Math.sin(lon * 3) * Math.cos(lat * 2.5) + Math.sin(lon * 5 + lat * 4) * 0.5 > 0.35;
  const l = z * 0.8 + (x < 0 ? 0.2 : 0); R.pset(cx + x, cy + y, q > 0.86 ? VERDEL : tierra ? (l > 0.6 ? hex('#8ae8a0') : hex('#4aa86a')) : (l > 0.6 ? hex('#2a6a5a') : hex('#1a4a40'))); } };
const d3 = (t) => {
  const o = { encuadre: 'trono' }; T.castillo(R, t, o);
  // los braseros que se avivan en verde
  for (const bx of [116, 204]) for (let k = 0; k < 6; k++) { const f = (t * 2.2 + k / 6) % 1, x = Math.round(bx + Math.sin(t * 7 + k * 2) * 3 * (1 - f)), y = Math.round(116 - f * 16); R.pset(x, y, f < 0.4 ? hex('#d8ffe0') : VERDE); if (f < 0.6) R.pset(x + 1, y, VERDEL); }
  // las chispas que giran hacia el centro y forman el planeta; luego, la máscara
  const g = tramo(t, FF - 0.5, FF + 0.4), mm = tramo(t, FACE - 0.1, FAMILIAR + 0.1), cx = 160, cy = 80;
  if (t > D3 + 0.2 && g < 1) for (let k = 0; k < 20; k++) { const a = k * 0.314 + t * 3, rr = 60 * (1 - g) + 14; R.pset(Math.round(cx + Math.cos(a) * rr), Math.round(cy + Math.sin(a) * rr * 0.55), k % 3 ? VERDE : VERDEL); }
  if (g > 0 && mm < 1) { for (let a = 0; a < 6.28; a += 0.08) { const rr = 18 + Math.sin(a * 5 + t * 4) * 1.5; R.pset(Math.round(cx + Math.cos(a) * rr), Math.round(cy + Math.sin(a) * rr), mez(R.pget(Math.round(cx + Math.cos(a) * rr), Math.round(cy + Math.sin(a) * rr)), VERDE, 0.5)); } planeta(cx, cy, 13, t, g * (1 - mm)); }
  const n = tramo(t, UNIVERSO - 0.3, UNIVERSO + 0.1) * (1 - mm); if (n > 0) { R.rect(cx - 14, 56, cx + 14, 64, K); R.numero('828', cx, 64, { centro: true, color: n > 0.5 ? VERDEL : VERDE, sombra: false }); }
  disolver(() => T.e_mascara(R, cx, cy + 10, 3, { capucha: true, ojos: tramo(t, FAMILIAR - 0.1, FAMILIAR + 0.3), brillo: ((t * 0.5) % 1.6) - 0.3 }), mm, [cx - 22, cy - 26, cx + 22, cy + 26]);
  // la bruja que cruza la sala con su vela y se para ante el trono
  const u = tramo(t, D3 + 0.1, FACE - 0.3), bx = Math.round(lerp(54, 90, u));
  const b = R.actor(QE.brujaQE, bx, 150, t, { dir: 1, anda: u > 0 && u < 1, sostiene: true }); const [vx, vy] = b.mano; R.rect(vx, vy - 5, vx + 1, vy, hex('#f4ece0')); R.pset(vx, vy - 6 - (Math.floor(t * 9) % 2), hex('#ffd860')); R.pset(vx + 1, vy - 7, hex('#fff4c0'));
  T.castilloDelante(R, t, o);
};

// ── 4 · las pantallas: el casco rojo y dorado, el 11 ───────────────────────────────────────────────────────────────
const PLAYED = @doom:16.52@, IRON = @doom:19.00@, ONCE = @doom:19.88@;
const ROJO = hex('#b8282a'), ROJOS = hex('#7a1a1e'), ROJOL = hex('#e85a4a'), ORO = hex('#e8b830'), OROS = hex('#a87a18'), OROL = hex('#fce07a');
const casco = (cx, cy, t, ojos) => { const { rect, disco, poligono, pset, linea } = R;
  disco(cx, cy - 6, 17, K); rect(cx - 17, cy - 6, cx + 17, cy + 16, K); disco(cx, cy - 6, 16, ROJO); rect(cx - 16, cy - 6, cx + 16, cy + 15, ROJO);
  disco(cx - 6, cy - 14, 6, ROJOL); rect(cx + 10, cy - 10, cx + 15, cy + 14, ROJOS);
  poligono([[cx - 12, cy - 12], [cx + 12, cy - 12], [cx + 13, cy + 6], [cx + 6, cy + 16], [cx - 6, cy + 16], [cx - 13, cy + 6]], K);
  poligono([[cx - 11, cy - 11], [cx + 11, cy - 11], [cx + 12, cy + 5], [cx + 5, cy + 15], [cx - 5, cy + 15], [cx - 12, cy + 5]], ORO);
  poligono([[cx + 4, cy - 11], [cx + 11, cy - 11], [cx + 12, cy + 5], [cx + 5, cy + 15], [cx + 2, cy + 15]], OROS); rect(cx - 9, cy - 10, cx - 7, cy + 2, OROL);
  const e = ojos ? (Math.sin(t * 8) > -0.5 ? hex('#e8ffff') : hex('#9af0ff')) : hex('#3a3040');
  rect(cx - 9, cy - 3, cx - 2, cy - 1, K); rect(cx + 2, cy - 3, cx + 9, cy - 1, K); rect(cx - 8, cy - 2, cx - 3, cy - 2, e); rect(cx + 3, cy - 2, cx + 8, cy - 2, e);
  rect(cx - 5, cy + 9, cx + 5, cy + 9, OROS); rect(cx - 1, cy - 11, cx + 1, cy + 6, OROS);
  if (ojos) for (const sx of [-6, 6]) for (let i = 1; i < 5; i++) { pset(cx + sx - i * 2, cy - 2, mez(R.pget(cx + sx - i * 2, cy - 2), hex('#c8ffff'), 0.5 - i * 0.1)); pset(cx + sx + i * 2, cy - 2, mez(R.pget(cx + sx + i * 2, cy - 2), hex('#c8ffff'), 0.5 - i * 0.1)); } };
const d4 = (t) => {
  const pant = [0, ...(t > PLAYED + 0.4 ? [1, 2] : []), ...(t > IRON ? [3, 4] : []), ...(t > ONCE - 0.3 ? [5] : [])];
  const o = { encuadre: 'trono', camara: 'enemigos', pantallas: pant }; T.castillo(R, t, o);
  const sale = tramo(t, PLAYED - 0.2, PLAYED + 0.3);
  if (sale > 0) disolver(() => casco(160, 66, t, t > IRON), sale, [130, 40, 190, 94]);
  else { R.recorte([110, 30, 210, 100]); for (let k = 0; k < 30; k++) { const y = 30 + ((k * 7 + Math.floor(t * 40)) % 70); R.linea(110, y, 210, y, hex('#2a4a3a')); } R.recorte(null); }
  if (t > PLAYED + 0.4) { // el guantelete y el disco del pecho que late
    const gx = 71, gy = 48; R.rect(gx - 7, gy + 8, gx + 7, gy + 13, K); R.rect(gx - 6, gy + 9, gx + 6, gy + 12, ORO); R.rect(gx - 6, gy + 9, gx + 6, gy + 9, OROL);
    for (let k = 0; k < 4; k++) { const fx = gx - 7 + k * 4, fy = gy - 12 + (k === 0 || k === 3 ? 2 : 0); R.rect(fx, fy, fx + 3, gy - 2, K); R.rect(fx + 1, fy + 1, fx + 2, gy - 3, ROJO); R.rect(fx + 1, fy + 1, fx + 1, gy - 3, ROJOL); R.rect(fx + 1, gy - 6, fx + 2, gy - 5, ORO); }
    R.rect(gx - 8, gy - 3, gx + 8, gy + 8, K); R.rect(gx - 7, gy - 2, gx + 7, gy + 7, ROJO); R.rect(gx + 4, gy - 2, gx + 7, gy + 7, ROJOS); R.rect(gx - 7, gy - 2, gx + 7, gy - 2, ROJOL);
    R.poligono([[gx + 8, gy + 4], [gx + 14, gy - 3], [gx + 15, gy], [gx + 9, gy + 7]], K); R.poligono([[gx + 8, gy + 4], [gx + 13, gy - 2], [gx + 14, gy], [gx + 9, gy + 6]], ROJO);
    R.disco(gx, gy + 2, 2.5, K); R.disco(gx, gy + 2, 1.8, hex('#e8ffff'));
    const p = 0.7 + 0.3 * Math.sin(t * 6); R.disco(71, 84, 11, K); R.disco(71, 84, 10, hex('#3a4450')); R.disco(71, 84, 7, mez(hex('#5ad8ff'), BLANCO, p * 0.6)); R.disco(71, 84, 3, BLANCO); }
  if (t > ONCE - 0.1) { R.numero('11', 246, 54, { tam: 16, centro: true, color: hex('#fce07a') }); }
  if (t > ONCE - 0.3) { const n = Math.round(11 * tramo(t, ONCE - 0.3, ONCE + 0.6)); for (let k = 0; k < 11; k++) R.rect(115 + k * 9, 110, 120 + k * 9, 116, k < n ? ORO : hex('#3a3040')); }
  if (t > ONCE + 0.5) disolver(() => T.e_mascara(R, 246, 86, 2, { capucha: true, ojos: 1 }), tramo(t, ONCE + 0.5, ONCE + 0.9), [226, 70, 266, 99]);
  const tecla = Math.floor(t * 5) % 2 === 0 && t < IRON + 0.5;
  R.actor(QE.brujaQE, 104, 152, t, { dir: 1, dedo: tecla, sostiene: !tecla && t > IRON + 0.5 ? undefined : undefined });
  R.actor(QE.brujaQE, 228, 152, t, { dir: -1, dedo: t > PLAYED && t < PLAYED + 0.8 });
  T.castilloDelante(R, t, o);
};

// ── 5 · el plató: las sillas de director y el casco que no es ──────────────────────────────────────────────────────
const HEAD = @doom:22.38@, ISNT = @doom:25.50@, TONY = @doom:26.42@;
const SILLAS = [[44, hex('#2e3e7a')], [92, hex('#a83a2a')], [140, hex('#4a4a56')], [188, hex('#7a2a4a')], [236, hex('#1e4a2a')]];
const silla = (x, lona) => { const { rect, linea, pset } = R, M = hex('#c8a070'), MS = hex('#8a6a44');
  linea(x + 2, 166, x + 26, 142, K); linea(x + 26, 166, x + 2, 142, K); linea(x + 3, 166, x + 26, 143, M); linea(x + 25, 166, x + 2, 143, MS);
  rect(x, 140, x + 28, 143, K); rect(x + 1, 141, x + 27, 142, lona); rect(x + 1, 141, x + 27, 141, mez(lona, BLANCO, 0.3));
  for (const lx of [x + 1, x + 26]) { rect(lx, 112, lx + 2, 167, K); rect(lx + 1, 113, lx + 1, 166, M); }
  rect(x - 1, 128, x + 29, 130, K); rect(x, 129, x + 28, 129, M);
  rect(x + 1, 114, x + 27, 125, K); rect(x + 2, 115, x + 26, 124, lona); rect(x + 2, 115, x + 26, 115, mez(lona, BLANCO, 0.35)); rect(x + 2, 123, x + 26, 124, mez(lona, K, 0.3));
  for (let i = 4; i < 24; i += 3) pset(x + 2 + i, 119, mez(lona, BLANCO, 0.18)); };
const fondoPlato = () => {
  const { rect, pset, disco, linea, poligono } = R;
  // el telón negro con sus pliegues, el panel verde con marcas de seguimiento y el suelo de hormigón con cinta
  for (let y = 0; y < 116; y++) for (let x = 0; x < 320; x++) { const p = 0.5 + 0.5 * Math.sin(x * 0.42 + Math.sin(x * 0.05) * 2); pset(x, y, p > 0.75 ? hex('#3a3442') : p > 0.35 ? hex('#2a2632') : hex('#1c1a24')); }
  for (let y = 0; y < 60; y++) for (let x = 240; x < 320; x++) pset(x, y, mez(R.pget(x, y), hex('#14121a'), cl(1 - Math.hypot(320 - x, y) / 90, 0, 1) * 0.8));
  rect(8, 30, 96, 116, K); rect(9, 31, 95, 116, hex('#3ab05a')); for (let y = 31; y < 116; y++) for (let x = 9; x < 96; x++) if (azar(x >> 2, y >> 2) < 0.15) pset(x, y, hex('#34a052'));
  for (const [mx, my] of [[24, 46], [60, 50], [36, 80], [76, 88], [20, 104], [58, 106]]) { rect(mx - 2, my, mx + 2, my, hex('#e8e8e0')); rect(mx, my - 2, mx, my + 2, hex('#e8e8e0')); }
  for (let y = 116; y < 180; y++) for (let x = 0; x < 320; x++) { let c = (Math.floor(x / 40) + Math.floor((y - 116) / 20)) % 2 ? hex('#5e5a62') : hex('#56525a'); if (azar(x, y * 3) < 0.08) c = hex('#4a464e'); if (azar(x * 5, y) < 0.02) c = hex('#6e6a72'); pset(x, y, c); }
  for (const [x0, y0, x1, y1, c] of [[20, 172, 60, 172, '#e8c83a'], [140, 176, 170, 176, '#e83a5a'], [274, 168, 300, 168, '#3ab0e8']]) { rect(x0, y0, x1, y1 + 1, hex(c)); }
  for (const [cx, cy] of [[62, 160], [276, 176]]) { linea(cx - 4, cy - 2, cx + 4, cy + 2, hex('#e8c83a')); linea(cx - 4, cy + 2, cx + 4, cy - 2, hex('#e8c83a')); }
  // los cables por el suelo y los sacos terreros
  for (let x = 0; x < 320; x++) { const y = Math.round(150 + Math.sin(x * 0.04) * 6 + Math.sin(x * 0.13) * 2); pset(x, y + 22, K); }
  for (const sx of [104, 290]) { rect(sx, 108, sx + 12, 116, K); rect(sx + 1, 109, sx + 11, 115, hex('#8a7a5a')); rect(sx + 1, 109, sx + 11, 110, hex('#a8986e')); }
  // el carro de vestuario al fondo con trajes (siluetas de colores) y la cámara en su carril
  rect(112, 40, 176, 42, K); rect(112, 42, 114, 110, K); rect(174, 42, 176, 110, K); for (const [i, c] of [[0, '#3a5a9a'], [1, '#c8b040'], [2, '#7a3a8a'], [3, '#e8e0d8'], [4, '#a83a2a']]) { const x = 120 + i * 11; linea(x + 4, 42, x + 4, 46, K); poligono([[x, 46], [x + 9, 46], [x + 10, 88], [x - 1, 88]], hex(c)); linea(x, 46, x - 1, 88, K); linea(x + 9, 46, x + 10, 88, K); }
  for (const wx of [116, 172]) disco(wx, 110, 2, K);
  rect(196, 112, 270, 114, hex('#8a8e98')); rect(196, 115, 270, 115, K);
  rect(214, 72, 246, 94, K); rect(215, 73, 245, 93, hex('#3a3a46')); disco(250, 83, 7, K); disco(250, 83, 5, hex('#5a6a7a')); disco(250, 83, 2, hex('#a8d8f0')); rect(226, 94, 230, 112, K);
  // el claqueta (solo números) y una caja de material
  rect(20, 150, 40, 164, K); rect(21, 151, 39, 163, hex('#2a2a32')); for (let x = 21; x < 40; x += 4) rect(x, 151, x + 1, 153, hex('#f4f4f4')); R.numero('52', 30, 162, { centro: true, color: hex('#f4f4f4'), sombra: false });
  rect(286, 140, 316, 166, K); rect(287, 141, 315, 165, hex('#3a3a46')); rect(287, 141, 315, 143, hex('#5a5a66')); rect(298, 150, 304, 152, hex('#c8c8d0'));
  for (const [x, c] of SILLAS) silla(x, c);
};
const cascoPeq = (cx, cy, t) => { R.recorte(null); for (let y = 0; y < 90; y++) BUFA.fill(0, y * 320, y * 320 + 90); const prev = R.usar(BUFA); casco(44, 46, t, false); R.usar(prev);
  for (let j = -12; j <= 9; j++) for (let i = -10; i <= 10; i++) { const c = BUFA[(46 + j * 2) * 320 + 44 + i * 2]; if (c) R.pset(cx + i, cy + j, c); } };
const p_luz = (x, t, on) => { const { rect, linea, poligono } = R; rect(x - 1, 40, x + 1, 112, K); linea(x, 112, x - 10, 118, K); linea(x, 112, x + 10, 118, K); rect(x - 8, 32, x + 8, 42, K); rect(x - 7, 33, x + 7, 41, hex('#4a4a56')); rect(x - 5, 41, x + 5, 42, on ? hex('#fff4c0') : hex('#5a5a66')); };
const d5 = (t) => {
  R.copiar(fijo('plato', fondoPlato));
  // dos focos: el de la izquierda alumbra la fila; el de la derecha se enciende sobre la última silla
  p_luz(70, t, true); p_luz(296, t, t > TONY + 0.2);
  for (let y = 43; y < 168; y++) for (let x = 40; x < 210; x++) { const w = (y - 43) * 0.5 + 6, d = Math.abs(x - (70 + (y - 43) * 0.6)) / w; if (d < 1 && by(x, y) < (1 - d) * 0.22) R.pset(x, y, mez(R.pget(x, y), hex('#fff4c0'), 0.3)); }
  if (t > TONY + 0.2) for (let y = 43; y < 168; y++) for (let x = 200; x < 300; x++) { const w = (y - 43) * 0.3 + 5, d = Math.abs(x - (296 - (y - 43) * 0.36)) / w; if (d < 1 && by(x, y) < (1 - d) * 0.3 * tramo(t, TONY + 0.2, TONY + 0.5)) R.pset(x, y, mez(R.pget(x, y), hex('#d8ffe0'), 0.35)); }
  // la capa verde de la última silla, que se mece un poco
  { const x = 236, s = Math.round(Math.sin(t * 1.6)); R.poligono([[x - 2, 112], [x + 30, 112], [x + 32 + s, 150], [x + 24, 156 + s], [x + 14, 152], [x + 4, 157 - s], [x - 4 - s, 150]], K); R.poligono([[x - 1, 113], [x + 29, 113], [x + 31 + s, 149], [x + 24, 155 + s], [x + 14, 151], [x + 4, 156 - s], [x - 3 - s, 149]], hex('#2e7a3e'));
    for (const fx of [4, 12, 20, 26]) R.linea(x + fx, 116, x + fx + (fx > 14 ? 2 : -2), 150, hex('#1e5a2a')); R.linea(x, 114, x + 28, 114, hex('#6ae87a')); }
  // el casco rojo y dorado en el asiento de la última silla (hasta que se lo llevan)
  const lleva = t > ISNT;
  if (!lleva) cascoPeq(250, 132, t);
  // la ayudante de vestuario llega por delante de la fila, coge el casco y se lo lleva
  const u = tramo(t, D5 + 0.2, ISNT - 0.2), v = tramo(t, TONY + 0.5, D6 + 0.2), ax = v > 0 ? Math.round(lerp(228, 330, v)) : Math.round(lerp(-16, 228, u));
  const a = R.actor(QE.maquilladoraQE, ax, 172, t, { dir: v > 0 ? 1 : 1, anda: (u > 0 && u < 1) || (v > 0 && v < 1), sostiene: lleva ? true : undefined, sorpresa: t > TONY - 0.1 && t < TONY + 0.4 });
  if (lleva) { const [hx, hy] = a.mano; cascoPeq(hx + 4, hy - 4, t); }
  // un técnico que cruza al fondo empujando un foco
  { const tx = Math.round(lerp(330, -30, (t - D5) / (D6 - D5))); R.actor(EL.tecnico, tx, 116, t, { dir: -1, anda: true }); R.rect(tx - 10, 96, tx - 8, 116, K); R.rect(tx - 14, 90, tx - 4, 97, K); R.rect(tx - 13, 91, tx - 5, 96, hex('#5a5a66')); }
  if (t > TONY - 0.05) { const s = tramo(t, TONY - 0.05, TONY + 0.2); R.icono('X', lleva ? a.mano[0] - 2 : 246, Math.round((lleva ? a.mano[1] - 28 : 112) - s * 4), hex('#e83a3a'), K, 2); }
};

// ── 6 · el puzle de la máscara: la última pieza y los pedazos ──────────────────────────────────────────────────────
const VICTOR = @doom:28.00@, DOOMP = @doom:28.60@, PIECES = @escalera:31.76@;
const PZ = [84, 34, 236, 150], NC = 6, NF = 4, CW = (PZ[2] - PZ[0] + 1) / NC, CH = (PZ[3] - PZ[1] + 1) / NF, HUECO = [3, 1];
const imgPuzle = () => { degradado(PZ[0], PZ[1], PZ[2], PZ[3], [hex('#1a3a26'), hex('#2a5a3a'), hex('#1a3a26')]); for (let y = PZ[1]; y <= PZ[3]; y++) for (let x = PZ[0]; x <= PZ[2]; x++) if (azar(x >> 1, y >> 1) < 0.06) R.pset(x, y, VERDEM);
  T.e_mascara(R, 160, 96, 6, { capucha: true, ojos: 0.15, brillo: 0.3 }); };
const fondoMesaPuzle = () => {
  const { rect, pset, disco, linea, poligono } = R;
  tablasH(0, 0, 319, 179, 18, [hex('#6a4430'), hex('#5a3826'), hex('#4a2e1e'), hex('#2e1c12')], 21);
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const d = ((x - 160) / 200) ** 2 + ((y - 92) / 120) ** 2; const s = cl(d - 0.3, 0, 1); if (by(x, y) < s * 1.4) pset(x, y, mez(R.pget(x, y), hex('#1a100a'), 0.5)); }
  for (let y = 0; y < 80; y++) for (let x = 220; x < 320; x++) { const d = cl(1 - Math.hypot(320 - x, y) / 110, 0, 1); if (d > 0) pset(x, y, mez(R.pget(x, y), hex('#140c08'), d * 0.8)); }
  // la caja del puzle con la imagen en la tapa, unas gafas, la taza y piezas sueltas
  rect(10, 30, 70, 74, K); rect(11, 31, 69, 73, hex('#1e3a28')); rect(11, 31, 69, 33, hex('#c8a040')); T.e_mascara(R, 40, 54, 2, { capucha: true, ojos: 0.4 }); rect(11, 70, 69, 73, hex('#c8a040'));
  poligono([[10, 74], [70, 74], [74, 80], [14, 80]], hex('#122218'));
  for (const [gx, gy] of [[34, 120]]) { disco(gx, gy, 6, K); disco(gx, gy, 5, hex('#a8c0d0')); disco(gx + 15, gy, 6, K); disco(gx + 15, gy, 5, hex('#a8c0d0')); rect(gx + 5, gy - 1, gx + 10, gy, K); linea(gx - 6, gy, gx - 16, gy - 6, K); pset(gx - 2, gy - 3, BLANCO); pset(gx + 13, gy - 3, BLANCO); }
  disco(266, 120, 13, K); disco(266, 120, 12, hex('#e8e0d0')); disco(266, 120, 9, hex('#4a2a1a')); disco(264, 118, 3, hex('#6a4a3a')); rect(278, 116, 284, 124, K); rect(279, 117, 283, 123, hex('#e8e0d0')); rect(280, 118, 282, 122, hex('#4a2a1a'));
  for (let k = 0; k < 9; k++) { const x = 20 + Math.round(azar(k, 91) * 50) + (k > 4 ? 230 : 0), y = 140 + Math.round(azar(k, 92) * 30), c = k % 2 ? hex('#2a5a3a') : hex('#9aa0aa'); rect(x, y, x + 6, y + 5, K); rect(x + 1, y + 1, x + 5, y + 4, c); disco(x + 3, y, 1.5, c); }
  // el tablero de cartón bajo el puzle
  rect(PZ[0] - 5, PZ[1] - 5, PZ[2] + 5, PZ[3] + 5, K); rect(PZ[0] - 4, PZ[1] - 4, PZ[2] + 4, PZ[3] + 4, hex('#b8a080')); for (let y = PZ[1] - 4; y <= PZ[3] + 4; y += 3) rect(PZ[0] - 4, y, PZ[2] + 4, y, hex('#a89070'));
};
// una pieza (i, j) en (dx, dy) respecto de su sitio, con su contorno y sus salientes
const pieza = (img, i, j, dx, dy) => { const x0 = Math.round(PZ[0] + i * CW), y0 = Math.round(PZ[1] + j * CH), x1 = Math.round(PZ[0] + (i + 1) * CW) - 1, y1 = Math.round(PZ[1] + (j + 1) * CH) - 1, d = R.buf;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const X = x + dx, Y = y + dy; if (X < 0 || X > 319 || Y < 0 || Y > 179) continue; d[Y * 320 + X] = (x === x0 || y === y0 || x === x1 || y === y1) ? mez(img[y * 320 + x], K, 0.6) : img[y * 320 + x]; }
  const mx = Math.round((x0 + x1) / 2), my = Math.round((y0 + y1) / 2);
  if (i < NC - 1) { const s = (i + j) % 2 ? 1 : -1; R.disco(x1 + dx + s * 2, my + dy, 2.5, img[my * 320 + (s > 0 ? x1 : x1 - 2)]); }
  if (j < NF - 1) { const s = (i + j) % 2 ? -1 : 1; R.disco(mx + dx, y1 + dy + s * 2, 2.5, img[(s > 0 ? y1 : y1 - 2) * 320 + mx]); } };
const d6 = (t) => {
  R.copiar(fijo('mesa-puzle', fondoMesaPuzle));
  const img = fijo('puzle', imgPuzle), puesta = t > VICTOR + 0.35, sal = tramo(t, PIECES - 0.6, PIECES + 0.4);
  for (let j = 0; j < NF; j++) for (let i = 0; i < NC; i++) {
    const hueco = i === HUECO[0] && j === HUECO[1];
    if (hueco && !puesta) continue;
    const cx = PZ[0] + (i + 0.5) * CW - 160, cy = PZ[1] + (j + 0.5) * CH - 92;
    pieza(img, i, j, Math.round(sal * (cx * 0.9 + (azar(i, j) - 0.5) * 30)), Math.round(sal * (cy * 0.9 + (azar(j, i + 5) - 0.5) * 24))); }
  // los ojos que se encienden con la última pieza
  const ojo = tramo(t, DOOMP - 0.15, DOOMP + 0.2) * (1 - sal);
  if (ojo > 0) for (const ex of [151, 169]) for (let y = -4; y <= 4; y++) for (let x = -7; x <= 7; x++) { const d = Math.hypot(x / 7, y / 4); if (d < 1) R.pset(ex + x, 90 + y, mez(R.pget(ex + x, 90 + y), VERDEL, (1 - d) * 0.9 * ojo)); }
  // la mano que trae la última pieza y la encaja
  const u = tramo(t, D6 + 0.1, VICTOR + 0.3), v = tramo(t, VICTOR + 0.5, VICTOR + 1.3);
  if (u > 0 && v < 1) { const hx0 = PZ[0] + (HUECO[0] + 0.5) * CW, hy0 = PZ[1] + (HUECO[1] + 0.5) * CH, hx = Math.round(lerp(300, hx0 + 14, u) + v * 120), hy = Math.round(lerp(176, hy0 + 4, u) + v * 70);
    if (!puesta) pieza(img, HUECO[0], HUECO[1], Math.round(hx - 14 - hx0), Math.round(hy - 4 - hy0));
    T.brazo(R, 340, 210, hx, hy, '#4a3a5a', -1, { codo: [Math.round(hx + 40), Math.round(hy + 44)] }); }
};

// ── 7 · RECUERDO: el cuarto de Franklin, la mano de metal y la capa verde ──────────────────────────────────────────
const HAND = @escalera:32.70@, CLOAK = @escalera:33.32@, BOY = @escalera:35.56@;
const d7 = (t) => {
  const o = { encuadre: 'cuarto', noche: true }; T.casa4(R, t, o);
  const ri = t > HAND + 0.5;
  R.actor(QE.franklinQE, 138, 128, t, { dir: -1, brazos: ri && Math.floor(t * 3) % 2 === 0, sonrisa: ri, dedo: ri && Math.floor(t * 3) % 2 === 1 });
  T.casa4Delante(R, t, o);
  // la capa verde que barre la izquierda
  const cp = tramo(t, CLOAK - 0.4, CLOAK + 0.4), cxp = Math.round(lerp(-70, 0, cp));
  if (cp > 0) { const s = Math.sin(t * 1.8) * 2, P = [[cxp - 10, 0], [cxp + 52, 0], [cxp + 58 + s, 60], [cxp + 66, 120], [cxp + 60 - s, 180], [cxp - 10, 180]];
    R.poligono(P, hex('#123a1e')); R.poligono(P.map(([x, y]) => [x - 3, y]), hex('#1e5a2e'));
    for (const fx of [10, 22, 34, 46]) for (let y = 0; y < 180; y++) { const x = Math.round(cxp + fx + Math.sin(y * 0.05 + fx) * 3 + y * 0.06); R.pset(x, y, hex('#0e2a16')); R.pset(x + 1, y, hex('#2e7a3e')); }
    for (let y = 0; y < 180; y++) R.pset(Math.round(cxp + 55 + s * y / 180 + Math.sin(y * 0.04) * 4 + y * 0.04), y, hex('#6ae87a')); }
  // el brazo de capa verde con la mano de metal que se acerca a la cuna
  const m = tramo(t, HAND - 0.35, HAND + 0.45) - 0.12 * tramo(t, BOY - 0.2, BOY + 0.3);
  if (m > 0) brazoMetal(-6, 100, Math.round(lerp(-6, 112, m)), Math.round(lerp(100, 108, m)), '#1e5a2e', 1, { codo: [Math.round(lerp(-6, 60, m)), Math.round(lerp(100, 118, m))], puno: '#2e7a3e' });
  // el tinte verde y el marco del recuerdo
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const e = Math.min(x, 319 - x, y, 179 - y); if (e < 26 && by(x, y) < (1 - e / 26) * 0.8) R.pset(x, y, mez(R.pget(x, y), VERDEO, 0.5)); }
  marcoVerde(0, 0, 319, 179, t, 4);
};

// ── 8 · RECUERDOS: el búnker y las ruinas, en dos marcos ───────────────────────────────────────────────────────────
const VOICE = @escalera:36.58@, BANNER = @escalera:37.62@, FIGURE = @escalera:38.90@, WAKES = @escalera:39.36@;
const BB = R.nuevo(), BW = R.nuevo(), PA = [10, 40, 154, 168], PB = [166, 40, 310, 168];
const tumbado = (def, cx, cy, t, o) => { R.recorte(null); for (let y = 0; y < 56; y++) BUFA.fill(0, y * 320, y * 320 + 56); const prev = R.usar(BUFA); R.actor(def, 20, 44, t, o); R.usar(prev);
  for (let j = 4; j < 46; j++) for (let i = 8; i < 44; i++) { const c = BUFA[j * 320 + i]; if (c) R.pset(cx + (j - 32), cy - (i - 27), c); } };
const panel = (b, P, sx0, sy0) => { const d = R.buf; for (let y = P[1]; y <= P[3]; y++) for (let x = P[0]; x <= P[2]; x++) d[y * 320 + x] = b[(y - P[1] + sy0) * 320 + (x - P[0] + sx0)]; };
const fondoRecuerdos = () => { degradado(0, 0, 319, 179, [hex('#081410'), hex('#10281c'), hex('#0c1e16')]);
  for (let y = 0; y < 180; y += 6) for (let x = (y / 6) % 2 ? 3 : 0; x < 320; x += 6) R.pset(x, y, hex('#1a3a28')); };
const d8 = (t) => {
  R.copiar(fijo('recuerdos', fondoRecuerdos));
  for (let k = 0; k < 18; k++) { const f = (t * 0.06 + azar(k, 101)) % 1, x = Math.round(azar(k, 102) * 318), y = Math.round(178 - f * 150); R.pset(x, y, f > 0.8 ? hex('#1a3a28') : VERDEM); }
  // el búnker: la luz verde que se lleva a Banner y deja el símbolo
  let prev = R.usar(BB); const ob = { encuadre: 'bunker', verde: tramo(t, VOICE - 0.1, BANNER + 0.3), ruge: tramo(t, VOICE, BANNER) * (1 - tramo(t, BANNER + 0.3, BANNER + 0.7)), vacio: t > BANNER + 0.45 ? 1 : 0 };
  T.bunker(R, t, ob); if (t < BANNER + 0.45) aparece(EL.bannerDD, 146, 158, t, { dir: -1, sorpresa: t > VOICE }, 1 - tramo(t, BANNER - 0.2, BANNER + 0.45)); T.bunkerDelante(R, t, ob); R.usar(prev);
  panel(BB, PA, 80, 50);
  // las ruinas: el hueco se enciende y la bruja escarlata abre los ojos
  prev = R.usar(BW); const ow = { encuadre: 'ruinas', camara: 'cara', reflejo: tramo(t, FIGURE - 0.3, WAKES + 0.3) }; T.wundagore(R, t, ow);
  tumbado(EL.wandaDD, 176, 121, t, { dir: 1, parpadea: t < WAKES, sorpresa: t > WAKES, quieto: true }); T.wundagoreDelante(R, t, ow); R.usar(prev);
  panel(BW, PB, 104, 50);
  if (t < FIGURE) velo(PB[0], PB[1], PB[2], PB[3], hex('#06120c'), 0.55 * (1 - tramo(t, FIGURE - 0.6, FIGURE)));
  marcoVerde(PA[0] - 2, PA[1] - 2, PA[2] + 2, PA[3] + 2, t, 3); marcoVerde(PB[0] - 2, PB[1] - 2, PB[2] + 2, PB[3] + 2, t + 1.7, 3);
  // la onda de la voz que sale de la luz del búnker
  if (t > VOICE && t < BANNER + 0.6) for (let k = 0; k < 3; k++) { const r = ((t - VOICE) * 30 + k * 12) % 40; R.recorte(PA); for (let a = -1.2; a < 1.2; a += 0.06) R.pset(Math.round(80 + Math.cos(a) * r), Math.round(100 + Math.sin(a) * r * 0.6), VERDEL); R.recorte(null); }
};

// ── 9 · la ventisca: el martillo de luz se para ante dos dedos ─────────────────────────────────────────────────────
const JULY = @escalera:41.34@, STOP = @escalera:42.88@, DEDOS = @escalera:45.56@;
const rayo = (x0, y0, x1, y1, sem) => { let px = x0, py = y0; const n = 9; for (let k = 1; k <= n; k++) { const u = k / n, x = Math.round(lerp(x0, x1, u) + (k < n ? (azar(k, sem) - 0.5) * 18 : 0)), y = Math.round(lerp(y0, y1, u)); R.linea(px, py, x, y, hex('#fff8d0')); R.linea(px + 1, py, x + 1, y, hex('#ffd860')); px = x; py = y; } };
const d9 = (t) => {
  const o = { encuadre: 'tormenta' }; T.castillo(R, t, o);
  const corre = tramo(t, D9 + 0.1, STOP - 0.6), salta = tramo(t, STOP - 0.6, STOP), atras = tramo(t, DEDOS, DEDOS + 0.5);
  let x = Math.round(lerp(26, 84, corre)), s = 0;
  if (salta > 0) { x = Math.round(lerp(84, 112, salta)); s = Math.round(Math.sin(salta * Math.PI * 0.75) * 18); }
  if (t > STOP) { s = 10 + (Math.floor(t * 20) % 2); x = 112 + (Math.floor(t * 16) % 2); }
  if (atras > 0) { x = Math.round(lerp(112, 66, atras)); s = Math.round(10 * (1 - atras) + Math.sin(atras * Math.PI) * 6); }
  const enAire = t > STOP && atras < 1;
  // los rayos que bajan al martillo mientras Thor carga
  const fl = (t > JULY + 0.2 && t < JULY + 0.4) || (t > STOP - 0.55 && t < STOP - 0.35);
  const th = R.actor(EL.thor, x, 152, t, { dir: 1, anda: corre > 0 && corre < 1, salto: s, sostiene: [x + 24, 152 - s - 20], sorpresa: atras > 0, enfado: !atras && t > STOP });
  const [mx, my] = th.mano; if (fl) rayo(Math.round(mx - 30), 22, mx + 2, my - 6, Math.floor(t * 10));
  for (let a = 0; a < 6.28; a += 0.3) { const r = 7 + Math.sin(t * 12 + a * 3); const px = Math.round(mx + 3 + Math.cos(a) * r), py = Math.round(my - 3 + Math.sin(a) * r); R.pset(px, py, mez(R.pget(px, py), hex('#fff4b0'), 0.5)); }
  PIEZAS_DO.martillo(R, mx, my, { arriba: true });
  R.rect(mx - 3, my - 9, mx + 5, my - 4, hex('#fff4c0')); R.rect(mx - 2, my - 8, mx + 4, my - 5, hex('#ffe070'));
  R.actor(EL.doom, 136, 152, t, { dir: -1, dedo: t > STOP - 0.35 });
  // el choque: el anillo de luz y las chispas entre el martillo y los dedos
  if (t > STOP) { const r = tramo(t, STOP, STOP + 0.6) * 46; for (let a = 0; a < 6.28; a += 0.05) { const px = Math.round(136 + Math.cos(a) * r), py = Math.round(126 + Math.sin(a) * r * 0.7); if (py > 20) R.pset(px, py, a % 0.5 < 0.25 ? hex('#ffe070') : VERDEL); }
    if (enAire) for (let k = 0; k < 7; k++) { const a = t * 30 + k, px = Math.round(138 + Math.cos(a) * 4), py = Math.round(127 + Math.sin(a * 1.3) * 5); R.pset(px, py, k % 2 ? hex('#fff4c0') : VERDEL); } }
  if (atras > 0 && atras < 1) { const r = atras * 60; for (let a = 0; a < 6.28; a += 0.05) { const py = Math.round(127 + Math.sin(a) * r * 0.6); if (py > 20) R.pset(Math.round(136 + Math.cos(a) * r), py, VERDE); } }
  T.castilloDelante(R, t, o);
  const fx = 1 - tramo(t, STOP, STOP + 0.25); if (t > STOP && fx > 0) velo(0, 20, 319, 179, hex('#fff8e0'), 0.4 * fx);
};

// ── 10 · GOLPE «escalera»: Doom baja la escalera entre las brujas ──────────────────────────────────────────────────
const FINAL = @escalera:46.62@, WALKS = @escalera:47.58@, SAYS = @escalera:49.74@, STOLEN = @escalera:50.70@;
const PIEDRA = [hex('#4e4c5e'), hex('#44425a'), hex('#3a384e'), hex('#26243a')];
const escalon = (k) => [96 + 14 * k, 100 + Math.round(6.4 * k)];
const fondoEscalera = () => {
  const { rect, pset, disco, linea, poligono } = R;
  // el muro de sillares con juntas, musgo y grietas (más oscuro arriba a la derecha)
  for (let y = 0; y < 166; y++) for (let x = 0; x < 320; x++) { const fila = Math.floor(y / 12), xs = x + (fila % 2) * 13, junta = y % 12 === 0 || xs % 26 === 0; let c = junta ? PIEDRA[3] : y % 12 === 1 ? PIEDRA[0] : (azar(Math.floor(xs / 26), fila) < 0.5 ? PIEDRA[1] : PIEDRA[2]); if (!junta && azar(x, y) < 0.05) c = PIEDRA[3]; if (!junta && azar(x * 3, y * 5) < 0.015) c = hex('#3a5a3a'); pset(x, y, c); }
  for (let y = 0; y < 90; y++) for (let x = 200; x < 320; x++) { const d = cl(1 - Math.hypot(320 - x, y) / 120, 0, 1); if (d > 0 && by(x, y) < d) pset(x, y, mez(R.pget(x, y), hex('#14121e'), 0.55)); }
  for (const [x0, y0] of [[180, 30], [64, 130]]) { let x = x0, y = y0; for (let k = 0; k < 10; k++) { const nx = x + Math.round((azar(k, x0) - 0.5) * 6), ny = y + 3; linea(x, y, nx, ny, PIEDRA[3]); x = nx; y = ny; } }
  // el arco de arriba con la luz verde de dentro
  disco(58, 46, 28, K); rect(26, 36, 90, 104, K); degradado(30, 40, 86, 100, [hex('#2a6a3a'), hex('#5ac87a'), hex('#a8ffc0')]); for (let y = 18; y < 46; y++) for (let x = 30; x <= 86; x++) if (Math.hypot(x - 58, y - 46) < 27) pset(x, y, mez(hex('#2a6a3a'), hex('#5ac87a'), (y - 18) / 28));
  for (let a = Math.PI; a <= 2 * Math.PI; a += 0.26) { const x = Math.round(58 + Math.cos(a) * 31), y = Math.round(46 + Math.sin(a) * 31); rect(x - 3, y - 2, x + 3, y + 2, K); rect(x - 2, y - 1, x + 2, y + 1, PIEDRA[0]); }
  rect(20, 100, 96, 106, K); rect(21, 101, 96, 105, PIEDRA[0]); rect(21, 101, 96, 101, hex('#7a788a'));
  // la escalera: peldaños con su huella clara, la tabica en sombra y el muro macizo de debajo con su moldura
  for (let k = 0; k < 10; k++) { const [x, y] = escalon(k), [x1, y1] = escalon(k + 1); rect(x, y, x1, y1, K); rect(x + 1, y + 1, x1, y + 2, hex('#7a788a')); rect(x + 1, y + 3, x1, y1, PIEDRA[1]); rect(x, y, x, y1, PIEDRA[3]); }
  for (let x = 96; x < 240; x++) { const yt = 100 + Math.round((x - 96) / 14 * 6.4) + 7; for (let y = yt; y < 166; y++) pset(x, y, (y - yt) % 12 === 0 || (x + Math.floor((y - yt) / 12) * 9) % 22 === 0 ? PIEDRA[3] : PIEDRA[2]); pset(x, yt, hex('#8a889a')); pset(x, yt + 1, K); }
  // el suelo de losas con juntas en perspectiva
  for (let y = 164; y < 180; y++) for (let x = 0; x < 320; x++) { const sx = Math.round((x - 160) * 30 / (y - 130)); pset(x, y, y === 164 || ((sx % 22) + 22) % 22 === 0 || (y - 164) % 6 === 0 ? hex('#2a283a') : azar(x, y) < 0.06 ? hex('#4a485a') : hex('#3a3848')); }
  // los estandartes verdes con el aro de cuatro puntas (sin letras)
  for (const [bx, b0, b1] of [[118, 18, 84], [246, 36, 106]]) { rect(bx - 2, b0 - 3, bx + 20, b0, K); rect(bx - 1, b0 - 2, bx + 19, b0 - 1, hex('#c8a040')); poligono([[bx, b0], [bx + 18, b0], [bx + 18, b1], [bx + 9, b1 - 7], [bx, b1]], hex('#1e5a2e'));
    for (let y = b0; y < b1 - 6; y++) { pset(bx, y, hex('#123a1e')); pset(bx + 17, y, hex('#2e7a3e')); }
    const cy = Math.round((b0 + b1) / 2) - 4; for (let a = 0; a < 6.28; a += 0.25) pset(Math.round(bx + 9 + Math.cos(a) * 5), Math.round(cy + Math.sin(a) * 5), hex('#c8a040')); for (const a of [0, 1.57, 3.14, 4.71]) { disco(Math.round(bx + 9 + Math.cos(a) * 7), Math.round(cy + Math.sin(a) * 7), 1.4, hex('#c8a040')); } }
  // los hacheros de las antorchas
  for (const [tx, ty] of [[160, 66], [214, 92]]) { rect(tx - 3, ty, tx + 3, ty + 4, K); rect(tx - 1, ty + 4, tx + 1, ty + 12, K); rect(tx - 2, ty + 1, tx + 2, ty + 3, hex('#6a6a7a')); }
};
const llama = (tx, ty, t, k = 1) => { for (let i = 0; i < 9; i++) { const f = (t * 3 + i / 9) % 1, x = Math.round(tx + Math.sin(t * 11 + i * 2) * 2 * (1 - f)), y = Math.round(ty - 1 - f * 9 * k); R.pset(x, y, f < 0.3 ? hex('#fff4c0') : f < 0.6 ? hex('#ffb040') : hex('#e85a2a')); }
  for (let y = ty - 30; y < ty + 30; y++) for (let x = tx - 30; x < tx + 30; x++) { const d = Math.hypot(x - tx, (y - ty) * 1.2) / (26 * k); if (d < 1 && by(x, y) < (1 - d) * 0.35) R.pset(x, y, mez(R.pget(x, y), hex('#ffb060'), 0.25)); } };
const d10 = (t) => {
  R.copiar(fijo('escalera', fondoEscalera));
  const golpe = 1 + 0.5 * (1 - tramo(t, WALKS, WALKS + 0.6)) * (t > WALKS ? 1 : 0);
  llama(160, 66, t, golpe); llama(214, 92, t + 0.7, golpe);
  // Doom: aparece en el arco, baja la escalera en «walks down» y se planta abajo
  const ap = tramo(t, D10 + 0.2, FINAL + 0.2), ba = tramo(t, WALKS - 0.1, SAYS - 0.2), lle = tramo(t, FINAL + 0.2, WALKS - 0.1);
  let dx, ds;
  if (ba > 0) { const k = ba * 10, [x0, y0] = escalon(Math.floor(k)), [x1, y1] = escalon(Math.min(10, Math.floor(k) + 1)), f = k - Math.floor(k); dx = Math.round(lerp(x0, x1, f)) - 7; ds = f < 0.5 ? y0 : y1; if (ba >= 1) { dx = 236 - 7; ds = 164; } }
  else { dx = Math.round(lerp(52, 86, lle)) - 7; ds = 100; }
  if (ba >= 1) { dx = Math.round(lerp(229, 236, tramo(t, SAYS - 0.2, SAYS + 0.2))); ds = 164; }
  const dpar = { dir: 1, anda: (lle > 0 && lle < 1) || (ba > 0 && ba < 1), dedo: t > STOLEN - 0.2 };
  if (ap < 1) disolver(() => R.actor(EL.doom, dx, ds, t, dpar), ap, [dx - 10, ds - 40, dx + 26, ds + 2]); else R.actor(EL.doom, dx, ds, t, dpar);
  // la luz verde que late en su mano en «stolen lives»
  if (t > STOLEN - 0.2) { const p = 0.6 + 0.4 * Math.sin(t * 7), hx = dx + 16, hy = ds - 22; for (let y = hy - 12; y <= hy + 12; y++) for (let x = hx - 12; x <= hx + 12; x++) { const d = Math.hypot(x - hx, y - hy) / 12; if (d < 1 && by(x, y) < (1 - d) * p) R.pset(x, y, mez(R.pget(x, y), VERDEL, 0.5)); } }
  // la niebla verde que cae por los peldaños
  for (let k = 0; k < 10; k++) { const [x, y] = escalon(k); for (let i = 0; i < 18; i++) { const px = x + Math.round(azar(i, k) * 14), f = (t * 0.8 + azar(i, k + 9)) % 1, py = y + 3 + Math.round(f * 10); if (by(px, py) < 0.5 * (1 - f)) R.pset(px, py, mez(R.pget(px, py), hex('#6ae8a0'), 0.35)); } }
  // las brujas con sus faroles, a los lados del pie de la escalera
  const alza = t > STOLEN;
  for (const [bx, bs, d] of [[118, 176, 1], [146, 178, 1], [262, 170, -1], [288, 172, -1]]) { const b = R.actor(QE.brujaQE, bx, bs, t, { dir: d, sostiene: alza ? [bx + (d > 0 ? 18 : -4), bs - 24] : true }); farol(b.mano[0], b.mano[1] - 2, t); }
  niebla(t, 150, 179, 0.7, hex('#6ae8a0'));
};

// ── 11 · el balcón: Doom al doble y los ojos tras la máscara ───────────────────────────────────────────────────────
const GIVE = @escalera:52.94@, ACT = @escalera:57.62@, EYES = @escalera:58.36@;
const d11 = (t) => {
  const o = { encuadre: 'doomstadt', camara: 'balcon', ventanal: 1 }; T.castillo(R, t, o);
  const da = t > GIVE - 0.2 && t < GIVE + 1.6, dir = t < GIVE - 0.4 ? -1 : 1;
  const r = actorEsc(EL.doom, 121, 60, 2, t, { dir, sostiene: da ? [dir > 0 ? 40 : 0, 30] : undefined });
  if (da) { const [hx, hy] = r.mano, p = 0.6 + 0.4 * Math.sin(t * 8); for (let y = hy - 12; y <= hy + 12; y++) for (let x = hx - 12; x <= hx + 12; x++) { const d = Math.hypot(x - hx, y - hy) / 12; if (d < 1 && by(x, y) < (1 - d) * p) R.pset(x, y, mez(R.pget(x, y), VERDEL, 0.5)); } }
  T.castilloDelante(R, t, o);
  // los ojos que se encienden tras la máscara
  const e = tramo(t, ACT - 0.2, EYES) * (0.85 + 0.15 * Math.sin(t * 6));
  if (e > 0) { const [cx, cy] = r.cabeza; for (const sx of [-5, 5]) { const ex = cx + sx + (dir > 0 ? 2 : -2), ey = cy + 11; for (let y = -6; y <= 6; y++) for (let x = -9; x <= 9; x++) { const d = Math.hypot(x / 9, y / 6); if (d < 1 && by(ex + x, ey + y) < (1 - d) * e) R.pset(ex + x, ey + y, mez(R.pget(ex + x, ey + y), VERDEL, 0.6)); } R.rect(ex - 1, ey, ex + 1, ey, e > 0.5 ? hex('#e8fff0') : VERDEL); } }
};

const efectos = [[0.6, 'viento'], [DOOM, 'campana'], [BRUJO, 'brillo'], [RULES, 'maquina'], [FF, 'brillo'], [FAMILIAR, 'zumbido'], [PLAYED, 'bip'], [ONCE, 'tic'],
  [ISNT, 'golpecito'], [TONY, 'aviso'], [DOOMP, 'golpecito'], [PIECES - 0.5, 'whoosh'], [HAND, 'brillo'], [VOICE, 'zumbido'], [WAKES, 'brillo'],
  [JULY + 0.2, 'trueno'], [STOP, 'boom'], [DEDOS, 'whoosh'], [WALKS, 'boom'], [WALKS + 0.9, 'pasos'], [STOLEN, 'zumbido'], [GIVE, 'rafaga'], [EYES, 'brillo']];
T.rodar(E, R, [[0, d1], [D2, d2], [D3, d3], [D4, d4], [D5, d5], [D6, d6], [D7, d7], [D8, d8], [D9, d9], [D10, d10], [D11, d11]], { efectos, año: (t) => (t >= D7 && t < D8 ? 2025 : 2026) });
'''))
