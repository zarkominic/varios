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


# lo común de las tres escenas: suavizado, azar fijo, mezcla de colores, búferes fijos y un toque de luz
_H = r'''
const ease = (u) => u * u * (3 - 2 * u), K = hex, AT = T.AT, TAU = Math.PI * 2;
const hh = (a, b = 0) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
const mez = (c1, c2, a) => { const r1 = c1 & 255, g1 = (c1 >>> 8) & 255, b1 = (c1 >>> 16) & 255;
  return (0xff000000 | (Math.round(b1 + (((c2 >>> 16) & 255) - b1) * a) << 16) | (Math.round(g1 + (((c2 >>> 8) & 255) - g1) * a) << 8) | Math.round(r1 + ((c2 & 255) - r1) * a)) >>> 0; };
const rectP = (x0, y0, x1, y1, c) => R.poligono([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], c);
const BUFS = {};
const fijo = (k, pinta) => { let b = BUFS[k]; if (!b) { b = R.nuevo(); const prev = R.usar(b); pinta(); R.usar(prev); BUFS[k] = b; } R.copiar(b); };
const luz = (x, y, c, a) => { x = Math.round(x); y = Math.round(y); if (x < 0 || x > 319 || y < 0 || y > 179) return; R.pset(x, y, mez(R.pget(x, y), c, a)); };
// un trazo de tiza que se dibuja hasta u (0–1) por una polilínea, con huecos de tiza
const tiza = (pts, u, c, sem = 0) => {
  let L = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L += l; }
  let quedan = L * Math.max(0, Math.min(1, u)), k = 0;
  for (let i = 1; i < pts.length && quedan > 0; i++) { const l = seg[i - 1], f = Math.min(1, quedan / l);
    for (let s = 0; s <= l * f; s += 0.5) { const x = pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * s / l, y = pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * s / l; if (hh(Math.round(x) + sem, Math.round(y)) > 0.12) R.pset(Math.round(x), Math.round(y), c); k++; }
    quedan -= l; }
};
const arco = (cx, cy, rx, ry, a0, a1, n = 24) => { const p = []; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; p.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); } return p; };
'''

E = {}

# ───────────────────────────────────────────────────────────────────────────── uf-guerra
E['uf-guerra'] = ('La guerra de nervios', '''// UF-GUERRA (frase 11, pausa «fíjate»), sin cartela; barra del año 1952. Cuatro planos, cortados en la palabra:
// 1. [0–«It»] J1, el estudio de noche: Atom entra y señala la pizarra; en «CIA up at night» la tiza dibuja la luna y un
//    ojo desvelado que mira a todos lados; en «because it wasn't» un platillo, y en «Martians» una X roja lo tacha; Atom
//    niega con la cabeza y en el último segundo el viejo teléfono negro de la mesa empieza a sonar;
// 2. [«It»–«and»] fondo local: la centralita de la defensa aérea de 1952: tres operadores con cascos enchufan clavijas;
//    las lucecitas de llamadas se encienden en «so many calls» y se llenan de cordones; en «jammed» están todas
//    encendidas, los operadores levantan los brazos y vuelan los papeles; por la ventana barren los reflectores;
// 3. [«and»–«That's»] inserto: el panel de la centralita de cerca; la mano enchufa clavijas fila a fila; en «enemy» se
//    enciende una luz ROJA distinta; en «hide» un cordón la tapa al pasar; en «noise» todas las demás se encienden de
//    golpe y la roja se pierde entre ellas;
// 4. [«That's»–fin] J2, la mesa: la centralita de juguete; Atom la recorre con la lupa y en «UFOs» la lupa encuentra la
//    roja (sorpresa); en «psychological» deja la lupa y en «warfare» cae un casco militar sobre el cerebro de juguete.''', _H + r'''
const P2 = ⟦fijate:6.00⟧, P3 = ⟦fijate:11.90⟧, P4 = ⟦fijate:16.80⟧;
const notice = ⟦fijate:0.34⟧, cia = ⟦fijate:1.98⟧, night = ⟦fijate:3.08⟧, because = ⟦fijate:3.80⟧, martians = ⟦fijate:4.68⟧, suena = ⟦fijate:5.30⟧;
const many = ⟦fijate:7.54⟧, calls = ⟦fijate:7.74⟧, saucers = ⟦fijate:8.42⟧, air = ⟦fijate:9.76⟧, jammed = ⟦fijate:11.00⟧;
const enemy = ⟦fijate:12.26⟧, hide = ⟦fijate:12.86⟧, real = ⟦fijate:13.44⟧, noise = ⟦fijate:15.30⟧;
const some = ⟦fijate:19.66⟧, ufos = ⟦fijate:20.18⟧, psych = ⟦fijate:21.72⟧, warfare = ⟦fijate:22.32⟧;

// ── 1 · el estudio: la pizarra de la noche en vela, el platillo tachado y el teléfono que suena
const p1 = (t) => {
  const piz = (R2, t2, r) => {
    const [x0, y0] = r, cT = K('#e8eee0'), cS = K('#a8c0b0'), cR = K('#f07a7a'), cA = K('#f8e070');
    // la luna creciente y sus estrellas
    const u1 = ease(tramo(t2, cia - 0.3, night)), mx = x0 + 18, my = y0 + 18;
    // la luna creciente rellena de tiza (con sus cráteres) que aparece de arriba abajo
    for (let y = -11; y <= 11; y++) for (let x = -11; x <= 11; x++) { if (Math.hypot(x, y) > 11 || Math.hypot(x - 6, y - 2) < 9.5) continue; if ((y + 11) / 22 > u1) continue; R.pset(mx + x, my + y, hh(mx + x, my + y) > 0.25 ? cA : K('#c8b050')); }
    if (u1 > 0.9) { R.pset(mx - 7, my - 2, K('#c8b050')); R.pset(mx - 5, my + 5, K('#c8b050')); }
    for (const [sx, sy, k] of [[x0 + 8, y0 + 6, 0], [x0 + 34, y0 + 8, 1], [x0 + 6, y0 + 30, 2]]) if (u1 > 0.3 + k * 0.2) { const on = Math.sin(t2 * 3 + k * 2) > -0.3; R.pset(sx, sy, cT); if (on) { R.pset(sx - 1, sy, cS); R.pset(sx + 1, sy, cS); R.pset(sx, sy - 1, cS); R.pset(sx, sy + 1, cS); } }
    // el ojo desvelado, con las pestañas y la pupila que mira a todos lados
    const u2 = ease(tramo(t2, cia, night + 0.3)), ex = x0 + 56, ey = y0 + 18;
    const arr = [], abj = []; for (let i = -14; i <= 14; i++) { arr.push([ex + i, ey - 7 * (1 - (i / 14) ** 2)]); abj.push([ex + i, ey + 6 * (1 - (i / 14) ** 2)]); }
    tiza(arr, u2, cT, 1); tiza(abj, u2, cT, 2);
    if (u2 > 0.6) {
      for (const i of [-10, -5, 0, 5, 10]) tiza([[ex + i, ey - 7 * (1 - (i / 14) ** 2)], [ex + i * 1.3, ey - 7 * (1 - (i / 14) ** 2) - 3]], 1, cT, 4);
      const px = ex + Math.round(Math.sin(t2 * 1.7) * 5 + Math.sin(t2 * 4.1) * 1.5), py = ey + Math.round(Math.sin(t2 * 2.3) * 1.5);
      R.disco(px, py, 4, cS); R.disco(px, py, 2, K('#2c4a3a')); R.pset(px - 1, py - 1, cT);
      // las ojeras de no dormir
      tiza(arco(ex, ey + 8, 10, 2, 0.2, Math.PI - 0.2, 14), 1, cS, 5);
    }
    // el platillo, y la X roja que lo tacha en «Martians»
    const u3 = ease(tramo(t2, because - 0.1, martians - 0.15)), sx = x0 + 56, sy = y0 + 46;
    tiza(arco(sx, sy, 16, 4, 0, TAU, 40), u3, cT, 6);
    tiza(arco(sx, sy - 3, 7, 6, Math.PI, TAU, 18), u3, cT, 7);
    if (u3 > 0.8) for (let k = -2; k <= 2; k++) { const on = Math.sin(t2 * 6 + k) > 0; R.pset(sx + k * 6, sy + 1, on ? cA : cS); }
    if (u3 > 0.5) for (let k = 0; k < 3; k++) tiza([[sx - 5 + k * 5, sy + 6], [sx - 7 + k * 5, sy + 12]], u3, cS, 8 + k);
    const u4 = tramo(t2, martians - 0.1, martians + 0.25), u5 = tramo(t2, martians + 0.15, martians + 0.5);
    for (const d of [0, 1]) { tiza([[sx - 20, sy - 12 + d], [sx + 20, sy + 12 + d]], u4, cR, 9 + d); tiza([[sx + 20, sy - 12 + d], [sx - 20, sy + 12 + d]], u5, cR, 11 + d); }
  };
  const g = T.estudio(R, t, { pizarra: piz });
  // el viejo teléfono negro, en el hueco libre de la mesa: suena en el último segundo
  const sal = t > suena ? 0.4 + 0.6 * tramo(t, suena, suena + 0.4) : 0;
  T.c_telefono52(R, 246, g.tablero, t, { salta: sal, onda: '#f0e8c8' });
  // Atom entra, señala la pizarra, piensa y niega; al sonar el teléfono se vuelve hacia él
  const va = ease(tramo(t, 0, 0.9)), ax = Math.round(lerp(58, 92, va));
  let pose = 'quieto', cara = 'normal', dir = 1, habla = 0;
  if (va < 1) pose = 'camina';
  else if (t < because) { pose = 'senala'; habla = 0.7; cara = t > night - 0.2 ? 'sorpresa' : 'normal'; }
  else if (t < martians) { pose = 'piensa'; habla = 0.5; }
  else if (t < suena) { pose = 'quieto'; cara = 'sonrisa'; dir = Math.floor((t - martians) * 7) % 2 ? -1 : 1; }
  else { pose = 'quieto'; cara = 'sorpresa'; dir = 1; }
  AT.atom(R, ax, 162, t, { s: 2, dir, pose, cara, habla });
  T.estudioDelante(R, t, {});
};

// ── 2 · la centralita de la defensa aérea (1952): fondo propio
const SEC = [[16, 92], [96, 172], [176, 252]], FILAS = [56, 65, 74, 83, 92, 101];
const LAMP = []; for (const [a, b] of SEC) for (let j = 0; j < FILAS.length; j++) for (let x = a + 6; x <= b - 6; x += 6) LAMP.push([x, FILAS[j]]);
const fraccion = (t) => 0.06 + 0.22 * ease(tramo(t, P2 + 0.2, many)) + 0.34 * ease(tramo(t, many, saucers + 0.5)) + 0.4 * ease(tramo(t, air - 0.2, jammed + 0.1));
const fondoSala = () => {
  // el techo de placas perforadas
  for (let y = 0; y <= 14; y++) for (let x = 0; x < 320; x++) R.pset(x, y, x % 32 === 0 || y === 7 ? K('#a6a290') : (x % 3 === 1 && y % 3 === 1) ? K('#aeaa98') : K('#bcb8a6'));
  R.rect(0, 15, 319, 16, K('#8a8676'));
  // la pared verde de oficina, con su estuco
  for (let y = 17; y < 146; y++) for (let x = 0; x < 320; x++) { const v = R.vnoise(x * 0.11, y * 0.11) + 0.4 * hh(x, y); R.pset(x, y, v > 0.95 ? K('#a2b6a6') : v < 0.45 ? K('#86998b') : K('#92a698')); }
  // el zócalo de la derecha con su moldura
  for (let y = 100; y < 146; y++) for (let x = 256; x < 320; x++) R.pset(x, y, (y - 100) % 9 === 0 ? K('#4e5e52') : K('#5e7064'));
  R.rect(256, 99, 319, 100, K('#c8c4b0'));
  // el tablón de corcho con avisos (sin letras: renglones grises) y chinchetas
  R.rect(28, 22, 74, 43, K('#5a3e24')); for (let y = 24; y <= 41; y++) for (let x = 30; x <= 72; x++) R.pset(x, y, hh(x, y) > 0.5 ? K('#b88a58') : K('#a87a4a'));
  for (const [a, b, c, d, col] of [[32, 25, 44, 38, '#f0ead8'], [47, 27, 58, 40, '#e8e0a8'], [61, 24, 70, 34, '#f0ead8']]) { R.rect(a, b, c, d, K(col)); for (let y = b + 3; y < d - 1; y += 3) R.linea(a + 2, y, c - 2 - (y % 2) * 3, y, K('#9a9688')); R.pset((a + c) >> 1, b + 1, K('#c8303a')); }
  // el conducto de cables por encima de la centralita, con sus abrazaderas
  R.rect(0, 40, 255, 43, K('#7a7e80')); R.rect(0, 40, 255, 40, K('#a8acae')); for (let x = 10; x < 255; x += 40) R.rect(x, 39, x + 2, 44, K('#4a4e50'));
  // la centralita: corona de madera, tres puestos de panel negro, el estante de las clavijas y el frente con cuarterones
  R.rect(10, 44, 258, 50, K('#5a3018')); R.rect(10, 44, 258, 45, K('#8a5432')); R.rect(10, 50, 258, 50, K('#3a1e0e'));
  for (const [a, b] of SEC) {
    for (let y = 51; y < 110; y++) for (let x = a; x <= b; x++) R.pset(x, y, R.vnoise(x * 0.3, y * 0.05) > 0.62 ? K('#2a2420') : K('#221d19'));
    for (const fy of FILAS) { R.linea(a + 2, fy + 6, b - 2, fy + 6, K('#8a7a50')); for (let x = a + 4; x < b - 2; x += 3) R.pset(x, fy + 6, K('#c8b888')); }
  }
  for (const x of [10, 92, 172, 252]) { R.rect(x, 50, x + 5, 146, K('#6a3a1c')); R.rect(x, 50, x, 146, K('#8a5432')); R.rect(x + 5, 50, x + 5, 146, K('#3a1e0e')); }
  for (let y = 110; y <= 120; y++) R.rect(10, y, 258, y, y < 112 ? K('#9a6440') : y > 118 ? K('#4a2812') : K('#7a4a2a'));
  for (let x = 18; x < 252; x += 4) { if ((x >> 2) % 9 === 4) continue; R.rect(x, 111, x + 1, 113, K('#1a1410')); R.pset(x, 110, K('#c8a050')); }
  for (let x = 22; x < 252; x += 9) { R.rect(x, 116, x + 1, 117, K('#e8e0c8')); R.pset(x, 118, K('#1a1410')); }
  for (const [a, b] of SEC) { R.rect(a + 4, 123, b - 4, 142, K('#5a3018')); R.rect(a + 6, 125, b - 6, 140, K('#4a2612')); R.rect(a + 6, 125, b - 6, 125, K('#2e160a')); R.rect(a + 6, 140, b - 6, 140, K('#7a4a2a'));
    R.rect(((a + b) >> 1) - 4, 131, ((a + b) >> 1) + 4, 132, K('#c8a050')); }
  R.rect(10, 121, 258, 122, K('#3a1e0e'));
  // la ventana de la derecha (el cielo lo pinta la escena) con la persiana medio subida, y el radiador
  R.rect(260, 46, 314, 98, K('#e8e4d8')); R.rect(262, 48, 312, 96, K('#c8c4b4'));
  R.rect(259, 97, 315, 99, K('#d8d4c4'));
  for (let y = 104; y <= 126; y++) for (let x = 266; x <= 306; x++) R.pset(x, y, (x - 266) % 4 === 0 ? K('#8a8e90') : (x - 266) % 4 === 3 ? K('#5a5e60') : K('#a8acae'));
  R.rect(266, 102, 306, 103, K('#c8ccce')); R.rect(270, 127, 272, 146, K('#4a4e50')); R.rect(300, 127, 302, 146, K('#4a4e50'));
  // el suelo de linóleo a cuadros, con cera y rozaduras
  R.rect(0, 146, 319, 147, K('#3a3428'));
  for (let y = 148; y < 180; y++) for (let x = 0; x < 320; x++) { const c = ((x + (y - 148) * 0.6) / 14 | 0) + ((y - 148) / 8 | 0); let col = c & 1 ? K('#6e6a5e') : K('#5e5a50'); if (hh(x >> 1, y) > 0.97) col = K('#4a463c'); if (((x + y * 3) % 61) < 2 && y > 160) col = K('#8a867a'); R.pset(x, y, col); }
  // el cubo de incendios colgado a la izquierda
  R.rect(2, 74, 8, 84, K('#c8303a')); R.rect(2, 74, 8, 75, K('#e85a5a')); R.linea(1, 72, 9, 72, K('#3a3a3a'));
};
const p2 = (t) => {
  fijo('sala', fondoSala);
  // la ventana: noche de 1952, la ciudad y dos reflectores que barren (recortado al hueco)
  R.recorte([263, 63, 311, 95]);
  for (let y = 63; y <= 95; y++) for (let x = 263; x <= 311; x++) R.pset(x, y, ((x + y) & 1) && y > 80 ? K('#1c2448') : K('#121a36'));
  for (let k = 0; k < 2; k++) { const bx = 272 + k * 26, a = -Math.PI / 2 + Math.sin(t * 0.7 + k * 2) * 0.5; for (let d = -0.05; d <= 0.05; d += 0.012) R.linea(bx, 95, Math.round(bx + Math.cos(a + d) * 60), Math.round(95 + Math.sin(a + d) * 60), K('#4a5a88')); }
  for (let k = 0; k < 9; k++) R.pset(264 + Math.round(hh(k, 2) * 46), 64 + Math.round(hh(k, 3) * 14), K('#e8e8f0'));
  for (let x = 263; x <= 311; x++) { const hgt = 4 + Math.round(hh(x >> 2, 9) * 7); R.linea(x, 95, x, 95 - hgt, K('#0a0e1a')); if (((x >> 1) + Math.floor(t * 0.5)) % 7 === 0) R.pset(x, 95 - hgt + 2, K('#f0d070')); }
  R.recorte(null);
  // la persiana subida a medias, con su cordón que se mece
  for (let y = 48; y <= 62; y += 2) { R.rect(263, y, 311, y, K('#e8e2c8')); R.rect(263, y + 1, 311, y + 1, K('#b8b298')); }
  R.linea(306, 62, 306 + Math.round(Math.sin(t * 1.3) * 2), 80, K('#8a8270'));
  // el reloj de pared con su segundero
  R.disco(212, 28, 9, K('#3a3a3a')); R.disco(212, 28, 8, K('#f0ead8')); for (let k = 0; k < 12; k++) R.pset(212 + Math.round(Math.cos(k * TAU / 12) * 6), 28 + Math.round(Math.sin(k * TAU / 12) * 6), K('#3a3a3a'));
  R.linea(212, 28, 212 - 3, 24, K('#1a1a1a')); R.linea(212, 28, 216, 28, K('#1a1a1a'));
  const sg = Math.floor(t) / 60 * TAU - Math.PI / 2; R.linea(212, 28, 212 + Math.round(Math.cos(sg) * 7), 28 + Math.round(Math.sin(sg) * 7), K('#c8303a'));
  // las dos lámparas de techo que se mecen, con su cono de luz tramado
  for (const [lx, f] of [[188, 0], [240, 1.7]]) { const dx = Math.round(Math.sin(t * 1.1 + f) * 1.5); R.linea(lx, 0, lx + dx, 10, K('#3a3a3a'));
    R.poligono([[lx + dx - 6, 16], [lx + dx - 3, 10], [lx + dx + 3, 10], [lx + dx + 6, 16]], K('#2e5a3a')); R.linea(lx + dx - 5, 15, lx + dx + 5, 15, K('#6a9a6a')); R.rect(lx + dx - 2, 17, lx + dx + 2, 17, K('#fff4c0'));
    for (let y = 18; y < 44; y++) { const w = (y - 16) * 0.55; for (let x = Math.round(lx + dx - w); x <= lx + dx + w; x++) if (((x + y) & 1) && hh(x, y) > 0.35) luz(x, y, K('#fff4d0'), 0.18); } }
  // las lucecitas de las llamadas: cada vez más, parpadeando; en «jammed», todas
  const f = fraccion(t), loca = t > jammed - 0.1;
  LAMP.forEach(([x, y], i) => {
    const on = hh(i, 3) < f, ph = (t * (1.6 + 2.4 * hh(i, 4)) * (loca ? 2.2 : 1) + hh(i, 5)) % 1;
    R.rect(x, y + 3, x + 1, y + 3, K('#0a0806')); R.pset(x - 1, y + 3, K('#8a7030')); R.pset(x + 2, y + 3, K('#8a7030'));
    if (!on) { R.rect(x, y, x + 1, y + 1, K('#4a3a2a')); R.pset(x, y, K('#6a5a44')); return; }
    const vivo = ph < 0.62; R.rect(x, y, x + 1, y + 1, vivo ? K('#ffc040') : K('#b87818')); if (vivo) { R.pset(x, y, K('#fff4c0')); luz(x - 1, y, K('#ffc040'), 0.35); luz(x + 2, y + 1, K('#ffc040'), 0.35); luz(x, y - 1, K('#ffc040'), 0.25); }
  });
  // los cordones enchufados: del estante a cada luz que atienden, colgando en curva
  const nC = Math.floor(f * 34);
  for (let c = 0; c < nC; c++) {
    const s = SEC[c % 3], sx = s[0] + 6 + Math.round(hh(c, 6) * (s[1] - s[0] - 12)), j = Math.floor(hh(c, 7) * LAMP.length), [jx, jy] = LAMP[j];
    const sag = 10 + hh(c, 8) * 8 + Math.sin(t * 2 + c) * 1, mx = (sx + jx) / 2, my = 112 + sag, col = c % 5 === 0 ? K('#7a2a20') : K('#1e1410');
    let px = sx, py = 112;
    for (let k = 1; k <= 14; k++) { const u = k / 14, x = (1 - u) * (1 - u) * sx + 2 * (1 - u) * u * mx + u * u * jx, y = (1 - u) * (1 - u) * 112 + 2 * (1 - u) * u * my + u * u * (jy + 3); R.linea(Math.round(px), Math.round(py), Math.round(x), Math.round(y), col); px = x; py = y; }
    R.pset(jx, jy + 3, K('#c8a050'));
  }
  // los tres operadores con su casco de auriculares: atienden, hablan, y en «jammed» levantan los brazos
  const ops = [[EL.secretariaCiaUF, 46, 1, 0], [EL.oficinistaCiaUF, 126, -1, 1], [EL.oficinistaCia2UF, 206, -1, 2]];
  for (const [def, x, d0, k] of ops) {
    const atasco = t > jammed - 0.05 && t < jammed + 0.75;
    const obj = [x + 7 + Math.round(Math.sin(t * (2.2 + k * 0.4) + k * 2) * 7 + (t > many ? Math.sin(t * 5 + k) * 3 : 0)), 112];
    const dir = t > calls && t < saucers + 0.3 && k === 1 ? 1 : d0;
    const o = atasco ? { dir, brazos: true, sorpresa: true } : { dir, sostiene: obj, habla: Math.sin(t * 9 + k * 3) > 0 && t > P2 + 0.3 + k * 0.4 ? 1 : 0, sorpresa: t > jammed + 0.75 && k === 2 };
    const r = R.actor(def, x, 162, t, o), cx = r.cabeza[0], yH = r.cabeza[1];
    // el casco: diadema, el auricular y el micrófono
    R.linea(cx - 7, yH + 3, cx - 5, yH - 1, K('#1a1a1e')); R.linea(cx - 5, yH - 1, cx + 5, yH - 1, K('#1a1a1e')); R.linea(cx + 5, yH - 1, cx + 7, yH + 3, K('#1a1a1e'));
    R.rect(cx - 9, yH + 3, cx - 7, yH + 7, K('#1a1a1e')); R.pset(cx - 8, yH + 4, K('#5a5a64')); R.linea(cx - 7, yH + 7, cx - 3, yH + 10, K('#3a3a40')); R.pset(cx - 3, yH + 10, K('#1a1a1e'));
    if (r.mano && !atasco) { const [hx, hy] = r.mano; R.rect(hx - 1, hy - 3, hx, hy, K('#1a1410')); R.pset(hx, hy - 4, K('#c8a050')); }
  }
  // el general de la Fuerza Aérea entra con su tablilla, habla con el tercer operador y en «jammed» se lleva las manos arriba
  { const va = ease(tramo(t, P2, P2 + 2.2)), gx = Math.round(lerp(322, 246, va)), anda = va > 0 && va < 1, atas = t > jammed && t < jammed + 0.9;
    const r = R.actor(EL.generalAF2, gx, 174, t, atas ? { dir: -1, brazos: true, sorpresa: true } : { dir: -1, anda, sostiene: true, habla: !anda && t < jammed && Math.sin(t * 8) > 0 ? 1 : 0, enfado: t > air && t < jammed });
    if (!atas && r.mano) { const [hx, hy] = r.mano; R.rect(hx - 6, hy - 5, hx, hy + 3, K('#7a5a30')); R.rect(hx - 5, hy - 4, hx - 1, hy + 2, K('#f0ead8')); R.rect(hx - 4, hy - 6, hx - 2, hy - 5, K('#c8c8c8')); R.pset(hx - 4, hy - 2, K('#8a8678')); R.pset(hx - 3, hy, K('#8a8678')); } }
  // los papeles que vuelan en el atasco
  if (t > jammed) for (let k = 0; k < 5; k++) { const u = t - jammed - k * 0.08; if (u < 0) continue; const x = 40 + k * 48 + Math.sin(u * 4 + k) * 8 + u * 10, y = 116 - u * 40 + u * u * 18, a = u * 5 + k;
    const ca = Math.cos(a) * 3, sa = Math.sin(a) * 2; R.poligono([[x - ca, y - sa], [x + sa, y - ca * 0.6], [x + ca, y + sa], [x - sa, y + ca * 0.6]], K('#f4f0e0')); R.pset(Math.round(x), Math.round(y), K('#a8a498')); }
  // delante: la papelera llena de papeles arrugados
  R.poligono([[0, 160], [22, 160], [20, 180], [2, 180]], K('#5a5e60')); R.linea(0, 160, 22, 160, K('#8a8e90'));
  for (let k = 0; k < 6; k++) R.disco(3 + k * 3, 158 - (k % 2) * 2, 3, k % 2 ? K('#e8e4d4') : K('#c8c4b4'));
  for (let y = 163; y < 180; y += 3) R.linea(1, y, 21, y, K('#4a4e50'));
};

// ── 3 · el panel de cerca: la luz roja que se esconde entre las demás
const COLS = [], ROWS = [62, 79, 96, 113, 130];
for (let x = 20; x <= 148; x += 16) COLS.push(x); for (let x = 176; x <= 304; x += 16) COLS.push(x);
const ROJA = [240, 96];
const fondoPanel = () => {
  for (let y = 0; y < 44; y++) for (let x = 0; x < 320; x++) { const v = R.vnoise(x * 0.09, y * 0.09) + 0.3 * hh(x, y); R.pset(x, y, v > 0.95 ? K('#a6b8a8') : v < 0.42 ? K('#8c9e90') : K('#98ac9c')); }
  // el cartel de reconocimiento de aviones (siluetas, sin letras) y el conducto con sus cajas de empalme
  R.rect(48, 17, 116, 41, K('#5a4a30')); R.rect(49, 18, 115, 40, K('#e8e0c4')); for (let y = 18; y <= 40; y++) for (let x = 49; x <= 115; x++) if (hh(x, y) > 0.93) R.pset(x, y, K('#d0c8a8'));
  for (let k = 0; k < 6; k++) { const cx = 60 + (k % 3) * 21, cy = 24 + (k / 3 | 0) * 10, w = 6 + (k % 2) * 2, c = K('#2a2a30');
    R.linea(cx - w, cy, cx + w, cy, c); R.linea(cx - w, cy + 1, cx + w, cy + 1, c); R.poligono([[cx - 1, cy - 4], [cx + 2, cy - 4], [cx + 1, cy + 5], [cx - 2, cy + 5]], c); R.linea(cx - 3, cy + 4, cx + 3, cy + 4, c); R.linea(cx + w, cy, cx + w + 2, cy - 1, k % 2 ? c : K('#e8e0c4')); }
  R.pset(50, 19, K('#c8303a')); R.pset(114, 19, K('#c8303a'));
  R.rect(128, 30, 196, 33, K('#7a7e80')); R.rect(128, 30, 196, 30, K('#a8acae')); for (const x of [140, 176]) { R.rect(x - 4, 27, x + 4, 36, K('#5a5e60')); R.rect(x - 3, 28, x + 3, 28, K('#8a8e90')); R.pset(x, 32, K('#2a2a2a')); }
  R.rect(194, 33, 196, 44, K('#7a7e80'));
  R.rect(0, 44, 319, 52, K('#5a3018')); R.rect(0, 44, 319, 45, K('#8a5432')); R.rect(0, 51, 319, 52, K('#3a1e0e'));
  for (const px of [70, 230]) { R.rect(px, 46, px + 22, 49, K('#a88a40')); R.rect(px + 1, 47, px + 21, 48, K('#d8b860')); R.pset(px + 2, 47, K('#6a5420')); R.pset(px + 20, 47, K('#6a5420')); }
  for (const [a, b] of [[8, 156], [164, 312]]) for (let y = 53; y < 160; y++) for (let x = a; x < b; x++) R.pset(x, y, R.vnoise(x * 0.25, y * 0.04) > 0.6 ? K('#2a2420') : K('#211c18'));
  for (const [a, b] of [[0, 8], [156, 164], [312, 320]]) { for (let y = 53; y < 160; y++) for (let x = a; x < b; x++) R.pset(x, y, R.vnoise(x * 0.6, y * 0.05) > 0.55 ? K('#7a4422') : K('#6a3a1c')); R.rect(a, 53, a, 159, K('#8a5432')); R.rect(b - 1, 53, b - 1, 159, K('#3a1e0e')); }
  for (const y of ROWS) for (const x of COLS) {
    R.disco(x, y, 5, K('#6a5420')); R.disco(x, y, 4, K('#a88a40')); R.pset(x - 3, y - 2, K('#e8d080'));
    R.rect(x - 5, y + 6, x + 5, y + 7, K('#d8d0b0')); R.pset(x - 3, y + 6, K('#8a8270')); R.pset(x + 1, y + 7, K('#8a8270'));
    R.disco(x, y + 11, 2, K('#a88a40')); R.pset(x, y + 11, K('#050403')); R.pset(x + 1, y + 11, K('#050403')); R.pset(x - 2, y + 10, K('#e8d080'));
  }
  // el estante de delante: madera, la fila de clavijas de pie, una libreta, el lápiz y la taza
  for (let y = 160; y < 180; y++) R.rect(0, y, 319, y, y === 160 ? K('#a87048') : y < 163 ? K('#8a5432') : (y % 5 === 0 ? K('#5e3218') : K('#6e3e20')));
  for (let x = 12; x < 310; x += 10) { if (x > 236 && x < 290) continue; R.rect(x, 154, x + 2, 160, K('#1a1410')); R.rect(x + 1, 151, x + 1, 153, K('#c8a050')); R.pset(x, 160, K('#3a2010')); }
  R.poligono([[240, 166], [270, 163], [272, 176], [242, 179]], K('#f0ead8')); for (let k = 0; k < 4; k++) R.linea(244, 168 + k * 3, 268, 165 + k * 3, K('#9a9688'));
  R.linea(250, 175, 276, 170, K('#e8b830')); R.pset(276, 170, K('#3a3a3a'));
  R.rect(290, 162, 304, 176, K('#e8e4d8')); R.rect(290, 162, 304, 163, K('#ffffff')); R.rect(304, 165, 307, 172, K('#e8e4d8')); R.rect(291, 164, 303, 165, K('#5a3418'));
};
const p3 = (t) => {
  fijo('panel', fondoPanel);
  // el reloj de la pared, con su segundero
  R.disco(212, 22, 10, K('#3a3a3a')); R.disco(212, 22, 9, K('#f0ead8')); for (let k = 0; k < 12; k++) R.pset(212 + Math.round(Math.cos(k * TAU / 12) * 7), 22 + Math.round(Math.sin(k * TAU / 12) * 7), K('#3a3a3a'));
  R.linea(212, 22, 209, 17, K('#1a1a1a')); const sg = Math.floor(t * 2) / 120 * TAU - Math.PI / 2; R.linea(212, 22, 212 + Math.round(Math.cos(sg) * 8), 22 + Math.round(Math.sin(sg) * 8), K('#c8303a'));
  // el vapor de la taza
  for (let k = 0; k < 6; k++) { const u = ((t * 0.6 + k / 6) % 1); R.pset(297 + Math.round(Math.sin(u * 9 + k) * 2), 160 - Math.round(u * 16), u < 0.6 ? K('#d8d4c8') : K('#a8a498')); }
  // las luces: ámbar que parpadean, cada vez más; en «noise», todas de golpe y más blancas
  const f = 0.3 + 0.35 * ease(tramo(t, P3, real)) + 0.35 * ease(tramo(t, noise - 0.2, noise + 0.2)), ruido = t > noise - 0.1;
  let i = 0;
  for (const y of ROWS) for (const x of COLS) {
    const k = i++; if (x === ROJA[0] && y === ROJA[1]) continue;
    const on = hh(k, 13) < f, ph = (t * (1.2 + 2 * hh(k, 14)) * (ruido ? 1.8 : 1) + hh(k, 15)) % 1, vivo = on && ph < 0.6;
    R.disco(x, y, 3, on ? (vivo ? K(ruido ? '#ffe8a0' : '#ffc040') : K('#b87818')) : K('#3a2a1c'));
    if (vivo) { R.disco(x, y, 1, K('#fffbe8')); for (let a = 0; a < 12; a++) luz(x + Math.cos(a * 0.52) * 5, y + Math.sin(a * 0.52) * 5, K('#ffc040'), ruido ? 0.45 : 0.3); }
    else R.pset(x - 1, y - 1, on ? K('#e8a840') : K('#6a5440'));
  }
  // LA ROJA: se enciende en «enemy»; en «real attack» late con su aro; en «noise» se pierde entre todas
  const [rx, ry] = ROJA, rOn = t > enemy, late = Math.sin((t - enemy) * 7) > -0.2;
  R.disco(rx, ry, 3, rOn && late ? K('#ff3a2a') : K('#4a1a14'));
  if (rOn && late) { R.disco(rx, ry, 1, K('#ffd0c8')); if (t > real - 0.1 && t < noise) for (let a = 0; a < 20; a++) luz(rx + Math.cos(a * 0.314) * 7, ry + Math.sin(a * 0.314) * 7, K('#ff5a4a'), 0.55 * tramo(t, real - 0.1, real + 0.2)); }
  else R.pset(rx - 1, ry - 1, K('#8a3a30'));
  // los cordones de las clavijas ya enchufadas: cuelgan y se mecen; uno pasa por delante de la roja en «hide»
  const enchufadas = [[52, 130, P3 + 0.75], [100, 130, P3 + 1.55], [132, 113, P3 + 2.35], [208, 130, P3 + 3.2], [272, 130, P3 + 4.1]];
  const cordon = (x, y, sw, col) => { let px = x, py = y + 11; for (let k = 1; k <= 12; k++) { const u = k / 12, cx = x + sw * u * u * 30, cy = y + 11 + u * (190 - y); R.linea(Math.round(px), Math.round(py), Math.round(cx), Math.round(cy), col); R.linea(Math.round(px) + 1, Math.round(py), Math.round(cx) + 1, Math.round(cy), K('#3a2a20')); px = cx; py = cy; } };
  for (const [x, y, ta] of [[36, 79, 0], [84, 96, 0], [292, 79, 0], [180, 62, 0]]) cordon(x, y, Math.sin(t * 1.3 + x) * 0.3, K('#1a1410'));
  // el cordón que se balancea por delante de la roja
  const sw = Math.sin((t - P3) * 2.4) * 0.6 + (t > hide - 0.4 && t < hide + 0.5 ? 0.9 * Math.sin(tramo(t, hide - 0.4, hide + 0.5) * Math.PI) : 0);
  cordon(224, 79, sw, K('#7a2a20'));
  for (const [x, y, ta] of enchufadas) if (t > ta) cordon(x, y, Math.sin(t * 1.7 + x) * 0.25, K('#1a1410'));
  // la mano de la operadora: sube con la clavija, la enchufa y baja a por la siguiente
  let objetivo = null, sube = 0;
  for (let k = 0; k < enchufadas.length; k++) { const [x, y, ta] = enchufadas[k], t0 = ta - 0.7; if (t >= t0 && t < ta + 0.12) { objetivo = [x, y]; sube = ease(tramo(t, t0, ta - 0.05)); break; } }
  if (objetivo) {
    const [jx, jy] = objetivo, wx = jx - 7, wy = lerp(200, jy + 18, sube);
    T.brazo(R, wx - 16, wy + 44, wx, wy, '#f0c8d0', 1, { codo: [wx - 4, wy + 22] });
    R.rect(jx - 1, wy - 12, jx + 1, wy - 4, K('#1a1410')); R.rect(jx, wy - 15, jx, wy - 13, K('#e8c060'));
  }
};

// ── 4 · la mesa: la centralita de juguete, la lupa que encuentra la roja y el casco sobre el cerebro
const BX0 = 150, BX1 = 214, BY0 = 94, BY1 = 136, MINI = [], ROJA4 = [198, 120];
for (let j = 0; j < 4; j++) for (let i = 0; i < 7; i++) MINI.push([BX0 + 8 + i * 8, BY0 + 10 + j * 8]);
let offMano = null;
const p4 = (t) => {
  const g = T.estudio(R, t, { camara: 'mesa', sin: ['lupa'] });
  // la centralita de juguete: caja de madera, panel negro con lucecitas y la luz roja
  for (let x = BX0 + 2; x <= BX1 + 6; x++) if (x & 1) R.pset(x, BY1 + 2, K('#3a2214'));
  R.rect(BX0, BY0, BX1, BY1, K('#3a1e0e')); R.rect(BX0 + 1, BY0 + 1, BX1 - 1, BY1 - 1, K('#7a4a2a')); R.rect(BX0 + 1, BY0 + 1, BX1 - 1, BY0 + 2, K('#a87048'));
  R.rect(BX0 + 4, BY0 + 5, BX1 - 4, BY1 - 6, K('#221d19'));
  R.rect(BX0 + 2, BY1 - 4, BX1 - 2, BY1 - 2, K('#5a3018')); for (let x = BX0 + 5; x < BX1 - 4; x += 4) R.pset(x, BY1 - 4, K('#c8a050'));
  MINI.forEach(([x, y], k) => { if (x === ROJA4[0] && y === ROJA4[1]) return; const on = hh(k, 21) < 0.7, viv = on && ((t * (1.4 + hh(k, 22) * 2) + hh(k, 23)) % 1) < 0.6;
    R.rect(x - 1, y - 1, x + 1, y + 1, on ? (viv ? K('#ffc040') : K('#a86818')) : K('#4a3a2a')); if (viv) R.pset(x, y, K('#fff4c0')); R.pset(x, y + 3, K('#0a0806')); });
  const rOn = Math.sin(t * 6) > -0.3; R.rect(ROJA4[0] - 1, ROJA4[1] - 1, ROJA4[0] + 1, ROJA4[1] + 1, rOn ? K('#e83a2a') : K('#5a1a14')); R.pset(ROJA4[0] + 3, ROJA4[1] + 3, K('#0a0806'));
  // el viejo teléfono negro, al lado de la centralita
  T.c_telefono52(R, 120, 140, t, {});
  // el casco militar que cae sobre el cerebro de juguete en «warfare» (con su bote)
  if (t > warfare - 0.45) { const u = tramo(t, warfare - 0.45, warfare), bote = t > warfare ? Math.abs(Math.sin((t - warfare) * 12)) * 4 * Math.max(0, 1 - (t - warfare) * 2.5) : 0;
    const cx = g.cerebro[0], cy = Math.round(lerp(20, g.cerebro[1] - 12, u * u) - bote);
    R.poligono([[cx - 16, cy + 6], [cx - 13, cy - 2], [cx - 6, cy - 7], [cx + 6, cy - 7], [cx + 13, cy - 2], [cx + 16, cy + 6]], K('#2a3420'));
    R.poligono([[cx - 15, cy + 5], [cx - 12, cy - 2], [cx - 6, cy - 6], [cx + 6, cy - 6], [cx + 12, cy - 2], [cx + 15, cy + 5]], K('#5a6a3a'));
    for (let x = cx - 12; x <= cx + 12; x += 3) for (let y = cy - 5; y <= cy + 4; y += 3) if (Math.abs(x - cx) < 14 - (cy - y) * 0.6) R.pset(x, y, K('#3e4a28'));
    R.linea(cx - 8, cy - 5, cx - 3, cy - 6, K('#8a9a62')); R.rect(cx - 17, cy + 6, cx + 17, cy + 7, K('#2a3420')); R.rect(cx - 16, cy + 6, cx + 16, cy + 6, K('#6a7a48'));
    if (t > warfare && t < warfare + 0.3) for (const s of [-1, 1]) { R.linea(cx + s * 19, cy + 2, cx + s * 23, cy, K('#f8f0c0')); R.linea(cx + s * 19, cy + 6, cx + s * 24, cy + 7, K('#f8f0c0')); }
  }
  // Atom recorre la centralita con la lupa; en «UFOs» la lente cae sobre la roja; en «psychological» deja la lupa
  if (!offMano) { const b = R.nuevo(), pr = R.usar(b); const r0 = AT.atom(R, 100, 146, 0, { s: 2, dir: 1, pose: 'sostiene' }); R.usar(pr); offMano = [r0.mano[0] - 100, r0.mano[1] - 146]; }
  const paradas = [[P4, 158, 122], [P4 + 1.1, 170, 128], [P4 + 2.1, 166, 112], [some, 184, 120], [ufos - 0.05, ROJA4[0], ROJA4[1]]];
  let lx = paradas[0][1], ly = paradas[0][2];
  for (let k = 1; k < paradas.length; k++) { const u = ease(tramo(t, paradas[k - 1][0] + 0.35, paradas[k][0])); lx = lerp(lx, paradas[k][1], u); ly = lerp(ly, paradas[k][2], u); }
  const deja = t > psych - 0.2, gira = t > psych + 0.2;
  const ax = Math.round(lx - 18 - offMano[0]), ay = 146, encontro = t > ufos && !deja;
  if (!deja) {
    const r = AT.atom(R, ax, ay, t, { s: 2, dir: 1, pose: 'sostiene', cara: encontro ? 'sorpresa' : 'normal', habla: t < some ? 0.6 : 0 });
    const [cx, cy] = AT.lupa(R, r.mano[0], r.mano[1], 2, 1);
    // dentro de la lente, lo que hay debajo, al doble: las lucecitas y, en «UFOs», la roja enorme
    R.recorte([cx - 8, cy - 8, cx + 8, cy + 8]);
    for (const [x, y] of MINI) { const dx = Math.round((x - cx) * 1.6), dy = Math.round((y - cy) * 1.6); if (Math.hypot(dx, dy) > 9) continue; const roja = x === ROJA4[0] && y === ROJA4[1]; R.disco(cx + dx, cy + dy, roja ? 4 : 2, roja ? (rOn ? K('#ff3a2a') : K('#7a2a20')) : K('#ffc040')); if (roja && rOn) R.disco(cx + dx - 1, cy + dy - 1, 1, K('#ffd0c8')); }
    R.recorte(null);
    if (encontro && Math.sin(t * 10) > -0.4) for (let a = 0; a < 8; a++) R.linea(Math.round(cx + Math.cos(a * 0.785) * 13), Math.round(cy + Math.sin(a * 0.785) * 13), Math.round(cx + Math.cos(a * 0.785) * 16), Math.round(cy + Math.sin(a * 0.785) * 16), K('#ff7a5a'));
  } else {
    T.c_lupa(R, 214, 150, 2);
    AT.atom(R, ax, ay, t, { s: 2, dir: gira ? -1 : 1, pose: t > warfare - 0.3 ? 'senala' : 'quieto', cara: t > warfare ? 'sonrisa' : 'normal', habla: t > psych && t < warfare + 0.4 ? 0.7 : 0 });
  }
  T.estudioDelante(R, t, { camara: 'mesa' });
};

T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4]], {
  año: 1952,
  efectos: [[cia, 'lapiz'], [because, 'lapiz'], [martians, 'lapiz'], [suena + 0.1, 'ring'],
    [calls, 'ring'], [jammed, 'aviso'], [jammed + 0.2, 'papel'],
    [P3 + 0.75, 'toc'], [enemy, 'bip'], [P3 + 2.35, 'toc'], [P3 + 3.2, 'toc'],
    [ufos, 'brillo'], [psych - 0.1, 'golpecito'], [warfare, 'toc']],
});
''')
E['uf-guerra'] = (E['uf-guerra'][0], E['uf-guerra'][1], _en('uf-guerra', E['uf-guerra'][2]))

# ───────────────────────────────────────────────────────────────────────────── uf-apolo
E['uf-apolo'] = ('El Apolo 17', '''// UF-APOLO (frases 12–13), cartela «1972». Siete planos, cortados en la palabra:
// 1. [cartela–«December»] D1, el despegue de noche: los periodistas esperan (la fotógrafa apunta, uno señala el cohete
//    en «NASA»); en «aboard Apollo» la ignición lo enciende todo de naranja: sorpresa, flashes, y en «17» vítores;
// 2. [«December»–«In»] D2, la base del cohete: las garzas del charco salen volando en «1972»; el cohete sube y sale
//    del cuadro en «the moon»;
// 3. [«In»–«and Harrison»] D6, la nave de cerca: en «bright particles» se desprenden copos del casco que giran y
//    destellan; en «tumbling» un copo grande pasa dando vueltas por delante;
// 4. [«and»–«Imagine»] D4, la ventanilla con la Tierra: Schmitt llega flotando, habla en «says» y en «4th of July» abre
//    los brazos mientras los copos estallan como fuegos artificiales; Cernan sonríe con la lista en la mano;
// 5. [«Imagine»–«with»] D5, la nave entre la Tierra y la Luna: Atom sube volando desde la Tierra y entra en la cápsula
//    en «capsule»; en «on its way to the moon» se dibuja la trayectoria hasta la Luna, que late en «moon»;
// 6. [«with»–«outside»] D3, la cabina: Atom flota entre los astronautas; señala la ventanilla de la Tierra en «Earth» y
//    la negra en «black»; en «swarm of sparks» se llenan de copos y Evans los señala;
// 7. [«outside»–fin] fondo local, fuera de la nave (gag 4): Atom flota junto al costado de la nave con la Tierra y el
//    sol; los copos brillan en «shining»; intenta coger uno y se le escapa; en «travels right along with you» todos se
//    ponen a girar a su alrededor.''', _H + r'''
const P2 = ⟦apolo:6.45⟧, P3 = ⟦apolo:11.70⟧, P4 = ⟦apolo:16.75⟧, P5 = ⟦flotar:21.02⟧, P6 = ⟦flotar:25.30⟧, P7 = ⟦flotar:31.95⟧;
const nasa = ⟦apolo:2.72⟧, aboard = ⟦apolo:3.96⟧, apollo = ⟦apolo:4.28⟧, n17 = ⟦apolo:4.78⟧, december = ⟦apolo:6.50⟧, y1972 = ⟦apolo:6.82⟧, moon1 = ⟦apolo:10.56⟧;
const crew = ⟦apolo:13.16⟧, bright = ⟦apolo:13.76⟧, particles = ⟦apolo:14.38⟧, tumbling = ⟦apolo:15.08⟧;
const says = ⟦apolo:17.92⟧, july4 = ⟦apolo:19.40⟧, july = ⟦apolo:19.92⟧;
const floating = ⟦flotar:21.34⟧, capsule = ⟦flotar:22.62⟧, sent = ⟦flotar:23.80⟧, moon2 = ⟦flotar:24.76⟧;
const earth = ⟦flotar:25.82⟧, black = ⟦flotar:28.08⟧, swarm = ⟦flotar:29.96⟧, sparks = ⟦flotar:30.70⟧;
const shining = ⟦flotar:33.22⟧, sun = ⟦flotar:34.08⟧, doesnt = ⟦flotar:35.08⟧, travels = ⟦flotar:36.54⟧;

// un destello de flash de cámara en (x, y)
const flash = (x, y, u) => { if (u <= 0 || u >= 1) return; const r = Math.round(2 + 5 * (1 - u)); for (let k = -r; k <= r; k++) { R.pset(x + k, y, K('#ffffff')); R.pset(x, y + k, K('#ffffff')); } for (let a = 0; a < 16; a++) luz(x + Math.cos(a * 0.39) * (r + 2), y + Math.sin(a * 0.39) * (r + 2), K('#fff8d0'), 0.6 * (1 - u)); };

// ── 1 · el despegue: los periodistas en la orilla
const despega1 = (t) => t < aboard - 0.05 ? 0 : t < n17 + 0.4 ? 0.12 * ease(tramo(t, aboard - 0.05, n17 + 0.4)) : 0.12 + 0.18 * Math.pow(tramo(t, n17 + 0.4, P2 + 0.2), 1.5);
const p1 = (t) => {
  const u = despega1(t), o = { encuadre: 'despegue', despega: u };
  T.apolo(R, t, o);
  const ign = t > aboard, vitorea = t > n17 && t < P2;
  // la fotógrafa: apunta la cámara; flashes en la ignición
  const r1 = R.actor(EL.periodista3UF, 86, 170, t, { dir: 1, sostiene: true, sorpresa: ign && t < n17 });
  if (r1.mano) { flash(r1.mano[0] + 2, r1.mano[1] - 2, tramo(t, aboard + 0.35, aboard + 0.6)); flash(r1.mano[0] + 2, r1.mano[1] - 2, tramo(t, n17 + 0.5, n17 + 0.75)); }
  // el de la libreta: señala el cohete en «NASA» y aplaude con los brazos arriba en «17»
  R.actor(EL.periodista2UF, 124, 164, t, vitorea ? { dir: 1, brazos: true, sonrisa: true, salto: Math.abs(Math.sin(t * 9)) > 0.7 ? 1 : 0 } : t > nasa && t < aboard ? { dir: 1, dedo: true, habla: 1 } : { dir: 1, sorpresa: ign });
  // la reportera del micrófono: habla a cámara y luego señala arriba
  R.actor(EL.periodistaUF, 236, 168, t, { dir: -1, habla: !ign && Math.sin(t * 8) > -0.2 ? 1 : 0, dedo: t > n17 + 0.3, sorpresa: ign && t < n17 + 0.3 });
  T.apoloDelante(R, t, o);
};

// ── 2 · la base del cohete: las garzas salen volando y el cohete se va
const garza = (x, y, t, vuela, k) => {
  const B = K('#f4f4f0'), S = K('#b8bcc4'), N = K('#1a1a1e'), Y = K('#e8b830');
  x = Math.round(x); y = Math.round(y);
  if (!vuela) { R.linea(x, y, x, y - 4, N); R.linea(x + 2, y, x + 2, y - 4, N); R.rect(x - 2, y - 7, x + 4, y - 5, B); R.rect(x - 2, y - 5, x + 3, y - 5, S); R.linea(x + 4, y - 7, x + 5, y - 11, B); R.rect(x + 5, y - 12, x + 6, y - 11, B); R.linea(x + 7, y - 11, x + 9, y - 11, Y); return; }
  const ala = Math.sin(t * 16 + k * 2) > 0 ? -4 : 3;
  R.rect(x - 3, y, x + 3, y + 1, B); R.linea(x - 4, y + 1, x - 7, y + 2, N); R.linea(x + 3, y, x + 6, y - 2, B); R.pset(x + 7, y - 2, Y); R.pset(x + 8, y - 2, Y);
  R.linea(x - 1, y, x - 4, y + ala, B); R.linea(x + 1, y, x - 2, y + ala, S); R.linea(x - 1, y + 1, x + 2, y + ala + (ala < 0 ? 0 : 1), B);
};
const p2 = (t) => {
  const u = 0.12 + 0.88 * Math.pow(tramo(t, P2 - 0.1, moon1 + 0.6), 1.7), o = { encuadre: 'despegue', camara: 'cerca', despega: u };
  T.apolo(R, t, o);
  // las garzas del charco: salen volando en «1972»
  for (let k = 0; k < 4; k++) {
    const x0 = 22 + k * 13, y0 = 174 - (k % 2) * 3, t0 = y1972 + k * 0.13;
    if (t < t0) garza(x0, y0, t, false, k);
    else { const v = t - t0; garza(x0 - v * 34 - k * 4, y0 - 8 - v * 44 + Math.sin(v * 3 + k) * 3, t, true, k); }
  }
  T.apoloDelante(R, t, o);
};

// ── 3 · la nave de cerca: los copos se desprenden del casco y uno pasa dando vueltas por delante
const p3 = (t) => {
  const ch = 0.12 + 0.88 * ease(tramo(t, bright - 0.2, particles + 0.4)), o = { encuadre: 'espacio', camara: 'cerca', chispas: ch };
  const g = T.apolo(R, t, o);
  for (let k = 0; k < 12; k++) {
    const t0 = bright - 0.1 + k * 0.07; if (t < t0) continue;
    const v = t - t0, arriba = k % 2 === 0, x0 = 140 + (k * 37) % 170, y0 = arriba ? 46 : 138;
    const x = x0 - v * (3 + (k % 3)), y = y0 + (arriba ? -1 : 1) * v * (5 + (k % 4) * 1.5) + Math.sin(v * 1.3 + k) * 2;
    T.d_copo(R, x, y, t, { fase: hh(k, 31), tam: 2 + (k % 2), dorado: k % 3 === 1, vel: 0.7 + hh(k, 32) });
  }
  T.apoloDelante(R, t, o);
  // el copo grande que pasa dando vueltas muy cerca de la cámara en «tumbling past»
  if (t > tumbling - 0.3) { const v = tramo(t, tumbling - 0.3, P4); T.d_copo(R, lerp(300, 20, v), lerp(30, 160, v) + Math.sin(v * 7) * 6, t, { fase: 0.2, tam: 5, dorado: true, vel: 1.6 }); }
};

// ── 4 · la ventanilla con la Tierra: Schmitt abre los brazos y los copos estallan como fuegos artificiales
const p4 = (t) => {
  const o = { encuadre: 'cabina', camara: 'cerca', chispas: 0.6 };
  T.apolo(R, t, o);
  R.recorte([62, 22, 258, 158]);
  for (const [cx, cy, tb, k0] of [[104, 58, july4, 0], [196, 46, july4 + 0.3, 1], [150, 82, july - 0.05, 2]]) {
    const u = tramo(t, tb, tb + 1.4); if (u <= 0 || u >= 1) continue;
    const col = k0 === 1 ? K('#ffe8a0') : K('#f4f8ff');
    for (let k = 0; k < 16; k++) { const a = k / 16 * TAU + k0, r = 4 + 40 * ease(u), x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * 0.8 + u * u * 8;
      if (u < 0.7) { const r0 = Math.max(0, r - 10); R.linea(Math.round(cx + Math.cos(a) * r0), Math.round(cy + Math.sin(a) * r0 * 0.8 + u * u * 8), Math.round(x), Math.round(y), (k & 1) ? col : K('#c8a050')); }
      T.d_copo(R, x, y, t + k, { fase: hh(k, k0), tam: 3, dorado: (k + k0) % 2 === 0, vel: 2 }); }
    if (u < 0.2) { R.disco(cx, cy, 4, K('#fff8e0')); for (let a = 0; a < 20; a++) luz(cx + Math.cos(a * 0.314) * 7, cy + Math.sin(a * 0.314) * 7, K('#fff8e0'), 0.7); }
  }
  R.recorte(null);
  const va = ease(tramo(t, P4, says)), sx = Math.round(lerp(44, 118, va)), sy = Math.round(160 + Math.sin(t * 1.4) * 2);
  R.actor(EL.schmittUF, sx, sy, t, t > july4 - 0.05 ? { dir: 1, brazos: true, sonrisa: true, habla: t < july + 0.3 ? 1 : 0 } : { dir: 1, quieto: va > 0 && va < 1, habla: t > says - 0.05 ? 1 : 0 });
  const cy2 = Math.round(152 + Math.sin(t * 1.2 + 1) * 2), r2 = R.actor(EL.cernanUF, 200, cy2, t, { dir: -1, sostiene: true, sonrisa: t > july, sorpresa: t > july4 && t < july });
  if (r2.mano) { const [hx, hy] = r2.mano; R.rect(hx - 4, hy - 6, hx + 2, hy + 2, K('#3a3a44')); R.rect(hx - 3, hy - 5, hx + 1, hy + 1, K('#f0ead8')); R.pset(hx - 2, hy - 3, K('#8a8678')); R.pset(hx - 2, hy - 1, K('#8a8678')); R.pset(hx, hy - 3, K('#8a8678')); }
  T.apoloDelante(R, t, o);
};

// ── 5 · la nave entre la Tierra y la Luna: Atom entra en la cápsula y la trayectoria llega a la Luna
const bez = (a, c, b, u) => [(1 - u) * (1 - u) * a[0] + 2 * (1 - u) * u * c[0] + u * u * b[0], (1 - u) * (1 - u) * a[1] + 2 * (1 - u) * u * c[1] + u * u * b[1]];
const TA = [[100, 150], [112, 104], [120, 88]], TB = [[166, 88], [222, 60], [250, 110]];
const p5 = (t) => {
  const o = { encuadre: 'espacio', chispas: 0.5 };
  const g = T.apolo(R, t, o);
  // la trayectoria: el tramo hecho desde la Tierra, punteado tenue; el que falta, se traza en «on its way to the moon»
  const raya = (P, u, c, n) => { for (let k = 0; k <= n * u; k++) { if (k % 5 > 2) continue; const [x, y] = bez(...P, k / n); R.disco(Math.round(x), Math.round(y), 1, K('#0a1a3a')); R.pset(Math.round(x), Math.round(y), c); R.pset(Math.round(x) + 1, Math.round(y), c); } };
  raya(TA, 1, K('#7a9ad0'), 40);
  const ub = ease(tramo(t, capsule + 0.2, moon2));
  raya(TB, ub, K('#d8ecff'), 70);
  if (ub > 0 && ub < 1) { const [x, y] = bez(...TB, ub); R.disco(Math.round(x), Math.round(y), 2, K('#ffffff')); for (let a = 0; a < 12; a++) luz(x + Math.cos(a * 0.52) * 4, y + Math.sin(a * 0.52) * 4, K('#a8d0ff'), 0.6); }
  if (ub >= 1) { R.linea(246, 102, 250, 108, K('#d8ecff')); R.linea(254, 104, 250, 108, K('#d8ecff')); }
  // la Luna late al llegar
  if (t > moon2 - 0.1) { const v = tramo(t, moon2 - 0.1, moon2 + 1.2); for (let a = 0; a < 40; a++) luz(258 + Math.cos(a * 0.157) * (11 + v * 8), 116 + Math.sin(a * 0.157) * (11 + v * 8), K('#f0f0e0'), 0.7 * (1 - v)); }
  // Atom sube volando desde la Tierra y entra en la cápsula en «capsule»
  if (t < capsule) { const u = ease(tramo(t, P5, capsule - 0.1)); const [x, y] = bez(...TA, u); AT.luciernaga(R, x, y - 2, t, { brillo: 1 - u * 0.4, dir: 1, cara: 'sonrisa' }); }
  else { const v = tramo(t, capsule, capsule + 0.5); if (v < 1) { const r = Math.round(2 + v * 8); for (let a = 0; a < 24; a++) luz(120 + Math.cos(a * 0.26) * r, 88 + Math.sin(a * 0.26) * r, K('#fff0b0'), 0.8 * (1 - v)); } }
  T.apoloDelante(R, t, o);
};

// ── 6 · la cabina: Atom entre los astronautas señala la Tierra y el negro; llega el enjambre de copos
const p6 = (t) => {
  const ch = 0.12 + 0.88 * ease(tramo(t, swarm - 0.3, sparks + 0.4)), o = { encuadre: 'cabina', chispas: ch };
  T.apolo(R, t, o);
  const ce = R.actor(EL.cernanUF, 58, Math.round(146 + Math.sin(t * 1.1) * 2), t, { dir: t > swarm + 0.3 ? 1 : 1, sostiene: true, sorpresa: t > swarm + 0.3 && t < sparks + 0.6, habla: t > earth && t < earth + 1.2 ? 1 : 0 });
  if (ce.mano) { const [hx, hy] = ce.mano; R.rect(hx - 1, hy - 6, hx + 5, hy + 2, K('#3a3a44')); R.rect(hx, hy - 5, hx + 4, hy + 1, K('#f0ead8')); R.pset(hx + 1, hy - 3, K('#8a8678')); R.pset(hx + 2, hy - 1, K('#8a8678')); }
  R.actor(EL.evansUF, 244, Math.round(144 + Math.sin(t * 1.3 + 2) * 2), t, t > swarm ? { dir: -1, dedo: true, sorpresa: t < sparks + 0.4, sonrisa: t > sparks + 0.4 } : { dir: -1 });
  const va = ease(tramo(t, P6, earth)), ax = Math.round(lerp(150, 182, va)), ay = Math.round(124 + Math.sin(t * 1.5) * 2);
  let pose = 'quieto', dir = -1, cara = 'normal';
  if (t > earth - 0.1 && t < black - 0.3) { pose = 'senala'; dir = -1; }
  else if (t >= black - 0.3 && t < swarm - 0.2) { pose = 'senala'; dir = 1; }
  else if (t >= swarm - 0.2) { pose = 'brazos'; cara = 'sorpresa'; dir = 1; }
  AT.atom(R, ax, ay, t, { s: 1, dir, pose, cara, habla: t > earth - 0.1 && t < swarm ? 0.6 : 0 });
  T.apoloDelante(R, t, o);
};

// ── 7 · fuera de la nave (gag 4): Atom y los copos que viajan con él
const fondoFuera = () => {
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, ((x + y) & 1) && y > 120 ? K('#0a0e20') : K('#05070f'));
  // la Vía Láctea tenue, en diagonal
  for (let k = 0; k < 2600; k++) { const u = hh(k, 1), x = u * 200, yb = 104 - u * 80, y = yb + (hh(k, 2) - 0.5) * 26 * (0.5 + hh(k, 3)); if (hh(k, 4) > 0.45) R.pset(Math.round(x), Math.round(y), hh(k, 5) > 0.8 ? K('#3a3e5a') : K('#1e2238')); }
  for (let k = 0; k < 900; k++) { const u = hh(k, 11), x = u * 260, y = 112 - u * 92 + (hh(k, 12) - 0.5) * 18; const d = R.vnoise(x * 0.05, y * 0.05); if (d > 0.5) R.pset(Math.round(x), Math.round(y), d > 0.68 ? K('#5a4a6a') : K('#2e2a48')); }
  for (let k = 0; k < 220; k++) { const x = Math.round(hh(k, 7) * 319), y = Math.round(hh(k, 8) * 179); if (x > 276 && y < 46) continue; const b = hh(k, 9); R.pset(x, y, b > 0.9 ? K('#ffffff') : b > 0.7 ? K('#c8c8f0') : b > 0.4 ? K('#7a7aa8') : K('#4a4a6a')); if (b > 0.96) { R.pset(x + 1, y, K('#6a6a9a')); R.pset(x - 1, y, K('#6a6a9a')); R.pset(x, y + 1, K('#6a6a9a')); R.pset(x, y - 1, K('#6a6a9a')); } }
  // la Luna, pequeña y lejos, con sus mares
  R.disco(236, 40, 7, K('#c8c4b8')); R.disco(238, 39, 6, K('#e8e4d8')); R.disco(234, 42, 2, K('#a8a498')); R.disco(239, 37, 1, K('#b8b4a8')); R.pset(233, 37, K('#b8b4a8'));
  // la Tierra creciente, abajo a la derecha, iluminada desde la izquierda
  const cx = 336, cy = 296, r = 196;
  for (let y = 96; y < 180; y++) for (let x = 120; x < 320; x++) {
    const dx = (x - cx) / r, dy = (y - cy) / r, d2 = dx * dx + dy * dy; if (d2 > 1) continue;
    const nz = Math.sqrt(1 - d2), l = -dx * 0.82 - dy * 0.38 + nz * 0.42, lit = l + (hh(x, y) - 0.5) * 0.12;
    const nube = R.vnoise(x * 0.07, y * 0.18) * 0.7 + R.vnoise(x * 0.2, y * 0.4) * 0.3 > 0.58, tierra = R.vnoise(x * 0.025 + 5, y * 0.05) > 0.62;
    let c = nube ? K('#f0f4f8') : tierra ? K('#b89a6a') : K('#2a62b8');
    if (lit < 0.05) c = ((x + y) & 1) && lit > -0.05 ? K('#0e1a3a') : K('#070c1c');
    else if (lit < 0.22) c = nube ? K('#7a8aa8') : tierra ? K('#5a4a3a') : K('#163a7a');
    R.pset(x, y, c);
    if (d2 > 0.985 && lit > 0) R.pset(x, y, K('#8ac8ff'));
  }
  for (let a = 0; a < 900; a++) { const ang = Math.PI + a / 900 * 1.0, x = Math.round(cx + Math.cos(ang) * (r + 2)), y = Math.round(cy + Math.sin(ang) * (r + 2)); if (y < 180 && y > 90) R.pset(x, y, K('#3a6ab8')); }
  // el costado de la nave: el módulo de servicio plateado con radiadores y el grupo de toberas
  R.poligono([[0, 124], [70, 138], [100, 180], [0, 180]], K('#9aa0a8'));
  for (let y = 124; y < 180; y++) for (let x = 0; x < 100; x++) { const dentro = y > 124 + x * 0.2 && x < 70 + (y - 138) * 0.75; if (!dentro) continue; const f = (x + (y - 124) * 0.4) % 7;
    R.pset(x, y, f < 1 ? K('#5a6068') : f < 2.5 ? K('#d8dce2') : (hh(x, y) > 0.9 ? K('#7a8088') : K('#aab0b8'))); }
  R.linea(0, 124, 70, 138, K('#f4f6fa')); R.linea(70, 138, 100, 180, K('#3a3e44'));
  for (let k = 0; k < 6; k++) R.pset(8 + k * 10, 127 + k * 2, K('#4a4e54'));
  R.rect(44, 146, 60, 158, K('#c8ccd2')); R.rect(44, 146, 60, 147, K('#f0f2f6')); R.rect(59, 147, 60, 158, K('#6a7078'));
  for (const [nx, ny, dx, dy] of [[52, 144, 0, -1], [62, 152, 1, 0], [52, 160, 0, 1], [42, 152, -1, 0]]) { R.disco(nx + dx * 2, ny + dy * 2, 2, K('#4a4e54')); R.pset(nx + dx * 3, ny + dy * 3, K('#1a1c20')); }
  // el sol, fuera del cuadro por la izquierda, con su halo
  for (let y = 30; y < 90; y++) for (let x = 0; x < 40; x++) { const d = Math.hypot(x + 6, y - 58); if (d < 9) R.pset(x, y, K('#ffffff')); else if (d < 13) R.pset(x, y, K('#fff6d0')); else if (d < 30 && ((x + y) & 1) && hh(x, y) < (30 - d) / 20) R.pset(x, y, K('#5a5a50')); }
};
const COPOS = []; for (let k = 0; k < 14; k++) { const a = hh(k, 41) * TAU, r = 30 + hh(k, 42) * 44; COPOS.push([Math.cos(a) * r, Math.sin(a) * r * 0.65, hh(k, 43)]); }
const p7 = (t) => {
  fijo('fuera', fondoFuera);
  // las estrellas cercanas pasan despacio hacia atrás: la nave viaja, los copos no se quedan
  for (let k = 0; k < 40; k++) { const x = Math.round(((hh(k, 51) * 340 - (t - P7) * (6 + hh(k, 52) * 6)) % 340 + 340) % 340) - 10, y = Math.round(hh(k, 53) * 120); if (x >= 0 && x < 320 && !(x > 276 && y < 46)) { R.pset(x, y, K('#c8c8e8')); R.pset(x + 1, y, K('#4a4a6a')); } }
  // el sol parpadea; la tobera suelta un soplo en «doesn't fall behind»
  for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + 0.3, l = 16 + Math.sin(t * 3 + k) * 3; R.linea(0, 58, Math.round(Math.cos(a) * l), Math.round(58 + Math.sin(a) * l), K('#fff8e0')); }
  if (t > doesnt - 0.2 && t < doesnt + 0.6) { const v = tramo(t, doesnt - 0.2, doesnt + 0.6); for (let k = 0; k < 14; k++) luz(66 + v * 20 + hh(k, 61) * v * 10, 152 + (hh(k, 62) - 0.5) * v * 10, K('#e8eef8'), 0.6 * (1 - v)); }
  // Atom flota en el centro
  const ax = 152, ay = Math.round(110 + Math.sin(t * 1.3) * 3), acx = ax, acy = ay - 20;
  const gira = tramo(t, travels - 0.2, travels + 0.8), anillo = ease(gira);
  const pos = COPOS.map(([dx, dy, f], k) => {
    let x = acx + dx + Math.sin(t * 0.7 + k) * 3, y = acy + dy + Math.cos(t * 0.6 + k * 1.7) * 2;
    if (k === 3) { const huye = ease(tramo(t, sun - 0.2, doesnt)); x += huye * 16; y -= huye * 10; }
    const a = k / COPOS.length * TAU + (t - travels) * 2.4, rx = acx + Math.cos(a) * 34, ry = acy + Math.sin(a) * 13;
    return [lerp(x, rx, anillo), lerp(y, ry, anillo), Math.sin(a) * anillo, f];
  });
  const copo = ([x, y, z, f], k) => { const br = t > shining ? 0.55 : 0.3; for (let a = 0; a < 10; a++) luz(x + Math.cos(a * 0.63) * 3, y + Math.sin(a * 0.63) * 3, k % 3 === 0 ? K('#e8c060') : K('#c8d8ff'), br * (0.6 + 0.4 * Math.sin(t * 5 + k)));
    T.d_copo(R, x, y, t, { fase: f, tam: t > shining ? 5 : 4, dorado: k % 3 === 0, vel: 0.8 + f * 0.6 }); };
  // la tercera etapa, lejos, con su luz que parpadea y sus soplos
  { const sx = Math.round(70 - (t - P7) * 1.5), sy = 38; R.rect(sx, sy, sx + 10, sy + 3, K('#c8ccd2')); R.rect(sx, sy + 3, sx + 10, sy + 3, K('#6a7078')); R.rect(sx + 10, sy, sx + 12, sy + 3, K('#5a5e64')); if (Math.sin(t * 4) > 0.6) R.pset(sx + 5, sy - 1, K('#ff5a4a')); if ((t * 0.7) % 1 < 0.15) for (let k = 1; k < 5; k++) R.pset(sx - k, sy + 1 + (k & 1), K('#e8eef8')); }
  pos.forEach((p, k) => { if (p[2] < 0) copo(p, k); });
  let pose = 'quieto', dir = 1, cara = 'sonrisa';
  if (t < shining) { dir = Math.floor((t - P7) * 0.9) % 2 ? -1 : 1; cara = 'normal'; }
  else if (t < sun - 0.2) { pose = 'quieto'; cara = 'sorpresa'; }
  else if (t < doesnt) { pose = 'senala'; dir = 1; cara = 'normal'; }
  else if (t < travels - 0.2) { pose = 'quieto'; dir = -1; cara = 'sorpresa'; }
  else { pose = 'brazos'; dir = Math.floor((t - travels) * 1.6) % 2 ? -1 : 1; cara = 'sonrisa'; }
  AT.atom(R, ax, ay, t, { s: 2, dir, pose, cara, habla: t > travels ? 0.6 : 0 });
  pos.forEach((p, k) => { if (p[2] >= 0) copo(p, k); });
};

T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7]], {
  cartela: '1972', año: 1972,
  efectos: [[aboard, 'boom'], [aboard + 0.4, 'flash'], [n17 + 0.1, 'publico'], [december, 'trueno'], [y1972 + 0.1, 'pajaros'],
    [particles, 'brillo'], [tumbling, 'whoosh'], [july4, 'brillo'], [july, 'pop'],
    [floating, 'whoosh'], [capsule, 'brillo'], [moon2, 'pop'], [swarm, 'brillo'],
    [shining, 'brillo'], [sun + 0.3, 'whoosh'], [travels, 'brillo']],
});
''')
E['uf-apolo'] = (E['uf-apolo'][0], E['uf-apolo'][1], _en('uf-apolo', E['uf-apolo'][2]))

# ───────────────────────────────────────────────────────────────────────────── uf-chispas
E['uf-chispas'] = ('Las chispas', '''// UF-CHISPAS (frase 14, pausa «fíjate»), sin cartela; barra del año 1972. Cinco planos, cortados en la palabra:
// 1. [0–«The bits»] J1, el estudio: Atom, junto a la ventana, señala la pizarra: arriba, entre nubes de tiza, una bola
//    que frena y se para en «slow»; abajo, entre estrellas, una nube tachada en «no air» y una bola que sigue y sigue y
//    se sale de la pizarra en «down» (sorpresa);
// 2. [«The bits»–«And when»] J2, la mesa: una maqueta del Apolo en su peana; Atom la señala («ice, paint, insulation»)
//    y en «flake off» le sopla: se desprenden escamas que se quedan flotando a su lado; en «for hours» el reloj de
//    arena corre deprisa y Atom sonríe;
// 3. [«And when»–«And the flashes»] fondo local, la maqueta de cerca de noche: Atom empuja la cabeza del flexo hacia la
//    maqueta en «sunlight»; el haz barre y en «hits them» las escamas se encienden; en «sparklers» echan chispitas;
// 4. [«And the flashes»–«were»] fondo local, la cabina de noche: dos astronautas duermen en sus sacos colgados; en
//    «flashes» un destello cruza los ojos de Cernan, que se despierta y mira alrededor; en «eyes closed» los vuelve a
//    cerrar y le cruza otro;
// 5. [«were»–fin] fondo local: los párpados se cierran sobre la cabina y queda la oscuridad roja de dentro de los ojos,
//    que se mueve; en «Particles», «passing» y «through» la cruzan tres destellos finos como agujas.''', _H + r'''
const P2 = ⟦fijate:4.85⟧, P3 = ⟦fijate:11.45⟧, P4 = ⟦fijate:16.10⟧, P5 = ⟦fijate:20.15⟧;
const notice = ⟦fijate:0.32⟧, because = ⟦fijate:1.30⟧, space = ⟦fijate:1.74⟧, noair = ⟦fijate:2.54⟧, slow = ⟦fijate:3.24⟧, down = ⟦fijate:3.96⟧;
const bits = ⟦fijate:5.00⟧, flake = ⟦fijate:7.82⟧, spacecraft = ⟦fijate:8.56⟧, stay = ⟦fijate:9.58⟧, hours = ⟦fijate:10.48⟧;
const sunlight = ⟦fijate:11.98⟧, hits = ⟦fijate:12.36⟧, glow = ⟦fijate:13.54⟧, sparklers = ⟦fijate:14.10⟧;
const flashes = ⟦fijate:16.68⟧, saw = ⟦fijate:17.90⟧, withE = ⟦fijate:18.84⟧, closed = ⟦fijate:19.42⟧;
const stranger = ⟦fijate:21.04⟧, particles = ⟦fijate:22.24⟧, passing = ⟦fijate:23.52⟧, through = ⟦fijate:24.44⟧, eyes2 = ⟦fijate:24.96⟧;

// la maqueta del Apolo (módulo lunar dorado acoplado, cápsula cónica, módulo de servicio y tobera), de lado; s escala
const maqueta = (cx, cy, s) => {
  const X = (u) => Math.round(cx + u * s), Y = (v) => Math.round(cy + v * s), P = (pts, c) => R.poligono(pts.map(([u, v]) => [X(u), Y(v)]), c);
  // el módulo lunar: caja dorada arrugada
  P([[-35, -8], [-22, -8], [-22, 8], [-35, 8]], K('#5a4210'));
  for (let y = Y(-7); y <= Y(7); y++) for (let x = X(-34); x <= X(-23); x++) { const n = hh(x >> 1, y >> 1); R.pset(x, y, n > 0.7 ? K('#fff0a0') : n > 0.35 ? K('#e8b830') : K('#a87a18')); }
  P([[-37, 6], [-35, 6], [-35, 9], [-37, 9]], K('#3a3a3a'));
  P([[-22, -2], [-19, -2], [-19, 2], [-22, 2]], K('#8a8e94'));
  // la cápsula: cono plateado con su ventanilla
  P([[-19, -2], [-6, -9], [-6, 9], [-19, 2]], K('#c8ccd2'));
  P([[-19, -2], [-6, -9], [-6, -5], [-19, -1]], K('#eef0f4'));
  P([[-19, 1], [-6, 5], [-6, 9], [-19, 2]], K('#8a8e96'));
  R.rect(X(-12), Y(-4), X(-11), Y(-3), K('#2a3a5a'));
  // el módulo de servicio: radiadores a rayas y su cuadrante oscuro
  P([[-6, -9], [20, -9], [20, 9], [-6, 9]], K('#d8dce2'));
  for (let x = X(-6); x <= X(20); x++) if ((x - X(-6)) % Math.max(2, s * 2) === 0) R.linea(x, Y(-9), x, Y(9), K('#b8bcc4'));
  P([[-6, 5], [20, 5], [20, 9], [-6, 9]], K('#8a8e96')); P([[-6, -9], [20, -9], [20, -7], [-6, -7]], K('#f4f6fa'));
  P([[4, -4], [12, -4], [12, 1], [4, 1]], K('#2a2a30')); P([[12, -4], [16, -4], [16, 1], [12, 1]], K('#f0f0f0'));
  R.linea(X(-6), Y(-9), X(-6), Y(9), K('#6a3a1c'));
  // la tobera
  P([[20, -4], [28, -7], [28, 7], [20, 4]], K('#4a4e54')); P([[20, -4], [28, -7], [28, -5], [20, -2]], K('#8a8e94'));
  // la antena de platos
  R.linea(X(14), Y(9), X(14), Y(13), K('#8a8e94')); R.disco(X(14), Y(13), Math.max(1, s), K('#e8eaee'));
};
// la peana: varilla de latón y base de madera, con su sombra
const peana = (cx, y0, y1, w) => { R.rect(cx - w - 1, y1 + 4, cx + w + 3, y1 + 5, K('#2a160a')); R.rect(cx - 1, y0, cx + 1, y1, K('#c8a050')); R.rect(cx - 1, y0, cx - 1, y1, K('#f0d080'));
  R.rect(cx - w, y1, cx + w, y1 + 4, K('#5a3018')); R.rect(cx - w, y1, cx + w, y1, K('#9a6440')); R.rect(cx - w + 2, y1 + 2, cx + w - 2, y1 + 2, K('#c8a050')); };

// ── 1 · el estudio: la bola que frena con aire y la que no frena nunca en el espacio
const p1 = (t) => {
  const piz = (R2, t2, r) => {
    const [x0, y0, x1, y1] = r, cT = K('#e8eee0'), cS = K('#a8c0b0'), cR = K('#f07a7a');
    // arriba: las nubes de tiza (el aire) y el suelo
    for (const [cx, cy, k] of [[x0 + 22, y0 + 11, 0], [x0 + 50, y0 + 9, 1], [x0 + 74, y0 + 12, 2]]) { const dx = Math.round(Math.sin(t2 * 0.8 + k) * 2); tiza(arco(cx + dx, cy, 7, 5, Math.PI, TAU, 12), 1, cT, cx); tiza(arco(cx + dx + 8, cy + 1, 6, 4, Math.PI * 1.1, TAU, 12), 1, cT, cx + 1); tiza([[cx + dx - 7, cy + 1], [cx + dx + 14, cy + 1]], 1, cS, cx + 2); }
    tiza([[x0 + 6, y0 + 25], [x1 - 6, y0 + 25]], 1, cT, 3);
    const ua = 1 - Math.pow(1 - tramo(t2, because, slow + 0.3), 2.2), bx = Math.round(x0 + 12 + ua * 36);
    R.disco(bx, y0 + 20, 4, cT); R.pset(bx - 1, y0 + 19, K('#ffffff'));
    if (ua > 0 && ua < 0.98) for (let k = 1; k <= 3; k++) tiza(arco(bx - 6 - k * 5, y0 + 20, 2, 2, 0, Math.PI * 1.5, 6), 1, cS, k + bx);
    // la raya que separa
    for (let x = x0 + 4; x < x1 - 4; x += 3) R.pset(x, y0 + 31, cS);
    // abajo: el espacio con sus estrellas; una nube tachada en «no air»; la bola que no frena
    for (let k = 0; k < 9; k++) { const sx = x0 + 8 + Math.round(hh(k, 71) * 76), sy = y0 + 36 + Math.round(hh(k, 72) * 16), on = Math.sin(t2 * 3 + k) > -0.4; R.pset(sx, sy, cT); if (on) { R.pset(sx - 1, sy, cS); R.pset(sx + 1, sy, cS); R.pset(sx, sy - 1, cS); R.pset(sx, sy + 1, cS); } }
    if (t2 > noair - 0.2) { const cx = x0 + 70, cy = y0 + 40; tiza(arco(cx, cy, 6, 3, Math.PI, TAU, 10), 1, cS, 9); tiza([[cx - 6, cy], [cx + 6, cy]], 1, cS, 10);
      const ux = tramo(t2, noair, noair + 0.35); tiza([[cx - 9, cy - 6], [cx + 9, cy + 3]], ux, cR, 11); tiza([[cx + 9, cy - 6], [cx - 9, cy + 3]], tramo(t2, noair + 0.2, noair + 0.5), cR, 12); }
    tiza([[x0 + 6, y0 + 58], [x1 - 6, y0 + 58]], 1, cT, 13);
    const ub = tramo(t2, space, down + 0.15), bx2 = Math.round(x0 + 12 + ub * 84);
    R.disco(bx2, y0 + 53, 4, cT); R.pset(bx2 - 1, y0 + 52, K('#ffffff'));
    if (ub > 0) for (let k = 0; k < 3; k++) R.linea(bx2 - 18, y0 + 51 + k * 2, bx2 - 7, y0 + 51 + k * 2, cS);
  };
  T.estudio(R, t, { pizarra: piz });
  let pose = 'senala', cara = 'normal', habla = 0.6, ax = 214;
  if (t < notice) { pose = 'quieto'; habla = 0; }
  else if (t > slow && t < down - 0.1) { pose = 'piensa'; }
  else if (t >= down - 0.1) { pose = 'senala'; cara = 'sorpresa'; habla = 0; ax = Math.round(lerp(214, 206, ease(tramo(t, down - 0.1, down + 0.4)))); }
  AT.atom(R, ax, 162, t, { s: 2, dir: -1, pose, cara, habla });
  T.estudioDelante(R, t, {});
};

// ── 2 · la mesa: Atom sopla la maqueta y las escamas se quedan flotando a su lado; el reloj de arena corre
const ESC = []; for (let k = 0; k < 16; k++) { const u = hh(k, 81), arriba = k % 2 === 0; ESC.push([-6 + u * 30 - (k % 5 === 0 ? 26 : 0), arriba ? -9 : 9, (hh(k, 82) - 0.6) * 18, (arriba ? -1 : 1) * (8 + hh(k, 83) * 14), k % 5 === 0 ? 2 : k % 3 === 0 ? 1 : 0]); }
const escama = (x, y, tipo, t, k, luzOn) => {
  x = Math.round(x); y = Math.round(y);
  if (luzOn && Math.sin(t * 3.1 + k * 1.7) > 0.7) { T.d_copo(R, x, y, t + k, { fase: hh(k, 9), tam: 2, dorado: tipo === 2, vel: 1.4 }); return; }
  if (tipo === 0) { R.rect(x, y, x + 2, y, K('#f4f6fa')); R.rect(x, y + 1, x + 1, y + 1, K('#c8ccd2')); R.pset(x + 2, y + 1, K('#7a8088')); }
  else if (tipo === 1) { R.rect(x, y, x + 1, y + 1, K('#d8f0ff')); R.pset(x + 1, y + 1, K('#8ac8f0')); R.pset(x - 1, y, K('#a8d8f8')); }
  else { R.rect(x, y, x + 1, y + 1, K('#e8b830')); R.pset(x + 1, y, K('#fff0a0')); R.pset(x + 2, y + 1, K('#a87a18')); }
};
const p2 = (t) => {
  const arena = 0.08 + 0.9 * ease(tramo(t, stay - 0.1, hours + 0.6));
  const g = T.estudio(R, t, { camara: 'mesa', arena });
  const mx = 150, my = 104;
  peana(mx, my + 9, 140, 14);
  maqueta(mx, my, 1);
  for (let k = 0; k < ESC.length; k++) {
    const [ox, oy, vx, vy, tipo] = ESC[k], tf = flake + k * 0.04;
    if (t < tf) { if (tipo === 1 && Math.sin(t * 2 + k) > 0.9) R.pset(mx + Math.round(ox), my + oy, K('#d8f0ff')); continue; }
    const v = 1 - Math.exp(-(t - tf) * 1.8), x = mx + ox + vx * v + Math.sin(t * 0.9 + k) * 1.5, y = my + oy + vy * v + Math.cos(t * 0.8 + k * 2) * 1.5;
    escama(x, y, tipo, t, k, true);
  }
  // Atom: señala la maqueta, sopla en «flake off» (con el soplo que va hacia ella) y sonríe en «for hours»
  const sopla = t > flake - 0.35 && t < spacecraft + 0.2;
  let pose = 'senala', cara = 'normal', habla = 0.6;
  if (t < bits) { pose = 'quieto'; habla = 0; }
  else if (sopla) { pose = 'quieto'; cara = 'sorpresa'; habla = 0; }
  else if (t > stay - 0.1) { pose = t > hours ? 'brazos' : 'senala'; cara = 'sonrisa'; }
  const r = AT.atom(R, 210, 146, t, { s: 2, dir: -1, pose, cara, habla });
  if (sopla) for (let k = 0; k < 3; k++) { const u = ((t - flake + 0.35) * 1.6 + k / 3) % 1, x = Math.round(lerp(194, 172, u)), y = 116 + (k - 1) * 4; R.linea(x, y, x + 5, y, K('#e8f4ff')); R.pset(x - 1, y + (k - 1), K('#b8d8f0')); }
  T.estudioDelante(R, t, { camara: 'mesa' });
};

// ── 3 · la maqueta de cerca: Atom gira el flexo y las escamas se encienden como bengalas
const fondoNoche = () => {
  for (let y = 0; y < 100; y++) for (let x = 0; x < 320; x++) {
    const fila = Math.floor(y / 7), off = fila % 2 ? 8 : 0, junta = y % 7 === 6 || (x + off) % 16 === 15;
    const osc = Math.min(1, Math.hypot((x - 300) / 150, (y - 10) / 100)), base = junta ? K('#160e0a') : (hh((x + off) >> 4, fila) > 0.5 ? K('#3a2416') : K('#33200f'));
    const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5][((y & 3) << 2) | (x & 3)] / 16;
    R.pset(x, y, (1 - osc) * 1.6 > B4 + 0.2 ? (junta ? K('#0e0806') : K('#1a100a')) : base);
  }
  // la estantería al fondo a la izquierda, en penumbra
  R.rect(0, 20, 52, 96, K('#2a160a')); for (const yy of [44, 70, 96]) R.rect(0, yy - 2, 52, yy, K('#4a2a14'));
  for (let k = 0; k < 16; k++) { const xx = 2 + (k % 8) * 6, yy = k < 8 ? 26 : 52, hgt = 14 + (k % 3) * 3; R.rect(xx, yy + 16 - hgt, xx + 4, yy + 16, [K('#4a2a3a'), K('#2a3a4a'), K('#3a4a2a'), K('#5a3a1a')][k % 4]); R.pset(xx + 1, yy + 18 - hgt, K('#8a7a3a')); }
  // el tablero de nogal con sus vetas
  for (let y = 100; y < 180; y++) for (let x = 0; x < 320; x++) { const v = R.vnoise(x * 0.02, y * 0.45) + 0.2 * hh(x, y); R.pset(x, y, y === 100 ? K('#7a4a26') : v > 0.72 ? K('#4a2810') : v < 0.3 ? K('#6a3e1e') : K('#5a3418')); }
  for (const yy of [126, 158]) R.linea(0, yy, 319, yy, K('#341a0a'));
  // los libros apilados, el lápiz, la taza con su plato
  for (const [y, w, c] of [[92, 58, '#7a2a2a'], [85, 54, '#2a4a6a'], [79, 50, '#4a5a2a']]) { R.rect(246, y, 246 + w, y + 6, K(c)); R.rect(246, y, 246 + w, y, K('#e8e0c8')); R.rect(246 + w, y + 1, 246 + w, y + 6, K('#d8d0b8')); }
  R.linea(120, 170, 150, 164, K('#e8b830')); R.linea(120, 171, 150, 165, K('#a87a18')); R.pset(150, 164, K('#3a3a3a'));
  R.disco(292, 156, 10, K('#c8c4b8')); R.rect(282, 156, 302, 158, K('#a8a498')); R.rect(284, 140, 300, 154, K('#e8e4d8')); R.rect(284, 140, 300, 141, K('#ffffff')); R.rect(300, 144, 304, 150, K('#e8e4d8')); R.rect(285, 142, 299, 143, K('#5a3418'));
};
const ESC3 = []; for (let k = 0; k < 22; k++) { const a = hh(k, 91) * TAU, r = 0.55 + hh(k, 92) * 0.5; ESC3.push([196 + Math.cos(a) * 80 * r, 84 + Math.sin(a) * 44 * r, k % 5 === 0 ? 2 : k % 3 === 0 ? 1 : 0]); }
const p3 = (t) => {
  fijo('noche', fondoNoche);
  // el vapor de la taza
  for (let k = 0; k < 6; k++) { const u = ((t * 0.5 + k / 6) % 1); R.pset(292 + Math.round(Math.sin(u * 8 + k) * 2), 138 - Math.round(u * 18), u < 0.6 ? K('#8a8478') : K('#5a5448')); }
  // el flexo: la cabeza apunta a la izquierda y Atom la gira hacia la maqueta en «sunlight»
  const giro = ease(tramo(t, sunlight - 0.1, hits)), ang = lerp(2.55, -0.32, giro), H = [66, 126], d = [Math.cos(ang), Math.sin(ang)], M = [H[0] + d[0] * 7, H[1] + d[1] * 7];
  // el haz de luz: cálido, tramado en los bordes
  const ta = Math.tan(0.36);
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const vx = x - M[0], vy = y - M[1], al = vx * d[0] + vy * d[1]; if (al <= 0) continue; const pe = Math.abs(vx * d[1] - vy * d[0]), w = al * ta; if (pe > w) continue;
    const borde = pe > w * 0.8; if (borde && ((x + y) & 1)) continue; luz(x, y, K('#fff0c0'), 0.3 * Math.max(0, 1 - al / 300)); }
  // la maqueta grande en su peana
  peana(196, 102, 150, 22); maqueta(196, 84, 2);
  // las escamas: apagadas hasta «hits»; encendidas con su destello; en «sparklers» echan chispitas
  ESC3.forEach(([x0, y0, tipo], k) => {
    const x = x0 + Math.sin(t * 0.7 + k) * 2, y = y0 + Math.cos(t * 0.6 + k * 1.3) * 2, enc = t > hits + k * 0.02;
    if (!enc) { R.pset(Math.round(x), Math.round(y), K('#4a4a5a')); R.pset(Math.round(x) + 1, Math.round(y), K('#2a2a3a')); return; }
    for (let a = 0; a < 8; a++) luz(x + Math.cos(a * 0.785) * 3, y + Math.sin(a * 0.785) * 3, tipo === 2 ? K('#ffd070') : K('#d8e8ff'), 0.45);
    T.d_copo(R, x, y, t, { fase: hh(k, 93), tam: 3, dorado: tipo === 2, vel: 1.2 + hh(k, 94) });
    if (t > glow - 0.1) for (let s = 0; s < 4; s++) { const fase = (t * 2.2 + hh(k, s + 95)) % 1, a = hh(k * 7 + s, Math.floor(t * 2.2 + hh(k, s + 95))) * TAU, l = 2 + fase * 9;
      if (fase < 0.85) R.pset(Math.round(x + Math.cos(a) * l), Math.round(y + Math.sin(a) * l), fase < 0.4 ? K('#ffffff') : K('#ffc040')); }
  });
  // el flexo de latón: base, cuello de cisne y la cabeza con la bombilla
  R.poligono([[18, 162], [50, 162], [46, 168], [22, 168]], K('#8a6420')); R.linea(20, 162, 48, 162, K('#f0d080'));
  let px = 34, py = 162; for (let k = 1; k <= 12; k++) { const u = k / 12, x = lerp(34, H[0], u) - Math.sin(u * Math.PI) * 10, y = lerp(162, H[1], u); R.linea(Math.round(px), Math.round(py), Math.round(x), Math.round(y), K('#a87a28')); R.linea(Math.round(px) + 1, Math.round(py), Math.round(x) + 1, Math.round(y), K('#e8c060')); px = x; py = y; }
  const n = [-d[1], d[0]], B0 = [H[0] - d[0] * 5, H[1] - d[1] * 5];
  R.poligono([[B0[0] + n[0] * 3, B0[1] + n[1] * 3], [M[0] + n[0] * 8, M[1] + n[1] * 8], [M[0] - n[0] * 8, M[1] - n[1] * 8], [B0[0] - n[0] * 3, B0[1] - n[1] * 3]], K('#6a8a3a'));
  R.linea(Math.round(B0[0] + n[0] * 3), Math.round(B0[1] + n[1] * 3), Math.round(M[0] + n[0] * 8), Math.round(M[1] + n[1] * 8), K('#a8c870'));
  R.disco(Math.round(M[0] - d[0]), Math.round(M[1] - d[1]), 3, K('#fff8d8'));
  // Atom llega, empuja la cabeza del flexo y luego disfruta de las chispas
  const va = ease(tramo(t, P3, sunlight - 0.15)), ax = Math.round(lerp(140, 96, va));
  let pose = 'camina', cara = 'normal', dir = -1;
  if (va >= 1 && t < hits + 0.2) pose = 'sostiene';
  else if (t >= hits + 0.2 && t < glow - 0.2) { pose = 'quieto'; cara = 'sorpresa'; dir = 1; }
  else if (t >= glow - 0.2) { pose = t > sparklers ? 'senala' : 'brazos'; cara = 'sonrisa'; dir = 1; }
  AT.atom(R, ax, 166, t, { s: 2, dir, pose, cara, habla: t > glow - 0.2 ? 0.5 : 0 });
};

// ── 4 · la cabina de noche: los sacos de dormir y el destello que cruza los ojos cerrados
const fondoCabina = () => {
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const a = (x + y) % 16, b = (x - y + 320) % 16, linea = a === 0 || b === 0, cen = Math.abs(a - 8) + Math.abs(b - 8) < 4;
    R.pset(x, y, linea ? K('#262c38') : cen ? K('#3e4656') : K('#343b49')); }
  // los parches de velcro y una taquilla
  for (const [x, y] of [[24, 34], [120, 110], [282, 120], [196, 140]]) { R.rect(x, y, x + 8, y + 5, K('#1e222a')); R.rect(x, y, x + 8, y, K('#3a3e48')); }
  R.rect(14, 96, 50, 140, K('#4a5262')); R.rect(14, 96, 50, 97, K('#6a7282')); R.rect(30, 116, 34, 118, K('#a8acb4')); R.linea(32, 96, 32, 140, K('#2e3440'));
  // la ventanilla redonda de la derecha con su marco de pernos (el negro y las estrellas)
  R.disco(238, 76, 26, K('#5a6070')); R.disco(238, 76, 24, K('#3a404c')); R.disco(238, 76, 21, K('#020308'));
  for (let k = 0; k < 12; k++) R.pset(238 + Math.round(Math.cos(k * TAU / 12) * 23), 76 + Math.round(Math.sin(k * TAU / 12) * 23), K('#8a90a0'));
  for (let k = 0; k < 18; k++) { const a = hh(k, 101) * TAU, r = hh(k, 102) * 19; R.pset(238 + Math.round(Math.cos(a) * r), 76 + Math.round(Math.sin(a) * r), hh(k, 103) > 0.7 ? K('#ffffff') : K('#8a8ab0')); }
  for (let a = 0; a < 60; a++) { const ang = 2.1 + a / 60 * 1.2, x = 238 + Math.round(Math.cos(ang) * 20), y = 76 + Math.round(Math.sin(ang) * 20); R.pset(x, y, K('#3a6ab8')); R.pset(x + 1, y - 1, K('#1a3a7a')); }
  // el panel de abajo con sus pilotos
  R.rect(0, 160, 319, 179, K('#2a2e38')); R.rect(0, 160, 319, 161, K('#4a5060')); for (let x = 8; x < 320; x += 24) { R.rect(x, 166, x + 14, 174, K('#1a1e26')); R.rect(x + 2, 168, x + 12, 168, K('#3a4050')); }
};
const saco = (cx, ytop, t, k) => {
  const y1 = ytop + 44, sw = Math.sin(t * 0.9 + k) * 2;
  // las correas que lo sujetan a la pared, con sus hebillas
  R.linea(cx - 12, ytop - 24, cx - 9, ytop + 1, K('#9a8a5a')); R.linea(cx + 12, ytop - 24, cx + 9, ytop + 1, K('#9a8a5a')); R.rect(cx - 13, ytop - 26, cx - 11, ytop - 24, K('#c8ccd2')); R.rect(cx + 11, ytop - 26, cx + 13, ytop - 24, K('#c8ccd2'));
  // el saco acolchado: abultado, con sus costuras, luz por la izquierda y sombra por la derecha
  for (let y = ytop; y <= y1; y++) { const u = (y - ytop) / 44, w = Math.round(9 + Math.sin(u * Math.PI) * 4 - (u > 0.85 ? (u - 0.85) * 30 : 0)), dx = Math.round(sw * u);
    for (let x = -w; x <= w; x++) { const cos = (y - ytop) % 8 === 0, c = cos ? K('#7a8cae') : x < -w + 3 ? K('#c8d4ec') : x > w - 3 ? K('#6a7a9a') : x > w - 6 ? K('#8a9abc') : K('#a8b8d8'); R.pset(cx + x + dx, y, c); }
    R.pset(cx - w - 1 + dx, y, K('#2a3040')); R.pset(cx + w + 1 + dx, y, K('#2a3040')); }
  R.linea(cx - 9, y1 + 1, cx + 9 + Math.round(sw), y1 + 1, K('#2a3040'));
  R.rect(cx - 10, ytop - 1, cx + 10, ytop + 1, K('#d8e0f0')); R.rect(cx - 10, ytop + 2, cx + 10, ytop + 2, K('#6a7a9a'));
  R.linea(cx + 4, ytop + 3, cx + 4 + Math.round(sw * 0.5), ytop + 30, K('#c8ccd2')); R.rect(cx - 3, ytop + 8, cx + 1, ytop + 10, K('#2a4a9a')); R.pset(cx - 1, ytop + 9, K('#e0b040'));
};
const destello = (cx, cy, u) => { if (u <= 0 || u >= 1) return; const l = Math.round(80 * Math.min(1, u * 5)), f = 1 - u;
  for (let k = -l; k <= l; k++) { luz(cx + k, cy + k * 0.35, K('#ffffff'), 0.95 * f); luz(cx + k, cy + k * 0.35 + 1, K('#a8c8ff'), 0.5 * f); luz(cx + k, cy + k * 0.35 - 1, K('#a8c8ff'), 0.5 * f); }
  R.pset(cx, cy, K('#ffffff')); R.pset(cx + 1, cy, K('#ffffff')); R.pset(cx, cy - 1, K('#ffffff')); for (let a = 0; a < 12; a++) luz(cx + Math.cos(a * 0.52) * 4, cy + Math.sin(a * 0.52) * 4, K('#c8e0ff'), 0.7 * f); };
const p4 = (t) => {
  fijo('cabina', fondoCabina);
  // la manguera azul que se mece, la lista que flota y el lápiz que da vueltas
  let hx = 300, hy = 0; for (let k = 1; k <= 14; k++) { const u = k / 14, x = 300 - u * 40 + Math.sin(t * 0.8 + u * 3) * 6, y = u * 70; R.linea(Math.round(hx), Math.round(hy), Math.round(x), Math.round(y), K('#2a5aa8')); R.linea(Math.round(hx) + 1, Math.round(hy), Math.round(x) + 1, Math.round(y), K('#4a7ac8')); hx = x; hy = y; }
  const lx = 120 + Math.sin(t * 0.3) * 8, ly = 40 + Math.cos(t * 0.4) * 5; R.poligono([[lx - 6, ly - 4], [lx + 6, ly - 5], [lx + 7, ly + 5], [lx - 5, ly + 6]], K('#e8e4d4')); for (let k = 0; k < 3; k++) R.linea(Math.round(lx - 3), Math.round(ly - 1 + k * 2), Math.round(lx + 4), Math.round(ly - 2 + k * 2), K('#8a8678'));
  const pa = t * 0.9, pxx = 170 + Math.sin(t * 0.25) * 10, pyy = 128 + Math.cos(t * 0.3) * 4; R.linea(Math.round(pxx - Math.cos(pa) * 5), Math.round(pyy - Math.sin(pa) * 5), Math.round(pxx + Math.cos(pa) * 5), Math.round(pyy + Math.sin(pa) * 5), K('#e8b830'));
  // la cámara de fotos que flota despacio dando vueltas, con su correa, y la bolsa de comida
  { const cx = 210 + Math.sin(t * 0.35) * 10, cy = 132 + Math.cos(t * 0.3) * 4, a = Math.sin(t * 0.5) * 0.3, c = Math.cos(a), sn = Math.sin(a), q = (u, v) => [cx + u * c - v * sn, cy + u * sn + v * c];
    R.poligono([q(-7, -5), q(7, -5), q(7, 5), q(-7, 5)], K('#2a2a30')); R.poligono([q(-6, -4), q(6, -4), q(6, -2), q(-6, -2)], K('#a8acb4'));
    const [lx2, ly2] = q(0, 1); R.disco(Math.round(lx2), Math.round(ly2), 3, K('#4a4e58')); R.disco(Math.round(lx2), Math.round(ly2), 1, K('#7a9ad0'));
    let [ax2, ay2] = q(7, -4); for (let k = 1; k <= 8; k++) { const x = ax2 + k * 2, y = ay2 + Math.sin(k * 0.8 + t) * 3; R.pset(Math.round(x), Math.round(y), K('#1a1a1e')); } }
  { const bx = 40 + Math.sin(t * 0.4 + 1) * 5, by = 62 + Math.cos(t * 0.35) * 4; R.poligono([[bx - 5, by - 6], [bx + 5, by - 7], [bx + 6, by + 6], [bx - 4, by + 7]], K('#c8c4b4')); R.linea(Math.round(bx - 5), Math.round(by - 6), Math.round(bx + 5), Math.round(by - 7), K('#e8b830')); R.rect(Math.round(bx - 2), Math.round(by - 1), Math.round(bx + 2), Math.round(by + 2), K('#c86a3a')); }
  // los pilotos del panel parpadean
  for (let x = 8, k = 0; x < 320; x += 24, k++) { const on = Math.sin(t * (0.8 + k * 0.3) + k) > 0.3; R.pset(x + 4, 171, on ? K('#ff4a3a') : K('#5a1a14')); R.pset(x + 9, 171, (k % 2) ? K('#3ac85a') : K('#1a4a2a')); }
  // Cernan y Evans en sus sacos colgados
  const despierto = t > flashes + 0.1 && t < withE + 0.2, bob1 = Math.round(Math.sin(t * 0.8) * 1.5);
  const r1 = R.actor(EL.cernanUF, 77, 92 + bob1 - (t > closed + 0.1 && t < closed + 0.35 ? 1 : 0), t, { dir: despierto && t > saw - 0.2 ? -1 : 1, parpadea: !despierto, sorpresa: despierto && t < saw + 0.4, quieto: true });
  saco(84, r1.cabeza[1] + 12, t, 0);
  const r2 = R.actor(EL.evansUF, 155, 98 + Math.round(Math.sin(t * 0.7 + 2) * 1.5), t, { dir: -1, parpadea: true, quieto: true });
  saco(162, r2.cabeza[1] + 12, t, 2);
  // los destellos: en «flashes» y otra vez con los ojos ya cerrados
  const ojo = [r1.cabeza[0], r1.cabeza[1] + 6];
  if (despierto && t > flashes + 0.2 && t < saw + 0.4 && Math.sin(t * 10) > -0.5) R.icono('!', r1.cabeza[0] + 8, r1.cabeza[1] - 12, K('#fff8d0'), K('#1a1a1a'));
  destello(ojo[0], ojo[1], tramo(t, flashes - 0.05, flashes + 0.45));
  destello(ojo[0], ojo[1], tramo(t, closed + 0.05, closed + 0.5));
};

// ── 5 · dentro de los ojos cerrados: la oscuridad roja y los destellos como agujas
const VENAS = []; for (let k = 0; k < 7; k++) { let x = hh(k, 111) * 320, y = hh(k, 112) * 180, a = hh(k, 113) * TAU; const pts = [[x, y]]; for (let s = 0; s < 9; s++) { a += (hh(k, s + 114) - 0.5) * 1.2; x += Math.cos(a) * 12; y += Math.sin(a) * 12; pts.push([x, y]); } VENAS.push(pts); }
const AGUJAS = [[particles, [-10, 30], [330, 130]], [passing, [262, -10], [70, 190]], [through, [-10, 156], [330, 24]]];
const p5 = (t) => {
  // la oscuridad que se mueve: rojo muy oscuro con nubes moradas y verdosas que derivan
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const n = R.vnoise(x * 0.025 + t * 0.12, y * 0.03) + 0.5 * R.vnoise(x * 0.06 - t * 0.2, y * 0.06 + 5), v = Math.hypot((x - 160) / 170, (y - 90) / 100);
    const m = n - v * 0.55 + ((x + y) & 1) * 0.04;
    R.pset(x, y, m > 0.78 ? K('#3a1a30') : m > 0.6 ? K('#2a1220') : m > 0.38 ? K('#1c0c14') : m > 0.15 ? K('#12070c') : K('#0a0407'));
  }
  // la mancha que deja la luz al cerrar los ojos (verde azulada, que se apaga)
  const res = 1 - tramo(t, stranger, particles + 1.5);
  if (res > 0) for (let y = 40; y < 140; y++) for (let x = 100; x < 230; x++) { const d = Math.hypot((x - 166) / 60, (y - 88) / 44); if (d < 1 && ((x + y + Math.floor(t * 6)) % 3 === 0)) luz(x, y, K('#2a6a6a'), 0.35 * res * (1 - d)); }
  // las venitas y las motas que flotan
  for (const pts of VENAS) for (let i = 1; i < pts.length; i++) R.linea(Math.round(pts[i - 1][0]), Math.round(pts[i - 1][1]), Math.round(pts[i][0]), Math.round(pts[i][1]), K('#2e0c10'));
  for (let k = 0; k < 5; k++) { const x = (hh(k, 121) * 320 + t * (3 + k)) % 320, y = 30 + hh(k, 122) * 120 + Math.sin(t * 0.5 + k) * 6; for (let s = 0; s < 8; s++) luz(x + s * 1.5, y + Math.sin(s + k) * 2, K('#6a4a6a'), 0.3); }
  // las agujas: un destello fino que cruza, deja su estela y un chispazo donde pasa
  for (const [tt, A, B] of AGUJAS) {
    const u = tramo(t, tt - 0.05, tt + 0.12), f = 1 - tramo(t, tt + 0.12, tt + 0.9); if (t < tt - 0.05 || f <= 0) continue;
    const xe = lerp(A[0], B[0], u), ye = lerp(A[1], B[1], u), n = Math.ceil(Math.hypot(xe - A[0], ye - A[1]));
    for (let s = 0; s <= n; s += 1) { const x = lerp(A[0], xe, s / n), y = lerp(A[1], ye, s / n), cola = 0.35 + 0.65 * (s / n); luz(x, y, K('#ffffff'), Math.min(1, 1.1 * f * cola + 0.2 * f)); luz(x + 1, y, K('#ffffff'), 0.7 * f * cola); luz(x, y - 1, K('#8ab8ff'), 0.6 * f); luz(x, y + 1, K('#8ab8ff'), 0.6 * f); luz(x, y - 2, K('#4a6ab8'), 0.35 * f); luz(x, y + 2, K('#4a6ab8'), 0.35 * f); }
    if (u < 1) { R.disco(Math.round(xe), Math.round(ye), 2, K('#ffffff')); for (let a = 0; a < 16; a++) luz(xe + Math.cos(a * 0.39) * 5, ye + Math.sin(a * 0.39) * 5, K('#c8e0ff'), 0.6); }
    else { const cx = (A[0] + B[0]) / 2, cy = (A[1] + B[1]) / 2, r = 3 + (1 - f) * 14; for (let a = 0; a < 40; a++) luz(cx + Math.cos(a * 0.157) * r, cy + Math.sin(a * 0.157) * r, K('#c8e0ff'), 0.5 * f); }
  }
  // las motitas de luz que quedan en «eyes»
  if (t > eyes2) for (let k = 0; k < 14; k++) { const on = Math.sin(t * 9 + k * 3) > 0.3; if (on) luz(60 + hh(k, 131) * 200, 40 + hh(k, 132) * 100, K('#e8e8ff'), 0.7 * (1 - tramo(t, eyes2, eyes2 + 0.8))); }
  // los párpados se cierran sobre la cabina (al empezar el plano)
  const cierra = ease(tramo(t, P5, stranger));
  if (cierra < 1) {
    const prev = R.buf.slice(); fijo('cabina', fondoCabina);
    for (let i = 0; i < 320 * 180; i++) R.buf[i] = mez(R.buf[i], K('#000000'), 0.45);
    const lid = Math.round(cierra * 92);
    for (let y = 0; y < 180; y++) { const borde = Math.min(y, 179 - y); if (borde < lid) { for (let x = 0; x < 320; x++) { const curva = lid - Math.round(((x - 160) / 160) ** 2 * 18 * (1 - cierra)); if (borde < curva) R.buf[y * 320 + x] = prev[y * 320 + x]; } } }
    for (let x = 0; x < 320; x++) { const curva = lid - Math.round(((x - 160) / 160) ** 2 * 18 * (1 - cierra)); if (curva > 0 && curva < 90) { R.pset(x, curva, K('#4a1a20')); R.pset(x, 179 - curva, K('#4a1a20')); if (x % 5 === 0) { R.pset(x, curva + 1, K('#1a0a0c')); R.pset(x, curva + 2, K('#1a0a0c')); R.pset(x, 178 - curva, K('#1a0a0c')); } } }
  }
};

T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5]], {
  año: 1972,
  efectos: [[because, 'lapiz'], [noair, 'lapiz'], [down, 'whoosh'],
    [flake, 'whoosh'], [stay, 'brillo'], [hours, 'tic'],
    [sunlight, 'golpecito'], [hits, 'brillo'], [glow, 'brillo'],
    [flashes, 'flash'], [closed + 0.05, 'flash'],
    [particles, 'brillo'], [passing, 'brillo'], [through, 'flash']],
});
''')
E['uf-chispas'] = (E['uf-chispas'][0], E['uf-chispas'][1], _en('uf-chispas', E['uf-chispas'][2]))
