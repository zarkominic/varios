import re

# los instantes se escriben en segundos de escena (@q(…) frase «quebar», @b(…) «blumrich», @n(…) «trono») y se pasan
# aquí a en('marca', fracción) con las marcas reales de la voz (marcas-ep58.json)
_M = {'q': ('quebar', 1.5, 24.336), 'b': ('blumrich', 24.736, 40.331), 'n': ('trono', 40.731, 66.943)}


def _en(cuerpo):
    def f(m):
        k, a, b = _M[m.group(1)]
        return "en('%s', %.4f)" % (k, (float(m.group(2)) - a) / (b - a))
    return re.sub(r'@([qbn])\(([-\d.]+)\)', f, cuerpo)


E = {}
E['aa-ezequiel'] = ('La rueda de Ezequiel', '''// AA-EZEQUIEL (frases 7–9), h. 593 a. C. y 1974, cartela «593». Doce planos:
// 1. (quebar aldea) Ezequiel sale de su casa a la calle de los desterrados; la vecina viene del horno con el cesto y le
//    da una torta; un vecino cruza por delante con el cántaro al hombro;  corta en «when».
// 2. (quebar rio) Ezequiel llega por la ribera; el pescador de la barca echa la red (chof) y le saluda; en «saw» mira
//    arriba;  corta en «a cloud».
// 3. (quebar orilla) del norte llega la nube de fuego (trueno) con los cuatro seres (ráfaga); la vecina señala y huye
//    dejando su cántaro; Ezequiel retrocede y levanta los brazos;  corta en «wheels».
// 4. (orilla cerca) Ezequiel de espaldas ante las ruedas, una dentro de otra; se hace sombra con la mano; en «eyes»
//    destellan (brillo) y recula; en «every direction» la cabeza sigue a las ruedas (zumbido);  corta en «And in 1974».
// 5. (salón, 1974) Blumrich entra con su taza, se sienta en el sofá, deja la taza (toc) y en «Blumrich» señala el libro
//    de la mesa con desdén («?»);  corta en «who had».
// 6. (salón cerca) lee el libro de von Däniken de pie junto a la lámpara, frunce el ceño, niega en «refute», pasa la hoja
//    (papel) y en «ended up» se le escapa un «!»;  corta en «drawing».
// 7. (NASA) dibuja la nave en el tablero (lápiz): las hélices en «rotors», las patas en «landing legs»; GAG 2: Atom
//    suelta el juguete de rueda dentro de rueda, que va a todas partes sin girar y choca con el zócalo (boing);
//    Blumrich se vuelve un instante;  corta en «and he published».
// 8. (inserto del tablero) el brazo acaba el último trazo y se va; en «book» llega su libro publicado (papel); en «read
//    the whole chapter» se abre;  corta en «the vision».
// 9. (aldea cerca) sobre el muro, encima de las ruedas, aparece el trono de zafiro (brillo); la tejedora deja el telar y
//    se aparta; el vecino deja el cántaro (toc) y señala;  corta en «and on it».
// 10. (río cerca) la figura de luz y el arco iris (brillo), reflejados en el agua; en «falls» Ezequiel cae rostro en
//    tierra en la ribera (golpecito);  corta en «It was».
// 11. (inserto: el rollo a la luz del candil) el rollo se desenrolla (papel) y la mano dibuja con el cálamo las ruedas
//    («images», lápiz), los seres alados y el trono, que se tiñe de zafiro con su arco iris en «God» (brillo);
//    corta en «centuries later».
// 12. (siglos después, h. 200) una sala de estudio de noche: el maestro señala el rollo colgado con la rueda y el trono,
//    que se enciende (brillo); llega un discípulo con su copia; los rollos de las hornacinas se van encendiendo uno a uno
//    («grew out»).''', _en(r'''
const A_ = (k) => (T.AA && T.AA[k]) || EL[k];
const EZ = A_('ezequielAA'), BL = A_('blumrichAA'), DE = A_('desterradoAA'), DA = A_('desterrada2AA');
const ES1 = EL.escribaEN, ES2 = EL.escribaEtEN || EL.escribaEN;
// Ezequiel de espaldas: la nuca de pelo (sin cara)
const EZE = { ...EZ, cab: EZ.cab.map((f) => f.replace(/[Ss]/g, 'H')), sinCara: true };
const K = (c) => hex(c);
const mez = (c1, c2, a) => { const r1 = c1 & 255, g1 = (c1 >>> 8) & 255, b1 = (c1 >>> 16) & 255;
  return (0xff000000 | (Math.round(b1 + (((c2 >>> 16) & 255) - b1) * a) << 16) | (Math.round(g1 + (((c2 >>> 8) & 255) - g1) * a) << 8) | Math.round(r1 + ((c2 & 255) - r1) * a)) >>> 0; };
const hh = (x, y, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const lisa = (u) => u * u * (3 - 2 * u);
const cl = (u) => Math.max(0, Math.min(1, u));
const curva = (t, pts) => { if (t <= pts[0][0]) return pts[0][1]; for (let i = 1; i < pts.length; i++) if (t <= pts[i][0]) { const [a, va] = pts[i - 1], [b, vb] = pts[i]; return lerp(va, vb, lisa(cl((t - a) / (b - a)))); } return pts[pts.length - 1][1]; };
const mueve = (t, t0, t1, a, b) => Math.round(lerp(a, b, tramo(t, t0, t1)));
const entre = (t, a, b) => t > a && t < b;
const fijos = {};
const fijo = (k, f) => { if (!fijos[k]) { fijos[k] = R.nuevo(); const pr = R.usar(fijos[k]); R.recorte(null); f(); R.usar(pr); } R.copiar(fijos[k]); };
const ps = (x, y, c) => R.pset(Math.round(x), Math.round(y), c);
const sombraBajo = (cx, y, rx, a = 0.45) => { for (let x = -rx; x <= rx; x++) for (let dy = 0; dy <= 1; dy++) { if (dy && Math.abs(x) > rx - 2) continue; ps(cx + x, y + dy, mez(R.pget(cx + x, y + dy), K('#140c06'), a)); } };

// un actor girado alrededor de los pies (ang en radianes; > 0 cae hacia la izquierda): se pinta de pie en un búfer
// aparte y se copia girado, muestra a muestra (sin huecos)
const TB = R.nuevo(), MARCA = 0xff00ff01 >>> 0;
const girado = (def, x, suelo, ang, t, o = {}) => {
  const pr = R.usar(TB); R.recorte(null); TB.fill(MARCA, 0, 320 * 46); R.actor(def, 6, 42, t, { quieto: true, ...o }); R.usar(pr);
  const px0 = 13.5, py0 = 42, c = Math.cos(ang), s = Math.sin(ang), X = x + 7.5;
  const sube = Math.round(7.5 * Math.abs(s));
  for (let dy = -34; dy <= 12; dy++) for (let dx = -34; dx <= 34; dx++) {
    const sx = Math.round(px0 + dx * c - dy * s), sy = Math.round(py0 + dx * s + dy * c);
    if (sx < 0 || sx > 30 || sy < 0 || sy > 45) continue; const col = TB[sy * 320 + sx]; if (col === MARCA) continue;
    ps(X + dx, suelo + dy - sube, col);
  }
};

// trazos que se dibujan poco a poco: lista de polilíneas; u 0–1; devuelve la punta
const largoT = (tr) => { let L = 0; for (const p of tr) for (let i = 1; i < p.length; i++) L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return L; };
const trazar = (tr, u, col, grueso = 0) => {
  const L = largoT(tr) * cl(u); let acc = 0, punta = tr[0][0];
  for (const p of tr) for (let i = 1; i < p.length; i++) {
    const [x0, y0] = p[i - 1], [x1, y1] = p[i], d = Math.hypot(x1 - x0, y1 - y0); if (acc >= L) return punta;
    const f = Math.min(1, (L - acc) / d), xe = x0 + (x1 - x0) * f, ye = y0 + (y1 - y0) * f;
    R.linea(x0, y0, xe, ye, col); if (grueso) R.linea(x0 + 1, y0, xe + 1, ye, col);
    punta = [xe, ye]; acc += d;
  }
  return punta;
};
const arco = (cx, cy, rx, ry, a0, a1, n = 24) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; });

// piezas pequeñas
const torta = (x, y) => { R.disco(x, y, 3, K('#5a3418')); R.disco(x, y, 2, K('#d8a058')); ps(x - 1, y - 1, K('#f0c880')); ps(x + 1, y, K('#8a5a2a')); ps(x, y + 1, K('#8a5a2a')); };
const cesto = (x, y) => { R.rect(x - 6, y - 1, x + 6, y + 5, K('#3a2414')); R.rect(x - 5, y, x + 5, y + 4, K('#a87a40')); for (let i = -5; i <= 5; i += 2) R.linea(x + i, y, x + i, y + 4, K('#7a5428')); R.rect(x - 5, y + 2, x + 5, y + 2, K('#c89858')); torta(x - 2, y - 1); torta(x + 3, y - 1); };
const cantaro = (x, y, o = {}) => { // (x, y) = la base
  R.disco(x, y - 5, 5, K('#3a2010')); R.disco(x, y - 5, 4, K('#b0603a')); R.rect(x - 2, y - 12, x + 2, y - 9, K('#3a2010')); R.rect(x - 1, y - 12, x + 1, y - 9, K('#b0603a'));
  ps(x - 2, y - 7, K('#d88a5a')); ps(x - 3, y - 5, K('#d88a5a')); R.rect(x - 3, y - 4, x + 3, y - 4, K('#7a3a20')); if (!o.sinSombra) sombraBajo(x, y, 5, 0.35);
};
const taza = (x, y, t) => { // (x, y) = la base
  R.rect(x - 3, y - 5, x + 2, y, K('#2a1c14')); R.rect(x - 2, y - 4, x + 1, y - 1, K('#e86a2a')); ps(x - 2, y - 4, K('#ffb070')); R.rect(x + 3, y - 4, x + 3, y - 2, K('#2a1c14'));
  for (let k = 0; k < 3; k++) { const f = ((t * 0.8 + k / 3) % 1); ps(x - 1 + Math.round(Math.sin(t * 3 + k * 2) * 1.5), y - 7 - f * 7, mez(K('#c8c0b8'), K('#6a5040'), f)); }
};
const red = (x, y) => { R.rect(x - 4, y - 3, x + 4, y + 2, K('#3a2e1e')); for (let i = -3; i <= 3; i++) for (let j = -2; j <= 1; j++) if ((i + j) % 2 === 0) ps(x + i, y + j, K('#a89870')); };

// ── 1 · la calle de los desterrados ──
const p1 = (t) => {
  const o = { encuadre: 'aldea' };
  T.quebar(R, t, o);
  // la vecina viene del horno con el cesto de tortas y le da una
  const vx = t < @q(6.0) ? mueve(t, 1.4, 3.6, 252, 202) : mueve(t, @q(6.0), 7.3, 202, 238), da = t > @q(4.7);
  const v = R.actor(DA, vx, 164, t, { dir: t > @q(6.0) ? 1 : -1, anda: entre(t, 1.4, 3.6) || t > @q(6.0), sostiene: da && t < @q(5.3) ? [vx - 8, 150] : true, sonrisa: t > 4.0 });
  cesto(v.mano[0] - 3, v.mano[1] - 1);
  // Ezequiel sale de su casa y baja por la calle; recoge la torta, da las gracias y sigue hacia el río
  const tA = 1.6, tB = 4.6, sal = @q(5.9);
  const ex = t < sal ? mueve(t, tA, tB, 60, 180) : mueve(t, sal, 8, 180, 150), es = t < sal ? mueve(t, tA, tB, 156, 163) : mueve(t, sal, 8, 163, 175);
  const tiene = t > @q(5.1);
  const e = R.actor(EZ, ex, es, t, { dir: t > sal ? -1 : 1, anda: entre(t, tA, tB) || t > sal, sostiene: entre(t, @q(4.8), @q(5.9)) ? [ex + 18, 148] : tiene ? true : undefined, sonrisa: tiene, habla: entre(t, @q(5.2), @q(5.9)) && Math.sin(t * 9) > 0 });
  if (tiene) torta(e.mano[0] + 1, e.mano[1] - 1); else if (da) torta(Math.round(lerp(v.mano[0] - 3, ex + 17, tramo(t, @q(4.8), @q(5.1)))), v.mano[1] - 3);
  // el vecino del cántaro cruza por delante
  const cx = mueve(t, 1.5, 7.1, -14, 128);
  const c = R.actor(DE, cx, 177, t, { dir: 1, anda: true, sostiene: [cx + 9, 150] });
  cantaro(c.mano[0] + 1, c.mano[1] + 2, { sinSombra: true });
  T.quebarDelante(R, t, o);
};

// ── 2 · la ribera del Quebar ──
const P2 = @q(7.1), P3 = @q(11.8), P4 = @q(17.45), P5 = @b(24.5), P6 = @b(29.6), P7 = @b(34.0), P8 = @b(38.6);
const P9 = @n(42.6), P10 = @n(48.5), P11 = @n(54.85), P12 = @n(61.3);
const lanza = @q(8.2), cae = @q(8.6), saluda = @q(9.9), mira = @q(11.3);
const p2 = (t) => {
  const o = { encuadre: 'rio' };
  const r = T.quebar(R, t, o);
  const [bx, by] = r.barca;
  // el pescador echa la red y saluda a Ezequiel
  const px = bx + 6, u = tramo(t, lanza, cae);
  const f = R.actor(DE, px, by, t, { dir: 1, sostiene: t < lanza ? [px + 14, by - 18] : t < cae ? [px + 20, by - 16] : undefined, dedo: entre(t, saluda, saluda + 1.4), sonrisa: t > saluda });
  if (t < lanza) red(f.mano[0] + 2, f.mano[1] - 2);
  else if (t < cae) red(Math.round(lerp(f.mano[0] + 2, px + 38, u)), Math.round(lerp(f.mano[1] - 2, by + 4, u) - Math.sin(u * Math.PI) * 10));
  else { const k = tramo(t, cae, cae + 1.2); // la red en el agua: anillos y corchos
    R.anillo(px + 38, by + 4, Math.round(2 + k * 10), mez(K('#a8c8d8'), K('#4a7a98'), k), 2);
    for (let i = 0; i < 4; i++) { const a = i * 1.6 + 0.3; ps(px + 38 + Math.cos(a) * 6, by + 4 + Math.sin(a) * 2 + Math.round(Math.sin(t * 3 + i)), K('#e8c848')); }
    R.linea(f.mano[0], f.mano[1], px + 34, by + 3, K('#5a4a32')); }
  // Ezequiel llega por la ribera y se para; mira al norte en «saw»
  const ex = mueve(t, P2 + 0.1, @q(9.8), 312, 246);
  R.actor(EZ, ex, 144, t, { dir: t < mira ? -1 : -1, anda: entre(t, P2 + 0.1, @q(9.8)), sonrisa: entre(t, saluda + 0.2, mira), sorpresa: t > mira, dedo: entre(t, saluda + 0.4, saluda + 1.2) });
  if (t > mira) R.bocadillo(ex + 7, 112, { icono: '!' });
  T.quebarDelante(R, t, o);
};

// ── 3 · llega la nube de fuego ──
const vis3 = (t) => curva(t, [[@q(11.9), 0], [@q(13.5), 0.4], [@q(16.4), 0.65], [P4, 0.75]]);
const retro = @q(15.5), arriba = @q(16.7), huye = @q(14.9), senala = @q(13.0);
const p3 = (t) => {
  const o = { encuadre: 'orilla', vision: vis3(t) };
  T.quebar(R, t, o);
  // la vecina llenaba su cántaro: señala la nube y huye, y el cántaro se queda en la orilla
  cantaro(194, 162);
  const fx = mueve(t, huye, P4 - 0.2, 206, 300);
  R.actor(DA, fx, 163, t, { dir: t < huye ? -1 : 1, anda: entre(t, huye, P4 - 0.2), sostiene: t < @q(12.4) ? [fx - 6, 156] : undefined, dedo: entre(t, senala, huye), sorpresa: t > @q(12.4) });
  // Ezequiel avanza, se para, mira al norte y retrocede con los brazos en alto
  const ex = t < retro ? mueve(t, P3, @q(12.7), 100, 124) : mueve(t, retro, @q(16.6), 124, 110);
  R.actor(EZ, ex, 160, t, { dir: entre(t, @q(13.3), @q(15.2)) ? -1 : 1, anda: entre(t, P3, @q(12.7)) || entre(t, retro, @q(16.6)), sorpresa: t > @q(12.3), brazos: t > arriba });
  T.quebarDelante(R, t, o);
};

// ── 4 · las ruedas, de cerca ──
const ojos = @q(20.5), todas = @q(22.1);
const p4 = (t) => {
  const o = { encuadre: 'orilla', camara: 'cerca', vision: curva(t, [[P4, 0.75], [ojos, 0.9], [@q(24.3), 1]]) };
  T.quebar(R, t, o);
  const ex = t < ojos ? mueve(t, P4 + 0.2, @q(19.6), 152, 168) : mueve(t, ojos, ojos + 0.5, 168, 156);
  const dir = t > todas ? (Math.floor((t - todas) * 2.4) % 2 ? -1 : 1) : 1;
  R.actor(EZE, ex, 172, t, { dir, anda: entre(t, P4 + 0.2, @q(19.6)) || entre(t, ojos, ojos + 0.5), sostiene: entre(t, @q(18.2), ojos) ? [ex + 11, 151] : undefined });
  T.quebarDelante(R, t, o);
};

// ── 5 · 1974: el salón de Blumrich ──
const deja = @b(28.1), senalaB = @b(28.6);
const p5 = (t) => {
  const o = { encuadre: 'salon' };
  T.quebar(R, t, o);
  const tA = P5 + 0.1, tB = @b(26.8), tC = @b(27.4);
  let x, s;
  if (t < tB) { x = mueve(t, tA, tB, 300, 152); s = 166; } else { const u = tramo(t, tB, tC); x = Math.round(lerp(152, 98, u)); s = Math.round(lerp(166, 150, u)); }
  const b = R.actor(BL, x, s, t, { dir: -1, anda: entre(t, tA, tC), sostiene: t < deja ? true : undefined, dedo: t > senalaB, enfado: t > senalaB, habla: t > senalaB && Math.sin(t * 9) > 0 });
  if (t < deja) taza(b.mano[0] - 2, b.mano[1] + 2, t);
  if (t > senalaB + 0.3) R.bocadillo(x + 7, b.cabeza[1] - 4, { icono: '?' });
  T.quebarDelante(R, t, o);
  if (t >= deja) taza(118, 141, t);
};

// ── 6 · lee para rebatirlo ──
const refuta = @b(32.5), hoja = @b(32.9), escapa = @b(33.3);
const p6 = (t) => {
  const o = { encuadre: 'salon', camara: 'cerca', libro: false };
  T.quebar(R, t, o);
  // sentado en el sillón: el canto del cojín (y 131–142) se guarda y se vuelve a pintar delante de las piernas
  const B = R.buf, cojin = B.slice(131 * 320, 143 * 320);
  const niega = entre(t, refuta, hoja + 0.1), dir = niega ? (Math.floor(t * 7) % 2 ? 1 : -1) : -1;
  const salta = t > escapa ? Math.round(Math.max(0, Math.sin((t - escapa) * 8)) * 3 * Math.exp(-(t - escapa) * 1.5)) : 0;
  const b = R.actor(BL, 158, 136, t, { dir, sostiene: true, salto: salta, enfado: entre(t, @b(30.6), escapa), sorpresa: t > escapa, habla: entre(t, @b(31.0), refuta) && Math.sin(t * 8) > 0.3 });
  B.set(cojin, 131 * 320);
  T.c_libro(R, b.mano[0] + (dir > 0 ? 4 : -4), Math.min(140, b.mano[1] + 8), t, { vista: 'abierto', abierto: true, escala: 0.7, hoja: tramo(t, hoja, hoja + 0.5), sombra: false });
  if (t > escapa) R.bocadillo(165, b.cabeza[1] - 4, { icono: '!' });
  T.quebarDelante(R, t, o);
};

// ── 7 · la NASA: dibuja la nave; GAG 2, el juguete de rueda dentro de rueda ──
const rotores = @b(36.7), patas = @b(37.6), g0 = @b(34.9), g1 = @b(37.1);
const pl7 = (t) => curva(t, [[P7, 0.1], [rotores, 0.62], [patas, 0.86], [P8, 0.95]]);
const RUTA = [[86, 160], [52, 166], [80, 152], [44, 146], [70, 140], [58, 127]];
const p7 = (t) => {
  const o = { encuadre: 'nasa', plano: pl7(t) };
  const r = T.quebar(R, t, o);
  // el juguete: sale de las manos de Atom, va a todas partes sin girar y choca con el zócalo
  const u = cl((t - g0) / (g1 - g0)) * (RUTA.length - 1), i = Math.min(RUTA.length - 2, Math.floor(u)), f = u - i;
  const gx = t < g0 ? 92 : Math.round(lerp(RUTA[i][0], RUTA[i + 1][0], f)), gy = t < g0 ? 150 : Math.round(lerp(RUTA[i][1], RUTA[i + 1][1], f));
  if (t >= g0) T.c_gagAA(R, gx, gy, t, { tipo: 'ruedas', rueda: t < g1 ? 1 : 0, choque: tramo(t, g1, g1 + 0.6), dir: -1 });
  const at = T.AT.atom(R, 100, 158, t, { dir: -1, pose: t < g0 ? 'sostiene' : t < g1 ? 'senala' : 'brazos', cara: t > g1 ? 'sorpresa' : 'sonrisa' });
  if (t < g0 && at && at.mano) T.c_gagAA(R, Math.round(at.mano[0]) - 2, Math.round(at.mano[1]) + 6, t, { tipo: 'ruedas' });
  // Blumrich, en su puesto, con el lápiz en el trazo; se vuelve al oír el golpe
  const [px, py] = r.puesto, vuelve = entre(t, g1 + 0.1, g1 + 0.9);
  R.actor(BL, px, py, t, { dir: -1, sostiene: vuelve || !r.lapiz ? undefined : r.lapiz, sorpresa: vuelve, habla: false });
  T.quebarDelante(R, t, o);
};

// ── 8 · el inserto: acaba la nave y llega su libro ──
const vaB = @b(39.3), libroB = @b(39.85), abre = @n(41.0);
const libroNave = (x, y, w, h) => { // la tapa de su libro: tela granate, el canto de las hojas y la nave en oro
  R.rect(x + 3, y + 3, x + w + 3, y + h + 3, K('#2a2018'));
  R.rect(x, y, x + w, y + h, K('#1a0e0c')); R.rect(x + 1, y + 1, x + w - 1, y + h - 1, K('#7a2a2a'));
  for (let yy = y + 2; yy < y + h - 1; yy += 2) for (let xx = x + 2; xx < x + w - 1; xx += 3) ps(xx + (yy & 2 ? 1 : 0), yy, K('#6a2222'));
  R.rect(x + 1, y + 1, x + 3, y + h - 1, K('#5a1a1a')); R.rect(x + w - 1, y + 2, x + w, y + h, K('#e8e0c8'));
  R.rect(x + 6, y + 4, x + w - 3, y + 4, K('#d8b048')); R.rect(x + 6, y + h - 4, x + w - 3, y + h - 4, K('#d8b048'));
  const cx = x + 4 + w / 2, cy = y + h / 2; const G = K('#f0c858'), g = K('#a8802a');
  R.poligono([[cx - 8, cy], [cx + 8, cy], [cx + 3, cy + 5], [cx - 3, cy + 5]], g); R.poligono([[cx - 8, cy - 1], [cx + 8, cy - 1], [cx + 3, cy + 4], [cx - 3, cy + 4]], G);
  R.disco(cx, cy - 3, 3, G); ps(cx - 1, cy - 4, K('#fff4c0'));
  for (const s of [-1, 1]) { R.linea(cx + s * 4, cy, cx + s * 11, cy - 5, G); R.rect(cx + s * 11 - 3, cy - 6, cx + s * 11 + 3, cy - 6, G); R.linea(cx + s * 4, cy + 4, cx + s * 8, cy + 10, G); R.rect(cx + s * 8 - 1, cy + 10, cx + s * 8 + 1, cy + 10, G); }
};
const paginas = (x, y, w, h, lado) => {
  R.rect(x, y, x + w, y + h, K('#2a2018')); R.rect(x + 1, y + 1, x + w - 1, y + h - 1, K('#f2ead4'));
  if (lado < 0) for (let yy = y + 5; yy < y + h - 4; yy += 4) { let xx = x + 4; while (xx < x + w - 4) { const l = 2 + Math.floor(hh(xx, yy, 3) * 5); R.rect(xx, yy, Math.min(x + w - 4, xx + l), yy, K('#7a7468')); xx += l + 2; } }
  else { const cx = x + w / 2, cy = y + h / 2 - 2; R.anillo(cx, cy, 8, K('#3a3a48')); R.anillo(cx, cy, 4, K('#3a3a48')); for (let k = 0; k < 6; k++) { const a = k * 1.047; ps(cx + Math.cos(a) * 8, cy + Math.sin(a) * 8, K('#5a7ab8')); } R.rect(x + 4, y + h - 6, x + w - 4, y + h - 6, K('#9a9488')); R.rect(x + 4, y + h - 4, x + w - 10, y + h - 4, K('#9a9488')); }
  R.rect(x + w - 1, y + 1, x + w - 1, y + h - 1, K('#c8bc9c'));
};
const p8 = (t) => {
  const o = { encuadre: 'nasa', camara: 'cerca', plano: curva(t, [[P8, 0.95], [vaB, 1]]), lapiz: t < vaB };
  const r = T.quebar(R, t, o);
  T.quebarDelante(R, t, o);
  // el brazo canónico entra por la derecha, acaba el trazo y se va
  const sal = tramo(t, vaB, libroB);
  if (sal < 1 && r.mano) { const [mx, my] = r.mano, wx = lerp(mx + 6, 352, sal), wy = lerp(my + 6, 150, sal);
    T.brazo(R, lerp(wx + 44, 360, sal), 214, wx, wy, '#f4f4f0', -1, { codo: [lerp(wx + 26, 350, sal), lerp(wy + 34, 200, sal)] }); }
  // llega el libro publicado y se abre
  if (t > libroB) {
    const w = 34, h = 46, x = Math.round(lerp(330, 196, lisa(cl((t - libroB) / 0.45)))), y = 88;
    const ua = cl((t - abre) / 0.6);
    if (ua <= 0) libroNave(x, y, w, h);
    else { paginas(x, y, w, h, 1); if (ua < 0.5) { const wc = Math.round(w * (1 - 2 * ua)); if (wc > 1) libroNave(x, y, wc, h); }
      else { const wc = Math.round(w * (2 * ua - 1)); paginas(x - wc, y, wc, h, ua > 0.95 ? -1 : 0); }
      const pg = tramo(t, abre + 1.0, abre + 1.6); if (pg > 0 && pg < 1) { const xx = Math.round(x + w - pg * 2 * w); R.linea(xx, y + 1, xx, y + h - 1, K('#c8bc9c')); R.linea(xx + 1, y + 2, xx + 1, y + h - 2, K('#fffaf0')); } }
  }
};

// ── 9 · el trono asoma sobre el muro del patio ──
const tr9 = (t) => curva(t, [[@n(45.3), 0], [@n(46.4), 0.35], [@n(47.6), 0.6], [P10, 0.62]]);
const para9 = @n(45.5), dejaC = @n(45.8), senala9 = @n(46.9);
const p9 = (t) => {
  const o = { encuadre: 'aldea', camara: 'cerca', vision: 1, trono: tr9(t), tejido: lerp(0.5, 0.56, tramo(t, P9, para9)), viento: 0.7 };
  T.quebar(R, t, o);
  // la tejedora pasa la lanzadera; al ver el trono, se aparta del telar
  const tx = mueve(t, para9 + 0.4, para9 + 1.2, 184, 166);
  R.actor(DA, tx, 168, t, { dir: 1, anda: entre(t, para9 + 0.4, para9 + 1.2), sostiene: t < para9 ? [tx + 16 + Math.round(Math.sin(t * 4) * 3), 141] : undefined, sorpresa: t > para9, sonrisa: t < para9 });
  // el vecino entra con el cántaro, lo deja y señala arriba
  const vx = mueve(t, P9 + 0.2, @n(44.8), 326, 284);
  if (t >= dejaC) cantaro(272, 169);
  const v = R.actor(DE, vx, 168, t, { dir: -1, anda: entre(t, P9 + 0.2, @n(44.8)), sostiene: t < dejaC ? [vx - 6, 146] : undefined, dedo: t > senala9, sorpresa: t > senala9 - 0.3 });
  if (t < dejaC) cantaro(v.mano[0] - 1, v.mano[1] + 6, { sinSombra: true });
  T.quebarDelante(R, t, o);
};

// ── 10 · el arco iris y Ezequiel rostro en tierra ──
const cae10 = @n(52.1), toca = @n(52.6);
const p10 = (t) => {
  const o = { encuadre: 'rio', camara: 'cerca', vision: 1, trono: curva(t, [[P10, 0.62], [@n(49.4), 0.8], [@n(50.7), 1]]), viento: 0.8 };
  T.quebar(R, t, o);
  const x = mueve(t, P10 + 0.1, @n(50.2), 300, 246);
  const u = cl((t - cae10) / (toca - cae10)), ang = Math.PI / 2 * (u * u) - (u >= 1 ? Math.max(0, Math.sin((t - toca) * 14) * 0.06 * Math.exp(-(t - toca) * 5)) : 0);
  if (u <= 0) R.actor(EZ, x, 172, t, { dir: -1, anda: entre(t, P10 + 0.1, @n(50.2)), sorpresa: t > @n(50.4), brazos: t > @n(51.6) });
  else { // cae hacia delante, los brazos por delante, y queda postrado (respira)
    const lx = x - 3, resp = u >= 1 && Math.sin(t * 2.2) > 0.6 ? 0.03 : 0;
    if (u > 0.6) for (let k = 0; k < 4; k++) sombraBajo(lx - 6 - k * 6, 173, 4, 0.3 * u);
    girado(ang > 0.6 ? EZE : EZ, lx, 172, ang + resp, t, { dir: -1, brazos: true, sorpresa: true });
  }
  T.quebarDelante(R, t, o);
};

// ── 11 · el rollo: así escribían los profetas ──
const desenrolla = @n(55.1), img = @n(56.95), alas = @n(58.0), tronoI = @n(59.4), dios = @n(60.1);
const RX0 = 40, RX1 = 286, RY0 = 30, RY1 = 150;
const RUEDA = [arco(150, 132, 12, 12, -Math.PI / 2, Math.PI * 1.5, 30), arco(150, 132, 5, 12, -Math.PI / 2, Math.PI * 1.5, 20), [[138, 132], [162, 132]]];
const SER = [[[196, 118], [196, 144]], arco(196, 115, 3, 3, 0, Math.PI * 2, 10), [[196, 124], [184, 114], [180, 120], [194, 128]], [[196, 124], [208, 114], [212, 120], [198, 128]], [[194, 130], [186, 142], [194, 146]], [[198, 130], [206, 142], [198, 146]]];
const TRONO = [[[236, 146], [236, 126], [240, 122], [252, 122], [256, 126], [256, 146]], [[232, 136], [260, 136]], [[234, 136], [234, 148]], [[258, 136], [258, 148]], arco(246, 124, 17, 17, Math.PI, Math.PI * 2, 24)];
const mesaFondo = () => {
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const tabla = Math.floor((y + 5) / 26), yy = (y + 5) % 26, veta = Math.sin(x * 0.05 + tabla * 2.3 + Math.sin(x * 0.017 + tabla) * 3 + yy * 0.45);
    let c = yy === 0 ? K('#1e1008') : yy === 1 ? K('#6a4628') : veta > 0.84 ? K('#3a2414') : veta < -0.86 ? K('#6e4a2a') : hh(x >> 1, y, 72) < 0.08 ? K('#4a2e1a') : K('#57381f');
    if (hh(x >> 3, tabla, 9) < 0.025 && Math.abs((x & 7) - 4) + Math.abs(yy - 12) < 3) c = K('#2a180c');
    const d = Math.hypot(x - 30, (y - 170) * 1.3), v = cl((d - 70) / 300);
    R.pset(x, y, mez(c, K('#0e0806'), v * 0.85 + ((x > 270 && y < 50) ? 0.1 : 0)));
  }
  // la sombra del rollo sobre la mesa
  for (let y = RY0 + 3; y <= RY1 + 4; y++) for (let x = RX0 + 2; x <= RX1 + 6; x++) R.pset(x, y, mez(R.pget(x, y), K('#0a0604'), 0.5));
};
const rolloFondo = () => {
  mesaFondo();
  for (let y = RY0; y <= RY1; y++) for (let x = RX0; x <= RX1; x++) {
    const borde = (y - RY0 < 2 + hh(x >> 2, 1, 4) * 2) || (RY1 - y < 2 + hh(x >> 2, 2, 4) * 2);
    let c = borde ? K('#b8955a') : hh(x, y, 5) < 0.06 ? K('#d8bf88') : hh(x >> 2, y >> 1, 6) < 0.15 ? K('#e2cc96') : K('#ead7a6');
    for (const [mx, my, r] of [[96, 58, 9], [238, 46, 6], [70, 136, 7], [268, 140, 5]]) if (Math.hypot(x - mx, (y - my) * 1.4) < r) c = mez(c, K('#b08a50'), 0.35 + (Math.hypot(x - mx, (y - my) * 1.4) > r - 1.5 ? 0.25 : 0));
    const d = Math.hypot(x - 30, (y - 170) * 1.3), v = cl((d - 90) / 320);
    R.pset(x, y, mez(c, K('#2a1a0e'), v * 0.75));
  }
  // lo ya escrito: renglones (sin letras) en tres columnas
  for (const [c0, c1] of [[54, 96], [104, 132], [212, 274]]) for (let y = RY0 + 9; y <= (c0 > 200 ? 92 : RY1 - 10); y += 6) {
    let x = c0; while (x < c1) { const l = 1 + Math.floor(hh(x, y, 11) * 5); R.rect(x, y, Math.min(c1, x + l), y + 1, hh(x, y, 12) < 0.2 ? K('#3a2a1c') : K('#4e3a28')); x += l + 2; } }
  // el rodillo de la izquierda, con el rollo enrollado
  for (let y = RY0 - 6; y <= RY1 + 6; y++) for (let x = RX0 - 12; x <= RX0; x++) { const k = (x - RX0 + 12) / 12; R.pset(x, y, y < RY0 - 1 || y > RY1 + 1 ? (Math.abs(x - RX0 + 6) < 2 ? K('#5a3418') : 0) || R.pget(x, y) : mez(K('#f0e0b8'), K('#8a6a3a'), Math.abs(k - 0.4) * 1.6)); }
  for (const y of [RY0 - 9, RY1 + 4]) { R.rect(RX0 - 9, y, RX0 - 3, y + 5, K('#2a1408')); R.rect(RX0 - 8, y + 1, RX0 - 4, y + 4, K('#8a5428')); ps(RX0 - 7, y + 1, K('#c88a48')); }
};
const candil = (x, y, t) => { // el candil de barro con su llama
  const fl = Math.sin(t * 13) * 0.5 + Math.sin(t * 7.3) * 0.5;
  R.halo(x + 9, y - 7, 34 + fl * 3, [K('#3a2410'), K('#5a3a18'), K('#7a5224')], 1.1);
  R.poligono([[x - 8, y], [x + 8, y], [x + 12, y - 4], [x + 4, y - 6], [x - 8, y - 4]], K('#1e1008'));
  R.poligono([[x - 7, y - 1], [x + 7, y - 1], [x + 11, y - 4], [x + 4, y - 5], [x - 7, y - 4]], K('#a8603a'));
  R.rect(x - 6, y - 4, x + 2, y - 4, K('#d0885a')); R.disco(x - 2, y - 3, 2, K('#3a2010'));
  const fx = x + 10 + Math.round(fl), fh = 6 + Math.round(Math.abs(fl) * 2);
  R.poligono([[x + 8, y - 5], [x + 12, y - 5], [fx, y - 5 - fh]], K('#e87a20')); R.poligono([[x + 9, y - 5], [x + 11, y - 5], [fx, y - 3 - fh]], K('#ffd060')); ps(x + 10, y - 6, K('#fff8d0'));
  for (let k = 0; k < 3; k++) { const f = (t * 0.5 + k / 3) % 1; ps(fx + Math.sin(t * 2 + k * 2) * 2 * f, y - 8 - fh - f * 16, mez(K('#6a5a4a'), K('#2a1a10'), f)); }
};
const tintero = (x, y) => { R.disco(x, y, 6, K('#1e1008')); R.disco(x, y, 5, K('#7a4a2a')); R.disco(x, y, 3, K('#0a0a12')); ps(x - 1, y - 1, K('#4a4a6a')); ps(x - 4, y - 3, K('#a87050')); };
const p11 = (t) => {
  // el rollo se desenrolla hacia la derecha: lo de la izquierda del rodillo, del búfer del rollo; lo demás, la mesa
  fijo('rollo', rolloFondo); const BR = fijos.rollo;
  fijo('mesa', mesaFondo);
  const rx = Math.round(lerp(206, RX1 + 2, tramo(t, desenrolla, desenrolla + 0.9)));
  const B = R.buf; for (let y = RY0 - 12; y <= RY1 + 8; y++) for (let x = RX0 - 13; x <= Math.min(319, rx); x++) B[y * 320 + x] = BR[y * 320 + x];
  // el rodillo de la derecha
  for (let y = RY0 - 3; y <= RY1 + 3; y++) for (let x = rx; x <= rx + 11; x++) { const k = (x - rx) / 11; R.pset(x, y, mez(K('#f0e0b8'), K('#7a5a2a'), Math.abs(k - 0.35) * 1.5)); }
  for (const y of [RY0 - 9, RY1 + 3]) { R.rect(rx + 3, y, rx + 9, y + 5, K('#2a1408')); R.rect(rx + 4, y + 1, rx + 8, y + 4, K('#8a5428')); ps(rx + 5, y + 1, K('#c88a48')); }
  for (let y = RY0; y <= RY1; y++) R.pset(rx + 12, y, mez(R.pget(rx + 12, y), K('#0a0604'), 0.6));
  // lo que hay en la mesa: el candil, el tintero, los cálamos y el cuenco de dátiles
  candil(22, 168, t); tintero(78, 166);
  R.linea(92, 170, 120, 164, K('#c8a868')); R.linea(92, 171, 120, 165, K('#8a6a3a'));
  R.disco(250, 168, 10, K('#1e1008')); R.disco(250, 167, 9, K('#9a5a34')); for (let k = 0; k < 7; k++) { const a = k * 0.9; R.disco(250 + Math.cos(a) * 4, 165 + Math.sin(a) * 2, 2, K('#5a2210')); ps(249 + Math.cos(a) * 4, 164 + Math.sin(a) * 2, K('#9a4a28')); }
  // una polilla que ronda la llama
  ps(34 + Math.cos(t * 3.1) * 12, 150 + Math.sin(t * 4.3) * 7, Math.sin(t * 30) > 0 ? K('#e8d8b0') : K('#a89878'));
  // la tinta: renglones que ya estaban y los dibujos que hace ahora la mano
  const TINTA = K('#1c1410');
  const u1 = tramo(t, img, img + 0.95), u2 = tramo(t, alas, alas + 1.0), u3 = tramo(t, tronoI, tronoI + 0.9);
  let punta = null;
  if (u1 > 0) punta = trazar(RUEDA, u1, TINTA);
  if (u1 >= 1) for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + 0.2; const x = 150 + Math.cos(a) * 12, y = 132 + Math.sin(a) * 12; ps(x, y, (t * 2 + k) % 3 < 0.3 ? K('#e8c848') : K('#f4ecd8')); ps(x + 1, y, TINTA); }
  if (u2 > 0) punta = trazar(SER, u2, TINTA);
  // el trono se tiñe de zafiro y se abre el arco iris en «God»
  const az = tramo(t, dios, dios + 0.6);
  if (az > 0) { R.poligono([[237, 135], [237, 126], [241, 123], [251, 123], [255, 126], [255, 135]], mez(K('#ead7a6'), K('#2a5ac8'), az)); R.rect(233, 136, 259, 137, mez(K('#ead7a6'), K('#1e3a8a'), az));
    const cols = ['#c83a2a', '#e8a830', '#e8d848', '#3a9a4a', '#3a6ac8'];
    cols.forEach((c, i) => trazar([arco(246, 124, 21 + i, 21 + i, Math.PI, Math.PI * 2, 30)], az, mez(K('#ead7a6'), K(c), az)));
    R.halo(246, 128, 14 * az, [K('#9ab8f0'), K('#c8dcff')], 0.6); }
  if (u3 > 0) punta = trazar(TRONO, u3, TINTA);
  if (u3 > 0 && az > 0.3) R.disco(246, 118, 2, mez(K('#ead7a6'), K('#fff8d8'), az));
  // la mano con el cálamo: dibuja, y entre dibujo y dibujo se levanta
  const quieto = !punta || (u1 >= 1 && u2 <= 0) || (u2 >= 1 && u3 <= 0) || u3 >= 1;
  let [tx, ty] = punta ?? [150, 132];
  if (t < img) { const e = tramo(t, desenrolla + 0.9, img); tx = lerp(300, 138, e); ty = lerp(176, 132, e); }
  if (quieto && punta) { const nx = u2 <= 0 ? 184 : 236, ny = u2 <= 0 ? 114 : 146, e = u1 >= 1 && u2 <= 0 ? tramo(t, img + 0.95, alas) : u2 >= 1 && u3 <= 0 ? tramo(t, alas + 1.0, tronoI) : 0; tx = lerp(punta[0], nx, e); ty = lerp(punta[1], ny, e) - Math.sin(e * Math.PI) * 4; }
  if (u3 >= 1) { const e = tramo(t, tronoI + 0.9, dios + 0.6); tx = lerp(tx, 300, e); ty = lerp(ty, 176, e); }
  const lev = quieto ? 2 : 0;
  R.linea(tx, ty - lev, tx + 10, ty - 10 - lev, K('#3a2410')); R.linea(tx + 1, ty - lev, tx + 11, ty - 10 - lev, K('#c8a868')); ps(tx, ty - lev, TINTA);
  T.brazo(R, tx + 46, 214, tx + 12, ty - 6 - lev, '#7a5a3a', -1, { codo: [tx + 34, ty + 30] });
};

// ── 12 · siglos después: la tradición que salió de una visión ──
const enciende = @n(61.6), llega = @n(63.2), copia = @n(63.6), crece = @n(64.0);
const NICHOS = [[78, 44], [94, 44], [78, 64], [94, 64], [78, 84], [94, 84], [204, 44], [220, 44], [236, 44], [204, 64], [220, 64], [236, 64], [204, 84], [220, 84], [236, 84]];
const salaFondo = () => {
  // la pared de sillares, con su llaga, a la luz de las lámparas; la esquina de Atom, en sombra
  for (let y = 0; y < 120; y++) for (let x = 0; x < 320; x++) {
    const fila = Math.floor(y / 11), yy = y % 11, xx = (x + (fila % 2) * 9) % 18, id = hh(Math.floor((x + (fila % 2) * 9) / 18), fila, 3);
    let c = yy === 10 || xx === 17 ? K('#2e241c') : yy === 0 || xx === 0 ? K('#7a6852') : id < 0.33 ? K('#5e4e3e') : id < 0.66 ? K('#665442') : K('#584838');
    if (hh(x, y, 4) < 0.05 && c !== K('#2e241c')) c = K('#4a3c2e');
    const d = Math.hypot(x - 160, (y - 70) * 1.2), v = cl((d - 60) / 190) + (x > 270 && y < 50 ? 0.25 : 0);
    R.pset(x, y, mez(c, K('#120c08'), Math.min(0.9, v * 0.8)));
  }
  // el suelo de losas
  for (let y = 120; y < 180; y++) for (let x = 0; x < 320; x++) {
    const fila = Math.floor((y - 120) / 12), yy = (y - 120) % 12, w = 30 + fila * 4, xx = (x + fila * 13) % w;
    let c = yy === 11 || xx === 0 ? K('#24180e') : hh(Math.floor((x + fila * 13) / w), fila, 8) < 0.5 ? K('#6a5a44') : K('#5e503c');
    if (yy === 0) c = K('#806c50'); if (hh(x, y, 9) < 0.04) c = K('#4a3e2e');
    R.pset(x, y, mez(c, K('#120c08'), cl((Math.abs(x - 160) - 80) / 200) * 0.7));
  }
  R.rect(0, 118, 319, 120, K('#2e241c'));
  // la ventana de arco, con la noche (se pinta cada fotograma por dentro)
  R.rect(22, 30, 64, 96, K('#2e241c')); R.disco(43, 40, 21, K('#2e241c'));
  R.rect(20, 96, 66, 100, K('#7a6852')); R.rect(20, 100, 66, 101, K('#2e241c'));
  // las hornacinas de los rollos
  for (const [x, y] of NICHOS) { R.rect(x - 7, y - 8, x + 7, y + 8, K('#1e1610')); R.rect(x - 6, y - 7, x + 6, y + 7, K('#2c2018')); R.rect(x - 7, y + 8, x + 7, y + 9, K('#7a6852'));
    for (const [dx, dy] of [[-3, 3], [3, 3], [0, -2]]) { R.disco(x + dx, y + dy, 3, K('#1a120c')); R.disco(x + dx, y + dy, 2, hh(x, dy, 2) < 0.5 ? K('#d8c088') : K('#c8a870')); ps(x + dx, y + dy, K('#6a5032')); } }
  // el rollo colgado (la visión), con sus varas
  R.rect(118, 26, 180, 28, K('#3a2410')); R.rect(116, 25, 118, 29, K('#8a5428')); R.rect(180, 25, 182, 29, K('#8a5428'));
  R.linea(122, 26, 149, 12, K('#5a4a32')); R.linea(176, 26, 149, 12, K('#5a4a32')); R.disco(149, 12, 1, K('#8a7a5a'));
  for (let y = 29; y <= 100; y++) for (let x = 121; x <= 177; x++) R.pset(x, y, hh(x, y, 5) < 0.07 ? K('#c8b080') : x < 123 || x > 175 ? K('#b8955a') : K('#dcc694'));
  R.rect(118, 100, 180, 103, K('#3a2410')); R.rect(119, 101, 179, 101, K('#8a5428'));
  // la mesa larga: el tablero visto desde arriba, el frente y las patas
  R.rect(140, 120, 182, 122, K('#2a1c10'));
};
const mesaSala = (t, cop) => {
  R.rect(66, 134, 238, 148, K('#24140a'));
  for (let y = 135; y <= 147; y++) for (let x = 67; x <= 237; x++) R.pset(x, y, Math.sin(x * 0.09 + y * 0.8 + Math.sin(x * 0.02) * 2) > 0.8 ? K('#4a2c16') : (y - 135) % 5 === 0 ? K('#3e2410') : K('#5e3a1e'));
  R.rect(68, 148, 236, 160, K('#3a2210')); R.rect(68, 148, 236, 149, K('#7a4a26')); for (let x = 74; x < 236; x += 16) R.rect(x, 151, x + 12, 157, K('#4a2c16'));
  for (const x of [72, 228]) { R.rect(x, 160, x + 5, 170, K('#2a1808')); R.rect(x + 1, 160, x + 2, 169, K('#5a3418')); sombraBajo(x + 3, 171, 6, 0.4); }
  // en la mesa: dos rollos abiertos, un tintero, una vela a cada lado
  for (const [x0, x1] of [[92, 124], [176, 210]]) { R.rect(x0, 137, x1, 144, K('#2a1a0e')); R.rect(x0 + 1, 138, x1 - 1, 143, K('#e2cc96')); for (let x = x0 + 3; x < x1 - 3; x += 3) ps(x, 140 + (x & 1), K('#6a5038')); R.rect(x0 - 2, 136, x0, 145, K('#8a5428')); R.rect(x1, 136, x1 + 2, 145, K('#8a5428')); }
  R.disco(150, 141, 3, K('#1e1008')); R.disco(150, 141, 2, K('#0a0a12'));
  for (const x of [80, 224]) { const fl = Math.sin(t * 11 + x) > 0 ? 1 : 0; R.halo(x, 124, 16, [K('#5a3a18'), K('#7a5224'), K('#a07030')], 1.0);
    R.rect(x - 1, 128, x + 1, 138, K('#e8dcc0')); R.rect(x - 2, 138, x + 2, 139, K('#8a6a3a')); ps(x, 126 - fl, K('#ffd060')); ps(x, 125 - fl, K('#fff4c0')); ps(x, 127, K('#e87a20')); }
};
const p12 = (t) => {
  fijo('sala', salaFondo);
  // por la ventana: la noche con la luna, estrellas que titilan y una nube que pasa
  R.recorte([23, 20, 63, 95]);
  for (let y = 18; y <= 96; y++) for (let x = 22; x <= 64; x++) if (Math.hypot(x - 43, y - 40) <= 20 || y >= 40) ps(x, y, mez(K('#141c3a'), K('#2a3a6a'), (y - 18) / 90));
  for (let k = 0; k < 12; k++) { const x = 25 + hh(k, 1, 6) * 37, y = 24 + hh(k, 2, 6) * 66; if (Math.sin(t * 3 + k * 1.7) > -0.3) ps(x, y, K('#e8e8f8')); }
  R.disco(52, 38, 5, K('#f4ecc8')); R.disco(50, 37, 4, K('#141c3a'));
  const nx = 10 + ((t * 4) % 70); R.disco(nx, 74, 4, K('#3a4a6a')); R.disco(nx + 6, 72, 5, K('#3a4a6a')); R.disco(nx + 12, 75, 3, K('#3a4a6a'));
  R.recorte(null);
  R.linea(43, 20, 43, 95, K('#2e241c')); R.linea(23, 62, 63, 62, K('#2e241c'));
  // el rollo colgado: la rueda dentro de la rueda y el trono, que se encienden
  const lz = tramo(t, enciende, enciende + 0.8), TIN = K('#2a1c10');
  R.anillo(134, 62, 10, TIN); R.anillo(134, 62, 4, TIN); for (let y = 52; y <= 72; y++) { const dx = Math.round(4 * Math.sqrt(Math.max(0, 1 - ((y - 62) / 10) ** 2))); ps(134 - dx, y, TIN); ps(134 + dx, y, TIN); }
  for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; ps(134 + Math.cos(a) * 10, 62 + Math.sin(a) * 10, (t * 2 + k) % 3 < 0.4 ? K('#e8c848') : K('#f4ecd8')); }
  R.poligono([[153, 84], [153, 68], [156, 65], [164, 65], [167, 68], [167, 84]], mez(K('#4a6aa8'), K('#3a7ae8'), lz)); R.rect(150, 77, 170, 79, K('#1e3a8a'));
  ['#c83a2a', '#e8a830', '#e8d848', '#3a9a4a'].forEach((c, i) => { for (let a = Math.PI * 1.05; a < Math.PI * 1.95; a += 0.06) ps(160 + Math.cos(a) * (12 + i), 70 + Math.sin(a) * (12 + i), mez(K('#a8946a'), K(c), 0.4 + 0.6 * lz)); });
  if (lz > 0) { R.halo(150, 64, 26 * lz, [K('#8a7a5a'), K('#c8b888'), K('#f0e4b8')], 0.5); R.disco(160, 62, 2, K('#fff8d8')); }
  // la lámpara colgada que se mece
  const sw = Math.sin(t * 1.6) * 0.12, lx = 196 + Math.sin(sw) * 40, ly = 4 + Math.cos(sw) * 40;
  R.linea(196, 0, lx, ly, K('#2a2018')); R.halo(lx, ly + 4, 30, [K('#4a3418'), K('#6a4a20'), K('#8a6428')], 0.9);
  R.poligono([[lx - 6, ly], [lx + 6, ly], [lx + 3, ly + 5], [lx - 3, ly + 5]], K('#a8603a')); R.rect(lx - 6, ly, lx + 6, ly, K('#d0885a'));
  const fl = Math.sin(t * 12) > 0 ? 1 : 0; ps(lx + 5, ly - 2 - fl, K('#ffd060')); ps(lx + 5, ly - 3 - fl, K('#fff4c0'));
  // la tradición que crece: los rollos de las hornacinas se encienden uno a uno
  NICHOS.forEach(([x, y], i) => { const k = tramo(t, crece + i * 0.15, crece + i * 0.15 + 0.4); if (k <= 0) return;
    R.halo(x, y + 1, 8 * k, [K('#5a4428'), K('#8a6a38'), K('#c8a050')], 0.8);
    for (const [dx, dy] of [[-3, 3], [3, 3], [0, -2]]) { R.disco(x + dx, y + dy, 2, mez(K('#c8a870'), K('#fff0b0'), k)); ps(x + dx, y + dy, K('#a07a40')); } });
  // los discípulos tras la mesa, el maestro que señala y el que llega con su copia
  R.actor(DE, 112, 138, t, { dir: 1, sorpresa: t > enciende + 0.2, habla: t < enciende && Math.sin(t * 7) > 0 });
  R.actor(ES2, 160, 138, t, { dir: 1, sonrisa: t > enciende + 0.4, sorpresa: entre(t, enciende, enciende + 0.4) });
  R.actor(ES1, 256, 168, t, { dir: -1, dedo: t > enciende - 0.2, habla: Math.sin(t * 6) > 0.1 && t < crece + 1 });
  const jx = mueve(t, P12 + 0.2, llega, -18, 40);
  const j = R.actor(DE, jx, 170, t, { dir: 1, anda: entre(t, P12 + 0.2, llega), sostiene: t > copia ? [jx + 10, 142] : true, sonrisa: t > copia });
  const ck = tramo(t, copia, copia + 0.5), [hx, hy] = j.mano;
  R.rect(hx - 1, hy - 4, hx + 1 + Math.round(ck * 8), hy + 3, K('#3a2410')); R.rect(hx, hy - 3, hx + Math.round(ck * 8), hy + 2, K('#e2cc96'));
  if (ck > 0.5) { R.anillo(hx + 5, hy - 1, 2, K('#2a1c10')); R.halo(hx + 4, hy - 1, 7 * ck, [K('#8a7a5a'), K('#e8d8a8')], 0.6); }
  mesaSala(t);
};

const efectos = [[1.7, 'pasos'], [cae, 'chof'], [@q(12.3), 'trueno'], [@q(15.4), 'rafaga'], [ojos, 'brillo'], [todas + 0.1, 'zumbido'],
  [deja, 'toc'], [hoja, 'papel'], [@b(34.3), 'lapiz'], [g0, 'carro'], [g1, 'boing'], [libroB, 'papel'],
  [dejaC, 'toc'], [@n(47.3), 'brillo'], [@n(50.5), 'campana'], [toca, 'golpecito'],
  [desenrolla, 'papel'], [img + 0.1, 'lapiz'], [dios + 0.2, 'brillo'], [enciende + 0.1, 'brillo'], [crece + 0.5, 'campana']];
const año = (t) => t < P5 ? -593 : t < P9 ? 1974 : t < P12 ? -593 : Math.round(lerp(-593, 200, tramo(t, P12 + 0.3, crece + 0.6)));
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11], [P12, p12]], { cartela: '593', efectos, año });
'''))
