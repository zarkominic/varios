E = {}
E['cs-flores'] = ('Los barcos de flores', '''// CS-FLORES (frases 5–7), 1801, cartela «1801». Once planos (cortes en la palabra que abre cada uno):
// 1. «It all begins in Canton…» canton 'puerto' general, de día: una madre llega por el muelle con su niña en brazos y en
//    «born» la levanta; el hombre del noray deja el cabo y la saluda; un mozo con un saco cruza por delante. Año 1775.
// 2. «as a young woman…» canton 'rio' cerca, el salón: ella, joven, entra y sirve té a dos mercaderes; el músico toca la
//    pipa. GAG 1: Atom se abanica delante del biombo y en «pleasure» (y otra vez en «port») el abanico se le cierra en la cara.
// 3. «where merchants came to drink…» canton 'puerto' cerca, de noche: en «drink» los dos mercaderes beben en el puesto de
//    té; en «gamble» el del fondo tira los dados en la mesa de la balanza (que oscila); en «music» el músico toca y salen notas.
// 4. «There, the story goes…» canton 'rio' general: Zheng Yi sube por la pasarela al barco de flores; ella, con la bandeja,
//    se vuelve en «met»; en «married» se encienden juntos dos farolillos rojos sobre ellos. Año 1801.
// 5. «Zheng Yi came from a family of pirates…» junco 'camara' general: un pariente brinda, el otro saca del baúl el
//    banderín rojo de la familia en «pirates»; en «far from home» él cruza la cámara y en «Vietnam» señala el sur del mapa.
// 6. «where the Tây Sơn rebels…» vietnam cerca: Zheng Yi y dos piratas llegan ante el oficial Tây Sơn; en «short of
//    sailors» el oficial se encoge de hombros ante el armero; en «hired» lo contrata; en «ships» señala el gran junco.
// 7. «ranks and a place to sell their loot…» vietnam general: en «ranks» el oficial le da el banderín de mando; en «loot»
//    el mercader pone la plata en la balanza; en «fell» bajan las banderas amarillas y la flota pirata zarpa. Año 1802.
// 8. «and thousands of hardened sailors…» costa 'aldea' general, gris: tres marineros con hatillo llegan al muelle,
//    sueltan el hatillo, miran a todos lados; el tercero encuentra la oficina vacía: «?» en «nowhere»; detrás atracan juncos.
// 9. «Now picture that coast…» costa 'islas' general: el pescador del mirador señala y Atom luciérnaga vuela a cada cosa
//    que dice: las islas, las calas, la aldea; el barco imperial apenas avanza.
// 10. «and an imperial navy too slow…» carta cerca: la ficha imperial avanza a paso de tortuga; Atom tapa una cala con el
//    dedo y aparece otra al lado (y otra); en «perfect place» la ficha roja asoma por detrás de Lantau.
// 11. «and for his wife it was a school…» junco 'camara' cerca: tras la mesa, ella desenrolla la carta en «school» y señala
//    una cala con el pincel; él deja las monedas, se vuelve en «partner» y en «listened» asiente.''', r'''
const P2 = en('canton', 0.271), P3 = en('canton', 0.549), P4 = en('canton', 0.7493), P5 = en('vietnam', -0.002), P6 = en('vietnam', 0.2731), P7 = en('vietnam', 0.5267), P8 = en('vietnam', 0.8011), P9 = en('costa', -0.0024), P10 = en('costa', 0.3116), P11 = en('costa', 0.6653);
const K = (c) => hex(c), NEG = K('#1a1018');
const ss = (t, a, b) => tramo(t, a, b);
// ── piezas pequeñas de la escena ──
const bebe = (x, y, t) => {   // la niña envuelta en su mantilla rosa, en la mano
  const X = Math.round(x), Y = Math.round(y);
  R.rect(X - 6, Y - 5, X + 5, Y + 3, NEG); R.rect(X - 5, Y - 4, X + 4, Y + 2, K('#f08aa8')); R.rect(X - 5, Y + 1, X + 4, Y + 2, K('#c8587a')); R.rect(X - 4, Y - 4, X - 2, Y, K('#f8b8c8'));
  R.rect(X + 1, Y - 4, X + 4, Y - 1, NEG); R.rect(X + 2, Y - 3, X + 3, Y - 2, K('#f6d0a8')); R.pset(X + 3, Y - 3, NEG); R.pset(X + 2, Y - 1, K('#e07a7a'));
  if (Math.sin(t * 5) > 0.6) { R.pset(X + 5, Y - 6, K('#fff0b0')); R.pset(X + 6, Y - 7, K('#fff0b0')); }
};
const taza = (x, y) => { const X = Math.round(x), Y = Math.round(y); R.rect(X - 2, Y - 2, X + 2, Y + 1, NEG); R.rect(X - 1, Y - 1, X + 1, Y, K('#f4f4ee')); R.pset(X, Y, K('#3a62b0')); };
const tetera = (x, y, inc = 0) => {
  const X = Math.round(x), Y = Math.round(y);
  R.disco(X, Y, 4, NEG); R.disco(X, Y, 3, K('#8a4a2a')); R.pset(X - 1, Y - 2, K('#c87a4a')); R.pset(X - 2, Y - 1, K('#c87a4a')); R.rect(X - 1, Y - 5, X + 1, Y - 4, NEG);
  for (let i = 4; i <= 6; i++) R.pset(X - i, Y + (inc > 0.5 ? i - 4 : 4 - i), NEG);
  R.pset(X + 4, Y - 1, NEG); R.pset(X + 5, Y, NEG); R.pset(X + 4, Y + 1, NEG);
  return [X - 7, Y + (inc > 0.5 ? 3 : -2)];
};
const notas = (x, y, t, k = 0) => {   // notas de música (símbolos) que suben y se van
  for (let i = 0; i < 3; i++) { const f = ((t * 0.7 + i / 3 + k) % 1), X = Math.round(x + i * 5 + Math.sin(f * 6 + i) * 3), Y = Math.round(y - f * 22); if (f > 0.85) continue;
    const c = [K('#ffe8a0'), K('#ffd0e0'), K('#c8f0ff')][i]; R.rect(X, Y, X + 1, Y + 1, c); R.linea(X + 1, Y, X + 1, Y - 5, c); R.pset(X + 2, Y - 5, c); R.pset(X + 3, Y - 4, c); }
};
const hatillo = (x, y, col) => { const X = Math.round(x), Y = Math.round(y); R.disco(X, Y, 4, NEG); R.disco(X, Y, 3, col); R.pset(X - 1, Y - 2, K('#e8e0d0')); R.rect(X - 1, Y - 5, X + 1, Y - 4, NEG); R.pset(X, Y - 4, col); };
const banderin = (x, y, t, col, alto = 16) => {   // asta con un banderín que ondea; (x, y) = la mano
  const X = Math.round(x), Y = Math.round(y); R.linea(X, Y + 3, X, Y - alto, K('#5a3a1e')); R.pset(X, Y - alto - 1, K('#e0b040'));
  for (let i = 0; i < 9; i++) { const o = Math.round(Math.sin(t * 8 - i * 0.7) * (i / 9) * 1.6), h = Math.round(5 * (1 - i / 10)); R.linea(X + 1 + i, Y - alto + o, X + 1 + i, Y - alto + o + h, i === 0 || i === 8 ? NEG : col); }
};
const lingote = (x, y) => { const X = Math.round(x), Y = Math.round(y); R.rect(X - 3, Y - 3, X + 3, Y, NEG); R.rect(X - 2, Y - 2, X + 2, Y - 1, K('#d8dce8')); R.pset(X - 1, Y - 2, K('#ffffff')); };
const farolillo = (x, y, t, luz) => {   // un farolillo de papel rojo grande colgado (luz 0–1)
  const X = Math.round(x + Math.sin(t * 1.3 + x) * 0.6), Y = y;
  R.linea(X, Y - 10, X, Y - 3, K('#2a1a14'));
  if (luz > 0) for (let j = -14; j <= 14; j++) for (let i = -14; i <= 14; i++) { const g = (1 - Math.hypot(i, j * 1.1) / 14) * luz; if (g > 0 && ((i + j) & 1 || g > 0.5)) R.pset(X + i, Y + 6 + j, g > 0.45 ? K('#ffd070') : K('#c86a3a')); }
  const on = luz > 0.3, c1 = on ? K('#f05a3a') : K('#6a2226'), c2 = on ? K('#ffb060') : K('#8a3a30'), c3 = on ? K('#fff0b0') : K('#a04a3a');
  R.rect(X - 3, Y - 3, X + 3, Y - 1, NEG); R.pset(X - 2, Y - 2, K('#e0b040')); R.pset(X + 2, Y - 2, K('#e0b040'));
  R.disco(X, Y + 6, 7, NEG); R.disco(X, Y + 6, 6, c1); R.rect(X - 3, Y + 1, X + 3, Y + 11, c2); R.rect(X - 1, Y + 2, X + 1, Y + 10, c3);
  for (const yy of [Y + 3, Y + 9]) for (let i = -5; i <= 5; i++) R.pset(X + i, yy, NEG);
  R.rect(X - 3, Y + 12, X + 3, Y + 14, NEG); R.pset(X - 1, Y + 13, K('#e0b040')); R.pset(X + 1, Y + 13, K('#e0b040'));
  for (let j = 15; j <= 19; j++) R.pset(X + (j & 1), Y + j, K('#e0b040'));
};
const año = (t) => t < P2 ? 1775 : t < P4 ? 1795 : t < P5 ? 1801 : t < P7 ? 1797 : t < en('vietnam', 0.6893) ? 1798 : t < P9 ? 1802 : 1803;

// 1 · Cantón, el puerto de día: la madre con su niña en brazos
const p1 = (t) => {
  T.canton(R, t, { encuadre: 'puerto', camara: 'general', hora: 'dia' });
  const nace = en('canton', 0.1661), u = ss(t, 1.4, en('canton', 0.1)), mx = Math.round(lerp(-16, 86, u));
  // el hombre del noray recoge el cabo y, cuando llega ella, se vuelve
  const llega = u >= 1, hx = 132;
  const h = R.actor(EL.campesinoCS, hx, 154, t, { dir: llega ? -1 : 1, sostiene: llega ? undefined : [hx + 16, 144 + Math.round(Math.sin(t * 4) * 2)], sorpresa: t > nace && t < nace + 0.7, sonrisa: t > nace + 0.7, dedo: t > en('canton', 0.2) && t < P2 - 0.6, habla: llega && t < nace && Math.sin(t * 9) > 0 });
  if (!llega) { const [cx, cy] = h.mano; R.disco(cx + 3, cy + 2, 4, NEG); R.disco(cx + 3, cy + 2, 3, K('#c8a868')); R.disco(cx + 3, cy + 2, 1, K('#8a6a3a')); }
  else { R.disco(hx + 20, 152, 4, NEG); R.disco(hx + 20, 152, 3, K('#c8a868')); R.disco(hx + 20, 152, 1, K('#8a6a3a')); }
  const alza = ss(t, nace - 0.15, nace + 0.35) - ss(t, nace + 2.2, nace + 2.7) * 0.6;
  const m = R.actor(EL.pescadoraCS, mx, 154, t, { dir: 1, anda: u > 0 && u < 1, sostiene: [mx + 15, Math.round(lerp(142, 131, alza))], sonrisa: t > nace });
  bebe(m.mano[0] + 1, m.mano[1] - 1, t);
  // el mozo con el saco al hombro cruza por delante, de derecha a izquierda
  const v = ss(t, 2.2, P2 - 0.2), zx = Math.round(lerp(334, -24, v));
  if (v > 0 && v < 1) { const z = R.actor(EL.pescadorCS, zx, 172, t, { dir: -1, anda: true, sostiene: [zx + 4, 146] });
    R.rect(z.mano[0] - 6, z.mano[1] - 8, z.mano[0] + 6, z.mano[1] + 1, NEG); R.rect(z.mano[0] - 5, z.mano[1] - 7, z.mano[0] + 5, z.mano[1], K('#e8dcb8')); R.rect(z.mano[0] - 5, z.mano[1] - 3, z.mano[0] + 5, z.mano[1] - 2, K('#b02a24')); R.rect(z.mano[0] - 5, z.mano[1] - 1, z.mano[0] + 5, z.mano[1], K('#c8b890')); }
  T.cantonDelante(R, t, { encuadre: 'puerto', camara: 'general', hora: 'dia' });
  // Atom luciérnaga: de los sacos a mirar a la niña
  const a = ss(t, nace - 0.3, nace + 0.6);
  T.AT.luciernaga(R, lerp(30, m.mano[0] + 16, a), lerp(104, m.mano[1] - 14, a) + Math.sin(t * 2.4) * 2, t, { cara: a > 0.9 ? 'sonrisa' : 'normal', dir: 1 });
};

// 2 · El salón del barco de flores: ella sirve té; GAG 1, el abanico
const p2 = (t) => {
  T.canton(R, t, { encuadre: 'rio', camara: 'cerca' });
  const sirve = en('canton', 0.3314), bebe1 = en('canton', 0.4), golpe1 = en('canton', 0.471), golpe2 = en('canton', 0.524);
  R.actor(EL.musicoCS, 236, 158, t, { dir: -1, sonrisa: true });
  notas(230, 118, t, 0.2);
  const m1 = R.actor(EL.mercaderCantonCS, 116, 158, t, { dir: 1, habla: t < sirve && Math.sin(t * 8) > 0, sostiene: t > bebe1 ? [131, Math.round(lerp(146, 138, ss(t, bebe1, bebe1 + 0.4)))] : undefined, sonrisa: t > bebe1 });
  if (t > bebe1) taza(m1.mano[0], m1.mano[1]);
  R.actor(EL.mercader2CS, 144, 158, t, { dir: 1, habla: t > bebe1 && Math.sin(t * 7) > 0.2, sonrisa: t > sirve + 1 });
  const u = ss(t, P2 + 0.1, sirve - 0.15), cx = Math.round(lerp(266, 184, u)), vierte = t > sirve && t < sirve + 1.6;
  const c = R.actor(EL.chingJovenCS, cx, 158, t, { dir: -1, anda: u > 0 && u < 1, sostiene: [cx - 1, vierte ? 141 : 145], sonrisa: t > sirve + 1.6 });
  T.cantonDelante(R, t, { encuadre: 'rio', camara: 'cerca' });
  const pico = tetera(c.mano[0], c.mano[1], vierte ? 1 : 0);
  if (vierte) for (let y = pico[1]; y < 151; y++) if ((y + Math.floor(t * 20)) % 3) R.pset(pico[0] - Math.round((y - pico[1]) * 0.15), y, K('#c8803a'));
  // GAG 1: Atom se abanica; el abanico se le cierra de golpe en la cara (dos veces)
  const cierra = Math.max(ss(t, golpe1, golpe1 + 0.08) - ss(t, golpe1 + 0.7, golpe1 + 1.0), ss(t, golpe2, golpe2 + 0.08));
  const aturdido = (t > golpe1 && t < golpe1 + 0.7) || t > golpe2;
  const ax = 52 + (aturdido ? Math.round(Math.sin(t * 40) * (t < golpe1 + 0.4 || (t > golpe2 && t < golpe2 + 0.4) ? 1 : 0)) : 0);
  const at = T.AT.atom(R, ax, 158, t, { pose: 'sostiene', dir: 1, cara: t > golpe2 ? 'triste' : aturdido ? 'sorpresa' : 'sonrisa' });
  const abanico = cierra > 0.3 ? -Math.PI / 2 - 0.75 : -Math.PI / 2 + 0.75 + Math.sin(t * 9) * 0.3;
  T.c_gagCS(R, at.mano[0], at.mano[1], t, { tipo: 'abanico', abre: 1, cierra, angulo: abanico });
  if (aturdido) for (let k = 0; k < 3; k++) { const a = t * 6 + k * 2.1, sx = Math.round(at.centro[0] + Math.cos(a) * 9), sy = Math.round(at.centro[1] - 10 + Math.sin(a) * 3); R.pset(sx, sy, K('#ffe070')); R.pset(sx + 1, sy, K('#fff8c0')); R.pset(sx, sy - 1, K('#fff8c0')); }
};

// 3 · El puesto de té del muelle, de noche: beber, jugar y oír música
const p3 = (t) => {
  const bebeT = en('canton', 0.5957), tira = en('canton', 0.6316), musica = en('canton', 0.6823);
  const dados = ss(t, tira, tira + 0.5);
  T.canton(R, t, { encuadre: 'puerto', camara: 'cerca', hora: 'noche', balanza: t > tira + 0.5 ? Math.sin((t - tira) * 5) * Math.exp(-(t - tira - 0.5)) : 0 });
  const lev = ss(t, bebeT - 0.2, bebeT + 0.3) - ss(t, bebeT + 1.6, bebeT + 2.0);
  const a = R.actor(EL.mercaderCantonCS, 122, 160, t, { dir: -1, sostiene: [Math.round(lerp(120, 122, lev)), Math.round(lerp(146, 136, lev))], sonrisa: t > bebeT });
  taza(a.mano[0], a.mano[1]);
  const b = R.actor(EL.mercader2CS, 142, 160, t, { dir: -1, sostiene: [Math.round(lerp(140, 142, lev)), Math.round(lerp(147, 137, lev))], habla: t < bebeT && Math.sin(t * 8) > 0, sonrisa: t > bebeT + 0.4 });
  taza(b.mano[0], b.mano[1]);
  // el músico: empieza a tocar en «music»
  R.actor(EL.musicoCS, 170, 160, t, { dir: -1, sonrisa: t > musica, salto: t > musica && Math.floor(t * 4) % 2 ? 1 : 0 });
  if (t > musica - 0.2) notas(166, 124, t, 0);
  // el jugador, a la derecha de la mesa: tira los dados en «gamble»
  const j = R.actor(EL.campesinoCS, 290, 160, t, { dir: -1, sostiene: dados > 0 && dados < 1 ? [288, 136] : t < tira ? [288, Math.round(140 + Math.sin(t * 18) * 2)] : undefined, sorpresa: t > tira + 0.5 && t < tira + 1.3, sonrisa: t > tira + 1.3 });
  for (let k = 0; k < 2; k++) {
    let dx, dy; if (t < tira) { dx = j.mano[0] - 1 + k * 3; dy = j.mano[1] - 1; } else { const q = Math.min(1, dados * 1.4), x0 = 286, x1 = 252 + k * 6; dx = Math.round(lerp(x0, x1, q)); dy = Math.round(lerp(136, 131, q) - Math.sin(Math.min(1, q) * Math.PI) * 10 - (q >= 1 ? Math.abs(Math.sin((t - tira) * 14)) * 2 * Math.exp(-(t - tira) * 3) : 0)); }
    R.rect(dx - 1, dy - 1, dx + 1, dy + 1, NEG); R.pset(dx, dy, K('#f4f4ee')); R.pset(dx - 1, dy, K('#f4f4ee')); R.pset(dx, dy - 1, K('#f4f4ee')); R.pset(dx + 1, dy + 1, K('#b02a24'));
  }
  T.cantonDelante(R, t, { encuadre: 'puerto', camara: 'cerca', hora: 'noche' });
  T.AT.luciernaga(R, 200 + Math.sin(t * 2) * 6, 104 + Math.sin(t * 3.1) * 3 - (t > musica ? Math.abs(Math.sin(t * 6)) * 3 : 0), t, { cara: 'sonrisa', dir: -1 });
};

// 4 · El barco de flores de noche: Zheng Yi sube a bordo; en «married», los dos farolillos
const p4 = (t) => {
  T.canton(R, t, { encuadre: 'rio', camara: 'general' });
  const met = en('canton', 0.8242), nombre = en('canton', 0.8749), boda = en('canton', 0.9739);
  R.actor(EL.musicoCS, 238, 150, t, { dir: -1, sonrisa: true }); notas(232, 112, t, 0.5);
  R.actor(EL.mercaderCantonCS, 212, 150, t, { dir: -1, sostiene: t < met ? [208, 138] : undefined, sorpresa: t > met + 0.4 && t < met + 1.2, sonrisa: t > boda });
  // Zheng Yi: la pasarela (pies y = 164 − (x − 14)·14/60) y luego la cubierta
  const sube = ss(t, P4 + 0.2, en('canton', 0.79)), anda = ss(t, en('canton', 0.79), nombre), xp = lerp(-8, 66, sube), xz = anda > 0 ? lerp(66, 132, anda) : xp;
  const pie = xz + 7, sz = pie < 74 ? 164 - (Math.max(14, pie) - 14) * 14 / 60 : 150;
  R.actor(EL.zhengyiCS, Math.round(xz), Math.round(sz), t, { dir: 1, anda: (sube > 0 && sube < 1) || (anda > 0 && anda < 1), enfado: t > nombre - 0.2 && t < boda, sonrisa: t > boda + 0.3 });
  // ella, con la bandeja: sirve al mercader y en «met» se vuelve a mirarlo
  const vuelve = t > met, cx = Math.round(lerp(184, 164, ss(t, boda - 0.6, boda)));
  const c = R.actor(EL.chingJovenCS, cx, 150, t, { dir: vuelve ? -1 : 1, anda: t > boda - 0.6 && t < boda, sostiene: [vuelve ? cx : cx + 15, 140], sorpresa: vuelve && t < met + 0.8, sonrisa: t > nombre + 0.6 });
  T.c_gagCS(R, c.mano[0], c.mano[1] + 2, t, { tipo: 'te' });
  T.cantonDelante(R, t, { encuadre: 'rio', camara: 'general' });
  const luz = ss(t, boda - 0.05, boda + 0.35);
  // la cinta roja que une los dos farolillos y, en «married», se encienden juntos
  for (let x = 140; x <= 170; x++) { const y = Math.round(90 + Math.sin((x - 140) / 30 * Math.PI) * 4); R.pset(x, y, K('#b02a24')); R.pset(x, y + 1, NEG); }
  R.disco(155, 94, 2, NEG); R.disco(155, 94, 1, K('#e05a3a'));
  farolillo(140, 92, t, luz); farolillo(170, 92, t, luz * (t > boda + 0.12 ? 1 : 0.4));
  if (luz > 0 && luz < 1) for (let k = 0; k < 10; k++) { const a = k * 0.628, r = 10 + luz * 16; R.pset(Math.round(155 + Math.cos(a) * r), Math.round(98 + Math.sin(a) * r * 0.7), K('#fff0b0')); }
};

// 5 · La cámara de popa: la familia de piratas; en «Vietnam» señala el sur en el mapa
const p5 = (t) => {
  T.junco(R, t, { encuadre: 'camara', camara: 'general' });
  const piratas = en('vietnam', 0.0757), lejos = en('vietnam', 0.1472), viet = en('vietnam', 0.2295);
  // el mapa: la punta del sur se marca con un punto rojo que late
  if (t > viet) { const f = Math.sin((t - viet) * 8) > 0; R.disco(46, 78, f ? 3 : 2, NEG); R.disco(46, 78, f ? 2 : 1, K('#e03a2a')); if (t < viet + 0.6) for (let k = 0; k < 8; k++) R.pset(46 + Math.round(Math.cos(k * 0.785) * (4 + (t - viet) * 14)), 78 + Math.round(Math.sin(k * 0.785) * (4 + (t - viet) * 14)), K('#ffe070')); }
  // el pariente de la izquierda saca del baúl el banderín rojo de la familia
  const saca = ss(t, piratas - 0.4, piratas + 0.3);
  const pA = R.actor(EL.pirata2CS, 50, 156, t, { dir: 1, sostiene: [Math.round(lerp(62, 66, saca)), Math.round(lerp(150, 132, saca))], sonrisa: t > piratas, habla: t > piratas + 0.3 && t < lejos && Math.sin(t * 7) > 0 });
  if (saca > 0.2) banderin(pA.mano[0], pA.mano[1], t, K('#c8282e'), 14);
  // el pariente de la derecha brinda
  const brinda = ss(t, piratas, piratas + 0.3) - ss(t, piratas + 1.4, piratas + 1.8);
  const pB = R.actor(EL.pirataCS, 254, 156, t, { dir: -1, sostiene: [252, Math.round(lerp(144, 132, brinda))], sonrisa: t > piratas - 0.2, habla: t < piratas && Math.sin(t * 8) > 0.2 });
  taza(pB.mano[0], pB.mano[1]);
  // Zheng Yi: habla con el de la derecha, en «far from home» cruza hasta el mapa y en «Vietnam» lo señala
  const u = ss(t, lejos, viet - 0.15), zx = Math.round(lerp(226, 96, u));
  R.actor(EL.zhengyiCS, zx, 156, t, { dir: u > 0 ? -1 : t > piratas && t < piratas + 1 ? -1 : 1, anda: u > 0 && u < 1, habla: t < piratas && Math.sin(t * 9) > 0, dedo: t > viet - 0.1, sonrisa: t > piratas && t < lejos });
  T.juncoDelante(R, t, { encuadre: 'camara', camara: 'general' });
  const v = ss(t, viet - 0.4, viet + 0.4);
  T.AT.luciernaga(R, lerp(170, 60, v), lerp(58, 70, v) + Math.sin(t * 2.2) * 2, t, { cara: v > 0.9 ? 'sorpresa' : 'normal', dir: -1 });
};

// 6 · El puerto de los Tây Sơn de cerca: los contratan
const p6 = (t) => {
  T.vietnam(R, t, { camara: 'cerca' });
  const rebels = en('vietnam', 0.3076), corto = en('vietnam', 0.3459), hired = en('vietnam', 0.4024), ships = en('vietnam', 0.488);
  // el mercader de la balanza pone y quita plata
  const pm = Math.sin(t * 1.6) > 0;
  const me = R.actor(EL.mercaderCantonCS, 40, 160, t, { dir: 1, sostiene: [pm ? 70 : 64, pm ? 130 : 140], habla: Math.sin(t * 5) > 0.6 });
  lingote(me.mano[0], me.mano[1] + 1);
  // llegan Zheng Yi y dos piratas
  const u = ss(t, P6 + 0.05, rebels + 0.5), X = (a, b) => Math.round(lerp(a, b, u));
  const vitorea = t > ships + 0.2 && t < ships + 1.4;
  R.actor(EL.pirata3CS, X(-60, 182), 160, t, { dir: t > ships ? -1 : 1, anda: u > 0 && u < 1, brazos: vitorea, salto: vitorea && Math.floor(t * 6) % 2 ? 2 : 0, sonrisa: t > hired });
  R.actor(EL.pirataMujerCS, X(-40, 200), 160, t, { dir: t > ships ? -1 : 1, anda: u > 0 && u < 1, brazos: vitorea, salto: vitorea && Math.floor(t * 6 + 1) % 2 ? 2 : 0, sonrisa: t > hired });
  R.actor(EL.zhengyiCS, X(-20, 220), 160, t, { dir: t > ships + 0.3 ? -1 : 1, anda: u > 0 && u < 1, sonrisa: t > hired + 0.3, habla: t > rebels + 0.6 && t < corto && Math.sin(t * 9) > 0 });
  // el oficial: se encoge de hombros ante el armero vacío, los contrata y señala el junco
  const hombros = t > corto && t < corto + 1.1;
  R.actor(EL.oficialTaySonCS, 246, 160, t, { dir: hombros && t < corto + 0.4 ? 1 : -1, brazos: hombros && t > corto + 0.35, triste: hombros, dedo: t > hired && !hombros, habla: (t > hired && t < hired + 1.2 || t < corto) && Math.sin(t * 8) > 0, sonrisa: t > ships });
  T.vietnamDelante(R, t, { camara: 'cerca' });
  if (t > ships && t < ships + 1.6) R.bocadillo?.(Math.round(227), 124, { icono: '!' });
  T.AT.luciernaga(R, 270 + Math.sin(t * 1.7) * 5, 68 + Math.sin(t * 2.3) * 3, t, { cara: t > ships ? 'sonrisa' : 'normal', dir: -1 });
};

// 7 · El puerto de los Tây Sơn: el banderín de mando, la plata y las banderas que bajan
const p7 = (t) => {
  const ranks = en('vietnam', 0.5288), loot = en('vietnam', 0.6086), cae = en('vietnam', 0.7657);
  const bajan = 0.45 * ss(t, cae - 0.5, P8);
  T.vietnam(R, t, { camara: 'general', bajan });
  // la entrega del banderín
  const da = ss(t, ranks - 0.1, ranks + 0.45), sube = ss(t, ranks + 0.6, ranks + 1.1);
  const o = R.actor(EL.oficialTaySonCS, 120, 152, t, { dir: -1, sostiene: da < 1 ? [Math.round(lerp(118, 110, da)), 140] : undefined, habla: t > ranks && t < ranks + 1.4 && Math.sin(t * 8) > 0, triste: t > cae, sonrisa: t > ranks + 0.5 && t < cae });
  const z = R.actor(EL.zhengyiCS, 90, 152, t, { dir: t > cae + 0.3 ? -1 : 1, sostiene: da >= 1 ? [Math.round(lerp(106, 104, sube)), Math.round(lerp(140, 132, sube))] : undefined, sonrisa: t > ranks + 0.4 && t < cae, sorpresa: t > cae && t < cae + 0.8 });
  const mano = da < 1 ? o.mano : z.mano; banderin(mano[0], mano[1], t, K('#e8c030'), 16);
  // los mercaderes pesan el botín: en «loot» la plata cae en el plato
  const pone = ss(t, loot - 0.5, loot), quita = ss(t, cae + 0.1, cae + 0.6);
  const m1 = R.actor(EL.mercader2CS, 164, 152, t, { dir: 1, sostiene: [Math.round(lerp(176, 184, pone - quita)), Math.round(lerp(140, 126, pone - quita))], sonrisa: t > loot && t < cae, sorpresa: t > cae });
  lingote(m1.mano[0], m1.mano[1]); if (pone >= 1 && quita <= 0) lingote(184, 128);
  R.actor(EL.mercaderCantonCS, 234, 152, t, { dir: -1, habla: t > loot && t < cae && Math.sin(t * 7) > 0, sorpresa: t > cae + 0.2 && t < cae + 1, dedo: t > cae + 1 });
  T.vietnamDelante(R, t, { camara: 'general' });
  T.AT.luciernaga(R, 52 + Math.sin(t * 1.5) * 4, lerp(96, 120, ss(t, cae, cae + 0.6)) + Math.sin(t * 2) * 2, t, { cara: t > cae ? 'sorpresa' : 'normal', dir: -1 });
};

// 8 · La aldea, gris: vuelven los marineros curtidos sin adónde ir
const p8 = (t) => {
  T.costa(R, t, { encuadre: 'aldea', camara: 'general', hora: 'gris' });
  const vuelven = en('vietnam', 0.8506), costa = en('vietnam', 0.9212), nada = en('vietnam', 0.9536);
  // detrás del muelle atraca un junco y otro llega
  T.c_junco(R, Math.round(lerp(60, 150, ss(t, P8 - 0.5, vuelven + 0.6))), 140, t, { escala: 0.3, dir: 1, luz: 'gris', gente: true, lejos: 0.15 });
  T.c_junco(R, Math.round(lerp(-30, 40, ss(t, P8, P9))), 136, t, { escala: 0.2, dir: 1, luz: 'gris', lejos: 0.35 });
  const andar = (x0, x1, a, b) => { const u = ss(t, a, b); return [Math.round(lerp(x0, x1, u)), u > 0 && u < 1]; };
  const cols = [K('#3a5a8a'), K('#8a5a3a'), K('#5a6a4a')];
  const S = [[EL.pirataCS, -20, 96, P8 + 0.1, vuelven], [EL.pirata2CS, -44, 132, P8 + 0.3, vuelven + 0.3], [EL.pirata3CS, -70, 210, P8 + 0.4, costa + 0.2]];
  S.forEach(([def, x0, x1, a, b], i) => {
    const [x, anda] = andar(x0, x1, a, b), suelta = t > b + 0.2 && i < 2;
    const mira = !anda && t > costa && t < nada ? (Math.floor(t * 1.6 + i) % 2 ? -1 : 1) : 1;
    const enCasa = i === 2 && t > nada;
    const r = R.actor(def, x, 150, t, { dir: mira, anda, sostiene: suelta ? undefined : [x + 14, 132], triste: suelta && i === 0, brazos: enCasa, sorpresa: i === 2 && t > costa + 0.3 && !enCasa });
    if (suelta) hatillo(x + 18, 147, cols[i]); else { R.linea(r.mano[0], r.mano[1], r.mano[0] - 8, r.mano[1] - 5, K('#6a4a2a')); hatillo(r.mano[0] - 9, r.mano[1] - 5, cols[i]); }
    if (enCasa) R.bocadillo?.(x + 7, 118, { icono: '?' });
  });
  T.costaDelante(R, t, { encuadre: 'aldea', camara: 'general', hora: 'gris' });
  T.AT.luciernaga(R, 264 + Math.sin(t * 1.3) * 2, 104 + Math.sin(t * 2) * 2, t, { cara: t > nada ? 'triste' : 'normal', dir: -1, brillo: 0.7 });
};

// 9 · Las mil islas desde lo alto: el pescador señala y Atom vuela a cada cosa
const p9 = (t) => {
  const islas = en('costa', 0.1438), calas = en('costa', 0.2003), aldeas = en('costa', 0.2497);
  T.costa(R, t, { encuadre: 'islas', camara: 'general', hora: 'dia', barcoX: Math.round(lerp(80, 96, ss(t, P9, P10))) });
  R.actor(EL.pescadorCS, 262, 158, t, { dir: -1, dedo: t > islas - 0.3, habla: t > en('costa', 0.02) && Math.sin(t * 8) > 0.1, sonrisa: t > aldeas });
  T.costaDelante(R, t, { encuadre: 'islas', camara: 'general', hora: 'dia' });
  const pts = [[252, 112], [186, 62], [40, 96], [112, 118]], tt = [P9, islas - 0.3, calas - 0.3, aldeas - 0.3];
  let k = 0; while (k < 3 && t > tt[k + 1]) k++;
  const q = k === 0 ? 0 : ss(t, tt[k], tt[k] + 0.7), a = pts[Math.max(0, k - 1)], b = pts[k];
  const ax = k === 0 ? pts[0][0] : lerp(a[0], b[0], q), ay = k === 0 ? pts[0][1] : lerp(a[1], b[1], q) - Math.sin(q * Math.PI) * 10;
  T.AT.luciernaga(R, ax, ay + Math.sin(t * 2.5) * 2, t, { cara: 'sonrisa', dir: k === 0 || b[0] < a[0] ? -1 : 1 });
  if (q >= 1 && k > 0) T.AT.anillo?.(R, b[0], b[1] + 4, 14, 6, t, ss(t, tt[k] + 0.7, tt[k] + 1.2));
};

// 10 · La carta de cerca: la marina, lenta; Atom tapa una cala y sale otra
const p10 = (t) => {
  const navy = en('costa', 0.3573), lento = en('costa', 0.3965), vigila = en('costa', 0.4261), perfecto = en('costa', 0.5981);
  const r = T.carta(R, t, { camara: 'cerca' });
  const ui = ss(t, P10, P11), ix = lerp(126, 146, ui), iy = lerp(122, 124, ui);
  T.c_ficha(R, ix, iy, t, { color: 'imperial', escala: 1.6 * r.escala(iy), dir: 1, salto: (t * 0.9) % 1 < 0.25 ? ((t * 0.9) % 1) * 4 : 0 });
  // las calas: tapa una y aparece otra al lado, y otra
  const calas = [[256, 140, vigila + 0.5], [272, 136, vigila + 1.3], [282, 146, vigila + 2.3]];
  for (const [cx, cy, ta] of calas) if (t > ta) { const g = ss(t, ta, ta + 0.25);
    R.disco(cx, cy, Math.round(7 * g), K('#3a2a24')); R.disco(cx, cy, Math.max(0, Math.round(6 * g)), K('#4a8a5a')); R.disco(cx, cy + 1, Math.max(0, Math.round(4 * g)), K('#e8d4a0')); R.disco(cx, cy + 2, Math.max(0, Math.round(2 * g)), K('#7aa8b0')); if (g >= 1) { R.pset(cx - 3, cy - 3, K('#3a7a4a')); R.pset(cx - 2, cy - 4, K('#3a7a4a')); R.pset(cx + 3, cy - 3, K('#3a7a4a')); }
    if (t < ta + 0.4) for (let k = 0; k < 4; k++) R.pset(cx + Math.round(Math.cos(k * 1.57 + 0.78) * 8), cy + Math.round(Math.sin(k * 1.57 + 0.78) * 5), K('#fff0b0')); }
  // la ficha roja asoma por detrás de Lantau
  const roja = ss(t, perfecto - 0.1, perfecto + 0.5);
  if (roja > 0) T.c_ficha(R, lerp(206, 212, roja), 128, t, { color: 'roja', escala: 1.6 * r.escala(128) * Math.min(1, roja * 1.3), dir: -1, salto: roja < 1 ? roja : 0, brillo: roja >= 1 && t < perfecto + 1.2 ? 1 : 0 });
  // Atom, a escala de chibi en el mar pintado
  const paso = ss(t, vigila + 0.6, vigila + 1.1) + ss(t, vigila + 1.5, vigila + 2.0), axp = 236 + paso * 10;
  const tapa = t > vigila - 0.2 && t < perfecto - 0.2;
  const cara = t > perfecto ? 'sonrisa' : t > vigila + 0.5 ? 'sorpresa' : t > lento ? 'guino' : t > navy ? 'sorpresa' : 'normal';
  T.AT.atom(R, axp, 150, t, { pose: t > perfecto + 0.2 ? 'brazos' : tapa ? 'senala' : t > navy && t < vigila - 0.2 ? 'piensa' : 'quieto', dir: t > perfecto || (t > navy && t < vigila - 0.2) ? -1 : 1, cara, habla: t > lento && t < vigila && Math.sin(t * 9) > 0 ? 0.8 : 0 });
  T.cartaDelante(R, t, { camara: 'cerca' });
};

// 11 · La cámara de cerca: la escuela; ella le enseña una cala y él la escucha
const p11 = (t) => {
  T.junco(R, t, { encuadre: 'camara', camara: 'cerca', cuenta: false });
  const escuela = en('costa', 0.7288), navega = en('costa', 0.8062), socia = en('costa', 0.8772), escucha = en('costa', 0.9454);
  const apunta = t > navega - 0.3;
  const c = R.actor(EL.chingJovenCS, 146, 160, t, { dir: 1, sostiene: apunta ? [Math.round(162 + Math.sin(t * 3) * 1), 146] : t > escuela ? [160, 150] : undefined, habla: t > navega && t < escucha && Math.sin(t * 8) > 0, sonrisa: t > escucha });
  const z = R.actor(EL.zhengyiCS, 198, 160, t, { dir: t > socia ? -1 : 1, sostiene: t < escucha ? [222, 154] : undefined, enfado: t < escuela, sonrisa: t > escucha + 0.2, salto: t > escucha && t < escucha + 0.5 && Math.floor((t - escucha) * 8) % 2 ? 1 : 0 });
  T.juncoDelante(R, t, { encuadre: 'camara', camara: 'cerca', cuenta: false });
  // la carta que ella desenrolla sobre la mesa
  const w = Math.round(lerp(4, 44, ss(t, escuela - 0.1, escuela + 0.8))), x0 = 166, y0 = 158;
  if (t > escuela - 0.1) {
    R.rect(x0, y0, x0 + w, y0 + 8, NEG); R.rect(x0 + 1, y0 + 1, x0 + w - 1, y0 + 7, K('#efe4c8'));
    for (let i = 2; i < w - 2; i++) R.pset(x0 + i, y0 + 3 + Math.round(Math.sin(i * 0.6) * 1.5), K('#3a6a7a'));
    if (w > 20) { R.pset(x0 + 12, y0 + 6, K('#4a8a5a')); R.pset(x0 + 22, y0 + 6, K('#4a8a5a')); R.pset(x0 + 30, y0 + 5, K('#4a8a5a')); }
    R.rect(x0 + w, y0 - 1, x0 + w + 2, y0 + 9, NEG); R.rect(x0 + w + 1, y0, x0 + w + 1, y0 + 8, K('#c8a868'));
    if (t > navega) { const f = Math.sin(t * 8) > 0; R.disco(x0 + 26, y0 + 5, f ? 2 : 1, K('#e03a2a')); }
  }
  // el pincel en su mano, con la punta en la cala
  if (t > escuela) { const [hx, hy] = c.mano; const px = apunta ? x0 + 26 : hx + 4, py = apunta ? y0 + 3 : hy + 6; R.linea(hx, hy, px, py, K('#6a4a2a')); R.pset(px, py, NEG); R.pset(hx, hy, K('#e8c8a0')); }
  // las monedas que aparta
  if (t > escucha) { const g = ss(t, escucha, escucha + 0.4); R.pset(Math.round(lerp(222, 232, g)), 157, K('#d8dce8')); }
  T.AT.luciernaga(R, lerp(56, 120, ss(t, navega, navega + 0.8)) + Math.sin(t * 1.8) * 3, lerp(60, 130, ss(t, navega, navega + 0.8)) + Math.sin(t * 2.4) * 2, t, { cara: t > escucha ? 'sonrisa' : 'normal', dir: 1 });
};

const efectos = [
  [en('canton', 0.1661) + 0.1, 'pop'],
  [en('canton', 0.3314), 'burbujas'], [en('canton', 0.471), 'golpecito'], [en('canton', 0.524), 'golpecito'],
  [en('canton', 0.6316) + 0.35, 'toc'],
  [en('canton', 0.7493) + 0.4, 'pasos'], [en('canton', 0.9739), 'brillo'],
  [en('vietnam', 0.0757) - 0.1, 'papel'], [en('vietnam', 0.2295), 'golpecito'],
  [en('vietnam', 0.488) + 0.2, 'palmada'],
  [en('vietnam', 0.5288) + 0.3, 'papel'], [en('vietnam', 0.6086), 'toc'], [en('vietnam', 0.7657), 'viento'],
  [en('vietnam', 0.9536), 'pop'],
  [en('costa', 0.1438), 'brillo'],
  [en('costa', 0.4261) + 0.5, 'pop'], [en('costa', 0.4261) + 1.3, 'pop'], [en('costa', 0.5981), 'brillo'],
  [en('costa', 0.7288), 'papel'],
];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11]], { cartela: '1801', efectos, año });
''')
