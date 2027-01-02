E = {}
E['af-santorini'] = ('Santorini', '''// AF-SANTORINI (frases 23–25), cartela «1600» (la erupción; antes de Cristo, como el 360 de Platón). Once planos:
// 1. (−1600) un barco minoico navega con jarras; en «catastrophe» la isla del horizonte echa el primer penacho y los
//    dos marineros se vuelven (uno lo señala): se van a tiempo.  Corta en «Santorini».
// 2. el Mediterráneo en un mapa antiguo: cae la chincheta en Santorini; una mano trae una lupa y dentro se ve la isla
//    en anillo con su mar interior («ring-shaped island around an inner sea»).  Corta en «and about».
// 3. la isla en anillo entera; una barca con tres minoicos rema hacia fuera; en «exploded» sube la columna y todos los
//    barcos huyen.  Corta en «eruptions».
// 4. desde lo alto de otra isla, lejos: un pastor y sus cabras miran la columna con su paraguas y sus rayos; en
//    «collapsed» el centro de la isla se hunde, sale vapor y una ola corre por el mar; las cabras huyen.  Corta en «In».
// 5. (1967) Akrotiri: Marinatos entra bajo la lona y señala la ceniza en «digging»; el excavador cava y en «found» da
//    con algo.  Corta en «under».
// 6. INSERTO, la ladera cortada: arriba los excavadores; abajo, en las capas de pómez, el pozo baja hasta un tejado en
//    «ash» y se descubre una ciudad entera; los cuernos minoicos brillan en «Minoan Crete»; destellan la casa de dos
//    pisos en «two» y la de tres en «three».  Corta en «walls».
// 7. el fresco de cerca: el pincel quita la ceniza; brillan los barcos, los delfines y las golondrinas (en «V») cuando
//    la voz los nombra.  Corta en «And the most».
// 8. INSERTO, el almacén con las tinajas en hilera, vacío: Marinatos entra con el quinqué, mira en una tinaja («?») en
//    «no bodies» y en «left in time» las huellas en la ceniza brillan hasta la puerta.  Corta en «Some».
// 9. (−590) el templo de Sais: un viajero trae un rollo a los sacerdotes; encima, un sueño con «?» (algunos
//    arqueólogos lo creen) de la isla en anillo que el mar se traga en «swallowed».  Corta en «may have».
// 10. el rollo en la mesa del templo: una mano egipcia lo señala en «Egypt», una griega en «Plato» y la isla se vuelve
//    la ciudad de los anillos en «greatly changed».  Corta en «Although».
// 11. (−360) la Academia: un viajero le cuenta a Platón, se encoge de hombros con «?» en «prove it»; Platón sonríe,
//    escribe y en «made it up» le sale la ciudad de los anillos en una nube de idea.''', r'''
import { antigua } from '/atomo/plato/escenas/ak-comun.js';
import { chincheta } from '/atomo/plato/escenas/ov-mapas.js';
// ── piezas comunes de la escena ──────────────────────────────────────────────────────────────────────────────
const hh = (x, y, s = 0) => { let n = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(s | 0, 1442695041); n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
const RGB = (c) => [c & 255, (c >>> 8) & 255, (c >>> 16) & 255];
const mez = (a, b, u) => { const [r1, g1, b1] = RGB(a), [r2, g2, b2] = RGB(b); return (0xff000000 | (Math.round(b1 + (b2 - b1) * u) << 16) | (Math.round(g1 + (g2 - g1) * u) << 8) | Math.round(r1 + (r2 - r1) * u)) >>> 0; };
const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const bay = (x, y) => (BAY[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const grad = (x, y, y0, y1, cs) => { const u = Math.max(0, Math.min(1, (y - y0) / (y1 - y0))) * (cs.length - 1), i = Math.floor(u); return cs[Math.min(cs.length - 1, i + (u - i > bay(x, y) ? 1 : 0))]; };
const K = hex('#1a1420'), BL = hex('#fbf8ee'), AM = hex('#ffe070'), AMS = hex('#e0a030');
const cache = {};
const fijo = (clave, pinta) => { let b = cache[clave]; if (!b) { b = R.nuevo(); const prev = R.usar(b); pinta(); R.usar(prev); cache[clave] = b; } R.copiar(b); };
const capa = (clave, pinta) => { let b = cache[clave]; if (!b) { b = R.nuevo(); const prev = R.usar(b); pinta(); R.usar(prev); cache[clave] = b; } return b; };
const rampa = (cs, v) => cs[Math.max(0, Math.min(cs.length - 1, Math.round(v)))];
const ps = (x, y, c, a = 1) => { x = Math.round(x); y = Math.round(y); if (x < 0 || x > 319 || y < 0 || y > 179) return; R.pset(x, y, a >= 1 ? c : mez(R.pget(x, y), c, a)); };
// nube de tres tonos (sombra, cuerpo, luz) hecha de bolas
const nube3 = (cx, cy, w, [cs, cm, cl], xmax = 270) => {
  const bolas = [[0, 0, 0.3], [-0.32, 0.05, 0.22], [0.3, 0.05, 0.24], [-0.1, -0.12, 0.24], [0.14, -0.08, 0.2]];
  for (const [tono, dy, f] of [[cs, 1, 1], [cm, 0, 1], [cl, -2, 0.72]]) for (const [dx, by, r] of bolas) {
    const X = Math.round(cx + dx * w + (tono === cl ? -1 : 0)), Y = Math.round(cy + by * w + dy), rr = Math.round(r * w * f);
    for (let j = -rr; j <= rr; j++) for (let i = -rr; i <= rr; i++) if (i * i + j * j <= rr * rr && X + i < xmax) ps(X + i, Y + j, tono);
  }
};
// un ave pequeña que aletea (una «v» que abre y cierra)
const ave = (x, y, t, c, k = 0) => { const a = Math.sin(t * 10 + k * 1.7) > 0 ? 1 : 0; ps(x, y, c); ps(x - 1, y - a, c); ps(x - 2, y - a * 2 + (a ? 0 : -1) + 1, c); ps(x + 1, y - a, c); ps(x + 2, y - a * 2 + (a ? 0 : -1) + 1, c); };
// destello de cuatro puntas
const destello = (x, y, r, u) => { if (u <= 0 || u >= 1) return; const l = Math.round(r * Math.sin(u * Math.PI)); for (let i = -l; i <= l; i++) { ps(x + i, y, i === 0 ? BL : AM); ps(x, y + i, i === 0 ? BL : AM); } ps(x - 1, y - 1, AM, 0.6); ps(x + 1, y + 1, AM, 0.6); ps(x + 1, y - 1, AM, 0.6); ps(x - 1, y + 1, AM, 0.6); };
// un barquito minoico lejano (vela a rayas) que mira a dir, con su estela
const barquito = (x, y, dir, t, k = 0, s = 1) => {
  x = Math.round(x); y = Math.round(y + Math.sin(t * 2 + k) * 0.6);
  for (let i = -5 * s; i <= 5 * s; i++) { ps(x + i, y, hex('#5a3418')); ps(x + i, y + 1, hex('#3a2010')); }
  ps(x + dir * (5 * s + 1), y - 1, hex('#5a3418')); ps(x - dir * (5 * s + 1), y - 1, hex('#5a3418'));
  for (let j = 1; j <= 7 * s; j++) ps(x, y - j, hex('#3a2010'));
  for (let j = 2; j <= 6 * s; j++) for (let i = -3 * s; i <= 3 * s; i++) ps(x + i, y - j, (i + 9) % 2 ? hex('#c8442c') : hex('#f4ead2'));
  for (let i = 1; i <= 8; i++) if ((i + Math.floor(t * 6)) % 3) ps(x - dir * (5 * s + 1 + i), y + 1 + (i > 4 ? 1 : 0), hex('#e8f0f0'), 0.7 - i * 0.06);
};
// un rollo de papiro cerrado en (x, y)
const rollito = (x, y) => { x = Math.round(x); y = Math.round(y); R.rect(x - 4, y - 2, x + 4, y + 2, K); R.rect(x - 3, y - 1, x + 3, y + 1, hex('#ecdcaa')); R.rect(x - 3, y + 1, x + 3, y + 1, hex('#c8b07a')); ps(x - 4, y - 2, hex('#8a6a3a')); ps(x + 4, y - 2, hex('#8a6a3a')); ps(x - 4, y + 2, hex('#8a6a3a')); ps(x + 4, y + 2, hex('#8a6a3a')); };
// una jarra pequeña de barro en (x, y) = la base
const jarra = (x, y) => { x = Math.round(x); y = Math.round(y); for (let j = 0; j < 8; j++) { const w = j < 2 ? 1 : j < 6 ? 3 : 2; for (let i = -w - 1; i <= w + 1; i++) ps(x + i, y - j, Math.abs(i) === w + 1 ? K : i < 0 ? hex('#e08a52') : hex('#b05a30')); } R.rect(x - 2, y - 9, x + 2, y - 8, K); ps(x - 1, y - 5, hex('#3a2010')); ps(x + 1, y - 5, hex('#3a2010')); };
// una lamparilla de aceite encendida en (x, y)
const jarraFija = (x, y, k) => { for (let j = 0; j < 8; j++) { const w = j < 2 ? 1 : j < 6 ? 3 : 2; for (let i = -w - 1; i <= w + 1; i++) R.pset(x + i, y - j, Math.abs(i) === w + 1 ? K : i < 0 ? hex(k % 2 ? '#e0b088' : '#e08a52') : hex(k % 2 ? '#b08a60' : '#b05a30')); } R.rect(x - 2, y - 9, x + 2, y - 8, K); };
const quinque = (x, y, t) => { x = Math.round(x); y = Math.round(y); R.rect(x - 4, y - 1, x + 3, y + 1, K); R.rect(x - 3, y - 1, x + 2, y, hex('#c87a3a')); const f = Math.sin(t * 17) > 0 ? 1 : 0; ps(x + 3, y - 2, AMS); ps(x + 3, y - 3, AM); ps(x + 3 + f, y - 4, BL); ps(x + 3, y - 5 - f, AM, 0.7); for (let a = 0; a < 6.28; a += 0.35) ps(x + 3 + Math.cos(a) * 7, y - 3 + Math.sin(a) * 5, AM, 0.18); };
// las golondrinas del fresco en «V» (las alas abiertas hacia arriba, sin cola cruzada)
const golondrinaV = (cx, cy, s, c1, c2) => {
  for (let i = 1; i <= 6 * s; i++) { const y = cy - Math.round(i * 0.7); for (const d of [-1, 1]) { ps(cx + d * i, y, c1); ps(cx + d * i, y + 1, i > 4 * s ? c2 : c1); } }
  R.rect(cx - 1, cy - 1, cx + 1, cy + 2, c1); ps(cx, cy + 1, hex('#c8442c')); ps(cx, cy + 3, c1);
};

// ── 1. el barco que navega y el primer penacho ──────────────────────────────────────────────────────────────
const P2 = en('santorini', .2355), P3 = en('santorini', .4960), P4 = en('santorini', .7290), P5 = en('akrotiri', 0), P6 = en('akrotiri', .2727), P7 = en('akrotiri', .5643), P8 = en('akrotiri', .7474), P9 = en('historiadores', 0), P10 = en('historiadores', .3245), P11 = en('historiadores', .5892);
const catastrofe = en('santorini', .1816);
const p1 = (t) => {
  const er = 0.02 + 0.2 * tramo(t, catastrofe - 0.2, catastrofe + 1.3), o = { encuadre: 'isla', camara: 'cerca', erupcion: er };
  T.santorini(R, t, o);
  const vuelve = t > catastrofe + 0.15;
  // el marinero de proa cuenta algo, y al oír el retumbo se vuelve hacia la isla
  R.actor(EL.atenienseAF, 104, 166, t, { dir: vuelve ? -1 : 1, habla: !vuelve && t > 2 && Math.sin(t * 8) > 0, sorpresa: vuelve, sonrisa: !vuelve });
  // el otro lleva una jarra a la popa de las tinajas, la deja y señala el penacho
  const u = tramo(t, 1.8, 4.6), mx = Math.round(lerp(140, 208, u));
  if (t < 4.9) { const r = R.actor(EL.ateniense2AF, mx, 166, t, { dir: 1, anda: u > 0 && u < 1, sostiene: true }); jarra(r.mano[0] + 1, r.mano[1] + 5); }
  else { R.actor(EL.ateniense2AF, 208, 166, t, { dir: vuelve ? -1 : 1, dedo: vuelve, sorpresa: vuelve && t < catastrofe + 0.9 }); jarra(228, 166); }
  // el remero de popa boga más deprisa al final
  R.actor(EL.viajeroAF, 60, 166, t, { dir: 1, quieto: false, dedo: vuelve && Math.sin(t * 6) > 0 });
  T.santoriniDelante(R, t, o);
};

// ── 2. el mapa del Mediterráneo, la chincheta y la lupa ──────────────────────────────────────────────────────
const SANTO = [196, 91], anillo = en('santorini', .3682), interior = en('santorini', .4479);
const p2 = (t) => {
  antigua(R, t, { encuadre: 'olimpia', camara: 'mapa', marca: null });
  const cae = tramo(t, P2 + 0.05, P2 + 0.5);
  if (cae > 0) chincheta(R, SANTO[0], SANTO[1], t, hex('#d83a2a'), { baja: cae, pulso: t < anillo - 0.8 });
  // la lupa entra desde abajo a la derecha y se para encima de la isla
  const v = tramo(t, anillo - 1.1, anillo - 0.05), e = v * v * (3 - 2 * v);
  if (v <= 0) return;
  const cx = Math.round(lerp(300, 194, e)), cy = Math.round(lerp(200, 88, e)), r = 27;
  // dentro del cristal, la isla aumentada vista desde arriba: el anillo de tierra (bancales, pueblos blancos y el
  // acantilado rojo y negro de dentro) alrededor del mar interior, el islote del volcán y el canal abierto al suroeste
  const brillo = tramo(t, interior - 0.2, interior + 0.6);
  for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) {
    if (i * i + j * j > r * r) continue;
    const x = cx + i, y = cy + j, a = Math.atan2(j, i), d = Math.hypot(i, j * 1.12);
    const ro = 21 + Math.sin(a * 3 + 0.4) * 1.6 + Math.sin(a * 7) * 0.6, ri = 12.5 + Math.sin(a * 2 + 1) * 1.4;
    const canal = Math.abs(((a - 2.45 + 9.42) % 6.283) - 3.14) > 2.93;
    let c;
    if (d > ro + 1.2 || (canal && d > ri)) { c = grad(x, y, cy - r, cy + r, [hex('#4a8ac4'), hex('#3a7ab8'), hex('#2e6aa8')]); if ((x * 3 + y * 7 + Math.floor(t * 4)) % 23 === 0) c = hex('#8ac0e4'); }
    else if (d > ro) c = hex('#eef6f4');
    else if (d > ri + 2.2) { const v = hh(x, y, 7), u = (d - ri) / (ro - ri); c = v < 0.16 ? hex('#7a8a3e') : u > 0.75 ? hex('#b89a62') : (Math.round(d * 2) % 3 === 0 ? hex('#a8884e') : hex('#cfae72')); if (u < 0.5 && hh(x >> 1, y >> 1, 9) < 0.22) c = (x + y) % 2 ? BL : hex('#e8e0d0'); }
    else if (d > ri) c = d > ri + 1.2 ? hex('#c8604a') : hex('#3a2a2a');
    else { c = grad(x, y, cy - 12, cy + 12, [hex('#2a5a98'), hex('#1e4a86')]); if ((x * 5 + y * 3 + Math.floor(t * 3)) % 19 === 0 || (brillo > 0 && Math.sin(x * 0.8 - y * 0.6 + t * 5) > 1.05 - brillo * 0.35)) c = hex('#7ab4e0'); }
    if (Math.hypot(i - 1, j + 1) < 3.2) c = Math.hypot(i - 1, j + 1) < 1.5 ? hex('#6a5a58') : hex('#3a3034');
    // el cristal: un tinte frío y un solo reflejo en media luna arriba a la izquierda
    if (d > r - 5 && d < r - 2.5 && a < -1.2 && a > -2.9) c = mez(c, BL, 0.6);
    ps(x, y, c);
  }
  // barquitos en el mar interior
  ps(cx - 6 + Math.round(Math.sin(t) * 2), cy + 5, BL); ps(cx + 7, cy - 4 + Math.round(Math.cos(t * 0.8)), BL);
  // el aro de latón y el mango de madera
  for (let a = 0; a < 6.283; a += 0.02) for (let w = 0; w < 3; w++) ps(cx + Math.cos(a) * (r + 1 + w), cy + Math.sin(a) * (r + 1 + w), w === 2 ? K : (Math.cos(a + 2.3) > 0.4 ? hex('#f4d890') : w ? hex('#a87a2a') : hex('#d8a848')));
  const h0 = [cx + 21, cy + 21], h1 = [cx + 44, cy + 44];
  for (let i = 0; i <= 26; i++) { const x = lerp(h0[0], h1[0], i / 26), y = lerp(h0[1], h1[1], i / 26); for (let s = -3; s <= 3; s++) ps(x + s * 0.7, y - s * 0.7, Math.abs(s) === 3 ? K : s < 0 ? hex('#a86a3a') : hex('#6a3a1a')); }
  T.brazo(R, cx + 84, cy + 98, cx + 48, cy + 46, '#4a6a8a', -1, { codo: [cx + 74, cy + 64] });
  if (v > 0.98) destello(cx - 14, cy - 15, 4, tramo(t, anillo, anillo + 0.5));
};

// ── 3. la isla en anillo: la barca que se va y la explosión ─────────────────────────────────────────────────
const explota = en('santorini', .6477);
const barca = (bx, t, fuerte, mira) => {
  bx = Math.round(bx); const y = 160;
  const rem = (k, x) => { const a = Math.sin(t * (fuerte ? 9 : 5) + k) * 0.6; const x1 = x + Math.cos(a + 1.9) * 14, y1 = y + 4 + Math.sin(a + 1.9) * 3; R.linea(x, y - 6, Math.round(x1), Math.round(y1), hex('#3a2010')); ps(x1, y1 + 1, BL, 0.8); };
  // los tres, sentados: asoman cabeza y hombros por encima de la borda
  R.actor(EL.atenienseAF, bx + 2, y + 6, t, { dir: mira ? -1 : 1, sorpresa: mira });
  R.actor(EL.ateniense2AF, bx + 22, y + 6, t, { dir: -1, sorpresa: mira, sonrisa: !mira });
  R.actor(EL.viajeroAF, bx + 42, y + 6, t, { dir: 1, habla: !mira && Math.sin(t * 7) > 0.3 });
  // la barca, por delante de ellos
  for (let i = -3; i <= 61; i++) { const cur = i < 4 ? (4 - i) * 0.9 : i > 54 ? (i - 54) * 0.9 : 0; for (let j = Math.round(y - 6 - cur); j <= y + 1 - Math.round(cur * 0.5); j++) ps(bx + i, j, j === Math.round(y - 6 - cur) ? hex('#c8a060') : j > y - 2 ? hex('#4a2a14') : (i + j) % 7 === 0 ? hex('#5a3418') : hex('#7a4a26')); }
  R.rect(bx + 1, y - 3, bx + 57, y - 3, hex('#c8442c')); for (let i = 4; i < 56; i += 6) ps(bx + i, y - 4, hex('#f4ead2'));
  rem(0, bx + 12); rem(2, bx + 32); rem(4, bx + 52);
  for (let i = 1; i < 30; i += 2) ps(bx - 4 - i, y + 1 + (i % 4 > 1 ? 1 : 0), hex('#e8f4f4'), 0.8 - i * 0.025);
};
const p3 = (t) => {
  const er = t < explota - 0.15 ? 0.02 : 0.08 + 0.3 * tramo(t, explota - 0.15, P4 + 0.5), o = { encuadre: 'isla', camara: 'general', erupcion: er };
  T.santorini(R, t, o);
  const mira = t > explota + 0.1, bx = 140 + (t - P3) * 8 + Math.max(0, t - explota) * 14;
  if (bx < 330) barca(bx, t, mira, mira && t < explota + 1.2);
  T.santoriniDelante(R, t, o);
  if (t > explota && t < explota + 0.25) for (let y = 0; y < 180; y += 2) for (let x = (y >> 1) & 1; x < 320; x += 2) ps(x, y, hex('#fff0c0'), 0.25);   // el fogonazo
};

// ── 4. desde lejos: el pastor, las cabras y el hundimiento ──────────────────────────────────────────────────
const hunde = en('santorini', .9206), senala = en('santorini', .759);
const P4C = { cielo: ['#4a3e4c', '#6a5258', '#8a6660', '#ac7e66', '#cc9a72', '#e2b884'].map(hex), mar: ['#5a6a70', '#3e5866', '#2e4a5a', '#24404e'].map(hex),
  isla: hex('#7e7076'), islaL: hex('#aa9a9a'), islaS: hex('#5a4e56'), hierba: ['#4e5a2a', '#6a7434', '#8a8a40', '#a8a052', '#c4b468'].map(hex), roca: ['#4a4238', '#6a6052', '#8a806c', '#a89c84'].map(hex),
  ceniza: [hex('#3e383c'), hex('#605658'), hex('#8a7e7a')], nubes: [hex('#8a6e66'), hex('#a8887a'), hex('#c8a68e')] };
const meseta = (x) => x < 138 ? 150 : 150 + (x - 138) * 0.62;
const p4fijo = () => {
  for (let y = 0; y < 93; y++) for (let x = 0; x < 320; x++) R.pset(x, y, grad(x, y, 0, 92, P4C.cielo));
  for (let y = 93; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, grad(x, y, 93, 175, P4C.mar));
  // otra isla, lejos a la izquierda, azulada
  for (let x = 0; x < 70; x++) { const hgt = Math.round(7 + Math.sin(x * 0.09) * 4 - x * 0.08); for (let y = 92 - hgt; y <= 92; y++) R.pset(x, y, y === 92 - hgt ? hex('#9a94a4') : hex('#80809a')); }
  // las rocas de abajo a la derecha, con su espuma
  for (let x = 236; x < 320; x++) { const top = Math.round(166 - Math.sin((x - 236) * 0.07) * 8 - hh(x >> 2, 0, 41) * 3); for (let y = top; y < 180; y++) R.pset(x, y, rampa(P4C.roca, (y - top) < 2 ? 3 : 1 + hh(x >> 1, y >> 1, 42) * 1.6 - (x - 236) * 0.004)); }
  // la meseta: hierba seca de verano, piedras, flores
  for (let x = 0; x < 200; x++) { const top = Math.round(meseta(x)); for (let y = top; y < 180; y++) { const v = hh(x, y, 43), fila = (y - top); let c = rampa(P4C.hierba, 3 - fila * 0.06 + (v - 0.5) * 1.8 - (x > 150 ? 1 : 0)); if (v > 0.985) c = hex('#e8d070'); else if (v > 0.975) c = hex('#d86a5a'); if (fila === 0) c = P4C.hierba[4]; R.pset(x, y, c); } }
  for (const [px, py, w] of [[12, 166, 9], [62, 172, 7], [132, 170, 10], [170, 176, 8], [96, 160, 5]]) for (let j = 0; j < w * 0.6; j++) for (let i = -w + j; i <= w - j; i++) R.pset(px + i, py - j, rampa(P4C.roca, 1 + (j > w * 0.35 ? 1.3 : 0) + (i < 0 ? 0.6 : 0) + hh(px + i, j, 44) * 0.6));
  // el altar de la cumbre con sus cuernos de consagración, de piedra clara
  R.rect(118, 140, 138, 150, K); R.rect(119, 141, 137, 150, hex('#d8ccb4')); R.rect(119, 141, 137, 142, hex('#f0e8d4')); R.rect(119, 148, 137, 150, hex('#b0a088'));
  for (const cx of [123, 133]) { R.rect(cx - 3, 134, cx - 2, 140, K); R.rect(cx + 2, 134, cx + 3, 140, K); R.rect(cx - 3, 139, cx + 3, 140, K); R.rect(cx - 2, 135, cx - 2, 139, hex('#f0e8d4')); R.rect(cx + 2, 135, cx + 2, 139, hex('#f0e8d4')); }
};
const cabra = (x, suelo, t, dir, corre, k) => {
  x = Math.round(x); const y = suelo - 6, f = corre ? Math.floor(t * 10 + k) % 2 : 0, come = !corre && Math.sin(t * 1.3 + k * 2) > 0.2;
  R.rect(x - 4, y, x + 4, y + 3, K); R.rect(x - 3, y + 1, x + 3, y + 2, k % 2 ? hex('#f0e8dc') : hex('#8a6a4a'));
  for (const [lx, d] of [[-3, f], [-1, -f], [2, f], [3, -f]]) R.rect(x + lx + d, y + 4, x + lx + d, y + 6, K);
  const hx = x + dir * 5, hy = come ? y + 3 : y - 1; R.rect(hx - 1, hy - 1, hx + 1, hy + 1, K); ps(hx, hy, k % 2 ? hex('#f0e8dc') : hex('#8a6a4a')); ps(hx - dir, hy - 2, K); ps(hx - dir * 2, hy - 3, K);
  ps(x - dir * 5, y, K); R.rect(x - 5, suelo + 1, x + 5, suelo + 1, mez(P4C.hierba[1], K, 0.4));
};
const p4 = (t) => {
  fijo('p4', p4fijo);
  const c = tramo(t, hunde - 0.2, hunde + 1.4), cc = c * c * (3 - 2 * c);
  // el sol apagado detrás de la ceniza
  for (let j = -6; j <= 6; j++) for (let i = -6; i <= 6; i++) if (i * i + j * j <= 36) ps(232 + i, 70 + j, hex('#f0a860'), 0.55);
  // nubes de tres tonos a tres velocidades
  for (const [k, y, w, v] of [[0, 52, 26, 3], [1, 66, 34, 5], [2, 44, 18, 2], [3, 78, 40, 8]]) nube3(((k * 97 + t * v) % 380) - 30, y, w, P4C.nubes, 275);
  // la isla en el horizonte, gris de ceniza, con sus crestas, sus pueblos claros y su sombra: los dos flancos quedan
  // y el centro se hunde
  const hIsla = (x) => { if (x < 96 || x > 260) return 0; const l = Math.max(0, 15 - Math.abs(x - 130) * 0.42) + Math.sin(x * 0.5) * 0.8, r = Math.max(0, 13 - Math.abs(x - 226) * 0.42) + Math.sin(x * 0.6) * 0.7, m = Math.max(0, 26 - Math.abs(x - 177) * 1.05) * (1 - cc); return Math.max(l, r, m, x < 158 || x > 198 ? 3 : 3 * (1 - cc)); };
  for (let x = 92; x < 264; x++) { const hgt = Math.round(hIsla(x)); for (let y = 92 - hgt; y <= 92; y++) { const fila = y - (92 - hgt); let c = fila === 0 ? P4C.islaL : (x % 7 === 0 && fila > 2) ? P4C.islaS : fila < 3 && (x + y) % 3 ? P4C.islaL : P4C.isla; if (fila > 1 && hh(x >> 1, y >> 1, 52) > 0.9 && y < 91) c = hex('#d8d0c8'); if (x > 177 + (1 - cc) * 4) c = mez(c, K, 0.18); ps(x, y, c); } }
  // la columna de ceniza, ancha arriba, con brasas y rayos
  const base = Math.round(92 - 21 * (1 - cc)) + 2, top = 30;
  for (let y = base; y > top; y -= 3) { const u = (base - y) / (base - top), rr = 5 + u * 13, ph = (y + t * 14) * 0.25; for (let k = -1; k <= 1; k++) { const x = 177 + k * rr * 0.55 + Math.sin(ph + k) * 2, r2 = rr * 0.62; for (let j = -r2; j <= r2; j++) for (let i = -r2; i <= r2; i++) if (i * i + j * j <= r2 * r2) { const sh = (i + j) / r2; ps(x + i, y + j, sh < -0.5 ? P4C.ceniza[2] : sh > 0.45 ? P4C.ceniza[0] : P4C.ceniza[1]); } } }
  for (let k = 0; k < 10; k++) { const u = ((t * 0.7 + k * 0.1) % 1), x = 177 + Math.sin(k * 3.1) * 8 * u, y = base - u * 26; ps(x, y, u < 0.5 ? hex('#ff9a3a') : hex('#c8442c')); }
  // el paraguas que se abre hacia el este (sin entrar en la esquina de Atom)
  const ab = 0.7 + 0.3 * tramo(t, P4, P5);
  for (let k = 0; k < 11; k++) { const x = 177 + (k - 4) * 12 * ab + Math.sin(t * 0.6 + k) * 2, y = 30 + Math.sin(k * 1.3) * 4; if (x > 90 && x < 262) nube3(x, y, 20 + (k % 3) * 4, P4C.ceniza, 268); }
  // la cortina de ceniza que cae al mar, a la derecha
  for (let k = 0; k < 120; k++) { const x0 = 200 + hh(k, 1, 45) * 64, y = 40 + ((hh(k, 2, 45) * 52 + t * 9) % 52); ps(x0 + (y - 40) * 0.25, y, P4C.ceniza[1], 0.5); }
  // el rayo dentro de la columna
  if ((t * 1.3) % 1 < 0.08) { let x = 172 + hh(Math.floor(t * 1.3), 0, 46) * 10; for (let y = 36; y < 70; y++) { x += (hh(y, Math.floor(t * 1.3), 47) - 0.5) * 3; ps(x, y, y % 5 ? AM : BL); } }
  // el reflejo rojo en el mar, las ondas y los barcos que huyen
  for (let y = 95; y < 128; y += 2) { const w = 6 - (y - 95) * 0.1, x = 177 + Math.sin(y * 0.8 + t * 3) * 2; for (let i = -w; i <= w; i += 2) ps(x + i, y, hex('#e08a4a'), 0.45); }
  // el mar picado: rayas de ola claras y oscuras que se mueven, más largas cuanto más cerca, y el brillo del cielo
  for (let k = 0; k < 170; k++) { const y = 94 + Math.floor(hh(k, 4, 48) ** 0.8 * 84), lejos = 1 - (y - 94) / 86, l = Math.round(2 + (1 - lejos) * 6), x = ((hh(k, 3, 48) * 360 + t * (2 + (1 - lejos) * 8) * (k % 2 ? 1 : -0.5)) % 360) - 20; if (y >= meseta(x) - 1 && x < 238) continue; for (let i = 0; i < l; i++) if (y < meseta(x + i) - 1 || x + i >= 238) ps(x + i, y, k % 3 ? hex('#7e9aa4') : hex('#1e3442'), k % 3 ? 0.8 : 0.6); }
  for (let y = 93; y < 100; y++) for (let x = 0; x < 320; x += 2) if ((x + y) % 4 === 0) ps(x, y, hex('#c8a888'), 0.35 - (y - 93) * 0.04);

  for (const [k, x0, y0, d, v] of [[0, 150, 104, -1, 3], [1, 214, 108, 1, 4], [2, 238, 100, 1, 2.5], [3, 120, 114, -1, 4.5]]) barquito(x0 + d * v * (t - P4), y0, d, t, k);
  // el vapor del centro hundido y la ola que corre por el mar
  if (c > 0) { const vb = Math.min(1, c * 1.6); for (let k = 0; k < 9; k++) { const u = ((t - hunde) * 0.35 + k / 9) % 1, x = 160 + (k % 5) * 8 + Math.sin(k + t) * 2, y = 90 - u * 26 * vb; nube3(x, y, (7 + u * 9) * vb, [hex('#b8b4b4'), hex('#dcd8d4'), hex('#fbf8f4')], 268); }
    for (let k = 0; k < 14; k++) { const u = (t * 0.6 + k / 14) % 1, x = 168 + hh(k, 5, 49) * 18 + u * 6, y = 92 - u * 22; ps(x, y, BL, 0.75 * (1 - u)); ps(x + 1, y, BL, 0.5 * (1 - u)); }
    const rw = (t - hunde) * 26; if (rw > 0) for (let a = 0; a < Math.PI; a += 0.012) { const x = 177 + Math.cos(a) * rw, y = 93 + Math.sin(a) * rw * 0.16; if (y < meseta(x) - 1 && x > 0 && x < 320 && hh(Math.round(a * 300), 0, 50) > 0.25) { ps(x, y, BL); ps(x, y + 1, hex('#bcd4da')); } } }
  // una bandada que huye hacia la izquierda
  for (let k = 0; k < 6; k++) ave(((260 - (t - P4) * 22 - k * 9) % 330 + 330) % 330, 96 - (k % 3) * 4 - (t - P4) * 1.5, t, hex('#2a2228'), k);
  // el olivo de la izquierda, retorcido, con la copa plateada en bolas que se mecen
  for (let y = 104; y <= 150; y++) { const w = y > 140 ? 4 + (y - 140) * 0.3 : 3, x = 14 + Math.round(Math.sin(y * 0.12) * 2); for (let i = -w; i <= w; i++) ps(x + i, y, Math.abs(i) >= w - 0.5 ? K : i < 0 ? hex('#7a6044') : hex('#4a3624')); }
  R.linea(15, 112, 30, 100, hex('#4a3624')); R.linea(15, 113, 30, 101, hex('#4a3624')); R.linea(13, 118, 2, 104, hex('#4a3624'));
  for (let k = 0; k < 14; k++) { const x = 2 + hh(k, 0, 53) * 40 + Math.sin(t * 1.4 + k) * 1.2, y = 82 + hh(k, 1, 53) * 26, r = 5 + hh(k, 2, 53) * 4; for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j * 1.3 <= r * r) { const v = hh(Math.round(x + i), Math.round(y + j), 54); ps(x + i, y + j, (i + j) / r > 0.7 ? hex('#3e4e2e') : v < 0.15 ? hex('#4e5e36') : (i + j) / r < -0.6 || v > 0.85 ? hex('#b4bc94') : hex('#7a8a5e')); } }
  // el pastor señala la isla; con el hundimiento se lleva las manos arriba
  const hab = t < senala; R.actor(EL.atenienseAF, 86, 150, t, { dir: 1, habla: hab && Math.sin(t * 7) > 0, dedo: !hab && t < hunde, sorpresa: t > hunde, brazos: t > hunde + 0.2 && t < hunde + 1.6 });
  // las cabras pastan y, con el estruendo, corren a la izquierda
  for (const [k, x0, s] of [[0, 34, 152], [1, 58, 158], [2, 114, 164], [3, 150, 160]]) { const corre = t > hunde + 0.3, x = corre ? x0 - (t - hunde - 0.3) * 30 : x0; if (x > -10) cabra(x, s, t, corre ? -1 : (k % 2 ? 1 : -1), corre, k); }
  // matas de hierba que se mecen por delante
  for (let k = 0; k < 8; k++) { const x = 6 + k * 24, b = 179; for (let j = 0; j < 6; j++) ps(x + Math.round(Math.sin(t * 2 + k) * j * 0.3), b - j, P4C.hierba[j > 3 ? 4 : 2]); }
};

// ── 5. Akrotiri en 1967: llega Marinatos y empiezan a cavar ─────────────────────────────────────────────────
const marinatos = en('akrotiri', .1456), cavar = en('akrotiri', .1914), encuentra = en('akrotiri', .2587);
const p5 = (t) => {
  const o = { encuadre: 'akrotiri', camara: 'general', fresco: 0.05 };
  T.santorini(R, t, o);
  // la excavadora cruza con su capazo de ceniza hacia la carretilla
  const w = tramo(t, P5 + 0.4, P5 + 4.6), ex = Math.round(lerp(196, 92, w)); R.actor(EL.excavadoraAF, ex, 156, t, { dir: -1, anda: w > 0 && w < 1, sonrisa: w >= 1 });
  // Marinatos entra, saluda, y en «digging» señala el montón de ceniza
  const u = tramo(t, P5 + 0.2, marinatos - 0.4), mx = Math.round(lerp(10, 58, u));
  R.actor(EL.marinatosAF, mx, 156, t, { dir: 1, anda: u > 0 && u < 1, habla: t > marinatos && t < cavar && Math.sin(t * 8) > 0, dedo: t > cavar, sonrisa: t > encuentra });
  // el excavador cava: la pala sube y baja y la ceniza salta; en «found» da con algo
  const golpe = t > cavar && Math.floor((t - cavar) * 2.2) % 2 === 0, halla = t > encuentra;
  R.actor(EL.excavadorAF, 146, 156, t, { dir: -1, salto: golpe && !halla ? 1 : 0, sostiene: t > cavar && !halla && !golpe ? [140, 138] : false, dedo: halla && t < encuentra + 0.25, sorpresa: halla, quieto: false });
  if (t > cavar && !halla) for (let k = 0; k < 6; k++) { const ph = ((t - cavar) * 2.2 + k * 0.17) % 1; ps(140 - ph * 10 - k, 150 - Math.sin(ph * Math.PI) * 9, hex('#d8d0c4'), 1 - ph); }
  if (halla) destello(136, 150, 4, tramo(t, encuentra, encuentra + 0.5));
  T.santoriniDelante(R, t, o);
};

// ── 6. la ladera cortada: el pozo, el tejado y la ciudad entera bajo la ceniza ──────────────────────────────
const ceniza = en('akrotiri', .2999), ciudad = en('akrotiri', .3350), creta = en('akrotiri', .4469), dos = en('akrotiri', .5092), tres = en('akrotiri', .5367);
const ESTR = (x) => [52, 58 + Math.round(Math.sin(x * 0.05) * 2), 104 + Math.round(Math.sin(x * 0.04 + 1) * 3), 134 + Math.round(Math.sin(x * 0.06 + 2) * 2), 172];
// [x0, x1, techo, pisos, en ruina]: la de dos pisos (1) y la de tres (2) son las que destellan
const CASAS = [[6, 70, 106, 3, true], [76, 118, 128, 2, false], [124, 192, 104, 3, false], [198, 242, 128, 2, false], [248, 312, 110, 3, true]];
// mampostería de piedras irregulares con su mortero, luz arriba a la izquierda
const mamposteria = (x0, y0, x1, y1, semilla, pal, mortero, g = 1) => {
  let y = y0, fila = 0;
  while (y <= y1) { const alto = Math.round((3 + Math.floor(hh(fila, 0, semilla) * 3)) * g); let x = x0 - Math.floor(hh(fila, 1, semilla) * 6 * g), k = 0;
    while (x <= x1) { const w = Math.round((4 + Math.floor(hh(fila, k, semilla + 1) * 7)) * g * (0.7 + hh(fila, k, semilla + 4) * 0.8)), c = pal[Math.floor(hh(fila, k, semilla + 2) * pal.length)];
      for (let j = 0; j < alto; j++) for (let i = 0; i < w; i++) { const X = x + i, Y = y + j; if (X < x0 || X > x1 || Y > y1) continue; let cc = c; if (j === alto - 1 || i === w - 1 || ((j === 0 || j === alto - 2) && (i === 0 || i === w - 2))) cc = mortero; else if (j === 0 || i === 0) cc = mez(c, BL, 0.22); else if (hh(X, Y, semilla + 3) < 0.1) cc = mez(c, K, 0.15); R.pset(X, Y, cc); }
      x += w; k++; }
    y += alto; fila++; }
};
const p6fijo = () => {
  const cielo = ['#5a9ad8', '#78b2e2', '#98c8ea', '#bcdcf0'].map(hex);
  for (let y = 0; y < 47; y++) for (let x = 0; x < 320; x++) R.pset(x, y, grad(x, y, 0, 46, cielo));
  // lomas lejanas con olivos y el mar a la derecha
  for (let x = 0; x < 320; x++) { const top = Math.round(38 - Math.sin(x * 0.02 + 1) * 4 - Math.sin(x * 0.07) * 1.5); for (let y = top; y < 47; y++) R.pset(x, y, x > 250 ? (y < 42 ? hex('#5a8ab8') : hex('#4a7aa8')) : y === top ? hex('#b8b090') : (hh(x >> 1, y >> 1, 60) < 0.12 ? hex('#7a8a52') : hex('#a09878'))); }
  for (const ox of [22, 54, 96, 232]) for (let j = -3; j <= 3; j++) for (let i = -4; i <= 4; i++) if (i * i + j * j * 2 <= 16) R.pset(ox + i, 40 + j - Math.round(Math.sin(ox) * 2), (i + j) > 1 ? hex('#5a6a3a') : hex('#8a9a62'));
  // la superficie: tierra, matas y piedras
  for (let x = 0; x < 320; x++) for (let y = 47; y < 53; y++) R.pset(x, y, y === 47 ? hex('#c8b47a') : hh(x, y, 61) < 0.25 ? hex('#7a7a3a') : hh(x, y, 69) < 0.1 ? hex('#d8c89a') : hex('#a88a5a'));
  // las capas: tierra, pómez blanca, ceniza rosa y ceniza gris, con sus piedras, sus vetas y sus lentes
  const capas = [['#6a4a30', '#7a5a3a', '#8a6a48'], ['#e4dccb', '#efe9dc', '#d4cab6'], ['#d8b8a6', '#e6c8b6', '#c4a492'], ['#a49c92', '#b4aca0', '#8e867c']].map((q) => q.map(hex));
  for (let x = 0; x < 320; x++) { const e = ESTR(x); for (let y = 53; y < 180; y++) { const k = y < e[1] ? 0 : y < e[2] ? 1 : y < e[3] ? 2 : 3, v = hh(x, y, 62 + k); let c = capas[k][v < 0.55 ? 0 : v < 0.85 ? 1 : 2];
    if (y === e[1] || y === e[2] || y === e[3]) c = mez(c, K, 0.3);
    if (k === 1 && Math.abs(y - (78 + Math.sin(x * 0.03) * 5)) < 1) c = mez(c, hex('#c8b89c'), 0.7);   // una veta de pómez gruesa
    if (k === 2 && Math.abs(y - (120 + Math.sin(x * 0.05 + 2) * 3)) < 1) c = hex('#b08a7a');
    if (k === 3 && Math.abs(y - (150 + Math.sin(x * 0.04) * 4)) < 1 && x % 3) c = hex('#7a7268');
    if (y >= 172) c = (x + (y >> 1)) % 9 === 0 ? hex('#7a6e60') : hex('#9a8e7e'); R.pset(x, y, c); } }
  // piedras de pómez y lapilli sueltos
  for (let k = 0; k < 150; k++) { const x = Math.floor(hh(k, 0, 65) * 320), y = 60 + Math.floor(hh(k, 1, 65) * 110), r = 1 + Math.floor(hh(k, 2, 65) * 2.4), e = ESTR(x), cap = y < e[2] ? 1 : y < e[3] ? 2 : 3; for (let j = -r; j <= r; j++) for (let i = -r - 1; i <= r + 1; i++) if (i * i * 0.6 + j * j <= r * r) R.pset(x + i, y + j, j < 0 && i < 0 ? (cap === 1 ? hex('#fbf8f0') : hex('#d0c8bc')) : cap === 1 ? hex('#c8bca6') : cap === 2 ? hex('#a07a6a') : hex('#6e665e')); }
  // raíces bajo la tierra
  for (let k = 0; k < 14; k++) { let x = 10 + k * 23; for (let i = 0; i < 7; i++) { R.pset(Math.round(x), 53 + i, hex('#4a3020')); x += hh(k, i, 68) - 0.5; } }
};
// las casas, en su propio búfer: la escena las mezcla con la ceniza según lo que se ha destapado
const pintaCasas = () => {
  const pied = ['#c8b49a', '#b09a80', '#d8c8ae', '#a08a70', '#bca48a'].map(hex), mortero = hex('#7a6a58'), viga = hex('#6a4a2a'), vigaL = hex('#9a7040'), hueco = hex('#2a2028'), ash = hex('#d8d0c2');
  for (const [k, [x0, x1, top, pisos, ruina]] of CASAS.entries()) {
    const techo = (x) => ruina ? top + Math.floor(hh(x >> 1, k, 72) * 4) + Math.max(0, Math.round(Math.sin((x - x0) * 0.21 + k) * 5)) : top;
    mamposteria(x0, top - 2, x1, 171, 74 + k * 5, pied, mortero);
    for (let x = x0; x <= x1; x++) for (let y = top - 3; y < techo(x); y++) R.pset(x, y, 0);   // la ruina se lleva el borde de arriba
    // las esquinas de sillares grandes
    for (const cx of [x0, x1 - 4]) for (let y = techo(cx); y < 172; y++) for (let i = 0; i < 5; i++) { const b = Math.floor((y - top) / 6) % 2; R.pset(cx + i, y, (y - top) % 6 === 5 ? mortero : i === 0 && cx === x0 ? hex('#ece0c8') : b ? hex('#dccab0') : hex('#cbb898')); }
    for (let y = top; y < 172; y++) { if (R.pget(x0, y)) R.pset(x0, y, K); if (R.pget(x1, y)) R.pset(x1, y, K); }
    const alto = (172 - top) / pisos;
    for (let p = 1; p < pisos; p++) { const y = Math.round(172 - alto * p); for (let x = x0; x <= x1; x++) if (R.pget(x, y - 1)) { R.pset(x, y - 1, vigaL); R.pset(x, y, viga); R.pset(x, y + 1, viga); } for (let x = x0 + 2; x < x1; x += 5) if (R.pget(x, y)) R.pset(x, y, hex('#3a2410')); }
    if (!ruina) { R.rect(x0 - 1, top - 3, x1 + 1, top - 1, viga); R.rect(x0 - 1, top - 3, x1 + 1, top - 3, vigaL); }
    // la planta baja: vanos anchos entre pilares, con tinajas dentro y la ceniza que entra
    for (let wx = x0 + 7; wx + 12 < x1 - 4; wx += 17) { const yb = 171, yt = Math.round(171 - alto * 0.62); R.rect(wx - 2, yt - 2, wx + 12, yt - 1, viga); R.rect(wx - 2, yt - 2, wx + 12, yt - 2, vigaL); R.rect(wx, yt, wx + 10, yb, hueco); for (const jx of [wx + 3, wx + 7]) { R.rect(jx - 1, yb - 7, jx + 1, yb, hex('#b05a30')); R.pset(jx - 1, yb - 7, hex('#e08a52')); R.pset(jx, yb - 8, K); } for (let i = 0; i <= 10; i++) for (let j = 0; j < 3 + (i % 4 === 0 ? 1 : 0); j++) R.pset(wx + i, yb - j, ash); }
    // los pisos de arriba: ventanas con marco de madera, alguna medio llena de ceniza
    for (let p = 1; p < pisos; p++) { const yb = Math.round(172 - alto * p) - 4, yt = yb - 9; for (let wx = x0 + 9 + (p % 2) * 6; wx + 8 < x1 - 5; wx += 22) { if (yt < techo(wx) + 2) continue; R.rect(wx - 1, yt - 1, wx + 8, yb + 1, vigaL); R.rect(wx, yt, wx + 7, yb, hueco); R.rect(wx + 3, yt, wx + 4, yb, viga); for (let i = 0; i < 8; i++) for (let j = 0; j < 2 + (i % 3); j++) R.pset(wx + i, yb - j, ash); } }
  }
  // la escalera de piedra de la casa del centro y los cuernos de consagración en su azotea
  for (let i = 0; i < 12; i++) { R.rect(190 - i * 2, 171 - i * 4, 195 - i * 2, 172 - i * 4, hex('#e8dcc4')); R.rect(190 - i * 2, 173 - i * 4, 195 - i * 2, 173 - i * 4, hex('#9a8a70')); }
  for (const cx of [146, 170]) { R.rect(cx - 4, 92, cx - 2, 99, BL); R.rect(cx + 2, 92, cx + 4, 99, BL); R.rect(cx - 4, 98, cx + 4, 99, BL); R.rect(cx - 5, 100, cx + 5, 101, hex('#9a8a70')); R.pset(cx - 4, 92, K); R.pset(cx + 4, 92, K); }
  // un trozo de fresco con golondrinas en el piso alto de la derecha
  R.rect(276, 124, 300, 136, hex('#f0e8d6')); for (let i = 0; i < 24; i += 2) R.pset(276 + i, 133 + Math.round(Math.sin(i * 0.5) * 1.5), hex('#3a7ac8')); golondrinaV(284, 129, 0.6, hex('#1e2a4a'), hex('#3a5a8a')); golondrinaV(293, 128, 0.6, hex('#1e2a4a'), hex('#3a5a8a'));
};
const contorno = (k, c) => { const [x0, x1, top] = CASAS[k]; for (let x = x0 - 2; x <= x1 + 2; x++) { ps(x, top - 5, c); ps(x, 173, c); } for (let y = top - 5; y <= 173; y++) { ps(x0 - 2, y, c); ps(x1 + 2, y, c); } };
const p6 = (t) => {
  fijo('p6', p6fijo);
  const casas = capa('casas', pintaCasas);
  // el pozo que baja desde la superficie hasta el tejado de la casa de dos pisos
  const fondo = Math.round(lerp(53, 126, tramo(t, P6 + 0.1, ceniza)));
  for (let y = 53; y <= fondo; y++) for (let x = 204; x <= 226; x++) ps(x, y, x < 207 ? hex('#4a3e38') : x > 223 ? hex('#7a6c60') : hh(x, y, 71) < 0.1 ? hex('#6e6258') : hex('#5e5248'));
  for (let y = 56; y <= fondo; y += 5) { R.rect(208, y, 222, y, hex('#9a7040')); } R.rect(208, 54, 208, fondo, hex('#6a4a2a')); R.rect(222, 54, 222, fondo, hex('#6a4a2a'));
  // la ciudad aparece desde el pozo hacia los lados
  const u = tramo(t, ceniza + 0.1, ciudad + 1.4), frente = u * 300;
  if (u > 0) for (let y = 88; y < 176; y++) for (let x = 0; x < 320; x++) { const c = casas[y * 320 + x]; if (!c) continue; const d = Math.hypot(x - 215, (y - 130) * 1.6), a = (frente - d) / 40; if (a > bay(x, y)) R.pset(x, y, a < 0.4 ? mez(c, hex('#d8d0c2'), 0.5) : c); }
  if (fondo >= 126) for (let x = 208; x <= 222; x++) ps(x, 126, hex('#f0e0b0'));
  // en «Minoan Crete», los cuernos brillan; en «two» y «three», las casas de dos y de tres pisos
  destello(146, 90, 5, tramo(t, creta, creta + 0.7)); destello(170, 90, 5, tramo(t, creta + 0.15, creta + 0.85));
  if (t > dos && t < tres && Math.floor(t * 8) % 2 === 0) contorno(1, AM);
  if (t > tres && Math.floor(t * 8) % 2 === 0) contorno(2, AM);
  // arriba: el trípode con la polea y el cubo, y los tres excavadores
  R.linea(206, 50, 215, 26, hex('#5a3a1e')); R.linea(224, 50, 215, 26, hex('#5a3a1e')); R.linea(215, 50, 215, 26, hex('#7a5a30'));
  const cubo = Math.round(lerp(30, Math.max(56, fondo - 6), (Math.sin(t * 1.4) + 1) / 2)); R.linea(215, 27, 215, cubo, hex('#c8b48a')); if (cubo < 47 || cubo > 53) { R.rect(212, cubo, 218, cubo + 5, K); R.rect(213, cubo + 1, 217, cubo + 4, hex('#3a3a3a')); }
  const pica = Math.floor((t - P6) * 2.4) % 2 === 0 && t < ceniza;
  R.actor(EL.excavadorAF, 186, 49, t, { dir: 1, salto: pica ? 1 : 0, sorpresa: t > ceniza && t < ceniza + 1.2, sonrisa: t > ceniza + 1.2 });
  R.actor(EL.marinatosAF, 236, 49, t, { dir: -1, dedo: t > ciudad && t < creta + 0.8, sorpresa: t > ceniza + 0.2 && t < ciudad, sonrisa: t > ciudad, habla: t > dos && Math.sin(t * 8) > 0 });
  const w = tramo(t, P6 + 0.3, P6 + 4.2); R.actor(EL.excavadoraAF, Math.round(lerp(60, 160, w)), 49, t, { dir: 1, anda: w > 0 && w < 1, sonrisa: w >= 1 });
  // golondrinas que cruzan el cielo y la hierba de la superficie
  for (let k = 0; k < 3; k++) ave(((t - P6) * 28 + k * 40) % 360 - 20, 30 + k * 4, t, hex('#2a2a3a'), k);
  for (let k = 0; k < 20; k++) { const x = 6 + k * 16 + (k % 3); if (x > 180 && x < 256) continue; for (let j = 0; j < 4; j++) ps(x + Math.round(Math.sin(t * 2 + k) * j * 0.3), 47 - j, j > 2 ? hex('#c8b45a') : hex('#8a8a3a')); }
};

// ── 7. el fresco: barcos, delfines y golondrinas ────────────────────────────────────────────────────────────
const barcos = en('akrotiri', .6338), delfines = en('akrotiri', .6694), golondrinas = en('akrotiri', .7037);
const p7 = (t) => {
  const o = { encuadre: 'akrotiri', camara: 'cerca', limpio: 0.32 + 0.66 * tramo(t, P7 + 0.1, barcos - 0.1) };
  T.santorini(R, t, o);
  // las golondrinas del fresco, rehechas en «V» (el decorado las pinta en «X»), solo donde la ceniza ya se ha quitado
  for (const [cx, cy] of SW) {
    const crema = (x, y) => { const [r, g, b] = RGB(R.pget(x, y)); return r > 196 && g > 186 && b > 160; };
    if (!crema(cx + 12, cy - 6) || !crema(cx + 12, cy + 7) || !crema(cx - 12, cy)) continue;
    for (let j = -8; j <= 8; j++) { const ref = R.pget(cx - 12, cy + j), refD = R.pget(cx + 12, cy + j); for (let i = -11; i <= 11; i++) { const [r, g, b] = RGB(R.pget(cx + i, cy + j)); if (!(r > 196 && g > 186 && b > 160)) R.pset(cx + i, cy + j, i < 0 ? ref : refD); } }
    golondrinaV(cx, cy + 2, 1.3, hex('#1e2a4a'), hex('#3a5a8a'));
  }
  T.santoriniDelante(R, t, o);
  for (const [x, y, k] of BARCOS) destello(x, y, 5, tramo(t, barcos + k * 0.12, barcos + 0.6 + k * 0.12));
  for (const [x, y, k] of DELFINES) destello(x, y, 4, tramo(t, delfines + k * 0.1, delfines + 0.55 + k * 0.1));
  for (const [x, y] of SW) destello(x + 1, y - 5, 4, tramo(t, golondrinas + (x % 3) * 0.08, golondrinas + 0.55 + (x % 3) * 0.08));
};
const SW = [[75, 38], [134, 44], [154, 45], [172, 38], [192, 44]];
const BARCOS = [[100, 90, 0], [225, 86, 1]], DELFINES = [[38, 101, 0], [158, 89, 1], [287, 95, 2]];

// ── 8. el almacén vacío con las tinajas ─────────────────────────────────────────────────────────────────────
const nadie = en('akrotiri', .8684), atiempo = en('akrotiri', .9545);
const TINAJAS = [28, 58, 88, 118, 148, 178, 208];
const p8fijo = () => {
  // la pared de mampostería con su entramado de madera (como en Akrotiri), más oscura arriba
  mamposteria(0, 0, 319, 151, 80, ['#b8a488', '#a08c72', '#c8b698', '#9a8670', '#ac9878', '#8e7e6a', '#c4ae8c'].map(hex), hex('#5e5242'), 1.8);
  for (let y = 0; y < 152; y++) for (let x = 0; x < 320; x++) { const sombra = y < 30 ? 0.45 - y * 0.012 : 0; const esq = Math.max(0, Math.min(1, (x - 250) / 40)) * Math.max(0, Math.min(1, (60 - y) / 30)) * 0.5; if (sombra + esq > 0) R.pset(x, y, mez(R.pget(x, y), hex('#5a4a3e'), Math.min(0.7, sombra + esq))); }
  // el techo roto: por el hueco se ve la lona de la excavación con la luz detrás
  for (let x = 176; x < 262; x++) { const fondo = 6 + Math.round(Math.sin((x - 176) * 0.08) * 5 + hh(x >> 2, 0, 86) * 3); for (let y = 0; y < fondo; y++) R.pset(x, y, y === fondo - 1 ? K : grad(x, y, 0, 14, [hex('#f4ead0'), hex('#e0cca4')])); }
  for (let x = 176; x < 262; x += 9) R.linea(x, 0, x + 2, 6, hex('#c8b490'));
  // los postes y las vigas de madera empotradas
  for (const y of [40, 100]) { R.rect(0, y, 319, y + 4, hex('#5a3a1e')); R.rect(0, y, 319, y, hex('#8a6038')); R.rect(0, y + 4, 319, y + 4, K); for (let x = 7; x < 320; x += 23) R.rect(x, y + 1, x + 1, y + 3, hex('#3a2410')); }
  for (const x of [110, 214]) { R.rect(x, 0, x + 4, 151, hex('#5a3a1e')); R.rect(x, 0, x, 151, hex('#8a6038')); R.rect(x + 4, 0, x + 4, 151, K); for (let y = 10; y < 150; y += 31) R.rect(x + 1, y, x + 3, y + 1, hex('#3a2410')); }
  // la hornacina con copas y el estante con jarritos
  R.rect(140, 56, 172, 86, K); for (let y = 57; y < 86; y++) for (let x = 141; x < 172; x++) R.pset(x, y, y < 60 ? hex('#2a2024') : hex('#4a3a34'));
  for (const [cx, c] of [[148, '#e0a070'], [157, '#f0e8d8'], [166, '#c86a3a']]) { R.rect(cx - 3, 80, cx + 3, 82, K); R.rect(cx - 2, 80, cx + 2, 81, hex(c)); R.rect(cx - 1, 83, cx + 1, 85, K); R.pset(cx, 84, hex(c)); }
  R.rect(14, 82, 100, 84, hex('#6a4a2a')); R.rect(14, 82, 100, 82, hex('#9a7040')); for (let k = 0; k < 6; k++) jarraFija(22 + k * 14, 81, k);
  // un trozo de fresco con lirios rojos en la pared de la derecha
  R.rect(244, 54, 270, 94, K); for (let y = 55; y < 94; y++) for (let x = 245; x < 270; x++) R.pset(x, y, hh(x, y, 87) < 0.05 ? hex('#d8ccb8') : hex('#ece2cc'));
  for (const [lx, ly] of [[250, 76], [258, 70], [265, 80]]) { R.linea(lx, ly, lx - 1, 92, hex('#5a7a3a')); R.rect(lx - 2, ly - 3, lx + 2, ly, hex('#c8342a')); R.pset(lx - 3, ly - 4, hex('#c8342a')); R.pset(lx + 3, ly - 4, hex('#c8342a')); }
  for (let x = 245; x < 270; x++) R.pset(x, 90 + Math.round(Math.sin(x * 0.4) * 2), hex('#c87a3a'));
  // el ventanuco alto con el cielo y la lona
  R.rect(58, 52, 92, 78, K); for (let y = 53; y < 78; y++) for (let x = 59; x < 92; x++) R.pset(x, y, y < 62 ? hex('#e8dcc0') : hex('#9ac8ea')); R.rect(59, 61, 91, 62, hex('#c8b490'));
  // la puerta de la calle, con la luz de fuera
  R.rect(238, 92, 274, 152, hex('#5a3a1e')); R.rect(242, 96, 270, 152, K); for (let y = 97; y < 152; y++) for (let x = 243; x < 270; x++) R.pset(x, y, y > 132 ? hex('#e8dcc0') : grad(x, y, 97, 132, [hex('#f4ecd8'), hex('#e0d0b0')]));
  for (let x = 243; x < 270; x++) R.pset(x, 120 + Math.round(Math.sin(x * 0.3) * 1), hex('#c8b490'));
  // el suelo de losas con ceniza
  for (let y = 152; y < 180; y++) for (let x = 0; x < 320; x++) { const fila = Math.floor((y - 152) / 7), off = fila % 2 ? 9 : 0; let c = hh(Math.floor((x + off) / 18), fila, 82) < 0.5 ? hex('#a89a86') : hex('#b8ac98'); if ((y - 152) % 7 === 6 || (x + off) % 18 === 0) c = hex('#7a6e60'); if (hh(x, y, 83) < 0.2) c = hex('#d4ccbc'); R.pset(x, y, c); }
  R.rect(0, 151, 319, 152, hex('#5a4a3c'));
  // el banco de piedra y el molino de mano
  R.rect(276, 130, 319, 152, K); R.rect(277, 131, 319, 152, hex('#c8b89c')); R.rect(277, 131, 319, 132, hex('#e4d8c0'));
  R.rect(286, 120, 306, 130, K); R.rect(287, 121, 305, 129, hex('#8a8478')); R.rect(287, 121, 305, 122, hex('#aaa498'));
  // el telar con sus pesas de barro, a la izquierda de la puerta
  R.rect(222, 56, 224, 150, hex('#5a3a1e')); R.rect(234, 56, 236, 150, hex('#5a3a1e')); R.rect(220, 56, 238, 58, hex('#7a5030'));
  for (let x = 225; x < 234; x++) R.linea(x, 59, x, 110, x % 2 ? hex('#e8dcc0') : hex('#c8442c'));
  for (let x = 225; x < 234; x += 2) { R.rect(x - 1, 111, x + 1, 115, K); R.pset(x, 112, hex('#b05a30')); R.pset(x, 113, hex('#b05a30')); }
  // las tinajas en hilera, con sus bandas y su decoración de puntos y espirales
  for (const [k, x] of TINAJAS.entries()) {
    const rota = k === 4;
    for (let y = 114; y <= 150; y++) { const u = (y - 114) / 36, w = Math.round(u < 0.1 ? 6 : u < 0.6 ? 6 + Math.sin((u - 0.1) / 0.5 * Math.PI / 2) * 8 : 14 - (u - 0.6) / 0.4 * 7); for (let i = -w - 1; i <= w + 1; i++) { if (rota && y < 128 && i > -2 && i < 2 + (y - 114) % 5) continue; const s = i / w; R.pset(x + i, y, Math.abs(i) === w + 1 ? K : s < -0.5 ? hex('#e8a06a') : s > 0.45 ? hex('#a0502a') : hex('#c8743e')); } }
    R.rect(x - 8, 111, x + 8, 114, K); R.rect(x - 7, 112, x + 7, 113, hex('#d88a52'));
    for (const y of [124, 140]) for (let i = -12; i <= 12; i++) if (R.pget(x + i, y) !== K) R.pset(x + i, y, hex('#3a2018'));
    for (let i = -10; i <= 10; i += 4) R.pset(x + i, 132, hex('#3a2018'));
    for (let a = 0; a < 6.28; a += 0.4) R.pset(Math.round(x + Math.cos(a) * 3), Math.round(118 + 14 + Math.sin(a) * 2), hex('#5a2a18'));
    for (let i = -10; i <= 10; i++) R.pset(x + i, 151, mez(hex('#a89a86'), K, 0.45));
  }
};
const p8 = (t) => {
  fijo('p8', p8fijo);
  // el haz de luz del ventanuco con motas
  for (let k = 0; k < 900; k++) { const v = hh(k, 0, 84), w = hh(k, 1, 84), y = 78 + v * 74, x = 62 + w * 30 + (y - 78) * 0.9; ps(x, y, hex('#fff4d8'), 0.12); }
  for (let k = 0; k < 14; k++) { const y = 80 + ((hh(k, 2, 85) * 70 + t * 4) % 70), x = 66 + hh(k, 3, 85) * 26 + (y - 78) * 0.9 + Math.sin(t + k) * 2; ps(x, y, BL, 0.7); }
  // la lona de fuera que ondea en el ventanuco
  for (let x = 59; x < 92; x++) ps(x, 60 + Math.round(Math.sin(x * 0.25 + t * 3)), hex('#b8a47e'));
  // una salamanquesa que sube por la pared
  { const y = Math.round(90 - ((t - P8) * 5) % 40), x = 196; R.rect(x - 1, y, x + 1, y + 6, hex('#8a9a6a')); ps(x, y - 1, hex('#8a9a6a')); ps(x - 2, y + 1, hex('#6a7a4a')); ps(x + 2, y + 1, hex('#6a7a4a')); ps(x - 2, y + 5, hex('#6a7a4a')); ps(x + 2, y + 5, hex('#6a7a4a')); ps(x, y + 7, hex('#6a7a4a')); ps(x, y + 8, hex('#6a7a4a')); }
  // las huellas en la ceniza, de las tinajas a la puerta: brillan en «left in time»
  const hu = tramo(t, atiempo - 0.3, atiempo + 0.9);
  for (let k = 0; k < 9; k++) { const x = Math.round(150 + k * 12), y = Math.round(174 - k * 2.4 + (k % 2) * 3), lit = hu > k / 9; R.rect(x, y, x + 3, y + 1, lit ? hex('#fff0b0') : hex('#6e6458')); R.rect(x + 1, y - 1, x + 2, y - 1, lit ? hex('#ffe070') : hex('#6e6458')); if (lit && hu < 1) ps(x + 1, y - 3, BL, 0.8); }
  // la excavadora, al fondo, limpia una tinaja con el pincel
  R.actor(EL.excavadoraAF, 64, 158, t, { dir: 1, dedo: Math.sin(t * 5) > -0.2, quieto: false });
  // Marinatos entra con el quinqué, mira dentro de la tinaja, se extraña y sonríe hacia la puerta
  const u = tramo(t, P8 + 0.1, nadie - 0.9), mx = Math.round(lerp(300, 130, u)), mira = t > atiempo - 0.6;
  const r = R.actor(EL.marinatosAF, mx, 172, t, { dir: mira ? 1 : -1, anda: u > 0 && u < 1, sostiene: true, sorpresa: t > nadie && t < atiempo - 0.6, sonrisa: mira });
  quinque(r.mano[0], r.mano[1] + 1, t);
  if (t > nadie && t < atiempo - 0.5) R.bocadillo(mx + 8, 136, { icono: '?' });
};

// ── 9. el templo de Sais: el viajero trae el rollo y el sueño de la isla ────────────────────────────────────
const memoria = en('historiadores', .1122), tragada = en('historiadores', .2428);
const interrog = (x, y) => { const G = ['.kkkkk.', 'kAAAAAk', 'kAkkkAAk', '.k..kAAk', '...kAAk.', '..kAAk..', '..kAAk..', '...kk...', '..kAAk..', '..kAAk..', '...kk...']; G.forEach((f, j) => [...f].forEach((ch, i) => { if (ch === 'k') ps(x + i, y + j, K); else if (ch === 'A') ps(x + i, y + j, j < 3 ? hex('#fff4c0') : AM); })); };
const sueno = (cx, cy, t, u, hundir) => {
  // la nube de sueño con su borde dorado, las bolitas que la unen a la cabeza y el «?» de la duda
  const w = 46, h = 22;
  for (let j = -h - 2; j <= h + 2; j++) for (let i = -w - 2; i <= w + 2; i++) { const e = (i / w) ** 2 + (j / h) ** 2 + Math.sin(Math.atan2(j, i) * 9 + t * 2) * 0.05; if (e > 1.12 * u) continue; ps(cx + i, cy + j, e > 0.98 * u ? hex('#f4d890') : e > 0.9 * u ? hex('#e6dcf6') : grad(cx + i, cy + j, cy - h, cy + h, [hex('#bcdcf4'), hex('#6aa8d8'), hex('#3a7ab8')])); }
  if (u < 0.9) return;
  // dentro, la isla en anillo con su volcán, que el mar se traga
  const hgt = Math.round(9 * (1 - hundir));
  for (let i = -26; i <= 26; i++) { const ring = Math.abs(i) > 9 ? Math.max(0, hgt - Math.abs(Math.abs(i) - 18) * 0.7) : (Math.abs(i) < 4 ? Math.max(0, hgt + 3 - Math.abs(i)) : 0); for (let j = 0; j < ring; j++) ps(cx + i, cy + 6 - j, j === Math.ceil(ring) - 1 ? hex('#e8d8a8') : Math.abs(i) < 4 ? hex('#5a4a48') : hex('#b0905a')); }
  for (let i = -34; i <= 34; i++) { const y = cy + 6 + Math.round(Math.sin(i * 0.5 + t * 4) * 1) - Math.round(hundir * 3 * Math.max(0, 1 - Math.abs(i) / 34)); ps(cx + i, y, BL); ps(cx + i, y + 1, hex('#8ac0e8')); }
  interrog(cx + 30, cy - 17);
};
const p9 = (t) => {
  const o = { encuadre: 'egipto', camara: 'general' };
  T.atenas(R, t, o);
  // el viajero entra con el rollo y se lo da al sacerdote
  const u = tramo(t, P9 + 0.2, memoria - 0.2), vx = Math.round(lerp(62, 112, u)), da = t > memoria + 0.7;
  const rv = R.actor(EL.viajeroAF, vx, 156, t, { dir: 1, anda: u > 0 && u < 1, sostiene: !da, habla: t > memoria && t < tragada && Math.sin(t * 8) > 0 });
  if (!da) rollito(rv.mano[0] + 2, rv.mano[1] + 2);
  const rs = R.actor(EL.sacerdoteEgipcioAF, 192, 156, t, { dir: -1, sostiene: da, sorpresa: t > tragada, dedo: false });
  if (da) rollito(rs.mano[0] - 2, rs.mano[1] + 2);
  R.actor(EL.sacerdoteEgipcio2AF, 214, 156, t, { dir: -1, sorpresa: t > tragada + 0.3, habla: t > P9 + 0.5 && t < memoria && Math.sin(t * 7) > 0.2 });
  T.atenasDelante(R, t, o);
  // el recuerdo, como un sueño encima de ellos
  const su = tramo(t, memoria - 0.1, memoria + 0.6);
  if (su > 0) { for (const [k, [bx, by]] of [[0, [128, 116]], [1, [134, 106]], [2, [140, 96]]].entries()) if (su > 0.3 + k * 0.2) { R.disco(bx, by, 2 + k, hex('#f4d890')); R.disco(bx, by, 1 + k, hex('#e6dcf6')); } sueno(160, 62, t, su, tramo(t, tragada - 0.1, tragada + 1.2)); }
};

// ── 10. el rollo de Sais: la isla se vuelve la ciudad de los anillos ────────────────────────────────────────
const egipto = en('historiadores', .3635), platon = en('historiadores', .4246), cambia = en('historiadores', .4892);
const p10 = (t) => {
  const m = tramo(t, cambia - 0.3, cambia + 0.7);
  T.atenas(R, t, { encuadre: 'egipto', camara: 'cerca', rollo: 'isla', morf: m * m * (3 - 2 * m), trazo: 1 });
  T.atenasDelante(R, t, { encuadre: 'egipto', camara: 'cerca' });
  // la mano del sacerdote (lino blanco) señala la isla en «Egypt»; la del griego (manto azul) llega en «Plato»
  const a = tramo(t, egipto - 0.5, egipto), b = tramo(t, platon - 0.5, platon), ret = tramo(t, cambia + 0.9, cambia + 1.6);
  if (a > 0) T.brazo(R, 252, 188, Math.round(lerp(256, 214, a - ret * 0.35)), Math.round(lerp(196, 136, a - ret * 0.3)), '#ece4d0', -1, { codo: [246, 166] });
  if (b > 0) T.brazo(R, 124, 188, Math.round(lerp(118, 158, b - ret * 0.35)), Math.round(lerp(196, 138, b - ret * 0.3)), '#4a6aa8', 1, { codo: [130, 166] });
  destello(186, 124, 6, tramo(t, cambia, cambia + 0.7));
};

// ── 11. la Academia: el viajero cuenta, nadie lo prueba y Platón sonríe ─────────────────────────────────────
const probar = en('historiadores', .7027), historiadores = en('historiadores', .7918), invento = en('historiadores', .9321);
const p11 = (t) => {
  const o = { encuadre: 'academia', camara: 'general' };
  T.atenas(R, t, o);
  // el viajero habla, y en «prove it» abre los brazos: nadie puede probarlo
  const encoge = t > probar - 0.2 && t < historiadores;
  R.actor(EL.viajeroAF, 252, 156, t, { dir: -1, habla: t < probar - 0.2 && Math.sin(t * 8) > 0, brazos: encoge, dedo: t < probar - 0.2 && t > P11 + 0.8 && Math.sin(t * 2) > 0.3 });
  if (encoge) R.bocadillo(260, 124, { icono: '?' });
  // Platón escucha en su banco; luego escribe en la tablilla y, en «made it up», sonríe
  const escribe = t > historiadores;
  const rp = R.actor(EL.platonAF, 160, 144, t, { dir: 1, sostiene: escribe ? [180, 132 + Math.round(Math.sin(t * 9))] : false, sonrisa: t > invento - 0.3 || (!escribe && Math.sin(t * 1.5) > 0.7), habla: false });
  if (escribe) { R.rect(176, 128, 186, 137, K); R.rect(177, 129, 185, 136, hex('#b89a5a')); for (let i = 0; i < 3; i++) R.rect(178, 130 + i * 2, 178 + Math.min(6, Math.round((t - historiadores) * 3) - i * 2), 130 + i * 2, hex('#5a3a1e')); }
  T.atenasDelante(R, t, o);
  // la idea: una nube con la ciudad de los anillos
  const id = tramo(t, invento - 0.2, invento + 0.5);
  if (id > 0) { const cx = 168, cy = 98; R.disco(164, 114, 2, hex('#f4d890')); for (let j = -14; j <= 14; j++) for (let i = -22; i <= 22; i++) { const e = (i / 22) ** 2 + (j / 13) ** 2; if (e > id) continue; ps(cx + i, cy + j, e > 0.85 * id ? hex('#f4d890') : hex('#fbf6ff')); }
    if (id > 0.9) for (const [r, c] of [[11, hex('#3a8ac8')], [9, hex('#c8a870')], [7, hex('#3a8ac8')], [5, hex('#c8a870')], [3, hex('#3a8ac8')], [1, hex('#e8e0d0')]]) for (let a = 0; a < 6.28; a += 0.05) ps(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.55, c);
    destello(cx + 16, cy - 8, 4, tramo(t, invento + 0.3, invento + 0.9)); }
};

const año = (t) => t < P5 ? -1600 : t < P9 ? 1967 : t < P11 ? -590 : -360;
const efectos = [[catastrofe, 'trueno'], [P2 + 0.45, 'pop'], [anillo - 0.6, 'whoosh'], [explota, 'boom'], [en('santorini', .78), 'trueno'], [hunde, 'avalancha'], [hunde + 0.8, 'ola'],
  [P5 + 0.5, 'pasos'], [cavar + 0.1, 'golpecito'], [encuentra, 'golpecito'], [P6 + 0.4, 'golpecito'], [ceniza, 'chof'], [ciudad + 0.2, 'brillo'], [dos, 'pop'], [tres, 'pop'],
  [P7 + 0.3, 'papel'], [golondrinas, 'pajaros'], [P8 + 0.3, 'pasos'], [atiempo, 'brillo'], [P9 + 0.3, 'pasos'], [memoria + 0.7, 'papel'], [tragada + 0.1, 'ola'],
  [cambia, 'brillo'], [historiadores + 0.2, 'lapiz'], [invento, 'pop']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11]], { cartela: '1600', efectos, año });
''')
