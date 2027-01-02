import json, os, re

# Los instantes se escriben como ⟦marca:segundos⟧ (segundos de escena, de linea.json) y se convierten a en('marca', f).
_RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
_M = json.load(open(os.path.join(_RAIZ, 'atomo/plato/escenas/marcas-ep56.json'), encoding='utf-8'))


def _en(id_, cuerpo):
    marcas = _M[id_]['marcas']

    def rep(m):
        k, s = m.group(1), float(m.group(2))
        a, b = marcas[k], marcas[k + '_fin']
        return f"en('{k}', {(s - a) / (b - a):.4f})"
    return re.sub(r'⟦(\w+):([\d.]+)⟧', rep, cuerpo)


E = {}

# ───────────────────────────────────────────────────────────────────────────── uf-tinta
E['uf-tinta'] = ('La tinta', '''// UF-TINTA (frase 7, pausa «fíjate»), sin cartela. Cinco planos (corte en la palabra que abre cada uno):
// 1. [0–«The»] J2, la mesa del estudio: un papel tachado en su atril; Atom lo señala en «notice», en «covers» levanta la
//    punta de una franja negra y mira debajo (sorpresa); en «UFO» la suelta y señala el orbe naranja dibujado, que está a
//    la vista, sin tachar;
// 2. [«The»–«and»] J1, el estudio entero: en la pizarra, el papel de tiza con tres franjas; Atom va de una a otra y cada
//    franja se aparta en su palabra: la silueta («name»), el mapa con su punto rojo («base»), las flechas («operations»);
// 3. [«and»–«If»] G1, la consola del sensor: el operador señala el avión lejano y nítido de la pantalla en «sensor»; en
//    «see» una franja negra cruza la pantalla y el avión se vuelve una mancha borrosa; su compañera habla con él;
// 4. [«If»–«you're»] G2, la pantalla de cerca: el avión es un punto; en «detail», «camera» y «picks» la cámara se acerca a
//    saltos y se le ven las ventanillas, los motores y la cola; en «from so many miles» vuelve a alejarse; la mano en el mando;
// 5. [«you're»–fin] inserto: el mapa del mundo sobre la mesa; la lente cae sobre EE. UU.; en «every army» se abren
//    ojos por todos los continentes y en «see of them» salen las líneas de mira de la lente a cada ojo.''', r'''
import { mapaPapel, pintar, equirect, PAPEL } from '/atomo/plato/escenas/ov-mapas.js';
import { TIERRA } from '/atomo/plato/escenas/geo-ov.js';
const ease = (u) => u * u * (3 - 2 * u), K = hex, AT = T.AT;
const P2 = ⟦fijate:5.66⟧, P3 = ⟦fijate:10.90⟧, P4 = ⟦fijate:15.26⟧, P5 = ⟦fijate:21.00⟧;
const notice = ⟦fijate:0.32⟧, covers = ⟦fijate:2.18⟧, ufo = ⟦fijate:4.46⟧;
const name = ⟦fijate:6.40⟧, base = ⟦fijate:8.22⟧, oper = ⟦fijate:9.48⟧;
const sensor = ⟦fijate:11.42⟧, recorded = ⟦fijate:12.00⟧, see = ⟦fijate:13.86⟧;
const detail = ⟦fijate:16.80⟧, camera = ⟦fijate:17.86⟧, picks = ⟦fijate:18.34⟧, from = ⟦fijate:19.00⟧, away = ⟦fijate:20.38⟧;
const every = ⟦fijate:21.74⟧, world = ⟦fijate:22.78⟧, what = ⟦fijate:23.18⟧, seeOf = ⟦fijate:24.02⟧;
const rectP = (x0, y0, x1, y1, c) => R.poligono([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], c);
const brillo = (x, y, r, c, t) => { for (let a = 0; a < 6.28; a += 0.5) { const rr = r + (Math.sin(t * 8 + a * 3) > 0 ? 1 : 0); R.pset(Math.round(x + Math.cos(a) * rr), Math.round(y + Math.sin(a) * rr), c); } };

// 1 · la mesa del estudio: el papel tachado en su atril; Atom levanta una franja
const p1 = (t) => {
  T.estudio(R, t, { camara: 'mesa' });
  // el atril de lectura: dos patas y la repisa, con su sombra en el tablero
  const X0 = 122, X1 = 188, Y0 = 92, Y1 = 142;
  for (let x = X0 - 2; x <= X1 + 6; x++) if ((x & 1) === 0) R.pset(x, 147, K('#3a2214'));
  R.linea(X0 + 8, Y1, X0 + 4, 146, K('#3a2010')); R.linea(X1 - 8, Y1, X1 - 4, 146, K('#3a2010')); R.linea(X0 + 9, Y1, X0 + 5, 146, K('#7a4a26')); R.linea(X1 - 7, Y1, X1 - 3, 146, K('#7a4a26'));
  // la hoja: papel crema con sombra, renglones de trazos grises, franjas negras y el orbe dibujado (sin tachar)
  R.rect(X0 + 2, Y0 + 2, X1 + 2, Y1 + 2, K('#4a3424')); R.rect(X0, Y0, X1, Y1, K('#2a2018')); R.rect(X0 + 1, Y0 + 1, X1 - 1, Y1 - 1, T.C.papel);
  for (let y = Y0 + 1; y < Y1; y++) for (let x = X0 + 1; x < X1; x++) if (((x * 7 + y * 3) % 23) === 0) R.pset(x, y, T.C.papelS);
  R.rect(X0 + 4, Y0 + 4, X0 + 16, Y0 + 8, K('#b8b0a0')); R.rect(X1 - 14, Y0 + 4, X1 - 4, Y0 + 7, K('#c8303a')); R.rect(X1 - 12, Y0 + 5, X1 - 6, Y0 + 6, K('#f0d0c8'));
  const filas = [Y0 + 12, Y0 + 16, Y0 + 20, Y0 + 24, Y0 + 28, Y0 + 32, Y0 + 36];
  filas.forEach((y, i) => { for (let x = X0 + 4; x < X1 - 4 - (i % 3) * 6; x++) if ((x * 5 + i) % 9 > 1) R.pset(x, y, K('#8a8478')); });
  // el orbe naranja dibujado en un renglón sin tachar (a la vista)
  const ox = X1 - 12, oy = Y0 + 21, on = t > ufo - 0.1 ? 1 : 0;
  R.disco(ox, oy, 3 + on, K('#e8a050')); R.disco(ox, oy, 2, T.C.orbe); R.pset(ox - 1, oy - 1, T.C.orbeL);
  if (on) brillo(ox, oy, 6, T.C.orbeL, t);
  // las franjas: la segunda se levanta por la punta en «covers» y vuelve a caer en «UFO»
  const franjas = [[Y0 + 12, X0 + 8, X1 - 20], [Y0 + 20, X0 + 4, X1 - 18], [Y0 + 28, X0 + 12, X1 - 6], [Y0 + 36, X0 + 4, X1 - 26]];
  const sube = t > covers - 0.15 && t < ufo + 0.1 ? ease(tramo(t, covers - 0.15, covers + 0.35)) * (1 - tramo(t, ufo - 0.2, ufo + 0.1)) : 0;
  franjas.forEach(([y, a, b], i) => {
    if (i === 1 && sube > 0) {
      // debajo: el renglón con la silueta diminuta del nombre
      R.rect(a, y - 1, a + 14, y + 1, T.C.papel); for (let x = a; x < a + 14; x++) if (x % 3) R.pset(x, y, K('#6a6458'));
      R.disco(a + 3, y - 1, 1, K('#3a4a7a')); R.rect(a + 2, y + 1, a + 4, y + 2, K('#3a4a7a'));
      const lev = Math.round(sube * 10), dobla = a + 16;
      R.poligono([[dobla, y - 1], [b, y - 1], [b, y + 1], [dobla, y + 1]], T.C.tachon);
      R.poligono([[dobla, y - 1], [dobla, y + 1], [a + 2, y + 1 - lev], [a + 2, y - 1 - lev]], K('#2a2a34'));
      R.linea(a + 2, y - 1 - lev, dobla, y - 1, K('#5a5a6a'));
    } else { R.rect(a, y - 1, b, y + 1, T.C.tachon); R.linea(a, y - 1, b, y - 1, K('#34343e')); }
  });
  // Atom: señala el papel en «notice», levanta la franja en «covers», señala el orbe en «UFO»
  const va = ease(tramo(t, covers - 0.6, covers - 0.1)), ax = Math.round(lerp(214, 198, va));
  let pose = 'quieto', cara = 'normal';
  if (t > notice - 0.1 && t < covers - 0.6) pose = 'senala';
  else if (va > 0 && va < 1) pose = 'camina';
  else if (sube > 0) { pose = 'sostiene'; cara = t > covers + 0.4 ? 'sorpresa' : 'normal'; }
  else if (t > ufo - 0.1) { pose = 'senala'; cara = 'guino'; }
  AT.atom(R, ax, 146, t, { s: 2, dir: -1, pose, cara, habla: t < covers - 0.6 || t > ufo + 0.2 ? 0.6 : 0 });
  T.estudioDelante(R, t, { camara: 'mesa' });
};

// 2 · el estudio: la pizarra con el papel de tiza; cada franja se aparta en su palabra
const p2 = (t) => {
  const apartes = [name, base, oper];
  const piz = (R2, t2, r) => {
    const [x0, y0, x1, y1] = r, tiza = K('#e8eee0'), tizaS = K('#9ab0a0'), cx0 = x0 + 12, cx1 = x1 - 12;
    // la hoja de tiza: contorno discontinuo, esquina doblada, renglones
    for (let x = cx0; x <= cx1; x++) { if (x % 3) { R.pset(x, y0 + 5, tiza); R.pset(x, y1 - 4, tiza); } }
    for (let y = y0 + 5; y <= y1 - 4; y++) { if (y % 3) { R.pset(cx0, y, tiza); R.pset(cx1, y, tiza); } }
    R.linea(cx1 - 6, y0 + 5, cx1, y0 + 11, tiza);
    for (let k = 0; k < 9; k++) { const y = y0 + 11 + k * 6; for (let x = cx0 + 4; x < cx1 - 4 - (k % 3) * 5; x++) if ((x * 3 + k) % 7 > 1) R.pset(x, y, tizaS); }
    // lo que hay debajo de cada franja, que se ilumina
    const ys = [y0 + 17, y0 + 35, y0 + 53];
    ys.forEach((y, i) => {
      const u = ease(tramo(t2, apartes[i] - 0.2, apartes[i] + 0.3));
      if (u <= 0) return;
      const brilla = t2 > apartes[i] && t2 < apartes[i] + 0.8, c = i === 0 ? K('#f8e070') : i === 1 ? K('#a8e0ff') : K('#ffb070'), cx = cx0 + 22;
      if (i === 0) { R.disco(cx, y - 3, 3, c); R.poligono([[cx - 6, y + 5], [cx - 4, y + 1], [cx + 4, y + 1], [cx + 6, y + 5]], c); R.pset(cx - 1, y - 4, K('#ffffff')); }
      if (i === 1) { R.poligono([[cx - 9, y - 4], [cx + 2, y - 5], [cx + 9, y - 2], [cx + 7, y + 4], [cx - 3, y + 5], [cx - 8, y + 2]], c);
        R.poligono([[cx - 7, y - 3], [cx + 1, y - 4], [cx + 7, y - 2], [cx + 6, y + 3], [cx - 3, y + 4], [cx - 7, y + 1]], K('#2c4a3a')); R.disco(cx + 1, y, 1 + (Math.sin(t2 * 9) > 0 ? 1 : 0), K('#ff3a2a')); }
      if (i === 2) { R.linea(cx - 9, y + 3, cx + 5, y - 2, c); R.linea(cx + 5, y - 2, cx + 2, y - 3, c); R.linea(cx + 5, y - 2, cx + 3, y + 1, c);
        R.linea(cx - 9, y - 3, cx + 5, y + 3, c); R.linea(cx + 5, y + 3, cx + 2, y + 4, c); R.linea(cx + 5, y + 3, cx + 2, y + 1, c); R.linea(cx + 8, y - 2, cx + 10, y, c); R.linea(cx + 10, y - 2, cx + 8, y, c); }
      if (brilla) brillo(cx, y, 11, K('#fff6c0'), t2);
      // la franja negra que se va hacia la derecha
      const fx = Math.round(lerp(cx - 12, cx1 + 30, u));
      rectP(fx, y - 4, fx + 46, y + 4, K('#101814'));
    });
    ys.forEach((y, i) => { if (t2 < apartes[i] - 0.2) { rectP(cx0 + 10, y - 4, cx0 + 56, y + 4, K('#101814')); for (let x = cx0 + 11; x < cx0 + 56; x += 4) R.pset(x, y - 4, K('#2a3a32')); } });
  };
  const r = T.estudio(R, t, { pizarra: piz });
  // Atom recorre la pizarra y señala cada franja
  const pasos = [[P2, name - 0.35, 84, 96], [name + 0.6, base - 0.35, 96, 104], [base + 0.6, oper - 0.35, 104, 112]];
  let ax = 84, anda = false;
  for (const [a, b, x0, x1] of pasos) { if (t >= a) { const u = ease(tramo(t, a, b)); ax = Math.round(lerp(x0, x1, u)); anda = u > 0 && u < 1; } }
  const senala = apartes.some((w) => t > w - 0.15 && t < w + 0.7);
  AT.atom(R, ax, 162, t, { s: 2, dir: 1, pose: anda ? 'camina' : senala ? 'senala' : 'quieto', cara: t > oper + 0.6 ? 'sonrisa' : senala ? 'sorpresa' : 'normal', habla: senala ? 0.7 : 0 });
  T.estudioDelante(R, t, {});
};

// el avión lejano de la pantalla IR, visto desde arriba con el morro a la derecha (escala s; caliente en los motores)
const avion = (x, y, s, nitido, t) => {
  if (!nitido) { for (let dy = -5 * s; dy <= 5 * s; dy++) for (let dx = -8 * s; dx <= 8 * s; dx++) { const d = (dx * dx) / (64 * s * s) + (dy * dy) / (25 * s * s); if (d < 1 && ((dx + dy + Math.floor(t * 12)) & 1)) R.pset(Math.round(x + dx), Math.round(y + dy), d < 0.35 ? K('#d8d8d8') : d < 0.7 ? K('#9a9a9a') : K('#5a5a5a')); } return; }
  const q = (u, v) => [Math.round(x + u * s), Math.round(y + v * s)], borde = K('#262626');
  const pol = (pts, c) => { const P0 = pts.map(([u, v]) => q(u, v)); if (s >= 2) for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) R.poligono(P0.map(([a, b]) => [a + dx, b + dy]), borde); R.poligono(P0, c); };
  // la estela caliente de los motores
  for (const v of [-5, 5]) for (let k = 1; k < 7; k++) if ((k + Math.floor(t * 10)) % 2 === 0 || k < 3) R.pset(...q(1 - k * 0.8, v), k < 3 ? K('#e0e0e0') : K('#8a8a8a'));
  pol([[2, -1], [4.5, -1], [-1.5, -10], [-3.5, -10]], K('#a8a8a8')); pol([[2, 1], [4.5, 1], [-1.5, 10], [-3.5, 10]], K('#a8a8a8'));   // las alas en flecha
  pol([[-6.5, -0.8], [-5, -0.8], [-8.5, -4.5], [-9.5, -4.5]], K('#a8a8a8')); pol([[-6.5, 0.8], [-5, 0.8], [-8.5, 4.5], [-9.5, 4.5]], K('#a8a8a8'));   // el timón de profundidad
  pol([[-9, -1], [7, -1.2], [9, 0], [7, 1.2], [-9, 1]], K('#dcdcdc'));   // el fuselaje
  for (const v of [-5, 5]) pol([[0.5, v - 0.7], [3.5, v - 0.7], [3.5, v + 0.7], [0.5, v + 0.7]], K('#ffffff'));   // los motores, blancos de calor
  if (s >= 2) { R.pset(...q(8, 0), K('#3a3a3a')); R.pset(...q(7.5, -0.5), K('#3a3a3a')); }
  if (s >= 3) for (let u = -6; u <= 5; u++) R.pset(...q(u, -0.4), K('#6a6a6a'));
  if (s >= 3) { R.linea(...q(-1, -6), ...q(1.5, -2), K('#8a8a8a')); R.linea(...q(-1, 6), ...q(1.5, 2), K('#8a8a8a')); }
};
const corchetes = (x, y, w, h, c) => { for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const cx = x + sx * w, cy = y + sy * h; R.linea(cx, cy, cx - sx * 4, cy, c); R.linea(cx, cy, cx, cy - sy * 4, c); } };

// 3 · la consola del sensor: el avión nítido; en «see» una franja negra lo tapa y queda borroso
const p3 = (t) => {
  const r = T.sensor(R, t, { sigue: false });
  const [sx0, sy0, sx1, sy1] = r.pantalla, tapa = ease(tramo(t, see - 0.35, see + 0.05));
  R.recorte([sx0, sy0, sx1, sy1]);
  const ax = Math.round(lerp(150, 206, tramo(t, P3, P4))), ay = 66 + Math.round(Math.sin(t * 0.8) * 2);
  avion(ax, ay, 2, tapa < 0.5, t);
  if (tapa < 0.5 && t > sensor - 0.1) corchetes(ax, ay, 22, 22, K('#f4f4f4'));
  // la franja negra que cruza la pantalla de izquierda a derecha y se queda
  if (tapa > 0) { const fx = Math.round(lerp(sx0 - 140, sx0, tapa)); for (let y = ay - 13; y <= ay + 13; y++) R.linea(fx, y, fx + 140, y, T.C.tachon); R.linea(fx, ay - 13, fx + 140, ay - 13, K('#3a3a44')); }
  R.recorte(null);
  // la compañera en el puesto del piloto habla con él; el operador señala la pantalla en «sensor»
  R.actor(EL.analistaAaroUF, r.puestos.piloto, r.suelo, t, { dir: t > recorded ? 1 : 1, habla: t > recorded && t < see - 0.4 && Math.sin(t * 9) > 0, sorpresa: t > see + 0.1, sonrisa: t < recorded });
  R.actor(EL.operadorUF, r.puestos.sensor, r.suelo, t, { dir: 1, dedo: t > sensor - 0.1 && t < see + 0.2, sorpresa: t > see, habla: t > sensor && t < recorded + 0.3 && Math.sin(t * 8) > 0 });
  // el compañero que llega con la taza por detrás del respaldo
  const lleg = ease(tramo(t, P3 + 0.4, P3 + 2.6)), gx = Math.round(lerp(300, 238, lleg));
  const g = R.actor(EL.agente2UF, gx, r.suelo, t, { dir: -1, anda: lleg > 0 && lleg < 1, sostiene: true, sorpresa: t > see + 0.2 });
  { const [hx, hy] = g.mano; R.rect(hx - 2, hy - 3, hx + 1, hy + 1, K('#e8e8f0')); R.pset(hx + 2, hy - 2, K('#e8e8f0')); R.rect(hx - 1, hy - 3, hx, hy - 3, K('#5a3a20'));
    if (Math.sin(t * 3) > 0) R.pset(hx - 1, hy - 5 - Math.round((t * 4) % 2), K('#c8c8d0')); }
  T.sensorDelante(R, t, {});
};

// 4 · la pantalla de cerca: la cámara se acerca a saltos al avión y vuelve a alejarse
const p4 = (t) => {
  const r = T.sensor(R, t, { camara: 'cerca', sigue: false });
  const [sx0, sy0, sx1, sy1] = r.pantalla;
  let s = 1; if (t > detail) s = 2; if (t > camera) s = 3; if (t > picks) s = 4;
  const sale = tramo(t, from, away + 0.2); if (sale > 0) s = Math.max(1, Math.round(lerp(4, 1, sale)));
  // el fogonazo del salto de zoom
  const salto = [detail, camera, picks].some((w) => t > w && t < w + 0.12);
  R.recorte([sx0, sy0, sx1, sy1]);
  const ax = 150 + Math.round(Math.sin(t * 0.6) * 3), ay = 86 + Math.round(Math.sin(t * 0.9) * 2);
  avion(ax, ay, s, true, t);
  corchetes(ax, ay, 10 * s + 2, 8 * s + 2, K('#f4f4f4'));
  if (salto) for (let y = sy0; y <= sy1; y += 2) R.linea(sx0, y, sx1, y, K('#d8d8d8'));
  R.recorte(null);
  T.sensorDelante(R, t, { camara: 'cerca' });
  // la mano en el mando del sensor: empuja en cada salto y tira en «from»
  const emp = [detail, camera, picks].reduce((a, w) => a + Math.max(0, 1 - Math.abs(t - w) / 0.2), 0), tira = tramo(t, from, from + 0.4) * (1 - tramo(t, away, away + 0.5));
  T.brazo(R, 70, 200, 40 + Math.round(emp * 2 - tira * 3), 150 - Math.round(emp * 2) + Math.round(tira * 2), '#3a4a3a', 1, { codo: [66, 172] });
};

// 5 · el mapa del mundo en la mesa: la lente de EE. UU. y los ojos de todos los ejércitos
const P = equirect([14, 22, 266, 166], [-168, 192, -56, 82]);
const ojos = [[10, 50], [37, 55], [100, 58], [110, 32], [78, 22], [-50, -10], [22, 4], [45, 28], [138, 37], [134, -25], [-64, -36], [25, -28], [-100, 22], [70, 45]];
const p5 = (t) => {
  mapaPapel(R, t, P, { reticula: 20 });
  pintar(R, P, TIERRA, (x, y) => ((x * 7 + y * 13) % 17 === 0 ? PAPEL.tierraS : PAPEL.tierra), { somera: PAPEL.somera });
  // la mesa de nogal a la derecha y abajo, con vetas (la esquina de Atom, madera oscura y tranquila)
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) if (x < 12 || x > 268 || y < 20 || y > 168) {
    const v = Math.sin(y * 0.55 + Math.sin(x * 0.04) * 3), atomZ = y < 50 && x > 268;
    R.pset(x, y, atomZ ? K('#3a2212') : v > 0.85 ? K('#7a4a2a') : v < -0.8 ? K('#4a2a16') : K('#5a3620')); }
  R.rect(12, 20, 268, 20, K('#2a1a10')); R.rect(268, 20, 268, 168, K('#2a1a10')); R.rect(12, 168, 268, 168, K('#2a1a10')); R.rect(11, 20, 11, 168, K('#2a1a10'));
  // la taza en su plato, con el café y el vapor; el lápiz rojo, la regla y la lupa
  R.disco(293, 80, 12, K('#2a1a10')); R.disco(292, 78, 12, K('#d8d0c0')); R.disco(292, 78, 8, K('#2a1a10')); R.disco(292, 77, 8, K('#f0ece0')); R.disco(292, 77, 6, K('#5a3018')); R.disco(291, 76, 3, K('#7a4a28')); R.pset(289, 74, K('#c89a6a'));
  R.rect(300, 74, 305, 79, K('#2a1a10')); R.rect(301, 75, 304, 78, K('#f0ece0')); R.rect(302, 76, 303, 77, K('#5a3620'));
  for (let k = 0; k < 3; k++) { const f = (t * 0.6 + k / 3) % 1; R.pset(289 + k * 3 + Math.round(Math.sin(t * 3 + k) * 1.5), Math.round(68 - f * 14), f < 0.6 ? K('#e8e8e8') : K('#a8a8a8')); }
  R.linea(276, 112, 312, 104, K('#c83a2a')); R.linea(276, 113, 312, 105, K('#8a2a1a')); R.linea(272, 113, 276, 112, K('#e8c890')); R.pset(271, 113, K('#2a2a2a'));
  R.rect(274, 132, 316, 138, K('#d8c890')); R.rect(274, 139, 316, 139, K('#8a7a50')); for (let x = 276; x < 316; x += 3) R.pset(x, 132, K('#5a4a20'));
  R.disco(296, 156, 7, K('#c8a040')); R.disco(296, 156, 5, K('#a8c8d8')); R.pset(293, 153, K('#ffffff')); R.pset(294, 153, K('#e8f4ff')); R.linea(301, 161, 310, 170, K('#3a2010')); R.linea(302, 161, 311, 170, K('#6a4020'));
  // la lente de EE. UU.: cae sobre el mapa con su sombra y se queda
  const [ux, uy] = P([-98, 39]), cae = tramo(t, P5 + 0.1, P5 + 0.5), alto = Math.round((1 - cae) * 30);
  if (cae > 0) { R.disco(ux + 2 + Math.round(alto / 4), uy + 2, 6, K('#5a6a78'));
    R.disco(ux, uy - alto, 6, K('#1a1a22')); R.disco(ux, uy - alto, 4, K('#2a4a7a')); R.disco(ux, uy - alto, 2, K('#6aa8e8')); R.pset(ux, uy - alto, K('#d8f0ff')); R.pset(ux - 2, uy - 2 - alto, K('#ffffff')); }
  if (cae >= 1 && t < P5 + 0.8) brillo(ux, uy, 9, K('#ffffff'), t);
  // los ojos que se abren por todo el mundo en «every army… world»
  ojos.forEach(([lo, la], i) => {
    const t0 = lerp(every - 0.1, world + 0.1, i / ojos.length); if (t < t0) return;
    const [x, y] = P([lo, la]), abre = Math.min(1, (t - t0) / 0.15), parp = ((t * 0.7 + i * 0.37) % 1) < 0.06;
    R.poligono([[x - 6, y], [x - 3, y - 3], [x + 3, y - 3], [x + 6, y], [x + 3, y + 3], [x - 3, y + 3]], K('#2a1a10'));
    if (!parp && abre > 0.5) { R.poligono([[x - 5, y], [x - 3, y - 2], [x + 3, y - 2], [x + 5, y], [x + 3, y + 2], [x - 3, y + 2]], K('#ffffff'));
      const mx = t > seeOf ? Math.sign(ux - x) * 2 : 0; R.disco(x + mx, y, 2, K('#3a5a2a')); R.rect(x + mx, y - 1, x + mx, y, K('#0a0a10')); R.pset(x + mx - 1, y - 1, K('#ffffff')); }
    else R.linea(x - 5, y, x + 5, y, K('#ffffff'));
    if (t - t0 < 0.3) brillo(x, y, 6, K('#ffffff'), t);
  });
  // en «what you can see of them»: las líneas de mira de la lente a cada ojo
  const mira = tramo(t, what, seeOf + 0.3);
  if (mira > 0) ojos.forEach(([lo, la], i) => { const [x, y] = P([lo, la]), n = Math.hypot(x - ux, y - uy);
    for (let k = 6; k < n * mira - 5; k += 3) { const f = k / n; R.pset(Math.round(lerp(ux, x, f)), Math.round(lerp(uy, y, f)), K('#c8302a')); } });
};

T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5]], {
  efectos: [[covers, 'papel'], [ufo, 'brillo'], [name, 'brillo'], [base, 'pop'], [oper, 'pop'], [sensor, 'bip'], [see - 0.3, 'whoosh'],
    [detail, 'bip'], [camera, 'bip'], [picks, 'bip'], [from, 'whoosh'], [P5 + 0.5, 'toc'], [every, 'pop'], [world, 'brillo'], [what, 'lapiz']],
  año: 2026,
});
''')
E['uf-tinta'] = (E['uf-tinta'][0], E['uf-tinta'][1], _en('uf-tinta', E['uf-tinta'][2]))

# ───────────────────────────────────────────────────────────────────────────── uf-tremonton
E['uf-tremonton'] = ('Tremonton', '''// UF-TREMONTON (frases 8–10), 1952, cartela «1952». Trece planos (corte en la palabra que abre cada uno):
// 1. [0–«on»] B2, la carretera desde el arcén, cámara baja: el coche llega pequeño por la carretera con su polvo; el
//    granjero, apoyado en la azada, lo ve venir y saluda;
// 2. [«on»–«when»] inserto en marcha: el sedán de 1952 por la carretera de Utah (postes, salvia y montañas que pasan);
//    dentro, Newhouse al volante con su gorra y su mujer con el pañuelo rojo, que en «wife» se asoma a la ventanilla;
// 3. [«when»–«camera»] B1, la carretera en perspectiva: el coche llega; en «spots» salen los puntos y un «!»; en «pulls
//    over» frena en el arcén con polvo; se abre la puerta, él baja con la cámara y ella señala el cielo;
// 4. [«camera»–«Navy»] B3, el inserto de la cámara de cine sobre el techo: la mano la sujeta; en «films» gira la
//    manivela; en «runs out» (GAG 2) la cola de la película sale disparada y aletea como una serpentina;
// 5. [«Navy»–«but»] C3, el laboratorio de la Marina: los dos analistas pasan la película en el visor; uno gira la
//    manivela, el otro señala en «frame by frame»; en «couldn't say» los dos se encogen con un «?»;
// 6. [«but»–«it was»] la sala de juntas (1953): el panel de científicos ve la película en la pantalla; en «brought together
//    by the CIA» entra el hombre de la CIA y señala la pantalla;
// 7. [«it was»–«and this year»] C4, el visor de cerca: en «seagulls» los puntos se vuelven gaviotas que vuelan al sol y el
//    analista sonríe; en «Newhouse» vuelven a ser puntos; Newhouse entra y niega con la cabeza en «weren't birds»;
// 8. [«and this year»–fin de la frase] inserto de 2026: el escáner pasa la película de la bobina y en el monitor salen los
//    fotogramas con los puntos («digitized»); en «sixth batch» la mano deja la lata en la caja abierta;
// 9. [«That same summer»–«prepared»] C2, la mesa de la CIA: suena el teléfono, el oficinista lo coge en «worried» y cuelga;
//    suena el del fondo (GAG 3); la secretaria entra con el informe en «briefing»;
// 10. [«prepared»–«It spoke»] inserto: el informe abierto sobre la mesa; las franjas negras tapan renglones y la mano
//    estampa el sello en «1952»;
// 11. [«It spoke»–«250»] el mapa de EE. UU. en la pared: caen chinchetas rojas sin parar por todo el país;
// 12. [«250»–«even»] C1, la oficina: en «July alone» todos los teléfonos saltan a la vez (GAG 3) y la gente da un bote;
//    en «Air Force» entra el general de la Fuerza Aérea y habla;
// 13. [«even»–fin] inserto: el corcho con cinco fotos de luces; cuatro se resuelven (globo, avión, gaviota, planeta) con
//    su visto; en «one in five» la mano clava la quinta, que sigue con su luz naranja, y sale el «?» en «unexplained».''', r'''
import { mapaPapel, albersEEUU, chincheta } from '/atomo/plato/escenas/ov-mapas.js';
import { atari, atariDelante } from '/atomo/plato/escenas/at-comun.js';
const ease = (u) => u * u * (3 - 2 * u), K = hex;
const P2 = ⟦tremonton:5.80⟧, P3 = ⟦tremonton:12.00⟧, P4 = ⟦tremonton:17.76⟧, P5 = ⟦gaviotas:21.72⟧, P6 = ⟦gaviotas:26.90⟧, P7 = ⟦gaviotas:32.40⟧, P8 = ⟦gaviotas:39.55⟧;
const P9 = ⟦cia:43.72⟧, P10 = ⟦cia:48.40⟧, P11 = ⟦cia:54.30⟧, P12 = ⟦cia:60.28⟧, P13 = ⟦cia:66.08⟧;
const july = ⟦tremonton:2.98⟧, utah = ⟦tremonton:7.44⟧, newhouse = ⟦tremonton:10.22⟧, wife = ⟦tremonton:11.72⟧;
const spots = ⟦tremonton:12.84⟧, pulls = ⟦tremonton:15.58⟧, over = ⟦tremonton:15.86⟧, grabs = ⟦tremonton:16.70⟧;
const films = ⟦tremonton:18.42⟧, film = ⟦tremonton:19.56⟧, out = ⟦tremonton:20.06⟧;
const studied = ⟦gaviotas:22.54⟧, frame = ⟦gaviotas:23.58⟧, frame2 = ⟦gaviotas:24.12⟧, couldnt = ⟦gaviotas:25.20⟧;
const panel = ⟦gaviotas:28.36⟧, brought = ⟦gaviotas:29.40⟧, cia = ⟦gaviotas:31.10⟧, concluded = ⟦gaviotas:31.64⟧;
const seagulls = ⟦gaviotas:33.90⟧, sunlight = ⟦gaviotas:35.40⟧, newhouse2 = ⟦gaviotas:37.04⟧, always = ⟦gaviotas:37.72⟧, werent = ⟦gaviotas:38.68⟧;
const film2 = ⟦gaviotas:40.62⟧, digitized = ⟦gaviotas:41.46⟧, sixth = ⟦gaviotas:42.52⟧;
const summer = ⟦cia:44.19⟧, worried = ⟦cia:45.53⟧, batch8 = ⟦cia:46.95⟧, briefing = ⟦cia:48.01⟧;
const leaders = ⟦cia:49.79⟧, y1952 = ⟦cia:51.97⟧, spoke = ⟦cia:54.55⟧, sightings = ⟦cia:56.75⟧, years = ⟦cia:59.29⟧;
const julyA = ⟦cia:61.81⟧, alone = ⟦cia:62.15⟧, according = ⟦cia:64.35⟧, airForce = ⟦cia:65.07⟧;
const investigation = ⟦cia:66.75⟧, one = ⟦cia:68.53⟧, five = ⟦cia:69.21⟧, unexplained = ⟦cia:70.01⟧;
const brillo = (x, y, r, c, t) => { for (let a = 0; a < 6.28; a += 0.5) { const rr = r + (Math.sin(t * 8 + a * 3) > 0 ? 1 : 0); R.pset(Math.round(x + Math.cos(a) * rr), Math.round(y + Math.sin(a) * rr), c); } };
const h1 = (k) => { const s = Math.sin(k * 127.1) * 43758.5453; return s - Math.floor(s); };
// el cochecito lejano (de perfil, 14 px) con su polvo
const cochecito = (x, y, t, dir = 1, s = 1) => {
  for (let k = 1; k < 7; k++) { const px = x - dir * (8 + k * 3) * s, r = (1 + (k >> 1)) * s; if (h1(k + Math.floor(t * 6)) > 0.3) R.disco(px, y - s - (k >> 2) * s, r, k < 3 ? K('#e0c8a0') : K('#d0b890')); }
  const q = (a, b, c, d, col) => R.rect(x + a * s, y + b * s, x + c * s, y + d * s, K(col));
  q(-7, -4, 7, -1, '#5ab0a8'); q(-4, -6, 3, -4, '#f0e8c8'); q(-3, -5, -1, -4, '#8ac8e8'); q(1, -5, 2, -4, '#8ac8e8');
  q(-7, -2, 7, -2, '#c8ccd4'); R.disco(x - 4 * s, y, s, K('#1a1a1e')); R.disco(x + 4 * s, y, s, K('#1a1a1e')); R.linea(x - 6 * s, y + s, x + 6 * s, y + s, K('#7a6a50'));
};

// 1 · la carretera desde el arcén: el coche llega pequeño; el granjero lo ve y saluda
const p1 = (t) => {
  const o = { encuadre: 'arcen', camara: 'cerca', puntos: 0 };
  const r = T.carretera(R, t, o);
  const u = ease(tramo(t, 0.3, P2 + 0.3)), cx = Math.round(lerp(r.fuga[0] - 2, r.fuga[0] - 30, u)), cy = Math.round(lerp(r.horizonte + 3, r.horizonte + 24, u));
  cochecito(cx, cy, t, -1, u > 0.55 ? 2 : 1);
  const saluda = t > july + 0.4;
  R.actor(EL.granjero, 176, r.suelo, t, { dir: -1, dedo: saluda && Math.floor(t * 4) % 2 === 0, sostiene: !saluda ? [170, r.suelo - 22] : false, sonrisa: saluda });
  if (!saluda) { R.linea(170, r.suelo - 26, 166, r.suelo, K('#6a4a2a')); R.rect(163, r.suelo - 1, 169, r.suelo, K('#8a8a90')); }
  T.carreteraDelante(R, t, { ...o, coche: false });
};

// 2 · el inserto en marcha: el sedán por la carretera de Utah, con los dos dentro
const p2 = (t) => {
  const v = t * 1.0;
  // el cielo tramado (degradado con trama de puntos), nubes de tres tonos en tres capas y pájaros
  const C0 = [K('#3a74c8'), K('#4a86d4'), K('#5a98dc'), K('#6eaae4'), K('#86bcea'), K('#a2ceee')];
  for (let y = 0; y < 118; y++) { const f = y / 118 * 5, i = Math.floor(f), fr = f - i; for (let x = 0; x < 320; x++) { const umbral = ((x & 3) * 4 + (y & 3)) / 16; R.pset(x, y, fr > umbral ? C0[Math.min(5, i + 1)] : C0[i]); } }
  const nube = (cx, cy, w, c0, c1, c2) => { const pz = [[-0.38, 0.05, 0.2], [-0.12, -0.12, 0.28], [0.16, -0.06, 0.25], [0.38, 0.06, 0.18], [0.02, 0.08, 0.26]];
    for (const [a, b, r] of pz) R.disco(Math.round(cx + a * w), Math.round(cy + b * w + 2), Math.round(r * w), c0);
    for (const [a, b, r] of pz) R.disco(Math.round(cx + a * w), Math.round(cy + b * w), Math.round(r * w), c1);
    for (const [a, b, r] of pz) R.disco(Math.round(cx + a * w - 1), Math.round(cy + b * w - 2), Math.round(r * w * 0.6), c2); };
  [[0, 4, 52, 34], [1, 9, 66, 46], [2, 18, 80, 40]].forEach(([capa, vel, y, w]) => { for (let k = 0; k < 3; k++) { const x = (((k * 150 + capa * 60) - t * vel) % 480 + 480) % 480 - 80;
    nube(x, y + (k % 2) * 6, w + k * 6, K(['#b8c8dc', '#a8bcd4', '#98b0cc'][capa]), K(['#e8eef6', '#dce6f2', '#d0dcec'][capa]), K('#ffffff')); } });
  for (let k = 0; k < 5; k++) { const bx = ((k * 37 + t * 14) % 360) - 20, by = 40 + (k * 13) % 30 + Math.round(Math.sin(t * 2 + k) * 2), ala = Math.sin(t * 10 + k) > 0 ? -1 : 0; R.pset(bx - 1, by + ala, K('#2a2a3a')); R.pset(bx, by, K('#2a2a3a')); R.pset(bx + 1, by + ala, K('#2a2a3a')); }
  // las montañas lejanas con nieve (lentas)
  for (let x = 0; x < 320; x++) { const X = x + v * 6, m = 96 + Math.round(Math.sin(X * 0.021) * 9 + Math.sin(X * 0.057) * 5 + Math.sin(X * 0.13) * 2);
    for (let y = m; y < 118; y++) R.pset(x, y, y < m + 3 && m < 94 ? K('#f0f4f8') : (x + y) % 5 === 0 ? K('#7a8aa8') : K('#8a9ab8')); }
  // las lomas de salvia (medias)
  for (let x = 0; x < 320; x++) { const X = x + v * 22, m = 112 + Math.round(Math.sin(X * 0.03) * 4 + Math.sin(X * 0.09) * 2);
    for (let y = m; y < 136; y++) R.pset(x, y, ((x * 3 + y * 7 + Math.floor(X)) % 11) < 2 ? K('#6a7a58') : y < m + 2 ? K('#a8b08a') : K('#8a9a72')); }
  // árboles y una granja lejana sobre las lomas (medios)
  for (let k = 0; k < 6; k++) { const x = Math.round(((k * 71 - v * 22) % 430 + 430) % 430) - 40, y = 118 + (k % 3) * 3;
    if (k === 2) { R.rect(x, y - 9, x + 12, y, K('#a83a2a')); R.poligono([[x - 1, y - 9], [x + 6, y - 14], [x + 13, y - 9]], K('#5a2a1a')); R.rect(x + 4, y - 4, x + 7, y, K('#3a1a10')); R.rect(x + 15, y - 14, x + 19, y, K('#d8d8d0')); R.disco(x + 17, y - 14, 2, K('#b8b8b0')); }
    else { R.rect(x, y - 4, x + 1, y, K('#4a3424')); R.disco(x, y - 7, 4, K('#4a6a3a')); R.disco(x - 1, y - 8, 2, K('#6a8a4a')); } }
  for (let k = 0; k < 4; k++) { const x = Math.round(((k * 97 + 40 - v * 22) % 400 + 400) % 400) - 30, y = 124 + (k % 2) * 3; R.rect(x, y - 3, x + 6, y - 1, K('#f0ece0')); R.rect(x + 1, y - 2, x + 2, y - 2, K('#3a2a20')); R.rect(x + 6, y - 4, x + 7, y - 3, K('#f0ece0')); R.pset(x + 1, y, K('#3a2a20')); R.pset(x + 5, y, K('#3a2a20')); }
  // el campo y las matas (rápidas), una vaca y el molino que pasan
  for (let y = 128; y < 142; y++) for (let x = 0; x < 320; x++) { const X = Math.floor(x + v * 60); R.pset(x, y, ((X * 7 + y * 13) % 17) < 3 ? K('#b89a60') : K('#c8aa70')); }
  for (let k = 0; k < 9; k++) { const x = Math.round(((k * 47 - v * 60) % 360 + 360) % 360) - 20, y = 130 + (k * 5) % 10; R.disco(x, y, 2 + (k % 2), K('#6a7a50')); R.pset(x - 1, y - 2, K('#8a9a6a')); }
  { const x = Math.round(((260 - v * 22) % 420 + 420) % 420) - 50; R.rect(x, 104, x + 1, 120, K('#5a4a3a')); const a = t * 5; for (let i = 0; i < 4; i++) { const ang = a + i * 1.57; R.linea(x, 104, x + Math.round(Math.cos(ang) * 6), 104 + Math.round(Math.sin(ang) * 6), K('#7a6a5a')); } }
  // la cerca de alambre junto a la carretera (rápida)
  for (let x = 0; x < 320; x++) { const X = Math.floor(x + v * 100); if (X % 26 === 0) { R.rect(x, 130, x + 1, 141, K('#6a4a2a')); R.pset(x, 130, K('#9a7a4a')); } if (X % 2 === 0) { R.pset(x, 133, K('#5a5a5a')); R.pset(x, 137, K('#5a5a5a')); } }
  // los postes de teléfono con sus cables (muy rápidos)
  const pos = []; for (let k = 0; k < 4; k++) pos.push(Math.round(((k * 110 - v * 150) % 440 + 440) % 440) - 60);
  for (let i = 0; i < pos.length; i++) { const x = pos[i]; R.rect(x, 62, x + 2, 140, K('#4a3424')); R.rect(x + 2, 62, x + 2, 140, K('#2a1a10')); R.rect(x - 7, 66, x + 9, 67, K('#4a3424')); for (const dx of [-6, 1, 8]) R.pset(x + dx, 65, K('#e8e8e0')); }
  for (const dy of [0]) for (let x = 0; x < 320; x++) { let near = 1e9, nx = 0; for (const p of pos) { const d = x - p; if (d >= 0 && d < near) { near = d; nx = p; } } const f = near / 110; if (near < 110) R.pset(x, 66 + dy + Math.round(Math.sin(f * Math.PI) * 6), K('#2a2a2a')); }
  // la carretera: asfalto, la línea amarilla que corre y el arcén de grava
  for (let y = 142; y < 180; y++) for (let x = 0; x < 320; x++) { const X = Math.floor(x + v * 160); R.pset(x, y, y > 172 ? (((X * 5 + y * 3) % 7) < 2 ? K('#8a7a60') : K('#b8a080')) : ((X * 7 + y * 11) % 23) < 2 ? T.C.asfaltoS : T.C.asfalto); }
  R.rect(0, 142, 319, 142, K('#8a8a80'));
  for (let x = 0; x < 320; x++) { const X = Math.floor(x + v * 160); if ((X % 40) < 22) { R.pset(x, 176 - 18, T.C.lineaAm); } }
  // el coche, con un leve bote, y dentro él (gorra blanca) y ella (pañuelo rojo)
  const bote = Math.sin(t * 9) > 0.6 ? 1 : 0, CX = 160, CY = 168 - bote;
  const rc = T.c_coche52(R, CX, CY, t, { escala: 2, dir: 1, motor: true });
  const [tx, ty] = rc.techo, asoma = ease(tramo(t, wife - 0.1, wife + 0.4));
  const cabeza = (x, y, pelo, gorra) => { R.disco(x, y, 4, K('#2a1a14')); R.disco(x, y, 3, K('#e8b890')); R.rect(x - 4, y - 4, x + 4, y - 2, pelo); R.pset(x - 3, y + 1, K('#e88a70')); if (gorra) { R.rect(x - 4, y - 4, x + 4, y - 3, K('#f6f6f6')); R.rect(x - 4, y - 2, x + 4, y - 2, K('#1c1c24')); } R.pset(x + 1, y, K('#1a1424')); };
  cabeza(tx + 14, ty + 9, K('#2a1c14'), true);
  cabeza(tx + 30 + Math.round(asoma * 2), ty + 9 - Math.round(asoma * 2), K('#c8303a'), false);
  if (asoma > 0.6) R.icono('!', tx + 32, ty - 10, K('#fff6c0'));
};

// 3 · la carretera en perspectiva: el coche llega, ella ve las luces, él frena en el arcén y baja a filmar
const p3 = (t) => {
  const puntos = tramo(t, spots - 0.4, spots + 0.4);
  const r = T.carretera(R, t, { encuadre: 'arcen', camara: 'general', coche: false, puntos });
  const [gx] = r.coche, llega = 1 - (1 - tramo(t, P3, over)) ** 2, cx = Math.round(lerp(360, gx, llega));
  const puerta = tramo(t, over + 0.15, over + 0.5);
  T.c_coche52(R, cx, r.suelo, t, { dir: -1, puerta, motor: t < over + 0.6 });
  if (t > spots && t < spots + 1.6) { const bx = cx - 4, by = r.suelo - 34 - Math.round(Math.abs(Math.sin((t - spots) * 6)) * 2); R.icono('!', bx - 3, by - 6, K('#fff6c0'), K('#1a1424'), 2); }
  // él baja por la puerta y va al campo; en «grabs» levanta la cámara hacia los puntos
  const sale = ease(tramo(t, over + 0.45, grabs + 0.2)), nx = Math.round(lerp(gx - 16, gx + 36, sale));
  if (t > over + 0.45) { const alza = t > grabs; const a = R.actor(EL.newhouseUF, nx, r.suelo, t, { dir: 1, anda: sale > 0 && sale < 1, sostiene: alza ? [nx + 16, r.suelo - 22] : false });
    if (alza) T.c_camaraCine(R, a.mano[0] + 2, a.mano[1] + 2, t, { dir: 1, rueda: t > grabs + 0.5 }); }
  // ella sale por delante del coche y señala el cielo
  const ella = ease(tramo(t, over + 0.3, over + 1.0)), ex = Math.round(lerp(gx - 30, gx - 44, ella));
  if (t > over + 0.3) R.actor(EL.senoraNewhouseUF, ex, r.suelo + 2, t, { dir: 1, anda: ella > 0 && ella < 1, dedo: ella >= 1, sorpresa: ella >= 1, habla: ella >= 1 && Math.sin(t * 9) > 0 });
  T.carreteraDelante(R, t, { encuadre: 'arcen', camara: 'general', polvo: tramo(t, pulls - 0.2, P4 + 0.4) });
};

// 4 · la cámara de cine en el techo: filma; GAG 2: la película se acaba y la cola sale aleteando
const p4 = (t) => {
  const fin = tramo(t, film - 0.05, out + 0.6);
  const r = T.carretera(R, t, { encuadre: 'arcen', camara: 'detalle', puntos: 1, rueda: t > films - 0.1, fin });
  const sacude = fin > 0 && fin < 0.4 ? Math.round(Math.sin(t * 40)) : 0;
  T.brazo(R, 40, 196, r.mano[0] + sacude, r.mano[1], '#1e2a4a', 1, { codo: [70, 160] });
};

// 5 · el laboratorio de la Marina: el visor, fotograma a fotograma; «couldn't say»
const p5 = (t) => {
  const r = T.oficina52(R, t, { encuadre: 'laboratorio', camara: 'general', visor: tramo(t, studied, frame) });
  const gira = t > frame - 0.3 && t < couldnt, enc = t > couldnt;
  const a1 = R.actor(EL.analistaMarinaUF, 106, r.suelo, t, { dir: 1, sostiene: gira ? [128 + Math.round(Math.sin(t * 6) * 2), 134 + Math.round(Math.cos(t * 6) * 2)] : false, triste: enc, habla: t < frame && t > P5 + 0.6 && Math.sin(t * 8) > 0 });
  R.actor(EL.analistaMarina2UF, 206, r.suelo, t, { dir: -1, dedo: t > frame2 - 0.2 && t < couldnt - 0.1, triste: enc, sorpresa: t > frame2 && t < couldnt });
  if (enc) { const b = Math.round(Math.abs(Math.sin((t - couldnt) * 5)) * 2) * (t < couldnt + 1 ? 1 : 0); R.icono('?', 106, r.suelo - 44 - b, K('#fff6c0'), K('#1a1424'), 2); R.icono('?', 206, r.suelo - 44 - b, K('#fff6c0'), K('#1a1424'), 2); }
  T.oficina52Delante(R, t, { encuadre: 'laboratorio', camara: 'general' });
};

// la película de Tremonton en una pantalla [x0, y0, x1, y1]: cielo de la película con grano y los puntos
const pelicula = (x0, y0, x1, y1, t, n = 12) => {
  R.recorte([x0, y0, x1, y1]);
  const f = Math.floor(t * 2);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const g = h1(x * 3.1 + y * 7.7 + f * 13.3); R.pset(x, y, g < 0.012 ? K('#e8e8e0') : g > 0.99 ? K('#4a4e56') : (y - y0) < (y1 - y0) * 0.4 ? K('#9aa0a8') : K('#b0b4b8')); }
  for (let k = 0; k < n; k++) { const cx = Math.round(lerp(x0 + 0.7 * (x1 - x0), x0 + 0.3 * (x1 - x0), (k / n + t * 0.05) % 1) + Math.sin(k * 3 + f) * 3), cy = Math.round(y0 + (0.3 + 0.4 * h1(k + 5)) * (y1 - y0) + Math.cos(k * 2 + f * 0.7) * 2);
    R.disco(cx, cy, 2, K('#f0f0f0')); R.pset(cx, cy, K('#ffffff')); if ((k + f) % 3 === 0) { R.pset(cx - 3, cy, K('#e8e8e8')); R.pset(cx + 3, cy, K('#e8e8e8')); } }
  if (f % 4 === 1) R.linea(x0 + 20 + (f * 37) % (x1 - x0 - 40), y0, x0 + 20 + (f * 37) % (x1 - x0 - 40), y1, K('#e8e8e0'));
  R.linea(x0, y0 + Math.round(((t * 2) % 1) * (y1 - y0)), x1, y0 + Math.round(((t * 2) % 1) * (y1 - y0)), K('#2a2a30'));
  R.recorte(null);
};

// 6 · la sala de juntas (1953): el panel de científicos ve la película; entra el hombre de la CIA
const p6 = (t) => {
  const o = { encuadre: 'juntas', grafica: 0, sillas: [52, 96, 140, 184, 228] };
  atari(R, t, o);
  pelicula(142, 24, 250, 98, t);
  const sent = 150;
  const gira = t > panel - 0.2 && t < brought;
  [[EL.profesor, 45], [EL.fisicoAK, 89], [EL.cientificoSRI, 133], [EL.analistaMarina2UF, 177], [EL.fisico2AK, 221]].forEach(([d, x], i) =>
    R.actor(d, x, sent, t, { dir: i < 2 ? 1 : gira && i === 2 ? -1 : 1, habla: gira && i === 2 && Math.sin(t * 9) > 0, sorpresa: t > cia && t < concluded + 0.3 && i % 2 === 0, sonrisa: t > concluded }));
  // el hombre de la CIA entra por la puerta y señala la pantalla en «CIA»
  const e = ease(tramo(t, brought - 0.5, cia - 0.3)), ex = Math.round(lerp(300, 266, e));
  if (t > brought - 0.6) R.actor(EL.oficinistaCia2UF, ex, 150, t, { dir: -1, anda: e > 0 && e < 1, dedo: t > cia - 0.2, habla: t > cia && Math.sin(t * 8) > 0 });
  atariDelante(R, t, o);
};

// 7 · el visor de cerca: los puntos se vuelven gaviotas; Newhouse niega con la cabeza
const p7 = (t) => {
  const gav = tramo(t, seagulls - 0.4, seagulls + 0.4) * (1 - tramo(t, newhouse2 - 0.2, newhouse2 + 0.4));
  const r = T.oficina52(R, t, { encuadre: 'laboratorio', camara: 'cerca', visor: 1, gaviotas: gav });
  R.actor(EL.analistaMarinaUF, 40, r.suelo, t, { dir: 1, dedo: t > seagulls - 0.1 && t < sunlight + 0.6, sonrisa: t > seagulls && t < newhouse2 + 0.5, habla: t > P7 + 0.3 && t < seagulls && Math.sin(t * 8) > 0 });
  const e = ease(tramo(t, sunlight + 0.4, newhouse2 + 0.2)), nx = Math.round(lerp(330, 262, e));
  const niega = t > werent - 0.1 && t < werent + 0.9;
  R.actor(EL.newhouseUF, nx, r.suelo, t, { dir: niega ? (Math.floor(t * 8) % 2 ? 1 : -1) : -1, anda: e > 0 && e < 1, enfado: t > always - 0.2, habla: t > always && t < werent + 0.6 && Math.sin(t * 9) > 0 });
  T.oficina52Delante(R, t, { encuadre: 'laboratorio', camara: 'cerca' });
};

// 8 · 2026: el escáner pasa la película; en el monitor, los fotogramas con los puntos; la lata entra en la caja
const p8 = (t) => {
  // la pared de bloques del archivo, con estanterías desenfocadas y la luz del fluorescente
  for (let y = 0; y < 112; y++) for (let x = 0; x < 320; x++) { const bloque = (y % 12 === 0) || ((x + (Math.floor(y / 12) % 2) * 12) % 24 === 0); R.pset(x, y, bloque ? K('#8a8e86') : ((x * 7 + y * 5) % 19 === 0 ? K('#a8aca2') : K('#b8bcb2'))); }
  for (const sx of [8, 100]) { R.rect(sx, 22, sx + 70, 100, K('#6a7270')); for (const by of [22, 48, 74, 100]) R.rect(sx, by, sx + 70, by + 2, K('#4a5250'));
    for (let k = 0; k < 6; k++) for (const by of [24, 50, 76]) { const bx = sx + 3 + k * 11; R.rect(bx, by + 6, bx + 9, by + 23, [K('#b89868'), K('#c8a878'), K('#a8885a')][(k + by) % 3]); R.rect(bx + 2, by + 10, bx + 7, by + 13, K('#e8e0c8')); } }
  R.rect(0, 112, 319, 113, K('#3a3a3e'));
  // la mesa
  for (let y = 114; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, ((x + y * 3) % 29) < 2 ? K('#4a4e5a') : y < 117 ? K('#7a7e8a') : K('#5a5e6a'));
  // la caja abierta del lote, a la izquierda
  T.c_caja(R, 46, 160, t, { escala: 3, abre: 1, contenido: true, escudo: 'pentagono' });
  // el escáner con la bobina que gira y la película que entra
  const gira = t * 3, bx = 112, by = 150;
  R.rect(bx - 2, by - 26, bx + 52, by, K('#2a2a30')); R.rect(bx, by - 24, bx + 50, by - 2, K('#4a4a54')); R.rect(bx + 30, by - 20, bx + 46, by - 12, K('#e8f0ff')); R.rect(bx + 4, by - 6, bx + 10, by - 4, K('#3aff7a'));
  R.disco(bx + 12, by - 34, 13, K('#1a1a1e')); R.disco(bx + 12, by - 34, 11, K('#5a4a3a')); R.disco(bx + 12, by - 34, 3, K('#c8ccd4'));
  for (let i = 0; i < 3; i++) { const a = gira + i * 2.09; R.disco(bx + 12 + Math.round(Math.cos(a) * 7), by - 34 + Math.round(Math.sin(a) * 7), 2, K('#2a2a2e')); }
  R.linea(bx + 24, by - 36, bx + 36, by - 22, K('#3a2a1a')); R.linea(bx + 25, by - 36, bx + 37, by - 22, K('#6a5a3a'));
  // el monitor con los fotogramas que se van llenando y, en «digitized», la película que corre con los puntos
  const MX0 = 180, MY0 = 36, MX1 = 268, MY1 = 100;
  R.rect(MX0 - 3, MY0 - 3, MX1 + 3, MY1 + 3, K('#1a1a1e')); R.rect(220, MY1 + 3, 226, 122, K('#2a2a30')); R.rect(206, 122, 240, 125, K('#2a2a30'));
  R.rect(MX0, MY0, MX1, MY1, K('#101418'));
  const llena = 0.15 + 0.85 * tramo(t, P8, digitized);
  if (t < digitized) { const n = Math.floor(llena * 12); for (let k = 0; k < n; k++) { const fx = MX0 + 4 + (k % 4) * 21, fy = MY0 + 4 + Math.floor(k / 4) * 20; R.rect(fx, fy, fx + 18, fy + 16, K('#9aa0a8')); for (let d = 0; d < 3; d++) R.pset(fx + 6 + d * 4, fy + 6 + (d % 2) * 3, K('#ffffff')); } }
  else pelicula(MX0 + 2, MY0 + 2, MX1 - 2, MY1 - 10, t, 10);
  R.rect(MX0 + 2, MY1 - 6, MX1 - 2, MY1 - 4, K('#2a3038')); R.rect(MX0 + 2, MY1 - 6, MX0 + 2 + Math.round((MX1 - MX0 - 4) * llena), MY1 - 4, K('#3ac8a8'));
  // papeles, una carpeta tachada y el flexo
  T.c_carpeta(R, 130, 172, t, { abierta: true, escala: 2, tachado: 0.7, semilla: 5 });
  R.rect(286, 60, 290, 112, K('#2a2a30')); R.linea(290, 60, 306, 50, K('#2a2a30')); R.poligono([[300, 46], [314, 50], [310, 58], [298, 54]], K('#3a3a44'));
  for (let y = 58; y < 112; y++) { const w = Math.round((y - 58) * 0.35); for (let x = 306 - w; x <= 306 + w; x++) if (((x + y) & 1) && x < 320) R.pset(x, y, K('#e8e4c8')); }
  // la taza y el teclado
  R.rect(196, 140, 256, 146, K('#1a1a1e')); for (let x = 198; x < 254; x += 3) R.pset(x, 142, K('#5a5a64'));
  R.rect(276, 132, 286, 146, K('#e8e8f0')); R.rect(286, 136, 289, 142, K('#e8e8f0')); R.rect(277, 133, 285, 134, K('#4a2a18'));
  // la lata de la película: la mano la deja en la caja en «sixth batch»
  const u = ease(tramo(t, sixth - 1.1, sixth)), lx = Math.round(lerp(176, 50, u)), ly = Math.round(lerp(150, 126, u) - Math.sin(u * Math.PI) * 18);
  if (t < sixth + 0.05) { R.disco(lx, ly, 9, K('#3a3e46')); R.disco(lx, ly, 8, K('#9aa0aa')); R.disco(lx, ly, 6, K('#b8bec8')); R.disco(lx, ly, 2, K('#5a5e66')); R.rect(lx - 4, ly - 8, lx + 4, ly - 7, K('#c8303a')); R.pset(lx - 3, ly - 3, K('#ffffff'));
    T.brazo(R, lx + 60, ly + 64, lx + 8, ly + 2, '#2a3a5a', -1, { codo: [lx + 44, ly + 30] }); }
  else { T.c_caja(R, 46, 160, t, { escala: 3, abre: 1, contenido: true, escudo: 'pentagono' }); R.disco(48, 132, 4, K('#9aa0aa')); R.rect(45, 129, 51, 129, K('#c8303a')); }
};

// 9 · la mesa de la CIA de cerca: suena el teléfono, lo coge y cuelga; suena el del fondo; llega la secretaria
const p9 = (t) => {
  const coge = t > worried - 0.1 && t < worried + 1.0;
  const suena = t > summer && t < worried - 0.1 ? [0] : t > worried + 1.3 ? [1] : [];
  const o = { encuadre: 'cia', camara: 'cerca', suena, salta: 1, descolgado: coge ? 0 : undefined, teclea: t < summer + 0.2 ? tramo(t, P9, summer + 0.2) : 0 };
  const r = T.oficina52(R, t, o);
  const ox = 210;
  const a = R.actor(EL.oficinistaCiaUF, ox, r.detras, t, { dir: t > worried + 1.4 ? -1 : 1, sostiene: coge ? [ox + 12, r.detras - 22] : t < summer ? [ox + 20 + Math.round(Math.sin(t * 14)), r.detras - 12] : false, enfado: t > worried, sorpresa: t > summer && t < worried, habla: coge && Math.sin(t * 9) > 0 });
  if (coge) { const [hx, hy] = a.mano; R.rect(hx - 1, hy - 5, hx + 1, hy + 2, T.C.baquelita); R.rect(hx - 2, hy - 6, hx + 1, hy - 5, T.C.baquelita); R.rect(hx - 2, hy + 2, hx + 1, hy + 3, T.C.baquelita); }
  // la secretaria entra con el informe y lo levanta en «briefing»
  const e = ease(tramo(t, batch8 - 0.4, briefing - 0.1)), sx = Math.round(lerp(-16, 76, e));
  const s = R.actor(EL.secretariaCiaUF, sx, r.suelo, t, { dir: 1, anda: e > 0 && e < 1, sostiene: t > briefing - 0.1 ? [sx + 18, r.suelo - 24] : true, sonrisa: t > briefing });
  { const [hx, hy] = s.mano; R.rect(hx - 5, hy - 3, hx + 5, hy + 3, K('#a07a40')); R.rect(hx - 4, hy - 2, hx + 4, hy + 2, K('#c8a060')); R.rect(hx - 1, hy - 1, hx + 2, hy + 1, K('#c8303a')); }
  T.oficina52Delante(R, t, o);
};

// 10 · el informe abierto sobre la mesa: las franjas tapan renglones y la mano estampa el sello en «1952»
const p10 = (t) => {
  // la pared oliva con el arrimadero y la persiana (rayas de luz) arriba; la mesa de roble con vetas
  for (let y = 0; y < 64; y++) for (let x = 0; x < 320; x++) R.pset(x, y, y > 56 ? (x % 16 === 0 ? K('#3a2a18') : K('#4e3a24')) : y > 52 ? K('#6a5034') : ((x * 3 + y * 7) % 13 === 0) ? T.C.oliva52S : T.C.oliva52);
  // la ventana con la persiana: rayas de luz y el cordón que se mece
  R.rect(176, 8, 238, 52, K('#4e3a24')); for (let y = 11; y < 50; y++) for (let x = 179; x < 236; x++) R.pset(x, y, (y % 4) < 2 ? K('#e8e4c0') : K('#a8a080'));
  { const c = Math.round(Math.sin(t * 1.3) * 2); R.linea(232, 12, 232 + c, 46, K('#e8e0c8')); R.disco(232 + c, 47, 1, K('#c8b890')); }
  // el reloj de pared y el perchero con el sombrero
  R.disco(146, 32, 10, K('#3a2a18')); R.disco(146, 32, 8, K('#f0ead8')); { const a = t * 6.28 / 60; R.linea(146, 32, 146 + Math.round(Math.sin(a) * 6), 32 - Math.round(Math.cos(a) * 6), K('#c8303a')); } R.linea(146, 32, 150, 30, K('#1a1a1e')); R.linea(146, 32, 146, 26, K('#1a1a1e'));
  R.rect(26, 26, 62, 50, K('#3a2a18')); R.rect(28, 28, 60, 48, K('#8ab8d8')); R.poligono([[28, 42], [38, 36], [48, 40], [60, 34], [60, 48], [28, 48]], K('#5a7a4a')); R.poligono([[28, 46], [44, 42], [60, 45], [60, 48], [28, 48]], K('#3a5a32')); R.disco(52, 33, 2, K('#f8e8a0')); R.linea(32, 32, 36, 31, K('#e8eef6'));
  R.rect(110, 14, 112, 52, K('#3a2a18')); R.rect(102, 14, 120, 16, K('#3a2a18')); R.disco(111, 20, 5, K('#5a4a3a')); R.rect(104, 22, 118, 23, K('#3a2a20'));
  for (let y = 64; y < 180; y++) for (let x = 0; x < 320; x++) { const v = Math.sin(y * 0.9 + Math.sin(x * 0.015) * 2.2 + Math.sin(x * 0.11) * 0.3); R.pset(x, y, v > 0.92 ? K('#a87848') : v < -0.9 ? K('#6a4428') : ((x * 7 + y * 3) % 31 === 0) ? K('#7a4c2c') : K('#8a5a34')); }
  R.rect(0, 64, 319, 65, K('#c8946a'));
  // cosas de la mesa: la máquina de escribir a la derecha (debajo de la esquina de Atom), el cenicero, los lápices y el teléfono
  R.rect(252, 70, 318, 112, K('#1a1a1e')); R.rect(256, 74, 314, 96, K('#2a2a30')); for (let k = 0; k < 4; k++) for (let x = 260 + k; x < 312; x += 6) R.disco(x, 100 + k * 3, 1, K('#c8ccd4'));
  R.rect(262, 58, 308, 72, K('#f0ead8')); for (let y = 61; y < 70; y += 3) R.linea(266, y, 302 - (y % 2) * 8, y, K('#8a8478'));
  R.rect(18, 150, 40, 170, K('#3a2418')); R.rect(20, 152, 38, 168, K('#e8e8ec')); R.rect(22, 154, 36, 160, K('#4a2a18')); R.rect(38, 156, 44, 164, K('#e8e8ec')); R.rect(18, 171, 42, 172, K('#5a3a20'));
  R.rect(14, 78, 26, 100, K('#3a5a3a')); for (const [dx, c] of [[2, '#e8c040'], [5, '#c8303a'], [8, '#2a4a8a']]) R.rect(14 + dx, 70, 15 + dx, 78, K(c));
  T.c_telefono52(R, 40, 128, t, { escala: 1.5 });
  // el informe
  const tach = tramo(t, P10 + 0.6, leaders + 0.9), sello = t > y1952;
  T.c_carpeta(R, 156, 158, t, { abierta: true, escala: 5, tachado: tach, sello, semilla: 3 });
  if (sello && t < y1952 + 0.5) brillo(186, 134, 14, K('#ff8a7a'), t);
  // la mano con el tampón: llega, baja en «1952» y se va
  const llega = ease(tramo(t, leaders, y1952 - 0.3)), baja = t > y1952 - 0.3 && t < y1952 + 0.25 ? Math.sin(tramo(t, y1952 - 0.3, y1952 + 0.25) * Math.PI) : 0, va = ease(tramo(t, y1952 + 0.4, y1952 + 1.2));
  if (llega > 0 && va < 1) { const hx = Math.round(lerp(300, 200, llega) + va * 120), hy = Math.round(lerp(150, 110, llega) + baja * 14 + va * 40);
    R.rect(hx - 12, hy + 4, hx - 2, hy + 8, K('#3a2a1a')); R.rect(hx - 11, hy + 8, hx - 3, hy + 10, K('#a81a1a')); R.rect(hx - 9, hy - 2, hx - 5, hy + 4, K('#6a4020')); R.disco(hx - 7, hy - 4, 3, K('#8a5a30'));
    T.brazo(R, hx + 60, hy + 70, hx, hy, '#e8e8ec', -1, { codo: [hx + 40, hy + 26] }); }
};

// 11 · el mapa de EE. UU. de la pared: caen chinchetas sin parar
const PU = albersEEUU([14, 34, 252, 172]);
const SIT = []; for (let k = 0; k < 110; k++) { let lo = -122 + 50 * h1(k * 3 + 1), la = 30 + 17 * h1(k * 7 + 2); if (lo > -82 && la < 34) la += 6; if (lo > -76) lo -= 6; if (lo < -117 && la < 34) la += 5; SIT.push([lo, la]); }
const p11 = (t) => {
  mapaPapel(R, t, PU, { eeuu: true, reticula: 5, mesa: 8 });
  const n = SIT.length;
  SIT.forEach(([lo, la], i) => { const t0 = lerp(spoke, years, (i / n) ** 0.8); if (t < t0) return; const [x, y] = PU([lo, la]); chincheta(R, Math.round(x), Math.round(y), t, i % 9 === 0 ? K('#e8c040') : K('#d8302a'), { baja: Math.min(1, (t - t0) / 0.25) }); });
  // la de Tremonton, la primera, con su pulso
  const [ux, uy] = PU([-112.2, 41.7]); chincheta(R, Math.round(ux), Math.round(uy), t, K('#3a8ae8'), { baja: tramo(t, P11 + 0.05, P11 + 0.35), pulso: true });
};

// 12 · la oficina de la CIA: en «July alone» todos los teléfonos saltan; entra el general de la Fuerza Aérea
const p12 = (t) => {
  const tel = t < julyA - 0.15 ? 0.55 : t < according - 0.4 ? lerp(0.8, 1, tramo(t, julyA - 0.15, alone + 0.3)) : 0.35;
  const o = { encuadre: 'cia', camara: 'general', chinchetas: lerp(0.7, 1, tramo(t, P12, according)), telefonos: tel };
  const r = T.oficina52(R, t, o);
  const bote = t > julyA && t < alone + 0.5, entra = ease(tramo(t, according - 0.5, airForce - 0.2)), gx = Math.round(lerp(-4, 34, entra));
  const mira = t > according ? -1 : 1;
  R.actor(EL.oficinistaCia2UF, 106, r.suelo, t, { dir: mira, sorpresa: bote, salto: bote ? 2 : 0, dedo: t > alone + 0.5 && t < according - 0.3 });
  R.actor(EL.oficinistaCiaUF, 192, r.suelo, t, { dir: mira, sorpresa: bote, salto: bote && t > julyA + 0.1 ? 2 : 0, enfado: t > alone + 0.5 && t < according });
  R.actor(EL.secretariaCiaUF, 280, r.suelo, t, { dir: mira, sorpresa: bote, salto: bote && t > julyA + 0.05 ? 1 : 0, sostiene: t < julyA ? [270, r.suelo - 26] : false });
  if (t > according - 0.6) R.actor(EL.generalAF, gx, r.suelo, t, { dir: 1, anda: entra > 0 && entra < 1, habla: t > airForce - 0.3 && Math.sin(t * 9) > 0, dedo: t > airForce + 0.3 });
  T.oficina52Delante(R, t, o);
};

// 13 · el corcho: cinco fotos de luces; cuatro se resuelven y la quinta se queda con su luz y el «?»
const p13 = (t) => {
  // la pared oliva y el corcho con su marco
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, ((x * 5 + y * 3) % 17 === 0) ? T.C.oliva52S : T.C.oliva52);
  R.rect(10, 24, 270, 150, K('#5a3a20')); R.rect(13, 27, 267, 147, K('#3a2210'));
  for (let y = 28; y < 147; y++) for (let x = 14; x < 267; x++) { const g = h1(x * 1.7 + y * 3.3); R.pset(x, y, g < 0.18 ? K('#9a6a38') : g > 0.9 ? K('#d8a868') : K('#b8844c')); }
  // papeles viejos y un recorte con sello alrededor
  const hoja = (x, y, w, hh, sello) => { R.rect(x + 1, y + 1, x + w + 1, y + hh + 1, K('#6a4a28')); R.rect(x, y, x + w, y + hh, K('#ece4cc')); for (let yy = y + 4; yy < y + hh - 2; yy += 3) R.linea(x + 3, yy, x + w - 3 - (yy % 2) * 4, yy, K('#8a8478')); if (sello) { R.rect(x + w - 10, y + 2, x + w - 3, y + 7, K('#c8303a')); R.rect(x + w - 9, y + 3, x + w - 4, y + 6, K('#f0d0c8')); R.pset(x + w - 7, y + 4, K('#c8303a')); } chincheta(R, x + w / 2, y + 2, t, K('#3a8ae8')); };
  hoja(22, 32, 34, 26, true); hoja(214, 118, 40, 24, false); hoja(70, 122, 30, 22, false); hoja(150, 32, 30, 22, false);
  // el hilo rojo entre las fotos
  for (let x = 48; x < 242; x++) R.pset(x, 74 + Math.round(Math.sin((x - 48) / 194 * Math.PI) * 4), K('#c8302a'));
  const fotos = [[30, 'globo'], [78, 'avion'], [126, 'gaviota'], [174, 'planeta'], [222, 'nada']];
  const resuelve = [investigation + 0.2, investigation + 0.65, investigation + 1.1, investigation + 1.55];
  fotos.forEach(([x, tipo], i) => {
    const y = 72, w = 38, hh = 40, clava = i === 4 ? tramo(t, one - 0.3, five) : 1;
    if (clava <= 0) return;
    const dy = Math.round((1 - clava) * 20), dx = Math.round((1 - clava) * 30);
    R.rect(x + dx + 2, y + dy + 2, x + dx + w + 2, y + dy + hh + 2, K('#5a3a18')); R.rect(x + dx, y + dy, x + dx + w, y + dy + hh, K('#f4f0e6'));
    const X0 = x + dx + 3, Y0 = y + dy + 3, X1 = x + dx + w - 3, Y1 = y + dy + hh - 7;
    for (let yy = Y0; yy <= Y1; yy++) for (let xx = X0; xx <= X1; xx++) R.pset(xx, yy, h1(xx * 2.1 + yy * 5.3) < 0.05 ? K('#5a6a8a') : yy < Y0 + 8 ? K('#1a2440') : K('#2a3658'));
    const cx = (X0 + X1) >> 1, cy = (Y0 + Y1) >> 1, hecho = i < 4 && t > resuelve[i], u = i < 4 ? tramo(t, resuelve[i] - 0.15, resuelve[i] + 0.15) : 0;
    if (!hecho || u < 0.5) { R.disco(cx, cy, 2, i === 4 ? T.C.orbe : K('#f0f0e0')); R.pset(cx, cy, K('#ffffff')); if (i === 4) brillo(cx, cy, 4 + (Math.sin(t * 4) > 0 ? 1 : 0), T.C.orbeL, t); }
    else {
      if (tipo === 'globo') { R.disco(cx, cy - 2, 4, K('#e8e8f0')); R.pset(cx - 1, cy - 4, K('#ffffff')); R.linea(cx, cy + 2, cx, cy + 7, K('#c8ccd4')); R.rect(cx - 1, cy + 7, cx + 1, cy + 8, K('#8a8a90')); }
      if (tipo === 'avion') { R.linea(cx - 6, cy, cx + 6, cy, K('#c8ccd4')); R.linea(cx - 1, cy - 4, cx + 1, cy + 4, K('#c8ccd4')); R.pset(cx - 6, cy, Math.sin(t * 8) > 0 ? K('#ff3a2a') : K('#3a3a3a')); R.pset(cx + 6, cy, K('#3aff7a')); }
      if (tipo === 'gaviota') { const ala = Math.sin(t * 9) > 0 ? -2 : 0; R.linea(cx - 5, cy + ala, cx, cy, K('#f4f4f4')); R.linea(cx, cy, cx + 5, cy + ala, K('#f4f4f4')); R.pset(cx, cy + 1, K('#e8c040')); }
      if (tipo === 'planeta') { R.disco(cx, cy, 2, K('#fff6c0')); R.linea(cx - 5, cy, cx + 5, cy, K('#fff6c0')); R.linea(cx, cy - 5, cx, cy + 5, K('#fff6c0')); }
      // el visto verde debajo de la foto
      const vx = x + dx + w / 2 - 3, vy = y + dy + hh - 5; R.linea(vx, vy, vx + 2, vy + 2, K('#2a8a3a')); R.linea(vx + 2, vy + 2, vx + 7, vy - 3, K('#2a8a3a')); R.linea(vx + 1, vy, vx + 3, vy + 2, K('#3aaa4a'));
    }
    if (clava >= 1) chincheta(R, x + dx + w / 2, y + dy + 2, t, i === 4 ? K('#d8302a') : K('#e8c040'));
    if (i === 4 && t > unexplained - 0.1) { const b = Math.round(Math.abs(Math.sin((t - unexplained) * 5)) * 2); R.icono('?', x + dx + w / 2 - 7, y + dy - 26 - b, K('#fff6c0'), K('#1a1424'), 2); brillo(cx, cy, 9, K('#ffd27a'), t); }
  });
  // en la pared de la derecha: un cuadro con un avión y el interruptor de la luz
  R.rect(278, 66, 312, 92, K('#3a2a18')); R.rect(280, 68, 310, 90, K('#a8c8e0')); R.rect(280, 82, 310, 90, K('#c8b890')); R.linea(286, 76, 302, 76, K('#4a4a54')); R.linea(294, 72, 292, 80, K('#4a4a54'));
  R.rect(290, 112, 298, 124, K('#e8e0c8')); R.rect(293, 115, 295, 119, K('#8a8270'));
  // la mano que clava la quinta foto en «one in five» y se va
  const llega = ease(tramo(t, one - 0.4, five)), va = ease(tramo(t, five + 0.3, five + 1.1));
  if (llega > 0 && va < 1) { const hx = Math.round(lerp(300, 266, llega) + va * 80), hy = Math.round(lerp(120, 94, llega) + va * 30); T.brazo(R, hx + 70, hy + 60, hx, hy, '#e8e8ec', -1, { codo: [hx + 46, hy + 22] }); }
  // abajo, el canto de la mesa con el teléfono y la lámpara
  for (let y = 152; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, y < 155 ? K('#c8946a') : ((x + y * 5) % 23) < 2 ? K('#5a3a20') : K('#8a5a34'));
  T.c_telefono52(R, 296, 170, t, { escala: 1.5 });
};

const año = (t) => (t >= P6 && t < P8 ? 1953 : t >= P8 && t < P9 ? 2026 : 1952);
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11], [P12, p12], [P13, p13]], {
  cartela: '1952', año,
  efectos: [[july + 0.6, 'coche'], [utah, 'motor'], [spots, 'pop'], [pulls, 'coche'], [over + 0.2, 'puerta'], [films, 'zumbido'], [out - 0.1, 'boing'], [out + 0.3, 'papel'],
    [frame, 'tic'], [couldnt + 0.1, 'pop'], [panel, 'papel'], [cia - 0.2, 'pasos'], [seagulls, 'pajaros'], [sunlight, 'brillo'], [werent, 'pasos'],
    [digitized, 'bip'], [sixth, 'toc'], [summer, 'ring'], [worried + 1.0, 'cuelga'], [worried + 1.3, 'ring'], [briefing - 0.3, 'pasos'],
    [P10 + 0.6, 'papel'], [y1952, 'sello'], [spoke, 'pop'], [sightings, 'golpecito'], [years - 0.6, 'pop'], [julyA, 'ring'], [alone, 'boing'], [according - 0.4, 'puerta'],
    [investigation + 0.2, 'pop'], [investigation + 1.1, 'pop'], [five, 'golpecito'], [unexplained, 'brillo']],
});
''')
E['uf-tremonton'] = (E['uf-tremonton'][0], E['uf-tremonton'][1], _en('uf-tremonton', E['uf-tremonton'][2]))
