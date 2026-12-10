E = {}

# ── utilidades comunes a las dos escenas (texturas, cielos, capas en búfer, siluetas, objetos pequeños) ──
KIT = r'''
const K = hex('#1a1424');
const hh = (x, y, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const bay = (x, y) => (BY[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const mix = (a, b, f) => { const r = (a & 255) + ((b & 255) - (a & 255)) * f, g = ((a >> 8) & 255) + (((b >> 8) & 255) - ((a >> 8) & 255)) * f, bl = ((a >> 16) & 255) + (((b >> 16) & 255) - ((a >> 16) & 255)) * f;
  return (0xff000000 | (Math.round(bl) << 16) | (Math.round(g) << 8) | Math.round(r)) >>> 0; };
const lin = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
const ease = (u) => u * u * (3 - 2 * u);
const H = (s) => hex(s);
// la barra del año con el signo de los años antes de Cristo (la del kit pinta el número sin signo)
{ const bt = R.barraTiempo; R.barraTiempo = (t, a, o = {}) => { bt(t, a, { ...o, numero: a == null || a >= 0 }); if (a != null && a < 0) { const x = Math.round((o.x0 ?? 22) + (a + 360) / 2387 * ((o.x1 ?? 168) - (o.x0 ?? 22)));
  R.numero('-' + Math.abs(Math.round(a)), Math.max(22, x), (o.y ?? 5) + (o.alto ?? 2) + 13, { centro: true }); } }; }
// capas fijas en búfer (se pintan una vez): opacas o con hueco (VACIO) para pegarlas encima de lo animado
const VACIO = 0x01020304;
const CAPAS = new Map();
const capa = (k, f, transp) => { let b = CAPAS.get(k); if (!b) { b = R.nuevo(); if (transp) b.fill(VACIO); const p = R.usar(b); R.recorte(null); f(); R.usar(p); CAPAS.set(k, b); } return b; };
const pegar = (b) => { const B = R.buf; for (let i = 0; i < 57600; i++) { const c = b[i]; if (c !== VACIO) B[i] = c; } };
const rampa = (x, y, v, cols) => { let l = Math.floor(v); if (v - l > bay(x, y)) l++; return cols[Math.max(0, Math.min(cols.length - 1, l))]; };
const grad = (x0, y0, x1, y1, cols) => { for (let y = y0; y <= y1; y++) { const v = (y - y0) / Math.max(1, y1 - y0) * (cols.length - 1); for (let x = x0; x <= x1; x++) R.pset(x, y, rampa(x, y, v, cols)); } };
// nube de tres tonos (luz, medio, sombra) con la base plana
const nube = (cx, cy, w, c0, c1, c2) => { cx = Math.round(cx); cy = Math.round(cy); const n = Math.max(3, Math.round(w / 7));
  const r = (k) => (w / n) * 0.7 + (k > 0 && k < n - 1 ? 2.5 : 0) + Math.sin(k * 2.3 + w) * 1.2, px = (k) => cx - w / 2 + (k + 0.5) * w / n;
  for (let k = 0; k < n; k++) R.disco(px(k), cy - r(k) * 0.45, r(k), c2);
  for (let k = 0; k < n; k++) R.disco(px(k) - 1, cy - r(k) * 0.45 - 1, r(k) - 1, c1);
  for (let k = 0; k < n; k++) if (k < n - 1) R.disco(px(k) - 2, cy - r(k) * 0.45 - 2, Math.max(1, r(k) - 3), c0);
  R.rect(cx - Math.round(w / 2) + 2, cy, cx + Math.round(w / 2) - 2, cy + 1, c2); };
// nubes a tres velocidades, fuera de la barra del año y de la zona de Atom
const nubes = (t, lista, c0, c1, c2) => { R.recorte([0, 22, 272, 179]); for (const [x0, y, w, v] of lista) nube(((x0 + t * v) % 400 + 400) % 400 - 40, y, w, c0, c1, c2); R.recorte(null); };
// pinta f y convierte lo que ha pintado (en la caja) en silueta de color col con un filo de luz rim
const silueta = (f, x0, y0, x1, y1, col, rim) => { const B = R.buf, cp = B.slice(), r = f(), S = new Set();
  for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) { const i = y * 320 + x; if (B[i] !== cp[i]) { B[i] = col; S.add(i); } }
  if (rim) for (const i of S) if (!S.has(i - 320) || !S.has(i + 1)) B[i] = rim;
  return r; };
// tiñe una caja hacia un color (la noche, la luz que se apaga)
const tintar = (x0, y0, x1, y1, c, a) => { const B = R.buf; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const i = y * 320 + x; B[i] = mix(B[i], c, a); } };
// sombra de contacto (elipse oscura bajo los pies, las ruedas o las patas)
const sombraPie = (cx, y, rx, a = 0.45) => { const B = R.buf; for (let x = Math.round(cx - rx); x <= Math.round(cx + rx); x++) for (const yy of [y, y + 1]) { if (x < 0 || x > 319 || yy < 0 || yy > 179) continue; const d = Math.abs(x - cx) / rx; if (d <= 1 && (yy === y || d < 0.7)) B[yy * 320 + x] = mix(B[yy * 320 + x], K, a * (1 - d * 0.5)); } };
// la antorcha en la mano (palo, trapo y llama que tiembla, con su luz)
const antorcha = (x, y, t, k = 0) => { x = Math.round(x); y = Math.round(y);
  R.rect(x, y - 9, x + 1, y + 2, H('#5a3a20')); R.pset(x, y - 9, H('#8a6a40')); R.rect(x - 1, y - 11, x + 2, y - 9, H('#3a2a1c'));
  const f = Math.floor(t * 12 + k) % 3; halo(R, x + 0.5, y - 14, 22, 20, '#ffb050', 0.42 + 0.05 * Math.sin(t * 11 + k));
  R.disco(x + 0.5, y - 14, 3, H('#e8601c')); R.disco(x + 0.5 + (f - 1) * 0.5, y - 15, 2, H('#ffb040')); R.pset(x + (f === 2 ? 1 : 0), y - 18 - (f % 2), H('#ffd870')); R.pset(x, y - 14, H('#fff2b0')); R.pset(x + 1, y - 15, H('#fff2b0')); };
// el farol de la arqueóloga en la mano (asa, chapa, cristal con la llama)
const farolMano = (x, y, t, luz = 0.3) => { x = Math.round(x); y = Math.round(y);
  halo(R, x + 0.5, y + 5, 18, 16, '#ffd890', luz);
  R.pset(x, y, K); R.pset(x + 1, y, K); R.rect(x - 2, y + 1, x + 3, y + 1, K); R.rect(x - 2, y + 2, x + 3, y + 8, K);
  R.rect(x - 1, y + 3, x + 2, y + 7, Math.floor(t * 9) % 4 ? H('#ffd870') : H('#ffe9a0')); R.pset(x, y + 5, H('#fff6d0')); R.rect(x - 2, y + 9, x + 3, y + 9, H('#5a4a3a')); };
// la lanza en la mano (asta y punta de bronce) y el escudo redondo
const lanza = (x, y, largo = 30) => { x = Math.round(x); y = Math.round(y); R.rect(x, y - largo + 4, x, y + 6, H('#6a4a2a')); R.pset(x, y - largo + 4, H('#8a6a40'));
  R.rect(x, y - largo, x, y - largo + 3, H('#d8a850')); R.pset(x - 1, y - largo + 2, H('#a8822a')); R.pset(x + 1, y - largo + 2, H('#a8822a')); };
const escudo = (x, y, c = '#a8822a') => { R.disco(x, y, 5, K); R.disco(x, y, 4, H(c)); R.disco(x - 1, y - 1, 2, H('#e8c070')); R.pset(x, y, H('#5a3a1a')); };
// la pelota de los niños
const pelota = (x, y) => { x = Math.round(x); y = Math.round(y); R.disco(x, y, 2, K); R.rect(x - 1, y - 1, x + 1, y + 1, H('#f4f0e4')); R.pset(x, y, H('#2a6ac8')); R.pset(x - 1, y - 1, H('#ffffff')); };
'''

E['am-gancho'] = ('El cuerpo robado', '''// AM-GANCHO (frases 1–4). Sin cartela; la barra: 2026 (el parque), −321 (el camino de Siria), los siglos que pasan y 2026.
// Dieciséis planos, cada uno con su acción en la palabra que toca:
// 1. (MINIATURA) Shallalat en corte: los niños se pasan el balón en el césped; abajo, la arqueóloga llega al hueco con su
//    farol, lo señala en «tomb» y en «park» el hueco se enciende en oro (golpe);
// 2. el camino de Siria al atardecer: el carro de oro entra con sus mulas, la gente sale del pueblo; un niño corre a verlo;
// 3. el carro de cerca ante las casas: las campanillas suenan en «bells» y «every step»; saludan desde las azoteas;
// 4. el callejón del pueblo: por el fondo pasa la fila interminable de mulas («64») y luego el carro; los vecinos salen
//    de las puertas en «come running out» y señalan;
// 5. el carro al doble en el camino al ocaso: brilla en «conquered half the known world»; en la ladera la gente se inclina;
// 6. el mapa de cerca: la línea dorada sube a Damasco, aparece el camino a Macedonia y en «turned south» tuerce al sur;
// 7. la loma: unos jinetes suben a galope por el camino levantando polvo; un pastor los ve pasar;
// 8. el desfiladero: dos perseguidores llegan al galope, frenan en «fail» y una fila de soldados les corta el paso en
//    «army»; se dan la vuelta;
// 9. la cresta al contraluz: el ejército; el jinete con capa (sin cara) sube al hueco en «rides» y alza el brazo;
// 10. el desierto de noche: el cortejo con antorchas camino de Egipto, las pirámides lejos;
// 11. la cripta: dos emperadores bajan con antorchas a ver el sarcófago cerrado; luego se van y la luz se apaga;
// 12. la ciudad que cambia con los siglos: la tumba se pierde; un buscador en la peña levanta los brazos con un «?»;
// 13. Alejandría hoy: la arqueóloga camina hacia la lona de la obra; dos niños corren;
// 14. la verja: los niños juegan al balón; la arqueóloga llega y se asoma al hueco de la lona en «Calliope»;
// 15. el fondo del pozo: ella alza el farol; el hueco brilla en «mausoleum»; señala los cimientos en «foundations»;
// 16. el túnel medio inundado: un obrero vadea con su linterna; la mira de franjas marca «10» en «10 meters».''', KIT + r'''
import { halo } from '/atomo/plato/escenas/mini-chibi.js';
const pa = (f) => en('promesa', f), ca = (f) => en('camino', f), ji = (f) => en('jinetes', f), cl = (f) => en('calliope', f);
const P2 = ca(-0.007), P3 = ca(0.2358), P4 = ca(0.496), P5 = ca(0.764), P6 = ji(-0.0105), P7 = ji(0.3176), P8 = ji(0.5996), P9 = ji(0.8307);
const P10 = cl(-0.0033), P11 = cl(0.13), P12 = cl(0.3163), P13 = cl(0.4467), P14 = cl(0.5886), P15 = cl(0.7721), P16 = cl(0.8824);
const TOMB = pa(0.6167), PARK = pa(0.887);
const BELLS = ca(0.421), STEP = ca(0.4715), MULES = ca(0.508), RUNNING = ca(0.682), PASS = ca(0.7224), LIES = ca(0.8008), CONQ = ca(0.8443), WORLD = ca(0.8917);
const MACED = ji(0.136), SOUTH = ji(0.2599), CHASE = ji(0.4762), FAIL = ji(0.6398), ARMY = ji(0.7424), RIDES = ji(0.8801), FRIENDS = ji(0.9707);
const EGYPT = cl(0.0449), GODOWN = cl(0.1323), ALEX = cl(0.1893), UNTIL = cl(0.2231), VANISH = cl(0.3289), NOBODY = cl(0.4146);
const PARQ = cl(0.4969), KIDS = cl(0.6236), GREEK = cl(0.6623), CALL = cl(0.7127), ANN = cl(0.7749), MAUS = cl(0.8096), FOUND = cl(0.871), DIEZ = cl(0.961);

// ── 1 · Shallalat en corte (la miniatura) ──
const p1 = (t) => {
  const g = T.shallalat(R, t, { encuadre: 'parque', camara: 'general', luz: 'tarde' });
  // los niños se pasan el balón en el césped de encima de los cimientos; en «park» él lo para y miran abajo
  const xa = 222, xb = 262, sg = g.suelo ?? 92, para = t > PARK - 0.2;
  const ciclo = 1.5, k = Math.floor(t / ciclo), u = (t % ciclo) / ciclo, ida = k % 2 === 0;
  let bx = ida ? lerp(xa + 9, xb - 2, u) : lerp(xb - 2, xa + 9, u), by = sg - 2 - Math.sin(u * Math.PI) * 9;
  if (para) { bx = xa + 12; by = sg - 2; }
  R.actor(EL.ninoParqueAM, xa, sg, t, { dir: 1, sonrisa: !para, sorpresa: para, dedo: para && t > PARK + 0.5, salto: !para && ida && u < 0.12 ? 1 : 0 });
  R.actor(EL.ninaParqueAM, xb, sg, t, { dir: -1, sonrisa: !para, sorpresa: para, salto: !para && !ida && u < 0.12 ? 1 : 0 });
  pelota(bx, by);
  // la arqueóloga baja el último tramo y llega junto al hueco con su farol; lo señala en «tomb»
  const fx = Math.round(lerp(102, 124, ease(lin(t, 0.3, 1.9)))), anda = t > 0.3 && t < 1.9, se = t > TOMB;
  const a = R.actor(EL.calliopeAM, fx, g.fondo ?? 168, t, { dir: 1, anda, sostiene: se ? undefined : true, dedo: se, sorpresa: t > PARK, habla: !se && !anda && Math.sin(t * 7) > 0.4 });
  if (!se && a?.mano) farolMano(a.mano[0], a.mano[1], t, 0.22); else if (se) farolMano(fx - 2, (g.fondo ?? 168) - 10, t, 0.22);
  // «park»: el hueco de los cimientos se enciende en oro y late
  const brilla = lin(t, PARK - 0.15, PARK + 0.35);
  if (brilla > 0) { const p = 0.85 + 0.15 * Math.sin(t * 6); halo(R, 159, 146, 46 * brilla, 30 * brilla, '#ffc84a', 0.55 * p); halo(R, 159, 146, 18, 16, '#fff0b0', 0.6 * brilla * p); }
  T.shallalatDelante(R, t, { encuadre: 'parque', camara: 'general', luz: 'tarde' });
};

// ── 2 · el camino de Siria: el carro entra con sus mulas; la gente sale del pueblo ──
const p2 = (t) => {
  const u = lin(t, P2 + 0.2, P3 + 0.1);
  T.caminoSiria(R, t, { encuadre: 'camino', camara: 'general', luz: 'tarde', gente: lin(t, P2 + 0.8, P3 - 0.6) });
  // un niño del pueblo baja corriendo hasta el camino y señala el carro; su madre lo sigue
  const nx = Math.round(lerp(60, 150, ease(lin(t, P2 + 2.2, P2 + 4.2)))), nm = Math.round(lerp(40, 118, ease(lin(t, P2 + 2.8, P2 + 4.9))));
  R.actor(EL.aldeanaEN, nm, 141, t, { dir: 1, anda: t > P2 + 2.8 && t < P2 + 4.9, sorpresa: t > P2 + 4.9 });
  R.actor(EL.ninoCampo, nx, 143, t, { dir: nx >= 150 && t > P2 + 4.6 ? -1 : 1, anda: t > P2 + 2.2 && t < P2 + 4.2, dedo: t > P2 + 4.3, sonrisa: true });
  const cx = Math.round(lerp(-120, 92, u));
  T.c_carroOro(R, cx, 152, t, { dir: 1, anda: u > 0 && u < 1, mulas: 12, brillo: 0.4 });
  T.caminoSiriaDelante(R, t, { encuadre: 'camino', camara: 'general', luz: 'tarde' });
};

// ── 3 · el carro de cerca ante las casas: las campanillas ──
const p3 = (t) => {
  const g = T.caminoSiria(R, t, { encuadre: 'camino', camara: 'cerca', luz: 'tarde', gente: 1 });
  // vecinos en las azoteas: una mujer saluda en la casa C, un viejo se asoma a la A
  R.actor(EL.aldeanaEN, 262, 82, t, { dir: -1, dedo: t > P3 + 1.0 && Math.floor(t * 2) % 2 === 0, sonrisa: true });
  R.actor(EL.beduinoEN, 54, 70, t, { dir: 1, sorpresa: t > BELLS && t < BELLS + 1.2, sonrisa: t > BELLS + 1.2 });
  const u = lin(t, P3 - 0.2, P4 + 0.2), cx = Math.round(lerp(48, 172, u));
  const r = T.c_carroOro(R, cx, 164, t, { dir: 1, anda: true, mulas: 8, brillo: 0.6 + 0.4 * (t > BELLS ? 1 : 0) });
  // en «bells» y «every step» las campanillas destellan
  for (const tb of [BELLS, STEP]) { const d = t - tb; if (d > 0 && d < 0.5) for (let k = 0; k < 4; k++) { const x = r.x0 + 8 + k * 16, y = r.techo + 30; R.pset(x - 2, y - 2, H('#fff6c0')); R.pset(x + 2, y - 2, H('#fff6c0')); R.pset(x, y - 3 - Math.round(d * 6), H('#ffe07a')); } }
  // un niño corre detrás del carro por delante, en el primer término
  const kx = Math.round(lerp(-20, cx - 50, lin(t, P3 + 1.4, P4 - 0.3)));
  R.actor(EL.ninaCampo, kx, 176, t, { dir: 1, anda: t > P3 + 1.4 && t < P4 - 0.3, sonrisa: true });
  T.caminoSiriaDelante(R, t, { encuadre: 'camino', camara: 'cerca', luz: 'tarde' });
};

// ── 4 · el callejón del pueblo (fondo local): la fila de mulas y el carro pasan por el fondo ──
const VX = 160, VY = 100;
const yG = (x) => VY + Math.abs(VX - x) * 26 / 48, yT = (x) => VY - Math.abs(VX - x) * 38 / 48;
const CJ = { c1: H('#4a3a78'), c2: H('#6a4a8a'), c3: H('#9a5a8a'), c4: H('#c8708a'), c5: H('#e89a7a'), c6: H('#f4c07a'),
  mon: H('#7a6aa0'), monS: H('#5e5288'), nieve: H('#e8d8ec'), campo: H('#b89a5a'), campoS: H('#8e7444'), olivo: H('#5a6a3a'), olivoS: H('#3e4a2a'),
  ado: H('#c89a6a'), adoS: H('#9a7048'), adoL: H('#e0b888'), adoD: H('#6a4a30'), ado2: H('#b88a5c'), sue: H('#a8845a'), sueS: H('#7e603e'), sueL: H('#c8a474'),
  mad: H('#6a4428'), madS: H('#3e2814'), madL: H('#8e6438'), cal: H('#ece0c8'), calS: H('#c4b494'), sol: H('#fff0c0'), solL: H('#ffd890') };
const callejonFondo = () => {
  grad(0, 0, 319, 104, [CJ.c1, CJ.c2, CJ.c3, CJ.c4, CJ.c5, CJ.c6]);
  R.disco(176, 80, 12, CJ.solL); R.disco(176, 80, 9, CJ.sol);
  // la sierra lejana con nieve y la cercana
  for (let x = 0; x < 320; x++) { const y1 = Math.round(84 - 10 * Math.sin(x * 0.03 + 1) - 6 * Math.sin(x * 0.11) - hh(x >> 2, 3) * 3);
    for (let y = y1; y <= 106; y++) R.pset(x, y, y < y1 + 3 && Math.sin(x * 0.03 + 1) > 0.5 ? CJ.nieve : (y - y1) / 22 > bay(x, y) + 0.3 ? CJ.monS : CJ.mon); }
  for (let x = 0; x < 320; x++) { const y1 = Math.round(100 - 4 * Math.sin(x * 0.07 + 2) - hh(x >> 1, 7) * 2); for (let y = y1; y <= 112; y++) R.pset(x, y, hh(x, y, 2) < 0.2 ? CJ.campoS : CJ.campo); }
  // olivos en bancales y un murete
  for (let k = 0; k < 18; k++) { const x = 6 + k * 18 + Math.round(hh(k, 1) * 8), y = 104 + Math.round(hh(k, 2) * 4); R.disco(x, y - 3, 3, CJ.olivoS); R.disco(x - 1, y - 4, 2, CJ.olivo); R.pset(x, y, CJ.adoD); }
  for (let x = 0; x < 320; x++) { R.pset(x, 112, CJ.adoS); R.pset(x, 113, hh(x, 9) < 0.4 ? CJ.adoD : CJ.ado); }
  // el camino del fondo (por donde pasa el cortejo): tierra con rodadas
  for (let y = 114; y <= 128; y++) for (let x = 0; x < 320; x++) R.pset(x, y, y === 120 || y === 125 ? CJ.sueS : hh(x, y, 4) < 0.12 ? CJ.sueL : hh(x >> 1, y, 5) < 0.2 ? CJ.sueS : CJ.sue);
};
// las paredes del callejón en perspectiva (adobe con su revoque, puertas, ventanas, vigas, cántaros) y el suelo
const callejonMuros = () => {
  const pared = (x, lado) => { const y0 = Math.max(0, Math.ceil(yT(x))), y1 = Math.min(179, Math.floor(yG(x))), d = Math.abs(VX - x), z = Math.floor(900 / Math.max(1, d));
    for (let y = y0; y <= y1; y++) { const v = (yG(x) - y) / (yG(x) - yT(x)), fila = Math.floor(v * 16), junta = Math.floor(900 / Math.max(1, d) + fila * 0.5) !== Math.floor(900 / Math.max(1, d + 1) + fila * 0.5);
      const revoque = hh(Math.floor(z / 3), Math.floor(v * 5), lado) > 0.35, luz = lado > 0 ? 1 : 0.55;
      let c = revoque ? (hh(x, y, lado) < 0.1 ? CJ.adoS : hh(x, y, 9) < 0.05 ? CJ.adoL : CJ.ado) : (Math.abs(v * 16 - fila - 0.5) > 0.42 || junta ? CJ.adoD : hh(x, y, 3) < 0.3 ? CJ.adoS : CJ.ado2);
      if (v < 0.08) c = hh(x, y, 4) < 0.5 ? CJ.adoD : CJ.adoS;   // la mancha de barro de abajo
      if (revoque && hh(x >> 1, y >> 1, lado + 20) < 0.012) c = CJ.adoD;   // desconchones
      if (x > 266 && y < 50) c = mix(CJ.ado, CJ.adoS, 0.35 + 0.25 * (y / 50));   // arriba a la derecha, revoque liso en sombra (la zona de Atom)
      R.pset(x, y, luz < 1 ? mix(c, H('#4a3050'), 0.3) : c); }
    R.pset(x, y0, K); };
  for (let x = 0; x <= 112; x++) pared(x, -1);
  for (let x = 208; x < 320; x++) pared(x, 1);
  // el suelo del callejón: tierra pisada, piedras, paja y la reguera del centro
  for (let y = 126; y < 180; y++) { const w = (y - VY) * 48 / 26; for (let x = Math.max(0, Math.ceil(VX - w)); x <= Math.min(319, Math.floor(VX + w)); x++) {
    const c = Math.abs(x - VX) < (y - VY) * 0.08 ? CJ.sueS : hh(x, y, 11) < 0.05 ? CJ.sueL : hh(x >> 1, y >> 1, 12) < 0.18 ? CJ.sueS : CJ.sue; R.pset(x, y, c); } }
  for (let k = 0; k < 26; k++) { const y = 130 + Math.round(hh(k, 21) * 48), w = (y - VY) * 48 / 26, x = Math.round(VX - w + 8 + hh(k, 22) * (2 * w - 16)), s = 1 + Math.round((y - 126) / 22);
    R.rect(x, y, x + s, y + Math.max(0, s - 1), CJ.adoS); R.pset(x, y, CJ.adoL); }
  // puertas de tablas con su dintel (una por pared, cerca, y otra lejos), ventanas con celosía, vigas que asoman
  const hueco = (xa, xb, va, vb, f) => { for (let x = xa; x <= xb; x++) { const ya = Math.round(yG(x) - va * (yG(x) - yT(x))), yb = Math.round(yG(x) - vb * (yG(x) - yT(x))); for (let y = yb; y <= ya; y++) R.pset(x, y, f(x, y, ya, yb)); } };
  const tablas = (x, y, ya, yb) => (x === 0 || y === yb ? K : Math.floor(x / 4) % 2 ? CJ.mad : (hh(x, y >> 2) < 0.2 ? CJ.madS : CJ.madL));
  hueco(6, 34, 0.0, 0.42, (x, y, ya, yb) => y <= yb + 2 ? CJ.madS : (x < 10 ? H('#1a1018') : tablas(x, y, ya, yb)));
  hueco(84, 92, 0.0, 0.46, (x, y, ya, yb) => (y <= yb + 1 ? CJ.madS : H('#2a1a1c')));
  hueco(48, 62, 0.58, 0.72, (x, y, ya, yb) => ((x + y) % 3 === 0 ? CJ.madS : H('#3a2420')));
  hueco(286, 314, 0.0, 0.44, (x, y, ya, yb) => (y <= yb + 2 ? CJ.madS : H('#24161a')));   // la puerta abierta de la derecha
  hueco(228, 236, 0.0, 0.46, (x, y, ya, yb) => (y <= yb + 1 ? CJ.madS : tablas(x, y, ya, yb)));
  hueco(250, 262, 0.6, 0.74, (x, y, ya, yb) => ((x - y) % 3 === 0 ? CJ.madS : H('#3a2420')));
  for (const x of [20, 44, 70, 96, 104]) { const y = Math.round(yT(x) + 4); R.rect(x, y, x + 3, y + 2, CJ.madS); R.pset(x, y, CJ.madL); }
  for (const x of [216, 224, 244, 270, 300]) { const y = Math.round(yT(x) + 4); R.rect(x - 3, y, x, y + 2, CJ.madS); R.pset(x, y, CJ.madL); }
  // cántaros, cestas y escalones junto a las puertas
  const cantaro = (x, y, s) => { R.disco(x, y - 3 * s, 3 * s, K); R.disco(x, y - 3 * s, 3 * s - 1, H('#b8643a')); R.disco(x - s, y - 4 * s, Math.max(1, s), H('#d8885a')); R.rect(x - s, y - 7 * s, x + s, y - 6 * s, H('#8a4424')); };
  cantaro(40, 176, 2); cantaro(50, 174, 1.6); cantaro(276, 177, 2); cantaro(96, 140, 1);
  R.rect(262, 160, 284, 166, CJ.adoS); R.rect(262, 160, 284, 160, CJ.adoL); R.rect(266, 156, 284, 159, CJ.ado2); R.rect(266, 156, 284, 156, CJ.adoL);
  // una cesta de higos y una escalera de mano apoyada a la derecha
  R.rect(14, 168, 30, 176, H('#8a6a3a')); for (let x = 14; x <= 30; x += 2) R.pset(x, 170, H('#5a4024')); for (let x = 16; x <= 28; x += 3) R.disco(x, 167, 2, H('#6a3a5a'));
  // grietas del revoque, una hornacina con un candil, ristras de cebollas y una cesta colgada, macetas con albahaca
  for (const [x, y, l] of [[30, 60, 14], [66, 96, 10], [290, 70, 16], [252, 112, 9]]) for (let i = 0; i < l; i++) R.pset(x + Math.round(Math.sin(i * 1.3 + x) * 1.5), y + i, CJ.adoD);
  hueco(70, 78, 0.5, 0.6, (x, y, ya, yb) => (y === ya ? CJ.adoL : H('#3a2418'))); R.disco(74, Math.round(yG(74) - 0.53 * (yG(74) - yT(74))), 1, H('#ffd060'));
  for (const [x, y, n] of [[40, 70, 6], [272, 74, 7]]) { R.linea(x, y, x, y + n * 3, H('#5a4024')); for (let k = 0; k < n; k++) { R.disco(x + (k % 2 ? 1 : -1), y + 3 + k * 3, 1.5, H('#c87a3a')); R.pset(x + (k % 2 ? 1 : -1), y + 2 + k * 3, H('#e8a860')); } }
  R.rect(222, 96, 232, 104, H('#8a6a3a')); for (let x = 222; x <= 232; x += 2) R.pset(x, 98, H('#5a4024')); R.linea(227, 90, 227, 96, H('#3a2a1c'));
  for (const [x, y] of [[100, 126], [214, 128], [300, 150]]) { R.rect(x - 3, y - 4, x + 3, y, H('#a8542e')); R.rect(x - 3, y - 4, x + 3, y - 4, H('#c86a3a')); for (let k = -3; k <= 3; k += 2) R.pset(x + k, y - 6 - (k & 1), H('#4a8a3a')); R.pset(x, y - 7, H('#6aa84a')); }
  for (const [x0, x1] of [[236, 0], [246, 0]]) R.linea(x0, 150, x0 + 14, 40, CJ.madS);
  // en el suelo: un carro de mano volcado contra la pared, paja, charco con el cielo, un abrevadero de piedra y sombras
  R.poligono([[52, 150], [80, 146], [82, 156], [54, 160]], CJ.madS); R.poligono([[54, 149], [78, 146], [80, 154], [56, 157]], CJ.mad); R.disco(60, 160, 5, K); R.disco(60, 160, 4, CJ.madL); R.disco(60, 160, 1, K); R.linea(80, 152, 96, 150, CJ.madS);
  for (let k = 0; k < 40; k++) { const x = 118 + Math.round(hh(k, 71) * 90), y = 140 + Math.round(hh(k, 72) * 30); R.linea(x, y, x + 3, y - 1, hh(k, 73) < 0.5 ? H('#e8c870') : H('#c8a050')); }
  R.poligono([[170, 158], [200, 156], [212, 162], [180, 166]], H('#7a6a9a')); R.poligono([[176, 159], [198, 158], [206, 162], [182, 164]], H('#a888b0')); R.linea(184, 161, 196, 160, H('#e8a8a0'));
  R.rect(232, 164, 262, 176, H('#8a8070')); R.rect(232, 164, 262, 165, H('#b8ac98')); R.rect(234, 166, 260, 168, H('#3a5a6a')); R.pset(240, 167, H('#8ab0c0')); R.rect(232, 176, 262, 177, K);
  for (let y = 126; y < 180; y++) { const w = (y - VY) * 48 / 26; for (let k = 0; k < 6; k++) { const x = Math.round(VX - w + k); if (x >= 0) R.pset(x, y, mix(R.pget(x, y), K, 0.25)); } }
  for (let k = 0; k < 9; k++) { const y = 140 - k * 11, x = 238 + Math.round(k * 1.6); R.linea(x, y, x + 9, y, CJ.madL); }
};
const p4 = (t) => {
  R.copiar(capa('callejon-fondo', callejonFondo));
  nubes(t, [[20, 30, 40, 2.2], [150, 44, 30, 3.4], [260, 26, 46, 1.4], [90, 58, 22, 4.6]], H('#ffd8b0'), H('#e8a0a0'), H('#a8708a'));
  T.bandada(R, t, { tipo: 'golondrina', n: 4, y: 62, cada: 7, v: 40 });
  // la fila de mulas (son 64) y luego el carro, por el camino del fondo
  const cx = Math.round(lerp(-70, 150, lin(t, P4 - 0.3, P5 + 0.2)));
  T.c_carroOro(R, cx, 124, t, { dir: 1, anda: true, mulas: 28, brillo: 0.5 });
  pegar(capa('callejon-muros', callejonMuros, true));
  // la ropa tendida de pared a pared, que se mece
  for (let x = 70; x <= 252; x++) { const y = Math.round(36 + Math.sin((x - 70) / 182 * Math.PI) * 8); R.pset(x, y, H('#3a2a20')); }
  for (const [x0, w, c] of [[100, 12, '#e8e0d0'], [130, 10, '#6a8ac8'], [176, 14, '#c84a3a'], [214, 9, '#e8d070']]) { const y0 = Math.round(36 + Math.sin((x0 - 70) / 182 * Math.PI) * 8) + 1, s = Math.round(Math.sin(t * 3 + x0) * 1.5);
    R.poligono([[x0, y0], [x0 + w, y0], [x0 + w + s, y0 + 11], [x0 + s, y0 + 11]], H(c)); R.linea(x0, y0, x0 + w, y0, K); R.linea(x0 + s + 1, y0 + 11, x0 + w + s - 1, y0 + 11, mix(H(c), K, 0.4)); }
  // gallinas que picotean y el gato del escalón
  for (const [gx, gy, k] of [[124, 150, 0], [182, 162, 1]]) { const p = Math.floor(t * 2 + k * 1.3) % 3 === 0, x = gx + Math.round(Math.sin(t * 0.7 + k) * 6);
    R.rect(x, gy - 4, x + 5, gy - 1, H('#f0e8d8')); R.rect(x + 1, gy - 4, x + 5, gy - 4, H('#c8bca8')); R.pset(x + (p ? 6 : 5), gy - (p ? 2 : 5), H('#e8a030')); R.pset(x + 5, gy - 6, H('#d83a2a')); R.pset(x + 4, gy - 5, K); R.pset(x + 2, gy, H('#c88a2a')); R.pset(x + 4, gy, H('#c88a2a')); }
  T.gato(R, 272, 156, t, { dir: -1 });
  // los vecinos salen de las puertas y corren hacia el camino en «come running out»; se paran y señalan
  const sale = (t0, x0, x1, def, s, dir) => { const u = ease(lin(t, t0, t0 + 1.6)), x = Math.round(lerp(x0, x1, u)), mira = t > t0 + 1.6;
    R.actor(def, x, s, t, { dir: mira ? (x1 < 160 ? 1 : -1) : dir, anda: u > 0 && u < 1, dedo: mira && t > t0 + 2.0, sorpresa: mira && t < t0 + 2.0, sonrisa: mira && t > t0 + 2.4 }); };
  if (t > RUNNING - 1.4) sale(RUNNING - 1.2, 300, 214, EL.aldeanoEN, 168, -1);
  sale(RUNNING - 0.8, 22, 104, EL.aldeanaEN, 172, 1);
  sale(RUNNING - 0.3, -16, 138, EL.ninoCampo, 176, 1);
  // «64»: el número de mulas, en oro, sobre el callejón
  const n = lin(t, MULES, MULES + 0.3) * (1 - lin(t, MULES + 2.6, MULES + 3.0));
  if (n > 0) R.numero('64', 160, Math.round(lerp(52, 46, n)), { tam: 16, centro: true });
};

// ── 5 · el carro al doble en el camino al ocaso (fondo local) ──
const ocasoFondo = () => {
  grad(0, 0, 319, 112, [CJ.c1, CJ.c2, CJ.c3, CJ.c4, CJ.c5, CJ.c6, CJ.c6]);
  R.disco(52, 92, 15, CJ.solL); R.disco(52, 92, 11, CJ.sol);
  for (let x = 0; x < 320; x++) { const y1 = Math.round(92 - 12 * Math.sin(x * 0.022 + 2.4) - 5 * Math.sin(x * 0.09) - hh(x >> 2, 1) * 3);
    for (let y = y1; y <= 112; y++) R.pset(x, y, y < y1 + 2 && Math.sin(x * 0.022 + 2.4) > 0.6 ? CJ.nieve : (y - y1) / 20 > bay(x, y) + 0.25 ? CJ.monS : CJ.mon); }
  // la ladera de enfrente con los bancales de olivos, el sendero y un pueblo de adobe con su humo
  for (let x = 0; x < 320; x++) { const y1 = Math.round(104 - 6 * Math.sin(x * 0.04 + 0.5) - hh(x >> 1, 5) * 2); for (let y = y1; y <= 140; y++) R.pset(x, y, (y - y1) % 9 === 0 ? CJ.campoS : hh(x, y, 6) < 0.15 ? CJ.campoS : hh(x, y, 7) < 0.05 ? CJ.sueL : CJ.campo); }
  for (let k = 0; k < 30; k++) { const x = 4 + k * 11 + Math.round(hh(k, 3) * 6), y = 112 + (k % 3) * 9; R.disco(x, y - 3, 3, CJ.olivoS); R.disco(x - 1, y - 4, 2, CJ.olivo); R.pset(x, y, CJ.adoD); }
  for (let x = 0; x < 320; x++) { const y = 121 + Math.round(Math.sin(x * 0.03) * 1.5); R.pset(x, y, CJ.sueL); R.pset(x, y + 1, CJ.sue); }
  for (const [x, w, h2] of [[236, 16, 10], [254, 12, 14], [268, 18, 8], [288, 14, 12], [304, 16, 9]]) { R.rect(x, 116 - h2, x + w, 116, CJ.ado); R.rect(x, 116 - h2, x + w, 116 - h2, CJ.adoL); R.rect(x + w - 3, 116 - h2, x + w, 116, CJ.adoS); R.rect(x + 4, 111, x + 6, 116, CJ.adoD); }
  // el camino de cerca: tierra con rodadas, piedras y hierba seca
  for (let y = 140; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, y === 140 ? CJ.sueS : (Math.abs(y - 160) < 1 || Math.abs(y - 171) < 1) && hh(x >> 2, y) < 0.7 ? CJ.sueS : hh(x, y, 8) < 0.07 ? CJ.sueL : hh(x >> 1, y >> 1, 9) < 0.15 ? CJ.sueS : CJ.sue);
  for (let k = 0; k < 18; k++) { const x = Math.round(hh(k, 31) * 320), y = 144 + Math.round(hh(k, 32) * 34), s = 1 + Math.round(hh(k, 33) * 2); R.rect(x, y, x + s + 1, y + s, CJ.adoS); R.rect(x, y, x + s, y, CJ.adoL); }
};
const p5 = (t) => {
  R.copiar(capa('ocaso', ocasoFondo));
  nubes(t, [[40, 34, 52, 1.6], [180, 48, 36, 2.8], [280, 28, 40, 1.1], [120, 66, 26, 4]], H('#ffd8b0'), H('#e8a0a0'), H('#a8708a'));
  T.bandada(R, t, { tipo: 'golondrina', n: 5, y: 56, cada: 8, v: 36, semilla: 2 });
  for (let k = 0; k < 3; k++) { const x = 276 + k * 14, y0 = 104 - ((t * 7 + k * 5) % 22); R.pset(x + Math.round(Math.sin(t + k + y0 * 0.2)), Math.round(y0), H('#b8a8b8')); R.pset(x + 1 + Math.round(Math.sin(t + k + y0 * 0.2)), Math.round(y0) - 1, H('#d8c8d0')); }
  // en la ladera, la gente del pueblo: se inclina en «lies» y un niño señala en «conquered»
  R.actor(EL.aldeanoEN, 6, 121, t, { dir: 1, triste: t > LIES, sonrisa: t < LIES - 0.5 });
  R.actor(EL.aldeanaEN, 24, 121, t, { dir: 1, triste: t > LIES + 0.3 });
  R.actor(EL.ninoCampo, 50, 121, t, { dir: 1, dedo: t > CONQ && t < WORLD + 1.4, sorpresa: t > CONQ && t < CONQ + 0.6, sonrisa: t > WORLD, salto: t > WORLD && t < WORLD + 0.25 ? 2 : 0 });
  const u = lin(t, P5 - 0.3, P6 + 0.3), cx = Math.round(lerp(140, 176, u));
  T.c_carroOro(R, cx, 174, t, { dir: 1, anda: true, mulas: 8, escala: 2, brillo: 0.4 + 0.6 * lin(t, CONQ - 0.2, CONQ + 0.5) * (1 - lin(t, WORLD + 1.5, WORLD + 2.5)) });
  // en «world», un destello recorre la bóveda
  const d = lin(t, WORLD - 0.2, WORLD + 0.6); if (d > 0 && d < 1) halo(R, cx - 50 + d * 100, 60, 10, 22, '#fff6c0', 0.5);
  for (const x of [4, 18, 300, 314]) for (let k = 0; k < 6; k++) { const s = Math.round(Math.sin(t * 2.2 + x + k) * 1.5); R.linea(x + k, 179, x + k + s, 170 - (k % 3) * 2, k % 2 ? H('#8e7444') : H('#c8a860')); }
};

// ── 6 · el mapa de cerca: la línea dorada sube a Damasco y tuerce al sur ──
let GIRO = null;
const p6 = (t) => {
  if (GIRO === null) GIRO = T.mapaRuta(R, t, { camara: 'cerca', centro: 'siria', rutaCarro: 0.01 }).pasoCarro.siria;
  const sube = lerp(0.04, GIRO - 0.004, ease(lin(t, P6 + 0.2, MACED + 0.3))), baja = lerp(0, 0.36, ease(lin(t, SOUTH - 0.1, P7 - 0.1)));
  const r = T.mapaRuta(R, t, { camara: 'cerca', centro: 'siria', rutaCarro: sube + baja });
  // la ficha del carro en la punta dorada; en «south» da un saltito al torcer
  if (r.carro) { const salto = Math.sin(lin(t, SOUTH - 0.1, SOUTH + 0.3) * Math.PI) * 4; T.c_ficha(R, r.carro[0], r.carro[1] - 3 - Math.round(salto), t, { tipo: 'carro', s: 2 }); }
  // en «Macedonia», el camino previsto se marca con un brillo hacia arriba a la izquierda
  // en «Macedonia», la ficha roja de Macedonia se enciende en el camino de casa (Iso) y se apaga cuando el carro tuerce
  const m = lin(t, MACED - 0.2, MACED + 0.3), apaga = lin(t, SOUTH, SOUTH + 0.8);
  if (m > 0 && r.lugares.iso) { const [ix, iy] = r.lugares.iso; if (apaga < 1) halo(R, ix, iy, 16, 12, '#ffe08a', 0.45 * m * (1 - apaga) * (0.8 + 0.2 * Math.sin(t * 6)));
    T.c_ficha(R, ix, iy - Math.round((1 - m) * 10), t, { tipo: 'macedonia', s: 2, gira: apaga > 0 ? Math.min(1, apaga) : 0 }); }
};

// ── 7 · la loma: los perseguidores suben a galope; un pastor los ve ──
const cabra = (x, y, t, k) => { const c = H('#e8e0d0'), s = H('#a89c88'), b = Math.floor(t * 1.3 + k) % 3 === 0 ? 2 : 0;
  R.rect(x, y - 6, x + 8, y - 3, c); R.rect(x, y - 3, x + 8, y - 3, s); for (const i of [1, 2, 6, 7]) R.rect(x + i, y - 2, x + i, y, s);
  R.rect(x + 8, y - 7 + b, x + 10, y - 5 + b, c); R.pset(x + 9, y - 8 + b, H('#5a4a3a')); R.pset(x + 10, y - 6 + b, K); R.pset(x - 1, y - 6, c); sombraPie(x + 4, y + 1, 5, 0.3); };
const p7 = (t) => {
  T.caminoSiria(R, t, { encuadre: 'loma', camara: 'general', luz: 'tarde', perseguidores: ease(lin(t, P7 - 0.2, P8 + 0.3)), ejercito: 0 });
  cabra(44, 160, t, 0); cabra(76, 166, t, 1);
  const mira = t > CHASE - 0.3;
  R.actor(EL.pastorNX, 58, 158, t, { dir: mira ? 1 : -1, sorpresa: mira && t < CHASE + 1.2, dedo: t > CHASE + 1.2, habla: t > CHASE + 1.2 && Math.sin(t * 8) > 0.3 });
  T.caminoSiriaDelante(R, t, { encuadre: 'loma', camara: 'general', luz: 'tarde' });
};

// ── 8 · el desfiladero (fondo local): los perseguidores frenan; una fila de soldados les corta el paso ──
const DF = { c1: H('#5a3a7a'), c2: H('#8a4a7a'), c3: H('#c86a6a'), c4: H('#e8905a'), c5: H('#f4b860'), ro: H('#b8704a'), roS: H('#844a32'), roL: H('#d8946a'), roD: H('#5a3020') };
const desfiladero = () => {
  grad(0, 0, 319, 110, [DF.c1, DF.c2, DF.c3, DF.c4, DF.c5]);
  R.disco(196, 98, 13, CJ.solL); R.disco(196, 98, 9, CJ.sol);
  for (let x = 0; x < 320; x++) { const y1 = Math.round(102 - 3 * Math.sin(x * 0.05) - hh(x >> 2, 4) * 2); for (let y = y1; y <= 120; y++) R.pset(x, y, (y - y1) / 18 > bay(x, y) + 0.3 ? CJ.monS : CJ.mon); }
  // la llanura del fondo y el camino que entra en el paso
  for (let y = 112; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, hh(x, y, 13) < 0.06 ? CJ.sueL : hh(x >> 1, y >> 1, 14) < 0.16 ? CJ.sueS : (y > 150 && (y === 158 || y === 170) && hh(x >> 2, y) < 0.7) ? CJ.sueS : CJ.sue);
  // el camino que entra en el paso, con rodadas, piedras sueltas, matas secas y la sombra de las peñas
  for (let y = 120; y < 180; y++) { const c = 160 + (y - 120) * 0.2, w = 6 + (y - 120) * 1.1; for (let x = Math.round(c - w); x <= Math.round(c + w); x++) R.pset(x, y, Math.abs(Math.abs(x - c) - w * 0.45) < 0.8 ? CJ.sueS : hh(x, y, 15) < 0.08 ? CJ.sueL : H('#b89466')); }
  for (let k = 0; k < 34; k++) { const x = Math.round(hh(k, 81) * 300 + 10), y = 118 + Math.round(hh(k, 82) * 60), s2 = 1 + Math.round(hh(k, 83) * 2 + (y - 118) / 30); R.rect(x, y, x + s2 + 1, y + s2, DF.roS); R.rect(x, y, x + s2, y, DF.roL); R.pset(x + s2 + 1, y + s2 + 1, DF.roD); }
  for (const [x, y] of [[122, 132], [196, 128], [140, 168], [214, 160], [96, 150]]) for (let k = 0; k < 7; k++) R.linea(x, y, x - 3 + k, y - 4 - (k % 3), k % 2 ? H('#8e7444') : H('#6a5a34'));
  for (let y = 120; y < 180; y++) for (let x = 0; x < 320; x++) { const sl = x < 96 + (y - 120) * 0.4 || x > 236 - (y - 120) * 0.3; if (sl && hh(x, y, 99) < 0.7) R.pset(x, y, mix(R.pget(x, y), H('#5a3a50'), 0.35)); }
  // las peñas de arenisca a los dos lados: estratos de grosor desigual con su repisa clara, la sombra debajo, grietas y matas
  const pena = (izq, borde, sem) => { for (let y = 0; y < 180; y++) { const xb = Math.round(borde(y)); for (let x = izq ? 0 : xb; x <= (izq ? xb : 319); x++) {
    const ond = y + 5 * Math.sin(x * 0.045 + sem) + 2.5 * Math.sin(x * 0.17 + sem * 2), alto = 8 + Math.round(hh(Math.floor(ond / 11), 1, sem) * 6), idx = Math.floor(ond / alto), fr = ond / alto - idx;
    let c = fr < 0.14 ? DF.roL : fr > 0.84 ? DF.roS : hh(idx, Math.floor(x / 31), sem) < 0.35 ? H('#a8603e') : DF.ro;
    if (hh(Math.floor(x / 5), idx, sem + 3) < 0.07 && x % 5 === 2) c = DF.roD;
    if (hh(x, y, sem + 4) < 0.05) c = fr < 0.5 ? DF.roL : DF.roS;
    if (Math.abs(x - xb) < 2) c = izq ? DF.roL : DF.roD;
    if (!izq) c = mix(c, H('#4a2a40'), 0.22);
    R.pset(x, y, c); } } };
  pena(true, (y) => 64 + 22 * Math.sin(y * 0.03) + (y > 120 ? (y - 120) * 0.7 : 0) + hh(y >> 3, 1) * 5, 2);
  pena(false, (y) => (y < 48 ? 330 : 256 - 14 * Math.sin(y * 0.04 + 1) - (y > 130 ? (y - 130) * 0.5 : 0) - hh(y >> 3, 2) * 5), 5);
  for (let x = 250; x < 320; x++) { const y = 48 + Math.round(Math.sin(x * 0.2) * 1.5); if (R.pget(x, y + 2) !== R.pget(x, 10)) R.pset(x, y, DF.roL); }
  for (const [x, y] of [[30, 40], [52, 92], [14, 128], [292, 70], [262, 112], [304, 140]]) { R.disco(x, y, 3, CJ.olivoS); R.disco(x - 1, y - 1, 2, CJ.olivo); R.pset(x + 2, y + 2, DF.roD); }
};
const p8 = (t) => {
  R.copiar(capa('desfiladero', desfiladero));
  nubes(t, [[60, 40, 44, 1.8], [210, 30, 30, 3], [150, 60, 24, 4.2]], H('#ffd0a0'), H('#e89a8a'), H('#a8688a'));
  T.bandada(R, t, { tipo: 'golondrina', n: 3, y: 50, cada: 6, v: 44, semilla: 4 });
  T.viento(R, t, { y0: 150, y1: 176, fuerza: 0.6, color: CJ.sueL, grano: CJ.sueS });
  // la fila de soldados entra por la derecha y se planta con lanzas y escudos en «army»
  const llega = ease(lin(t, ARMY - 1.2, ARMY + 0.2));
  for (let k = 0; k < 5; k++) { const x = Math.round(lerp(330 + k * 14, 186 + k * 14, llega)), a = R.actor(EL.soldadoAM, x, 160, t, { dir: -1, anda: llega > 0 && llega < 1, sostiene: true, enfado: llega >= 1 });
    if (a?.mano) { lanza(a.mano[0], a.mano[1], 30); escudo(x + 3, 150); } sombraPie(x + 7, 161, 6, 0.3); }
  // los dos perseguidores llegan al galope, frenan en «fail» y, al ver al ejército, dan media vuelta
  const vuelta = t > ARMY + 1.0, va = ease(lin(t, P8, FAIL - 0.1)), sale = ease(lin(t, ARMY + 1.0, P9 + 0.2));
  for (const [k, s, dx] of [[0, 166, 0], [1, 154, -26]]) { const x = Math.round(vuelta ? lerp(112 + dx, -60 + dx, sale) : lerp(-60 + dx, 112 + dx, va)), gal = (va > 0 && va < 1) || (sale > 0 && sale < 1), d = vuelta ? -1 : 1;
    sombraPie(x + 13, s + 1, 12, 0.35);
    R.caballo(x, s, t + k * 0.3, { dir: d, galopa: gal, color: k ? H('#5a3a24') : H('#2a2028') });
    R.actor(EL.perseguidorAM, x + (d > 0 ? 6 : 6), s - 9, t, { dir: d, sorpresa: t > ARMY && t < ARMY + 1.4, enfado: t > FAIL && t < ARMY }); }
};

// ── 9 · la cresta al contraluz: el ejército y el jinete con capa, sin cara ──
const p9 = (t) => {
  T.caminoSiria(R, t, { encuadre: 'loma', camara: 'cerca', luz: 'tarde', ejercito: 1 });
  const sube = ease(lin(t, RIDES - 0.7, RIDES + 0.4)), dy = Math.round((1 - sube) * 26), alza = t > FRIENDS - 0.4;
  const oscuro = H('#1c1824'), filo = H('#ffcf7a');
  R.recorte([0, 0, 319, 122]);
  silueta(() => {
    // la capa que ondea al viento por detrás del jinete
    const ond = Math.sin(t * 6) * 2;
    R.poligono([[192, 102 + dy], [186, 104 + dy], [170 + ond, 108 + dy], [174 + ond, 114 + dy], [190, 112 + dy]], oscuro);
    R.caballo(187, 123 + dy, t, { dir: 1, color: oscuro, sombra: oscuro });
    R.actor(EL.ptolomeoAM, 190, 114 + dy, t, { dir: 1, dedo: alza, quieto: !alza });
    if (alza) lanza(206, 92 + dy, 26);
  }, 160, 60, 230, 124, oscuro, filo);
  R.recorte(null);
  // en «friends», el sol estalla detrás del jinete
  const g = lin(t, FRIENDS - 0.3, FRIENDS + 0.2) * (1 - lin(t, FRIENDS + 0.6, FRIENDS + 1.4)); if (g > 0) halo(R, 200, 112, 60, 40, '#fff0b0', 0.35 * g);
  T.caminoSiriaDelante(R, t, { encuadre: 'loma', camara: 'cerca', luz: 'tarde' });
};

// ── 10 · el desierto de noche: el cortejo con antorchas hacia Egipto (fondo local) ──
const NO = { c1: H('#0c0e24'), c2: H('#141a3a'), c3: H('#1e2650'), c4: H('#2a3262'), c5: H('#3a3a6a'), du: H('#5a5070'), duS: H('#3a3456'), duL: H('#8a7aa0'), duD: H('#2a2442'), pir: H('#24203a'), pirL: H('#5a5280') };
const nocheFondo = () => {
  grad(0, 0, 319, 118, [NO.c1, NO.c2, NO.c3, NO.c4, NO.c5]);
  for (let k = 0; k < 120; k++) { const x = Math.round(hh(k, 41) * 319), y = Math.round(hh(k, 42) * 100); if (x > 276 && y < 46) continue; if (x > 18 && x < 172 && y < 22) continue; R.pset(x, y, hh(k, 43) < 0.3 ? H('#ffffff') : H('#9aa0c8')); }
  for (let k = 0; k < 220; k++) { const u = hh(k, 44), x = Math.round(u * 260 + 10), y = Math.round(90 - u * 70 + (hh(k, 45) - 0.5) * 18); if (x > 18 && x < 172 && y < 22) continue; R.pset(x, y, H('#3e4678')); }
  R.disco(236, 46, 10, H('#2e3870')); R.disco(236, 46, 8, H('#e8e4d0')); R.disco(239, 44, 2, H('#c8c4b4')); R.disco(233, 49, 1, H('#c8c4b4'));
  // las pirámides lejos a la izquierda, en la bruma
  for (const [x, w] of [[34, 22], [62, 15], [80, 9]]) for (let i = -w; i <= w; i++) { const y0 = 106 - (w - Math.abs(i)); for (let y = y0; y <= 106; y++) R.pset(x + i, y, i < 0 ? NO.pirL : NO.pir); }
  // dunas en tres términos, con la cresta plateada por la luna
  const duna = (base, amp, fr, fase, c, cS, cL, sem) => { for (let x = 0; x < 320; x++) { const y1 = Math.round(base - amp * Math.sin(x * fr + fase) - hh(x >> 3, sem) * 2); for (let y = y1; y < 180; y++) R.pset(x, y, y === y1 ? cL : (y - y1) / 26 > bay(x, y) + 0.2 ? cS : hh(x, y, sem) < 0.04 ? cL : c); } };
  duna(108, 5, 0.03, 0.5, NO.duS, NO.duD, NO.duL, 1);
  duna(126, 8, 0.02, 2.2, NO.du, NO.duS, NO.duL, 2);
  // un palmeral en la derecha y huellas en la arena
  for (const [x, h2] of [[280, 26], [292, 32], [304, 22]]) { R.linea(x, 128, x - 2, 128 - h2, H('#2a2030')); for (let a = 0; a < 6; a++) { const an = a * 1.05; R.linea(x - 2, 128 - h2, Math.round(x - 2 + Math.cos(an) * 9), Math.round(128 - h2 + Math.sin(an) * 4 + 2), H('#1c2a2a')); } }
  // el primer término: ondas del viento en la arena, matas, piedras y las huellas del cortejo
  for (let k = 0; k < 9; k++) for (let x = 0; x < 320; x++) { const y = Math.round(146 + k * 4 + Math.sin(x * 0.06 + k * 1.7) * 2); if (hh(x >> 3, k, 56) < 0.75) { R.pset(x, y, NO.duS); R.pset(x, y - 1, NO.duL); } }
  for (const [x, y] of [[20, 160], [112, 176], [250, 166], [300, 176], [70, 140], [196, 172]]) { for (let k = 0; k < 7; k++) R.linea(x, y, x - 3 + k, y - 4 - (k % 3), k % 2 ? H('#4a5a4a') : H('#2e3a34')); R.pset(x, y, NO.duD); }
  for (const [x, y, w] of [[40, 172, 5], [160, 162, 3], [276, 150, 4], [228, 178, 6]]) { R.rect(x, y - 2, x + w, y, NO.duD); R.rect(x, y - 2, x + w - 1, y - 2, NO.duL); }
  for (let x = 0; x < 320; x += 6) { R.pset(x, 166 + (x % 12 ? 0 : 2), NO.duD); R.pset(x + 1, 166 + (x % 12 ? 0 : 2), NO.duD); }
};
const p10 = (t) => {
  R.copiar(capa('noche', nocheFondo));
  for (let k = 0; k < 16; k++) { const x = Math.round(hh(k, 61) * 270), y = Math.round(hh(k, 62) * 90); if (x > 18 && x < 172 && y < 22) continue; if (Math.sin(t * 3 + k * 1.7) > 0.6) R.pset(x, y, H('#ffffff')); }
  T.fugaz(R, t, 3.2);
  // un chacal en la duna del fondo levanta el hocico
  { const x = 150, y = 104, a = Math.sin(t * 1.5) > 0 ? 1 : 0; R.rect(x, y - 4, x + 6, y - 2, NO.duD); R.rect(x + 6, y - 6 - a, x + 8, y - 4 - a, NO.duD); R.pset(x + 7, y - 7 - a, NO.duD); for (const i of [0, 5]) R.rect(x + i, y - 1, x + i, y, NO.duD); R.pset(x - 1, y - 4, NO.duD); }
  const u = lin(t, P10 - 0.3, P11 + 0.3), cx = Math.round(lerp(262, 182, u));
  // la escolta de detrás (pies en 142), el carro y los mulos, y el portador de delante (pies en 172)
  for (const [k, dx] of [[0, -14], [1, 34]]) { const a = R.actor(EL.soldadoAM, cx + dx, 142, t + k * 0.4, { dir: -1, anda: true, sostiene: true }); if (a?.mano) antorcha(a.mano[0], a.mano[1], t, k); }
  T.c_carroOro(R, cx, 152, t, { dir: -1, anda: true, mulas: 12, brillo: 0.3 });
  sombraPie(cx, 153, 30, 0.3);
  { const x = cx - 56, a = R.actor(EL.soldadoAM, x, 172, t + 0.2, { dir: -1, anda: true, sostiene: true }); if (a?.mano) antorcha(a.mano[0], a.mano[1], t, 2); sombraPie(x + 7, 173, 6, 0.4); }
  // la luz de las antorchas se refleja en el oro
  halo(R, cx, 120, 40, 34, '#ffb050', 0.12 + 0.03 * Math.sin(t * 9));
  // en «Egypt», las pirámides se encienden un instante con la luna
  const e = lin(t, EGYPT - 0.2, EGYPT + 0.3) * (1 - lin(t, EGYPT + 1, EGYPT + 2)); if (e > 0) halo(R, 56, 98, 40, 14, '#c8c4f0', 0.35 * e);
};

// ── 11 · la cripta: dos emperadores bajan a verlo; luego la luz se apaga ──
const p11 = (t) => {
  T.sema(R, t, { encuadre: 'cripta', camara: 'general' });
  const va = ease(lin(t, GODOWN - 0.2, ALEX)), vuelve = ease(lin(t, UNTIL + 0.6, P12 - 0.2)), fuera = t > UNTIL + 0.6;
  const quien = [[EL.augustoAM, 74, 0], [EL.caligulaAM, 50, 0.9]];
  for (const [def, xf, d] of quien) { if (t < GODOWN - 0.2 + d) continue; const ida = ease(lin(t, GODOWN - 0.2 + d, ALEX + d)), x = Math.round(fuera ? lerp(xf, 4 - d * 30, vuelve) : lerp(10, xf, ida)), anda = (ida > 0 && ida < 1) || (vuelve > 0 && vuelve < 1);
    const a = R.actor(def, x, 152, t, { dir: fuera ? -1 : 1, anda, sostiene: true, sorpresa: def === EL.caligulaAM && t > ALEX + 0.4 && t < UNTIL, sonrisa: def === EL.augustoAM && t > ALEX + 0.3 && !fuera });
    if (a?.mano) antorcha(a.mano[0], a.mano[1], t, xf); sombraPie(x + 7, 153, 6, 0.3); }
  T.semaDelante(R, t, { encuadre: 'cripta', camara: 'general' });
  // «until, more than 1600 years ago»: la cripta se queda a oscuras
  const os = lin(t, UNTIL + 0.4, P12 - 0.1); if (os > 0) tintar(0, 22, 319, 179, H('#0a0c1c'), 0.72 * os);
};

// ── 12 · la ciudad que cambia con los siglos: la tumba se pierde; un buscador con su «?» ──
const SIGLO = (t) => lerp(0.26, 0.985, lin(t, P12 + 0.1, P13 - 0.25));
const p12 = (t) => {
  T.sema(R, t, { encuadre: 'siglos', siglo: SIGLO(t), buscadores: true });
  const duda = t > NOBODY - 0.6;
  const a = R.actor(EL.arqueologo, 44, 172, t, { dir: 1, sostiene: duda ? undefined : true, brazos: duda, triste: duda, sorpresa: t > VANISH && t < VANISH + 0.8 });
  if (!duda && a?.mano) farolMano(a.mano[0], a.mano[1], t, 0.25);
  if (duda) R.icono('?', 50, Math.round(136 - lin(t, NOBODY - 0.6, NOBODY) * 4), H('#fff0b0'), K, 2);
  T.semaDelante(R, t, { encuadre: 'siglos' });
};

// ── 13 · Alejandría hoy: la arqueóloga camina hacia la obra; dos niños corren ──
const p13 = (t) => {
  T.shallalat(R, t, { encuadre: 'calle', camara: 'general', luz: 'tarde' });
  const k = ease(lin(t, P13 + 0.6, P14 - 0.4));
  R.actor(EL.ninaParqueAM, Math.round(lerp(300, 92, k)), 153, t, { dir: -1, anda: k > 0 && k < 1, sonrisa: true });
  R.actor(EL.ninoParqueAM, Math.round(lerp(330, 122, k)), 153, t + 0.2, { dir: -1, anda: k > 0 && k < 1, sonrisa: true, dedo: k > 0.2 && k < 0.8 });
  const u = ease(lin(t, P13 + 0.2, P14 - 0.2)), x = Math.round(lerp(70, 196, u));
  const a = R.actor(EL.calliopeAM, x, 164, t, { dir: 1, anda: u > 0 && u < 1, sostiene: true, sonrisa: t > PARQ });
  if (a?.mano) farolMano(a.mano[0], a.mano[1], t, 0.1);
  sombraPie(x + 7, 165, 6, 0.3);
  T.shallalatDelante(R, t, { encuadre: 'calle', camara: 'general', luz: 'tarde' });
};

// ── 14 · la verja: los niños juegan al balón; la arqueóloga se asoma al hueco de la lona ──
const p14 = (t) => {
  T.shallalat(R, t, { encuadre: 'calle', camara: 'cerca', luz: 'tarde' });
  const xa = 52, xb = 106, ciclo = 1.4, k = Math.floor((t - P14) / ciclo), u = ((t - P14) % ciclo) / ciclo, ida = k % 2 === 0;
  const rueda = lin(t, CALL + 0.2, CALL + 1.0);
  let bx = ida ? lerp(xa + 13, xb - 1, u) : lerp(xb - 1, xa + 13, u), by = 157 - Math.sin(u * Math.PI) * 10;
  if (t > CALL) { bx = lerp(xb - 1, 214, rueda) + (t > CALL + 1.4 ? -lerp(0, 90, lin(t, CALL + 1.4, CALL + 2.2)) : 0); by = 158; }
  R.actor(EL.ninoParqueAM, xa, 160, t, { dir: 1, sonrisa: true, salto: ida && u < 0.12 && t < CALL ? 1 : 0, sorpresa: t > CALL + 0.8 && t < CALL + 1.6 });
  R.actor(EL.ninaParqueAM, xb, 160, t, { dir: -1, sonrisa: true, salto: !ida && u < 0.12 && t < CALL ? 1 : 0, dedo: t > CALL + 1.6 });
  pelota(bx, by);
  const v = ease(lin(t, GREEK - 0.4, CALL - 0.3)), x = Math.round(lerp(330, 218, v)), mira = t > CALL - 0.3;
  const a = R.actor(EL.calliopeAM, x, 162, t, { dir: -1, anda: v > 0 && v < 1, sostiene: mira ? undefined : true, dedo: mira && t < CALL + 1.3, sonrisa: mira, salto: t > CALL + 1.35 && t < CALL + 1.55 ? 1 : 0 });
  if (!mira && a?.mano) farolMano(a.mano[0], a.mano[1], t, 0.1);
  sombraPie(x + 7, 163, 6, 0.3); sombraPie(xa + 7, 161, 6, 0.25); sombraPie(xb + 7, 161, 6, 0.25);
  T.shallalatDelante(R, t, { encuadre: 'calle', camara: 'cerca', luz: 'tarde' });
};

// ── 15 · el fondo del pozo: el hueco brilla en «mausoleum»; ella señala los cimientos ──
const p15 = (t) => {
  T.shallalat(R, t, { encuadre: 'parque', camara: 'cerca', luz: 'tarde' });
  const u = ease(lin(t, P15, P15 + 1.0)), x = Math.round(lerp(76, 128, u)), alza = t > MAUS - 0.3, senala = t > FOUND - 0.2;
  const brilla = lin(t, MAUS - 0.1, MAUS + 0.5);
  if (brilla > 0) { const p = 0.85 + 0.15 * Math.sin(t * 6); halo(R, 181, 112, 44 * brilla, 40 * brilla, '#ffc84a', 0.5 * p); halo(R, 181, 116, 18, 22, '#fff0b0', 0.55 * brilla * p); }
  const a = R.actor(EL.calliopeAM, x, 160, t, { dir: 1, anda: u > 0 && u < 1, sostiene: senala ? undefined : (alza ? [x + 18, 124] : true), dedo: senala, sorpresa: alza && t < MAUS + 0.9, sonrisa: t > MAUS + 0.9, habla: t > ANN && t < MAUS - 0.3 && Math.sin(t * 8) > 0 });
  if (!senala && a?.mano) farolMano(a.mano[0], a.mano[1], t, 0.3); else farolMano(x - 1, 150, t, 0.3);
  sombraPie(x + 7, 161, 6, 0.35);
  T.shallalatDelante(R, t, { encuadre: 'parque', camara: 'cerca', luz: 'tarde' });
};

// ── 16 · el túnel medio inundado (fondo local): el obrero vadea; la mira marca «10» ──
const TU = { k: H('#120e16'), p: H('#b0a07e'), pS: H('#857458'), pL: H('#d0c09c'), pD: H('#4a4034'), ag: H('#24465a'), agS: H('#16303e'), agL: H('#6a9aaa'), verdin: H('#4a6a4a') };
const VTX = 196, VTY = 84, AGUA = 0.82;
// el arco del túnel: paredes rectas hasta la imposta y una bóveda de medio punto; s = la escala del anillo que pasa por el píxel
const escT = (dx, dy) => (dy >= 0 ? Math.max(Math.abs(dx), dy / 0.9) : Math.max(Math.hypot(dx, dy), 0.001));
const tunel = () => {
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const dx = x - VTX, dy = y - VTY, s = escT(dx, dy);
    if (s < 9) { R.pset(x, y, TU.k); continue; }
    const z = Math.log(s) * 7.5, anillo = Math.floor(z), fz = z - anillo;
    const pared = dy >= 0 && Math.abs(dx) >= dy / 0.9, ang = pared ? (dy / s) * 3 : Math.atan2(-dy, dx) * 4.2;
    const bloque = Math.floor(ang * 1.6 + (anillo % 2) * 0.5), fb = ang * 1.6 + (anillo % 2) * 0.5 - bloque;
    let c = fz < 0.09 || fb < 0.06 ? TU.pD : hh(bloque, anillo, 3) < 0.3 ? TU.pS : hh(x, y, 4) < 0.05 ? TU.pL : TU.p;
    if (c === TU.p && hh(x >> 1, y, 8) < 0.04) c = TU.pS;   // las marcas del cincel
    if (y > VTY && hh(x >> 1, y >> 2, 7) < 0.3) c = mix(c, TU.verdin, 0.35);   // el verdín de la humedad, abajo
    const luz = pared ? (dx < 0 ? 0.82 : 0.58) : 0.7 + 0.2 * (-dy / s);
    c = mix(mix(c, TU.k, 1 - luz), TU.k, Math.min(0.9, 30 / s * 0.9));
    if (x > 262 && y < 52) c = mix(c, TU.k, 0.55);   // arriba a la derecha, la bóveda en sombra (la zona de Atom)
    R.pset(x, y, c);
  }
  // las lámparas de obra colgadas de un cable a lo largo de la clave, cada vez más pequeñas
  for (let k = 0; k < 6; k++) { const sc = 92 / Math.pow(1.55, k), x = VTX, y = Math.round(VTY - sc * 0.98); R.pset(x, y + 1, K); R.rect(x - 1, y + 2, x + 1, y + 3, H('#fff0b0')); }
  R.linea(VTX, VTY - 90, VTX, VTY - 10, H('#2a2420'));
  // la mira de franjas, apoyada en la pared de la izquierda (rojo y blanco cada 12 px)
  for (let y = 22; y <= 156; y++) { const f = Math.floor((y - 22) / 12) % 2; R.rect(24, y, 29, y, f ? H('#c83a2a') : H('#f0ece0')); R.pset(23, y, K); R.pset(30, y, K); R.pset(24, y, f ? H('#8a2418') : H('#c8c0b0')); }
  // la manguera de la bomba por la pared de la derecha y la escalera del pozo con la luz de arriba
  for (let y = 40; y < 160; y++) { const x = Math.round(282 + Math.sin(y * 0.06) * 3); R.pset(x, y, H('#2a2a2a')); R.pset(x + 1, y, H('#4a4a4a')); }
  for (const x of [298, 310]) R.rect(x, 52, x + 1, 160, H('#6a5032'));
  for (let y = 58; y < 160; y += 10) { R.rect(298, y, 311, y + 1, H('#8a6a40')); R.pset(298, y, H('#b08a50')); }
};
const p16 = (t) => {
  R.copiar(capa('tunel', tunel));
  for (let k = 0; k < 6; k++) { const sc = 92 / Math.pow(1.55, k), y = Math.round(VTY - sc * 0.98); halo(R, VTX, y + 3, 14 / (k + 1) + 4, 10 / (k + 1) + 3, '#ffe0a0', 0.35 + 0.05 * Math.sin(t * 7 + k)); }
  halo(R, 304, 60, 22, 30, '#ffe8b0', 0.28);
  // el agua: la superficie es el plano a la altura AGUA; sus píxeles se tiñen, ondean y reflejan las lámparas
  for (let y = VTY + 1; y < 180; y++) for (let x = 0; x < 320; x++) { const dx = x - VTX, dy = y - VTY; if (dy < AGUA * Math.abs(dx)) continue;
    const s = dy / AGUA, o = Math.sin(x * 0.25 + t * 3 + s * 0.4) > 0.86, r = Math.abs(dx) < 3 && Math.sin(y * 0.9 + t * 5) > 0.2;
    R.pset(x, y, r ? H('#e8d8a0') : o ? TU.agL : mix(R.pget(x, y), Math.floor(s) % 6 === 0 ? TU.agS : TU.ag, 0.78)); }
  for (let k = 0; k < 3; k++) { const ph = (t * 0.8 + k * 0.37) % 1, gx = 150 + k * 40, sy = VTY + 40 + k * 14; if (ph < 0.8) R.pset(gx, Math.round(10 + ph / 0.8 * (sy - 10)), TU.agL); else R.anillo(gx, sy, (ph - 0.8) * 30, TU.agL); }
  // el obrero vadea de izquierda a derecha con el agua por las rodillas y la linterna del casco
  const sc = 88, pie = Math.round(VTY + 0.9 * sc), sup = Math.round(VTY + AGUA * sc), x = Math.round(lerp(90, 214, lin(t, P16 - 0.2, E.duracion)));
  R.recorte([0, 0, 319, sup]);
  R.actor(EL.obrero1TU, x, pie, t, { dir: 1, anda: true });
  R.recorte(null);
  for (let k = -1; k < 4; k++) R.pset(x + 3 + k * 3 + Math.round(Math.sin(t * 6 + k) * 1), sup + 1, TU.agL);
  R.linea(x + 1, sup + 2, x + 14, sup + 2, mix(TU.ag, TU.agL, 0.5));
  halo(R, x + 34, pie - 24, 28, 12, '#fff2c0', 0.32);
  // la cota: en «10 meters», la mira se enciende y sale el «10»
  const d = lin(t, DIEZ - 0.3, DIEZ + 0.2);
  if (d > 0) { halo(R, 27, 90, 14, 70, '#ffe8a0', 0.3 * d); R.numero('10', 40, Math.round(lerp(58, 52, d)), { tam: 16 }); for (const y of [22, 156]) R.linea(31, y, 36, y, H('#ffe8a0')); R.linea(34, 24, 34, 154, H('#ffe8a0'), 2); }
};

const efectos = [
  [0.9, 'golpecito'], [2.4, 'golpecito'], [PARK, 'brillo'],
  [P2 + 0.4, 'carro', { largo: 5 }], [P2 + 4.3, 'pasos'],
  [BELLS, 'campana'], [STEP, 'campana'],
  [MULES, 'pop'], [RUNNING - 0.6, 'pasos'], [PASS, 'carro', { largo: 2.5 }],
  [CONQ, 'brillo'],
  [ji(0.02), 'papel'], [SOUTH, 'golpecito'],
  [CHASE - 1.5, 'viento', { dur: 3 }],
  [FAIL, 'whoosh'], [ARMY, 'publico'],
  [RIDES, 'rafaga'],
  [P10 + 0.6, 'viento', { dur: 3 }], [EGYPT, 'campana'],
  [GODOWN, 'pasos'], [UNTIL + 0.5, 'whoosh'],
  [VANISH, 'ola'], [NOBODY, 'tic'],
  [P13 + 0.5, 'coche'], [KIDS, 'golpecito'], [CALL + 1.45, 'golpecito'],
  [MAUS, 'brillo'], [P16 + 0.5, 'burbujas'], [DIEZ, 'pop'],
];
const año = (t) => (t < P2 ? 2026 : t < P11 ? -321 : t < P12 ? Math.round(lerp(-321, 365, lin(t, P11 + 0.3, UNTIL + 1.3))) : t < P13 ? Math.round([[0.26, 365], [0.4, 420], [0.62, 640], [0.8, 1500], [0.985, 2026]].reduce((a, [s, y], i, l) => (i && SIGLO(t) >= l[i - 1][0] ? lerp(l[i - 1][1], y, Math.min(1, (SIGLO(t) - l[i - 1][0]) / (s - l[i - 1][0]))) : a), 365)) : 2026);
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11], [P12, p12], [P13, p13], [P14, p14], [P15, p15], [P16, p16]], { efectos, año });
''')

E['am-aviso'] = ('Uno de ellos es el ladrón', '''// AM-AVISO (frase 5). El estudio y la mesa de Atom, sin año (es hoy, fuera de la historia). Cuatro planos:
// 1. el estudio entero: Atom entra con el gran mapa enrollado y lo despliega sobre la mesa en «who Alexander was»;
// 2. el mapa de la ruta, entero: Atom, de pie sobre el mapa, pone la ficha con la corona en Pela («body»), la ficha brilla
//    en «worth so much», se asusta en «stole it» y en «who dared» mira a un lado y a otro, pensativo;
// 3. la mesa de lado, de cerca: Atom llega al reloj de arena grande, casi vacío, y le da la vuelta en «very beginning»;
// 4. la mesa desde arriba: Atom pone en fila seis fichas de amigos en «every friend who shows up»; vuelve, voltea una en
//    «one of them» y sale el «?», que late en rojo en «thief».''', KIT + r'''
import { halo } from '/atomo/plato/escenas/mini-chibi.js';
const pr = (f) => en('primero', f), voz = (t) => E.energia(t);
const Q2 = pr(0.217), Q3 = pr(0.4775), Q4 = pr(0.7431);
const ALEXW = pr(0.1481), BODY = pr(0.238), WORTH = pr(0.2696), STOLE = pr(0.3411), DARED = pr(0.4167), WHOLE = pr(0.5679), BEGIN = pr(0.6527);
const FRIEND = pr(0.7681), SHOWS = pr(0.8641), ONE = pr(0.9131), THIEF = pr(0.9744);
// el rollo del mapa (pergamino enrollado, con sus cantos oscuros), horizontal, centrado en (x, y)
const rollo = (x, y, w = 22) => { x = Math.round(x); y = Math.round(y); const a = x - (w >> 1), b = x + (w >> 1);
  R.rect(a - 1, y - 3, b + 1, y + 3, K); R.rect(a, y - 2, b, y + 2, H('#e8d4a8')); R.rect(a, y + 1, b, y + 2, H('#c0a474')); R.rect(a, y - 2, b, y - 2, H('#f8ecc8'));
  for (const e of [a, b]) { R.rect(e - 1, y - 2, e, y + 2, H('#a8864e')); R.pset(e, y, H('#6a4a2a')); } R.rect(x - 1, y - 2, x + 1, y + 2, H('#a8221e')); };

// ── 1 · el estudio: Atom entra con el mapa enrollado y lo despliega sobre la mesa ──
const MX0 = 152, MX1 = 290, MY = 128;
const q1 = (t) => {
  const o = { sin: ['cerebro', 'reloj', 'cesta', 'lupa'] };
  const g = T.estudio(R, t, o);
  const tb = g.tablero ?? 134;
  // el mapa que se desenrolla sobre el tablero: la hoja se levanta un poco al soltarse y cae plana
  const u = ease(lin(t, 1.7, ALEXW + 0.1)), xe = Math.round(lerp(MX0 + 4, MX1, u));
  if (u > 0) { const arco = Math.round(Math.sin(u * Math.PI) * 5);
    R.poligono([[MX0, tb - 2], [xe, tb - 2 - arco], [xe, tb - 11 - arco], [MX0, tb - 11]], H('#e8d4a8'));
    R.recorte([MX0, tb - 16, xe, tb]);
    for (let x = MX0 + 2; x < xe - 1; x++) { const yy = tb - 3 - Math.round(arco * (x - MX0) / Math.max(1, xe - MX0)); const mar = Math.sin(x * 0.09) * 1.5 + Math.sin(x * 0.23);
      for (let j = 0; j < 7; j++) R.pset(x, yy - j, j < 3 + mar && x % 23 > 4 && x % 23 < 15 ? H('#6a9ab8') : hh(x, j, 3) < 0.12 ? H('#c0a474') : H('#e8d4a8'));
      if (x % 17 === 5) R.pset(x, yy - 2, H('#a8221e')); if (x % 11 === 3) R.pset(x, yy - 1, H('#8a7a4a')); }
    R.recorte(null);
    R.linea(MX0, tb - 2, xe, tb - 2 - arco, H('#a8864e')); R.linea(MX0, tb - 11, xe, tb - 11 - arco, H('#f8ecc8'));
    if (u < 1) rollo(xe, tb - 6 - arco, 10); }
  // Atom entra por la izquierda con el rollo, lo suelta en la mesa y señala el mapa abierto
  const ida = ease(lin(t, 0.15, 1.5)), x = Math.round(lerp(64, 136, ida)), suelta = t > 1.6;
  const r = T.AT.atom(R, x, 160, t, { s: 2, dir: 1, pose: !suelta ? 'sostiene' : t > ALEXW - 0.2 ? 'senala' : 'quieto', cara: t > ALEXW ? 'sonrisa' : 'normal', habla: voz(t) });
  if (!suelta && r?.mano) rollo(r.mano[0] + 2, r.mano[1] - 2, 24);
  T.estudioDelante(R, t, o);
};

// ── 2 · el mapa entero: la ficha con la corona en Pela ──
const q2 = (t) => {
  const r = T.mapaRuta(R, t, { camara: 'general', luz: 'lampara' });
  const [px, py] = r.lugares.pela;
  const ida = ease(lin(t, Q2, BODY + 0.2)), ax = Math.round(lerp(px + 48, px + 16, ida)), ay = Math.round(lerp(py + 28, py + 10, ida));
  const puesta = t > BODY + 0.35, susto = t > STOLE - 0.3 && t < DARED - 0.2, piensa = t > DARED - 0.2;
  const mira = piensa ? (Math.floor((t - DARED) * 1.6) % 2 ? 1 : -1) : -1;
  // la ficha: en la mano mientras llega; luego en Pela, con su brillo en «worth so much»
  if (puesta) { const b = lin(t, WORTH - 0.1, WORTH + 0.3) * (1 - lin(t, STOLE - 0.2, STOLE + 0.4)); if (b > 0) halo(R, px, py, 14, 10, '#ffe08a', 0.55 * b * (0.8 + 0.2 * Math.sin(t * 8)));
    const cae = 1 - lin(t, BODY + 0.35, BODY + 0.55); T.c_ficha(R, px, py - Math.round(cae * 8), t, { tipo: 'rey', s: 2 }); }
  const a = T.AT.atom(R, ax, ay, t, { dir: mira, pose: !puesta ? (ida < 1 ? 'camina' : 'sostiene') : susto ? 'brazos' : piensa ? 'piensa' : 'senala', cara: susto ? 'sorpresa' : piensa ? 'normal' : 'sonrisa', habla: voz(t) });
  if (!puesta && a?.mano) T.c_ficha(R, a.mano[0], a.mano[1] + 1, t, { tipo: 'rey', s: 1 });
  sombraPie(ax, ay + 1, 4, 0.35);
  if (piensa) R.icono('?', ax + 6, ay - 40 + Math.round(Math.sin(t * 5)), H('#f4e0a0'), K, 3);
};

// ── 3 · la mesa de lado, de cerca (fondo local): el reloj de arena grande ──
const MS = { lad: H('#8e4430'), ladS: H('#6a3022'), ladL: H('#a85a40'), jun: H('#4a2a22'), nog: H('#6a4428'), nogS: H('#4a2c18'), nogL: H('#8a5c36'), nogD: H('#2e1a0e'), est: H('#5a3a22') };
const mesaLado = () => {
  // la pared de ladrillo con la luz de la lámpara desde la izquierda; la esquina de arriba a la derecha, en sombra
  for (let y = 0; y < 118; y++) for (let x = 0; x < 320; x++) { const f = Math.floor(y / 6), o = (f % 2) * 7, j = y % 6 === 0 || (x + o) % 14 === 0;
    let c = j ? MS.jun : hh(Math.floor((x + o) / 14), f, 2) < 0.3 ? MS.ladS : hh(x, y, 3) < 0.05 ? MS.ladL : MS.lad;
    const luz = Math.max(0, 1 - Math.hypot(x - 70, y - 30) / 260); c = mix(c, H('#1a0e0c'), 0.62 - 0.55 * luz); if (x > 250 && y < 56) c = mix(c, H('#1a0e0c'), 0.6 * Math.min(1, (x - 250) / 40));
    R.pset(x, y, c); }
  // la balda con libros, un globo pequeño y un bote de plumas
  R.rect(14, 52, 206, 56, MS.nogS); R.rect(14, 52, 206, 52, MS.nogL); R.rect(14, 57, 206, 58, H('#2a1610'));
  let bx = 18; for (let k = 0; k < 16; k++) { const w = 4 + Math.round(hh(k, 5) * 4), h2 = 18 + Math.round(hh(k, 6) * 10), cs = ['#7a2a2a', '#2a4a7a', '#3a6a3a', '#8a6a2a', '#5a3a6a', '#2a5a5a']; const c = H(cs[k % 6]);
    R.rect(bx, 52 - h2, bx + w - 1, 51, c); R.rect(bx, 52 - h2, bx, 51, mix(c, H('#ffffff'), 0.25)); R.rect(bx + w - 1, 52 - h2, bx + w - 1, 51, mix(c, K, 0.4)); R.rect(bx, 52 - h2 + 3, bx + w - 1, 52 - h2 + 3, H('#d8b060')); bx += w + (k % 5 === 4 ? 6 : 0); if (bx > 120) break; }
  R.disco(150, 42, 9, K); R.disco(150, 42, 8, H('#3a6a9a')); for (const [x, y] of [[146, 38], [152, 44], [155, 39]]) R.disco(x, y, 2, H('#6a9a4a')); R.rect(149, 51, 151, 52, MS.est); R.anillo(150, 42, 10, H('#b08a40'));
  R.rect(176, 38, 184, 51, H('#5a5a6a')); R.linea(178, 38, 172, 22, H('#e8e0d0')); R.linea(182, 38, 186, 24, H('#d8c8a0'));
  // la mesa: el tablero de nogal visto un poco desde arriba, con sus tablas, vetas, un nudo y el canto con su moldura
  for (let y = 118; y < 162; y++) for (let x = 0; x < 320; x++) { const tab = Math.floor((y - 118) / 11), vy = (y - 118) % 11;
    let c = vy === 0 ? MS.nogD : Math.sin(x * 0.05 + tab * 2.1 + Math.sin(x * 0.013 + tab) * 3) > 0.82 ? MS.nogS : hh(x >> 2, y, tab) < 0.1 ? MS.nogL : MS.nog;
    if (Math.hypot((x - 64) / 6, (y - 141) / 2.5) < 1) c = MS.nogD; R.pset(x, y, mix(c, H('#1a0e0c'), Math.max(0, (x - 220) / 300))); }
  R.rect(0, 162, 319, 166, MS.nogL); R.rect(0, 167, 319, 171, MS.nogS); R.rect(0, 172, 319, 179, H('#1a100c')); R.rect(0, 162, 319, 162, H('#b08050'));
  // sobre la mesa: rollos apilados, el tintero con la pluma, una vela en su palmatoria
  for (const [x, y] of [[20, 140], [34, 140], [27, 134]]) { R.disco(x, y, 5, K); R.disco(x, y, 4, H('#e8d4a8')); R.disco(x, y, 1, H('#a8864e')); R.rect(x + 1, y - 4, x + 26, y + 4, H('#e8d4a8')); R.rect(x + 1, y + 3, x + 26, y + 4, H('#c0a474')); R.rect(x + 1, y - 5, x + 26, y - 5, K); R.rect(x + 1, y + 5, x + 26, y + 5, K); }
  R.disco(84, 140, 6, K); R.disco(84, 140, 5, H('#2a2a3a')); R.disco(82, 138, 1, H('#8a8aa8')); R.linea(86, 136, 98, 114, H('#f0e8d8')); R.linea(87, 136, 99, 116, H('#c8bca8'));
  R.rect(276, 146, 294, 149, H('#b08a40')); R.rect(282, 124, 288, 146, H('#efe6d0')); R.rect(282, 124, 282, 146, H('#ffffff')); R.rect(288, 124, 288, 146, H('#c8bca0'));
};
const rotado = (f, cx, cy, ang, x0, y0, x1, y1) => { let b = CAPAS.get('~rot'); if (!b) { b = R.nuevo(); CAPAS.set('~rot', b); } b.fill(VACIO); const p = R.usar(b); f(); R.usar(p);
  const B = R.buf, ca = Math.cos(ang), sa = Math.sin(ang);
  for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) { const dx = x - cx, dy = y - cy, sx = Math.round(cx + dx * ca + dy * sa), sy = Math.round(cy - dx * sa + dy * ca);
    if (sx < 0 || sx > 319 || sy < 0 || sy > 179) continue; const c = b[sy * 320 + sx]; if (c !== VACIO) B[y * 320 + x] = c; } };
const q3 = (t) => {
  R.copiar(capa('mesa-lado', mesaLado));
  // la llama de la vela y su luz, el polvo que flota en ella
  { const f = Math.floor(t * 10) % 3; halo(R, 285, 116, 30, 26, '#ffd080', 0.3); R.disco(285, 119, 2, H('#e8701c')); R.pset(285 + (f - 1), 116, H('#ffd870')); R.pset(285, 118, H('#fff6c0')); R.linea(285, 121, 285, 123, K); }
  T.motas(R, t, 30, 250, 60, 116, 14, H('#c89a70'));
  T.c_lupa(R, 236, 152, 2);
  T.c_ficha(R, 112, 152, t, { tipo: 'rey', s: 2.4 });
  // el reloj de arena: casi vacío arriba; Atom llega, lo señala en «whole life» y le da la vuelta en «very beginning»
  const CX = 160, YB = 150, gira = lin(t, BEGIN - 0.55, BEGIN), sube = Math.sin(gira * Math.PI) * 10, uA = gira < 1 ? 0.96 : 0.0 + 0.18 * lin(t, BEGIN, E.duracion);
  sombraPie(CX, YB + 1, 20 - Math.round(sube / 2), 0.4);
  if (gira > 0 && gira < 1) rotado(() => T.c_relojArena(R, CX, YB, 3, t, 0.96), CX, YB - 30, gira * Math.PI, CX - 40, YB - 80, CX + 40, YB + 20);
  else T.c_relojArena(R, CX, YB - Math.round(sube), 3, t, uA);
  if (gira > 0 && gira < 1) for (let k = 0; k < 4; k++) R.pset(CX - 26 + k * 4, YB - 64 + Math.round(gira * 30) + k, H('#fff0c0'));
  const ida = ease(lin(t, Q3 + 0.1, Q3 + 1.1)), ax = Math.round(lerp(300, 206, ida)), empuja = gira > 0 && gira < 1;
  T.AT.atom(R, ax, 156, t, { s: 2, dir: -1, pose: ida < 1 ? 'camina' : empuja ? 'brazos' : t > WHOLE - 0.2 && t < BEGIN - 0.6 ? 'senala' : 'quieto', cara: empuja ? 'sorpresa' : t > BEGIN + 0.3 ? 'guino' : 'sonrisa', habla: voz(t) });
  sombraPie(ax, 157, 7, 0.35);
};

// ── 4 · la mesa desde arriba (fondo local): la fila de fichas de los amigos ──
const mesaArriba = () => {
  // tablas de nogal en horizontal con vetas onduladas, nudos, juntas y clavos
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const tab = Math.floor(y / 22), vy = y % 22;
    let c = vy === 0 ? MS.nogD : vy === 1 ? MS.nogL : Math.sin((y - tab * 22) * 0.9 + Math.sin(x * 0.03 + tab * 1.7) * 2.5 + x * 0.005) > 0.86 ? MS.nogS : hh(x >> 2, y, tab + 9) < 0.08 ? MS.nogL : MS.nog;
    if (Math.hypot((x - (40 + tab * 61) % 300) / 5, (vy - 11) / 2.4) < 1) c = MS.nogD;
    const luz = Math.max(0, 1 - Math.hypot(x - 120, y - 110) / 300); c = mix(c, H('#140a06'), 0.5 - 0.45 * luz); if (x > 240 && y < 60) c = mix(c, H('#140a06'), 0.55 * Math.min(1, (x - 240) / 50));
    R.pset(x, y, c); }
  for (let tab = 1; tab < 9; tab++) for (const x of [12, 300]) R.pset(x, tab * 22 + 4, H('#b8b0a0'));
  // la esquina del gran mapa, arriba a la izquierda: pergamino con su costa, el mar, montes y la ruta punteada
  R.poligono([[0, 0], [168, 0], [156, 62], [0, 76]], H('#e8d4a8'));
  R.recorte([0, 0, 168, 76]);
  // el mar (abajo a la izquierda) con su costa recortada, islas y la orilla más clara; tierra con fibra
  const costa = (x) => 40 + Math.sin(x * 0.07) * 9 + Math.sin(x * 0.19 + 1) * 4 + Math.sin(x * 0.41) * 2 - x * 0.12;
  for (let y = 0; y < 76; y++) for (let x = 0; x < 168; x++) { if (y > 76 - x * 0.09 || x > 168 - y * 0.19) continue; const m = costa(x), isla = Math.hypot((x - 30) / 7, (y - 62) / 3) < 1 || Math.hypot((x - 58) / 4, (y - 58) / 2.5) < 1;
    R.pset(x, y, y > m && !isla ? (Math.abs(y - m) < 1.5 ? H('#a8c8d8') : hh(x, y, 4) < 0.1 ? H('#5a8aa8') : (x + y * 2) % 9 === 0 ? H('#8ab4c8') : H('#6a9ab8')) : Math.abs(y - m) < 1.2 ? H('#8a6a3a') : hh(x, y, 5) < 0.08 ? H('#c0a474') : H('#e8d4a8')); }
  for (const [x, y] of [[20, 14], [34, 20], [96, 12], [110, 18], [140, 8]]) { R.linea(x - 4, y + 4, x, y, H('#8a6a3a')); R.linea(x, y, x + 4, y + 4, H('#6a4a2a')); R.pset(x, y, H('#ffffff')); }
  for (const [x, y] of [[70, 20], [124, 30]]) { R.disco(x, y, 2, H('#7a9a4a')); R.disco(x + 3, y + 1, 2, H('#6a8a3a')); }
  R.linea(60, 4, 66, 30, H('#5a8aa8')); R.linea(66, 30, 72, 40, H('#5a8aa8'));
  for (let x = 12; x < 150; x += 4) R.pset(x, Math.round(28 - x * 0.08 + Math.sin(x * 0.05) * 5), H('#a8221e'));
  R.recorte(null);
  T.c_ficha(R, 40, 26, 0, { tipo: 'rey', s: 2 });
  // una taza que humea y una pluma, a la derecha
  R.disco(290, 96, 9, K); R.disco(290, 96, 8, H('#e8e0d0')); R.disco(290, 96, 6, H('#6a3a1a')); R.disco(288, 94, 1, H('#a87a4a')); R.rect(299, 94, 302, 98, H('#e8e0d0'));
  R.linea(220, 60, 250, 40, H('#f0e8d8')); R.linea(221, 61, 251, 42, H('#c8bca8')); R.disco(240, 70, 3, H('#2a1a3a'));
  R.linea(0, 76, 156, 62, H('#a8864e')); R.linea(156, 62, 168, 0, H('#a8864e')); R.poligono([[156, 62], [168, 40], [160, 66]], H('#f8ecc8'));
  // abajo: el compás de bronce, unas monedas y el borde de la mesa
  R.linea(18, 170, 40, 140, H('#b8822a')); R.linea(40, 140, 58, 172, H('#b8822a')); R.disco(40, 140, 2, H('#e0b440'));
  for (const [x, y] of [[262, 158], [270, 162], [277, 157]]) { R.disco(x, y, 3, K); R.disco(x, y, 2, H('#d8a840')); R.pset(x - 1, y - 1, H('#fff0a0')); }
};
const q4 = (t) => {
  R.copiar(capa('mesa-arriba', mesaArriba));
  T.motas(R, t, 40, 260, 20, 120, 10, H('#a87a50'));
  // la sombra de la lámpara que se mece sobre la mesa
  const sw = Math.sin(t * 0.8) * 6; halo(R, 130 + sw, 100, 120, 70, '#ffd890', 0.12);
  for (let k = 0; k < 4; k++) { const ph = (t * 0.5 + k * 0.25) % 1; R.pset(290 + Math.round(Math.sin(ph * 6 + k) * 2), Math.round(86 - ph * 22), mix(H('#d8d0c0'), H('#3a2414'), ph)); }
  const FX = (k) => 66 + k * 38, FY = 142, pone = (k) => FRIEND - 0.25 + k * ((SHOWS - FRIEND + 0.1) / 5);
  // Atom va por detrás de la fila poniendo una ficha tras otra; vuelve a la cuarta y le da la vuelta
  const ida = lin(t, FRIEND - 0.45, SHOWS + 0.15), vuelve = ease(lin(t, SHOWS + 0.35, ONE - 0.15)), xa = vuelve > 0 ? lerp(FX(5) + 14, FX(3) + 20, vuelve) : lerp(FX(0) + 12, FX(5) + 14, ida);
  const gira = lin(t, ONE, ONE + 0.5), anda = (ida > 0 && ida < 1) || (vuelve > 0 && vuelve < 1);
  const a = T.AT.atom(R, Math.round(xa), 118, t, { s: 2, dir: vuelve > 0 && vuelve < 1 ? -1 : vuelve >= 1 ? -1 : 1, pose: anda && vuelve === 0 ? 'sostiene' : anda ? 'camina' : gira > 0 && t < THIEF ? 'senala' : t > THIEF ? 'senala' : 'quieto', cara: t > THIEF ? 'sorpresa' : gira > 0 ? 'normal' : 'sonrisa', habla: voz(t) });
  sombraPie(Math.round(xa), 119, 8, 0.35);
  if (ida > 0 && ida < 1 && a?.mano) for (let k = 0; k < 3; k++) T.c_ficha(R, a.mano[0], a.mano[1] - k * 2, t, { tipo: 'amigo', s: 1 });
  for (let k = 0; k < 6; k++) { const tk = pone(k); if (t < tk) continue; const c = lin(t, tk, tk + 0.18), y = Math.round(lerp(FY - 18, FY, c * c));
    const o = { tipo: 'amigo', s: 4 }; if (k === 3) o.gira = gira;
    if (k === 3 && gira >= 1) { const l = lin(t, THIEF - 0.1, THIEF + 0.3); if (l > 0) halo(R, FX(k), FY, 22, 16, '#ff5a3a', 0.45 * l * (0.75 + 0.25 * Math.sin(t * 9))); }
    T.c_ficha(R, FX(k), y, t, o);
    // la cara volteada: un «?» pintado bien claro (el de c_ficha a s 4 se lee mal)
    if (k === 3 && gira >= 1) {
      const cx = FX(k), cy = FY - 1, cara = H('#d6b474');
      for (let yy = -6; yy <= 6; yy++) for (let xx = -12; xx <= 12; xx++) if ((xx * xx) / 144 + (yy * yy) / 36 <= 1) R.pset(cx + xx, cy + yy, cara);
      // «?» de 10×10: el glifo de 5×7 ensanchado ×2 y alargado ×1,5
      const G = ['.###.', '#...#', '...#.', '..#..', '..#..', '.....', '..#..'];
      for (let yy = 0; yy < 10; yy++) { const j = Math.min(6, Math.floor(yy / 1.5)); for (let i = 0; i < 5; i++) if (G[j][i] === '#') { R.pset(cx - 5 + i * 2, cy - 5 + yy, H('#5a2e12')); R.pset(cx - 4 + i * 2, cy - 5 + yy, H('#5a2e12')); } }
    } }
  // «thief»: un «?» rojo grande salta sobre la ficha volteada, a la izquierda de la mano de Atom
  const q = lin(t, THIEF - 0.15, THIEF + 0.15); if (q > 0) R.icono('?', FX(3) - 22, Math.round(FY - 46 - q * 6 + Math.sin(t * 8) * 1), H('#ff5a3a'), K, 3);
};

const efectos = [[0.3, 'pasos'], [1.75, 'papel'], [ALEXW, 'pop'], [BODY + 0.4, 'toc'], [WORTH, 'brillo'], [STOLE, 'whoosh'], [Q3 + 0.2, 'pasos'], [BEGIN, 'toc'], [FRIEND, 'golpecito'], [SHOWS, 'golpecito'], [ONE + 0.25, 'toc'], [THIEF, 'aviso']];
T.rodar(E, R, [[0, q1], [Q2, q2], [Q3, q3], [Q4, q4]], { efectos, año: null });
''')
